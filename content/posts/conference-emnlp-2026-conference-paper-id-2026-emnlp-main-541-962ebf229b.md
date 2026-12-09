---
title: "OmniRetriever: Any-to-Any Audio-Video-Text Retrieval via Fusion-as-Teacher Distillation"
date: 2026-12-09
draft: false
description: "针对统一音频视频文本编码器只用成对对比而闲置联合前向的问题，论文以融合即教师蒸馏加元组对比补上联合监督，在 6 项标准零样本评测与 3,782 个三元组的 12 方向自建池上取得 34.84 的平均 R@1，代价是每步多做联合前向与增强视图编码并依赖短片段采样与后验压缩评估。"
tags: ["基准测试", "对比学习", "知识蒸馏", "统一多模态检索"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "把闲置的联合嵌入变成教师信号的任意方向音频视频文本检索"
paper_digest_original_title: "OmniRetriever: Any-to-Any Audio-Video-Text Retrieval via Fusion-as-Teacher Distillation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.541"
paper_digest_workbench_source_sha256: "d0f5564989e226075a94520fac72a37597bc6107863c69fd850e17794274784e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.541/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.541.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "统一多模态检索"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对统一音频视频文本编码器只用成对对比而闲置联合前向的问题，论文以融合即教师蒸馏加元组对比补上联合监督，在 6 项标准零样本评测与 3,782 个三元组的 12 方向自建池上取得 34.84 的平均 R@1，代价是每步多做联合前向与增强视图编码并依赖短片段采样与后验压缩评估。"
paper_digest_reader_sections: [{"heading":"音频锚定掉队与联合向量闲置构成的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把联合前向从副产品变为监督源的三损失组合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享参数四路编码与单槽位破坏的难负例设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标准基准与 12 方向自建池的零样本证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"阶梯消融与跨主干复现锁定增益来源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Memories.ai Research"],"name":"Yunze Liu"},{"affiliations":["Memories.ai Research"],"name":"Chi-Hao Wu"},{"affiliations":["Memories.ai Research"],"name":"Enmin Zhou"},{"affiliations":["Memories.ai Research"],"name":"Junxiao Shen"}]
paper_digest_abstract_sha256: "d5086427d1f0f6f81ee9a4e9ab7f1762eef547a03d4a5123c5e24b196b18c206"
paper_digest_sidecars: {"citation.bib":{"sha256":"e0aff1c93d18028da58d444af6f18232cc00642467db0d9f8e8a2fddf1e37d1d","url":"/audio-research-portal/client/papers/2026-12-09/conference-962ebf229b9b16ee2790ab70/citation.bib"},"citation.json":{"sha256":"91133a85f77253c3d86883e06edc1b2a14685c7bc16b3189a235ef87dbf08216","url":"/audio-research-portal/client/papers/2026-12-09/conference-962ebf229b9b16ee2790ab70/citation.json"},"citation.ris":{"sha256":"b91c000c4c38b2ee17e9fbddd0e8d1fdae5ddd1df8612e40aa00a7e7a5d12afd","url":"/audio-research-portal/client/papers/2026-12-09/conference-962ebf229b9b16ee2790ab70/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"83e8d5ce3528223422f1a61d5c62b2bb6fadbe2690e8eb1113111582e4341233","url":"/audio-research-portal/client/papers/2026-12-09/conference-962ebf229b9b16ee2790ab70/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.541"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.541"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.541"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.541/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.541.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "22260d7921efa714a245170f305dedfafba20c051b31604c5c8f3b1ff00f38e0"
paper_digest_api_reader_plan_sha256: "11a1f8fb0c2c2ac738329442c2fc50d5b3b7429a9169bf8a7e66d773fc168d82"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a6b49c95bc63f4ed98e56d854b6394aae585990d26f2a2d16664f26e9a46a5b6"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "733704f38fcc223784ff219cd6bb476c7bb9e2ba4f7e09611f96cf333f16bc05"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dff0620cb4e67e062a37b830fa350294f248bbe6e19eb5942080fbafad8dfe59"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d7585ed8a8127ec86cb72b49114a3669f93f8c8f8a2d31f1851e2e126854ee17"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "4071b7410d9187e2e4028b8c0a5476bc2a8f8c712e9aaf972df48276524c0d29"
paper_digest_publication_view_derivation_sha256: "549073d2c25a344139e1e681dd80e0daa5b195bb263fc220cfe9ea61669d8208"
paper_digest_publication_view_article_sha256: "74855b0f6c5c557cd8b1c7b928c955415a51f90efdee6671283c539e2d8b8b5d"
---

# 📄 把闲置的联合嵌入变成教师信号的任意方向音频视频文本检索

> 英文题目：*OmniRetriever: Any-to-Any Audio-Video-Text Retrieval via Fusion-as-Teacher Distillation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.541`
> DOI：`10.18653/v1/2026.emnlp-main.541`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.541.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 8.4/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yunze Liu：Memories.ai Research
- Chi-Hao Wu：Memories.ai Research
- Enmin Zhou：Memories.ai Research
- Junxiao Shen：Memories.ai Research

## 📌 核心摘要

**问题与瓶颈：** 任务是任意到任意的音频视频文本检索，输入为文本 caption、视频帧与音频波形三元组，输出是在同一共享嵌入空间中的跨模态最近邻排序，需服务 6 个单模态方向与 6 个双模态组合方向共 12 个检索方向。现有统一编码器虽能一次前向算出联合嵌入 zTVA，但训练只用三组成对对比损失监督单模态分支，联合向量从未进入损失。结果是音频轴长期偏弱，论文引用的 Clotho 音频到文本方向上开放全模态系统仅为 3.5 R@1，而音频文本专家可达 25 至 26，差距无法仅靠增加成对对齐弥合。

**核心思路与方法架构：** 与最近基线相比的实质增量是保留成对对齐 LA，再把同一主干算出的联合向量同时当作教师与直接优化对象。以单条三元组为例，文本、8 帧视频与 8 秒 16 kHz 单声道音频分别经共享编码器得到 3584 维的单模态向量 zT、zV、zA，联合前向得到 zTVA；融合教师蒸馏 LD 把停止梯度后的 zTVA 当作锚点，用对称 InfoNCE 把三个单模态向量拉向它；元组对比精炼 LT 则对比原始联合视图与增强联合视图，并以每次恰好破坏一个槽位的循环难负例为对照，直接监督联合向量。教师与学生共享同一套参数，不引入外部教师，额外代价是每步多做联合视图与损坏元组的前向。

**关键实验与核心代价：** 在 Clotho 文本到音频方向上 OmniRetriever-7B 为 19.14 R@1，论文报告较 Gemini Embedding 2 的 5.19 高 13.95；在 SoundDescs 文本到音频方向上为 25.00 R@1，论文报告较对照的 7.00 高 18.00；音频到文本两方向分别为 16.08 和 20.70，论文报告分别高 14.74 和 13.33；在 MSR-VTT 文本到视频音频方向上为 47.60 R@1。在自建 3,782 个三元组的 OmniRetriever-Bench 上平均召回率 AVG-all 为 34.84 R@1，论文报告高于最强开放基线 Omni-Embed-Nemotron 的 26.81 共 8.03，也高于同池闭源参考的 33.12。受控消融显示成对基线从 25.32 升至 31.08，LD 再升至 34.60，LT 仅再升至 34.84，LT 在 4 个音频视频相关路由上增加 2.03 至 2.86，但在文本锚定双模态路由上回落约 2。代价侧单查询联合音频视频路径延迟为 125.1 ms，峰值显存为 20.13 GB，后处理压缩至 int8 1024 维后 AVG-all 为 27.19，二值 512 维为 9.14。

**适用边界与深读导览：** 结论成立前提是同一共享索引与三模态齐全的评测池，训练与评测在样本标识层面不相交，但基准 caption 经人工二轮校对，与训练 caption 分布不同，换述后文本锚定方向下降约 1 至 1.5。闭源行仅为同池描述性参考，不作数据对等因果主张，统一模型也不承诺在每个单任务上超过专用编码器。需深究损失权重敏感性、联合空间几何与跨主干复现细节，可查阅长文方法与实验及附录 D、G、K 的对应表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频锚定掉队与联合向量闲置构成的核心矛盾

统一音频视频文本检索要求一个共享空间同时服务文本视频音频 3 类查询，既要回答文本找视频这类单模态互检，也要回答文本加视频找音频这类双拼组合查询。现有两类路线分化明显，多编码器路线为每个模态保留独立编码器并锚定到图像或语言，统一编码器路线则让同一主干分别编码单模态并在需要时做一次联合前向得到联合向量。论文指出第二类路线在训练与推理之间存在断裂，训练只优化 3 组成对对比，联合向量只在推理时拼出，从未作为监督信号回传梯度。

为理解 12 个方向的任务全貌，需要先看清自建基准定义的查询矩阵，它把 6 种单双组合的查询目标关系全部列出，黑色格为按定义排除的同模态与双到双匹配。下段导读将对照像素说明左上单模态区与右上单到双区及左下双到单区的划分，帮助读者建立后续主表 12 列的阅读坐标。

[![原论文 Figure 3：Figure S1: OmniRetriever-Bench retrieval directions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b2bf58e7f8b2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b2bf58e7f8b2/figure-3.png)

*论文图 3：12 方向检索任务矩阵示意，6 个单模态互检加 3 组单向双拼与 3 组双拼回单共 12 格（原论文 Figure 3）。*

像素所示矩阵为 6 行 6 列，行标为查询侧 T 与 V 与 A 与 AV 与 AT 与 TV，顶部未印显式列标，目标侧 6 种组合由单元格内方向标注体现。左上 3×3 区域中的白色有效格共 6 格，分别为 T→V、T→A、V→T、V→A、A→T、A→V，加上右上 3 格单到双与左下 3 格双到单共 6 个浅灰格，有效格合计 12 格，与主表 12 方向一致。其余深色格均标为横线表示排除，其中双拼方向是公开视频文本与音频文本基准从未覆盖的部分。这一定义也解释了为何只拼一个音频专家加一个视频专家无法服务完整任务，因为两者没有共享索引与联合向量。

### 把联合前向从副产品变为监督源的三损失组合

与最近的统一基线相比，实质增量在于保留成对对比的同时新增两项联合级监督。成对项仍在文本视频、文本音频、视频音频 3 对单模态向量之间做对称对比，蒸馏项把止梯度的联合向量当作教师，用对比方式把每个单模态向量拉向同一样本的联合向量，元组项则直接对比联合视图与增强视图并引入单槽位破坏的难负例。三项权重在发布模型中均取 1.0，未在自建池上调参，附录显示大范围改权仍高于成对基线。

按图注该总览图上部 (a) 与 (b) 对比监督位置，前者显示成对训练闲置联合向量，后者显示本方法以蒸馏加元组项复用联合向量。本次像素对应下部 (c) 与 (d) 条形对比，左侧为 12 方向平均结果，右侧为外部音频文本 4 条结果，红色为本方法，灰色为闭源对照，横轴均为 R@1。请沿横轴读数值与增量标注，注意右侧浅色底纹标出的专家性能带位置。

[![原论文 Figure 1：Method overview. OmniRetriever uses the joint embedding zT V A, which is unused by pairwise…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a61705fb5c5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a61705fb5c5/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：方法总览与主结果条形对比，左侧为三损失监督位置右侧为 12 方向与音频文本增益（原论文 Figure 1）。*

像素中左侧 12 方向平均显示 WAVE-7B 为 25.32，Omni-Nemotron 为 26.81，闭源为 33.12，本方法为 34.84 并标注加 1.72。右侧 4 条显示 Clotho 文本到音频由 5.19 升至 19.14 加 13.95，音频到文本由 1.34 升至 16.08 加 14.74，SoundDescs 文本到音频由 7.00 升至 25.00 加 18.00，音频到文本由 7.37 升至 20.70 加 13.33。整体信息是联合监督主要补齐了音频相关方向，而非均匀提升所有方向，这与后文阶梯消融中音频相关平均增益更大的结论一致。

### 共享参数四路编码与单槽位破坏的难负例设计

同一编码器在每步要走 4 条前向，文本视频音频各自单独编码得到 3 个单模态向量，三者联合输入再编码得到联合向量，另有增强视图与破坏视图参与元组对比。信号规格在附录交代清楚，文本最长 2,048 词元，视频取 8 帧，音频取 8 秒 16 kHz 单声道，融合头把 28 层最后一词元隐状态拼接后经线性与激活再投影到 3,584 维。训练只更新 LoRA 与融合头及 BEATs 适配器约 395.0 M 参数，冻结视觉塔与音频塔与主干权重。下段对训练流程图的导读请沿箭头看主路径与汇合点，重点看蒸馏与元组两条支路如何复用同一参数。

[![原论文 Figure 2：OmniRetriever training overview.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0e837b9104d1/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0e837b9104d1/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 2（出版显示裁切）。

*论文图 2：共享编码器四路前向与周期为 3 的单槽位破坏难负例循环流程（原论文 Figure 2）。*

像素下部明确画出周期为 3 的难负例循环，第 1 步打乱文本，第 2 步打乱视频，第 3 步打乱音频，每步只替换一个槽位后用同一编码器重编码得到破坏联合向量。文本用同类数据集内非匹配标题替换，音频视频用批内错位替换，查询侧对全部本地破坏池做对比。上部显示对称成对对比覆盖 3 对单模态向量，最终总损失为三项加权和。该设计使每步的难负例都只在一个模态上与正样本不同，避免普通批内负例在 3 模态上同时不同而过于简单。

| Stream | mean | p90 | p99 | max |
| --- | --- | --- | --- | --- |
| Video | 3.25 | 6.13 | 16.17 | 30.16 |
| Audio | 3.13 | 5.99 | 16.02 | 30.00 |

上表为自建池 3,782 个样本的时长分位数，视频平均 3.25 秒，90 分位 6.13 秒，99 分位 16.17 秒，最大 30.16 秒，音频平均 3.13 秒，90 分位 5.99 秒，99 分位 16.02 秒，最大 30.00 秒。该分布支撑了推理时取 8 帧与 8 秒截断的合理性，多数样本可被完整覆盖，长尾长视频则依赖均匀采样。代价是超长视频的时序细节与长音频事件可能被截断，论文未评估更密采样或更长上下文的影响。

### 标准基准与 12 方向自建池的零样本证据

评测公平性需要先交代划分与指标口径，六项外部基准均用官方标注与原评测池，文本侧为查询、视频加音频侧为条目或反向互检，指标为 R@1 与 R@5 与 R@10 及 NDCG@10。自建池用同一 3,782 个三元组既做查询又做候选库，12 个方向共享候选库，指标为 R@1。可训练行均为 3 个随机种子 42 与 43 与 44 的均值，聚合种子标准差不超过 0.18 个 R@1 点，被视为噪声基线。闭源对照仅作描述性外部参考，不做数据对等或因果断言。下段先导读自建池样例卡片，帮助建立对标题密度与音画对应关系的直观感受。

[![原论文 Figure 4：Figure S2: OmniRetriever-Bench sample cards.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b2bf58e7f8b2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b2bf58e7f8b2/figure-4.png)

*论文图 4：自建评测池样例卡片，每卡含视频关键帧波形与人工校对标题（原论文 Figure 4）。*

像素显示 6 张样例卡片，每卡左侧为视频关键帧缩略图，中部为蓝色音频波形，下方为英文标题。内容覆盖搅拌面糊、寿司卷、海面行船、小猫躺卧、红烧肉拌面、缝纫机压边等日常短视频，波形有长有短且多为环境声加人声解说。标题普遍较长且同时提及可见实体与可听动作，例如搅拌器与面糊状态、缝纫机与布料动作，这与训练标题平均 32.04 词、中位 30 词的稠密风格相呼应。人工两轮校对使自建标题与训练标题分布不同，改写实验进一步检验了表面措辞的影响。

| Benchmark | N | T→AV | AV→T |
| --- | --- | --- | --- |
| MSR-VTT | 1,000 | 47.60 | 43.70 |
| MSVD | 480 | 66.88 | 63.33 |
| DiDeMo | 315 | 46.03 | 45.08 |
| VATEX | 2,494 | 57.98 | 54.97 |

上表为四项视频文本基准的零样本 R@1，MSR-VTT 为 47.60 与 43.70，样本量为 1,000，MSVD 为 66.88 与 63.33，样本量为 480，DiDeMo 为 46.03 与 45.08，样本量为 315，VATEX 为 57.98 与 54.97，样本量为 2,494。音频文本方面本方法在 Clotho 达到 19.14 与 16.08，在 SoundDescs 达到 25.00 与 20.70，其中 Clotho 文本到音频进入 20 至 21 的专家带附近约 2 个点以内，但音频到文本仍落后专家带 25 至 26.5 较多。自建池平均 34.84 较冻结主干 25.32 提升 9.52，较开源次优 26.81 提升 8.03，均远高于种子噪声。未胜出之处在于部分文本锚定双拼方向在加入元组项后下降约 2 个点，说明容量向音频视频轴再分配存在权衡。

### 阶梯消融与跨主干复现锁定增益来源

下表为外部基准上的受控损失消融，冻结主干、数据、训练计划与评测代码均固定，只切换损失组合。在 MSR-VTT 文本到视频方向，冻结为 36.90，成对为 42.10，加蒸馏为 45.10，完整为 47.60。在 Clotho 文本到音频方向，四行依次为 14.08 与 16.43 与 18.23 与 19.14。由此可见蒸馏在外部池上贡献约 1.80 至 3.00 个点，元组项再贡献约 0.91 至 2.50 个点，联合损失在自建池之外依然有效但呈任务依赖。

| Dataset / direction | Frozen | LA | LA+LD | Full |
| --- | --- | --- | --- | --- |
| MSR-VTT T→V | 36.90 | 42.10 | 45.10 | 47.60 |
| Clotho T→A | 14.08 | 16.43 | 18.23 | 19.14 |

上表之后需要回答替代设计是否同样有效，论文在同一主干与数据下测试了 4 种对照。直接联合视图对比停留在 31.12，与成对基线 31.08 几乎无差，仅监督联合而不保留成对则跌至 20.67，说明单模态空间被破坏。归一化均方误差蒸馏为 33.89，落后对比式蒸馏 0.95 个点，指数滑动平均教师为 34.79，与同步骤融合教师的 34.84 相差 0.05 个点但需额外维护教师状态。下表进一步检验跨主干可迁移性，均为 3,000 步短程复现而非最优成绩对比。

| Variant | AVG all | ∆vs. base |
| --- | --- | --- |
| Nemotron-3B (frozen) | 26.81 | — |
| PAIRWISE (LA only) | 29.42 | +2.61 |
| LD+LA (no LT ) | 31.85 | +5.04 |
| Full OmniRetriever | 32.18 | +5.37 |

上表在架构不同的 3B 统一编码器上复现，冻结为 26.81，成对为 29.42 提升 2.61，加蒸馏为 31.85 提升 5.04，完整为 32.18 提升 5.37。蒸馏仍是主增益，元组项贡献较小约 0.33，与 7B 主干上蒸馏加 3.52、元组加 0.24 的格局一致。多种子显示元组增量在 42 与 43 与 44 上分别为加 0.24 与加 0.21 与加 0.27，列标准差不超过 0.07，聚合增益虽小但稳定。权重敏感性显示重度偏向融合锚点的 50 与 10 与 1 设置仍高于成对基线，平均下降仅 0.71，音频方向略升而文本双拼方向下降约 2 个点。

### 假设边界复现前提与工程选型建议

结论成立依赖若干明确前提，与闭源系统及已发表数值的比较均非数据对等，预处理与服务实现均不受控，因此不能做因果断言。可训练配置均报告 3 个随机种子 42、43、44 的均值，总体标准差不超过 0.18 个 R@1 点，开放系统之间的差距超出该噪声下限才被视为稳定。自建池标题经人工校对且与训练无样本标识交集，但仍来自特定短视频分布，长视频、专业音乐、多说话人对话等场景未被覆盖。音频到文本仍明显落后专家双塔，统一模型在当前 150 万三元组规模下不期望在所有基准上同时匹敌专用单任务编码器。

比较范围经任务可服务性划定。缺少音频通路的模型无法承担 10 个音频相关方向，缺少视频流的音频文本专家双塔无法承担 6 个视频相关方向，因此不纳入同一索引下的直接对比。冻结基座与开放统一编码器在同一评测池下对比，可训练配置固定主干、数据、排程与评测代码，仅改变目标组合，从而分离联合监督的增量。闭源配置仅作同池描述性参照，不用于数据对等或因果断言。

自建评测池包含 3,782 条对齐三元组，同一图库支撑 6 个单模态方向与 6 个双拼方向，文本标题均由 20 名受训标注者对照音画两路校对 Gemini 3.0 Pro 草稿并经第二人复核，第二遍接受率超过 90%。改写稳健性检查显示，将全部金标标题改写后重新检索，文本到音视频仅下降 1.56 个点，逆向仅下降 1.08 个点，说明得分不依赖特定措辞模板。训练语料取自 4 个公开视频文本集合加少量经知情同意自采视频，限定为同时含文本、视频帧与可听音频的片段，标题保留原发布版本，与评测标题的人工校对分布不同。

标准零样本评测进一步锚定位置，Clotho 文本到音频为 19.14，音频到文本为 16.08，SoundDescs 两向分别为 25.00 与 20.70，MSR-VTT 两向分别为 47.60 与 43.70，MSVD 两向分别为 66.88 与 63.33，DiDeMo 两向分别为 46.03 与 45.08，VATEX 两向分别为 57.98 与 54.97。其中 Clotho 文本到音频进入 20 至 21 区间的专家对比带附近约 2 个点以内，音频到文本仍低于 25 至 26.5 的专家区间，但远高于既往开放多模态系统在同向的个位数水平。在自建池上完整方法平均达 34.84，较冻结基座提升 9.52 个点，较开放统一编码器提升 8.03 个点，闭源接口参照为 33.12，仅作同池描述性参照。由于各发表系统的预处理与评测池不完全一致，这些数值仅作位置参照，不做数据对等断言。

#### 联合监督分工与单步执行

成对对齐承担底座约束，对文本视频、文本音频、视频音频 3 对单模态表征分别计算对称对比损失，从未触及 3 模态联合向量。该基线在本训练语料上将平均值从冻结基座的 25.32 提升至 31.08，其中文本视频与多数双拼方向提升 5 至 9 个点，但音频到文本仅 9.00，音频到文本加视频仅 17.00，剩余音频短板需要联合信号补足。

融合教师蒸馏是主要增量，将联合前向得到的 \(z_{TVA}\) 经停止梯度复制为教师，把文本、视频、音频各自表征分别拉向该教师并推离同批其他样本的联合向量。教师与学生共享同一主干权重，同一批次内共存，相对成对基线只增加一次联合前向开销。该设计让音频学生也能见到文本与视频邻居决定的联合几何，音频相关方向平均提升 3.73 个点，纯视频方向平均提升 2.48 个点，合计带来 3.52 个点的总体增量。

元组对比精炼直接优化联合向量本身，对比对象是原始联合视图与独立增强联合视图，负例除批内常规元组外还加入单槽损坏的解耦池。每步只损坏一个槽位，槽位按文本、音频、视频以周期 3 轮换，文本取同类数据集内非匹配标题，音频与视频取局部批内错排，查询对照完整局部损坏池。该项在 3 种子上分别带来 0.24、0.21 与 0.27 个点的稳定增量，总体仅 0.24 个点，但在 4 条音频视频互检路线上增加 2.03 至 2.86 个点，同时在文本主导的双拼路线上让出约 2 个点，呈现容量再分配特征。

实现上以开放权重 WAVE-7B 为起点，冻结大语言主干、视觉塔与音频塔及 BEATs 编码器主体，仅训练每层查询键值投影上的 LoRA 适配器与全层融合头及 BEATs 适配器。LoRA 秩为 16，缩放系数为 32，丢弃率为 0.05，共 84 个矩阵约 6.88 M 参数，融合头将 28 层末标记隐状态拼接后经两层映射至 3,584 维，约 372.51 M 参数，BEATs 适配器约 15.61 M 参数，合计约 395.0 M 参数，占 9.41 B 主干的 4.20%。训练采用半精度与零冗余优化器零阶段，批大小为 64，学习率为 0.00001 余弦衰减，预热比例为 3%，权重衰减为 0.01，单共享温度为 0.01，文本最长 2,048 词元，视频取 8 帧，音频取 8 s 单声道 16 kHz，共训练 11,192 步约 109 h。

单步执行把上述三项按固定顺序组织为一次参数更新。同一批先分别计算单模态表征与联合锚点，得到成对约束与蒸馏约束，再对文本、视频、音频分别施加独立增强得到第二联合视图，同时按当前步数轮换一个槽位构造单槽损坏元组并经停止梯度形成脱离池，最后以原始视图与增强视图为双向查询对照全局键与脱离池计算元组项，三项加权后更新共享权重。推理时仅按查询形态选择单路或联合前向，不增加额外教师开销。

#### 跨池验证与权重几何

在固定主干、数据、排程与评测代码的受控消融中，蒸馏在 MSR-VTT 文本到视频上增加 3.00 个点，在 Clotho 文本到音频上增加 1.80 个点，元组项进一步增加 2.50 个点与 0.91 个点，说明联合损失在自建池之外仍有效且具任务依赖性。对照目标显示，直接联合视图对比停留在 31.12，与成对基线基本持平，仅用联合监督则跌至 20.67，归一化均方误差蒸馏落后对比教师 0.95 个点，动量教师与同步骤融合教师相差 0.05 个点但需额外教师状态。在结构不同的 3B 统一编码器上以 3,000 步短程复现，成对训练提升 2.61 个点，加入蒸馏后累计提升 5.04 个点，完整方法累计提升 5.37 个点，复现了蒸馏主导的归因格局。

单模态教师只见边缘分布，无法告知音频查询在推理时会与哪些文本与视频邻居同处一室，融合教师则在联合输入上计算得到，音频学生向其对齐时梯度天然携带跨模态邻居结构。若仅优化 3 对独立柔性最大值，联合向量会被余弦间隔最大的一对牵引，实践中文本视频最强而音频轴松弛，蒸馏在单模态层级收紧联合簇，元组项在联合层级直接对照增强视图与单槽损坏池，周期轮换以一份损坏成本覆盖 3 种失配类型，避免联合向量坍缩到最强对上。

发布模型取三项权重均为 1 的均匀设置，人为偏置为 50、10、1 时仍高于成对基线，总体仅下降 0.71 个点，单模态平均下降 0.54 个点，双模态平均下降 0.88 个点。偏置设置在音频到视频与音频到文本加视频上小幅占优，但在文本到音视频与音视频到文本上分别让出 1.95 个点与 2.27 个点，均匀设置是更均衡的默认选择。三元组余弦间隔从冻结时的 0.060 经成对训练升至 0.078，完整方法达 0.080，匹配均值分别为 0.495、0.375 与 0.322，失配均值分别为 0.435、0.297 与 0.243，绝对值因对比分散而下降，间隔扩大才是判别力证据。

#### 效率边界与误差形态

全栈单查询延迟在单块 RTX PRO 6000 Blackwell Max-Q 以半精度与批大小 1 测得，文本单路约 20.9 ms，音频单路约 34.6 ms，视频单路约 105.6 ms，联合音视频最耗时约 125.1 ms，峰值显存为 20.13 GB，其中模型加载占 17.92 GB。后验压缩未经重训，将 3,584 维浮点默认经均匀降维与对称量化至 1,024 维 8 位时平均从 34.84 降至 27.19，至 512 维二值时降至 9.14，音频相关双拼方向在 8 位下保留相对更多精度，压缩感知训练留待后续工作。

失效分析抽查 60 个未进前 10 的查询，74% 的金标落在 11 至 50 名，首位多为语义近邻，如仅说话人不同或产品子类别不同，说明残余误差更需细粒度实例区分而非粗对齐。复现时需注意冻结范围、LoRA 位置、融合头维度、温度 0.01 与批大小 64 等细节，种子均值与标准差应一并报告。选型上若只需 4 个单模态方向且追求极限音频精度，专用音频文本双塔仍有优势，若需一个共享索引同时服务 6 个双拼方向，统一编码器加联合监督是更直接的路线。研究用途许可禁止监控部署，自建池只发布标识符、片段区间与标题而不分发媒体，训练子集亦不分发。若要复用结论，建议先在自身数据上复现成对基线 31.08 附近的起点，再验证蒸馏主效应是否稳定出现，最后才评估是否保留小而稳定的元组项。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 8 帧 224 像素约 268 词元，音频 8 秒 16 kHz 单声道，文本最长 2,048 词元，联合输入约 470 词元，推理单查询文本 20.9 ms 音频 34.6 ms 视频 105.6 ms 联合 125.1 ms
- **训练与评测数据**：约 1,500,000 个三元组取自 InternVid 与 InternVid-FLT 与 Panda-70M 与 PVD 及少量内部视频，仅保留同时含文本视频音频的片段，自建评测 3,782 个三元组与训练在样本标识层面无交集
- **算力与训练耗时**：4 张 RTX PRO 6000 Blackwell Max-Q 96 GB，批大小 64，11,192 步约 109 小时，平均 35.6 秒每步，精度为 bf16 与 ZeRO-0
- **核心超参数与配置**：冻结 WAVE-7B 主干并训练约 395.0 M 参数占 9.41 B 的 4.20%，含 LoRA 秩 16 缩放 32 丢弃 0.05 与 3,584 维融合头，优化器 AdamW 学习率 1×10−5 余弦预热 3%，温度 0.01 权重 1.0 与 1.0 与 1.0，种子 42 与 43 与 44 取均值
- **推理速度与部署开销**：单查询批大小为 1 时文本 20.9 ms 视频 105.6 ms 音频 34.6 ms 联合 125.1 ms，全路径峰值显存 20.13 GB 其中模型加载 17.92 GB，不含余弦检索
- **开源产物与协议状态**：原文声称公开模型权重与评测代码及自建基准，但本次未收到可验证的可用链接，是否可直接运行尚无法确认，引用时以原文附录的许可与数据获取说明为准
- **附录与补充材料要点**：附录给出 LoRA 与融合头配置，延迟测量方式，损失权重敏感性，训练标题长度与评测时长分布，后验压缩，六项外部基准全指标，三元组余弦定义，跨主干复现细节，改写鲁棒性与多种子稳定性

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 8.4/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.541`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.541.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.541`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以停止梯度联合嵌入为单模态教师并配单槽循环损坏元组直接监督联合向量，机制定义完整可验证。

- 核心优势：在Clotho、SoundDescs与MSR-VTT等多项公开基准及3782三元组12方向池上实现可核对提升并附逐步消融。

- 核心优势：音频文本方向进入专用零样本SOTA区间并大幅缩小开放全模态系统的音频轴差距。

- 主要短板：LT全部平均仅增0.24且在文本锚定双模态路由回落约2，存在联合容量再分配代价。

- 主要短板：原文未披露增强视图Z+的具体增强操作与全局采集键的具体采集实现，复现细节存在缺口。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
