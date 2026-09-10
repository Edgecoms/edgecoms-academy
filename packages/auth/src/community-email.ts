import { escapeHtml, firstName } from "./welcome-email";

const PREHEADER =
	"It&#39;s not how much you learn. It&#39;s how often you come back to an idea.";

interface CommunityEmailOptions {
	communityUrl: string;
	name: string;
	supportEmail: string;
}

/** The follow-up that nudges existing students into the WhatsApp community. */
export function communityEmail({
	communityUrl,
	name,
	supportEmail,
}: CommunityEmailOptions) {
	const greeting = escapeHtml(firstName(name));

	return {
		html: `<!doctype html>
<html dir="ltr" lang="en">
  <head>
    <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
    <meta content="width=device-width, initial-scale=1" name="viewport" />
    <meta name="x-apple-disable-message-reformatting" />
    <title>The part of learning most people skip</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;-webkit-font-smoothing:antialiased">
    <div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0">${PREHEADER}</div>
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="background:#ffffff">
      <tr>
        <td align="center" style="padding:48px 20px">
          <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="max-width:500px">
            <tr>
              <td>
                <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="margin:0 auto 32px">
                  <tr>
                    <td style="border:2px solid #111213;padding:4px 10px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Courier New',monospace">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1px;line-height:13px;color:#111213">EDGECOMS</div>
                      <div style="font-size:12px;font-weight:900;letter-spacing:0.6px;line-height:15px;color:#111213">ACADEMY</div>
                    </td>
                  </tr>
                </table>

                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">Hi ${greeting},</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">There&#39;s a simple difference between knowing something and actually getting better at it.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">It&#39;s not how much you learn.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">It&#39;s how often you come back to an idea after you&#39;ve learned it.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">Think about it. You can watch a lesson, understand everything, and feel like it all makes sense. But a week later, most of it has faded.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">The people who make the most progress tend to do something much simpler: they keep good ideas around them.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">They revisit them.<br />They see how other people approach the same problem.<br />They ask questions.<br />They learn from what others are trying.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">That&#39;s one of the reasons we created the WhatsApp community alongside the course.</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">It&#39;s where we&#39;ll share more insights, useful resources, updates, and ideas beyond the lessons and where you can learn alongside everyone else taking the course.</p>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#18181b">If you haven&#39;t joined yet, you can join us here:</p>

                <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin:32px 0">
                  <tr>
                    <td align="center">
                      <a href="${communityUrl}" style="display:inline-block;background:#18181b;color:#ffffff;font-size:13px;font-weight:600;line-height:100%;text-decoration:none;padding:13px 26px;border-radius:9999px;mso-padding-alt:0px" target="_blank"><span><!--[if mso]><i style="mso-font-width:400%;mso-text-raise:20" hidden>&#8202;&#8202;</i><![endif]--></span><span style="max-width:100%;display:inline-block;line-height:120%;mso-padding-alt:0px;mso-text-raise:9px">Join the WhatsApp Community &rarr;</span><span><!--[if mso]><i style="mso-font-width:400%" hidden>&#8202;&#8202;&#8203;</i><![endif]--></span></a>
                    </td>
                  </tr>
                </table>

                <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#18181b">Hope you&#39;re enjoying the course so far, and that you&#39;re finding plenty to put into practice.</p>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#18181b">See you inside,<br />Team Edgecoms</p>

                <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin:32px 0 0">
                  <tr>
                    <td style="border-top:1px solid #e5e5e5;padding-top:20px">
                      <p style="margin:0;font-size:12px;line-height:1.6;color:#737373">Questions? Just reply to this email, or write to <a href="mailto:${supportEmail}" style="color:#737373;text-decoration:underline" target="_blank">${supportEmail}</a>.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
		subject: "The part of learning most people skip",
		text: `Hi ${firstName(name)},

There's a simple difference between knowing something and actually getting better at it.

It's not how much you learn.

It's how often you come back to an idea after you've learned it.

Think about it. You can watch a lesson, understand everything, and feel like it all makes sense. But a week later, most of it has faded.

The people who make the most progress tend to do something much simpler: they keep good ideas around them.

They revisit them.
They see how other people approach the same problem.
They ask questions.
They learn from what others are trying.

That's one of the reasons we created the WhatsApp community alongside the course.

It's where we'll share more insights, useful resources, updates, and ideas beyond the lessons and where you can learn alongside everyone else taking the course.

If you haven't joined yet, you can join us here:

Join the WhatsApp Community: ${communityUrl}

Hope you're enjoying the course so far, and that you're finding plenty to put into practice.

See you inside,
Team Edgecoms

Questions? Just reply to this email, or write to ${supportEmail}.`,
	};
}
