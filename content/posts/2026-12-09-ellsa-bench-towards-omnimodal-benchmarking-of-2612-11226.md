---
title: "ELLSA-Bench: Towards Omnimodal Benchmarking of Closed-Loop Human-Scene-Robot Interaction"
date: 2026-12-09
draft: false
tags: [全双工语音交互, 基准设计, 基准测试, 多模态学习]
categories: [论文速递]
description: "ELLSA-Bench 在仿真中构造听视说动四通道闭环交互与全双工打断任务，以任务社交语音三维评分揭示模型依赖纯语音而难以利用视觉线索与保持长程状态，代价是仅限仿真与实时响应仍不实用。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11226"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听视说动必须同时在线： ELLSA-Bench 如何评测闭环人景机器人交互"
paper_digest_original_title: "ELLSA-Bench: Towards Omnimodal Benchmarking of Closed-Loop Human-Scene-Robot Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11226v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11226v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11226v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "ELLSA-Bench 在仿真中构造听视说动四通道闭环交互与全双工打断任务，以任务社交语音三维评分揭示模型依赖纯语音而难以利用视觉线索与保持长程状态，代价是仅限仿真与实时响应仍不实用。"
paper_digest_reader_sections: [{"heading":"持续交互为何需要闭环听视说动统一评测","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四轨时钟与任务社交语音三维评分构成的总体结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"场景约束下的人体动作手势面部与故事生成机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流式端到端模型与零样本异步框架两条执行路径","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果剖析：组合退化与语音依赖并存","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"匹配场景消融与失败归因：视觉线索仍是瓶颈","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仿真边界实时性代价与可复现性核查","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Automation, Chinese Academy of Sciences"],"name":"Renrui Zhang"},{"affiliations":["Tsinghua University"],"name":"Siyin Wang"},{"affiliations":["Wuhan University"],"name":"Lei Ding"},{"affiliations":["Tsinghua University"],"name":"Siyuan Hou"},{"affiliations":["Hithink"],"name":"Jun Wang"},{"affiliations":["Tsinghua University"],"name":"Chao Zhang"}]
paper_digest_abstract_sha256: "ad4e2b14aa67841621ecfda46d9e0bbee17a5fae0f00a90bfb4ffceec5b027e7"
paper_digest_sidecars: {"citation.bib":{"sha256":"a8871aa716f68e6f9b9820b4dfa36024b88e3298bd8bf4e148508e960ec9748a","url":"/audio-research-portal/client/papers/2026-12-09/2612-11226/citation.bib"},"citation.json":{"sha256":"8b1e6e5ffb7c104abde097d39785398cc452d3e34ae40324189cb6ad69b2d44a","url":"/audio-research-portal/client/papers/2026-12-09/2612-11226/citation.json"},"citation.ris":{"sha256":"90fcb02bcf86adb204a6b1af3a29183d1ce12845af533ea3ebbaa5c1b6319b7f","url":"/audio-research-portal/client/papers/2026-12-09/2612-11226/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f3e50c4dbf712ab3dec3abf815f4a53ae4aee9c25c14b29339f5a0cb652ec37","url":"/audio-research-portal/client/papers/2026-12-09/2612-11226/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8d60d4db89822758d5fbba98c3a63ecbda8f15bda56b24b6be2f6bc1420dcaa5"
paper_digest_api_reader_plan_sha256: "7710bd6261e99ed16186f1435417496dcd74aa75271773b63b13ce7b83854322"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "473f3dc20189d6632d91b499f507b1f969f4fe0caebee0915fdcd330fd3de2c5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "b0c6b3e936b84904f1c40c405a215ecfe0534b508a434166e7228f1744c8ee2c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8c740ca692581df46128aeebd9187c6ec06df28a7665f216acad1ea265eceb6d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "460f5b3b82a7f9dd3575bba1cdf0b5d18992e33426f9ff63bea8fd9d8020410f"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 听视说动必须同时在线： ELLSA-Bench 如何评测闭环人景机器人交互

> 英文题目：*[ELLSA-Bench: Towards Omnimodal Benchmarking of Closed-Loop Human-Scene-Robot Interaction](https://arxiv.org/abs/2612.11226v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.9/10 | 技术严谨 7.1/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.7/10


## 👥 作者与机构

- Renrui Zhang：Institute of Automation, Chinese Academy of Sciences
- Siyin Wang：Tsinghua University
- Lei Ding：Wuhan University
- Siyuan Hou：Tsinghua University
- Jun Wang：Hithink
- Chao Zhang：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 真实世界人机协助是连续、多模态与情境化的，机器人需在与人协调的同时感知、交流与行动，常在说话或运动中继续接收新线索。现有具身模型在语言引导动作、视听意图理解与口语交流上各有进展，但缺少把听、看、说、做放在可执行闭环中联合评测的基准，真实录像无法反映机器人动作对场景的改变，可执行仿真又很少同时考核口语交互、表情性人体线索与物理执行，更缺少边说边做、打断、暂停恢复与修正的全双工要求。

**核心思路与方法架构：** ELLSA-Bench 用 40 个原子场景覆盖 4 个家族与 3 级交互，包括视听接地、人机协作、并发通信与动作、打断感知交互，按任务承载模态分为 M1 语音、M2 视觉、M3 语音加视觉，按交互模式分为 I1 顺序、I2 并发、I3 打断或修正。人体行为由 Kimodo 生成躯干运动并叠加 MANO 手部模板与 UniLS 面部动作，与对话及机器人动作在同一时钟对齐；故事由 DeepSeek-V4-Flash 从原子脚本、交互规则与初始库存扩展为共享计划，形式为 \(\mathcal{P} = \mathrm{Expand}_{\mathrm{LLM}}(\mathcal{T}, \mathcal{R}, S_0) = (\mathcal{E}_{\mathrm{dlg}}, \mathcal{E}_{\mathrm{act}}, \mathcal{B}, \mathcal{D})\)。两个互补基线共享 1 秒分块与独立语音动作通道，端到端路线微调 MiniCPM-o 4.5，Robo-Harness 路线冻结主干大模型并以异步智能体实现零样本控制。

**关键实验与核心代价：** 在 120 个单场景与 40 个组合片段的同一协议下，流式 FT-MiniCPM-o 总体成功率为 31.88%，5 种 Robo-Harness 配置为 48.13% 至 59.38%，以 Gemini 3.8 Flash 的 59.38% 最高。所有 6 种配置组合成功率均低于单场景，Claude 间隙为 -34.17 个百分点，为下降最大者，第二阶段成功率持续低于第一阶段。任务承载模态上 M1 的 T 为 71.14 至 95.09，高于 M2 的 36.75 至 53.71 与 M3 的 41.77 至 76.13，场景视觉全程可用时仍呈现对口语指令的强依赖。交互级别上 Gemini 在 I1 与 I2 的 T 分别为 80.33 与 73.39 领先，Terra 在 I3 以 87.39 反超，揭示并发协调与选择性干预的不同需求。语音质量未用人工主观听测，仅用 Qwen3-VL-235B 对回放转写与对齐关键帧打分并用 Silero VAD 与 Whisper 测延迟。

**适用边界与深读导览：** 结论成立前提是 Habitat 3.0 客厅仿真、PARTNR 环境与 HSSD 资产、Unitree G1、10 个留出测试布局与预定义原子场景，不含跨房间任务、真实自发对话与真机部署。训练池为 32 个 PARTNR 验证场景共 4,521 个样本，测试为 987 条人类话语共 6.17 条每片段。后续深读可重点核查视觉手势任务为何系统性更难，以及停止说话但继续搬运等选择性控制如何在更新受影响行为的同时保留未受影响动作与任务状态，作者已明确两类基线架构与输入表示不同，仅作互补设计刻画而非受控主干比较。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/ZhangRR227/ELLSA-Bench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 持续交互为何需要闭环听视说动统一评测

真实协助是连续展开的共同活动。当一起收拾餐桌时，人可能先说需要杯子，同时用手指向目标，并在机器人伸手过程中继续说话修正目的地。机器人必须边看边听，边说边动，还要在新线索到达时调整未完成的动作并保持任务状态。单独测试语音识别或单独测试抓取，都无法反映这种交织带来的难度。

已有资源恰好在这一交织处断开。实录数据保留了语音与行为，但无法反映机器人动作改变场景后的反馈。流式音视频评测关注对输入的即时回应，但不执行物理操作。可执行仿真提供动作反馈与协作任务，却很少同时覆盖语音交互，表情与手势等可见线索，以及边说边动的并发控制。这种割裂正是统一闭环评测的动机。

下表精简对比代表性基准的覆盖差异，可看清仅本基准实现六列全支持。为节省篇幅仅展示视频流式，协作型与本基准三行，原文完整 Table 1（本精简表未列出）的其余行未在此展示，六列分别为闭环，视觉，听，说，线索与全双工，缺一即无法支撑边说边动的评测。

| Resource | Closed loop | Visual | Listen | Speak | Cue | Full Duplex |
| --- | --- | --- | --- | --- | --- | --- |
| VideoFDB | — | ✓ | ✓ | ✓ | △ | ✓ |
| HRIBench | ✓ | ✓ | — | — | ✓ | — |
| ELLSA-Bench | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

精简子集展示视频流式，协作型与本基准三行。可见仅 ELLSA-Bench 在闭环，视觉，听，说，线索与全双工六列全部获得支持。论文据此定义输入为人类语音请求加 18 种可见行为与场景状态，输出为机器人语音文本加 15 个物理与手势动作。为区分难度，任务承载模态记为 \(M_{1}\) 纯语音，\(M_{2}\) 纯视觉，\(M_{3}\) 语音加视觉，交互层级记为 \(I_{1}\) 顺序轮替，\(I_{2}\) 边说边动，\(I_{3}\) 打断或修正。40 个原子场景分属 4 个家族，测试含 120 个单场景与 40 个组合场景。

### 四轨时钟与任务社交语音三维评分构成的总体结构

下图左侧给出 4 个典型小故事，右侧给出基准规模与合成手段，适合先建立整体图像。左上区分纯语音，纯视觉与联合对应 3 种输入，左中卡片分别对应视听对应，跟随同行，交接协作与切换恢复，底部时间条展示视觉进入，语音进入，语音输出与动作输出如何重叠。右上标注行为与动作数量，中央环形汇总任务规模。

[![原论文 Figure 1：ELLSA-Bench overview. Left: Concurrent speech, vision and action enable human–scene–robot…](https://arxiv.org/html/2612.11226v1/figures/fig1.png)](https://arxiv.org/html/2612.11226v1/figures/fig1.png)

*论文图 1：全双工任务示例与基准规模总览：四类交互小故事与人体行为合成示意（原论文 Figure 1）。*

图中左下时间条以 1 秒级展示指向与搬运重叠，打断词到达后暂停，继续指令后恢复的时序。右侧顶部标出 18 种人类行为，15 个机器人动作，42 个场景与 40 个原子场景，中央环形标出 40 个原子场景与 160 个任务，周围环绕语音加指向，共享目的地，并行家务等实例。底部对应运动，手势与面部唇形三类合成输出。测试限定在 10 个客厅内，训练来自 32 个独立场景池，观测统一为 16 kHz 音频与 512×512 图像，全部流按 1 秒分块传输，评测共配置 4,142 个打分点。

故事驱动生成的目标是把语言指称，手势指向与机器人操作绑定到同一物体编号，再规定先后与重叠关系。上式中 \(P\) 为共享交互计划，\(T\) 为原子任务脚本，\(R\) 为交互规则，\(S_{0}\) 为初始场景库存，\(Expand\) 为 DeepSeek-V4-Flash 规划器，对话事件 \(E_{dlg}\) 与动作事件 \(E_{act}\) 共享实体绑定 \(B\) 与时序依赖 \(D\)。

\[\begin{aligned} \displaystyle\mathcal{P} \displaystyle=\operatorname{Expand}_{\mathrm{LLM}}(\mathcal{T},\mathcal{R},S_{0}) \\ \displaystyle=(\mathcal{E}_{\mathrm{dlg}},\mathcal{E}_{\mathrm{act}},\mathcal{B},\mathcal{D}), \end{aligned}\]

直觉是先解决指称唯一性，再解决时间一致性。若场景中同名物体很多而描述无区分度，绑定将无法唯一，后续必须通过澄清或指向手势消解。若时序依赖缺失，暂停与恢复可能错位。极端下空绑定会导致计划不可执行，验证失败会触发有限修正。下游 Habitat 把接受的计划绑定到仿真时钟，语音播放边界与动作状态共同驱动事件释放，从而保证语音，行为与场景状态相互一致。

### 场景约束下的人体动作手势面部与故事生成机制

下图展示数据生成如何从场景约束走到可执行事件，值得沿箭头细读。左上俯视图标注人与杯与桌的距离与朝向，给出可行指向与过远及朝向错误两类反例。右上给出对话，运动与动作库 3 路合成，下方给出准备，指向，释放，转身，迈步与暂停六个运动阶段及其时刻，完整链路一目了然。

[![原论文 Figure 3：The interaction data generation pipeline.](https://arxiv.org/html/2612.11226v1/figures/fig3.png)](https://arxiv.org/html/2612.11226v1/figures/fig3.png)

*论文图 3：交互数据生成流程：场景对应约束与人体行为合成及事件绑定（原论文 Figure 3）。*

图中下方是四步规划流程。第一步抽取指向搬运与暂停恢复等脚本并过滤不兼容项，第二步在可用物体中选定杯子编号并排除无关卡片，根据距离朝向与可见性选定人的站位，再把桌子描述唯一化为离沙发最远的桌子。第三步由大语言模型规划器合成共享故事，给出动作序列与对话文本。第四步把语音播放边界与动作仿真线索绑定到共享时钟，例如 41.233 秒出现暂停手势并保持状态，47.267 秒恢复同一导航。人体行为由 Kimodo 生成身体，MANO 生成手指，UniLS 生成面部，对话共 987 句，平均每回合 6.17 句。

唯一对应检查的目标是判断自然语言描述能否在当前库存中锁定单个实例。上式中 \(q\) 为描述文本，\(I\) 为场景库存，\(NameMatch\) 检查名词匹配，\(Relations\) 检查支撑与空间关系，\(C(q)\) 为候选集合，竖线右侧为约束条件，\(1\) 表示候选数必须为 1。例如桌上有杯子的桌子通过支撑关系区分 3 张同名桌子。

\[\mathcal{C}(q)=\{i\in\mathcal{I}:\mathrm{NameMatch}(q,i)\land\mathrm{Relations}(q,i;S)\},\qquad|\mathcal{C}(q)|=1,\]

直觉是用语义加几何双重过滤消除歧义。若候选多于 1 个，任务保持模糊，必须等待指向手势或追问澄清。极端下距离差小于 0.3 米或指向角误差大于 15 度会被判为不可靠，规划器需重选站位或改写描述。下游执行核查仍看实时编号而非图像邻近，从而避免因视角错觉误判正确，存储的目标编号不能替代可观察的指向证据。

### 流式端到端模型与零样本异步框架两条执行路径

下图左右对比两条全双工执行路径，左侧为微调模型，右侧为免训练框架，适合对照输入输出与通道分离。左侧按分块展示音频波形，2 fps 图像与状态文本如何进入 MiniCPM-o 4.5，右侧展示流式观测，交互状态与视觉记忆如何进入通用视觉语言模型。两路都输出工具调用动作与语音文本，但调度方式不同。

[![原论文 Figure 4：Two full-duplex interaction baselines.](https://arxiv.org/html/2612.11226v1/figures/fig4.png)](https://arxiv.org/html/2612.11226v1/figures/fig4.png)

*论文图 4：两条全双工执行路径：流式端到端模型与异步框架的观测与控制对比（原论文 Figure 4）。*

左路在每个决策时刻读取前 1 秒人类音频，2 fps 图像与状态增量，首块含完整场景库存与动作规则，后续块只含变化字段并保留历史上下文。模型输出工具调用元动作，语音文本与听说控制标记，动作与语音分路执行从而可独立暂停。右路 Robo-Harness 每仿真秒决策一次，维护场景快照，对话与动作历史，任务便签，事件队列，新帧与 5 个视觉记忆槽，另用对齐播放进度的识别前缀区分已听，未播与已播语音。语音与动作经独立异步通道执行，原文明确实时响应只是假设而非保证。

端到端切块建模的目标是把连续交互切成 1 秒块，每块同时考虑听觉，视觉与符号状态，再同时决定手与嘴的下一步。上式中 \(O_{k}\) 为第 \(k\) 步输入，其中 \(A_{k}\) 为前 1 秒音频，\(V_{k}\) 为图像帧，\(S_{k}\) 为状态更新，\(Y_{k}\) 为输出，其中 \(M_{k}\) 为元动作，\(T_{k}\) 为语音文本，\(C_{k}\) 为听说控制。左路在 4,200 个回合共 5,088 个窗口上微调，右路权重冻结为零样本，仅靠系统提示提供规则。

\[O_{k}=(A_{k},V_{k},S_{k}),\qquad Y_{k}=(M_{k},T_{k},C_{k}),\]

直觉是听觉缺失时仍可用视觉触发动作，例如图像显示张手停止即应输出暂停而非等待语音。若语音要求停止说话但继续搬运，则 \(C_{k}\) 中断语音而 \(M_{k}\) 保持导航不变。极端下音频与图像同时为空时，模型只能依赖状态与历史，误触发风险上升。下游 Habitat 把动作与合成语音分别执行并回传新状态，两路均只能看到可观测执行信息，未来人类对话与参考计划均不可见，手势标签必须从图像推断。

### 主结果剖析：组合退化与语音依赖并存

评测配置保证可比性。6 种配置共享同一批 160 个回合与同一协议，音频为 16 kHz，图像为 512×512，动作与语音通道独立。微调模型同步执行，5 个异步框架后端各不相同。原文强调两大家族在结构与输入表示上不同，因此跨家族对比应理解为系统设计互补而非受控主干对比。下表为精简主结果，仅保留整体成功率相关列，完整家族划分与分阶段细节见原文。

| Model | Success rate (%) Single | Success rate (%) Composed | Success rate (%) Gap | Success rate (%) Overall |
| --- | --- | --- | --- | --- |
| FT-MiniCPM-o | 36.67 | 17.50 | -19.17 | 31.88 |
| GPT-5.6 Luna | 55.83 | 25.00 | -30.83 | 48.13 |
| Gemini 3.8 Flash | 65.83 | 40.00 | -25.83 | 59.38 |

本精简表显示微调模型整体成功率为 31.88%，单场景为 36.67% 而组合为 17.50%，差距为负 19.17 个百分点。Luna 整体为 48.13%，单场景为 55.83% 而组合为 25.00%，差距为负 30.83 个百分点。Gemini 整体为 59.38% 为展示行中最高，单场景为 65.83% 而组合为 40.00%。原文完整 Table 2（本精简表未列出）还列出分阶段成功率与 4 个家族任务分，全部配置组合均低于单场景，Claude 下降 34.17 个百分点幅度最大，第二阶段持续低于第一阶段，说明长程状态跟踪存在困难。

家族与指标细化进一步定位短板。下表精简自原文完整 Table 4，仅保留目标完成，朝向，全双工问答与任务回复四行与 3 个模型列，用于观察任务，社交与语音内部不平衡，完整指标体系包含过程，致谢，距离，回复时机，日常问答与状态问答等行。

| Indicator | CPM | Luna | Gemini |
| --- | --- | --- | --- |
| Goal | 38.50 | 57.81 | 70.63 |
| Orientation | 74.95 | 89.32 | 88.48 |
| Full-Duplex QA | 41.63 | 64.38 | 67.05 |
| Task Reply | 62.93 | 55.16 | 78.53 |

本精简表显示目标完成上微调模型仅 38.50 分，而 Gemini 达 70.63 分。朝向得分普遍较高，微调模型为 74.95 分，Luna 为 89.32 分，Gemini 为 88.48 分。反差在全双工问答，微调模型仅 41.63 分，而 Luna 为 64.38 分，Gemini 为 67.05 分。任务回复上 Gemini 为 78.53 分明显占优。原文完整 Table 4（本精简表未列出）还包含过程，致谢，距离等行与 Terra 等列。语音评分由 Qwen3-VL-235B 对转写文本与关键帧判定，缺少人工听测，绝对分值应视为相对排序。

### 匹配场景消融与失败归因：视觉线索仍是瓶颈

为分离场景难度与模态效应，论文在 10 个匹配场景中固定目标与布局，仅改变线索通道。同一搬运目标分别用显式语音，指向物体的静默手势，以及混合方式表达。场景图像，任务状态，目标，线索时机与执行预算在三元组内保持一致，每模型每场景每条件各评一次共 30 个回合。下表为精简消融子集，仅保留 4 个模型列以展示排序稳定性。

| Modality / T | CPM | Luna | Gemini | DeepSeek |
| --- | --- | --- | --- | --- |
| M1 | 64.82 | 81.82 | 94.68 | 92.82 |
| M2 | 42.38 | 49.79 | 54.83 | 54.53 |
| M3 | 45.63 | 52.66 | 79.27 | 70.70 |

本精简表显示全部展示模型满足 \(T\) 在 \(M_{1}\) 高于 \(M_{3}\) 高于 \(M_{2}\)。微调模型三者为 64.82 分，45.63 分，42.38 分。Luna 为 81.82 分，52.66 分，49.79 分。Gemini 为 94.68 分，79.27 分，54.83 分，混合比纯视觉高 24.44 个百分点。DeepSeek 为 92.82 分，70.70 分，54.53 分。Gemini 的 \(M_{1}\) 与 \(M_{3}\) 差为 15.41 个百分点，小于其他模型的 19.19 到 29.16 个百分点。原文完整 Table 5（本精简表未列出）的 Terra 列在 \(M_{2}\) 以 58.67 分领先，结论成立前提是场景完全匹配且视觉始终可用。

下图为全部模型的失败类别占比，适合与消融排序对照阅读。环图按执行决策，指代消解，语音回应，动作控制恢复与协作划分，其中执行决策占比最大，指代消解次之，两者合计超过 70%。各扇区标注百分比，可直接读出主导失败来源，为理解语音依赖提供新的视角。

[![原论文 Figure 6：Failure category distribution across all models.](https://arxiv.org/html/2612.11226v1/figures/fig6.png)](https://arxiv.org/html/2612.11226v1/figures/fig6.png)

*论文图 6：全部模型失败类别占比环图：执行决策与指代消解占主导（原论文 Figure 6）。*

图中执行决策占 42.80%，指代消解占 31.89%，语音回应占 11.73%，动作控制恢复占 9.26%，协作占 4.32%，合计为 100.00%。论文指出指代错误常表现为明明有可见指向却要求对方用语言复述目标，呼应了 \(M_{1}\) 远高于 \(M_{2}\) 与 \(M_{3}\) 的现象。动作类失败典型是听到停止请求却继续靠近，或完成搬运却不让出话轮。至少一个未胜出项是社交互动家族全线偏低，Gemini 也仅 58.67 分，且单共享任务中微调模型与 Luna 得 0 分，说明跟随中的朝向保持仍不稳定。

### 仿真边界实时性代价与可复现性核查

基准的结论严格绑定仿真条件。全部交互限定在 10 间客厅内完成，不含跨房间任务，训练与测试采用不同场景池，测试布局为 10 个独立客厅。人类运动、手势与唇形均为合成，身体运动由 Kimodo 生成并受稀疏路点与接触约束，手部指向与抓握由手部模型补齐，发音与聆听面部运动由 UniLS 按实际播放时刻合成，虽受距离、朝向、可达性与可见性约束，但仍可能缺失真实对话的自发性与多样性。

#### 仿真边界与人类行为合成

场景与动作空间同样来自仿真设定。环境基于 Habitat 3.0 与 PARTNR 场景配置，搭配 HSSD 场景资产、虚拟人物与 Unitree G1 仿真机器人。机器人具备 15 个动作，涵盖相对移动与转向、有目标导航、抓取放置与交接、确认与举手示意，以及暂停、恢复与取消等执行控制。人类行为覆盖行走、等待、面向物体与机器人、指向、抓取放置、递接、挥手、招手、停止与取消手势、点头摇头等 18 类。

触发依赖相对距离、朝向、视线遮挡与任务状态，放置需验证支撑关系与持物状态，交接需满足接近距离、接触时长与持物转移。部分失败仅在仿真中暴露，修正需重合成运动并反复执行，限制了数据生成效率。评测也仅在仿真中完成，未在实体机器人与真人参与下验证，因此朝向距离与打断延迟分数不能直接外推到真实客厅。

故事生成依靠任务规划器协调多轨时间线。对话与动作事件共享场景实体绑定与时间依赖，语言指代表达需在干扰物中保持唯一，必要时以支撑关系或量测距离区分，组合片段冻结首个原子任务后再生成后续过渡，保持持物、手部占用与放置容量一致。执行时语音与动作分四轨共享仿真时钟，人类可在机器人说话或移动中插入反馈，受影响通道及时响应，未受影响动作保留状态继续推进。

#### 两条基线的分工与代价

两条执行路径分工明确。流式端到端模型以 MiniCPM-o 4.5 为基础，扩展流式听视接口并加入机器人动作输出，每一秒决策一次，输入包含前 1 秒人类语音、按 2 帧每秒采样的图像与状态文本变化，输出动作调用、语音文本与收听发言控制，语音与动作经独立通道执行。训练采用教师强制与加权词元交叉熵，在 4,200 个片段与 5,088 个窗口上微调，硬件为 2 张 H100 与 400 步更新，最大序列为 16,384 个词元。

异步框架未更新任务权重，依靠预训练视觉语言模型连接仿真，维持演进式交互状态，整合流式语音与图像分块、人体姿态、场景与执行状态、对话与动作历史，以及 5 个视觉记忆槽。人类与机器人语音分轨跟踪，已听、已播放与未播放文本分离管理，语音与动作经独立异步通道执行，支持暂停、恢复与取消，1 秒决策只是仿真节拍而非挂钟保证。原文明确模型调用开销使实时响应难以实用。

在线端到端模型任务表现有限，尤其在全双工问答上失分明显，说明流式听视说动联合仍欠协调。语音评分依赖自动模型对转写文本与关键帧的判断，缺少人工听测 MOS 与置信区间，绝对分值应视为相对排序而非可用性承诺。组合片段普遍弱于单场景片段，指向消解错误与未能把反馈作用于进行中语音或运动是主要失效形式。

闭环评测从任务、社会协作与语音交互三个维度打分。任务侧核验放置支撑关系、持物转移、许可顺序与实例选择，社会侧核验朝向、身体确认、距离与启停时机，语音侧核验相关性、事实一致性与打断恢复。触发记录区分就绪、派发、送达与响应，视觉线索需满足距离、朝向与视线条件，交接需验证接近、稳定接触与持物转移，物理响应与语音回复分别按延迟函数折算得分。

#### 复现要点与选型建议

复现需区分三件事。训练数据共 4,521 个样本，其中单场景样本占比 78.3%，组合样本占比 21.7%，人类话语共 987 条，平均每集 6.17 条，覆盖日常问答、状态问答、全双工问答与任务回复四类。微调超参与损失权重已披露，优化器为 AdamW，基础学习率为 3×10−6，精度为 BF16。评测包含 120 个单场景片段与 40 个组合片段，共配置 4,142 个评分检查点，从任务完成、社会协作与语音交互三个维度打分。

评测代码与场景原文称位于 Hugging Face 数据集链接，该链接本次可访问，但属于第三方收录，不能据此认定作者权重已公开，是否可直接运行需以仓库实际内容为准。附录给出 40 个场景目录、暂停恢复完整对话、四轨对齐案例与评分公式细节，可用于核对触发器与打分逻辑。工程选型上，若任务以显式语音为主且允许云端调用，异步框架更稳，纯语音任务分数达到 71.14 至 95.09，明显高于依赖手势的任务。

主实验呈现一致的排序差异。流式端到端模型总体成功率为 31.88%，异步框架为 48.13% 至 59.38%，其中表现最好者总体成功率达到 59.38%。跨模型看合作与全双工控制任务分数高于多模态指令与社交任务，显式语音任务明显优于依赖手势任务，混合线索任务居中。失效以实例选择错误为主，占失效片段的 31.89%，另有动作控制与语音响应未能及时跟进反馈，组合片段第二阶段分数普遍低于第一阶段。

为剥离场景难度的影响，原文另设 10 组匹配场景并固定目标与布局，仅以显式语音、静默手势与语音加手势 3 种方式给出同一指令，每种条件各测 1 次。结果呈现语音优于混合线索优于纯视觉手势的稳定排序，混合线索比纯手势高出 2.87 至 24.44 分，语音加手势仍明显落后于纯语音，说明手势细节消解仍是短板。选择性控制进一步要求区分通道，停止说话时保持搬运继续，暂停移动时保留任务状态等待许可恢复。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：人类语音为 16 kHz，机器人视角图像为 512×512 按 2 fps 采样，全部流按 1 秒分块传输，语音边界由 Silero VAD 与 Whisper 判定，面部驱动使用 16 kHz 双人音频，原文未披露码率与往返延迟。
- **训练与评测数据**：训练为 4,521 个样本，含 3,541 个单场景样本占 78.3% 与 980 个组合样本占 21.7%，来自 32 个独立场景池，评测为 10 个客厅中 160 个闭环回合，含 120 个单场景与 40 个组合场景，人类话语共 987 句平均每回合 6.17 句。
- **算力与训练耗时**：端到端模型在 2 张 H100 上微调 400 步，异步框架为零样本调用无需权重更新，原文未披露评测时推理硬件与调用耗时细节。
- **核心超参数与配置**：优化器为 AdamW，基础学习率为 0.000003，每卡批量为 4 累积 3 步有效批量为 24，最大序列为 16,384 个词元，精度为 BF16，动作结构权重为 1.5 非数字参数权重为 2，动作数字等权重为 4 到 24 不等，语音与普通控制权重为 1.5 打断权重为 6。
- **推理速度与部署开销**：两条路径均按 1 秒节拍决策并分离语音与动作通道，原文未报告延迟与吞吐数值，仅说明异步框架模型调用开销大而难以实时响应。
- **开源产物与协议状态**：论文提到的 Hugging Face 链接本次可访问，但属于第三方收录，不能据此认定作者权重已公开，权重数据与可直接运行状态需以仓库实际内容为准。
- **附录与补充材料要点**：附录给出 40 个原子场景目录与 18 种人类行为及 15 个机器人动作定义，训练分布与三段训练环境示意，暂停恢复完整对话与四轨对齐案例，以及评分公式与失败案例补充分析。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.11226v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：Gemini 总体成功率 59.38% 等 6 列最高且 M1 达 95.09，但 SI 最高为 DeepSeek 的 59.95，所有组合均低于单场景，并列胜出与未胜出项。

- 核心优势：40 原子场景覆盖 4 家族 3 级交互与 M1/M2/M3 和 I1/I2/I3 划分，4142 检查点按 T/S/V 三维记分且训练测试场景池分离。

- 主要短板：语音质量仅用 Qwen3-VL-235B 自动打分与 Silero VAD 加 Whisper 测延迟，未做人工 MOS 或 CMOS 盲测，主客观一致性无法判断。

- 主要短板：评估限于仿真无真机真人验证，场景仅 10 个客厅无跨房间任务，报告无统计显著性且两类基线架构不同不受控。

- 主要短板：机器人动作数量一处称 15 种而另一处称 10 种物理手势加 4 种执行控制，存在字面算术出入需核对澄清。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
