---
title: "Estimating Surprisal from the Speech Signal"
date: 2026-11-30
draft: false
description: "本文去除文本瓶颈并用重要性采样把语音编码概率边缘化为抽象词概率，在 162 句听觉瞳孔数据上发现边缘化词惊奇值持续优于特定实现且音素与帧亦有预测力，但增量仅在千分之几量级并在控制试次时间后完全消失。"
tags: ["统计分析", "语音大模型", "听觉努力与认知负荷", "语音", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从语音信号直接估计惊奇值"
paper_digest_original_title: "Estimating Surprisal from the Speech Signal"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2397"
paper_digest_workbench_source_sha256: "de44a8e68ad2ea090f0099437a46c218f33bc6b2bad3b286a92524d1f766d409"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2397/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2397.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文去除文本瓶颈并用重要性采样把语音编码概率边缘化为抽象词概率，在 162 句听觉瞳孔数据上发现边缘化词惊奇值持续优于特定实现且音素与帧亦有预测力，但增量仅在千分之几量级并在控制试次时间后完全消失。"
paper_digest_reader_sections: [{"heading":"听觉惊奇值为何不能直接套用文本模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从波形到词概率的完整链路与四种惊奇值","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"重要性采样如何把编码概率折算为抽象词概率","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"边缘化词惊奇值在词层级持续优于特定实现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"偏移子词粒度与时间基线的稳健性检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界复现要点与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Zurich"],"name":"Zachary Hopton"},{"affiliations":["ETH Zürich","CHI-FRO"],"name":"Samuel Kiegeland"},{"affiliations":["ETH Zürich"],"name":"Francesco Ignazio Re"},{"affiliations":["University of Zurich"],"name":"Patrick Haller"},{"affiliations":["University of Minnesota"],"name":"Matthew B. Winn"},{"affiliations":["ETH Zürich"],"name":"Ryan Cotterell"},{"affiliations":["University of Zurich"],"name":"Eleanor Chodroff"}]
paper_digest_abstract_sha256: "88c0f2bcea1261e071925c4777951bea5d2d85a9d9f10cb88b627ac11c415e77"
paper_digest_sidecars: {"citation.bib":{"sha256":"5928cae4045a0c5c8c21c22fe83e3148906197d2bb2c05392c1502775bf4fc7d","url":"/audio-research-portal/client/papers/2026-11-30/conference-a906b919fa2c469712b72766/citation.bib"},"citation.json":{"sha256":"864756cd37052d840464d1bd32cddbe64631fefa420d45fd1abc0a8340015b3c","url":"/audio-research-portal/client/papers/2026-11-30/conference-a906b919fa2c469712b72766/citation.json"},"citation.ris":{"sha256":"597a98007d9edeaf2e969ff7db64283a3332990d32bee49f45569ea5def308ef","url":"/audio-research-portal/client/papers/2026-11-30/conference-a906b919fa2c469712b72766/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d44caba3261a642e5c7de49478db0112e7a620722dcc50ca81de5568d6b1828d","url":"/audio-research-portal/client/papers/2026-11-30/conference-a906b919fa2c469712b72766/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2397"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2397"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2397"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2397/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2397.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "63317ea516cffc32d8ab2446cee72f864aeb45f55dec3a07cac00908f35b9c4a"
paper_digest_api_reader_plan_sha256: "740fd4844bbbe7f3dad355cecad9a1c7cd2e8778cbb85a7762d491000acf1d66"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4ebdb54108c5344fabffea2896607e7575df30206b826bb65eb2ca0a0b76cf97"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c2ffa315e5b45bbaedcf84f5e7e4dd25d865af1d83ac2772a1136a2dd8049ecd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f4765b2e30a171e5f49c22d37bf156a660dfa600485d5f81e785a8706d121a2e"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "47f67822324cea0a0aa88d811def63c230c83e87feb5ab19df73fd14719637b4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"},{"facet":"scientific_topic","id":"scientific_topic.listening-effort","label":"听觉努力与认知负荷"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "统计分析"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从语音信号直接估计惊奇值

> 英文题目：*Estimating Surprisal from the Speech Signal*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2397`
> DOI：`10.18653/v1/2026.emnlp-main.2397`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2397/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2397.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **科学主题**：[听觉努力与认知负荷](/audio-research-portal/papers/?concept=scientific_topic.listening-effort)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zachary Hopton：University of Zurich
- Samuel Kiegeland：ETH Zürich；CHI-FRO
- Francesco Ignazio Re：ETH Zürich
- Patrick Haller：University of Zurich
- Matthew B. Winn：University of Minnesota
- Ryan Cotterell：ETH Zürich
- Eleanor Chodroff：University of Zurich

## 📌 核心摘要

**问题与瓶颈：** 惊奇度 (surprisal) 理论用下一个单位的负对数概率解释处理付出，但实证几乎只在阅读中检验，输入是离散词，文本语言模型可直接打分。听理解的输入是连续声学信号，把文本模型用于转写文本形成文本瓶颈，丢失韵律、音色与说话人信息，也回避了概率应定义在哪个单位上的问题。语音语言模型 (speech language model, speech LM) 直接对语音编码序列建模，消除了转写依赖，却带来失配：同一抽象词可有无穷多声学实现，模型对不同实现赋予不同概率，直接累加得到的是特定实现的惊奇度，而非抽象词的惊奇度。语音本身没有自然词界，而模型以固定帧操作，惊奇度可在帧、音素与正字法词多个粒度上计算，何种粒度能反映听努力尚不明确。

**核心思路与方法架构：** 与直接用语音语言模型给观测音频打分的基线相比，本文的增量是保持目标语音语言模型不变，引入文本到语音 (text-to-speech, TTS) 模型作为提议分布，用重要性采样对同一词的多种实现求边缘化，得到抽象词概率。以目标句为例，1 s 的 16 kHz 音频经特征提取与量化，对 GSLM 得到约 50 个编码，对 SpiRit-LM 得到约 25 个编码，再经自回归模型分解为条件概率连乘。估计时对完整文本用 Sesame 会话语音模型 (Conversational Speech Model, CSM) 以温度 1.0 采样 N = 500 个多说话人实现，用蒙特利尔强制对齐器 (Montreal Forced Aligner, MFA) 切分为词级实现，用因果 SimulStreaming Whisper Tiny 近似前缀单调转写函数检验预覆盖成员，再按目标与提议概率比加权并经投影到仍在预覆盖中的最短前缀后求平均得到前缀概率，条件概率取前后缀比后取负对数即为边缘化词惊奇度。所有语音语言模型与 TTS 均不重新训练，仅做推理期估计，同时在原始刺激音频上计算非边缘化的词、音素与帧级惊奇度作为对照。

**关键实验与核心代价：** 在 Winn (2016) 的 162 个 Revised Speech in Noise 句与 21 名正常听力被试非声码器试次的按条目十折交叉验证中，以相对无惊奇度基线的 held-out delta log-likelihood 为指标，用含听者与条目随机效应及当前与前一单位溢出项的广义加性混合模型 (generalized additive mixed models, GAMMs) 预测瞳孔直径，在瞳孔延迟 1000 ms 时词级边缘化估计均高于同模型非边缘化估计，GSLM 为 0.0041 高于 -0.0004，SpiRit-LM 为 0.0018 高于 -0.0031，Llama-Mimi 1.3B 为 0.0018 高于 0.0006，Llama-Mimi 8B 为 0.0029 高于 0.0009，配对自助检验差异 p 值均小于 0.05，非边缘化词惊奇度仅 8B 显著。音素与帧级非边缘化惊奇度多数显著，如 Llama-Mimi 1.3B 帧级在 1000 ms 为 0.0030，而 GSLM 帧级为 0.0009 且不显著。代价方面，边缘化覆盖率仅 65.8% 到 82.2%，估计存在极大值需按模型剔除一个极值，自助方差随子样本量从 100 增至 500 而下降，提议样本的说话人嵌入余弦距离接近 TIMIT 库间说话人分布。

**适用边界与深读导览：** 结论成立于英语朗读、单说话人平淡韵律、正常听力与最小音变受控条件，未覆盖自发语音、口音重音、噪声混响、听损人群与韵律指示信息，也未估计边缘化音素惊奇度。加入试次内时间平滑后所有模态与粒度的惊奇度增量均不显著，GPT-2 文本对照同样不显著，说明惊奇度整体是弱预测量。欲深究前缀概率、前缀基与投影定义及无偏性、一致性与相对偏倚界证明，可查阅正文第 2 节与附录 A 和 B，模型配置与 GAMM 数据划分可查阅附录 C、D 与 E 的对照表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 听觉惊奇值为何不能直接套用文本模型

#### 文本瓶颈与建模转向

人类语言主要通过语音传递，但惊奇值理论长期在书面文本上检验。在阅读中输入本就是离散文字，文本语言模型可直接赋予概率。在听觉中输入是连续声学信号，若把文本模型用于转写文本，概率定义在书写形式上而听者实际听到语音，便形成文本瓶颈。转写丢弃韵律、音色与说话人信息，使模型输入与听者输入脱节，也遮蔽了语音惊奇值应定义在何种单元上的根本问题。

已有听觉研究多把文本模型用于转写，即使把转写单位换成音素或音节，仍难保留韵律与声学细节。语音模型直接对语音编码序列建模，消除了转写依赖，却带来新的错位。其概率分布在离散语音码构成的字母表 \(\Delta\) 上，而非正字词构成的字母表 \(\Sigma\) 上。从编码概率恢复抽象词概率，需要解码映射 \(\Omega\) 把语音串转写为词串，且向前扩展语音时转写只保持或增长而不改写既往结果。本文正是在此转向下追问抽象与实现之分与多粒度比较。

#### 抽象实现之分与多粒度

同一抽象词可有无穷多声学实现，差异来自音系环境、说话人特征、录音条件、背景干扰与混响等，模型对不同实现赋予不同概率。若直接累加当前语句的编码概率，得到的是特定实现的惊奇值，而非抽象单元的惊奇值。为此本文以重要性抽样对多实现求平均，用语音合成模型生成同一文本的多种实现，再按目标与提议概率之比加权，以逼近对实现求和后的抽象词概率。无条件估计具有无偏性，条件估计为前后缀概率之比，随样本量增大趋于真值。

分工上 4 种语音模型担任目标分布，覆盖不同码型与参数规模；会话语音合成模型担任提议分布，因其按文本生成语音更易命中目标词。对每句刺激以 1.0 的温度抽取 500 个实现，再以强制对齐切分出各词的语音段。转写一致性由因果流式转写近似保证，避免全句条件改写前文，使前缀概率的估计可在词边界上逐段累积。

语音连续而模型按离散帧运作，惊奇值可在帧层直接计算，也可按音素与正字词边界累加。帧对应短时声学码，其中一类模型每帧对应 20 毫秒，另一类交错模型每帧对应 40 毫秒；音素对应发音类别，词对应词汇单元，三者刻画不同时间尺度的预测。哪一层更贴近听努力，需要在同一瞳孔数据上分别建模比较。本文同时保留词层的边缘化与非边缘化估计，以及音素与帧层的单实现估计，形成 4 个相互对照的惊奇值来源。

#### 受控语料与检验前提

检验场为听力研究中的瞳孔数据，刺激取自修订噪声中言语语料库 162 个句子，每句为完整句子且语义对末词的约束不同，从医生开药的高约束句到讨论泡沫的开放句均有覆盖。录音为单说话人朗读，语调平直，音变控制到最小。分析仅纳入 21 名听力正常参与者在非声码器条件下的试次，以减少听力与退化处理的混杂。建模时瞳孔滞后分别取 900 毫秒、1000 毫秒与 1300 毫秒，并同时纳入当前词与前一词的惊奇值，以刻画溢出效应。受控条件便于比较抽象词与具体实现的相对优劣，也为音素与帧层级的显著性设定了适用边界。

本文的方法贡献在于明确从语音模型得到抽象单元概率的事件定义，而非仅报告数值高低。实证上边缘化词惊奇值比单实现词惊奇值更贴近瞳孔扩张，音素与帧惊奇值亦具预测力，但惊奇值整体对瞳孔变化的解释仍然微弱。提议样本的说话人嵌入距离更接近多人之间差异而非单人内部差异，支撑多实现覆盖的合理性。即使如此，加入试次内时间趋势后惊奇值的额外增益不再显著。结合单说话人朗读与英语语料的局限，结论不宜推广到听损人群、自发对话或重口音情形，后续需在更多样语音条件下检验实现与抽象的相对作用。

### 从波形到词概率的完整链路与四种惊奇值

输入波形先经特征提取与量化得到离散语音编码串，语音模型在其上做自回归分解。与文本基线相比，实质增量是把字母表从正字词换成 200 个编码单元等语音单元，并引入从编码到正字词的解码映射。为了从编码概率得到词概率，需要对全部以目标词为前缀的编码串求和，再取条件比值，这一求和无法枚举，因而需要采样近似，目标是实现无文本的抽象词惊奇值估计。

下图用同一例句展示四层信号的形态差异，有助于建立从瞳孔到惊奇值的对应直觉。横轴为刺激开始后的时间，单位为 ms，纵轴自上而下分别为瞳孔直径、词惊奇值、音素惊奇值与帧惊奇值，灰色竖线为词边界，橙色实线与虚线区分特定实现与边缘化估计，阅读时先看纵轴方向与线型含义。

[![原论文 Figure 1：Pupil size trajectory and GSLM unit surprisals for participant NH–24 while listening to stimulus…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-1.png)

*论文图 1：单句多层惊奇值示例，瞳孔曲线与词音素帧三层概率并置，实虚线区分特定与边缘化（原论文 Figure 1）。*

顶行蓝色瞳孔曲线从 0.00 附近缓慢下降，在 1,000 ms 附近触及约负 0.038 的谷底后回升至 0.02 附近。第二行橙色词阶梯中，长词处实线高达约 38 而虚线约 27，短功能词处实线约 1.5 而虚线约 11，说明同一词的不同实现概率差距显著。第三行紫色音素段在 0 至 14 之间起伏，第四行绿色帧散点在 0 至 6 之间密集分布，灰色边界对齐了词切分位置。

基于该链路定义 4 种惊奇值，边缘化词惊奇值是对同一词多个合成实现的加权平均再取负对数，非边缘化词、音素与帧惊奇值直接对原始刺激音频的对应片段取负对数条件概率。帧对应 GSLM 的 20 ms 与 SpiRit-LM 的 40 ms，音素与词边界由蒙特利尔强制对齐给出，所有惊奇值经标准化后进入广义加性混合模型，词层级还比较边缘化与非边缘化的相对优劣。

### 重要性采样如何把编码概率折算为抽象词概率

估计目标是抽象词的条件前缀概率，目标分布为冻结的语音模型，提议分布为文本转语音模型。映射函数要求前缀单调，增加语音编码只能保持或增长转写，不能改写历史，前覆盖集收集转写以目标词为前缀的全部编码串。单样本权重为目标与提议在最短前缀上的概率比，无条件估计无偏，条件估计为前后缀估计之比，具有一致性，相对偏差随样本量增大以平方根速率缩小。

提议分布若只产生单一音色，边缘化就会退化，下图检验了合成样本的声音多样性。横轴为说话人嵌入余弦距离，纵轴为密度，3 条曲线分别为 TIMIT 同一说话人内部、TIMIT 不同说话人之间与本研究合成样本，虚线为各自均值，观察时先比较左侧单峰与右侧重叠峰的位置与高度。

[![原论文 Figure 2：Distributions of cosine distances between speaker embeddings for the within-speaker TIMIT samples,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-2.png)

*论文图 2：合成样本与 TIMIT 参照的说话人嵌入距离分布，验证提议覆盖多说话人多样性（原论文 Figure 2）。*

左侧蓝色分布峰值约在 0.25 附近，均值约 0.30，范围集中在 0.15 至 0.52 之间。右侧橙色与绿色分布几乎重叠，峰值约在 0.92 附近，均值分别约 0.88 与 0.90，范围在 0.60 至 1.05 之间。合成样本的分布明显贴近不同说话人之间，而非同一说话人内部，说明以多说话人会话模型为提议能够覆盖多样的嗓音与韵律，为边缘化提供了声学基础。

实现上对每句刺激文本用 Sesame 会话模型以温度 1.0 生成 500 个实现，经强制对齐切分到词，再用流式 Whisper Tiny 近似因果转写以判断前覆盖归属。目标模型包括 GSLM、SpiRit-LM 与 Llama-Mimi 1.3B 和 8B，均冻结使用。自助重采样显示子样本量从 100 增至 500 时方差单调下降，但转写剔除与极端估计仍造成部分词缺失，需做离群剔除与同折比较以保证公平。

### 边缘化词惊奇值在词层级持续优于特定实现

#### 评测协议与公平性

瞳孔直径建模采用广义加性混合模型，基线含听者与条目的随机平滑，主效应加入当前与前一单元的惊奇值平滑，滞后取 1,000 ms 为主并检验 900 ms 与 1,300 ms。惊奇值先标准化，10 折按条目交叉验证报告相对基线的留出对数似然增量，不确定性用自助法量化，显著性用 5,000 次单侧配对置换检验并经 Holm–Bonferroni 校正。同模型内边缘化与非边缘化同折可比，跨模型与跨粒度因样本数不同不可直接比较数值。

下图展示 1,000 ms 滞后下 4 种模型在 4 个粒度上的增量分布，每个点代表自助分布的 1%，黑点与横条为均值与 95% 区间，红色虚线为零，右侧星号表示校正后显著性。阅读时先看横轴零点位置，再比较词边缘化列与词非边缘化列的均值偏移，以及音素与帧列是否整体右偏。

[![原论文 Figure 3：Held-out delta log-likelihood relative to baseline model of pupil size (offset: ω = 1000 ms).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-3.png)

*论文图 3：1,000 ms 滞后下四模型四粒度的留出增量分布，星号表示相对基线的显著性（原论文 Figure 3）。*

词非边缘化列多数分布跨零，仅 Llama-Mimi 8B 略为正并达到显著，词边缘化列 4 组均值全部为正且显著，音素列 4 组全部显著为正，帧列除 GSLM 跨零不显著外其余显著为正。下表给出词层级三档滞后的均值、区间与显著性，行按模型与边缘化状态展开，列为三档滞后，可对照上图虚线与星号理解具体数值。

| Condition | 900 ms | 1000 ms | 1300 ms |
| --- | --- | --- | --- |
|  | 0.0035 | 0.0031 | 0.0019 |
| GPT-2 | [0.0020, 0.0049] | [0.0017, 0.0044] | [0.0007, 0.0030] |
|  | ∗∗∗ | ∗∗∗ | \*\* |
|  | 0.0045 | 0.0041 | 0.0021 |
| GSLM Marg. | [0.0031, 0.0060] | [0.0028, 0.0054] | [0.0011, 0.0030] |
|  | \*\* | \*\* | \*\* |
|  | −0.0005 | −0.0004 | −0.0003 |
| GSLM Unmarg. | [−0.0016, 0.0006] | [−0.0014, 0.0006] | [−0.0010, 0.0004] |
|  | n.s. | n.s. | n.s. |
|  | 0.0024 | 0.0018 | 0.0015 |
| SpiRit Marg. | [0.0009, 0.0038] | [0.0006, 0.0030] | [0.0005, 0.0025] |
|  | \*\* | \* | \*\* |
|  | −0.0034 | −0.0031 | −0.0029 |
| SpiRit Unmarg. | [−0.0050, −0.0019] | [−0.0044, −0.0018] | [−0.0040, −0.0018] |
|  | n.s. | n.s. | n.s. |
|  | 0.0021 | 0.0018 | 0.0014 |
| Llama-Mimi Marg. | [0.0007, 0.0035] | [0.0004, 0.0031] | [0.0003, 0.0025] |
|  | \*\* | \* | \* |
|  | 0.0006 | 0.0006 | 0.0001 |
| Llama-Mimi Unmarg. | [−0.0001, 0.0013] | [−0.0001, 0.0012] | [−0.0004, 0.0005] |
|  | n.s. | n.s. | n.s. |
|  | 0.0032 | 0.0029 | 0.0024 |
| Llama-Mimi-8B Marg. | [0.0019, 0.0045] | [0.0016, 0.0041] | [0.0014, 0.0035] |
|  | \*\* | \*\* | \*\* |
|  | 0.0010 | 0.0009 | 0.0006 |
| Llama-Mimi-8B Unmarg. | [0.0003, 0.0017] | [0.0003, 0.0016] | [0.0001, 0.0010] |
|  | \* | \* | \* |

从三档滞后看，边缘化词惊奇值在 4 个语音模型中均为正向增益且显著，而非边缘化仅 Llama-Mimi 8B 保持微弱显著，其余 3 组在零附近徘徊或为负且不显著。增益幅度随滞后增大而收窄，1,300 ms 普遍低于 900 ms，说明瞳孔滞后选择影响绝对数值。转写文本模型同样显著但输入不同，原文已说明不宜与语音模型直接比较数值大小。

#### 词层级的主效应与配对增益

表中 GSLM 边缘化在 1,000 ms 达 0.0041，区间为 0.0028 至 0.0054，非边缘化为负 0.0004 且不显著。作为参照，GPT-2 基于转写在三档滞后下增量为 0.0035、0.0031 与 0.0019 且显著，但其输入与听者声学信号不同，原文明确指出跨模态数值比较不恰当。Llama-Mimi 8B 非边缘化虽显著但仅 0.0009，远小于其边缘化 0.0029，下表进一步量化同模型内配对差值。

| Contrast | 900 ms | 1000 ms | 1300 ms |
| --- | --- | --- | --- |
|  | 0.0050 | 0.0045 | 0.0024 |
| GSLM | [0.0032, 0.0068] | [0.0029, 0.0061] | [0.0011, 0.0036] |
|  | p < 0.001 | p < 0.001 | p < 0.001 |
|  | 0.0015 | 0.0012 | 0.0014 |
| Llama-Mimi | [0.0001, 0.0030] | [−0.0002, 0.0026] | [0.0003, 0.0025] |
|  | p = 0.019 | p = 0.044 | p = 0.007 |
|  | 0.0022 | 0.0019 | 0.0019 |
| Llama-Mimi-8B | [0.0008, 0.0035] | [0.0006, 0.0032] | [0.0008, 0.0029] |
|  | p = 0.001 | p = 0.002 | p < 0.001 |
|  | 0.0058 | 0.0049 | 0.0044 |
| SpiRit | [0.0038, 0.0078] | [0.0032, 0.0066] | [0.0031, 0.0058] |
|  | p < 0.001 | p < 0.001 | p < 0.001 |

4 个模型在 1,000 ms 的边缘化减非边缘化差值均为正，GSLM 差值约 0.0045，SpiRit-LM 约 0.0049，Llama-Mimi 1.3B 约 0.0012，Llama-Mimi 8B 约 0.0019，区间多不含零，原文单侧配对自助检验多达到显著。这说明在词层级对实现求平均更贴近听努力，但增量绝对值仅在千分之几量级，效应本身微弱。

### 偏移子词粒度与时间基线的稳健性检验

#### 不同滞后与子词粒度

偏移检验显示词边缘化增益在 900 ms、1,000 ms 与 1,300 ms 下方向一致，GSLM 从 0.0045 降至 0.0021，SpiRit-LM 与 Llama-Mimi 系列同样保持正向，音素与帧增益在 900 ms 最高并随滞后增大略降，但显著性基本保持。这说明瞳孔滞后选择不改变边缘化优于非边缘化的结论，但不同粒度回归基于不同瞳孔样本数，跨粒度数值不可比，滞后越长 GPT-2 参照增益越低。

下表列出 4 种模型在三档滞后下的音素层级增量，行按模型展开，列为三档滞后，单元格含均值、95% 区间与星号。该表与词表结构一致，但样本数为音素窗口数，公平性前提是同模型同折比较，阅读时先对照零线方向，再比较四行之间的量级差异与显著星号。

| Condition | 900 ms | 1000 ms | 1300 ms |
| --- | --- | --- | --- |
|  | 0.0018 | 0.0016 | 0.0011 |
| GSLM Unmarg. | [0.0011, 0.0025] | [0.0010, 0.0023] | [0.0007, 0.0016] |
|  | \*\* | \*\* | \*\* |
|  | 0.0025 | 0.0024 | 0.0017 |
| SpiRit Unmarg. | [0.0017, 0.0033] | [0.0016, 0.0031] | [0.0010, 0.0023] |
|  | \*\* | \*\* | \*\* |
|  | 0.0021 | 0.0018 | 0.0012 |
| Llama-Mimi Unmarg. | [0.0013, 0.0030] | [0.0011, 0.0026] | [0.0006, 0.0018] |
|  | \*\* | \*\* | \*\* |
|  | 0.0023 | 0.0020 | 0.0012 |
| Llama-Mimi-8B Unmarg. | [0.0014, 0.0032] | [0.0012, 0.0028] | [0.0006, 0.0018] |
|  | \*\* | \*\* | \*\* |

音素增量在 1,000 ms 约为 0.0016 至 0.0024，区间全部位于零右侧且标记为高度显著，其中 SpiRit-LM 达 0.0024，GSLM 为 0.0016。帧层级下表同样给出三档滞后结果，可对比 GSLM 与其他模型的差异，特别注意 GSLM 在部分滞后下是否跨零而不显著。

| Condition | 900 ms | 1000 ms | 1300 ms |
| --- | --- | --- | --- |
|  | 0.0019 | 0.0009 | 0.0010 |
| GSLM Unmarg. | [0.0007, 0.0031] | [0.0001, 0.0017] | [0.0001, 0.0018] |
|  | \*\* | n.s. | n.s. |
|  | 0.0027 | 0.0027 | 0.0014 |
| SpiRit Unmarg. | [0.0018, 0.0037] | [0.0017, 0.0036] | [0.0007, 0.0021] |
|  | \*\* | \*\* | \*\* |
|  | 0.0035 | 0.0030 | 0.0018 |
| Llama-Mimi Unmarg. | [0.0025, 0.0044] | [0.0021, 0.0039] | [0.0010, 0.0025] |
|  | \*\* | \*\* | \*\* |
|  | 0.0023 | 0.0020 | 0.0011 |
| Llama-Mimi-8B Unmarg. | [0.0015, 0.0032] | [0.0011, 0.0028] | [0.0004, 0.0018] |
|  | \*\* | \*\* | \* |

帧层增量整体为正但量级小于词层，Llama-Mimi 1.3B 在 900 ms 附近数值相对较大，SpiRit-LM 与 Llama-Mimi 8B 次之且三档滞后均显著，唯 GSLM 在 1,000 ms 与 1,300 ms 区间跨零而不显著。这表明细粒度预测在短滞后更稳定，而模型特性影响帧层可预测性，阅读时应先看区间是否位于零右侧，再比较四行量级与星号差异。

#### 时间基线消除效应

帧增量中 Llama-Mimi 1.3B 在 900 ms 达 0.0035，SpiRit-LM 与 Llama-Mimi 8B 在 0.0023 至 0.0027 之间且显著，唯 GSLM 在 1,000 ms 为 0.0009 且不显著，在 1,300 ms 为 0.0010 且不显著。下图在基线中加入试次内时间平滑后重新评估增量，横轴收窄至负千分之一附近，需要关注分布是否跨零与星号是否全部消失。

[![原论文 Figure 7：Held-out delta log-likelihood relative to baseline model of pupil size, augmented with a smooth…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93f33f2974e/figure-7.png)

*论文图 7：加入试次时间平滑后所有惊奇值增益消失，分布贴零且均不显著的对照结果（原论文 Figure 7）。*

加入时间平滑后所有词、音素、帧与 GPT-2 模型的增量均贴近零或为负，分布跨零且全部标记为不显著，黑点多位于负 0.0005 至 0 之间。这说明瞳孔随时间漂移本身解释了大部分方差，惊奇值在控制时间后不再提供额外预测力，与阅读时间研究中词频与词长主导的发现一致，也限定了阳性结论的适用边界。

### 边界复现要点与选型建议

#### 刺激与人群的适用边界

刺激与人群边界清晰，仅覆盖 162 句朗读英语，每句对应完整句子且语义对末词的约束程度不同，从高度受限到较为开放均有分布。录音为单说话人平直语调，音变控制到最小，分析仅纳入 21 名听力正常参与者的非声码器试次。这种控制便于比较抽象词与具体实现的相对优劣，但尚不能推广到听力损失人群、口音重音、自发对话或混响条件。研究仅使用英语朗读语音，韵律与说话人特征的影响尚未分离，子词层级的预测作用可能被低估，音素边缘化也未在音位层面展开。

刺激内容取自修订噪声中言语语料库，参与者边听边复述，瞳孔直径的比例变化作为听努力的生理信号。单说话人与朗读体式减少了声学变异，使词层比较更纯净，却也限制了对韵律与索引信息的检验。若换成重音模式陌生或语义异常的句子，边缘化与非边缘化的相对优势可能变化。工具箱一例说明了预期，火腿肠出现在工具箱语境中在词层意外，而起始音节在音素层或可预期，此类子词效应需要专门设计的刺激才能充分刻画。

#### 从语音到抽象词的估计分工

目标分布为 4 个语音模型在语音码序列上的分布，提议分布为多说话人会话语音合成模型。生成式语音模型以 200 个码本经聚类得到语音码，每码对应约 20 ms 音频，上下文可达 3,072 个码。持续预训练的多模态模型可交错处理文本与语音码，每码对应约 40 ms 音频。另有两个基于同一神经编码器的模型，规模分别为 1,300,000,000 与 8,000,000,000 参数，均在 240,000 小时英语语音上训练。提议模型在 1,000,000,000 参数文本模型上训练，音频码取自同一编码器首码本，因而覆盖较广的音色与韵律变化。

对刺激文本中每个正字法词抽取 500 个合成实现，合成温度为 1.0，再经蒙特利尔强制对齐切分为各词的语音段。转写映射需满足前缀单调，即新增语音只能保持或增长已有转写，实际以流式 Whisper 微型模型近似，并对全部样本重复估计。重要性权重为目标概率与提议概率之比，前后缀前缀概率之比即为抽象词的条件概率，取负对数即得边缘化惊奇值。直接以语音模型对原录音打分，则得到词、音素与帧 3 个粒度的非边缘化惊奇值。

无条件估计具有无偏性，条件估计为两个前缀概率估计之比，随样本量增大趋于真值。稳定性诊断采用自助重采样，在 100、200、300、400、500 个子样本量下各重复 1000 次，样本量增大时同一词的估计方差总体下降，说明结论对具体抽样不敏感。不同模型可估计词例比例不同，最大边缘化估计需作离群剔除，例如 Llama-Mimi 最大 484 nats 远高于次大 266 nats，缺失估计导致不同模型之间不可比。

说话人多样性验证使用 SpeechBrain 工具包中用于说话人确认的残差网络提取说话人嵌入，比较合成样本集内余弦距离与 TIMIT 语料库内同一说话人与不同说话人之间的距离分布。同一说话人内部距离平均更小，不同说话人之间距离更大，合成样本的距离分布更接近不同说话人分布，说明提议分布覆盖了较广的音色与韵律变化，为对多实现求平均提供了前提。误转可能偏向剔除韵律特殊样本，更大模型与更大样本量有望提升覆盖。

#### 建模执行与结果含义

瞳孔建模以时刻瞳孔直径为因变量，假设瞳孔滞后 \(\omega\) 取 900 ms、1000 ms、1300 ms，记录时刻减去滞后即对应语言单元的活动时刻，并定义相对该单元起始的时间。基线模型仅含听者与条目的随机平滑，主效应模型再加入当前与前 1 个单元惊奇值的平滑项，惊奇值先标准化到同一尺度。模型以广义加性混合模型函数拟合，限制极大似然估计平滑项，按条目 10 折交叉验证，以留出对数似然相对基线的增量比较，不确定性经自助法量化，单侧配对置换经 5000 次符号翻转并经霍姆邦费罗尼校正。

比较条件须严格对齐，同一模型内边缘化与非边缘化在相同折上可比，不同模型因可用瞳孔观测数与可估计词例不同不可比，词、音素、帧各自对应不同的回归问题。词层级边缘化增量高于同模型单一样本实现，音素与帧层级亦能改善瞳孔预测，其中帧对应生成式模型约 20 ms、多模态模型约 40 ms 的语音码。加入试次内归一化时间平滑后，惊奇值不再带来显著增量，说明时间漂移解释了大部分方差，文本模型参照也不宜直接比较。

选型上若目标是预测词层级听努力，应优先采用对多实现求平均的抽象词概率而非单一样本实现概率，同时保留音素与帧概率以捕捉子词预测。复现需核对三件事，数据为 162 句与 21 名听者的瞳孔记录及 TIMIT 参照，方法为每词 500 个合成、温度 1.0、三档滞后与按条目划分，工具为强制对齐与广义加性混合模型。基准测试如 sBLIMP 与 sWUGGY 仅基于单实现的打分可能混淆声学偶然性，未来应发展考虑多实现的语音建模评估。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 采样语音，GSLM 每编码对应 20 ms，上文 3,072 个编码对应 61.44 s，SpiRit-LM 每编码对应 40 ms，瞳孔滞后取 900 ms、1,000 ms 与 1,300 ms
- **训练与评测数据**：无新语音模型训练阶段，全部目标与提议模型冻结使用，评测用 Winn 听力研究的 162 句修订噪声中言语语料库与 21 名正常听力听者瞳孔数据，另用 TIMIT 语料 462 名说话人语句做多样性参照
- **算力与训练耗时**：原文未披露训练与推理所用硬件型号数量与耗时
- **核心超参数与配置**：每词 500 个重要性采样，合成温度 1.0，蒙特利尔强制对齐切分，因果近似用 Whisper Tiny，广义加性混合模型取当前加前一单元，十折按条目验证，自助 1,000 次与 5,000 次置换检验
- **推理速度与部署开销**：原文未披露延迟吞吐与显存，每词 500 个实现加转写与打分开销较大，轻量转写为速度与精度的权衡
- **开源产物与协议状态**：原文未披露代码与权重公开链接，评测依赖已发布模型与公开工具，听力数据经作者许可使用
- **附录与补充材料要点**：附录给出重要性采样估计量的推导与方差诊断，语音模型细节，数据划分与补充结果，含 GPT-2 参照，配对差值与加入时间平滑后效应消失的对照

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2397`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2397/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2397.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2397`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以多说话人TTS为提议分布的重要性采样估计器配前缀基与投影，给出无偏性、一致性与相对偏倚界完整证明。

- 核心优势：四种语音语言模型在三个瞳孔延迟下边缘化词惊奇度一致显著优于同模型非边缘化并经配对自助与置换校正。

- 主要短板：边缘化覆盖率仅65.8%到82.2%且每模型剔除一个极值，加入试次内时间平滑后所有粒度增量均不再显著。

- 主要短板：仅162个英语单说话人平淡朗读句与21名正常听力数据，未验证自发语音口音噪声混响与听损人群泛化。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
