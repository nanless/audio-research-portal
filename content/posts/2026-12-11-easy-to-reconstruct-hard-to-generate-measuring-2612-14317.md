---
title: "Easy to Reconstruct, Hard to Generate: Measuring the Writability of Speech Generation Targets"
date: 2026-12-11
draft: false
tags: [文本到语音, 全双工语音交互, 评测协议, 自回归模型]
categories: [论文速递]
description: "本文提出可写性差距以衡量固定预算下生成器接近自身重建参考的程度，用同一 350M 讲述器证明语音大模型编码器空间比编解码器与语义词元更易写，而连续隐变量与领域内微调可大幅缩小差距，但二步部署以自然度与音色为代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14317"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "易重建难生成：语音生成目标的可写性测量"
paper_digest_original_title: "Easy to Reconstruct, Hard to Generate: Measuring the Writability of Speech Generation Targets"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14317v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14317v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14317v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出可写性差距以衡量固定预算下生成器接近自身重建参考的程度，用同一 350M 讲述器证明语音大模型编码器空间比编解码器与语义词元更易写，而连续隐变量与领域内微调可大幅缩小差距，但二步部署以自然度与音色为代价。"
paper_digest_reader_sections: [{"heading":"为何重建得分高不等于好写：可写性差距的定义与既有路线的瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"复用理解空间说话的全双工系统：耳朵、讲述器与解码器的闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从连续向量到 24 kHz 波形：适配器、扩散与声码器的三级渲染","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"讲述器如何对齐长回复：阅读光标、双头输出与两阶段训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"可写性阶梯：在相同预算下谁更接近自身重建参考","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"连续性、帧率与识别器的交叉验证：例外、代价与听感","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的部署条件与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Adventists AI"],"name":"Jie Jin"},{"affiliations":["College of Computer Science and Technology, Zhejiang University, Hangzhou, China"],"name":"Ziyin Ma"},{"affiliations":["Future Design Lab, ZJU Yangtze Delta Region Institute, Zhejiang University, China"],"name":"Min Yin"},{"affiliations":["University of Virginia, Charlottesville, VA, USA"],"name":"Jinyu Chen"},{"affiliations":["Adventists AI"],"name":"Haigang Song"},{"affiliations":["Adventists AI"],"name":"Zhaoyi Zhang"},{"affiliations":["Adventists AI"],"name":"Shude Yang"},{"affiliations":["The University of Sydney, Sydney, Australia"],"name":"Yu Yao"}]
paper_digest_abstract_sha256: "f1979fc78b3029a7721818fa6c9df9176841f9c7a0812a8647b36c044cfc969d"
paper_digest_sidecars: {"citation.bib":{"sha256":"39bedd7a5378bcf086d69a78ffa5d79d4416a892784186c8cf3bb6fd072cab3a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14317/citation.bib"},"citation.json":{"sha256":"624a8ceaa8f598259eb4be3e1d88f654445f04b4afc518c32ec1ec50f69883ea","url":"/audio-research-portal/client/papers/2026-12-11/2612-14317/citation.json"},"citation.ris":{"sha256":"3d802791513496c35cc3272f55c7a6175c3f9f4d01aa4021b78c74331d6d358f","url":"/audio-research-portal/client/papers/2026-12-11/2612-14317/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e28ea10b6fbb954e7ffbc3929029d2f5cfeb8286d979658f62bd94d51e1faffa","url":"/audio-research-portal/client/papers/2026-12-11/2612-14317/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8a7c4571bb0fa052dde5492834d3563f85559a2783e9a8d4a30f0986488438dc"
paper_digest_api_reader_plan_sha256: "38dc5dd9359a62c9e8c26871c85a0b3394a8be3a2916f0db12585802cce32d17"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b0b9eb7a1ce91a09e8e8300f5ca920a4b92a113020aae8a06deb2ab1ae029d9d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "6015afe9ec9cd7b8cc4ceb9ac23c5e03a92fb336fe3ee0c9368130b471a26c30"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c720c98f7290b2146623121c52248739c949d0486f4df58cef2e0589373dcc9a"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c84db253bcd26b3ae2abcbc75ce064d8413740e00c8f93c3349edd378a87f0bc"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 易重建难生成：语音生成目标的可写性测量

> 英文题目：*[Easy to Reconstruct, Hard to Generate: Measuring the Writability of Speech Generation Targets](https://arxiv.org/abs/2612.14317v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.5/10 | 技术严谨 8.2/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 6.5/10 | 开源 10.0/10 | 可复现 5.9/10 | 工程/实践 7.9/10


## 👥 作者与机构

- Jie Jin：Adventists AI
- Ziyin Ma：College of Computer Science and Technology, Zhejiang University, Hangzhou, China
- Min Yin：Future Design Lab, ZJU Yangtze Delta Region Institute, Zhejiang University, China
- Jinyu Chen：University of Virginia, Charlottesville, VA, USA
- Haigang Song：Adventists AI
- Zhaoyi Zhang：Adventists AI
- Shude Yang：Adventists AI
- Yu Yao：The University of Sydney, Sydney, Australia

## 📌 核心摘要

**问题与瓶颈：** 当前语音生成多先选重建保真度高的表示，如神经音频编解码器词元或语义语音词元，再训练生成器去写该表示。论文指出重建准不等于好写，离散采样与高帧率细粒度声学细节会放大自回归写出的内容漂移，而语音侧缺乏同一生成器与同一预算下的跨家族定量比较。本文以 150 条中英文长回复为试金石，每条 45-150 s、平均 98 s，追问在相同数据、结构与步数下，生成器距离各表示自身重建参考有多远。

**核心思路与方法架构：** 论文提出可写性，直觉是固定预算下生成器内容错误减去该表示重建参考，差值越小越好写，其中内容错误用内容错误率（CER ↓）衡量。部署目标为语音大语言模型音频输入嵌入 \(\mathbf{u}\)，频率为 6.5 个向量 / 秒、维度为 5120 维，文本经 4 层编码器形成记忆，12 层约 350M 自回归解码器以阅读光标单调推进逐帧写出 \(\mathbf{u}\)，再经适配器上采样、CosyVoice 3 流式扩散与因果声码器渲染为 24 kHz 波形，冻结的 32B 模型可直接读取生成的 \(\mathbf{u}\) 而无需重编码音频。关键控制是保留相同 350M 谈话器、相同 334356 条训练条目与 40k 步，只更换目标与输出头，连续目标用回归头、离散目标用分类头，从而分离表示形式与来源的影响。

**关键实验与核心代价：** 在 150 条中英文长回复数据集上，以 Qwen3-ASR 转写的内容错误率（CER ↓）为指标，写听者空间 \(\mathbf{u}\) 的谈话器中文 CER 为 1.25%、英文为 1.62%，低于同预算编解码器词元谈话器的中文 3.59% 与英文 3.70%。对应中英文 CER 差值即 talker 减参考为 +0.44 个百分点，低于语义 S3 词元的 +1.92 个百分点与编解码器词元的 +2.85 个百分点，同一量表下方向一致。同编解码器连续隐变量回归后两个种子的 CER 差值为 +0.94 和 +0.98 个百分点，仍落后于编码器空间。部署的 350M 谈话器长回复总体 CER 为 2.61%，单张 H100 上用户轮次结束后 0.23-0.26 s 送达首个音频包。代价方面，23 人听测中同解码器各目标平均意见分（MOS ↑）相差 0.20 分以内，且两步部署相对四步损失自然度与音色相似度。

**适用边界与深读导览：** 结论仅在中英文长回复内容错误上成立，日语因重建参考噪声大被排除，短读句上仅词元目标仍明显落后。对照微调显示在域转写训练将 Whisper 间隙减半，但读者效应在两轮间波动约 0.3 个百分点而未确立。听测仅 6 条回复、23 位普通话母语志愿者，系统延迟与副语言控制均为无匹配基线的演示。下文可沿表示来源、在域数据与渲染步数的交互继续核对，重点看独立识别器、120k 步预算与闭环直读部分。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/adventists-ai/sophon-realtime> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.onnx），许可证：Apache-2.0

- 代码相关资源：<https://github.com/adventists-ai/sophon-sillytavern> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B> — 链接可访问（HTTP 200）；含权重文件（.onnx/.safetensors），许可证：apache-2.0

- 演示资源：<https://huggingface.co/spaces/adventists-ai/Sophon-Realtime-v2> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B-4bit> — 链接可访问（HTTP 200）；含权重文件（.onnx/.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B-MLX> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B-GGUF> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/adventists-ai/DuplexJev-27B> — 链接可访问（HTTP 200）

- 模型相关资源：<https://modelscope.cn/models/AdventistsAI/Sophon-Realtime-v2-29B> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何重建得分高不等于好写：可写性差距的定义与既有路线的瓶颈

语音生成器在输出声音之前必须先选定要写的表示。当前主流都来自重建一侧：神经编解码器词元追求高保真重建，语义语音词元则来自识别监督的蒸馏。对话系统沿用这种分裂：用连续编码器听，用离散词元说。图像生成已经发现，重建最优的隐空间未必最易生成，而理解编码器的空间反而可能是更好的生成目标。语音领域对个别词元有过类似讨论，但缺少同一预算下跨目标族的直接测量。

记候选目标为 \(R\)，编码器为 \(\phi_R\)，渲染器为 \(\rho_R\)。把教师语音编码再渲染后识别，得到重建参考 \(c_R\)。把同一预算下训练的生成器从文本写出的表示渲染后识别，得到生成误差 \(e_R\)。可写性差距为 \(\Delta_R\)，即同一语言下 \(e_R\) 减去 \(c_R\)。减去 \(c_R\) 是为了扣除不同渲染器本身的质量差异，让比较聚焦于写出的难度，而音色与韵律另行评测。

#### 耳朵与听者空间的构成

耳朵由冻结语音编码器与音频映射器组成。编码器每秒输出 13 帧，映射器把 2 帧堆叠为 1792 维，经归一化与门控前馈映射到 5120 维，因而听者流为每秒 6.5 个向量。提取按 30 s 分块取真实输出长度，早先按每秒 6.25 帧的实现会丢掉每块末尾约 4% 内容，造成截尾与颤音，修正后才作为冻结版本。单帧加左右一帧上下文可较好预测基频与能量，整句池化后情绪分类达 94.6%，同时仍携带说话人信息，故音色交由提示音主导。

#### 讲述器与解码器的数据流

讲述器为 4 层文本编码器加 12 层自回归解码器，约 350M 可训练参数，另有冻结词嵌入与分词器。文本嵌入叠加中文、英文与日文语言嵌入，词级声事件为 12 维向量，整句条件为 15 维，上一轮以前一轮听者向量或文本经 2 层编码器接入。解码时读指针只注意上文与指针后 3 个词以内，每步推进 0 至 3 个词，停滞 20 帧约 3 s 则强制前移，白化空间回归全部 5120 维并以流匹配头细化前 1024 维。

为公平比较，原文用同一个讲述器写 10 种目标，训练条目、结构、步数与音频暴露量完全相同。第一阶段用 334,356 条训练条目与 40,000 步，批量按音频小时对齐为 25,600 h。解码器仅训练适配器做自监督映射，扩散与声码器沿用公开权重并蒸馏为 4 步，部署用 2 步。评测用 150 条长回复，覆盖中文、英文与日文，每条对应 45 s 至 150 s 语音，平均约 98 s。内容由 Qwen3-ASR 转写评分，长回复按静音切为 12 s 至 25 s 片段，日文因参考噪声大而不计入主差距平均。

核心矛盾是重建与生成分离。重建参考接近的目标未必易写，而听者空间等理解表示反而更接近自身参考。离散性解释了编解码器差距的一大部分，但连续性本身并不充分，原生 Whisper 特征同样难写。后续先沿信号流拆解耳朵、讲述器与解码器，再回到阶梯成立的条件与代价。

### 复用理解空间说话的全双工系统：耳朵、讲述器与解码器的闭环

部署系统把理解空间本身作为说话目标，形成听说闭环。耳朵由冻结的语音编码器与 32B 语音大模型的音频投影组成，把语音映射为听者空间流 \(u\)。思考器输出回复文本后，约 350M 参数的讲述器从文本、词级声音事件标记与上一轮出发写出 \(u\)。解码器再以另一段声音提示渲染波形，而冻结的大模型可以直接读回生成的 \(u\)，无需经过声码器或重编码。以 1 s 语音为例，系统只需写出约 6 至 7 个向量，每个向量 5,120 维。

下图概括了听与说的两条路径与回读闭环，可对照黄色中间表示与蓝色生成路径理解各模块的分工与数据走向。阅读时先看左侧耳朵如何把语音变为每秒 6 至 7 个向量，再看讲述器如何由文本写出同种向量，最后看虚线回读如何跳过音频直接回到大模型。

![原论文 Figure 1：Overview. The ear (frozen speech encoder and audio projector of a speech LLM) maps speech to the…](/audio-research-portal/images/papers/2612.14317/figure-1-5e0e77843d89c8b6.png)

*论文图 1：全双工闭环示意：耳朵抽取听者空间流，讲述器由文本写出该流，解码器以提示音渲染并可直接回读（原论文 Figure 1）。*

图中左侧语音经编码器加投影得到黄色块中的 \(u\)，帧率为 6.5 Hz，维度为 5,120。\(u\) 送入冻结的思考器大模型，大模型给出回复文本并指向讲述器。讲述器输出的生成 \(u\) 以蓝色实线送入解码器，解码器下方另有声音提示输入，决定音色。另有一条蓝色虚线标为回读，把生成 \(u\) 直接送回思考器，构成不经过音频的闭环。

听者空间的数学形式简洁，但实现细节决定对齐。记冻结编码器为 \(E\)，投影为 \(P\)，波形为 \(x\)，则大模型消费的序列由下式给出，其中 \(T\) 为帧数，\(D\) 为 5,120。编码器原本每秒输出约 13 帧，投影把相邻 2 帧堆叠后映射，因此 \(u\) 为 6.5 Hz。实现取 30 s 分块并采用编码器真实输出长度，早前误按 6.25 Hz 提取会静默丢掉每块末尾约 4%，造成截尾与颤抖。

\[\mathbf{u}=P(E(x))=(\mathbf{u}_{1},\dots,\mathbf{u}_{T}),\qquad\mathbf{u}_{t}\in\mathbb{R}^{D}.\]

该式把理解所需的声学与韵律保留在连续流中。从单帧加前后一帧上下文可预测子帧基频，相关为 0.80，能量为 0.96，帧内基频形状为 0.54，整句池化后未见说话人的情绪分类达 94.6%。若生成帧过度平滑，均值会偏离数据流形，下游渲染的相对强弱会被压平。若写出的帧落在听者理解区域内，冻结模型可直接转写与判断情绪，重读一致性即成为检验标准。输出侧冻结一版 \(E\) 与 \(P\)，与后续听力模型的再训练无关。

### 从连续向量到 24 kHz 波形：适配器、扩散与声码器的三级渲染

把 \(u\) 变为 24 kHz 波形分 3 级完成。第一级适配器以因果卷积加 20 层带状注意力实现，带 2 个向量的前瞻，把每个 \(u\) 上采样为 4 个槽位。每秒约 26 个槽位，去掉每 1 s 块边界的重复槽后为每秒 25 个词元，逐槽预测 CosyVoice 3 的 6,561 个语音词元分布加小残差。第二级为块因果流匹配扩散与词嵌入，直接沿用公开发布权重，从未在自有数据上微调，只做蒸馏。第三级为因果 HiFT 声码器，保持分块间正弦源相位连续，消除边界咔哒声。

下表先验证 \(u\) 是否值得写。测试用 80 条未见说话人语音，提示音取自同一说话人的另一句话，报告相似度与内容错误率，方向为相似度越高越好、错误率越低越好。首行以真实 CosyVoice 词元驱动同一扩散模型，作为该声码器本应达到的参考，随后两行为语音经冻结耳朵抽取 \(u\) 再渲染的结果，区别仅在扩散步数。

| Conditioning | Unseen speakers SIM | Unseen speakers zh | Unseen speakers en |
| --- | --- | --- | --- |
| True CosyVoice tokens (10 steps) | 0.580 | 12.9 | 8.9 |
| 𝐮, 4 steps (distilled) | 0.517 | 11.4 | 9.7 |
| 𝐮, 2 steps (deployed) | 0.465 | 12.8 | 9.5 |

表中内容经 \(u\) 往返后基本保留。未见说话人上，4 步蒸馏的 \(u\) 的 SIM 为 0.517，略低于真词元的 0.580，中文 CER 为 11.4%，英文 WER 为 9.7%，与真词元的 12.9% 与 8.9% 相当。部署的 2 步 SIM 降至 0.465，内容仍为 12.8% 与 9.5%。同一 \(u\) 换为同语言另一未见说话人的提示音时，98.8% 的输出更接近提示人，说明音色来自提示而非 \(u\)。韵律只保留部分，基频曲线相关为 0.69，低于真词元的 0.77。

训练只更新适配器，以语音到 \(u\) 再到同句 CosyVoice 词元为自监督支架，无需转写。曾尝试微调扩散，多说话人相似度从 0.58 降至 0.46 再降至 0.38，零样本克隆能力持续退化，因此保留原始权重。20 步带引导的教师蒸馏为 4 步无引导学生，蒸馏用 3,000 步与多说话人提示池，部署再降至 2 步以换延迟。适配器先在讲述器语料的朗读、对话、表现力与教师语音上训练，再在约 6,000 人的 Emilia 数据上做声音扰动续训，使映射不依赖少数音色。

### 讲述器如何对齐长回复：阅读光标、双头输出与两阶段训练

讲述器为编码器加解码器结构，维度为 1,024，16 个注意力头，含 4 层文本编码器与 12 层自回归解码器，约 350M 可训练参数，另有取自 4B 语音大模型的冻结 2,560 维词嵌入表。思考器只给文本流，从不暴露隐状态，因此思考器可替换而无需重训讲述器。每个文本词元附语言嵌入，区分中文、英文与日文。声音事件以 12 维向量挂在词级，含 9 种点事件、2 种跨度事件与 1 位已标注标志，占据时间的点事件由占位符承载。

阅读光标保证长回复单调推进。解码每步只看上下文与截至 \(c_t\) 加 3 的文本词元，其中 \(c_t\) 为当前阅读位置。小头预测每次前进 0 至 3 个词元并累积期望，讲述器可在收到数个词后即启动，也可在某词上停留以实现事件或拉长音节，无需单独时长模型。推理时若光标停滞 20 帧约 3 s，守卫强制前移。当光标到达回复尾词元且停止头触发，或再过 2 帧，生成结束。这种设计让 45 s 至 150 s 的长回复错误不随位置堆积。

输出头在白化空间中预测，以防过平滑。回归头直接预测全部 5,120 维。流匹配头以 4 层自适应层归一化多层感知机实现，宽度为 768，条件为解码器状态，只生成前 1,024 个白化维度并替换回归结果，采样用 8 步欧拉法。纯回归帧的均值常偏离数据流形，听感发闷，流头恢复帧级细节。附录比较显示回归单头已至少与双头相当，因此主阶梯用回归即可复现趋势。

训练分两阶段。第一阶段从零开始，在 334,356 条上预训练内容，含 299,000 条源语音约 670 h 去重音频，其中 39% 为教师语音，加 35,000 条同说话人拼接，计条目为 1,148 h，优化器为 AdamW，学习率为 \(3\times 10^{-4}\)，共 40,000 步，再在 147,945 条教师重型子集上以 \(5\times 10^{-5}\) 微调 5,000 步。第二阶段加事件与整句条件，新层零初始化并以 30% 概率丢条件，在 290,000 至 490,000 条上做 8 轮 6,000 至 15,000 步续训。部署时 32B 思考器与讲述器解码器共占一块 GPU，讲述器每帧一次图重放并预分配缓存，收到 6 个文本词元即启动。

### 可写性阶梯：在相同预算下谁更接近自身重建参考

#### 对照协议与公平性

阶梯比较固定除目标外的一切。文本编码器、12 层解码器、阅读光标、334,000 条训练条目、优化器与 40,000 步完全相同，批量按音频小时对齐为 25,600 h，只匹配数据、步数与音频暴露量而不匹配浮点运算量。编解码器讲述器参数多约 25%，序列长约 1.9 倍，实际获得更多计算。连续目标用逐帧回归头，\(u\) 另带默认流匹配头，离散目标用分类头。目标含听者投影 \(u\)、投影前编码器输出 \(E\)、语义 S3 词元、外接编码器与受控微调对，\(E\) 与 \(u\) 经同一 2 步解码器渲染。

参考均为教师语音重编码再渲染，给出各表示渲染本身的质量，差距按语言先相减再在中文与英文上平均。日文因 Qwen2-Audio 参考达 15.4% 而另行讨论，不计入主平均。Whisper 微调两臂共享 2,400 h 转写语音、权重起点与 40,000 步，仅阅读器不同。编解码器用自有解码器并附说话人嵌入。先看参考列是否接近，再看差距列是否分层，这是判断可写性而非重建质量的关键。

#### 阶梯与排除解释

下表为 150 条长回复的主阶梯，报告重建参考、讲述器中文英文平均误差，以及差距均值与两种子范围。为聚焦分组，本精简表仅摘选部分行列，其余目标的数值见原文完整 Table 2（本精简表未列出）。阅读时先对比参考列是否在 0.4 个百分点以内，再对比差距列是否分为两组，不要被绝对误差的单列高低误导。

| Target | Ref. | Talker | Gap |
| --- | --- | --- | --- |
| E (encoder, before projector) | 0.99 | 1.76 | +0.77 [0.73, 0.80] |
| 𝐮 (after projector), regression | 0.99 | 1.43 | +0.44 [0.30, 0.59] |
| Qwen2-Audio encoder | 1.32 | 1.70 | +0.38 [0.38, 0.39] |
| S3 tokens, 4 per frame (6.25 Hz) | 0.87 | 2.79 | +1.92 [1.85, 1.99] |
| Whisper-large-v3 encoder | 0.84 | 3.06 | +2.22 [2.12, 2.32] |
| Codec (Qwen3-TTS 12.5 Hz) | 0.79 | 3.64 | +2.85 [2.75, 2.96] |
| (d′) Codec latent, continuous, 12.5 Hz | 0.79 | 1.75 | +0.96 [0.94, 0.98] |
| (h) Whisper + LLM fine-tuning‡ | 0.87 | 1.53 | +0.66 [0.51, 0.84] |

表中分为两组。理解空间 \(E\)、\(u\) 与 Qwen2-Audio 高出参考 0.38 至 0.77 个百分点，其中 \(u\) 回归单头为 0.44，\(E\) 为 0.77。语义词元成组后为 1.92，原生 Whisper 为 2.22，编解码器为 2.85，而三者参考反而更优，分别为 0.87、0.84 与 0.79，对照 \(u\) 的 0.99。两组在种子间无交叠，最差理解空间单次为 0.95，最好词元单次为 1.85。编解码器连续隐变量降至 0.96，接近第一组，但独立识别器下仍落后于编码器空间。原文完整 Table 2（本精简表未列出）中的 Kimi-Audio 与微调对延续同一分组。

多个直观解释不能说明差距。帧率不是主因，S3 在 25 Hz 直接坍缩为重复，差距达 6.32，成组至 6.25 Hz 后仍剩 1.92，数值见原文完整 Table 2（本精简表未列出）。预算内收敛也不是主因，\(u\) 在 10,000 至 40,000 步的每个检查点均低 35% 至 40%，3 倍预算至 120,000 步后 \(u\) 为 0.63，S3 为 2.36，编解码器在约 32,000 步发散。输出头与投影层也不是主因，回归单头为 0.44 不差于流匹配，投影前 \(E\) 与投影后相当。离散性占约三分之二，温度从 0.9 降至 0.7 无帮助，但回归隐变量的 UTMOS 为 2.51，低于采样词元的 2.87，存在自然度代价。

### 连续性、帧率与识别器的交叉验证：例外、代价与听感

#### 独立识别器与短句检验

换用无关识别器后分组依然成立，组内排序不再成立。中文用 Paraformer-large、英文与日文用 Whisper-large-v3 评分并封顶单条 30%，理解空间为 0.9 至 1.3，词元为 2.8 至 5.4。短读句上词元劣势跨域稳健，编解码器与 S3 仍多约 1.5 至 2 倍误差，但 Whisper 与编码器的分离消失，仅差 0.3 至 1.4 个百分点。短句参考带口音而讲述器用干净提示音，绝对误差比差距更有信息量。受控微调两臂在独立识别器下仍为 0.93 与 1.43，差距缩小至 0.50。

#### 规模与闭环

下表检验讲述器规模是否改变结论。同一部署解码器 2 步渲染下比较 350M 自研讲述器、4B 语音模型初始化讲述器与 32B 共享思考器权重的讲述器，报告整体、中文、英文与日文误差。规模结论需与可写性阶梯分开理解，前者问小模型能否用，后者问何种目标易写，阅读时重点看整体列与日文列的差异。

| talker | All | zh | en | ja | Coll. | Dur. |
| --- | --- | --- | --- | --- | --- | --- |
| 350M (ours, deployed) | 2.61 | 1.55 | 1.94 | 4.34 | 0.0 | 0.97 |
| 4B | 2.82 | 1.21 | 1.46 | 5.79 | 0.0 | 1.13 |
| 32B | 1.59 | 0.95 | 0.97 | 2.85 | 0.2 | 1.04 |
| Teacher speech (Qwen3-Omni) | 1.87 | – | – | – | – | 1.00 |

表中 350M 整体为 2.61%，中文为 1.55%，英文为 1.94%，日文为 4.34%，略优于 4B 的 2.82%，落后 32B 的 1.59% 约 1 个百分点。教师语音本身为 1.87%，说明 350M 已接近教师内容水平。错误不随回复位置增长，四分段保持在 2.4%、3.0%、2.3% 与 2.8%，崩溃率为 0.0，时长比为 0.97。多音字上内容阶段常见读 97.6%、生僻读 90.1%，表现力训练后降至 95.7% 与 88.6%，编解码器讲述器仅 93.3% 与 80.7%，与主阶梯一致。

下表检验听者空间独有的闭环：冻结 32B 模型直接读生成 \(u\)，对照读教师语音的 \(u\) 与读渲染再重编码的 \(u\)。三行均为同一检查点、无进一步训练的转写误差，日文按假名评分，任何条件下单条均未超 30%。若直接读与听真录音相当，而往返音频后变差，则说明讲述器写在理解区内，损失在解码器。

| Input to the LLM | All | zh | en | ja |
| --- | --- | --- | --- | --- |
| Teacher speech → 𝐮 (real) | 2.42 | 1.04 | 0.66 | 5.55 |
| Generated 𝐮, read directly (gen) | 2.18 | 1.04 | 1.60 | 3.90 |
| Generated 𝐮 → audio → 𝐮 (re-enc) | 2.84 | 1.58 | 1.38 | 5.56 |

表中冻结模型直读生成 \(u\) 为 2.18%，与听真录音的 2.42% 相当，好于渲染重编码的 2.84%。非语言事件上本系统为 0.75 与 0.85，低于标签级联的 0.80 与 0.86。情绪条件未被学到，目标命中仅 76% 与 18% 等，对照无条件 68% 与 22%。听测 23 人评 6 条中编解码器仅 1.70，\(u\) 2 步为 3.08，4 步为 3.51，自动 UTMOS 却给编解码器 2.87 高于同解码器的 2.4 至 2.5，与人耳相反。2 步部署以自然度与相似度换延迟，重音在直接读时命中 0.905，渲染后仅 0.551。

### 结论成立的前提、未验证的部署条件与复现核对清单

阶梯结论附带明确边界。讲述器仅 350M 一种规模，更大讲述器下可写性未经检验，3 倍预算仅单种子且编解码器未能跑完。指标仅中文英文内容错误率，日文参考噪声大，主张限于中文英文，并建议同时报告绝对误差。编解码器用自有解码器，连续目标用回归而离散用采样，比较的是目标加头组合。独立识别器保留组间分离但不保留组内排序，短句上 Whisper 与编码器的差异基本消失。

#### 闭环与表达的证据分工

听者空间的独特价值在于冻结大模型可直接读取生成向量。150 条长回复上，直接读取生成向量的错误率为 2.18%，读取真实语音向量为 2.42%，经音频往返再编码为 2.84%，三者均无超过 30% 的崩溃。重音实验中，直接读取时目标词命中为 0.905，教师录音为 0.994，渲染往返后降至 0.551，而外部重音判断仍为 0.91，说明讲述器已写出重音，损失主要在 2 步渲染的绝对强度，4 步可回升至 0.774。

非词事件以外部判断为主。长回复外的 200 句英文重音集上，有标记时目标词被检出为 0.91，无标记时为 0.55，直接读向量为 0.96 与 0.59，两类判断一致。非言语事件在中英文上高于编解码变体与上一代 32B 讲述器，低于针对标记微调的级联。情绪上，中性提示下由原音 95.7% 降至 2 步 74.8%，直接读向量为 90.2%，而设置整句情绪条件几乎不改变命中分布，记为阴性结果。

#### 复现冻结与部署代价

复现以冻结产物为准，附录列出 38 个文件的 SHA-256 摘要，测试集与模型分片均有校验，任何产物变更需重跑受影响数字。训练音频第一阶段为 669.5 h 305,900 条，微调子集为 364.6 h 134,900 条，作者代码、模型与在线演示当前可用，发布权重带非商业研究许可。单卡 H100 上 32B 思考器占 45.0 GB，讲述器加解码器占 25.5 GB，单流首包音频在用户轮末后 0.23 s 至 0.26 s 到达，8 路至 32 路并发中位与 90 分位亦有记录。

系统侧均为演示而非等基线比较。部分韵律判断共用定义 \(u\) 的大模型，外部判断与独立识别器、听测并列才可采信。听测仅 23 位志愿者、6 条回复且均为普通话母语者，英文列教师仅高 0.03，须谨慎解读。情绪条件未被学到，真对话上下文在基频、能量与内容上均未优于打乱上下文，仅把时长比从 1.13 拉向 1.05，属寄存器提示而非逐轮韵律规划。部署 2 步相对 4 步损失自然度、未见音色相似度与渲染重音，内容几乎不变。

选型建议是把可写性与重建并列报告。若目标是长回复内容保真，优先复用语音大模型自身的听者空间，其次考虑连续隐变量，但需接受 UTMOS 下降与音色相似度损失。若沿用原生 Whisper，应先做领域内转写训练，可将差距减半。试听时可对照同一文本在不同提示音与 2 步、4 步渲染下的自然度与重音保持，重点听中文截尾与长句起伏，再决定延迟与质量的取舍。解码器可由短提示克隆音色，部署须征得同意并明示机器身份。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：耳朵输出 6.5 Hz 乘 5,120 维听者空间流，编码器约每秒 13 帧，投影堆叠 2 帧由 1,792 维映射至 5,120 维，适配器上采样至每秒 25 个词元，声码器输出 24 kHz 波形，部署扩散 2 步，首包音频约 0.24 s
- **训练与评测数据**：第一阶段 669.5 h 305,900 条，含教师语音 264.0 h 97,900 条，微调子集 364.6 h 134,900 条，第二阶段 290,000 至 490,000 条表现力与对话数据，评测用 150 条长回复与 298 句多音字等
- **算力与训练耗时**：原文未披露训练所用硬件型号与数量，仅披露优化器与步数，部署为单张 H100 同时承载 32B 思考器与 350M 讲述器加解码器
- **核心超参数与配置**：AdamW 学习率 0.0003 预训练 40,000 步，0.00005 微调 5,000 步，讲述器维度 1,024，16 个注意力头，4 层编码器加 12 层解码器，流匹配头 4 层宽度 768，8 步欧拉采样
- **推理速度与部署开销**：单流首包 0.23 s 至 0.26 s，32B 占 45.0 GB，讲述器加解码器占 25.5 GB，8 路至 32 路并发中位 0.44 s 至 0.67 s，2 步内容与 4 步相当但自然度低约 0.43 分
- **开源产物与协议状态**：作者代码、模型权重与在线演示当前可用，代码说明覆盖安装与推理及部分微调，冻结产物提供 SHA-256 校验，发布权重带非商业研究许可
- **附录与补充材料要点**：附录给出版本冻结校验、多轮表现力训练谱系、训练数据源明细、多音字分解、自动与人工音质对比、分语言与独立识别器结果、受控微调细节、三倍预算实验、编解码器连续隐变量与文本感知词元分析

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14317v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同预算下 u 投影回归间隙 +0.44 显著小于 S3 词元 +1.92 与编解码器词元 +2.85 且双种子区间无重叠。

- 核心优势：同编解码器同解码器下连续隐变量回归将间隙从 +2.85 降至 +0.96，量化离散性约占三分之二的因果证据扎实。

- 核心优势：冻结 32B 直接读生成 u 的 CER 为 2.18% 与真实 u 的 2.42% 相当，好于渲染再编码的 2.84%，闭环可读性得证。

- 主要短板：听测仅 6 条回复 23 位普通话母语志愿者且英文区分弱，UTMOS 与人工 MOS 方向相反，自然度结论外推受限。

- 主要短板：日语因重建参考噪声大被排除且短句上 Whisper 差距缩小，情绪条件未能学会目标情绪，结论限中英文长回复内容错误。

- 主要短板：输出头替换维度与采样步数未完整披露，且未给出可下载检查点或配置文件 HTTPS URL，复现链存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
