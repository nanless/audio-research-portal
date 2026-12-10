---
title: "Listen, Speak, and Move: Controllable Whole-Body Conversational Interaction from Avatars to Humanoids"
date: 2026-12-09
draft: false
tags: [语音驱动手势生成, 流匹配, 语音, 流式处理]
categories: [论文速递]
description: "针对语音定得了节拍却定不了行为类型与幅度的问题，LISMO 以冻结语音模型加四路区域专家与活动量控制实现 4 s 因果全身生成，在上半身速度分布距离上以 6.0 对 14.0 超过最近基线并保留跨三款人形机器人的活动控制，代价是 4 s 分块响应与 2.2 s 首包延迟且依赖起始姿态与客观运动学评测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12202"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "给具身对话智能体装上可控的全身：LISMO 如何听与说并移动"
paper_digest_original_title: "Listen, Speak, and Move: Controllable Whole-Body Conversational Interaction from Avatars to Humanoids"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12202v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12202v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12202v1.pdf"
paper_digest_primary_task: "语音驱动手势生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对语音定得了节拍却定不了行为类型与幅度的问题，LISMO 以冻结语音模型加四路区域专家与活动量控制实现 4 s 因果全身生成，在上半身速度分布距离上以 6.0 对 14.0 超过最近基线并保留跨三款人形机器人的活动控制，代价是 4 s 分块响应与 2.2 s 首包延迟且依赖起始姿态与客观运动学评测。"
paper_digest_reader_sections: [{"heading":"语音能定节拍却定不了类型与幅度","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结语音模型外挂四路身体的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"块因果表征、单向注意力与无标注活动量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"更低的速度分布距离与唯一的说话同步","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"活动量程、块连续性与人形落地的保持","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"4 s 分块、区域独立与客观评测的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Stanford University","IntBot Inc."],"name":"David D. Yuan"},{"affiliations":["Stanford University"],"name":"Juze Zhang"},{"affiliations":["Stanford University"],"name":"Heng Yu"},{"affiliations":["Stanford University"],"name":"Ali Sartaz Khan"},{"affiliations":["Stanford University"],"name":"Nihar Mudigonda"},{"affiliations":["Stanford University"],"name":"Logan Wang"},{"affiliations":["Stanford University"],"name":"Yue Zhao"},{"affiliations":["Stanford University"],"name":"Ehsan Adeli"}]
paper_digest_abstract_sha256: "9a01ade1325b211bc0468d5ece86fab4ec05e9c02d76f4d9f9052a2fd4b8e5d3"
paper_digest_sidecars: {"citation.bib":{"sha256":"d302df7802932002b441bef678f8c96294053b06255b025f3ba81bf19e026def","url":"/audio-research-portal/client/papers/2026-12-09/2612-12202/citation.bib"},"citation.json":{"sha256":"16e113d3172dc3d4f5e6679636b48434912e6bc89f7ace58c6441b201dc71965","url":"/audio-research-portal/client/papers/2026-12-09/2612-12202/citation.json"},"citation.ris":{"sha256":"145d2b28960d42af71be83f953f6e8159db46abb8cccc14935723e2c4ea58162","url":"/audio-research-portal/client/papers/2026-12-09/2612-12202/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cf0260b7b0335defd7998808208692c2c16204b02ee98f06a86d2c6e453dada5","url":"/audio-research-portal/client/papers/2026-12-09/2612-12202/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "54601e025966c334e86cd3fb97c091e4843d11f49dfea73859716c590259674b"
paper_digest_api_reader_plan_sha256: "2efcedde0a344e26ef876d762f6bc75d35ab80dabdfaf66eeab9075b7044aafb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c6f6e602b548f412fd532323359eb8843cd5df9e382fa294974bc65eecf85154"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "c92c1c900c72cf2ca055823adb167aa96fc9a7166e7dd10b114304c557e19d05"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1822a22cab7ef063e1cd92bb061ae7cb059aa3f2eef28ddc72c0e9151b36051b"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aaba087ac6cfa9e22cd7dfeddf8fd049734847cbe332581ed7c37343130ee8c5"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 给具身对话智能体装上可控的全身：LISMO 如何听与说并移动

> 英文题目：*[Listen, Speak, and Move: Controllable Whole-Body Conversational Interaction from Avatars to Humanoids](https://arxiv.org/abs/2612.12202v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.6/10 | 技术严谨 8.3/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 8.4/10 | 工程/实践 8.2/10


## 👥 作者与机构

- David D. Yuan：Stanford University；IntBot Inc.
- Juze Zhang：Stanford University
- Heng Yu：Stanford University
- Ali Sartaz Khan：Stanford University
- Nihar Mudigonda：Stanford University
- Logan Wang：Stanford University
- Yue Zhao：Stanford University
- Ehsan Adeli：Stanford University

## 📌 核心摘要

**问题与瓶颈：** 会话具身智能体需根据双人对话音频生成全身运动，输入为智能体自身与对话伙伴的两路同步语音，输出为面部、上半身、手部与下半身在 25 fps 下的关节旋转与根速度序列。现有主流路线多为离线单说话人手势合成或仅覆盖上半身，依赖未来音频且从固定姿态重启，因而无法在轮次切换时保持连续，也无法在机器人上执行已发出的帧。更根本的欠定在于语音主要决定何时运动，行为类型随说话或倾听角色而异，运动幅度则因人而异，原文数据显示响度、音高扩展与语速合计至多解释片段活动度的 R2 = 0.39，上半身说话时仅为 0.14，纯音频模型易塌缩至训练均值。

**核心思路与方法架构：** 与最接近的冻结语音模型外挂身体路线相比，LISMO 的增量在于按角色路由双路语音、经单向共享注意力驱动四个区域专家，并以无标注活动度显式控制幅度，同时保持语音模型输出不变。以 4 s 对话组块为例，两路语音以 12.5 Hz 离散化为语音词元并按当前角色选择一路送入冻结的 0.5B 语音语言模型，同一表示在说话与倾听时复用。四个 184M 区域专家在每层读取语音模型的键与值并结合自身运动词元做注意力，语音侧不回看运动，指令经由语音模型提示或口语到达身体而无需独立文本编码器。运动侧以 4 s 为组块建模，每个组块为 25 个 6.25 Hz 连续隐变量，经块因果变分自编码器解码为 100 帧 25 fps 姿态，已发射帧永不修改，整流流模型以 20 步欧拉积分联合去噪一个组块，训练时冻结分词器、语音模型与变分自编码器，仅更新区域专家。

**关键实验与核心代价：** 在由 534 个上半身与手部跨度构成的留出对话上以相同跨度与相同随机种子与 ConvoFusion、Audio2Photoreal 和 MIBURI 对比，以跨数据源几何平均的上半身 FDBAk（速度 Fréchet 距离，越低越好）衡量，采样活动度时 LISMO 为 6.0，低于最接近的 Audio2Photoreal 的 14.0。说话期上半身运动与自身语音包络的同步得分为 3.0，真实运动为 3.8，基线为 -1.9 至 1.2，且仅 LISMO 的 95% 区间高于零。无活动度输入时生成活动度对真人活动度的 R2 为 -0.20 至 0.28，给定真值活动度后在各区域与角色为 0.51–0.78。代价侧，消融去掉保留解码器前缀使组块边界抖动比升至 12.17 并使 Fréchet 距离变为 1.37 倍，采样步数从 20 减至 5 使距离变为 1.41 倍，首个回复组块在语音生成开启时需 2.2 s，生成约快于播放 5 倍，论文未提供人工主观听测或观感评分，仅用运动学与同步客观指标。

**适用边界与深读导览：** 结论成立依赖 4 s 组块因果与起始姿态已知，36% 评估跨度起始为坐、弯或躺，基线因从默认姿态重启而偏离，LISMO 仍需 2.2 s 首包延迟且倾听响应以组块为粒度。四个区域独立生成，仅共享语音、角色与时钟，细粒度跨区域耦合如手触脸未显式建模，背景人声至 5 dB 信噪比时指标稳定但更强干扰与野外麦克风未覆盖。项目页提供 avatar 与 AgiBot A2 同步执行示例，可对照同一语音在不同活动度下的腕速变化阅读，后文宜紧扣角色路由如何保持跨轮次记忆、活动度标尺如何映射到物理速度，以及块因果解码为何是机器人不修改已发帧的关键。

## 🔗 开源与复现资源

- 演示资源：<https://listen-speak-move.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音能定节拍却定不了类型与幅度

语音语言模型已能进行流畅低延迟的口语对话，人形机器人也能跟踪多样的全身运动，两者结合让对话智能体同时拥有屏幕化身与房间中的身体成为可能。身体不只是随语音摆动，说话者需要用手强调与图解内容，倾听者需要点头、前倾与姿态变化来表示参与，不同人之间运动幅度差异也很大。已有工作多只覆盖说话手势或离线双人生成，对倾听行为、全身覆盖与机器人部署支持不足。

要判断已有路线缺在哪里，需要把倾听、全身、在线、发声、控制与机器人放在同一张表里比较，表中每一行代表一类方法，每一列代表一种能力要求。这种对照能直接看出单人独白、双人离线、文本引导、语音加身体与机器人手势各自保留了什么又丢掉了什么，也能定位新模型必须补齐的显式控制。

|  | Listen | Whole | Online | Speaks | Control | Robot |
| --- | --- | --- | --- | --- | --- | --- |
| Monologue [49, 76] | – | ✓ | ∘ | – | – | – |
| Dyadic [63, 59, 73, 65] | ✓ | ∘ | ∘ | – | gaze | – |
| Text-guided [12, 69] | – | ∘ | – | – | text | – |
| Voice+body [93, 58, 60, 55] | ∘ | ∘ | ∘ | ✓ | text | – |
| Robots [89, 92] | – | – | ✓ | ∘ | – | ✓ |
| LISMO (ours) | ✓ | ✓ | ✓ | ✓ | role, activity, text | ✓ |

该对照显示单人类方法不生成倾听行为，双人类方法只在部分工作中覆盖面部、手部与腿部，在线能力多为部分满足，语音加身体类虽能发声但控制多为文本且机器人验证缺失。LISMO 在该表中是唯一在倾听、全身、在线、发声、角色与活动量加文本控制以及机器人验证六列同时满足的行，这为后文的角色路由与活动量设计提供了直接动机。

论文把缺失归纳为两个未定因素，角色决定行为类型而活动量决定运动幅度。同一段 4 s 窗内个人的活动量更能被其在对话别处的活动量预测，而几乎不能被语音响度预测，纯音频模型因此坍缩到训练均值。面向共享物理空间的人形应用，必须显式治理何时做手势、伸展多远以及如何执行后退等口头请求，且已发出的帧不允许修改。

### 冻结语音模型外挂四路身体的整体流程

与最近的语音加身体基线相比，LISMO 的实质增量是保留冻结的语音变换器不变，只增加身体一侧。语音侧把 9B 模型蒸馏为 0.5B 后冻结，身体侧为面部、上半身、手部与下半身各训练一个约 184M 的区域专家，专家在每一层单向读取语音的键与值而语音不读取身体。角色把两路语音做路由选择，活动量作为每区域每角色的数值控制，指令直接经过语音模型而不另设文本编码器。

下图把左中右 3 段放在一处，左侧为两路语音与运动指令进入冻结语音模型，中部为四个专家各自去噪与解码，右侧为 avatar 与三款人形的重定向与跟踪。阅读时可先看语音与身体的信息方向，再看活动量、角色、当前姿态与运动历史从哪里进入，最后看已发射帧不再修改的约束落在解码与调度何处。

[![原论文 Figure 2：Overview of LISMO. Agent and partner speech are tokenized at 12.5 Hz and routed by the current…](https://arxiv.org/html/2612.12202v1/fig2_overview.png)](https://arxiv.org/html/2612.12202v1/fig2_overview.png)

*论文图 2：冻结语音模型与四路区域专家经单向注意力汇合再经因果解码与重定向驱动 avatar 与三款人形的流程（原论文 Figure 2）。*

图中语音模型标有冻结含义的雪花标记并输出键与值，4 路专家各标注 20 次去噪循环并各自连接因果解码器，解码输出汇合为完整 avatar，下方再经重定向与跟踪分到 AgiBot A2、Unitree G1 与 AgiBot X2。活动量、角色、当前姿态与运动历史 4 条输入同时指向全部专家，底部虚线把输出运动送回历史，体现跨块记忆不断开。

为看清张量流，取一段 1 s 的双人输入为例，原文未披露音频采样率，只披露编码后时钟。1 s 双轨音频按 12.5 Hz 得到约 12 至 13 个语音码，4 s 块对应 50 个当前码加 50 个历史码。运动侧 1 s 按 25 fps 为 25 帧，按 4 倍压缩约为 6 至 7 个潜变量，完整 4 s 块为 25 个潜变量。四个区域共享音频时钟、角色时间线与块边界但各自解码，面部、上半身与下半身潜变量维度为 64，手部为 128。

\[\begin{aligned} \displaystyle p_{\theta_{p}}\!\big(Z^{p}_{1:K}\mid A,R,S^{p},q^{p}_{0}\big) \\ \displaystyle=\prod_{k=1}^{K}p_{\theta_{p}}\!\big(Z^{p}_{k}\mid C_{k}(A),H^{p}_{\lt k},q^{p}_{k},R_{k},S^{p}_{k}\big). \end{aligned}\]

该式把第 \(p\) 个区域的整段潜变量序列 \(Z^{p}_{1:K}\) 分解为逐块条件生成的乘积，条件包括路由后语音 \(A\)、角色时间线 \(R\)、区域活动控制 \(S^{p}\) 与起始姿态 \(q^{p}_{0}\)，第 \(k\) 块还依赖已完成语音的键值 \(C_{k}(A)\)、有界历史 \(H^{p}_{\lt k}\)、块边界姿态 \(q^{p}_{k}\) 与块内角色和活动量。若语音只决定何时运动，该分解的直觉是把何时留给 \(C_{k}(A)\)，把何种行为留给 \(R_{k}\)，把动多少留给 \(S^{p}_{k}\)。极端下若历史为空则首块只靠起始姿态与语音起步，若角色在块内切换则同一块内前后令牌可选不同活动值。下游每块独立去噪 25 个潜变量并经块因果解码只发射新 100 帧，已发射帧不再修改，从而满足机器人执行要求。

### 块因果表征、单向注意力与无标注活动量

#### 区域划分与因果压缩

全身被切为四个无重叠区域，面部为下颌加 100 个 FLAME 系数，上半身为脊柱到手腕的 13 个关节，手部为 30 个手指关节，下半身为 8 个腿关节加骨盆朝向与根速度，关节均为 25 fps 下的父关节局部 6D 旋转。每个区域有独立的卷积变分自编码器做 4 倍时间压缩，4 s 的 100 帧对应 25 个潜变量，编码器只看已完成的 4 帧块，解码器对潜变量严格因果。推理时解码器保留已产潜变量前缀并只发射新帧，不等待未来潜变量，不在块边界重启。

\[\mathrm{Attn}\big(Q_{m},\,[K_{s};K_{m}],\,[V_{s};V_{m}];\,M\big),\]

该式目标是让身体令牌同时看到语音与自身历史而不反向污染语音，其中 \(Q_{m}\)、\(K_{m}\)、\(V_{m}\) 为运动侧查询、键与值，\(K_{s}\)、\(V_{s}\) 为冻结语音侧键与值，\(M\) 为分块因果掩码。同一区域内令牌按历史运动、已提交语音上下文与当前运动排序，25 个当前运动令牌互见并可见已完成块的语音上下文，历史不看未来块。运动 6.25 Hz 与语音 12.5 Hz 按每个运动位置跨两个语音位置对齐，直觉是语音表示在所有层被只读复用。极端下若语音条件丢弃则退化为只看历史与角色的先验，若掩码放开未来则在线性质被破坏。下游语音生成回复时运动专家同样只读新语音令牌，回复本身不受身体影响。

\[\begin{gathered}z_{\sigma}=(1-\sigma)\,z_{0}+\sigma\,\epsilon,\qquad v^{*}=\epsilon-z_{0},\\ \mathcal{L}_{\text{flow}}=\mathbb{E}\big[\,\overline{\|v_{\theta}(z_{\sigma},\sigma;\,C,H,q,R,S)-v^{*}\|^{2}}\,\big],\end{gathered}\]

该式目标是从噪声恢复当前块的变分自编码器后验均值 \(z_{0}\)，\(z_{\sigma}\) 为按噪声水平 \(\sigma\) 插值的加噪块，\(v^{*}\) 为目标速度，\(v_{\theta}\) 即区域专家本身，损失为观测条目上的均方误差。直觉是把去噪学成一条直线方向的速度场而非逐像素重建，20 步欧拉积分一次走完一个 4 s 块。极端下步数降到 5 步仍能保持块边界光滑但真实性下降，训练时约 15% 样本丢音频条件可在推理做无引导或有引导采样。下游每个专家每积分步一次 184M 前向，四个区域可并行并各自解码，输出成为下一块的历史。

\[E(T)=\sqrt{\tfrac{1}{2}\sum_{j}w_{j}\,\tfrac{1}{|T|}\textstyle\sum_{t\in T}\big\|R_{tj}-\bar{R}_{j}\big\|_{F}^{2}},\]

该式目标是无标注度量每关节局部旋转偏离均值的程度，\(R_{tj}\) 为 \(t\) 时刻关节 \(j\) 的局部旋转，\(\bar{R}_{j}\) 为其在窗 \(T\) 内的均值，\(w_{j}\) 为按皮肤表面积与左右对称固定的解剖权重。原始分数按 4 s 格计算并按 episode 与角色平均，下半身不计根运动而面部改用界标速度，再经训练中位映射为 0.5、99 分位映射为 1 的对数尺度得到 \(s\)。直觉是动得越偏离平均姿态分数越高且不携带身份，极端下静坐倾听接近 0 而大幅走动接近 1。下游每个区域每角色各有两个控制 \(s_{spk}\) 与 \(s_{non-spk}\)，当前令牌按角色选择其一经线性投影进入，改一个区域不影响其他区域的比特位。指令则经语音模型的提示或用户口语进入共享注意力，再用 HumanML3D 描述转成的口头请求做微调以学会按要求移动。

### 更低的速度分布距离与唯一的说话同步

#### 协议公平性与主表

评测用五类来源留出录制的固定随机 10%，得到上半身与手部 534 个跨度、下半身 526 个跨度与面部 239 个 episode，全部从记录起始姿态自由前向展开，用 20 步欧拉、无音频引导与种子 42 和 99，区间经来源内自助 500 次得到。真实性用姿态与速度弗雷歇距离及跨骨骼方向距离，活动跟踪用同音频下生成活动量预测真实活动量的 \(R^{2}\) 与平均绝对误差，同步用自身语音包络相关减去同源他人语音的差值。下表先明确三个已发布模型的输入窗口与记忆差异，这是判断在线与起始姿态公平性的前提。

| Method | Released model | Inputs and windows | Start pose | Memory |
| --- | --- | --- | --- | --- |
| ConvoFusion [59] | diffusion and VAE checkpoints, 1000 steps, guidance 7.5, fixed identity | own audio, transcripts of both tracks; offline, 5.12 s windows | – | – |
| Audio2Photoreal [63] | body model, 500 steps, guidance 2 | audio of both tracks; offline, windows up to 20 s at 30 Hz | – | – |
| MIBURI [58] | released streaming model, fixed speaker | own audio and transcript; incremental | – | ✓ |
| LISMO | this work | routed speech of both tracks, role, activity; streaming, 4 s chunks | ✓ | ✓ |

该基线表显示 ConvoFusion 与 Audio2Photoreal 为离线窗口并使用未来音频，MIBURI 为增量但只用自有音频与文本，三个基线均不从观测身体起步且前两者无跨窗记忆。LISMO 为流式 4 s 块并从观测起始姿态起步且跨块记忆不断，这意味着 LISMO 在起始连续性占优而基线在未来音频占优，对比时需同时记住这两侧的不对称。

| Method | All Up. | All Low. | Listening Up. | Listening Low. | Timing sync↑ | Activity error↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Real motion | – | – | – | – | 3.8 | – |
| ConvoFusion∗ [59] | 18.7 | 22.4 | 8.1 | 26.6 | −0.7 | 0.21 |
| Audio2Photoreal∗ [63] | 14.0 | 19.7 | 21.7 | 20.1 | 1.2 | 0.22 |
| MIBURI [58] | 18.1 | 8.1 | 10.0 | 13.3 | −1.9 | 0.23 |
| LISMO, activity input: |  |  |  |  |  |  |
| none | 6.6 | 6.4 | 4.4 | 7.3 | 1.7 | 0.18 |
| sampled | 6.0 | 6.5 | 7.2 | 9.2 | 3.0 | 0.20 |
| ground truth† | 5.8 | 5.3 | 6.5 | 8.1 | 2.5 | 0.12 |

主结果在几何平均的跨骨骼速度距离上，抽样活动量时上半身为 6.0，对最近的 Audio2Photoreal 的 14.0 实现减半以上，下半身无活动输入为 6.4，对 MIBURI 的 8.1 更低。倾听上半身无活动输入为 4.4，明显低于抽样时的 7.2，说明活动条件以边缘分布的小偏移换取按人控制。上半身同步分抽样时为 3.0 而真实为 3.8，是唯一区间位于零上的说话同步，基线在负 1.9 至 1.2 之间。按人活动误差无活动输入为 0.18，低于三个基线的 0.21 至 0.23，特权真实活动量可进一步降到 0.12。

[![原论文 Figure 3：Speech predicts little of how much a person moves.](https://arxiv.org/html/2612.12202v1/fig3_control.svg)](https://arxiv.org/html/2612.12202v1/fig3_control.svg)

*论文图 3：响度难预测活动量而给定真实活动量后各区域逐 episode 跟随明显变好且速度随请求值上升（原论文 Figure 3）。*

该图左端箱线显示真实上半身说话活动量在每个响度分位内都很分散，中部四组散点显示无活动输入时偏离对角线而给定真实活动量后贴近对角线，右端折线显示速度随请求活动量单调上升。结合正文，无活动输入时生成活动量对真实的 \(R^{2}\) 为负 0.20 至 0.28，给定真实活动量后在各区域与角色为 0.51 至 0.78。用同对话别处测得的参考活动量可使按人误差从 0.183 降到 0.135，闭合到特权 0.121 差距的四分之三。

| Method | Online | Upper body BEAT2 | Upper body Daily | Upper body Dyadic | Upper body Multi | Upper body Seamless | Lower body BEAT2 | Lower body Daily | Lower body Dyadic | Lower body Multi | Avg. rank↓ All | Avg. rank↓ Listening |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ConvoFusion [59] |  | 24.2 | 26.9 | 27.6 | 16.4 | 7.7 | 14.0 | 27.7 | 51.1 | 12.6 | 4.4 | 4.0 |
| Audio2Photoreal [63] |  | 18.0 | 11.8 | 12.5 | 8.5 | 23.8 | 16.5 | 21.0 | 42.3 | 10.2 | 3.9 | 4.4 |
| MIBURI [58] | ✓ | 14.3 | 6.9 | 27.7 | 21.3 | 33.5 | 1.7 | 10.8 | 26.8 | 8.6 | 3.3 | 3.1 |
| LISMO, no activity input | ✓ | 13.9 | 4.2 | 9.8 | 3.0 | 7.4 | 7.2 | 3.8 | 19.0 | 3.3 | 1.7 | 1.3 |
| LISMO, sampled s | ✓ | 4.1 | 7.5 | 9.3 | 4.2 | 6.7 | 3.6 | 8.2 | 19.5 | 3.1 | 1.7 | 2.1 |
| LISMO, ground-truth s (privileged) | ✓ | 4.7 | 5.1 | 9.1 | 4.4 | 6.8 | 2.4 | 4.3 | 16.8 | 4.3 | – | – |

分源表显示无活动输入在 9 列中 8 列击败全部基线，抽样活动量在 9 列中 7 列击败全部基线，例外集中在下半身 BEAT2 的 MIBURI 的 1.7 与上半身日常的 MIBURI 的 6.9 对抽样 7.5。在 526 个下半身跨度中 36% 起始为坐、弯或躺，LISMO 首帧与记录起点的骨余弦均方根为上半身 0.30 与下半身 0.20，对基线的 0.35 至 0.48 与 0.53 至 0.62，前 4 s 膝与躯干大腿角移动 9 度至 15 度，对基线的 60 度至 81 度而真实为 1.6 度至 2.8 度。

### 活动量程、块连续性与人形落地的保持

#### 请求值到运动幅度的单调映射

把 \(s\) 从 0.1 扫到 0.9 时 246 条曲线中有 245 条单调，腕、指、腿与面部速度增长 3.3 倍至 5.3 倍，每步提高活动量的比例在各区域与角色为 97.6% 至 100%，身体斜率为 0.63 至 0.74 而面部为 0.30 至 0.46。下图在相同语音下比较说话与倾听两行的请求值与生成值，灰色为真实训练格按 episode 标签分箱的分布，蓝色与橙色为模型在 80 个 8 s 窗与双种子下的箱线。

[![原论文 Figure 6：Generated vs. real activity of 4 s cells, speaking (top) and listening (bottom).](https://arxiv.org/html/2612.12202v1/supp_activity_roles.svg)](https://arxiv.org/html/2612.12202v1/supp_activity_roles.svg)

*论文图 6：说话与倾听下请求活动量从 0 到 1 变化时生成活动量箱线与真实分布的对照（原论文 Figure 6）。*

图中各区域箱线中位随请求值稳定上行，身体在多数已填充分箱的中位落在真实 10 至 90 分位内，原文报告 61 个已填充身体分箱中有 52 个满足。说话与倾听曲线在同 \(s\) 下相差至多 0.04，物理单位下说话为倾听的 1.15 倍至 2.59 倍且区间不重叠，腕速在 \(s\) 为 0.5 时为 0.138 m/s 对 0.075 m/s。在两段 120 s 多人会话中 0.9 与 0.1 的差距在至少 99% 的 4 s 格为正，事后按比例放大无活动模型的对数旋转偏离会使上半身距离变为 3.0 倍至 4.3 倍，证明条件生成优于事后放大。

块连续性消融显示去掉保留解码器前缀会使块边界抖动比升到 12.17 且真实性变为 1.37 倍，去掉运动历史会使边界比升到 4.92，而只保留最后两个潜变量即与全历史相当。采样从 20 步降到 10 步与 5 步时真实性分别变为 1.15 倍与 1.41 倍，内部抖动反而下降。在双轨加入多人 babble 至 5 dB 时上半身距离变化至多 0.15 且同步仍在干净输入区间内，变分自编码器旋转误差各区域低于 1 度而上半身 BEAT2 重建距离为 0.61 对生成的 28.8。

人形侧把同一运动经 GMR 重定向到 Unitree G1、AgiBot X2 与 AgiBot A2 手臂，并在 G1 与 X2 上用跟踪策略执行，19.1 min 每机器人来自 3 条站立留出轨迹与五个活动水平。腕部相对缩放人体目标的平均误差为 6.3 cm 至 9.2 cm，跟踪误差均为 3.6 cm，中位延迟为 40 ms 与 80 ms。从 0.1 到 0.9 腕速在重定向后增长 4.6 倍至 6.3 倍，跟踪后为 5.5 倍与 6.3 倍，对生成本身的 5.4 倍，边界与内部抖动比为 1.01 至 1.13，说明活动控制在重定向与跟踪后保留。

### 4 s 分块、区域独立与客观评测的边界

以 4 s 为粒度的因果生成既是倾听响应速度的上限，也构成了 2.2 s 首包回复延迟的主要来源，其中语音生成占 0.92 s，声码占 0.54 s，运动占 0.72 s。四个区域专家在共享语音、角色与时钟给定下各自独立生成，没有显式建模手触脸这类细粒度跨区域耦合。训练排除了重叠语音，评测依赖运动学、同步与跟踪等客观指标，没有知觉用户研究，面部与指令相关的微调分别依赖特定基准的训练划分。

#### 因果分块的执行分工

执行时两路语音先按角色路由，智能体自身语音在说话时进入语音模型，话筒采集的他人语音在倾听时进入语音模型，两路分别以 12.5 Hz 离散化并保留各自历史。语音模型为蒸馏后的 0.5B 规模并全程冻结，四个区域专家在每一层单向读取语音模型的键与值，语音侧不读取运动侧，因此有无运动专家不改变语音输出。每个专家与语音模型同深但隐层减半，约 184M 参数，面对 4 s 区块一次去噪 25 个隐变量，时钟为 6.25 Hz，解码后对应 25 fps 的 100 帧，整流流训练采用对数几率正态噪声水平并以 20 步欧拉积分采样。

跨块连续依靠三处记忆，解码器保留已产生的隐变量前缀并只发射新增帧，已发射帧不修正不重算，当前块以自身输出重编码的最近 10 个隐变量为历史，并以块边界姿态与角色时间线为数值条件。语音分词每次只追加新码，语音模型读取过去 50 码与当前 50 码的路由语音，调度器在共时钟上释放音频与运动。在机器人侧，同一运动经重定向映射到三款人形机型的关节，并由各机型的跟踪策略执行，新增机型只需配重定向构型与跟踪策略，运动模型与控制本身不变。

#### 活动量与角色的控制逻辑

活动量是对运动本身的无标注度量，原始分数统计各关节局部旋转对其均值的偏离，并以关节支配的中性体表面的面积矩加权，下身不计整体位移，面部改用标志点速度。分数先按 4 s 单元计算，再按整段与角色平均，经对数变换后以训练中位映射为 0.5、99 分位映射为 1，并裁剪到 0 到 1 区间。每个区域各有说话与非说话两个取值，推理时由角色逐时刻选取其一，可整身统一设置，也可分区域分角色分别设置。

同一语音下把 \(s\) 从 0.1 扫到 0.9，246 条曲线中有 245 条单调变化，运动速度增长 3.3–5.3 倍，每档提升占比为 97.6%–100%，身体斜率为 0.63–0.74，面部斜率为 0.30–0.46。相同 \(s\) 下说话的上身运动为倾听的 1.25–2.06 倍，手部为 1.30–1.76 倍，面部为 1.80–2.59 倍，下身为 1.15–1.44 倍，在 0.5 处腕速为 0.138 m/s 对照 0.075 m/s。把无活动量模型的输出在事后按比例放大到同样活动量，上身真实性距离为生成时控制的 3.0–4.3 倍，手部为 1.3–1.4 倍，下身为 4.3–5.7 倍。

指令不经过独立文本编码器，提示文本或用户口语先进入冻结的语音模型，运动专家通过共享注意力读取其状态，身体专家还在训练中混入带文本标注的运动，语音模型把描述转写为口头请求并生成智能体的口头回复，运动伴随该回复。指令微调时文本以 20% 概率丢弃，测试用引导尺度 3 且不加活动量输入。训练侧对音频与运动施加共享变速，系数为 0.5–0.8 或 1.25–2，变速后重算活动量与角色，另有增益、均衡、变调、混响与 15–35 dB 加噪及左右镜像，运动历史以 70% 全保留、25% 截至两个隐变量、5% 去除的方式变化。

块间连续与采样开销已有量化消融，去掉保留的解码前缀后块边界抖动比升至 12.17，真实性距离变为 1.37 倍，去掉运动历史后边界抖动比为 4.92，只留最后两个隐变量则与全历史基本持平。把 20 步欧拉减至 10 步与 5 步，真实性距离分别变为 1.15 倍与 1.41 倍。在两路输入中加入低至 5 dB 信噪比的多人混杂人声，上身真实性距离变化不超过 0.15，同步分数仍落在干净输入的区间内。526 个下身评测段中有 36% 起始为坐、弯或躺，176 个坐姿段上模型首帧与记录起始的骨余弦偏差为上身 0.30、下身 0.20，膝与躯干大腿角在首个 4 s 内移动 9°–15°，而基线移动 60°–81°。

#### 复现核对与部署取舍

在 3 条站立轨迹与五个活动量档位的汇总中，生成运动本身的腕速比为 5.4 倍，块边界抖动比为 1.07，重定向后腕速比为 4.6 倍、4.7 倍与 6.3 倍，跟踪后为 5.5 倍与 6.3 倍，抖动比保持在 1.01–1.13 之间。机器人腕部与缩放后人体目标的平均偏差为 7.7 cm、9.2 cm 与 6.3 cm 量级，跟踪误差为 3.6 cm，中位滞后为 40 ms 与 80 ms。重定向单线程运行于 i9-14900KF CPU，每 4 s 块平均耗时 76–276 ms，跟踪策略每步耗时 0.15 ms 量级，上述耗时与首包 2.2 s 共同构成部署时的延迟预算。

复现时需区分三件事，代码与权重原文未披露下载，演示页当前可用并可对照说话手势、倾听点头、活动量旋钮与按口令行走等现象。数据侧需按固定概率混合 BEAT2、Seamless Interaction 与 Embody3D 并处理缺失特征掩码，面部训练另以说话数据为主并补充倾听段落，活动量锚点需用训练中位与 99 分位重算，随机种子、20 步欧拉与无引导设置需保持一致。工程选型上，若应用需要安静倾听或克制手势，可把整身活动量设低或分区域分角色分别设置，若需保持当前坐姿或站姿，应利用起始姿态与跨块历史。若需执行走动与转身等口头请求，应把指令经语音模型提示进入并预留首个 4 s 语音先生成的延迟，若部署对延迟敏感，可评估更短分块与更少采样步，但需接受真实性下降与边界抖动变化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音编码 12.5 Hz，运动潜变量 6.25 Hz，运动输出 25 fps，生成以 4 s 为块，每块 25 个潜变量与 100 帧，推理首个回复约 2.2 s，生成速度约为播放的 5 倍
- **训练与评测数据**：身体区域按 BEAT2 40%、Seamless Interaction 25%、Embody3D 35% 混合并混入指令对，面部在 WebTalk 加 Seamless 倾听扩展，变分自编码器另用 BEAT2、BONES-SEED、AMASS、Embody3D 与 Seamless 混合训练，评测为五类来源留出录制的 534 个上半身与手部跨度、526 个下半身跨度与 239 个面部 episode
- **算力与训练耗时**：每个区域专家在 1 张 L40S 上以 bfloat16 训练 50k 步约 25 h 至 30 h，变分自编码器训练 108k 至 188k 步，机器人重定向在 i9-14900KF 单线程 CPU 运行，跟踪策略在 RTX 4090 上每步 0.15 ms
- **核心超参数与配置**：语音模型由 9B 蒸馏为 0.5B 后冻结，区域专家各约 184M、24 层宽 512，整流流用对数正态噪声水平与 20 步欧拉采样，音频条件以约 15% 概率丢弃，历史以 70%、25%、5% 保留全部、两潜变量或无，优化器为 AdamW 学习率 10−4 预热 500 步
- **推理速度与部署开销**：每 4 s 块在 4 s 内生成，首块语音生成 0.92 s、声码 0.54 s、运动 0.72 s，重定向每块平均 76 ms 至 276 ms，95 分位 88 ms 至 308 ms，跟踪中位延迟 40 ms 至 80 ms
- **开源产物与协议状态**：原文未披露代码与权重下载，仅给出演示页 <https://listen-speak-move.github.io> 当前可用，对比基线使用各自作者发布代码与设置运行
- **附录与补充材料要点**：附录给出四区域输入与潜变量维度、因果卷积结构、活动量中位与 99 分位锚点、旋转空间与跨骨骼距离与同步分与接缝抖动的完整定义及失效与噪声设置

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12202v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：采样活动度下上半身 FDBAk 为 6.0 大幅低于最接近基线 14.0，下半身 6.5 低于 MIBURI 的 8.1，跨源几何平均优势明确。

- 核心优势：说话期上半身同步得分为 3.0 接近真实 3.8 且仅 LISMO 的 95% 区间高于零，基线为 -1.9 至 1.2。

- 核心优势：去掉保留解码器前缀使组块边界抖动比升至 12.17 且 FDk 变为 1.37 倍，步数减至 5 步变为 1.41 倍，直接消融验证机制必要性。

- 主要短板：BEAT2 下半身单列仍落后于 MIBURI 且单说话人 FGD 为 4.96 落后于专用共语音模型的 3.08-4.57，未实现全指标最优。

- 主要短板：四区域专家给定共享语音独立生成未显式建模手触脸等细粒度跨区域耦合，且评价依赖客观指标而无感知用户研究。

- 主要短板：首回复需 2.2s 且倾听以 4s 组块为粒度响应，重叠语音训练排除、噪声仅至 5 dB 且跟踪误差在仿真中测量而非全平台实机闭环。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
