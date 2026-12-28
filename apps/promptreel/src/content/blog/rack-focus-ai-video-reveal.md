---
title: "Rack Focus: Make Your AI Video Reveal the Important Detail"
seoTitle: "Rack Focus: Make Your AI Video Reveal the Important Detail | Promptreel"
description: Create a five-second AI rack-focus shot using two reference frames, a focused motion prompt and practical checks for unwanted changes.
date: 2026-11-29
category: Visual Production
cover: /media/blog/rack-focus-ai-video-reveal-cover.webp
coverAlt: "Rack Focus: Guide the Eye, with a terracotta cup and cream coffee bag."
aiCover: true
related:
  - add-voice-sound-ai-videos
  - ai-filmmaking-2026
  - ai-image-video-glossary-2026
---

The cup gets your attention first. Then it softens, and the coffee bag behind it becomes clear. Nothing needs to fly into the scene. The camera does not need to race around the counter. The change in focus gives the viewer a new place to look.

That is the point of a rack focus: move attention from one subject to another within the same shot. [Nikon describes the technique](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/how-to-film-using-autofocus-rack-focus-and-manual-focus-techniques-for-video) as a gradual shift of focus between subjects, changing the emphasis of the scene. In an AI video, you are asking a model to simulate that visual behavior, rather than operating a physical lens.

The five-second example here was made from two checked reference images in PromptWise, then animated with Kling 2.5 Turbo. This method needs a model mode that accepts both a starting and an ending frame. PromptWise is an image and video generation platform affiliated with Promptreel Bootcamp. The clip shows a useful cup-to-bag focus shift, with a small amount of framing and texture drift. Let’s work through both the successful part and the imperfection, because the middle of the shot matters as much as its endpoints.

## The shot needs a reason to change focus

Start by finishing this sentence: the viewer should look at this first, then notice that.

In our fictional coffee scene, the cup introduces the everyday moment. The bag becomes the second point of interest. You could use the same structure to reveal an invitation behind a table setting or a tool behind the object it helps make. Start with a relationship that makes sense to the viewer.

If the two subjects have no meaningful relationship, the focus move can feel decorative. I’d rather make one simple reveal clear than use a complicated camera move to disguise a scene with nothing to say.

It also helps to separate rack focus from zoom. A focus pull changes which depth looks sharp. A zoom changes the angle of view and apparent framing. They can happen together in filmmaking, but they are different instructions. Asking a generator to zoom toward the bag, orbit the cup and change focus at the same time makes it harder to judge whether the focus move itself worked.

For a first exercise, keep the camera stationary and the objects still. You are giving yourself one visual change to evaluate.

## Build a scene with two readable depths

The source image places a matte terracotta cup near the camera on the left. A folded cream paper bag stands farther back on the right. Both sit on a walnut counter, lit by a window on the left.

![Opening reference: a sharp terracotta cup in the foreground and a softer coffee bag behind it.](/media/blog/rack-focus-ai-video-reveal-start.webp)

Opening reference generated with GPT Image 2.0 in PromptWise. Unbranded objects keep this first exercise simple.

That arrangement gives the shot depth without hiding the ending. You can recognize the bag before it becomes sharp. The focus shift reveals its surface more clearly; it does not have to introduce an entirely new object.

The surfaces help too. The cup’s rim and handle give you edges to inspect. The paper bag has folds and texture that make the final change visible. A blank, uniformly colored background would offer much less evidence that focus had moved somewhere specific.

Here is an adapted still-image brief you can reuse:

“A quiet product scene on a walnut counter, viewed from a fixed camera near counter height. A matte terracotta cup sits close to the camera on the left and is sharply focused. A plain cream paper coffee bag stands farther back on the right, recognizable but softly out of focus. Soft daylight enters from the left. Keep both objects fully readable as shapes. No people, lettering, logos, steam or extra props.”

The starting still was generated on October 27, 2026 with the option labeled GPT Image 2.0 in PromptWise. The request used 16:9, high quality and the 2K setting; the downloaded image measures 2560 by 1440 pixels. There are no labels on the bag. That simplifies the exercise, but it also limits what the result proves: this example cannot show that a real product’s lettering would survive the same workflow.

If your first scene feels flat, revisit the distance between the subjects rather than adding more blur everywhere. Promptreel Bootcamp’s [AI image prompt cheat sheet](/blog/ai-image-prompt-cheat-sheet-2026/) is useful for making those spatial relationships explicit.

## Approve the ending before you ask for motion

Use the checked starting image as a reference for an edited ending. Ask for the bag to become crisp and the cup to become soft, while keeping the arrangement, lighting and objects consistent.

This was the important preparation step in the example. The ending still retained the cup and bag composition while changing the intended focus state. The bag’s fold and paper grain became clearer. The cup’s edges softened.

Here is an adapted end-frame edit prompt:

“Keep the reference composition, cup, coffee bag, window, counter, lighting and colors. Change only the focus: make the cream bag in the right background crisp, including its paper grain and folded top. Make the foreground cup softly out of focus. Keep both objects in the same positions and at the same scale. Add no lettering or new objects. Do not zoom or crop.”

Compare the two images side by side before animating. Did the bag move? Did the cup change shape? Did the window light switch direction? If so, the video model would be receiving two different scenes and a request to connect them. A smooth transition between those scenes would not necessarily be a convincing focus pull.

![Opening and ending reference frames: the cup is sharp first, then the bag; slight composition differences remain.](/media/blog/rack-focus-ai-video-reveal-start-end.webp)

Generated start and end references. Mild framing and texture differences remain; this is not a calibrated optical test.

You are not checking for mathematical identity between generated images. You are checking whether the changes support the intended shot or introduce another event. A handle that changes shape is a more serious issue than a slight difference in fine surface texture.

This is also where you can decide that the move is unnecessary. If the bag is already as sharp and visually dominant as the cup in the opening, there may be little left to reveal. Fix the stills before paying to animate a weak distinction.

## Ask the clip to do one thing

For this run, Kling 2.5 Turbo in PromptWise accepted both a starting and an ending frame. The request used a five-second duration, 16:9 framing and 1080p output. This model’s available configuration does not generate audio. Check the controls offered by the exact model you select; another model or mode may not accept the same combination.

The submitted motion prompt was:

“Locked-off camera, continuous single shot. The opening holds on the sharp terracotta cup in the foreground. Slowly pull focus away from the cup toward the cream coffee bag behind it: the cup gradually becomes soft while the bag’s paper texture and folded top become crisp. Complete the focus shift smoothly and hold the sharp bag for the final second. Keep the framing and every object stationary. No zoom, dolly, pan, tilt, cut, dissolve, object movement, steam, relighting, new lettering, overlays or watermarks. Match the supplied opening and ending frames. The only intended change is the depth plane of sharpness.”

Notice that the prompt mostly describes change over time. The reference images already supply the room, objects and colors. Rewriting the entire scene in the video prompt can introduce competing instructions.

[Google’s image-to-video best-practice guidance](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/best-practice) similarly emphasizes using a strong starting image and prompting for motion. That is guidance for Google’s models, not a guarantee about Kling. Judge the generated transition itself, not the wording of a prompt that sounds convincing.

If you want to develop the wording further, Promptreel Bootcamp’s [guide to AI video prompts](/blog/how-to-write-ai-video-prompts-that-actually-work/) explains how to make movement and scene instructions more specific.

## Watch the middle, not just the endpoints

This example used one opening-still generation, one ending-frame edit and one video generation. The returned file is 1920 by 1080 pixels, runs for about five seconds and has no audio track. In the sequence, the cup becomes progressively softer while the bag becomes clearer. There is no scene cut or replacement of the objects. The ending gives the bag a readable hold.

[Watch the five-second demonstration](https://cdn.promptwise.com/6Q8RVMDPD5FlJsZa7hdcIJUC3jeIMwiF/videos/cmvqh0c41013phnr67lr20k7w.mp4)

Actual five-second silent AI demonstration generated with Kling 2.5 Turbo in PromptWise. The cup softens and the bag becomes clearer; slight framing and texture drift remain.

There is also slight framing and texture drift. I’d use this as a teaching example, not describe it as a perfectly locked camera simulation or a client-approved product shot. The intended shift in attention is visible; exact product fidelity has not been established.

Watch the clip at normal speed, then pause through the transition. Check the cup’s handle, the bag’s folded top and the counter edge. Those landmarks help you distinguish a change in sharpness from objects changing shape.

A weak result might blur the entire picture, dissolve between two different compositions, or move the bag closer instead of making it sharper. It might also reach the ending so late that the viewer has no time to notice it. In each case, identify the specific failure before changing the prompt.

One nuance is worth keeping: real lenses can show focus breathing, where the angle of view changes as focus moves. [Sony discusses that behavior](https://helpguide.sony.net/ilc/2630/v1/en/contents/breathing.html) in its breathing-compensation help guide. A tiny framing change alone therefore does not prove that a shot is impossible. Still, if your brief requires a stable product composition, visible movement can remain an unwanted result regardless of whether it resembles a physical lens behavior.

## Decide whether the reveal earns its place

The useful question is not whether the clip looks more cinematic in the abstract. It is whether the viewer notices the intended second subject, at the right moment, without being distracted by something breaking.

For a real coffee product, the next exercise would be to use authorized product photography, preserve the actual packaging and check the label throughout the move. If exact typography cannot survive, a straightforward cut to a verified detail shot may communicate the product better. That is a sensible production decision, not a failure to use enough AI.

Promptreel Bootcamp’s [image-to-video guide](/blog/image-to-video-ai-free-2026/) compares entry routes for turning photos into motion. Its free-tool focus does not mean the demonstrated PromptWise generation is free. Keep this exercise narrow: two subjects, one focus change and a readable ending.

Try your first version with ordinary objects you can distinguish easily. Approve the opening, approve the ending, and make the transition earn the five seconds between them. The finished shot should tell the eye where to go without needing an explanation underneath it.

## Sources and visual credits

[Nikon focus techniques](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/how-to-film-using-autofocus-rack-focus-and-manual-focus-techniques-for-video)

[Sony breathing compensation help guide](https://helpguide.sony.net/ilc/2630/v1/en/contents/breathing.html)

[Google video best practice](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/best-practice)

Illustrations generated for this article through PromptWise using GPT Image 2.0; video generated with Kling 2.5 Turbo; layout typography and diagrams prepared separately where shown. Examples are fictional. No external reference photographs were used.
