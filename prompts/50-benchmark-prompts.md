# 50 Standardized AI Video & Image Benchmark Prompts (2026)

All 50 prompts are also available in machine-readable formats: [`benchmark-prompts.json`](./benchmark-prompts.json) and [`benchmark-prompts.csv`](./benchmark-prompts.csv).

Each entry pairs a controlled prompt with target models (**Seedance 2.5**, **Kling 4.0 / Kling Image 4.0**, **Veo 3.1**, **Midjourney Niji 8**, **GPT Image 2.5**), recommended parameters, evaluation focus, and reference guides/tools.

## Cinematic Camera & FPV Motion (10 Prompts)

### V01 — Continuous FPV trajectory, zero annotation leakage

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `image-to-video + drawn route`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/seedance-2-5-fpv-drone-video) · [Try Workflow](https://www.weryai.com/image-to-video)

```text
Generate a 15-second cinematic first-person FPV drone flight in one continuous take, using the uploaded image as the scene and route reference. Begin beside Tokyo Tower at sunset, accelerate upward, bank around the observation deck, weave smoothly across the rooftops and glass high-rises, and finish opening onto the wide twilight skyline. Preserve the reference lighting and atmosphere. Do not show any drawn route lines, arrows, numbers, labels, captions, logos, or cuts.
```

![V01 reference visual](https://static.weryai.com/2632256/cms/seedance-2-5-fpv-image4-411f6b0eef96.png)

### V02 — 180-degree arc tracking, wet surface reflections, joint audio

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/text-to-video)

```text
A single unbroken Steadicam tracking shot following a street violinist walking through a rain-slicked Kyoto alley at night. Warm paper lanterns reflect on wet cobblestones. Camera starts behind her shoulder, smoothly arcs 180 degrees to her face as she begins playing, capturing raindrops hitting the violin bow and faint breath vapor in the cool air. Natural violin melody and distant rain ambience.
```

### V03 — Timestamped multi-beat crane transition, 21:9 framing

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `21:9` | **Duration**: `15s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video/kling-ai)

```text
Anamorphic 21:9 crane shot descending through morning mist over a terraced tea plantation in Hangzhou. [0-5s] High aerial reveal of sunlit mist rolling across green ridges. [5-10s] Smooth crane drop down to two farmers picking leaves by hand. [10-15s] Slow push-in to dewdrops trembling on fresh tea shoots. Ambient birdsong and rustling leaves, natural 35mm film grain.
```

### V04 — Mechanical physics & macro focus pull

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026) · [Try Workflow](https://www.weryai.com/video/veo/veo-3-1)

```text
Macro dolly zoom inside an antique brass watchmaker workshop. Camera glides past spinning escapement gears and ruby bearings into extreme shallow depth of field while warm desk-lamp light glints across brushed steel. Subtle mechanical ticking grows louder as the lens approaches the balance wheel. No warping gears, physically coherent meshing teeth.
```

### V05 — Vehicle physics, dust particle lighting, low-angle stability

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026) · [Try Workflow](https://www.weryai.com/video/runway-ai-4-5)

```text
One-take low-angle tracking shot moving backward ahead of a vintage 1970s rally car drifting along a dusty gravel mountain hairpin at golden hour. Plumes of sunlit dust billow behind rear tires; camera stays low near the bumper, feeling subtle road vibration before tilting up as the car accelerates into the sunset valley. Realistic engine roar and gravel spray.
```

### V06 — Vertical pull-back geometry, water ripple realism

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/video/seedance)

```text
Slow overhead top-down drone shot pulling straight upward from a lone swimmer floating calmly in turquoise Icelandic geothermal water surrounded by black volcanic basalt and drifting steam. Water ripples expand symmetrically. Calm wind and gentle water lapping audio.
```

### V07 — Vertical composition, steam dynamics, whip-pan continuity

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `9:16` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-seedance-2-5-platforms-2026) · [Try Workflow](https://www.weryai.com/text-to-video)

```text
Vertical 9:16 handheld whip-pan transition inside a neon-lit Seoul ramen shop at midnight. Camera starts close on bubbling tonkotsu broth and rising steam, whips right to the chef tossing noodles in a metal strainer, then settles on a steaming bowl placed on the wooden counter. Crisp kitchen sizzle and lively background chatter.
```

### V08 — Atmospheric lighting transition (cool moonlight to warm amber)

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video/kling-ai)

```text
Slow push-in down a dim, snow-dusted concrete hallway inside an abandoned observatory. Frost crystals coat broken skylights as pale blue moonlight illuminates floating dust motes. Halfway down, a heavy steel door creaks slightly open, revealing warm amber light spilling across the icy floor. Haunting wind whistle and metallic creak.
```

### V09 — Glass pass-through transition, ocean wave simulation

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `first-last-frame`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/image-to-video)

```text
Smooth continuous camera orbit starting from a tight close-up of a glowing lighthouse lantern room at dusk and pulling out through the glass panes to reveal a stormy Atlantic cliffside with crashing white waves below. Consistent twilight sky and sea spray.
```

### V10 — Multi-round video extension without subject drift

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `video-extension`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/ai-video-extender)

```text
Continue the existing shot seamlessly without cuts: camera pulls backward out of a warm subway carriage onto the bustling evening platform, follows the same passenger in a camel trench coat up the escalator, and emerges onto a rain-lit city street. Keep identical face, wardrobe, and color grading.
```

![V10 reference visual](https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-extension.jpg)

## 30s Storytelling & Native Dialogue (10 Prompts)

### V11 — 30s multi-beat continuity across drastic lighting changes

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `30s` | **Control**: `timestamped-text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/video/seedance)

```text
[0-8s] Backstage dressing room: a female singer in a silver stage jacket adjusts her in-ear monitor in front of mirror bulbs, taking a deep breath. [8-18s] Tracking shot from behind as she walks down a dark corridor toward roaring crowd noise and blinding stage lights. [18-30s] Wide reverse angle as she steps onto the arena stage, lifts the microphone, and waves under sweeping spotlights. Preserve exact face and jacket across all lighting shifts.
```

![V11 reference visual](https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-stage.jpg)

### V12 — Dialect lip-sync, natural elderly facial micro-expressions

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `20s` | **Control**: `text-to-video + dialogue`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video/kling-ai)

```text
Sunlit Hong Kong apartment living room in late afternoon. An elderly grandfather pours hot oolong tea into two porcelain cups while smiling gently at someone off-camera. He looks up and speaks warmly in natural Cantonese: "得闲饮茶啦，慢慢坐唔使急" (Have tea when you have time, sit slowly, no rush). Soft clinking porcelain, gentle ceiling fan hum, authentic lip-sync and subtle hand tremors.
```

![V12 reference visual](https://www.wery.ai/blog-media/kling-4-new-features/tea-case-study.png)

### V13 — Two-speaker dialogue turn-taking without voice swap

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `text-to-video + dialogue`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video/veo/veo-3-1)

```text
Two-shot over a café corner table in rainy London. A software engineer in a dark sweater slides a handwritten notebook across the table and says calmly in British English: "We shipped the fix ten minutes ago." His colleague raises an eyebrow, takes a sip of espresso, and laughs quietly: "Good—now check the metrics." Natural conversational pacing, accurate turn-taking lip-sync, rain tapping glass.
```

### V14 — Crowded multi-subject stability & instrument-audio sync

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `30s` | **Control**: `multi-reference`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/video/seedance)

```text
[0-10s] Wide establishing shot of a concert hall with a lead vocalist, grand pianist, string orchestra, and choir on tiered risers under warm golden beams. [10-20s] Medium dolly across the pianist hands moving accurately along the keys to the swelling orchestral chorus. [20-30s] Sweeping crane shot over the standing audience back to the soloist holding the final note. Synchronized live symphonic audio.
```

![V14 reference visual](https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-concert.jpg)

### V15 — Keyframe-anchored suspense pacing & object reveal

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `keyframes`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video/kling-ai)

```text
Three-beat suspense reveal: [0-5s] Static wide shot of an empty sunlit wooden doorway with sheer curtains swaying. [5-10s] A detective in a charcoal blazer steps into frame, stops abruptly, and looks down in quiet shock. [10-15s] Smooth tilt down to a brass compass spinning slowly on the floorboards. Minimal tension drone and creaking wood.
```

### V16 — Hand-object interaction (wet clay) + synchronous narration

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `text-to-video + dialogue`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026) · [Try Workflow](https://www.weryai.com/video/veo/veo-3-1)

```text
Late-night documentary interview inside a dimly lit pottery studio. A ceramic artist with clay-dusted hands shapes a spinning stoneware vase on the wheel while speaking naturally in English: "Every crack tells you where the heat moved too fast." Shallow depth of field, warm tungsten key light, subtle spinning wheel hum.
```

### V17 — Animal physics, cause-and-effect reaction timing

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `20s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/text-to-video)

```text
A golden retriever puppy cautiously approaches a small frog sitting on a wet garden stepping stone after rain. [0-7s] Puppy lowers its nose curiously and sniffs. [7-13s] Frog suddenly leaps into the grass; puppy hops backward in startled surprise, ears flopping. [13-20s] Puppy tilts its head, wags its tail, and trots after it. Natural garden birds and soft paws on stone.
```

### V18 — Selective relighting without identity or geometry drift

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `targeted-video-edit`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Try Workflow](https://www.weryai.com/video-to-video)

```text
Edit @Video1: shift the lighting from overcast noon to late-afternoon golden amber sunlight entering from camera left, while preserving the performer facial identity, wardrobe, body motion, framing, and clip timing. Do not introduce new props or change the camera path.
```

### V19 — Multi-angle camera perspective consistency

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `camera-edit`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/video-to-video)

```text
Re-render the animated kitchen scene across three coherent camera viewpoints—wide establishing view, side medium angle, and over-the-counter close-up—while maintaining identical character design, utensils, lighting, and motion rhythm.
```

![V19 reference visual](https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-camera-edit.jpg)

### V20 — Low-gravity particle dynamics & helmet reflection consistency

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `15s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026) · [Try Workflow](https://www.weryai.com/video/sora/sora-2)

```text
Cinematic sci-fi teaser: a lone astronaut in a weathered white EVA suit kneels on reddish Martian regolith, brushes fine dust off a partially buried metallic artifact, and stands as distant dust devils drift across the pale amber horizon. Realistic low-gravity dust fallout and muffled helmet breathing audio.
```

## Product Ads & Commercial Workflows (10 Prompts)

### V21 — 4-beat commercial ad flow & liquid physics

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `30s` | **Control**: `image-to-video + timestamped`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/image-to-video)

```text
[0-6s] Establish a matte black espresso machine on a warm walnut kitchen counter with a slow push-in. [7-16s] A barista hand locks the portafilter and pulls a rich tiger-striped espresso shot in medium close-up. [17-25s] Smooth transition to steamed microfoam pouring a crisp rosetta into a ceramic cup while keeping identical lighting and countertop. [26-30s] Pull back to a clean hero shot with steam gently rising. Crisp espresso extraction sound.
```

### V22 — 360-degree product geometry & glass refraction preservation

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `9:16` | **Duration**: `10s` | **Control**: `image-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/image-to-video)

```text
Studio 360-degree turntable rotation of a frosted glass perfume bottle resting on dark wet slate with a single crimson botanical sprig beside it. Soft rim light glides across the glass edges and golden liquid refraction remains physically accurate without label distortion. Minimalist luxury ambient chime.
```

![V22 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image8.jpg)

### V23 — High-speed fluid/mist simulation & metallic reflections

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `9:16` | **Duration**: `10s` | **Control**: `image-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-seedance-2-5-platforms-2026) · [Try Workflow](https://www.weryai.com/video/seedance)

```text
High-speed commercial macro shot of an ice-cold sparkling citrus can opening in slow motion: fine condensation beads roll down brushed aluminum, crisp mist bursts from the pull-tab, and backlit sparkling droplets float against a deep emerald backdrop. Sharp can-pop and fizz foley.
```

### V24 — Fabric & hair physics, luxury editorial color fidelity

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `image-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/image-to-video)

```text
Editorial fashion campaign film: a model wearing a soft cream wool coat and holding a structured tan leather bag walks calmly across a misty Scottish highland ridge. Wind lifts individual hair strands and coat hem naturally while camera glides sideways on a dolly track. Soft highland wind audio.
```

![V24 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image1.jpg)

### V25 — Object swap preservation inside existing commercial footage

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `video-editing`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/video-to-video)

```text
Replace the perfume bottle inside the open velvet gift box in @Video1 with the white ceramic skincare jar from @Image1. Keep the hand opening motion, ribbon movement, studio lighting, shadows, and camera path completely unchanged.
```

### V26 — Material deformation (mesh/foam) + multi-beat ad pacing

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `9:16` | **Duration**: `15s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026) · [Try Workflow](https://www.weryai.com/video/kling-ai)

```text
Three-selling-point sneaker ad in 9:16 vertical format: [0-5s] Close-up of ultra-light woven mesh flexing as a runner pushes off wet asphalt. [5-10s] Slow-motion side impact showing responsive foam midsole compression and water splash. [10-15s] Hero shot of the sneaker landing cleanly on a minimalist concrete pedestal under studio rim light. Punchy percussive sound design.
```

### V27 — Straight architectural lines without perspective wobble

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026) · [Try Workflow](https://www.weryai.com/video/veo/veo-3-1)

```text
Architectural interior showcase: smooth forward glide through a minimalist Nordic living room as sunlight shifts across travertine stone tables, linen curtains sway lightly beside an open terrace, and dust motes shimmer in afternoon light. Quiet coastal breeze ambience.
```

### V28 — Viscous fluid simulation & realistic food texture

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Try Workflow](https://www.weryai.com/text-to-video)

```text
Culinary tabletop shot: warm golden honey drizzles in a continuous glossy ribbon from a wooden dipper onto stacked ricotta pancakes topped with fresh figs. Camera pushes slowly inward as light catches translucent amber folds. Soft acoustic ambience.
```

### V29 — Five-finger hand realism & rigid packaging geometry

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `text-to-video`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026) · [Try Workflow](https://www.weryai.com/video/runway-ai-4-5)

```text
Unboxing sequence from a clean overhead camera: two hands lift the matte linen lid off a minimalist wireless headphone case, revealing brushed titanium earcups nestled inside molded pulp packaging. Natural studio softbox light, realistic finger articulation, crisp cardboard friction sound.
```

### V30 — Temporal flicker-free video-to-anime stylization

- **Modality**: `video` | **Models**: Seedance 2.5, Kling 4.0, Veo 3.1 | **Aspect Ratio**: `16:9` | **Duration**: `10s` | **Control**: `video-stylization`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/video-to-anime)

```text
Transform live-action skateboarder footage gliding down a sunlit coastal boardwalk into a hand-painted 1990s Japanese cel-anime sequence while preserving exact board tricks, wheel spin, shadow placement, and camera tracking speed.
```

## Anime, OC Design & Manga Consistency (10 Prompts)

### I31 — Multi-view OC turnaround consistency

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
anime character reference a girl in a white swimsuit with short lime green hair, and blue eyes, three-view turnaround sheet (front, side, back) on clean neutral studio backdrop, crisp anime linework, consistent proportions and accessories
```

![I31 reference visual](https://www.wery.ai/blog-media/midjourney-niji-8/official-character-reference.webp)

### I32 — Two-image character + environment composition edit

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `16:9` | **Control**: `two-image-edit`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/image-to-image)

```text
put the girl onto a white boat with the blue sea in the background, like the second picture, with snorkel mask, she is adjusting her mask
```

![I32 reference visual](https://www.wery.ai/blog-media/midjourney-niji-8/official-boat-result.webp)

### I33 — Multi-object spatial reasoning & color attribute binding

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
anime screenshot, a woman with short, lime green hair, blue eyes, white shirt, sitting on a bed, packing a white sundress into a teal suitcase, pink flamingo inner tube in the background
```

![I33 reference visual](https://www.wery.ai/blog-media/midjourney-niji-8/official-spatial-packing.webp)

### I34 — Multi-panel narrative progression in one generation

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `2:3` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
manga panel of girl with short hair on a trip. top panel the air plane lands, middle panel the wheels on her suitcase, bottom panel she looks pleased, the airport is in the background
```

![I34 reference visual](https://www.wery.ai/blog-media/midjourney-niji-8/official-airport-manga.webp)

### I35 — Minimal localized edit without altering untouched regions

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `4:3` | **Control**: `single-image-edit`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [Try Workflow](https://www.weryai.com/image-to-image)

```text
add a single hair bun to the top of this girl head while keeping her exact facial expression, outfit, camera in hand, lighting, and outdoor park background untouched
```

![I35 reference visual](https://www.wery.ai/blog-media/midjourney-niji-8/official-hair-bun-after.webp)

### I36 — Expressive OC character sheet & fine detail consistency

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `4:5` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/features/ai-oc-character-sheet-guide) · [Try Workflow](https://www.wery.ai/en/explore/templates)

```text
Original anime character scrapbook reference sheet: an anime girl with short silver hair, amber eyes, a small beauty mark beneath her left eye, oversized black jacket, silver rings and headphones. Includes full-body pose, four expression close-ups, outfit detail callouts, hand-drawn ink and watercolor notebook aesthetic.
```

![I36 reference visual](https://www.wery.ai/blog-media/ai-oc-character-sheet-guide/oc-template-example.png)

### I37 — Cross-environment storyboard continuity (Series Mode)

- **Modality**: `image` | **Models**: Kling Image 4.0, Midjourney Niji 8, GPT Image 2.5 | **Aspect Ratio**: `16:9` | **Control**: `series-storyboard`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/ai-image)

```text
Coordinated 3-frame storyboard of an armored silver-and-cobalt mecha explorer: Frame 1 wide shot traversing a snow-covered ruined avenue, Frame 2 medium shot inside an overgrown glass greenhouse, Frame 3 close-up inspecting glowing moss inside ancient stone ruins. Keep identical armor plating, proportions, and weathered decals across all three frames.
```

![I37 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image6.jpg)

### I38 — Complex creature + costume silhouette synthesis

- **Modality**: `image` | **Models**: Kling Image 4.0, Midjourney Niji 8, GPT Image 2.5 | **Aspect Ratio**: `3:4` | **Control**: `multi-image-reference`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
Fantasy concept illustration of a forest scout wearing carved leaf-like emerald armor with crimson shoulder pauldrons, riding a giant iridescent green beetle mount along a sunlit mossy ridge. Crisp painterly textures, cohesive botanical palette, heroic low-angle framing.
```

![I38 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image5.jpg)

### I39 — Likeness-preserving stylized game-art filter

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `3:4` | **Control**: `image-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/features/gta-6-ai-photo-filter) · [Try Workflow](https://www.weryai.com/image-to-image)

```text
Restyle the uploaded portrait into bold GTA 6 Vice City loading-screen illustration art: warm Miami sunset gradient sky, palm silhouettes, high-contrast cel shading, crisp ink outlines, vibrant coral and teal highlights, preserving the exact facial likeness and hairstyle.
```

![I39 reference visual](https://www.wery.ai/blog-media/gta-6-ai-photo-filter/gta-style-portrait.png)

### I40 — Traditional medium texture fidelity (gouache/paper)

- **Modality**: `image` | **Models**: Midjourney Niji 8, Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `1:1` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/features/best-ai-image-templates-2026) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
Tactile gouache-on-cotton-paper fairy tale illustration of a tiny fox postman carrying a miniature leather satchel across a rain-washed cobblestone bridge beneath glowing autumn lanterns. Visible matte brush grain, gentle storybook warmth, clean edges.
```

![I40 reference visual](https://www.wery.ai/blog-media/best-ai-image-templates-2026/gouache-paper-illustration.png)

## Cinematic Lighting, Typography & Precision Editing (10 Prompts)

### I41 — Directional warm-vs-cool window lighting contrast

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0, Midjourney Niji 8 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
An adult woman in an ivory shirt stands beside a tall apartment window at dawn. One broad stripe of warm sunlight illuminates her near eye and cheek. The far side of her face falls into soft cool-blue shadow. Natural skin texture, a dark uncluttered room, close portrait, restrained film grain. Landscape 16:9, editorial photography, no text, logos, or watermark.
```

![I41 reference visual](https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image1-72b48d35c006.png)

### I42 — Practical interior amber light vs cool exterior dusk

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0, Midjourney Niji 8 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
An adult woman in a crimson coat sits beside a curved diner window after sunset. One amber pendant lamp softly lights her face and a white coffee cup. Outside, the evening is deep petrol blue. Rain on the glass catches small highlights. Medium composition, quiet expression, restrained film grain, landscape 16:9, no readable text or watermark.
```

![I42 reference visual](https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image2-8a37b9c13dce.png)

### I43 — Rim-light separation & bicycle structural geometry

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0, Midjourney Niji 8 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
A cyclist stands beside a bicycle at the edge of a dark road at blue hour. A low light behind and slightly to the right traces the helmet, shoulder and bicycle frame. The front of the figure remains subdued but readable. Wide composition, clear silhouette against a pale strip of sky, no visible signage, landscape 16:9.
```

![I43 reference visual](https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image3-7cd951aec9e6.png)

### I44 — Hard geometric spotlight & shadow discipline

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0, Midjourney Niji 8 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
An adult dancer in a scarlet dress stands inside a cobalt architectural space. Sunlight through a high circular opening creates one clean pool of light across the floor. The dress is bright and tactile; the surrounding room stays blue and dark. Full figure, geometric composition, crisp directional shadows, landscape 16:9.
```

![I44 reference visual](https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image4-22827466cade.png)

### I45 — Soft directional studio wrap & tactile ceramic glaze

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0, Midjourney Niji 8 | **Aspect Ratio**: `16:9` | **Control**: `text-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
A matte ceramic espresso cup stands against a deep burgundy background. A large soft light from upper left creates a broad highlight along the rim and gentle shading across the glaze. A restrained reflected fill reveals the handle. Tight product photograph, rich color, clean surface, no lettering, landscape 16:9.
```

![I45 reference visual](https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image5-e99c50fb12fd.png)

### I46 — Faithful sketch geometry-to-photorealism translation

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0 | **Aspect Ratio**: `16:9` | **Control**: `sketch-to-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2) · [Try Workflow](https://www.weryai.com/image-to-image)

```text
Transform the uploaded monochrome pencil mountain-valley sketch into a photorealistic alpine autumn sunrise photograph. Follow the exact ridge contours, foreground river curve, and pine tree clusters from the sketch. Crisp atmospheric depth, natural golden-hour side light.
```

![I46 reference visual](https://www.wery.ai/blog-media/gpt-image-2-5-vs-gpt-image-2/sketch-to-landscape.jpg)

### I47 — Strict identity & print-to-studio fidelity

- **Modality**: `image` | **Models**: GPT Image 2.5, Kling Image 4.0 | **Aspect Ratio**: `4:5` | **Control**: `reference-preservation`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2) · [Try Workflow](https://www.weryai.com/photo-restoration)

```text
Recreate the printed portrait from the uploaded reference as a clean digital studio photograph against the same sage-green seamless backdrop, preserving the subject exact facial structure, expression, hair parting, and jacket folds without over-smoothing skin.
```

![I47 reference visual](https://www.wery.ai/blog-media/gpt-image-2-5-vs-gpt-image-2/reference-preservation.png)

### I48 — Dual-plane typography (in-scene object + graphic headline)

- **Modality**: `image` | **Models**: Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `3:4` | **Control**: `text-in-image`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/text-to-image)

```text
High-fashion winter sports poster: a snowboarder mid-air against a crisp cobalt sky with bold clean display typography reading "ALPINE 2026" across the upper sky and matching angled wordmark lettering printed directly onto the bottom deck of the snowboard. Sharp snow spray, authentic lens flare, zero misspelled glyphs.
```

![I48 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image3.jpg)

### I49 — In-place typography replacement without layout shift

- **Modality**: `image` | **Models**: Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `3:4` | **Control**: `text-edit`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/image-text-translate)

```text
Edit the uploaded blue surreal poster: replace only the main white serif headline "FALLING" with "KLING" in matching font weight, kerning, and subtle atmospheric fade, while keeping the floating figure, cloud texture, and bottom subtitle text unchanged.
```

![I49 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image4.jpg)

### I50 — Exact HEX brand-color binding on multiple objects

- **Modality**: `image` | **Models**: Kling Image 4.0, GPT Image 2.5 | **Aspect Ratio**: `16:9` | **Control**: `hex-color-control`
- **Reference**: [Technical Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [Try Workflow](https://www.weryai.com/ai-image)

```text
Editorial street photograph of a classic sports coupe painted exact canary yellow (#F5C400) parked beside a modernist concrete gallery while a pedestrian walks past in a tailored crimson coat (#C81E2B). Natural overcast daylight, neutral gray pavement, accurate metallic paint reflection.
```

![I50 reference visual](https://www.wery.ai/blog-media/kling-image-4-0/image7.jpg)
