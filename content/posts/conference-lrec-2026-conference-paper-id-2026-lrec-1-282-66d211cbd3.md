---
title: "SloPal: A 60-Million-Word Slovak Parliamentary Corpus with Aligned Speech and Fine-Tuned ASR Models"
date: 2026-11-28
draft: false
description: "针对斯洛伐克语公开训练不足 100 小时的问题，SloPal 以锚点对齐流程构建 330,000 段文本与 2,806 小时 30 秒语音并微调 Whisper，使 small 模型字错率相对下降约 70% 并逼近大模型，代价是议会域偏、幻觉增多与多语言能力弱化。"
tags: ["数据集", "数据集构建", "SFT", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "议会长录音如何变为斯洛伐克语识别的 2,806 小时训练数据"
paper_digest_original_title: "SloPal: A 60-Million-Word Slovak Parliamentary Corpus with Aligned Speech and Fine-Tuned ASR Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.282"
paper_digest_workbench_source_sha256: "9ae7d731eda971179cb50892932e3888075f06d91ebfbfdf8b8e42fc9b0e11c9"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.282/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.282.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对斯洛伐克语公开训练不足 100 小时的问题，SloPal 以锚点对齐流程构建 330,000 段文本与 2,806 小时 30 秒语音并微调 Whisper，使 small 模型字错率相对下降约 70% 并逼近大模型，代价是议会域偏、幻觉增多与多语言能力弱化。"
paper_digest_reader_sections: [{"heading":"百小时瓶颈：斯洛伐克语识别为何落后于高资源语言","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双源采集与双资源设计：从议会页面到完整文本与对齐语音","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"启发式切分与锚点对齐：把数小时长录音变为 30 秒训练对","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"微调配置与大模型适配：三轮以内早停与多卡分片","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"字错率下降与小模型逼近大模型：议会数据带来的收益与边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"议会口音之外的风险：幻觉、遗忘与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["VÚB Banka, Bratislava, Slovakia","NaiveNeuron"],"name":"Erik Božík"},{"affiliations":["Faculty of Mathematics, Physics and Informatics, Comenius University in Bratislava","Cisco Systems, Inc.","NaiveNeuron"],"name":"Marek Suppa"}]
paper_digest_abstract_sha256: "fce23e6802006b3f38f92e0b0899dc491c22256cb369cfce990c0fdd9971d3ad"
paper_digest_sidecars: {"citation.bib":{"sha256":"b320f95ae4e6ffb210bfc43fd6b5952a90d20c545ba006232b691448e87cdb25","url":"/audio-research-portal/client/papers/2026-11-28/conference-66d211cbd3fa9b4a2114a3a8/citation.bib"},"citation.json":{"sha256":"ff8127fdf1ff9d44f591f05b8a055ebeb038a9b7668ffb5758e035bb0b842b71","url":"/audio-research-portal/client/papers/2026-11-28/conference-66d211cbd3fa9b4a2114a3a8/citation.json"},"citation.ris":{"sha256":"d2086686371399efe993e1f4b8894bf6334e2bf168f265b2c52259af5a21e8a2","url":"/audio-research-portal/client/papers/2026-11-28/conference-66d211cbd3fa9b4a2114a3a8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"78eacda18fd5a845c68e3586f871015d09b67b28ff5891c73334ca696d189469","url":"/audio-research-portal/client/papers/2026-11-28/conference-66d211cbd3fa9b4a2114a3a8/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.282"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.282"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.282"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.282/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.282.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "db1493197622543dd4547b04cd99c6136b55d77afab4f6209a04c7909533bab2"
paper_digest_api_reader_plan_sha256: "090ee55b8b77a0e52c144a5177ff68bdeefd4d8ed65972d0d00387e962bd7d55"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3e4c8e97c78df86e8ee44041a8a8192392ce78760f6e4442aaa6aabfc0e740d5"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5e51532a8597d3ac12b81a68c17eaac6feeb57cdfafe6c17b0ac44047fb8861d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1cb0e03a07bcd7a99535965d00c9ea4e3e07c2c04fa937d597cbb74996d7ed04"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1c87997eb60f83a30b149d40f5a83dc559f81acb327eaaaedddddf37e0657e99"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 议会长录音如何变为斯洛伐克语识别的 2,806 小时训练数据

> 英文题目：*SloPal: A 60-Million-Word Slovak Parliamentary Corpus with Aligned Speech and Fine-Tuned ASR Models*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.282`
> DOI：`10.18653/v1/2026.lrec-1.282`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.282/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.282.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.3/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Erik Božík：VÚB Banka, Bratislava, Slovakia；NaiveNeuron
- Marek Suppa：Faculty of Mathematics, Physics and Informatics, Comenius University in Bratislava；Cisco Systems, Inc.；NaiveNeuron

## 📌 核心摘要

**问题与瓶颈：** 斯洛伐克语公开训练数据不足 100 小时，Whisper 在 FLEURS 上低资源语言词错率 WER（Word Error Rate，越低越好 ↓）长期高于 10%，而英语等高资源语言可低至 3% 至 5%，差距主要来自数据稀缺而非模型容量。议会录音平均时长 3.6 小时、最长达 25 小时，与 Whisper 架构要求的 30 秒以内输入严重错位，且官方转写包含未实际播出的下午场内容，直接套用强制对齐会因长输入失效与文本冗余而失败。MediaPortál 自带说话人分段点击导航不准确，无法直接作为训练切分使用。

**核心思路与方法架构：** 与直接复用议会原始分段或训练专用强制对齐模型不同，本文保留完整文本库 SloPal 并另行派生可训练语音子集 SloPalSpeech，改动集中在与语言无关的锚点对齐与 30 秒重切分，保留 Whisper 原架构并做全参数微调。单条长会话的处理沿文本与音频双路并行，先将 DOCX 经 Apache Tika 转为 XHTML 并依据加粗、1 至 3 个姓名、15 词以内等启发规则切出说话人段，同步将 HLS 流经 FFmpeg 抽为 MP3 音频，再用 WhisperX 生成带词时间戳的参考转写，在 Levenshtein 距离为 1、50 词前向窗口、左右各 4 词上下文打分、短词跳过与最低 3 分约束下建立严格递增锚点，从起始锚点向后扫描至时间差超过 28 秒并留 2 秒缓冲构成候选段并截取对应音频。文本规模标题写 60M 词、正文写 66M 词与 220M 词元并含 330,000 个说话人分段，原文如此报告，存在字面算术出入，原文未解释，对齐后保留 2,806 小时与 402,966 个 30 秒以内片段，模型覆盖 244M 至 1.5B 参数且全部参数更新，未提及流式或实时约束。

**关键实验与核心代价：** 在 Common Voice 21 与 FLEURS 完整测试集上以 WER 为指标，微调后 Whisper-small 从 58.4% 变为 25.7%，在 Common Voice 21 上低于微调前，同时从 36.1% 变为 10.6%，在 FLEURS 上低于微调前，降幅按原文报道为 65% 至 70% 并接近 1.5B 参数基线 large-v3 的 20.8% 与 9.2%。微调后 large-v3 在两集上分别为 11.6% 与 5.5%，分别低于基线的 20.8% 与 9.2%，与 NVIDIA Canary-1B-v2 的 14.46% 与 6.82% 相比更低，而与 Parakeet-TDT-0.6B-v3 的 8.83% 与 10.07% 相比在 Common Voice 21 上更高、在 FLEURS 上更低，呈现一胜一负。Turbo 微调后在两集上分别为 13.2% 与 6.4%，高于微调后 large-v3 的 11.6% 与 5.5%，论文表述为与 large-v3 精度差距在 1 个百分点以内且少 730M 参数，论文推荐其为部署折中。本文未做人工主观 MOS 听测，仅用 WER 与人工抽查，主导收益来自议会数据本身，代价是按 40% WER 阈值过滤掉 171.73 小时与 24,310 个片段，并为 large-v3 引入 0.01 权重衰减以抑制过拟合。

**适用边界与深读导览：** 结论成立于议会正式体裁与上午场录音条件，音频覆盖率仅 68.5% 且转写含下午场冗余，域外词汇与自发口语不在验证范围，论文以 ostrov Nihau 被误为 ostrov Mihál 与高频 Pán poslanec 幻觉为例说明议会偏置，全参数微调同时带来多语言能力遗忘。资源已在 Hugging Face 合集 NaiveNeuron/slopal 下发布，可对照文本、音频与 4 个微调模型理解数据形态，不虚构听感。欲深究锚点打分与分段阈值可查下方方法概述和架构，模型对比与负结果可查实验结果，复现配置与缺失项可查细节详述。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/collections/NaiveNeuron/slopal> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/collections/NaiveNeuron/slopal> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 百小时瓶颈：斯洛伐克语识别为何落后于高资源语言

斯洛伐克语自动语音识别长期处于低资源状态，公开可训语音不足 100 小时。Whisper 这类多语言模型依赖大规模多样数据，字错率 WER 以误识词占比衡量性能。在英语上顶尖模型已降至个位数区间，而在斯洛伐克语、克罗地亚语与立陶宛语上仍高于 10%，甚至高达数十个百分点。论文要回答的是如何用公开议会记录补足这一数量级差距。

#### 英语榜单的平台期

为说明英语评测已进入平台期，原文引用 Hugging Face 开放识别榜单片段，列出 11 个多语言模型在英语测试集上的平均字错率，数值集中在 5% 至 7% 区间，为后文低资源落差提供参照系。

| Model | Avg WER |
| --- | --- |
| nvidia/canary-qwen-2.5b | 5.63 |
| ibm-granite/granite-speech-3.3-8b | 5.85 |
| nvidia/parakeet-tdt-0.6b-v2 | 6.05 |
| microsoft/Phi-4-multimodal-instruct | 6.14 |
| nvidia/canary-1b-flash | 6.35 |
| kyutai/stt-2.6b-en | 6.40 |
| nvidia/canary-1b | 6.50 |
| nyrahealth/CrisperWhisper | 6.67 |
| ibm-granite/granite-speech-3.3-2b | 6.86 |
| elevenlabs/scribe_v1 | 6.88 |
| speechmatics/enhanced | 6.91 |

该表显示 nvidia/canary-qwen-2.5b 以 5.63% 最低，speechmatics/enhanced 以 6.91% 最高，极差不足 1.3 个百分点。平台期意味着高资源英语上容量差异已被数据抹平，反衬斯洛伐克语等语言缺席榜单且性能未被充分考察，部分领先模型甚至不支持该语言或未开放使用。

#### 低资源落差的数据解释

为量化规模驱动的落差，原文给出 Whisper 在 FLEURS 上低资源与高资源语言的字错率对照，并同时列出各语言预训练时长，低资源仅数十小时，高资源达数千至数十万小时，对比口径清晰。

| Model | Slovak | Low-resource Croatian | Low-resource Lithuanian | High-resource English | High-resource Russian | High-resource German |
| --- | --- | --- | --- | --- | --- | --- |
| Whisper tiny | 77.2 | 79.0 | 98.5 | 12.4 | 31.1 | 27.8 |
| Whisper small | 33.3 | 33.4 | 65.6 | 6.1 | 11.4 | 10.2 |
| Whisper medium | 17.3 | 19.3 | 41.1 | 4.4 | 7.2 | 6.5 |
| Whisper large-v2 | 11.7 | 13.4 | 28.1 | 4.2 | 5.6 | 4.5 |
| Hours | 90 | 91 | 67 | 438k | 9.8k | 13.3k |

对照显示 tiny 在斯洛伐克语为 77.2%，large-v2 降至 11.7%，而英语 large-v2 仅 4.2%，立陶宛语即使 large-v2 仍为 28.1%。差距主要来自数据量而非容量。议会录音具有长时、发音清晰与量大的正式语体特点，冰岛、挪威、瑞典与捷克已有先例，SloPal 由此定位为首个系统覆盖斯洛伐克国民议会全量记录的资源。

### 双源采集与双资源设计：从议会页面到完整文本与对齐语音

论文采用双资源设计来应对对齐必然丢数据的问题。SloPal 文本含 330,000 个说话人分段，66,000,000 词与 220,000,000 词元，跨 2001 至 2024 年。SloPalSpeech 为成功对齐子集，共 2,806 小时，上限 30 秒，适配 Whisper 结构。另发布 4 个微调模型，参数从 244M 至 1.5B，覆盖 small 到 large-v3。

采集以 MediaPortál 为主，因旧门户覆盖不稳。全文取自捷克与斯洛伐克联合数字议会图书馆的 DOCX 官方行政版本，而非拼接页面碎片。作者经 HLS 流以 FFmpeg 仅取音频为 MP3，共 4,096 小时，成功收集 2,199 个转录文件，以会期号加日期匹配 1,136 个录音共 4,098 小时，部分文件因重定向失效而丢弃。

要理解为何不能直接沿用页面自带切分，需先看 MediaPortál 的实际版式与发言列表形态。下图展示一次会议的视频区、发言人信息与下方发言条目，可对照点击跳转与文本摘要的对应关系。

[![原论文 Figure 1：Sample page from MediaPortál](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-1.png)

*论文图 1：议会门户页面示例：视频播放区与按时间排列的发言条目（原论文 Figure 1）。*

像素顶部为 MediaPORTÁL 标识与导航，中部视频显示 27:00 / 2:51:51，右侧标出 Veronika Remišová 及其身份，下方发言区按 13:26 与 13:27 排列并附摘要。这些边界经观察并不准确，因此作者放弃直接使用，转而取全文再重对齐，这解释了后文锚点流程的必要性。音频仅覆盖上午场而转录覆盖全天，也是必须处理的不一致。

#### 与同期多语言资源的分工

同期 EuroSpeech 含 22 种语言共 50,500 小时，斯洛伐克子集为 2,554 小时，两阶段动态对齐覆盖约 89%。SloPal 文本以 330,000 分段对照其公开斯洛伐克子集 11,700 分段，另含姓名、角色与会期元数据，30 秒分段适配 Whisper，并提供专用微调模型。两者同源于 MediaPortál，前者偏重多语言评测，后者偏重斯洛伐克语言与话语研究。

### 启发式切分与锚点对齐：把数小时长录音变为 30 秒训练对

解析先将 DOCX 经 Apache Tika 转为 XHTML，保留加粗标记。说话人宣告恒为加粗短行，格式为姓加名加当时角色。启发式 3 条件为文本加粗、含 1 至 3 个姓名且不超过 15 个词。对照国民议会全部议员名单进行匹配，并手工补入总统与部长姓名。圆括号与方括号内记录员注记予以删除，未闭合时以句点截断，最终形成标注与发言交替的半结构文本。

长录音平均 3.6 小时，最长达 25 小时，常规强制对齐难以处理，且转录常多于实说。作者先以 WhisperX 生成带词级时间戳的参考转录，利用 Whisper 按 30 秒块转录后再对齐的特性获得时间骨架。再以锚点法对齐参考与真值：候选需编辑距离为 1、不回跳且在 50 词前向窗内，取前后各 4 词上下文计分，跳过短于 3 字符的词并要求得分至少为 3，最终时间戳严格递增。该法只需目标语言可被 Whisper 粗转录，无需专用对齐模型。

为看清加粗规则的真实形态，需观察转录页的版式。下图为 2014 年 6 月 11 日第 35 次会议第 14 天首日内容，可对照标题加粗、宣告加粗与正文的差异。

[![原论文 Figure 2：Example transcript in .docx format](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-2.png)

*论文图 2：议会速记文本示例：加粗说话人宣告与正文交替排列（原论文 Figure 2）。*

像素首行居中日期标题加粗并带下划线，随后 Laššáková, Jana 等宣告行加粗，中段提案标题整段加粗，末尾 Škripek, Branislav 宣告再次出现。整段加粗若仅靠标记会误判，必须叠加姓名数与词数限制。括号注记如会场骚动的说明需删除，这正是阈值与过滤规则的设计来源。

#### 从锚点到可用片段

从每个锚点向前扫描至时间差超 28 秒的锚点，以 2 秒缓冲构成 30 秒上限候选，取其间真值词与对应音频切片。锚点稀疏时仍构造候选，但需再验证。作者对短于 30 秒的切片重跑 Whisper 并算字错率，经验取 40% 为阈值，将数据从 2,977.73 小时降至 2,806 小时，去掉 171.73 小时低质部分。段数从 427,276 降至 402,966，减少 24,310 段，保留多数可用内容。

### 微调配置与大模型适配：三轮以内早停与多卡分片

训练在多块 NVIDIA A10 上以 Hugging Face Transformers 实现，最多 3 轮并按评测早停。尽管有超 2,800 小时数据，正式单一语域仍引发灾难性遗忘担忧。训练中监视议会 300 条与 FLEURS、Common Voice 各 300 条子集，这些子集取自官方测试划分，仅作轮级早停且不参与梯度更新，最终在完整测试集评测，所有评测前均做基础文本归一化。

为验证转录仅上午场有效，作者抽 5 个会期以 CTranslate2 版 Whisper 测字错率。初值超 1.0 暴露下午场缺音频，剔除下午场后得到下表，趋势与原作者报告一致，可作为对齐前的数据可信度依据。

| Model | Word Error Rate |
| --- | --- |
| openai/whisper-large-v3 | 12.9% |
| openai/whisper-medium | 21.7% |
| openai/whisper-small | 36.1% |
| openai/whisper-tiny | 77.3% |

该表显示 large-v3 为 12.9%，medium 为 21.7%，small 为 36.1%，tiny 为 77.3%。结果证实上午场文本可用，也说明未微调前小模型在议会域几乎不可用。small 与 tiny 的高错率正是后文微调带来最大相对收益的起点，大模型则已具备可用的时间骨架。

#### 大小模型的不同处理

small、medium 与 Turbo-v3 单卡可训，沿用公开博客代码，学习率改用预训练 40 分之一而非固定 1×10−5，收敛更稳，在第 2 至 3 轮早停，未见过拟合。large-v3 单卡装不下，改用全分片数据并行，Transformers v4.52.4 才稳定训练，评测因运行错误需另起进程，以 3 卡训练加 1 卡推理检查点，分片检查点再合并转回原始分权重结构。同样设置下大模型经预热后字错率回升，改回 1×10−5 并加入权重衰减 0.01 后稳定收敛，约 2 轮早停，全参数更新，未用 LoRA。

### 字错率下降与小模型逼近大模型：议会数据带来的收益与边界

评测协议与公平性需先交代。最终成绩来自 Common Voice 21 与 FLEURS 完整测试集，300 条子集仅用于早停。基线含各尺寸未微调 Whisper，以及 NVIDIA Canary 与 Parakeet。需注意后者训练已含 FLEURS 与 Common Voice v7，在测试域占优。指标仅为字错率，无人工听测，括号内为绝对下降百分点而非相对百分比。

#### 切分质量分布与过滤

为理解 40% 过滤阈值的经验依据，需先看切分后重识字错率的密度分布形态。下图横轴为字错率 0.0 至 1.0，纵轴为密度，可观察峰位、衰减与尾部异常点的相对关系。

[![原论文 Figure 3：Distribution of WER values on segmented audio](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/635f7c1a370e/figure-3.png)

*论文图 3：切分音频重识字错率密度分布：峰值集中在低错率区并拖长尾（原论文 Figure 3）。*

像素峰值在 0.10 至 0.15 区间密度接近 5，次峰 0.15 至 0.20 约 4.3，随后 0.20 至 0.25 约 3.2 单调下降，0.40 后拖尾至 1.0，0.95 至 1.0 处略有抬升。多数低于 50%，高值经抽查多为错切或转录错。取 40% 在保留多数的同时去掉 171.73 小时与 24,310 段，从 2,977.73 小时与 427,276 段降至 2,806 小时与 402,966 段。

#### 微调主结果

下表为 4 档 Whisper 微调前后在完整集上的字错率与绝对降幅，基线记为 Base，微调记为 Tuned，括号为百分点下降，表头单位为百分号，数据格沿用原文写法。

| Model |  | CV21 (%) |  | FLEURS (%) |
| --- | --- | --- | --- | --- |
| Small-Base | 58.4 |  | 36.1 |  |
| Small-Tuned | 25.7 | (−32.7) | 10.6 | (−25.5) |
| Medium-Base | 38.0 |  | 18.7 |  |
| Medium-Tuned | 18.0 | (−20.0) | 7.6 | (−11.1) |
| Turbo-v3 Base | 31.7 |  | 10.7 |  |
| Turbo-v3 Tuned | 13.2 | (−18.5) | 6.4 | (−4.3) |
| Large-v3 Base | 20.8 |  | 9.2 |  |
| Large-v3 Tuned | 11.6 | (−9.2) | 5.5 | (−3.7) |

该表显示 small 从 58.4% 降至 25.7% 与 36.1% 降至 10.6%，绝对降 32.7 与 25.5 个百分点，相对降幅约 65% 至 70%，244M 参数逼近 1.5B 基线 large-v3 的 20.8% 与 9.2%。medium 与 Turbo 亦有 2 位数百分点下降，large-v3 再降至 11.6% 与 5.5%。收益随尺寸递减，小部署模型最赚。Turbo-v3 微调后与 large-v3 差 1 个百分点内却少 730M 参数，为部署推荐。

#### 外部模型对照

为定位外部水平，下表对照 NVIDIA 2 模型与微调 large-v3，括号为相对基线的差值，负值表示微调模型更优，表头单位沿用原文百分号写法。

| Model |  | CV21 (%) |  | FLEURS (%) |
| --- | --- | --- | --- | --- |
| canary-1b-v2 | 14.46 |  | 6.82 |  |
| Large-v3 Tuned | 11.6 | (−2.86) | 5.5 | (−1.32) |
| parakeet-v3 | 8.83 |  | 10.07 |  |
| Large-v3 Tuned | 11.6 | (+2.77) | 5.5 | (−4.57) |

该表显示微调 large-v3 以 11.6% 与 5.5% 优于 canary-1b-v2 的 14.46% 与 6.82%，差值各为负。对 parakeet-v3 则在 Common Voice 21 上以 11.6% 落后于 8.83%，差值为正，在 FLEURS 上以 5.5% 领先于 10.07%。考虑到对方已见测试域，FLEURS 优势含金量更高，未胜出项说明议会数据未全面压制强外部基线。

### 议会口音之外的风险：幻觉、遗忘与复现前提

幻觉与域偏是主要代价。Whisper 结构在长语音与模糊输入下易产生幻觉，原文指出基线常复读类似感谢的套话，微调后则偶发议员称谓等议会高频序列，反映对议会语料的偏置。这种偏移源于训练文本高度集中于议会正式语体，模型学会了该场景的搭配偏好，而非通用口语分布。原文把这类输出视为结构性偏差，而非偶发错字，提示域内增益与词汇窄化相伴而生，部署前需正视该取舍。

未知词处理进一步暴露窄化。原文举例 Common Voice 中一句话里的岛名被误写为前政客姓氏，读音相近但所指完全改变，类似替换在议会词表之外可以预期。这说明字面准确率提升的同时，模型倾向用议会词填补不确定位置。该现象提醒日常口语与专有名词丰富的场景需单独补测，不能只看议会测试集的字错率 (WER) 下降，还需考察跨域词汇的稳健性。

作者建议借用 Faster Whisper 的做法缓解幻觉，即在推理中检查压缩比，发现重复或低信息输出时触发变温重解。该思路不改变已学参数，而是通过解码策略打断死循环，适合名单式发言与程式化致谢较多的议会场景。原文未给出该策略在新模型上的定量增益，因此只能视为工程建议，而非已验证的性能组成部分，实际效果仍需在目标数据上复测。

#### 特化代价与覆盖缺口成因

全参数更新带来特化代价。原文对全部参数继续训练，使模型向斯洛伐克议会语音集中，多语言能力受损被视为已知权衡。正式语料的领域集中引发对灾难性遗忘的担忧，原文在训练中以议会抽样与 FLEURS 及 Common Voice 抽样监测泛化，每处取 300 个样本只用于早停判断而不参与梯度更新。参数高效方法如 LoRA 被留作未来工作，当前 4 个发布模型均未采用该路线，说明现有增益以牺牲通用性为前提。

音频覆盖缺口有明确来源。SloPalSpeech 为 2806 小时，覆盖率 68.5% 低于 EuroSpeech 约 89%。原文解释录音仅覆盖上午场，而转录文本包含上下午内容，加之部分转录文件因下载跳转为网页而缺失。采集阶段共获得 4096 小时音频与 2199 个转录文件，匹配后为 1136 个录音共 4098 小时音频。未对齐部分并未丢弃，其对应全文仍保留在 330,000 段文本库中，形成互补关系。

正式语体红利伴随评估局限。议会发音清晰、用词规范，有利于字错率下降，但日常口语、方言与噪声场景不在主评测内。原文最终评测以 Common Voice 21 与 FLEURS 完整测试集的字错率为准，评测前做基础文本规范化，未报告听感评分与多次运行方差。训练最多持续 3 轮并依据评测表现早停，选型前应在目标域复测，以确认增益稳定，而非直接外推到所有斯洛伐克语音任务。

#### 可迁移方法与执行细节

来源结构决定重对齐必要。MediaPortál 以发言人分段浏览全场录音，但原文发现其分段常不准而放弃直接使用，转而采用行政版全文转录。捷克与斯洛伐克数字议会图书馆以树形目录按会话组织 DOCX 文档，版式围绕粗体发言人通告展开，格式为姓氏、名字与当时角色并以逗号分隔，通告之间为逐字话语，页眉粗体另载日期时间信息，故需重做切分与对齐。

有效性核验先确认文本可用。原文随机抽取 5 个会话组成检验集，用可处理长音频的 WhisperX 框架转写并与规范化转录对比，初始字错率超过 1.0，暴露大幅错位。排查发现录音只含上午场而文本含全天内容，剔除下午段落后 large-v3、medium、small 与 tiny 的字错率分别回到 12.9%、21.7%、36.1% 与 77.3%，与作者报告接近，故认定上午场转录有效。

长录音与文本冗余决定对齐路线。收集数据时长由数秒至 25 小时不等，平均为 3.6 小时，远超常规强制对齐的有效输入范围，且转录常多于实说内容，故不直接强制对齐。原文先用结合转录与外部对齐模型的 WhisperX 生成带词级时间戳的参考转录，最大模型字错率为 12.9% 仍有误差，但其 30 秒分块输出使后续强制对齐摆脱长音频限制，再以议会原文为基准做锚点匹配。

锚点时间戳方法是可迁移部分。该方法在编辑距离 1 以内寻找与原文相同的锚点词，并用前后各 4 词上下文打分择优，要求向前单调推进，不向后跳跃且限制在 50 词前向窗口内。为提高可靠度，短于 3 个字符的词直接跳过且候选至少需 3 分匹配，所得时间戳严格递增以消除错位。由于只依赖粗转录与原文文本，原文称其与语言无关，只要 Whisper 可粗转录目标语言即可搬运，而 Whisper 已支持 90 余种语言。

分段与筛选保证时长适配。原文从锚点出发向后扫描至时间差超过 28 秒处切分，预留 2 秒缓冲以满足 30 秒上限，再对每段短于 30 秒的音频重跑 Whisper 并计算字错率分布。多数片段字错率低于 50%，高值常对应切分错误，经人工抽查确认该趋势。经验阈值 40% 去除低质片段，使总量由 2977.73 小时降至 2806 小时共去除 171.73 小时，片段由 427,276 个降至 402,966 个共去除 24,310 个片段。

文本解析同样影响最终质量。原文用 Apache Tika 将 DOCX 转为 XHTML 后依据粗体识别发言人标注，要求包含 1 至 3 个姓名且不超过 15 词，并对照议员名单核对，缺失的总统与部长姓名经人工补齐。该阈值经反复抽查迭代确定，引入词数上限正是为排除命中的强调性正文。粗体除标注外还用于日期等标题，括号内转录员注记与未闭合括号按规则剔除，使转录文件转化为发言人与话语交替的半结构文本，为对齐提供干净基准。

#### 复现前提与选型指向

复现前提需区分资源与脚本。文本语料与对齐音频及 4 个微调模型已在 Hugging Face 合集公开且当前可用，来源核实显示模型与数据集链接均可达。文本与音频采用 CC BY 4.0 许可，模型沿用 MIT 许可，源头议会文件为无版权限制的公开政务文件。原文详述 FFmpeg 拉取流媒体、Apache Tika 解析与 Transformers 微调流程，需自备解析与对齐脚本才能完整复现，流媒体经 HLS 链接下载后仅保留 MP3 音频以节省存储。

微调配置按模型尺寸区分。small、medium 与 turbo 沿用社区脚本并把学习率调至预训练的四十分之一，约在第二轮至第三轮之间早停且未见灾难性遗忘。large-v3 因显存超出单卡而采用全分片数据并行，用 3 卡训练并另用 1 卡在抽查点推理，合并分片权重后再转回原始结构。large-v3 初期预热后字错率反弹，改回 \(1 \times 10^{-5}\) 学习率并引入 0.01 权重衰减后才稳定收敛，早停约在两轮左右。

训练底座与轮次依据同样来自原文交代。原文使用多块 NVIDIA A10 加速训练，并以 Hugging Face Transformers 搭建微调流程以简化底层实现，最多训练 3 轮并依据评测表现早停，该轮次选择参照了先前变换器研究与 Whisper 预训练协议。small、medium 与 turbo 的代码基于社区脚本，仅按 Lodagala 建议把学习率调至预训练四十分之一以获得更稳收敛，避免沿用固定值带来的波动。

large-v3 的额外差异决定其特殊处理。原文指出该版本在数百万小时数据上训练且梅尔频谱尺寸与早期版本不同，初期直接沿用小模型配置出现兼容与过拟合问题。训练侧以全分片数据并行缓解显存压力，但在 Transformers 4.52.4 下才获得稳定训练，且评测因运行时错误需另起独立进程执行。分片状态字典在训练后合并为单个安全张量文件，再转回原始拆分权重结构，以与原始发布格式对齐。

工程选型已有明确指向。原文指出 Turbo-v3 微调版在与 large-v3 微调版差距 1 个百分点内时少用 730M 参数，为生产部署的效率推荐，而 large-v3 微调版为精度上限。微调 small 模型以 244M 参数接近 1,500,000,000 参数基线 large-v3 的表现，参数量约为六分之一，说明 2800 小时量级域内数据对小模型增益最大，大模型提升收窄，选型应结合算力权衡。

未来工作指向多语言复制。原文计划将锚点流程用于其他有议会语料但缺 Whisper 适配切分的斯拉夫语言，并研究参数高效微调以保留多语言能力。原文同时鼓励其他团队用公开数据复用该流程，SloPal 本身覆盖 2001 年至 2024 年的 66,000,000 词与 220,000,000 词元，附带姓名、角色与会议信息，为历时语言与话语分析保留完整文本基础，语音与文本双线资源由此各司其职。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频经 HLS 流以 FFmpeg 取为 MP3，共 4,096 小时，匹配后 4,098 小时，切分为 30 秒上限，28 秒加 2 秒缓冲，重识字错率 40% 过滤，原文未披露采样率与帧移及梅尔维度与实时率。
- **训练与评测数据**：文本 330,000 段 66,000,000 词 220,000,000 词元跨 2001 至 2024，对齐语音过滤前 2,977.73 小时保留 2,806 小时，评测用 Common Voice 21 与 FLEURS 完整测试集，早停用议会与两公开集各 300 条子集。
- **算力与训练耗时**：多块 NVIDIA A10，小中模型单卡可训，大模型以全分片数据并行用 3 卡训练加 1 卡推理，Transformers v4.52.4 才稳定训练，评测需另起进程。
- **核心超参数与配置**：最多 3 轮并在第 2 至 3 轮早停，小中模型用预训练 40 分之一学习率，大模型用 1×10−5 加权重衰减 0.01，全参数更新，未用 LoRA。
- **推理速度与部署开销**：微调 Turbo-v3 与 large-v3 差 1 个百分点内却少 730M 参数，small 244M 逼近 large-v3 1.5B，原文未披露延迟与实时率与显存。
- **开源产物与协议状态**：文本语料与对齐音频及 4 个微调模型已在 Hugging Face 合集公开且当前可用，文本与音频为 CC BY 4.0，模型沿 MIT，原文未给出独立代码仓库链接。
- **附录与补充材料要点**：原文未设独立附录，补充讨论含 EuroSpeech 与多国议会语料对照及幻觉替换等失效案例，许可与跨语言扩展意向见正文末尾。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.3/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.282`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.282/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.282.pdf)
- DOI：`10.18653/v1/2026.lrec-1.282`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在两个公开完整测试集上四个规模微调均大幅低于各自基线且保留外部对照与退化行。

- 核心优势：文本库、2806小时对齐音频与四个微调模型均在Hugging Face验证HTTP 200可达并公开发布。

- 核心优势：与语言无关的单调锚点对齐无需训练专用强制对齐模型即可适配30秒Whisper输入。

- 主要短板：标题60M词与正文66M词及4096与4098小时存在字面算术出入且原文未解释。

- 主要短板：有效性仅抽5个会话且早停依赖各300条子集且无显著性检验与去重重叠说明。

- 主要短板：批量大小、优化器、调度策略、预热步数与数据增强等关键复现配置缺失较多。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
