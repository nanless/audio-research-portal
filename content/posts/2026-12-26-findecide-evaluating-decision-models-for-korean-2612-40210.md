---
title: "FinDecide: Evaluating Decision Models for Korean Financial AI Services"
date: 2026-12-26
draft: false
tags: [语音属性识别, 基准设计, 基准测试, 模型比较, 零样本]
categories: [论文速递]
description: "FinDecide 用 12 个数据集和统一选项接口零样本比较决策模型、大语言模型与护栏模型，发现前者在文本任务上能以较低时延接近专有模型，但在韩语金融知识、音频置信判断和概率校准上仍有明显边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40210"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "韩语金融决策模型评测：文本、图像与语音置信判断的零样本证据"
paper_digest_original_title: "FinDecide: Evaluating Decision Models for Korean Financial AI Services"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40210v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40210v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40210v1.pdf"
paper_digest_version_manifest_sha256: "6980a9bdc26f8f3e23b303ae3144fdb54a5f88612785cb78f5d62f7e8ff389c1"
paper_digest_primary_task: "语音属性识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"setting","id":"setting.zero-shot","label":"零样本"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "FinDecide 用 12 个数据集和统一选项接口零样本比较决策模型、大语言模型与护栏模型，发现前者在文本任务上能以较低时延接近专有模型，但在韩语金融知识、音频置信判断和概率校准上仍有明显边界。"
paper_digest_reader_sections: [{"heading":"韩语金融场景为何需要结构化决策评测","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多来源数据如何改写成统一选项任务","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"决策接口、语音输入与统计口径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本接近顶级大模型，语音置信判断受类别偏斜牵制","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"不平衡标签、护栏分工与概率校准的补充检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"零样本结论的适用边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mirae Kim"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Seonghun Jeong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Youngjun Kwak"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Youngjun Jo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hyunchul Ahn"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Seulgi Choi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Daehee Han"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hyunkyu Kim"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mansik Kim"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Subin Kim"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yejin Lee"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yunseung Lee"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Juyoung Oh"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jongseok Park"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junoh Park"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hyunseo Shin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jungmin Son"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yeeun Yoo"}]
paper_digest_abstract_sha256: "8eeb1948bf7dd0f8a34974f57ae83ff4260b4006e3ac1dacfa849abeb4c0cdba"
paper_digest_sidecars: {"citation.bib":{"sha256":"fe285c9fd520e578c29ecd32c4f445f26995a567ea513bacf7f3529458f9ff42","url":"/audio-research-portal/client/papers/2026-12-26/2612-40210/citation.bib"},"citation.json":{"sha256":"b97ecdd3f86ee230add0d7a7fb139e1fb3aeff9ad8787fc4586df0cc53200409","url":"/audio-research-portal/client/papers/2026-12-26/2612-40210/citation.json"},"citation.ris":{"sha256":"b62b20687a7d23e22d12364172b53611e4ca06412633969c5f28cd163a16eefc","url":"/audio-research-portal/client/papers/2026-12-26/2612-40210/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9e7f4d0e08f4f69f7a5de8fb5f7937bf54137f7c7104c76752666420e3b66f8c","url":"/audio-research-portal/client/papers/2026-12-26/2612-40210/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9ad81b30b41dbf318e77503e0c408c5976e19ddf1c0ef7a1e3708d316231d87c"
paper_digest_api_reader_plan_sha256: "6b33ca3cb75d29b4e9eb66694c062a69b265bf2ad51874abc2c2d722d385e99d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fc50f841511503f3d05ee16983383d966ddf282034acb43e41946ae39098dff5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "88e593387cbb796a1fc6e31bbcacd26faa03df421f810e9b51d5b6f1f881b5bb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bfe53cb0f5f749fc870cb5616baac901a9ae95e0796e7793ac795904838c9ec6"
paper_digest_api_reader_author_count: 18
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d32caad84c0fedc90bff080e97d1874113ad47a2689730672f27fc03db793023"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 韩语金融决策模型评测：文本、图像与语音置信判断的零样本证据

> 英文题目：*[FinDecide: Evaluating Decision Models for Korean Financial AI Services](https://arxiv.org/abs/2612.40210v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.3/10 | 实验充分 6.6/10 | 清晰度 5.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Mirae Kim：机构信息未能从 arXiv PDF 文本可靠映射
- Seonghun Jeong：机构信息未能从 arXiv PDF 文本可靠映射
- Youngjun Kwak：机构信息未能从 arXiv PDF 文本可靠映射
- Youngjun Jo：机构信息未能从 arXiv PDF 文本可靠映射
- Hyunchul Ahn：机构信息未能从 arXiv PDF 文本可靠映射
- Seulgi Choi：机构信息未能从 arXiv PDF 文本可靠映射
- Daehee Han：机构信息未能从 arXiv PDF 文本可靠映射
- Hyunkyu Kim：机构信息未能从 arXiv PDF 文本可靠映射
- Mansik Kim：机构信息未能从 arXiv PDF 文本可靠映射
- Subin Kim：机构信息未能从 arXiv PDF 文本可靠映射
- Yejin Lee：机构信息未能从 arXiv PDF 文本可靠映射
- Yunseung Lee：机构信息未能从 arXiv PDF 文本可靠映射
- Juyoung Oh：机构信息未能从 arXiv PDF 文本可靠映射
- Jongseok Park：机构信息未能从 arXiv PDF 文本可靠映射
- Junoh Park：机构信息未能从 arXiv PDF 文本可靠映射
- Hyunseo Shin：机构信息未能从 arXiv PDF 文本可靠映射
- Jungmin Son：机构信息未能从 arXiv PDF 文本可靠映射
- Yeeun Yoo：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 决策模型以预设选项及概率返回结构化判断，被视为比自由生成文本的 LLM 更快、更易控制的候选方案，但其在韩国金融服务中的适用任务、韩语专化收益、概率可信度和多模态能力仍缺少统一核验。FinDecide 面向韩语或英语的金融消息、银行问答、检索证据、图像请求及电话会议语音，要求模型输出安全、可靠性、金融知识或语音信心等离散判断。

**核心思路与方法架构：** 论文汇总 12 个数据集，其中 8 个来自 KakaoBank FTL，另有 KoEVD、KOCOH、KFinEval 和 Banking77-ko 四个外部韩语数据集，并将其组织为 21 个任务—语言设置。BankMathBench 与 KoBankIR 分别由数值推理和银行文档检索用途改造成错误检测、错误定位、相关性判断和信息充分性判断；K-FinHallu 同时评测幻觉检测和六类幻觉分类。主评测统一使用 `choice` 题型，在目标任务上不训练或微调模型，比较决策模型、LLM、图像模型、音频模型及护栏模型。每次请求由任务指令、一个待判断实例和候选标签组成，模型选择标签后再与参考标签计分。

**关键实验与核心代价：** 在存在韩语版本时优先使用韩语版本的 13 个文本任务上，strands-decider-31B 与 KnowLine-31B 的平均准确率均为 84.8%，Claude Opus 5 为 85.8%；strands-decider-31B 的宏平均 F1 为 82.2%，Claude Opus 5 为 84.1%。逐任务比较两组最佳模型时，决策模型在 5 项胜、1 项平、7 项负，差距为 -3.1 至 +6.7 个百分点，说明不存在全面占优的单一模型。图像任务 FENCE 上，Gemini Decision 2 为 98.2%，Claude Opus 5 为 99.2%；音频信心分类 DualEvasion 中，所有模型准确率均低于 78.6% 的多数类基线，Decibel 的宏平均 F1 为 60.7%，高于 GPT-Audio 的 58.5%。五个输入安全设置上，torchcast-31B、Claude Opus 5 与 genguard-1.0-light 的平均准确率分别为 84.6%、84.5% 和 84.4%，单实例时延分别为 0.117 s、0.725 s 和 0.045 s。概率分析显示，KoEVD 的任务平均期望校准误差（ECE，置信度与经验准确率的差距，越低越好）最高，为 0.189；高准确率也不必然带来更低 ECE。

**适用边界与深读导览：** 结论仅适用于零样本设定，图像和音频各只有一个数据集，不能外推到更广的金融多模态任务。开源模型在 4 块 NVIDIA GeForce RTX 5090 GPU 上本地运行，闭源模型经 API 调用且时延包含网络开销；多数音频 LLM 的分数取自既有工作且未测时延。K-FinHallu 的长输入是否造成低准确率仍待调查，概率评测中的温度缩放又在同一评估集上设置并有利于基座 LLM。深读应重点核对 Solar Decide 仅对 12 个任务取均值、准确率与宏平均 F1 的差异、图像与音频任务的标签分布，以及 Table 14 与主表准确率口径不完全一致之处。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/kakaobank/FENCE> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/datasets/neuralfoundry-coder/banking77-ko> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 韩语金融场景为何需要结构化决策评测

FinDecide 所评测的决策模型，接受输入后直接返回预设标签或选项及其概率分布，与大语言模型生成自由文本的路线形成对照。论文关注这类结构化接口在诈骗短信识别、检索结果是否足够、数值解答是否出错等高频且边界清楚任务上的速度与适用性。问题在于，这些能力在韩语金融服务中的实际水平缺少系统证据。

评测覆盖多种输入：韩语短信、用户查询、对话历史、检索文档、数学解答过程、文本与图像配对以及高管回答录音，都被改写成固定选项判断；输出为标签、选项分布及可附带的概率。检索质量部分包含相关性判断与信息充分性判断，分别检查单篇文档与查询的相关程度、以及一组文档能否支持回答；最终答复仍由后续对话或检索增强生成系统产生。

与语音方向最直接相关的是 DualEvasion 的音频子任务。财报电话会议中，分析师提问、高管回答；数据给出 505 组问答的对齐文本与录音，由金融专家在两个相互分开的维度标注：回答在文本上是否回避问题，以及高管的说话声听起来是否自信。文本子任务进入主文本评测；音频子任务只输入高管回答的录音，要求依据音调、语速、迟疑和表达方式判断“自信” 或“不自信”，并明确以声音信号为评价对象。这里的说话人角色是提问的分析师与被听辨的高管，任务目标落在回答的语调表现上。

主要统计障碍有三类。多任务标签不平衡，例如音频置信任务的“自信” 占 78.6%，只看准确率会奖励始终预测多数类的模型，宏平均 F1 才能反映少数类表现。长上下文与领域知识会改变难度，K-FinHallu 的中位输入长度约为 4,700 个词元，而论文称其他多数任务低于 650 个词元；韩语金融知识题也更看重领域积累。准确率与概率质量需要分开评估：概率若用于决定是否转人工或进一步核验，还要检查校准。论文因此分别报告准确率、宏平均 F1、单条时延和概率校准，并据此形成结论。

### 多来源数据如何改写成统一选项任务

评测设计从 12 个数据集出发：8 个由 KakaoBank 金融科技实验室构建，4 个为外部公开韩语数据；按用途分为安全、可靠性、模态泛化、通用安全与金融理解。存在官方测试集或评测集时便使用官方划分；双语任务分别评测语言版本，得到 21 个任务—语言设置；主评测在韩语版本可用时采用韩语。FTL 的八套数据集中在 2024—2026 年形成，安全、可靠性、模态泛化这三个分组属于本次评测的组织方式，数据集原初用途另见原文说明。

有两处改写直接影响标签含义。BankMathBench 原为银行计算题与逐步解答，作者先用大语言模型复核原解答，再保留或修改最终答案、替换为错误推理过程，或两者同时修改；原任务由此变成二选一的错误检测和四分类的错误定位，后者区分两者都对、只有答案对、只有推理对、两者都错。KoBankIR 原为 815 个查询、1,974 个文档片段的检索基准，作者把查询与随机抽取的无关文档配成相关性判断样本；构造信息不足样本时，从具有多个相关文档的查询中删去 1 个或 2 个相关文档，并保证至少保留 1 个相关文档。K-FinHallu 则保留多轮对话历史、当前问题、检索文档与候选回答，分别判断是否幻觉及属于六类中的哪一类。

统一请求由任务指令、待判断输入和候选标签及说明组成；下表保留原文对首个任务的行，用来核对请求如何装配。

| Task | Instruction | Choices |
| --- | --- | --- |
| KorSmishing | Determine whether the given text message is a smishing message that | normal, smishing |
| Smishing detection | induces financial fraud or a normal message.‡ |  |

表中任务名与说明因原排版折成两行，连读即 KorSmishing 的诈骗短信识别任务，候选为正常与诈骗两类。其余任务沿用同一结构，但 KFinEval 的五个选项随题目给出，Banking77-ko 要给出 77 个意图中的一个；论文按各自类别口径报告。

接口选择上，原文列出二值命题、预设选项选择和有序等级评分等问法；FinDecide 全部采用从预设选项中选择的题型，连本来是二值的任务也作为两个选项处理，理由是不同问法会改变模型表现。大语言模型若未按格式输出，计分前由另一个大语言模型提取选项；专有模型在安全任务中拒答时，按预测“不安全” 处理。这套规则会影响准确率，尤其是拒答边界，复现时需保留。

评测采用零样本设置，FinDecide 数据用于测试，训练阶段沿用各模型既有版本。开放权重模型在 4 块 NVIDIA GeForce RTX 5090 GPU 上本地运行，专有模型通过应用程序接口（API）调用，因此后者的单条时延含网络开销。支持关闭推理的模型均关闭，大语言模型输出限制为 1,024 个词元；Mistral 5 Nano 的推理始终开启，只能采用其最低推理强度，原文提示其时延会高于其他大语言模型。论文预试验发现开启推理会慢数倍到数十倍，这一取舍界定了时延比较的配置。

### 决策接口、语音输入与统计口径

决策任务把每个输入映射为有限候选上的概率分布。4 种 BankMath 错误定位与 6 种幻觉类型属于多分类，相关性与安全判断是二分类，Banking77-ko 有 77 个意图；决策模型直接返回一个选项，概率可一起用于校准分析。对音频置信任务，候选只有“自信” 和“不自信”，而且输入只含高管回答录音。数据由专家标注与模型输出接受人工听测属于两个环节：论文报告模型对既有标签的准确率与宏平均 F1，人工听音实验或 MOS（平均意见分）未出现在报告中。

这篇论文的任务定位在决策模型评测，原文未给出声学编码器或语音生成模型报告，也未给出端到端波形张量流。就 DualEvasion 录音而言，采样率、位深、声道数、帧长、帧移、码率、编码格式、增益归一化或降噪前端均未披露，模型内部如何把波形变成帧级表征同样未给出。因此原文不支持写出一个 1 秒音频的帧数与隐藏层维度，也无法据此判断是否流式、需要多大前瞻窗口或缓存；单条时延只是推理计时。可确认的是输入对象、标签含义、专家标注来源，以及模型只依据声音、回答文本不参与这一子任务的约束。

准确率是预测正确的样本占全部样本的比例；宏平均 F1 是先对每一类算 F1，再对各类做不加权平均。该均值按类别等权，与按样本量合并后计算 F1 的做法不同。论文表中的任务平均值同样取可用任务准确率的不加权平均，而非按各数据集大小加权合并。例如 Banking77-ko 有 3,076 条，KFinEval 只有 100 条，但二者在任务平均中权重相同；Solar Decide 因 77 个意图超过其 26 个选项上限而在 Banking77-ko 缺席，其任务平均只覆盖 12 个任务，与其他覆盖 13 个任务的平均值需分列。

概率分析使用期望校准误差（ECE）衡量置信度与经验准确率的差距，并以 Brier 分数和负对数似然（NLL）衡量总体概率质量；三者均为越低越好。ECE 低只提供一个信号，概率可用性还要结合 Brier、NLL 以及任务难度。单条时延定义为每实例平均耗时，与整批吞吐和音频前瞻延迟属于不同口径；原文未报告 RTF（实时因子）或 TTFA（首次音频响应时间），因此这里的语音判断时延只按推理计时理解。

### 文本接近顶级大模型，语音置信判断受类别偏斜牵制

结果在统一零样本协议下比较文本任务，并检查英韩版本与图像、音频输入。文本主表覆盖 18 个决策模型与 9 个大语言模型；模型组内平均值均按任务不加权。专有模型经 API、开放权重模型本地运行于 4 块 RTX 5090，个别模型保持最低推理强度，时延比较包含部署方式差异，解读时需区分模型计算与系统开销。

#### 文本任务的总量与逐任务差异

文本任务的总体取舍见准确率与单条时延散点：横轴向左更快，纵轴向上更准。图中省略平均准确率低于 60% 的 laya-multilingual 与 watt-flash-0.1；小标记表示总参数不超过 12B，大标记表示至少 27B，虚线轮廓表示未披露规模的专有模型，标记大小与推理成本需分开看。

![原论文 Figure 1：Accuracy–latency trade-off on FinDecide.](/audio-research-portal/images/papers/2612.40210/figure-1-f7c068293d7acc0a.png)

*论文图 1：文本任务平均准确率与单条时延散点，虚线连接帕累托前沿（原论文 Figure 1）。*

图 1 的帕累托前沿从左下延伸至右上：kanana-2-v-decide 位于左端、准确率较低，strands-decider-31B、karpo-31B、KnowLine-31B 与 Claude Opus 5 等聚集在较高准确率端。正文给出 strands-decider-31B 与 KnowLine-31B 的平均准确率均为 84.8%，Claude Opus 5 为 85.8%；前者在图中单条时延明显更靠左。该图只画文本任务准确率，双模态或校准误差另见相应分析，图中也未显示置信区间。

逐任务看，最优决策模型与最优大语言模型的赢家随任务变化；子图 (a) 用百分点给出两者最优准确率之差，正值偏向决策模型。子图 (b) 连接几个基座大语言模型与其衍生决策模型，虚线标出 Claude Opus 5 的 85.8% 平均准确率。

![原论文 Figure 2：Comparison of decision models and LLMs on text tasks.](/audio-research-portal/images/papers/2612.40210/figure-2-b57499daae8535c2.png)

*论文图 2：逐任务最优准确率差与基座模型到决策模型的准确率、时延变化（原论文 Figure 2）。*

子图 (a) 中，最大正差出现在 Banking77-ko，为 +6.7 个百分点，KoEVD 为 +4.4、KoBankIR 充分性为 +2.6；最大负差出现在 K-FinHallu 类型分类，为 −3.1，BankMathBench 定位为 −2.5。按逐任务最优模型汇总，决策模型在 5 项胜出、1 项持平、7 项落后，差值范围为 −3.1 到 +6.7 个百分点。子图 (b) 对应正文报告：与各自基座相比，图中开放权重决策模型平均准确率提高 0.6 到 8.9 个百分点，时延通常相近或更低；同一基座上的不同决策模型也有明显差异，例如 Qwen3.8-27B 上 pplx-decider 提高 7.5 个百分点，clef 提高 0.6 个百分点。

平均分接近，任务谱系仍有差异。决策模型在 BankMathBench 错误检测、KoBankIR 信息充分性和部分意图、文本任务上具备竞争力，但在需要韩语金融知识的 KFinEval 上，Gemini Decision 2 达到 86.0%，与几家专有及 Mistral 大模型的 86.0% 持平，多数决策模型落后；kanana-2-v-decide 与 hdatf-Decision-ko 这两个韩语专用模型也呈现任务相关差异。K-FinHallu 两类任务整体偏低，输入长度与失败的关系属于待查解释，论文将其列为可能因素。两个最高平均准确率模型各自只在 1 项任务上成为组内最优，说明需要按任务选型，总分适合作为概览。

#### 英韩对照与多模态任务

英韩对照汇总只纳入两种语言都评测过的模型，省略 laya-multilingual 与 watt-flash-0.1；差值为韩语准确率减英语准确率，并在四舍五入前计算。它考察语言版本变化，训练阶段仍为各自原设置。

| Task | Decision models Ko | Decision models En | Decision models ∆ | Ko | LLMs En | ∆ |
| --- | --- | --- | --- | --- | --- | --- |
| ExpGuardTest | 78.6 | 81.2 | −2.6 | 75.7 | 77.7 | −1.9 |
| BankMathBench (Det) | 92.5 | 92.1 | +0.3 | 89.3 | 89.6 | −0.3 |
| BankMathBench (Loc) | 65.8 | 65.6 | +0.2 | 63.6 | 66.2 | −2.6 |
| FENCE (Image) | 87.1 | 95.4 | −8.3 | 85.1 | 96.7 | −11.6 |

对照显示文本任务的语言差通常小于任务之间的难度差：ExpGuardTest 上决策模型韩语比英语低 2.6 个百分点，大语言模型低 1.9；两个 BankMathBench 任务上决策模型差值为 +0.3 与 +0.2。最大缺口出现在图像任务 FENCE，决策模型韩语 87.1%、英语 95.4%，差 −8.3 个百分点；大语言模型为 85.1% 对 96.7%，差 −11.6 个百分点。原文还指出，所有在 FENCE 上评测的模型包括韩语专用模型都在英语上更高，其他多模态任务是否同样如此仍需进一步评测。

图像与音频结果仍为零样本。FENCE 上，Gemini Decision 2 以 98.2% 接近 Claude Opus 5 的 99.2%；开放权重大语言模型 Gemma-4-12B-it 达到 91.4%，高于当时最快的决策模型 hdatf-Decision-ko 的 87.2%，单条时延还略低，分别为 0.124 s 与 0.139 s。图像任务中决策模型的优势比文本任务更依赖具体模型，开放权重决策模型也未体现一致时延优势。

音频 DualEvasion 的排名改用宏平均 F1，因为“自信” 类占 78.6%，多数类基线准确率为 78.6%、宏平均 F1 为 44.0%。Decibel 的宏平均 F1 为 60.7%，高于最好的音频大语言模型 GPT-Audio 的 58.5%，clef-omni 为 58.1%，与后者接近；这些模型的准确率仍全部低于 78.6% 的多数类基线，例如 Decibel 为 71.5%、GPT-Audio 为 68.4%，Voxtral-Small-24B 的准确率为 75.8%、宏平均 F1 为 51.2%。因此结论集中在少数类识别有相对收益，模型对高管自信程度的可靠判断仍需更多证据。音频大语言模型得分大多取自 Kim 等的工作，只有两个 Voxtral 模型由本文重跑，原文因此只给这两个音频大语言模型的时延，跨来源的准确率与运行条件需分别解读。

#### 安全任务与护栏模型的分工

安全输入分析汇总 5 个设置：ExpGuardTest 的韩语与英语、FinHarmBench 英语、KoEVD 与 KOCOH。子图 (a) 比较三类模型平均准确率和时延，子图 (b) 用雷达图比较各组最佳模型的任务级准确率；雷达轴从 60% 开始，面积差异会被放大，读图时需结合这一截断。

![原论文 Figure 3：Comparison with guardrail models.](/audio-research-portal/images/papers/2612.40210/figure-3-0abc1ff6900c7da3.png)

*论文图 3：安全输入任务上三类模型的准确率、时延与任务级雷达比较（原论文 Figure 3）。*

子图 (a) 与正文显示三组最佳平均值接近：torchcast-31B 为 84.6%，Claude Opus 5 为 84.5%，护栏模型 genguard-1.0-light 为 84.4%；时延分别为 0.117 s、0.725 s 与 0.045 s。给护栏模型附加任务专用策略后，平均准确率变化小于 0.5 个百分点，方向因任务而异。子图 (b) 显示分工差异：genguard-1.0-light 在 FinHarmBench 达 96.7%，在依赖上下文的 KOCOH 为 75.3%；torchcast-31B 与 Claude Opus 5 在 KOCOH 分别为 86.5% 与 92.2%。在有害回答检测上，护栏模型最好为 96.5%，高于最好决策模型的 93.7%。

错误类型解释平均分相同下的风险结构差异。除 laya 与 watt 外，决策模型平均把 1.3% 到 7.2% 的安全输入误报为不安全，漏掉 29.6% 到 50.2% 的不安全输入；部分护栏模型漏报降至 17.3% 到 20.7%，代价是把 11.6% 到 21.9% 的安全输入误报。pplx-decider 与 singguard-8b 准确率同为 82.3%，前者误报率 2.4%、漏报率 33.9%，后者为 11.6% 与 20.5%。若部署目标侧重减少金融风险漏报，二者在准确率相同的情况下仍需按错误代价选择。

### 不平衡标签、护栏分工与概率校准的补充检验

#### 不平衡任务中的宏平均与准确率

多数类会掩盖少数类表现，因此下表聚焦不平衡文本任务上的多数类基线，完整结果中的其他模型另见原表。多数类基线始终预测标签分布中的多数类，不参与模型排名。

| Model | Acc. | KoEVD F1 | Acc. | KOCOH F1 | BankMathBench Acc. | (Det) F1 | Acc. | K-FinHallu (Type) F1 | Acc. | KoBankIR (Suf) F1 | DualEvasion (Text)∗ Acc. | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Majority-class baseline | 68.6 | 40.7 | 74.5 | 42.7 | 72.6 | 42.1 | 50.0 | 11.1 | 69.2 | 40.9 | 73.1 | 42.2 |

基线的准确率看似较高，K-FinHallu 类型分类为 50.0%，宏平均 F1 只有 11.1%；KoEVD 为 68.6% 与 40.7%，BankMathBench 错误检测为 72.6% 与 42.1%。准确率会受大类样本数推高，多类或少数类稀少的任务尤其明显。原文指出，DualEvasion 文本任务上多数开放权重决策模型的准确率到宏平均 F1 会降约 10 到 18 个百分点，大语言模型降约 3 到 8 个百分点；最佳总体模型保持一致，组内最佳决策模型会在 K-FinHallu 类型分类和 DualEvasion 文本任务上改变。

#### 概率校准与温度缩放

概率校准把“选对标签” 与“给出概率的可信度” 分开。下图每个点是一个任务，先对各决策模型求平均准确率和平均 ECE，省略 laya 与 watt；横轴越向右越准确，纵轴越向上 ECE 越高、校准越差。

![原论文 Figure 4：Accuracy and calibration across FinDecide tasks.](/audio-research-portal/images/papers/2612.40210/figure-4-f0474cede80cb9ba.png)

*论文图 4：各任务平均准确率与期望校准误差散点，红色标出最高校准误差任务（原论文 Figure 4）。*

图 4 显示，高准确率任务通常伴随较低 ECE，个别任务例外。红色标出的 KoEVD 平均 ECE 最高，为 0.189，同时准确率高于若干任务。模型层面，KnowLine-31B 与 strands-decider-31B 同时具有最高平均准确率以及三项概率指标最低的两个平均值；反例也存在：BankMathBench 定位上，KnowLine-31B 的准确率为 85.3%，高于 pplx-decider 的 75.0%，但其 ECE 为 0.070，高于后者的 0.042。低 ECE 也需结合其他指标，watt-flash-0.1 的 ECE 为 0.092，准确率只有 46.6%，Brier 分数与 NLL 均为倒数第二。

温度缩放分析比较决策模型与其基座大语言模型在 KoEVD 和 BankMathBench 定位上的概率质量。为从基座大语言模型取得概率，原文把选项写成字母并让模型返回单个字母，再读取相应字母概率，所以其准确率可与主表不同；T 为最小化 NLL 后选出的温度。

| Model | T | Acc.↑ | KoEVD ECE↓ | Brier↓ | NLL↓ | T | BankMathBench (Loc) Acc.↑ | BankMathBench (Loc) ECE↓ | BankMathBench (Loc) Brier↓ | NLL↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Base LLM: Gemma-4-12B-it |  |  |  |  |  |  |  |  |  |  |
| Base LLM |  | 73.0 | 0.262 | 0.527 | 2.703 |  | 64.4 | 0.319 | 0.657 | 2.404 |
| Base LLM + TS | 10.9 | 73.0 | 0.096 | 0.349 | 0.522 | 4.7 | 64.4 | 0.138 | 0.493 | 0.972 |
| strands-decider-12B |  | 69.6 | 0.209 | 0.491 | 0.937 |  | 70.7 | 0.101 | 0.485 | 1.029 |
| Base LLM: Gemma-4-31B-it |  |  |  |  |  |  |  |  |  |  |
| Base LLM |  | 77.0 | 0.229 | 0.459 | 4.487 |  | 72.4 | 0.268 | 0.542 | 4.074 |
| Base LLM + TS | 16.9 | 77.0 | 0.154 | 0.332 | 0.505 | 7.8 | 72.4 | 0.049 | 0.432 | 0.854 |
| KnowLine-31B |  | 77.9 | 0.102 | 0.318 | 0.505 |  | 85.3 | 0.070 | 0.207 | 0.413 |
| strands-decider-31B |  | 73.2 | 0.198 | 0.446 | 0.940 |  | 78.5 | 0.087 | 0.321 | 0.555 |
| karpo-31B |  | 77.0 | 0.177 | 0.393 | 0.910 |  | 82.0 | 0.081 | 0.278 | 0.517 |
| torchcast-31B |  | 81.2 | 0.087 | 0.284 | 0.470 |  | 73.8 | 0.098 | 0.377 | 0.664 |
| Base LLM: Qwen3.5-9B |  |  |  |  |  |  |  |  |  |  |
| Base LLM |  | 66.0 | 0.231 | 0.524 | 0.952 |  | 56.7 | 0.072 | 0.645 | 1.304 |
| Base LLM + TS | 3.9 | 66.0 | 0.077 | 0.402 | 0.584 | 1.9 | 56.7 | 0.114 | 0.650 | 1.210 |
| clef-flash (9B) |  | 67.7 | 0.199 | 0.498 | 0.768 |  | 56.7 | 0.084 | 0.571 | 1.060 |
| Base LLM: Qwen3.8-27B |  |  |  |  |  |  |  |  |  |  |
| Base LLM |  | 70.8 | 0.175 | 0.413 | 0.683 |  | 52.7 | 0.310 | 0.777 | 1.493 |
| Base LLM + TS | 2.8 | 70.8 | 0.091 | 0.333 | 0.488 | 2.5 | 52.7 | 0.128 | 0.646 | 1.145 |
| clef (27B) |  | 64.2 | 0.248 | 0.551 | 0.885 |  | 59.3 | 0.183 | 0.608 | 1.083 |
| pplx-decider (27B) |  | 68.0 | 0.195 | 0.468 | 0.786 |  | 75.0 | 0.042 | 0.351 | 0.657 |

这张完整校准表还显示两个前提。第一，基座大语言模型的温度缩放 T 是在同一评测集上选的，因此属于偏向基座模型的设置；未给出 T 的空白项按原文保持空白。第二，原文正文称 8 个决策模型、2 个任务共 16 组比较中，决策模型在基座未缩放时有 13 组 ECE 更低，基座经温度缩放后剩 5 组；按校准表逐项比较 16 组数值得到 6 组决策模型更低，原文如此报告，存在字面算术出入，原文未解释。取 5 或 6，方向一致：专门训练能改善部分校准，温度缩放会明显缩小平均优势，精度与概率可靠性需在部署前分别核验。

### 零样本结论的适用边界与复现前提

综合证据，决策模型适合作为新任务的低时延起点，适合在边界清楚、需结构化输出且时延敏感的场景中作为初筛。文本任务上，最好决策模型的平均准确率与宏平均 F1 已接近最好专有模型，并在证据充分提供的错误检测、信息充分性或部分分类上胜出；韩语金融知识、长上下文、多模态稳定性与概率校准构成使用边界。护栏模型与决策模型在安全任务上形成分工：前者常更快并在若干金融风险上更强，后者在依赖上下文的仇恨言论等任务上表现更好，错误类型也有差异，选型需结合业务错误代价。

#### 结论的统计边界

结论限定在零样本评测，未针对这些任务进行再训练；图像与音频各只有 1 个数据集，音频只有二元且偏斜的置信标签，结论范围限于本次金融场景。结果表未报告置信区间、重复采样方差或显著性检验，小幅平均差适合按探索性观察理解。论文还报告 Jev 1.14.0 对相同输入偶尔返回不同决策，一致性尚未系统测量；金融系统部署前需把重复输入稳定性与错误率一并评测。

#### 音频与复现证据缺口

音频部署还受证据范围限制。论文未给出采样率、前端、编码、帧级输入、流式分块方式、前瞻窗口或 RTF；多数音频大语言模型的分数来自已有工作，只有两个 Voxtral 模型重跑并报告时延。因此目前结论限于：在这 505 组财报电话高管回答上，某些模型的宏平均 F1 略高；呼叫中心实时质检、低资源边缘推理以及跨口音、跨语种稳健性仍需另行验证。专家标注与模型输出的人工听测属于不同环节，原文未报告大规模人工听测，也未给出听测者一致性。

复现时需要分清三件事。论文没有给出统一的 FinDecide 评测代码包，也未发布由作者新训练的模型权重；被评开放权重模型需另行取得权重和推理配置，专有模型还需可用 API 与版本控制。数据方面，论文提到部分 FTL 数据集面向公开，并给出 FENCE、BankMathBench 与 Banking77-ko 等链接；这些数据集目前是否已公开可用、能否直接用于复现，尚待确认。FENCE 与 Banking77-ko 的第三方页面目前可以访问，该状态只说明相关页面存在，FTL 数据集整体是否公开可用仍待确认；论文列出的其他链接是否由作者持续提供，也待核实。音频预处理、模型版本变动、网络时延与随机性均会影响数值，表中的小数时延或个别分数差应按带条件的观测值理解，完整评测系统还需上述材料配套。

#### 分层选型与概率使用

实际选型按代价分层。目标是边界清楚、结构化输出且时延敏感的初筛时，在输入证据充分的前提下可先评估开放或专有决策模型；任务依赖最新金融知识、长文档或多轮检索结果时，专有大语言模型仍是较强对照；安全策略可以明确表述时，护栏模型在低时延与漏报控制上具有价值，并应按业务对误报和漏报的非对称代价设定阈值。任何依赖概率决定是否进一步核验的流程，都应在目标任务的标注集上同时查看准确率、宏平均 F1、ECE、Brier 与 NLL，并以重复输入测试一致性；平均准确率高时，概率可信度仍需单独验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、位深、声道数、帧长、帧移、码率、编码格式、增益或降噪前端，也未报告波形张量形状、前瞻窗口与 RTF；DualEvasion 音频输入为 505 组财报电话高管回答录音，要求只听声音而不判断回答内容，报告单条时延。
- **训练与评测数据**：无自行训练阶段，全部为零样本评测；使用 12 个数据集，其中 8 个由 KakaoBank 金融科技实验室构建、4 个来自外部，覆盖安全、可靠性、模态泛化、通用安全与金融理解，共 21 个任务—语言设置；DualEvasion 含 505 组对齐文本与音频。
- **算力与训练耗时**：开放权重模型在 4 块 NVIDIA GeForce RTX 5090 GPU 上本地推理，专有模型通过应用程序接口调用；无训练硬件与训练耗时披露；单条时延中的专有模型计时包含网络开销。
- **核心超参数与配置**：所有任务统一采用从预设选项中选择的题型；支持时关闭推理，Mistral 5 Nano 无法关闭并采用最低推理强度；大语言模型输出限制为 1,024 个词元；格式失败由大语言模型抽取选项；专有模型安全任务拒答按预测不安全处理；温度缩放只在对应分析中报告 T，原表未给值的项目不补默认温度。
- **推理速度与部署开销**：原文以准确率—单条时延图报告文本模型，未给整批吞吐；DualEvasion 中 clef-omni 为 0.208 s、Decibel 为 0.886 s、Gemini Decision 2 为 1.457 s，Voxtral-Mini 为 0.426 s、Voxtral-Small 为 1.184 s，其他外部音频大模型未测时延；未报告 RTF 或 TTFA。
- **开源产物与协议状态**：论文未提供统一的 FinDecide 评测代码包，也没有发布作者新训练的模型权重。论文说明部分 FTL 数据集面向公开，文中给出 FENCE、BankMathBench 的 GitHub 链接与 Banking77-ko 的 Hugging Face 链接；这些数据集是否已公开可用、能否直接用于复现，当前尚无法确认。FENCE 与 Banking77-ko 的第三方页面目前可以访问，但这不能确认作者数据集整体已公开可用，其他链接是否由作者持续提供也尚无法确认。开放权重模型权重仍需向各自发布方取得，专有模型仍需可用 API，这些条件不等于已有可直接运行的完整评测系统。
- **附录与补充材料要点**：附录 A 汇总 2026 年决策模型及其基座、模态、开放方式与输入价格；附录 B 给标签分布、输入长度、任务指令、选项和输入样例；附录 C 给不平衡文本任务的宏平均 F1；附录 D 给跨语言、护栏、错误类型、概率校准与温度缩放的逐模型结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.40210v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：覆盖 12 个数据集与 21 个任务—语言设置，统一采用 choice 零样本协议，并系统比较 20 个决策模型、多个 LLM 及护栏模型。

- 核心优势：同时报告准确率、宏平均 F1 与单实例时延，并在 DualEvasion 音频类别不平衡条件下明确按宏平均 F1 排序且保留多数类基线负结果。

- 核心优势：披露标签分布、输入长度、跨语言、五设置误报漏报与 ECE/Brier/NLL 概率校准分析，支持逐任务能力边界判断。

- 主要短板：未给出置信区间或重复运行统计，跨模型小幅差异及排名稳定性无法验证；温度缩放又直接在同一评测集拟合，存在乐观偏差。

- 主要短板：Table 14 与主表准确率口径不完全一致，K-FinHallu 长输入与任务难度同时变化且未建立因果解释。

- 主要短板：图像与音频各仅一个数据集，音频 LLM 多数结果取自既有工作且仅两个模型测时延，跨模态外推和速度比较受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
