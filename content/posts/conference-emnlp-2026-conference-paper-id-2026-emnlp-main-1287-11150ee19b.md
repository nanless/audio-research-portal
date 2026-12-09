---
title: "AP-GRPO: Anchor-Gated Phonetic Alignment with Policy Optimization for Pathological Speech Reconstruction"
date: 2026-12-09
draft: false
description: "针对病理语音非均匀失真导致整句重建易出现流畅幻觉的问题，AP-GRPO 以可听锚点为边界约束并以病理风格音素对齐检验锚间内容，在 TORGO 上将词错误率从 0.7495 降至 0.2885 ，代价是依赖锚点质量与按疾病训练的时长模型且不直接生成音频。"
tags: ["医疗音频", "强化学习", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可听锚点与语音对齐如何支撑病理语音重建"
paper_digest_original_title: "AP-GRPO: Anchor-Gated Phonetic Alignment with Policy Optimization for Pathological Speech Reconstruction"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1287"
paper_digest_workbench_source_sha256: "01d3e433ffa312f2e65fae10cced0341da49780aa3cd116a9c96d1ff7a4b04fc"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1287/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1287.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对病理语音非均匀失真导致整句重建易出现流畅幻觉的问题，AP-GRPO 以可听锚点为边界约束并以病理风格音素对齐检验锚间内容，在 TORGO 上将词错误率从 0.7495 降至 0.2885 ，代价是依赖锚点质量与按疾病训练的时长模型且不直接生成音频。"
paper_digest_reader_sections: [{"heading":"病理语音重建为何要区分可听与损坏片段","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AP-GRPO 怎样用患者自身语音构造奖励","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"锚门控覆盖与病理风格音素打分如何协同","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"重度构音障碍从不可懂到部分可用的跨越何以成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与严重程度分层如何证明两项奖励缺一不可","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在临床部署前还需确认哪些边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Pengfei Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hoang H Nguyen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yutong Song"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wenjun Huang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tahmid Imtiaz Imu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Henry Peng Zou"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiang Wu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Honghui Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Amir M. Rahmani"}]
paper_digest_abstract_sha256: "9311ae6b571c0f8e02804c3b92a5925510c17d53adbc31357abf41754ebeae6f"
paper_digest_sidecars: {"citation.bib":{"sha256":"b08b02a49dca1262933ecdb3033951fa44c85d293e5dd0931e92a08877586737","url":"/audio-research-portal/client/papers/2026-12-09/conference-11150ee19b93b850c269cd32/citation.bib"},"citation.json":{"sha256":"bb1b58762849b03006c08efd1b1533ec8a5e1a733b39103ce9692e45690c303b","url":"/audio-research-portal/client/papers/2026-12-09/conference-11150ee19b93b850c269cd32/citation.json"},"citation.ris":{"sha256":"cec32a85fe7186afb0183ed538941548abbe982b118f592ae0b2489744cf7104","url":"/audio-research-portal/client/papers/2026-12-09/conference-11150ee19b93b850c269cd32/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"956693264cda04f624c21ea6710d57d9f13adf99c8441a215aba753b8abb1a5d","url":"/audio-research-portal/client/papers/2026-12-09/conference-11150ee19b93b850c269cd32/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1287"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1287"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1287"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1287/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1287.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "994420c200f688888961a55005d4d669da19642aa96af9393a1a84301180cae7"
paper_digest_api_reader_plan_sha256: "9061a81594d2979c6bae25c9b4da86dc9df374f9d5b682942acfe299bb4c3f93"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "00a47eccca712cc08848b0ae203448c71250a1b826f31e4dd5d2ade2721753fd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "826ee01369c82c35eddb290dbf1791a0c65ec5154a9aeef8b959d2d9396beead"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3826cbd70416b3e7ccf67815100f57870f0e6fc25306c9d53a69c6aee7bdc498"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8e44d07692813adbc07417746e1a7a99c9765defc9229cdd1802bee6d2de8713"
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
paper_digest_tags_concepts: [{"facet":"application","id":"application.medical","label":"医疗音频"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "9e52259d9111a89d8919d420e2322e9037b862b6a36dab4167081585bdecd489"
paper_digest_publication_view_derivation_sha256: "c7933b4804b22b640e3ac78f016bd963ecb71f383e8d991ccd53f395d9889778"
paper_digest_publication_view_article_sha256: "71c412241b848990002279832bdcb10b078b406188c0dd8ad385cd917d794cb4"
---

# 📄 可听锚点与语音对齐如何支撑病理语音重建

> 英文题目：*AP-GRPO: Anchor-Gated Phonetic Alignment with Policy Optimization for Pathological Speech Reconstruction*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1287`
> DOI：`10.18653/v1/2026.emnlp-main.1287`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1287/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1287.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Pengfei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Hoang H Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Yutong Song：机构信息未能从会议 PDF 纯文本可靠映射
- Wenjun Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Tahmid Imtiaz Imu：机构信息未能从会议 PDF 纯文本可靠映射
- Henry Peng Zou：机构信息未能从会议 PDF 纯文本可靠映射
- Jiang Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Honghui Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Amir M. Rahmani：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 病理语音重建以连续失真语音录音为输入，以患者意图文本为输出，录音并非均匀退化，少数清晰词或短语作为可听锚点保留，而锚点之间的大段语音集中了缺失与误识。根本失效在于监督微调对所有位置施加同等下一词预测损失，句子级语义奖励强化学习则奖励发音无支撑的流畅意译，均未利用锚点结构与锚点间语音的音素证据。在重度构音障碍下这种失配导致幻觉插入，使输出不可用。

**核心思路与方法架构：** AP-GRPO 的直觉是以可靠锚点为约束，以锚点间语音的音素兼容性为判别信号，仅在强化学习阶段对齐语音语言模型。处理一条录音时，冻结的 Whisper large-v3 以置信度阈值 0.85 抽取可靠词并经 WhisperX 精修时间戳得到有序锚点集，策略采样一组候选文本后按单调匹配切出锚点间文本段与对应语音段。每个语音段经冻结音素模型转为音素后验概率并经发音混淆平滑，每个文本段经按疾病训练的 TTDS 扩展为病理风格音素路径，两者在代价矩阵上以 Soft-DTW 求单调对齐分并与对数门控的锚点覆盖相加形成组内归一化优势，以自适应对偶变量维持锚点覆盖。音频编码器冻结而注意力层以 LoRA 更新，在离线整句条件下直接约束失真集中的锚点间区域。

**关键实验与核心代价：** 在 TORGO 肌萎缩侧索硬化、UASpeech 脑性瘫痪、ADReSSo 痴呆与 SJTU-PD 帕金森 4 个数据集上，以 WER (词错误率，越低越好 ↓)、CER (字错误率，越低越好 ↓)、BLEU-4 (4 元组重叠，越高越好 ↑) 与 Content-F1 (内容词 F1，越高越好 ↑) 评估，AP-GRPO 在每个数据集至少一个骨干上取得最低 WER 与 CER。在 TORGO 上 Qwen2.5-Omni 骨干 WER 从 0.7495 降至 0.2885，CER 从 0.7566 降至 0.1764，BLEU-4 从 0.3599 升至 0.4573，Content-F1 从 0.5725 升至 0.6597，Audio-Flamingo 3 骨干 WER 从 0.5699 降至 0.3577。在 UASpeech 上 Audio-Flamingo 3 骨干 WER 从 0.3755 降至 0.2862，而帕金森 Audio-Flamingo 3 骨干 WER 从 0.1615 升至 0.1682，CER 从 0.0717 升至 0.0783，为明确负结果。消融显示单用锚点门控 WER 为 0.7466，单用音素奖励为 0.6901，去除病理风格化后回升至 0.7404，去除混淆平滑后为 0.3725，固定约束为 0.4699 而自适应约束达 0.2885，内容词错误从每 100 词 77.9 降至 26.1。主导代价是仍需监督微调初始化、按疾病训练的 TTDS 与高质量音素后验，且方法只输出文本而不生成修复音频。

**适用边界与深读导览：** 结论在锚点可提取且置信度阈值为 0.85、中等长度语句保留足够锚点间跨度时成立，重度构音障碍获益最大而轻度构音障碍与以语义缺损为主的痴呆获益较小。当阈值升至 0.90 至 0.95 致锚点覆盖不足 5% 或降至 0.80 引入错误锚点时性能明显退化，重度条件更敏感，且强化学习阶段虽无需参考转写仍依赖配对数据训练的监督微调与 TTDS，未覆盖无锚点长句、跨疾病泛化与实时流式部署。欲深究代价矩阵构造与 Soft-DTW 对齐、对偶变量更新与收敛证明及严重度分层与阈值敏感性，可查阅下文方法概述与架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 病理语音重建为何要区分可听与损坏片段

#### 非均匀退化与重建切分

病理语音重建要从失真且语言片段化的录音中恢复患者原本想表达的文本，这与常规语音识别假设清晰连贯输入不同。帕金森病、肌萎缩侧索硬化、脑瘫与痴呆都会损伤发音或语言组织使大段音频难以辨认而患者交际意图仍部分可恢复。原文在 4 种条件下评测覆盖 TORGO、UASpeech、ADReSSo 与 SJTU 帕金森语音数据集目标是输出可供临床沟通与下游纠错的文本而非直接合成可听音频因此评测围绕转录忠实度展开。

病理退化很少均匀分布同一条录音常出现可听片段与损坏片段交替。少数发音完整的词或短语得以保留可作为可听锚点而锚点之间的损坏区间集中了绝大多数重建错误。原文把整句重建切成两部分锚点覆盖提供结构边界条件锚间填充则需接受患者自身录音检验。这种切分对应后续奖励分工可靠区求保真保留损坏区求发音证据支撑避免用流畅改写掩盖声学不符。

#### 已有方法的错位与评测对照

已有路线难以利用这种结构。监督微调对所有位置一视同仁地计算下一词元预测损失没有区分可靠锚点与待恢复区间。句子级 BERTScore 奖励更看重语义相似会把发音无关的近义改写视为可接受例如将患者明确发出的疼痛表述替换为语义相近词仍给高分却得不到声学证据支持。两类方法都没有以患者自身录音为参照检验锚间文本难以区分忠实重建与流畅改写这正是原文要解决的核心矛盾。

评测同时考察字词准确与语义保留包含 WER（词错误率）、CER（字符错误率）、BLEU-4 与内容词 F1。其中内容词 F1 只计名词、动词、形容词与副词功能词与形态变化不计入可与 WER 对照以暴露幻觉插入例如短提示下多出无声学支撑的词会显著推高 WER 而对内容词 F1 影响相对较小。四个数据集均按说话人切分训练、验证与测试比例为 70/10/20 验证集用于观察对齐动态并选择检查点测试集仅用于最终评测。

#### 锚点提取与两路奖励分工

执行上锚点在强化学习前一次提取并缓存流程采用 Whisper large-v3 给出词与置信度仅保留置信度高于 0.85 且长度至少为 3 个字符的词再经 WhisperX 精修时间戳。策略采样候选文本后按时间单调匹配锚点锚点之间即为待评的锚间语音与文本区间。锚间文本经按疾病训练的 TTDS 完成字形到音素转换与病理时长扩展锚间语音经冻结的 wav2vec2 音素模型得到音素后验图再经混淆平滑与 Soft-DTW 计算发音兼容分。词级采集的 TORGO 与 UASpeech 还经词汇拼接处理形成伪句子以支撑句子级重建评测。

锚门与音素两路奖励分工不同。锚门以置信度加权覆盖度衡量可靠词保留程度并取对数进入总奖励另以 \(E[g_{\text{anchor}}] \ge 0.95\) 为约束用自适应对偶变量调节锚点恢复与区间填充之间的权重。当覆盖偏低时权重上调以优先保住锚点覆盖恢复后权重下调以放手优化锚间内容。锚间奖励只在匹配锚点之间的损坏区间内计算平均发音兼容分不对整句流畅度直接加分从而把学习信号集中到错误集中处。

发音兼容分本身兼顾病理时长与发音偏移。候选锚间文本先经按疾病训练的 TTDS 扩展为病理风格音素路径以贴近放慢发音、拖长音素与不稳定节律再与冻结音素模型输出的后验图比较。混淆矩阵对角取最大权重组内易混音素给较小非零权重以容忍浊化、擦音偏移与元音集中化。对齐代价经 Soft-DTW 计算并按帧数与路径长度归一化避免偏向短序列最短取 5 帧、上限取 500 帧每音素至多扩展为 10 帧。

### AP-GRPO 怎样用患者自身语音构造奖励

与最近的既有路线相比 AP-GRPO 保留 Qwen2.5-Omni 与 Audio-Flamingo 3 作为策略起点关闭其中的语音合成模块并冻结音频编码器只用 LoRA 微调注意力层。它替换了整句语义奖励新增锚门控奖励与锚间语音对齐奖励并为每种疾病分别训练时长模型以刻画病理节奏。与依赖大量配对生成的扩散重建和编解码重建不同该方法在强化学习阶段不再需要参考转录只用患者自身录音提供声学证据。

为理解不同疾病的难度差异需要先看数据规模与说话人划分。4 组数据覆盖运动性与认知性障碍原始孤立词经过拼接后形成语句训练、验证与测试按说话人切分。下表列出每组数据的总量、病理语音条数以及三阶段共用的训练、验证与测试数量为后续比较词错误率与锚覆盖提供公平前提也为解释重度与轻度增益差异打下基础。

| Dataset | Total in Dataset | Pathological Speech | TTDS/SFT/AP-GRPO Train | TTDS/SFT/AP-GRPO Val | Test |
| --- | --- | --- | --- | --- | --- |
| TROGO | 833 | 360 | 252 | 36 | 72 |
| UASpeech | 3819 | 2137 | 1496 | 214 | 427 |
| Parkinson’s | 578 | 578 | 404 | 58 | 116 |
| Dementia | 4645 | 4645 | 3251 | 464 | 929 |

该表首格原文作 TROGO 即指 TORGO 合并后总量为 833 条其中病理语音 360 条训练 252 条验证 36 条测试 72 条。UASpeech 合并后为 3819 条帕金森组为 578 条痴呆组为 4645 条均保持相近切分比例。时长模型与监督微调共用同一划分测试说话人数据从未用于时长训练因此未引入额外配对需求。

为建立直观印象可先看概念示意中波形与文本的对应关系。顶部波形交替标注可听与损坏区间中部并置患者意图与预训练模型的输出底部展示锚门控与锚间语音对齐的分工。沿箭头观察主路径注意流畅改写如何在损坏区间引入偏差而锚点如何提供边界约束并注意病理风格音素路径与后验热力图的对齐示意。

[![原论文 Figure 1：Conceptual overview of AP-GRPO.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7afe7b1b7d46/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7afe7b1b7d46/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：病理语音中可听与损坏片段交替，锚点作边界约束并对锚间内容做语音证据检验的概念示意（原论文 Figure 1）。*

像素显示顶部波形中深色对应可听片段浅红对应损坏片段患者意图行为 minister told 与 two 等而预训练模型输出 meeting is bound 与 to 等流畅但失真改写。底部锚门控对 Prior 与 fear 标勾对 to 标叉表明未保留的锚点将被扣分。右侧两组波形与热力图示意病理风格音素路径与原始信号的对齐低代价走廊对应声学支持更强的候选从而把奖励聚焦到错误集中的损坏区间。

### 锚门控覆盖与病理风格音素打分如何协同

以 1 秒病理录音为例端到端流程可概括为 5 个环节。第一步用 Whisper 大模型与时间戳工具提取有序可听锚点只保留置信度高于 0.85 且至少 3 个字符的词置信度取两者最小值。第二步由策略采样 32 个完整候选文本经从左到右单调匹配划分锚间文本与对应语音段。第三步将锚间文本经疾病相关时长模型扩展为帧级音素路径同时将语音段经冻结音素识别模型转为帧数乘以音素库存的后验图。第四步经混淆平滑与柔性动态时间规整打分第五步结合锚门控得最终奖励并做组内相对更新。具体采样率、帧率与库存大小原文未披露跨度要求至少 5 帧至多 500 帧单音素至多扩展 10 帧。

由于 TORGO 与 UASpeech 原始采集为单字级孤立词无法直接评测整句重建原文采用两阶段词汇对齐拼接为伪语句。第一阶段用词性模板从短到长填充说话人局部词表辅以 80 ms 词间静音拼接音频保证每位说话人词表覆盖达到 100 分之百。第二阶段再将短句贪心延长至接近自然句长句间加入更长静音以区分边界。下表给出拼接前后语句数与平均词数的变化为锚间跨度提供可用长度。

| Corpus | Stage | Speakers | Utterances | Mean words/utt. | Vocab coverage |
| --- | --- | --- | --- | --- | --- |
|  | Original (words) | 15 | ∼7,800 | 1.0 | — |
| TORGO | After Stage 1 | 15 | 2,470 | 3.3 | 100% |
|  | After Stage 2 | 15 | 833 | 10.4 | 100% |
|  | Original (words) | 25 | ∼9,500 | 1.0 | — |
| UASpeech |  |  |  |  |  |
|  | After Stage 2 | 25 | 3,819 | 9.5 | 100% |

拼接后 TORGO 由约 7,800 个孤立词变为 2,470 个短句再合并为 833 个语句平均每句 10.4 个词。UASpeech 由约 9,500 个孤立词合并为 3,819 个语句平均每句 9.5 个词。两组数据均实现说话人词表 100% 覆盖第一阶段目标约 3 至 4 个词第二阶段 TORGO 目标 9 个词下限 6 个词 UASpeech 目标 8 个词下限 5 个词句间静音分别为 160 ms 与 250 ms 为锚点划分提供可用的语句长度。

奖励由两部分构成。锚门控为置信度加权的覆盖率经对数变换并以 0.05 为下界保持梯度不消失同时以 0.95 为期望覆盖约束引入自适应对偶变量。对偶变量在覆盖不足时增大以优先恢复锚点在覆盖满足时减小以释放音素奖励。锚间语音对齐先以发音部位分组构造混淆矩阵对角权重 1.0 组内 0.4 其余 0.1 容忍浊化、擦音与元音央化等临床常见混淆再以负对数代价与平滑系数 0.1 做柔性对齐并按长度归一化。

训练边界清晰语音合成模块关闭音频编码器冻结只对注意力层做秩 16 的低秩适配。监督微调学习率 2e-5 批大小 3 累积 4 共 2 轮。强化学习组大小 32 温度 1.2 截断 0.9 最大 64 词元裁剪 0.2 对偶步长 0.05 动量 0.9 散度系数从 0.005 线性增强。推理侧的延迟、吞吐与显存开销原文未披露解码仍采用温度采样而非贪心解码梯度只流向策略低秩参数。

### 重度构音障碍从不可懂到部分可用的跨越何以成立

评测协议强调说话人无关与模型无关的公平性。每组数据按说话人切分训练、验证与测试验证集用于观察对齐动态并选择检查点测试集仅用于最终报告。监督微调使用转录强化学习阶段不使用真值锚点在训练前一次性提取并缓存。两种模型均对比监督微调与本方法以验证增益是否来自通用奖励设计而非特定模型。指标方向为词错误率与字符错误率越低越好 4 元组重叠与内容词 F1 越高越好。

先聚焦最具挑战的肌萎缩侧索硬化 TORGO 子表对比既有扩散重建、编解码重建、大语音模型直接推理、语义对齐方法以及监督微调。该子表保留全部可比行与四列指标便于核对词错误率与字符错误率的下降幅度以及重叠分数与内容词分数的提升是否同步。其余 3 组数据见原文完整大表此处先聚焦重度条件下的变化幅度与临床可用性。

| Method | WER ↓ | CER ↓ | BLEU-4 ↑ | CONTENT F1 ↑ |
| --- | --- | --- | --- | --- |
| Align-SLM | 0.8101 | 0.7894 | 0.3133 | 0.4967 |
| Diff-DSR | 1.0191 | 0.7442 | 0.1138 | 0.3075 |
| Colm-DSR | 0.9533 | 0.7698 | 0.1087 | 0.3168 |
| Gemini-Flash-3.5 | 0.4919 | 0.3022 | 0.2324 | 0.4558 |
| Audio-Flamingo 3 | 0.7261 | 0.4413 | 0.3305 | 0.5569 |
| Audio-Flamingo 3 + SFT | 0.5699 | 0.5461 | 0.3577 | 0.5709 |
| Audio-Flamingo 3 + AP-GRPO | 0.3577 | 0.2345 | 0.4409 | 0.6364 |
| Qwen2.5-Omni | 1.2570 | 1.0884 | 0.2255 | 0.4175 |
| Qwen2.5-Omni + SFT | 0.7495 | 0.7566 | 0.3599 | 0.5725 |
| Qwen2.5-Omni + AP-GRPO | 0.2885 | 0.1764 | 0.4573 | 0.6597 |

在 Qwen2.5-Omni 路线上词错误率从监督微调的 0.7495 降至本方法的 0.2885 字符错误率从监督微调的 0.7566 降至本方法的 0.1764，BLEU-4（4 元组重叠）从监督微调的 0.3599 升至本方法的 0.4573 内容词 F1 从监督微调的 0.5725 升至本方法的 0.6597。在 Audio-Flamingo 3 路线上词错误率从监督微调的 0.5699 降至本方法的 0.3577 字符错误率从监督微调的 0.5461 降至本方法的 0.2345。该子表中本方法在两类模型上均优于各自监督微调且 Qwen 路线取得子表内最低词错误率。当词错误率高于 0.5 时多数词错误而降至约 0.3 时约三分之二正确可供医患核对并输入下游纠错。

为理解词错误率大降而内容词分数小升的不对称需要看每 100 个参考词的错误分解。该图将每处编辑分为实词、形态与功能词 3 类只有实词同时影响两项指标。导读先看各组顶部总量再看红色实词段高度变化特别注意肌萎缩侧索硬化与帕金森两组的反差以及脑瘫与痴呆的中间形态。

[![原论文 Figure 3：WER edits per 100 reference words for SFT-only vs AP-GRPO hypotheses, decomposed into Stopword,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bea31f33ae5f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bea31f33ae5f/figure-2.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 3（完整原页）。

*论文图 2：每百个参考词的词错误堆叠对比，区分实词错误与功能词及形态变化的影响（原论文 Figure 3）。*

分解结果显示肌萎缩侧索硬化总量从每 100 个参考词 81.8 次降至 29.0 次其中实词从 77.9 次降至 26.1 次功能词从 3.7 次降至 3.0 次表明抑制了短提示上的幻觉插入例如把单字扩展为多字。脑瘫实词从 40.0 次降至 30.2 次总量从 46.8 次降至 38.0 次。痴呆实词从 18.3 次降至 12.2 次总量从 31.8 次降至 25.9 次。帕金森总量从 20.4 次变为 20.3 次 3 段几乎不变证实增益集中于幻觉严重的条件而非均匀提升且未胜出项提示轻度条件已接近天花板。

### 消融与严重程度分层如何证明两项奖励缺一不可

消融显示增益来自两项奖励与两项病理适配的协同而非单一模块。仅用锚门控时词错误率约 0.747 与监督微调约 0.750 几乎相同因为锚点在候选间差异小归一化优势几乎无信号。仅用音素奖励时降至 0.690 能对齐音素却易丢失组词连贯。去掉病理风格化后升至 0.740 因标准时长与实际后验严重错位而失去区分度。去掉混淆平滑后为 0.3725 完整版为 0.2885 。关闭约束为 0.4932 固定为 1.0 时为 0.4699 自适应达 0.2885 证实动态平衡的必要性。上述消融数值转述自正文第 5.2 节完整消融表未在结构化原表中提供。

定性示例可直观检验锚覆盖与音素分的协同。下表精选 4 种疾病各一例给出参考文本、Whisper 输出与本方法重建以及对应的锚覆盖与锚间音素分。阅读时先对照参考与 Whisper 的差异再看本方法在保留锚点的同时恢复了哪些锚间实词特别注意重度条件下长句恢复与短句幻觉抑制的不同表现。

| Example Audio | Text | ganchor | Rinter |
| --- | --- | --- | --- |
| (ALS, severe) | Whisper: the bah sheet teh fuh dah new fuh born | — | -3.860 |
|  | AP-GRPO: the bubble sheet tear for dark new for born | 1.0 | -1.31 |
| seg5 | Whisper: we doo juh buh muh-fla ih upward many | — | -2.353 |
| (Cerebral Palsy) | AP-GRPO: we do judith but multiform in upward many | 1.0 | -1.722 |
|  | Whisper: like..lai...like my sister who’s almost eight years older | — | -2.793 |
|  | AP-GRPO: like my sister who’s almost eight years older than | 1.0 | -1.956 |
|  | Whisper: it’s very rewarding work in wait clients and helping the | — | -1.635 |
|  | AP-GRPO: it’s very rewarding working with clients and helping | 1.0 | -1.356 |

肌萎缩侧索硬化例中 Whisper 音素分为 -3.860 本方法升至 -1.31 且锚覆盖为 1.0 正确恢复 bubble 等词。脑瘫例从 -2.353 升至 -1.722 痴呆长句从 -2.793 升至 -1.956 帕金森例从 -1.635 升至 -1.356 均保持锚覆盖 1.0 。这表明病理风格化使正确文本获得连贯低代价走廊而幻觉词因缺乏声学支持得低分从而被组内比较淘汰语义连贯性则由候选采样本身保证。

严重程度分层进一步揭示增益来源。该图为按说话人严重程度分层的词错误率柱状对比左右两组分别为肌萎缩侧索硬化与脑瘫条件。观察时先看每档内三色柱代表的基线与监督微调与本方法的高度再看重度柱上标注的下降量最后对照轻中度是否几乎不变以判断增益是否集中于重度。该对比直接检验音素奖励在锚间跨度长时的作用。

[![原论文 Figure 5：Severity-stratified Analysis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ae5c97be753c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ae5c97be753c/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页，本文讨论 Figure 5（完整原页）。

*论文图 3：按严重程度分层的词错误率柱状对比左右两组分别为两种构音障碍条件（原论文 Figure 5）。*

像素显示左组肌萎缩侧索硬化重度从 1.56 降至 0.43 下降 1.12 而轻度从 0.11 降至 0.06 中度从 0.42 降至 0.33 。右组脑瘫重度从 0.82 降至 0.66 下降 0.16 轻度保持 0.02 不变中度保持 0.16 不变。两组均呈现重度下降量大于轻中度的形态与原文关于音素奖励在锚间跨度长时贡献最大的判断一致。

正文文字另报告对偶变量与收敛行为脑瘫对应值升至约 1.5 最高肌萎缩侧索硬化在 1.0 附近波动帕金森缓慢下降痴呆最低该排序反映构音损伤而非整体词错误率。验证集词错误率在前 40% 训练步内收敛阈值 0.85 在 4 组数据上一致最优严格阈值下重度条件退化更陡。这些结论来自正文对训练过程的文字描述。

### 在临床部署前还需确认哪些边界与复现前提

#### 转录定位与系统依赖

方法聚焦忠实转录重建不直接生成修复后音频。原文明确将语音合成留作未来工作认为在当前设置下对语音生成或发声模块做微调与强化学习远不如文本侧对齐稳定。实践中本方法可作为前端转录模块后接个性化或病理感知合成以产生可听输出。这种定位决定了本文评测围绕文本忠实度而非音频自然度或说话人相似度。

奖励虽不需参考转录系统仍依赖监督微调参考策略、锚点提取、后验图质量与按疾病训练的时长先验。帕金森数据集增益相对有限原文将其归因于数据规模、说话人多样性与疾病特异音素建模可靠性的综合约束。更大更多样的病理语音语料仍是稳健临床泛化的重要基础而非仅靠奖励设计即可弥补。

#### 锚点误差与临床呈现边界

当提取出现幻觉、置信度校准不良或漏掉关键词时锚门可能提供不完整或有偏的结构指引。单调匹配按时间从左向右为每个锚点寻找最早可兼容的未匹配区间并以置信度加权覆盖度计分虽能缓解错位仍会继承预处理识别与时间戳误差。严格阈值下重度条件退化更陡也说明锚点稀疏会直接削弱可辨别区间。

方法优化转录忠实度而非广义临床正确性或交际意图。部分病理语音存在话语级歧义、认知语言混乱或多种合理重建单一转录会隐藏不确定性。原文建议实际部署同时呈现不确定性提示、已提取锚点与原始录音访问入口而非只给一个文本以便照护者核对意图并衔接下游纠错。

#### 复现配置与数据划分

复现配置方面实验使用 3 张 NVIDIA A100 80 GB GPU（图形处理器）骨干为 Qwen2.5-Omni-7B 与 Audio-Flamingo 3 并冻结音频编码器与关闭发声模块注意力层使用秩为 16、缩放系数为 32 的低秩适配。监督微调学习率为 \(2\times10^{-5}\) 批量为 3 并累积 4 步共训练 2 轮。对齐阶段组大小为 32 采样温度为 1.2 截断参数为 0.2 学习率为 \(5\times10^{-6}\) 最大输出长度为 64 个词元锚覆盖约束目标为 0.95。

时长模型按疾病单独训练与监督微调共用同一划分且不使用测试说话人数据因此不引入额外配对需求。锚点阈值为 0.85 且至少保留 3 个字符混淆平滑组内取 0.4、组外取 0.1 Soft-DTW 平滑参数为 0.1。选型上重度构音障碍预期获益最大可优先启用锚约束与音素对齐轻度或以语言损伤为主的条件增益较小阈值 0.85 在 4 组数据上一致最优可直接复用而不必按病调参。

训练划分上 4 组数据均按说话人切分监督微调阶段使用转录对齐阶段不使用参考转录奖励完全来自患者自身录音的锚点与声学证据。时长模型与监督微调共用同一划分且不使用测试说话人数据因此不额外增加配对需求。锚点在强化学习前一次提取并缓存覆盖训练、验证与测试录音验证集用于观察对齐动态并选择检查点。对齐从监督微调策略初始化仅训练一个对齐轮次组大小为 32 采样兼顾多样性与可辨别性。

词级采集的 TORGO 与 UASpeech 需先拼接为伪句子再做句子级重建。第一阶段按词性模板组装短句词间拼接保留 80 ms 静音优先选用阵列麦克风通道覆盖达到全部说话人词表。第二阶段再贪心拼接为长句 TORGO 目标为 9 个词、UASpeech 目标为 8 个词句间分别保留 160 ms 与 250 ms 停顿以区分词界与句界。合并后平均句长分别约为 10.4 个词与 9.5 个词既保留自然语流长度又为锚间区间提供可辨别的声学跨度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧长步长原文未披露，锚点要求至少三个字符，锚间跨度要求至少 5 帧至多 500 帧，单音素至多扩展 10 帧，延迟与实时系数原文未披露
- **训练与评测数据**：肌萎缩侧索硬化 TORGO 合并后 833 条，脑瘫 UASpeech 合并后 3819 条，帕金森 578 条，痴呆 4645 条均按说话人切分训练验证测试比例为 70 比 10 比 20，孤立词经词汇对齐拼接为语句
- **算力与训练耗时**：3 张 NVIDIA A100-80 GB GPU，监督微调与一组强化学习训练，组大小 32，温度 1.2，最大 64 词元具体总步数按数据集规模给出公式而未列出绝对数值
- **核心超参数与配置**：监督微调学习率 2e-5，批大小 3 累积 4 共 2 轮，强化学习学习率 5e-6，裁剪 0.2 对偶步长 0.05 动量 0.9 增强 2.0，锚期望 0.95 下界 0.05，混淆组内 0.4 其余 0.1 平滑 0.1，锚阈值 0.85
- **推理速度与部署开销**：解码采用温度采样，最大输出 64 词元，延迟吞吐显存与实时系数原文未披露
- **开源产物与协议状态**：原文未披露代码权重数据演示的公开状态本次未发现可用作者资源不声称已公开
- **附录与补充材料要点**：附录给出音素后验与柔性规整背景，混淆矩阵按发音部位分组，拉格朗日松弛验证，语义连贯性评估，词汇对齐两阶段细节，锚覆盖统计，约束优化证明与定性示例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1287`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1287/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1287.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1287`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TORGO上Qwen2.5-Omni的WER从0.7495降至0.2885且四个疾病集至少一个骨干取得最低WER与CER。

- 核心优势：八对照直接消融显示单分支失效而完整自适应组合达0.2885并将内容词错误从77.9降至26.1。

- 核心优势：给出拉格朗日等价与收敛证明并以说话人级划分与TTDS隔离实现防泄漏控制。

- 主要短板：Parkinson Audio-Flamingo 3出现WER从0.1615升至0.1682的明确退化与两骨干四数据集均优表述存在字面出入。

- 主要短板：TORGO与UASpeech词级录音经人工静音拼接为伪语句，与自然连续语音韵律差异可能高估可分性。

- 主要短板：单调匹配相似度阈值ρ数值原文未说明且优化器预热调度与训练时长等关键复现细节缺失。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
