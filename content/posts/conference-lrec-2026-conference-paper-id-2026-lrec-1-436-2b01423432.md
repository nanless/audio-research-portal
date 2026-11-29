---
title: "English to Central Kurdish Speech Translation: Corpus Creation, Evaluation, and Orthographic Standardization"
date: 2026-11-28
draft: false
description: "本文针对英语到中库尔德语缺少人工对齐语音翻译语料与正字法变异拖累评分的问题，构建 91,000 个句段共 170 小时 KUTED 语料并提出三步规范，在 TED 内测试集上把微调模型推至 15.18 BLEU 且在 FLEURS 上提升约 3.0 BLEU，代价是语料与模型均不能公开且从零训练仅 7.90 BLEU 仍需依赖预训练。"
tags: ["数据集", "数据集构建", "低资源", "语音识别", "语音翻译"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "英语到中库尔德语语音翻译的语料构建与正字法规范"
paper_digest_original_title: "English to Central Kurdish Speech Translation: Corpus Creation, Evaluation, and Orthographic Standardization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.436"
paper_digest_workbench_source_sha256: "f95eff80eb09df334c3bf45a4975ca75b05a86068f07f1e6efadae84277e07cb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.436/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.436.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文针对英语到中库尔德语缺少人工对齐语音翻译语料与正字法变异拖累评分的问题，构建 91,000 个句段共 170 小时 KUTED 语料并提出三步规范，在 TED 内测试集上把微调模型推至 15.18 BLEU 且在 FLEURS 上提升约 3.0 BLEU，代价是语料与模型均不能公开且从零训练仅 7.90 BLEU 仍需依赖预训练。"
paper_digest_reader_sections: [{"heading":"英语到中库尔德语语音翻译为何同时缺数据又缺统一正字法","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 1,696 场演讲到 91,000 个句段的语料构建与切分过程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"正字法三步规范与识别辅助的错位筛查如何收窄词表","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"端到端微调、级联识别加翻译与从零训练三条技术路线","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内与域外评测显示微调带来可复现增益及其前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"规范程度越深增益越大但基线几乎不动的对照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"数据不可公开与评测仍缺口语化检验的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["LIUM, Le Mans University, Le Mans, France"],"name":"Mohammad Mohammadamini"},{"affiliations":["Erfurt University, Erfurt, Germany","Koya University, Koysinjaq, Iraq"],"name":"Daban Jaff"},{"affiliations":["SYSTRAN (ChapsVision), Paris, France"],"name":"Josep Crego"},{"affiliations":["LIUM, Le Mans University, Le Mans, France"],"name":"Marie Tahon"},{"affiliations":["LIUM, Le Mans University, Le Mans, France"],"name":"Antoine LAURENT"}]
paper_digest_abstract_sha256: "8259f8adb9e45e647e9e3dcd7278b285d7d5476981124992a1681991df0d80f3"
paper_digest_sidecars: {"citation.bib":{"sha256":"eaa34836eda0186430c9c2bd471dbdd86fb462aa55cfae73489f28ff8acc2486","url":"/audio-research-portal/client/papers/2026-11-28/conference-2b01423432cf5dfd7aba763e/citation.bib"},"citation.json":{"sha256":"5f8291d0081204c212fd35791e7dbe35fc29517abaf511b9ba412d3babf6a114","url":"/audio-research-portal/client/papers/2026-11-28/conference-2b01423432cf5dfd7aba763e/citation.json"},"citation.ris":{"sha256":"5f387a8d4ad9fc64d239cecfcab2e10bbe51317584ede7927fb06614bb519657","url":"/audio-research-portal/client/papers/2026-11-28/conference-2b01423432cf5dfd7aba763e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1609ab6096ecf2d0fa028a8168f8e9f22712617d0af36f12f48fe1b5dc6fa6cc","url":"/audio-research-portal/client/papers/2026-11-28/conference-2b01423432cf5dfd7aba763e/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.436"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.436"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.436"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.436/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.436.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "04bd2073882370ca28207a0d9d68b2b1fdf33b7c2d732e1817318f2bbc434ee2"
paper_digest_api_reader_plan_sha256: "432bc0936810f7b1cd7c5738e083f071f28ad3a8971d6eb567f50fdb6a061318"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "87fd6f29cfce910c0dad612796f06257fa4aa85ee55d86591cd1c461831b96eb"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "12021f4dd89b82c7f93b3944412a7d8de63397cb8820ecb775f9f86433b55277"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "69533ef4e3d214c8712ca5f13daa75d385a2df00053e0831f85e164cc6c3337a"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cc6bbe2e2167b70e16e733c8479c1d3cf88dd3d3053ebbc1b2c3928ed85782b2"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 英语到中库尔德语语音翻译的语料构建与正字法规范

> 英文题目：*English to Central Kurdish Speech Translation: Corpus Creation, Evaluation, and Orthographic Standardization*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.436`
> DOI：`10.18653/v1/2026.lrec-1.436`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.436/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.436.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Mohammad Mohammadamini：LIUM, Le Mans University, Le Mans, France
- Daban Jaff：Erfurt University, Erfurt, Germany；Koya University, Koysinjaq, Iraq
- Josep Crego：SYSTRAN (ChapsVision), Paris, France
- Marie Tahon：LIUM, Le Mans University, Le Mans, France
- Antoine LAURENT：LIUM, Le Mans University, Le Mans, France

## 📌 核心摘要

**问题与瓶颈：** 研究对象是从英语语音到中库尔德语（Central Kurdish，CKB）文本的语音到文本翻译（speech-to-text translation，S2TT），输入为 16 kHz 单声道英语 TED 演讲音频，输出为以改良阿拉伯文字书写的 CKB 译文。现有瓶颈一是配对资源稀缺，社区缺乏可靠的大规模 EN→CKB 语音平行语料，已有 Hawta 约 300,000 对文本平行语料仅部分公开，评测多依赖 FLEURS 与 FLORES 小规模基准。瓶颈二是 CKB 缺乏完全统一的书写规范，复合动词连写与分写、借词与专名多形、词缀变体并存，扩大词表稀疏性，使字面匹配指标把正确的异形词判为错误，并诱导模型输出非标准形式。

**核心思路与方法架构：** 与预训练 Seamless 端到端（end-to-end，E2E）基线相比，实质增量是在 KUTED 上微调并引入三步标准化。以一条平均 6.73 秒的切分片段为例，其中 1 秒对应 16,000 个采样点的单声道波形，经对数梅尔滤波器组进入 W2V-BERT 2.0 语音编码器，再经长度适配器压缩至文本尺度，最后由预训练 NLLB 文本解码器生成 CKB。编码器曾在 143 种语言、4.5 百万小时语音上预训练，NLLB 解码器已覆盖 CKB，微调时将上述 E2E 链路在 KUTED 上整体更新。级联链路复用同一 Seamless 做自动语音识别（automatic speech recognition，ASR），再接 1.3B 参数 NLLB 做机器翻译。从零训练对照采用 76 百万参数 Transformer，仅语音编码器借用英语 ASR 预训练以防过拟合，文本解码器不预训练。全流程为整句离线切分与评测，未声明流式或严格因果约束，标准化直接收敛词形以缓解稀疏。

**关键实验与核心代价：** 主基准为按完整演讲划分的 KUTED 测试集 16 个演讲、1,006 句与域外 FLEURS 基准，指标为 BLEU（越高越好 ↑）与词错率（word error rate，WER，越低越好 ↓）。在 N2 标准化下，Seamless 基线在 KUTED 为 5.04 BLEU，KUTED 微调后为 13.51 BLEU，在 FLEURS 从 9.36 BLEU 变为 12.50 BLEU，原文摘要表述为提高 3.0 BLEU。标准化消融中微调模型从 N1 的 11.34 BLEU 经 N2 的 13.51 BLEU 变为 N3 的 15.18 BLEU，而未微调基线仅从 4.71 BLEU 变为 5.47 BLEU。级联系统 WER 从 21.62 变为 8.62，BLEU 从 9.25 变为 15.57，从零训练 Fairseq 仅得 7.90 BLEU。文本翻译 NLLB 微调在 KUTED 得 EN→CKB 16.72 BLEU 与 46.75 ChrF++，CKB→EN 27.93 BLEU 与 49.73 ChrF++。人工质检抽取 1,000 对，正文报告音频正确对齐 922 对，占比 92.2%，500 对翻译四维人工打分均值在 4.18 至 4.30 之间（0 至 5 分），未使用 MOS 或 UTMOS、DNSMOS 等语音听感代理指标。代价方面，ASR 过滤约移除 4,000 个样本，去重词表从 235,674 个降至 118,643 个，约 150,000 词例被改写，原文未披露 RTF 或推理时延实测。

**适用边界与深读导览：** 结论成立前提是 TED 演讲域、N3 标准化后的 CKB 参考译文以及 EN→CKB 方向，域外 FLEURS 仍只有 12.50 BLEU，从零训练单用 KUTED 不能达到可用水平，需与其他语料联合。由于版权限制，音频与模型均不能公开，仅提供演讲编号列表，独立复现与部署复用受限。需深究归一化距离过滤公式、三步标准化词表构造与 N1 至 N3 消融对照，可查阅下方方法概述和架构、实验结果与细节详述中的对应说明与表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 英语到中库尔德语语音翻译为何同时缺数据又缺统一正字法

语音翻译把源语言音频映射为目标语言文本或语音，按输出模态分为语音到文本翻译与语音到语音翻译。早期常用级联做法，先由自动语音识别得到源语言文本，再由机器翻译转写为目标文本。基于编码器解码器变换器与大语言模型方法的端到端研究不断扩展，但多数语言仍受限于缺少成对的语音文本与语音语音资源，本文正是在这一背景下聚焦中库尔德语。

库尔德语属印欧语系，估计有 36,400,000 至 45,600,000 名母语者，分布于土耳其、伊朗、伊拉克、叙利亚及欧美离散社群，包含北库尔德语、中库尔德语、南库尔德语、拉基语、扎扎语与霍拉米语 6 种方言。本文对象中库尔德语约有 8,000,000 名母语者，主要使用改造后的阿拉伯文字书写，也是伊拉克官方语言之一。其书写尚未完全规范，复合动词分合、外来词拼写与词缀变体都会增加数据稀疏，让正确词形因与参考表面形式不同而被判错。

已有大规模语音翻译语料多覆盖高资源语言，例如面向法语的 236 小时增强语料、覆盖 15 个欧洲语言的议会录音语料，以及由 TED 衍生的多语言语料。中库尔德语方向此前只有小规模文本资源，如约 2,200 个英库句对的网页抓取语料和约 300,000 个英库句对的 Hawta 语料，语音侧则有 1,003 小时英语语音配库尔德语译文的 Kuvost 语料与 3,200 小时伪标注语料。前者在域内表现较好但在 FLEURS 等标准基准上域外表现有限，后者依赖自动识别与翻译生成，质量仍需人工对齐语料检验。

本文把问题定义为英语音频到中库尔德语文本的语音到文本翻译，输入为 TED 与 TEDx 演讲的英语长音频切分后的句级片段，输出为对应的中库尔德语规范文本。核心矛盾有两层，一是缺少经过人工校验的长时演讲级对齐语料，二是正字法变异直接拖累翻译评分。作者因此提出 KUTED 语料构建与三步正字法规范，并以 TED 内测试集为主基准、以 FLEURS 为域外泛化基准，检验微调预训练模型、级联系统与从零训练系统的效果与代价。

### 从 1,696 场演讲到 91,000 个句段的语料构建与切分过程

语料起点是库尔德 TED 翻译社群自 2015 年起的志愿工作，约 1,500 场由科亚大学语言学与英语文学系学生完成，其余由其他志愿者完成。流程分三阶段，先由高年级学生参加四次线上工作坊学习翻译技巧、语法与标点及字幕平台操作，再以 4 人至 5 人小组认领任务互助解决技术与语言难题，最后由有经验的译者逐篇审校或退回修改，并要求学生对照终稿内化修改。作者从字幕平台收集 2,133 个经校验的字幕文件，对应下载音频并剔除音乐表演类演讲，最终保留 1,696 场演讲，全部转为 16 kHz 单声道，其中 467 场含背景音乐、风声或动物声等噪声归为含噪，1,229 场归为干净。

对齐分四步，先人工检查并去除每文件开头的介绍段以消除整体偏移，再利用英库字幕时间戳在子句层级对齐，偏移小于 1 秒直接校正，较大偏移则按起止时间戳限定的跨度整体搬移以保证跨度内无错位，随后按句末标点切分句级边界，最后以每句首尾子句的起止时间截取对应音频。下表按干净、含噪与汇总三行给出演讲数、句段数、语音时长与双语词元数，可据此判断数据以干净演讲为主但仍保留一定比例的含噪样本。

| Split | TEDs | Utt | EN speech | EN tokens | CKB tokens |
| --- | --- | --- | --- | --- | --- |
| Clean | 1,229 | 75k | 138h | 1.35m | 1.14m |
| Noisy | 467 | 16k | 32h | 0.30m | 0.26m |
| All | 1,696 | 91k | 170h | 1.65m | 1.40m |

汇总行显示 1,696 场演讲切出 91,000 个音频片段，共 170 小时英语语音、1.65m 英语词元与 1.40m 中库尔德语词元，其中干净部分占 1,229 场、75k 句段、138h 语音，含噪部分占 467 场、16k 句段、32h 语音。平均每段 6.73 秒，库尔德语词元少于英语并非对齐错误，而是其黏着与综合形态把多个语法成分融进一个词形，例如一句含我们已经拿走他们含义的库尔德语只用一个词形对应英语 4 个词，这一模式在 FLORES 与 FLEURS 的中库尔德语部分同样可见。

为判断时长分布是否适合批量训练与显存规划，可先看语音片段时长直方图再读数。该图横轴为时长区间以秒为单位，从 1 秒至 5 秒、5 秒至 10 秒、10 秒至 15 秒直至大于 30 秒共七档，纵轴为计数从 0 至 50,000，全部为蓝色单色柱，无对数轴或双纵轴或截断处理。该图能直接读出短句主导与长尾稀少的整体形态，并为后文训练时剔除超过 35 秒极少数长句与按整场划分数据提供直观依据。

[![原论文 Figure 1：The duration distribution of speech files in KUTED dataset](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-1.png)

*论文图 1：KUTED 语音时长分布直方图：短句主导且长尾稀少（原论文 Figure 1）。*

图中显示第一柱 1 秒至 5 秒最高约 40,000 个，第二柱 5 秒至 10 秒约 35,000 个，第三柱 10 秒至 15 秒骤降至约 11,000 个，其后 15 秒至 20 秒、20 秒至 25 秒、25 秒至 30 秒与大于 30 秒各柱依次走低至数千乃至数百量级。形态呈明显右偏，说明绝大多数训练样本集中在 10 秒以内，长句占比极低，这与平均 6.73 秒一致，也让按整场演讲划分训练、验证与测试集时仍能保持句级数量充足。

### 正字法三步规范与识别辅助的错位筛查如何收窄词表

中库尔德语变异主要来自三处，一是复合动词与派生动词合写或分写，如表示使用的词形至少有 4 种写法，二是外来词与专名如文化、氢等多种拼写，三是不定后缀等多达 7 种变体而规范只承认两种。作者以库尔德语言学院指南与已有文献的词缀表为依据统一变体，优先选语料高频形或学院推荐形，避免把同一词的不同表面形式当成不同词，从而降低词表膨胀与评分失真。

规范分三步，第一步用 AsoSoft 规范器做统一码校正、标点规范与数字统一并把标点与词元分离，第二步用含 19,700 对错写与纠正形的通用校正表替换其中在本文命中的约 7,700 个精确匹配，第三步从规范化后的 KUTED 提取全部去重词表并人工复核出现一次以上的 56,000 个互异词，建成 11,860 对专用校正表并替换约 150,000 个词例，约占全部库尔德语词元的 10%。下表展示每步后互异词数，可直观看到规范对词表压缩的累积效果。

| Normalization | N0 | N1 | N2 | N3 |
| --- | --- | --- | --- | --- |
| Unique Tokens | 235,674 | 145,685 | 125,800 | 118,643 |

原始转写互异词为 235,674 个，第一步后降至 145,685 个，第二步后降至 125,800 个，第三步后降至 118,643 个，总量接近减半。第一步降幅最大，说明统一码与标点分离本身就能大幅缩减词表，后两步则针对真实拼写变体持续收敛。作者随语料发布专用校正表，便于后续中库尔德语机器翻译研究复用，也为其他书写不规范的低资源语言提供可迁移的做法。

为理解规范后的文本如何被端到端模型消费，需先看 Seamless 第二版语音到文本架构再追踪数据流。图中自左向右为单一主路径，依次是波形示意、梅尔滤波器组提取器标注 80 个频带、标注语音源语言的语音特征、Conformer 语音编码器标注 W2V-BERT 2.0、长度适配器、变换器文本解码器标注多语言文本解码器，最终输出标注目标语言的文本。橙色为语音编码与长度适配环节，蓝色为文本解码环节，箭头均为单向前进无分支汇合，沿箭头即可看清从声学到文本的完整走向。

[![原论文 Figure 2：The Seamless V2 S2TT architecture](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-2.png)

*论文图 2：端到端语音到文本架构：滤波特征经编码压缩后由文本解码器输出（原论文 Figure 2）。*

图中显示该架构把 80 维梅尔频带特征先送入在大规模多语言语音上预训练的语音编码器，再由基于变换器模块的长度适配器压缩语音表示长度以贴近文本序列节奏，最后由预训练的多语言文本解码器直接生成目标文本。语音编码器曾在 143 种语言 4,500,000 小时公开语音上预训练，文本解码器包含中库尔德语，端到端训练阶段也包含英库方向约 2,000 小时伪标注数据，这为后文在 KUTED 上整体微调提供了起点，图中未给出帧率、维度与压缩倍数等张量细节，原文亦未披露。

### 端到端微调、级联识别加翻译与从零训练三条技术路线

3 条路线共用同一数据划分，1,668 场用于训练共 89,398 个句段，16 场用于测试共 1,006 个句段，12 场用于验证共 678 个句段，测试与验证均兼顾男性、女性、儿童与含噪演讲，其中测试含 6 场男性、6 场女性、2 场儿童与 2 场含噪，验证含 4 场男性、4 场女性、2 场儿童与 2 场含噪。按整场演讲划分可避免同一演讲的句段同时出现在训练与测试中，FLEURS 则作为域外第二基准检验泛化。

错位筛查为训练前的质量阀，先用 1,000 个抽样人工听辨，正文叙述称 922 个完全对齐，53 个首尾缺失或多出数毫秒可忽略，16 个偏移超过一个词，7 个完全错位与 2 个非英语音频，而对应表格记正确为 925 个，其余四项相同，两处合计分别为 1,000 个与 1,003 个，原文如此报告，存在字面算术出入，原文未解释。作者用预训练识别模型解码全部音频并计算假设与参考之间归一化编辑距离，大于 0.3 判为错位并剔除约 4,000 个样本，复检显示错位与非英语样本被全部滤除，小幅与大幅偏移也明显减少，正确样本升至 966 个。

级联路线把识别与翻译解耦，先微调 Seamless 做英语识别，再微调 NLLB 1.3B 稠密编码器解码器模型做英库文本翻译，另有一条仅用 KUTED 从零训练的 76,000,000 参数变换器路线以检验语料本身质量而不依赖预训练。下图展示级联两段结构，上半为识别，下半为翻译，中间以水平虚线分隔两阶段，箭头从波形经识别文本再进入翻译编码器，可据此追踪 1 秒样本从声学特征到源语言文本再到目标语言文本的完整走向，并对比端到端单阶段的差异。

[![原论文 Figure 3：The cascade S2TT system](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/caf7e48dc531/figure-3.png)

*论文图 3：级联系统两段结构：上半识别输出源语言文本再送入翻译（原论文 Figure 3）。*

图中显示上半与端到端架构前四框相同，均经 80 频带梅尔提取、语音编码器与长度适配器后由文本解码器输出源语言文本，该文本跨过虚线直接送入下半的 NLLB 文本编码器再经文本解码器输出目标语言文本，全程无额外分支。训练上识别微调沿用学习率 1e-4、热身 100 步、耐心值 50、批大小 6、至多 10 轮并在三块 NVIDIA A100 GPU 上执行且剔除长于 35 秒的极少数样本，翻译微调与从零训练则分别用 Adam 与相应迭代步数完成，原文未披露帧长步长与张量形状，推理为整句离线解码，未给出延迟与实时率。

### 域内与域外评测显示微调带来可复现增益及其前提

评测公平性先看三点，测试集为 16 场完整演讲共 1,006 个句段并覆盖性别、年龄与噪声，域外用 FLEURS 检验未见域泛化，主表均在统一规范下比较微调前后。指标方向为 BLEU 越高越好，识别用词错率越低越好，文本翻译另报 ChrF++ 越高越好。本文无语音合成类人工听测打分，翻译质量人工评估仅针对语料本身由 3 位译者按准确、流畅、改编与正字法 4 维 0 分至 5 分打分，均值在 4.18 分至 4.30 分之间，不与神经代理指标混淆，且原文未报告方差与置信区间。

先看端到端微调主结果，下表对比微调前预训练基线与在 KUTED 上微调后在 TED 内测试集与 FLEURS 上的 BLEU，两个测试集均已应用与语料无关的通用规范以保证可比。基线未经标准化库尔德语训练，预期分数偏低，微调后应能内化规范并提升域内外表现，该对照直接检验 170 小时人工对齐语料对已有大规模预训练模型的补充价值。

| System | KUTED | FLEURS |
| --- | --- | --- |
| Seamless Baseline | 5.04 | 9.36 |
| Seamless KUTED | 13.51 | 12.50 |

基线在 KUTED 上为 5.04 BLEU，在 FLEURS 上为 9.36 BLEU，微调后分别达到 13.51 BLEU 与 12.50 BLEU，原文强调域外带来约 3.0 BLEU 的提升，域内绝对值更高，两域同步上升说明增益并非仅拟合 TED 风格。再看文本到文本翻译的双向结果，下表给出英库与库英方向的 BLEU 与 ChrF++，2 个方向共用同一批对齐文本，可判断语料对纯文本翻译的支撑是否对称，并为级联中翻译环节的上限提供参照。

| System | BLEU | ChrF++ |
| --- | --- | --- |
| EN→CKB | 16.72 | 46.75 |
| CKB→EN | 27.93 | 49.73 |

英库方向为 16.72 BLEU 与 46.75 ChrF++，库英方向为 27.93 BLEU 与 49.73 ChrF++，库英明显高于英库，符合译向高资源语言更易的直觉。未胜出项同样清楚，仅用 KUTED 从零训练的模型平均后仅 7.90 BLEU，远低于微调预训练模型，级联基线 9.25 BLEU 经微调后达 15.57 BLEU，与端到端微调后 15.18 BLEU 基本相当，识别词错率表格记为 21.62 降至 8.62，而正文叙述另写 21.0，存在字面出入，残留误差仍可能向翻译传递，且原文未报告方差与儿童语音细分。

### 规范程度越深增益越大但基线几乎不动的对照

消融围绕三步规范的累积效应展开，条件记为通用规范、通用校正表与专用校正表三档，评测固定在 KUTED 测试集的 BLEU 上，微调模型与基线模型在同一档下比较，以分离数据规范与模型容量的贡献。基线未经标准化库尔德语训练，预期对规范不敏感，微调模型在训练中见过规范形式，预期随规范加深而持续获益，这一对照能直接回答弱 BLEU 究竟多大程度源于正字法变异。

下表两行分别为微调前基线与在 KUTED 上微调后，三列对应通用规范、通用校正表与专用校正表三档规范下的 BLEU，数值越高越好。阅读时可逐格核对同一列内微调是否高于基线，以及同一行内随规范加深是否单调上升，避免把不同列或不同表的指标混为一谈，也避免把精简表未列出的行列拿来宣称最优。

| System | N1 | N2 | N3 |
| --- | --- | --- | --- |
| Seamless Baseline | 4.71 | 5.04 | 5.47 |
| Seamless KUTED | 11.34 | 13.51 | 15.18 |

基线三档为 4.71 BLEU、5.04 BLEU 与 5.47 BLEU，随规范加深仅小幅波动，符合未见过规范数据的预期。微调后三档为 11.34 BLEU、13.51 BLEU 与 15.18 BLEU，逐档明显上升，支持弱分部分源于正字法变异的判断。缺失的消融是未单独报告仅做第一步或仅做第三步的贡献，也未评估规范对域外 FLEURS 的逐档影响，因此不能断言每一步在所有域上均为最优。

另一未验证的是错位筛查阈值的敏感性，原文仅给 0.3 一个经验阈值并报告剔除约 4,000 个样本，未对比其他阈值或不筛查的翻译得分，也未给出筛查前后微调得分的直接对照。结合前文算术出入，复现时应以表格 925 个正确为参照核对抽样口径，并记录阈值与剔除量，方能判断增益来自数据量还是数据洁净度。

### 数据不可公开与评测仍缺口语化检验的边界

假设边界首先是授权与可获得性，代码是否开源原文未披露，模型权重明确不公开分享，语料音频不公开分享，系统无法直接运行，仅提供所用演讲编号列表供复现，儿童语音因此不涉及分发风险。这意味着他人无法直接下载权重运行，需按编号自行抓取音频并复刻对齐与三步规范，且通用校正表依赖外部大语料高频词，专用表虽随文发布但复核 56,000 个互异词的人力成本仍在，跨团队复现需预留词表校对工作量。

未验证的部署条件包括流式与长时场景，全部实验为整句离线解码，训练剔除长于 35 秒的样本，测试平均仍在 7 秒左右，未报告分块流式的前瞻延迟、实时率与显存占用，也未按含噪与干净、成人与儿童细分词错率与 BLEU。域外仅在 FLEURS 上验证约 3.0 BLEU 的提升，未覆盖日常口语、电话信道或强口音，伪标注 3,200 小时与 Kuvost 1,003 小时的互补价值也未在同一基准下联合训练比较。

工程选型上，若目标是尽快获得可用的英库语音翻译，优先复用已包含中库尔德语解码能力的预训练模型并在规范化后的 KUTED 上整体微调，再以识别加翻译的级联做法做对照，因为两者在本文测试集上相当而级联更易定位识别与翻译各自的错误。若语料规模是瓶颈，不宜单独依赖 170 小时从零训练，其 7.90 BLEU 已显示在缺少自监督与大规模预训练时难以实用，应与更大规模伪标注或文本语料联合，并沿用三步规范以避免把拼写变异误判为模型能力不足。

复现核对时建议先对齐三处口径，一是词元计数是否已分离标点，二是评测是否统一到同一档规范，三是 1,000 个抽样中正确数按 922 还是 925 记录并注明算术出入。由于无公开演示页可对照听感，应以 BLEU 与 ChrF++ 的文本差异结合人工复检的四维打分为准，不宜用神经代理听感分数替代，也不宜把完整大表未列出的行列拿来宣称最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道，80 个梅尔频带，平均 6.73 秒句段为主，训练剔除长于 35 秒样本，帧长步长与压缩倍数原文未披露，离线整句解码，延迟与实时率原文未披露
- **训练与评测数据**：KUTED 91,000 个句段 170 小时英语语音 1.65m 英语词元 1.40m 库尔德语词元，1,668 场训练 89,398 个句段，16 场测试 1,006 个句段，12 场验证 678 个句段，另用 FLEURS 做域外评测
- **算力与训练耗时**：三块 NVIDIA A100 GPU 微调识别与端到端模型，三块 RTX 8000 GPU 训练从零模型，两块 RTX 8000 GPU 微调文本翻译，另有高性能计算资源支持
- **核心超参数与配置**：识别与端到端微调学习率 1e-4 热身 100 步耐心值 50 批大小 6 至多 10 轮，从零训练学习率 2e-3 迭代 20,000 步聚合批大小 96 词表 10,000，翻译微调学习率 1e-4 迭代 100,000 步批大小 16，错位阈值 0.3
- **推理速度与部署开销**：整句离线解码，平均最后 10 个检查点，从零模型 76,000,000 参数，翻译模型 1,300,000,000 参数量级，延迟实时率显存原文未披露
- **开源产物与协议状态**：代码是否开源原文未披露，模型权重明确不公开分享，语料音频不公开分享，系统无法直接运行，仅提供演讲编号列表用于复现，专用校正表随文发布
- **附录与补充材料要点**：原文未披露附录证明，参考文献覆盖语音翻译与库尔德语处理，失效案例为大幅偏移与非英语残留，儿童语音不分发故无法律问题

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.436`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.436/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.436.pdf)
- DOI：`10.18653/v1/2026.lrec-1.436`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建1696个演讲91000片段170小时EN→CKB三元组并按完整演讲固定划分训练验证测试，有效防止演讲级泄漏。

- 核心优势：三步标准化使去重词表从235674降至118643且微调BLEU从N1的11.34经N2的13.51提升至N3的15.18而基线几乎不动。

- 核心优势：并行验证E2E微调级联微调从零训练与双向文本翻译，并在FLEURS上实现9.36至12.50的外域增益与千对人工抽检。

- 主要短板：正文922对与表4的925对在同样1000抽检下矛盾且表4首行合计为1003，WER正文21.0与原表21.62不一致且未解释。

- 主要短板：音频译文模型代码均明确不公开仅提供演讲编号列表且无可验证官方资源URL，独立复用与部署复现受限。

- 主要短板：仅用BLEU/ChrF++/WER未报告COMET置信区间显著性检验，阈值0.3仅称经验且噪声测试仅2个演讲译者分歧未报告一致性。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
