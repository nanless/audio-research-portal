---
title: "Evaluating Time Awareness and Cross-modal Active Perception of Large Models via 4D Escape Room Task"
date: 2026-11-30
draft: false
description: "针对全模态模型在时变不可逆条件下难以主动协调听觉与视觉的问题，本文构建可配置的 EscapeCraft-4D 四维密室环境并以 66 个场景评测 5 个系统，发现智能体流程平均逃脱率最高但对误导语音完全易感，而原生全模态模型触发更可靠却难以将听到的线索转化为行动，代价是开源模型在三跳难度逃脱率为零且结论限于单一时间窗的仿真条件。"
tags: ["基准设计", "音视频", "音频推理", "视听导航"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "四维密室逃脱如何检验大模型的时间意识与跨模态主动感知"
paper_digest_original_title: "Evaluating Time Awareness and Cross-modal Active Perception of Large Models via 4D Escape Room Task"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2232"
paper_digest_workbench_source_sha256: "cf66467b816e4a28f7fde55e16e46009dacf9fa04124839fe2ecb2f7c3200644"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2232/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2232.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "视听导航"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对全模态模型在时变不可逆条件下难以主动协调听觉与视觉的问题，本文构建可配置的 EscapeCraft-4D 四维密室环境并以 66 个场景评测 5 个系统，发现智能体流程平均逃脱率最高但对误导语音完全易感，而原生全模态模型触发更可靠却难以将听到的线索转化为行动，代价是开源模型在三跳难度逃脱率为零且结论限于单一时间窗的仿真条件。"
paper_digest_reader_sections: [{"heading":"静态评测为何难以检验时变听觉与选择性跨模态整合","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EscapeCraft-4D 的三阶段流程与可配置套件规模","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"环境声、触发语音与误导源的可控耦合方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"难度拉大后的逃脱率分化与时间误导双因素表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"轨迹集中度与听觉激活漏斗揭示的失效位置","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仿真边界、复现前提与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Fudan University, Shanghai, China"],"name":"Yurui Dong"},{"affiliations":["Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China"],"name":"Ziyue Wang"},{"affiliations":["College of Software, Nankai University, Tianjin, China"],"name":"Dairu Liu"},{"affiliations":["University of Science and Technology Beijing, Beijing, China"],"name":"Shuyun Lu"},{"affiliations":["Xi’an Jiaotong-Liverpool University, Suzhou, China"],"name":"Xuechen Liu"},{"affiliations":["Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China"],"name":"Fuwen Luo"},{"affiliations":["Institute for AI Industry Research (AIR), Tsinghua University, Beijing, China"],"name":"Peng Li"},{"affiliations":["Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China","Institute for AI Industry Research (AIR), Tsinghua University, Beijing, China"],"name":"Yang Liu"}]
paper_digest_abstract_sha256: "831b112ad1d1f9ce70347e0fba1f8e4170222a532c70d3b5885ff8339f4afd8d"
paper_digest_sidecars: {"citation.bib":{"sha256":"ac0303ab7086530e879b3cd087444da111259bfced52832624132a60edafdda4","url":"/audio-research-portal/client/papers/2026-11-30/conference-235fb9518376bfd348c5ccdc/citation.bib"},"citation.json":{"sha256":"f7b07c9be04f3a622d1d1b6bf6d7681cc605899f0db5243520e846a186ddcb99","url":"/audio-research-portal/client/papers/2026-11-30/conference-235fb9518376bfd348c5ccdc/citation.json"},"citation.ris":{"sha256":"42812f093b6d42956c2a1069e55ea1b2e4add4286e7b5a68d82f03745664609d","url":"/audio-research-portal/client/papers/2026-11-30/conference-235fb9518376bfd348c5ccdc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bdb581f84549a294e156405b493f6c57c738d2792fb1c3fd1f0687f6b1008cda","url":"/audio-research-portal/client/papers/2026-11-30/conference-235fb9518376bfd348c5ccdc/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2232"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2232"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2232"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2232/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2232.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "55dab1973dbc100b9b062646b204d69be91a49ab512de00ab859a601f58d8171"
paper_digest_api_reader_plan_sha256: "9ca45b533efe2fd98fe437260b6a521003fda37e65a64d3699e9432e409d3591"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b3068253fc46586132c81b68c6b709c4723b22fe791bfc768cb88a275dc6bbaa"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "739165dee1e0c6a075ddd13873e36105bff7260c2e73742825e1dd7cdd46042c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "149c27f6da201198b93b08b6d5c844c2b141ca8b92824a075cdaac576f056c11"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "427a7a822b78e845b02578c975d6d415bc96d2deb13a39ccf77afa65b6eb237f"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"task","id":"task.audio-visual-navigation","label":"视听导航"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 四维密室逃脱如何检验大模型的时间意识与跨模态主动感知

> 英文题目：*Evaluating Time Awareness and Cross-modal Active Perception of Large Models via 4D Escape Room Task*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2232`
> DOI：`10.18653/v1/2026.emnlp-main.2232`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2232/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2232.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[声引导导航](/audio-research-portal/papers/?concept=task.audio-navigation) → [视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yurui Dong：Fudan University, Shanghai, China
- Ziyue Wang：Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China
- Dairu Liu：College of Software, Nankai University, Tianjin, China
- Shuyun Lu：University of Science and Technology Beijing, Beijing, China
- Xuechen Liu：Xi’an Jiaotong-Liverpool University, Suzhou, China
- Fuwen Luo：Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China
- Peng Li：Institute for AI Industry Research (AIR), Tsinghua University, Beijing, China
- Yang Liu：Dept. of Comp. Sci. & Tech., Institute for AI, Tsinghua University, Beijing, China；Institute for AI Industry Research (AIR), Tsinghua University, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 本文研究全模态（Omni）模型在室内逃脱中的跨模态主动感知与时间感知，输入为第一人称视觉、语言指令与空间化音频，输出为移动、旋转、抓取与触发声音等具身动作。音频包含持续的环境音与需近距离对准才能触发的短语音线索，关键证据可能限时出现并永久消失，要求在统一时空坐标下选择性融合互补或干扰信息。现有评测多集中于 2D 图像或 3D 静态场景与无声视频片段，任务信息不随决策时机改变，智能体可延迟探索而不受惩罚。这种设置无法检验何时、何处获取或抑制哪路模态的主动感知，也无法检验对时变不可逆信息的推理、记忆与行动耦合，这是本文要解决的根本缺口。

**核心思路与方法架构：** 与 3D EscapeCraft 基线相比，本文保留房间布局与道具链生成，仅新增音频时间层与可配置的干扰与时间窗机制。智能体接收图像帧与随距离单调衰减的环境风声梯度，先沿响度上升方向导航至出口附近，再定位录音机并满足距离与朝向阈值后发出触发动作，收听包含开门密码的语音，随后在限定时间内定位墙面短暂出现的密码并输入开锁。环境音响度由公式 \(\ell(d) = v \cdot \rho(d)\) 决定，其中 \(d\) 为智能体到声源距离，\(d_{max}\) 为最大可听距离，\(v\) 为音量，\(\rho\) 为单调非增衰减函数，触发则需满足 \(w_d \phi_{dist} + w_w \phi_{dwell} + w_a \phi_{appr} \ge \tau\) 的距离、停留与接近加权意图分数阈值。全部动作均计入模拟时间成本，前进速度为 2.0 m/s，旋转速度为 60°/s，抓取与触发各固定 0.5 s，评测阶段无模型参数更新，仅做推理交互。

**关键实验与核心代价：** 在 MM-Escape4D 的 66 个场景上，平均逃脱率（Escape Rate，ER）指标下 GPT-4o Omni-Agent 为 72.73%，高于 Qwen3-Omni-Thinking 的 30.30%，难度 3 的 ER 指标下前者为 45.45%，高于开源模型的 0.00%。触发行为上难度 3 的触发成功率（Trigger Success Ratio，TSR）指标下 Gemini-3-Pro-Preview 为 55.11%，高于 GPT-4o Omni-Agent 的 34.85%，但逃脱率反而更低，说明激活声源不等于有效利用。误导条件下误导音频触发率（Misleading Audio Triggered，MAT）与音频误导率（Audio Misguidance Rate，AMR）指标下 GPT-4o Omni-Agent 为 63.64% 与 100.00%，Gemini-3-Pro-Preview 为 40.91% 与 22.22%，时间受限搜索分数（Time-Constrained Search Score，TCSS）指标下前者为 67.95%，高于后者的 47.04%。消融显示空间化环境音在难度 1 上多项负担指标占优并通过配对检验，限时线索一旦错过则 30 个未及时获取样本均未逃脱，而听见线索后汇总 145 次中仅 25 次转化为对应动作，揭示主要代价在决策绑定而非感知缺失，本文未涉及人工主观听感评分，仅使用任务与行为指标。

**适用边界与深读导览：** 上述结论成立前提是单一固定时间窗、确定性动作代价与模拟动作时钟，TCSS 排除推理与音频处理时延，不代表真实时延响应。场景规模为每类 11 个、每场景单轨评测，听觉仅覆盖空间化风声与短触发语音，未包含重叠语音、混响与随机嵌套计时器，也未验证物理机器人噪声与连续控制。因此结果应解读为受控诊断中的失效剖面差异，而非跨全部全模态系统的架构排名，数值干扰仅是通用干扰机制的一种可复现实现。需深究衰减与触发公式、5 项新指标定义与分阶段失效划分可查阅长文方法概述与附录对应章节，路径密度与占有集中度检验细节可对照分析章节复核。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/THUNLP-MT/EscapeCraft-4D> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 静态评测为何难以检验时变听觉与选择性跨模态整合

全模态大模型试图在统一架构内处理语言、视觉与听觉，而现有评测多停留在二维图像或三维体素的静态问答，常用无声视频片段，缺少随时间变化的听觉信号，也缺少对互补或干扰信息的主动选择。当不同模态并非同样可靠时，模型需要在何时、何处获取何种信息并抑制误导，这类能力在静态基准中无法被观察。

本文任务把智能体锁在室内，目标是找到出口并逃脱。智能体每步可获得第一视角图像、空间化声音与文字反馈，并输出前进、旋转、跳跃、抓取、触发与道具使用等离散动作。基础链条从直接开门延伸到先触发录音机获取语音密码再开门，进一步加入钥匙与密码箱构成三跳，另设平行干扰源与限时消失密码两种压力变体。

#### 从静态问答到四维逃脱

环境声音来自出口处的风声，感知响度是智能体到声源距离的确定性函数，随接近而单调增强，超出最远可听距离则不可闻。该信号不直接给出密码，只提供连续接近梯度，用于引导搜索方向、排序探索目标并协调视觉注意，使探索从纯视觉扫描转向由听觉引导的选择性感知。单调性是该通道可用的关键性质，使响度成为可用的接近梯度而非终点信标。

触发声音绑定在录音机等可交互物体上，仅当智能体满足距离与朝向门限且意图分值超过固定阈值时播放，意图分值综合距离、停留与接近三项。该设计使触发成为深思熟虑的动作，而非可随机打开的信息通道。语音内容或是后继步骤的密码与指引，或是看似合理却无关的数字干扰，迫使模型在多跳推理中核验听觉断言并承担选错代价。

记智能体到声源距离为 \(d\)，最远可听距离为 \(d_{max}\)，当 \(d \ge d_{max}\) 时衰减为零，可听范围内感知响度为 \(l(d) = v \cdot \rho(d)\)，其中 \(\rho\) 随距离单调非增。该单调性把响度变成可用的接近梯度。触发需距离项、停留项与接近项的加权和达到固定阈值，三项分别刻画是否足够近、是否持续注视与是否主动靠近，缺一则视为偶然路过而不予播放。

#### 听觉与时间的设计分工

时间流逝由动作成本模拟，前进速度为 2.0 米每秒，旋转速度为 60 度每秒，抓取与触发各固定消耗 0.5 秒。限时关卡中触发录音机后，出口密码在墙面指定位置短暂显现后永久消失，智能体须在时限内定位并记忆。最大交互步数按难度一、难度二与难度三分别设为 50 步、65 步与 80 步，干扰与限时变体沿用相同取值，使时间敏感性成为唯一变量。

基准按道具链长度组织为三档，难度一为直接认门逃脱的单跳，难度二增加听觉一跳，须先定位发声体并触发获取语音密码再开门，难度三再叠加钥匙与密码箱等实体道具，要求综合视觉与听觉形成连贯计划。难度二与难度三各设干扰变体，在听觉跳上并行加入播放无关数字的干扰源。共生成 66 个场景，每种类型 11 个，实例化物体合计 1032 个，平均每场景 15.64 个。

干扰变体在含听觉的一跳上并行加入干扰源，播放看似合理却无关的数字内容，若智能体使用干扰内容即记为被误导，数字干扰只是同类机制的一种可执行实现，错误位置指引与多阶段语义误导可在同一配置下表达。限时变体把第一跳设为录音机给出的语音指引，要求在受限时长内找到第二跳的墙面密码，密码短暂显现后永久消失，全部动作均计入时间成本。

#### 评测关切与样本规模

结果度量以逃脱率为结局指标，另设道具增益、抓取成功率与抓取占比刻画中间交互。听觉与时间另设五项分工明确的诊断量，触发比与触发成功率描述是否寻找并打开听觉通道，误导触发率描述是否触及干扰源，误导执行率以触及为条件描述三步内是否执行干扰内容，限时搜索分描述相对时限发现目标的早晚，未按时发现记 0 分且仅按仿真动作时钟计算，不含推理与音频处理时延。

评测覆盖 2 个专有配置与 3 个开源配置，含 GPT-4o 智能体流程、Gemini-3-Pro 预览版、Qwen3-Omni-30B-A3B 的思考与指令模式及 MGM-Omni-32B。官方接口尚不支持同时输入文字、图像与音频，GPT-4o 流程以视觉语言主干搭配音频预览模型实现听觉，属系统级参照，不与原生全模态架构构成对等比较。解码固定为温度 0 与首选采样 1，最大输出 8192 个词元，每场景运行一次，每难度每变体各 11 条轨迹。

场景与推理链沿用第一代逃脱环境的做法，房间生成由配置文件驱动，给出房间尺度、房间类型、家具集合及每件物体的位置、尺寸、样式与可交互性，不同房间类型取自各自的物体集合，起点与物体分布随机化以避免布局记忆。推理链为单链表，节点为钥匙、上锁盒子、便签密码与出口等可交互元素，边编码解锁条件与包含关系，难度由链长设定，因构造即含有效解而无须事后检验可解性。

### EscapeCraft-4D 的三阶段流程与可配置套件规模

EscapeCraft-4D 在三维房间之上加入显式时间维，沿探索、限时搜索与逃脱三阶段组织任务。房间布局、道具链、音频绑定、干扰源与时间窗均由配置文件驱动，场景生成沿用 ProcTHOR 与 Legent 扩展流程，随机化起点与物体分布，链条本身保证可解。音频与时间层是新增部分，声明在同一物体配置中，与原有生成流程解耦。

为建立端到端印象，可先看环境总览图。上方为动作空间，左侧为听觉与视觉输入及时间轴，中部为触发区与线索误导示意，右侧为带同心波纹的大房间，下方为配置文件到限时线索的生成链，整体按三阶段时间轴从左向右推进，注意波纹起点与初始位置的空间关系。

[![原论文 Figure 1：Our EscapeCraft-4D environment setup.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-1.png)

*论文图 1：三阶段四维密室总览，环境声波纹、触发区与限时线索在统一时空坐标中汇合（原论文 Figure 1）。*

像素显示右侧出口门处向外扩散多层橙红波纹，表示风声响度随距离单调变化，机器人在远端，钥匙道具悬浮标注，墙面印有 3,422 密码。左侧小房间用蓝色与绿色椭圆标出触发区，区分真实线索与误导。下方 3 张第一视角小图依次为触发提示、短暂出现的 1,243 与超时后永久丢失，时间轴标出第二阶段为限时搜索。套件规模与物体密度见下表，这是公平性核查的基础。

| Level Type | Scenes | Total Objs | Avg/Scene |
| --- | --- | --- | --- |
| Difficulty-1 | 11 | 152 | 13.82 |
| Difficulty-2 | 11 | 151 | 13.73 |
| Difficulty-3 | 11 | 186 | 16.91 |
| Difficulty-2-M | 11 | 188 | 17.09 |
| Difficulty-3-M | 11 | 192 | 17.45 |
| Difficulty-2-T | 11 | 163 | 14.82 |
| Total | 66 | 1032 | 15.64 |

该子表列出每类 11 个场景，共 66 个场景，物体总数 1,032 个，平均每场景 15.64 个。其中难度 1 至难度 3 误导变体平均每场景 13.73 个至 17.45 个，限时变体平均 14.82 个。原文强调这 66 个是受控诊断样本而非环境上限，布局与绑定均可由脚本自动扩展，因此跨难度比较需在相同场景数与物体密度下理解。

继承部分负责房间与推理链生成，难度由链长决定，密码与钥匙作为节点载荷。新音频时间层负责环境衰减与触发门限，误导变体在听觉跳上并联干扰源，限时变体在节点上附加有界显示窗。原文未披露采样率、帧率与特征维度，无法给出张量形状，仅能描述位置到响度再到触发播放的逻辑流，亦无模型训练阶段。

### 环境声、触发语音与误导源的可控耦合方式

听觉分为两类。环境声从出口等固定物持续发出，感知响度是智能体到声源距离的确定性函数，随接近而增大，超出最大可听距离则为零，形成可用的接近梯度而非目的地信标。触发语音绑定在录音机等可交互物上，仅当满足距离与朝向阈值且意图分数加权组合超过固定阈值才播放，包含开门密码或误导数字，杜绝随机触发。

为区分 3 类关卡的决策压力，可看三列实例图。每列上方为俯视轨迹，下方为第一视角与模型自述，注意黄色轨迹走向、耳形已听图标与观察图标的位置，以及右侧气泡中对风声增减与密码使用的推理，底部图例统一了位置、已听、观察与轨迹箭头的含义。

[![原论文 Figure 2：Examples of our designed levels with successful runs from GPT-4o.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-2.png)

*论文图 2：三类关卡实例与成功轨迹，基础、误导与限时线索的听觉视觉配合（原论文 Figure 2）。*

左列基础关中风声减弱提示远离出口而增强提示接近，模型据此转向并触发桌上录音机。中列误导关先被标为干扰源的录音误导，使用 123 开门失败，再经失败交互恢复并找到正确录音机。右列限时关由语音提示到墙面找密码，触发后密码短暂出现再因超时消失，蓝色箭头标出出现方向，红色弧线标出超时。下表给出仿真时钟的时间成本，这是理解限时的前提。

| Category | Specification / Value |
| --- | --- |
| Forward Speed | 2.0 m/s |
| Rotation Speed | 60◦/s |
| Grab/Trigger | 0.5 s (fixed cost) |
| Audio Types | Examples |
| Ambient Sound | Wind sound from exit |
| Auditory Clues | Passwords or prompts |
| Misleading Audio | Distractors |

该子表规定前进速度为 2.0 m/s，旋转速度为 60°/s，抓取与触发固定耗时 0.5 s。音频分为出口风声、密码或提示语音与干扰语音 3 类。时间受限分数基于该仿真动作时钟计算，不含模型推理与音频处理时延，因此衡量的是动作预算使用效率而非实时响应，跨本地与云端系统可比。

难度 1 为单跳直接开门，难度 2 增加听觉跳，难度 3 再叠加钥匙等实体道具，形成跨模态合成。难度 2 误导与难度 3 误导保持跳数不变，仅并联播放无关数字的干扰源，若模型使用其内容即判为被误导。难度 2 限时在难度 2 上附加触发后短暂显示的墙面密码，所有动作均消耗仿真时间，超时未找到则永久失败。

### 难度拉大后的逃脱率分化与时间误导双因素表现

评测覆盖 5 个系统，包括 GPT-4o 智能体流程、Gemini-3-Pro-Preview、Qwen3-Omni-Thinking、Qwen3-Omni-Instruct 与 MGM-Omni-32B，其中前者由视觉语言主干与音频预览接口组成。解码固定为温度 0、top-p 1 与最大 8,192 个标识，每个场景运行一次，最大步数按难度取 50 步、65 步与 80 步，误导与限时变体相同。原文明确智能体流程与原生全模态不可比作架构排序，仅报告失效轮廓差异。

基础设置中逃脱率随难度显著拉大。GPT-4o 智能体流程平均 72.73% ，Gemini-3-Pro-Preview 平均 66.67% ，约为最强开源 Qwen3-Omni-Thinking 平均 30.30% 的 2 倍以上。难度 3 时开源模型均为 0.00% ，而前两者仍分别完成 45.45% 与 27.27% 。触发行为则反向，难度 3 原生模型触发成功率 42.29% 与 55.11% 高于智能体流程 34.85% 。下表聚焦时间与干扰的双因素分解。

| Models | Time-Aware TCSS↑ | MAT↓ | AMR↓ | D2-M-ER↑ | Misleading Levels D3-M-ER↑ | D2-M-Steps↓ | D3-M-Steps↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-4o Omni-Agent | 67.95% | 63.64% | 100.00% | 72.73% | 63.64% | 40.55 | 60.09 |
| Qwen3-Omni-Thinking | 55.87% | 59.09% | 23.08% | 0.00% | 0.00% | 66.00 | 81.00 |
| Gemini-3-Pro-Preview | 47.04% | 40.91% | 22.22% | 63.64% | 63.64% | 28.82 | 53.82 |
| MGM-Omni-32B | 0.00% | 13.64% | 0.00% | 0.00% | 0.00% | 66.00 | 81.00 |
| Qwen3-Omni-Instruct | 0.00% | 40.91% | 0.00% | 0.00% | 0.00% | 66.00 | 81.00 |

时间受限分数呈陡峭分化，GPT-4o 为 67.95% ，Qwen3-Omni-Thinking 为 55.87% ，Gemini-3-Pro-Preview 为 47.04% ，另两系统为 0.00% 。误导侧暴露与易感分离，Gemini 暴露率 40.91% 易感率 22.22% 且两类误导逃脱率均为 63.64% ，GPT-4o 暴露 63.64% 易感 100.00% ，Qwen-Thinking 暴露 59.09% 但易感仅 23.08% 仍逃脱 0.00% ，低暴露多为交互失败而非稳健。为看清探索形态，可看出口对齐后的路径密度热图。

[![原论文 Figure 3：Path density analysis for different levels in our MM-Escape4D benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-3.png)

*论文图 3：出口对齐后的路径密度热图，成功为蓝色、失败为红色，虚线为关键道具分布（原论文 Figure 3）。*

像素为两行三列，上行蓝色为成功，下行红色为失败，横纵轴均为 0 至 7 ，色标为对数归一化密度。标题给出成功数与逃脱率，难度 1 成功 32 次逃脱率 58.2% ，难度 2 成功 21 次逃脱率 38.2% ，难度 3 成功 9 次逃脱率 16.4% ，失败数分别为 23 次、34 次与 46 次。成功在录音机橙色虚线与箱子紫色虚线附近密度更高，失败多滞留中部或角落，难度 3 成功呈先定位录音机再赴出口的多跳形态。

结论有三。不可逆约束下的主动感知暴露根本弱点，静态基准高分不能迁移，限时线索丢失的 30 次均未逃脱，时间分数与成功显著相关。空间推理与跨模态时间整合仍不足，视觉听觉协调难于静态推理。两类范式失效不同，原生触发更可靠但转化低，智能体逃脱高但完全易感，因未做架构匹配而不做排序。本节指标均为任务型，无人工听测，逃脱率无区间估计，稳定性仅经 5 次重复预检。

### 轨迹集中度与听觉激活漏斗揭示的失效位置

为定位失效，原文从三视角分析探索。出口对齐路径密度看难度演变，难度 1 有无环境声的消融隔离导航增益，难度 2 与难度 3 的配对比较看听觉激活是否让探索更集中。度量含弗雷歇距离、路径效率、单调进展比与生存分析，检验含配对符号秩、置换与曼特尔检验，显著性以 0.05 为界。

为检验听觉是否收紧搜索，可先看配对集中度散点。两行对应难度 2 与难度 3 ，三列分别为音频段成功与失败比较、成功内音频与非音频配对、失败内音频与非音频配对，纵轴为归一化集中度指数 0 至 1.0 ，圆点为单次运行，连线为同次配对，黑线为均值与标准差，左上角标注显著性。

[![原论文 Figure 4：Paired HII comparison under auditory conditioning for Difficulty-2 and Difficulty-3.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05cd275a81fc/figure-4.png)

*论文图 4：听觉激活段与非激活段的集中度配对比较，圆点为单次运行的归一化集中度指数（原论文 Figure 4）。*

像素总体呈音频高于非音频，但存在个别连线反向，不支持全面高于。难度 2 音频段成功更集中，成功与失败比较显著性为 0.0088 ，成功内配对为 0.0004 ，失败内为 0.0215 。难度 3 音频仍高于非音频，配对显著性为 0.0039 与 0.0028 ，但音频段成功与失败比较为 0.4001 无差异，曼特尔相关 0.1548 显著性为 0.0047 ，表明新增视觉钥匙位置稀释听觉对比。下表用条件漏斗量化听后转化骤降的位置。

| Model | Localised | Heard \| Loc. | Used \| Heard |
| --- | --- | --- | --- |
| GPT-4o Omni-Agent | 42/44 (95.5%) | 36/42 (85.7%) | 13/36 (36.1%) |
| Gemini-3-Pro | 39/44 (88.6%) | 38/39 (97.4%) | 10/38 (26.3%) |
| Qwen3-Omni-Thinking | 37/44 (84.1%) | 33/37 (89.2%) | 1/33 ( 3.0%) |
| Qwen3-Omni-Instruct | 31/44 (70.5%) | 27/31 (87.1%) | 1/27 ( 3.7%) |
| MGM-Omni-32B | 13/44 (29.5%) | 11/13 (84.6%) | 0/11 ( 0.0%) |
| Pooled | 162/220 (73.6%) | 145/162 (89.5%) | 25/145 (17.2%) |

定位率从 GPT-4o 智能体流程 95.5% 降至 MGM-Omni-32B 29.5% ，其余在 70.5% 至 88.6% 之间。给定定位后听到率均在 84.6% 至 97.4% ，触发接口并非瓶颈。给定听到后使用率全线骤降，汇总 145 次听到仅 25 次转化即 17.2% ，最高仅 36.1% ，Qwen3-Omni-Thinking 定位 84.1% 听到 89.2% 但使用仅 3.0% 。误导关音频段失败升至 28.4% ，高于非误导 15.9% 至 22.7% ，指向决策层而非感知层。

环境声消融进一步支持导航增益。9 项指标中音频在超 60% 试验占优，步数、时间、路长与弗雷歇距离的中位差低于零，终点未到达比较显著性为 0.0125 ，曲线下面积配对显著性为 0.042 ，路径密度置换 L1 与散度距离显著性均为 0.00019 ，符号翻转显著性为 0.0003 。0.2 至 0.8 进展段音频组距出口更近且方差更小。可行动的启示指向跨模态仲裁而非单编码器扩大，需动态决定何种模态主导。

### 仿真边界、复现前提与选型建议

结论须在受控仿真边界内理解。时间意识仅用单一固定窗口与确定性动作成本实现，时间分数按仿真动作时钟计算，不含模型推理与音频处理时延，不衡量墙钟实时性。窗口与成本均为配置值，换用嵌套或随机计时器可能改变排序，原文将其留作未来工作，本轮结果只在该设定下成立。

限时结果的范围同样受限。瞬时密码是唯一出路，失去即不可挽回，未按时获得线索的运行均未逃脱。较高限时分数与最终成功显著相关，但该关联在单一窗口与确定性成本下取得，时限放宽或收紧、成本随机化后仍需重新检验，不宜直接推广为一般实时能力。

#### 仿真边界与时间计量的含义

声学条件亦高度简化。听觉限于出口风声与短触发语音，无重叠语音、混响与非语音语义事件，干扰仅为可执行的数字内容，便于判定是否使用，但覆盖不了错误位置指引或多阶段语义误导。箱体位置与路径分布差异呈显著关联，相关系数为 0.1548，显著性为 0.0047，表明视觉线索足以干扰听觉对比，更复杂竞争仍未评测。

模型覆盖为当前代表性切片，含 2 个专有配置与 3 个开源配置，正式评测每场景保留一条轨迹，每难度每变体各 11 条轨迹。正式评测前已用代表性难度做 5 次重复运行，任务表现与诊断量保持稳定，完整评测才因交互成本采用单次运行。行为分解另汇入 3 个表现过弱的模型以观察导航失败，合计 8 个模型，但主结果仅报告 5 个。

限时搜索分在时限内发现目标时记为 \(1 - t_{found} / T_{lim}\)，未按时发现记 0 分，只计仿真动作时钟下的具身花费，不计模型推理与音频处理时延。较高分数与最终成功显著相关，等级相关系数为 0.433，未按时获得线索的 30 条运行均未逃脱，表明在单一固定窗口下及时性是不可挽回约束中的瓶颈，换用其他窗口仍需重新检验。

#### 声学简化与模型覆盖

意图结果一致性显示大量子目标为偶然触发，Gemini-3-Pro 预览版一致性为 53.75%，抓取成功率为 7.82%，GPT-4o 智能体流程一致性仅 37.08%，抓取成功率虽达 8.39% 仍居首，思考模式一致性为 27.55% 且抓取成功率为 0。推理与感知之间仍有鸿沟，高抓取精度不等于意图对齐，失败须按导航、触发、听后使用与推理分段归因。

复现方面，布局、道具链、音频绑定、干扰与时间窗均由配置文件驱动，并提供生成脚本与附录说明，衰减与触发门限、统计、模板、失效分解与检验均有记录，解码与步数固定。原文给出项目链接，第三方检查显示该链接当前可访问，但归属标注为第三方引用，不直接证明作者维护，使用时仍须核对版本与配置。

失效按最早未通过阶段归因，分为未见声源的导航失败、已见但门限未过的触发失败、已听到却未使用的听后使用失败与已获钥匙仍未逃脱的推理失败，各类互斥并与成功穷尽全部运行。定位后触发成功率在 84.6% 至 97.4% 之间，而听到后转化全面坍缩，听觉激活段集中度显著高于非听觉段，干扰关卡的听后使用失败升至 28.4%，指向决策层而非感知层。

#### 复现条件与后续方向

选型上应将其作诊断探针，而非全序排名。原生模型触发成功率更高却少将所闻转化为行动，智能体流程逃脱率更高却对误导完全易感，汇合统计中听到线索后转化为行动的比例仅 17.2%。下一步增益更可能来自决定何时以何种模态为主的动态加权，而非仅扩大单模态编码器，优先补齐听后使用与限时搜索。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、量化位数、帧率与码率，仅区分出口风声环境声与录音机触发语音，时间成本为前进 2.0 m/s、旋转 60°/s、抓取与触发固定 0.5 s，最大可听距离与音量由配置文件设定但具体数值未给出。
- **训练与评测数据**：无模型训练阶段，评测使用自建 MM-Escape4D 共 66 个场景，每类难度 11 个场景，物体总数 1,032 个，平均每场景 15.64 个，涵盖基础三跳、误导变体与限时变体。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明交互评测解码固定为温度 0、top-p 1、最大输出 8,192 个标识，每个场景运行一次，最大步数按难度取 50 步、65 步与 80 步。
- **核心超参数与配置**：解码温度 0，top-p 1，最大输出 8,192 个标识，最大交互步数 50 步、65 步与 80 步，前进 2.0 m/s，旋转 60°/s，抓取与触发固定 0.5 s，触发需意图分数超过固定阈值。
- **推理速度与部署开销**：未报告延迟、吞吐、显存或参数量，仅以平均步数与逃脱率衡量代价，时间受限分数基于仿真动作时钟而不含推理与音频处理时延，不衡量实时响应。
- **开源产物与协议状态**：原文摘要脚注与第 2 页给出项目链接，本次收到的第三方检查显示状态码 200 为可用，但归属标注为第三方引用，未确认为作者直接维护，附录提及生成脚本与配置文件随附可自动扩展场景。
- **附录与补充材料要点**：附录 A 至 J 覆盖关卡设计、音频衰减与触发门限、66 个场景统计、评测模板、阶段失效分解、弗雷歇距离与集中度指数定义及多种假设检验，明确单一时间窗与简化声学的未验证范围。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2232`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2232/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2232.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2232`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：配置驱动的音频时间层与意图门控触发公式完整，布局随机化防记忆且保证可解，设计自洽可批量生成。

- 核心优势：五项新指标TR/TSR/MAT/AMR/TCSS给出形式化定义并明确暴露与易感分解及模拟时钟口径，诊断清晰。

- 核心优势：保留最弱开源0%失败行与220条轨迹条件漏斗，配对Wilcoxon与置换检验支撑听觉引导结论，统计严谨。

- 主要短板：表格转录错位较多需以正文数值为准，直接影响数值核对与图表可读性。

- 主要短板：每模型每场景仅单轨每难度11条且单一固定时间窗，意图一致性依赖GPT-4o自动评分可能偏向同源系统。

- 主要短板：受控仿真非真实部署，TCSS基于模拟动作时钟并明确排除推理与音频处理时延，无真实部署实测。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
