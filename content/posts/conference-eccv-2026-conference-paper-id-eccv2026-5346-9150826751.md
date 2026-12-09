---
title: "AVTok: 1D Unified Tokenization for Holistic Audio-Video Generation"
date: 2026-11-29
draft: false
description: "AVTok 以双流共享编解码与统一码本将音视频压缩为 1,152 个一维整体标记，在视频重建三项指标领先并以约 208.4M 参数实现三类生成有竞争力结果，代价是音频部分指标未居首且全程缺少人工听测验证。"
tags: ["多模态学习", "向量量化", "音频驱动视频生成", "音视频生成", "视频到声音生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一一维分词如何支撑整体音视频重建与生成"
paper_digest_original_title: "AVTok: 1D Unified Tokenization for Holistic Audio-Video Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5346"
paper_digest_workbench_source_sha256: "aab8e4c81b899779ad77981a320300ea631540b8d902ee3e0808a2f33cbcdde1"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5346"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "AVTok 以双流共享编解码与统一码本将音视频压缩为 1,152 个一维整体标记，在视频重建三项指标领先并以约 208.4M 参数实现三类生成有竞争力结果，代价是音频部分指标未居首且全程缺少人工听测验证。"
paper_digest_reader_sections: [{"heading":"双分支分词为何难以兼顾同步与语义对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AVTok 以共享编解码统一音频与视频的一维表示","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双流变换器如何实现模态特有与隐式融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先视频后音频的分层训练与表征对齐如何协同","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"重建与三类生成任务的定量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"架构与训练目标的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Trung Kien Pham"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"I -Chieh Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qifeng Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Long Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"2519e135f7d1e1496a19bf5bfdeefb8fca5826532884701c33578c07c9bfa7b5","url":"/audio-research-portal/client/papers/2026-11-29/conference-9150826751fed0985127caea/citation.bib"},"citation.json":{"sha256":"c525b09478e60a495b80e855180a48ea330e793abafe29da90cb9fe6f9c19f45","url":"/audio-research-portal/client/papers/2026-11-29/conference-9150826751fed0985127caea/citation.json"},"citation.ris":{"sha256":"d34f776f44a4a213e07dad25e6775ccdf675db456b74b6897b955e18cc3cd602","url":"/audio-research-portal/client/papers/2026-11-29/conference-9150826751fed0985127caea/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9ecf0957d0720c577cecc14297a9eb5365753f28d22eea4f489d47aceb51c914","url":"/audio-research-portal/client/papers/2026-11-29/conference-9150826751fed0985127caea/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5346"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5346"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "77492a7c409e3b940e75d6d3a3746015390c5451cb21531a0dd06994c74f4306"
paper_digest_api_reader_plan_sha256: "6a0bc86f0a4934cf7323d2472b8c87458be4ca09f8593635c15fa6118aea28c6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d40cef2dd65c9045ee9772825ae408ac949f548485f92841fd903e1f3462dd5c"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e446e173ec46992865fa7d4ca335a47fd9a016b5bdb359aebd9def94d5500aec"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c1a35f7f1fa3ee0e569bc1472bf544556e55c910cac5333418368ffdef66a3af"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "16538bf2185a9d479d5ceac726bb9dc593b20cc158253b93f17dc21d8cd80e73"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 统一一维分词如何支撑整体音视频重建与生成

> 英文题目：*AVTok: 1D Unified Tokenization for Holistic Audio-Video Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5346`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5346) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 4.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Trung Kien Pham：机构信息未能从会议 PDF 纯文本可靠映射
- I -Chieh Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Qifeng Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Long Chen：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音视频生成需要从声音或画面合成时间同步且语义对齐的有声视频，涵盖音频到视频、视频到音频与类别条件联合生成三类任务。主流路线为每种模态各维护一套独立训练的预训练分词器与生成分支，再以外加跨模态模块交互，既带来双分支大参数训练负担，也因两个嵌入空间存在表征差异而易产生视听语义错位。论文以 16 帧 128 × 128 视频与单通道 98304 × 1 波形或 80 × 384 梅尔频谱为研究对象，直指三维时空隐表示与一维时序或二维频谱嵌入难以直接对齐的表征选择困难，以及如何在保留模态特有细节的同时实现有效跨模态融合的架构设计困难。

**核心思路与方法架构：** 与最接近的单模态一维视频分词器 LARP 相比，AVTok 保留基于可学习查询的整体式一维离散化与自回归先验思路，增量在于以共享编码器解码器加模态专属整体查询、补块查询与归一化层实现双流统一分词与统一码本。沿单条样本看，16 帧 128 × 128 视频经 (4, 8, 8) 分块展平为视觉嵌入，80 × 384 梅尔频谱经 (16, 16) 分块展平为听觉嵌入，两路分别以 1024 个与 128 个整体查询编码量化为共 1152 个整体离散词元，再经各自补块查询解码重建并由 HiFi-GAN 声码器恢复波形，单次前向只走对应模态流而共享参数实现隐式融合。训练采用视频优先音频随后分层策略，第 1 阶段只训视频流，第 2 阶段冻结视频与共享参数只训音频专属模块，第 3 阶段微调解码，全程离线处理 3.6 fps 短片段并以 xv∥xa 与 xa∥xv 双顺序的下一词元预测损失塑造因果友好的隐空间，直接针对信息密度不均与隐式交互不足的根因。

**关键实验与核心代价：** 在 VGGSound 测试集的重建对比中，AVTok 视频侧峰值信噪比 (PSNR ↑) 为 25.62，高于单模态 LARP 的 24.53 与单流 Vanilla 的 24.50，重建弗雷歇视频距离 (rFVD ↓) 为 12.80，低于 LARP 的 14.24 与 Vanilla 的 14.87，学习感知图像块相似度 (LPIPS ↓) 为 0.126，低于 LARP 的 0.137 与 Vanilla 的 0.140。音频侧尺度不变信号失真比 (SI-SDR ↑) 为 23.09，低于 Vanilla 的 35.45 与频谱编解码器的 29.30，弗雷歇音频距离 (FAD ↓) 的重建版本 rFAD 为 5.93，高于频谱编解码器的 5.56 但低于 Vanilla 的 10.26，多分辨率短时傅里叶变换损失 (MR-STFT ↓) 为 1.523，与同列最优 UniCodec 的 1.508 接近，呈竞争而非全面领先。下游生成中，音频到视频的生成弗雷歇视频距离 (gFVD ↓) 为 150.26，低于 TempoTokens 的 786.61，视频到音频的生成弗雷歇音频距离 (gFAD ↓) 为 49.47，低于除 MMAudio 的 17.09 之外其余基线的 80.06 至 210.07，联合生成的 gFVD 为 138.80 且 gFAD 为 56.58，均低于 Ovi 的 972.65 与 129.02，但去同步误差 (DeSync ↓) 与 ImageBind 语义分数 (IB-Score ↑) 未全面占优且原文未提供人工主观听测。消融显示去掉分层训练后重建升至 13.19 与 9.38 且生成升至 209.33 与 61.02 等，去掉自回归先验后重建降至 10.63 与 3.47 为全表最优而生成升至 266.82 与 67.84 等为全表最差，代价侧分词器为 208.4M 而生成器约 632.0M 至 632.4M，对比基线分词器为 76.4M 至 988.6M、生成器为 332.4M 至 17.3B，仅小于大扩散与流匹配模型而非全面最小，且原文未披露训练与推理耗时或显存实测。

**适用边界与深读导览：** 结论成立于 16 帧 3.6 fps 的 128 × 128 短片段与单通道 22 kHz 音频及梅尔频谱加声码器链路，依赖 VGGSound 类别分布与 TAVGBench 重建验证，未覆盖长时高分辨率、开放域文本控制、实时流式与终端部署失效场景。项目页提示可对照试听样例与基线现象，但本文分析不虚构听感。欲深究双流查询设计查第 3.2 节，欲核对分层训练与对齐损失查第 3.3 节，欲复核重建、生成与消融数值查第 4.2 至 4.4 节对应表格。

## 🔗 开源与复现资源

- 演示资源：<https://hkust-longgroup.github.io/AVTok/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双分支分词为何难以兼顾同步与语义对齐

有声视频生成要求画面与声音在语义与时间上同时成立，覆盖由视频生成音频、由音频生成视频以及类别条件联合生成 3 类任务。当前主流流程为每种模态各训练一套分词器与生成模块，再以外加交互模块实现跨模态联系。这种双分支设计使参数量与计算开销成倍增长，在高分辨率与长时长下更难扩展，给训练部署与复现带来沉重负担。同时两套嵌入空间各自优化，难以自然对齐，为后续同步埋下隐患。

分开训练的分词器把视频与音频映射到互不相交的嵌入区域，即使样本属于同一类别，两种模态的向量仍相距较远，语义对应被表征鸿沟割裂。下文示意图以 t-SNE 降维展示这种分离与统一方案的对比，请沿左右两幅面板观察椭圆范围、颜色类别以及圆点与叉号的分布差异，重点看虚线边界如何变化。

[![原论文 Figure 2：Motivation. Left: Previous audio-video generation models typically adopt a separate pretrained…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-2.png)

*论文图 2：分开分词的表征鸿沟与统一共享空间按类别聚拢的左右对比示意（原论文 Figure 2）。*

左侧面板中视频嵌入聚集在左下蓝色虚线椭圆内，音频嵌入散布在右侧绿色虚线椭圆内，中间红色虚线箭头标出表征鸿沟，同一颜色代表同一类别却分处两侧。右侧统一分词器将两类嵌入纳入同一大椭圆，紫色、绿色与黄色实线椭圆内形成按类别聚拢的簇，圆点为视频嵌入，叉号为音频嵌入，同类跨模态点彼此靠近，直观支撑共享空间的动机。

由此引出两个关键选择。第一，视频为三维时空体，音频为一维波形或二维频谱，组织形式不同难以直接拼接。近期一维视频分词证明可用可学习查询抽取整体信息并保持自回归友好，概念上与音频一维表示相通，因此本文选定一维离散隐表示作为统一载体。第二，如何设计能同时容纳两种特性的架构，并在信息密度悬殊下稳定训练，成为决定成败的核心难题。

### AVTok 以共享编解码统一音频与视频的一维表示

AVTok 以一维视频分词器 LARP 为起点做统一扩展，保留查询式整体分词与自回归友好的离散排序思想，替换单模态编码为双流结构。编码器与解码器主体参数在 2 流间共享，每条流各配一套整体查询、补丁查询与归一化层，输出汇入同一码本。默认输入为 16 帧 128 × 128 视频与 80 × 384 梅尔频谱，共产生 1,152 个整体离散标记，其中视频 1,024 个，音频 128 个。

为建立全局印象，请先看总览图。上方左侧为双流编码经统一码本再到双流解码的纵向流程，中间为统一码本编号与整体标记重排，右上方 6 组柱状图对比单模态现有最优方法，下方 3 组示例分别对应 3 类下游任务。沿箭头追踪数据走向，留意汇合与分叉位置。

[![原论文 Figure 1：Highlights. (a) We propose AVTok, a novel unified tokenizer with dual-stream transformer-based…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-1.png)

*论文图 1：双流编码统一码本解码框架与单模态方法的柱状对比及三类下游任务（原论文 Figure 1）。*

图中左侧输入为鼓组视频帧与红紫色频谱，经蓝绿渐变编码条压缩为编号 1 至 K 的码本向量，再重排为整体音视频标记，最后经解码条还原出相近帧与频谱。右上视频 3 组柱状中绿色 AVTok 柱在 PSNR 达 25.620 时最高，在 rFVD 与 LPIPS 最低，右下音频 3 组中绿色柱居中而非最低。底部经自回归模型分别由婴儿笑声音频生成视频、由消防车画面生成音频以及由啄木鸟类别联合生成音视频。

这种设计把跨模态关联内化为共享参数的隐式交互，而把模态特性交给各自查询与归一化处理，兼顾效率与重建质量。统一后的一维标记序列可直接作为自回归生成模型的输入输出，无需维持双分支生成器，为后续张量路径、分层训练与下游评测奠定基础。

### 双流变换器如何实现模态特有与隐式融合

最初的朴素单流版本把视频补丁嵌入与音频补丁嵌入直接拼接为联合嵌入，再用同一套整体查询编码量化与解码。这种做法虽能建模跨模态关联，却忽视两种信号在统计特性与信息密度上的巨大差异，训练中一方梯度常压制另一方，导致一方清晰另一方模糊，最终重建与生成均次优，促使作者转向双流方案。

最终双流方案为视频流与音频流各设独立整体查询与补丁查询，并为编码器与解码器各配模态专属归一化层，其余变换器参数完全共享。两条流分两次前向通过同一套主体，既保留特有细节，又通过共享权重实现隐式融合。请看方法详图，重点观察左右颜色分支、立方体与方块圆点的图例分工以及黄色与红色辅助损失的接入点。

[![原论文 Figure 3：Method illustration. Cubes , squares □, and circles # respectively represent input patches or…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-3.png)

*论文图 3：双流编码解码训练流程与单流前向及三类自回归生成序列组织（原论文 Figure 3）。*

图中左侧绿色为音频流，上方频谱经专属归一化得到补丁标记立方体与整体标记方块，右侧蓝色为视频流，下方鼓帧得到对应标记。中间黄色分支将 2 流补丁标记与音视频基础模型对齐，红色分支将整体标记送入跨模态先验模型，上下分别计算重建损失。右侧单流前向展示输入补丁加整体查询经编码量化再加补丁查询解码的闭环，下方三块分别用分隔符与类别标记组织跨模态与联合生成的序列顺序。

以原文默认 16 帧片段为例做教学追踪。视频按 (4, 8, 8) 切分降采样得 4 × 16 × 16 共 1,024 个 d 维向量，频谱按 (16, 16) 切分得 5 × 24 共 120 个向量。编码时分别与 1,024 个视频整体查询和 128 个音频整体查询拼接，量化后共 1,152 个离散标记。解码时再与 1,024 个视频补丁查询和 120 个音频补丁查询拼接重建，频谱经 HiFi-GAN 声码器转回波形。此处 1 秒约 22,000 采样点的换算仅为按 22 kHz 推算的教学示意。

### 先视频后音频的分层训练与表征对齐如何协同

直接联合训练难以收敛，视觉信息密度远高于对应音频，视频流的优化方向容易主导共享编码器与解码器，使音频重建受到压制。同时经由共享参数实现的交互较为隐式，缺少显式语义约束时跨模态对应学不充分。为此作者提出先视频后音频的分层策略，并以表征对齐与跨模态自回归先验配合，分阶段、分目标地引导模型渐进掌握双模态重建与可生成性。

分层策略按先难后易展开。第一阶段只保留视频流，暂不接入音频流，建成稳定的视频重建能力与离散隐空间结构。第二阶段冻结视频专属部件与共享部件，只训练音频专属的整体查询、补丁查询与归一化层等，此时梅尔频谱被视作灰度图像处理，可复用已学视觉结构起步，可训练范围被严格限定，共享主体保持不动，从而在不破坏视觉表示的前提下建立音频重建能力。第三阶段再微调解码侧部件，实现联合音视频重建的精细化。这种显式路径避免 2 流在初期直接竞争，也保护已学视觉结构不被冲刷。

表征对齐目标 \(L_{rep}\) 借助已具备视听语义对应的基础模型抽取参考嵌入，将编码器输出的补丁连续标记经线性插值对齐长度后送入多层感知机，再与参考嵌入计算相似度。由于两路补丁数量与基础模型输出长度不一致，插值操作先统一长度再逐补丁比对，保证计算兼容。视频与音频两路分别求平均后取负期望，促使同位置特征靠近。该分支只提供辅助梯度，不改变推理结构，意在弥补共享参数交互不足，使 2 流在重建之外兼顾语义对应。

跨模态自回归先验 \(L_{prior}\) 由轻量自回归变换器实现，分别按视频标记在前与音频标记在后的两种拼接顺序计算下一个标记预测负对数似然。两种顺序对应音频到视频、视频到音频与类别条件联合生成 3 类下游任务的输入组织，因而一次训练即可兼顾多向生成所需的顺序友好性。有序约束使整体查询原本无序的并行编码结果具备可预测的排列倾向，便于下游自回归生成模型直接建模。该先验模型只在训练时提供结构约束，推理时直接丢弃，不增加延迟与显存负担。

总目标为视频重建、音频重建、对齐与先验四项加权求和，原文未披露权重具体取值。视频侧沿用绝对误差重建、感知、对抗与量化损失组合，音频侧采用多尺度梅尔频谱损失，并以多尺度子带鉴别器与多周期鉴别器提供对抗约束，量化部分复用视频流设计。音频解码输出的梅尔频谱经由现成声码器转回波形，转换本身不参与联合隐空间学习，只保证重建可听。如此分工使各损失各司其职，分别适配频谱的图像式结构与视频空时结构，最终统一于同一套一维离散隐空间。

### 重建与三类生成任务的定量对比

#### 重建主表的视频领先与音频竞争

评测采用 TAVGBench 与 VGGSound 做重建，仅用 VGGSound 做下游生成，统一在 VGGSound 测试集上度量。默认片段为 16 帧 128 × 128，帧率 3.6 fps，单通道波形 98,304 × 1，采样率 22 kHz，梅尔频谱 80 × 384。视频侧 PSNR 越高越好、rFVD 与 LPIPS 越低越好，音频侧三指标在原表均标为越低越好。下表为重建主表，分视频单模态、音频单模态与联合 3 组对比。

| Type | Configuration Method Resolution | #Tokens | PSNR↑ | Video Metrics rFVD↓ | LPIPS↓ | SI-SDR↓ | Audio Metrics rFAD↓ | MR-STFT↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | OmniTokenizer [51] 17 × 128 × 128 | 1280 | 23.84 | 90.99 | 0.203 | - | - | - |
| VO | AdapTok [32] 16 × 128 × 128 | 2048 | 23.87 | 22.23 | 0.180 | - | - | - |
|  | LARP [50] 16 × 128 × 128 | 1024 | 24.53 | 14.24 | 0.137 | - | - | - |
|  | WavTokenizer [19] 98304 × 1 (W) | 164 | - | - | - | 24.27 | 6.82 | 1.589 |
| AO | UniCodec [20] 98304 × 1 (W) | 308 | - | - | - | 18.25 | 6.73 | 1.508 |
|  | SpectralCodec [28] 80 × 384 (M) | 384 | - | - | - | 29.30 | 5.56 | 1.514 |
| AV | Vanilla 16 × 128 × 128 |  | 24.50 | 14.87 | 0.140 | 35.45 | 10.26 | 2.114 |
|  |  | 1152 |  |  |  |  |  |  |
| (Ours) | AVTok 80 × 384 (M) |  | 25.62 | 12.80 | 0.126 | 23.09 | 5.93 | 1.523 |

重建数值显示视频三指标由 AVTok 包揽最优，PSNR 为 25.62，rFVD 为 12.80，LPIPS 为 0.126，均超越 LARP 的 24.53、14.24 与 0.137 以及朴素版本的 24.50、14.87 与 0.140。音频侧则为竞争而非领先，按表内向下箭头，SI-SDR 为 23.09 列第二优，仅次于 UniCodec 的 18.25，优于朴素版本的 35.45 与频谱编解码器的 29.30；rFAD 为 5.93 次于频谱编解码器的 5.56；MR-STFT 为 1.523 列第三，次于 UniCodec 的 1.508 与频谱编解码器的 1.514。

#### 生成任务的以小胜大格局

下表为三任务生成主表，覆盖由音频生成视频、由视频生成音频与类别条件联合生成，列出生成范式、分词器与生成器参数量以及生成质量、同步误差与语义对齐 4 类指标，部分需文本条件的任务以类别标签替代。分词器均为 208.4M，生成器约 632.0M，远小于动辄数十亿的双分支方案，为比较提供规模背景。

| Task | Method | Gen |  | #Param Type Tokenizer Generator | gFVD↓ | gFAD↓ |  | DeSync↓IB-Score↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | TempoTokens [60] | Diff | 83.7M | 1.9B | 786.61 | - | 1.359 | 0.132 |
| A2V |  |  |  |  |  |  |  |  |
|  | AVTok-A2V (Ours) | AR | 208.4M | 632.0M | 150.26 | - | 1.317 | 0.143 |
|  | MMAudio [5] | FM | 298.5M | 1.3B | - | 17.09 | 0.813 | 0.291 |
|  | VinTAGe [27] | FM | 110.6M | 1.5B | - | 80.06 | 1.294 | 0.044 |
| V2A | V-AURA [47] | AR | 76.7M | 816.9M | - | 126.92 | 0.967 | 0.231 |
|  | SpecVQGAN [17] | AR | 76.4M | 332.4M | - | 210.07 | 1.291 | 0.100 |
|  | AVTok-V2A (Ours) | AR | 208.4M | 632.0M | - | 49.47 | 1.239 | 0.249 |
|  | JavisDiT [35] | FM | 448.7M | 8.9B | 1040.28 | 268.51 | 1.330 | 0.195 |
| cJAVG | Ovi [36] | FM | 988.6M | 17.3B | 972.65 | 129.02 | 0.814 | 0.172 |
|  | AVTok-cJAVG (Ours) | AR | 208.4M | 632.4M | 138.80 | 56.58 | 1.319 | 0.206 |

生成数值呈现以小胜大的格局。由音频生成视频任务中 AVTok 以 150.26 远胜 TempoTokens 的 786.61，同步误差 1.317 优于 1.359，语义分 0.143 优于 0.132。由视频生成音频任务中 AVTok 的 49.47 次于 MMAudio 的 17.09，同步 1.239 列第三，语义 0.249 列第二。联合任务中 AVTok 在生成质量两项 138.80 与 56.58 以及语义分 0.206 上领先，同步误差 1.319 次于 Ovi 的 0.814。全表无人工听测与方差报告，规模优势仍需结合质量权衡看待。

为直观核对重建差距，请看定性对比图。上方为重建数量表，下方左右各一组样本，左侧为手碟演奏，右侧为吹笛演奏，每组视频帧与频谱并列。左侧自上而下为真值、AVTok 与 3 个视频单模态方法，右侧自上而下为真值、AVTok 与 3 个音频编解码器，白框标出差异最明显的纹理与伪影区域。

[![原论文 Figure 4：Qualitative comparison of reconstruction results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6a872cd217cb/figure-4.png)

*论文图 4：重建数量表与真值及各方法视频帧频谱纹理的白框差异标注（原论文 Figure 4）。*

图中 AVTok 行的视频帧高光与手指边缘最接近真值，频谱竖纹与能量分布连续自然。左侧 LARP 行频谱中部出现块状模糊，OmniTokenizer 行鼓面出现方框伪影，AdapTok 行频谱两端缺失能量。右侧频谱编解码器行高频部分亦有断裂或过平滑，UniCodec 与 WavTokenizer 行右侧白框处能量偏糊。白框位置与数值表中视频领先音频接近的结论相互印证，但听感仍需试听页辅助判断。

### 架构与训练目标的消融归因

消融围绕双流架构与三项训练目标展开，重建看 rFVD 与 rFAD 越低越好，生成看三任务的质量指标越低越好。下表完整保留原文六行七列，首行为表头，Vanilla 行为朴素单流对照，其余行为完整 AVTok 与去掉某一组件的变体，便于逐列核对归因。

| Configuration | AV Reconstruction rFVD↓ | rFAD↓ | A2V gFVD↓ | V2A gFAD↓ | cJAVG gFVD↓ | gFAD↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Vanilla | 14.87 | 10.26 | - | - | - | - |
| AVTok | 12.80 | 5.93 | 150.26 | 49.47 | 138.80 | 56.58 |
| Without VFAL | 13.19 | 9.38 | 209.33 | 61.02 | 193.28 | 80.78 |
| Without Lrep | 12.90 | 8.48 | 182.15 | 54.16 | 184.20 | 75.09 |
| Without Lprior | 10.63 | 3.47 | 266.82 | 67.84 | 249.47 | 90.11 |

架构对比显示双流 AVTok 的 12.80 与 5.93 全面优于朴素版本的 14.87 与 10.26，且朴素版本无法自然接入 3 类生成任务，故生成三列记为缺失。这种差距说明各自查询与归一化在保留模态特性的同时，共享参数仍能实现隐式融合，而简单拼接则使 2 模态互相干扰。

去掉分层策略后重建升至 13.19 与 9.38，生成升至 209.33、61.02、193.28 与 80.78，说明渐进学习不可或缺。去掉表征对齐后重建为 12.90 与 8.48，生成亦全面变差，证明外部语义约束有助于跨模态对应。去掉自回归先验后重建降至 10.63 与 3.47 为全表最优，但生成恶化至 266.82、67.84、249.47 与 90.11 为全表最差，呈现典型的重建与生成权衡。

该表未报告方差、置信区间与人工听测规模，无法判断微小差距是否稳定。未胜出项本身即是负结果，例如音频重建从未包揽最优，去先验后生成崩塌提示先验的必要性。未评测范围包括更高分辨率、长时序与跨数据集泛化，以及流式因果约束下的延迟表现，这些边界留待后续验证。

### 假设边界复现前提与选型建议

本文结论成立依赖若干前提。输入固定为 16 帧短片段，空间尺寸为 128 × 128，帧率为 3.6 帧每秒，单通道波形长度为 98304 × 1，采样率为 22 kHz，对应梅尔频谱尺寸为 80 × 384。声码器假定能实现频谱与波形之间的往返转换，评测为离线非流式，指标均为客观距离与代理分数。一旦切换采样率、帧率或开放域类别，标记长度与码本覆盖可能变化，重建与同步分数的排序未必保持。

#### 统一建模分工与渐进训练过程

视频流沿用基于查询的一维切分思路，先按 4 × 8 × 8 的下采样比例将输入切分为时空小块并展平为连续向量，音频流则把 80 × 384 的梅尔频谱视作单通道灰度图，按 16 × 16 的比例切分展平。两路向量分别配有 1024 个与 128 个整体查询，共形成 1152 个整体离散标记，解码侧再用对应数量的小块查询恢复各自模态。这种把波形先转频谱再统一切分的做法，既降低了长波形建模的计算负担，也让两路输入在形状上可以共用同一套变换器处理逻辑。

双流结构的核心分工在于区分专用部件与共享部件。专用部分为每种模态各自保存整体查询、小块查询与归一化层，用于收集视觉纹理运动与听觉频谱结构等不同密度的特征。共享部分为编码器与解码器的其余参数，两路输入分两次前向分别通过同一套共享参数，从而在不设立显式跨模态注意力模块的情况下实现隐式信息融合。该设计既保留了模态特异性，也避免了维护两套完整主干的高额开销，同时继承了整体标记无局部位置束缚的特点，便于后续按序生成。

重建目标按模态分别构造。视频侧沿用一范数重建、感知损失、对抗损失与结构化向量量化损失的组合，音频侧因需经过预训练声码器恢复波形，采用多尺度梅尔频谱损失，并配合多尺度子带常数 Q 变换判别器与多周期判别器提供对抗约束，量化部分复用视频侧的同一类损失。两类目标分别对应像素保真、听感结构与码本离散化的不同诉求，避免用单一距离同时衡量性质差异较大的视听信号。

渐进训练分为 3 个阶段。第一阶段只保留视频流，舍弃音频流，优先建立视觉重建能力与稳定的潜在标记空间。第二阶段冻结视频专用部件与全部共享参数，只训练音频专用部件，利用频谱可视作灰度图这一性质把音频重建能力嫁接到已稳定的表示之上，缓解视觉信息量占优时对音频学习的压制。第三阶段再对解码相关模块做联合微调，得到统一的视听重建质量。这种先难后易再联合的顺序，使每路学习都有明确的优化窗口。

为弥补共享参数融合偏隐式的问题，训练引入了视听基础模型提供的表示对齐目标。该目标把编码器输出的小块连续向量经插值与多层感知机映射后，与基础模型抽取的视频与音频小块特征按余弦相似度逐块比较，促使 2 流在中间层保留语义对应更强的协同特征。同时，跨模态自回归先验模型对两种标记顺序分别计算下一标记预测损失，使离散空间更适合按序采样。该先验模型仅在训练时提供梯度，推理时丢弃，不增加部署时的显存与耗时。

#### 适用前提与复现边界

部署层面原文未披露训练硬件、训练步数、显存占用与实时系数，延迟与吞吐无法估算。先验模型虽在推理时丢弃，但双流编码仍需两次前向，实际首标记延迟与内存峰值需实测。下游生成依赖自回归采样的步数，解码温度与截断阈值等超参亦未给出，复现生成多样性时需自行摸索。上述缺失属于信息披露边界，不构成对统一建模思路本身的否定。

复现时需区分三件事。数据集方面 TAVGBench 与 VGGSound 的划分与预处理需与原文一致，测试统一采用 VGGSound 的测试集。配套组件方面需准备 HiFi-GAN 与视听基础模型的对应版本，才能完整走通频谱到波形以及对齐损失的链路，缺一即难复现端到端。下游 3 类任务分别对应音频到视频、视频到音频与类别条件下的联合视听生成，其中联合任务额外使用一个类别标记，跨模态任务使用分隔标记来区分条件与目标段。

随文附带的演示页在本次核验中可达，可用于对照试听。原文未披露训练代码与统一码本权重的获取方式，不应视为已公开。即使后续获得权重，仍需配套声码器版本才能完整运行。演示页可对照试听，重点比较鼓点敲击与笛声持续段的视听同步，以及联合生成中火焰燃烧与摩托艇加速等类别的语义一致性，不宜仅凭频谱图想象听感。选型上若追求视频质量与轻量统一建模，该统一方案具吸引力。若音频保真为首要目标，频谱编解码器等单模态方案在部分指标仍占优，需权衡统一便利与单项极限后再做取舍。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 22 kHz，波形 98,304 × 1，梅尔频谱 80 × 384，视频 16 帧 128 × 128，帧率 3.6 fps，视频切分 (4, 8, 8) 音频切分 (16, 16)，整体标记 1,152 个，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练与重建采用 TAVGBench 与 VGGSound，下游生成仅用 VGGSound，评测统一采用 VGGSound 测试集，默认 16 帧片段，时长划分原文未披露
- **算力与训练耗时**：GPU 型号数量训练步数与耗时原文未披露，无独立训练硬件说明
- **核心超参数与配置**：视频整体查询 1,024 个音频整体查询 128 个，视频补丁查询 1,024 个音频补丁查询 120 个，声码器 HiFi-GAN，生成模型为类 Llama 自回归变换器，损失权重具体值原文未披露
- **推理速度与部署开销**：分词器参数量 208.4M，生成模型约 632.0M 至 632.4M，延迟吞吐显存与实时系数原文未披露，先验模型推理时丢弃
- **开源产物与协议状态**：演示页当前可用，代码权重数据是否公开及许可条件原文未明确说明，不可视为已开源
- **附录与补充材料要点**：附录证明补充消融许可限制或失效案例原文未披露，正文已含主要消融与定性对比

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 4.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5346`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5346) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双流共享编码器解码器加模态专属整体查询与补块查询实现1152词元统一码本，结构完整可核查。

- 核心优势：视频侧PSNR25.62、rFVD12.80、LPIPS0.126全面超越LARP与Vanilla，去掉VFAL与Lrep后重建生成同步退化验证因果贡献。

- 主要短板：仅凭FAD与同步语义等客观代理指标主张生成听感优势而无人工主观听测与盲测协议支撑。

- 主要短板：原文表1将SI-SDR标为↓与越高越好事实矛盾，同列数值不变但方向判断冲突属表文符号错误。

- 主要短板：缺失损失权重、优化器、批量步数、硬件时长与码本大小等关键训练配置，复现链条不完整。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
