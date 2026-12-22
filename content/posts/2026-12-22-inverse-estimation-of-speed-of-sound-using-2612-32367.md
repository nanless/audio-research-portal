---
title: "Inverse Estimation of Speed of Sound using Physics-Informed Neural Networks and Linearized Euler Equations"
date: 2026-12-22
draft: false
tags: [声学系统参数估计, 声场重建, 端到端学习, 正则化]
categories: [论文速递]
description: "针对稀疏压力与质点速度观测下声速不可直接确定的问题，基于线性化欧拉方程的物理信息神经网络（PINN）在 5 个测点的一维合成 Ricker 小波场景中把 75.0 m/s 初始值恢复到 342.502075 m/s，但代价是依赖精确已知的单向右行波、边界与源条件，且缺少分项消融、统计重复、真实测量和耗时报告。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32367"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "稀疏声学观测下的声速反演：物理信息神经网络与线性化欧拉方程"
paper_digest_original_title: "Inverse Estimation of Speed of Sound using Physics-Informed Neural Networks and Linearized Euler Equations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32367v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32367v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32367v1.pdf"
paper_digest_version_manifest_sha256: "53b1e92c1f6672490095a2708256deab079d37276591576e09c2c31a618b353e"
paper_digest_primary_task: "声学系统参数估计"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.acoustic-parameter-estimation","label":"声学系统参数估计"},{"facet":"task","id":"task.sound-field","label":"声场重建"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"method","id":"method.regularization","label":"正则化"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 5.4
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对稀疏压力与质点速度观测下声速不可直接确定的问题，基于线性化欧拉方程的物理信息神经网络（PINN）在 5 个测点的一维合成 Ricker 小波场景中把 75.0 m/s 初始值恢复到 342.502075 m/s，但代价是依赖精确已知的单向右行波、边界与源条件，且缺少分项消融、统计重复、真实测量和耗时报告。"
paper_digest_reader_sections: [{"heading":"稀疏压力与速度时程为何不足直接确定声速","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享隐藏层的双输出网络与有界慢度参数化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐点观测、软峰到时、波形相关与物理残差怎样叠加","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无量纲化、分阶段加权与两种优化器的执行条件","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"声速初值敏感性、整场误差与训练收敛说明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"一维解析验证留下的假设边界、统计缺口与对照不足","index":6,"kind":"limitation","roleLabel":"适用边界"},{"heading":"复现所需条件、公开状态与下一步验证","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA"],"name":"Avinash Potluri"},{"affiliations":["Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA"],"name":"Arturo Rodriguez"},{"affiliations":["Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA"],"name":"Venkata Sai Subbarao A. Chennapragada"},{"affiliations":["Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA"],"name":"Tejas B. G"}]
paper_digest_abstract_sha256: "771fd873cbfdb3bc1d4c9e38c5b674865411f1f37a74ecc734dbe9a29a7d297b"
paper_digest_sidecars: {"citation.bib":{"sha256":"74df244a46fc67e8bbc6fa6dccc89085b2d0785ff83f364bbeb37809cf7d51ca","url":"/audio-research-portal/client/papers/2026-12-22/2612-32367/citation.bib"},"citation.json":{"sha256":"3ed840d350b6e405e3e6d401c7d61dd03a7569ca174fe048c4cf7003f8323abb","url":"/audio-research-portal/client/papers/2026-12-22/2612-32367/citation.json"},"citation.ris":{"sha256":"3b3f5cc58138e48edacdf41eb7882eea57ca8acd5682289b459f8e83e1c55b36","url":"/audio-research-portal/client/papers/2026-12-22/2612-32367/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9772b0e884f3333bb179721c624fef60ca452a90a2198ef225c8c4e56241e1b2","url":"/audio-research-portal/client/papers/2026-12-22/2612-32367/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0286ebf9e0b00f7a09e0799ebb62b72f2103ae6ecf85a4d26c9eba9c61329f62"
paper_digest_api_reader_plan_sha256: "ad06ab98f6fb701c6d47c7060657c1cce973d48cf360bf0a9c66e2726367d55e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "31ef191342336143b75655ef0f65ad43f220e7c432aaf73ca617d7e8b6752e89"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "32e5e68767107564ad8b0177a653dbbf9a1f658975fcc3b200cdea4954602ed9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8ee22faabf1635b630f2497c7862aa26683ef24ea9e124efa7c86c1b00393a3c"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d3651b53238f40fbe7521d8f6169bae728396560b8a9060dbecfd67cee16db1d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 稀疏声学观测下的声速反演：物理信息神经网络与线性化欧拉方程

> 英文题目：*[Inverse Estimation of Speed of Sound using Physics-Informed Neural Networks and Linearized Euler Equations](https://arxiv.org/abs/2612.32367v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)；[声场重建](/audio-research-portal/papers/?concept=task.sound-field)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[正则化](/audio-research-portal/papers/?concept=method.regularization)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.4/10** | 创新 6.0/10 | 技术严谨 6.2/10 | 实验充分 4.8/10 | 清晰度 5.6/10 | 影响力 4.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Avinash Potluri：Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA
- Arturo Rodriguez：Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA
- Venkata Sai Subbarao A. Chennapragada：Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA
- Tejas B. G：Department of Mechanical and Industrial Engineering, Texas A&M University–Kingsville, Kingsville, TX, 78363, USA

## 📌 核心摘要

**问题与瓶颈：** 当完整声场不可得、只能取得少数位置的压力与粒子速度（空气微团随声波振动的速度）时间序列时，需要从欠定观测中同时推断声速并恢复未测区域的压力、速度和密度扰动。声速控制波到达各传感器的时刻与相位；若只比较逐点幅值，均方误差容易忽略相移，而传统反演通常依赖数值求解器、伴随计算或反复正演。

**核心思路与方法架构：** 论文把一维线性化欧拉方程的压力–粒子速度形式作为物理约束，用含 4 个隐藏层、每层 64 个双曲正切单元的 PINN（将偏微分方程残差与观测共同用于训练的神经网络）直接输出压力和速度场。未知声速经其倒数“慢度”的有界 S 形变换学习，训练结束后再由压力除以声速平方得到密度扰动。总损失联合约束 5 个传感器的逐点均方误差、中心化波形相关、可微到达时间、域内方程残差及两端右行波阻抗边界。训练先在 \(t\le0.7T\) 的早期时段强化数据拟合、波形和到达时间，再在完整时段提高方程与边界权重；网络参数与慢度潜变量由 Adam 分别更新，满足波形相关损失门槛后再以 L-BFGS-B 精修。

**关键实验与核心代价：** 原文未设置独立方法基线，而是在真实声速 343.0 m/s、5 个传感器且无噪声的解析右行脉冲上，以同一 PINN 的基准初始声速 75.0 m/s 条件作为最强可比基线条件，比较不同初始声速条件。原文的声速指标为相对声速误差（relative sound-speed error，记作 \(e_{\mathrm{rel}}^c\)，单位 %），场重建指标为压力、粒子速度与密度扰动的相对 L2（欧氏范数）误差 \(\varepsilon_p\)、\(\varepsilon_u\)、\(\varepsilon_\rho\)。基准 75.0 m/s 条件的 \(e_{\mathrm{rel}}^c\) 为 0.1452%，\(\varepsilon_p\)、\(\varepsilon_u\)、\(\varepsilon_\rho\) 分别为 \(7.140563\times10^{-3}\)、\(7.263146\times10^{-3}\) 和 \(7.626944\times10^{-3}\)；初始声速 330 m/s 条件的 \(e_{\mathrm{rel}}^c\) 为 0.0103%，低于基准的 0.1452%，而最困难的 10 m/s 条件为 0.4888%，高于基准的 0.1452%，其场误差升至约 \(10^{-1}\)，基准的 3 项场误差处于 \(10^{-3}\) 量级。上述对照均使用同一解析真值与同一损失设置，差异仅来自初始声速条件；每次反演都需重新优化网络，不是固定预训练模型的一次性推理，论文没有报告训练耗时、显存或推理成本。

**适用边界与深读导览：** 结论仅适用于一维、均匀、静止、无黏性且无热耗散的线性空气声学，观测无噪声，环境密度已知且只反演声速；两端阻抗关系专门匹配当前右行解析波，尚未覆盖反射、非均匀介质、多维传播或实测传感器误差。归一化参考声速 343.0 m/s 与合成真值相同，摘要虽提到初始约束，总损失中却没有独立初始条件项。深读时应重点核查各损失项、课程训练、有界参数化及优化器的独立贡献，以及声速初值、参考尺度和可微到达时间项对结果的影响。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 稀疏压力与速度时程为何不足直接确定声速

在均匀、静止、小扰动的一维空气介质中，原文从可压缩欧拉方程线性化，假设无黏性、无热传导和局部等熵，采用一阶压力—质点速度系统 \(∂p/∂t+ρ_0c^2∂u/∂x=0\) 与 \(∂u/∂t+(1/ρ_0)∂p/∂x=0\)。这里 \(p(x,t)\)、\(u(x,t)\) 是连续时空场，\(ρ_0\) 是已知且恒定的环境密度，\(c\) 是唯一待估标量；密度扰动由 \(ρ′=p/c^2\) 给出。右行波还满足 \(u=p/(ρ_0c)\)，因此声速同时控制到达时刻、相位和压力—质点速度幅值比；路径长度固定时，声速偏差会转为到时偏差，并在整条波形上表现为相位错位。

反演输入是有限传感器位置上的压力与质点速度时程，输出是声速估计 \(c^*\) 及全域压力、质点速度和密度扰动场。声速误差先改变传播时间，再表现为整条波形的相位错位；5 个空间测点提供的观测稀疏，仅凭这些测点难以唯一确定连续场，逐点插值还可能匹配已测时程却违反波动方程。原文因此把观测一致性、边界行为与方程残差一起纳入训练，并指出传统数值反演在观测稀疏、问题病态或多参数耦合时往往依赖反复正演与伴随求解，计算代价较高。

验证数据由解析右行 Ricker 小波生成：压力写作 \(p(x,t)=s(t-x/c)\)，质点速度取 \(p/(ρ_0c)\)，密度取 \(p/c^2\)，随后在 5 个无量纲位置抽取观测。该设置固定了一维线性单向传播、无反射边界和已知源波形，适合检验参数与场的物理一致性；阅读结论时应把证据范围理解为受控合成验证，再与真实复杂声场中的可靠性分开看待。

### 共享隐藏层的双输出网络与有界慢度参数化

#### 网络映射、可训练对象与结构增量

物理信息神经网络（PINN）把时空坐标映射为两个连续场：\(N_θ:(x,t)↦[p̂(x,t),û(x,t)]\)。\(θ\) 是全部可训练权重和偏置；原文使用 4 个隐藏层、每层 64 个神经元、双曲正切激活，末端接含 2 个线性神经元的输出层，压力和质点速度共享同一条隐藏干路。另有实标量 \(a\) 经有界慢度变换决定声速 \(c(a)\)；密度扰动作为训练后处理量，按 \(ρ′_{pred}=p̂/(c^*)^2\) 重建。

与常规数值反演相比，实质增量是用一个可微网络同时近似两个场，并把标量声速、波形相关、到时和边界阻抗写入同一个损失；原文给出的比较集中于结构机制，同表量化收益尚缺证据。训练中的时间方向与网络输入里的物理时间需要分开：网络把 \((x,t)\) 当作静态坐标，对所有时空点同时拟合，物理时间坐标只用于定位样本；损失对参数 \(θ\) 和 \(a\) 的反向传播属于参数空间求梯度。若一次查询有 \(N\) 个坐标，输入形状为 \(N×2\)，4 个隐藏层依次得到 \(N×64\) 表示，末端输出 \(N×2\)，两列分别为 \(p̂\) 与 \(û\)；对输出做自动微分后，两个方程残差均为长度 \(N\) 的向量，取均方后变成标量损失。

#### 一个空间测点上的坐标流与量纲换算

传感器监督有 \(N_s×N_t\) 个测点—时刻配对，每对带压力和质点速度两个观测量，\(N_t\) 数值在原文中留白；内部配点为 12,000 个随机时空坐标，左右边界各 1,000 个点。整个流程以连续坐标和共享隐藏层组织，维度变化来自坐标批、隐藏层、双输出与标量声速。

按原文算一步，取真实声速 \(c_{true}=343.0\) m/s 和测点 \(x=0.50\) m。传播延迟约 \(0.50/343.0≈1.458×10^{-3}\) s。原文取参考长度 \(x_{ref}=1.0\) m、参考声速 \(c_{ref}=343.0\) m/s，则 \(t_{ref}=1/343.0≈2.915×10^{-3}\) s，该延迟换成无量纲时间恰为 0.50。总时长 \(T=0.006/t_{ref}≈2.058\)，源脉冲中心平移 \(t_0=0.15T≈0.309\)；若源处脉冲在 \(t_0\) 达峰，正峰到 \(x=0.50\) m 约在无量纲时间 0.809，即约 \(2.36×10^{-3}\) s。

声速误差因此会直接转为峰位偏移。训练结束后网络可按需查询任意时空坐标，再以 \(c_{dim}=c_{ref}c^*\) 还原声速，并以 \(ρ′_{pred}=p̂/(c^*)^2\) 得到密度场；评估路径为直接坐标查询，物理时间坐标在查询中保持定位作用。

### 逐点观测、软峰到时、波形相关与物理残差怎样叠加

#### 观测损失与到达时刻

逐点数据项比较每个传感器、每个时刻的压力和质点速度。压力损失 \(L_p\) 与速度损失 \(L_u\) 的分母均为 \(N_sN_t\)，对全部测点—时刻配对的平方差统一求平均；基线同时保留质点速度观测，所以两项都启用，缺少速度数据时可按原文省略 \(L_u\)。当各传感器时点数相同时，这种合并分母的均值可等价改写为传感器均值的等权组合，计算顺序仍以全体配对汇总为准。预测的两列来自同一次前向，属于同一网络的两个输出。

到达时刻项抓脉冲整体延迟。观测到时 \(t^{obs}_{a,j}\) 取每传感器压力平方最大处；直接取最大缺少梯度，预测端先把压力平方除以该时程压力平方最大值加小量 \(ε\) 归一，再经锐度参数 \(β\) 的归一化指数权重得到各时刻权重，最后以权重对时间取加权平均作为预测到时。原文对 \(β\) 只说明取固定值，数值留白；随后对各传感器的预测到时与观测到时之差取平方并做传感器平均，分母为 \(N_s\)，得到 \(L_{arrival}\)，使梯度可直接修正传播延迟。

#### 波形相关、方程残差与边界

波形相关项弥补逐点均方误差对相位和整体缩放的敏感性不足。预测和观测压力时程先各自减去时间均值，再计算零延迟相关系数，分母含小量 \(ε\) 以稳定数值，然后用 1 减相关系数并对传感器取平均，分母为 \(N_s\)；有速度观测时同样计算，总项为 \(L_{trace}=L_{trace,p}+L_{trace,u}\)。逐点项约束局部振幅，波形相关项约束整条时程形状，到时项集中修正主峰位置；三项共同改变训练梯度权重，评估仍读取同一次前向给出的 \(p̂\)、\(û\)。

方程残差项把预测场代回一阶系统，定义 \(f_1=∂p̂/∂t+ρ_0c^2∂û/∂x\) 与 \(f_2=∂û/∂t+(1/ρ_0)∂p̂/∂x\)，在 12,000 个内部随机时空配点上分别求均方 \(L_{f_1}\)、\(L_{f_2}\)，各组分母为配点数 \(N_f\)。导数由自动微分在计算图中求，使测点以外的位置和时刻也受波方程约束。边界项在 \(x=0\) 与 \(x=1\) 两端随机取点，要求 \(û=p̂/(ρ_0c)\)，每侧 1,000 点，先算各侧均方再取两边界平均，记为 \(L_{bc}\)；它匹配合成右行波的无反射行为，并与实际房间边界条件保持区分。

声速先写成限制区间 \(c_{min}≤c≤c_{max}\)，再用慢度 \(s=1/c\) 转为 \(s_{min}=1/c_{max}\)、\(s_{max}=1/c_{min}\)。实现引入无约束实标量 \(a\)，用逻辑斯蒂函数 \(σ(a)=1/(1+e^{-a})\) 写成 \(s(a)=s_{min}+(s_{max}-s_{min})σ(a)\)，最后取 \(c(a)=1/s(a)\)；原文对 \(c_{min}\) 与 \(c_{max}\) 的数值留白。声速在方程中以 \(c^2\) 出现，直接无约束更新可能在中间步骤出现负值或异常大值；逻辑斯蒂变换把搜索限制在物理区间，也让单独声速标量的更新保持数值稳定。

总目标为 \(L_{total}=w_{data}(L_p+L_u)+w_{trace}L_{trace}+w_{pde}(L_{f_1}+L_{f_2})+w_{boundary}L_{bc}+w_{arrival}L_{arrival}+L_{reg}\)。其中 \(w_{data}\)、\(w_{trace}\)、\(w_{pde}\)、\(w_{boundary}\)、\(w_{arrival}\) 是标量权重，\(L_{reg}\) 是网络权重正则项。原文对 \(L_{reg}\) 的显式形式和额外系数留白，正文按现有定义说明各项进入加权和；这些项最终都产生对 \(θ\) 与 \(a\) 的梯度，密度扰动在训练后重建。

### 无量纲化、分阶段加权与两种优化器的执行条件

#### 参考尺度与阶段切换

原文用参考量 \(x_{ref}=L_{dim}=1.0\) m、\(c_{ref}=343.0\) m/s、\(t_{ref}=x_{ref}/c_{ref}\)、\(p_{ref}=1.0\)、\(ρ_{ref}=ρ_{0,dim}\)、\(u_{ref}=p_{ref}/(ρ_{0,dim}c_{ref})\) 缩放变量。无量纲域长为 1，总时长为 \(T=T_{dim}/t_{ref}=0.006/t_{ref}≈2.058\)，环境密度变为 1，方程形式不变；源主频取 \(f_0=f_{0,dim}t_{ref}\) 且 \(f_{0,dim}=1,000\) Hz，中心平移 \(t_0=α_tT\) 且 \(α_t=0.15\)。匹配输出后按 \(c_{dim}=c_{ref}c^*\) 换回物理声速。该步完成无量纲换算，变量仍按连续场处理。

传感器点、内部配点和边界点承担 3 种不同角色，分别对应观测、方程约束和边界约束。阶段一只保留满足 \(t≤t_{cut}=γT\) 且 \(γ=0.70\) 的传感器、配点和边界样本，等号条件也保留；这样先利用较早到达波形中的传播时间信息。阶段一五项权重依次为数据 3.0、波形相关 2.0、到达时刻 1.0、方程残差 0.05、边界 0.05，训练 1,200 轮后切到阶段二，改用完整时域并把五项权重改为 2.0、0.5、0.1、1.0、0.5。切换先对齐主脉冲和到时，再强化全局方程与边界一致性。

可训练对象有网络参数 \(θ\) 与慢度标量 \(a\) 两类。环境密度固定且已知；源波形、真值声速与边界方向用于生成解析观测，属于给定条件。原文对预训练权重、冻结隐藏层或分模块解冻计划留白；压力与质点速度由同一网络直接输出，密度只在得到 \(θ^*\)、\(a^*\) 后按 \(ρ′_{pred}=p̂/(c^*)^2\) 重建。

#### 优化器、门限与推理出口

Adam 阶段给网络参数和慢度标量各设一个优化器。基础学习率 \(η_0=10^{-3}\)，按 \(η_θ(k)=η_0δ^{k/K_d}\) 指数衰减，其中 \(δ=0.8\)、\(K_d=2,000\)；慢度标量初始学习率为 \(η_{a,0}=25η_0=2.5×10^{-2}\)，并采用相同的指数结构。梯度范数裁剪上限为 5.0，范数等于 5.0 时保持原值，超过 5.0 时裁剪到该上限；Adam 总轮数 3,000，其中先完成 1,200 轮阶段一。原文用更大步长更新标量，是担心它与网络权重共用小步长时演化过慢。

Adam 之后的切换由门限决定。记 Adam 结束时的波形相关损失为 \(L_{trace}^{Adam,final}\)，启动条件为严格小于 0.15；当该值等于 0.15 或高于 0.15 时，保留 Adam 结果并跳过 L-BFGS-B 精修。启动时把 \(θ\) 与 \(a\) 展平成一个参数向量，在阶段二的完整时域目标上最多迭代 700 次，历史向量数上限 50，函数值容差 \(10^{-12}\)，梯度容差 \(10^{-8}\)。基线满足严格小于条件，因此其后续结果包含局部精修，而 Adam 输出只是精修前状态。

评估或推理时，网络直接对完整时空网格逐点查询，得到压力场与速度场，再用恢复声速换算密度扰动；流程属于直接坐标评估。原文对参数量、硬件型号、显存、训练耗时、RTF（实时率）或单次前向延迟缺少披露，因此这里只确定执行顺序，实时部署判断留待这些运行指标补充。

### 声速初值敏感性、整场误差与训练收敛说明了什么

#### 协议、指标方向与主表

评测以解析解为真值，在全时空网格上比较压力、质点速度和密度扰动。3 个场误差 \(ε_p\)、\(ε_u\)、\(ε_ρ\) 用相对 \(L_2\) 范数定义，分母为对应真值场的 \(L_2\) 范数加 \(10^{-12}\)，故无量纲且越小越好；声速同时报告绝对误差（m/s）和相对误差（%），二者也均越小越好。观测监督只在 5 个无量纲位置，整场网格用于计算误差；原文对独立训练、验证和测试划分留白。

展示表所有行都把真实声速固定在 343.0 m/s，仅改变初始猜测 \(c_0\)，因此该表衡量初始化敏感性。基线取 \(c_0=75.0\) m/s：原文报告 Adam 阶段末恢复值为 342.437 m/s，经 L-BFGS-B 后得到 \(c^*=342.502075\) m/s，绝对误差 0.497925 m/s、相对误差 0.1452%；对应 \(ε_p=7.140563×10^{-3}\)、\(ε_u=7.263146×10^{-3}\)、\(ε_ρ=7.626944×10^{-3}\)。完整原表如下：

| Initial guess c0 | Recovered c∗ | Absolute error | Relative error | εp | εu | ερ |
| --- | --- | --- | --- | --- | --- | --- |
| (m/s) | (m/s) | (m/s) | (%) | – | – | – |
| 10 | 341.323364 | 1.676636 | 0.4888 | 1.170395 × 10−1 | 1.135177 × 10−1 | 1.112907 × 10−1 |
| 25 | 342.601685 | 0.398315 | 0.1161 | 1.496455 × 10−2 | 1.485031 × 10−2 | 1.478345 × 10−2 |
| 50 | 342.726440 | 0.273560 | 0.0798 | 2.006403 × 10−2 | 1.984000 × 10−2 | 1.976963 × 10−2 |
| 75 | 342.502075 | 0.497925 | 0.1452 | 7.140563 × 10−3 | 7.263146 × 10−3 | 7.626944 × 10−3 |
| 108 | 342.846527 | 0.153473 | 0.0447 | 1.343347 × 10−2 | 1.331971 × 10−2 | 1.337751 × 10−2 |
| 180 | 342.912964 | 0.087036 | 0.0254 | 1.944870 × 10−2 | 1.936144 × 10−2 | 1.939830 × 10−2 |
| 240 | 342.921173 | 0.078827 | 0.0230 | 1.106486 × 10−2 | 1.100710 × 10−2 | 1.104180 × 10−2 |
| 300 | 342.953583 | 0.046417 | 0.0135 | 1.520969 × 10−2 | 1.534532 × 10−2 | 1.518908 × 10−2 |
| 330 | 342.964600 | 0.035400 | 0.0103 | 1.391975 × 10−2 | 1.398503 × 10−2 | 1.389405 × 10−2 |

表中最困难初值 \(c_0=10\) m/s 仍恢复到 341.323364 m/s，相对误差 0.4888%；从 108 m/s 及以上的 5 组初值出发，相对误差都低于 0.05%。展示的 9 个初值中，\(c_0=330\) m/s 给出最小绝对误差 0.035400 m/s 与最小相对误差 0.0103%。参数误差随初值接近呈现非单调：\(c_0=75\) m/s 的相对误差 0.1452% 高于 \(c_0=50\) m/s 的 0.0798%，说明优化路径存在非单调性。

整场误差与声速参数误差的最优点分离。完整表中 \(c_0=75\) m/s 的 \(ε_p\)、\(ε_u\)、\(ε_ρ\) 三列都为该列最小；声速参数以 \(c_0=330\) m/s 最接近真值，而该行 3 个场误差约 \(1.39×10^{-2}\)，大于基线的约 \(7×10^{-3}\)。\(c_0=10\) m/s 的声速相对误差仍低于 0.5%，其 3 个场误差约 \(1.1×10^{-1}\)，比多数行高一个数量级，支持“参数辨识比极差初值下的整场重建更稳健” 的判断；相对 \(L_2\) 指标是整个空间—时间张量的范数比，逐传感器误差的宏平均属于另一种统计口径。

#### 全域场与优化轨迹

为检查全域重建是否与标量声速估计一致，下面并排比较压力、密度和质点速度的解析场、PINN 预测场及对应误差。观察重点有三处：脉冲波带是否在正确空间—时间和相位出现，两侧负瓣是否保持，以及误差在空间中的分布；三行来自同一网络的直接输出或后处理结果。

![原论文 Figure 1：Comparison between analytical and PINN-predicted solutions for the nondimensional acoustic field…](/audio-research-portal/images/papers/2612.32367/figure-1-916d29906b0b8ef7.png)

*论文图 1：压力、密度与质点速度的无量纲时空场及误差对照：每行左、中、右依次为解析场、PINN 预测场和误差场（原论文 Figure 1）。*

三行自上而下对应压力、密度和质点速度，左、中列分别为解析场与预测场，右列为误差分布。预测场都复现了从左下向右上传播的主脊和两侧负瓣，误差沿同一斜向波带呈条带状展开；各行误差色标量级不同，跨行比较需回到各自色标。基线中密度误差略大于压力与速度误差，与它由压力及声速后处理得到、会继承两者误差的解释一致。

在基线 \(c_0=75.0\) m/s 下，原文记录恢复声速随迭代的变化，以检验两阶段训练。横轴表示迭代次数，纵轴表示恢复声速；阅读时先看蓝色 Adam 段如何把远低于真值的标量拉回物理区间，再看橙色 L-BFGS-B 段是否只作局部修正，并用黑色参考虚线核对最终恢复值相对 343.0 m/s 的位置。

![原论文 Figure 2：Recovered sound speed history during the optimization process, showing convergence of the…](/audio-research-portal/images/papers/2612.32367/figure-2-e188e2554014c4e7.png)

*论文图 2：基线初始声速下恢复值随迭代的变化：蓝色为 Adam 段，橙色为 L-BFGS-B 段，黑色虚线为真值 343.0 m/s（原论文 Figure 2）。*

蓝色 Adam 曲线从约 75 m/s 起步，先经过接近 190 m/s 的缓段，再在约 500 轮后快速上升，3,000 轮附近已接近 342 m/s；黑色虚线标出真值 343.0 m/s。3,000 轮后的橙色 L-BFGS-B 段继续约 700 次迭代，末段在当前绘图分辨率下与真值虚线很难分开。该曲线展示单个基线的初值修正能力，统计离散程度与置信区间留待重复实验补充。

为核对 L-BFGS-B 的启动条件与精修收益，下面给出训练中的波形相关损失。纵轴采用对数刻度，黑色虚线标出严格小于 0.15 的启动门限；需要同时观察蓝色 Adam 段何时越线、切换处是否连续，以及橙色精修段在满足条件后的下降幅度；该曲线对应基线初值。

![原论文 Figure 3：Trace loss history during training, showing the transition from the Adam optimizer to the L-BFGS…](/audio-research-portal/images/papers/2612.32367/figure-3-5ca304164617c209.png)

*论文图 3：波形相关损失的对数轨迹与 L-BFGS-B 启动门限：蓝色为 Adam 段，橙色为精修段，黑色虚线为 0.15 门限（原论文 Figure 3）。*

按图，蓝色 Adam 曲线在 3,000 轮前已降到 0.15 虚线以下，因而触发 L-BFGS-B；约 3,000 轮切换时曲线先出现一个向上的尖峰，橙色段随后持续下降，末端低于 0.0001。原文对该尖峰的成因留白，只可把它记为切换附近的过渡差异；可见事实支持在基线上接入精修。门限 0.15 的敏感性实验留待补充。

#### 传感器压力时程与局部对照

参数和整场指标之外，还要检查稀疏测点处的时间波形是否保持正确传播延迟。下面比较无量纲位置 0.10、0.30、0.50 3 个测点的解析与 PINN 压力时程；这三处均属于训练所用的 5 个传感器位置，重点看主峰随距离的右移、两侧负瓣的形状，以及预测曲线与解析曲线的重合程度。

![原论文 Figure 5：Comparison of analytical and PINN-predicted pressure time histories at representative sensor…](/audio-research-portal/images/papers/2612.32367/figure-5-e60c10a9ccc0b7e9.png)

*论文图 5：三个稀疏测点的压力时程：无量纲位置为 0.10、0.30、0.50，蓝色解析曲线与橙色 PINN 预测曲线显示随距离增加的延迟（原论文 Figure 5）。*

3 个子图自上而下对应位置 0.10、0.30、0.50；横轴为无量纲时间，蓝色解析曲线与橙色 PINN 曲线在当前分辨率下近乎重合。正主峰与两侧负瓣随位置增大依次右移，说明学到的场把声速控制的传播延迟写入了整条时程；5 个训练测点中的 0.70 与 0.90 另见完整材料。图中给出的是局部时程对照，整场相对 \(L_2\) 数值以表中口径为准。

### 一维解析验证留下的假设边界、统计缺口与对照不足

#### 合成假设与参数可辨识范围

全部结果来自 1 维、均匀、静止、线性、小扰动、无黏性和无热传导的空气模型，验证波是单个解析右行 Ricker 脉冲。边界条件与真解同向，因此当前合成设置中的边界损失容易满足；真实测量中的反射、混响、背景流、介质分层、传感器频响与校准误差尚在方程之外。向 2 维、三维或真实房间外推时，方程残差、边界形式、测点数量和源未知性都会改变，当前误差水平的适用边界需要重新检验。

待估物理量只有声速；环境密度假定已知且恒定，源波形、主频、时间平移和传播方向由解析式给定。原文的反演范围限于声速，未知源位置、未知阻抗或同时反演多个参数属于尚待扩展的方向。展示表的真实声速固定在 343.0 m/s，只改变初始猜测；各初值行表达同一真实声速下的初始化敏感性，宽真实声速范围的精度仍需另行验证。

#### 缺少的对照、重复与代价报告

原文现有的结构说明与训练轨迹展示了到达时刻项、波形相关项、方程残差或边界项的作用，缺少逐项移除的隔离消融；同数据上的纯数据回归网络、传统到达时间反演或伴随式全波形反演对照也留待补充。因此“到达时刻项帮助声速恢复”“波形相关改善相位”“两阶段提高稳定性” 属于由结构设计和训练轨迹支持的机制判断，各贡献的定量大小尚待实验分解。传感器数量、位置、时间采样点数、随机配点抽样和 L-BFGS-B 门限的敏感性分析同样留待补充。

每个初始值只报告一个最终数值，重复随机种子、标准差、置信区间或失败率留白；高小数位体现报告精度，统计不确定性仍需另行刻画。原文对 \(c_{min}\)、\(c_{max}\)、到达时刻锐度 \(β\)、数值稳定小量 \(ε\)、每传感器时点数 \(N_t\) 与正则项的具体形式留白，不同随机配点集的影响也需补充实验。加噪观测、减少传感器和实测数据在讨论或未来工作中提出，当前缺少定量证据。

计算代价方面，Adam 3,000 轮以及满足条件时的 L-BFGS-B 700 次迭代，都需在 12,000 个内部配点及边界、传感器点上反复自动微分并汇总多项损失，体现为一次多目标优化训练。原文对硬件型号、显存、训练耗时、参数量、推理实时率或显存开销留白，因此实时性与相对传统数值反演的效率需要运行指标支持。

### 复现所需条件、公开状态与下一步验证

原文多次提到交互式笔记本实现；当前来源缺少可核验的作者代码、训练后权重或样例数据下载地址。发表状态因此分成 3 层：代码仓库可运行性、权重可直接加载、系统可对真实录音直接反演声速，均需后续来源证据支持。解析式可以重新生成合成数据，每传感器时点数、随机种子、声速上下界及若干数值稳定参数在原文中留白，复现者需要自行选择并说明这些设定对结果的影响。

按本文证据，复现流程由解析右行 Ricker 小波生成压力、质点速度和密度场，从 5 个无量纲位置抽取压力与速度时程，统一无量纲化后建立 4 层 64 宽、双输出的网络；同时计算逐点、到时、波形相关、方程残差与边界损失，先用满足 \(t≤0.70T\) 的早时样本和偏重数据与波形的权重训练 1,200 轮，再用全时段与更强物理权重继续 Adam 到 3,000 轮；最后仅在 Adam 结束波形相关损失严格小于 0.15 时接入 L-BFGS-B，并计算声速误差与 3 个场的相对范数误差。若 \(c_{min}\)、\(c_{max}\) 或时点数缺失，复现记录应标记为待确认，并按论文披露值处理，常见空气声速范围需要作为独立选择写明。

工程判断上，这篇文章提供的是一维物理约束反演的概念验证：在观测点稀疏但波动物理、源和边界都精确已知时，把到时、波形形状与方程残差同时写入损失，可以从远离真值的初始声速恢复出接近真实值的参数，并得到彼此一致的场。若用于音频、房间或设备声学，还需在带噪观测、未知源、反射边界、不同测点布局和多次随机重复下，与常规反演及纯数据模型同台比较，并报告训练和推理成本；表内的低误差对应受控解析设置，真实部署保证需要额外实验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：非音频采样链路：一维连续空间域为 0–1.0 m，物理总时长 0–0.006 s，Ricker 小波主频 1,000 Hz；没有采样率、帧率、帧移、码率或码本。训练与评测直接查询无量纲时空坐标，原文未给出前瞻窗口、因果流式延迟、RTF（实时率）或吞吐。
- **训练与评测数据**：合成解析右行 Ricker 小波数据；5 个传感器位于无量纲位置 0.10、0.30、0.50、0.70、0.90，真实声速固定在 343.0 m/s，每个传感器保留完整时程，时点数原文未披露。所给敏感性实验只改变初始声速；未展示加噪、实测、重复随机种子或独立训练验证划分。
- **算力与训练耗时**：原文未披露训练或推理所用 GPU（图形处理器）、CPU（中央处理器）、TPU（张量处理单元）型号与数量，也未报告显存或实际训练耗时；只能确认 Adam 共 3,000 轮，且 L-BFGS-B 在门限满足时最多再执行 700 次迭代。
- **核心超参数与配置**：4 个隐藏层、每层 64 个神经元，双曲正切激活，末端 2 个线性输出；12,000 个内部配点，左右各 1,000 个边界点。Adam 共 3,000 轮，前 1,200 轮只用满足 t≤0.70T 的样本（等号保留）。两阶段的数据、波形、到时、方程、边界权重依次为 3.0、2.0、1.0、0.05、0.05 和 2.0、0.5、0.1、1.0、0.5；基础学习率 0.001，按 δ=0.8、Kd=2,000 衰减，慢度标量学习率放大 25 倍至 0.025，梯度范数裁剪阈值≤5.0（等于 5.0 时保持原值）。仅当 Adam 结束时波形相关损失&lt;0.15 才启动 L-BFGS-B，≥0.15 时跳过；最多 700 次迭代，历史向量数上限 50，函数值容差 10⁻¹²，梯度容差 10⁻⁸。声速上下界、到达时刻锐度参数、数值稳定小量和每传感器时点数原文未披露。
- **推理速度与部署开销**：训练后对时空坐标做前馈查询，并用恢复声速按密度扰动等于压力除以声速平方来换算；原文未报告参数量、RTF（实时率）、单次前向延迟、显存、吞吐或实时流式结果，不能据此推断部署成本。
- **开源产物与协议状态**：原文提到交互式笔记本实现；所给材料未见可确认的作者代码、训练后权重或样例数据链接，也未见可直接运行的发布包或演示页面。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.32367v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在真实声速 343.0 m/s、5 个无噪声传感器的同一解析真值下，9 组初值均将声速相对误差压到 0.5% 以内，基准三项场误差为 10^-3 量级。

- 核心优势：给出一阶压力—速度 PINN、可微到达时间与中心化波形相关联合损失，并披露课程权重及 Adam 与 L-BFGS-B 两阶段优化设置。

- 核心优势：明确报告 330 m/s 的声速相对误差 0.0103% 优于 75 m/s 基准 0.1452%，也指出 75 m/s 基准的三项场误差最小而非声速误差最小。

- 主要短板：未设传统反演或其它 PINN 基线，也无损失项、课程训练、慢度参数化及 L-BFGS-B 消融，仅做 9 组初始声速扫描，无法归因性能来源。

- 主要短板：仅验证一维均匀无噪声右行解析波，两端阻抗条件专门匹配该行波，缺反射、非均匀、多维传播及实测噪声泛化。

- 主要短板：摘要声称使用初始约束，但总损失、采样点划分与两阶段训练均无独立初始条件项，存在主张与实现口径不一致。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
