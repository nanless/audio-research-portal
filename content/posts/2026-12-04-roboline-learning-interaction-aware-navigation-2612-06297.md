---
title: "RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos"
date: 2026-12-04
draft: false
tags: [视听导航, 可见活跃说话人检测, 流匹配, 强化学习]
categories: [论文速递]
description: "RoboLINE 针对目的地与说话人无关时边走边及时注视的难题，用三维实体感知加定时注视控制与真实到仿真强化学习实现条件化根头轨迹，在未见与零样本场景中取得最高的无碰撞到达率与说话人朝向，代价是依赖短程难例后训练、安全兜底与 12.83 GiB 级峰值显存。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.06297"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边走边及时看向说话人：从第一视角音视频中学习交互感知导航"
paper_digest_original_title: "RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.06297v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.06297v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.06297v1.pdf"
paper_digest_primary_task: "视听导航"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-visual-navigation","label":"视听导航"},{"facet":"task","id":"task.active-speaker-detection","label":"可见活跃说话人检测"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.reinforcement","label":"强化学习"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "RoboLINE 针对目的地与说话人无关时边走边及时注视的难题，用三维实体感知加定时注视控制与真实到仿真强化学习实现条件化根头轨迹，在未见与零样本场景中取得最高的无碰撞到达率与说话人朝向，代价是依赖短程难例后训练、安全兜底与 12.83 GiB 级峰值显存。"
paper_digest_reader_sections: [{"heading":"多人空间中边走边及时看向说话人为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RoboLINE 如何把视觉轨迹与空间音频统一为注视与运动决策","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"实体感知与会话交互如何产生带截止时间的注视方向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"条件流匹配与真实到仿真强化如何转出安全的机器人动作","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"定时注视下的到达率与说话人朝向对比说明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表征选择与训练阶段各自带来多少增益与多少开销","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与部署前必须核对的前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Washington","NVIDIA"],"name":"Mingfei Chen"},{"affiliations":["NVIDIA"],"name":"Amrita Mazumdar"},{"affiliations":["NVIDIA"],"name":"Elie Aljalbout"},{"affiliations":["NVIDIA"],"name":"Alperen Degirmenci"},{"affiliations":["NVIDIA"],"name":"Shengze Wang"},{"affiliations":["NVIDIA"],"name":"Claudia D'Arpino"},{"affiliations":["NVIDIA"],"name":"Christian Jacobsen"},{"affiliations":["NVIDIA"],"name":"Yashraj Narang"},{"affiliations":["University of Washington"],"name":"Eli Shlizerman"},{"affiliations":["NVIDIA"],"name":"Shalini De Mello"},{"affiliations":["NVIDIA"],"name":"Koki Nagano"}]
paper_digest_abstract_sha256: "09eeaf80cbcfb40c5806e04f26403308e00bc0545d8898780b9e203855c750b7"
paper_digest_sidecars: {"citation.bib":{"sha256":"111728ca40a25686ed2f906f674f1d79caf7a2559c70d4d56281d34badec95e7","url":"/audio-research-portal/client/papers/2026-12-04/2612-06297/citation.bib"},"citation.json":{"sha256":"3c25abe0dc069d87e289f4d378335d3a0755890742bbb3249bac9a0caf1fadc0","url":"/audio-research-portal/client/papers/2026-12-04/2612-06297/citation.json"},"citation.ris":{"sha256":"a5738d6fa44044bfa7c0fe0d705cec944ce2ec37143f6c089cbb2a8337c6ce49","url":"/audio-research-portal/client/papers/2026-12-04/2612-06297/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5b8d2e7e7c72a316ec975cc9a09abd84126ffc14ab4ddc831d49d8541171023d","url":"/audio-research-portal/client/papers/2026-12-04/2612-06297/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1c5be57dd7b9dc6474c01ba0f1a066344fcefd6374a0609180ceb01594d67988"
paper_digest_api_reader_plan_sha256: "8cecfb5f30397531406311db9977a01b4776ea20ac5655160a91bc4a1a8f9f1f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "764677121e1ca93b2b0318e3818c3336f8c4719ab28d04084a70ee22b7547395"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "2390cfd47358d53e953470af907e0ec18e64d976fac436ef9cc765d6bc8718ed"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "68afa3750221b14b0e8dd515cb90974c1fb7699aa66aac6df4ec69188f2c8e35"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "93648423b19dea2f868efc0a4ecef1af2c8133cd3e27923b8171f667023aea14"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 边走边及时看向说话人：从第一视角音视频中学习交互感知导航

> 英文题目：*[RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos](https://arxiv.org/abs/2612.06297v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声引导导航](/audio-research-portal/papers/?concept=task.audio-navigation) → [视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 8.2/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Mingfei Chen：University of Washington；NVIDIA
- Amrita Mazumdar：NVIDIA
- Elie Aljalbout：NVIDIA
- Alperen Degirmenci：NVIDIA
- Shengze Wang：NVIDIA
- Claudia D'Arpino：NVIDIA
- Christian Jacobsen：NVIDIA
- Yashraj Narang：NVIDIA
- Eli Shlizerman：University of Washington
- Shalini De Mello：NVIDIA
- Koki Nagano：NVIDIA

## 📌 核心摘要

**问题与瓶颈：** 本文研究交互感知导航，输入为第一人称视频、空间音频、过去运动状态与导航目标，输出为未来根部与头部运动，要求机器人在前往独立目的地的同时在自然反应窗口内朝向实时说话人。现有社交导航多把行人视为需绕行的旁观者，语音与对话工作多仅用声音指引目的地或仅控制注视而不兼顾导航，云端多模态大模型则因连续音视频流延迟与算力难以支撑机载实时控制。人类示范同时包含为导航的转向与为交流的自发转头，两者在原始轨迹中相互纠缠，难以直接区分转向意图，而人与机器人在物理、安全与动作离散性上的差异又使直接重定向存在时空错位。

**核心思路与方法架构：** 与最接近的无注视条件基线相比，增量在于用定时注视控制将说话人朝向与导航解耦，并以条件流模型统一生成协调轨迹。沿一条样本追踪，2 s 窗内 20 帧 10 Hz 视频经 DirectSAM 分割与 ByteTrack 跟踪形成至多 50 条目标轨迹，结合 DINO 外观与 UniDepth 度量深度编码为 3D 感知词元，10 s 双耳音频经 SceneBind 分离为 4 Hz 声槽并与 Parakeet 转写和 T5 文本融合，交互模块据此预测未来 +0.25 s 与 +0.5 s 注视方向与截止期。动作模块以导航目标、至多 2 个注视控制与感知上下文为条件，用流匹配生成 20 步 10 Hz 未来 12 维根部与头部状态，推理时冻结感知与交互编码器，仅更新动作网络，经由重定向控制器转为受限离散动作并在必要时切换至深度占据图的最速行进法安全路线。

**关键实验与核心代价：** 在 42 个未见场景 429 个回合构成的 Nymeria Unseen 上，RoboLINE 无注视时成功率 SR 为 58.97 % 与路径效率 SPL 为 57.53 %，高于社交导航图方法 SocialNav-Map 的 50.58 % 与 50.25 %，施加 0.5 s 定时注视后 RoboLINE 为 59.03 % 与 57.60 %，变化 +0.06，高于 SocialNav-Map 的 49.42 % 与 49.08 %。在 11 个场景 283 个回合的 Social-MP3D Zero-shot 长时评估中，无注视时 RoboLINE 的 53.47 % 高于 SocialNav-Map 的 52.89 %，有注视时 52.08 % 高于 46.23 %，回落仅 -1.39，低于 Falcon 的 -16.96 回落。在 16 个未见对话场景 59,843 个窗口的 RL-R CHAT 上，完整模型感知注视准确率为 55.36 % 与主动说话人 F1 值为 67.04 %，预测注视为 54.78 % 高于 SELDnet 的 41.92 %，去除音频后 F1 值降至 10.35 %。端到端音频驱动导航中预测注视使说话人对齐从 38.18 % 升至 64.32 %，SR 从 47.92 % 升至 52.65 %。单张 NVIDIA H100 GPU 上视觉词元化约 4.45 ms，交互模块约 97.58 ms，合计约 102 ms，动作模块每 2 s 块约 0.45 s，核心模块约 0.41 GiB，峰值约 12.8 GiB。多阶段训练中真实到仿真强化后训练带来最大 +8.28 个百分点增益，原文未提供人工主观听测，仅用客观导航与注视指标评测。

**适用边界与深读导览：** 结论在短视距 2 s 预测块、0.25 rad 单步转角与 0.20 m 单步前进的离散控制、80 步与 500 步超时限制及有深度安全回退的条件下成立，未覆盖长视距连续对话、无深度图的纯视觉部署与有关节云台头的机器人。训练依赖坐姿对话与移动活动两类分离数据集，缺乏统一移动对话标注，仿真采用静态音频重放与有限外观拟合，附录已说明对遮挡与混响下误预测需配合急停与人工监督。项目页提供补充视频与真实采集上的仿真 Unitree G1 演示，可对照试看转头时机与避障行为，公式推导见第 3.4 节流匹配损失，模块配置与消融见附录 C 至 E 节与图 4 至图 5。

## 🔗 开源与复现资源

- 论文所列链接：<https://research.nvidia.com/labs/amri/projects/RoboLINE/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人空间中边走边及时看向说话人为何难以兼得

在家居、诊所与办公等多人的日常空间中，通用与人形机器人既要走向独立的目的地，又要在有人主动搭话时及时转头注视。论文把这一双重任务定义为交互感知导航，强调反应窗口的时效性，回应太晚会错过交互，转得太生硬又会破坏安全行走。目的地与说话人可以完全无关，这是与把行人仅当作障碍绕行的思路的根本区别。

已有路线各有短板。经典与学习式社交导航多把行人当作需要避让的旁观者，用声音或对话只决定去哪里。注视研究多停留在固定平台或规则调度，或把头部与底盘分开规划。视觉语言动作模型与世界模型侧重指令操作与视觉动态，高延迟的云端音视频流难以支撑机载实时响应。结果是导航与朝向在动态多人场景中始终未能联合学习。

论文提炼出 3 个关键难点。第一，多人视听动态难以仿真，只能从第一视角多人视频中直接模仿。第二，人类示范把为走路的转头与为说话的转头混在一起，模型难以分辨转头动机。第三，人与机器人在物理与安全约束上存在差异，不能直接重定向。对应地，作者提出用实体感知统一视觉与空间音频，用定时注视控制解耦朝向与导航，再经多阶段训练与重定向桥接差异。

为检验这一思路，作者建立 3 类评测。Nymeria Unseen 提供 429 个片段跨 42 个未见场景的视觉与空间音频感知，RL-R CHAT 提供 59,843 个窗口跨 16 个未见会话的注视与说话人标注，Social-MP3D Zero-shot 提供 283 个片段跨 11 个场景的长程零样本导航。指标同时考察无碰撞到达、路径效率与限时朝向，为后文的受控对比奠定公平前提。

### RoboLINE 如何把视觉轨迹与空间音频统一为注视与运动决策

#### 与最近基线相比改了什么

与仅用深度占用图规划的 SocialNav-Map、仅用深度策略的 Falcon、只用位置速度的 ORCA 与 A* 相比，RoboLINE 保留几何安全恢复的思想，但新增两处实质增量。一是用三维实体令牌替代整帧特征做空间推理，二是用带截止时间的注视方向直接条件化轨迹生成。信号规格上，视觉为 10 Hz 共 2.0 秒 20 帧 1,024×1,024 图像，音频为 10.0 秒 4 Hz 共 40 步后置立体声，动作为 10 Hz 共 2.0 秒 20 步，每步含根与头的位置加旋转共 12 维。

#### 1 秒信号如何走完全程

举例说明，取连续 1 秒对应 10 帧图像，系统先用分割与检测形成区域轨迹，再池化 1,024 维外观并反投影深度得到三维中心。每帧输出 20×K×（1,024＋5）的融合特征，其中 K 不超过 50。时序编码器按轨迹压缩时间，跨轨迹编码器融合轨迹间关系并加入基于三维距离的偏置，最终拼出 1 个场景令牌加最多 50 个动态与静态令牌，每个 1,024 维，全部表示在当前头部坐标系下。

同一时段音频按 4 Hz 切分为 4 步，场景绑定分支输出每步 513 维方位距离与置信度，与转录文本融合成 192 维音文令牌。交互模块结合头部转动历史，用两个未来查询给出加 0.25 秒与加 0.50 秒的注视偏航俯仰，并关联到人体轨迹形成注视控制。动作模块以感知上下文为键值，以过去 5 个位姿加 20 个含噪未来位姿为查询，在目标与最多两个注视控制条件下生成 20×12 的根头轨迹，再经重定向转为前进、左右转与停止的离散动作。

#### 输入输出形式化

形式化上，模型在时刻 t 接收第一视角视频、空间音频、过去 T 步运动状态与导航目标，输出未来 H 步的根头运动块。其中 T 取 20，H 取 20，每一状态包含根位置、根旋转、头位置与头旋转各 3 维，共 12 维。注视控制记为方向与截止时间二元组，截止时间不大于 0.5 秒。

\[\begin{aligned} \displaystyle\hat{\mathbf{A}}_{t+1:t+H} \displaystyle=f_{\theta}(\mathbf{V}_{t},\mathbf{S}_{t},\mathbf{A}_{t-T+1:t},\mathbf{g}_{t}), \\ \displaystyle\mathbf{A}_{\tau} \displaystyle=[\mathbf{p}^{r}_{\tau};\boldsymbol{\omega}^{r}_{\tau};\mathbf{p}^{h}_{\tau};\boldsymbol{\omega}^{h}_{\tau}]\in\mathbb{R}^{12}, \end{aligned}\]

该式的物理直觉是把行走与注视放在同一头部坐标系下联合预测，根决定位移安全，头决定交互朝向。当未来块退化为直线时对应开阔直行，当头部与根部偏航差超过 15° 且对准行人时对应需要注视的时刻。预测块直接驱动后续的控制器，头部目标决定何时原地转向，根部路径决定如何绕障，梯度经流匹配速度场回传以调整条件关联。

总体结构可沿箭头阅读，左侧为感知编码，中间为交互预测，下方为动作生成，右侧为机器人执行。下图展示 4 个子块之间令牌与控制信号的汇合位置，有助于定位后文各模块。

[![原论文 Figure 2：Framework overview. RoboLINE consists of (a) spatially grounded entity-aware perception encoding…](https://arxiv.org/html/2612.06297v1/main_framework.png)](https://arxiv.org/html/2612.06297v1/main_framework.png)

*论文图 2：四模块总体结构：感知编码、交互预测、条件动作生成与重定向控制之间的数据走向（原论文 Figure 2）。*

像素显示左上分支把区域轨迹、三维轨迹图与外观池化汇入场景、动态与静态令牌，左下把音频槽位与转录文本融合成音文令牌。右上因果变换器输出两个未来注视时刻，再经人员关联形成注视控制。左下条件动作以感知为键值生成头部加根部运动，右下把人体根轨迹转为机器人的前进与转向。下方训练三阶段从人类模仿经难例微调到仿真后训练，构成完整闭环。

### 实体感知与会话交互如何产生带截止时间的注视方向

#### 视觉与空间音频如何变成实体令牌

视觉分支先用检测与分割得到区域轨迹，动态轨迹含人与可动物体，静态轨迹经聚类合并家具等不动类别。每轨迹用掩膜池化提取 1,024 维外观，用度量深度反投影取中值三维位置。时序编码器用 4 层因果变换器压缩单轨迹历史，跨轨迹编码器用 2 层融合轨迹间关系并加入基于三维距离的偏置，最终位置特征与外观拼接成 1,536 维再投影为 1,024 维令牌。

训练时仅用重建头监督动态轨迹的三维位置、帧间位移、可见性与外观，静态簇只编码中值中心。损失对位置与位移加权，对行人类别位移给予更高权重，以保留行人运动细节。公式中各项分别对应坐标、位移、可见性与外观重建，系数体现对动态精度的偏好。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{tok}} \displaystyle=4\mathcal{L}_{\mathrm{xyz}}+100\mathcal{L}_{\mathrm{person}\,\Delta x}+10\mathcal{L}_{\mathrm{other}\,\Delta x} \\ \displaystyle+\mathcal{L}_{\mathrm{vis}}+\mathcal{L}_{\mathrm{track\,DINO}}+0.5\mathcal{L}_{\mathrm{scene\,DINO}}, \end{aligned}\]

该损失的统计直觉是用可观测的外观与几何自监督迫使令牌保留可跟踪的三维结构。极端情形下若去掉外观，平均误差从 6.51 cm 恶化到 20.75 cm，导航到达率下降 5.24 个百分点。若错配外观，误差升至 10.61 cm，到达率下降 3.64 个百分点。学到的位置特征因此能支撑下游的避障与朝向，梯度只更新编码器而冻结视觉基础模型。

#### 会话线索如何变成定时注视

音频分支冻结语义解码器，只微调空间分支以适配眼镜麦克风。10 个槽位经匈牙利匹配对准说话人三维位置，二元交叉熵监督是否说话与是否为佩戴者，空间回归只对外部说话人进行。每步选出置信度不低于 0.5 的外部语音槽位，输出 256 维方位加 256 维距离加 1 维置信度共 513 维。文本侧用因果转录加编码得到上下文特征，经门控残差只在有词时刻融合，避免无声段引入噪声。

注视预测把 40 步历史音文令牌与相对头转拼接，再追加两个未来查询，共 42 个令牌经 2 层因果变换器输出有界偏航与俯仰。偏航用圆周正切映射到 180° 范围，俯仰映射到 90° 范围，以 15° 缩放的平滑绝对误差监督。外部槽位的方位距离匹配到人体轨迹得到主动说话人，预测注视经交叉注意力锚定到行人后形成带截止时间的注视控制，直接作为动作的条件。

下图按 4 个面板展开音频到控制的细节，左上为槽位选择，右上为门控融合，左下为双查询预测，右下为人员关联与获取保持控制。沿箭头可看清从波形到离散转向的完整走向。

[![原论文 Figure S2：Figure S2: Spatial audio, gaze forecast, and timed Look control (Secs.](https://arxiv.org/html/2612.06297v1/suppl_arch_interaction.png)](https://arxiv.org/html/2612.06297v1/suppl_arch_interaction.png)

*论文图 7：空间音频分支、音频文本融合、注视预测与人员关联形成定时注视控制的细节（原论文 Figure S2）。*

像素显示左上冻结语义分支输出 10 个槽位，空间解码器输出方位距离，佩戴者头输出角色标志，共同选出外部槽位。右上音频投影与文本投影拼接后经残差与门控相乘再加回音频，形成 40×192 的音文令牌。左下过去头转与音文相加后追加两个未来查询，经因果掩膜输出加 0.25 秒与加 0.50 秒的偏航俯仰。右下注视预测与观测人体轨迹汇入人员关联，输出注视控制后分出条件动作与获取保持再前行的执行分支。

### 条件流匹配与真实到仿真强化如何转出安全的机器人动作

#### 条件动作如何生成未来根头轨迹

动作模块冻结感知与交互编码器，用 2 层自注意力把最多 51 个视觉令牌与最近 2.0 秒 8 步音文位姿上下文融成键值。查询由最近 5 个观测位姿加 20 个含噪未来位姿组成，共 25 个 512 维向量，叠加目标、最多两个注视控制与流步骤的条件。训练时在真实未来块与高斯噪声之间插值，学习速度场指向去噪方向。

\[\mathcal{L}_{\mathrm{flow}}=\mathbb{E}\!\left[\left\|v_{\theta}(\mathbf{A}_{u},u;\mathcal{C}_{t})-(\boldsymbol{\epsilon}-\mathbf{A})\right\|_{2}^{2}\right],\]

该式的统计直觉是条件流匹配把复杂轨迹分布拉直为直线插值，网络只需拟合从噪声到数据的位移向量。当插值系数接近 0 时接近真实数据，接近 1 时接近噪声，中间状态提供平滑监督。预测的速度场经反向欧拉积分多步去噪得到 20×12 的运动块，根位置误差与注视时刻头朝向的辅助损失进一步约束终点与交互时刻，梯度更新 12 层条件变换器与速度头。

无过滤的行走视频多为开阔直行，直线插值已能到达，会诱导模型偏向直行。作者用线性根插值检测碰撞风险，选出直线会碰而人类实际绕行的 1,458 个训练难例、183 个验证难例与 126 个测试难例。微调时关闭过去运动丢弃以保留 0.5 秒动量，注视控制置零以聚焦避障，在闭环验证中按无碰撞到达率选优。

#### 真实到仿真强化与重定向如何保证安全执行

模仿的人体运动未考虑机器人碰撞半径与离散步长约束，需在重建仿真中后训练。场景由记录几何配准与 8 具人形虚拟人回放构成，外观经离线选择 32 种预设，不改变几何与轨迹。每组按上下文采样 8 条随机逆向流轨迹执行，任一静态或人体接触即终止。奖励只与终止状态有关，到达给正值，碰撞给负值，无碰撞未到达给小负值。

\[R_{i}=\begin{cases}-6,&\text{collision},\\ +6,&\text{collision-free arrival at }\mathbf{g}_{t},\\ -1,&\text{collision-free non-arrival}.\end{cases}\]

该奖励的物理直觉是稀疏终止信号直接对应部署关心的碰撞与到达，不塑造中间姿态。当策略频繁碰撞时负奖励主导梯度，迫使轨迹绕行。当已能到达时小负值推动缩短路径。更新只在奖励方差非零的组上进行，并加散度约束防止偏离模仿先验，感知与交互保持冻结，只有动作模块被调整。

重定向把预测根路径与注视控制转为离散动作，以 Unitree G1 这类无头自由度的具身为例，前进不超过 0.20 m 每步，转向不超过 0.25 rad 每步。当注视请求的头根偏航差超过 0.25 rad，控制器预留最后可用步数原地转向获取朝向，保持到截止时间后再沿注视条件路径前行。若预测前视点被遮挡或偏离安全走廊超过 0.30 m，则临时切换到基于因果深度占用图的最短路径，连续 3 步停滞后关闭兜底。2.0 秒的 20 个路点通常需超过 20 个离散动作执行，受 80 步超时限制。

### 定时注视下的到达率与说话人朝向对比说明了什么

#### 受控注视下的到达率与路径效率

评测协议对所有方法施加相同的获取保持转向调度与 0.25 rad 每步限制，在短程 80 步与长程 500 步下分别执行。短程在 429 个未见窗口上平均，长程在 283 个片段乘 3 种行人种子乘 2 种注视调度的 13,584 次执行上报告均值与方差。到达要求进入目标 0.20 m 测地距离且无人体碰撞，效率用最短路与实际路之比加权。下表为 2 基准上的完整对照。

| Method | Nymeria Unseen (short-horizon) w/o timed Look SR ↑ | Nymeria Unseen (short-horizon) w/o timed Look SPL ↑ | Nymeria Unseen (short-horizon) w/ timed Look SR ↑ | Nymeria Unseen (short-horizon) w/ timed Look SPL ↑ | Nymeria Unseen (short-horizon) w/ timed Look ΔSR ↑ | Social-MP3D Zero-shot (long-horizon) w/o timed Look SR ↑ | Social-MP3D Zero-shot (long-horizon) w/o timed Look SPL ↑ | Social-MP3D Zero-shot (long-horizon) w/ timed Look SR ↑ | Social-MP3D Zero-shot (long-horizon) w/ timed Look SPL ↑ | Social-MP3D Zero-shot (long-horizon) w/ timed Look ΔSR ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ORCA [84] | 22.38 | 21.89 | 21.91 | 21.28 | −0.47 | 33.57 ± 0.00 | 28.80 ± 0.07 | 28.15 ± 1.11 | 24.79 ± 0.76 | −5.42 |
| A* [27] | 27.27 | 27.09 | 26.57 | 26.40 | −0.70 | 39.58 ± 0.29 | 38.69 ± 0.29 | 34.22 ± 2.58 | 33.48 ± 2.51 | −5.36 |
| Falcon [23] | 30.94 | 30.89 | 29.57 | 29.53 | −1.37 | 48.76 ± 1.26 | 41.11 ± 0.84 | 31.80 ± 3.41 | 26.39 ± 2.77 | −16.96 |
| SocialNav-Map [105] | 50.58 | 50.25 | 49.42 | 49.08 | −1.16 | 52.89 ± 0.88¯ | 42.02 ± 1.13¯ | 46.23 ± 2.44¯ | 37.34 ± 1.95¯ | −6.66 |
| RoboLINE (Ours) | 58.97 | 57.53 | 59.03 | 57.60 | +0.06 | 53.47 ± 0.40 | 42.89 ± 0.70 | 52.08 ± 2.99 | 41.84 ± 2.22 | −1.39 |

表中 RoboLINE 在未见短程上无注视与有注视分别取得 58.97% 与 59.03% 的到达率，路径效率为 57.53% 与 57.60%，变化仅为加 0.06 个百分点。在零样本长程上为 53.47% 与 52.08%，变化为减 1.39 个百分点，效率为 42.89% 与 41.84%。相比之下 Falcon 在长程下降 16.96 个百分点，SocialNav-Map 下降 6.66 个百分点。即使关闭安全兜底，RoboLINE 仍以 54.87% 超过 SocialNav-Map 的 49.42%，说明条件化轨迹已内建对转向后行人的绕行。

#### 主动说话人与注视预测精度

交互评测在 16 个未见会话的 59,843 个窗口上进行，历史 10.0 秒 40 步与未来加 0.25 秒加 0.50 秒平均分别报告感知与预测。注视准确率（Gaze）用 15° 偏航窗准确率，主动说话人 F1（AS F1）用与人体轨迹匹配后的分数。是否使用人体轨迹关联单独列出，以分离连续预测与人员锚定的贡献。下表为消融对照。

| Method | Track | Perception Gaze ↑ | Perception AS F1 ↑ | Forecast Gaze ↑ |
| --- | --- | --- | --- | --- |
| Static head | ✗ | 40.15 | – | 40.20 |
| Ours | ✗ | 53.40 | 67.04 | 53.02 |
| w/o transcription | ✓ | 54.05 | 67.04 | 52.46 |
| w/o audio | ✓ | 48.14 | 10.35 | 49.79 |
| SELDnet [1] | ✓ | 42.99 | 63.62 | 41.92 |
| Full (Ours) | ✓ | 55.36 | 67.04 | 54.78 |

表中完整模型感知注视为 55.36%，主动说话人 F1 为 67.04%，预测注视为 54.78%，三项均为展示列中最高。去掉音频后 F1 跌至 10.35%，预测注视跌至 49.79%，说明空间音频是发现说话人的关键。去掉转录后预测为 52.46%，去掉轨迹关联后为 53.02%，均低于完整模型。仅凭当前说话人定位的基线预测为 41.92%，落后 12.86 个百分点，表明反应式定位无法提供转向所需的提前量。需要说明，评测均为客观几何与检测指标，未包含人工听测的平均意见分。

为直观理解条件化轨迹的作用，下图给出同一走廊片段的俯视轨迹与第一视角执行序列。图中区分真实与仿真视图、静态与动态轨迹编号以及 3 条方法的颜色，有助于把表格中的到达与碰撞落到具体空间布局。

[![原论文 Figure 3：Qualitative navigation on Nymeria Unseen.](https://arxiv.org/html/2612.06297v1/gt20_test_1104_0040.png)](https://arxiv.org/html/2612.06297v1/gt20_test_1104_0040.png)

*论文图 3：狭窄走廊中三者在同一注视请求下的俯视轨迹与第一视角执行结果对照（原论文 Figure 3）。*

像素显示左上 3 张感知图用不同色块标出静态区域 R11、R38、R40 与动态人体 H3、H12、H14，目标以交叉标记。右上俯视图中绿色为本文方法，黑色为 Falcon，棕色为 SocialNavMap，起点为空心圆，目标为交叉，红色圆圈标出人体接触，比例尺为 0.5 m。下方三行执行序列中本文方法在加 0.20 秒与加 0.50 秒均对准蓝色框内行人后继续前行并标记到达，其余两行在末帧标记碰撞。俯视轨迹显示本文方法提前绕行左侧行人，而另两条沿原路直插导致接触。

### 表征选择与训练阶段各自带来多少增益与多少开销

#### 音频驱动的端到端导航与注视目标选择

该组评测把交互与动作闭环，在 66 个活跃说话片段乘 8 次采样的无兜底条件下运行。无注视关闭条件与转向，有注视用预测注视形成控制，oracle 用真值行人中最接近预测射线的个体。朝向用根偏航在 0.5 秒窗内进入说话人 15° 的比例与在截止时刻进入请求方向 15° 的比例衡量。下表为 3 种注视目标的对照。

| Look target | SR ↑ | Human@15∘↑ | Target@15∘↑ |
| --- | --- | --- | --- |
| no look (Ours) | 47.92 ± 2.91 | 38.18 ± 1.94 | 34.49 ± 1.96 |
| pred. gaze (Ours) | 52.65 ± 2.25¯ | 64.32 ± 0.94¯ | 85.49 ± 0.41 |
| GT person (Ours) | 54.55 ± 2.69 | 86.59 ± 0.94 | 79.46 ± 0.00¯ |

表中预测注视的到达率（SR）为 52.65%，高于无注视的 47.92%，真值行人进一步升至 54.55%。说话人朝向从 38.18% 升至 64.32%，提升 26.14 个百分点，真值达 86.59%。请求方向命中在预测下为 85.49%，高于真值下的 79.46%，原文解释为眼注视射线比完整人体方位更接近初始前向，因而更易在有限转速下命中。目标命中主要由确定性转向决定，不能单独证明轨迹优劣，需结合到达率与说话人朝向一起阅读。

#### 感知迁移训练增益与实时开销

感知消融显示整帧特征从真实到仿真下降 2.77 个百分点，而实体令牌仅下降 0.29 个百分点，加入音频后在真实与仿真上分别达到 48.89% 与 46.59%。训练消融显示难例微调增加 4.31 个百分点，真实到仿真后训练增加 8.28 个百分点，安全兜底再增加 4.16 个百分点，累计增加 16.75 个百分点。下图展示这一逐步提升，横轴向右为优，前两组各含真实与仿真两条，后两组为仿真并升至 59.03%。

下图为训练消融柱状图，纵轴为阶段，横轴为到达率（SR）百分比，箭头向上表示越高越好。阅读时先对比同组内真实与仿真差距，再纵向对比阶段增益。

[![原论文 Figure 5：Training ablation on Nymeria Unseen. Sequentially adding hard-sample fine-tuning, real-to-sim…](https://arxiv.org/html/2612.06297v1/training_stages_col.svg)](https://arxiv.org/html/2612.06297v1/training_stages_col.svg)

*论文图 5：三阶段训练与安全兜底逐步提升到达率的柱状对比（原论文 Figure 5）。*

像素显示预训练两条最低，难例微调后两条整体右移，后训练单条升至 54.87%，叠加安全兜底后升至 59.03%。仿真单条在后两阶段超过前两阶段的真实条，说明后训练与兜底对闭环到达的贡献大于域差距本身。所有柱均未超过 60%，提示狭窄杂乱场景仍有失效空间。

开销在单张 H100 上按模块隔离测量，视觉主干按每帧计，令牌、交互与动作按窗口计。视觉主干缓存前 19 帧特征并刚性变换三维点，音频缓存前 8 秒特征并流式送入最近 2 秒。下表为各模块的平均延迟与峰值显存，合计可判断是否满足 0.5 秒反应窗与机载内存预算。

| Component | Mean Latency | Peak Alloc. Mem |
| --- | --- | --- |
| Visual feature extraction | 77.90 ms / frame | 8.69 GiB |
| Visual tokenizer | 4.45 ms | 0.14 GiB |
| Interaction module | 97.58 ms | 3.73 GiB |
| Conditional action module | 450.00 ms | 0.27 GiB |

表中视觉特征提取为 77.90 ms 每帧，视觉令牌为 4.45 ms，交互模块为 97.58 ms，动作模块为 450.00 ms 每 2.0 秒轨迹。令牌与交互合计约 102 ms，落在 0.5 秒注视窗内，动作 0.45 秒约为其 2 秒执行时长的 4 倍以上。学习部分合计约 0.41 GiB，叠加冻结基础模型后约 12.83 GiB，落在 16 GiB 与 32 GiB 机载模块的标称容量内。原文未给出端到端吞吐与多机部署功耗，表中为隔离测量而非全流程并发。

需要指出并非所有对比都由默认模型胜出。在无注视长程上本文方法 53.47% 与 SocialNav-Map 52.89% 相差 0.58 个百分点，落在种子与调度方差内，不能视为决定性领先。在附录奖励消融中，结合人体与注视奖励的变体在真值行人下达 56.63%，略高于默认的 54.55%，但需仿真器特权状态，默认仍采用无标注的纯导航奖励。严格无碰撞到达率比到达率低约 46 次静态接触，说明静态剐蹭仍是主要失效之一。

### 结论成立的边界与部署前必须核对的前提

结论成立依赖三处前提。第一，坐席会话与移动活动来自不相交数据集，缺少移动中对话的统一标注，交互模块在 RL-R CHAT 上训练后零样本迁移到 Nymeria，跨域说话人与混响未经联合优化。第二，仿真用静态音频回放与有限外观预设，视觉渲染与空间音频仍有差距，后训练只覆盖短程难例。第三，评测用刚性头假设与 0.25 rad 每步的转向限制，未验证带云台头的机器人与更长时域的连续对话。

部署时需同时满足感知、控制与安全 3 条。感知需 10 Hz 视觉与 4 Hz 音频的缓存与流式能力，交互需在 0.5 秒内完成注视预测，控制需离散步长与 30 Hz 安全检查。安全上原文用接触惩罚后训练、有界步长与因果深度兜底，仍要求平衡控制器、LiDAR 急停与人工监督。隐私上要求本地运行、滚动缓存不存原始流、佩戴者与旁观者知情同意与面部语音脱敏，儿童与行动不便者的避让需额外验证。

复现需核对三件事。数据上需 Nymeria-Plus 的 423,827 个预训练窗口与 1,458 个难例、RL-R CHAT 的会话音频与眼动、11 个 Matterport3D 场景的 283 个零样本片段。训练上需按 200 轮预训练、难例微调选优、5,000 步组相对优化的顺序执行，冻结视觉与语音基础模型。原文给出项目网页地址并附补充视频与真实采集的仿真演示构造方法，但正文与附录未说明代码与权重的公开方式，系统不能视为可直接运行。

选型上，若任务无主动说话人，实体令牌加安全兜底已能提升到达率。若需限时注视，务必启用注视条件化轨迹而非仅在无条件策略上外加转向，否则长程到达率会大幅下降。试听与试看建议对照项目页补充视频，重点观察说话人切换时预测注视是否早于头部转动，以及狭窄段绕行是否平稳，不以主观听感替代表格中的到达率与朝向命中率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：后置立体声 16 kHz 输入，10.0 秒历史按 4 Hz 切分为 40 步，每步 513 维方位距离与置信度，融合后为 192 维音文令牌，注视预测覆盖加 0.25 秒与加 0.50 秒，反应窗口不大于 0.5 秒，感知按 10 Hz 运行，动作按 10 Hz 输出 2.0 秒轨迹。
- **训练与评测数据**：视觉与动作在 Nymeria-Plus 上训练，含 429,111 个编码器窗口与 423,827 个预训练窗口，难例 1,458 个训练加 183 个验证加 126 个测试，评测用 429 个片段跨 42 个未见场景，音频与交互在 RL-R CHAT 上训练，评测用 59,843 个窗口跨 16 个未见会话，零样本导航用 283 个片段跨 11 个场景。
- **算力与训练耗时**：监督阶段在 8 卡上以 BF16 精度训练，强化后训练执行 5,000 次更新，每次每片段采样 8 条轨迹，推理延迟在单张 NVIDIA H100 80 GiB 上隔离测量，峰值显存可对照 16 GiB 与 32 GiB 机载模块容量。
- **核心超参数与配置**：优化器为 AdamW，视觉编码器批量 1,024 学习率 2×10-4，音频分支批量 512 学习率 10-5 至 3×10-4，交互模块批量 512 学习率 3×10-4 至 3×10-5，动作预训练批量 1,024 学习率 5×10-6 至 10-6，难例微调批量 64，强化学习率 1×10-5，散度权重 0.02，动作模型约 62.21 M 参数。
- **推理速度与部署开销**：视觉主干约 12.8 FPS，视觉令牌 4.45 ms，交互模块 97.58 ms，两者合计约 102 ms，动作模块 0.45 秒输出 2.0 秒轨迹，学习部分约 0.41 GiB，叠加冻结基础模型后约 12.83 GiB。
- **开源产物与协议状态**：原文给出项目网页地址并说明补充视频与真实采集仿真演示的构造方法，正文与附录未说明代码权重数据的公开方式与许可，系统不能视为可直接运行，附录覆盖网络配置训练超参评测协议与失效分析。
- **附录与补充材料要点**：附录给出补充视频与真实采集演示的配准与动画方法，模块速率与网络配置表，难例筛选与机器人控制细节，真实到仿真场景装配验证流程，严格到达率定义与奖励消融外观消融运行时表，杂乱导航与多人注视的可视化，以及隐私与安全的社会风险说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.06297v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：有注视下RoboLINE回落仅+0.06至-1.39，显著优于基线-6.66至-16.96且SR与SPL双最优。

- 核心优势：去除空间音频使主动说话人F1从67.04%降至10.35%，直接证实音频线索必要性。

- 核心优势：跨Nymeria429回合未见、RL-R CHAT59843窗口与Social-MP3D零样本三基准泛化验证。

- 主要短板：坐姿对话与移动活动数据集分离缺乏统一移动对话标注，仿真采用静态音频重放限制长视距训练。

- 主要短板：端到端音频驱动导航仅在66个活跃语音回合无安全回退条件下评测，样本有限且仍依赖深度回退。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
