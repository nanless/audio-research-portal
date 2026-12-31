---
title: "CoReSep: Input Composition for Unifying Speech Separation and Target Speaker Extraction with a Pretrained Speech Foundation Model"
date: 2026-12-30
draft: false
tags: [目标说话人提取, 多任务学习, 迁移学习, 语音, 语音大模型]
categories: [论文速递]
description: "CoReSep 通过复制混合表示或前置注册表示，在不改 WavLM-Large 结构的前提下统一语音分离与目标说话人提取，并以较低 dWER 和混响集改善展示归属优势；其代价是重建后端限制说话人相似度、计算随流数增长，且人数误估与缺少人工听测和时延数据限制外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.43705"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "CoReSep：用输入组成让预训练语音基础模型统一分离与目标提取"
paper_digest_original_title: "CoReSep: Input Composition for Unifying Speech Separation and Target Speaker Extraction with a Pretrained Speech Foundation Model"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.43705v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.43705v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.43705v1.pdf"
paper_digest_version_manifest_sha256: "ec3b08074e9b5cfb5cc093b8e70aa8d7eecfc382fa74cecd3927e142ce2461a9"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"}]
paper_digest_primary_method: "多任务学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CoReSep 通过复制混合表示或前置注册表示，在不改 WavLM-Large 结构的前提下统一语音分离与目标说话人提取，并以较低 dWER 和混响集改善展示归属优势；其代价是重建后端限制说话人相似度、计算随流数增长，且人数误估与缺少人工听测和时延数据限制外推。"
paper_digest_reader_sections: [{"heading":"重叠语音的归属错误为何需要上下文与统一条件","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"复制混合与前置注册如何共享一个单流编码器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒混合语音如何穿过分离与重建两个分支","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结目标表示、置换匹配与两阶段参数边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"dWER 的改善条件、神经感知代理与混响泛化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示的联合建模、跨流协调与计数误估代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"重建上限、多流开销与可复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Jun Gao"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Xiaobin Rong"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Dahan Wang"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Yushi Wang"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Wentao Hua"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Yifei Yang"},{"affiliations":["Qwen Business Unit of Alibaba, Hangzhou, China"],"name":"Chengwei Liu"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China"],"name":"Jing Lu"}]
paper_digest_abstract_sha256: "2f8ef146528aa752cc80f89a1801677b11e87cd4d6cb9850cafe69e07e0c41c7"
paper_digest_sidecars: {"citation.bib":{"sha256":"57fe49e7a9bc4bcca5c322b04caac35f6d42a9e86fe2cc12e2da7775a852ed7c","url":"/audio-research-portal/client/papers/2026-12-30/2612-43705/citation.bib"},"citation.json":{"sha256":"84015e268ec4138d27aa96ee0791e41a6a962a8b50d14447aa4d3e75d42d1042","url":"/audio-research-portal/client/papers/2026-12-30/2612-43705/citation.json"},"citation.ris":{"sha256":"86347e9875291e7d0292c6e5527fc46707be0796156e0604615b2eed1935412d","url":"/audio-research-portal/client/papers/2026-12-30/2612-43705/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f1084f2b94cd97ba605c14c8443fb29d16f4f51f28b84755edf29f4f4511b010","url":"/audio-research-portal/client/papers/2026-12-30/2612-43705/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2640515cab87b045ea870704d48a91f655558a70e4fe289526f943d76391af27"
paper_digest_api_reader_plan_sha256: "66cda384b4aa02f523127bd135cf654820bea8a9a71c337fdddd00414dc2bb81"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9978018f328469d08ab37c2ddc680ddda02275e127a0a903b2b7bdc3acd412a1"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cc28ab0cf6680e56d783084505e58a83de7df4172deed958afe3ae0a7e3232d8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1eccf22011610b14906a38675113d3051c8ce0ccd0577a1872b0cbf1e08827ec"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "517ce1a9c2af05af044948c43a077200b685e51ec041df21d4e3716d6eac5e58"
paper_digest_api_reader_resource_count: 8
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 CoReSep：用输入组成让预训练语音基础模型统一分离与目标提取

> 英文题目：*[CoReSep: Input Composition for Unifying Speech Separation and Target Speaker Extraction with a Pretrained Speech Foundation Model](https://arxiv.org/abs/2612.43705v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 7.2/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.0/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Jun Gao：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Xiaobin Rong：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Dahan Wang：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Yushi Wang：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Wentao Hua：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Yifei Yang：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China
- Chengwei Liu：Qwen Business Unit of Alibaba, Hangzhou, China
- Jing Lu：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 单声道重叠语音中，语音分离（speech separation, SS）需恢复全部活动说话人，目标说话人提取（target speaker extraction, TSE）只恢复注册语音指定的说话人。作者指出现有统一系统有两条限制：一类在声学驱动的分离骨干上增加说话人选择机制，源归属仍主要依赖声学证据；另一类采用单流语言模型逐次生成说话人，既缺少显式跨流协调，也需为多人混合重复推理。CoReSep 因而以“让预训练语音基础模型（speech foundation model, SFM）直接完成分离，并让任务结构完全由输入指定”为切入点。

**核心思路与方法架构：** CoReSep 不对预训练 WavLM-Large 的主体架构作修改。共享卷积编码器把 16 kHz 混合波形编码为逐帧表示 \(\mathbf Y\)；SS 沿时间轴复制 \(K\) 份 \(\mathbf Y\)，TSE 在 \(\mathbf Y\) 前拼接固定 3 秒的注册语音表示 \(\mathbf E\)。单流 Transformer 一次前向同时生成多条输出流，按各副本位置切片后，TSE 丢弃注册段输出。第一阶段的监督来自另一份冻结 WavLM 对干净源给出的末层表示：SS 用置换不变训练匹配输出与目标，说话人数少于 \(K\) 时以零波形经同一模型得到的静音表示补齐；TSE 直接对单流求均方误差。第二阶段冻结分离器，让条件流匹配（conditional flow matching, CFM）以分离表示和混合梅尔谱为条件恢复目标梅尔谱，再由预训练梅尔声码器合成波形。

**关键实验与核心代价：** 在 Libri2Mix 的 Mix-Clean/Mix-Both 上，TSE 的差分词错率 dWER↓（系统输出与干净参考分别经自动语音识别转写后的词错率）为 CoReSep 1.22%/3.93%、MeanFlow-TSE 1.78%/5.47%；SS 为 CoReSep 0.85%/3.65%、TF-GridNet 1.10%/4.99%。在更接近真实条件的 EchoSet SS 上，CoReSep 的 dWER↓为 5.74%，TF-GridNet 为 7.73%。代价是 Libri2Mix Mix-Clean 的说话人相似度 SpkSim↑在 CoReSep 的 TSE/SS 中均为 0.86，而 MeanFlow-TSE 为 0.94、TF-GridNet 为 0.93；完整模型总参数为 677.43 M，表 7 报告 8 步 CFM 下 K=2/K=4 的 SS 计算成本约为 285.5/578.2 GMACs/s，未见实测时延或实时因子。质量评价采用 DNSMOS、UTMOS 等神经预测 MOS 代理，未报告人工听测 MOS。

**适用边界与深读导览：** 结果覆盖 2 至 4 位说话人、输出流上限 \(K=4\) 的 16 kHz 英语 LibriSpeech/LibriMix 及 EchoSet 混合；单人输入未训练和评测，EchoSet 只做 SS。未知说话人数时直接以 \(K=4\) 解码，再按每条流与静音目标的距离取阈值，计数误差主要来自高估；作者也用 Oracle 重建分析区分重建后端上限与含噪条件下分离表示不足。深读应同时核对 dWER 的作用边界：它会受重建伪影影响，也可能漏掉不改变转写的说话人交换。论文称代码和音频样例已在线，但本输入不含听感材料，只能核对客观结果。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/Toujours777/CoReSep> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/CohereLabs/cohere-transcribe-03-2026> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/OpenSound/SoloSpeech-models> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/rikishimizu/MeanFlow-TSE> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/Beilong-Tang/lauraTSE> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/alibaba/unified-audio/tree/main/QuarkAudio-UniSE> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/Kevin-naticl/LLaSE-G1> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2306.00814> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 重叠语音的归属错误为何需要上下文与统一条件

单声道重叠语音分离（SS）要在不知道说话人身份时恢复所有活跃源，目标说话人提取（TSE）则在给定一段注册语音 \(e\) 时只恢复对应说话人。二者都在拆开同一混合信号 \(y\)，区别在于前者要求同时给出多路输出，后者要求把唯一一路输出绑定到身份；现实场景中，活跃说话人数可能未知，注册语音也可能缺席，因此用同一模型兼容两类任务更便于部署。

传统方法多在波形或时频域由声学骨干完成分离，并以 SI-SDR（尺度无关信号失真比）等信号级目标训练；当竞争说话人音色接近、注册语音不可靠或噪声很重时，声学证据本身不足，容易发生干扰泄漏、目标漏出或同一输出内说话人互换。把 HuBERT、WavLM 等自监督语音表示引入下游模块，或把分离写成离散语音词元上的语言模型生成，能补充语义与上下文；前一类方案通常只把基础模型当特征抽取器，后一类常按说话人递归生成，前一次错误会传给下一次，多路输出需要分多次解码。

CoReSep 的出发点是保留预训练语音基础模型的单流编码器结构，通过改变输入序列的组成方式适配任务。做 SS 时把混合表示复制 \(K\) 份，让它们在一次 Transformer 前向中共同解码，多出的流以全零波形对应的静音表示为目标；做 TSE 时在混合表示前拼接注册表示，输出唯一流。由于分离得到的末层表示偏重语音内容，系统再用条件流匹配模块从分离表示与混合 Mel 频谱中恢复声学细节，并由 Mel 声码器合成各说话人波形。

### 复制混合与前置注册如何共享一个单流编码器

整体框架分为分离器与重建模块两部分。分离器沿用 WavLM-Large 的卷积神经网络（CNN）编码器与 Transformer 编码器，任务差异由输入组成体现；重建模块由条件流匹配模块和 Mel 声码器组成。混合语音与可选的注册语音先共用同一个卷积编码器变成连续帧表示，再按任务组成一条序列；Transformer 输出后按输入段切片得到各流表示。下面的整体框架图给出从双输入到多波形的路径。

![原论文 Figure 1：Overall framework of CoReSep. Rep. denotes representation.](/audio-research-portal/images/papers/2612.43705/figure-1-c88d68a5a0330787.png)

*论文图 1：CoReSep 总框架：CNN 编码器把混合与注册语音变成帧序列，输入组成后由 Transformer 分离，条件流匹配与 Mel 声码器重建波形（原论文 Figure 1）。*

蓝色混合语音与橙色注册语音进入同一个 CNN 编码器，输入组成区域显示 TSE 把注册表示 \(E\) 放在混合表示 \(Y\) 前，SS 则把 \(Y\) 复制成多份并沿时间轴排开；Transformer 一次处理整条序列。读出阶段，TSE 只取混合位置对应的 \(\hat Z_1\)，SS 依次取出 \(\hat Z_1,\ldots,\hat Z_K\)，注册位置输出被丢弃。右侧条件流匹配还接收从原始混合语音旁路送入的混合 Mel 条件，生成各路 Mel 后再由声码器还原波形。

设共享卷积编码器输出的混合表示为 \(Y\in\mathbb{R}^{T\times D}\)，注册表示为 \(E\in\mathbb{R}^{T_e\times D}\)，其中 \(D\) 是 Transformer 隐藏维度，\(T\) 与 \(T_e\) 是帧数。输入组成为：SS 把 \(K\) 份 \(Y\) 沿时间轴拼接成 \(X_{\mathrm{SS}}\in\mathbb{R}^{KT\times D}\)；TSE 把注册表示放在混合表示前，形成 \([E;Y]\in\mathbb{R}^{(T_e+T)\times D}\)。因为编码器输出与输入逐帧对齐，Transformer 按各区段位置切片即可得到 \(\hat Z_k\in\mathbb{R}^{T\times D}\)。注册语音以逐帧序列形式输入，Transformer 因而能逐帧注意它；固定说话人向量方案对应池化表征，与此处的逐帧路径相区别。

多份混合副本的内容相同，靠其在整条序列中的相对位置以及 Transformer 的卷积相对位置嵌入和门控相对位置偏置来区分；位置负责区分副本，具体说话人对应关系由置换不变训练学习。这样，SS 的各流在同一次前向里互相可见、共同分配说话人，读出方式为按位置切片；TSE 则让混合段直接注意先前的注册段。预训练 WavLM-Large 按原架构整体微调，因此其上下文先验直接参与分离。

### 一秒混合语音如何穿过分离与重建两个分支

#### 从 16 kHz 波形到 K 份连续帧表示

取一段恰好 1 秒、采样率 16 kHz 的单声道混合波形，记作 \(y\in\mathbb{R}^{16,000}\)。WavLM-Large 卷积编码器把它变成帧级连续表示 \(Y\)。原文披露 Transformer 隐藏维度为 1,024，第 24 层表示与 Mel 频谱同为 50 Hz，因此在对齐示例中取 \(T=50\)，得到 \(Y\in\mathbb{R}^{50\times1,024}\)；这里采用连续帧表示，与离散码本或量化索引路径相区别。卷积边界填充的精确规则原文只给出整体配置，所以 50 帧是按原文 50 Hz 与整 1 秒对齐所得。TSE 还要取固定 3 秒注册语音 \(e\in\mathbb{R}^{48,000}\)，按同一 50 Hz 得到 \(T_e=150\)，即 \(E\in\mathbb{R}^{150\times1,024}\)。

SS 分支若实例化 \(K\) 路输出，就把 \(Y\) 拼成 \(X_{\mathrm{SS}}\in\mathbb{R}^{50K\times1,024}\)。例如 \(K=2\) 时为 \(100\times1,024\)，\(K=4\) 时为 \(200\times1,024\)。Transformer 输出与输入帧数相同，读出时按连续位置切回 \(K\) 个 \(\hat Z_k\in\mathbb{R}^{50\times1,024}\)。TSE 分支把 150 帧注册表示放在 50 帧混合表示之前，组成 \(200\times1,024\) 的序列；同一 Transformer 输出的后 50 帧切为 \(\hat Z_1\)，前 150 帧注册输出丢弃。两条分支共享全部模型参数，输出还保持 50 Hz，与混合时间对齐。

#### 从 50 Hz 表示到 100 维 Mel 与波形

分离器输出 \(\hat Z_k\) 先进入重建路径。每一路 \(50\times1,024\) 表示先经线性投影降到 512 维，再与混合 Mel 条件一起进入 16 层扩散 Transformer（DiT）结构的条件流匹配骨干；骨干有 16 个注意力头、隐藏维度 1,024、前馈维度 2,048。混合 Mel 由原始混合波形以 1,280 点窗与 FFT（快速傅里叶变换）、320 点帧移计算，共 100 个频带，帧率恰为 \(16,000/320=50\) Hz，因此这 1 秒样本的条件形状为 \(50\times100\)。原文对 Mel 条件编码支路的内部维度与融合位置保留在整体描述层面；这里按已披露的条件形状叙述。

条件流匹配按每路输出生成目标源对应的 \(50\times100\) Mel 频谱，再交给 12 层 Vocos 声码器还原该路目标长度 16,000 个采样点的波形；若有 \(K\) 路就重复 \(K\) 次并保持同一套共享参数。分离表示承担音素内容与流归属，混合 Mel 补足音色、混响和噪声背景中的声学线索；这是一条先定内容与分配、再补回细节的串接路径。训练时多出来的静音流被排除在条件流匹配训练之外，因此它的近静音表示在推理时需按静音条件处理，避免当作普通语音条件。

### 冻结目标表示、置换匹配与两阶段参数边界

#### 分离器学习什么，梯度往哪里走

分离器输出的是表示，监督因此在表示空间展开。每个干净源 \(s_i\) 先送入一份冻结且与分离器同初始检查点的 WavLM-Large，取其最终层表示 \(Z_i\in\mathbb{R}^{T\times1,024}\) 作为目标；静音流的目标 \(Z_{\varnothing}\) 由全零波形经过同一冻结模型得到。SS 把目标补齐到 \(K\) 个，并在所有置换 \(\pi\) 中最小化 \(\frac{1}{KTD}\sum_{k=1}^{K}\|\hat Z_k-Z_{\pi(k)}\|_F^2\)；这就是话语级置换不变训练（PIT）。

TSE 只有一条与注册说话人绑定的流，损失退化为该流与其目标的均方误差，这里直接按对应关系计算。目标和输出在时间与特征两个轴联合做层归一化，声码器输入也采用同样归一化。SS 中 \(N<K\) 时，多出的流由零波形目标监督为静音；若说话人数未知，模型以 \(K=4\) 运行后从输出流估计人数。梯度只更新分离器的卷积编码器与 Transformer；提供目标的冻结 WavLM-Large 保持固定，且只用于训练阶段。

#### 重建训练与反向采样采取不同方向

第一阶段从官方 WavLM-Large 初始化并全量微调分离器，训练 200,000 步，优化器为 AdamW，峰值学习率 \(5\times10^{-5}\)，前 10% 步数线性预热后余弦退火到 \(1\times10^{-6}\)；两说话人配置批大小 8，多说话人配置批大小 3，均按每块 GPU（并行训练硬件）计，且每批等概率分给 SS 或 TSE。全部训练使用 4 块 NVIDIA RTX 5880 Ada GPU。第二阶段冻结分离器，只训练条件流匹配模块 100,000 步，峰值学习率 \(2\times10^{-4}\)、批大小 16；流到源的匹配沿用冻结分离器输出上的 PIT 结果并保持固定，重建损失因此直接按固定对应计算，静音流也被排除。

条件流匹配训练以干净目标 Mel 的掩码填补方案、用均方误差回归掩码区域内的目标速度，目标源掩码比例在 \([0.7,1.0]\)、混合掩码比例在 \([0.5,1.0]\) 均匀取值；它学习的是给定条件从被遮数据预测速度的方向。到了推理阶段则从完整生成过程出发，用欧拉求解器走 8 步得到完整 Mel，并采用强度 0.5 的无分类器引导，每一步引导折合两次骨干前向；这是与训练速度回归相对的生成或反向采样方向，应与训练时的掩码注入区分。原文对采样温度、噪声调度细式或更细的掩码填充公式仅给出上述配置。

Mel 声码器与用于消融的第 24 层 WavLM 声码器都是另行训练的 12 层 Vocos，各 200,000 步，峰值学习率 \(2\times10^{-4}\)；前者批大小为 60 个 1 秒片段，训练数据取自 LibriSpeech 训练子集。它们与分离器和条件流匹配分开训练。重建阶段沿用前一阶段固定的源-流对应关系，输出流的说话人次序由置换匹配确定。

#### 推理路径与随流数增长的开销

推理时，SS 一次 Transformer 前向同时处理 \(K\) 份混合表示，TSE 一次处理 3 秒注册段加混合段；随后每一流独立跑 8 步、每步两前向的条件流匹配，再由 Mel 声码器合成一次。整套推理模型共有 677.43M 参数，其中分离器 315.44M、条件流匹配 248.26M、Mel 声码器 113.73M，训练时的冻结目标 WavLM 单列为训练组件。基础分离器每秒音频为 18.08 GMACs/s（以 MACs 计算量单位计，每秒 1000000000 倍）；序列长度随 \(K\) 增大使该成本约为单次混合前向的 2.1 倍（\(K=2\)）或 4.6 倍（\(K=4\)）。

按原文 8 步与双前向引导计算，\(K=2\) 的 SS 重建约 248 GMACs/s，加上分离约 38 GMACs/s 后总计约 286 GMACs/s；\(K=4\) 的总量约 578.2 GMACs/s。TSE 只重建一流，约 124 GMACs/s 的重建之外还要让分离器多处理 3 秒注册段，因此这里的推理成本主要落在重建而非分离。整个执行按完整组合序列一次前向；原文披露的运行指标限于上述计算量，RTF（实时因子）、前瞻窗口、TTFA（首个音频块时延）与显存占用的数据需另行查看。

### dWER 的改善条件、神经感知代理与混响泛化

#### 评测协议、公平性前提与指标边界

评测使用 Libri2Mix、Libri3Mix 的 Mix-Clean 与 Mix-Both 最短源截断测试集，以及按官方脚本扩展到 4 源的 Libri4Mix，每种条件各有 3,000 条混合；另用混响、随机重叠比例更接近真实条件的 EchoSet。所有音频为 16 kHz。训练混合由约 1,000 小时的 LibriSpeech 训练子集在线合成，干扰源相对目标说话人的信干比（SIR）从 \([-5,5]\) dB 均匀抽取，并以 0.5 概率加入信噪比（SNR）从 \([-5,10]\) dB 抽取的 WHAM! 噪声；源之间说话人不同，注册语音是同一目标说话人的另一句话，固定 3 秒。LibriSpeech 训练与测试说话人、WHAM! 训练与测试噪声均不相交。

对比时，USEF-TFGridNet、SepFormer 与 TF-GridNet 用同一数据流程重训；其余系统用官方发布的检查点。多数官方检查点训练语料含 LibriSpeech 或 LibriMix，因此 LibriMix 测试多属域内，有些训练数据明显多于 1,000 小时，MossFormer2 的训练数据公开信息有限；LauraTSE 只接受干净输入，故其结果为 Mix-Clean；UniSE 与 LLaSE-G1 用逐次提取说话人的递归推理，原文只给出 Libri2Mix 结果。TSE 让混合中的每个说话人轮流当目标，因而 \(N\) 说话人测试集产生 \(3,000N\) 次试验，所有系统按固定随机种子取得同一注册语音，裁切长度匹配各自训练设置，CoReSep 为 3 秒。SS 则用置换不变匹配对齐输出与参考：直接估计波形的系统用 SI-SDR，CoReSep 这类先解码再合成的系统在各自训练目标表示空间中匹配。

指标方向为 DNSMOS（非侵入式神经语音质量评分）、UTMOS（神经预测语音自然度评分）、SpkSim（与干净参考的说话人相似度）、LPS（编辑距离音素相似度）、SBS（SpeechBERTScore）越高越好，dWER（差分词错误率）越低越好。DNSMOS 与 UTMOS 都是神经代理预测分数，全文的听测部分采用自动指标；人工 MOS（平均意见分）、CMOS（比较平均意见分）或 ABX（成对盲辨）听测、听众数与置信区间属于本文报告范围之外的项目。SpkSim 的具体计算使用基于 WavLM-Large 的 ECAPA-TDNN；SBS 比较参考感知的语音语义表示。dWER 是系统输出抄本与干净参考抄本之间的 WER（词错误率），两条抄本都由 cohere-transcribe-03-2026 得到，用来避开最短截断与原始 LibriSpeech 文本不匹配的问题。

#### Libri2Mix 与多说话人数结果

dWER 虽作为归属错误的主指标，却也会受重建伪影影响，并可能漏掉不改变抄本的说话人身份错误，因此要与 LPS、SBS、SpkSim 合看。完整重建后端下，Libri2Mix 上 CoReSep 在 Mix-Clean/Mix-Both 的 dWER 为 SS 0.85%/3.65%、TSE 1.22%/3.93%。相对最强 TSE 专项基线 MeanFlow-TSE 的 1.78%/5.47%，降幅为 28%–31%；相对 SS 专项 TF-GridNet 的 1.10%/4.99%，降幅为 23%–27%。这一优势在 SpkSim 上呈现不同图景：Mix-Clean 下 CoReSep 的 SpkSim 为 0.86，低于 MeanFlow-TSE 的 0.94 与 TF-GridNet 的 0.93，后文重建上限分析解释了这一约束。

神经感知分数与归属正确性也会错位：在 Mix-Clean 上，UniSE 的 UTMOS 为 TSE 4.14、SS 4.13，对应的 dWER 却为 16.46% 与 15.48%。说话人数增至 3 或 4 时，单个多说话人配置的 CoReSep 与分别按人数重训的基线比较；这些 SS 主结果均假定人数已知并令 \(K=N\)。Mix-Both 上，Libri3Mix 的 CoReSep TSE/SS dWER 为 11.83%/10.76%，对应 USEF-TFGridNet 24.28%、TF-GridNet 17.65%；Libri4Mix 为 24.68%/29.28%，对应 40.53%、43.19%。所有模型都随人数增多而变差，CoReSep 也如此，只是误差低于同组基线。

#### EchoSet 混响对比

混响条件更能检验声学线索退化时的表现。EchoSet 上 TF-GridNet 与 CoReSep 都用 OpenSLR 26/28 的房间脉冲响应重训，训练时以 0.5 概率让各源经过同一房间内不同路径，参考为同样增益的干声；两者均在 SS 模式评测。下表列出这一同协议比较。

| Method | DNSMOS↑ | UTMOS↑ | SpkSim↑ | LPS↑ | SBS↑ | dWER(%)↓ |
| --- | --- | --- | --- | --- | --- | --- |
| TF-GridNet | 3.30 | 1.81 | 0.75 | 0.86 | 0.73 | 7.73 |
| CoReSep | 3.76 | 3.90 | 0.81 | 0.93 | 0.89 | 5.74 |

在这张仅含两种方法的 SS 对比表中，CoReSep 的 DNSMOS 3.76、UTMOS 3.90、SpkSim 0.81、LPS 0.93、SBS 0.89 均高于 TF-GridNet 的 3.30、1.81、0.75、0.86、0.73，dWER 由 7.73% 降至 5.74%，原文按相对变化称约下降 26%。尤其 SpkSim 由 LibriMix 上落后转为 0.81 对 0.75，说明混响条件需要单独判断；该表只含两个系统，结论范围限于这两种方法的混响对比。

### 消融揭示的联合建模、跨流协调与计数误估代价

#### 联合训练的代价与单任务对照

为隔离分离器本身，以下消融都采用第 24 层 WavLM 表示经专用声码器直接解码的路径；该路径绕过条件流匹配，专用声码器只接收第 24 层 WavLM 表示。下表先比较联合训练的分离器与只在 TSE 或只在 SS 上训练的版本，并加入同结构随机初始化、从头训练的版本；单任务版本采用同一配方、同一步数与混合分布，从头版本把峰值学习率提高到 \(5\times10^{-4}\) 并把训练延长到 300,000 步，其余设置相同。

| Model | Mode | LPS | Mix-Clean SBS | dWER (%) | LPS | Mix-Both SBS | dWER (%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Separator-TSEonly | TSE | 0.96 | 0.91 | 1.36 | 0.94 | 0.88 | 4.06 |
| Separator-SSonly | SS | 0.96 | 0.91 | 1.45 | 0.94 | 0.87 | 4.79 |
|  | TSE | 0.96 | 0.91 | 1.51 | 0.94 | 0.88 | 3.92 |
| Separator |  |  |  |  |  |  |  |
|  | SS | 0.96 | 0.91 | 1.29 | 0.95 | 0.87 | 3.58 |
|  | TSE | 0.92 | 0.87 | 5.99 | 0.83 | 0.80 | 16.73 |
| Separator-FS |  |  |  |  |  |  |  |
|  | SS | 0.93 | 0.87 | 4.93 | 0.83 | 0.80 | 16.23 |

原表把合并的模型名单独排在中间行，联合版与从头版的 TSE 行位于各自标签行之前，按模式列配对阅读；空白单元格是纵向合并的排版结果，对应同一模型标签。联合版的 LPS、SBS 与单任务版本相当；dWER 在 TSE Mix-Clean 为 1.51%，高于只在 TSE 训练版本的 1.36%，其余三格更低：SS Mix-Clean 1.29% 对 1.45%，TSE Mix-Both 3.92% 对 4.06%，SS Mix-Both 3.58% 对 4.79%，所以原文称四个设置中三个更低，优势集中在三个设置。

从头训练的版本 dWER 升至 TSE 5.99%/16.73%、SS 4.93%/16.23%，约为预训练初始化的 4 倍；Mix-Both 下 LPS 从 0.94–0.95 降到 0.83。原文据此说明预训练先验在声学证据受损时更有价值，并进一步提出：对 SS 与 TSE，预训练贡献还包括较低与中间层保留的声学、说话人线索，高层音系与上下文信息维持每条输出流的语言连贯。这一层级贡献解释属于作者假设，消融本身比较随机初始化与预训练初始化两类条件。

#### 输入组成与共享表示的瓶颈

接着在只经第 24 层声码器解码、比较 Mix-Both dWER 的条件下，考察输入组成、零填充组成、块对角注意力隔离组成，以及接在单流 WavLM 后的轻量 LSTM 输出头和大 BSRNN 输出头。3 种输入组成变体都在 2 至 4 说话人混合上训练一次；输出头基线因为每个头数固定，要按说话人数分别训练。原表架构分组列有跨行合并，空白表示沿用相邻组名；输出头基线的 TSE 格记为破折号，表示该设置未报告 TSE 结果。下表列出原文显示的全部结果。

| Architecture | Multi-Stream Implementation | Libri2Mix TSE | SS | TSE | Libri3Mix SS | Libri4Mix TSE | SS |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | Input Composition | 5.55 | 3.56 | 11.63 | 10.52 | 23.53 | 28.27 |
| WavLM | Zero-Padded Composition | 5.68 | 6.21 | 16.49 | 18.93 | 35.93 | 42.95 |
|  | Stream-Isolated Composition | 4.39 | 4.38 | 11.69 | 13.81 | 24.94 | 51.78 |
|  | Lightweight LSTM Heads | − | 5.87 | − | 21.47 | − | 39.81 |
| WavLM+Heads |  |  |  |  |  |  |  |
|  | Large BSRNN Heads | − | 4.83 | − | 18.57 | − | 36.99 |

对 SS，输入组成在三套人数上都最低：Libri2Mix、Libri3Mix、Libri4Mix 为 3.56%、10.52%、28.27%，零填充为 6.21%、18.93%、42.95%，隔离组成为 4.38%、13.81%、51.78%，大型 BSRNN 头为 4.83%、18.57%、36.99%。零填充保留跨段注意但只有第一段有混合副本，后段要跨越来越长距离取信息；隔离组成保留每流副本却去掉跨流注意，在 2、3 说话人时仍优于零填充，却比完整输入组成分别高 0.82 与 3.29 个百分点，而 4 说话人时升至 51.78%，原文归因于两份内部副本只靠边界位置区分而输出相同、缺少跨流协调。大型 BSRNN 头以 3、6、10 个残差块匹配 \(K=2,3,4\) 时约 4 秒输入上的计算，计算量与输入组成相差不超过 3%。

TSE 的输入本身在 3 种组成变体中相同，差别只来自联合训练，因此结果呈现差异：Libri2Mix 上隔离组成 4.39% 好于完整组成 5.55%，Libri3Mix 上 11.69% 对 11.63% 基本持平，Libri4Mix 上 24.94% 差于 23.53%；零填充则为 5.68%、16.49%、35.93%，随说话人数变差最明显。大型 BSRNN 头把轻量 LSTM 头在 Libri4Mix 的 SS dWER 从 39.81% 降到 36.99%，改善有限；作者据此认为瓶颈更可能在共享单流表示，输出头容量的解释力较弱。其解释是 WavLM 预训练倾向编码混合中的主说话人，随着 \(K\) 增大，让一个共享表示同时承载全部源会越来越偏离预训练目标，这一判断尚待独立层探测证据。

#### 未知人数阈值与总体代价

主表结果假定 SS 已知人数并实例化 \(K=N\)。为去掉这个条件，训练多说话人配置的分离器在人数未知时一律以 \(K=4\) 运行，再对每路表示计算 \(s_j=\frac{1}{TD}\|\hat Z_j-Z_{\varnothing}\|_F^2\) 与计数 \(\hat N=|\{j:s_j>\tau\}|\)。只有满足 \(s_j>\tau\) 的流才计为活跃；\(s_j=\tau\) 或 \(s_j<\tau\) 的流不计入人数。层归一化后该统计量等于 \(2(1-\rho_j)\)，其中 \(\rho_j\) 是第 \(j\) 路与静音表示在全部 \(T\times D\) 项上的皮尔逊相关系数；在 \(\tau=0.1\) 时，\(\rho_j\ge0.95\) 判为静音。该规则只依赖解码流，输出人数直接由阈值判定。

阈值在 Libri2Mix 开发集上依据活跃流统计量固定，工作点取 \(\tau=0.1\)。下图给出开发集与测试集的计数准确率曲线，横轴为对数刻度的静音阈值 \(\tau\)，竖虚线标出工作点 \(\tau=0.1\)；两条曲线用于检查这个工作点附近的稳定性。

![原论文 Figure 2：Counting accuracy on the Libri2Mix development and test sets as a function of τ (K = 4),…](/audio-research-portal/images/papers/2612.43705/figure-2-5a0109bae6d8c2ad.png)

*论文图 2：Libri2Mix 开发集与测试集的说话人计数准确率随静音阈值的变化（原论文 Figure 2）。*

这是一张单面板图：蓝色实线圆点是含 3,000 条混合的测试集，橙色虚线方点是含 900 条混合的开发集；横轴从左端约 \(10^{-3}\) 到 0.3，纵轴只从 60% 起画，因此低位变化在视觉上被压缩。阈值很低时两条曲线都只在约 60% 至 62%，随 \(\tau\) 增大迅速上升；在虚线 \(\tau=0.1\) 处测试集达到表列的 98.40%，蓝线位于橙线上方，之后两条线在约 96% 以上趋稳。原文另报在 \(\tau\in[0.045,0.3]\) 时开发集准确率为 96.1%–98.2%、测试集为 97.9%–98.9%，说明工作点附近的精度范围较宽。

下表报告 \(\tau=0.1\)、每套 3,000 条混合时的计数结果与端到端 dWER。人数未知时先按阈值保留 \(\hat N\) 路并全部重建，再与 \(N\) 条参考做最优分配；少掉的参考把其全部词计为删除，多出的输出把其抄本全部词计为插入，分母仍是参考词总数。已知人数一行则用同一模型但令 \(K=N\)。

|  | Libri2Mix | Libri3Mix | Libri4Mix |
| --- | --- | --- | --- |
| Accuracy (%) | 98.40 | 96.43 | 99.47 |
| Over-estimation (%) | 1.60 | 3.50 | — |
| Under-estimation (%) | 0.00 | 0.07 | 0.53 |
| dWER (%), known N (K = N) | 3.44 | 10.76 | 29.28 |
| dWER (%), unknown N (K = 4) | 5.18 | 11.61 | 29.55 |

测试集准确率在三个说话人数上分别为 98.40%、96.43%、99.47%，均高于 96%；误估主要是高估，低估率仅 0.00%、0.07%、0.53%。4 说话人时高估项为空，Libri4Mix 一格用破折号表示。未知与已知人数的 dWER 分别为 5.18% 对 3.44%、11.61% 对 10.76%、29.55% 对 29.28%，代价是 1.74、0.85、0.27 个百分点；这种总体比较与下一表的分组百分比按混合条数加权之间缺少一一对应：dWER 的分母是参考词总数，合并时需各组词数或编辑数。

#### 计数误估如何放大或改变误差

下表把相同 3,000 条混合按计数结果拆分，比较正确、高估、低估子集在已知与未知人数下的 dWER。表中的百分比是各子集自身的词错误率，混合条数只说明子集大小；总体率按全部参考词合并计算，合并需要各分组词数，而原文披露的表格止于上述计数与百分比。

| Test set | Counting outcome | #Mixtures | Known N | Unknown N |
| --- | --- | --- | --- | --- |
| Libri2Mix | Correct | 2,952 | 3.40 | 3.95 |
|  | Over-estimated | 48 | 5.30 | 56.48 |
| Libri3Mix | Correct | 2,893 | 10.36 | 10.30 |
|  | Over-estimated | 105 | 23.45 | 54.67 |
|  | Under-estimated | 2 | 50.00 | 37.50 |
| Libri4Mix | Correct | 2,984 | 29.23 | 29.53 |
|  | Under-estimated | 16 | 41.46 | 33.99 |

正确计数子集的两种设置很接近：Libri2Mix 为 3.40% 对 3.95%，Libri3Mix 为 10.36% 对 10.30%，Libri4Mix 为 29.23% 对 29.53%；原文把约 0.3 点内的差异归为条件流匹配采样波动，Libri2Mix 余下差距还包含未知人数下组成 4 流而非 2 流的影响，需同时计入采样与流数变化。高估的 48 条与 105 条 Libri2Mix、Libri3Mix 混合把未知人数 dWER 推至 56.48% 与 54.67%，远高于已知人数的 5.30% 与 23.45%；多出的流可能抢走部分语音，或只带弱残差而被生成后端补成流畅语音，后者全部算插入。

低估很少，Libri3Mix 只有 2 条、Libri4Mix 有 16 条，但呈现一个反常方向：未知人数 dWER 分别为 37.50% 与 33.99%，低于已知人数的 50.00% 与 41.46%。原文解释，被漏掉的说话人多为中位仅 5 至 6 个词、约典型长度一半的短句，其表示接近静音目标；已知人数时该流仍被送入只见过正常语音条件的流匹配模块，模块容易退回无条件生成，产生可多于参考词数的错误，而未知人数直接把整条参考计为删除，错误不超过该参考词数。这个现象说明计数阈值错误会把误差从分离阶段转移到生成阶段，需要同时观察尾部混合与总体平均。

### 重建上限、多流开销与可复现边界

#### 谁限制说话人相似度与内容指标

SpkSim 落后需要结合重建链路分析。第 24 层 WavLM 表示即使直接解码干净参考，Oracle 理论上限（用干净参考表示计算）也只有 0.65，说明高层表示保留的音色有限；用 Mel 声码器重合成干净参考 Mel，上限为 0.93；把干净教师表示与混合一起送入条件流匹配后，Mix-Clean 上限为 0.88、Mix-Both 为 0.82。按原文分解，Mix-Clean 实际 CoReSep 的 0.86 相对完美相似度 1 的损失中，声码器 0.07、条件流匹配 0.05、分离 0.02；Mix-Both 实际上限与结果之差反映噪声下分离表示仍不完美。这些 Oracle 使用干净参考表示，只用于划定后端天花板，按离线诊断理解。

重建路径也影响内容指标的可解释性：Mix-Clean 上完整后端对 Oracle 的 dWER 为 0.48%，第 24 层声码器 Oracle 为 0.76%，前者说明部分差异来自输出质量或转写模型对解码语音的鲁棒性；Mix-Both 上两种路径用分离表示时 dWER 接近（TSE 3.93% 对 3.92%，SS 3.65% 对 3.58%），原文对差异来源保留多种可能，并指出条件流匹配也可能借助混合部分补偿不完美表示。

#### 未验证条件与复现含义

论文自述的限制是误差和计算量随说话人数上升，以及 LibriMix 的 SpkSim 受重建限制而落后最强声学基线。未知人数评测范围为 2 至 4 人，\(K=4\) 上限之外、单人输入、超过 4 人的混合以及单人训练数据均属于未验证范围；EchoSet 的对照限于 TF-GridNet；主实验采用点估计，误差条、置信区间、显著性检验与真人听测均属于未报告项目；流式、因果、RTF 与端到端时延也属于未报告结果。训练数据约 1,000 小时，与部分官方检查点的训练量不同，跨系统结论因此受数据与协议差异约束。

工程上要使用这种统一方案，需要接受 \(K\) 份序列使分离器计算近线性增长、且每流 8 步双前向生成占大头；若人数未知，少报会把短句推入生成后端、多报会在未知设置造成 50% 以上的 dWER，因此阈值需要控制高估尾部。复现材料方面，论文列出了 CoReSep 代码与音频样例页面；CoReSep 自身推理权重与可直接运行的完整配置的公开状态，需要与代码页面分开确认。

因此，CoReSep 的可靠结论是：在已披露的 2 至 4 人混合、已知或阈值选定人数、离线整段推理与约 1,000 小时训练数据条件下，输入组成把预训练语音基础模型直接变成分离器，并在 dWER 上给出明显优势；要把它外推到更广泛未知人数、更强混响、低时延部署或更高流数，仍需人数阈值尾部控制、重建音色改进和未报告的延迟与人工听感验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz；训练混合段长度从 4 至 8 s 均匀抽取，注册语音固定 3 s；对数 Mel 为 100 个频带，窗与 FFT 均 1,280 个采样点、帧移 320 个采样点即 50 Hz；WavLM 第 24 层表示同为 50 Hz。未使用离散码本。条件流匹配推理用 8 步欧拉求解器与强度 0.5 的无分类器引导；原文未给采样温度、RTF、前瞻窗口或端到端时延。
- **训练与评测数据**：训练混合由 LibriSpeech 的 train-clean-100、train-clean-360、train-other-500 约 1,000 小时语料在线合成，干扰源相对目标的信干比从 [-5,5] dB 均匀抽取，并以 0.5 概率叠加 WHAM! 噪声，信噪比从 [-5,10] dB 均匀抽取；说话人数配置为固定 2 人或 2 至 4 人等概率。注册语音为同一目标说话人的另一句、固定 3 秒。评测含 Libri2Mix、Libri3Mix、扩展 Libri4Mix 各 3,000 条 Mix-Clean 与 Mix-Both 混合及 EchoSet；EchoSet 对比另用 OpenSLR 26/28 房间脉冲响应训练混响混合。
- **算力与训练耗时**：训练使用 4 块 NVIDIA RTX 5880 Ada GPU；分离器训练 200,000 步，条件流匹配模块 100,000 步，Mel 声码器与第 24 层声码器各 200,000 步；原文未披露训练耗时、总 GPU 小时或独立推理硬件。
- **核心超参数与配置**：分离器从 WavLM-Large 全量微调，AdamW 峰值学习率 0.00005，前 10% 步线性预热后余弦退火到 0.000001；两说话人配置每 GPU 批大小 8，多说话人配置 3，训练 200,000 步。条件流匹配为 16 层、16 头、隐藏 1,024、前馈 2,048 的 DiT，分离表示先降到 512 维；训练 100,000 步、批大小 16、峰值学习率 0.0002，目标源与混合 Mel 掩码比例分别为 U[0.7,1.0] 与 U[0.5,1.0]。推理 8 步、无分类器引导强度 0.5。Mel 声码器为 12 层 Vocos，批大小 60 个 1 秒片段，峰值学习率 0.0002。未知人数阈值为 τ=0.1：某输出流的统计量仅在 &gt; 0.1 时计为活跃，= 0.1 或 &lt; 0.1 不计入；原文未披露温度。
- **推理速度与部署开销**：推理模型共 677.43M 参数：分离器 315.44M、条件流匹配 248.26M、Mel 声码器 113.73M，训练用冻结目标 WavLM 不计入。基础分离器为 18.08 GMACs/s；K=2 时分离约 38 GMACs/s、重建约 248 GMACs/s、总计约 286 GMACs/s，K=4 总计约 578.2 GMACs/s；TSE 单流重建约 124 GMACs/s，另加 3 秒注册段的分离开销。原文未给 RTF、时延、显存或吞吐。
- **开源产物与协议状态**：论文列出了 CoReSep 代码与音频样例的页面链接；但 CoReSep 自身推理权重是否公开可用尚无法确认，也无法确认其页面是否提供可直接运行的完整配置。
- **附录与补充材料要点**：所给附录含数据混合与混响流程、基线重训与推理协议、优化器与批大小、未知说话人数阈值计数、逐模块参数量与 MACs 成本，以及第 24 层声码器与条件流匹配的重建上限。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.43705v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：通过复制混合表示或前置注册表示，在不改 WavLM 架构下统一 SS 与 TSE，输入组合在 2 至 4 人 SS 消融中均取得最低 dWER。

- 核心优势：Libri2Mix 上 TSE/SS 的 dWER 为 1.22%/3.93% 与 0.85%/3.65%，并在 Libri3Mix、Libri4Mix 及 EchoSet SS 上相对强判别基线保持优势。

- 核心优势：给出每档 3,000 条混合的未知人数计数实验和 Oracle 重建分析，计数准确率达 96.43%–99.47%，并区分了重建后端与含噪分离表示的影响。

- 主要短板：SpkSim 并非最优：CoReSep 的 TSE/SS 在 Mix-Clean 均为 0.86，低于 MeanFlow-TSE 的 0.94 与 TF-GridNet 的 0.93，Mix-Both 的 0.77/0.76 也低于相应强基线。

- 主要短板：质量评价仅使用 DNSMOS、UTMOS 等神经代理指标，未报告人工 MOS、听众数量、样本量或置信区间，不能据此宣称人类感知更优。

- 主要短板：预训练与随机初始化消融同时改变学习率和训练步数，只能说明初始化整体有益，不能把收益单独归因于论文强调的音系先验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
