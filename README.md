# 音频研究门户（Audio Research Portal）

简体中文 | [English](README.en.md)

> 面向语音、音乐与声学 AI 研究者的开源中文论文阅读门户与只读客户端数据底座，由 **[音频研究工作台（Audio Research Workbench）](https://github.com/nanless/audio-research-workbench)** 驱动构建与发布。

**在线访问**：<https://nanless.github.io/audio-research-portal/>  
**原生应用（macOS / Android）**：[GitHub Releases](https://github.com/nanless/audio-research-workbench/releases) · **主引擎仓库**：[nanless/audio-research-workbench](https://github.com/nanless/audio-research-workbench)

---

## 快速入口

| 入口 | 在线地址 | 说明 |
|---|---|---|
| 每日研究日报 | <https://nanless.github.io/audio-research-portal/> | 工作台从 arXiv 和 Hugging Face 发现候选，为入选论文封存 arXiv 官方原文 |
| 八大专题导航（SOTA Hubs） | <https://nanless.github.io/audio-research-portal/hubs/> | ASR、TTS、语音增强、音频大模型、音乐/MIR、空间音频、音频理解、音色转换 |
| 论文库与批量导出 | <https://nanless.github.io/audio-research-portal/papers/> | 九维多级筛选、同篇去重合并、导出 Markdown / CSV / BibTeX / RIS |
| 会议论文集 | <https://nanless.github.io/audio-research-portal/conferences/> | 按 CCF 第七版档次与官方会期浏览国际顶会总览及单篇精读 |
| 九维研究方向 | <https://nanless.github.io/audio-research-portal/tags/> | 400 项受控词表九大分面多级分类树 |
| 每日归档 / 全站搜索 | [归档](https://nanless.github.io/audio-research-portal/archives/) · [搜索](https://nanless.github.io/audio-research-portal/search/) | 历期日报按月归档与中英文模糊检索（站内可随时按 `⌘K` / `/`） |
| 读者指南与研究资源 | [使用方法](https://nanless.github.io/audio-research-portal/about/) · [资源指南](https://nanless.github.io/audio-research-portal/links/) | 选文、核源、引用导出及外部 AI agent 协作路线 |
| 原生客户端下载 | [macOS / Android Releases](https://github.com/nanless/audio-research-workbench/releases) | 离线同步门户静态数据包，提供双端原生精读与研究管理 |

---

<a id="当前收录规模与覆盖截至-2026-11-27"></a>

## 收录快照与站点功能

- 2026-11-27 的历史快照记录了 **9,402 篇已发布文章**，包括按核验身份去重的 **8,673+ 篇论文**的解读、日报和会议总览。
- **8 个音频 SOTA 专题导航**（`/hubs/`）：自动聚合高分精选（Top 20）、最新收录、开源代码与试听 Demo 精选、高频方法/评测设定、近 6 个月收录趋势，以及 **15 个重点来源与顶会分布**（`arXiv`、`ICASSP`、`Interspeech`、`NeurIPS`、`ICLR`、`ICML`、`ACL`、`EMNLP`、`ISMIR`、`DCASE`、`WASPAA`、`ASRU`、`SLT`、`CVPR`、`AAAI`）。
- [会议目录](data/conference-directory.json)截至 2026-12-09 登记 42 届会议，其中 29 届未列入所用的 CCF 第七版目录。新增会议代码时须[核对门户与客户端六处名称映射](docs/publishing.md#新会议接入与历史内容核验)。
- **400 项九维受控研究方向词表**：并列覆盖研究任务、研究方法、研究条件、信号、应用、研究重点、研究产物、科学主题与模型家族，历史快照按原始来源 SHA-256 只读保留。
- 主 RSS 提供最近 50 期日报。六路精选 RSS 各提供最近 50 条匹配的论文解读。播客按期同步。

---

## 双仓库架构

工作台提供已审页面和附件。门户完成静态构建与产物核验后，由 Pages 部署。

```mermaid
flowchart LR
  WB["audio-research-workbench<br/>论文抓取 · 来源封存 · 深度分析 · 独立审查<br/>macOS & Android 原生应用"]
  PR["audio-research-portal<br/>已审页面与附件 · Hugo 构建"]
  SITE["静态门户站点<br/>nanless.github.io/audio-research-portal/"]
  APPS["macOS / Android<br/>音频研究工作台"]

  WB -->|"blog:generate → blog:review → blog:push"| PR
  PR -->|"npm run build:verify"| UP["upload-pages-artifact"]
  PR -->|"npm test"| UNIT["unit"]
  UP --> DEP["deploy-pages"]
  UNIT --> DEP
  DEP --> SITE
  SITE -->|"只读静态快照 client/details/ & client/index.json"| APPS
```

| 维度 | `nanless/audio-research-portal`（本仓库） | `nanless/audio-research-workbench` |
|---|---|---|
| 核心职责 | 已审页面存储、Hugo 站点构建、全站静态产物导出、构建核验与 GitHub Pages 部署 | 论文抓取、官方 HTML/PDF 来源封存、深度精读与评分生成、独立发布审查、播客制作及 macOS / Android 原生应用源码 |
| 运行条件 | 备齐主题、Hugo 和 Node 后，常规静态构建不抓取论文、不调用模型 | 受控代理联网、多阶段分析与发布凭证核验 |
| 历史兼容性 | 保留历史 Markdown 原字节；历史上使用 `/audio-paper-digest-blog/` 前缀的站内链接在构建渲染阶段自动归一化为 `/audio-research-portal/` | 统一向本仓库 `main` 推送精确受审差异 |

---

## 阅读体验与技术亮点（Studio Monograph 2.0）

- **Studio Monograph 2.0 学术精读排版**：双主题自动/手动切换（含 Giscus 评论区主题同步）、全站阅读进度条、顶部音频与复现规格速览卡、在线试听直达按钮、右侧八维分类型评分细项条与手机端浮动章节目录。
- **检索**。在搜索页、论文库或快捷面板输入完整 arXiv 编号，可指定版本。未构建 Pagefind 时，快捷面板使用客户端索引。搜索页支持逐页展开并把查询词带到论文库。
- **阅读与离线保存**。配图支持缩放和平移，适用的表格可排序或冻结首列。在支持离线服务的浏览器中，可从搜索页保存索引，或在单篇页同时保存该篇。外链 PDF 和外站图片仍需联网。[查看离线范围](docs/research-directions.md#离线阅读)。
- **公式**。构建时用 KaTeX 渲染。核验脚本对能提取日期且日期不早于 2026-11-26 的页面禁止 `math-fallback`，计入检查的回退总数不得超过 212。
- **相关推荐**。`data/related-graph.json` 按论文身份合并概念或旧关键词。没有可用特征时保留空列表。推荐与[研究方向筛选](docs/research-directions.md)的范围不同。
- **引用和播客**。可复制简引、BibTeX 或笔记模板。单篇下载与客户端附件的格式见[资料声明](docs/paper-page-client-sidecars.md)。有可用期次时，日报显示章节播放器。

---

## RSS 与播客订阅

| 订阅源 | 站内路径 | 说明 |
|---|---|---|
| 每日研究 RSS | [`index.xml`](https://nanless.github.io/audio-research-portal/index.xml) | 最近 50 期日报 |
| 高分论文精选（≥8.0） | [`feeds/high-score.xml`](https://nanless.github.io/audio-research-portal/feeds/high-score.xml) | 站内高分单篇深度精读 |
| 语音识别（ASR）专题 | [`feeds/topic-asr.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-asr.xml) | ASR、音视频识别、多说话人与流式识别 |
| 语音合成（TTS）专题 | [`feeds/topic-tts.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-tts.xml) | TTS、零样本声音克隆、韵律控制、对话和播客生成 |
| 语音增强与分离专题 | [`feeds/topic-enhancement.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-enhancement.xml) | 降噪、去混响、回声消除、分离与修复 |
| 音乐生成与理解专题 | [`feeds/topic-music.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-music.xml) | 音乐生成、歌声合成、MIR 与音乐源分离 |
| 音频大模型专题 | [`feeds/topic-audio-llm.xml`](https://nanless.github.io/audio-research-portal/feeds/topic-audio-llm.xml) | Audio/Speech LLM、全双工对话与神经编解码 |
| 每日音频播客（按需） | `feeds/podcast.xml` · `client/podcast/feed.json` | `data/podcast-episodes.json` 是 Hugo 的播放器输入。公开地址见“站内路径”列 |

---

## 只读客户端数据底座与站内公开数据

工作台提供单篇原件。门户核对附件和分片的摘要，检查详情快照引用的文件集合。资源徽章另查协议、大小、字段和网址。协议与结构指纹见[登记表](data/paperdigest-protocols.json)。[发布说明](docs/publishing.md)区分默认构建与带前版输入的构建。

| 产物路径 | 协议 / 用途与生成时机 |
|---|---|
| `client/index.json`（及兼容入口 `index.json`） | `paper-search-index-manifest` — `npm run build` 生成并由 `verify` 校验的 SHA-256 绑定分片搜索索引（单片 ≤ 1 MiB） |
| `client/details/manifest.json` | `paper-desktop-manifest` / `paper-desktop-snapshot` / `paper-desktop-detail` — `npm run build` 生成并由 `verify` 校验的离线目录快照与净化后的单篇 HTML。追踪跨版撤下记录须提供已核验的前版 |
| `client/signals/resource-badges.json` | `paper-resource-badges-index` — `npm run build` 生成并由 `verify` 校验的开源代码、模型、数据集与试听 Demo 徽章索引 |
| `client/papers/<日期>/<论文标识>/*` | 工作台生成 `citation.json`、`citation.bib`、`citation.ris` 和 `rethink-context.json`。门户核对声明与原件，并导出旧版副本 |
| `client/podcast/feed.json` | `paper-daily-podcast-feed`（已登记于 `data/paperdigest-protocols.json`）— 仅在工作台执行播客发布（`--portal-repo`）时按需同步至 `static/client/podcast/feed.json`，MP3 仅限 GitHub Releases 白名单 HTTPS 地址 |
| `data/related-graph.json` | `paper-related-graph-v1` — 门户网页端预计算跨论文关联图谱（`npm run build` 生成并由 `verifyRelatedGraph` 校验，不属客户端协议登记族） |

---

<a id="本地开发与零信任构建验证"></a>

## 本地开发与构建核验

### 环境要求

- 使用干净的 Git 检出，备齐 `themes/PaperMod` 子模块。详情导出检查工作树与 HEAD。
- **Hugo** 0.160.1 extended，与 Pages 一致。
- **Node.js**：`>=20.18.1`（CI 使用 Node 22）
- **Pagefind**（可选）：安装后 `npm run build` 自动生成 `public/pagefind/` 全文索引并开启命令面板全文检索

### 常用命令（以 [`package.json`](package.json) 为准）

```bash
# 运行 tests/*.test.js，全部通过后审计内容
npm test

# 仅运行全站 Markdown 内容审计（标签、arXiv 重复基线与站内论文链接）
npm run audit:content

# 构建静态站点、搜索与客户端数据，最后生成浏览器离线清单
npm run build

# 检查已有 public/ 产物，不能据此认定已上线
npm run verify

# 完整发布前门禁：内容审计 + 构建 + 产物核验（与 CI build 任务一致）
npm run build:verify
```

> **本地预览提示**：裸运行 `hugo` 不会执行前置的选读封面、知识图谱与 8 大专题聚合，也不会生成后置的搜索分片与客户端数据包。如需完整预览，请先执行 `npm run build` 再启动本地静态服务预览 `public/`。

上图展示 `main` 推送路径。手动运行也可部署。`build` 成功后可上传，部署须同时等 `unit` 和 `build` 成功。拉取请求只检查和构建。工作台严格核源要求 `main` 的推送事件，详见[上线核验](docs/publishing.md#部署与逐页核验)。

---

## 配套文档与勘误

- [门户页面生成、审查、推送与上线](docs/publishing.md)
- [每日论文选读封面机制](docs/daily-edition-cover.md)
- [论文页的客户端资料声明](docs/paper-page-client-sidecars.md)
- [研究方向浏览与多级筛选](docs/research-directions.md)

如发现题目、论文身份、数据、公式或链接存在错误，欢迎[提交勘误 Issue](https://github.com/nanless/audio-research-portal/issues/new)，并附上导读页面链接、官方论文地址与版本信息。
