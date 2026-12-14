---
title: "EAD-Net: Emotion-Aware Talking Head Generation with Spatial Refinement and Temporal Coherence"
date: 2026-12-14
draft: false
description: "以去噪 U-Net 为主干，用条带注意力补空间细节，用链式帧图补时间轨迹，用大语言模型文本与音频融合补情感语义，并以同步与表征损失牵引训练，代价是细粒度对齐与全局平滑之间的权衡。"
tags: ["注意力机制", "扩散模型", "图神经网络", "多模态学习", "语音驱动人像视频生成"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "情感说话头生成如何兼顾口型、表情与时间连贯"
paper_digest_original_title: "EAD-Net: Emotion-Aware Talking Head Generation with Spatial Refinement and Temporal Coherence"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810860"
paper_digest_workbench_source_sha256: "ebffb6d12a8ad2ea1a5037328cd5203e8733082b7c2c1ddcf5197b86c419fb8b"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810860"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.23325v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以去噪 U-Net 为主干，用条带注意力补空间细节，用链式帧图补时间轨迹，用大语言模型文本与音频融合补情感语义，并以同步与表征损失牵引训练，代价是细粒度对齐与全局平滑之间的权衡。"
paper_digest_reader_sections: [{"heading":"离散标签与长序列建模为何难以兼顾口型、情感与连贯性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"去噪 U-Net 主干下的多模态条件注入与双向扩散流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"条带注意力与链式帧图如何分工捕捉空间细节与时间轨迹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本音频加权融合、质量过滤与四项损失如何共同训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测口径、跨数据集泛化与主流方法定性对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"空间细化与时间推理各自带来何种增益与代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"八类情感与正面视角之外的假设边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, Xinjiang, University, Urumqi, China"],"name":"Yahui Li"},{"affiliations":["School of Computer Science and Technology, Xinjiang, University, Urumqi, China"],"name":"Yinfeng Yu"},{"affiliations":["School of Computer Science and Technology, Xinjiang, University, Urumqi, China"],"name":"Liejun Wang"},{"affiliations":["School of Computer Science and Technology, Xinjiang, University, Urumqi, China"],"name":"Shengjie Shen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"7f166c35ff7c317c197ae3dd6bde4d0985d2a9c82bda474f7a3f395bf6ea048f","url":"/audio-research-portal/client/papers/2026-12-14/conference-633f8a0c8f41a44b89a001a5/citation.bib"},"citation.json":{"sha256":"cd45db209da2102d29329256e8adb4a52c0ece31f86a292672e350d76e7b203b","url":"/audio-research-portal/client/papers/2026-12-14/conference-633f8a0c8f41a44b89a001a5/citation.json"},"citation.ris":{"sha256":"1fde861a2180bcff8b9dc3c69480d74ab270d24e4dcb8bc38e19710519d23719","url":"/audio-research-portal/client/papers/2026-12-14/conference-633f8a0c8f41a44b89a001a5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e092e526848cca1ce0c0afe3d834ce187c79a0a9fe6e19380611e7ee6b630644","url":"/audio-research-portal/client/papers/2026-12-14/conference-633f8a0c8f41a44b89a001a5/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810860"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810860"
paper_digest_conference_doi: "10.1145/3805622.3810860"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810860"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.23325v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d8b026bc216c9e22ef8f8b18d19784397fdbdeb642366c6dd38a9a1eac70664b"
paper_digest_api_reader_plan_sha256: "63e7d8c01b6835784440d0404b69629f599704b44571167cc4c635e1d394063a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "550b9e886f38d63bd1a335e083591f0bb65ccfde3560f34784835efa23c682d9"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "be4ebbbfbedac3e3dfb1fc0e7f226c2c49be7af289ddd9e4f5d69ad3e3fedf39"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e16eb37b181bfcd68330135ecfaebf4aa2889082d81b58945d0706070f09a2bf"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f798bef23f0ce1aad6dba13c965b8a815d5fe997f474b6e515c1540ccc7290df"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.gnn","label":"图神经网络"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 情感说话头生成如何兼顾口型、表情与时间连贯

> 英文题目：*EAD-Net: Emotion-Aware Talking Head Generation with Spatial Refinement and Temporal Coherence*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810860`
> DOI：`10.1145/3805622.3810860`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810860) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23325v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.0/10

固定评分档：0–5.9 | 文档类型：方法研究

## 👥 作者与机构

- Yahui Li：School of Computer Science and Technology, Xinjiang, University, Urumqi, China
- Yinfeng Yu：School of Computer Science and Technology, Xinjiang, University, Urumqi, China
- Liejun Wang：School of Computer Science and Technology, Xinjiang, University, Urumqi, China
- Shengjie Shen：School of Computer Science and Technology, Xinjiang, University, Urumqi, China

## 📌 核心摘要

**问题与瓶颈：** 情感说话头生成以驱动音频与参考身份图为输入，输出与音频口型同步且带有目标情绪表情的肖像视频。已有路线或只用离散情绪标签驱动表情，难以刻画情绪细微动态与连续变化，或逐帧从情绪模板视频抽取稠密信号，计算负担重。引入高层语义虽能增强表现力，却易造成口型同步退化。主流视频扩散模型常用隐式时间注意力建模帧间关系，缺乏对连续运动轨迹的显式约束，长序列生成易出现抖动与身份漂移，同时标准自注意力随特征图尺寸平方增长，难以兼顾长视频全局运动感知与计算效率。

**核心思路与方法架构：** 与最接近的 LatentSync 基线相比，EAD-Net 保留去噪 U-Net 扩散主干与 SyncNet 监督思路，增量在于加入条带式空时方向注意力、链式帧图推理与大语言模型文本语义先验。音频经 Whisper 编码为韵律特征，Qwen-VLM 从对齐视频抽取情绪描述经 T5 编码为文本特征，两者按可学习权重融合为多模态条件嵌入 Zc，连同掩码图潜变量 Zm 与参考身份潜变量 Zr 及扩散 T 步后噪声 ZT 一起注入 U-Net 多层编码器。空时方向注意力（STDA，作用是低开销聚合长程像素上下文）以全局平均池化加 1×1 卷积加 Sigmoid 生成条带权重，沿水平与垂直依次聚合，将复杂度从平方降为线性。帧图推理模块（TFRM，作用是显式约束帧间运动平滑）将每帧经空间平均池化压缩为节点，以相邻帧双向边构建链式图并经图神经网络传播，再残差回加到潜特征。时间表示对齐（TREPA，作用是对齐生成与真实序列表示以增强时间一致性）与 SyncNet 共同约束唇音同步。论文未说明各预训练编码器与 VAE 的冻结与更新边界，推理采用 20 步 DDIM 采样，属离线生成，未说明流式或因果约束。

**关键实验与核心代价：** 在 HDTF 数据集上，EAD-Net 的 SyncNet 置信度（Syncconf，越高越好 ↑）为 9.04，高于 LatentSync 的 8.91。在 HDTF 数据集上，EAD-Net 的帧视频距离（FVD，越低越好 ↓）为 312.347，低于 Zhao 等人的 315.236。在 MEAD 数据集上，EAD-Net 的弗雷歇 inception 距离（FID，越低越好 ↓）为 41.81，低于 Zhao 等人的 42.05。在 MEAD 数据集上，EAD-Net 的 FVD 为 265.082，低于 Zhao 等人的 274.013。在 MEAD 数据集上，EAD-Net 的情绪准确率（Accemo，越高越好 ↑）为 46.67%，高于 Zhao 等人的 45.11%。在 MEAD 数据集上，EAD-Net 的 Syncconf 为 7.45，高于 LatentSync 的 7.41。例外是 HDTF 上 FID 以 Zhao 等人 23.27 为最优，EAD-Net 29.91 非最优。例外是 HDTF 上结构相似性（SSIM，越高越好 ↑）以 Wav2Lip 0.8751 为最优，LatentSync 0.8675 次优，EAD-Net 0.8639 居第三。例外是 MEAD 上 SSIM 以 Wav2Lip 0.8855 为最优，EAD-Net 0.8576 次优。消融显示单加文本先验 Accemo 从 43.33% 变为 46.10%，单加 TFRM 的 FVD 从 295.258 变为 262.353，但 STDA 与 TFRM 合用时 FID 从 44.12 变为 52.20，出现保真度退化，三模块全开才恢复至 FID 41.81 与 Accemo 46.67%。全文未提供人工主观 MOS 听测，也未提供 UTMOS 或 DNSMOS 等神经代理指标对照，更未披露训练与推理的硬件耗时与 RTF，20 步采样成本未经量化。

**适用边界与深读导览：** 结论成立依赖 8 种预定义情绪与固定强度、正面视角为主的评测条件，模型暂不支持效价与唤醒度连续控制与多视角头部姿态生成，训练集按融合特征与真实情绪嵌入余弦相似度大于等于 0.8 过滤，可能丢弃弱对齐但有价值样本。跨数据集泛化仅在 RAVDESS 上做定性可视化，未给出定量指标。深读时可沿同一测试片段对照 STDA 对高频细节的依赖与 TFRM 对帧间平滑的压制如何相互牵制，以及文本语义先验何时能绕开该瓶颈，这决定了情绪表现力与时间一致性的权衡边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 离散标签与长序列建模为何难以兼顾口型、情感与连贯性

音频驱动说话头生成的输入是一段驱动语音与一张身份图，输出是与语音节奏一致且带有目标情感的连续人脸视频。评测通常围绕四个维度展开，分别是视觉质量、口唇同步精度、时间连贯性与情感准确率，四者相互牵制。早期工作聚焦口型同步而忽略情感起伏，后续引入情感条件的工作则在保真与动态建模之间出现拉扯，难以同时满足清晰度、同步性与表现力。

生成对抗网络能合成视觉清晰的单帧，但在音频与唇动映射及条件依赖建模上偏弱，难以支撑复杂情感场景。扩散模型提升了条件生成能力，却仍面临长视频全局运动感知与计算开销的矛盾，帧间隐式注意力缺少对运动轨迹的显式约束，容易出现抖动与身份漂移。情感侧同样两难，离散标签实现简单但丢失强度与细节，逐帧稠密抽取保留细节却计算沉重，引入高层语义虽增强表现力，又常伴随口型同步下降。

为看清上述矛盾在画面上的落点，请对照下面两行生成结果，上一行仅用音频与身份图驱动，下一行额外加入描述悲伤的细粒度文本，上、下行各有 4 帧连续人脸与箭头标注，注意红色、黄色与蓝色箭头的指向位置差异。

[![原论文 Figure 1：Audio-driven emotional generation synchronizes facial video with audio and aligns them with…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-1.png)

*论文图 1：驱动语音与身份图驱动的两路生成对照，标注伪影与情感文本对应关系（原论文 Figure 1）。*

上行标注为先前方法 [22] 的生成人脸，红色箭头指向唇部区域的口型偏差，黄色箭头引出云形标注所称明显伪影。下行是本文方法在同一身份与同段驱动语音下的生成人脸，左侧配有英文情感描述，指明悲伤、皱眉与微张嘴，蓝色箭头分别指向眉间与唇部，示意生成表情与文本描述的对应关系。该对照把问题具象化为，如何在保留身份与口型的前提下，让眉眼与嘴部细节同时服从细粒度语义。

因此，本文要解决的是三重耦合，语义信息不足则情感扁平，语义过强则口型失准，长序列缺乏显式时间约束则连贯性受损。后续方法围绕去噪 U-Net 主干，分别从空间条带注意力、帧图推理与文本音频融合三处入手，训练侧再以同步与表征对齐损失加以牵引。

### 去噪 U-Net 主干下的多模态条件注入与双向扩散流程

整体流程以去噪 U-Net 为主干，输入分支包括掩膜帧、参考身份帧、Mel 频谱图与情感文本。掩膜帧与参考帧经 VAE 编码得到 \(Z_{m}\) 与 \(Z_{r}\)，文本由 Qwen-VLM 生成后经 T5 编码，音频经 Whisper 编码，两者融合成多模态条件嵌入 \(Z_{c}\) 后注入 U-Net 多层。估计帧经 VAE 解码输出，真实帧参与 TREPA 与 LPIPS 比较，解码片段与音频段共同进入 SyncNet 损失。

以教学示例计，取 1 秒输入为例，视频按 25 FPS 采样得到 25 帧，每帧经仿射对齐裁剪为 256×256 人脸，音频重采样至 16 kHz 后提取 Mel 频谱图。25 帧特征在网络中以 \(B×C×T×H×W\) 形式组织，帧节点经空间平均池化压缩为 \(B×T×C\) 向量，条带注意力在 \(H×W\) 平面做水平与垂直整合，帧图推理在 \(T\) 维度做相邻帧消息传递，最终残差回加至原潜特征，原文未披露具体通道数与码本维度。

下面总览图自左向右串起编码、加噪、去噪与解码 4 段，上方为加噪方向，下方为去噪方向，虚线框内为条带注意力细节，请先确认左右两侧编码器解码器与中间潜变量序列的对应关系，再看下方条件分支的汇入点。

[![原论文 Figure 2：Overview of our framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-2.png)

*论文图 2：多分支编码融合与双向扩散去噪总览，含条带注意力与三项损失分支（原论文 Figure 2）。*

该总览上排从右向左由清晰人脸 \(Z_{0}\) 经多步加噪变为纯噪 \(Z_{T}\)，下排从左向右由 \(Z_{T}\) 逐步去噪恢复至 \(Z_{0}\)，黑色实线箭头标示时间方向，金色虚线表示条件注入。左侧 Qwen VLM 由参考帧生成英文担忧描述，T5 编码器与 Whisper 编码器输出在虚线框外交汇为 \(Z_{c}\)。右下 SyncNet 损失取解码片段与频谱图，TREPA 与 LPIPS 取估计帧与真实帧比较。左上 VAE 编码器同时处理掩膜帧与参考帧，右上 VAE 编码器处理参考帧，右中 VAE 解码器输出估计帧，图中带有雪花标记的模块以原图示意为准。

需区分训练时间方向与反向采样，训练时前向加噪构造 \(Z_{T}\) 供网络学习噪声预测，反向采样则从 \(Z_{T}\) 出发迭代去噪生成视频，两者箭头方向相反。也需区分检索与融合，本文文本并非从库中检索，而是由大语言模型按对齐视频实时生成，再经加权平均与音频特征相加融合，不存在跨库检索步骤。

### 条带注意力与链式帧图如何分工捕捉空间细节与时间轨迹

#### 条带注意力的动机与轻量分支

标准自注意力对输入 \(X\) 需生成查询、键与值三组张量，计算量集中在三处，生成三组张量的开销为 \(3HWC^{2}\) 量级，键与查询点积生成注意力图的开销为 \((HW)^{2}C\) 量级，按图加权求和亦为同量级开销。特征图增大时后两项呈二次增长，长序列多帧并行训练容易显存溢出，这是原文引入方向性条带算子的直接动机，下游用于补足卷积感受野不足。

轻量分支不再生成三组张量，而是先经全局平均池化压缩空间，再经 1×1 卷积与 Sigmoid 函数得到长度为 \(K\) 的权重向量 \(A\)，其中 \(K\) 为水平或垂直条带长度，\(A\) 在空间与通道维度共享。单步卷积式整合代价为 \(HWCK\) 量级，呈线性关系，显著低于自注意力的 \((HW)^{2}C\) 量级。权重生成与整合解耦后，极端取值下仍保持有界加权，不会出现注意力图二次膨胀。

#### 串行执行与感受野展开

水平条带算子与垂直条带算子依次串行使用，先水平后垂直，而非并行分支。直觉上水平步骤让每一行看到左右 \(K\) 个邻居，垂直步骤让每一列看到上下 \(K\) 个邻居，中心像素经两步展开间接感知 \(K×K\) 区域。原文以四点示意横向先由多项权重组合得到中间点，纵向再由中间点与目标点融合得到目标点，展开后目标点隐含整片区域上下文，从而获得近似全局的感受野。

该设计被置于残差块内，用于建模低层特征细粒度相关，增强时空感知。空间条带注意力补充卷积感受野不足，聚焦低层细节，帧图推理则补充注意力隐式建模不足，二者分工不同。原文未披露条带长度 \(K\) 取值、图网络层数与具体参数量，此处不做推测，复现时须以原文为准。

#### 帧图建模的节点边与放置位置

时间帧图推理模块把视频建模为链式图结构，输入为 \(X\) 属于 \(B×C×T×H×W\)，每帧经空间平均池化得到节点 \(F_{b,t}\)，节点集为 \(V\) 共含 \(T\) 个帧节点，边集为 \(E_{f}\) 仅含相邻帧双向边。节点特征送入图神经网络做消息传递，更新后整形为 \(B×C×T×1×1\) 并残差加回原潜特征，显式约束运动轨迹平滑。

该模块位于 U-Net 中间块的交叉注意力层与残差连接之间，目标分支理论上需输入 \(O\) 属于 \(B×T×N×C\) 并依赖检测器与感兴趣区域对齐，当前实现仅用帧级推理，未启用目标分支。以教学示例计，1 秒 25 帧对应 25 个图节点与前后相邻的双向边，远小于逐像素全连接，这是效率来源。单用该模块常改善时序连贯，但可能轻微影响口型精度，须按任务优先级取舍。

### 文本音频加权融合、质量过滤与四项损失如何共同训练

#### 文本音频融合与质量过滤

音频与文本两路先各自编码再融合，而非从库中检索已有片段。音频流由语音编码器提取韵律与口型关联特征，情感文本由视觉语言模型从对齐视频生成描述，再经文本编码器编码，两路融合成多模态条件嵌入后注入去噪网络编码器多层。音频侧保障口型同步精度，文本侧以高层语义消解音频情感歧义，二者相加协作控制迭代去噪全程。该搭配的原因在于离散标签语义不足而逐帧稠密信号计算沉重，轻量文本先验兼顾表达力与效率。

融合运算为一步加权相加，可写成 \(f_{c}(x)\) 等于 \(f_{a}(x)\) 加上 \(λ\) 乘以文本词元平均池化结果。其中文本特征 \(f_{t}(x)\) 先经投影参数 \(W\) 与偏置 \(b\) 线性变换，再对词元做平均池化，压缩为单一语义向量后缩放。\(λ\) 为可学习权重，经验初值设为 0.3。\(f_{c}\) 随后注入编码器多层，使语义布局在不同尺度约束生成，新增作用是为条带注意力提供中低频语义通路，降低对高频帧间变化的依赖。

为保证跨模态对齐，训练集过滤仅保留融合特征与真实情感嵌入高余弦相似的样本。筛选集合 \(D_{select}\) 定义为满足 \(sim(f_{c}(x)，y_{x})≥τ\) 的 \(x\) 全体，其中 \(sim\) 为余弦相似度，\(y_{x}\) 为样本真实情感嵌入，\(τ\) 经验设为 0.8。相似度大于或等于 0.8 时保留该样本，否则剔除。该边界动作明确，取等时保留，可阻断弱对应样本扰动训练，但也可能剔除难例而影响覆盖度，使用时需如实记录阈值。

#### 训练目标与推理方向

总损失为四项加权和，权重 \(λ_{1}\)、\(λ_{2}\)、\(λ_{3}\) 与 \(λ_{4}\) 依次为 1、0.05、0.1 与 10，量级跨越两个数量级。噪声预测损失约束网络由含噪潜变量 \(z_{t}\)、时刻 \(t\) 与音频特征预测采样噪声。口型同步监督先经扩散反演由 \(z_{t}\) 一步估计干净潜变量的近似，再经变分自编码器解码为图像，取起始于 \(f\) 的 16 帧连续片段与对应音频段送入同步网络。该一步估计避免完整反向扩散开销，属于训练时的近似手段。

感知损失取预训练视觉网络第 \(l\) 层特征比较解码帧与真实帧，注重纹理细节。时序表示对齐损失取自监督视频模型编码器比较 16 帧序列表示，约束生成序列与真实序列在表示空间接近，与同步监督共同缓解多模态融合带来的口型退化。需区分训练目标与推理方向，训练在随机时刻 \(t\) 与随机窗 \(f\) 上估计并求损失，推理则采用 20 步确定性采样生成最终结果。语音编码器等模块的冻结范围与优化器等超参数原文未披露，此处不做推测。

### 评测口径、跨数据集泛化与主流方法定性对照

评测在四个方面展开，视觉质量用 SSIM 与 FID，口唇同步用 SyncNet 置信度 Sync_conf，时间连贯用 FVD，情感准确率用 Acc_emo。其中 SSIM 越高越好，FID 越低越好，Sync_conf 越高越好，FVD 越低越好，Acc_emo 越高越好。训练集为 HDTF 的 362 段 720p 至 1080p 视频与 MEAD 的 60 位演员 8 种情感 3 种强度视频，泛化测试在 RAVDESS 的 24 位演员 8 种情感 2 种强度正面视角视频上进行。由于 HDTF 缺少情感标注，Acc_emo 仅在 MEAD 上报告，情感分类经帧注意力网络提取帧特征并加权聚合成视频级表示后在 8 类上分类。

由于主结果 Table 1 与 Table 2 未在本轮结构化表行中完整展示，本节不据其判定最优，仅转述原文文字总结。原文称本文方法在两数据集上口型同步精度最高，在 FVD 时间连贯性上最优，在 MEAD 上 FID 与情感准确率最优，而 Wav2Lip 在 SSIM 上因局部编辑保留嘴外原始结构而占优。所有指标均为神经代理或客观距离，未见人工听测 MOS 与听众数，也未报告方差与置信区间，至少存在 SSIM 未胜出这一反例，上升未必意味着全面最优。

为核对上述判断的画面依据，请看下面左右两大组连续帧，左侧为 HDTF，右侧为 MEAD 愤怒表情，中间以红色愤怒图标分隔，每组自上而下为真实与 7 种方法各 5 帧，注意唇形开合与眼睛区域的帧间变化。

[![原论文 Figure 4：Qualitative comparison with SOTA methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-3.png)

*论文图 3：两数据集多方法连续帧定性对照，右侧为愤怒表情的跨方法唇眼细节（原论文 Figure 4）。*

左侧 HDTF 组自上而下为真实、Wav2Lip、IP_LAP、MuseTalk、LatentSync、Hallo2、Zhao 等人与本文方法，右侧 MEAD 愤怒组对应行为真实、Wav2Lip、EAMM、EAT、LatentSync、Hallo2、Zhao 等人与本文方法。原文指出，Wav2Lip 在两组嘴与下巴区域均有伪影，IP_LAP 唇形变化小，MuseTalk 牙齿区域模糊，EAMM 眼区失真且嘴部跨 5 帧基本不动，EAT 眼视线与真实不一致，LatentSync 唇纹理模糊缺细节，Hallo2 面部对比过强且注视出现偏差，Zhao 等人唇形仍有偏差。末行本文方法唇形真实且贴合音频，身份特征保持较好，未见明显伪影，但仍与真实存在细微唇形差异。

### 空间细化与时间推理各自带来何种增益与代价

下表完整复现原文 Table 4 在 HDTF 上的 4 种组合，行表示是否加入空间条带注意力与时间帧图推理，列为 FID 越低越好、SSIM 越高越好、Sync_conf 越高越好与 FVD 越低越好，符号 ✓ 表示加入该模块，✗ 表示缺失该模块。

| Components STDA | Components TFRM | FID↓ | SSIM↑ | Metrics Sync𝑐𝑜𝑛𝑓↑ | FVD↓ |
| --- | --- | --- | --- | --- | --- |
| ✗ | ✗ | 26.28 | 0.8675 | 8.91 | 332.257 |
| ✓ | ✗ | 30.80 | 0.8636 | 9.00 | 319.795 |
| ✗ | ✓ | 28.56 | 0.8678 | 8.85 | 281.089 |
| ✓ | ✓ | 29.91 | 0.8639 | 9.04 | 312.347 |

基线组合即两项皆缺时，FID 为 26.28，SSIM 为 0.8675，Sync_conf 为 8.91，FVD 为 332.257。单加 STDA 时，Sync_conf 升至 9.00，FVD 降至 319.795，但 FID 升至 30.80，SSIM 降至 0.8636，说明空间约束改善对齐与连贯却损伤单帧保真。单加 TFRM 时，FVD 降至 281.089 为四组最低，SSIM 为 0.8678 为四组最高，但 Sync_conf 降至 8.85，说明时间平滑增益伴随口型精度代价。两者同加时，Sync_conf 为 9.04 为四组最高，FVD 为 312.347，FID 为 29.91，SSIM 为 0.8639，口型最优但连贯性弱于单用 TFRM。同一增量不重复归因，多因素同变只报联合差异。

为从像素层面理解上述数字的来源，请对照下面 5 行 5 列消融可视化，行自上而下为真实、缺 TFRM、缺 STDA、两者皆缺与完整模型，注意第一列黄色与红色箭头所指的颈部与唇部差异。

[![原论文 Figure 5：Qualitative results of the ablation experiments performed on model components on the HDTF dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/5afb6c60a7c7/figure-4.png)

*论文图 4：消融可视化对照，展示缺失空间与时间模块时的颈部与唇部差异（原论文 Figure 5）。*

该可视化每行 5 帧为同一戴眼镜人物的连续说话片段，第一行为真实，第二行缺 TFRM 首帧黄色箭头指向颈部区域，第三行缺 STDA 首帧红色箭头指向唇部，第四行为两者皆缺，第五行是完整模型。原文指出，引入 STDA 后唇形接近真实但颈部存在伪影，单用 TFRM 时面部过渡自然但唇部与真实匹配度略降，两者结合后唇部对齐改善，但时间连贯性略逊于单用 TFRM。原文完整 Table 3 的 MEAD 消融本精简表未列出，此处极值判定仅依据已展示的 HDTF 表，不跨表判最优。

### 八类情感与正面视角之外的假设边界与复现前提

#### 情感与视角的边界

当前模型仅支持 8 种预设情感类别与固定强度，缺少对情感强度的连续控制，也未验证以效价与唤醒为条件的连续情感表示。研究主要聚焦正面视角生成，虽提及多视角数据具备头部姿态控制可能，但端到端姿态生成与多视角联合优化均未解决。未来工作设想借鉴连续情感合成思路超越八类限制，并借鉴可驱动高斯头像思路将姿态作为可学习参数联合优化，所给材料中未见对应实验与实现细节。

训练使用高清说话人数据集与情感说话人数据集，泛化在另一情感视听数据集上验证。情感数据集包含 60 名演员以 8 种情感、3 种强度说话，高清数据集包含 362 段不同高清视频，分辨率多为 720p 至 1080p。低质量模糊视频经图像质量评估方法过滤。跨数据集验证集仅含正面视角的 24 名演员、8 种情感与 2 种强度。每次评估从测试集随机抽取 30 段视频，情感准确率仅在有标注的情感集上报告。

视觉质量以 SSIM 与 FID 衡量，口型同步以同步置信分数衡量，时序连贯以 FVD 衡量，情感准确率经帧注意力网络聚合后分类。该网络先提取帧级特征并生成注意力权重，再聚合成视频级表示后在 8 个情感类别上分类。由于高清集缺少情感标注，该指标仅在情感集上报告。比较时须在同一划分、同一指标下写明双方模型名与数值，方向不同的指标不可混淆，多因素同变不作单项归因。

在条件构建上，音频分支承担口型同步与语音韵律约束，文本分支承担消解情感歧义，两者分工互补而非相互替代。文本特征先经线性变换与词元平均池化，再按可学习权重 \(\lambda\) 与音频特征相加，形成多模态条件嵌入并注入去噪网络编码器多层，在迭代去噪全程协同控制情感表达。该过程属于特征融合而非跨库检索，未涉及从外部库中召回样本。该权重 \(\lambda\) 初始取值为 0.3，质量过滤要求相似度大于或等于 \(\tau\) 才保留，\(\tau\) 取值为 0.8，取等时保留。

#### 权衡与复现前提

工程选型上，质量过滤要求相似度大于或等于 0.8 才保留样本，虽使融合条件更干净，但可能剔除难例而影响覆盖度，阈值取等时保留的边界需严格保持。损失权重跨越两个数量级，时序表示对齐权重为 10 而同步权重为 0.05，平衡点依赖经验。消融显示时空方向注意力与时间帧图推理联用时常出现保真或连贯回升，表明细粒度对应依赖的高频变化与帧图强制的帧间平滑存在表征不兼容。

单用时间帧图推理常得更优时序连贯，单用条带注意力常得更优同步，二者联用需按保真、同步与连贯的优先级取舍，不可将合并趋势写成逐组最优，也不可把多因素同变简单归因于单一模块。复现前提方面，预处理已披露场景检测切分、5 秒段、25 FPS、256×256 人脸与 16 kHz 音频，以及推理采用 20 步确定性采样，但优化器、学习率、批量大小、训练步数、硬件型号数量、延迟与显存均原文未披露。

训练目标与推理方向须分开理解，训练以噪声预测、同步约束、感知细节与时序表示对齐四项损失联合优化，权重依次为 1、0.05、0.1 与 10，推理则从多步扩散后的隐噪声出发经 20 步确定性采样逐步去噪生成。为使噪声空间预测可接受图像空间监督，方法由当前含噪隐变量 \(z_{t}\) 经一步反演估计干净隐变量，再经解码器重建图像并取连续 16 帧与对应音频段送入同步约束，该一步运算只为构造可微同步信号，并不执行完整逆扩散。

本轮未发现来源绑定且完成验证的资源，不可声称代码、权重或数据已公开，系统是否可直接运行无从确认。附录须有可见原文，未见时如实说明，所给材料未见附录。选型时应如实考虑上述类别限制、视角限制与权衡代价，避免把合并趋势误读为逐组最优，也避免为未展示的表行与参数做猜补。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频统一降采样至 25 FPS，人脸经仿射对齐裁剪为 256×256，原始视频按场景切分为 5 秒段，音频重采样至 16 kHz，推理采用 20 步 DDIM 采样，条带长度 K 与通道数等原文未披露
- **训练与评测数据**：训练集为 HDTF 的 362 段 720p 至 1080p 视频与 MEAD 的 60 位演员 8 种情感 3 种强度视频，经 HyperIQA 过滤低质量片段，泛化评测在 RAVDESS 的 24 位演员 8 种情感 2 种强度正面视角视频上进行，评测时从测试集随机取 30 段视频，划分细节原文未披露
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量、训练步数与整批耗时，仅披露推理侧采用 20 步 DDIM 采样，无单条延迟与显存数据
- **核心超参数与配置**：文本音频融合可学习权重初值 0.3，质量过滤阈值 0.8，损失权重分别为 1、0.05、0.1 与 10，同步损失取 16 帧连续窗，优化器、学习率与批量大小原文未披露
- **推理速度与部署开销**：推理采用 20 步 DDIM 采样生成最终结果，原文未披露实时率、延迟、吞吐与显存占用，未区分整批耗时与单条时延
- **开源产物与协议状态**：本轮未发现来源绑定且完成验证的资源，不可声称代码、权重或数据已公开，是否可直接运行无从确认，演示链接原文未给出
- **附录与补充材料要点**：所给材料未见附录，未见补充实验、证明或超参细节

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MEAD 上 FID 41.81 低于赵等 42.05、FVD 265.082 低于 274.013、Accemo 46.67% 高于 45.11% 为所列最优。

- 核心优势：HDTF 上 Syncconf 9.04 高于 LatentSync 8.91 且 FVD 312.347 低于赵等 315.236，并以 8 组直接消融隔离单模块贡献。

- 主要短板：HDTF 上 FID 29.91 远高于赵等 23.27 且 SSIM 0.8639 仅居第三，MEAD 的 SSIM 0.8576 次于 Wav2Lip 0.8855 存在明显短板。

- 主要短板：STDA 与 TFRM 合用时 MEAD 的 FID 从 44.12 恶化至 52.20，全模块 FVD 265.082 次于单 TFRM 262.353 存在对齐平滑权衡。

- 主要短板：测试各仅 30 视频无置信区间且无人工 MOS，Accemo 依赖分类器，RAVDESS 仅定性，未披露硬件 RTF 与训练配置。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
