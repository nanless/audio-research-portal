---
title: "MJEPA: A Simple and Scalable Joint-Embedding Predictive Architecture for Audio-Visual Learning"
date: 2026-11-29
draft: false
description: "MJEPA 用一个共享编码器与纯 L1 预测目标解决双编码器复杂损失难以协同的问题，关键证据是跨模态预测将 AudioSet-20K 冻结平均精度均值从共享无对齐的 32.38 提升至 45.44，并以无对比目标实现接近对比方法的检索召回率，代价是九项损失与大规模视频数据依赖且未报告方差与部署开销。"
tags: ["自监督学习", "音频分类", "音视频理解", "视频动作识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单一共享编码器如何靠预测目标实现音视频互益"
paper_digest_original_title: "MJEPA: A Simple and Scalable Joint-Embedding Predictive Architecture for Audio-Visual Learning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5500"
paper_digest_workbench_source_sha256: "04c054c2f5ad0b54b9232daabebe75083988909a74c9fdae14e20221e7855821"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5500"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11015.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MJEPA 用一个共享编码器与纯 L1 预测目标解决双编码器复杂损失难以协同的问题，关键证据是跨模态预测将 AudioSet-20K 冻结平均精度均值从共享无对齐的 32.38 提升至 45.44，并以无对比目标实现接近对比方法的检索召回率，代价是九项损失与大规模视频数据依赖且未报告方差与部署开销。"
paper_digest_reader_sections: [{"heading":"音视频自监督为何难以共用一个编码器","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单一共享编码器与纯预测目标的总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"模态内预测守住细节跨模态预测拉齐语义","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从记号化到分布式训练的完整实现","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"冻结探针下的渐进增益与检索验证","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界前提代价与复现核对","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["FAIR at Meta, New York, USA","New York University, New York, USA"],"name":"Revant Teotia"},{"affiliations":["FAIR at Meta, Paris, France"],"name":"Adrien Bardes"},{"affiliations":["FAIR at Meta, Montreal, Canada"],"name":"Michael Rabbat"},{"affiliations":["New York University, New York, USA"],"name":"Sumit Chopra"},{"affiliations":["FAIR at Meta, New York, USA"],"name":"Matthew Muckley"},{"affiliations":["FAIR at Meta, Montreal, Canada"],"name":"Nicolas Ballas"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f490d44addcfae865263841343e07fe370dbac87243716b2788854fe4fd22f13","url":"/audio-research-portal/client/papers/2026-11-29/conference-da2f5d0b2fea77ed13074e77/citation.bib"},"citation.json":{"sha256":"c84c136f3c94d012a84079748a1cd1c00ec907be81d256af3f965efc05b861b4","url":"/audio-research-portal/client/papers/2026-11-29/conference-da2f5d0b2fea77ed13074e77/citation.json"},"citation.ris":{"sha256":"daba64532ce72761c8edd2eb42ac46cbe85d6abfe34a85112090fc9f8ab04ecb","url":"/audio-research-portal/client/papers/2026-11-29/conference-da2f5d0b2fea77ed13074e77/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"042f7d910f08a8dc600a487d33065a3d24a8b6a2ff7d58783e3145e2fa8d0d0b","url":"/audio-research-portal/client/papers/2026-11-29/conference-da2f5d0b2fea77ed13074e77/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5500"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5500"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11015.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7e327ed07585b820ce6d69c07a94d39933da80feff53b8e0e537c0fd70f4baff"
paper_digest_api_reader_plan_sha256: "acedb574df528b63416df744b8eb668fa5f0a3607a9af9ea01b5541c5b08e70c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a2ad3955c3d91fbaa9155254142b962787719ff83cee41349a2ad97212b7cdd2"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "58f55cce31837f1879c3ac165fb2ab997adab098b8379e5d662d405e90b1f155"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "299c3131f150fba64e997ac24bfe9d745720ed9ab5a9e5d1ff1c1a3d4953df0d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6c73b516126a4fba113fbbc4648d70b1b902d1815fa2a97a85b511a934b88e0d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.video-action-recognition","label":"视频动作识别"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 单一共享编码器如何靠预测目标实现音视频互益

> 英文题目：*MJEPA: A Simple and Scalable Joint-Embedding Predictive Architecture for Audio-Visual Learning*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5500`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5500) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11015.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Revant Teotia：FAIR at Meta, New York, USA；New York University, New York, USA
- Adrien Bardes：FAIR at Meta, Paris, France
- Michael Rabbat：FAIR at Meta, Montreal, Canada
- Sumit Chopra：New York University, New York, USA
- Matthew Muckley：FAIR at Meta, New York, USA
- Nicolas Ballas：FAIR at Meta, Montreal, Canada

## 📌 核心摘要

**问题与瓶颈：** 本文处理无标注视频中的音频与视觉联合表征学习，输入为 10 秒视频片段及其伴随音频，输出为可冻结复用于音频、视频与音视频分类的通用表征。主流音视频自监督路线为音频、视频各设专用编码器，再叠加对比损失、掩码重建与重数据增强，架构割裂使两种模态难以在同一空间协同，也难以吸纳异构单模态数据扩展。更根本的失效在于朴素参数共享不能自动对齐语义，同一组权重被两种模态目标向不同方向牵引。论文在 AudioSet-20K 冻结评估中观察到共享而无对齐时音频与视频均跌破单模态基线，说明缺少显式跨模态约束是共享架构退化的直接原因。

**核心思路与方法架构：** 与最接近的 V-JEPA 与 A-JEPA 单模态基线相比，实质增量是保留掩码嵌入预测范式，改为单一共享 ViT 编码器处理音频、视频与拼接音视频三种输入，并以同一 L1 联合嵌入预测损失同时约束模内与跨模态预测。沿单条 10 秒样本看，音频先转为对数梅尔谱、视频切为时空管块，分别经 2D 卷积与 3D 卷积投射到共享维度，再叠加可学习模态嵌入与正弦位置嵌入后送入共享上下文编码器。编码器设 ViT-L 300M 与 ViT-g 1B 两种规模，帧内预测器为 384 维窄 ViT，跨模态预测器为独立 3 层 MLP。编码器输出可见标记的多层特征经 2 层 MLP 融合，由共享预测器结合掩码标记预测 EMA 目标分支的被掩码表征，目标分支对完整输入编码并停止梯度。跨模态分支仅取末层特征做全局池化，再经轻量 MLP 从掩码源模态预测另一模态的池化表征，以高层语义对齐替代无自然对应的标记级对齐。训练时上下文编码器与两类预测器更新而目标编码器以指数滑动平均更新，评测时编码器冻结并训练轻量注意力探针，预训练与评估均为离线整段处理，不设因果或流式约束，从而解除无对齐共享的双向牵制。

**关键实验与核心代价：** 在 AudioSet-20K 冻结评估中，基础 MJEPA ViT-L 音频为 38.89 mAP，高于最强冻结基线 EquiAV 的 34.25 mAP，视频为 25.38 mAP，高于 EquiAV 的 18.60 mAP，音视频为 42.90 mAP，高于 EquiAV 的 38.60 mAP。数据与模型扩展后 ViT-g 达到 40.97 mAP、29.82 mAP 与 45.44 mAP，其中冻结视频单模态 29.82 mAP 高于全微调基线最高 25.70 mAP。音频侧冻结 ViT-g 在 ESC-50 上准确率为 96.9%，高于微调最优 XKD 的 96.5%，在 FSD50K 上为 65.8 mAP，高于微调最优 EquiAV 的 62.6 mAP。视频侧 ViT-g 在 Kinetics-400 上 top-1 准确率为 85.0，在 SSv2 上为 73.9，接近使用约 10 倍视频数据的 VJEPA2 ViT-g 的 86.6 与 75.3。主导收益来自跨模态对齐与联合编码，共享无对齐时音频从 30.87 mAP 降至 28.70 mAP、视频从 19.84 mAP 降至 17.90 mAP，加入跨模态预测后回升，联合编码与额外视频数据进一步同时改善音频与视频。最显著代价是扩展至 1B 参数与混合大规模训练，原文未披露训练、推理时延或吞吐实测，跨模态检索在无对比损失下仍与对比方法接近，验证了语义对齐质量。

**适用边界与深读导览：** 上述结论成立前提是冻结编码器加注意力探针的分类与检索评估，所用基准为 AudioSet-20K、ESC-50、FSD50K、Kinetics-400 与 SSv2，未覆盖生成、细粒度定位、缺失模态鲁棒性与端侧实时部署。所有基线均使用 ImageNet-1K 预训练而 MJEPA 从零训练，FSD50K 因多阶段人工校验被原文视为比 AudioSet-20K 更可靠的音频基准。欲深究掩码预测与跨模态损失形式可查阅下文方法概述中的公式与架构展开，欲核对渐进消融与跨基准对比可查阅下文实验结果中的关键表格与检索说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音视频自监督为何难以共用一个编码器

视频与音频在自然视频中天然共存，理想的自监督表示应当同时利用两种信号。既有路线多为每个模态各训练一个专用编码器，再以对比损失、掩码重建或蒸馏的组合进行约束。这类设计在 AudioSet 等多标签事件分类上取得进展，但结构复杂，对增强与负样本依赖较重，也难以直接吸纳单模态大规模数据。

更深层的矛盾在于共享参数的尝试往往适得其反。多篇工作指出，把音频与视频编码器合并为一个共享主干后，单模态性能反而低于各自独立训练的专用模型。原因在于两种信号的底层统计差异较大，若仅用各自模态内的掩码预测进行训练，梯度会把同一组权重拉向不同方向，缺乏显式的语义对齐约束，跨模态协同也就无从谈起。

联合嵌入预测架构为统一建模提供了另一种思路。它不在像素或波形层面重建，而是在隐空间中预测被遮挡片段的表示，目标分支通常采用指数滑动平均编码器并配合停止梯度以避免表示坍缩。该范式已在图像、视频与音频单模态上得到验证，但此前多为单模态实例化，如何将其扩展到音频与视频的联合学习，并证明跨模态预测确有增益，仍是未解决的核心问题。

本文解读的 MJEPA 正是围绕这一矛盾展开。输入为 10 秒视频片段的音频与画面，输出为冻结编码器产生的通用特征，供下游注意力探针完成分类或检索。评测采用冻结协议而非全量微调，以更直接地衡量表示本身的质量。关键待验证假设是，仅用预测类目标与单一编码器，能否实现正向迁移，并随数据与模型规模持续提升。

### 单一共享编码器与纯预测目标的总览

与最近的音视频自监督基线相比，MJEPA 的实质增量在于做减法。保留的是视觉 Transformer 主干与掩码预测思想，替换的是双编码器与混合目标。音频频谱图经二维卷积、视频管状块经三维卷积映射到同一嵌入空间后，共用同一个编码器与同一个模态内预测器。训练仅使用 L1 形式的联合嵌入预测损失，不使用对比损失、重建损失、负样本与重度增强。共享编码器同时处理音频、视频与两者拼接 3 种输入，模态内预测器负责补全被遮挡记号，跨模态预测器负责拉近不同来源表示，这种分工使细节刻画与语义对齐在同一空间内协同完成。该减法并不削弱表达能力，反而通过统一参数空间让音频事件与视觉场景在同一表示中相互印证。

下图左侧对比了既有复杂路线与本文极简路线的结构差异，中间给出共享编码器与两类预测器的汇合方式，右侧雷达图则汇总了冻结特征在 7 个基准上的相对包络，阅读时可先沿箭头区分主路径，再对照蓝色多边形与两条既有最优曲线的包围关系。

[![原论文 Figure 1：Overview of MJEPA. (a) Prior AV-SSL methods typically combine modalityspecific encoders with a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-1.png)

*论文图 1：既有双编码器复杂路线与单一编码器纯预测路线的结构对比及七个基准冻结评测包络（原论文 Figure 1）。*

左侧紫色音频编码器与绿色视频编码器分别接入红色复杂对比损失、重建损失与复杂增强模块，并标注了 4 个不利于扩展的短板。中间单一编码器同时接收遮挡与未遮挡的音频、视频与音视频拼接输入，下方灰色块同时承担模态内预测与跨模态预测，最终汇入 L1。右侧雷达包含 AS20K 音视频 45.3、视频 29.6、音频 40.0、ESC-50 96.5、FSD50K 64.4、K400 84.7 与 SSv2 73.3 7 个轴，蓝色 MJEPA ViT-L 多边形在各轴上均处于最外层，未出现被红色最优或灰色次优反超的例外。雷达外扩的含义是同一套冻结参数在多任务上同时占优，而非针对单任务调优的结果。

这种设计的另一优势是天然支持异构数据。音频、视频与音视频拼接均被视为同一种序列输入，只是记号来源不同，因此仅有视频的数据可直接计算视频模态内损失，无需修改结构。基座模型为 ViT-L 300,000,000 参数，扩展版为 ViT-g 1,000,000,000 参数，预训练数据从 AudioSet-2M 约 1,800,000 个 10 秒片段扩展到再加 VideoMix2M 约 2,000,000 个视频。信号规格上，音频统一转为 1,024 × 128 对数梅尔频谱并按均值 -4.268 与标准差 4.569 归一化，视频基座裁剪为 224，扩展模型为 256。冻结评测时编码器不再更新，仅训练轻量探针，从而更直接反映表示本身的质量。

### 模态内预测守住细节跨模态预测拉齐语义

方法的核心是九项 L1 预测的无加权求和。三项模态内损失分别对应音频到音频、视频到视频与拼接音视频到拼接音视频，六项跨模态损失覆盖音频、视频与拼接三者之间的两两方向。所有任务共用同一编码器与同一指数滑动平均目标编码器权重，梯度仅流经上下文编码器与预测器，目标侧施加停止梯度。这种不对称设计旨在避免表示坍缩，目标表示随指数滑动平均缓慢更新，为上下文预测提供稳定参照。指数滑动平均目标随训练缓慢跟随，既保持稳定，又保留对新分布的适应能力。

#### 模态内分支的掩码预测

以 1 秒音频信号为例理解张量流有助于把握全貌。原文披露的完整 10 秒片段对应 1,024 × 128 频谱，若按比例折算，1 秒约对应 102 帧左右的时频块，经二维卷积切分后形成若干音频记号。视频侧则按管状块切分，两种记号分别叠加各自的二维或三维正弦余弦位置嵌入与可学习模态嵌入后，送入共享编码器。教学例子仅用于示意帧率变化方向，原文未披露每秒精确记号数，此处不虚构具体维度数值。模态内预测只在被遮挡位置计算损失，可见位置不直接施加约束，从而迫使模型从上下文推断缺失语义，而非记住低层细节。

下图上半部分分三行展示了模态内预测的完整数据流，颜色区分了音频紫色记号、视频绿色记号与蓝色掩码记号，阅读时可重点观察共享编码器、共享预测器与指数滑动平均编码器三者的位置关系，以及掩码记号在何处拼接、何处移除。

[![原论文 Figure 2：MJEPA architecture. A single shared encoder Eθ is trained across multiple prediction tasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-2.png)

*论文图 2：三路模态内掩码预测与池化跨模态预测的编码器与预测器数据流（原论文 Figure 2）。*

每行左侧为遮挡输入，中间黄色共享编码器输出可见记号表示，拼接蓝色掩码记号后送入灰色共享预测器，右侧橙色共享指数滑动平均编码器处理完整未遮挡输入。红色虚线汇入的 L1 仅在被遮挡位置计算，目标侧标注停止梯度。第三行拼接输入同时包含紫绿两色记号，说明联合编码允许编码器在预训练阶段直接见到完整音视频上下文。跨模态部分以音频到视频为例，遮挡音频经共享编码器后先做平均池化，再经三层多层感知机的轻量预测器去逼近未遮挡视频的池化表示，同样采用 L1。池化对应整段语义的整体逼近，与逐记号重建形成互补。

#### 跨模态分支的池化预测

跨模态分支的关键直觉在于只对齐高层语义。低层频谱纹理与画面纹理缺乏一一对应，强行逐记号对齐会引入干扰，因此原文仅对最后一层输出做全局平均池化，再用 6 个独立的轻量多层感知机分别建模不同方向。模态内分支则采用多层特征融合，抽取 ViT-L 第 5、11、17、23 层或 ViT-g 第 9、19、29、39 层的中间特征拼接后经两层多层感知机投影，以保留丰富的层级细节。这种分工使细节重建与语义拉齐互不干扰，共同驱动共享编码器向跨模态一致的表示收敛。全局池化还避免了音频与视频在时间粒度上难以对齐的问题，使跨模态目标更关注事件级对应。

### 从记号化到分布式训练的完整实现

记号化与嵌入是异构输入统一的第一步。音频分支用二维卷积处理对数梅尔频谱，视频分支用三维卷积处理时空管，之后各自加上位置嵌入与模态嵌入。音频采用二维正弦余弦绝对位置嵌入刻画时间与频率，视频采用三维版本刻画时间、高度与宽度。共享上下文编码器处理遮挡后的可见记号，目标分支的指数滑动平均编码器处理完整输入并在掩码位置抽取多层特征，预测器输出在移除未遮挡位置后与目标计算 L1。多层特征在嵌入维度拼接后经两层投影回到模型维度，既保留浅层纹理，也保留深层语义。

下图以联合音视频模态内预测为例细化了上述流程，顶部展示遮挡音频与视频如何分别卷积化与嵌入相加，中部展示多层特征拼接与投影，底部展示目标分支的特征抽取，阅读时可沿从左到右、从上到下的箭头追踪可见记号与掩码记号的汇合与分离点。

[![原论文 Figure 4：Detailed architecture of MJEPA, illustrated for the joint audio-video intramodal prediction…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-4.png)

*论文图 4：联合音视频模态内预测的记号化多层融合与目标分支特征抽取细节（原论文 Figure 4）。*

左上遮挡音频与遮挡视频分别经 2D Conv 与 3D Conv 得到记号，再与各自的位置嵌入和模态嵌入相加后进入黄色共享编码器。编码器引出的多层特征经拼接后送入白色多层感知机投影模块，再与蓝色掩码记号拼接并叠加预测器专用的上下文嵌入、位置嵌入与模态嵌入，进入灰色共享预测器。左下未遮挡音频与视频经同一结构的橙色指数滑动平均编码器得到多层特征，移除未遮挡记号后保留掩码位置表示，与预测器输出在红色 L1 处比较，目标侧标注停止梯度。跨模态预测器未在此图中绘制，原文明确其仅作用于池化后的最后一层特征，因此与本图的逐记号路径形成对照。

#### 优化与数据切分

训练与数据扩展策略同样围绕共享结构展开。基座 ViT-L 在 AudioSet-2M 上训练 150,000 步，批大小 512，裁剪 224，学习率从 6e-4 余弦衰减至 1e-6，指数滑动平均系数从 0.999 余弦升至 1.0。扩展模型在 AudioSet-2M 加 VideoMix2M 上预训练 150,000 步，批大小分别为 2,560 与 2,880，其中配对音视频与纯视频按 512 对 2,048 与 576 对 2,304 切分计算，视频单独损失乘以 5.0 的平衡系数，再经 12,000 步 64 帧的冷却阶段将学习率线性衰减至零。优化器为 AdamW，参数为 β1 0.9 与 β2 0.995，全程采用 bfloat16 精度，梯度经全归约合并后单步更新。不同来源数据在各自设备分片上独立前向，仅在梯度层面汇合，使纯视频数据无需配对音频即可贡献视频模态内目标。掩码比例按模态分别设定，音频遮挡比例更高，以匹配频谱冗余与视频时空冗余的差异。

### 冻结探针下的渐进增益与检索验证

评测统一采用冻结协议。编码器参数固定，仅在其输出记号上训练一个轻量注意力探针，该探针由可学习查询记号经交叉注意力汇聚后接 4 个 Transformer 块与线性分类头构成。音频侧在 AudioSet-20K 与 FSD50K 上报告平均精度均值，在 ESC-50 上报告准确率，视频侧在 Kinetics-400 与 Something-Something-V2 上报告前 1 准确率，检索侧报告召回率。原文用同一探针重测了基线方法，并报告其显著强于既有线性探针结果，例如某对比掩码方法音频结果从 8.7 提升至 21.66。所有基线多使用 ImageNet-1K 预训练，而 MJEPA 从零开始训练，这一差异在解读优势时需要一并考虑。冻结方式更能反映表示本身的可迁移性，避免微调掩盖预训练质量的差异。

下图展示了在 AudioSet-20K 上从单模态基线到完整模型再到数据与模型扩展的渐进曲线，横轴为架构阶段，纵轴为平均精度均值，蓝、红、绿 3 条折线分别对应音频、视频与音视频。阅读时可先定位中间浅红阴影的无对齐共享编码器凹陷，再观察跨模态对齐与联合编码如何改变斜率，最后对比数据扩展与模型扩展的不同贡献，从而理解对齐先行再谈扩展的因果顺序。

[![原论文 Figure 3：Progressive ablation of architecture and scaling on AS20K.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d680407cde7/figure-3.png)

*论文图 3：从单模态基线到对齐联合编码再到数据与模型扩展的渐进平均精度均值曲线（原论文 Figure 3）。*

纵轴为 AS20K mAP，范围约 12 至 55，横轴 7 个阶段依次为仅音频编码器、仅视频编码器、无对齐共享编码器、增加跨模态对齐、联合音视频编码、增加数据、扩大模型。蓝色音频线从 30.87 微降至 28.70 后升至 33.52、38.89、40.00 与 40.97，红色视频线从 19.84 降至 17.90 后升至 19.58、25.38、29.63 与 29.82，绿色音视频线从 32.38 升至 36.34、42.90、45.31 与 45.44。浅红阴影标注无对齐时共享编码器损害双模态，3 条线在该处均出现低谷或停滞，后续跨模态对齐、联合编码与扩展均带来单调提升，不存在趋势反转的例外。数据扩展阶段视频提升幅度最大，模型扩展阶段则趋于平缓，说明两者分工不同。

#### 模态内与跨模态预测分工

模态内预测与跨模态预测分工不同。模态内分支融合编码器多个中间层特征再经共享预测器预测被遮蔽位置，保留层次化细节；跨模态分支仅取末层特征经平均汇聚后由轻量多层感知机在模态间整体预测，因为浅层频谱与纹理细节多为模态特有而高层语义跨模态共享，且音频与视频不存在自然的记号级对应。两者搭配使共享编码器既保持模态内连贯又实现语义对齐，联合音视频编码进一步拼接双流记号学习完整上下文，最终目标为 3 个模态内损失与 6 个跨模态损失的无加权求和。数据扩展时分区处理配对与纯视频样本并加权平衡梯度，从而把视频增量转化为音频增益。

#### 检索对齐的定量证据

下面的精简子表摘自原文完整表 5，保留了音频到视频与视频到音频 2 个方向的召回率，用于检验纯预测目标是否学到可比拟对比学习的语义对齐。检索时音频特征经跨模态预测器生成预测视频表示再按 L1 距离检索，视频到音频方向同理，与训练目标一致，而对比基线多用余弦相似度，该度量差异在比较时需要一并考虑。

| Method | R@1 | R@5 | R@10 | R@1 | R@5 | R@10 |
| --- | --- | --- | --- | --- | --- | --- |
| CAV-MAE [19] | 15.1 | 34.0 | 43.0 | 18.8 | 39.5 | 50.1 |
| EquiAV [27] | 29.6 | 53.7 | 63.1 | 30.1 | 53.3 | 62.9 |
| MJEPA (ours) | 29.3 | 53.7 | 61.8 | 30.6 | 53.4 | 61.3 |

在展示的四行七列精简子表中，MJEPA 未使用任何对比目标，却在多数位置接近最强的对比方法。音频到视频 R@5 上 MJEPA 为 53.7，与 EquiAV 的 53.7 持平，视频到音频 R@1 上 MJEPA 为 30.6，略高于 EquiAV 在该子表对应列的 30.1。但 MJEPA 并非全列最高，例如音频到视频 R@1 的 29.3 低于 EquiAV 的 29.6，音频到视频 R@10 的 61.8 低于 EquiAV 的 63.1。所有评测均为自动召回率，未包含人工听测，原文也未报告方差或置信区间，因此小幅差异不宜过度解读为稳定胜出。检索距离采用 L1，与训练目标一致，而对比基线多用余弦相似度，比较时需注意度量差异。注意力探针只更新少量参数，因此不同方法的比较更聚焦于编码器本身，而非探针容量。

为完整呈现渐进消融的数值轨迹，下表依据正文逐字引文整理各阶段在 AudioSet-20K 上的冻结平均精度均值，表头单位为 mAP，数据格保留原文精度。

| 阶段 | 音频 mAP | 视频 mAP | 音视频 mAP |
| --- | --- | --- | --- |
| 单模态基线 | 30.87 | 19.84 | — |
| 共享编码器无跨模态对齐 | 28.70 | 17.90 | 32.38 |
| 增加跨模态预测 | 33.52 | 19.58 | 36.34 |
| 联合音视频编码 | 38.89 | 25.38 | 42.90 |
| 增加视频数据 | 40.00 | 29.63 | 45.31 |
| 扩大模型至 ViT-g | 40.97 | 29.82 | 45.44 |

该表显示关键转折在于跨模态预测。无对齐共享编码器使音频从 30.87 降至 28.70，视频从 19.84 降至 17.90，增加跨模态预测后回升至 33.52、19.58 与 36.34，联合编码进一步升至 38.89、25.38 与 42.90。数据扩展主要提升视频表示，从 25.38 升至 29.63，同时带动音频从 38.89 升至 40.00，体现了正向迁移。模型扩展至 ViT-g 的增益相对收窄，仅从 45.31 升至 45.44，说明在当前数据规模下继续增大模型的边际收益有限。原文完整表 1 至表 4 中的微调对比与视频基准细节在本精简表未列出，解读最优声明时应以各自表格的同列比较为准。

### 边界前提代价与复现核对

结论成立依赖若干明确前提。第一，所有主要比较均在冻结探针下完成，探针结构本身强于既有线性探针，因此优势部分来自评测头的统一增强，而非纯粹的表示差异。第二，基线多带有 ImageNet-1K 预训练，而 MJEPA 从零训练且使用了更多视频数据，数据量差异约为 10 倍视频量的对比需要谨慎归因。第三，音频事件分类中视觉本就信息不足，视频单模态基线偏低属于任务特性，不宜直接推断视频表示弱。

代价与未验证范围同样清晰。九项损失的无加权求和与多层特征拼接增加了训练计算量，分布式切分与 5.0 的视频损失平衡系数均需超参数搜索，冷却阶段的 64 帧输入进一步推高显存。原文未披露训练硬件型号、总耗时、推理延迟、吞吐与显存占用，也未报告方差、置信区间与失效案例分析。检索上纯预测目标虽接近对比方法，但在视频到音频方向仍略逊于显式时序对齐的对比方法，说明全局池化在细粒度时序对应上存在上限。

复现核对需要区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行，在本次收到的证据中均无可验证的可用链接，因此一律按原文未披露处理，不虚构网址与可运行状态。超参数表与掩码策略在附录中有较完整披露，具备复现训练流程的信息基础，但缺少硬件与耗时细节，实际复现成本难以预估。附录还包含注意力探针结构、VideoMix2M 采样权重与检索实现细节，可作为核对表示质量与对齐质量的补充依据。

工程选型建议应立足冻结通用性。若目标是以一个模型同时服务音频、视频与音视频分类，且希望直接复用冻结特征而不做全量微调，MJEPA 的单一编码器与纯预测损失是简洁可行的起点，尤其适合能持续补充纯视频数据的场景。若目标是细粒度跨模态检索或对时序对齐精度要求极高，则需考虑在全局池化之外引入更具表达力的跨模态预测机制，或结合显式对比约束。原文未提供演示页，解读时应以冻结分类与检索数字为准，不臆测听感优劣。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频为 10 秒片段转 1,024 × 128 对数梅尔频谱，均值 -4.268 标准差 4.569，音频掩码 75% 至 80%，视频基座裁剪 224 扩展模型 256，冷却阶段 64 帧，原文未披露采样率与帧率数值。
- **训练与评测数据**：预训练为 AudioSet-2M 约 1,800,000 个 10 秒配对片段约 5,000 小时，扩展加 VideoMix2M 约 2,000,000 个视频约 136,000 小时，评测为 AudioSet-20K 类别均衡划分 ESC-50 FSD50K Kinetics-400 Something-Something-V2 及 AudioSet 检索子集。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，仅说明多卡分布式按配对与纯视频切分计算并经全归约合并梯度，训练精度为 bfloat16。
- **核心超参数与配置**：优化器为 AdamW 参数 β1 0.9 β2 0.995，基座学习率 6e-4 余弦衰减至 1e-6，扩展模型恒定 5.25e-4 加 12,000 步冷却线性衰减至零，指数滑动平均系数 0.999 至 1.0，批大小 512 与 2,560 及 2,880，视频单独损失系数 5.0，预测器宽度 384，多层取 ViT-L 第 5 11 17 23 层与 ViT-g 第 9 19 29 39 层。
- **推理速度与部署开销**：编码器参数为 ViT-L 300,000,000 与 ViT-g 1,000,000,000，原文未披露延迟吞吐显存与 RTF，评测均为冻结特征加轻量注意力探针。
- **开源产物与协议状态**：本次收到证据中未发现经可用性验证的代码权重数据链接，是否开源权重是否可下载与系统是否可直接运行均按原文未披露处理。
- **附录与补充材料要点**：附录给出图 4 细化结构与表 4 超参数，掩码增强与位置嵌入说明，注意力探针为可学习查询加交叉注意力后接 4 个 Transformer 块，以及表 5 无对比目标检索结果与失效讨论，原文未提供演示页。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5500`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5500) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11015.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：含共享无对齐退化负对照的七步渐进消融完整，跨模态对齐与联合编码带来三态单调提升。

- 核心优势：冻结ViT-g在ESC-50达96.9%与FSD50K达65.8mAP超越全微调最优，视频以约十分之一数据接近VJEPA2。

- 核心优势：单一共享ViT统一三种输入的帧内与跨模态L1预测公式、掩码与多层融合架构披露完整自洽。

- 主要短板：未报告统计显著性与置信区间，检索用L1距离而基线多用余弦相似度，可比性与公平性受限。

- 主要短板：扩展至1B参数与混合大规模训练却未披露训练推理时延或吞吐实测，无部署验证支撑。

- 主要短板：论文中未提及代码链接、模型权重与数据集等任何资源，未发现可验证官方资源URL。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
