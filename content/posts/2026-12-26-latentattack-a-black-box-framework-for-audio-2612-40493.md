---
title: "LatentAttack: A Black-Box Framework for Audio Watermark Removal in Neural Codec Latent Spaces"
date: 2026-12-26
draft: false
tags: [音频系统攻击与防御, 信号处理, 语音, 音频安全]
categories: [论文速递]
description: "该文把音频水印移除改写为冻结神经音频编解码器潜空间中的残差回归，只借公开嵌入器构造配对而不查询检测器，在七种水印上取得较强移除效果，但依赖公开嵌入器，且对波形或时频水印主要只依靠编解码器往返。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40493"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "潜空间残差预测如何移除神经音频水印"
paper_digest_original_title: "LatentAttack: A Black-Box Framework for Audio Watermark Removal in Neural Codec Latent Spaces"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40493v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40493v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40493v1.pdf"
paper_digest_version_manifest_sha256: "bd4f8a98e906e5085f93450b2f9a007a610593b755268df457913c982dbbc7c4"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"research_focus","id":"research_focus.security","label":"音频安全"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "该文把音频水印移除改写为冻结神经音频编解码器潜空间中的残差回归，只借公开嵌入器构造配对而不查询检测器，在七种水印上取得较强移除效果，但依赖公开嵌入器，且对波形或时频水印主要只依靠编解码器往返。"
paper_digest_reader_sections: [{"heading":"神经编解码器重合成暴露潜空间水印弱点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结编解码器上的残差预测与相减框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"残差生成器的张量流与 Conformer 改造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"配对训练、相对残差损失与一次前向推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"七种水印的移除收益与语音保真代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练混合消融与过减系数敏感性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用范围、部署空白与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Waseda University, Tokyo, Japan"],"name":"Xincong Zhong"},{"affiliations":["Waseda University, Tokyo, Japan"],"name":"Shengyao Wang"},{"affiliations":["University of Houston, Houston, TX, USA"],"name":"Lingfeng Yao"},{"affiliations":["Waseda University, Tokyo, Japan"],"name":"Yihang Bao"},{"affiliations":["University of Houston, Houston, TX, USA"],"name":"Miao Pan"},{"affiliations":["Waseda University, Tokyo, Japan"],"name":"Jiang Liu"}]
paper_digest_abstract_sha256: "113ef5c908f5e2d4d33793f671c0309df75e354e2c26176a72355da3813bbcce"
paper_digest_sidecars: {"citation.bib":{"sha256":"b61de39c2a70a71a504d394e7dc72c60b4e3675cc05d7b5cb49e55f062a7f6d2","url":"/audio-research-portal/client/papers/2026-12-26/2612-40493/citation.bib"},"citation.json":{"sha256":"968616b5173788b0107072379d41030020bdd0cdf877f17fdb43887e21b1acf7","url":"/audio-research-portal/client/papers/2026-12-26/2612-40493/citation.json"},"citation.ris":{"sha256":"29d95450d2040127523c735ffdc1f7c8eda614578feab3a8b45116defd7cf9fc","url":"/audio-research-portal/client/papers/2026-12-26/2612-40493/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"07f29e0f0bca4f7de563f8464d7d92e3bed99c25c8ca511b4847738b0b3e7ebe","url":"/audio-research-portal/client/papers/2026-12-26/2612-40493/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ec867a982b1e51fc7eb3cfae6f8145d8bbb330e8fca480bfd71b987cac16292d"
paper_digest_api_reader_plan_sha256: "4c502912d2083f039ff4e9443325de18eaac84f5f0a082ceab0bedb043228c2a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c9eaf9b37dae2ccbb0087ed586977c40350c25b0b52330ca828a45dc3f5bed16"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1167ba105779e3380d55e548db637e73f64920e58436b58a911c419f26b8168c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cbdfc1257d0b09f28a8e4f45f147b9c7abe171801eb712e93ddae08aef6d3002"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0565f530f50570879fc68abb7622b301ee3775536f0cc1a80c7b1e3d0bfe6e52"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 潜空间残差预测如何移除神经音频水印

> 英文题目：*[LatentAttack: A Black-Box Framework for Audio Watermark Removal in Neural Codec Latent Spaces](https://arxiv.org/abs/2612.40493v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[音频安全](/audio-research-portal/papers/?concept=research_focus.security)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 6.3/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Xincong Zhong：Waseda University, Tokyo, Japan
- Shengyao Wang：Waseda University, Tokyo, Japan
- Lingfeng Yao：University of Houston, Houston, TX, USA
- Yihang Bao：Waseda University, Tokyo, Japan
- Miao Pan：University of Houston, Houston, TX, USA
- Jiang Liu：Waseda University, Tokyo, Japan

## 📌 核心摘要

**问题与瓶颈：** 音频水印常用于标识合成语音来源，并需抵抗压缩、重采样、滤波、混噪和神经重合成。为抵抗神经音频编解码器重合成，部分方案把水印耦合到神经编码器的语义或说话人相关潜表示中。作者由此提出反向利用：若水印能随某编解码器重建而存留，它也应体现在相应的连续潜变量中，攻击者可选一个公开编解码器，在其中回归并减去残差，而不必查询检测器。

**核心思路与方法架构：** LatentAttack 用目标水印的公开嵌入器离线生成干净与带水印训练对，冻结攻击者自选的编解码器，仅训练残差生成器。给定语音，编码器 \(E\) 与去掉码本最近邻查找、保留其余投影运算的量化器 \(\widetilde Q\) 产生 \(z=\widetilde Q(E(x))\)；训练目标为 \(r=z_{\mathrm{wm}}-z_{\mathrm{clean}}\)。生成器从带水印潜变量预测 \(\hat r\)，推理时解码 \(z_{\mathrm{wm}}-k\hat r\)，默认 \(k=1.5\)。生成器由 4 个宽度 256 的 Conformer 块组成，损失同时约束相对拟合误差、对干净潜变量输出零以及预测能量，并用验证集上的投影系数 \(\rho\) 选择检查点。

**主要结果与代价：** 在 LibriTTS test-clean 每条件 200 条上，Mimi 与 Fish S2 变体对 7 种水印的 TPR 均不超过 0.04；Qwen-12Hz 变体在 AlignMark 上仍为 0.28，MOSS 变体在 AlignMark、Perth 上分别为 0.15、0.16，而单纯 MOSS 往返时 Perth 已为 0.13。TPR 不高于 0.10 被视为已去除；BER 不低于 0.45 被视为归属失效，且 Perth 无法计算 BER。跨 7 种水印平均时，4 个变体的 TPR 为 0.01–0.05、BER 为 0.462–0.492。在可覆盖全部 7 种水印的蓄意去除攻击中，4 个变体的 PESQ 与 ViSQOL 分别为 3.23–3.52、3.14–3.48，WER 为 2.43%–2.62%，说话人相似度为 0.986–0.989；但 Noise + SGMSE+ 的 ESTOI 与 SI-SNR 更高。UTMOS、SQMOS 为神经预测分数，并非人工 MOS。

**适用边界与深读导览：** 消融显示，单纯经 Mimi 往返已使 AudioSeal、WavMark、Timbre、Perth 的 TPR 降至 0.01、0.00、0.00、0.01；生成器的主要净增益体现在 AlignMark、VoiceMark、NeuMark。用三方案等比例混合训练可使它们的 TPR 降至 0.04、0.00、0.00，而混入全部 7 种反使 AlignMark 回升至 0.31。跨 VCTK、Expresso、AISHELL-3 与 Common Voice ja 的原表只报 TPR/BER，未报语音质量、WER 或说话人保持。作者承认，若公开嵌入器改为依赖秘密密钥，攻击者生成配对的能力会受限；论文也未验证经攻击再训练的水印。全文为逐整段离线推理，未给时延、算力或显存实测，深读时应重点核查残差生成器的净增益、跨语料失败边界以及 \(k\) 增大时去除率与质量的折中。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 神经编解码器重合成暴露潜空间水印弱点

录音合成越来越逼真，音频水印被用来标识语音来源、追踪合成内容和保护版权。为抵抗压缩、重采样、滤波与噪声混合等常见失真，越来越多方案不把水印写进波形，而写入神经音频编码器提取的语义或说话人相关潜表示。这也带来反向问题：如果水印能穿过神经编解码器重合成而保留，它必然存在于编解码器的潜空间里，攻击者便可在该空间寻找并剥离它，而不必只在波形上制造失真。

已有移除路线各有边界。加噪、滤波、低通或重采样属于信号级扰动，对只嵌入时频细节的若干水印有效，却常留下抗重合成的潜空间水印；声码器、神经编解码器、扩散去噪和语音增强通过重新合成或估计干净语音来抹除痕迹，但强失真会同时损伤音质、内容或说话人身份。查询检测器的对抗优化需要检测器反馈，改写路线要叠加其他水印，针对特定方案训练的增强模型又难以覆盖 7 种公开水印。目标因此是同时做到不查询检测器、只用公开嵌入器和预训练编解码器，并把音质与可懂度代价控制在可比范围。

论文采用的威胁模型是：攻击者可以调用公开水印嵌入器，对任意语音生成带水印样本，因而得到干净与水印配对；可以自由使用预训练神经音频编解码器权重；但没有目标检测器访问权。推理时只输入一条带水印语音，不需要知道原水印载荷或嵌入随机数。评价上把水印已被移除定义为检测率 \(\le 0.1\)，把载荷不可归因定义为误码率 \(\ge 0.45\)，同时检查语音质量和文本内容；这组判据的具体阈值与相等情形下的动作在实验口径中展开。

### 冻结编解码器上的残差预测与相减框架

LatentAttack 只含三个角色：目标方案的嵌入器只在造训练配对时使用；攻击者选择的预训练神经音频编解码器由编码器、量化器与解码器组成并全程冻结；唯一可训练件是从水印潜表示预测残差的生成器。编解码器原本以码本查表完成量化，论文把每次查表替换为恒等映射，保留其余投影操作，得到连续潜表示 \(z=\tilde{Q}(E(x))\in\mathbb{R}^{d\times T}\)。这样做既让对 \(z\) 的修改不被最近码字重新舍入抵消，又使结果仍落在解码器见过的量化子空间附近；\(d\) 与 \(T\) 由所选编解码器决定。

与在波形或时频图上估计干净语音不同，它把水印造成的偏移定义为 \(r=z_{\mathrm{wm}}-z_{\mathrm{clean}}\)，让生成器从单独的水印潜表示预测该偏移，推理时再按标量系数 \(k\) 减去预测残差并解码。若什么也不预测，输出就是编解码器对水印语音的重建，因此所选编解码器的往返质量构成结果基线；若预测准确且不伤及无水印输入，便能在不访问检测器的情况下直接移除潜空间偏移。同一生成器可按等比例混合多个嵌入器生成的配对训练，原文最终用 AlignMark、VoiceMark、NeuMark 三类配对训练，再把同一生成器用于 7 种水印。

框架把训练与推理分成两条支路。训练支路同时送入干净语音和水印语音，经冻结编码器与无查表量化器得到两个潜表示，再以二者之差监督残差生成器；推理支路只有水印语音，生成器预测后先相减、再交给冻结解码器。两条支路的共享权重与梯度停止位置决定了哪些量可学、哪些量在推理时不再需要。

![原论文 Figure 1：The LatentAttack framework. Training process: The watermark embedder turns clean speech into…](/audio-research-portal/images/papers/2612.40493/figure-1-e816c56f416c61eb.png)

*论文图 1：LatentAttack 训练与推理流程：冻结编解码器把波形映射为潜表示，残差生成器只从水印潜表示预测并相减偏移（原论文 Figure 1）。*

训练支路把干净语音与水印语音分别送过冻结的编码器及无查表量化器，得到 \(z_{\mathrm{clean}}\) 与 \(z_{\mathrm{wm}}\)，相减形成监督目标 \(r\)，虚线表明梯度只更新残差生成器 \(f_\theta\)。推理支路把水印潜表示同时送往生成器和相减节点，预测残差乘以 \(k\) 后从 \(z_{\mathrm{wm}}\) 中减去，再经冻结解码器输出。雪花标记冻结、火焰标记可训练，这一边界解释了训练代价为何集中在生成器，而不必反向穿过编解码器。

### 残差生成器的张量流与 Conformer 改造

#### 1 s 张量流与生成器尺寸

以一个 1 s、统一为 24 kHz 的样本可以串起张量流。该波形含 24,000 个采样点，先经目标方案嵌入器得到同样长的水印波形 \(x_{\mathrm{wm}}\)；训练时干净波形 \(x_{\mathrm{clean}}\) 也走同一冻结编码器分支。编码器与不带码本查表的量化器把每条 1 s 波形压成 \(z\in\mathbb{R}^{d\times T}\)。原文没有逐一披露 Mimi、Qwen-12 Hz、Fish S2、MOSS 的 \(d\) 与 1 s 对应的 \(T\)，因此只能保留这两个符号；对原生采样率不同的编解码器，原文规定按其工作采样率送入并在输出后重采样回 24 kHz。

生成器输入级先对 \(z_{\mathrm{wm}}\in\mathbb{R}^{d\times T}\) 做只含一个组的组归一化，在所有通道与帧上求均值、方差后再给每个通道可学习的缩放和平移，因此对潜表示的全局增益或偏移不敏感。随后一个 \(d\to256\) 的 \(1\times1\) 卷积把张量变为 \(256\times T\)，4 个堆叠的 Conformer 块保持 \(256\times T\) 不变，最后一个 \(256\to d\) 的 \(1\times1\) 卷积得到 \(\hat r\in\mathbb{R}^{d\times T}\)，做到一帧潜表示对应一帧残差。输出卷积的权重与偏置初始化为零，所以训练起点满足 \(f_\theta\equiv0\)，此时若直接推理就退化为编解码器重建；各块宽度为 256、注意力头数为 4、前馈宽度为 1,024、深度卷积核长度为 15。

#### Conformer 块的局部与整句建模

每个 Conformer 块把逐帧局部模式与整句范围关联放在同一残差堆叠中：自注意力让任意 2 帧直接交换信息，卷积模块提取局部变化，前后两个前馈模块各以一半权重加回，最后接层归一化。论文为适配潜空间逐帧对齐作了三处改动：去掉原 Conformer 的下采样前端和末端，使输出帧数与潜表示一致；卷积模块使用只有 1 个组的归一化而不是批归一化；用旋转位置编码替代相对正弦位置编码。生成器只通过通道数 \(d\) 依赖编解码器，所以 4 种编解码器复用同一结构，真实参数形状仍由各自的 \(d\) 与 \(T\) 决定。

生成器的入口和出口都是逐点卷积：先由单组归一化稳定潜表示，再扩展通道，经 4 个 Conformer 块提取跨帧关系后压回编解码器通道数。每个块内部又以残差相加组织前馈、自注意力与卷积，末端用层归一化收束；这些形状与连接顺序共同决定水印残差能否逐帧对齐。

![原论文 Figure 2：(a) The watermark residual generator: it maps a codec latent zwm with d channels and T frames to a…](/audio-research-portal/images/papers/2612.40493/figure-2-1eeb68bbc13626ce.png)

*论文图 2：残差生成器与 Conformer 块结构：输入潜表示经 256 维四层堆叠映射回同形状残差，块内依次含前馈、自注意力、卷积和层归一化（原论文 Figure 2）。*

从入口到出口，\(z_{\mathrm{wm}}\in\mathbb{R}^{d\times T}\) 先经单组组归一化与 \(d\to256\) 逐点卷积，穿过 4 个保持 \(256\times T\) 的 Conformer 块，再由零初始化的 \(256\to d\) 逐点卷积输出 \(\hat r\in\mathbb{R}^{d\times T}\)。块内从输入到输出依次是带半权重残差的前馈模块、多头自注意力、卷积模块、另一个带半权重残差的前馈模块和末端层归一化；这种顺序既保留逐帧输出，也让每帧能利用整句其他帧的信息。

### 配对训练、相对残差损失与一次前向推理

#### 配对缩放与冻结边界

训练语料取 LibriTTS train-clean-100 中 243 位说话人的 16,763 条 3–10 s 语音，总时长约 27 h。对每条语音，目标方案嵌入器在随机载荷下产生 \(x_{\mathrm{wm}}\)，原录音作为 \(x_{\mathrm{clean}}\)；为覆盖不同水印强度，再从集合 \(A=\{0.5,0.7,1.0,1.4\}\) 均匀抽取 \(\alpha\)，在波形域合成 \(x_{\mathrm{clean}}+\alpha(x_{\mathrm{wm}}-x_{\mathrm{clean}})\)。随后两条波形各经一次冻结编码器与无查表量化器得到 \(z_{\mathrm{clean}}\) 和 \(z_{\mathrm{wm}}\) 并存储，后续训练不再让梯度穿过嵌入器、编码器或量化器。

每个编解码器各训练一个生成器，训练配对由 AlignMark、VoiceMark、NeuMark 3 种嵌入器等比例提供；这四个生成器再原样应用于全部 7 种水印。每次参数更新从已存储的配对中取一批，在 \(z_{\mathrm{wm}}\) 和 \(z_{\mathrm{clean}}\) 上裁出同一位置的随机 \(T_c\) 帧窗口；原文未给出 \(T_c\) 与批次大小的数值，也未披露训练硬件与总耗时。冻结边界同时意味着训练前的潜表示可一次性算好，更新只发生在残差生成器内，不通过解码器重建误差反传。

#### 相对残差损失、选模与推理

窗口内的真残差是 \(r\)，预测是 \(\hat r=f_\theta(z_{\mathrm{wm}})\)，三项损失都以该窗口真残差能量为共同分母，并把分母下限截在 \(10^{-6}\) 以免残差接近零时发散。拟合项要求 \(\hat r\) 接近 \(r\)，恒等项把未加水印的 \(z_{\mathrm{clean}}\) 送入同一网络并压低其输出，能量项则轻微惩罚预测幅度；权重分别为 \(\lambda_{\mathrm{fit}}=\lambda_{\mathrm{id}}=1\) 与 \(\lambda_{\mathrm{mag}}=0.01\)。这样，弱水印与强水印窗口按相对误差贡献，恒等项防止把说话内容本身当成水印，幅度项避免无约束放大。

选模看留出配对上的投影系数 \(\rho=\langle\hat r,r\rangle/\|r\|^2\)：完全预测时 \(\rho=1\)，因此保留验证集上该系数最高的检查点。生成器为 4 个 Conformer 块、宽度 256、头数 4、前馈宽度 1,024、深度卷积核长度 15 且不使用丢弃法，以 AdamW 优化 30,000 步，学习率 \(3\times10^{-4}\)。推理时不再使用干净输入、标签、检测器或反向扩散采样，只把整句 \(x_{\mathrm{wm}}\) 经一次前向得到 \(\hat r\)，计算 \(z_{\mathrm{unwm}}=z_{\mathrm{wm}}-k\hat r\)，再由冻结解码器还原波形；实验统一取 \(k=1.5\)，它是推理阶段唯一的自由参数。原文未报告流式分块、缓存、前瞻窗口、单条时延、首个音频块可用时延（TTFA）或实时因子（RTF）。

### 七种水印的移除收益与语音保真代价

#### 检测与质量口径

所有阈值在任何攻击之前固定，并由全部攻击共享；校准集取各测试语料之外、长度至少 6.4 s 的未加水印片段，每条语句取一段，至多 2,000 段。对 AlignMark、VoiceMark、NeuMark、AudioSeal 与 Timbre 用 99 百分位阈值，把干净语音的假阳性率（FPR）控制在 \(\le1\%\)；WavMark 与 Perth 保留官方规则。在这套口径下，AlignMark、VoiceMark、NeuMark 以 16 位中至少 14 位匹配判为阳性，AudioSeal 为 16 位中至少 13 位，WavMark 要求至少一个 1 s 滑窗的 16 个同步位全部匹配且滑窗步长为 50 ms，Timbre 要求 10 位全部匹配，Perth 要求检测置信度 \(>0.5\)。不同方案的载荷位数与规则不能混用，Perth 是零比特水印，因而没有误码率可算。

检测率是真阳性率（TPR），即被攻击水印语句跨过对应阈值或规则的比例；原文把 TPR \(\le0.1\) 视作移除。误码率（BER）是提取载荷与嵌入载荷不同的位数占比，随机猜时为 0.5；WavMark 在没有同步窗匹配时记 0.5，提取值是匹配窗的逐位多数表决；BER \(\ge0.45\) 视为不再可归因。语音质量同时看与嵌入水印后原录音比较的全参考指标 PESQ、ViSQOL、尺度不变信噪比（SI-SNR）与扩展短时客观可懂度（ESTOI），以及不依赖对齐的预测指标 UTMOS、SQMOS；内容看 Whisper 转写与 LibriTTS 文本的词错误率（WER），说话人相似度看与原始录音的 WavLM 说话人嵌入余弦。UTMOS 与 SQMOS 是客观预测，不是人工听测，原文没有报告听众人数、置信区间或重复方差。

#### 七方案平均收益与代价对照

在 LibriTTS test-clean 上，每种水印取 200 条受测语句。原文对七个方案的结果作等权宏平均，而不是把所有方案的受测语句合并后算一个比例；DCCRN 只在 AudioSeal 与 WavMark 两个方案上求均值，因而在主比较中排除。下表汇总四个 LatentAttack 生成器共享的结果范围及原文限定，范围横跨 Mimi、Qwen-12 Hz、Fish S2、MOSS 四个编解码器。

| 结果项目 | LatentAttack 已显示的范围 | 原文对照或限定 |
| --- | --- | --- |
| 逐方案检测结果 | Mimi 与 Fish S2 对 7 种水印均降到 TPR 0.04 或以下；Qwen-12 Hz 除 AlignMark 外均移除，AlignMark 为 0.28；MOSS 除 AlignMark 与 Perth 外均移除，二者为 0.15 与 0.16 | Perth 仅经 MOSS 往返时 TPR 为 0.13 |
| 七方案平均 | TPR 为 0.05 或以下；BER 为 0.46–0.49 | 四个编解码器均为这一范围 |
| PESQ、ViSQOL | PESQ 为 3.23–3.52；ViSQOL 为 3.14–3.48 | 在评估全部 7 种方案的有意移除攻击中最高 |
| UTMOS、SQMOS | UTMOS 为 3.93–4.23；SQMOS 为 4.24–4.32 | Noise + UniSE 为 4.12 与 4.30，原文称二者相当 |
| WER、说话人相似度 | WER 为 2.43–2.62 %；说话人相似度为 0.986–0.989 | 其他攻击 WER 至少 3.96 %、说话人相似度至多 0.977 |
| ESTOI、SI-SNR | 原文未给出 LatentAttack 的并列数值 | Noise + SGMSE+ 在这两项最高 |

最关键的收益是四个编解码器的七方案宏平均 TPR 均不高于 0.05、BER 落在 0.46–0.49，已越过原文的移除与不可归因阈值；但“所有方案都移除” 只对 Mimi 与 Fish S2 成立，Qwen-12 Hz 的 AlignMark TPR 0.28、MOSS 的 AlignMark 0.15 与 Perth 0.16 仍是明确例外，且 MOSS 对 Perth 的 0.16 还高于仅做 MOSS 往返时的 0.13。质量上，LatentAttack 的 PESQ 与 ViSQOL 高于同样评估全部七方案的有意移除攻击；Noise + SGMSE+ 的 ESTOI 与 SI-SNR 更高，而 DCCRN 只在 AudioSeal 与 WavMark 上求均值，不能用于判定七方案优劣。UTMOS 3.93–4.23 与 SQMOS 4.24–4.32 只是客观预测，且宏平均范围会遮盖各方案差异。

与扩散和增强类基线相比，DiffErase-mel 与 DiffErase-latent 对 AudioSeal、WavMark、Perth 可压到 TPR 0.04 或以下，却仍留下 AlignMark、VoiceMark、NeuMark 的 TPR 0.17–0.84，同时 PESQ 分别只有 1.60 与 1.58、WER 为 12.95% 与 15.94%。两个先加 20 dB 白噪声再增强的级联中，Noise + SGMSE+ 只移除 WavMark，Noise + UniSE 除 AlignMark 与 VoiceMark 外均移除，但后两者 TPR 仍为 0.17 与 0.15；DCCRN 对 AudioSeal 与 WavMark 只降到 0.25 与 0.23。LatentAttack 的 WER 2.43–2.62% 与说话人相似度 0.986–0.989 优于这些其他有意攻击，但这仍是客观指标而非人工听感。神经重合成方面，多种声码器与编解码器已能去掉信号级水印，却通常保留三类耐重合成水印，这正是潜空间残差法要填的空档。

#### 跨语料泛化与未胜出项

泛化测试不在新语料上重训或微调，而是把 LibriTTS 上训练的生成器直接用于 VCTK、Expresso、AISHELL-3 与 Common Voice 日语部分；每个语料取 200 条。对每个编解码器而言，测试对象是 7 种水印乘四份语料形成的 28 个组合，四个编解码器共给出四组计数。下表只保留原文正文报告的组合数与剩余难例，不能把未列出的单格数值补成零。

| 编解码器 | 被移除的组合数 | 剩余 AlignMark、Timbre、Perth 的 TPR |
| --- | --- | --- |
| Mimi | 26 | 不超过 0.13 |
| Fish S2 | 26 | 不超过 0.13 |
| Qwen-12 Hz | 20 | 可达到 0.20 |
| MOSS | 19 | 可达到 0.39 |

四个编解码器分别移除 26、26、20、19 个组合，说明主要泛化能力已经出现，Qwen-12 Hz 与 MOSS 的覆盖明显少一些。VoiceMark、AudioSeal 与 WavMark 在所有跨语料情形中均降到 TPR 0.03 或以下，NeuMark 除一个情形外也在该范围；原文随后把主要剩余难点归于 AlignMark、Timbre、Perth。Mimi 与 Fish S2 上这些余留 TPR 不超过 0.13，而 Qwen-12 Hz 与 MOSS 可达到 0.20 与 0.39，这与主测试中 AlignMark、Perth 暴露的例外相呼应。原文未给出这 28 个组合的随机种子重复或误差区间，这些计数应读作本实验条件下的点估计。

### 训练混合消融与过减系数敏感性

#### 训练水印组合的消融

消融先固定 Mimi 潜空间、200 条受测语句与 \(k=1.5\)，只改变生成器训练时看到的水印配对。热图行表示训练数据，列表示被攻击方案，格内为固定 1% FPR 阈值下的 TPR；黑框圈出参与训练的水印列，从而把训练目标内与训练目标外分开。

![原论文 Figure 3：TPR of LatentAttack (Mimi) on LibriTTS with generators trained on different watermark pairs (N =…](/audio-research-portal/images/papers/2612.40493/figure-3-1bf2b30a33d8ec9b.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 3）

*论文图 3：Mimi 潜空间下不同训练水印组合的七方案真阳性率热图，黑框标出参与训练的水印列（原论文 Figure 3）。*

不训练生成器、只经过 Mimi 时，AlignMark、VoiceMark、NeuMark 的 TPR 仍为 0.99、0.92、0.93，而 AudioSeal、WavMark、Timbre、Perth 已降到 0.01、0.00、0.00、0.01，说明编解码器往返本身只能覆盖后四类。单方案训练呈现不对称结果：只训 AlignMark 时本列为 0.00，但 VoiceMark 与 NeuMark 仍为 0.94 与 0.88；只训 VoiceMark 时本列为 0.00，但 AlignMark 与 NeuMark 仍为 0.99 与 0.78；只训 NeuMark 时本列为 0.00、VoiceMark 为 0.01，但 AlignMark 仍为 0.99。AudioSeal、WavMark、Timbre、Perth 单训没有带来超出往返的收益。AM:VM:NM 为 1:1:1 的混合训练把前三列压到 0.04、0.00、0.00，同时后四列为 0.00–0.03；把 7 种方案一起训练反而使 AlignMark 回到 0.31，所以作者选择三类耐重合成水印配对，而不是七类全混。

#### 过减系数的移除与保真拉扯

第二种消融固定 Mimi 生成器和 7 种受攻击方案，把推理相减系数 \(k\) 从 1.0 到 2.0 以 0.1 为步长扫描，图中 1.5 处的竖向阴影标出主实验取值。十个子图分属水印存活、内容保持与语音质量三组，用来判断继续增大 \(k\) 是否仍能换来移除收益，以及这种收益由哪类指标付出代价。

![原论文 Figure 4：Sensitivity to k of LatentAttack (Mimi) on LibriTTS (N = 200; shaded: k = 1.5): (a) TPR, (b) BER,…](/audio-research-portal/images/papers/2612.40493/figure-4-265743f3126963c7.png)

> **图片来源：** 原论文 PDF 第 9 页（含图 4）

*论文图 4：过减系数从 1.0 到 2.0 扫描时，七种水印的存活、内容保持与语音质量十项指标曲线（原论文 Figure 4）。*

子图（a）中，VoiceMark 与 NeuMark 在 \(k=1.0\) 时已处在移除区间，AlignMark 的 TPR 则从 \(k=1.0\) 的 0.19 降到 \(k=1.5\) 的 0.04，之后变化很小；其余四类对 \(k\) 不敏感。子图（b）的 BER 总体随 \(k\) 增大而上升且有波动，子图（c）的 WER 也随 \(k\) 增长并带波动，子图（d）的说话人相似度中橙色 VoiceMark 曲线下降最明显，其余曲线接近平稳。子图（e）至（h）中，AlignMark、VoiceMark、NeuMark 的 PESQ、ESTOI、ViSQOL、SI-SNR 随 \(k\) 增大而下降，因为它们与嵌入水印后的参考波形越走越远；子图（i）（j）的 UTMOS、SQMOS 到 \(k=1.5\) 前变化较小，超过后下降，其中 VoiceMark 的橙线下降最快。

这组扫描说明 \(k=1.5\) 是原文选定的操作点：继续加大 \(k\) 对最依赖过减的 AlignMark 收益有限，却让与参考波形的距离和内容错误增加，并使无参考预测分数在 1.5 之后走低。这里的移除收益与保真代价方向相反，不能只按 TPR 单项选择 \(k\)；扫描也只覆盖 Mimi 与单一 \(k\) 参数，原文没有报告其他 3 种编解码器上的完整敏感性曲线或随机种子区间。

### 适用范围、部署空白与复现边界

方法最适用于把水印嵌入神经编码器潜特征、并能在神经重合成后存活的方案；它并非对任何水印都同等有效。若水印主要写在波形或时频表示，生成器学到的残差接近零，结果就退回到所选编解码器的重建。原文的 Perth 例子最清楚：仅经 MOSS 往返时 TPR 已为 0.13，再经 LatentAttack (MOSS) 反而为 0.16，说明潜空间相减没有继续带来收益；Qwen-12 Hz 对 AlignMark、MOSS 对 AlignMark 和 Perth 也都未降到移除阈值。

威胁模型要求目标嵌入器可被调用，以生成任意干净与水印配对；如果服务方让嵌入依赖秘密密钥且攻击者只能拿到其他密钥下的配对，学到的残差未必能迁移到服务方密钥。推理上每次处理整句而不分块，但原文没有给出流式时延、缓存、前瞻窗口、TTFA、RTF、显存占用，也没有给出 4 种编解码器的 \(d\)、\(T\)、码率、随机窗口 \(T_c\)、批大小、训练加速器数量与耗时。现有结果不足以判断实时通话、长音频或资源受限设备上的部署表现。

复现还受资源发布情况与统计口径限制。七个水印按原文使用各自已发布的嵌入器与检测器，四个编解码器为预训练模型；训练和测试数据名称、规模、采样率与主要超参已披露，但原文未给每种攻击的置信区间、显著性检验或多随机种子方差，也没有人工听测。摘要给出 LatentAttack 代码与演示链接，结尾表示将开源；当前尚未确认这些代码与演示已公开可用，原文也没有提及训练好的生成器权重可下载，因此流程可复现与系统当前可直接运行必须分开看。音频质量结论只适用于 PESQ、ViSQOL、SI-SNR、ESTOI、UTMOS、SQMOS、WER 与说话人相似度这些客观口径。

对水印设计而言，结果给出两条具体约束：训练水印时若把潜空间残差攻击纳入失真模拟层，可能提升对这一路线的抵抗力，同时兼顾神经重合成鲁棒性；公开嵌入器本身又为攻击者制造配对，服务方可以通过秘密密钥限制可生成的配对。现有实验表明，把水印放进神经编码器潜空间并不自动获得不可移除性，安全评估需要同时覆盖信号失真、神经重合成和针对潜空间的成对学习攻击；这些结论来自 7 种公开方案与 4 种编解码器的实验点，不应外推为对所有未来水印的保证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：统一评测采样率为 24 kHz；对原生采样率不同的编解码器，原文称以其工作采样率输入，输出再重采样回 24 kHz。4 个编解码器的 1 s 对应帧数、帧率、码率、前瞻延迟与 RTF，以及潜表示维度与帧数均未逐一披露。
- **训练与评测数据**：训练取 LibriTTS train-clean-100 的 16,763 条 3–10 s 语音、243 位说话人、约 27 h；用 AlignMark、VoiceMark、NeuMark 嵌入器等比例构造带随机载荷配对。测试取 LibriTTS test-clean、VCTK、Expresso、AISHELL-3 与 Common Voice 17.0 日语部分各 200 条且每条至少 3 s；阈值校准从未进入测试集且时长至少 6.4 s 的语句中各取一段，至多 2,000 段。
- **算力与训练耗时**：原文未披露训练所用加速器型号、数量、训练耗时与能耗；只说明每个编解码器训练 1 个生成器、每个生成器 30,000 步，共 4 个生成器。推理阶段的部署硬件、显存占用与吞吐也未披露。
- **核心超参数与配置**：优化器 AdamW，学习率 \(3\times 10^{-4}\)，30,000 步；生成器含 4 个 Conformer 块，宽度 256、4 个注意力头、前馈宽度 1,024、深度卷积核长度 15，不使用丢弃法。强度缩放集合 \(A=\{0.5,0.7,1.0,1.4\}\)；损失权重 \(\lambda_{\mathrm{fit}}=\lambda_{\mathrm{id}}=1\)、\(\lambda_{\mathrm{mag}}=0.01\)；残差范数分母下限 \(10^{-6}\)；实验取 \(k=1.5\)。批大小和随机窗口帧数 \(T_c\) 未披露。
- **推理速度与部署开销**：推理只输入水印波形 \(x_{\mathrm{wm}}\)：冻结编码器与无查表量化器给出 \(z_{\mathrm{wm}}\)，生成器整句一次前向预测残差 \(\hat r\)，按 \(z_{\mathrm{unwm}}=z_{\mathrm{wm}}-k\hat r\) 相减后交冻结解码器，实验取 \(k=1.5\)。生成器是唯一可训练部分；总参数量、推理显存、吞吐、RTF、单条时延与 TTFA 均未披露。
- **开源产物与协议状态**：原文称七种水印使用各自已发布的嵌入器与检测器，4 个编解码器为预训练模型；摘要给出 LatentAttack 代码与演示链接，结尾表示将开源。当前尚未确认代码和演示已公开可用；原文也未提及训练好的生成器权重可下载。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.40493v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在冻结编解码器连续潜空间中绕过最近邻码本查找而保留投影运算，以预测残差并减去，生成器仅依赖通道数而可服务多个编解码器。

- 核心优势：在 LibriTTS 每条件 200 条上比较 7 种水印、4 个生成器变体和多类强攻击，并开展 VCTK、Expresso、AISHELL-3 与 Common Voice ja 无微调跨语料评测。

- 核心优势：图 3 以纯 Mimi 往返为基线开展单方案和三方案混合对照，显示生成器对 AlignMark、VoiceMark、NeuMark 确有超出编解码器往返的净增益。

- 主要短板：Qwen-12 Hz 与 MOSS 在 AlignMark 上仍为 0.28、0.15，MOSS 在 Perth 上为 0.16 且劣于纯往返 0.13；Noise+SGMSE+的 ESTOI 与 SI-SNR 也高于所有 LatentAttack 变体，不能宣称全指标领先。

- 主要短板：全文没有人工主观听测、统计置信区间或多次训练方差，跨语料实验仅报告 TPR/BER，未验证多语种下的语音质量、内容和说话人保持。

- 主要短板：未报告整段推理的时延、吞吐、显存或训练能耗，也未验证秘密密钥嵌入及针对该攻击再训练检测器后的效果，部署条件证据不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
