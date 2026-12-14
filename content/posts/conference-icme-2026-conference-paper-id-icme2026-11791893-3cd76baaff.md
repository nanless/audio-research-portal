---
title: "A Scalable Pipeline for Enabling Non-Verbal Speech Generation and Understanding"
date: 2026-12-14
draft: false
description: "针对非言语发声难获取与难对齐的问题，本文用统一帧级检测加时间语义对齐构建 38,718 条真实数据，并在生成可控性与理解位置精度上验证收益与代价。"
tags: ["数据集", "数据集构建", "语音识别", "音频事件检测", "文本到语音"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全自动标注如何让笑声叹息走进语音生成与理解"
paper_digest_original_title: "A Scalable Pipeline for Enabling Non-Verbal Speech Generation and Understanding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791893"
paper_digest_workbench_source_sha256: "09beaba9c8008c7e0c967ee74af6be1b7b63fe0d1982b10d1740a60f9c9f0f7a"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791893"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2508.05385v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对非言语发声难获取与难对齐的问题，本文用统一帧级检测加时间语义对齐构建 38,718 条真实数据，并在生成可控性与理解位置精度上验证收益与代价。"
paper_digest_reader_sections: [{"heading":"只有文字不够传情，非言语发声为何难得又难放","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一检测加两步对齐，全自动流程保留什么改变什么","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三阶段流程中的过滤阈值，说话人分离与标签落点","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"检测训练的数据增强，合成与理解微调的冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"生成可控性与位置精度的主结果，检测分数与分布极值","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间戳排序与时间语义对齐的隔离对比及未胜出项","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"语言偏置与时长切分假设，可复现边界与试听建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Runchuan Ye"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Yixuan Zhou"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Renjie Yu"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Zijian Lin"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Kehan Li"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Xiang Li"},{"affiliations":["ModelBest Inc, Beijing, China"],"name":"Xin Liu"},{"affiliations":["ModelBest Inc, Beijing, China"],"name":"Guoyang Zeng"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"663d2c38da97af74e741737fc7b2d6d81e1e62f008fe509ea4d3168df014b0c2","url":"/audio-research-portal/client/papers/2026-12-14/conference-3cd76baaff20d70ab08ee33e/citation.bib"},"citation.json":{"sha256":"4e92174f3bd3b20eed4dbd7685527fbe5e7e776ab48f5da75563e05dd4528130","url":"/audio-research-portal/client/papers/2026-12-14/conference-3cd76baaff20d70ab08ee33e/citation.json"},"citation.ris":{"sha256":"9a0d0e6f3d8748ed53fcfa848aef0173d25896e9f3bbe487092007f7c52c9e9c","url":"/audio-research-portal/client/papers/2026-12-14/conference-3cd76baaff20d70ab08ee33e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d85b8834cfdc6c3998e17e189aacc7c198bad7cb079d9e189ceda25677ae5d5e","url":"/audio-research-portal/client/papers/2026-12-14/conference-3cd76baaff20d70ab08ee33e/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791893"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791893"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791893"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791893"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2508.05385v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6bf9060bcfc884222f914f65a175c4531544135b3ded961508fad9fcaaf01a35"
paper_digest_api_reader_plan_sha256: "a580333d6f3cd475349c142cc727f4a99ef62777ea7acb019279924e3d314534"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2a05ffb354ffdddcd8143883001579e227468de899cf58b63d9a306bed836451"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6c5b46fff6a221f2d437c18aae5f397db317c27aee3c6cce8ac126846cc1465f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a0cc39e26468019f943314156b830ad5c19c27cfd9fdff8b053fe86e005bbe48"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "012c324e0f9fd59ad948800b43c6c1c645d4b834dea581cb1aece789db91f9a5"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 全自动标注如何让笑声叹息走进语音生成与理解

> 英文题目：*A Scalable Pipeline for Enabling Non-Verbal Speech Generation and Understanding*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791893`
> DOI：`10.1109/icme66108.2026.11791893`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791893) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2508.05385v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Runchuan Ye：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Yixuan Zhou：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Renjie Yu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Zijian Lin：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Kehan Li：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Xiang Li：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Xin Liu：ModelBest Inc, Beijing, China
- Guoyang Zeng：ModelBest Inc, Beijing, China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 非言语发声指笑、叹气、咳嗽、清嗓等承载情绪与意图的非词性声音，是口语交互的重要信号。论文同时考察两类任务，非言语语音合成指在带标签文本指定位置生成对应非言语声音，输入为带标签文本加提示音频，输出为含非言语声音的波形；非言语语音理解指把语音中的文字内容与非言语声音联合转写为带标签文本。现有路线一靠人工标注或人工录制，成本高且难以扩展，二靠规则拼接或合成叠加，易出现不自然与音色断裂，三靠先人工标注种子集再模型扩展，仍依赖 costly 人工初始标注，制约了可控生成与联合转写。

**核心思路与方法架构：** 与人工先标注再模型扩展路线相比，本文增量是保留野外自然音频，只改用全自动检测加对齐做标注，不引入人工工作量。沿一条野外单说话人片段看，10 s 窗以 5 s 步长滑动送入预训练 wav2vec-bert 2.0 提取 25 层特征，经可学习加权和融合后进入 6 层 Transformer 编码器，再由可学习查询经 6 层 Transformer 解码器得到解码表示，帧级相似度经 Sigmoid 函数得到 10 类存在概率，并以二元交叉熵训练。推理侧丢弃短于 0.3 s、能量低于 -35 dB、CLAP 得分低于 0.3 的候选，只保留距最近语音区 1 s 内的片段。时序语义对齐指先在非言语边界切分后分段识别保证时间准确，再用编辑距离与整段识别结果对齐以恢复语义连贯的方法，不依赖词级时间戳，克服了基于时间戳排序易受识别时间戳漂移影响的问题。

**关键实验与核心代价：** 在自建的每标签 175 句中英文生成评测上，中文 F5-TTS 微调 NVS（TSA）的 CLAP 得分 ↑ 为 0.179，高于同系列 NVS（TBO）的 0.110，但低于 SMIIP-NV 对照的 0.281。在同一中文生成评测上，NVS（TSA）的 IMOS ↑ 为 3.71，高于 NVS（TBO）的 3.48 与 SMIIP-NV 的 3.57，呈现主观指令跟随更优而客观存在度并非最高的分化。在英文生成评测上，NVS（TSA）的 CLAP 得分 ↑ 为 0.187，高于 NVS（TBO）的 0.113，低于 SMIIP-NV 的 0.257。在英文 Whisper-Large-V3 理解评测上，NVS（TSA）的标签位置距离 TPD ↓ 为 0.740，低于 CapSpeech 对照的 3.380 与 NVS（TBO）的 8.490，表明 TSA 对位置精度的主导收益。代价侧中文 Whisper 理解上 NVS（TSA）的 TPD 为 1.110，高于 NVSpeech 对照的 0.904，且英文生成 WER（词错率）为 3.498%，高于 CapSpeech 微调的 2.791%，SSIM（说话人相似度）亦未领先。

**适用边界与深读导览：** 结论成立前提是野外娱乐与广播类中文语音为主，数据集中文 36,925 个样本占 95.4%，英文仅 1,793 个样本占 4.6%，跨语种与低频类型泛化仍受限，检测阈值多来自简单观察而非系统搜索。正文贡献小节称超越最强基线并列出 CLAP 得分 0.110 与 0.100、IMOS 3.22 与 0.33，该组基线实为部分对照行而非最强 SMIIP-NV 行，且 0.33 应为 3.33 量级，原文如此报告，存在字面出入，原文未解释。在线演示页可对照试听标签位置与自然度现象，但论文未提供可核对的推理时延。深读应重点核查 TSA 相对 TBO 的位置增益是否在生成与理解双任务稳定成立，以及 SMIIP-NV 在 CLAP 存在度上反超的适用条件。

## 🔗 开源与复现资源

- 论文所列链接：<https://nonverbalspeech38k.github.io/nonverspeech38k/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/nari-labs/dia> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只有文字不够传情，非言语发声为何难得又难放

人类对话不只靠词汇，笑声与叹息及咳嗽和清嗓等非言语发声携带情绪与意图和社会线索。当前多数语音系统能把字面内容说得很流利，却听不出也发不出这些声音，导致交互显得生硬。入门时可把问题记为 2 个方向，一个是从带标签文本生成含对应声音的波形，另一个是从波形转写出文字加标签，两者都需要位置准确。

合成侧长期分两条路线，一条是在文本中插入如 ［laughing］ 的显式标签来控制种类与位置，另一条是让模型从上下文自发预测何时出现非言语声。前者控制精细但依赖标注数据，且对出现时机仍难拿捏，后者听感自然但同样依赖私有标注。两条路线共同的瓶颈是标注稀缺，自然发生的非言语片段在常规语料中占比低且边界模糊，人工逐段听辨成本极高。

理解侧的困难在于真实场景中语音与非言语声常常交织，传统做法把自动语音识别与声音事件分类分开处理。统一模型希望一次输出既含文字又含标签的转写，例如把笑声准确放在 His funny face 之后而非句尾。这要求模型同时解决说什么与何时笑两个耦合问题，单纯提升字错率并不能保证标签位置正确，因此需要专门的位置精度指标。

已有数据集各有代价，人工录制与人工标注保真但说话人多样性与规模受限，规则拼接与叠加可快速扩量却带来音色不连贯与不自然。先标注种子集再训练模型扩量的做法仍需高昂的首轮人工。本文的动机正是以完全自动流程直接从真实媒体中挖掘自然非言语声，用可扩展的方式同时服务生成可控性与理解准确性。

### 统一检测加两步对齐，全自动流程保留什么改变什么

与依赖人工的最近做法相比，本文保留的核心是真实语料中的自然声学形态，改变的是获取方式与对齐方式。流程不做规则合成，而是先检测再对齐，直接从动画与影视及综艺和广播剧等多样来源中抽取片段。语言覆盖同时包含英文与中文，类型覆盖 10 种，规模约 38,718 条与约 131 小时。信号规格方面，原文未披露采样率与帧率及码率，仅披露分段多在 3 s 至 30 s，检测推理窗长为 10 s 且步长为 5 s。

下图是理解全文的地图，值得花时间看清三个子图的箭头方向。子图甲展示任务双向性，子图乙展示检测模型的数据流向，子图丙展示对齐方法的两步拆分。先建立这种全局感，再进入每一步的张量与阈值才不会迷路，全图共分甲乙丙三块。

[![原论文 Figure 1：(a) The task definition, (b) The proposed framelevel detection model, and (c) The TSA method used…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-1.png)

*论文图 1：任务双向定义与帧级检测结构及两步对齐示意，含查询解码与切分再对齐（原论文 Figure 1）。*

该图上方面板用左右双向箭头区分 2 个方向，从 His funny face ［Laugh］ made us laugh 生成波形为合成方向，从波形转写回带标签文本为理解方向。中方面板从右侧波形经拼接增强进入 w2v BERT 2.0 再进入编码器，左侧可学习查询进入解码器，两路输出做相似度与对数几率变换后得到随时间变化的逐帧概率。下方面板左侧按非言语起点与终点切分音频并分别识别，右侧用编辑距离把分段识别结果与整段识别结果对齐，从而兼顾时间准确与语义连贯。

用 1 s 输入贯穿一次张量流有助于建立直觉，设批大小 \(B\) 为 1，时间为 1 s 对应帧数为 \(T\)，特征维度为 \(D\)，层数为 \(L\) 为 25。预训练模型输出 \(L\) 层特征 \(F_{i}\)，形状为 \(B \times T \times D\)，经可学习权重加权求和得到融合表示 \(F\)，权重满足和为 1 且非负。\(F\) 进入 6 层编码器得到 \(F_{enc}\)，可学习查询 \(Q\) 形状为 \(B \times N_{q} \times D\) 且 \(N_{q}\) 为 10，与 \(F_{enc}\) 共同进入 6 层解码器得到 \(F_{dec}\)。两者相似度经 \(\sigma\) 得到 \(S\)，形状为 \(B \times N_{q} \times T\)，每个元素可理解为某类在某帧出现的概率，训练用二元交叉熵按帧监督。其中 \(D\) 与 \(T\) 的具体数值原文未披露，教学例子仅用于说明形状变化与汇合点。

下表交代数据从哪里来，有助于判断多样性与偏置。表头第一行为来源名称，第二部分为另一组来源名称，爬取行表示原始爬取时长，最终行表示最终入选条数。两类行放在同一精简表中，阅读时注意上下两段来源不同，不能跨段相加。

| Source | Radio Dramas | Comedy Sketches | Cartoon | Variety Shows | Short Plays |
| --- | --- | --- | --- | --- | --- |
| Crawled (hrs) | 17,400 | 7,200 | 3,600 | 1,400 | 1,200 |
| NVS-38K (#) | 21,668 | 7,273 | 5,019 | 1,217 | 809 |
| Source | Speeches | Documentaries | Movies | Audiobooks | Toy Unboxing |
| Crawled (hrs) | 1,079 | 600 | 500 | 263 | 9 |
| NVS-38K (#) | 158 | 105 | 1,090 | 1,375 | 4 |

该表显示广播剧原始量最大且最终入选 21,668 条，喜剧小品与卡通分别贡献 7,273 条与 5,019 条，电影与有声书虽原始量不大但转化条数相对可观，演讲与纪录片及玩具开箱占比较小。这种分布说明流程偏好对白密集且情绪起伏大的内容，也预示语言与场景偏置需要在评测公平性中单独讨论。

### 三阶段流程中的过滤阈值，说话人分离与标签落点

全流程分三阶段，第一阶段做数据准备与预处理，第二阶段做非言语片段检测，第三阶段把标签融入文本。下图把三阶段画在同一张大图中，波形中非黑色部分表示检测到的非言语发声，箭头表示从波形到标签再到最终数据集的流向。阅读时先分清训练时合成样本的方向与推理时滑窗扫描的方向，两者正好相反。

[![原论文 Figure 2：The proposed NonVerbalSpeech-38K data processing pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-2.png)

*论文图 2：三阶段数据处理流程，从预处理到滑窗检测再到标签融入形成数据集（原论文 Figure 2）。*

该图上半部分左侧列出标准化与声源分离及说话人分离和静音切分及语音识别五个子步骤，右侧用滑窗框选波形并送入帧级检测模型，再经相似度与时长及能量三重筛选得到带时间戳的候选。下半部分左侧把每个非言语片段匹配到最近语音区，中间分出基于时间戳排序与时间语义对齐两条支路，右侧汇成 NonVerbalSpeech-38K。颜色提示有助于快速定位非言语区间，但具体起止仍以模型输出的时间戳为准。

说话人分离在此处的含义是谁在何时说话，而非传统意义的日志记录。流程先用声源分离去除背景音乐与噪声，再用说话人分离把多人混合切成单人片段，避免把剧中另一人的笑声算到当前说话人头上。之后用语音活动检测去掉静音，再用 Whisper-Large-V3 与 Paraformer-zh 转写并保留词级时间戳。这里的词级时间戳后续只供基于时间戳排序使用，时间语义对齐分支刻意避开对它的依赖。

阈值是本流程可复现的关键，原文保留比较符与单位及对象，复现时须原样执行。语音段要求 WER ＞ 20% 或 DNSMOS ＜ 1.0 时过滤，等于阈值时保留，因为条件为严格大于与严格小于。非言语训练片段要求 CLAP 分数 ＜ 0.4 或时长 ＜ 0.3 s 时丢弃，推理候选要求时长短于 0.3 s 丢弃，能量 ＜ −35 dB 剔除，CLAP 分数 ＜ 0.3 丢弃。非言语片段距最近语音区超过 1 s 则丢弃，等于 1 s 时保留。＜B＞ 与 ＜／B＞ 在数据集中共现少于 2%，说明绝大多数非言语事件不与语义内容重叠。这些阈值据称经简单数据观察确定，不宜视为最优，改动任一阈值都会改变数据量与纯净度的关系。

训练时间方向与推理采样方向需要严格区分。训练检测模型时，做法是把干净非言语片段与语音做拼接或叠加，人为构造含标签的混合样本，属于从零件合成整句。推理时则相反，用 10 s 窗与 5 s 步长在标准化波形上滑动扫描，属于把长句切成重叠短窗逐窗判定。检索与融合也分属两处，CLAP 打分是跨模态相似度检索式筛选，用于判断候选是否真为目标声音，而多层特征加权求和是表征融合，用于把 25 层信息压成一路输入。两者一个管数据取舍，一个管特征合成，不能互换。

### 检测训练的数据增强，合成与理解微调的冻结边界

检测训练数据分两路，非言语片段取自 VocalSound 与 VGGSound 及 Nonspeech7k 与 AudioSet-Strong 与 ESC-50，先用基于能量的语音活动检测去静音并切分，再剔除低分与过短片段。语音取自 GigaSpeech M 子集约 1,000 小时与 SEED-TTS-Eval，测试划分仅用于评测。增强时把非言语与语音做拼接或叠加，右侧波形示意中的相加与拼接即对应这两种操作。模型设查询数为 10 对应 10 种类型，编码器与解码器各 6 层且解码器不含自注意力，查询向量随机初始化。优化用 LoRA 微调预训练模型自注意力中的线性层，训练 300 轮，每卡批大小为 64，共用 8 张 H100，学习率为 \(1 \times 10^{-4}\) 量级并经 5% 预热加余弦退火。损失为逐帧二元交叉熵，梯度主要更新加权系数与编码器及解码器和查询，预训练主干仅经低秩适配缓慢调整。

理解评测为何只用三标签子集，原因在于公平比较需要标签对齐。英文只用 CapSpeech 支持的三个标签，中文只用与 NVSpeech 重叠的三个标签。下表为英文侧的数量口径，训练用 CapSpeech 全量与 NVS 子集，测试用 NonVerbalTTS 子集且每条仅含单个标签以简化位置评测。阅读时注意分母是标签出现次数而非参考词数，不能把某类占比误读为占词数的比例。

| Dataset | [laughing] | [coughing] | [breath] | Total |
| --- | --- | --- | --- | --- |
| CapSpeech (Train) | 19,571 | 15,174 | 2,110 | 36,855 |
| NonVerbalSpeech-38K Subset (Train) | 6,912 | 5,940 | 2,162 | 15,014 |
| NonVerbalTTS Subset (Test) | 367 | 137 | 250 | 754 |

该表显示英文训练侧 CapSpeech 共 36,855 个标签，其中笑声 19,571 个，咳嗽 15,174 个，呼吸 2,110 个，NVS 子集共 15,014 个且三类相对均衡。测试侧共 754 个标签，笑声 367 个，咳嗽 137 个，呼吸 250 个。NVS 子集总量约为 CapSpeech 的一半，仍能在后续位置精度上取得优势，说明自然声学形态的效率高于规则合成。中文侧结构相同但标签换为笑声与咳嗽及叹息，具体数字见结果部分的另一张表。

合成以 F5-TTS 为基座，该模型为完全非自回归的流匹配加变换器结构，声码器用 BigVGAN-v2，因其训练覆盖多语言语音与环境声及乐器，有助于处理多样非言语声学。为支持控制，词表新增如 ［laughing］ 与 ［coughing］ 的标签，并用 CLAP 文本编码器表示初始化新词元。训练步数按数据规模调整，除 NVSpeech 与 SynParaSpeech 及 CapSpeech 外多训 400 轮以防过拟合，CapSpeech 训 50 轮，另两套约训 60,000 步以与自家数据对齐。优化用 AdamW，主干学习率为 \(1 \times 10^{-5}\) 量级并经 10% 预热加余弦退火，新词元用更高的 \(1 \times 10^{-4}\) 加速适配，每卡每步 38,400 帧。

理解以 Qwen2-Audio 与 Whisper-Large-V3 为基座，两者原本不支持带标签转写，做法是扩展词表后微调。Qwen2-Audio 用 LoRA 作用于语言模型自注意力线性层，训练时仅更新低秩参数与新增词元，其余冻结。Whisper-Large-V3 则全参数微调解码器而编码器冻结。两类模型均用学习率 \(7.5 \times 10^{-5}\) 量级并经 10% 预热加余弦退火，Qwen2-Audio 每卡批大小为 12，Whisper 每卡批大小为 24，共用 8 张 H100 且中英文子集各训 5 轮。这种冻结边界意味着听觉表征基本保留，学到的是如何把标签符号插入到正确位置。

### 生成可控性与位置精度的主结果，检测分数与分布极值

#### 评测设计与数量口径

生成评测在中英文分别构造带标签句子，每类非言语标签各准备 175 句，两种语言各得 1,050 句，提示语音取自种子语音评测框架。客观评价包含语音质量客观分（DNSMOS）与说话人相似度（SSIM）及可懂度（WER 与 CER）与音频文本对齐分（CLAP 分数），主观评价包含整体质量分（QMOS）与指令遵循分（IMOS），共回收 20 份问卷。理解评测英文采用人工标注子集 754 条，中文合并两套人工集 784 条，均只保留单标签样本以简化位置计算。

下表给出中文理解的数量口径，训练侧对比人工辅助集与全自动子集，测试侧为两套人工集的合并子集。该口径与英文表结构对应，便于按语言分别讨论规模与标签构成，避免跨语言直接平均掩盖分布差异。理解位置指标均在单标签条件下计算，标签总数为各标签计数之和。

| Dataset | [laughing] | [coughing] | [sigh] | Total |
| --- | --- | --- | --- | --- |
| NVspeech Subset (Train) | 20,938 | 3,691 | 7,717 | 32,346 |
| NonVerbalSpeech-38K Subset (Train) | 6,912 | 5,940 | 9,783 | 22,635 |
| SMIIP-NV&MNV-17 Subset (Test) | 280 | 278 | 226 | 784 |

表中中文训练侧人工辅助子集共 32,346 个标签，其中笑声 20,938 个，咳嗽 3,691 个，叹息 7,717 个。全自动子集共 22,635 个，其中叹息 9783 个相对突出。测试侧共 784 个标签，笑声 280 个，咳嗽 278 个，叹息 226 个，三类相对均衡。训练总量上人工辅助集更大，全自动集仍能在较小规模下达到可比效果，这构成后续公平性讨论的基础。

#### 帧级检测趋势与数据分布

帧级检测的跨标签趋势与跨语言泛化需要结合双纵轴阅读，左纵轴为帧级分数，右纵轴为训练样本量。三组柱子分别对应大规模语音测试集与中文种子评测语音及英文种子评测语音，折线为各标签训练样本量。总体约 91% 为按帧统计的结果，样本量大的类别对总体影响更大，不宜与按样本先平均的口径混淆。

[![原论文 Figure 3：Frame-level detection model test results and distribution of training NV segments.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-3.png)

*论文图 3：十类事件在三测试划分的帧级分数与训练样本量双纵轴对比（原论文 Figure 3）。*

该图最低点出现在倒吸气处，三组柱子均处于全图最低区间，明显低于哭声与鼻音及鼾声等标签。笑声处训练样本折线达到全图最高峰，远高于两侧，哭声处柱子接近顶部，鼻音与鼾声及清嗓处亦处于高位。样本量相近时仍有差异，倒吸气相对难感知，鼾声因声学模式独特更易区分，哈欠因样本少仍偏低。检测训练仅用英文语音，中文测试划分并未系统性偏低，显示语言无关的泛化能力。

数据集的语言与标签分布共同约束结论适用范围，嵌套环形内环为语言占比，外环为标签占比，面积随占比单调变化。语言不平衡与长尾标签并存，意味着中文结论证据更充分，稀有标签结论需谨慎，后续对照须按语言分开报告。外环最大扇区与最小扇区差距悬殊，理解这种偏斜是解读位置精度与可控性结果的前提。

[![原论文 Figure 4：Language and NV label distribution in proposed NVS dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/a36073199447/figure-4.png)

*论文图 4：数据集中语言占比内环与十类标签占比外环的嵌套分布（原论文 Figure 4）。*

外环最大扇区为叹息 9783 条占 25.27%，其次为鼻音 7321 条占 18.91% 与笑声 6912 条占 17.85%，最小为鼾声 91 条占 0.24% 与哈欠 269 条占 0.69%。内环为英文 1793 条占 4.6% 与中文 36925 条占 95.4%，语言不平衡极为显著。该分布解释了中文训练子集中叹息较多的原因，评估时不能合并平均。

为便于对照环形图中的长尾结构，下表单列高频四类标签的样本数与占比，数据与上图外环扇区一一对应。该表不替代完整分布，仅突出主要构成，稀有类别的讨论仍以原图为准。阅读时注意占比按总量计算，分母变化可能改变方向，不宜直接与单语言口径对比。

| 非言语类别 | 样本数 | 占比 |
| --- | --- | --- |
| [sigh] | 9783 | 25.27% |
| [sniff] | 7321 | 18.91% |
| [laughing] | 6912 | 17.85% |
| [coughing] | 5940 | 15.34% |

表中叹息与鼻音及笑声及咳嗽均为高频类别，叹息单类占比最高，咳嗽居第四。四类样本数均在数千条量级，远高于不足 1000 条的尾部类别。该结构说明可控性结论主要由高频标签支撑，稀有标签的泛化仍需更多数据。

#### 位置精度与生成对照

理解侧位置精度越低越好，归一化版本除以对齐后参考长度以消除长短句影响。训练与评测均只用单标签样本，此时标签数 \(n\) 为 1，距离退化为预测位置 \(p_{1}\) 与参考位置 \(g_{1}\) 之差的绝对值，再除以参考对齐长度 \(L\)。英文评测中，用时间语义对齐数据微调后，Qwen2-Audio 的标签位置距离下降 0.92，Whisper-Large-V3 下降 2.64，均以基线为参照，显示标签感知增强。

生成侧在同一划分与同一指标下比较，F5-TTS 微调版本中时间语义对齐版本的英文对齐分 0.187 与中文 0.179，高于时间戳排序版本的 0.113 与 0.110，也高于 CapSpeech 数据微调版本的 0.125 与 0.121，但低于 SMIIP-NV 数据微调版本的 0.257 与 0.281。英文可懂度上时间语义对齐版本为 3.498%，保持全页一致。该提升主要来自更准确的位置标注，时间语义对齐不依赖词级时间戳是关键差异。

### 时间戳排序与时间语义对齐的隔离对比及未胜出项

时间戳排序与时间语义对齐的差异是本文最关键的隔离因素，两者共享同一检测输出，仅在标签落点算法不同。前者直接按词级时间戳把标签插入转写，假设时间戳准确，后者先在非言语边界处切分音频并分段识别，再用编辑距离把分段结果与整段结果对齐，从而兼顾时间准确与语义连贯。原文指出实际中词级时间戳存在偏移，Paraformer-zh 尤为明显，尝试蒙特利尔强制对齐器后因插入与替换及删除误差未获改善，部分情况甚至更差。

在其他因素不变时更换对齐方法，结果一致指向时间语义对齐更优。生成侧表现为 CLAP 分数与指令跟随分提升，原文归因于位置标注更准。理解侧表现为 TPD 与 NTD 在中英文均下降，与生成侧趋势互证。由于训练轮数与数据子集在对比内保持一致，这一联合差异可归因于对齐而非数据量，同一增量不在多处重复归因。

必须至少指出一个未胜出项，本文亦有坦诚之处。数据集在 SSIM 与英文 WER 上未占优，原文归因于规模仍有限，计划继续扩大。基线侧也有反例，CosyVoice2 在语音质量上占优但可控性低，Dia 在英文可控性尚可但稳定性差且中文主观分缺失，预训练 F5-TTS 虽相似度与可懂度强但不支持非言语生成。这些例外说明没有单模型在所有维度全面高于其他模型，选型需按是否需要中文与是否需要精确位置来判断。

### 语言偏置与时长切分假设，可复现边界与试听建议

当前结论建立在三个假设之上，一是检测阈值经简单观察确定而非最优，二是单标签简化评测回避了多标签重叠的复杂情形，三是时长多在 3 s 至 30 s 且 30 s 附近堆积源于预处理切分与 1 s 内合并。附录指出略超 30 s 的片段来自第三阶段把 1 s 内邻近非言语区与语音区合并以保持上下文，这解释了右侧小峰的成因。若部署长对白或多标签密集场景，位置精度与自然度尚未验证。

语言不平衡是最大局限，中文占绝大多数而英文仅占很小比例，原文明确归因于原始爬取以中文为主，而非流程本身只能处理中文。检测模型仅用英文训练仍能在中文测试上泛化，反而佐证了跨语言可扩展性，但生成与理解的英文评测样本仍少，结论外推需谨慎。来源集中于广播剧与喜剧及卡通，电影与有声书转化率虽高但绝对量小，场景覆盖仍有偏置。

工程选型上，合成沿用流匹配加 BigVGAN-v2 以覆盖多样声学，新词元用跨模态相似度文本编码器初始化以加速适配。推理部署的延迟与实时率及显存原文未披露，温度等采样超参缺值也不按惯例补充。复现前提上，数据集是否已公开尚无法确认，演示页是否可访问尚无法确认，代码是否开源原文未披露，微调权重是否提供下载原文未披露，系统不能视为开箱即用。建议用同一带标签文本分别驱动自家微调模型与基线模型对照试听，重点听标签声音是否出现及位置是否正确，不凭印象断言优劣。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧率及码率原文未披露，检测推理用 10 s 窗长与 5 s 步长，候选最短保留 0.3 s，能量低于 −35 dB 剔除，时长多集中于 3 s 至 30 s 且在 30 s 附近有堆积
- **训练与评测数据**：检测训练用 VocalSound 与 VGGSound 及 Nonspeech7k 与 AudioSet-Strong 与 ESC-50 拼接叠加合成，语音取 GigaSpeech M 子集约 1,000 小时，理解微调用英文三标签与中文三标签子集各训练 5 轮
- **算力与训练耗时**：检测模型在 8 张 NVIDIA H100 上训练 300 轮，每卡批大小为 64，语音合成与理解微调同样使用 8 张 NVIDIA H100，单条时延与整批耗时原文未披露
- **核心超参数与配置**：检测设查询数为 10 对应 10 种类型，编码器与解码器各 6 层，学习率为 1×10−4 量级并经 5% 预热加余弦退火，合成新词元用 1×10−4 而主干用 1×10−5，理解用 7.5×10−5
- **推理速度与部署开销**：检测推理为滑窗扫描加三重阈值过滤，合成采用完全非自回归流匹配加 BigVGAN-v2 声码器，延迟与实时率及显存原文未披露
- **开源产物与协议状态**：论文声明公开演示页与数据集并给出链接，本轮第三方核验显示链接可达但不能等同作者自托管，微调代码与权重发布状态原文未披露，复现需自备基线模型与声码器
- **附录与补充材料要点**：所给材料包含附录要点，覆盖检测超参细节与合成及理解微调配置，主观评分标准与标签计数及源分布，以及时间戳排序与最近语音区查找的算法描述

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：英文 Whisper 理解中 NVS(TSA)的 TPD 为 0.740，显著低于 CapSpeech 的 3.380 与 TBO 的 8.490，位置精度收益扎实。

- 核心优势：中文生成 IMOS 为 3.71 高于 TBO 的 3.48 与 SMIIP-NV 的 3.57，英文 IMOS 3.48 亦领先，指令跟随优势明确。

- 核心优势：统一帧级检测融合 wav2vec-bert 2.0 共 25 层特征与 6 层 Transformer 编解码查询机制，三测试切分帧级 F1 约 91% 支撑自动化标注。

- 主要短板：生成 CLAP 存在度上 NVS(TSA)英文 0.187 中文 0.179 均低于 SMIIP-NV 的 0.257 与 0.281，全面领先主张不成立。

- 主要短板：中文 Whisper 理解 TPD 为 1.110 高于 NVSpeech 对照的 0.904，且英文生成 WER 3.498% 差于 CapSpeech 的 2.791%，存在关键逆向组。

- 主要短板：贡献小节以 CLAP 0.110/0.100 与 IMOS 3.22/0.33 称超越最强基线，实为部分对照行且 0.33 量级有误，与表 2 极值矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
