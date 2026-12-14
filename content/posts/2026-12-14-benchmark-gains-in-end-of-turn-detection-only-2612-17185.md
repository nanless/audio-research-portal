---
title: "Benchmark Gains in End-of-Turn Detection Only Partly Transfer: Seven Training Sources Tested on Independent Calls"
date: 2026-12-14
draft: false
tags: [轮次切换, SFT, 模型评估, 语音]
categories: [论文速递]
description: "同一套声学加文本融合架构在七种来源上训练后，在 eot-bench 上领先的来源优势在独立呼叫中心对话上大幅缩水，任务型通话来源在严格预算下与之相当，而闲聊与会议来源明显更慢且代价集中在超时机制上。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17185"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "基准增益为何只部分迁移：七种训练来源的轮次末尾检测对照"
paper_digest_original_title: "Benchmark Gains in End-of-Turn Detection Only Partly Transfer: Seven Training Sources Tested on Independent Calls"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17185v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17185v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17185v1.pdf"
paper_digest_version_manifest_sha256: "863f72211ba7ab46ebe19afa55b1199763638f5f9be69bf98f5f1251b06cb3ef"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "同一套声学加文本融合架构在七种来源上训练后，在 eot-bench 上领先的来源优势在独立呼叫中心对话上大幅缩水，任务型通话来源在严格预算下与之相当，而闲聊与会议来源明显更慢且代价集中在超时机制上。"
paper_digest_reader_sections: [{"heading":"抢话与拖尾之间：轮次末尾检测要判什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"七种训练来源配同一套声学加文本融合架构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"8 s 因果音频与对数几率融合：从波形到结束概率","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"独立呼叫上任务型通话来源不再落后","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练配比、数据量与合成语音：小幅增益与明确代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单架构与单次运行的边界：复现与选型前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Neuvox Inc."],"name":"Amro Eid"}]
paper_digest_abstract_sha256: "95b026c85ee98a47817d3e92fed4d28cc9fbc70ef082e2bda0d74060b5dfa07f"
paper_digest_sidecars: {"citation.bib":{"sha256":"cddae0247821101643fc6a5e22a9a42f98a108ac565807ee9ed2721c2f4b42c2","url":"/audio-research-portal/client/papers/2026-12-14/2612-17185/citation.bib"},"citation.json":{"sha256":"adab814de61e261b8af361060f4141fa0f519f794ea74d79fdb94423d2b3e29a","url":"/audio-research-portal/client/papers/2026-12-14/2612-17185/citation.json"},"citation.ris":{"sha256":"b000858ad84b080daf9c35e83362157d1cfab8833982d26e4f9ddec2ca007edf","url":"/audio-research-portal/client/papers/2026-12-14/2612-17185/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e7f02503df1870d873ce9dcc47b4d68bb2aacb51077572d43599f5ac7b77ff3e","url":"/audio-research-portal/client/papers/2026-12-14/2612-17185/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "62b7c11571ea4f0ed44508c17c70429ebc63d21228cf73e4f4c7ee4f43749851"
paper_digest_api_reader_plan_sha256: "cedc91ca50d4098b4c21c03f6c8381550be6aea59232d69f2ee5a2a9ab58e03c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "28a10f86254ee7ed9121e30ee5dee428b90830d26f9de22ba5c52eac6c31446b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "46375b2fb777f16c153530fb6c8f37bfd9e45ce731558798d60dc98bee12578f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2a311b00f57b366942befff8d0ca64f1a9d4935dd487ea8e930ee15bd09ed9ec"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bfe23cef11ad86716263ab3f8b5fbf484d43af82539124175bc8af567f82a861"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 基准增益为何只部分迁移：七种训练来源的轮次末尾检测对照

> 英文题目：*[Benchmark Gains in End-of-Turn Detection Only Partly Transfer: Seven Training Sources Tested on Independent Calls](https://arxiv.org/abs/2612.17185v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.5/10 | 技术严谨 7.4/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Amro Eid：Neuvox Inc.

## 📌 核心摘要

**问题与瓶颈：** 语音代理需在每次停顿后判定来电者是否讲完，输入为检查时刻之前的来电者音频与已等待停顿时长，输出为是否结束的二值决策，抢早会误切来电者而拖晚会增加可感知的等待。主流路线以韵律与词义融合替代固定静音计时，但基准的训练划分与测试划分共享麦克风、提示、标注者与切分规则，模型可能记住采集与标注管线本身而非通话结束规律。这种管线拟合会让基准上的延迟增益无法搬到经另一管线录制的独立通话上，因而需要固定决策规则并跨管线核验增益来源。

**核心思路与方法架构：** 核心洞察是不换架构只换训练来源，用同一打分器在 7 种来源上分别训练并以同一计分代码检验基准优势中有多少来自通话话语本身、有多少来自基准自身的录制与标注管线。沿一条独立通话话轮的表征流看，第一步将检查点前 8 s 来电者音频裁剪并计算图内对数梅尔特征，位置嵌入截断至 400 帧以保证因果且不看未来音频。第二步由微调的 Whisper-tiny 编码器输出表征并经注意力池化压缩为 384 维向量，64 维文本槽恒置零以冻结文本通路。第三步由双层感知机读入池化向量与标准化标量，即同一音频的 Smart Turn v3.2 对数几率与已等待停顿时长并输出结束对数几率，AMI 配对模型关闭该输入以保持输入一致，阈值、动作延迟与超时组成的策略在首次越线时触发。训练对每次停顿内 0.2 s 至 1.4 s 的检查点做二元交叉熵并在同来源留出对话上早停，编码器参与更新而文本槽保持冻结，从而直击管线记忆而非一味压低基准内延迟。

**关键实验与核心代价：** 在经基准自身管线发布的事后一次性读取的 eot-bench v1.1 新增行上，以 Delay 为指标在 5% 误切预算下基准来源模型为 1,293 ms，SpokenWOZ 模型为 1,551 ms，SpokenWOZ 更慢，差值为 +258 ms [105, 418]。在 4,303 个话轮的 AppTek 独立通话上以相同 Delay 口径比较，匹配训练计划与 3 个种子的事后重跑后 Basis 相对基准来源模型的点估计差值为 +63 ms（95% 区间 [-17, 98] 跨零，差异未达统计显著）。同一 AppTek 设置下 SpokenWOZ 相对基准来源模型为 -54 ms [-149, 11]，区间同样包含零而不可区分，说明基准内 +388 ms [86, 675] 的领先未能延续到独立通话。代价侧以 AUROC 为指标的文本消融显示合成对话仅带来小幅未确认增益，合成音频侧则损害延迟，25% 数据量与全量差值为 +57 ms [-15, 96] 而不能排除较小损失。

**适用边界与深读导览：** 结论仅在该单架构、英语来电者话语、Silero 语音活动检测切分与超时主导的 5% 预算下成立，未覆盖未见说话人、真实识别错误与额外推理延迟及电话带与宽带混杂等情形，单一种子波动可达百毫秒量级。值得深读的线索是基准来源优势中有多少来自通话话语本身、有多少来自标注与信道管线，以及训练计划与查询构造匹配前后排序如何翻转。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/resemble-ai/chatterbox> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/sen> → <https://huggingface.co/sen/datasets> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 抢话与拖尾之间：轮次末尾检测要判什么

语音助手在每次停顿后都要判断呼叫人是否讲完，抢早会打断对方，等久会让通话显慢。固定静音计时器只看时长，无法区分句中犹豫与真正结束。现代检测器同时读韵律与词语，分别利用停顿前音频的声学走向与已出现词语的句法完整性。例如 TurnGPT 从文本预测轮次转换，语音活动投影从音频预测未来语音活动，Smart Turn 用 Whisper-tiny 编码器读停顿前音频，LiveKit Turn Detector v1 则用语义与声学双分支直接读音频。

#### 轮次划分与逐次检查

本文把一个轮次定义为一方发言直到对方回应，每轮内部至少 0.1 s 的静音都参与打分，其中 0.2 s 至 5 s 的为保持停顿，最后一段为轮次结束。检测在进入停顿后 0.2 s、0.4 s 直至 1.4 s 检查，仅用检查点之前的呼叫方音频。这种因果限制保证线上可用，模型看不到未来回应，只能依据已听到的 8 s 上下文与停顿已持续时长作出判断，避免以后见之明夸大效果。

策略有阈值、动作延迟与超时三项设置，在首个超过阈值的检查触发且不早于动作延迟。保持停顿内触发或超时落入停顿记一次误切，漏检的轮次结束按完整超时计入。阈值扫 0 至 1 步长 0.01，动作延迟扫 0.2 s 至 1.0 s，超时扫 1.0 s 至 3.5 s，阈值相等时取更快动作。动作延迟防止在极短停顿上过早开火，超时为最长等待兜底，收紧误切必然推高平均等待。

#### 预算扫参与公平比较

评估取误切率至多 5% 或 10% 时最快策略的平均轮次末尾延迟。停顿长度取自数据而非最后检查，因此 AppTek 中 5.8% 长于 1.4 s 的保持停顿仍保留最长 5 s 的全长，且所有系统在完全相同的保持与结束集合上打分。超时过短的策略会在长保持上集中付出代价，漏检的轮次结束同样按完整超时计入，这就解释了严格预算下延迟对确认率的敏感性。

独立测试取自角色扮演的客服通话，共 208 个对话、4,303 个客户轮次与 7,979 个保持停顿。轮次只取客户声道，坐席开口即视为轮次结束，静音由语音活动检测给出并套用基准图式，因此打分工具无需改动。其中约 15% 的客户声道为电话频带，其余为宽带。基准自身每种语言约 400 个用户轮次，英语为 96 个对话中的 400 轮，闲聊对照为 711 轮、16 个对话，所有系统在该对照 5% 下均贴近超时，因而无法区分优劣。

作者提出两个实践问题：面向通话的检测器该用哪类对话音频训练，以及公开基准上的提升究竟来自语音类型还是基准自身的录制与切分方式。第二点关键在于基准训练划分与测试划分共享麦克风、提示、标注者与切分规则，模型可能学到流程而非任务。最接近的对照工作固定同一标注流程比较两种体裁，本文则固定一个架构比较 7 种自带不同标注的来源，并把基准自身来源纳入比较，再看其优势能否在另一套流程录制的通话上存活。

为此设计固定架构只换训练来源，来源切换同时带来停顿标注、通道与部分训练计划的变化，全部模型先用未经修改的基准打分工具以首次穿越方式打分。独立呼叫中心对话作为决定主要问题的测试，其余模型还在基准自身与闲聊对话上打分。判定采用配对百分位重采样区间，在同一组抽样内为每个系统重选策略，AppTek 取 208 个对话重抽 1,000 次，基准英语取 96 个对话同法处理，半样本对照显示 5% 下留出延迟与样本内相差在 65 ms 以内，误切实现率集中在 4.4% 至 5.2% 之间。

### 七种训练来源配同一套声学加文本融合架构

7 种来源覆盖任务型通话、闲聊会议与合成通话。eot-bench 他语言来源按七个语言对划分，评测某语言的折模型训练于其余 12 种语言，从未见过该语言及其配对语言，英语折意味着完全没有英语数据。SpokenWOZ 为人与人任务型电话 8 kHz 取客户声道，HarperValleyBank 为仿真银行呼叫 8 kHz，Basis 为多语言在线会议按词间隙取停顿，otoSpeech 为双人主题对话 48 kHz 重采样至 16 kHz，AMI 为头戴麦会议按词间隙取停顿，合成通话为本研究定制的 3,000 个英语呼叫方轮次。

测试分 3 路。eot-bench 每语言约 400 个用户轮次共 14 种语言，英语为 96 个对话的 400 个轮次，此前已被作者用于模型选择因此仅为描述性。AppTek 为 14 种英语口音的角色扮演客服对话，按文件路径哈希排序后取每口音前 15 通共 210 通，其中 208 通有客户声道，建成 4,303 个客户轮次与 7,979 个保持停顿，客户声道中 31 个为电话频带其余为宽带。Open Yap 为 711 个轮次的闲聊对照，所有系统在 5% 处均贴着超时故无区分力。

下图把设计收拢为一路固定的融合架构与 3 路测试，左侧来源变化会连带停顿标注、通道与训练计划变化，右侧只有 AppTek 是事先固定规则的决定性测试。

![原论文 Figure 1：Study design. The architecture and its inputs are fixed; the training source changes, and with it…](/audio-research-portal/images/papers/2612.17185/figure-1-c508de7061ba250c.png)

*论文图 1：七种训练来源共用同一架构与打分流程，仅训练来源与标注和通道变化的对照设计（原论文 Figure 1）。*

该图左侧蓝色框为任务型通话三者，紫色框为闲聊与会议三者，黑色为合成通话，箭头均汇入中间同一架构框，框内写明 8 s 因果窗加 Smart Turn 对数几率与停顿长度经多层感知机输出结束概率。右侧三框分别为描述性 eot-bench、规则先行的 AppTek 与闲聊对照 Open Yap。阅读时应把左侧来源差异理解为体裁、标注构造与通道的联合差异，而非单纯口语风格差异。

### 8 s 因果音频与对数几率融合：从波形到结束概率

模型输入为检查点前最后 8 s 呼叫方音频，不足左补零并按有效样本做波形归一化。以 1 s 为例，16 kHz 对应 16,000 个样本，8 s 共 128,000 个样本，计算对数梅尔特征后由微调 Whisper-tiny 编码器输出 400 帧，即每秒约 50 帧，再经注意力池化为 384 维向量。归一化只看真实样本而不计入补零，避免静音段拉低能量，对数梅尔特征在计算图中由截断波形直接算出，注意力池化为变长帧序列学一组权重再加权平均，使停顿前韵律突变处占更大比重，短句也能定长输入。

#### 输入编码与融合头

双层多层感知机隐层 128 个单元，读取该向量与两个标准化标量，即同一段音频的 Smart Turn v3.2 对数几率与已过去的停顿长度，输出轮次结束对数几率。预留的 64 维文本槽恒置零，标量先按均值方差标准化再送入，避免量纲差异压制声学向量。声学向量刻画停顿前韵律走向，已有分数提供外部声学先验，已持续时长提供等待证据，三者分工不同。AMI 模型不含 Smart Turn 输入，对照的基准来源模型同样去掉该输入以保证输入匹配，避免用信息多寡解释体裁差异。

训练对每个停顿内 0.2 s 至 1.4 s 的检查做二元交叉熵，用 AdamW 批量 32，加增益与加噪增强并在同源留出对话上早停。每个来源一次训练种子 640，用一块 6 GB 显存的消费级 GPU。原文表 8 显示计划并不一致，基准来源、HarperValleyBank 与合成用编码器学习率 \(2×10^{-5}\)、每 100 步评估、约 1.5 个名义轮次，其余四源用 \(5×10^{-5}\)、每 300 步评估、2 至 3 个名义轮次，且后者轮次结束检查取到对方已开口之后，而基准从不这样提问。早停只看同源留出对话的损失，不碰测试对话，因而跨源比较时训练量差异仍保留在结果中。

#### 训练计划与线上打分

推理只有前向因果打分，没有扩散式反向采样或多步去噪。每个停顿按 0.1 s 粒度的分数轨迹做首次穿越，先超过阈值且不早于动作延迟即触发，触发后不再回看。NVT-Ext 一类扩展检测器同样是融合而非检索，即把 Smart Turn 对数几率、文本结束对数几率、零样本分数、停顿长度、自上个可见词的时间与可见词数经 128 单元单隐层融合，再与音频文本基线平均，不是从库中检索样例。说话人分离在此指谁在何时说话，客户轮次在坐席开口时结束，停顿来自客户声道内的语音活动检测静音，而非写话者日志。

增强采用增益随机缩放与白色噪声叠加，增益在 0.5 至 2 倍之间，噪声按 10 dB 至 40 dB 信噪比以 0.5 概率加入，HarperValleyBank 与合成还过一遍电话通道模拟，含噪声底、频带限制与 μ 律变换。基准来源按语言配对划分，评测某语言的模型只用其余语言的开发半区训练，从未听过该语言与其配对伙伴，评测英语时即完全没有英语数据，这就把语言泛化与流程泛化分开，外源标注差异仍保留在比较中。

部署代价在原文单独计时。NVT-Ext 三个文本模型按批量 1 中位数每次调用 52 ms、61 ms 与 137 ms，仅在转写变化时运行，Smart Turn 每次检查在 CPU 上约 40 ms，新词后一次检查约需 250 ms 的 GPU 时间，基准打分并不扣除这部分。若把文本调用分批或缓存，单次延迟会下降，但原文报告的延迟均未包含该开销。文本侧用基准自带词时间并带有 0.5 s 滞后，实际部署若接语音识别还会引入识别错误与额外等待，表中数字对此均为乐观估计。

### 独立呼叫上任务型通话来源不再落后

评测公平性先讲清。所有音频模型用未改动的 eot-bench 工具以首次穿越打分，AppTek 保持与结束集合对所有系统相同。输入是否含 Smart Turn 对数几率分组对照，避免把特征优势误读为数据优势。区间为 208 个 AppTek 对话的 1,000 次配对百分位自助法，每次重采样内重选政策，同一组抽样用于所有系统。eot-bench 英语用 96 个对话的同样自助法，七折符号检验因折间共享 10 种训练语言仅为描述性。政策在同一数据上选优并报告会偏乐观，500 次随机半分校验显示 5% 处留出延迟与样本内相差在 65 ms 以内且符号不变。

下表为决定性测试（AppTek 独立客服对话）的延迟主表，单位均为毫秒（ms），数值越低越好。

| 训练数据 | 5% 误截断预算延迟 | 10% 误截断预算延迟 |
| --- | --- | --- |
| none (Smart Turn) | 1,495 | 896 |
| eot-bench (other langs.) | 1,415 | 895 |
| SpokenWOZ | 1,367 | 942 |
| Basis | 1,639 | 1,018 |
| otoSpeech | 1,667 | 980 |
| eot-bench, no ST | 1,454 | 892 |
| AMI | 1,676 | 1,006 |

该表下半块为无 Smart Turn 输入的配对，上行为基准来源无输入模型 1,454 ms [1,249，1,624]，下行为 AMI 1,676 ms [1,435，1,815]，差值 ＋222 ms [42，308] 与对直接使用 ＋181 ms [0，268]，说明会议来源在输入匹配下仍明显更慢。正文上半块点估计显示基准来源 1,415 ms [1,245，1,615]，SpokenWOZ 快 48 ms 但区间 [−192，13] 包含零，Basis 慢 224 ms [45，269]，otoSpeech 慢 252 ms [36，294]，10% 处基准来源比 SpokenWOZ 快 47 ms [24，79]。按事先规则，需快过全部四个输入匹配外部模型的假设未获支持，而与直接使用无明确快慢的第二条操作标准成立，但缺席证据本身不能证实流程假说。

下表为描述性的 eot-bench 结果，基准来源模型评测某语言时从未见过该语言及其配对语言。

| 训练数据 | 14 语种均值 @5% | 14 语种均值 @10% | 英语 @5% | 英语 @10% |
| --- | --- | --- | --- | --- |
| Smart Turn as is | 895 | 670 | 1,045 | 723 |
| eot-bench (other langs.) | 749 | 474 | 942 | 559 |
| SpokenWOZ | 932 | 709 | 1,330 | 852 |
| Basis | 952 | 703 | 1,178 | 796 |
| otoSpeech | 974 | 712 | 1,273 | 788 |
| eot-bench, no ST | 719 | 469 | 942 | 507 |
| AMI | 998 | 753 | 1,287 | 838 |

该表显示 14 语言均值下基准来源 749 ms，Smart Turn 直接使用 895 ms，SpokenWOZ 932 ms，Basis 952 ms，otoSpeech 974 ms，AMI 998 ms。英语列基准来源 942 ms，外部模型需 1,178 ms 至 1,330 ms，且七折中每个外部模型与直接使用均慢于输入匹配的基准来源模型。英语 SpokenWOZ 落后 388 ms [86，675]，到 AppTek 变为超前 48 ms 点估计，两测试之差为 ＋436 ms [148，785]，而闲聊会议两测试之差较小且 5% 区间包含零。

下图把英语 5% 的两测试并排，空心为基准英语 96 个对话，实心为 AppTek 208 个对话，正值表示基准来源模型更快。

![原论文 Figure 3：In English at 5%, the eot-bench-source lead over SpokenWOZ is not detectable on independent…](/audio-research-portal/images/papers/2612.17185/figure-2-971fe487bec70292.png)

*论文图 2：英语 5% 预算下各来源相对基准来源模型的延迟差，空心为基准内英语实心为独立呼叫（原论文 Figure 3）。*

该图 SpokenWOZ 一行空心点在约 388 ms 处区间向右远离零线，实心点在零线左侧附近区间跨过零线，灰色连线跨度最大。Basis 空心约 236 ms [49，661] 与实心约 224 ms 均在零线右侧，otoSpeech 空心约 331 ms 与实心约 252 ms 同向，AMI 空心约 345 ms 与实心约 222 ms 同向。Smart Turn 直接使用两点均在零线附近，说明其与基准来源模型的差距在两测试上没有 SpokenWOZ 那种大幅翻转。

### 训练配比、数据量与合成语音：小幅增益与明确代价

#### 配比拉平后任务型通话结论不变，闲聊差距缩小

事后匹配重训把四个外部来源改用基准来源配比，编码器学习率 \(2×10^{-5}\)、每 100 步检查、1.5 个轮次、全含 Smart Turn 输入，各 3 种子 640 至 642，基准来源补两种子。AppTek 5% 处 SpokenWOZ 减基准来源为 −54 ms [−149，11]，10% 处为 ＋43 ms [23，71]，SpokenWOZ 比直接使用快 −117 ms [−208，−16] 但 10% 处慢 ＋36 ms [16，64]。Basis 差距从 ＋224 ms 缩至 ＋63 ms [−17，98] 且区间含零，otoSpeech 为 ＋98 ms [7，142]，AMI 为 ＋323 ms [55，373]。单源多种子在 5% 处相差可达 171 ms，配比一次改动学习率、检查网格、轮次与对方开口后检查四项，无法单独归因，且全部结果在 AppTek 已知后运行仅为稳健性检查。

下图检验数据量而非来源，英语中文折模型用 25%、50% 与全量对话训练且总步数固定为 1,485 步。

![原论文 Figure 4：No clear loss from less eot-bench-source data (one fold, one seed).](/audio-research-portal/images/papers/2612.17185/figure-3-b983e9dceed806d2.png)

*论文图 3：同一折模型用 25% 与 50% 与全量对话训练后在独立呼叫上的延迟变化（原论文 Figure 4）。*

该图左子图 5% 处三点约为 1,470 ms、1,470 ms 与 1,415 ms，误差条上下延伸约 200 ms 且大幅重叠，灰色直接使用虚线约 1,495 ms，绿色 SpokenWOZ 点划线约 1,367 ms。右子图 10% 处三点约为 895 ms、887 ms 与 895 ms，几乎水平，绿色 SpokenWOZ 线约 942 ms 高于三点。25% 减全量为 ＋57 ms [−15，96]，10% 处为 0 ms [−19，23]，约 8k 次检查的 1/4 数据在 10% 处仍快于 47k 次 SpokenWOZ 检查 ＋47 ms [20，80]，但仅一折一种子。

下表为合成转写对文本排序能力的影响，批量 16 中合成占比变化，每值一次运行无区间。

| Training text | Synth./16 | AppTek | Basis |
| --- | --- | --- | --- |
| zero-shot | – | 0.688 | 0.583 |
| real text only | 0 | 0.711 | 0.660 |
| + small synthetic set | 2 | 0.719 | 0.656 |
| + small synthetic set | 4 | 0.721 | 0.652 |
| + hard holds, English | 3 | 0.717 | 0.668 |
| + hard holds, 14 langs. | 3 | 0.729 | 0.658 |

该表 AppTek 列从无合成 0.711 升至小合成集 0.719 与 0.721，再至难保持英语 0.717 与 14 语言 0.729，而留出 Basis 列无合成 0.660，四个合成混合中三个更低为 0.656、0.652 与 0.658，仅难保持英语 0.668 略高。AppTek 提示与测试通话同源且曾作选择门，增益仅为提示性。落到完整检测器，更好的文本列仅把 AppTek 5% 延迟从 1,335 ms 降至 1,329 ms，远小于区间宽度。

下图解释 5% 延迟高企的机制，横轴为误切率占全部保持停顿的比例，纵轴为平均延迟。

![原论文 Figure 5：On AppTek, delay falls steeply between 5% and 10% false cutoffs, and the task-call sources and…](/audio-research-portal/images/papers/2612.17185/figure-4-4450acfdddd4fb2d.png)

*论文图 4：独立呼叫上平均延迟随误切率变化的权衡曲线，5% 与 10% 处收敛（原论文 Figure 5）。*

该图 5% 竖线处各曲线约 1,275 ms 至 1,500 ms，10% 竖线处收敛至约 900 ms 至 1,025 ms。低于 5% 时所有曲线贴近灰色点线静音计时器，因超时必须熬过最长保持停顿。5% 处所选政策均用 1.0 s 动作延迟与 2.0 s 超时，仅 24% 至 63% 的轮次结束在超时前确认，合成模型仅 24%，漏检按完整超时计入，因此延迟主要度量在 1.0 s 至 1.4 s 检查确认多少结束而不误触少数长保持。这也解释 5% 区间宽而不对称，以及全检查 AUROC 与延迟秩相关 0.73 与 0.88，而仅 1.0 s 后检查的 AUROC 相关仅 0.40 与 −0.37。

### 单架构与单次运行的边界：复现与选型前提

架构与种子是首要边界。主表每来源一次训练，匹配重训用 3 个随机种子，区间只重采样对话而不重采样种子。单源多种子在 5% 处可差 171 ms，单次运行约 70 ms 的同种子配比变化小于种子间极差，不能把小幅差值判为稳定胜负。判断时须看区间是否含零、点估计在多种子均值上是否一致，而不能只挑最快一次作为证据。

评分工具本身也是边界。评估在每次停顿进入后 0.2 s、0.4 s 直至 1.4 s 处逐点检查，只用检查点之前的呼叫者音频打分，策略取首个超过阈值的检查点触发，并受动作延迟与超时约束。工具在阈值 0 至 1 以 0.01 步长、动作延迟 0.2 s 至 1.0 s、超时 1.0 s 至 3.5 s 范围内扫出满足误截断预算的最快策略。在 AppTek 上 5% 预算所选策略多用 1.0 s 动作延迟与 2.0 s 超时，漏检的轮次结尾一律按超时计入延迟，这决定了区间形态。

#### 随机性与来源混杂

来源差异远多于体裁，停顿标注分对话轮次、语音活动检测段与词间隙三类，通道分 8 kHz 电话与宽带，电话频带匹配并不能解释结果。177 个宽带对话子集上 SpokenWOZ 减基准来源为 −169 ms [−281，−34] 反而更明确，说明任务型通话的优势并非靠电话通道重合取得。训练计划也不一致，学习率、检查网格与名义轮次在四源与另三源之间不同，轮次结束检查是否取到对方已开口之后也有差别，匹配配比重训正是为剥离这部分混杂。

语言与说话场景亦未对齐。外部多为英语而基准来源模型为多语言，因此双测试对比只取英语，避免多语言能力干扰体裁判断。AppTek 为人与人角色扮演而非对语音坐席说话，口音 14 种但说话人少于通话数，同一说话人可跨通话出现，对话级区间不度量向未见说话人迁移。停顿来自语音活动检测而非手标，5% 延迟落在超时区，Open Yap 仅 16 个对话无区分力，区间宽且不对称是超时机制的自然结果。

新发布 1,888 行中仅新增口音与短回复干净，短回复 5% 处多模型贴着超时，领先主要由口音轮次携带。短回复往往是单个坐席提示后的两三个词，声学与文本线索都少，模型宁可等到超时也不敢提前确认。口音轮次则拉开差距，说明新增说话人与新增轮次类型不可混为一谈，合并平均会掩盖真正的携带项。

执行细节进一步限定外推。音频模型取检查点前 8 s 呼叫者音频，不足部分左侧补零并按有效样本归一化，经微调后的 Whisper 微型编码器与注意力池化得到 384 维向量，再与标准化后的 Smart Turn 分数与已等待停顿时长一同送入具有 128 个隐单元的两层感知器。批量大小为 32，种子为 640，基准来源用 2×10-5 编码器学习率与每 100 步检查点，而早期四源用 5×10-5 与每 300 步检查点，匹配重训统一为前者并补两个种子。

#### 场景边界与复现条件

工程选型上，闲聊与会议训练在 10% 处慢于直接使用，即使匹配配比 3 种子仍成立，这是较明确的否定性结论。任务型通话在 5% 处快于直接使用，SpokenWOZ 两次运行成立，HarperValleyBank 仅原始单次且区间 [−197，3] 含零，基准来源点估计更快但区间含零。合成音频用 Chatterbox 多语言克隆 Smart Turn 训练片段音色，整轮一次合成后在词尾切开并插入 0.25 s 至 2.0 s 停顿，验证交叉熵 0.19 拟合良好但 AppTek 最慢，比直接使用慢 ＋302 ms [8，571]，可能学到切点韵律与干净停顿边缘。

复现需区分三件事。代码与模型权重未公开，协议与运行日志可向作者索取，评估工具与已提交预测公开可复算对应列。附录已给出音频与文本细节、半分校验与时间线，训练用一块 6 GB 显存消费级 GPU 约 30 次研究训练加 14 次匹配重训。基准增益应到另一套流程录制的通话上再确认，新基准切分若仍走同一采集标注流程，不能视为独立测试，口音与提示变化也不能替代流程变化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：呼叫方音频取检查点前最后 8 s 因果窗，不足左补零并按有效样本归一化，图中计算对数梅尔特征并经 400 帧编码，检查点为进入停顿后 0.2 s 至 1.4 s 每 0.2 s 一次，策略扫阈值 0 至 1 步长 0.01 与动作延迟 0.2 s 至 1.0 s 及超时 1.0 s 至 3.5 s，误切率至多 5% 或 10% 时取最快策略且相等时计入。
- **训练与评测数据**：七种来源共用同一架构，eot-bench 他语言折约 31.7k 次检查，SpokenWOZ 约 47.0k 次，Basis 约 71.6k 次，otoSpeech 约 43.5k 次，合成约 32.6k 次，AMI 约 32.8k 次，测试为 eot-bench 每语言约 400 个用户轮次与 AppTek 4,303 个客户轮次及 7,979 个保持停顿。
- **算力与训练耗时**：每个来源一次训练用一块 6 GB 显存的消费级 GPU，种子 640，NVT-Ext 文本耗时在 RTX 3060 笔记本 GPU 上按批量 1 计时，Smart Turn 按 CPU 计时。
- **核心超参数与配置**：二元交叉熵对停顿检查训练，AdamW 批量 32，头学习率 10−3 量级，编码器学习率分 \(2×10^{-5}\) 与 \(5×10^{-5}\) 两档，检查点每 100 步或 300 步评估并在同源留出对话上早停，文本侧 Qwen3.5-0.8B 用 LoRA 训练 2,000 步，温度等原文未披露。
- **推理速度与部署开销**：基准工具不计计算开销，NVT-Ext 三个文本模型每次调用中位数 52 ms 与 61 ms 及 137 ms 且仅在转写变化时运行，Smart Turn 每次检查约 40 ms，新词后一次检查约需 250 ms 的 GPU 时间加并行 40 ms CPU 时间。
- **开源产物与协议状态**：研究模型输入与训练设置已在正文与附录描述，代码与模型权重未公开，协议与运行日志可向作者索取，eot-bench 评估工具与已提交系统预测公开可复算其中对应列。
- **附录与补充材料要点**：所给材料可见附录，覆盖音频模型与文本模型细节、双测试分歧的工程对照、半分法政策选择校验、Open Yap 与多语言附加结果及按日期排列的冻结与宣读时间线。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17185v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 1,888 行新增行 5% 预算下基准来源 1,293 ms 显著快于 SpokenWOZ 1,551 ms，差值 +258 ms[105,418]区间不含零且口音子集携带领先，可核对性强。

- 核心优势：同一 Whisper-tiny 编码器经注意力池化为 384 维向量并融合 Smart Turn 对数几率与等待时长，在 7 种来源分别训练并以同一计分代码检验，可比性强。

- 核心优势：在 AppTek 4,303 话轮上配对百分位自助 1,000 次且每次重选策略并报告 95% 区间，匹配调度三种子重跑与 500 次半分外推符号不变，统计披露充分。

- 主要短板：主表每来源单次运行且单源多种子极差达 171 ms，区间只重采样对话而不含种子方差，同量级单次差值不可靠。

- 主要短板：AppTek 5% 上 SpokenWOZ 差值 -48 ms[-192,13]与匹配重跑 -54 ms[-149,11]及 Basis+63 ms[-17,98]均跨零不可区分，基准内 +388 ms 领先未能延续到独立通话。

- 主要短板：因果前向打分但未给主模型实测 RTF 算法前瞻帧块延迟及推理硬件规格，NVT-Ext 每新词约 250 ms 基准不计费，工程实测缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
