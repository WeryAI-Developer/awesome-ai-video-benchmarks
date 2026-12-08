# Awesome AI Video & Image Benchmarks (2026)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Prompts](https://img.shields.io/badge/Benchmark%20Prompts-50-brightgreen.svg)](./prompts/50-benchmark-prompts.md)
[![Models](https://img.shields.io/badge/Models-Seedance%202.5%20%7C%20Kling%204.0%20%7C%20Veo%203.1%20%7C%20Niji%208%20%7C%20GPT%20Image%202.5-orange.svg)](./specs/model-matrix.md)

An open, reproducible benchmark suite of **50 standardized prompts**, **model specification matrices**, **reference visual showcases**, and a **5-axis scoring rubric** for evaluating modern AI video and image models:

- **Video**: **Seedance 2.5**, **Kling 4.0 (Full / Flash)**, **Google Veo 3 / 3.1**, **Runway Gen-4.5**, **Sora 2**
- **Image**: **Midjourney Niji 8**, **Kling Image 4.0**, **GPT Image 2.5 (Flare / Sunburst)**

Curated by the engineering team behind **[Wery (`wery.ai`)](https://www.wery.ai/en)** — an AI Expert Team &amp; virtual creative studio for goal-driven multi-stage production — and **[WeryAI (`weryai.com`)](https://www.weryai.com/)**, an all-in-one direct AI video &amp; image generator platform with standalone model and post-production tools.

---

## Contents

- [Why This Benchmark Exists](#why-this-benchmark-exists)
- [Model Specs Comparison (2026)](#model-specs-comparison-2026)
- [Visual Reference Showcases](#visual-reference-showcases)
- [50 Standardized Prompts (by Category)](#50-standardized-prompts-by-category)
- [Evaluation Protocol & Rubric](#evaluation-protocol--rubric)
- [Deep-Dive Technical Guides & Live Tools](#deep-dive-technical-guides--live-tools)
- [Contributing](#contributing)

---

## Why This Benchmark Exists

Most AI video and image comparisons cherry-pick a single lucky output without sharing the exact prompt, reference constraints, or failure modes. This repository provides:

1. **50 copy-ready, production-grade prompts** in [`Markdown`](./prompts/50-benchmark-prompts.md), [`JSON`](./prompts/benchmark-prompts.json), and [`CSV`](./prompts/benchmark-prompts.csv).
2. **Real failure-mode stress tests**: 30-second multi-beat continuity, dialect lip-sync, drawn-route FPV drone flights, two-image OC character transfers, exact HEX color binding, and in-place typography replacement.
3. **Strict evidence discipline**: Reference frames below are clearly labeled with their source; unrun benchmark cells stay blank until verified with real outputs and `ffprobe` metadata (see [`EVALUATION.md`](./EVALUATION.md)).

---

## Model Specs Comparison (2026)

Full matrix with editing, audio, and reference limits in [`specs/model-matrix.md`](./specs/model-matrix.md).

| Model | Type | Max Output / Length | Reference Capacity | Key Control Strength | Deep Dive / Try |
| --- | --- | --- | --- | --- | --- |
| **Seedance 2.5** | Video + Audio | Up to 30s (+ up to 2x extension) | 30 images, 10 videos, 10 audio | Timestamped multi-beat direction, FPV route control, camera-angle editing | [Guide](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) · [Tool](https://www.weryai.com/video/seedance) |
| **Kling 4.0** | Video + Audio | 3–30s (Full), 720p–4K HDR | Up to 10 keyframes / 15 Omni refs | 10-keyframe anchors, 2-ch stereo multilingual dialogue, targeted `@Video1` edit | [Guide](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) · [Tool](https://www.weryai.com/video/kling-ai) |
| **Veo 3.1** | Video + Audio | 8s base + scene extension, up to 4K | Reference frames + first/last frame | Native dialogue/SFX, cinematic camera direction | [Try Veo 3.1](https://www.weryai.com/video/veo/veo-3-1) |
| **Runway Gen-4.5** | Video | 5–10s (extendable), 1080p | `@reference` subject/scene | Physics & camera motion control | [Alternatives](https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026) · [Tool](https://www.weryai.com/video/runway-ai-4-5) |
| **Kling Image 4.0** | Image | Native 2K / 4K / 8K | Up to 10 reference images | Series Mode (10 consistent frames), 2,000-char typography, HEX color control | [Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) · [AI Image](https://www.weryai.com/ai-image) |
| **Midjourney Niji 8** | Anime Image | Standard + HD | 1–2 image edit refs + moodboards | Character editing consistency, spatial reasoning, multi-panel manga | [Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) · [OC Guide](https://www.wery.ai/en/blogs/features/ai-oc-character-sheet-guide) |
| **GPT Image 2.5** | Image | Custom sizes + qualifying 4K | Multi-image & multi-turn edits | Flare (speed) & Sunburst (quality), strong subject preservation | [2.5 vs 2](https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2) · [Lighting Prompts](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) |

---

## Visual Reference Showcases

Representative reference examples documented in our technical guides (click any title for full prompt breakdown & limitations):

| Test Case | Model / Workflow | Reference Visual | Full Walkthrough |
| --- | --- | --- | --- |
| **V01 — Drawn-Route FPV Drone Flight** | Seedance 2.5 (15s, 16:9) | <img src="https://static.weryai.com/2632256/cms/seedance-2-5-fpv-image4-411f6b0eef96.png" width="260" alt="Seedance 2.5 FPV flight result" /> | [FPV Drone Prompt Tutorial](https://www.wery.ai/en/blogs/prompts/seedance-2-5-fpv-drone-video) |
| **V11 — 30s Backstage-to-Stage Continuity** | Seedance 2.5 (30s, 16:9) | <img src="https://www.wery.ai/blog-media/what-is-seedance-2-5/official-demo-stage.jpg" width="260" alt="Seedance 2.5 30s continuity showcase" /> | [What Is Seedance 2.5?](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5) |
| **V12 — Cantonese Dialogue & Emotion** | Kling 4.0 (20–30s, Stereo) | <img src="https://www.wery.ai/blog-media/kling-4-new-features/tea-case-study.png" width="260" alt="Kling 4.0 Cantonese dialogue case study" /> | [Kling 4.0 Features Explained](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features) |
| **I32 — Two-Image Anime Character Transfer** | Midjourney Niji 8 (Edit) | <img src="https://www.wery.ai/blog-media/midjourney-niji-8/official-boat-result.webp" width="260" alt="Niji 8 two-image edit result" /> | [Midjourney Niji 8 Prompt Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8) |
| **I37 — 3-Scene Consistent Storyboard** | Kling Image 4.0 (Series Mode) | <img src="https://www.wery.ai/blog-media/kling-image-4-0/image6.jpg" width="260" alt="Kling Image 4.0 storyboard series" /> | [Kling Image 4.0 Guide](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0) |
| **I41 — Directional Warm/Cool Window Light** | GPT Image 2 / 2.5 | <img src="https://static.weryai.com/2632256/cms/cinematic-lighting-prompts-image1-72b48d35c006.png" width="260" alt="Cinematic directional window light portrait" /> | [5 Cinematic Lighting Prompts](https://www.wery.ai/en/blogs/prompts/cinematic-lighting-prompts-ai-images-gpt-image-2) |

---

## 50 Standardized Prompts (by Category)

Browse the complete catalog with copyable prompt blocks in **[`prompts/50-benchmark-prompts.md`](./prompts/50-benchmark-prompts.md)**, or load programmatically via **[`prompts/benchmark-prompts.json`](./prompts/benchmark-prompts.json)** / **[`prompts/benchmark-prompts.csv`](./prompts/benchmark-prompts.csv)**.

| Range | Category | Modality | Primary Stress Tests |
| --- | --- | --- | --- |
| **V01 – V10** | Cinematic Camera & FPV Motion | Video (10–15s) | Drawn-route FPV, 180° tracking, macro gear physics, multi-round video extension |
| **V11 – V20** | 30s Storytelling & Native Dialogue | Video (15–30s) | 30s lighting continuity, Cantonese/English lip-sync, 2-speaker turn-taking, targeted relighting |
| **V21 – V30** | Product Ads & Commercial Workflows | Video (10–30s) | 360° glass refraction, 4-beat ad pacing, object swap, hand unboxing, video-to-anime |
| **I31 – I40** | Anime, OC Design & Manga Consistency | Image | 3-view OC turnaround, 2-image edit, spatial attribute binding, 3-panel manga, Series Mode |
| **I41 – I50** | Cinematic Lighting, Typography & Precision Editing | Image | Warm/cool directional light, sketch-to-photo, dual-plane text, in-place text edit, HEX color binding |

---

## Evaluation Protocol & Rubric

See [`EVALUATION.md`](./EVALUATION.md) for the 5-axis 1–5 scoring rubric (Prompt Adherence, Temporal/Identity Consistency, Camera & Physics, Audio/Lip-Sync, Lighting & Typography) and `ffprobe` physical duration verification rules.

---

## Deep-Dive Technical Guides & Live Tools

### Model & Workflow Guides (`wery.ai`)
- [8 Best All-in-One AI Image and Video Generators in 2026](https://www.wery.ai/en/blogs/reviews/best-ai-image-video-generators-2026)
- [5 Best Seedance 2.5 Platforms in 2026: Price & Workflow](https://www.wery.ai/en/blogs/reviews/best-seedance-2-5-platforms-2026)
- [3 Runway Alternatives in 2026: WeryAI vs Luma vs Adobe Firefly](https://www.wery.ai/en/blogs/reviews/runway-alternatives-2026)
- [What Is Seedance 2.5? Features, Specs, and Seedance 2.0 Comparison](https://www.wery.ai/en/blogs/model-guides/what-is-seedance-2-5)
- [Kling 4.0 Features Explained: 30-Second Generation, 10 Keyframes & Omni Reference](https://www.wery.ai/en/blogs/model-guides/kling-4-new-features)
- [Kling Image 4.0: Native 8K Images, Consistent Storyboards & New Features](https://www.wery.ai/en/blogs/model-guides/kling-image-4-0)
- [Midjourney Niji 8: New Features, Anime Examples & Prompt Guide](https://www.wery.ai/en/blogs/model-guides/midjourney-niji-8)
- [GPT Image 2.5 vs GPT Image 2: What's New & Which Should You Use?](https://www.wery.ai/en/blogs/model-guides/gpt-image-2-5-vs-gpt-image-2)
- [How to Create an OC Character Sheet with AI](https://www.wery.ai/en/blogs/features/ai-oc-character-sheet-guide)

### Live AI Workspaces &amp; Prompt Tools (`wery.ai`)
- [Seedance 2.5 AI Video Generator](https://www.wery.ai/en/@Vlo-Video-AI-Expert-Workspace/seedance-2-5) — test 30-second multi-beat Seedance 2.5 prompts directly
- [GPT Image 2 Studio](https://www.wery.ai/en/@Zeny-Design-AI-Expert-Workspace/gpt-image-2) &amp; [Goth AI Photo Filter](https://www.wery.ai/en/@Zeny-Design-AI-Expert-Workspace/goth-ai-generator) — identity-preserving portrait &amp; lighting workflows
- [Claude Opus 5.5 Chat &amp; Coding](https://www.wery.ai/en/@Wery-Manager-AI-Expert-Workspace/claude) ([한국어](https://www.wery.ai/ko/@Wery-Manager-AI-Expert-Workspace/claude) · [日本語](https://www.wery.ai/ja/@Wery-Manager-AI-Expert-Workspace/claude)) — prompt refinement, scriptwriting, and analysis
- [AI PPT Maker &amp; Slides Generator](https://www.wery.ai/en/@PPTea-Slide-AI-Expert-Workspace/ai-slides) — turn benchmark notes into structured decks
- [Japanese Name Generator with Kanji &amp; Meanings](https://www.wery.ai/en/@Wery-Manager-AI-Expert-Workspace/japanese-name-generator) — character naming for anime/OC storyboards
- [Full AI Tools Directory (129 Tools)](https://www.wery.ai/en/tools) &amp; [Explore Public Templates](https://www.wery.ai/en/explore)

### Online Video & Image Benchmark Tools (`weryai.com`)
- [AI Video Extender](https://www.weryai.com/ai-video-extender) — extend generated clips seamlessly across beats
- [Video to Anime Converter](https://www.weryai.com/video-to-anime) — stylize live footage into anime/cartoon styles
- [AI Video Subtitle Remover](https://www.weryai.com/remove-video-subtitles) & [Video Watermark Remover](https://www.weryai.com/remove-video-watermark) — clean captions and overlays
- [AI Video Upscaler](https://www.weryai.com/video-upscaler) & [AI Video Face Swap](https://www.weryai.com/video-face-swap)
- [Multi-Model Video Hub (Veo 3.1 / Kling / Runway / Seedance / Sora 2)](https://www.weryai.com/ai-video)

---

## Contributing

Pull requests adding verified cross-model benchmark runs (with real prompt ID, model version, parameters, `ffprobe` metadata, and link to unedited output) are welcome! Please follow the evidence guidelines in [`EVALUATION.md`](./EVALUATION.md).
