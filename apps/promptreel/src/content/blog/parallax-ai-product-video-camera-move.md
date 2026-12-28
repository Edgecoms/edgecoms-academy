---
title: "Parallax for AI Video: Plan Depth Before You Animate"
seoTitle: "Parallax for AI Video: Plan Depth Before You Animate | Promptreel"
description: Prepare a branded starting image for AI video, separate foreground and background, and plan a camera move that keeps the product readable.
date: 2026-12-07
category: Visual Production
cover: /media/blog/parallax-ai-product-video-camera-move-cover.webp
coverAlt: "Parallax: Make Depth Move, with a MORROW citrus-tonic bottle and foreground glass."
aiCover: true
related:
  - add-voice-sound-ai-videos
  - ai-filmmaking-2026
  - ai-image-video-glossary-2026
---

Before asking an AI video model to move the camera, give that camera somewhere to go.

A bottle against a flat wall leaves very little to work with. Put a glass near the lens, the bottle farther back and a row of lights behind it, and the image begins to suggest a space the camera could travel through. That arrangement is the useful starting point for parallax.

The example here is MORROW, a fictional citrus-tonic brand. Its cream label, tall green wordmark and thin orange arch give the bottle a definite identity. A ribbed glass and a cut lime sit close to the viewer. The bottle occupies the middle of the scene. Dark teal tiles and amber lamps sit behind it.

This is a completed starting-frame exercise, not a demonstration of a finished camera move. The image was generated using the option labeled GPT Image 2.0 (gpt-image-2) in PromptWise, an image and video platform affiliated with Promptreel Bootcamp. We’ll use that frame to plan a restrained sideways move and decide what a video would have to preserve before it could become a usable product shot.

![MORROW citrus-tonic bottle on a green marble bar, with a near glass and lime and distant amber lamps.](/media/blog/parallax-ai-product-video-camera-move-base.webp)

Actual 2560-by-1440 starting frame, generated with GPT Image 2.0 in PromptWise. MORROW is fictional; no finished video is claimed.

## Watch the spaces between objects

Parallax is a change in the apparent position of things at different depths when the viewpoint changes. In [their filmmaking tutorial](https://www.fenchel-janisch.com/parallax-effect-filmmaking-tutorial/), Fenchel & Janisch describe an effect in which “the foreground and background appear to move at different speeds.”

Think about looking past a nearby window frame toward a building across the street. As you move sideways, the frame shifts across your view more noticeably than the distant building. Neither object needs to move. Your changing viewpoint creates the relative motion.

For the MORROW setup, the useful relationship is between the near glass, the bottle and the distant bar. The glass should appear to shift more than the bottle during a small sideways camera translation. The background should shift less. That changing relationship can make the scene feel spatial, even when the product itself remains still.

It is a different idea from moving every pixel of a photograph together. A flat sideways slide changes the framing, but it does not reveal a changing relationship between near and far objects. Watch the gaps around the bottle rather than judging the effect by how much activity fills the screen.

## Put depth into the still first

I’d arrange three clear planes before worrying about a motion prompt. The foreground gives you something nearby to move past. The middle holds the object people need to see. The background establishes the room without demanding equal attention.

The MORROW glass is large because it is close to the viewpoint. Its ribbing catches the light, but it is softer than the bottle. The cut lime reinforces the near plane without covering the label. Behind them, the bottle stays readable against the darker bar. The lamps repeat into the distance and help the background feel larger than a painted backdrop.

Use the sharp details as inspection points: the cap, label boundary and exact words. The near glass is deliberately soft, and the tile joints are too faint to be a reliable fine-detail check. Compare the glass silhouette, lamp positions, window edge and counter reflection instead. The extra lime wedge beside the bottle is another object that should stay coherent.

![Three crops identify the near glass and lime, the middle MORROW bottle, and the far lamps and bar.](/media/blog/parallax-ai-product-video-camera-move-depth-plan.webp)

A teaching layout made from crops of the same source frame. Compare silhouettes and positions in soft areas; inspect the sharp cap and label closely.

The source frame is 2560 by 1440 pixels, a 16:9 composition generated with the high-quality 2K setting. Those are this file’s measured dimensions and selected settings. Keep the original frame so you can compare later results against it.

Promptreel Bootcamp’s [guide to photorealistic AI prompts](/blog/photorealistic-ai-prompts-guide-2026/) is useful for describing the materials in a scene like this. Here, the cold glass, textured paper and reflective stone need different treatment. Calling everything glossy would flatten the distinctions that make the bottle feel believable.

## Make the label part of the composition

A product-video reference should already show the product clearly. Asking the video model to rescue an unreadable label adds another job before the camera has even started moving.

In this frame, the label reads “MORROW”, “CITRUS TONIC” and “250 ml”. The name is prominent, the descriptor explains the product, and the quantity stays smaller. The narrow orange arch belongs to the identity without becoming a badge or an unsupported claim about what is inside the bottle.

For a real product, supply an authorized reference photograph and compare the generated frame with it. Check the cap, bottle proportions, label shape, words and quantity. A fictional brand lets you practice art direction; it does not establish that a real product’s packaging has been preserved.

Leave a route for the camera. If the foreground glass already covers half the name, a sideways move may hide even more of it. If the bottle touches the edge of the frame, the requested translation may push it out. I’d choose a less dramatic starting composition if that is what keeps the important information visible.

You can adapt this starting-frame direction:

“Create a realistic product photograph for a fictional citrus tonic. Place the referenced bottle in the middle distance on a dark green marble bar, with its cream label fully visible. Put a softly focused ribbed glass and cut lime close to the left foreground. Keep teal tiles and warm amber lamps farther behind. Show separate depth planes, believable condensation, paper and stone. Preserve all label words. Leave space around the bottle for a small sideways camera move.”

Supply the image reference through the tool’s reference-image input. The prompt describes how to arrange the scene; it does not replace the product reference itself.

## Ask for one camera move

For this setup, I’d begin with a slow truck to the right. Trucking means moving the camera sideways. [Google’s video prompting guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/video-gen-prompt-guide) distinguishes that translation from a pan, which rotates the camera, and a zoom, which changes focal length. Those are useful distinctions when choosing what to ask for.

Google’s guide describes its own video system. Its terminology helps explain the shot, but it does not guarantee how a different model will interpret the words. In any image-to-video tool, judge the actual result rather than assuming the command has been obeyed.

A focused motion brief could read:

“Slowly truck the camera right along the bar in one five-second shot. Keep the viewing direction nearly constant and the bottle fully visible. The nearby glass and lime appear to shift left more than the bottle; the distant wall shifts less. All objects remain stationary. Keep the label, bottle shape, exposure and focus stable. Ease to a stop for the final half-second.”

The five seconds and final half-second are proposed timing choices, not measured results. They are not instructions for a particular Google model. Select a duration your chosen image-to-video model actually supports, then check the pace and ending.

I’d avoid adding an orbit, a zoom, a focus pull and moving liquid to this first brief. Each creates another source of change. The point of this exercise is to recognize relative movement between depth planes while protecting the product.

The [guide to writing AI video prompts](/blog/how-to-write-ai-video-prompts-that-actually-work/) develops the habit of describing motion while letting the reference carry the look. For this product brief, also name the details that must stay stable.

## Know what would count as the wrong result

An orbit can produce parallax too. It is not inherently a failed shot. It would, however, be a different result from the restrained lateral move planned here, particularly if it reveals a side of the bottle that the reference does not clearly describe.

A pan rotates the view and can move the bottle across the frame. A zoom changes its apparent size. A focus pull changes which depth plane looks sharp. None of those should be mistaken for proof that the requested sideways translation happened.

When reviewing a render, first watch it at normal speed. Does the bottle hold your attention? Does the near glass pass naturally across the view? Is there a useful ending, or does the clip stop in the middle of a distracting movement?

Then pause near the beginning, middle and end. Compare the gaps between the glass, bottle and background. Inspect the wordmark at full size. Watch for letters changing shape, a cap being replaced, a second reflection turning into another object, or the bottle seeming to slide independently across the counter. Check that the bright window stays consistent rather than swelling into a changing white patch.

Those checks are acceptance criteria for a future render. The starting frame cannot prove that the animation will preserve them. A frame can be convincing while the video introduces a defect halfway through.

## Use a more controlled method when the product needs it

There is another route when a generated camera move changes too much: separate a still image into foreground, subject and background layers, then animate their relationship in a compositor. [Adobe’s picture-animation tutorial](https://helpx.adobe.com/ph_fil/after-effects/how-to/animate-picture.html) explains a layered approach to parallax, and [its camera documentation](https://helpx.adobe.com/after-effects/desktop/work-with-layers/camera-layer/cameras-lights-points-interest.html) distinguishes tracking from orbiting.

That method involves preparation. An object moving out of the way can expose an area that was hidden in the original photograph. You need a believable background behind it, clean cutout edges and enough image area to support the planned move. Layers do not automatically reconstruct a complete three-dimensional room.

For a strict packaging job, that extra control may be worth the work. For an exploratory concept, a generated move may be useful if it survives inspection. The choice should follow the tolerance for changes in the final deliverable, not simply which method sounds more advanced.

Promptreel Bootcamp’s [guide to AI video for business](/blog/ai-video-for-business-guide-2026/) provides broader context for choosing a useful deliverable. For this exercise, the promise stays small: one recognizable product, a readable starting frame and a camera move with a clear purpose.

Before animating, point to the near, middle and far planes in your image. Explain which should appear to move most, what must remain readable and where the shot should end. If those decisions are clear, you have a brief you can evaluate. If they are not, improve the still before paying for more motion.

## Sources and visual credits

[Fenchel & Janisch parallax filmmaking tutorial](https://www.fenchel-janisch.com/parallax-effect-filmmaking-tutorial/)

[Adobe animate a picture](https://helpx.adobe.com/ph_fil/after-effects/how-to/animate-picture.html)

[Google video prompt guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/video-gen-prompt-guide)

[Adobe camera layers](https://helpx.adobe.com/after-effects/desktop/work-with-layers/camera-layer/cameras-lights-points-interest.html)

Images generated for this article through PromptWise using GPT Image 2.0. Campaign typography, teaching layouts and diagrams were prepared separately where shown. Brands and examples are fictional. No external reference photographs were used.
