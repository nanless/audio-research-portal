---
title: "Audio-to-Score Transcription using Pre-trained Features, Data Augmentation, and the New SheetSage-A2S Dataset"
date: 2026-12-15
draft: false
description: "针对合成古典数据难泛化到真实流行录音的问题，本文构建 61 小时的 SheetSage-A2S 主音谱数据并以冻结 MuQ 特征加扩容解码器与增强训练实现古典库 4.98% 与流行库 20.92% 的符号错误率，代价是用户标注差异与细化和弦及时值仍难完全解决。"
tags: ["数据集", "数据增强", "迁移学习", "音乐", "音乐转录"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从真实流行录音直达主音谱的音频到总谱转谱"
paper_digest_original_title: "Audio-to-Score Transcription using Pre-trained Features, Data Augmentation, and the New SheetSage-A2S Dataset"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835653"
paper_digest_workbench_source_sha256: "12da8ca4fd734fbb7dd6daa6b971accbf2ae58f1fab2ef879ae6d977843b6bd1"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835653"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.06165v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对合成古典数据难泛化到真实流行录音的问题，本文构建 61 小时的 SheetSage-A2S 主音谱数据并以冻结 MuQ 特征加扩容解码器与增强训练实现古典库 4.98% 与流行库 20.92% 的符号错误率，代价是用户标注差异与细化和弦及时值仍难完全解决。"
paper_digest_reader_sections: [{"heading":"模块化累积误差与流行音乐真实录音缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结 MuQ 特征与自回归解码器构成的端到端转谱全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"八度推断与 JSON 到 **kern 四步转换的数据构建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、增强七倍扩展与贪心解码训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"古典与流行双库上的符号错误率与声部拆分","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编码器容量、预训练特征与切分粒度的增量剥离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"用户标注差异、时值与和弦细化的边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University College Dublin, Dublin, Ireland"],"name":"Eoin Cummins"},{"affiliations":["Guangxi Normal University, Guilin, China"],"name":"Zhongyi Huang"},{"affiliations":["Great Bay University, Dongguan, Guangdong, China"],"name":"Alexandre D'Hooge"},{"affiliations":["Shenzhen University, Shenzhen, China"],"name":"Zhuoru Mo"},{"affiliations":["Great Bay University, Dongguan, Guangdong, China"],"name":"Yaolong Ju"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"021d6965617c9a89e424a4dcc2cb3ba7d24b5a28070d82bd175ecf27598caead","url":"/audio-research-portal/client/papers/2026-12-15/conference-6bbdd250897f092cf696b444/citation.bib"},"citation.json":{"sha256":"a4a9d118ecf5c8d8df3d4ef36f7a1599fd79fab174a398dc991d47a88c73419d","url":"/audio-research-portal/client/papers/2026-12-15/conference-6bbdd250897f092cf696b444/citation.json"},"citation.ris":{"sha256":"2e5b543f2ba6ba27a15454bb3993a6a0cefb078710ea42ec4718b369535fa0fa","url":"/audio-research-portal/client/papers/2026-12-15/conference-6bbdd250897f092cf696b444/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"954251e76ae64d9ef95e4a7e5677171ccd19ac453b7c125679b0db71b6f7ba0c","url":"/audio-research-portal/client/papers/2026-12-15/conference-6bbdd250897f092cf696b444/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835653"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835653"
paper_digest_conference_doi: "10.1145/3767308.3835653"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835653"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.06165v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "76d4c43414daca15c50157cfba3e1ffb332f9dfe2a2c005bd0c117c59601de48"
paper_digest_api_reader_plan_sha256: "4911a2b2e2efad72b42b20c2031efdc537c97878c76d847bd3294ad6ce1ff275"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d669d2cce2eee3d531122e161245e65b5cb2ce5e59cfe01cf68d0899bb8be13e"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0749ab9510c5928a3e4fcd5d56bb3f9b265c3446e60656cf19098adb6730f1b4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d27a53f08aa2d0b490be51071d5063d08c186d00b4be01f20684096b8c25b9e5"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f0a8f70a1427a7945085e621f83a1cbdc15bbf8362ac280036e6c9f818b18f59"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "579ec3b8df2ce33738b85742f8b27be56d4c30197b4692eacad50f7620eab9bd"
paper_digest_publication_view_derivation_sha256: "4b34257176230a5fa68ec9a97e7e4a8cafc97502c7988fe0e433dd21ea9348ef"
paper_digest_publication_view_article_sha256: "a6ca6ac4d7c04ab426f7273b9e1c15355ac4b04f2a3c76d03c9a829d25192e5f"
---

# 📄 从真实流行录音直达主音谱的音频到总谱转谱

> 英文题目：*Audio-to-Score Transcription using Pre-trained Features, Data Augmentation, and the New SheetSage-A2S Dataset*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835653`
> DOI：`10.1145/3767308.3835653`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835653) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.06165v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Eoin Cummins：University College Dublin, Dublin, Ireland
- Zhongyi Huang：Guangxi Normal University, Guilin, China
- Alexandre D'Hooge：Great Bay University, Dongguan, Guangdong, China
- Zhuoru Mo：Shenzhen University, Shenzhen, China
- Yaolong Ju：Great Bay University, Dongguan, Guangdong, China

## 📌 核心摘要

**问题与瓶颈：** 音频到乐谱转录以复音音频为输入，目标是直接生成人可读的乐谱符号，而非常见自动音乐转录中的 MIDI 或钢琴卷帘等音符级中间表示。现有路线分为经 MIDI 中转的模块化方案与端到端直译方案，前者经多阶段累积误差，后者多依赖卷积编码器加自回归解码器。以往端到端研究集中于西方古典音乐的合成录音，对真实商用录音的泛化能力存疑，且未利用预训练音乐表示与数据增强，流行音乐领谱转录几乎空白。领谱指只记录演唱旋律与和弦标记的简约乐谱形态，其用户标注在节奏粒度和和弦标注习惯上差异大，相对八度记谱与节拍到时间的对齐也带来额外困难。

**核心思路与方法架构：** 与最接近基线相比，本文保留自回归 Transformer 解码器生成 `**kern` 符号的总体框架，将卷积编码器替换为冻结的预训练音乐特征提取模型 MuQ，并把解码器前馈维度从 256 扩大到 1024 且由后归一化改为前归一化，同时以离线音高平移与时间伸缩扩增训练集。沿一条样本看，24,000 Hz 重采样音频经冻结 MuQ 取最后一层隐状态得到每秒 25 个向量，再经线性投影把 1,024 维降至 256 维并做层归一化，叠加一维正弦位置编码后作为交叉注意力记忆送入 8 层解码器。解码器以已预测词元为自回归条件，经贪心解码逐词输出旋律与和弦词元。训练以交叉熵为目标，在 SheetSage-A2S 上另加 0.1 标签平滑，数据增强对每个训练对生成 6 个变体再加原样本共 7 倍，每种音高平移独立采样 1 个时间伸缩因子，符号目标随之移调。

**关键实验与核心代价：** 在 Quartets 同一划分与符号错误率（Symbol Error Rate，SER，越低越好）指标下，基线 [1] SER 为 15.3，本文最终模型 SER 为 4.98，低于基线，原文称相对误差降低 67.5%。在 SheetSage-A2S 同一划分与 SER 指标下，基线 SER 为 66.85，本文最终模型 SER 为 20.92，低于基线。在 SheetSage-A2S 同一划分与旋律 SER 指标下，基线旋律 SER 为 106.88，本文最终模型旋律 SER 为 38.62，低于基线。在 SheetSage-A2S 同一划分与和弦 SER 指标下，基线和弦 SER 为 64.12，本文最终模型和弦 SER 为 22.28，低于基线。消融显示 1,024 维前归一化基线已将 Quartets SER 降至 8.48 且将 SheetSage-A2S SER 降至 53.70，加入冻结 MuQ 后进一步降至 7.16 与 25.39，数据增强带来最后增益。本文无人工主观听测，仅以 SER 与分声部 SER 评价。代价是训练集扩大至 7 倍，且 MuQ 每秒输出 25 个向量，高于基线卷积编码器约每秒 5.38 个，论文未披露参数量、显存与时延实测。

**适用边界与深读导览：** 结论成立前提是演唱人声为主的流行领谱、经八度推断筛选的高置信片段，以及词级 `**kern` 评价与贪心解码设置，对器乐主旋律、非三和弦复杂和声与精确时值边界仍易失效，重复同音与装饰音的合并或切分问题突出。数据集不分发受版权音频，仅提供 `**kern` 标注、YouTube 链接、时间戳与预计算特征，与 Million Song Dataset 的重叠因命名不一致而难以量化。下文值得核查的是八度假设筛选如何塑造数据分布，冻结 MuQ 表示在古典与流行上的增益差异来源，以及用户标注风格不一致对 SER 的惩罚程度。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 模块化累积误差与流行音乐真实录音缺口

#### 两条路线如何分工

音频到总谱转谱的目标是把波形直接变为人类可读的总谱，区别于只输出 MIDI 或钢琴卷帘的音符级自动音乐转谱。前者必须同时解决音高与节奏量化 、 调号与拍号 、 音名拼写与和弦标记 ， 后者只关心何时出现哪个音高。流行音乐的主音谱以单声部歌声旋律为核心并在上方标注和弦 ， 古典弦乐四重奏则需并行记录多个声部 ， 两类纹理的记谱难度与评价口径并不相同。

下图对比了两条从音频文件到符号总谱的技术路线，有助于在进入数据集前先看清误差来源与本文端到端选择的动机，图中右侧还给出带和弦标记的五线谱示例。

[![原论文 Figure 1：Illustration of the two main ways to generate symbolic music scores: (top) modular approach based…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4706b09434a2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4706b09434a2/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：模块化与端到端两条转谱路线对比，中间表示与直接符号生成的分合关系（原论文 Figure 1）。*

上路先用音符级模型得到 MIDI 或钢琴卷帘等中间表示 ， 再经总谱解码器排版为 \*\*kern 或 MusicXML 等格式 ， 任何中间误判都会向后传递。下路用一个音频到总谱模型直接从输入音频生成符号序列 ， 本文沿下路改进 ， 避免分阶段规则或序列转换带来的累积偏差。右侧谱例上方标有 A#dim7 与 F#7/A# 等和弦 ， 说明主音谱同时承载旋律与和声信息。

#### 现有数据集为何不够用

下表汇总了此前转谱研究使用的数据集，可对照录音来源与记谱格式理解公平性前提，重点看合成录音与真实录音的划分以及单声部与多声部纹理的差异。

| Dataset | Num. Files | Duration | Recordings | Score Formats | Music Texture | Instruments |
| --- | --- | --- | --- | --- | --- | --- |
| RISM [26] | 246,870 | Unknown | Synthetic | PAE [7] incipits | Monophonic |  |
| Quartets [25] | 34,512 | 20.25h | Synthetic | \*\*kern | Polyphonic | String quartets |
| Chorales [25] | 352 | 5.79h | Synthetic | \*\*kern | Polyphonic |  |
| MuseSyn [18] | 210 | 9.62h | Synthetic | MusicXML | Polyphonic | Piano |
|  | 9,468 | 61h | Real | \*\*kern | Polyphonic |  |

原文完整 Table 1（本精简表未列出跨行续行）中乐器栏存在跨行书写 ， 本表仅保留各数据集主行以便对照文件数 、 时长与录音来源。此前 4 套古典数据均为合成录音 ， 时长从 5.79 小时到 20.25 小时不等。SheetSage-A2S 为 61 小时的真实商业录音 ， 包含 9,468 个片段 ， 覆盖 6,066 首歌曲 ， 记谱为 \*\*kern ， 纹理为复调混合录音但目标只记录单声部歌声旋律 ， 与四重奏等多声部全记录的评价口径不同 ， 因此跨库数字不宜直接比较优劣。

### 冻结 MuQ 特征与自回归解码器构成的端到端转谱全景

#### 编码器替换与解码器扩容

本文保留 8 层自回归 Transformer 解码器的总体走向 ， 替换特征来源并扩大容量。对照的已有模型用卷积神经网络编码器先把频谱图变为二维特征图 ， 加二维位置编码后展平为交叉注意力记忆。新模型改用冻结的 MuQ 音乐预训练模型取最后一层隐状态序列 ， 经线性投影加层归一化把 1,024 维降到 256 维 ， 再加一维正弦位置编码后送入同一解码器。解码器前馈维度从 256 扩大到 1,024 ， 归一化顺序从后归一化改为前归一化以稳定训练 ， 记为 1,024 前归一化基线之上的进一步改进。

下图并排给出已有结构与本文结构的张量走向，是理解 1 秒音频如何变为符号概率的关键，图中虚线表示推理时最大值选择结果回送为下一时刻输入。

[![原论文 Figure 5：Comparison of our proposed architecture against the baseline of \[1\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-4.png)

*论文图 4：基线卷积编码器与冻结 MuQ 编码器加扩容前归一化解码器的结构对照（原论文 Figure 5）。*

子图 (a) 为已有基线 ， 音频信号经频谱图与卷积编码器得到约每秒 5.38 个向量 ， 已预测符号经 256 维嵌入加一维位置编码后依次经过自注意力 、 交叉注意力与 256 维前馈。子图 (b) 为本文模型 ， MuQ 冻结分支每秒输出 25 个向量 ， 经投影降维后仍保持 25 个时间步 ， 已预测符号支路保持 256 维嵌入 ， 解码器每层先归一化再做注意力与 1,024 维前馈 ， 最后经记谱投影得到输出概率。训练与推理均为从左到右逐符号生成 ， 推理采用贪心解码 ， 不存在从右到左的反向采样 ， 也未引入检索库做候选融合 ， 记忆仅来自当前音频的编码结果。

#### 1 秒音频的张量流向

以 1 秒音频为例 ， 基线分支按 22,050 Hz 重采样约得 22,050 个采样点 ， 经频谱与卷积下采样后得到约 5 个至 6 个记忆向量。MuQ 分支按 24,000 Hz 重采样约得 24,000 个采样点 ， 输出恰为 25 个 1,024 维向量 ， 投影后变为 25 个 256 维向量。解码端每个已生成符号对应 1 个 256 维嵌入 ， 8 层解码器逐层读取同一份音频记忆 ， 每步输出词表上的概率分布并取最大值作为下一输入 ， 直至生成终止符。原文未披露卷积编码器的具体帧长与步长 ， 因此基线侧只能给出每秒向量数的近似结果。

### 八度推断与 JSON 到 \*\*kern 四步转换的数据构建

#### 从下载到可训练片段的筛选

SheetSage-A2S 起点是 SheetSage 的 JSON 标注与对应 YouTube 链接 ， 原始 26,175 条中成功下载 20,072 段音频。JSON 中的起止用拍表示 ， 作者沿用 madmom 节拍与下拍检测得到的对齐函数 \(A\) ， 把 \(B\) 个拍映射到音频时间 \(T\) 内的时刻 \(t\) ， 即 \(A\) ： \([0,B)\) 到 \([0,T)\) 的映射。随后用 Mel-band Roformer 分离出人声干声 ， 只保留歌声均方根能量 RMS > 0.0005 的片段 ， 得到 16,310 个候选。此处分离是将混合录音中的歌声与伴奏分开 ， 并非标注谁在何时说话的说话人分离 ， 不输出说话人标签。

原标注只给相对八度 ， 需用 RMVPE 对分离后歌声估计基频 ， 得到 \(T\) 行 72 列的概率矩阵 \(P\) ， 取值在 \([0,1]\) 区间 ， 列覆盖 C1 到 B6 的半音间隔。对每个音符的相对音高 \(p_{rel,n}\) 与拍起止 \([b_{start,n},b_{end,n}]\) ， 尝试 6 种八度上移 \(O\) 属于 \({0,1,2,3,4,5}\) 与 2 种起始偏移 \(s\) 的组合 ， 共 12 种假设。用 \(t_{start,n}(s)\) 与 \(t_{end,n}(s)\) 把拍位置换算为局部时间 ， 落入假设掩膜 \(H(O,s)\) 的概率质量除以总时长即为置信度 \(C(H)\) 。取置信度最高的假设作为该片段的八度与起点 ， 若最高分 \(C\) < 0.2 则整段丢弃 ， 最终保留 9,468 个片段。

#### 四步记谱转换与分布形态

JSON 到 \*\*kern 的转换分四步 ， 左侧旋律分支把 0 到 11 的音级结合调号得到音名拼写 ， 右侧和弦分支依次完成根音拼写 、 其余音拼写与和弦标记 ， 中部完成时间对齐与节奏量化 ， 底部合并为含文件头 、 \*\*kern 旋律声部 、 \*\*cdata 和弦声部与文件尾的符号总谱。和弦标记采用 Harte 语法，先写根音，再用冒号接和弦性质。转位时用斜杠补写低音级数，例如 A:min7/3 表示 A 小七和弦第一转位。低音与根音相同时省略斜杠和低音。节奏量化用最大分母 96 的有理分数处理装饰音 ， JSON 中的 1 与 0.5 分别记为 \*\*kern 中的 4 与 8 。

下图展示片段时长与推断八度的分布，有助于判断训练样本的长度偏置与音域集中程度，横轴分别为秒与八度编号，纵轴均为片段数。

[![原论文 Figure 4：SheetSage-A2S dataset statistics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-3.png)

*论文图 3：片段时长与推断八度分布，时长集中在十余秒且八度集中在三至四（原论文 Figure 4）。*

子图 (a) 为片段时长 ， 在 100 秒处截断显示 ， 最高柱落在 10 秒至 20 秒区间 ， 平均时长为 23.36 秒 ， 标准差约为 11.34 秒 ， 仅 12 个片段超过 100 秒。子图 (b) 为推断八度 ， 八度 4 处柱最高 ， 八度 3 次之 ， 两者合计占 98.66% 的片段 ， 八度 2 与八度 5 仅有极少量样本。分布说明模型主要在中音区歌声上训练 ， 极高或极低八度的泛化能力缺乏直接证据 ， 长尾艺术家分布中披头士乐队以 127 首歌曲成为明显离群点。

### 冻结边界、增强七倍扩展与贪心解码训练配置

#### 前置归一化解码器容量调整

基线结构先以卷积编码器把频谱图转为二维特征图，加入二维位置编码后展平为交叉注意力记忆，再送入自回归变换器解码器逐个生成乐谱符号。新方案首先把解码器前馈维度从 256 扩至 1024，并把归一化顺序从后置改为前置以提升训练稳定性，该中间形态在后文消融中作为对照起点。容量提升让解码器能容纳更长的符号依赖，前置归一化有助于缓解深层梯度波动，两者共同为后续替换编码器提供稳定基础，也解释了仅调整解码器即可带来错误率下降的原因。

#### 冻结预训练特征与序列衔接

新编码器以 MuQ 预训练音乐表征替代原卷积编码器，MuQ 采用自监督学习提取音乐音频特征，并在音乐理解基准 MARBLE 上表现突出，表明其对音高、和弦与节拍等线索有帮助。实现中 MuQ 参数全程冻结，仅取最后一层隐状态序列，再经线性投影与层归一化把 1024 维映射到 256 维，梯度不回流到预训练权重。由于 MuQ 输出为一维序列，原二维位置编码被一维正弦位置编码取代，所得特征直接作为交叉注意力记忆送入解码器。

特征速率差异也影响解码难度，MuQ 每秒输出 25 个特征向量，约为原卷积编码器每秒约 5.38 个的数倍，能保留更细的时间细节。解码器仍为 8 层自回归结构，以上一步最大值选择结果作为下一步输入，逐词生成乐谱符号并以最大值选择输出概率。冻结策略既缓解流行音乐真实录音数据稀缺问题，又避免在小规模乐谱数据上破坏预训练表征，投影层与解码器则负责把通用音乐特征转写为规范记谱。

#### 离线增强构造与目标变换

增强只在训练划分离线进行，记音高平移为 \(P_{k}\)，\(k\) 以半音为单位，时间伸缩为 \(T_{s}\)，\(s\) 为伸缩因子。对每个训练对 \((x,y)\) 生成 6 个变体，\(k\) 取自 \({-3,-2,-1,1,2,3}\)，每个变体独立采样 1 个 \(s\) 取自 \({0.9,0.95,1.05,1.1}\)，构造增强音频 \(x^{\prime}\) 为 \(T_{s}(P_{k}(x))\)，目标同步移调为 \(P_{k}(y)\)，变换以 Rubber Band 工具实现。取值范围兼顾频率与速度多样性，又保证增强音频仍接近真实演奏。SheetSage-A2S 目标使用相对音值且无显式拍号，对时间伸缩保持目标不变，Quartets 则同步更新速度元数据，原样本与 6 个变体共为 7 倍训练量。

#### 训练划分与评测执行

两套数据均先训练已有模型再逐步加入 MuQ 与增强以考察各自贡献，音频在已有卷积结构下重采样到 22,050 Hz，在 MuQ 结构下重采样到 24,000 Hz。Quartets 按 70% 训练、15% 验证与 15% 测试划分，SheetSage-A2S 按艺术家分层以 80%、10% 与 10% 划分，并在验证与测试集额外采用 0.45 置信度截断以保证评测真值可靠。优化采用 AdamW，权重衰减为 \(10^{-3}\)，学习率恒定为 \(5\times 10^{-5}\)，批大小为 8，早停耐心为 5 个轮次，最小增量为 \(10^{-3}\)，损失均为交叉熵，SheetSage-A2S 因用户标注偶发错误附加 0.1 的标签平滑以软化目标分布。

评测以符号错误率为核心指标，按预测到目标的最小编缉距离计插入、删除与替换，推理采用贪心解码以保证与已有工作可比。现有复调转写评价工具暂不支持主歌谱格式，因此同时给出旋律与和弦分声部错误率，分声部计算时剔除制表符与换行等结构符号，数值通常高于总体指标。当插入过多时该指标可超过 100%，这属于计数定义下的正常现象，而非算术矛盾。

### 古典与流行双库上的符号错误率与声部拆分

#### 评测协议与公平性前提

评测指标为符号错误率 ， 数值越低越好 ， 全部序列用贪心解码得到 ， 以保证与已有工作可比。Quartets 为合成弦乐录音 ， SheetSage-A2S 为真实商业录音 ， 两者纹理与记谱目标不同 ， 不宜跨库比较绝对值。SheetSage-A2S 构建时以 0.2 为置信度截断 ， 验证与测试进一步收紧到仅保留置信度大于 0.45 的片段 ， 因此评测用的真值相对干净 ， 而训练集仍含较多用户标注噪声。分声部符号错误率单独报告旋律与和弦 ， 且已剔除较易预测的结构符号 ， 解读时须把总体与分声部分开看。

下表为主结果，每行在基线之上逐项叠加一项改进，可纵向追踪容量、预训练特征与增强各自的贡献，表内数值格原文未带百分号，此处按摘要 100 分制统一加百分号表述。

| Variant | SER | SheetSage-A2S Melody SER | SheetSage-A2S Chord SER | Quartets SER |
| --- | --- | --- | --- | --- |
| Baseline [1] | 66.85 | 106.88 | 64.12 | 15.3 |
| +1024-Pre-Norm | 53.70 | 90.56 | 51.80 | 8.48 |
| +MuQ encoder | 25.39 | 46.21 | 26.76 | 7.16 |
| +Augmented data | 20.92 | 38.62 | 22.28 | 4.98 |

基线在 SheetSage-A2S 上的总体符号错误率为 66.85% ， 旋律声部为 106.88% ， 和弦声部为 64.12% ， 在 Quartets 上为 15.3% 。扩容到 1,024 维前归一化解码器后 ， 四项分别降到 53.70% 、 90.56% 、 51.80% 与 8.48% 。加入冻结 MuQ 编码器后分别降到 25.39% 、 46.21% 、 26.76% 与 7.16% ， 其中流行库降幅远大于古典库。再加增强数据后达到 20.92% 、 38.62% 、 22.28% 与 4.98% ， Quartets 相对基线下降约 67.5% 。同一划分下逐项比较可见每步均同时改善总体 、 旋律与和弦 ， 未出现某声部恶化的反常行 ， 但旋律声部始终高于和弦声部 ， 说明单声部歌声的时值与音名拼写仍是主要难点。

#### 定性样例揭示的误差类型

下图给出 Love Live 曲目第 5 至 7 小节的真值与最优模型预测对照，上方为 \*\*kern 符号行，下方为五线谱渲染，浅绿为时值问题，深灰为和弦误分类，是理解数字背后音乐含义的关键。

[![原论文 Figure 6：Measures 5 to 7 from Love Live - Bokutachi wa Hitotsu no Hikari.12 It demonstrates that our best…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/91c78f0c4d68/figure-5.png)

*论文图 5：第 5 至 7 小节真值与预测对照，标注时值问题与和弦误分类位置（原论文 Figure 6）。*

真值首个和弦为 F:min7 ， 预测简化为 F:min ， 丢失七音。末尾真值为 Eb:sus4 ， 预测维持为 Eb:11 ， 两者均含纯四度或高八度纯四度特征音 ， 模型能抓住根音进行但难以区分三和弦之外的细微性质。时值方面真值出现 16a- 与 16r 的十六分组合 ， 预测给出 8a- 与 8r 的八分组合 ， 第二小节把附点半音提前截断并插入休止 ， 总乐句长度基本保持但内部起止发生重排。作者指出同音反复与歌声滑音处的合并或拆分最为常见 ， 此类偏移多在八分音符以内 ， 音乐上属于可容忍的分歧 ， 但会直接推高按符号计分的错误率。

### 编码器容量、预训练特征与切分粒度的增量剥离

消融按三步剥离增量 ， 第一增量仅把解码器前馈从 256 维扩到 1,024 维并改用前归一化 ， 在 Quartets 上从 15.3% 降到 8.48% ， 在 SheetSage-A2S 上从 66.85% 降到 53.70% ， 说明容量与稳定性本身就有明显收益。第二增量把卷积编码器换成冻结 MuQ ， Quartets 从 8.48% 降到 7.16% ， SheetSage-A2S 从 53.70% 降到 25.39% ， 流行库收益更大。作者认为 MuQ 在百万歌曲数据集上预训练更贴近流行风格 ， 但也承认两库可能存在曲目重叠且难以按名称去重核查 ， 而 Quartets 上的同步提升支持所学表示具有跨风格通用性 ， 并非单纯记忆重叠歌曲。第三增量加入增强数据后两库再降到 4.98% 与 20.92% ， 证实音高与速度扰动对真实演唱与合成弦乐均有帮助。

下表比较 3 种切分粒度，均在未增强的 MuQ 结构上测得，可单独看出词表大小与序列长度的权衡，表内数值同样按 100 分制解读。

| Method | Symbol Error Rate | Token count |
| --- | --- | --- |
| Character level | 33.97 | 61 |
| Mid level | 30.44 | 224 |
| Word level | 25.39 | 4763 |

字符级词表为 61 个符号 ， 符号错误率为 33.97% 。中间级词表为 224 个符号 ， 错误率为 30.44% ， 虽然该级别在爵士主音谱光学识别中有双射与小词表优势 ， 但在本任务中并未胜出。词级词表为 4,763 个符号 ， 错误率为 25.39% ， 为三者最低。作者把原因归于 SheetSage-A2S 序列较长 ， 词级切分缩短了自回归步数 ， 减少了长程累积误差。缺失的对照是未报告增强后不同切分的表现 ， 也未报告多次随机种子的方差与置信区间 ， 因此切分结论仅在未增强单次运行条件下成立。

### 用户标注差异、时值与和弦细化的边界与复现前提

#### 标注习惯差异与评测代价

高误差中的一部分来自用户标注本身的不一致，而非纯声学建模失败。和弦侧有人在和声变化时只标一次，有人对同一和声按每次扫弦重复标注，也有人按小节重复，模型无法仅从音频推断标注者的计数习惯。另有一些片段在音频正式结束前提前停止标注，因尾部小段不属于当前段落，模型如实转写尾部反而被计为插入错误，还有人在无歌声处补标少量伴奏，而该行为在训练中并不常见，模型也未学到此类例外。作者明确选择以最小预处理发布核心数据集以保留原貌，这使得上述计数差异被完整保留并直接进入符号错误率计算。

#### 旋律切分粒度与装饰记录差异

旋律侧对节奏粒度的期待并不统一，有人按词切分，有人按音节切分，也有人只在音高变化时才切分，同一演唱可对应多种切分结果。歌唱中常见的滑音与装饰音进一步放大差异，有人同时记录弯音起点与终点，有人只记录核心音高。数据集为保留原貌仅做最小预处理，这些主观选择同时进入训练与评测，符号错误率会把风格差异直接计为错误，这也是流行音乐主歌谱比规整四重奏更难评测的原因之一。此类分歧无法仅靠声学特征消除，因为同一段音频在不同标注规范下均可视为合理，评测时便形成难以避免的系统性代价。

#### 和弦性质与时值误差表现

样例显示模型对和弦根音与整体进行把握较好，短板集中在三和弦之外的和弦性质。模型偶把转位和弦的转位音误作根音，当同一根音下和弦性质细微循环时，又倾向沿用首次预测性质而不跟随后续变化。实例中末尾的 Eb:sus4 未被识别而维持为 Eb:11，两者均以纯四度为特征音，辨别本就细微，首个 F:min7 被简化为 F:min 也属同类取舍。总体上模型能抓住进行轮廓，但在色彩音与转位细节上趋于简化，所选实例取自第五至第七小节，集中呈现了休止边界与复杂和弦两类难点。

时值方面最突出的是音符合并与拆分，把连续同音合并或把单音拆开，在说唱段落同音反复时尤为常见。模型有时误判音符偏移，或提前截断以插入多余休止，或把音符拖长而吞掉短休止，样例第二小节把二分音符提前终止即属此类。尽管单个音符起止出现移位，乐句总长度基本保持，偏差很少超过 8 分音符，内部重排并未破坏整体结构。换言之，错误多为乐句内部的起止重排，而非乐句长度的整体漂移，因此听感上的进行与结构依然连贯。

#### 偏移影响与后续扩展方向

从音乐感知看，歌唱尾音的平滑过渡本就存在人工分歧，此类偏移属于较小瑕疵。除上述细节外，音高、起始位置与整体结构均与原音频吻合较好，模型在核心音高与和弦根音等关键要素上表现稳定。作者计划扩充乐器演奏旋律片段以突破当前仅保留歌声的限制，并统一标注规范、引入更贴合音乐感知的评价指标与开展标注者一致性研究，以区分真正的声学错误与标注风格差异。后续还将通过量化不同标注者之间的风格差异，更准确地衡量此类主观选择对训练与评测的影响，从而为流行音乐主歌谱建立更公平的比较基础。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：基线分支重采样到 22,050 Hz，MuQ 分支重采样到 24,000 Hz，MuQ 每秒输出 25 个向量，基线编码器每秒约 5.38 个向量，嵌入维度 256，前馈维度 1024，解码器层数 8，原文未披露帧长与窗移。
- **训练与评测数据**：Quartets 按 70% 训练、15% 验证、15% 测试划分，SheetSage-A2S 按艺术家分层 80% 训练、10% 验证、10% 测试划分，SheetSage-A2S 共 9,468 个片段、61 小时、6,066 首歌曲、2,891 名艺术家，验证与测试仅保留置信度大于 0.45 的片段。
- **算力与训练耗时**：原文致谢松山湖高性能计算中心支持，未披露 GPU 型号与数量，未披露总训练步数与整批耗时，推理硬件未披露。
- **核心超参数与配置**：优化器 AdamW，权重衰减 1e-3，学习率 5e-5 并保持恒定，批大小 8，交叉熵损失，SheetSage-A2S 附加 0.1 的标签平滑，验证损失最小增量 1e-3 且耐心 5 个轮次早停并保留最优模型。
- **推理速度与部署开销**：推理采用贪心解码逐符号生成，原文未披露实时率、首音时延、吞吐与显存占用，MuQ 编码器在推理时仍需前向计算但参数冻结。
- **开源产物与协议状态**：原文给出仓库链接并说明随文提供数据划分、模型与代码，所给材料未见第三方可用性验证记录，是否可直接下载运行无法确认，预计算音频特征的获取方式以原文仓库说明为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个 61 小时真实商用流行领谱数据集含 9468 片段 6066 首歌 2891 艺人，对比合成古典集定位差异明确。

- 核心优势：同一划分下 Quartets SER 由 15.3 降至 4.98，SheetSage-A2S 由 66.85 降至 20.92 且旋律和弦分项同步下降无反例。

- 核心优势：逐步消融显示冻结 MuQ 使 SheetSage-A2S SER 由 53.70 降至 25.39，数据增强进一步降至 20.92 可逐段归因。

- 主要短板：训练用 0.2 而验证测试用 0.45 置信筛选致分布不一致，且 MSD 预训练重叠因命名不一致未量化归因需谨慎。

- 主要短板：评价仅用贪心解码 SER 与分声部 SER，未比较束搜索且未做统计显著性检验，协议完整性受限。

- 主要短板：论文声明模型代码数据集公开但未发现可验证官方 HTTPS 资源 URL，当前证据不足待核仅计承诺。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
