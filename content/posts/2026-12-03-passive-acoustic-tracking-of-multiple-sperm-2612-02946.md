---
title: "Passive Acoustic Tracking of Multiple Sperm Whales in 3-D Using Belief Propagation With Integrated Ray-Tracing"
date: 2026-12-03
draft: false
tags: [声源追踪, 生物声学监测, 信号处理, 统计分析]
categories: [论文速递]
description: "宽基线下多径非线性与多鲸关联模糊使三维跟踪困难，本文把 Bellhop 射线追踪写入到达时差似然并用置信传播做并行关联与粒子滤波，在反射充足仿真中达到平均三维误差 6.6 m，代价是鲸数固定已知且稀疏反射时深度依赖运动模型外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02946"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "宽基线多径下多头抹香鲸三维被动声跟踪：集成射线追踪的置信传播方法"
paper_digest_original_title: "Passive Acoustic Tracking of Multiple Sperm Whales in 3-D Using Belief Propagation With Integrated Ray-Tracing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02946v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02946v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02946v1.pdf"
paper_digest_primary_task: "声源追踪"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.source-tracking","label":"声源追踪"},{"facet":"application","id":"application.bioacoustics","label":"生物声学监测"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "宽基线下多径非线性与多鲸关联模糊使三维跟踪困难，本文把 Bellhop 射线追踪写入到达时差似然并用置信传播做并行关联与粒子滤波，在反射充足仿真中达到平均三维误差 6.6 m，代价是鲸数固定已知且稀疏反射时深度依赖运动模型外推。"
paper_digest_reader_sections: [{"heading":"宽基线阵列下多头抹香鲸三维跟踪为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"取消模糊面与最小水听器准则后的联合处理总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"直达与海面反射到达时差如何经射线追踪变成似然","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"路径导向与量测导向量如何支撑并行概率关联","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"单鲸与三鲸实测轨迹对比说明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"充足反射仿真与检出率设置带来何种代价与增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定鲸数与稀疏反射下的假设边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of California San Diego, USA"],"name":"Luisa Watkins"},{"affiliations":["Pina Gruden s.p., Slovenia"],"name":"Pina Gruden"},{"affiliations":["Graz University of Technology, Austria"],"name":"Erik Leitinger"},{"affiliations":["University of Hawaii, USA"],"name":"Eva-Marie Nosal"},{"affiliations":["University of California San Diego, USA"],"name":"Florian Meyer"}]
paper_digest_abstract_sha256: "c07c193ac86222b857f3207cc9f82c9e2555e7c6315769a5b2b2a7ca118598b1"
paper_digest_sidecars: {"citation.bib":{"sha256":"b02b9fe76ca562b41d922078ec63858b3ac7a301688f62c9997b338b93fad358","url":"/audio-research-portal/client/papers/2026-12-03/2612-02946/citation.bib"},"citation.json":{"sha256":"31b4748e372adb5329dc041ce8012e4b8f6fcc2ad914ef0d287e5ca64521e34e","url":"/audio-research-portal/client/papers/2026-12-03/2612-02946/citation.json"},"citation.ris":{"sha256":"4d18936dccfebdf855ac0b2ea4ae21c6375cf57f3d06d97acdfc071e569d3a8c","url":"/audio-research-portal/client/papers/2026-12-03/2612-02946/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"38badf2f8e067e5c2d88da83050d4db1274d2c1a39905d43b3f3ebf5068d0621","url":"/audio-research-portal/client/papers/2026-12-03/2612-02946/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5c60624a25f9c75cb811298265b68a2c808cd877e1b2db704f74da41f3123d11"
paper_digest_api_reader_plan_sha256: "25672ffa4bfe7707b83e555ed80e01e64455a9daeea362067d744ef66dec6a67"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e550e84a9d05173f96b330af6fe575d387ee25593699111431c66f52ba014004"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "dff01d97229ebe2c18dfe40091e8e84d9219c7f603aeac7e8fecc98cc10af77e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1b65385634c7686b4f09831fa0d43423c5a776b57d66fa903d3ec01ac524e25a"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "03ec8f37335d8430601191a1f31910359f0d560edff1759e51a320c6bc8cb85c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 宽基线多径下多头抹香鲸三维被动声跟踪：集成射线追踪的置信传播方法

> 英文题目：*[Passive Acoustic Tracking of Multiple Sperm Whales in 3-D Using Belief Propagation With Integrated Ray-Tracing](https://arxiv.org/abs/2612.02946v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源追踪](/audio-research-portal/papers/?concept=task.source-tracking)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **应用**：[生物声学监测](/audio-research-portal/papers/?concept=application.bioacoustics)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 6.7/10 | 技术严谨 6.0/10 | 实验充分 5.5/10 | 清晰度 7.0/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Luisa Watkins：University of California San Diego, USA
- Pina Gruden：Pina Gruden s.p., Slovenia
- Erik Leitinger：Graz University of Technology, Austria
- Eva-Marie Nosal：University of Hawaii, USA
- Florian Meyer：University of California San Diego, USA

## 📌 核心摘要

**问题与瓶颈：** 本文处理宽基线海底水听器阵列的被动声学多鲸 3-D 跟踪，输入为 5 个间距约 3.7–7.6 km 的同步水听器以 48 kHz 采集的抹香鲸点击声经预处理得到的到达时间差（time-difference-of-arrival, TDOA）集合，输出为每头鲸位置与速度随时间的连续轨迹。水下声速随深度变化且信道随位置变化，同一点击在远距离接收器上波形差异大，常声速假设不再成立，多头鲸间还存在大信噪比（signal-to-noise ratio, SNR）差异。直接波（direct path, DP）与海面反射（surface reflection, SR）形成多径，到达组合与多头叠加造成测量来源不确定。已有两阶段概率假设密度（probability hypothesis density, PHD）路线假设线性量测并经中间模糊面融合，且设最小水听器数准则，稀疏 SR 信息易被丢弃，深度估计困难。

**核心思路与方法架构：** 与最接近的两阶段基线相比，本文保留 TDOA 序贯贝叶斯跟踪框架，增量是将射线追踪引擎 Bellhop 直接嵌入因子图似然，并以置信传播（belief propagation, BP）联合处理单水听器与水听器对的全部多径组合，取消最小水听器数准则与中间模糊面。沿输入样本的表征流看，预处理互相关提取 TDOA 后，对每个粒子位置在预计算建模到达网格上插值得到建模 TDOA，再经高斯似然与虚警漏检模型进入和积算法完成概率数据关联，最后加权输出最小均方误差（minimum mean-squared-error, MMSE）状态。运动采用扫描间隔 Tn = 10 s 的常速模型，每头鲸维持 J = 10^4 个粒子，Type I 与 Type II 两类传感器分别建模单水听器 DP-SR 与水听器对四种多径组合。预计算网格结合滤波内插值实现非线性似然，无神经网络训练，直击常声速与线性化失效根因。

**关键实验与核心代价：** 在约 25 min 单鲸实测与约 6 min 的 3 鲸实测段上，均以 5 个水听器 48 kHz 数据经 100 轮蒙特卡洛平均得到 3-D 轨迹，前者与文献 [19] [20] 视觉一致，后者 x 向与文献 [22] [23] 相近而 y 向略有偏离并在 [23] 缺失深度时仍给出连续 z 向轨迹，但两段实测均无真值轨迹故无可核对的误差数值。在仿真 3 鲸充分表面反射场景上，同样经 100 轮蒙特卡洛对全部轮次、时刻与目标平均，本文方法 3-D 均方根误差（root-mean-square error, RMSE）为 6.6 m，原文明确称该充分反射结果较图 3 稀疏反射实测大幅改善，即误差表现优于稀疏条件，但原文未给出同仿真场景下任何可比基线的同指标数值，故无法构成双数值同列对照。本文评价基于空间轨迹而非听感，无人工主观听测。主要代价为每头鲸维持 J = 10^4 个粒子与逐粒子插值计算，原文未披露延迟、吞吐或显存等实测成本。

**适用边界与深读导览：** 结论成立依赖目标数 W 已知固定、水听器位置与同步已知、声速剖面给定、TDOA 预处理可靠且鲸间距约 1.2 km 以上使不同鲸 TDOA 在多数 Type II 传感器上相差 3 σ(s) 以上可区分，并排除合并量测。未覆盖目标数未知变化、全程约 20 min 变数量记录、密集交叉、实时部署与声速失配等失效场景。欲深究非线性似然与关联假设可查下方方法概述和架构中式 (1) 至式 (4) 与因子图说明，欲核对三场景配置与仿真 RMSE 口径可查实验结果与细节详述章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 宽基线阵列下多头抹香鲸三维跟踪为何困难

被动声监测通过长期布放的水听器记录海洋哺乳动物发声，为分布与行为研究提供非侵入手段。对抹香鲸这类深潜种类，视觉调查难以覆盖，单水听器仅能给出有无信息，空间定位必须融合多个同步水听器。当水听器间距达到千米量级时，宽基线阵列覆盖范围大，但水下信道随位置与时间变化，同一头鲸的脉冲在不同接收器呈现明显不同的波形，短距离常用的常声速假设不再成立。本文使用 5 个海底水听器，间距约 3.7 km 至 7.6 km，采样率为 48 kHz，记录包含单头与多头抹香鲸脉冲的两个时段。

跟踪目标是根据到达时差量测估计时变联合状态。每头鲸状态包含三维位置与三维速度，记为 \(x_{n,w}\)，下标 \(n\) 为时刻，\(w\) 为鲸编号，鲸数 \(W\) 假设固定已知且编号随时间保持，从而避开未知数目下的标签维持难题。单个水听器与水听器对均视为传感器，共 \(S\) 个传感器，每个时刻每个传感器给出若干个到达时差量测 \(y_{n,m}^{(s)}\)。估计采用均方误差最小准则，即求后验均值。

\[\displaystyle\hat{\bm{x}}^{\text{MMSE}}_{n}\,\triangleq \int \bm{x}_{n} f(\bm{x}_{n}|\bm{y}_{1:n}) \mathrm{d}\bm{x}_{n}.\]

该式计算目标是联合状态在全部历史量测下的后验均值，符号 \(x_{n}\) 为所有鲸状态拼接，\(y_{1:n}\) 为至当前时刻的全部到达时差，\(f(x_{n} | y_{1:n})\) 为后验概率密度。物理直觉是以后验概率为权重对可能位置求平均，噪声大或关联模糊时平均能抑制单次误关联的跳变。极端情形下，若后验高度集中，估计退化为峰值位置，若后验平坦发散，估计趋于先验中心且方差大。输出的均值向量直接作为当前时刻轨迹点，并为下一时刻粒子传播提供中心，其误差协方差决定后续似然门限的宽窄。

已有路线分为去除反射与利用多径两类。短距框架 [13] 经滤波与聚类后假设线性量测做贝叶斯多目标跟踪，未建模多径与随深度变化的声速。多鲸宽基线框架 [23] 先由二值图相关提取并跟踪到达时差，再算模糊面融合成空间量测，2 级均用线性模型与概率假设密度滤波，且对海面反射面单独处理并设最小水听器数。当双反射到达稀少且仅被极少数水听器收到时，该准则会丢弃可用信息。第二阶段的线性化也难以表达到达时差与位置间的真实非线性。本文动机是取消该准则并直接处理非线性，直接融合单个水听器与水听器对的直达与反射到达时差。

### 取消模糊面与最小水听器准则后的联合处理总体设计

与最近基线相比，本文保留宽基线多鲸三维跟踪目标与到达时差输入，但替换核心处理。保留的是 5 个水听器几何与两阶段中的到达时差提取思想，替换的是第二阶段：不再先跟踪到达时差再算模糊面，也不再设最小水听器数，而是把声速剖面与 Bellhop 射线追踪写入似然，用因子图与置信传播直接处理非线性量测。全部海面反射都被使用，即使仅被一个水听器记录。并行概率数据关联同时在每个单水听器与每个水听器对上进行。

传感器划分为两类。 \(H\) 为 5 时，\(S\) 为 15，其中第一类 \(S_{I}\) 为 5 个单水听器，第二类为 10 个水听器对。每头鲸考虑直达路径与海面反射两条路径，第一类仅有直达减反射一种组合，记 \(p = 0\)，每头至多产生一个量测，第二类有直达与反射的 4 种组合，记 \(p = 1\) 至 \(p = 4\)，每头至多产生 4 个量测。全部鲸在单个传感器上的量测上限为 \(L = P W\)，第一类 \(P = 1\)，第二类 \(P = 4\)。第一类虚警均匀分布在 \([0, y_{max}^{(s)}]\)，第二类在 \([-y_{max}^{(s)}, y_{max}^{(s)}]\)，因前者恒为正值。

端到端数据流按序为，一是 5 个水听器以 48 kHz 采集含脉冲的连续波形，扫描周期 \(T_{n}\) 为 10 s，二是沿用 [20, 23] 第一阶段由互相关图提取各传感器的到达时差向量 \(y_{n}^{(s)}\)，其长度 \(M_{n}^{(s)}\) 随检出数变化，三是 Bellhop 预计算网格经插值给出每个粒子对应的建模到达时差，四是对每个传感器并行计算路径与量测的关联权重，五是粒子置信传播融合全部传感器信息输出边缘后验，六是加权平均得三维轨迹。联合后验涉及状态 \(x_{0:n}\)、路径关联 \(a_{1:n}\) 与量测关联 \(b_{1:n}\)，分解为先验、转移与传感器因子的连乘。原文未披露波形级张量形状与帧率细节，本文仅按量测向量维度追踪汇合点。

\[\begin{aligned} \displaystyle f(\bm{x}_{{\color[rgb]{0,0,0}0}:n},\bm{a}_{1:n},\bm{b}_{1:n}|\bm{y}_{1:n}) \displaystyle\propto f(\bm{x}_{0})\prod^{n}_{n^{\prime}=1}f(\bm{x}_{n^{\prime}}|\bm{x}_{n^{\prime}-1}) \\ \displaystyle \times\prod^{S}_{s=1}R^{(s)}\big(\bm{x}_{n^{\prime}},\bm{a}_{n^{\prime}}^{(s)},M_{n^{\prime}}^{(s)};\bm{y}^{(s)}_{n^{\prime}}\big) \\ \displaystyle \times\prod_{\ell=1}^{L}\prod_{m=1}^{M_{n^{\prime}}^{(s)}}\Psi_{\ell{\color[rgb]{0,0,0},}m}(a_{n^{\prime},\ell}^{(s)},b_{n^{\prime},m}^{(s)}), \end{aligned}\]

该式给出至当前时刻所有状态与关联变量的联合后验分解，\(f(x_{0})\) 为先验，\(f(x_{n'} | x_{n'-1})\) 为状态转移，\(R^{(s)}\) 概括单个传感器的生成模型，\(\Psi_{\ell,m}\) 检查路径导向量与量测导向量是否一致。统计直觉是把时间连续性与空间生成过程写成连乘因子，使全局推断可分解为局部消息。极端下，若某传感器漏检严重，其 \(R^{(s)}\) 趋于漏检概率连乘，对后验影响减弱，若虚警极多，一致性因子会压低错误配对权重。分解结果直接决定因子图结构，下游置信传播沿边传递消息以近似边缘后验。

### 直达与海面反射到达时差如何经射线追踪变成似然

声传播建模只保留两条路径，直达路径记为 DP，海面反射记为 SR。第一类传感器的建模到达时差为同一水听器上反射到达减直达到达，恒为正，第二类传感器的 4 种组合为两个水听器上直达与反射的交叉相减，可正可负，分别为 \(p = 1\) 的直达减直达，\(p = 2\) 的直达减反射，\(p = 3\) 的反射减直达，\(p = 4\) 的反射减反射。 Bellhop 根据给定的随深度变化声速剖面，计算从假设鲸位置 \(x_{n,w}\) 到各水听器的两条路径到达时刻，相减即得建模到达时差 \(h_{p}^{(s)}(x_{n,w})\)，该函数对位置高度非线性。量测 \(y_{n,m}^{(s)}\) 建模为该值加零均值高斯噪声。

\[\displaystyle y_{n,m}^{(s)}=h^{(s)}_{p}(\bm{x}_{n,w})+\epsilon_{n,w,p}^{(s)},\]

该式目标是描述单个检出量测的生成，\(y_{n,m}^{(s)}\) 为第 \(s\) 个传感器第 \(m\) 个到达时差，\(h_{p}^{(s)}\) 为上述非线性建模值，\(\epsilon_{n,w,p}^{(s)}\) 为零均值高斯噪声，方差 \((\sigma^{(s)})^{2}\) 在同一传感器内对时间与路径取常数。物理直觉是提取误差与建模失配被折叠为加性抖动，方差越小似然越尖锐。极端下，方差趋于零时仅有与建模值几乎相等的量测能获得权重，方差很大时所有量测权重趋平，位置信息丢失。该高斯似然经关联权重调制后进入因子 \(r_{\ell}^{(s)}\)，驱动粒子权重的更新与重采样。

为避免对每个粒子实时追踪， Bellhop 预先在距离 \([0, 10 km]\) 与深度 \([0, 1,800 m]\) 的二维网格上计算各水听器的直达与反射到达时刻，分辨率为距离 50 m 与深度 10 m，粒子滤波时经快速插值得到建模到达时差。量测噪声标准差在单鲸数据取第一类 0.001 s 与第二类 0.025 s，在多鲸与仿真数据取第一类 0.005 s 与第二类 0.006 s。最大绝对到达时差第一类取 2 s，第二类取 8 s，虚警均值 \(\mu_{FP}\) 取 10，直达检出率 \(\xi_{DP}\) 取 0.8，反射检出率 \(\xi_{SR}\) 取 0.5，组合相乘得各 \(d_{p}^{(s)}\)。

### 路径导向与量测导向量如何支撑并行概率关联

量测不确定性包含虚警与漏检。虚警是未由脉冲产生的到达时差，数量服从泊松分布，均值为 10，取值服从均匀分布。漏检是某路径未产生量测，以检出概率 \(d_{p}^{(s)}\) 的伯努利试验描述。为满足每路径至多产生一个量测且每量测至多来自一个路径，引入路径导向变量 \(a_{n,\ell}^{(s)}\) 与量测导向变量 \(b_{n,m}^{(s)}\)。前者表示第 \(\ell\) 个路径是否产生量测及对应序号，后者表示第 \(m\) 个量测的来源，第一类 \(L = W\)，第二类 \(L = 4 W\)，下标 \(\ell\) 与鲸号 \(w\) 及组合号 \(p\) 一一对应。

\[\begin{aligned} &r_{\ell}^{(s)}\big(\bm{x}_{n,w},a^{(s)}_{n,\ell},M_{n}^{(s)};\bm{y}^{(s)}_{n}\big)\\ & \triangleq\begin{cases}\displaystyle\frac{d_{p}^{(s)}\big(\bm{x}_{n,w}\big)f_{\ell}^{(s)}\Big(y_{n,a^{(s)}_{n,\ell}}^{(s)} \big| \bm{x}_{n,w},a^{(s)}_{n,\ell}\Big)}{\mu_{\mathrm{FP}}f_{\text{FP}}^{(s)}\bigg(y_{n,a^{(s)}_{n,\ell}}^{(s)}\bigg)},&a^{(s)}_{n,\ell}\!\neq 0\\[5.69054pt] 1\!-\!d_{p}^{(s)}\big(\bm{x}_{n,w}\big),&\text{otherwise.}\end{cases}\end{aligned}\]

该因子汇总单个路径的关联证据，分子为检出概率乘以高斯似然，分母为虚警均值乘以虚警密度，比值大表示量测更可能来自该路径而非虚警，分母中的均匀密度使第二类传感器的允许范围更宽。当 \(a_{n,\ell}^{(s)} = 0\) 时取值为漏检概率 \(1 - d_{p}^{(s)}\)。极端下，若检出概率趋于 1，漏检假设几乎不被允许，若虚警均值很大，分母压低比值使关联偏向保守。该因子经连乘形成 \(R^{(s)}\)，其消息在置信传播中调整各粒子的权重分布。

因子分解对应因子图决定消息走向。顶部为 \(W\) 头鲸随时间的先验与转移链，底部左侧为第一类传感器分支，右侧为第二类传感器分支，每个分支内状态经 \(r_{\ell}\) 连向路径变量，再经一致性因子 \(\Psi_{\ell,m}\) 连向量测变量。并行性体现在每个传感器拥有独立的关联变量与因子副本，全部反射信息无需满足最小数即可进入融合。下图为原文因子图，需沿箭头看主路径与双分支汇合位置。

[![原论文 Fig. 1：Factor graph representing the factorization of the joint posterior in (3).](https://arxiv.org/html/2612.02946v1/FactorGraph-Paper-TikZ.svg)](https://arxiv.org/html/2612.02946v1/FactorGraph-Paper-TikZ.svg)

*论文图 1：因子图结构示意：顶部状态链向下连接两类传感器分支的关联因子与一致性因子（原论文 Fig. 1）。*

图中顶部三框为前一时刻状态、转移函数与当前状态，向下分出多条边至左右两组 \(r\) 因子，左侧一组标为 \(r_{1}\) 至 \(r_{W}\)，右侧一组标为 \(r_{1}\) 至 \(r_{4W}\)，分别对应两类传感器的路径数。每个 \(r\) 下连一个圆形 \(a\) 节点，再经方形 \(\Psi\) 连向圆形 \(b\) 节点，\(\Psi\) 以多列形式展开以表示全部路径与量测组合，堆叠阴影表示对多鲸多传感器的复制。置信传播以粒子实现，每头鲸用 10,000 个粒子表示边缘后验并加权平均，运动取恒速模型，扫描周期为 10 s，先验位置方差为 \((5 m)^{2}\) 量级。

### 单鲸与三鲸实测轨迹对比说明了什么

评测用美国海军 AUTEC 场区第二届 DCLDE 研讨会抹香鲸数据，单鲸约 25 min，多鲸约 20 min，其中仅约 6 min 内有 3 头鲸稳定发声，方法假设鲸数固定已知故仅用该段。 5 个水听器几何相同，任意两头鲸最小间距约 1.2 km，使不同鲸到达时差在几乎全部第二类传感器上相差至少 3 倍标准差，从而可区分并忽略合并量测。实测无真实轨迹，以 [19, 20, 22, 23] 结果为对照，所有本方法曲线为 100 次蒙特卡罗运行平均。仿真真值取 [23] 轨迹并对稀疏深度线性插值，传感器与噪声参数与多鲸实测相同。

#### 单头鲸轨迹的一致性

单鲸场景检验非线性直接处理是否损失精度。图中分三行显示位置随时间变化，横轴均为时间，单位为 min，纵轴自上而下为 \(x\)，单位为 km，\(y\)，单位为 km，\(z\)，单位为 m，红色圆点为 [19] 逐脉冲估计，黑色虚线为 [20] 贝叶斯跟踪，蓝色实线为本文方法。需关注 \(x\) 在约 5 min 处的爬升与 \(z\) 在约 14 min 处的下潜是否三者重合。

[![原论文 Fig. 2：Comparison of the 3-D tracking results of our proposed method with the methods in \[19, 20\] for the…](https://arxiv.org/html/2612.02946v1/dataWhaleNew_cropped.svg)](https://arxiv.org/html/2612.02946v1/dataWhaleNew_cropped.svg)

*论文图 2：单头鲸三维跟踪对比：三方法在水平与深度轨迹上几乎重合（原论文 Fig. 2）。*

3 条曲线在 3 个面板几乎重合。 \(x\) 自约 10 km 平坦至约 5 min 后爬升至约 10.5 km，\(y\) 自约 -15 km 近线性降至约 -17 km，\(z\) 在约 -650 m 至约 -760 m 间起伏并在约 13 min 至约 15 min 下潜后回升。红色圆点离散但包络与两条跟踪线一致，蓝色实线与黑色虚线差异仅在米级抖动。该一致性表明直接处理非线性似然与插值网格未引入系统偏置，单鲸条件下取消线性化仍能复现既往轨迹。

#### 三头鲸实测中水平与深度的分化

多鲸实测检验稀疏反射下的水平与深度表现。图中仍为三行，横轴为约 11 min 至约 16.5 min，纵轴为 \(x\)，单位为 km，\(y\)，单位为 km，\(z\)，单位为 m，红色圆点为 [22] 或相关既往点估计，黑色虚线为 [23] 跟踪，蓝色实线为本文方法， [22] 未提供深度故底层无黑色之外的对照。需对比顶部 \(x\) 三线重合度、中部 \(y\) 低位两线的偏离，以及底部蓝色连续深度与黑色稀疏短线的差异。

[![原论文 Fig. 3：Comparison of the 3-D tracking results of our proposed method with the methods in \[22, 23\] for the…](https://arxiv.org/html/2612.02946v1/dataWhalesFinal_cropped.svg)](https://arxiv.org/html/2612.02946v1/dataWhalesFinal_cropped.svg)

*论文图 3：三头鲸实测对比：水平基本一致，深度仅本文给出连续轨迹（原论文 Fig. 3）。*

顶部 \(x\) 三头鲸分别位于约 13 km、约 17 km 与约 18 km 附近，三方法基本重合。中部 \(y\) 最高一头重合良好，低位两头本文蓝色线高于 [23] 黑色虚线约数百米，作者归因于反射检出率取 0.5 使稀疏量测仍被关联至含反射组合。底部深度中 [23] 仅有零星短线，本文给出 3 条连续蓝色轨迹，其中起始约 -300 m 一头近匀速上浮，而 [23] 在约 15.3 min 处曾跃降至约 -1 km，该突变在原文讨论中被视为可疑。连续性主要来自运动模型外推而非密集量测约束。

### 充足反射仿真与检出率设置带来何种代价与增益

实测多鲸段反射稀少导致深度几乎无约束，为验证方法完整能力，作者构造反射充足的仿真。3 条真值取自 [23] 估计并对深度线性插值，包含一次至约 -1,000 m 的下潜与回升，传感器几何、噪声标准差与检出率与多鲸实测相同。仿真仍平均 100 次蒙特卡罗运行，三维均方根误差在全部时刻、全部鲸与全部运行上平均。该设置把可疑下潜直接作为真值，便于检验对大机动深度的跟踪能力。

仿真图中布局与多鲸实测相同，横轴为约 10.5 min 至约 16.5 min，纵轴为 \(x\)，单位为 km，\(y\)，单位为 km，\(z\)，单位为 m，黑色虚线为真值，蓝色实线为本文估计。需观察水平两行是否完全重叠，以及底层交叉下潜轨迹在约 15.5 min 谷底处是否跟住，蓝色与黑色差异即为误差来源。

[![原论文 Fig. 4：3-D tracking results of our proposed method for the simulated scenario of three simultaneously…](https://arxiv.org/html/2612.02946v1/simWhalesFinal_cropped.svg)](https://arxiv.org/html/2612.02946v1/simWhalesFinal_cropped.svg)

*论文图 4：三头鲸仿真跟踪：估计与真值在水平与深度上几乎重叠（原论文 Fig. 4）。*

三行中蓝色实线与黑色虚线几乎完全重叠。 \(x\) 三线保持约 13 km、约 17 km 与约 18 km 水平，\(y\) 分别位于约 6.4 km 至约 7.9 km 缓变，\(z\) 中两条平直轨迹位于约 -700 m 与约 -1,100 m 附近，第三条自约 -300 m 下潜至约 -1,000 m 后在约 15.5 min 回升，全程被蓝色线跟住。平均三维均方根误差为 6.6 m，表明反射充足时位置与深度同时收紧，与实测稀疏时的发散形成对照。该误差仅在仿真理想检出与已知声速剖面下成立。

负结果集中在 \(y\) 偏离与深度可信度。反射检出率固定为 0.5 使方法倾向于把个别量测解释为含反射组合，调低该值可缓解低位两头的上偏，但作者强调该概率表征传感过程而非数据质量，不应随数据稀疏临时改动。深度连续轨迹在无反射时实质由恒速模型与小深度驱动噪声维持，外推正确与否无法由实测验证。代价是网格分辨率 50 m 与 10 m 的量化、插值误差，以及每头 10,000 个粒子的计算负担，原文未给出运行时间与显存。

### 固定鲸数与稀疏反射下的假设边界与复现前提

方法假设鲸数固定已知，实测仅截取 3 头稳定发声的约 6 min，全长约 20 min 中数目变化的时段未被验证。鲸间独立运动与恒速假设忽略协同与急机动， 1.2 km 最小间距保证可分，若鲸群更密集则合并量测假设被违反，而合并模型未被纳入。关联假设每路径至多一个量测且每量测至多一个来源，在高密度脉冲重叠时可能失效。

部署要求水听器位置已知且同步，声速剖面已知以驱动 Bellhop，网格覆盖距离与深度有限，外推超出范围需重算。检出率与虚警均值取常数且与状态无关，实际检出随距离、朝向与信噪比变化。单鲸与多鲸噪声标准差相差数倍，最大到达时差取 2 s 与 8 s，均依赖阵形先验。稀疏反射时深度估计退化为运动模型外推，需谨慎解读连续曲线的物理含义。

复现核对上，原文未披露代码、模型与数据的公开状态，本次未发现来源绑定且完成 HTTPS 状态验证的资源，不得声称代码、模型或数据已公开或当前可用。本方法无模型训练阶段，不涉及神经网络权重，复现依赖自行实现的预处理与参数设置，预处理沿用 [20, 23] 第一阶段，需自行实现互相关图提取与参数调优。先验均值依赖既往首时刻估计， 100 次平均掩盖单次方差，原文未报告置信区间与单次失效案例。

工程选型上，宽基线且有声速剖面并期望利用反射时，可采用本文直接融合全部单水听器与水听器对信息的做法，尤其反射充足时增益明确。短距常声速或仅需水平跟踪时，更轻的线性框架已足够。反射稀疏时应降低对深度连续性的信任，或辅以深度先验与更保守的反射检出率。本论文无试听演示页，效果以轨迹图与仿真误差为准，不涉及听感评价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率为 48 kHz， 5 个海底水听器间距约 3.7 km 至 7.6 km，扫描周期为 10 s， Bellhop 网格距离为 0 km 至 10 km 步长 50 m，深度为 0 m 至 1,800 m 步长 10 m，最大到达时差第一类为 2 s 第二类为 8 s，原文未披露帧率与实时系数
- **训练与评测数据**：使用 AUTEC 场区第二届 DCLDE 抹香鲸数据，单鲸约 25 min，多鲸约 20 min 取其中约 6 min 三头稳定发声段，仿真真值取既往估计并对深度线性插值，语种不适用，划分为实测对照与仿真定量两部分
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，本方法为统计模型与粒子滤波，无神经网络训练阶段，推理需每头 10,000 个粒子与 Bellhop 网格插值，原文未披露具体硬件与耗时
- **核心超参数与配置**：恒速运动模型，驱动噪声方差单鲸各向同性，多鲸深度方向压小，先验位置方差为 5 m 量级速度方差为 0.5 m/s 量级，量测噪声标准差单鲸为 0.001 s 与 0.025 s 多鲸为 0.005 s 与 0.006 s，虚警均值为 10，直达检出率为 0.8 反射检出率为 0.5
- **推理速度与部署开销**：原文未披露延迟吞吐显存与实时系数，序贯粒子滤波每步更新 10,000 个粒子权重， Bellhop 预计算加插值避免逐粒子追踪， 100 次蒙特卡罗平均掩盖单次耗时
- **开源产物与协议状态**：原文未披露代码、模型与数据的公开状态，本次未发现来源绑定且完成 HTTPS 状态验证的资源，不得声称代码、模型或数据已公开或当前可用，本方法无模型训练阶段，复现需自行实现预处理与参数设置
- **附录与补充材料要点**：原文未披露附录证明，失效案例讨论包含约 15.3 min 可疑深潜与低位两头水平偏离，未来工作指向未知数目扩展，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02946v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将Bellhop射线追踪直接嵌入因子图似然，经预计算网格插值为每个粒子提供非线性建模TDOA。

- 核心优势：联合处理5个单水听器与10个水听器对全部DP-SR组合，取消最小水听器数准则使稀疏反射仍被利用。

- 主要短板：两段实测无真值仅视觉一致，仿真6.6m无同场景基线且无正式消融表，无法判定优劣。

- 主要短板：目标数W假设固定已知仅用6min稳定段，仿真真值取自[23]估计轨迹插值存在循环论证风险。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
