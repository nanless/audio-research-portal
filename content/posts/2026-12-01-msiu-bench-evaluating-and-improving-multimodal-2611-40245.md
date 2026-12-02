---
title: "MSIU-Bench: Evaluating and Improving Multimodal Social Interaction Understanding in Multimodal LLMs"
date: 2026-12-01
draft: false
tags: [视频社会状态推理, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "针对多模态大语言模型难以分辨谁对谁说话并跟踪角色变化的问题，MSIU-Bench 以三个层级 24 项任务与三种题型构建 40,417 个问答对的评测，显示 Gemini-4-Argon 以 66.35% 的 Core 任务宏平均准确率领先而 LoRA 适配可让 D-ORCA-8B-0210 达到 62.95% 但说话人对应仍落后超过 30 个百分点。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40245"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多模态社会互动理解的系统评测与适配改进"
paper_digest_original_title: "MSIU-Bench: Evaluating and Improving Multimodal Social Interaction Understanding in Multimodal LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40245v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40245v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40245v1.pdf"
paper_digest_primary_task: "视频社会状态推理"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-social-reasoning","label":"视频社会状态推理"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对多模态大语言模型难以分辨谁对谁说话并跟踪角色变化的问题，MSIU-Bench 以三个层级 24 项任务与三种题型构建 40,417 个问答对的评测，显示 Gemini-4-Argon 以 66.35% 的 Core 任务宏平均准确率领先而 LoRA 适配可让 D-ORCA-8B-0210 达到 62.95% 但说话人对应仍落后超过 30 个百分点。"
paper_digest_reader_sections: [{"heading":"多人对话中说话人与听话人关系为何难以自动分辨","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三层能力与三种题型如何组织社会理解评测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从标注对齐到人工核查的数据构建流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"适配训练如何只更新少量参数并保持测试公平","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"前沿模型仍难跟踪动态变化而适配大幅缩小差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"准确率背后的类别不均与可复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Texas at Dallas"],"name":"Feiyu Du"},{"affiliations":["University of Texas at Dallas"],"name":"Xi He"},{"affiliations":["University of Texas at Dallas"],"name":"Xinpeng Li"},{"affiliations":["University of Texas at Dallas"],"name":"Shijian Deng"},{"affiliations":["University of Texas at Dallas"],"name":"Yapeng Tian"},{"affiliations":["University of Texas at Dallas"],"name":"Weili Wu"}]
paper_digest_abstract_sha256: "2d4c49e7f668a4e968f2ea6bb4d451b2d692f080131b839cfc7475629f1e40a1"
paper_digest_sidecars: {"citation.bib":{"sha256":"bc99c2024aab575c482bcd70da27313749660e1f60fa21bc80ebe005f31f1cc4","url":"/audio-research-portal/client/papers/2026-12-01/2611-40245/citation.bib"},"citation.json":{"sha256":"fb88bbb2a0aec8e49ef4eb74bd9ad3c8816a2991fd2724e6be5568ba3a4a0acb","url":"/audio-research-portal/client/papers/2026-12-01/2611-40245/citation.json"},"citation.ris":{"sha256":"c672c63097b31bb9dfad7548fefd9f8fd875c9865942af65433135a84e13c732","url":"/audio-research-portal/client/papers/2026-12-01/2611-40245/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8e71fac0ad0f25e32325e251fbaba72a395ea115c89cadf9b2b61b10b02f8efe","url":"/audio-research-portal/client/papers/2026-12-01/2611-40245/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b6ac3a887e6a65540430ab8acf4751f785230e9f8e5b2e452ab7dd3b8e772bda"
paper_digest_api_reader_plan_sha256: "dde2da1a0c2f86b26c6d9de5017b614810f9bf3d524897f38f5e7b43dc7754a2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "17a926778ae08cc2833c5fb73485e1bfab460248b3165cfcd8bbc8bb2673af11"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "e22619f08db986029bc846ec9f8481593cd24104e0f8fb704c9c8dc4a4910e10"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "42e2d96e7d4473bb3c38d9789fd42d2475b0d6c5568189d40c6a8c6edd0ad4de"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b096b551d4eae3a8a33e66a02a6247cfccbf87f60159554737601dca20bf3152"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多模态社会互动理解的系统评测与适配改进

> 英文题目：*[MSIU-Bench: Evaluating and Improving Multimodal Social Interaction Understanding in Multimodal LLMs](https://arxiv.org/abs/2611.40245v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频社会状态推理](/audio-research-portal/papers/?concept=task.video-social-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 7.1/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.3/10


## 👥 作者与机构

- Feiyu Du：University of Texas at Dallas
- Xi He：University of Texas at Dallas
- Xinpeng Li：University of Texas at Dallas
- Shijian Deng：University of Texas at Dallas
- Yapeng Tian：University of Texas at Dallas
- Weili Wu：University of Texas at Dallas

## 📌 核心摘要

**问题与瓶颈：** 本文处理多方对话视频中的社会交互理解，输入为视频片段及配套音频与对话文本等任务上下文，输出为说话人身份、被寻址者、指代对象、佩戴者参与状态及状态变迁等社会判断。现有通用视频理解与社会情感基准多关注动作、情绪或意图后果，缺乏对谁对谁说话、提及谁、佩戴者是否参与及其随时间变化的系统刻画。第一人称视角带来额外困难，相机佩戴者常不在画面内，须从言语与行为中间接推断其参与。同一话语可寻址一人而指代另一人，单时刻状态判断也无法揭示方向性转变，零散单任务评测难以定位参与者关联、关系推理与时序追踪各自的失效。

**核心思路与方法架构：** 与最接近的 Online TTM 与 Online-MMSI 单线评测相比，本文增量在于对齐两类标注并统一为 24 个任务、三级能力与三种题型的可复用基准，同时保留原始时序与对话证据以支撑训练与评测。对齐时将佩戴者视角帧级四状态 SELF、TTM、TTO 与 BG 序列及多方对话说话人、寻址与指代标注，按目标社会判断生成问答对，再经自动字段校验与人工视听核验后按视频片段不重叠划入约 7:1:2 的训练、验证与测试集。L1 负责言语活动检测与说话人及视觉身份关联，L2 负责当前寻址、代词消解、被提及人、佩戴者参与与当前状态推断，L3 负责参与更新、有序状态转移、交互边界与定向目标偏移，分别由 12 个核心判别任务、9 个二元诊断任务与 3 个基于描述的多项选择任务承载，总体指标为各成分内任务准确率等权平均。基于描述的多项选择任务用 Qwen3-VL-2B-Instruct 生成场景初稿并以 Qwen2.5-Omni-7B 改写扩充，干扰项篡改说话人、关系或端点顺序，LoRA 适配作用于语言解码器注意力投影与前馈网络，评测采用零样本固定选项顺序推理。

**关键实验与核心代价：** 在 8,116 个测试问答对上，前沿闭源模型 Gemini-4-Argon 的 Core 任务宏平均准确率为 66.35%，高于最强开权重直接推理基线 video-SALMONN 2 Pro 32B 的 45.69%，高 20.66 个百分点，但其 L3 Core 仅为 46.94%，显示动态推理仍困难。在 MSIU-Bench 训练集上做有监督 LoRA 适配后，4 个开权重模型的 Core 任务宏平均准确率绝对提升 25.36-30.81 个百分点，其中 D-ORCA-8B-0210 从 37.59% 提升至 62.95%，与 Gemini-4-Argon 的差距为 3.40 个百分点，并在 Binary 二元任务上以 79.90% 超过 77.39%，Gemma-4-12B-it 在 Description-MCQ 上以 86.62% 超过 75.55%。主导收益来自交互状态类任务，如 D-ORCA-8B-0210 的话语状态关联从 39.45% 升至 75.94%，而说话人-话语关联仅提升 5.88 个百分点、视觉说话人关联仅提升 5.66 个百分点，适配后仍落后 Gemini-4-Argon 超过 30 个百分点，且平衡准确率与宏平均 F1 差距更大，原文未披露训练硬件、时长与推理时延等部署成本。

**适用边界与深读导览：** 结论成立前提是佩戴者中心四状态定义与多方社交推理游戏视频分布，以及视频片段级不重叠划分，未覆盖开放域日常会议、更多语言文化与实时流式交互中的失效与部署约束。适配后说话人关联瓶颈与方向性转移误检仍存在，平衡指标显示的类别不均无法仅凭总体准确率判断。深究三级任务定义可查附录 A，构建与人工核验流程可查附录 B，推理采样与 LoRA 配置可查附录 C，平衡准确率、混淆矩阵与定性互补分析可查附录 D 及第 4.2-4.3 节实验。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话中说话人与听话人关系为何难以自动分辨

在多人对话中，说话人可能面对一位参与者，同时用代词或名字提及另一位，参与者的说话、被接收与旁观状态还会随时间切换。第一视角带来额外困难，佩戴相机者常常不在画面中，模型只能从周围语音与行为推断其是否参与。可靠理解要求把视觉、听觉与语言线索对应到具体人物，并分辨说话人、接收者与被指称者的不同角色。

为建立直觉，可先看论文示例的 3 段牌桌对话。同一桌面的 3 张截图分别标注 6.3 s 、 9.8 s 与 12.9 s ，人物框标记为 P1 、 P2 、 P3 与画外的佩戴者 W 。对话从 P3 说话开始，经过佩戴者回应，再到 P1 发言，下方面板把同一过程拆成 3 个层级。黄色虚线表示谁对谁说话，绿色实线表示代词所指，便于对照感知、关系与动态变化。

[![原论文 Figure 1：Overview of MSIU-Bench. The example illustrates three capability levels: L1, social signal…](https://arxiv.org/html/2611.40245v1/Fig1.png)](https://arxiv.org/html/2611.40245v1/Fig1.png)

*论文图 1：三时刻牌桌示例展示三个层级，黄色虚线表示说话方向，绿色实线表示指称（原论文 Figure 1）。*

画面像素显示顶部时间轴从左向右延伸，3 张照片中人物位置与朝向连续，P2 、 P3 、 P1 先后被框出，W 始终以圆圈示意位于画外。左下粉色块判定说话人为右侧的 P3 ，中部绿色块画出 W 对 P1 的黄色虚线与她指向 P3 的绿色实线。右下蓝色块列出佩戴者在 6.3 s 、 9.8 s 、 12.9 s 依次为被说话对象、说话人与被说话对象，对应 TTM 、 SELF 与 TTM 。

已有视频理解与社会情感评测多关注动作、事件或意图含义，缺少对参与者级别角色与关系变化的系统检验。单项任务的高分只能反映局部能力，无法暴露在身份对应、关系推理与时间跟踪上的短板。统一框架需要同时覆盖信号感知、当前关系与动态变化，才能定位多模态大语言模型在社会互动理解中的真实瓶颈。

### 三层能力与三种题型如何组织社会理解评测

基准把 24 项任务按关注焦点与时间跨度分成 3 个层级。第一层级聚焦信号感知与身份对应，回答谁在说话以及话语属于哪位参与者。第二层级聚焦当前互动与指称推理，区分接收者、代词所指、被提及者与佩戴者是否参与。第三层级聚焦动态状态推理，比较前后时刻的参与变化、有序转移与边界，强调顺序不可颠倒。

为理解数据来源的互补性，可先看来源对比。Online TTM 来自佩戴者视角的第一视角视频，提供逐帧的 SELF 、 TTM 、 TTO 与 BG 四态序列。Online-MMSI 来自多人群体推理游戏，提供说话目标、代词消解与被提及者标注。两者分别支撑以佩戴者为中心的状态判断与以人物为单位的关系判断。

| Dataset | Setting Ego | Setting Multi | Modalities V | Modalities A | Modalities T | Annotations Frame | Annotations 4-State | Annotations Target | Annotations Ref. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SocialDial [57] | × | × | × | × | ✓ | × | × | × | × |
| JRDB-Social [22] | × | ✓ | ✓ | ✓ | × | ✓ | × | × | × |
| EasyCom [13] | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | × | ✓ | × |
| Ego4D Social [18] | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | × | ✓ | × |
| MMSI [29] | × | ✓ | ✓ | ✓ | ✓ | × | × | ✓ | ✓ |
| Online TTM [14] | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | × |
| Online-MMSI [33] | × | ✓ | ✓ | ✓ | ✓ | × | × | ✓ | ✓ |

表格显示 SocialDial 与 JRDB-Social 等来源缺少四态或指称标注，而 Online TTM 兼具帧级、四态与目标信息，Online-MMSI 兼具目标与指称信息。两者合计提供 31,465 条与 8,952 条问答，覆盖 4,260 个片段约 22.13 小时。这种组合使评测同时包含佩戴者参与变化与多人物指称，避免单一来源只能看到局部关系。

评测采用任务宏平均准确率作为主要口径。设 \(c\) 表示 Core 、 Binary 或 Description-MCQ 中的一个部分，\(T_{c}\) 表示该部分包含的任务集合，\(Acc_{t}\) 表示单个任务上的测试准确率。上述均为标量百分比，取值在 0 到 100% 之间。每个任务权重相等，与其题目数量无关，层级分数同样按所属任务取平均。

\[\mathrm{Acc}_{c}=\frac{1}{|\mathcal{T}_{c}|}\sum_{t\in\mathcal{T}_{c}}\mathrm{Acc}_{t},\]

平均形式体现统计直觉，大题量任务不会淹没小任务，动态转移等难题与简单检测获得同等话语权。极端情形下，若某一任务准确率为零，即使其余任务满分，总体仍被明显拉低，从而暴露短板。该指标不进入梯度，仅用于排序、层级诊断与验证集检查点选择，避免只看总体正确数而忽视结构性弱项。

### 从标注对齐到人工核查的数据构建流程

构建从已有时间标注出发，将 Online TTM 的状态序列与片段端点、标记话语及转移事件对齐，推导说话角色、佩戴者参与与状态转移答案。将 Online-MMSI 的说话人、参与者关系与视觉颜色标记对齐，构造说话人、接收者与所指问题。每个问题有明确目标与时间锚点，同一片段可派生多题，但派生自同一片段的题目划入同一数据划分，避免信息泄漏。

五步流程把上述对齐转化为可评测数据。第一步汇集两类视频来源，第二步对齐互动状态与人物关系，第三步按 3 个层级与 3 种题型生成问答，第四步执行自动检查与人工核查并划分数据，第五步支撑适配训练与共享测试评测。下图按从左到右的箭头展示这一走向。

[![原论文 Figure 3：Construction and evaluation pipeline of MSIU-Bench.](https://arxiv.org/html/2611.40245v1/Fig2.png)](https://arxiv.org/html/2611.40245v1/Fig2.png)

*论文图 3：五步构建与评测流程从来源对齐经问答生成到适配评测（原论文 Figure 3）。*

画面像素显示 5 个色块横向排列并以灰色箭头连接。第二块并列 SELF 、 TTM 、 TTO 、 BG 4 个标签，下方画出说话人 A 指向接收者 B 的说话箭头与指向参照 C 的指称箭头。第三块并列 Core 、 Binary 与 Description-MCQ 3 种题型，第四块并列自动检查、人工核查与训练、验证、测试划分，第五块从预训练模型分出推理与经 LoRA 得到适配模型两路，最终汇入共享测试评测。

数据划分采用约 7 比 1 比 2 的比例，并在片段级别保持互斥。训练集用于有监督适配，验证集用于配置调试与检查点选择，测试集包含 8,116 个问答作为固定比较集合。3 个划分覆盖全部 24 项任务，同一片段的不同题型题目不会分散到不同划分。

| Component | Train | Validation | Test | Total |
| --- | --- | --- | --- | --- |
| Core | 15,860 | 2,218 | 4,545 | 22,623 |
| Binary | 9,696 | 1,352 | 2,782 | 13,830 |
| Description-MCQ | 2,776 | 399 | 789 | 3,964 |
| Overall | 28,332 | 3,969 | 8,116 | 40,417 |

表格给出 Core 共 22,623 条，其中训练 15,860 条，验证 2,218 条，测试 4,545 条。Binary 共 13,830 条，Description-MCQ 共 3,964 条，合计 40,417 条。Description-MCQ 的场景描述先由 Qwen3-VL-2B-Instruct 生成初稿，再由 Qwen2.5-Omni-7B 改写扩充，但说话人、关系与状态仍受来源标注约束，干扰项通过改动归属、场景或端点顺序构造。全部题目经过人工核查是否与音视频及文本一致。

### 适配训练如何只更新少量参数并保持测试公平

适配阶段在训练划分上对 4 个开放权重模型做有监督后训练，对象分别为 Qwen2.5-Omni-7B 、 Qwen2.5-Omni-3B 、 D-ORCA-8B-0210 与 Gemma-4-12B-it 。该阶段只使用训练划分中的问答对学习社交互动判断，不接触测试问题，也不利用测试信息调整超参。语言解码器中的注意力投影层与前馈网络为唯一可调范围，其余参数在整个过程中保持冻结。这种约束把改变量集中在解码侧的关联与推理环节，便于观察训练数据对互动理解的直接作用。4 个对象的家族与规模不同，统一流程使家族差异之外的训练效应可以并排比较。

#### 数据划分与检查点选择分工

数据集按视频片段级别划分，同一片段衍生的全部问题归入同一划分，避免同一场景同时出现在训练与测试中。训练划分提供 28,332 个问答对，验证划分提供 3,969 个问答对，测试划分固定为 8,116 个问答对，覆盖全部 24 项任务。训练划分为适配提供监督信号，验证划分用于在开发过程中选择检查点并确定配置，测试划分只在最终比较时使用。3 个划分在视频片段层面互不重叠，同一片段的不同评价部分也归入同一划分。这种 3 段分工把学习、选型与评价隔离开，使直接推理与适配后的分数建立在相同问题集合之上。

适配方法统一采用低秩适配 LoRA ，可调范围限定在语言解码器中的注意力投影层与前馈网络。秩为 8 ，缩放系数为 16 ，丢弃率为 0.05 ，优化器为 AdamW ，学习率为 5×10−5 ，权重衰减为 0 ，有效批大小为 8 。学习率先线性预热 3% 再按余弦衰减，预热之后平滑过渡到衰减阶段。上述取值在附录中统一给出，4 个模型共用同一组配置，不再按对象单独调整。这种统一取值使增益差异主要反映数据与模型自身的适配能力，而非超参搜索带来的偶然优势。

验证划分的得分决定保留哪一个检查点，测试划分不参与任何选型与调参。适配前后在同一固定测试集上比较，问题呈现方式与平均口径保持不变。训练划分覆盖身份对应、当前互动与动态变化 3 类监督，适配时模型同时见到三方面的示例。冻结除解码器指定层之外的全部参数，使改变量边界清晰，也便于复现。任何利用测试反馈回头调整的做法都被排除在流程之外，统一的选型规则与冻结边界为后文比较增益留下共同基础。

#### 输入构成与视频音频执行过程

推理时每个问题提供视频、问题、候选项与任务相关文本上下文，音频是否接入按各模型评测配置决定，输入按各自音视频接口格式化。选项顺序在全部模型之间保持固定，不提供示例，输入中不加入额外提示。视频、音频与文字上下文共同进入模型后，模型直接给出所选答案。这种固定呈现保证了直接推理与适配后评价使用相同的组织方式，使分数差异反映模型能力变化，而非输入差异。零示例设置避免了示例选择引入的偏置，也使跨家族比较更加公平。

视频采样按模型家族分别执行，帧数与像素预算随片段时长与接口能力调整。 Qwen2.5-Omni 与 Qwen3-Omni 指令版按 2 帧每秒采样，最多取 64 帧，单帧像素上限为 100,352 。 D-ORCA 按 0.5 秒间隔采样，最多取 128 帧，并做自适应尺寸调整。 HumanOmni 与 VideoLLaMA2.1-AV 分别均匀采样 32 帧与 8 帧，处理分辨率为 384×384 ， Ola 与 OmniVinci 使用 64 帧。不同家族的采样密度不同，但同一问题的选项顺序与上下文组织保持一致，从而把输入差异控制在接口允许的范围内。

时长较长的片段依赖按时长决定帧数的方案，最多取 768 帧，空间像素预算随帧数调整，该方案覆盖视频 SALMONN 系列、 Ming-Lite-Omni 系列、 Gemma 系列与 Qwen3-Omni 思考版。前沿闭源模型通过接口直接接收原始视频，按 1 帧每秒采样并采用低分辨率设置。以 1 秒片段为例可以直观理解密度，该示例数值由原文采样率推算，按 2 帧每秒计算 1 秒对应 2 帧，按 0.5 秒间隔计算 1 秒同样对应 2 帧。原文未披露中间张量形状与特征通道数，此处不补充任何维度假设，仅说明帧数随时间线性增长。

本地音频波形按 16 kHz 预处理，1 秒对应 16,000 个采样点，采样点随时间线性增长并经各自音视频接口送入模型。 HumanOmni 最多使用 30 秒音频， VideoLLaMA2.1-AV 采样 8 个时长各为 2 秒的音频片段，前沿闭源模型直接使用原始音轨。音频是否接入按各模型评测配置决定，不具备音频能力的接口按文字与视觉信息完成判断。预处理采样率统一为 16 kHz ，各模型的截断时长与分段方式保留原文差异，使执行过程与原文描述一致。

解码设置区分常规模式与思考模式，长度上限与采样方式在适配前后保持不变。多数模型在非推理模式下采用贪心解码，最大生成长度为 64 个词元。思考型模型允许最长 32,768 个词元，其中包含推理过程词元， Qwen3-Omni 思考版采用采样解码，采样温度为 0.6 ，累计概率阈值为 0.95 ，候选数为 20 。前沿闭源模型采用中等思考强度，生成预算同样为 32,768 个词元。统一的长度上限与各自固定的解码方式使答案抽取条件一致，便于在同一测试集上比较适配前后的变化。

#### 评价口径与无效答案处理

评价在固定的 8,116 个测试问答对上进行，核心部分、二元判断部分与描述选择部分分别报告任务宏平均准确率，每个任务权重相等，与任务内问题数量无关。核心部分为主要指标，层级得分按所属任务同样取等权平均。结构化任务还报告均衡准确率与宏平均 F1 值，并考察类别召回与误报分布，以发现总体准确率掩盖的不均衡现象。类别无真实样本时不计入平均，评价方向与指标含义在 3 个部分之间保持一致。任务宏平均先在任务内计算再跨任务等权平均，使问题数量不同的任务具有相同话语权。

无效或缺失的最终答案一律记为错误，并在类别统计中记为所属真实类别的漏检，不给予部分分数。答案顺序固定、零示例输入、按接口格式化的音视频呈现共同构成冻结的评价边界，适配前后均不改变。均衡准确率在类别层面等权平均，宏平均 F1 值综合考虑查准与查全的思想，两者与准确率相互补充。类别召回揭示模型漏掉了哪一类情形，误报分布揭示模型在何处过度判断，两者结合可以定位说话人归属与状态变化中的薄弱环节。

按片段级别隔离还有一层社交推理方面的考虑，同一段多人对话中的说话人身份、称呼关系与场景布置高度相关，若同一片段横跨训练与测试，模型可能依赖特定人物外观而非学会判断关系。把同一片段的全部问题放入同一划分，切断了依赖外观的捷径，使测试分数更能反映对说话人归属、称呼对象与状态变化的泛化能力。训练划分中的问答对覆盖全部任务类型，适配时模型同时见到身份对应、当前互动与动态变化 3 类监督，从而在同一数据条件下补齐感知、关系与时序三方面的证据链。上述安排既保留原文给出的全部超参与采样数值，也为理解增益来源提供可复现的共同基础。

### 前沿模型仍难跟踪动态变化而适配大幅缩小差距

评测协议强调公平与类别敏感。测试集固定为 8,116 个问答，按 Core 、 Binary 与 Description-MCQ 分别做任务宏平均，Core 为主要指标。对结构化任务还报告平衡准确率与宏平均 \(F1\) ，并检查类别召回与误报，以发现被总体准确率掩盖的不均表现。直接推理采用零样本形式，不提供示例。

主结果覆盖 21 个模型，包括 19 个开放权重与 2 个闭源模型。直接推理中 Gemini-4-Argon 以 66.35% 的 Core 任务宏平均准确率领先，开放权重中 video-SALMONN 2 Pro 32B 以 45.69% 居首。增大尺寸并不稳定提升动态推理，Pro 系列从 4B 增至 32B 时总体 Core 上升，但第三层级 Core 从 37.91% 降至 22.66% 。

| Model | Level 1 Core | Level 1 Binary | Level 1 D-MCQ | Level 2 Core | Level 2 Binary | Level 2 D-MCQ | Level 3 Core | Level 3 Binary | Level 3 D-MCQ | Overall Core | Overall Binary | Overall D-MCQ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Closed-source Models |  |  |  |  |  |  |  |  |  |  |  |  |
| Gemini-4-Argon [17] | 70.74 | 83.06 | 88.81 | 74.47 | 85.65 | 71.91 | 46.94 | 62.59 | 65.93 | 66.35 | 77.39 | 75.55 |
| Gemini-3.5-Flash-Lite [16] | 56.62 | 80.62 | 75.42 | 53.48 | 73.23 | 65.43 | 20.53 | 49.28 | 48.42 | 46.29 | 66.89 | 63.09 |
| Model Size ≥14B |  |  |  |  |  |  |  |  |  |  |  |  |
| Qwen3-Omni-30B-A3B-Instruct [53] | 40.00 | 56.84 | 69.46 | 47.39 | 54.58 | 69.66 | 13.69 | 46.52 | 47.25 | 36.50 | 52.40 | 62.13 |
| Nemotron-3-Nano-Omni-30B-A3B [12] | 28.59 | 72.15 | 81.82 | 32.29 | 55.11 | 64.61 | 20.61 | 49.15 | 50.00 | 28.14 | 56.91 | 65.47 |
| video-SALMONN 2 Pro 32B [44, 47] | 54.46 | 83.88 | 56.64 | 52.48 | 64.91 | 43.82 | 22.66 | 61.24 | 44.51 | 45.69 | 67.90 | 48.32 |
| Ming-Lite-Omni-1.5 [2] | 35.46 | 56.51 | 68.53 | 47.53 | 59.16 | 47.19 | 20.44 | 52.90 | 56.04 | 36.74 | 56.48 | 57.26 |
| Qwen3-Omni-30B-A3B-Thinking [53] | 47.07 | 72.80 | 76.69 | 53.25 | 68.79 | 61.80 | 31.05 | 58.41 | 50.00 | 45.64 | 66.22 | 62.83 |
| Model Size: 7B≤Size<14B |  |  |  |  |  |  |  |  |  |  |  |  |
| D-ORCA-8B-0210 [45] | 47.84 | 76.22 | 58.74 | 41.69 | 70.54 | 55.06 | 17.08 | 60.53 | 45.05 | 37.59 | 68.47 | 52.95 |
| Qwen2.5-Omni-7B [52] | 18.00 | 67.43 | 65.73 | 40.31 | 51.72 | 55.06 | 23.36 | 51.31 | 36.26 | 28.64 | 55.07 | 52.35 |
| MiniCPM-o 4.5 (9B) [10] | 38.89 | 66.29 | 68.76 | 46.41 | 69.73 | 50.56 | 20.54 | 60.45 | 29.67 | 37.44 | 65.87 | 49.67 |
| Ola-7B [35] | 25.86 | 63.03 | 66.43 | 40.40 | 55.89 | 39.89 | 17.66 | 56.64 | 38.46 | 29.87 | 57.73 | 48.26 |
| video-SALMONN 2+ 7B [44] | 16.54 | 53.42 | 59.21 | 36.79 | 51.23 | 38.76 | 29.06 | 52.08 | 36.26 | 28.11 | 52.00 | 44.75 |
| HumanOmni-7B [58] | 34.50 | 55.54 | 56.18 | 40.84 | 46.83 | 43.26 | 9.77 | 41.87 | 34.07 | 30.96 | 47.11 | 44.50 |
| VideoLLaMA2.1-7B-AV [8] | 18.11 | 62.54 | 56.64 | 39.02 | 48.49 | 38.76 | 32.54 | 42.17 | 34.62 | 30.43 | 49.51 | 43.34 |
| OmniVinci-9B [54] | 35.51 | 38.60 | 56.18 | 35.29 | 47.31 | 36.52 | 24.04 | 41.56 | 36.81 | 32.55 | 43.46 | 43.17 |
| Gemma-4-12B-it [46] | 25.79 | 52.93 | 77.86 | 27.72 | 57.34 | 60.11 | 32.94 | 58.55 | 41.76 | 28.38 | 56.76 | 59.91 |
| Model Size <7B |  |  |  |  |  |  |  |  |  |  |  |  |
| Qwen2.5-Omni-3B [52] | 19.28 | 42.83 | 68.07 | 26.28 | 49.64 | 53.93 | 27.96 | 46.54 | 34.07 | 24.36 | 47.09 | 52.02 |
| video-SALMONN 2+ 3B [44] | 37.23 | 41.53 | 62.70 | 31.53 | 48.51 | 38.76 | 24.91 | 53.61 | 31.32 | 31.77 | 48.66 | 44.26 |
| video-SALMONN 2 Pro 4B [44, 48] | 36.77 | 62.54 | 73.43 | 48.31 | 59.10 | 58.99 | 37.91 | 60.01 | 56.04 | 41.86 | 60.17 | 62.82 |
| Phi-4-multimodal-instruct (5.6B) [1] | 30.11 | 57.62 | 68.32 | 31.20 | 54.30 | 49.50 | 31.67 | 57.60 | 45.53 | 30.95 | 56.14 | 54.45 |
| Gemma-4-E2B-it (5.1B) [46] | 32.22 | 39.74 | 62.24 | 23.86 | 57.70 | 62.92 | 22.18 | 58.11 | 28.57 | 26.23 | 53.84 | 51.24 |
| LoRA Post-training [19] |  |  |  |  |  |  |  |  |  |  |  |  |
| Qwen2.5-Omni-7B + LoRA | 60.31 | 94.14 | 93.07 | 58.44 | 83.58 | 85.31 | 57.68 | 62.87 | 61.98 | 58.87 | 79.02 | 80.12 |
| Qwen2.5-Omni-3B + LoRA | 58.61 | 94.46 | 85.31 | 52.01 | 84.47 | 80.45 | 55.60 | 54.45 | 49.13 | 55.11 | 76.68 | 71.63 |
| D-ORCA-8B-0210 + LoRA | 63.11 | 93.49 | 92.77 | 60.75 | 86.66 | 87.44 | 66.40 | 61.84 | 67.68 | 62.95 | 79.90 | 82.63 |
| Gemma-4-12B-it + LoRA | 56.20 | 93.62 | 94.65 | 54.64 | 84.60 | 89.06 | 70.74 | 63.94 | 76.15 | 59.19 | 79.72 | 86.62 |

经 LoRA 适配后 4 个模型总体 Core 提升 25.36 个百分点至 30.81 个百分点。其中 D-ORCA-8B-0210 从 37.59% 升至 62.95% ，与 Gemini-4-Argon 相差 3.40 个百分点，并在 Binary 上以 79.90% 超过 77.39% 。Gemma-4-12B-it 在 Description-MCQ 上以 86.62% 超过 75.55% ，Qwen2.5-Omni-3B 从 24.36% 升至 55.11% ，超过全部开放权重直接推理结果。说话人与话语对应类任务增益较小，雷达图进一步展示这种不均。

为看清提升在哪些子任务上集中，可观察适配前后雷达图。图中每个辐条代表一个子任务，外圈按 Core 共 12 项、Binary 共 9 项与 Description-MCQ 共 3 项分组。3 条折线分别表示 D-ORCA 适配前、适配后与作为参照的 Gemini-4-Argon ，数值均为准确率百分比。

[![原论文 Figure 6：Task-level accuracy before and after LoRA adaptation of D-ORCA-8B-0210.](https://arxiv.org/html/2611.40245v1/Fig4.2.svg)](https://arxiv.org/html/2611.40245v1/Fig4.2.svg)

*论文图 6：D-ORCA 适配前后与参照模型在 24 项子任务上的准确率对比（原论文 Figure 6）。*

画面像素显示紫色基线多边形在多数辐条上最靠内，尤其在说话人与话语对应与视觉对应附近明显凹陷。黄色适配后多边形向外大幅扩张，在说话活动、状态关联、佩戴者参与、边界与两类描述题上接近或超过红色参照线。但在 SUG 、 VSG 、 ADD 、 PR 与 MP 等辐条上黄色仍明显内收，落后参照超过 30 个百分点，说明状态推理改善远大于身份对应改善，瓶颈在适配后依然存在。

### 准确率背后的类别不均与可复现边界

类别视角揭示总体数字掩盖的问题。Pro 32B 在说话活动检测上达 86.64% ，但在当前说话人角色上仅在 18 个佩戴者示例中找对 1 个，召回率为 5.56% ，而参照模型找对 16 个，召回率为 88.89% 。话语与说话人对应准确率分别为 28.28% 与 69.23% ，视觉对应分别为 23.08% 与 67.19% 。佩戴者参与判断中，未参与示例有 101 个被误判为参与，占 150 个中的 67.33% 。

为量化这种不均，附录对 5 个代表性直接推理模型补充任务宏平均的平衡准确率与宏平均 \(F1\) 。两项指标在每个任务内对类别取平均，再跨任务取平均，无真实示例的类别不参与平均，缺失答案记为漏检。下表集中呈现 Core 与 Binary 上的这两项补充结果。

| Model | Core BA | Core Macro-F1 | Binary BA | Binary Macro-F1 |
| --- | --- | --- | --- | --- |
| Gemini-4-Argon | 65.57 | 59.40 | 70.72 | 66.52 |
| video-SALMONN 2 Pro 32B | 36.16 | 30.36 | 61.24 | 57.73 |
| video-SALMONN 2 Pro 4B | 35.95 | 29.87 | 57.46 | 49.19 |
| D-ORCA-8B-0210 | 30.57 | 27.38 | 57.95 | 55.13 |
| MiniCPM-o 4.5 | 34.23 | 29.72 | 58.53 | 54.01 |

表格显示 Gemini-4-Argon 在 Core 与 Binary 的平衡准确率与宏平均 \(F1\) 上均为所列模型中最高。Pro 32B 与 Pro 4B 在 Core 平衡准确率上仅相差 0.21 个百分点，在宏平均 \(F1\) 上仅相差 0.49 个百分点，远小于总体准确率差距。D-ORCA 在 Core 上平衡准确率为 30.57% ，适配后虽在准确率上接近参照，但在类别平均口径下仍落后较多，说明少数类别的改善有限。

补充指标的计算目标是消除类别数量差异的影响。设 \(t\) 表示单个任务，\(C^{+}_{t}\) 表示测试集中有真实示例的类别集合。对每个类别 \(c\) ，\(TP_{t,c}\) 、 \(FP_{t,c}\) 与 \(FN_{t,c}\) 分别表示真正例、假正例与假负例，均为非负整数计数。平衡准确率对每类召回率取平均，宏平均 \(F1\) 对每类 \(F1\) 取平均，再按任务宏平均汇总，以百分比报告。

\[\begin{aligned} \displaystyle\mathrm{BA}_{t} \displaystyle=\frac{1}{|\mathcal{C}_{t}^{+}|}\sum_{c\in\mathcal{C}_{t}^{+}}\frac{\mathrm{TP}_{t,c}}{\mathrm{TP}_{t,c}+\mathrm{FN}_{t,c}}, \\ \displaystyle\mathrm{MacroF1}_{t} \displaystyle=\frac{1}{|\mathcal{C}_{t}^{+}|}\sum_{c\in\mathcal{C}_{t}^{+}}\frac{2\mathrm{TP}_{t,c}}{2\mathrm{TP}_{t,c}+\mathrm{FP}_{t,c}+\mathrm{FN}_{t,c}}. \end{aligned}\]

该形式使少数类别与多数类别权重相等，能暴露多数投票掩盖的漏检。极端情形下，若佩戴者说话类全部漏检，即使总体准确率因多数类正确而偏高，平衡准确率仍会被拉低。该输出不进入梯度，仅用于诊断与检查点分析，例如 Gemma 与 Qwen-3B 准确率增益相近，但前者平衡准确率多增 17.30 个百分点。原文表示数据与模型将公开，但本次没有收到可确认的公开链接，训练硬件与时延开销原文未披露，结论限于同一分布测试集。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：本地音频按 16 kHz 预处理，HumanOmni 最长取 30 秒，VideoLLaMA2.1-AV 取 8 段各 2 秒音频。视频方面 Qwen2.5-Omni 按 2 帧每秒采样，最多 64 帧，D-ORCA 按 0.5 秒间隔最多 128 帧，HumanOmni 与 VideoLLaMA2.1-AV 分别均匀取 32 帧与 8 帧，Gemini-4-Argon 经接口按 1 帧每秒接收原始视频。原文未披露编码器输出维度与码率。
- **训练与评测数据**：MSIU-Bench 包含 40,417 个问答对，覆盖 4,260 个视频片段，累计约 22.13 小时。Online TTM 提供 31,465 条，Online-MMSI 提供 8,952 条。按层级，第一层级 15,510 条，第二层级 18,087 条，第三层级 6,820 条。按题型，Core 22,623 条，Binary 13,830 条，Description-MCQ 3,964 条。训练 28,332 条，验证 3,969 条，测试 8,116 条，划分在片段级别互斥。
- **算力与训练耗时**：原文未披露训练所用硬件型号、数量、训练时长与显存占用。推理方面仅说明各模型采样帧数、音频接入方式与解码长度，以及 Gemini-4-Argon 经接口接收原始视频，未给出时延、吞吐或加速器配置。
- **核心超参数与配置**：LoRA 秩为 8，缩放系数为 16，丢弃率为 0.05，作用于语言解码器注意力投影层与前馈网络，优化器为 AdamW，学习率为 5×10−5，权重衰减为 0，有效批大小为 8，学习率先线性预热 3% 再按余弦衰减。多数模型贪心解码最大 64 个词元，思考型模型与 Gemini-4-Argon 最大 32,768 个词元，Qwen3-Omni-Thinking 采样温度为 0.6。
- **推理速度与部署开销**：原文未披露时延、前瞻窗口、实时系数、吞吐或显存开销。仅报告模型尺寸分组与准确率等效果指标，以及最大帧数与解码长度等推理配置，无法据此推断部署成本。
- **开源产物与协议状态**：原文表示数据集、评测基准与预训练模型将公开，但本次没有收到可确认的公开链接，当前是否可用无法判断。附录给出输入处理、解码与 LoRA 配置等复现细节，可支持在相同划分上重复评测流程。
- **附录与补充材料要点**：附录给出 24 项任务定义与时间锚点，四态 SELF、TTM、TTO、BG 含义，问答构造与干扰项设计，自动检查与人工核查流程，视频与音频采样、解码设置，LoRA 配置表，平衡准确率与宏平均 F1 定义，以及三组互补诊断示例与适配前后对比。未提供证明或许可限制说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.40245v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：40417个问答对覆盖4260个视频片段约22.13小时并按视频片段级约7比1比2不重叠划分，规模与泄漏控制扎实。

- 核心优势：8116测试上同时报告任务宏平均、平衡准确率宏F1、类别召回混淆矩阵及三成分互补定性例，诊断深入。

- 核心优势：训练集LoRA适配带来25.36至30.81个百分点Core提升且D-ORCA接近前沿，数据训练价值得到实证。

- 主要短板：数据集代码与适配权重均无可验证获取链接与许可证，仅口头称将公开提供。

- 主要短板：Description-MCQ以Qwen3-VL生成初稿经Qwen2.5-Omni改写扩充，可能引入模型生成偏差。

- 主要短板：数据源仅两类且多为社交推理游戏视频，语言文化覆盖未说明，开放域外推受限。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
