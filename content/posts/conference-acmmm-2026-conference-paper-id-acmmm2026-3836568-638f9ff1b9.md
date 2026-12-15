---
title: "TeleSound-Codec: High-Fidelity General Audio Coding Under 1kbps via Language-Grounded Supervision and Scalable Generative Modeling"
date: 2026-12-15
draft: false
description: "针对低于 1 kbps 时语义失真与声学细节难以兼顾，本文以大语言模型接地的语义分词加帧对齐流匹配双流生成实现 32 kHz 通用音频低至 0.275 kbps 重建，在同低码率档优于对比方案但高码率解码器仍占优，并以 1.8B 参数与多步采样换取质量。"
tags: ["流匹配", "大语言模型", "音乐", "语音", "音频编码"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语言接地与可扩展生成支撑的超低码率通用音频编码"
paper_digest_original_title: "TeleSound-Codec: High-Fidelity General Audio Coding Under 1kbps via Language-Grounded Supervision and Scalable Generative Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836568"
paper_digest_workbench_source_sha256: "4311986d27a7c78ac683ce4a7e48ef0abc2a25cf126ff02ec7747191cd6097fd"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836568"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2602.00648v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频编码"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对低于 1 kbps 时语义失真与声学细节难以兼顾，本文以大语言模型接地的语义分词加帧对齐流匹配双流生成实现 32 kHz 通用音频低至 0.275 kbps 重建，在同低码率档优于对比方案但高码率解码器仍占优，并以 1.8B 参数与多步采样换取质量。"
paper_digest_reader_sections: [{"heading":"超低码率下语义失真与声学细节难以兼顾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"语义优先分词与双流条件生成的两阶段流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语言接地语义分词，稀疏文本约束与稠密时间正则","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自适应声学分词与帧对齐流匹配合成","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"跨语音声音音乐的重建质量与听感，低码率档的收益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与超参数，语义接地与采样开销的分离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Hao Ma"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Ruihao Jing"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Shansong Liu"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Cheng Gong"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Chi Zhang"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Xiao-Lei Zhang"},{"affiliations":["Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China"],"name":"Xuelong Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f96437346aa9cf297bc35b8acee405467ee8768e88f5b780ee751be250e4ff7c","url":"/audio-research-portal/client/papers/2026-12-15/conference-638f9ff1b937f4aa3efe3982/citation.bib"},"citation.json":{"sha256":"ee97986864f33a2e779343b488e55c97b21f3c778d4727a624029b9092082571","url":"/audio-research-portal/client/papers/2026-12-15/conference-638f9ff1b937f4aa3efe3982/citation.json"},"citation.ris":{"sha256":"f2db91dcafbf063c9240283f96116b76f56d234415399e7aea7ceaf77f18a9c5","url":"/audio-research-portal/client/papers/2026-12-15/conference-638f9ff1b937f4aa3efe3982/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2bdd9cda66a35e2b589b923e2f844a119f82cec3494c051d59efbed53a3b8289","url":"/audio-research-portal/client/papers/2026-12-15/conference-638f9ff1b937f4aa3efe3982/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836568"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836568"
paper_digest_conference_doi: "10.1145/3767308.3836568"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836568"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2602.00648v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e717f364249196e280b821c68572b46e6ea86ba0624fce3220ce93358f072128"
paper_digest_api_reader_plan_sha256: "af1d3f9dcd6fde8b29123451817cb5f4b5bad7a5ec84e213baf40ec1a97ded30"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a83bef7bbd24f0e8acd0c9434a96ed4b9f8c33abffc7618b0979ee05db553470"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dc323652a6b6740e1870a205a913205c3fb730fd08caabf96aafeba33075f392"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e836431e34849f0278462b8e4c583dc669f009dad64981af322d4a702c19a8f9"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ba4aa2fb2b17bb89c29f1d7d666cf2d4659789e56fa1cc14e5021f731cec987e"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-coding","label":"音频编码"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "026d671f5569f77057d10ebf0e927785393216e0e53d1b6a106e2f969fe26698"
paper_digest_publication_view_derivation_sha256: "f4a13be3acfda609add265922931e7baeb3cbf047be1bb9ff940963a87ad4827"
paper_digest_publication_view_article_sha256: "20aa6026544a5f0a955d9591cbc7d437cd6e0eb67ef3d2ce4cc33cdf260c1911"
---

# 📄 语言接地与可扩展生成支撑的超低码率通用音频编码

> 英文题目：*TeleSound-Codec: High-Fidelity General Audio Coding Under 1kbps via Language-Grounded Supervision and Scalable Generative Modeling*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836568`
> DOI：`10.1145/3767308.3836568`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836568) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2602.00648v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Hao Ma：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Ruihao Jing：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Shansong Liu：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Cheng Gong：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Chi Zhang：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Xiao-Lei Zhang：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China
- Xuelong Li：Institute of Artificial Intelligence, China Telecom (TeleAI), Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 通用音频编码要求把连续波形压缩为极紧凑离散表示并保持可懂度与听感，输入覆盖语音、音乐与环境声。现有神经编解码器分为保波形细节的声学路线与保高层内容的语义路线，在 1 kbps 以下难以同时保持语义与声学保真：语义侧多在纯音频自监督隐空间定义而未显式对齐人类可理解的语言空间，影响可懂度与语言模型集成；声学侧多依赖判别器解码器，建模容量有限且难以扩展至大模型，无法从高度抽象表示恢复细粒度声学细节。

**核心思路与方法架构：** 与最接近的语义编解码路线相比，实质增量是把语义监督换成冻结大语言模型引导并把解码器换成可扩展的整流流匹配 Diffusion Transformer 解码器，保留语义声学双流离散设计。Stage 1 训练语义编码器并在语言模型文本生成监督下得到 12.5 Hz 语义 token；Stage 2 冻结语义侧，声学编码器经步长可变的自适应池化得到可变时间分辨率声学特征并以单共享码本量化为声学 token，上采样后与语义 token 及加噪变分自编码器隐变量在共享帧率对齐拼接，驱动解码器预测向量场，经基于常微分方程的 Euler 采样、变分自编码器解码器与 BigVGAN 神经声码器合成 32 kHz 波形。

**关键实验与核心代价：** 在 SeedTTS-ZH 中文字符错误率（character error rate，CER，越低越好 ↓）上，Ours 0.275 kbps 为 10.18%，低于 SemantiCodec 0.700 kbps 的 14.40%。在 SeedTTS-EN 英文词错误率（word error rate，WER，越低越好 ↓）上，Ours 0.275 kbps 为 6.50%，低于 WavTokenizer 0.480 kbps 的 12.78%，但略高于 Moss-Audio-Tokenizer 0.375 kbps 的 6.48%，该逆向组予以保留。在 AudioCaps 声音 Fréchet 音频距离（Fréchet audio distance，FAD，越低越好 ↓）上，Ours 0.975 kbps 为 96.926，低于 SemantiCodec 0.700 kbps 的 222.261，但高于高码率 DAC 7.740 kbps 的 88.252，不构成对全部码率的全面最低，须限定为同低码率档更低。MUSHRA 主观听测 0 至 100 分与客观语音质量预测 DNSMOS 与 NISQA（mean opinion score 预测，越高越好 ↑）趋势大体一致，Ours 语音 84.86 ± 2.58 高于 UniCodec 的 79.59 ± 3.41。主导消融显示去掉语言监督后重建与探测同时大幅退化，最显著代价是 1.8B 参数在 20 步采样下浮点运算量达 1.51T 且实时率 0.076。

**适用边界与深读导览：** 结论成立前提是离线整句推理与允许 10 步至 20 步迭代采样的现代加速器环境，未覆盖低延迟流式通话与端侧部署，作者已明确非因果与计算成本为边界。论文提供在线演示页可对照试听，但正文未给出演示之外的可验证代码与权重。下文值得重点核查的是语言监督在多大程度上独立带来可懂度收益，以及计算量换带宽曲线的斜率在三域是否一致并受高码率声学基线反例约束。

## 🔗 开源与复现资源

- 论文所列链接：<https://aisaka0v0.github.io/codec_demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 超低码率下语义失真与声学细节难以兼顾

传统音频编码如 MP3 与 AAC 依赖手工信号流程，在数百 kbps 下实现高保真波形传输。面对低带宽通信以及下游生成与理解任务等需求，需要更加紧凑的表示。传统方法既未显式建模高层语义，也难以在激进压缩后保留声学细节，因而在极低码率下同时出现内容失真与听感劣化。这种双重失真在语音、音乐与环境声构成的通用音频上尤为突出，压缩越狠则可懂性与自然度越难兼顾。

#### 紧凑表示的两种取向

神经音频编解码转向端到端学习紧凑表示，按保留信息分为声学与语义两类。声学路以波形级目标最小化信号失真，沿残差向量量化展开，需要较高标记率维持听感。语义路借助自监督离散表示提高压缩效率，侧重对声学变化不变的高层内容，将早期量化级与语义特征对齐以实现解耦。两者在通用音频上各有短板，难以在低于 1 kbps 时同时守住可懂度与细粒度保真。这种分野决定后续必须双流协作，单靠一侧难以在亚 kbps 下同时保证内容与听感。

从代表性进展看，声学编解码以残差向量量化与对抗解码器为基础，后续工作改进量化效率与判别器设计以提升重建保真。语义编解码引入自监督特征监督或双流结构以增强稳健性与可懂性，但多依赖面向语音的自监督教师，仍停留音频隐空间。这种各自为政的演进在通用音频上暴露短板，波形侧压缩后结构脆弱，语义侧则丢失细粒度声学细节，难以兼顾听感与内容。

#### 超低码率的双重瓶颈

原文将超低码率通用编码仍是开放难题归因于两处瓶颈。其一是弱语义对齐，多数语义标记停留音频自监督隐空间，未与人类可理解语言空间显式对齐，阻碍可懂性并限制与现代语言模型的衔接。其二是生成能力受限，常用对抗解码器容量难以扩展至超大参数，难以从高度抽象表示中恢复细粒度声学细节。两者共同导致波形侧要高标记率而语义侧缺语言约束，矛盾在通用场景下被进一步放大，尤其在音乐与环境声等非语音内容上更加明显。

针对上述矛盾，原文提出以语言接地监督稳住语义完整性，以可扩展生成建模换取声学保真。前者以预训练大语言模型引导语义编码器，将编解码隐变量置于人类可理解的语言空间，有助于在激进压缩下保持内容一致并便利下游应用。后者以声学编码器捕捉残差细节，并以流匹配生成解码器联合语义与声学表示完成重建，使重建质量可随计算投入提升。

#### 本文目标与两阶段思路

本文目标是在 32 kHz 采样通用音频上实现低至 0.275 kbps 的高保真重建，覆盖语音、音乐与环境声。思路是以语言接地监督稳住语义完整性，以可扩展生成建模换取声学保真，并验证增大解码器算力可补偿传输带宽的下降。模型扩展至 1.8B 参数时仍保持亚 kbps 重建质量。该权衡意味着带宽不足可用算力弥补，为低带宽通信提供新的设计维度。

为实现上述目标，框架分为两个阶段。第一阶段先做语义标记，在大幅时间压缩下提取离散且与语言空间对齐的内容表示。第二阶段再补声学残差并合成波形，利用声学编码器捕捉语义标记未覆盖的细粒度信息，并以流匹配生成解码器完成高质量重建。这种语义优先再补残差的分工，使内容地基不受码率变化影响，而声学细节可随带宽灵活增减。

原文进一步揭示增大算力可降低传输带宽需求的趋势，高质量重建可随计算与存储容量提升而改善。这一判断将编码问题转化为计算与带宽的置换，为亚 kbps 设计提供依据。具体贡献包括将大语言模型引入通用音频编解码训练，揭示以算力换带宽的扩展规律，并在 32 kHz 通用音频上实现低至 0.275 kbps 的高保真重建。结合双流设计，系统在语音、音乐与环境声上同时守住语义完整与声学保真。

### 语义优先分词与双流条件生成的两阶段流程

整体分为两阶段。第一阶段语义优先分词提取极紧凑离散语义标记并与语言空间对齐，第二阶段声学重建建模互补残差并经流匹配合成。第一阶段训练语义编码器、语义量化器与适配层，冻结大语言模型主干与自监督音频模型，仅更新低秩适配参数。第二阶段冻结语义编码器，联合优化声学编码器、声学量化器与扩散变换解码器。为说明数据规模，下表列出训练集的来源与时长分布。

| Domain | Source | # Samples | Duration (h) |
| --- | --- | --- | --- |
| Speech | VoxBox | 48,964,663 | 104,276 |
|  | AudioSetCaps | 5,740,939 | 15,947 |
| Sound |  |  |  |
|  | Internal Data | 2,919,148 | 6,497 |
|  | VidMuse | 337,236 | 15,732 |
|  | FMA | 13,577 | 714 |
| Music |  |  |  |
|  | Internal Data | 730,816 | 42,684 |

下表转录训练集统计，Domain 列原为跨行居中标签，重排后的空白不表示沿用上行分组。原表真实行组依次是语音对应 VoxBox，声音对应 AudioSetCaps 与第一组内部采集数据，音乐对应 VidMuse、FMA 与第二组内部采集数据，即 Sound 标签对应其上方 AudioSetCaps 及下方内部采集数据，Music 标签对应其上方 VidMuse、FMA 和下方内部采集数据。语音为 48,964,663 个样本与 104,276 小时，声音含 AudioSetCaps 的 5,740,939 个样本与 15,947 小时及一组内部采集的 2,919,148 个样本与 6,497 小时，音乐含 VidMuse 的 337,236 个样本与 15,732 小时、FMA 的 13,577 个样本与 714 小时及另一组内部采集的 730,816 个样本与 42,684 小时，训练时对声音与音乐分别做 3 倍与 6 倍重采样以缓解域不平衡。

以 1 秒 32 kHz 音频为例，输入含 32,000 个采样点，经 128 维对数梅尔谱提取得到 50 Hz 帧序列即 50 帧。语义支路经 4 倍下采样得到 12.5 Hz，即每秒约 12 个标记，每个标记 14 比特对应 175 bps。声学支路经步长可变的池化得到 50 Hz、25 Hz、12.5 Hz 与 6.25 Hz 四档，每标记 16 比特，双流合计 62.5 Hz、37.5 Hz、25.0 Hz 与 18.75 Hz，对应 0.975 kbps、0.575 kbps、0.375 kbps 与 0.275 kbps。

为验证双流标记对语言模型生成的友好性，原文搭建零样本文本到语音系统并对比单码本方案。下图展示该下游系统的三部分划分与数据流向，有助于理解交错展平与解码重建的执行路径。

[![原论文 Figure 5：Overview of a text-to-speech framework integrating our TeleSound-Codec with a language model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-2.png)

*论文图 2：结合双流离散标记的文本到语音框架，含分词器语言模型与解码器三部分（原论文 Figure 5）。*

该图分为三个子图。(a) 语音分词器将输入语音解耦为语义与声学两路标记，再展平为交错序列。(b) 文本语音语言模型以上文文本标记为条件自回归预测语音标记，虚线表示逐个生成，训练仅在语音标记上计算交叉熵。(c) 语音解码器先将生成序列拆回双流，再经扩散变换与声码器重建波形。此处融合采用帧级拼接而非检索，即把对齐后的语义与声学条件直接拼接输入生成器，与按样本合并或宏平均的评测平均方式不同。

### 语言接地语义分词，稀疏文本约束与稠密时间正则

给定输入波形 \(x\)，语义编码器 \(E_{\rm sem}\) 提取高层表示并经向量量化 \(Q_{\rm sem}\) 得到语义标记 \(z_{\rm sem}\)。该编码器由 Whisper-large V3 音频编码器初始化并全量可训练，取第二十四层表示沿时间做 4 倍下采样，量化码本含 16,384 项，输出帧率为 12.5 Hz。为显式接地到人类可理解语言空间，量化标记经可学习适配层 \(\phi\) 投影到大语言模型嵌入空间并作为软提示，与任务文本提示 \(p_{\rm text}\) 拼接后输入冻结的 Qwen3-1.7B 模型。每一秒音频对应 12.5 个语义标记，每个标记占 14 比特，折合 175 bps，为极低码率打下基础。

#### 语言监督的任务形态

语言监督要求模型自回归生成目标文本 \(y\)，涵盖语音说话人属性与转写、声音标题、音乐流派与情绪乐器及标题三类任务，文本稀疏且时间粒度粗。训练方向是文本生成，即由音频提示预测文字，推理时则只用编码器产生标记，不再运行语言模型生成。这种方向区分保证压缩端轻量而监督端语义丰富。稀疏文本提供内容锚点，迫使标记在大幅降采样后仍保留可懂结构，下游可直接衔接理解与生成任务。

为防止非语音或弱标注音频上的标记坍缩，引入基于冻结自监督模型的稠密正则。设 \(f_{\rm SSL}\) 为帧级特征，轻量投影 \(g\) 连同上层编码器块将语义标记映射到同一空间，以余弦距离在每一帧上对齐。该稠密约束补足稀疏语言目标的空隙，稳定码本利用并保留时间结构。极端情形下若仅靠语言目标，弱标注片段易坍缩到少数码字，而帧级对齐迫使不同时刻保持可分，从而兼顾语义与时序。

#### 稠密正则与联合目标

量化操作遵循单码本向量量化思路，适配层分工明确。其中 \(\phi\) 负责向语言嵌入空间投射以接受文本监督，\(g\) 连同上层编码器块负责向自监督特征空间投射以接受时间约束。两者各司其职，使同一组标记同时满足稀疏语义可解释与稠密时间可分，避免单目标主导导致表示偏斜。

第一阶段联合优化语义编码器、语义量化器与适配层 \(g\)、\(\phi\)，冻结大语言模型主干与自监督模型，仅更新秩为 16 的低秩适配参数。总体目标为语义量化损失、语言建模损失与时间正则的加权组合，权重分别取 \(\lambda^{\rm sem}_{\rm VQ} = 10.0\) 与 \(\lambda_{\rm temp} = 1.0\)。该组合迫使标记在极端时间压缩下仍紧凑、语言可解释且时间连贯，为后续声学残差提供稳定内容地基。语义侧稳定后，声学侧只需补足残差细节。

优化采用动态成批，每步约 1,600 秒音频分布于 8 个 H100，学习率经 20,000 步由 0 线性暖机至 \(1 \times 10^{-4}\) 再余弦退火至零，共 500,000 步。该配置保证大批量下充分遍历语音、声音与音乐，避免域间失衡。长时间训练使码本与适配层充分收敛，而冻结主干则保留预训练语言知识不被破坏。稳定内容表示使后续重建在降低码率时仍能维持可懂性，这正是双流分工得以成立的前提。

### 自适应声学分词与帧对齐流匹配合成

给定输入 \(x\)，声学编码器 \(E_{\rm ac}\) 提取细粒度表示 \(h_{\rm ac}\)。该编码器为 12 层变换器，隐维度 1,024 维，前馈 3,072 维，16 个注意力头，输入为 32 kHz 音频提取的 128 维对数梅尔谱，帧率为 50 Hz。自适应池化 \(P_{s}\) 以步长 \(s\) 在 1、2、4 与 8 间切换，得到 50 Hz、25 Hz、12.5 Hz 与 6.25 Hz 四档池化特征，再经码本含 65,536 项的单共享码本量化为声学标记 \(z_{\rm ac}\)，每标记 16 比特。该设计不增加词表即可变码率，与多码本残差量化不同。语义标记提供内容地基，声学标记按需补充残差，低带宽时保可懂性，高带宽时补足听感。

#### 对齐拼接与流匹配训练

生成器建模变分自编码隐空间中干净隐变量 \(u\) 在给定双流标记下的条件分布 \(p(u \mid z_{\rm sem}, z_{\rm ac})\)，隐维度为 64 维。关键是严格时间对齐，将加噪隐变量 \(u_{t}\)、语义标记与声学标记上采样到同一帧率后逐帧拼接为 \(c_{t}\)，确保每一步生成都同步感知内容结构与声学细节。若不对齐，长时重建易出现漂移，而同步上下文使每一生成时刻都有明确依据。

训练采用线性概率路径 \(u_{t} = (1-t) u_{0} + t u_{1}\)，其中 \(t \in [0, 1]\)，\(u_{0}\) 为高斯噪声，\(u_{1}\) 为真实隐变量，扩散变换模型预测向量场 \(v_{\theta}\) 并以均方误差逼近 \(u_{1} - u_{0}\)。该路径在 \(t = 0\) 处为纯噪声，在 \(t = 1\) 处为纯数据，中间均匀插值便于稳定学习。此处融合为拼接条件，而非从库中检索片段，因而不存在检索与融合的混淆。

#### 冻结分工与推理合成

第二阶段冻结语义编码器，联合优化声学编码器、声学量化器与流匹配解码器，目标为流匹配损失与声学量化损失加权，声学量化权重取 \(\lambda^{\rm ac}_{\rm VQ} = 10.0\)。训练以 0.1 概率随机置零双流标记实现无分类器引导，增强条件与无条件生成的协同。该冻结分工保证语义地基不变，声学侧专注残差建模，避免两阶段相互干扰。

推理方向与训练相反，先从噪声出发经欧拉法求解常微分方程采样得到干净隐变量，再经变分自编码解码器与 BigVGAN 声码器输出时域波形。解码器主干含 24 个变换器块，隐维度 1,024 维，旋转位置编码建模长程依赖，时间步 \(t\) 经自适应层归一化注入。训练每步约 2,560 秒音频分布于 8 个 H100，先以 \(1 \times 10^{-4}\) 余弦退火联合训练 300,000 步，再冻结声学编码器以 \(1 \times 10^{-5}\) 固定学习率微调解码器 200,000 步。全部训练采用 BF16 混合精度与 AdamW 优化器，衰减系数取 0.9 与 0.95，权重衰减为 0.01。

### 跨语音声音音乐的重建质量与听感，低码率档的收益与代价

#### 客观重建与码率控制

评测覆盖语音、声音与音乐三域。语音在 SeedTTS 测试集上分中文与英文子集，以 DNSMOS 与 NISQA 预测的 MOS（↑ 越高越好）评价感知质量，以 SIM（↑）衡量是否保持同一说话人身份而非标注谁在何时说话，以 CER（↓）与 WER（↓）评价可懂度。声音在 AudioCaps 测试集上以 FAD（↓）、KL（↓）与 IS（↑）评价保真，音乐在 MUSDB18 测试集上沿用 FAD 与 KL 并增加含 CE、CU、PC 与 PQ 四维的 AES（↑）。所有音频经响度归一化，变分自编码重建作为上限参考。下图给出码率质量全景，有助于定位低于 1 kbps 档的相对位置。

[![原论文 Figure 1：Rate-quality comparison of various audio codecs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/0fd735d659f4/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/0fd735d659f4/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：不同编解码器在码率与归一化质量平面上的分布，圆点大小表示参数量（原论文 Figure 1）。*

上图横轴为码率（kbps）取对数刻度，纵轴为跨三域平均的归一化质量分数，圆点大小表示参数量。左侧低于 1 kbps 区间四个红色大圆点为本方法，保持约 0.8 上下，高于同码率青色 UniCodec（210.87M）约 0.6 与橙色 WavTokenizer（80.91M）约 0.62。右侧 6 kbps 至 8 kbps 蓝色 DAC（76.65M）达约 0.86，紫色 EnCodec（14.85M）虚线自 0.8 kbps 附近 0.0 快速爬升，低码率单码本出现崩塌。语音上单码本 EnCodec-RVQ1 在 0.750 kbps 时 CER 为 218.83% 与 WER 为 74.86%，DAC-RVQ1 在 0.860 kbps 时为 167.11% 与 39.63%，而本方法在 0.975 kbps 时为 7.52% 与 4.14%，在 0.275 kbps 时为 10.18% 与 6.50%。声音上高码率 DAC 在 7.740 kbps 时 FAD 为 88.252，优于本方法在 0.975 kbps 时的 96.926，因而仅在同低码率档全面低于低码率对比，而非全面低于所有码率。本方法在 0.275 kbps 时声音 FAD 为 115.663，仍低于 SemantiCodec 的 222.261 与音乐 FAD 265.769。原文还指出降码率偶发感知分走高，推测与丢弃含噪细节并依赖干净语义先验合成有关。

#### 下游建模难度与可运行策略

主观听测遵循 MUSHRA 协议，取值 0 至 100 分，语音取中英文各 5 条共 10 条，声音与音乐各取 10 条，乱序呈现并含隐藏参考。参考在三域分别得 94.44 ± 1.51 分、94.46 ± 1.33 分与 94.31 ± 1.37 分。本方法在三域分别得 84.86 ± 2.58 分、78.23 ± 3.05 分与 81.21 ± 3.01 分，高于 UniCodec 的 79.59 ± 3.41 分、47.83 ± 4.33 分与 56.74 ± 4.26 分，也高于 SemantiCodec 与 WavTokenizer，与客观趋势一致。下表转入下游建模难度，比较不同标记对语言模型学习负担的影响。

| Method | SeedTTS-ZH | SeedTTS-EN |
| --- | --- | --- |
| WavTokenizer | 55.036 | 65.878 |
| UniCodec | 19.727 | 21.043 |
| Ours (semantic) | 0.808 | 1.158 |
| Ours (acoustic) | 5.886 | 6.959 |

上表显示 WavTokenizer 在 SeedTTS 中文与英文上困惑度为 55.036 与 65.878，UniCodec 为 19.727 与 21.043，本方法语义支路仅为 0.808 与 1.158，声学支路为 5.886 与 6.959，语义高度可预测而声学保留剩余变化。零样本文本到语音在 200,000 步统一训练下，本方法 CER 为 8.75% 与 WER 为 3.34%，低于 WavTokenizer 的 30.32% 与 21.70% 及 UniCodec 的 25.74% 与 49.32%。该系统采用 Qwen3-0.6B 全量微调，将 12.5 Hz 语义与 50 Hz 声学按 1 比 4 交错为序列，仅在语音标记上计算自回归交叉熵，解码时拆回双流再经扩散变换与声码器重建，为实际可运行策略。

### 消融与超参数，语义接地与采样开销的分离

#### 语义表征的线性探测与消融

为分离语义与声学贡献，原文在 ARCH 基准上做线性探测并对比单流与去语言监督变体。下表保留声音、音乐与语音共 12 项任务的探测精度，数值越高越好，可逐格核对同列优劣。

| Method | ESC-50 | US8K | Sound FSD50K | VIVAE | FMA | MTT | Music IRMAS | MS-DB | RAVDESS | Speech AM | SLURP | EMOVO |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WavTokenizer | 16.45 | 29.24 | 4.02 | 28.48 | 30.50 | 16.99 | 23.19 | 47.66 | 28.82 | 56.70 | 7.21 | 17.69 |
| UniCodec | 24.20 | 37.55 | 5.21 | 27.58 | 34.88 | 21.97 | 25.16 | 53.70 | 26.04 | 64.67 | 7.44 | 22.11 |
| Ours | 88.40 | 76.95 | 48.21 | 39.50 | 70.88 | 47.07 | 53.72 | 77.88 | 64.58 | 98.77 | 57.44 | 41.84 |
| – w/o LM | 73.90 | 72.43 | 36.81 | 33.69 | 66.75 | 45.70 | 54.32 | 67.45 | 54.17 | 72.41 | 20.35 | 33.67 |

上表显示本方法在 ESC-50 上为 88.40，在 FSD50K 上为 48.21，在 AM 上为 98.77，在 SLURP 上为 57.44，大幅高于纯声学方案。去除语言监督后多数列下降，如 AM 由 98.77 降至 72.41，SLURP 由 57.44 降至 20.35，证实语言接地注入高层语义。例外出现在 IRMAS 上，去除监督为 54.32 略高于完整模型的 53.72，不构成全面最高。单流消融中仅声学导致可懂度崩塌，仅语义则说话人相似度下降且 FAD 与 KL 上升，说明双流缺一不可。

#### 生成超参数与频谱直观

流匹配的无分类器引导强度与函数求值次数直接决定质量与开销的平衡。下图按语音、声音与音乐三域分别展示相对归一化指标随两超参数的变化，红色为综合质量，有助于确定各域最优点。

[![原论文 Figure 6：Hyperparameter ablation across three audio domains.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-3.png)

*论文图 3：三域上无分类器引导强度与函数求值次数对生成质量的影响曲线（原论文 Figure 6）。*

在子图 (a) 语音域 LibriTTS 评估干净集左图中，综合质量、MOS 与 SIM 3 条上行曲线均在引导强度取值为 2.0（无量纲）处达峰，WER 下行曲线在同一取值处达谷，当引导强度取值超过 2.0（无量纲）时质量明显下降。右图中综合质量在函数求值 10 次附近达峰，继续增至 50 次收益趋平。在子图 (b) 声音域与子图 (c) 音乐域中，综合质量在引导强度取值为 1.5（无量纲）与函数求值 20 次附近取得稳定最优，与声音验证集及 95 个音乐样本上的聚合指标一致。下图进一步从频谱直观对比不同码率与对比方法的重建，有助于理解带宽受限下的高频保留。

[![原论文 Figure 7：Spectrogram visualization of reconstructed audio samples from different audio codecs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/beebaa027c77/figure-4.png)

*论文图 4：语音声音音乐三列频谱重建对比，覆盖参考与不同码率及对比方法（原论文 Figure 7）。*

该图为 8 行 3 列频谱，列为语音、声音与音乐，行为参考、本方法 0.975 kbps、0.575 kbps、0.375 kbps 与 0.275 kbps，以及 SemantiCodec 0.7 kbps、UniCodec 1.05 kbps 与 WavTokenizer 0.5 kbps，横轴为时间（s），纵轴为频率（Hz）。本方法四档均保留全频带谐波与瞬态，音乐列右侧高频纹理连续。对比方法高频均出现不同范围的空白，其中 SemantiCodec 工作于 16 kHz，UniCodec 与 WavTokenizer 均工作于 24 kHz，本文方法工作于 32 kHz，只作定性比较，不推测具体截止像素。解码器分大 493.10M、中 140.00M 与小 40.71M 三档，大模型在低带宽下常达到或超过小模型在高带宽下的质量，如大模型在 0.3 kbps 附近可比拟小模型在 0.6 kbps 的表现。

### 假设边界、部署代价与复现前提

高保真以算力与非因果结构为代价，推理开销随去噪步数增长。下表比较参数量、浮点运算与实时系数，均为单个 H100 上测量，有助于权衡质量与部署成本。

| Method | # Params | FLOPs | RTF |
| --- | --- | --- | --- |
| SemantiCodec (NFE=50) | 921.72M | 0.59T | 0.346 |
| WavTokenizer | 80.91M | 3.77G | <0.001 |
| UniCodec | 210.87M | 17.63G | <0.001 |
| Moss-Audio-Tokenizer | 1.6B | 91.30G | 0.007 |
| Ours (NFE=10) | 1.8B | 0.85T | 0.042 |
| Ours (NFE=20) | 1.8B | 1.51T | 0.076 |

上表显示 SemantiCodec 在 50 次求值下为 921.72M 参数、0.59T 运算与 0.346 实时系数，WavTokenizer 为 80.91M、3.77G 与小于 0.001，UniCodec 为 210.87M、17.63G 与小于 0.001，Moss 音频分词器为 1.6B、91.30G 与 0.007，本方法 1.8B 在 10 次与 20 次求值下分别为 0.85T 与 0.042 及 1.51T 与 0.076，实时系数仍低于 0.1。原文承认计算成本与非因果特性限制实时流式场景，未来需开发高效流式变体。

复现需约 180,000 小时多域音频与 8 卡训练，第一阶段 500,000 步与第二阶段 300,000 步加 200,000 步微调，推理需变分自编码解码器与声码器权重。论文列有音频演示链接，未核实公开代码或权重，不能作为直接运行的开源实现。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：32 kHz 通用音频，语义 12.5 Hz 与声学 50 Hz、25 Hz、12.5 Hz、6.25 Hz 四档，双流合计 62.5 Hz、37.5 Hz、25.0 Hz 与 18.75 Hz，对应 0.975 kbps、0.575 kbps、0.375 kbps 与 0.275 kbps，128 维对数梅尔谱，变分自编码隐维度 64 维
- **训练与评测数据**：约 180,000 小时多域音频，含 VoxBox 语音 104,276 小时，AudioSetCaps 与内部声音，VidMuse、FMA 与内部音乐，声音与音乐分别 3 倍与 6 倍重采样，评测用 SeedTTS 中英文测试集、AudioCaps 测试集与 MUSDB18 测试集
- **算力与训练耗时**：第一阶段每步约 1,600 秒音频分布于 8 个 H100 共 500,000 步，第二阶段每步约 2,560 秒音频分布于 8 个 H100 先联合 300,000 步再微调 200,000 步，下游生成用 2 卡，实时系数在单个 H100 上测量
- **核心超参数与配置**：AdamW 系数为 0.9 与 0.95 及权重衰减 0.01，语义量化权重 10.0 与时间正则 1.0，声学量化权重 10.0，低秩适配秩 16，语义码本 16,384 项声学码本 65,536 项，学习率由 0 暖机至 1×10⁻⁴ 再余弦退火，微调固定 1×10⁻⁵，引导丢弃率 0.1
- **推理速度与部署开销**：1.8B 参数在 10 次与 20 次函数求值下分别为 0.85T 与 1.51T 运算，实时系数分别为 0.042 与 0.076，仍低于 0.1，单码本方案低于 0.001，语义对比方案 50 次求值时为 0.346
- **开源产物与协议状态**：原文给出演示页链接，第三方检查显示可访问，未见代码、权重与数据下载说明，尚不能视为可直接运行的开源实现
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Ours 0.275 kbps 中文 CER 10.18% 低于 SemantiCodec 0.700 kbps 的 14.40%，英文 WER 6.50% 低于 WavTokenizer 0.480 kbps 的 12.78%，同低码率档优势明确可核对。

- 核心优势：AudioCaps FAD Ours 0.975 kbps 96.926 低于 SemantiCodec 222.261 且 MUSDB18 158.489 低于 265.769，但高码率 DAC 88.252 仍优于 96.926，须限定为同低码率档更低。

- 主要短板：英文 0.275 kbps WER 6.50% 略差于 Moss-Audio-Tokenizer 0.375 kbps 的 6.48%，该逆向组予以保留，不构成该子集领先。

- 主要短板：语音 MUSHRA 每域仅 10 条且 Ours 84.86±2.58 与 UniCodec 79.59±3.41 的 95% 置信区间交叠，客观 MOS 为 DNSMOS 与 NISQA 神经代理须与人工 MUSHRA 严格区分。

- 主要短板：作者明确承认非因果与计算成本限制实时流式适用，1.8B 在 20 步采样下达 1.51T 运算量且低码率感知回升的去噪解释为推测无独立对照。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
