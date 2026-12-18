---
title: "Hearing the Vehicle's Shadow: Vehicle-Related Transfer Functions for Acoustic Digital Twins"
date: 2026-12-17
draft: false
tags: [系统脉冲响应辨识, 信号处理, 麦克风阵列, 鲁棒性]
categories: [论文速递]
description: "论文用气球爆裂的相对测量估计逐麦克风、随角方位变化的车辆相关传递函数（VRTF），以延迟和紧凑滤波器接入传播模拟器，在近距离阴影中明显降低声级与到达时差误差，但远距、环境反射和未验证扇区限制外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26433"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "车身遮蔽如何改变车载麦克风响应并校正道路声学仿真"
paper_digest_original_title: "Hearing the Vehicle's Shadow: Vehicle-Related Transfer Functions for Acoustic Digital Twins"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26433v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26433v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26433v1.pdf"
paper_digest_version_manifest_sha256: "11067869427b72b392757ea59e57359c6f1a488ed08072ad7821fcc35f8f42a8"
paper_digest_primary_task: "系统脉冲响应辨识"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.impulse-response-identification","label":"系统脉冲响应辨识"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"setting","id":"setting.microphone-array","label":"麦克风阵列"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文用气球爆裂的相对测量估计逐麦克风、随角方位变化的车辆相关传递函数（VRTF），以延迟和紧凑滤波器接入传播模拟器，在近距离阴影中明显降低声级与到达时差误差，但远距、环境反射和未验证扇区限制外推。"
paper_digest_reader_sections: [{"heading":"车身遮挡改变到达声级与时刻，点接收机假设留下仿真差距","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以气球爆裂的相对差值拟合方位响应，并把延迟与滤波接入模拟器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"锚定平均、超额路径与角方位傅里叶级数构成可部署响应","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"独立扬声器抽检把非视距声级误差从 20 dB 至 27 dB 降到约 5 dB","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"移动声源在约 5 m 内延续收益，超过约 9 m 后误差反超基线","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用范围限于近距单车相对响应，环境反射、未验证扇区与复现物仍决定能否部署","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Professorship of Autonomous Vehicle Systems, TUM School of Engineering and Design, Technical University of Munich, 85748 Garching, Germany"],"name":"Marvin Seegert"},{"affiliations":["Professorship of Autonomous Vehicle Systems, TUM School of Engineering and Design, Technical University of Munich, 85748 Garching, Germany"],"name":"Johannes Betz"}]
paper_digest_abstract_sha256: "2223af903a37573b9746cb35d02fe4677039a52bd78f7ea3b07df93877f59560"
paper_digest_sidecars: {"citation.bib":{"sha256":"c47c82ed67d4a1dbddc8ceca03bb025b6dd50cc342976813f396ba28ee86bf00","url":"/audio-research-portal/client/papers/2026-12-17/2612-26433/citation.bib"},"citation.json":{"sha256":"6ba11e100786b9b99c2fed5efc84626b1c5e029d6f42db89f3fdc9f5ca03b0ac","url":"/audio-research-portal/client/papers/2026-12-17/2612-26433/citation.json"},"citation.ris":{"sha256":"c14ae81b645f882529bd33225178fdc1eca74daef8fcc2f09072a3a7cd7a8b9d","url":"/audio-research-portal/client/papers/2026-12-17/2612-26433/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6ef9df1054228ada0083186036ca6622ae86929758477bebfd9b84445b49ac74","url":"/audio-research-portal/client/papers/2026-12-17/2612-26433/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "cf0f4cfa7b0d01fd2ba72a85bd1a86ebeb2a6460d49aa0903add3d34aa3e9271"
paper_digest_api_reader_plan_sha256: "2494c54f5d07b7888c155ac806f8da0c1c8ce0d7001a82a35205d8ded70fac56"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2632ef89155308f4edaf55645c81b6cdf9e00a481ac9df72450e4f571d96dea2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d75a5cb2f32e6406ed4057286e59405378aab4a2acd6f9ebdd519790752fb7b1"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9b6cd31f14e145a5893ef9e5c647d22eb992f4d30bf6f071fe7771ca70835712"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 车身遮蔽如何改变车载麦克风响应并校正道路声学仿真

> 英文题目：*[Hearing the Vehicle's Shadow: Vehicle-Related Transfer Functions for Acoustic Digital Twins](https://arxiv.org/abs/2612.26433v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[系统脉冲响应辨识](/audio-research-portal/papers/?concept=task.impulse-response-identification)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel) → [麦克风阵列](/audio-research-portal/papers/?concept=setting.microphone-array)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Marvin Seegert：Professorship of Autonomous Vehicle Systems, TUM School of Engineering and Design, Technical University of Munich, 85748 Garching, Germany
- Johannes Betz：Professorship of Autonomous Vehicle Systems, TUM School of Engineering and Design, Technical University of Munich, 85748 Garching, Germany

## 📌 核心摘要

**问题与瓶颈：** 自动驾驶车辆用车身麦克风探测鸣笛车、被遮挡道路使用者及安静电动车的提示音，系统训练和测试越来越依赖道路声学仿真。现有仿真器只把麦克风视为地面上方的自由场点接收器，而实际嵌入车身的麦克风在声源位于远侧时只能收到绕车衰减、延迟后的声音；既有研究还报告仿真到实测的定位误差可增大 2 至 4 倍。论文要为每个麦克风和声源方向刻画车身的电平与到达变化，使虚拟麦克风更接近真实车身接收。

**核心思路与方法架构：** 论文在纯自由场模型 B0 与自由场加地面模型 B1 的对照下提出 VRTF，以 B1 为参照，再用同一事件中未被遮挡的直达（Line-of-Sight，LOS）麦克风作锚，抵消未知声源的声级、频谱和发声时刻。估计数据来自车辆周围的气球爆破：对到达附近截取 10 ms 窗并测量 15 个第三倍频程频带，用平滑包络首次达到其最大值一半的时刻提取附加路径，再把结果投影到镜像对称的车角方位坐标。四个角点共享低阶截断傅里叶模型，附加路径用 softplus 保持非负，系数由 Huber 损失、方位与跨频带正则及按气球分组的交叉验证确定；近源削波扇区另用抽检前固定的先验补足。接入仿真器时，模型化为直达与地面反射两条路径共用的额外延迟和最小相位有限冲激响应（Finite Impulse Response，FIR）滤波器，移动声源只需按瞬时方位索引。

**关键实验与核心代价：** 另一天、同一沥青上的独立扬声器抽检显示，无车身条件下阴影麦克风在高于 1 kHz 的均方根（Root Mean Square，RMS）带级误差被报告为 20 至 27 dB，而引入 VRTF 后约为 5 dB，低于 1 kHz 时为 4 至 9 dB。被遮挡麦克风的附加路径 RMS 误差由 45 cm 降至 25 cm，麦克风间电平差误差约降至原来的三分之一；绕车移动声源在阴影观察上的 RMS 误差由 12.8 dB 降至 6.1 dB，侧旁通过时距车约 5 m 内为 2 至 4 dB，而 B0、B1 为 13 至 16 dB。超过 8 m 后实测阴影趋缓到约 9 dB，模型仍预测近 20 dB，约 9 m 外误差反超基线。模型还在阴影侧保留数 dB 的负偏差；部分来自没有有效气球观测的近源扇区，其固定先验低估了贴近声源的齐平麦克风局部增压。

**适用边界与深读导览：** 结果仅覆盖 EDGAR 一辆车、一种沥青、相对声级、315 Hz 至 8 kHz，并依赖车身对直达声与地面反射作用相同以及忽略距离、仰角的假设。气球标定约在距车 2 m 处进行，近源部分角度缺少验证；移动源证据主要确认短距离，约 5 m 至 9 m 之间的外推边界并未被系统扫清。约 10 m 外建筑的反射可在连续鸣笛中最多抬高阴影 10 dB，说明短窗隔离车身不等于真实街景数字孪生已经建模；论文也未验证下游定位或分类指标。深读时可围绕阴影图集、独立抽检误差、移动源失效边界和作者列出的外推条件，判断该接收响应何时可迁移。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 车身遮挡改变到达声级与时刻，点接收机假设留下仿真差距

自动驾驶车辆的车载麦克风可以听到警笛和被路角遮住的交通参与者，这些能力常依赖道路声学模拟器提供训练与测试信号。现有模拟器把每个麦克风看成一个离地一定高度的点接收机，而真实麦克风通常与车身面板齐平安装。对位于车身另一侧的声源，声音必须绕车体或经地面进入麦克风，因而更弱也更晚到达；这个物理差异不会因为模拟器已经计算直达声和地面反射而自动消失。

先看一个最直接的场景：一辆带警笛的车位于测试车辆后方，比较车头与车尾附近的舱外麦克风。如果同一警笛在理想离地点接收机处与真实前向麦克风处的声级相差很多，就说明仅修正传播距离和地面反射仍不够，接收端必须显式描述车体对声音的遮挡和绕射。

![原论文 Figure 1：The vehicle body shadows its own microphones, yet simulators model them as points above the ground.](/audio-research-portal/images/papers/2612.26433/figure-1-49be5e2f51e419b5.png)

*论文图 1：警笛位于车后时，车身使前向麦克风相对理想点接收机额外降低约 12 dB 至 14 dB（原论文 Figure 1）。*

在这张遮蔽示意图中，声源从测试车后方接近，后侧两个麦克风旁对应的波形约为 0 dB，前侧两个波形分别标为 −12 dB 与 −14 dB。论文说明这些数值来自停驻试验车在 1.3 kHz 至 2.7 kHz 警笛频带内的测量，比较对象是离地相同高处的理想点接收机，因此它们不是简单的距离衰减，而是车身造成的额外下降。

忽略这层差异的后果会沿感知任务传递。已有工作报告，仅用模拟数据训练的定位网络转到实录数据时，误差可增大至原来的 2 倍至 4 倍；模拟数据还会少算真实麦克风之间的相对声级差和到达时差。用扬声器逐一扫描数百个方向来测头戴设备或机器人平台固然精细，用于整车却很费时，而没有校准声源时绝对传递函数本身又不可辨识。于是关键问题是：能否用便宜、响亮的脉冲源，在不校准其声级和频谱的情况下，只估计车身相对于无遮挡点接收机造成的逐麦克风、逐方向变化，并把它压成模拟器可用的紧凑模型。

### 以气球爆裂的相对差值拟合方位响应，并把延迟与滤波接入模拟器

#### 相对既有传播模型保留什么、替换什么

论文提出的车辆相关传递函数（VRTF）把车体对某个安装麦克风、某个来声方向的影响，定义为真实安装压力相对同一离地高度且保留地面反射的点接收机的变化。没有校准声源时，公共的声源声级、频谱以及所有麦克风共有的齐平安装增益都无法分离，也不属于车体方向性本身；模型只保留相对各方向和各麦克风可辨识的部分，并把每个声源位置的有效视距麦克风平均尺度固定为 1。它由 15 个三分之 1 倍频程的超额声级和主到达的非负超额路径描述，相位补成最小相位。

与原有模拟器相比，保留的是每条声源—麦克风路径的直达声、地面反射、球面扩散、空气吸收、角度相关反射滤波和移动声源的多普勒延迟；替换的是接收端：先把直达声与地面反射在各自原延迟后相加，再让两条路径共同延迟超额路径对应的 \(\Delta\tau_m\)，并用随麦克风角方位变化的有限冲激响应滤波器 \(h_\phi\) 过滤。自由场 \(B_0\) 不含地面反射，自由场加地面 \(B_1\) 是加入 VRTF 前的参照。由于四角响应近似镜像对称，一个角方位模型可服务所有角麦克风，而不必为每个角单独堆一套经验曲线。

#### 测量与模拟如何汇合

整体流程不是让神经网络直接回归模拟波形，而是先把气球爆裂实测转成逐事件、逐麦克风的超额声级与超额路径，再在角方位上联合拟合傅里叶级数，最后把估计出的方向响应当作接收端接入 pyroadacoustics。独立扬声器数据只用于事后抽检，不参加这一步拟合，因此能检验模型换一个声源、换 1 天是否仍成立。

![原论文 Figure 2：Estimation and validation of the VRTF.](/audio-research-portal/images/papers/2612.26433/figure-2-8066e5b4a456a0b7.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 2）

*论文图 2：VRTF 估计、接收端接入与独立扬声器验证流程：直达声和地面反射在延迟与方位滤波处汇合（原论文 Figure 2）。*

这张流程图把三块核心工作并列起来：左侧是扬声器实测，包括静态抽检与移动声源；中间是频带声级和超额路径的误差比较；右侧是带接收端响应的 pyroadacoustics 模拟器。模拟器中声源分出的直达声和地面反射两路在延迟与方位滤波器处汇合，输出的 \(B_0\)、\(B_1\) 以及加入 VRTF 的响应再进入中间比较，顶部的 \(B_1\) 参考链标明加减基准。

选用气球爆裂，是因为它便宜、足够响且可用作房间声学的脉冲源；代价是声源本身不理想：低于 500 Hz 时方向性偏差可达 6 dB 至 9 dB，不同爆裂的声级约有 2 dB 起伏，频谱零点也会让反卷积不稳定。把各事件的有效视距麦克风作为公共参照，可以消去未知声源声级和频谱；改用频带能量而非完整冲激响应，则避开频谱零点。剩下的方向性差异表现为同一事件在不同麦克风间的散布，后续用较稳健的损失和跨爆裂交叉验证约束。

### 锚定平均、超额路径与角方位傅里叶级数构成可部署响应

#### 从一次爆裂提取超额声级和超额路径

对第 \(i\) 个声源事件和第 \(m\) 个麦克风，记 \(L_i\) 为有效视距麦克风集合。任一待比较量 \(Q_{i,m}\) 的锚定值采用除自身外的视距参照：\(R\{Q\}_{i,m}=Q_{i,m}-\frac{1}{|L_i\setminus\{m\}|}\sum_{a\in L_i\setminus\{m\}}Q_{i,a}\)，分母不含麦克风 \(m\) 自己。这一步减去的是同一事件中除自身外有效视距麦克风的平均值，因此声源未知声级和频谱，以及所有通道共有的发射时刻，都在相减中消失。把自身排除在参照之外很重要：若某麦克风本来通畅，它的锚定残差就变成估计器噪声地板的保守指示，而不会被自己的零值强行平均掉。

超额声级的测量从到达起点开始。算法先用 3 kHz 低通平滑信号包络，再在直达路径预测时刻附近取包络首次达到最大值一半即 −6 dB 的瞬间作为到达起点；与取最大值的很小比例相比，这更可能落在阴影中弱而低通的先到部分之后的主上升沿。随后用起点前不远处开始的 10 ms Tukey 窗截取包含直达、地面反射及车体绕射的短段，频率变换后在以 315 Hz 至 8 kHz 共 15 个三分之 1 倍频程中心频带内积分功率并换算为 10 倍常用对数声级。对同几何、同路面和同空气的单位源 \(B_1\) 参考冲激响应做同样加窗和积分，再取差并套用锚定算子，得到 \(A_{i,m,k}\)；声源方向性在麦克风间产生的差异只剩为爆裂间离散。

超额路径利用同一到达起点与麦克风到声源的直线距离 \(r_{i,m}\)：先形成 \(c t_{i,m}-r_{i,m}\)，再做锚定，未知发射时刻同样在通道间相减中抵消。每个气球场次的声速 \(c\) 与由视距到达反演的麦克风位置联合估计，胶带实测的角麦克风间距固定阵列尺度，否则到达时刻几乎无法分开声速和尺度。有效声级还要求通道低于满量程的 0.7、频带信噪比超过 10 dB 且至少有一个有效锚点；若某事件的视距锚点均方根超额路径超过 25 cm，就视为位置或事件关联错误并整次剔除，80 次爆裂中有 2 次因此被去掉。

#### 用 1 秒八通道音频追踪张量变化

下面用一个 1 s、48 kHz 的八通道片段作教学追踪；它只固定尺寸，不是原文额外给出的某条录音。输入端可写成形状为 \(8\times48{,}000\) 的实数波形，每一行对应一个同步采样的麦克风通道。若走气球估计路径，还要附上该事件的声源位置、最近一次有效视距集合以及各麦克风的遮挡标签；若走模拟器路径，则由声源轨迹和车辆坐标给出同样八个通道的直达加地面波形。本文没有学习式帧编码器，也没有码本，时间序列主要在到达起点检测、10 ms 短窗和频带积分处被压缩成事件或帧统计量。

在模拟器运行方向，给定每个麦克风的角方位 \(\phi_m\) 后，15 个频带的 \(\hat A_k(\phi)\) 与一个标量 \(\hat d(\phi)\) 由模型求出；后者给出共同延迟 \(\Delta\tau_m=\hat d(\phi_m)/c\)，前者被设计成 128 抽头有限冲激响应（FIR）滤波器 \(h_{\phi_m}\)。直达声和地面反射的 \(8\times48{,}000\) 两路先按各自路径到达，再共同延迟并卷积，最终输出仍为 \(8\times48{,}000\) 的模拟波形。移动声源没有新增张量分支：纸面用瞬时角方位 \(\phi_m(t)\) 驱动延迟与滤波器抽头，在 1° 网格间线性插值，具体每个采样是否重算系数未披露。

在实测与模拟比较方向，八通道录音也先经同一到达起点、短窗和频带积分，变成各位置、各麦克风的频带声级与超额路径。静态抽检对每个位置和频带拟合一个视距麦克风增益，吸收未知扬声器总声级与频谱，再只在非视距麦克风上计算均方根误差；移动声源则按 0.25 s 帧比较 1.3 kHz 至 2.7 kHz 警笛频带，并由计算机辅助设计车体网格射线判定每帧每麦克风是否被遮住，最后用每次采集、每个模型在视距观测上的中位差对齐模拟与实测。

#### 拟合约束、自身侧先验与部署含义

为跨角共享参数，四角麦克风先换到镜像对称的角方位坐标 \(\phi_m\)，每个麦克风大致位于本端前方 20°、本侧车腹 90°、对侧车腹 −90° 和对端 180° 附近。15 个频带的超额声级分别展开成截断傅里叶级数，阶数 \(N=6\)；超额路径先由阶数 \(N_d=4\) 的傅里叶级数表示，再经尺度 2 cm 的 Softplus 软加函数，保证非负并在视距区平滑降到零。所有频带联合拟合有效数据点，采用 Huber 损失、角方位曲率罚 \(\lambda_\phi=0.01\) 和相邻频带二阶差分罚 \(\lambda_f=1000\)；10 折交叉验证按气球事件分组，\(N=6\) 与 \(N_d=4\) 距最小误差均不超过 1%。

自身侧最近麦克风在 +30° 至 +90° 方向常因爆裂过响削波，有效声级几乎缺失；该扇区放入 0 dB、标准差 6 dB 的伪观测作为先验，这个 0 dB 是事先固定的无遮挡名义值，明确没有用后面的扬声器抽检调参，因此该扇区只能由先验支撑、未获气球数据验证。低于 1 kHz 的阴影不确定性更大，滤波器只施加模型衰减的一部分，从 315 Hz 处的一半线性升到 1 kHz 处的全部。128 抽头最小相位 FIR 在 1° 方位网格上复现目标频带声级，误差在 0.4 dB 均方根以内；主到达集中在第一个抽头，所以冲激响应群延迟不被补偿，超额路径只由共同延迟 \(\Delta\tau_m\) 体现。

整个拟合没有神经网络训练阶段，也没有优化器状态需要在推理时更新；Huber 目标与罚项只用于离线求傅里叶系数和路径系数。部署时给定声源位置即可计算角方位、读取或插值延迟与 128 个抽头并做卷积，模型不反向改变传播器。128 抽头的时间跨度为 2.7 ms，但这只是滤波器支撑长度，不是论文报告的端到端处理时延；原文未给出 RTF、吞吐量、首帧时间、显存占用或参数数量。

### 独立扬声器抽检把非视距声级误差从 20 dB 至 27 dB 降到约 5 dB

#### 独立抽检如何保持比较公平

静态抽检来自另 1 天、同一沥青路面上的独立扬声器。手持扬声器约离地 1.3 m 并指向阵列中心，用卷尺放在 14 个位置：12 个位于离车身 2.5 m、每隔 30° 的环上，另有 2 个位于前方与侧方 8 m 处；每个位置播放 5 次 3 s、80 Hz 至 16 kHz 的指数扫频，3 个位置各测两遍以估计重测散布，所有通道均未削波。扬声器方向性另在离轴 0°、30°、60° 和 90° 测量并逐麦克风校正，声速取邻近气象站的 336.3 m/s，对应 7.3 ℃ 与 76% 的相对湿度。

比较时，自由场 \(B_0\)、自由场加地面 \(B_1\) 以及加入 VRTF 的 \(B_1\) 都用同一 pyroadacoustics 静态冲激响应生成，并由同一算法提取到达起点、开窗和频带，所以窗口与起点约定不会偏向 \(B_0\)、\(B_1\) 或加入 VRTF 的任一方。对每个位置和频带，在视距麦克风上拟合一个增益以吸收未知扬声器总声级和频谱，然后在非视距麦克风上计算测量级与模拟级之差的均方根；数值单位是 dB 且越小越好。该指标是客观信号误差，不是人工听测评分；还额外检查无需增益的左右、前后麦克风声级差，以及非视距麦克风的超额路径误差。

#### 主误差曲线揭示什么

静态抽检最关心的是：独立声源换了 1 天之后，车身阴影最强的频带还能不能从两种无车身基线拉回到接近气球交叉验证的水平。下图把 3 个模型、气球交叉验证以及单次测量的重测散布放在同一频带坐标中，可直接看出收益集中在哪些频段、又在哪些频段存在例外。

![原论文 Figure 5：RMS band-level error (11) of the loudspeaker spot check at the NLOS microphones, after fitting…](/audio-research-portal/images/papers/2612.26433/figure-4-9d77cc4a3ade4e0f.png)

*论文图 4：独立扬声器抽检的非视距频带均方根误差：加入 VRTF 后 1 kHz 以上由约 20 dB 至 27 dB 降至约 5 dB（原论文 Figure 5）。*

这幅误差图的横轴是三分之 1 倍频程中心频率，纵轴是非视距麦克风的均方根声级误差，单位为 dB；\(B_0\) 灰线与 \(B_1\) 浅蓝线在 1 kHz 以上几乎重合，随频率升到约 27 dB，说明地面模型在这一高频阴影区没有额外帮助。加入 VRTF 的深色线在 1 kHz 以上大多回到约 5 dB 附近，在低频段为 4 dB 至 9 dB，但在 1 kHz 处有一个约 8 dB 至 9 dB 的峰值；气球交叉验证虚线大致在 5 dB 至 8 dB，最下方的重测散布阴影远小于剩余误差。

1 kHz 峰值并不表示车体模型在高频失效，而是 8 m 远的两个位置造成的：\(B_1\) 在那里预测一个很深的第一地面零点，实测却没有出现，锚定平均又把这一不匹配传给该位置的所有麦克风。重测散布远小于残差，说明剩余误差不是单次测量重复性差；\(B_1\) 在最低两个频带甚至比 \(B_0\) 更差，因为地面干涉对声源和麦克风高度的细小误差很敏感。除 1 kHz 附近外，加入 VRTF 的抽检误差与气球交叉验证相当，支持模型从爆裂迁移到另 1 天的扬声器。

传播线索也同步改善。无需视距增益的角麦克风声级差误差降到约三分之一，非视距超额路径的均方根误差由 45 cm 降到 25 cm，阴影中到达时差误差由约 1.3 ms 降到 0.7 ms，说明模型不只是在平均声级上凑近。仍有系统性偏差：加入 VRTF 后误差带几个 dB 的负偏置，即实测阴影比预测略深；一部分来自没有气球有效值的自身侧先验，那里扬声器抽检发现紧邻声源的麦克风因齐平振膜处压力升高而比其余视距麦克风高约 3 dB，0 dB 先验漏掉了它。把先验调高可消去约 1/4 偏差，但论文为保持抽检独立仍保留事先固定的 0 dB。

### 移动声源在约 5 m 内延续收益，超过约 9 m 后误差反超基线

#### 绕车一周与短距经过

移动验证使用同一辆驻车、同一人携带离地约 1.3 m 并指向阵列中心的扬声器：1 次在离车身约 2.5 m 处绕车一周，另一次沿车左侧约 2 m 从车后 11 m 走到车前 11 m，播放符合 DIN 14610 的合成双音警笛。人的激光雷达轨迹同时驱动 \(B_0\)、\(B_1\) 与加入 VRTF 的 pyroadacoustics 模拟；比较的是包含双音谐波的 1.3 kHz 至 2.7 kHz 频带，按 0.25 s 分帧。每帧、每麦克风由车体 CAD 网格的射线测试标为视距或非视距，实测和模拟都校正扬声器方向性，并用每次采集、每个模型在视距观测上的中位声级差对齐一个增益。

绕车一周时，模拟的 \(B_1\) 声级只随声源距离缓慢变化，而实测声级在任一车角转向背离声源时下降 10 dB 至 20 dB；加入 VRTF 的响应在 4 个车角都重现了这些凹谷，使阴影观测上的均方根误差由 12.8 dB 降到 6.1 dB。右侧两个车角总体贴近模型，沿右车腹行走时左侧车角却可比预测高至多 10 dB。原因不是车身模型忘了左侧，而是左方约 10 m 处的一栋建筑产生反射：10 ms 短窗的估计有意排除环境反射，连续警笛却把它们和背景噪声一起收进来，这也使实测阴影比静态抽检更浅。

#### 远距失效来自路径描述与环境

短距绕行说明方向性阴影能被重建，却还没有检验声源拉远后的误差。直线经过实验把扬声器沿左车腹向外延伸的轨迹移动，并用按距离区间合并的误差曲线观察收益何时消失；同一图也并列两条无车身基线，避免只看单一模型的绝对值。因此下面的距离曲线不仅看加入 VRTF 是否更低，也看它随距离上升的速度是否超过两条基线，以及误差反超发生在哪里。

![原论文 Figure 7：Pass-by along the left side of the vehicle at about 2 m from the body.](/audio-research-portal/images/papers/2612.26433/figure-6-18645eb3aef243f5.png)

*论文图 6：声源沿左侧经过时的非视距声级均方根误差：约 5 m 以内加入 VRTF 曲线较低，约 9 m 后反超两条基线（原论文 Figure 7）。*

该图的横轴是声源到车身的距离并按区间汇总，纵轴是非视距警笛频带声级的均方根误差；在约 2 m 至 5 m，加入 VRTF 的深色曲线维持约 2 dB 至 4 dB，而 \(B_0\) 灰线与 \(B_1\) 浅蓝线为约 13 dB 至 16 dB。到约 8 m 时深色曲线已升至约 8 dB，接近两条基线；继续到约 10 m 至 11 m 时，它升到约 12 dB 至 13 dB，超过约 8 dB 至 10 dB 的 \(B_1\) 和约 11 dB 至 12 dB 的 \(B_0\)。正文将反超起点概括为约 9 m 以后。

远距离误差反超与声源本身“变远” 并不完全等价。正文报告，经过实验超过 8 m 后实测阴影逐渐变平，只保留约 9 dB 衰减，而模型仍预测接近 20 dB，因而加入 VRTF 的误差反而大于基线；但静态抽检放在车前方和侧方 8 m 的两个位置并未看到这种变平。远段经过点位于车腹延长线附近，从阵列中心看的单一角方位已不能很好描述绕车路径，连续警笛还混入建筑反射和背景噪声，所以这是模型方位假设、环境与持续声源共同导致的失效。

### 适用范围限于近距单车相对响应，环境反射、未验证扇区与复现物仍决定能否部署

#### 模型假设与未验证范围

论文结果成立的边界需要看清楚：模型是静态的，只覆盖一辆 EDGAR 试验车和一种沥青路面，只给相对声级而非绝对校准响应，频带为 315 Hz 至 8 kHz，且 1 kHz 以下不确定性明显更大。定义还假设车体对直达声和地面反射路径起同样的乘性作用；要把麦克风路径标成视距或非视距，需要车体计算机辅助设计网格，没有模型时可由激光雷达扫描提供表面。模型只随角方位变化而忽略距离和俯仰角，气球中位距离约 2 m、俯仰角 −6° 至 30°，移动声源只在约 5 m 内得到确认，不能外推到更远。

自身侧 +30° 至 +90° 扇区缺少有效气球声级，其 0 dB 先验未获气球数据验证，抽检中靠近声源的麦克风还显示齐平安装处的压力升高会改变视距增益。论文把扩展到距离与俯仰角、用于更多车辆、以及定量考察声音定位的仿真到实录差距列为后续工作；这意味着目前并未证明该接收响应能直接提高定位或分类网络在真实道路上的最终指标。

#### 环境、验证代价与公开状态

环境与声源带来的限制也不能忽略。约 10 m 外建筑反射可在连续警笛测量中把阴影声级抬高至多 10 dB；短窗估计把车体响应从环境中分离出来，对接收端传递函数是合理的，但真实交通场景的声学数字孪生还必须另行建模周围建筑。验证使用的手持扬声器虽有方向性校正，其残余方向性仍与未知声源耦合，论文指出只有换成经校准的全向声源才能消除这一混淆；气球本身低于 500 Hz 的方向性偏差和自身侧削波则是无校准源的代价。

在复现层面，论文没有神经网络训练，但要得到可用响应仍需 80 次气球爆裂录音、声源位置、车体遮挡射线、阵列间距、逐场次声速联合估计以及离线 Huber 拟合；运行端还需要把系数做成 128 抽头滤波器并接入传播模拟器。可以确认的是论文称 pyroadacoustics 为开源模拟器并把 VRTF 作为接收端响应接入；就所给证据，作者为车辆专用系数、拟合脚本、原始气球与扬声器数据或演示提供的下载状态没有得到确认，因此开源模拟器本身不等于这套测量成果开箱可运行。

若要在工程中采用，收益最清楚的区域是近距离、车体处于声源阴影中的舱外麦克风：它同时改善相对声级、到达时差和超额路径，而代价只是逐麦克风的延迟加 128 抽头滤波。超出已验证距离、需要完整交通环境反射、或车辆与安装方式改变时，应重新测量并扩展距离、俯仰角和环境模型，不能把本车的角方位曲线直接外推。论文也没有报告可用硬件上的 RTF、内存或端到端时延，因此部署成本还需在实际目标平台上测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：实测同步采样 48 kHz、8 通道；分析使用 10 ms Tukey 窗和 315 Hz 至 8 kHz 的 15 个三分之一倍频程频带；接收端响应为 128 抽头最小相位 FIR，时间跨度 2.7 ms，在 1° 方位网格线性插值。原文未报告 RTF、前瞻延迟或端到端时延。
- **训练与评测数据**：无神经网络训练阶段；VRTF 由停驻车辆周围 80 次气球爆裂拟合，录音来自两场次、同一路面，640 条麦克风路径约一半被车身阻挡，2 次爆裂作为异常值剔除。独立验证另用不同日期的 14 个扬声器位置以及绕车与直线经过的移动声源。
- **算力与训练耗时**：原文未披露模型拟合、传播模拟或实测信号处理所用 GPU、CPU 的型号、数量与耗时。
- **核心超参数与配置**：三分之一倍频程 315 Hz 至 8 kHz 共 15 带；角方位傅里叶阶数 N=6，超额路径傅里叶阶数 Nd=4，Softplus 尺度 2 cm；Huber 损失加 λφ=0.01 与 λf=1000 正则。有效声级要求通道低于满量程的 0.7、频带信噪比超过 10 dB 且至少有一个有效锚点；视距均方根超额路径超过 25 cm 的事件剔除；自身侧先验为 0 dB、σ=6 dB；FIR 为 128 抽头、1° 网格，315 Hz 施加一半衰减，1 kHz 起全部施加。
- **推理速度与部署开销**：加入 VRTF 时核心运算为逐麦克风读取方位模型、共同延迟和 128 抽头 FIR 卷积，抽头时间跨度 2.7 ms；移动声源按瞬时角方位在网格间插值。原文未报告 RTF、吞吐量、显存占用、模型参数量或额外端到端时延，不能把 2.7 ms 当作处理延迟。
- **开源产物与协议状态**：论文把 VRTF 作为接收端响应接入开源模拟器 pyroadacoustics；所给证据未确认作者提供的 VRTF 拟合系数、脚本、气球与扬声器原始数据或演示下载状态，因此只能确认该模拟器被论文称为开源，不能据此认定本成果可直接获得或运行。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.26433v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以 B1 和 LOS 锚定定义无校准源 VRTF，并用低阶方位模型接入仿真器，独立抽检中高于 1 kHz 误差由 20 至 27 dB 降至约 5 dB。

- 核心优势：移动源与附加路径结果可核对：绕车误差由 12.8 降至 6.1 dB，侧旁 5 m 内误差 2 至 4 dB，附加路径误差由 45 降至 25 cm。

- 核心优势：原文同时报告超过 8 m 后完整模型误差反超 B0 和 B1 的失效边界，未将短距优势宣称为全距离领先。

- 主要短板：超过 8 m 外推时完整模型误差高于 B0 和 B1，且约 5 至 9 m 覆盖存在空缺，短距胜出不能代表全距离最优。

- 主要短板：证据仅覆盖单辆车、单种沥青和 315 Hz 至 8 kHz，近源削波扇区仅靠抽检前固定先验且与约 3 dB 局部增压不符。

- 主要短板：当前证据未给置信区间或完整误差分布，也未实测下游鸣笛检测、定位或波束成形收益。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
