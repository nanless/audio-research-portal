---
title: "Unison: Harmonizing Motion, Speech, and Sound for Human-Centric Audio-Video Generation"
date: 2026-12-08
draft: false
description: "针对以人为中心视频中语音压制音效与动作音频失步问题，Unison 以语义引导的音频解耦与双向跨模态强制实现同步生成，在 1,000 人次平均名次中以 1.55 与 1.68 分获语声和谐与综合最优但以 1.92 在运动音频对齐上次于 LTX-2 的 1.89，且依赖转录文本与分离质量并缺乏完整延迟披露。"
tags: ["注意力机制", "流匹配", "多模态学习", "音视频生成", "语音合成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "动作语音音效如何走向同步的音视频生成"
paper_digest_original_title: "Unison: Harmonizing Motion, Speech, and Sound for Human-Centric Audio-Video Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4601"
paper_digest_workbench_source_sha256: "5c50962fdbda446d13067bed9b698ba53dff82a4f2feb977c2181474b5b8be4a"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4601"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6636.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对以人为中心视频中语音压制音效与动作音频失步问题，Unison 以语义引导的音频解耦与双向跨模态强制实现同步生成，在 1,000 人次平均名次中以 1.55 与 1.68 分获语声和谐与综合最优但以 1.92 在运动音频对齐上次于 LTX-2 的 1.89，且依赖转录文本与分离质量并缺乏完整延迟披露。"
paper_digest_reader_sections: [{"heading":"以人为中心视频中动作语音与音效为何难以同步","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支架构如何承接文本并分流视频与音频","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语义引导如何在音频内部解耦语音与音效","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双向跨模态强制如何用清晰模态引导含噪模态","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主观排序与定性对比揭示何种优势与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉各模块后保真度与同步性如何变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种前提下复现与选型才成立","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shihao Cheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiaxu Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Quanyue Song"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shansong Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Guo Zhi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiao-Lei Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chi Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xuelong Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhigang Tu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"daf602c6618e73eb6a47a9cc294800d48fa6f5ea46947200cdb1ce8ef47a74e2","url":"/audio-research-portal/client/papers/2026-12-08/conference-c5f3e4fe166f585afba59e82/citation.bib"},"citation.json":{"sha256":"c2f7340b3a7f6486530894cd191d69e09e733e02a8ddb1aacd02e3e301db5762","url":"/audio-research-portal/client/papers/2026-12-08/conference-c5f3e4fe166f585afba59e82/citation.json"},"citation.ris":{"sha256":"f380fb8102f9360ba2d530b1b84be3f9bade0fd4d5bbf094a9429597aa93e0f4","url":"/audio-research-portal/client/papers/2026-12-08/conference-c5f3e4fe166f585afba59e82/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b6062b1ce1c6470d8235024948ef32206f3eec5f8bbd6275fbd6c8e09760635b","url":"/audio-research-portal/client/papers/2026-12-08/conference-c5f3e4fe166f585afba59e82/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4601"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4601"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6636.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "311d33dfe904f5a1b5b0abcb40d30e8208ce5874c5bb25c2d57b5d3857688bf8"
paper_digest_api_reader_plan_sha256: "20fa18952c234fee4721061f262cea167a1618bf1202ed77d1aa6ad43fc613ff"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "92ea91661d32b1e582bb7fae6ec386a5b2070c58b9b0bf3449c89444a7acf54e"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e6be8cbc130c657e3adff68cb25cac4be399d67a08ba59cb6103ab30b22f4cf7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "78a9d4fe4e63a86dee9eb0b635ae1774cae8946a0aaf7db5981679aa0d7e57d8"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1576a17539c566fd1bf0f0845469d40f16ae40a80f0ee086ade04313ddbab940"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "899a3103b6cf7427b6a2d8d86ce5d48836a805a999447dc42609c00a58e4f343"
paper_digest_publication_view_derivation_sha256: "c456f58fd00cc5ffadcfa891c07faf59e5b2b748dce652c4c3ad97e3e3c878cc"
paper_digest_publication_view_article_sha256: "7a8ffcd342b0a9140c89bafece0679d4696dfa37012162d5f390ad56a56b3ff1"
---

# 📄 动作语音音效如何走向同步的音视频生成

> 英文题目：*Unison: Harmonizing Motion, Speech, and Sound for Human-Centric Audio-Video Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4601`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6636.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 3.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Shihao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Jiaxu Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Quanyue Song：机构信息未能从会议 PDF 纯文本可靠映射
- Shansong Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Guo Zhi：机构信息未能从会议 PDF 纯文本可靠映射
- Xiao-Lei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chi Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Xuelong Li：机构信息未能从会议 PDF 纯文本可靠映射
- Zhigang Tu：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 输入为描述性标题文本 κ 与转写文本 τ 及其平均池化语义向量 ca 与 cs，输出为 25 FPS 视频 ν 与包含语音和环境音效的音频 α，任务要求唇动、手势与声学事件在时间轴上对齐且语音不掩盖环境声。现有联合音视频生成多依赖隐式帧级交叉注意力，训练时缺乏显式同步目标，视频与音频分支使用相同去噪时刻，难以利用模态间不对称信息。论文指出两类失效因果，一是同一音频流内结构化语音在感知上掩蔽瞬态环境声，二是运动与音频仅靠架构交互而无训练期强制对应，导致口型、手势与声音起始点漂移。

**核心思路与方法架构：** 与最接近的细粒度交叉注意力基线相比，Unison 保留 Wan2.2-5B 视频分支与 MMAudio 音频分支的双分支加帧级双向交叉注意力，增量在于音频侧增加语音音效双流解耦与语义门控重组，训练侧增加去噪时刻解耦的双向强制与三阶段渐进课程。以街头艺人边弹吉他边演唱样本为例，标题与转写经 T5 与 Zipformer 等编码后，视频分支 29 层与音频分支 23 层以视频与音频隐变量互为查询交换信息，1 秒对应 25 帧视频与时间对齐的语音隐序列 hsp 和音效隐序列 hsfx，共享旋转位置编码时间索引并以可学习模态偏置区分双流。音频分支冻结与更新边界明确，联合训练时视频骨干冻结，仅优化音频分支与融合模块，推理采用 50 步流匹配采样与无分类器引导，离线生成整段音视频。

**关键实验与核心代价：** 在 1000 个 held-out 样本组成的 T2AV 与 TI2AV 评测上，论文报告 Unison 在感知质量与内容有用性等音频保真指标及词错率上领先最强可比基线，视觉纹理上 LTX-2 凭借约 4 倍参数的 19B 骨干略占优。组件消融显示完整模型感知质量 (Perceptual Quality, PQ ↑) 为 6.34，高于去除语义引导协调策略时的 6.12，同步指标去同步分数 (DeSync score, DS ↓) 为 0.08，优于去除跨模态强制时的 0.19，唇音同步指标 LSE-C (↑) 为 3.30，高于去除跨模态强制时的 3.02。40 样本乘 25 人的用户平均名次投票中，语音音效和谐度 Unison 为 1.55 优于 LTX-2 的 1.95，Gemini 一致性为 1.68 优于 LTX-2 的 2.05，而唇同步 1.86 次于 LTX-2 的 1.74，运动音频对齐 1.92 次于 LTX-2 的 1.89，呈两项第一与两项第二格局。人工排序与 Audiobox 美学等神经代理指标总体同向，但代理指标不能替代人工听测，且训练需 16 张 H100 且未报告延迟与吞吐实测。

**适用边界与深读导览：** 结论成立依赖于以人为中心且含清晰可见人脸的场景，因数据管线用唇部过滤算子加 SyncNet 只在人脸框内校验同步并过滤不同步片段与画外音，遮挡人脸、多人重叠与强混响等条件未单独验证。未覆盖实时流式部署与终端成本，19B 级基线的视觉纹理优势仍存在。原论文作者在 User Study 段关于运动音频对齐最高的表述与 Table 4 中 1.92 次于 1.89 的数值存在出入，应以表格为准。欲深究双流交互合并分裂循环与方向感知加权目标可查阅下文方法概述中对应公式与消融表，门控随层深与去噪进程的极化行为可对照门控分析与消融数值理解。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 以人为中心视频中动作语音与音效为何难以同步

以人为中心视频同时包含人体动作、语音解说与环境音效，三者时间特性差异显著。语音具有结构化音素序列并受唇动约束，音效多为瞬态冲击或持续纹理，动作则表现为帧级位移与手势节拍。现有联合生成模型多依赖隐式跨注意力传递信息，缺乏显式时间对应约束，容易出现语音压制音效、口型与声学起点漂移等问题，在边唱边演奏等场景尤为突出。

为直观把握两类失配与对应解法，可先浏览总览示意。该图自左至右依次呈现问题定义、中间双策略与右侧理想结果，箭头标明改进方向。沿波形颜色与文字标注观察，有助于理解后文音频解耦与跨模态强制两大模块的分工与衔接，建议先看左侧标注再对照右侧效果。

[![原论文 Figure 1：Overview of the key challenges and our approach.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6b56889ab950/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6b56889ab950/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：左侧两类失配中间双策略右侧和谐结果的总览示意（原论文 Figure 1）。*

该示意左侧用 6 帧钢琴演唱画面配合绿色语音与紫色音效波形，标出运动声音失配、语音声音失配与运动语音失配三处。其中黄色 Sing 与蓝色 Strike 交替出现，红色与蓝色方框强调干扰段。中间上部展示音频与视频去噪阶段由模糊到清晰的交叉引导，下部展示音频隐变量解耦成语音与声音分量再经门控融合。右侧给出 6 帧和谐结果，标注三处匹配，波形层级清晰。

原文将挑战归纳为音频内部干扰与跨模态失配两类。前者指语音与非语音音效在同一音频流中重叠，结构化语音在感知上遮蔽瞬态环境声。后者指动作与音频仅通过架构级跨注意力隐式交换信息，训练时缺乏同步目标，导致手势、唇动与声音起始点难以形成稳定对应，共同削弱沉浸感与真实感。

### 双分支架构如何承接文本并分流视频与音频

Unison 将文本提示映射为同步视听内容，输入为题头文本 \(\kappa\) 与转录文本 \(\tau\) 及其平均池化语义向量 \(c_a\) 与 \(c_s\)，输出为视频 \(\nu\) 与音频 \(\alpha\)。题头承载场景与声景描述，转录承载逐字发音内容，两类平均池化向量分别约束整体语义与语音细节，使语音与音效在生成源头即有不同依据，避免单文本混杂导致的层级塌缩。

框架采用双分支结构，视频分支基于 Wan2.2-5B 并包含 29 层，音频分支基于 MMAudio 并引入 Zipformer 以支持语音生成，共包含 23 层。2 分支通过帧级双向跨注意力互为查询，视频隐变量与音频隐变量彼此提供查询与键值，实现细粒度信息交换。该设计不依赖单向条件，而是让 2 模态在每一层保持可交互通道，为后续强制策略提供结构基础。

在实现层面，视频主干冻结而融合模块可训，使大规模视觉先验得以保留，同时让音频分支学习与之协调的声学分布。这种不对称更新既降低联合训练的优化风险，又避免视觉纹理被音频噪声干扰，是在有限算力下实现稳定对齐的关键取舍，也为渐进式解耦调度留出结构余量。

#### 词级唇动同步的三重约束

为实现词级唇动同步，原文从结构、数据与训练三方面施加约束。结构上跨注意力在 3 帧窗口内以步长 1 对齐，仅保留中间帧表征参与重建，既利用相邻帧连续运动，又避免窗口过大引入模糊。这种窄窗口保留策略使唇形开合与音素边界保持逐帧对应，尤其有助于爆破音与元音过渡的清晰呈现。

数据上引入唇部过滤算子，先检测人脸数量与位置，再仅在包围框内用 SyncNet 校验对齐。该做法自然滤除唇音不同步片段与画外音，避免无关语音污染视听对应关系。训练层面的双向跨模态强制则让较清晰模态引导较含噪模态，具体调度在训练小节详述，三者共同保证口型精度而非仅靠注意力隐式学习。

#### 两阶段训练与推理设置

训练分为两阶段，第一阶段训练音频分支，使用 4 张 H100，批量大小为 96，学习率为 1 × 10-4 并含 1,000 步线性预热，在 240,000 步与 270,000 步处以系数 0.1 衰减。第二阶段通过文本图像到音视频目标联合微调，使用 16 张 H100 与半精度及 ZeRO-2 优化，批量大小为 32，学习率为 2 × 10-5，仅更新音频分支与融合模块并冻结视频主干，阶段比例为 0.3、0.4 与 0.3，以渐进方式稳定多模态对齐。

推理采用 50 步流匹配采样器，分类器无关引导尺度为 6.0，以 25 FPS 生成视频。关于 1 秒信号的端到端张量流，原文未披露采样率、梅尔帧率与通道维度，无法给出每秒精确形状。仅能依据披露结构描述，双流张量沿序列维拼接为 2 倍长度后送入共享主干，复用相同旋转位置编码时间索引并加入模态偏置，出口处再拆分为独立轨迹，音频时间分辨率需待公开代码确认。

### 语义引导如何在音频内部解耦语音与音效

语音与音效结构差异是音频内部干扰的根源，Unison 因此采用语义引导协调策略，将生成解耦为独立语音流与音效流。音频分支在原有视频到音频主干上集成语音编码器以获得稳健语音生成能力，训练时用 Mel-Roformer 将混合音频分离为高保真语音与音效分量，编码为语音与音效真值隐变量并施加独立流匹配损失，两路损失相加构成双流监督，促使解耦表征保持独立且与视觉模态精确对应，避免频谱混叠与声源串扰。

解耦表征实现为双流张量，包含语音与音效两路，源音频被解耦并编码为时间对齐的语音序列与音效序列。在每一个变换块内，2 流先相互精炼再合并做全局建模，具体将两路隐变量沿序列维拼接为 2 倍长度，复用相同旋转位置编码时间索引以保证时间同步，并加入模态可学习偏置以区分身份。2 倍长度序列经共享变换主干统一建模，既捕捉跨分量依赖，又通过偏置保持身份可分，避免语义混淆。共享主干处理后再沿序列维拆分回独立轨迹，形成交互合并拆分循环，使 2 流共享全局上下文又保留各自结构特性。

#### 交互精炼的双向注意力

双向音频跨注意力 Bi-ACA 负责层级特征交互，在多个解码层执行双向跨注意力。跨注意力以层归一化后查询与对方键值形式注入上下文，遵循标准多头跨注意力机制。单个语音或音效流在与视频令牌交互时可能缺乏充分声学依据，而音频到音频的相互先验可提供一致支撑，使合成的分量不仅与视觉对齐，而且在声学上彼此协调，防止孤立映射导致的保真度退化。语义先验来自转录与题头，跨流精炼与全局建模交替进行，因而清晰度与一致性可兼顾。

语义条件门控 SCG 进一步调节跨流更新强度，避免无约束注入带来音素退化。转录与题头序列经平均池化得到全局语义向量，再经多层感知机与 S 形激活函数预测两路门控系数，取值在 0 到 1 之间。这些系数充当语义阀门，依据内容显著性过滤信息流，使语音纯度与环境层次可按语义自适应平衡，实现可控重组而非固定比例混合。门控随内容变化而开合，显著内容优先通过，次要干扰则被抑制。

#### 语义门控与功能互补

在解说主导场景中，门控降低语音侧系数以屏蔽音效干扰，保护语音纯度，在复杂声景如音乐表演中放大跨流影响以丰富非语音声学细节。这种内容自适应调节使瞬态与持续声均可感知，既缓解语音主导，又保留细微环境声。随着去噪推进与层级加深，门控分化逐渐增强，浅层保持均衡以形成粗结构，深层趋于极化以实现语义精炼。高噪声阶段两路取值居中，内容结晶后分歧加大，从而抑制串扰。

实例层面门控呈现内容自适应，体育解说中解说流系数为 0.62，音效流系数为 0.38，既约束高音量人声对关键声学线索的遮蔽，又保留体育场氛围的高频瞬态与人群欢呼。音频侧消融主要改变保真度而视频质量基本不受影响，证实其模块化特性，交互合并拆分提供共享上下文而不混淆身份，为跨模态同步提供清晰的音频基础。双流监督与门控协同使语音可懂度与环境层次得以兼得。

### 双向跨模态强制如何用清晰模态引导含噪模态

以往方法在训练时对 2 模态采用相同时间步，模型难以利用去噪不对称性，仅靠架构级跨注意力隐式对齐。Unison 将视频与音频去噪时间步解耦，每次迭代独立采样视频时间步与音频时间步并映射到 0 到 1 区间，允许 2 模态经历不同噪声水平，从而迫使噪声较大一方更多依赖另一方的跨模态条件，形成双向引导，强化时间依赖。

为理解解耦时间步如何转化为损失加权与课程推进，可先查看强制策略示意。该图左侧为双分支预测目标，中间为自适应权重合成，右侧为随训练进程的三阶段演进。注意时间步符号与权重箭头方向，以及同步到独立过渡的斜线划分，沿从左至右顺序可看清引导回路的形成过程。

[![原论文 Figure 3：Bidirectional Cross-Modal Forcing strategy for audio-visual alignment.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d1d9df04105a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d1d9df04105a/figure-2.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：解耦去噪时间步与自适应损失加权的双向强制训练示意（原论文 Figure 3）。*

该示意左侧视频分支与音频分支分别标注各自时间步，输出视频损失与音频损失并对照视频音频目标。中间自适应权重框显示视频权重上调而音频权重下调，合成总损失为加权和。右侧以独立采样概率对比最大步数，划分同步、部分独立与完全独立 3 段，深浅方块与双向箭头表示模态间由对齐到交叉引导的依赖变化，斜线强调渐进过渡。

方向指示由时间步大小决定，音频更清晰时视频为被引导方，反之亦然。权重以引导强度 0.5 调节，并约束时间步差值不超过 0.25 以防极端噪声差距。联合目标为加权视频流匹配损失与加权语音音效损失之和，课程按 0.3、0.4 与 0.3 比例经历同步预热、增量解耦与完全独立三阶段，自第二阶段起启用方向感知加权，逐步引入复杂噪声配置。

### 主观排序与定性对比揭示何种优势与代价

评测在 1,000 个保留样本上进行，标注由 Gemini 提供，覆盖文本到音视频与图文到音视频两种设置。视频侧采用审美分数与身份一致性，音频侧采用感知质量与内容有用性，并用 Mel-Roformer 分离人声后以 Whisper-large-v3 计算词错率。跨模态一致性采用语义相似与唇音同步及时间偏移等指标衡量，数值越低表示排序越靠前，该设置同时考察主观排序与自动评分的一致性。

下表为原文 Table 4 的用户研究结果，40 个样本乘以 25 位参与者共得到 1,000 个人次平均名次，数值越低表示排序越靠前。比较覆盖 UniAVGen、MOVA、LTX-2 与 Unison 在唇同步、语声和谐、运动音频对齐与综合评分四列的表现，可判断主观偏好差异。该表呈现带数字的用户排序结果，保留全部 4 种方法与四列指标，用于支撑主观评价结论，并为后续定性对比提供参照。

| Method | Lip-sync↓ | Speech-Sound Motion-Audio Gemini Harmony↓ | Speech-Sound Motion-Audio Gemini Align.↓ | Speech-Sound Motion-Audio Gemini Score↓ |
| --- | --- | --- | --- | --- |
| UniAVGen | 3.51 | 3.45 | 3.42 | 3.48 |
| MOVA | 2.58 | 2.77 | 2.89 | 2.48 |
| LTX-2 | 1.74 | 1.95 | 1.89 | 2.05 |
| Unison | 1.86 | 1.55 | 1.92 | 1.68 |

原表数值表明，Unison 在语声和谐列与综合列数值最低，分别为 1.55 与 1.68，在唇同步列与运动音频对齐列位列第二。LTX-2 在唇同步列与运动音频对齐列数值最低，分别为 1.74 与 1.89。UniAVGen 四列数值最高，MOVA 居中，呈现一致的排序梯度。原文正文曾表述在两项居首，与原表运动音频对齐列存在差异，此处以原表数值为准，体现以证据为准的判断。

为对照定性现象，可查看两组场景的基线对比。该图左侧为雨中吉他弹唱，右侧为列车自拍独白，每种方法各配 3 帧画面与两条波形，绿色对应语音，紫色对应音效。左侧场景考验歌声与伴奏及雨声的共存，右侧场景考验独白与列车环境声的平衡，红色标注提示缺失与漂移问题。沿行对比可观察层级延续性差异，为理解数值差异提供直观依据。

[![原论文 Figure 4：Qualitative comparison between Unison and the state-of-the-art methods, including Universe-1 \[40\],…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5689e2ba050d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5689e2ba050d/figure-3.png)

> **图片来源：** 原论文 PDF 第 11 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：雨中吉他演唱与列车自拍两场景下四种方法视频与波形对比（原论文 Figure 4）。*

该图显示 Universe-1 与 UniAVGen 在吉他场景仅保留绿色语音波形，紫色音效近乎缺失，并标出缺失声音。MOVA 虽呈现双层波形但紫色段微弱，列车场景出现语义失配、身份漂移与发音不准等标注。Unison 在两场景均保留清晰绿色语音与延续紫色音效，伴奏与环境声未被压制，口型与波形包络对应更紧凑，体现分层建模对层级平衡的作用。

### 去掉各模块后保真度与同步性如何变化

消融围绕 4 个核心模块与 3 种训练课程展开，报告视频质量、音频保真与同步 3 类指标。视频质量用 VA，音频保真用 PQ，同步用 LSE-C 越高越好与 DeSync 越低越好。完整版在四项上为 4.02、6.34、3.30 与 0.08，可作为比较基准，缺失项均导致不同模式退化，且音频侧与跨模态侧呈现互补分工。

去掉语义引导协调后 PQ 由 6.34 降至 6.12，LSE-C 降至 3.08，DeSync 升至 0.15，降幅最大。去掉双向音频跨注意力后为 4.00、6.20、3.18 与 0.11，去掉语义门控后为 4.01、6.21、3.22 与 0.10，三者 VA 保持在 3.99 至 4.01，证实音频侧模块化。去掉跨模态强制后 VA 降至 3.91，DeSync 升至 0.19，LSE-C 降至 3.02，为最差对齐，说明视频分支亦受益于音频引导。

训练课程上全程同步基线为 3.90、6.10、3.12 与 0.17，全程独立无预热为 3.95、6.18、3.28 与 0.14，渐进式强制达最优 4.02、6.34、3.30 与 0.08。同步约束阻止利用去噪不对称，独立无预热则因噪声差距突变导致优化不稳，LSE-C 停留在 3.28，三阶段过渡兼顾稳定与精度，验证课程必要性。

为理解门控如何实现内容自适应，可查看门控行为分析。该图含层深、去噪进程与实例类别三幅子图，纵轴均为门控值，横轴分别为层索引、去噪进度与语义类别。注意蓝色语音门控与红色音效门控的分离趋势及 3 组均值柱状高度，有助于建立调节直觉。

[![原论文 Figure 8：Analysis of SCG gate behavior. (a) Layer-wise: gate polarization increases with model depth.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/cfa2cccf0f56/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/cfa2cccf0f56/figure-7.png)

*论文图 7：语义门控值随层深去噪进程与语义类别变化的定量分析（原论文 Figure 8）。*

像素显示浅层两门控约 0.5 均衡，深层分别走向约 0.22 与 0.75 以上，呈现极化。去噪由含噪到清晰过程中分歧扩大，语音主导与声音主导曲线均分离。实例均值中语音主导组为 0.28 与 0.71，均衡组为 0.48 与 0.52，声音主导组为 0.68 与 0.32，证实门控随内容动态再平衡，高频瞬态得以保留，而非固定偏置。

### 在何种前提下复现与选型才成立

该结论成立依赖多项前提。输入需同时提供题头文本与转录文本及其池化语义，缺一则门控失去依据，转录缺失时语音细节无约束，题头缺失时声景语义无来源。架构层在 3 帧窗口内对齐特征且步长为 1，恢复时仅保留中间帧表征以实现词级唇音同步。数据清洗依赖人脸检测与 SyncNet 框内校验，先检测人脸数量与位置，再仅在框内验证对齐，多人遮挡或侧脸可能漏检，唇音不同步片段与画外音的滤除效果随之下降。音频监督依赖 Mel-Roformer 分离质量，若分离残留串扰，双流真值本身即含偏差，保真度上限随之受限，不可视为无条件最优。

训练覆盖虽广但评测范围有限。联合训练汇聚多人像与声景数据集，音频分支还纳入语音、音效、音乐与演唱数据，经自动化处理流程精炼后，最终形成约 2,000,000 个同步视听片段并超过 3,000 小时，以及 50,000,000 个高质量音频段并超过 130,000 小时。评测仅用 1,000 个留出样本并以 Gemini 提供真值标注，难以覆盖长时生成、强混响多说话人与极低信噪比街景，跨域推广需谨慎。开放部分与内部语音的分布差异亦会影响复现效果。

客观指标分为 3 类，视频侧关注审美与身份一致性，前者衡量艺术连贯性，后者衡量帧间人物稳定，音频侧关注感知质量、内容可用性与词错率，其中词错率先分离人声再由大词汇识别模型计算，跨模态关注语义一致性、唇音同步与时间偏移，分别覆盖音频文本、视频文本、音频视频相似度以及口型与起音绝对偏移。3 类分数共同衡量保真度与同步精度，避免单一分数掩盖模态失衡，评测时需结合听感与口型对照，不可仅凭一项最优断言整体最优。

#### 评价指标与代价缺口

评价维度覆盖视频审美、身份一致性、音频感知质量与内容可用性，以及词错率、语义一致性与唇音同步等多项分数。推理代价仅披露 50 步采样、引导尺度为 6.0 与 25 FPS（每秒帧数），未披露延迟、实时率与显存占用，神经代理分数与人工听感之间可能存在背离。用户研究仅用 40 个样本与 25 名参与者形成 1,000 个人次平均名次，数值越小越好，评价覆盖唇音同步、语音音效协调与动作音频对齐并辅以模型打分，但未报告方差与置信区间，难以判断细微差异的显著性。

#### 复现核对与选型建议

复现核对上原文称代码与模型将在接收后公开，但本次未发现可验证链接，不可视为已公开。开放数据集包括 OpenHumanVid、HDTF、VFHQ、CelebV-Text、VGGSound、YouTube-8M、AudioSet、WavCaps、VidMuse 与 Yue，内部语音数据未开放。第一阶段用 4 张 H100 且批量为 96，学习率为 1×10 的负 4 次方并经 1,000 步线性预热，在 240,000 步与 270,000 步分步衰减，第二阶段用 16 张 H100 且批量为 32，学习率为 2×10 的负 5 次方并冻结视频主干，仅更新音频分支与融合模块中的双向跨注意力与归一化层，阶段比例为 0.3、0.4 与 0.3，复现时需严格对应冻结范围与调度比例。

选型上若场景需兼顾解说与环境声层级，Unison 的解耦与门控更具优势，可在保持语音可懂度的同时保留浪声、掌声与引擎声等细节。若追求极致画面纹理，LTX-2 以约 4 倍参数在视觉审美上略占优，但可能压制音效。原文未提供试听页，应用时应以补充材料中的样例对照波形与口型，并在目标领域复测词错率与同步分数后再做部署决策，避免跨域直接推广。两类方案的取舍取决于语音清晰度、环境丰富度与画面纹理的优先级排序。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频以 25 FPS 生成，推理采用 50 步流匹配采样器，引导尺度为 6.0，采样率与梅尔帧率等音频信号规格原文未披露
- **训练与评测数据**：联合训练约 2,000,000 个音视频片段超 3,000 小时与 50,000,000 个音频段超 130,000 小时，含 OpenHumanVid 与 HDTF 等，评测为 1,000 个保留样本
- **算力与训练耗时**：第一阶段用 4 张 NVIDIA H100，第二阶段用 16 张 H100 并采用 bf16 与 ZeRO-2，仅微调音频分支与融合模块并冻结视频主干
- **核心超参数与配置**：第一阶段学习率 1e-4 与 1,000 步预热，第二阶段学习率 2e-5，时间步差上限 0.25，引导强度 0.5，阶段比例为 0.3 与 0.4 与 0.3
- **推理速度与部署开销**：推理为 50 步采样与 25 FPS 视频，延迟实时率显存占用与完整参数量原文未披露，视频主干为 5B 量级，对照 LTX-2 为 19B 量级
- **开源产物与协议状态**：原文称代码与模型将在接收后公开，本次未发现可验证公开链接，不可视为已公开，内部语音数据未开放，开放集以论文所列为准
- **附录与补充材料要点**：原文提及补充材料含更全面评测，附录证明补充消融许可限制与失效案例等细节原文未披露，需以正文与补充材料为准

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 3.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4601`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6636.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留Wan2.2-5B视频分支与MMAudio音频分支并新增语音音效双流解耦与语义门控重组机制完整可验证。

- 核心优势：完整模型与四个去除变体的直接消融显示PQ从6.34降至6.12与DS从0.08升至0.19功能互补明确。

- 核心优势：40样本乘25人共1000票用户排序在语音音效和谐度1.55与Gemini一致性1.68两列居首。

- 主要短板：原论文作者在User Study段称运动音频对齐最高与Table 4中1.92次于LTX-2的1.89居第二存在表文出入。

- 主要短板：评测未报告统计显著性且用户研究缺置信区间与盲测协议，Gemini标注可能引入代理偏差。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
