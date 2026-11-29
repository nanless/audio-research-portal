---
title: "Code-Switching in End-to-End Automatic Speech Recognition: A Systematic Literature Review"
date: 2026-11-28
draft: false
description: "本文系统综述 127 篇端到端语码切换识别论文，发现研究高度集中于普通话-英语等三对语言且方法零散缺乏一致基准，各数据集最优成绩仅在特定划分与指标下成立而通用部署仍需专用切换训练与方言复测。"
tags: ["系统综述", "语言技术资源覆盖与适用性", "代码转换", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "端到端语码切换识别的系统性综述与偏斜证据"
paper_digest_original_title: "Code-Switching in End-to-End Automatic Speech Recognition: A Systematic Literature Review"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.768"
paper_digest_workbench_source_sha256: "00005381fb2e661f88350a6223912ef593944a001e6fefc14105657681ce08c6"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.768/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.768.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "综述"
paper_digest_one_sentence: "本文系统综述 127 篇端到端语码切换识别论文，发现研究高度集中于普通话-英语等三对语言且方法零散缺乏一致基准，各数据集最优成绩仅在特定划分与指标下成立而通用部署仍需专用切换训练与方言复测。"
paper_digest_reader_sections: [{"heading":"语码切换让端到端识别在边界处频繁失配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 378 篇候选到 127 篇精读的筛选与标注流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"单语增强、多语共享与语言标识如何分担切换建模","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"增强、翻译与零样本评测如何应对数据稀缺","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"最优成绩高度分散且集中于少数语言与数据集","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据偏斜与评测缺口决定工程选型的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Mohamed bin Zayed University of Artificial Intelligence, UAE"],"name":"Maha Tufail Agro"},{"affiliations":["Mohamed bin Zayed University of Artificial Intelligence, UAE"],"name":"Atharva A. Kulkarni"},{"affiliations":["Mohamed bin Zayed University of Artificial Intelligence, UAE"],"name":"Karima Kadaoui"},{"affiliations":["University of Edinburgh, UK"],"name":"Zeerak Talat"},{"affiliations":["Mohamed bin Zayed University of Artificial Intelligence, UAE"],"name":"Hanan Aldarmaki"}]
paper_digest_abstract_sha256: "7bd990a9a6f0161cf3123d00ef379c2a3f561c1d61e6c110dd96cca844a0abb5"
paper_digest_sidecars: {"citation.bib":{"sha256":"002d91a7084a128afb904fd63a3707dae29f4b6e1df8ffc119988b3d6fbd1e33","url":"/audio-research-portal/client/papers/2026-11-28/conference-a5530fd7d81c3f7bc91b708d/citation.bib"},"citation.json":{"sha256":"cf5e911696184fce400a35f7eaf65e693e6d33b6a49d7728f7a023725ac1cd0c","url":"/audio-research-portal/client/papers/2026-11-28/conference-a5530fd7d81c3f7bc91b708d/citation.json"},"citation.ris":{"sha256":"eabcddbe664d6a3fed329da6979088e7312c44001d13bbde93db1c6b1bd46294","url":"/audio-research-portal/client/papers/2026-11-28/conference-a5530fd7d81c3f7bc91b708d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6b8cdb985c498db7105770f8c35bb122f3dfea616ea111c7c99d76bf5f678c05","url":"/audio-research-portal/client/papers/2026-11-28/conference-a5530fd7d81c3f7bc91b708d/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.768"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.768"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.768"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.768/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.768.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4bf0224032ce24652dd2807b1d7b1f212d2f015e25bf8d2a5366ac2480c976de"
paper_digest_api_reader_plan_sha256: "1be3f679c7574bfae75f4b32418852d255194abc7ce18ab3e81601144e183c52"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ce2754e406c8e2dbf75e2c6dda05d42b8fb8dee837bc9b3f7523aa4a0f20ba4a"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8feb467d4e1f0981f8ba7479032cfb11c327a4d28ab750e46cdea2b596d9728b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f74c93664e0e304ccc37076185d1c2cbf3679012d9895a95021300f3f40ef7c"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "db32081a6627d929b90ef40648e3e4e474575ba8beb33d3a1c257a7f8e82ce12"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.systematic-review","label":"系统综述"},{"facet":"research_focus","id":"research_focus.language-resource-coverage","label":"语言技术资源覆盖与适用性"},{"facet":"setting","id":"setting.code-switching","label":"代码转换"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "系统综述"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 端到端语码切换识别的系统性综述与偏斜证据

> 英文题目：*Code-Switching in End-to-End Automatic Speech Recognition: A Systematic Literature Review*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.768`
> DOI：`10.18653/v1/2026.lrec-1.768`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.768/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.768.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) → [系统综述](/audio-research-portal/papers/?concept=method.systematic-review)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究重点**：[语言技术资源覆盖与适用性](/audio-research-portal/papers/?concept=research_focus.language-resource-coverage)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.1/10 | 技术严谨 5.4/10 | 实验充分 6.4/10 | 清晰度 6.6/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 2.0/10

排名：前50% | 文档类型：综述

## 👥 作者与机构

- Maha Tufail Agro：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Atharva A. Kulkarni：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Karima Kadaoui：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Zeerak Talat：University of Edinburgh, UK
- Hanan Aldarmaki：Mohamed bin Zayed University of Artificial Intelligence, UAE

## 📌 核心摘要

**问题与瓶颈：** 本文处理语码转换 (code-switching, CS) 条件下的端到端 (End-to-End, E2E) 自动语音识别 (Automatic Speech Recognition, ASR)，输入为会话中交替出现两种或多种语言的语音，输出为跨语言转写文本，涉及句间转换与句内转换，其中句内转换最难。研究区分矩阵语言与嵌入语言，前者提供结构，后者提供外来词或短语。现有主流路线在单语大数据上表现稳定，但面对语码转换时遭遇三重失效因果：可公开训练与评测的语码转换语音稀缺且集中于少数语言对，不同文字体系的分词与正字法差异使常规词错率难以公平计分，而跨语言声学相近目标与语言边界模糊又加剧了建模混淆。

**核心思路与方法架构：** 与最接近的已有综述仅覆盖 24 篇语码转换论文且多早于端到端主流阶段不同，本文的实质增量是限定端到端范围并对 2014 年至 2025 年 2 月 27 日检索到的全部符合标准的 127 篇论文做全量人工标注与趋势综合，保留综述定位而不提出新识别模型。本文沿单条文献追踪处理链路：以 (ASR | Speech recognition) 与 code-switch 相关检索式查询 Semantic Scholar 学术应用程序接口，初检 378 篇后过滤出同行评议端到端系统 127 篇，最早的端到端语码转换论文为 2018 年，再由 5 名标注者在统一会话中按问题设置与数据、模型设计、训练与评测设置、性能四维提取 18 个属性，最后按语言、数据集、建模选择与评测方法分别汇总。

**关键实验与核心代价：** 本文自身不训练识别模型，核心定量来自文献计量综合：在 127 篇中，普通话-英语 (Mandarin-English, zho-eng) 占约 55%，前 3 个语言对占约 76%，覆盖 35 个语言对与 38 个以上数据集。东南亚普通话-英语语料 (SEAME) 使用率约 24%，2019 年语码转换挑战集 (ASRU 2019) 使用率约 11%，原文称最大的 TALCS 仅用于约 4% 论文，约 77% 论文使用了可公开获取数据集。建模侧约 60% 论文引入单语数据，其中半数所用语码转换语音超 100 小时，逾三分之一包含多语组件，47% 采用编码器-解码器架构，约 17% 使用 Whisper 或 Wav2Vec 2.0 或 XLS-R 等预训练模型，约 45% 使用语言模型，约 30% 明确使用数据增强。分数据集汇总最优均为原文报告值且跨集不可直接比较：在 TALCS 上混合错率 (Mixed Error Rate, MER, 越低越好 ↓) 为 6.17，在 ASRU 上 MER 为 8.2，在 SEAME 上 MER 为 14.2，在 ASCEND 上 MER 为 17.86，在 MUCS 印地语-英语上词错率 (Word Error Rate, WER, 越低越好 ↓) 为 22.0，在 ArzEn 阿拉伯语-英语上 WER 为 32.1 且端到端并未超过混合卷积-时延神经网络基线。主要代价是资源与基准缺失：私有数据限制复现，无统一评测框架使早期正向发现很少在新数据集上被重复。

**适用边界与深读导览：** 结论仅在同行评议端到端语码转换语音识别、检索截止 2025 年 2 月 27 日、依赖作者可提取描述的范围内成立，不覆盖非端到端混合系统细节，不支持跨数据集最优排名，不保证结论可迁移到未覆盖方言与低资源语言对。日语-英语约占 5% 但无公开专用语码转换数据集而依赖合成与私有数据，阿拉伯语虽有 8 个数据集但方言覆盖仍不完整。欲深究语言与数据集清单可查长文第 3 节与表 3，欲深究单语与多语、文本单元与解码等机制差异可查第 4 节，欲深究增强、翻译、零样本与 MER、词元错率等指标定义可查第 5 节，欲查阅分数据集汇总与挑战讨论可查第 6 节与第 7 节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语码切换让端到端识别在边界处频繁失配

ASR （自动语音识别） 已成为无障碍沟通与设备交互的重要入口。原文引用的 2024 年市场分析估计语音技术全球规模约为 20,000,000,000 美元，其中 ASR 占比超过 60%，分布于汽车、银行金融、医疗与零售等领域。与此同时，CS （语码切换） 指在一次会话或话语中交替使用两种或更多语言，在全球十分普遍。研究区分矩阵语与嵌入语，前者提供结构骨架，后者提供外来词或短语，并区分句间切换与句内切换，综述文献主要应对更困难的句内切换。

E2E （端到端） ASR 在本文中指以单一计算图与目标函数联合建模与训练声学、词典与语言建模成分的神经系统，原文强调这一统称背后仍有诸多实现差异。这类系统已在说话人、噪声与多语条件下取得显著进展，并常借助自监督学习利用无标注语音提升泛化。但 CS 仍具特殊难度，切换常发生在词内或短语边界，伴随发音同化、书写系统不一致与拼写变体，单语大规模资源难以直接覆盖切换点的声学与语言分布。

为厘清现状，作者提出 3 个研究问题，哪类语言对、建模与评测机制被尝试，当前最优水平如何，以及持续挑战是什么。与已有工作相比，Mustafa 等仅分析 24 篇 CS 论文且多早于本综述，Winata 等聚焦文本而非语音。本文限定端到端架构，检索 2014 年至 2025 年 2 月 27 日文献，先得到 378 篇，再保留发表于同行评议刊物并描述端到端系统的 127 篇，首篇端到端 CS 论文出现在 2018 年，超过半数纳入论文发表于 2022 年之后，因而更能反映当前主流技术。标注沿 4 个维度展开，问题与数据设置记录语言、数据集与可获取性，模型设计记录单语与多语建模、语码切换数据使用、文本单元、架构、预训练、语言模型、损失与解码，训练与评测记录增强、翻译与零样本及指标，性能记录每篇最优结果与对应模型。按贡献类型，建模 88 篇，新数据集 19 篇，数据增强 10 篇，新评测指标 3 篇，共享任务 2 篇，其他 6 篇。

综述的核心判断是资源与方法双重偏斜。统计显示可用集超过 38 个，覆盖 35 个不同语言对，但多数语言仅见于单一数据集，高资源单语数据丰富而 CS 标注稀缺且多为私有，驱动研究向少数已有公开集聚拢。约 60% 纳入论文使用额外单语数据，超过 3 分之一包含多语成分，约 33% 在某环节使用语种标识，约 45% 使用语言模型，约 30% 明确提及除贪婪以外的解码，约 30% 明确提及数据增强。训练与评测方法高度零散，缺乏一致基准与跨语言可比性，正向发现很少在新数据集上被重复验证。这意味着任何最优数字都只在特定语言对、数据集划分与指标口径下成立，脱离这些前提直接比较会失真，下文将沿筛选流程展开证据。

### 从 378 篇候选到 127 篇精读的筛选与标注流程

作者经 Semantic Scholar 应用编程接口检索与语码切换相关的 ASR 文献，查询覆盖 ASR 与语音识别及切换、混合等词形，时间跨度为 2014 年至 2025 年 2 月 27 日。初检得到 378 篇，剔除非同行评议与非端到端系统后保留 127 篇进入人工标注。这一收缩比例本身说明大量早期或混合系统工作与端到端主流路线并不直接可比，也为后文偏斜分析定下分母，全部清单见附录按 DOI 逐篇列出的年份、类型与语言对。

5 位标注者在统一讨论后逐篇通读并记录 4 个维度的属性。问题与数据维度记录语言对、训练与评测数据集及是否可获取，模型设计维度记录是否使用单语或多语成分、是否使用 CS 数据训练、文本单元、架构、是否使用 Whisper 等大规模预训练模型、是否外接语言模型、损失与解码策略，训练与评测维度记录数据增强、翻译与零样本评测及报告指标，性能维度记录每篇最优成绩与对应模型。下表先给出贡献类型的整体分布，可见建模研究占绝对多数。

| Type | Count |
| --- | --- |
| Modeling | 88 |
| New Dataset | 19 |
| Data Augmentation | 10 |
| New Evaluation Metric | 3 |
| Shared Task | 2 |
| Other | 6 |

上表显示建模类 88 篇占绝对多数，新数据集 19 篇次之，其余 4 类均为 10 篇或更少。6 类数字相加为 128 篇，与纳入总数 127 篇相差 1 篇，原文如此报告，存在字面算术出入，原文未解释，但不影响建模主导的总体判断。新数据集与数据增强合计不足 30%，说明资源建设与针对性增强仍少于模型结构探索，这与后文数据稀缺的讨论相互印证。

标注体系还支撑后文 4 路展开，语言与数据集梳理回答覆盖偏斜，建模选择梳理回答结构与训练范式差异，训练与评测梳理回答增强与指标有效性，最优模型汇总回答各流行数据集上的成绩与代价。理解这一分工有助于把握综述并非提出新模型，而是以可复核的编码将零散证据组织为路线图，任何跨论文比较都需回到相同语言对、相同划分与相同指标才能成立。

### 单语增强、多语共享与语言标识如何分担切换建模

约 60% 纳入论文在训练中使用了额外单语数据，其中半数所用 CS 语音超过 100 小时，说明单语资源仍是弥补切换数据不足的主要手段。另有超过 3 分之一论文引入多语成分，在同一架构内联合建模两种或更多语言，以共享声学与词汇规律并省去独立声学词典。两者并非互斥，最优系统约半数使用单语建模、半数使用多语建模，仅两套最优同时使用两者，表明不同语言对与数据条件下各有胜负。

#### 单语迁移与多语联合的各自代价

单语迁移的典型做法是先用大规模单语语料预训练再引入 CS 数据微调。例如 Wang 等提出的三阶段训练为普通话-英语双通道系统训练两个对称的语言相关编码器，再以前馈网络融合表示并依次用单语与 CS 语料调整。但 Shah 等指出这种关系并不对称，在单语模型上微调 CS 可能因灾难性遗忘损伤单语性能。他们提出无遗忘学习以知识蒸馏保留原模型预测，以及在有单语数据时最小化新旧输出分布的散度约束，均在单语与 CS 测试上优于直接微调。

多语建模的代表是 Seki 等的整体式多语多说话人系统，在解码中动态跟踪语言，无需独立语言相关模块即可处理句内切换，兼顾 CS 与单语性能。约 33% 论文在流程某处使用 LID （语言标识），位置包括以外部模块分流至专家编码器、以多任务损失加在注意力输出或隐状态、以帧级辅助任务逐帧预测。Shan 等发现加在注意力相关位置优于加在解码器隐状态，说明声学与对齐信息比解码器中的语言模型信息对语言判别更有用，而句首单标记更适合句间切换而非句内自发切换。

#### 文本单元、架构与外部知识的组合

文本单元上约 5% 论文使用跨语言共享集合，例如取多语言字符并集，简单但易混淆声学相近的不同符号且词表膨胀。Dhawan 等与 Sreeram 等基于声学相似合并印地语-英语音素目标，虽缩小集合却因同音异形导致 WER （词错误率） 上升。Li 等提出以 Unicode 字节作为固定且与语言无关的词表，避免新增语言时改动输出层。实践中普通话-英语几乎均用混合单元，中文用字符而英语用 BPE （字节对编码），兼顾两种书写粒度。架构上约 47% 为编码器-解码器，2020 年前以循环网络为主，之后多为 Transformer，另有约 17% 直接使用预训练模型。

预训练使用集中于 Whisper、Wav2Vec 2.0 与 XLS-R 3 类，方向包括面向低算力设备的门控低秩适配与蒸馏压缩、对南部非洲班图语、克丘亚语与孟加拉语等低资源语言的多语微调，以及拼接语言标记实现零样本 CS 检测的提示方法。解码策略多数论文未明确说明，明确非贪心者约 30%，其中约 70% 使用某种束搜索，Yue 等与 Ali 等还探索多图加权有限状态解码以在单语与双语路径间动态选择，后者以闭包支持句内切换。约 45% 论文使用外部语言模型经浅融合或重排序提升，其中约 20% 为 n 元文法，其余为循环或 Transformer 结构，子词语言模型结合合成文本效果最好。

### 增强、翻译与零样本评测如何应对数据稀缺

CS 本质上是低资源场景，切换语音规模小且语言对覆盖窄，因此约 30% 论文明确使用数据增强。最常用的是 SpecAugment 与变速扰动，以及语音合成补足切换样本。增强的目标不仅是扩量，还包括提升对噪声、语速与说话人的稳健性，但不同增强在不同架构与语言对上效果并不一致，Liang 等在 Conformer 上的对比显示合成与变速有益而音频编解码与变调可能有害，说明增强选择需经消融验证而非默认叠加。

#### 增强与翻译合成的适用边界

Sharma 等用合成印地语-英语 CS 语音并以混合正则增强缩小合成与真实分布差距，在私有数据上降低绝对 WER 达 5 个百分点。Du 等对比音频拼接、随机名词动词翻译与随机英文词插入后合成，三者叠加再加 SpecAugment 最好，但任一单项均不及单独使用 SpecAugment。Hussein 等提出语音拼贴，以能量归一拼接单语语料生成切换音频，Chi 等则从平行文本无监督生成切换文本。这些方法缓解了标注难，但合成韵律与真实自发切换仍有差距，增益能否跨语言迁移尚未系统验证。

另有 17 篇论文在流程中使用翻译，角色各不相同。Penagarikano 等用翻译扩充语言模型文本，Taguchi 等与 Kadaoui 等用翻译辅助评测，Yu 等与 Tazakka 等则用机器翻译生成平行句再经词对齐与替换，使合成分布贴近真实 CS 统计，再经多语语音合成转为音频。Yu 等在普通话-英语上取得 16% 的相对错误率下降，Tazakka 等将类似思路用于印度尼西亚语-英语半监督训练。这类方法的代价是依赖翻译与对齐质量，若合成偏差未被校正会直接传导至识别。

#### 零样本与评测口径的对应关系

零样本评测因 CS 数据稀缺而具吸引力，尤其借助 Whisper 等多语预训练模型。Peng 等发现拼接两种语言标记可提升 Whisper 的 CS 表现，尽管其训练并未显式支持组合标记。Ugan 等在德语-英语上零样本对比 Whisper 与 MMS，Whisper 最好而 MMS 高约 12%，进一步分析显示差距更多来自德语单语能力而非切换本身。Zhou 等以双单语数据存储的 kNN-CTC 适配实现中文-英语零样本，甚至超过参数量近 2 倍的小型 Whisper 变体。Yan 等则延迟边界决策，先以单语模块转写再由文本双语模块整合，以减轻早期误差传播。

评测指标上，WER （词错误率） 以词为单位计算替换、插入与删除占参考词数的比例，CER （字错误率） 以字符为单位，更适合中文、日语与泰语等无显式词边界的语言。MER （混合错误率） 对词语言用 WER、对字符语言用 CER 再综合，TER （词元错误率） 则统一按词元计，适用于中英混排。针对借词与书写差异，toWER （音译优化词错误率） 与 poWER （发音优化词错误率） 先转写或转音素再计 WER，PolyWER （多参考词错误率） 则在编辑距离中允许多参考，分别以 CER 阈值容忍拼写变体或以余弦阈值容忍同义翻译。方向均为越低越好，但跨指标与跨语言直接比较并无意义。

### 最优成绩高度分散且集中于少数语言与数据集

理解成绩需先明确可比前提。综述按是否可获取划分数据集，可获取指提供链接、可申请或被后续研究使用，约 77% 论文使用可获取集，其余为私有或未说明。语言对以 ISO-3 代码标记，嵌入语除特别说明均为英语。指标方向均为错误率越低越好，但 WER、CER、MER 与 TER 口径不同，跨语言对直接排序并无意义。训练规模、是否使用单语数据、是否为因果流式等原文多未统一报告，因此下述最优仅在各自数据集划分与指标下成立。

#### 论文增长与语言集中的像素证据

下图按年堆叠展示纳入论文数与前三语言对构成，并以两条累积曲线同步展示语言对与数据集种类的扩张。阅读时可先看柱高判断 2018 年至 2024 年总量增速，再看红色柱段与青色圆圈、黑色方块曲线的斜率对比，最后聚焦各年柱内红色、黄褐与青色比例以判断集中度是否缓解。

[![原论文 Figure 1：Total number of papers per year, and the number of papers on each of the top 3 language pairs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/dd01e85cbefc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/dd01e85cbefc/figure-1.png)

*论文图 1：按年堆叠的论文数量与前三语言对占比及累积语言对与数据集种类扩张趋势（原论文 Figure 1）。*

图中显示柱高从 2018 年约 7 篇增至 2024 年约 32 篇，2021 年后增速明显，红色点纹的普通话-英语在多数年份占柱体过半，仅 2018 年黄褐色的印地语-英语略高，2024 年青色点纹的阿拉伯语-英语显著增厚。青色圆圈的累积语言对从 2018 年约 10 种升至 2024 年约 35 种，黑色方块的累积数据集从约 2 个升至约 38 个并在末年反超，说明总量增长伴随种类扩张但仍高度集中于 3 对语言。

#### 各流行数据集的最优成绩与方法分化

原文完整 Table 4（本精简表未列出）汇总各流行数据集上原文报告的最优，普通话-英语的 SEAME 上 MER 为 14.2，ASRU 2019 上 MER 为 8.2，TALCS 上 MER 为 6.17，ASCEND 上 MER 为 17.86，MUCS 上印地语-英语 WER 为 22.0、孟加拉语-英语为 27.8，Mixat 上阿联酋阿拉伯语-英语 WER 为 24.8，迈阿密 Bangor 西班牙语-英语 WER 为 48.38，ESCWA 上 WER 为 37.7。架构以编码器-解码器含 Whisper 最常见，单语与多语各占约半数，仅两套最优兼用两者，语言模型、LID 与增强使用率均不高，且无一套最优依赖零样本，说明专用 CS 训练仍不可替代。

反例同样重要，ArzEn 上非端到端混合卷积与时延神经网络基线 WER 为 32.1，超过已探索的端到端模型，说明端到端并非在所有数据集上占优。原文未报告方差、置信区间与听测规模，神经代理指标与人工听测的对比亦缺失，多个数据集仅有单点最优而无跨架构消融，TALCS 虽最大却仅在约 4% 论文中使用，SEAME 约 24% 与 ASRU 2019 约 11% 的高频使用可能放大特定口音与朗读风格的偏差，选型时需谨慎外推。

### 数据偏斜与评测缺口决定工程选型的边界

数据稀缺是首要边界。高资源语言因已有 SEAME 与 ASRU 2019 等公开集与挑战赛而聚集约 76% 论文，其中普通话-英语独占约 55%，而多数语言仅出现在单一数据集中。SEAME 使用率约 24%，ASRU 2019 约 11%，TALCS 虽规模最大但使用率仅约 4%，说明资源体量并不直接决定采用率，社区习惯与划分可用性同样关键。新增资源仍围绕少数语言，日语-英语约 7 篇论文甚至无专用公开 CS 集而依赖 BTEC 平行语料合成，阿拉伯方言虽有 8 个数据集但方言覆盖仍不完整。这种偏斜意味着在无代表语言上直接套用最优超参数与增强组合缺乏依据，低资源选型应优先投入数据建设而非结构调参。

覆盖不均带来公平性风险。综述指出主流 ASR 已覆盖数百语言而 CS 研究仍困于小子集，且多忽略方言与口语变体，例如南非肥皂剧语料涉及祖鲁、科萨、塞索托与茨瓦纳等多语混合，但多数工作仍以标准语评估。阿拉伯语涉及埃及、阿联酋、现代标准、海湾、约旦、毛里塔尼亚、巴勒斯坦与突尼斯等方言，印度语系亦只部分覆盖。随着 ASR 进入无障碍、医疗与教育等关键场景，仅在标准普通话或标准阿拉伯语上验证的系统可能在边缘化社区的自发切换中失效，部署前需在目标方言与真实对话条件下复测，而非沿用论文中的朗读集成绩。

评测与可复现性是第二边界。不同书写系统带来分词与转写规范差异，标准 WER 以词为单位计算编辑距离除以词数，CER 则落到字符粒度，MER 对词型片段用 WER、对音节型片段用 CER，TER 按词元计分。toWER 先转写再计分，poWER 先做字音转换再计分，PolyWER 则允许转写变体与翻译近义的多参考比较，分别以字符错误率阈值与余弦相似阈值约束。上述新指标虽各有针对性，但有效性即一致性、可解释性与有意义性尚未充分论证。方法创新快而系统比较少，数据增强与架构的交互、跨语言对的稳健性很少被检验，早期正向发现很少在新集上重复，加之约 20% 以上私有数据不可得，复现时需核对划分、词表与外部语言模型是否一致，否则性能差距难以归因。

复现核对可分三件事，代码是否公开、权重是否提供下载、系统是否可直接运行，三者在本文综述层面均未统一提供，唯一事实来源是没有可验证的作者资源绑定，不应声称已开源。约 77% 论文使用可获取集，其余使用私有或未指明集，最优系统均未依赖零样本，凸显专用切换训练的必要。附录的价值在于列出全部语言对、数据集与 127 篇论文的 DOI 与类型，可作为选型起点。本文未提供试听页，不虚构听感。工程上建议先明确矩阵语与目标切换类型，再在可获取集上固定指标复现基线，最后小步引入单语预训练、帧级语种标识与合成增强并做消融，单语数据增长将持续快于语码切换标注，需分语言对检验稳健性，避免一次叠加多种改动。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率、帧长、步长、码率与前瞻延迟，综述覆盖语料时长从 2.0 小时至 1,127.9 小时不等，具体分布见正文数据集梳理
- **训练与评测数据**：训练与评测数据为纳入的 127 篇同行评议论文所用语料，覆盖 35 组语言对与 38 个以上数据集，主体为普通话-英语约 70 篇、印地语-英语 15 篇、阿拉伯语-英语 12 篇，常用 SEAME、ASRU 2019、TALCS、MUCS 与 ArzEn 等，按原文定义约 77% 归为可获取，仅指原文记录提供链接、可申请或被后续使用，不代表本次验证当前可用
- **算力与训练耗时**：原文未披露统一 GPU 与 TPU 型号、数量与训练耗时，综述未汇总算力开销，仅记录各原始论文的架构与训练策略差异
- **核心超参数与配置**：原文未披露统一优化器、学习率、批大小与损失权重，综述记录的维度包括 CTC、交叉熵、混合 CTC 与注意力损失，文本单元含字符、BPE、音素与字节，解码以贪心与束搜索为主
- **推理速度与部署开销**：原文未披露统一 RTF、延迟、吞吐与显存，个别工作提及蒸馏后体积减半与生成加速约 5 倍及低规格设备适配，但无可比的延迟与实时率汇总
- **开源产物与协议状态**：综述本身未发布代码、权重或统一数据包，本次未发现处于可用状态的作者资源绑定，不声称代码、模型或数据已开源或当前可用，数据集可及性仅沿用原文是否提供链接、可申请或被后续使用的判定
- **附录与补充材料要点**：附录列出语言对论文数与数据集对应、全部 127 篇论文的 DOI、年份、类型、数据集与语言对，以及数据集与评测指标全表，讨论部分指出数据稀缺、覆盖偏斜、评测有效性与可复现性四类挑战

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 6.1/10 | 技术严谨 5.4/10 | 实验充分 6.4/10 | 清晰度 6.6/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 2.0/10
- 排名：前50% | 文档类型：综述
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.768`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.768/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.768.pdf)
- DOI：`10.18653/v1/2026.lrec-1.768`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：限定端到端范围对2014至2025年2月27日检索的127篇做全量人工标注，相对既有仅24篇综述形成明显增量。

- 核心优势：分数据集汇总原文最优并特意保留ArzEn非端到端更优负结果行，避免只呈现正向进展且明确跨集不可比。

- 核心优势：公开检索式、时间窗与四维18属性定义，覆盖35个语言对与38个以上数据集使分布可核对。

- 主要短板：仅依赖单一学术接口与英文检索式可能遗漏非英文或非索引工作，且每篇仅1人标注而无一致性统计。

- 主要短板：约23%数据集为私有或未指明，最优汇总表混合不同划分与指标定义因而不可比，公平控制不足。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
