---
title: "Southern Kurdish Speech Recognition Resources and Benchmarking"
date: 2026-11-28
draft: false
description: "针对南库尔德语缺乏专用识别资源且中库尔德语系统完全失效的问题，本文构建 30 小时朗读训练集与 8 人多域基准并微调两类模型，其中 wav2vec-bert2 以 CER 4.09 与 WER 24.26% 最优，但词错率仍明显偏高且数据为朗读、性别失衡、部署代价未验证。"
tags: ["基准测试", "数据集", "数据集构建", "低资源", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "南库尔德语语音识别的专用语料与基准"
paper_digest_original_title: "Southern Kurdish Speech Recognition Resources and Benchmarking"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.432"
paper_digest_workbench_source_sha256: "2c8d682d01450b37413f3ef1f76a9bddb0ca069e65b1dbfa5a37272d699710bd"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.432/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.432.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对南库尔德语缺乏专用识别资源且中库尔德语系统完全失效的问题，本文构建 30 小时朗读训练集与 8 人多域基准并微调两类模型，其中 wav2vec-bert2 以 CER 4.09 与 WER 24.26% 最优，但词错率仍明显偏高且数据为朗读、性别失衡、部署代价未验证。"
paper_digest_reader_sections: [{"heading":"南库尔德语识别为何不能直接套用中库尔德语系统","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从杂志文本到众包录音：30 小时语料的采集流程一览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Bestun 训练集与 8 人评测基准的构成与人工校验","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两种基线模型的微调设置与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"专用语料带来大幅精度提升而跨方言对照完全失效","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"字错率低而词错率高：三类转写错误的实例剖析","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"朗读语料的边界：性别失衡、自然口语缺位与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["LIUM, Le Mans University"],"name":"Mohammad Mohammadamini"},{"affiliations":["LIUM, Le Mans University"],"name":"Marie Tahon"}]
paper_digest_abstract_sha256: "c775bbdad1753be21cc4bace281a1585ba88a2a6144f6a3a7a2a924d2f807727"
paper_digest_sidecars: {"citation.bib":{"sha256":"4cf9de1685e8b6dfbd096bc5d582eba54f6bdf35d88e6768225c3e22c27e4dc7","url":"/audio-research-portal/client/papers/2026-11-28/conference-4572712187b88b6b751badf7/citation.bib"},"citation.json":{"sha256":"8f1f0909c6d69a967aec50fd91f437b719aa4434f7027c9d2ff0c18702e1c0a6","url":"/audio-research-portal/client/papers/2026-11-28/conference-4572712187b88b6b751badf7/citation.json"},"citation.ris":{"sha256":"92c5ec42f7e97440f1219f40b472c15939220200ad678aebb34734e2e8a2d0dc","url":"/audio-research-portal/client/papers/2026-11-28/conference-4572712187b88b6b751badf7/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0efa3fdeeb16bd802ffdb809813ed9633547b39254916148493f74a7816ad76d","url":"/audio-research-portal/client/papers/2026-11-28/conference-4572712187b88b6b751badf7/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.432"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.432"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.432"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.432/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.432.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9fa12f943bdb7e2f6eae0a55ef9a64bae65e550ed99f510d2458e55f1b287d19"
paper_digest_api_reader_plan_sha256: "46b269c8bfc8b594a2a68f13164a9d694ac3b7436d5f84bbcc72f78d73193ed4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5df043c4e5fcddce686e26b939934278dcd5bb4abf3f68bc7bda74339a912ab9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "03703a7081cfa66044760a91f619154ad3ad422a366401257e25ba997c3b89cf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e665fda8f8fd2826f1868b88d4c514ebd9e302668ba97b2790fae8924acaa293"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d01b81eb5749f79e9ef5f1811dff0a6f8dd0ae94c0eed0a1bc46d1e6d120fa82"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 南库尔德语语音识别的专用语料与基准

> 英文题目：*Southern Kurdish Speech Recognition Resources and Benchmarking*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.432`
> DOI：`10.18653/v1/2026.lrec-1.432`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.432/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.432.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.2/10 | 技术严谨 7.4/10 | 实验充分 7.1/10 | 清晰度 6.6/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Mohammad Mohammadamini：LIUM, Le Mans University
- Marie Tahon：LIUM, Le Mans University

## 📌 核心摘要

**问题与瓶颈：** 南库尔德语是库尔德语宏语言中受威胁的变体，约 600 万人使用，主要分布于伊朗伊拉姆、克尔曼沙赫、哈马丹和库尔德斯坦诸省及伊拉克迪亚拉和瓦西特东部，巴格达费利库尔德人社区亦有分布。任务输入为单通道 24,000 Hz 朗读语音波形，输出为阿拉伯文字书写的南库尔德语文本，需处理音位与字形的非一一映射。现有中库尔德语系统难以直接沿用，根因在于音系、形态与词汇差异显著，例如字母 ح 和 ع 在借词中实际发为 /h/ 和 /ʔ/，部分方言存在 /ɣ/ 与 /q/ 以及暗音 /ɫ/ 与 /l/ 的交替，加之该变体未进入正规教育、读写经验少与媒体覆盖低，此前仅有 Hameed 等人小规模公开朗读数据，构成严重的低资源瓶颈。

**核心思路与方法架构：** 与最接近的此前小规模工作相比，本文增量在于以方言内生的大规模文本征集加专业校订加多方言无重叠评测重建数据流程，建模沿用现有 Whisper-turbo 与 wav2vec-bert2 微调而未改架构。沿单条样本看，单通道波形经人工校验后与校订转写配对，文本经 4 名母语编辑剔除中库尔德语与波斯语混入并统一为库尔德文书写，音频经 Telegram 机器人与网页工具两路众包采集并以可懂度、完整性、噪声主导与误读四类规则由 2 名母语者逐条过滤。训练集共 18,636 条录音含 15,273 条不同句子，覆盖 208 名说话人，总时长为 30 hours。评测分支将中库尔德语 Asosoft 测试集 100 句译写为南库尔德语并由不同方言区说话人录制且与训练说话人无重叠，识别分支分别微调编码器解码器结构的 Whisper-turbo 与在 143 种语言 450 万小时语音上预训练的 wav2vec-bert2 加字级连接时序分类目标，训练均取 500 条作验证、余量作训练并以 1e-5 起始学习率跑 10 轮，整体未涉及流式或实时约束。

**关键实验与核心代价：** 在 773 句共 86.74 分钟的南库尔德语评测基准上，字错率（CER，越低越好 ↓）与词错率（WER，越低越好 ↓）的对比显示 wav2vec-bert2-SDH 为 4.09% 与 24.26%，低于 Whisper-turbo-SDH 的 6.75% 与 34.43%，亦低于此前 Hameed 等人模型的 22.46% 与 82.20%，而在同一基准上测得的中库尔德语微调 Whisper-turbo-CKB 为 23.11% 与 84.23%，该 CKB 模型在其原生中库尔德语版本上则为 2.65% 与 13.40%，形成跨方言失效对照。分说话人 CER 从 3.02 到 6.49 相差 2 倍以上，论文称未观察到噪声或混响与该差异的明确关联。主导代价在于数据不均衡与覆盖局限，1 名说话人贡献 4,000 条，评测集仅含 2 名女性说话人，且训练与推理的硬件、显存与耗时成本均未披露。误差三分法指向书写形式不统一、发音与字符错配及方言多样性，其中标准化变体使小字符误差扩散为整词错误，从而推高 WER 相对 CER 的差距。

**适用边界与深读导览：** 结论仅在人工校验的朗读语音、覆盖的 Kermānshāhi、Kalhori、Malekshāhi、Garrusi 与 Kolyā’i 方言及整句条件下成立，未覆盖自发对话、Laki 争议变体、18 岁至 49 岁以外年龄与重噪声混响部署场景，且 CC BY-NC-ND 4.0 许可限制演绎再分发。正文提取中资源仅具名 Southern Kurdish ASR Corpus，未给出可核对链接。深究文本征集与校验规则可看下文方法概述和架构，跨方言对照与误差三分法的完整数值可看下文实验结果，超参训练配置缺口可看下文细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 南库尔德语识别为何不能直接套用中库尔德语系统

库尔德语是覆盖超过 35,000,000 位母语者的方言连续体，南库尔德语 (ISO 639 sdh) 约有 6,000,000 位使用者且人数持续下降，主要分布在伊朗伊拉姆、克尔曼沙阿、哈马丹与库尔德斯坦四省以及伊拉克迪亚拉与瓦西特东部，巴格达还有大量费利库尔德人。由于长期缺席媒体与正规教育，该变体处于严重低资源状态，许多母语者缺乏读写经验，书面材料稀缺，语料建设与说话人招募均十分困难。

语音识别的输入是连续朗读波形，输出是按南库尔德语正字法书写的词序列。该正字法接近音位，一字基本对应一音，但存在多处例外，例如阿拉伯借词中的 ح 与 ع 在本地多读作 h 与喉塞音，و 兼表元音与半元音，ۊ 表中库尔德语没有的圆唇元音，且短元音没有专用字母。南库尔德语与中库尔德语在音系、形态与句法上差异显著，直接套用中库尔德语系统会出现系统性失效。

已有资源高度偏向中库尔德语与北库尔德语，Common Voice 22.1 版中分别有 136 小时中库尔德语、71 小时北库尔德语与 2 小时扎扎其语验证语音，Seamless 等大项目也只覆盖中库尔德语。针对南库尔德语仅有 7 小时朗读语料的尝试，以 Whisper v2 小模型微调验证。若用自然口语直接采集，方言多样性与说话人稀缺会使标注失控，论文因此选择可由母语语言学家把关的朗读采集路线。

要理解资源缺口的地理背景，可先看原图中的语言分布。该图用不同色块区分优势语言区，标出主要城市与比例尺，阅读时请沿图例辨认紫色主体与周边语言的边界位置，并注意南北两块紫色区是否连通以及 Laki 与 Lori 的相对方位，这有助于理解后文为何排除 Laki，同时对照城市名确认采样方言的地理来源。

[![原论文 Figure 1：Regions of predominant Southern Kurdish speakers (Belelli, 2019)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1fc7bf097683/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1fc7bf097683/figure-1.png)

*论文图 1：南库尔德语优势分布区与周边 Laki、Lori 分布对照，紫色为主体区（原论文 Figure 1）。*

图中浅黄底图上紫色块为南库尔德语优势区，南北各有一大块，南部主体覆盖 KERMANSHAH、ILAM 与周边 Mandali、Khanaqin 等地，北部在 Bijar 附近另有一块飞地。橄榄黄为 Laki，绿色为 Lori，两者挤在 Harsin 以东与南部。左下图例明确三色含义并给出 0 Km 至 100 Km 比例尺，论文据此把分类存疑的 Laki 排除在本次语料之外，以保证目标方言的一致性。

### 从杂志文本到众包录音：30 小时语料的采集流程一览

与此前 7 小时南库尔德语尝试相比，本工作保留朗读验证思路，替换了小规模临时文本来源，新增由 5 位作家与 15 期社科杂志构成的约 400,000 词原始池，经 4 位专业编辑修订后抽取 3 词至 15 词的 16,000 句候选，并同步构建跨方言翻译的多域评测基准，目标是支撑当代大模型的可靠微调。

所有训练录音均为单声道 24,000 Hz WAV 格式，通过 Telegram 机器人与自研网页工具众包采集，约 5 小时来自前者，其余来自后者。评测录音同样为朗读句，由 8 位不同方言区母语者录制 100 句译文，训练与评测说话人不重叠，从设计上避免内容与音色泄漏。

以 1 秒样本贯穿流程为例，输入为 24,000 个采样点的单声道波形，先按众包工具的原始采样率直接存档，再送入两条基线分支之一。Whisper-turbo 分支走编码器加解码器结构并扩展词表以容纳库尔德语字符，wav2vec-bert2 分支先由自监督编码器提取上下文表示再经字符级 CTC 对齐输出，两者帧率压缩比与隐层维度原文未披露，无法还原逐帧张量形状。

训练均留出 500 条做验证，其余用于 10 轮微调，初始学习率均为 1e-5，损失分别为序列交叉熵与 CTC，优化器与批大小等原文未披露。推理均为整句离线解码，原文未说明分块流式、前瞻窗口、缓存策略与采样步数，也未报告延迟、RTF 与显存占用，因此部署代价无法从本文直接推断。

### Bestun 训练集与 8 人评测基准的构成与人工校验

#### 训练语料的规模与偏态

Bestun 语料是本文核心训练资源，论文以表格汇总其总体规模，下表列出句子条数、说话人数、去重后句子与词表规模以及总时长与总词数，阅读时可先把握量级再看偏态，下文将结合最大贡献者的录音解释不均衡的来源，该表是理解后续微调数据量的关键依据，若不先建立量级概念，后续讨论将难以定位。

| Item | Value |
| --- | --- |
| Sentences | 18,636 |
| Speakers | 208 |
| Age range | (18,49) |
| Unique sentences | 15,273 |
| Unique tokens | 23,976 |
| Duration | 30 hours |
| Total tokens | 1,554,994 |

表中 18,636 条录音对应 15,273 条去重句子与 23,976 个去重词，总词数达 1,554,994 个，总时长为 30 小时，来自 208 位 18 岁至 49 岁志愿者。其中一位说话人贡献 4,000 条，占比超过 20%，论文坦言这是小语种招募困难下的无奈之举，这种偏态可能使模型偏向该说话人的音色与方言细节，在低资源众包中常见但评测时需警惕多数者偏差。

#### 评测基准的说话人与方言覆盖

评测基准由中库尔德语 Asosoft 测试集的 100 句多域句子经专业母语写作者转写为南库尔德语，再由 8 位分属 Kermānshāhi、Kalhori、Malekshāhi、Garrusi 与 Kolyā’i 的说话人逐句朗读，下表给出每位说话人的性别、方言与验证后保留句数，可据此判断方言覆盖与性别结构，该设计保证内容固定以分离说话人因素。

| Speaker | G | Vernacular Sent. |
| --- | --- | --- |
| spk-A | F | Kermānshāhi 98 |
| spk-B | M | Kermānshāhi 99 |
| spk-C | F | Kalhori 99 |
| spk-D | M | Kalhori 99 |
| spk-E | M | Kalhori 88 |
| spk-F | M | Malekshāhi 100 |
| spk-G | M | Garrusi 95 |
| spk-H | M | Kolyā’i 95 |
| Total |  | 773 sentences (86.74 min) |

全集经 2 位母语者按可懂度、首尾缺失、噪声主导与误读 4 条规则人工剔除后，剩余 773 句共 86.74 min，其中 spk-E 由 94 句录音仅保留 88 句，其余多在 95 句至 100 句之间。8 人中仅 spk-A 与 spk-C 为女性，性别失衡明显，且评测说话人与训练说话人严格不重叠，同一文本由多人朗读的设计使语言内容基本固定，便于分离说话人因素。

### 两种基线模型的微调设置与冻结边界

第一套评估系统采用 Whisper-turbo 编码器加解码器变换器结构。该结构以弱监督方式训练，支持 80 余种语言的语音识别，并支持由其他语言到英语的语音翻译，原始公开模型并不包含库尔德语各变体。为适配南库尔德语，本文扩展其分词器以纳入库尔德语字符，使转写输出可以直接对应本地正字法。微调使用 Bestun 语料中除验证集之外的全部朗读数据，共训练 10 轮，学习率起点为 1e-5，并固定留出 500 个样本做验证，用于观察收敛而不参与训练，剩余数据全部用于参数更新。

第二套评估系统采用 wav2vec-bert2 自监督语音表示模型，并以联结时序分类 (CTC) 损失优化转写。该表示学习结合对比学习与掩码语言建模分工，对比损失负责离散化语音信号，掩码损失负责学习上下文相关表示，字符级预测单元在资源有限时更易对齐发音与正字法。预训练规模为 143 种语言的 4,500,000 小时语音，但预训练数据明细未报告，是否包含库尔德语或近亲语言并不清楚。微调同样训练 10 轮，学习率起点为 1e-5，同样留出 500 个样本做验证，其余数据全部用于训练，使两套系统的训练轮数与验证划分保持一致。

两套系统共用同一训练来源与评测口径，均在 30 小时人工校验朗读数据上微调，并在南库尔德语多域评测基准上比较字符错误率 (CER) 与词错误率 (WER)。论文将两者差异归纳为两点，编码器见过的数据量与语言覆盖更大，以及字符级预测单元在有限资源下更易建模正字法细节。这种安排使编码器加解码器路线与自监督表示加联结时序分类路线在相同数据划分与相同评测条件下形成对照，便于观察不同建模分工对南库尔德语转写的影响，也为后续分析标准化与口音差异所致误差提供一致起点。

评测端采用多域南库尔德语基准，该基准由中央库尔德语测试集转写为南库尔德语方言，共 100 个不同领域句子，由 8 名来自不同次方言区的母语者朗读，参与基准录制者未参与训练数据录制。经人工校验后保留 773 条录音，时长为 86 分钟，覆盖克尔曼沙希与卡尔霍里等次方言。这种说话人不重叠与多口音覆盖的安排，使上述两套微调模型的比较能够反映对方言差异的适应能力，而非对特定说话人的记忆，从而支撑论文关于专用资源必要性的判断。

### 专用语料带来大幅精度提升而跨方言对照完全失效

#### 总体精度与跨方言对照

评测在 773 句 86.74 min 的南库尔德语基准上进行，指标为字符错率 CER 与词错率 WER，数值越低越好。4 个被测系统共享同一评测集，其中两个在 30 小时 Bestun 上微调，一个沿用既往 7 小时工作的发布模型，一个是在中库尔德语上微调的 Whisper-turbo。原文未说明流式与离线之分，按整句解码理解，也未报告方差、置信区间与人工听测，主观可懂度未经验证。

下表汇总 4 个系统在同一基准上的总体精度，首行为既往南库尔德语工作的发布模型，中间两行为本文在南库尔德语 (SDH) 上微调的 Whisper-turbo 与 wav2vec-bert2，末行为在中库尔德语 (CKB) 上微调的对照，阅读时先看 WER 与 CER 两列的下降幅度再看跨方言对照的失效程度。

| ASR model | WER (%) | CER (%) |
| --- | --- | --- |
| baseline | 82.20 | 22.46 |
| whisper-turbo-SDH | 34.43 | 6.75 |
| wav2vec-bert2-SDH | 24.26 | 4.09 |
| whisper-turbo-CKB | 84.23 | 23.11 |

wav2vec-bert2-SDH 以 CER 4.09 与 WER 24.26% 为全表最优，较 Whisper-turbo-SDH 的 CER 6.75 与 WER 34.43% 明显更低，论文推测与其编码器见过更多语言以及字符级 CTC 在低资源下更稳健有关。既往基线仅得 CER 22.46 与 WER 82.20%，中库尔德语对照更得 CER 23.11 与 WER 84.23%，甚至在 WER 上略差于既往基线，反证中库尔德语系统无法直接搬运，代价是仍需专用朗读数据的采集与校验投入。

#### 分说话人鲁棒性

要判断提升是否对所有说话人都成立，可看分说话人字符错率柱图。横轴为 A 至 H 共 8 位说话人，纵轴为字符错率 (%)，橙色为 Whisper-turbo，蓝色为 wav2vec-bert2，阅读时逐组对比同组两柱高低，并注意 B 与 C 两组是否显著高于其他组，该图与总体表互补，揭示平均值掩盖的个体差异。

[![原论文 Figure 2：CER per speaker](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1fc7bf097683/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1fc7bf097683/figure-2.png)

*论文图 2：8 位说话人各自的字符错率对比，橙色为 Whisper-turbo，蓝色为 wav2vec-bert2（原论文 Figure 2）。*

图中 8 组中蓝色柱全部低于同组橙色柱，证实 wav2vec-bert2 对每一位说话人均更优。B 与 C 两组两色柱均明显高于其余各组，其中橙色在 C 组超过 10%，蓝色在 B 组约 6.5%，而 A、F、G 等组蓝色仅约 3%。原文称最优与最差说话人在同一文本下 CER 分别为 3.02 与 6.49，相差 2 倍以上，且与噪声或混响无肉眼可见关联，推测源于说话人自身特性，但未做声学定量验证，这是平均指标之外的鲁棒性代价。

### 字错率低而词错率高：三类转写错误的实例剖析

所有实验中 CER 仅个位数而 WER 明显偏高，这种剪刀差源于书写非标准化。南库尔德语同一词汇常有多种合法写法，一个字符差异即判整词错误，小误差分散到大量词上便推高 WER。论文据此把错误分为书写规范、语音与字符错配、方言变体 3 类，分别对应蓝色、绿色与棕色标记，下文实例均来自 wav2vec-bert2 的输出。

下表为精简摘选，仅保留第 1、4、6 例以对照 3 类错误，原文完整 Table 4（本精简表未列出）共含 6 例的其余行未在此展示。每例给出系统假设、人工参考及该句的 CER 与 WER，阅读时先对比假设与参考的拼写差异，再看 CER 个位数与 WER 2 位数的反差，有助于理解小字符误差如何放大全词错误。

| No | Hypothesis | Reference | CER (%) | WER (%) |
| --- | --- | --- | --- | --- |
| 1 | ڕەوش چەوگرتن بێز و زانستی کەش درسکردن بونەی وە | ڕەوش گرتن چەو بێز و زانستی کەش کردن درس بونەی وە | 3.19 | 26.32 |
|  | بگریەی دۊر کردن وەشلخی ک هەوەجەس هەریم ئابووری | بگریەێ دۊر کردن وەشلخی ک هەوەجەس هەریم ئابووری |  |  |
| 4 | ئەگەر تەنانەت کوردستان و کورد بژی کەم هاوار گیانیانا ڕهو لە | تەنانەت کوردستان و کورد بژی کەم هاوار گیانیانا و ڕح لە | 4.35 | 23.53 |
|  | بوسێدەو دڵم گەل دژمنیل وەگولەی | بوسێدەو دڵم گەل دژمنەیل وەگولەی ئەگەر |  |  |
| 6 | دێرێ دریژە وەداعش دژ ئەفقان هێزەیل ئەمەڵیات | دێرێ دریژە وەداعش دژ ئەفغان هێزەیل عەمەڵیات | 4.65 | 28.57 |

第 1 例中三词各差一字但两种写法在语料中均合法，属书写规范问题。第 4 例把应作 ح 的音写成与其实际读音相同的 ه，把 ع 误作喉塞音符号，属语音与字符错配。第 6 例把 ع 开头词误作元音开头，涉及方言中 q 与浊擦音、l 与暗 l 的互换，属方言变体。3 例的 CER 仅 3.19%、4.35% 与 4.65%，而 WER 分别达 26.32%、23.53% 与 28.57%，直观呈现一字之差如何放大全词错误。

本文未做模型层面的消融，例如去掉分词器扩展、减少训练时长或分方言训练的效果均未报告，也未对比不同解码策略与语言模型后处理的作用。因此 3 类错误的占比与可修复性仍属定性观察，尚不能归因到某一模块，未来需补充分量消融与跨验证人一致性检验才能指导选型。

### 朗读语料的边界：性别失衡、自然口语缺位与复现前提

资源的首要边界是朗读而非自然口语，缺少自发对话、重叠与远场等真实条件，结论不能外推到会议或电话场景。其次评测仅 8 人且仅 2 位女性，训练端 4,000 条集中于一人，年龄也限于 18 岁至 49 岁，方言虽覆盖 5 种主要变体但每种仅 1 至 3 人，代表性有限。

声学稳健性方面，论文已排查噪声与混响但未给出定量信噪比或混响时间，也未报告方差与置信区间，B、C 两组偏高的根因仍属推测。部署条件同样未验证，无流式解码、无延迟与 RTF、无显存与参数量，离线整句精度不能等同于实时可用性，跨设备麦克风差异亦未测试。

复现需以 30 小时 24,000 Hz 单声道 WAV、773 句 86.74 min 基准、500 条验证划分、10 轮与 1e-5 学习率为起点，实验依托 LIUM 计算资源但具体硬件型号与数量、优化器与批大小原文未披露。原文写明拟以 CC BY-NC-ND 4.0 许可发布数据与模型，但本次收到的证据中没有可验证的可用链接，当前是否可达无法确认，说明文档与脚本覆盖情况亦未说明，直接运行仍需自行补齐环境。

工程上若目标确为南库尔德语，应优先采用本文专用数据微调字符级 CTC 路线，其在本文基准上优于 Whisper-turbo，且对全部评测说话人一致更优。但词错率仍明显偏高，落地前须配套书写规范化词典与方言变体映射，并补采女性与自然口语，绝不能用中库尔德语模型直接替代，后者在本文基准上已接近完全失效。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练与评测均为单声道 24,000 Hz WAV 朗读语音，帧长、帧移、码率、前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练为 Bestun 语料 30 小时 18,636 条 15,273 句去重 208 位说话人，验证留出 500 条，评测为 100 句转写基准经校验剩 773 句 86.74 min 共 8 位说话人，语种为南库尔德语，训练与评测说话人不重叠
- **算力与训练耗时**：原文仅写明使用 LIUM 计算资源完成实验，未披露 GPU / TPU 型号与数量、训练步数与耗时
- **核心超参数与配置**：两模型均训练 10 轮初始学习率 1e-5，Whisper-turbo 扩展分词器，wav2vec-bert2 以字符级 CTC 微调，优化器、批大小、层数维度与损失权重原文未披露
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存占用与参数量，解码策略与流式离线方式未说明
- **开源产物与协议状态**：原文写明数据与模型拟以 CC BY-NC-ND 4.0 许可发布，但本次收到的证据中没有可验证的可用链接，代码权重数据的当前可达状态与说明文档覆盖均无法确认
- **附录与补充材料要点**：原文无独立附录，许可为 CC BY-NC-ND 4.0，正文已说明缺少自然口语与性别失衡等局限，未提供补充消融与失效案例清单

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 6.2/10 | 技术严谨 7.4/10 | 实验充分 7.1/10 | 清晰度 6.6/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.432`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.432/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.432.pdf)
- DOI：`10.18653/v1/2026.lrec-1.432`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以400000词文本池经4名母语编辑校订与2名母语者四规则逐条过滤，构建18636条30小时训练语料，流程可核对且严格。

- 核心优势：在773句86.74分钟说话人无重叠多方言基准上wav2vec-bert2取得4.09% CER与24.26% WER，并以中库尔德语模型退化至84.23% WER形成跨方言对照。

- 主要短板：声称以CC BY-NC-ND 4.0公开语料与模型但仅具名而无可核对链接，且未发现可验证官方HTTPS资源URL。

- 主要短板：未报告统计显著性检验且表4仅6组示例无自动统计分布，评测仅2名女性说话人且缺声学稳健性量化。

- 主要短板：两分支仅披露1e-5学习率跑10轮与500条验证，缺优化器批量调度硬件与解码配置影响复现。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
