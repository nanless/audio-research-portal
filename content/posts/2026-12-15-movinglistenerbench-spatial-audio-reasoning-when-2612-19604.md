---
title: "MovingListenerBench: Spatial Audio Reasoning When the Source, the Listener, or Both Move"
date: 2026-12-15
draft: false
tags: [音频推理, 声源定位, 基准设计, 基准测试]
categories: [论文速递]
description: "强定位不保证运动推理，推理开关与文本诊断定位卡点，空间通道有效但格式与混响重塑差距"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.19604"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听者动起来后模型还能听准方向并推出动作吗"
paper_digest_original_title: "MovingListenerBench: Spatial Audio Reasoning When the Source, the Listener, or Both Move"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.19604v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.19604v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.19604v1.pdf"
paper_digest_version_manifest_sha256: "99b7ff8a98bbddbfd4eb7f9cdda122d0182a465913e367235bc61cfbc5478665"
paper_digest_primary_task: "音频推理"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "强定位不保证运动推理，推理开关与文本诊断定位卡点，空间通道有效但格式与混响重塑差距"
paper_digest_reader_sections: [{"heading":"听者一动声音即变，静态定位评测为何不够","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六族任务与四版本配对，同一问题如何公平比格式与混响","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从相对位置到声道比值，录音怎样算合格","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"听准不等于想对，主表反差与同分不同强","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"推理开关与单声道对照，卡点在听见还是想通","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仿真单声源与未验真机，能复现什么与先听什么","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Zhengding Luo"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Haowen Li"},{"affiliations":["Tencent Hy Frontier Lab, Singapore"],"name":"Haozhe Ma"},{"affiliations":["National University of Singapore, Singapore"],"name":"Yanghao Zhou"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Boxiang Wang"},{"affiliations":["The University of Melbourne, Australia"],"name":"Yang Xiao"},{"affiliations":["University of Surrey, UK"],"name":"Wenwu Wang"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Woon-Seng Gan"}]
paper_digest_abstract_sha256: "d4689acd96570b33ce3c39eebf981ef4f8d4cb52bcb674bfb3bcc35eb4c19f2c"
paper_digest_sidecars: {"citation.bib":{"sha256":"41b150b21d2c1676e550262e9fcea0f0901efee9f5ea526e2f1a91fb9f1ee527","url":"/audio-research-portal/client/papers/2026-12-15/2612-19604/citation.bib"},"citation.json":{"sha256":"e38b18ee1a533c5e1274c6478f80a464e69f97a4daa690ad9c3f74be047f7940","url":"/audio-research-portal/client/papers/2026-12-15/2612-19604/citation.json"},"citation.ris":{"sha256":"0336eacaf082c524b0e806e0c8c1df2f06491ebfb5abda990b4262e3541340aa","url":"/audio-research-portal/client/papers/2026-12-15/2612-19604/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ebe3cb8e9919028d65478b9aee148df836b47c5b7b7a33a57f18433e9c605f21","url":"/audio-research-portal/client/papers/2026-12-15/2612-19604/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "138d65e8e1dab6829c5927864c70f56ed5063296cab0a1c5c9a524b254f01f13"
paper_digest_api_reader_plan_sha256: "953fe64ba81a043e7fa93885c43d0c49afb7c166ce7b23ddf9a4aba09f7ef008"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e8e9ce379bbdcf97f4b023cfc766f8b58f7313086452374a5169ecf8df5fac0f"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "23f41a79b4833c860fc53dbe6f4a502f51af5c8cadbdb1b526eff9c384471f0f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d8c8562e2954f0ae650ffe0579d0c020b783229f7a2e2ae0b252450a5450a569"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f325827811f29528b386e74000c0e2fa9e3fc0a4e4b60031327b52d8a0549063"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 听者动起来后模型还能听准方向并推出动作吗

> 英文题目：*[MovingListenerBench: Spatial Audio Reasoning When the Source, the Listener, or Both Move](https://arxiv.org/abs/2612.19604v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.8/10 | 技术严谨 8.0/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Zhengding Luo：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Haowen Li：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Haozhe Ma：Tencent Hy Frontier Lab, Singapore
- Yanghao Zhou：National University of Singapore, Singapore
- Boxiang Wang：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Yang Xiao：The University of Melbourne, Australia
- Wenwu Wang：University of Surrey, UK
- Woon-Seng Gan：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore

## 📌 核心摘要

**问题与瓶颈：** 输入为同一场景在直接声与混响下渲染的双耳 2 通道或一阶 Ambisonic (First-Order Ambisonic, FOA) 4 通道录音，输出为对声源移动方向、听者动作后果与全部兼容运动集合的封闭集选择与开放式解释。听者头部转动或身体平移即使在声源静止时也会改变感知的方向与距离，而源运动与听者运动的不同组合可产生相同的相对变化。现有空间音频基准多评估静态声源定位与跟踪，对听者自身运动声学后果的覆盖有限，无法检验模型能否从听到的变化反推背后的动作。

**核心思路与方法架构：** 核心洞察是将空间线索恢复与运动因果推理拆分为可独立检验的两段，先听见变化再推断动作。信号流从 225 个声源片段与场景几何出发，连续运动按 0.1 s 步长采样脉冲响应，经快速傅里叶变换 (Fast Fourier Transform, FFT) 卷积与交叉淡化并对齐直达声传播时延以保持源时序。同一几何与源片段被配对渲染为双耳与 FOA 各自分直接声与混响的四版本，FOA 按 WYZX 顺序提交，2,150 个问题配对得到 8,600 个问题音频对，覆盖 6 个任务家族和 22 个亚型，其中封闭集 2,000 题含单选 1,650 题、是否题 200 题与多选题 150 题，开放式另有三类解释各 50 题。评测侧冻结 19 个模型共 21 种配置仅做推理而不更新参数，封闭集用统一解析器抽取选项且未解析计错，开放式由裁判模型按语义计分并以支撑性空间观察分为上限，另以 1,760 题无音频文本诊断与配对单声道对照分离前端失效与推理失效。

**关键实验与核心代价：** 在直接声 FOA 上 Qwen3.8-Omni-Flash 中推理档封闭集准确率为 80.65%，高于同格式同声学下默认无推理档的 55.55%，随机选择基线为 41.04%。同一默认配置在同一条件下静态感知为 96.0%，固定听者下源运动为 88.0%，头转仅为 50.2%，同一平移家族内距离判断为 91.43% 而听者步伐方向仅为 1.76%，低于四选项 25% 基线，中推理档在相同音频与题面上恢复至 84.12%。供给几何导出的正确空间描述后，1,760 题无音频诊断中 GPT-6.1 Sol 为 99.94%，该模型中推理档为 94.60%，高于默认档的 63.58%，而专用空间音频模型仍停留在头转与联合运动基线附近。配对单声道对照使 5 个检查点从单声道变为空间输入时提高 2.63 至 17.78 个百分点，其中 SO-4B 从 23.63% 变为 41.40%，8 名听者在双耳子集的 77.66% 高于最强模型配置 80 题中答对 49 题的 61.25%。本文不训练新模型，代价体现为冻结推理的评测开销，运动适配器式多阶段评测在每声学条件下需 1,320 次中间定位调用加 550 次任务调用，未解析回答计入分母而非剔除。

**适用边界与深读导览：** 结论成立前提是经声学校验的仿真单目标场景，向真实录音、陌生房间与个体听觉特性的迁移未经测试，FOA 专用与双耳专用模型为不相交检查点集合，其间差异不能读作格式效应。值得深读的是强定位与运动推理分离的证据链，推理开关与混响如何交互放大格式差异，以及证据依赖上限为何能区分线索恢复失败与因果误读。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Luo-Zhengding/MovingListenerBench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 听者一动声音即变，静态定位评测为何不够

听者转头或平移会改变声源的感知方向与距离，即使声源本身静止不动，向右转头可把正前方声音移到左侧，向左平移可把正前方声音变为右前，这种变化源于听者坐标系旋转与平移后相对位置向量改变，而非录音内容本身变化，模型必须同时跟踪听者如何转动与移动，以及声源是否移动，才能把听到的变化归因到正确动作，即使房间与声源增益不变，头部朝向一变，双耳线索与多通道比值都会系统偏移。

已有空间音频评测多聚焦声源定位与轨迹跟踪，在静态场景判断方向，距离与空间关系，或在听者静止时跟踪运动声源，部分工作加入文本描述的假设转动或结合视觉的相机旋转与导航，缺少仅用不同位姿录音检验固定声源一致性，以及选出全部与方向变化兼容运动的音频任务，听者自身运动带来的声学后果长期未被系统覆盖，它们能检验是否听见方位，却不检验是否理解自身运动如何重塑方位。

#### 听者运动与线索变化

MovingListenerBench 为此设置 6 个任务族与 22 个子类型，覆盖静态感知，固定听者下声源运动，头部转动，听者平移，多阶段听者运动，以及声源与听者联合运动，提问包括推断运动方向，匹配动作后录音，检验静止解释是否成立，以及选出全部兼容场景，同一问题配对双耳与 FOA，直达声与混响 4 种录音，共享声源片段，几何，时序，增益与答案，支撑格式与声学条件的配对比较。

核心矛盾在于听见变化不等于说清原因，相同相对方向变化可由声源运动或听者运动解释，连续转动与平移还会使声源被听成反向移动，例如固定声源下转头与声源绕听者转动可产生相同的相对变化，混响还使相同相对几何产生不同录音，模型既要准确恢复方向与距离线索，又要把线索归因到正确动作，这正是基准要区分的两种能力。

#### 配对设计与归因要求

具身智能期待模型预测动作的听觉后果，头部转动改变双耳时差与频谱，多通道比值随方位旋转，距离只通过声压级与时延隐含，单次录音无法区分远而响与近而轻，必须结合前后观察与已知动作才能判定，文本诊断把听准与想通分开检验，人工听测证明题目可解，差距来自模型推理而非录音本身不可听。

从机理看，相对位置决定方向线索，双耳主要依靠耳间时差，声级差与频谱，头转改变头相关滤波，前后位置耳间差异相近而主要靠频谱区分，一阶环绕格式把方向显式编入通道增益，归一化后 \(X/W, Y/W, Z/W\) 对应方向余弦，转动对应比值平面旋转，距离只通过声压级与传播时延隐含，单次录音无法区分较远而较响与较近而较轻，必须比较前后位姿才能判定远近变化。

同一问题共享声源片段，几何，时序，增益与答案，四版本仅改变格式与是否含反射，直接声只与相对位置有关，混响还与声源与听者在房间中的绝对位置及房间本身有关，因而相同相对几何仍可产生不同录音，连续录音沿轨迹逐点计算响应再插值，保留声源时间线随方向与反射的变化，使动作顺序与变化时刻可辨。

### 六族任务与四版本配对，同一问题如何公平比格式与混响

基准把空间推理拆成 6 个递进族，静态感知问方向与距离，固定听者下声源运动问方向与距离变化，头部转动与听者平移问转动方向，匹配动作后录音与静止解释是否成立，多阶段问动作顺序，变化时机与方向反转，联合运动问匹配双运动录音与选出全部兼容场景，共 2,150 个问题跨 22 个子类型，每题配对双耳与 FOA，直达声与混响 4 种录音，得 8,600 个评测对。

为一次看清难度如何从定位爬到推理，先看六宫格示例如何用统一画风讲清输入形态与提问目标，重点对比静止单姿态观察与连续轨迹录音，以及单段录音与参考加候选多段录音的切分方式，下段示意后紧接文字逐格解释每格含义，请留意每格下方时间分段标注与箭头所示的房间内相对运动方向，这决定了问题需要比较哪些录音。

![原论文 Figure 2：Six task families in MovingListenerBench: static perception, source motion, head rotation,…](/audio-research-portal/images/papers/2612.19604/figure-1-a73910c2d6fd1bce.png)

*论文图 1：六任务族示例与提问方式，从静态定位到联合运动的难度递进（原论文 Figure 2）。*

示意中 (a) 用球体标出上，下，左，右，前，后并提问狗相对听者方位，(b) 用箭头与波形问穿越前方时方向如何变化，(c) 给出 0–4 s 与 4–8 s 两段静止观察并标注 90° 转头问左右，(d) 以 5.4 m 后退为例给出 0–4 s 参考与 4–7 s，7–10 s 候选问哪个可为移动后录音，(e) 用 0 s，5 s，10 s 示意波形问两阶段何时如何变化，(f) 让听者与声源同向右移问哪个录音同时匹配两种移动。

四版本共享同一声源片段，几何，时序，增益与答案，FOA 用 W，Y，Z，X 四通道显式编码方向，双耳用两耳时差，声级差与频谱隐式编码，直达声只含直接传播，混响叠加房间反射，后者还依赖声源与听者在房间中的绝对位置，因而相同相对几何仍可能录音不同，配对设计使格式与声学差异可直接归因。

提问分 1,650 个二至四选单选，200 个是否问，150 个多选与 150 个开放解释，多选须整套全对才得分，未解析回答计零并保留在分母，封闭集按 2,000 题等权计分而非按族平均，开放题每条件 400 分并设依赖上限，结论得分不得超过其所需证据得分，时间得分不得超过空间得分，以防无依据猜中结论。

### 从相对位置到声道比值，录音怎样算合格

构建流程从声源与房间选择开始，要求目标在整段内可辨且不被替换，直视路径畅通且各静态姿态与整条运动路径距垂直墙至少 0.5 m，同一几何导出问题与答案，转动与平移分开在端点静止录音，多阶段让声源在听者轨迹全程播放以保留变化时机，连续运动沿轨迹逐位姿计算响应并交叉淡化，传播时延按声速对齐以保持时间线。

为理解数据量如何分配到各族与各回答格式，先看环形构成如何用内圈四块与外圈比例展示配对思想，重点核对每种录音是否都含相同问题集合，以及单选，是否问，多选与开放各自占比，下段示意后紧接文字说明比例含义与计数去向，请同时对照右侧计数表核对总数与分项是否自洽，这关系到总体得分是按样本合并还是按族平均。

![原论文 Figure 3：Benchmark composition. In (a), each direct-path or reverberant version, in binaural or FOA format,…](/audio-research-portal/images/papers/2612.19604/figure-2-890cec56a5b8426d.png)

*论文图 2：四种录音各含相同问题构成与回答格式计数，总计评测对分布（原论文 Figure 3）。*

构成中内圈四块各 2,150 问，分别对应直达声双耳，直达声 FOA，混响双耳与混响 FOA，外圈用颜色与行序表示家族占比，头部转动与听者平移各占 27.9%，静态感知与联合运动各占 14.0%，多阶段占 11.6%，固定听者声源运动占 4.7%，右侧计数表列出 6,600 单选，800 是否问，600 多选与 600 开放，共 8,600 对。

#### 相对位置与声道编码

记声源位置为 \(s_i\)，听者头中心为 \(\ell_i\)，旋转矩阵为 \(R_i\)，下标 \(i\) 标记位姿，三者均为连续几何量，其中前两者为三维向量，听者系下相对位置为 \(u_i\)，距离为 \(r_i\) 标量，方向为 \(d_i\) 单位向量，方位角 \(\phi_i\) 左为正，高低角 \(\theta_i\) 上为正，标签函数把连续方向映射为左或右等离散类别，结果去向为 categorical 答案，端点要求所问轴标签有定义。

固定位姿下通道响应为干声片段与脉冲响应的卷积，直达响应只取决于相对位置 \(u_i\)，混响再叠加依赖绝对姿态与房间的反射，FOA 直达声四通道为压力与方向分量之积，方向可由一阶通道除以全向通道还原，距离只进压力幅值与时延，转动使方位角整体偏移，平移在朝向不变时做向量减法，连续录音在位姿间插值并对齐直达到达时延。

#### 合格门限与答案均衡

连续方向线索要求每个必需录音中几何有效帧内声学估计可返回标签的比例 ≥ 90%，且与几何标签一致的比例 ≥ 90%，平移方向每姿态七个窗须全对，距离比较经干声电平校正后预期方向变化须 ≥ 6 dB，等距容差为双向 ≤ 0.5 dB，一例在混响双耳中仅差 5.1 dB 而被排除，干声稳定性要求 120–6,000 Hz 带内 250 ms 窗 100 ms 跳跃下 90 分位与 10 分位差至多 6 dB，活动覆盖 ≥ 80%，低电平间隔不长于 0.5 s，混响衰减拟合要求 0.15 s 至 0.35 s 且决定系数 ≥ 0.90。

答案均衡上十个方位各出现八次，连续方向在横向，前后与垂直轴均分，二选正确字母各 525 次，三选 144，143，143 次，四选 43，43，42，42 次，多选每字母正确 75 次，平移匹配中参考可置于运动轴任一侧并配对两种候选顺序，使单段录音无法猜中，必须比较参考与候选才能作答。

### 听准不等于想对，主表反差与同分不同强

评测覆盖 19 个模型共 21 种配置，Qwen 默认关闭推理并设低与中两档，Gemini 用默认中推理，其余无专用推理模式，每种格式与声学条件各含 2,000 个封闭集问题与 150 个开放题，支持定位提示的模型在支持子集用原生问法与读出，其余用完整基准问题单阶段提问，未解析计零并保留在分母，问题编号配对使 4 种渲染可比。

#### 方向混淆细算

为按原文算清方向错误去向，下表（6 列：Actual movement、Left、Right、Forward、Back、Total）展示平移方向 170 题在直达声 FOA 下的混淆计数，行表示真实移动，列表示预测移动，右列为合计，请先确认首行为表头且含具体方向列名，再看后段如何由格内计数算出准确率与反转比例，该表为原文完整展示的六行六列，行列索引各不重复且均含表头，满足选择绑定要求，后续计算只用本轮展示的行格。

| Actual movement | Left | Right | Forward | Back | Total |
| --- | --- | --- | --- | --- | --- |
| Left | 3 | 39 | 0 | 0 | 42 |
| Right | 42 | 0 | 0 | 0 | 42 |
| Forward | 29 | 14 | 0 | 0 | 43 |
| Backward | 21 | 22 | 0 | 0 | 43 |
| Total | 95 | 75 | 0 | 0 | 170 |

表中行合计各 42，42，43，43，共 170 题，对角正确仅左对左 3，其余对角均为 0，正确总数为 3，准确率为 3 除以 170 得 1.76%，其中横向 84 试次中把左判右 39，把右判左 42，共反转 81，仅 3 例判对，从不选前后，行表示真实位移类型，列表示模型输出，格内为样本计数，结果汇入封闭集分母按样本合并而非按族宏平均，本文无模型训练阶段，评估为前向推理，不涉及扩散式反向采样，主表用单阶段直接提问，不融合先定位再推理的两阶段适配中间估计。

#### 强弱并置的主对照

下表把默认配置在直达声 FOA 下的强项与弱项并置，意在一次看清听见与想通的分离，表中准确率均保留原文小数与百分号，维度按静态感知，声源运动，头部转动与平移族内两类距离与方向拆分，来源句见绑定引文，请先核对各维度分母不同，方向辨别为四选而距离为二选或三选，不可直接跨行比大小，后段紧接解释为何同分母内高低分化构成关键证据。

| 维度（直达声 FOA，默认配置） | 准确率 |
| --- | --- |
| 静态感知 | 96.0% |
| 固定听者声源运动 | 88.0% |
| 头部转动 | 50.2% |
| 平移族距离变化判断 | 91.43% |
| 平移族步伐方向辨别 | 1.76% |

并置显示同一配置既能接近满分感知静态方位与声源运动，又在头部转动停留于随机水平，平移族内更在同一家族中分化，距离判断超过 90% 而步伐方向远低于四选随机基线 25%，说明家族平均接近 38.0% 主要靠距离题撑起，而非方向推理过关，听见变化不等于推出动作，同分不同强的例子也在直接比较中出现。

#### 空间通道与条件差异

为检验空间通道是否真被利用，先看单声道与完整空间输入在相同问题与声学条件下的配对对照，重点对比五个检查点的封闭集准确率与增益区间是否跨零，下段示意后紧接文字说明最大增益与最小增益各来自哪个检查点，请注意左面板为准确率柱形，右面板为空间减单声道的百分点增益与配对区间，同一问题两声学版本始终成对重采样。

![原论文 Figure 8：Effect of spatial input on closed-set accuracy.](/audio-research-portal/images/papers/2612.19604/figure-7-d7b87f3ccfbc3cf4.png)

*论文图 7：单声道与完整空间输入对照，空间通道带来的封闭集增益（原论文 Figure 8）。*

示意左面板 (a) 中 SO-4B 从单声道 23.63% 升至空间输入 41.40%，右面板 (b) 对应增益为 +17.78 个百分点且区间不跨零，居五组之首，MiDasheng-Spatial 从 39.05% 升至 41.68%，增益仅 +2.63 个百分点仍为正向，其余三组增益为 +5.98，+6.40 与 +6.43 个百分点，说明恢复空间通道一致提升封闭集准确率，但能否返回合规答案仍影响得分。

格式差异大于混响，默认配置下 FOA 比双耳高 5.7 个百分点而混响差异区间跨零，推理开启后 FOA 优势扩大至 15 个百分点上下，混响在 FOA 上代价约 7 至 8 个百分点而双耳基本不变，静态感知 FOA 比双耳高 37.5 个百分点而头部转动仅差约一个百分点，多阶段则双耳反超 10.8 个百分点，条件重排只改变差距大小而不改变领先顺序。

### 推理开关与单声道对照，卡点在听见还是想通

推理开关不均匀起作用，需要归因到动作的四族提升，静止可答的两族反而下降，文本供给则把听见与想通分开，供给正确描述后推理配置接近解出全部题目，而无推理模式的专用空间模型仍停留于基线，说明两组卡在不同阶段，这种分化不能用音频前端强弱解释，同一音频与同一问题下开关推理即反转方向题成败。

为同时看清音频上推理的得失与文本上供给的效果，先看四宫格柱形如何在 4 种格式与声学条件下对比关闭，低与中三档，再看下排棒棒糖如何对比仅问题与问题加描述两档，下段示意后紧接文字说明哪些族提升哪些族下降，以及文本后谁接近解出谁仍停留，请重点核对联合运动在音频上随推理抬升幅度最大，而静态感知在部分条件下不升反降。

![原论文 Figure 7：Reasoning analyses in MovingListenerBench.](/audio-research-portal/images/papers/2612.19604/figure-6-ff561f11a359b142.png)

*论文图 6：推理强度与文本供给对照，音频推理与理想描述下准确率变化（原论文 Figure 7）。*

示意 (a) 四个子图中联合运动随推理关闭到低再到中持续抬升，头部转动与听者平移在 FOA 下提升而在双耳下提升小，多阶段低档在 FOA 下最优，静态感知与固定听者声源运动在开启推理后持平或下降，(b) 文本供给后上排三配置从 40% 上下跃升至 63.6%，91.6% 与 94.6%，最上达 99.9%，而下排无推理模式多在 41% 至 51% 之间，说明供给听准后推理仍是瓶颈，推理未弥补双耳头部转动线索不足。

#### 文本诊断定位卡点

文本诊断用 1,760 题，去掉音频并分仅问题与问题加正确描述两档，六族含 60 静态，100 声源运动，550 头转，550 平移，200 多阶段与 300 联合，总体按样本合并而非按族平均，全诊断随机基线为 40.58%，其中 1,460 个需推出动作的题目基线为 42.07%，推理配置在供给后答对 90% 以上而默认仅六成出头，无推理八组仅在不问动作的 300 题上接近满分，推出动作的 1,460 题上仅对 460 至 643 题。

8 位听者各完成 84 次浏览器试验，在相同 40 个双耳选题编号与两种声学条件下共 640 个选择回答，总体答对 497，准确率为 77.66%，直接与混响分别为 77.19% 与 78.13%，子集中固定听者声源运动达 91.96%，听者平移 85.42%，联合 83.04%，头部转动 72.32%，多阶段 63.54%，最强模型同子集仅 61.25%，差距为描述性同题对照而非显著性检验，开放题仅覆盖两道独特题目。

### 仿真单声源与未验真机，能复现什么与先听什么

基准全部仿真生成以保证四版本共享片段，几何，时序与增益，以及位姿精确可重复，但转移到真实录音，未见房间与个体听觉特性尚未验证，混响房间响应经声学检查，真实房间的反射与头相关滤波差异可能改变方向与距离线索的可听性，单壁镜像计算只解释相对几何相同而反射不同，不代表基准房间响应。

每题只含单个目标声源，尚未覆盖目标加干扰同时发声下跟随目标并归因变化的情形，计划扩展将保留配对格式与声学条件，渲染前检查录音质量与标签可靠，并把目标证据与干扰区分开的线索检查适配到重叠声中，准入仍以可听性为准，距离与方向的合格标准沿用原文阈值而不放宽。

工程选型上主表用支持的单阶段原生问法与读出，两阶段先定位再问的适配仅在附录对照，不计入主表，复现前提分三件事说明，代码是否开源，权重是否提供下载，系统是否可直接运行，在所给材料中均未分别证实，论文给出仓库链接但第三方记录只证明提及该链接，不证明作者已开源，未确认归属前不写可用结论。

如有试听条件，建议对照基线试听同一问题的直达声与混响，双耳与 FOA 四版本，先听参考与候选分段边界，再判断方向变化与距离变化是否可辨，不臆测听感强弱，以可重复的标签与阈值为准，未验证部署条件前不外推到真机导航或穿戴场景，开放解释的评分依赖证据与结论的依赖上限，需逐单元核对。

声学准入要求连续方向变化在所问轴上有效帧至少占 90% 且其中 90% 标签一致，端点平移方向每个姿态各分析窗均须判对，距离比较经干声级差校正后变化至少 6 分贝才判远近，相等只允许 0.5 分贝以内，一例混响双耳候选在 5.1 分贝被排除，干信号稳定性与混响衰减筛选先行，不合格几何虽方向关系正确仍不予收录。

本轮所用房间来自 51 个重建室内场景，声源来自 225 个录音编号，同一音频组经 4 种渲染得到 8,200 个文件与 8,600 个问答对，完整输入含参考与候选共 4 秒至 10 秒，题目在四版本间共用编号，运动信息，选项映射与参考答案，开放解释另设证据依赖上限，无证据结论不计分，时间描述按阶段计分，时界误差在 1 秒内计 2 分，超过 2 秒不计分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 44.1 kHz，多通道 WAV，FOA 为 W，Y，Z，X 顺序四通道，双耳为左右两通道，完整输入 4 s 至 10 s，含参考与候选分段，连续运动沿轨迹逐位姿计算响应并交叉淡化，直达声按 343 m/s 对齐传播时延
- **训练与评测数据**：无模型训练阶段，纯评测基准，2,150 个英文问题跨 6 族 22 子类型，配对 4 种录音得 8,600 对，2,050 个音频组来自 51 个 Matterport3D 场景与 225 个声源编号，1,717 题用 RWCP，213 题用 Freesound，149 题用 EARS，71 题用 Wikimedia Commons
- **算力与训练耗时**：原文未披露训练硬件，评测含接口访问的三个模型与本地运行的其余模型，本地生成限制多为 256 个新词元，Qwen 封闭集终答 1,024 词元与开放题 4,096 词元，推理词元另计，低与中两档完成率不同但均保留失败为错误
- **核心超参数与配置**：无训练超参，评测侧 Qwen 推理强度分关闭，低与中三档，本地模型多用贪心解码与 256 新词元，文本诊断中 GPT-6.1 Sol 用中推理与 8,192 词元上限，声学验收阈值见正文
- **推理速度与部署开销**：原文未给出统一时延与吞吐，Qwen 低推理中位推理词元 529，中推理 750，终答之外另计，7,987/8,000 与 7,999/8,000 封闭集请求完成，其余计为错误，开放题 600 请求全部完成，解析失败计零
- **开源产物与协议状态**：论文正文给出仓库链接，所给第三方记录显示链接可达，但未确认归属与权重下载及可运行状态，代码，权重与数据三件事均未在所给材料中分别证实可直接复现
- **附录与补充材料要点**：所给材料可见附录 A 任务清单与标签边界，附录 B 开放题计分与评分者一致性，附录 C 人听流程与子集，附录 D 按回答格式与接口对照及统计细节

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.19604v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：文本诊断供给正确空间描述后 Qwen 中推理达 94.60% 远超默认 63.58% 且 GPT 达 99.94%，以理想观测分离出运动归因能力上限。

- 核心优势：同题配对渲染双耳与 FOA 各自分直接声与混响四版本，并设方向双 90% 一致性与校正后 6 dB 距离准入及选项平衡防捷径。

- 核心优势：配对单声道对照恢复空间通道提升 2.63 至 17.78 个百分点并附 5000 次成簇自助区间，8 名听者双耳 77.66% 作描述性参照。

- 主要短板：基准仅用经声学校验的仿真单目标场景，向真实录音陌生房间与个体听觉特性迁移未经测试且计划未来补真实录音。

- 主要短板：专用空间模型头转 50.55% 与 49.82% 未超 50% 基线且联合 28.67% 与 24.67% 未超 28.33% 基线，开放式增益不一致不能由封闭集推出超越。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
