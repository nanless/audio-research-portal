---
title: "DuoTok: Source-Aware Dual-Track Music Tokenization for Vocal-Accompaniment Generation"
date: 2026-12-15
draft: false
description: "DuoTok 以四阶段解耦在超低码率下改善可预测性与保真度权衡，并在固定语言模型条件下提升双轨建模与跨轨预测，其代价是原生重建仍弱于高码率编解码器且依赖伪干混。"
tags: ["扩散模型", "神经编解码与离散单元", "自监督学习", "音乐生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双轨音乐分词器如何同时支撑可预测与可重建"
paper_digest_original_title: "DuoTok: Source-Aware Dual-Track Music Tokenization for Vocal-Accompaniment Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836425"
paper_digest_workbench_source_sha256: "396c9877e26048e96b227446f89c850fe6027c4a1cdb3c07f758a9a6464f01d6"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836425"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2511.20224v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DuoTok 以四阶段解耦在超低码率下改善可预测性与保真度权衡，并在固定语言模型条件下提升双轨建模与跨轨预测，其代价是原生重建仍弱于高码率编解码器且依赖伪干混。"
paper_digest_reader_sections: [{"heading":"混合建模为何难以兼顾可预测、可重建与跨轨对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段解耦总览，冻结边界与监督分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"连续空间成形、硬路由离散与 1 秒张量贯穿","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"超低码率权衡、固定语言模型建模与可重建性","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨轨破坏敏感性、上下文扩展与关键设计消融","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证部署条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Rui Lin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhiyue Wu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiahe Lei"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kangdi Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Weixiong Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Junyu Dai"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tao Jiang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"396bc9cc09ef48776153da4914e891b075dac24b385ba77ad04117011b9c7f5f","url":"/audio-research-portal/client/papers/2026-12-15/conference-3082a56928521060077b29f3/citation.bib"},"citation.json":{"sha256":"7988b19cbcb7e0cf78891071f342a1d29b73bba86834e7b05bdcbfa9c51ffd3a","url":"/audio-research-portal/client/papers/2026-12-15/conference-3082a56928521060077b29f3/citation.json"},"citation.ris":{"sha256":"2ce7f93bbcaf60203d522f1187ee1be84ce3351100cb398e739b18f1678cb343","url":"/audio-research-portal/client/papers/2026-12-15/conference-3082a56928521060077b29f3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"89f0da59fc2587139f7982a050245549fd2850589dbebdbecc2a8382bdc2c1ce","url":"/audio-research-portal/client/papers/2026-12-15/conference-3082a56928521060077b29f3/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836425"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836425"
paper_digest_conference_doi: "10.1145/3767308.3836425"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836425"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2511.20224v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "677d440dbef1cce0ce989a2678feb20ffa4ff3319632e4ceee6bfec073aee4d5"
paper_digest_api_reader_plan_sha256: "b6c2063eb1e19826c04d48b65a443350764b21c20e46e1c7feb505c1d34905df"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5f307b84aaa20948eb48672eeab098cf5e0072f0ff5706bd501c4c174f4645bc"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "67fabafcd4e7410228af3eca845395d038d66228d71a5ee9175f1767dd417598"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6580e7af39dc12783758d61590b8da01a0992f27715dd2513bb58d7236ab8b9c"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9e71e8f2a226900e642aa4184c8edc49ff7444bcc86546fc205fe3e75aea635b"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "e86a32800bce57e7d1dd36773815c3ae262c19789ab71b94bfdc4f8ffd7b167c"
paper_digest_publication_view_derivation_sha256: "db5a7a55a1f5003854968c93b305a332a519d9605d7a0b65aa7adfa4db3249bc"
paper_digest_publication_view_article_sha256: "248cd11d11a62cb2cfae64d4443fca3164122e768e2785cc75a6bac3a96a4ee7"
---

# 📄 双轨音乐分词器如何同时支撑可预测与可重建

> 英文题目：*DuoTok: Source-Aware Dual-Track Music Tokenization for Vocal-Accompaniment Generation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836425`
> DOI：`10.1145/3767308.3836425`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836425) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2511.20224v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Rui Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyue Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Jiahe Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Kangdi Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Weixiong Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Junyu Dai：机构信息未能从会议 PDF 纯文本可靠映射
- Tao Jiang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 双轨人声伴奏生成要求把混合波形变为两路时间对齐的离散序列，分别承载人声与伴奏并保持同步，以支撑条件生成与分轨编辑。重建导向编解码器保留微观声学细节，但序列变异大而难于建模。语义导向分词器更易预测，却易丢失音色质感与跨轨对应。现有共享码本易纠缠双轨，分离优先路线又把跨轨结构甩给语言模型，缺失的是同时兼顾可预测性、可重建性与跨轨结构的分词接口，而非单纯压缩器。

**核心思路与方法架构：** 核心直觉是先在连续空间塑造源感知与歌词对齐结构，再做硬路由离散，最后把高保真渲染交给扩散解码器，使离散接口只保留利于建模的结构信息。Stage 1 以 BEST-RQ 自监督预训练建立语义基础，Stage 2 以特征替换噪声注入高斯扰动并联合谱重建、音乐源分离正则与 ASR 歌词对齐头塑造源感知结构，Stage 3 冻结编码器只学习人声与伴奏双码本硬路由量化，Stage 4 冻结分词器训练按轨扩散解码器预测 ear-VAE 隐变量并重建波形。该设计以 25 Hz 发射率与 2×32768 码本在 0.75 kbps 超低码率下运行，直击量化器在欠结构表示上强行建模与离散空间背负微观细节的根因。

**关键实验与核心代价：** 在总体基准比较中，尤其关注与 MuCodec（LeVo）的同码率段比较，DuoTok 的码本归一化每词元比特数 cnBPT 为 0.48，低于 MuCodec（LeVo）的 0.50，同时 Mel 距离为 0.95，低于后者的 1.37，码率感知互补指标 cnBPS 为 24.0，低于后者的 25.0，表明增益并非每词元归一化假象。在同一 MTT Top-50 探测上，DuoTok 的 AP 为 0.35，高于 MuCodec（LeVo）的 0.26。在固定 Qwen2-1B 主干与 30 s 上下文的无条件双轨建模中，DuoTok 平均 cnBPT 为 0.483，低于 MuCodec（LeVo）的 0.501，人声条件伴奏预测中为 0.464，低于后者的 0.488。在匹配解码器盲听 MOS（主观平均意见分）上，人声 DuoTok 为 3.66 ± 0.05，高于 MuCodec（LeVo）的 1.51 ± 0.09，但低于原始录音的 4.61 ± 0.12，客观 PESQ（语音质量感知评估）以 1.76 高于 1.28，STOI（短时客观可懂度）以 0.55 高于 0.35，方向一致。代价侧去除编码器冻结使平均 cnBPT 从 0.4832 恶化至 0.6004，影响最大，而音乐源分离正则主要改善保真度并伴随小幅可预测性代价，四阶段流水线与扩散渲染解耦则以额外解码器训练换取离散接口的建模友好性。

**适用边界与深读导览：** 结论成立依赖伪干声构建的双轨输入与超低码率区间，跨分离器与交叉污染检查仅降低单管线伪影风险，未消除伪干声固有偏差，且重建质量随扩散解码器容量变化。标签探测 AP 仅证明控制相关属性可及，不应理解为广义音乐理解。下文值得核查的是硬路由双码本是否真正带来跨轨对应增益，还是仅简化局部统计，以及噪声正则与冻结策略各自的贡献边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 混合建模为何难以兼顾可预测、可重建与跨轨对齐

#### 双轨建模接口与现有张力

人声与伴奏双轨生成把音乐处理为两路时间同步但职能不同的流，人声轨承载歌唱内容与歌词信息，伴奏轨承载同期器乐织体，两路对齐推进以支持条件生成与分轨编辑。在此设定下，分词器不再只是压缩前端，而是波形与离散序列之间的生成接口，直接决定语言模型能预测何种符号、能恢复多少细节以及能否跨轨协同，混合单流难以提供这种轨级可控性。

重建导向编解码器如 DAC、EnCodec 与 WavTokenizer 保留丰富的声学细节，但符号保留大量微观起伏，在长上下文下难以自回归建模。语义导向分词器如 SemantiCodec 与 X-Codec 借助自监督表示获得更易预测的符号，却可能削弱音色、质感与音乐细节。YuE 所用 X-Codec 与 LeVo 所用 MuCodec 已面向多轨音乐建模，但多数已有词表仍以单流或混合为中心，未把声源可分性与跨轨对应作为词表级目标显式优化。

#### 分阶段解耦与固定对照思路

DuoTok 的思路是分阶段解耦，先在连续空间形成结构再做离散。第一阶段以 BEST-RQ 自监督预训练建立通用语义基础，刻意保持单流与通用性而不直接优化重建。第二阶段在音乐数据上塑造声源感知与歌词对齐结构，引入特征替换噪声并联合谱重建、音乐源分离正则与识别对齐。第三阶段冻结编码器，仅学习硬路由双码本，分别产生时间对齐的人声与伴奏符号流。第四阶段冻结分词器，以按轨扩散解码器恢复精细声学细节，使离散界面专注于结构化信息。

训练依赖伪干混但对两处声源监督做了分工，音乐源分离正则从冻结的 BS-RoFormer 教师蒸馏软时频掩码，仅作连续空间弱结构先验而不回归分离波形，第三阶段离散输入则采用 Demucs 切分的伪人声与伴奏干混，两者角色不同而非同一来源。音频按 5–30 s 切分，有歌词时按句子边界做歌词感知切分，转写来自 WhisperX 与 FunASR，覆盖中文与英文，因而分离伪影与转写噪声无法根除。

除可预测与保真权衡外，评估还考察离散空间是否保留控制相关音乐属性，以冻结码本嵌入加轻量探针在 MagnaTagATune 前 50 标签上报告 AP 与 AUC，标签覆盖流派、配器、情绪与人声线索。重建以原生管线反映端到端行为，再以同族隐扩散解码器预测 ear-VAE 隐变量做匹配对照，另以随机呈现的盲听报告均值与标准误。固定双轨语言模型对照统一使用 Qwen2-1B 骨干、相同优化器、相同学习率计划、相同总步数与 30 s 上下文，比较无条件双轨建模与人声条件伴奏预测，并以同码率段的 MuCodec（LeVo）为重点对照。

分阶段的另一用意是让离散界面免于承担微观声学细节，渲染由单独解码器完成，符号专注于结构化信息以利序列建模。这种排序避免在欠结构表示上强行量化，也避免离散空间背负全部波形渲染负担。第一阶段提供内容导向的语义起点，第二阶段使其音乐化与声源化，第三阶段以线性重参数 SimVQ 实现大码本下稳定的硬路由离散，第四阶段再以扩散方式补回细节，因而在可预测与保真之间获得更有利的平衡，也为跨轨结构使用提供更稳定的起点。

### 四阶段解耦总览，冻结边界与监督分工

#### 阶段划分与冻结切换

整体思路是按顺序解耦四个目标，先建立通用语义基础，再在连续空间注入音乐域结构，然后冻结表示做稳定离散，最后把高保真渲染交给独立解码器。该顺序避免让量化器在无结构表示上强行建立跨轨关系，也避免离散接口背负全部微观声学负担。下段导引先帮读者定位总览图中四块区域与两路颜色的含义。

理解全貌可先看总览图，左侧为语义基础，中间上下分别为连续空间稳定化与冻结离散，右侧为扩散渲染，青色为人声流，紫色为伴奏流，灰色为冻结权重。该导引覆盖四个阶段的输入输出与冻结切换，有助于定位每一路张量在何处分叉与汇合。

[![原论文 Figure 2：Overview of DuoTok. Stage 1 learns a semantic foundation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a0daf21573c6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a0daf21573c6/figure-2.png)

*论文图 2：四阶段双轨分词器总览，从语义基础到稳定化、离散化与扩散解码（原论文 Figure 2）。*

总览图从左向右依次展开，第一阶段掩码输入进入 24 层编码器与投影形成离散目标，第二阶段混音进入 12 层编码器，经加噪后由 12 层解码器接 Mel 、 Chroma 、歌词与音乐源分离四组监督，第三阶段人声与伴奏伪干混进入已冻结的 12 层编码器，再经 VQ-V 与 VQ-A 双码本与 12 层解码器接歌词、 Mel 与 Chroma ，第四阶段双轨符号分别经 DiT-V 与 DiT-A 生成隐变量，再经卷积解码器合成波形并汇成最终混音。

#### 数据来源与监督解耦

数据与监督刻意解耦，第一阶段用语音、通用音频与音乐混合学习通用语义，第二至第四阶段聚焦音乐与人声中心数据。伪人声与伴奏干混来自 Demucs ，用于第三阶段离散输入，而第二阶段音乐源分离正则蒸馏自冻结 BS-RoFormer 预测的时频掩码，仅作连续空间弱结构先验，不直接回归分离波形。歌词监督经识别头对齐，优化全程用 AdamW 与预热余弦计划，完整配比称见补充材料。

### 连续空间成形、硬路由离散与 1 秒张量贯穿

#### 1 秒贯穿的张量流

取 1 秒双轨音乐为例，分词器输出为 25 Hz，即每轨每秒 25 帧，双轨共每秒 50 个符号。码本为 2×32768，人声与伴奏各持一个 32768 词表，1 秒对应人声 25 个索引加伴奏 25 个索引。DuoTok 的 0.48 码本归一化每符号比特与 24.0 每秒比特相除可得每秒 50 个符号，与上述帧率一致，MuCodec（LeVo）的 0.50 与 25.0 同样对应每秒 50 个。隐藏维度、梅尔维度与变换细节原文未披露，此处不补数值。

可预测性以每符号交叉熵为起点，原始每符号比特随词表增大而变化，因而主指标采用码本归一化每符号比特，以码本尺寸对数为分母做一阶校正，便于跨词表比较。每秒比特在归一化每符号比特基础上乘以总符号率，反映不同发射率带来的每秒建模负担。经验单元熵归一化版本作为补充，仅在分布可稳定估计时报告，三者分工为统一比较、率感知与熵感知相互印证。

第一阶段刻意保持通用与单流，不直接优化重建，而是建立内容导向且全局可学习的表示，供后继音乐适配使用。这种通用基础使第二阶段只需塑造声源与歌词结构，而不必从零创建跨轨结构，为冻结编码器后的硬路由提供稳定起点，也避免量化器在欠结构表示上承担过多结构创建负担。

训练仅用公开语料，第一阶段用语音、通用音频与音乐混合学通用表示，第二阶段至第四阶段聚焦音乐与人声数据。音频切为 5 秒至 30 秒片段，有歌词时按句界做歌词感知切分，中英文歌词转写分别经 WhisperX 与 FunASR 获得。声源相关监督解耦为两路，连续空间用冻结 BS-RoFormer 教师蒸馏软时频掩码作弱结构先验，离散阶段用 Demucs 伪双轨作输入，两者角色不同而非同一来源。

#### 噪声、重建与对齐如何塑造连续空间

第二阶段从预训练编码器出发，在隐状态上做特征替换噪声，伯努利掩码 \(m_t\) 决定保留原始隐向量 \(h_t\) 还是替换为高斯噪声 \(\epsilon_t\)，前者为逐帧二值开关，后者为连续向量。该扰动属于训练期前向加噪，迫使表示不依赖脆弱局部声学线索，保持预训练建立的全局可学习性，避免坍缩为低层声学模式，结果去向是更适合离散的连续表示。

损失同时包含 Mel 与 Chroma 谱重建、歌词识别对齐与音乐源分离掩码预测，谱重建管可重建性，识别头注入文本对齐，分离正则从冻结教师蒸馏多声源掩码以注入声源结构。三者共同使连续表示围绕声源对应与歌词对齐组织，而非简单叠加声学细节，为后继硬路由提供已具结构的输入，离散阶段不再引入分离监督。

#### 冻结编码器后的硬路由与推理渲染

第三阶段冻结第二阶段习得的编码器，仅训练离散模块与量化后各头。轨道指示符 \(r\) 取人声或伴奏，特征被路由至对应码本 \(C_r\)，经线性重参数 \(W_r\) 变换后做最近邻量化得到索引 \(k_t\) 与量化向量，前者为离散索引，后者为连续嵌入。量化表示上保留 Mel、Chroma 与歌词头并加 VQ 损失，不再使用音乐源分离监督，以保持已形成的连续结构。

第四阶段冻结分词器，按轨训练隐扩散解码器，以第三阶段符号为条件预测预训练 ear-VAE 隐变量再恢复波形，属推理期反向去噪采样，与训练期前向加噪方向相反。本文无检索模块，不存在检索与融合之分，标签 AP 与 AUC 的平均口径原文未明确为宏平均还是按样本合并，不作推测，码率之外的信号规格原文未披露。

评测采用固定语言模型对照，同用 Qwen2-1B 主干与相同优化器、学习率计划、总步数与 30 秒音频上下文，比较无条件双轨建模与给定一轨预测另一轨两种设置，以分离分词器质量与主干容量差异。码本归一化每符号比特作跨词表统一比较，每秒比特乘总符号率作率感知补充，经验单元熵归一化在分布可稳估计时作熵感知补充，三者搭配原因在于同一结论需经统一、率感知与熵感知三重视角印证。

### 超低码率权衡、固定语言模型建模与可重建性

#### 评测公平性与权衡位置

评测强调公平，跨分词器统一用 Qwen2-1B 骨干、相同优化器、相同学习率计划、相同总步数与 30 s 音频上下文，区分无条件双轨建模与以一轨预测另一轨的条件建模。重建对比既报原生流程以反映端到端行为，又用同族潜在扩散解码器基于冻结码本嵌入预测 ear-VAE 隐变量的匹配解码器对照，以固定容量探查可重建性。语义探针冻结分词器，仅用后量化码本嵌入在 MagnaTagATune Top-50 上报 AP 与 AUC ，盲听 MOS 采用随机盲测并报均值 ± 标准误。

散点横轴为码本归一化可预测性 cnBPT ↓ ，越向左越易预测，纵轴为 Mel L1 距离，越向下重建越好，气泡大小正比码率，灰色虚线为帕累托前沿。该导引点明两轴方向与气泡含义，便于在总体表之前先建立左下为更优的阅读基准。

[![原论文 Figure 1：Predictability–fidelity trade-off across tokenizers.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5bb508b9fb02/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5bb508b9fb02/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：可预测性与声学保真度权衡散点，气泡大小表示码率，左下为更优（原论文 Figure 1）。*

散点中蓝色 DuoTok 圆点位于左下，灰色 MuCodec（LeVo）圆点位于左上，小圈 SemantiCodec 与 X-Codec 居中，右下大圈 DAC 与 EnCodec 重建较好但难预测。该图支撑的判断是 DuoTok 在超低码率段取得更均衡位置，下文用总体表量化该位置。

总体表列出码率、码本规模、标签 AP 与 AUC 、 cnBPT ↓ 、 cnBPS ↓ 与 Mel ↓ ，方向均以箭头标明。该说明交代列含义与比较前提，尤其关注与 MuCodec（LeVo）的同码率段比较，避免跨码率误读。

| Model | Rate | Metadata Size (𝐾cb×𝑆) | Kbps | Tagging MTT-AP ↑ | Tagging AUC ↑ | Predictability cnBPT ↓ | Predictability cnBPS ↓ | Recon. Mel ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DAC [14] | 75 Hz | 8×1024 | 6.00 | 0.20 | 0.79 | 0.76 | 456.0 | 0.73 |
| EnCodec [8] | 75 Hz | 8×1024 | 6.00 | 0.18 | 0.76 | 0.71 | 426.0 | 0.78 |
| WavTokenizer [13] | 40 Hz | 1×4096 | 0.48 | 0.17 | 0.74 | 0.61 | 24.4 | 1.15 |
| SemantiCodec [18] | 50 Hz | 2×8192 | 1.30 | 0.32 | 0.88 | 0.54 | 54.0 | 0.98 |
| X-Codec [25] | 50 Hz | 8×1024 | 4.00 | 0.32 | 0.87 | 0.56 | 224.0 | 0.91 |
| X-Codec (YuE) [26] | 50 Hz | 16×1024 | 8.00 | 0.32 | 0.87 | 0.63 | 504.0 | 0.90 |
| MuCodec (LeVo) [15, 23] | 25 Hz | 2×16384 | 0.70 | 0.26 | 0.84 | 0.50 | 25.0 | 1.37 |
| DuoTok (Ours) | 25 Hz | 2×32768 | 0.75 | 0.35 | 0.87 | 0.48 | 24.0 | 0.95 |

总体表显示 DuoTok 码率为 0.75 kbps ， cnBPT 为 0.48 ， cnBPS 为 24.0 ， Mel 为 0.95 ， MTT-AP 为 0.35 ， AUC 为 0.87 。紧密匹配的 MuCodec（LeVo）码率为 0.70 kbps ， cnBPT 为 0.50 ， cnBPS 为 25.0 ， Mel 为 1.37 ， AP 为 0.26 ， AUC 为 0.84 ， DuoTok 在可预测性、率感知指标、重建与标签 AP 上均占优。但原生 Mel 仍高于 DAC 的 0.73 与 EnCodec 的 0.78 ， AUC 与 X-Codec 的 0.87 持平，说明优势集中在超低码率平衡而非全面超越高码率重建。

#### 匹配解码器下的可重建性

为剥离解码器混杂，匹配解码器对照固定解码器容量，仅比较符号空间本身的可恢复性。人声报 PESQ ↑ 、 STOI ↑ 与 Mel ↓ ，伴奏因语音客观指标不适用仅报 Mel ↓ ，缺失处以横线表示，不视为零。下表为手工整理的客观子表，列数遵循原表，不增补来源外列。

| 类型 | 编解码器 | PESQ ↑ | STOI ↑ | Mel ↓ |
| --- | --- | --- | --- | --- |
| 人声 | MuCodec（LeVo） | 1.28 | 0.35 | 1.39 |
| 人声 | DuoTok | 1.76 | 0.55 | 0.81 |
| 伴奏 | MuCodec（LeVo） | – | – | 1.85 |
| 伴奏 | DuoTok | – | – | 1.14 |

匹配解码器下 DuoTok 人声 PESQ 从 1.28 升至 1.76 ， STOI 从 0.35 升至 0.55 ， Mel 从 1.39 降至 0.81 ，伴奏 Mel 从 1.85 降至 1.14 。盲听 MOS 中人声 DuoTok 为 3.66 ± 0.05 ，高于 MuCodec（LeVo）的 1.51 ± 0.09 ，伴奏 DuoTok 为 3.07 ± 0.12 ，高于 MuCodec（LeVo）的 1.85 ± 0.11 ，但均低于真实录音的 4.61 ± 0.12 与 4.52 ± 0.19 。无条件语言模型平均 cnBPT 为 DuoTok 0.483 ，优于 MuCodec 0.501 与 X-Codec（YuE）0.631 ，人声条件伴奏预测 cnBPT 为 0.464 ，同样最低，表明增益不限于单轨易预测。

### 跨轨破坏敏感性、上下文扩展与关键设计消融

结构解释需区分真结构利用与局部简化，若仅简化局部统计，破坏跨轨对应或延长上下文应影响有限。诊断在条件轨施加时移、随机掩码与非相关错配 3 种扰动，以相对代价 \(\Delta\)cnBPT（%）衡量，等于 100 乘以破损与干净差值再除以干净值。

#### 跨轨破坏敏感性

上子图为时间敏感性，下子图为语义敏感性，3 条曲线分别为 DuoTok 、 MuCodec（LeVo）与 X-Codec（YuE）。该导引点明两子图的横轴分别为时移秒数与掩码比例，纵轴均为相对增长百分比，错配虚线为损害上限。

[![原论文 Figure 3：Cross-track corruption sensitivity. Relative cnBPT increase under temporal shift, masking, and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/26d6c2cf811a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/26d6c2cf811a/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：条件轨时移与掩码破坏下的相对预测代价，上为时间敏感下为语义敏感（原论文 Figure 3）。*

上子图横轴为时移绝对值 0.0 s 至 4.0 s ，纵轴为相对增长百分比，蓝色 DuoTok 曲线在 0.5 s 后迅速爬升并居顶，绿色 MuCodec 居中，灰色 X-Codec 仅轻微抬升。下子图横轴为掩码比例 0% 至 100% ，3 条曲线均单调上升， DuoTok 在高掩码段仍居首，顶部虚线错配天花板损害最大。该形态表明 DuoTok 更依赖跨轨对应，同时该段也作为下图导引，说明长上下文应带来更大收益。

[![原论文 Figure 4：Context scaling under the held-constant dual-track LM protocol.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a0daf21573c6/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a0daf21573c6/figure-4.png)

*论文图 4：不同上下文长度下的双轨语言模型可预测性，越低表示长程利用越好（原论文 Figure 4）。*

上下文扩展横轴为 5 s 至 30 s ，纵轴为 cnBPT ，越低越好。蓝色 DuoTok 曲线最低且随长度持续下降，绿色 MuCodec 曲线居中下降，灰色 X-Codec（YuE）曲线高位近乎平坦，表明增益来自长程结构而非短程易预测。该趋势与跨轨破坏敏感性相互印证，共同支持结构利用解释。

#### 分离器稳健性与设计消融

分隔符替换为 Demucs MDX-Net Extra 后 5 s 从 0.5268 升至 0.5400 ， 30 s 从 0.4736 升至 0.4850 ，仍保持单调下降。 1% 污染下 DuoTok 相对增长 0.93% ， MuCodec 为 4.85% ， 10% 污染下分别为 9.50% 与 11.54% ，低污染段 DuoTok 更不敏感。

设计消融进一步隔离来源，去除特征替换噪声后平均 cnBPT 从 0.4832 升至 0.5374 ，人声从 0.4607 升至 0.5148 ，伴奏从 0.5057 升至 0.5599 ，而双轨 Mel 仅小幅恶化，支持噪声为结构正则而非重建增强。去除编码器冻结后平均 cnBPT 升至 0.6004 ，双轨均大幅恶化，伴奏 Mel 反而改善至 0.210 ，说明硬路由下冻结对稳定离散至关重要。去除音乐源分离后平均 cnBPT 略降至 0.4800 ，但双轨 Mel 均恶化，尤其人声从 0.240 升至 0.249 ，呈现以小预测代价换谱细节的权衡。

### 假设边界、未验证部署条件与复现前提

#### 伪干混与解码器对照的边界

伪干混假设是主要边界，Demucs 伪人声与伴奏干混并非真实多轨录音，分离器伪影与可控泄漏无法根除。BS-RoFormer 蒸馏与 Demucs 输入已解耦为正则与离散输入两种角色，前者仅作连续空间弱结构先验而不回归分离波形，后者提供离散用双轨输入，但仍共享伪干混范式。稳健性检查显示更换分离器仅带来较小的可预测代价上移并保持随上下文延长的单调趋势，可控泄漏使两分词器代价均上升而 DuoTok 在低污染下更不敏感，但均未消除对伪干混的依赖。

匹配解码器对照旨在减少解码器混杂，以同族隐扩散解码器在冻结码本嵌入上预测 ear-VAE 隐变量，考察固定容量下的可重建性，而非声称解码器无关基准，解码器与符号兼容性差异依然存在。同一划分同一指标下，人声 Mel 距离 DuoTok 为 0.81，MuCodec（LeVo）为 1.39，伴奏 Mel 距离 DuoTok 为 1.14，MuCodec（LeVo）为 1.85，方向均为越低越好。标签探针结果理解为控制相关语义可达，而非宽泛音乐理解，避免把语义可达夸大为理解能力。

同一划分同一指标下，1% 可控污染时 DuoTok 为 0.4780，较洁净 0.4736 上升 0.93%，MuCodec（LeVo）为 0.5170，较洁净 0.4931 上升 4.85%，5% 时两者分别为 0.4950 与 0.5340，10% 时为 0.5186 与 0.5500，方向均为越低越好。更换为 Demucs MDX-Net Extra 后 30 秒上下文由 0.4736 升至 0.4850，5 秒下由 0.5268 升至 0.5400，仍随上下文延长单调下降，表明结论不易归因于单一分离器。

#### 未验证范围与复现说明

未验证范围包括真实录音室分轨、长曲结构、实时流式与显存开销，采样率与帧长之外的信号规格、隐藏维度、训练硬件与步数原文未披露。原文称完整数据配比与超参数见补充材料，所给材料未见附录，不做总数推算与口径猜测。原生总体 Mel 距离 DuoTok 为 0.95，高于 DAC 的 0.73，表明超低码率下仍逊于高码率编解码器的端到端重建，人声盲听 MOS 上真实录音为 4.61 ± 0.12，DuoTok 为 3.66 ± 0.05，仍低于真实录音。

工程选型上编码器冻结后仅训练离散与解码，推理需双轨语言模型加双扩散解码器 2 级执行，语言模型负责同步符号预测，扩散解码器负责细节渲染。伴奏盲听 MOS 上真实录音为 4.52 ± 0.19，DuoTok 为 3.07 ± 0.12，MuCodec（LeVo）为 1.85 ± 0.11，主观偏好方向与客观 Mel 距离一致。所给材料未见代码、权重、数据或演示链接，不可视为已公开，复现需自备 Demucs 分离、WhisperX 与 FunASR 转写及 MagnaTagATune 评测流程。

结构探查显示三类跨轨破坏均使可预测代价上升，其中非相关失配伤害最大，DuoTok 在对应破坏下代价上升更大，时移与掩码亦呈单调惩罚，表明增益来自跨轨对应使用而非仅局部简化。上下文延长时两者可预测代价均下降而 DuoTok 下降更陡，支持非局部结构使用更强。人声盲听 MOS 上 MuCodec（LeVo）为 1.51 ± 0.09，低于 DuoTok 的 3.66 ± 0.05，两者均低于真实录音，方向为越高越好，与客观距离方向一致。

综合看分词器应作为多轨建模接口而非单纯压缩模块，DuoTok 在超低码率下平衡可预测、可重建与控制相关语义，外推需更大规模真多轨与听感验证。未来需在真实录音室分轨与更长曲式上确认结论外推性，并以更大规模盲听与控制属性探针补充验证，避免将固定容量下的可重建性探查误读为绝对重建最优。同时需公开代码、权重与评测流程以利复现，否则跨团队比较仍受分离管线与转写噪声影响，难以区分分词器本身增益与数据处理差异。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：分词器输出为 25 Hz 双轨，每轨每秒 25 帧，双轨共每秒 50 个符号，码本为 2×32768 ，码率为 0.75 kbps ，语言模型上下文为 30 s ，音频切片为 5–30 s ，采样率、帧长、梅尔维度与前瞻延迟原文未披露
- **训练与评测数据**：仅用公开语料，第一阶段用语音、通用音频与音乐混合学习语义基础，第二至第四阶段聚焦音乐与人声中心数据，伪人声与伴奏干混来自 Demucs ，音乐源分离正则蒸馏自冻结 BS-RoFormer ，中英文歌词转写来自 WhisperX 与 FunASR ，评测用 MagnaTagATune Top-50 与盲听 MOS ，完整配比称见补充材料
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练步数耗时，评测语言模型统一用 Qwen2-1B 骨干，推理硬件原文未披露
- **核心超参数与配置**：优化器为 AdamW 配预热余弦计划，编码器有 24 层与 12 层配置，解码器为 12 层，离散用线性重参数 SimVQ 硬路由双码本，损失含 Mel 、 Chroma 、识别与音乐源分离及 VQ 项，学习率与批量等数值原文未披露
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐或显存，匹配解码器用同族潜在扩散解码器预测 ear-VAE 隐变量再合成波形，渲染与分词学习解耦
- **开源产物与协议状态**：所给材料未见代码、权重、数据或演示链接，不可视为已公开，复现需自备分离、转写与评测流程
- **附录与补充材料要点**：原文称完整数据配比与超参数见补充材料，所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同码率段 cnBPT 为 0.48 低于 MuCodec 的 0.50，Mel 为 0.95 低于 1.37，cnBPS 为 24.0 低于 25.0 相互印证。

- 核心优势：无条件平均 cnBPT 为 0.483 低于 MuCodec 的 0.501，条件任务 0.464 低于 0.488，人声 PESQ 以 1.76 高于 1.28 且 MOS 方向一致。

- 核心优势：MTT Top-50 探测 AP 为 0.35 高于 MuCodec 的 0.26，去除噪声使平均 cnBPT 从 0.4832 恶化至 0.5374 支撑结构正则作用。

- 主要短板：总体表 AUC 为 0.87 低于 SemantiCodec 的 0.88，Mel 为 0.95 落后 DAC 的 0.73，非全表最优仅超低码率段具优势。

- 主要短板：盲听 MOS 仅报告均值±标准误，听众数片段数与显著性检验缺失，无法判断主观增益方差来源。

- 主要短板：数据混合学习率批量步数硬件与 λ 权重缺失使复现边界不清，伪干声固有偏差未消除且重建随扩散解码器容量变化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
