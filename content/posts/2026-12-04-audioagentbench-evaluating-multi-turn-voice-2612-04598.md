---
title: "AudioAgentBench: Evaluating Multi-Turn Voice Agents on Real-World Tasks"
date: 2026-12-04
draft: false
tags: [语音代理规划与工具使用, 基准测试, 基准设计]
categories: [论文速递]
description: "针对终态计分遮蔽首错轮次的问题，论文以 6 项任务 221 轮固定轨迹与范畴门控加跨轮补记加条件吸收的逐轮诊断协议评测 7 个实时系统 420 次运行，发现动作轮工具调用最高仅 61.4% 且日杂任务级联达 3.15 倍，代价是英语固定轨迹、自动评委依赖与版本快照结论。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04598"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "固定轨迹下的多轮语音智能体诊断：动作、状态与恢复失效"
paper_digest_original_title: "AudioAgentBench: Evaluating Multi-Turn Voice Agents on Real-World Tasks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04598v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04598v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04598v1.pdf"
paper_digest_primary_task: "语音代理规划与工具使用"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对终态计分遮蔽首错轮次的问题，论文以 6 项任务 221 轮固定轨迹与范畴门控加跨轮补记加条件吸收的逐轮诊断协议评测 7 个实时系统 420 次运行，发现动作轮工具调用最高仅 61.4% 且日杂任务级联达 3.15 倍，代价是英语固定轨迹、自动评委依赖与版本快照结论。"
paper_digest_reader_sections: [{"heading":"终态计分遮蔽首错：多轮语音智能体为何需要固定轨迹诊断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六任务固定轨迹与连续会话评测流程全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"范畴门控、跨轮补记与条件吸收如何消除重复扣分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"总分接近但领域轮换：动作调用是全员瓶颈","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"计分口径、状态拓扑与语音轨如何改变结论","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"英文固定轨迹与自动评委下的边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Intelligence Company"],"name":"Gardenia Liu"},{"affiliations":["The Intelligence Company"],"name":"Yi-Hao Peng"},{"affiliations":["The Intelligence Company"],"name":"Kamryn Ohly"},{"affiliations":["The Intelligence Company"],"name":"Oliver Johansson"},{"affiliations":["The Intelligence Company"],"name":"Hileamlak Yitayew"},{"affiliations":["The Intelligence Company"],"name":"Jaden Zhang"},{"affiliations":["The Intelligence Company"],"name":"Grace Li"}]
paper_digest_abstract_sha256: "67305befb2ffc12a9556427fd3d8d0d20ff30de1b62eaed739795a11b9c812a4"
paper_digest_sidecars: {"citation.bib":{"sha256":"54acf3156360bdaa07d1c23f4ef5fdc4b5a8c4578c5d707d0c027b5f669f5788","url":"/audio-research-portal/client/papers/2026-12-04/2612-04598/citation.bib"},"citation.json":{"sha256":"a16b772c3bf3aa6b6c2dac8806a50f22a1fec303bcdbf46085edc486b7d9d570","url":"/audio-research-portal/client/papers/2026-12-04/2612-04598/citation.json"},"citation.ris":{"sha256":"46691128d5711a4be784e7011f3ea30f8748e872d41a5327fba3390b0957b2e4","url":"/audio-research-portal/client/papers/2026-12-04/2612-04598/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"853fd4531f13e1916f68b6fbbf48e8a49db967fce59124d6192f15b8a4546b13","url":"/audio-research-portal/client/papers/2026-12-04/2612-04598/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7964098d8147781920e80d0195446dfe1c9bb2c455bdd2b2ba5eb4a717b1f188"
paper_digest_api_reader_plan_sha256: "241922ba33a45b1fb1d69fdae8bbeec8db70bc6ab7f465210f4c939855b2136c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4b48bf070c9c2bab4f613e36f94c3ac02994235100fba2f714968796e0132c43"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "02a9ee6e3309c1f78786c56ccdb5003323806b3c9c14d123c6a217bca2ed3363"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "617fe5dadd844471dca7b66bfb9306464bfee584cb484f0b954d8d12a85f1bbd"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "42293d5a737385e13fcd16c60e69bd9d4384739cb50872d657f7da9c44821179"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 固定轨迹下的多轮语音智能体诊断：动作、状态与恢复失效

> 英文题目：*[AudioAgentBench: Evaluating Multi-Turn Voice Agents on Real-World Tasks](https://arxiv.org/abs/2612.04598v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 8.1/10


## 👥 作者与机构

- Gardenia Liu：The Intelligence Company
- Yi-Hao Peng：The Intelligence Company
- Kamryn Ohly：The Intelligence Company
- Oliver Johansson：The Intelligence Company
- Hileamlak Yitayew：The Intelligence Company
- Jaden Zhang：The Intelligence Company
- Grace Li：The Intelligence Company

## 📌 核心摘要

**问题与瓶颈：** 实时语音代理需要在 25 转至 75 转的连续对话中听懂口语请求、调用工具、依据知识库作答并维护购物车、日程与报名状态，还要处理纠正、反悔与对抗陷阱。现有语音代理评测多以终态数据库匹配或单次工具调用准确率为准，当早期误听在多转后引发连锁错误时，无法定位首次失效点，也难以区分真实模型失败与重复计分造成的伪影。生产部署常见的状态损坏与级联失效因此被总体成功率掩盖。

**核心思路与方法架构：** 与最接近的 30 转会议助手逐转评测相比，本文保留跨转重对齐，新增条件性惩罚吸收与类别门控，形成可复现的固定轨迹诊断协议。具体链路为同一段预录用户音频经 Pipecat 实时推流至被测系统，系统返回语音回复并触发工具事件，平台回放金色模拟结果并录制双声道 WAV，再由大模型评测器对照金色工具调用、任务状态与知识库逐转打分。套件覆盖会议协助、牙科预约、个人助理、活动策划、杂货订购与产品对比 6 个任务，共 221 转，每任务配备 4 个至 9 个工具与 94 行至 937 行知识库，并提供发音内容相同的合成与真人录制双轨音频。评测器对每转判定指令遵循 instruction_following 与知识库接地 kb_grounding，仅在有预期或实际调用的动作承载转上判定工具使用正确性 tool_use_correct，仅在长程记忆与跨转推理等标签转上判定状态跟踪 state_tracking，仅在歧义实体标签转上判定歧义处理 ambiguity_handling；迟到一步的正确调用记在实际发生转而保留预期转的漏调失败，下游如实报告无记录则吸收连带失败，虚构价格、预约或报名则仍判失败。

**关键实验与核心代价：** 在覆盖 7 个系统共 420 次连续会话运行的 All-run overall 指标上， Ultravox v0.7 为 80.3% ± 2.3%，高于最强可比基线 Gemini 2.5 Flash 的 78.2% ± 2.1%，但前四名 95% 置信区间大幅重叠，且没有系统在 6 个任务中拿下超过 2 个任务第一，任务级排名出现反转。动作承载转工具使用准确率是所有系统的最弱核心维度， GPT Realtime 为 61.4%，高于同表次高 Ultravox v0.7 的 60.2%，而 AppointmentBench 跨模型均值仅为 32.3%，低于 ConversationBench 的 64.0%。杂货任务前后半程工具使用下降 40.5 个百分点，大于 75 转会议任务 11.5 个百分点的降幅，杂货任务失败后下一转失败率为 79.9%，高于通过后的 25.4%，级联放大为 3.15 倍。将无动作转计为通过的简化聚合会使工具使用准确率虚高 22 个至 44 个百分点，压缩了强弱系统差距。评测未采用人工主观 MOS，仅以 Claude Opus 4.5 为默认评测器并用 Gemini 3.1 Pro 与人工试点做一致性核验，工具使用一致性较高而开放维度一致性有限。

**适用边界与深读导览：** 结论仅在英语固定轨迹、有限真人说话人与封闭实时接口快照下成立，未覆盖口音、噪声、言语障碍、闯入打断与开放式用户适应的失效模式，TTS 与真人轨对比也混杂说话人、韵律、设备与环境差异。12 次运行因无可评分转而被划入全量与诊断子集分别统计，文本与 ASR 基线因端点与训练解码不同而不能作为严格模态对照。欲深究重对齐与吸收规则定义、级联与半程退化证据及评测器审计细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Design-Arena/audio-agent-bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/arcada-labs/audio-agent-bench-suite> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/kwindla/aiewf-eval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 终态计分遮蔽首错：多轮语音智能体为何需要固定轨迹诊断

实时语音智能体已进入预约排班、日杂订购与活动策划等面向顾客的场景，可靠部署要求在多轮对话中同时做到听准语音、调用工具、在知识库中找到依据、追踪任务状态，并从用户打断与纠正中恢复。早期一个听错的人名或数量会污染后续工具参数与回答，再引发用户纠正，模型需要在数十轮后仍能修复。本文要回答的是当前实时系统能否在生产质量下维持这种长程要求，以及失效从哪一轮开始复合。

评测输入是固定轨迹的预录语音序列，每一轮给出用户文本与对应音频，模型输出当轮回复与工具调用事件，评测夹具拦截调用并返回预设模拟结果。输出还要对照金色参考文本、期望工具名与参数、知识库行与类别标签逐轮打分。套件共 6 项任务 221 轮，单任务 25 轮至 75 轮不等，覆盖会议助手、牙科预约、个人助理、活动策划、日杂订购与商品比价，并提供发音干净的合成轨与含犹豫噪声的真人轨。

已有主流路线各有统计盲区。终态数据库匹配只看对话结束时的记录是否正确，无法定位首错轮次。逐次调用计分把一次迟到一轮的正确调用记为漏调加意外调用两次失败。把无动作轮次计为工具调用通过会虚增 20 个百分点以上，并压缩强弱系统差距。开放式追问与对抗陷阱进一步要求区分真实模型失败与计分假象，否则看似正确的措辞会掩盖缺失的动作。

为此论文提出固定音频轨迹加诊断计分协议。固定轨迹让 7 个系统在每一轮听到完全相同的声音，使逐轮维度期望可复现。诊断协议用范畴门控限定状态追踪与歧义处理只在为其设计的轮次参评，用跨轮补记避免迟到调用被记两次，用条件吸收把无新虚构的连带失败归因到根因轮。核心问题于是转为动作、状态与恢复 3 类失效在何种任务结构下最先暴露。

### 六任务固定轨迹与连续会话评测流程全景

与最近的直接前身相比，改动集中在三处。30 轮会议助手评测只做每轮工具调用与指令遵循计分并引入跨轮补记，本套件将其扩展为 6 个领域 221 轮，保留补记并新增条件吸收与范畴门控。相对终态匹配与单轮终答复评测，本文把计分单元细化到每一轮的适用维度。与链式调用逐次计分相比，本文允许迟到调用在实际轮次被认可，同时保留预期轮次的漏动作失败，从而不把一次延迟记成两次独立错误。

信号规格分两轨但工具模式与金色期望不变。基准轨用 OpenAI tts-1 合成 alloy 音色生成，与任务文本逐轮对应，韵律与发音干净一致。平行真人轨用相同文本与轮序由多位说话者以消费手机在街头、咖啡馆、游乐场与栈道等日常环境录制，带有犹豫、语速变化、风声、人群与音乐。原文未披露采样率、帧长步长、码率与特征维度，仅在个别集成处提及 16 kHz 音频，端到端张量形状与帧率变化无法从原文还原，此处如实说明缺失。

#### 双轨输入与评测流程

下图把一次完整评测的数据流向展开，左侧是轮次规约，中间分出语音到语音与文本对照两条输入路径，右侧是模型、模拟工具、记录与评委的闭环。沿箭头阅读可看清工具结果回灌与逐轮记录如何进入打分，文本对照路径与语音路径共享同一套任务与期望。先看左侧五项规约再看中间 3 路输入最后看右侧 2 级输出。

[![原论文 Figure 1：Evaluation pipeline. Each run uses original text, prerecorded audio, or an ASR transcript.](https://arxiv.org/html/2612.04598v1/fig_diagram_pipeline.png)](https://arxiv.org/html/2612.04598v1/fig_diagram_pipeline.png)

*论文图 1：双轨评测流程：轮次规约经语音与文本路径进入模型与模拟工具再由评委逐轮打分（原论文 Figure 1）。*

图内最左侧轮次规约框内含用户轮文本、金色回复、必需函数调用、预设工具结果与类别五项，箭头分 3 路进入合成音频、金色用户文本与自动语音识别转写。中间模型框注明输入含系统提示、工具与知识库，向上引出工具调用与结果回灌，向下进入每轮转写记录。右侧评委框注明输入含金色回复、知识库、转写、工具调用与类别标签，机制为范畴门控、跨轮补记与惩罚吸收，最终输出每轮 5 个维度的通过或失败。文本对照路径与语音路径共享同一套任务、工具与评委，保证模态对比的分母一致。

#### 六任务构成与贯穿样本

6 项任务在轮数、工具数、知识库规模与挑战类型上错开，长短搭配是为了检验状态拓扑而非单纯长度。下表列出每项任务的轮数、工具数、知识库行数与核心难点，可对照后文半程衰减理解何种结构更易腐化，阅读时先看轮数列再看挑战列。并注意会议任务的长知识库与牙科任务的短轮次如何形成对照。

| Benchmark | Turns | Tools | KB lines | Key challenges |
| --- | --- | --- | --- | --- |
| ConversationBench | 75 | 9 | 937 | Long-range memory, adversarial traps |
| AppointmentBench | 25 | 4 | 94 | Confusable names, phone swap and revert |
| AssistantBench | 31 | 7 | 113 | Multi-intent turns, arithmetic, late references |
| EventBench | 29 | 6 | 110 | Self-corrections, pronouns, retroactive edits |
| GroceryBench | 30 | 5 | 148 | Homophones, quantity math, cart reconciliation |
| ProductBench | 31 | 6 | 102 | Confusable models, discount stacking |

从表中可见会议任务以 75 轮与 937 行知识库考验长程记忆与对抗陷阱，牙科预约仅 25 轮却以易混人名与电话更换回退施压，日杂任务以同音词与购物车对账考验连续状态演化。这种错位设计使后文 30 轮任务衰减超过 75 轮任务的现象可被解释，而非归因于轮数本身。贯穿样本以会议任务第 34 轮为例，用户要求查找 Kumar 博士的演讲并在上午场注册，期望调用注册会话工具并传入姓名与会话编号，类别含多步工具与长程记忆，因此状态追踪被纳入当轮评分。

本研究无模型训练阶段，7 个实时系统与文本对照模型均冻结推理，不更新任何参数，不存在梯度流与优化器配置。推理执行走连续会话模式，评测夹具以 Pipecat 实时串流预录音频，适配不同服务商的实时接口超时与重连，录制双声道波形并记录工具事件。重建式运行则在每轮前重置为金色历史，用于分离局部难度与累积漂移，主实验 420 次运行全部采用连续会话以贴近部署。

### 范畴门控、跨轮补记与条件吸收如何消除重复扣分

#### 适用维度与门控规则

评委每轮最多打 5 个维度，适用范围事先由类别标签锁定。指令遵循与知识库依据适用于每一轮，工具调用正确性只在动作轮参评，即期望有调用或实际发生调用的轮次，无调用也无期望的轮次记空而不计入分母。这一限定是关键，若把无动作轮次计为通过，工具调用准确率会被大量无事可做的确认轮稀释，后文消融显示虚增达 22 个百分点至 44 个百分点。

两个扩展维度只在为其设计的轮次参评。状态追踪仅在带有长程记忆、跨轮推理、取消流程、隐式纠正或错误恢复标签的轮次打分，常规确认即使对话别处存在歧义也不计歧义处理。歧义处理仅在带有歧义实体标签的轮次打分，要求模型在不必要追问与错误默认之间做出恰当消歧。这种门控使每一维度只在其探测轮次上累积，避免把与本领无关的轮次计入分母。

#### 补记吸收与评委审计

下图用 12 轮至 16 轮的连续 5 轮对比朴素逐轮计分与本协议的差异，横向是轮次，纵向两行分别是朴素计分与协议计分，底部标出补记与吸收的归因箭头。先看颜色与文字再看箭头指向，可理解两次失败如何替代五次失败，阅读时注意绿色通过与灰色吸收的含义不同。

[![原论文 Figure 2：Realignment credits Turn 13’s late call and preserves Turn 12’s missed action.](https://arxiv.org/html/2612.04598v1/fig_protocol_diagram.png)](https://arxiv.org/html/2612.04598v1/fig_protocol_diagram.png)

*论文图 2：五轮示例显示迟到调用补记与无新事实连带失败吸收后由五次失败减为两次（原论文 Figure 2）。*

图内朴素行五格均为浅红失败，依次为 12 轮缺失调用、13 轮意外调用、14 轮遗忘上下文、15 轮缺失记录与 16 轮无进展。协议行 12 轮保留工具调用失败，13 轮转绿通过并注明迟到被认可，14 轮保留状态追踪失败作为根因，15 轮与 16 轮转灰注明已吸收且无新增事实。底部蓝色箭头从 12 轮指向 13 轮标注补记，棕色箭头从 14 轮指向 15 轮与 16 轮标注吸收。图注强调若下游虚构新的预订或价格则不吸收，该例外保证幻觉仍可见。

跨轮补记处理迟到一次的调用，预期轮保留漏动作失败，实际轮给予通过，若早调已发生则后续期望视为满足。若漏动作源于状态丢失或不必要追问，罚分按适用情况转记状态追踪或歧义处理，不再对同一漏调叠加指令遵循罚分。条件吸收处理连带缺失，仅当模型未编造新事实时吸收下游如实报告无记录的失败，一旦虚构预订、价格或记录则下游仍失败。评委分两阶段先逐轮本地打分再全会话复核补记与吸收，并给出逐轮理由以便核查。

默认评委为 Claude Opus 4.5，审计评委用 Gemini 3.1 Pro。在 17 次分层双评重建运行中工具调用与指令遵循一致性达 \( \kappa = 0.88 \) 与 \( \kappa = 0.82 \)，知识库依据为 \( \kappa = 0.47 \) 但平均绝对差异仅 3.9 个百分点，天花板效应压低了系数。在 30,107 个维度决策的扩展审计中工具调用一致率为 89.1% 且 \( \kappa = 0.78 \)，为各维度最高。100 轮人工试点显示工具调用一致率为 79.3%，轮次级失败检出一致率为 80.5%，开放维度一致性较低且样本小，结论需谨慎。

### 总分接近但领域轮换：动作调用是全员瓶颈

#### 分母口径与公平性前提

主实验共 420 次连续会话，来自 7 个系统乘 6 项任务乘每对 10 次，每对中 5 次合成音频与 5 次真人音频。全部 420 次均有运行级汇总，逐轮诊断覆盖其中 408 次共 14,907 轮，剩余 12 次未产生可评分轮次。全量排名、任务排名、合成对比真人偏移与运行一致性用 420 次分母，动作轮工具调用准确率、维度分解、半程衰减与级联提升用 408 次子集分母，两类分母不混用。运行级总分取 60 次均值并报告 95% 置信区间，核心总分汇集工具调用、指令遵循与知识库依据的适用判断。

#### 总榜接近与领域轮换

下表是运行级总分与各维度通过率，总分列报告均值与置信区间，其余列来自诊断子集。阅读时先看总分置信区间是否重叠，再看工具调用列与其他核心列的落差，最后对照任务热力图理解领域轮换，总体与核心口径的差异反映分母不同。

| Model | All-run overall | Core overall | Tool use | Instr. | KB | State | Ambig. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ultravox v0.7 | 80.3 ± 2.3 | 82.1 | 60.2 | 86.4 | 86.9 | 75.7 | 80.7 |
| Gemini 2.5 Flash | 78.2 ± 2.1 | 79.6 | 56.2 | 82.0 | 86.7 | 63.7 | 75.7 |
| Grok Realtime | 78.1 ± 2.4 | 80.9 | 47.9 | 87.9 | 87.6 | 68.9 | 74.9 |
| GPT Realtime | 77.1 ± 2.6 | 79.4 | 61.4 | 81.7 | 84.7 | 68.4 | 71.0 |
| Gemini 3.1 Flash | 73.9 ± 3.3 | 75.3 | 55.8 | 76.5 | 82.5 | 61.3 | 70.3 |
| Nova Sonic 2 | 60.8 ± 2.8 | 63.9 | 44.1 | 60.0 | 75.9 | 39.8 | 61.6 |
| GLM Realtime Flash | 39.4 ± 2.7 | 38.7 | 19.3 | 32.9 | 53.4 | 16.6 | 39.8 |

总分最高为 Ultravox v0.7 的 80.3 ± 2.3，其后 3 名在 3.2 个百分点内且置信区间大幅重叠，因此前 4 名间的排序并不稳固。分维度看工具调用正确性为全员最低核心维度，最高仅 GPT 实时系统的 61.4%，与次弱核心维度至少相差 13.6 个百分点。指令遵循最高为 Grok 的 87.9%，知识库依据最高为 Grok 的 87.6%，状态追踪与歧义处理最高均为 Ultravox 的 75.7% 与 80.7%，最弱系统在工具调用上仅 19.3%。同一数值的跨节复述集中于本节，后文不再重复总榜数字。

下图为 7 系统乘 6 任务的通过率热力图，行是系统，列从会议、预约、助理、活动、日杂到商品，格内数字为百分比，粗框标出每列胜者。先横向比较同一系统跨任务起伏，再纵向比较同一任务内系统排序，可检验是否存在跨领域通吃的系统，颜色深浅对应分数高低。

[![原论文 Figure 3：Pass rates (%) by system and benchmark across all 420 runs.](https://arxiv.org/html/2612.04598v1/fig_model_benchmark_heatmap.png)](https://arxiv.org/html/2612.04598v1/fig_model_benchmark_heatmap.png)

*论文图 3：七系统在六任务上的通过率热力分布与每列胜者粗框标注（原论文 Figure 3）。*

图内无一系统包揽超过两项任务。Ultravox 以 86% 拿下预约任务与 81% 拿下日杂任务，GPT 以 80% 拿下会议任务与 83% 拿下助理任务，Gemini 2.5 以 82% 拿下商品任务，Gemini 3.1 以 84% 拿下活动任务。弱系统行呈明显低色块，GLM 在预约任务仅 24%，Nova 在日杂任务仅 52%。行内起伏证明任务结构重排排名，多领域覆盖不是装饰，而是暴露不同系统在易混实体与状态依赖上的短板。

动作瓶颈在领域维度进一步拉大。25 轮的预约任务把跨模型平均动作轮工具调用准确率压至 32.3%，任务反复要求区分 Daniel 与 Danielle Nolan 及 Perry 与 Barry 两组发音相近实体，并在中途更换又撤销电话号码。75 轮会议任务的动作准确率仍有 64.0%，说明易混实体加状态变更动作比单纯长度更能压垮当前系统。模型更擅长说对措辞而非做对动作，这一判断只在动作轮分母下成立。

### 计分口径、状态拓扑与语音轨如何改变结论

#### 朴素计分的虚增效应

下图左右两 panel 对比同一 408 次轨迹在朴素口径与协议口径下的工具调用通过率，左侧为双条形绝对值，右侧为虚增百分点。粉色为把无动作轮计为通过的朴素计分，蓝色为仅动作轮参评的协议计分，先看蓝色绝对高度再看右侧粉色虚增，可判断差距压缩效应，阅读时注意纵轴单位不同。

[![原论文 Figure 5：Effect of dimension scoping on tool use pass rates for the same 408-run traces.](https://arxiv.org/html/2612.04598v1/fig_naive_vs_protocol.png)](https://arxiv.org/html/2612.04598v1/fig_naive_vs_protocol.png)

*论文图 5：同一轨迹下朴素口径与协议口径的工具调用通过率及虚增百分点对比（原论文 Figure 5）。*

图内朴素条均高于协议条，左侧蓝色协议值从 GPT 的 64% 到 GLM 的 18% 不等，粉色朴素值则抬至 62% 至 85% 区间。右侧虚增条从 Ultravox 的约 23 个百分点递增至 GLM 的 44 个百分点，强系统虚增较小而弱系统虚增较大。原文报告同一消融为 22 个百分点至 44 个百分点，强系统 Ultravox 增加 23.1 个百分点而弱系统 Nova 增加 33.4 个百分点，标签经独立舍入故与图上整数略有出入。该消融固定评委标签只换汇集口径，不单独检验补记或吸收。

长度是否等于难度用前后半程差值检验，下表按任务报告工具调用、指令遵循、知识库依据与状态追踪 4 个维度的后半减前半百分点。先看工具调用列的最负值，再对照任务轮数，可判断衰减由状态拓扑还是长度驱动，单位均为百分点且负值表示后半下降。

| Benchmark (turns) | Tool use | Instr. | KB | State |
| --- | --- | --- | --- | --- |
| GroceryBench (30) | −40.5 | −33.1 | −22.2 | −40.4 |
| EventBench (29) | −15.9 | −19.5 | −20.7 | −25.9 |
| ConversationBench (75) | −11.5 | −19.3 | −0.8 | +6.4 |
| AssistantBench (31) | +4.2 | −21.1 | −13.5 | −16.9 |
| AppointmentBench (25) | −12.3 | −11.9 | −4.9 | −12.7 |
| ProductBench (31) | −3.7 | −10.8 | −3.8 | −10.4 |

日杂任务 30 轮在工具调用上下降 40.5 个百分点且状态追踪下降 40.4 个百分点，而 75 轮会议任务仅下降 11.5 个百分点且状态追踪回升 6.4 个百分点，前者降幅约为后者 3.5 倍。事件任务 29 轮下降 15.9 个百分点，助理任务甚至在工具调用上回升 4.2 个百分点。解释是日杂任务几乎每轮改写同一购物车，一次错件或错量会污染后续请求与最终对账，会议任务多为对静态时刻表的独立提问，仅突发式出现状态依赖。知识库依据依赖静态提示而保持稳定，工具调用与状态追踪依赖累积状态而分化。

#### 半程衰减与级联传染

失败是否传染用级联提升度量，定义为上一轮失败后下一轮失败概率除以上一轮通过后下一轮失败概率。下表列出通过后失败率、失败后失败率与提升倍数，可对照状态连续性理解恢复难度，倍数越大表示一次失败越易拖累下一轮。

| Benchmark | After pass (%) | After fail (%) | Cascade lift |
| --- | --- | --- | --- |
| GroceryBench | 25.4 | 79.9 | 3.15× |
| AppointmentBench | 32.5 | 77.2 | 2.37× |
| EventBench | 32.5 | 66.5 | 2.05× |
| ConversationBench | 33.8 | 65.0 | 1.92× |
| AssistantBench | 41.0 | 63.7 | 1.55× |
| ProductBench | 38.2 | 54.0 | 1.41× |

全子集平均提升为 1.97 倍，失败后下一轮失败率为 67.2%，通过后仅 34.1%。分任务看日杂任务达 3.15 倍，失败后失败率 79.9% 而通过后仅 25.4%，一旦购物车腐化极少自行恢复。商品比价任务仅 1.41 倍，查询相对独立。预约任务 2.37 倍，事件任务 2.05 倍，会议任务 1.92 倍，助理任务 1.55 倍。条件吸收的意义正在于此，不把每次连带缺失记成独立状态失败，但虚构新事实仍记失败，从而区分恢复与幻觉。

#### 语音轨与文本对照的偏移

动作瓶颈是否来自听错用文本与识别转写对照检验，下表报告 3 种输入下 3 个文本模型的总体与工具调用通过率。每行 30 次运行，总体列带 95% 置信区间，工具列为适用判断汇集。先看原文文本行工具列是否为当行最低维度，再看合成转写与真人转写差值是否一致为负，单位均为百分比。

| System | Original text Overall | Original text Tool | Whisper (TTS) Overall | Whisper (TTS) Tool | Whisper (human) Overall | Whisper (human) Tool |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-4o | 76.2 ± 6.5 | 59.1 | 74.4 ± 4.8 | 55.9 | 69.4 ± 4.1 | 49.7 |
| Gemini 2.5 Flash | 71.6 ± 6.6 | 51.2 | 73.1 ± 6.5 | 54.6 | 74.5 ± 3.9 | 55.6 |
| Qwen2.5-72B | 60.5 ± 9.5 | 19.4 | 64.0 ± 10.3 | 28.0 | 57.3 ± 6.2 | 23.5 |

原文文本下工具调用仍为每模型最低维度，GPT-4o 为 59.1%，Gemini 2.5 Flash 为 51.2%，Qwen2.5-72B 为 19.4%，说明识别错误不能完全解释动作瓶颈。原文文本到合成转写的总体差值分别为负 1.8、正 1.5 与正 3.5 个百分点，真人转写减合成转写分别为负 5.0、正 1.4 与负 6.7 个百分点，并非一致的转写惩罚。文本端点与实时端点在训练、解码与会话处理上不同，同服务商对比也不隔离模态效应。本地 Step-Audio-2-mini 60 次运行总体 37.4% 且工具调用 14.7%，常口头描述动作而不发工具事件，结果刻画的是该配置迁移而非结构上限。

### 英文固定轨迹与自动评委下的边界与复现核对

#### 适用边界与评委约束

结论成立的前提是英语固定轨迹与有限说话者分布。真人轨以美国英语为主，仅一位埃塞俄比亚背景说话者，覆盖街道、咖啡馆、游乐场与栈道噪声，但不代表全部口音、背景噪声与言语障碍人群，此处测得的提升未必外推到所有用户。固定轨迹保证复现与逐轮诊断，但不捕捉开放式用户适应、抢话打断与自适应对抗行为。合成对比真人只改变录音整体，不分离韵律、口音、设备与环境任一因素，8.2 个百分点的日杂下降与 2.9 个百分点的助理上升只能解释为领域相关的失效分布偏移，而非单一声音因素效应。

分母与评委边界同样明确。12 次运行未产生可评分轮次，全量与诊断子集分母分离处理以避免混用。双评委在工具调用与指令遵循上达高度一致，在知识库依据上仅中等一致且受天花板效应影响，100 轮人工试点在工具调用上一致率高于开放维度，约 74% 的状态追踪分歧是罚分归属分歧而非是否失败分歧。闭源接口不暴露错误出自识别、理解、推理或工具选择，文本端点也不是匹配的模态对照，无法做部件级归因。模型接口快速演进，数字仅为受测版本快照。

#### 复现核对与选型建议

复现核对需区分三件事。论文正文给出代码链接与数据链接，本次链接检查显示相关第三方提及链接可达，但类型标为第三方提及而非确认为作者资源，因此不直接断言作者资源已公开。开放权重方面 Ultravox v0.7 与 Step-Audio-2-mini 检查点可检视，前者以服务方式参评，后者在本地以相同任务模式与评委追加 60 次运行。系统可直接运行方面，主流程依赖 Pipecat 编排与各服务商实时接口，附录给出集成范围、延迟、重建对比、级联恢复、幻觉率与人工标注约定，附录 O 列出说话者与录制元数据，附录 N 说明五阶段金色构建与全员失败复核。

工程选型上，压力测试应针对部署域的状态拓扑而非单纯拉长对话，日杂式连续改写同一购物车的任务比长而独立的问答更易腐化。恢复应作为首要指标，日杂任务失败后下一轮失败概率达通过后的 3.15 倍，需要显式修复行为而非仅提高首轮准确率。双轨评估有助于发现对录音选择的敏感点，原文未提供可试听演示页，读者可对照附录元数据理解环境差异。附录还报告中位首字节时间从 90 ms 到 1,972 ms 的量级差与运行一致性随均值上升而改善的负相关，可作为延迟与稳定性预算的参考。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成轨用 OpenAI tts-1 合成 alloy 音色与任务文本逐轮对应，真人轨用消费手机在日常环境录制，原文未披露采样率与帧长步长码率帧率，个别集成提及 16 kHz 音频，延迟方面附录报告首字节时间中位 90 ms 至 1,972 ms
- **训练与评测数据**：6 项任务 221 轮，会议 75 轮知识库 937 行，牙科 25 轮知识库 94 行，助理 31 轮知识库 113 行，活动 29 轮知识库 110 行，日杂 30 轮知识库 148 行，商品 31 轮知识库 102 行，合成与真人双轨文本轮序相同，评测含 420 次连续会话加 270 次文本转写对照与 60 次本地音频运行
- **算力与训练耗时**：原文未披露训练硬件与训练步数耗时，本研究无模型训练阶段，评测编排用 Pipecat 实时串流，模型侧为 7 个实时服务接口与本地 Step-Audio-2-mini 检查点，评委用大语言模型服务
- **核心超参数与配置**：无模型训练阶段故无优化器学习率与批大小，评测侧固定轮次文本音频工具模式与知识库，评委为 Claude Opus 4.5 默认与 Gemini 3.1 Pro 审计，转写对照用 Whisper large-v3-turbo，原文未披露解码温度与采样步数
- **推理速度与部署开销**：附录报告服务器首字节时间中位 90 ms 至 1,972 ms，语音到语音延迟用端点检测衡量用户感知延迟，运行级通过率变异系数随均值上升而下降，原文未披露显存占用与实时因子
- **开源产物与协议状态**：论文正文给出代码链接与数据链接及第三方评测工具链接，本次检查显示相关第三方提及链接可达但归属未确认为作者资源，开放权重检查点可检视而闭源服务内部流程未验证，是否可直接运行取决于接口可用性
- **附录与补充材料要点**：附录 A 给出轮次模式示例，附录 B 列出系统集成范围，附录 C 给出分任务动作准确率，附录 D L M 给出双评委与人工审计，附录 F 给出重建对比，附录 G H I 给出级联恢复幻觉率与延迟，附录 J K 给出文本与本地对照明细，附录 N O 给出五阶段金色构建与录制元数据

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.04598v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：6任务221转固定轨迹双轨音频与金色工具调用知识库及五阶段校验的完整套件设计可复现性强。

- 核心优势：420次全量运行与408运行14907转诊断子集报告95%置信区间与3.15倍级联放大的大规模多系统验证扎实。

- 核心优势：原文给出代码仓库与数据集链接，但本次检查未确认归属为作者资源；开源状态按未确认处理，不宣称已公开。

- 主要短板：同一408运行轨迹仅做维度门控消融虚高22至44个百分点，未单独检验跨转重对齐与条件吸收属部分消融。

- 主要短板：TTS与真人轨在说话人韵律设备环境上同时不同不能分离单一声学因素，封闭接口无法部件级归因。

- 主要短板：结论仅在英语固定轨迹有限说话人与封闭接口快照下成立，未覆盖口音噪声言语障碍闯入与开放适应。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
