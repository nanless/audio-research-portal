---
title: "BTS-Flow:Modeling Multimodal Sequences as Heterogeneous Observations of Continuous Latent Dynamics"
date: 2026-12-24
draft: false
tags: [多模态情感极性分析, 状态空间模型, 多模态学习, 音视频, 语音]
categories: [论文速递]
description: "BTS-Flow 以时间索引的潜状态、模态专属观测函数和创新修正统一异步多模态证据，在预测与稀疏观测上更强，但依赖对齐时间戳、缺少真实潜轨迹验证，并带来额外积分开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36274"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "异步多模态观测如何共享连续潜状态"
paper_digest_original_title: "BTS-Flow:Modeling Multimodal Sequences as Heterogeneous Observations of Continuous Latent Dynamics"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36274v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36274v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36274v1.pdf"
paper_digest_version_manifest_sha256: "5d287a4c3dcb75c181e0ce63bf3f3535a4edf28f153c891f6b386e942060af74"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "BTS-Flow 以时间索引的潜状态、模态专属观测函数和创新修正统一异步多模态证据，在预测与稀疏观测上更强，但依赖对齐时间戳、缺少真实潜轨迹验证，并带来额外积分开销。"
paper_digest_reader_sections: [{"heading":"观测时刻不同，任务状态却要在同一时间轴上演化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"用连续潜状态传播和创新更新重排异步多模态证据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"状态相关分量、私有分量与观测空间一阶约束如何计算","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从联合目标训练到事件驱动推理的完整路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨数据集预测、网格敏感度与开销给出了什么证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、稀疏观测与潜空间诊断能隔离哪些机制","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与工程选型","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chunlei Meng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yiyong Xiao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Pengbin Feng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jacqueline J. Pang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhenyu Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chih-Ting Liao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chun Ouyang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhongxue Gan"}]
paper_digest_abstract_sha256: "df2b6114d8eec99a183c9f4cf116331e9c64b92576b1b9041aadc0e76a02504f"
paper_digest_sidecars: {"citation.bib":{"sha256":"55b26730a797b48ff07c0bbb2a736fe921e6ca61cb78f072b1014935e65152d3","url":"/audio-research-portal/client/papers/2026-12-24/2612-36274/citation.bib"},"citation.json":{"sha256":"3b6948e76c8541625934198a102d67b1b289af1e790b71b8c88096c46c7a2cc1","url":"/audio-research-portal/client/papers/2026-12-24/2612-36274/citation.json"},"citation.ris":{"sha256":"e32782111f95d2a09043a733184363739fdc3e855c0066511a2a15a8247ca2fd","url":"/audio-research-portal/client/papers/2026-12-24/2612-36274/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"313936f93c7b8cdafd1b5e06763c45d5afc9a97f8980e51aa6628b5a7932502f","url":"/audio-research-portal/client/papers/2026-12-24/2612-36274/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "60dfbaa8949aee2939611c3816ca84e6f0d9580faef40e0ffe53eb8a3b51b7ce"
paper_digest_api_reader_plan_sha256: "27fcdc96d2f262ca2434ab790d56e2d443f716de0f64b5b1db5002e6d5dd4253"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c7ca191a0a57e782cc386323fa24d3119bd2b780754cc010f7e569b08160e43f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "224d57b81656576971868a953f998cf88b309d10acdd7e1de3072fb68ad3365c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b378b174dc5ffbc61e06121a67e938f886c0b3fb54ca48e9a7a65255603d4079"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fee0d00e8f01df4605b58634bd2f30d2ffb1292883b9e107c8df8edd4853f226"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 异步多模态观测如何共享连续潜状态

> 英文题目：*[BTS-Flow:Modeling Multimodal Sequences as Heterogeneous Observations of Continuous Latent Dynamics](https://arxiv.org/abs/2612.36274v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.8/10 | 清晰度 7.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Chunlei Meng：机构信息未能从 arXiv PDF 文本可靠映射
- Yiyong Xiao：机构信息未能从 arXiv PDF 文本可靠映射
- Pengbin Feng：机构信息未能从 arXiv PDF 文本可靠映射
- Jacqueline J. Pang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhenyu Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Chih-Ting Liao：机构信息未能从 arXiv PDF 文本可靠映射
- Chun Ouyang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhongxue Gan：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 多模态序列同时包含任务信息随时间的连续演化，以及各模态在独立帧率或事件时刻上被观测的采样结构。现有方法多在已观测位置构造离散状态，再通过跨模态注意力、图结构或其他融合算子交互，因而两次观测之间的表示保持隐含，并把计算路径绑定到特定采样网格。论文将这个问题表述为：如何从模态专属且异步到达的观测中估计一个按样本时间推进的共享任务潜状态。

**核心思路与方法架构：** 作者提出行为时间与语义流（Behavioral-Time and Semantic Flow，BTS-Flow），把连续纪时的潜状态传播与观测事件驱动的状态修正分开。所有样本的纪时时间戳共享同一训练集时间尺度 \(T_s\) 进行缩放；各模态经编码器后分成状态相关分量和模态私有分量，私有分量只用于重构原编码特征，模态专属观测函数 \(G_m\) 将共享状态映射到各自的观测空间。新证据到达时，模型先通过连续动力学从上一后验状态传播出先验，再依据观测与预测之差形成新息并修正状态；同时到达的观测以置换不变方式聚合。语言只作为离散事件进入状态更新，声学和视觉还可由时间戳感知的局部多项式估计表示速度，并用 \(G_m\) 的雅可比把同一潜速度前推到各自观测空间，施加一阶一致性约束。

**关键实验与核心代价：** 在 CMU-MOSI 词级对齐特征协议下，保留全部声学和视觉观测进行评测时，BTS-Flow 的 Acc-2（二分类准确率）为 90.4%，高于同一设置下最强可比基线 CaReFlow 的 89.8%（同一比较表中 MulT 为 88.1%）。消融中，离散转移配置在 CMU-MOSI/CH-SIMS-v2 上的 Acc-2 为 89.7%/82.9%，低于完整模型的 90.4%/83.8%；去除新息更新造成该组最大下降（0.8/1.0 个点）。测试时仅保留 25% 的声学和视觉观测、保持语言事件与剩余观测时间戳不变，CMU-MOSI 的 Acc-2 从 90.4% 降至 86.6%，降幅 3.8 个点，小于 Neural CDE 的 5.3、GRU-ODE-Bayes 的 5.4 和 CaReFlow 的 6.9。代价是参数量 188.10M、相对 MulT 的延迟为 1.31 倍、峰值显存 3.48 GB；Dopri5 相对 RK4 未提高 Acc-2，却把每传播区间的向量场评估次数从 4.3 增至 6.3。

**适用边界与深读导览：** 正文说明 MOSI/MOSEI 主实验先把声学和视觉帧聚合到强制对齐的词级网格，且网格变化和稀疏化主要发生在测试阶段，因此结果支持对观测安排变化较不敏感，不能直接外推到带时钟偏移、传感器延迟和原生事件触发采集的异步流。基准没有真实语义潜轨迹，CQE、FOE 与速度余弦只能检验观测空间内的推断和一致性。深读时应重点核对词级对齐协议能够承载多少异步性结论、语言不参与速度约束的设计边界，以及相对延迟代价在实际硬件和在线推理条件下是否可接受。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 观测时刻不同，任务状态却要在同一时间轴上演化

#### 两种时间结构

一段带语音与画面的多模态交互同时有两个时钟：任务信息随对话推进而演化，传感器按各自网格取样。语言通常以词或词尾为离散事件出现，声学与视觉特征在原始抽取阶段按帧连续出现，三者的时刻、速率和间隔各自变化。多数模型直接在被观测到的序列位置上构造状态，再用跨模态注意力或图表征交换信息；观测之间的任务状态留在模型内部，计算轨迹因此绑定到某一种离散网格。

设模态 \(m\in\{l,a,v\}\) 在自身时刻提供观测 \(x_{m,i}\)，并定义按样本计的连续潜状态 \(z(τ)\in\mathbb{R}^{d_z}\)。模型把观测写成 \(s_m(τ)=G_m(z(τ))+\epsilon_m(τ)\)：\(G_m\) 是该模态的观测函数，可具有不同的坐标和维度，\(z\) 的时间坐标由整个样本的时间原点与训练集统一尺度 \(T_s\) 决定，即 \(τ=(t-t_0)/T_s\)。观测时刻承担证据到达标记，\(τ\) 索引潜状态演化；每个样本统一使用训练集尺度，以保留样本间真实历时速率的差异。

#### 连续估计要解决的矛盾

这个表示把“模态输出是否相等” 换成“同一潜速度能否解释各观测空间的变化”。在语音情感或对话任务里，声学特征在词间发生变化，视觉面部动作有自己的帧率，语言只在词尾到达；BTS-Flow 让共享潜在轨迹在两次证据之间按学到的速度场传播，证据到达时再借创新修正状态。语言保留为离散词尾事件，声学与视觉的一阶变化则借助各自观测函数的雅可比约束同一个潜速度。该局部连续性属于可检验建模假设；过滤得到的 \(z\) 估计应视为潜状态的可估近似，并与未知真实语义轨迹区分。

CaReFlow 中的连续变量 \(τ\) 是两种模态表征分布间的输运进度，服务于跨模态分布对齐；Neural ODE、Latent ODE 等方法研究连续隐状态，其设置通常以统一观测通道为主；ODEWorld 直接监督单个物理轨迹的速度。本文的增量在于把异步多模态证据视作同一时间潜过程的测量，以滤波式传播与更新完成融合，路径独立于检索后融合和生成模型逆向采样。代价是需要时间戳和局部可微假设，还需数值积分；当观测很密且已有共同词网格时，新增结构的收益与开销必须实测比较。

### 用连续潜状态传播和创新更新重排异步多模态证据

BTS-Flow 保留各模态独立编码器、状态相关与模态私有拆分、模态专属观测函数、事件时刻的创新更新、连续潜传播及声学/视觉一阶监督。相比最近流程型基线 CaReFlow，它不把一种模态分布沿合成坐标输运到另一分布，而是把样本内历时 \(τ\) 作为自变量，让潜状态在两个观测事件之间由同一个 \(v_\theta\) 传播；模态残差由私有分量和重建损失吸收，公共动力学只负责可被各 \(G_m\) 解释的部分。

下面的总览图把语言事件、声学帧与视觉帧的异步到达，和潜状态传播、观测驱动修正、时间读出及预测头放在同一条执行线上。读图时可以先沿横轴看 \(ρ_0\) 到 \(ρ_K\) 的事件顺序，再沿下方五个模块看每个张量如何生成；私有分支只进入重建解码器，潜状态初始化、更新、动力学和任务头均使用状态相关分支。

![原论文 Figure 2：Overview of BTS-Flow. BTS-Flow models asynchronous linguistic, acoustic, and visual inputs as…](/audio-research-portal/images/papers/2612.36274/figure-2-679631fd7b0d15c9.png)

*论文图 2：异步语言、声学与视觉观测经状态传播、创新更新、时间读出和预测头的总览（原论文 Figure 2）。*

图中先验状态 \(z_k^{-}\) 与后验状态 \(\bar z_k\) 交替出现：上方长条表示区间积分，下方长条表示新观测带来的状态修正，二者的和成为下一事件前的起点。下方把编码分解、观测预测、创新映射、连续动力学和声学/视觉差分监督分开列出；右侧四个训练项分别约束重建、共享—私有协方差、后验观测一致性和一阶速度一致。示意图事件索引从 0 起、正文从 1 起，只是编号约定。

#### 1 秒算例中的张量去向

取 CMU-MOSEI 的 1 秒音视频片段作形状教学算例，用它追踪张量形状；该算例独立于论文中的具体样本。原文披露的名义抽取率为声学 20 Hz、视觉 15 Hz，所以 1 秒约有 20 个声学帧与 15 个视觉帧，原始维数记作 \(d_a^{raw}\)、\(d_v^{raw}\)，数值在原文中缺失。为便于追踪，假设强制对齐在该窗口给出 5 个词尾事件；在论文的标准评测协议中，各词区间内的声学、视觉帧会先聚合成词级观测，因此模型实际收到 5 组语言、声学、视觉向量；原始帧逐事件馈入属于另一种使用方式。若采用原始帧输入，每个帧事件各有保留时间分辨率的编码。

每个模态先得到 \(h_{m,i}=F_m(x_{m,i})\)，再拆成 \(s_{m,i}=S_m(h_{m,i})\) 与 \(p_{m,i}=P_m(h_{m,i})\)；\(h\)、\(s\)、\(p\) 的维度原文只给出网络隐藏宽度 128，输出维度未披露，故分别记为 \(d_{h,m}\)、\(d_{s,m}\)、\(d_{p,m}\)。声学/视觉的 \(h\) 还进入最多 5 个相邻观测的加点局部二次回归，得到 \(\dot h_{m,i}\) 与标量置信度 \(\xi_{m,i}\)，再经 \(S_m\) 的雅可比—向量乘积得到观测空间导数 \(u_{m,i}\in\mathbb{R}^{d_{s,m}}\)。语言只保留 \(s_{l,i}\)，并跳过失真的一阶时间求导。

按所有模态的观测时刻排序并合并同一时刻的观测，第一组事件经置换不变的 \(I_\phi\) 生成 \(\bar z_1\in\mathbb{R}^{128}\)。此后每个区间用 RK4 对 \(v_\theta\) 积分得到先验 \(z_k^{-}\in\mathbb{R}^{128}\)；在该事件处，各 \(G_m(z_k^{-})\in\mathbb{R}^{d_{s,m}}\) 与观测 \(s_{m,i}\) 相减成创新，连同模态标记送入置换不变的 \(U_\psi\)，输出修正量 \(\Delta z_k\in\mathbb{R}^{128}\)，后验为 \(\bar z_k=z_k^{-}+\Delta z_k\)。最终序列级读出把各 \((\bar z_k,ρ_k)\) 汇成任务向量，再交给两层多层感知机预测头；连续情感分数可离散成分类，具体任务输出维数随数据任务而定。

### 状态相关分量、私有分量与观测空间一阶约束如何计算

#### 共享—私有拆分与观测一致性

对每个观测 \(h_{m,i}\)，编码器拆出允许约束公共状态的 \(s_{m,i}\) 和只保留模态残差的 \(p_{m,i}\)。解码器按 \(\hat h_{m,i}=D_m(s_{m,i},p_{m,i})\) 重建骨干表示，故重构损失为 \(L_{rec}=\sum_m\sum_i\|\hat h_{m,i}-h_{m,i}\|_2^2\)；另在小批量上对两支做协方差约束 \(L_{sep}=\sum_m\|Cov(S_m,P_m)\|_F^2\)。后一项只压低两支之间的交叉协方差，状态支的方差没有附加约束；原文明确将它定位为结构归纳偏置，严格可辨识解耦超出此项目标。

私有因子的作用范围限于 \(D_m\)；初始化 \(I_\phi\)、创新更新 \(U_\psi\)、速度场 \(v_\theta\) 与预测头的输入均取自状态相关部分。让状态支保有任务信息主要靠任务损失。每个观测时刻还要求后验状态经 \(G_m\) 预测出的证据接近编码器提取的 \(s_{m,i}\)：\(L_{obs}=\sum_m\sum_i\|G_m(\bar z_{k(i,m)})-sg(s_{m,i})\|_2^2\)，其中 \(sg\) 表示目标侧停止梯度。该式固定观测目标，把“已吸收证据的状态” 拉回可解释该模态观测的区域，并让梯度从预测侧流入状态估计。

#### 连续传播、创新更新与一阶约束

设合并后的观测时刻为 \(ρ_1<ρ_2<\cdots<ρ_K\)，同一时刻到达的多模态观测组成集合 \(I_k\)。从第二组事件起，传播为 \(z_k^{-}=\Phi_\theta(\bar z_{k-1};ρ_{k-1},ρ_k)=\bar z_{k-1}+\int_{ρ_{k-1}}^{ρ_k}v_\theta(z(τ),τ)dτ\)，由固定步长 RK4 给出。先验再预测各模态观测 \(\hat s_{m,i}=G_m(z_k^{-})\)，创新 \(e_{m,i}=s_{m,i}-\hat s_{m,i}\)，更新写为 \(\Delta z_k=U_\psi(z_k^{-},\{(m,e_{m,i},s_{m,i})\})\)，后验 \(\bar z_k=z_k^{-}+\Delta z_k\)。同一时刻的多路证据用带模态嵌入的置换不变集合函数聚合，更新造成的估计跳变属于滤波修正，真实潜过程仍按连续速度场理解。

对声学与视觉，取 \(h_{m,i}\) 的时间戳邻域 \(W_{m,i}\)，用实际时间差拟合局部二次多项式 \(h_m(τ)\approx\sum_{r=0}^{2}\beta_{m,i,r}(τ-τ_{m,i})^r\)，一阶系数即 \(\dot h_{m,i}\)，拟合残差给出 \(\xi_{m,i}=\exp(-5\varepsilon_{m,i})\) 的降权。由链式法则，观测空间真实局部变化估计为 \(u_{m,i}=J_{S_m}(h_{m,i})\dot h_{m,i}\)，实现时采用雅可比—向量乘积，以节省显式展开雅可比矩阵的开销；语言作为离散事件跳过此步骤，以避免把词义更换误当成连续时间变化。

观测函数一侧给出另一种变化预测：\(dG_m(z(τ))/dτ=J_{G_m}(z(τ))v_\theta(z(τ),τ)\)。训练时在更新前的先验 \(z^{-}_{k(i,m)}\) 处计算 \(J_{G_m}(z^{-}_{k(i,m)})v_\theta(z^{-}_{k(i,m)},τ_{m,i})\)，并与停止梯度的 \(u_{m,i}\) 比较，得到 \(L_{1st}=\sum_{m\in\{a,v\}}\sum_{i:k>1}\xi_{m,i}\|J_{G_m}(z^{-}_{k(i,m)})v_\theta(z^{-}_{k(i,m)},τ_{m,i})-sg(u_{m,i})\|_2^2\)。它约束的是不同观测坐标里的变化率，两个 \(G_m\) 的输出向量可保持各自坐标；该损失仅覆盖初始化之后的事件，局部多项式允许非均匀采样间隔。

### 从联合目标训练到事件驱动推理的完整路径

#### 联合目标与参数边界

总目标为 \(L=L_{task}+λ_{rec}L_{rec}+λ_{sep}L_{sep}+λ_{obs}L_{obs}+λ_{1st}L_{1st}\)，默认权重分别为 0.1、0.01、1.0 与 0.1；\(L_{task}\) 来自下游情感、幽默或讽刺标签。任务损失使状态轨迹和读出有判别力，\(L_{rec}\) 保留模态信息，\(L_{sep}\) 抑制两支交叉协方差，\(L_{obs}\) 对齐后验状态的可解释观测，\(L_{1st}\) 约束声学/视觉速度。两处 \(sg\) 只截断目标侧，预测侧保留完整梯度，所以观测编码器与观测函数通过各自对应项接受梯度。

所有新训练配置使用 AdamW，初始学习率 \(1\times10^{-4}\)，权重衰减 \(1\times10^{-5}\)，批大小 32，梯度裁剪 1.0，最多 50 轮，并在验证集上以耐心 8 早停。原文把编码器、观测函数和速度场作为共同优化组件，训练表为单阶段描述；反向传播经数值求解器的具体实现（伴随灵敏度或直接反传）在原文中尚未展开。后文线性探针实验另行冻结训练后的编码器，那是诊断步骤，与主训练阶段分开。

#### 推理为何不是逆向采样

推理沿时间正向进行：给定按时间到达的观测，模型从第一组事件初始化，随后用 RK4 在事件间向前传播，在每组事件处计算创新并更新；若要查询无观测时刻 \(τ^{\star}\in(ρ_k,ρ_{k+1})\)，就从 \(\bar z_k\) 积分到 \(τ^{\star}\)。该流程用于状态传播、创新更新与查询，独立于逆向采样或自回归词元生成。声学/视觉一阶监督用于训练和诊断；部署阶段执行传播、更新和读出。原文对随机采样温度或生成采样步数均无描述，本路径采用确定性前向状态估计。

序列级任务把整条 \((\bar z_k,ρ_k)\) 交给时间读出，因此评测流程默认能看完整轨迹，属于离线序列预测；时间分辨读出可直接在查询时刻调用任务头，流式缓存、因果延迟、TTFA 或 RTF 属于原文讨论范围之外。也就是说，前向传播的时间方向清楚；严格因果、低延迟的在线语音系统仍需额外设计与验证。

### 跨数据集预测、网格敏感度与开销给出了什么证据

#### 评测口径与主结果

五个基准分成三类：CMU-MOSI、CMU-MOSEI、CH-SIMS-v2 做多模态情感判别，UR-FUNNY 做幽默检测，MUStARD 做讽刺检测；原文对数据集样本量、总时长和具体划分计数均无描述。前三个报告 Acc-7、Acc-2、加权 F1、MAE 与 Corr，CH-SIMS-v2 用 Acc-5 代替 Acc-7，后两个报告 Acc. %；准确率、F1、Corr 越大越好，MAE 越小越好。这是任务标签评测；人工听测、UTMOS、DNSMOS 等神经音频质量代理属于另一类评测。

已发表的参考结果只在数据和特征协议一致时保留；原文明确把它们当描述性参照，显著性结论限于重实现对比。最接近的连续时间方法则在相同单模态输入、潜维数、预测头、划分和调参预算下重实现，并给 5 种子均值±标准差。所有超参只在验证集选择，BTS-Flow 的指标行也附种子波动。

在 CMU-MOSI，BTS-Flow 的 Acc-7、Acc-2、F1、MAE、Corr 为 51.8%、90.4%、90.3%、0.604、0.866；CaReFlow 对应 50.6%、89.8%、89.7%、0.616、0.858，原文报告前者在 Acc-7、Acc-2、F1 分别高 1.2、0.6、0.6 个点。CMU-MOSEI 上 BTS-Flow 为 56.2%、88.4%、88.5%、0.496、0.808，CaReFlow 为 55.7%、87.9%、88.0%、0.504、0.799，三项准确率/F1 各高 0.5 个点；CH-SIMS-v2 上 BTS-Flow 的 Acc-5、Acc-2、F1、MAE、Corr 为 59.2%、83.8%、83.7%、0.269、0.756，CaReFlow 为 57.9%、82.9%、82.9%、0.277、0.745，原文报告分别高 1.3、0.9、0.8 个点。

这些比较说明在上述已完成条目中 BTS-Flow 更强，统计显著性结论须依种子重复；MAE 与 Corr 方向一致，整体预测质量证据更完整，潜动力学正确性交由后文机制诊断。

#### 观测网格变化与跨任务迁移

为区分“换了时间网格后表示是否稳定” 与“预测是否保守”，原文在 CMU-MOSI 的匹配观测预算和相同时间覆盖下构造多套网格。RGS 用中心化核对齐比较同一样本在不同网格下的序列表示，越低越稳；PGS 比较连续情感分数的平均绝对移动，也越低越好；ΔAcc-2 是跨网格准确率极差，Mean Acc-2 是平均表现。

![原论文 Figure 3：Observation-grid sensitivity on MOSI under matched budget and temporal coverage.](/audio-research-portal/images/papers/2612.36274/figure-3-1b9ea28ded74da12.png)

*论文图 3：CMU-MOSI 上四种模型的观测网格敏感度与平均二分类准确率对比（原论文 Figure 3）。*

BTS-Flow 的 RGS 为 0.127 ± 0.016、PGS 为 0.128 ± 0.009，CaReFlow 对应 0.249 ± 0.014、0.217 ± 0.015；跨网格 Acc-2 极差从 3.410±0.310 个点降到 1.860±0.220 个点，同时平均 Acc-2 从 84.19 ± 0.28% 升到 85.06 ± 0.24%。图中 MSAmba 的两项敏感度与平均准确率介于 MulT 和 CaReFlow 之间，未超过 BTS-Flow。不同网格可能暴露不同证据，所以低敏感度表示少受采样安排影响，轨迹逐点完全不变超出该指标要求；平均准确率同时上升，支持优势同时来自预测质量提升。

在幽默检测 UR-FUNNY 与讽刺检测 MUStARD 上，原文用同一状态传播与异步更新核心，不改任务专用结构，只换读出和标签。下面的原文完整表按每个任务两列排布：先前一列为方法名、后一列为 Acc. %；表头中的空列来自原表的跨列标题，表体布局保持原样。

| UR-FUNNY (Acc. %) |  | MUStARD (Acc. %) |  |
| --- | --- | --- | --- |
| MulT | 66.65 | ITHP | 75.30 |
| DMD | 68.70 | MIL | 76.30 |
| Self-MM | 68.77 | MAG-XLNet | 76.47 |
| MMIM | 69.53 | MuLOT | 76.82 |
| DMD+SuCI | 70.84 | MCL | 77.94 |
| AtCAF | 72.13 | MGCL | 77.94 |
| MuLOT | 73.97 | MO-Sarcation | 79.71 |
| CaReFlow | 75.75 | CaReFlow | 82.35 |
| BTS-Flow | 76.66 | BTS-Flow | 83.06 |

表中 BTS-Flow 在 UR-FUNNY 为 76.66%，在 MUStARD 为 83.06%；CaReFlow 分别为 75.75% 与 82.35%，原文报告提升 0.91 与 0.71 个点。两列其余方法均低于各自任务中的 BTS-Flow；该表给出描述性跨任务迁移证据，种子方差或显著性检验在原文该处未提供。任务从情感到幽默/讽刺改变了标签和话语结构，支持核心状态估计可跨任务复用；开放域通用推理属于更大范围问题，需另作验证。

#### 参数与推理开销

连续传播带来额外计算。原文在匹配的 CMU-MOSI 设置下比较参数量、相对延迟、峰值显存与 Acc-2；MulT 和 CaReFlow 的参数量沿用 CaReFlow 比较口径，延迟是相对倍数，绝对毫秒或硬件型号在原文范围之外。读表时结合准确率增益与数值积分开销。

| Method | Params (M) | Rel. latency | Peak mem. (GB) | Acc-2 |
| --- | --- | --- | --- | --- |
| MulT | 185.51 | 1.00 | 3.04 | 88.1 |
| CaReFlow | 185.38 | 1.08 | 3.21 | 89.8 |
| Neural CDE | 186.40 | 1.42 | 3.55 | 89.5 |
| BTS-Flow | 188.10 | 1.31 | 3.48 | 90.4 |

BTS-Flow 有 188.10M 参数、相对 MulT 为 1.31 倍延迟、3.48 GB 峰值显存和 90.4 的 Acc-2；MulT 为 185.51M、1.00、3.04 GB、88.1，CaReFlow 为 185.38M、1.08、3.21 GB、89.8，Neural CDE 为 186.40M、1.42、3.55 GB、89.5。原文指出 BTS-Flow 参数比 MulT 和 CaReFlow 多 1.4–1.5%，延迟低于 Neural CDE 的 1.42 倍；在本组中，延迟与显存处于中等水平，预测 Acc-2 最高，代价是相对更简单路径多出积分计算。

### 消融、稀疏观测与潜空间诊断能隔离哪些机制

#### 结构消融与共享—私有分离

消融表按连续时间状态表示、异质观测建模和观测空间监督三组替换模块；Acc-2 越高、MAE 越低越好。名称中的 w/o 表示去掉该支，Discrete-trans.、Sequence、Per-[0,1] 等是原文的变体名。看表时按组内与完整 BTS-Flow 比较；各变体为同一组内的替换，数据集结果分别列示。

| Variant | CMU-MOSI Acc-2(%) | MAE↓ | CH-SIMS-v2 Acc-2(%) | MAE↓ |
| --- | --- | --- | --- | --- |
| BTS-Flow | 90.4 | 0.604 | 83.8 | 0.269 |
| Continuous-Time State Representation |  |  |  |  |
| Discrete-trans. | 89.7 | 0.617 | 82.9 | 0.280 |
| Sequence | 89.8 | 0.615 | 83.0 | 0.279 |
| Per-[0,1] | 90.0 | 0.611 | 83.3 | 0.275 |
| Heterogeneous Observation Modeling |  |  |  |  |
| Across-Modal | 89.9 | 0.612 | 83.2 | 0.277 |
| w/o Pri-Factor | 90.1 | 0.608 | 83.5 | 0.273 |
| w/o Innovation | 89.6 | 0.619 | 82.8 | 0.281 |
| Dense-IL | 89.9 | 0.612 | 83.2 | 0.276 |
| Observation-Space Supervision |  |  |  |  |
| w/o Lobs | 89.8 | 0.614 | 83.1 | 0.278 |
| w/o L1st | 90.1 | 0.609 | 83.4 | 0.274 |
| Finite-d. | 90.2 | 0.606 | 83.6 | 0.272 |

完整 BTS-Flow 在 CMU-MOSI 与 CH-SIMS-v2 为 90.4%、0.604 与 83.8%、0.269。改用参数匹配的离散转移后为 89.7%、0.617 与 82.9%、0.280；只用序列位置为 89.8%、0.615 与 83.0%、0.279；每样本缩放到 [0,1] 为 90.0%、0.611 与 83.3%、0.275。完整模型在这组中保持最高 Acc-2 与最低 MAE，支持共享训练集时间尺度与连续传播。

异质观测组中，共享一个观测函数 Across-Modal 时为 89.9%、0.612 与 83.2%、0.277，去掉私有因子为 90.1%、0.608 与 83.5%、0.273，去掉创新更新为 89.6%、0.619 与 82.8%、0.281，稠密插值语言为 89.9%、0.612 与 83.2%、0.276。完整模型在组内最优；创新更新去掉后的降幅最大，模态专属观测函数和私有残差均提供增益，语言保持词事件优于人为插密。

观测空间监督组去掉 \(L_{obs}\) 得 89.8%、0.614 与 83.1%、0.278；去掉 \(L_{1st}\) 得 90.1%、0.609 与 83.4%、0.274；用有限差分替代时间戳多项式得 90.2%、0.606 与 83.6%、0.272。它们略低于完整模型；一阶项对 Acc-2 的影响较小，却把 RGS 从 0.127 提高到 0.166，说明只看分类准确率会漏掉对时间动力学的约束。

共享—私有拆分是否只是空壳，原文用冻结训练后编码器的线性探针检查两支的实际信息量。各模态特征先按掩码时间平均，再拼接三模态，状态支与私有支使用完全相同的线性分类器、标签、验证协议和 5 个随机种子；有效秩用来观察样本间变化是否塌缩。

| Dataset | Representation | Linear-probe Acc-2 (%) ↑ | Effective rank |
| --- | --- | --- | --- |
| CMU-MOSI | State-only | 86.8 ± 0.3 | 52.4 |
|  | Private-only | 78.5 ± 0.4 | 70.1 |
| CH-SIMS-v2 | State-only | 79.6 ± 0.4 | 48.7 |
|  | Private-only | 72.0 ± 0.5 | 66.3 |

在 CMU-MOSI，仅状态支的线性探针 Acc-2 为 86.8 ± 0.3%，仅私有支为 78.5 ± 0.4%，原文报告状态支高 8.3 个点；CH-SIMS-v2 分别为 79.6 ± 0.4% 与 72.0 ± 0.5%，高 7.6 个点。有效秩方面状态支为 52.4 与 48.7，私有支为 70.1 与 66.3，状态支保持明显样本间变化，私有支保留较高维变化。由于 \(L_{sep}\) 只约束支间协方差，支内方差由任务与重构目标塑造；这些结果作为经验支持，严格的可辨识证明超出当前设计。私有支仍能解码部分标签信息，说明“私有” 表示架构分工，标签信息仍有保留。

#### 稀疏观测与数值求解

稀疏化实验只在测试时保留 100%、75%、50%、25% 的声学与视觉观测，保持时间覆盖与语言事件；训练统一使用全观测，测试阶段仅改变保留率，所有模型保持原权重。Drop25 是从 100% 到 25% 的 Acc-2 绝对降幅，越低越稳。积分器面板则固定 RK4 训练检查点，只替换推理时求解器，横轴是每个传播区间平均向量场评估次数。

![原论文 Figure 4：(a) Acc-2 (%) on CMU-MOSI under test-time sparsification of acoustic and visual observations.](/audio-research-portal/images/papers/2612.36274/figure-4-096520530636e10d.png)

*论文图 4：测试时声学与视觉观测稀疏化及推理积分器选择对模型表现的影响（原论文 Figure 4）。*

在测试稀疏化面板中，各曲线随保留率下降而降低；BTS-Flow 从全观测到 25% 只降 3.8 个点，MulT 为 7.5、CaReFlow 为 6.9，BTS-Discrete 为 5.0。25% 时 BTS-Flow 的 86.6% 高于 Neural CDE 的 84.2% 和 GRU-ODE-Bayes 的 83.6%，具体连续基线数字见原文表 11。MulT 与 CaReFlow 的输入协议以离散观测位置为主，独立时间戳的作用有限，因此它们的比较主要反映删输入后的任务鲁棒性；时间感知的独立贡献由连续时间基线部分承担。积分器面板中，RK4 与 Dopri5 的 Acc-2 同为 90.4，Dopri5 的 RGS 0.126、连续查询误差 CQE 0.120 仅比 RK4 的 0.127、0.121 各低 0.001，却把平均 NFE/interval 从 4.3 增到 6.3；低阶 Euler 和 Midpoint 的准确率与一致性更差。

#### 不依赖标签轨迹的机制诊断

为检查观测之间的轨迹是否有意义，原文在 CMU-MOSI 删除内部的声学与视觉观测，只在原时间戳查询状态，并用连续查询误差 CQE 衡量 \(G_m\) 预测与留出证据的平方差。CQE 的公式先对各模态在 \(M_c=\{a,v\}\) 内求查询平均，再对两个模态等权平均，属于模态宏平均；它与将两个模态查询合并成一个池的统计量不同。FOE 则按置信度汇总全部有效声学/视觉事件的加权平方误差，Vel.-Cos 按同一权重汇总余弦一致度，属于按观测合并而非模态等权；RGS 对无序网格对等权平均。

![原论文 Figure 5：Continuous-time mechanism analysis on CMU-MOSI.](/audio-research-portal/images/papers/2612.36274/figure-5-30c477ed290cdee2.png)

*论文图 5：CMU-MOSI 上的连续查询、观测空间速度一致性与创新分位诊断（原论文 Figure 5）。*

在机制面板中，BTS-Flow 的 CQE、FOE、RGS 为 0.121、0.176、0.127，Vel.-Cos 为 0.82；Neural CDE 为 0.162、0.333、0.177 与 0.66，其他两种连续基线更弱。去掉 \(L_{1st}\) 后 CQE 0.148、FOE 0.318、Vel.-Cos 0.67，有限差分目标为 0.139、0.246、0.74，说明一阶监督主要约束观测空间的时间几何。即便在共同冻结观测接口下复测，BTS-Flow 的 CQE、FOE 与 Vel.-Cos 仍为 0.127、0.190、0.80，优于 Neural CDE 的 0.155、0.273、0.73，排名不变但差距收窄。

创新分位面板按标准化创新幅度分成 Q1 到 Q5，左轴状态修正幅度从 0.061 升到 0.301，右轴下一观测预测增益从 0.8% 升到 9.1%；Q4、Q5 的增益上升尤其明显。这里“增益” 由更新后与更新前对同一后续观测的一步误差比较而来，说明较大的意外证据确实带来更强且更有用的修正。真实基准的语义潜速度真值缺失；这些诊断验证观测空间一致性与工程行为，潜变量对应真实情感动力学的解释仍待独立验证。

在附录的已知二维动力学合成系统中，\(L_{1st}\) 把归一化观测空间速度误差从 0.164 降到 0.073，而共享一个观测函数时为 0.205；该结论来自受控合成系统，真实数据上的真值恢复仍需另行验证。超参敏感性中，\(λ_{1st}=0\) 时 Acc-2 为 90.1%、RGS 0.166，而 \(λ_{1st}\) 在 0.05 至 0.20 时 Acc-2 为 90.3–90.4%，在宽广区间保持稳定；潜维数 64 时 Acc-2 90.1% 与 RGS 0.139，128 和 256 均为 90.4% 而 RGS 为 0.127/0.126，故 128 在保持几乎相同一致性的同时减少容量；线性、二次、三次局部拟合的 Acc-2 为 90.2%、90.4%、90.3%，二次拟合保留默认。

### 适用边界、复现前提与工程选型

#### 建模假设与未验证条件

这套方法的适用前提是任务相关潜状态在观测时间尺度上局部可微，且数值积分与局部导数估计足够稳定；它只假设局部时间规律，复杂语义跳转是否由平滑速度场解释仍需检验。共享/私有拆分、模态专属观测函数和创新更新均提高表示灵活度，潜坐标的可辨识性仍需形式分析，基准也缺少真实语义轨迹。故所有“一致” 结论限定为各模态观测空间中的预测与变化率一致，唯一真实潜过程的对应关系仍待独立验证。

更关键的是主评测协议：CMU-MOSI 与 CMU-MOSEI 先把强制对齐词区间内的声学/视觉帧聚合到词尾，因此三个模态实际落在共同词级网格；原始 12.5 Hz/15 Hz 与 20 Hz/15 Hz 只代表聚合前名义速率。这使主要表格检验共同词网格上的预测，原生异步采集、时钟偏移、传输延迟或事件触发采集由后文的网格扰动与稀疏化实验部分覆盖，且测试保持原权重。语言时刻来自人工校对文本的强制对齐词尾，论文标注限于词事件；说话人身份、重叠语音或“谁在何时说话” 的标注层属于后续范围，多说话人或真实传感器抖动仍需另行验证。

序列级预测读取完整状态轨迹，原文给出离线完整轨迹评测；因果流式设置、前瞻窗口、缓存方案、TTFA、RTF 与绝对毫秒延迟均属后续工程指标。离线评测结果主要支持状态估计建模，实时语音助手可用性需另行验证。确定性的过滤估计输出点状态；作者把显式不确定性列为后续方向，噪声、缺模态和异常时间戳下的鲁棒性也属于后续验证范围。

#### 复现前提与工程选型

复现至少需要按 CaReFlow 输入协议准备三模态特征、人工检查转录并做强制对齐、用训练划分估计单一 \(T_s\)、保留词尾时间戳、采用局部 5.2 次导数目标，并在相同预测头下跑 5 种子。原文披露的默认配置为 \(d_z=128\)、网络隐藏宽度 128、RK4、AdamW、最大 50 轮和早停耐心 8；原始音频采样率、部分输出维数、数据集样本量、GPU 型号与训练耗时在原文中缺失。本次来源核验未发现可确认的作者资源绑定，因此论文公式和超参提供方法级复现依据，系统级复现还取决于许可证、特征提取器和对齐流程能否取得并保持一致。

若部署环境能提供可信时间戳、观测天然异步且会稀疏，BTS-Flow 的设计有针对性：测试稀疏下准确率降幅较小，时间机制指标也更一致；代价是相对 MulT 约 1.31 倍延迟、3.48 GB 峰值显存和更高参数量，且仍属离线序列方案。如果三模态已经对齐在同一词网格、延迟预算紧或只需静态融合，这部分连续积分开销的价值需结合预算评估。它的贡献是提出并验证一种建模视角，连续潜状态在更广多模态任务上的适用优势仍需更广验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文只披露声学与视觉特征的名义抽取率：CMU-MOSI 为声学 12.5 Hz、视觉 15 Hz，CMU-MOSEI 为声学 20 Hz、视觉 15 Hz，且均在词级聚合之前；语言为强制对齐词尾事件。原始采样率、帧长、码率、前瞻延迟与 RTF 均未披露。
- **训练与评测数据**：五个基准：CMU-MOSI、CMU-MOSEI、CH-SIMS-v2 做多模态情感判别，UR-FUNNY 做幽默检测，MUStARD 做讽刺检测。原文未披露样本量、总时长和具体划分计数；标准 MOSI/MOSEI 使用人工校对转录并对齐到词尾的共同词级网格。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量、训练步数与训练耗时；只给出最多 50 轮、验证集早停耐心 8 等训练配置。
- **核心超参数与配置**：AdamW，初始学习率 1×10^{-4}，权重衰减 1×10^{-5}，批大小 32，梯度裁剪 1.0，最多 50 轮，早停耐心 8；潜状态与网络隐藏宽度均为 128；默认 RK4；局部五点二阶时间戳多项式，κ=5；损失权重 λ_rec=0.1、λ_sep=0.01、λ_obs=1.0、λ_1st=0.1。
- **推理速度与部署开销**：匹配 CMU-MOSI 设置下 188.10M 参数、峰值显存 3.48 GB、相对 MulT 延迟 1.31 倍；RK4 平均 4.3 次向量场评估/传播区间，Dopri5 为 6.3 次。原文未给绝对毫秒、RTF、TTFA 或显存之外的部署指标。
- **开源产物与协议状态**：原文未给出可确认的代码、训练权重、数据集副本或在线演示公开链接，不能据此声称作者已开源，也不能把论文方法名视为可直接运行的系统；所述基准数据集名称不等于训练产物已提供。
- **附录与补充材料要点**：附录含七种最近方法定位、名义特征速率、超参与求解器敏感性、效率比较、状态与私有分支线性探针、已知动力学合成实验、共同冻结观测接口复测，以及 Latent ODE、GRU-ODE-Bayes、Neural CDE 的稀疏观测比较。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36274v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将共享潜状态的连续传播、模态专属观测函数与新息状态修正组织为一致的连续—离散估计框架。

- 核心优势：在五个公开基准的所列任务对照数值上均略高于 CaReFlow 参照，并为新训练结果给出种子标准差。

- 核心优势：直接消融、25% 观测稀疏测试和冻结统一接口诊断均给出可核对的退化或改善，支持关键组件与时间约束确实发挥作用。

- 主要短板：主实验将声学和视觉帧先聚合到词级强制对齐网格，稀疏化又固定语言事件，不能据此排除真实多时钟异步流上的外推缺口。

- 主要短板：多个公开对手条目取自 CaReFlow 报告且缺种子分布，与最强参照差距较小，无法据此作统计显著性结论。

- 主要短板：效率结果只给相对延迟与峰值显存，未给硬件型号、绝对时延和吞吐，不能推出部署级实时能力。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
