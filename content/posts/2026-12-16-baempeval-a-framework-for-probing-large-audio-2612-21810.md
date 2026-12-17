---
title: "BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment"
date: 2026-12-16
draft: false
tags: [语音情感识别, 基准设计, 基准测试, 模型评估]
categories: [论文速递]
description: "以 5,436 个三源对话与 1,007 个金标注为证据，说明六维声音与策略判断的流程、主观分歧与模型对齐代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21810"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多维共情倾听判断为何难以用整体分概括"
paper_digest_original_title: "BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21810v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21810v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21810v1.pdf"
paper_digest_version_manifest_sha256: "37e3f14ed2cc4d7de4f58e2ae0b29bd6b630fa9b3df4d717717021193eefea92"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "以 5,436 个三源对话与 1,007 个金标注为证据，说明六维声音与策略判断的流程、主观分歧与模型对齐代价。"
paper_digest_reader_sections: [{"heading":"整体印象分为何难以刻画倾听者的声音与策略差异","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三源对话采集与六维判断流水线总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒音频信号的端到端张量流与冻结边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"操作定义、标注一致性与歧义分类","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"多数投票下的严格命中与邻域命中表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"歧义程度、语音条件与预测分布的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NLP"],"name":"Jingxi Liang"},{"affiliations":["NLP"],"name":"Pengze Guo"},{"affiliations":["NLP","CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Zhiwen Xie"},{"affiliations":["NLP"],"name":"Qifeng Wang"},{"affiliations":["School of Data Science and Information Engineering, Guizhou Minzu University, Guizhou, China"],"name":"Yujia Huo"},{"affiliations":["NLP"],"name":"Derek F. Wong"}]
paper_digest_abstract_sha256: "85997051cdcdb96ef319840b48f8ea0f94d756718350e4910ae27dcc26ef58a6"
paper_digest_sidecars: {"citation.bib":{"sha256":"c634b20e90ab21c7f4e3e629d267838876e8fda0f959d4e3dbba9bf2c43e745e","url":"/audio-research-portal/client/papers/2026-12-16/2612-21810/citation.bib"},"citation.json":{"sha256":"ea529be9e71279ff69b677d32eff196a20291eb3fd769900be5e8c9297c92f5e","url":"/audio-research-portal/client/papers/2026-12-16/2612-21810/citation.json"},"citation.ris":{"sha256":"22f7df5cae5f76f1c03fd13f58c0a3b9069b95c33dafcc9c4cab3105ef3d59d8","url":"/audio-research-portal/client/papers/2026-12-16/2612-21810/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a66950b997b908883d2ba5d1345676044b2286345d4af6922ba6d62fde64d5da","url":"/audio-research-portal/client/papers/2026-12-16/2612-21810/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b4d372a006fd09beeeed56dd5553b882ad3ca6569824124dd62c1739b2e247a0"
paper_digest_api_reader_plan_sha256: "6c5e5d00693a9b223c5e6774f872b751995f035db6a071167f3e212b0d614144"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ab2f31f45399632285eb713feab7f1e78ab9975ce6335b2d2edb1ebfd517cfa1"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "76c5d91fb14d73285d49401f9671c44ab12580fe16c8c0a624f2b25bc98770e2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4187bd597da03a12a7fd5d68bf16910ffc00ba3bba6e3bb67a92d0510fc73428"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87a178039d71ed1619a7d2b363c4a4d78aea8cbf214df23043f91943dcf16962"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多维共情倾听判断为何难以用整体分概括

> 英文题目：*[BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment](https://arxiv.org/abs/2612.21810v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Jingxi Liang：NLP
- Pengze Guo：NLP
- Zhiwen Xie：NLP；CT Lab, Department of Artificial Intelligence, University of Macau
- Qifeng Wang：NLP
- Yujia Huo：School of Data Science and Information Engineering, Guizhou Minzu University, Guizhou, China
- Derek F. Wong：NLP

## 📌 核心摘要

**问题与瓶颈：** 待判对象是口语对话中的听者回应，输入为前文对话文本、听者文本回应与听者回应音频，输出为 6 个维度上 0–2 分有序分。现有路线常用整体印象分、情感标签或以文本为中心的对话评价，只能给出笼统共情分，无法区分声音传递是否暖、是否真诚、韵律是否贴合情境，也无法区分对话策略是否确认情绪、是否追问、是否解读。暖度与真诚等感知属性允许多种合理解释，还会受词汇、说话人特征、录音质量与自然度影响，粗粒度标签会掩盖维度差异与人际变异，也看不清当前系统在哪一维度对齐人类关系判断。

**核心思路与方法架构：** 与文本三维 Epitome、视频文本三维 MEDIC 与单维语音标签基线相比，增量是把口语听者回应判断同时拆为声音传递 3 维与对话行为 3 维，并保留三人分歧做模糊感知评估，而非合成单一总分。数据源为真实咨询 Anno-MI、剧本治疗 MESC 与合成 TTS 的 AvaMERG 挑战训练切分，模型在零样本下读入周围对话文本与目标听者音频，用统一提示对声音暖度、感知真诚度、韵律协调性、情绪反应、探索与解读分别给出 0–2 分。主设置只给听者音频而说话人只给文本，以保证不同模型接口可比，推理温度设为 0，失败重跑。框架报告 5,436 个银标样本与 1,007 个金标交互，对应 6,042 个多数投票标签与 18,126 个人次维度判断，音频采样率与被测模型参数量等原文摘录未说明。

**关键实验与核心代价：** 在金标多数投票、精确准确率上，Gemini-2.5-Pro 在情绪反应维度为 87.3%，人类留一法参考为 84.5%，前者数值上高于后者，但两者分母与比较基准不同，原文仅作聚合对齐解读而不作超人断言。在韵律协调性精确准确率上，Music-Flamingo 为 82.1%，Gemini-2.5-Pro 为 75.5%，前者高于后者，是精确口径下唯一的模型间维度级反例。在声音暖度上，Qwen2-Audio-Instruct 精确准确率为 0.3%，容差 1 准确率为 99.8%，同一模型在宽松口径下虚高，说明坍缩预测可推高容差指标。在人类评分为 0 的子组中，GPT-4o-Audio-Preview 预测 2 的占比为 28.6%，Audio-Flamingo-3 为 95.4%，前者低于后者，是唯一较少滥用最高分的模型。金标模糊构成中，完全一致占 66.1%，相邻分歧占 28.9%，极化分歧占 3.4%，无共识占 1.6%。原文一处称金标 1,007 个，另一处称过滤空预测后为 929 个，表 5 称全量评估集但未写明取交集方式。附录推理校准前后趋势基本不变，未报告延迟、吞吐与成本实测。

**适用边界与深读导览：** 结论成立前提是英文对话、三类来源、听者单音频加文本上下文、零样本与三人多数投票，不覆盖多语言跨文化、临床诊断、治疗师评价与完整双人音频交互，也不直接证明感知好就能生成好。合成语音 AvaMERG 上内容维度相对稳健而暖度与真诚退化更明显，提示声音自然度是边界条件。建议深读时紧扣声音与对话为何分离、宽松口径何时失效、最高分偏好如何形成这条线索，对照分布与模糊子组理解偏差来源。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/NLP2CT/BaeEmpEval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整体印象分为何难以刻画倾听者的声音与策略差异

近年来，大型音频语言模型 LALMs 在口语对话理解与多模态交互中快速进步，开始进入陪伴式助手与口语支持场景。此时关键问题不再是能否生成一句安慰话，而是能否判断某句倾听者回应在多大程度上体现了共情。以往做法常用整体印象分或情感标签概括回应质量，这类粗粒度标签难以区分声音传递与会话策略的不同贡献，也无法揭示模型在哪一类关系型判断上与人类一致。

#### 从整体分到 6 维划分

本文框架 BAEmpEval 把倾听者回应判断分解为六个可独立打分的维度。声音传递侧包括声音暖度 Vocal Warmth 、感知真诚度 Perceived Genuineness 与韵律调谐 Prosodic Attunement ，会话策略侧包括情绪反应 Emotional Reaction 、探索 Exploration 与阐释 Interpretation 。每个维度采用 0 分、1 分与 2 分 3 级有序量表，0 分表示缺失或负向表现，1 分表示中性或较弱表现，2 分表示明确或较强表现。例如简短自我聚焦的 I hate being late 在文本策略上得分偏低，却可能因紧张语调在声音维度上得分偏高，整体分无法表达这种分离。

为连接日常语言与操作定义，下表整理了同情与支持性等人际概念与六个维度的组合对应，有助于理解单一维度无法覆盖完整共情直觉的原因。

| Everyday Concept | Related Dimensions |
| --- | --- |
| Sympathy / Compassion | ER + VW |
| Supportiveness | ER + EX |
| Interpersonal Warmth | VW + PA |
| Sincerity / Authenticity | PG |
| Empathic Understanding | IN + ER |
| Active Listening | EX + IN |

从表中可见，同情对应情绪反应加声音暖度，支持性对应情绪反应加探索，主动倾听对应探索加阐释，而真诚性仅对应感知真诚度。这种多对一映射说明日常概念往往是多个维度的组合，单一整体分会掩盖声音与文本各自的贡献，也为后文分别评估声音条件与会话条件埋下依据。

#### 主观性与感知判断定位

共情回应判断具有主观性。暖度与真诚度或调谐的感知可能因韵律与词汇与说话人特征与录音条件与对话语境而异，不同标注者给出相邻分数多属合理的知觉差异，而非简单标注噪声。因此本文把任务定位为歧义敏感的知觉判断，而非完全确定的分类。同时区分感知与生成两种能力，感知指能否识别已有回应中何种品质更具共情，生成指能否产出共情回应，本文只独立测量前者，不假设两者必然一致。

### 三源对话采集与六维判断流水线总览

框架共包含 5,436 个对话回应对，覆盖真实咨询 Anno-MI 、剧本化治疗 MESC 与合成语音 AvaMERG 3 种条件。其中 1,007 个样本构成人类验证的金标注子集，对应 18,126 条维度判断。每个待评轮次的输入为三元组，即说话者上一轮文本语境、听者回应文本与听者回应音频，输出为六个维度各自的 0 分至 2 分。说话者音频在主设置中仅以文本形式提供，以保证跨模型接口可比，探索性的说话者音频拼接因接口不一致而单独放在附录。

下图对比了以往整体式共情建模与本文 6 维倾听者回应评估框架，有助于看清从多模态输入到多维打分的流程变化，建议对照左右两栏仔细阅读。

![原论文 Figure 1：Comparison of previous empathy evaluation formulations and our six-dimensional listener-response…](/audio-research-portal/images/papers/2612.21810/figure-1-ff1083bd48b24e55.png)

*论文图 1：以往整体式共情建模与本文六维倾听者回应评估框架的流程对比（原论文 Figure 1）。*

左栏以往建模把波形转文本后送入分类器，输出单一情绪识别或共情检测标签。右栏先经双人多模态语境进入 6 维指令清单，再输出多维评估，底部明确拆分为文本策略的情绪反应与探索与阐释，以及声音传递的声音暖度与感知真诚度与韵律调谐。实质增量在于保留多模态输入的同时，用六个独立有序分数替代单一整体分，使声音自然度与文本策略能够分别被检验。

下表给出三源数据的银标注与金标注数量及韵律变异度，有助于理解不同声学自然度条件的数据构成。

| Statistic | Anno-MI | MESC | AvaMERG |
| --- | --- | --- | --- |
| Silver | 3,858 | 733 | 845 |
| Gold | 627 | 132 | 248 |
| σF0 (Hz) | 69.9 (57.9) | 47.7 (37.9) | 39.7 (42.8) |

表中 Anno-MI 银标注为 3,858 个，金标注为 627 个，MESC 为 733 个与 132 个，AvaMERG 为 845 个与 248 个。句内基频标准差 σF0 以 Hz 为单位报告为金标注与银标注的配对值，Anno-MI 为 69.9 Hz 与 57.9 Hz ，MESC 为 47.7 Hz 与 37.9 Hz ，AvaMERG 为 39.7 Hz 与 42.8 Hz 。该分布表明真实咨询的韵律起伏最大，合成语音的起伏最小，为后文讨论合成条件下声音维度退化提供了前提。

### 一秒音频信号的端到端张量流与冻结边界

以贯穿全文的教学例子说明数据流，取 Anno-MI 中一轮真实交互，说话者在文本语境中说 Um，I am not sure ，听者在 1 秒左右的音频中回应 So，kind of keeping your options open 。系统同时读入说话者文本、听者文本与听者音频，模型在内部融合词汇与韵律信息后，对六个维度各输出一个 0 分或 1 分或 2 分。该例子中文本层面属于弱阐释而无情绪反应，声音层面为中性暖度但韵律 reflective ，恰好体现双通道分离。原文未披露采样率与帧长与步长与码率与通道数与编码器特征维度，因此无法给出每分支的具体张量形状与帧率变化，凡涉及此类维度处均按未披露处理，不做补猜。

#### 对话长度与输入范围

下表报告三源对话的轮次长度分布，有助于理解模型实际看到的局部语境范围。

| Dataset | Mean Turns | Median | Range |
| --- | --- | --- | --- |
| AvaMERG | 1.18 | 1 | 1–3 |
| AnnoMI | 79.05 | 50 | 7–598 |
| MESC | 152.9 | 158.5 | 134–170 |

表中 AvaMERG 平均轮次为 1.18 轮，中位数为 1 轮，范围为 1–3 轮，属于短交换。Anno-MI 平均为 79.05 轮，中位数为 50 轮，范围为 7–598 轮。MESC 平均为 152.9 轮，中位数为 158.5 轮，范围为 134–170 轮。评估时模型仅获得目标回应附近的局部文本语境，打分对象限定为听者当前回应本身，避免长程对话建模的干扰。

#### 冻结与推理路径

主评估阶段七个 LALMs 全部冻结，不更新任何音频编码器或语言解码器参数，采用零样本提示直接要求输出 0 分或 1 分或 2 分，温度为 0 以保证确定性输出，其余参数为原厂默认值，原文未披露具体数值。过滤空预测后可用样本为 929 个。附录另有一条探索性校准路径，在 5,436 个银标注上微调 Mistral-7B-Instruct-v0.3 ，学习从自由文本推理到 0 分至 2 分的结构化映射，留出验证准确率超过 95% ，仅用于可恢复性分析，不改变主结果的零样本性质。原文未披露自回归步数与分块流式与前瞻窗口与缓存与延迟与 RTF ，相关部署代价无法从本文证据得出。

### 操作定义、标注一致性与歧义分类

六个维度的 0 分至 2 分均有文字细则。声音暖度 0 分为冷漠或烦躁或错配，1 分为中性专业，2 分为温暖抚慰。感知真诚度 0 分为讽刺或表演，1 分为中性疏离，2 分为真实一致。韵律调谐 0 分为单调机械，1 分为自然但平淡如朗读，2 分为富有表现力且节奏得当。情绪反应 0 分为仅给建议，1 分为隐含微弱反应，2 分为明确反应。阐释 0 分为无理解，1 分为泛泛理解，2 分为具体反思性理解。探索 0 分为无探索，1 分为泛泛提问，2 分为紧扣情绪的具体探索。记金标注为 \(y^{(k)}_{i}\) ，预测为 \(\hat{y}^{(k)}_{i}\) ，其中 \(k\) 为维度序号，\(i\) 为样本序号，\(N\) 为样本总数，\(1(\cdot)\) 为指示函数，满足条件时取 1 ，否则取 0 ，相等时计入命中。

下图展示了从银标注到金标注再到校准器的完整标注与评估流程，建议结合左右分支理解人类基准与机器银标注的不同去向。

![原论文 Figure 10：Overview of the multidimensional empathy annotation and reasoning-aligned evaluation pipeline.](/audio-research-portal/images/papers/2612.21810/figure-9-efb17ca59b42392a.png)

*论文图 9：大规模银标注与人类金标注并行的标注与推理校准流水线（原论文 Figure 10）。*

左侧先由 Gemini-2.5-Pro 大规模生成 6 维分数与理由，再随机抽样经人类基于多模态语境二次核对。上方人类标注分支形成带理由加分数的基准，直接送入 LALMs 进行零样本判断。下方银标注分支用于微调校准器，从理由推断分数。右侧列出已知失效模式，包括输出 1.5 分而非 0 分或 1 分或 2 分、只给理由不给分数、理由与分数矛盾。正文的输出归一化规则为 \(N_{raw}(s^{(k)}_{i}) = 1(s^{(k)}_{i} \ge 0) + 1(s^{(k)}_{i} \ge 1.5)\) ，大于 2 时裁剪为 2 ，文本中恰含一个 0 或 1 或 2 数字时取该值，否则记为不可恢复，该规则只用于可恢复性分析。图中右下结构化输出框写明最终分数为 1 或 2 或 3 ，而同图校准器说明写明转换为 0 至 2 分，正文量表亦为 0 至 2 分，三者不一致且原文未作解释，因此不能断言图中最终分数为 0 分或 1 分或 2 分，也不能把图中的 1 或 2 或 3 当作 0 或 1 或 2 的另一种写法。

下表报告 3 位研究型标注者之间的成对二次加权 Kappa 系数 QWK ，有助于判断声音维度与会话维度的可重复性差异。

| Dim. | R1–R2 | R1–R3 | R2–R3 |
| --- | --- | --- | --- |
| VW | 0.330 | 0.656 | 0.512 |
| PG | 0.380 | 0.645 | 0.466 |
| PA | 0.435 | 0.587 | 0.653 |
| ER | 0.670 | 0.836 | 0.757 |
| EX | 0.761 | 0.870 | 0.840 |
| INT | 0.662 | 0.791 | 0.791 |

表中声音暖度 VW 的 R1–R2 为 0.330 ，R1–R3 为 0.656 ，R2–R3 为 0.512 。感知真诚度 PG 为 0.380 与 0.645 与 0.466 。韵律调谐 PA 为 0.435 与 0.587 与 0.653 。情绪反应 ER 为 0.670 与 0.836 与 0.757 。探索 EX 为 0.761 与 0.870 与 0.840 。阐释 INT 为 0.662 与 0.791 与 0.791 。可见会话三维的一致性系统性高于声音 3 维，而人类邻域一致 Within-1 在各维度均超过 90% ，说明分歧多集中于相邻等级。结合 66.1% 完全一致与 28.9% 相邻分歧与 3.4% 极化分歧的构成，多数投票仅作为聚合比较的参考，不被视为绝对真值。

### 多数投票下的严格命中与邻域命中表现

#### 评测协议与公平性前提

模型预测以金标注多数投票为参考，个体标注保留用于歧义分析。严格命中为 \(Acc^{(k)}_{exact} = \frac{1}{N} \sum^{N}_{i=1} 1(\hat{y}^{(k)}_{i} = y^{(k)}_{i})\) ，邻域命中为 \(Acc^{(k)}_{\pm 1} = \frac{1}{N} \sum^{N}_{i=1} 1(|\hat{y}^{(k)}_{i} - y^{(k)}_{i}| \le 1)\) ，其中差值绝对值等于 1 时也计入命中。分母 \(N\) 为金标注样本数，主评测为 1,007 个，过滤空预测后为 929 个。人类表现为平均留一标注者一致率，而非模型多数投票的直接对比，因此数值超过人类不代表超人感知。Within-1 在 3 级量表上较为宽松，当金标注为 1 分时任何预测均命中，当金标注为 0 分或 2 分时三者其二命中，故必须与严格命中与预测分布与混淆矩阵联合解读。本任务全部依赖人类直接打分，不涉及 MOS 或 WV-MOS 等神经代理分数，不存在代理与听测混淆。

下图展示金标注子集中 6 维度间的相关结构，有助于判断 6 维是否冗余，建议先看最右多数投票子图再对比 3 位标注者。

![原论文 Figure 6：Inter-dimension correlation matrix for the gold subset.](/audio-research-portal/images/papers/2612.21810/figure-6-90696edda1ffdf00.png)

*论文图 6：金标注子集中六维度的组内相关结构与多数投票参考（原论文 Figure 6）。*

该图包含 Rater1 与 Rater2 与 Rater3 与 Majority Vote 四个子图，横纵轴均为声音暖度与感知真诚度与韵律调谐与情绪反应与探索与阐释，右侧色条为 Spearman 相关，范围为负 1.00 至 1.00 。在 Majority Vote 子图中，感知真诚度与韵律调谐的相关为 0.58 ，声音暖度与韵律调谐为 0.57 ，为声音组内最高。情绪反应与探索为负 0.21 ，为该子图最低。在 Rater2 子图中，感知真诚度与韵律调谐达 0.72 ，声音暖度与韵律调谐为 0.70 ，跨组如情绪反应与探索为负 0.19 ，表明声音组内中等相关而跨模态耦合较弱，支持 6 维非冗余的设定。

下表为主评估的精确命中与邻域命中结果，单位为 % ，E 表示严格相等，W1 表示差值绝对值 ≤ 1 ，行覆盖七个模型与人类留一参考。

| 模型 | 情绪反应 E | 情绪反应 W1 | 探索 E | 探索 W1 | 阐释 E | 阐释 W1 | 真诚感知 E | 真诚感知 W1 | 韵律调谐 E | 韵律调谐 W1 | 声音暖度 E | 声音暖度 W1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Audio-Flamingo-3 | 72.8 | 91.6 | 52.1 | 81.3 | 53.3 | 67.2 | 56.9 | 86.3 | 41.1 | 87.6 | 36.3 | 88.1 |
| Gemini-2.5-Pro | 87.3 | 98.4 | 87.5 | 98.2 | 83.7 | 94.7 | 80.0 | 98.5 | 75.5 | 97.1 | 79.3 | 98.4 |
| GPT-4o-Audio-Preview | 57.1 | 93.5 | 38.7 | 80.0 | 39.2 | 72.1 | 51.3 | 95.0 | 38.9 | 91.0 | 46.3 | 93.5 |
| Music-Flamingo | 73.7 | 95.8 | 69.9 | 96.0 | 70.8 | 92.2 | 27.4 | 81.9 | 82.1 | 99.0 | 24.8 | 77.0 |
| Qwen-2.5-Omni | 33.6 | 81.4 | 49.8 | 86.7 | 44.6 | 77.5 | 53.0 | 95.2 | 30.3 | 84.2 | 62.8 | 95.5 |
| Qwen-2-Audio-Instruct | 22.1 | 98.9 | 20.2 | 98.4 | 17.2 | 98.3 | 0.9 | 99.9 | 1.1 | 99.0 | 0.3 | 99.8 |
| Qwen-3-Omni-Flash | 50.5 | 86.0 | 49.7 | 81.6 | 42.3 | 68.6 | 47.0 | 89.7 | 39.4 | 88.7 | 53.8 | 89.9 |
| 人类留一参考 | 84.5 | 98.5 | 83.2 | 98.3 | 80.5 | 93.7 | 68.3 | 98.2 | 71.8 | 96.8 | 68.7 | 97.3 |

该表集中呈现本轮可比的全部数值，同一指标下逐模型比较。Gemini-2.5-Pro 在情绪反应 E 为 87.3% ，探索 E 为 87.5% ，阐释 E 为 83.7% ，真诚感知 E 为 80.0% ，声音暖度 E 为 79.3% ，这五列的 E 数值在表中七个模型中最高。韵律调谐 E 为例外：Music-Flamingo 为 82.1% ，高于 Gemini-2.5-Pro 的 75.5% ，故 Gemini-2.5-Pro 并非六列 E 全部最高。Qwen-2-Audio-Instruct 在真诚感知 E 为 0.9% ，韵律调谐 E 为 1.1% ，声音暖度 E 为 0.3% ，而对应 W1 分别为 99.9% 与 99.0% 与 99.8% ，呈现严格命中坍缩而邻域命中虚高的典型模式。Music-Flamingo 在韵律调谐 E 为 82.1% ，情绪反应 E 为 73.7% ，但在真诚感知 E 为 27.4% ，声音暖度 E 为 24.8% ，呈现维度间分裂。人类留一参考在情绪反应 E 为 84.5% ，探索 E 为 83.2% ，阐释 E 为 80.5% ，真诚感知 E 为 68.3% ，韵律调谐 E 为 71.8% ，声音暖度 E 为 68.7% ，仍低于 Gemini-2.5-Pro 的聚合对齐，但两者分母与计算方式不同，不可直接判定超人能力。

### 歧义程度、语音条件与预测分布的诊断

#### 随人类分歧增大而下降的趋势

按人类三标注的离散形态划分，完全一致 F.C. 占 66.1% ，相邻分歧 A.D. 占 28.9% ，极化分歧 P.D. 占 3.4% ，其余无共识占 1.6% 。严格命中在完全一致样本上最高，随分歧增大而下降，在声音维度上更为清晰。邻域命中在完全一致与相邻分歧之间相对稳定，因相邻分歧本就反映类别边界附近的不确定性。进入极化分歧后多模型与多维度均出现较大幅度下降，但极化样本占比很小，宜视为诊断性趋势而非严格单调关系，避免把个别点的波动解读为全面优劣。

下图展示银标注数据的维度间相关热图，有助于对比金标注更弱更异质的结构，理解银标注耦合偏强的原因。

![原论文 Figure 7：Inter-dimension correlation heatmap for the silver-annotated dataset.](/audio-research-portal/images/papers/2612.21810/figure-7-037235a8eb08813b.png)

*论文图 7：银标注数据集中六维度相关热图与跨模态分离特征（原论文 Figure 7）。*

该单热图横纵轴均为六个维度，右侧色条为 Spearman 相关，范围为负 1.00 至 1.00 。图中声音暖度与韵律调谐为 0.78 ，感知真诚度与韵律调谐为 0.78 ，并列全图最高。情绪反应与探索为负 0.07 ，为全图最低。声音组内 0.65 至 0.78 ，文本组内情绪反应与阐释为 0.34 ，探索与阐释为 0.14 ，跨组如情绪反应与声音暖度为 0.26 ，感知真诚度与情绪反应为 0.12 ，整体强于金标注多数投票的跨组耦合，说明银标注内部一致性更强而区分度相对不足。

#### 合成条件与分数坍缩

跨 Anno-MI 与 MESC 与 AvaMERG 比较，Gemini-2.5-Pro 在三源上最稳，其他系统呈现源与维度特异性变化。AvaMERG 为合成语音，情绪反应等内容依赖维度相对稳健，而声音暖度与感知真诚度相对自然与剧本语音下降更明显，表明明确支持性文本在合成下仍可识别，但自然度与真诚感知的声音品质更敏感。预测分布上，Qwen-2-Audio-Instruct 几乎全部分数坍缩至 2 分，Audio-Flamingo-3 与 Qwen 系列亦偏好最高分，仅 GPT-4o-Audio-Preview 在人类为 0 分时较少预测 2 分而保留全量程使用。内部相关上，多数模型维度间接近于 0 ，仅 GPT-4o-Audio-Preview 呈现情绪反应与声音暖度 0.36 、情绪反应与阐释 0.40 等中等相关。校准前后严格命中与邻域命中的相对排序基本不变，证实坍缩是行为本身而非格式解析产物。此处融合指文本与音频在模型内联合判断，原文未采用外挂检索库，故不存在检索召回与融合权重的训练时间方向混淆，反向采样亦不适用于本判别式评估。

### 边界、未验证条件与复现前提

#### 适用边界与知觉构念界定

本框架聚焦英语口语对话，维度划分与行为结论暂不外推至其他语言与文化与对话规范，跨语言与跨文化验证仍待补充。声音三维被界定为知觉关系型构念，而非可独立分离的声学基元。暖度刻画回应是否被听感为支持与安抚，真诚度刻画是否听感为自然一致而非表演与讽刺，调谐刻画节奏与重音与表现力是否贴合语境，三者都会受到词汇内容与说话人特点与录音条件与合成自然度与上下文的共同影响。原文明确不做声学因果解耦，只检验模型判断与人类整体感知的贴合程度。

对话三维沿用既有共情框架，探索度考察是否主动追问处境与情绪，解读度考察是否呈现对经历的理解与映照，情绪反应考察是否明确承认情绪状态。6 维独立评分而不合成单一总分，允许声音温暖但探索不足，或解读准确但听感疏离等组合形态。韵律调谐不要求说话者与听者声学对齐，只要求节奏与表现力在语境中被感知为恰当，维度间相关但不可互相替代。

#### 标注执行与评测口径

金标注由 3 位具备情感计算与对话研究背景的研究人员独立完成，流程包含指南学习与试标注与分歧讨论与多轮修订。1,007 对听者回应各按 6 维以 0–2 分打分，共形成 18,126 条维度判断。多数投票作为汇总比较的参照，个体标注同时保留以刻画分歧形态。全文一致占 66.1%，邻级分歧占 28.9%，明显分歧占 3.4%，3 人各不相同占 1.6%。人类邻域一致普遍超过 90%，说明多数分歧发生在相邻等级之间，而非完全对立的解释。

数据源覆盖真实咨询 Anno-MI 与剧本化治疗 MESC 与合成 AvaMERG 挑战训练切分，三者轮次长度差异明显，中位轮次分别为 50 轮与 158.5 轮与 1 轮，声学自然度与戏剧化程度亦不同。主评测向模型提供文本上下文与听者文本与听者音频，说话者仅给文本，以保证多模型接口可比。推理温度设为 0 以保证确定性输出，过滤空预测后以 929 个可恢复样本为口径。严格命中衡量与多数标签完全一致，邻域命中衡量相差 1 以内的宽容一致，两者须联合分布形态与条件混淆与歧义分层解读，避免被多数类与分数坍缩推高。

银标注由 Gemini-2.5-Pro 对 5,436 轮对话生成配对分数与理由，作为可扩展的行为分析层，不替代金标注的人类参照地位。歧义分析保留 3 人原始分歧，区分为全文一致与邻级分歧与极化分歧与无共识四类，多数投票仍为汇总参照。邻级分歧多反映等级边界附近的不确定，极化分歧占比很小但诊断价值明确，模型在共识样本上严格命中最高，随分歧加深而下降，评价须同时考虑严格命中与歧义分层。

#### 伦理约束与复现核对

伦理与复现层面，原创代码与标注分别按 MIT 与 CC BY 4.0 释放，源音频与转写不随包再分发，仍受原数据集许可与隐私条件约束。自动评分可能误判说话者，在跨文化与临床与合成语音下更易偏向多数感知，仅用于研究评估，不用于诊断个体或评价治疗师或做出临床决策，排序或筛选须经领域验证与人工监督。

论文给出仓库链接并称释放标注与标识与评测代码，本轮核验该链接可正常打开，但归属为第三方提及而非已确认的作者资源，是否含完整可运行环境须按仓库实际核对。训练算力与推理显存与延迟均未披露，温度之外参数仅称原厂默认值，复现应采用同版提示模板并报告严格命中与邻域命中及分布与歧义分析。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与量化码率，主设置输入为听者回应音频加听者文本与上文文本，说话者音频不参与主评估，韵律变异以 σF0 报告单位为 Hz，未披露帧长与前瞻延迟与 RTF
- **训练与评测数据**：训练与评测使用 Anno-MI 与 MESC 与 AvaMERG 三源对话，共 5,436 个银标注与 1,007 个金标注，金标注对应 18,126 条维度判断，语种为英语对话，过滤空预测后可用 929 个样本
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量与训练步数与总耗时，主评估为冻结模型的零样本推理，推理硬件与显存占用未披露
- **核心超参数与配置**：全部模型零样本提示，要求输出 0 分或 1 分或 2 分，温度为 0，其余参数为原厂默认值，校准器在 5,436 个银样本上微调 Mistral-7B-Instruct-v0.3 并在留出验证上超过 95% 准确率
- **推理速度与部署开销**：原文未披露 RTF 与延迟与吞吐与显存，主评估失败重跑同提示，附录报告多轮与分开输出等提示变体的准确率变化但未给出耗时
- **开源产物与协议状态**：论文正文给出 https 链接指向 BAEmpEval 仓库并称释放标注与标识与评测代码，本轮核验该链接返回 200 且可达，但资源归属标注为第三方提及，代码权重数据是否完整可运行需按仓库实际内容核对
- **附录与补充材料要点**：所给材料可见附录 B 操作定义与评分细则，附录 D 标注者一致性与银金对比，附录 E 相关与标签分布，附录 F 提示模板，附录 G 混淆矩阵与内部相关，附录 I 说话者音频与多轮消融与校准器细节

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.21810v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将口语听者回应拆为声音暖度真诚韵律与对话情绪探索解读 6 维独立 0-2 评分，声文相关 -0.18-0.32 支持非冗余划分。

- 核心优势：金标多数投票下 Gemini-2.5-Pro 情绪反应精确 87.3% 高于 Audio-Flamingo-3 的 72.8%，并报告 1000 次自助 95% 置信区间与混淆矩阵。

- 核心优势：保留三人分歧划分完全一致 66.1% 相邻 28.9% 极化 3.4%，揭示 Qwen2-Audio 暖度精确 0.3% 而容差 99.8% 的坍缩虚高诊断价值。

- 主要短板：主表分母口径不明，1,007 与过滤空预测后 929 取交集方式未写清，表 5 全量表述易与附录子集混读。

- 主要短板：合成源仅雷达图趋势无可核对逐格数值，极化分歧仅占 3.4% 样本少只作诊断趋势，且银标来自被测最强 Gemini-2.5-Pro 存在偏向。

- 主要短板：未说明音频采样率量化信噪比与被测模型参数量，附录校准器基座超参划分与 held-out 细节亦缺失影响复现完备度。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
