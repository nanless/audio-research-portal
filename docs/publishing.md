# 门户页面生成、审查、推送与上线

工作台（`nanless/audio-research-workbench`）生成、审查并推送内容。门户（`nanless/audio-research-portal`）保存已审页面和附件，生成静态站点并通过 GitHub Pages 部署。执行前确认所在仓库。来源、写作和授权条件以工作台 `AGENTS.md` 与 `docs/three-workflows.md` 为准。

<a id="三个阶段"></a>

## 工作台的日更页面发布阶段

在 `$HOME/code/github_repos/audio-research-workbench` 执行完整日更用 `npm run digest:prepare -- YYYY-MM-DD --wait-deploy`。如需逐阶段处理已经备齐正式分析的完整日批，依次运行下列命令。

```bash
npm run blog:generate -- --date YYYY-MM-DD
npm run blog:review -- --date YYYY-MM-DD
npm run blog:push -- --date YYYY-MM-DD --require-production-receipt
```

`blog:generate` 生成页面、引用文件、研究资料和生成清单，不提交也不推送；生成入口收到 `--push` 会直接报错，要求改用三个阶段。`blog:review` 只读审查生成清单里的最终文件，保存逐页内容 SHA、审查协议、当时依据的博客 Git 提交和隔离 Hugo 构建结果，不修改已审文件。`blog:push` 只提交审查凭证允许的精确文件，推送后核对远端 `main` 的提交 ID 与本地一致。

正式日批要求完整发布凭证，不接受 `--include-id` 或旧维护清单。已通过的页面按相对路径和内容 SHA 复用。已拒页面只有在新旧协议均合法且不同的情况下才能按原字节再审。元数据、审查协议或 Hugo 运行时变化时，先按[失败恢复](#失败恢复)核对已有发布证据，再决定如何取得匹配的批次凭证。已发布日批只更新呈现时，按工作台 `docs/data-format.md` 的重发布流程使用同一 `--republish UUID`，不要把此参数传给 `blog:push`。

会议页面依次使用工作台的 `conference:publish:generate`、`conference:publish:review`、`conference:publish:push`，按 `conference:publish:verify` 验收。历史直接发布使用 `history:publication`，条件见工作台 `docs/history-direct-publication.md`。

<a id="本站构建与零信任核验"></a>

## 门户构建和核验

在门户的干净 Git 检出中备齐 `themes/PaperMod` 子模块、Hugo 0.160.1 extended 和 Node 22。客户端详情导出会检查工作树与 HEAD。默认构建会清理 `public/`，不要把前版或手工文件放在那里。发布前运行这两项检查。

```bash
npm test
npm run build:verify
```

`npm test` 运行 `tests/*.test.js`，通过后执行内容审计。`npm run build:verify` 依次执行 `npm run audit:content`、`npm run build` 和 `npm run verify`。内容审计覆盖标签、arXiv 编号重复基线和站内文章链接。

### `npm run build` 的执行顺序

1. [构建脚本](../scripts/build-site.js)依次检查 v2、v3 与全站标签，选择[当期封面](daily-edition-cover.md)并读取本地配图尺寸。共享语料用于预计算推荐图和八个专题。
2. Hugo 压缩页面、清理目标目录并将警告视为失败。`enableGitInfo: false` 避免浅检出改变旧文的 `Lastmod`。本地默认 `GOMEMLIMIT=3GiB`、`GOMAXPROCS=2`、`HUGO_NUMWORKERMULTIPLIER=1`。
3. 拆分当前和兼容搜索索引，生成编号索引与兼容附件。随后导出客户端详情、资源徽章和公开推荐图，处理可选的 Pagefind 全文索引及页面就绪标志，最后生成浏览器离线清单及服务脚本。

### `npm run verify` 核对的内容

- [产物核验脚本](../scripts/verify-build.js)检查首页、Hugo 版本、选读封面、主 RSS 与六路精选订阅、页面导航和锚点。对指定脚本组检查列出的危险调用和外部资源模式。Pagefind 核验比较首页就绪标志与入口文件是否存在。
- 对照索引核验论文、日报和会议页的完整标题，检查编号分片与目标页、[单篇附件](paper-page-client-sidecars.md)、详情快照文件集合及资源徽章的格式与网址。新旧搜索入口比较页面集合及顺序。正文中已识别的本地图核对尺寸和摘要。可提取日期且不早于 2026-11-26 的页面不得出现公式回退，计入检查的回退总数不得超过 212。
- 推荐图检查结构和自环。`requireLive` 检查专题容器、统计区和回退标记。完整入口还会从语料重建专题，校验成员文件和筛选链接，并用论文库规则复算组数。详见[研究方向](research-directions.md)。

### 带前版的隔离构建

当前 [Pages 工作流](../.github/workflows/hugo.yaml)使用默认 `build:verify`，没有给构建器提供前版。默认导出不能证明历次撤下记录连续。需要检查版本衔接时，先运行 `npm test` 和 `npm run audit:content`，再在门户根目录使用下列独立入口。变量分别表示仓库外尚不存在的绝对输出路径、前版凭证文件及由可信部署核验方提供的凭证文件 SHA-256。输出目录的父目录须已存在且路径规范。

```bash
npm run build -- --output "$OUTPUT" --previous-proof "$RECEIPT" "$RECEIPT_SHA256"
```

[前版读取器](../scripts/lib/build-history.js)要求凭证包含前版构建目录的规范绝对路径 `buildDir`、源码提交 `sourceCommit`、详情快照标识 `snapshotId` 和 `client/details/manifest.json` 的摘要 `manifestSha256`。可选 `removalNotices` 按导读标识提供撤稿或替换依据。前版目录还须保留快照引用的两份词表、单篇附件和内置资源，仅复制 `client/details/` 不够。路径写入凭证后再计算摘要。用户在同一目录临时计算的摘要不能证明这份快照曾成功部署。

构建器先检查凭证、前版清单和详情包，再构建到临时目录。生成结束后，构建器再次核对同一份凭证、清单和详情包。中途替换凭证或修改分片都会阻止切换。前版目录在整个过程中应保持只读。随后，构建器核验完整产物，比较导出正文与修订号，并检查撤下集合是否等于前版有效导读与前版撤下记录的并集减去本版有效导读。恢复的导读退出撤下集。普通移除不自动认定为论文撤稿。检查通过后才把临时目录改名为 `$OUTPUT`。默认 `npm run verify` 只读取 `public/`。

首次建立经确认的可信基线才使用 `npm run build -- --output "$OUTPUT" --bootstrap`。脚本本身无法判断是否首次部署。前版缺失、损坏、来源不明或与已部署版本不符时停止，不能用初始化绕过。这个入口不会上传，也不会替换在线站点。

<a id="每日音频播客三路径同步"></a>

## 播客订阅源与日报播放器

在工作台按需运行 `npm run podcast:generate -- --date YYYY-MM-DD --portal-repo "$PORTAL_REPO"`，其中 `PORTAL_REPO` 指向门户仓库。实际发布且非仅本地模式下，同步器向门户工作树写一份 RSS 和两份内容相同的 JSON。变更仍须经独立审查、提交、部署和验收。仓库支持播放器并不能证明某一期已经上线。

1. `static/feeds/podcast.xml` → `public/feeds/podcast.xml`：标准播客 RSS 2.0 订阅源；该文件存在时，`layouts/partials/subscribe.html` 会自动在订阅区呈现「🎙️ 每日播客 RSS」入口。
2. `data/podcast-episodes.json` → `layouts/partials/daily_podcast_player.html`：期次匹配且音频地址合规时，为对应日期的日报页渲染内置音频播放器（0.75×–2.0× 倍速、章节时间轴跳转、正文锚点定位与独立长文链接）。
3. `static/client/podcast/feed.json` → `public/client/podcast/feed.json`：遵循 `data/paperdigest-protocols.json` 登记的 `paper-daily-podcast-feed` 合同与 `schemaFingerprint`，供 macOS / Android 原生应用同步。

播客 MP3 音频地址在模板与前端脚本中均受严格白名单约束，仅允许 `https://github.com/nanless/(audio-research-workbench|audio-research-portal|audio-paper-digest|audio-paper-digest-blog)/releases/download/<tag>/<file>.mp3` 形式的安全链接。

## 部署与逐页核验

推送到 `main`、向 `main` 提交拉取请求或手动触发均可启动工作流。`unit` 和 `build` 并行。构建任务使用 `GOMEMLIMIT=6GiB`、`GOMAXPROCS=4`。非拉取请求时，`build` 可在单元测试结束前上传 `public/`，部署仍须两个任务都成功。拉取请求不上传也不部署。工作台严格核源要求 `main` 的 `push` 事件，手动运行不满足这一条件。

`remoteOidVerified` 只证明提交已到远端。在工作台用 `npm run verify:web -- --date YYYY-MM-DD --wait` 等待对应的 `build` 和 `deploy` 并逐页核验。严格核对工作流源文件和步骤时另加 `--workflow-source`。工作台 `scripts/verify-web.js` 和 `scripts/github_pages_deployment.py` 固定了工作流身份、摘要和步骤。修改前需协同评审两个仓库。

核对本批汇总与所有单篇的正式地址、HTTP 200、完整标题及要求的附件。工作台在有正式发布提交和对应记录时读取提交中的标题，核对返回标题。提交里有明确版本时，网页须恰有一条匹配的“引用版本”。对带 `paper_digest_version_manifest_sha256` 的日更页，还会核对已审版本绑定并逐件请求四个附件，检查最终地址、HTTP 200 和摘要。例如 `音频研究日报 2026-12-11 | 音频研究门户`。缺少提交依据的旧诊断、仅匹配站点名、抽查或手动部署成功，都不足以证明本批完整上线。

带 `--wait-deploy` 的日更在网页核验成功后登记不生图并重读 `digest:status`。省略等待参数时仍须单独完成网页核验，再运行 `npm run digest:status -- --date YYYY-MM-DD`。两种流程均须核对完整标题和最终报告。

## 新会议接入与历史内容核验

新届次先完成会议页面发布和网址验收。已有届次只补修论文时，无须重复新增目录条目。

1. 在工作台用 `npm run conference:directory:register -- --entry-file "$ENTRY_FILE"` 预检，传入条目文件绝对路径，按记录补齐会议和处理 ID。核对发布凭证、网址覆盖、发布提交及当前树中的页面。确认 `id` 与 `venueId:year` 唯一，`summaryPath` 指向已有总览，`categoryPath` 以 `/categories/` 开头。
2. **核验日期与 CCF 元数据**：
   - `event` 必须填写经官网核对的真实举办日期和 HTTPS `sourceUrl`；官方尚未公布日期时使用 `status: "tba"`（附官方 `sourceUrl`），尚未核实时保持 `status: "pending"`，不得用博客发布日期替代会期。
   - `ranking` 按 CCF 第七版正式目录核对 `grade`（`A`、`B`、`C`、`unlisted` 或 `pending`）、`edition`、`scope`（主会完整长文 `main-conference-full-regular-paper`，未收录 `not-listed`）与官方 `sourceUrl`。
   - 卫星 Workshop 须在 `relationship` 中提供官方 `sourceUrl`、`checkedAt`、`sourceQuote` 并绑定同届主会 `parentConferenceId`；Workshop 会保留自身 `grade`，仅在目录中归入主会对应分组。
3. **同步六处会议显示名称**：若引入此前未收录的 `venueId` 代码，须同步更新门户三处规范会议名映射——`layouts/_default/single.html`（`$vMap`）、`assets/js/paper-library.js`（`VENUE_DISPLAY_NAMES`）与 `scripts/lib/research-corpus.js`（`VENUE_NORMALIZE`）——并与工作台仓库内三处客户端映射（macOS 原生 Swift `LibraryCompactProjection.swift`、macOS WebView JS `website-browser.js` 与 Android Kotlin `WebsiteLibraryIndex.kt`）保持六端逐键一致（门户测试 `tests/wave13-track13-2-conference-historical-ux.test.js` 会强制断言三处深相等）。若新会议属于 SOTA 专题导航需单独列出的重点顶会，再按需更新 `scripts/build-sota-hubs.js` 的 `HEADLINE_VENUES`（当前共 15 项）。
4. 预检通过后在原登记命令末尾加 `--apply`，由工作台持锁更新 `data/conference-directory.json`。目录变更单独审查、提交和部署。在门户仓库运行完整验证。

```bash
npm test && npm run build:verify
```

`tests/conference-directory.test.js` 检查目录结构和引用。`tests/wave13-track13-2-conference-historical-ux.test.js` 比对门户三处名称映射。工作台三处客户端映射还需单独核对。

## 失败恢复

- 生成中断时先核对原清单和已写页面，沿原日期、范围和重发布标识恢复。不要清除既有记录。
- 审查拒绝时，按生成或修复入口改内容，再审变更页面。通过页按原记录复用。同字节重审需满足上文的协议变更条件。
- 推送被拒或超时时，先核对生成清单、审查凭证、当前 HEAD 和远端 `main`。原提交已到远端就继续部署核验。已有通过审查的本地提交且只差推送时，保留凭证并沿原推送入口重试。若基线偏离，先查分叉与文件差异。已有发布证据核验失败时，不得用新审查覆盖，不手改凭证、不强推。
- 构建或验证失败：按 `npm run audit:content` 或 `verify-build:` 给出的具体文件和检查项修正来源，再重跑 `npm run build:verify`。不要直接修改 `public/`，它会在下一次构建时被清空重建。
- 部署失败时查看对应运行的 `unit`、`build`、`deploy` 日志。先确认上传的版本和最后成功部署的版本，再按独立发布流程恢复。部署成功后继续逐页核验。

对外操作使用 `package.json` 里的 npm 入口；`package.json.scripts` 是命令是否存在的权威来源，旧的一步式发布写法或直接调用内部脚本都不能替代这些入口。
