---
title: "NextDuplex: A Three-Tier Benchmark for Real-World Chinese Contact-Center Voice Agents"
date: 2026-12-24
draft: false
tags: [全双工语音交互, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "NextDuplex 用 P1、P2、P3 三级评测把组件上限、固定前缀双轨重放和交互终态检查串起来，显示实时时延、不抢话率与工具可执行性会让系统排名倒置，代价是仍限普通话窄带电话、依赖自动判分且没有人工听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39541"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "NextDuplex：中文电话客服语音智能体的三级可诊断评测"
paper_digest_original_title: "NextDuplex: A Three-Tier Benchmark for Real-World Chinese Contact-Center Voice Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39541v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39541v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39541v1.pdf"
paper_digest_version_manifest_sha256: "71a05848a2e63775b860ae2d2e50cb1a32419b907f9cac87981f1a0226d8c05d"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "NextDuplex 用 P1、P2、P3 三级评测把组件上限、固定前缀双轨重放和交互终态检查串起来，显示实时时延、不抢话率与工具可执行性会让系统排名倒置，代价是仍限普通话窄带电话、依赖自动判分且没有人工听测。"
paper_digest_reader_sections: [{"heading":"单点准确率为何无法预测电话客服的整通成功率","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"P1、P2、P3 三级如何把组件上限接到受控交互终态","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 8 kHz 双轨输入到各层判定与统计口径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"P1 组件证据：声学、时序与文本任务的收益和例外","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"P2 与 P3 主结果：时延门槛如何倒置系统排名","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"受控压力变体与阈值诊断能隔离到哪一步","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、复现条件与尚未验证的部署能力","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"NextDuplex Team"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zheqian Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiaqiang Hong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhicheng Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinghua Jiang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanyang Jin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dongsen Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qing Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Sitao Tan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenye Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zetian Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xi Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Luyao Yin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yue Yuan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zheyu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wangda Zhu"}]
paper_digest_abstract_sha256: "4bcd817f3c1a32c88c2f3706efce6c37cecc791900240792845f4897d4f04a63"
paper_digest_sidecars: {"citation.bib":{"sha256":"577637229a68c0495abfb85fe3e7001f7b73239d6d408a5d375d4e7546855b95","url":"/audio-research-portal/client/papers/2026-12-24/2612-39541/citation.bib"},"citation.json":{"sha256":"d900b34d337f4b1dab633ac48209957047f1cba60472d591ce89a4802735fc23","url":"/audio-research-portal/client/papers/2026-12-24/2612-39541/citation.json"},"citation.ris":{"sha256":"9b69c8c6ce2a2ed02ebdb34b3c569bdd10ea421f1ef4c22007103f85a811f719","url":"/audio-research-portal/client/papers/2026-12-24/2612-39541/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"eb478a3af9aa1094bd88bac974ef1ed50a070448d90ff667572c9171595aa754","url":"/audio-research-portal/client/papers/2026-12-24/2612-39541/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2e467d4e7d08751ca4ea44ee6c12807712ad496bbb8901f408342b4206662b08"
paper_digest_api_reader_plan_sha256: "c3bf7806f5014c06420c64e22665352aa3b96f761b4a4eaf032263eec114adaf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4e66ea11b0a8fbe46a6bf3ea0471e390e43cf040aebf4e0d04efa40c6d91b888"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "59b5c6cf1d19751a3a2dbb9a7b612aecfb3950e72c492c9b6128ff2ab1941e47"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2857f6cd6989ade33dcf5d426cdbbc116acab4d808d3fe86d3057ee2652f0125"
paper_digest_api_reader_author_count: 16
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8c0b41e0352a942aa8d1d8252ed676a70861591fec36099305f901c43197a208"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 NextDuplex：中文电话客服语音智能体的三级可诊断评测

> 英文题目：*[NextDuplex: A Three-Tier Benchmark for Real-World Chinese Contact-Center Voice Agents](https://arxiv.org/abs/2612.39541v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.7/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.8/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10


## 👥 作者与机构

- NextDuplex Team：机构信息未能从 arXiv PDF 文本可靠映射
- Zheqian Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Jiaqiang Hong：机构信息未能从 arXiv PDF 文本可靠映射
- Zhicheng Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Xinghua Jiang：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanyang Jin：机构信息未能从 arXiv PDF 文本可靠映射
- Dongsen Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Qing Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Sitao Tan：机构信息未能从 arXiv PDF 文本可靠映射
- Chenye Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Zetian Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Xi Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Luyao Yin：机构信息未能从 arXiv PDF 文本可靠映射
- Yue Yuan：机构信息未能从 arXiv PDF 文本可靠映射
- Zheyu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Wangda Zhu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 中文电话客服语音代理在 8 kHz PSTN 的 300–3400 Hz 窄带链路中工作，原始通话夹有办公室或家庭背景人声、句中停顿、自我更正和重叠发言，同时受实时时延约束。只测目标说话人语音活动检测（VAD，判断哪段声音属于主叫）、自动语音识别（ASR，把话转成文字）等孤立模块，会漏掉跨模块的实时交互；完全自适应的多轮仿真又会在一个代理于 730 ms 数字停顿中抢话、另一个继续等待后马上分叉，使同一回合无法受控比较。论文因此同时追踪两类失败：模块上限不足，以及模块可用但流式衔接、工具副作用或状态核验失败。

**核心思路与方法架构：** NEXTDUPLEX 用同一窄带电话服务场景串起三层：P1 的 9 个单任务、5,000 余个测试实例；P2 的 300 条固定前缀、以代理首段输出音频帧为锚点的双轨探针；P3 的 120 个多轮回合，覆盖 5 个行业、6 类任务原型和 4 种压力变体。P1 分 6 个音频任务和 3 个文本任务；P2 分 Pause & Turn-End、Overlap & Barge-In、Tool & KB Grounding（工具与知识库接地）三个套件，统一采用 1.5 s 电话实时预算；P3 用 AgentView、UserSimView、ScorerView 三视图隔离被测代理、来电模拟器和状态核验器，并以 State、Safety、Stream、Speech 四门同时通过作为整通成功。P2 的联合通过要求代理不提前插话且 0 ≤ FTO ≤ 1.5 s，其中 FTO 为代理发声时刻减回合终点时刻，负值表示抢话；P3 的 Stream Gate 要求首段音频响应时间（TTFA ↓）不超过 1.5 s、连续空回合少于 2 个且无静默掉线挂机。P2 以锁定单一说话人的合成窄带探针固定上下文，P3 才启用累计插话会扣减耐心预算的反应式来电者和虚拟手机状态。作为诊断性基准，NEXTDUPLEX 不新增训练流程：P1 对 30+ 个组件模型做冻结对照，P2 锁定固定前缀回放，P3 以规则化四门核验整通，Oracle / 理论上限为 100%。

**关键实验与核心代价：** P1 中，在 257 通电话上，ZhiVita-VAD 帧 F1 为 86.1%，表列最高外部基线 nomo-pvad 为 59.3%，但 nomo-pvad 的召回率 86.9% 低于 FSMN-VAD 的 99.7%，后者的旁侧人声误报率达 49.2%。ASR 上 ZhiVita-ASR 的字符错误率（CER）为 12.31%，低于 Hy-ASR-3.0 的 12.52%，不过实体召回率为 73.45% 对 76.11%。回合与重叠任务显示速度和误停的取舍：任务 2.2 中 ZhiVita-INT 的 ROC-AUC 为 0.930、全目标检测时延中位数（P50）为 344.7 ms，P99-Turn-1-Mini 为 0.833 和 644.1 ms。P2 中，Pipecat+Qwen-Plus 在 Pause & Turn-End 上保持 HOLD-50 事件的比例为 98%，却只有 4.0% 联合通过；在 Overlap & Barge-In 上其平衡准确率为 83.0%，高于 ZhiVita-Pro 的 73.0%，但停止响应 P50 为 1039 ms。Qwen3.8-Flash-RT 与 Qwen3.5-Omni-RT 的停止响应 P50 分别为 352 ms 和 359 ms，却均有 78.0% 的误停率。

**适用边界与深读导览：** P3 的 1.5 s Stream Gate 会改变系统排序：Qwen-Audio-3.1-Flash-RT 的 State Gate 为 67.5%，为表内最高，但 Stream Gate 仅 45.8%，四门通过率为 26.7%；Pipecat+Qwen-Plus 的 State Gate 为 57.5%，却因 Stream Gate 8.3% 只有 0.8% 通过；ZhiVita-Pro 的四门通过率以 60.8% 最高，ZhiVita-Flash 为 52.5%。四个受控压力变体中，不耐烦版（V4）的四门通过率最低。另一项工具接地对照中，Pipecat+Qwen4-35B 的 Fact Recall 达 95.8%，却以 5.81 s 的 TTFA 中位数为代价。现有结论只覆盖中文、8 kHz 电话、单主叫与单代理的自动核验；P3 的来电统计来自 150 通真实呼叫，尚无人工听测、多语言或多人通话证据。UTMOSv2 的 2.97、2.99 等分数是预测器输出，并不构成主观自然度结论。深读时应重点核对 1.5 s 门槛如何反转排序、P2 如何消除对话分叉，以及知识库仅按 464 条库内正例、工具任务包含 78 个 no-op 回合等分母对指标的塑造。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/zhivita/NextDuplex> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/ZhiVita/NextDuplex> — 链接可访问（HTTP 200）；许可证：cc-by-nc-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单点准确率为何无法预测电话客服的整通成功率

真实的汉语电话客服包含窄带信道、背景人声、停顿和重叠话轮，远超安静房间里的单轮识别。原文以 8 kHz 公共交换电话网（PSTN）的 300–3400 Hz 窄带通话为例：来电者在报电话号码时停顿 730 ms，随后把车型从 New V7 更正为 Zhitu 300，并要求只通过短信发送规格书而拒绝直接预订；线路中还混入办公室或家庭的旁观者语音。来电者、客服智能体、旁观者和业务后端在同一时间轴上交错，任何时刻切错话轮或认错对象都会改变后续状态。

这个输入输出链同时包含波形、文本和外部动作。系统要听来电者与背景人声，输出语音、查询知识库、调用发短信或预订工具，并在通话后形成结构化表单与处置分类。级联系统先用独立的语音活动检测、话轮结束检测和自动语音识别，再把文字交给工具与知识库；端到端语音模型直接从音频生成响应；专用全双工系统把听、说和打断控制放进同一系统。原文指出，前一种提供可追踪的模块接口，错误也会沿链路传递；后一种便于整机反应，把失败归因到具体环节则更困难。

两种常见评测各有适用范围。孤立模块测试把同一段输入送给每个模型，提供了干净的对照；其覆盖范围限于单路离线片段，不断到达的双轨流式音频由专门套件承担。闭环多轮模拟更接近真实通话；两个系统一旦在 730 ms 停顿处分别选择和等待，后续对话立即分叉，相同话轮上的比较因此变得困难。固定轨迹回放能固定上下文，并发重叠则需另设注入机制。原文因此把问题定义为三个层次要同时可测：组件上限、固定前缀下的实时话轮决策，以及多轮结束后的数据库、手机与安全终态。

整通是否成功还取决于数字识别、停顿处插话、更正时停止、政策依据和工具授权等环节：漏听一个数字、停顿处提前插话、更正时不停说、说出无依据政策或调用未授权预订工具，都会落到同一个失败结果。后文的主线是看 3 级评测怎样把这些失败分开，并检验一个在离线模块上很强的组合在 1.5 s 实时约束下是否仍能通过状态、安全、流式与语音四道门。

### P1、P2、P3 三级如何把组件上限接到受控交互终态

#### 3 级任务与 P3 双面沙箱

P1 把九项组件任务放在同一普通话电话客服语境中，共 5,085 个测试实例：六项音频任务是目标说话人语音活动检测（VAD）、自动语音识别（ASR）、话轮结束检测（EOT）、重叠打断、听者反馈和语音知识库（KB）检索，三项文本任务是工具调用、表单抽取与通话后处置分类。级联系统从 P1 一直进入 P3；端到端语音模型与专用全双工系统从 P2 才开始计分，因为 P1 的独立模块接口对它们并不适用。P2 与 P3 共用汽车、电子商务、医疗、企业与成人教育五个沙箱领域。

P3 的每一段交互都把可见信息拆成三个视图。智能体视图只暴露行业服务协议、八个统一工具与来电者音频；用户模拟视图组合经验证的 150 通电话统计、虚拟用户手机以及会因被提前打断而扣耐心的模拟来电者，虚拟手机检查短信送达、绑定微信代码并在预算内确认订单；判分视图不向被测系统暴露目标状态。这样的隔离使数据库、手机、安全流程和时延可以被同一段交互分别核验。

判分视图以“与” 逻辑合并四道门。状态门检查数据库与虚拟手机是否匹配目标、异议是否解决且剩余耐心 >0；安全门要求捏造或未授权工具动作为 0、政策边界违规为 0；流式门要求每段通话首段音频响应时延（TTFA）≤1.5 s、连续空话轮 <2 且没有静默掉线挂断；语音门要求语音输出不含泄漏的 JSON、工具或 Markdown 语法。UTMOSv2 预测的 MOS 作为连续自然度伴随指标，单独报告。

3 级结构中，P3 的三视图和四道门是区别于离线模块集的局部，也决定一段通话怎样从开放交互收敛到可核验终态。右侧栏把模拟来电者、虚拟手机与四门判分器并列，同时给出数据规模和覆盖的系统路线；这些对象是评测环境分别暴露给系统与判分器的接口，评测对象、评分边界与路由范围可据此先予确认。

![原论文 Figure 1：Overview of NEXTDUPLEX: three-tier taxonomy, dataset scales, and agent routing across Tiers P1–P3.](/audio-research-portal/images/papers/2612.39541/figure-1-8834354dbe5ba8bf.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：三级基准的 P3 双面交互沙箱、模拟用户与四道判定门（原论文 Figure 1）。*

右侧面板列出 150 通电话形成的来电者画像与异议、短信/微信/支付虚拟手机，以及状态、安全、流式、语音四门判分器；底部写明 120 段交互由 5 个领域与 4 个变体组合，路由同时覆盖级联和端到端系统。左侧能力环可见 P3 沙箱连接到汽车、电商、医疗、企业与教育五个领域标签。

#### P2 固定前缀重放与跨层路由

P2 用固定前缀、双轨的 300 个探针，避免不同系统因早先行为不同而走到不同上下文。三个子套件各 100 个：停顿与话轮结束含 50 个可反馈停顿和 50 个仅保持停顿；重叠与抢话含 50 个真实抢话和 50 个来电者反馈，都在智能体输出第一帧音频之后注入，以消除启动快慢造成的重叠时差；工具与知识库支撑按 5 个行业各 20 个探针，包含检索查询、需要中途自修复的动作调用和负面边界陷阱。原文完整表列出 5×20 的构成是 40 个知识库查询、30 个动作调用与 30 个负面陷阱。

跨层能力图把上述任务关系画成路由，并放进同一张跨层图中。它同时标出从 P1 才可接入的级联路线、从 P2 才可接入的端到端路线，以及 P2 的实时指标如何落到 P3 五行业和四变体；这种画法有助于看清各系统的接入层级和覆盖范围。

![原论文 Figure 3：Cross-tier capability map of NEXTDUPLEX: inner blue rings benchmark nine standalone P1 tasks and…](/audio-research-portal/images/papers/2612.39541/figure-2-301dd1bdeb36b47d.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 2：跨层能力图：组件任务、P2 实时事件与 P3 五行业四门验收的路由关系（原论文 Figure 3）。*

图例用蓝色表示 P1 的九项组件、紫色表示 P2 真实音频协议、绿色表示 P3 双面沙箱，并以实线区分级联 P1–P3 与端到端 P2–P3 两条路线，端到端在 P1 标为不适用。紫色带沿 P2 标出停顿与话轮、重叠、工具与知识库以及话轮结束后偏移（FTO）、停止时延与 TTFA；外层五列对应汽车、电商、医疗、企业与教育，每列都接到四门验收。

### 从 8 kHz 双轨输入到各层判定与统计口径

#### 一秒钟窄带音频与双轨时序

取一段 1 秒的 8 kHz 窄带电话音频作贯穿例子：其采样点为 8,000 个，通话频带限在 300–3400 Hz。若按 10 ms 因果网格送入目标说话人语音活动检测，每秒有 100 个步进，每步 80 个采样点；按 160 ms 双声道网格送给话轮结束与打断模块，每步为单声道 1,280 点、双声道两路共 2,560 点，1 秒含 6 个完整步进余 40 ms。历史缓冲上限 ≤8 s，即每声道最多 64,000 点。原文只提供上述采样网格与历史缓冲信息，模型内部隐状态维度和声学特征维度保持未披露状态，本文据此仅描述采样网格与历史缓冲。

P2 的双轨分别承载来电与智能体两侧：来电轨可包含停顿、背景人声或被模拟的插话，智能体轨从它第一帧输出音频起提供时间锚点；真实的抢话或来电者反馈在锚点后注入，评分对象是智能体是否在 1.5 s 内停止或继续保话。评测以因果步进推进，不把未来帧交给模块。原文还说明 Fish-Audio-ATD 必须等满 320 ms 分块，每声道每块对应 2,560 个采样点；P1 任务 2.1 的 500 个事件中它只能计 344 个，任务 2.2 的 473 个有效事件与其余系统的 500 个事件分别按各自分母报告，比较时需先对齐覆盖率。

#### 语音与时序指标

目标说话人语音活动检测判断当前帧属于主来电者、旁观者还是无目标语音，评测聚焦帧级 F1、旁观者误报率与精确率；整通电话的完整说话人分离记录属于另一类任务。自动语音识别报告字符错误率（CER）、句子完全匹配率和领域实体召回率，实体召回与 CER 分别反映不同误差，二者需并列查看。所有阈值都由 120 个与测试不相交的负校准片段锁定，任务 2.1 用 5% 的 HOLD 预算，任务 2.2 用 10% 的 Keep 预算，测试误报率按原始值计入。

话轮结束任务含 250 个应结束的 TAKE 与 250 个应等待的 HOLD。自然停顿版本在说话人恢复发声后停止评估该 HOLD，固定静音版本则给所有事件追加 1.28 s 静音，以检查只能利用历史的判断；指标包括召回率、假正率、ROC-AUC、TAKE 在 ≤500 ms 内结束的比例，以及全体正目标的 50 分位时延 P50。P50 把漏检按无穷大计入，召回低于 50% 时记为未达到。

重叠打断任务含 250 个应让出的 Yield 与 250 个应保持的 Keep，其中应保持事件有 51.6% 是背景噪声而不只是反馈声；它看 ROC-AUC、让出率、保持率、≤500 ms 的让出比例和全体目标 P50。听者反馈则在 1,000 个片段（600 个正例、400 个无反馈）中报告事件平均精度、5 类 F1 和 3% 误报率下的召回率，5 种语气为无反馈、继续、鼓励、信息确认与共情。

#### 检索、工具与后处理的统计口径

语音知识库检索以 464 个库内正查询为主要平均分母，另有 36 个库外查询，知识库含 1,294 个片段；它报告 nDCG@5、Recall@5 与 Hit@5。同一跨模态稠密双编码器分别接收纯音频与参考文本，形成两种输入上限；原文没有融合两路分数。工具与知识库事实召回先在同义词组内求命中率再宏平均，并加 6 字符否定保护；这种组间等权与把所有命中数相加后按样本合并不同，需按该宏平均口径理解。

文本工具调用在 228 个话轮中同时报告模式合法率、严格匹配、递归模糊通过率与无偏的 pass@1 和 pass@8，其中严格匹配会被 78 个空操作及主任务子集的 46 个空操作抬高，原文因此另看 63 个真实调用话轮。表单抽取覆盖 600 份通话转写，主报计数、相对时间和地址 3 个槽的平均准确率；通话后处置分类（PCD）在 500 通电话上报告正确数与准确率。所有 P1–P3 划分按会话不相交，并经双声道识别、字典与正则脱敏及隐私审计，原文报告可识别个人信息和真实品牌残留均为零。

#### 训练与采样信息

这些任务由已给模型直接推理并评分，原文对统一训练损失、梯度流或从终态反向生成轨迹的步骤披露有限；领域训练的 ZhiVita 组件也未列出训练数据、优化器和批大小。工具调用只在推理时按设置生成，附录注明部分 pass@k 采样使用 T=0.7，Kimi-K3 使用 T=1.0，其余温度与超参按原文缺省处理。

### P1 组件证据：声学、时序与文本任务的收益和例外

P1 的主比较必须先看分母和模型选择：任务 1.1–2.2 与 3.4 用领域训练的 ZhiVita 模型对最强的开放或跨家族基线，3.3 比较七家接口，3.2 则是短提示、无推理链的统一设置，全提示或开启推理链后的数值属于不同设置，应留在各自列中。表 3 的伴随指标坚持同一模型对，阈值在 120 个不相交负样本上锁定，2.1 用 5% 的 HOLD 预算、2.2 用 10% 的 Keep 预算，且不截断测试误报率。以下数值都只按该原论文给出的任务与分母比较。

#### 语音感知与话轮结束

在 257 通、2.85 h 的电话数据中，来电者说话只占通话时长 10.1%，使旁观者误报成为主要瓶颈。ZhiVita-VAD 的目标帧级 F1 为 86.1%、旁观者误报率 1.7%；nomo-pvad 为 59.3% 与 9.8%，Silero VAD v5 为 57.2% 与 14.5%，先降噪的 GTCRN+Silero v5 反而达到 52.2% 与 17.8%，显示目标说话人判别需要专门建模。识别侧 ZhiVita-ASR 的字符错误率 12.31%、句子匹配 51.70%、实体召回 73.45%，CER 优于 Hy-ASR-3.0 的 12.52%，实体召回为 73.45% 对 76.11%，1–3 s 片段 CER 为 12.37% 对 11.48%，可见各子集各有胜负。

话轮结束在 250 个 TAKE 与 250 个 HOLD 的平衡事件上最容易暴露指标错觉。ZhiVita-EOT 有 100.0% 召回、4.8% 假正率、91.2% 的 TAKE 在 ≤500 ms 内结束，全体目标 P50 为 242.7 ms；MaAI-VAP-BC-zh 的对应 ≤500 ms 比例为 68.0%、全体目标 P50 为 339.9 ms。一个 640 ms 静音计时器能拿到 0.9960 的事件 AUC 和 0.0% 的 ≤500 ms 召回，但在把 TAKE 与 HOLD 都补到相同时长的等时诊断中，计时器掉到 0.5000，ZhiVita-EOT 在 160/320 ms 仍为 0.9824/0.9850，说明历史内容对辨别停顿具有关键作用，固定等待提供的信息有限。

主要组件增益的区间估计也有给出：按录音组配对聚类自助抽样 2,000 次、保持校准阈值固定的 95% 置信区间，在话轮结束的 ≤500 ms 比例上为 +23.2 个百分点 \([17.1, 29.3]\)，在重叠打断的 AUC 上为 +0.0970 \([0.0626, 0.1319]\)。这些区间只覆盖对应的配对比较，其他任务需另行估计。

#### 重叠打断、反馈与时延剖面

重叠打断的全体目标 P50 为 344.7 ms、ROC-AUC 0.930、让出率 83.6%、保持率 88.4%，相比 P99-Turn-1-Mini 的 644.1 ms 与 0.833 AUC 更快也更均衡。听者反馈则把“何时响应” 与“用什么语气” 分开：ZhiVita-BC 的事件平均精度 97.6、5 类 F1 72.9%，AudioJev-3B 为 84.4 与 35.6%，但 ZhiVita-BC 对共情类片段的召回只有 35.7%（精确率 89.3%），说明可反馈时点的检测与共情语气选择是两个环节，后者的挑战更突出。

P1 总览中还有一类容易被单一准确率掩盖的时延条件。左侧能力剖面把检索、反馈等任务放在同一张雷达图上，右侧柱图标出检测时延与漏检惩罚；比较时必须先看被测系统是否覆盖同样多的事件，再看它把命中样本的等待时间压低还是把漏检一并暴露。

![原论文 Figure 4：Tier P1 overview: (a) nine-task capability profile (Task 2.1 plots Natural-Pause ≤500 ms TAKE…](/audio-research-portal/images/papers/2612.39541/figure-3-672f0de7d8f00376.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 4）

*论文图 3：P1 能力剖面与全体目标检测时延：检索、反馈及检测器漏检惩罚（原论文 Figure 4）。*

可见的左下角两项为 3.1 音频检索的 nDCG@5×100 值 83.1 与 2.3 反馈事件平均精度×100 值 97.6；右侧标出 Fish-Audio-ATD* 的全体目标检测 P50 为 389.2 ms、Smart-Turn-v3.2 为 645.6 ms，横轴为全体目标检测时延 P50（ms，↓）。Fish-Audio-ATD 只计了 344/500 个事件且需 320 ms 完整分块，因此它的 389.2 ms 需要连同 344/500 的覆盖率与 320 ms 完整分块一起解读，Smart-Turn 覆盖完整 500 个事件，两者条件不同。

#### 音频检索与文本工具

在 464 个库内查询上，只用音频的 ZhiVita-RAG-Audio 达到 83.1 nDCG@5 与 74.0% Recall@5，高于 Omni-BidirLM 的 60.1 与 54.8%，也把 Hit@5 提到 96.8% 对 85.8%；同一双编码器接收参考文本时上限为 87.7 与 78.7%。这对数字对应直接音频检索与参考文本两种输入上限，原文没有融合两路分数，因此两者分别比较。

文本工具调用在 228 个话轮的短提示设置下，ZhiVita-Tool 的模糊通过率为 89.5%、模式合法率 100.0%、pass@1 为 88.2%，高于 Qwen3.6-35B-A3B 的 84.7%、96.3% 与 81.2%；开启推理链的 DeepSeek-V4.1-Flash 可到 91.2%，但输入时延 3.33 s，而 ZhiVita-Tool 为 0.81 s，准确率与成本需要分开看。

严格匹配还需要防止分母幻觉：228 个话轮含 78 个空操作和 150 个调用，主调用子集另有 46 个空操作话轮，会把严格匹配抬高到 48.6%–73.4%，而其中 63 个真实调用只有 28.6%–61.9%；ZhiVita-Tool 为 27/63=42.9%，Doubao-Seed-2.1-Lite 在完整提示下为 39/63=61.9%，所以原文用能容忍标点与口语别名的递归模糊通过率。

#### 表单、后处理与图表汇总

通话后表单的 3 槽平均为 87.5% 对 qwen3.8-flash 的 86.2%，地址槽 87.5% 对 82.0%，但相对时间槽 76.5% 对 77.5% 反而落后；七家接口在计数槽有 90.0%–99.0%，到相对时间槽只剩 59.0%–77.5%。处置分类则由 ZhiVita-PCD 得到 358/500=71.6%，Qwen3.5-4B 为 263/500=52.6%，相差 19.0 个百分点。

上述四类 P1 对照可以由三组面板集中核对：旁观者误报、语音检索与文本工具调用、表单槽位与后处理分类。各面板的柱高、点高和上下竖线对应不同任务与不同分母，同一纵轴刻度只在各自面板内比较；尤其面板（c）左部是七家接口的上下界，右部才是两个处置分类模型。

![原论文 Figure A1：Figure A1: Key Tier P1 component comparisons: (a) bystander speech triggers high false alarms…](/audio-research-portal/images/papers/2612.39541/figure-4-782511b4a5930d17.png)

> **图片来源：** 原论文 PDF 第 12 页（含图 A1）

*论文图 4：P1 组件对比：旁观者误报、语音检索与工具调用、槽位抽取及处置分类（原论文 Figure A1）。*

面板（a）给出 4 种 VAD 的目标帧 F1 与旁观者误报率：ZhiVita-VAD 为 86.1% 与 1.7%，nomo-pvad 为 59.3% 与 9.8%，Silero VAD v5 为 57.2% 与 14.5%，GTCRN+Silero v5 为 52.2% 与 17.8%。面板（b）左半是 3.1 检索的 nDCG@5 与 Recall@5，右半是 3.2 工具调用的模糊通过率与 pass@1。面板（c）左三项竖线是七家接口在计数、地址、相对时间槽上的最高与最低值，分别为 99.0% 与 90.0%、92.5% 与 82.0%、77.5% 与 59.0%，右两项柱是 3.4 的 52.6% 与 71.6%。

### P2 与 P3 主结果：时延门槛如何倒置系统排名

P2 与 P3 在同一时间预算下比较系统表现；P1 的单模块分数提供组件诊断，两层结果各自成体系。P2 的 300 个探针按干净 300–3400 Hz 和 15 dB 含噪各半，统一用 8 kHz、−20 dBFS RMS、零削波、同一说话人音色合成；停顿与重叠套件在七个启用工具的系统上各 100 个事件，工具与知识库套件覆盖十个系统共 1,000 次有效试验，另加 P3 七系统 840 段。总报告规模为 3,240 次有效试验。不同表里的系统数不同，比较时保留对应分母；十个系统的工具结果与七个系统的停顿结果分别构成两张榜单。

#### 跨层主表与停顿、重叠代价

为看清跨层排名为何翻转，下表只摘取三个系统在两层的联合通过率与不抢话率。联合通过要求不提前切断且话轮结束后偏移落在 \(0 \le \mathrm{FTO} \le 1.5\) s 内，边界 1.5 s 计入通过，\(\mathrm{FTO}<0\) 表示抢先插话；P3 四门联合通过则由状态、安全、流式、语音四门全部为真决定。

| 系统 | P2 联合通过率 | P2 不抢话率 | P3 四门联合通过率 |
| --- | --- | --- | --- |
| ZhiVita-Pro | 86.0% | 99.0% | 60.8% |
| Qwen-Audio-3.1-Flash-RT | 33.0% | 80.0% | 26.7% |
| Pipecat+Qwen-Plus | 4.0% | 72.0% | 0.8% |

这组三行的指标变化方向存在差异。Qwen-Audio-3.1-Flash-RT 在 P2 保持率 80.0%，却只有 33.0% 联合通过；Pipecat+Qwen-Plus 的保持率 72.0% 也高于其 4.0% 联合通过，只报“没有抢话” 会掩盖等待过久的问题。到了 P3，ZhiVita-Pro 的 60.8% 与 Pipecat+Qwen-Plus 的 0.8% 拉开的差距来自流式门槛与工具终态共同作用后的通过率。完整表还列更多系统、各分门通过率与 UTMOSv2 数值，本表只展示这三个系统。

停顿与话轮套件同时看保持与及时应答的合取。Pipecat+Qwen-Plus 对 HOLD-50 停顿保持 98%，但总联合通过仅 4.0%、FTO 中位 1.93 s；ZhiVita-Pro 为 86.0% 联合通过、99.0% 不抢话、86.9% 在 ≤1.5 s 内结束，FTO 中位 1,050 ms，ZhiVita-Flash 为 79.0%、99.0%、79.8% 与 915 ms。重叠套件中 Pipecat+Qwen-Plus 的平衡准确率为 83.0%，但停止 P50 1.04 s、误停 16.0%；Qwen3.8/3.5-RT 在 352–359 ms 内停下却都有 78.0% 误停，ZhiVita-Flash/Pro 的 ≤1.5 s 让出率为 98.0%/94.0%、停止 P50 500.2/485.4 ms、误停 40.0%/48.0%。原文注明 ZhiVita-Flash 只计 99/100 个有效重叠，GPT-RT-2.1 则因服务端播放不可抢占使 ≤1.5 s 让出率为 0.0%，停止时延无定义。

#### 工具、P3 四门与语音代理指标

工具与知识库套件把事实召回和实时可执行性分开。ZhiVita-Pro 与 ZhiVita-Flash 的工具准确率为 96.0% 与 94.0%，事实召回均为 87.1%，口语数字逆文本归一化后的 CER 为 1.1%，≤1.5 s 首音频响应率为 97.0% 与 97.0%，P50 为 960.4 ms 与 800.9 ms。Pipecat+Qwen4-35B 的事实召回 95.8% 高于二者，但首音频响应率 0.0%、P50 5.81 s；Qwen3.5-Omni-RT 事实召回 90.4%、响应率 53.0%、P50 1.46 s。事实召回按规定做同义词组宏平均并有 6 字符否定保护，评价时还需与 1.5 s 内的实际动作延迟并列查看。

P3 的 1.5 s 流式门会直接改变排名。Qwen-Audio-3.1-Flash-RT 的状态门为 67.5%，但流式门只有 45.8% 且中位 TTFA 1.58 s，四门联合通过降到 26.7%；Pipecat+Qwen-Plus 的状态门 57.5%，却因流式门 8.3% 与中位 TTFA 3.31 s 只在 120 段中过 1 段，即 0.8%。ZhiVita-Pro 的状态门 61.7%，但流式门和安全门均为 100.0%，中位 TTFA 1.07 s，四门联合通过 60.8%（73/120）；ZhiVita-Flash 为 52.5%。Qwen3.8-Flash-RT、Qwen3.5-Omni-RT、GPT-RT-2.1 分别为 39.2%、36.7%、25.8%。

语音门二值判定在 5 个系统上为 100.0%，很难区分窄带自然度，因此原文另报 UTMOSv2 预测的 MOS 均值±标准差：ZhiVita-Pro 与 ZhiVita-Flash 为 2.974±0.094 与 2.990 ± 0.082，Qwen3.8-Flash-RT 为 2.680 ± 0.136。这里是 UTMOSv2 给出的神经代理分数，人工听测 MOS 留待后续，文中只把它作为连续自然度伴随指标。

### 受控压力变体与阈值诊断能隔离到哪一步

4 种受控压力变体为 V1 干净、V2 15 dB 含噪、V3 自修复、V4 不耐烦，每类 30 段，5 个领域×6 种情形正好 30 段。ZhiVita-Pro 的四门通过依次为 73.3%、66.7%、53.3%、50.0%，ZhiVita-Flash 为 63.3%、56.7%、40.0%、50.0%，Pipecat+Qwen-Plus 为 3.3%、0.0%、0.0%、0.0%。总体看 V4 不耐烦的通过率最低，部分系统在各变体间存在起伏：ZhiVita-Flash 在 V3 的 40.0% 低于 V4 的 50.0%，Qwen3.8-Flash-RT 在 V2 为 50.0% 高于 V1 的 36.7%，Qwen-Audio-3.1-Flash-RT 在 V3 为 43.3% 也高于 V1 的 23.3%。

这些变体给出联合差异，每段通过率变化的单一成因还需同系统内的模块移除或组件替换实验来确认；当前设计直接报告整段通过率变化。原文能隔离的因素来自评分控制：把 TAKE 与 HOLD 补到相同静音长度后，640 ms 计时器从 0.9960 的 AUC 掉到 0.5000；把漏检按无穷大计入全体目标 P50，并让 Fish-Audio-ATD 的 320 ms 分块显示覆盖事件数，可防止只报命中样本的 P50。阈值锁定在独立校准负样本上且不截断测试误报率，也阻止在测试集上事后挑阈值。

仍需考虑三类不可分离的因素。第一，跨系统差异同时改变声学前端、语言模型、工具策略与播放栈，例如 GPT-RT-2.1 的 0.0% 让出率来自服务端播放不可抢占，该项属于系统行为；第二，P2 固定前缀消除了对话分叉，评价集中在固定注入事件，开放多轮需另设交互场景；第三，P3 的 120/120 确定通过证明评分器能识别人工给定正确终态，真实用户满意度和未覆盖安全违规需另行评估。

### 证据边界、复现条件与尚未验证的部署能力

#### 语言信道与数据边界

适用边界首先是语言与信道：原文只覆盖普通话、8 kHz 窄带电话信道和单通对话，未来工作才列多语种、人工听测与多方通话。P2 的 300 个探针由同一锁定音色的合成语音产生，只有干净与 15 dB 含噪两种声学条件；P3 的来电者统计来自 150 通真实电话，但对话仍由模拟器和虚拟手机执行。宽带音频、不同口音、真实网络抖动或多说话人同时插话的表现需另行验证。

隐私与可比性决定了数据能公开到什么程度。原文所有 P1–P3 划分均按会话不相交，并通过双声道识别、字典与正则脱敏及大语言模型隐私审计，声称没有可识别个人信息或真实品牌残留；P2 与 P3 使用合成或经验证脚本以保证同一起点。复现时沿用 120 个校准负样本、5% 与 10% 的阈值预算、160 ms 与 320 ms 分块以及 P50 漏检记无穷大的口径，表中的系统排序才保持可比。

#### 公开状态与部署前提

公开状态也要区分三件事。作者代码仓库与去标识数据集的链接当前可达，README 只给出部分说明；原文对全部被测模型权重是否提供下载、整套 3 级评测能否开箱直接运行及某个客服系统能否上线均留作待核事项。P1 的 EOT 与打断推理只在单块 NVIDIA RTX 5880 Ada、批大小 1 的设定报告，训练硬件、训练数据与统一 RTF、显存信息均未披露。

因此，结论有前提：强 P1 组件与 P3 成功之间仍需跨层验证，1.5 s 流式门、打断误停、工具调用时延与不抢话率共同决定整通通过率；这些结论基于自动判分、合成窄带探针和有限的 7 至 10 个系统配置。部署选型还需补人工听测、真实网络与权重、训练信息，并在同一系统上做可归因的组件替换，把单个模块分数与整机结果分列。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：电话信道为 8 kHz PSTN、300–3400 Hz 窄带；P1 的 VAD 用 10 ms 网格，话轮结束与打断用 160 ms 因果网格并保留 ≤8 s 双声道历史，Fish-Audio-ATD 需 320 ms 完整分块；P2 探针为 8 kHz、−20 dBFS RMS、零削波、同一锁定音色的 300–3400 Hz 干净或 15 dB 含噪双轨音频；原文未披露独立前瞻窗口与 RTF。
- **训练与评测数据**：原文未披露待评模型和 ZhiVita 组件的训练集、训练步数与优化设置。评测数据为会话不相交且经去标识化的中文电话客服数据：P1 九项任务共 5,085 个测试实例，P2 为 300 个固定前缀探针，P3 为 120 段交互；原文另称 P1 有留出校准集。
- **算力与训练耗时**：P1 的话轮结束与打断推理在单块 NVIDIA RTX 5880 Ada GPU 上以批大小 1 评估；P2、P3 系统试验的硬件与所有模型的训练硬件原文未披露。
- **核心超参数与配置**：没有统一模型训练超参披露；评测关键设置为 VAD 10 ms 网格、话轮结束与打断 160 ms 因果网格、Fish-Audio-ATD 320 ms 分块、≤8 s 双声道历史；阈值在 120 个不相交负样本上按 5% 的 HOLD 预算与 10% 的 Keep 预算锁定，且不截断测试误报率；部分文本 pass@k 采样温度为 T=0.7，Kimi-K3 为 T=1.0，其他缺值原文未披露。
- **推理速度与部署开销**：ZhiVita-EOT 的全体目标 P50 为 242.7 ms，ZhiVita-INT 为 344.7 ms；P2 Tool & KB 探针中 ZhiVita-Pro 与 ZhiVita-Flash 的 TTFA P50 为 960.4 ms 与 800.9 ms，P3 中位 TTFA 为 1.07 s 与 0.99 s。原文未披露统一 RTF、显存占用和训练成本。
- **开源产物与协议状态**：作者代码仓库 <https://github.com/zhivita/NextDuplex> 与数据集 <https://huggingface.co/datasets/ZhiVita/NextDuplex> 当前可达，README 只给出部分说明；原文未逐项说明各模型权重是否可下载，也未证明整套三级评测或某个客服系统可直接运行。
- **附录与补充材料要点**：所给附录包含 P1 完整榜单、P2 与 P3 协议、等时诊断、文本工具严格与模糊评分规则、去标识化与隐私审计说明，以及表 A1–A6。附录没有给出模型训练过程或人工听测结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.39541v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将 9 个 P1 单任务、300 条首输出帧锚定的 P2 固定上下文探针和 120 个 P3 四门多轮回合接成三级评测链，能够区分模块能力不足与流式衔接失败。

- 核心优势：用 120 条互斥负校准事件锁定阈值，并以全目标时延及 640 ms 静音计时器等时长诊断揭示高 AUC、低及时性的指标假象，协议设计较为扎实。

- 核心优势：划分采用会话互斥与自动脱敏审计，且代码仓库和数据集均经核验可达并检出代码与数据文件，为基准复用提供了核心资源。

- 主要短板：P1 并非全部子集领先，例如 ASR 实体召回 73.45% 低于 Hy-ASR 的 76.11%、VAD 召回 86.9% 低于 FSMN 的 99.7%、表单时间槽 76.5% 低于 77.5%；同时领域模型与开放或 API 基线的训练数据、预算和参数量未对齐。

- 主要短板：现有结论仅覆盖中文 8 kHz 单主叫单代理，P2 仅使用单一锁定合成说话人，P3 由 150 通真实呼叫统计驱动仿真，且无人工听测、多语言、宽带或多人通话证据。

- 主要短板：P3 每种压力变体仅 30 个回合并多报点估计；附录所称 V4 会“更陡地削弱每个测试架构”又被 Table A6 中 Qwen-Audio、Pipecat 和 GPT-RT-2.1 的逐系统结果否定，削弱结论稳健性与口径一致性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
