# 论文页的客户端资料声明

工作台生成论文 Markdown、引用及上下文四个附件原件，并把文件描述写入页面参数。门户通过 `layouts/partials/client_sidecars.html` 重建声明，供客户端从 `<script class="paper-tools__client-sidecars">` 读取。新页须写 `paper_digest_workbench_contract: researcher-workbench` 和匹配的 `paper_digest_workbench_schema_fingerprint`。模板未输出声明时，仍须区分原本无声明的旧页与声明损坏的新页。

## 现行字段集合

声明是一个以文件名为键的对象，键集合必须正好是 `citation.json`、`citation.bib`、`citation.ris`、`rethink-context.json`，不能多也不能少。四个文件放在同一个目录，地址形如 `<站点基础路径>/client/papers/<日期>/<论文标识>/<文件名>`；本站当前的基础路径是 `/audio-research-portal`（历史文章中保留的旧前缀 `/audio-paper-digest-blog` 在构建渲染阶段自动归一化）。

`citation.json`、`citation.bib`、`citation.ris` 每条记录只有两个字段：

- `url`：同目录下对应文件的站内地址；
- `sha256`：该文件字节的 64 位小写十六进制 SHA-256。

`rethink-context.json` 记录在 `url` 和 `sha256` 之外，再写 `contract` 和 `schemaFingerprint`：

- `contract`：当前是 `paper-research-context`；
- `schemaFingerprint`：当前格式的 64 位小写十六进制结构指纹，取自已登记的 `paper-research-context` 格式（协议总表见 `data/paperdigest-protocols.json`，浏览器端见 `assets/js/protocol-registry.js`），不能手写，也不能从别的格式复制。

新页不得写 `paper-research-context-v2`。该合同名只在协议登记中作为历史格式保留，用来读取旧记录；它要求历史字段 `schemaVersion`，没有当前 `schemaFingerprint`。模板只重建 `contract` 和 `schemaFingerprint`，写 v2 的页面不会通过当前头部校验，也不会输出客户端声明。旧页面继续按原记录读取，不批量改写成新格式。

## 为什么不能直接序列化页面参数

Hugo 会将页面参数中的嵌套键转成小写。直接序列化 `.Params.paper_digest_sidecars` 会把 `schemaFingerprint` 写成 `schemafingerprint`。2026-11-03 与 11-04 的页面曾因此出现读取错误。现在两端可在读取旧页时归一化这一已知别名，但双键冲突或声明非法会失败。新页仍须使用驼峰拼写。

## 现在的做法

- 模板按白名单逐字段重建记录：每个文件写 `url`、`sha256`，上下文记录再补 `contract` 和 `schemaFingerprint`。
- 重建后调用 `protocol_header_valid.html` 校验上下文头；URL、SHA、合同名或指纹任何一项不合法，页面都不输出声明。论文页按精确的 `client/papers/<日期>/<论文标识>/` 目录核对，索引模板只按站点基础路径和日期核对同一个目录。
- `layouts/_default/index.json` 的 `clientSidecars` 使用同一份重建结果，不要单独序列化参数。

## 原件与兼容下载

工作台把四个文件写入 `static/client/papers/`。Hugo 输出当前路径。随后 `scripts/shard-search-index.js` 调用 `scripts/prepare-legacy-outputs.js` 核对文件摘要、论文身份、题名、作者及引用格式，并在构建目录的 `data/papers/` 下生成兼容副本。两份 JSON 按历史格式转换，BibTeX 和 RIS 保留原始字节。因此下载到的兼容 JSON 不能直接按当前声明的 SHA-256 验收。

旧页缺少声明时，macOS 阅读入口可根据已有引用链接推导同目录文件，显式导出仍须有实际下载链接。Android 的声明解析器在缺失时返回空表。声明已存在但损坏时，不能按缺失处理。简引只使用已有字段。页面显示的引用版本也不能单独证明封存 PDF 的版本。

## 与全站客户端静态数据的关系

除单篇页内嵌的侧车声明外，门户构建还会输出面向 macOS / Android 原生应用的全站只读静态数据（所有协议与指纹统一登记在 `data/paperdigest-protocols.json`）：

- `client/details/manifest.json`（`paper-desktop-manifest` / `paper-desktop-snapshot` / `paper-desktop-detail`）引用按内容摘要命名的快照、目录和净化 HTML。跨版撤下记录依赖[带前版的隔离构建](publishing.md#带前版的隔离构建)。
- `client/index.json`（`paper-search-index-manifest`）：SHA 绑定的有序搜索索引分片清单（兼顾旧 `index.json` 兼容入口）。
- `client/signals/resource-badges.json`（`paper-resource-badges-index`）：严格独立于 `client/details/*` 的可选开源代码、模型、数据集与试听 Demo 信号索引，由 `scripts/export-resource-badges.js` 导出。
- `client/podcast/feed.json`（`paper-daily-podcast-feed`）：每日音频播客客户端订阅源，随工作台播客发布按需同步。

## 构建时 verify-build 的检查项

`npm run build:verify` 先运行 `npm run audit:content`，再运行 `npm run build` 和 `npm run verify`。`npm run verify` 调用的 `scripts/verify-build.js` 会从 `public/` 的论文页读取声明并逐项检查：

- 键集合正好是四个文件名，没有缺失或多余字段；四个 `url` 指向同一个 `client/papers/` 下的目录，且位于站点基础路径下。
- 每条 `sha256` 是 64 位小写十六进制；它指向的文件确实存在于构建产物中，重新计算的字节 SHA-256 与声明一致。
- `rethink-context.json` 的 `contract` 必须是 `paper-research-context`，`schemaFingerprint` 必须是 64 位十六进制字符串，且记录中不能出现小写的 `schemafingerprint`。
- `verifySidecarBindings` 按导读路径对照源 Markdown、HTML 和当前索引。归一化旧站前缀后比较四项声明，核对引用身份与声明版本，再对照原件、当前输出和旧版转换结果。即使总数不变，交换两页声明、缺件或改变附件字节也会失败。无声明的历史页面不自动补造四件。
- 同一个检查函数还确认论文页有 `paper-tools` 工具区域和结构化的 `paper-tools__citation-record`；论文身份、官方地址和引用文件是否齐全另按正常论文工具规则核对。

[工具栏测试](../tests/paper-toolbar.test.js)用临时 Hugo 页面核对键名和错误指纹的处理。[构建核验测试](../tests/verify-build.test.js)覆盖等量串页、版本冲突、附件缺失和字节篡改。

## 修改时的注意事项

新增字段必须先确认客户端协议登记里的字段名，再用 `dict` 或 `merge` 显式写入；不能把参数 map 整块传给 `jsonify`。页面可见的 `/data/papers/` 下载地址只是已发行客户端的兼容入口，不能拿来充当当前客户端声明；当前声明必须使用 `/client/papers/`。`schemaFingerprint` 由协议目录生成，不要为了通过某次构建手填一个旧值或小写变体。
