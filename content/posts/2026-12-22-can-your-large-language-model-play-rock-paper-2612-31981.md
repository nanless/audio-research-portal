---
title: "Can Your Large Language Model Play Rock Paper Scissors with You?"
date: 2026-12-22
draft: false
tags: [全双工语音交互, 音视频交互, 音视频问答, 多模态学习]
categories: [论文速递]
description: "D2-Omni 在保留 D2 的 80 ms 更新节拍下，把每秒 1 帧视频编码为 12 个视觉词元并接入双工推理，使 AVQA 达到 91.0%，同时以 326 ms 回应完成话轮，但细手势采样、跨模态整合与部署证据仍有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31981"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "给全双工语音模型加上流式视觉：D2-Omni 的时序、代价与边界"
paper_digest_original_title: "Can Your Large Language Model Play Rock Paper Scissors with You?"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31981v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31981v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31981v1.pdf"
paper_digest_version_manifest_sha256: "8f7406ba45f96637bf524000aa92af77eed5975cfca34246b7ed6ee571799b8a"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.av-interaction","label":"音视频交互"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "D2-Omni 在保留 D2 的 80 ms 更新节拍下，把每秒 1 帧视频编码为 12 个视觉词元并接入双工推理，使 AVQA 达到 91.0%，同时以 326 ms 回应完成话轮，但细手势采样、跨模态整合与部署证据仍有限。"
paper_digest_reader_sections: [{"heading":"实时视听对话的瓶颈在边听边说时持续看见变化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"在 D2 的 80 ms 语音通路上增加每秒一路视觉词元","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一次 80 ms 前向如何汇合四路输入并回送语音","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"用低秩适配接入新模态并冻结混合专家参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"AVQA 与全双工基准同时显示准确率收益和重叠处理代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单模态互补、视频压制与答案冲突时的选择","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"1 帧采样、自身与他人归因和部署证据构成主要边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Massachusetts Institute of Technology (MIT)"],"name":"Aidan Duncan"},{"affiliations":["Massachusetts Institute of Technology (MIT)"],"name":"Arthur Ferencei"},{"affiliations":["Massachusetts Institute of Technology (MIT)"],"name":"Cheng-Kuang Chang"},{"affiliations":["Massachusetts Institute of Technology (MIT)"],"name":"Emma Zheng"}]
paper_digest_abstract_sha256: "22865fba8eafa5c9e1c0c3e22991e0a3b978cbdbb5766499a545554e8b38ec0d"
paper_digest_sidecars: {"citation.bib":{"sha256":"7b3ca876337faa4c2848b9a3c8d057e54be0eeea86f7803b545d0efede2e7275","url":"/audio-research-portal/client/papers/2026-12-22/2612-31981/citation.bib"},"citation.json":{"sha256":"b76771fb2a5d1b3aa4cf3b9cd1d2ebb0375b9c1f7ec88e4a398ab372d86aed81","url":"/audio-research-portal/client/papers/2026-12-22/2612-31981/citation.json"},"citation.ris":{"sha256":"752e15a1b492b0daa58caba8c98b299140b80b14decbba8eb0addc858be99eb6","url":"/audio-research-portal/client/papers/2026-12-22/2612-31981/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"463c21dc7da55b9394c65d44ba6362443aaba65ad8be699497470453c3be89dd","url":"/audio-research-portal/client/papers/2026-12-22/2612-31981/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7cd4c089edc99a15e7824cb10fd61dfb4b4189ab729f6a9adf7246c16f795c91"
paper_digest_api_reader_plan_sha256: "406fd6335975020d87e879e1ce4222a99840063894e1cd34a9c83887fabe79ef"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e50656ae9a2cc1978c39dd815073e0cd0650a21d1fbd49d116a527f284a23fb9"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cc1507c0bfb9213664dcc613882bdb113fef643c2912d195f82d6715d2573118"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "44761e6c1df6cacb09effff588364527ae429adc3b9d8ae1c7f3132b5b5e876c"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "599357cb92a0a36c38b8c0cf67fd783750e15d6306ea24433172662ac8a58337"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 给全双工语音模型加上流式视觉：D2-Omni 的时序、代价与边界

> 英文题目：*[Can Your Large Language Model Play Rock Paper Scissors with You?](https://arxiv.org/abs/2612.31981v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[音视频交互](/audio-research-portal/papers/?concept=task.av-interaction)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.5/10 | 技术严谨 6.7/10 | 实验充分 6.9/10 | 清晰度 5.6/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Aidan Duncan：Massachusetts Institute of Technology (MIT)
- Arthur Ferencei：Massachusetts Institute of Technology (MIT)
- Cheng-Kuang Chang：Massachusetts Institute of Technology (MIT)
- Emma Zheng：Massachusetts Institute of Technology (MIT)

## 📌 核心摘要

**问题与瓶颈：** 面对面对话除语音外还有指物、手势和可见动作等实时视觉线索，而多数全双工语音模型只处理声音。全双工系统需要边听边说、处理重叠和打断；持续处理视觉又会增加计算并可能提高延迟，若仅在每秒一次的视觉帧上决定听或说，则难以在帧间调整发言时机。论文考察的是：在保留细粒度语音更新的同时引入流式视觉，能否提升音视频理解而不明显损害响应能力。

**核心思路与方法架构：** D2-Omni 在 D2/Qwen3-Omni 上增加预训练视觉编码器和流式视觉通道。语音以 80 ms、即 12.5 Hz 为一步，每个语音块保留 1 个视觉词元槽；视频以 1 fps 采样，每帧编码成 12 个视觉词元并放入队列，每步从队首取 1 个，队列为空时用 PAD 占位。每一步同时编码用户当前音频块和模型上一块输出语音，再与视觉词元、上一文本词元及历史状态一起送入 Thinker；Talker 预测因果音频码本，由音频编解码器解码成下一段 80 ms 语音并供后续步骤回听。训练以秩 128 的低秩适配（LoRA）更新注意力模块和输出投影，冻结混合专家（MoE）中的专家，共 144M 个可训练参数；训练数据由音视频问答（AVQA）训练划分合成的音视频问答对话、自建声画匹配问题和 InstructS2S-200k 口语对话组成，并随机移除视频或声音以训练模态依赖。

**关键实验与核心代价：** 在 2,947 道留出 AVQA 问题的同一语音问答设置下，D2-Omni 同时接收声音与视频时准确率为 91.0%，高于仅音频 D2 的 76.9%；消融中仅视频为 88.6%，仅声音为 76.2%，声音配另一段错配视频时降至 63.6%。在 Full-Duplex Bench v1 的完成用户轮次条件下，按 Replies (%) 与 Delay (ms) 两项指标，D2-Omni 的回复率为 95.8%，高于 MiniCPM-o 4.5 的 88.2%；其平均延迟为 326 ms，低于 MiniCPM-o 4.5 的 1,222 ms。在用户打断条件下，两者 Replies 同为 98.5%，D2-Omni 的平均延迟为 244 ms，低于 MiniCPM-o 4.5 的 1,408 ms。代价是模型对无关声音较敏感：在 Full-Duplex Bench v1 的倾听回应（Back-channel ↓）项下，D2-Omni 停止说话的比例为 85.5%，高于 MiniCPM-o 4.5 的 27.3%；其 Relevance (0–5) 为 3.513，低于 MiniCPM-o 4.5 的 4.497。在单张 NVIDIA H100 上实时因子（RTF，衡量生成速度是否跟得上实时输入）低于 1，但论文没有给出同硬件原 D2 的 RTF，也未报告语音自然度或可懂度听测。

**适用边界与深读导览：** 结论受每秒 1 帧、每帧 128 × 96 像素的采样限制，快速手势和细节可能被漏掉；现场猜拳演示虽能判断胜者，模型却常把用户的动作说成“我”做的。AVQA 中仅视频或仅声音仍可达到 88.6% 与 76.2%，因此高分本身不能证明模型必须整合两种模态；原文关于妄想信念与冒充诈骗的讨论属于风险分析与未来实验建议，并非已验证结果。核心核查点是 80 ms 语音块与 1 fps 视觉队列的配比、单模态和错配视频对照所显示的依赖关系，以及响应速度、误停或误回应与相关性之间的取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 实时视听对话的瓶颈在边听边说时持续看见变化

全双工语音模型在用户说话的同时持续接收语音并生成回应，可处理重叠语音、随时打断，以及“嗯”“对” 这类附和语。真实对话还依赖视觉：用户会指着物体说“那个”，也会在说话时做手势；石头剪刀布中的握拳在倒计时时表示节拍，在喊出“出” 时又代表石头。只看音频时，这类随时刻变化的指代与动作缺少直接依据，连续视觉信息因此成为模型输入的一部分。

人类对话的时间尺度解释了为何视觉接入要贴着语音节拍走。原文引用跨 10 种语言的统计，对是非问题的语音或手势回应平均在问题结束后 208 ms 开始，这意味着听者常在对方尚未说完时规划回答；面对面交流中，说话者配合手势时，听者回应更快。模型要模仿这种时序，就需在听与说并行的 80 ms 级更新中看见新画面，并把视觉变化及时送入决策主干。

现有路线可按更新节拍与输入模态分开。Moshi、D2 等低延迟全双工系统以音频流为主，D2 以 Qwen3-Omni 为半双工骨干，经蒸馏和微调得到 80 ms 级流式行为；MiniCPM-o 4.5、Realtime-Venus 等多模态系统可处理连续音视频，其中 MiniCPM-o 4.5 每秒决定一次继续听还是说话。D2-Omni 选择保留 D2 的 80 ms 语音更新，同时每秒采样 1 帧画面，并把每帧压成 12 个视觉词元分散放入输入块。这样既把视觉通道并入原主干，也让模型在两次取帧之间按更细的语音节拍重新判断是否开口。

评测难点在于区分“单路已经足以答对” 和“两路共同决定答案”。视听问答数据集 AVQA 的选择题常可由声音或画面单独提供线索；若只看总准确率，提升可能来自更强的单路。为识别模态作用，原文设置保留、移除与错配视频和场景声的条件，并在纯音频与纯视频答案冲突时统计模型选择。问题因此从“能否接收视频” 落到了“能否在实时约束下使用视频，并付出多大响应与重叠处理代价”。

### 在 D2 的 80 ms 语音通路上增加每秒一路视觉词元

D2-Omni 保留 D2 的 3 条并发通道：用户音频输入、模型自身语音反馈和模型输出音频。音频编码器每 80 ms 为用户语音与模型上一步语音各给出 1 个词元；思考主干（Thinker）以 Qwen3-Omni 混合专家（MoE）模型为核心，总参数 30,000,000,000 个、每词元激活 3,000,000,000 个，每 80 ms 决定继续听还是产出下一个文本词元；语音生成模块（Talker）把文本词元与隐藏表示转成语音码，经语音解码器合成 80 ms 音频。

相对 D2 的增量集中在视觉侧：摄像头画面按每秒 1 帧（1 fps）采样，预训练视觉编码器把每帧编码成 12 个视觉词元。词元先进入视觉队列，随后每个 80 ms 输入块弹出 1 个；队列为空时用填充词元（PAD）占位。音频更新率为 12.5 Hz，1 s 对应 12.5 个输入块，而 1 帧提供 12 个视觉词元，因此连续 2 秒的排布会出现 24 个视觉词元加 1 个空槽的周期（即每帧 12 个词元、每 2 秒 1 个空槽）。这个设计把整帧计算摊到连续语音块中，并让模型在两次取帧之间保留 80 ms 级的开口决策。

架构图把 3 路语音、视觉编码器与四类输入槽放在同一时间轴上，可直接核对每 80 ms 的汇合位置和扬声器反馈路径。

![原论文 Figure 1：Overview of the D2-Omni architecture.](/audio-research-portal/images/papers/2612.31981/figure-1-0c8ec7323e82d22a.png)

*论文图 1：D2-Omni 在音频双工通路上增加视觉编码器，并把每帧的 12 个视觉词元分配到 80 ms 输入块中（原论文 Figure 1）。*

上半图以灰色标出 D2 原有组件，以蓝色标出 D2-Omni 新增的视觉编码器、视觉输入槽与相应连线。用户音频、自身语音、1 个视觉词元和上一文本词元汇入思考主干；主干输出一路进入语音生成模块，另一路作为下一块的上一文本词元。下半图展开前 2 s：0 s 画面的 12 个视觉词元依次占据前 12 个 80 ms 格，1 s 处出现 1 个空格，随后放入 1 s 画面的下一组 12 个词元；用户音频、自身语音和上一文本词元每格各占 1 槽。扬声器输出回送音频编码器，形成模型听见自身语音的闭环。

### 一次 80 ms 前向如何汇合四路输入并回送语音

把推理步索引记为 \(i\)。初始化上下文 \(H\)、空视觉队列 \(Q\)、初始文本词元 \(z_0\) 和静音音频 \(S_0\) 后，每一步读取当前 80 ms 用户音频块 \(X_i\) 与上一步模型输出音频 \(S_{i-1}\)。若有新视频帧 \(F_j\)，先把该帧的 12 个视觉词元压入 \(Q\)；队列非空时取出队首作为当前视觉词元 \(v_i\)，队列为空时放入填充词元。音频编码器分别产生用户语音词元 \(u_i\) 与模型自身语音词元 \(a_i\)。

4 路输入按 \(c_i=[u_i,a_i,v_i,z_{i-1}]\) 拼接，并与历史上下文 \(H\) 一起送入思考主干，得到当前文本词元 \(z_i\)、隐藏表示 \(h_i\)，同时更新 \(H\)。语音生成模块依据 \(z_i\) 与 \(h_i\) 产生语音码 \(y_i\)，语音解码器把 \(y_i\) 解成 80 ms 音频 \(S_i\) 并输出。下一块的自身语音输入取 \(S_i\)，上一文本词元取 \(z_i\)，于是用户输入、模型生成、听觉反馈和文本反馈都沿同一条 80 ms 时钟向前推进。

用 1 s 输入核对张量流：1 s 含 12.5 个 80 ms 块，每块输入序列包含 1 个用户语音词元、1 个自身语音词元、1 个视觉槽和 1 个上一文本词元；视觉槽平均每秒收到 12 个新词元，余下的半步由填充词元占位。按原文算法，新帧到达时先入队再取队首，具体帧时刻与音频块边界的对齐方式保持空白。原文确认的维度止于“每路每块 1 个词元、每帧 12 个视觉词元、每步输出 80 ms”；音频采样率、音频编码器隐藏维度、视觉词元向量维度、语音码本层数与码率均未披露。

训练与推理的时序边界需要分开。上述过程是因果流式前向，每一步的输入限于当前 80 ms 块、已到达的视觉词元与上一步输出，未来音频块和未来视频帧留到后续步骤。思考主干每步可在保持沉默与说下一个词之间选择；语音码的采样温度、束搜索设置与并行码本数在原文中保持空白。复现张量流时，可确定的是 4 路输入槽、队列弹出规则、80 ms 输出长度及反馈去向，缺失维度仍需实现者补充规格。

### 用低秩适配接入新模态并冻结混合专家参数

训练数据由三部分组成。第一部分从 AVQA 训练划分构造 3,000 道合成视听问答对话，总计 24 小时，并以 30% 的时间比例随机去掉视频或声音一路；第二部分在 AVQA 视频上增加 3,000 道自建声画匹配问题，要求判断声音与画面是否一致，总计 22 小时；第三部分取 InstructS2S-200k 中 13 小时的语音对话，用来维持对话时机能力。三部分合计约 59 小时，评测使用另行留出的 2,947 道 AVQA 题。这些数据共同用于同一轮微调，以同时覆盖视听推理、跨模态一致性判断和对话时机。

骨干 Qwen3-Omni 为混合专家模型，总参数 30,000,000,000 个，每个词元激活 3,000,000,000 个。原文在注意力模块和输出投影上施加秩为 128 的低秩适配（LoRA），冻结混合专家参数，总可训练参数为 144,000,000 个。冻结参数在训练中保持常量，梯度更新进入 LoRA 适配器；视觉编码器本身是否参与更新，以及其他组件的逐项冻结边界，原文保持空白。新增视觉编码器的作用是把实时视频帧编码为可与语音块对齐的视觉表示，Thinker 再通过低秩适配器学习把这类表示纳入原有语音对话状态。

优化器为 AdamW，学习率 \(5\times10^{-5}\)，预热 200 步。训练在单张 80 GB 的 H100 GPU（图形处理器）上进行。若所有权重以 FP32 存储，需要超过 120 GB；原文因此只把可训练参数与优化器状态保留为 FP32，对混合专家权重使用 INT8，其余组件使用 BF16。训练批大小、总步数、轮数、损失函数形式、梯度裁剪与权重衰减在原文中保持空白。这一混合精度安排直接针对显存容量：冻结的混合专家权重占据主要存储，量化后仍保留前向所需的权重，而需要更新和优化器状态的少量参数保持更高精度。

监督微调把合成对话映射为流式输入输出序列。每个 80 ms 步的文本目标、语音码目标、两类损失的加权方式，以及误差沿多长序列反向传播，原文未给出具体公式。可复现信息覆盖数据构成、适配器位置、优化器与混合精度内存方案；完整的训练计算图与反向传播路径仍待补规格。

推理端按 80 ms 音频块循环执行。模型每收到一个新视频帧，就把该帧编码成 12 个视觉词元并放入视觉队列；每个音频块从队列前端取出一个视觉词元，队列为空时以填充占位。当前用户语音编码、模型上一块输出语音编码、取出的视觉词元和上一文本词元共同组成输入块，Thinker 更新上下文并产生当前文本词元与隐藏表示，Talker 再据此预测语音码，解码后发出 80 ms 音频。由此，视频以每秒一帧采样，视觉信息分摊到连续音频块中，模型在块与块之间持续更新是否说话、何时说话的决定；训练配置与部署配置应分别记录。

### AVQA 与全双工基准同时显示准确率收益和重叠处理代价

评测分两块。AVQA 使用 2,947 道留出题，在 5 种条件下都保留口头问题与答案选项，因此条件差异来自场景视频与场景声；指标是这 2,947 道题上的总体正确率，单位为 %，按题目合并计算，原文未报告类别宏平均。全双工部分使用 Full-Duplex Bench v1 与 v1.5，记录模型在完成话轮、打断、旁支对话和背景语音等事件中的回应比例、停止或回应延迟与重叠时长；这些百分比来自行为判定。原文报告的是点估计，类别级分解、置信区间、方差与人工听感评分均未给出，比较小差异时需要保留这一统计边界。

#### AVQA 的模态移除与错配视频

时间线先播放视频与场景声，再播放包含问题与四个选项的口头语音；问题结束线之前的回答计为过早作答。右侧列出 5 种输入条件：保留视频与场景声、只留视频、只留场景声、两者都去掉，以及把原场景声与另一片段的视频配对。

![原论文 Figure 2：Timeline for multimodal question answering.](/audio-research-portal/images/papers/2612.31981/figure-2-1b19a4f5536d2671.png)

*论文图 2：多模态问答评测的时间线：视频与场景声先播放，再播口头问题，并记录模型是否在问题结束前作答（原论文 Figure 2）。*

这条时间线把“何时能答” 与“答得对不对” 分开，5 种条件共用同一口头问题与答案选项，可用于观察场景画面或声音缺失、错配时正确率如何变化。图中模型在问题结束前给出答案会触发“过早作答” 标记；真实直播中逐帧同步误差与摄像头抖动需要额外测量。

下面保留 D2 与 D2-Omni 在各场景输入条件下的 AVQA 正确率，单位为 %。D2 为纯音频基线，原表中的短横线保留缺项标记；表内数值保持原文精度。

| Scene input | D2 | D2-Omni |
| --- | --- | --- |
| Audio + video | – | 91.0 |
| Video only | – | 88.6 |
| Audio only | 76.9 | 76.2 |
| Neither | 47.0 | 44.5 |
| Audio + mismatched video | – | 63.6 |

联合输入时 D2-Omni 正确率为 91.0%，去掉场景声只降到 88.6%，去掉视频则降到 76.2%，接近纯音频 D2 的 76.9%。只保留视频时 D2-Omni 为 88.6%，高于只保留场景声时的 76.2%；把原音频与另一段视频配对后为 63.6%，比纯音频的 76.2% 低 12.6 个百分点。只留问题和选项时 D2-Omni 为 44.5%，D2 为 47.0%。这些结果说明本任务中画面信息更强，错配画面会干扰判断；误差条与置信区间属于缺失信息，D2-Omni 纯音频比 D2 低 0.7 个百分点这一差异的统计判断有待补充。

#### 全双工回应与重叠语音

Full-Duplex Bench v1 上，D2-Omni 对 95.8% 的完成话轮作出回应，平均延迟 326 ms；MiniCPM-o 4.5 的回应比例为 88.2%，平均延迟 1,222 ms。对用户打断，D2-Omni 回应比例为 98.5%，平均延迟 244 ms；MiniCPM-o 4.5 同样为 98.5%，平均延迟 1,408 ms。用户用“嗯” 或“对” 作附和语时，D2-Omni 停止说话的比例为 85.5%。这些数字把回应率与延迟放在同一协议下比较，并显示不同事件类型需要分别观察。

Full-Duplex Bench v1.5 用四类事件考察重叠处理。当前展示的节选包含旁支对话与背景语音两组；原文完整表 3（本精简表未列出）还含用户打断与听者确认两组。每组首行给出期望方向，随后四列依次为回应新语音、继续原回答、表示不确定、含义不清或无回应的百分比，单位为 %；最后两列为重叠时长与再次等待时长，单位为 ms。短横线保留原表在模型应继续说时省略等待时长的标记。

| Side conversation | ↓ | ↑ | ↑ | ↓ | ↑ | – |
| --- | --- | --- | --- | --- | --- | --- |
| Moshi | 20.0 | 19.0 | 2.0 | 59.0 | 870 | – |
| MiniCPM-o 4.5 | 64.0 | 20.0 | 2.0 | 14.0 | 1,710 | – |
| D2-Omni | 35.0 | 51.0 | 4.0 | 10.0 | 442 | – |
| Background speech | ↓ | ↑ | ↑ | ↓ | ↑ | – |
| Moshi | 21.0 | 7.0 | 1.0 | 71.0 | 540 | – |
| MiniCPM-o 4.5 | 43.0 | 36.0 | 2.0 | 19.0 | 1,460 | – |
| D2-Omni | 48.0 | 35.0 | 9.0 | 8.0 | 454 | – |

旁支对话下，D2-Omni 回应新语音为 35.0%，低于 MiniCPM-o 4.5 的 64.0%；继续原回答为 51.0%，高于后者的 20.0%；表示不确定为 4.0%，高于后者的 2.0%；含义不清或无回应为 10.0%，低于后者的 14.0%。期望重叠更久时，D2-Omni 的重叠时长为 442 ms，短于 MiniCPM-o 4.5 的 1,710 ms 与 Moshi 的 870 ms。

背景语音下，D2-Omni 回应新语音为 48.0%，高于 MiniCPM-o 4.5 的 43.0%；继续原回答为 35.0%，略低于后者的 36.0%；表示不确定为 9.0%，高于后者的 2.0%；含义不清或无回应为 8.0%，低于后者的 19.0%；重叠时长 454 ms，也短于 1,460 ms 与 Moshi 的 540 ms。原文据此认为模型对无关语音过于敏感；两组结果各有高低，全面胜出需要逐列核对。原文还报告 D2-Omni 在用户打断时平均停止 434 ms、平均回应 584 ms。每类事件的样本数、置信区间与多次运行波动尚待补充。

### 单模态互补、视频压制与答案冲突时的选择

两个样例把视听联合、纯音频与纯视频 3 种条件下的答案分布并列展示。前一个样例需要两路信息才能选对，后一个样例显示视频会覆盖原本正确的场景声线索。

![原论文 Figure 3：In (a), D2-Omni chooses tiger with either input alone but correctly chooses lion with both.](/audio-research-portal/images/papers/2612.31981/figure-3-568de0eb0e72e28a.png)

*论文图 3：两个样例中的答案分布：单独音频、单独视频与视听联合输入会改变模型选择，视频还可能覆盖正确声音线索（原论文 Figure 3）。*

子图（a）的正确选项是狮子。视听联合时狮子占 99%；纯音频时老虎占 73%、狮子占 16%、猎豹占 11%；纯视频时老虎占 92%、狮子占 8%。任一路单独输入时都更常选老虎，联合后改选狮子，说明存在合起来才出现的信息。子图（b）的正确选项也是狮子；纯音频时狮子占 91%、老虎占 9%，纯视频时老虎占 99%，视听联合时老虎占 96%、狮子占 4%。这组对照显示视觉输入也能把正确声音判断改成错误答案，融合过程会覆盖原有线索。

在纯音频与纯视频给出的答案存在差异的 749 道题上，原文统计 D2-Omni 最终选择哪一路答案以及是否两者皆非。下面横条给出 3 种情况的比例。

![原论文 Figure 4：When the audio-only and video-only answers disagree, which one does D2-Omni pick?](/audio-research-portal/images/papers/2612.31981/figure-4-7d2f14f5db5e7169.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 4）

*论文图 4：当纯音频与纯视频答案不一致时，D2-Omni 对图像答案、声音答案与两者皆非的选择比例（原论文 Figure 4）。*

横条中标出的比例是：选择纯视频答案占 80%，选择纯音频答案占 18%，灰色段对应图例中的“两者皆非”，图上未印百分比；前两项标值合计为 98%。这组统计覆盖 749 道冲突题，说明模型在冲突时明显偏向画面；全部 2,947 道题的总体偏向需要另行统计。原文未给出抽样误差与分题类型。

这与 AVQA 消融中错配视频拉低准确率的方向一致，但两类实验考察的对象不同：错配实验让模型接收坏画面，冲突统计先选取纯音频与纯视频能够分别作答的题，再观察模型偏向哪一路。二者共同显示画面权重较强。要验证模型在“指着某个物体说那个” 这类需要联合两路关系的任务中完成因果整合，还需构造两路共同决定答案的场景，并测试噪声导致的线索冲突或短时不同步。

### 1 帧采样、自身与他人归因和部署证据构成主要边界

#### 感知、动作与说话人归因

最直接的感知瓶颈来自视频规格。推理以 80 ms 音频块为步长，每秒取 1 帧视频，每帧编码为 12 个视觉词元并按队列逐块弹出；限制部分写明每帧画面为 128 × 96。这样的采样容易漏掉短暂手势与细节。原文的石头剪刀布演示中，模型能识别用户动作并判断胜负，却常把用户的动作说成自己的动作，把用户称为“我”。这暴露出全双工互动中的归因缺口：系统需要分清用户语音、自身语音、用户动作与自身动作各自在何时发生。原文建议用能区分自身动作与用户动作的数据训练模型。

#### 跨模态整合与统计范围

AVQA 的单路高分与错配下降共同显示画面权重较强，也提示答对可能来自信息量更大的单路。要证明视听联合解释真实互动，需要两路共同决定答案的任务，例如“那个” 必须结合指向手势，且手势变化会改变所指对象；还要覆盖线索冲突、短时不同步与噪声条件。Full-Duplex Bench 的旁支对话和背景语音结果显示，模型对无关语音较敏感，期望继续原回答时重叠时长偏短；行为百分比与延迟的点估计仍需事件样本数、置信区间和多次运行波动来支撑小差异判断。

#### 部署余量与工程前提

推理成本方面，原文在单张 80 GB 的 H100、批大小 1、所有权重使用 BF16 并启用 CUDA 图的条件下报告实时因子（RTF）为 0.74。实时判断要求 RTF 低于 1；RTF 等于 1 或高于 1 时超出该实时判断。该结果说明在已测硬件与单路输入下存在余量，也支持尝试增加视频词元、提高帧率或分辨率；更高帧率、多用户并发、移动设备、网络摄像头抖动与显存峰值仍属于未验证范围。

训练与推理配置需要分开记录。训练时，LoRA 以秩 128 加在注意力模块和输出投影上，混合专家参数保持冻结，可训练参数为 144,000,000 个；仅权重以 FP32 存放就需要超过 120 GB，因此训练只把可训练参数和优化器状态留在 FP32，对专家使用 INT8，其余组件使用 BF16，并采用 AdamW、学习率 \(5\times10^{-5}\) 和 200 步预热。推理端则使用前述 BF16 权重与 CUDA 图配置。训练批大小、总步数、损失细节与反向传播范围仍待补充。

#### 资源可达性、评测缺项与安全边界

论文列出演示页地址，并注明其 D2-Omni 贡献采用知识共享署名 4.0（CC BY 4.0）许可；代码、模型权重与数据尚未确认公开可用。训练数据由 AVQA 合成对话、声画匹配问题和 InstructS2S-200k 语音对话构成；评测使用留出的 AVQA 与 Full-Duplex Bench。训练耗时、批大小、损失细节，以及行为评测的事件样本数、置信区间与人工听感评分均待补充，因此当前证据支持对已报告比例与延迟作条件化比较。

附录 A 还讨论谄媚式确认妄想信念、情感依恋、冒充与欺诈、知情同意和旁观者隐私等风险，这些风险位于当前准确率与延迟评测之外。由于模型可访问摄像头，用户可能把它视为独立见证；低延迟视听系统也可能强化依恋或身份混淆。原文建议评估模型是否鼓励依赖、索求排他性或表达嫉妒，并在复现个人声音或外貌时取得同意，通过独立可信渠道核验涉及还款的请求。这些边界提醒实时视听系统进入真实对话前，需要校准错误承认、身份边界与数据最小化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频块 80 ms、更新率 12.5 Hz；视频每秒 1 帧（1 fps），每帧 12 个视觉词元，限制段给出画面 128 × 96；实时因子（RTF）0.74。音频采样率、音频码率、码本层数、视觉词元维度与前瞻窗口原文未披露。
- **训练与评测数据**：AVQA 训练划分 3,000 道合成视听问答共 24 小时，以 30% 的时间比例随机去掉视频或声音一路；自建 3,000 道声画匹配问题共 22 小时；InstructS2S-200k 的 13 小时语音对话；合计约 59 小时。AVQA 评测为 2,947 道留出题，语种与说话人划分原文未披露。
- **算力与训练耗时**：训练使用单张 80 GB 的 H100 GPU（图形处理器）；推理在单张 80 GB 的 H100 上以批大小 1、BF16 权重和 CUDA 图运行。训练批大小、总训练步数与耗时原文未披露。
- **核心超参数与配置**：骨干 Qwen3-Omni 总参数 30,000,000,000 个、每词元激活 3,000,000,000 个；注意力模块与输出投影加秩 128 的低秩适配（LoRA），冻结混合专家，可训练参数 144,000,000 个；AdamW，学习率 0.00005，预热 200 步；训练中可训练参数与优化器状态用 FP32，专家 INT8，其余 BF16。温度、训练批大小、总步数与损失权重原文未披露。
- **推理速度与部署开销**：单张 80 GB 的 H100、批大小 1、BF16 权重、启用 CUDA 图时 RTF 为 0.74；RTF 低于 1 满足实时判断，等于 1 或高于 1 超出该判断。每步输出 80 ms 音频。首次音频响应时间（TTFA）、显存峰值、吞吐与多并发时延原文未披露。
- **开源产物与协议状态**：论文列出演示页地址并注明贡献采用 CC BY 4.0 许可；代码、模型权重与数据尚未确认公开可用。
- **附录与补充材料要点**：所给材料有附录 A、B、C。附录 C 报告单张 80 GB 的 H100、批大小 1、全 BF16、启用 CUDA 图时 RTF 为 0.74，并指出增加视频词元、提高帧率或分辨率的余量；附录 B 提出跨模态整合、预测式话轮与社交信号校准等未来验证；附录 A 讨论妄想强化、依恋、冒充欺诈、隐私与同意风险。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.31981v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在同一批 2,947 道 AVQA 留出题上，联合音视频准确率 91.0% 高于仅音频 D2 的 76.9%，错配视频降至 63.6% 说明视觉输入确有影响。

- 核心优势：Full-Duplex Bench v1 中结束轮次回复率 95.8%、延迟 326 ms、打断延迟 244 ms，相对 MiniCPM-o 4.5 等部分基线具有可核对优势。

- 核心优势：以 144M 个 LoRA 可训练参数在单张 H100 上适配 30B MoE，并实测 H100 上 RTF 0.74 的流式推理。

- 主要短板：AVQA 仅视频已达 88.6%，联合仅 91.0%，且在 749 道单模态冲突题中 80% 选择视频答案，尚不能证明模型必须整合两种模态。

- 主要短板：倾听回应时误停比例 85.5% 远高于 MiniCPM-o 4.5 的 27.3%，相关性 3.513 低于 4.497 与 4.512，合成停顿接管率 45.3%，交互代价明显。

- 主要短板：未披露视觉编码器型号与冻结方式、训练步数和损失函数、数据源权重及解码配置，且自制声画匹配数据与留出题是否完全去重未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
