---
title: "RenderSync: Streaming FLAME-to-Gaussian Avatars with Renderer-Guided Audio-Driven Motion"
date: 2026-12-30
draft: false
tags: [语音驱动人像视频生成, 多模态学习, Transformer, 流式处理, 实时处理]
categories: [论文速递]
description: "RenderSync 用两阶段流式框架把音频先映射为显式 FLAME 运动，再由冻结单图 3DGS 渲染器监督残差细化；它在单张 RTX 4090 上实时运行，以同步指标显著改善换取对冻结渲染器、外部相机和有限前瞻的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.42936"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "RenderSync：显式 FLAME 运动与渲染器反馈支撑的流式音频人脸动画"
paper_digest_original_title: "RenderSync: Streaming FLAME-to-Gaussian Avatars with Renderer-Guided Audio-Driven Motion"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.42936v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.42936v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.42936v1.pdf"
paper_digest_version_manifest_sha256: "dcc9418d675cd488a81aebc0e5c97507dd8f10dee183fd719c23a134ae5f214f"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "RenderSync 用两阶段流式框架把音频先映射为显式 FLAME 运动，再由冻结单图 3DGS 渲染器监督残差细化；它在单张 RTX 4090 上实时运行，以同步指标显著改善换取对冻结渲染器、外部相机和有限前瞻的依赖。"
paper_digest_reader_sections: [{"heading":"流式音频驱动人脸动画为何同时受口型歧义与传输延迟约束","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段解耦：显式 FLAME 运动与渲染器引导残差","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒音频到 25 帧 FLAME 的完整数据流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练、损失权重与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自驱动重建、口型裁切与流式效率的实际胜负","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示的互补监督与前瞻换来的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"方法边界、未验证条件与复现所需前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mu-Ruei Tseng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Samir Patro"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xin Li"}]
paper_digest_abstract_sha256: "f9ffd48617d7ef944d8e92bd5de493fb36dc867699e154ea01898cfb957bbbba"
paper_digest_sidecars: {"citation.bib":{"sha256":"6f8800e1854770c4f3e57b4110719b3e05e6e60043423778387b5dfafe04f772","url":"/audio-research-portal/client/papers/2026-12-30/2612-42936/citation.bib"},"citation.json":{"sha256":"7f55998bbbf466b7e1de5f1106638c84befd02c3db377a7e7c9747e4b6d3a253","url":"/audio-research-portal/client/papers/2026-12-30/2612-42936/citation.json"},"citation.ris":{"sha256":"9a9ef1de1dabc066072430c8ce57f5b2eca36500598268fe64d4026f041657ee","url":"/audio-research-portal/client/papers/2026-12-30/2612-42936/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ae1639fbe56ad49e5e40a76dbaa7ebf5b60f8500ead3ddf67aace153531409f9","url":"/audio-research-portal/client/papers/2026-12-30/2612-42936/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "82513c58ab7113ee23c9a5268311f9890daea9616bc254318a2fd345c87a7389"
paper_digest_api_reader_plan_sha256: "58218437ed9bd4fd1701bc62861681927b30fdb58f9164ec939c6be1537b6b19"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7eab54db1539240061feb42a485ecec703a5807c42e2aa2fc39f264db6c752b2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fb02d446587ee91b51f73a2556ef187fc69ddfa638966223d0789045d2fc267b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "53a3196dd6732b4f0dcdbf5978b1c2060a55ed2da2c6a98d0d6bd3a9f5953d3d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "04c7edd2e8cd5c4c7759c81a51046818511e9bf5d5d5e2f36cd569e0ed986c91"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 RenderSync：显式 FLAME 运动与渲染器反馈支撑的流式音频人脸动画

> 英文题目：*[RenderSync: Streaming FLAME-to-Gaussian Avatars with Renderer-Guided Audio-Driven Motion](https://arxiv.org/abs/2612.42936v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Mu-Ruei Tseng：机构信息未能从 arXiv PDF 文本可靠映射
- Samir Patro：机构信息未能从 arXiv PDF 文本可靠映射
- Xin Li：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 语音驱动人像动画需要把 16 kHz 语音流与单张参考图变成连续人脸视频，但音频到口型是一对多映射，交互场景还要求因果或有限前视处理并压低时延。FLAME 以表情、下颌和眼姿态参数提供可复用的显式三维运动接口，然而许多三维高斯方法按目标人物训练头像，难以即时换人。仅用追踪参数监督时，嘴与下颌处的微小运动误差可能在渲染后放大；现有流式方法则多在隐式或二维运动空间工作，难以兼顾统一几何接口、渲染反馈和低时延。

**核心方案：** RenderSync 把运动预测与身份渲染分开，音频侧输出 FLAME 参数，渲染侧使用冻结的单图条件化三维高斯溅射（3DGS）头像，系统也不预测相机或头部转动。预训练内容编码器以 20 ms 帧率产生 512 维语音特征，流式运动核心经总数为 5 层、4 个注意力头的因果 Transformer 汇集左侧上下文，再由核长 3、步幅 2 的时间卷积把 50 Hz 降到 25 Hz，分别回归表情、下颌和眼姿态；前视可取 0、80 或 200 ms。音视频同步模块（AVSM）以粗 FLAME 运动为查询、以截至当前帧的过去 200 ms 音频特征为键和值，经交叉注意力预测参数残差，该历史窗口不构成未来音频前视。AVSM 在训练时由冻结渲染器在真值相机下生成帧，并受固定同步网络的同步损失和 alpha 掩膜重建损失监督；推理时无需按身份微调。

**关键结果：** 在 TalkVid 英语数据上训练并在 FaceForensics++ 上做自我驱动测试时，默认 200 ms 前视完整模型的 SyncNet 置信度 LSE-C 为 8.59、距离 LSE-D 为 6.83；不使用 AVSM 时为 4.38 和 10.31。其同步分数优于定量比较中的 SadTalker（7.83/7.36）和 Ditto（7.16/8.18），但默认正面相机下全帧峰值信噪比（PSNR）17.18、结构相似度（SSIM）0.68 和学习感知图像块相似度（LPIPS）0.30，均不及两个基线。对齐口部区域后，完整模型 PSNR 20.96 略高于 Ditto 的 20.94，却仍低于 SadTalker 的 21.79，SSIM 与 LPIPS 也落后两者。使用真值相机变换（即头部姿态）和眼姿态的诊断设置把全帧 PSNR 提升到 24.07，但论文注明该行不参与排名。单张 RTX 4090 上，0、80、200 ms 前视的端到端时延为 72、154、272 ms，实时因子（RTF，处理时间与音频时长之比，越低越好）为 0.79、0.80、0.80；Ditto 为 982 ms 和 0.68，SadTalker 仅离线运行且 RTF 为 2.35。

**适用边界与导览：** 量化证据集中于同一目标视频原声驱动的重建，跨音频生成与多视角渲染只有定性图示，正文也没有人工自然度或身份保持主观评测。质量还受冻结的单图条件化渲染器及其伪影、追踪伪真值限制，完全闭唇和圆唇等细口型仍被作者列为难点，默认接口不生成头部转动。阅读时应分别判断默认可部署结果与真值姿态诊断结果，并注意 AVSM 训练使用真值相机、默认推理使用正面相机这一未单独量化的差异。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 流式音频驱动人脸动画为何同时受口型歧义与传输延迟约束

语音驱动数字人要在只看语音与一张参考图的条件下，持续生成与发音同步、几何稳定的面部动画。输入是音频波形 \(a\) 与参考肖像 \(v\)，输出是随时间变化的人脸图像序列。交互应用要求音频按块到达时就能出帧，模型只能使用已经收到的声音和有限的前瞻窗口；本文把处理步长设为 40 ms，把候选前瞻设为 0、80、200 ms，并明确区分前瞻与用于同步判别的历史窗口。

难点首先来自声学到口型的歧义。同一音素可对应多种唇形、下颌和眼睑组合，相邻音素还会通过协同发音改变同一时刻的几何；在缺乏未来上下文时，这种一对多映射更难稳定。其次，训练标签常来自视频跟踪得到的 FLAME 伪真值，带有抖动和口型估计误差，而参数空间中的小误差经渲染后可能在嘴唇与下颌处放大，所以参数监督需要与视觉同步监督配合。

现有路线在表示上分成两类。隐式路线把运动编码进潜在空间或扩散模型，再解码成二维视频，视觉质量高，运动接口却与特定解码器高度耦合，跨渲染管线复用受限；直接驱动高斯点或高斯平面的路线又把运动与某个渲染器绑在一起。显式 FLAME 路线保留可解释的三维控制接口，同时还需处理流式因果、跨身份复用和渲染结果反馈。下面先列 3 种隐式路线的共同结构。

| Method | Input | Motion / geometry space | Renderer | Parametric motion | Streaming |
| --- | --- | --- | --- | --- | --- |
| VASA-1 [23] | audio + img | latent face code (DiT) | 2D video | – | ✓ |
| Ditto [13] | audio + img | reenactment motion code (DiT) | 2D video | – | ✓ |
| OmniTalker [22] | text + vid | blendshape-based motion + DiT | 2D video | – | ✓ |

这 3 种模型都标为流式，但运动位于潜在人脸编码、重演运动编码或混合形状加扩散结构中，渲染结果是二维视频，参数化运动一栏均为“–”。本表聚焦其中 3 种隐式路线；原文完整 Table 1 另含直接驱动 3DGS、基于 FLAME 的路线及本文方法。这里只说明隐式路线的表示特点，为后续比较提供参照。

### 两阶段解耦：显式 FLAME 运动与渲染器引导残差

RenderSync 把运动预测与图像渲染拆开。流式音频到 FLAME 模块（SA2F）把音频块映射为初始的面部运动序列，包含表情、下颌姿态和眼部姿态；视听同步模块（AVSM）再在相同参数空间中预测残差，修正嘴唇和下颌。冻结的单参考图三维高斯泼溅（3DGS）渲染器接收修正后的 FLAME 参数、参考肖像与外部相机变换，生成最终帧。

这种分工保留了显式几何接口。音频模块的输出聚焦表情、下颌与眼部姿态，整头姿态与相机由外部给定；推理默认采用中性正面相机，也可把相机交给用户实现自由视角。身份外观由参考图与冻结渲染器承担，SA2F 与 AVSM 在跨身份使用时保持固定参数，因此同一套运动模块可跨身份复用。外部相机与参考图因此仍是必需输入，音频负责驱动面部表情与口型。

整体结构把训练监督、运动预测、残差细化与推理路径放在同一张流程图中，便于对齐各模块的输入输出。

![原论文 Figure 1：Overview of the proposed streaming audio-driven face animation framework (RenderSync).](/audio-research-portal/images/papers/2612.42936/figure-1-3125b83d71c2c899.png)

*论文图 1：流式音频到 FLAME 运动与渲染器引导残差细化的两阶段结构，右侧为推理路径（原论文 Figure 1）。*

图左侧先由 3DMM 跟踪器从视频得到 FLAME 伪真值，并以参数监督训练 SA2F；音频经内容编码器与流式运动核心后分成表情、姿态两条预测支路。下侧 AVSM 把粗运动作为查询，与过去 200 ms 的音频特征做交叉注意力，输出残差并与粗运动相加；右侧推理由音频和参考图出发，经同一冻结渲染器出帧。

### 从 1 秒音频到 25 帧 FLAME 的完整数据流

#### 1 秒音频到 25 帧运动的主干路径

用 1 秒、16 kHz 音频做一个贯穿全节的算例：输入共有 16,000 个采样点，推理按 40 ms 分块送入，每块 640 个采样点。预训练内容编码器把波形变为 50 Hz 的帧级表示，每帧 512 维，因此在理想稳态下 1 秒对应约 50 帧，张量可记为 \(50\times512\)。边界填充与内部缓冲细节属于原文展开范围之外，这里的帧数用于说明量级。

内容编码器含一维卷积、多头自注意力与向量量化瓶颈；为限制显存和延迟，其自注意力键值缓存固定为 2 秒。流式运动核心（StreamingMotionCore）先用线性层把 512 维投到 256 维，再经层数依次为 2、2、1 的 3 个流式 Transformer 阶段，每层 4 个注意力头，只允许有界左向上下文，并用旋转位置编码（RoPE）标记时间顺序。最终隐藏态投影并归一化后送入预测头；逐层窗口与最终回归维度属于当前可核对范围之外的实现细节。

随后，核大小为 3、步长为 2 的一维时间卷积把 50 Hz 特征降到 25 Hz，理想算例中序列变为 25 帧。三个轻量回归分支分别给表情 \(\hat{ψ}_t\)、下颌姿态 \(\hat{θ}^{jaw}_t\) 与眼姿态 \(\hat{θ}^{eye}_t\)，拼成每帧 FLAME 预测；身份形状 \(β\) 由跟踪标签给定，音频分支负责表情与姿态。若延迟 \(d\) 帧输出，则第 \(t\) 帧会在收到截至第 \(t+d\) 帧的音频后生成，\(d\) 取 0、2、5 在 25 Hz 下对应 0、80、200 ms 的前瞻，\(d=0\) 为严格因果。最终 25 帧修正参数与参考肖像送入冻结渲染器；训练和评测的人脸视频裁成 \(512\times512\)，各 FLAME 分量维度与渲染器每帧内部高斯数属于原文披露范围之外。

#### 残差细化如何使用当前帧之前的音频

AVSM 以局部残差方式细化整段运动：把 SA2F 的初始 FLAME 轨迹投影成潜在查询序列，把预训练音频内容特征作为键和值，经若干交叉注意力层、前馈网络与层归一化后，投影出表情和姿态的残差 \(Δψ_t\)、\(Δθ_t\)，再与粗预测相加得到修正参数。训练时从 3 秒窗口中随机选连续 5 帧，即 200 ms，渲染后送给固定同步网络；推理时窗口以当前输出帧为右端，只包含过去的 200 ms 音频。该 200 ms 对应同步监督所需的历史窗，未来音频的前瞻由 SA2F 的配置单独控制。

这样设计后，残差模块只改变 FLAME 运动并保持渲染器参数固定，视觉同步损失可以沿渲染帧进入残差预测，同时仍输出可复用的几何参数。推理时 AVSM 只读取截至当前输出帧的过去音频；相机仅决定渲染视角，并由外部给定。由于粗运动、音频特征和残差都对应同一时间索引，该模块可理解为在显式运动轨迹上做局部时间对齐，渲染后的像素由冻结渲染器生成。

### 两阶段训练、损失权重与冻结边界

#### 参数监督和渲染反馈分别约束什么

第一阶段只训练 SA2F，用跟踪得到的 FLAME 伪真值做逐帧 \(\ell_1\) 重建损失，使预测的 \(\hat m_t\) 接近真值 \(m^*_t\)。此时监督完全来自参数空间，嘴唇与下颌等视觉敏感区域的误差权重由第二阶段的渲染反馈补足。第二阶段冻结已训练好的 SA2F 与渲染器，只训练 AVSM；给定修正后的参数、参考肖像与目标帧的 \(3\times4\) 相机变换 \(c^*_t\)，渲染器产生 \(\tilde I_t\)。使用真值相机是为了减少视角差异，让图像级监督集中于面部运动本身。

同步损失写成 \(1-S(V,A)\)，其中 \(S\) 是预训练后冻结的 Wav2Lip 式同步判别网络，训练数据来自 LRS2；该网络只在训练时计算损失，推理阶段仅运行 SA2F、AVSM 与渲染器。掩码重建损失用渲染器给出的 \(α\) 蒙版对渲染帧与真值帧差值的平方加权，使误差主要作用于化身区域而少受背景影响。总目标中同步损失权重取 1、掩码损失权重取 700。冻结边界覆盖渲染器、同步判别网络以及第二阶段的 SA2F；内容编码器是否参与梯度更新属于原文说明范围之外。

#### 数据、优化设置与推理调度

训练数据来自只保留英语视频的 TalkVid，按说话人划分成 509/56/63 位受试者、5,678/606/620 个片段、39.0/5.7/4.2 小时。SA2F 使用 3 秒、即 48,000 个采样点的音频段；AVSM 也取 3 秒上下文，再随机挑 5 帧细化。3DMM 跟踪器来自 GAGAvatar，输出逐帧 FLAME 参数、相机变换与裁成 \(512\times512\) 的人脸视频；帧率重采样为 25 Hz，音频为 16 kHz。训练时参考图取视频中第一张可用人脸，评测则按头部可见性、头姿、睁眼程度、闭口程度和清晰度自动选择，所有方法共用同一参考图。

缺失人脸的帧在预处理时按相邻有效帧线性插值，跟踪参数和相机还做时间平滑；推理阶段保持原始预测序列，逐帧输出以维持流式因果性。两阶段均用 AdamW，学习率 \(1\times10^{-4}\)，权重衰减 \(1\times10^{-2}\)，训练使用 2 张 NVIDIA RTX 4090。批大小、训练步数、轮数、总参数量与训练时长属于已披露范围之外的训练细节。部署时音频每 40 ms 到达一次并输出一帧；延迟从该音频块到达计到渲染帧输出，包含 40 ms 块时长、前瞻与全部计算，RTF 按处理时间除以输出音频时长计算。

### 自驱动重建、口型裁切与流式效率的实际胜负

#### 评测口径与全帧重建

定量评测在 FaceForensics++ 的自驱动设置中进行，即用目标视频原始语音驱动，并与成对真值帧比较；跨音频和多视角只有定性结果。视觉指标为峰值信噪比（PSNR）、结构相似性（SSIM）与学习感知图像块相似度（LPIPS），均用 AlexNet 骨干计算 LPIPS；PSNR、SSIM 越高越好，LPIPS 越低越好。同步指标采用 SyncNet 的 LSE-C 与 LSE-D，前者越高越好，后者越低越好，且该 SyncNet 与训练 AVSM 的同步网络是不同模型。Ditto 为流式二维扩散基线，SadTalker 需整段音频离线处理；GaussianTalker 和 GaussianHeadTalk 因需要目标人物视频构造个体化高斯化身，被排除在定量表之外，本文只用一张参考图且不做个体训练。

全帧结果首先暴露姿态问题。SadTalker 的 PSNR、SSIM、LPIPS 为 19.14、0.72、0.22，Ditto 为 19.09、0.72、0.22；本文默认正面相机输出为 17.18、0.68、0.30，重建三项低于两条基线。原因在于默认模式固定视角，而基线自行产生构图与头动，像素对齐会受头部和视线差异影响。同步方面，SadTalker 的 LSE-C、LSE-D 为 7.83、7.36，Ditto 为 7.16、8.18；本文加入 AVSM 后为 8.59、6.83，较同一粗运动版本的 4.38、10.31 明显改善，同时全帧 PSNR 从 17.22 小幅降到 17.18，SSIM 与 LPIPS 保持不变。本文在所列方法中取得最高 LSE-C 与最低 LSE-D。

若诊断性地把真值相机与跟踪得到的眼姿态放入渲染器，本文全帧 PSNR、SSIM、LPIPS 变为 24.07、0.83、0.14，LSE-C、LSE-D 为 8.11、7.06；同条件去掉 AVSM 时为 23.65、0.83、0.14 与 4.16、10.13。这个诊断说明大量重建误差来自头姿与视线差异，而不是语音驱动的嘴部运动；该设置用于诊断姿态影响，正式排名仍以默认设置为准。

#### 口型裁切结果与定性对照

为降低构图影响，原文检测 68 个面部关键点，用眼睛和鼻子拟合相似变换，将每个视频包括真值在内的每一帧都对齐到该片段真值的中位人脸，再裁取同一嘴部区域。该处理补偿头位、尺度和平面内旋转；平面外头部转动仍会带来残差，因此又加入真值头姿与眼姿的诊断设置。下面保留完整嘴部指标矩阵；原表头把 PSNR 与 SSIM 合并在同一单元格，并保留一个空表头单元格，列名按原样呈现。表中两行真值姿态诊断仅用于诊断，正式方法排名取前四行默认设置。

| Method | PSNR↑SSIM↑ |  | LPIPS↓ |
| --- | --- | --- | --- |
| SadTalker | 21.79 | 0.72 | 0.14 |
| Ditto | 20.94 | 0.70 | 0.15 |
| Ours (-AVSM) | 20.66 | 0.68 | 0.17 |
| Ours | 20.96 | 0.69 | 0.17 |
| +GT pose (-AVSM) | 23.74 | 0.77 | 0.13 |
| +GT pose | 23.89 | 0.77 | 0.12 |

在默认比较行中，SadTalker 为 PSNR 21.79、SSIM 0.72、LPIPS 0.14，Ditto 为 20.94、0.70、0.15，本文完整模型为 20.96、0.69、0.17；因此本文嘴部 PSNR 略高于 Ditto，SSIM 数值低于这两条基线，LPIPS 数值高于两者，后两项仍逊于 Ditto 与 SadTalker。AVSM 相对去 AVSM 版本把 PSNR 20.66 提到 20.96、SSIM 从 0.68 提到 0.69，LPIPS 保持 0.17，其中 PSNR 与 SSIM 提升、LPIPS 持平。带真值姿态的诊断完整版本达到 PSNR 23.89、SSIM 0.77、LPIPS 0.12，用于验证姿态影响，正式排名按默认设置。

除数值外，原文给出两个测试样本的定性对照，用参考图、真值、SadTalker、Ditto 与本文结果并列展示。

![原论文 Figure 3：Qualitative comparison on two test samples.](/audio-research-portal/images/papers/2612.42936/figure-3-d53844011fd2a52f.png)

*论文图 3：两个测试样本的参考图、真值以及 SadTalker、Ditto 与本文的定性对照（原论文 Figure 3）。*

两组样本中，真值保留原视频场景与非固定构图，而本文默认以正面相机在黑背景上渲染，基线也有各自的裁切与背景；因此适合比较嘴张合与身份保持，构图差异只作为显示设置解读。上述图像支持定性观察；跨音频与跨视点的配对定量真值属于原文范围之外。

#### 流式延迟、实时因子与多视角边界

流式指标在一张 RTX 4090、25 Hz 输出设置下测量。延迟取从某一帧音频到达至该帧渲染输出的 p95，包含 40 ms 音频块、前瞻和多步计算；RTF 是总处理时间除以音频时长，越低表示越快。下表同时给出前瞻、计算与总延迟，以及带渲染的 RTF。

| Method | Latency (ms) ↓ LA | Latency (ms) ↓ Compute | Total | RTF ↓ Motion | RTF ↓ +Render |
| --- | --- | --- | --- | --- | --- |
| SadTalker |  | offline |  | 0.032 | 2.35 |
| Ditto | 480–840 | – | 982 | – | 0.68 |
| Ours (LA 0) | 0 | 31.6 | 72 | 0.41 | 0.79 |
| Ours (LA 80) | 80 | 32.5 | 154 | 0.42 | 0.80 |
| Ours (LA 200) | 200 | 31.8 | 272 | 0.42 | 0.80 |

本文在前瞻 0、80、200 ms 时总延迟分别为 72、154、272 ms，带渲染 RTF 为 0.79、0.80、0.80，均满足 RTF ≤0.80。Ditto 的带渲染 RTF 0.68 更低，即吞吐更快，但每 10 帧成批生成并等待后续音频，使总延迟达到 982 ms；SadTalker 离线运行，带渲染 RTF 为 2.35。计算拆解中 AVSM 约 2.1 ms，说明细化换来的同步提升只增加很小单步开销。

多视角示例使用同一参考肖像和同一段预测 FLAME 轨迹，只改变交给冻结渲染器的外部相机。

![原论文 Figure 4：Multi-view synthesis results generated from a single reference portrait.](/audio-research-portal/images/papers/2612.42936/figure-4-0e69a4faafe03950.png)

*论文图 4：同一参考肖像与同一预测运动在多个外部相机视角下的渲染示例（原论文 Figure 4）。*

同一说话运动在仰视、平视和侧视等方向都能出图，说明相机视角与音频运动解耦；FaceForensics++ 的同步多视角真值缺位，因此原文采用定性展示，新视角下的 PSNR、SSIM、同步分数以及遮挡区域效果仍需相应多视角数据验证。

### 消融揭示的互补监督与前瞻换来的代价

#### 损失拆解与直接微调

消融固定 SA2F 采用 200 ms 前瞻，所有变体从同一预训练 SA2F 初始化；直接微调 SA2F 的变体使用与 AVSM 相同的数据、损失和训练日程。下表只在 FaceForensics++ 的正面相机设置下比较同步与嘴部指标。

| Variant | LSE-C↑ | LSE-D↓ | Mouth region PSNR↑ | Mouth region SSIM↑ | Mouth region LPIPS↓ |
| --- | --- | --- | --- | --- | --- |
| SA2F only (-AVSM) | 4.38 | 10.31 | 20.66 | 0.68 | 0.17 |
| Fine-tune SA2F (no AVSM) | 8.22 | 7.28 | 20.78 | 0.69 | 0.18 |
| AVSM w/o Lsync | 2.50 | 13.35 | 20.78 | 0.69 | 0.19 |
| AVSM w/o Lmask | 8.64 | 7.42 | 20.20 | 0.66 | 0.19 |
| Full (Ours) | 8.59 | 6.83 | 20.96 | 0.69 | 0.17 |

去掉同步损失后，LSE-C 从 8.59 降到 2.50、LSE-D 从 6.83 升到 13.35，甚至比只用 SA2F 的数值更差；说明显式音画同步监督是残差模块有效的关键。去掉掩码重建损失时，LSE-C 为 8.64，略高于完整模型的 8.59，这是表中一个明确例外；但该变体的 LSE-D 7.42 差于 6.83，嘴部 PSNR 20.20、SSIM 0.66、LPIPS 0.19 也都差于完整模型的 20.96、0.69、0.17。因此掩码损失的主要收益体现在口型区域重建与同步距离；LSE-C 的单项高点可由同步损失单独达成。

与直接用同样损失微调 SA2F 的 8.22、7.28、20.78、0.69、0.18 相比，完整残差模型在 LSE-C、LSE-D、嘴部 PSNR 和 LPIPS 上更好，SSIM 同为 0.69；这说明把粗运动预测与渲染器引导的残差细化分开有收益，整体上残差分支在多数指标上占优。最初只用参数监督的 SA2F 嘴部 LPIPS 为 0.17，与完整模型相同，LSE-C 4.38、LSE-D 10.31 明显较差，说明单靠参数损失只能获得较弱的视觉同步，后续渲染反馈与同步监督带来主要提升。

#### 前瞻的同步、平滑与延迟代价

前瞻作用于 SA2F 可用的未来音频量；AVSM 的历史窗固定为过去 200 ms。原文的前瞻扫描还显示，仅用 SA2F 时 0、80、200 ms 的 LSE-C 分别为 3.57、4.85、4.38；加上 AVSM 后为 8.04、9.02、8.59，三个取值均高于仅用 SA2F 的任何前瞻配置。80 ms 的前瞻取得扫描中最高的 LSE-C 9.02 和最低的 LSE-D 6.60；200 ms 的 LSE-C、LSE-D 分别为 8.59、6.83，同步略逊于 80 ms，却把颌部运动加速度相对真值的抖动从 1.41 降到 1.30。

抖动的定义是本文预测的 FLAME 下颌姿态加速度除以真值跟踪的加速度，1 为真值，大于 1 表示更抖，小于 1 表示过度平滑。加 AVSM 后 0、80、200 ms 的抖动分别为 1.73、1.41、1.30，随前瞻增长而更接近 1，三个取值都高于真值；仅用 SA2F 时对应 0.64、0.45、0.31，均低于真值。也就是说，同步细化改善了音画对应，却带来比真值更抖的运动，而较长前瞻缓和了这一代价；更平滑与最高同步分别属于不同选择。

延迟方面，加入 AVSM 相对同前瞻的仅用 SA2F 配置只增加约 2 至 3 ms，因此主要延迟代价来自等待未来音频本身，残差模块只占很小部分。论文默认取 200 ms，以换取较平滑的运动，同时把 80 ms 作为更低延迟选项；原文对这些消融只报告点值，随机种子、方差与置信区间留待补充，微小差距的统计显著性需要相应证据。

### 方法边界、未验证条件与复现所需前提

#### 几何与感知边界

最终画质受冻结单参考图渲染器上限约束，渲染器本身的纹理、遮挡和身份保持伪影会直接传入输出；AVSM 只能在 FLAME 空间中修正运动，不能修复渲染器缺陷。框架不显式建模整头运动或细粒度视线，音频只驱动表情、下颌与眼部姿态，头姿和相机由外部给定。训练监督还依赖视频跟踪得到的伪真值，跟踪噪声与时间抖动可能被 SA2F 学会，尽管第二阶段可用渲染反馈部分重排口型，却未消除标签噪声。

同步指标高也不等于所有口型准确。论文明确指出完全闭唇与圆唇等细粒度嘴形仍难处理，LSE-C、LSE-D 不能完整覆盖这些几何差异；AVSM 使用的是过去 200 ms 的音频窗口，不能替代 SA2F 的未来前瞻，而默认前瞻又会带来响应延迟。更长历史能提供多少帮助、是否需音素级监督，原文留作未来工作，没有实证。

训练与推理的时间条件也需要分开理解。训练 AVSM 时，冻结后的 SA2F 接收 3 秒音频片段提供上下文，再随机抽取连续 5 帧（200 ms）窗口执行残差修正、渲染和同步监督；为减少相机视角误差，该阶段使用目标帧的真值相机变换。推理时并不读取未来整段，AVSM 只回看截至当前输出帧的 200 ms 音频，SA2F 最多使用配置的前瞻音频；默认采用中性正面相机，用户也可从外部指定视角。

#### 评测范围与交付状态

定量结果主要是自驱动重建，跨音频生成与多视角渲染只有定性图；后者缺同步多视角真值，前者也未报告与配对目标的统一自动分数。训练、验证和测试按受试者互不重叠划分，分别包含 509/56/63 名受试者、5,678/606/620 个片段和 39.0/5.7/4.2 小时，定量评测在 FaceForensics++ 上完成。预处理会用相邻有效帧线性插值缺失人脸帧，并对跟踪参数和相机变换做时间平滑，流式推理阶段则不施加时间平滑。

全文没有人工主观评测，也没有给出方差、置信区间、多次随机种子或参与人数，因此音画自然度、身份保持和口型可懂度只能由自动指标间接支持。训练集只保留英语 TalkVid，跨语种与更长对话的流式稳定性未验证。

复现还需区分代码、权重与可运行系统三件事。原文文字称代码和视频演示有项目页面，但现有来源证据尚未确认该页面的作者归属与可用状态，因此不能据此认定代码已公开；原文未见预训练权重下载说明，也不能确认存在可直接运行的完整系统。另有若干规格未披露，包括批大小、训练步数、总参数量、若干层窗口和生成帧的完整内部尺寸，因此仅凭正文不能保证精确复现。

工程上，这个方案适合已有冻结单图 3DGS 渲染器、又希望保留显式 FLAME 控制接口的流式场景。若要极低延迟，可选严格因果或无前瞻配置；此时 AVSM 仍能把 LSE-C 提到 8.04、把 LSE-D 降到 7.57，并优于任何未使用 AVSM 的前瞻配置。若更重视同步，可用 80 ms 前瞻，其加 AVSM 后达到 LSE-C 9.02、LSE-D 6.60；若更重视轨迹平滑，则用 200 ms 默认配置，其抖动指标 1.30 比 80 ms 配置的 1.41 更接近 1。这个选择是同步质量、平滑度与响应延迟之间的权衡，不是单项最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 音频；按 40 ms 块处理，内容编码器输出 50 Hz、512 维特征；渲染为 25 Hz；内容编码器键值缓存固定为 2 秒；AVSM 只使用当前帧之前 200 ms 的音频；前瞻取 0、80、200 ms；默认采用中性正面相机。
- **训练与评测数据**：训练使用只保留英语的 TalkVid，按说话人分为训练、验证、测试 509/56/63 位受试者、5,678/606/620 个片段、39.0/5.7/4.2 小时；评测使用 FaceForensics++ 的自驱动设置，跨音频与多视角仅定性展示。
- **算力与训练耗时**：训练使用 2 张 NVIDIA RTX 4090；推理在一张 RTX 4090 上完成。训练步数、批大小、轮数与总耗时原文未披露。
- **核心超参数与配置**：AdamW，学习率 1×10⁻⁴，权重衰减 1×10⁻²；同步损失权重 1，掩码损失权重 700；内容特征 512 维，运动核心隐藏维度 256，三个变换阶段的层数为 2、2、1，每层 4 个注意力头；输出前瞻 0、2、5 帧；批大小与训练轮数未披露。
- **推理速度与部署开销**：25 Hz 输出，40 ms 音频块；p95 端到端延迟 72、154、272 ms 分别对应前瞻 0、80、200 ms；带渲染 RTF 为 0.79、0.80、0.80；单步计算约 31.6 至 32.5 ms，AVSM 约 2.1 ms，单张 RTX 4090。
- **开源产物与协议状态**：原文声明有代码与视频演示项目页，但未提供可确认的资源归属与可用状态，因而不能认定代码已公开；原文未见预训练权重下载说明，也不能确认存在可直接运行的完整系统。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.42936v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 FaceForensics++自我驱动测试中，AVSM 将 LSE-C 由 4.38 提高到 8.59、LSE-D 由 10.31 降到 6.83，并在 RTX 4090 上测得 72–272 ms 端到端时延与 0.79–0.80 RTF。

- 核心优势：损失消融显示同步损失与 alpha 掩膜重建损失互补：去 L_sync 后 LSE-C/LSE-D 退化到 2.50/13.35，去 L_mask 后口部 PSNR/SSIM 降至 20.20/0.66，而完整模型为 20.96/0.69。

- 核心优势：将流式 FLAME 运动预测与冻结单图 3DGS 渲染解耦，目标身份无需逐人优化，两个运动模块可跨身份复用，形成明确的可复用几何接口。

- 主要短板：默认可部署正面相机下全帧 PSNR 17.18、SSIM 0.68、LPIPS 0.30 均落后 SadTalker 与 Ditto，口部 SSIM 和 LPIPS 也落后两个基线，同步领先不能表述为画质全面领先。

- 主要短板：主定量只覆盖 FaceForensics++自我驱动重建，跨音频与多视角仅定性展示，且无人工自然度或身份保持评测、重复运行方差和显著性检验。

- 主要短板：AVSM 训练使用真值相机而默认推理使用正面相机，诊断行又同时替换头部和眼姿态，未单独控制相机变量或拆分眼姿贡献，训练—推理差异与提升归因仍有缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
