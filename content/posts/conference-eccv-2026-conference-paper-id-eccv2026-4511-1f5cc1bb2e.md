---
title: "SpEmoC: A Balanced Speaker-Segment Multimodal Emotion Benchmark"
date: 2026-11-29
draft: false
description: "针对多模态情绪数据中性主导与跨片复用导致的少数情绪崩塌，论文以 306,544 个说话片段经阈值过滤与专家核验构建 30,000 个相对均衡的 SpEmoC 基准，使 EMOE 等模型的宏平均 F1 提升 30 个点以上并将不均衡差距收窄至 0.05 至 3.28，代价是英语影视域限定、人口分布仍偏斜且跨库绝对性能仍大幅衰减。"
tags: ["基准测试", "数据集", "数据集构建", "语音情感识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以说话片段与均衡标注改善多模态情绪识别的迁移稳定性"
paper_digest_original_title: "SpEmoC: A Balanced Speaker-Segment Multimodal Emotion Benchmark"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4511"
paper_digest_workbench_source_sha256: "c36afbcb10a17777e39dfac90b45bbd7b9228461e75f034d83fb6b918de8d5bf"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4511"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6281.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对多模态情绪数据中性主导与跨片复用导致的少数情绪崩塌，论文以 306,544 个说话片段经阈值过滤与专家核验构建 30,000 个相对均衡的 SpEmoC 基准，使 EMOE 等模型的宏平均 F1 提升 30 个点以上并将不均衡差距收窄至 0.05 至 3.28，代价是英语影视域限定、人口分布仍偏斜且跨库绝对性能仍大幅衰减。"
paper_digest_reader_sections: [{"heading":"中性主导与跨片复用为何让少数情绪难以被稳定识别","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 306,544 个原始片段到 30,000 个均衡样本的总体收缩思路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对话切分同步校验与三路提取如何保证时间对应","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"对数几率融合阈值过滤与专家投票如何实现相对均衡","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"均衡监督在域内跨库与低数据微调中带来哪些稳定收益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界复现核对与工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["CVPR Lab, Indian Institute of Technology Ropar, India"],"name":"Sania Bano"},{"affiliations":["Østfold University College, Norway"],"name":"Shahzad Ahmad"},{"affiliations":["CVPR Lab, Indian Institute of Technology Ropar, India"],"name":"Santosh Kumar Vipparthi"},{"affiliations":["Østfold University College, Norway"],"name":"Sukalpa Chanda"},{"affiliations":["CVPR Lab, SCSS, Trinity College Dublin, Ireland"],"name":"Subrahmanyam Murala"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"4772c94b388fc282492936ba9f95193c9c64d7f7b19218777fbceeadf6450e88","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f5cc1bb2e5ecf56c94dc288/citation.bib"},"citation.json":{"sha256":"db635a57adb6faf90a023a8490047b1dbf77989e0692ea109ed31f32d27e1d7c","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f5cc1bb2e5ecf56c94dc288/citation.json"},"citation.ris":{"sha256":"bce396fd08c410a6369a3c581597d2434eefe741a04b889fc2c384344f470ffa","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f5cc1bb2e5ecf56c94dc288/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9c67848ba975f78739158a3c8566493c109a6def2538d9180e4d0132b456311e","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f5cc1bb2e5ecf56c94dc288/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4511"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4511"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6281.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8999ff4e0f88a5c5ecb05553a1c689a4bf8324adb9f02376e48e710376c616f2"
paper_digest_api_reader_plan_sha256: "bb29d2e671e0d8bc12c5c6e4bd027f9dcdd8d88d9170d772a45793fca881286b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "77ee2e1359ab5888c217f7ef8e3b9d2b337931e0d1d7995be2e982bc5bdaae13"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0ac625f93fbce8ad6b8f96bb6c6c885963650621bf8b142dbbf512d28729e4db"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ac8d928a73140a95a06c5d9abe8b78d5b538e2938e479b726d681e128e5256a1"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "47658efa06aaa4543d7f08f99506a418fb4225c2c108674ca3470d2cb3539734"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 以说话片段与均衡标注改善多模态情绪识别的迁移稳定性

> 英文题目：*SpEmoC: A Balanced Speaker-Segment Multimodal Emotion Benchmark*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4511`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4511) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6281.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.3/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Sania Bano：CVPR Lab, Indian Institute of Technology Ropar, India
- Shahzad Ahmad：Østfold University College, Norway
- Santosh Kumar Vipparthi：CVPR Lab, Indian Institute of Technology Ropar, India
- Sukalpa Chanda：Østfold University College, Norway
- Subrahmanyam Murala：CVPR Lab, SCSS, Trinity College Dublin, Ireland

## 📌 核心摘要

**问题与瓶颈：** 口语对话情绪识别需从说话片段同步的视频、音频与文本信号中判别 7 种离散情绪，输入为 3 - 6 秒自然对话片段，输出为单主导情绪标签。现有 MELD 与 CAER 规模多在 13,000 条左右，Neutral 占比高达 34.7 % 至 48.1 %，而 Fear 与 Disgust 常仅占 1.9 % 至 5.5 %，模型易偏向多数类，在 MELD 与 CAER 上不均衡差距多为 6.48 至 23.31，且 Fear 与 Disgust 的 F1 常为 0.0。加之同一剧集角色跨划分复用，测试集并非真正未见，导致少数类建模与跨库泛化不稳定。

**核心思路与方法架构：** 与沿用任意切片、失衡分布并复用角色的已有基准不同，SpEmoC 保留 Ekman 7 类标签体系，改为以对话为中心的说话片段重建数据与划分为核心增量。从 3,100 部时长 ≥ 40 分钟的英文电影或剧集出发，Whisper 模型按词级时间戳切分出至少 12 词且以句末标点结尾的片段，同步抽取同窗口视频帧、FFmpeg 裁剪音频波形与转写文本，并以 YOLOv8 模型要求人脸在 ≥ 90 % 帧中可见，总量约 30 million 帧构成 306,544 个原始片段。对数几率融合将 DistilRoBERTa 模型文本对数几率与 Wav2Vec 2.0 模型音频对数几率经 Softmax 归一化后以 KL 散度惩罚项约束模态一致，取融合分数最大类为伪标签并以 Sigmoid 置信度过滤，再经中性阈值筛选至 50,000 条并由 20 位专家三票多数校验至 30,000 条均衡样本，最后按电影与系列级 70 % / 10 % / 20 % 划分训练、验证与测试，杜绝场景与演员泄漏。

**关键实验与核心代价：** 在 SpEmoC、MELD 与 CAER 的同协议域内评测中，EMOE 模型在 SpEmoC 上 W-F1 为 70.30、Macro-F1 为 70.25，高于其在 MELD 上的 59.04 与 38.19 及在 CAER 上的 36.52 与 15.54；TCL-MAP 模型在 SpEmoC 上为 73.67 与 73.34，高于在 MELD 上的 62.68 与 45.46 及在 CAER 上的 28.26 与 20.99。SpEmoC 上 5 个模型的不均衡差距为 0.05 至 3.28，明显低于 MELD 与 CAER 上的 6.48 至 23.31，且 Fear 与 Disgust 在 SpEmoC 上多为 36.00 至 71.13，而在另两库上常为 0.0。跨库直接迁移中 SpEmoC 训练模型保留非零少数类分数，SpEmoC 预训练后在 MELD 上微调 W-F1 从 59.04 变为 63.26，在 CAER 上从 36.52 变为 38.16，10 % 低数据下亦有提升。主要代价是 306,544 条经两步过滤仅保留 30,000 条，约 15 % 中性样本被有意保留，人口属性为视觉模型估计且经人工抽查，仍为近似值。

**适用边界与深读导览：** 结论成立于英文电影与剧集说话片段、人脸可见且 7 类单标签条件下，未覆盖多语种、自发对话、连续强度与多标签场景，也未验证部署端延迟与成本，数据集依 EULA 受限开放。欲深究对数几率融合公式与阈值筛选可查下方方法概述和架构，欲核对跨库与低数据细节可查下方实验结果。需注意正文称 SpEmoC 上差距均 ≤ 0.65，与表 4 中 MISA 的 3.28 和 EmotionCLIP 的 1.8 不符，以表 4 数值为准。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 中性主导与跨片复用为何让少数情绪难以被稳定识别

情绪在自然对话中同时经由面部表情、语音韵律与词语含义传递，相关应用包括共情交互、心理健康监测与人机协同，需要 3 路信息共同判断。论文把研究对象限定为说话片段，即围绕完整话语切出的 3 秒至 6 秒短视频，每段包含同步视频帧序列、音频波形与转写文本，输出为 7 种情绪中的一种主导标签。这种以话语为中心的切分避免了随意截窗，有助于保留完整语义与显性情绪意图，也为后续均衡设计提供明确输入形态。源视频共 3,100 部且每部时长不短于 40 分钟，全部片段合计对应约 30000000 帧，为多样表达提供了充足候选。

#### 多模态对象与已有数据的偏差

以 MELD 与 CAER 为代表的对话情绪数据呈现明显倾斜，MELD 训练集中中性占比达 47.2%，恐惧与厌恶各仅占 2.7% 左右，CAER 训练集中中性占比为 34.7%，恐惧仅占 3.9%。这种分布使模型长期缺少少数情绪的充分监督，模糊样本易被判为多数类，恐惧与厌恶在跨库时常跌至近零。两库规模均在 10000 条量级，MELD 含约 13,000 条来自同一情景剧的话语，CAER 含 13,201 个来自 79 档节目的视频片段，表达多样性受限，早期人工表演与棚内语料在多样性上更显不足。

同时部分数据在划分时复用同一剧集与同一演员，训练集与测试集存在场景与人物重叠，测试片段并非真正未见，泛化估计容易偏向乐观。论文指出切分策略、类别分布与模态对应方式会直接影响泛化稳定性与少数情绪表现，因而把矛盾定位为数据设计本身带来的稳定性缺失，而非单纯网络结构不足。这一判断决定了后续工作聚焦于更大规模、更均衡与更严格划分的基准构建，同步对应也因标注成本与时间对应缺失而难以扩展。

#### 均衡基准的总体思路

为此论文构建 SpEmoC 数据集，从 3,100 部英语电影与电视剧中抽取 306,544 个原始片段，再经多模态过滤与专家验证得到 30,000 个高质量精炼片段，覆盖愤怒、厌恶、恐惧、喜悦、悲伤、惊讶与中性共 7 类。数据涵盖戏剧、喜剧、恐怖、惊悚与爱情等多种类型与彩色和黑白格式，强调真实环境下的同步表达。切分要求每段至少 12 词并以终止标点结尾，人脸需在至少 90% 帧中可见，音视频时长偏差不超过 0.1 秒，从源头保证可懂度与时间对应。转写由语音识别模型给出词级时间戳，音频段以相同起止时刻裁剪，视觉、音频与文本由此落在同一窗口内。

标注分工上，文本模型读取转写内容，语音模型读取对应波形，两者各自给出 7 类情绪上的对数几率分布再融合为伪标签，视觉侧只核验人物与人脸是否持续可见而不直接参与情绪投票。自动标注后先按中性分数与人脸置信度筛除弱情绪片段，保留约 50,000 个候选，再交由 20 位标注人员按统一情绪定义独立判断，每段至少经 3 人复核并以多数表决定稿，模糊样本直接舍去，最终得到 30,000 个精炼片段。其中约 15% 的中性片段予以保留，以维持类别完整而不让弱情绪淹没少数类。这种安排让语言与声音共同约束标签一致性，视觉保证说话片段真实可见，人工复核纠正模型分歧，从而兼顾规模扩展与标签可靠。

划分上采用影片级策略，将完整影片分别归入训练 70%、验证 10% 与测试 20% 集合，同一系列续集与多集剧集不跨集合，从源头避免内容重叠。评价采用加权 F1 与宏平均 F1，前者反映整体准确水平，后者反映跨类别均衡程度，两者之差记为不均衡差距，方向为越低越均衡。所有对比在相同训练流程与相同来源级划分下进行，模型覆盖 MulT、MISA、EmotionCLIP、TCL-MAP 与 EMOE 共 5 种，后续跨库评测均采用直接测试而不做适配，少数据评测则检验预训练在标注不足时的迁移价值，这种设计使收益归因更偏向数据而非结构。

### 从 306,544 个原始片段到 30,000 个均衡样本的总体收缩思路

为把握从原始收集到最终评测的完整链条，可先看原图总览中从左至右的 5 个阶段。该图把数量收缩、阈值判断、人工核验与评测维度放在一条线上，沿箭头追踪有助于定位自动标注与人工清洗的分工，也能看清评测覆盖的迁移方向，避免把伪标签生成与质量门控混为一谈。下面结合图中各栏的标注条件解释每步输入输出。

[![原论文 Figure 1：Overview of SpEmoC construction and evaluation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-1.png)

*论文图 1：五阶段总览：从原始说话片段到均衡数据集与多维评测的收缩过程（原论文 Figure 1）。*

图中第一栏以胶片示意 306,544 个说话片段并用绿框标出人脸，第二栏并列视觉、文本与音频三项阈值判断并注明保留约 15% 中性片段后得到 50,000 个候选，第三栏以 3 位标注者投票示意每片段至少 3 人独立判断，第四栏以均衡柱状与人口示意得到 30,000 个最终片段，第五栏列出域内、跨库、低资源、类别不均衡、模态迁移与主干迁移 6 类评测。箭头方向始终从左向右，数量逐段收缩，判断条件逐段收紧。

与 MELD 与 CAER 相比，实质增量不在网络结构，而在数据规格与划分纪律。来源扩展至 3,100 部英语电影与剧集并覆盖戏剧、喜剧、恐怖、爱情等多类型与彩色黑白两种制式，片段围绕完整话语切分而非任意截窗，模态强调视听文同步，类别上通过过滤与人工清洗缓解中性主导，划分上要求同一影片及其续集或同一系列剧集只能进入训练、验证或测试中的一个集合，从根本上避免演员与场景泄漏。

信号层面，片段时长集中在 3 秒至 6 秒，全量约对应 30,000,000 帧以上，同步要求音频时长与视频起止时长之差不超过 0.10 秒，人脸需在至少 90% 帧中可见。文本来自 Whisper 词级转写，音频经 FFmpeg 按起止时间裁剪。原文未披露视频采样率、帧率、音频采样率与声道数等底层参数，复现时只能以时长与阈值条件为准，不宜自行假设固定张量形状。

### 对话切分同步校验与三路提取如何保证时间对应

自动标注的可靠性首先取决于切分与同步，只有话语边界完整且 3 路时间对应，后续情绪判断才有意义。阅读原图标注流程时可重点看 3 路如何分开提取又在何处汇合，以及人脸检测分支为何独立于标签融合之外，仅承担质量门控作用。这种分工决定了后续过滤阈值的含义，也解释了视觉信息在伪标签阶段不直接投票的原因。

[![原论文 Figure 4：SpEmoC construction and multimodal labeling pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-4.png)

*论文图 4：对话切分与三路同步提取及文本音频对数几率融合标注流程（原论文 Figure 4）。*

图中左侧从影片集合出发经对话切分得到 306,544 个 3 秒至 6 秒的说话片段，中间分出 3 条同步流，上方黄色文本框给出转写示例与对应符号，中间蓝色波形表示裁剪后的音频，下方多帧画面经 YOLOv8 输出人脸框与人体框并要求人脸检出不低于 90% 帧。右侧文本与音频各自的 7 维对数几率汇入基于对数几率的多模态融合模块，最终输出 7 个情绪标签中的得分首位。

切分阶段使用 Whisper 生成词级时间戳，仅当片段包含至少 12 个词且以句号、问号或感叹号结尾时才保留，以保证语言与情绪语境完整。每部时长不低于 40 分钟的影片产出若干片段，全库合计 306,544 个。提取片段多为 3 秒至 6 秒的短对话，通常只含一位主导说话人，但原文明确说明未做说话人日志或主动说话人检测，标签对应片段内主导情绪表达，多人重叠时的归属仍存在模糊空间。

提取后每片段分解为 3 路，视觉为同一时间窗的帧序列，文本为对应转写，音频为按起止时间裁剪的波形。同步校验比较音频时长与视频起止时长之差，要求不超过 0.10 秒，违例片段被重处理或剔除。人脸与人体检测在每帧运行 YOLOv8，用于验证可见人物存在。该阶段不训练新的情绪识别器，仅复用已有文本与语音预训练模型做推理式标注，视觉分支不参与标签投票。

### 对数几率融合阈值过滤与专家投票如何实现相对均衡

初始自动标注仍呈中性主导，直接训练会延续偏向。查看过滤前后柱状对比时可先比较中性柱高度落差，再看恐惧等矮柱是否被相对抬高，同时注意中间经 50,000 个候选再到 30,000 个成品的两步收缩含义。这种两步收缩把自动规则与人工判断分开，有助于区分阈值的作用与人工剔除模糊样本的作用。

[![原论文 Figure 5：Emotion class distribution before (blue) and after filtering (green).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-5.png)

*论文图 5：过滤前后类别计数对比：中性主导被大幅削弱的分布变化（原论文 Figure 5）。*

左侧蓝色柱显示过滤前愤怒 24,558 个、厌恶 33,300 个、恐惧 11,416 个、喜悦 17,434 个、悲伤 13,001 个、惊讶 23,623 个、中性高达 186,129 个，右侧绿色柱显示过滤后各柱回落到 2,282 个至 6,811 个之间，中性降至 4,023 个。两组分项合计分别约为 309,461 个与 29,855 个，与正文声称的 306,544 个与 30,000 个存在微小出入，原文如此报告，存在字面算术出入，原文未解释，但中性主导被大幅削弱的趋势明确。

过滤规则把文本与音频的中性对数几率经 S 形函数转为概率后与阈值比较，要求人脸置信不低于 0.90 且两路中性概率均低于 0.05，仅保留约 15% 中性片段以维持类别存在。阈值经人工试验确定并经性能分析验证，用于剔除情绪微弱片段。该步把候选池压缩至 50,000 个高质量片段，分布明显更平坦，为人工核验减轻负担。融合时利用完整 7 维分布而非仅取首位类别，并以散度惩罚抑制 2 模态分歧，系数为 0.50。

随后 20 名熟悉英语并经统一指南培训的专家独立审看视听文 3 模态，每片段至少 3 人标注并以多数表决定稿，标注者事先不知模型预测结果，标注一致性 Fleiss 系数达 0.62，属较好一致水平。模糊或不一致片段被丢弃，最终保留 30,000 个精炼样本。人口属性经视觉模型估计并经人工抽查，原文提醒受妆造与光照影响仅为近似，性别与族群分布仍以男性与西方群体为主，并非完全均衡。

### 均衡监督在域内跨库与低数据微调中带来哪些稳定收益与代价

#### 评测协议与类别计数起点

所有对比采用相同训练流程、优化设置与评价指标，划分均为来源级 70% 训练、10% 验证与 20% 测试，影片及其续集或系列剧集不跨集合，从源头阻断演员与场景复用。模型覆盖 MulT、MISA、EmotionCLIP、TCL-MAP 与 EMOE 共 5 种，指标为加权 F1、宏平均 F1 与逐类 F1，方向均为越高越好，差距 Δ 定义为加权 F1 减宏平均 F1，越低说明跨类越均衡。下表完整呈现三库在训练、验证与测试上的类别计数，可与后续性能差距对照阅读。

| Categories | MELD | CAER | SpEmoC (Ours) |
| --- | --- | --- | --- |
|  | Train Val Test | Train Val Test | Train Val Test |
| Anger Disgust Fear Joy Neutral Sadness Surprise | 1109 153 345 271 22 68 268 40 50 1743 163 402 4710 470 1256 683 111 208 1205 150 281 | 1136 162 325 500 71 145 358 51 102 1905 272 544 3202 457 915 1028 146 294 1093 157 315 | 3980 392 1271 4946 551 1298 2378 226 729 2506 340 578 2804 320 895 1612 195 474 3181 376 811 |

表中 MELD 训练集中性达 4,710 个而恐惧仅 268 个、厌恶仅 271 个，CAER 训练集中性为 3,202 个而恐惧为 358 个，SpEmoC 训练集各情绪在 1,612 个至 4,946 个之间，验证集与测试集同样相对分散。SpEmoC 训练、验证与测试合计为 21,407 个、2,400 个与 6,056 个，总和 29,863 个，与正文声称的 30,000 个存在微小出入，原文如此报告，存在字面算术出入，原文未解释，但相对均衡的结论不受影响。

#### 域内均衡收益与差距口径核对

为看清分布形状与性能形状的对应关系，可观察左侧类别占比雷达与右侧模型性能雷达。阅读时先看左侧中性角是否尖锐突出，再看右侧多边形是否接近均衡形状，注意不同颜色折线的内外关系在各角是否一致，不宜直接断言某条折线在所有角度均居外侧，具体数值应以原表为准。

[![原论文 Figure 2：(a) Emotion class distribution across train, validation, and test splits for SpEmoC, MELD \[20\],…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/633eb8d95a64/figure-2.png)

*论文图 2：三库类别占比雷达与 5 种模型在均衡集上各情绪表现的展开形状（原论文 Figure 2）。*

左侧 9 张小雷达中 MELD 与 CAER 均在中性方向形成尖角，MELD 测试集中性达 48.1%，CAER 各划分中性均为 34.7%，而 SpEmoC 3 个划分的多边形更接近均衡，厌恶占比甚至超过 20%。右侧大雷达中 TCL-MAP 与 EMOE 的多边形整体更靠外，MISA 与 MulT 在恐惧与厌恶角明显内收，但各角内外排序并不完全一致，具体峰值因图中数字重叠难以逐点辨认，应以原表数值为准。

域内主结果显示均衡监督带来大幅提升，EMOE 在 MELD 上宏平均 F1 为 38.19，在 CAER 上为 15.54，在 SpEmoC 上达 70.25，TCL-MAP 对应为 45.46、20.99 与 73.34，平均提升超过 30 个点。更关键的是差距 Δ 在 SpEmoC 上 5 个模型分别为 3.28、1.80、0.33、0.05 与 0.65，区间为 0.05 至 3.28。相对 MELD 与 CAER 动辄 6 至 23 的差距而言大幅收窄，而非绝对归零，少数情绪在 SpEmoC 上多达 36 至 71 的 F1，而在另两库常接近于 0。

同一域内格在不同表格中存在小数位差异，如 EMOE 在 SpEmoC 上的加权 F1 在主结果与跨库表中分别为 70.30 与 71.85，原文如此报告，存在字面算术出入，原文未解释，比较时以各自表格内相对排序为准。这种出入不改变跨模型排序，即 TCL-MAP 与 EMOE 仍明显高于另 3 种模型，但引用绝对值时需注明出处表格，避免跨表直接相减。

#### 跨库低数据与未胜出项

直接跨库指在一库训练后不经适配测另两库。MELD 与 CAER 互测常取得更高加权 F1，如 TCL-MAP 在 MELD 训练 CAER 测试上达 64.21，这反映两者共享中性主导偏向而分布更接近，并非泛化能力更强。SpEmoC 训练的模型在跨库加权 F1 上并未在所有方向占优，但恐惧与厌恶等少数情绪多保持非零 F1，而 MELD 或 CAER 训练的模型在跨库时这些类别常跌至 0，如 MulT 与 MISA 的多行出现 0.0，说明均衡监督保留了少数情绪的判别特征。

少数据微调显示 SpEmoC 预训练的迁移价值。在 MELD 上恐惧从 6.06 提升至 16.33，厌恶从 6.38 提升至 17.65，加权 F1 从 59.04 提升至 63.26，提升 4.22 个点，在 CAER 上加权 F1 从 36.52 提升至 38.16，提升 1.64 个点。仅用 10% 训练数据时增益最大，反向用 MELD 或 CAER 初始化微调 SpEmoC 也有约 1.17 至 1.54 个点的提升。必须指出未胜出项，SpEmoC 训练后在 MELD 测试上的加权 F1 如 MISA 仅 21.73，跨库绝对值仍大幅衰减，且原文未报告方差与置信区间。

### 适用边界复现核对与工程选型建议

该基准假设每片段存在单一主导情绪且可用 7 类离散标签覆盖，未建模混合情绪、强度连续变化与多标签共存。标注时未做说话人分离与主动说话人检测，默认片段内主导说话人的情绪即标签，在多人重叠或快速轮替时可能引入歧义。片段时长集中在 3 秒至 6 秒且要求至少 12 词并以终止标点结尾，虽保证了语义完整，也排除了过短或非完整话语，结论外推到更长对话时需谨慎。类别体系沿用基本情绪分类以便跨库可比，文本与音频共享同一情绪词表以保持跨模态一致。

#### 过滤验证与人群近似性

原始 306,544 个片段经中性分数阈值过滤与人脸存在校验后保留 50,000 个高质量片段，再经人工验证得到 30,000 个精炼样本。文本与音频分别由微调 DistilRoBERTa 与预训练 Wav2Vec 2.0 给出对数几率，经分布融合与散度约束生成伪标签，高中性分数与低人脸置信样本被剔除，仅保留约 15% 中性片段以维持平衡。人脸需在至少 90% 帧中可见，20 名专家按统一指南独立标注，每样本至少 3 人投票取多数，一致性达 Fleiss 系数 0.62，歧义样本直接舍弃。融合时两路分布先做归一化再相加取对数，并以散度惩罚抑制模态分歧，调节强度取 0.5，分歧越大则融合得分越低，从而奖励自信且一致的预测。

人口属性由视觉模型估计并经人工抽查，仍为近似值，易受妆造、光照与角色造型影响，性别与族群分布偏向男性与西方群体，不宜直接视为公平性已解决。年龄覆盖儿童至老年，族群与性别呈现多样但不均衡，这种近似性意味着公平性分析只能作为参考，跨人群部署前仍需在目标人群中复核少数情绪的召回差异，避免把分布偏差误读为模型能力差异。来源限定为英语对白且排除配音与字幕依赖内容，类型覆盖戏剧、喜剧、恐怖、惊悚与爱情等，黑白与彩色制式兼收，但语言与文化覆盖仍有边界。

#### 适用条件与使用边界

划分纪律与均衡分布的结论成立前提是离线整段输入与相同训练流程，跨库评测为直接测试无适配，与实际持续微调仍有距离。域内不均衡差距落入 0.05 至 3.28 区间，恐惧与厌恶多在 36 至 71 之间，跨库中 MELD 与 CAER 互测仍因分布相近而数值较高，SpEmoC 训练则退化更平缓。少数据微调显示 10% 标注下增益最明显，MELD 上恐惧由 6.06 升至 16.33、厌恶由 6.38 升至 17.65，加权 F1 由 59.04 升至 63.26，CAER 上也有约 1.64 的提升，说明均衡监督保留了可迁移的少数情绪特征。反向微调同样带来稳定增益，印证了均衡监督在域偏移下对少数情绪判别力的保留作用。

版权上限定为非商业研究用途并需经最终用户许可协议申请使用，文档强调使用边界与伦理保障，实现细节与划分清单主要在补充材料中展开。工程选型上，若目标是覆盖少数情绪的客服、陪伴或内容审核等场景，优先考虑以均衡数据预训练再在目标域微调，尤其在目标标注不足时收益更明显。若目标域本身中性主导且只关心整体加权 F1，直接在目标域训练可能数值更高，但少数情绪仍有崩塌风险，抽查时建议对照文本、音频韵律与面部表情是否一致，重点关注恐惧与厌恶样本在模态分歧时的置信变化。后续可向细粒度连续标注、多标签强度与大模型辅助标注扩展，并补充文化多样性、多语覆盖与自发对话内容。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：对话片段时长 3 秒至 6 秒，同步容差 0.10 秒，人脸存在要求至少 90% 帧可见，采样率、帧率与声道等原文未披露
- **训练与评测数据**：3,100 部英语电影与剧集的 306,544 个原始说话片段，精选 30,000 个均衡片段，覆盖 7 种情绪，影片级划分训练 70% 验证 10% 测试 20%，另以 MELD 与 CAER 做跨库评测
- **算力与训练耗时**：原文未披露训练所用计算设备型号数量与训练步数耗时
- **核心超参数与配置**：同步容差 0.10 秒，人脸阈值 0.90，文本与音频中性阈值 0.05，融合正则系数 0.50，20 名专家每片段至少 3 人多数表决，优化器与学习率等原文未披露
- **推理速度与部署开销**：原文未披露延迟、实时率、显存与参数量等推理开销
- **开源产物与协议状态**：原文给出项目页链接并说明经最终用户许可协议限非商业研究使用，代码权重数据是否可下载以原文仓库说明为准
- **附录与补充材料要点**：原文指向补充材料第一节主干变体、第二节中性类移除、第三节实现细节、第四节数据流程、第五节标注文件与第七节划分信息，正文未展开细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.3/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4511`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4511) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6281.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从3100部英文影视经Whisper对话切分与音视频同步校验构建306544个原始片段并以严格电影系列级划分防泄漏。

- 核心优势：EMOE与TCL-MAP在SpEmoC上Macro-F1达70.25与73.34且少数类Fear与Disgust达36.00至71.13远高于另两库常为0.0。

- 核心优势：20位专家经Ekman指南培训三票多数盲审达Fleiss κ=0.62并从50000条精炼至30000条均衡样本。

- 主要短板：正文称SpEmoC差距均≤0.65与表4中MISA的3.28和EmotionCLIP的1.8直接矛盾，且跨表同格数值多处出入以表格为准。

- 主要短板：中性与人脸阈值经人工试验确定且约15%中性保留较任意，全程未做说话人日志或活跃说话人检测。

- 主要短板：论文未提及代码权重数据集与演示链接且无可验证官方HTTPS资源URL，数据集仅依EULA受限承诺开放。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
