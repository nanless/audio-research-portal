---
title: "MIRAGE: Generative Modeling Beyond Pixels with Any Pretrained Vision Transformers"
date: 2026-12-24
draft: false
tags: [视频生成, 流匹配, 变分自编码器, Transformer, 高效推理]
categories: [论文速递]
description: "MIRAGE 通过冻结预训练编码器与任务头，在压缩的球面乘积潜空间中用流匹配生成任务感知特征，以较小潜变量和采样代价复用多模态输出，但质量受变分自编码器与任务头上限、长序列尺度漂移和有限音频证据约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37440"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MIRAGE：在预训练标记器的任务感知特征空间中生成"
paper_digest_original_title: "MIRAGE: Generative Modeling Beyond Pixels with Any Pretrained Vision Transformers"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37440v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37440v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37440v1.pdf"
paper_digest_version_manifest_sha256: "0cbb32c97627fb0cfc9f3fc56809553e08090b0198fbb6b8785ca69a2e818927"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.vae","label":"变分自编码器"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MIRAGE 通过冻结预训练编码器与任务头，在压缩的球面乘积潜空间中用流匹配生成任务感知特征，以较小潜变量和采样代价复用多模态输出，但质量受变分自编码器与任务头上限、长序列尺度漂移和有限音频证据约束。"
paper_digest_reader_sections: [{"heading":"问题：为什么要生成预训练编码器的任务感知特征","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"整体流水线：从输入到冻结任务头的两阶段生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"关键部件：球面方向、对数半径与因子化注意力","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练与采样：冻结边界、流时间课程和滚动延续","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"深度生成主结果：压缩、质量与采样代价一起看","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长序列与音频迁移：历史条件有效，生成差距仍需正视","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界与复现：哪些收益是任务头带来的，哪些尚未验证","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["EPFL"],"name":"Andrew Bond"},{"affiliations":["Koç University"],"name":"Hakan Çapuk"},{"affiliations":["Koç University"],"name":"Riad Shahbazov"},{"affiliations":["Koç University"],"name":"Sinemis Toktas"},{"affiliations":["Koç University"],"name":"Ilkin Umut Melanlioglu"},{"affiliations":["Hacettepe University"],"name":"Erkut Erdem"},{"affiliations":["Koç University"],"name":"Aykut Erdem"}]
paper_digest_abstract_sha256: "ca490c7830d24f15b00a3b77bbddcca2f0411cb10548f6aa9ffbf04b2c46c01a"
paper_digest_sidecars: {"citation.bib":{"sha256":"9756acf4f013f17faafd2443f70f7b18d0d20b1e97c2b48fd3c1f76a5e112a62","url":"/audio-research-portal/client/papers/2026-12-24/2612-37440/citation.bib"},"citation.json":{"sha256":"1294da2c2ff515127dc25a6d11c018aab85968463ec782c6d9049fb57e38eb13","url":"/audio-research-portal/client/papers/2026-12-24/2612-37440/citation.json"},"citation.ris":{"sha256":"a2858231f9b94ab82d1edfaf4c15ed2a085d07d53348148a9a15d729fcb021c0","url":"/audio-research-portal/client/papers/2026-12-24/2612-37440/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"571ea476cde5fa16cd4d1835207d64c42e184b39fa12a81df4fa5bca759a2180","url":"/audio-research-portal/client/papers/2026-12-24/2612-37440/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "418afdaf8a73dbdab6445f3d69ff5bb1b46c8e61f0220fd0ce7259c29afe8707"
paper_digest_api_reader_plan_sha256: "fd87dc3f0f2b24b10b0fc78bbb4376a68d75b7af7bd2e6479f516d4753598032"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8be628ca0dc77a90af02a44f5842ddb71c128f4ce9bae71ce358f91b74c78d34"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "778e69586fffcfc20abd895f27bbfaab733c1e1683e5fd1c5ab59903fee061d6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "52ecaf2f387793f42ed815f9cdaa5cedbbebb0392bd751004ed95fbf0c723878"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f6c1cdd7e9925e6f6ef3d7d4f1e89a8f57cd7d7cbd83dd6cb4cc95df373e1a6b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MIRAGE：在预训练标记器的任务感知特征空间中生成

> 英文题目：*[MIRAGE: Generative Modeling Beyond Pixels with Any Pretrained Vision Transformers](https://arxiv.org/abs/2612.37440v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 7.4/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 3.5/10 | 开源 1.5/10 | 可复现 8.2/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Andrew Bond：EPFL
- Hakan Çapuk：Koç University
- Riad Shahbazov：Koç University
- Sinemis Toktas：Koç University
- Ilkin Umut Melanlioglu：Koç University
- Erkut Erdem：Hacettepe University
- Aykut Erdem：Koç University

## 📌 核心摘要

**问题与瓶颈：** 预训练视觉 Transformer 的共享特征可经现成任务头解码为深度、相机位姿和三维点图，但既有表征对齐（REPA）路线主要把预训练特征用作像素生成的辅助监督，表征自编码器（RAE）虽直接在编码器特征上生成，却面向像素解码，未利用这些几何任务头。以 PAGE-4D 为例，原始每个令牌达 8192 通道；普通欧氏直线流还会让受球面约束的方向偏离变分自编码器（VAE）可处理的流形，而只保留方向又会丢失尺度信息。

**核心思路与方法架构：** MIRAGE 的思路是冻结预训练编码器及其任务头，只学习并生成令牌空间中的紧凑潜表示，再由原有任务头直接解码。混合 VAE 将每个令牌拆成 16 个球面方向和正半径，方向采用幂球面后验、半径在对数空间建模；生成阶段的方向流沿球面最短弧插值，半径在对数空间作欧氏输运。条件由 CLIP-L、T5-large 文本编码与 DINOv2 首帧参考三路组成，自表示对齐（self-REPA）把扩散 Transformer（DiT）第 5 块特征对齐到目标编码器最后一层。面对长序列，模型先以倍率 R = 4 压缩时间，再借助逐帧流时间在同一模型内并行生成或滚动续写超出训练窗口的片段。

**关键实验与核心代价：** 在 RealCam-Vid 前 128 个测试片段、固定 8 帧窗口下，Depth-FVD（将深度视频送入 I3D 网络后比较的分布距离，↓）在 PAGE-4D、Depth Anything V2 和 DUSt3R 上分别为 7.67、6.67 和 3.63。以参数量高于 MIRAGE 的 RAE-matched（约 623M–661M 对 489M，并非参数匹配）为基线，对应值为 7.47、6.28 和 3.58，而 PAGE-4D 与 Depth Anything V2 的 RAE-XL 分别为 7.35 和 6.52；DUSt3R 未报告 RAE-XL。因此 MIRAGE 的 Depth-FVD 在三者上均略高，而该指标越低越好。对 Depth Anything V2，MIRAGE 与 RAE-matched 的比值为 1.062，95% 配对 bootstrap（自助重采样）区间 [1.005, 1.126] 不含 1。代价方面，潜令牌为 128 通道，原始特征却为 2048–8192 通道；MIRAGE 为 489M 参数，RAE-matched 为 623M–661M，RAE-XL 为 1.04B–1.07B。按单张 NVIDIA H100 GPU、批大小 1、50 步欧拉采样并启用无分类器引导的测速口径，MIRAGE 在模型权重之外的峰值显存为 1.28 GB，RAE-matched 与 RAE-XL 分别为 15.88 GB 和 16.59 GB。固定 8 帧的 VGGT 潜空间消融中，混合潜表示配流形流得到 Depth-FVD 4.13，配直线流则为 3.78，但后者近静态片段率为 20.2%，高于本文的 2.2% 和真实片段的 10.0%，显示更低的 Depth-FVD 可能以牺牲时间动态性为代价。

**适用边界与深读导览：** 长序列额外给定相机轨迹时，Depth-FVD 从 15.10 降至 12.21，梯度 KL 缩小为原来的 1/12；无相机条件时，滚动生成把 64 帧 Depth-FVD 从 12.10 降至 9.74，但长程生成仍有约 2 倍深度尺度偏差。即使滚动生成可超出训练窗口，几何挑战场景仍可能丢失时间演化而输出近静态结果，且当条件输入使冻结 ViT 骨干给出退化的几何估计时，生成质量会随任务头和编码器一同下降。该方法主要适用于采用公开预训练编码器及其冻结任务头、在 RealCam-Vid 设定下按原任务头解码几何输出的条件；当条件输入超出编码器与任务头的可靠范围、任务头本身退化，或需要微调任务头、更长序列及人工听测验证时，结论尚未覆盖，且 VAE 重建上限与深度生成指标的评价局限也限制其适用范围。迁移到音频后，在 883 个留出 AudioCaps 片段上 CLAP 分数（音频与文本嵌入余弦相似度，↑）为 0.455，低于混合 VAE 往返的 0.527 和真实音频的 0.583，FAD（在 CLAP 嵌入上相对真实音频的 Fréchet 距离，↓）为 6.56，高于 VAE 往返的 2.16；这些音频结果尚无人工听测。DINOv2 特征解码为 RGB 的示例得到 FID 35.8、FVD 10.8 和 CLIP 分数 0.295，但音频与跨模态部分均无人工听测。阅读下方长文时，宜按需重点核查冻结任务头形成的性能上限、流形流与直线流在时间动态性上的权衡，以及滚动采样扩展长序列时的尺度与几何一致性。

## 🔗 开源与复现资源

- 演示资源：<https://cyberiada.github.io/MIRAGE/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 问题：为什么要生成预训练编码器的任务感知特征

若把原始波形、音乐或视频像素直接作为生成目标，模型要同时学习高级语义和低层细节；许多预训练编码器已把输入映射成可驱动多个任务头的共享标记序列。MIRAGE 要回答能否绕过像素或波形，直接生成编码器的任务感知特征，再调用原有冻结任务头解码出多个输出。几何任务是主要试验场，音频端以 Dasheng 标记器为编码器、其解码器为任务头，在文本条件下生成音频片段。

此前路线各有侧重。面向像素的潜扩散先生成图像潜变量，再解码像素；REPA 用外部语义编码器辅助扩散特征学习，最终目标仍为像素；RAE 直接扩散冻结编码器的原始特征，省去逆映射，保留原始特征宽度，并把单任务生成作为重点。MIRAGE 把生成目标设为编码器的任务感知特征，先在压缩几何潜空间中生成；同一份生成特征同时送入深度、相机和点云头，或音频解码器。

难点同时来自通道宽、特征几何和长视频窗口。以 PAGE-4D 的原始标记为例，每个标记有 8192 个通道，DUSt3R 有 2048 个通道；直接在原始特征上训练扩散变换器，计算和显存开销都重。特征空间还带有几何结构：只保留单位球面方向会丢掉对深度尺度和条件应用有用的幅值；把方向与半径都当普通欧氏向量处理，直线插值会离开球面。长视频还受固定训练窗口约束，独立采样相邻窗口会在边界产生不连续。

对语音、音乐和音频方向读者，这个设定把生成问题从波形级搬到音频标记器特征级，再用该标记器自带的解码器回到波形。它复用预训练表示和任务头，生成质量先受标记器与解码器上限约束，并叠加特征压缩误差和生成模型误差。论文对音频报告了 883 个留出 AudioCaps 片段的 CLAP 与 FAD，语音清晰度、音乐性和人工听测留待补充；音频结果可作为可行性证据。

### 整体流水线：从输入到冻结任务头的两阶段生成

完整流水线分成五环：冻结的预训练编码器把输入变成标记序列；混合变分自编码器把标记压成球面乘积潜变量；可选的时序压缩器把相邻帧潜变量合并；扩散变换器在条件编码器与自表征对齐约束下，用流匹配生成潜序列；可选的时序解压器和混合变分自编码器解码器把潜变量还原到编码器标记空间，再由冻结任务头输出多模态结果。文本、图像、相机轨迹或历史潜变量作为条件输入，经各自编码器融合进交叉注意力与自适应层归一化，参与生成过程。

#### 与直接生成原始特征的差别

与 RAE 在原始特征上直接扩散相比，MIRAGE 保留相同接口并压缩通道：PAGE-4D 从每标记 8192 通道降到 128 通道，Depth Anything V2 从 3072 降到 128，DUSt3R 从 2048 降到 128，压缩比为 16–64 倍。与只把外部编码器作为训练辅助的 REPA 相比，这里的对齐目标就是被建模的编码器本身，生成结束后继续使用该编码器的冻结任务头。音频端沿用同一标记接口；采样率、帧率、片段时长、码率和前瞻延迟等规格原文未披露。

下面的架构示意图把冻结模块、可训练模块和推理时的解码去向放在同一张流程图里，适合先建立全局数据流，再查看方向、半径与滚动生成在局部如何衔接。

![原论文 Figure 2：Overview of MIRAGE. (a) Stage 1: a frozen pretrained transformer E maps each input element to…](/audio-research-portal/images/papers/2612.37440/figure-2-0ceb5ceb4303eef8.png)

*论文图 2：两阶段生成架构：冻结编码器与混合变分自编码器先压缩标记，扩散变换器再生成潜变量并由任务头解码（原论文 Figure 2）。*

示意图的上半部分先由冻结的预训练变换器产生真实标记，混合变分自编码器学出可扩散的潜变量，长序列时再经可选压缩；下半部分由扩散变换器从噪声生成潜变量，经可选解压与变分自编码器解码回到标记空间，最后分发给图像、视频、深度、点云或音频等冻结任务头。右侧分支显示同一份生成特征由不同任务头读取，无须为每个输出分别训练生成器；左下角表明方向在单位球面上走测地线，对数半径走欧氏流。

#### 一个八帧样本怎样穿过网络

选择原文维度披露最完整的 Depth Anything V2 固定窗口为例：8 帧图像逐帧进入冻结视觉变换器，每帧得到 \(L=256\) 个标记，每标记把第 2、5、8、11 层特征拼接成 3072 通道；混合变分自编码器把每个标记压成 128 通道潜变量，表中记为 16×8 组子球面，并另存每组半径，每帧还保留 1 个汇总标记。

文本由 CLIP-L 与 T5-large 编码，首帧参考图由 DINOv2-base 编码；它们的标记投影后拼成交叉注意力条件，池化向量求和后与逐帧流时间一起调制自适应层归一化。潜序列在扩散变换器内依次做帧内空间注意力、跨帧时间注意力、条件交叉注意力和前馈混合，输出方向、对数半径与汇总标记的速度。采样 50 步后，潜变量先由变分自编码器解码回 3072 通道标记空间，再由冻结的深度头输出 8 帧深度。长序列则由时序压缩器按压缩率 \(R=4\) 把 4 帧压成 1 帧，使 8 个压缩潜帧覆盖 32 个原始帧，解压后再解码。音频仅保留两个文本条件流；其标记长度、每标记通道数和时间步长原文未给出。

### 关键部件：球面方向、对数半径与因子化注意力

#### 球面方向与对数半径

混合潜变量把每个子向量写成半径乘以单位方向，方向落在单位球面上，半径保持为正并转为对数后进入生成空间。训练方向流时，回归目标是连接噪声方向与数据方向的球面测地线速度，插值采用球面线性插值；网络给出的环境向量先通过 \(\Pi_u(w)=w-(w^\top u)u\) 投影到当前方向的切空间，再与切空间中的目标速度比较。反向采样时，每一步用指数映射沿测地线走步，使中间状态始终留在球面上。对两方向内积 \(>0.9995\) 的近似重合情形，原文改用归一化线性插值；对 \(<-0.9995\) 的近对跖情形先做微小扰动再插值；若恰等于两个阈值，原文没有另列分支，动作未说明。

半径分支在对数半径 \(\log r\in\mathbb{R}\) 上做普通欧氏直线插值，训练目标是对数半径之差；反向采样时用欧拉步积分该速度，积分结束后取指数回到正半径。这样既不在负半径处放置概率质量，也和正半径约束一致。方向、对数半径与汇总潜变量的尺度不同，三者分别做逐通道标准化：用衰减 0.999 的指数移动平均估计训练集干净潜变量的均值与方差，训练时用同一统计量归一化输入和目标，采样时固定统计量并反归一化输出。流损失由球面速度、对数半径速度和汇总向量欧氏速度三部分相加，三者共享条件和流时间输入。

下面的单块结构示意图展示帧内、帧间与条件信息在同一个扩散变换器块中的分工，较总览图更接近每个残差子层的实际执行顺序。

![原论文 Figure A1：Figure A1: MIRAGE DiT architecture.](/audio-research-portal/images/papers/2612.37440/figure-4-8b1b54a124a8bd91.png)

*论文图 4：因子化扩散变换器块：帧内空间注意力、跨帧时间注意力、条件交叉注意力与前馈网络依次串联（原论文 Figure A1）。*

图中从左到右，输入 \(x\) 先经过带残差连接的帧内空间自注意力，再依次经过跨帧时间自注意力、条件交叉注意力和 SwiGLU 通道混合，最后输出 \(x'\)。顶部标注的逐帧流时间与池化条件共同驱动四个子层前的自适应层归一化；交叉注意力从底部读取条件标记 \(c\) 作为键和值。每个子层下方都有回流加法，将其输入与自适应归一化后的子层输出相加。画面只画出单个因子化块的内部顺序，不包含多个块的堆叠或末端输出头。

#### 因子化注意力与自表征对齐

这一结构将每帧内部的空间标记交互和跨帧的时间交互分开：空间自注意力处理同一帧内的标记，时间自注意力在每个空间位置上跨帧交换信息，随后才由条件交叉注意力注入文本或图像等条件。把注意力分解为帧内与帧间后，朴素全序列注意力的 \(O(N^2L^2)\) 成本降到 \(O(NL^2+LN^2)\)，其中 \(N\) 为帧数、\(L\) 为每帧空间标记数。空间注意力使用覆盖二维块网格的旋转位置编码，时间顺序由学习到的逐帧位置嵌入补充；每帧预留 1 个汇总标记，VGGT 与 PAGE-4D 用它承载相机标记潜变量，其他编码器用 1 个额外标记。

自表征对齐把扩散变换器第 5 块的中间隐藏状态送入三层瓶颈投影头，再与冻结编码器最后一层在干净输入上的标记特征计算逐标记余弦距离。训练损失按 \(\lambda=0.5\) 加入该余弦对齐项；训练时梯度更新扩散变换器和投影头，冻结编码器与任务头保持固定，训练结束后丢弃投影头。于是对齐信号与最终由同一编码器解释的生成目标指向同一套标记特征，无需另找外部编码器；原文对参与对齐的块深度做了比较。

### 训练与采样：冻结边界、流时间课程和滚动延续

#### 冻结边界与训练目标

训练按阶段冻结。预训练编码器以及它发布的任务头保持冻结；混合变分自编码器先在冻结特征上训练，重建特征并约束球面方向、半径分布和任务头一致性，训练完即冻结；长序列用时序压缩器与解压器训练 20k 步，之后也冻结；实际更新的是扩散变换器以及仅在训练期存在的自表征对齐投影头。音频同样以 Dasheng 编码器与其解码器为冻结边界，训练集中在扩散变换器与其自表征对齐投影上；音频训练集的独立划分与时长原文未披露。

混合变分自编码器的目标包含特征重建的均方误差与余弦项、深度头一致性项、拓扑与方差等辅助项，以及方向 KL 和对数半径 KL；方向权重为 \(\beta=10^{-4}\)，半径权重为 \(\rho=0.05\)，KL 权重在前 5,000 步从 0 线性升到 1，半径后验初始标准差为 0.5。扩散变换器的目标由三部分流匹配损失加 \(\lambda=0.5\) 的自表征对齐损失组成。主干使用 AdamW、学习率 \(10^{-4}\)、3,000 步预热、余弦退火到 \(10^{-6}\)、有效批大小 64 个片段、bf16 混合精度与梯度检查点；采样权重采用衰减 0.999 的指数移动平均。

#### 采样方向与滚动生成

流时间方向如下：训练时从先验噪声端 \(t=0\) 与真实数据端 \(t=1\) 构造插值，网络拟合从噪声指向干净数据的速度，时间从 \([0,1]\) 均匀抽取。采样沿同一方向从 \(t=0\) 积分到 \(t=1\)。为支持滚动，训练先把所有帧绑定到同一时间，再按课程逐步混入逐帧独立时间；模型因此既见过整窗并行去噪，也见过前面的帧接近干净、最后帧仍带噪声的模式。

采样固定使用 50 步欧拉积分，并启用无分类器引导；所有条件流以 0.35 的概率联合丢弃，采样引导尺度沿流时间从 4.0 线性降到 1.0。滚动采样分两段：初始阶段并行去噪 8 个压缩帧，对应 32 个原始帧；随后窗口每次右移 1 个压缩帧，在末位放入新噪声，把其余历史保持在干净端 \(t_c=1\)，只对新增槽位积分。每步经注意力读取历史，压缩率 \(R=4\) 时每步增加 4 个原始帧，因此 64 帧需要 8 次滚动步。这里依赖逐帧流时间与共享注意力延续历史。

### 深度生成主结果：压缩、质量与采样代价一起看

#### 评测口径与主质量结果

评测使用 RealCam-Vid 官方测试划分，主质量表取前 128 个测试片段、固定 8 帧窗口；DUSt3R 用每片段首对帧。每个样本以字幕和首帧为条件，参考是同一批真实片段经同一冻结编码器与任务头得到的输出，因此不同模型共享同一目标。Depth-FVD 把深度按片段归一化、着色后送入 I3D 网络，衡量深度视频的分布质量；几何精度另由几何指标评价。直方图 KL 与 Wasserstein 散度则把所有像素的对数深度或绝对深度梯度累计后比较，对尺度与局部结构更敏感。所有任务头在 fp32 下运行，散度越低越好。

主比较中的 MIRAGE 为 489M 参数，RAE-matched 为 623M 至 661M，RAE-XL 为 1.04B 至 1.07B；RAE 直接在冻结原始特征上训练扩散变换器，省去变分自编码器瓶颈。两者使用相同文本与首帧条件流和有效批大小，RAE 基线训练 90k 步，MIRAGE 主表的固定窗口总步数在所给正文未明确，控制消融则统一在 70k 步；训练预算的差异使全部差距需要结合消融判断。显著性用 95% 配对自助法区间判断，区间排除 1 视为差异显著，包含 1 记为不显著。

下表保留原文主结果的全部编码器、模型、参数量与五项深度指标；表头的乘数说明每列显示的是被放大的散度值。

| Encoder | Model | Params | Depth-FVD | Hist KL | Hist W | Grad KL | Grad W |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  | (×102) | (×102) | (×103) | (×103) |
|  | RAE-XL | 1.07B | 7.35 | 4.19 | 7.01 | 5.16 | 0.80 |
| PAGE-4D | RAE-matched | 661M | 7.47 | 3.75 | 6.31 | 5.46 | 0.78 |
|  | MIRAGE | 489M | 7.67 | 4.15 | 5.30 | 1.32† | 0.26† |
|  | RAE-XL | 1.04B | 6.52 | 0.77 | 2.85 | 1.48 | 2.04 |
| DAv2 | RAE-matched | 634M | 6.28 | 0.75 | 2.89 | 0.95 | 1.46 |
|  | MIRAGE | 489M | 6.67† | 1.11 | 6.21† | 0.57 | 0.83† |
|  | RAE-matched | 623M | 3.58 | 1.26 | 2.95 | 0.52 | 0.17 |
| DUSt3R |  |  |  |  |  |  |  |
|  | MIRAGE | 489M | 3.63 | 0.79 | 1.39 | 0.10 | 0.05 |

逐组看，PAGE-4D 上 MIRAGE 的 Depth-FVD 为 7.67，RAE-matched 为 7.47，RAE-XL 为 7.35；Depth Anything V2 上为 6.67、6.28、6.52；DUSt3R 上为 3.63 对 3.58。与 RAE-matched 的 Depth-FVD 比较中，只有 Depth Anything V2 的差被标为显著，并与表内 † 一致；其他差距落在不确定性内。MIRAGE 的深度梯度散度点估计在每个编码器都最低，显著性随指标而异；Depth Anything V2 的 Hist W 为 6.21，显著差于 RAE-matched 的 2.89，原文把这一全局尺度差追溯到其变分自编码器约 5% 的深度缩减。DUSt3R 的 RAE-matched 行在原表位于分组标签之前，比较时应把该行归到 DUSt3R。

#### 采样代价与读者容易误读之处

质量之外，采样成本决定方法是否有实用意义。下表在单块 NVIDIA H100 显卡、批大小 1、50 步欧拉积分并启用无分类器引导下测量每 8 帧样本的耗时与峰值显存，统计排除了首批预热；括号中的倍率相对同一编码器的 MIRAGE，显存只计算模型权重之外的峰值分配。

| Encoder | Model | Params | Channels per token | Seconds per sample | Peak memory (GB) |
| --- | --- | --- | --- | --- | --- |
|  | RAE-XL | 1.07B | 8192 | 20.00 (3.4×) | 16.59 (13.0×) |
| PAGE-4D | RAE-matched | 661M | 8192 | 12.16 (2.1×) | 15.88 (12.4×) |
|  | MIRAGE | 489M | 128 | 5.89 | 1.28 |
|  | RAE-XL | 1.04B | 3072 | 19.76 (3.3×) | 7.66 (4.8×) |
| DAv2 | RAE-matched | 634M | 3072 | 11.90 (2.0×) | 6.93 (4.3×) |
|  | MIRAGE | 489M | 128 | 5.93 | 1.60 |

PAGE-4D 上 MIRAGE 每样本 5.89 秒、峰值显存 1.28 GB；RAE-matched 为 12.16 秒与 15.88 GB，RAE-XL 为 20.00 秒与 16.59 GB。Depth Anything V2 上 MIRAGE 为 5.93 秒与 1.60 GB，对应 RAE-matched 为 11.90 秒与 6.93 GB，RAE-XL 为 19.76 秒与 7.66 GB。由此得到比 RAE-matched 快约 2.0–2.1 倍、比 RAE-XL 快约 3.3–3.4 倍，峰值额外显存少 4.3–13.0 倍；MIRAGE 每标记 128 通道，而基线为 3072 或 8192 通道。经变分自编码器与任务头解码还会再增加 0.04–0.05 秒，但不改变上述量级。

这些数字有明确边界：显存口径为模型权重之外的峰值临时分配，覆盖单块 H100 的测试；音频端到端延迟、流式吞吐与训练总成本尚未报告。主结果存在未胜出项：Depth Anything V2 的 Hist W 明显变差，PAGE-4D 的 Depth-FVD 点估计也高于两个 RAE 基线，只是差距在不确定性内。2–3 倍加速对应单样本采样耗时，条件编码、数据搬运和服务并发尚未计入，部署级延迟收益仍需另行测量。

### 长序列与音频迁移：历史条件有效，生成差距仍需正视

#### 长序列滚动

长序列评测改用 VGGT，每段 64 个原始帧，取前 500 个测试片段，任务头在 fp32 下运行。下表比较仅用文本与首帧，以及再额外输入该测试片段相机轨迹两种条件；后者的轨迹为数据标注，衡量的是在给定轨迹下生成的效果。

| Conditioning | Depth-FVD | Hist KL | Hist W | Grad KL | Grad W |
| --- | --- | --- | --- | --- | --- |
|  |  | (×102) | (×102) | (×103) | (×103) |
| Text and first frame | 15.10 | 102.6 | 64.3 | 253.1 | 3.98 |
| Text, first frame and camera trajectory | 12.21 | 76.8 | 62.0 | 20.6 | 2.27 |

增加相机轨迹后，Depth-FVD 从 15.10 降到 12.21，Hist KL 从 102.6 降到 76.8，Hist W 从 64.3 降到 62.0，Grad KL 从 253.1 降到 20.6，Grad W 从 3.98 降到 2.27，单位按表头缩放。梯度 KL 约降到原来十二分之一，直方图散度仍然较大；原文说明两类滚动的主要误差来自深度尺度，生成深度约为参考的 2 倍。经中位数归一化后，相机条件模型的直方图 KL 可降到表 3 单位下约 1，因此 102.6 或 76.8 的主要贡献是全局深度尺度。长序列仍存在尺度漂移。

为隔离历史条件本身，下表让同一个固定窗口 VGGT 模型分别使用滚动与独立 8 帧窗口，二者都不输入相机轨迹，取前 128 个测试片段。边界与窗口内变化之比越低越平滑，接近 1 表示窗口边界不出现额外跳变；近静止比例按真实片段深度变化的第 10 百分位定义，低于该百分位记为近静止。

| Frames | Sampler | Depth-FVD ↓ | Boundary / within-window change | Near-static clips |
| --- | --- | --- | --- | --- |
| 64 | Rolling (ours) | 9.74 | 0.99 [0.95, 1.03] | 0% |
| 64 | Independent windows | 12.10 | 10.07 [9.18, 10.97] | 0% |
| 128 | Rolling (ours) | 9.50 | 1.00 [0.97, 1.04] | 0% |
| 128 | Independent windows | 13.36 | 10.13 [9.28, 11.00] | 0% |

64 帧时滚动把 Depth-FVD 从独立采样的 12.10 降到 9.74，边界变化比从 10.07 降到 0.99；128 帧时从 13.36 降到 9.50，边界变化比从 10.13 降到 1.00，两者近静止比例均为 0%。这说明同一模型的能力下，利用逐帧流时间保持历史干净可显著减轻窗口边界不连续。该结果覆盖 64 帧与 128 帧；长滚动的深度尺度偏差仍然存在；表中区间为片段级 95% 自助法区间，逐帧区间未计算。

#### 音频迁移与指标边界

音频实验以 Dasheng 标记器为编码器、其解码器为任务头，扩散变换器沿用与视觉模型相同的架构、损失和训练长度，条件限定为 CLIP-L 与 T5-large 两个文本编码器，首帧参考在音频设置中省略。评测集是 883 个留出的 AudioCaps 片段。CLAP 分数衡量生成片段与字幕的 CLAP 嵌入余弦相似度，越高越好；FAD 在同一 CLAP 音频嵌入空间与真实录音比较分布距离，越低越好。下表把真实录音、仅编码器解码、经本文变分自编码器往返以及完整 MIRAGE 生成排在一起，以分开预训练解码器、特征压缩和生成模型三层误差。

| Audio | CLAP score ↑ | FAD to real (CLAP embeddings) ↓ |
| --- | --- | --- |
| Real recordings | 0.583 | – |
| Dasheng encoder and decoder only | 0.571 | – |
| Round trip through our VAE | 0.527 | 2.16 |
| MIRAGE generated | 0.455 | 6.56 |

真实录音的 CLAP 为 0.583，只过 Dasheng 编码器与解码器为 0.571，经混合变分自编码器往返降到 0.527，并给出 FAD 2.16；完整 MIRAGE 生成进一步降到 0.455，FAD 升到 6.56。表中短横线表示未报告。由此可见，压缩环节造成 0.044 的 CLAP 下降，生成环节又造成 0.072 的下降；FAD 也显示生成分布离真实分布更远。音频 MOS、ABX、说话人相似度、音乐性人工评价以及采样率、时长、码率与实时因子均未报告；现有结果支持生成音频与文本相关这一层面。

下面的定性频谱图用于观察教堂钟声多次响起时，真实音频与生成音频的重复事件和谐波结构，作为听测之外的直观对照。

![原论文 Figure A2：Figure A2: Qualitative audio generation result.](/audio-research-portal/images/papers/2612.37440/figure-5-428601514fdde167.png)

*论文图 5：真实音频与 MIRAGE 生成音频的频谱对比，条件为教堂钟声多次响起（原论文 Figure A2）。*

左侧真实音频可见多次重复的宽带起音与成组的水平谐波带，右侧生成音频也出现重复的水平谱带，但各次事件的间隔、能量分布和细谱结构呈现差异。这个例子支持模型学到多次钟声事件的观察，同时显示高频细节和精确定时仍有差异；样例的时长、采样率与人工评分未报告，其意义限于定性展示。

### 边界与复现：哪些收益是任务头带来的，哪些尚未验证

#### 消融结果的比较边界

控制消融给出机制线索，也界定了比较范围。原文先在 VGGT 上用 fp32 任务头、8 帧窗口比较不同潜变量与流几何，再用 bf16 任务头在 32 帧或 64 帧上比较条件、对齐和时间压缩；两组任务头精度、窗口和统计口径不同，数值应分别解读。可核查的结论是：在重建质量接近时，同时保留方向与半径的混合潜变量优于纯方向潜变量与普通高斯潜变量；沿球面与对数半径的流在 Depth-FVD 上存在高于直线流的情形，却能明显减少直线流产生的近静止片段；直线流在部分分布分数和几何误差上更低，部分原因是生成的帧间运动更少。

条件方面，逐标记交叉注意力比只用池化向量调制自适应层归一化更关键；去掉 DINOv2 首帧参考或 T5 文本流时，Depth-FVD 变化幅度较小，深度直方图散度却会显著抬高。自表征对齐能改善生成指标，把对齐位置从第 5 块换到第 9 块影响较小；共享流时间在短窗口上与逐帧时间的质量接近，说明为滚动支付的设计代价较小。长序列上，时序压缩器是最重要的部件，去掉后 Depth-FVD 近似翻倍。原文还指出，直线流的几何一致性优势在按运动量匹配后缩小而仍存在，相机旋转误差差异变为不显著。

#### 失败案例与评价口径

模型的能力边界首先由冻结编码器、任务头和特征重建上限决定；骨干在困难输入上的错误会传递到输出。失败案例示意图展示了这种继承关系以及长滚动中的时间动态不足。

![原论文 Figure A7：Figure A7: Failure cases of our model.](/audio-research-portal/images/papers/2612.37440/figure-10-a8ab2a556b948547.png)

*论文图 10：失败案例：困难场景下几何受冻结骨干限制，长序列深度变化近乎静止（原论文 Figure A7）。*

子面板（a）的两组雪地场景中，冻结骨干给出的深度图已经非常平滑或结构含混，MIRAGE 生成深度出现不同亮度分区，同时继承困难场景下的错误几何；增加生成步数难以解决这类问题。子面板（b）的礼堂与湖景各展示四个时刻的生成深度，四格之间的构图和深度分区变化很小，说明几何困难场景中模型会漏掉时间演化。原文把主要误差来源归为预训练表示与任务头的上限，以及滚动生成的时间动态不完善；局部几何、相机轨迹和多视角重投影仍比真实片段更差。

深度生成评价也有自身边界。Depth-FVD 对全局尺度不敏感，直方图散度混合尺度与形状，稠密几何精度需另行评价；原文指出深度生成尚缺成熟评价规范。跨头一致性检查利用同一生成特征解出的深度、相机和点云互相约束，重投影误差仍高于真实片段，其数值也受生成运动量影响。音频的代理分数与频谱样例需要人工听测补充。更稳妥的结论是，压缩潜空间保留了任务头可解码性，并在当前指标范围内维持分布质量。

#### 复现信息与音频外推

复现条件方面，原文给出了架构、损失、四个训练阶段的主要超参数以及评测协议。作者项目页当前可访问，提供可播放的生成样本视频，并说明这些视频与真实片段经同一编码器和任务头得到的输出并排展示；训练代码与生成权重的当前公开状态尚待进一步确认。论文还提到四个几何编码器及其任务头、Dasheng 标记器以及 RealCam-Vid、AudioCaps 等数据集，这些资源的当前公开可用性需另行核实。训练使用 4 块 GPU，具体型号与总时长未披露；采样评测使用单块 NVIDIA H100。

对音频方向研究者，下一步需在语音与音乐数据上补充采样率、时长分布、流式前瞻延迟、人工音质与可懂度评价，并检查说话人或声源一致性；这些内容未由本文音频实验验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频端以 Dasheng 标记器为编码器、其解码器为任务头，条件流为 CLIP-L 与 T5-large；原文未披露采样率、帧率或步长、码率、前瞻延迟、片段时长分布与 RTF。
- **训练与评测数据**：视觉训练与主评测使用 RealCam-Vid 官方训练与测试划分，它由 RealEstate10K、DL3DV-10K 和 MiraData9K 组成，以静态场景和已标定相机为主；主质量表取前 128 个测试片段，长序列与消融取前 500 个。音频评测为 883 个留出的 AudioCaps 片段，音频训练集细节与规模未在所示正文披露。
- **算力与训练耗时**：视觉与压缩器训练配置写明每项使用 4 块 GPU，型号与总训练时长原文未披露；表 2 的采样成本在单块 NVIDIA H100 GPU 上测量，批大小 1、50 步欧拉积分并启用无分类器引导。音频训练硬件未单列。
- **核心超参数与配置**：混合变分自编码器潜变量每标记 128 通道、16×8 子球面，方向 KL 权重 0.0001、半径权重 0.05；时序压缩率 R=4、隐藏宽度 256、训练 20k 步后冻结；扩散变换器 12 层、隐藏宽度 1152、16 头、约 489M 参数，AdamW 学习率 0.0001、预热 3,000 步、余弦退火到 0.000001、有效批 64 个片段，自表征对齐权重 0.5、对齐第 5 块与编码器最后一层，无分类器引导条件联合丢弃概率 0.35，指数移动平均衰减 0.999。
- **推理速度与部署开销**：固定 8 帧样本在单块 H100 上为 5.89 秒、1.28 GB（PAGE-4D 配置）或 5.93 秒、1.60 GB（Depth Anything V2 配置），显存为权重之外的峰值；50 步欧拉积分，引导尺度沿流时间从 4.0 线性降到 1.0。解码经变分自编码器与任务头另增 0.04–0.05 秒。音频时延与实时因子未披露。
- **开源产物与协议状态**：作者项目页当前可访问，并提供可播放的生成样本视频；当前能够确认的是这一演示页，MIRAGE 训练代码与生成权重尚无法确认公开可用。论文提到预训练编码器、任务头以及 RealCam-Vid 与 AudioCaps 等数据集，但这些数据集的当前公开可用状态尚无法确认。
- **附录与补充材料要点**：所给材料含附录要点：混合变分自编码器的对数半径 KL、因子化扩散变换器结构、实现与基线的超参数表、评测协议与变分自编码器上限、配对自助法区间、几何与点云评价、滚动与独立采样、两种流的几何一致性、音频实验及失败案例；未见到独立附录文件之外的材料。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.37440v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在相同冻结编码器、任务头与公开测试划分下，MIRAGE 将令牌通道压缩至 128，并报告采样时间与权重外峰值显存显著下降，同时多数梯度分布指标更低。

- 核心优势：混合幂球面方向与对数半径 VAE、乘积流形整流流、self-REPA、时间压缩和逐帧流时间构成可验证的系统级机制，而非单一模块替换。

- 核心优势：表 4 与表 5 直接消融了潜变量几何、流几何与多个组件，并配套配对 bootstrap，能核对机制收益与运动塌缩代价。

- 主要短板：三种编码器上的 Depth-FVD 均略高于 RAE-matched，Depth Anything V2 差距显著且直方图 Wasserstein 显著更差，不能宣称全面领先。

- 主要短板：音频迁移仅有 CLAP 与 CLAP-FAD 指标，无人工听测，也缺原始 Dasheng 特征直接扩散基线。

- 主要短板：长程滚动仍有约 2 倍深度尺度偏差，相机条件结果依赖额外给定轨迹，任意长度与仅凭文本首帧恢复轨迹未获证明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
