---
title: "Proact-VL2: Reinforcement Learning for Open-Ended Proactive Real-Time Streaming Interaction"
date: 2026-12-02
draft: false
tags: [语音交互, 音视频理解, 强化学习, 主观评测]
categories: [论文速递]
description: "针对开放式实时主动交互中单条示范无法评价多种合理行为的问题，本文用整段轨迹强化的多模态轨迹质量奖励优化 4B 模型，在域内总体 LiveU 6.32 、FinalQ 5.36 与轨迹质量 4.84 上取得展示列最高，代价是指导场景主动性与总体 LiveU 在部分切分上未同步占优且通用理解略低于基座。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01017"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从模仿单条示范到优化完整交互轨迹的实时主动交互"
paper_digest_original_title: "Proact-VL2: Reinforcement Learning for Open-Ended Proactive Real-Time Streaming Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01017v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01017v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01017v1.pdf"
paper_digest_primary_task: "语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-interaction","label":"语音交互"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对开放式实时主动交互中单条示范无法评价多种合理行为的问题，本文用整段轨迹强化的多模态轨迹质量奖励优化 4B 模型，在域内总体 LiveU 6.32 、FinalQ 5.36 与轨迹质量 4.84 上取得展示列最高，代价是指导场景主动性与总体 LiveU 在部分切分上未同步占优且通用理解略低于基座。"
paper_digest_reader_sections: [{"heading":"开放式实时陪伴为何不能只模仿单条示范","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"OpenProact 数据版图与单步决策的输入输出","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"因果展开如何把单步选择连成完整轨迹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多模态轨迹质量奖励与长度约束如何驱动优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内与域外评测显示交互质量提升与通用能力保持","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"奖励设计与长度约束的归因及行为变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Texas at Austin"],"name":"Jingyu Tang"},{"affiliations":["Microsoft Research"],"name":"Jinpei Ye"},{"affiliations":["University of Texas at Austin"],"name":"Keyang Xuan"},{"affiliations":["Microsoft Gaming"],"name":"Mingqi Wu"},{"affiliations":["University of Texas at Austin"],"name":"Jiaxin Pei"},{"affiliations":["Microsoft Research"],"name":"Jianxun Lian"}]
paper_digest_abstract_sha256: "2079fa47a04dba4b4696c6d5cc4bcd58244f129b2cefb5cff9932c5db4531684"
paper_digest_sidecars: {"citation.bib":{"sha256":"6a68383bed138ac26788724193567bf530642cd6bbc552468096fdf1bd8f964b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01017/citation.bib"},"citation.json":{"sha256":"65c02b891029157de06a6249b7dc737baaa59716bb6e2572b7c6283191c88fd5","url":"/audio-research-portal/client/papers/2026-12-02/2612-01017/citation.json"},"citation.ris":{"sha256":"576f546782c9ddc311229d723dc176fdcd9183bc35c5f075c0c6e21ff62bc571","url":"/audio-research-portal/client/papers/2026-12-02/2612-01017/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ea436a1845539b2e0b200119a7530ff96c02a06f9ce7f59b426c2c4f304505ff","url":"/audio-research-portal/client/papers/2026-12-02/2612-01017/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2e06f6cb50ffaa15d08b290eb575a5591a88916e4742256749a12f8c0dbb58a6"
paper_digest_api_reader_plan_sha256: "1a8de85ad05d69e5c5de3a05b1098cd3a5c35a6d384d98ae4cc990628449f43f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "27f91a6a5e746ab85926a38ec537baf086975b9b889a4230b783fffe0f9f1617"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "68f3e2852e38d24e7eb6c48f006a8b15ae04b5e218c6800b679f2b7591ccd597"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1a923bd987c77657357d53b98d59fd1afa1626ac517d3894d9d7883213e0f71d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "acd437f2a534e325a6912f8ff4b8ad6c944e644ac82f8702605bce95b44363df"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从模仿单条示范到优化完整交互轨迹的实时主动交互

> 英文题目：*[Proact-VL2: Reinforcement Learning for Open-Ended Proactive Real-Time Streaming Interaction](https://arxiv.org/abs/2612.01017v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.7/10 | 技术严谨 6.4/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.9/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Jingyu Tang：University of Texas at Austin
- Jinpei Ye：Microsoft Research
- Keyang Xuan：University of Texas at Austin
- Mingqi Wu：Microsoft Gaming
- Jiaxin Pei：University of Texas at Austin
- Jianxun Lian：Microsoft Research

## 📌 核心摘要

**问题与瓶颈：** 面向游戏解说、任务指导与协作展示等场景，AI 陪伴者需持续消费流式视频与搭档语音，在每秒 1 次的节奏上判断是否发声、何时发声与说什么，并在无事可说时保持沉默。现有主动流式模型多以监督微调拟合单条示范轨迹，在同一情境允许多种合理走法的开放式交互中失效，既不奖励同样恰当的替代行为，也不对整段轨迹的重复、脱节与抢话给出反馈。这种单轨迹拟合导致接地与协作难以优化，交互轨迹易偏离可见证据与对话动态。

**核心思路与方法架构：** 核心洞察是将优化目标从拟合单条示范改为直接优化整段因果展开轨迹的交互质量，让发声与沉默的联合决策对准上下文接地、适应性与人机协同。第一步由监督微调初始化可更新的策略模型，为强化学习提供流式发声起点。第二步让策略在 20 秒至 50 秒片段上逐秒消费 1 fps 视频帧与此前已完成的搭档语音，视频至多 50 帧且长边为 512 px，并在任务指令与人设约束下每步只产生不超过 6 个有效词的短语或沉默标记，历史输出逐秒追加为后续上下文以保留时序依赖。第三步对同一上下文采样的 4 条因果轨迹交由冻结的 gpt-5.2 评分模型在 1 至 10 分量表上打分并除以 10 得到多模态轨迹质量 MM-TrajQ，再叠加对超 6 词溢出的截断长度惩罚构成轨迹级奖励，使同样合理的替代走法也能获得反馈。第四步将奖励在组内标准化后以组相对策略优化让整条轨迹所有词元共享组相对优势并更新策略，监督微调约 7 小时、强化学习约 30 小时均在 8× NVIDIA H100 80GB GPU 上完成，从而绕开单轨迹拟合无法奖励替代行为的根本限制。

**关键实验与核心代价：** 在域外留出评测域总体上，Proact-VL2RL 相对 Proact-VL2SFT 的主动性 F1 (↑) 从 0.7671 提高到 0.7953，终稿质量 FinalQ (↑) 从 4.15 提高到 5.48，多模态轨迹质量 MM-TrajQ (↑) 从 2.01 提高到 5.11，而流式可用性 LiveU (↑) 从 5.75 略降为 5.70。域内评测中 Proact-VL2RL 的主动性 F1 为 .780，并取得总体 LiveU、FinalQ 与 MM-TrajQ 最优。20 个片段的人评在 1 至 10 分量表上从 Proact-VL2SFT 的 3.87 提高到 Proact-VL2RL 的 6.18，平均配对提升为 2.32 分，95% 配对自助置信区间为 [1.63, 3.02]，19/20 个片段强化学习占优。关键消融显示，增加长度惩罚后超长步占比从 1.13% 降为 0.03%，MM-TrajQ 从 4.74 提高到 4.84，几乎消除每 100 秒一次以上的突发超长输出。通用视频理解上 Proact-VL2RL 在 MVBench 为 61.9，在 Video-MME 无字幕与有字幕上为 54.7 与 55.5，相对 Qwen3-VL-4B-Instruct 基座的 63.3、56.0 与 55.5 基本保持，仅小幅回落。

**适用边界与深读导览：** 上述结论依赖每秒 1 次决策、每步至多 6 个词的流式协议与 gpt-5.2 轨迹打分，在未实测端到端延迟与真实部署抢话容忍的条件下成立，域外验证仅覆盖三个新来源且人评仅 20 个片段。欲复核因果展开公式、奖励实现与三套评分细则，可查阅长文方法概述和架构中的公式说明与训练配置，以及细节详述与附录提示词原文。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 开放式实时陪伴为何不能只模仿单条示范

实时陪伴要求模型在游戏解说、任务指导与协作展示中持续观看视频流，自主决定是否开口、何时开口以及说什么，沉默本身也是合法选择。同一时刻往往存在多种合理做法，例如进球得分后既可强调关键传球，也可解释防守环节的疏漏，若搭档正在讲解，等待片刻或补充新的观察同样成立。交互质量取决于整段发言与活动进程的配合，而非与某条参考轨迹的字面一致，这也是开放式实时交互与预设事件检测的根本差别。

输入是按秒展开的视频块序列、此前已完成的搭档语音、任务说明与角色设定，输出是每秒一个决策，要么输出 [SILENT] ，要么输出一段短语音。原文把单步语音上限设为 6 个词，跨秒可自然延续为完整长句，从而保持可听的流式语速。4 个场景覆盖单人解说、协作解说、第一人称指导与双人幻灯片展示，数据源跨越游戏、体育与日常任务，评测同时关注主动性、即时可用性与合并文本质量。

#### 从单步模仿到整段评价

既有实时视频大模型多用监督微调学习何时说话，有的辅以显式触发模块或门控头，训练目标集中在检测预设事件或回答指定问题。Proact-VL 把监督扩展到更多开放场景，但逐帧模仿示范仍有两个结构性短板，一是只提高示范行为的似然，没有为同样合理的替代选择留出得分空间，二是逐点匹配不评价整段交互，随时间累积的重复、脱节或抢话得不到显式反馈。为缓解静默偏置，原文采用加权监督目标，将重复空闲静默权重降至 0.12，搭档讲解期间的让位静默权重设为 0.35，发言后首个静默步权重为 1.0，静默后首个发言步权重提高至 1.5，随后两步分别为 1.3 与 1.15，使沉默与发言的边界更易学习。

在此基础上，训练按因果方式展开整段交互，每一步决策都会进入后续历史，模型基于已揭示的视频、已完成的搭档语音与已有输出逐秒生成，最终形成完整轨迹再统一评价。评价采用多模态轨迹质量分，对同一上下文的 4 条轨迹联合打分，每条给出 1 分至 10 分的整数，考察视觉依据、时机、连贯性与搭档配合，而不要求复述参考文本。单步超长语音另设长度惩罚，每秒超出 6 个词的部分按比例扣分，以保证流式输出的真实感。

#### 以轨迹质量为优化目标

即使能看到历史上下文，若无轨迹级信号，模型仍难以判断贡献是否重复、是否跟上事件变化、是否与搭档的讲解冲突。开放式交互因此需要把优化对象从单步示范转向整段行为，既容许多种有效做法，又能评价决策之间的时间依赖。本文用强化学习实现这一转向，用整段轨迹奖励替代单点参考匹配，并在新构建的 OpenProact 数据上验证，该数据覆盖监督微调与强化学习划分以及域内与域外评测，为比较不同奖励与训练方式提供了完整基础。

### OpenProact 数据版图与单步决策的输入输出

#### 数据混合与场景覆盖

与最近的 Proact-VL 基线相比，本文保留流式逐秒决策的总体框架，替换了训练目标。监督微调仍用于初始化，但新增轨迹级强化学习，奖励直接评价完整交互的依据、适应与协同，不要求复现单条参考。数据侧新建 OpenProact ，监督部分包含 39,156 个片段共 461.3 小时，强化学习部分包含 1,453 个独立片段共 17.2 小时，评测分为域内 2,000 个片段与域外 481 个片段。

为理解数据混合如何支撑开放式学习，先看 OpenProact 的来源与时长分布环图，它把 4 个交互类型、十余个数据源与训练评测用途放在同一视图，有助于判断各场景的权重与域外留出的部分。监督与强化学习的时长差异与域外占比在此一目了然。

[![原论文 Figure 1：Data sources and duration distribution of OpenProact.](https://arxiv.org/html/2612.01017v1/figures/dataset_source_proportion.png)](https://arxiv.org/html/2612.01017v1/figures/dataset_source_proportion.png)

*论文图 1：OpenProact 数据来源与时长占比环图，内圈为交互类型，中圈为数据源，外圈区分训练与评测用途（原论文 Figure 1）。*

像素显示内圈按颜色区分单人解说、协作解说、指导与协作展示 4 类，中圈标注各来源的时长占比，例如 EPIC-KITCHENS 11.2% 、HoloAssist 11.0% 与 Minecraft 8.6% ，外圈用浅色带区分训练与域内评测，另以细条标出 TFT 0.5% 、COA 0.2% 与 EgoExoLearn 0.4% 的域外评测，中心注明总量 507.2 小时。取 1 秒协作窗口为例，策略每秒输入 2 帧，帧面积预算为 128×282 至 196×282 像素，原文未披露编码后的张量形状、通道数与码本维度。

#### 单秒决策的因果输入

单步决策的形式化目标是给定因果可见上下文，输出语音或显式静默符号，其中 V 表示已见视频，U 表示搭档已完成语音，y 表示历史输出，c 表示任务与角色等静态条件，输出空间为文本集合与静默符号的并集。每秒只能使用截至当前的信息，未来信息不可见。

\[y_{t}\sim\pi_{\theta}\left(\cdot\mid V_{\leq t},U^{\mathrm{partner}}_{\lt t},y_{\lt t},c\right),\qquad y_{t}\in\mathcal{Y}\cup\{\textsc{[SILENT]}\},\]

该式的统计直觉是把是否说话与说什么统一为同一个条件分布，每秒上下文只包含因果可用的信息，搭档在当前秒内新产生的语音要到下 1 秒才可见，从而杜绝使用未来信息。若长期无事件且搭档持续发言，分布应把大部分概率放在静默上，若出现关键事件或明确交接点，语音概率应上升。采样得到的输出会直接写入后续所有步骤的历史，影响下 1 秒输入与整条轨迹奖励，梯度经由整条轨迹的优势值回传，而非只纠正单步与参考的差异。

### 因果展开如何把单步选择连成完整轨迹

#### 从单步到整段的拼接规则

轨迹采样从首秒开始因果展开，每步根据截至当前的历史产生输出，再追加到历史后进入下 1 秒，全程覆盖 20 秒至 50 秒的片段，最多 50 个决策。采样使用温度 1.2 与前 10 个词元截断，每步最多生成 100 个新词元，搭档语音在完成后的下 1 秒才可见并保留原始时间戳以度量重叠。生成内容保留在对话历史中，使每个决策都成为后续决策的上下文。

完整交互轨迹被定义为 T 个逐秒输出的有序序列，后续奖励以整条序列为单位打分，而非对单步分别打分，其中 T 为片段总秒数，序列元素包含语音与静默两种状态。该定义把分散的单步选择打包为可评价的整体。

\[\tau=(y_{1},\ldots,y_{T}),\]

该式的物理直觉是把时间依赖显式化，先前的说话、沉默与时机选择都会改变后续的语境与评价，整条序列构成一次可被打分的交互过程。若模型全程沉默，序列退化为静默串，奖励只能反映错失机会，若每秒都说话，序列则因密度过高与抢话受到惩罚。整条序列的组内标准化优势会赋给其中每个词元，驱动策略向高质量的整段行为移动，而非孤立地提高某秒的似然。

监督微调为强化学习提供起点，初始化自 Qwen3-VL-4B-Instruct ，在 OpenProact-SFT 上训练 2 轮。为缓解静默偏置，重复的空闲静默权重降为 0.12 ，搭档让位静默权重为 0.35 ，模型发言后的首个静默权重为 1.0 ，静默后的首次发言加权为 1.5 ，随后两步分别为 1.3 与 1.15 ，其余输出保持权重 1 。视觉编码器冻结，语言模型的注意力与投影使用秩 64 的低秩适配，投影层参与训练。

### 多模态轨迹质量奖励与长度约束如何驱动优化

#### 轨迹质量评分与最终奖励

多模态轨迹质量由 gpt-5.2 担任评委，每次输入每秒 1 帧、最多 50 帧、长边 512 像素的视频，附带角色设定、一条参考轨迹与同一上下文的 4 条采样轨迹。评委按解说、指导与展示 3 类量表给出 1 分至 10 分的整数，考察依据、时机、特异性、连续性、有用性与搭档协同，不要求与参考逐字匹配，实质等价才允许并列，以缓解绝对打分的偏差。

最终奖励把语义分与长度惩罚线性组合，语义项为整数分除以 10 ，长度项为 0 至 1 之间的超长比例，权重分别设为 2 与 1 ，组内标准化后用于分组相对策略优化，全部词元共享所在轨迹的优势。该设计使高质量且符合语速的轨迹获得正向推动，低质或超长轨迹受到抑制。其中语义分来自同上下文联合打分，长度项只统计说话步的溢出。

\[R(\tau_{i})=w_{\mathrm{MTQ}}R_{\mathrm{MTQ}}(\tau_{i})-\lambda_{\mathrm{len}}P_{\mathrm{len}}(\tau_{i}).\]

该式的统计直觉是用可比的组内排名替代绝对拟合，同一上下文的 4 条轨迹共享一次评委调用，分数差异直接转化为优势差异。若某条轨迹得 10 分且无超长，奖励接近 2 ，若得 1 分且严重超长，奖励接近负值，极端分差拉开更新步长。整条轨迹共享同一优势，全部词元沿同一方向更新，使何时说与说什么的联合选择得到整体信用分配，而非单步交叉熵的逐点牵引。

#### 长度惩罚的具体计算

长度惩罚统计每条发言轨迹中超出 6 个有效词的部分，空格分词计数为基础，结尾省略号视为延续标记不计罚，其余每个省略号折算为 6 个有效词。超出部分按每 6 词 0.1 累加，再除以 60 并截断到 1 ，只在说话步累积，静默步不参与。该计算把语速上限编码为连续可比的数值，便于与语义分直接加权。

\[P_{\mathrm{len}}(\tau)=\min\!\left(1,\ \frac{1}{60}\sum_{t:\,m_{t}=1}\max\!\bigl(0,\ \tilde{w}(y_{t})-6\bigr)\right).\]

该式的物理直觉是把流式语速约束为可用的预算，正常短句的惩罚为 0 ，突发长段按溢出量线性增长，极端刷屏被截断到 1 而不再放大。若无此项，模型可用单秒长独白骗取语义分，实测超长率达 1.13% 。优化采用分组相对策略优化，每批 8 个上下文，每组 4 条轨迹，KL 系数 0.01 ，熵系数为 0 ，冻结整个视觉模块，仅更新语言模型全部参数，单轮 1,992 个片段共 249 步。

### 域内与域外评测显示交互质量提升与通用能力保持

#### 评测协议与公平性前提

评测覆盖域内 OpenProact-ID 的 2,000 个片段共 23.1 小时、域外 TFT 、COA 与 EgoExoLearn 的 481 个片段共 5.6 小时，以及 MVBench 与 Video-MME 通用理解。指标方向均为越高越好，主动性 F1 比较逐秒说话与参考窗口的重合，LiveU 评价时机、密度与口语清晰度，FinalQ 评价合并文本的保真、连贯与信息量，多模态轨迹质量评价完整视听轨迹。训练规模为 4B 参数，基线包含 3B 至 7B 模型与闭源系统，全部因果评测，每步输入 2 帧，解码上限 64 个新词元。

下表精简展示总体列，保留全部 8 个可比模型，用于比较 4B 强化学习模型与更大规模基线的总体主动性与交互质量。总体列聚合 4 个场景，主动性 F1 越高越好，三项质量指标同样越高越好，便于一眼判断强化学习是否在保持主动性的同时提升质量。

| Model | Size | Overall F1 | Overall LiveU | Overall FQ | Overall MT. |
| --- | --- | --- | --- | --- | --- |
| StreamingVLM | 7B | .655 | 2.77 | 3.35 | 2.48 |
| LiveCC | 7B | .652 | 3.91 | 5.05 | 3.29 |
| MMDuet2 | 3B | .159 | 2.68 | 3.80 | 2.55 |
| Mage-VL | 5B | .137 | 3.09 | 3.97 | 2.81 |
| Proact-VL | 7B | .660 | 6.20 | 5.26 | 4.46 |
| Gemini Live | – | .498 | 5.86 | 4.34 | 4.63 |
| Proact-VL2SFT | 4B | .784 | 6.06 | 4.77 | 3.79 |
| Proact-VL2RL | 4B | .780 | 6.32 | 5.36 | 4.84 |

总体列显示 Proact-VL2RL 在 LiveU 6.32 、FinalQ 5.36 与多模态轨迹质量 4.84 上为展示列中的最高值，主动性 F1 为 0.780 ，略低于同系列监督模型的 0.784 ，保持基本相当。相比 7B 的 Proact-VL 与 LiveCC ，4B 强化学习模型在三项质量指标上均占优，相比 3B 的 MMDuet2 与 5B 的 Mage-VL 优势更为明显。以上均为 gpt-5.2 自动打分，另有 20 个片段的人工盲评显示强化学习平均分从 3.87 升至 6.18 ，20 个片段中有 19 个提升，Spearman 相关系数为 0.917 ，表明自动趋势与人工判断一致。

#### 域外泛化与通用理解

域外评测只使用训练未见的 TFT 、COA 与 EgoExoLearn ，下表列出监督与强化学习在总体与各域的表现，用于检验泛化能力。总体行汇总三域，单域行分别对应解说与指导的不同分布，有助于判断提升是否依赖特定领域。

| Method | OOD Domain | F1↑ | LiveU↑ | FinalQ↑ | MM-TrajQ↑ |
| --- | --- | --- | --- | --- | --- |
| Proact-VL2SFT | Overall | 0.7671 | 5.75 | 4.15 | 2.01 |
| Proact-VL2SFT | TFT | 0.8181 | 6.00 | 4.05 | 1.70 |
| Proact-VL2SFT | COA | 0.8288 | 5.67 | 3.74 | 1.81 |
| Proact-VL2SFT | EgoExoLearn | 0.6233 | 5.53 | 4.41 | 2.40 |
| Proact-VL2RL | Overall | 0.7953 | 5.70 | 5.48 | 5.11 |
| Proact-VL2RL | TFT | 0.8551 | 5.69 | 5.46 | 5.46 |
| Proact-VL2RL | COA | 0.8644 | 5.51 | 5.31 | 5.33 |
| Proact-VL2RL | EgoExoLearn | 0.6005 | 5.79 | 5.56 | 4.66 |

总体上强化学习把 FinalQ 从 4.15 提升至 5.48 ，把多模态轨迹质量从 2.01 提升至 5.11 ，主动性 F1 从 0.7671 提升至 0.7953 ，3 个域的 FinalQ 与轨迹质量均同步上升。代价是总体 LiveU 从 5.75 微降至 5.70 ，EgoExoLearn 域的主动性从 0.6233 降至 0.6005 ，说明流式节奏并未在所有切分上同步获益，这是需要正视的未胜出项。

为检验是否损伤通用视频理解，下表在 MVBench 与 Video-MME 上比较基座与微调模型，分数越高越好，测试采用 8 帧均匀采样与相同解码配置。基座为 Qwen3-VL-4B-Instruct ，对比包含 MMDuet2 与两个阶段的 Proact-VL2 模型。

| Model | MVBench↑ | Video-MME↑ w/o subs | Video-MME↑ w/ subs |
| --- | --- | --- | --- |
| Qwen3-VL-4B-Instruct | 63.3 | 56.0 | 55.5 |
| MMDuet2 | 62.1 | 52.1 | 53.4 |
| Proact-VL2SFT | 61.4 | 52.4 | 55.3 |
| Proact-VL2RL | 61.9 | 54.7 | 55.5 |

基座 Qwen3-VL-4B-Instruct 在三列为 63.3 、56.0 与 55.5 ，强化学习模型为 61.9 、54.7 与 55.5 ，分别下降 1.4 分、1.3 分与持平，基本保持通用能力。相比监督模型的 61.4 、52.4 与 55.3 ，强化学习在三列分别回升 0.5 分、2.3 分与 0.2 分，与 MMDuet2 的 62.1 、52.1 与 53.4 相比互有高低，未出现大幅退化。

#### 人工评测与主动性度量

主动性 F1 在 1 秒粒度上池化全部有效片段的命中与预测，分子为 2 倍交集，分母为预测与参考之和，完全匹配才计分，无时间容差，无参考语音的片段不计入，空预测只贡献漏检。该定义使多说与漏说同时受到惩罚。

\[\mathrm{F1}=\frac{2\sum_{i}\sum_{t=1}^{T_{i}}m_{i,t}g_{i,t}}{\sum_{i}\sum_{t=1}^{T_{i}}\left(m_{i,t}+g_{i,t}\right)}.\]

该式的统计直觉是把整组评测折算为精确率与召回率的调和平均，兼顾多说与漏说。若模型从不说话，分子为 0 则分数为 0 ，若全部命中且无多余，分数为 1 。分数驱动对说话时机的整体判断，但不评价内容质量，需与 LiveU 、FinalQ 与轨迹质量联合解读，梯度层面本文不直接优化该式，仅将其作为评测侧的被动观测。

人工评测进一步验证自动指标，界面同时呈现视频、时间对齐字幕、任务条件与参考轨迹，要求标注者按 1 分至 10 分量表打分，先看该界面的布局有助于理解盲评流程。标注者需区分模型与搭档字幕，并在去除原声后独立打分。

[![原论文 Figure 4：Web interface used for the model-blinded human evaluation of Proact-VL, Proact-VL2SFT, and…](https://arxiv.org/html/2612.01017v1/figures/human_annotation.png)](https://arxiv.org/html/2612.01017v1/figures/human_annotation.png)

*论文图 4：人工盲评网页界面，同步呈现视频、时间对齐字幕、任务条件与评分表单（原论文 Figure 4）。*

像素显示顶部为任务条件折叠栏，中部为 44 秒的游戏视频，进度为 0:14 / 0:44 ，字幕叠加显示模型输出，绿色与蓝色标签区分模型与搭档，下方列出参考转录折叠栏。评分区展示与自动评委相同的系统提示作为人工指南，底部为 1 分至 10 分的下拉框、备注框与保存按钮，6 名标注者对 60 组片段模型对完成 180 次评分，强化学习在 20 个共享片段上的人均提升为 2.32 分。

### 奖励设计与长度约束的归因及行为变化

#### 参考匹配奖励与轨迹质量奖励的对比

为分离强化学习本身与奖励设计的作用，3 种奖励使用相同采样与惩罚，仅替换语义项，下表精简展示指导场景与总体列，用于对比参考匹配与轨迹质量两种思路。指导场景最能体现参考匹配的优势，总体列则反映开放场景的平均效果。

| Reward | Guidance F1 | Guidance LiveU | Guidance FQ | Guidance MT. | Overall F1 | Overall LiveU | Overall FQ | Overall MT. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Original PAUC | .098 | 2.58 | 2.00 | 1.96 | .427 | 3.35 | 3.67 | 2.80 |
| MMDuet2 PAUC | .620 | 5.84 | 4.37 | 3.37 | .674 | 6.73 | 4.51 | 4.09 |
| Ours | .525 | 6.59 | 5.27 | 4.05 | .780 | 6.32 | 5.36 | 4.84 |

总体列显示本文奖励在主动性 F1 0.780 、FinalQ 5.36 与轨迹质量 4.84 上为展示列中的最高值，而 MMDuet2 参考匹配奖励在总体 LiveU 上以 6.73 高于 6.32 ，并在指导场景主动性上以 0.620 高于 0.525 。原文解释指导最不开放，每条指令应超前于特定动作，更接近唯一正确答案，因而时机匹配占优，在更开放的解说场景中轨迹质量奖励的总体优势更为明显，但节奏维度的差距说明提升仍有空间。

优化多模态轨迹质量易导致单步超长输出，下表比较有无长度惩罚时的质量与超长率，超长定义为单秒说话步超过 6 个词的比例。两行分别对应仅用语义奖励与加入长度惩罚的完整奖励，质量越高越好，超长率越低越好。

| Reward | MM-TrajQ ↑ | Overlength (%) ↓ |
| --- | --- | --- |
| 2RMTQ | 4.74 | 1.13 |
| 2RMTQ−Plen | 4.84 | 0.03 |

仅优化语义项时轨迹质量为 4.74 ，超长率为 1.13% ，约每 100 秒出现一次以上突发长输出，加入长度惩罚后质量升至 4.84 ，提升 0.10 ，超长率降至 0.03% ，相对下降 97.3% ，几乎消除违规。质量与约束同步改善表明惩罚没有以牺牲内容为代价换取语速，而是纠正了此前的奖励漏洞。原文未报告温度、KL 系数与采样数的消融，归因集中于奖励两项。

#### 行为层面的错误率与多样性

除分数外，行为诊断关注依据错误、状态追踪错误与词汇多样性，先看 4 组条形图的坐标方向与误差线，有助于判断改进是否伴随模式窄化。左两图越低越好，左下越高越好，右下越低越好，颜色区分 3 个模型。

[![原论文 Figure 2：Behavioral analysis of proactive interaction policies.](https://arxiv.org/html/2612.01017v1/figures/failure_pattern.png)](https://arxiv.org/html/2612.01017v1/figures/failure_pattern.png)

*论文图 2：行为诊断四组条形图，含依据错误、状态追踪错误与两项词汇多样性指标（原论文 Figure 2）。*

像素显示左上多模态依据错误越低越好，监督模型为 27.6% ，Proact-VL 为 13.8% ，强化学习降至 8.8% 。右上状态追踪错误同样越低越好，三者为 30.6% 、23.0% 与 24.1% ，强化学习优于监督模型，但略高于 Proact-VL ，构成一处未反超。左下词汇多样性越高越好，三者为 0.885 、0.777 与 0.907 ，右下跨输出相似度越低越好，三者为 0.250 、0.272 与 0.215 ，强化学习在多样性两项上均为展示列中的最优值，误差线显示组间差异稳定。

### 假设边界、复现前提与选型建议

结论成立依赖若干前提，评委为 gpt-5.2 ，片段长 20 秒至 50 秒，每秒 1 次决策，单步上限 6 个词，搭档语音以文本形式延迟 1 秒可见。数据源以英文解说与合成语音为主，视觉为游戏、体育与日常任务，音频采样率与声学特征原文未披露，完整长视频流式评测被明确排除，域外仅覆盖 TFT 、COA 与 EgoExoLearn 3 个来源。

复现需要区分四件事，代码、权重、数据与系统是否可直接运行。原文未披露三者的公开下载信息，本次未收到可验证的来源绑定，无法确认开箱可用。数据划分与超参记录完整，监督 39,156 个片段与强化学习 1,992 个片段的配比、8 帧评测与贪心解码上限 64 词元均可照搬，附录给出全部提示词与量表，具备按文复现评测流程的条件。

选型上开放解说与协作展示更适合轨迹质量奖励，指导场景若追求时机精确可兼顾参考匹配思路，但需接受内容多样性的损失。部署时应保留每秒静默选项与搭档延迟机制，监控超长率与状态追踪错误，示例中街机格斗的误报格挡与沙盒游戏的游泳指导滞后已分别被纠正，但状态追踪仍未全面超越上一代模型，上线前应在目标域补做人工盲评。

试听与核查建议对照时间戳字幕与参考轨迹逐秒检查，重点看事件发生后约 1 秒内是否给出视觉可支持的短句，搭档说话时是否等待自然交接，指导是否超前于动作起始而非事后复述。若在新场景中复现，应先固定解码与帧率配置，再比较监督与强化学习在 FinalQ 与轨迹质量上的差值，避免只看主动性 F1 的高低做取舍。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与声学特征规格，视觉侧训练每秒 2 帧，每秒 1 次决策，单步说话上限 6 个词，强化学习片段长 20 秒至 50 秒，评测帧面积预算 128×282 至 196×282 像素。
- **训练与评测数据**：监督微调使用 OpenProact-SFT 的 39,156 个片段，共 461.3 小时，强化学习使用 OpenProact-RL 的 1,453 个独立片段，共 17.2 小时，按 6:12:8:1 比例采样 1,992 个训练片段，评测使用 OpenProact-ID 的 2,000 个片段，共 23.1 小时，以及 OpenProact-OOD 的 481 个片段，共 5.6 小时，另用 MVBench 与 Video-MME 检验通用视频理解。
- **算力与训练耗时**：使用 8 张 NVIDIA H100 80 GB GPU 训练，监督微调约 7 小时，强化学习约 30 小时，轨迹采样温度 1.2 ，每步最多 100 个新词元，评测时贪心解码，每步最多 64 个新词元。
- **核心超参数与配置**：初始化自 Qwen3-VL-4B-Instruct ，监督微调采用低秩适配秩 64 缩放 128 丢弃 0.05 ，学习率峰值 1×10−4 ，强化学习采用分组相对策略优化每组 4 条轨迹，KL 系数 0.01 ，奖励权重 2 与长度惩罚权重 1 ，单轮 1,992 个片段共 249 步。
- **推理速度与部署开销**：每秒 1 次说话或静默决策，训练每步输入 2 帧，评测保持相同冻结配置，原文未披露延迟吞吐与显存占用的完整测量，未报告 RTF 与 TTFA 数值。
- **开源产物与协议状态**：原文未披露代码权重数据与演示页的公开下载信息，本次未收到可验证的来源绑定，无法确认是否可直接运行。
- **附录与补充材料要点**：附录给出监督微调与因果采样的超参，长度惩罚实现，评测因果协议与三类指标定义，数据构建与划分统计，人工评测流程与失败标注提示词，以及完整的多模态轨迹质量评分标准。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01017v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：因果轨迹展开使每步决策追加为后续上下文，整轨共享组相对优势并以GRPO直接优化交互质量。

- 核心优势：域内保留8系统总体对比与两种PAUC奖励对照及长度惩罚消融，域外三来源与通用理解验证齐备。

- 主要短板：语义奖励与交互指标均依赖gpt-5.2闭源评判，存在评判与被评模型同源偏差风险。

- 主要短板：宣称每秒1次实时流式决策，却明确未实测端到端延迟与真实部署抢话容忍。

- 主要短板：指导场景F1与总体LiveU不及参考匹配奖励，域外LiveU略降且人评仅20个片段。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
