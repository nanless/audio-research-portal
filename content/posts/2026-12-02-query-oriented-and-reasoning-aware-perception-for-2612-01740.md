---
title: "Query-Oriented and Reasoning-Aware Perception for Versatile Speech Understanding"
date: 2026-12-02
draft: false
tags: [音频问答, 音频推理, 可验证奖励强化学习, SFT]
categories: [论文速递]
description: "本文提出感知器与推理器解耦的 PERE 框架与 QRPO 强化学习算法，使感知随查询选择方面并生成有助于推理的描述，在 MMAU、MMSU、MMAR 与 AIR-Bench 上取得增益，代价是两步串行延迟与对描述质量的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01740"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "面向查询与推理的语音感知：PERE 如何先选方面再写描述"
paper_digest_original_title: "Query-Oriented and Reasoning-Aware Perception for Versatile Speech Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01740v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01740v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01740v1.pdf"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.sft","label":"SFT"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出感知器与推理器解耦的 PERE 框架与 QRPO 强化学习算法，使感知随查询选择方面并生成有助于推理的描述，在 MMAU、MMSU、MMAR 与 AIR-Bench 上取得增益，代价是两步串行延迟与对描述质量的依赖。"
paper_digest_reader_sections: [{"heading":"感知与推理脱节：通用描述为何难以支撑语音问答","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"PERE 总览：可插拔感知器与推理器如何分工协作","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"数据筛选与双目标微调：六维感知方面的构建方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"QRPO 强化学习：三项奖励如何对齐感知与推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三类评测下的主结果：选择题与开放式问答的增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与训练动态：各阶段与奖励分量的真实贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界代价与复现核对：何时选用模块化解耦","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong"],"name":"Weidong Chen"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Yayue Deng"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Rongjie Huang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Jiankun Zhao"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Yuanyuan Wang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Helen M. Meng"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Xixin Wu"}]
paper_digest_abstract_sha256: "ae797b3e77ea0ef380b7913bddc1390cb9e8ed8bf328f2797839622e776ad249"
paper_digest_sidecars: {"citation.bib":{"sha256":"5fe33bbc2d5635c78fed611c1fe39ee3d3c198bd23f9414a0f597d4d68841094","url":"/audio-research-portal/client/papers/2026-12-02/2612-01740/citation.bib"},"citation.json":{"sha256":"e47891fbd7dd1d055865876364cc6ab24d4693de5aad117a78fd6834f63ab39d","url":"/audio-research-portal/client/papers/2026-12-02/2612-01740/citation.json"},"citation.ris":{"sha256":"b4bd427940fc43a7d7ed89372fe132a74884c155fed2dff62b728e4ba78ba113","url":"/audio-research-portal/client/papers/2026-12-02/2612-01740/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4f63099e6ce9fed710ba8c0844976cc355faa2065c1c9b223527c82a9ad9d0c6","url":"/audio-research-portal/client/papers/2026-12-02/2612-01740/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bbe94b9e41c4e022f66de8508176dacd49d0351fdcd9ce1ea499ac0e57439da1"
paper_digest_api_reader_plan_sha256: "e5cb7b940e50720eaa8e4c32e74723044c4e399a2386cb997f343e53c109c47f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d84427d9289de48d78f80cb30fd6adffccc9cfec9a6e0fac2fcba7772d579cd6"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "86c8aacc5a6242f4af050331a5015b09f1d9e89269ac54d47f45f7bb1d957593"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f318fb867618a1aa05318fdcaa5a10ee421b49003f93b1e150a51f62c6252ae2"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "98da02671e625316ea5ac3ad9cf0a5d1d3c74c1c27080a975f7b97be1bbec47a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 面向查询与推理的语音感知：PERE 如何先选方面再写描述

> 英文题目：*[Query-Oriented and Reasoning-Aware Perception for Versatile Speech Understanding](https://arxiv.org/abs/2612.01740v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[SFT](/audio-research-portal/papers/?concept=method.sft)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Weidong Chen：The Chinese University of Hong Kong
- Yayue Deng：The Chinese University of Hong Kong
- Rongjie Huang：The Chinese University of Hong Kong
- Jiankun Zhao：The Chinese University of Hong Kong
- Yuanyuan Wang：The Chinese University of Hong Kong
- Helen M. Meng：The Chinese University of Hong Kong
- Xixin Wu：The Chinese University of Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 该工作处理语音理解问答，输入为语音信号与自然语言查询，在常规多项选择评测中还附带 4 个候选答案，输出为所选答案或开放回答。现有直接回答式语音语言模型把感知与推理纠缠在同一解码过程中，难以检查感知了何种信息以及如何支撑回答。另一类显式感知方法先生成与查询无关的通用描述，再交由推理模块作答，常遗漏回答当前查询所需的关键证据。更根本的困难在于感知与推理相互依赖，推理需要何种证据决定感知目标，而感知质量又决定推理上限，割裂两者难以实现可靠问答。

**核心思路与方法架构：** 与最接近的通用描述加推理基线相比，PERE 的实质增量是把感知改为面向查询且推理感知，保留模块化解耦但新增显式方面选择与回答正确性奖励对齐。给定一个语音、查询与候选项元组，可训练的感知器（Perceiver）先从 6 类感知方面中选出回答该查询所需的最小子集，方面覆盖词汇语义内容、意图语用、情感、韵律表达、流利度与说话人特质，再仅依据所选方面生成简洁的推理感知描述。随后冻结的推理器（Reasoner）只读文本描述与查询及候选项并推理作答，可换用任意现成大语言模型而无需重训感知器。训练分两阶段，先用弱音频贡献子集做双目标监督微调以学会格式与保真描述，再在强音频贡献子集上用面向查询与推理感知的优化（Query-Oriented and Reasoning-Aware Perception Optimization，简称 QRPO）强化学习，以格式奖励、方面选择 F1 奖励与回答正确性奖励联合优化感知，使感知过程直接服务下游推理。

**关键实验与核心代价：** 在常规多项选择设置下，以准确率（accuracy，越高越好 ↑）比较，MMAU Test-mini 上 PERE 为 74.47，高于最强可比基线 Qwen2.5-Omni-7B 的 70.57，MMAU Test 上为 69.73，高于 Qwen2.5-Omni-7B 的 68.90，MMSU 平均准确率为 63.16，高于 Qwen2.5-Omni-7B 的 60.57，其中感知子集为 48.01，推理子集为 80.36，MMAR 为 64.93，高于 EvA 的 63.01。在更贴近实际的感知器盲测与开放回答设置中，PERE 仍保持领先，开放设置下 MMAU Test-mini 的大模型评委评分（1 至 10 分，越高越好 ↑）为 6.20，高于 Qwen2.5-Omni-7B 的 5.68，AIR-Bench 语音问答为 8.32，高于 Qwen2.5-Omni-7B 的 7.79。该开放评测未采用 MOS 或 UTMOS 等语音质量指标，另有 10 名人工参与的 1 至 5 分描述忠实度评测佐证 PERE 更贴合音频。消融显示完整 QRPO 贡献最大，去除回答奖励或方面选择 F1 奖励均导致回落，而直接在基座上做强化学习则在 MMSU 上从 59.59 降至 58.83。代价方面，PERE 平均每查询生成 99.50 个感知词元，感知器延迟为 1.28 s / 查询，高于端到端基线的 5.53 个词元与 0.17 s，但远低于通用描述基线的 508.47 个词元与 20.28 s。

**适用边界与深读导览：** 上述结论成立前提是短语音问答与多项选择或大模型评委评分协议，未覆盖音乐与环境声，也未在真实部署噪声与长时对话中验证。模块化串行推理带来额外延迟与显存占用，且推理器仅见文本描述，感知遗漏无法被纠正。欲深究方面定义与筛选提示、QRPO 目标推导及统一推理器对照、长音频与延迟分析，可查阅下文方法概述与架构、实验结果与附录提示模板章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 感知与推理脱节：通用描述为何难以支撑语音问答

#### 感知范式与任务设定

现有语音语言模型多在预训练大语言模型上接入语音编码能力，使同一模型兼顾识别、描述与问答。一种主流做法是隐式感知，直接由端到端模型输出答案，感知与推理相互纠缠，难以检查究竟捕获了何种信息，也难以定向优化感知过程。另一类做法先生成通用描述再进行推理，但描述内容与当前查询无关，经常遗漏回答所需的关键证据，模态差异还会削弱主干原有的推理能力。

本文任务的输入为语音信号、用户查询与可选的 4 个候选项，输出为正确选项序号或开放式文本回答。感知器先在 6 个感知方面中判断回答当前查询需要哪些信息，再围绕这些方面抽取语音证据并组织成面向推理的描述。推理器只读取查询、可选候选项与描述中的文字信息进行推理并给出最终回答，本身参数保持冻结，可由现成的不同大语言模型充当。这种分工使感知过程可见可查，也使推理能力可以直接随基础模型的进步而替换提升。

6 个方面覆盖词义内容、意图语用、情感心境、韵律表达、流畅度与说话人特征，分别对应字面信息、交际目标、情绪强度、语速重音、停顿清晰度以及年龄口音等线索。感知器先输出最小方面子集，再输出对应证据描述，推理器随后结合查询与描述完成推理。这种先选后述的顺序使描述长度随查询收敛，避免冗长通用描述淹没关键证据，也为错误追溯留下可检查的中间表示。

#### 感知与推理的耦合矛盾

核心矛盾在于感知与推理本应相互决定，回答需要何种信息决定了应当感知哪些方面，而推理质量又取决于感知信息的相关性与表达方式。例如，询问说话人情绪需要关注情感与韵律，询问工作地点需要关注词义内容，询问重读强调则需结合词义与韵律。固定策略或通用描述无法随查询切换焦点，在需要外部知识或细粒度韵律证据时容易出现偏差。面向查询的感知因此先做方面选择，再生成描述，使证据组织方式贴合后续推理的信息需求。

为学会这种感知方式，训练分为监督微调与强化学习两个阶段。监督微调把主干改造为先输出方面集合再输出结构化描述的感知模块，同时保留直接作答能力以避免语音理解能力受损。强化学习阶段以方面选择的一致性与最终回答的正确性作为奖励信号，引导感知器选择更贴合查询的方面，并以更有利于推理的方式表达证据。数据组织上先抽取查询相关的最小方面子集，再把思维链中的感知内容改写为简洁描述，并筛选出仅凭描述即可恢复正确答案的样本用于训练。同一语音查询组合在两种提示下分别学习感知描述与保留作答，强化学习则从监督微调检查点继续优化，使感知与推理逐步对齐。

#### 评测条件的现实转向

常规选择题的候选项本身带有语义线索，模型可能依靠选项匹配而非真正的语音感知与推理作答，从而偏离真实部署场景。真实应用通常只提供语音与查询，没有候选项可供比对。因此，原文在保留常规选择题的同时，引入感知器盲测与开放式评测，以更严格地检验感知是否捕获了与查询相关的证据，以及描述是否有助于后续推理过程。

常规选择题在 MMAU、MMSU 与 MMAR 的语音子集上报告准确率。感知器盲测向感知器隐去选项，仅向推理器提供选项，仍用准确率衡量。开放式条件完全隐去选项，由大模型裁判按 1 到 10 分打分，并在 AIR-Bench 的语音问答分支上进一步验证。3 种条件形成由宽松到严格的对照，既保留与已有工作的可比性，又能暴露通用描述在无选项条件下的不足。感知器盲测限制感知器只能见语音与查询，基线同样只给语音与查询输入，以保证比较条件一致。开放式评测把各基线输出送入同一推理器生成最终回答，再由裁判打分，从而分离感知质量与推理能力的影响。

### PERE 总览：可插拔感知器与推理器如何分工协作

PERE 把系统拆分为可训练的感知器与冻结的推理器，感知器负责判断回答当前查询需要哪些感知方面，并生成面向推理的文本描述。推理器仅接收查询、可选候选项与描述进行纯文本推理，可由任意现成大语言模型充当，无需重新训练。这种解耦保留了显式描述的可检查性，同时使感知过程随查询动态变化，是相对直接作答与通用描述基线的实质增量。

为理解 3 类流程的差异，可以先看感知与推理的连接方式。下图从左到右展示了直接作答、通用描述再推理，以及本文提出的面向查询感知再推理，箭头表示信息流向，方框表示模型与中间文本，颜色区分可训练与冻结模块，有助于定位解耦的位置。

[![原论文 Figure 1：Comparison of speech perception paradigms.](https://arxiv.org/html/2612.01740v1/introduction.png)](https://arxiv.org/html/2612.01740v1/introduction.png)

*论文图 1：隐式作答通用描述与面向查询感知的三类流程信息流向对比（原论文 Figure 1）。*

像素显示，图上部左侧为传统端到端模型由语音与查询直接输出编号答案，中部为感知模型经通用文本再交由推理器作答。下部橙色感知器接收两个设问提示，先输出方面标签如韵律，再输出包含音高起伏与能量变化的描述，最后由推理器输出肯定回答。该对比说明只有下部流程显式建模了感知目标的选择与表达优化，而前两者分别存在纠缠与无关的问题。

训练中仅更新感知器参数，推理器始终冻结，推理时为两步串行调用，感知器先解码方面与描述，再由推理器解码答案。原文未披露采样率、帧长、步长、码率与特征维度等信号规格，也未给出张量形状与帧率变化，因此端到端只能在符号层面描述为语音加查询与选项到方面加描述再到答案，不虚构任何维度数值与 1 秒样本的帧数。

### 数据筛选与双目标微调：六维感知方面的构建方式

训练数据全部来自 AudioMCQ 的 SpeechCraft 子集，侧重语音理解而非通用音频或音乐理解。经过筛选后，弱音频贡献子集包含 74,475 个样本，强音频贡献子集包含 124,051 个样本。弱子集随机留出 500 个样本作验证，强子集留出 1,000 个样本作验证。双目标有监督微调将弱子集复制为两份，有效训练与验证实例分别增至 147,950 个与 1,000 个，分别用于感知专用与答案保持目标。

下图展示了整体框架与两阶段划分，左侧橙色区域为有监督微调，右侧蓝色区域为强化学习，火焰与雪花图标分别表示可训练与冻结，右侧还列出可替换的推理器系列。理解该布局有助于定位数据筛选与微调的作用，以及感知器输出如何成为推理器的输入。

[![原论文 Figure 2：Overview of the PERE framework.](https://arxiv.org/html/2612.01740v1/training.png)](https://arxiv.org/html/2612.01740v1/training.png)

*论文图 2：感知器与推理器分工及有监督微调与强化学习两阶段总体布局（原论文 Figure 2）。*

像素显示，语音、查询与候选项进入橙色感知器，输出方面与描述，再与查询和选项一同进入蓝色推理器得到答案。为构造监督信号，方面选择以查询、选项集、思维链与答案序号为输入，输出最小必要方面子集。输入符号分别对应查询文本、4 个候选项、思维链与 1 到 4 的答案序号，输出为 6 维全集的子集，用于约束描述应聚焦的语音维度。

\[\phi(q_{i},O_{i},R_{i},y_{i})=\mathcal{A}_{i}\subseteq\mathcal{A},\]

该式的直觉是用大模型从完整问答线索中反推回答所需的最小感知维度，避免通用描述的冗余，6 维集合覆盖词义内容、意图语用、情感、韵律、流利度与说话人特征。若查询仅需词义，子集可能只含词义内容一项。若查询涉及多人情绪，则需同时包含情感与韵律。若集合估计过大，描述会混入无关信息并增加推理负担。若估计过小，关键证据缺失会使过滤器无法由描述恢复正确答案，样本将被剔除。该子集既作为微调的结构化目标，也作为强化学习中方面奖励的参照。

### QRPO 强化学习：三项奖励如何对齐感知与推理

强化学习阶段从有监督微调检查点出发，在强音频贡献子集上优化感知器，每个输入采样 8 组序列化输出，每组解析为预测方面集与生成描述，再交由冻结的推理器生成答案。训练时推理器为 Qwen2-7B-Instruct，评测时替换为 Qwen3-30B-A3B-Instruct-2507。采样最大长度为 512，温度为 1.2，top-p 为 0.92，top-k 为 20，重复惩罚为 1.05，奖励权重分别设为 0.1、0.2 与 0.7，KL 系数固定为 0.05。

下图为 QRPO 流程，左侧为感知器与参考模型间的散度约束，中部为多组方面与描述经推理器得到答案，右侧为三项奖励汇合为总奖励再经组内计算得到优势并回传更新。读图时可沿箭头追踪采样、评分与更新 3 段路径，注意奖励分支与策略更新的闭环关系。

[![原论文 Figure 4：Overview of the QRPO procedure.](https://arxiv.org/html/2612.01740v1/QRPO.png)](https://arxiv.org/html/2612.01740v1/QRPO.png)

*论文图 4：QRPO 多组采样三项奖励汇合与组内归一化更新流程（原论文 Figure 4）。*

像素显示，感知器输出的多组方面与描述分别进入格式奖励、方面选择奖励与回答奖励分支，回答奖励比较系统回答与正确答案是否一致，方面奖励比较预测方面集与真实方面集的重合程度。记预测集合与真实集合的交集大小与各自大小，可得基于调和平均的重合度量。该度量为后续加权总奖励提供查询相关性的直接信号，与格式和回答信号共同决定每组采样的优劣。

\[R_{\mathrm{asp},i}^{g}=\mathrm{F1}(\hat{\mathcal{A}}_{i}^{g},\mathcal{A}_{i})=\frac{2\left|\hat{\mathcal{A}}_{i}^{g}\cap\mathcal{A}_{i}\right|}{\left|\hat{\mathcal{A}}_{i}^{g}\right|+\left|\mathcal{A}_{i}\right|}.\]

该式的统计直觉是用 F1 平衡查准与查全，避免只预测单一方面或预测全部 6 个方面两种极端。若预测为空集或与真实集无交集，分子为零，奖励为零。若预测与真实完全一致，奖励为 1。若预测过多，分母增大会拉低得分。该奖励与格式奖励和回答奖励按权重求和为每组总奖励。记组内均值与标准差、裁剪阈值与 KL 系数，可得带长度归一与裁剪的优化目标，用于稳定更新感知器参数。

\[\begin{split}\mathcal{J}_{\mathrm{QRPO}}(\theta)={}&\mathbb{E}_{x_{i}\sim\mathcal{D}_{\mathrm{PERE}}^{\mathrm{strong}},\,\{o_{i}^{g}\}_{g=1}^{G}\sim\pi_{\theta_{\mathrm{old}}}(\cdot\mid x_{i})}\Bigg[\frac{1}{G}\sum_{g=1}^{G}\frac{1}{|o_{i}^{g}|}\sum_{\tau=1}^{|o_{i}^{g}|}\\ &\min\big(\rho_{i,\tau}^{g}A_{i}^{g},\;\mathrm{clip}(\rho_{i,\tau}^{g},1-\epsilon,1+\epsilon)\,A_{i}^{g}\big)-\beta\,\mathbb{D}_{\mathrm{KL}}\!\left[\pi_{\theta}\,\|\,\pi_{\mathrm{ref}}\right]\Bigg],\end{split}\]

该目标的优化直觉是在保持与参考策略接近的同时，放大组内相对更优的采样轨迹。若某组总奖励高于组均值，优势为正，对应位置的似然被推高。若优势为负，对应输出被抑制。重要性比率裁剪防止单步更新过大，KL 项约束偏离有监督微调检查点。极端情况下，若组内奖励全部相等，标准差接近零，需以微小常数保证数值稳定。优化结果直接改变感知器参数，使其生成更有助于推理器答对的方面与描述。

### 三类评测下的主结果：选择题与开放式问答的增益

评测覆盖常规选择题、感知器盲测与开放式 3 类条件，常规选择题部分沿用原文或排行榜报道的数字，盲测与开放式则用官方检查点在统一流程下重新评测。盲测与开放式中所有基线的输出均送入与 PERE 相同的推理器生成最终回答，以保证比较条件一致。常规与盲测报告准确率，开放式由大模型裁判按 1 到 10 分打分。训练规模、参数量与是否提供选项等公平性前提在解读增益时需要一并考虑。

下面的精简子表摘选常规与盲测条件下的代表性基线与 PERE，列为模型、MMAU Test-mini、MMSU 平均值与 MMAR，便于对照初始化主干与强基线的差异。该子表保留了可实际运行的直接作答主干与通用描述对照，隐去的细节列未在本次展示中列出，解读时只依据可见列进行比较。

| Model | MMAU Test-mini | MMSU Avg | MMAR |
| --- | --- | --- | --- |
| EvA (Xie et al., 2026) | 68.47 | 62.24 | 63.01 |
| Qwen2.5-Omni-7B (Xu et al., 2025a) | 70.57 | 60.57 | 59.86 |
| PERE (Ours) | 74.47 | 63.16 | 64.93 |
| Qwen2.5-Omni-7B (Xu et al., 2025a) | 58.86 | 60.50 | 47.96 |
| PERE (Ours) | 65.47 | 64.14 | 57.14 |

在所展示的子表中，常规条件下 PERE 在 MMAU Test-mini、MMSU 平均值与 MMAR 三列的数值高于同列其余可比行，分别达到 74.47%、63.16% 与 64.93%，相对初始化主干与通用描述基线均有提升。盲测条件下差距进一步拉大，PERE 在三列分别达到 65.47%、64.14% 与 57.14%，而直接作答基线在隐去选项后下降明显。该对比表明查询相关描述在无选项时更具价值，代价是两步串行推理带来额外延迟，且开放式分数依赖大模型裁判，缺少人工听测的直接验证。

为剥离推理器与数据的影响，附录采用同一推理器、提示与评分流程重新评测所有基线，微调对照也在相同数据上训练。下面的精简子表摘选该统一评测中的部分强基线、微调对照与 PERE，列保持与上表可比，重点观察方法本身而非推理器强弱带来的差异。

| Model | MMAU Test-mini | MMAU Test | MMSU Avg | MMAR |
| --- | --- | --- | --- | --- |
| Audio Flamingo 3 (Ghosh et al., 2026) | 64.86 | 61.33 | 57.08 | 53.40 |
| Qwen2.5-Omni-7B (Xu et al., 2025a) | 65.77 | 65.87 | 59.58 | 50.34 |
| Qwen2.5-Omni-7B (Fine-tuned) | 70.87 | 67.77 | 59.21 | 52.72 |
| PERE (Ours) | 74.47 | 69.73 | 63.16 | 64.93 |

在统一推理器条件下，PERE 仍在 MMAU Test-mini、MMAU Test、MMSU 平均值与 MMAR 上高于所展示的其余行，分别达到 74.47%、69.73%、63.16% 与 64.93%，而同数据微调的直接作答对照明显落后，尤其在 MMAR 上差距显著。这说明增益并非仅来自更强的推理器或额外数据。原文完整 Table 1（本精简表未列出）中的开放式分数显示 PERE 在 MMAU、MMSU、MMAR 与 AIR-Bench 上分别达到 6.20 分、5.96 分、5.62 分与 8.32 分，但该分数来自大模型裁判，缺少人工听测与置信区间，解读时需保留裁判偏好的不确定性。

### 消融与训练动态：各阶段与奖励分量的真实贡献

消融从感知范式、训练阶段与奖励分量三方面验证增益来源，对照包括隐式直接作答、通用描述加推理器、未训练即拼接推理器，以及仅强化学习、去掉方面显式建模与去掉单项奖励等变体。所有结果在选择题条件下报告准确率，AIR-Bench 分支报告 1 到 10 分，有助于区分数据增量与方法增量的贡献，也有助于发现训练稳定性与奖励设计的问题。

下面的精简子表摘选隐式基线、通用描述、答案保持微调、去掉回答奖励与完整 PERE，列为 MMAU Test-mini、MMSU 平均值、MMAR 与 AIR-Bench，用于观察阶段性提升与单项奖励的缺失代价。该子表未列出其余奖励变体与数据划分对照，讨论范围限定在可见行列之内。

| Variant | MMAU Test-mini | MMSU Avg | MMAR | AIR Bench |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 70.57 | 60.57 | 59.86 | 7.79 |
| Generic Captions + Reasoner | 71.77 | 60.49 | 59.18 | 7.67 |
| + Answer-preserving SFT | 71.17 | 62.16 | 59.52 | 8.23 |
| + QRPO w/o Rrsp | 72.07 | 61.90 | 60.82 | 8.16 |
| + QRPO (PERE) | 74.47 | 63.16 | 64.93 | 8.32 |

在所展示的子表中，完整 PERE 在四列分别达到 74.47%、63.16%、64.93% 与 8.32 分，高于同表其余可比行。通用描述在 MMAU Test-mini 上虽高于隐式基线，但在 MMAR 与 AIR-Bench 上未形成一致优势，说明任务无关描述常遗漏关键证据。答案保持微调相对感知专用阶段有所提升，而去掉回答奖励后在 MMSU 平均值与 MMAR 上均回落。这表明查询相关性与回答正确性信号共同决定了最终增益，缺少任一分量都会削弱对齐效果。

为观察优化过程的稳定性，下图展示了 3 类感知器主干随训练步数变化的 4 组奖励曲线，横轴为训练步数，纵轴为奖励值，四宫格分别为总奖励、格式奖励、方面奖励与回答奖励，图例区分 3 种主干颜色。阅读时应先确认坐标方向与量级，再比较曲线的相对位置与上升速度，避免将不同宫格的数值直接对比。

[![原论文 Figure 5：Reward curves during QRPO training.](https://arxiv.org/html/2612.01740v1/grpo_rewards.svg)](https://arxiv.org/html/2612.01740v1/grpo_rewards.svg)

*论文图 5：三类感知器主干随训练步数变化的四组奖励曲线走势（原论文 Figure 5）。*

像素显示，格式奖励在全程保持在 0.90 以上，迅速升至 0.98 附近并保持平稳，说明有监督微调学到的结构化格式在强化学习中得以保留。方面奖励与回答奖励均呈稳步上升，总奖励随之由约 1.70 到 2.10 升至约 2.50 到 2.60。早期绿线在多宫格中略高，后期红线在总奖励、方面奖励与回答奖励上反超并伴随小幅波动，蓝线在回答奖励上始终偏低。图注说明总奖励为三项的非加权和，与训练所用的加权组合不同，解读时不宜直接等同优化目标，但上升趋势仍表明感知逐步向查询相关与推理友好方向改进。

### 边界代价与复现核对：何时选用模块化解耦

当前框架面向语音理解设计，6 维方面分类针对语言内容、韵律与说话人属性，若直接用于音乐或环境声，需要重新定义感知维度。训练语料仅来自单一来源数据集，规模相对有限，弱到强的划分虽有增益，但混合训练的对比显示差距不大，说明数据策略仍有优化空间。由于推理器仅依据描述作答，感知遗漏或误判会直接传导至最终答案，无法由后续推理纠正，多说话人计数错误即属此类失效。

下面的完整子表列出端到端基线、通用描述流程与 PERE 的分模块与总计延迟及 token 数，用于量化模块化解耦的真实代价。该表区分感知器与推理器的各自开销，总计列便于比较端到端单遍解码与两步串行调用在计算量上的差异。

| Method | Latency (Seconds / Query) Perceiver | Latency (Seconds / Query) Reasoner | Latency (Seconds / Query) Total | Tokens / Query Perceiver | Tokens / Query Reasoner | Tokens / Query Total |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | – | – | 0.17 | – | – | 5.53 |
| Generic Captions + Reasoner | 20.28 | 0.42 | 20.70 | 508.47 | 7.32 | 515.79 |
| PERE (Ours) | 1.28 | 0.29 | 1.57 | 99.50 | 5.74 | 105.24 |

在单张 H100 上，端到端基线每查询仅需 0.17 秒与 5.53 个 token，通用描述流程因平均生成 508.47 个 token，感知器延迟高达 20.28 秒，总计 20.70 秒与 515.79 个 token。PERE 将描述压缩至平均 99.50 个 token，感知器延迟降至 1.28 秒，总计 1.57 秒与 105.24 个 token，推理器延迟也由 0.42 秒降至 0.29 秒。精简描述既降低自身解码开销，也减小推理器上下文负担，但仍慢于单遍直接作答，这是可解释性与准确性的权衡，长音频与多说话人场景仍需重点验证。

复现核对方面，原文披露了模型初始化、优化器、学习率、批量、采样与奖励权重等关键超参数，以及训练与评测划分，但未披露采样率与特征维度，系统不可直接依据本文复现信号前端。证据中没有确认可用的作者代码、权重或数据公开记录，因此不声称已开源。工程选型上，若部署对延迟敏感且可接受黑盒作答，端到端更经济。若需要可检查的证据链与跨大模型复用推理能力，且能承担约 1.60 秒级的串行开销，PERE 的精简查询相关描述是更稳妥的选择。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率与特征维度，仅说明输入为语音信号加文本查询与可选候选项，输出为方面标签加文本描述，不虚构张量形状与帧率。
- **训练与评测数据**：训练数据来自 AudioMCQ 的 SpeechCraft 子集，弱音频贡献子集含 74,475 个样本，强音频贡献子集含 124,051 个样本，分别留出 500 个与 1,000 个样本作验证，双目标复制后有效训练与验证量为 147,950 个与 1,000 个，评测覆盖 MMAU MMSU MMAR 与 AIR-Bench 语音问答分支。
- **算力与训练耗时**：使用 16 张 NVIDIA H100 GPU，以 bfloat16 精度与 DeepSpeed ZeRO-2 训练，有监督微调 5 轮，强化学习 1 轮，推理器在训练与评测阶段分别使用不同大语言模型且始终冻结。
- **核心超参数与配置**：优化器为 AdamW，学习率为 1×10-6，余弦退火，预热比例为 0.05，每输入采样 8 组，最大生成长度为 512，温度为 1.2，top-p 为 0.92，top-k 为 20，重复惩罚为 1.05，奖励权重为 0.1 0.2 与 0.7，KL 系数为 0.05。
- **推理速度与部署开销**：单张 H100 上端到端基线每查询为 0.17 秒与 5.53 个 token，通用描述流程为 20.70 秒与 515.79 个 token，PERE 为 1.57 秒与 105.24 个 token，其中感知器为 1.28 秒与 99.50 个 token，推理器为 0.29 秒与 5.74 个 token。
- **开源产物与协议状态**：原文未给出可验证的代码权重与数据公开链接，本次收到的证据中也没有确认可用的作者资源，因此不声称代码已公开或模型可直接下载运行。
- **附录与补充材料要点**：附录给出六维方面定义与多类提示模板，统一推理器评测，不同感知器与推理器替换，数据筛选与弱到强划分，奖励曲线，长音频，延迟与 token 统计，查询相关案例与说话人计数失效分析，并在附录 L 说明音乐环境声与延迟等局限。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01740v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：PERE在MMAU Test-mini达74.47%超越Qwen2.5-Omni-7B的70.57%，MMAR达64.93%领先EvA，并在感知器盲测与开放回答设置下持续领先。

- 核心优势：提出六方面显式最小子集选择与简洁描述生成，以格式与方面F1及回答正确性三奖励做QRPO联合优化并形式化GRPO目标。

- 核心优势：直接消融覆盖双目标SFT与三奖励逐项去除及无SFT直接强化退化负结果，并以统一推理器对照排除数据与推理器增益。

- 主要短板：方面真值、描述与过滤均由Qwen系列模型生成判定，开放评测又用同族模型作评委，可能引入偏好偏差且无置信区间。

- 主要短板：忠实度人工评测仅10个音频片段共20条描述样本量过小，长音频绝对性能下降且稳定性未经统计检验支撑。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
