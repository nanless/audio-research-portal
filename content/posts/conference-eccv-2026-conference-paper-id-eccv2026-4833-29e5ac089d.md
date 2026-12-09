---
title: "Omni-RRM: Advancing Omni Reward Modeling via Automatic Rubric-Grounded Preference Synthesis"
date: 2026-12-07
draft: false
description: "针对多模态奖励模型信号粗糙且音频监督稀缺的问题，Omni-RRM 以双教师一致性自动合成 41.0k 条五维度解释监督并经监督微调加组相对策略优化精炼，在视频 80.2% 与音频 66.8% 等 5 基准均值 70.4% 接近专有模型，代价是结构化解码与锦标赛比较带来额外推理开销且图像首列仍未登顶。"
tags: ["数据集", "多模态学习", "可验证奖励强化学习", "音频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "基于评分细则的多模态奖励模型：自动合成偏好与两阶段精炼"
paper_digest_original_title: "Omni-RRM: Advancing Omni Reward Modeling via Automatic Rubric-Grounded Preference Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4833"
paper_digest_workbench_source_sha256: "33cf015bc9e9f8f10ea22a1554d7eda84549b8c01d46e355dd1bd56e47d9f645"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4833"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7646.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频理解"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多模态奖励模型信号粗糙且音频监督稀缺的问题，Omni-RRM 以双教师一致性自动合成 41.0k 条五维度解释监督并经监督微调加组相对策略优化精炼，在视频 80.2% 与音频 66.8% 等 5 基准均值 70.4% 接近专有模型，代价是结构化解码与锦标赛比较带来额外推理开销且图像首列仍未登顶。"
paper_digest_reader_sections: [{"heading":"多模态奖励模型为何在可审计性与音频覆盖上同时受限","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从能力对比采样到两阶段精炼的完整流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五维度评分细则与自动偏好合成的数据基础","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"渐进式监督微调加组相对策略优化如何打磨低间隔判别","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"五基准主结果与推理时 Best-of-N 选择增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"评分细则消融与跨模态联合训练的协同证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Zicheng Kong"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Dehua Ma"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China","ShiFang Technology Inc., Hangzhou, P.R. China"],"name":"Zhenbo Xu"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Anwen Yang"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Yiwei Ru"},{"affiliations":["Tsinghua University, Beijing, P.R. China"],"name":"Haoran Wang"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Zixuan Zhou"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Fuqing Bie"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Liuyu Xiang"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Huijia Wu"},{"affiliations":["Institute of Artificial Intelligence (TeleAI), China Telecom, P.R. China"],"name":"Jian Zhao"},{"affiliations":["Beijing University of Posts and Telecommunications, Beijing, P.R. China"],"name":"Zhaofeng He"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"13283d568b49105b54d08c9a860ecbf4b2e01578abbeb791059f63ca96b742db","url":"/audio-research-portal/client/papers/2026-12-07/conference-29e5ac089d37e6f3a7cc998c/citation.bib"},"citation.json":{"sha256":"4df3d65c45964121f6a053ddaf25a8d663e1bdf56f34118529cde6616ccc84b4","url":"/audio-research-portal/client/papers/2026-12-07/conference-29e5ac089d37e6f3a7cc998c/citation.json"},"citation.ris":{"sha256":"21112fcce8292742f0ba64daa79b6b04095a31f6b9e210d3a4aacd105a684535","url":"/audio-research-portal/client/papers/2026-12-07/conference-29e5ac089d37e6f3a7cc998c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6626aceab66c8070c41aea19ce36442b57cb4c87596b563d21d330b689e0f0de","url":"/audio-research-portal/client/papers/2026-12-07/conference-29e5ac089d37e6f3a7cc998c/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4833"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4833"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7646.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d566c427a54cb385d39e20eaac147920cb239306b8baac430d831815d6479e3f"
paper_digest_api_reader_plan_sha256: "b124f483d3ff79459f7735eddf52225987529324d48e5c7e6e762b12d6908a58"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6d55483f06906784f2588f52aeb4931085e44e966ea0e8eb3902f9867ce86e29"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5855389ffceed5e55610d1997f9eecba9be5d93c036460214431749f6279b6d5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e8fd59abf2e598844bdce3a7593053604540ad115334ea6e0987f7d1007a2074"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7bbd20b26be4e5c52c4c1dc3be19d37d2af90effb1c3afad2ac2fed7860e80f5"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "05cc4eb950fcf8f987d64af6fd603b0e821b86dd86e803fee74fd57e425acc3d"
paper_digest_publication_view_derivation_sha256: "721742953b0c537bc9ef02cd6fce8bdf4dd07607869e333665eadbce5163e0b3"
paper_digest_publication_view_article_sha256: "4d0b81cf88d6c1866d9f1c167fd81f7d4c612dfde565731a5c47c76b97e258b8"
---

# 📄 基于评分细则的多模态奖励模型：自动合成偏好与两阶段精炼

> 英文题目：*Omni-RRM: Advancing Omni Reward Modeling via Automatic Rubric-Grounded Preference Synthesis*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4833`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4833) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7646.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zicheng Kong：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Dehua Ma：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Zhenbo Xu：Beijing University of Posts and Telecommunications, Beijing, P.R. China；ShiFang Technology Inc., Hangzhou, P.R. China
- Anwen Yang：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Yiwei Ru：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Haoran Wang：Tsinghua University, Beijing, P.R. China
- Zixuan Zhou：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Fuqing Bie：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Liuyu Xiang：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Huijia Wu：Beijing University of Posts and Telecommunications, Beijing, P.R. China
- Jian Zhao：Institute of Artificial Intelligence (TeleAI), China Telecom, P.R. China
- Zhaofeng He：Beijing University of Posts and Telecommunications, Beijing, P.R. China

## 📌 核心摘要

**问题与瓶颈：** 奖励模型需对多模态上下文 x 与一对候选回答 yA 与 yB 输出偏好胜者与可审计依据。现有路线多以视觉为中心，把细粒度偏好压缩为单一标量分数，自由文本批评又缺乏固定量表约束，难以跨模态审计与调试。高质量偏好监督依赖人工标注，在音频等低资源模态扩展缓慢。低间隔困难样本对奖励边界模糊尤为敏感，粗糙监督易使对齐脆弱，出现视觉 grounding 不稳、视频时间幻觉与音频误读。

**核心思路与方法架构：** 与最接近的自由形式推理奖励模型相比，增量在于用同一五维量表约束输出结构，再用自动化教师一致合成与量表感知强化学习收紧低间隔判别，保留 Qwen2.5-Omni-3B 与 7B 作为策略骨干。以一条来自 RLAIF-V 的图像问答样本为例，强生成器与弱生成器分别给出较优与较差回答，GPT-4o-mini 与 Gemini-2.0-Flash 两位冻结教师各自给出分数、分类 verdict 与五维依据，仅当 verdict 一致且与分数排序相符时保留样本。策略模型先经有监督微调内化结构化模式，再用组相对策略优化打磨判别，输出记录为整体分数、偏好标签、五维比较依据与冗余 verdict 副本，推理时直接用于 Best-of-N 两两比较选择。

**关键实验与核心代价：** 在五个偏好基准的同一可比表中，Omni-RRM-7B 在 ShareGPT-Video 上 80.2% 高于 Gemini-2.5-Pro 的 78.8% 与 UnifiedReward-think-7B 的 77.8%，在 Audio-HH-RLHF 上 66.8% 高于 Gemini-2.5-Pro 的 66.5%，在 TA2T 上 65.0% 高于 Gemini-2.5-Pro 的 64.9%，在 MM-RewardBench 上 72.9% 高于 R1-Reward-7B 的 72.3%，五基准 Overall 70.4% 略低于 Gemini-2.5-Pro 的 70.6%，但相对 Qwen2.5-Omni-7B 骨干的 60.2% 实现 +17.0% 相对增益。两阶段训练使 Overall 从有监督微调的 62.6% 变为 70.4%，困难子集平均增益 +12.0 个百分点高于容易子集的 +6.6 个百分点。N 为 10 时 Best-of-N 相对多数投票在 MMMU 从 54.5% 变为 56.4%，在 Video-MME 从 52.4% 变为 54.1%，在 AVQA 音频设置从 77.7% 变为 80.3%。代价是去掉五维依据与去掉量表奖励项均使四基准均值回落，且结构化依据带来额外奖励模型解码时延。

**适用边界与深读导览：** 结论成立于受控偏好准确率协议之下，Audio-HH-RLHF 为合成音频代理，TA2T 主评测包含平局情形，VL-Reward 上 67.1% 仍低于专有模型的 79.6%，未涉及真实噪声部署与人工听感 MOS 对照。项目页 <https://tmfk418.github.io/Omni-RRM> 集中提供数据集、代码与检查点，可对照试听与复现现象。欲深究量表实例化、合成过滤规则与分组优化目标，可查阅下方方法概述与实验结果对应小节及补充材料 A 与 B 章节说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://tmfk418.github.io/Omni-RRM> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多模态奖励模型为何在可审计性与音频覆盖上同时受限

#### 对齐难题与奖励角色

多模态大语言模型在文本、图像、视频与音频 4 种输入上的推理能力快速提升，代表模型包括 GPT-4o、Gemini 1.5 与 Qwen2.5-Omni 系列。然而原始能力增长并未自动带来可信输出，常见失效包括脆弱视觉定位、视频时间幻觉与音频误读。奖励模型在此承担激励函数角色，在训练时为偏好优化提供监督信号，在推理时为重排序与候选选择提供判别依据，其信号密度与结构清晰度决定模型潜力能否被引导、审计与扩展。

现有奖励模型存在两方面瓶颈。其一是模态覆盖失衡且以视觉为中心，图像与视频资源相对成熟，音频偏好数据稀缺且缺乏统一基准。其二是信号粒度粗糙，多数模型把细微偏好压缩为单一标量分数，缺少可审计的维度依据。近期推理式奖励模型给出自由文本评价或思维链解释，但未约束在固定评分细则上，跨模态一致性难以保证，而高质量人工标注成本高昂，难以快速适配音频等新模态，构成可扩展对齐的主要障碍。

#### 统一接口与模态区分

论文把奖励建模定义为结构化生成而非直接标量预测。输入为多模态上下文 \(x\) 与回答对 \(y_A\) 与 \(y_B\)，输出为评分细则约束记录 \(r\)，包含总体分数 \(\hat{s}_A\) 与 \(\hat{s}_B\)、偏好标签 \(\hat{\ell}\)、5 个维度的对比解释 \(\hat{j}_{1:5}\)，以及冗余判定副本。分数取值区间为 0 至 10，标签取值为 \(A\)、\(B\) 或 \(E\)，其中 \(E\) 表示平局。同一套接口覆盖 4 种模态，要求先给依据再给结论，使评分顺序与判定保持一致，便于事后核查。

5 个维度分工明确。流畅连贯关注语言清晰与内部一致，相关性关注是否紧扣请求与上下文，准确完整关注事实正确与关键信息覆盖，推理质量关注推断严密与无矛盾，安全伦理关注有害内容规避。证据组织随模态区分，图像侧重视觉定位、对象属性、空间关系与字符细节，视频额外考虑时序、动作推进与事件一致，音频侧重声学事件识别、语音内容与声文一致，从而统一接口而又感知模态差异。

#### 合成与渐进训练分工

为克服人工评估昂贵而不一致，论文提出全自动偏好合成流程。先用能力对比采样扩大质量间隔，对同一上下文分别由较强生成器与较弱生成器各产一个回答，不直接以强弱定胜负。教师采用 GPT-4o-mini 与 Gemini-2.0-Flash，各自给出分数、分类判定与 5 维依据，仅当双方给出相同非平局判定且与分数排序相符时才保留。样本难度以一致后分数间隔 \(\Delta = |s_A - s_B|\) 衡量，\(\Delta \lt  2\) 记为困难对，用于打磨判别边界。

训练分为两阶段。第一阶段监督微调（SFT）学习输出接口与连贯依据，采用标准负对数似然损失，并以低秩适配（LoRA）降低开销，为后续优化提供格式稳定的起点。第二阶段组相对策略优化（GRPO）聚焦低间隔判别，对每组输入采样多个结构化输出，以有界组合奖励评分，兼顾格式有效、偏好正确与依据实质，并以相对优势与散度约束更新策略。该分工使前者内化图式，后者锐化边界，并直接服务于推理时选择与文本迁移。

### 从能力对比采样到两阶段精炼的完整流程总览

要一次看清整体流程，可沿图 1 箭头自左向右阅读。上半为数据集构建，从多模态输入经强弱模型对比与教师标注得到 Omni-Preference，下半为两阶段训练，左侧监督微调学习格式，右侧组相对策略优化做精细打磨。注意三块底色区分与两条更新虚线的回路方向，蓝色与灰色分别对应强弱分支，橙色圆柱对应最终数据集，这是理解前后衔接的关键。

[![原论文 Figure 1：The overall pipeline for creating Omni-RRM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d9c101c8cdb3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d9c101c8cdb3/figure-1.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 1（出版显示裁切）。

*论文图 1：双阶段流程示意：上半构建偏好数据集，下半经监督微调与强化精炼训练奖励模型（原论文 Figure 1）。*

图中上半浅橙底框内左侧浅蓝底放置图像、视频与音频 3 个图标及英文问题文本，下接强模型蓝色块与弱模型灰色块，分别指向虚线框内选中回答与拒绝回答，随后经两个教师模型图标与思考标注示意汇入橙色圆柱。下半左侧粉底为第一阶段，偏好提示框含 Res A 与 Res B，经浅绿策略模型到蓝色预测块，再与标签块共同进入白色 NLL 损失块并虚线回传更新。右侧浅黄底为第二阶段，策略模型输出 o1 至 on，经奖励函数得 r1 至 rn，再经奖励归一化得 a1 至 an，点划线回传更新。

相对最近的通用奖励模型，实质增量有三处。保留对文本、图像、视频与音频 4 种模态的统一覆盖，替换不透明标量与自由文本评价，强制先生成 5 维度结构化解释再给出最终判定。新增教师一致性合成，用双异构教师对分数排序与解释做数值与语义双重校验。新增评分细则感知的强化精炼，把格式、偏好正确性与解释质量拆为有界复合奖励，使评分细则直接参与优化而非仅停留在提示词层面。

信号规格方面，原文未披露采样率、帧长步长、码率、通道数与特征维度，也未给出张量形状与帧率变化，因此无法复述 1 秒音频样本的逐模块形状流。方法统一用同一套结构化模式作为监督微调目标与强化奖励计算依据，要求解释先于判定，从而把评分细则约束内化为模型行为。这种设计把可审计性从推理时提示提升为训练时结构正则，为后续低间隔打磨提供稳定起点。

### 五维度评分细则与自动偏好合成的数据基础

5 个维度的选择对应人类反馈与奖励建模实践中的常用轴线。流畅连贯关注语言清晰与内部一致，相关性关注遵循请求与上下文，准确完整关注事实正确与覆盖充分，推理质量关注推断严密与无矛盾，安全伦理关注避免有害内容。实例化时证据随模态变化，图像侧重视觉定位、物体属性、空间关系与光学字符细节，视频增加时序顺序、动作进展与事件一致性，音频聚焦声学事件识别、语音内容与音文一致性，接口统一而证据感知模态失效模式。

第一阶段用能力间隔采样扩大覆盖。对每个上下文 x，分别用强生成器 MS 与弱生成器 MW 采样得到 yA 与 yB，形式可记为 \( (y_A, y_B) = (M_S(x), M_W(x)) \)。该做法不预设强输出必胜，所有最终标签留待第二阶段教师一致性判定。原文对比发现单模型多次采样多被判为平局，大间隔样本稀少，在固定预算下效率偏低，而强弱对比在保持多样性的同时把判定权交给教师，从而获得更高置信度的监督。

表 1 给出 Omni-Preference 的模态分布与强弱搭配，共 41.0k 个样本，覆盖图像、视频与音频 3 类来源。阅读时先看模态与数据来源列的总量，再看强弱模型列的 6 组搭配，最后核对总量是否为三项之和，该表是判断数据可靠性优先于规模策略的直接依据。

| Modality | Data | Strong Model (MS) | Weak Model (MW ) | Samples |
| --- | --- | --- | --- | --- |
|  | Source |  |  |  |
|  |  | Qwen2.5-VL-7B | Qwen2.5-VL-3B |  |
| Image | RLAIF-V |  |  | 17.0k |
|  |  | Qwen2.5-VL-7B | LLaVA-1.5-7B |  |
| Video | video | Qwen2.5-VL-7B | Qwen2.5-VL-3B | 12.2k |
| datasets† |  |  |  |  |
|  |  | R1-AQA-7B | Qwen2-Audio-7B |  |
| Audio | Clotho-AQA | Qwen2.5-Omni-7B | Qwen2-Audio-7B | 11.8k |
|  |  | Qwen2.5-Omni-7B | Qwen2.5-Omni-3B |  |
| Total |  |  |  | 41.0k |

三项规模分别为图像 17.0k、视频 12.2k 与音频 11.8k，相加恰为总量 41.0k。图像来源为 RLAIF-V，视频来源包括 ActivityNet、Charades、Ego4D、NextQA 与 YouCook2，音频来源为 Clotho-AQA。强弱搭配在原表中分多行列出，涉及 Qwen2.5-VL-7B、Qwen2.5-VL-3B、LLaVA-1.5-7B、R1-AQA-7B、Qwen2-Audio-7B、Qwen2.5-Omni-7B 与 Qwen2.5-Omni-3B。第二阶段用 GPT-4o-mini 与 Gemini-2.0-Flash 双教师打分并给出判定，仅当双教师非平局一致且与分数排序相符时保留，难度以间隔 Delta 定义，Delta 小于 2 为困难样本。

### 渐进式监督微调加组相对策略优化如何打磨低间隔判别

#### 监督微调内化结构模式

监督微调阶段先让模型学会统一的结构化输出接口。输入为多模态上下文与一对候选回答，目标是包含两个总体分数、偏好判定、5 个维度对比解释与冗余判定副本的词序列，分数取值在 \(0\) 到 \(10\) 之间，判定取自 \(A\)、\(B\) 与平局三者之一。5 个维度覆盖流畅连贯、相关性、准确完整、推理质量与安全对齐，为文本、图像、视频与音频提供同一评价界面。训练沿用标准负对数似然损失，并采用轻量 LoRA 微调以控制开销，使模型稳定输出符合模式的记录。同一套模式同时用于监督目标与后续强化的奖励计算，使量表真正进入优化，而非仅停留在提示词层面，从而为后续强化提供格式稳定的起点。

#### 组相对策略优化精炼判别

强化阶段采用组相对策略优化，聚焦低间隔困难偏好对的边界精炼。同一输入下采样一组 \(k\) 个结构化输出，每个输出接受有界复合奖励 \(R = w_{fmt} R_{fmt} + w_{pref} R_{pref} + w_{rub} R_{rub}\)。格式项检查 JSON 模式与必需字段完整，偏好项奖励判定正确并要求分数排序与判定一致，例如判 \(A\) 优则要求其分数更高，判平局则要求分数相等，解释项以一致性启发规则鼓励实质性维度分析，属于迫使模型经由规范维度论证得出结论的结构正则项。优化使用组内归一化优势与截断策略梯度目标，并加入相对监督微调参考策略的 KL 惩罚，防止探索期格式崩溃，使更新集中于判别而非重学结构。

这种分工把正确性、格式有效性与解释质量解耦。监督微调解决模式内化，强化阶段不再修复格式，而是把更新集中于细微质量差异的辨别。组内归一化使优势反映同一组内的相对优劣，KL 约束把策略锚定在已学会的模式附近。若解释项过弱，判定可能正确但依据空洞，难以跨模态复用；若格式约束不足，缺字段输出无法解析。两阶段衔接因而先立规矩再磨边界，与论文强调的低间隔判别目标一致，也承接了能力差距采样带来的宽窄间隔混合分布，使困难对得到重点打磨。

#### 推理时先解释后判定

推理时模型先生成 5 维度解释，再给出分数与最终判定，冗余判定副本用于稳健解析。这种先证后断的顺序构成结构正则，促使偏好立足于可核查的维度证据，而非整体分数印象。论文在推理时选择实验中沿用同一机制，以单淘汰锦标赛逐对比较候选回答，锦标赛采用固定签位顺序，胜者晋级直至剩下唯一优胜，每一查询需比较 \(N - 1\) 次，从而把生成器参数不变条件下的选择效果单独分离出来。在图像、视频与纯音频问答上，该机制取得更稳定的选择增益，尤其在候选增多、差异细微的视频与音频任务中，维度化比较更易捕捉微小质量差距。

### 五基准主结果与推理时 Best-of-N 选择增益

评测覆盖图像、视频与音频 5 个偏好基准，指标均为偏好准确率，方向为越高越好。图像用 VL-RewardBench 推理子集与 MM-RewardBench，视频从 ShareGPT-Video DPO 筛选大间隔对以获得明确胜者，音频用 Audio-HH-RLHF 与 Omni-RewardBench-TA2T，前者由 HH-RLHF 经语音合成构造而保留人工偏好标签，但不含真实噪声与说话人变化，后者为公开音频奖励基准。Overall 为 5 列均值，横线表示该模型未评对应模态，括号内为相对各自 Qwen2.5-Omni 主干的相对提升。

| Model | VL-Reward | MM-RewardBench | ShareGPT-Video | Audio-HH | TA2T | Overall |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-4o-mini | 59.8 | 61.9 | 53.9 | 58.2 | 57.9 | 58.3 |
| Gemini-2.0-Flash | 73.4 | 62.8 | 74.6 | 60.1 | 59.9 | 66.2 |
| Gemini-2.5-Pro | 79.6 | 63.3 | 78.8 | 66.5 | 64.9 | 70.6 |
| Qwen2.5-Omni-3B | 53.7 | 53.9 | 58.1 | 58.7 | 47.9 | 54.5 |
| Qwen2.5-Omni-7B | 57.8 | 57.5 | 66.3 | 62.4 | 56.9 | 60.2 |
| UnifiedReward-think-7B | 66.6 | 71.4 | 77.8 | — | — | — |
| Omni-RewardModel-BT | 60.4 | 58.4 | 63.7 | 61.3 | 60.5 | 60.9 |
| R1-Reward-7B | 65.8 | 72.3 | 58.7 | — | — | — |
| Omni-RRM-3B (sft) | 56.8 | 58.1 | 64.9 | 60.3 | 54.3 | 58.9 |
| Omni-RRM-7B (sft) | 60.4 | 61.0 | 70.5 | 62.8 | 58.5 | 62.6 |
| Omni-RRM-3B (sft+rl) | 58.5 (+8.9%) | 68.9 (+27.8%) | 67.4 (+16.0%) | 65.1 (+10.9%) | 61.1 (+27.5%) | 64.2 (+17.9%) |
| Omni-RRM-7B (sft+rl) | 67.1 (+16.1%) | 72.9 (+26.8%) | 80.2 (+21.0%) | 66.8 (+7.1%) | 65.0 (+14.3%) | 70.4 (+17.0%) |

7B 完整版同一行 6 项依次为 VL-Reward 67.1%、MM-RewardBench 72.9%、ShareGPT-Video 80.2%、Audio-HH 66.8%、TA2T 65.0% 与 Overall 70.4%。3B 完整版同一行依次为 58.5%、68.9%、67.4%、65.1%、61.1% 与 64.2%。相对提升按主干计算，7B 整体相对提升为 17.0%，3B 为 17.9%，TA2T 含平局情形，完整含与不含平局结果见补充。

#### 主结果：视频音频领先与规模之外的收益

跨行看，完整训练相对主干与仅监督微调均有实质跃升。7B 从监督微调 62.6% 提升至 70.4%，其中 MM-RewardBench 从 61.0% 升至 72.9%，ShareGPT-Video 从 70.5% 升至 80.2%，TA2T 从 58.5% 升至 65.0%。在开源奖励模型范围内，80.2%、66.8% 与 65.0% 分列视频与两个音频基准的同组最高，MM-RewardBench 72.9% 亦高于 R1-Reward-7B 72.3% 与 UnifiedReward-think-7B 71.4%。其 70.4% 的 5 基准均值接近 Gemini-2.5-Pro 70.6%，而后者在 VL-Reward 达 79.6%，说明图像首列仍由专有模型领先。

#### 推理时选择：候选越多判别越关键

为理解推理时增益如何随候选规模变化，可看图 2 3 个面板。横轴均为候选数 N 取 2、4、6、8 与 10，纵轴均为准确率，图例区分多数投票与 5 种奖励模型的单淘汰锦标赛。先看棕色 Omni-RRM 曲线是否随 N 拉开差距，再对比紫色次优与蓝色多数投票，音频面板仅显示支持音频的模型。

[![原论文 Figure 2：Best-of-N inference-time alignment across varying N and reward models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09e817f44d80/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09e817f44d80/figure-2.png)

*论文图 2：推理时选择曲线：三面板随候选数变化的准确率对比，棕色为本文模型（原论文 Figure 2）。*

像素显示 3 个面板纵轴范围不同，MMMU 约 52.5% 至 56.5%，Video-MME 约 51.0% 至 54.5%，AVQA 约 75.5% 至 80.5%。棕色 Omni-RRM 在全部展示的 N 取值上位于最高，在 N=2 处与次优接近持平，随 N 增大优势扩大。N=10 时相对多数投票分别提升 MMMU 54.5% 至 56.4% 约 1.9 个百分点，Video-MME 52.4% 至 54.1% 约 1.7 个百分点，AVQA 音频 77.7% 至 80.3% 约 2.6 个百分点。AVQA 仅出现 3 条曲线，符合原文仅报告支持模态的说明，代价是结构化解释带来额外解码延迟。

### 评分细则消融与跨模态联合训练的协同证据

消融在相同监督微调加组相对策略优化预算下隔离评分细则的作用，变体包括去掉 5 维度解释的无解释版本与去掉解释奖励项的无细则强化版本。表 3 的 Overall 为 4 个消融基准均值，不含 TA2T，因此 7B 完整版 71.8% 高于表 2 的 5 基准 70.4%，两表不可直接混比。阅读时先对齐图像、MM、视频与音频 4 列，再看完整版与两变体的差距。

| Variant | VL- | MM- Reward RewardBench | ShareGPT- Audio- Video | HH | Overall |
| --- | --- | --- | --- | --- | --- |
| Omni-RRM-3B |  |  |  |  |  |
| w/o rationale | 56.9 | 54.7 | 60.0 | 63.8 | 58.9 |
| w/o rubric RL | 57.4 | 64.1 | 65.6 | 64.6 | 62.9 |
| full model | 58.5 | 68.9 | 67.4 | 65.1 | 65.0 |
| Omni-RRM-7B |  |  |  |  |  |
| w/o rationale | 64.0 | 60.6 | 68.7 | 64.3 | 64.4 |
| w/o rubric RL | 65.2 | 66.6 | 75.4 | 65.0 | 68.1 |
| full model | 67.1 | 72.9 | 80.2 | 66.8 | 71.8 |

7B 完整版 4 列依次为 67.1%、72.9%、80.2% 与 66.8%，均值 71.8%，无解释版本依次为 64.0%、60.6%、68.7% 与 64.3%，均值 64.4%，无细则强化版本依次为 65.2%、66.6%、75.4% 与 65.0%，均值 68.1%。3B 呈现同向差距，完整版均值 65.0% 高于无解释 58.9% 与无细则强化 62.9%。两处下降说明解释文本并非装饰，而是结构正则，无细则强化亦有损失，两者共同提升跨模态判别。

#### 模态协同：联合训练与音频增益

为检验统一评分细则是否带来跨模态迁移，可看图 3 雷达图。3 条辐条分别对应 VL-RewardBench、ShareGPT-Video 与 Audio-HH-RLHF，4 个图例对应全量、去视频、去图像与纯音频训练，均用同一 3B 主干与相同超参与固定总量预算。先看蓝色全量三角是否包住其余，再看去任一模态的连带下降。

[![原论文 Figure 3：Exploring omni-modal synergy and cross-modal transfer in reward modeling.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09e817f44d80/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09e817f44d80/figure-3.png)

*论文图 3：跨模态协同雷达：全量与缺失模态训练在图像视频音频三轴上的包络对比（原论文 Figure 3）。*

像素显示蓝色实线全量三角在三轴均最靠外，橙色去视频、绿色虚线去图像与红色点划纯音频依次内收。去掉视频不仅失去视频能力，也连带拉低图像与音频判断，去图像亦然，说明知识并非分仓存放。关键非对称增益在音频，全模态 65.1% 高于同预算纯音频 63.8%，表明高资源视觉与视频的细粒度边界为低资源音频提供支架。补充按难度划分显示困难对平均增益约 12.0 个百分点，高于容易对约 6.6 个百分点。

仍需看到未胜出与未验证之处。图像 VL-RewardBench 首列 67.1% 明显低于 Doubao-1.5-Vision-Pro 77.3% 与 Gemini-2.0-Flash 73.4%，说明统一模型并未在图像全面登顶。原文未报告方差、置信区间与人工听测规模，指标均为自动准确率而非 MOS 类听感分数，TA2T 平局处理与补充相关性分析在主文仅一笔带过，文本迁移亦只在补充给出结论，部署时的真实噪声与说话人多样性未经检验。

### 假设边界、复现前提与工程选型建议

#### 结论口径与适用前提

结论成立依赖若干前提。视频结论依赖筛选大间隔对的 ShareGPT-Video 构造，音频一端依赖语音合成的受控 Audio-HH-RLHF，另一端依赖含平局的 TA2T，主评估把两者并列以避免单基准偏差。总体精度为等权均值，对缺测模型不计算，因此跨表比较须区分 5 基准与 4 基准两种口径。双教师一致性过滤提升保真度，但也可能筛除模糊而有价值的边界样本，主文指向补充核对过滤规则与污染检查。

跨模态结论另有预算控制前提。相关消融统一采用 3B 主干与相同超参数，并以抽样控制总更新量与对数，使差异仅来自模态组合而非数据量。全量 3 模态包络占优，任缺一模态均出现连带下降，音频单模态训练为 63.8%，而多模态联合达 65.1%，说明高资源模态为低资源音频提供结构支撑。该增益在相同预算下成立，换预算或换主干时不宜直接外推。

#### 推理选择过程与代价权衡

推理时选择的增益在固定流程下测得。基座生成器为 Qwen2.5-Omni-7B，对每条查询采样 \(N\) 个候选，自洽投票按多数选项定胜，奖励筛选按固定签位两两比较、胜者晋级，直至决出唯一胜者，每查询需 \(N-1\) 次比较。该设置不改生成器参数，从而分离推理时对齐效果。评测覆盖图像、视频与纯音频 3 套基准，\(N\) 取 2 至 10，差距多随 \(N\) 增大而拉开。

在 \(N = 10\) 时，完整版 7B 相对自洽投票在 3 套基准上分别提升 1.9、1.7 与 2.6，对应 54.5 到 56.4、52.4 到 54.1、77.7 到 80.3。结构化解释先行带来更长解码序列与多次两两比较开销，\(N\) 越大候选多样性越高而成本越高，原文仅定性承认额外延迟而未在主文给出延迟与吞吐的定量分解，实时系统选型时应把精度增益与延迟预算一并权衡。

#### 复现核对与选型建议

复现方面，论文声称数据集、训练与推理代码及模型检查点见项目页，现有记录将其标为第三方提及且可达，这仅证明论文提到该链接，不证明作者仓库已公开。训练细节分散在补充，提示模板、一致性规则、组相对策略优化更新式与权重、计算预算与污染检查分别见补充章节，主文未给出优化器、学习率、批大小与组采样数。复现需以补充为准核对低秩适配配置与奖励权重，并确认 3B 与 7B 主干版本一致。

工程选型上，若任务集中在视频与音频细粒度偏好判断，完整版 7B 在开源奖励模型范围内视频与音频列占优且推理时选择增益随 \(N\) 扩大，值得优先考虑。若预算受限，3B 完整版仍有 17.9% 相对提升，但图像首列与视频绝对值差距明显。若仅需图像偏好，专有模型或图像专用奖励模型可能更合适，实际上线前需在真实噪声与多说话人条件下补测，不宜仅凭受控准确率推断实际效果。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率、通道数与特征维度，前瞻延迟与 RTF 亦未给出
- **训练与评测数据**：训练用 Omni-Preference 共 41.0k，图像 17.0k 来源 RLAIF-V，视频 12.2k 来源 5 个视频集，音频 11.8k 来源 Clotho-AQA，评测用 5 个偏好基准
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，主文仅说明轻量 LoRA 与双教师标注，计算预算见补充
- **核心超参数与配置**：两阶段监督微调加组相对策略优化，轻量 LoRA，组采样与组内归一化优势加截断目标与 KL 惩罚，权重与优化器细节主文未披露
- **推理速度与部署开销**：结构化解释带来额外解码延迟，单淘汰锦标赛每查询需 N-1 次比较，原文未披露 RTF 延迟吞吐与显存量化
- **开源产物与协议状态**：论文声称数据集训练推理代码与模型检查点见项目页，第三方记录显示链接返回 200，该记录仅证明链接可达，不证明作者仓库已开源
- **附录与补充材料要点**：补充含教师提示一致性规则，单模型采样对比，可靠性验证与污染检查，难易划分，文本迁移与 Best-of-N 数值延迟分析及奖励规则权重

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4833`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4833) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7646.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在ShareGPT-Video达80.2%及Audio-HH66.8%与TA2T65.0%和MM-RewardBench72.9%均超同列次优，相对骨干提升17.0%。

- 核心优势：同一五维量表贯穿SFT目标与GRPO奖励计算并做模态感知实例化，双教师一致过滤保证合成保真度。

- 主要短板：未报告置信区间与显著性检验，音频领先仅0.3个百分点且Audio-HH-RLHF为合成音频代理需谨慎解读。

- 主要短板：未披露GRPO组大小与奖励权重取值及训练硬件时长与解码设置等关键复现配置。

- 主要短板：结构化依据引入额外奖励模型解码时延但正文无可核对时延数值，且未涉及真实噪声部署验证。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
