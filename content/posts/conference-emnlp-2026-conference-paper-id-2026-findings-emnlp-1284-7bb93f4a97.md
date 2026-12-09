---
title: "ParaCalib: Semantically Calibrated Paralinguistic Modeling for Depression Detection"
date: 2026-11-30
draft: false
description: "针对同一声音形式在不同语义情境下可对应不同交际功能而传统方法直接映射声学形式的问题，ParaCalib 用冻结音频语言模型生成情境化描述并经冻结大语言模型映射为七维可比状态再做注意力聚合，在 DAIC-WOZ 上达到 71.9% 与在 MODMA 上达到 90.5% 的平均 Macro-F1，但每条话语需 3.0 秒与 87.5 GiB 峰值显存且在加噪下明显下降。"
tags: ["多模态学习", "音频大模型", "语音", "会话抑郁风险筛查"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语义情境如何改变抑郁语音的解释"
paper_digest_original_title: "ParaCalib: Semantically Calibrated Paralinguistic Modeling for Depression Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1284"
paper_digest_workbench_source_sha256: "17e0713e2a0e0e08f68d094da79ec163e063b78b99af31a39c036ba1c6e886f6"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1284/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1284.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对同一声音形式在不同语义情境下可对应不同交际功能而传统方法直接映射声学形式的问题，ParaCalib 用冻结音频语言模型生成情境化描述并经冻结大语言模型映射为七维可比状态再做注意力聚合，在 DAIC-WOZ 上达到 71.9% 与在 MODMA 上达到 90.5% 的平均 Macro-F1，但每条话语需 3.0 秒与 87.5 GiB 峰值显存且在加噪下明显下降。"
paper_digest_reader_sections: [{"heading":"脱离话语内容时停顿放缓为何不能直接等同抑郁","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结描述生成与结构化映射组成的三阶段预测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"七维状态定义与注意力加权如何在原始空间聚合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两套语料上平均 Macro-F1 领先成立的统计口径与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"逐维移除与提取稳定性揭示的互补信息与脆弱性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"标签口径与部署条件限制下的复现核对与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yuxin Li"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yifei Li"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yi-Wen Chao"},{"affiliations":["University of New South Wales, Sydney, Australia"],"name":"Xiangyu Zhang"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Eng Siong Chng"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Cuntai Guan"}]
paper_digest_abstract_sha256: "ea431bd6225d954471d8b79e8057acec68ee5177b80f104aa265a2287edb0485"
paper_digest_sidecars: {"citation.bib":{"sha256":"af231ec951431887a34a8f635191208cf3ca26927e100f2fdb89a78d8f7c8282","url":"/audio-research-portal/client/papers/2026-11-30/conference-7bb93f4a97cfe1a912fb9376/citation.bib"},"citation.json":{"sha256":"22c7c46628a0ffb6b5bd788314a11e25b6f0de23a88d78a46fce057da7899862","url":"/audio-research-portal/client/papers/2026-11-30/conference-7bb93f4a97cfe1a912fb9376/citation.json"},"citation.ris":{"sha256":"828b6df5ec9e3c6c32f1ead2466c23dc0dfc194f597ac63d6cb0c5ebac5b4441","url":"/audio-research-portal/client/papers/2026-11-30/conference-7bb93f4a97cfe1a912fb9376/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8f1efac965a95ac3aff6e13bce37e26f1e7bdd5631e8d715ea1f360e288c7fa2","url":"/audio-research-portal/client/papers/2026-11-30/conference-7bb93f4a97cfe1a912fb9376/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1284"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1284"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1284"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1284/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1284.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d8ef14a89f071b86ace1af18bdfbba647f667d29611eeb7fc69dda9d9ec1fe0e"
paper_digest_api_reader_plan_sha256: "0576d58f633defdaca5b500ebd611bbd795a662b26a523907e110907264b1a0a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "81f9513785142b37a143c322a94941360dedd71c0d692a187c4e5fa5c831dde2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "61ec87846bfe079940157565bad280206d365e15e492b3ee6a5b6d600d98a066"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7147bf79edb7320ace71aaa5a5dfb4f5c5951519d647447150925abb2c1480ba"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e750bf55a34afeea9854892d7f74278265308e8d92b45689d023769be339ff18"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语义情境如何改变抑郁语音的解释

> 英文题目：*ParaCalib: Semantically Calibrated Paralinguistic Modeling for Depression Detection*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1284`
> DOI：`10.18653/v1/2026.findings-emnlp.1284`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1284/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1284.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yuxin Li：Nanyang Technological University, Singapore
- Yifei Li：Nanyang Technological University, Singapore
- Yi-Wen Chao：Nanyang Technological University, Singapore
- Xiangyu Zhang：University of New South Wales, Sydney, Australia
- Eng Siong Chng：Nanyang Technological University, Singapore
- Cuntai Guan：Nanyang Technological University, Singapore

## 📌 核心摘要

**问题与瓶颈：** 本文研究基于语音的抑郁标签预测，输入为按话语切分的 utterance 级音频，输出为参与者级二分类抑郁标签。现有主流路线将韵律、频谱与时序等低层描述子或自监督表示直接映射为抑郁证据，不建模话语级语义内容与交际功能对发声解释的影响。这种上下文无关建模难以区分形式与功能，同一长停顿、平坦基频、低能量或慢语速既可源于抑郁性精神运动变化，也可源于犹豫、强调、句法规划或话轮转换，而抑郁本身又可表现为迟滞或激越等相反发声模式。

**核心思路与方法架构：** 与直接以声学形式预测标签不同，ParaCalib 以冻结音频语言模型生成的上下文相关发声描述为中介，再经冻结大语言模型映射为固定 7 维可比状态后做参与者级聚合。沿单条话语音频追踪，冻结的 Qwen3-Omni-30B-A3B 描述器仅以音频为输入生成自然语言描述，兼顾说什么与如何说并覆盖基频变化、语速、节律、停顿、能量与音质，解码温度为 0，冻结的 DeepSeek-R1-Distill-Qwen-32B 作为副语言状态提取器将其映射为 7 维向量，其中 5 个类别维为基频变化、语速、节律规整度、停顿模式与发声能量各取 0、1 或 2 三态，另 2 个整体维为 0 到 100 分归一化的抑郁相关证据分与置信度，若任一类别维为 unknown 则该话语在聚合前剔除。参与者有效向量集合经注意力多示例学习加权求和为仍保持 7 维的表示，再送入双隐层多层感知机输出标量对数几率并经 Sigmoid 得到预测，全程描述器与提取器冻结，仅注意力与多层感知机可训练，属于离线聚合而非流式因果推理。

**关键实验与核心代价：** 在 DAIC-WOZ 官方划分上，ParaCalib 的参与者级宏平均 F1 值 (Macro-F1) 均值为 71.9% (4.9%)，高于复现最强基线 HAREN-CTC 的 57.9% (2.1%)，敏感度为 77.1% (15.5%) 高于 41.4% (12.0%)，受试者工作特征曲线下面积 (AUC) 为 83.3% (2.6%) 高于 55.6% (1.0%)。在 MODMA 五折交叉验证中，ParaCalib 的 Macro-F1 均值为 90.5% (11.2%)，高于 HAREN-CTC 的 73.1% (5.9%)，敏感度 91.0% (12.5%) 高于 61.4% (8.3%)，AUC 96.4% (6.9%) 高于 76.4% (7.6%)。关键消融显示完整 7 维表示 Macro-F1 为 71.9%，而仅五类状态为 64.0%，仅双整体分为 64.7%，去除证据分、语速与能量分别下降 5.0、4.7 与 4.5 个百分点。主要代价是表征抽取成本，DAIC-WOZ 上每话语约 3.0 s，峰值显存 87.5 GiB，合计约 19.3 GPU 小时，远高于自监督基线的 0.019 到 0.027 s 与 1.4 到 1.5 GiB，且 5 dB 加性噪声下 Macro-F1 从 71.9% 降至 62.6%。

**适用边界与深读导览：** 上述结论成立前提是充足录音与有效话语数、PHQ-8 与 PHQ-9 阈值 10 定义的问卷标签而非独立临床诊断，以及 DAIC-WOZ 与 MODMA 独立评估而非跨数据集迁移，未覆盖强噪声、极少话语与人口学多样性场景。深究注意力聚合与对数几率输出、语义上下文控制与状态关联筛选可查阅下文方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/yifeili-13/ParaCalib> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 脱离话语内容时停顿放缓为何不能直接等同抑郁

抑郁的语音表现并非单一方向，既可伴随精神运动迟滞而出现语速放缓、停顿延长、能量下降与音调平坦，也可在激越状态下呈现紧张或加速等相反形态。同一声学形态还可能服务于不同交际功能，较长停顿可能反映迟滞，也可能只是犹豫、强调、句法规划、话轮转换或话题切换的需要。若不考虑说了什么以及在何种语义情境下说，很难把声音形式与其交际功能区分开来，临床观察通常结合话语内容解释声音，而既有建模往往忽略这一层，这种异质性意味着单一单调画像难以覆盖全部情况。

既有语音抑郁检测多沿用声学标记思路，从低层描述子出发寻找与抑郁统计相关的模式，再将其作为参与者级指标。早期工作依赖韵律、频谱、嗓音质量与时域特征，近年则用卷积循环与 Transformer 直接从波形或时频输入学习，或借助 wav2vec 2.0 与 HuBERT 等自监督表征迁移。这些路线虽结构不同，但多把声学形式直接映射为抑郁证据，较少显式建模话语级语义情境与推断出的交际功能如何改变解释，容易受情感词面等虚假关联影响，部分引入语言信息的工作也多停留在拼接与增强层面。

为直观呈现上述错位，示意图用同一段波形对比 3 种解释路径。最上方仅用声学输入推导暂停与抑郁关联，中间引入转录文本与临床观察，底部对应本文提出的校准器。阅读时可先看左侧波形与文本框，再看中间图标与右侧结论框，注意红色与绿色箭头所标示的错位与对齐关系，理解同一形态为何得到不同结论，把握后文强调校准的动机。

[![原论文 Figure 1：Illustration of the mismatch between contextindependent acoustic-marker modeling and semantic…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-1.png)

*论文图 1：传统声学标记与语义校准对同一停顿的不同解释对比（原论文 Figure 1）。*

像素显示顶部传统路径把波形拆为波形曲线、频谱图与特征网格，直接给出暂停程度高与抑郁关联高的判断。中间临床路径在相同波形下增加文本 Let me think... it was probably last summer，经由观察者图标得出暂停反映回忆而非强烈抑郁线索的结论。底部校准器同样结合波形与文本，给出暂停中度与抑郁关联低的判断，绿色双向箭头标示与临床判断对齐，而顶部与中间之间的红色双向箭头标示错位，同一停顿因此得到不同解读，这正是语义校准要解决的核心矛盾。

### 冻结描述生成与结构化映射组成的三阶段预测流程

ParaCalib 把参与者级预测拆为 3 个阶段。第一步把每条话语级音频送入冻结的音频语言模型，生成兼顾说了什么与如何说的自然语言描述。第二步把该描述送入冻结的副语言状态提取器，映射为固定 7 维语义校准副语言向量。第三步把同一参与者的全部有效向量视为样本包，用注意力多样本学习分类器加权聚合后经多层感知机输出抑郁标签概率，训练时仅优化聚合与分类部分，描述与提取阶段不更新参数，从而保留预训练中的语言与听觉知识。

总览图分左右两栏展示上述流程，左侧为话语级提取，右侧为参与者级聚合，底部附一条 7 秒录音实例。阅读时可沿箭头从左侧切分语音经描述文本到向量，再看右侧包构建与注意力加权汇合到分类输出，同时对照底部实例中蓝色语义情境与橙色声音描述的区分，把握信息如何从自由文本逐步压缩为固定维度，为理解可比性打下基础。

[![原论文 Figure 2：Overview of ParaCalib. A frozen ALM captioner converts utterance-level speech into contextualized…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-2.png)

*论文图 2：三阶段流程从切分语音经描述与向量到注意力聚合预测（原论文 Figure 2）。*

像素显示左侧 \(u_{1}\) 至 \(u_{n}\) 的切分语音各自经过基于音频语言模型的描述器得到 \(d_{1}\) 至 \(d_{n}\)，再经韵律状态提取得到 \(x_{1}\) 至 \(x_{n}\)，每个向量标注为 1 行 K 列，K 为 7。右侧把 n 行 K 列的包同时送入注意力投影得到 \(a_{1}\) 至 \(a_{n}\)，经归一化后与原向量加权汇合为 \(z\)，再经多层感知机得到 \(y\)。底部实例记录一位成年女性以通用美式英语口音缓慢列举五项自我关怀活动，每项之间以停顿分隔，蓝色标出所说内容，橙色标出经语义校准的声音描述，体现内容与声音并存的描述风格。

与直接使用自监督表征或自由文本嵌入的对照思路相比，实质增量在于用冻结大模型先做语境化描述，再压缩为可比的低维状态。DAIC-WOZ 按转录时间戳切分话语，并对 318 号等 4 位参与者做 34.000 秒等偏移校正，MODMA 按句子切分，每人 18 条话语。采样率与帧步等信号规格原文未披露，方法未改动音频波形本身，而是改变解释方式，使后续聚合始终在原始 7 维空间内进行，权重估计与表征读出相互分离。

### 七维状态定义与注意力加权如何在原始空间聚合

该框架按 3 个阶段组织，依次完成情境化描述、结构化映射与参与者级聚合。描述器与提取器在训练全程保持冻结，仅注意力聚合与分类部分参与优化。这种分工使语义理解依赖预训练模型的语言与情感知识，而抑郁标签的判别只在低维结构化空间中学习，既保留语境敏感性，又便于在话语层面检查中间状态。DAIC-WOZ 按转录时间戳切分话语并对 4 名参与者做秒级偏移校正，MODMA 沿用自带句子级切分，保证话语包与原始录音对齐。所有对照分类器在相同优化、成批、设备与早停设置下训练，注意力聚合连同分类器整体仅约 3.3K 参数。

#### 话语描述与结构化提取

冻结的话语描述器负责把单条话语音频转写为兼顾内容与声音的自然语言说明。该模块采用 Qwen3-Omni-30B-A3B 描述专用检查点，在两套语料上均不微调，也不接触参与者级标签。输入仅为单条话语音频，不附加外部文本提示，描述指令已内置于专用检查点。输出覆盖音调变化、语速快慢、节律起伏、停顿分布、发声能量与嗓音质量等可观察属性，并结合所说内容解释声音表现，使后续映射能同时看到说了什么与如何说，避免把声学形态与其交际功能割裂。

状态提取器负责把自由文本说明转为可比的 7 维结构化向量。该模块采用 DeepSeek-R1-Distill-Qwen-32B 并保持冻结，输入仅为描述器生成的单条说明，不提供身份标识、量表分数与数据集标签。输出包含 5 个构成维度与两个整体维度，前者分别刻画音调变化、语速、节律规律性、停顿模式与发声能量，每维取 0 或 1 或 2 3 种离散状态，后者为抑郁相关副语言证据分数与置信度，前者原始区间为 0 到 100 并归一化到 0 到 1，后者直接处于 0 到 1 之间。若任一构成维度判为未知，则该话语在参与者聚合前剔除。两个整体分数为提取器生成的中间变量而非话语级金标准标签，其增益经成分消融与提示敏感性分析检验，替换为通用情感提示后性能回落，提示抑郁特异性表述具有额外价值。5 个构成维度间两两相关系数介于负 0.400 到 0.703 之间，提示维度相关而不冗余。

#### 注意力聚合与训练运行

对参与者 \(b\)，有效向量集合构成话语包，包大小 \(n_{b}\) 随参与者变化。注意力分支先将原 7 维向量经线性映射到 64 维并经双曲正切非线性，再与 64 维查询向量内积得到未归一化得分 \(e_{b,i}\)，经归一化得到权重。参与者表征为原 7 维向量的加权和 \(z_{b}\)，注意力投影仅估计权重而不改变读出空间。归一化使不同话语量的参与者仍可比，权重集中时趋近少数关键话语，分散时趋近平均水平。加权表征送入两个隐层的多层感知机得到单个对数几率，再经 S 形函数转为概率，训练采用加权二元交叉熵，正类权重为负样本数除以正样本数，负类权重为 1。

实现上沿用附录训练配置，仅更新注意力与分类参数。分类器为 64 与 32 维的两个隐层，首层后接批量归一化，激活采用线性整流函数并以 0.3 概率随机失活。优化器采用 AdamW 并配合平台期降学习率与早停，最大轮数为 50，批量为 4，耐心为 10 轮。生成采用温度 0 与 top-p 1.0，以 bfloat16 精度在本地兼容后端运行，原始音频不送往第三方托管服务。实测在 DAIC-WOZ 上描述与提取平均每条分别需 1.64 秒与 1.38 秒，合计 3.0 秒，总计约 19.3 GPU 小时，峰值显存 87.5 GiB，而自监督对照表征每条仅需 0.019 到 0.027 秒。参与者级决策阈值固定为 0.5，重复解码精确一致率为 94% 到 99%，改写提示相关性不低于 0.841。

### 两套语料上平均 Macro-F1 领先成立的统计口径与代价

评测在 DAIC-WOZ 官方划分与 MODMA 参与者不重叠五折交叉验证下进行，同一参与者的话语不跨划分泄漏。DAIC-WOZ 共 189 位参与者，其中 57 位为抑郁标签，MODMA 共 52 位参与者，其中 22 位为抑郁标签，均以 10 分为阈值划分。主要指标为参与者级 Macro-F1，同时报告灵敏度与特异度及曲线下面积，所有阈值预测固定为 0.5。所有对照表示均接入相同注意力聚合与训练流程，下表完整呈现不同表征策略在同一下游协议下的均值与标准差，可据此判断公平性前提是否成立。

| Dataset | Representation type Representation |  |  |  | Macro-F1 (↑) Sensitivity (↑) Specificity (↑) | AUC (↑) |
| --- | --- | --- | --- | --- | --- | --- |
|  |  | LLDs | 43.9 (6.4) | 35.7 (29.0) | 62.4 (34.9) | 48.1 (4.4) |
| LLD-based |  |  |  |  |  |  |
|  |  | Discretized LLDs | 49.0 (6.2) | 40.0 (21.2) | 61.2 (14.4) | 50.4 (6.9) |
|  |  | Wav2Vec 2.0 | 41.8 (10.5) | 40.0 (25.6) | 53.3 (33.2) | 42.3 (4.6) |
|  | SSL-based | HuBERT | 46.3 (5.9) | 37.1 (12.8) | 57.0 (6.6) | 40.1 (3.5) |
|  |  | WavLM | 41.1 (7.3) | 28.6 (34.6) | 66.7 (36.9) | 46.6 (5.7) |
| DAIC-WOZ |  |  |  |  |  |  |
|  |  | Transcript | 63.1 (13.3) | 52.9 (30.1) | 79.4 (12.6) | 73.5 (3.2) |
|  | Transcript-based | LLD-PSE w/ transcript | 54.5 (8.2) | 28.6 (18.9) | 84.2 (15.4) | 64.2 (6.6) |
|  |  | Transcript + WavLM | 46.1 (11.1) | 20.0 (22.2) | 81.2 (29.2) | 49.7 (12.4) |
|  |  | Transcript-masked Caption-PSE | 64.6 (3.8) | 51.4 (9.3) | 78.2 (7.8) | 77.9 (2.0) |
|  | Caption-based | Caption Embedding | 66.6 (14.2) | 68.6 (39.3) | 75.8 (14.1) | 77.1 (12.0) |
|  |  | SC-Para | 71.9 (4.9) | 77.1 (15.5) | 73.3 (6.6) | 83.3 (2.6) |
|  |  | LLDs | 53.4 (11.5) | 35.4 (14.1) | 79.1 (12.3) | 57.8 (13.4) |
| LLD-based |  |  |  |  |  |  |
|  |  | Discretized LLDs | 67.8 (19.1) | 56.4 (25.6) | 82.0 (11.9) | 78.7 (19.4) |
|  |  | Wav2Vec 2.0 | 55.6 (7.7) | 62.6 (24.0) | 59.2 (16.8) | 63.7 (7.4) |
| MODMA | SSL-based | HuBERT | 61.6 (24.7) | 62.8 (19.1) | 75.1 (18.3) | 71.8 (22.3) |
|  |  | WavLM | 68.8 (20.5) | 63.2 (25.8) | 79.1 (15.9) | 76.5 (19.6) |
|  |  | Transcript-masked Caption-PSE | 60.6 (19.8) | 58.2 (14.9) | 71.9 (17.0) | 69.2 (13.3) |
|  | Caption-based | Caption Embedding | 85.7 (10.0) | 86.4 (9.0) | 85.3 (11.0) | 94.3 (7.0) |
|  |  | SC-Para | 90.5 (11.2) | 91.0 (12.5) | 90.0 (14.9) | 96.4 (6.9) |

上表显示语义校准副语言向量在两套数据上均取得最高的平均 Macro-F1，在 DAIC-WOZ 上为 71.9% 而在 MODMA 上为 90.5%，同时在灵敏度与曲线下面积上领先。需要指出同一展示表中 DAIC-WOZ 特异度并非最高，完整向量为 73.3%，低于转录相关对照的 79.4% 到 84.2%。直接描述嵌入在两套数据上分别为 66.6% 与 85.7%，结构化后分别提升 5.3 与 4.8 个百分点。转录遮蔽后仍保留 64.6% 与 60.6%，说明声音传递信息在去除词面后依然有效。下表进一步给出配对差异的均值与区间及校正后显著性。

| Comparison | ∆Macro-F1 | 95% CI | padj |
| --- | --- | --- | --- |
| DAIC-WOZ | 14.03 | [6.76, 21.30] | .0232 |
| MODMA | 17.46 | [3.68, 31.24] | .0734 |
| DAIC-WOZ | 5.37 | [-9.18, 19.92] | .7269 |
| MODMA | 4.80 | [-15.23, 24.84] | .7269 |

配对结果显示相对 HAREN-CTC 的平均差异在 DAIC-WOZ 上为 14.03，95% 区间为 6.76 到 21.30，校正后 p 为 0.0232，在 MODMA 上为 17.46，区间为 3.68 到 31.24，校正后 p 为 0.0734。相对直接描述嵌入的差异为 5.37 与 4.80，区间跨过零且校正后 p 均为 0.7269，说明数值领先但在 5 个匹配单元下未达统计显著。为理解状态组合与标签的关联，关联图左侧展示边际对数比，右侧展示排序前十的组合，阅读时先看横轴方向与圆点大小，再看右侧柱长与样本量及 q 值，注意深浅颜色的区分。

[![原论文 Figure 4：Exploratory utterance-level associations between categorical SC-Para states and participant-level…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-4.png)

*论文图 4：话语级状态与抑郁标签的边际与组合关联仅七组满足筛选（原论文 Figure 4）。*

像素显示左侧低能量与平坦音调等偏向抑郁侧，中等能量与中等语速等偏向对照侧，其中低能量与中等能量以红色描边标示通过受试者级错误发现率筛选。右侧 10 个组合中仅 7 组满足样本量不小于 100 且 q 小于 0.05，其余 3 组以浅色仅作展示，包括样本量为 55 与 92 与 77 的组合。受试者内聚集未计入该 q 值，故仅作描述性筛选。受控分析在固定声学描述下切换语境，抑郁相关语境比非抑郁语境高 8.6 分，区间为 6.7 到 10.6，t 为 8.64，p 小于 0.001，而非抑郁语境与纯声学输入仅差 0.1 分，p 为 0.92，直接证明校准发生在状态提取阶段。

### 逐维移除与提取稳定性揭示的互补信息与脆弱性

为判断 7 个维度各自的贡献，逐次移除一维并重新训练注意力聚合器，热图报告完整模型均值减去消融模型均值的差值，正值表示移除后下降。阅读时先看行标签对应的被遮蔽属性，再看列标签对应的指标，颜色越偏红表示损失越大，右侧色条标示单位为百分点。声音能量与证据分数及语速的 Macro-F1 下降最大，分别为 4.5 与 5.0 与 4.7 个百分点，可先把握整体格局，再细看灵敏度与特异度的分化。

[![原论文 Figure 3：Metric-wise performance changes on DAICWOZ after removing one SC-Para dimension and retraining the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/aab542fd5142/figure-3.png)

*论文图 3：DAIC-WOZ 上逐维移除后的指标变化热图正值表示下降（原论文 Figure 3）。*

像素显示声音能量移除后灵敏度下降 15.7 个百分点，证据分数移除后灵敏度下降 17.1 个百分点，而语速移除后特异度下降 8.5 个百分点，说明能量与证据主要影响检出抑郁的能力，语速更多影响排除非抑郁的能力。音调变化的下降最小，Macro-F1 仅 1.3 个百分点。5 个类别维度合在一起为 64.0%，两个整体分数合在一起为 64.7%，证据单维为 63.2%，完整 7 维为 71.9%，替换为通用情感提示后降至 61.3%。下表报告重复解码下各维度的完全一致率，可据此判断提取是否稳定。

| SC-Para dimension | Exact agreement |
| --- | --- |
| Pitch variability | 99 / 100 (99%) |
| Speaking rate | 99 / 100 (99%) |
| Rhythm regularity | 99 / 100 (99%) |
| Pause pattern | 98 / 100 (98%) |
| Vocal energy | 98 / 100 (98%) |
| Depression evidence | 94 / 100 (94%) |
| Extraction confidence | 95 / 100 (95%) |

上表显示音调、语速与节律在 100 次重复中 99 次完全一致，停顿与能量为 98 次，证据与置信度为 94 次与 95 次。改写提示后证据分数平均差 2.30 分，相关系数不低于 0.841。把 32B 提取器换为 8B 后仍达 68.2%，高于部分语音对照。类别维度间 Spearman 相关在负 0.400 到 0.703 之间，说明相关但不冗余。下表对比表征提取的时间与显存开销，可据此评估部署代价，理解性能提升的实际成本。

| Stage | Time/utt (s) | Total GPU (h) | Peak Mem (GiB) |
| --- | --- | --- | --- |
| Captioner | 1.64 | 10.5 | 87.5 |
| PSE | 1.38 | 8.8 | 87.1 |
| ParaCalib (Total) | 3.0 | 19.3 | 87.5 |
| SSL baselines | 0.019–0.027 | 0.12–0.18 | 1.4–1.5 |

开销表显示描述器每条 1.64 秒共 10.5 GPU 小时，提取器每条 1.38 秒共 8.8 GPU 小时，合计 3.0 秒与 19.3 GPU 小时，峰值 87.5 GiB，而自监督对照仅需 0.019 到 0.027 秒与 1.4 到 1.5 GiB。说话人验证中完整向量曲线下面积为 52.9%，远低于 WavLM 的 78.7%，说明身份信息较少。在 5 dB 信噪比下 Macro-F1 从 71.9% 降至 62.6%。持续误报平均 PHQ-8 为 6.4，接近阈值，持续漏报平均有效话语为 66 条，少于可靠检出的 119 条，提示证据不足与边界样本是主要误差来源。

### 标签口径与部署条件限制下的复现核对与选型建议

#### 标签含义与证据局限

实验目标为以 10 分划分的 PHQ-8 与 PHQ-9 二分类标签，反映问卷定义的症状负担，不等同于临床确诊。DAIC-WOZ 经校正后包含 57 例抑郁标签与 132 例非抑郁标签参与者，共 189 名英语参与者，MODMA 经问卷分数重新划分后包含 22 例与 30 例，共 52 名汉语参与者且每人 18 条话语，其结果针对问卷标签而非原始诊断分组。两处校正均沿用既有预处理结论，参与者 409 改为抑郁标签，参与者 2010037 按问卷分数归入非抑郁标签，避免把原始诊断分组与问卷标签混为一谈。任何临床使用仍需前瞻性采集与独立裁定的临床结局验证，不能把实验室指标直接外推为筛查效能。

性能依赖录音条件与有效话语量。加性噪声评估仅在测试阶段向测试话语混入背景噪声，不参与训练与模型选择，在 20、10 与 5 dB 信噪比下平均 Macro-F1 从 71.9% 依次降至 68.6%、63.9% 与 62.6%。话语过少同样削弱聚合证据，一致误判为阴性者平均有效话语为 66 条，对比可靠判对的阳性者 119 条，一致误判为阳性的平均 PHQ-8 为 6.4，对比可靠判对的对照组 2.6，更靠近临界，提示短语音场景需做不确定性提示。

描述器与提取器在训练全程保持冻结，虽在重复解码与改写提示下保持稳定，改写后证据分数平均差异为 2.30 分且相关性不低于 0.841，但跨模型、跨录音条件与跨提示的稳健性仍待验证。按原文分工，描述器只负责把话语级音频转为兼顾内容与发声方式的自然语言描述，提取器只负责把描述映射为 5 维构成状态加 2 维整体分数的 7 维向量，注意力模块仅估计同一参与者内各话语权重并加权求和，汇聚表示再经两层感知机输出对数几率并经 S 型函数得到预测，训练时仅优化注意力与下游分类器，加权二元交叉熵正类权重取负正样本数之比。未知过滤会剔除构成维度证据不足的话语，丢弃率在 DAIC-WOZ 各划分约为 4.7% 到 6.2%，在 MODMA 约为 0.6% 到 2.5%，未明显改变类别构成，但过滤策略本身需持续评估，话语过少时仍会影响聚合稳定性。

#### 稳健性与推广边界

状态关联为话语级探索性分析，多条话语共享同一参与者标签，展示的 q 值未计入群内聚集，不能作为参与者级确证推断，需以参与者聚集或参与者级重分析确认。其中仅 7 组满足话语数不少于 100 条且多重校正后 q 值小于 0.05，其余 3 组仅作展示，不纳入解读。注意力加权离散度分析中抑郁标签组均值为 0.3617，对比非抑郁标签组 0.3945，样本仅为 14 例与 33 例，视为探索性结果。说话人验证显示结构化表征所含说话人身份信息明显少于通用自监督嵌入，前者曲线下面积约为 52.9%，对比后者 78.7%。人工核查仅覆盖 20 条话语的小规模内部验证，由 2 名研究生判断描述与构成状态是否与感知到的声音证据一致，分别有 18 条与 17 条通过严格标准。

两套语料独立评测，一致领先不构成跨数据集或跨语言迁移证据。评估执行上，DAIC-WOZ 沿用官方训练、验证与测试划分，MODMA 采用参与者级五折交叉验证且每折重复相同 5 个随机种子，阈值固定为 0.5，结果以平均值与标准差报告，同一分析族内做 Holm 校正，刻画的是匹配运行或折级均值间变异而非参与者重抽样不确定性。严重度分层中部分层仅有个位数参与者，如 DAIC-WOZ 重度层仅 2 例，MODMA 轻度层仅 4 例，难以据此判断严重度趋势。更大更多样队列才能进一步检验人口学稳健性、泛化能力与真实筛查效用，附录已给出划分内训练、验证与测试性能，便于核对选择流程是否仅基于验证集。

论文在正文给出代码链接，附录记录优化器、学习率、批量、早停、映射关系与提示模板，描述器与提取器在本地运行，原始音频不送往第三方托管服务。研究未招募新参与者，未发生新的接触与前瞻性采集，沿用数据集既有伦理审批与知情同意条件。两套语料分别覆盖英语与汉语队列且独立评测，语言、口音、年龄、文化与录音条件的差异仍可能影响预测，提取状态可能继承预训练模型的偏误。提取状态应视为模型导出的表征而非临床观察到的症状，任何前瞻性临床使用仍需外部验证、伦理审查与专业人员监督。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：话语级切分输入，DAIC-WOZ 依据转录时间戳切分并对 4 位参与者做秒级偏移校正，MODMA 按句子切分每人 18 条，采样率与帧步原文未披露，单条提取合计 3.0 秒峰值显存 87.5 GiB
- **训练与评测数据**：DAIC-WOZ 共 189 位英语参与者含 57 位抑郁标签采用官方划分以 PHQ-8 的 10 分为界，MODMA 共 52 位普通话参与者含 22 位抑郁标签每人 18 条以 PHQ-9 的 10 分为界并做五折交叉验证
- **算力与训练耗时**：下游分类器在单张 NVIDIA RTX 6000 GPU 上训练，描述与提取模型在本地 vLLM 后端以 bfloat16 运行生成温度为 0，总提取约 19.3 GPU 小时
- **核心超参数与配置**：注意力投影为 7 维到 64 维经双曲正切与 64 维查询向量加权，分类器为 64 与 32 的两隐层结构含批归一化与丢弃率 0.3，优化器为 AdamW 批大小为 4 至多 50 轮耐心为 10
- **推理速度与部署开销**：单条话语描述 1.64 秒加提取 1.38 秒合计 3.0 秒，语音自监督对照仅需 0.019 到 0.027 秒，峰值显存 87.5 GiB 而对照为 1.4 到 1.5 GiB，决策阈值固定为 0.5
- **开源产物与协议状态**：论文正文给出代码链接，外部检查显示该链接当前可访问，但归属是否由作者维护原文未进一步证明，权重可经公开模型社区获取并在本地运行，附录给出模板与配置
- **附录与补充材料要点**：附录记录分类器结构与训练划分及显著性口径，离散化映射与相关系数及重复解码一致性，语义控制与多重校正细节，说话人验证与加噪及丢弃率与分层准确率与人工核查

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1284`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1284/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1284.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1284`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一MIL协议下ParaCalib在DAIC-WOZ达71.9%显著高于HAREN-CTC的57.9%，MODMA达90.5%高于73.1%且AUC同步大幅领先。

- 核心优势：以冻结Qwen3-Omni描述器与冻结DeepSeek-PSE构建7维可比状态，公式与冻结范围、温度0及unknown剔除规则交代完整。

- 核心优势：固定声学描述下抑郁语境比非抑郁语境证据分高8.6分而非抑郁与纯声学仅差0.1分，提供语义校准的直接受控证据。

- 主要短板：SC-Para对Caption Embedding两数据集校正后p均为0.7269无统计学差异，MODMA对HAREN-CTC的p为0.0734未达显著且DAIC特异度非最优。

- 主要短板：DAIC-WOZ表征抽取每话语约3.0秒峰值显存87.5GiB合计19.3GPU小时，远高于自监督基线的0.019至0.027秒与1.4至1.5GiB。

- 主要短板：目标为PHQ-8与PHQ-9阈值10定义的问卷标签而非独立临床诊断，且两数据集独立评估不构成跨数据集或跨语言迁移。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
