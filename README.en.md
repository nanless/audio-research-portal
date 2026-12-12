# Audio Research Portal

[简体中文](README.md) | English

> An open-source Chinese deep-reading portal and read-only client data host for speech, music, and acoustic AI researchers, powered by **[Audio Research Workbench](https://github.com/nanless/audio-research-workbench)**.

**Live Portal**: <https://nanless.github.io/audio-research-portal/>  
**Native Apps (macOS / Android)**: [GitHub Releases](https://github.com/nanless/audio-research-workbench/releases) · **Engine & Client Repo**: [nanless/audio-research-workbench](https://github.com/nanless/audio-research-workbench)

---

## Quick Links

| Surface | Live URL | Description |
|---|---|---|
| Daily Audio Digest | <https://nanless.github.io/audio-research-portal/> | The workbench discovers candidates on arXiv and Hugging Face and archives official arXiv sources for selected papers. |
| 8 SOTA Research Hubs | <https://nanless.github.io/audio-research-portal/hubs/> | ASR, TTS, Speech Enhancement, Audio LLM & Codec, Music/MIR, Spatial Audio, Audio Understanding, Voice Conversion |
| Paper Library & Export | <https://nanless.github.io/audio-research-portal/papers/> | 9-facet hierarchical filtering, identity deduplication, Markdown / CSV / BibTeX / RIS export |
| Conference Proceedings | <https://nanless.github.io/audio-research-portal/conferences/> | Verified official dates & CCF 7th-edition metadata across top audio & AI venues |
| 9-Facet Research Directions | <https://nanless.github.io/audio-research-portal/tags/> | 400-concept controlled vocabulary hierarchy |
| Archives & Search | [Archives](https://nanless.github.io/audio-research-portal/archives/) · [Search](https://nanless.github.io/audio-research-portal/search/) | Monthly daily archive & fuzzy search (press `⌘K` / `/` anywhere on site) |
| Reader & Tooling Guides | [About](https://nanless.github.io/audio-research-portal/about/) · [Resources](https://nanless.github.io/audio-research-portal/links/) | Paper selection workflow, source verification, citation export, and AI agent collaboration |
| Native Desktop & Mobile Apps | [macOS / Android Releases](https://github.com/nanless/audio-research-workbench/releases) | Offline sync against the portal's verified content-addressed snapshots |

---

<a id="live-scale--coverage-as-of-2026-11-27"></a>

## Collection snapshot and features

- The **27 November 2026** snapshot recorded **9,402 published posts**, including guides to **8,673+ distinct verified papers**, daily editions and conference roundups.
- **8 Audio SOTA Research Hubs** (`/hubs/`): precomputed leaderboards (Top 20 high-scored, latest 15, open-source & demo picks), co-occurring methods/benchmarks, 6-month trends, and venue breakdowns across **15 headline venues** (`arXiv`, `ICASSP`, `Interspeech`, `NeurIPS`, `ICLR`, `ICML`, `ACL`, `EMNLP`, `ISMIR`, `DCASE`, `WASPAA`, `ASRU`, `SLT`, `CVPR`, `AAAI`).
- The [conference directory](data/conference-directory.json) lists 42 editions as of 9 December 2026. Of these, 29 are unlisted in the seventh edition of the CCF catalogue. New venue codes require matching names across three portal and three client mappings.
- **400-concept 9-facet controlled taxonomy** (`task`, `method`, `setting`, `signal`, `application`, `research_focus`, `artifact`, `scientific_topic`, `model_family`) with immutable SHA-256 historical snapshots.
- The main feed lists the latest 50 daily editions. Each of six curated feeds lists up to 50 recent matching guides. Podcast episodes are synced separately.

---

## Two-Repository Architecture

The workbench supplies reviewed pages and attachments. The portal builds the site and checks the output before deployment.

```mermaid
flowchart LR
  WB["audio-research-workbench<br/>Fetching · Source Sealing · Deep Analysis · Review<br/>macOS & Android Native Apps"]
  PR["audio-research-portal<br/>Reviewed pages and attachments · Hugo build"]
  SITE["Static Web Portal<br/>nanless.github.io/audio-research-portal/"]
  APPS["macOS / Android<br/>Audio Research Workbench"]

  WB -->|"blog:generate → blog:review → blog:push"| PR
  PR -->|"npm run build:verify"| UP["upload-pages-artifact"]
  PR -->|"npm test"| UNIT["unit"]
  UP --> DEP["deploy-pages"]
  UNIT --> DEP
  DEP --> SITE
  SITE -->|"Read-only static snapshots client/details/ & client/index.json"| APPS
```

| Aspect | `nanless/audio-research-portal` (this repo) | `nanless/audio-research-workbench` |
|---|---|---|
| Responsibilities | Reviewed Markdown storage, Hugo site build, static client data exports, build checks, GitHub Pages deployment | Paper fetching, official HTML/PDF source sealing, LLM analysis & scoring, independent publish review, podcast production, and macOS/Android native apps |
| Runtime | With the theme, Hugo and Node available, the static build needs no paper downloads or model calls. | Proxied retrieval, analysis and publication checks |
| Legacy path handling | Preserves historical Markdown bytes verbatim; legacy `/audio-paper-digest-blog/` internal links are normalized to `/audio-research-portal/` at build/render time | Pushes exact reviewed diffs to `main` |

---

## Reading Experience (Studio Monograph 2.0)

- **Studio Monograph 2.0 layout**: Light/dark theme toggle (synced with Giscus comments), site-wide reading progress bar, audio & reproducibility quick-spec cards, direct audio demo buttons, 8-dimension type-aware scoring signal sidebar, and floating mobile TOC.
- **Search** by full arXiv ID, optionally with a version, in search, the library or the command palette. Without Pagefind, the palette uses the client index. Expand results on the search page or carry the query into the library.
- **Reading and offline access**. Zoom and pan figures, and sort or freeze columns on eligible tables. In supported browsers, save the index from search or include a guide by saving from its page. External PDFs and remote images still need a connection.
- **Math** uses KaTeX at build time. The verifier rejects `math-fallback` on pages with a detected date of 26 November 2026 or later and permits at most 212 counted fallbacks overall.
- **Related papers** in `data/related-graph.json` use concepts or legacy keywords grouped by paper identity. Zero vectors produce empty lists. Recommendations can differ from [direction filters](docs/research-directions.md).
- **Citations and podcasts**. Copy a short citation, BibTeX or a note template. See [sidecar formats](docs/paper-page-client-sidecars.md) for downloads and client files. Daily editions with eligible episodes show a chapter player.

---

## RSS & Podcast Feeds

| Feed | Path | Coverage |
|---|---|---|
| Main Daily Digest | [`index.xml`](https://nanless.github.io/audio-research-portal/index.xml) | Latest 50 daily audio research editions |
| High-Score Picks (`≥8.0`) | [`feeds/high-score.xml`](https://nanless.github.io/audio-research-portal/feeds/high-score.xml) | Top-scored individual paper analyses |
| ASR Topic | [`feeds/topic-asr.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-asr.xml) | ASR, audio-visual ASR, multi-talker & streaming recognition |
| TTS Topic | [`feeds/topic-tts.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-tts.xml) | TTS, zero-shot voice cloning, prosody control, dialogue and podcast generation |
| Speech Enhancement Topic | [`feeds/topic-enhancement.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-enhancement.xml) | Denoising, dereverberation, AEC, separation & restoration |
| Music & MIR Topic | [`feeds/topic-music.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-music.xml) | Music generation, singing synthesis, MIR & stem separation |
| Audio LLM Topic | [`feeds/topic-audio-llm.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-audio-llm.xml) | Audio/Speech LLMs, full-duplex dialogue & neural codecs |
| Daily Podcast (optional) | `feeds/podcast.xml` · `client/podcast/feed.json` | Hugo reads `data/podcast-episodes.json` to render the player. Only the two listed paths are public feeds. |

---

## Read-Only Client Data & Portal Public Contracts

The workbench supplies the per-paper files. The portal checks attachment and shard hashes and reconciles snapshot files. Badge checks cover the schema, size, fields and URLs. See the [registry](data/paperdigest-protocols.json) and [build modes](docs/publishing.md).

| Artifact Path | Contract / Purpose & Lifecycle |
|---|---|
| `client/index.json` (plus legacy `index.json`) | `paper-search-index-manifest` — built by `npm run build` and verified by `verify`; SHA-256-bound ordered search shards (`≤ 1 MiB` per shard) |
| `client/details/manifest.json` | `paper-desktop-manifest` / `paper-desktop-snapshot` / `paper-desktop-detail` — built by `npm run build` and verified by `verify`; content-addressed snapshots and sanitized article HTML. Tracking removals across builds requires a verified previous snapshot |
| `client/signals/resource-badges.json` | `paper-resource-badges-index` — built by `npm run build` and verified by `verify`; code, model, dataset and demo badges with HTTPS URL checks |
| `client/papers/<date>/<paperId>/*` | The workbench writes `citation.json`, `citation.bib`, `citation.ris` and `rethink-context.json`. The portal verifies the declarations and originals and exports compatibility copies. |
| `client/podcast/feed.json` | `paper-daily-podcast-feed` (registered in `data/paperdigest-protocols.json`) — synced on demand to `static/client/podcast/feed.json` when publishing podcast episodes via workbench `--portal-repo`, with strict GitHub Releases HTTPS audio allowlist |
| `data/related-graph.json` | `paper-related-graph-v1` — portal-side precomputed cross-paper similarity graph (built by `npm run build` and checked by `verifyRelatedGraph`, not a native-client protocol family) |

---

<a id="local-development--zero-trust-verification"></a>

## Local development and build checks

### Prerequisites

- Use a clean Git checkout with the `themes/PaperMod` submodule populated. Detail export checks the working tree and HEAD.
- **Hugo** 0.160.1 extended, matching Pages.
- **Node.js**: `>=20.18.1` (CI runs Node 22)
- **Pagefind** (optional): when installed, `npm run build` automatically builds `public/pagefind/` and enables full-text search in `⌘K`

### Commands (authoritative source: [`package.json`](package.json))

```bash
# Run tests/*.test.js, then audit content if the tests pass
npm test

# Run Markdown content audit only (tags, arXiv duplicate baseline, internal post links)
npm run audit:content

# Build static pages, search and client data, then the browser offline manifest
npm run build

# Verify local public/ outputs independently of deployment
npm run verify

# Full CI build gate: audit:content + build + verify
npm run build:verify
```

> **Preview note**: Running bare `hugo` skips pre-Hugo aggregation (edition cover, knowledge graph, 8 SOTA hubs) and post-Hugo exports (search shards, client snapshots, Pagefind). Run `npm run build` first and serve `public/` for a faithful local preview.

The diagram shows a push to `main`. Manual runs can also deploy. The build job can upload before unit checks finish. Deployment requires both jobs to succeed. Pull requests run checks and builds only. Strict workflow verification in the workbench requires a push to `main`.

---

## Documentation & Errata

- [Portal Publishing, Verification & Deployment (`docs/publishing.md`)](docs/publishing.md)
- [Daily Edition Cover Selection (`docs/daily-edition-cover.md`)](docs/daily-edition-cover.md)
- [Paper Page Client Sidecar Contract (`docs/paper-page-client-sidecars.md`)](docs/paper-page-client-sidecars.md)
- [9-Facet Research Directions & Sharded Search (`docs/research-directions.md`)](docs/research-directions.md)

Found an error in a paper title, identity, number, formula, or link? Please [open an errata issue](https://github.com/nanless/audio-research-portal/issues/new) with the portal page URL, official paper URL/version, and exact correction details.
