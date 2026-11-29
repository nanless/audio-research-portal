---
title: "ViMedCSS: A Vietnamese Medical Code-Switching Speech Dataset & Benchmark"
date: 2026-11-28
draft: false
description: "针对越南语句中嵌入英语医学术语导致错误集中的问题，论文构建每句至少含一处混码的 34.57 小时语料 ViMedCSS 并系统比较解码偏置与参数适配，发现语言标识引导的注意力引导在 PhoWhisper-small 上整体与混码指标最优，但困难集混码错误率仍超 57 % 且依赖已知词表。"
tags: ["基准测试", "数据集", "数据集构建", "代码转换", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "越南语医疗混码语音识别的基准构建与适配策略比较"
paper_digest_original_title: "ViMedCSS: A Vietnamese Medical Code-Switching Speech Dataset & Benchmark"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.445"
paper_digest_workbench_source_sha256: "2761826ccce9d3b1cbe828361d16d32e15581d5e690833d1b554f23c6990606c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.445/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.445.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对越南语句中嵌入英语医学术语导致错误集中的问题，论文构建每句至少含一处混码的 34.57 小时语料 ViMedCSS 并系统比较解码偏置与参数适配，发现语言标识引导的注意力引导在 PhoWhisper-small 上整体与混码指标最优，但困难集混码错误率仍超 57 % 且依赖已知词表。"
paper_digest_reader_sections: [{"heading":"越南语诊疗语音中英语术语嵌入为何同时考验整体与局部准确率","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从医学词典查询到成品语料的八步构建流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五类主题分布与困难切分共同界定的泛化检验口径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"整体准确率与嵌入片段准确率的分化及适配方法的实际收益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"初始化选择与主题差异揭示的归因边界","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复用该基准的前提代价与尚未验证的临床部署条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Engineering and Computer Science, VinUniversity, Vietnam","Center for AI Research, VinUniversity, Vietnam"],"name":"Tung X. Nguyen"},{"affiliations":["College of Engineering and Computer Science, VinUniversity, Vietnam","University of Technology Sydney, Australia"],"name":"Nhu Vo"},{"affiliations":["College of Engineering and Computer Science, VinUniversity, Vietnam","Center for AI Research, VinUniversity, Vietnam"],"name":"Giang-Son Nguyen"},{"affiliations":["College of Health Sciences, VinUniversity, Vietnam"],"name":"Duy Mai Hoang"},{"affiliations":["College of Health Sciences, VinUniversity, Vietnam"],"name":"Chien Dinh Huynh"},{"affiliations":["University of Technology Sydney, Australia"],"name":"Iñigo Jauregi Unanue"},{"affiliations":["University of Technology Sydney, Australia"],"name":"Massimo Piccardi"},{"affiliations":["College of Engineering and Computer Science, VinUniversity, Vietnam"],"name":"Wray Buntine"},{"affiliations":["College of Engineering and Computer Science, VinUniversity, Vietnam","Center for AI Research, VinUniversity, Vietnam"],"name":"Dung D. Le"}]
paper_digest_abstract_sha256: "c2c5babbed30a0985ec481227b29373493ca62e2a5930f4a9ed248ffb8123bd8"
paper_digest_sidecars: {"citation.bib":{"sha256":"0bf0934ca88976da033ae97155ad098d01a3532562587bd66193e8fd6329c3c2","url":"/audio-research-portal/client/papers/2026-11-28/conference-15f68d48abd96032ecc01521/citation.bib"},"citation.json":{"sha256":"1d3f47abf7c6b9b0f8cc65ccfc6dbd4f21d7ede4ff4436c331fd22dedac43051","url":"/audio-research-portal/client/papers/2026-11-28/conference-15f68d48abd96032ecc01521/citation.json"},"citation.ris":{"sha256":"d75e2d0e51f3a8438020f27bd61cddeda26f5bbd41a325874f9aef53c75bf61b","url":"/audio-research-portal/client/papers/2026-11-28/conference-15f68d48abd96032ecc01521/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"833f33667555f3c6e3cd8943fd461c251f1a49ecd0ea1a85fb879be734f5ea52","url":"/audio-research-portal/client/papers/2026-11-28/conference-15f68d48abd96032ecc01521/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.445"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.445"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.445"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.445/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.445.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "27e189175ed244963d91447a5c274bfafb91e481d2127f07ecfe8a90119aa258"
paper_digest_api_reader_plan_sha256: "8e1182f87c307b77240741493a5a29e672aa2fbe0a490abbf17404e6637f790a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e9a1db3e9c725aa2d9e5d8b723c23a7aef6f59cc6fdd7cf963b4278ed1158ba4"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ce505863b17c66d6683c1fdc11763a530dd63772c651c15d36df83a46c6420af"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2737bf5b733aeac755587528bf839c6ac78ac50aeb579bda4ad6cc6cbcaffa3b"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "306d18a22da13cbf6a91da9d24e3c58e39c28f85189cfb2a2d452f604ebc3424"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.code-switching","label":"代码转换"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 越南语医疗混码语音识别的基准构建与适配策略比较

> 英文题目：*ViMedCSS: A Vietnamese Medical Code-Switching Speech Dataset & Benchmark*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.445`
> DOI：`10.18653/v1/2026.lrec-1.445`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.445/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.445.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.6/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Tung X. Nguyen：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam
- Nhu Vo：College of Engineering and Computer Science, VinUniversity, Vietnam；University of Technology Sydney, Australia
- Giang-Son Nguyen：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam
- Duy Mai Hoang：College of Health Sciences, VinUniversity, Vietnam
- Chien Dinh Huynh：College of Health Sciences, VinUniversity, Vietnam
- Iñigo Jauregi Unanue：University of Technology Sydney, Australia
- Massimo Piccardi：University of Technology Sydney, Australia
- Wray Buntine：College of Engineering and Computer Science, VinUniversity, Vietnam
- Dung D. Le：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam

## 📌 核心摘要

**问题与瓶颈：** 越南语医疗沟通常以越南语为矩阵语，在句内嵌入英语药名、操作与生物标志物等术语，形成代码转换 (code-switching, CS) 语音。输入为 3-29 s 的连续语音，输出为保留越南语上下文并正确转写英语嵌入片段的文本，错误集中在嵌入岛上。越南语优化模型熟悉矩阵语的语音与风格，句级误差较低，却易错过英语片段；多语言大模型见过更多英语，嵌入片段识别较好，矩阵语句级误差又偏高。现有越南语医疗与多语言评测均未分离总体精度与代码转换片段精度，也缺乏对解码期术语偏置与面向代码转换的适配孰优孰劣的系统比较。误识药名与操作会污染病历与教学材料，因而需要带语言标记与难度分级的公开基准。

**核心思路与方法架构：** 与最接近的通用越南语评测相比，增量是构建每句至少含 1 个医学代码转换术语的 ViMedCSS，并以保留集与 Hard 稀有术语集分离总体与片段精度，同时在同一越南语骨干上对比偏置与适配。构建从 VinUniversity 英越医学词典 Meddict 的 64,232 个条目筛选出 3,203 个在越南语中保留英语或外来词形的术语，以其为查询检索 13,000 余个 YouTube 医学视频并用大语言模型核验越南语标题与医学领域，累计处理 700 余小时音频。每段音频由 Gemini 2.5 Pro 生成带起止时间的转写与候选代码转换句，再经语义过滤去除非越南语或非医学内容，并统一正字法与大小写，最后以 Levenshtein 距离将检测片段对齐到规范词典条目，保留约 34.57 小时、16,576 条、889 个不同术语。语料切分为 3-29 s 话语并做人工对齐抽查，按医学科学、病理与病原体、治疗、营养与诊断 5 个主题划分，再分为训练、验证、测试与仅含出现 1-2 次术语的 Hard 集，用词错率 (Word Error Rate, WER ↓)、字错率 (Character Error Rate, CER ↓)、代码转换区词错率 (code-switched WER, CS-WER ↓) 与非代码转换区词错率 (non-CS WER, N-WER ↓) 联合评测。评测固定 PhoWhisper-Small 为适配骨干，对比解码期动态词表 (Dynamic Vocabulary, DV) 与排序选择 (Rank and Selection, RS)、解码后自适应归一化 (Adaptive Normalization for Code-Switching, AdaCS)、低秩适配 (Low-Rank Adaptation, LoRA) 与语言标识引导的注意力引导 (Attention Guide, AG) 及其组合，偏置词表取自对应划分内的术语。

**关键实验与核心代价：** 在混合测试集上，PhoWhisper-Small 经 AG 微调后 WER ↓ 从 36.31 变为 23.67，CS-WER ↓ 从 62.55 变为 19.50，CER ↓ 从 22.64 变为 14.73，均低于同表同列的冻结模型、DV、RS、AdaCS、LoRA 及其组合。同一方法在 Hard 集上 WER ↓ 从 46.27 变为 33.73，CS-WER ↓ 从 66.01 变为 57.29，仍为该表 Hard 集 WER 最低行，但 Hard 集代码转换片段误差仍高，显示稀有术语泛化有限。LoRA 为次优适配，测试集 WER ↓ 从 36.31 变为 27.13，CS-WER ↓ 从 62.55 变为 30.26，而 DV 与 RS 相对冻结模型仅有微小变化，AdaCS 单用时测试集 CS-WER ↓ 从 62.55 变为 32.91，但 WER ↓ 从 36.31 变为 39.40 且 CER ↓ 从 22.64 变为 28.62，呈现以句级精度换取片段精度的代价。跨骨干对比显示，PhoWhisper-Small 经 LoRA 与 AG 后的测试集总体与片段指标均优于同样适配的 Whisper-Small，例如 LoRA 下测试集 WER ↓ 为 27.13 对 39.96，CS-WER ↓ 为 30.26 对 33.24，AG 下测试集 WER ↓ 为 23.67 对 24.54，CS-WER ↓ 为 19.50 对 20.86。零样本层面，小规模越南语优化降低句级误差，如测试集 WER ↓ 为 wav2vec2-base-vi 的 44.74 对 MMS 的 58.30，PhoWhisper-Small 的 36.31 对 Whisper-Small 的 50.03，而大容量行按原文提取出现 CER ↓ 高于 WER ↓ 等情况，原文如此报告，存在字面算术出入，原文未解释，此处对该部分仅转述文字趋势而不作最优断言。主题细分中，治疗类冻结 CS-WER ↓ 为 73.74，经 AG 变为 27.44，营养类从 53.82 变为 13.85，各主题均以 AG 最低，LoRA 紧随，但医学科学类经 AG 仍为 34.28，诊断类为 44.40，仍为跨主题难点。该工作未报告显著性检验与置信区间，也未使用人工主观听测，这对词错率类客观指标是常规做法，但限制了对微小差距稳健性的判断。

**适用边界与深读导览：** 结论成立于越南语矩阵加英语医学术语的 YouTube 讲座与科普式语音，每句至少含 1 个词典术语且时长 3-29 s，偏置词表取自分划分术语，难以直接推广到自发医患对话、其他语对或涉隐私的临床录音。推理与部署成本、采样率与实时性原文未披露，稀有术语与诊断类长尾仍误差偏高，不宜视为临床可直接部署的转写方案。需深究流水线提示词与 Levenshtein 对齐可查方法章节，需核对消融与跨主题数值可查实验章节的微调表与主题表。

## 🔗 开源与复现资源

- 论文所列链接：<https://meddict-vinuni.com/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 越南语诊疗语音中英语术语嵌入为何同时考验整体与局部准确率

越南语医疗交流常在流利越南语句子内部直接嵌入英语临床词，例如药物名、操作名与生物标志物。论文给出 peptide、protit、quercetin、prostan 与 leukotriene 等实例，单句可含一处至三处嵌入。这种混码并非偶发点缀，而是查房、授课与患者教育中的常规表达。一旦转写系统误认关键药名或解剖结构，临床记录、用药执行与教学材料都会出现偏差，因此可靠转写具有公共卫生意义。

识别任务的输入为 3 s 至 29 s 的连续语音，输出为保留越英混排的完整文字。评测同时报告整体词错率 WER 与字错率 CER，以及仅统计嵌入片段的 CS-WER 与仅统计非嵌入部分的 N-WER，箭头向下表示越低越好。前者反映矩阵语言的流畅度，后者分离出英语孤岛的识别难度。困难切分进一步只收录全库出现一至两次的稀有术语，用于检验对未见词的泛化。

已有路线呈现稳定分化。多语预训练的 Whisper 与 MMS 见过大量英语，有利于捕捉嵌入孤岛，却对越南语发音与风格建模不足。越南语优化的 PhoWhisper、wav2vec2-base-vi 与 VietASR 则相反，整体语句更准，但嵌入片段易错。解码结构也构成差异，编码器解码器与 CTC 在长尾实体上各有短板。隐私限制使公开医疗语音稀缺，既有 VietMed 与 MultiMed-ST 均未围绕混码术语与解码期词表偏置建立系统评测。

为此论文构建越南语医疗混码语音数据集 ViMedCSS，保证 16,576 条语句中每一句至少含一处来自双语词典的医学混码词，覆盖 5 个主题，总时长 34.57 小时，并设 658 条困难集隔离稀有词。作者先给出多类系统的零样本对照，再以 PhoWhisper-small 为统一骨干，比较动态词表、排序筛选、后处理归一化、低秩适配与语言标识引导的注意力引导等互补路线，给出领域适配的实践排序。

### 从医学词典查询到成品语料的八步构建流程

与既有越南语医疗语音资源相比，该工作的实质增量不在模型结构，而在评测口径。VietMed 提供标注与大量无标注医疗音频及基线流程，MultiMed-ST 侧重多语医疗语音翻译并附带观察混码现象，MedEV 为越南语英语医疗平行文本。ViMedCSS 首次强制每句含混码医学术语，并统一规范拼写、连字符与大小写变体，使解码期词表偏置与语言标识适配可在同一基准上比较。词典源为 VinUniversity 构建的 Meddict，共 64,232 条，筛选出 3,203 条在越南语使用中保留英语表层的混码词作为查询。

下面的流程示意完整呈现了 8 个处理环节与两次过滤的先后关系，建议先沿顶部箭头从词典查询看到原始音频池，再顺右侧折返看到转写抽取与匹配校对，最终落到左下成品库。重点区分声学过滤去除无声噪声与语义过滤去除非医学语句的不同位置，以及编辑距离匹配在规范词形中的作用。

[![原论文 Figure 1：Dataset construction pipeline for Vietnamese medical code-switching.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/23b0642c30fe/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/23b0642c30fe/figure-1.png)

*论文图 1：医学混码语料构建流程示意，从词典查询经视频检索与两轮过滤到人工校对成品（原论文 Figure 1）。*

像素显示顶部自左向右为粉红圆柱查询库、浅黄矩形视频检索、粉红圆柱原始音频、浅黄矩形声学过滤，随后箭头向下折返至右侧大块浅黄矩形，大语言模型完成转写加时间戳并抽取混码句与混码词。底部自右向左依次为语义过滤、编辑距离匹配、切分加人工抽查，最终回到左下粉红圆柱成品库。全图共 8 个方块与两个存储柱，箭头呈 U 形回绕，颜色与形状区分存储与计算。

原文未披露采样率、帧长步长、通道数、特征维度与码率，无法给出张量形状与帧率变化，此处仅追踪逻辑形态作为教学例子。设 1 秒含 peptide 的越南语语音为原始长音频中的一片段，先经声学过滤保留有声部分，再由大语言模型切分为约 5 s 至 15 s 的句子并输出包含起止时间与混码词表的结构化文本，接着经语义过滤剔除非越南语或非医学句，经规范化与编辑距离映射到标准词典形，最后切为 3 s 至 29 s 语句并接受人工对齐抽查。

检索阶段爬取超过 13,000 个越南语标题的医学视频，先剔除纯音乐或无语音，再用 Gemini 2.5 Pro 处理超过 700 小时音频，最终保留约 34 小时有效混码数据。主题分配由大语言模型自动完成并经人工核查，500 条抽查的转写一致性 κ = 0.65，属较强一致。针对边界错位，流程追加时间戳平滑与对齐修正，之后才进入下游切分。

### 五类主题分布与困难切分共同界定的泛化检验口径

语料的主题偏斜刻意贴近真实使用，医学科学占约一半，病理与病原体次之，其余为治疗、营养与诊断。词频呈典型长尾，889 个不同混码词中 160 个仅出现一次，占比 18.0 %，435 个至多出现五次，占比 48.9 %，207 个至少出现二十次，占比 23.3 %。这种分布同时考验高频术语的稳定识别与低频术语的泛化，困难集进一步将稀有词隔离，避免训练泄露。

#### 主题时长与语句数量的偏斜构成

下表列出 5 个主题各自的总时长与语句数，建议先确认医学科学与病理两类构成主体，再看治疗、营养与诊断 3 类虽体量较小但覆盖操作与生活方式内容。这种偏斜并非随机，而是刻意贴近真实使用，有助于理解广度覆盖与聚焦内容的搭配意图，以及后续跨主题比较的基准，阅读时可同步核对时长与条数的比例是否一致。

| Topics | Duration | # Utterances |
| --- | --- | --- |
| Medical Sciences | 16.33 h | 7,477 |
| Pathology & Pathogens | 10.27 h | 4,937 |
| Treatments | 3.82 h | 1,976 |
| Nutrition | 2.14 h | 1,155 |
| Diagnostics | 2.02 h | 1,031 |

医学科学以 16.33 h 与 7,477 条居首，病理与病原体以 10.27 h 与 4,937 条次之，两者合计已超全库 70%。治疗、营养与诊断分别贡献 3.82 h、2.14 h 与 2.02 h，对应 1,976 条、1,155 条与 1,031 条。分项语句数求和为 16,576 条，与报告总量一致，分项时长求和为 34.58 h，与报告 34.57 h 相差 0.01 h，应为四舍五入所致。

#### 训练验证测试与困难集的隔离方式

下表给出训练、验证、测试与困难集的时长、语句数与混码词种类数，阅读时注意困难集的词表与前三者完全不重叠，且剩余池按约 8 比 1 比 1 划分并保持说话人与主题多样性。理解这种隔离方式是公平性核查的关键，可判断稀有词检验是否真正避免泄露，以及各切分的词表规模是否足以支撑偏置解码。

| Split | Duration | # Utterances | CS terms |
| --- | --- | --- | --- |
| Train | 24.31 h | 11,833 | 610 |
| Dev | 3.56 h | 1,714 | 523 |
| Test | 3.38 h | 1,615 | 509 |
| Hard | 1.38 h | 658 | 338 |

训练集为 24.31 h 与 11,833 条，验证集为 3.56 h 与 1,714 条，测试集为 3.38 h 与 1,615 条，困难集为 1.38 h 与 658 条。四者语句数求和为 15,820 条，时长求和为 32.63 h，均少于报告总量 16,576 条与 34.57 h，原文如此报告，存在字面算术出入，原文未解释。困难集含 338 种稀有术语，且其全部出现均从训练验证测试中移除，确保对未见词的检验不泄露。

### 整体准确率与嵌入片段准确率的分化及适配方法的实际收益

评测在混合测试集与困难集上分别计算整体 WER、CER 与分离指标 CS-WER、N-WER，方向均为越低越好。测试集反映常见混码的常规难度，困难集只含稀有未见术语，用于诊断泛化。零样本对照显示越南语优化系统整体更准，VietASR 在语句级最强，PhoWhisper-Large 在大容量组字错率最低，而 Whisper-Large-v3 在嵌入片段上最低。需要明确的前提是，本文未安排人工听测，也未给出方差或置信区间，所有结论均基于单次客观错率比较。偏置词表按对应切分内出现的混码医学术语构建，解码该切分时使用切分一致的词表。

#### 语句时长分布与批量效率的公平性背景

下面的时长直方图展示了全库语句长度的分布形态与集中区间，阅读时先看横轴秒数与纵轴频数的含义，再比较红色平均线与蓝色中位线的位置，最后注意右侧长尾延伸至 29 s 的稀疏部分。理解该分布有助于判断测试集是否被极长句主导，以及困难集时长是否可比，避免将时长偏差误读为方法增益。

[![原论文 Figure 2：Histogram of utterance durations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/23b0642c30fe/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/23b0642c30fe/figure-2.png)

*论文图 2：语句时长直方图，多数集中在 5 s 至 10 s，平均 7.5 s 略高于中位 7.0 s（原论文 Figure 2）。*

像素显示横轴为 Duration 秒数，从 3 至 30，纵轴为 Frequency，浅蓝柱呈单峰右偏。峰值在 6 s 附近超过 2,100 条，5 s 至 8 s 为最密集区间，12 s 以后频数快速下降，15 s 以后仅剩数百条以下，20 s 至 29 s 几乎为零星个位数。右上图例标明红色虚线为平均 7.5 s，蓝色虚线为中位 7.0 s，平均略高于中位，与正文描述一致。多数语句低于约 12 s，有助于减少填充，该形态不支持极长句主导评测的担忧。

#### 参数适配与解码端偏置的效果分化

下表以 PhoWhisper-small 为统一骨干，比较冻结模型、动态词表、排序筛选、自适应归一化、低秩适配、注意力引导及其混合在测试集与困难集上的 8 个指标。阅读时先看冻结行作为参照，再对比解码端偏置两行的小幅变化，最后聚焦低秩适配与注意力引导两组的大幅下降，体会参数更新与仅改解码的差异。

| Methods | WER ↓ | CER ↓ | Test Set CS-WER ↓ | N-WER ↓ | WER ↓ | Hard Set CER ↓ | Hard Set CS-WER ↓ | N-WER ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frozen | 36.31 | 22.64 | 62.55 | 37.59 | 46.27 | 28.11 | 66.01 | 48.13 |
| DV | 36.29 | 22.63 | 62.46 | 37.57 | 46.07 | 27.95 | 66.01 | 47.94 |
| RS | 35.60 | 23.68 | 60.07 | 36.54 | 43.89 | 29.64 | 61.52 | 45.10 |
| AdaCS | 39.40 | 28.62 | 32.91 | 34.49 | 50.29 | 37.23 | 67.43 | 48.12 |
| LoRA | 27.13 | 18.01 | 30.26 | 27.90 | 37.27 | 24.55 | 60.71 | 38.69 |
| LoRA + AdaCS | 30.85 | 19.52 | 30.14 | 27.90 | 40.93 | 26.90 | 60.92 | 38.81 |
| AG | 23.67 | 14.73 | 19.50 | 24.40 | 33.73 | 21.48 | 57.29 | 34.80 |
| AG + AdaCS | 25.82 | 15.52 | 20.86 | 25.19 | 35.00 | 22.21 | 57.29 | 34.88 |

注意力引导在该展示表的 8 个指标列上均为最低或并列最低，测试集 WER 为 23.67 %，CS-WER 为 19.50 %，困难集 WER 为 33.73 %，CS-WER 为 57.29 %。低秩适配次之，测试集 WER 为 27.13 %，CS-WER 为 30.26 %。动态词表与排序筛选相对冻结仅小幅波动，排序筛选测试集 CS-WER 为 60.07 %，仍远高于适配方法。自适应归一化单独使用时测试集 CS-WER 降至 32.91 %，但整体 WER 升至 39.40 %，呈现典型精度与召回权衡。与适配叠加后整体回落，困难集 CS-WER 仍在 57 % 以上，说明稀有词泛化远未解决。

### 初始化选择与主题差异揭示的归因边界

#### 多语与越南语初始化在相同适配下的差距

下表固定适配方法为低秩适配与注意力引导，比较多语 Whisper-small 与越南语优化 PhoWhisper-small 两种初始化在测试集与困难集上的表现。阅读时先看未适配两行的起点差异，再看低秩适配后的收窄幅度，最后看注意力引导是否进一步拉开差距，并特别留意困难集混码列是否存在例外。

| Methods | WER ↓ | CER ↓ | Test Set CS-WER ↓ | N-WER ↓ | WER ↓ | Hard Set CER ↓ | Hard Set CS-WER ↓ | N-WER ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Whisper-Small | 50.03 | 34.34 | 61.25 | 51.35 | 69.20 | 44.72 | 66.75 | 71.81 |
| PhoWhisper-Small | 36.31 | 22.64 | 62.55 | 37.59 | 46.27 | 28.11 | 66.01 | 48.13 |
| Whisper-Small (LoRA) | 39.96 | 26.41 | 33.24 | 41.35 | 46.31 | 31.91 | 60.92 | 47.78 |
| PhoWhisper-Small (LoRA) | 27.13 | 18.01 | 30.26 | 27.90 | 37.27 | 24.55 | 60.71 | 38.69 |
| Whisper-Small (AG) | 24.54 | 15.05 | 20.86 | 25.23 | 35.26 | 22.07 | 56.84 | 36.36 |
| PhoWhisper-Small (AG) | 23.67 | 14.73 | 19.50 | 24.40 | 33.73 | 21.48 | 57.29 | 34.80 |

PhoWhisper-small 起点整体更优，测试集 WER 为 36.31 %，低于 Whisper-small 的 50.03 %，但测试集 CS-WER 为 62.55 %，略高于后者的 61.25 %。经低秩适配后，前者测试集 CS-WER 降至 30.26 %，降幅约一半，后者降至 33.24 %。注意力引导进一步将两者测试集 WER 分别压至 23.67 % 与 24.54 %，CS-WER 分别为 19.50 % 与 20.86 %。例外出现在困难集混码列，Whisper-small 加注意力引导为 56.84 %，略优于 PhoWhisper-small 加注意力引导的 57.29 %，其余 7 列仍由后者领先，说明越南语骨干整体更强但并未包揽全部。

#### 主题切分的混码错误率变化

下表按 5 个主题拆分混码错误率，比较冻结、低秩适配与注意力引导三态。阅读时先看冻结列中治疗类高达 73.74 % 的峰值与营养类 53.82 % 的谷值，再看适配后峰值位置是否迁移，最后确认注意力引导是否在每一主题均领先，以判断跨主题差距是否真正收窄。

| Topics | Frozen | LoRA | AG |
| --- | --- | --- | --- |
| Medical Sciences | 68.17 | 41.28 | 34.28 |
| Pathology & Pathogens | 63.86 | 37.07 | 26.92 |
| Treatments | 73.74 | 34.30 | 27.44 |
| Nutrition | 53.82 | 16.92 | 13.85 |
| Diagnostics | 54.07 | 52.01 | 44.40 |

适配带来一致增益，治疗类从冻结 73.74 % 降至低秩 34.30 % 与注意力引导 27.44 %，不再为最差。营养类始终最易，冻结 53.82 % 降至 13.85 %。医学科学体量最大且内容庞杂，适配后仍为 34.28 %，高于病理类的 26.92 %。诊断类改善最小，从 54.07 % 仅降至 44.40 %，明显落后于中部组。注意力引导在 5 个主题均最低，低秩适配紧随其后，说明参数适配大幅收窄跨主题差距，但广谱科学与诊断流程仍对模型构成压力。

### 复用该基准的前提代价与尚未验证的临床部署条件

该基准强制每句至少含一处混码医学术语，天然排除无混码的日常问诊与纯越南语查房，因此结论不直接外推至通用医疗转写。主题偏斜贴近真实但医学科学与病理占比超 70%，诊断类仅 2.02 h，跨科室公平性仍需加权解读。困难集以全库一至两次的词形定义稀有，未考虑发音变体与缩写扩张，实际未见词可能更难。评测将整句准确率与混码片段准确率分开报告，稀有词泛化另立困难集检验，避免以单一指标掩盖嵌入孤岛失误。

语音来源为公开医学视频的讲座式表达，与诊室近场对话、远场拾音、口音差异及背景噪声存在距离，原文未做噪声鲁棒或远场评测。构建过程从 64,232 条词典中筛出 3,203 个混码词，以此检索 13,000 余段视频并转写 700 余小时，最终保留 34 小时以上有效语音，切分为 3 秒至 29 秒语句并经人工对齐核查。抽检 500 条的一致性系数为 0.65，边界误差已用平滑校正缓解，但远场与噪声条件仍未覆盖。偏置词表依赖对应切分内已知术语构建，真实部署需先检索候选词，检索错误会侵蚀解码增益，而论文未报告检索失败情形。

复现需区分三件事，数据集在正文给出 Hugging Face 路径，但本次未收到可用性确认，不宜写成已验证可下载。Meddict 词典受知识产权证书保护，仅限学术与医疗用途，第三方链接本次未能确认可达。模型代码、训练脚本与权重是否开源，原文未披露，系统不可直接运行。超参如优化器、学习率与批量大小亦未披露，仅知统一骨干为 PhoWhisper-small 及四族适配思路，严格复现需自行补齐缺失配置。

选型上若重整体语句准确率，优先越南语优化骨干叠加语言标识引导的注意力引导，若重嵌入孤岛且算力允许，可考虑大容量多语模型对照。四族分工上，动态词表在推理时将偏置词作单记号注入，排序筛选只前送最相关若干项，语言标识引导挑选并引导注意力头，低秩适配只调少量参数。解码端动态词表与排序筛选增益有限，仅作补充，后处理归一化需与适配叠加以挽回整体精度。数据来自公开视频且声明不含患者隐私，研究仅限科研用途，使用时仍应遵守平台许可与机构授权，避免将讲座语音误作临床级可靠性证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、通道数与码率等信号规格，已披露语句时长范围 3 s 至 29 s，平均 7.5 s，中位 7.0 s，总时长 34.57 小时，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：ViMedCSS 越南语医疗混码语音 16,576 条约 34.57 小时，覆盖 5 个医学主题，每句至少一处混码词，共 889 种不同术语，划分为训练 11,833 条、验证 1,714 条、测试 1,615 条与困难集 658 条，困难集词表与前三者不重叠
- **算力与训练耗时**：原文未披露 GPU 型号数量、训练步数与耗时等算力配置
- **核心超参数与配置**：统一骨干为 PhoWhisper-small，对比动态词表、排序筛选、自适应归一化、低秩适配与注意力引导及其混合，原文未披露优化器、学习率、批量大小与适配秩数等具体超参
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存占用与参数量等推理开销
- **开源产物与协议状态**：正文给出 Hugging Face 数据集路径与 Meddict 词典站点，Meddict 受知识产权证书保护仅限学术与医疗用途，本次未确认链接可达，代码与权重是否开源原文未说明，系统不可直接运行
- **附录与补充材料要点**：原文未披露附录证明，许可限制为 Meddict 证书编号 3365/2024/QTG，失效案例体现为困难集混码错误率仍超 57 % 与诊断主题改善有限

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.6/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.445`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.445/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.445.pdf)
- DOI：`10.18653/v1/2026.lrec-1.445`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：Hard集将其稀有术语全部出现从其余划分移除以防泄漏并保持说话人与主题多样性，泄漏控制扎实。

- 核心优势：同一骨干上对比冻结DV RS AdaCS LoRA AG及其混合并跨骨干与跨主题验证，基线代表性较强。

- 核心优势：每句至少含1个医学代码转换术语的34.57小时16576条语料分离总体与片段精度并设Hard稀有集。

- 主要短板：划分合计32.63小时15820条少于总量34.57小时16576条且大容量行CER高于WER原文未解释。

- 主要短板：解码期偏置词表取自对应划分内术语致测试解码可见测试术语属乐观非开放词表场景。

- 主要短板：仅500条分层抽查约1小时且Cohen kappa为0.65余下33余小时依赖大模型转写标注质量受限。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
