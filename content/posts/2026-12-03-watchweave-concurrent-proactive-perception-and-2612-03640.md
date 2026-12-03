---
title: "WatchWeave: Concurrent Proactive Perception and Transactional Action over Streaming Video"
date: 2026-12-03
draft: false
tags: [文本查询视频时段检索, 音视频交互, 规则与词典方法, 流式处理]
categories: [论文速递]
description: "针对共享视频流上多个可独立编辑请求的准时提醒难题，WatchWeave 以版本化监视、事件进展与提醒历史结合的发生感知及先预留后生成的事务执行实现并发主动感知，在 3,738 个片段上以 8B 总体 30.58% 超过同骨干已发表智能体 2.93 个百分点并在 250 个样本上以原生语音取得 0.420 的视频时间分数，代价是多角色模型调用、6 秒间隔等策略约束与无固定阈值的峰值恢复可能引入噪声候选。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03640"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "WatchWeave：流式视频上的并发主动感知与事务执行"
paper_digest_original_title: "WatchWeave: Concurrent Proactive Perception and Transactional Action over Streaming Video"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03640v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03640v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03640v1.pdf"
paper_digest_primary_task: "文本查询视频时段检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-moment-retrieval","label":"文本查询视频时段检索"},{"facet":"task","id":"task.av-interaction","label":"音视频交互"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对共享视频流上多个可独立编辑请求的准时提醒难题，WatchWeave 以版本化监视、事件进展与提醒历史结合的发生感知及先预留后生成的事务执行实现并发主动感知，在 3,738 个片段上以 8B 总体 30.58% 超过同骨干已发表智能体 2.93 个百分点并在 250 个样本上以原生语音取得 0.420 的视频时间分数，代价是多角色模型调用、6 秒间隔等策略约束与无固定阈值的峰值恢复可能引入噪声候选。"
paper_digest_reader_sections: [{"heading":"流式委托在三类变化下为何容易早报重报漏报","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"WatchWeave 如何把并发请求织成可版本化监视","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"事件进展与提醒资格为何要分开判定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"预留与生成之间如何防止重复与过时回答","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"3,738 个片段与 250 个交互样本证明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"移除各组件与改变峰值确认长度带来什么代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界条件、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Xiaohongshu Inc."],"name":"Chao Yuan"},{"affiliations":["Xiaohongshu Inc.","Huazhong University of Science and Technology"],"name":"Hewen Pan"},{"affiliations":["Xiaohongshu Inc."],"name":"Jiyang Qi"},{"affiliations":["Xiaohongshu Inc."],"name":"Daoxin Zhang"},{"affiliations":["Xiaohongshu Inc."],"name":"Cheng Chen"}]
paper_digest_abstract_sha256: "c11a5345a758c234e6238711240da78ebaa34772d3f793da49d8c320c482577e"
paper_digest_sidecars: {"citation.bib":{"sha256":"8b642092a1fb1ad45bf0473e6bb440ff87a6c2fb556728397bcb1e37e5878f1d","url":"/audio-research-portal/client/papers/2026-12-03/2612-03640/citation.bib"},"citation.json":{"sha256":"e4a8eda84f5adc5b07fe7cd4b3620d83acf1d09fdc9f6f46c9d1a199bfce54aa","url":"/audio-research-portal/client/papers/2026-12-03/2612-03640/citation.json"},"citation.ris":{"sha256":"490c9c14359ae3447443355d68778df3d812e0a66a32834b2866f8a01c9bf5b0","url":"/audio-research-portal/client/papers/2026-12-03/2612-03640/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ea2853ed8aa1092b42dbc21799ace62d7298ac085d5455f255fede0b3c900554","url":"/audio-research-portal/client/papers/2026-12-03/2612-03640/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "86379d7ad8cc33832196d4a7b7e3659f06a3b9c539da20bb165ecdabb5c9342f"
paper_digest_api_reader_plan_sha256: "d76bf6ef598d33a7f3bcabd1a3a0f76a0ba4970e6092c48ad4bb50d87ab45f2e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d4ea85aef8a1101b2fd8d13bc47c342a15364962b1ca83155093b425876f46b3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "c2d2e4c7581175968f20a466d2a57796d209bb544e8100dba602dbedad61a9a2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dde4822d29a5387048df5db24b3a8150d587af21bab981a92b8a46cf88c33f5a"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a2aa64b66bdab787130a984211c62a5ff6e598e101df6409c1f66412cc4f7110"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 WatchWeave：流式视频上的并发主动感知与事务执行

> 英文题目：*[WatchWeave: Concurrent Proactive Perception and Transactional Action over Streaming Video](https://arxiv.org/abs/2612.03640v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) → [文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval)；[音视频交互](/audio-research-portal/papers/?concept=task.av-interaction)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Chao Yuan：Xiaohongshu Inc.
- Hewen Pan：Xiaohongshu Inc.；Huazhong University of Science and Technology
- Jiyang Qi：Xiaohongshu Inc.
- Daoxin Zhang：Xiaohongshu Inc.
- Cheng Chen：Xiaohongshu Inc.

## 📌 核心摘要

**问题与瓶颈：** 流式视频助手面对不断推进的单路视频流，需要同时维持多个用户请求，在视觉事件发生时决定是否为每个未完成请求发出提醒。同一场景可对应吃与喝两个独立目标，回答中间提问或修改其中一个目标不应清除另一个目标的历史。视觉证据本身存在波动，杯子靠近嘴边与真正饮用难以区分，短动作可能落在采样间隔之间，孤立预测容易产生过早、重复或漏报。请求与提醒历史还会在推理过程中变化，取消可能在答案生成完成前使其失效。已有的 IPI-Agent 以任务视频相似度变化控制开关，只能度量视觉支持强度，无法判断该次发生是否已被提醒，也无法感知推理开始后请求是否已经改变。

**核心思路与方法架构：** 与最接近的 IPI-Agent 相比，WatchWeave 保留结构化持久记忆，增量在于把感知证据、提醒历史与执行校验绑定到同一版本化请求，并以确定性规则与事务预留决定通知资格。系统在 IPIBench 以 1 FPS 采样、在 OmniInteract 以 2 FPS 采样，均保留最近 16 帧，命令编译器把复合请求拆分为独立监视记录（Watch），每个记录记为 \(W_{i}^{r}=(p_{i},q_{i},a_{i})\)，分别表示检测内容、提醒规则与应答内容，注册表保存事件证据、确认计数与提醒分配。事件状态观测器对单帧给出 ABSENT、PREPARE、ACTIVE、POST 与 UNKNOWN 阶段，对相邻帧给出 ENTER、EXIT、STAY_ACTIVE、STAY_INACTIVE 与 UNKNOWN 边界，入口需要非活跃后接 ACTIVE 与 ENTER 一致；应答提议器对每个 Watch 给出 Act 或 Mute，可选的相对峰分支在持续 No 输出下观察 Yes 得分先升后降以补充候选。通知控制器以确定性规则 \(F\) 融合三路证据与历史形成计划 \(\pi_{i,t}\)，有效性检查与比较并交换原子预留先占用提醒名额再生成文本或语音，最终请求检查在发布前再次确认请求版本与观测是否仍然有效。

**关键实验与核心代价：** 在全部 3738 个 IPIBench 片段上，8B 配置 Overall 为 30.58%，高于同骨干已发表 IPI-Agent 的 27.65%，差距为 2.93 个百分点，重复主动性从 15.09% 变为 20.75%，多任务管理从 11.82% 变为 17.02%，交错类别从 27.18% 变为 29.66%；32B 配置 Overall 为 34.54%，理解任务为 34.36%，取消任务为 53.70%。在全部 250 个 OmniInteract 样本的视频时间评测中，原生语音的交互感知质量及时性 F1 为 0.420，文本为 0.427，连续应答 1QnA 分别为 0.165 和 0.205，高于表内已发表最高值 0.052，评测使用 GPT-4o 裁判且未提供人工主观听测。消融显示去掉应答生成器 Overall 下降 3.88 个百分点（8B）与 4.14 个百分点（32B），理解任务跌至 0.38%，去掉事件状态识别下降 2.86 个百分点（8B），去掉相对峰恢复下降 0.82 个百分点（8B）。代价方面，相对峰探针在每模型 90445 帧中仅调用 395 次与 440 次，占比为 0.44% 与 0.49%，静默监测端到端平均时延为 0.660 秒，实时系数为 0.660，79.9% 的普通静默步骤在 1 秒内完成。

**适用边界与深读导览：** 上述结论成立于官方轮询窗口、IPIBench 1 FPS 与 OmniInteract 2 FPS 的 16 帧上下文、温度零与关闭思考模式，以及视频时间回放计分且排除本地语音合成计算时间的条件下，未覆盖摄像头采集编码、远端服务波动与多用户并发部署。原生语音与文本共享控制决策，0.007 的总体差距只反映实现与计时差异，不代表控制策略差异。欲深究阶段边界一致性、提醒重整规则与事务预留算法，可查阅下方方法概述和架构、细节详述与局限与问题对应段落，附录 B 与 C 给出策略表与时延口径。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/lijinzhao30/IPI/tree/main/Evaluate> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Lucky-Lance/OmniInteract/tree/de304cef35fd9a50a5caadb5090c34cfbf0dd868/eval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3.5-397B-A17B-FP8> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/zai-org/GLM-4.6V> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/aurateam2026/AURA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 流式委托在三类变化下为何容易早报重报漏报

#### 持续委托面临的三类变化

流式视频助手需要在持续观察中维持用户委托，即使中间插入即时问答与指令修改仍要保留未完成任务。典型例子是在同一画面下同时要求在吃时提醒一次，并在喝时另行提醒，两个目标各自独立完成或修改。一个请求需要说明检测什么、何时以何种频率提醒以及回应什么，多个请求可以指向同一场景却有不同完成时间与提醒规则。回答即时问题不应清除监控，完成一个目标也不应结束另一个目标的观察。

中间问答与编辑要求保留未完成任务，已有评测显示此类提问后监控能力会减弱。视觉证据本身也会波动，杯子靠近嘴边形似喝水，短暂动作可能只被部分观察到，孤立预测容易产生过早、重复或漏报。请求或提醒历史还可能在推理过程中变化，取消可能在正确答案生成完成前使其失效。有效提醒因此同时依赖事件证据、请求要求、既往通知与执行时刻状态。

#### 已有记忆门控为何仍不充分

已有路线通过结构化主动记忆支持任务的增加、编辑、取消与并行监控，并用阈值化的任务与视频相似度变化来抑制或恢复回应。这类变化衡量的是视觉支持强度，但不能直接回答该次发生是否已被报告，也不能回答推理开始后请求是否已经变化。本文把并发主动感知定义为在共享视频流上维持多个同时存活且可独立编辑的请求，并为每个请求判定何时给出有效回应。感知问题是发生了什么，交互问题是当前哪个未完成请求应当收到回应。

过早、重复与漏报分别指向判定条件的不同缺失。过早触发是没有等到充分进入证据便回应，重复提醒是没有记住既往通知而再次占用提醒机会，模糊漏报则是在证据不完整时缺少补充恢复手段。三者共同说明仅凭视觉相似度不足以决定是否提醒，还需结合提醒历史与执行时刻状态。下文将围绕这 3 类失效解释并发感知的设计动机，为持久意图编织与事务执行建立对照。

### WatchWeave 如何把并发请求织成可版本化监视

#### 与最近既有基线相比改了什么

WatchWeave 不是重新训练视觉语言模型，而是为 Qwen3-VL-8B 与 Qwen3-VL-32B 增加运行时。指令编译器把复合请求拆成多个 Watch，监视注册表保存其版本与历史，事件状态观察器与回应提议器分别提供相位边界证据与是否回应的建议，通知控制器结合提醒历史形成计划，再经有效性检查与原子预留后生成并发布。评测沿用官方采样，IPIBench 为 1 FPS 与最近 16 帧，OmniInteract 为 2 FPS 与最近 16 帧，解码温度为零并关闭思考模式。原文未披露视觉特征维度、投影层宽度与码率细节。

#### 一秒视频如何走完全流程

以吃与喝两个 Watch 为例，6 秒时存活数为 2，10 秒时吃完成而喝继续存活，13 秒时仍存活 1 个，16 秒时喝完成而存活数归零。每秒 1 帧进入共享上下文，系统复制受监控 Watch 状态与请求标识，观察器输出相位与边界，提议器输出 Act 或 Mute，控制器结合规则与历史形成更新计划。计划先经请求版本与当前帧检查，再经注册表原子比较更新，成功后预留并生成，最终请求检查通过后发布。一次看清该链条有助于理解后续公式与事务路径的分工。

该设计把每个请求表示为三元组，目标是区分检测内容、提醒规则与回应内容，关键符号如下，i 为请求编号，r 为版本号，\(p_{i}\) 为检测描述，\(q_{i}\) 为提醒规则，\(a_{i}\) 为回应说明，规则区分动作起始、状态进入与条件持续。

\[W_{i}^{r}=(p_{i},q_{i},a_{i}),\]

把视觉目标与提醒规则解耦是该式的统计直觉，同一事件证据可以服务单次提醒与重复提醒等不同规则。规则注明单次或重复、确认与时间要求，修订 r 递增时编辑仅推进对应 Watch 而不重置其他 Watch 的历史。极端情形下，单次 Watch 分配一次即完成，重复 Watch 则需等待间隔与重激活，若把提醒规则误绑到视觉目标上，吃完成就会错误结束喝的观察。表示结果直接写入注册表，供控制器读取规则与历史以决定是否提醒，并为事务检查提供比较基准。

下图上半展示单流双请求的独立生命线，下半展示先预留后生成的 3 段架构，实线传递证据与计划，虚线表示条件恢复。该图有助于定位各模块输入输出，理解生成优先与预留优先两条路径分别适用于一次性与循环 Watch 的不同情形。

[![原论文 Figure 2：From continuing requests to valid responses.](https://arxiv.org/html/2612.03640v1/fig1_framework.png)](https://arxiv.org/html/2612.03640v1/fig1_framework.png)

*论文图 2：单流双请求生命线与先预留后生成三段架构的证据与计划流向（原论文 Figure 2）。*

上半用 6 秒、10 秒、13 秒与 16 秒 4 帧说明同一视频流下两个 Watch 的存活数从 2 变为 1 再变为 0，吃与喝分别完成。下半左侧为指令编译与注册表，中间为共享视频加存活 Watch 进入观察器与提议器，再经相对峰值恢复进入通知控制器形成更新计划，右侧为有效性检查、回应预留、回应生成与最终请求检查。生成优先路径用于一次性和无结构化计划情形，预留优先路径用于循环 Watch 的结构化计划。

### 事件进展与提醒资格为何要分开判定

#### 相位与边界如何互相核验

事件状态观察器为每次观察给出相位，为相邻两次观察给出边界。相位描述当前发生了什么，包括 ABSENT、PREPARE、ACTIVE、POST 与 UNKNOWN，边界描述两者之间变化，包括 ENTER、EXIT、STAY_ACTIVE、STAY_INACTIVE 与 UNKNOWN。进入要求已知非激活相位后接 ACTIVE 且同时预测为 ENTER，相位与边界不一致则判为争议，证据不足则记为 UNKNOWN。观察标识与时间戳用于剔除重叠窗口的重复声明，PREPARE 保留动作前兆并支持辅助边界查询，POST 保留余波并可支持采样间隙中漏掉激活态的短动作恢复。

回应提议器联合读取共享视频上下文与存活 Watch 描述，对每个目标输出 Act 或 Mute。经时间确认的 Act 提议可补偿缺失进入证据或支撑持续条件，ENTER 沿用观察器的边界检查，Act 确认则在连续观察上累积。相对峰值恢复分支在常规路径沉默时提供补充候选，仅当提议为 Mute、观察为 ABSENT 且 Watch 符合条件时准入，每次准入增加一次额外前向计算。同一帧的裁剪拼图探针询问同一视觉语言模型当前帧任意局部是否满足 Watch 谓词，返回单个 Yes 或 No 及其首词元得分。

该分支在 Watch 局部历史内比较相对得分，目标是无须固定阈值即可发现峰后回落，符号如下，n 为连续探针编号，\(\xi_{i,n}\) 为归一化 Yes 得分，\(y_{i,n}\) 为输出词元，\(H_{i,n}\) 为最近至多 8 个探针集合，\(\kappa_{i,n}\) 为是否形成候选。

\[\begin{aligned} \displaystyle\kappa_{i,n}={} \displaystyle[\hat{y}_{i,n-3:n}=\mathrm{No}^{4}]\land[\xi_{i,n-3}&lt;\xi_{i,n-2}<\xi_{i,n-1}] \\ \displaystyle\land[\xi_{i,n}<\xi_{i,n-1}]\land\left[\xi_{i,n-1}&gt;\max_{\begin{subarray}{c}j\in H_{i,n}\\ j\leq n-2\end{subarray}}\xi_{i,j}\right]. \end{aligned}\]

该式的统计直觉是在历史内部做序数比较，两次严格上升形成历史新高后再严格下降，说明峰值已过且当前为峰后一拍，无须回溯到峰值时刻。全部 R 加 D 加 1 个观察均需为 No，保证常规分类仍沉默。极端情形下，得分噪声本身也可形成上升下降，模式本身不能证明事件发生，任务编辑、提醒更新与证据源变化都会重置历史。默认 R2D1 在 8B 上总体最高，D 为 0 则在新高处即提议而不等待下降。输出的恢复证据保留来源与观察对，随后仍须通过事件、提醒可用性、确认与间隔检查以及注册表应用，不能直接触发注册表写入。

#### 通知控制器如何综合 3 路证据

控制器把 3 路证据与提醒历史变成提议，目标是区分事件进展与提醒资格，输入为版本化 Watch、当前状态 \(z_{i,t}\)、提议 \(g_{i,t}\)、观察器证据 \(e_{i,t}\) 与恢复证据 \(\lambda_{i,t}\)，输出为提议下一状态与是否提醒 \(d_{i,t}\)。静默时仍累积计数，计划记录前后状态以供事务核验，互补提议与恢复候选为替代输入源。

\[(z^{\prime}_{i,t},d_{i,t})=F\bigl(W_{i}^{r},z_{i,t};g_{i,t},e_{i,t},\lambda_{i,t}\bigr).\]

该式的物理直觉是发生与应答分离，已确认进入支撑起始敏感请求，已确认 Act 与恢复候选补偿不完整进入证据或支撑持续条件。控制器按时间规则与提醒可用性核对，分配提醒即完成单次 Watch 或消耗循环 Watch 当前机会。静默步仍累积证据并恢复提醒可用性，Mute 是回应决策而非事件终止标签，因此在持续 ACTIVE 期间经连续 Mute 仍可恢复资格。极端情形下，连续确认间隔超过 2 秒则重新计数，延迟条目超过 4 秒则丢弃，未满足 6 秒间隔则保持沉默。形成的计划记录前后状态与决策，交由有效性检查与原子比较更新执行。

下图以铜色平底锅持续可见为例，展示一次提醒后如何抑制重复并在条件满足后再次提醒，勾选表示进入支持，锁形表示提醒锁定，铃形表示重激活后可用，该时序是理解重激活规则的关键。

[![原论文 Figure 4：Event tracking and repeated notification.](https://arxiv.org/html/2612.03640v1/fig2_occurrence_revision.png)](https://arxiv.org/html/2612.03640v1/fig2_occurrence_revision.png)

*论文图 4：铜色平底锅持续可见下的提醒抑制、重激活与再次提醒时序（原论文 Figure 4）。*

76 秒观察为 ACTIVE 且提议为 Act，系统给出提醒，随后 77 秒与 78 秒虽仍为 ACTIVE 与 Act 但因间隔不足保持沉默。101 秒出现 Mute 加 ABSENT，且距上次提醒已 25 秒，满足 6 秒间隔后恢复资格。105 秒再次出现 ACTIVE 与 Act 并给出第二次提醒。放大的局部像素用于确认锅具位置，提醒状态为决策后状态。该例说明事件持续存在不等于每次都应提醒，提醒资格由历史与间隔共同决定。

### 预留与生成之间如何防止重复与过时回答

#### 先预留后生成与先生成后校验的分工

循环 Watch 的结构化计划走先预留后生成路径。有效性检查先核对请求版本与观察是否仍为当前，注册表再以原子比较并交换方式检查计划基于的状态是否仍与当前一致。两者针对不同变化，请求版本检测指令编辑，原子比较检测即使指令未变但提醒历史已被其他已接受计划改变的情形。例如两个计划指向同一喝水请求，第一个已接受提醒改变了期望状态，第二个基于旧状态的计划就会比较失败。已接受计划写入下一状态并更新提醒计数与时间，同时创建待发布回应记录以占住本次机会，重放相同计划复用记录而不另起生成。

该路径把预留与生成绑成两步，目标是先占住机会再生成内容，符号如下，\(\mathcal{R}\) 为注册表，\(\pi_{i,t}\) 为更新计划，\(\rho_{i,t}\) 为预留记录，\(G\) 为生成器，\(X_{t}\) 为视频与任务上下文，\(y_{i,t}\) 为候选回答。

\[\rho_{i,t}=\operatorname{ReserveCAS}(\mathcal{R},\pi_{i,t}),\qquad y_{i,t}=G(X_{t},W_{i}^{r},\rho_{i,t}).\]

该式的执行直觉是比较与更新为同一原子操作，每个 Watch 独立事务，早成功预留即使后计划失败仍保持提交。极端情形下，比较失败或重放已有待处理工作则记录拒绝或延迟重放而不生成，重复计划不会产生第二份生成或第二条提醒。输出的预留进入待生成队列，生成器基于已提交上下文产生文本或原生语音，最终请求检查再次核对请求版本与当前观察。若用户在此期间取消或修改请求，答案被扣留而不发布，否则附到预留上发布。该机制保护请求与状态一致性，视觉正确性仍依赖感知与回应模型。

一次性 Watch 与无有效结构化计划情形走先生成后校验路径，先生成内容再检查当前请求并更新注册表。同一注册表内经更新接口的持久写入保证每个预留至多一条就绪回应记录，预留原子存储身份与期望快照，回答附着将记录从待处理变为就绪，相同答案复用，不同答案拒绝。中断后可经底层接口恢复已有待处理记录，界面层不另起重复生成而留待显式恢复。若任务编辑介入，最终请求检查扣留过时答案但保留预留。

下图用喝水提醒示意两种竞争，上面为同一计划到达两次，下面为生成过程中用户取消，均说明预留防重复与最终检查防过时的分工，文字记录了生成文本与是否发布的结果。

[![原论文 Figure 6：Reservation and final request checking address different events.](https://arxiv.org/html/2612.03640v1/execution_timeline_demo.svg)](https://arxiv.org/html/2612.03640v1/execution_timeline_demo.svg)

*论文图 6：同一计划重放复用与生成中取消扣留的事务执行示意（原论文 Figure 6）。*

上半从提醒可用且事件确认开始，预留一次并创建 1 号记录，相同计划重放时复用 1 号记录，不再二次生成或二次发布，最终仅发布一次他们正在喝水。下半从预留一次开始，回答生成尚未完成时用户取消 Watch，最终请求检查发现已取消而扣留已生成的他们正在喝水，不产生过时通知。两条时间线说明预留防止重复工作，最终检查防止过时答案，二者针对历史变化与请求变化这两类不同事件。

### 3,738 个片段与 250 个交互样本证明了什么

#### 总体得分如何聚合与评测协议是否可比

IPIBench 包含 3,738 个片段，覆盖主动监控、任务管理与问答交织 3 类。官方协议以 1 FPS 采样并保留最近 16 帧，主动轮询从每个参照触发前后各 4 秒以 1 秒步进推进，首次触发在参照 1 秒内算准时，重复与多轮任务要求全部指定触发与交互通过。模型为 Qwen3-VL-8B 与 Qwen3-VL-32B，解码温度为零并关闭思考模式，空存活期跳过模型调用。OmniInteract 包含 250 个样本，1Q1A 覆盖主动、嵌套与实时交互，1QnA 要求对持续指令给出多次时间对齐回应。视频以 2 FPS 采样并保留最近 16 帧，语音指令经原生音频输入解码并在每段结束时释放，文本与原生语音共享同一控制决策。

总体得分为 3 类均值的均值，每类先平均其 3 个任务得分，时间与理解先平均其子类型得分，权重按类别与任务均等而非按片段数加权，任务特异效应可能在总体中被稀释。原生语音经发音器渲染为 24 kHz 音频，按决策时刻锚定并按实际波形时长在视频时间线上摆放，本地合成耗时不计入锚点，区别于墙钟延迟。

\[\mathrm{Overall}=\frac{1}{3}\sum_{c=1}^{3}\left(\frac{1}{3}\sum_{j\in\mathcal{T}_{c}}\mathrm{TaskScore}_{j}\right).\]

该式的统计直觉是宏平均防止片段数大的任务主导总体，c 为 3 类索引，\(\mathcal{T}_{c}\) 为每类三任务集合，TaskScore 为官方发布任务得分。极端情形下，若某类完全失效，总体仅下降约三分之一权重，子类型先平均则平滑时间与理解内部波动。若按片段数加权，长视频任务将主导结论。输出的总体用于全部主表对比，例如 8B 的 30.58% 即 32.31%、29.76% 与 29.66% 3 类均值的均值，后续增益均在此口径下计算。

#### IPIBench 总体与多任务增益有多大

3 组 8B 实录轨迹对照过早、重复与漏报 3 类失效，分别展示本地参照流程与移除注册表提交后的行为差异。三栏共享同一时间容差判定，左栏关注喝水起始，中栏关注举重重复，右栏关注跳舞模糊证据。结合提醒历史与执行状态观察这些轨迹，可为理解总体得分中的重复与多任务增益提供直观背景。

[![原论文 Figure 1：Premature, repeated, and missed notifications in streaming video.](https://arxiv.org/html/2612.03640v1/fig_intro_labeled.png)](https://arxiv.org/html/2612.03640v1/fig_intro_labeled.png)

*论文图 1：三类提醒失效对照：过早触发、重复提醒与模糊事件漏报的实录轨迹（原论文 Figure 1）。*

三栏分别对应过早、重复与模糊证据。左栏喝水参照为 17 秒，本地参照在 13 秒触发，偏早 4 秒，WatchWeave 在 16 秒触发，落入容差。中栏举重开始事件下，无历史记忆的变体在 81 秒至 85 秒给出 5 次提醒，完整系统仅在 81 秒提醒一次。右栏跳舞事件参照为 1119 秒，本地参照漏报，WatchWeave 在 1120 秒经相对峰值恢复给出提醒。3 组轨迹说明总体提升来自判定与记忆而非单一视觉增强。

下表精简自原文 Table 2，仅保留离线同骨干、已发表同骨干智能体与两档 WatchWeave，列覆盖理解、重复提醒、监控均值、取消、多任务、管理均值、交织均值与总体，用于核对同骨干提升口径。

| Method / model | Size | Monitoring Und. | Monitoring Rep. | Monitoring Avg. | Management Can. | Management Mul. | Management Avg. | Interleaved Avg. | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-VL | 8B | 24.51 | 4.25 | 23.96 | 1.39 | 9.22 | 9.35 | 22.41 | 18.57 |
| Qwen3-VL | 8B | 25.37 | 15.09 | 29.03 | 44.91 | 11.82 | 26.74 | 27.18 | 27.65 |
| WatchWeave | 8B | 25.15 | 20.75 | 32.31 | 46.76 | 17.02 | 29.76 | 29.66 | 30.58 |
| WatchWeave | 32B | 34.36 | 25.00 | 38.85 | 53.70 | 20.09 | 34.33 | 30.44 | 34.54 |

8B 总体为 30.58%，已发表同骨干智能体为 27.65%，提升 2.93 个百分点，3 个类别均值均有上升。重复主动性从 15.09% 升至 20.75%，多任务管理从 11.82% 升至 17.02%，分别对应重复事件监控与并发请求处理。交织类别从 27.18% 升至 29.66%，说明改进延伸到监控加问答的混合片段。32B 总体为 34.54%，理解为 34.36%，取消为 53.70%，高于 8B 的 25.15% 与 46.76%。需注意 8B 理解 25.15% 略低于同骨干智能体的 25.37%，并非所有子项均胜出。

#### 原生语音与文本在视频时间线上差多少

下表来自原文 Table 3，展示全部 250 个样本的交互感知质量及时性分数，文本与原生语音共享控制决策，差异仅来自实现与时间摆放，评分基于视频时间线，区别于附录静默监控的墙钟延迟。

| Method / model | Size | Nested | Real-time | Proactive | 1Q1A | 1QnA | All |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini 2.5 Flash Live | NR | 0.398 | 0.553 | 0.121 | 0.428 | 0.028 | 0.344 |
| AURA | 8B | 0.596 | 0.376 | 0.549 | 0.467 | 0.052 | 0.363 |
| MiniCPM-o 4.5 | 9B | 0.599 | 0.337 | 0.607 | 0.456 | 0.015 | 0.368 |
| WatchWeave-Omni | 30A3B | 0.600 | 0.431 | 0.517 | 0.492 | 0.165 | 0.420 |
| WatchWeave-Omni | 30A3B | 0.627 | 0.424 | 0.492 | 0.488 | 0.205 | 0.427 |

原生语音总体 IA-QTF1（交互感知质量及时性分数）为 0.420，文本为 0.427，两者差距为 0.007，1QnA 上分别为 0.165 与 0.205，差距为 0.040，均高于已发表最高 0.052。嵌套为 0.600，1Q1A 为 0.492，实时为 0.431，主动为 0.517。由于共享决策，该对比隔离了回应实现及其时间效应的影响。评测使用官方代码与 GPT-4o 裁决协议，经自动语音识别与强制对齐后计分，未安排人工听测，因此分数为神经代理与模型裁决下的代理指标，与人工平均意见分的背离程度未经检验。

### 移除各组件与改变峰值确认长度带来什么代价

#### 四个组件移除的组合效应

消融在全部 3,738 个片段与 90,445 帧上进行，完整参照与主表一致，每次移除同时停用其依赖机制，因此衡量的是组件组合效应而非内部单项检查的孤立贡献。预测按片段标识配对，便于比较同集干预。在 90,445 帧中相对峰值探针分别调用 395 次与 440 次，占比 0.44% 与 0.49%，说明恢复分支为低频补充而非主路径，其额外前向计算代价有限。

下表精简自原文 Table 4，列为重复提醒、多任务、理解、总体与差值，行覆盖 8B 与 32B 的全量与 4 种移除，用于定位各机制的任务级贡献。

| Size | Configuration | Selected tasks Rep. | Selected tasks Multi | Selected tasks Und. | Overall | Δ |
| --- | --- | --- | --- | --- | --- | --- |
| 8B | WatchWeave (full) | 20.75 | 17.02 | 25.15 | 30.58 | – |
|  | w/o Event-State/Recognition | 12.26 | 15.13 | 27.13 | 27.72 | −2.86 |
|  | w/o Registry Commit† | 12.26 | 8.27 | 27.40 | 28.87 | −1.71 |
|  | w/o Response Generator | 17.92 | 14.42 | 0.38 | 26.70 | −3.88 |
|  | w/o Relative-Peak | 16.51 | 14.66 | 27.64 | 29.76 | −0.82 |
| 32B | WatchWeave (full) | 25.00 | 20.09 | 34.36 | 34.54 | – |
|  | w/o Event-State/Recognition | 16.51 | 17.97 | 33.88 | 32.54 | −2.00 |
|  | w/o Registry Commit† | 15.57 | 9.93 | 34.48 | 31.93 | −2.61 |
|  | w/o Response Generator | 25.00 | 18.44 | 0.38 | 30.40 | −4.14 |
|  | w/o Relative-Peak | 25.94 | 18.91 | 33.21 | 33.89 | −0.65 |

移除事件状态与识别使总体下降 2.86 个百分点与 2.00 个百分点，重复主动性从 20.75% 降至 12.26% 以及从 25.00% 降至 16.51%，支持事件跟踪对重复提醒的作用。移除注册表提交使总体下降 1.71 个百分点与 2.61 个百分点，多任务管理从 17.02% 降至 8.27% 以及从 20.09% 降至 9.93%，对应并发请求处理。移除回应生成器带来最大总体下降 3.88 个百分点与 4.14 个百分点，理解从 25.15% 与 34.36% 降至 0.38%，管理仅下降约 1 个百分点，说明回应内容超越触发时机。移除相对峰值后总体为 29.76% 与 33.89%，全量总体更高，但关闭分支在 8B 理解与 32B 重复上更高，分别为 27.64% 对 25.15% 与 25.94% 对 25.00%，属于任务级效应而非候选级语义精度或噪声鲁棒性。

#### 峰值确认形状与静默延迟代价

参数扫描改变相对得分轨迹形状，R 为保留历史内连续严格上升至新高的次数，D 为新高后连续严格下降次数，候选要求全部 R 加 D 加 1 个观察均为 No。默认 R2D1 在 8B 上最高，32B 上 R1D1 与 R2D1 分别为 34.61% 与 34.54%，提醒策略参数独立于该扫描，扫描使用九任务宏平均，等价于 3 类均值的均值。

下表为原文 Table 5 的全部 9 种组合在两档模型上的总体得分，深色标记默认 R2D1，加粗标记每列最高，用于核对形状敏感性与默认选择的依据。

| R | 8B D=0 | 8B D=1 | 8B D=2 | 32B D=0 | 32B D=1 | 32B D=2 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 29.36 | 29.30 | 29.37 | 33.69 | 34.61 | 34.58 |
| 2 | 29.57 | 30.58 | 29.30 | 34.10 | 34.54 | 33.76 |
| 3 | 29.58 | 29.43 | 29.46 | 34.16 | 33.82 | 34.47 |

8B 下 R2D1 为 30.58%，为报告中 8B 最高，邻近设置如 R2D0 的 29.57% 与 R2D2 的 29.30% 均更低。32B 下 R1D1 为 34.61%，R2D1 为 34.54%，差距为 0.07 个百分点，其余如 R1D2 的 34.58% 与 R3D2 的 34.47% 紧随其后。D 为 0 在新高处即提议而不等待下降，D 为 1 与 2 分别等待一拍与两拍后再确认，后续通知检查保持不变。该扫描使用九任务宏平均，等价于 3 类均值的均值。

下表为 8B 静默监控的端到端延迟，在 9 个片段共 246 采样帧上测得，浏览器以 1 Hz 顺序调度，感知调用经远程多模态接口完成，用于评估实时部署的可行性。

| Path | Frames | Mean (s) | P50 (s) | P95 (s) | ≤1 s | RTF |
| --- | --- | --- | --- | --- | --- | --- |
| Ordinary Mute | 139 | 0.660 | 0.544 | 1.303 | 79.9% | 0.660 |
| All Mute | 141 | 0.740 | 0.548 | 1.308 | 78.7% | 0.740 |

普通静默 139 帧平均为 0.660 秒，中位为 0.544 秒，95 分位为 1.303 秒，1 秒内完成 79.9%，RTF（实时系数）为 0.660。包含附加识别恢复检查的全部静默 141 帧平均为 0.740 秒，中位为 0.548 秒，95 分位为 1.308 秒，1 秒内完成 78.7%，RTF 为 0.740。测量从准备帧上传到收到完整应用结果，含远程模型调用、本地控制与客户端通信，不含相机采集与图像编码。服务加速器与服务精度未记录，客户端为单会话单飞行帧且无复制请求。该延迟区别于语音摆放的视频时间得分，生成回应的延迟未经单独报告。

### 边界条件、复现前提与工程选型建议

#### 未验证范围与复现核对

有效性检查与原子预留保护请求与状态一致性，视觉正确性仍依赖感知与回应模型。相对峰值归一化不校准为事件概率，得分噪声本身也可形成峰形，模式本身不能确立事件发生，候选准入、注册表提交与语义正确的用户提醒是 3 个不同结果。延迟仅在静默监控下测得，样本为 9 个片段共 246 帧，生成与发布路径的延迟、吞吐与显存开销原文未披露。评测未安排人工听测，交互质量及时性分数依赖官方代码、自动语音识别、强制对齐与 GPT-4o 裁决，与人工平均意见分的差异未经检验，也未报告方差、置信区间与失效案例的系统统计。已选示例均为 WatchWeave 在容差内而参照偏早、漏报或偏晚的情形，不代表所有片段。

复现需注意总体按类别与任务均等加权而非按片段数加权，时间与理解先平均子类型。模型尺寸指名义检查点规模，NR 表示来源未报告服务规模，N/A 用于人工参照。7B 后缀遵循来源，Dispider 的 7B 指最终回应语言模型，Qwen3.5-Plus 对应 397B 家族并有 17B 激活参数，GLM-4.6V 为 106B，MiniCPM-o 4.5 为 9B，自研 Omni 检查点记为 30B-A3B 即 30B 总量与 3B 激活。原文未提供作者代码仓库与权重下载说明，仅引用第三方评测与公开检查点链接，第三方可用不证明作者已开源，当前链接不可用仅说明当时不可达。

#### 选型建议与试看指引

若任务需要重复监控与多任务管理，应优先保留事件跟踪与任务状态持久化，两者分别对应重复主动性与多任务管理的大幅下降。若模糊证据下漏报代价高，可开启相对峰值恢复，其额外前向计算仅占 0.44% 与 0.49% 采样帧，但需接受噪声峰导致的误候选仍需经提醒可用性、确认、间隔与注册表过滤。若取消与编辑频繁，应采用先预留后生成并保留最终请求检查，以复用重放记录并扣留过时答案。若回应内容质量关键，应保留回应生成器，确定性兜底会使理解降至 0.38%。试看时可对照吃喝独立完成、取消后无新增提醒、任务编辑后目标切换等实录，核对触发时刻是否落在参照 1 秒内容差内，并注意文本与原生语音共享决策而仅实现与摆放不同。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：无模型训练阶段，评测使用 IPIBench 全部 3,738 个片段与 OmniInteract 全部 250 个样本，均按官方划分与因果回放执行
- **算力与训练耗时**：原文未披露训练用加速器型号与数量，延迟测量使用远程服务的 Qwen3-VL-8B，浏览器以 1 Hz 顺序调度，加速器与服务精度未记录
- **核心超参数与配置**：解码温度为零并关闭思考模式，最多保留 16 帧，IPIBench 以 1 FPS 采样前后各 4 秒轮询，Omni 以 2 FPS 采样，通知间隔 6 秒，重激活需 3 次连续 Mute 或一致非激活加 Mute，确认间隔至多 2 秒，延迟条目至多 4 秒，相对峰值默认 R2D1
- **推理速度与部署开销**：相对峰值分支在 90,445 帧中调用 395 次与 440 次，占比 0.44% 与 0.49%，静默监控平均延迟 0.660 秒与 0.740 秒，RTF 为 0.660 与 0.740，95 分位约 1.303 秒与 1.308 秒
- **开源产物与协议状态**：原文未提供作者代码仓库与权重下载说明，仅引用第三方评测与公开检查点链接，复现需按附录协议自行实现运行时
- **附录与补充材料要点**：附录给出总体宏平均定义与加权方式，通知策略参数与决策顺序，相对峰值准入重置与调用统计，事务算法与双路径记录处理，以及延迟测量与定性示例细节

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.03640v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在全部3738片段上8B Overall达30.58%较同骨干IPI-Agent高2.93个百分点且重复与多任务均提升。

- 核心优势：在全量3738片段上完成四个移除臂的配对直接消融并定位注册表与事件识别的联合效应。

- 主要短板：OmniInteract依赖GPT-4o裁判且无人工主观听测，原生语音优势可能混入转写对齐与评测器偏差。

- 主要短板：大量确认计数与6秒间隔及4秒保留等阈值缺少原理依据且32B上R1D1与R2D1仅差0.07结论敏感。

- 主要短板：论文未提及代码权重数据集与演示链接，核心产物闭源无公开承诺仅引用第三方评测与模型卡。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
