---
title: "CARLAcoustics: An Open-Source, Modular Approach to Dynamic Acoustic Generation for the CARLA Simulator"
date: 2026-12-11
draft: false
tags: [空间音频生成, 信号处理, 人类参与评测, 开源工具]
categories: [论文速递]
description: "针对 CARLA 原生缺声导致的视野外危险漏检与速度感知缺失，CARLAcoustics 以零分叉 Python 与 OpenAL 客户端从标准遥测重建燃油电驱轮胎风噪与两级座舱衰减，在 50 车同机下主循环中位 5.13 ms 且 95 分位 6.91 ms，52 人探索性研究显示有声危险识别与速度估计上移，但单车标定、固定顺序与未批量轮询限制了推广。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14923"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "CARLAcoustics 为 CARLA 补上可复现的车辆与环境声"
paper_digest_original_title: "CARLAcoustics: An Open-Source, Modular Approach to Dynamic Acoustic Generation for the CARLA Simulator"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14923v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14923v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14923v1.pdf"
paper_digest_primary_task: "空间音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.spatial-audio-generation","label":"空间音频生成"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"artifact","id":"artifact.open-source-tool","label":"开源工具"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对 CARLA 原生缺声导致的视野外危险漏检与速度感知缺失，CARLAcoustics 以零分叉 Python 与 OpenAL 客户端从标准遥测重建燃油电驱轮胎风噪与两级座舱衰减，在 50 车同机下主循环中位 5.13 ms 且 95 分位 6.91 ms，52 人探索性研究显示有声危险识别与速度估计上移，但单车标定、固定顺序与未批量轮询限制了推广。"
paper_digest_reader_sections: [{"heading":"CARLA 为何长期静默与驾驶仿真对声音线索的刚性需求","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦客户端架构与双阶段执行，从遥测流到空间化混音","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"运动遥测到增益与音高的分层映射，燃油电驱轮胎与风噪","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"座舱两级滤波、重采样次序与空间通道预算","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"声源保真、座舱标定与同机运行的三层技术验证","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"探索性在线感知的可行性信号、前后混淆与速度偏移","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件、复现核对与工程选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Patrick Rebling"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lino Merz"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Philipp Nenninger"},{"affiliations":["Institute of Energy Efficient Mobility","Karlsruhe University of Applied Sciences"],"name":"Reiner Kriesten"}]
paper_digest_abstract_sha256: "e53ae32e14c2772084838022c1eae64ea1824eee0416fda9df882afb0c9a7e7d"
paper_digest_sidecars: {"citation.bib":{"sha256":"79fcbca4527c25b79c4da1b640423932908ca14faa3636524f58905d91af1305","url":"/audio-research-portal/client/papers/2026-12-11/2612-14923/citation.bib"},"citation.json":{"sha256":"587d8dce20f61f7f842d5da0fb13b896ac47d1ac0896fab02db143318e321020","url":"/audio-research-portal/client/papers/2026-12-11/2612-14923/citation.json"},"citation.ris":{"sha256":"0a38e0c636a04c7b33d8297ef8df42addebf1d9555a47d0ff25b51959f815511","url":"/audio-research-portal/client/papers/2026-12-11/2612-14923/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e6678084a836f9e822237a3c927e077e35a1afc312388ec473fa59fbf4e2b04d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14923/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fe71a4f6639df24e1727c4e6a38f13bd83c5256dd345a6e8fd3e11be14bcf348"
paper_digest_api_reader_plan_sha256: "d4ff72fbab58faa1e7e06b7d753d0174ff70b985171b213a477b3da4df3145d0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "300c69c451f58743f777554a15021a4fb8fa1d1952efd87b58f57b630e781c47"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "762f8fb1cd0fc0199d9f216914debd3e965bffbba2313a0cf55d11a966d1d466"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cc19465b5477f21939a2fd82730319e5514a8f5c7ec1303213798155873494d4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9ac1887b3e528261a63bf51f8c48d3d6faeb8a8fc0f87533605051e37cdbe6fc"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 CARLAcoustics 为 CARLA 补上可复现的车辆与环境声

> 英文题目：*[CARLAcoustics: An Open-Source, Modular Approach to Dynamic Acoustic Generation for the CARLA Simulator](https://arxiv.org/abs/2612.14923v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Patrick Rebling：机构信息未能在本次解析中与作者逐人可靠绑定
- Lino Merz：机构信息未能在本次解析中与作者逐人可靠绑定
- Philipp Nenninger：机构信息未能在本次解析中与作者逐人可靠绑定
- Reiner Kriesten：Institute of Energy Efficient Mobility；Karlsruhe University of Applied Sciences

## 📌 核心摘要

**问题与瓶颈：** 原生 CARLA 模拟器缺少车辆与交通声学管线，研究者只能静默运行客户端视图或维护定制 C++ 引擎分叉。输入是经 Python 应用程序编程接口 (application programming interface, API) 获取的车辆状态向量与变换矩阵，期望输出是随车速、油门与相对几何连续变化的空间化座舱与交通声景。现有主流路线在物理与工程上存在根本矛盾，服务端分叉虽能访问几何与混音图却带来版本升级负担，而操作系统环回截获缺乏仿真节拍同步。缺失的发动机、轮胎、风噪、汽笛多普勒与语义环境提示还会导致视野外危险漏检与持续性速度低估。

**核心思路与方法架构：** 与需修改 Unreal 引擎源码的服务端方案相比，本文增量是保留标准 CARLA 0.9.16 发行版不变，在外部 Python 客户端中用开放音频库 (Open Audio Library, OpenAL) 重建全部声源与空间化。车辆纵向速度 v 经车轮周长与总传动比换算为轴转速 n，再经 \(f_i = i \cdot n / 60\) 与功率律增益音高曲线驱动 2000 min-1 基准录音的变速重采样，轮胎与风噪分别按压缩指数与线性超速斜坡叠加，汽笛多普勒交由 OpenAL 原生计算而碰撞按脉冲分级触发。左手系 CARLA 坐标经正交矩阵映射为右手系 OpenAL 坐标，听者与声源状态以三维位置速度与朝向向量维护，10 辆车空间上限与 80 m 渲染半径和 100 m 遥测半径共同界定混音规模。座舱空气声衰减在离线阶段以 100 Hz 高架与 45 Hz 峰值两节双二阶滤波预处理，运行时仅做句柄重绑而无磁盘与滤波开销，第三人称追踪、第一人称座舱与自由旁观三种模式切换不同素材池。

**关键实验与核心代价：** 在单车静态扫频校准中，100 Hz–16 kHz 频段两节滤波均方根误差 (root mean square error, RMSE) 为 3.52 dB，与单高架级并列，而增加 45 Hz 峰值级使 40 Hz–16 kHz 误差从 4.65 dB 降为 4.08 dB，低于一阶与二阶低通基线的 10.14 dB 与 19.21 dB。在 Town10HD_Opt 共机基准测试中，生成 50 辆车时音频主循环中位执行时间为 5.13 ms、95 分位为 6.91 ms（软件步执行时间，非端到端音频延迟），但后台遥测中位耗时达 58.19 ms，对应 14.2 Hz 状态刷新，低于标称 100 Hz。在 N = 52 在线多媒体感知中，救护车视野外识别从静默 1.9 % (1/52) 升至有声 98.1 % (51/52)，高出 96.2 个百分点，纯音频左右侧定位达 78.8 % 与 73.1 %，均高于 50 % 机会水平。同一 100–110 km/h 高速片段速度估计中位误差从 -2 档移至 0 档，均值上移 +1.96 档，但绝对误差改善未达稳健显著，置换检验 p = 0.0531，且 44.2 % 选择高于目标档，提示响度压缩存在过推代价。主要代价是冷启动构造需 13.8 s–15.8 s，常驻内存 918 MB–924 MB，N = 50 时 1-5 % 音频步超过 10 ms 且共机帧率较基线下降 11.7 %。

**适用边界与深读导览：** 上述结论仅在 Windows 11 与 CARLA 0.9.16、单车单入射角座舱参考、静态通用头相关传输函数 (head-related transfer function, HRTF) 无头动跟踪、预录双声道片段与固定先静默后有声顺序下成立，未覆盖交互驾驶行为评测、Linux 实测、几何遮挡衍射与结构传播雨滴撞击建模。公开仓库以 50 个响度归一化开放许可素材替代原研究刺激，研究用原始剪辑与扫频录音未公开，可听演示仅作功能对照。值得深读的线索是离线滤波先于变速重采样引起的中低频漂移、非批量远程过程调用 (remote procedure call, RPC) 轮询瓶颈与前后向混淆不对称，三者分别决定音色保真、密集交通可扩展性与空间感知上限。

## 🔗 开源与复现资源

- 论文所列链接：<https://git.ieem-ka.de/simulator-environments/carlaverse/carlacoustics> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### CARLA 为何长期静默与驾驶仿真对声音线索的刚性需求

开放源 CARLA 仿真器已成为自动驾驶与人机回路研究的主流平台，其视觉渲染与动力学相对成熟，但原生发行版不提供车辆或交通声学管线，也不暴露客户端音频接口。社区对内置声学支持的诉求已持续多年，研究者只能在静默客户端视图下运行，或维护基于虚幻引擎服务器的定制 C++ 分叉，并在每次仿真器升级时承担合并成本。这种缺席直接削弱了驾驶任务的信息闭环。

人类驾驶高度依赖听觉补偿视觉局限。人类水平视野约 200 °，而桌面式仿真进一步收窄可视范围，摄像头与人眼均受视线遮挡约束。喇叭、紧急警笛、轮胎噪声与接近动力总成能够提示视野外或遮挡后方的危险。在座舱内，发动机、轮胎与风噪提供连续速度反馈，当这些线索缺失或被衰减时，仿真器中的速度估计系统性偏低，速度控制一致性下降，高速度目标任务尤为明显。固定基座的视觉与前庭冲突已存在，时间连贯的车辆声景有助于维持存在感与自我运动感知。

为理解需要合成的物理对象，先将车辆声环境分解为五个可独立调制的发射域，下表概括其频段、速度律与可实时化的合成思路。

| Source Category | Dominant Spectrum | Operational Scaling Laws | Literature Synthesis Approaches |
| --- | --- | --- | --- |
| ICE Powertrain | 20 Hz–2 kHz | Harmonic engine orders fi=i⋅n60; Rotational speed scaling (Pac∝nk, k≈3–4) with load-dependent offset | Granular/wavetable synthesis with dynamic load-dependent pitch and gain modulation |
| Tire-Road (TPIN) | 400 Hz–4 kHz | Radiated level Ltire(v)=Ltire(v0)+10alog10(v/v0) with a≈3–4; Dominant above 30–50 km/h | Multi-band filtered pink noise cross-faded with speed-modulated granular surface loops |
| Aeroacoustics | 100 Hz–3 kHz | Quadrupole acoustic power ∝v8; Surface dipole power ∝v6 (dominates at M≪1) | Velocity-modulated amplitude gain stages (∝v3, power ∝v6) driving IIR (IIR) filter networks |

该分解的工程意义在于将曲轴转动、滚动接触与湍流分离，各自由轻量运动学变量驱动，避免对燃烧室热力学或有限元振动求解。内燃机以点火阶次与转速幂律为主，电动以槽谐波与逆变器边带为主，轮胎在约 30–50 km/h 以上超越动力总成成为主导，气动以表面偶极子为主，警笛则叠加三维多普勒频移。这一划分直接对应后文分层合成器的输入选择。

既有声学方案分属不同问题。商用平台深度绑定整车噪声振动生态或专用求解器，许可与集成成本高。开源侧，DReyeVR 与 CARMEn 采用服务器端引擎修改，前者锁定旧版 CARLA 0.9.13 并提供基础自车声音，后者引入 Steam Audio 实现多智能体声景，但均需维护定制构建。另一路线截获宿主音频做警笛分类，其操作系统回路引入同步与部署依赖。几何声学与波声学后端提供遮挡与衍射，但需要场景预处理或较高运行时开销。本文聚焦的缺口不是缺少音频软件，而是缺少与标准遥测兼容的零分叉客户端集成。

为此，CARLAcoustics 选择解耦客户端重建路线，在外部 Python 进程中依据标准客户端遥测合成与空间化自车、多智能体交通与语义环境声，仅使用 OpenAL 实现距离衰减、定位与多普勒，不修改仿真器核心。评价组织为三层，先验证声源生成，再标定座舱传递，最后刻画同机运行扩展性，人类多媒体感知则以探索性在线研究单独评估。后续章节沿这一顺序展开，并明确每处近似的适用边界。

### 解耦客户端架构与双阶段执行，从遥测流到空间化混音

框架作为连接 CARLA 服务器的独立客户端运行，与视觉渲染与其他客户端解耦。在 CARLAverse 等多仿真器生态中，不同参与者工作站可各自合成局部空间音频，而无需改动未修改的服务器。实现基于 Microsoft Windows 10/11 与 CARLA 0.9.16 验证，依赖的 Python、OpenAL Soft、SciPy 与 FFmpeg 具备跨平台条件，但原生 Linux 执行尚未在此工作内做基准测试。

#### 初始化与更新循环

下图展示系统总体结构，左侧为服务器与多个客户端，中间为声音数据库与初始化，右侧为更新循环驱动的 4 路声音族与环绕声输出，阅读时可先把握初始化一次完成与每步调制持续进行的区别。

[![原论文 Fig. 1：CARLAcoustics System Architecture.](https://arxiv.org/html/2612.14923v1/concept_overall.svg)](https://arxiv.org/html/2612.14923v1/concept_overall.svg)

*论文图 1：解耦客户端总体结构，声音库初始化与遥测语义驱动的更新循环汇合至空间化输出（原论文 Fig. 1）。*

图后结构为初始化一次完成资产装载与静态参数缓存，动态循环持续调制。初始化从声学库装载自车、交通与环境模块，并在发现参与者时缓存轮胎半径与传动比，避免每帧重复查询。动态更新以默认 100 Hz 或外部仿真节拍步进，将速度、油门与挡位映射为转速与声学负载，对交通按相对位置做距离剔除与原生多普勒计算，同时依据语义地图网格触发区域环境声。所有信号经空间化后实时渲染，为态势感知提供方向线索。

监听器绑定 3 种离散观察视角。模式 0 为第三人称跟随视角，监听器附着于自车后方外部相机并使用未滤波外部资产池。模式 1 为第一人称座舱内部，监听器位于驾驶员头部位置，激活座舱内部资产池与立体声非空间化自车层。模式 2 为自由旁观者，监听器附着于独立旁观相机并使用外部池。切换视角时仅在常驻内存中重绑轻量声源句柄，不触发离线滤波或磁盘输入。

#### 坐标变换与空间状态

CARLA 采用左手坐标系，而 OpenAL 采用右手坐标系，必须一致变换位置、速度与朝向向量，否则前方声源会落入错误半球。以下矩阵给出从 CARLA 坐标到 OpenAL 坐标的正交基变换。

\[\begin{bmatrix}x_{\text{AL}}\\ y_{\text{AL}}\\ z_{\text{AL}}\end{bmatrix}=\begin{bmatrix}0&1&0\\ 0&0&1\\ -1&0&0\end{bmatrix}\begin{bmatrix}x_{\text{C}}\\ y_{\text{C}}\\ z_{\text{C}}\end{bmatrix}=\begin{bmatrix}y_{\text{C}}\\ z_{\text{C}}\\ -x_{\text{C}}\end{bmatrix}.\]

该式的物理直觉是轴重排而非缩放，欧氏距离与视线径向投影保持不变，因而多普勒速度投影不受影响。极端取值上，任意绕轴旋转仍保持正交，自动化单元测试覆盖主要方向与三维旋转。若变换缺失或符号颠倒，左右与前后定位将系统性镜像，但后文纯音频前后混淆并非由此引起，实验时变换已处于激活状态。

空间状态以元组表示，监听器包含位置、速度、前向与上向单位向量，每个单声道点声源包含位置与速度。子部件发射器先叠加局部底盘偏置再变换到世界空间，城市与区域面声源则以立体声非空间化播放。逆距离钳制将欧氏距离钳制在参考距离与最大距离之间，本文将最大距离保持为浮点最大值，而在 100 m 数据半径与 80 m 渲染半径内主动剔除，使上钳制永不生效。后台轮询以目标周期 10 ms 节流，线程让渡与补偿 pacing 保证高负载下仍可让出执行。

### 运动遥测到增益与音高的分层映射，燃油电驱轮胎与风噪

#### 曲轴转速重建与燃油调制

标准 CARLA 车辆控制结构暴露额定最大转速而非实时轴转速，逐参与者查询动力总成遥测会增加远程调用延迟并破坏对 0.9.16 之前版本的兼容。框架因此依据车轮半径、挡位传动比与主减速比运动学重建曲轴转速，假设零纵向滑移与刚性连接，不模拟液力变矩器或离合器滑摩。换挡时转速呈现锯齿形，加速段上升后突降，制动降挡段反向跳变。

\[\begin{aligned} \displaystyle C_{\text{w}} \displaystyle=2\pi r_{\text{w}},\qquad n_{\text{w}}=\frac{v}{C_{\text{w}}},\qquad i_{\text{tot}}=i_{\text{g}}\cdot i_{0}, \\ \displaystyle n \displaystyle=60\,n_{\text{w}}\,i_{\text{tot}}=\frac{60\cdot v}{2\pi r_{\text{w}}}\cdot i_{\text{g}}\cdot i_{0}\quad[\text{min}^{-1}]. \end{aligned}\]

该式的直觉是将线速度先换算为车轮转频，再乘以总传动比并换算为每分钟转数。车速为零或空挡时保持怠速下限以避免静音伪影，前进与倒挡均保持滚动层随速度变化。极端上，大传动比或小轮径会放大转速，若滑移显著则高估真实轴转速。输出的 \(n\) 直接驱动后文所有燃油与电驱层的增益与音高曲线，是整条合成链的上游变量。

燃油机同时调制谐波频率与响度，区分加速负载与收油拖滞两种参数组。四冲程第 \(i\) 阶点火频率与 \(n\) 成正比，声压级遵循相对参考转速的幂律，线性幅度因子为幂次的一半。为避免低转速掉线，采用带下限的幂律增益与线性音高曲线，并叠加视角偏置与全局下限。

\[\begin{aligned} \displaystyle G_{\text{c,raw}}(n) \displaystyle=\max\!\left(a_{\text{g}}\cdot\left(\frac{n}{b}\right)^{\gamma}+\delta_{\text{g}},\;G_{\text{c,min}}\right), \\ \displaystyle P_{\text{c}}(n) \displaystyle=\max\!\left(a_{\text{p}}\cdot\frac{n}{b_{\text{p}}}+\delta_{\text{p}},\;P_{\text{c,min}}\right), \end{aligned}\]

该式的物理意义是响度随转速非线性增长，音高随转速近似线性上移，\(G_{\text{c,min}}\) 与 \(P_{\text{c,min}}\) 保证怠速可闻。负载与拖滞通过不同指数、偏置与下限区分，油门阈值切换为瞬时切换而不做时间平滑。极端上，转速趋零时输出钳制于下限而非静音，转速很高时自车增益在 1.2 处预钳制以防削波。输出的 \(G\) 与 \(P\) 直接送入 OpenAL 缓冲的增益与重采样倍率，驱动听感上的加速感。

#### 分层默认与经验简化

下表汇总各音频层的输入单位、增益与音高映射、默认参数及钳制与状态，是复现调参的直接依据，阅读时注意视角偏置与干湿路面阈值的经验性质。

| Audio Layer | Inputs & Units | Default Configuration Parameters | Clamping, Smoothing & States |
| --- | --- | --- | --- |
| ICE Ego (load / overrun) | n [min−1], uth∈[0,1], gear g | Load: ag=1, b=2500 min−1, γ=1.1, δg=0, Gmin=0.5; ap=1, bp=2000 min−1, δp=0, Pmin=0.5. Overrun: δg=−0.4, δp=−0.3; ΔGin/out=−0.3/+0.6 | Instantaneous switch at uth>0 vs. 0 (no temporal slew); held at floor at standstill (v→0) or neutral (g=0); stereo unspatialized in cabin |
| Primary Rolling (tire tread pattern) | v [m/s] | v0=11.11 m/s (40 km/h), γ=1.3 (a=2.6 compressed); ΔG: −0.05 (ego in), +0.2 (ego out), +0.2+(0.9 s/m)v (traffic out) | Active for v>0 (forward & reverse), stopped at standstill; cabin biquad cascade in Mode 1 |
| Sirens, Horns & Crashes | 𝐩i,𝐯i [m,m/s], impulse I [N⋅s] | Siren: G=1, P=1 (0.75 s poll); Horn: G=1; Crash thresholds: 200,800,10k,15k,60k N⋅s (Idiv∈{4k,40k} N⋅s, G0∈{0,0.2,0.4}) | Sirens bypass Nmax=10 eviction inside Rdata=100 m; Gaussian crash pitch P∈[0.8,1.2] |

表后解释覆盖各层的取舍与代价。自车与交通燃油机共享形式但参数不同，交通侧指数更高以突出超车存在感。电驱采用纯速度简化，不含转矩与电流项，逆变器啸叫在 6,000 min-1 以上从 0 跳变至 0.55 而无交叉淡化，高速急加速可能听见台阶。主滚动层将经验对数速度关系压缩为指数 1.3 以兼顾低速可闻与高速不饱和，表面接触层依据 30% 潮湿阈值切换干湿资产，座舱内干态置零以避免重复计数。风噪以线性超速斜率近似理论三次方，警笛与碰撞则分别走原生多普勒与脉冲分级。

电驱连续嗡鸣在归一化资产上做单位增益调制，高频啸叫恒定单位音高。轮胎主层在 \(v\) 大于 0 时激活，音高上限 1.8。座舱风在 75 km/h 以上起振，外部在 30 km/h 起振，100 km/h 超速对应约 0.25 增益。环境天气风每 0.5 s 轮询一次，座舱内降低回放音高以模拟闷糊。警笛每 0.75 s 轮询并在 100 m 内免于最近 10 车淘汰，碰撞按 200 N·s 至 60 kN·s 分四档并叠加高斯随机音高以避免重复伪影。

### 座舱两级滤波、重采样次序与空间通道预算

#### 2 级座舱滤波与次序

座舱空气传播建模为轻量感知近似，离线以 2 级无限冲激响应资产调理实现，高架级转角 100 Hz、增益 -34 dB、斜率 0.7，叠加中心 45 Hz、增益 +4.5 dB、品质因数 2.0 的低频峰值均衡。该级联保留高频有限泄漏平台，而非无界低通的无限衰减。不合成雨滴敲击顶棚等结构撞击瞬态，这是后文雨声真实感下降的预告。

\[\textit{IL}(f)=20\log_{10}\left|\frac{p_{\text{ext}}(f)}{p_{\text{int}}(f)}\right|=-20\log_{10}\left|\frac{p_{\text{int}}(f)}{p_{\text{ext}}(f)}\right|\quad[\text{dB}].\]

该式的测量直觉是以外 0.8 m 处与驾驶员头位处复声压谱之比定义插入损失，单位为 dB。低频 80 Hz 以下接近 0 dB，高频 1 kHz 以上稳定在约 31–35 dB 平台，过渡段约 6–12 dB 每倍频程。极端上，若内外谱相等则损失为 0 dB，若座舱完全隔绝则趋大。输出的 \(IL(f)\) 作为标定目标，决定 2 级滤波器参数拟合的误差计算。

由于座舱滤波离线作用于基带资产，而 OpenAL 按播放倍率 \(p\) 做时域重采样，输出频率 \(f\) 实际来自滤波前 \(f/p\) 处，名义标定不再等于动态回放色彩。

\[H_{\text{effective}}(f;p)=H_{\text{cabin}}\!\left(\frac{f}{p}\right).\]

该式的机制直觉是频谱拉伸，倍率 2.0 时 100 Hz 转角表观移至 200 Hz，45 Hz 峰移至 90 Hz，倍率 0.5 时则下移至 50 Hz 与 22.5 Hz。1 kHz 以上高架进入平坦 -34 dB 渐近，漂移几乎不变。极端上，大倍率使过渡带系统性变亮，小倍率则变闷。下游影响是动态驾驶中音高越高座舱越透，未来可将滤波移至重采样下游的辅助效果器以实现音高不变着色。

#### 通道预算与视角池

空间通道预算决定多车场景的可扩展性，下图以自车为中心示意 10 车上限与内外半径的关系，阅读时注意红色圆仅为示意 50 m，默认渲染半径为 80 m，数据半径为 100 m。

[![原论文 Fig. 8：Spatial culling and priority channel allocation around the ego vehicle (#1, orange).](https://arxiv.org/html/2612.14923v1/audio-source-rendering.svg)](https://arxiv.org/html/2612.14923v1/audio-source-rendering.svg)

*论文图 8：自车为中心的空间剔除与 10 车优先级分配，内外半径与警笛免淘汰示意（原论文 Fig. 8）。*

图后机制为在渲染半径内按欧氏距离排序，仅最近 10 车发声，超出者静音但在数据半径内保留静态元数据。紧急车辆开警灯时警笛在整个 100 m 内免于淘汰。性能模式将每车 4 轮滚动与颠簸发射器合并为单底盘声源，并关闭逐帧车轮物理查询，大幅降低轮询负载。内外视角资产池在初始化时预置并载入共享内存，运行时切换仅重绑句柄，不做磁盘输入。

句柄记账需区分分配与同时播放。在 10 车上限与性能模式下，每车预分配约 10 个声源句柄覆盖连续层与事件槽，加上 10 个全局环境与座舱界面句柄，共 113–115 个分配句柄，关闭性能模式时增至 185–186 个。同时播放则低得多，稳态每运动车辆播放 3–4 个连续层，全局约 30–41 个车辆声加 1–3 个环境声，远低于 OpenAL Soft 默认 256 路混音上限。语义地图以 20×20 m 网格叠加点声源与面区域，前者具参考半径，后者按进入多边形触发。

### 声源保真、座舱标定与同机运行的三层技术验证

验证按管线分三层组织，先查声源重采样是否保持阶次比例，再查 2 级滤波对实测插入损失的拟合与基线差距，最后度量同机音频更新与遥测轮询随生成车辆数的变化。扩展测量、逐频带残差与诊断汇总于附录，测试基于预 SciPy 构建的 38 资产库，公开发布已替换为 50 个归一化开许可资产并改用进程内 SciPy 双二阶，稳态路径不变。

#### 发动机谐波按比例跟踪

标称自车环路由 2,000 RPM 稳态工作点录制，因此对比开源物理发动机合成器的实验属于实现验证而非独立动力计验证。在 1,000、1,500、2,000 与 2,500 RPM 四个 4.15 s 稳态段，全记录汉宁窗快速傅里叶变换以 0.24 Hz 分辨估计前五谐波峰的中位基频，1/3 倍频程 Welch 功率谱密度在 25 Hz–1 kHz 内计算相关。判据为内部音高线性度在 \(n/2000\) 的 2% 以内，包络一致性不低于 0.80。实测基频从 41.26 Hz 递增至 105.13 Hz，在 1,500 与 2,500 RPM 跟踪误差为 0.0–0.2%，在 1,000 RPM 为 -1.9%，均满足判据，与独立合成器捕获的 0.4–3.7% 偏差更小，谱相关处于 0.82–0.88 之间。代价是 1 kHz 以上高阶幅度在非标称转速偏离，因均匀时域重采样将固定进排气共振与阶次一起搬移，而非逐循环重算气动共振。

#### 座舱插入损失拟合与基线

单车单入射角标定采用固定外部扬声器回放 10 s 指数扫频，频率 20 Hz–20 kHz，车辆静置且门窗关闭，同一全向话筒先后记录车外 0.8 m 与驾驶员头位。经时延对齐后以 Welch 互谱估计传递函数，聚合为 29 个标准三分之一倍频程，100 Hz–16 kHz 相干均值 0.36，40 Hz 以下均值 0.09，高频估计对非平稳段敏感，故拟合误差仅表征与该单车参考的一致性，而非跨车泛化。

下图上方面板对比实测与仿真插入损失曲线及 34 dB 泄漏渐近，下方面板为残差与正负 3 dB 视觉参考带，阅读时先看低频凹陷、中频爬升与高频平台 3 段是否对齐，再看 400 Hz 与 5 kHz 等窄共振残差峰。

[![原论文 Fig. 12：Calibrated vs. measured cabin insertion loss \\textitIL(f) across 1/3-octave bands.](https://arxiv.org/html/2612.14923v1/lpf_transfer_function.svg)](https://arxiv.org/html/2612.14923v1/lpf_transfer_function.svg)

*论文图 12：实测与仿真座舱插入损失及残差，34 dB 泄漏平台与正负 3 dB 参考带（原论文 Fig. 12）。*

图后趋势为实测在 80 Hz 以下内外谱几乎重合，高频 1 kHz 以上保持约 30–34 dB 分离，扬声器在 10 kHz 附近滚降。仿真复现了展宽过渡与平坦高频分离，残差多数落在正负 3 dB 参考带附近，仅在低相干 25 Hz 频带与 40–80 Hz、400 Hz、5 kHz 等车身窄共振处偏大。双二阶以可忽略计算成本捕捉宽带包络，而有意不拟合窄车辆特异共振，正负 3 dB 带仅为视觉参考而非等效阈值。

下表在三个频段内对比无界低通、常数衰减与高架族的样本内均方根误差，列数与原表一致，重点看高架族是否显著优于低通，以及第二级峰值均衡的作用区间。

| Filter Model (Fitted on Same Sweep) | 0.1–16 kHz | 40 Hz–16 kHz | 25 Hz–16 kHz |
| --- | --- | --- | --- |
| Constant flat attenuator (IL=28.67 dB) | 4.54 | 10.41 | 10.92 |
| 1-stage SoX high-shelf (100 Hz, −34 dB, S=0.7) | 3.52 | 4.65 | 6.33 |
| 2-stage shelf + 45 Hz PEQ (Ours) | 3.52 | 4.08 | 6.04 |

表后关键对照为在主要 100 Hz–16 kHz 区间，一阶与二阶低通均方根误差分别为 10.14 dB 与 19.21 dB，常数衰减为 4.54 dB，而单级与双级高架均为 3.52 dB，显著更优。加入 45 Hz 峰值级后，40 Hz–16 kHz 误差从 4.65 dB 降至 4.08 dB，25 Hz–16 kHz 从 6.33 dB 降至 6.04 dB，改善集中于低频腔体而未改变主区间误差。常数基线在窄主区间尚可，但扩展到 40 Hz 后恶化至 10.41 dB，说明过渡带建模不可或缺。

滤波先于重采样的次序影响以解析双二阶在 44.1 kHz 采样率下评估，与 48 kHz 扫频反卷积在标称音高处逐频带差异至多 0.05 dB。在 1–16 kHz 高频平台，相对标称的均方根漂移至多 0.55 dB。在 100 Hz–1 kHz 过渡带，0.50–2.00 倍率引起至多 6.82 dB 漂移，100 Hz 处有效衰减从 24.73 dB 降至 5.92 dB，100 Hz–16 kHz 标定误差从 3.51 dB 升至滚动上限 1.80 倍率处的 4.82 dB 与 2.00 倍率处的 5.43 dB。标称扫频标定因此不能代表动态回放，未来可将滤波移至重采样下游。

#### 同机运行扩展性与轮询瓶颈

下图左为稳态迭代耗时随生成车辆数的对数纵轴变化，含性能模式开关的轮询与主循环更新及 10 ms 预算线，右为服务器帧率与分配句柄数，阅读时区分音频执行与后台轮询两条曲线及 10 车饱和拐点。

[![原论文 Fig. 13：Live co-hosted runtime characterization across spawned traffic vehicles N on mobile workstation…](https://arxiv.org/html/2612.14923v1/runtime_scaling.svg)](https://arxiv.org/html/2612.14923v1/runtime_scaling.svg)

*论文图 13：随生成车辆数变化的迭代耗时与服务器帧率，10 ms 预算与 10 车上限拐点（原论文 Fig. 13）。*

图后对比为主循环音频更新随可闻子集增大而上升，在 10 车空间上限饱和后趋平。性能模式开时中位步耗从 N = 10 的 1.50 ms 升至 N = 20–50 的 3.99–5.15 ms，95 分位至多 6.91 ms，N 不大于 10 时无超 10 ms 步，N = 20 与 30 合规高于 99%，N = 50 至少 95% 合规，99 分位 15.10 ms。关闭性能模式仅增加中位 0.38–1.08 ms，说明其主要作用在轮询而非音频循环。轮询在 N = 50 仍需中位 58.19 ms，即 14.2 Hz 状态刷新，关闭时恶化至 498.94 ms 即 2.0 Hz，因每参与者独立远程调用未批量读取快照。

下表列出同机基准随生成车辆数变化的分配句柄、音频步耗、超预算比例、轮询耗时与服务器帧率，列数遵循原表，重点核对音频执行与轮询瓶颈的分离及帧率影响。

| N | In 100 m | Alloc. | Audio Step Med (IQR) / p95 | Steps | Poll On Med / p95 | Poll Off | Poll | Client CPU / | CARLA FPS | Δ FPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Veh. | Radius | Handles | [ms] | >10 ms | [ms] | Med [ms] | Speedup | RAM [MB] | Base / On / Off | On [%] |
| 0 | 0.0 | 0.0 | 0.11 (0.05) / 0.30 | 0 % | 0.11 / 0.28 | 0.12 | 1.1× | 1.5% / 918 | 202.2 / 199.7 / 190.5 | −1.2 % |
| 1 | 1.0 | 21.0 | 0.44 (0.26) / 0.96 | 0 % | 0.19 / 0.40 | 5.15 | 27.0× | 1.6% / 918 | 194.5 / 186.1 / 192.6 | −4.4 % |
| 5 | 5.0 | 31.0 | 0.89 (0.45) / 1.66 | 0 % | 0.28 / 0.53 | 15.55 | 55.9× | 1.9% / 919 | 191.9 / 189.3 / 192.7 | −1.3 % |
| 10 | 8.0 | 46.8 | 1.50 (0.56) / 2.51 | 0 % | 0.44 / 0.74 | 34.20 | 77.6× | 2.6% / 921 | 183.1 / 183.3 / 178.8 | +0.1 % |
| 20 | 18.7 | 113.0 | 3.99 (0.88) / 5.43 | < 1 % | 14.01 / 19.66 | 110.67 | 7.9× | 4.1% / 920 | 165.7 / 167.2 / 163.4 | +0.9 % |
| 30 | 24.6 | 115.0 | 5.15 (1.12) / 6.91 | < 1 % | 24.05 / 30.77 | 218.76 | 9.1× | 4.2% / 920 | 152.2 / 144.8 / 137.8 | −4.9 % |
| 50 | 36.9 | 114.0 | 5.13 (1.21) / 6.91 | 1–5 % | 58.19 / 79.21 | 498.94 | 8.6× | 3.8% / 923 | 99.8 / 88.1 / 91.0 | −11.7 % |

表后反常点为分配句柄在 N 不小于 20 时稳定于 114.0–115.0 个，含 10 个全局句柄，实际生成 50 车时 100 m 内平均仅 36.9 车，渲染仍受 10 车上限约束。客户端占用 1.5–4.2% 系统 CPU 与 918–923 MB 内存，监听器回调中位 68.0–93.3 μs。服务器帧率在 N 不大于 20 时与静音基线差异为 -4.4% 至 +0.9%，N = 30 下降 4.9%，N = 50 从 99.8 FPS 降至 88.1 FPS 即 -11.7%。性能模式显著提升轮询新鲜度但未稳定提升帧率，部分密度关闭时帧率略高而查询频率更低，自由异步交通的逐轮波动限制严格因果归因，所有时序表征软件执行而非端到端声学延迟。

### 探索性在线感知的可行性信号、前后混淆与速度偏移

感知部分采用预录 1920×1080 与双通道 48 kHz 音频刺激，被试在自有设备上观看而非交互驾驶，评估四项任务。52 名成人完成 10–15 min 匿名问卷，男性 35 名，女性 17 名，51 名持有效驾照，50 个有效年龄均值 35.1 岁，标准差 13.6 岁。耳机 29 名，扬声器 23 名，两组回放同一双耳渲染。8 个任务级结果构成 Holm–Bonferroni 主族，硬件与经验对比为探索性。

#### 危险识别与定位不对称

视野外危险识别在音频使能呈现下高于先呈现的静默呈现。救护车场景正确率从 1.9% 升至 98.1%，提升 96.2 个百分点，卡车超车从 15.4% 升至 59.6%，提升 44.2 个百分点。差异提示可听线索在受限视觉下的显著性，但静默基线与固定先静默顺序无法分离空间化与多普勒贡献与单声道告警或任务熟悉度，须按方法局限理解。

下表汇总 8 个主要感知结果的检验方法与统计量、基线、观测、效应量、原始显著性与校正后显著性，完整保留原表全部行列，阅读时区分符号误差上移与绝对误差改善的不同结论，并注意速度绝对误差的敏感性检查。

| Task / Outcome | Test & Counts / Ties | Baseline | Audio / Obs. | Effect Size & 95 % CI | Stat. | praw | pHolm |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S01 Ambulance detection | McNemar (1,50,0,1) | 1.9 % (1/52) | 98.1 % (51/52) | +96.2 pp [+84.7,+98.4] | χcc2=48.02 | 1.78×10−15 | 1.42×10−14 |
| S03 Truck overtake | McNemar (20,24,1,7) | 15.4 % (8/52) | 59.6 % (31/52) | +44.2 pp [+28.4,+56.9] | χcc2=19.36 | 1.55×10−6 | 7.75×10−6 |
| O1 Left side (audio) | Binomial (52 vs. 50 %) | 50.0 % | 78.8 % (41/52) | Wilson [66.0%,87.8%] | k=41 | 3.59×10−5 | 1.44×10−4 |
| O2 Right side (audio) | Binomial (52 vs. 50 %) | 50.0 % | 73.1 % (38/52) | Wilson [59.7%,83.2%] | k=38 | 0.0012 | 0.0024 |
| Cabin Wind (In−Out) | Wilcoxon (n≠0=31, 21 ties) | 2.46 ± 1.04 | 3.12 ± 0.98 | Δ=+0.65 [+0.37,+0.93], rrb=0.79 | W=52.5 | 7.13×10−5 | 2.14×10−4 |
| Cabin Rain (In−Out) | Wilcoxon (n≠0=31, 21 ties) | 4.04 ± 0.68 | 3.31 ± 0.96 | Δ=−0.73 [−0.96,−0.50], rrb=−0.95 | W=12.5 | 9.79×10−7 | 5.88×10−6 |
| Speed signed error | Wilcoxon (n≠0=42, 10 ties) | −1.46 (med −2) | +0.50 (med 0) | Δ=+1.96 [+1.54,+2.38], rrb=0.96 | W=17.0 | 7.25×10−9 | 5.07×10−8 |
| Speed absolute error | Wilcoxon (n≠0=36, 16 ties) | 2.08 ± 1.43 | 1.58 ± 1.39 | Δ=−0.50 [−0.97,−0.03], rrb=−0.35 | W=216.0 | 0.0374 | 0.0374 |

表后聚焦为左右侧识别在左侧超车达 78.8%，右侧对向达 73.1%，均显著高于 50% 偶然水平。座舱切换使风真实感提升 0.65 分，雨真实感下降 0.73 分，反映空气滤波对风尚可而对雨不足。速度符号误差均值上移 1.96 个编码单位，中位从 -2 回到 0，但绝对误差从 2.08 降至 1.58 的改善在 tie 校正 Wilcoxon 下为 0.0374，而在精确符号翻转置换下为 0.0531，精确命中从 21.2% 升至 34.6% 未达显著，且 44.2% 在有声时超选目标以上，表明响度标定可推高判断而非稳定提升精度。

纯音频横向与纵向定位呈现不对称。精确机动分类在左侧超车为 50.0%，右侧对向仅 23.1%，其中 38.5% 将对向误判为右侧超车。条件于选对侧别与方向后，纵向准确率在左侧为 81.2%，右侧为 37.5%。两片段联合看，36 名两片段均选方向者中 13 名两向全对，仅 2 名两向全反，仍能区分轨迹方向。右手坐标变换实验时已激活，故不对称非坐标反转所致，可能与静态通用头部相关传输函数在无头动与无视觉锚定下的前后混淆及右侧行车先验有关，但双片段设计无法分离频谱差异。

#### 真实感与速度偏移

14 项真实感参与者均值 3.22 分，中位 3.18 分，双音警笛与外部雨最高，外部风强度与阵风最低，中位 2.0 分。耳机与扬声器总体真实感无显著差异。硬件分层显示右侧场景左右准确率耳机 89.7% 对扬声器 52.2%，差异显著，左侧场景 86.2% 对 69.6% 未达显著，右侧精确分类两组均约 23% 持续反转，12 名扬声器使用贴近的手机或平板扬声器，串扰可能是双耳线索退化的可能解释，但自选分组无法因果归因。碰撞响度 76.9% 评为偏安静，与视觉速度误差无单调关联。速度估计仅测试单一 100–110 km/h 高速片段，静默时中位低估 2 个编码单位，有声时回到目标，但 44.2% 超选提示未校准回放增益可越过真值，模拟赛车老手有声绝对误差更低仅为小样本未校正观察。

### 假设边界、未验证条件、复现核对与工程选型

#### 近似与评价边界

合成侧假设包括零滑移刚性传动、无转矩电流的纯速度电驱、压缩至 2.6 的轮胎斜率、线性风斜率与 30% 潮湿阈值、单声道点声源直达。传播侧无几何遮挡与衍射，不做波求解。座舱为 2 级空气滤波，不含结构雨滴瞬态。警笛免淘汰与碰撞分级阈值依据观测冲击标定，逆变器台阶无交叉淡化，油门负载切换无时间平滑。这些经验默认均暴露于配置文件，换资产需重调。

评价边界同样明确。标定为单车单入射角样本内拟合，低频相干低，高频估计敏感，不代表跨车泛化。运行基准为单次同机 Windows 11 移动工作站结果，异步交通存在 1–4% 轨迹与热波动，跨轮帧率对比需谨慎。感知为固定顺序在线研究，无转向、制动、注视与生理指标，单速度 100–110 km/h，未控回放声压与平衡，未设单声道与滤波关闭消融，故不能推广至闭环驾驶行为、沉浸或仿真有效性。

#### 复现核对与选型

论文自述 MIT 许可框架、配置文件、单元测试与 50 个响度归一化开许可演示资产并给出仓库地址，第三方可达性检查显示该链接可达，但本次来源未确认为作者归属资源，不作已公开断言。基准修订与原始计时日志固定于性能测试分支，预发布第三方录音已从公开历史清除并替换，原始研究片段、单车扫频记录与问卷个体行保留内部，仅聚合结果见主表。复现需注意预 SciPy 构建用外部 SoX 14.4.2 预置约 5.97 s，公开版改用进程内 SciPy 双二阶消除子进程开销，冷启动 13.8–15.8 s 与常驻约 918–924 MB 内存为初始化代价。

工程选型上，若需零分叉兼容多版本 CARLA 并在 10 车可闻子集内做交互场景、交通声景与感知研究，该客户端重建具低维护与有界混音优势。若需网状遮挡、衍射或麦克风阵列机器听觉，应选引擎内几何或波求解器并评估预处理与闭环成本。多扬声器阵列应关闭头部相关传输函数处理并依赖原生声像摆位，耳机则保留双耳渲染。调参优先降低碰撞脉冲除数或引入动态压缩，补充阵风调制，将座舱滤波移至重采样下游，并以批量世界快照替代逐参与者远程调用以降低轮询瓶颈。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：OpenAL Soft 以 44.1 kHz 或 48 kHz 混音，资产采样 44.1 kHz，扫频标定 48 kHz，目标步进 10 ms 即 100 Hz，进入座舱中位 1.27 ms，退出中位 6.85 ms，稳态步耗中位 5.13 ms。
- **训练与评测数据**：无模型训练阶段，评价含单车 10 s 扫频标定与 29 个三分之一倍频程，4.15 s 稳态谐波录音，Town10HD_Opt 同机多车扩展，以及 52 名成人的固定顺序在线感知问卷。
- **算力与训练耗时**：同机测试于 Windows 11 移动工作站，Intel Core i7-9750H，31.8 GB 内存，NVIDIA GeForce RTX 2070 with Max-Q Design，Python 3.12 与 OpenAL Soft 1.23.1。
- **核心超参数与配置**：燃油参考 2000 min-1 与 2500 min-1，指数 1.1 至 1.5，电驱阈值 6000 min-1，轮胎参考 11.11 m/s 与指数 1.3，风斜率 0.009 s/m，座舱高架 100 Hz 负 34 dB 叠加 45 Hz 正 4.5 dB。
- **推理速度与部署开销**：10 车上限下分配 113 至 115 个句柄，同时播放 31 至 42 路，客户端占用 1.5 至 4.2% 系统 CPU 与约 918 至 923 MB 内存，50 车时轮询中位 58.19 ms，服务器帧率下降 11.7%。
- **开源产物与协议状态**：论文自述 MIT 许可框架与 50 个响度归一化开许可资产并给出仓库地址，第三方检查显示该链接可达，但本次来源未确认为作者归属资源，基准日志位于性能测试分支，研究原始片段保留内部。
- **附录与补充材料要点**：附录给出符号表，29 频带插入损失全表，尾延迟与视角切换诊断，问卷结构与 52 人聚合结果及探索性分组统计。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.14923v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：零分叉外部 Python 客户端经正交矩阵实现 CARLA 左手系到 OpenAL 右手系一致变换，无需修改模拟器源码即可重建声源与空间混音。

- 核心优势：两节座舱滤波在 100 Hz-16 kHz 达 3.52 dB RMSE 显著优于 10.14 dB 与 19.21 dB 低通基线，N=50 音频步中位 5.13 ms/p95 6.91 ms 且救护车视野外识别从 1.9% 升至 98.1%。

- 主要短板：第二级 45 Hz 峰值在主区间与单级同为 3.52 dB 仅改善 40 Hz-16 kHz 从 4.65 至 4.08 dB，后台遥测 58.19 ms 仅 14.2 Hz 远低于 100 Hz 目标且 N=50 帧率下降 11.7%。

- 主要短板：固定先静默后有声未分离单声道告警与空间化，速度绝对误差置换 p=0.0531 与 O2 精确机动 p=0.0752 均未达显著且 44.2% 高估目标。

- 主要短板：单车单入射角校准非车辆无关真值、静态通用 HRTF 无头动致前后混淆，公开 50 素材与研究刺激不等同致感知结果不能直接复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
