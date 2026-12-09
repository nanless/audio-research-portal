---
title: "MuSViT: A Foundation Vision Model for Sheet Music Representation"
date: 2026-11-29
draft: false
description: "针对通用视觉编码器难以表示乐谱符号结构的问题，MuSViT 以掩码自编码在 9,700,000 页乐谱上预训练 ViT 编码器，在全页转录与符号检测上大幅超越通用编码器与专用最优方法，代价是两阶段课程预训练依赖与谱表微调仍未超越最优。"
tags: ["自监督学习", "Transformer", "光学乐谱识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MuSViT 面向乐谱图像的基础视觉表示模型"
paper_digest_original_title: "MuSViT: A Foundation Vision Model for Sheet Music Representation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4829"
paper_digest_workbench_source_sha256: "59fa54a509434196f6ddfd7b4fbc01528d2966bbcbfb21c470ce2f39ff954194"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4829"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7632.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "光学乐谱识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对通用视觉编码器难以表示乐谱符号结构的问题，MuSViT 以掩码自编码在 9,700,000 页乐谱上预训练 ViT 编码器，在全页转录与符号检测上大幅超越通用编码器与专用最优方法，代价是两阶段课程预训练依赖与谱表微调仍未超越最优。"
paper_digest_reader_sections: [{"heading":"乐谱图像为何难以用通用视觉模型直接表示","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MuSViT 两阶段掩码预训练与四任务评估总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"编码器结构与 9,700,000 页多样性语料","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"高遮挡重建如何迫使模型学习音高与时值","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"冻结与微调下四任务精度与未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表示确含乐谱语义但仍受限于评估与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Carlos Penarrubia"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Antonio Rios-Vila"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Eliseo Fuentes-Martinez"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Juan Martinez-Sevilla"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Francisco Castellanos"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"María Alfaro-Contreras"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jorge Calvo-Zaragoza"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"e36fbf87f386990804c7feea2ca568ec25b607504f2807a82c9328f6ccfaa312","url":"/audio-research-portal/client/papers/2026-11-29/conference-d6e1a23972244ec9ad89901d/citation.bib"},"citation.json":{"sha256":"e8adfdd9ad1fbcc7aaeb94eb0c310ddb8c492900a90849ddcd8bcc55c5fef717","url":"/audio-research-portal/client/papers/2026-11-29/conference-d6e1a23972244ec9ad89901d/citation.json"},"citation.ris":{"sha256":"2cdb46f17ded1ef69cfac7d931581d2bb3e341ced7a8407462400c7eb978cc60","url":"/audio-research-portal/client/papers/2026-11-29/conference-d6e1a23972244ec9ad89901d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d8045f6e8b0f78ec95beed1d4159c237c4e88e49fb383b99793544a1fa75af15","url":"/audio-research-portal/client/papers/2026-11-29/conference-d6e1a23972244ec9ad89901d/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4829"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4829"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7632.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cb49455c176fe0fca68e7f62374eb0ba9f162b92e372832d0ea71214302e0e62"
paper_digest_api_reader_plan_sha256: "3fc34d47284ec17095d51ccded27abd30efb12d1af273cec2895b64eceae8675"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e902fa41ae4e8e323233b658e1da3a009c126dc8a427a35b898d530b4e54b02a"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fa1b6dcb60f9df78fb31153b79df7d7d84c164df94eaf33ca2c453d4b6746c06"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7ed933e8c0a7377d964a24ea39f3244d4efefa0318442568ea3c98210d6ca643"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "62a538f788dec0f6995402adafdd7790f73f86883998f8dfea8e88c680e5830d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 MuSViT 面向乐谱图像的基础视觉表示模型

> 英文题目：*MuSViT: A Foundation Vision Model for Sheet Music Representation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4829`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4829) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7632.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 1.5/10 | 可复现 6.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：模型报告

## 👥 作者与机构

- Carlos Penarrubia：机构信息未能从会议 PDF 纯文本可靠映射
- Antonio Rios-Vila：机构信息未能从会议 PDF 纯文本可靠映射
- Eliseo Fuentes-Martinez：机构信息未能从会议 PDF 纯文本可靠映射
- Juan Martinez-Sevilla：机构信息未能从会议 PDF 纯文本可靠映射
- Francisco Castellanos：机构信息未能从会议 PDF 纯文本可靠映射
- María Alfaro-Contreras：机构信息未能从会议 PDF 纯文本可靠映射
- Jorge Calvo-Zaragoza：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 乐谱图像是音乐语言的视觉编码，输入为整页或单行谱面彩色扫描图，输出要求转写为符号序列、检出每个符号的位置与类别或估计整本难度等级。现有光学乐谱识别（Optical Music Recognition，OMR）多为任务专用小数据模型，遇到不同时期刻版风格、手写体与版面伪影时性能急剧下降。通用视觉编码器如 DINOv3-7B、Qwen3-VL、PaliGemma 2 与 Kosmos-2.5 虽见过多类自然图像与图文对，但缺乏对符头、符干、变音记号与五线谱垂直位置等细粒度符号语法的显式建模。冻结编码器直接探针时，这类表示无法同时兼顾符号细节与整页阅读顺序，导致转写错误率居高不下，构成领域专用基础表示缺失的根本瓶颈。

**核心思路与方法架构：** 与通用视觉 Transformer 基线相比，MuSViT（Music Score Vision Transformer）保留 12 层视觉 Transformer（Vision Transformer，ViT）骨干，增量是面向乐谱的掩码自编码器（Masked Autoencoder，MAE）预训练、细粒度图像块、二维正弦位置编码与合成到真实的两阶段课程。单条样本输入 RGB 图像 \(x \in R^{3 \times H \times W}\)，切分为 \(P \times P\) 图像块，块数 \(N = H/P \times W/P\)，每块映射为 768 维向量并叠加二维位置编码，第一阶段在 DeepScoresV2 上用 512 × 512 裁剪、\(P = 16\) 得到 1 024 个图像块并遮蔽 50 %，第二阶段在国际乐谱图书馆计划（International Music Score Library Project，IMSLP）9.7 million 页上用 1 024 × 1 024 全页得到 4 096 个图像块并遮蔽 70 %，编码器仅处理可见块，轻量解码器对遮蔽块做像素均方误差（Mean Squared Error，MSE）重建后丢弃。高遮蔽迫使模型从邻域推断符头位置、时值与序列上下文，仅用随机缩放裁剪保护谱线，主版约 85M 参数、轻量版 384 维约 25M 参数，均为离线整页建模并支持冻结探针或解冻微调。

**关键实验与核心代价：** 整页转写在 Mozarteum 与波兰数字乐谱上，冻结探针符号错误率（Symbol Error Rate，SER ↓）MuSViT 为 16.4%，低于 PaliGemma 2 的 48.6%，微调后为 10.9%，低于任务专用最佳的 20.0%。行组转写在 5 个语料上冻结探针为 18.4%，低于 Qwen3-VL 的 21.0%，微调为 8.6%，略高于任务专用最佳的 8.0%。符号检测在 DeepScoresV2 上冻结探针平均精度均值（mean Average Precision，mAP ↑）为 79.7，高于 DINOv3-7B 的 70.4%，微调 mAP50 为 97.0%，高于当前最佳的 90.5%。难度分类冻结探针 Acc0 为 47.4，高于 PaliGemma 2 的 46.8%，Acc1 为 87.1，高于通用最优的 83.9%，微调 Acc0 为 54.2，高于当前最佳的 38.4%。嵌入与转写距离 Pearson 与 Spearman 相关 MuSViT 系列为 0.606 至 0.714 的正相关，通用编码器为 -0.153 至 -0.009 的负相关。补充材料对通用编码器解冻微调并对比计算量，MuSViT 仍占优且参数量为基线 5–82 倍更小、GFLOPs 为 16–260 倍更高效，但正文未给实测延迟，本文不涉及音频主观听测。

**适用边界与深读导览：** 现有结论成立于印刷与手写、mensural 与现代通用记谱及钢琴谱与多声部总谱覆盖的 11 个公开语料，依赖整页或已切分行组图像质量，对严重污损手稿、低分辨率手机拍摄与非五线谱体系未做验证，staff-level 微调未超越专用最佳也说明单行场景增益有限。项目页 <https://grfia.dlsi.ua.es/musvit> 集中提供预训练权重、预训练与评测脚本，可对照重建示例与注意力热图理解符号级聚焦。欲深究掩码重建目标、二维位置编码作用与课程必要性可查阅下文方法概述和架构，欲核对各任务平均值与细粒度按语料拆分可查阅下文实验结果与补充材料说明。

## 🔗 开源与复现资源

- 演示资源：<https://grfia.dlsi.ua.es/musvit> → <https://grfia.dlsi.ua.es/musvit/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 乐谱图像为何难以用通用视觉模型直接表示

乐谱图像是音乐语言的视觉编码，符头、符干、符尾、临时记号、休止符与谱号的形状和纵向位置同时决定音高与时值，横向排列决定节奏与声部进行，纵向对齐决定多声部同步。这种严格空间语法使乐谱不同于自然图像，邻近符号的身份与位置强烈约束缺失区域应出现的内容，细小密集符号要求切分粒度足够细，整页多谱系版式又要求兼顾全局组织。

#### 记谱特性与识别难点

传统光学音乐识别多在有限标注数据上训练任务专用模型，先由版式分析切分谱表再逐行转录。遇到未见记谱风格、刻版惯例、手写变体、纸张老化与污渍时性能下降明显，极端异质性持续限制泛化。近年通用视觉主干虽可迁移至多种任务，但其预训练未接触乐谱，可能被表层视觉相似误导，外观相近页面可能承载不同音乐内容，反之亦然。若表示空间不与转录内容对齐，转录与定位将同时受损，乐谱这一高度结构化视觉域仍缺乏专用表示层。视觉侧已有自监督视觉变换器与图文预训练模型，音频侧音乐专用预训练在音乐任务上持续优于通用模型，这一反差更凸显乐谱表示缺失的问题。

#### 基础模型定位与评估思路

原文提出音乐乐谱视觉变换器 (MuSViT)，作为首个乐谱基础视觉模型。编码器采用 12 层视觉变换器结构，约 85M 参数，嵌入维度为 \(d = 768\)，另设约 25M 参数的轻量版本以适配受限算力。预训练采用掩码自编码思路，将整页切分为边长为 \(P = 16\) 的互不重叠小块，仅对可见块编码并重建被遮挡像素，损失为仅作用于遮挡块的均方误差，解码器在预训练后丢弃。高遮挡比例迫使模型依据上下文推断应出现符号的形状、谱表高度与序列衔接，而非简单插值纹理，训练仅用随机尺寸裁剪以保持谱线完整。

二维正弦位置编码相较于一维编码显式保留高度信息，有助于直接定位谱线高度而无须隐式学习纵向顺序，非对称编码解码设计使编码器仅处理可见块，可承受细粒度切分带来的上千块长序列。蒸馏类方法依赖强增强，其中高斯噪声易抹除细谱线并破坏音高信息，而重建目标无须外部切分器或预训练教师即可稳健学习，避免领域失配。若跳过合成热身直接在真实页面上训练，模型易陷入维度坍缩，只预测平均像素而非记谱结构，奇异值谱与有效秩分析见补充材料，证实两段课程的必要性。

为适应真实乐谱复杂性，训练分为两段，先在合成语料 DeepScoresV2 上热身以学习基本结构，再转入约 970 万页国际乐谱库扫描页，覆盖约 40 万部作品，涵盖单声部到管弦乐总谱与不同历史刻版风格。第一阶段采用 512 × 512 裁剪与 50% 遮挡比例，每裁剪对应 1024 个图像块，第二阶段采用 1024 × 1024 整页与 70% 遮挡比例，每页对应 4096 个图像块，块尺寸保持不变以延续局部特征。评估覆盖全页转录、谱表级转录、符号检测与难度分类 4 类任务，分为线性探测与微调两种情形，前者冻结编码器只训练轻量任务头以直接比较表示质量，后者解冻编码器联合训练以对标任务专用最优方法。

### MuSViT 两阶段掩码预训练与四任务评估总览

与最近通用基线相比，MuSViT 的实质增量在于领域专用掩码自编码预训练，而非更大规模图文对齐。结构保留标准 ViT 编码器，替换表示来源：先在合成谱上热身，再在 9,700,000 页 IMSLP 真实乐谱上大规模训练。信号规格统一为 RGB 整页，第二阶段缩放至 1,024 × 1,024 像素，块尺寸 16 × 16 像素，保证每块仅含单个符头或临时记号等基本单元。

下图为总览像素导引，左侧为多页黑白与泛黄乐谱堆叠输入，中部为蓝色 MuSViT 立体块与下方虚框内掩码重建小图，右侧为 4 个彩色任务框与对应输出示意。沿箭头从左向右可一次看清从自监督预训练到四任务复用的完整路径，为后文张量流做铺垫。

[![原论文 Figure 1：Overview of MuSViT. MuSViT is pre-trained on diverse sheet music pages using Masked Autoencoders:…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-1.png)

*论文图 1：MuSViT 总览：掩码预训练学习表示并复用于全页转录谱表转录符号检测与难度分类（原论文 Figure 1）。*

像素显示左侧输入为五线谱多页前后叠放，中部蓝色竖板标注 MuSViT，右侧浅蓝条带为输出表示，底部虚框内左侧为灰黑相间的掩码网格加小解码器，右侧为重建目标网格。右列自上而下为橙色全页转录、绿色谱表转录、黄色符号检测与紫色难度分类，输出分别为多行谱、单行谱、彩色检测框与四黄一灰星级，箭头均汇合于表示层。

以一张 1,024 × 1,024 像素整页为例：切分为 64 × 64 共 4,096 个互不重叠块，每块展平后线性投影至 768 维并叠加二维正弦位置编码；预训练时仅可见块进入 12 层编码器，掩码位置插入可学习掩码 token 后经轻量解码器逐块重建像素；下游复用时丢弃解码器，仅保留编码器块表示供自回归解码器、检测器或分类头使用。轻量版维度为 384 维，总量约 25,000,000 参数，完整版约 85,000,000 参数。

### 编码器结构与 9,700,000 页多样性语料

编码器采用 ViT 结构，含 12 层 Transformer，每块线性投影至 768 维并叠加二维正弦位置编码，而非标准一维编码，使纵向位置显式可辨，帮助模型沿文档高度定位谱表与符号。预训练时编码器仅处理可见块以节省长序列开销，输出投影至解码器维度后补入掩码 token，再经解码器逐掩码位置线性投影重建像素。解码器轻量且仅预训练使用，下游直接丢弃。

下图为预训练语料多样性示例，横向排列六页扫描图，涵盖黑白印刷、泛黄手稿、管弦总谱与古谱等不同时期、记谱体系与刻版风格。先把握真实乐谱的视觉异质性，再理解 9,700,000 页大语料为何必要，适合与上节课程设计对照阅读。

[![原论文 Figure 4：Representative pages from the IMSLP pre-training corpus, illustrating its visual diversity.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-4.png)

*论文图 4：IMSLP 预训练语料多样性：跨时期记谱体系与刻版风格的六页扫描（原论文 Figure 4）。*

像素自左向右依次为密集小节的交响谱、泛黄手写钢琴谱、空白较多的现代总谱、中部带污渍的双页古谱、黄底歌词谱与带花饰首字母的历史声乐谱，纸色、谱表密度与字体均显著不同。原文共收集约 400,000 部作品的 9,700,000 页 RGB 图像，均为公共领域或许可扫描，跨世纪、跨编制与跨刻版的多样性为学习可泛化表示提供基础。

参数冻结边界清晰：预训练无标注，仅优化掩码重建；线性探测冻结编码器，只训练任务头；微调解冻编码器联合训练，符号检测仅用 LoRA 低秩适配微调编码器。推理按任务而异：全页与谱表转录接自回归 Transformer 或循环识别头逐符号生成，检测接 Faster R-CNN 输出边界框与类别，难度分类将每页块表示均值池化后接多层感知机或门控循环网络。原文未披露延迟与吞吐等部署开销。

### 高遮挡重建如何迫使模型学习音高与时值

第一阶段在 DeepScoresV2 合成谱上热身，视觉变化较小且记谱整洁，输入为随机 512 × 512 裁剪，块尺寸 16 × 16，得到 32 × 32 共 1,024 个块，遮挡比为 50%，提供较多可见上下文以稳定收敛。第二阶段转入完整 IMSLP 语料，输入为整页 1,024 × 1,024 像素，块数升至 64 × 64 共 4,096 个，遮挡比提至 70%，引入多系统排列与整页空间关系，而局部尺度保持一致。

下图为重建示例三栏像素导引，左栏为黑底白块的高遮挡掩码图，中栏为模型重建页，右栏为原始乐谱，彩色矩形框标记音高序列、谱号、休止符与音符序列 4 类成分。对照三栏可直观检验可见上下文对缺失符号的约束是否成立。

[![原论文 Figure 3：MuSViT reconstruction example. Left: Masked music score image.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-3.png)

*论文图 3：高遮挡重建示例：掩码图重建页与原谱对照及四类符号框选（原论文 Figure 3）。*

像素显示左栏黑色掩码占主导，仅散落白色可见小块，右两栏为相同版式的三系统声乐谱。红色框位于顶部谱表音高序列，蓝色框位于左侧谱号区，绿色框标记中部休止符，紫色框覆盖右下与底部音符序列，中栏重建与右栏原谱在框选处谱线、符头与休止符形状基本一致，表明高遮挡下模型仍能恢复纵向音高与符号类别。

机制直觉在于高遮挡迫使编码器学习记谱语言而非纹理插值。整小节与长符号序列被遮住后，仅靠邻符才能推断缺失处应出现何种时值、纵向位于哪条线间以及如何衔接上下文。损失为仅作用于掩码块的像素均方误差，梯度经解码器回传至编码器。与蒸馏路线不同，该目标无需外部切分器或教师模型，仅用随机缩放裁剪，避免高斯噪声擦除谱线破坏音高。若跳过合成热身直接训练，解码器退化为预测平均像素并出现维度坍缩，奇异谱分析见补充材料。

### 冻结与微调下四任务精度与未胜出项

评测覆盖 4 类任务 7 组数据：全页转录用 Mozarteum 101 页与 Polish Digital Scores 117 页钢琴谱，以符号错误率 SER 衡量，越低越好；谱表转录用 Capitan 828 个、Guatemala 3,263 个等 5 个语料，同样报告 SER；符号检测用 DeepScoresV2 1,714 个乐谱 135 类，以平均精度 mAP 与加权 w-mAP 衡量，越高越好；难度分类用 FreeScores 4,193 首等 3 个钢琴语料，以精确匹配 Acc0 与容差 1 级 Acc1 衡量。线性探测冻结编码器并采用相同轻量头，微调遵循各任务既有协议，仅用视觉编码器部分，确保对标公平。

#### 全页与谱表转录的精度对比

全页转录线性探测直接检验整页细节与阅读顺序的双重要求，表头单位为 SER %，数值越低越好。下表为跨两数据集平均，原表两行七列，首行为各编码器，次行为平均值，保留全部基线与 2 位 MuSViT 变体。

|  | PaliGemma 2 [34] | Kosmos-2.5 [22] | Qwen3-VL [4] | DINOv3-7B [33] | MuSViT | MuSViTLight |
| --- | --- | --- | --- | --- | --- | --- |
| Avg. | 48.6 | 62.4 | 51.0 | 56.9 | 16.4 | 20.9 |

MuSViT 以 16.4% 居首，轻量版 20.9% 次之，均大幅领先通用编码器 48.6% 至 62.4% 区间。冻结表示已优于专用最优 20.0%，表明通用表示无论规模或图文多样性，均系统性缺失结构化符号属性，差距达 2.5 倍以上。

全页转录微调允许编码器与任务头联合适配，表头单位仍为 SER %。下表为跨数据集平均，原表两行四列，保留专用最优与 2 位变体，用于检验预训练初始化是否带来稳健增益。

|  | State-of-the-art [32] | MuSViT | MuSViTLight |
| --- | --- | --- | --- |
| Avg. | 20.0 | 10.9 | 11.8 |

MuSViT 以 10.9% 居首，轻量版 11.8% 次之，较专用最优 20.0% 降低 9.1 个百分点。原文指出增益在 Polish Digital Scores 上尤为显著，即先前系统最薄弱处改善最大，说明大规模多样预训练比单纯任务监督提供更稳健起点。

谱表转录输入为单行谱表，空间复杂度低于整页，但覆盖手写与印刷、现代与 mensural 记谱，检验细粒度泛化。下表为跨五语料平均的线性探测结果，原表两行七列，指标为 SER %，越低越好。

|  | PaliGemma 2 [34] | Kosmos-2.5 [22] | Qwen3-VL [4] | DINOv3-7B [33] | MuSViT | MuSViTLight |
| --- | --- | --- | --- | --- | --- | --- |
| Avg. | 23.9 | 47.5 | 21.0 | 32.1 | 18.4 | 23.0 |

MuSViT 以 18.4% 居首，Qwen3-VL 以 21.0% 居次，差距为 2.6 个百分点。对 DINOv3-7B 32.1% 与 Kosmos-2.5 47.5% 的领先幅度更大，证实规模与语言对齐均不能替代音乐专用视觉表示，分数据集趋势与平均一致。

谱表转录微调结果用于观察单行设定下专用预训练的剩余优势。下表为跨语料平均，原表两行四列，指标为 SER %，保留专用最优与 2 位变体。

|  | State-of-the-art [24] | MuSViT | MuSViTLight |
| --- | --- | --- | --- |
| Avg. | 8.0 | 8.6 | 9.8 |

专用最优以 8.0% 居首，MuSViT 以 8.6% 居次，差距为 0.6 个百分点，轻量版为 9.8%。这是四任务微调中唯一未超越专用最优的一项，原文解释为单行输入无需同时处理整页版式与局部细节，可提升空间较小。该负结果限定了领域预训练的收益边界。

#### 符号检测与难度估计的精度对比

符号检测为密集空间任务，要求同时定位与分类 135 类符号，以 mAP 与 w-mAP 衡量，越高越好。下表为 DeepScoresV2 上线性探测结果，原表三行七列，首行为编码器，后两行为两项指标，保留全部通用基线。

|  | PaliGemma 2 [34] | Kosmos-2.5 [22] | Qwen3-VL [4] | DINOv3-7B [33] | MuSViT | MuSViTLight |
| --- | --- | --- | --- | --- | --- | --- |
| mAP | 31.7 | 42.7 | 67.1 | 70.4 | 79.7 | 79.1 |
| w-mAP | 39.0 | 47.4 | 61.0 | 62.0 | 80.7 | 80.4 |

MuSViT 以 79.7% mAP 与 80.7% w-mAP 居首，轻量版以 79.1% 与 80.4% 紧随。对 DINOv3-7B 的领先为 9.3 个百分点 mAP 与 18.7 个百分点 w-mAP，图文模型更低。视觉语言对齐反而损害符号密集版式的空间精度，这一分化为领域专用必要性提供旁证。

符号检测微调沿用当前最优的 mAP50 口径，以对照 Transformer 检测器。下表原表两行四列，保留专用最优与 2 位变体，注意 MuSViT 仍用较轻的 Faster R-CNN 且仅经 LoRA 适配，有利于基线。

|  | State-of-the-art [21] | MuSViT | MuSViTLight |
| --- | --- | --- | --- |
| mAP50 | 90.5 | 97.0 | 96.6 |

MuSViT 以 97.0% 居首，轻量版 96.6% 次之，较专用最优 90.5% 高出 6 个百分点以上。在检测头更轻且适配更弱的条件下仍大幅领先，说明增益来自预训练表示质量，而非更强检测器或更充分训练，这是全评估中最具决定性的跃升。

难度分类要求聚合整页全局属性而非分辨单个符号，以 Acc0 精确匹配与 Acc1 容差 1 级衡量，越高越好。下表为跨三语料平均的线性探测结果，原表三行七列，保留全部基线。

|  | PaliGemma 2 [34] | Kosmos-2.5 [22] | Qwen3-VL [4] | DINOv3-7B [33] | MuSViT | MuSViTLight |
| --- | --- | --- | --- | --- | --- | --- |
| Avg. Acc0 | 46.8 | 34.3 | 43.3 | 45.5 | 47.4 | 47.4 |
| Avg. Acc1 | 83.9 | 69.6 | 83.1 | 83.9 | 87.1 | 84.4 |

MuSViT 与轻量版同以 47.4% 并列 Acc0 最优，次优 PaliGemma 2 为 46.8%；Acc1 方面 MuSViT 以 87.1% 居首，轻量版 84.4% 次之。2 位变体已超越专用最优 38.4% 与 84.3%，分别高出 9.0 与 2.8 个百分点。通用与专用差距在此任务上相对较小，与整页统计量本身即具难度信号的整体性质一致。微调下 MuSViT 达 54.2% Acc0 与 89.3% Acc1，较专用最优高出 15.8 与 5.0 个百分点，轻量版仅落后 0.2 与 0.4 个百分点。

#### 雷达汇总与公平性核查

下图为四任务归一化雷达汇总，左图为线性探测，实线为 MuSViT 系列，虚线为通用编码器；右图为微调，实线对照虚线专用最优。坐标轴均为越高越好，导引读者先看包络面积大小，再核对各轴是否存在例外，避免将归一化面积误读为原始误差方向。

[![原论文 Figure 2：MuSViT performance across four downstream tasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3ea6621e4645/figure-2.png)

*论文图 2：四任务归一化雷达汇总：线性探测与微调下包络面积对比（原论文 Figure 2）。*

像素显示左图橙色与深红实线包络接近外圈菱形，在全页转录、谱表转录、符号检测与难度分类四轴均外包蓝色系虚线；右图橙红实线同样外包蓝色虚线，仅在谱表轴略有收敛。归一化方向已统一为越高越好，与 SER 越低越好的原始方向相反，阅读时需注意转换。该图未展示方差或置信区间，跨数据集平均可能掩盖单库波动，细粒度分解见补充材料。

公平性方面，线性探测冻结条件一致且仅用视觉编码器部分，通用模型未接触乐谱，构成直接对照；微调遵循各任务既有协议，补充实验还对通用模型微调并比较参数量与计算量，MuSViT 以小 5–82 倍参数与低 16–260 倍计算量仍占优。方差、置信区间原文未报告，失效案例与未评测的极端手稿仍需谨慎外推。唯一未胜出为谱表微调 8.6% 对 8.0%，其余微调均超越专用最优。

### 表示确含乐谱语义但仍受限于评估与复现边界

嵌入与转录一致性分析直接检验表示是否编码符号语义，而非仅记录视觉纹理。在 Mozarteum 与 Polish Digital Scores 两套转录数据上，将冻结编码器输出的全部表征向量展平为单向量，以欧氏距离构建嵌入距离矩阵，以莱文斯坦编辑距离与词频直方图距离分别构建转录距离矩阵，前者捕捉符号内容与顺序差异，后者衡量记谱组成差异而忽略顺序，再计算皮尔逊与斯皮尔曼相关。若表示具有音乐感知，转录相近页面应在嵌入空间更接近。皮尔逊衡量线性对应，斯皮尔曼衡量排序单调对应，两者互补可排除极端距离主导的假象，编辑距离对顺序敏感而直方图距离对组成敏感，两者结合可区分顺序错误与用符偏好差异。该对齐程度预示转录头能否以轻量映射取得低符号错误率，也为检测与难度分类的迁移提供表示层依据。

#### 一致性检验做法与主要发现

结果显示通用编码器均为微弱负相关，意味着外观相近页面可能音乐内容迥异，面向自然图像优化的表示易被表层线索误导，甚至出现内容越相近嵌入越远的反向趋势。音乐专用模型则呈现约 0.6 至 0.7 的稳定正相关，直方图距离上差距更大，表明其有效捕捉记谱分布与符号共现。该证据与线性探测优势相互印证，说明领域预训练捕获乐谱结构，而非单纯提升任务拟合。补充材料另有注意力热图与邻域曲线，从局部关注区域与不同邻域尺度佐证同一结论，完整版在多数任务上领先轻量版，差距在整页转录上相对明显，在难度估计上仅为 0.2 至 0.4 个百分点，说明全局统计任务对编码器容量敏感度较低，而整页阅读顺序与密集定位更依赖完整容量。

#### 适用边界与复现条件

假设边界在于结果多为跨数据集平均，未报告方差与置信区间，单库波动与显著性无法判断，谱表任务依赖先验版式切分，全页任务隐含阅读顺序假设，极端手稿、重度污渍与罕见记谱体系的鲁棒性仍未充分验证。通用模型微调对照与计算量比较置于补充材料，正文未展开训练步数与硬件细节，复现需依赖补充材料中的学习率、批量与轮次。复现方面，原文称预训练模型、代码与复现脚本经项目页 <https://grfia.dlsi.ua.es/musvit> 提供，本次演示链接可达，数据侧国际乐谱库为公共领域扫描，合成语料许可遵循原库条款。工程选型上，若资源受限可优先轻量版，其在检测与难度任务上接近完整版，需整页理解或密集定位时优先完整版并微调，单行转录且标注充足时专用监督仍具竞争力，可对照演示页示例选择。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：预训练用 IMSLP 约 9,700,000 页 RGB 乐谱，来自约 400,000 部作品，另用 DeepScoresV2 合成谱热身；下游用 Mozarteum 101 页与 Polish 117 页等七组数据，划分遵循各任务既有协议
- **算力与训练耗时**：原文未披露预训练 GPU 型号数量与训练耗时，仅说明编码器只处理可见块以节省长序列开销，细节见补充材料
- **核心超参数与配置**：块尺寸 16 × 16 像素，第一阶段 512 × 512 裁剪 1,024 块遮挡比 50%，第二阶段 1,024 × 1,024 整页 4,096 块遮挡比 70%，编码器 12 层 768 维约 85,000,000 参数，轻量版 384 维约 25,000,000 参数
- **推理速度与部署开销**：原文未披露延迟吞吐与显存，转录用自回归解码器，检测用 Faster R-CNN 加 LoRA 适配，分类用多层感知机或门控循环网络，补充材料称参数量小 5–82 倍计算量低 16–260 倍
- **开源产物与协议状态**：原文称预训练模型代码与复现脚本经项目页提供，演示页本次可达，数据为公共领域扫描与合成语料，是否可直接运行原文未明确说明
- **附录与补充材料要点**：补充材料含学习率批量轮次等细节，课程消融奇异谱与有效秩分析，分数据集分解，通用模型微调对照与计算量比较，注意力热图与邻域曲线

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 1.5/10 | 可复现 6.0/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：模型报告
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4829`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4829) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7632.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：整页冻结SER16.4%远低于通用最优48.6%，微调10.9%超越专用最佳20.0%，检测微调97.0%超越90.5%且四任务全面最优。

- 核心优势：在9.7M页IMSLP上采用合成到真实两阶段MAE预训练，坚持P=16细粒度与二维正弦编码并给出谱线保护的领域依据。

- 核心优势：补充材料对通用编码器解冻微调仍占优且参数量小5–82倍、GFLOPs高效16–260倍，并如实保留行组未超越的负结果。

- 主要短板：正文仅报告跨语料平均值，按语料拆分与课程定量谱分析仅在补充材料，且缺统计显著性与污损拍摄等退化压力测试。

- 主要短板：正文未披露学习率批量轮数调度权重衰减与训练硬件时长，解码束宽采样等关键复现配置缺失较多而指引补充材料。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
