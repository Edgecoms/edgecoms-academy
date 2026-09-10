/**
 * One-off broadcast of the WhatsApp community follow-up to every student.
 *
 * Each accepted send is appended to a log beside this script, and addresses
 * already in it are skipped, so an interrupted run can simply be re-run
 * without emailing anyone twice. Dry run unless --send is passed.
 *
 *   bun run email:community                           # preview
 *   bun run email:community --send --email=ADDRESS    # one live test
 *   bun run email:community --send --limit=50         # next 50, oldest first
 *   bun run email:community --send                    # everyone
 */
import { appendFileSync, existsSync, readFileSync } from "node:fs";

import { createDb } from "@edgecoms-academy/db";
import { user } from "@edgecoms-academy/db/schema/auth";
import { env } from "@edgecoms-academy/env/server";
import { asc } from "drizzle-orm";

import { communityEmail } from "../src/community-email";
import { sendEmail } from "../src/email";

// Resend allows 2 requests a second on the default plan; stay comfortably under.
const DELAY_MS = 600;

const args = process.argv.slice(2);
const live = args.includes("--send");
const flagValue = (name: string) =>
	args.find((arg) => arg.startsWith(`--${name}=`))?.slice(`--${name}=`.length);
const onlyEmail = flagValue("email")?.trim().toLowerCase();
// Resend's free plan caps a day at 100 emails, login codes included.
const limit = Number(flagValue("limit") ?? Number.POSITIVE_INFINITY);

if (!(limit > 0)) {
	process.stderr.write(
		`--limit must be a positive number, got "${flagValue("limit")}"\n`
	);
	process.exit(1);
}

const transport =
	env.EMAIL_TRANSPORT ?? (env.NODE_ENV === "production" ? "resend" : "smtp");

// ponytail: a local log instead of a DB column, since this goes out once. A run
// from another machine won't see it and would re-send; move to an
// email_send(user_id, campaign) table if campaigns become routine. Keyed by
// transport so a local Mailpit run can never mark real students as sent.
const SENT_LOG = new URL(
	`community-email-sent.${transport}.log`,
	import.meta.url
);

const sleep = (ms: number) =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

// SKIP_ENV_VALIDATION bypasses zod, and with it the schema defaults, which
// would bake "undefined" into every email that goes out.
if (!(env.EMAIL_FROM && env.SUPPORT_EMAIL && env.WHATSAPP_COMMUNITY_URL)) {
	process.stderr.write(
		"Refusing to run: EMAIL_FROM, SUPPORT_EMAIL or WHATSAPP_COMMUNITY_URL is empty.\n" +
			"This usually means SKIP_ENV_VALIDATION is set. Unset it and supply a real env file.\n"
	);
	process.exit(1);
}

const alreadySent = new Set(
	existsSync(SENT_LOG)
		? readFileSync(SENT_LOG, "utf8").split("\n").filter(Boolean)
		: []
);

const students = await createDb()
	.select({ email: user.email, name: user.name })
	.from(user)
	.orderBy(asc(user.createdAt));

const unsent = students.filter(
	(student) =>
		!alreadySent.has(student.email) &&
		(onlyEmail === undefined || student.email === onlyEmail)
);
const targets = unsent.slice(0, limit);

process.stdout.write(`
  mode       ${live ? "LIVE SEND" : "DRY RUN - nothing will be sent"}
  transport  ${transport}
  from       ${env.EMAIL_FROM}
  community  ${env.WHATSAPP_COMMUNITY_URL}
  students   ${students.length} total, ${alreadySent.size} already sent
  targeting  ${targets.length} of ${unsent.length} not yet sent${onlyEmail ? ` (filter ${onlyEmail})` : ""}

`);

let failed = 0;

for (const [index, student] of targets.entries()) {
	const position = `[${index + 1}/${targets.length}]`;

	if (!live) {
		process.stdout.write(`${position} would send to ${student.email}\n`);
		continue;
	}

	try {
		// Sequential on purpose: this paces sends under the provider's rate limit.
		// biome-ignore lint/performance/noAwaitInLoops: throughput is deliberately capped
		await sendEmail({
			to: student.email,
			...communityEmail({
				communityUrl: env.WHATSAPP_COMMUNITY_URL,
				name: student.name,
				supportEmail: env.SUPPORT_EMAIL,
			}),
		});
		appendFileSync(SENT_LOG, `${student.email}\n`);
		process.stdout.write(`${position} sent to ${student.email}\n`);
	} catch (error) {
		failed += 1;
		const reason = error instanceof Error ? error.message : String(error);
		process.stderr.write(`${position} FAILED ${student.email} - ${reason}\n`);
	}

	await sleep(DELAY_MS);
}

process.stdout.write(
	live
		? `\nSent ${targets.length - failed}, failed ${failed}. Re-run to retry failures.\n`
		: "\nDry run. Re-run with --send to deliver these.\n"
);
process.exit(failed > 0 ? 1 : 0);
