---
title: "UltraHapSense: Simultaneous Ultrasonic Mid-Air Haptics and Hand Localization with Ultrasonic Transducer Array"
date: 2026-12-30
draft: false
tags: [声源定位, 数据增强, 信号处理, CNN, RNN]
categories: [论文速递]
description: "UltraHapSense 用单一 40 kHz 超声阵列同时发射 200 Hz 触觉调制与 16–19 kHz 调频连续波，借四只麦克风、触觉感知数据增强、焦点条件调节和两阶段网络在 500 ms 窗口内估计腕部与 5 个掌指关节，在会话内中心触觉下取得 14.73 mm 的 MAE 与 30.62 mm 的 MPJPE，代价是未见手势和旋转泛化有限、500 ms 窗口损害主观时序评分且会增加约 11 dB 可听声级。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44212"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "UltraHapSense 如何让触觉阵列兼做手掌定位"
paper_digest_original_title: "UltraHapSense: Simultaneous Ultrasonic Mid-Air Haptics and Hand Localization with Ultrasonic Transducer Array"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.44212v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44212v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44212v1.pdf"
paper_digest_version_manifest_sha256: "291caae2a07dd7253bbe9565c984deedc870308da7b985f376929afe6a5e30f9"
paper_digest_primary_task: "声源定位"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.rnn","label":"RNN"}]
paper_digest_primary_method: "数据增强"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "UltraHapSense 用单一 40 kHz 超声阵列同时发射 200 Hz 触觉调制与 16–19 kHz 调频连续波，借四只麦克风、触觉感知数据增强、焦点条件调节和两阶段网络在 500 ms 窗口内估计腕部与 5 个掌指关节，在会话内中心触觉下取得 14.73 mm 的 MAE 与 30.62 mm 的 MPJPE，代价是未见手势和旋转泛化有限、500 ms 窗口损害主观时序评分且会增加约 11 dB 可听声级。"
paper_digest_reader_sections: [{"heading":"触觉阵列兼任定位时的干扰、隐私与工作空间矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把 200 Hz 触觉与 16–19 kHz 调频连续波合入同一超声包络","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"回波干扰建模、焦点条件调节与两阶段关节估计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"端到端损失、用户适配与滑动窗口推理时延","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"会话内、跨会话与跨用户协议下的主要定位结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件与麦克风数量的同条件消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可实现条件、工程代价与尚未验证的部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Changhyeon Park"},{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Jiwan Kim"},{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Ian Oakley"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Cheng Zhang"},{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Sang Ho Yoon"}]
paper_digest_abstract_sha256: "7282288cb8db869bf4772a4ec3cd10e21d683a072e0dede306c09008b822a4cb"
paper_digest_sidecars: {"citation.bib":{"sha256":"5c25feb22dba886e242e24511b62f582bff2a79d2e4da7d6a79466feb4eb3605","url":"/audio-research-portal/client/papers/2026-12-30/2612-44212/citation.bib"},"citation.json":{"sha256":"a5d8d95bee836e7f5c911909cd151ee73ecfd03275347a28c9b305726353b9a8","url":"/audio-research-portal/client/papers/2026-12-30/2612-44212/citation.json"},"citation.ris":{"sha256":"07034bed84dd7995ae1386506c0b6d8d6acd18616774cf6e613162e41d233b8b","url":"/audio-research-portal/client/papers/2026-12-30/2612-44212/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"df5363d707ea3762ff07409ffdda7b3dd9c32596e53950380e9f298f4c0a2385","url":"/audio-research-portal/client/papers/2026-12-30/2612-44212/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "301248fe9eea250f89251bf316061170b7cad895837752ba05717f84a39e829d"
paper_digest_api_reader_plan_sha256: "e7c9f610ff3e2f39b24fd932b4393ba76bb4e3bc7c873b9aeb690e536e3b9b9e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8da10bebf06d7408cb7410c30c406cc513dee3faaeadcd77d1f2f8a61fc1d926"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ba10dd48f2159f74dcb89c9b80a3fcee8f8129b895f6ce90b93ce3b1d0ab6510"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b5da8f7703171513ef1555a34fae948b90bda60c7f7ef5ca4e8a22922078635a"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "20173c9dc15c23c7e4fa775e653c14354044c942c55f2585f78ff90b3a232138"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 UltraHapSense 如何让触觉阵列兼做手掌定位

> 英文题目：*[UltraHapSense: Simultaneous Ultrasonic Mid-Air Haptics and Hand Localization with Ultrasonic Transducer Array](https://arxiv.org/abs/2612.44212v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Changhyeon Park：KAIST, Daejeon, Republic of Korea
- Jiwan Kim：KAIST, Daejeon, Republic of Korea
- Ian Oakley：KAIST, Daejeon, Republic of Korea
- Cheng Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Sang Ho Yoon：KAIST, Daejeon, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 超声空中触觉通过相控阵把超声能量聚焦到手掌，以声辐射压产生非接触触觉，但现有系统通常另接 Leap Motion 等光学设备跟踪手的位置，增加系统复杂度并带来隐私顾虑。若直接把产生触觉的阵列复用于主动声学感知，200 Hz 触觉包络与 16–19 kHz 传感信号会因空气非线性产生交叉项，在回波中形成随聚焦点变化的干扰。

**核心思路与方法架构：** UltraHapSense 把 200 Hz 触觉信号与 16–19 kHz 调频连续波（frequency-modulated continuous wave, FMCW）信号合入 40 kHz 超声包络，经希尔伯特变换求幅值并映射为脉冲宽度调制占空比，由 64 个换能器共同发射，4 个麦克风同步接收反射。信号经带通滤波、与发射啁啾互相关、直达路径对齐、逐帧归一化和相邻帧差分后，组成 50 帧、即 500 ms 的输入；平均每次推理耗时 2.27 ms，90% 窗口重叠使系统以 20 fps 输出定位。触觉感知数据增强（HADA）依据非线性交叉项对应的固定距离偏移，在稳定受干扰分箱注入结构化噪声；定位模型用特征线性调制（FiLM）按触觉焦点坐标调节卷积特征，先估计腕部位置，再估计 5 个掌指关节相对腕部的偏移。训练真值由 Leap Motion 在采集阶段记录，最终定位管线不依赖光学传感器。

**关键验证与核心代价：** 11 名参与者的三种信号条件各采集 220 min。会话内、中心触觉条件下，完整模型的 MAE 为 \(14.73\pm0.79\) mm，MPJPE 为 \(30.62\pm1.63\) mm；同条件下 CNN+LSTM 基线为 18.80 mm 和 36.59 mm，原文报告完整模型相对基线把 MAE 降低 21.6%。微调数据量消融显示，无微调时 MAE 为 20.40±1.46 mm，增加微调会话后降至 17.57±1.45 mm；组件消融则指出触觉干扰是主要误差来源，HADA 直接缓解该干扰。并发输出的触觉声压级为 133.93 dB；8 名新参与者用 7 点量表评价时，本系统与 Leap Motion 的强度评分为 5.40 和 5.52，差异不显著（\(p=0.111\)），时机恰当性为 3.54 和 4.92，本系统显著较低（\(p=0.008\)），原文将差异归于 500 ms 输入窗。不同环境、音乐、静态物和人员走动的退化未达统计显著，未见指点手势则显著退化（\(p=0.031\)）；手水平旋转 45° 时 MAE 为 21.35 mm、MPJPE 为 44.23 mm。

**适用边界与深读导览：** 当前结论主要成立于桌面布置、开放手掌、手掌大致平行阵列和 20 cm 立方体空间；换成未见手形、不同朝向或要求全手 21 关节时误差更高。焦点模式生成与串口传输合计耗时 89.9 ms，其中串口传输为 87.0 ms；距阵列约 50 cm 处加入传感信号会使声级增加约 11 dB，因此现有可行性结果不等于可直接替换商用光学跟踪。深读时应重点核查 HADA 的干扰分箱依据、FiLM 与两阶段结构的单项对照，以及跨会话小节中“无显著影响”与 MPJPE \(p<0.001\) 之间的矛盾。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 触觉阵列兼任定位时的干扰、隐私与工作空间矛盾

超声空中触觉靠调节多个换能器的相位，把声能聚到空中焦点并在皮肤产生机械振动。既有系统通常借助 Leap Motion Controller 或 OptiTrack 等光学设备先确定手的位置，再安排触觉焦点；连续处理视觉数据会增大系统体积与复杂度，也带来隐私担忧。这里的做法是让原触觉阵列同时发射触觉与测距波形，用四只小麦克风接收反射，并把估计坐标送回同一系统。

强触觉发射会污染弱反射。触觉调制位于 200 Hz，传感扫频位于 16–19 kHz，空气非线性自解调、单边带处理对双音包络保留交叉项，以及占空比量化引入的谐波，都会在回波距离分布里形成随焦点位置变化的伪峰。声学定位还要处理手掌左右对称带来的横向歧义、不同手型的反射差异和连续运动中的姿势变化，单靠少量相关峰难以稳定给出腕部与 5 个掌指关节。

系统因此受两项约束：同发时触觉保持可感知，定位在 500 ms 输入窗与高速更新下保持准确。在闭环执行中，每个换能器的相位延迟按其到目标焦点的距离分别计算，使各列波在焦点处同相叠加；4 路麦克风同步采集反射后，定位模型输出腕部和 5 个掌指关节，下一帧据此重新计算焦点。发射端同时承担触觉与探测，接收端把手的反射转换成距离分布。原文将验证范围限定在约 20 cm × 20 cm × 20 cm 工作空间内的张开手掌，属于同发可行性的样机研究；任意手势、全手精细姿态和不同阵列几何留待后续工作。

### 把 200 Hz 触觉与 16–19 kHz 调频连续波合入同一超声包络

UltraHapSense 由信号生成、数据采集、数据预处理和手掌定位四个环节构成，估计坐标回送触觉焦点生成。先看端到端连接，再看各环节如何落到采样、距离仓和网络张量。

![原论文 Figure 1：System Overview. The hand localization system consists of 4 main components: (1) sensing and…](/audio-research-portal/images/papers/2612.44212/figure-1-31f6382c2c31ffaa.png)

*论文图 1：信号合路、四路采集、回波处理与手掌定位的四环节系统流程（原论文 Figure 1）。*

四个方框依次承担合路发射、四只小麦克风采集、互相关形成回波和神经网络定位。数据采集阶段另有 Leap Motion Controller，只提供监督标签；最终定位流程采用阵列与麦克风。最后一框输出腕部与 5 个掌指关节位置；图 1 本身只画出前馈流程，第四框的 Focal Point coordinates 从左侧输入，未画出返回第一框的反馈连线。论文正文另在实时触觉用户研究中报告，触觉焦点会依据本系统估计的手部位置实时生成。

#### 相对光学追踪的实质替换

与使用 Leap Motion Controller 或 OptiTrack 的光学定位相比，UltraHapSense 保留 40 kHz 相控超声阵列和焦点相位控制，用四只固定在阵列四周的麦克风完成定位。与把触觉发射和声学传感分时或空域分开的方案相比，它把 200 Hz 触觉调制与 16–19 kHz 线性扫频叠加成一个包络，再映射到 40 kHz 载波的占空比，在同一时刻完成两类发射。新增的触觉感知数据增强（HADA）与逐特征线性调制（FiLM）分别处理触觉诱导干扰和焦点条件注入。这个替换用专用模型换取紧凑、无摄像头与隐私方面的好处；其与光学追踪的优劣取决于任务条件。

#### 同一包络里的频带分工

发射端构造 \(g(t)=g_{\mathrm{haptic}}(t)+g_{\mathrm{fmcw}}(t)\)，其中 \(g_{\mathrm{haptic}}\) 是以 200 Hz 变化的触觉分量，\(g_{\mathrm{fmcw}}\) 是 16–19 kHz 线性扫频。为抑制调幅中的无用谐波，单边带处理给出幅度 \(A(t)=\sqrt{(1+a g(t))^2+(a\hat g(t))^2}\)，这里 \(a\) 为调制系数，\(\hat g\) 是希尔伯特变换。幅度再转为 40 kHz 脉宽调制信号的占空比，量化为 10%、20%、30%、40%、50% 五档；换能器窄带特性滤去高次谐波，只让基波发声。

相位控制在 Arduino Mega 中完成：每个 40 kHz 载波周期分 10 步，相位分辨率为 \(\pi/5\)，每一步用 64 位开关字指定 64 个换能器的通断。系统阵列由 25 V 供电，同时发射功耗 11.8 W，驱动电路最高可到 35 V。四只麦克风放在 60 mm 见方四角、高出阵列 20 mm，由共用 40 kHz 时钟采样，避免收发时钟漂移。Arduino Mega 以接收缓冲区存放新图案、以发送缓冲区保持当前输出，检测到换图案命令时交换两缓冲区，使更新焦点时保持 40 kHz 连续发射。

传感距离由互相关结果给出。普通调频连续波在 3 kHz 带宽下分辨约 57.2 mm，难以覆盖掌指关节所需的细节；相关调频连续波（C-FMCW）把接收信号与发射扫频做互相关，距离分辨取决于采样率。取声速 \(c\) 为 343 m/s、采样率 40 kHz，则 \(c/(2f_s)\) 约 4.29 mm。每段 10 ms 扫频含 400 个采样点，相关峰给出传播延迟；相对直达路径裁出 100 个距离仓，覆盖约 0.4 m。

#### 从一秒原始采样到八通道张量

把一段 1 s 音频作为贯穿算例：单只麦克风在 40 kHz 下得到 40,000 个样本，四只麦克风共 4 路。每 10 ms 扫频段占 400 点，连续 1 s 约形成 100 帧。每段先做 16–19 kHz 带通，再与发射线性扫频互相关，并以直达路径对齐，裁剪 100 个距离仓；于是单帧是 100 维反射强度向量。

连续 100 帧堆成 \(100\times100\) 回波图，横轴为时间帧、纵轴为距离仓；相邻帧相减再得差分回波图，用来压低静态环境并突出移动。差分图在静止时接近零信号，且丢失绝对距离，因此系统把回波图与差分图并用。4 路原始图和 4 路差分图沿通道拼接后，1 s 数据对应 \(100\times100\times8\) 张量；逐帧归一化用于减弱环境噪声与不同用户反射强度差异。

网络实际读入 50 帧即 500 ms 窗口，重叠 90% 表示窗口每次前移 5 帧，所以每个输入为 \(50\times100\times8\)，每秒产生 20 次输出。时间维再分成 10 折，每折形状是 \(100\times5\times8\)，供卷积提取二维局部模式，随后按 10 折顺序送入双向循环层。原文对卷积输出空间尺寸和隐藏层宽度只给出结构示意。

### 回波干扰建模、焦点条件调节与两阶段关节估计

#### 非线性自解调与距离仓伪峰

强触觉干扰具有可预测的结构。调幅超声在空气中自解调时，接收端看到包络平方，其中除直流和自项外还保留两信号交叉项 \(g_{\mathrm{cross}}(t)=2a^2\cos(\theta(t)-\omega_h t)\)，这里 \(\theta(t)\) 为扫频相位、\(\omega_h\) 为触觉角频率。单边带处理在包络为单音时消去该交叉项；本系统包络含两种信号，交叉项因而保留。

在线性扫频中，频率偏移会映射成互相关延迟偏移，于是交叉项成为原始反射峰旁按固定距离仓错开的复制峰；占空比量化还会产生谐波阶次 \(m\) 的多个偏移。焦点位置改变会改变这些伪峰落到的距离仓，因此训练数据需要覆盖随焦点变化的干扰结构。

作者先在 5 种触觉焦点下发声并测量回波偏移，再把共同干扰区用于训练期结构化加噪。焦点布置、仅传感基线与同发回波的对应关系由下面三部分组成。

![原论文 Figure 3：Overview of Haptic-Aware Data Augmentation.](/audio-research-portal/images/papers/2612.44212/figure-3-5fd6e4c6427aae44.png)

*论文图 3：五个触觉焦点以及同时发射触觉与传感信号时的两段回波干扰区（原论文 Figure 3）。*

A 面板画出中心与四角共 5 个焦点，坐标单位为 mm，z 均为 150；B 面板是仅传感的基线回波；C 面板三列分别对应中心、负角与正角焦点下触觉和传感同发。把各触觉条件与 B 比较后，两段红框标出的距离仓在各列反复偏离基线。

按原文统计，平均幅度差集中在距离仓 50–58 与 75–97，与按频率偏移预测的两段位置相符。HADA 在训练时对判定为触觉诱导干扰的仓注入高斯噪声 \(\mathcal N(0,\sigma^2)\)，并对全部距离仓再加均匀噪声；\(\sigma\)、两区权重和幅度原文未给出。注入用于模拟训练分布，推理阶段保持正常输入。

#### 焦点条件调节与两阶段定位头

处理后的八通道回波进入带焦点条件的卷积—双向循环网络，输出采用分层结构，先得到腕部，再得到掌指关节。

![原论文 Figure 4：Overview of the haptic-aware CNN-FiLM-BiLSTM model.](/audio-research-portal/images/papers/2612.44212/figure-4-9675e2f83c9cac8e.png)

*论文图 4：带焦点条件调节的卷积、双向长短时记忆与两阶段手掌定位网络（原论文 Figure 4）。*

输入框标明 4 路原始回波图与 4 路差分回波图；卷积主干上标出 n=26、n=128、n=256 3 个尺度，首块后接 FiLM，后段有 SE、BiLSTM 和时间注意力。右侧两个输出头先得到腕部坐标，再输出 5 个掌指关节偏移，最终合成 6 个关节位置。

时间折叠后，卷积网络用三层卷积块提取空间—短时模式，FiLM 放在第一块之后。设触觉焦点为 \(f\in\mathbb R^3\)，FiLM 由 \(f\) 生成每通道尺度 \(\gamma\) 和偏移 \(\beta\)，按 \(\tilde x=x\odot(1+\gamma(f))+\beta(f)\) 改写中间特征图；之后通道挤压—激励（SE）模块重标定通道权重。10 折特征组成序列送入双向长短时记忆网络（BiLSTM），再由时间注意力加权得到上下文向量 \(z\)。

第一阶段由 \(z\) 经全连接层预测腕部全局坐标 \(p_{\mathrm{wrist}}\)；第二阶段把 \(z\)、\(p_{\mathrm{wrist}}\) 与 \(f\) 拼接，预测 5 个掌指关节相对腕部的三维偏移，最后把偏移加回腕部坐标。先定活动范围较小的腕部可缩小搜索空间，再把掌指关节约束为相对偏移，使结果更符合解剖结构；第二处再次输入焦点坐标，用于在强触觉干扰下继续校正。

### 端到端损失、用户适配与滑动窗口推理时延

#### 数据与联合损失

训练数据来自 11 名 20–30 岁参与者，平均年龄 24 岁、标准差 3.2，5 名男性；手长 16.5–21 cm（均值 17.8 cm、标准差 1.3 cm），掌宽 7–9 cm（均值 8.09 cm、标准差 0.73 cm）。参与者在 20 cm × 20 cm × 20 cm 空间内跟随随机目标移动张开手掌，采集仅传感、中心触觉、边缘触觉 3 种条件；每种 10 个 2 分钟会话，共 30 个会话，总体 660 分钟，每类信号 220 分钟。会话间休息 30 秒并可加休息，少量因疲劳产生的指动也保留在数据中。训练集同时覆盖 3 种条件，使同一网络在有无触觉干扰下学习稳定的回波表示；边缘条件对应焦点靠近麦克风的最强干扰。Leap Motion Controller 只用于取真值，最终定位流程采用阵列与麦克风。

两阶段联合训练，腕部项与 5 个掌指关节项的平方二范数误差用 \(\lambda_1\)、\(\lambda_2\) 加权后一起反向传播，梯度贯穿两阶段。原文给出权重形式，未报告权重数值；优化器、学习率、批大小、训练轮数和两阶段是否共享全连接参数也未披露。评测以坐标维平均绝对误差（MAE）和平均逐关节位置误差（MPJPE）为主，二者都越低越好，单位 mm。

#### 3 种适配协议与推理时延

跨用户协议每次留出 1 名参与者，用其余 10 人的数据训练基础模型，直接测未见过用户，不做个体校准。跨会话协议先用该基础模型，再以目标用户 9 个会话微调，测留出的 1 个会话；会话内协议用目标用户前 8 个会话和最后 2 会话的一半微调，再测剩余数据。原文对微调时冻结的层未作说明，只能确认更新了部分或全部模型参数。

推理采用 50 帧窗、90% 重叠，每 50 ms 产生一次输出，即每秒 20 次。原文报告单次定位推理平均 2.27 ms；分析总延迟时还需计入 500 ms 输入窗的等待，以及触觉焦点图案的生成与串口传输：二者分别占 2.9 ms 和 87.0 ms，合计 89.9 ms。模型参数量、显存、实时系数和训练用加速器型号未披露；一次前向的毫秒数与端到端时延应分开讨论。

### 会话内、跨会话与跨用户协议下的主要定位结果

评测采用 11 名参与者的采集数据，3 种协议下分别比较仅传感、中心触觉与边缘触觉；MAE 与 MPJPE 均越低越好。不同论文的数据、麦克风阵列、输出关节数和训练协议差异很大，跨论文数值用于说明设计位置，统一排行榜需先统一条件。

| System | Model | Joints | Hardware Platform | Haptic | Protocol | Accuracy MAE | MPJPE |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cross-user, |  |  |  |  |  |  |  |
| Beyond | CNN+LSTM | 21 joints | 1 spk + 7 mic array | × |  | 16.47 mm | 21.70 mm |
|  |  |  |  |  | 11 users |  |  |
| Voice [22] |  |  |  |  |  |  |  |
| RAM- | Transformer+Attention | Wrist only | 1 spk + L-shaped 16 mic array | × | Within-session, | — | 29.3 mm |
| Hand [48] |  |  |  |  | 8 users |  |  |
| UltraHapSense | CNN+FiLM+BiLSTM | 6 joints | 64 transducer + 4 mics | ✓ | Within-session, | 14.73 mm | 30.62 mm |
| (Ours) |  |  |  |  | 11 users |  |  |

表中 Beyond Voice 用 1 个扬声器加 7 只麦克风的阵列、输出 21 个关节、按跨用户 11 人评估；RAM-Hand 用 1 个扬声器加 L 形 16 麦阵列、只报腕部、按会话内 8 人评估；UltraHapSense 用 64 个换能器加 4 只麦克风、输出 6 个关节、按会话内 11 人评估并同时生成触觉。前两者无触觉输出，RAM-Hand 的 MAE 在表中以“—” 标示，该符号表示未报告。原文说明各方硬件、数据和协议不同，表格用于展示设计差异，跨论文精度比较需回到各自条件。

同一模型还要回答触觉干扰在无用户校准时是否放大，以及少量个人数据能否补回差距。3 种协议与 3 种信号条件的 MAE、MPJPE 汇总如下。

![原论文 Figure 6：Hand localization performance results.](/audio-research-portal/images/papers/2612.44212/figure-6-5f81413d70875b4a.png)

*论文图 6：三种评估协议与三种信号条件下的平均坐标误差和逐关节位置误差（原论文 Figure 6）。*

上栏为 MAE，下栏为 MPJPE；从左到右是会话内、跨会话、跨用户，每组三色依次代表仅传感、中心触觉、边缘触觉。显著性星号只出现在跨用户组，标出边缘触觉与另两条件的比较；会话内组中边缘触觉的 MPJPE 略低于中心触觉，而 MAE 略高，显示两项指标在该条件下的排序存在细微差异。

#### 3 种协议的结果与显著性

会话内条件下，仅传感、中心触觉、边缘触觉的 MAE 分别为 14.29、14.73、14.86 mm，MPJPE 分别为 29.43、30.62、30.53 mm；跨 3 条件的检验给出 MAE \(p=0.356\)、MPJPE \(p=0.913\)，3 条件整体差异不显著。中心触觉是同发且焦点位于较中心位置的主报告条件，对应 6 关节误差 14.73 mm 与 30.62 mm；边缘触觉 MPJPE 30.53 mm 略低只是均值次序上的细微差异，整体检验仍无显著差异。

跨会话 3 条件的 MAE 为 16.79、16.15、17.76 mm，MPJPE 为 34.56、33.47、36.61 mm。原文的 Friedman 检验给出 MAE \(\chi^2=5.64\)、\(p=0.060\)，MPJPE \(\chi^2=3.82\)、\(p=0.148\)，两项均未达到 0.05 显著性水平。

同一跨会话协议下，个体微调会话数为 0 时 MAE 为 20.40 ± 1.46 mm，1 个会话后为 17.57 ± 1.45 mm，9 个会话后为 16.15 ± 1.70 mm；Friedman 检验 \(p<0.001\)，从 0 到 1 个会话的收益大于从 1 到 9。原文对 MPJPE 只报告类似趋势，本段沿用这一报告粒度。

跨用户 3 条件 MAE 为 20.05、20.40、23.74 mm，MPJPE 为 40.81、41.94、48.33 mm。信号条件对 MAE 的 \(F(2,20)=25.09\)、\(p<0.001\)，对 MPJPE 的 \(F(2,20)=25.99\)、\(p<0.001\)；事后比较显示仅传感与中心触觉差异不显著，边缘触觉的误差显著大于两者。无个体校准时，中心焦点干扰可被网络和增强吸收，靠近麦克风的边缘焦点构成明显瓶颈。

#### 旋转、全手、环境与主观时序

标准测试之外，原文还检查手在水平面旋转 45°以及把输出从腕部加 5 个掌指关节扩到全手 21 个关节的定位。两个检验都采用中心触觉、会话内协议；全手任务的输出端点不同，与前文 6 关节误差比较时需注意任务差异。

| 附加检验 | MAE | MPJPE |
| --- | --- | --- |
| 水平面旋转 45° | 21.35 mm | 44.23 mm |
| 全手 21 个关节，中心触觉会话内 | 16.41 mm | 34.28 mm |

旋转 45°后 MAE 与 MPJPE 升至 21.35 mm 与 44.23 mm，明显高于前述标准会话内中心触觉水平；全手 21 关节为 16.41 mm 与 34.28 mm。旋转退化说明反射表示依赖训练时的掌面朝向，全手结果说明回波包含超出掌心的信息，指尖精细姿态仍需单独验证。

在另 1 天采集的稳健性测试中，模型直接用于原用户；不同房间、1 m 外近邻走动、5 cm 外静态金属瓶、约 85 dB 的笔记本音乐均未引起显著退化（原文报告 \(p=0.156\)–0.313）。换成训练时未见的食指伸出指点手势则显著退化（\(p=0.031\)），提示主要瓶颈是手部几何分布外推，环境噪声的影响较小。

触觉强度由仪器与人分别验证。中心焦点同发时声压级为 133.93 dB SPL，边缘为 129.54 dB SPL，均高于 118 dB SPL 的手部触觉感知阈值；和只发触觉相比，中心主瓣从 134.50 变为 133.93 dB SPL，差 0.57 dB，-3 dB 主瓣宽度为 17.3 mm 对 17.2 mm，峰值旁瓣比为 11.2 dB 对 11.5 dB。仪器结果表明频带分工保持了触觉空间分布。

实时主观试验招募 8 名新参与者，在 7 级量表上比较 Leap Motion Controller 与 UltraHapSense；每人每条件 15 次、共 30 次，顺序平衡。感知强度为 5.52 ± 0.84 对 5.40 ± 0.71，\(t(7)=1.83\)、\(p=0.111\)，两组差异不显著；时序适当性为 4.92 ± 1.19 对 3.54 ± 0.56，\(t(7)=3.68\)、\(p=0.008\)，UltraHapSense 得分显著较低。作者把后者归因于稳定追踪所需的 500 ms 输入窗；该结果表明 2.27 ms 前向计算之外，窗口等待也会进入时序体验，而主观评分属于使用感受，与定位精度是不同指标。

### 组件与麦克风数量的同条件消融证据

要在相同数据、相同会话内中心和相同 6 关节输出下隔离改动，原文把简单卷积—长短时记忆网络（CNN+LSTM）、单独加入两阶段或 FiLM 或 HADA、以及三者全开放在一起，结果如下。所有结果均为 mm，越低越好。

| Model | MAE (mm) | MPJPE (mm) |
| --- | --- | --- |
| Baseline (CNN+LSTM) | 18.80 | 36.59 |
| + Two-Stage | 17.23 | 35.69 |
| + FiLM | 15.51 | 32.34 |
| + HADA | 15.07 | 31.23 |
| UltraHapSense (All) | 14.73 | 30.62 |

基线为 18.80 mm 与 36.59 mm；单加两阶段为 17.23 与 35.69，单加 FiLM 为 15.51 与 32.34，单加 HADA 为 15.07 与 31.23，全开为 14.73 与 30.62。HADA 在 3 个单组件行中改善最大，FiLM 次之，两阶段较小；最终相对基线 MAE 降 21.6%。从同一基线的数值看，单独加入 HADA 的 MAE 为 15.07 mm，低于单独加入 FiLM 的 15.51 mm 和单独加入两阶段的 17.23 mm，这与作者把触觉诱导干扰视为主要限制的判断一致。该表只列点估计，未给标准差或置信区间；各行对应不同训练配置，组件间交互需另行分析。

麦克风数量影响空间声场采样。作者在会话内中心和相同模型下比较 1、2、4 只麦克风，结果如下；原文表中只列这三个配置。

| # of Microphones | MAE (mm) | MPJPE (mm) |
| --- | --- | --- |
| 1 | 21.89 | 45.35 |
| 2 | 19.49 | 37.81 |
| 4 | 14.73 | 30.62 |

1 只为 21.89 mm 与 45.35 mm，2 只为 19.49 与 37.81，4 只为 14.73 与 30.62。在已报告的 1、2、4 只中，增加麦克风使两项指标都下降；原文未报告 3 只配置与方差，数量与误差的严格线性关系需更多配置。当前样机选 4 只，并把每只先接一块 Teensy，便于调试；原文说明采集级也可合到单个微控制器，合并配置的实测结果留待后续。

### 可实现条件、工程代价与尚未验证的部署边界

结论成立的前提是单个 8 × 8 阵列、四只麦克风位于 60 mm 见方四角的几何、20 cm × 20 cm × 20 cm 工作空间和张开手掌动作。手旋转 45°、指点手势都会退化；阵列尺寸、换能器分组、麦克风非对称布局与更大距离没有完成验证。所谓 0.4 m 只是 100 个距离仓对应的有效量程，超过 20 cm 工作空间后反射变弱，误差是否仍可接受仍是开放问题。因此，现有结果支持的是固定阵列几何、受控工作空间内同发触觉与定位的可行性，尚不能直接替换任意商用光学追踪模块。

现阶段用单路 16–19 kHz C-FMCW；原作者提出多频段扫频、把 64 个换能器分组同时发多种波形、加麦克风或加入手指解剖约束，但这些均未在本文实测。触觉更新受串口限制：2.9 ms 生成加 87.0 ms 传输共 89.9 ms，难以支撑横向调制（LM）或时空调制（STM）所需的快速焦点移动；同时加入传感信号在距阵列约 50 cm 处使声级增加约 11 dB，高频泄漏和个体听阈差异使可听噪声成为实际代价。

应用部署还缺训练与工程信息：优化器、学习率、批大小、λ 权值、HADA 噪声参数、模型参数量和训练硬件均未披露，跨用户数值又受留一参与者划分影响。材料没有给出代码、训练权重、数据下载或可直接运行的系统；因此代码是否开源、权重是否提供、样机能否直接复现是 3 个独立问题，现有证据均不能确认成立。要做商业平台接入，还须重测不同阵列几何、可听噪声和更大工作空间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：40 kHz 超声载波；触觉调幅 200 Hz；传感线性扫频 16–19 kHz、扫频 10 ms；4 只麦克风以 40 kHz 采样。相关后每帧 100 个距离仓、约覆盖 0.4 m；输入窗 50 帧（500 ms），90% 重叠，输出 20 fps。原文未报告因果性、前瞻窗、RTF 或整机声学延迟。
- **训练与评测数据**：11 名参与者，手长 16.5–21 cm、掌宽 7–9 cm；三种信号条件各 10 个 2 分钟会话，共 660 分钟，其中每种 220 分钟。参与者在 20 cm × 20 cm × 20 cm 工作空间做张开手掌追踪，Leap Motion Controller 仅生成标签，少量手指移动未剔除。跨用户采用留一参与者，跨会话用目标用户 9 个会话微调，会话内用前 8 个会话加最后两会话的一半。
- **算力与训练耗时**：训练用加速器型号、步数与耗时原文未披露。样机含 Arduino Mega、4 块 Teensy 4.1、8 × 8 共 64 只 MA40S4S 换能器、IXDN602SIA 栅极驱动器和 4 只 I²S T5848 麦克风；阵列 25 V、11.8 W，驱动最高 35 V。发射图案生成与串口传输计时在 Intel Core i9-14900K 处理器和 NVIDIA RTX 4070 显卡平台上测得。
- **核心超参数与配置**：载波 40 kHz；包络 200 Hz 与 16–19 kHz；占空比量化为 10%–50%、步长 10%；相位分辨率 π/5。输入张量 T × 100 × 8，窗口 50 帧；时间折叠 10 折，每折 100 × 5 × 8。网络为三层卷积、首块后接 FiLM、SE、BiLSTM 与时间注意力，双阶段输出。优化器、学习率、批大小、训练轮数、λ1/λ2、HADA 噪声方差和完整卷积通道宽度原文未披露。
- **推理速度与部署开销**：原文报告每次定位推理平均 2.27 ms，500 ms 输入窗、90% 重叠时输出 20 fps；未给模型参数量、显存、RTF 或总声学延迟。触觉焦点图案生成 2.9 ms，串口传输 87.0 ms，合计 89.9 ms。500 ms 窗口与 2.27 ms 单次推理时延不是同一量。
- **开源产物与协议状态**：原文没有给出代码、模型权重、数据或演示系统的公开链接，现有来源证据也未确认作者资源可用，因此不能认定已开源、权重可下载或系统可直接运行。
- **附录与补充材料要点**：附录 A 比较 1、2、4 只麦克风，在同一会话内中心触觉下 MAE/MPJPE 分别为 21.89/45.35 mm、19.49/37.81 mm、14.73/30.62 mm，未测 3 只。附录 B 给出三种协议下腕部与 5 个掌指关节（MCP）逐关节结果，腕部平均 MAE 14.99 mm、MCP 平均 17.51 mm；拇指 MCP 的 MPJPE 标准差为 9.24–12.47 mm，其余 MCP 对应标准差在 1.98–4.87 mm 之间。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.44212v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将 200 Hz 触觉与 16–19 kHz FMCW 合入同一 40 kHz 载波，并依据非线性交叉项稳定距离分箱设计 HADA，组件消融支持其缓解触觉干扰。

- 核心优势：11 名参与者三种信号条件各 220 分钟，within-session 中心触觉 MAE 14.73 mm、MPJPE 30.62 mm，较内部 CNN+LSTM 基线 18.80/36.59 mm 均下降，4 麦克风消融亦优于 1 或 2 麦克风。

- 主要短板：与 Leap Motion 相比，感知强度 5.40 对 5.52 差异不显著，但时机恰当性 3.54 对 4.92 显著更低(p=0.008)，且 500 ms 输入窗、闭环焦点获取及误差累积未经完整交互验证。

- 主要短板：跨会话小节称 MPJPE 无显著影响却同时报告 p<0.001，表 4 其他 MCP 标准差正文称平均 2.63 而表列为 1.98–4.87，统计口径存在表文矛盾。

- 主要短板：HADA 高斯方差与混合比例、损失权重 λ1/λ2、卷积通道和 LSTM 隐层等关键训练配置未披露，独立复现存在实质缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
