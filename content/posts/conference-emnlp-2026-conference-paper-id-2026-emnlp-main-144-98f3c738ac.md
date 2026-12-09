---
title: "Audio-Reward-R1: Reasoning Reward Model for Unified Audio Understanding and Generation"
date: 2026-11-30
draft: false
description: "针对音频理解与音频生成两类偏好判断缺乏可解释推理的问题，本文提出先做分维度分析再做二选一决断的 Audio-Reward-R1 ，经冷启动模仿与可验证奖励强化后在评测集上取得理解任务 87.90% 与生成任务 80.10% 的 F-score ，代价是依赖预设固定维度且暂无人工听测验证。"
tags: ["基准测试", "可验证奖励强化学习", "音频生成", "音频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "推理驱动的统一音频奖励模型"
paper_digest_original_title: "Audio-Reward-R1: Reasoning Reward Model for Unified Audio Understanding and Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.144"
paper_digest_workbench_source_sha256: "02c173b801310ddd63c3d7d48af90d05dfd45eee322ee46fb06828af3fd98a08"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.144/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.144.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频理解与音频生成两类偏好判断缺乏可解释推理的问题，本文提出先做分维度分析再做二选一决断的 Audio-Reward-R1 ，经冷启动模仿与可验证奖励强化后在评测集上取得理解任务 87.90% 与生成任务 80.10% 的 F-score ，代价是依赖预设固定维度且暂无人工听测验证。"
paper_digest_reader_sections: [{"heading":"音频偏好判断为何需要可解释的推理过程","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一奖励模型的全景与两阶段训练流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"推理增强数据集如何保证维度与整体一致","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冷启动模仿与可验证奖励强化如何衔接","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"理解与生成偏好上准确率与公平性核验","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据配比与测试时采样带来何种变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现条件与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tencent Inc."],"name":"Hao Gu"},{"affiliations":["Tencent Inc."],"name":"Xiaocheng Yang"},{"affiliations":["Department of Automation, Tsinghua University"],"name":"Jinyang Wu"},{"affiliations":["University of Chinese Academy of Sciences"],"name":"Hongbo Zhao"},{"affiliations":["Tencent Inc."],"name":"Yunzhe Hao"},{"affiliations":["Tencent Inc."],"name":"Songcheng Xu"},{"affiliations":["Tencent Inc."],"name":"Ye Bai"},{"affiliations":["Tencent Inc."],"name":"Zhao You"},{"affiliations":["Tencent Inc."],"name":"Shidong Shang"}]
paper_digest_abstract_sha256: "3e408bb8ed13c1a423577cf4e5e0e805f5bb715a212da8728699f5cbde589f44"
paper_digest_sidecars: {"citation.bib":{"sha256":"a9e4b0f6206549a4bb4827a8065c064e0551af07ee7e173ea8351d9ff732467d","url":"/audio-research-portal/client/papers/2026-11-30/conference-98f3c738acafdd64050153b0/citation.bib"},"citation.json":{"sha256":"87a4b5d4e7b982c42aeab3c3fd4855bf6226d8f2b84e020260f7a731d2408128","url":"/audio-research-portal/client/papers/2026-11-30/conference-98f3c738acafdd64050153b0/citation.json"},"citation.ris":{"sha256":"e7e3ccaa586adbb52c01308a08142438e21c95f848512ccb5e8c93d8b3042fa6","url":"/audio-research-portal/client/papers/2026-11-30/conference-98f3c738acafdd64050153b0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2ac521e93aa9ecda919a82bf9120d5803ee6c77cf47d0e52d89ebecb1a8338dc","url":"/audio-research-portal/client/papers/2026-11-30/conference-98f3c738acafdd64050153b0/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.144"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.144"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.144"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.144/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.144.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "097e58372fc77074bae8cc75855e0cc7a4176f56c47d184ce4d0fcb53013f17c"
paper_digest_api_reader_plan_sha256: "ddc529e79e5a83fb98b736e4faf8e6ccca36d56e0e48e13c8a21e737048f5275"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "db4fcbaf39cfd642585356027e4f649f9e774e3f36d54e26625f273099511006"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "71916e909e5d3622440739bdc5caf1aa92909cfa4a08695cf9e6562def722b8b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6d5fe23afef6958140b9d81853e3a7a797adbbafaa5f087278749eb8006cb87a"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "329f3085bcdc37cc78324ace34321fc39b9ad722029e091e115e6724645031ce"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 推理驱动的统一音频奖励模型

> 英文题目：*Audio-Reward-R1: Reasoning Reward Model for Unified Audio Understanding and Generation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.144`
> DOI：`10.18653/v1/2026.emnlp-main.144`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.144/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.144.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 8.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hao Gu：Tencent Inc.
- Xiaocheng Yang：Tencent Inc.
- Jinyang Wu：Department of Automation, Tsinghua University
- Hongbo Zhao：University of Chinese Academy of Sciences
- Yunzhe Hao：Tencent Inc.
- Songcheng Xu：Tencent Inc.
- Ye Bai：Tencent Inc.
- Zhao You：Tencent Inc.
- Shidong Shang：Tencent Inc.

## 📌 核心摘要

**问题与瓶颈：** 音频理解偏好以音频片段加问题为输入，需比较两段文本回答的优劣，音频生成偏好以文本提示为输入，需比较两段生成音频的优劣。现有音频奖励建模多用提示工程输出标量分数或排序，或用轻量奖励头直接回归分数，缺少可核查的中间推理，难以解释判断依据。已有推理式奖励工作多局限于语音自然度或音频质量等窄场景，且常把标准答案直接喂给教师模型生成解释，易形成事后辩解，维度推理与最终判断之间缺乏一致性约束。

**核心思路与方法架构：** 与最接近的单任务直接打分基线相比，增量在于统一音频理解偏好与音频生成偏好的维度级结构化推理，并以冷启动监督微调加可验证奖励强化学习两阶段训练。对单条样本，模型接收上下文加两个候选的三元组，冷启动阶段在推理增强集上学习生成包含维度比较理由、维度胜者与总结的推理轨迹加最终判断，输出以 `<think>` 包裹推理、以 `<answer>` 包裹二选一结论。音频理解偏好固定考察提示遵循、声学 grounded 与全面性，音频生成偏好固定考察提示遵循、音频质量与声学细节，三维度并行分析后再汇总为总体偏好。随后在全量训练集上以组相对策略优化采样 8 个候选轨迹，用格式奖励、准确率奖励与细粒度维度一致奖励加权求和引导更新，权重默认均为 0.2，直击无中间监督与推理不一致的根因。

**关键实验与核心代价：** 在 Audio-Reward-Bench 上，音频理解偏好的 F-score 从 Gemini-3-pro-preview 的 86.15% 提升至 Audio-Reward-R1 的 87.90%，音频生成偏好的 F-score 从 78.60% 提升至 80.10%，均高于最强闭源基线与全部 14 个零样本基线。统一训练在监督微调加强化学习下音频理解偏好总体准确率达 87.90%，高于仅训练音频理解偏好的 86.75%，音频生成偏好总体准确率达 80.10%，高于仅训练音频生成偏好的 79.70%。代价与增益方面，监督微调基线的音频生成偏好总体准确率为 72.90%，在同域数据上继续强化学习后变为 77.00%，在全量数据上达到 80.10%，细粒度权重取 0.2 时最优而取 0.4 时音频理解偏好回落至 86.25%，推理时采样 32 个候选的 Pass@k 准确率在音频理解偏好达 94.95% 而在音频生成偏好达 82.00%。该评测为偏好判断准确率而非 MOS 或 UTMOS 等听感分数，基准标签经双人校验但未报告人工听测与显著性检验。

**适用边界与深读导览：** 结论仅在固定三维度、成对二选一与同源过滤池划分下成立，未覆盖开放准则、上下文相关偏好与跨分布音频场景，也未实测延迟与部署成本。欲深究可验证奖励构成与组相对策略优化目标可查方法章节公式，统一训练、数据配比与权重敏感性可查实验章节消融表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ucas-hao/audio_reward_r1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频偏好判断为何需要可解释的推理过程

要理解本文的任务设定，可先看总体示意。左侧为音频理解偏好，输入包含一段音频与一个问题，候选为两段文字回答。右侧为音频生成偏好，输入为一段文本提示，候选为两段音频。中间为统一的奖励模型，下方先给出分维度推理，再给出最终二选一判断。这种先分析后决断的版式是全文的核心线索，下文将围绕输入输出定义与既有方法的不足展开。

[![原论文 Figure 1：Overview of Audio-Reward-R1.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-1.png)

*论文图 1：双任务统一偏好判断示意，中间模型先做分维度推理再做二选一决断（原论文 Figure 1）。*

图中部为戴王冠的卡通形象，代表 Audio-Reward-R1 ，左右各有一个箭头汇入，左侧标注音频与问题图标，右侧标注文本提示图标。下方大框标题为结构化推理轨迹，左侧列出两组维度，理解任务为提示遵循、声学依据与全面性，生成任务为提示遵循、音频质量与声学细节。右侧示例用彩色标签展示思考块与答案块，最终判断固定为回答 1 / 2 更好或音频 1 / 2 更好。

形式化定义上，每个样本可记为五元组，包含输入上下文、两个候选、结构化推理轨迹与最终偏好标签。理解任务中输入为音频加问题，候选为两段文本，模型需结合声学证据比较语义与事实。生成任务中输入为文本提示，候选为两段音频，模型需比较提示符合度与听感质量。维度判断允许候选一胜、候选二胜或平局，最终整体判断只允许二选一，这种分层约束是数据构建与奖励设计的基础。

既有路线存在 3 类明显短板。第一类用精心设计的提示让大模型直接输出分数或排序，高度依赖指令遵循能力，且不保留中间过程，难以核查依据。第二类在表征上加轻量分数头，直接回归标量，计算高效却丢掉推理链条，可解释性弱。第三类开始引入推理，但多局限于语音自然度等窄场景，且常把真实偏好直接喂给教师模型做事后解释，中间分析与最终结论易脱节，无法保证维度层面的一致性。

### 统一奖励模型的全景与两阶段训练流程

三段式训练流程是理解方法的钥匙。上段为推理数据集构建，中段为有监督冷启动，下段为可验证奖励强化。输入在各段均为上下文加两个候选，输出均为结构化思考加最终答案。建议沿黑色箭头追踪数据形态变化，重点观察目标输出的标签顺序与奖励模块的 3 路分支，这是后文损失与优势计算的直观来源。

[![原论文 Figure 2：Method Overview. The framework consists of three components: (a) reasoning dataset construction;…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-2.png)

*论文图 2：三段式流程覆盖数据构建、冷启动模仿与可验证奖励强化（原论文 Figure 2）。*

像素显示上段从左侧三层数据库经质量过滤与推理轨迹生成，到中部文档图标，再分叉为两路。一路上方勾选整体与全部分维度正确后直接入库，下方仅错一个子维度则经修正后入库。中段从输入到指令模型，再到虚线框内的目标输出，可见思考块内维度依据、维度胜者与总结的顺序。下段从冷启动模型分出多条采样轨迹，汇入包含格式奖励、准确奖励与细粒度一致奖励的奖励设计框，再经策略目标得到最终模型。

与最近的统一奖励基线相比，本文的实质增量有三点。一是统一覆盖理解与生成两类偏好，而非仅做语音自然度或音频质量单点判断。二是把偏好判断显式分解为固定维度的逐步分析，要求先写分维度依据与胜者，再写总结与最终答案。三是采用两阶段训练，先在严格对齐的推理数据上做冷启动模仿，再用规则可验证的奖励做组相对策略优化，基座选用 Qwen2.5-Omni-7B ，在 8 张 H20 上完成训练。

信号与任务规格方面，原文未披露采样率、帧长或码率等音频底层参数，输入输出均以模型可接受的音频与文本序列表示。理解任务固定使用提示遵循、声学依据与全面性 3 个维度，生成任务固定使用提示遵循、音频质量与声学细节 3 个维度。输出格式统一要求按维度依据、维度胜者、总结与最终答案的顺序组织，最终答案必须包在答案标签内，且只能二选一，不允许平局。

### 推理增强数据集如何保证维度与整体一致

数据集源于 Align-Anything 的多模态偏好标注，每个原始样本带有输入上下文、两个候选、多维度的 1 分至 5 分评分与整体偏好。原文仅保留与音频推理强相关的子集，理解任务保留提示遵循、声学依据与全面性，生成任务保留提示遵循、音频质量与声学细节。这种裁剪使两任务各有 3 个可比维度，既保持表达力，又避免引入与音频无关的跨模态维度，为后续维度级监督提供紧凑依据。

质量控制分两步。先用 Gemini-3-pro-preview 做自动审计，依据维度定义判断标注是否自洽，将质量为 1 分的样本剔除，剩余 20,000 余个理解样本与近 10,000 个生成样本。再从中留出 2,000 个理解样本与 1,000 个生成样本构成 Audio-Reward-Bench ，保持两类偏好均衡，并经 2 名语音方向研究生独立核验。剩余全部样本构成 DTrain ，其中推理轨迹完全对齐的子集为 DSFT ，其余为 DComp ，后者经候选交换平衡标签分布。

下表汇总最终数据集在两任务上的数量分布，可对照理解冷启动与强化阶段的数据规模差异，以及评测集与训练集的互斥关系。其中 DSFT 为严格对齐的监督子集，DComp 为补充的未见子集，DTrain 为两者并集，Audio-Reward-Bench 为严格留出的评测集，数字中的逗号为千分位，单位为个样本。

| Split | AUP | AGP |
| --- | --- | --- |
|  | 13,426 | 6,152 |
| DSFT |  |  |
|  | 7,272 | 2,740 |
| DComp |  |  |
|  | 20,698 | 8,892 |
| DTrain (DSFT ∪DComp) |  |  |
| Audio-Reward-Bench | 2,000 | 1,000 |

从数字可见，DSFT 在理解与生成上分别为 13,426 个与 6,152 个，DComp 为 7,272 个与 2,740 个，合并后 DTrain 达 20,698 个与 8,892 个，评测集为 2,000 个与 1,000 个。这种划分使冷启动仅见高质量对齐轨迹，强化阶段则可利用全量与未见数据。需要说明的是，DComp 经候选交换平衡标签，评测集经人工核验且不参与任何训练，保证了评测的独立性与公平性。

推理轨迹由教师模型 Gemini-3-pro-preview 生成，要求对每个维度给出对比依据与胜者，再汇总为整体判断。仅当整体与全部维度判断均与真值一致时直接保留，若整体正确但恰错一个维度，则把错误维度的真值与上一轮推理一并回传要求修正，修正后完全对齐才纳入 DSFT 。该做法不同于直接告知答案的事后解释，也不同于只看整体正确的拒绝采样，从源头约束中间推理与最终结论的一致性。

### 冷启动模仿与可验证奖励强化如何衔接

冷启动把指令模型转化为生成式奖励模型。给定输入三元组，模型需自回归生成长度为 T 的序列，即推理轨迹与最终判断的拼接。训练目标为最小化负对数似然之和，对每个位置预测下一个词元。原文冷启动批大小为 2 ，梯度累积 2 步，学习率为 1 × 10-5 ，预热比例为 0.05 。该阶段使模型学会固定的标签顺序与维度分析格式，为后续强化提供可被规则校验的初始行为。

强化阶段采用组相对策略优化，每次对同一输入采样 8 个候选输出，分别计算可验证奖励并在组内标准化为优势。奖励由三部分加权构成，准确奖励判断最终答案是否与真值一致，格式奖励检查标签顺序是否严格合规，细粒度一致奖励逐维度比对胜者并求和，总奖励为准确加 0.2 倍格式加 0.2 倍细粒度。策略更新对新旧概率比做裁剪，并加 0.001 系数的散度约束向参考策略靠拢，学习率为 1 × 10-6 ，预热比例为 0.01 。

下表对比同一监督数据下不同教师模型生成的推理轨迹对冷启动效果的影响，可观察教师能力如何传导至学生在两任务整体准确率上的差异。三行分别对应 Gemini-2.5-flash 、Gemini-2.5-pro 与 Gemini-3-pro-preview ，列为两任务的整体准确率，单位均为 % ，数值保留 2 位小数，便于判断蒸馏质量的上限作用。

| Teacher Model | Overall | Overall |
| --- | --- | --- |
| Gemini-2.5-flash | 80.85 | 69.90 |
| Gemini-2.5-pro | 82.90 | 71.70 |
| Gemini-3-pro-preview | 83.25 | 72.90 |

从数字可见，最强教师对应的整体准确率在理解任务为 83.25% ，在生成任务为 72.90% ，高于闪速版的 80.85% 与 69.90% ，也高于专业版的 82.90% 与 71.70% 。这表明推理轨迹的质量直接决定学生起点，教师越强，学生整体准确率越高。原文完整 Table 6（本精简表未列出）还包含各维度的细分准确率，本表仅展示整体列以突出上限效应。

推理执行时模型直接生成完整的思考块与答案块，无需额外分数头，解析时先用规则匹配候选一或候选二的显式表述，未命中再用 Gemini-2.5-flash 做第二阶段抽取，保证不同指令遵循能力的模型可比。对于不支持双音频输入的基线模型，原文将两段候选拼接为一段，中间保留约 2 秒静音，再用单音频提示词评测，这种拼接方式可能引入顺序与串扰影响，是公平性核查中需留意的代价。

### 理解与生成偏好上准确率与公平性核验

#### 评测设置与结果摘要

评测协议集中在 Audio-Reward-Bench 上，包含 2,000 个理解样本与 1,000 个生成样本，整体偏好标签均衡且经人工双人核验。对比的 14 个模型均为零样本调用，覆盖开源理解模型、开源推理模型与闭源模型。指标沿用严谨的五元口径，准确率衡量与参考完全一致且无矛盾，未尝试标识拒答或格式失效，不正确标识矛盾，答对且尝试的比例与调和平均分别反映有效作答质量。

这种均衡分布避免偏向某一选项，双人核验同时检查整体偏好与维度判断的合理性。生成任务对单音频模型采用拼接加静音的兼容方案，解析采用规则加模型两阶段抽取，先用规则匹配显式表述，再对未命中情形借助模型解析，从而在不同指令遵循能力下保持一致的判定标准。

下表为核心结果摘要，呈现最终模型在两任务调和平均上的实测值，以及闭源系列在理解任务准确率上的参照水平。完整的多模型多指标对比见原文完整结果表，本精简表仅列出可由逐字引文覆盖的关键单元格，单位与数值同格。

| 模型 | 任务与指标 | 分数 |
| --- | --- | --- |
| Gemini 系列 | 理解偏好准确率 | 高于 79% |
| 多数开源模型 | 理解偏好准确率 | 60% 至 70% |
| Audio-Reward-R1 | 理解偏好调和平均 | 87.90% |
| Audio-Reward-R1 | 生成偏好调和平均 | 80.10% |

表中 Audio-Reward-R1 在理解任务的调和平均为 87.90%，在生成任务为 80.10%，原文报告其在两任务均取得最好表现，不仅大幅超过多数集中在 60% 至 70% 的开源模型，也超过最强的闭源模型。需要强调的是，生成任务对多数开源模型显著更难，常出现拒答或格式失效，这与多音频处理经验不足有关。原文未提供人工听测的 MOS（平均意见分）或比较平均意见分，也未报告方差与置信区间，结论仅在该评测集的准确率口径下成立。

#### 统一训练与单任务训练对比

下表对比统一训练与仅单任务训练在有监督与强化两阶段的效果，行覆盖仅理解、仅生成与统一 3 种策略，列为两任务的整体准确率，单位为 %，可直接观察联合训练是否带来互促。其中仅理解行在生成列为横线，表示未参与该任务训练，同样仅生成行在理解列为横线，统一行两任务均有数值，这种留空如实保留原文标记，不自行填补。

| Strategy Method | Overall | Overall |
| --- | --- | --- |
| SFT | 82.35 | – |
| SFT+RL | 86.75 | – |
| SFT | – | 71.60 |
| SFT+RL | – | 79.70 |
| SFT | 83.25 | 72.90 |
| SFT+RL | 87.90 | 80.10 |

在强化后阶段，统一模型在理解整体准确率为 87.90%，超过仅理解模型的 86.75%，在生成整体为 80.10%，超过仅生成模型的 79.70%。在仅有监督阶段，统一模型为 83.25% 与 72.90%，同样高于单任务对应值。逐列核对可见，展示的整体列中统一强化行均为同列最高，表明两任务存在内在关联，联合训练可相互增强，而非相互拖累。

### 数据配比与测试时采样带来何种变化

下表考察强化阶段数据配比的影响，起点均为同一有监督模型，分别在已见的 DSFT 、未见的 DComp 与全量 DTrain 上做组相对策略优化。列为理解任务的提示遵循、声学依据与整体准确率，以及生成任务的整体准确率，单位为 % ，可判断仅模仿与规则强化之间的差异，以及未见数据带来的泛化增益。其中方法列的空缺如实保留原文合并单元格的版式，不自行合并。

| Method | RL Data | Prompt. | Acous. | Audio Understanding Preference (AUP) Overall | Overall |
| --- | --- | --- | --- | --- | --- |
| SFT | – | 80.75 | 75.40 | 83.25 | 72.90 |
|  |  | 83.90 | 76.80 | 85.05 | 77.00 |
| SFT + RL |  | 84.20 | 72.40 | 85.60 | 77.80 |
|  | DTrain | 86.70 | 78.95 | 87.90 | 80.10 |

基线有监督模型在两任务整体为 83.25% 与 72.90% ，在 DSFT 上继续强化后升至 85.05% 与 77.00% ，其中生成整体提升 4.1% 为原文报告值，说明规则校验能将模仿转为更严谨的推理。在 DComp 上强化达 85.60% 与 77.80% ，略高于 DSFT ，表明未见数据迫使模型学习可泛化的判别逻辑。在全量上强化达 87.90% 与 80.10% ，为展示列中最高。但需注意 DComp 在声学依据维度为 72.40% ，低于 DSFT 的 76.80% ，并非所有维度全面占优，存在单维度波动。

测试时增加采样数能否换来更高准确率，可看推理时放量曲线。左面板为理解任务，右面板为生成任务，横轴均为采样数，取值为 1 、4 、8 、16 与 32 ，纵轴为准确率，单位为 % ，曲线为紫色星形标记的任一命中口径，即多次采样中至少一次正确即算通过。采样温度设为 1.0 以保证多样性，单样本性能与贪心解码略有差异，重点观察曲线的斜率变化与平台趋势。

[![原论文 Figure 3：Inference-time performance scaling of Audio-Reward-R1 with respect to the number of samples k ∈1,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/47f576c8704c/figure-3.png)

*论文图 3：测试时随采样数增加的任一命中准确率变化，双任务均单调上升（原论文 Figure 3）。*

像素显示两条曲线均单调上升，但增速递减。左面板纵轴从 86% 至 96% ，右面板从 79.50% 至 82.50% ，均为准确率，单位为 % 。随着采样数从 1 增至 32 ，理解任务在 4 次时已大幅跃升，32 次时达 94.95% ，生成任务稳步爬升至 82.00% ，两处峰值均为原文报告值。理解任务前期增益陡峭，生成任务全程平缓，表明放量对困难任务仍有帮助，但需更多数据或策略才能充分释放潜力，且多次采样带来线性增长的推理代价。

公平性上还需注意三点。一是原文未报告方差、置信区间与人工听测，无法判断多次运行的稳定性，也无法与人类偏好直接对标。二是生成任务对单音频模型的拼接加静音方案可能改变听感边界，结论在原生双音频输入下的泛化未经验证。三是 DComp 在个别维度低于 DSFT 的波动表明，强化数据的选择并非在所有维度一致占优，实际选型应以整体与关键维度的权衡为准，而非默认全量总是最稳。

### 假设边界、复现条件与工程选型建议

#### 维度约束与训练分工

当前公式依赖预设的固定维度，理解任务恒用 3 维，生成任务恒用 3 维。这种设计带来可解释性与训练稳定性，但也限制了灵活性。真实场景可能仅需更少维度，或需要更细的任务相关标准，例如特定音色、混响或语义细节。若评价标准随输入上下文变化，固定模板可能遗漏关键差异，这是未来需让模型自动生成评价量表的原因。

理解任务的三维分别考察是否遵循提问要求、推断是否符合声音来源与物理常识、叙述是否完整细致；生成任务的三维分别考察音频是否体现文本提示要素、技术层面的清晰顺滑与无杂音失真、声音纹理层次与场景还原是否丰富。教师模型先按上述维度生成比较说明与逐维判断，只有整体与全部逐维判断均与已有标注一致的轨迹才留作可靠监督；整体正确但恰有一维不一致的轨迹会带上该维正确标签进行修正，修正后完全对齐的轨迹与直接对齐的轨迹共同构成冷启动数据。冷启动让指令调优后的基座学会按统一格式输出逐维说明、逐维结果、推理小结与最终判断，为后续优化提供稳定起点。

#### 奖励构成与复现取舍

强化阶段在全量训练集上继续优化，每次采样 \(N = 8\) 个候选并按组内相对优劣计算优势，同时用散度约束防止更新偏离参考策略。总体奖励由三部分加权构成，准确奖励核对最终判断是否与标注一致，格式奖励检查各部件是否按序出现，细粒度奖励逐维核对中间判断，三者配合使模型不仅答对结论，也保持中间推理与评价标准一致。两类任务联合训练时相互促进，统一模型的整体准确率高于只练一类任务的配置，这说明理解与生成偏好共享了部分判别逻辑。

部署条件亦有边界。评测集包含 2,000 个理解实例与 1,000 个生成实例，且经 2 人复核整体与逐维判断。原文未披露音频采样率、帧率与码率，无法复算 1 秒信号的张量形状与计算量。推理延迟、吞吐与显存开销未量化，仅知训练用 8 张 H20 ，冷启动与强化各有批大小与学习率设置。测试时放量虽提升准确率，但采样数从 1 增至 32 带来多倍计算，实时系统需权衡延迟与增益，不宜直接照搬峰值配置。

复现层面，代码当前可用，地址为公开仓库，文档覆盖部分能力，权重与数据的可下载状态请以仓库实际页面为准。附录给出质量过滤、评测集构建、推理轨迹生成与修正的提示词模板，以及基线模型的版本与参数量，有助于复现数据流程。伦理方面，数据均来自公开集的原许可，评测核验由课题组语音方向研究生自愿参与，未支付报酬，未收集敏感信息，未做正式伦理审查。

工程选型上，若需要可解释的偏好判断且能承担两阶段训练，优先采用统一训练加全量强化的配置。若资源有限，仅做冷启动已能超过多数开源模型，但生成任务仍弱于理解任务，需预留人工复核。若输入为单音频设备，评测时的拼接方案仅为兼容手段，上线前应在原生双音频条件下重测，避免静音拼接引入的偏差被误认为模型能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，输入输出均以音频与文本序列表示，未给出 1 秒信号的张量形状与帧率变化。
- **训练与评测数据**：训练源于 Align-Anything 标注，经质量过滤保留 20,000 余个理解样本与近 10,000 个生成样本，划分为 DSFT 含 13,426 个理解与 6,152 个生成，DComp 含 7,272 个理解与 2,740 个生成，DTrain 为两者并集，评测集 Audio-Reward-Bench 含 2,000 个理解与 1,000 个生成并经人工核验。
- **算力与训练耗时**：基座为 Qwen2.5-Omni-7B ，在 8 张 H20 上训练，冷启动批大小为 2 并累积 2 步，强化批大小为 1 并累积 8 步，每组采样 8 个输出。
- **核心超参数与配置**：冷启动学习率为 1 × 10-5 ，预热比例为 0.05 ，强化学习率为 1 × 10-6 ，预热比例为 0.01 ，散度系数为 0.001 ，奖励权重均为 0.2 ，采样温度为 1.0 ，评测采样数为 1 至 32 。
- **推理速度与部署开销**：原文未披露延迟、吞吐与显存占用，仅报告准确率随采样数增加而提升，32 次采样达峰值但带来多倍计算，实时部署需权衡延迟与增益。
- **开源产物与协议状态**：作者资源当前可用，代码已在公开仓库发布，文档覆盖部分能力，权重与数据的可下载状态请以仓库实际页面为准，附录提供提示词模板与基线版本信息。
- **附录与补充材料要点**：附录详述质量过滤与评测集构建流程，列出推理轨迹生成与修正的提示词模板，给出教师能力、奖励权重与模型规模的补充对比，并说明标注由研究生自愿完成且未做正式伦理审查。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 8.1/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.144`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.144/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.144.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.144`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冷启动监督微调加三项可验证奖励与组相对策略优化的双阶段设计自洽完整。

- 核心优势：在自建基准上同时超越基座与最强开源推理及最强闭源的偏好判断准确率。

- 核心优势：留出基准含2000与1000实例且标签均衡并经双人核查划分明确。

- 主要短板：训练与评测同源且经同一教师过滤蒸馏并对多音频用拼接替代致比较条件欠对等。

- 主要短板：正文写DAll而表格写DTrain且表1生成偏好行排版缺值表明校对不足。

- 主要短板：仅公开代码链接而未提及模型权重与数据集且自动探测未完成文件核验。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
