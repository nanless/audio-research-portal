---
title: "Active Listening: Learning to Move for Embodied Target Speech Extraction"
date: 2026-12-14
draft: false
tags: [目标说话人提取, 强化学习, 麦克风阵列, 语音]
categories: [论文速递]
description: "把麦克风阵列位姿当作控制量，在相同录制预算下靠移动获得更清晰的目标语音，代价是更多步数与碰撞风险约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18140"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "靠移动找好位置的主动聆听目标语音抽取"
paper_digest_original_title: "Active Listening: Learning to Move for Embodied Target Speech Extraction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18140v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18140v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18140v1.pdf"
paper_digest_version_manifest_sha256: "8b53651c8f74fb55ba155aeb3e40d1dd32ee8bdb55d3cae7f4760a63995e5e7f"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"setting","id":"setting.microphone-array","label":"麦克风阵列"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把麦克风阵列位姿当作控制量，在相同录制预算下靠移动获得更清晰的目标语音，代价是更多步数与碰撞风险约束。"
paper_digest_reader_sections: [{"heading":"离得近不等于听得清的主动聆听问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定波束前端与因果运动决策的完整循环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多窗口平均质量奖励与三阶段训练边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相同录制预算下移动策略的质量增益与路径代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"输入线索缺失与奖励约束去掉后的失效模式","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仿真截断、禁区假设与未验证的部署条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wuhan University"],"name":"Yuanhang Qian"},{"affiliations":["Wuhan University"],"name":"Hanchen Pei"},{"affiliations":["Wuhan University"],"name":"Hao Zhang"},{"affiliations":["Wuhan University"],"name":"Gongping Huang"}]
paper_digest_abstract_sha256: "ace70f9b06995bab273b95b79371a92d8d5e150531626e87353a6354c6cc9b6f"
paper_digest_sidecars: {"citation.bib":{"sha256":"0562059a8da18351832efc7fedbc92260b4f2acddbac9f8eb46055b8cbff540f","url":"/audio-research-portal/client/papers/2026-12-14/2612-18140/citation.bib"},"citation.json":{"sha256":"d776d3f4ec22032a04b6fdeace5809c64aee82cd92492de4a69d2812e6349152","url":"/audio-research-portal/client/papers/2026-12-14/2612-18140/citation.json"},"citation.ris":{"sha256":"44def4e6f24d5d5137338dd937c9136a60aa67902660b4b0d36cef734f1fb9e6","url":"/audio-research-portal/client/papers/2026-12-14/2612-18140/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4c8ad8c75b2ad2ab39a60d8ca0e9e23136378cc09955637e31834cfac70175ff","url":"/audio-research-portal/client/papers/2026-12-14/2612-18140/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9a6f9637982a7b62773c576ea839244bf1b348592d6ac87b1f4526b0627a3d05"
paper_digest_api_reader_plan_sha256: "b2db8a9903a78686956204e7a07d9d533c2748a9dc5f5a1f705adff62c26fa98"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "51caf66645c25b9de79910d9230b305fa7b4535d54d0f49917f18b03ee73cb94"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2852a424af02ca9f73935df1f76a78ca1ada173d6ef94b32fb18c9b033c41257"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "165ffbebd73858addef424ceb4be54b5476e3b043556d02d151c43cbc8bfd396"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c5daa3e281dcf9dd1754eeefd70e346db4a5d51725848dac905662208cbda2a4"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 靠移动找好位置的主动聆听目标语音抽取

> 英文题目：*[Active Listening: Learning to Move for Embodied Target Speech Extraction](https://arxiv.org/abs/2612.18140v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel) → [麦克风阵列](/audio-research-portal/papers/?concept=setting.microphone-array)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Yuanhang Qian：Wuhan University
- Hanchen Pei：Wuhan University
- Hao Zhang：Wuhan University
- Gongping Huang：Wuhan University

## 📌 核心摘要

**问题与瓶颈：** 目标语音提取（target speech extraction，TSE）指从多通道混响含噪观测中恢复目标说话人波形，输入为 6 通道阵列信号，输出为单通道目标估计。传统阵列处理假定阵列位姿固定，仅优化波束成形系数，无法改变房间脉冲响应（room impulse response，RIR）决定的直达声、混响与空间干扰构成。在具身场景中，机器人小幅平移或旋转即可显著改变目标与干扰的空间关系，几何上最靠近声源的位置未必对应最清晰的提取位置。现有音频视觉导航以到达声源为目标，不直接优化语音质量且多依赖视觉，而仅凭因果音频发现声学有利位姿须在部分可观察下区分位姿效应与语音内容时变，并兼顾碰撞与效率。

**核心思路与方法架构：** 与固定阵列基线相比，本文实质增量是把阵列位姿作为可控变量，保留固定鲁棒超指向性波束成形器做稳定前端，新增循环策略学习运动决策。以一条 2 s、16 kHz 采样的 6 通道窗为例，信号经短时傅里叶变换（short-time Fourier transform，STFT）得到多通道频谱与波束输出，再与 12 个方向的相位变换加权可控响应功率（steered response power with phase transform，SRP-PHAT）空间特征拼接为 19 × F × L 张量。该张量经三层卷积与全局平均池化压缩为 128 维声学嵌入，与注册嵌入、当前嵌入及其余弦相似度向量、归一化位姿与剩余预算向量拼接后映射为 256 维循环特征。门控循环单元（gated recurrent unit，GRU）以零初态沿因果历史更新隐状态，演员头输出 7 个离散动作的对数几率分布，价值评估模型头输出期望剩余回报估计，其中说话人验证编码器预训练冻结，主干在行为克隆后与 PPO 联合更新，窗内位姿与 RIR 保持静止，属仿真训练、因果推理。

**关键实验与核心代价：** 在 6 m × 5 m × 3 m 仿真房间与 LibriSpeech train-clean-100 构造的 3 000 个测试回合上，T60 为 200 ms 子集中 AL-PPO 的尺度不变信号失真比提升（scale-invariant signal-to-distortion ratio improvement，ΔSI-SDR ↑）为 12.754 dB，高于同划分同指标下 BC1 的 6.053 dB。同一子集中其信号干扰比提升（signal-to-interference ratio improvement，ΔSIR ↑）为 11.988 dB，高于 MVDR 的 5.371 dB，而成功率（success rate，SR ↑）为 90.0%，高于 DOA 的 40.7%，Reward Oracle 对应三项为 15.965 dB、14.791 dB 和 98.9%，说明本文方法为非特权方法中最优但仍低于上限。在 T60 为 800 ms 子集中 AL-PPO 的 ΔSI-SDR 为 16.381 dB，高于 AV-Nav 的 5.728 dB，表明以语音质量选位姿不同于以到达声源为目标的导航。消融显示完整链路 BC0 → BC1 → PPO 在 T60 为 200 ms 时 ΔSI-SDR 为 12.754 dB，高于去掉 BC1 的 BC0 → PPO 的 12.367 dB，而随机初始化后直接 PPO 仅为 6.305 dB。代价上 AL-PPO 平均步数为 19.39 步，多于 Oracle 的 10.74 步，碰撞率为 3.7%，高于静态与 Oracle 的 0.0%，且三干扰零样本泛化时成功率从单干扰的 89.0% 降至 81.0%，全文无人工主观平均意见分（mean opinion score，MOS）听测，仅用客观指标评价。

**适用边界与深读导览：** 结论成立依赖仿真、离散位姿网格与固定房间尺寸，且附录说明 RIR 截断至 256 ms，T60 为 500 ms 和 800 ms 条件未包含完整晚期混响，不同截断下最优位姿排序可能变化。方法需目标说话人 3 s 注册语音提供身份参考，未覆盖无注册、多目标切换与真实机器人噪声、运动声伪影及实测时延，碰撞率非零与步数偏长限制直接部署。建议深读时沿单窗因果观测追踪固定波束输出如何进入多窗平均质量奖励，对照最近可行位姿与学习终止位姿的质量景观差异，核查增益中有多少来自朝向调整、多少来自平移避开干扰与混响。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 离得近不等于听得清的主动聆听问题

传统麦克风阵列处理把阵形固定下来，靠设计延迟求和、最小方差无失真响应与稳健超指向性等空间滤波器系数来抽取目标语音。这类方法在给定传感器位姿下优化指向性与白噪声增益，效果成熟。可一旦把阵列装到可移动机器人上，位姿本身就会改变多通道观测，直达声衰减、早期反射密度、混响、空间干扰与遮挡都会随之变化，房间脉冲响应也随位姿重写。

#### 位姿为何成为控制变量

正因如此，本文把阵列位姿看作可控变量，提出主动聆听任务。机器人在平面声场中携带 6 个阵元的均匀线阵，阵元间距为 0.02 m，孔径为 0.10 m，靠平移与旋转改变麦克风位置与房间脉冲响应，再经固定波束形成器得到目标估计。目标不是走到声源正下方，而是在至多 40 步的预算内，走出一条让固定波束输出质量持续提升的可行轨迹。

几何最近不等于声学最优，这是本任务的关键直觉。阵列方向图有主瓣与旁瓣，混响与干扰会在空间中造出多个有利区域，质量地形起伏剧烈且存在突变。离目标说话人最近的可行网格点，可能把干扰送入主瓣，或把强反射叠加进来。机器人有时需要远离声源、重新定向或停在声学有利处，才能获得更清晰的目标估计。

#### 输入输出与因果约束

输入可归为三类信息。声学侧是当前 2 s 窗内录到的多通道频谱、对数幅度与 12 个预设导向的相位变换加权可控响应功率特征，共同构成 19 通道的张量观测。说话人侧是与本幕完全不重叠的 3 s 注册语音提取的目标声纹，以及当前波束输出提取的声纹与两者余弦相似度。机器人侧是归一化位姿与剩余预算比例，三者共同支撑下一步决策。

连续语音按窗切分互不重叠，第 \(t\) 个窗记为 \(s_{k,t}\)，其中 \(k=0\) 为目标说话人，\(k=1\) 及以后为干扰说话人，同一窗内两者位置固定而内容随时间变化。输出是 7 个离散动作中的一个，包括前进、后退、左移、右移、左转、右转与停止。平移步长固定为 0.4 m 并约束在笛卡尔网格轴上，朝向离散为间隔 30 度的 12 个角度，选择停止则立即结束本幕。

困难还来自因果性与部分可观察。智能体只能利用已听到的因果观测历史 \(o_{0:t}\) 做决策，没有目标坐标、房间几何、未来声响应与视觉输入。短时变好可能只是换了一句话，而非换到了好位置，因此需要循环记忆区分内容变化与位姿变化。成功判据同样严格，只有终端相对起点的增益满足 \(\Delta \mathrm{SI\text{-}SDR}_{i} \ge 3\) dB 且碰撞次数为 0 时才记成功，取等号也算成功，任何越界或闯入禁区都判失败。

### 固定波束前端与因果运动决策的完整循环

#### 固定前端与决策循环

声学前端是固定的，不随学习改变。6 元均匀线阵先做短时傅里叶变换，FFT 点数为 512，跳长为 160，再用固定鲁棒超指向波束形成器估计目标频谱。观测把多通道对数幅度、波束输出对数幅度与 12 个预设朝向的 SRP-PHAT 空间特征拼在一起，共 19 个通道维，再附上目标声纹、当前声纹、两者余弦相似度与归一化位姿加剩余预算。

下面导读对应任务示意，重点看初始位姿与选定聆听位姿的波束朝向差异，以及上下两条频谱的变化是否支持位姿带来质量改善的说法。

![原论文 Figure 1：Illustration of the active listening task.](/audio-research-portal/images/papers/2612.18140/figure-1-e76b199ebe79ec1f.png)

*论文图 1：主动聆听任务示意：机器人在混响房间中从初始位姿移动到选定聆听位姿，前后固定波束输出频谱对比（原论文 Figure 1）。*

子图 (a) 把机器人路径画成绿色虚线箭头，从左上初始位姿指向右下选定聆听位姿，两个紫色方向图代表固定波束，右下主瓣对准目标说话人。子图 (b) 给出同一固定波束在两个位姿的输出频谱，横轴为 0 至 2 s，纵轴为 0 至 8 kHz，下方选定聆听位姿的谐波条纹与高频能量更连续，说明同样波束在不同位姿拿到完全不同的观测，移动本身就是一种信号获取手段。

#### 一秒信号的张量旅程

教学例子：取 1 s、16 kHz 的 6 通道输入，每通道 16,000 个采样点。按跳长 160 折算，1 s 约对应 100 余帧，原文 2 s 窗对应最多 201 帧。多通道频谱记为 \(Y_{t}\)，形状为通道数 × 频率数 × 帧数，波束输出记为 \(\hat S_{t}\)，形状为 1 × 频率数 × 帧数。12 个朝向的空间特征记为 \(\mathrm{RSRP}_{t}\)，三者沿通道维拼接得到 \(X_{t}\)，形状为 19 × 频率数 × 帧数，其中 19 等于 6 加 1 加 12。

这组张量分 3 路进入网络。声学支路用三组卷积加平均池化压成 128 维声学向量，说话人支路把 192 维目标声纹、192 维当前声纹与 1 维余弦相似度拼成声纹向量，状态支路把归一化位姿与剩余预算拼成状态向量。三者再拼成 256 维循环输入，经门控循环单元累积历史，分别送入演员头输出 7 维对数几率与价值评估头输出标量价值，前者决定下一步往哪走，后者估计从当前历史出发的期望剩余回报。

### 多窗口平均质量奖励与三阶段训练边界

单窗评价不可靠，因为内容变化与位姿变化纠缠在一起。同一位姿下换一句话，得分也会跳动，同一句话换一位姿，得分同样会变。若只看当前窗的提升，智能体可能把内容变好误认为位置变好。为此训练时采用固定多窗口平均质量 \(\bar Q(\xi)\)，把同一幕全部 \(T\) 个 2 s 窗都搬到候选位姿计算波束输出，再对每窗尺度不变失真比取算术平均，单位为 dB。

#### 多窗口平均质量与奖励构成

奖励在此基础上叠加运动约束。声学改进项为转移前后平均质量之差，再减去按权重折算的到目标距离变化、到干扰距离变化、运动代价与边界违反指示。四项权重分别取 0.025、0.025、0.01 与 1，碰撞惩罚权重最大。例如某转移让平均质量从 2.0 dB 升到 2.5 dB，则声学改进为 0.5 dB，再扣除距离与步数折算项，若触发禁区则进一步大幅扣分，体现宁可少涨质量也要保证安全。

训练分 3 段，冻结边界清晰。声纹编码器在预训练后冻结，波束形成器全程固定，不参与学习。第一段 BC0 用 Reward Oracle 生成专家轨迹做行为克隆，只更新共享声学循环主干与演员头，价值评估头不接受梯度。第二段 BC1 把第一段策略自己走出的新轨迹拿回 Oracle，按访问位姿与实际剩余预算重新标注最优动作，再做微调，历史前缀只用于重建循环隐状态而不计损失，以学会纠正自身偏差。

#### 3 段训练与因果执行边界

第三段 PPO 把演员与共享主干从第二段初始化，价值评估头随机重初始化，三者再联合在线优化。Oracle 本身用反向贝尔曼递推，从剩余 0 步的零值出发倒推每步最大累积回报，得到专家动作与状态价值标签。执行时则是正向因果展开，按当前策略采样动作并向前更新位姿，反向规划只在训练时提供监督，正向采样才是部署路径，两者时间方向不可混淆。

#### 观测编码与优化配置

观测编码分 3 路并行。声学支路输入 19 通道频谱与空间特征，经三组卷积提取空谱表示，池化后映射为 128 维声学向量。说话人支路拼接目标注册向量、当前输出向量与余弦相似度，状态支路拼接归一化位姿与剩余步数占比。三者拼接后映射为 256 维循环输入，循环单元从零初态出发累积历史，演员头输出 7 维动作分布，价值评估头输出标量回报估计。

实现细节固定了时频与优化配置。短时傅里叶变换取 512 点窗长与 160 点步长，每窗至多 201 帧。行为克隆学习率为 5 × 10-5，每批 16 条轨迹，两阶段各训练 8 轮。在线优化用 32 个并行环境，累计 1,000,000 步，每批展开 1024 步，折扣因子取 1，优势估计参数取 0.95，截断系数取 0.1，价值系数取 0.5，熵系数取 0.005。推理时只用因果历史，不接触坐标与未来响应。

推理与训练的信息边界必须分清。多窗口平均质量是非因果离线评估，用到整幕语音，只为提供稳定的位姿排序信号，不进入策略观测。策略观测始终是因果历史 \(o_{0:t}\)，靠循环单元累积声学、声纹与位姿证据，隐式推断自身与声源的空间关系。在线优化时沿时间顺序重放观测以重建循环状态，优势与价值目标在同一批采样上固定，这种设计让运动策略只依赖已听到的声音，而不依赖特权坐标或未来响应。

### 相同录制预算下移动策略的质量增益与路径代价

#### 评测协议与公平性前提

评测用仿真矩形房间，尺寸为 6 × 5 × 3 m3，运行区离散为 108 个物理位置，每个位置配 12 个朝向，共 1,296 个候选位姿。声源固定在 30 个候选点中选取的两个不同位置，混响时间 T60 在 200 ms 至 800 ms 范围内采样，房间脉冲响应截断为前 4096 个采样点即 256 ms。混合信干比在 -5 dB 至 10 dB 采样，加性白噪声信噪比在 30 dB 至 40 dB 采样。每幕最多 40 步，2 s 窗内位姿与脉冲响应保持不变。

指标方向需要先讲清。SI-SDR 增益与 SIR 增益越高越好，成功率 SR、路径加权成功率 SPL 与动作数加权成功率 SNA 越高越好，碰撞率越低越好，平均步数反映效率代价。SI-SDR 增益是多窗口平均质量之差，属于按窗口先算分贝再平均。SIR 是整幕目标能量与干扰能量之比取对数，属于按样本先合并能量再算分贝。SR 是 \(N\) 幕成功指示的宏平均，与单幕能量合并完全不同。

下表是在 T60 为 0.2 s 条件下对训练流程的隔离对照，重点看完整 3 段流程相对去掉数据聚合与随机初始化的差异。

| Pipeline | ∆SI-SDR (dB) | ∆SIR (dB) | SR (%) | Collision (%) | Steps |
| --- | --- | --- | --- | --- | --- |
| BC0 →BC1 →PPO | 12.754 | 11.988 | 90.0 | 3.7 | 19.39 |
| BC0 →PPO | 12.367 | 10.587 | 86.3 | 5.2 | 19.16 |
| Random Init. →PPO | 6.305 | 4.495 | 63.4 | 0.0 | 7.91 |

表中完整流程 BC0 至 BC1 至 PPO 取得 12.754 dB 的 SI-SDR 增益、11.988 dB 的 SIR 增益、90.0% 的成功率、3.7% 的碰撞率与 19.39 步。去掉 BC1 的流程对应为 12.367 dB、10.587 dB、86.3%、5.2% 与 19.16 步，随机初始化直接做 PPO 仅为 6.305 dB、4.495 dB、63.4%、0.0% 与 7.91 步。逐格核对同列可比行，完整流程在两项增益与成功率上最高，碰撞率低于去掉 BC1 的变体，随机初始化步数最少但质量明显不足，说明步数少未必更好。

下表把只在单干扰场景训练的 AL-PPO 直接部署到一至三个干扰说话人场景，检验零样本泛化，所有行均来自同一展示表，不跨表判最优。

| Setting | ∆SI-SDR (dB) | ∆SIR (dB) | SR (%) | Collision (%) | Steps |
| --- | --- | --- | --- | --- | --- |
| Single-interferer | 14.364 | 12.044 | 89.0 | 3.0 | 18.97 |
| Two-interferer | 13.831 | 11.530 | 86.0 | 8.0 | 20.58 |
| Three-interferer | 13.600 | 11.218 | 81.0 | 13.0 | 21.43 |

表中单干扰、双干扰、三干扰的 SI-SDR 增益分别为 14.364 dB、13.831 dB 与 13.600 dB，SIR 增益分别为 12.044 dB、11.530 dB 与 11.218 dB，成功率分别为 89.0%、86.0% 与 81.0%，碰撞率分别为 3.0%、8.0% 与 13.0%，步数分别为 18.97 步、20.58 步与 21.43 步。质量与成功率随干扰增多单调下降，碰撞率与步数上升，符合高质量无碰撞路径变窄、禁区扩大的解释，策略未重训练仍保持 80% 以上成功率。

下面导读对应质量地形，重点看最优点是否落在离目标最近处，以及 Oracle 与 AL-PPO 终点关系。

![原论文 Figure 3：Acoustic quality landscape and active listening trajectories.](/audio-research-portal/images/papers/2612.18140/figure-3-e564a2bbd14f0264.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 3）

*论文图 3：声学质量地形与轨迹：每个网格位置取最优朝向的最大 SI-SDR 热图及质量随到目标距离的散点（原论文 Figure 3）。*

子图 (a) 是每个可行网格位置取最优朝向的最大 SI-SDR 热图，右侧亮黄色为高值区，左下深色为低值区，Reward Oracle 记为 O，AL-PPO 记为 P，两者轨迹重合并终止于同一 O/P 位姿。子图 (b) 把每个位置最优朝向质量画成随到目标距离的散点，蓝色虚线标出最近可行位置 N 的距离，N 点质量明显低于 O/P 点，证明使波束输出最清晰的位姿不是几何最近点，方向与混响干扰共同决定了最优点。

下面导读对应同一幕的 4 条轨迹，重点比较终点质量、步数与是否进入禁区。

![原论文 Figure 4：Trajectory visualization of (a) AV-Nav, (b) BC1, (c) AL-PPO, and (d) Reward Oracle in the 2-D…](/audio-research-portal/images/papers/2612.18140/figure-4-ce1d8b823815c7c5.png)

*论文图 4：同一场景下四种策略的平面轨迹：起点、终点、阵列朝向与目标及干扰声源禁区对照（原论文 Figure 4）。*

四个子图起点相同，绿色星形为目标说话人，红色叉形为干扰说话人，虚线圆为各自禁区，箭头表示阵列朝向。子图 (a) AV-Nav 用 11 步获得 +8.57 dB，子图 (b) BC1 用 14 步获得 +18.05 dB，子图 (c) AL-PPO 用 17 步获得 +19.73 dB，子图 (d) Reward Oracle 用 9 步获得 +19.73 dB。四者碰撞数均为 0，AL-PPO 与 Oracle 终点质量相同但路径更长，说明在该幕中学习策略找到了理论上限位姿，代价是比 Oracle 多用 8 步。

### 输入线索缺失与奖励约束去掉后的失效模式

#### 输入线索的必要性

下表把各类输入在推理时置零，网络结构与参数不变，直接看哪一路缺失会导致策略瘫痪。表头单位已标明 dB 与 %，数据格沿用原精度，不逐格追加单位。

| Variant | ∆SI-SDR (dB) | ∆SIR (dB) | SR (%) |
| --- | --- | --- | --- |
| Full | 12.754 | 11.988 | 90.0 |
| w/o RSRP t | 0.014 | -0.022 | 1.1 |
| w/o yt | 0.000 | 0.000 | 0.0 |
| w/o ˆ︁St | 1.000 | 0.787 | 31.0 |
| w/o etar, ecur t , ρt | 0.000 | 0.000 | 0.0 |
| w/o ˜ξt, βt | 0.000 | 0.000 | 0.0 |

表中完整输入取得 12.754 dB、11.988 dB 与 90.0%。去掉 SRP-PHAT 后跌至 0.014 dB、-0.022 dB 与 1.1%，去掉多通道幅度 \(y_{t}\) 后为 0.000 dB、0.000 dB 与 0.0%，去掉波束幅度后为 1.000 dB、0.787 dB 与 31.0%，去掉说话人相关三元组与去掉位姿预算后均为 0.000 dB、0.000 dB 与 0.0%。逐格核对可知空间方向线索、原始能量、当前增强估计、说话人身份与自身状态缺一不可，其中身份与状态缺失导致完全无法执行目标增强。

#### 奖励约束的取舍

下表去掉奖励中不同约束，重点看声学增益上升是否伴随碰撞或步数代价，以及只留声学增益会发生什么。

| Variant | ∆SI-SDR (dB) | ∆SIR (dB) | SR (%) | Collision (%) | Steps |
| --- | --- | --- | --- | --- | --- |
| Full | 12.754 | 11.988 | 90.0 | 3.7 | 19.39 |
| w/o ∆ds(t), ∆di(t) | 12.327 | 11.314 | 90.3 | 3.0 | 19.50 |
| w/o ct | 12.985 | 11.743 | 89.1 | 3.7 | 22.79 |
| w/o χt | 12.767 | 12.301 | 71.2 | 25.7 | 19.13 |
| only ∆¯Q(ξt) | 12.147 | 11.820 | 75.8 | 21.1 | 20.87 |

表中完整奖励为 12.754 dB、11.988 dB、90.0%、3.7% 与 19.39 步。去掉距离 shaping 项为 12.327 dB、11.314 dB、90.3%、3.0% 与 19.50 步，质量相近说明目标方向已能从空间声学线索提取。去掉步代价后声学增益升至 12.985 dB，但步数涨至 22.79 步。去掉碰撞惩罚后碰撞率升至 25.7%，成功率跌至 71.2%。只留声学增益时为 12.147 dB、11.820 dB、75.8%、21.1% 与 20.87 步，证明声学项驱动优化，效率与安全约束维持可靠导航。

下面导读对应随决策步的变化曲线，重点看 AL-PPO 是否持续上升并逼近上限，以及阴影与终点误差棒的含义。

![原论文 Figure 5：Output SI-SDR (a) and SIR (b) of the four evaluated methods: BC0, BC1, AL-PPO, and Reward Oracle.](/audio-research-portal/images/papers/2612.18140/figure-5-96fc018b7a8a9c84.png)

*论文图 5：四种方法输出 SI-SDR 与 SIR 随决策步的变化：平滑均值、标准差阴影与终点未平滑均值标注（原论文 Figure 5）。*

子图 (a) 为输出 SI-SDR，单位为 dB，横轴为决策步，蓝色实线为 BC0，紫色虚线为 BC1，绿色点划线为 AL-PPO，橙色点线为 Reward Oracle，曲线为高斯平滑均值，阴影为正负 1 倍样本标准差。终点未平滑标注中，Oracle 为 8.60 ± 2.13，AL-PPO 为 4.68 ± 6.50，BC1 为 -1.11 ± 13.40，BC0 为 -4.27 ± 10.96。子图 (b) SIR 呈现同样排序，AL-PPO 终点为 12.32 ± 9.37。AL-PPO 在两图中持续上行并明显高于两个行为克隆变体，但离散仍大，终点标准差达 6.50，说明平均增益高不代表每幕都稳定。

### 仿真截断、禁区假设与未验证的部署条件

结论成立依赖若干仿真前提。房间脉冲响应按名义混响时间 200 ms 至 800 ms 生成，但只保留前 4096 个采样，即在 16 kHz 采样率下约 256 ms，不同混响条件主要反映早期反射密度与直混比差异，而非完整晚期混响。所有方法、质量地形与 Oracle 都在同一截断下比较，延长脉冲响应后最优位姿排序是否变化尚未验证，这是解读分贝增益时不可忽略的边界。

#### 仿真离散与禁区设定

连续运行区被离散为 108 个位置，每个位置组合 12 个朝向，共 1296 个候选位姿，平移步长固定为 0.4 m，朝向间隔为 30 度。声源周围 0.4 m 半径与运行区外均视为禁区，撞墙则停在原地并记碰撞。真实机器人存在连续运动、定位误差与头部转动噪声，硬禁区与固定步长不能直接映射，仿真中的零碰撞不等于真实安全。

#### 模型分工与泛化余量

工程选型上，固定波束与冻结声纹编码器降低了学习难度，但也放弃了联合优化滤波器系数的可能。声纹编码器在预训练后冻结，波束形成器全程固定，策略只学习运动，不学习滤波。这种分工让运动增益可单独度量，却无法回答运动与自适应滤波联合时能走多远。成功判据取 3 dB 门限，取等号算成功，低于该门限即使可懂度提升也不计成功，解读成功率时需结合增益分布一起看。

多干扰泛化虽保持 81.0% 以上成功率，但三干扰时碰撞率已升至 13.0%，步数升至 21.43 步，安全余量收窄。单干扰训练的策略可直接部署到两干扰与三干扰场景，无需重训，说明学到的是空间推理而非固定声源数记忆。有利区域随干扰增多而变窄，禁区扩大后可行路径减少，策略需要更多探索步数才能绕开冲突，这部分代价在平均步数与碰撞率上均有体现。

#### 评价口径与对齐协议

评价口径区分声学增益与导航到达。成功要求终端平均质量相对起点提升至少 3 dB 且全程零碰撞，两项同时满足才计成功。路径长度加权成功率与动作数加权成功率只对可移动策略计算，静止与原地旋转对照以短横线标示不适用。导航对照改用到达目标并执行停止的原生到达判据，与声学成功不可直接排序，解读表格时需分开看待。

时延对齐只为稳定度量。计算时用目标独有波束输出与干净参考做互相关，在正负 256 ms 窗内取绝对值最大峰估计时延，再将该时延补偿到混合波束输出后评价。强混响下最大峰可能对应强反射而非直达声，该协议同时用于质量地形、特权规划与评价。静止自适应对照始终停在起点，用最初 2 s 估计导向与干扰协方差，只反映滤波自适应增益，与移动增益相互隔离。

阵列与声源网格同样离散。机器人搭载 6 元均匀直线阵，阵元间距为 0.02 m，孔径为 0.10 m。声源候选取 6 乘 5 共 30 个固定位置，高度均为 1.4 m，每幕目标与干扰占据其中两个不同位置并全程不变。机器人起点从无碰撞离散位姿中均匀抽取，每幕至多 40 步，每步监听 2 s，全幕 80 s 语音由多段不重叠录音拼接而成，注册语音与幕内目标语音严格不重叠。

复现需要自行搭建 6 × 5 × 3 m3 房间、镜像源仿真、语音不重叠划分与三阶段训练，所给材料未见代码、权重与演示的公开说明，尚不能直接运行。语音取自 LibriSpeech 干净集并按 80%、10%、10% 划分说话人，目标与干扰按 -5 dB 至 10 dB 混合，加性噪声按 30 dB 至 40 dB 添加。试听或复现时建议先对照固定起点波束输出，再比较移动终点输出，并同时记录碰撞次数与步数，避免只看分贝增益而忽略代价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，STFT 的 FFT 点数为 512，跳长为 160，2 s 窗对应最多 201 帧，RIR 截断为前 4096 个采样点即 256 ms，6 元均匀线阵元间距 0.02 m，孔径 0.10 m，决策窗 H 为 2 s，单幕最多 T 为 40 步，连续语音总长 TH 为 80 s。
- **训练与评测数据**：语音取自 LibriSpeech train-clean-100，按说话人不重叠划分为 80% 训练、10% 验证、10% 测试，每幕含 1 位目标说话人与 1 位干扰说话人，目标注册语音为 3 s 且与幕内目标语音不重叠，共生成 10,000 幕训练、1,000 幕验证、3,000 幕测试，测试按 T60 为 200 ms、500 ms、800 ms 各 1,000 幕。
- **算力与训练耗时**：原文实现使用 PyTorch，在 1 张 NVIDIA 5090 GPU 上训练，PPO 在线交互预算为 1,000,000 步，单次更新展开长度为 1,024 步，并行环境数为 32，行为克隆批量为 16 条轨迹。
- **核心超参数与配置**：行为克隆学习率为 5 × 10−5，BC0 与 BC1 各 8 轮，折扣因子为 1，广义优势估计参数为 0.95，截断系数为 0.1，价值系数为 0.5，熵系数为 0.005，奖励权重分别为 0.025、0.025、0.01、1，低频回退为 20 Hz 以下用延迟求和。
- **推理速度与部署开销**：推理为离散动作逐步执行，最多 40 步并可提前停止，原文以平均步数与碰撞率度量代价，未披露 RTF、TTFA 与显存，完整流程平均步数约 19.39 步，碰撞率约 3.7%。
- **开源产物与协议状态**：所给材料未见代码仓库、权重下载与可运行演示的明确说明，无法确认是否公开，复现需按文中仿真房间、网格与超参自行搭建。
- **附录与补充材料要点**：所给材料可见附录 9.1 至 9.10，覆盖幕定义、位姿转移、阵列几何与 SRP-PHAT、固定波束求解、奖励细节、PPO 更新、环境离散化、七项评测指标、实现参数与两组附加消融。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18140v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一 200 ms 子集 AL-PPO 的 ΔSI-SDR 为 12.754 dB 大幅高于 BC1 的 6.053 dB，ΔSIR 为 11.988 dB 高于 MVDR 的 5.371 dB，为非特权方法中最优。

- 核心优势：将阵列位姿作为可控变量并以固定 RSD 波束隔离运动增益，配合多窗平均质量奖励与 Oracle 引导的 BC0→BC1→PPO 因果策略，输入与奖励消融支撑其必要性。

- 主要短板：AL-PPO 碰撞率 3.7% 高于静态与 Oracle 的 0.0% 且步数 19.39 长于 Oracle 的 10.74，三干扰时碰撞升至 13.0% 且成功率降至 81.0%，仍低于 Oracle 上限 15.965 dB。

- 主要短板：RIR 截断至 256 ms 致 500 ms 与 800 ms 未含完整晚期混响且仅单尺寸仿真房间验证，全文无 MOS 人工听测仅用客观指标评价，主客观一致性无法判断。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
