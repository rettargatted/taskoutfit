# Pictures, posters, covers, product photos

Start with `direction.md`. This file is how to make the chosen picture good.

## Composition
- One sentence first: what is seen and what it makes the viewer want. One main object taking a third to two thirds of the frame; everything else serves it. Odd numbers of objects sit more easily than even ones.
- Three levels: seen at once from across the room, read second, found last. If two things shout, make one of them much smaller, not slightly.
- Choose a grid on purpose. Columns: much text. Modules: many equal pieces. One big zone plus small ones: a poster with a hook. An axis, straight or tilted: few words, drama. A circle: an event or a round object. Break it once.
- Depth from three planes: something cropped near, the subject, a quiet background. Overlap type and object, but never cover a letter needed to read the word; repeat the key fact small and plain.
- Empty space is a shape: give it one large area rather than equal gaps everywhere. Looks, lines and movement point at the subject or the text, not out of the frame.
- Cut a little off the edge boldly or leave a clear margin. Almost touching looks like a mistake.

## Light and photo
- Study the object: which edge, texture or transparency makes it desirable. Light that.
- One main direction. Soft gradient light across the form reads as volume; an even front light reads flat. Fill the shadow side one to four steps darker, never black without detail unless that is the idea. Put a narrower light on the thing to look at.
- White background: bright but not burnt, the object's edge must stay visible.
- Same light direction, colour temperature and camera height for everything in one picture or series. Shadows touch the objects that cast them.
- Food: fresh texture, side or back light, steam and drops only where they would be. People: real occupation, not a smile at the camera.

## Drawn by code or generated
- A prompt names: subject and its state, camera distance and angle, lens feel, light (source, direction, hardness), background, palette, empty area for text, what must not appear. Text is added later by layout, not generated.
- In SVG: silhouette first and recognisable when filled black; then three to five tones by one light; then contact shadow, reflected light and two or three true details. A few rounded primitives are an icon, not an illustration. If a real photo is needed and there is none, say so and leave a properly sized place, or choose a direction carried by type or shape.
- Grain, blur and glow support the light. On their own they are fog.
- A logo: flat, one idea, works in one colour and at 16 px.

## Video covers
`node seen.mjs covers "<words a viewer types>" <folder>` shows the most watched covers of the same search. Note what several share and what none of them does: that gap is the place to stand. One large subject cut out from its background, one fact in up to four words, a dark and a light mass that hold at 128 px. Do not repeat the title of the video. Lower right corner belongs to the time stamp. Then `seen.mjs covers "<words>" <folder> <ours>`: ours among them without names.

## Check
`node seen.mjs pictures <folder> <file>` makes one view: full size, in a list, tiny, blurred. Look at it.

| What | How |
|---|---|
| Main thing is clear | shrink to 128 px and look |
| Hierarchy | blur the picture or half close the eyes: one spot wins |
| Text | contrast 4.5 to 1, large 3 to 1, at the darkest and lightest place under it |
| Honest edges | zoom to 200% on hands, letters, cut-outs, shadows |
| Safe area | overlay of the platform: time stamp, round crop, buttons |
| Own work | no logo, face, character or composition taken from one source |
