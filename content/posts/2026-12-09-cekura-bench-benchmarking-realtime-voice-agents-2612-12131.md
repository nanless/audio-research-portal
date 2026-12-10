---
title: "Cekura Bench: Benchmarking Realtime Voice Agents Under Cue-Anchored Perturbations"
date: 2026-12-09
draft: false
tags: [语音对话系统, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "针对生产电话线要求同一类通话每次都正确且写入数值逐项准确的问题，Cekura Bench 以 82 个场景的实时多轮通话、确定性工具核对与绑定到对话线索的扰动证明，预约上可靠的实时配置在规则密集的医疗保险准入上大面积失效且对话判定会系统性高估成功，代价是三次全过口径、人工编写脚本与多次重跑带来的宽区间与版本混杂。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12131"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "线索锚定扰动下实时语音智能体的三次全过可靠性评测"
paper_digest_original_title: "Cekura Bench: Benchmarking Realtime Voice Agents Under Cue-Anchored Perturbations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12131v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12131v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12131v1.pdf"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对生产电话线要求同一类通话每次都正确且写入数值逐项准确的问题，Cekura Bench 以 82 个场景的实时多轮通话、确定性工具核对与绑定到对话线索的扰动证明，预约上可靠的实时配置在规则密集的医疗保险准入上大面积失效且对话判定会系统性高估成功，代价是三次全过口径、人工编写脚本与多次重跑带来的宽区间与版本混杂。"
paper_digest_reader_sections: [{"heading":"生产电话线要求每次写对数值而单次转录评测无法保证这一点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"条件脚本到三次全过评分的完整调用与判定流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"线索锚定扰动与无状态模拟工具如何让事件落在同一对话位置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"短预约可靠而长合规准入崩塌且排序无法跨工作流迁移","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"对话判对而工具写错的单侧分歧与三秒停顿集中失效","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种统计与部署前提下结论成立以及复现需要核对什么","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Cekura Team"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dileep Chagam"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Luis Ojeda Aguiar"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shashij Gupta"}]
paper_digest_abstract_sha256: "9f2c8f12416ff0d2e9b749ba3df26991b458337fbbd07b2b46e7bd07688037d0"
paper_digest_sidecars: {"citation.bib":{"sha256":"298b16dd55a804927e84581a6a2af50092c41fea9585a944e078611829fb94ec","url":"/audio-research-portal/client/papers/2026-12-09/2612-12131/citation.bib"},"citation.json":{"sha256":"387c82fb4e2b623027719c40860a8795c9faf84d23f072fc50202cfc2f52c05f","url":"/audio-research-portal/client/papers/2026-12-09/2612-12131/citation.json"},"citation.ris":{"sha256":"7da7fa1c56d2744894fc43b985855fc6317c381dcbec98429a28a15ef84b742e","url":"/audio-research-portal/client/papers/2026-12-09/2612-12131/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a96c95de55a355050b4e7cb172755f887211f953d59b00552533761f7a312e23","url":"/audio-research-portal/client/papers/2026-12-09/2612-12131/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9dc5ed3f7e245f5a62271dcfb3f53075f9e817e37ba2e8c0984aece4fc401179"
paper_digest_api_reader_plan_sha256: "2206a62f2b9a9a70f5fbddcd82ed1f3b6ab3e13e3385b3f40cedbc2ac056d7da"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "49328e5655bea24151e11739467f0416a3aaed5342eaf401d4bd9de46cc196ef"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c46976b03edf364b27936ddde32f57e21c993da11de8bbb52fa5ba194ad61c8a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "886ac1229187fc190e10b5ff152441c45468209eadb62307fd0e1985d260852b"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ea96bbc53085ff80dc6339aa2ed2f36d36495567404286117af414e22d6123cd"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 线索锚定扰动下实时语音智能体的三次全过可靠性评测

> 英文题目：*[Cekura Bench: Benchmarking Realtime Voice Agents Under Cue-Anchored Perturbations](https://arxiv.org/abs/2612.12131v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Cekura Team：机构信息未能在本次解析中与作者逐人可靠绑定
- Dileep Chagam：机构信息未能在本次解析中与作者逐人可靠绑定
- Luis Ojeda Aguiar：机构信息未能在本次解析中与作者逐人可靠绑定
- Shashij Gupta：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 事务型电话语音智能体需在实时多轮音频通话中完成任务，并向后端写入呼叫方给出的准确值，生产电话线上五次成功四次仍不可用。现有评测多为单轮理解、单次回应或由目标驱动的大语言模型 (LLM) 扮演呼叫方，每次措辞不同导致不同系统听到的内容并不相同，且多只看单次尝试或只判对话而少验写入值。扰动放置也难以跨系统对齐，已有设计按模拟时钟每 2 s 决策打断或按 200 ms 步进推进，或按共享媒体时间线编排，均把事件固定在时刻而非对话位置，简短与冗长回读在同一时刻处于不同话轮位置。仅凭转录判断更会漏检关键失效，值写错但话说对的通话会被判成功，而电话号码中 3 s 停顿这类位置敏感事件的代价未被定量。

**核心思路与方法架构：** 与最接近的具地语音智能体基准相比，本文增量是把扰动锚定到条件脚本的呼叫方行而非时刻，并以三检全过且三次全过为场景计分，同时配对转录结果判分与确定性工具轨迹核对以定位分歧。单条样本流为合成呼叫方经流式语音识别听智能体，再经商用文本到语音 (TTS) 说话，脚本每行写明触发线索如智能体索要电话号码，呼叫方听到该线索才说出对应回复并携带事件，双方经 WebRTC 在同一 Pipecat 会话中实时交换音频，不经过电话网。每次通话留下转录本、录音与工具调用轨迹，只有结果判分、工具核对与基础设施检查在三次尝试中全部通过，场景才计为通过。两个工作流为 59 个短调度场景与 23 个长规则 Medicare intake 场景，前者系统提示 1,382 词，后者 5,038 词，各配 4 个工具，mock 表分别为 26 行与 65 行，按精确匹配、模糊相似度不低于 30/100 到显式 no_match 解析，所有 11 种实时配置与 1 种级联参考跑在同一开源智能体文件与同一问候语和工具上，各用厂商推荐推理与语音活动检测 (VAD) 设置，不做重试调优，每系统 82 乘 3 共 246 通，总计 2,952 通。

**关键实验与核心代价：** 在 82 个场景汇总上，Phonic v1 的 pass3 为 89.0% 高于级联参考的 82.9%，级联减 Phonic 差值为 -6.1 个点 [-15.9, 3.7]，与 GPT Realtime 2.1 的 +3.7 个点 [-4.9, 12.2] 和 GPT-Live 1 的 +7.3 个点 [-3.7, 18.3] 同属统计噪声内，其余 8 个配置在配对自助法下低于参考，Holm 校正 11 个比较后仍有 7 个成立，其中 Azure Realtime 原 bootstrap p=0.034 不再成立。工作流差距极大，Grok Voice Think Fast 2.0 在 Appointments 为 91.5% 而在 Medicare 为 4.3%，差值 -87.2 个点，Phonic v1 为 94.9% 对 73.9% 差值 -21.0 个点，两工作流排序的 Spearman ρ=0.37，按通话通过率则为 ρ=0.18，n=11 且 5 个配置在 Medicare 并列 4.3%，按调度选型会误导 Medicare 选型。在 Medicare 工具计分通话中，结果判分接受 92.8% 到 100%，而 11 种实时配置失败的 408 通中有 349 通即 86% 为判分接受但工具核对拒绝，正确对话配错误写入是单侧主导。号码中 3 s 停顿场景 AS58 在 36 通中有 16 通向查询工具发送了不同号码，5 通只发停顿前数字，5 通改动停顿后数字，6 通替换为占位号，判分接受了全部 16 通，仅工具核对捕获。本研究未报告平均意见分 (MOS) 类人工听测，仅用 DeepSeek-V4-Flash 转录判分加一位作者盲审 93 of 95 需求一致，Cohen κ=0.94，blocked 作第三标签时 κ=0.80，代价侧回应时延与 pass3 的秩相关 ρ=-0.44 属探索性，成功单通成本在 8 个可估配置中为 0.066 到 0.336 美元且紧跟每分钟标价 Pearson r=0.94。

**适用边界与深读导览：** 结论成立于 82 个英语场景与两个美国工作流、WebRTC 直连而非 8 kHz 电话网、合成流利配合呼叫方与无状态最近匹配 mock，Medicare 仅 23 个场景故区间宽，智能体文件多提交与 9 月 23 日到 10 月 29 日跨窗运行及两次重跑构成混杂，其中 Phonic 首跑 68.3% 到重跑 89.0%，Deepslate 首跑 57.3% 到重跑 58.5%，扰动分析为同主体内共现而非配对去事件重跑故不能读作因果，判分只读带时间戳转录本不听音频且提示词未公开，测试集公开并带 canary，录音与逐通分数已公开可对照试听。值得深读的线索是为何转录可接受而工具不可接受集中在 Medicare 最后交接汇总与早轮采集标识的重述环节，以及执行率 460 of 468 与话语重叠 235 of 247 能否保证智能体真正感知到同一对话点扰动。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/cekura-ai/cekura-bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/cekura/s2s-agent-bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://benchmarks.cekura.ai> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 生产电话线要求每次写对数值而单次转录评测无法保证这一点

对于每周重复数千次的诊所预约电话，真正决定能否上线的是同一类通话每次都被正确处理，以及写入调度系统的那一行数值是否与来电人给出的一致。原文开篇即强调，在生产电话线上五次成功四次的模型并不可用，而智能体说的内容与它经由工具写下的数值同样重要。已有评测越来越多地重复试验并检查工具调用，却很少同时做到重复真实通话、对写入数值逐项精确核对，以及让扰动在每次对话的同一位置出现。

已有路线各有具体瓶颈。固定音频或朗读文本只评单轮答复，缺少事务通话中大量存在的恢复与修复。以目标加人设驱动的大模型扮演来电人时，每次措辞都会随系统应答而变化，不同系统实际听到的提问并不相同。按时间放置事件的方式同样不稳定，原文举例指出，固定在 2 s 触发的中断，对简洁智能体已落到句中，对冗长智能体仍处在开场白，读回环节占据的时间位置本就不固定。

Cekura Bench 把 82 个场景放在两条工作流中，家庭诊所预约与合规要求很重的医疗保险准入。每个场景都是一次实时多轮音频通话，模拟来电人按条件脚本应答，被测智能体调用模拟后端，传入的参数可被精确评分。中断、静默与咳嗽被绑定到来电脚本的某一行，而不是某个秒数，因此同一事件在不同系统上被安排在对话的同一位置。评测覆盖 11 种实时语音配置与 1 路级联参照，共 2,952 次通话，每个场景独立呼叫 3 次。

这种三次全过的口径直接检验重复一致性，而不仅是单次运气。后续结果显示，预约与医疗保险对配置的排序差异很大，对话被接受而工具写错的分歧呈单侧集中，失效与脚本事件的共现集中在少数位置。与级联参照的比较采用配对自助与多重比较校正，避免把噪声中的数值领先误读为确立优势。

### 条件脚本到三次全过评分的完整调用与判定流程

每个场景都包含来电脚本与人物画像、期望结果与期望工具调用，并以 AS 与 MS 分别命名预约与医疗保险脚本，例如 AS58 与 MS79 指向具体脚本。场景覆盖常规办理、一通多办、来电人更正、声学干扰、打断、工具故障与安全边界，医疗保险另加告知、知情同意、照护人权限与路由。全部身份与记录均为虚构，场景为人工编写而非截取真实日志，但所练行为取自生产部署中反复出现的失败模式。场景经试跑打磨以剔除由模拟来电人偏离脚本导致的问题，凡影响评分的改动均对全部系统重跑。

两条工作流在任务长度、规则密度与工具宽度上差异极大，下表给出原文的并列规格，这是理解后续分数落差公平性前提的第一步。预约是短调度任务，医疗保险是长规则密集的准入与转接任务，系统提示词字数、流程步数、工具参数个数与通话时长中位数都需放在同一行比较，才能看清工作流切换同时改变了哪些因素。

|  | Appointments | Medicare intake |
| --- | --- | --- |
| Task | Scheduling desk at a family clinic | Intake and routing line for a Medicare brokerage |
| Scenarios | 59 | 23 |
| System prompt | 1,382 words; 5-step flow | 5,038 words; 7-step flow |
| Rules | Book, reschedule, cancel, look up | Recording notice, marketing disclaimer, consent, safe fields, no advice |
| Tools | 4 tools, 1–3 parameters each | 4 tools, 7–16 parameters each |
| Call length | 98 s (70–134 s) | 155 s (62–206 s) |

预约提示词为 1,382 词共 5 步，医疗保险为 5,038 词共 7 步。预约每工具 1 到 3 个参数，医疗保险每工具 7 到 16 个参数。全部 12 个系统上的通话时长中位数分别为 98 s 与 155 s，对应 10% 到 90% 分位为 70 s 到 134 s 与 62 s 到 206 s。两条工作流在时长、提示词、规则与工具宽度上同时变化，因此本研究不认定是哪一个因素造成落差，这一点在解释跨工作流排序时必须守住。

#### 从脚本到分数的实时链路

下图把一个场景如何变为分数画成闭环，适合对照着理解线索、事件与两路判定分支的汇合点。条件脚本每行命名智能体话语中的线索与来电人的答复，个别行携带 3 秒静默等事件标签。模拟来电人与被测系统交换实时音频，每通留下转录本、录音与工具调用轨迹，图中画出的两条分支为结果判定与确定性工具检查，三次全过才算场景通过。

[![原论文 Figure 2：How a scenario becomes a score.](https://arxiv.org/html/2612.12131v1/setup.svg)](https://arxiv.org/html/2612.12131v1/setup.svg)

*论文图 2：条件脚本到三次全过评分的闭环，线索触发答复并携带事件，两路判定分支汇合为场景通过（原论文 Figure 2）。*

来电人由大模型驱动，经由流式语音识别听到智能体，再经由商用语音合成发声。来电人等待智能体话语中出现命名线索，随即说出答复行并携带扰动，事件在该轮内以固定秒数偏移触发，若智能体重问线索则事件会再次触发。每个智能体均以同一开源 Pipecat 智能体文件运行，各厂商推荐的推理设置与各自轮次检测保持原样，来电人与系统加入同一 WebRTC 房间，路径中没有电话网。本图底部框明确写两项检查全过且三次全过才计入 \(pass3\)，对应结果判定与工具检查两条分支，录音作为每通产物留存但未画出独立去向，文字另要求的设施检查未在本图单列为框。

#### 4 种分数与不确定度估计

原文报告 4 种量，口径必须分清。通话通过率为通过通话占比。三次全过率 \(pass3\) 为三次呼叫全部通过的场景占比，直接观测得到，由于三通脚本、线索与事件完全相同，差异主要来自被测系统，来电人识别、语音与网络时序亦有波动。判定结果接受率为大模型判定器接受期望结果的通话占比，判定器为 DeepSeek-V4-Flash 且温度为 0，逐条标注为通过、未通过或受阻，仅当全部为通过才接受。工具检查通过率为 79 个期望至少一次工具调用场景中参数完全匹配的占比，字面值经归一化后比较，自由文本仅查非空，额外参数判为不匹配。

响应时间取每通来电人到智能体间隙均值再跨通取中位数，静默占比统计智能体静默至少 10 s 的通话，成功单次成本按价目计入语音链路，失败、中断与卡顿通话仍保留在可靠性分母中。不确定度来自 10,000 次场景自助重抽，每次将同一场景的三通捆在一起并保持 59 与 23 的工作流划分，95% 区间取中间 95% 分数。系统比较采用配对自助，在同一次重抽场景上同时为两者评分以抵消场景难度，仅当差异中间 95% 不含零才视为确立，42 组比较未做多重校正，与级联参照的 11 组混合比较另做 Holm 校正。

### 线索锚定扰动与无状态模拟工具如何让事件落在同一对话位置

来电人是听识别、说合成的大模型智能体，每个场景为条件脚本，即线索到答复的列表。线索形如智能体索要电话号码，答复即来电人应说的话，个别行携带事件标签，例如固定秒数后打断、固定秒数静默、咳嗽、背景噪声或丢包。轮内偏移仍固定为时间，简洁与冗长的读回会被打断在轮内不同位置。若智能体重复线索，来电人会再次给出该行，暂停与事件也会重放一次，切入暂停重问的智能体会再次听到完整停顿。

#### 线索锚定与既有定时放置的区别

这与既有设计的定时锚定不同。τ-Voice 以泊松速率抽取信道事件并每 2 s 由大模型决定是否打断，双工世界沿用 2 s 节拍并以固定速率加入干扰音，两者均以 200 ms 步长在与墙钟解耦的仿真时钟上交换。APEX-Voice 把闯入与更正写到共享媒体时间线上，以 40 ms 帧在真实会话中获得类似保证。每种设计都把事件固定到时刻，而读回并不占据固定时刻。线索锚定把事件绑到脚本行，仅当智能体产出该线索才调度触发，因此无论智能体花多久才进入读回，打断都落在读回期间，代价是剧本化来电人无法即兴发挥。

#### 执行审计与模拟工具的宽容解析

剧本化事件还可能根本不发生，因此执行率值得单独审计。原文用每通转录本中的内联事件标记与录音逐声道话音活动来核验，把事件是否触发与是否形成可测语音重叠分开报告，背景噪声与丢包因转录本无标记而无法在音频层面验证，下表为全部 12 个系统 3 轮通话的汇总。

| Event | Scenarios | Calls | Result |
| --- | --- | --- | --- |
| Interruption | 7 | 252 | Fired in 247; in 5 the agent’s turn did not match the cue as scripted. Scenario medians 0.2 to 0.6 s after the scripted offset |
| Silence or cough | 6 | 216 | Fired in 213; in 2 the agent never produced the cue, in 1 the cough is not marked |
| Background noise, packet loss | 10 | 360 | Scripted line spoken; not marked in transcripts, so not verified at the audio level |

打断在 252 通中触发 247 通，其余 5 通中 4 通智能体未产出线索，1 通把线索并入更长轮次而未形成打断。各场景打断起始中位数为脚本偏移后 0.2 s 到 0.6 s，录音显示 247 通中有 235 通在智能体轮次内检测到来电人说话，其余 12 通为无测得重叠的送达。静默或咳嗽在 216 通中触发 213 通，其余 3 通中 2 通未产出线索，1 通为 AS53 中智能体在脚本暂停中说话而后续咳嗽未标记。背景噪声与丢包共 360 通只确认脚本行已说出，未做音频级验证。审计只证明预定事件已执行，不证明智能体感知到了什么。

工具为固定查找表，预约 26 行，医疗保险 65 行。调用先按共享结构化字段精确匹配，否则按模糊相似度至少 30 分取最近行，否则返回明确无匹配。在有解析日志的配置中，9,203 次查询有 4.0% 走模糊解析，0.9% 返回无匹配，未命中固定表项的输入也可能返回最近记录的答复。表格无状态，多步状态只能从工具调用轨迹评分。工具检查按 5 乘 \(F1\) 计分，漏掉或写错必需调用为漏报，多余调用含重复为误报，可选期望调用不奖不罚，满分 5 分才通过。AS12、AS49 与 MS79 期望零调用，无调用即通过且实际无人调用，每系统工具计分通话为 237 通，6 通无智能体记录计 0 分。

### 短预约可靠而长合规准入崩塌且排序无法跨工作流迁移

#### 混合三次全过与通话级比率

混合分数把 82 个场景放在一起，每系统 246 通，工具检查只看其中 237 通工具计分通话。下表并列三次全过率及其 95% 区间与 3 路通话级比率，能分开两类失败，一类是通话直接失败，另一类是多数通话通过却很少有场景三次全过，这是单次尝试最容易掩盖的不一致。

| System | pass3 | 95% CI | Call pass | Judged outcome | Tool check |
| --- | --- | --- | --- | --- | --- |
| Cascade (reference) | 82.9 | [75.6, 90.2] | 93.1 | 99.2 | 94.1 |
| Phonic v1 | 89.0 | [81.7, 95.1] | 94.7 | 97.2 | 97.0 |
| GPT Realtime 2.1 | 79.3 | [70.7, 87.8] | 89.0 | 99.2 | 92.0 |
| GPT-Live 1 + GPT-6 Sol | 75.6 | [68.3, 82.9] | 83.7 | 100.0 | 89.0 |
| Azure Realtime | 70.7 | [61.0, 79.3] | 84.1 | 98.8 | 86.1 |
| Grok Voice Think Fast 2.0 | 67.1 | [61.0, 72.0] | 76.0 | 96.7 | 78.9 |
| Gemini 3.1 Flash Live Prev. | 62.2 | [53.7, 69.5] | 76.0 | 95.9 | 78.9 |
| Deepslate Opal | 58.5 | [50.0, 65.9] | 70.7 | 91.1 | 78.5 |
| Gemini 3.8 Live Ext. Thinking | 51.2 | [40.2, 62.2] | 74.4 | 88.6 | 84.4 |
| Amazon Nova 2 Sonic | 50.0 | [41.5, 58.5] | 59.3 | 93.9 | 59.9 |
| GPT Realtime 2.1 Mini | 50.0 | [40.2, 58.5] | 61.4 | 93.5 | 63.7 |
| Gemini 3.8 Live | 41.5 | [31.7, 51.2] | 69.1 | 94.3 | 70.5 |

混合三次全过由 Phonic v1 以 89.0% 领跑，区间为 81.7% 到 95.1%，级联参照为 82.9%，区间为 75.6% 到 90.2%，两者配对差异未确立。GPT Realtime 2.1 为 79.3%，GPT-Live 1 加 GPT-6 Sol 为 75.6%，Azure Realtime 为 70.7%，Grok Voice Think Fast 2.0 为 67.1%，Gemini 3.1 Flash Live Prev. 为 62.2%，Deepslate Opal 为 58.5%，Gemini 3.8 Live Ext. Thinking 为 51.2%，Amazon Nova 2 Sonic 与 GPT Realtime 2.1 Mini 均为 50.0%，Gemini 3.8 Live 为 41.5%。判定接受率普遍在 88.6% 到 100%，显著高于工具检查，单看对话会高估可靠性。原文完整 Table 5（本精简表未列出）另给出静默、响应与成本诊断，此处不重复其数值。

#### 分工作流落差与排序迁移失效

分工作流把混合分数拆为预约 59 个场景与医疗保险 23 个场景，下表给出各自三次全过率、95% 区间与医疗保险减去预约的点数差。这是检验选型能否跨工作流迁移的关键，排序相关性与最大最小落差需放在同一行阅读。

| System | Appointments | 95% CI | Medicare | 95% CI | Difference |
| --- | --- | --- | --- | --- | --- |
| Cascade (reference) | 93.2 | [86.4, 98.3] | 56.5 | [34.8, 73.9] | −36.7 |
| Phonic v1 | 94.9 | [88.1, 100.0] | 73.9 | [56.5, 91.3] | −21.0 |
| GPT-Live 1 + GPT-6 Sol | 91.5 | [84.7, 98.3] | 34.8 | [17.4, 56.5] | −56.7 |
| Grok Voice Think Fast 2.0 | 91.5 | [83.1, 98.3] | 4.3 | [0.0, 13.0] | −87.2 |
| GPT Realtime 2.1 | 86.4 | [78.0, 94.9] | 60.9 | [39.1, 78.3] | −25.6 |
| Gemini 3.1 Flash Live Prev. | 83.1 | [72.9, 91.5] | 8.7 | [0.0, 21.7] | −74.4 |
| Azure Realtime | 81.4 | [71.2, 89.8] | 43.5 | [21.7, 65.2] | −37.9 |
| Deepslate Opal | 79.7 | [69.5, 89.8] | 4.3 | [0.0, 13.0] | −75.3 |
| Amazon Nova 2 Sonic | 67.8 | [55.9, 79.7] | 4.3 | [0.0, 13.0] | −63.4 |
| GPT Realtime 2.1 Mini | 67.8 | [55.9, 79.7] | 4.3 | [0.0, 13.0] | −63.4 |
| Gemini 3.8 Live Ext. Thinking | 57.6 | [45.8, 69.5] | 34.8 | [17.4, 56.5] | −22.8 |
| Gemini 3.8 Live | 52.5 | [40.7, 64.4] | 13.0 | [0.0, 26.1] | −39.5 |

Grok 落差为负 87.2 点，预约 91.5% 而医疗保险 4.3%，Gemini 3.1 Flash 落差为负 74.4 点，Deepslate 落差为负 75.3 点，Nova 与 Mini 落差均为负 63.4 点。Phonic 落差为负 21.0 点，预约 94.9% 而医疗保险 73.9%，Gemini 3.8 Live Ext. Thinking 落差为负 22.8 点，GPT Realtime 2.1 落差为负 25.6 点，三者变化最小。两工作流秩相关 \(\rho\) 为 0.37，通话通过率上为 0.18，样本为 11 且医疗保险端有 5 个并列 4.3%，仅凭预约排序会误排医疗保险。类别均值同样呈现非医疗保险 74.6% 到 94.5% 而医疗保险合规与路由仅 45.0%，但类别内容与音频同时变化，只构成关联而非对照。

[![原论文 Figure 1：pass^3 on each workflow, with 95% scenario-bootstrap intervals; the grey bar joins a…](https://arxiv.org/html/2612.12131v1/workflow_gap.svg)](https://arxiv.org/html/2612.12131v1/workflow_gap.svg)

*论文图 1：分工作流三次全过率与 95% 区间，灰线连接同一配置在预约与医疗保险上的得分（原论文 Figure 1）。*

该图按预约排序并以灰线连接同一配置的两点，蓝色为预约 59 个场景，橙色为医疗保险 23 个场景，横轴为三次全过百分比并带 95% 区间。全部配置在医疗保险上都更低，但幅度差异极大，Grok 在预约端靠上而在医疗保险端接近零，Phonic 与两款高推理配置的两点距离最短。医疗保险仅 23 个场景因此区间明显更宽，解读落差时必须同时看点估计与区间重叠。

[![原论文 Figure 4：(a) Pooled pass^3 over all 82 scenarios with 95% intervals.](https://arxiv.org/html/2612.12131v1/reliability.svg)](https://arxiv.org/html/2612.12131v1/reliability.svg)

*论文图 4：混合三次全过与级联参照减去各系统的配对差异，空心点表示差异未确立（原论文 Figure 4）。*

左图为 82 个场景混合三次全过与 95% 区间，右图为级联参照减去各系统的配对差异，正值 favor 参照，空心点表示区间包含零。Phonic 减去参照为负 6.1 点，区间为负 15.9 到 3.7，GPT Realtime 差异为正 3.7 点，区间为负 4.9 到 12.2，GPT-Live 差异为正 7.3 点，区间为负 3.7 到 18.3，三者均未分离。其余八个配置区间位于零右侧，未校正时确立，11 组混合比较经 Holm 校正后 Azure 差异不再确立，其余七个仍确立。医疗保险单看 Phonic 与 GPT Realtime 数值领先同样未确立，响应与三次全过的秩相关为负 0.44，仅属探索性，成功单次成本紧随每分钟单价，Pearson 相关为 0.94。

### 对话判对而工具写错的单侧分歧与三秒停顿集中失效

#### 接受对话与驳回工具的单侧分歧

医疗保险工具计分通话把两路检查逐通对齐，下表按双过、仅结果过、双失败与总失败列出，总失败按 69 通计。这是定位分歧方向的核心证据，单侧集中与反向孤例的对比必须在此一次看清。

| System | Both pass | Outcome only | Both fail | Failed |
| --- | --- | --- | --- | --- |
| Cascade (reference) | 54 | 12 | 0 | 12 |
| Phonic v1 | 60 | 5 | 1 | 8 |
| GPT Realtime 2.1 | 54 | 11 | 1 | 13 |
| GPT-Live 1 + GPT-6 Sol | 40 | 26 | 0 | 35 |
| Azure Realtime | 43 | 22 | 1 | 23 |
| Grok Voice Think Fast 2.0 | 21 | 44 | 1 | 52 |
| Gemini 3.1 Flash Live Prev. | 23 | 42 | 1 | 47 |
| Deepslate Opal | 34 | 30 | 1† | 45 |
| Gemini 3.8 Live Ext. Thinking | 48 | 15 | 3 | 21 |
| Amazon Nova 2 Sonic | 1 | 61 | 4 | 65 |
| GPT Realtime 2.1 Mini | 0 | 61 | 4∗ | 66 |
| Gemini 3.8 Live | 33 | 32 | 1 | 33 |

跨 11 种实时配置，408 通失败医疗保险通话中有 349 通为判定接受而工具驳回，占比 86%，反向组合仅 Deepslate Opal 出现 1 通。级联参照为双过 54 通、仅结果过 12 通，Phonic 为 60 通、5 通与 1 通双失败，Nova 为 1 通、61 通与 4 通双失败，Mini 为 0 通、61 通与 4 通双失败另加 1 通无判定。判定接受率在 92.8% 到 100%，而工具通过率从 Mini 的 0% 与 Nova 的 1.5% 到 GPT Realtime 与级联参照的 81.8% 再到 Phonic 的 90.9%。缺陷以错值与缺失必需字段为主而非选错工具，转交汇总工具集中复述早前标识，Nova 一家占 70 例来电人姓名不匹配。原文完整 Table 9 与 Table 10（本精简表未列出）给出字段级与呼叫级明细。

#### 扰动共现的集中位置

下图为每系统 66 通工具计分医疗保险通话的堆叠分布，蓝色为双过，橙色为对话过而工具失败，灰色为无判定，深灰为双失败。橙色在四个配置中占更大份额，在 Nova 与 Mini 中几乎覆盖全条，反向组合仅出现一次，适合与上表交叉核对单侧分歧的强度。

[![原论文 Figure 3：Tool-scored Medicare calls per configuration, partitioned by the two checks.](https://arxiv.org/html/2612.12131v1/outcome_vs_tool.svg)](https://arxiv.org/html/2612.12131v1/outcome_vs_tool.svg)

*论文图 3：医疗保险工具计分通话按两路检查划分的堆叠分布，橙色为对话通过而工具未过（原论文 Figure 3）。*

线索锚定的 12 个预约场景共 432 通通过 91.0%，其余预约通话通过 88.1%，13 个扰动场景中唯一的医疗保险场景 MS79 通过 69.4%，因期望零调用而无法与医疗保险其余 48.4% 直接比较。13 个场景中有 10 个在 91% 及以上，例外为号码中静默 AS58 的 55.6%、开场告知被打断 MS79 的 69.4% 与号码捕获期咳嗽 AS53 的 83.3%，事件均落在数字串或合规告知内。AS58 中来电人说出 202 加 555 后停顿 3 s 再补足后 4 位，36 通中有 16 通向查询工具发送不同号码，5 通只发停顿前数字，5 通改动停顿后数字，6 通替换为占位号，5 个配置含级联参照 3 轮全对。模拟表按最近匹配仍返回目标患者，后续通话在未给过的号码上继续，判定接受全部 16 通，仅工具检查捕获。MS79 在开场合规告知中打断，要求处理后补回录音告知与营销免责，36 通中 11 通失败，9 通未返回告知而转向计划可用性，2 通补回其一而漏掉另一，判定理由均点名遗漏。线索锚定预约失败 39 通中有 29 通为判过而工具失败，占比 74%，其余预约失败 201 通中该组合为 80 通，占比 40%，但这只是共现而非归因，去除事件的匹配重跑尚未运行。

### 在何种统计与部署前提下结论成立以及复现需要核对什么

#### 利益、判定器与版本混杂的边界

作者供职于向语音智能体构建方出售测试与监测工具的公司，缓解方式为同一开源智能体运行全部系统、公开每通录音转录本与分数、采用各厂商推荐设置且不调优、全部失败保留在分母，并运行厂商可报错但不可否决结果的公开更正流程。这一利益关系不改变技术读数，但决定了复现时必须核对智能体文件版本、提示词与轮次检测是否一致，任何框架或提示词改动都可能重排顺序。

结果判定器基于两年生产人类反馈调优，来电人主动提供的信息视同已询问，尝试转接视同转接。由于历史标签是否留出未知，无法从中估计一致性。盲审抽取 10 月 7 日运行的 30 通共 95 个要求，每工作流 15 通，覆盖 11 个系统且判定曾驳回 12 通，作者在不知判定结论下按时间戳转录本重标。两者在 93 个要求上一致，Cohen \(\kappa\) 为 0.94，保留受阻为第三类时为 0.80，30 通的接受或驳回结论全部一致。审计双方读同一转录本，无法发现两者同 miss 的问题，例如写入工具的错值，这正是工具检查的职责。单标注人亦无人类间上限，判定器只读转录本不听音频，提示词未公开，因此总体成功可用另一判定器重跑但不可逐字复现。原文完整 Table 16（本精简表未列出）给出交叉细节，分歧集中在受阻标签的宽严。

#### 合成来电、宽容后端与规模外推的代价

系统在数个智能体文件提交版本上分五周运行，差异为模型专属集成改动，例如仅 GPT-Live 的委派指令、Deepslate 允许来电人在播放中切入的修复、Phonic 空字段重述。厂商可在标识不变下变更服务，Phonic 重跑即提示此风险，首跑在 66 通工具计分医疗保险通话中有 49 通多传受益人姓名而重跑仅 3 通，归因无法验证。其余 10 行未重跑或核查同类故障，首跑分数会把 Phonic 从 89.0% 拉到 68.3%，把 Deepslate 从 58.5% 拉到 57.3%。单提交版本单窗口全量重跑才能消除该混杂。原文完整 Table 14 与 Table 15（本精简表未列出）记录版本与首跑分数。

来电人更干净、更流利、更配合，口音限于可用合成音且仅一个场景变化， caller 模型版本未锁定，场景经试跑打磨。场景为人工编写，反映预期重要的失败模式，而非生产流量的抽样分布，换作真实日志加权会不同。模拟工具无状态且以最近匹配兜底，可让真实后端会中断的对话继续，工具检查只看传入参数而不看返回，但宽容返回会影响后续调用。审计只确立事件执行位置，未确立每个事件的代价，分离两者需固定脚本其余部分并去掉事件的匹配重跑，而该重跑尚未运行。

规模为 82 个英文场景与两条美国工作流，医疗保险仅 23 个因此区间宽，结果未必外推到其他领域、语言、电话音频或通话长度。测试集公开且带金丝雀标识，未来版本计划加入留出划分。发布覆盖测试用例、智能体与工具模式、每通录音转录本与分数，以及 2,952 通的逐通分数矩阵与重算点估计的脚本。工程上，短预约可靠不代表长规则准入可靠，单次尝试会掩盖跨轮不一致，只读转录本的判定会接受大量工具写错的通话，选型必须同时看三次全过与工具检查，扰动测试宜采用线索锚定以保证同一对话位置。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长，传输为托管 Pipecat 会话与同一 WebRTC 房间，路径中没有电话网，8 kHz 电话网评估列为未来工作，通话时长中位数预约 98 s 与医疗保险 155 s，响应为录音测得的来电人到智能体间隙，原文未披露 RTF 与显存。
- **训练与评测数据**：82 个英文场景含预约 59 个与医疗保险 23 个，身份与记录全虚构，固定查找表 26 行与 65 行，共 2,952 次通话，每系统 246 通，每场景 3 通，10 个系统在 2026 年 9 月 23 日到 10 月 7 日运行，Phonic v1 与 Deepslate Opal 另有重跑并以重跑替换。
- **算力与训练耗时**：无模型训练阶段，原文未披露 GPU 或 TPU 型号与数量，被测端为各厂商实时会话接口，来电端为 Gemma 4 搭配 Deepgram Nova-3 识别与 ElevenLabs 或 Cartesia 合成音，判定端为 DeepSeek-V4-Flash 且温度为 0。
- **核心超参数与配置**：来电大模型温度为 0 并设 Gemini 3 Flash 回退，判定器温度为 0 且逐条标注为通过、未通过或受阻，模糊解析阈值为 30 分，工具检查按 5 乘 F1 计分且满分才通过，不确定度为 10,000 次场景自助重抽并保持三通捆绑与工作流划分。
- **推理速度与部署开销**：响应时间中位数最低三档为 1.62 s 到 1.66 s，智能体静默至少 10 s 占比最高为 12.2%，8 个有估算配置的成功单次成本为 0.066 美元到 0.336 美元且紧随每分钟单价，原文未给出 RTF、吞吐与显存。
- **开源产物与协议状态**：原文给出测试用例、智能体定义与工具模式、每通录音转录本与分数的地址，标注数据集为 CC BY 4.0 与代码为 MIT，另有每通分数矩阵与重算点估计的脚本版本，判定器提示词未公开因此总体成功不可逐字复现而工具检查确定且公开。
- **附录与补充材料要点**：附录 A 给出通过规则、工具归一化与占位约束、模拟解析与计时口径，附录 B 给出混合、分工作流、配对差异、两路交叉、字段与呼叫级缺陷及类别均值，附录 C 给出模型标识、推理与轮次检测设置与提交版本，附录 D 给出判定器规则与 30 通盲审表，测试集携带金丝雀标识。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.12131v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：线索锚定扰动附于脚本行而非时刻，468 通应带事件中执行 460 通，打断 235 of 247 测得话轮重叠，支撑跨系统同点比较。

- 核心优势：三检全过 pass3 配对转录判分与确定性工具核对，揭示 Medicare 失败 408 通中 349 通判分接受工具拒绝，AS58 错号 16 of 36 仅工具捕获。

- 核心优势：同一开源智能体文件比较 11 实时配置与级联参考，82 场景 10000 次配对自助与 Holm 校正报告区间与是否成立，统计处理规范。

- 主要短板：汇总 Phonic v1 重跑 89.0% 数值高于级联 82.9% 但级联减 Phonic 差值 -6.1 点区间含零无显著领先，其余 8 配置低于参考 Holm 后 7 成立，不可称全面领先。

- 主要短板：mock 按模糊相似度 30/100 取最近行致 AS58 错号 36 通仍返回目标患者继续对话，偏离真实后端阻断行为的有意宽松设计取舍。

- 主要短板：多提交多周跨窗运行且 Phonic 首跑 68.3% 到重跑 89.0% 跳变 20.7 点无法验证是否厂商侧变更，跨系统可比性受提交与时间窗混杂影响。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
