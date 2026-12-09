---
title: "CoSyncDiT: Cognitive Synchronous Diffusion Transformer for Movie Dubbing"
date: 2026-11-29
draft: false
description: "针对影视配音中参考音频干扰对齐与显式时长对齐损伤自然度的问题，CoSyncDiT 以听看说三阶段渐进引导流匹配去噪轨迹并辅以语义与帧级对齐联合正则，在 CelebV-Dub 与跨域 CinePile-Dub 上取得多项最优，其代价是 22 层变换器加 32 步欧拉求解的推理开销与部分字错率指标仍非第一。"
tags: ["对比学习", "流匹配", "Transformer", "语音配音"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "配音演员先听后看再开口：CoSyncDiT 如何分阶段实现音色克隆与唇形同步"
paper_digest_original_title: "CoSyncDiT: Cognitive Synchronous Diffusion Transformer for Movie Dubbing"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3458"
paper_digest_workbench_source_sha256: "e1d1d934547c6fa60a367027dafa35245c6dab9d6ea319c1beb1f54538740a98"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3458"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1527.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音配音"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对影视配音中参考音频干扰对齐与显式时长对齐损伤自然度的问题，CoSyncDiT 以听看说三阶段渐进引导流匹配去噪轨迹并辅以语义与帧级对齐联合正则，在 CelebV-Dub 与跨域 CinePile-Dub 上取得多项最优，其代价是 22 层变换器加 32 步欧拉求解的推理开销与部分字错率指标仍非第一。"
paper_digest_reader_sections: [{"heading":"影视配音为何要同时保住音色与咬准口型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"听看说三阶段如何组织噪声到语音的生成轨迹","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"风格适配视觉校准与联合正则各自承担什么约束","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"域内跨域与主客观评测共同指向什么结论","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉任一阶段或正则分支后哪项指标最先恶化","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与不同场景下的选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China","University of Chinese Academy of Sciences, Beijing, China"],"name":"Gaoxiang Cong"},{"affiliations":["Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China"],"name":"Liang Li"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Jiaxin Ye"},{"affiliations":["Hangzhou Dianzi University, Hangzhou, China"],"name":"Zhedong Zhang"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Hongming Shan"},{"affiliations":["Macquarie University, Sydney, Australia"],"name":"Yuankai Qi"},{"affiliations":["University of Chinese Academy of Sciences, Beijing, China"],"name":"Qingming Huang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b3b2ab85cb7f5c6bfbee6fb8d2b6824e3a5ff265fabc96246ed4d5f296ab8313","url":"/audio-research-portal/client/papers/2026-11-29/conference-a81383dd513f6866fb502dfe/citation.bib"},"citation.json":{"sha256":"405b0a79e631066c4c0e073df3210689578bc1638465b3544d42865e8a78cb0b","url":"/audio-research-portal/client/papers/2026-11-29/conference-a81383dd513f6866fb502dfe/citation.json"},"citation.ris":{"sha256":"b6bb01a94851c96d5ece305108e34bed2806face5f1ffdcc070cfdeea993bc69","url":"/audio-research-portal/client/papers/2026-11-29/conference-a81383dd513f6866fb502dfe/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c9cccb489609af061d84495ad9990be093aba78301ceb1c5365ec208df49ba6b","url":"/audio-research-portal/client/papers/2026-11-29/conference-a81383dd513f6866fb502dfe/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3458"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3458"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1527.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c13e6bc75aaea17753fd1e86828cd94663c54bd5e3051a5022029fde5a855142"
paper_digest_api_reader_plan_sha256: "c187fb96dbf751bc51ba9f94dc21434c3837af85b20e7f1727042d03d9bb08d3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "15e9bf99e25b69e5f5a4a1ea9a834e84d3bee62ec7a5c1c01e983271d9eb443b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7111f839357413734e26adcbe02e83f7b99b5ca5b6f67e6789174fe8607c373b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "78282ba54097e677c447508a5f38188e2e4480e8019e0a47d7cd579df503bdb6"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "07123237a024555a34940c22c2f99608c5484dc1ff7ae57ebb39321014b40207"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.dubbing","label":"语音配音"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "ab4a57cb19118d7829762be6e7310f09a19c144d583917f77c6bff13eeed2222"
paper_digest_publication_view_derivation_sha256: "93f9c8eb68f1615b0aacdc147d2041c23b8d1ef07f0f41c8beaa4bcb8e633d6f"
paper_digest_publication_view_article_sha256: "7402afcef317cccb71d14d128d429d897e3a732a3643ee1f0b44bd14744abd82"
---

# 📄 配音演员先听后看再开口：CoSyncDiT 如何分阶段实现音色克隆与唇形同步

> 英文题目：*CoSyncDiT: Cognitive Synchronous Diffusion Transformer for Movie Dubbing*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3458`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3458) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1527.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Gaoxiang Cong：Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China；University of Chinese Academy of Sciences, Beijing, China
- Liang Li：Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China
- Jiaxin Ye：Fudan University, Shanghai, China
- Zhedong Zhang：Hangzhou Dianzi University, Hangzhou, China
- Hongming Shan：Fudan University, Shanghai, China
- Yuankai Qi：Macquarie University, Sydney, Australia
- Qingming Huang：University of Chinese Academy of Sciences, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 电影配音以无声视频唇动序列、参考音频与配音文本为输入，输出保留参考音色且与唇动同步的高保真语音。与仅从视觉推测内容的视频到语音不同，该任务须同时克隆音色、准确发音并匹配动态唇动。显式对齐路线为每个音素预测整数倍时长并依赖 Montreal Forced Aligner 等外部强制对齐工具提取真值边界，把发音锁死在预设区间，难以实现帧级同步并损伤自然度与表现力。隐式对齐代表 AlignDiT 在全部 Transformer 层统一融合参考文本、目标文本、互补掩码音频与视觉特征，参考音频区域易与目标文本 token 错误关联，在参考来自任意说话人的开放场景中引发发音错误与同步退化，同质注入还增加对齐难度与计算负担。

**核心思路与方法架构：** 与最接近基线 AlignDiT 的实质差异在于保留最优传输条件流匹配与 Diffusion Transformer 主干，但把同质跨注意力替换为听、看、说三阶段渐进引导加联合语义与对齐正则。输入侧参考音频转为梅尔谱并经二值时域掩码保留参考段得到掩码声学特征，论文报告词级文本到梅尔级的填充与交叉注意力两种扩展策略以保留语言内容并提供粗时间先验，共同构成早期不接入原始视觉的语义声学先验。含噪语音与该先验经统一投影形成初始序列，CoSyncDiT 含 22 层、隐维度 1024 与 16 个注意力头。第一阶段声学风格适配用多头自注意力与时间自适应层归一化在无视觉干扰下建立音色与文本关系。第二阶段细粒度视觉校准把唇动编码器与级联上采样得到的视觉表示经零初始化可学习门以残差注入以校准节奏。第三阶段时间感知上下文对齐在底部用多头交叉注意力以 ConvNeXtV2 编码的文本表示为键值隐式检索语言上下文。联合语义与对齐正则对上下文输出施加帧级对比时间一致性，并对末端隐状态施加 Connectionist Temporal Classification 语义约束，推理用欧拉求解器经 32 次函数求值从高斯噪声生成目标梅尔谱，论文未说明所用声码器型号。

**关键实验与核心代价：** 在 CelebV-Dub 数据集配置 1 下，本文方法 SPKSIM（说话人相似度，越高越好 ↑）为 65.21%，高于 AlignDiT 的 59.71%，WER（词错误率，越低越好 ↓）为 4.29%，低于 AlignDiT 的 9.48% 并接近真值 4.15%，EMOSIM（情感相似度，越高越好 ↑）为 84.61%，高于 AlignDiT 的 84.54%，Sync-KL（时长散度，越低越好 ↓）为 0.392，低于 AlignDiT 的 0.402，DNSMOS（客观语音质量，越高越好 ↑）为 3.46，高于 AlignDiT 的 3.45。在 CelebV-Dub 配置 2 下，本文方法 SPKSIM 为 53.44%，高于 AlignDiT 的 49.49%，AlignDiT 的 WER 为 13.18%，但本文 WER 为 6.39%，仍高于 InstructDub 的 5.64%，而后者 SPKSIM 仅 22.85%。在零样本 CinePile-Dub 配置 1 下，本文 SPKSIM 为 60.04%，高于 AlignDiT 的 58.90%，WER 为 5.59%，远低于 AlignDiT 的 20.98%，但仍高于 InstructDub 的 4.61%。在零样本配置 2 下，本文 SPKSIM 为 47.24%，高于 AlignDiT 的 43.82%，WER 为 7.53%，低于 AlignDiT 的 23.92%，但 EMOSIM 为 70.12%，低于 AlignDiT 的 72.53%。消融显示去掉声学风格适配后 SPKSIM 从 53.44% 降至 19.64%，去掉视觉校准后 Sync-KL 从 0.381 升至 0.419，去掉全部联合正则后 WER 从 6.39% 升至 8.72%。人工评测在 CinePile-Dub 抽取 50 个片段，采用 1 到 5 分、步长 0.5 的绝对类别评分，MOS-N 为 4.04，高于 AlignDiT 的 4.02，客观 DNSMOS 与 UTMOS 趋势一致，论文未披露 RTF（实时因子，越低越好 ↓）与端侧时延。

**适用边界与深读导览：** 结论在生成时长接近真值时成立，Sync-KL 在总时长差异大时仅反映相对差异而非视听同步，评估覆盖 vlog、戏剧与实拍电影中的多说话人富有情感语音，未覆盖歌唱、重叠语音与强噪声部署场景。定性图另含 Chem 教学场景梅尔谱对比，但主定量表仅覆盖 CelebV-Dub 与 CinePile-Dub。论文仅给出代码仓库链接，未提及试听页与权重发布，无法对照听感验证细节。欲深究三阶段门控公式、联合正则的 InfoNCE 与 CTC 联合目标及消融与 LSE 对照，可查阅下方方法概述和架构、核心创新点与实验结果章节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/GalaxyCong/CoSyncDiT> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 影视配音为何要同时保住音色与咬准口型

影视配音也被称为可视语音克隆，它的输入是 3 路信号的组合。第一路是静音电影片段提供的唇形运动与表情节奏，第二路是参考音频提供的目标音色与情感底色，第三路是配音脚本提供的语言内容，输出则是时长与视频一致且听感自然的目标配音。与仅从画面推测语音的视频到语音任务不同，配音必须同时完成克隆与同步，既不能把参考人的声音走样，也不能让发音与嘴型错位，同时还要保持高保真与富有表现力的韵律。

早期主流路线用显式时长对齐来保证可懂度，做法是先用外部强制对齐工具得到每个音素的真值时长边界，再训练时长预测器把每个音素扩展为整数倍帧。这种整数倍扩展在物理上就很僵硬，发音被锁死在预先切好的区间里，自然度与表现力容易受损。另一些工作在音素与唇形序列之间做时长级别的对比学习，但仍需外部工具提供正样本区间，一旦初始边界有偏差，单调搜索式的顺序扩展会把误差不断放大，唇形同步质量随之下降。

近期隐式对齐路线试图摆脱外部工具，以 AlignDiT 为代表的方法把前缀参考文本与目标文本同互补掩码后的音频和目标视觉特征一起送入语音变换器的交叉注意力层。这种把参考与目标混在一起的做法在推理时增加了关联难度，前缀参考音频与目标视觉特征都要找到各自正确的文本词。在野外场景中参考音频可能来自任意说话人，模型容易把参考音频区的声学激活错误地关联到目标文本词上，进而出现发音错误与同步漂移。原文用隐帧与文本词索引平面的可视化展示了这种干扰。

把上述矛盾放在一起，核心问题可以概括为三点。第一是如何在不依赖外部强制对齐的前提下实现帧级精确同步，第二是如何让参考音频只提供音色而不干扰目标文本的对齐路径，第三是如何在 22 层变换器的每一层都注入条件时避免加剧对齐不稳定与计算负担。CoSyncDiT 的回答是把去噪生成拆成有先后顺序的认知过程，先在无视觉干扰下建立声学语义先验，再以残差方式注入细粒度视觉节奏，最后在成熟的视听表征上检索语言上下文，并用联合正则把轨迹锚定住。

### 听看说三阶段如何组织噪声到语音的生成轨迹

在进入细节之前，先沿着总体数据流看清方法的增量位置。与最近的隐式基线相比，CoSyncDiT 保留了最优传输条件流匹配的大框架与掩码声学条件思想，但替换了两个关键设计。一是不再把文本与互补掩码音频和视觉特征在所有层做同质交叉融合，而是把生成拆成风格适配视觉校准与上下文对齐 3 个先后阶段。二是不再只依赖向量场均方误差，而是增加联合语义与对齐正则，分别约束中间上下文输出的时间一致性与最终隐状态的语义一致性。信号规格上统一投影层输入为 712 维输出为 1,024 维，变换器共 22 层。

下面用一个贯穿全文的具体样本追踪 1 秒音频的张量流向。假设输入为一段参考音频与一句配音文本，例如文本为 I trust you, every day，另有一段静音电影片段。参考音频先经梅尔编码器得到原始梅尔频谱，记为 F 维乘 L 帧的矩阵，再用二值时间掩码遮住目标区间得到掩码声学特征，掩码跨度记为伊塔。文本侧采用补齐保留完整语言内容与交叉注意力提供粗时间先验两种扩展策略，把词级序列扩展到梅尔级，再与掩码声学特征拼接成统一的语义声学先验。

[![原论文 Figure 1：(a) Illustration of Visual Voice Cloning (V2C) task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/58db69f29ec0/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/58db69f29ec0/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：可视语音克隆任务与显式隐式对齐范式对比，以及听看说三阶段总体思路示意（原论文 Figure 1）。*

上图把任务与范式差异讲得很直观，导引读者先看左上任务框的三输入一输出，再对比右上显式路线对外部工具的依赖与左下隐式路线互补掩码的设计，最后落到右下本方法的三阶段划分。这种听看说划分对应专业演员先听音色再看口型最后开口的工作流，在图中用 3 个依次相连的方框表示。理解这张图的关键是看到改动并非增加更多条件，而是改变条件进入的时机与方式，让视觉只在风格建立之后以残差进入。

得到先验之后，生成从标准高斯噪声出发，沿时间相关的路径走向目标语音隐变量，中间状态可写成噪声与目标的线性插值。初始序列由含噪语音与语义声学先验经统一投影层拼接而成，随后依次经过多头自注意力建立长程风格依赖，经零初始化门控注入上采样后的唇形表征，再经底部多头交叉注意力检索文本上下文，最终投影为 100 维向量场。推理时用欧拉求解器做 32 次函数求值，从噪声积分到目标梅尔频谱。训练时另有声学语义解耦的无分类器引导，通过两个引导尺度分别放大声学与语义条件的影响。

### 风格适配视觉校准与联合正则各自承担什么约束

第一个阶段为声学风格适配，它的目标是在没有视觉干扰下把音色与文本的关系打牢。输入序列先经时间自适应层归一化按当前时刻调整均值方差，再送入多头自注意力捕捉长程依赖，残差门控控制该分支的贡献，随后时间自适应多层感知机做非线性变换以巩固声学风格与文本的关联。由于视觉尚未进入，该阶段学到的表征不易被唇形噪声带偏，为后续校准保留了干净的起点。原文强调这种先听后看的顺序是减轻参考音频干扰的关键。

第二个阶段为细粒度视觉校准，它的目标是捕捉唇形节奏而不冲掉音色。静音视频先经唇形运动编码器得到原始唇特征，再经级联上采样层把时间分辨率严格对齐到目标梅尔频谱长度，得到精细视觉表征。注入方式是与风格表征相加的残差，权重为随时间步变化的零初始化可学习门控。零初始化意味着训练初期视觉贡献接近于零，模型先依靠风格分支生成合理语音，再逐渐学会用视觉做帧级微调，这种节奏感知的残差校准在物理上更符合口型只应微调发音时机的直觉。

[![原论文 Figure 3：The overview of architecture](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8fcfefeb6b6d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8fcfefeb6b6d/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 3（完整原页）。

*论文图 3：总体架构：统一投影三阶段变换器与联合正则共同约束流匹配向量场（原论文 Figure 3）。*

上图是全文最重要的架构总览，导引读者自下而上看 3 路编码器，再自左向右看虚线框内的三阶段，最后看右侧正则分支如何回拉生成轨迹。图中左侧显示二值时间掩码如何从原始梅尔频谱得到掩码特征，中部黄色绿色蓝色三块分别对应自注意力零门控与交叉注意力，右侧虚线箭头标出对比损失语义损失与流匹配损失的作用点。看懂汇合点很重要，噪声与先验在统一投影层汇合，视觉在中间残差加法点汇合，文本在底部交叉注意力处作为键与值被检索。

第三个阶段为时间感知上下文对齐，它把多头交叉注意力放在架构底部，确保对齐发生在充分成熟的视听表征之上。文本表征由 ConvNeXtV2 编码器提取，同时作为键与值，查询来自视觉校准后的隐状态，时间自适应归一化让对齐动力学随流状态演化。联合正则进一步收紧该阶段，时间一致性用预训练音视模型的音频分支特征作对比真值，对归一化后的上下文输出做帧级 InfoNCE 拉近同帧排斥异帧，语义一致性对最终隐状态直接加连接时序分类损失以保留语言信息。两者共同把向量场估计锚定在同步且可懂的轨迹上。

### 域内跨域与主客观评测共同指向什么结论

#### 评测协议与公平性前提

评测围绕两套多说话人数据展开，理解划分是读懂结论的前提。CelebV-Dub 取自 vlog 与戏剧等野外内容，官方划分提供 79,933 个训练样本与 213 个测试样本，情感变化丰富。CinePile-Dub 取自实拍电影，具有强情感强度与表演化韵律，用于跨域零样本测试，即所有模型只在 CelebV-Dub 训练集上训练，直接在 CinePile-Dub 上测试。设置 1 用真值语音作参考，设置 2 用同一说话人的另一片段作参考，更考验从时间未对齐片段中抽取音色的能力。指标方向为说话人相似度情感相似度越高越好，字错率同步散度越低越好，语音质量分越高越好，视觉同步指标中 LSE-C 越高越好而 LSE-D 越低越好。

下表先给出评测配置总览，它是后文所有数字比较的共同前提，精简表保留了全部 3 行 2 列的原始信息。该表说明 CelebV-Dub 覆盖设置 1 与设置 2，CinePile-Dub 覆盖零样本下的设置 1 与设置 2，主场景分别为 vlog 戏剧与电影。这种设计把同域克隆与跨域泛化分开，把参考来自真值与参考来自他片段分开，避免把不同难度下的分数混为一谈。读表时要注意说话人均为多说话人，场景差异是难度差异的主要来源。

| Dataset Speaker Main Scenes | Experiment Setting |
| --- | --- |
| CelebV-Dub [36] Multi-Speakers Vlogs, Dramas | Setting 1 & 2 |
| CinePile-Dub [33] Multi-Speakers Movies | Zero-shot (Setting 1 & 2) |

上表之后需要明确公平性核查的要点。所有跨域结论都建立在同一训练集与同一测试协议之上，目标时长接近真值时长是同步散度有意义的前提，若生成与真值总时长差异过大，该指标更多反映相对差异而非视听同步。字错率由 whisper-large-V3 计算，情感相似度由 Emotion2Vec 余弦相似度计算，说话人相似度由 WavLM-TDNN 计算，语音质量用 DNSMOS 近似人评，主观自然度与相似度另有人评打分，神经代理分数与人工听测需严格区分。下文主结果将先看域内设置 1 与跨域结果，再看视觉同步与主观听测。

#### 域内与跨域主结果

在 CelebV-Dub 设置 1 下，本方法在说话人相似度上达到 65.21%，情感相似度达到 84.61%，字错率为 4.29%，接近真值极限 4.15%，同步散度为 0.392，语音质量分为 3.46，原文报告在全部所列指标上取得最优。其中说话人相似度超出最强对比方法 AlignDiT，原文明确报告的绝对差距为 5.50 个百分点，这印证了声学风格适配阶段在高表现力语音上保留目标音色的可靠性。情感相似度与极低字错率同时出现，说明模型没有用牺牲可懂度换取音色或情感，这是显式时长路线常出现的失衡。

跨域零样本更能检验外推能力。在 CinePile-Dub 设置 1 下，本方法说话人相似度为 60.04%，情感相似度为 77.41%，字错率为 5.59%，同步散度为 0.332，语音质量分为 3.40。原文指出另一方法在字错率上更低至 4.61%，但其说话人相似度仅为 27.61%，出现音色保持上的明显塌陷。相反，本方法在保持最优说话人相似度的同时维持了有竞争力的字错率。在更难的跨域设置 2 下，本方法说话人相似度为 47.24%，字错率为 7.53%，同步散度为 0.319，语音质量分为 3.39，原文报告在几乎全部客观指标上保持最好，表明从时间未对齐参考中抽取音色的能力依然稳健。

[![原论文 Figure 2：Alignment comparison between the baseline and our method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2fc9cd0cb332/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2fc9cd0cb332/figure-2.png)

*论文图 2：基线与本方法在隐帧与文本词索引平面上的对齐路径对比，红色框显示参考音频干扰是否消除（原论文 Figure 2）。*

上图是对齐干扰是否消除的直接证据，导引读者先看横纵轴与白色虚线分界，再对比左右两幅热力图的红色框。左侧基线在参考音频区间内出现与目标文本相关的亮点，放大子图在右下角箭头处仍可见泄漏，说明前缀参考音频扰动了统一交叉注意力层的后续对齐。右侧本方法红色框内保持干净，放大子图无泄漏，主对齐路径从左下到右上更连续且穿过虚线交点。结合像素中的色标与单调亮点链可以判断，本方法通过分阶段让文本对齐发生在成熟表征之上，在一定程度上缓解了跨层同质注入带来的对齐难度。

#### 视觉同步与主观听测

下表转向真正视听同步的 LSE 指标，它在设置 2 下比较了近期强对比方法，参考音频取自同一角色的另一片段，避免使用真值语音作前缀。该精简表之外的完整主结果还包括字错率与相似度等多列，本精简表未列出的那些指标需以正文文字为准。此处聚焦同步是因为同步散度在时长差异大时可能失真，而 LSE 直接来自同步网络，能提供互补视角。表内同时给出 CelebV-Dub 与 CinePile-Dub 两域的分数，公平性前提与上文一致。

| Method |  | CelebV-Dub LSE-C↑LSE-D↓LSE-C↑LSE-D↓ |  | CinePile-Dub |
| --- | --- | --- | --- | --- |
| ProDubber (CVPR’25) | 2.51 | 11.95 | 2.51 | 11.46 |
| HD-Dubber (TPAMI’25) | 3.34 | 11.08 | 2.08 | 11.35 |
| AlignDiT (MM’25) | 6.44 | 7.92 | 5.05 | 9.33 |
| InstructDubber (AAAI’26) | 2.49 | 11.88 | 2.64 | 11.40 |
| Ours | 6.54 | 7.85 | 5.13 | 9.26 |

上表展示的 5 行 5 列完整保留了来源矩阵的数值与单位符号，逐格核对后可以确认本方法在所展示的四列同步分数上均为最优。在 CelebV-Dub 上 LSE-C 为 6.54，LSE-D 为 7.85，在 CinePile-Dub 上 LSE-C 为 5.13，LSE-D 为 9.26，均高于或低于同组其他行，且方向符合越高越好与越低越好的定义。这种在更具挑战的实拍电影域上依然一致的增益，说明认知同步变换器的设计确实改善了视听同步，而非仅在域内过拟合。需要强调该结论仅限当前展示表内的同列可比行，不涉及被裁掉的其他指标列。

下表补充零样本主观与客观 MOS 视角，来源矩阵当前仅展示真值行的完整数值，其他对比行的数值以正文文字为准。该表列头区分人工听测与神经代理，其中 MOS-N 测自然度而 MOS-S 测说话人相似度，DNSMOS 测清晰度而 UTMOS 测整体质量。人工听测采用 5 分制绝对类别评分，以 0.5 为步长，在 CinePile-Dub 测试集中随机抽取 50 个视频片段由评分者打分，并报告置信区间。这种把人工与代理分开报告的做法有助于发现两者是否背离。

| Methods | DNSMOS ↑UTMOS ↑ |  | MOS-N ↑ | MOS-S ↑ |
| --- | --- | --- | --- | --- |
| GT | 3.15 | 2.70 | 4.72 ± 0.08 | - |

上表之后结合正文报告的人评文字可以形成完整判断。原文报告本方法在人工自然度上达到 4.04 ± 0.09，在人工相似度上达到 4.01 ± 0.10，在客观 DNSMOS 上为 3.40，在 UTMOS 上为 3.24，均为零样本设置下的最优。对比方法中 AlignDiT 的人工自然度为 4.02 ± 0.11 而相似度为 3.97 ± 0.12，仍略低于本方法。值得注意的是客观 MOS 依赖预测模型模拟听觉感知，不能替代人工结论，但此处两者方向一致，增强了高保真与稳健合成质量判断的可信度。真值行的人工自然度为 4.72 ± 0.08，说明合成与真值仍有差距。

[![原论文 Figure 4：Visual comparison of the generated mel-spectrograms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d3980a6d86c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8d3980a6d86c/figure-4.png)

> **图片来源：** 原论文 PDF 第 14 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 4：三类场景下真值与四种方法生成梅尔频谱的视觉对比，蓝色与白色框标出同步与发音关键区（原论文 Figure 4）。*

上图用梅尔频谱的视觉对比补足数字之外的现象学证据，导引读者按列看教学 vlog 与实拍电影 3 类场景，按行对比真值与本方法及 3 种对比方法。中间 vlog 列与右侧电影列的蓝色箭头标出同步关键边界，白色虚线框标出发音细节差异。在受控教学列各方法差异较小，但在 vlog 与电影列对比方法出现边界错位与纹理模糊，而本方法行在起止边界与谐波细节上最接近真值行。需要说明频谱视觉接近不等于听感等同，它只说明时序与能量分布更准，最终自然度仍需以上表人工听测为准。

### 去掉任一阶段或正则分支后哪项指标最先恶化

消融在 CelebV-Dub 设置 2 下进行，该设置用同一说话人另一片段作参考，最能暴露音色保持与同步的权衡。完整模型在此设置下说话人相似度为 53.44%，情感相似度为 80.29%，字错率为 6.39%，同步散度为 0.381，语音质量分为 3.47。把这些数字放在本节统一讨论，避免与上一节域内设置 1 与跨域数字混读。消融的逻辑是每次只移除一个模块，观察哪项指标最先恶化，从而归因各模块的分工，而非简单比较大小。

移除声学风格适配后说话人相似度从 53.44% 跌至 19.64%，字错率升至 6.84%，情感相似度降至 77.24%，同步散度升至 0.385，语音质量分降至 3.38。其中音色指标的塌陷幅度最大，说明该阶段是捕获与保留目标音色的不可或缺环节。若没有先在无视觉干扰下建立干净的声学语义先验，后续视觉与文本模块只能在被污染的表征上工作，音色自然难以维持。这一结果也反向解释了基线受参考音频干扰时为何连发音都会出错。

移除细粒度视觉校准后说话人相似度为 53.25%，字错率为 6.40%，情感相似度为 80.17%，同步散度恶化至 0.419，语音质量分为 3.45。移除时间感知上下文对齐后说话人相似度为 52.75%，字错率升至 7.39%，情感相似度为 80.04%，同步散度升至 0.446，语音质量分为 3.44。两者都主要损伤同步，其中后者影响更深，因为它的职责是在已融合信息上重新检索文本内容以调整咬字，一旦缺失，对齐路径就失去最后的校正机会。这一对比说明视觉提供节奏而对齐决定内容，两者缺一不可。

拆解联合正则更能看清时间与语义的解耦。去掉整个联合正则后说话人相似度为 51.30%，字错率升至 8.72%，情感相似度为 80.14%，同步散度为 0.431，语音质量分为 3.39，两种误差被同时放大。仅去掉语义一致性后字错率升至 8.39%，同步散度为 0.392，说明发音准确性首当其冲。仅去掉时间一致性后同步散度升至 0.425，字错率为 6.58%，说明视听同步首当其冲。这种双分支各管一端的现象支持了原文的设计假设，即中间上下文输出需要帧级对比约束，而最终隐状态需要语言约束。

消融之外还有一个必须指出的未胜出项。在本设置下另一对比方法的字错率为 5.64%，低于本方法的 6.39%，但其说话人相似度仅为 22.85%，远低于本方法的 53.44%。这说明单看字错率会误判，若把音色保持纳入权衡，本方法仍是更均衡的选择。原文也明确指出本方法避免了单指标过优化，最高语音质量分 3.47 佐证了综合质量。未评测范围包括极端噪声与多说话人重叠等条件，原文未给出相关分数，实际部署时需另行验证。

### 假设边界复现核对与不同场景下的选型建议

回到成立前提，本方法的结论依赖若干明确假设。第一是时长接近假设，同步散度只有在生成与真值总时长接近时才真正反映视听同步，否则更多反映相对差异，因此跨方法比较时需同时检查 LSE 等视觉同步指标。第二是参考质量假设，设置 2 已证明从他片段抽取音色可行，但若参考本身含强混响重叠说话或情绪剧烈漂移，风格适配阶段能否依然干净仍未验证。第三是特征依赖假设，时间正则依赖预训练音视模型的音频分支特征，语义正则依赖连接时序分类的隐状态质量，若预训练模型域外失效，正则效果会打折。

复现核对需要区分三件事。代码层面作者仓库当前可用，说明文档覆盖为部分覆盖，可据此搭建统一投影三阶段变换器与联合正则的训练流程。权重是否提供下载在原文与本次证据中未披露，不能默认有现成 checkpoint 可直接加载。系统是否可直接运行同样未披露，涉及梅尔编码器唇形编码器文本编码器与声码器的版本配套，以及 32 步欧拉积分的延迟与显存占用，原文未给出实时率与延迟数字。训练数据可用 CelebV-Dub 的 79,933 个训练样本复现，测试用 213 个测试样本与跨域电影集检验泛化，超参可按统一投影 712 维到 1,024 维与 22 层等设置起步。

工程选型上可以给出 3 条务实建议。若应用首要目标是保住目标音色且参考只能取自他片段，应优先保留完整的风格适配阶段与声学引导尺度，不宜为省算力而提前混入视觉。若应用首要目标是口型严丝合缝的近景对话，则需保留视觉校准的残差门控与时间一致性对比分支，并用 LSE-C 与 LSE-D 而非仅用同步散度验收。若应用对延迟敏感需减少 32 步积分，则要重新评估同步与自然度的损失，因为原文未验证少步数或蒸馏后的性能，贸然减步可能先损伤同步边界。试听与频谱对照时建议重点听边界处的爆破音与元音过渡，而非只看整体音色像不像。

总体而言，该工作把配音生成从同质融合改为有先后顺序的认知同步，用阶段划分隔离干扰，再用双重正则锚定轨迹，在域内与跨域多指标上取得均衡最优。它的代价是更深的架构与多步求解，以及在个别字错率单项上并非第一。后续若能在保持分阶段思想的同时压缩采样步数，并补足噪声重叠与多语种等未评测条件的证据，将更接近真实影视后期的可用状态。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与每秒帧数，梅尔频谱维度记为 F，目标向量场维度为 100 维，唇部区域缩放到 96 × 96，训练掩码跨度为梅尔频谱 70% 至 100%，推理用欧拉求解器做 32 次函数求值
- **训练与评测数据**：CelebV-Dub 提供 79,933 个训练样本与 213 个测试样本，覆盖 vlog 与戏剧等多说话人野外场景，CinePile-Dub 取自实拍电影的跨域零样本测试集，评测区分设置 1 与设置 2 及零样本组合
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练步数耗时，仅披露优化器与推理求解器配置
- **核心超参数与配置**：统一投影层输入 712 维输出 1,024 维，位置卷积核长 31 分 16 组，变换器 22 层隐维度 1,024 含 16 个注意力头，文本编码器 4 个 ConvNeXtV2 块隐维度 512，对比温度 0.07，CTC 投影经两次下采样映射到 2,547 维，AdamW 学习参数为贝塔 0.9 与 0.999 权重衰减 0.01
- **推理速度与部署开销**：推理需 32 步向量场积分，原文未披露延迟与实时率与显存占用，模型为 22 层 1,024 维变换器加双编码器结构
- **开源产物与协议状态**：作者代码仓库当前可用，说明文档覆盖为部分覆盖，权重是否提供下载与系统是否可直接运行在原文与本次证据中未披露
- **附录与补充材料要点**：原文未披露附录证明与补充消融细节，正文已包含人评协议与失效讨论，许可限制未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3458`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3458) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1527.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：CelebV-Dub配置1五项均超最强隐式基线AlignDiT，WER从9.48%降至4.29%接近真值4.15%。

- 核心优势：完整w/o直接消融因果清晰，去风格适配SPKSIM从53.44%跌至19.64%，去视觉校准Sync-KL升至0.419。

- 核心优势：仅在CelebV-Dub训练下CinePile-Dub零样本仍领先，配置1 SPKSIM达60.04%且LSE-C/LSE-D双优。

- 主要短板：人工听测仅抽取50个片段且未说明评分者人数与置信区间计算方式，主观协议关键要素缺失。

- 主要短板：未说明声码器型号、无分类器引导尺度λa与λs取值及唇动编码器训练中是否冻结。

- 主要短板：训练推理成本硬件学习率批量与损失权重缺失，未覆盖歌唱重叠语音强噪声与实时交互场景。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
