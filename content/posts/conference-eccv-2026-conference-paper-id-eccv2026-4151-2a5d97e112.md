---
title: "Delayed Bidirectional Alignment via Disentangled Audio Semantics for Audio-Visual Segmentation"
date: 2026-11-30
draft: false
description: "针对多源混叠压制弱源与音视错位误激活的问题，DDAVS 以固定原型库约束可学习查询并仅在深层做双向交叉注意，在 AVSBench 与 VPO 多源子集上取得领先，代价是依赖单源原型收集且未验证开域流式部署。"
tags: ["注意力机制", "对比学习", "多模态学习", "音视频发声对象分割"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "解纠缠音频语义支撑的延迟双向对齐用于音视分割"
paper_digest_original_title: "Delayed Bidirectional Alignment via Disentangled Audio Semantics for Audio-Visual Segmentation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4151"
paper_digest_workbench_source_sha256: "d5081520c3765b2d2a0453a94fe658bcde6520965cdb773005e7bb795e98e4ae"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4151"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4692.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多源混叠压制弱源与音视错位误激活的问题，DDAVS 以固定原型库约束可学习查询并仅在深层做双向交叉注意，在 AVSBench 与 VPO 多源子集上取得领先，代价是依赖单源原型收集且未验证开域流式部署。"
paper_digest_reader_sections: [{"heading":"混叠声源与错位对应为何让像素分割偏向响亮与显著目标","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"原型约束查询与延迟双向交互构成的两阶段整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可学习查询如何锚定到固定原型并拉开类间距离","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"为何只在深层做双向交叉注意","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"多源与语义基准上的增益与公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨数据集多源多实例场景的泛化表现","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"查询数量与库缺失下的行为变化","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现要点与选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Jingqi Tian"},{"affiliations":["Peking University, China"],"name":"Yiheng Du"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Haoji Zhang"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Yuji Wang"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Isaac Ning Lee"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Xulong Bai"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Tianrui Zhu"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Jingxuan Niu"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University, China"],"name":"Yansong Tang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"30527e7a92d97328ad1594d3cbe02767f4eb64a57a2f4dd167821d0c71d6ff95","url":"/audio-research-portal/client/papers/2026-11-30/conference-2a5d97e1127e8564f1f8fad6/citation.bib"},"citation.json":{"sha256":"aea0fb1a7985bb336973fad6d4ee5e92069e0b82bc40c2e27e0c551019c200a0","url":"/audio-research-portal/client/papers/2026-11-30/conference-2a5d97e1127e8564f1f8fad6/citation.json"},"citation.ris":{"sha256":"229c5bc9a9b3d219c4f6bebfa29b8d89d0e1d507fee4d855dcaba059d7ef79e4","url":"/audio-research-portal/client/papers/2026-11-30/conference-2a5d97e1127e8564f1f8fad6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4c982310418699936de2e336fe6c1ec340583251f795f76ac8ae4a32836b5d92","url":"/audio-research-portal/client/papers/2026-11-30/conference-2a5d97e1127e8564f1f8fad6/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4151"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4151"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4692.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "04a1930da80e6026e84f44c8d069948d8c3dd0d7269a7e71f532e7a713af88ca"
paper_digest_api_reader_plan_sha256: "76a4019bc6ea2e9f6b6ffb43be69fc48586ee447ad813583614b6e9d08188d46"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d94308c051edc6be743ab603b44debf069fcd50a1feb63ebd11ade9f55140fb3"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "98bc1536e048ae7ccdc874ec3dcc55dbeace995897317b533660a772e95bbdda"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e668f81cc4f9d9bef3bfafd822a8dd257867c36ec423c70d75e78b58442f5b79"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "74c27afec377b242b5efb510379854f42a72a4f858e550c90ad9282dc3d0a7fd"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "cf1b951575fde644739034b022435a391f3dd617eaed8f5131ca9c6ac8d37bff"
paper_digest_publication_view_derivation_sha256: "13c04f52448bbc3a8b242e6fc1c6a185dfddee9f071251450295ea5324dc7647"
paper_digest_publication_view_article_sha256: "36a3fd738cc41a749e5fca0dcd9c9b3c7acc4c9a46ffb3d3c2d7d1c33a7b50e2"
---

# 📄 解纠缠音频语义支撑的延迟双向对齐用于音视分割

> 英文题目：*Delayed Bidirectional Alignment via Disentangled Audio Semantics for Audio-Visual Segmentation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4151`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4151) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4692.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jingqi Tian：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yiheng Du：Peking University, China
- Haoji Zhang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yuji Wang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Isaac Ning Lee：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Xulong Bai：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Tianrui Zhu：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Jingxuan Niu：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yansong Tang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China

## 📌 核心摘要

**问题与瓶颈：** 音视频分割以音频波形与伴随图像或视频帧为输入，输出发声对象在像素级的掩膜，要求时间与语义同时对齐。现有主流查询式路线用可学习查询抽取音频或视觉语义，再做音频到视觉的单向对齐，音频语义落在自组织隐空间，视觉无法回过来约束噪声较大的音频表征。门控缩放与早期全层融合进一步把浅层碎片噪声带入融合，弱源语义易被淹没。根本失效是多源纠缠与模态未对齐共同导致的支配偏置，即偏向更响或更大的显著目标，而漏检或误激活共存的次要声源、小远目标与画外音。

**核心思路与方法架构：** 核心直觉是用结构化语义先验锚定解耦查询，再把双向交互推迟到深层以过滤浅层噪声。单条样本流程为 16 kHz 波形经 HTSAT 音频编码器得到音频特征，经查询生成器产生 5 个解耦查询，与由单声源片段聚类固定的原型记忆库做交叉注意力得到锚定后查询，该记忆库在训练与推理中均冻结。训练期另有一条增强分支仅供对比优化模块使用，经混响、音高偏移、动态范围压缩与音量抖动的波形增强生成对照查询并计算对比损失，不进入分割主链路。视觉侧由 MiT-B5 编码得到多尺度特征，仅在第 3 块与第 4 块执行延迟双向对齐，每级先分别做自注意力，再做音频引导过滤与视觉引导增强的双交叉注意力并经 Transformer 精炼，逐阶段同步两模态。最后由轻量解码器将音频条件化的视觉特征解码为掩膜，库锚定提供全局一致先验，对比学习拉开类间间隔，深层双向交互直击噪声与错位根因。

**关键实验与核心代价：** 评测采用像素级 Jaccard 指数 (J)、边界 F 分数 (F) 及其均值 J &F，均以官方脚本计算，未做人工听测。在 VPO 基准上，以原文指标名 J &F 为比较量尺，DDAVS 在多源子集 VPO-MS 上为 76.11，高于次优基线 DDESeg 的 74.30。在多源多实例子集 VPO-MSMI 上，DDAVS 的 J &F 为 72.84，高于次优基线 RAVS 的 69.30。在单源子集 VPO-SS 上，DDAVS 的 J &F 为 75.03，略高于 RAVS 的 74.97。组件消融在 AVS-MS3 与 AVS-Semantic 上以 J &F 从基线的 69.71 与 48.63 变为全模型的 76.01 与 52.94，其中对比学习模块在推理时不增加开销。最显著代价是容量与计算小幅上升，全模型参数量为 150.29M，FLOPs 为 85.72G，较基线的 83.56G 仅增加 2.16G，训练在 8 张 NVIDIA RTX 4090 GPU 上完成。

**适用边界与深读导览：** 上述结论成立前提是基准内的已知类别与清晰界定的多源条件，依赖由单声源片段聚类构建的封闭原型库，未覆盖开放词汇、跨域未知声与流式实时部署，也未验证强混响与严重遮挡下的退化。欲深究原型库构建与查询锚定可查方法概述中音频查询模块，欲核对延迟双向注意力公式与注入位置可查对齐模块与注入块消融。欲核对库外鲁棒性与主干泛化可查实验结果中对应消融与表征分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 混叠声源与错位对应为何让像素分割偏向响亮与显著目标

音频视觉分割的输入为一段音频波形与对应视频帧，输出为发声物体的像素级掩膜，区别于仅按外观划分所有可见物体的传统视觉分割。评测采用交并比 J 、调和平均 F 及其均值 J &F ，其中 F 取 β 平方为 0.3 更重召回。基准覆盖 AVSBench 单源、多源与语义子集，以及 VPO 单源、多源与多实例子集，为后文对比提供统一口径。

核心矛盾有两方面。一是多源混叠，同一时刻出现多类乐器、多人交谈或同类多实例时，响亮声源易压制微弱声源，小而远目标缺乏清晰视觉锚点，画外音更无对应像素，导致模型偏向更大更响目标，漏检弱目标或误激活静默区。二是跨模态错位，音频语义与视觉空间难以一对一对应，早期融合易引入低层噪声，单向注入无法让视觉回补音频。

下段示意集中展示 4 种困难情形的定性对比，每行左侧给出音频文字描述与波形，中间为输入帧，随后依次排列 3 种既有方法、本工作与真值掩膜，覆盖多类、多实例、小远目标与画外音，便于在进入方法细节前先建立漏检与误激活的现象印象。

[![原论文 Figure 1：Qualitative comparison of DDAVS and previous methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4d52aeea7cd5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4d52aeea7cd5/figure-1.png)

*论文图 1：四种困难场景下本工作与既有方法的掩膜对比，含多类、多实例、小远目标与画外音（原论文 Figure 1）。*

画面显示第一行多乐器合奏时既有方法仅检出零星碎块而本工作接近真值的大面积键盘与萨克斯区域，第二行多人说话时既有方法漏掉左侧人物而本工作检出 3 人，第三行远处小车仅本工作给出与真值一致的小点，第四行拖拉机配画外人声解说时既有方法大面积误激活而本工作与真值一致保持空白，说明抑制不可见声源至关重要。

### 原型约束查询与延迟双向交互构成的两阶段整体流程

与最近既有路线相比，本工作保留可学习查询分解多源的思路，但将自组织隐空间替换为固定原型记忆库约束，并把全层单向或门控式双向改为仅在深层执行的级联双向交叉注意。信号规格方面，音频重采样至 16 kHz 并裁剪或填充至固定时长后归一化至 -1 至 1 区间，视觉骨干采用 MiT-B5 ，音频骨干采用 HTSAT ，查询数默认取 5 个。

下段总体框图自左向右呈现 3 条支路，上方为增强与原始音频经编码器与查询生成器进入原型交叉注意，中部经投影与归一化计算对比相似矩阵，下方为视觉编码后经前后变换块与交叉对齐块融合后解码，箭头颜色区分模态，宜沿主路径追踪张量汇合点。

[![原论文 Figure 3：Overview of the DDAVS framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4d52aeea7cd5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4d52aeea7cd5/figure-3.png)

*论文图 3：三模块总体流程，音频查询约束、对比优化与延迟双向对齐后解码为掩膜（原论文 Figure 3）。*

画面显示左侧浅蓝区含噪声音高混响增强图标与原始波形，中间紫色区含查询向量 q0 至 qn 与按类别聚类的原型点，右侧蓝色区相似矩阵对角为深色正样本而其余为浅色负样本，下方绿色区交叉对齐块内含自注意与两次交叉注意的 Q K V 连接，最终灰色解码器输出乐器掩膜，完整呈现从波形到掩膜的端到端走向。

推理时仅走原始音频分支与视觉分支，对比分支只在训练出现。音频特征经查询模块得到解纠缠查询集合，视觉特征作为初始隐状态，逐阶段经对齐与变换块交替精化，最终解码为像素掩膜。训练目标联合像素交叉熵、区域重叠与边界项以及查询对比项，未披露各项权重与温度系数的具体数值。

### 可学习查询如何锚定到固定原型并拉开类间距离

以 1 秒音频为例，采样率 16 kHz 时约含 16000 个采样点，经 HTSAT 编码得到长度为 \(L\) 的序列特征 \(E_a\)。查询生成器采用 Q-Former 形式，用 \(n\) 个可学习槽位从该序列中抽取语义，默认 \(n = 5\)，每一个槽位聚焦一种潜在发声成分，从而把混叠波形拆为紧凑集合 \(Q_a\)。该拆分使语音与引擎噪声等并存成分分属不同槽位，减轻强源对弱源的压制，少量多样查询有助于覆盖不同发声模式，查询过多则性能回落，故取适中取值。

原型库在训练前离线构建，从训练划分筛选 12356 个与 12202 个单源片段，分别覆盖 71 个与 21 个类别，每一类嵌入经 K-means++ 聚类并取每一簇中心最近的 5 个特征固定为锚点，共得 355 个与 105 个锚点。全部锚点在训练与推理中均冻结，为查询提供稳定语义坐标，避免自组织隐空间漂移，并为后续对齐注入全局一致的类先验，保持跨样本可比。

查询经与原型库的交叉注意精化，以查询为查询向量、以原型库为键与值，经缩放点积与归一化加权后残差融合，并经层归一化得到最终查询 \(Q\)。其中查询、键与值分别经投影变换，加权结果经系数 \(\gamma\) 缩放后与原查询相加。该过程把每一个查询锚定至最相关原型，注入类先验又保留多样性，缓解多声并存时强源压制弱源导致的类间混叠，为后续对齐保留可分结构。

增强分支对同一波形施加混响、音高偏移、动态范围压缩与音量抖动后走相同编码与查询路径。处理过程先重采样至 16 kHz，中心裁剪或补齐至固定时长并归一化至 \([-1, 1]\)，其中混响参数范围为 20 至 40，音高偏移为负 150 至 150 音分，信噪比为 10 至 20 分贝。干净波形驱动分割主路，增强波形仅供对比优化使用，保证语义不变而引入适度声学扰动，提升对混响与音量变化的稳健性。

对比优化对查询经投影与归一化得到 \(z_i\) 与 \(z'_i\)，以同序号为正样本对、跨序号为负样本对计算对比损失，温度系数为 \(\tau\)。该损失拉近同一槽位在扰动前后的表示、推远不同槽位表示，拉大类间间隔并提升抗扰性。对比分支仅在训练时提供附加损失，推理时直接丢弃，故不增加推理计算量；若某类原型缺失仍可运行，但精度随缺失比例上升而回落。

### 为何只在深层做双向交叉注意

对齐模块采用交叉对齐块与变换块交替结构，每阶段先对音频查询与视觉隐状态分别做自注意，再以视觉为键值提纯音频得到声学条件视觉特征，随后反向以提纯音频为键值回注视觉流，形成双向循环。直觉是音频提供发声语义而视觉提供空间位置，先用空间约束去噪音频，再用纯净声学线索锐化空间激活。

下段注意力热图对比原始图像与 4 个变换块的响应，颜色由深至亮表示关注强度由弱到强，可观察早期弥散与深层聚焦的差异，建议先看最左侧草地割草机主体位置，再横向比较 4 个热图的亮斑集中程度与背景抑制效果，从而理解延迟交互的动机。

[![原论文 Figure 4：Attention maps of audio-injected Transformer blocks across layers.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1fe6b5e746e9/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1fe6b5e746e9/figure-4.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 4（出版显示裁切）。

*论文图 4：原始图像与四个变换块注意力热图对比，深层聚焦显著强于浅层弥散（原论文 Figure 4）。*

画面显示最左为草地上推割草机的人与远处站立者，块 1 热图布满全图纹理与草地噪声，块 2 背景大幅压暗但目标仍弥散，块 3 亮斑向机身收缩，块 4 仅在机身形成紧凑高亮而人物与草地近乎全黑，右侧色条证实亮黄为峰值，说明深层融合更利于实例级定位而非碎片像素响应。

定量上仅在第 3 与第 4 块注入时取得峰值，浅层或全层注入均回落，冻结视觉骨干仅训练交叉注意的对照证实增益来自位置而非参数量。延迟的代价是浅层无法利用音频先验，若小目标在浅层已丢失细节，深层难以完全恢复，原文未披露多尺度或流式前瞻下的行为。

### 多源与语义基准上的增益与公平性前提

评测沿用既有协议，AVSBench 采用官方 TPAVI 协议计算 J 、F 与均值，VPO 沿用 CAVP 实现，视觉骨干 MiT-B5 与音频骨干 HTSAT 在主要对比中保持一致，原型库按训练划分构建，训练采用 AdamW 优化器、初始学习率 1×10-4 与批大小 64 ，在 8 张 24 GB 显存的 RTX 4090 上完成，随机种子固定。指标均为像素重叠而非听感，原文未报告人工听测与置信区间。

下表精简展示多源与语义子集上的关键对比，保留有代表性的基线与近期强方法，列数与原表对应但行数精简，原文完整 Table 1（本精简表未列出）含 20 余种方法，数值均为绝对分数而非相对提升，阅读时注意 J 越高表示区域重叠越好，F 越高表示边界与召回越好。

| 方法 | 多源 MS3 J &F | 多源 MS3 J | 多源 MS3 F | 语义 AVSS J &F | 语义 AVSS J | 语义 AVSS F |
| --- | --- | --- | --- | --- | --- | --- |
| TPAVI | 59.3 | 54.0 | 64.5 | 32.5 | 29.8 | 35.2 |
| AVSegFormer | 67.2 | 61.3 | 73.0 | 40.1 | 37.3 | 42.8 |
| DDESeg | 72.2 | 68.1 | 76.2 | 49.6 | 47.1 | 52.1 |
| CCFormer | 75.6 | 70.7 | 80.5 | 45.4 | 42.3 | 48.5 |
| DDAVS | 76.0 | 70.9 | 81.1 | 52.9 | 50.2 | 55.6 |

表中本工作在多源 MS3 上取得 76.0 的 J &F ，在语义 AVSS 上取得 52.9 的 J &F ，高于展示的其余四行，原文报告在语义子集上高于既有最优约 2.0% ，说明解纠缠查询减少了重叠源干扰。但需注意本精简表未列出全部方法，原文完整 Table 1（本精简表未列出）中次优在 75.6 与 50.9 附近，优势在多源上仅零点几个点而非数量级，单源场景提升空间已小。

### 跨数据集多源多实例场景的泛化表现

下表转向 VPO 多源与多实例场景，同样精简为 5 种代表方法，原文完整 Table 2（本精简表未列出）含更多基线，此处聚焦跨域泛化与实例区分，数值方向均为越高越好，F 对召回赋予更高权重，β 平方取 0.3 ，无人工听测参与。

| 方法 | 多源 MS J &F | 多源 MS J | 多源 MS F | 多实例 MSMI J &F | 多实例 MSMI J | 多实例 MSMI F |
| --- | --- | --- | --- | --- | --- | --- |
| TPAVI | 45.68 | 42.30 | 49.06 | 43.19 | 40.03 | 46.34 |
| CAVP | 61.32 | 53.24 | 69.39 | 56.48 | 48.18 | 64.78 |
| CPM | 72.91 | 65.91 | 79.90 | 68.07 | 60.55 | 75.58 |
| DDESeg | 74.30 | 67.64 | 80.96 | 68.39 | 62.11 | 74.67 |
| DDAVS | 76.11 | 69.61 | 82.60 | 72.84 | 65.96 | 79.72 |

表中本工作在 VPO-MS 上为 76.11 ，在 MSMI 上为 72.84 ，原文报告分别高于既有最优 1.81% 与 3.54% ，在展示行中领先。定性上本工作在单源说话人抑制静默马匹、多乐器同时发声、多人多吉他遮挡等场景掩膜更完整，弱目标热图同时激活狗与人物而基线仅检出狗，证实对响度不均衡的鲁棒性。

需要强调代价与边界，所有分数均无方差与显著性检验，且无 MOS 类听测，结论仅在给定划分与骨干组合下成立。单源简单场景优势收窄，后文单源补充表将显示差距仅 0.0 几，说明复杂多源才是主要收益区，未验证开放域与流式部署。

### 查询数量与库缺失下的行为变化

#### 音频语义提炼与鲁棒增强

音频查询模块先以可学习查询对音频编码特征做分离，每条查询关注不同发声成分，再以原型记忆库做交叉注意力校准。记忆库来自单声源片段的 HTSAT 嵌入经聚类所得质心，训练与推理阶段保持固定，从而为查询提供稳定一致的语义锚点。原文按训练划分筛选 12356 个与 12202 个单声源片段，覆盖 71 个与 21 个类别，每类取 5 个近质心特征，分别形成 355 个与 105 个锚点。该设计只增加少量参数与计算，因此在多源与语义子集上带来稳步提升，为后续对比学习与跨模态对齐保留可区分的输入。

对比优化模块只处理增强分支，干净波形走主分割通路，增强波形经波形级扰动后得到对应查询集合。增强链包含混响、音高偏移、动态范围压缩与音量抖动，内容保持不变而声学形态适度变化。两组查询经投射与归一化后按温度系数计算对比损失，同序号查询拉近、不同序号查询推远，从而在声学变化下放大类间间隔。该分支只在训练阶段提供附加损失，推理阶段不增加开销，因此能在不改变参数量的前提下显著提升鲁棒性，并减少帧间不稳定现象。

#### 延迟交互与双向对齐的衔接

视听对齐模块采用交叉对齐块与变换块交替的结构，先由音频查询关注视觉词元以抽取发声相关证据，同时以预训练视觉特征约束音频表征，起到隐式去噪作用，再以更新后的音频表征回注视觉流，锐化发声位置的激活，完成双向循环。对齐仅放在第三块与第四块，深层融合更关注区域与实例级结构，浅层碎片像素模式被自然过滤。在对齐已建立的基础上叠加查询与对比仍从 73.16 与 51.45 提升至 76.01 与 52.94，说明语义可分性与空间对应缺一不可。

逐步消融显示基线在多源与语义上为 69.71 与 48.63，加入查询模块后小幅提升，叠加对比优化后提升显著扩大，单独对齐模块亦带来改善。关键在于对齐已建立后叠加查询与对比仍能继续提升，完整模型达到 76.01 与 52.94，较基线提升 6.30 与 4.31 个点，参数量与计算量增幅有限，说明三者分工互补而非重复堆叠。

下表展示逐步移除原型库时的稳健性，设置按移除比例划分，从全部移除到完整保留共六档。数值为 J 与 F 均值绝对分数，数值越大表示分割越准确，可观察保留比例与性能回落之间的单调关系，也能判断查询与对齐本身是否仍有效。该对照将基线、缺库变体与完整库放在同一量纲下比较，便于分离原型锚定带来的增益。

| 设置 | 多源 MS3 J &F | 语义 AVSS J &F |
| --- | --- | --- |
| 基线 | 69.71 | 48.63 |
| OOB-100% | 73.16 | 51.45 |
| OOB-80% | 73.61 | 51.58 |
| OOB-50% | 74.18 | 51.72 |
| OOB-20% | 75.29 | 52.30 |
| 完整库 | 76.01 | 52.94 |

表中即使移除全部原型仍高于基线，说明查询结构与双向对齐本身已能改善定位，而随保留比例从 50%、八成增至完整库，分数单调回升，证实原型记忆库提供了稳定的语义锚定支撑。这种渐进回落而非骤降的形态，也说明模型对未见类别并非完全依赖特定原型，缺库时仍能保持可用的分离能力。

注入位置消融显示第三块与第四块组合达到峰值，单独浅层注入捕捉碎片像素模式，深层单块虽有改善但不及两块级联，全层注入反而回落，说明延迟交互有效过滤了低层干扰。该消融冻结视觉主干而仅训练交叉注意力，从而分离注入位置本身的影响。主干对比中 HTSAT 优于 VGGish，MiT-B5 优于 PVTv2-B5，但各组合均受益于完整框架，体现设计对编码器选择的通用性，而非绑定特定主干的偶然增益。

效率方面基线参数量与计算量为 129.02 M 与 83.56 G，加入查询与对比后为 152.06 M 与 85.39 G，完整模型为 150.29 M 与 85.72 G，较基线仅增加约 2.16 G，说明对比分支不计入推理，对齐块复用变换结构，性能增益并非以大算力为代价，实际部署仍具可行性。

#### 查询数量与主干适应的权衡

下段曲线展示查询数量 \(n\) 的影响，横轴为查询数从 1 至约 71，纵轴上下两幅子图分别为多源与语义分数，3 条曲线分别对应 J 与 F 均值、J 与 F，虚线标出本工作 \(n\) 为 5 的取值位置。先确认峰值位置，再对比两侧随数量增加先升后降并趋平的走势，有助于理解多样性与冗余之间的权衡。

[![原论文 Figure 8：Effect of audio query number. n = 5 yields the best results, while higher values cause degradation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/46f8b714c9d9/figure-8.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/46f8b714c9d9/figure-8.png)

> **图片来源：** 原论文 PDF 第 13 页 Figure 8（出版显示裁切）。

*论文图 8：音频查询数对多源与语义分数的影响曲线，5 个查询处达峰后缓慢下降（原论文 Figure 8）。*

画面显示两幅子图走势一致，\(n\) 从 1 增至 5 时 3 条曲线快速爬升，\(n\) 为 5 时 J 与 F 均值在上图约 75.0、下图约 52.6 达到顶部，随后增至 10、20、40 与最右约 71 处缓慢下降并趋平，说明少量多样查询足以覆盖发声模式，过多查询引入冗余甚至干扰，原文据此取 5 为默认值。

主干替换显示 HTSAT 在多数组合中优于 VGGish，MiT-B5 优于 PVTv2-B5，例如完整组合在单源、多源与语义上分别达到 92.43、76.01 与 52.94，而不同编码器组合下框架均带来提升。这种一致性说明原型锚定与延迟对齐不依赖特定编码器偏置，音频语义分离与视觉空间细化的分工在不同特征分布下依然成立。

完整模型较基线提升 6.30 与 4.31 个点，仅增加约 2.16 G 计算量，参数量变化亦控制在实用范围，说明增益主要来自语义分离与延迟双向对齐，而非单纯堆叠容量。三者分别解决混合纠缠、弱目标抑制与低层噪声 3 类问题，缺一则多源场景易出现漏检或误激活。主干替换实验进一步表明，无论视觉与音频编码器如何组合，框架均带来一致提升，验证了原型锚定、对比增强与延迟交互三者搭配的可迁移性，前者提供全局一致的语义参照，中者放大类间间隔，后者保证高层对应精度。

### 适用边界、复现要点与选型建议

当前验证局限于基准场景与 curated 类别，含清晰的单源、多源与语义划分，未涉及开域视频、流式音频与实时约束，也未报告失败案例的系统统计。t-SNE 显示基线单类簇相互交叠而本工作分离清晰，混合样本落于两源之间而非坍缩至一端，跨域狗声在两数据集合拢，支撑了解纠缠解释，但可视化未量化且未做显著性检验。

下表补充单源对照以说明选型，原文完整 Table 2（本精简表未列出）含该三列，此处仅列 5 种方法，数值越高越好，可见复杂场景增益大而简单场景增益小，为是否引入原型库与双向对齐提供依据。

| 方法 | 单源 SS J &F | 单源 SS J | 单源 SS F |
| --- | --- | --- | --- |
| TPAVI | 44.63 | 41.64 | 47.62 |
| CAVP | 67.02 | 58.81 | 75.23 |
| CPM | 73.49 | 67.09 | 79.88 |
| DDESeg | 74.38 | 67.55 | 81.20 |
| DDAVS | 75.03 | 68.06 | 81.99 |

表中本工作在单源 SS 上为 75.03 ，仅略高于次优的 74.97 附近，F 为 81.99 亦仅小幅领先，说明简单条件已近饱和。若任务以单源为主，轻量单向方案或已足够，若以多源、多实例、弱小远目标与画外音为主，再考虑本工作的库约束与深层双向结构，并承担离线聚类与额外计算开销。

复现需注意三件事，代码权重数据均未说明公开获取方式，须自行搭建。原型须按训练划分用单源片段离线聚类并冻结，查询数取 5 ，对齐仅放在第 3 与第 4 块，优化器与批大小按文内设置。试听与可视化建议对照真值检查弱目标是否被强源淹没、画外音是否被正确抑制，避免仅看平均分而忽视长尾失效。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样至 16 kHz，中心裁剪或填充至固定时长并归一化至负一至一区间，增强含混响与音高偏移等，音频骨干为 HTSAT，视觉骨干为 MiT-B5，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练与评测采用 AVSBench 单源多源与语义子集及 VPO 单源多源与多实例子集，原型库从训练划分筛选 12,356 与 12,202 个单源片段覆盖 71 与 21 个类别，每类取 5 个近中心特征共 355 与 105 个锚点
- **算力与训练耗时**：8 张 24 GB 显存 RTX 4090 工作站，AdamW 优化器初始学习率 1×10-4，批大小 64，固定随机种子，具体训练步数与耗时原文未披露
- **核心超参数与配置**：查询数 n 为 5，每类原型数 Kc 为 5，对比分支仅训练使用，分割损失含交叉熵与 Dice 与交并比项并联合对比项，温度系数与各损失权重原文未披露
- **推理速度与部署开销**：完整模型较基线增加约 2.16G 计算量，参数量与延迟吞吐显存占用原文未系统披露，推理时丢弃增强与对比分支
- **开源产物与协议状态**：原文未说明代码权重与数据的获取方式，未给出可运行演示链接，复现需按文内描述自行搭建流程
- **附录与补充材料要点**：补充材料提及原型构建细节增强参数范围训练效率双向顺序消融与跨域一致性分析，正文未展开流式与开域验证

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4151`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4151) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4692.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AVSBench与VPO全部单源、多源及语义子集上以J&F全面超越最强基线且数值可核对。

- 核心优势：直接组件消融量化AQM、COM与AVAM各自增益且对比学习不增加推理开销。

- 核心优势：注入块位置、库外移除比例与主干组合等多维消融一致支撑深层延迟对齐结论。

- 主要短板：评测仅有像素J与F而无置信区间或显著性检验且查询数曲线缺可核对数值。

- 主要短板：效率仅报告参数与FLOPs而正文无FPS或延迟实测且未验证流式实时部署。

- 主要短板：分割损失权重、训练步数、温度与解码器结构等关键复现配置缺失较多。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
