---
title: "The Debussy Dataset: Evaluating Optical Music Recognition on Modern Staff Notation Manuscripts"
date: 2026-12-14
draft: false
description: "合成谱训练的识别模型在德彪西手稿上零样本近乎失效，符号错误率高于 80%，有限微调降至约 50% 但仍远未可用"
tags: ["基准测试", "数据集", "数据集构建", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "德彪西手稿如何考验光学乐谱识别"
paper_digest_original_title: "The Debussy Dataset: Evaluating Optical Music Recognition on Modern Staff Notation Manuscripts"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-72"
paper_digest_workbench_source_sha256: "4fc6a43def4554e033dbe93fc866a96aa6e97547820fe5d90a229f98dcb32c02"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_72.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1TwO9-41OAibqrXDbezIROieVkzUn4MnV&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "合成谱训练的识别模型在德彪西手稿上零样本近乎失效，符号错误率高于 80%，有限微调降至约 50% 但仍远未可用"
paper_digest_reader_sections: [{"heading":"合成谱训练模型在德彪西手稿上为何近乎完全失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"101 个整页与 561 个系统级样本的语料总览与评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MusicXML 编码与手稿特殊记号与图像归一化分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"编码器冻结与双词表微调的训练与验证边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"零样本错误率近 90% 与合成基准个位数误差的落差","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"LMX 与复合词表微调的折间波动与行级超百分之百","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单作曲家钢琴语料的适用边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Inria, ALMAnaCH, Paris, France"],"name":"Hugo Scheithauer"},{"affiliations":["Inria, ALMAnaCH, Paris, France"],"name":"Thibault Clérice"},{"affiliations":["EPITA Research Laboratory, Image Processing and Pattern Recognition, Paris, France"],"name":"Gonzalo Romero-García"}]
paper_digest_abstract_sha256: "eb3b3a37acf405b852a11be46ce6526400bd6538bd1e8f4c6e27582d38ea9d44"
paper_digest_sidecars: {"citation.bib":{"sha256":"f108636d77ef8d903c44226a2a04726abe82957885a2d4d5ec89f4d30a6435c8","url":"/audio-research-portal/client/papers/2026-12-14/conference-24e78db30f3220d939429d5a/citation.bib"},"citation.json":{"sha256":"ce5e28eb2393efc6530978bfa559f051d0b18a354d5070ce7d00ba18fa54a701","url":"/audio-research-portal/client/papers/2026-12-14/conference-24e78db30f3220d939429d5a/citation.json"},"citation.ris":{"sha256":"7da509b4a4049d7116449391ee567077c614b4c4961cb333c41d918aa67a38af","url":"/audio-research-portal/client/papers/2026-12-14/conference-24e78db30f3220d939429d5a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ee0a5483698c0b1f95380cd24a64a9effafb0c91c87a1c628edb18b9320bf1b7","url":"/audio-research-portal/client/papers/2026-12-14/conference-24e78db30f3220d939429d5a/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-72"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_72.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1TwO9-41OAibqrXDbezIROieVkzUn4MnV&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bf2dcd241ea31a81cac32b24d886b5c38845f380db48b60a17e9d0c3a8f859c2"
paper_digest_api_reader_plan_sha256: "79e8650f8028597b299828eabe4e7b25f65cf2f6a72d248e9ac8a5f96a6679ca"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6f3975241c0244bcfd120853e8fad4bf9befcd513d2886a6f99c690e048ff34c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3c8f737142c72035d2bd30f0e5f54803c759b2c7c4ef0da267e0d688c0618ff3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "da760e65f6b08634b267bbf46df4f8568e0d8b314bd241c976799b2c3a34d67f"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2f91db8cd0513c42af35b4315f26f7a652ea50a4d828dfa4aa95883f706551e3"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 德彪西手稿如何考验光学乐谱识别

> 英文题目：*The Debussy Dataset: Evaluating Optical Music Recognition on Modern Staff Notation Manuscripts*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-72`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_72.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1TwO9-41OAibqrXDbezIROieVkzUn4MnV&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Hugo Scheithauer：Inria, ALMAnaCH, Paris, France
- Thibault Clérice：Inria, ALMAnaCH, Paris, France
- Gonzalo Romero-García：EPITA Research Laboratory, Image Processing and Pattern Recognition, Paris, France

## 📌 核心摘要

**问题与瓶颈：** 光学乐谱识别指把乐谱图像转为机器可读符号表示，输入为乐谱页或谱表系统图像，输出为 \*\*kern 或 MusicXML 符号序列。当前端到端模型在合成谱为主的标准基准上字符错误率（Character Error Rate, CER ↓）与符号错误率（Symbol Error Rate, SER ↓）仅个位数，但法国国家图书馆藏 Debussy 手稿带来不同失效来源。手写笔迹多变、擦除与涂改、非正统反复记号与特殊颤音，以及与音符交织的作曲家与编辑批注，均超出合成训练分布与常规词表覆盖。模型原则上可编码常规音高节奏与谱表结构，但未见过手写历史来源，也未为手稿特有现象设计表示，零样本下结构与词表双重错位导致近乎完全失效。

**核心思路与方法架构：** 本文不提新识别架构，而是以新数据集与评测流程更换评测域与归一化比较空间，核心直觉是用同一管线对齐词表以暴露真实域差距。输入为 37 份文件中抽取的 101 个整页与 561 个系统裁剪，经单名受过音乐学训练的标注员以 MuseScore Studio 4 转写为含换系标记的 MusicXML，复钢琴与钢琴-人声版式按钢琴声部分拆为独立系统样本。识别沿卷积或 Transformer 编码器-解码器直接生成线性化 MusicXML（Linearized MusicXML, LMX）或 \*\*kern 符号序列，\*\*kern 预测经 music21 转为 MusicXML 后两侧统一线性化为 LMX 计编辑距离并还原为树计归一化树编辑距离，计算前剔除目标词表外标记并按语料级累加编辑距离与参考长度以避免短样本主导。作为诊断型工作，本文无新架构预训练开销，工程代价集中于 5 折文档级微调：Adam 学习率为 5×10−5 并设 100 步线性预热，前 50 轮冻结编码器以防小数据灾难性遗忘，每折留 15% 训练文档作验证，LMX 增 30 个词至 166 个而 \*\*kern 增 2,298 个词至 22,876 个，识别均为离线系统级或整页级。

**关键实验与核心代价：** 在同一 Debussy 系统级与 SER 下，OLiMPiC 训练的 Zeus 的 SER 为 81.93%，低于 GrandStaff 训练的系统级 Sheet Music Transformer 的 96.20%，方向为越低越好。在同一 Debussy 系统级与 SER 下，相机增强版 e2e CNNT 的 SER 为 92.45%，低于非相机版的 93.56%，显示图像级增强带来小幅稳健性收益，而整页级 Sheet Music Transformer 的 SER 达 99.80%，差于其系统级对照的 96.20%，说明整页布局与长序列解码进一步放大域外失效。经 5 折文档级划分在 561 个域内样本上微调后，LMX 轨道平均 SER 为 50.85%，低于 \*\*kern 轨道的 63.55%，LMX 平均 CER 为 41.50%，低于 \*\*kern 的 54.21%。代价并未消除：同模型在 GrandStaff LMX 验证集上 SER 为 0.90%，划分不同于 Debussy，仅说明残留差距仍大，且 \*\*kern 轨道平均行错误率（Line Error Rate, LER ↓）为 103.65%，超过 100% 源于错乱预测行数多于参考，加之 LMX 线性化丢弃 3,705 个元素占全部词 1.70% 并波及 90% 样本，紧凑词表仍需以信息损失换公平比较。

**适用边界与深读导览：** 结论成立前提为 1887 年至 1915 年间单一作曲家钢琴类手稿扫描件，且评测与微调均剔除拍反复、非正统反复与变体颤音等手稿特有标注并排除人声谱表，整页实验另排除 6 份钢琴-人声文件而仅用 31 份文件中的 81 页。未覆盖多作曲家、管弦乐总谱与其他保存状态下的泛化与部署表现，也未验证无监督域适应的免标注路径。下文深读可紧扣词表过滤的公平性让步与 LMX 紧凑词表相对 \*\*kern 复合词表稀疏性的权衡，核查小样本微调为何只能部分弥合结构误差。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 合成谱训练模型在德彪西手稿上为何近乎完全失效

光学乐谱识别的目标是将乐谱图像转为机器可读的符号序列，输入为系统级或整页扫描图像，输出为 \*\*kern 或 MusicXML 经线性化得到的词元序列。当前主流端到端编码器解码器结构直接由图像预测符号，省去谱表检测与符号切分等中间阶段，在合成印刷谱上符号错误率仅为个位数。然而，图书馆藏历史手稿带有书写可变性与墨迹退化等现象，超出合成训练分布，构成表达与数据双重瓶颈。

为建立直观印象，先看本次收到的手稿示例。该示例取自 1904 年《欢乐岛》亲笔手稿中的一个大谱表系统，包含上下两组谱表与力度记号。请重点观察符头与符尾的粗细变化，第二小节附近的重笔涂改，中部手写速度术语与连音线的交叠，以及右侧边缘的红色馆藏印章。这些细节正是合成谱缺失的手写特有现象。

[![原论文 Figure 1：A grand staff system from L’Isle joyeuse, Claude Debussy, 1904, autograph manuscript, BnF. 2](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e24443950949/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e24443950949/figure-1.png)

*论文图 1：《欢乐岛》手稿大谱表示例，呈现密集手写和弦与涂改交织（原论文 Figure 1）。*

该单面板图像为横向长条手稿裁切，米黄底色上墨色深浅不一。上方谱表以高音谱号起首，下方以低音谱号起首，左侧标有力度记号，音符波束粗重且倾斜不一。第二小节可见明显的斜线涂改与重写，中部手写术语下划线与符杠粘连。右侧红色圆形印章压在谱线之上，属于与演奏内容无关的版面干扰。这类擦除与批注交织直接破坏符号切分假设，也超出常规词表表达范围。

由此形成两个瓶颈。其一是表达瓶颈，标准符号表示难以编码节拍重复符号与非正统反复记号等手稿现象，不同数据集转录词表互不兼容，跨库复用困难。其二是数据瓶颈，地面真值需专家逐音转录，耗时远高于合成渲染，而公开手写历史语料稀缺且分散。本文聚焦的德彪西语料虽仍以常规音高与节奏为主，但仅常规内容已让现有模型失效，故评测先排除手稿特殊记号，仍能暴露领域差距。

### 101 个整页与 561 个系统级样本的语料总览与评测流程

#### 文档构成与版式词表

语料取自法国国家图书馆公开的德彪西亲笔手稿，覆盖 1887 年至 1915 年间的 37 个文档，每个文档取开头与中间与结尾至多 3 页，共得到 101 个整页样本。整页版本将每页图像与单个 MusicXML 文件配对并用换系标记保留版式，共含 492 个系统。系统级版本将双钢琴页拆为两个钢琴系统并剔除人声谱表，得到 561 个系统裁切。下表概括文档构成与版式规模。

| Corpus Docs. (pi./voice+pi./dbl. pi./mixed) | 37 (25/6/5/1) |
| --- | --- |
| Full-page version (101 pages, 492 systems) |  |
| Measures | 2,604 |
| Grand staff (2-staves) | 283 |
| 3-staves (extra st./voice+pi.) | 128 (44/84) |
| 4-staves (dbl. pi./extra st.) | 81 (73/8) |
| System-level version (561 systems) |  |
| Measures | 3,039 |
| Grand staff (2-staves) | 494 |
| 3-staves (extra st.) | 55 |
| 4-staves (extra st.) | 12 |

下表显示 37 个文档按编制分为 25 个钢琴独奏与 6 个人声加钢琴与 5 个双钢琴与 1 个混合版式。整页 101 页共含 2,604 个小节，其中双谱表大谱表占 283 个，三谱表占 128 个，四谱表占 81 个。系统级 561 个系统共含 3,039 个小节，其中 494 个为标准双谱表，另有 55 个三谱表与 12 个四谱表。三谱表与四谱表中进一步区分加线谱表与人声加钢琴与双钢琴构成，反映版式多样性。

#### 时间跨度与取样策略

为说明时间覆盖，再看本次收到的年份分布图。该单面板横轴为年份 1886 年至 1916 年，纵轴为文档，紫色圆点表示有日期文档，日期区间取中点，17 个无日期文档未绘制。请注意横轴刻度自左向右增大，背景浅紫色带仅为密度示意。下文将该分布与单作曲家局限联系起来。

[![原论文 Figure 2：Temporal distribution of the selected documents by composition date.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e24443950949/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e24443950949/figure-2.png)

*论文图 2：有日期文献按作曲年份分布，圆点堆叠显示中期较集中（原论文 Figure 2）。*

该面板显示圆点在 1903 年至 1905 年附近纵向堆叠最密，左右两端稀疏，最左端可追溯至 1887 年前后，最右端延续至 1915 年前后。这种集中反映所选文献以中期创作为主，兼顾早期与晚期，但仍局限于单一作曲家 28 年跨度。由于 17 个无日期文档未参与绘制，实际跨度可能更宽。仅从展示圆点看，中期密度高于两端，这对评估跨时期泛化构成边界。

### MusicXML 编码与手稿特殊记号与图像归一化分工

#### 版本划分与版式构成

数据集提供两种互补版本但共享同一套地面真值。整页版本保留原始版面，每页对应一个 MusicXML 文件并以换系标记记录分系位置，共 101 页与 492 个谱系与 2,604 个小节。系统级版本提供独立系统裁切，每个文件仅含一个钢琴大谱表系统，双钢琴页每页贡献两个系统，人声谱表一律剔除，因此系统计数增至 561 个与 3,039 个小节。全部转录由一位受过音乐学训练的标注者经打谱软件界面完成，结构必需但视觉缺失的元素以不打印属性标记，既保节奏完整又不美化视觉所见。

版式构成覆盖钢琴独奏与人声加钢琴与双钢琴与混合四类，37 个文档按 25 个与 6 个与 5 个与 1 个分布。整页中双谱表占 283 个，三谱表占 128 个，其中加谱表占 44 个，人声加钢琴占 84 个，四谱表占 81 个，其中双钢琴占 73 个，加谱表占 8 个。系统级中双谱表占 494 个，三谱表占 55 个，四谱表占 12 个，均为加谱表情形。词汇统计共 264 类，音高占 172 类，符干时值与休止时值各占 8 类与 10 类，调号占 15 类，拍号占 16 类。实例计数上，系统级含 33,054 个有音高音符与 4,854 个休止符，整页含 34,025 个有音高音符与 5,029 个休止符。

#### 特殊记号与图像可比处理

手稿特殊现象采用颜色区分的通用符号替代。节拍重复符号与非正统反复记号与特定颤音类型超出打谱界面范围，均以通用符号加特定颜色编码，例如变音颤音记为带色无变音颤音。擦除与划掉小节与页边批注等在 MusicXML 中无原生元素，一律记为绿色休止符以区别于演奏内容。德彪西特有的文字性力度说明不予标注，归入自动文本识别范畴。评测与微调时进一步剔除节拍重复与非正统反复与变音颤音，只考常规音乐内容，隐形元素以不打印属性保留节奏结构。手稿标注中擦除共 338 处，系统级平均每系统 0.60 处，含擦除样本占 6.2%，全量特殊标注系统级平均每系统 2.83 处。

图像与词表处理共同决定可比范围。输入图像先经自适应阈值二值化以补偿光照不均与纸色变化与墨色浓度差异，唯有在相机失真变体上训练的检查点因训练于灰度图而直接评估原始图像。模型原生输出为 \*\*kern 或线性化 MusicXML 词元，前者经转换工具转回 MusicXML，再与真值一同线性化为 LMX 词元序列以计算编辑距离，最后还原为树以计算树编辑距离。Zeus 所用线性化词表共 224 类，其中 158 类出现在德彪西语料中，该步骤丢弃 3,705 个元素，占全部词元的 1.70%，波及 90% 的样本，词汇表外词元在计算前从两侧同步删除，过于残缺无法转换的输出直接记为 100%。

### 编码器冻结与双词表微调的训练与验证边界

#### 零样本对照与版式取舍

零样本评测检验训练分布外的泛化，五类结构均未在目标域做任何适应。3 种卷积编码器解码器结构与系统级乐谱 Transformer 均训练于合成大谱表语料，整页乐谱 Transformer 训练于同一语料的整页版本，Zeus 模型分别训练于合成大谱表及其相机失真变体与合成印刷谱语料。上述端到端范式将谱面图像直接映射为词元序列，省去显式谱表检测与符号切分与语义重建，系统级一次处理一个谱表系统，整页则需同时处理版式与更长输出序列。所有训练集覆盖常规西方记谱但无手写来源与历史退化。系统级沿用全部 561 个样本，整页因声乐谱表超出训练版式而剔除 6 个人声加钢琴文档，仅剩 81 页分布于 31 个文档。手稿特殊记号在评测中一律剔除，只考常规音高与节奏与谱表结构。

两侧先统一为同一符号空间再比较。真值与预测均经同一线性化流程转为 LMX 词元，\*\*kern 输出先经转换工具转回 MusicXML，再线性化为词元序列做编辑距离比较，并可反线性化回树结构做树编辑距离比较。输入图像先经自适应阈值二值化以补偿光照不均与纸面变色与墨迹浓度变化，唯有在相机失真变体上训练的检查点因训练于灰度图而直接评估原始图像。词汇表外词元从两侧同步删除，以衡量模型在其可表达范围内的转录能力，该过滤丢弃 3,705 个元素，占全部词元的 1.70%，波及 90% 的样本。过于残缺无法转换的输出直接记为 100%，长序列在语料库级求和中权重更大。树编辑距离区分完整树与裁剪至线性化可表达子集两种口径，分别捕捉错位声部与缺失小节与嵌套错误等结构偏差。

#### 微调路线与语料库级口径

微调设两条词表路线以隔离起点与切分的影响。一条从合成大谱表线性化语料从零训练的乐谱 Transformer 出发，词表为 LMX，微调时新增 30 个词元以覆盖德彪西类别，总量达 166 个。第二条沿用公开预训练的 \*\*kern 乐谱 Transformer，保留原有词嵌入并随机初始化新增词元，总量达 22,876 个，其中新增 2,298 个。两条路线超参完全相同，均采用五折交叉验证并按文档划分以防泄漏，每折留 15% 的训练文档作验证集。两条路线仅在起点与词表处不同，其余优化设置保持一致，便于比较切分粒度与预训练起点的作用。

训练目标是将图像映射为词元序列，原文未披露损失函数形式与梯度细节，此处不推测具体形式。优化器为 Adam，学习率为 \(5 \times 10^{-5}\)，含 100 步线性热身，前 50 个周期冻结编码器以防小数据灾难性遗忘，该起点在合成验证集上符号错误率为 0.90%。推理侧原文未披露自回归步进与缓存策略与采样步数与延迟或显存开销，故不与他类生成模型的反向采样类比，也无检索与融合模块可分。本评测为语料库级，先将各样本编辑距离与真值长度分别求和再相除，不同于先算每样本错误率再平均，解读折间均值与标准差时应考虑这一分母差异。零样本阶段行错误率恒为 100% 故略去该列，微调阶段行错误率可能超过 100%，因行级比较下结构错乱预测的行数多于参考行数，编辑距离可超过分母长度。

### 零样本错误率近 90% 与合成基准个位数误差的落差

#### 合成基准上的个位数误差

评测协议先讲公平性。符号错误率与字符错误率与行错误率共享同一形式，分子为预测序列 \(\hat{S}\) 与真值序列 \(S^{*}\) 间的莱文斯坦距离，分母为真值长度 \(|S^{*}|\)，相除再乘以 100，区别仅在于比较粒度为词元与字符或整行系统。变量类型上，分子分母分别为整数编辑操作数与整数长度，结果为百分比，直接驱动跨模型排序。所有分数均为语料库级，先累加各样本距离与长度再相除，长序列权重更大。归一化树编辑距离另从树结构捕捉声部错位与小节缺失。下表给出训练分布内的参照表现，全为客观符号指标，未做人工听测。

| Model | Lv. | Test Set | CER | SER | LER | TEDnl | TEDnf |
| --- | --- | --- | --- | --- | --- | --- | --- |
| e2e CNNT | Sys | GrandStaff | 2.74 | 4.30 | 12.3 | – | – |
|  | Sys | Cam. GrandStaff | 4.37 | 6.27 | 16.9 | – | – |
| e2e CRNN | Sys | GrandStaff | 3.52 | 5.10 | 14.3 | – | – |
|  | Sys | Cam. GrandStaff | 8.08 | 11.3 | 29.2 | – | – |
| e2e FCN | Sys | GrandStaff | 3.51 | 5.28 | 16.3 | – | – |
|  | Sys | Cam. GrandStaff | 4.78 | 7.71 | 25.3 | – | – |
| SMT | Sys | GrandStaff | 3.9∗ | 5.1∗ | 13.1∗ | – | – |
|  | Full | GrandStaff | 5.6∗ | 6.9∗ | 12.9∗ | – | – |
| Zeus | Sys | GrandStaff LMX | – | 1.78∗ | – | 1.56∗ | 1.69∗ |
|  | Sys | Cam. GrandStaff LMX | – | 1.99∗ | – | 1.73∗ | 1.77∗ |
|  | Sys | OLiMPiC | – | 12.0∗ | – | 10.6∗ | 14.4∗ |

下表显示合成基准上误差均为个位数至二十余。卷积循环模型在合成大谱表上字符错误率为 3.52%，符号错误率为 5.10%，行错误率为 14.3%，相机失真变体上分别升至 8.08% 与 11.3% 与 29.2%。乐谱 Transformer 在系统级符号错误率为 5.1%，整页为 6.9%。Zeus 模型在线性化语料上符号错误率低至 1.78%，相机变体为 1.99%，而在合成印刷谱上为 12.0%。星号标记数值为原文引用，其余为复现权重中更优者，横线表示原文未报告，方向均为越低越好。

#### 手稿上的零样本崩溃

转向德彪西手稿的零样本结果，比较空间已做归一化。真值与预测均经同一线性化流程，词汇表外词元从两侧同步删除，3,705 个元素因超出表达范围被丢弃，占全部词元的 1.70% 并波及 90% 的样本。过于残缺无法转换的输出直接记为 100%，行错误率因恒为 100% 而不再列表。下表保留字符错误率与符号错误率与两种树编辑距离，方向仍为越低越好，数值均为百分比。

| Model | Lv. | Training Set | CER | SER | TEDnl | TEDnf |
| --- | --- | --- | --- | --- | --- | --- |
| e2e CNNT | Sys | GrandStaff | 89.01 | 93.56 | 93.19 | 93.49 |
|  | Sys | Cam. GrandStaff | 88.02 | 92.45 | 89.88 | 90.31 |
| e2e CRNN | Sys | GrandStaff | 95.12 | 97.12 | 93.24 | 93.52 |
|  | Sys | Cam. GrandStaff | 90.80 | 95.08 | 94.68 | 94.90 |
| e2e FCN | Sys | GrandStaff | 97.97 | 98.72 | 98.61 | 98.67 |
|  | Sys | Cam. GrandStaff | 92.71 | 95.10 | 92.90 | 93.20 |
| SMT | Sys | GrandStaff | 92.83 | 96.20 | 96.70 | 96.55 |
|  | Full | GrandStaff | 99.69 | 99.80 | 99.86 | 99.87 |
| Zeus | Sys | GrandStaff LMX | 87.69 | 98.98 | 95.80 | 95.51 |
|  | Sys | Cam. GrandStaff LMX | 76.74 | 90.42 | 86.52 | 86.45 |
|  | Sys | OLiMPiC | 69.84 | 81.93 | 83.22 | 83.73 |

下表显示所有模型符号错误率均高于 80%，近乎完全失效。表现最好的是在合成印刷谱上训练的 Zeus 模型，字符错误率为 69.84%，符号错误率为 81.93%，两种树编辑距离为 83.22% 与 83.73%，在本展示行列中均为最低。相机失真变体在多数指标上略优于对应非相机版本，例如 CNNT 模型的符号错误率由 93.56% 降至 92.45%。但 CRNN 模型的树距离由 93.24% 升至 94.68%，存在反复。系统级乐谱 Transformer 符号错误率为 96.20%，整页版本恶化至 99.80%，说明整页解码的版式与长序列挑战加剧域外退化。树指标确认预测树与真值树结构距离极大。

### LMX 与复合词表微调的折间波动与行级超百分之百

微调采用按文档划分的五折交叉验证以防同一手稿风格泄漏，每折留 15% 训练文档作验证。两条路线仅起点与词表不同，超参完全相同，评价仍为语料库级百分比。行错误率以行为粒度，当预测结构错乱导致行数多于真值时，编辑距离可超过真值行数，因而可能大于 100%，这与符号错误率通常低于 100% 的直觉不同。下表按折给出两词表的三项指标及均值与标准差。

| Fold | LMX SER | LMX CER | LMX LER | \*\*kern SER | \*\*kern CER | \*\*kern LER |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.99 | 41.67 | 77.94 | 52.91 | 48.65 | 90.02 |
| 2 | 51.67 | 41.59 | 86.18 | 53.79 | 50.06 | 92.31 |
| 3 | 49.43 | 41.13 | 86.84 | 63.75 | 57.05 | 103.00 |
| 4 | 57.67 | 45.72 | 95.25 | 78.07 | 63.85 | 122.66 |
| 5 | 45.50 | 37.38 | 86.17 | 69.22 | 51.44 | 110.24 |
| Mean | 50.85 | 41.50 | 86.48 | 63.55 | 54.21 | 103.65 |
| ±Std | ±3.96 | ±2.64 | ±5.48 | ±9.50 | ±5.60 | ±11.99 |

下表显示 LMX 路线均值符号错误率为 50.85%，标准差为 ±3.96%，字符错误率为 41.50%，行错误率为 86.48%。复合词表路线均值符号错误率为 63.55%，标准差为 ±9.50%，约为前者 2 倍，稳定性明显更差。逐折看，LMX 在五折中均低于复合词表，第四折最难，分别为 57.67% 与 78.07%，第五折 LMX 最好为 45.50% 而复合词表为 69.22%。复合词表行错误率在后三折达 103.00% 与 122.66% 与 110.24%，均值 103.65%，印证行数膨胀的解释。

该对比隔离的是词表切分因素。LMX 词表小而稠密，总量仅 166 个，复合词表总量达 22,876 个，稀疏导致小数据下跨折波动大。缺失的对照包括数据量曲线与相机增强消融与分解式编码的直接比较，原文仅推测分解式编码可能改善稀疏性而未验证。残余误差仍远高于合成基准个位数，说明有限手写数据只能部分弥合差距，纸面退化与书写变异等挑战未被解决。

### 单作曲家钢琴语料的适用边界与复现前提

#### 覆盖边界与评测取舍

适用边界首先来自单一作曲家与钢琴中心。37 个文档中 25 个为钢琴独奏，6 个人声加钢琴，5 个双钢琴与 1 个混合，管弦乐与多谱表体裁未覆盖。时间上集中于 1887 年至 1915 年且 17 个无日期文档未参与分布绘制，分布绘制对日期区间取中点，保存状态较好，墨迹严重破损与透印样本代表性不足。人声谱表与手稿特殊记号在评测中被剔除，特有文字说明归入文本识别，因此结论仅针对常规音高与节奏与谱表结构，不可外推至完整手稿转录。整页评测剔除 6 个人声加钢琴文档，仅剩 81 页分布于 31 个文档，系统级沿用全部 561 个样本。

标注取舍进一步限定结论外延。手稿中的拍号重复符号与非常规反复记号与特殊颤音在编辑界面之外，以通用符号加颜色区分记录，涂抹与划除小节与页边注记以绿色休止符编码，仅常规力度记号纳入转录，作曲家特有文字指示留待文本识别处理。结构必需但视觉缺失的要素以不打印属性保留节奏框架而不改写所见内容。上述现象在评测与微调中均被排除，已有高误差来自常规记谱本身，故残余差距不可归因于单类装饰符号。

未验证的部署条件较多。原文未披露图像分辨率与张量形状与推理延迟与实时率与显存占用，也未做人工听测或可读性主观评价，树编辑距离虽捕捉结构误差但无感知验证。监督微调依赖标注目标域数据，无监督域适应仅在展望中提及。工程选型上，若追求跨书写风格泛化，需更大更多样的多作曲家与多时期语料，原文引证指出训练来源多样性比单纯规模更重要，手写目标下尤为明显。有限微调后的残余误差仍远高于合成基准，表明单靠小量域内数据不能完全弥合手写变异，评价指标为语料库级错误率，长序列权重更大，折间比较须注意分母差异。

#### 复现前提与资源说明

复现前提按三件事区分。训练与评测数据方面，原文描述合成大谱表与合成印刷谱与本语料 561 个系统级及 101 个整页样本的划分，文档级分折与 15% 验证留存可照做。计算硬件方面，原文未披露型号与数量。关键超参方面，优化器与学习率与 100 步热身与前 50 个周期冻结编码器均有记载。推理开销方面，原文未披露。词汇表外过滤与无法转换记为 100% 的规则复现时须保持一致，否则跨模型排序不可比。作者资源方面，原文给出数据集与复现代码的网络地址，但实际可下载与直接运行须以实际访问为准，不做已公开断言。所给材料未见附录，附录要点无从核实，缺失处均按原文未披露处理。

后续方向在原文展望中已有分工。扩大语料多样性以检验跨书写风格泛化，补足管弦乐与多谱表体裁以拓宽类型覆盖，探索无监督域适应以减少对标注目标域的依赖，界定面向手稿来源的共享转录任务以统一当前分散的编码惯例。上述方向均未在本轮实验中验证，此处仅转述原文提出的问题意识，不预断任一技术路线必然有效。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：本任务输入为乐谱扫描图像，输出为符号词元序列，原文未披露采样率与帧率等音频信号规格，无音频帧处理
- **训练与评测数据**：训练用合成大谱表及其相机失真变体与合成印刷谱，评测用德彪西 37 个文档中 561 个系统级样本与 101 个整页样本，整页评测剔除 6 个人声加钢琴文档后剩 81 页分布于 31 个文档，五折按文档划分并留 15% 训练文档作验证
- **算力与训练耗时**：原文未披露训练与推理所用处理器型号与数量及训练步数与耗时，仅记载优化器与冻结策略
- **核心超参数与配置**：优化器为 Adam，学习率为 5 乘 10 负 5 次方含 100 步线性热身，前 50 个周期冻结编码器，LMX 新增 30 个词元总量达 166 个，复合词表新增 2,298 个总量达 22,876 个，合成验证符号错误率为 0.90%
- **推理速度与部署开销**：原文未披露实时率与延迟与吞吐与显存，残缺输出直接记为 100%，行错误率恒为 100% 时不再列表
- **开源产物与协议状态**：原文给出数据集与复现代码的网络地址，实际可下载与可运行状态需以实际访问为准
- **附录与补充材料要点**：所给材料未见附录，仅见正文与参考文献，未见补充实验细节

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一 Debussy 系统级管线下 OLiMPiC 训练 Zeus 以 SER81.93% 为 8 行最低且相机增强对照方向一致，暴露合成到手稿的域失效差距。

- 核心优势：5 折文档级微调 LMX 平均 SER50.85% 逐折均低于 kern 轨道 63.55% 并报告均值与标准差，比较口径统一且保留负结果。

- 核心优势：提供 101 页与 561 系统共享 MusicXML 双版本及 264 类词表与 1599 例手稿现象量化统计，版式与提取规则交代完整。

- 主要短板：全部转录由单名具音乐学训练标注员完成且无一致性校验，标注质量控制存在单点风险。

- 主要短板：评测与微调均剔除拍反复等手稿特有符号并同步剔除 1.70% 词元波及 90% 样本，整页 81 页与系统 561 样本口径不可比且残留 SER 仍超 50%。

- 主要短板：模型层数批量轮数损失权重训练设备耗时与推理束宽温度及二值化阈值等多项关键复现配置均未披露。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
