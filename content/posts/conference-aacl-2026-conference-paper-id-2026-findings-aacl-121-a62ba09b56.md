---
title: "BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment"
date: 2026-11-28
draft: false
description: "针对口语安慰回应难以用单一总体分数区分声音感受与对话策略的问题，BAEmpEval 以六维三级量表在 5,436 轮三类语音对话上评测七个大音频语言模型，发现 Gemini-2.5-Pro 以 75.5% 到 87.5% 的严格准确率领先但仍存在向高分偏移与合成语音敏感等代价。"
tags: ["基准测试", "基准设计", "主观评测", "音频理解", "语音属性识别"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多维倾听判断如何检验大音频语言模型的共情感知"
paper_digest_original_title: "BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.121"
paper_digest_workbench_source_sha256: "b0a4166f39c53611733a609dd09c9c2b0e104d82d8d35c46fac40283c50b98da"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.121/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.121.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对口语安慰回应难以用单一总体分数区分声音感受与对话策略的问题，BAEmpEval 以六维三级量表在 5,436 轮三类语音对话上评测七个大音频语言模型，发现 Gemini-2.5-Pro 以 75.5% 到 87.5% 的严格准确率领先但仍存在向高分偏移与合成语音敏感等代价。"
paper_digest_reader_sections: [{"heading":"口语安慰为何难以用单一总体分数刻画","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六维倾听判断框架如何组织声音感受与对话策略","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三类语音来源与对话长度如何构成 5,436 轮评测池","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三人标注与分歧保留如何支撑模糊感知评测","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主评测为何显示跨维度不均衡与向高分偏移","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"标注分歧与合成语音如何改变模型排序","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在什么前提与代价下可以使用这套多维评测","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Jingxi Liang"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Pengze Guo"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau","School of Computer Science, Central China Normal University"],"name":"Zhiwen Xie"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Qifeng Wang"},{"affiliations":["School of Data Science and Information Engineering"],"name":"Yujia Huo"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Derek F. Wong"}]
paper_digest_abstract_sha256: "01ac33bbf2ab5d221a565339328492f03edcfb902d034f0e20be3909d509168e"
paper_digest_sidecars: {"citation.bib":{"sha256":"402e629864657a96efa871eadf7f955fc4a9b8c1b47fb88ff1e16f185c8ab362","url":"/audio-research-portal/client/papers/2026-11-28/conference-a62ba09b56f8a4ed6ed87ff5/citation.bib"},"citation.json":{"sha256":"8c142e5b1801803337fec49fcd958eeecfeb2586d607cbcae9794d3f2c86fcdf","url":"/audio-research-portal/client/papers/2026-11-28/conference-a62ba09b56f8a4ed6ed87ff5/citation.json"},"citation.ris":{"sha256":"5752b24afd914e26f684970d74073966797323cce63cdcfe1f7f3461aea8bd7c","url":"/audio-research-portal/client/papers/2026-11-28/conference-a62ba09b56f8a4ed6ed87ff5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"97f1590611131dc0f29bc74a6f62db7e34ca5e7701ae460a459ce578d22ca9e1","url":"/audio-research-portal/client/papers/2026-11-28/conference-a62ba09b56f8a4ed6ed87ff5/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.121"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.121"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.121"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.121/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.121.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "82c220120ca87db443b9e1b817d3e8fca6b185acc51e0dfe8398d39103d258f8"
paper_digest_api_reader_plan_sha256: "0bfbc0a5596cf730e8a1ef524a57c8bb95313851b71395f71420a12d0993792f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ae8733f676f21df9bf86090dd04d58df445c41190c9ba776598ae254ed75fe05"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "13b461c1d3f1f0d6caed0eff8a68a6f15ed564a2b74887f16616488140ffcb35"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7cc23f05e1aa6f2a2cd1211e4d3372b4443cda75ade509a4a4de9a048e3c8682"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e6e8a8b2881df656255d2555c0440652d879fd85ec427d2ee3086525d449c8ef"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多维倾听判断如何检验大音频语言模型的共情感知

> 英文题目：*BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.121`
> DOI：`10.18653/v1/2026.findings-aacl.121`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.121/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.121.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Jingxi Liang：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Pengze Guo：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Zhiwen Xie：NLP2CT Lab, Department of Artificial Intelligence, University of Macau；School of Computer Science, Central China Normal University
- Qifeng Wang：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Yujia Huo：School of Data Science and Information Engineering
- Derek F. Wong：NLP2CT Lab, Department of Artificial Intelligence, University of Macau

## 📌 核心摘要

**问题与瓶颈：** 本文研究口语倾听回应的共情判断，输入为前文文本语境、倾听者文本回应与倾听者音频，输出为 6 个维度各自 0 到 2 的有序分数，涵盖声音感知维度的声音温暖度、感知真诚度与韵律协调性，以及会话策略维度的情绪反应、探索与解释。既有工作多用整体共情分或以文本为中心的会话评价，无法区分同一总体印象下温暖、承认与理解的差异，也难以刻画韵律适配等声音特质。口语判断还具有主观性，温暖与真诚等感知属性在不同标注者间存在合理解释分歧，若一律视为噪声会掩盖关系感知的真实变异。

**核心思路与方法架构：** 核心洞察是将共情判断拆解为可独立评分又可联合分析的 6 个有序维度，并保留标注分歧形态做歧义感知评估。沿单条样本的表征流，框架先将文本语境与倾听者文本加音频送入冻结的指令跟随型 LALM (大型音频语言模型)，以零样本标准化提示对每个维度输出 0、1 或 2，温度设为 0 且不更新模型参数，直击整体评分掩盖维度差异的根因。接着构建 5,436 个银标轮次与 1,007 个金标样本的基准，金标由 3 名研究者校准后独立标注并以多数投票形成 6,042 个聚合判断，同时保留三人分歧划分为完全一致、相邻偏离、极化偏离与无共识四类。银标由 Gemini-2.5-Pro 生成分数与理由并经附录一致性校验，金标作为主评测参考，另在银标上微调 Mistral-7B-Instruct-v0.3 校准器以规范格式不良输出而不改变主趋势，从而实现大规模行为分析与严格评测的衔接。

**关键实验与核心代价：** 在过滤后 929 条金标全集以多数投票为参考的零样本评测下，Exploration 维度 Exact Accuracy 上 Gemini-2.5-Pro 为 87.5%，高于次优可比模型 Music-Flamingo 的 69.9%，Interpretation 维度上则为 83.7% 对 70.8%，其 6 个维度 Exact Accuracy 在 75.5% 到 87.5% 之间，Within-1 Accuracy 在 94.7% 到 98.5% 之间，数值上超过留一法人类一致性参考，但作者明确不解读为超越人类感知。其余模型对齐不均，Audio-Flamingo-3 在情绪反应达 72.8% 但在声音温暖度仅 36.3%，Music-Flamingo 在韵律协调性达 82.1% 但在声音温暖度仅 24.8%，Qwen-2-Audio-Instruct 因几乎恒预测 2 分而 Exact Accuracy 仅 0.3% 到 22.1% 却 Within-1 Accuracy 高达 98.3% 到 99.9%。合成语音 AvaMERG 上内容依赖维度相对稳健而声音温暖度与感知真诚度退化更大，完全一致样本精确匹配最高而极化分歧样本明显下降，主导代价是三点量表下容差指标天然宽松，须与分布和混淆矩阵联合解读。

**适用边界与深读导览：** 结论仅在英语支持性对话、文本语境加单人倾听音频、零样本有序判断条件下成立，未覆盖多说话人建模、多语言跨文化、临床评估与生成质量提升，且类别不均衡与合成语音伪影仍存在，基准明确禁止用于诊断个人或评价治疗师。需深究操作定义与评分标准可查方法与附录 B，需核对预测坍缩、来源差异与歧义趋势可查实验结果与附录 G 到附录 I，需核对自助置信区间可查附录表 21。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/NLP2CT/BaeEmpEval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口语安慰为何难以用单一总体分数刻画

近年来大音频语言模型在对话理解与多模态交互方面进展迅速，逐渐走进陪伴对话与口语支持场景。系统能否可靠判断一句倾听者回应的共情质量，直接关系到实际使用的信任度。与纯文本不同，口语回应的感受同时来自用词与声音表达，语速快慢、停顿分布、语调起伏与情绪调节都会改变同一句话的关系含义，单一总体印象分难以区分这些侧面。

这种判断还带有明显的主观性。对温暖、真诚或语调贴合的感知在不同听者之间可能存在多种合理解读，尤其当声音表达改变语意时，分歧更多反映知觉差异而非简单标注错误。以往主观语音感知研究已经提示少数派观点可能蕴含真实的听感分化。因此倾听回应评测更适合看作模糊敏感的感知判断任务而不是非黑即白的确定性分类问题。

框架把输入与输出做了明确界定。每一轮中模型收到前文文本上下文、倾听者文本回应与倾听者音频需要在 6 个维度上分别给出 0 到 2 分。声音表达侧包括声音温暖、感知真诚与韵律贴合对话策略侧包括情绪反应、探问与理解。6 个分数相互独立而不加总为单一分数例如回应可以声音温暖但缺乏探问也可以理解准确却显得情感疏离从而保留不同侧面的可分信息。

已有主流路线恰好在这些侧面存在盲区。文本方法擅长捕捉支持性话术语音与视频方法常简化为粗粒度或二分类判断生成式工作则偏重温暖音色或可控语速忽视了声音与文本如何共同塑造解读。由于感知到的温暖与真诚会同时受到用词、说话者特征、录音条件、自然度与上下文的影响框架不去因果分离单个声学线索而是检验模型判断与人类整体感知的贴合程度并用分布与分歧分析弥补类别不均衡带来的误读。

在数据与标注分工上，框架汇集 3 类口语情境，真实咨询对话、剧本化治疗对话与合成语音对话，共 5,436 对对话回应，其中 1,007 对构成人工核验子集，由 3 名研究者按统一细则独立标注，形成 18,126 条维度判断。银标注由 Gemini-2.5-Pro 生成，只用于大规模行为分析与后续人工核查起点，而不替代人工基准。每轮模型同时收到前文文本、倾听者文本与倾听者音频，说话人侧只给文本，以保证跨模型可比。评测以多数票为汇总参照，同时保留分歧形态，区分完全一致、相邻分歧、极化分歧与完全不一致，并联合严格一致与相差一档两种口径解读，从而把模型校准失效与人类感知本身的模糊性分开。3 类来源在自然度与韵律起伏上存在差异，也为检验合成语音下感知真诚与声音温暖是否更易受损提供对照。

### 六维倾听判断框架如何组织声音感受与对话策略

与最近既有基线相比实质增量在于把回应为中心的共情评测扩展到口语多模态交互。框架保留了对话策略侧的经典三分法同时新增了源自以人为中心治疗原则的关系性声音维度强调温暖、真诚与贴合等关系质量。6 个维度不构成人类共情的穷尽分类而是一套可操作的感知划分声音维度被理解为整体人际印象而非孤立声学基元文本与声音的组合关系在日常概念映射中也有对应说明。

左右两栏的流程示意有助于看清从粗粒度标签到细粒度倾听判断的转变。左侧为以往总体建模右侧为本框架的多维评测重点观察输入形态如何从单通道信号变为双人多模态上下文以及输出如何从单一识别变为 6 维分项判断箭头方向标示了信息流动的主路径与模块衔接。这种对照为后续数据流与评测指标的理解提供了整体背景。

[![原论文 Figure 1：Comparison of previous empathy evaluation formulations and our six-dimensional listener-response…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-1.png)

*论文图 1：左右对比旧总体判断与本框架六维倾听评测的输入输出与维度划分（原论文 Figure 1）。*

图中左侧上方为机器人头像下方浅蓝框内有音频波形图标箭头指向文本图标再向下经过分类器框框内列出纯信号、文本指令与语音指令最后指向情绪识别与共情检测。右侧上方为机器人安抚难过者的简笔画下方标注双人多模态上下文并用黑箭头指向 6 维指令框框内有清单图标再向下指向多维共情评测表表内左侧为文本策略右侧为声音表达分别列出情绪反应、探问、理解与声音温暖、感知真诚、韵律贴合。

端到端的数据流以一轮倾听回应为中心输入为前文文本、倾听者文本与倾听者音频输出为 6 个 0 到 2 分。主评测中说话者上下文仅以文本提供原因是当前模型接口对多说话者音频条件的支持有限附录另有顺序音频提示的探索。评测采用零样本方式温度设为 0 失败时用同一提示重跑过滤空预测后保留 929 轮。原文未披露采样率、帧长、特征维度与张量形状等信号规格此处不做推测。

### 三类语音来源与对话长度如何构成 5,436 轮评测池

#### 3 类来源的互补设计

框架汇集了真实、剧本与合成 3 类口语场景以覆盖不同的对话真实感与声学自然度。真实场景来自动机性访谈 Anno-MI 保留了高低不同质量的倾听行为。剧本场景来自治疗对话 MESC 过滤了过度戏剧化或超出日常支持范围的敏感情节。合成场景来自 AvaMERG 挑战的合成训练划分其文本源自共情对话语音由文本转语音生成自然度相对受限。3 类数据均取自已发布资源而非新采集对话缺失或不可用的音频在标注与评测前已被移除。

下表汇总了银标与金标在 3 个来源上的数量分布与句内基频起伏。银标由 Gemini-2.5-Pro 生成金标由 3 位研究者独立标注基频起伏以金标在前、银标在后的形式报告单位为 Hz 总量合计为 5,436 轮银标与 1,007 轮金标来源构成直接影响后续的稳健性分析。

| Statistic | Anno-MI | MESC | AvaMERG |
| --- | --- | --- | --- |
| Silver | 3,858 | 733 | 845 |
| Gold | 627 | 132 | 248 |
| σF0 (Hz) | 69.9 (57.9) | 47.7 (37.9) | 39.7 (42.8) |

表中银标在 Anno-MI、MESC 与 AvaMERG 上分别为 3,858 轮、733 轮与 845 轮金标分别为 627 轮、132 轮与 248 轮 Anno-MI 为主要对话来源。句内基频标准差在 Anno-MI 上为 69.9 Hz 金标对应银标为 57.9 Hz MESC 为 47.7 Hz 对应 37.9 Hz AvaMERG 为 39.7 Hz 对应 42.8 Hz 自然对话的韵律起伏明显高于合成语音这与真实、剧本与合成的自然度排序一致也为声音维度的难度差异埋下伏笔。

#### 对话长度与上下文供给

对话轮数差异决定了模型实际能看到的上下文信息量。下表列出 3 个来源的平均轮数、中位数与范围平均与中位数保留一位小数范围保留原始区间写法。评测时提供目标回应周围的局部文本上下文而打分焦点始终为倾听者回应本身长程咨询与短程合成形成极端对比。

| Dataset | Mean Turns | Median | Range |
| --- | --- | --- | --- |
| AvaMERG | 1.18 | 1 | 1–3 |
| AnnoMI | 79.05 | 50 | 7–598 |
| MESC | 152.9 | 158.5 | 134–170 |

表中 AvaMERG 平均 1.18 轮中位数为 1 范围为 1–3 属于短促交换。AnnoMI 平均 79.05 轮中位数为 50 范围为 7–598 属于长程咨询。MESC 平均 152.9 轮中位数为 158.5 范围为 134–170 属于篇幅稳定的剧本治疗。由于整体数据以共情为导向而非类别均衡后续用预测分布、条件混淆与分歧分析来避免被多数类主导的误读发布时也将提供样本标识与过滤元数据以支持复现。

### 三人标注与分歧保留如何支撑模糊感知评测

#### 一致性系数的维度分化

金标子集包含 1,007 轮口语对话回应每轮在 6 个维度上接受 3 位具有情感计算与对话研究经验者的独立判断对应 18,126 个人次维度判断与 6,042 个多数投票标签。为兼顾可比性 6 个维度共用 0 到 2 分 3 级量表二分类难以区分中间或模糊行为过细划分则超出可靠分辨能力。多数投票作为汇总比较的参照个体分歧被完整保留并划分为 4 种情形包括完全一致、相邻分歧、极化分歧与无共识以便区分边界不确定与实质解读差异。

下表展示 3 对标注者之间的二次加权一致性缩写与原文一致行覆盖 6 个维度列覆盖 3 对组合。该系数对相邻误差的惩罚轻于远距离误差适合有序量表的可靠性观察声音维度与对话维度的高低分化在表中清晰呈现。

| Dim. | R1–R2 | R1–R3 | R2–R3 |
| --- | --- | --- | --- |
| VW | 0.330 | 0.656 | 0.512 |
| PG | 0.380 | 0.645 | 0.466 |
| PA | 0.435 | 0.587 | 0.653 |
| ER | 0.670 | 0.836 | 0.757 |
| EX | 0.761 | 0.870 | 0.840 |
| INT | 0.662 | 0.791 | 0.791 |

表中声音温暖在 3 对组合上为 0.330、0.656 与 0.512 感知真诚为 0.380、0.645 与 0.466 韵律贴合为 0.435、0.587 与 0.653。对话侧情绪反应为 0.670、0.836 与 0.757 探问为 0.761、0.870 与 0.840 理解为 0.662、0.791 与 0.791 对话维度的两两一致性系统性高于声音维度。人类宽松一致性在所有维度上均超过 90% 说明多数分歧发生在相邻等级之间。维度间斯皮尔曼相关显示声音维度间为 0.46 到 0.58 的中度相关声音与对话之间为 -0.18 到 0.32 的较弱关联表明维度相关但不冗余。

#### 评分分布的偏态来源

金标子集的人工评分分布呈现明显的维度偏态。下面的分组柱状图按 0 分到 2 分展示 3 位标注者的计数横轴为分数纵轴为计数蓝色、橙色与绿色分别对应 3 位标注者。声音维度与对话维度的峰位差异以及三者在各分数段的走向为理解类别不均衡提供了直观依据。

[![原论文 Figure 2：Distribution of human ratings in the gold subset of BAEmpEval across the six empathy dimensions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-2.png)

*论文图 2：金标子集中六个维度三位标注者 0 到 2 分计数分布的维度偏态（原论文 Figure 2）。*

图中 6 个并列面板前 3 个声音面板的计数集中在 1 分与 2 分例如首面板 0 分仅约 40 到 140 轮 1 分约 490 到 590 轮 2 分约 380 到 400 轮第二面板 2 分高达约 500 到 690 轮。后 3 个对话面板的计数集中在 0 分例如第四面板 0 分超过 700 轮 1 分约 180 到 210 轮 2 分不足 100 轮第五面板 0 分约 510 到 530 轮第六面板 0 分约 570 到 610 轮并在 2 分处有约 250 到 330 轮的次高峰。这种偏态反映了自然交互中强支持行为相对稀少也解释了为何必须结合分布与条件分析来解读准确率。

### 主评测为何显示跨维度不均衡与向高分偏移

#### 严格与宽松准确率的联合解读

评测覆盖 7 个近期大音频语言模型包括 Qwen-3-Omni-Flash、Qwen-2.5-Omni、Qwen-2-Audio-Instruct、Audio-Flamingo-3、Music-Flamingo、GPT-4o-Audio-Preview 与 Gemini-2.5-Pro 兼顾专有与开放权重体系。所有模型采用零样本方式与统一提示逐维度请求 0 到 2 分温度设为 0 失败时用同一提示重跑过滤空预测后保留 929 轮。预测以多数投票标签为参照同时报告严格准确率与宽松准确率并配有 1000 次重采样的自助区间以多数类与集中预测为公平性核查重点。

下表复刻原表全部行列行覆盖 7 个模型与人类留一法一致性列覆盖 6 个维度的严格命中与宽松邻近两类准确率。原表标题注明以多数投票为参照并以百分比形式汇总严格指完全命中多数投票宽松指误差在 1 分以内。为保留原列名表头沿用原文英文维度与 E 与 W1 缩写中文含义在此段说明不在表头另加中文或括号单位。

| Model | Emotion E | Emotion W1 | Exploration E | Exploration W1 | Interpretation E | Interpretation W1 | Genuine E | Genuine W1 | Prosody E | Prosody W1 | Warmth E | Warmth W1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AudioFlamingo | 72.8 | 91.6 | 52.1 | 81.3 | 53.3 | 67.2 | 56.9 | 86.3 | 41.1 | 87.6 | 36.3 | 88.1 |
| Gemini-2.5-Pro | 87.3 | 98.4 | 87.5 | 98.2 | 83.7 | 94.7 | 80.0 | 98.5 | 75.5 | 97.1 | 79.3 | 98.4 |
| GPT4o | 57.1 | 93.5 | 38.7 | 80.0 | 39.2 | 72.1 | 51.3 | 95.0 | 38.9 | 91.0 | 46.3 | 93.5 |
| MusicFlamingo | 73.7 | 95.8 | 69.9 | 96.0 | 70.8 | 92.2 | 27.4 | 81.9 | 82.1 | 99.0 | 24.8 | 77.0 |
| Qwen2.5 | 33.6 | 81.4 | 49.8 | 86.7 | 44.6 | 77.5 | 53.0 | 95.2 | 30.3 | 84.2 | 62.8 | 95.5 |
| Qwen2-Audio | 22.1 | 98.9 | 20.2 | 98.4 | 17.2 | 98.3 | 0.9 | 99.9 | 1.1 | 99.0 | 0.3 | 99.8 |
| Qwen3.0 | 50.5 | 86.0 | 49.7 | 81.6 | 42.3 | 68.6 | 47.0 | 89.7 | 39.4 | 88.7 | 53.8 | 89.9 |
| Human | 84.5 | 98.5 | 83.2 | 98.3 | 80.5 | 93.7 | 68.3 | 98.2 | 71.8 | 96.8 | 68.7 | 97.3 |

表中 Gemini-2.5-Pro 在 6 个维度上的严格准确率为 87.3、87.5、83.7、80.0、75.5 与 79.3 对应 75.5% 到 87.5% 的范围宽松准确率为 98.4、98.2、94.7、98.5、97.1 与 98.4 对应 94.7% 到 98.5% 的范围数值上超过人类留一法一致性的 84.5、83.2、80.5、68.3、71.8 与 68.7。但因模型对照多数投票而人类对照留一法原文解读为与聚合参照的强贴合而非超人感知。Qwen2-Audio 严格准确率仅为 22.1、20.2、17.2、0.9、1.1 与 0.3 宽松却高达 98.9、98.4、98.3、99.9、99.0 与 99.8 说明宽松指标在集中下依然偏高。MusicFlamingo 在韵律贴合上达 82.1 但在真诚与温暖上仅为 27.4 与 24.8 呈现明显的维度偏科。

#### 预测分布暴露的校准偏差

预测分布揭示了宽松准确率偏高的机制。下面的分组柱状图按模型展示 6 个维度上 0 分、1 分与 2 分的原始计数横轴为 6 个维度纵轴为原始计数蓝色、橙色与绿色分别对应 0 分、1 分与 2 分。不同面板之间颜色构成的差异为判断集中现象提供了依据。

[![原论文 Figure 4：Models prediction distribution on six empathy dimensions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-4.png)

*论文图 4：七个模型在六个维度上 0 分 1 分 2 分预测计数的分布对比与集中现象（原论文 Figure 4）。*

图中共有 7 个并列面板每个面板横轴为情绪反应、探问、理解、真诚、韵律与温暖纵轴为 0 到 800 以上的原始计数。其中一个面板在 6 个维度上均为绿色高柱几乎全部预测为 2 分对应 Qwen2-Audio 的系统性高分偏好。相比之下 Gemini-2.5-Pro 与 GPT-4o-Audio-Preview 在不同维度上同时使用 3 种颜色分布随维度变化。结合混淆分析仅 GPT-4o-Audio-Preview 在人类为 0 分时仍能较多使用低分区多数模型在人类为 0 分时仍有超过 80% 的样本被判为 2 分这正是严格准确率低而宽松准确率高的直接来源。

### 标注分歧与合成语音如何改变模型排序

#### 分歧程度与准确率的对应关系

金标中 66.1% 为完全一致 28.9% 为相邻分歧仅 3.4% 为极化分歧另有 1.6% 无共识三者相加与无共识合计为 100.0%。分维度看声音温暖、真诚与韵律的完全一致率为 53.4%、54.7% 与 59.4% 低于情绪反应、探问与理解的 78.7%、76.7% 与 74.1% 相邻分歧则反向更高。由于极化样本占比很小相关趋势宜作诊断性解读而非严格单调断言。来源对比上 AvaMERG 的合成语音为检验自然度敏感性提供了对照提示方式与校准的探索则检验了格式失效的影响。

下面的折线图按完全一致、相邻分歧与极化分歧三档展示 6 个维度上的严格与宽松准确率变化。上行为严格准确率下行为宽松准确率横轴为分歧程度纵轴为准确率 7 条折线对应 7 个模型。共识样本最高、极化样本下降的总体趋势与个别逆势曲线在图中可以对照。

[![原论文 Figure 3：Models prediction trends across 3 ambiguity situation on six empathy dimensions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/11197bfc156a/figure-3.png)

*论文图 3：三档标注分歧下六个维度严格与宽松准确率的变化趋势与例外（原论文 Figure 3）。*

图中上排 6 个面板纵轴为 0 到 80 的严格准确率下排 6 个面板纵轴为 0 到 100 的宽松准确率横轴均为完全一致、相邻分歧与极化分歧。绿色代表的 Gemini-2.5-Pro 在多数面板中处于高位且从完全一致到相邻分歧多呈下降在声音维度上尤为清晰。宽松准确率在完全一致与相邻分歧之间较为平稳符合相邻分歧多为边界不确定的判断到极化分歧则在多数模型与维度上明显走低。但并非全部单调例如紫色代表的 Qwen-2-Audio-Instruct 在个别面板中从完全一致到相邻分歧有所上升红色代表的 Music-Flamingo 也有局部逆势因此不宜表述为全部更高或全面领先。

#### 合成语音与提示方式的稳健性

跨来源雷达对比显示 Gemini-2.5-Pro 在 Anno-MI、MESC 与 AvaMERG 上最为稳定其余系统来源差异更大。在合成语音上与内容相关的情绪反应保持相对稳健而声音温暖与感知真诚相对自然或剧本语音下降更多说明显性支持内容仍可识别但与自然度相关的声音品质对生成特性更敏感。提示方式上合并一次输出 6 维与逐维单独输出的差异在多数维度上较小仅在情绪反应上对 Qwen 系列影响较明显。校准器将 Mistral-7B-Instruct-v0.3 在 5,436 轮银标上微调后验证准确率超过 95% 前后趋势基本不变主要起到格式归一与样本挽回作用。

### 在什么前提与代价下可以使用这套多维评测

这套评测的结论成立需要若干前提。语料为英语口语维度与模型行为未必跨语言、文化与对话规范迁移多语言与跨文化验证仍待补充。声音维度是感知性关系构念而非孤立声学基元会同时受到用词、说话者特征、录音条件、自然度与上下文的影响分析显示维度可分但不主张因果分离单个声学因素。金标由 3 位研究者标注虽对应 18,126 个人次判断并保留分歧模式仍无法完整刻画主观感知的总体分布更大更多样化的标注群体仍是后续工作。

复现层面需要区分三件事。代码与标注分别按 MIT 与知识共享署名 4.0 发布作者资源当前可用公开仓库提供评测代码、来源标识与过滤元数据。源音频与转写不重新分发沿用原数据集的获取条件。评测使用官方接口或本地部署检查点版本为截至 2026 年 5 月 25 日的最新版本温度为 0 其余参数沿用原文默认。金标 1,007 轮为主要依据银标 5,436 轮作为可扩展的初始层适合先机器标注再人工校对不宜直接替代金标。

结合代价与收益选型时可以对照以下分工。关注整体贴合的团队需要同时查看严格准确率、预测分布与条件混淆部署涉及合成语音的团队需要单独检验声音维度的下降用于标注或对比的团队需要保留分歧档位并统一格式。以下 3 条分别对应这 3 种情形。

- 若关注声音安慰的整体贴合优先联合查看严格准确率、预测分布与条件混淆避免被 98% 到 100% 的宽松准确率误导集中到高分的模型即使宽松很高也不代表可辨等级。
- 若部署涉及合成语音需单独检验声音温暖与感知真诚在合成条件下的下降幅度文本策略侧的稳健不能直接外推到声音侧。
- 若用于自动标注或系统对比建议保留分歧档位分别报告并在附录校准流程中统一格式以减少提示敏感带来的样本损失。

共情回应判断是模糊敏感的多维感知任务而非单一整体分数可以概括。人类分歧多发生在相邻等级之间极化解读相对稀少模型失误既来自校准偏差也来自真实感知模糊。该框架为多模态对话系统的评测提供了可复现的起点但不应用于诊断个体、评估治疗师或做出临床决策任何超出研究评测的使用都需要领域验证与人工监督。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率特征维度与码率等信号规格主评测输入为前文文本上下文加倾听者文本与倾听者音频说话者上下文仅以文本提供附录另有说话者音频与多轮条件的探索
- **训练与评测数据**：训练与评测使用 Anno-MI 与 MESC 与 AvaMERG 三类已发布对话银标 5,436 轮由 Gemini-2.5-Pro 生成金标 1,007 轮由三位研究者独立标注对应 18,126 个人次维度判断与 6,042 个多数投票标签语种为英语
- **算力与训练耗时**：原文未披露 GPU 型号与数量等硬件配置评测使用官方接口或本地部署检查点模型版本为截至 2026 年 5 月 25 日的最新版本推理温度设为 0 其余参数采用原文默认配置
- **核心超参数与配置**：零样本提示要求对六个维度输出 0 到 2 分失败时用同一提示重跑过滤空预测后保留 929 轮校准器在 5,436 轮银标上微调 Mistral-7B-Instruct-v0.3 验证集准确率超过 95% 其余超参沿用原文默认
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量等开销仅报告 1,000 次重采样的自助法 95% 置信区间实际运行策略为逐维度单独打分以保证格式有效性合并输出则偶发空值
- **开源产物与协议状态**：作者资源当前可用代码与标注分别按 MIT 与知识共享署名 4.0 发布公开仓库提供评测代码来源标识与过滤元数据源音频与转写不重新分发并沿用原数据集获取条件
- **附录与补充材料要点**：附录包含完整评分细则与提示模板标注一致性与维度相关性混淆矩阵与声学分布三例定性诊断以及推理对齐校准与多轮说话者音频和少样本等探索性消融明确合成语音伪影与三人标注覆盖不足等失效模式

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.121`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.121/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.121.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.121`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建5436银标与1007金标三源对照基准，保留三人分歧四类形态做歧义感知评估。

- 核心优势：覆盖7个LALM零样本评测，报告精确匹配与容差指标并以分布和混淆矩阵联合解读。

- 核心优势：发布基准标注、来源标识与评测代码及提示模板，仓库经验证可访问支持重建。

- 主要短板：银标生成者Gemini-2.5-Pro同时作为被评最强模型，存在标注与评测循环放大风险。

- 主要短板：金标仅3名研究者且仅英语口语对话，未覆盖多说话人建模与跨语言文化泛化。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
