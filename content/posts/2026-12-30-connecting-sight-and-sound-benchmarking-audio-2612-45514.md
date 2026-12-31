---
title: "Connecting Sight and Sound: Benchmarking Audio-Visual Scene Graph Generation"
date: 2026-12-30
draft: false
tags: [音视频理解, 基准设计, 基准测试, 音视频]
categories: [论文速递]
description: "AVSG 用 1,024 个人工校正片段把节点识别与三类关系分开评分，结果显示节点较易而关系较难、去音频带来的变化因关系族而异，LoRA 提高图准确率却尚未证明会提高音频–音频关系对声学的利用。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45514"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音频–视觉场景图生成如何被测量：节点、关系与声学贡献"
paper_digest_original_title: "Connecting Sight and Sound: Benchmarking Audio-Visual Scene Graph Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45514v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45514v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45514v1.pdf"
paper_digest_version_manifest_sha256: "4d3d822c716438bcbf46cf3112866075407e37f6335c1bcbcdfc5004cef7806b"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 8.0
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AVSG 用 1,024 个人工校正片段把节点识别与三类关系分开评分，结果显示节点较易而关系较难、去音频带来的变化因关系族而异，LoRA 提高图准确率却尚未证明会提高音频–音频关系对声学的利用。"
paper_digest_reader_sections: [{"heading":"可见物体与可听事件为何需要共同关系结构","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从视频与音频到受约束节点和三类关系","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"固定词表下的图匹配：节点先对齐，边再分配","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"人工校正、盲审与音频显著取样限定的参考图","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"节点较易、关系较难：原始基准与开源模型比较","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去音频与微调：图准确率提高不等于声学信息用得更好","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"类级匹配、单参考与未报告的部署指标构成边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Dallas"],"name":"Yuanqing Wang"},{"affiliations":["The University of Texas at Dallas"],"name":"Shijian Deng"},{"affiliations":["The University of Texas at Dallas"],"name":"Baris Coskunuzer"},{"affiliations":["The University of Texas at Dallas"],"name":"Yapeng Tian"}]
paper_digest_abstract_sha256: "aee0a2922c3d3c1e3820af4f6c7d414c9b59ee469da39127fe902bfacf1d18c6"
paper_digest_sidecars: {"citation.bib":{"sha256":"fcc9c281e47dad1e65093db7e842483348fed5a68a7b988ff8e8e9ed1ef67f17","url":"/audio-research-portal/client/papers/2026-12-30/2612-45514/citation.bib"},"citation.json":{"sha256":"caeee815bd4a851494e7d70c529bf9c39f886e6c19a8d5951c26f463542d2c43","url":"/audio-research-portal/client/papers/2026-12-30/2612-45514/citation.json"},"citation.ris":{"sha256":"f8659bed62bd81fce648be7c0a1f44350579a925be5d29cc3967e47d565c3147","url":"/audio-research-portal/client/papers/2026-12-30/2612-45514/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"88e66f696ea0876479c7c9c02ef92cb86986b4312667d6bd58452d5e48946c3b","url":"/audio-research-portal/client/papers/2026-12-30/2612-45514/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c5969e4ae2a5accf4747009b815140acb5d11c146d1388cf78e2b9cd277146d1"
paper_digest_api_reader_plan_sha256: "b1189c8791b4dd0509e0c4c0cbb37df442e5cbb7c7747f3a20c00595de762b44"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2cd49e4a678988ddc186e57317c06e0e0bbe52cd76b00e8955dc95f27fd28235"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b7d3d6daee3251dd57066e26dde3cbb843eb655d5d894abb4c49800bb2b7ad33"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cc052a45fada516b2b4d6039b432d0f309fc65be2c4ef83904be0091ed94633e"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "044fb1e2747f7a9a7d4009f7863c37d58ccb7544df03572c97c2f03a2df2c487"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 音频–视觉场景图生成如何被测量：节点、关系与声学贡献

> 英文题目：*[Connecting Sight and Sound: Benchmarking Audio-Visual Scene Graph Generation](https://arxiv.org/abs/2612.45514v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**8.0/10** | 创新 7.7/10 | 技术严谨 7.4/10 | 实验充分 7.5/10 | 清晰度 7.2/10 | 影响力 7.4/10 | 开源 6.0/10 | 可复现 7.8/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Yuanqing Wang：The University of Texas at Dallas
- Shijian Deng：The University of Texas at Dallas
- Baris Coskunuzer：The University of Texas at Dallas
- Yapeng Tian：The University of Texas at Dallas

## 📌 核心摘要

**问题与瓶颈：** 视频不仅包含可见实体和可听事件，还包含赋予其意义的关系。普通字幕即使列出“音乐家、吉他、掌声”，也未必说明吉他是否可听、掌声是否回应演奏。论文将这一缺口形式化为音视频场景图（AVSG）生成：给定带音轨的视频，模型输出以可见实体和声音事件为节点、以视觉—视觉（V2V）、视觉—音频（V2A）和音频—音频（A2A）关系为边的结构化图。与问答或自由文本描述相比，该表示可以直接比较、查询并逐类计分。

**核心思路与架构：** 论文构建 AVSG 基准，包含 1,024 个片段、455 个源视频、5,297 个节点和 4,433 条边；节点使用 74 个视觉类与 36 个音频类，关系采用 53 个按关系族类型化的关系词表，每图允许 2–10 个节点，目标为 4–6 个。素材继承 LongVALE 的片段边界，经模型筛选和人工修正；参考图由 Gemini-3.1-Pro 预填起步，再由标注者按冻结规则改正。评测不调用大模型裁判：先按“模态—类别”做节点多重集匹配，再在所有保持类别与模态的节点映射中最大化总边匹配，并让 V2V、V2A、A2A 共用同一个总边最优映射，避免各关系族独立取最优而虚高。

**关键实验与核心代价：** 池化 F1 越高越好。在全部 1,024 个片段、视频加音频的原始条件下，Gemini-3.1-Pro 的节点、边合计 ALL F1 为 0.692，最强开放配置 Qwen3-Omni（think）为 0.608；但 Gemini-3.1-Pro 的节点 F1 为 0.781，V2V F1 仅为 0.494，整体边 F1 为 0.587，关系恢复明显落后于节点识别。去掉音频后，Gemini-3.1-Pro 的 A2A F1 从 0.762 降至 0.459，原文报告差值为 +0.304；对话关系差值为 +0.331（95% 区间 [0.279, 0.387]）。这不等于纯听觉因果贡献，因为仅凭视频时 A2A 仍可得 0.459。LoRA 在按源视频隔离的 827 个训练片段上适配，并在 197 个测试片段上把 Qwen2.5-Omni 的 ALL F1 从 0.406 提高到 0.638，仍低于同一测试集的 Gemini-3.1-Pro 0.672；Qwen2.5-Omni 的 A2A“有音频减无音频”差值在细调前后变化为 -0.003（95% 区间 [-0.127, 0.128]），方向无法确认。453 条金标 A2A 边含 389 条对话边和 64 条回应边；Gemini-3.1-Pro 的对话 F1 为 0.813，而回应关系（`responds_to`）F1 仅为 0.396，汇总 A2A 会被对话项主导。

**适用边界与深读导览：** 结论建立在经人工修正的单一类别级参考图上，不含同类实例身份、声音来源身份或事件时间戳；A2A 只概括片段级对话与反应。样本是音频显著的非随机 LongVALE 子集，不能外推到任意网络视频。整图验证给出 224/236 个有效判断获接受（94.9%，Wilson 95% 区间 [91.3, 97.1]），盲法边审计对 114 条抽样金标边中的 106 条一致支持，按抽样设计加权为 91.0%；这些结果支持参考质量，但样本规模不足以证明全库无错。原文报告了部分 GPU 型号：基准完整推理在单块 NVIDIA H100 NVL（94 GB）上运行，解码恢复另用 NVIDIA A100-SXM4（80 GB）；并给出 LoRA 训练耗时（7B 在单块 H100 上约 55 分钟，30B 在单块 H200 上约 5.5 小时）。但原文未报告显存峰值、单片段延迟或实时因子（RTF）测量，部署吞吐尚不能据此判断。深读时应重点核查：类别约束对齐如何处理同类多节点与并列最优，单参考精确匹配漏计多少合理替代，音频删除差值是否混淆视觉先验，以及 LoRA 究竟改善了图结构、标注规范还是声音利用。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Wang-Yuanqing/AVSG-Audio-Visual-Scene-Graphs-Measure-What-Omni-Modal-Models-Actually-Hear> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 可见物体与可听事件为何需要共同关系结构

一段视频里出现演奏者、吉他和掌声，要判断吉他声是否可听、谁在演奏、掌声在回应谁，需要把音视频中的实体与事件写成相互关系。音频–视觉场景图把片段压缩成 \(G=(N,E)\)：节点带有模态 \(\mu\in\{v,a\}\)、类别与自由文本属性，边是带类型的关系。AVSG 的词表包含 74 个视觉类、36 个音频类和 53 个分族关系类型，其中 52 个类型在语料中实际出现。关系分为视觉–视觉（V2V）、视觉–音频（V2A）与音频–音频（A2A）：V2V 描述人或物体之间的动作与空间关系，V2A 连接可见实体与其发出的声音，A2A 记录对话与反应。

这种表示与问答、开放式描述或事件定位的评测形成分工。问答检查某个问题是否答对，描述通常由语言相似度或人工整体判断，AVSG 则要求模型在一次输出中同时选出显著节点并给出关系，随后逐节点类别和逐关系类型做确定性比对，裁判由固定评分规则承担。这样可以把“看出了谁” 和“说清了谁与什么有关” 分开。该图采用类级摘要：同类实例合并计数，时间边界以片段为单位，A2A 的对话和反应表示片段级关系。

关系比节点更难，原因在于输出结构存在全局耦合。一个人可以同时通过 holding 连到狗、通过 speaking 连到 male_speech；预测把同一个人拆成两个 man 节点后，两个动作只能分落到两个节点，最多匹配一条对应边。若两个同类说话人的语音关系恰好可以交换，类级对齐仍可能得到满分。语料中还有 602 个音频节点（24.6%）缺少视觉声源连线，其中 480 个完全孤立，说明可听事件与可见声源可以彼此分离。A2A 中的对话边有 389 条、反应边有 64 条，合并分数会被对话主导。

本文围绕三个问题展开：通用全模态模型能否可靠生成这种图；去掉音频后哪些分量发生变化；LoRA 微调提高图准确率时，是否也提高模型从音频获得的性能增益。AVSG 提供 1,024 个人工校正片段、盲审与确定性评分，并用 12 个模型配置回答这些问题。

### 从视频与音频到受约束节点和三类关系

#### 输入输出与异构前端

给定一个带音频的视频片段，模型接到固定系统提示词，要求输出一个只含节点列表与边列表的 JSON 对象。提示词约 2,300 个词元，列出封闭词表、类别替换规则、关系方向、2–10 个节点总数上限与目标 4–6 个节点，并给出三个工作示例。节点编号以 v 开头表示视觉节点、以 a 开头表示音频节点；每个节点还有一段供描述的短属性，边由源节点、关系名和目标节点组成。背景音乐、背景声与环境音效始终保持孤立节点。

实际的数据流沿用各模型的原生输入路径，呈现异构前端。各模型预处理存在差异：Qwen3-Omni 使用 2 帧/秒、最多 16 帧、每帧 200,704 像素，Qwen2.5-Omni 另供完整音频，MiniCPM-o-4.5 使用 16 kHz 单声道与 1 帧/秒的音频交错，其他模型有各自的帧采样和编码方式。统一的音频采样率、帧长、码率和中间特征维度属于原文留白；可追踪的数据流从输入片段、提示词、模型输出图记录、共享解析器到评分器依次展开。

#### 单个片段的图记录与解析

下面用单个 10.8 s 的狗训练片段追踪一次完整输出。视频与音频进入模型，提示词要求列出主要可见实体和可听事件。金标图包含四个节点：视觉类 man、dog，音频类 male_speech、bark，以及 4 条边 man—holding→dog、man—speaking→male_speech、dog—barking→bark、male_speech—responds_to→bark。记录中的自由文本属性被解析器保留，并在评分时排除；编号只用于描述边，评分前会重新寻找类与模态一致的节点对应。这个追踪路径说明，同一段音频先影响节点选择，再通过节点对齐影响边匹配。
任务示例把这种整段摘要画成时间帧与完整图两部分。

![原论文 Figure 1：Video frames and their complete clip-level AVSG annotation.](/audio-research-portal/images/papers/2612.45514/figure-1-a92ceb6f65012e03.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：狗训练片段及其完整片段级场景图：视觉节点、音频节点和三类有向关系（原论文 Figure 1）。*

3 张画面标在 4.3 s、7.3 s 与 9.4 s，图的边对应整段片段：蓝线表示视觉–视觉关系 holding，橙线表示视觉–音频关系 speaking 与 barking，紫线表示音频–音频关系 responds_to。male_speech 到 bark 的箭头方向说明“人声回应狗吠” 被写成有向关系。图注还说明关系使用完整音视频片段标注，自由文本属性在图中省略。

模型输出后，共享解析器先修复 JSON 结构，再进入评分。它可剥离代码围栏、截取首个对象、合并多对象输出、补括号或引号，并把词表外预测保留在原记录中。24 个模型–设置组合共 24,576 条记录，24,568 条可解析（99.97%），其余 8 条按空图计分。解码恢复在采样设置层面进行，任务提示词保持固定；恢复后的记录参与评分。解析成功表示结构可读，类别、拓扑与关系仍由评分器核验。图可用于关系检索，本文评测范围集中在图生成，检索器、查询排序与图融合模块留待后续实现。

### 固定词表下的图匹配：节点先对齐，边再分配

#### 节点多重集与全局边映射

节点部分的评分先把参考图和预测图都压缩成“模态–类别” 多重集。若以 \(n_G(\mu,c)\) 表示参考图中模态 \(\mu\)、类别 c 的节点数，预测图对应计数为 \(n_{\hat G}(\mu,c)\)，则节点真正例数为 \(T_{\mathrm{N}}=\sum_{\mu,c}\min\{n_G(\mu,c),n_{\hat G}(\mu,c)\}\)。这里的求和对象是离散类别，输出是整数计数；属性、自由文本描述和编号均从比较中排除。同一类出现两次就计两次，多预测的节点计入预测总数，少预测则按已有节点计数。

边评分先确定预测节点与参考节点的对应关系。评分在所有保持类别与模态的部分单射映射中寻找全局最优映射，使被匹配的参考边数最大；每条参考边最多消费一次。对 next_to、playing_with、in_dialogue_with 三个对称关系，端点次序可交换；其余关系按方向匹配。若一个金标 man 同时连着 holding 与 speaking，预测把一个动作给第一个 man、另一个动作给第二个 man，则该映射最多匹配其中一条边；如果两个真实人物恰好同为 man，映射也可能通过交换同类节点获得看似完美的匹配。

#### 微平均、宏平均与评分盲区

边与节点匹配后的计数按片段汇总。原文的微平均 F1 先把全部片段的真正例数、预测数与参考数分别相加，再计算 \(2\sum_i T_{i,q}/(\sum_i P_{i,q}+\sum_i G_{i,q})\)；空分母记零。ALL 的总分把节点真正例与边真正例合并，分母也合并节点与边的预测和参考计数。宏平均则先对每个片段计算分量，再对片段取平均，并剔除预测与参考在该分量都空的片段。主结果使用微平均，因此大片段、常见类别和常见关系对总分的权重更高；宏平均提供另一种口径，与按样本计数合并分别使用。A2A 只由 453 条边组成，与节点总量 5,297 相比很小，汇总到 ALL 时会被节点和常见边主导。

匹配实现设有 200,000 种组合的上限，每条图的完整分配会在四类预测记录上触发确定性回退；原文用独立上界检查说明这 4 条记录的边数与回退结果达到最优。评分器采用类别与关系名精确比较，将 eating 与 holding 视为两个关系名，尽管标注规则把前者看作后者的具体形式。因此，分数对应一份金标参考的精确一致；其他语义上可接受的关系由后文盲审单独考察。

词表外预测保留在解析后的图中，并按原标签参与比较；参考使用封闭词表，因此这类标签的真正例数为零。该评分范围限定为类别受控的图结构一致性，同类实例的身份对应与片段内时序留在这项指标之外。

### 人工校正、盲审与音频显著取样限定的参考图

#### 筛选、预填与人工校正

片段继承 LongVALE 的事件边界。处理后的 32,490 个来源批次片段先由 Qwen3-Omni-Thinking 判断是否有可见声源和另一可听事件：模型标记为保留 4,260 个、拒绝 22,104 个，另有 6,126 个缺少记录。人工检查全部保留片段与 88 个缺记录片段，实际审阅 4,348 个并接受 1,731 个，拒绝 2,617 个；对 4,260 个模型判为保留的候选，人工拒绝 2,530 个（59.4%）。标注在 1,024 个片段完成时停止，另有 707 个合格片段尚待完成。这个集合来自声学显著性筛选，抽样范围由筛选规则与完成量共同决定；707 个片段处于合格待标状态。

Gemini-3.1-Pro 为片段生成预填图，8 位受训标注者按冻结的标注规则手册逐项修改。在一份保存响应为空的样本排除后，958/1,023 个图与最终金标存在差异（93.65%），4,429 条金标边中有 1,655 条位于预填图之外（37.37%）；这些差异包含词表修订，反映预填到金标的整体编辑量。预填使标注起点带有模型偏差，因此作者分别做图级和边级盲审，检查最终参考是否可接受。

#### 盲审与参考之外的预测

边级盲审从 395 个有 A2A 片段与 629 个缺 A2A 片段中分层抽取 24 个片段，得到 114 条金标边，由 8 位独立于标注过程的志愿者判断，他们在审计前与预填材料隔离。所有可用评价都保留；每条边须由全部评价者选“正确” 才计为通过，选择“错误” 或“不确定” 时计入分母。下面的精简表列出按关系族汇合后的审计计数。

| Gold family | Audited | Unanimously correct |
| --- | --- | --- |
| V2V | 56 | 52 |
| V2A | 46 | 42 |
| A2A | 12 | 12 |
| Total | 114 | 106 |

审计结果为 106/114 条获得全票支持，按原始计数是 93.0%；按分层抽样概率做设计加权后为 91.0%。V2V 为 52/56，V2A 为 42/46，A2A 为 12/12；A2A 的 12 条包含 10 条对话与 2 条反应，审计结论限于该小样本。严格全票规则会把“不确定” 留在分母中，构成保守口径。

图级验证由 4 位独立于预填的验证者检查 120 个片段，接受 224/236 个有效判断（94.9%），说明整体图通常抓住片段主旨；精确边准确率由上述边审计单独考察。盲审还抽查了模型预测落在参考之外的部分：Gemini-3.1-Pro 的 10 条中 6 条获全票支持，Qwen3-Omni-Thinking 的 11 条中 5 条获全票支持。它们说明单参考匹配会漏给一些有依据的关系；106/114 来自抽样边审计，参考完整性由这里的结果限定。

### 节点较易、关系较难：原始基准与开源模型比较

#### 评测协议与语料长尾

主评测包含 12 个配置：三个 Gemini 模型，Qwen3-Omni 与 Nemotron-3 的思考版和指令版，以及五个 7–9B 参数级开放模型。每个模型通过原生路径接收视频和音频；原始设置只输入音视频，提示词与其他评分设置固定。字幕提示与帧上限控制作为附录检查。主表覆盖全部 1,024 个片段，区间由 455 个源视频做 10,000 次分组自助抽样得到，同一源视频的片段一起抽入，因此区间反映源视频抽样不确定性；标注不确定性、解码随机性与重复训练波动属于另外的来源。

在解读总体准确率之前，先看语料中节点类别与关系类别出现的频次，了解这个基准的类别分布。

![原论文 Figure 3：AVSG exhibits long-tailed class and relation frequencies and varied source–sound associations.](/audio-research-portal/images/papers/2612.45514/figure-3-bb415e5e7b46e822.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 3：节点类别与关系类别的长尾分布，以及视觉到音频的类别关联（原论文 Figure 3）。*

左上子图的纵轴是对数刻度，视觉类与音频类的出现次数都从高到低拖出长尾，并标注 34/110 类至多出现 5 次；左下子图同样以对数纵轴展示 52 个已观察到的关系类型，并标出 speaking 1,066 次、holding 512 次；右侧子图只画出入度至少 5 的类别关联，覆盖 1,877/1,896 条 V2A 边（99.0%），带宽度表示类别间边数，标签是各类别占全部 V2A 边的份额。它说明同一个人或群体可以对应多种声音，多数声音类型位于低频区。

#### 主结果与开源变体

主结果先看闭源 Gemini 段。下面的精简表节选自原文完整表 4，只列三个闭源 Gemini 配置，并保留模型名、规模、节点、A2A、总分与总分区间；规模列中的破折号对应原文缺失的总/激活参数信息。

| Model | Size | Node | A2A | ALL | ALL 95% CI |
| --- | --- | --- | --- | --- | --- |
| Gemini-2.5-Pro | – | 0.777 | 0.668 | 0.692 | [0.669,0.714] |
| Gemini-3.1-Pro | – | 0.781 | 0.762 | 0.692 | [0.669,0.715] |
| Gemini-3.5-Flash | – | 0.775 | 0.702 | 0.685 | [0.661,0.708] |

三个 Gemini 配置的总分点估计为 0.692、0.692 与 0.685，区间彼此重叠，点估计集中在同一档；其中 Gemini-3.1-Pro 的 A2A 为 0.762，高于另外两个配置的 0.668 与 0.702。原文正文报告 Gemini 簇在 0.685–0.692，Qwen3-Omni-Thinking 是最强开放配置的 0.608，配对差为 +0.084，95% 区间 [0.067, 0.101]。正文还指出节点分量的差距小于合并边分量，说明图生成的主要瓶颈落在关系结构。

开源模型的思考版与指令版差异也有专门对照。下表只保留 Qwen3-Omni 与 Nemotron-3 两族的四个配置；“追加来源说明文本” 行表示在相同音视频输入上追加 LongVALE 来源说明文本，属于同一输入上的稳健性检查，ALL 之外的诊断行均取原始设置。

|  | Qwen3-Omni inst. | Qwen3-Omni think | Nemotron-3 inst. | Nemotron-3 think |
| --- | --- | --- | --- | --- |
| ALL (raw) | 0.491 | 0.608 | 0.396 | 0.550 |
| ALL (caption) | 0.499 | 0.594 | 0.411 | 0.544 |
| A2A (raw) | 0.012 | 0.172 | 0.104 | 0.141 |
| AV minus no-audio | 0.012 | 0.051 | 0.044 | 0.035 |
| OOV nodes (%) | 6.57 | 2.59 | 10.77 | 1.40 |
| nodes/clip | 5.25 | 5.31 | 7.69 | 5.10 |

原始设置下，Qwen3-Omni 思考版 ALL 为 0.608、指令版为 0.491；Nemotron-3 思考版为 0.550、指令版为 0.396。追加来源说明文本设置中四个值分别为 0.594、0.499、0.544、0.411，变化方向和幅度因配置而异，稳健性增益有限。词表外节点占比在 Qwen3-Omni 指令版为 6.57%、思考版为 2.59%，Nemotron-3 指令版为 10.77%、思考版为 1.40%；节点/片段分别为 5.25、5.31、7.69、5.10，金标参考为 5.17。去音频后的 A2A 差值这一行在后文细讲。思考版与指令版的差异来自完整检查点和推理配置，推理词元数量是其中一项。

#### 节点全对却漏掉关系

下面的狗训练片段把节点识别与关系恢复之间的差距压缩在一张图里：左列给出输入片段，中间是完整金标图，右列是 Qwen3-Omni 思考版的原始预测。

![原论文 Figure S4：Figure S4. Correct node classes do not guarantee recovery of the reference relations.](/audio-research-portal/images/papers/2612.45514/figure-7-e585f3cb49092bc2.png)

*论文图 7：狗训练片段的金标与 Qwen3-Omni 思考版预测：节点类相同，预测漏掉 responds_to（原论文 Figure S4）。*

Qwen3-Omni 思考版的原始预测恢复了与金标相同的四个节点类，也复现了 holding、speaking 与 barking 3 条边，同时漏掉 male_speech 到 bark 的 responds_to。按评分器，这使节点 F1 为 1.000、边 F1 为 0.857、A2A F1 为 0.000、ALL 为 0.933。这个片段是挑选案例，用来展示节点识别与关系恢复之间的差距；总体错误率由全语料统计给出。全文结果一致显示，各配置的边 F1 都低于节点 F1，最佳 V2V 仅约 0.5；A2A 中 Gemini-3.1 的对话 F1 为 0.813，95% 区间 [0.777, 0.846]，反应 F1 为 0.396，区间 [0.252, 0.525]，两类关系分别报告后可以看出对话占据更高比例，合并分数会被对话主导。

### 去音频与微调：图准确率提高不等于声学信息用得更好

#### 去音频干预与可见差值

把同一 1,024 个片段的音频去掉，仍使用固定提示词和同一参考图，可观察图摘要对声学输入的依赖。开放模型直接关闭音频输入路径，Gemini-3.1-Pro 把去掉音频的视频重封装后走同一接口；输出与有音频输出的差定义为 \(S_q(f;\mathrm{AV})-S_q(f;\mathrm{V})\)，正值表示有音频时分数更高。这个量刻画输入变化下的性能差异；每条关系由声音决定的具体份额需要额外因果识别，视觉上下文与训练先验也会影响结果。

去除音频后，图摘要按模型记录的有音频减无音频差值如下；正值表示有音频时分数更高。

![原论文 Figure 4：Audio removal reveals how graph accuracy changes when acoustic input is withheld.](/audio-research-portal/images/papers/2612.45514/figure-4-0b9d8e9ba30b0949.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 4）

*论文图 4：去除音频后音频–音频 F1 的变化，右侧列出有音频减无音频的差值（原论文 Figure 4）。*

子图 (a) 中，Gemini-3.1 的差值为 +0.304，远高于 Qwen3-Omni 思考版的 +0.051 与指令版的 +0.012；InteractiveOmni 为 -0.025，说明去掉音频后分数略有上升。正文报告的 Qwen3-Omni 思考版区间为 [−0.003, 0.103]，跨零；Gemini-3.1 的对话差值为 +0.331，区间 [0.279, 0.387]。

音频类召回与关系分数排序有所分化。Qwen3-Omni 指令版的召回差为 +0.271，区间 [0.244, 0.298]，同时它在有音频时的 A2A F1 只有 0.012；video-SALMONN 2+ 的召回差为 +0.294，区间 [0.267, 0.322]，A2A 为 0.126。Qwen2.5-Omni 的总 ALL 差仅 +0.008，区间 [−0.005, 0.022]，但 A2A 差为 +0.084，区间 [0.042, 0.127]。因此“能恢复声音类别” 与“能描述声音之间的关系” 是两个不同问题，ALL 汇合也会弱化分量差异。

#### 微调后的保留集提升

LoRA 实验按源视频分组，827 个训练片段来自 364 个源视频，197 个测试片段来自 91 个源视频。训练输入是与基准完全相同的固定提示词，监督目标是金标图 JSON；推理时模型生成图，再经同一解析器和评分器。LoRA 秩为 16、α=32、丢弃率为 0.05，仅加在语言模型上，视觉编码器、音频编码器与对齐器冻结；两个模型都训练 2 个轮次，学习率为 \(10^{-4}\)，有效批大小为 8，超参数固定为单组设置。下表在同一测试集上比较有音频与去音频两种输入，破折号对应原文缺失的去音频结果。

| Model | ALL AV | ALL V | A2A AV | A2A V |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni | 0.406 | 0.394 | 0.222 | 0.119 |
| + LoRA | 0.638 | 0.585 | 0.597 | 0.497 |
| Qwen3-Omni (instruct) | 0.447 | 0.380 | 0.000 | 0.000 |
| + LoRA | 0.644 | 0.595 | 0.539 | 0.486 |
| Qwen3-Omni (think) | 0.591 | – | 0.140 | – |
| Gemini-3.1-Pro | 0.672 | 0.636 | 0.715 | 0.504 |

Qwen2.5-Omni 的 ALL 从 0.406 升至 0.638，有音频时 A2A 从 0.222 升至 0.597；去音频时 ALL 从 0.394 升至 0.585，A2A 从 0.119 升至 0.497。Qwen3-Omni 指令版的 ALL 从 0.447 升至 0.644，去音频时从 0.380 升至 0.595，A2A 从 0.000 升至 0.539（有音频）与 0.486（去音频时）。两条微调结果都超过同表原始 Qwen3-Omni 思考版 0.591，并接近 Gemini-3.1 的 0.672；去音频图也同步上升，说明微调收益涵盖对图结构、词汇和标注约定的学习，声学贡献由下一段的增益差进一步区分。

#### 音频增益变化的统计证据

为了检验微调是否改变了从音频得到的增益，原文定义 \(\Gamma\) 为微调后“有音频减无音频” 的差减去原始模型的同一差，并在相同源视频重采样下计算配对区间。

| Model | Metric | Γq [95% CI] |
| --- | --- | --- |
| Qwen2.5-Omni | ALL F1 | +0.041 [0.003,0.081] |
|  | Audio recall | +0.126 [0.065,0.188] |
|  | A2A F1 | -0.003 [-0.127,0.128] |
| Qwen3-Omni-Instruct | ALL F1 | -0.018 [-0.051,0.012] |
|  | Audio recall | +0.034 [-0.038,0.102] |
|  | A2A F1 | +0.054 [-0.061,0.169] |

Qwen2.5-Omni 的总图 Γ 为 +0.041，区间 [0.003, 0.081]，音频类召回 Γ 为 +0.126，区间 [0.065, 0.188]，说明这些增益对声学输入更敏感；A2A Γ 为 −0.003，区间 [−0.127, 0.128]，方向尚待确定。Qwen3-Omni 指令版的三个区间全部跨零，A2A 虽为 +0.054，区间 [−0.061, 0.169]。原文据此指出，提高声音类别召回与提高 A2A 关系对音频的利用属于两个问题：“微调后从音频获得的 A2A 增益是否变大” 仍需更多证据确定。

### 类级匹配、单参考与未报告的部署指标构成边界

#### 评分口径与因果边界

AVSG 的分数衡量的是与一份人工校正参考的类别级图一致性。它不区分同类的两个实例，不评价节点在画面中的位置，也不评价关系在片段内的发生时间；A2A 只告诉片段中存在对话或反应，不告诉谁先说、何时说以及每次发言的持续时间。V2A 只检查“可见类” 到“声音类” 的归因，不验证具体声源实例。属性和更具体的语义子关系不参与评分，例如金标写 eating、预测写 holding 时会失去这条匹配。使用单份参考还使其他合理描述可能不得分：审计抽到的 10 条 Gemini 未匹配边中 6 条获支持，11 条 Qwen3 未匹配边中 5 条获支持，但样本很小，不能据此修正 F1 或估计真实排名会怎样改变。

实验中的因果措辞也受到设计限制。去音频差值来自输入干预，但去掉声音同时改变信息量和输出分布，正差值只是记录的输入协议下性能更高，不是把每个关系分解为“听到的” 与“推断的”。思考版和指令版的比较是完整检查点与推理配置的比较；LoRA 训练的目标是金标图，既监督内容也监督标注约定。单次训练、无超参搜索、没有多随机种子训练方差，使微调结果更像可行性证据。来源视频自助区间条件于金标、保存预测与推理协议，不覆盖标注不确定性或模型解码随机性，也没有做多重比较校正。

#### 取样、复现与部署边界

数据选取会限制外推。AVSG 要求模型筛出有可见声源和另一可听事件的片段，接受比例又受人工审查与时间预算影响，因而不是普通网页视频的随机样本；4,260 个模型判为保留的候选被人工拒绝 2,530 个，707 个合格片段尚未标完。语料长尾明显，34/110 个类至多出现 5 次，微平均会把更多权重给常见类和长片段；不同模型的预处理、输入接口与解码参数并不统一，所以跨模型排名只适用于记录的输入与接口协议。作者还报告音频路径核查曾发现 30 s 截断和一路音频被丢弃，修复后才开始基准，这说明预处理差异不可忽略。Gemini 请求没有显式覆盖温度等参数，原文未披露其实际缺省值，不能按其他模型的设置补齐。

复现上，作者代码仓库当前可用，文档覆盖为部分安装说明，原文承诺公开标注、保存预测和评测代码；模型权重需从各模型来源取得，源视频不随数据包重新分发，完整运行还依赖媒体访问和各自推理环境。主基准没有统一音频前端，也未报告 RTF、TTFA、吞吐或统一部署显存，因而不能从论文直接给出流式音频部署方案或单片段时延。该基准适合研究关系检索、结构化摘要与声学证据是否真正被模型使用；数据条款也禁止监控、生物识别及追踪个人，这些限制应与评分结果一起理解。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：无统一音频前端规格，各模型采用各自原生输入路径。附录示例包括 Qwen3-Omni 以 2 帧/秒抽帧、上限 16 帧、每帧 200,704 像素，Qwen2.5-Omni 另供完整音频，MiniCPM-o-4.5 为 16 kHz 单声道、1 帧/秒与 1 s 音频交错；统一采样率、帧长、码率与端到端延迟原文未披露。
- **训练与评测数据**：AVSG 含 1,024 个片段，来自 455 个源视频，总时长 7.96 h，中位片段 14.0 s；LoRA 微调采用按源视频分组的 827 个训练片段（364 个源视频）与 197 个测试片段（91 个源视频）。
- **算力与训练耗时**：主基准开源配置在单张 NVIDIA H100 NVL（94 GB）上运行，恢复解码另在 NVIDIA A100-SXM4（80 GB）节点执行；LoRA 微调中 7B 模型在单张 H100 上运行 55 分钟，30B 模型在单张 H200 上运行 5.5 小时，无超参搜索。
- **核心超参数与配置**：LoRA 秩 16、α=32、丢弃率 0.05，仅作用于语言模型，视觉编码器、音频编码器与对齐器冻结；训练 2 个轮次，学习率 \(10^{-4}\)，有效批大小 8。主基准使用固定提示词与三个工作示例；Gemini 请求未显式覆盖温度等参数，缺省值未披露。
- **推理速度与部署开销**：原文未报告单片段时延、RTF、TTFA、吞吐或统一显存开销；主表覆盖全部 1,024 个片段，保留集表覆盖 197 个测试片段，不同模型的推理后端与帧预算并不一致。
- **开源产物与协议状态**：作者代码仓库当前可用，项目文档为部分覆盖并包含安装说明；原文称发布标注、保存的预测与评测代码。原文未说明作者另行发布模型权重，复现仍需从各模型来源取得检查点、媒体访问及各模型依赖，源视频不随数据包重新分发。
- **附录与补充材料要点**：原文附录扩展了盲审接口、评分形式化、完整结果、音频路径检查、LoRA 设置与逐模型推理配置；统一音频前端、端到端时延与部署能耗仍未披露。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.45514v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建 1,024 个片段、455 个源视频、5,297 个节点和 4,433 条边的 AVSG 基准，覆盖 74 个视觉类与 36 个音频类，并用类别约束的共享总边最优映射做确定性评分。

- 核心优势：报告全量配对比较：Gemini-3.1-Pro 与 Gemini-2.5-Pro 的 ALL 同为 0.692，最强开放配置 Qwen3-Omni(think)为 0.608；同时明确节点 F1 0.781 而 V2V 仅 0.494，且未宣称全面领先。

- 核心优势：已验证代码与数据文件可检出，公开源视频分组划分、图注释、固定提示和评分入口，并报告音频撤除及 LoRA 配对对照，具备可复用基准产物。

- 主要短板：参考质量依赖 Gemini 预填后人工修正和单参考精确匹配；236 个整图判断与 114 条盲法边样本有限，会漏计合理替代且不能直接校正 F1 或重排模型。

- 主要短板：A2A 中对话边 389 条而回应边仅 64 条，且 34/110 个节点类出现不超过 5 次，长尾分布、汇总 A2A 和并列最优的族级分配会影响稀有关系结论稳定性。

- 主要短板：评测模型协议不完全一致，Gemini 经远程 API 而开放模型使用本地运行器与不同媒体预处理；LoRA 仅覆盖两个模型、单次训练且未做超参数搜索，限制公平性与外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
