---
title: "S2M-Inject: Prompt-Guided Zero-Shot Voice Cloning for Music Generation"
date: 2026-12-08
draft: false
description: "论文解决用参考语音音色驱动短片段音乐生成的问题，提出固定音色注入加两阶段训练的方法，在 500 个样本的留出评测上把说话人相似度提升到 0.60 并保持可懂度与音乐质量，代价是仅验证 5 秒到 20 秒短片段且依赖合成语音桥接。"
tags: ["流匹配", "Transformer", "音乐生成", "语音克隆"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用一段参考语音克隆歌声：S2M-Inject 的跨域音乐生成"
paper_digest_original_title: "S2M-Inject: Prompt-Guided Zero-Shot Voice Cloning for Music Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.296"
paper_digest_workbench_source_sha256: "e80ad073fc1ce179d26be90c985d42509c34fcc52c1c532c487fd21266a33cae"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.296/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.296.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音克隆"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文解决用参考语音音色驱动短片段音乐生成的问题，提出固定音色注入加两阶段训练的方法，在 500 个样本的留出评测上把说话人相似度提升到 0.60 并保持可懂度与音乐质量，代价是仅验证 5 秒到 20 秒短片段且依赖合成语音桥接。"
paper_digest_reader_sections: [{"heading":"为何用一段语音指挥音乐生成如此困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"S2M-Inject 如何组织指令、歌词、音色与音频四路信号","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"歌词音色拼接投影与联合自注意力如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段数据与训练怎样把语音身份搬运到歌声","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"短片段评测中音色相似与音乐质量各得到什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"第二阶段跨域训练带来多大增益与何种可视证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现与选型前必须认清的边界、代价与未验证项","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National Center for Applied Mathematics in Chongqing, Chongqing Normal University","Kling AI"],"name":"Teng Ma"},{"affiliations":["Kling AI"],"name":"Chunyu Qiang"},{"affiliations":["Kling AI"],"name":"Zhongliang Liu"},{"affiliations":["Kling AI"],"name":"Xiaopeng Wang"},{"affiliations":["Kling AI"],"name":"Kang Yin"},{"affiliations":["Kling AI"],"name":"Ziyu Zhang"},{"affiliations":["Kling AI"],"name":"Yuzhe Liang"},{"affiliations":["Kling AI"],"name":"Yushen Chen"},{"affiliations":["Kling AI"],"name":"Yuxin Guo"},{"affiliations":["National Center for Applied Mathematics in Chongqing, Chongqing Normal University"],"name":"Feiyu Chen"}]
paper_digest_abstract_sha256: "ace2248173ad6e857589a50ca744198c0fb50df95466b1db1bdcc05577ddebbe"
paper_digest_sidecars: {"citation.bib":{"sha256":"cbe92eb264f66712985905042aa5da0bf42e0a8d35305740547e2963ba406e68","url":"/audio-research-portal/client/papers/2026-12-08/conference-5194f7e4ef1fb76795b7728d/citation.bib"},"citation.json":{"sha256":"751baaa14d461eebccafc3d5b1160a4d214eabaee3d460b081945046a44b23dc","url":"/audio-research-portal/client/papers/2026-12-08/conference-5194f7e4ef1fb76795b7728d/citation.json"},"citation.ris":{"sha256":"79ee9f792ff922d6b4b112ab6d08ff33476e89b0385b753dc9d0831a6ceef2a6","url":"/audio-research-portal/client/papers/2026-12-08/conference-5194f7e4ef1fb76795b7728d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8a9e3127abe6c9982ae08d4b92a123b6ff3c603c6890463dae5f388f7861aaf9","url":"/audio-research-portal/client/papers/2026-12-08/conference-5194f7e4ef1fb76795b7728d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.296"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.296"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.296"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.296/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.296.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "625232277170e3d721eb0aa6517f44c536ad1fa89aa7f72b674bc41982813151"
paper_digest_api_reader_plan_sha256: "d652273c1511d4dacbb935a342cf334b24b9187c6eb8292e7c1b40fbb62a0259"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e04920042543c9efda5b2e43b870dfff2dae2e5cb55f356e6c5383bc7ddb9da1"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "26ecd6ad2d15636e85a379f6581008d7fd23285be479284f0d32ae1e8b75ae81"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c7c60f32552558101054dab1a94ca2110c3997f5d3dafcca3d206a5073dd8f0e"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ac223a01a41471c1386593fbd9e6c64b626d234b3843bcdfe9f980ae6374099"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "0f1c63e196e6a73e38db470c656775fdc3603b29e40a9c05a3c92bc23165092e"
paper_digest_publication_view_derivation_sha256: "99bf82d960bae4a017ddcd52074cff4ca4643732db5ccab448f66d45bcc151b9"
paper_digest_publication_view_article_sha256: "49698e811fa9759de5f9891da1db8e29922bd62b8f7382ab9f712bba0ab524c6"
---

# 📄 用一段参考语音克隆歌声：S2M-Inject 的跨域音乐生成

> 英文题目：*S2M-Inject: Prompt-Guided Zero-Shot Voice Cloning for Music Generation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.296`
> DOI：`10.18653/v1/2026.findings-emnlp.296`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.296/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.296.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Teng Ma：National Center for Applied Mathematics in Chongqing, Chongqing Normal University；Kling AI
- Chunyu Qiang：Kling AI
- Zhongliang Liu：Kling AI
- Xiaopeng Wang：Kling AI
- Kang Yin：Kling AI
- Ziyu Zhang：Kling AI
- Yuzhe Liang：Kling AI
- Yushen Chen：Kling AI
- Yuxin Guo：Kling AI
- Feiyu Chen：National Center for Applied Mathematics in Chongqing, Chongqing Normal University

## 📌 核心摘要

**问题与瓶颈：** 任务输入为用户参考语音、自然语言指令与歌词文本，输出为 44.1 kHz 带伴奏的完整音乐波形，要求歌声身份与参考语音一致，同时满足流派、配器、节奏、旋律与情绪控制。现有文本到音乐模型主要控制风格或配器，缺少对说话人音色的显式建模，语音克隆多假设参考与目标同属语音域。歌唱与日常语音在音高分布、节奏结构与表现动态上差异明显，语音提取的说话人表示难以泛化到音乐域，指令条件又会压缩声学细节并形成一对多映射，造成音色保真与可控性的根本冲突。

**核心思路与方法架构：** 与最接近的歌声转换或语音生成基线相比，实质增量是保留多模态扩散变换器生成管线，新增固定音色注入策略与两阶段跨域训练。44.1 kHz 波形经预训练 Mel-VAE 编码为约 43 Hz 连续潜变量，对应约 1024 倍时间下采样。结构化音乐描述经 Gemini 生成后送入冻结的 Qwen2.5-7B 得到指令嵌入，歌词经字素到音素模型转音素后经 BPE 与 Zipformer 得到歌词嵌入，CAM++ 从短音频段提取 192 维全局说话人向量并沿歌词长度重复，与歌词嵌入拼接后经可训练线性层映射到统一维度，再与指令流拼接为条件。N2 层联合扩散变换器层对条件与含噪潜变量做联合注意力融合，N1 层单扩散变换器层仅对音频潜变量做自注意力精修，实验实例为 14 层联合层与 6 层单层并采用旋转位置编码。论文明确冻结指令编码器与 Mel-VAE 编码器和解码器，Zipformer 是否冻结未说明。训练与推理均为离线短片段生成，未提及流式或严格因果约束。

**关键实验与核心代价：** 在 500 样本留出测试集上，零样本语音到音乐条件下 S2M-Inject 的说话人相似度（SIM）为 0.60，高于 Vevo2 的 0.58，低于同域语音克隆 CosyVoice2 的 0.68；词错率（WER）为 1.56%，低于 Vevo2 的 1.63%；人工主观音色相似度（SIM-MOS）为 3.32 ± 0.34。歌曲美学指标 SongEval 的连贯性、音乐性、记忆度、清晰度与自然度上，S2M-Inject 为 2.99、3.03、2.95、3.06 与 2.77，高于 DiffRhythm+ 的 2.68、2.61、2.57、2.48 与 2.37，与 ACE-Step 的 2.89、2.87、2.83、2.77 与 2.71 接近，在部分维度略低于 InstructAudio。主观质量分（QMOS）为 2.92 ± 0.33，低于 ACE-Step 的 3.30 ± 0.28。主导收益来自第二阶段跨域训练，SIM 从 0.34 变为 0.60，WER 从 1.77% 变为 1.56%，SIM-MOS 从 2.35 ± 0.22 变为 3.32 ± 0.34。客观指标为 SIM、WER 与 SongEval，主观三项指标由 10 名专业评估者 5 分制评分，未采用 UTMOS、DNSMOS 或 NISQA 等神经代理指标，也未披露 RTF 或推理时延实测。

**适用边界与深读导览：** 结论成立前提为单人演唱短片段、中英文与歌手性别 1:1 均衡、测试音频与说话人均与训练不重叠，训练片段为 2 秒至 20 秒，音乐生成对比与局限陈述聚焦 5 秒至 20 秒短片段，未覆盖主副歌长结构、长时伴奏一致性与完全野外自然语音条件。音频示例页可对照试听生成歌声与参考语音的身份接近程度及伴奏完整性。深究条件融合公式、两阶段数据构造与消融对比可查阅下方方法概述和架构与实验结果章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何用一段语音指挥音乐生成如此困难

这篇论文处理的是跨域声音克隆问题。输入是一段用户提供的参考语音、一句自然语言指令与一段歌词，输出是一段带伴奏的完整音乐，要求歌声的音色听起来像参考说话人，同时风格、配器、节奏、旋律与情绪服从指令。研究生可以把任务想象为语音克隆从朗读扩展到唱歌，且必须同时生成伴奏与音乐结构。与只做人声转换的思路不同，这里要求连同伴奏一起生成完整音乐。

#### 已有路线的分工与缺口

已有音乐生成路线大多只接受文字或音乐域音频作为控制。它们能调节风格或乐器，但在建模说话人身份上能力有限，难以实现精确的音色迁移。语音克隆路线则相反，拥有大规模语音数据与稳定的说话人表示，却默认参考与目标同属语音域。一旦把语音向量直接搬到音乐域，音高分布、节奏结构与表现力动态都会发生显著偏移，同一向量难以同时兼顾两种声学流形。

指令侧覆盖流派、配器、节奏、旋律与情绪等全局属性，歌词侧提供演唱内容与发音约束，音色侧由说话人编码器从短音频片段提取全局向量。论文采用 CAM++ 提取 192 维向量，期望以稳定身份线索驱动个性化生成。由于语音更易采集且身份稳定，用语音作为音色来源具有实用价值，但也把跨域泛化压力集中到同一向量上，域间差异成为主要瓶颈。

在实现上，编码侧与生成侧分工明确。指令编码器、 Mel-VAE 编码器与解码器在训练中保持冻结，正文另明确歌词、音色拼接后的线性投影与扩散主干联合训练。自然语言指令经冻结 Qwen2.5-7B 得到稠密隐状态，歌词经字形到音素转换与 Zipformer 得到文本嵌入，参考语音经说话人编码器得到全局向量。指令流与歌词音色流经投影对齐到同一隐维度后沿序列拼接，共同作为多模态扩散变换器的条件输入，音频侧则以加噪后的隐表示参与联合注意力建模。

#### 域间差异与验证边界

物理与统计上的瓶颈来自两处。第一处是域间鸿沟，日常说话偏窄音域与平稳节奏，歌唱则有宽音域滑音、长元音保持与强烈颤音，同一说话人向量在两种声学流形上的邻域关系不再一致。第二处是控制目标的冲突，指令控制要求对全局音乐属性做高度压缩的语义映射，本身是一对多的生成，而音色保持要求对细粒度身份线索做忠实重建，两者在同一隐空间中容易互相平均化。

为此作者把研究范围收窄到短片段可控生成。原始采集约 60,000 小时音乐，经元数据与人声过滤去除约 5,000 小时低质量或无人声样本，保留约 55,000 小时。音频片段集中在 2 秒到 20 秒，以单歌手为主，中英文与歌手性别均按 1 : 1 均衡。评测用 500 个样本配对留出说话人的参考语音与目标音乐，考察零样本条件下语音到音乐的迁移。这一收窄让问题可验证，但也决定了结论只在短片段、单人声、受控参考条件下成立，长结构与野外录音的泛化仍在范围之外。

两阶段训练把域内学习与跨域适配分开。第一阶段从过滤后音乐池中取 30,000 小时做人声分离，以干净歌声提取的音色条件建立指令、歌词、音色与目标隐表示的对应，学会基本音乐生成。第二阶段用全部 55,000 小时过滤池构造语音歌唱对，以 IndexTTS2 按歌词与目标音色合成中性语音，再用说话人相似度剔除低于 0.5 的配对，保留约 49,000 小时高置信样本做跨域微调，两阶段共用同一条件流匹配目标。

### S2M-Inject 如何组织指令、歌词、音色与音频四路信号

S2M-Inject 建立在多模态扩散变换主干之上，借鉴 MM-Audio 的联合建模思路。与最近的文字到音乐基线相比，实质增量不在扩散公式本身，而在条件侧增加了一路固定的跨域音色注入，并把自然语言指令、歌词音素与说话人向量统一送入同一注意力。指令编码器、 Mel-VAE 编码器与解码器在训练中冻结，正文另明确歌词、音色拼接后的线性投影与扩散主干联合训练。

下图是理解全流程的关键，它把底部原始输入与顶部隐变量输入的关系一次看清。阅读时可沿箭头追踪 3 条条件分支如何汇合，以及音频侧训练加噪与推理纯噪声的两条路径如何分叉，冻结符号与第一阶段、第二阶段标注区分了不同来源的音色来源与训练推理差异，投影方框的标记需要结合正文一起理解。

[![原论文 Figure 1：S2M-Inject is built upon a multimodal diffusion transformer (MM-DiT) for music generation,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9e4f301db82b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9e4f301db82b/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 1（出版显示裁切）。

*论文图 1：底层输入与条件组织示意：指令、歌词、语音与歌声音色、目标声学表示与噪声的流向（原论文 Figure 1）。*

按真实图形写明，图底部 Input Conditioning 区内，4 个蓝色梯形从左到右为指令编码器、音素编码器、音色编码器和 Mel 编码器，最右的 Mel 编码器在目标声学表示的训练分支上。4 个编码器中，指令、音色、 Mel 3 个带有雪花，音素编码器未标雪花，雪花按图例表示冻结。图上方的 Mel 解码器和输入区的粉色 Projection 方框也带有雪花，三这个数仅指下方 4 个编码器。需要并列记录的是， Figure 1 的 Projection 方框带雪花，而 §2.2 在公式 (6) 后明确说明歌词、音色拼接后的线性投影不冻结，与扩散主干联合训练并用 Xavier 均匀初始化。图中音素编码器没有雪花，原文对其是否冻结没有明确说明，不能由未标雪花推断其更新设置。

上方绿色矩形对应指令、音素与音色 3 类嵌入，音素嵌入与音色嵌入先经拼接符号汇合，再与指令嵌入共同进入主干。底部从左到右依次为时间步、指令描述、歌词、语音音色、歌声音色、目标声学表示与高斯噪声，右侧音频分支区分训练加噪与仅推理的噪声输入。时间步从 0 到 1 均匀分布采样，第一阶段用歌声音色而第二阶段切到语音音色，整体形成条件与声学双流交互。

整体数据流可概括为条件与声学双流交互。指令描述经冻结大语言模型得到全局风格表示，歌词经字音转换与 Zipformer 得到内容表示，参考语音或纯净人声经 CAM++ 得到 192 维全局说话人向量。目标波形经 Mel-VAE 压缩为连续隐变量，训练时与高斯噪声线性插值形成带噪声学状态，推理时从纯噪声出发求解常微分方程再解码为波形。模型不需要把文本显式上采样到音频帧率，简化了对齐流程。

### 歌词音色拼接投影与联合自注意力如何分工

条件融合是论文最具体的设计。指令流把 Qwen2.5-7B 隐状态投影到主干维度，记为批次、指令长度与隐维度的三维张量。歌词音色流先把 Zipformer 输出的歌词嵌入与全局说话人向量拼接，说话人向量沿歌词时间维重复，使每一帧都携带同一身份，再经可训练线性层映射到统一隐维度。2 流最后沿序列维拼接，形成最终条件序列，投影层采用 Xavier 均匀初始化并参与联合优化。

#### 条件流的组织方式

用 1 秒样本贯穿一次张量变化最为直观。44.1 kHz 采样下 1 秒对应 44,100 个采样点，经约 1,024 倍下采样后得到约 43 帧 Mel-VAE 隐变量。假设指令长度为 \(L_{1}\)，歌词长度为 \(L_{2}\)，隐维度为 \(D\)，文本维度为 \(D_{t}\)，说话人维度为 192，则指令嵌入形状为 \(B \times L_{1} \times D\)，歌词嵌入为 \(B \times L_{2} \times D_{t}\)，全局向量为 \(B \times 1 \times 192\)。重复后变为 \(B \times L_{2} \times 192\)，拼接后为 \(B \times L_{2} \times (D_{t}+192)\)，再投影为 \(B \times L_{2} \times D\)，最终条件为 \(B \times (L_{1}+L_{2}) \times D\)。

这种组织有明确分工。沿时间重复保证每一帧都看到同一身份，避免长歌词稀释身份线索。沿特征拼接先保留内容与音色的可分边界，再由可训练线性层完成维度统一，初始化采用 Xavier 均匀分布。沿序列拼接则保留指令与歌词音色两段的边界，使联合注意力能够区分全局风格控制与逐帧内容音色控制，身份与内容在同一序列中各有位置。

#### 主干与训练推理分工

主干包含 14 层联合扩散变换层与 6 层单一扩散变换层。联合层把条件序列与带噪音频隐状态作为两种模态，查询、键与值跨模态拼接后做缩放点积注意力，再按维度切回各自模态，输出保持输入维度。单一层只对音频隐状态做标准自注意力，进一步细化生成质量。训练目标为条件流匹配损失，学习条件速度场去逼近目标向量场，时间步服从 0 到 1 均匀分布，可记为 \(t \sim U[0,1)\)。当 \(t\) 接近 0 时状态接近高斯噪声，接近 1 时接近目标隐变量，模型需在全程给出稳定速度估计，下游经常微分方程求解得到目标隐变量，再由 Mel-VAE 解码为波形。

训练与推理的边界清晰。冻结的是指令语义、波形压缩与重建能力，更新的是如何把身份与内容翻译为音乐隐变量的映射。第一阶段用域内干净歌声建立音乐域对应关系，第二阶段用 IndexTTS2 合成的中性语音桥接跨域差距，同一目标函数分步优化。推理不依赖目标音频，只需指令、歌词与参考语音，配合常微分方程求解器逐步去噪。这种分工让身份控制与音乐结构控制解耦，但也意味着指令压缩必然丢失部分声学细节，为后续质量差距埋下伏笔。

### 两阶段数据与训练怎样把语音身份搬运到歌声

数据规模是这项工作的工程基础。作者从互联网收集约 60,000 小时原始音乐，去除约 5,000 小时低质或非人声后得到 55,000 小时过滤池，统一做语音识别转写歌词、生成自然语言描述、用 Demucs 分离人声与伴奏并归一化。音频统一重采样到 44.1 kHz，片段以单歌手为主，覆盖多种风格、伴奏复杂度与速度变化，中英文与性别分布为后续均衡评测提供基础。

下图展示了从原始收集到两阶段监督的完整链路，建议先看顶部过滤与预处理，再看底部左右分叉。左侧是域内分支，右侧是跨域分支，中间的相似度过滤是第二阶段质量控制的关键闸门，箭头颜色与编号对应不同的处理阶段，方框内的小时数标明了每一阶段的保留规模。

[![原论文 Figure 2：Overall Two-stage Training Data Construction Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6ef4d6695f9f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6ef4d6695f9f/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 2（出版显示裁切）。

*论文图 2：两阶段训练数据构建流程：从原始音乐过滤到域内与跨域音色监督的完整链路（原论文 Figure 2）。*

像素自上而下为原始音乐收集、元数据与人声过滤、预处理归一化、人声提取四框，分别标注 60,000 小时、去除约 5,000 小时、语音识别歌词与音频描述、人声与伴奏分离。底部从 55,000 小时池分叉，左侧第一阶段对 30,000 小时纯净人声用 CAM++ 提取说话人嵌入，右侧用歌词加纯净人声经 IndexTTS2 合成中性语音，再经说话人相似度大于等于 0.5 过滤，保留约 49,000 小时高置信语音歌声配对。

训练策略与数据分叉严格对应。第一阶段只用域内纯净歌声做音色条件，让模型建立指令管全局、歌词管内容、嵌入管音色的分工与音乐域基本生成能力。第二阶段引入合成语音的音色条件，目标仍是同一首歌的 Mel-VAE 隐变量，迫使模型把语音域身份映射到歌声实现。两阶段使用同一流匹配目标，按步数阈值切换，评测参考语音来自留出身份且未参与配对，保证零样本性质。

下图用 8 个子图补充了训练与测试的属性分布，为理解短片段结论的适用面提供上下文。建议先看左上语言与性别的均衡差异，再看中部流派与配器的长尾，最后看时长与速度的集中区间，年龄与情绪标签则反映了流行向数据的偏好。

[![原论文 Figure 4：Attribute distributions of the training and test datasets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a64354ddd299/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a64354ddd299/figure-4.png)

> **图片来源：** 原论文 PDF 第 13 页，本文讨论 Figure 4（完整原页）。

*论文图 4：训练与测试属性分布：语种、性别、风格、配器、时长、速度与情绪音色线索（原论文 Figure 4）。*

该图共 8 个子图，覆盖语种、歌手性别、流派、配器、片段时长、速度、年龄线索与情绪音色线索。训练集中文占 41%，英文占 59%，女声占 33%，男声占 67%，测试集两项均为 50% 对 50%。流派以流行乐为主，配器以合成器与钢琴最高，时长集中在 5 秒到 10 秒，速度在 120 BPM 到 140 BPM 附近最密，20 岁到 30 岁与怀旧、旋律性、渴望等标签占优。分布图说明结论主要适用于流行向短片段，稀有流派与极端速度的代表性有限。

### 短片段评测中音色相似与音乐质量各得到什么

评测协议需要先交代公平性前提。客观侧用说话人相似度衡量参考语音与生成人声经声纹嵌入的余弦相似，越高越好，用词错误率衡量歌词可懂度，越低越好，生成音乐先分离人声再评分。音乐侧用 SongEval 的连贯、音乐性、记忆性、清晰度与自然度 5 维，主观侧邀请 10 位专业听音人每人评 20 条，按 5 分制给出质量、音乐性与相似度平均分。测试集为 500 个样本，音频与说话人均与训练不重叠。原文完整 Table 1 与 Table 2（本精简表未列出）给出与语音克隆、人声转换及文字到音乐系统的并列数字，但任务设置并不完全对等。

主结果的定性排序是 S2M-Inject 在语音到音乐设置下取得 0.60 的相似度与 1.56% 的词错误率，主观相似度为 3.32 分。它高于人声级转换基线，略高于 Vevo2 且同时生成伴奏，但低于同域语音到语音克隆，这符合跨域更难的预期。音乐质量上原文报告优于 DiffRhythm+，与 ACE-Step 相当，略低于 InstructAudio，且 DiffRhythm+ 需先生成长曲再裁剪，可能引入偏差，比较应在短片段范围内理解。

指令遵循度用 Qwen3-Omni 对生成音频打描述再匹配 5 种属性来自动评估。下表只展示该指令遵循子表，列数与原表一致，未添加无来源列，数值保留 2 位小数与百分号，属性划分为流派、配器、节奏、旋律与情绪，便于对照时间结构与风格控制的差异。

| Musical Attribute | Accuracy |
| --- | --- |
| Genre | 78.80% |
| Instrumentation | 80.00% |
| Rhythm | 94.40% |
| Melody | 81.60% |
| Mood | 87.60% |

表中节奏准确率最高，达到 94.40%，情绪为 87.60%，旋律为 81.60%，配器为 80.00%，流派最低为 78.80%。这说明模型对时间结构与整体氛围的指令响应最稳，对需要长时和声与音色细节区分的流派与配器则相对困难。论文把这一现象归因于短片段的信息模糊，几秒音频难以承载充分的风格证据，自动描述本身也可能带来误差。

### 第二阶段跨域训练带来多大增益与何种可视证据

消融直接回答第二阶段是否必要。对比只做第一阶段域内训练与完成两阶段训练的同一主干，其他条件不变，观察相似度、可懂度与三项主观分的同步变化。该对比保留了实际可运行的两种策略，不是仅展示配置的表格，指标方向与主观量表与主评测保持一致。

下表为原文两阶段消融子表，行列均按原表选取，未精简指标，数值保留原精度与正负标准差，相似度越高越好，词错误率越低越好，主观分均为 5 分制均值，两行分别对应仅第一阶段与完成两阶段的同一主干，便于直接对照增益。

| Model Variant | SIM ↑ | WER (%) ↓ | SIM-MOS ↑ | QMOS ↑ | MMOS ↑ |
| --- | --- | --- | --- | --- | --- |
| S2M-Inject w/ Stage 1 only | 0.34 | 1.77 | 2.35 ± 0.22 | 2.73 ± 0.36 | 2.78 ± 0.42 |
| S2M-Inject w/ Stage 1+2 | 0.60 | 1.56 | 3.32 ± 0.34 | 2.92 ± 0.33 | 2.90 ± 0.37 |

像素与原表一致显示，增加第二阶段后相似度从 0.34 提升到 0.60，词错误率从 1.77% 下降到 1.56%，主观相似度从 2.35 分提升到 3.32 分，质量从 2.73 分提升到 2.92 分，音乐性从 2.78 分提升到 2.90 分。5 个方向全部改善，说明第一阶段主要建立域内歌声建模，第二阶段确实缩小了参考语音与生成歌声的失配，而没有以牺牲音乐质量换取身份。

为从嵌入空间验证上述数字，下图对比了生成干声与匹配参考及打乱参考的距离。阅读时先看左侧降维散点的颜色与形状图例，再看右侧纵轴为余弦距离且越低越近，灰色细线连接同一生成样本的两种距离，黑色粗线为均值趋势，右上标注给出平均间隔与置信区间。

[![原论文 Figure 3：Timbre embedding analysis on the test set.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5a925ef31473/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5a925ef31473/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：音色嵌入分析：生成干声与目标参考在嵌入空间的匹配与打乱对比（原论文 Figure 3）。*

左侧降维图中蓝色菱形为目标参考，红色圆点为生成人声，两者在二维平面上大范围交叠而非分离成两团。右侧匹配参考的点群系统性低于打乱参考，标注平均间隔为 0.349，95% 置信区间为 0.335 到 0.363。这一匹配优于打乱的模式支持学到的是说话人特异线索，而非通用人声特征，但散点仍有重叠，说明跨域上限依然存在。

### 复现与选型前必须认清的边界、代价与未验证项

最硬的边界是时长与结构。训练片段为 2 秒到 20 秒，评测聚焦 5 秒到 20 秒，模型未建模主歌副歌结构、长伴奏一致性与跨段连贯，长音乐生成超出当前范围。若工程目标是数分钟完整歌曲，不能把短片段的 SongEval 与主观分直接外推，节奏与情绪的高准确率也可能随长度下降。

#### 跨域与指令压缩的权衡

第二是跨域与指令压缩的固有权衡。语音与歌声在音高、节奏与表现力上的失配限制了相似度上限，同域语音克隆仍更高。基于指令的统一控制必然压缩声学信息并引入一对多映射，生成趋向平均化实现，主观质量与参考音频驱动方法相比仍有差距。论文未穷举替代注入位置，如独立音色流或注意力偏置，当前歌词级拼接只是其中一种可行选择。

消融结果可佐证这一权衡。仅用第一阶段域内训练时相似度为 0.34，加入第二阶段跨域训练后升至 0.60，可懂度从 1.77% 降至 1.56%，主观相似度与质量分同步提升。这说明第一阶段主要建立域内演唱建模，第二阶段让模型见到语音域音色条件并缩小失配，但仍未抹平语音到歌唱的固有差距。

评测条件的设定也框定了结论的适用面。音色相似度以参考语音与生成歌声经人声分离后提取的说话人验证嵌入余弦相似度衡量，可懂度以识别文本与目标歌词间的词错误率衡量。音乐质量兼顾 SongEval 连贯性、音乐性、记忆性、清晰度与自然度，主观侧由 10 名专业听音人每人评 20 条按 5 分制给出质量、音乐性与相似度均值与标准差。指令遵循度则以 Qwen3-Omni 对生成音频重写描述后比对流派、配器、节奏、旋律与情绪五项的准确率衡量，节奏与情绪较高而其余三项受短片段歧义影响更大。

#### 数据桥接与评测适用范围

第三是数据与评测的未验证项。第二阶段依赖 IndexTTS2 合成的中性语音桥接，并用 0.5 相似度过滤，合成痕迹可能影响泛化。训练集保留流派、配器、速度、年龄线索、情绪与音色描述的多样性，测试集保持语言与性别均衡，这种分布差异为短片段结论提供上下文，但不支撑长曲外推。评测参考虽为留出身份，但仍是构造的干净条件，对完全野外自然录音的稳健性需要进一步研究。统一语音音乐生成缺乏成熟基准，现有指标难以反映长期连贯与创作多样性，且听测仅 10 人每人 20 条，标准差约 0.2 到 0.4，结论的统计力度有限。

实现规模上，模型含约 1,340,000,000 参数，前馈维度为 1,024，由 14 层联合扩散变换器层与 6 层单一扩散变换器层组成，并引入旋转位置编码增强序列建模。Mel-VAE 编码器以 44.1 kHz 波形为输入，输出约 43 Hz 隐表示，相对输入采样率下采样约 1,024 倍。训练使用 32 张 NVIDIA Tesla A800 GPU，每张显存为 80 GB，每张 GPU 批量为 16，采用初始学习率为 1e-4 的 Adam 优化器。这一规模与短片段设定共同决定了当前验证只覆盖受控条件下的可控生成。

论文在摘要中给出匿名试听页链接用于对照生成效果，正文未披露代码仓库、模型权重与训练数据的公开下载方式。若任务为短视频配乐、个性化铃声或数秒级可控试听，该方法在音色与可懂度上具有吸引力，若任务为长曲创作或野外语音任意克隆，则需先补长结构建模与噪声稳健性验证，并配套授权与防冒用机制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：目标波形统一重采样到 44.1 kHz，Mel-VAE 以约 43 Hz 输出连续隐变量，相对采样率下采样约 1,024 倍，片段时长训练为 2 秒到 20 秒，评测聚焦 5 秒到 20 秒，音色向量为 192 维全局向量，延迟与 RTF 原文未披露。
- **训练与评测数据**：约 60,000 小时互联网原始音乐，经元数据与人声过滤去除约 5,000 小时低质或非人声后保留 55,000 小时音乐池，第一阶段用 30,000 小时纯净歌声，第二阶段用约 49,000 小时高置信语音歌声配对，评测为 500 个样本的留出集且音频与说话人均与训练不重叠，中英文与男女声比例在测试集各为 1 比 1。
- **算力与训练耗时**：32 张 NVIDIA Tesla A800 80 GB 显存，每卡批大小为 16，采用 Adam 优化器，初始学习率为 1e-4。
- **核心超参数与配置**：主干约 1.34B 参数，含 14 层联合扩散变换层与 6 层单一扩散变换层，前馈维度为 1,024，音素编码器前馈维度为 512，指令编码器为冻结 Qwen2.5-7B，音色编码器为 CAM++，时间步服从 0 到 1 均匀分布，投影层用 Xavier 均匀初始化并参与训练，位置编码用 RoPE。
- **推理速度与部署开销**：推理从高斯噪声出发用常微分方程求解器得到目标隐变量再经 Mel-VAE 解码为波形，原文未披露步数、RTF、TTFA 与显存开销。
- **开源产物与协议状态**：原文未披露代码、权重与数据的公开下载状态，原文仅提及匿名试听页链接，不作为可运行依据。
- **附录与补充材料要点**：附录梳理零样本语音克隆与音乐生成的代表路线，补充训练与测试在流派、配器、速度与情绪上的分布图，并说明短片段限制、跨域失配、评测基准不成熟以及伦理与数据合规考虑，原文注明写作经人工智能工具润色。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.296`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.296/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.296.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.296`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：500样本留出测试集上两阶段消融使SIM从0.34提升至0.60且五项主客观指标同步回升，因果证据直接。

- 核心优势：语音到音乐困难设定下SIM达0.60超过Vevo2的0.58且WER低至1.56%，并配10人每人20样本主观听测。

- 核心优势：44.1kHz经Mel-VAE压缩至约43Hz并以条件流匹配损失联合训练，冻结指令与编解码器设计完整自洽。

- 主要短板：未对比独立音色流或注意力偏置等替代注入位置，致核心固定音色注入机制缺乏因果消融证据。

- 主要短板：无公开基线完全匹配参考语音全曲设定且DiffRhythm+全长生成后裁剪引入偏差，短片段结论难外推长曲。

- 主要短板：训练与推理均为离线短片段生成且未披露RTF或推理时延实测，缺乏端到端部署效率证据。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
