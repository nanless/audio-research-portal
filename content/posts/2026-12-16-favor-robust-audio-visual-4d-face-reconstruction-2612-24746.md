---
title: "FAVOR: Robust Audio-Visual 4D Face Reconstruction Under Occlusion"
date: 2026-12-16
draft: false
tags: [音频驱动三维对象生成, 注意力机制, 基准测试, 对比学习]
categories: [论文速递]
description: "FAVOR 用局部交叉注意力融合邻近音频、对比同步与软时间对齐，在合成与真实物理遮挡下降低唇部误差并提高口型时间相关，代价是 126.0 M 参数与对干净同步音频的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24746"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "遮挡下音视频联合重建三维人脸：FAVOR 方法解读"
paper_digest_original_title: "FAVOR: Robust Audio-Visual 4D Face Reconstruction Under Occlusion"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24746v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24746v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24746v1.pdf"
paper_digest_version_manifest_sha256: "50ce2fac85eb7d55b41e47e847ca43b27188e5a1e5d64791253c532777e94705"
paper_digest_primary_task: "音频驱动三维对象生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-driven-3d-generation","label":"音频驱动三维对象生成"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.contrastive","label":"对比学习"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "FAVOR 用局部交叉注意力融合邻近音频、对比同步与软时间对齐，在合成与真实物理遮挡下降低唇部误差并提高口型时间相关，代价是 126.0 M 参数与对干净同步音频的依赖。"
paper_digest_reader_sections: [{"heading":"嘴部遮挡时只看画面为何会猜错发音动作","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三分支编码与音频重采样如何汇合到同一帧率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"局部交叉注意力、对比同步与软时间对齐各管哪一段误差","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"遮挡输入与干净目标如何训练、哪些模块冻结","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成遮挡与真实物理遮挡下几何误差和时间相关如何变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉融合、同步、遮挡增强与时间对齐后哪类指标先坏","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"干净音频、冻结翻译器与身份归一化留下的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece","National Technical University of Athens, School of Electrical and Computer Engineering, Greece"],"name":"Angeliki Tsinouka"},{"affiliations":["HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece"],"name":"George Retsinas"},{"affiliations":["HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece","National Technical University of Athens, School of Electrical and Computer Engineering, Greece"],"name":"Petros Maragos"},{"affiliations":["HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece"],"name":"Panagiotis P. Filntisis"}]
paper_digest_abstract_sha256: "a22210c1469ce5345d2158f306bc2cdb181b5d4c832af0da796f1d397552c219"
paper_digest_sidecars: {"citation.bib":{"sha256":"c16c2d7120eb5e53c39ac06e22943be7611e12cc096808ea9f643af9aeb8d8f2","url":"/audio-research-portal/client/papers/2026-12-16/2612-24746/citation.bib"},"citation.json":{"sha256":"cbe5a6556afbc061b7a3f9aed53613b9e5639dd22a975ff0205186b3160b0374","url":"/audio-research-portal/client/papers/2026-12-16/2612-24746/citation.json"},"citation.ris":{"sha256":"d691cf9dccbb045bd545fe2469d8bc53ab17e0e81ead1fa730d11f4e5e952749","url":"/audio-research-portal/client/papers/2026-12-16/2612-24746/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"88fec3e27c67ce506f2c333526333860ef2bfbab023f3c0e3b9d61ee9a7850b1","url":"/audio-research-portal/client/papers/2026-12-16/2612-24746/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7b37d354118fff0230a2f3412fecf02d27864a58aada3ea5f862be5f0a3efd3d"
paper_digest_api_reader_plan_sha256: "de42bec5fc59072481e00cdda149696a5782e2d1800def6022290343bd9a059a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3979e5b63d5279bbca98d451803f169321cab938ce117d99c395df7651b5af4c"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "94381c0a988166148a3c4d140e338c72890026b8800d50cdb3be401d62d81ed1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ff0a2447ad98f1f6380671d960e4163b6fef212fa82b20f55c3e24d70b628b11"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "36fee99f59205d7126c5110ace2f017941db35bf0b52ab8c8b13a56178fbdce7"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 遮挡下音视频联合重建三维人脸：FAVOR 方法解读

> 英文题目：*[FAVOR: Robust Audio-Visual 4D Face Reconstruction Under Occlusion](https://arxiv.org/abs/2612.24746v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.8/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 6.8/10 | 工程/实践 6.4/10


## 👥 作者与机构

- Angeliki Tsinouka：HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece；National Technical University of Athens, School of Electrical and Computer Engineering, Greece
- George Retsinas：HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece
- Petros Maragos：HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece；National Technical University of Athens, School of Electrical and Computer Engineering, Greece
- Panagiotis P. Filntisis：HERON – Hellenic Robotics Center of Excellence, Athena Research Center, Greece

## 📌 核心摘要

**问题与瓶颈：** 单目说话人视频的四维人脸重建要从正面视频和同步语音恢复随时间变化的三维面部几何，嘴部既是发音时运动最明显、也最常被手、麦克风和口罩遮挡的区域，遮挡后仅靠视觉容易把表情推向不自然的平均构型。仅靠音频虽能提供构音线索，却缺少身份、非言语表情和头部姿态的直接视觉证据，而已有视听方法多用简单拼接融合，在严重遮挡下仍不稳定。现有遮挡评测还有一层缺口：合成遮挡保留未遮挡表演的面部运动，无法呈现真实物体在发声时改变构音的情形。

**核心思路与方法架构：** FAVOR 保留 SMIRK 的视觉身份与姿态分支，把增量放在表情分支，用局部约束的跨模态注意力从邻近帧音频中筛选与当前视觉一致的声学线索，并以对比同步损失和 Soft-DTW 时间监督约束融合与时序。沿一条样本看，25 fps 的正面视频帧先由 MobileNetV3 提取逐帧视觉特征，原始波形由 Wav2Vec 2.0 提取约 50 Hz 的声学特征，再经步幅卷积和四层卷积组成的音频头重采样到相同帧数。融合时视觉特征作查询、音频特征作键和值，时距越远的帧对受到可学习局部偏置的惩罚，残差归一化后与视觉特征拼接，经时间卷积得到 FLAME 表情参数，进而生成 5023 个顶点的网格。训练时身份和姿态编码器以及 SMIRK 的图像到图像翻译器保持冻结，表情分支与融合部分更新，输入视频被合成遮挡、任一模态以 25% 概率被丢弃，但损失始终对未遮挡原帧计算。

**关键实验与核心代价：** 在 VOCASET-occl 上，FAVOR 的 LV2V 为 3.29 mm，低于 MD 的 3.67 mm，LColl 为 0.20%，低于 MD 的 4.73%，APCC 为 0.627，高于 MD 的 0.472，但 OFER 的 FDD-U 为 0.69 mm，略低于 FAVOR 的 0.70 mm，并非每个指标都由 FAVOR 最低。在 FAVOR-bench 的遮挡样本上，FAVOR 的 LV2V 为 3.34 mm，低于 MD 的 4.12 mm，APCC 为 0.594，高于 MD 的 0.436。消融中去掉合成遮挡后，VOCASET-occl 上的 LColl 由基模型的 1.74% 升至 17.54%，说明遮挡增广是主要收益来源之一，去掉融合时顶点误差略降但时序相关指标变差，显示该模块的收益主要在运动一致性而非逐点位置。50 名参与者的成对偏好实验覆盖 VOCASET-occl 和 CelebV-Text 片段，图 3 中可明确读出的对比包括 FAVOR 对 MD 的偏好率为 67.1%、对 MD-V 为 61.9%、对 TEASER 为 66.2%、对 FOCUS 为 61.4%，该实验是偏好选择而非平均意见分（MOS）评分。代价方面，FAVOR 在单个 NVIDIA A100 上平均每段 37 ms，MD 为 33 ms，两者参数量均为 126.0 M，额外开销较小。

**适用边界与深读导览：** 结论成立于正面单目视频与同步干净语音、且说话人身份形状被统一替换的评测协议下，噪声音频、画外说话人声音与重度遮挡下的翻译器退化尚未得到系统验证。代码、预训练模型和两个新基准仅承诺公开，当前文本未给出下载链接，复现时仍需等待正式发布材料。下文值得重点核查的是局部偏置如何改变注意力范围、Soft-DTW 与逐帧损失的取舍，以及真实物理遮挡基准的参考网格如何由未遮挡侧面相机重建。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 嘴部遮挡时只看画面为何会猜错发音动作

单目说话人视频重建的目标，是在每一帧只看到一个正面视角时，恢复随时间变化的三维面部几何。FAVOR 采用 FLAME 参数化人脸模型表示网格，单个网格有 \(n_v=5,023\) 个顶点，身份系数 \(\beta\) 有 300 个系数，表情系数 \(\psi_{\mathrm{expr}}\) 有 100 个系数。全局头部变换由刚性姿态参数 \(\theta_{\mathrm{pose}}\) 与正交相机参数 \(c\) 控制，论文将表情侧变量归为 \(\psi=\{\psi_{\mathrm{expr}},\psi_{\mathrm{eye}},\theta_{\mathrm{jaw}}\}\)，将姿态侧变量归为 \(\theta=\{\theta_{\mathrm{pose}},c\}\)。

嘴部是说话时运动最丰富、也最常被遮挡的区域，手、麦克风、口罩、杯子等物体一旦挡住嘴，纯视觉方法只能从剩余可见部分推测口型，容易退向较为平缓的平均表情，上下唇还可能互相穿透。纯音频方法能从语音读出发音动作，画面信息则提供说话人身份、非语言表情与头部姿态。两类线索互补：画面提供身份与姿态，音频提供被遮挡嘴部的发音节奏，这正是音视频联合重建的出发点。

已有音视频方法多用简单特征拼接融合，整张脸被遮挡时仍可能失效；专门处理遮挡的方法只用视觉，可能生成看起来合理但与真实发音不一致的几何。FAVOR 的增量在于三处配合：用局部约束的跨模态注意力只取时间邻近的音频，用对比同步损失先对齐两类特征，再用对时间小位移不敏感的软动态时间规整损失监督嘴部运动。训练时再加入模态丢弃与合成遮挡，让模型在任一模态缺失或退化时仍能工作。

先看遮挡输入与重建输出的对应关系。画面上排是被手、麦克风、口罩或杯子挡住嘴部的正面帧，下排是同一时刻输出的三维人脸网格，网格的张口与闭口状态应与所说语音一致，呈现遮挡背后的发音动作。测试时模型只接收这一路正面视频与对应音频，多视角信息只用于构建评测参考，推理输入保持单目正面视角。

![原论文 Figure 1：FAVOR reconstructs 3D facial geometry from monocular talking-head videos under real-world…](/audio-research-portal/images/papers/2612.24746/figure-1-dc1c14cdad8b4f42.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：正面人脸被手、麦克风或口罩遮挡时，音频与画面共同输入并输出三维人脸网格（原论文 Figure 1）。*

读这组对照时要分清输入与输出的模态：上排是二维彩色帧，下排是三维网格渲染，眼睛、鼻子等可见结构主要由画面决定，嘴部开合则需要结合音频补全。口型与语音的同步程度结合时间序列指标与听测偏好一起看。论文后续用嘴部顶点误差、唇部穿透比例与口型开合相关系数来量化这种同步程度。

### 三分支编码与音频重采样如何汇合到同一帧率

FAVOR 沿用 SMIRK 的视觉身份与姿态分支，并把贡献集中在表情恢复。身份分支 \(E_{\beta}\) 与姿态分支 \(E_{\theta}\) 各用一个 MobileNetV3 骨干，只看视觉输入，分别预测身份系数 \(\beta=E_{\beta}(I)\) 与全局变换参数 \(\theta=E_{\theta}(I)\)。表情编码器 \(E_{\psi}\) 则同时看画面与声音：视觉流用 MobileNetV3 提取逐帧特征，音频流用 Wav2Vec 2.0 从原始波形提取上下文特征，两路特征先对齐时间分辨率，再融合后预测 \(\psi\)。

按原文算一步：视频帧率 \(f_v=25\) fps，取 1 秒输入就是 \(T=25\) 帧；音频特征帧率 \(f_a\approx 50\) Hz，1 秒约有 50 帧声学特征，时间分辨率正好约为视频的 2 倍。音频头 \(H_a\) 由一步长一维卷积、四层卷积与一层线性投影组成，把 \(A_o=E_a(w_a)\in\mathbb{R}^{T_a\times D}\) 重采样并投影为 \(A=H_a(A_o)\in\mathbb{R}^{T\times C}\)。视觉特征 \(V=\mathcal{E}_v(\mathcal{S})\in\mathbb{R}^{T\times C}\) 同样是 25 帧、每帧 \(C\) 维。原文公式以符号 \(C\) 与 \(D\) 表示特征维度，具体数值由实现配置给出，复现时按配置记录这两个维度。

融合后的特征先经残差与层归一化得到过滤后的音频表示 \(A'\)，再与视觉特征 \(V\) 沿通道拼接为 \([V\parallel A']\)，送入时间卷积块 \(F\) 得到逐帧表情参数 \(\psi=F([V\parallel A'])\)。时间卷积块由两层一维卷积组成，卷积核大小分别为 7 与 5，每层后接批归一化与 ReLU 激活。得到 \(\beta\)、\(\theta\) 与 \(\psi\) 后，FLAME 生成网格，再由可微渲染器与冻结的图像到图像翻译器生成重建视频。推理时输入为正面视频与音频，整段序列一次前向即输出逐帧参数，处理路径为编码、融合与参数预测的前向计算。

总览图把训练与推理的差别画在同一条链路上。左侧输入先被合成遮挡，身份与姿态分支只看遮挡后的画面，表情分支同时看遮挡画面与音频；右侧所有损失都与原始未遮挡帧计算，口型裁剪与关键点都来自干净目标。

![原论文 Figure 2：Overview of FAVOR. The input video (synthetically occluded during training) and its audio are…](/audio-research-portal/images/papers/2612.24746/figure-2-91dffbbc76a2cebe.png)

*论文图 2：多分支编码器总览：身份与姿态由视觉分支预测，表情由融合后的音视频特征预测（原论文 Figure 2）。*

看图时注意两条监督支路的去向：关键点支路把预测关键点与干净目标关键点对齐，唇读支路把重建嘴部裁剪与干净嘴部裁剪送入冻结的唇读网络比较嵌入。图像重建损失只在非嘴部区域计算，因为嘴部已经由语音相关目标约束。冻结符号表示唇读网络与图像翻译器保持固定参数，梯度只流向可训练的编码与融合部分。

### 局部交叉注意力、对比同步与软时间对齐各管哪一段误差

局部约束跨模态注意力的作用，是让每一帧画面只从时间邻近的音频帧取信息。视觉特征 \(V\) 作为查询，音频特征 \(A\) 作为键与值，距离 \(d(i,j)=|i-j|\) 表示视频帧 \(i\) 与音频帧 \(j\) 的帧间隔。可学习尺度 \(\alpha=\mathrm{softplus}(s)\) 控制惩罚强度，固定带宽 \(\tau\) 在补充材料中取 5 帧，偏置 \(B(i,j)\) 在所有注意力头之间共享，并在 softmax 之前加到注意力对数几率上。距离越大偏置越负，超出局部范围时偏置趋于 \(-\infty\)，对应权重被压到接近零。

注意力输出 \(\hat{A}=\mathrm{softmax}\!\left(\frac{VW_Q(AW_K)^{\top}}{\sqrt{d}}+B\right)AW_V\) 中，\(W_Q\)、\(W_K\)、\(W_V\) 是投影矩阵，\(d\) 是缩放维度。偏置 \(B\) 直接改写每个位置的注意权重：同一句语音里离当前画面远的音频帧即使声学上相似，也会因时间不对齐被降权。输出再经残差与层归一化得到 \(A'=\mathrm{LayerNorm}(A+\hat{A})\)，保留与已观察视觉运动一致的语音成分。若视觉特征在训练中被丢弃，融合模块跳过这层过滤，直接把音频特征传下去。

融合之前先用对比同步损失对齐两类特征空间，避免点积只反映模态自身的方差。时间对齐的音视频帧对作为正样本，同一序列中错位的帧对作为负样本，损失 \(\mathcal{L}_{\mathrm{sync}}\) 用温度 \(\tau_c\) 缩放相似度，补充材料给出 \(\tau_c=7\times10^{-2}\)。直觉上，正样本相似度越高、负样本相似度越低，损失越小；温度越小，分布越尖锐，模型越被迫区分相邻帧。复现以公式与补充材料温度为准，投影维度按实现配置记录。

逐帧均方误差要求预测与目标在同一帧完全重合，但有限帧率采样会把同一动作移到相邻帧，动作本身正确也会被重罚。软动态时间规整只在训练时使用，参数 \(\gamma=0.1\)：几何层面用 \(\mathcal{L}_{\mathrm{lm-soft}}=\mathrm{SoftDTW}_{\gamma}(\hat{L},L)\) 对齐预测关键点 \(\hat{L}\) 与目标关键点 \(L\)，感知层面用 \(\mathcal{L}_{\mathrm{lr-soft}}=\mathrm{SoftDTW}_{\gamma}(\epsilon_I,\epsilon_R)\) 对齐干净与重建的唇读嵌入，成对代价用余弦距离。它与逐帧关键点、唇读损失互补：后者做严格锚点，前者允许小范围时间漂移。

### 遮挡输入与干净目标如何训练、哪些模块冻结

#### 监督方向与损失组成

训练时输入视频被合成遮挡，全部损失对原始未遮挡帧计算，强迫模型恢复遮挡背后的真实运动；推理时输入为正面视频与音频，一次前向输出逐帧参数。损失由同步、关键点、软关键点、唇读、软唇读、感知与正则项加权组成，补充材料给出权重 \(\lambda_{\mathrm{sync}}=0.1\)、\(\lambda_{\mathrm{lm}}=100\)、\(\lambda_{\mathrm{lm-soft}}=5\times10^{-4}\)、\(\lambda_{\mathrm{lr}}=0.8\)、\(\lambda_{\mathrm{lr-soft}}=5\times10^{-4}\)、\(\lambda_{\mathrm{vgg}}=5\)、\(\lambda_{\mathrm{reg}}=1\times10^{-3}\)。

重建损失负责几何与光度一致性。关键点损失 \(\mathcal{L}_{\mathrm{lm}}=\frac{1}{K}\sum_{i=1}^{K}\|\hat{L}_i-L_i\|_2^2\) 比较 \(K\) 个预测与检测关键点；唇读损失 \(\mathcal{L}_{\mathrm{lr}}=\frac{1}{K}\sum_{k=1}^{K}(1-\cos(\epsilon_{Ik},\epsilon_{Rk}))\) 比较逐帧唇读嵌入的余弦相似度；VGG 感知损失 \(\mathcal{L}_{\mathrm{vgg}}=\sum_l\|\phi_l(I_R)-\phi_l(I_G)\|_1\) 只算非嘴部区域；表情正则 \(\mathcal{L}_{\mathrm{reg}}=\|\psi\|_2^2\) 惩罚不真实的夸张表情。

#### 模态丢弃、合成遮挡与冻结边界

模态丢弃让表情分支在任一模态缺失时仍可靠：训练时以 25% 概率丢弃音频、以 25% 概率丢弃视觉，其余 50% 保留双模态。合成遮挡以 50% 概率施加，两种形式分别是沿平滑轨迹扫过嘴部的手与物体剪影，以及用 MediaPipe 关键点沿下半脸轮廓构造的带纹理口罩多边形，并持续作用于连续子序列。测试集的遮挡由另一套流程生成，训练与测试的遮挡来源不同，这是评测公平性的关键前提，后文还会回到这一点。

训练分两段：先只用视觉预训练姿态、形状与表情三个编码器 50 个轮次，监督包括关键点损失、表情正则、时间平滑损失与身份一致性形状正则，预训练时也施加合成遮挡；再用双模态核心训练 10 个轮次，姿态与形状编码器冻结，图像到图像翻译器全程冻结。优化器为 Adam，初始学习率 \(1\times10^{-3}\)，余弦退火每轮重启，批大小为 8 段序列、每段 25 帧。补充材料称全部模型在 NVIDIA H100 GPU 上训练，总时间约 1 天。

### 合成遮挡与真实物理遮挡下几何误差和时间相关如何变化

#### 基准、评测口径与公平性前提

评测用两个互补基准。VOCASET-occl 在 VOCASET 上用 Gemini 2.5 Flash Image 生成手与麦克风遮挡，每位受试者有 3 种遮挡样式、40 个句子，遮挡时长在每段序列的 20% 至 100% 之间随机；FAVOR-bench 有 24 名参与者，每人做 7 种情绪的 7 个句子，每句各录一次无遮挡与一次真实物体遮挡，共 \(24\times14=336\) 段序列。两套基准都不用于训练或模型选择，测试时只给正面单目视频与音频。

两个基准的样本计数按各自原始单位呈现，序列、帧与图像的计数不直接跨基准比较。FAVOR-bench 的独特之处在于说话时嘴前真实放着报纸、麦克风、风扇、杯子、手柄、手机或手，物体与发音相互影响；合成遮挡只是把遮挡贴到原本无遮挡的表演上，保留的是未遮挡时的口型。FAVOR-bench 用五台 Intel RealSense D435i 深度相机采集，正面一台、侧面四台，遮挡时排除正面彩色与深度流，只用其余四台未遮挡视角构建逐帧参考网格。

为隔离表情精度，所有方法的身份混合系数都替换为 SHeaP 预测结果，SHeaP 是 NoW 基准上仅次于 MICA 的最佳形状估计器，而 MICA 因与 SMIRK、FAVOR 的身份编码器共享监督被排除。空间指标逐帧对齐预测与真值网格，时间指标只对齐第一帧以保留运动动态；补充材料说明对齐为 Procrustes 对齐，含平移、旋转与均匀缩放。几何指标单位为 mm，LV2V 与 FV2V 是嘴部与全脸的平均逐顶点距离，LColl 是上下唇穿透帧的百分比，FDD-U 与 FDD-L 是上下区域逐顶点时间运动幅度的偏差，DTW-L 是口型开合时间序列的路径归一化距离，APCC 与 ACCC 分别是 Pearson 相关与 Lin 一致性相关。

#### 定量结果

主结果先看合成遮挡的 VOCASET-occl。表中几何指标单位为 mm，LColl 单位为 %，数值越小越好的是 LV2V、FV2V、LColl、FDD-U、FDD-L 与 DTW-L，越大越好的是 APCC 与 ACCC。FOCUS 因 BFM 拓扑不兼容只报 LColl、DTW-L、APCC 与 ACCC，缺失项在表中以横线保留空缺。

| 方法 | LV2V | FV2V | LColl | FDD-U | FDD-L | DTW-L | APCC | ACCC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FAVOR | 3.29 | 3.55 | 0.20 | 0.70 | 0.43 | 1.29 | 0.627 | 0.509 |
| MD [24] | 3.67 | 4.07 | 4.73 | 0.80 | 0.59 | 1.77 | 0.472 | 0.256 |
| MD-V [24] | 3.93 | 4.35 | 14.57 | 0.91 | 0.66 | 1.82 | 0.286 | 0.139 |
| SMIRK [34] | 5.29 | 4.02 | 83.01 | 0.99 | 0.88 | 1.73 | 0.238 | 0.177 |
| TEASER [32] | 5.72 | 4.83 | 42.38 | 1.40 | 0.87 | 1.89 | 0.279 | 0.162 |
| SHeaP [37] | 4.17 | 4.28 | 40.43 | 1.19 | 0.74 | 1.72 | 0.131 | 0.113 |
| FOCUS [30] | – | – | 63.52 | – | – | 2.99 | 0.218 | 0.067 |
| OFER [38] | 3.44 | 3.64 | 9.93 | 0.69 | 1.11 | 2.03 | 0.153 | 0.111 |

在 VOCASET-occl 结果的 8 行中，FAVOR 在多数指标列上方向占优：LV2V 为 3.29 mm，FV2V 为 3.55 mm，LColl 为 0.20%，APCC 为 0.627，ACCC 为 0.509。例外是 FDD-U 列（越低越好），OFER 为 0.69，略优于 FAVOR 的 0.70。与音视频基线 MD 相比，FAVOR 的 LColl 从 4.73% 降到 0.20%，时间相关从 0.472 升到 0.627。纯视觉的 SMIRK 与 TEASER 的 LColl 分别高达 83.01% 与 42.38%，说明只看画面时上下唇穿透很常见；OFER 的 LV2V 为 3.44 mm 接近 FAVOR，但 FV2V 为 3.64 mm、APCC 仅 0.153，几何接近与时间同步分开解读。

真实物理遮挡的 FAVOR-bench 遮挡子集上，FAVOR 的 LV2V 为 3.34 mm、FV2V 为 3.30 mm、LColl 为 0.12%、DTW-L 为 1.77 mm、APCC 为 0.594、ACCC 为 0.419；MD 对应为 4.12 mm、4.06 mm、2.38%、2.05 mm、0.436 与 0.289，MD-V 与 SMIRK 的 LColl 更高，分别为 4.91% 与 52.58%。这组结果的前提是参考网格只由四个侧面视角构建，正面视角的遮挡没有进入真值拟合。

多视角示例能说明参考网格从哪里来。画面上排中间是模型实际输入的正面裁剪，嘴部被麦克风挡住；上排两侧与下排两侧是同一时刻的侧面观测，下排中间是只用侧面信息配准出的 FLAME 参考网格。

![原论文 Figure 4：FAVOR-bench multi-view example.](/audio-research-portal/images/papers/2612.24746/figure-4-209ea5d4a6002e86.png)

*论文图 4：多视角采集示例：正面输入被麦克风遮挡，侧面视角用于构建参考网格（原论文 Figure 4）。*

这张对照的教学价值在于分工：正面视角决定测试输入，四个侧面视角决定评测真值，分工明确。论文设定推理时输入为正面与音频，侧面只在离线构建参考时使用。参考构建还结合稀疏与稠密关键点、DAViD 表面法线、Sapiens 前景掩码与 RealSense 深度，并用 FLAME 先验与顶点、边正则约束。

定性对照按列给出同一帧的不同方法结果。合成遮挡部分从左到右依次是遮挡输入、未遮挡参考输入与各方法网格，真实物理遮挡部分包含 FAVOR-bench 与 CelebV-Text 的野外片段，各列网格呈现不同方法在同一遮挡帧下的口型与面部结构。

![原论文 Figure 6：Qualitative comparisons under occlusion.](/audio-research-portal/images/papers/2612.24746/figure-6-44ad6fac57e532dc.png)

*论文图 6：遮挡条件下的定性对照：合成遮挡、真实物理遮挡与野外片段中的重建结果（原论文 Figure 6）。*

定性图呈现单帧口型与伪影，时间同步程度由 APCC、ACCC 与 DTW-L 的时间序列结果判定。FAVOR 在多行样本中保持张口状态，部分基线出现闭口、唇部粘连或面部结构扭曲；单帧张口状态与语音逐帧同步程度分开判定，前者看定性图，后者看时间序列指标。野外片段的音频与画面来自真实场景，遮挡类型更杂，结论强度弱于有真值网格的两个基准。

### 去掉融合、同步、遮挡增强与时间对齐后哪类指标先坏

消融在 VOCASET-occl 上进行，基础模型由关键点、同步与软动态时间规整三项核心损失组成，唇读与 VGG 感知损失在完整模型中加入。因此消融表中的基础行是基础模型结果，每种去掉一项的差异相对基础行解释。几何指标单位为 mm，LColl 单位为 %，方向与主表相同。

| 方法 | LV2V | FV2V | LColl | FDD-U | FDD-L | DTW-L | APCC | ACCC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Base | 3.04 | 3.34 | 1.74 | 0.68 | 0.45 | 1.44 | 0.58 | 0.44 |
| – Fusion | 2.85 | 3.25 | 3.49 | 0.72 | 0.47 | 1.48 | 0.46 | 0.33 |
| – Sync | 3.53 | 3.42 | 8.01 | 0.74 | 0.50 | 1.82 | 0.41 | 0.24 |
| – Occl | 4.59 | 4.10 | 17.54 | 0.88 | 0.63 | 2.21 | 0.37 | 0.16 |
| – DTW | 3.64 | 3.99 | 7.33 | 0.78 | 0.46 | 1.46 | 0.44 | 0.31 |

去掉融合后 LV2V 从 3.04 mm 降到 2.85 mm、FV2V 从 3.34 mm 降到 3.25 mm，顶点误差略好，但 LColl 从 1.74% 升到 3.49%，APCC 从 0.58 降到 0.46，说明简单拼接能拟合静态位置却损害运动。去掉同步损失后 APCC 降到 0.41、LColl 升到 8.01%，去掉遮挡增强后退化最大，LV2V 升到 4.59 mm、LColl 升到 17.54%、APCC 降到 0.37。去掉软动态时间规整后 LV2V 升到 3.64 mm、LColl 升到 7.33%，时间小位移的容忍度下降。

在 FAVOR-bench 遮挡样本上去掉音频后，LV2V 从 3.34 mm 升到 3.66 mm，FV2V 从 3.30 mm 升到 3.38 mm，LColl 从 0.12% 升到 0.50%，DTW-L 从 1.77 mm 升到 2.17 mm，APCC 从 0.594 降到 0.334，ACCC 从 0.419 降到 0.206。FDD-U 保持 0.24 mm 不变，其余指标呈现退化方向。音频的价值主要体现在嘴部区域与时间同步，上半脸运动幅度保持稳定。

人工听测与视觉偏好是另一类证据。研究用 VOCASET-occl 与 CelebV-Text 的挑战片段，50 名参与者每人回答 24 个成对问题，两套数据各 12 个，呈现顺序随机，并提供平局选项。参与者同时看到输入视频与两个三维重建，被问哪一个运动更合理且同步更好，论文报告 FAVOR 在所有对比中都被一致偏好。这项证据反映感知合理性，几何误差以毫米计，两类证据口径分开呈现，偏好率与毫米误差分别解读。

计算开销在单张 NVIDIA A100 GPU 上按每段序列测量，表中时间单位为 ms 每段，参数量单位为 M。原文给出每段序列的平均时间，实时率换算需要每段序列时长信息，补充时长后可进一步换算。FAVOR 与 MD 参数量相同，差别在融合方式与监督。

| 方法 | 时间 | 参数量 |
| --- | --- | --- |
| SMIRK [7] | 28 | 3.6 |
| TEASER [5] | 28 | 3.6 |
| MD [3] | 33 | 126.0 |
| FAVOR | 37 | 126.0 |
| SHeaP [9] | 420 | 87.0 |
| OFER [10] | 24000 | 633.7 |

FAVOR 每段 37 ms，只比 MD 的 33 ms 略高，论文称交叉注意力的额外开销很小；SMIRK 与 TEASER 每段 28 ms、参数量仅 3.6 M，纯视觉回归更轻。SHeaP 每段 420 ms、87.0 M 参数，OFER 每段 24000 ms、633.7 M 参数，生成式方法的代价高出两个数量级。选型时要把参数量与时间一起看：FAVOR 的 126.0 M 参数主要来自双模态编码，并非注意力本身。

### 干净音频、冻结翻译器与身份归一化留下的边界

#### 局限与结论前提

补充材料列出的局限有三点。第一，冻结的图像到图像翻译器主要在未遮挡人脸上训练，输入遮挡很重时最终输出质量可能下降。第二，表情编码器的视觉特征来自 MobileNet，计算高效但可能限制特征丰富度。第三，当前评测在相对干净的音频条件下进行，噪声音频的鲁棒性系统研究留待后续补充；若画面被遮挡且音频来自画外另一人，模型可能生成与背景说话人对应的口型。

主表结论有明确前提：身份被统一替换，所以比较的是表情与运动，各方法独立的形状估计能力分开评估；身份与姿态分支沿用 SMIRK，论文的贡献集中在表情恢复。合成遮挡基准保留未遮挡表演的口型，真实物体改变发音的现象由 FAVOR-bench 记录。推理是否因果、是否流式、前瞻窗口如何定义，原文只给出局部带宽 5 帧，部署级延迟定义留待补充，因果流式设定以补充定义为准。

从执行顺序看，训练先用纯视觉方式预训练姿态、形状与表情三个编码器 50 轮，再进行 10 轮音视频联合训练，后一阶段冻结姿态与形状编码器以及图像到图像翻译器。融合时视觉特征作为查询、音频特征作为键和值，局部偏置惩罚时间距离较远的帧对，带宽为 5 帧且在 4 个注意力头之间共享，过滤后的音频特征与视觉特征拼接后经时间卷积得到表情参数。训练中以 25% 概率分别丢弃音频或视觉，视觉被丢弃时跳过跨模态过滤并直接传播音频特征；合成遮挡只加在输入上，各项损失仍对未遮挡的原始帧计算。帧级关键点损失与唇读损失负责逐帧对齐，软动态时间规整版本容忍邻近帧的小幅时间偏移，感知损失只作用于非嘴部区域，表情正则抑制不真实的表情参数。

#### 复现与工程边界

复现需要分清三件事：论文称源代码、预训练模型与新基准将公开，补充材料称代码与模型将为研究目的发布；来源记录显示作者资源的可达状态待确认，当前下载与运行条件以资源记录为准。训练数据为 LRS3、MEAD 与 ViCo，评测基准为 VOCASET-occl 与 FAVOR-bench。重建 FAVOR-bench 参考网格需要五相机采集、MOCHI 配准与多源关键点、法线、深度融合，工作量远大于只跑推理模型。

工程选型可按遮挡频率与音频可靠性分开判断。嘴部大多可见且设备受限时，28 ms、3.6 M 参数的纯视觉回归更轻；遮挡频繁且音频同步干净时，FAVOR 在唇部穿透与时间相关上的收益更值得付出 126.0 M 参数的代价；音频嘈杂、错位或来自画外人时，部署决策需要补充噪声与错位条件下的验证结果。后续验证应优先补噪声与错位音频、重遮挡强度分档以及流式延迟，干净合成遮挡上的平均误差继续优化作为辅助证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频帧率 25 fps，音频特征帧率约 50 Hz，训练序列每段 25 帧，局部注意力带宽 5 帧；原文未披露音频采样率、码率与前瞻延迟，推理时间见计算规格
- **训练与评测数据**：训练使用 LRS3、MEAD 与 ViCo，评测使用 VOCASET-occl 与 FAVOR-bench，两者均未用于训练或模型选择；FAVOR-bench 含 24 名参与者、336 段序列
- **算力与训练耗时**：补充材料称全部模型在 NVIDIA H100 GPU 上训练，总训练时间约 1 天；推理时间在单张 NVIDIA A100 GPU 上测量
- **核心超参数与配置**：Adam 优化器，初始学习率 \(1\times10^{-3}\)，余弦退火每轮重启，批大小 8 段序列、每段 25 帧；软动态时间规整参数 \(\gamma=0.1\)，对比同步温度 \(\tau_c=7\times10^{-2}\)，交叉注意力 4 头，局部带宽 5 帧，模态丢弃概率各 25%，合成遮挡概率 50%
- **推理速度与部署开销**：FAVOR 每段 37 ms、126.0 M 参数，MD 每段 33 ms、126.0 M 参数，SMIRK 与 TEASER 每段 28 ms、3.6 M 参数，SHeaP 每段 420 ms、87.0 M 参数，OFER 每段 24000 ms、633.7 M 参数，均为单张 NVIDIA A100 GPU 测量
- **开源产物与协议状态**：论文称源代码、预训练模型与新基准将公开，补充材料称代码与模型将为研究目的发布；本次核验未发现来源绑定且完成状态验证的作者资源，不能确认当前可下载状态
- **附录与补充材料要点**：补充材料含实现细节、MD 复现配置、合成遮挡示例、测试集遮挡示例、评测协议、用户研究细节、计算开销、额外定性结果、局限与伦理考虑

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24746v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VOCASET-occl 上 LV2V 3.29mm 低于 MD 3.67mm、LColl 0.20% 低于 4.73%、APCC 0.627 高于 0.472，FAVOR-bench 上 LV2V 3.34mm 低于 MD 4.12mm。

- 核心优势：局部约束跨模态注意力、融合前 InfoNCE 同步损失与 Soft-DTW 双层监督构成可验证的时序一致性改进机制。

- 核心优势：表 4 消融 Base 行（LV2V 3.04、LColl 1.74%、DTW-L 1.44mm，非表 2 完整模型 0.20%/1.29mm）去掉遮挡增广后 LColl 升至 17.54%、DTW-L 升至 2.21mm。

- 主要短板：并非全指标最优：OFER 的 FDD-U 0.69mm 略低于 FAVOR 的 0.70mm，FAVOR-bench 上 FDD-L 与 SHeaP 同为 0.42mm 并列，且去掉融合时顶点误差反而改善。

- 主要短板：MD 基线为作者重实现而非官方代码，FAVOR-bench 参考网格来自多视角配准而非独立扫描真值，偏好实验未报统计检验且 SMIRK/SHeaP 两行文本层错位。

- 主要短板：评测限于相对干净音频，噪声音频、画外说话人声音与重度遮挡下冻结翻译器退化尚未系统验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
