---
title: "PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs"
date: 2026-12-04
draft: false
tags: [音视频问答, 数据集构建, 基准测试, SFT, 强化学习]
categories: [论文速递]
description: "针对视听问答中答对但证据定位错误的问题，PunctumOmni 以 27,672 道带时间证据的训练选择题与 784 道人工核查基准引入证据在前监督，经有监督微调与强化学习将 Qwen2.5-Omni 的平均交并比提升至 38.02%，但联合准确率仍不足 28% 且跨基准答案准确率存在权衡。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05855"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "答对不等于找对：PunctumOmni 要求模型先给出视听证据再作答"
paper_digest_original_title: "PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05855v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05855v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05855v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.reinforcement","label":"强化学习"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对视听问答中答对但证据定位错误的问题，PunctumOmni 以 27,672 道带时间证据的训练选择题与 784 道人工核查基准引入证据在前监督，经有监督微调与强化学习将 Qwen2.5-Omni 的平均交并比提升至 38.02%，但联合准确率仍不足 28% 且跨基准答案准确率存在权衡。"
paper_digest_reader_sections: [{"heading":"答对不等于找对：视听问答中答案与时间证据的脱节","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先定位后作答：任务定义与端到端链路总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从长视频描述到选择题：数据来源、生成与提纯","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先模仿后校准：有监督微调与强化奖励设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"联合指标下的跃升与跨基准迁移：主基准表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"准确率的代价与模态组合的增益：细化诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、代价与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, Aalto University, Finland"],"name":"Abduljalil Radman"},{"affiliations":["Department of Computer Science, Aalto University, Finland"],"name":"Iram Fatima Aulakh"},{"affiliations":["Department of Computer Science, Aalto University, Finland"],"name":"Ines Riahi"},{"affiliations":["Department of Computer Science, Aalto University, Finland"],"name":"Zixin Guo"},{"affiliations":["Department of Computer Science, Aalto University, Finland"],"name":"Jorma Laaksonen"}]
paper_digest_abstract_sha256: "2a6ff2d5f8980e1d9941248d2909d9fe94cd0d0a0d96773c4acd36658c858128"
paper_digest_sidecars: {"citation.bib":{"sha256":"dc4d0df66d99256b8b86554b40d3c42b6394dca79984f8e5fdfe45c1df705d16","url":"/audio-research-portal/client/papers/2026-12-04/2612-05855/citation.bib"},"citation.json":{"sha256":"321fe21e9492596b8194d4a208488ad3ecd9a58d880e68c8cfec9a702d5a2d32","url":"/audio-research-portal/client/papers/2026-12-04/2612-05855/citation.json"},"citation.ris":{"sha256":"acd28984ac97d522e40ed5bccd2f60fcd79296397aed3c105e18bf3cbcf5dd7f","url":"/audio-research-portal/client/papers/2026-12-04/2612-05855/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a700812697d8eda0a5aa38100ccaca4cf00d3f598a380aed7ea49f790ecead6e","url":"/audio-research-portal/client/papers/2026-12-04/2612-05855/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "aef42a4e5ed59c5d8ac84a1fd2d33f235518a34cccbca38bb64cc83d7cd8b844"
paper_digest_api_reader_plan_sha256: "2f5d5049724e2383d5b6bc8bea3faf9091dc5218d63b0b8235cb4b7cf04606f4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2a03413e0ff15693c6e81060903beb611a5bd0767df6cdc7df07a4858f9c78be"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "0d35dbe931f9f6efb6e8610226a0b505cdf51d24372abf74f65d3c303016c643"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f2597672dd09803571a34cea1b0f97755952e86232e05f2ca2b96c59dffa050d"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d82475eca7b31538ad144aa3eb71a244d123b8b38d89e45d7c19c01332b62004"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 答对不等于找对：PunctumOmni 要求模型先给出视听证据再作答

> 英文题目：*[PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs](https://arxiv.org/abs/2612.05855v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 7.9/10 | 开源 3.0/10 | 可复现 6.2/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Abduljalil Radman：Department of Computer Science, Aalto University, Finland
- Iram Fatima Aulakh：Department of Computer Science, Aalto University, Finland
- Ines Riahi：Department of Computer Science, Aalto University, Finland
- Zixin Guo：Department of Computer Science, Aalto University, Finland
- Jorma Laaksonen：Department of Computer Science, Aalto University, Finland

## 📌 核心摘要

**问题与瓶颈：** 视听问答要求模型同时看懂视频画面与听到声音，并给出可由时间区间支撑的答案，而仅答对选项并不能证明模型找到了依据。现有视听问答训练数据多为 10 秒左右短片段且缺乏时间证据监督，长视频训练数据也不提供定位标注，评测则只看答案正确率或只偏重画面证据。视觉专用定位模型虽能输出时间区间，却缺少音频输入，难以处理依赖语音、声音与音乐的因果与时序问题，加入音频有时反而降低原有视觉评测分数。

**核心思路与方法架构：** 本文构建 PunctumOmni 数据集与 PunctumOmni-Bench 基准，核心增量是在 ChronusAV 长视频描述上用全开源权重模型管线生成带证据区间的四选一问答，并以证据先行方式监督全模态大语言模型先输出时间区间再输出答案字母。以平均约 219.3 秒的长视频为例，管线沿用事件级分段边界与分模态描述，按 1 帧 / 秒至多取 64 帧处理画面，音频沿各模型原生预处理管线处理，再经大模型生成覆盖时序排序、因果推理、关系推理、语境理解与事件识别五类问题的候选项。文本捷径筛除与基于描述的修复进一步保证问题必须依赖音视频证据，监督微调只更新语言模型与多模态投影器并冻结视觉与音频塔，强化学习则只更新语言模型，全片离线可见，不做流式因果约束。该顺序使证据区间预测直接以音视频、问题与选项为条件，答案预测再以证据为附加条件，从而把定位与作答耦合在同一自回归目标中。

**关键实验与核心代价：** 在 784 题人工复核的 PunctumOmni-Bench 上，Punctum2.5-Omni-SFT+RL 的平均时间交并比为 38.02%，高于基线 Qwen2.5-Omni-7B 的 8.08%，也高于 Gemini-2.5-Pro 的 24.61% 与 Gemini-3.5-Flash 的 32.75%，原文报告相对基线提升 29.93 个百分点，相对两套 Gemini 分别高 13.41 与 5.27 个百分点。同一基准的联合指标 Joint@0.5 要求答案正确且证据交并比不低于 0.5，Punctum3-Omni-SFT 以 27.81% 居首，Punctum2.5-Omni-SFT+RL 以 27.30% 居次，基线 Qwen2.5-Omni-7B 仅为 2.93%。消融显示由基线直接做强化学习可将平均时间交并比提升至 31.71%，但低于先监督微调再强化学习的 38.02%，MiniCPM-o-4.5 经监督微调后准确率达 71.30% 却仅获 17.05% 平均时间交并比，定位增益明显小于 Qwen 系列。外部定位上 Punctum3-Omni-SFT 在 NExT-GQA、EVA-Omni 与 RVG-Bench 领先，SFT+RL 在 CG-Bench 与自有基准最高，代价上证据先行使证据词元数远多于答案字母而在词元级监督微调损失中占主导，致使问答准确率迁移不均匀，Punctum2.5-Omni-SFT 在 MMOU 等多个外部基准上回落，强化学习后虽在 8 个外部基准上回升但在其余 3 个上下降，冻结双塔仅更新语言模型与投影器即为约束该开销的工程折中。

**适用边界与深读导览：** 上述结论成立前提是四选一选择题、训练视频最长 10 分钟且证据区间来自描述级时间边界，对更多选项、更长视频与多区间标注的迁移仍不均匀，最强模型也仅获 38.02% 平均时间交并比与 27.81% Joint@0.5，基准依然困难。文中未虚构试听网址，欲深究证据先行损失、时间感知交并比奖励与分组相对策略优化细节可查阅下文方法与公式部分，欲核对模态增益与外部迁移可查阅下文实验表格与分条件说明。

## 🔗 开源与复现资源

- 论文首页资源：<https://github.com/abdurad/PunctumOmni> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 答对不等于找对：视听问答中答案与时间证据的脱节

视听问答要求模型同时理解视频画面与伴随音频，再回答与事件相关的问题。例如新闻片段中记者的口播内容与指向手势可能共同决定建筑方位，模型需要把语音描述与视觉位置联系起来。输入是长视频与音频，输出不仅是选项字母，还应包含支撑答案的时间区间。

已有模型常出现答对但找错的现象，即从宽泛上下文或局部线索猜中选项，却给出错误的时间戳。这种脱节在时间顺序、因果推理与关系推理问题中尤为关键，因为这些问题依赖音频流与视觉流中先后展开的证据。若只考核答案正确性，就无法判断模型是否真正利用了相关证据。

现有训练数据留下两处具体瓶颈。一方面，短片段数据平均仅 10 秒左右，音乐领域数据局限于特定场景，OmniVideo-100K 虽延长至 103 秒但不提供定位监督。另一方面，NExT-GQA 与 CG-Bench 等联合评估主要面向视觉证据，CG-Bench 加入音频后收益有限甚至下降，多数全模态基准只考核答案正确性。

PunctumOmni 为填补该空白而设计，包含 27,672 道带时间证据的训练选择题与 784 道人工核查基准题。数据构建全程使用开放权重模型，模型训练采用证据在前、答案在后的监督方式，并在 Qwen2.5-Omni、Qwen3-Omni 与 MiniCPM-o-4.5 上验证了定位与联合指标的提升。

### 先定位后作答：任务定义与端到端链路总览

任务形式化为给定视频 v 与音频 a 组成输入 x，视频时长为 t，问题为 q，候选项集合 C 含 4 个选项。模型先预测支撑时间区间预测值，再预测答案预测值，参考区间与参考答案分别记为对应真值。该顺序是本文的核心约束，答案预测以区间预测为条件。

完整链路可分为 5 个环节。第一是数据源准备，沿用 ChronusAV 的事件边界与分模态描述。第二是候选生成，每视频生成 5 类问题各一道。第三是文本筛选与注释修复，剔除可凭语言猜中的题目并修正时间戳。第四是有监督微调，教会证据在前格式。第五是强化学习，用结果奖励直接优化联合正确性。

以 1 秒样本为例理解张量流向，视频按每秒 1 帧采样得到 1 帧画面送入冻结的视觉塔，音频按各模型原生预处理送入冻结的音频塔，问题文本与 4 个选项经分词后与视听特征在多模态投影层汇合，再进入可更新的语言模型。原文未披露特征维度、码本结构与采样率细节，因此此处不虚构具体形状数值。

推理时模型按自回归方式先输出形如 01:20 至 01:45 的时间戳，再输出选项字母，不要求输出自由文本推理过程。输入可为纯视频、纯音频或两者结合，评测统一要求时间交并比与答案正确性共同达标，格式错误将影响奖励与解析。

### 从长视频描述到选择题：数据来源、生成与提纯

数据源来自 ChronusAV 视频及其时间对齐的音频描述与视觉描述。ChronusAV 从 Panda-70M 收集未剪辑视听视频，先检测视觉场景再合并语义相近的场景形成事件单元，并将相同时间边界同时用于音频轨道。其中视觉描述由 Gemini-2.5-Flash 生成，语音与声音及音乐描述由 Gemini-2.5-Pro 生成，两类描述共同作为后续问答生成的时间参考。

| Dataset | Domain | Modality | # Videos | Avg. (s) | # QA | GS | GE |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AVQA [30] | Open | AVAV | 57.0K | 10 | 57.3K | — | — |
| MUSIC-AVQA [17] | Music | AVAV | 9.3K | 60 | 45.9K | — | — |
| MUSIC-AVQA v2.0 [20] | Music | AVAV | 10.5K | 60 | 53.0K | — | — |
| Pano-AVQA [32] | Panoramic | —VAV | 5.4K | 5 | 51.7K | — | — |
| VALOR32K-AVQA v2.0 [21] | Open | AVAV | 28.9K | 10 | 225.5K | — | — |
| OmniVideo-100K [1] | Open | ——AV | 5.5K | 103 | 100.5K | — | — |
| PunctumOmni (ours) | Open | AVAV | 21.4K | 219.3 | 28.5K | ✓ | ✓ |

上表对比了现有视听问答数据与本文数据。既有数据的定位监督与定位评估两列均为横线，本文数据两列均为对勾，表明仅本文数据同时提供定位监督与定位评估。视频平均时长 219.3 秒明显长于 10 秒级短片段，视频数 21.4K 个，问答总数 28.5K 个，与正文 27,672 道训练问答加 784 道基准问答基本对应，差异来自四舍五入后的总数表述。

候选生成使用 Qwen3-235B-A22B-Instruct-2507，输入分段后的音频描述与视觉描述。5 类题型为时间顺序、因果推理、关系推理、上下文理解与事件识别，每个视频每类生成一道，要求标注音频、视觉或视听证据，其中视听题必须同时依赖两种模态。每道候选包含问题、四选项、正确项、支撑区间、类别与模态标签及解释，并要求干扰项在长度与结构上相近，避免泄露答案。

筛选分两步提纯。先用 DeepSeek-V3 仅看问题与选项做文本筛选，不提供媒体与描述及正确项与时间戳，凡被猜中者剔除，约剔除近 80% 候选，以减少对语言线索的依赖。再用 DeepSeek-R1 做基于描述支撑情况的质量评估与修复，仅保留最高分者，修正无支撑细节与标签，重写时间戳以覆盖全部必需片段，并用其他事件构造干扰项，确保区间内仅支持正确项。

下图展示数据构成与时间分布，有助于理解训练偏置与评估覆盖范围。左上圆环给出训练与基准的模态占比，左下矩阵给出题型与模态交叉占比，右上散点给出证据占比随视频时长的变化，右下直方给出证据中点在视频中的相对位置。阅读时可先看整体占比，再看时间分布，以判断短区间证据与位置分布特点是否与后文分析一致。

![原论文 Figure 2：PunctumOmni dataset statistics. (a) Modality distribution.](/audio-research-portal/images/papers/2612.05855/figure-4-d3411a9704705324.png)

*论文图 4：训练集与基准的模态构成、题型分布、证据占比与证据位置统计（原论文 Figure 2）。*

该图左上两个圆环分别对应 27,672 道训练问答与 784 道基准问答的模态占比，左下热力矩阵显示 5 类题型在视觉、音频与视听 3 种模态下的占比，右上散点显示证据占比随视频时长的分布，右下直方显示证据中点在视频中的相对位置。其中视听类在时间顺序题中占比较高，证据多为短区间且位置分布相对均匀，这与视听联合推理依赖跨模态事件序列的特点相吻合。

划分沿用 ChronusAV 原始训练视频划分与测试视频划分。训练视频保留的题目组成训练集，测试视频保留的题目组成候选池，再从候选池随机抽取子集做人工核查，核查内容包括问题清晰度、答案正确性与唯一性、干扰项有效性、时间戳准确性与模态标签准确性。仅通过人工核查者进入最终基准，未经核查的候选直接舍弃，不进入基准。

### 先模仿后校准：有监督微调与强化奖励设计

有监督微调将每道题配成证据在前模板，输入为视频与音频、问题、四选项与先输出时间戳再输出字母的指令，目标为证据行与答案行。训练更新语言模型与多模态投影模块，冻结视觉塔与音频塔，训练 1 轮，批量 32，余弦衰减，10% 预热，学习率按模型取 1e-5 或 5e-6，视频每秒 1 帧至多 64 帧。

\[\mathcal{L}_{\mathrm{SFT}}(\theta)=-\frac{1}{T}\sum_{i=1}^{T}\log p_{\theta}(z_{i}\mid x,q,C,z_{\lt i}).\]

该式为标准自回归交叉熵目标，计算目标是参考证据与答案组成的 token 序列的平均负对数几率。符号 z 为目标序列，T 为长度，x 为视听输入，q 为问题，C 为候选项，直觉是逐词模仿参考区间与答案的写法。极端情况下若模型完全背离参考，每个条件概率趋近于零则损失很大，若完全一致则损失趋近于零，梯度推动语言模型先学会区间格式再学会答案选择。

仅靠逐词模仿不能直接优化区间与答案同时正确的联合目标，因此引入强化学习补充结果奖励。答案奖励为示性函数，答对得 1 否则得 0，格式奖励要求符合证据加答案结构，联合奖励为两者相乘，证据奖励采用时长感知交并比。强化学习在 Qwen2.5-Omni 上试验从基础模型直接训练与从微调 checkpoint 继续训练两种初始化。

\[R_{\mathrm{ev}}=\mathrm{IoU}(\hat{\tau},\tau)\cdot\left(1-\frac{|\hat{t}_{s}-t_{s}|}{t}\right)\cdot\left(1-\frac{|\hat{t}_{e}-t_{e}|}{t}\right).\]

该式为证据奖励，计算目标是预测区间与参考区间的定位质量。符号 IoU 为区间重叠率，分子为起止绝对误差，分母为视频总时长 t，直觉是在重叠基础上再惩罚边界偏离。极端情况下完全重合得满分，毫无重叠或边界偏离接近全长则趋近于零，奖励通过组内归一化优势驱动语言模型收紧起止边界。该奖励与答案奖励相乘形成联合项，迫使模型兼顾定位与作答。

\[\displaystyle R=R_{\mathrm{an}}+R_{\mathrm{ev}}+R_{\mathrm{jo}}+R_{\mathrm{fo}}.\]

该式为总奖励，等于答案奖励加证据奖励加联合奖励加格式奖励之和。直觉是同时鼓励答对、定准、两者兼得与格式合规，联合项使答错时定位分无法单独转化为高总分。每输入采样 8 个回答并在组内归一化求优势，学习率 1e-6，裁剪策略目标加权重 0.01 的散度惩罚，仅更新语言模型，视觉与音频塔及投影模块保持冻结。

### 联合指标下的跃升与跨基准迁移：主基准表现

评测采用答案准确率、平均时间交并比与 Joint@0.5 三项指标，方向均为越高越好。Joint@0.5 要求同时答对且交并比不低于 0.5。PunctumOmni-Bench 使用视听输入，外部基准沿用各自指标。部分模型因按各自流程分开评估作答与定位，联合指标记为横线，TimeLens 仅评估定位，OmniVideo 仅评估准确率。

#### 主基准上的定位跃升

下表为主基准结果，包含闭源全模态、开源仅视觉与开源全模态 3 组基线。

| Model | Size | Accuracy ↑ | mIoU ↑ | Joint@0.5 ↑ |
| --- | --- | --- | --- | --- |
| Closed-source: omni-modal |  |  |  |  |
| Gemini-2.5-Pro [10] | — | 70.79 | 24.61 | 17.09 |
| Gemini-3.5-Flash [12] | — | 70.03 | 32.75 | 26.28 |
| Open-source: visual-only |  |  |  |  |
| Time-R1 [24] | 7B | 43.24 | 18.26 | — |
| VideoChat-R1 [18] | 7B | 37.37 | 20.35 | 6.63 |
| TimeLens [33] | 7B | — | 17.88 | — |
| Open-source: omni-modal |  |  |  |  |
| ChronusOmni [6] | —* | 53.83 | 16.69 | — |
| OmniAgent [26] | 7B | 53.19 | 13.71 | — |
| OmniVideo [1] | 7B | 60.20 | — | — |
| Qwen2.5-Omni [27] | 7B | 48.09 | 8.08 | 2.93 |
| MiniCPM-o-4.5 [7] | 9B | 63.52 | 5.25 | 1.53 |
| Uni-MoE-2.0-Omni [19] | 30B | 52.04 | 13.45 | 6.76 |
| Qwen3-Omni [28] | 30B | 57.78 | 8.66 | 3.32 |
| Punctum2.5-Omni-SFT | 7B | 67.35 | 35.48 | 25.13 |
| Punctum-MiniCPM-SFT | 9B | 71.30 | 17.05 | 10.33 |
| Punctum3-Omni-SFT | 30B | 74.36 | 33.17 | 27.81 |
| Punctum2.5-Omni-RL | 7B | 54.46 | 31.71 | 17.22 |
| Punctum2.5-Omni-SFT+RL | 7B | 67.60 | 38.02 | 27.30 |

该表显示作答与定位之间存在明显差距，仅视觉模型定位高于开源全模态基线但准确率偏低。3 组微调模型相对各自基础模型在三项指标上均有实质提升，7B 与 9B 微调模型超越 30B 级开源基线。最佳微调变体在每项指标占据前 2 名，但最佳联合指标仅 27.81%，基准仍具挑战性。

#### 跨基准的定位迁移

下表检验定位能力向视频与全模态基准的迁移，EVA-Omni 平均指标按答案正确性加权音频与视觉交并比。

| Model | NExT-GQA [25] | CG-Bench [3] | EVA-Omni [15] | RVG-Bench [9] | PunctumOmni-Bench |
| --- | --- | --- | --- | --- | --- |
|  | mIoU ↑ | mIoU ↑ | Mean ↑ | mIoU ↑ | mIoU ↑ |
| ChronusOmni [6] | 32.61† | — | — | 20.80 | 16.69 |
| OmniAgent [26] | — | — | — | 17.72† | 13.71 |
| Qwen2.5-Omni [27] | 17.78† | 3.90† | 0.40 | 5.10 | 8.08 |
| MiniCPM-o-4.5 [7] | 25.87† | 0.55† | 0.30† | 11.04† | 5.25 |
| Uni-MoE-2.0-Omni [19] | 19.91† | 1.48† | 0.59† | 14.16† | 13.45 |
| Qwen3-Omni [28] | 23.44† | 2.20† | 1.80 | 10.70 | 8.66 |
| Punctum2.5-Omni-SFT | 19.01 | 3.84 | 1.72 | 16.96 | 35.48 |
| Punctum-MiniCPM-SFT | 12.84 | 1.10 | 0.98 | 7.41 | 17.05 |
| Punctum3-Omni-SFT | 33.35 | 3.07 | 3.50 | 22.13 | 33.17 |
| Punctum2.5-Omni-RL | 19.19 | 4.83 | 0.87 | 15.25 | 31.71 |
| Punctum2.5-Omni-SFT+RL | 22.32 | 4.85 | 1.41 | 19.41 | 38.02 |

该表显示 Punctum3-Omni-SFT 在 NExT-GQA、EVA-Omni 与 RVG-Bench 上领先，Punctum2.5-Omni-SFT+RL 在 CG-Bench 上最高，尽管后者含多区间标注更具挑战。微调后接强化学习进一步提升了 Qwen2.5-Omni 在多项基准的定位，表明训练收益不限于自身基准。符号含义为带标记分数为本次评估，不带标记取自原模型或基准文献。
下图按模态与题型拆解微调前后的变化，有助于定位收益来源。

![原论文 Figure 3：Performance breakdown by modality and question type from base to SFT models on PunctumOmni-Bench.](/audio-research-portal/images/papers/2612.05855/figure-5-e0546bfc037a11cd.png)

*论文图 5：三组模型微调前后定位提升与按模态题型划分的准确率（原论文 Figure 3）。*

左图热力数值为微调后平均交并比的百分点增量，Qwen2.5-Omni 在时间顺序与因果推理上增量超过 32 个百分点，Qwen3-Omni 在时间顺序上增量超过 30 个百分点，音频与视听组增量大于纯视觉组。右图雷达显示 3 组微调模型在各模态题型上均超越基础模型，但 MiniCPM 增量整体较小，准确率上却在因果推理保持较强，呈现作答强于定位的反差。

### 准确率的代价与模态组合的增益：细化诊断

本节聚焦两项诊断，一是外部问答准确率是否随定位同步提升，二是不同输入模态组合如何影响联合表现。前者检验迁移代价，后者检验模型是否真正利用了双模态证据。

#### 外部问答准确率的权衡

下表为精简子表，仅展示每日问答、长视频多选项与自身基准及平均值，原文完整 Table 4（本精简表未列出）还包含其余基准与全部基线行。

| Model | Daily- Omni [35] | MMOU [11] | PunctumOmni- Bench | Avg. |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni [27] | 62.07 | 36.08† | 48.09 | 46.08 |
| Qwen3-Omni [28] | 71.85 | 54.10 | 57.78 | 54.57 |
| Punctum2.5-Omni-SFT | 71.51 | 28.04 | 67.35 | 48.70 |
| Punctum3-Omni-SFT | 76.94 | 56.95 | 74.36 | 56.53 |
| Punctum2.5-Omni-SFT+RL | 70.51 | 43.70 | 67.60 | 50.63 |

在展示的 5 组模型中，Punctum3-Omni-SFT 在每日问答、多选项长视频、自身基准与平均值四列均为最高，平均值 56.53% 高于其基础模型的 54.57%。Qwen2.5-Omni 3 种变体平均值也高于基础模型，但分基准有升有降，微调变体在部分基准提升而在多选项推理基准下降。原文将此归因于证据序列 token 多于答案字母，在 token 级损失中占更大权重。

#### 输入模态组合的作用

下表主值为微调后分数，灰色下标为对应基础模型分数，行表示输入模态，列按视觉、音频与视听问题分组。

| Modality input | Visual questions Accuracy | Visual questions mIoU | Visual questions Joint@0.5 | Audio questions Accuracy | Audio questions mIoU | Audio questions Joint@0.5 | Audio-Visual questions Accuracy | Audio-Visual questions mIoU | Audio-Visual questions Joint@0.5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Video only | 56.2535.71 | 23.5512.48 | 10.711.79 | 59.0539.05 | 23.136.00 | 10.951.90 | 61.4745.67 | 27.027.94 | 15.373.68 |
| Audio only | 58.9333.93 | 13.207.28 | 5.360.00 | 67.6247.62 | 28.048.18 | 15.712.38 | 62.7748.05 | 29.687.60 | 18.402.16 |
| Audio + Video | 57.1441.96 | 28.629.57 | 16.071.79 | 71.4346.67 | 35.307.83 | 24.761.90 | 67.9750.22 | 37.237.84 | 27.493.68 |

微调后视听输入在视听问题上最强，准确率、平均交并比与联合指标分别超越更强的单模态音频输入 5.20 个百分点、7.55 个百分点与 9.09 个百分点，该优势远大于基础模型。基础模型在视觉问题上加音频后联合指标基本不变，平均交并比从 12.48% 降至 9.57%。微调后加音频使 3 组问题的联合指标均明显上升，单模态问题用对应模态输入定位更好。
下图以同一视听上下文理解问题展示训练阶段的定性变化。

![原论文 Figure 4：Qualitative comparison on an Audio-Visual Contextual-Understanding question from…](/audio-research-portal/images/papers/2612.05855/figure-6-b22bcc98b185fa1f.png)

*论文图 6：同一视听理解问题下证据区间与答案随训练阶段变化的示例（原论文 Figure 4）。*

顶部时间轴与波形中绿色框标出 01:39 至 02:22 的参考证据，中间放大显示记者口播新公寓位置与指向动作。底部 4 组结果为基础模型证据 01:54 至 02:00 答案 D 交并比 13.95%，微调后 01:49 至 02:24 答案 B 交并比 73.33%，直接强化学习 01:30 至 02:30 答案 D 交并比 71.67%，微调加强化学习 01:39 至 02:24 答案 B 交并比 95.56%。直接强化学习定位提高但答案仍错，说明定位改善不必然保证推理正确。

### 结论成立的前提、代价与复现边界

结论成立依赖 3 个前提。一是证据区间以 ChronusAV 事件边界与模型生成描述为参考，再经模型修复与人工核查，时间戳精度受原始边界与描述质量制约。二是联合指标要求交并比不低于 0.5，该阈值决定了通过率，绝对数值在 CG-Bench 等多区间基准上仅 4% 量级，不可跨基准直接比较大小。三是外部准确率平均值对各基准等权，选项数与视频时长差异会影响平均含义。

主要代价已在实验中显现。定位大幅提升不意味着问答准确率均匀提升，Qwen2.5-Omni 微调后在部分外部基准下降，MiniCPM 定位增量小于 Qwen 系列，强化学习后覆盖率与弱模态定位之间出现一升一降。最佳模型平均交并比 38.02%，联合指标不足 28%，基准依然困难，模型规模本身不能保证视听定位能力。

复现需区分三件事。原文称将发布自动化生成与筛选流程、训练数据、模型权重与基准，并给出仓库地址，但本次检查该地址暂时不可达，因此流程代码是否开源、权重是否提供下载、系统是否可直接运行均未能确认。训练超参与冻结边界已披露，视觉与音频塔冻结、语言模型更新，补充材料称含全部提示词与人工核查细节，可作为复现核对起点。

工程选型上，若目标是时间证据定位与联合可靠性，优先选择 Qwen 系列微调加强化学习组合并使用视听双输入。若目标是纯答案准确率且视频很长或选项很多，需在自身数据上复测，因为本文提升存在基准依赖。未验证条件包括实时流式延迟、吞吐与显存开销，以及真实噪声与长时直播场景，原文未披露相关延迟与资源数字，部署前需补测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频按每秒 1 帧采样、至多 64 帧，音频沿用各模型原生预处理流程，训练视频最长 10 分钟，采样率与码率及前瞻延迟与 RTF 原文未披露。
- **训练与评测数据**：来源为 ChronusAV 视频及其时间对齐的音频与视觉描述，源自 Panda-70M 未剪辑视频，共 21.4K 个视频，平均 219.3 秒，训练选择题 27,672 道，人工核查基准 784 道，含时间顺序与因果等五类题型。
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练步数与耗时，仅说明基于 LLaMA-Factory 框架训练并更新语言模型与投影模块。
- **核心超参数与配置**：有监督微调 1 轮，AdamW，批量 32，余弦衰减，10% 预热，Qwen2.5-Omni 与 MiniCPM 学习率 1e-5，Qwen3-Omni 学习率 5e-6；强化学习采用 GRPO，每输入采样 8 个回答，学习率 1e-6，KL 惩罚权重 0.01。
- **推理速度与部署开销**：原文未披露延迟与吞吐与显存，仅披露模型规模为 7B、9B 与 30B，推理按自回归先输出时间戳再输出选项字母。
- **开源产物与协议状态**：原文称将发布问答生成与筛选流程、训练数据、模型权重与基准并给出仓库地址，本次检查该地址暂时不可达，代码与权重与数据三项公开状态均未能确认。
- **附录与补充材料要点**：原文称补充材料含全部生成与筛选提示词、额外数据统计、人工核查细节与示例，以及更多实验与消融结果。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.05855v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：全开源权重管线生成27672训练问答并经文本捷径筛除近80%候选，保留ChronusAV划分且784题经人工对照音视频复核。

- 核心优势：SFT+RL达38.02% mIoU超越两套Gemini并具直接消融与三路模态对照及多项外部定位迁移验证。

- 主要短板：自动标注依赖Gemini生成的描述而非直接视频密集标注，可能引入描述误差且抽样复核存在选择偏差。

- 主要短板：外部问答迁移不均匀且MiniCPM长视频基准大幅下降，原文未提供显著性与不确定性分析。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
