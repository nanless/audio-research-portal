---
title: "MRMAD: A Multi-Round Multi-Audio Benchmark for Evaluating Acoustic Degradation Perception in Large Audio-Language Models"
date: 2026-12-01
draft: false
description: "MRMAD 以 8,400 道多轮多音频选择题考查模型对九种退化的识别、比较与排序，发现最强闭源 Gemini 3.1 Pro 仍明显低于人类且多数开源接近猜测，诊断指向参考利用不足与音频令牌退化信息丢失。"
tags: ["基准测试", "数据集", "基准设计", "音频质量评估"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多轮多音频基准揭示音频语言模型音质退化感知短板"
paper_digest_original_title: "MRMAD: A Multi-Round Multi-Audio Benchmark for Evaluating Acoustic Degradation Perception in Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2196"
paper_digest_workbench_source_sha256: "430c7582893e40d9a485f38be3a072655bf0659d286c82f43438b3d0437657a0"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2196/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2196.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频质量评估"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "MRMAD 以 8,400 道多轮多音频选择题考查模型对九种退化的识别、比较与排序，发现最强闭源 Gemini 3.1 Pro 仍明显低于人类且多数开源接近猜测，诊断指向参考利用不足与音频令牌退化信息丢失。"
paper_digest_reader_sections: [{"heading":"低层音质退化感知为何成为音频语言模型盲区","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三域九退化三任务的基准版图与构建流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"九种退化模拟与三级严重度控制如何保证可感知可比较","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"18 个模型评测显示闭源大幅领先但远未达到人类水平","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"参考音频利用不足与音频令牌退化信息丢失的诊断证据","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立边界与复现部署时需要注意的前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Northeastern University","Bose Corporation"],"name":"Yize Li"},{"affiliations":["Stony Brook University"],"name":"Ningyuan Yang"},{"affiliations":["Bose Corporation"],"name":"Sile Yin"},{"affiliations":["Bose Corporation"],"name":"Sindhuja Thogarrati"},{"affiliations":["Bose Corporation"],"name":"Sung-En Chang"},{"affiliations":["Stony Brook University"],"name":"Andrew C. Singer"},{"affiliations":["Northeastern University"],"name":"Xue Lin"},{"affiliations":["Bose Corporation"],"name":"Chuan-Che Huang"},{"affiliations":["Bose Corporation"],"name":"Shuo Zhang"}]
paper_digest_abstract_sha256: "3124f274815f9102ce7ca340525ef339304adbdf29a8dc2991f2e945dd23bfd8"
paper_digest_sidecars: {"citation.bib":{"sha256":"7301f8834dcbb0d74bc01eccfbf480dff7dc01fb8f80425a6a71a71f0fd3eed5","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5e01f12e21bedb8a852d7be/citation.bib"},"citation.json":{"sha256":"316622d2085bf633e2b86b5625eb3f6182c7dd95b01875ba884dadb53f28a254","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5e01f12e21bedb8a852d7be/citation.json"},"citation.ris":{"sha256":"1ff6a849963039bdae20a0bd4040eae16204cc71ed6a48ba19ca2680ffc9181b","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5e01f12e21bedb8a852d7be/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a81bec1671e8634c15c2e20ef45dfa001a0c471ce1bcd252eb3007c30f010312","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5e01f12e21bedb8a852d7be/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2196"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2196"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2196"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2196/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2196.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "31b5a3db737d67236195d185c23018f1016c2ca399e037469a03826d2f71fe4c"
paper_digest_api_reader_plan_sha256: "8f0a4c91193b28ccf30b7693047e1a600bf6175732e20c882931d4db55b9e71b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "accdb6cecc6c113cb042e7fe4b457eb80469bac71ba85ef7b71395c5510cac42"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5a3d836f589cf535e22c66c41721c70dcc2905668fb7ba69d195694406b1e9b4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2ba9d8d88805fe04e2e015098013e5fc071c95817f0c1a3dc1ebae94a8381caf"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "35984198affdb3a0af084160ea3f71325136617e124774cba1e70e40c12d94fb"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多轮多音频基准揭示音频语言模型音质退化感知短板

> 英文题目：*MRMAD: A Multi-Round Multi-Audio Benchmark for Evaluating Acoustic Degradation Perception in Large Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2196`
> DOI：`10.18653/v1/2026.findings-emnlp.2196`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2196/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2196.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yize Li：Northeastern University；Bose Corporation
- Ningyuan Yang：Stony Brook University
- Sile Yin：Bose Corporation
- Sindhuja Thogarrati：Bose Corporation
- Sung-En Chang：Bose Corporation
- Andrew C. Singer：Stony Brook University
- Xue Lin：Northeastern University
- Chuan-Che Huang：Bose Corporation
- Shuo Zhang：Bose Corporation

## 📌 核心摘要

**问题与瓶颈：** 现有大型音频语言模型（Large Audio-Language Models，LALMs）已能识别语音、音乐与环境声中的语义内容，但能否感知录音质量本身仍不清楚。真实录音常受背景噪声、混响、编解码压缩、带限与丢包等低层退化影响，人类听者通常先判断失真类型与严重程度再决定修复策略。主流音频语言基准多为单轮单音频问答，聚焦内容理解与推理，若将多段音频拼接为单输入又会引入时序定位混杂，因而无法检验跨轮次、跨音频的细粒度质量比较能力。

**核心思路与方法架构：** 与最接近的单轮语义理解基准相比，MRMAD 的增量在于把质量感知转为多轮多音频对话任务，保留原始语义理解能力的同时新增参考对比与严重程度排序约束。全部片段转为单声道并重采样至 16 kHz，先做均方根（Root Mean Square，RMS）归一化为统一响度，再按可听、中等、强三档参数分别施加 9 种退化中的一种以生成可比降质版本。退化类型识别第一轮给干净参考、第二轮给强等级降质并选类型，严重程度比较两轮均给同类型不同严重程度降质并比高低，严重程度排序三轮给同一参考的可听、中等、强三版本并排序，全程累积对话历史作答，从而迫使模型必须利用跨轮声学证据而非语言先验完成判断。

**关键实验与核心代价：** 在包含 8400 个多项选择问题的 MRMAD 全集上，退化类型识别（Degradation Type Identification，DTI）平均准确率方面闭源 Gemini 3.1 Pro 为 86.22%，高于最佳开源模型 Qwen3-Omni-Thinking 的 36.58%，退化严重程度比较（Degradation Severity Comparison，DSC）上两者分别为 90.81% 与 60.70%，退化严重程度排序（Degradation Severity Ranking，DSR）上分别为 64.25% 与 33.58%，三项均以前者高于后者且开源模型多接近随机猜测的 25.00 与 50.00 基线。在 168 个问题的子集上人类专家三项准确率分别为 98.61%、99.07% 与 98.61%，非专家为 80.55%、93.98% 与 87.50%。收益主要来自显式退化标签与清晰对比，而代价是推理增益不稳定且音频表征瓶颈明显，匹配的推理与非推理版本平均差异在三项上仅为 -0.25、+0.93 与 -0.79 个百分点，参考音频被高斯噪声替换或整轮删除后多数模型性能仅轻微波动。

**适用边界与深读导览：** 上述结论仅在受控模拟退化、16 kHz 单声道与模板化多项选择提示下成立，未覆盖真实采集噪声、音乐中有意混响与回声的歧义情形，也不保证流式交互或长时记忆场景下的表现。附录 A 的退化参数、附录 C 的两轮与三轮推理模板及第 5.5 节的参考消融和词元相似度诊断共同构成深读路径，可据此复核严重程度可比性假设与跨轮接地失效的证据链。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Bose/MRMAD> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 低层音质退化感知为何成为音频语言模型盲区

#### 语义理解之外的音质追问

近年来音频语言模型在语音、音乐与环境声理解上取得明显进展，代表系统包括 SALMONN、Qwen2-Audio、Audio Flamingo 系列与 Qwen-Omni 系列及 Gemini 系列。这些系统多将音频编码器与指令微调语言模型连接，支持语音、音乐与事件的开放问答。配套评测多关注语义理解、事件识别、音乐概念与多步推理，例如聊天式问答、场景理解与专家级知识问答。这些工作证明模型能抓住说了什么、发生了什么，却很少追问听到的声音本身质量如何，例如是否混入噪声、是否经过压缩或混响。

现实录音很少纯净，常受环境噪声、低通与带通滤波、MP3 压缩、混响、回声、神经声码器伪影、DSP 降噪伪影与丢包等 9 种退化影响。例如低通会抹去高频细节，丢包会造成可闻断裂，混响会拖出尾音，压缩会引入涂抹与失真。对人类听众而言，分辨这些失真是判断音质与决定如何修复的前提。对模型而言，尚不清楚它们是真正感知到频谱变窄、时间断裂或混响尾音，还是主要依赖高层语义线索猜测答案。本文评测正是要回答模型能否理解音质差异，而非仅理解内容。

#### 有参考比较与多轮对话设计

已有音频语言评测难以回答该问题。通用评测覆盖语音、音乐与环境声的内容理解与指令遵循，音乐评测侧重概念与文化推理，语音质量评测 QualiSpeech 开始涉及自然语言描述与推理，但仍局限于语音与单音频输入。即使最接近的 QualiSpeech 也只覆盖语音，且为单轮单音频判断，无法检验跨轮保持假设与跨音频比较能力。若把多个音频片段拼接为单个输入，模型还需准确定位哪段对应哪条提示，会引入额外混淆因素。因此需要侵入式有参考设置，并在多轮多音频对话中逐轮给出一个音频与一条文本提示，通过对话上下文完成比较。

MRMAD 把上述需求固化为三项任务。退化类型识别 DTI 给出干净参考与退化片段，要求指出退化类别。退化严重度比较 DSC 给出同一退化的两个不同强度片段，要求判断哪段更重或更轻。退化严重度排序 DSR 给出同一参考的 3 个强度版本，要求按从轻到重或从重到轻排序。三项任务均采用多项选择形式，覆盖语音、音乐与环境声，要求模型在多轮中保持退化假设并整合新证据。这种设计使评测不仅看单片段分类，更看比较与排序所需的细粒度听觉证据与对话记忆。

基准共含 8,400 道选择题，按退化类型识别、严重度比较与严重度排序以 3:3:1 抽样，每个实例对应唯一参考片段。语音、音乐与环境声分别占 3,150 道、2,800 道与 2,450 道，与各自退化种类数 9 种、8 种与 7 种对应。语音覆盖 192 名说话人并控制每名说话人与每种退化组合至多出现一次，音乐在音轨层面错开以避免片段重叠，环境声在片段层面保证参考唯一。这种分层保证领域与退化覆盖均衡，避免单一说话人或曲目主导结果。

所有片段先做响度归一化并保存为参考音频，再按可听、中等与严重三档生成退化版本，语音、音乐与环境声的截止频率与混响等参数范围略有调整，以兼顾频谱结构与感知敏感性差异。全部音频统一转为单声道并重采样至 16 kHz，以匹配常用模型输入。每轮只呈现一个音频与一条文本提示，首轮给出参考或首个比较样本，末轮要求只输出字母选项，并通过模板池随机抽样与选项顺序随机化减少措辞与位置偏置。

### 三域九退化三任务的基准版图与构建流水线

MRMAD 共包含 8,400 道选择题，每道题对应唯一参考片段。任务配比为 DTI、DSC 与 DSR 按 3:3:1 分配，领域配比为语音、音乐与环境声按 9:8:7 分配，对应 3,150 道语音题、2,800 道音乐题与 2,450 道环境声题。原始素材经均方根归一化并转为单声道 16 kHz，平均音频长度为 9.1 s，平均问题长度为 73.8 词。语音、音乐与环境声分别准备 5,400、4,800 与 4,200 个片段，以匹配各域退化种类数。三档强度分别命名为可感知、中等与强烈，同一参考在不同强度下生成多个版本，以支撑比较与排序。

请先看构建流水线示意，从左到右依次为采集、模拟退化、生成问答、抽样与成库 5 个方框，箭头表示主路径。第二框内可见噪声点、低通与带通曲线、MP3 与扬声器图标，第四框为漏斗抽样并汇入绿色对勾，第五框为数据库、清单与耳机，整体呈现从多样原始音频到均衡基准的收敛过程。方框下方标注英文步骤名，颜色区分阶段，初学者沿灰色箭头即可复述完整数据流，教学价值在于一次看清数据来源与任务生成关系。

[![原论文 Figure 2：Data construction pipeline of MRMAD.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-1.png)

*论文图 1：五步构建流程从原始音频采集到平衡抽样形成基准（原论文 Figure 2）。*

该流程首先从多个高质量语料采集多样化片段，保证失真前可感知差异。随后对每个片段模拟其所在领域允许的全部退化，每种退化设可感知、中等与强烈三档，参数按领域听感微调。再基于退化音频生成三任务多轮问答与多样化提示词，最后按说话人、音轨与片段唯一性及退化均衡原则抽样，避免同一说话人与同一退化重复出现，形成最终基准。问题生成使用多套自然语言模板并随机抽样，答案约束要求只输出字母，以减少措辞偏置。

抽样强调均衡与唯一性。语音按 192 位说话人均衡，每位说话人与每种退化至多出现一次，音乐按 2,400 首曲目抽样，每首取两段 15 s 且不重叠，环境声按 100 个场景位置与过滤后片段抽样，每种任务保持退化均衡。这种设计使 8,400 题既覆盖三域，又避免特定说话人或曲目主导结果，为跨域比较提供公平起点。

### 九种退化模拟与三级严重度控制如何保证可感知可比较

下表概括三域素材来源与题量，语音来自 VCTK、LJSpeech、HiFi-TTS 与 LibriSpeech，音乐来自 URMP、MUSDB18-HQ 与 FMA-small，环境声来自 FSD50K 与 TAU Urban 2019，噪声来自 DEMAND 数据集。表中合并显示类型、来源与数量三列，便于对照 9:8:7 的领域配比与退化种类配比，为理解退化模拟与抽样均衡提供版图依据。初学者可先记住语音题最多、环境声题最少的总体格局，再看各域来源差异。

| Type | Dataset Sources | Num |
| --- | --- | --- |
|  | VCTK (Yamagishi, 2012) |  |
|  | LJSpeech (Ito and Johnson, 2017) |  |
| Speech |  | 3,150 |
|  | HiFi-TTS (Bakhturina et al., 2021) |  |
|  | LibriSpeech (Panayotov et al., 2015) |  |
|  | URMP (Li et al., 2018) |  |
| Music | MUSDB18-HQ (Rafii et al., 2019) | 2,800 |
|  | FMA-small (Defferrard et al., 2017) |  |
|  | FSD50K (Fonseca et al., 2021) |  |
| Sound |  | 2,450 |
|  | TAU Urban 2019 (Mesaros et al., 2019) |  |

表中 3,150、2,800 与 2,450 的配比对应语音 9 种、音乐 8 种与环境声 7 种退化。音乐剔除回声，因延迟重复可能被视为音乐效果而非失真。环境声剔除环境噪声与 DSP 降噪伪影，因许多环境片段本身含氛围或类噪声内容，易造成感知混淆。其余退化在三域共享，但参数按频谱与时间特性微调。这种剔除不是随意删减，而是为避免将音乐性延迟或环境本底误判为退化，保证标签感知明确。

强度控制是可比性的关键。环境噪声按信噪比划分，可感知为 [10, 15] dB，中等为 [0, 5] dB，强烈为 [-10, -5] dB。低通滤波按截止频率划分，语音三档为 [4,250, 5,500] Hz、[2,250, 3,000] Hz 与 [750, 1,500] Hz。带通滤波固定中心频率，仅改变带宽比。MP3 统一用 32 kbps、16 kbps 与 8 kbps。回声固定延迟结构，仅改变湿比，DSP 降噪固定噪声片段与信噪比，仅改变抑制强度，丢包采用 30 ms 分组与两状态马尔可夫过程。神经声码器对语音用 16 kHz HiFi-GAN，对音乐与环境声用 24 kHz BigVGAN，先升采样再降采样回 16 kHz，噪声强度以梅尔域标准差控制。

问答生成采用模板提示池并随机抽样以减少措辞偏置。DTI 共两轮，首轮给干净参考，次轮给强烈退化并设 4 个候选，干扰项避开正确组别。DSC 共两轮，两片段为同一参考的可感知与强烈版本，顺序与问法随机。DSR 共 3 轮，三片段为可感知、中等与强烈版本的随机排序，要求升序或降序排列，选项含正确排序、两个相邻交换干扰项与一个较易干扰项。比较短语随机在更重与更轻之间切换，排序方向随机在升序与降序之间切换，选项顺序随机打乱，以避免位置偏置。所有回答均要求只输出字母。

### 18 个模型评测显示闭源大幅领先但远未达到人类水平

#### 评测协议与公平性起点

评测覆盖 18 个开源与闭源模型，分为音频语言模型、音频推理模型与全模态模型 3 类。候选包括 SALMONN、Qwen2-Audio、Step-Audio-2-mini、Audio Flamingo 系列、MiMo-Audio 系列、Voxtral-Mini、Qwen-Omni 系列与 Gemini 系列，覆盖非推理、推理与全模态路线。推理采用两轮与 3 轮模板，每轮提供一个音频与一条文本提示，并保留此前用户与助手历史，最后由规则正则表达式抽取选项标签或唯一选项字符串。所有模型使用同一模板与解析器以保证公平。随机猜测在 DTI 与 DSR 上为 25%，在二选一 DSC 上为 50%，构成判断是否超越猜测的起点。

请看退化维度雷达图，左为 DTI，右为 DSC，六轴分别为丢包、带通、声码器、混响、MP3 与低通，径向为 0.2 至 1.0。5 条折线对应 MiMo-Audio-Instruct、Qwen3-Omni-Thinking、Qwen2.5-Omni、Gemini 3.1 Flash-Lite 与 Gemini 3.5 Flash，黄色外圈代表最强闭源，左图形状更尖锐，右图更接近正多边形。初学者可先对比两图整体张开程度，再聚焦单轴内外差异，避免把峰值不同轴的曲线合并归纳。

[![原论文 Figure 3：Degradation-wise performance of five models on DTI and DSC, averaged over speech, music, and sound.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-2.png)

*论文图 2：左右雷达图对比五模型在六种退化上识别与比较差异（原论文 Figure 3）。*

左图 DTI 随伪影类型波动明显，强模型在丢包与低通上较高，在 MP3、带通与混响上较低，说明粗糙的时间断裂与高频缺失更易捕捉，细微频谱与空间线索更难。右图 DSC 因已告知退化类别，只需比较同类强度，曲线更平稳，但闭源与开源差距仍在。这种差异说明 DTI 需要识别伪影类别，DSC 只需在已知类别内比强度，后者对表示的要求相对宽松。下表列出最强闭源与随机猜测在三任务上的平均准确率，直观呈现任务难度阶梯。

| 任务 | Gemini 3.1 Pro 平均准确率 | 随机猜测准确率 |
| --- | --- | --- |
| DTI | 86.22% | 25% |
| DSC | 90.81% | 50% |
| DSR | 64.25% | 25% |

该表呈现清晰难度阶梯，DSC 基线为 50% 而绝对值最高，DTI 与 DSR 基线同为 25% 但后者闭源得分明显回落，说明 3 段排序需在多轮中保留强度证据，比单轮识别更依赖跨轮记忆。即使最强闭源在前两项超过 80%，到 DSR 仍跌至 64.25% 附近，表明退化感知尚未转化为稳定排序能力，开源与闭源在该项均需加强细粒度比较与表示保留。

#### 主结果与人类参照

Gemini 3.1 Pro 在 DTI、DSC 与 DSR 上分别达到 86.22%、90.81% 与 64.25%，相对各任务最强开源分别高出 49.64、30.11 与 30.67 个百分点。最强开源为 Qwen3-Omni-Thinking 在 DTI 与 DSC 上分别达到 36.58% 与 60.70%，Qwen2.5-Omni 在 DSR 上达到 33.58%，多数开源仅略高于猜测。该差距在三任务上一致，且 DSR 差距同样超过 30 个百分点，表明排序任务对开源最具挑战。GPT-Audio-1.5 在 DSC 上表现低迷，Audio-Reasoner 在 DTI 上仅为 21.92%，构成明确负例。为衡量人类可解性，作者抽取 168 道题约占 2%，邀请 3 位专家与 3 位非专家独立作答，下表给出两类听众三任务准确率。

| 任务 | 专家听众准确率 | 非专家听众准确率 |
| --- | --- | --- |
| DTI | 98.61% | 80.55% |
| DSC | 99.07% | 93.98% |
| DSR | 98.61% | 87.50% |

专家在三任务上分别达到 98.61%、99.07% 与 98.61%，非专家分别达到 80.55%、93.98% 与 87.50%，除 Gemini 3.1 Pro 外所有模型均明显低于人类。DSR 最难，最强开源仅 33.58%，略高于 25% 猜测，最强闭源也从 80% 以上跌至 64.25% 附近。单靠参数规模不能解释成绩，7B 的 MiMo-Audio-Instruct 可与更大推理模型竞争，说明关键在于退化敏感表示与跨音频比较能力。该对比严格区分人工听测准确率与模型准确率，未使用神经代理指标，避免代理与人耳背离带来的误读。

### 参考音频利用不足与音频令牌退化信息丢失的诊断证据

#### 推理增益与参考利用

推理是否带来稳定增益是首个诊断点。Qwen3-Omni-Thinking 相对同系指令模型在 DTI、DSC 与 DSR 上分别提升 1.27 个百分点、8.06 个百分点与 6.50 个百分点，似乎推理有帮助。但 Audio Flamingo 3 推理版仅有微小差异，Audio Flamingo Next 推理版与 MiMo 推理版在多数平均分上反而低于非推理版，匹配对平均影响仅为 -0.25、+0.93 与 -0.79 个百分点。Audio-Reasoner 远低于多个非推理基准，说明仅靠增加推理步骤不能弥补细粒度听觉证据缺失。若表示层已丢失退化线索，额外推理更可能放大语言先验，而非改善听觉对齐。

请看参考音频消融柱状图，横轴为 Qwen2.5-Omni、Qwen3-Omni-Thinking、Audio Flamingo 3、MiMo-Audio-Instruct 与 Gemini 3.1 Flash-Lite，纵轴为准确率从 0.0 到 0.5。每组三柱分别为绿色干净参考、橙色高斯噪声参考与蓝色删除首轮的单轮设置，可直接比较高度变化。重点观察替换或删除后是否大幅下跌，若高度基本不变，则说明参考未被有效利用，初学者可先看最高柱与最低柱的落差。

[![原论文 Figure 4：Performance on the DTI subset when the firstturn reference audio is either replaced with Gaussian…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-3.png)

*论文图 3：替换参考或删除首轮后五模型在退化识别子集上变化（原论文 Figure 4）。*

把首轮干净参考替换为高斯噪声或直接删除首轮，多数模型下降有限。Qwen2.5-Omni 与 Audio Flamingo 3 几乎不变，MiMo-Audio-Instruct 在单轮下反而更高，仅 Qwen3-Omni-Thinking 对干净参考依赖稍强，但单轮仍接近原始设置。这表明模型多依赖退化片段本身或语言先验，未可靠执行参考与退化间的显式比较，多轮上下文反而可能带来对齐负担。该现象与多轮上下文可能带来记忆负担的解释一致，额外轮次未必持续改善基于参考的推理。下表量化单系推理相对指令模型的提升幅度。

| 对比口径 | DTI 变化 | DSC 变化 | DSR 变化 |
| --- | --- | --- | --- |
| Qwen3-Omni-Thinking 相对同系指令模型提升 | 1.27 个百分点 | 8.06 个百分点 | 6.50 个百分点 |

这一组差值说明推理增益高度集中在单系比较环节，跨系平均后几乎归零，表明表示层保留的退化证据才是上限，推理步骤只能在证据充分时放大差异，否则反而引入先验噪声。该结果也解释了非推理基准仍具竞争力的原因，跨轮对齐负担与令牌瓶颈未解决前，推理难以稳定转化为退化感知的通用手段。

#### 令牌表示瓶颈

表中 1.27 个百分点、8.06 个百分点与 6.50 个百分点的提升与前文平均接近零的总体趋势形成对照，印证推理增益不稳定。请接着看令牌相似度柱状图，左图为 6 种强烈退化下 3 模型平均相似度，右图为带通与声码器三档强度下相似度，纵轴从 0.3 到 1.0。SALMONN 接近 0.9，Audio Flamingo 3 约 0.65 至 0.75，Qwen2.5-Omni 最低且随强度单调下降，预示表示层保留退化信息程度不同。该对照为理解表示瓶颈提供直接证据，相似度越低表示保留退化变化越多，越有利于后续比较。

[![原论文 Figure 5：Token-level analysis of degradation-relevant information preservation in projected audio…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4c05bde71d61/figure-4.png)

*论文图 4：三模型投影后音频令牌相似度随退化类型与强度变化（原论文 Figure 5）。*

进一步按位置展开可见，SALMONN 在前约 40 个令牌尚能区分强度，随后迅速饱和至 1.0 附近，不同退化曲线快速重合，说明语义内容保留但伪影差异被抹平。Audio Flamingo 3 在约 700 个令牌上保持较持久的单调性，强烈退化相似度更低，但曲线抖动且部分重叠，类别分离仍不干净。Qwen2.5-Omni 相似度最低且退化相关，表明其投影保留更多声学变化。附录按位置展开的曲线进一步显示，SALMONN 后段几乎完全重合，Audio Flamingo 3 虽有单调趋势但抖动明显，强度信息仅部分编码。综合看，失败来自跨轮利用不足与表示瓶颈耦合。

### 结论成立边界与复现部署时需要注意的前提

#### 受控标签与人类参照

本结论建立在受控模拟退化之上。每种退化参数明确且强度经领域微调，标签来自合成过程而非主观评分。人类高分证明任务对人耳可解，但人类评测仅 168 道题，专家 3 人加非专家 3 人，规模较小且经简短培训，不能代表更广泛人群与真实混合退化。音乐剔除回声、环境声剔除两类退化的设定，也限定结论外推范围。附录还给出正确与错误回答示例，正确多能将描述与感知线索对齐，错误常表现为跨轮排序混乱或选项映射失误。

人类参照采用 168 道题的子集，约占总量 2%，并保留领域与任务分布。6 名参与者包括 3 名具备音频分析经验的领域专家与 3 名无专门背景的普通听众，评测前均接受简短培训，覆盖每种退化、每种音频类型各一个示例及每项任务示例。专家在三项任务上分别达到 98.61%、99.07% 与 98.61%，普通听众达到 80.55%、93.98% 与 87.50%，除 Gemini 3.1 Pro 外其余模型均明显低于人类，说明任务对人耳可解而对模型仍难。

#### 跨轮利用与表示瓶颈

诊断在退化类型识别的 900 个样本子集上进行，覆盖语音、音乐与环境声共用的 6 种退化。将首轮干净参考替换为高斯噪声或直接删除首轮后，多数模型下降有限， Qwen2.5-Omni 与 Audio Flamingo 3 几乎不变， MiMo-Audio-Instruct 在删除参考的单轮设置下反而更好，仅 Qwen3-Omni-Thinking 对干净参考依赖稍强但单轮仍接近原设置。这表明模型多未真正执行参考与退化的显式比较，更可能依赖退化片段自身或语言先验，多轮上下文反而带来对齐与记忆负担。

令牌层面进一步比较参考与其强退化版本的投影序列，记为 \(Z\) 与 \(\tilde{Z}\)，平均相似度越低表示对退化越敏感。SALMONN 在多种退化下保持高相似度，说明伪影信息在进入语言模型前已被平滑。 Audio Flamingo 3 敏感性居中，而 Qwen2.5-Omni 相似度更低且随退化类型变化，对带通滤波与声码器伪影从可听到严重呈现更清晰的单调下降。这种表示差异与主结果中的家族差距一致，说明仅增加推理步数难以弥补前端已丢失的频谱与时间细节。

#### 部署边界与复现选型

部署层面多项因素未验证。最强 Gemini 系列架构、训练数据与音频处理流程未公开，无法区分增益来自音频建模、更广多模态能力、规模或数据。开源模型均未调用外部工具，原文未报告延迟、前瞻、RTF 与显存，多轮模板保留全部历史，轮数与令牌数增加会推高上下文长度与成本，流式或低延迟场景表现未知。评测未涉及真实传输混合退化、并发说话人与音乐效果交织等更复杂场景，结论不宜直接外推到所有部署环境。

复现需区分三件事。论文正文给出 <https://github.com/Bose/MRMAD> 链接，第三方可达性检查显示可达，但本次归属判定为第三方证据，不能据此确认作者官方长期维护状态。权重并非本工作产物，数据需按 VCTK、LibriSpeech、MUSDB18-HQ 等原许可获取。附录给出退化参数、问答模板池与两轮 3 轮推理过程，可用于重建 8,400 题抽样与规则解析流程，复现时应固定模板抽样与选项顺序随机化，记录解析规则，以保证可比性。

工程选型上，若任务涉及音质诊断、比较与排序，不宜单靠增大规模或增加推理步数。应优先选择投影相似度更低、对强度更敏感的表示，保留干净参考并显式比较，避免删除参考的单轮捷径。必要时可搭配专用增强、带宽扩展或质量估计前端，弥补语言模型前音频令牌已丢失的频谱与时间细节。长远看，需要在编码器与投影中保留频谱、时间与伪影特异线索，再谈跨轮记忆与校准排序，否则推理难以落地。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 16 kHz 采样，平均音频长度为 9.1 s，其中语音约 4.7 s、音乐约 15.0 s、环境声约 8.1 s，平均问题长度为 73.8 词，退化强度分可感知、中等与强烈三档，原文未披露帧长、步长与码率细节
- **训练与评测数据**：无新模型训练阶段，评测数据由 VCTK、LJSpeech、HiFi-TTS、LibriSpeech、URMP、MUSDB18-HQ、FMA-small、FSD50K 与 TAU Urban 2019 构建，共 5,400 个语音片段、4,800 个音乐片段、4,200 个环境片段与 DEMAND 背景噪声，最终抽样 8,400 道选择题按 3:3:1 分配 DTI、DSC 与 DSR，按 9:8:7 分配语音、音乐与环境声
- **算力与训练耗时**：原文未披露训练用 GPU 与 TPU 型号、数量、步数与耗时，本工作为评测基准无模型训练，评测涉及 18 个开源与闭源模型但未报告各自推理硬件与显存开销
- **核心超参数与配置**：环境噪声信噪比三档为 [10, 15] dB、[0, 5] dB 与 [-10, -5] dB，MP3 码率为 32 kbps、16 kbps 与 8 kbps，回声湿比为 [0.20, 0.30]、[0.50, 0.60] 与 [0.80, 0.90]，去噪强度为 [0.950, 0.960]、[0.980, 0.985] 与 [0.997, 1.000]，丢包分组为 30 ms，语音低通截止为 [4,250, 5,500] Hz 等，语言模型超参原文未披露
- **推理速度与部署开销**：原文未披露延迟、TTFA、RTF、吞吐与显存，评测采用两轮与三轮多轮模板并保留全部历史轮次，轮数与音频令牌数增加会提高上下文长度与解码成本
- **开源产物与协议状态**：论文正文给出 <https://github.com/Bose/MRMAD> 链接，第三方可达性检查显示可达，但本次归属判定为第三方证据，不能据此确认作者官方长期维护状态，附录给出退化参数、提示词池与推理模板，权重与数据需遵循原数据集许可
- **附录与补充材料要点**：附录详述九种退化参数与领域调整，补充令牌相似度随位置与强度变化曲线，展示 DTI、DSC 与 DSR 正确与错误回答示例，给出三任务提示词池与两轮三轮推理过程，并说明局限与伦理

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2196`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2196/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2196.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2196`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首创多轮多音频对话评测范式，覆盖三域九退化三任务并保证均衡无泄漏采样。

- 核心优势：8400全集系统评测多模型并设偶然水平与人类上下界，揭示开源接近偶然而闭源领先。

- 核心优势：数据集与构建流程经可访问仓库公开发布，含8400问题与评测模板支撑复用。

- 主要短板：三档严重程度跨域可比依赖人工调参缺感知校准，且模拟退化与真实信道存在差距。

- 主要短板：人类评估规模较小且词元诊断仅覆盖部分子集与特定编码器，推广边界受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
