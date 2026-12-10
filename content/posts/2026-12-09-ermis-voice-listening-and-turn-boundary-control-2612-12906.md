---
title: "Ermis Voice: Listening and Turn-Boundary Control for CPU-Based Telephone Voice Agents"
date: 2026-12-09
draft: false
tags: [语音对话系统, 轮次切换, 语音识别, 信号处理, 评测协议]
categories: [论文速递]
description: "论文证明在 8 kHz 电话线上把 99.3% 轮次放在本地可降低调用大模型的成本与延迟，但任务成败被听清短答与口述数据和不误切犹豫停顿所限定，单纯压低响应延迟反而在真人语音上把误切率从 17.8% 推高到 45.0%，而容量与成本结论只在特定 16 vCPU 机型与云内测试条件下成立。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12906"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "电话语音智能体为何卡在听清与轮次边界：只用 CPU 本地决策的取舍"
paper_digest_original_title: "Ermis Voice: Listening and Turn-Boundary Control for CPU-Based Telephone Voice Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12906v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12906v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12906v1.pdf"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文证明在 8 kHz 电话线上把 99.3% 轮次放在本地可降低调用大模型的成本与延迟，但任务成败被听清短答与口述数据和不误切犹豫停顿所限定，单纯压低响应延迟反而在真人语音上把误切率从 17.8% 推高到 45.0%，而容量与成本结论只在特定 16 vCPU 机型与云内测试条件下成立。"
paper_digest_reader_sections: [{"heading":"电话线上的窄带听清与犹豫停顿为何决定任务成败","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只跑 CPU 的电话语音层与三层应答如何分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双路识别、推测性端点与等待话术的 1 秒信号旅程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"听错主导失败、本地决策省调用、校准延迟掩盖误切","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"转写档位打平、英语未调谐与外部基准的诊断性对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"有效性边界、复现核对与电话部署选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Ermis Research"],"name":"Lucas Rafael Stefanel Gris"},{"affiliations":["Ermis Research"],"name":"Frederico Santos De Oliveira"},{"affiliations":["Ermis Research"],"name":"Daniel Casanova"},{"affiliations":["Ermis Research"],"name":"Beatriz Almeida Felício"},{"affiliations":["Ermis Research"],"name":"Alef Iury Ferreira"},{"affiliations":["Ermis Research"],"name":"Raul César Reis Mata"}]
paper_digest_abstract_sha256: "6987794f334bc7c56ef116e34eb459ce10c483c9226e0145e487338d9640a3e1"
paper_digest_sidecars: {"citation.bib":{"sha256":"a4f225670f53cb3f796a0c3666d770d56d88fd297790a44098b5941140102625","url":"/audio-research-portal/client/papers/2026-12-09/2612-12906/citation.bib"},"citation.json":{"sha256":"23a490f81f5d05f317ad1c9ac4e2f759b5116e879c2fd3117d8ecec4e9c22f74","url":"/audio-research-portal/client/papers/2026-12-09/2612-12906/citation.json"},"citation.ris":{"sha256":"5b5b3888af566f9c49c6392ee9128f8263188f68adce524a624546c824b86e61","url":"/audio-research-portal/client/papers/2026-12-09/2612-12906/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aa4fb632a7208b01498efb34e6824f31b1b936770bb7e29d4e6599dbba737b11","url":"/audio-research-portal/client/papers/2026-12-09/2612-12906/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "40a2416373d5723051a762f8564a97ce1f15ce991e8e996e8e77f666270313ef"
paper_digest_api_reader_plan_sha256: "c93ec3480fade9703bf3635498d0ad16626c9b87a43aa1d68c91b0dca70f5d33"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c222f6e1f138de90673d306019dc31041f68283a08ca690f6cf36c33b3695e7c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "b20ffc37c7fad219fec882ea18153a15bc4742523a9ddb1ea2f35bd51b895fdf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "60dc7a871a8d1c2377423318d87193bbc55ac582cede3f359ebd14bba4997bbf"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a20c0b0890c2470ddd08f057fd3f530e14291180b1b4b4f3363f6a14bcc268a4"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 电话语音智能体为何卡在听清与轮次边界：只用 CPU 本地决策的取舍

> 英文题目：*[Ermis Voice: Listening and Turn-Boundary Control for CPU-Based Telephone Voice Agents](https://arxiv.org/abs/2612.12906v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)；[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 7.0/10 | 清晰度 5.3/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Lucas Rafael Stefanel Gris：Ermis Research
- Frederico Santos De Oliveira：Ermis Research
- Daniel Casanova：Ermis Research
- Beatriz Almeida Felício：Ermis Research
- Alef Iury Ferreira：Ermis Research
- Raul César Reis Mata：Ermis Research

## 📌 核心摘要

**问题与瓶颈：** 电话语音代理必须在 8 kHz μ-law 窄带线路上同时解决听懂与轮次控制，输入是经 300 Hz–3400 Hz 带通、μ-law 量化并叠加 babble 噪声、突发丢包与回声的 8 kHz 语音，输出是事务槽位状态与 8 kHz 合成应答。主流端到端全双工模型依赖数据中心 GPU，在 16 kHz–24 kHz 宽带上优化声学应答时延，却在 Full-Duplex-Bench v1.0 上对 58%–99% 句中停顿抢占话轮，通用编排框架又把回声、噪声底、8 kHz 端点检测与葡萄牙语人名、税号、地址、日期抽取留给工程方。根本困难是犹豫停顿与轮次结束声学相似，仅靠固定静音阈值无法区分，而窄带退化放大短答与听写数据的识别脆弱性，单纯压低单点时延反而加剧误切。

**核心思路与方法架构：** 与最接近的同步级联基线相比，实质增量是把音频留在边缘、把决策留在本地：音频只在呼叫方与 Ermis 间以 8 kHz μ-law、20 ms 帧直接传输，客户服务器只收发类型化 JSON 事件与命令，99.3% 呼叫方轮次在 Layer 1 对话护栏与 Layer 2 Ermis Decide 内解决，仅开放问题才经 800 ms waiting 阈值后调用客户 LLM。沿单轮看，语音活动检测、回声与噪声底处理后，Listen Flash 给出快速流式文本并在约 160 ms 停顿时推测性决策，若应用以 expect_slot 或 expect_precise 标记关键字段则最长等待 800 ms 取 Listen Pro 精读，再由 Layer 2 按意图、是否确认与槽位做本地状态转移，最后以 Speak Flash 或 Speak Pro 合成 8 kHz 应答。全程在标准 CPU 上实时流式运行，不用 GPU，客户 LLM 始终在平台之外，直击本地算力与每轮 LLM 成本约束。

**关键实验与核心代价：** 在 240 对配对葡萄牙语通话的文本 Oracle 对照中，音频与文本均成功 80%，仅音频失败 13.3%（32/240，95% Wilson 区间 9.6%–18.2%，其中误识别 18、提前关轮 10、漏听 4），完美文本失败 2%，另 5% 未归因，McNemar 精确检验显著。在 92 对配对通话中，Ermis Decide 使 LLM 调用轮次占比从 58% 降为 0.7%，每分钟 LLM 成本从 0.00045 美元降为 0.0000054 美元，中位轮次时延低 0.59 s（95% CI 0.54–0.64），而 LLM 法官成功率 65.2% 对 59.8%，差异不显著（p=0.38）。在 Common Voice 葡萄牙语 16 kHz 子集上，Listen Pro 词错误率（WER，越低越好 ↓）为 3.8，低于 Whisper large-v3-turbo 的 6.5，95% bootstrap 区间分别为 [3.0, 4.7] 与 [5.3, 8.0]。在 400 轮葡萄牙语人工语音 eot-bench 上，latency 与 balanced 在 10% 预算下校准时延分别为 745 ms 与 722 ms，接近持平，但原始误切率分别为 45.0% 与 17.8%，决策 p50 分别为 341 ms 与 561 ms，生产默认因此改为 balanced。合成仅报告平均意见分预测器（UTMOS，越高越好 ↑）约 3.24–3.60，经 8 kHz 通道下降约 0.45，未做人工听测。代价侧单台 16 vCPU Turin 机参考容量为 24 路 Flash 或 12 路 Pro，语音层计算成本为 0.0002–0.0014 美元每分钟，生产 API 在 16 路 × 25 轮下 p50 0.36 s / p95 0.43 s，48 路并发配真实 LLM 时 48/48 完成，中位 1.1 s，其中约 0.45 s 为 Ermis Voice。

**适用边界与深读导览：** 上述结论在巴西葡萄牙语事务型电话、8 kHz 线路、balanced 配置、云内无 PSTN 转接条件下成立，未覆盖开放式宽带闲聊与表现力优先语音，英语构建仍为实验性，未调英文识别在电话音频上首字 WER 达 64.0%，严格完成率跌至 39.1% 乃至 13%，打断率达 46.5%，且报告未在同一实验中变化时延与合成。eot-bench 操作点为事后调优，held-out 校准下仍有大比例切分超出误切预算，英语在 5% 预算下 87–97% Turin 重采样无可用操作点。配套未剪辑 8 kHz 通话录音可对照试听犹豫误切与打断现象。深读可紧扣一条线索：为何校准时延持平而原始误切相差可达 3.7 倍，以及双识别路由在合成呼叫者与真实犹豫语音上为何分叉。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Ermisai/ermis-voice-bench/tree/main/datasets/sentimento-ptbr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 电话线上的窄带听清与犹豫停顿为何决定任务成败

电话语音智能体与宽带演示的最大差别在通道与成本约束。原文把目标锁定在 8 kHz μ-law 窄带电话线，带宽保留约 300–3400 Hz，还叠加线路噪声、回声、突发丢包与背景人声。三档线路按信噪比划分，干净约 28–35 dB，吵闹约 18–22 dB 并混入重叠人声，差线约 12–15 dB 并带有突发丢包与回声。识别要在这种退化信号里听清短答、姓名、税号、地址与时间，同时在 250–1200 ms 的犹豫静音面前判断说话真正结束的时机。过早收轮打断正在口述的呼叫方，过晚收轮拖长可感知的延迟。

已有两类路线面向电话窄带仍有适配工作。一类是端到端全双工语音模型，在 16–24 kHz 上建模音频流，延迟表现积极，同时占用 GPU，且在 Full-Duplex-Bench v1.0 上对句中停顿的抢话率达 58–99%。另一类是通用编排框架，提供语音活动检测、识别、大模型与合成的拼接，回声、自适应噪声基、8 kHz 端点与葡萄牙语槽位抽取留给工程团队调优。巴西葡萄牙语电话场景缺少开箱可用的电话语音层，窄带端点与槽位抽取构成主要适配工作。

论文提出的核心论点是结构性的。系统把 99.3% 的呼叫方轮次放在本地语音层与决策层解决，每轮调用客户大模型的做法转为例外，任务成功随听清能力与轮次边界控制变化。追求单一声学响应数字会弱化后者。最快的延迟配置在真人停顿上误切 45.0%，均衡的生产默认配置误切 17.8%，两者校准延迟相近且在仿真呼叫上打成平手。延迟与合成在实验中保持固定，比较范围限定在听清与边界控制。

为支撑该论点，作者建立电话原生评测法。仿真呼叫方覆盖合作、犹豫、单字回答、打断、老人、口述数字与邮箱、吵闹背景、中途改主意等 15 种画像，犹豫被合成为独立声学片段再拼接可控静音。全部呼叫按严格配对重放，同一语音、同一文本、同一犹豫时序与同一噪声种子跑遍各配置。另设文本 Oracle 对照，把标准答案文本直接送入第二层，分离声学听错与意图脚本错误。真人部分用 400 轮葡萄牙语与 400 轮英语的端点库、592 条 v1.0 与 100 条 v3 样本做外部校核，配对设计使配置间差异可直接比较。

### 只跑 CPU 的电话语音层与三层应答如何分工

平台把延迟敏感的音频路径与客户业务逻辑分开处理，这是理解全文数据流的前提。呼叫方音频以 8 kHz μ-law、每 20 ms 一帧在呼叫方与 Ermis Voice 之间传输，客户服务器在控制通道上收发类型化事件与指令，例如提问、声明期望选项或槽位、请求高精度重读、播放思考中提示音或结束通话。这种隔离让 99.3% 的轮次在平台内部闭环。

下图给出公开文档中的平台框图，左侧为电话或浏览器呼叫方，中间虚线框为平台内部，右侧下方为客户服务器与自有智能体。阅读时先看两类箭头，音频箭头只在呼叫方与平台之间流动，事件与指令箭头只在平台与客户服务器之间流动。事件侧包括起止点、转写文本与可用性标志、意图与槽位，指令侧包括提问、期望槽位、高精度重读、慢回复提示与结束通话。

![原论文 Figure 1：The platform as described in the public SDK documentation.](/audio-research-portal/images/papers/2612.12906/figure-1-de5f2a3619a82b01.png)

*论文图 1：呼叫方与平台直连音频、客户服务器只走类型化事件与指令的隔离架构（原论文 Figure 1）。*

框内自左向右依次为检测语音与打断、转写并评估可用性、判定意图，下方为自然语音合成与等待话术。检测负责回声处理与噪声基后的起止点，识别给出文本与可用性标志，决策层把事务性轮次在本地闭环，只有开放问题才上交第三层的客户大模型。等待话术在第三层超过约 800 ms 阈值时自动插入，覆盖静默等待区间。

三层应答按成本与灵活性排序。第一层自主处理含糊、偏题、跑题或沉默轮次，可配置守护话术并在连续多轮不清后放弃。第二层为本地决策，按业务意图、肯定否定确认、期望选项与期望槽位直接给出预设应答或状态转移。第三层才是客户自有智能体，基于文本与结构化数据做开放推理。公开选项还暴露快读与高精度重读的组合方式、静音阈值、推测性转写、打断时长、词表与意图上限等，均为后续参数研究的调节旋钮。

### 双路识别、推测性端点与等待话术的 1 秒信号旅程

以 1 秒电话输入为例，张量旅程可以按顺序一次看清。该 1 秒对应 8,000 个采样点，按 20 ms 分帧得到 50 帧，每帧 160 个 μ-law 采样。前端先做语音活动检测、回声抑制与噪声基估计，输出语音起止事件。随后同一语音同时进入两路识别，快路为 Listen Flash 流式输出低延迟文本，高精度路为 Listen Pro 生产服务输出更准文本。两路文本都带可用性评估，进入本地意图与槽位判定，最后由 Speak Flash 或 Speak Pro 合成 8 kHz 回复音频。原文聚焦系统行为与评测口径，追踪对象为帧率、码率与分支汇合点，本文记录止于模块输入输出与汇合关系。

关键机制在等待与推测的配合。profile 控制高精度重读的请求时机与最长等待，在延迟档下上限为 800 ms，超时则用快文本继续。expect_slot 与 expect_precise 允许应用标记关键字段，引擎在校验税号、时间、金额与人名等高熵槽位前等待高精度结果，对封闭式确认则走快路直接回答。early_turn 在停顿约 160 ms 时就开始推测性转写与决策，文本呈现完整请求形态则提前收轮，呈现口述延续形态则保持开放。vad.min_silence_ms 默认 400 ms 为收轮基线，barge_in 要求呼叫方持续约 150 ms 才算打断智能体。

训练与冻结边界对应系统报告体裁。识别与合成模型自身的训练数据与优化器细节在原文评测侧描述之外，本文可复述的训练目标对应评测流程。仿真电池用规则校验最终抽取状态为主，大模型打分作为辅助且对照人工标注的校准结果待补充。配对实验固定 92 组场景、声音、噪声与种子，比较本地决策与每轮调用大模型。端点评测用官方静音策略在 400 轮上调动作延迟与超时，属于事后校准，随后用半数划分与自助重采样检验保持性。

推理部署路径强调 CPU 与流式。所有语音活动检测、回声处理、端点、识别与合成都在被测机 CPU 上运行，意图决策在标准容量 sweep 中用规则版与平台同机，在高装载探索中作为外部服务，占用另计。客户大模型始终位于平台之外。生产压测在云内同机房完成，覆盖范围为云内会话延迟，运营商线路的端到端数字需要独立测量，容量数字记录会话错误率，任务完成率另行统计。

### 听错主导失败、本地决策省调用、校准延迟掩盖误切

#### 文本 Oracle 定位失败来源与识别基线

评测公平性先看口径。仿真总量 2,039 通由 1,303 通电池、552 通转写模式、184 通决策对比与 92 通英文诊断等部分组成，真人总量 1,492 样本由 400 轮葡萄牙语、400 轮英语、592 条 v1.0 与 100 条 v3 组成。成功分规则校验与大模型打分两种，延迟在客户端从说话结束测到首个智能体音频，识别用词错率与字错率并给自助区间。电话通道本身在公开集上最多增加约 1.5 个百分点的词错率，因此 8 kHz 与 16 kHz 的比较需要注明带宽差异。

下表为 240 通配对的 Oracle 归因，同一 240 通分别跑音频链路与标准答案文本链路。音频独有失败 32 通，其中误识别 18 通、提前收轮 10 通、漏听 4 通，占比 13.3%，95% Wilson 区间为 9.6–18.2%。标准答案文本链路失败约 2%，待归因约 5%。把待归因全部计入另一侧后，McNemar 检验依然在 0.05 水平显著。误识别、提前收轮与漏听三类按首个分歧轮次判定，该归因聚焦三类听觉事件，延迟话题由端点章节专门讨论。

| Outcome | Share | 95% CI |
| --- | --- | --- |
| Succeeded with audio and with oracle text | 80% (≈192) | 74.5–84.6% |
| Failed only with audio (misrecognition 18, turn closed early 10, missed speech 4) | 13.3% (32) | 9.6–18.2% |
| Failed with perfect text | 2% (≈4–5) | 0.6–4.8% |

同一组呼叫在不同通道与任务上呈现梯度变化，通道条件下降与任务链条拉长对应成功率走低。同一 296 通默认配置下总体规则成功 71%，干净通道 81%、吵闹 68%、差通道 58%，账单 97%、呼叫路由 89%、点餐 59%、日程 36%。漏听总体 12%，干净通道 6.7%，犹豫画像提前收轮达 54%。任务长度、槽位数量与措辞存在差异，跨任务差距对应多因素组合，原文把原因分析留给后续工作。

#### 识别与合成的独立测量

下表为识别在公开集与私有集上的表现，含 95% 自助区间。Listen Pro 在朗读与自发语音上最准，Common Voice 16 kHz 仅 3.8%，CORAA 16 kHz 为 14.9%。Listen Flash 在真实电话 CallCenter 上反超，词错率 20.2%，优于 Listen Pro 的 22.0% 与 Whisper large-v3-turbo 的 24.3%，且区间分离。电话通道代价总体可控，Flash 在公开集实时因子为 0.08，中位 0.20–0.35 s。Flash 在 CORAA 上空转写 4.0–4.6%，CallCenter 上为 1.0%，Pro 空转写记录为零。

| Set | Listen Flash | Listen Pro | Whisper large-v3-turbo |
| --- | --- | --- | --- |
| Common Voice [1] pt, 16 kHz | 12.9 [11.1, 14.8] / 4.9 | 3.8 [3.0, 4.7] / 1.2 | 6.5 [5.3, 8.0] / 2.5 |
| Common Voice [1] pt, 8 kHz | 14.5 [12.5, 16.7] / 6.0 | 4.8 [3.8, 5.8] / 1.7 | 8.9 [7.5, 10.7] / 3.6 |
| CallCenter (private) | 20.2 [19.2, 21.3] / 12.0 | 22.0 [20.9, 23.2] / 12.6 | 24.3 [23.1, 25.6] / 14.8 |
| WPP (private) | 15.3 [13.4, 17.5] / 7.1 | 13.0 [11.2, 15.0] / 5.8 | 16.3 [14.5, 18.2] / 8.7 |

合成侧用往返识别与预测平均意见分衡量。Speak Pro 葡萄牙语往返词错率约 3.0%，Flash 约 3.9%，电话通道最多增加 0.3 个百分点。Pro 字错率约为 Flash 一半，预测自然度 Flash 高约 0.1 分，18 个声音中 14 个 Flash 更高，95% 配对区间下限刚好触零。电话通道使预测分下降约 0.45 分。英文声音的测量范围限定在测试机，生产环境提供葡萄牙语声音，英文往返词错率约 2.5%，电话通道使预测分下降约 0.3。预测分主要基于英语与日语训练数据，属于仪器指标，与人工听测对应关系待补充。

#### 本地决策省调用与端点陷阱

下表为 92 通配对的决策对比，Turin 机、生产识别器与均衡配置。本地决策调用大模型的轮次占比 0.7%，每通 0.05 次，每轮调用组轮次占比 58%、每通 5.10 次，调用次数相差约 94 倍，按分钟费用低约 80 倍。中位轮次延迟快 0.59 s，95% 区间为 0.54–0.64 s。任务成功按打分 65.2% 对 59.8%，McNemar 的 p 值为 0.38，差值区间为 -4.4 至 +15.1 个百分点，等效性需要更大样本确认。规则成功 76.1% 对 73.9%，差异同样在抽样波动范围内。本地闭环轮次在每轮调用组中位更高，延迟差包含引擎路径差异，大模型调用时长为其中一部分。

|  | (B) Ermis Decide | (A) LLM on every turn |
| --- | --- | --- |
| Task success, LLM judge | 65.2% [55.1, 74.2] | 59.8% [49.6, 69.2] |
| Caller turns answered with an LLM call | 0.7% | 58% |
| Turn latency p50 / p90 (s) | 0.97 / 2.58 | 1.56 / 3.30 |
| LLM cost per call minute (US\$) | 0.0000054 | 0.00045 |

左图为上述调用次数与延迟的柱状对照，左侧纵轴为每通调用次数，右侧纵轴为从说话结束到智能体音频的秒数。阅读时注意深色为中位、浅色为 90 分位，本地决策中位 0.97 s、90 分位 2.58 s，每轮调用组中位 1.56 s、90 分位 3.30 s。

[![原论文 Figure 2：Ermis Decide vs. an LLM on every turn (paired pt-BR battery, 92 calls per arm, Turin test machine,…](https://arxiv.org/html/2612.12906v1/fig_decide_vs_llm.svg)](https://arxiv.org/html/2612.12906v1/fig_decide_vs_llm.svg)

*论文图 2：本地决策与每轮调用大模型在调用次数与轮次延迟上的配对对比（原论文 Figure 2）。*

图后回到轮次边界的核心发现。Turin 生产配置下三档校准到误切 10% 预算时延迟相近，延迟档 745 ms、均衡档 722 ms、准确档 819 ms，原始误切率分别为 45.0%、17.8% 与 12.1%，决策中位分别为 341 ms、561 ms 与 701 ms。关闭推测把校准点从 925 ms 优化到 872 ms，原始误切从 11.8% 升到 38.9%。下图横轴为校准延迟或决策延迟，纵轴为原始误切率，左右两面板分别对应两种横轴，蓝色为葡萄牙语、黄色为英语，灰色为历史版本。

[![原论文 Figure 4：Calibrated latency hides premature closures (eot-bench, human speech over 8 kHz \\mu-law, 400…](https://arxiv.org/html/2612.12906v1/fig_latency_trap.svg)](https://arxiv.org/html/2612.12906v1/fig_latency_trap.svg)

*论文图 4：校准延迟相近但原始误切率相差可达 3.7 倍的延迟陷阱散点（原论文 Figure 4）。*

成本公式把容量换算为每分钟计算成本，分子为云主机每小时标价，分母为 60 分钟乘以平均利用率与并发路数。公式中 \(c_{min}\) 为每分钟每路语音层计算成本，\(C_{VM}\) 为主机每小时价格，\(u\) 为平均利用率，\(N\) 为并发路数。利用率越低分母越小，单路成本越高。并发路数来自参考容量，Flash 取 24 路、Pro 取 12 路。按下式计算得到 Flash 在满载与 30% 利用率下分别为 0.00021 与 0.00070 美元每分钟。

\[c_{\text{min}}=\frac{C_{\text{VM}}}{60\,u\,N},\]

公式后落实容量数字。标准 sweep 在独占 Turin 机上 Flash 到 24 路全部成功，28 路开始出现合成失败，中位端到端从 214–324 ms 变化到 683 ms。Pro 到 12 路全部成功，16 路开始失败。生产 16 路持续 25 轮压测 400 轮全部完成，中位 0.36 s、95 分位 0.43 s。带真实大模型的现实压测到 48 路全部完成，中位约 1.07–1.13 s，其中语音层约 0.45 s、大模型约 0.65 s。端到端从轮次闭合计时，计时起点在端点之后，数值对应低于呼叫方感知的延迟口径。

### 转写档位打平、英语未调谐与外部基准的诊断性对照

#### 转写模式的配对比较

转写模式研究是当前引擎的参数证据，92 通配对、Turin 机、随机种子固定。五臂分别为延迟、均衡、准确、快读单路与高精度单路。打分成功在 59.8–64.1% 之间，两两 McNemar 的 p 值位于 0.45 以上。延迟档中位比均衡快 166 ms，区间为 -214 至 -125 ms，快读单路比均衡快 275 ms。高精度请求在 800 ms 帽内约 97% 到达，中位 217–321 ms。单看仿真电池，双路与单路成功率接近，等待策略对成功率的贡献在本组识别器下居于次要位置。

下表列出五臂的成功率、呼叫方感知延迟、文本来源与高精度等待行为。阅读时注意快与高精度的占比列，延迟档 55% 轮次走快文本、34% 走高精度文本，均衡与准确档约 89% 走高精度，快读单路 87% 走快文本。超时占比与高精度延迟共同说明等待帽触发比例低，高精度中位延迟与超时率一起决定了感知延迟的分布形态。

| Arm | Judge [95% CI] | Rule | p50 [95% CI] | p95 |
| --- | --- | --- | --- | --- |
| latency (default then) | 60.9 [50.7, 70.2] | 72.8 | 821 [784, 851] | 4577 |
| balanced | 62.0 [51.7, 71.2] | 71.7 | 987 [952, 1036] | 4182 |
| accuracy | 64.1 [53.9, 73.2] | 76.1 | 1092 [1018, 1216] | 4612 |
| Fast only | 63.0 [52.8, 72.2] | 73.9 | 712 [677, 755] | 4300 |
| Precise only | 59.8 [49.6, 69.2] | 75.0 | 1094 [1063, 1147] | 4523 |

本表横向规律是成功率不分高下而延迟分出层次。五臂裁判成功率落在 59.8–64.1% 区间且配对检验均未达到显著水平，规则成功率同样接近，说明在当前识别器下等待策略未改变成败。延迟差异来自文本来源，快读单路中位 712 ms 最低，高精度单路中位 1094 ms 最高，延迟档以 55% 快文本换得 821 ms 中位。超时触发仅 0–3.1% 且高精度中位 217–321 ms，说明 800 ms 上限很少成为瓶颈，均衡档用约 166 ms 代价换取约 89% 高精度占比。

#### 人声修正与英语诊断

表后用人声数据补充仿真结论。同一 Turin 生产配置在 400 轮葡萄牙语人声上，延迟档原始误切 45.0%、均衡 17.8%、准确 12.1%，决策中位 341 ms、561 ms 与 701 ms。仿真呼叫方句中停顿稀疏，真人在口述证件与地址时出现犹豫，电池对提前收轮差异的灵敏度偏低。生产默认因此从延迟改为均衡，延迟档面向短答菜单与优质线路，均衡档在人声与仿真之间取得更稳妥的折中。

英语诊断属于反向对照。通用英文配置在 92 通仿真上严格完成 39.1%，中途被切 24%，幻听 51 条，其中 39 条在差通道，首文本词错率 31.9%。换用通用 16 kHz Zipformer 快读后，8 kHz 首文本词错率升到 64.0%，严格完成降到 13%。Full-Duplex-Bench v3 上该英文链路工具选择准确率达 0.909，总通过率 0.48，高于云端级联的 0.45，打断率达 46.5%，住房与旅行证件类参数准确率偏低。这组对照显示强推理对电话听觉层校准差异的补偿作用有限。

#### 外部基准的诊断读法

外部基准读作诊断参考。v1.0 上 Ermis Voice 暂停抢话 23.4%、附和抢话 1.8%，开放全双工模型对应 58.4–98.5% 与 32.7–100%，云端 GPT-Realtime 为 0.01 与 0.00。平滑接话 0.955 与用户打断 1.000，开放 CPU 级联为 0.995 与 0.915，单次运行差距处于运行噪声范围内。eot-bench 上关闭推测后葡萄牙语 872 ms 与 741 ms，与 GPT Realtime 2 的 888 ms 与 749 ms 区间几乎完全重叠，Soniox 与 LiveKit 在 10% 预算下的数值低于 Ermis Voice 各配置。跨带宽比较统一注明对方为 16 kHz 离线、己方为 8 kHz 实时。

### 有效性边界、复现核对与电话部署选型建议

#### 仿真评分与端点校准的限度

内部效度威胁首先来自仿真与评分。仿真呼叫方与合成通道、拼接犹豫不能代替真实客户，干净通道首文本词错率在容量运行中达 35–42%，说明通道校准未经验证。大模型打分未经人工标注校准，应以规则校验为主。转写模式只用单一种子与 92 通，无空跑对照，无法估计同配置重跑的翻转率。葡萄牙语电池跨多个引擎版本，文本对照只解释 240 通中的 95%。端点工作点在报告轮上事后调优，保持集上超预算比例达 40–50%，英文 Turin 三档在 5% 预算下不可达。v1.0 每格单次运行，0.955 对 0.995 的差距可能只是噪声。

归因执行过程决定了上述数字的含义。同一 240 通在音频输入与纯文本输入下重放，若纯文本成功而音频失败则记入音频路径，并以音频运行首次偏离对照运行的轮次判定类别，分为未听到、提前关闭与误识别三类，该分析本身不设延迟类别。转写模式在隔离的 16 核 Turin 机上以相同 92 通种子重放多档，每档 4 智能体乘 8 画像乘 3 通道，3 路并发，成功率同时给出规则校验与大模型打分，延迟在呼叫方侧感知测量，配对差异用精确检验与自助区间判断。

端点调优方式同样需要说明。工作点来自基准的静音策略，对每档决策器的轮次结束判定施加判定阈值、动作延迟与超时并按官方定义扫描，发布系统与自研系统均在同一 400 轮上调优并报告。为了衡量乐观程度，原文在随机半数轮次上调优并在另半数上检验，重复 200 次分层划分，同时做 2000 次轮次自助并在每次重调策略。保持集上延迟平均不变，误切率却经常超过预算，这与已发布检测器一致，比较只在区间分离时成立。

#### 口径、覆盖与复现核对

构念与外部效度同样受限。v1.0 只报告抢话与接话时机，不评内容相关性，因为开放问答很少触发本地意图与槽位，相关性主要反映客户大模型而非语音层。容量端到端从轮次闭合计时，低于呼叫方感知延迟，只有生产数字为呼叫方侧。生产压测客户端与服务同云、无公共电话网传输，未跑真实运营商线路、未跑商业基线、未做人工听测。英文电池用未调谐配置与合成英语声音，口音覆盖不足，已发布基线多为宽带与不同测试线束，不能直接排序。

复现核对需要区分三件事。代码与校准音频为计划发布，其当前是否公开可用尚无法确认，当前不能直接运行完整电池。被测系统为商业应用编程接口，复现依赖 0.5.3 与 0.5.4 版本可用性。数据方面，情感 415 句在文中给出仓库链接，其当前是否公开可用尚无法确认，私有电话与语音消息只给聚合指标，第三方人声库受各自许可约束，派生 8 kHz 音频再分发需先满足许可，客户通话未被使用，未来若用需符合巴西数据保护法。

工程选型可按证据分区。事务性巴西葡萄牙语电话、日间波峰与无 GPU 高并发场景适合该架构，参考容量与均衡默认、关键字段等待高精度重读是前提。任务型英语电话目前为试验性，缺少专用 8 kHz 电话识别器与槽位归一化。开放宽带闲聊与表现力优先场景超出范围，宽带全双工模型响应更快且本文没有人工听测证明自然度更高。价格比较必须同口径，计算成本对计算成本、标价对标价，客户大模型与电话费另计，本地决策省下的是第三层调用而非语音层本身。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：电话音频为 8 kHz μ-law，20 ms 分帧实时流式传输，带通 300–3400 Hz，三档线路噪声 28–35 dB、18–22 dB 与 12–15 dB，合成侧同时报告 24 kHz 干净音频与 8 kHz G.711 通道，生产延迟为端到端从说话结束到首个音频包。
- **训练与评测数据**：仿真电话库含葡萄牙语 1,303 通多智能体多画像呼叫约 18.8 小时音频，另有 92 通配对库与英文 92 通诊断库，真人部分为 eot-bench 葡萄牙语 400 轮与英语 400 轮、Full-Duplex-Bench v1.0 592 样本与 v3 100 样本，识别评测用 Common Voice 葡萄牙语 500 句与 CORAA 500 句及私有 CallCenter 500 句与 WPP 198 条。
- **算力与训练耗时**：功能评测主要用双路 Intel Xeon Gold 6230R 测试服务器，延迟容量与成本基准用独占 16 vCPU 30 GB 内存 AMD EPYC 9J45 Turin 云主机，另有 Genoa、Xeon 8358、Xeon 6354 与 AmpereOne 的探索性高装载运行，生产压测在 Ermis Voice 生产应用编程接口云内完成。
- **核心超参数与配置**：会话选项含 profile 与 transcription_priority 取 balanced 等五档，precise_wait_ms 按配置最高 800 ms，turn_detection 可选 smart_turn 或 silence，vad.min_silence_ms 默认 400 ms，early_turn 默认推测且 pause_ms 默认 160 ms，barge_in 需持续 150 ms，waiting 默认 800 ms，guard 连续 3 轮不清则放弃。
- **推理速度与部署开销**：参考容量为单台 Turin 机 Flash 24 路并发或 Pro 12 路并发，语音层计算成本 0.00021–0.0014 美元每分钟随档位与利用率变化，生产 16 路持续压测中位 0.36 s 与 95 分位 0.43 s，带真实大模型现实压测中位约 1.1 s，其中约 0.45 s 为语音层。
- **开源产物与协议状态**：论文说明评测脚本与校准音频计划随后发布，当前被测系统为商业应用编程接口，情感分类 415 句数据集在正文给出仓库链接，私有 CallCenter 与 WPP 仅发布聚合指标，复现依赖 0.5.3 与 0.5.4 版本与云主机配置。
- **附录与补充材料要点**：附录给出成本公式推导与利用率敏感性、Layer 2 外置的高装载探索容量、多云 CPU 机型对照表、商业平台按分钟标价与口径对照，以及作者声明的内部效度、构念效度与外部效度威胁与复现限制。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.12906v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：92 对配对通话中 Ermis Decide 将 LLM 调用占比从 58% 降至 0.7% 且中位时延低 0.59s，成功率 65.2% 对 59.8% 无显著差异，体现省 LLM 效率优势但非完成率超越。

- 核心优势：Listen Pro 在 Common Voice 葡萄牙语 16 kHz 上 WER3.8 低于 Whisper large-v3-turbo 的 6.5 且 bootstrap 区间不重叠，但在 Full-Duplex-Bench v3 上 0.480 仍低于 GPT-Realtime 的 0.600，胜出与落后并存。

- 核心优势：Turin 生产配置下 balanced 校准时延 722 ms 与 latency 的 745 ms 接近但原始误切 17.8% 远低于 45.0%，并经 speculate=False 消融验证推测机制因果作用。

- 主要短板：合成仅报告 UTMOS 约 3.24–3.60 且经 8 kHz 通道下降约 0.45，未做任何人工听测，仅凭代理指标不能支撑人类感知更优结论。

- 主要短板：英语未调配置严格完成率仅 39.1% 乃至 13%、首字 WER 达 64.0% 且打断率 46.5%，eot-bench 英语 5% 预算下无可用操作点，跨语种泛化缺失。

- 主要短板：摘要总数 2039 与分项 1303+552+184+92 合计 2131 存在字面算术出入且原文未解释，构成表文矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
