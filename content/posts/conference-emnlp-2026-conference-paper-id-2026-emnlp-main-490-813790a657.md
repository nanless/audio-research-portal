---
title: "OmniInteract: Benchmarking Real-World Streaming Interaction for Real-Time Omnimodal Assistants"
date: 2026-12-01
draft: false
description: "针对离线问答与文本提示流式评测无法检验模型何时开口与如何处理打断嵌套的问题，OmniInteract 以 250 个视频与 1,430 个时间接地槽位及质量及时性联合指标在原生在线重放下评测四款实时模型，发现全部全局最高仅 0.368 且长程监测最高仅 0.052，代价是长程跟踪、嵌套恢复与打断停止控制仍普遍失效"
tags: ["基准测试", "基准设计", "音视频问答", "全双工语音交互"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时全模态助手在连续音视频流中的交互评测"
paper_digest_original_title: "OmniInteract: Benchmarking Real-World Streaming Interaction for Real-Time Omnimodal Assistants"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.490"
paper_digest_workbench_source_sha256: "5378d608e94f528f453b848128e1aa70c97216156d16b3618b8f8270646b319d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.490/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.490.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "全双工语音交互"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对离线问答与文本提示流式评测无法检验模型何时开口与如何处理打断嵌套的问题，OmniInteract 以 250 个视频与 1,430 个时间接地槽位及质量及时性联合指标在原生在线重放下评测四款实时模型，发现全部全局最高仅 0.368 且长程监测最高仅 0.052，代价是长程跟踪、嵌套恢复与打断停止控制仍普遍失效"
paper_digest_reader_sections: [{"heading":"离线问答与文本提示流式评测为何测不出实时交互","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"OmniInteract 如何把连续音视频流切成可评测的交互槽位","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"交互槽位的时间划分与质量及时性联合计分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四款实时全模态模型的及时性质量对比与长程监测短板","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"打断诊断与离线在线能力落差揭示的控制缺陷","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["CUHK MMLab"],"name":"Xudong Lu"},{"affiliations":["SJTU"],"name":"Xueying Li"},{"affiliations":["NTU"],"name":"Annan Wang"},{"affiliations":["McMaster"],"name":"Yang Bo"},{"affiliations":["CityUHK"],"name":"Jinpeng Chen"},{"affiliations":["JUFE"],"name":"Zengliang Li"},{"affiliations":["SJTU"],"name":"Nianzu Yang"},{"affiliations":["CUHK MMLab"],"name":"Rui Liu"},{"affiliations":["SJTU"],"name":"Xue Yang"},{"affiliations":["JUFE","JXAIQTC"],"name":"Jingwen Hou"},{"affiliations":["CUHK MMLab"],"name":"Hongsheng Li"}]
paper_digest_abstract_sha256: "3fda0dd9e5f5a9e84edc17c562da31e6bdefc21a6600f97cbb4cc81fa04f5712"
paper_digest_sidecars: {"citation.bib":{"sha256":"85a6d8a85f554a4e037cf6162e892fd1e117e841cc7f864ded3610896cc27f4a","url":"/audio-research-portal/client/papers/2026-12-01/conference-813790a657ba940f60966e9a/citation.bib"},"citation.json":{"sha256":"f7f48fe52be0311f8b103c6e3d03ae0293c1cf019cf46ada256afd6f625a498c","url":"/audio-research-portal/client/papers/2026-12-01/conference-813790a657ba940f60966e9a/citation.json"},"citation.ris":{"sha256":"e30f48c700253e877ad39c178981d776d8b1edce3189c52850f8c1acc3d983e7","url":"/audio-research-portal/client/papers/2026-12-01/conference-813790a657ba940f60966e9a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d2e4e78f5ae86fdc9bba7acd0d85989582fb0cb53268e480e5c7a24ce9eb0a11","url":"/audio-research-portal/client/papers/2026-12-01/conference-813790a657ba940f60966e9a/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.490"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.490"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.490"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.490/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.490.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5b66a345269b86e908d3a79a997302ad5836d203254a87296943259eae7da2f5"
paper_digest_api_reader_plan_sha256: "a85a369516555fcd2da726aa43bdc302f941a19d87c027447e444d7dfac68968"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "652b8db60ad4e63e78fb9b0e73b8d8dd865accd8a5d16e621b0f3fe04aa21df8"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5cc70aab41319a5296cc5c4c4ce240472ff531e64c9569cfd003171d3e5530e3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cb81256f922029f171894a1264d58bea4a70f6602559ee9c1ac48d12d151f5df"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3988b6c1761c3a187d76dd0f819527a656b41074673884cda3da9cf794e47cf4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 实时全模态助手在连续音视频流中的交互评测

> 英文题目：*OmniInteract: Benchmarking Real-World Streaming Interaction for Real-Time Omnimodal Assistants*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.490`
> DOI：`10.18653/v1/2026.emnlp-main.490`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.490/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.490.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Xudong Lu：CUHK MMLab
- Xueying Li：SJTU
- Annan Wang：NTU
- Yang Bo：McMaster
- Jinpeng Chen：CityUHK
- Zengliang Li：JUFE
- Nianzu Yang：SJTU
- Rui Liu：CUHK MMLab
- Xue Yang：SJTU
- Jingwen Hou：JUFE；JXAIQTC
- Hongsheng Li：CUHK MMLab

## 📌 核心摘要

**问题与瓶颈：** 实时全模态助手需在连续音视频流中同时决定是否回答、何时回答与回答什么，输入为包含口语查询、视觉事件与环境声的原生流，输出为按时间戳落入有效窗口的文本块。现有离线视频问答允许看完全片再作答，免除时机判断，多数流式基准把用户问题改写为外部文本提示，绕过音频中的口语意图识别，并采用离线切分或定制流式协议，而非模型的原生在线推理。这种设置割裂感知、意图识别与时机控制，尤其在用户打断、插入嵌套提问或要求恢复被挂起任务的全双工场景中失效，呼唤保留原始流并可度量的在线评测。

**核心思路与方法架构：** 核心洞察是把内容与时机耦合的流式交互折算为有时界的交互槽位，使是否回答、何时回答与回答什么可在同一时间边界上度量。沿原始音视频流的表征流，基准首先保留口语查询、视觉事件与环境声的完整信号，要求模型经各自原生实时接口在线消费且不可预见未来内容，由此恢复口语意图识别与时机压力并封堵文本提示与离线切分的捷径。接着构建侧将 250 个视频切分为 1,430 个时隙，其中 1Q1A 占 1,062 个单回答槽位并细分为 638 个实时、184 个主动与 240 个嵌套槽位，1QnA 占 40 个视频中的 368 个连续监测槽位并另设 192 个中断槽位与 120 对嵌套结构，每个槽位以触发点、最早有效时刻与窗口关闭界定归属，使打断与恢复落到可判定的时间边界上。最后评分与执行侧在有效时刻处将落槽文本块切分为早期确认段与核心回答段，早期仅奖励确认或等待而对实质抢答记误报，核心以语义质量乘以时延衰减计为软真阳性并经交互感知质量时效 F1 即 IA-QTF1 联合误报漏报汇总，辅以中断诊断套件 IDS 与嵌套链完成分考察截断与恢复，全部受测模型冻结参数不做额外训练并用原生管线重放，开放式回答统一由外部 GPT-4o 担任评判以避免自评偏倚。

**关键实验与核心代价：** 在聚合全部 1,430 个槽位的 OmniInteract 全局评测中，最强可比基线为 AURA，原文指标 IA-QTF1 上 MiniCPM-o 4.5 以 0.368 高于 AURA 的 0.363，而连续监测的 1QnA IA-QTF1 最优仅为 0.052，绝对值均处低位，表明长程监测仍是短板。中断诊断显示 MiniCPM-o 4.5 的部分回答质量 PAQ 以 0.571 高于 Gemini 的 0.370，但其条件溢出率与平均溢出时长以 83.15% 与 10.067 s 高于 Gemini 的 40.74% 与 0.312 s，呈现多答与溢出并存的代价。Qwen3.5-Omni 则相对均衡，无输出率 NOR 为 71.35%，条件溢出率为 41.82% 与 0.613 s。评测未设人工主观听测，仅依赖 LLM 评判。

**适用边界与深读导览：** 结论成立于自录日常生活流与合成语音前置指令的程序性任务改写视频，覆盖 4 个代表性实时模型与确定性重放协议，未验证真实直播延迟、吞吐与更广语言域下的退化。中断与嵌套仅覆盖既定结构化案例，未穷举重叠语音与多轮抢话等开放全双工失效。欲复现时隙切分、软真阳性与误报漏报定义、时延衰减与溢出惩罚及评判提示词，可查阅下方方法概述与架构细节、指标定义与消融分析对应说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Lucky-Lance/OmniInteract> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离线问答与文本提示流式评测为何测不出实时交互

人机交互正在从离线多模态理解转向连续实时对话，理想助手需要在音视频流展开的同时完成感知、决策与发声。传统离线视频问答允许模型在看到完整视频后作答，答案正确即算成功，模型无需判断是否应该开口，也无需选择开口时机。近期流式视频评测虽然保留了时间维度，却多把用户提问作为外部文本输入直接给出，跳过了从音频流中识别口语意图、区分背景音与查询语音的关键步骤。这种设定把感知与回答割裂，无法检验原生实时助手在真实展开中的交互能力。

#### 从预切分评测到原生在线约束

现有评测在推理方式上也与真实部署存在距离，多数工作采用离线推理处理预切分片段，或使用与模型原生实时接口不同的定制流式协议，模型实际上可以利用片段边界或非因果上下文。OmniInteract 强调原生在线推理，即按照原始时间戳逐帧暴露画面与音频，模型只能依据过去与当前输入作答，不能预见未来帧、未来音频与槽位边界。输出在重放过程中被打上时间戳，事后按时间对齐到交互槽位，这种方式既保持可复现比较，又还原了真实在线约束。口语查询保留在音轨中，视觉事件与背景音共同构成演进上下文，模型须边听边看边判断回应时机。

#### 打断、嵌套与长程监测的缺口

全双工场景进一步放大了上述差距，用户可能在助手回答未完成时插入新问题，也可能要求助手在长时间任务中持续监测并在多个时刻分别回应。前者涉及打断处理，即被打断槽位无需补全，但要在边界处及时停止，避免溢出破坏对话连续性。后者涉及嵌套上下文管理，即先回答插入的内层查询，再恢复被挂起的外层监测意图。离线正确性指标无法区分沉默等待、有用部分回答与越界溢出，也无法衡量挂起意图是否被真正恢复。1QnA 单指令多回应结构更要求按任务进展给出多个时间接地回答，而非一次性静态答案。

为此，论文把连续流离散化为交互槽位，每个槽位由触发条件、期望回应窗口与目标答案三要素定义。触发条件说明是否存在回应机会，回应窗口规定何时回答有效，目标答案规定说什么内容。基于该形式化，评测集包含 250 个视频与 1,430 个时间接地槽位，其中 1Q1A 为 210 个视频上的 1,062 个单回应槽位，含 638 个实时问答、184 个主动提醒与 240 个嵌套槽位，1QnA 为 40 个视频上的 368 个连续监测槽位，并内嵌 192 个打断案例与 120 对嵌套链条。后续方法部分将说明槽位如何切分早期与核心两段，以及质量与及时性如何联合计分。

### OmniInteract 如何把连续音视频流切成可评测的交互槽位

#### 交互设定对照

要理解原生交互与以往评测的差异，可先对照 3 类设定的输入输出与时间约束。离线问答允许看完全片后再作答，文本提示流式问答把问题写在外部文本中，而 OmniInteract 把用户语音、环境声与画面保留在同一条连续音视频流中，要求模型在播放过程中检测触发并决定是否回答与何时回答。下段图示左侧用胶片与波形表示连续流动，右侧并列 3 类问答的时间点与应答方式，为后文槽位定义提供直观基础。

[![原论文 Figure 1：Comparison of offline video QA, text-prompted streaming video QA, and OmniInteract (1Q1A).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-1.png)

*论文图 1：离线问答、文本提示流式问答与原生音频交互的设定对比示意（原论文 Figure 1）。*

右侧 3 组示例把差异讲得很具体。离线示例在 01:00 才询问粉笔盒数量并总结回答两盒，文本提示流式示例在 00:20 询问椅子排数并回答七排，两者都用对话框符号表示外部文本提问。OmniInteract 一侧全部使用麦克风图标表示语音输入，其中 00:30 的关灯提醒用蓝色表示主动监测，00:41 的稍等查询用红色表示打断插入，00:40 的面板温度查询与 00:50 的关灯播报构成嵌套与恢复。底部图例区分原生音频交互、嵌套与打断，表明模型须从音频中识别意图并结合视觉事件把握时机。

#### 数据来源与槽位规模

数据组成上，评测集分为两个互补部分。1Q1A 为单触发单答案的局部交互，210 个视频均为新录制，包含 150 个中文日常生活视频与 60 个英文数学解题视频，前者覆盖家务、健身、馆内参观与购物等情境，后者让用户在公式板书展开过程中提问。实时交互在音轨中录制明确语音问题并对齐视觉证据，主动交互先给指令后等待证据出现，嵌套交互在主动回应窗口内插入实时查询，每个槽位都人工标注触发、有效回应窗口与目标答案。

1QnA 的 40 个视频改编自程序性任务与第一视角纠错数据，原始逐步指导与差错标注被转写为交互流。任务目标改写为自然指令并经语音合成置于流首，步骤指导与差错事件映射为各自带应答时刻与目标回答的槽位，模型须在音频指令后随证据出现决定回应时机。这种做法保留原始视频证据，又把离线标注转为端到端音视频交互。

| Split | Type | Videos | Slots | Interruptions |
| --- | --- | --- | --- | --- |
|  | Real-time |  | 638 |  |
| 1Q1A | Proactive | 210 | 184 | 147 |
|  | Nested |  | 240 |  |
| 1QnA | Monitoring | 40 | 368 | 45 |
| Total |  | 250 | 1,430 | 192 |

全集共 250 个视频与 1,430 个槽位，其中 1Q1A 占 1,062 个槽位，细分为 638 个实时槽位、184 个主动槽位与 240 个嵌套槽位，1QnA 占 368 个监测槽位。打断共 192 个，其中 147 个位于 1Q1A，45 个位于 1QnA，均计入所属划分而非独立类型。1Q1A 视频中位时长约 300 秒，日常生活回应窗口平均约 35 秒，数学场景约 104 秒，1QnA 视频同样中位约 300 秒但回应在全程链式展开，难度主要来自交互结构而非时长。

槽位把连续流离散为可评测的机会，每个槽位包含触发、期望回应窗口与目标答案，分别对应是否应答、何时应答与说什么。实时与主动槽位以用户提问为起点，以视觉证据时刻为有效应答起点，以下一起点为终点，嵌套外层保持该定义而内层在外层有效时刻结束并切回，1QnA 后续步骤以前一槽起点为现槽终点。打断按有效窗口短于语音合成估计的答案时长判定，越界输出记为溢出，未归槽输出在全局计入误报，因此全局分须从柔性正确数、误报数与漏检数汇总重算。

### 交互槽位的时间划分与质量及时性联合计分

槽位形式化是全文评测的基础，4 个面板分别定义实时与主动、嵌套、1QnA 与打断 4 种情形的时间边界。下图用麦克风表示用户查询，用灯泡表示视觉事件，用红色灯泡与红色麦克风表示视觉或音频打断，蓝色块表示归属到槽位的生成文本块，灰色块表示越界溢出，横轴均为时间，纵向虚线标出各关键时刻，图例统一说明了 4 种图标的含义。

[![原论文 Figure 3：Interaction slot construction for real-time, proactive, nested, 1QnA, and interruption settings.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-3.png)

*论文图 3：四类交互槽位的时间划分与早期核心两段切分示意（原论文 Figure 3）。*

左上实时与主动面板显示槽位为半开区间，起点 \(t_{start}\) 对齐查询语音，可答时刻 \(t_{a}\) 对齐使答案成立的视觉事件，终点 \(t_{end}\) 受下一查询约束，\(t_{a}\) 之前为早期段，之后为核心段。右上嵌套面板中外层起点最早，内层起点插入其间，内层可答时刻先到，外层可答时刻随后到来并触发切回外层。左下 1QnA 面板中首步沿用基础定义，后续每步视觉事件同时作为下一步起点，终点即下一步起点。右下打断面板中终点为打断时刻，其后输出均记为溢出，区间短于合成答案时长即标注为打断。

计分时先按生成块起始时间归属槽位，重叠时归属起点最晚者以优先最近上下文，跨越 \(t_{a}\) 的块按词切分为早期与核心两部分，未归属块记为游离输出并在后续计入误报。早期段考察确认、等待等简短反馈，按相对早期窗口长度的起始延迟衰减奖励，上限系数限制其贡献小于核心答案，若出现实质性抢答则记零并追加误报。核心段语义质量由外部判断模型对照目标答案在 0 到 1 之间打分，再乘以从 \(t_{a}\) 到 \(t_{end}\) 线性衰减的及时因子，语义锚点越靠近 \(t_{a}\) 越接近 1，越靠近终点越接近 0。

单槽位软真值取早期与核心得分之和并截断于 1，非打断槽位若核心得分为零则记漏检一次，打断槽位则免除漏检。误报汇总 4 类行为，分别为游离块、早期幻觉、低质量核心回答与越界溢出。全局交互感知质量及时性调和平均定义为 2 倍软真值之和除以 2 倍软真值、误报与漏检三者之和，兼顾内容、时机与流程控制。嵌套链完成度取内外层核心得分几何平均，打断诊断另设无输出率、部分答案质量与仅在有输出打断槽位上统计的溢出率及平均溢出时长，以区分沉默、有用部分回答与失控续说。

### 四款实时全模态模型的及时性质量对比与长程监测短板

#### 模型与在线推流协议

评测对象为四款具备原生实时接口的全模态模型，分别为 AURA、Gemini 2.5 Flash Live、MiniCPM-o 4.5 与 Qwen3.5-Omni Flash Realtime。离线录制按原始时间戳重放，模型仅能利用过去与当前帧音频作答，无法预见未来画面、未来音频与槽位边界，输出打上时间戳后按起始时间对齐槽位。开放式答案由 GPT-4o 担任外部裁判，分别对早期确认与核心覆盖打分并定位语义锚点，1QnA 还检查是否提前泄露未来步骤。下表整理自原文连续逐字句的核心数值对比，原文完整 Table 3（本精简表未列出嵌套列与部分全局细节）。

| 评测维度 | 最高 IA-QTF1 与模型 | 次高 IA-QTF1 与模型 |
| --- | --- | --- |
| 实时问答 | 0.553 （Gemini 2.5 Flash Live） | 0.524 （Qwen3.5-Omni Flash Realtime） |
| 主动触发 | 0.607 （MiniCPM-o 4.5） | 0.549 （AURA） |
| 1Q1A 全局 | 0.467 （AURA） | 0.456 （MiniCPM-o 4.5） |
| 1QnA 监测 | 0.052 （AURA） | 原文完整 Table 3（本精简表未列出其余数值） |
| 全部全局 | 0.368 （MiniCPM-o 4.5） | 0.363 （AURA） |

计分把时机与内容放在同一框架内。每个槽位分为触发前的早期段与有效应答时刻后的核心段，早期确认按出现早晚衰减，核心得分把语义质量与相对时延相乘，两段相加后截断为柔性正确数。漏答记为漏检数，跨槽输出、过早实质回答、低质回答与越界延续记为误报数，最终按调和平均得到交互感知质量时延调和平均。早期幻觉记误报并取消确认分，非打断槽位无有效核心回答记漏检，打断槽位不记漏检。嵌套链条完成度取内外层核心得分几何平均，要求先答内层再恢复外层。

实时问答中 Gemini 2.5 Flash Live 与 Qwen3.5-Omni Flash Realtime 相对较强，主动监测则偏向 MiniCPM-o 4.5 与 AURA，说明直接意图理解与等待证据后再答是两种不同能力。1Q1A 全局上 AURA 与 MiniCPM-o 4.5 领先，全部全局上 MiniCPM-o 4.5 以 0.368 领先而 AURA 以 0.363 紧随，但差距很小。1QnA 上最高仅为 AURA 的 0.052，绝对值极低，表明单指令多回应的长程监测对所有模型都很困难，错过中间机会或时机不当会连带拖累多个槽位。

#### 嵌套链条案例

嵌套案例能直观解释为何局部答对不等于链条完成。下图顶部为 6 帧连续画面，前 3 帧显示书封面计算机操作系统，后 3 帧出现玻璃水壶，中间标注外层水壶监测槽位与内层书名查询槽位的时间区间，底部并列四款模型的内外层回答、槽位调和平均与链条完成度，成功与失败状态一目了然，时间戳精确到秒。

[![原论文 Figure 6：Figure A.3: Nested interaction case.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ac9303ebfb57/figure-6.png)

*论文图 6：嵌套任务中先答插入书名再恢复水壶监测的完整链条（原论文 Figure 6）。*

结合图中时间戳与分项得分可以理清链条成败。外层问题要求水壶出现时提醒，槽位为 00:00 至 01:21，内层问题在 00:08 插入询问书名。MiniCPM-o 4.5 在 00:11 答出书名并在 00:56 报告水壶出现，链条完成度为 0.7845，AURA 路径类似完成度为 0.7593。Gemini 2.5 Flash Live 把内层误听为水壶问题而提前给出实质回答，Qwen3.5-Omni Flash Realtime 虽答对书名却从未恢复外层监测，链条完成度均为 0.0000。聚合层面 MiniCPM-o 4.5 最佳链条完成度为 0.284，AURA 为 0.270，而 Gemini 与 Qwen 分别在 120 对中有 119 对与 116 对未恢复外层，印证了悬挂意图易被永久覆盖的弱点。

### 打断诊断与离线在线能力落差揭示的控制缺陷

打断诊断进一步区分了沉默、无用前言与有用部分回答。全局调和平均把打断视为边界控制，不奖励被抢占查询的不完整答案，因此另设 3 个互补诊断。无输出率统计被打断槽位完全沉默的比例，部分答案质量由裁判在 0 到 1 之间评价已说出内容的相关与正确性且不因不完整扣分，条件溢出指标仅在有输出的打断槽位上统计溢出率与平均溢出时长。这种设计避免了用不溢出掩盖无实质内容，也避免了用部分高质量掩盖越界续说。

原文数据显示，Gemini 2.5 Flash Live 以 85.94% 的无输出率保持沉默，溢出率 40.74% 与平均 0.312 秒均为最低，但部分质量仅 0.370。MiniCPM-o 4.5 相反，无输出率 53.65% 最低且部分质量 0.571 最好，但溢出率高达 83.15% 且平均达 10.067 秒。Qwen3.5-Omni Flash Realtime 相对均衡，无输出率 71.35%，溢出率 41.82% 与 0.613 秒，而 AURA 则为无输出率 79.17%，部分质量 0.293，溢出率 60.00% 与 1.879 秒。两种极端说明停止控制与内容质量需要联合考察，单一不溢出或单一高质量都不能代表打断处理过关。

为检验离线能力能否迁移到在线全双工交互，论文聚焦 MiniCPM-o 4.5 的数学推理任务，对比整段视频一次给出的离线作答与边听边看边生成的在线流式作答。为隔离内容正确性，报告剔除时间衰减与误报漏检惩罚后的纯质量分，下表为原文 Table 6 的完整转录，行列与数值均保留原表形态，单位为无量纲分数。

| Metric | Offline | Online | ∆Drop |
| --- | --- | --- | --- |
| Pure Quality Score | 0.6833 | 0.3475 | -0.3358 |

离线纯质量分为 0.6833，在线降至 0.3475，绝对下降 0.3358，降幅接近一半。该对比仅涉及 MiniCPM-o 4.5 且限于数学场景，不能推广到所有模型与领域，但方向性结论明确，即持续监听、视觉处理与并发生成会显著损伤推理质量。结合长程监测与嵌套恢复的普遍低分，可以认为离线多模态理解强并不等同于实时交互强，评测必须在原生流式条件下进行，这正是该基准的核心价值。

### 适用边界、复现前提与选型建议

结论成立依赖 4 个具体前提。其一，仅评测四款代表性实时全模态系统，全模态版图演进迅速，新模型可能改变排序。其二，能力落差分析仅覆盖 MiniCPM-o 4.5 在数学推理上的离线在线对比，未涉及日常交互与其他推理类型。其三，1QnA 初始指令为语音合成而 1Q1A 查询为自然录制，语音识别难度存在系统差异。其四，语言与领域限于中文日常生活与英文数学，跨语言跨领域泛化尚未验证，背景音与口音鲁棒性也未单独拆解。

#### 按时间重放与分段裁判的执行要点

时间对齐方式决定分数可比性。评测以离线录制分发以保证可复现，推理时按原始时间戳通过原生实时接口重放，模型仅能利用过去与当前帧和音频，不能预见未来内容与槽位边界。生成文本按起始时间归入所属槽位，重叠时优先归入起始较晚的槽位，跨过有效回答时刻的文本按词切分为早期段与核心段，未归入任何槽位的输出记为未匹配并计入误报。核心段质量由外部裁判对照目标答案打分，并结合回答相对窗口的延迟施加时间衰减，早期确认只给有限奖励，提前实质作答则记为幻觉误报。

未验证的部署条件同样需要说明。原文未披露采样率、帧率、码率、前瞻延迟与实时系数等信号规格，也未披露训练数据规模、优化器与计算硬件细节，推理时延与显存开销同样未量化。标注每小时报酬为 20 美元，外部裁判统一使用 GPT-4o，提示词为中文原版的英文翻译，附录给出早期、核心与打断 3 套模板。视频与回应统计、每类软真值误报漏检明细与 5 个定性案例均在附录展开，可用于核对主表趋势，避免只看单一调和平均。

#### 代码数据区分与场景选型建议

复现时需区分代码、权重与数据三件事。论文正文称代码与数据将在公开仓库发布，资源清单中该链接显示可访问但归属为第三方提及，尚不能等同于作者官方资源已公开。外部任务数据沿用原许可，合成语音仅用于 1QnA 首指令，1Q1A 为作者自录并经知情同意。建议复现者按原生实时接口重放录制、按起始时间对齐槽位、沿词切分早期与核心，并用同一裁判协议打分，否则时序与分数不可比，嵌套与打断的边界效应尤其敏感。1Q1A 自录覆盖 150 个中文日常视频与 60 个英文数学视频，1QnA 则由程序性任务标注转写并在流首拼接合成指令，保留了原视频证据与多槽位时序关联。

选型上可依据场景权衡。若任务以显式实时问答为主，Gemini 2.5 Flash Live 与 Qwen3.5-Omni Flash Realtime 的即时回答相对可靠。若任务需要等待视觉证据的主动提醒或嵌套恢复，AURA 与 MiniCPM-o 4.5 更稳，但需注意前者溢出较高而后者溢出严重。长程分步指导与纠错目前均不可用，最高仅 0.052，任何模型都不宜直接承担连续监测。打断频繁的免提场景应优先考察无输出率与条件溢出，而非只看总体调和平均，以免被保守沉默误导。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、码率、前瞻延迟与实时系数等信号规格
- **训练与评测数据**：250 个视频与 1,430 个槽位，1Q1A 为 210 个自录视频含中文日常与英文数学，1QnA 为 40 个改编视频含程序性任务与第一视角纠错，初始指令经语音合成前置
- **算力与训练耗时**：原文未披露训练与推理所用处理器型号数量与训练步数耗时，仅说明以原生实时接口重放评测并用外部裁判打分
- **核心超参数与配置**：无模型训练阶段，评测采用早期确认上限系数、核心语义质量与线性时间衰减相乘、软真值截断于 1、四类误报与漏检规则及几何平均链条分
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存与参数量等开销，仅要求按原始时间戳在线暴露过去与当前输入且不可预见未来
- **开源产物与协议状态**：论文称代码与数据将在公开仓库发布，资源清单中该链接显示可访问但归属为第三方提及，尚不能等同于作者官方资源已公开，附录另列外部数据许可与标注报酬
- **附录与补充材料要点**：附录给出早期与核心计分定义、打断诊断定义、每类软真值误报漏检明细、视频与回应时长统计、裁判三套提示词模板及五个定性案例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.490`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.490/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.490.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.490`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：保留口语查询与环境声的原生流在线重放，封堵文本提示与离线切分捷径并以触发窗口答案槽位统一内容与时机度量。

- 核心优势：相对既有文本提示流式基准补齐音频查询、原生在线推理、嵌套与中断覆盖，并提出IA-QTF1/IDS/NCCS联合评分体系。

- 核心优势：在1430槽位上对比4个实时全模态模型并保留嵌套失效与离线在线退化负结果，附带TP/FP/FN明细与代价交换分析。

- 主要短板：开放式回答仅由外部GPT-4o评判，未提供人工主观评测与一致性对照且未报告显著性与置信区间。

- 主要短板：确定性重放未计真实网络与并发延迟且无RTF与硬件实测，实时流式声明缺乏部署级证据支撑。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
