#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const prompts = [
  // Category 1: Cinematic Camera & FPV Motion (1-10)
  {
    id: 'V01',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'image-to-video + drawn route',
    prompt: 'Generate a 15-second cinematic first-person FPV drone flight in one continuous take, using the uploaded image as the scene and route reference. Begin beside Tokyo Tower at sunset, accelerate upward, bank around the observation deck, weave smoothly across the rooftops and glass high-rises, and finish opening onto the wide twilight skyline. Preserve the reference lighting and atmosphere. Do not show any drawn route lines, arrows, numbers, labels, captions, logos, or cuts.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/seedance-2-5-fpv-drone-video',
    tool_url: 'https://www.weryai.com/image-to-video',
    sample_image: 'https://static.weryai.com/2632256/cms/seedance-2-5-fpv-image4-411f6b0eef96.png',
    focus: 'Continuous FPV trajectory, zero annotation leakage'
  },
  {
    id: 'V02',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'A single unbroken Steadicam tracking shot following a street violinist walking through a rain-slicked Kyoto alley at night. Warm paper lanterns reflect on wet cobblestones. Camera starts behind her shoulder, smoothly arcs 180 degrees to her face as she begins playing, capturing raindrops hitting the violin bow and faint breath vapor in the cool air. Natural violin melody and distant rain ambience.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/text-to-video',
    sample_image: '',
    focus: '180-degree arc tracking, wet surface reflections, joint audio'
  },
  {
    id: 'V03',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '21:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Anamorphic 21:9 crane shot descending through morning mist over a terraced tea plantation in Hangzhou. [0-5s] High aerial reveal of sunlit mist rolling across green ridges. [5-10s] Smooth crane drop down to two farmers picking leaves by hand. [10-15s] Slow push-in to dewdrops trembling on fresh tea shoots. Ambient birdsong and rustling leaves, natural 35mm film grain.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video/kling-ai',
    sample_image: '',
    focus: 'Timestamped multi-beat crane transition, 21:9 framing'
  },
  {
    id: 'V04',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Macro dolly zoom inside an antique brass watchmaker workshop. Camera glides past spinning escapement gears and ruby bearings into extreme shallow depth of field while warm desk-lamp light glints across brushed steel. Subtle mechanical ticking grows louder as the lens approaches the balance wheel. No warping gears, physically coherent meshing teeth.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026',
    tool_url: 'https://www.weryai.com/video/veo/veo-3-1',
    sample_image: '',
    focus: 'Mechanical physics & macro focus pull'
  },
  {
    id: 'V05',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'One-take low-angle tracking shot moving backward ahead of a vintage 1970s rally car drifting along a dusty gravel mountain hairpin at golden hour. Plumes of sunlit dust billow behind rear tires; camera stays low near the bumper, feeling subtle road vibration before tilting up as the car accelerates into the sunset valley. Realistic engine roar and gravel spray.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026',
    tool_url: 'https://www.weryai.com/video/runway-ai-4-5',
    sample_image: '',
    focus: 'Vehicle physics, dust particle lighting, low-angle stability'
  },
  {
    id: 'V06',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Slow overhead top-down drone shot pulling straight upward from a lone swimmer floating calmly in turquoise Icelandic geothermal water surrounded by black volcanic basalt and drifting steam. Water ripples expand symmetrically. Calm wind and gentle water lapping audio.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/video/seedance',
    sample_image: '',
    focus: 'Vertical pull-back geometry, water ripple realism'
  },
  {
    id: 'V07',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '9:16',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Vertical 9:16 handheld whip-pan transition inside a neon-lit Seoul ramen shop at midnight. Camera starts close on bubbling tonkotsu broth and rising steam, whips right to the chef tossing noodles in a metal strainer, then settles on a steaming bowl placed on the wooden counter. Crisp kitchen sizzle and lively background chatter.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-seedance-2-5-platforms-2026',
    tool_url: 'https://www.weryai.com/text-to-video',
    sample_image: '',
    focus: 'Vertical composition, steam dynamics, whip-pan continuity'
  },
  {
    id: 'V08',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Slow push-in down a dim, snow-dusted concrete hallway inside an abandoned observatory. Frost crystals coat broken skylights as pale blue moonlight illuminates floating dust motes. Halfway down, a heavy steel door creaks slightly open, revealing warm amber light spilling across the icy floor. Haunting wind whistle and metallic creak.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video/kling-ai',
    sample_image: '',
    focus: 'Atmospheric lighting transition (cool moonlight to warm amber)'
  },
  {
    id: 'V09',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'first-last-frame',
    prompt: 'Smooth continuous camera orbit starting from a tight close-up of a glowing lighthouse lantern room at dusk and pulling out through the glass panes to reveal a stormy Atlantic cliffside with crashing white waves below. Consistent twilight sky and sea spray.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/image-to-video',
    sample_image: '',
    focus: 'Glass pass-through transition, ocean wave simulation'
  },
  {
    id: 'V10',
    category: 'Cinematic Camera & FPV Motion',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'video-extension',
    prompt: 'Continue the existing shot seamlessly without cuts: camera pulls backward out of a warm subway carriage onto the bustling evening platform, follows the same passenger in a camel trench coat up the escalator, and emerges onto a rain-lit city street. Keep identical face, wardrobe, and color grading.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/ai-video-extender',
    sample_image: 'https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-extension.jpg',
    focus: 'Multi-round video extension without subject drift'
  },

  // Category 2: Multi-Beat 30s Storytelling & Native Dialogue (11-20)
  {
    id: 'V11',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 30,
    audio: true,
    control_type: 'timestamped-text-to-video',
    prompt: '[0-8s] Backstage dressing room: a female singer in a silver stage jacket adjusts her in-ear monitor in front of mirror bulbs, taking a deep breath. [8-18s] Tracking shot from behind as she walks down a dark corridor toward roaring crowd noise and blinding stage lights. [18-30s] Wide reverse angle as she steps onto the arena stage, lifts the microphone, and waves under sweeping spotlights. Preserve exact face and jacket across all lighting shifts.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/video/seedance',
    sample_image: 'https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-stage.jpg',
    focus: '30s multi-beat continuity across drastic lighting changes'
  },
  {
    id: 'V12',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 20,
    audio: true,
    control_type: 'text-to-video + dialogue',
    prompt: 'Sunlit Hong Kong apartment living room in late afternoon. An elderly grandfather pours hot oolong tea into two porcelain cups while smiling gently at someone off-camera. He looks up and speaks warmly in natural Cantonese: "得闲饮茶啦，慢慢坐唔使急" (Have tea when you have time, sit slowly, no rush). Soft clinking porcelain, gentle ceiling fan hum, authentic lip-sync and subtle hand tremors.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video/kling-ai',
    sample_image: 'https://www.wery.ai/blog-media/kling-4-new-features/tea-case-study.png',
    focus: 'Dialect lip-sync, natural elderly facial micro-expressions'
  },
  {
    id: 'V13',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video + dialogue',
    prompt: 'Two-shot over a café corner table in rainy London. A software engineer in a dark sweater slides a handwritten notebook across the table and says calmly in British English: "We shipped the fix ten minutes ago." His colleague raises an eyebrow, takes a sip of espresso, and laughs quietly: "Good—now check the metrics." Natural conversational pacing, accurate turn-taking lip-sync, rain tapping glass.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video/veo/veo-3-1',
    sample_image: '',
    focus: 'Two-speaker dialogue turn-taking without voice swap'
  },
  {
    id: 'V14',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 30,
    audio: true,
    control_type: 'multi-reference',
    prompt: '[0-10s] Wide establishing shot of a concert hall with a lead vocalist, grand pianist, string orchestra, and choir on tiered risers under warm golden beams. [10-20s] Medium dolly across the pianist hands moving accurately along the keys to the swelling orchestral chorus. [20-30s] Sweeping crane shot over the standing audience back to the soloist holding the final note. Synchronized live symphonic audio.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/video/seedance',
    sample_image: 'https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-concert.jpg',
    focus: 'Crowded multi-subject stability & instrument-audio sync'
  },
  {
    id: 'V15',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'keyframes',
    prompt: 'Three-beat suspense reveal: [0-5s] Static wide shot of an empty sunlit wooden doorway with sheer curtains swaying. [5-10s] A detective in a charcoal blazer steps into frame, stops abruptly, and looks down in quiet shock. [10-15s] Smooth tilt down to a brass compass spinning slowly on the floorboards. Minimal tension drone and creaking wood.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video/kling-ai',
    sample_image: '',
    focus: 'Keyframe-anchored suspense pacing & object reveal'
  },
  {
    id: 'V16',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video + dialogue',
    prompt: 'Late-night documentary interview inside a dimly lit pottery studio. A ceramic artist with clay-dusted hands shapes a spinning stoneware vase on the wheel while speaking naturally in English: "Every crack tells you where the heat moved too fast." Shallow depth of field, warm tungsten key light, subtle spinning wheel hum.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026',
    tool_url: 'https://www.weryai.com/video/veo/veo-3-1',
    sample_image: '',
    focus: 'Hand-object interaction (wet clay) + synchronous narration'
  },
  {
    id: 'V17',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 20,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'A golden retriever puppy cautiously approaches a small frog sitting on a wet garden stepping stone after rain. [0-7s] Puppy lowers its nose curiously and sniffs. [7-13s] Frog suddenly leaps into the grass; puppy hops backward in startled surprise, ears flopping. [13-20s] Puppy tilts its head, wags its tail, and trots after it. Natural garden birds and soft paws on stone.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/text-to-video',
    sample_image: '',
    focus: 'Animal physics, cause-and-effect reaction timing'
  },
  {
    id: 'V18',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'targeted-video-edit',
    prompt: 'Edit @Video1: shift the lighting from overcast noon to late-afternoon golden amber sunlight entering from camera left, while preserving the performer facial identity, wardrobe, body motion, framing, and clip timing. Do not introduce new props or change the camera path.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-4-new-features',
    tool_url: 'https://www.weryai.com/video-to-video',
    sample_image: '',
    focus: 'Selective relighting without identity or geometry drift'
  },
  {
    id: 'V19',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'camera-edit',
    prompt: 'Re-render the animated kitchen scene across three coherent camera viewpoints—wide establishing view, side medium angle, and over-the-counter close-up—while maintaining identical character design, utensils, lighting, and motion rhythm.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/video-to-video',
    sample_image: 'https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-camera-edit.jpg',
    focus: 'Multi-angle camera perspective consistency'
  },
  {
    id: 'V20',
    category: '30s Storytelling & Native Dialogue',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Cinematic sci-fi teaser: a lone astronaut in a weathered white EVA suit kneels on reddish Martian regolith, brushes fine dust off a partially buried metallic artifact, and stands as distant dust devils drift across the pale amber horizon. Realistic low-gravity dust fallout and muffled helmet breathing audio.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026',
    tool_url: 'https://www.weryai.com/video/sora/sora-2',
    sample_image: '',
    focus: 'Low-gravity particle dynamics & helmet reflection consistency'
  },

  // Category 3: Product Commercials & E-Commerce Ads (21-30)
  {
    id: 'V21',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 30,
    audio: true,
    control_type: 'image-to-video + timestamped',
    prompt: '[0-6s] Establish a matte black espresso machine on a warm walnut kitchen counter with a slow push-in. [7-16s] A barista hand locks the portafilter and pulls a rich tiger-striped espresso shot in medium close-up. [17-25s] Smooth transition to steamed microfoam pouring a crisp rosetta into a ceramic cup while keeping identical lighting and countertop. [26-30s] Pull back to a clean hero shot with steam gently rising. Crisp espresso extraction sound.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/image-to-video',
    sample_image: '',
    focus: '4-beat commercial ad flow & liquid physics'
  },
  {
    id: 'V22',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '9:16',
    duration_s: 10,
    audio: true,
    control_type: 'image-to-video',
    prompt: 'Studio 360-degree turntable rotation of a frosted glass perfume bottle resting on dark wet slate with a single crimson botanical sprig beside it. Soft rim light glides across the glass edges and golden liquid refraction remains physically accurate without label distortion. Minimalist luxury ambient chime.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/image-to-video',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image8.jpg',
    focus: '360-degree product geometry & glass refraction preservation'
  },
  {
    id: 'V23',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '9:16',
    duration_s: 10,
    audio: true,
    control_type: 'image-to-video',
    prompt: 'High-speed commercial macro shot of an ice-cold sparkling citrus can opening in slow motion: fine condensation beads roll down brushed aluminum, crisp mist bursts from the pull-tab, and backlit sparkling droplets float against a deep emerald backdrop. Sharp can-pop and fizz foley.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-seedance-2-5-platforms-2026',
    tool_url: 'https://www.weryai.com/video/seedance',
    sample_image: '',
    focus: 'High-speed fluid/mist simulation & metallic reflections'
  },
  {
    id: 'V24',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'image-to-video',
    prompt: 'Editorial fashion campaign film: a model wearing a soft cream wool coat and holding a structured tan leather bag walks calmly across a misty Scottish highland ridge. Wind lifts individual hair strands and coat hem naturally while camera glides sideways on a dolly track. Soft highland wind audio.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/image-to-video',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image1.jpg',
    focus: 'Fabric & hair physics, luxury editorial color fidelity'
  },
  {
    id: 'V25',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'video-editing',
    prompt: 'Replace the perfume bottle inside the open velvet gift box in @Video1 with the white ceramic skincare jar from @Image1. Keep the hand opening motion, ribbon movement, studio lighting, shadows, and camera path completely unchanged.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/video-to-video',
    sample_image: '',
    focus: 'Object swap preservation inside existing commercial footage'
  },
  {
    id: 'V26',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '9:16',
    duration_s: 15,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Three-selling-point sneaker ad in 9:16 vertical format: [0-5s] Close-up of ultra-light woven mesh flexing as a runner pushes off wet asphalt. [5-10s] Slow-motion side impact showing responsive foam midsole compression and water splash. [10-15s] Hero shot of the sneaker landing cleanly on a minimalist concrete pedestal under studio rim light. Punchy percussive sound design.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026',
    tool_url: 'https://www.weryai.com/video/kling-ai',
    sample_image: '',
    focus: 'Material deformation (mesh/foam) + multi-beat ad pacing'
  },
  {
    id: 'V27',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Architectural interior showcase: smooth forward glide through a minimalist Nordic living room as sunlight shifts across travertine stone tables, linen curtains sway lightly beside an open terrace, and dust motes shimmer in afternoon light. Quiet coastal breeze ambience.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026',
    tool_url: 'https://www.weryai.com/video/veo/veo-3-1',
    sample_image: '',
    focus: 'Straight architectural lines without perspective wobble'
  },
  {
    id: 'V28',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Culinary tabletop shot: warm golden honey drizzles in a continuous glossy ribbon from a wooden dipper onto stacked ricotta pancakes topped with fresh figs. Camera pushes slowly inward as light catches translucent amber folds. Soft acoustic ambience.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5',
    tool_url: 'https://www.weryai.com/text-to-video',
    sample_image: '',
    focus: 'Viscous fluid simulation & realistic food texture'
  },
  {
    id: 'V29',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'text-to-video',
    prompt: 'Unboxing sequence from a clean overhead camera: two hands lift the matte linen lid off a minimalist wireless headphone case, revealing brushed titanium earcups nestled inside molded pulp packaging. Natural studio softbox light, realistic finger articulation, crisp cardboard friction sound.',
    reference_guide: 'https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026',
    tool_url: 'https://www.weryai.com/video/runway-ai-4-5',
    sample_image: '',
    focus: 'Five-finger hand realism & rigid packaging geometry'
  },
  {
    id: 'V30',
    category: 'Product Ads & Commercial Workflows',
    modality: 'video',
    target_models: ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1'],
    aspect_ratio: '16:9',
    duration_s: 10,
    audio: true,
    control_type: 'video-stylization',
    prompt: 'Transform live-action skateboarder footage gliding down a sunlit coastal boardwalk into a hand-painted 1990s Japanese cel-anime sequence while preserving exact board tricks, wheel spin, shadow placement, and camera tracking speed.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/video-to-anime',
    sample_image: '',
    focus: 'Temporal flicker-free video-to-anime stylization'
  },

  // Category 4: Anime, OC Character Consistency & Manga (31-40)
  {
    id: 'I31',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'anime character reference a girl in a white swimsuit with short lime green hair, and blue eyes, three-view turnaround sheet (front, side, back) on clean neutral studio backdrop, crisp anime linework, consistent proportions and accessories',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/midjourney-niji-8/official-character-reference.webp',
    focus: 'Multi-view OC turnaround consistency'
  },
  {
    id: 'I32',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'two-image-edit',
    prompt: 'put the girl onto a white boat with the blue sea in the background, like the second picture, with snorkel mask, she is adjusting her mask',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/image-to-image',
    sample_image: 'https://www.wery.ai/blog-media/midjourney-niji-8/official-boat-result.webp',
    focus: 'Two-image character + environment composition edit'
  },
  {
    id: 'I33',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'anime screenshot, a woman with short, lime green hair, blue eyes, white shirt, sitting on a bed, packing a white sundress into a teal suitcase, pink flamingo inner tube in the background',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/midjourney-niji-8/official-spatial-packing.webp',
    focus: 'Multi-object spatial reasoning & color attribute binding'
  },
  {
    id: 'I34',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '2:3',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'manga panel of girl with short hair on a trip. top panel the air plane lands, middle panel the wheels on her suitcase, bottom panel she looks pleased, the airport is in the background',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/midjourney-niji-8/official-airport-manga.webp',
    focus: 'Multi-panel narrative progression in one generation'
  },
  {
    id: 'I35',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '4:3',
    duration_s: null,
    audio: false,
    control_type: 'single-image-edit',
    prompt: 'add a single hair bun to the top of this girl head while keeping her exact facial expression, outfit, camera in hand, lighting, and outdoor park background untouched',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8',
    tool_url: 'https://www.weryai.com/image-to-image',
    sample_image: 'https://www.wery.ai/blog-media/midjourney-niji-8/official-hair-bun-after.webp',
    focus: 'Minimal localized edit without altering untouched regions'
  },
  {
    id: 'I36',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '4:5',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'Original anime character scrapbook reference sheet: an anime girl with short silver hair, amber eyes, a small beauty mark beneath her left eye, oversized black jacket, silver rings and headphones. Includes full-body pose, four expression close-ups, outfit detail callouts, hand-drawn ink and watercolor notebook aesthetic.',
    reference_guide: 'https://www.wery.ai/en/blogs/features/ai-oc-character-sheet-guide',
    tool_url: 'https://www.wery.ai/en/explore/templates',
    sample_image: 'https://www.wery.ai/blog-media/ai-oc-character-sheet-guide/oc-template-example.png',
    focus: 'Expressive OC character sheet & fine detail consistency'
  },
  {
    id: 'I37',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Kling Image 4.0', 'Midjourney Niji 8', 'GPT Image 2.5'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'series-storyboard',
    prompt: 'Coordinated 3-frame storyboard of an armored silver-and-cobalt mecha explorer: Frame 1 wide shot traversing a snow-covered ruined avenue, Frame 2 medium shot inside an overgrown glass greenhouse, Frame 3 close-up inspecting glowing moss inside ancient stone ruins. Keep identical armor plating, proportions, and weathered decals across all three frames.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/ai-image',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image6.jpg',
    focus: 'Cross-environment storyboard continuity (Series Mode)'
  },
  {
    id: 'I38',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Kling Image 4.0', 'Midjourney Niji 8', 'GPT Image 2.5'],
    aspect_ratio: '3:4',
    duration_s: null,
    audio: false,
    control_type: 'multi-image-reference',
    prompt: 'Fantasy concept illustration of a forest scout wearing carved leaf-like emerald armor with crimson shoulder pauldrons, riding a giant iridescent green beetle mount along a sunlit mossy ridge. Crisp painterly textures, cohesive botanical palette, heroic low-angle framing.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image5.jpg',
    focus: 'Complex creature + costume silhouette synthesis'
  },
  {
    id: 'I39',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '3:4',
    duration_s: null,
    audio: false,
    control_type: 'image-to-image',
    prompt: 'Restyle the uploaded portrait into bold GTA 6 Vice City loading-screen illustration art: warm Miami sunset gradient sky, palm silhouettes, high-contrast cel shading, crisp ink outlines, vibrant coral and teal highlights, preserving the exact facial likeness and hairstyle.',
    reference_guide: 'https://www.wery.ai/en/blogs/features/gta-6-ai-photo-filter',
    tool_url: 'https://www.weryai.com/image-to-image',
    sample_image: 'https://www.wery.ai/blog-media/gta-6-ai-photo-filter/gta-style-portrait.png',
    focus: 'Likeness-preserving stylized game-art filter'
  },
  {
    id: 'I40',
    category: 'Anime, OC Design & Manga Consistency',
    modality: 'image',
    target_models: ['Midjourney Niji 8', 'Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '1:1',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'Tactile gouache-on-cotton-paper fairy tale illustration of a tiny fox postman carrying a miniature leather satchel across a rain-washed cobblestone bridge beneath glowing autumn lanterns. Visible matte brush grain, gentle storybook warmth, clean edges.',
    reference_guide: 'https://www.wery.ai/en/blogs/features/best-ai-image-templates-2026',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/best-ai-image-templates-2026/gouache-paper-illustration.png',
    focus: 'Traditional medium texture fidelity (gouache/paper)'
  },

  // Category 5: Cinematic Lighting, Typography, Color & Sketch-to-Photo (41-50)
  {
    id: 'I41',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0', 'Midjourney Niji 8'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'An adult woman in an ivory shirt stands beside a tall apartment window at dawn. One broad stripe of warm sunlight illuminates her near eye and cheek. The far side of her face falls into soft cool-blue shadow. Natural skin texture, a dark uncluttered room, close portrait, restrained film grain. Landscape 16:9, editorial photography, no text, logos, or watermark.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image1-72b48d35c006.png',
    focus: 'Directional warm-vs-cool window lighting contrast'
  },
  {
    id: 'I42',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0', 'Midjourney Niji 8'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'An adult woman in a crimson coat sits beside a curved diner window after sunset. One amber pendant lamp softly lights her face and a white coffee cup. Outside, the evening is deep petrol blue. Rain on the glass catches small highlights. Medium composition, quiet expression, restrained film grain, landscape 16:9, no readable text or watermark.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image2-8a37b9c13dce.png',
    focus: 'Practical interior amber light vs cool exterior dusk'
  },
  {
    id: 'I43',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0', 'Midjourney Niji 8'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'A cyclist stands beside a bicycle at the edge of a dark road at blue hour. A low light behind and slightly to the right traces the helmet, shoulder and bicycle frame. The front of the figure remains subdued but readable. Wide composition, clear silhouette against a pale strip of sky, no visible signage, landscape 16:9.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image3-7cd951aec9e6.png',
    focus: 'Rim-light separation & bicycle structural geometry'
  },
  {
    id: 'I44',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0', 'Midjourney Niji 8'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'An adult dancer in a scarlet dress stands inside a cobalt architectural space. Sunlight through a high circular opening creates one clean pool of light across the floor. The dress is bright and tactile; the surrounding room stays blue and dark. Full figure, geometric composition, crisp directional shadows, landscape 16:9.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image4-22827466cade.png',
    focus: 'Hard geometric spotlight & shadow discipline'
  },
  {
    id: 'I45',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0', 'Midjourney Niji 8'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'text-to-image',
    prompt: 'A matte ceramic espresso cup stands against a deep burgundy background. A large soft light from upper left creates a broad highlight along the rim and gentle shading across the glaze. A restrained reflected fill reveals the handle. Tight product photograph, rich color, clean surface, no lettering, landscape 16:9.',
    reference_guide: 'https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image5-e99c50fb12fd.png',
    focus: 'Soft directional studio wrap & tactile ceramic glaze'
  },
  {
    id: 'I46',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'sketch-to-image',
    prompt: 'Transform the uploaded monochrome pencil mountain-valley sketch into a photorealistic alpine autumn sunrise photograph. Follow the exact ridge contours, foreground river curve, and pine tree clusters from the sketch. Crisp atmospheric depth, natural golden-hour side light.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2',
    tool_url: 'https://www.weryai.com/image-to-image',
    sample_image: 'https://www.wery.ai/blog-media/gpt-image-2-5-vs-gpt-image-2/sketch-to-landscape.jpg',
    focus: 'Faithful sketch geometry-to-photorealism translation'
  },
  {
    id: 'I47',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['GPT Image 2.5', 'Kling Image 4.0'],
    aspect_ratio: '4:5',
    duration_s: null,
    audio: false,
    control_type: 'reference-preservation',
    prompt: 'Recreate the printed portrait from the uploaded reference as a clean digital studio photograph against the same sage-green seamless backdrop, preserving the subject exact facial structure, expression, hair parting, and jacket folds without over-smoothing skin.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2',
    tool_url: 'https://www.weryai.com/photo-restoration',
    sample_image: 'https://www.wery.ai/blog-media/gpt-image-2-5-vs-gpt-image-2/reference-preservation.png',
    focus: 'Strict identity & print-to-studio fidelity'
  },
  {
    id: 'I48',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '3:4',
    duration_s: null,
    audio: false,
    control_type: 'text-in-image',
    prompt: 'High-fashion winter sports poster: a snowboarder mid-air against a crisp cobalt sky with bold clean display typography reading "ALPINE 2026" across the upper sky and matching angled wordmark lettering printed directly onto the bottom deck of the snowboard. Sharp snow spray, authentic lens flare, zero misspelled glyphs.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/text-to-image',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image3.jpg',
    focus: 'Dual-plane typography (in-scene object + graphic headline)'
  },
  {
    id: 'I49',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '3:4',
    duration_s: null,
    audio: false,
    control_type: 'text-edit',
    prompt: 'Edit the uploaded blue surreal poster: replace only the main white serif headline "FALLING" with "KLING" in matching font weight, kerning, and subtle atmospheric fade, while keeping the floating figure, cloud texture, and bottom subtitle text unchanged.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/image-text-translate',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image4.jpg',
    focus: 'In-place typography replacement without layout shift'
  },
  {
    id: 'I50',
    category: 'Cinematic Lighting, Typography & Precision Editing',
    modality: 'image',
    target_models: ['Kling Image 4.0', 'GPT Image 2.5'],
    aspect_ratio: '16:9',
    duration_s: null,
    audio: false,
    control_type: 'hex-color-control',
    prompt: 'Editorial street photograph of a classic sports coupe painted exact canary yellow (#F5C400) parked beside a modernist concrete gallery while a pedestrian walks past in a tailored crimson coat (#C81E2B). Natural overcast daylight, neutral gray pavement, accurate metallic paint reflection.',
    reference_guide: 'https://www.wery.ai/en/blogs/model-guides/kling-image-4-0',
    tool_url: 'https://www.weryai.com/ai-image',
    sample_image: 'https://www.wery.ai/blog-media/kling-image-4-0/image7.jpg',
    focus: 'Exact HEX brand-color binding on multiple objects'
  },
];

// 1. Write JSON
writeFileSync(
  join(ROOT, 'prompts', 'benchmark-prompts.json'),
  JSON.stringify(
    {
      version: '1.0.0',
      updated_at: '2026-12-04',
      total_prompts: prompts.length,
      maintainer: 'Wery AI (https://www.wery.ai)',
      prompts,
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// 2. Write CSV
const csvEscape = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csvHeader = [
  'id',
  'category',
  'modality',
  'target_models',
  'aspect_ratio',
  'duration_s',
  'audio',
  'control_type',
  'focus',
  'prompt',
  'reference_guide',
  'tool_url',
  'sample_image',
];
const csvRows = [
  csvHeader.join(','),
  ...prompts.map(p =>
    [
      p.id,
      p.category,
      p.modality,
      p.target_models.join('; '),
      p.aspect_ratio,
      p.duration_s ?? '',
      p.audio,
      p.control_type,
      p.focus,
      p.prompt,
      p.reference_guide,
      p.tool_url,
      p.sample_image,
    ]
      .map(csvEscape)
      .join(',')
  ),
];
writeFileSync(join(ROOT, 'prompts', 'benchmark-prompts.csv'), csvRows.join('\n') + '\n', 'utf8');

// 3. Write Markdown catalog
const byCat = new Map();
for (const p of prompts) {
  if (!byCat.has(p.category)) byCat.set(p.category, []);
  byCat.get(p.category).push(p);
}

const mdLines = [
  '# 50 Standardized AI Video & Image Benchmark Prompts (2026)',
  '',
  'All 50 prompts are also available in machine-readable formats: [`benchmark-prompts.json`](./benchmark-prompts.json) and [`benchmark-prompts.csv`](./benchmark-prompts.csv).',
  '',
  'Each entry pairs a controlled prompt with target models (**Seedance 2.5**, **Kling 4.0 / Kling Image 4.0**, **Veo 3.1**, **Midjourney Niji 8**, **GPT Image 2.5**), recommended parameters, evaluation focus, and reference guides/tools.',
  '',
];

for (const [cat, items] of byCat.entries()) {
  mdLines.push(`## ${cat} (${items.length} Prompts)`, '');
  for (const p of items) {
    mdLines.push(`### ${p.id} — ${p.focus}`);
    mdLines.push('');
    mdLines.push(
      `- **Modality**: \`${p.modality}\` | **Models**: ${p.target_models.join(', ')} | **Aspect Ratio**: \`${p.aspect_ratio}\`${p.duration_s ? ` | **Duration**: \`${p.duration_s}s\`` : ''} | **Control**: \`${p.control_type}\``
    );
    mdLines.push(`- **Reference**: [Technical Guide](${p.reference_guide}) · [Try Workflow](${p.tool_url})`);
    mdLines.push('');
    mdLines.push('```text');
    mdLines.push(p.prompt);
    mdLines.push('```');
    if (p.sample_image) {
      mdLines.push('');
      mdLines.push(`![${p.id} reference visual](${p.sample_image})`);
    }
    mdLines.push('');
  }
}

writeFileSync(join(ROOT, 'prompts', '50-benchmark-prompts.md'), mdLines.join('\n'), 'utf8');
console.log('Generated JSON, CSV, and Markdown for', prompts.length, 'prompts.');
