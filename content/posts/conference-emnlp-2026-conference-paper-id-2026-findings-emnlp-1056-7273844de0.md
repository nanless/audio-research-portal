---
title: "A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls"
date: 2026-11-30
draft: false
description: "针对财报问答中文字是否回避与声音是否迟疑经常不一致的问题，DualEvasion 以 60 场电话会议的 505 个双标签样本证明前沿模型文本检测接近人类而声音迟疑检测明显塌陷，显式说话人基线仅带来小幅提升且市场关联仍属小样本探索。"
tags: ["基准设计", "统计分析", "语音属性识别", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "颤抖的声音未必是回避：财报问答中文字与声音回避检测的双通道基准"
paper_digest_original_title: "A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1056"
paper_digest_workbench_source_sha256: "49b6728a40099ac65c41a83ace7f47fb71a4914d592ccb4900f61167a2665afd"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1056/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1056.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音属性识别"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对财报问答中文字是否回避与声音是否迟疑经常不一致的问题，DualEvasion 以 60 场电话会议的 505 个双标签样本证明前沿模型文本检测接近人类而声音迟疑检测明显塌陷，显式说话人基线仅带来小幅提升且市场关联仍属小样本探索。"
paper_digest_reader_sections: [{"heading":"财报问答中说了什么与怎么说为何必须分开判定","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DualEvasion 从原始录音到双标签评测的完整数据流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两轮独立标注如何建立个人基线并检验一致性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本接近人类而声音塌陷：零样本下的模态差距与绝对线索依赖","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"少样本参照阈值微调与市场波动关联的附加检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"小规模双标注的边界复现前提与工程选型含义","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Financial Tech Lab, KakaoBank Corp."],"name":"Mirae Kim"},{"affiliations":["Financial Tech Lab, KakaoBank Corp.","Yonsei University"],"name":"Seonghun Jeong"},{"affiliations":["Financial Tech Lab, KakaoBank Corp."],"name":"Youngjun Kwak"}]
paper_digest_abstract_sha256: "96d6f186dfd6084960a40b24b82dba852cdd0153e1492ffa474b7d159cac11d9"
paper_digest_sidecars: {"citation.bib":{"sha256":"301a3a60215071d99b1127f1d739ca06a8241d1f9e727c104c038721722ea21b","url":"/audio-research-portal/client/papers/2026-11-30/conference-7273844de09ce0251f6c5958/citation.bib"},"citation.json":{"sha256":"ac54a8b91e6b6954500282e2f5f795ae9289603cdfc3e4128c3bdecd4d92fa80","url":"/audio-research-portal/client/papers/2026-11-30/conference-7273844de09ce0251f6c5958/citation.json"},"citation.ris":{"sha256":"004d04a4166184d2dcedadacfc6ad499defdffadc044bf6d76677ec7fb48804d","url":"/audio-research-portal/client/papers/2026-11-30/conference-7273844de09ce0251f6c5958/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4b7f59cc811e701436467d0db3e584070a2968c6be43274fae0449ea84c33943","url":"/audio-research-portal/client/papers/2026-11-30/conference-7273844de09ce0251f6c5958/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1056"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1056"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1056"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1056/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1056.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d424d06fee83ace359f8ff70a3d6a1f84dbff8b8f40df1931099eaad282f9fc7"
paper_digest_api_reader_plan_sha256: "da1c5341deb9f8e9a4f2f15194521fabb8693e826d95fde918d7218f34efe86f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "65bcd0cb00073efbb1a53463b5f754c25a7efdedb070be4099c95cc286492de6"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9b27c66dc70831486eca4f7723c6a05622dfd0f6f68ec4598cadc8204fc4f253"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "676998be947309c42c9af2ef6ea16e707f5970331d6d3b24ddb1ab4f1a562ae1"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "efeac9e651fbaf5345391f0ff54946b69272b7e31bbd148fa5d7bbac0facf757"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 颤抖的声音未必是回避：财报问答中文字与声音回避检测的双通道基准

> 英文题目：*A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1056`
> DOI：`10.18653/v1/2026.findings-emnlp.1056`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1056/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1056.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Mirae Kim：Financial Tech Lab, KakaoBank Corp.
- Seonghun Jeong：Financial Tech Lab, KakaoBank Corp.；Yonsei University
- Youngjun Kwak：Financial Tech Lab, KakaoBank Corp.

## 📌 核心摘要

**问题与瓶颈：** 财报电话问答以分析师提问与高管回答为输入，要求判断回答是否实质回应问题并判断声音是否自信，输出文本回避与声音自信两路二分类标签。现有回避检测只看转录文本，把回避视为单一文本现象，忽略了语调、停顿与迟疑等声音线索如何独立传递信息。难点在于声音自信具有说话人依赖性，同一绝对声学取值在习惯性慢速或常用填充词的高管身上可能是常态，在另一位高管身上则可能是迟疑。论文数据显示 32.1% 的实例出现跨模态不一致，即文本直接但声音不自信，或文本回避但声音沉稳，说明单看文本会漏掉一整维信息。

**核心思路与方法架构：** 与最接近的纯文本回避基准相比，增量在于增加独立的声音自信标注并配套说话人基线校准评测，保留文本回避二分类框架。基准 DualEvasion 包含 60 通电话中 505 个问答对，覆盖 49 个股票代码与 2023 年至 2025 年区间，两位金融领域专家分别独立标注文本是否回避与只听音频判断是否自信。声音标注前要求先听同一通电话中该高管其他回答以建立个人基线，避免把习惯性特征误判为不自信，另取 52 条由 5 位专家复核一致性。单条样本以 16 kHz 单声道波形进入流程，经 25 ms 窗与 10 ms 跳计算均方根能量并提取静音占比、长停顿占比、响度波动与浊音占比，再与说话人均值作差得到相对偏离供分析。评测采用零样本分类比较文本与音频模型，辅以绝对值与说话人中心化后点二列相关对比，以及提供同说话人参考音频的少样本与显式基线推断校准实验，另做事后波动率回归探索市场关联。

**关键实验与核心代价：** 在 DualEvasion 全部 505 个问答对上的零样本评测下，以宏观 F1 (macro F1) 计，文本回避检测上 GPT-5 为 87.4，高于最强可比基线 Gemini-3-Flash 的 84.7，而声音自信检测上最强音频模型 GPT-Audio 仅为 58.5，显著低于文本侧，形成明显模态差距。瓶颈集中在非自信类，其 F1 仅为 30.8 至 39.2，远低于自信类的约 79，而 GPT-5 文本与人工一致性科恩 κ (Cohen's κ) 达 0.813，接近人工间 0.866，声音侧 Gemini-3-Flash 与人工一致性仅 0.225，远低于人工间 0.774。声学分析显示 Gemini-2.5-Flash 的平均绝对相关从 0.195 变为中心化后 0.032，差距 0.164 在 60 通电话聚类自助法下显著，而人工标注者相关保持稳定或略升，说明模型依赖绝对声学值而非相对偏离。显式推断说话人基线后再判断使 Gemini-2.5-Flash 非自信 F1 从 38.5 变为 43.2，Gemini-3-Flash 从 38.7 变为 41.6，GPT-Audio 从 38.2 变为 39.2，提升有限且仍远离人工水平。代价侧阈值扫描与五折微调均未解决非自信检测，Qwen2-Audio 微调后宏观 F1 从 28.0 变为 48.6 但非自信 F1 从 36.2 降为 32.4，增加同说话人参考至 3 条使 Gemini-2.5-Flash 非自信 F1 从 38.5 降至 28.2，GPT-Audio 从 38.2 降至 23.8。

**适用边界与深读导览：** 结论成立前提是财报问答场景与自信作为声音维度的可操作化定义，声音维度并未穷尽讽刺或策略性沉稳等其他线索。市场波动率关联仅基于 60 通电话的子集覆盖回归，作者定性为探索性而非因果，且部分电话问答覆盖不全，高覆盖阈值下样本进一步减少。未覆盖失效场景包括跨行业口音习惯差异、极短回答与长达近 5 分钟回答的稳定性，以及无说话人参考时的部署表现。需深究标注指南与提示模板可查方法与附录对应小节，需核对声学特征定义与波动率计算可查细节详述与实验结果表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 财报问答中说了什么与怎么说为何必须分开判定

财报电话会议包含事先准备的陈述与实时互动的问答两个部分，前者措辞严谨且可预演，后者要求高管即时回应分析师的针对性提问。以往工作利用文字记录、声学特征与市场时序预测波动率与收益方向，并发现回避与语义偏离可能提前对应经营压力与负面市场反应。问答环节因较少脚本化而信息含量更高，成为检验高管是否正面回应的自然场景，也对回避界定的可靠性提出更高要求。

既有回避检测几乎完全依赖文字记录，把回避视为单一维度现象，只看回答是否实质触及问题核心。这种做法隐含较强假设，即文字内容足以代表沟通姿态。然而在口语场景中，语调、停顿与语速同样传递态度，文本完整但声音迟疑，或文字迂回但语气镇定，可能对应不同解读。仅看文字会系统性漏掉声音维度的独立信号，也难以解释跨模态不一致的样本。

本文把声音维度操作化为说话人置信度，区分为自信与迟疑两类，依据为填充停顿、迟疑延长、语调起伏与整体紧张感等可感知的韵律线索。关键难点在于说话人依赖性，同一绝对停顿时长对习惯慢速者可能属于常态，对习惯快速者则属于偏离。因此标注与评测都需要在同一通话内先建立每位高管的个人基线，再判断目标回答是否偏离该基线，而非使用统一阈值做绝对判定。

双标签的联合分布直接检验两个维度是否独立，若大量样本出现跨模态不一致，则说明单看文本并不充分。下表按文字是否回避与声音是否迟疑交叉统计 505 个问答对的数量与占比，数据来自 60 场电话会议的人工裁定结果，是后文讨论模态差距与市场增量价值的事实起点，阅读时可先关注不一致两行的合计规模。

| Text Vocal | Count | % |
| --- | --- | --- |
| Direct Confident | 302 | 59.8 |
| Direct Unconfident | 67 | 13.3 |
| Evasive Confident | 95 | 18.8 |
| Evasive Unconfident | 41 | 8.1 |
| Cross-modal disagreement | 162 | 32.1 |

分布显示文字直接且声音自信的样本为 302 个，占比 59.8%，为绝对多数，但跨模态不一致合计达 162 个，占比 32.1%，其中文字直接但声音迟疑为 67 个，占比 13.3%，文字回避但声音自信为 95 个，占比 18.8%。2 维仅呈弱相关，表明声音维度捕捉到文本之外的信息，也为后文检验声音信号是否带来市场解释增量留下依据。

### DualEvasion 从原始录音到双标签评测的完整数据流程

与以往财报问答数据集相比，DualEvasion 的增量在于同时提供文字与声音两个独立标签。以往的 SubjECTive-QA 与相关金融问答工作以及 EvasionBench 均只从文本标注回避，标注者多为普通人力或大语言模型。DualEvasion 覆盖 2023 年至 2025 年多个交易所与行业板块，由金融领域专家分别完成文本与声音两轮独立标注，声音轮只听音频而不看文字，以保证 2 维互不干扰。

数据流程始于通过商业许可获取的录音，先用 WhisperX 生成句子级时间戳，再与带说话人身份的文字记录对齐，切分为问答对。初始 3,592 场含音频的电话会议经过 3 轮筛选，仅保留由同一高管回答全部提问、问答对不少于 4 个且单条回答短于 300 秒的 93 场，最终选取 60 场共 49 个股票代码的 505 个问答对。以 1 秒 16 kHz 单声道片段为例，声学分析按 25 ms 窗长与 10 ms 步长计算帧级能量，每秒约得到 100 帧，原文未披露模型内部张量形状与特征维度，此处仅能追踪到帧级特征层面。

下图用一个具体问答展示任务的双通道要求，上方为分析师关于航运收入占比与增长目标的提问，下方为高管回答的文字与波形，波形中三处标红提示停顿与能量变化。阅读时可先看文字是否正面回应，再对照波形思考声音是否迟疑，以体会单看文字可能误判的位置，并理解后文为何要分开评价两个维度。

[![原论文 Figure 1：The challenge of DualEvasion: an LLM detects textual evasion but misses vocal unconfidence in the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-1.png)

*论文图 1：财报问答双通道判定示意：分析师提问与高管回答的文字波形并列，下方分设文本与声音两项判定（原论文 Figure 1）。*

图中分析师询问航运相关收入已占总收入 16% 时是否有更高目标，高管回答强调关键增长驱动与重要性提升，文字上看似正面。大语言模型在文本标签上判断正确，但在声音标签上把实际迟疑误判为自信，红色感叹号标记的长停顿与低能量段正是人类标注者会注意的线索。该对比直观呈现后文的模态差距，即文本易判而声音难判，也说明绝对停顿不能直接等同于回避。

评测阶段文本模型只读问答文字，声音模型只听目标回答音频，均采用零样本提示，不提供同一说话人的其他回答作为参照，所有模型参数冻结，仅按提示词推理。商业声音模型的分数为 3 次运行的平均，其余模型为单次运行。原文未披露解码步数、前瞻窗口、实时系数与显存开销，也未说明流式分块方式，因此无法评估部署延迟，只能讨论分类准确性层面的差距。

### 两轮独立标注如何建立个人基线并检验一致性

文本回避标注只看语义内容，不考虑声音表现。直接指回答针对核心问题给出相关且具体的解释，即使没有精确数字也算直接。回避包括遗漏关键信息、含糊其辞、答非所问、复述问题、明确拒绝、转移话题、声称不知、部分作答、曲解字面、重复旧话、质疑前提或归因外部等情形。2 位金融专家独立标注全部 505 个样本，Cohen κ 为 0.866，原始一致率为 94.7%，表明文本维度标准较为稳定，裁定后作为评测标准。

声音置信度标注单独进行，标注者只听音频，不看文字与文本标签，先听完同一通话内同一高管的全部回答以形成个人基线。自信对应稳定清晰、节奏连贯、填充词少与表达流畅，迟疑对应声音颤抖、频繁长停顿、填充词多、语速不均或整体紧张。若某位高管习惯性语速慢或常用语气词，不因该习惯本身判为迟疑。2 位专家的 Cohen κ 为 0.774，原始一致率为 87.5%，另有 5 位专家在 52 个样本子集上的 Fleiss κ 为 0.713，达到较高一致。

下图为声音标注的实际操作界面，同一页面集中呈现同一说话人的多条回答，每条配有可播放的音频条与置信二选一按钮，下方还设有可选的备注框。阅读时可注意顶部要求先听完同一说话人全部回答的提示，以及每条回答的时长差异，这正是把个人基线落到操作层面的关键设计，也与指南中的相对判断要求一致。

[![原论文 Figure 4：Annotation interface for vocal confidence.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-4.png)

*论文图 4：声音置信度标注界面：同一说话人多条回答集中试听并逐条选择置信标签（原论文 Figure 4）。*

界面标题显示 AVTR 2023 年第 4 季度共 4 条音频，依次列出回答编号 11、20、21 与 22，对应时长分别为 0:16、0:28、0:29 与 0:26。每条下方并排 Confident 与 Unconfident 两个选项，右侧附有可选的判断依据输入框。顶部粉色提示条明确要求为考虑说话人特性先听完同一说话人的全部回答再评价，与指南中的基线要求一致，说明人类判断是有参照的相对判断，而非绝对阈值。

3 个最强声音模型两两之间的 Cohen κ 仅 0.309 至 0.483，明显低于人类标注者之间的 0.651 至 0.917，说明模型不仅与人类不一致，彼此之间也不稳定。标注备注中 9 条留言全部对应迟疑判断，提及大幅叹息、慢于平常的语速或句中停顿等线索。这一负结果进一步表明迟疑判断缺乏可迁移的绝对标准，未来需要更明确的说话人归一化机制，而非更大规模的单点音频分类。

### 文本接近人类而声音塌陷：零样本下的模态差距与绝对线索依赖

评测以人工裁定为标准，文本模型读文字，声音模型听音频，均为零样本，商业声音模型取 3 次平均。文本侧 GPT-5 与 Gemini-3-Flash 的宏平均 F1 分别为 87.4 与 84.7，前者与标注者的 Cohen κ 为 0.813，接近人际的 0.866。声音侧最好仅 58.5，迟疑类 F1 仅 30.8 至 39.2，自信类可达约 79，模型与人类的声音一致性仅 0.225，远低于人际的 0.774。全部判自信的多数基线为 44.0 宏平均 F1，最强声音模型已超该线，弱模型则因过度预测迟疑而低于该线，说明差距并非简单的多数类偏置。

为检验绝对线索假设，原文提示模型先从 3 条同说话人参照推断语速音高与韵律基线，再判断目标是否偏离。下表对比无参照与增加说话人归一化提示后迟疑类 F1 的变化，可直接读出改进幅度是否足以弥合与人类的差距，阅读时可先看增量列再看绝对水平。

| Model | Baseline | +Speaker Norm. | ∆F1 |
| --- | --- | --- | --- |
| Gemini-2.5-Flash | 38.5 | 43.2 | +4.7 |
| Gemini-3-Flash | 38.7 | 41.6 | +2.9 |
| GPT-Audio | 38.2 | 39.2 | +1.0 |

表中 3 个模型均有提升，Gemini-2.5-Flash 从 38.5 升至 43.2，提高 4.7 个百分点，Gemini-3-Flash 提高 2.9 个百分点，GPT-Audio 仅提高 1.0 个百分点，绝对值仍远低于人类一致性，说明显式基线推理有帮助但未解决根本问题。为解释提升有限的原因，下图对比模型与人类判定和声学特征的相关性，左侧为差距最大的 Gemini-2.5-Flash，右侧为人类标注者，横轴为 4 种特征，纵轴为与迟疑标签的相关性，深色为绝对值，浅色斜线为说话人相对值。

[![原论文 Figure 2：Correlation between acoustic features and unconfident predictions for Gemini-2.5-Flash, the model…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-2.png)

*论文图 2：绝对与说话人相对声学特征和迟疑判定的相关性对比：左侧模型依赖绝对值，右侧人类保持稳定（原论文 Figure 2）。*

左侧模型在长停顿、静音占比、响度波动与浊音占比上的绝对值相关均明显高于说话人相对值，平均绝对相关从 0.195 降至 0.032，差距为 0.164 且在 60 场电话会议的整群自助检验中显著。右侧人类则无此下降，共识标签从 0.088 升至 0.104，差距为负且不显著。这一分化表明模型按绝对响亮与停顿长短判迟疑，而人类做相对判断，把个人习惯与真实偏离分开，这正是校准困难的统计根源。

### 少样本参照阈值微调与市场波动关联的附加检验

除显式基线提示外，原文还检验阈值调整与任务微调能否挽回迟疑类。对暴露对数几率的两个开源模型，即使取最利于迟疑类的阈值，迟疑类 F1 也仅达 36.7 与 35.5，勉强超过未调分数，且会把宏平均拉低到多数基线之下。微调采用五折交叉验证以应对仅 505 个样本的小数据，下表对比零样本与微调后的迟疑类与宏平均 F1，可判断监督是否解决少数类识别问题。

| Model | Setting | Unconf. F1 Macro F1 |
| --- | --- | --- |
|  | zero-shot 36.2 | 28.0 |
| Qwen2-Audio |  |  |
|  | fine-tuned 32.4 (-3.8) | 48.6 (+20.6) |
|  | zero-shot 30.8 | 51.7 |
| Audio-Flamingo-3 |  |  |
|  | fine-tuned 34.7 (+3.9) | 53.5 (+1.8) |
| VibeVoice-ASR | fine-tuned 9.9 | 48.8 |

微调并未稳定改善迟疑类，Qwen2-Audio 的宏平均虽提高 20.6 个百分点，但迟疑类从 36.2 降至 32.4，提升主要来自自信类的恢复。Audio-Flamingo-3 迟疑类仅从 30.8 升至 34.7，VibeVoice-ASR 迟疑类仅 9.9，表明监督本身未补上相对判断能力。另一思路是直接在提示中前置 1 至 3 条同说话人参照音频，让模型对照判断，下表展示该少样本参照对两类精度召回与宏平均的影响。

| Model Methods | Precision | Confident Recall | F1 | Precision | Unconfident Recall | F1 | Macro-F1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | 83.7 | 72.0 | 77.4 | 32.0 | 48.4 | 38.5 | 57.9 |
| fewshot(n=1) | 83.6 | 77.1 | 80.2 | 34.5 | 44.4 | 38.9 | 59.5 |
| Gemini-2.5-Flash |  |  |  |  |  |  |  |
| fewshot(n=2) | 81.1 | 85.6 | 83.3 | 34.1 | 26.9 | 30.1 | 56.7 |
| fewshot(n=3) | 81.1 | 91.9 | 86.2 | 41.8 | 21.3 | 28.2 | 57.2 |
| baseline | 84.0 | 67.8 | 75.0 | 30.7 | 52.5 | 38.7 | 56.8 |
| fewshot(n=1) | 84.2 | 81.9 | 83.0 | 39.5 | 43.5 | 41.4 | 62.2 |
| Gemini-3-Flash |  |  |  |  |  |  |  |
| fewshot(n=2) | 82.5 | 88.2 | 85.3 | 42.0 | 31.5 | 36.0 | 60.6 |
| fewshot(n=3) | 82.2 | 88.4 | 85.2 | 41.0 | 29.6 | 34.4 | 59.8 |
| baseline | 83.5 | 74.6 | 78.8 | 32.8 | 45.7 | 38.2 | 58.5 |
| fewshot(n=1) | 80.9 | 84.1 | 82.5 | 31.5 | 26.9 | 29.0 | 55.7 |
| GPT-Audio |  |  |  |  |  |  |  |
| fewshot(n=2) | 81.1 | 86.4 | 83.7 | 34.1 | 25.9 | 29.5 | 56.6 |
| fewshot(n=3) | 79.8 | 84.4 | 82.0 | 27.1 | 21.3 | 23.8 | 52.9 |

增加参照并未带来一致增益，Gemini-2.5-Flash 在 3 条参照时迟疑类 F1 从 38.5 降至 28.2，GPT-Audio 从 38.2 降至 23.8，更多参照反而把预测推向自信类，自信召回上升而迟疑召回下降。模型间声音标签的一致性也明显低于人类，说明模型难以从示例中形成稳定的个人基线。最后原文探索标签的市场含义，按电话会议层面的回避率与迟疑率回归财报后波动率，下图展示不同问答覆盖率下文本声音与联合模型的解释力。

[![原论文 Figure 3：R2 of text-only, audio-only, and combined regression models for post-earnings stock volatility…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7e39a4e6988e/figure-3.png)

*论文图 3：不同问答覆盖率下文本声音及联合回归对财报后波动率解释力的变化趋势（原论文 Figure 3）。*

图中 4 个子图分别对应 3 天窗口、7 天窗口、15 天窗口与 30 天窗口波动率，横轴为问答覆盖率阈值，取值从 0 至 0.9，纵轴为决定系数 \(R^{2}\)，取值从 0 至 0.25，图例区分文本单模型、声音单模型与两者联合模型 3 条曲线。横轴各刻度旁标注保留电话会议数，标注值包括 60 场与 17 场等档位。由于样本为 60 场电话会议，覆盖率阈值取值为 0.9 的档位包含场次有限，原文明确将其定为探索性关联而非因果证据，显著性多为边缘水平。

总体而言，阈值微调与少样本参照 3 类干预均未根本解决迟疑召回，市场增量虽指向声音的补充价值，但受样本与覆盖率限制，只能视为探索性提示。这一组负结果与弱阳性结果共同说明，说话人感知的音频理解仍是开放挑战，需要超越单条音频分类的新机制，而非简单增加参照数量。

### 小规模双标注的边界复现前提与工程选型含义

基准规模受双轮独立标注与逐通话基线试听的成本限制，仅含 60 场电话会议的 505 个问答对，覆盖 11 个行业与 49 个股票代码，回答时长中位数为 66.9 秒，范围从 0.2 秒至 296.9 秒，总音频约 10.9 小时。声音维度以置信度为切入点，虽可感知且可标注，但并未穷尽回避相关的全部声音现象，如策略性放缓或音色控制等仍未纳入，结论不宜外推为全部声音回避。

市场关联基于 60 场的小样本回归，随覆盖率收紧样本进一步减少，波动率计算依赖交易日零点的界定与对数方差定义，短窗效应可能受少数电话会议驱动，未做因果识别。部署层面未验证跨年份跨行业与跨说话人泛化，也未披露延迟实时系数与显存占用，商业闭源模型的版本漂移会直接影响复现，附录虽给出提示词与声学特征定义，但不足以支撑生产级选型。

复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。本次未确认作者资源可用，公开状态以原文披露为准，不宜默认已开源。文本侧可用开源与商业大语言模型按附录提示词复现零样本分类，声音侧需准备 16 kHz 单声道音频与说话人分组信息，微调需按五折划分避免泄露。原文未提供可交互的试听演示页，阅读时可以附录的标注指南与界面截图对照理解迟疑线索，不应虚构听感链接。

工程上应把声音迟疑视为独立补充信号，而非文字回避的替代。文本回避检测已接近人类，可直接用于问答实质性筛查。声音置信度检测仍远低于人类，且对绝对响度与停顿敏感，单独用颤抖声音判定回避会误伤习惯性慢速或低能量说话人。若要使用声音信号，建议至少引入同说话人参照并做说话人中心化，同时结合文本联合建模，并在短期波动等场景做小样本审慎验证，而非作为单一决策依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道，帧级均方根能量按 25 ms 窗长与 10 ms 步长计算，静音判定为峰值归一化后低于负 35 dB，长停顿为连续静音不短于 300 ms，基频用 Praat 自相关法按 75 Hz 至 400 Hz 与 10 ms 步长估计，回答时长中位数 66.9 秒，范围 0.2 秒至 296.9 秒，总音频 10.9 小时，模型延迟与实时系数原文未披露
- **训练与评测数据**：DualEvasion 含 60 场电话会议的 505 个问答对，覆盖 49 个股票代码与 11 个行业，时期为 2023 年至 2025 年，市值范围 USD 56M 至 USD 189B，纽约证券交易所 27 场，纳斯达克 17 场，标准普尔 500 指数成分 16 场，初始 3,592 场经三轮筛选至 93 场后抽取 60 场，验证子集为 52 个回答
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与训练步数耗时，零样本评测未说明推理硬件，微调仅说明对 3 个开源语音模型做五折交叉验证，未给出优化器细节与算力开销
- **核心超参数与配置**：零样本采用附录提示词直接分类，商业声音模型取 3 次运行平均，其余单次运行，少样本参照取 1 至 3 条同说话人音频，说话人归一化用 3 条参照先推断基线再判偏离，声学分析用负 35 dB 与 300 ms 阈值，学习率批大小等微调超参原文未披露
- **推理速度与部署开销**：原文未披露实时系数延迟吞吐与显存占用，无自回归步数与前瞻窗口说明，仅报告分类精度召回 F1 与一致性系数，无法评估流式部署代价
- **开源产物与协议状态**：本次未确认作者代码权重数据可用，公开状态以原文披露为准，不宜默认已开源，附录提供标注指南提示词与声学特征定义，可支持按提示词复现分类流程
- **附录与补充材料要点**：附录含数据集构成与回答时长统计，文本与声音标注指南，5 位专家声音一致性与 3 个模型的模型间一致性对比，多数基线与阈值扫描，3 个模型的五折微调，4 种声学特征提取定义，少样本参照结果，市场波动率回归定义与覆盖率分析，全部提示词模板

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1056`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1056/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1056.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1056`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提供文本回避与声音自信双独立标签，32.1%跨模态不一致支撑联合研究必要性。

- 核心优势：金融专家双标注一致性高且设说话人基线校准，另有52条五专家复核保证标注质量。

- 核心优势：覆盖文本与音频多模型及多数类基线，并报告阈值扫描五折微调与少样本等负结果对照。

- 主要短板：全文未提供代码权重数据集与演示链接且无可验证官方URL，核心产物不可获取。

- 主要短板：商用外多数结果为单次运行且仅内部505对评测，无公开基准泛化与方差报告。

- 主要短板：处理为离线整段输入且无RTF延迟功耗与测试硬件实测，无部署级工程验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
