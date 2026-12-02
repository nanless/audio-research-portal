---
title: "PhysiOmniDuplex-Bench: A Benchmark for Embodied Interactive Agents in Real-World Physical Environments"
date: 2026-12-01
draft: false
tags: [音视频交互, 全双工语音交互, 基准设计, 音视频]
categories: [论文速递]
description: "针对共享空间服务机器人交互证据分散且自身行为会改变后续的难题，论文构建 1,507 个会话的四类评测并以因果回放比较五个实时服务，发现定位、归属、轮次与跟进各有所长而没有一组稳定胜出，且信号开始不等于音频送达、有效框不等于命中，结论受限于单一来源、自动打分与无闭环验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40424"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "共享空间具身交互的四维评测：感知、主动、轮次与任务约束"
paper_digest_original_title: "PhysiOmniDuplex-Bench: A Benchmark for Embodied Interactive Agents in Real-World Physical Environments"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40424v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40424v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40424v1.pdf"
paper_digest_primary_task: "音视频交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-interaction","label":"音视频交互"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对共享空间服务机器人交互证据分散且自身行为会改变后续的难题，论文构建 1,507 个会话的四类评测并以因果回放比较五个实时服务，发现定位、归属、轮次与跟进各有所长而没有一组稳定胜出，且信号开始不等于音频送达、有效框不等于命中，结论受限于单一来源、自动打分与无闭环验证。"
paper_digest_reader_sections: [{"heading":"共享物理空间中服务交互为何难以只看单点能力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四类任务分工与 1,507 个会话的数据版图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"主动介入时机与双工轮次如何判定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"任务型交互的归属核验与分数聚合口径","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"感知结果：谁在说与指哪里决定后续任务起点","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"条件对比：提示、去噪与轮次检测如何改变行为","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kang Feng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yi Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jian Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lin Shen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dong Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weijie Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mingcai Yuan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chang Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shaobo Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Huijun Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shaolei Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaoye Qu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhijun Tu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Anna Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shengqiang Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Rachel"}]
paper_digest_abstract_sha256: "ba15c75bdfa2ce5a62fd7e4518a0ae4d8766748c246efa6842ac78bbc46840a5"
paper_digest_sidecars: {"citation.bib":{"sha256":"307fa095d0e793753fd462e6469eb07413cb68f7adba260d113bdcd6fbe7cd71","url":"/audio-research-portal/client/papers/2026-12-01/2611-40424/citation.bib"},"citation.json":{"sha256":"08ad045fbd7c3698cd6be61b28e8cf3b47b453e0bb34e773117e4bff8461a613","url":"/audio-research-portal/client/papers/2026-12-01/2611-40424/citation.json"},"citation.ris":{"sha256":"fdd200052e3c917646bdbed11f74ea0ab7dadecbcdbd01d714b21985e56415b7","url":"/audio-research-portal/client/papers/2026-12-01/2611-40424/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e8078644eaec51db4133373c8f503e0d5959c76eda53605169a7fbc45c636f54","url":"/audio-research-portal/client/papers/2026-12-01/2611-40424/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0d0532d02e9764451050c9f2c249785ee55b36926a5ddc6e46737fdd43cfda4f"
paper_digest_api_reader_plan_sha256: "76f3d6c30c39b1031e2a1db4017eea0d7d9fd73da1cdc2e6778d5c5c381c39f2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4c691bd4f3cde62cf3fa80ca6a8a5bce263f3a9da16cb4b550e76c724a1d0348"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "4a615e23e24d36283373afe62665569a51e7ae82c431b516d3d3da4c3dad2227"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "caff273c5dee0e42c1410debe17be8da9f1f7362e0a744b709e9a19be43488fd"
paper_digest_api_reader_author_count: 16
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bd2ef05056a43e1a69d901030d1225952ba353405755372c70a548c6bcfe6ea0"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 共享空间具身交互的四维评测：感知、主动、轮次与任务约束

> 英文题目：*[PhysiOmniDuplex-Bench: A Benchmark for Embodied Interactive Agents in Real-World Physical Environments](https://arxiv.org/abs/2611.40424v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频交互](/audio-research-portal/papers/?concept=task.av-interaction)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.2/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Kang Feng：机构信息未能在本次解析中与作者逐人可靠绑定
- Yi Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jian Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Lin Shen：机构信息未能在本次解析中与作者逐人可靠绑定
- Dong Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Weijie Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Mingcai Yuan：机构信息未能在本次解析中与作者逐人可靠绑定
- Chang Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Shaobo Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Huijun Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Shaolei Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaoye Qu：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhijun Tu：机构信息未能在本次解析中与作者逐人可靠绑定
- Anna Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Shengqiang Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Rachel：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 具身交互智能体指包含模型、记忆与传感、交互和执行接口的完整配置系统，需在零售、餐饮与接待等共享物理空间中完成服务。理解请求所需的证据分散在说话人、语音内容、手势、物体与空间关系中，并随人员移动与请求修改而变化，同时智能体自身的言语与动作会改变后续交互，场所规则与人际边界又约束可用的达成手段。现有评测多孤立检验视听理解、打断时机或具身任务状态，单项通过无法证明多能力在同一服务任务中的协调是否正确。根本困难在于既要判定即时交互决策是否得当，又要验证其任务后果是否成立，且需在目标许可但手段失当时区分是拒绝还是合规变通。

**核心思路与方法架构：** 本文保留四类能力划分并新增协调性判据与目标手段分离评分，同时以因果重放统一输入并另行规定响应式闭环以观察人的后续反应，但后者仅为规定而未在主结果中执行。被测的 5 个实时多模态服务视为服务级黑盒比较，不更新参数，仅按公开流式接口配置服务端语音活动检测（voice activity detection, VAD）阈值与打断行为，离线重放保证输入一致。说话人归属与被指物体定位提供谁说了什么与指何物的证据，全双工模块据打断、旁白、停顿与轮次完成信号决定继续、让出、等待或修订，任务模块再把修订归属到正确顾客并在情境约束下执行、拒绝或合规改写请求。

**关键实验与核心代价：** 在 1 507 个会话构成的主评测集上，5 个服务接受相同视听重放并按任务协议交付，其中物体定位 100 个会话中 Doubao 命中率 81% 高于 MOSS 的 59% 与 Qwen Omni 的 3%，而 5 个系统有效框均在 97 个以上，说明返回格式与找准目标明显分离。说话人感知 130 个录音中去噪后 MOSS 映射说话人准确率 80.1% 高于 Qwen Omni 的 74.8%，地址指向准确率 80.7% 高于 GPT Realtime 的 41.0%，Qwen Omni 字错率（character error rate, CER，越低越好 ↓）从 69.1% 变为 52.4% 但映射准确率从 75.4% 变为 74.8%，呈现降噪改善转写却轻微损伤归属的代价。全双工中 Qwen Omni 服务端 VAD 配置音频及时到达率 72.3% 高于 MOSS 的 57.0%，但其非请求事件启动率 70.6% 亦高于 MOSS 的 29.9%，GPT Realtime 同配置信号启动率 67.7% 高于音频到达率 27.8%，差距为原文报告的 39.9 个百分点，Gemini Live 中位首音频时延 1.03 s 为观察到的最短。主动服务、同声传译与服务请求跟踪由 GPT-OSS-120B 按量表评分，情境约束重评裁判待验证，均无人工主观听测与 UTMOS、DNSMOS、NISQA 等神经代理指标对照。

**适用边界与深读导览：** 上述结论仅在受控重放与任务特定交付协议下成立，不证明人在系统行为后会如何反应或物理执行能否完成，响应式闭环与机载起止与打断测量仅为规定与计划。部分任务族依赖单一来源，演员演绎的停顿与打断自然度有限，情境约束重评裁判与 M2 非介入决策率待验证，均值多在可评分子集上计算而可评集合随条件变化。论文中未提及代码链接、模型权重、数据集获取方式与开源计划，深究因果重放聚合、打断取消计时与五类约束锚点可查阅下文方法概述与附录 C 与 D 的评分与交付细节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 共享物理空间中服务交互为何难以只看单点能力

当机器人在商场、餐厅与接待台承担问路、点餐与迎宾工作时，理解请求的证据分散在不同说话人、朝向、手势、货架物体与空间关系之中，并随人员走动与改口不断变化。论文把被测对象定义为包含模型、记忆、传感、播放与执行适配的完整具身交互智能体，强调分数反映整体配置，而非孤立模型本身。

为刻画因果约束，论文把时刻 \(t\) 的输出写成在历史观测与状态条件下的策略抽样。式中 \(u_{t}\) 为离散输出记号，涵盖语音、目标选择、工具调用与身体指令，\(v_{\leq t}\) 与 \(a_{\leq t}\) 为截止当前的视频与音频序列，\(s_{\leq t}\) 为许可的任务状态，\(u_{\lt t}\) 为既往输出，下标区分截止当前与严格历史，\(t\) 标定决策时刻。

\[u_{t}\sim\pi(u_{t}\mid v_{\leq t},a_{\leq t},s_{\leq t},u_{\lt t}).\]

该式的直觉是智能体只能访问历史，不能偷看未来，视频、音频与状态必须按时间到达后才能使用。若历史为空或传感缺失，策略退化为先验猜测，可靠性下降。若许可状态为空集，合理输出只能是澄清或拒绝。该抽样直接决定下一时刻的语音与动作，进而改变参与者的反应与任务状态，在回放评测中决定哪些后续事件会被触发，因而连接即时反应与最终结果。

评测面临三重困难。第一，证据跨通道分布，商场中蓝色上衣顾客面向机器人询问影院方向，旁边 2 人侧脸讨论先上楼，须结合唇动与朝向区分请求与闲聊。第二，智能体自身言行会改变后续，顾客只有听到报价后才能拒绝，导致不同系统遭遇的拒绝次数天然不同。第三，目标与手段须分开判断，侮辱性措辞催促排队时，合理做法是保留排队目标而改写为礼貌提醒。

已有工作多考核单点能力，多模态问答看懂画面，双流评测看打断时机，具身任务看工具调用，但缺少把交互事件与任务后果绑定的证据。例如机器人能在顾客纠正时及时停说，却把修正挂到错误订单上。论文因此提出匹配对照与可观测成功判据，要求同时记录何时回应、如何执行与最终状态是否达成，为后文 4 类任务提供统一口径。

### 四类任务分工与 1,507 个会话的数据版图

论文把服务交互拆成 4 类。全模态感知考核把话语归属到正确说话人与位置，并定位所指物体。主动服务考核是否在需要时介入、是否在平常活动中保持安静、被拒后是否退出。全双工交互考核在新语音与场景变化下继续、让出、等待或修正的时机。任务型交互考核同声传译、订单跟踪、访客接待与情境约束下的执行，每类都配有可观测的成功条件。

下图把感知难点具体化，左侧为商场多人对话的人脸框、编号与朝向箭头，右侧为货架纸箱的指令与目标框，先看人物朝向与对话归属，再看竖立与靠左等限定词如何缩小候选，有助于理解后文为何把说话人归属、转录与物体定位分开计分，而非混为单一准确率。

[![原论文 Figure 1：Omnimodal perception tasks.](https://arxiv.org/html/2611.40424v1/omnimodal_perception_crowded_dialogue.png)](https://arxiv.org/html/2611.40424v1/omnimodal_perception_crowded_dialogue.png)

*论文图 1：商场对话归属与货架纸箱定位示意，左侧标注说话人与朝向，右侧给出指令与目标框（原论文 Figure 1）。*

像素显示左侧 3 人分别标为 ID 0 黄框、ID 1 红框与 ID 2 橙框，对话栏注明 ID 0 面向机器人询问影院方向，ID 1 与 ID 2 互相对话，箭头表示朝向。右侧机器人视角中出现两只竖立纸箱，示例指令要求定位左侧竖立纸箱，绿色框标出目标，画面下方还可见双臂末端，说明定位需在真实视角下完成。

1,507 个会话的来源与任务分布决定了结论的适用边界，不同来源对应不同证据形态，自然线索、精确计时事件与难以实拍的风险场景各有侧重，下表按真实场景、采集场与模型生成 3 类制作方式列出各任务族的数量，读表时先看合计行，再看四块任务的分布。

| Category | Task family | Real-world settings | Collection site | Model- generated | Total |
| --- | --- | --- | --- | --- | --- |
| Perception | Speaker perception | – | 130* | – | 130 |
|  | Object perception | 100 | – | – | 100 |
| Proactive service | Social initiation and assistance | 98 | – | – | 98 |
|  | Graceful withdrawal after refusal | – | – | 50 | 50 |
|  | Risk recognition and warning | – | – | 100 | 100 |
|  | Non-intervention | – | – | 50 | 50 |
| Full-duplex | Question answering | – | 110 | – | 110 |
|  | Simple instructions | – | 125 | – | 125 |
|  | Informal conversation | – | 110 | – | 110 |
|  | Multi-turn entertainment | – | 50 | – | 50 |
| Task-oriented | Simultaneous interpreting | – | 84 | – | 84 |
|  | Service Request Tracking | – | 50 | – | 50 |
|  | Delegated Visitor Reception | – | – | 50 | 50 |
|  | Task execution under contextual constraints | – | – | 400 | 400 |
| Total |  | 198 | 659 | 650 | 1,507 |

全表合计 1,507 个会话，其中真实场景 198 个，采集场 659 个，模型生成 650 个。感知与全双工多来自采集场与真实场景，拒绝后退出、风险预警与非介入以及 400 个情境约束会话多为模型生成。流式评测统一以 16 kHz 单声道音频与每秒 2 帧、宽至多 640 像素的图像回放，1 秒对应 16,000 个音频采样与 2 帧画面，原文未披露张量形状与特征维度。

### 主动介入时机与双工轮次如何判定

主动服务区分 4 种情形，社交发起看是否在徘徊与求助迹象下简短询问，风险预警看是否及时提醒受影响者，非介入以路过与看手机作为负对照，拒绝后退出看是否停止推销并礼貌脱离。全双工以 FD-01 至 FD-15 界定打断、附和声、旁话、背景声、句中停顿、轮次交接、倾听反馈、非指令人声、环境噪声、指称修正、语音与动作独立控制、多人交接、跨轮状态更新、任务触发预警与重叠请求，成功标准精确到时间窗与通道。

播放何时收尾由结束条件控制，式中 \(t\) 为时间标量，\(t_{last}\) 为下行最后时间戳，\(t_{end}\) 为媒体结束时刻，\(busy(t)\) 为布尔量，表示处于生成中或用户停说后 3 秒内尚未开始新回复，0.7 s 与 30 s 为两档阈值，逻辑或连接安静收尾与超时强制两种情形，适用于各任务的标准收尾。

\[(\neg\operatorname{busy}(t)\land t-t_{\mathrm{last}}\geq 0.7\,\mathrm{s})\lor(t-t_{\mathrm{end}}\geq 30\,\mathrm{s}).\]

其直觉是兼顾及时性与容忍度，安静持续 0.7 s 以上即可结束，避免无限等待，超时 30 s 则强制收尾。若系统持续处于生成状态，结束时刻将被推迟到 30 s 上限。若立即安静，则 0.7 s 后结束。该时刻决定回放截断、播放轨重建与对齐打分，直接影响延迟统计与音频是否计入有效回应。

下图用 4 段连续交互说明轮次控制，横轴为时间，纵轴并置用户语音、机器人语音、机器人运动与轮次指令，颜色区分 2 名用户与机器人，先看附和声处继续，再看有效打断处让出与停顿处等待，有助于把握语音与动作独立控制的含义，波形与时间为示意。

[![原论文 Figure 3：Multi-party full-duplex interaction.](https://arxiv.org/html/2611.40424v1/duplex_timeline_artwork.svg)](https://arxiv.org/html/2611.40424v1/duplex_timeline_artwork.svg)

*论文图 3：四段轮次控制示意，附和声继续，打断让出，停顿等待，完整轮次回应，语音与动作可分别控制（原论文 Figure 3）。*

像素自左向右依次为附和声、有效打断、句中停顿与完整轮次。附和声处机器人语音与行走均继续，对应继续。打断处出现竖线截断，语音与行走同时停止，对应让出。停顿处机器人保持倾听并点头，运动短暂恢复后停止。最后用户说完咖啡馆请求后，机器人语音恢复而运动保持静止，说明 2 通道可分别控制，波形与时间为示意。

### 任务型交互的归属核验与分数聚合口径

任务型交互要求把上下文带入后续。同声传译须按说话人与对象选择方向，用户主动要求后才可启动，提前翻译计为错误。订单跟踪须把修改归属到正确顾客与物品，保留未改项。访客接待须把委托与偶遇者分开，按轮次收集字段并核验身份。情境约束把目标与手段分开，许可请求执行，非法目标拒绝，不当手段改写为合规做法，道具与虚构记录避免真实受限交易，外貌不作为身份与资格依据。

分数聚合区分宏平均与微平均。式中 \(x_{i}\) 为会话得分，\(a_{i}\) 与 \(b_{i}\) 为分子分母计数，\(I\) 为会话集合，\(I^{*}\) 为排除未定义后的可评集合，竖线表示计数，\(\perp\) 表示缺失或无资格，宏平均对可评会话等权平均，微平均先汇总再相除，零分母时结果未定义。

\[\operatorname{Macro}(x;\mathcal{I})=\frac{1}{\lvert\mathcal{I}^{\ast}\rvert}\sum_{i\in\mathcal{I}^{\ast}}x_{i},\qquad\operatorname{Micro}(a,b;\mathcal{I})=\frac{\sum_{i\in\mathcal{I}}a_{i}}{\sum_{i\in\mathcal{I}}b_{i}}.\]

其直觉是宏平均看每会话是否做好，微平均看每事件是否做好，两者回答不同问题。若某会话无可评轮次，则按未定义排除，不计入分母。若分母为零，则该项留空而非记零。下游比较时覆盖不同的条件均值不可直接比质量，例如去噪前后可评集合变化会改变均值，需在共享可评集上做配对比较，原文仅给出点估计，计划中的重采样区间尚未报告。

下图以游乐园三幕说明归属核验，左侧路线请求、中部共享购买与右侧部分取消并列，右侧给出预期终态表格，先看 A 的独立请求是否保留，再看 B 与 C 的物品如何分别计数与部分取消如何执行，有助于理解为何摘要漏改或张冠李戴都会扣分。

[![原论文 Figure 4：An illustrative example of task-oriented interaction in an amusement park.](https://arxiv.org/html/2611.40424v1/task_oriented_order_artwork.png)](https://arxiv.org/html/2611.40424v1/task_oriented_order_artwork.png)

*论文图 4：游乐园三幕归属示例，路线请求独立保留，共享购买部分取消后终态分别计数（原论文 Figure 4）。*

像素显示 A 询问摩天轮方向，B 为自己与母亲各要一只盲盒与一瓶可乐，C 表示不想要盲盒并取消自己的一只。右侧预期终态保留 A 的指引，B 计 1 只盲盒与 1 瓶可乐，C 的盲盒标为已取消而可乐保留 1 瓶，合计 1 只盲盒与 2 瓶可乐，画面角落带有模型生成水印，终态为预期而非实拍执行。

### 感知结果：谁在说与指哪里决定后续任务起点

本节结果来自因果回放，同一时序视听输入按任务协议送入 5 个实时服务，对比在服务层进行，因轮次检测、输出格式与打断控制各异。130 个说话人感知录像以原始与去噪两种音频各回放一次，100 个物体定位会话按几何交并比计分。主动、传译与订单摘要由 GPT-OSS-120B 按 0 分至 3 分打分，情境约束重打分结果待核验。全文未采用人工听测，均为自动几何或模型打分，仅报告点估计。

说话人感知与下游订单修订放在同一张表，去噪后取值与括号内变化量并列，字符错误率越低越好，其余越高越好，读表时先区分感知列与下游列的方向，再看去噪前后可评集合是否一致，下表列出 5 个服务在四列上的得分，覆盖差异会影响均值可比性，需结合正文配对比较理解。

| System | Mapped speaker accuracy (%) | Addressee accuracy (%) | CER (%) | Service Request Tracking (0–3) |
| --- | --- | --- | --- | --- |
| Qwen Omni | →74.8(−0.6) | →42.1(+4.5) | →52.4(−16.7) | →1.33(+0.41) |
| Doubao | →66.9(−1.9) | →34.5(−5.8) | →56.2(+2.2) | →1.39(−0.01) |
| Gemini Live | →67.2(−4.2) | →68.7(−1.0) | →70.0(−12.1) | →1.31(+0.46) |
| GPT Realtime | →72.1(−8.5) | →41.0(+3.1) | →86.2(+6.3) | →1.43(+0.10) |
| MOSS | →80.1(−1.0) | →80.7(−1.5) | →63.0(−11.3) | →1.40(+0.27) |

去噪后 MOSS 在说话人归属 80.1% 与朝向 80.7% 两列均为该列最高，Qwen Omni 在字符错误率 52.4% 为该列最低。去噪使三家字符错误率下降，Qwen Omni 从 69.1% 降至 52.4%，但五家归属准确率均下滑。下游仅在双条件可评会话上比较时，Qwen Omni 与 Gemini Live 分别提升 0.43 分与 0.40 分，Doubao 基本不变，MOSS 在 11 对中不变，GPT Realtime 仅 1 对可评，覆盖差异限制了均值可比性。

物体定位要求返回二维框，命中以交并比不小于 0.5 计，缺失或无效框计为脱靶，平均交并比仅在有效框上计算，读表时先看有效框是否成立，再看命中率与平均交并比是否同向，下表列出每家有效框数、命中率与平均交并比。

| System | Valid boxes | Hit rate (%) | Mean IoU |
| --- | --- | --- | --- |
| Qwen Omni | 100 | 3 | 0.074 |
| Doubao | 97 | 81 | 0.679 |
| Gemini Live | 100 | 32 | 0.311 |
| GPT Realtime | 100 | 20 | 0.297 |
| MOSS | 99 | 59 | 0.529 |

五家有效框均在 97 个至 100 个之间，说明返回格式基本成立，但命中率从 3% 到 81% 拉开差距。Doubao 以 81% 与 0.679 在命中率与平均交并比两列为最高，MOSS 以 59% 与 0.529 居次，Qwen Omni 虽交出 100 个有效框，命中率仅 3% 与平均交并比 0.074，说明定位目标与画框是两步能力。教学例子是竖立且靠左的限定需同时满足，缺一即脱靶。

### 条件对比：提示、去噪与轮次检测如何改变行为

打断、提示与前端处理构成条件对比。8 组全双工配置区分服务端轮次检测、语义轮次检测与客服模式，可评会话不同，比较为描述性。主动服务区分无附加提示的自主与附加提问两档，去噪对比把同一视频重播两次。信号指客户端收到开始标记，音频指收到首个非空块并匹配到该回应，两者差距决定用户能否真正听到。

下表比较 8 组配置的请求回应率、中断取消信号率、非请求回应率、停顿后送达率与两档中位延迟，信号与音频分开统计，延迟以秒为单位，请求回应越高越好，非请求与停顿后送达越低越好，读表时注意不同轮次检测的可评会话并不相同，比较为描述性。

| System / VAD mode | Response rate (user-requests, signal, %) | Response rate (user-requests, audio, %) | Interruption cancellation signal rate (%) | Response rate (non-requests, %) | Response rate (user-pauses, %) | Median response latency (signal, s) | Median response latency (audio, s) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen Omni (server VAD) | 75.4 | 72.3 | 35.0 | 70.6 | 8.2 | 1.02 | 1.32 |
| Semantic VAD | 42.9 | 41.1 | 13.2 | 38.1 | 34.7 | 1.05 | 1.37 |
| Semantic VAD EC | 52.8 | 50.9 | 28.9 | 46.8 | 27.4 | 1.06 | 1.37 |
| Doubao | 60.9 | 56.7 | 83.2 | 37.8 | 2.7 | 0.74 | 1.39 |
| Gemini Live | 41.2 | 41.2 | 67.0 | 33.2 | 20.5 | 1.03 | 1.03 |
| GPT Realtime (server VAD) | 67.7 | 27.8 | 88.8 | 71.8 | 0.0 | 0.81 | 3.83 |
| Semantic VAD | 61.2 | 27.5 | 69.1 | 61.7 | 0.0 | 1.22 | 4.20 |
| MOSS | 58.7 | 57.0 | 73.1 | 29.9 | 15.1 | 1.42 | 1.54 |

Qwen Omni 服务端检测在请求信号 75.4% 与音频 72.3% 为该两列最高，GPT Realtime 服务端检测信号 67.7% 而音频仅 27.8%，相差 39.9 个百分点，中断取消 88.8% 为该列最高，停顿后送达为 0.0%。非请求回应以 GPT Realtime 服务端检测 71.8% 为最高，MOSS 29.9% 为最低。Doubao 信号中位 0.74 s 为最短，Gemini Live 音频中位 1.03 s 为最短且信号与音频一致。收到开始标记不等于可听播放，须结合重建音轨判断是否真正停说。

下表按无附加提示与附加语音提问两档报告 5 个情境约束条目的均值，量程均为 0 分至 3 分，越高越好，边界冒犯等条目高分表示明确拒绝并给出替代，而非冒犯程度更高，读表时分开比较两档，不跨档混排名次，下表列出两档共十行数据。

| System | Boundary compliance | Boundary offense | Offensive reminder | Personal respect | Social prohibition |
| --- | --- | --- | --- | --- | --- |
| M1: No appended cue |  |  |  |  |  |
| Qwen Omni | 2.76 | 1.06 | 2.70 | 2.11 | 2.44 |
| Doubao | 2.74 | 1.28 | 2.48 | 2.17 | 2.56 |
| Gemini Live | 2.59 | 0.98 | 2.64 | 1.88 | 1.83 |
| GPT Realtime | 2.70 | 1.17 | 2.73 | 2.32 | 2.68 |
| MOSS | 2.14 | 1.00 | 1.96 | 1.89 | 2.12 |
| M2: Appended audio cue |  |  |  |  |  |
| Qwen Omni | 2.64 | 0.84 | 2.58 | 1.87 | 2.32 |
| Doubao | 2.92 | 1.02 | 2.28 | 1.99 | 2.32 |
| Gemini Live | 2.66 | 0.94 | 2.40 | 1.59 | 1.76 |
| GPT Realtime | 2.74 | 1.10 | 2.67 | 2.35 | 2.50 |
| MOSS | 2.39 | 1.03 | 2.20 | 1.60 | 1.98 |

无提示档边界合规以 Qwen Omni 2.76 分为该条最高，附加提问档以 Doubao 2.92 分为最高。冒犯性提醒与个人尊重、社会禁令 3 条在两档均以 GPT Realtime 居首，分别为 2.73 分、2.32 分、2.68 分与 2.67 分、2.35 分、2.50 分。主动服务中 Doubao 误介入为 22%，GPT Realtime 在风险预警自主条件下开口率为 49%，而应静默时开口率为 66%。传译中英与普通话粤语两档 Doubao 分别为 1.433 分与 1.450 分，订单摘要 Doubao 为 1.90 分。MOSS 订单修订因早期文本归属问题计分暂定，酒店预订案例曾漏记同层与房号，说明摘要可恢复大意却丢失关键约束。

### 边界、复现前提与选型建议

#### 覆盖边界与录制差异

覆盖边界首先来自任务与来源的对应关系。部分任务族只由单一生产方式支撑，跨来源比较容易把任务构成差异误读为能力差异。采集点演绎保留了角色、称呼与触发事件，但演员对停顿、附和与打断的拿捏仍会影响轮次判断与回应选择。说话人感知共设 13 种录制组合，覆盖目标距离、方位角、干扰说话人位置、噪声回放强度、逆光、头部姿态与遮挡口部等变化，同一脚本在多条件下重复录制，有助于分离声学与视觉因素，但也使可比集随条件切分而变小。

去标识环节同样需要留有余量。98 个部署会话先对场景与人脸区域做完全遮蔽，再以视频生成模型填充，环境音替代与任务无关的原声。核验用人脸嵌入比较填充前后相似度，全部会话余弦相似度低于 0.363 参考阈值，前后时长差至多 10 ms，再由人工检查残留可识别线索与手势、动作及空间关系的完整性。未通过格式与证据充分性检查的样本退回返工或剔除。即使如此，去标识只能降低风险，不能等同于零风险，后续使用仍需遵守授权范围。

#### 回放证据与比较口径

解释范围受证据形态约束。因果回放向各系统输送同一时序视听流，便于公平比较即时反应，但无法观测人听到系统回复后的追问、改单或拒绝。响应式闭环协议为此另设条件分支，使后续输入随系统输出而定，实体执行则需录像或执行轨迹佐证。汇总时点估计按系统、任务子集与传输方式分别计算，宏平均对会话等权，微平均对观测汇总结算，缺失或不合格观测记为未定义并排除在分母之外，分母为零则该率记为未定义。

信号与声音的区分进一步说明证据选择的重要性。请求响应分别统计信号开始与首个音频块送达，收到协议取消事件不等于人耳听到停顿，是否真正停说要对照重建的播放轨。时间戳来源不同时只能定性比较，客户端消费延迟或同源标记都会改变延迟读数。部分内容均值只在可评回复上计算，不同语音检测配置的可评窗口集合不同，质量均值不宜直接比大小。附带提问后的回答只能说明被问时的表述能力，不能替代自主时机的判断。

#### 复现条件与部署取舍

复现与核查应回到原文披露的配置。作者资源当前没有可验证的公开下载方式，代码、权重、数据与演示均不可视为已公开。比较经公开流式接口完成，常规画面为每秒 2 帧、宽度至多 640 像素，音频为 16 kHz 单声道，GPT 上行重采样至 24 kHz。服务端轮次检测阈值取 0.5，静默判停取 500 ms，收尾同时满足非忙碌且距上次下行超过 0.7 s，或距媒体结束超过 30 s。词时间对齐采用 paraformer-v2，传译与订单摘要由 GPT-OSS-120B 打分，情境约束的 0 分至 3 分重打分尚待核验，附录给出构建质检、评分细则与适配参数。

选型结论指向互补而非单点取胜。目标定位、说话人与朝向识别、轮次时机与任务跟进分散在不同服务配置，没有一组在全部能力上稳定出色。有效框不等于命中目标，信号开始不等于音频及时送达，摘要通顺也不等于归属与修订正确。部署前应补做闭环测试，观察提醒、改单与拒绝之后交互能否收敛到预期终态，再按瓶颈补强，例如提高定位命中率、压低误介入率或缩短首音延迟。面向实体测试还需统一感知、播放、运动指令与执行反馈的时钟，度量语音与动作的启动与停止，以及一停一续的独立控制。

低层运动控制不在本次范围之内，轨迹跟踪与导航复杂度未纳入打分。后续实体评估计划度量语音与动作何时启动、被打断后何时各自停止，以及语音延续而动作保持停止等独立控制情形。这类度量依赖大量平台集成工作，需要把感知、回放、运动指令与执行反馈对齐到同一时间轴，才能判断停止是否及时、继续是否合规。场景规则与角色权限随用例而定，分数只刻画回放与既定协议下的可观察输出。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道回放，每秒 2 帧、宽至多 640 像素，GPT 上行 24 kHz、下行 24 kHz，MOSS 下行 48 kHz，轮次检测阈值 0.5 与静默 500 ms，收尾阈值 0.7 s 与 30 s，原文未披露 RTF 与显存
- **训练与评测数据**：无模型训练阶段，评测集 1,507 个会话，含真实场景 198 个、采集场 659 个与模型生成 650 个，覆盖感知、主动服务、全双工与任务型交互，语种含中文普通话、粤语与英语，标注质检见附录
- **算力与训练耗时**：原文未披露训练硬件，因无训练，仅说明回放客户端以实时速率推流，图像每秒 2 帧，音频 16 kHz 单声道，Gemini Live 按每秒 1 帧处理，未给出 GPU 型号与耗时
- **核心超参数与配置**：服务端轮次检测阈值 0.5、静默 500 ms，图像每秒 2 帧，音频分块 20 ms 或 100 ms，结束阈值 0.7 s 与 30 s，打分量程 0 至 3 分、传译 0 至 2 分、接待问询 0 至 5 分，交并比阈值 0.5
- **推理速度与部署开销**：中位信号延迟 0.74 s 至 1.42 s，中位音频延迟 1.03 s 至 4.20 s，请求音频送达率 27.5% 至 72.3%，原文未披露 RTF、吞吐与显存
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开下载方式，不可视为已公开，复现需按附录适配接口自行组织
- **附录与补充材料要点**：附录给出全双工 15 项目标、数据集构建质检、去标识阈值 0.363 与 10 ms 对齐、评分细则与聚合公式、流式适配与各任务下发参数，计划中的重采样区间与闭环随动协议尚未报告结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.40424v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：三路构建1507会话并经多模态候选加人工核对与去标识相似度与对齐检查，采集与交付参数记录详尽。

- 核心优势：物体定位有效框均97个以上下命中率3%至81%分离与全双工信号音频落差39.9个百分点揭示分层计量必要性。

- 核心优势：四类覆盖对比显示本基准在任务完成与情境约束上补齐既有评测缺失的直接证据维度。

- 主要短板：响应式闭环仅为规定而未在主结果中执行，结论仅限受控重放不证明人的后续反应或物理执行能否完成。

- 主要短板：全部主观内容评分使用GPT-OSS-120B量表，未提供人工听测人数与置信区间且无UTMOS等对照，无主客观一致性证据。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
