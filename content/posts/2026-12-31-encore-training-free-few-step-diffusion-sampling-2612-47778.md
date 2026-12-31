---
title: "ENCORE: Training-Free Few-Step Diffusion Sampling with Terminal Moment Correction"
date: 2026-12-31
draft: false
tags: [音频生成, 扩散模型, 信号处理, 高效推理]
categories: [论文速递]
description: "ENCORE 在不更新生成网络、不增加网络评估次数的前提下，复用采样末端的去噪输出差分，通过频带功率缩放与特征均值岭回归减轻少步扩散采样的集合偏差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47778"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ENCORE 的免训练少步扩散终端校正：从频带功率到特征均值"
paper_digest_original_title: "ENCORE: Training-Free Few-Step Diffusion Sampling with Terminal Moment Correction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47778v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47778v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47778v1.pdf"
paper_digest_version_manifest_sha256: "0a4fc924771285c00e79e34bf36bf633f606d0659fcdc97bf676c422844e796f"
paper_digest_primary_task: "音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "ENCORE 在不更新生成网络、不增加网络评估次数的前提下，复用采样末端的去噪输出差分，通过频带功率缩放与特征均值岭回归减轻少步扩散采样的集合偏差。"
paper_digest_reader_sections: [{"heading":"少步扩散生成的频带功率与特征均值为何整体偏离","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"终端差分如何串起频谱阶段、特征阶段与一次性标定","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"频带缩放与有限差分岭回归分别校正二阶统计和均值","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"像素、潜变量与音频基准上的质量变化及人工证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"阶段分工、方向来源与特征空间的可隔离影响","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"目标近似、跨设置迁移与部署代价划定的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Artificial Intelligence Semiconductor Engineering, Hanyang University"],"name":"Jinwoo Jung"},{"affiliations":["Department of Artificial Intelligence Application, Hanyang University"],"name":"DongHoon Lim"},{"affiliations":["Department of Artificial Intelligence Semiconductor Engineering, Hanyang University","Department of Artificial Intelligence Application, Hanyang University"],"name":"Joon-Hyuk Chang"},{"affiliations":["University of California, Berkeley"],"name":"Defang Chen"}]
paper_digest_abstract_sha256: "184be78cc496b55172a9dd761e41eeb60878c11e678e70bb1c081b1bea6bc2fc"
paper_digest_sidecars: {"citation.bib":{"sha256":"64cbc305cd119b0558dd5aee95790c826a93589c34b4032cab772b1a6d8af21b","url":"/audio-research-portal/client/papers/2026-12-31/2612-47778/citation.bib"},"citation.json":{"sha256":"ef31f6c699c32bc377f9da0924bc1fe074b08d5e378ef93bf6d135e551fbe32f","url":"/audio-research-portal/client/papers/2026-12-31/2612-47778/citation.json"},"citation.ris":{"sha256":"2a6e0d823707e4829fbf2d0cb044c627318d624ba4e89449c07fa9c3ea494f3d","url":"/audio-research-portal/client/papers/2026-12-31/2612-47778/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5c968b6ad4d0a62cc306e8e0eee66557225f16e2c2a5422e57e7c5f588315a5c","url":"/audio-research-portal/client/papers/2026-12-31/2612-47778/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ac3b41d00faab295a55b5491739aeb8e06ea51dd9f85493ef048df74876a5f2b"
paper_digest_api_reader_plan_sha256: "e5a38ba8e5358f2dbdb0b5f81ec31ecdab9bf5b4ac2a09bae8300d3c731fa50d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f018a0530f798ffcf8e5fec2286e8aa9244ff81923474669be30d25b73f6c2a6"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b0bf5247e7209b07a6354fe5a43ae9ef7756cdf5dabe4e53bf46bce0f71d1bba"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2813fc3e08076f2babe2847246ece11696a9a8efcd09467e3568f79da6c71feb"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4e6fbaee1cbbccfaabb5902f1655253c8eb7660edb163902d14fc30793494205"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 ENCORE 的免训练少步扩散终端校正：从频带功率到特征均值

> 英文题目：*[ENCORE: Training-Free Few-Step Diffusion Sampling with Terminal Moment Correction](https://arxiv.org/abs/2612.47778v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 7.2/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 6.7/10 | 工程/实践 6.4/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Jinwoo Jung：Department of Artificial Intelligence Semiconductor Engineering, Hanyang University
- DongHoon Lim：Department of Artificial Intelligence Application, Hanyang University
- Joon-Hyuk Chang：Department of Artificial Intelligence Semiconductor Engineering, Hanyang University；Department of Artificial Intelligence Application, Hanyang University
- Defang Chen：University of California, Berkeley

## 📌 核心摘要

**问题与瓶颈：** 扩散模型从噪声出发反向求解概率流常微分方程（ODE），每次迭代都调用一次去噪网络，总调用次数记为去噪网络评估次数（NFE）。少步运行即使采用高阶求解器，其终态样本集相对同模型、同种子的 64 步运行仍会系统偏离：频带平均功率发生损失，预训练特征空间中的样本均值也发生平移。两者都是跨样本分布统计量，单条轨迹上的大样本方差会掩盖总体偏移，因此不能仅在一条采样轨迹内准确测量或修正。

**核心思路与方法架构：** ENCORE 在最后一次采样后做一次插件式校正，不改模型权重，也不新增 NFE。它保留末尾去噪输出差分 \(d_k=D_{N-k+1}-D_{N-k}\)，以频谱先行、均值在后的 S2M 流程处理：先用 16 个频带增益 \(B_\gamma\) 同时缩放终态和差分，其中 \(\gamma_b=\sqrt{P_b^\star/P_b}\) 由少步样本与 64 步目标样本的平均频带功率之比确定，只改幅度并保留相位；再在缩放后的样本上，用有限差分列向量近似各差分对特征均值的位移，以岭回归求统一系数 \(a_k\)，最终输出 \(B_\gamma(x_N)+\sum_k a_k B_\gamma(d_k)\)。图像和图像潜变量用 Inception，音频用对比式语言—音频预训练（CLAP）特征。每个模型、数据集、求解器、NFE 与引导尺度组合用 1,000 对同种子自生成样本离线校准，一半拟合增益和系数，另一半选择历史深度 \(K\)，不使用真实数据计算校准目标。

**关键实验与核心代价：** 在四个像素空间数据集、四个求解器和 NFE 4、6、8、10 共 64 个设置中，单次评测有 63 个降低 FID（Fréchet Inception Distance，越低越好 ↓）；例如 CIFAR-10 的 Euler 在 NFE 4 时由 67.31 降到 24.58。DiT-XL/2 在 ImageNet-256 的 NFE 4 上，FID 由 47.16 降到 16.10；31 名参与者的人工盲测在 NFE 4、6、8 分别有 97.6%、92.2%、86.7% 的配对选择校正样本。AudioLDM 2 在 AudioCaps 的 957 条片段上，NFE 8 的 FAD（Fréchet 音频距离，越低越好 ↓）由 8.86 降到 3.24，KL 散度由 2.01 降到 1.85，CLAP 分数由 0.33 升到 0.39。消融中，CIFAR-10 的 Euler 在 NFE 4 时，基线、仅频带缩放、仅均值校正和完整 S2M 的 FID 依次为 67.31、40.72、32.59、24.58；但第二阶段会重新破坏频带匹配，64 个设置中最终 16 个频带相对功率范围为 0.73 至 4.12。推理不增加 NFE，单样本额外墙钟时间为 0.26% 至 2.10%；离线校准仍需生成 1,000 对样本和 64 步目标，例如 AudioLDM 2 的目标集与 NFE 4 少步集在单块 RTX 4090 上分别耗时 337 s 和 329 s。

**适用边界与深读导览：** 上述结论以按模型、数据集、求解器、NFE 和引导尺度分别完成离线校准、且校准与评测共享同一采样分布为前提；目标来自同模型 64 步自生成样本，但校准仍需先生成 1,000 对样本，不能理解为免校准。跨设置迁移并非普遍成立：NFE 6 校准用于 NFE 4、8 时只在 32 个设置中的 24 个降低 FID，DiT-XL/2 将主设置校准用于引导尺度 4.0 后 FID 由 15.09 升到 16.46，叠加 GITS 时 ImageNet-64 的 iPNDM(4M) 在 NFE 8 也未改善；FFHQ-64 上 M2S 次序在 12/16 个设置中优于 S2M，三评价种子下另有 1 个均值回退和 4 个一标准差区间重叠。当前证据尚未覆盖真实退化、强分布偏移和不同模型间复用校准系数的情形，音频侧也主要限于 AudioLDM 2 与 AudioCaps 的 957 条片段，其他音频模型、加速基线和听者主观证据仍待补充。由于均值校正与主指标 FID 共用 Inception 空间，需警惕评价空间对齐偏置；论文另查 DINOv2 特征距离、KID、precision、recall 及相对 64 步样本的 LPIPS、PSNR，但这些指标并非在全部设置改善。可按需查阅下文对线性位移假设、第二阶段为何破坏频带匹配、校准与评价空间重合及保存历史去噪输出成本的分析。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/jinwoo0302/ENCORE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 少步扩散生成的频带功率与特征均值为何整体偏离

扩散模型的训练阶段学习从加噪数据预测去噪方向，实际生成则沿概率流常微分方程从高噪声反向积分到低噪声；每一次网络评估记作一次函数评估（NFE），与训练步数是两个不同概念。长程生成常用数十到数百次评估，4 至 10 次的少步采样虽快，却会丢失细节。本文把同一模型、同一求解器运行 64 步的样本集当作经验目标，并固定初始噪声种子比较。

少步样本相对该目标有两类系统性偏差：一是 16 个频带上的功率整体偏低，二是预训练特征空间中的集合质心发生平移。频带功率是集合平均后的二阶统计量，特征均值是集合的一阶统计量；二者都在样本集层面定义。单条采样轨迹只能观察一个样本，样本间的大方差会把整体均值偏移与频谱缺口掩盖；沿轨迹逐步减小离散误差时，这两项集合统计仍难以被直接观测或消除。

对音频生成，这一分解同样成立：AudioLDM 2 的 DDIM 少步输出要检查解码波形的 16 个对数间隔频带，并用 CLAP 预训练嵌入度量集合均值。AudioLDM 2 的潜变量保存对数梅尔频带能量，幅度缩放需在解码波形上进行，因此原文把频带增益放到解码后的波形上求解和应用，而特征均值系数仍留在潜变量空间。

已有加速大致分两类：求解器、时间步表或轨迹外推沿单条路径减少局部误差，集合统计仍需另一套处理；生成后精炼常训练辅助网络并增加至少一次 NFE，带来辅助网络训练和额外推理成本。ENCORE 的选择是在最后一步之后处理终端样本，复用采样器已经算出却丢弃的连续去噪输出做差分，全程沿用既有 NFE，省去网络训练，并只依赖模型自生成数据；其离线标定只求频带增益和回归系数，生成模型权重保持冻结。

### 终端差分如何串起频谱阶段、特征阶段与一次性标定

#### 差分复用与音频端到端路径

在一次 N 步少步运行中，去噪网络为每一步给出干净数据估计 \(D_i\)。这些量最终都被丢弃，但原文把末端连续差分定义为 \(d_k=D_{N-k+1}-D_{N-k}\)，其中 \(k=1\) 表示最后一步差分 \(D_N-D_{N-1}\)。单独使用 \(D_N\) 时方向信息有限：一阶末端更新后，样本与 \(D_N\) 之间只余 \(σ_{min}\) 尺度残差，方向已走过；相邻去噪输出的差分携带更可用的位移信息。ENCORE 保留最后 \(K\) 个这样的差分，用于生成后校正。

把一条音频样本按端到端路径展开：文本提示进入冻结的 AudioLDM 2，DDIM 在 4、8 或 16 次 NFE 下迭代；每一步把当前噪声尺度 \(σ_{t_i}\) 下的网络输出写成去噪估计 \(D_i\)，保存末端 \(K+1\) 个；最后状态记为 \(x_N\)。解码器把终端潜变量变为波形后，对波形做离散傅里叶变换、按 16 个对数间隔频带缩放幅度，再回变换；特征阶段的系数则在潜变量空间使用。原文披露的接口集中在解码波形与频带划分上，采样率、帧长、帧移、通道数、潜变量空间形状、码率与单条音频时长尚待原文补充，这里只按已披露的路径展开。

方法把校正分成两个连续阶段：阶段 S 只改傅里叶幅度以补偿频带功率，保留生成相位；阶段 M 再把按同一线性算子缩放后的差分按标量系数线性相加，使预训练特征均值朝目标质心移动。原文称为先谱后均值的 S2M 顺序。下面的流程示意把推理分支与离线标定分支放在一起，标量系数和方向在两类分支中的去向可以直接对应。

![原论文 Figure 3：Overview of ENCORE. Left: A few-step run produces the sampling trajectory (gray) and the…](/audio-research-portal/images/papers/2612.47778/figure-2-d35873ae18ff04b2.png)

*论文图 2：少步轨迹复用去噪输出差分，经频谱功率匹配与特征均值匹配完成生成后校正的流程（原论文 Figure 3）。*

流程左侧说明差分来自少步轨迹本身，右侧说明推理只用已标定的 16 个频带增益与 \(K\) 个系数；下方标定分支虽计算功率和特征位移，闭式系数求解只调用特征提取与功率统计。从终端样本 \(x_N\) 到校正样本的箭头沿用既有 NFE，与上方“无额外评估” 标注一致。

#### 冻结边界与标定数据

生成模型、采样器、预训练特征图与评估网络都保持冻结，整个流程只做前向特征提取与闭式线性计算。每个“模型—数据集—求解器—NFE—引导尺度” 组合只做一次离线标定：在同一随机种子下生成 1,000 对少步样本 \(x_N\) 与 64 步目标 \(x^*\)，再分成拟合半 \(F\) 与留出半 \(H\)。频带增益与线性系数在 \(F\) 上求闭式解，历史深度 \(K\) 只在 \(H\) 上按特征均值偏差选择；标定过程只使用模型自生成样本，与真实样本和报告指标隔离。文本条件模型的标定提示与评测提示彼此分开，单个规则在所有设置中固定 \(K\) 的选择方式。

这里的 64 步目标是相同模型和求解器更长运行的近似经验分布，与真实数据真值分开；采样器一致性的唯一例外是 iPNDM(3M) 及其叠加 PAS 的行，目标改用 iPNDM(4M) 生成。应用校正时只需末端样本和最后 \(K\) 个去噪输出，在最后一步之后执行一次，因此属于完整样本的生成后处理，区别于逐步插入的因果流式模块；推理阶段直接使用标定好的系数与频带增益，特征图计算留在离线标定阶段。

### 频带缩放与有限差分岭回归分别校正二阶统计和均值

#### 只缩放幅度的频带匹配

把终端样本变换到傅里叶域后，原文把频率轴划为 16 个频带，并对第 \(b\) 个频带内的傅里叶系数统一乘以实增益 \(γ_b\)。若标定集中少步样本的平均频带功率为 \(P_b\)，64 步目标为 \(P_b^*\)，则缩放后功率变为 \(γ_b^2P_b\)，故闭式取 \(γ_b=√(P_b^*/P_b)\)。这一步保持生成相位不变，只匹配各频带汇集的功率；完整协方差与逐样本轨迹误差留待其他机制处理。

阶段 S 在拟合半上可把频带功率对齐到目标，但阶段 M 随后相加会再次改变功率，所以最终样本的频带功率会围绕目标浮动。原文明确把阶段 S 看作阶段 M 前面的条件化步骤，而把特征均值下降视为最终收益之一。音频侧因为潜变量是对数频带能量，\(B_γ\) 作用在解码波形上；图像潜变量保留空间轴，故频带划分与标定仍可直接在潜变量上执行。

#### 用已有去噪差分逼近特征均值位移

设 \(φ\) 为冻结特征图：像素空间和图像潜变量采用 Inception，音频采用 CLAP。记缩放后样本 \(x̃=B_γ(x_N)\)、缩放后方向 \(d̃_k=B_γ(d_k)\)，目标特征均值为 \(μ^*\)。原文用整步有限差分估计每个方向对集合均值的位移 \(Φ_k=E[φ(x̃+d̃_k)-φ(x̃)]\)，该估计对每个方向调用一次特征图前向，省略雅可比计算与反向传播。令 \(Δμ=μ^*-E[φ(x̃)]\)，把这些列堆成矩阵 \(Φ\)，岭回归闭式系数为 \(a=(Φ^TΦ+λI)^{-1}Φ^TΔμ\)，其中 \(λ=10^{-3}\) 乘以 \(Φ^TΦ\) 的迹再除以 \(K\)。构造 \(Φ\) 与求 \(a\) 都只经过特征提取与线性代数运算。

该闭式解假设特征均值位移对系数近似线性，即 \(φ\) 在方向张成空间上近似仿射：预测均值为 \(E[φ(x̃)]+Σ_k a_kΦ_k\)，再加上近似误差 \(r(a)\)。单方向且系数恰为 1 时定义精确，一般情况下存在 \(r(a)\) 误差；若 \(φ\) 是仿射函数则完全成立。系数在整个标定集上统一求解，覆盖整个标定集并保留生成分布的多样性。

两个阶段次序需固定：先按原始尺度样本求 \(γ\)，再把同一线性算子作用到样本和差分上，并在缩放后的空间求 \(a\)，最终部署状态就是求解时的状态；若先做均值再缩放，后一步会扰动刚对齐的特征均值。\(K\) 在 1 到 \(N-1\) 之间由留出半选择，其他量均为闭式。取 \(γ_b=1\) 且所有 \(a_k=0\) 时严格退回原求解器。推理端的表达式为 \(x_N^{corrected}=B_γ(x_N)+Σ_{k=1}^{K}a_kB_γ(d_k)\)；它只增加频带变换和线性组合，去噪网络的 NFE 数保持不变。

### 像素、潜变量与音频基准上的质量变化及人工证据

#### 评测口径与公平对照

像素空间在 CIFAR-10、FFHQ-64、AFHQv2-64、ImageNet-64 上评测 Euler、DPM++(2M)、UniPC(3M)、iPNDM(4M) 4 种常微分方程求解器，样本数 50,000，报告 FID（Fréchet Inception Distance，越低越好）并对照官方参考统计量。图像潜变量用 ImageNet-256 上的 DiT-XL/2（引导尺度 1.5，50,000 个样本）和 MS-COCO 上的 Stable Diffusion 1.4（30,000 个样本，依据前 30,000 张真图计算 FID）。音频用 AudioLDM 2 在 AudioCaps 的 957 条测试音频上运行 DDIM，报告 FAD（Fréchet Audio Distance）、KL 散度与 CLAP 分数，方向分别为越低、越低、越高。

每个模型、数据集、求解器和 NFE 设置中的对照行共享初始噪声种子与时间表，唯一差别是采样结束后是否应用校正。标定自生成 1,000 对样本，与评测样本隔离，文本条件模型的标定提示与评测提示也彼此分开。FID 是集合级分布指标，反映整个样本集的分布差异，逐样本平均属于另一层统计。音频的 FAD 与 KL 由公开 AudioLDM 评估工具箱在 VGGish 和 PANNs CNN14 网络上计算，而阶段 M 的系数在 CLAP 上求，两者分属不同嵌入空间。音频实验采用预训练神经指标，MOS 或听众偏好需另行听测。CLAP 分数同样属于预训练神经指标，与 MOS 和听众偏好分属不同评价层面。

在报告分类指标前，可先看 CIFAR-10 上 Euler 求解器的两类集合统计。子图（a）横轴为从低到高的 16 个频带，纵轴是相对 64 步目标的功率比；子图（b）把 Inception 特征投影到从 4 步质心指向目标的横轴和正交第一主成分上。虚线与叉号是未校正求解器，实线与星号是同一运行的 ENCORE 结果。

![原论文 Figure 2：Distributional properties of few-step sampling and the ENCORE correction.](/audio-research-portal/images/papers/2612.47778/figure-1-51174795a954d915.png)

*论文图 1：少步与 64 步目标在 16 个频带功率及 Inception 特征投影上的差异，以及 ENCORE 造成的位移（原论文 Figure 2）。*

左侧虚线功率比低于 100% 的 64 步水平，且 4 步在高号频带缺口尤其大；实线虽把各频带推到目标之上，但从对数轴看仍比缺口更接近 100%。右侧星号沿横轴朝目标质心移动，4 步移动最大，随 NFE 增大逐渐缩小；纵轴同时发生位移，说明闭合特征均值的变化超出该一维投影，还包含纵轴方向的分量。

#### 像素空间主结果与随机种子

像素空间主比较覆盖四个数据集、4 种求积阶数。下面的四个子图横轴均为 NFE 4、6、8、10，纵轴 FID 越低越好；每条虚线与同色实线构成同一求解器校正前后的成对对照，各子图采用各自的纵轴范围。

![原论文 Figure 4：Sample quality across four pixel-space datasets and four ODE solvers.](/audio-research-portal/images/papers/2612.47778/figure-3-8fcaf10f22772d6d.png)

*论文图 3：四个像素空间数据集、四种常微分方程求解器在 4 至 10 次网络评估下的 FID 曲线（原论文 Figure 4）。*

四个子图中实线大多低于同色虚线，低 NFE 的垂直间距较大，说明终端集合校正对少步缺口最有用；高 NFE 时两类曲线靠近。FFHQ-64 的 iPNDM(4M) 在 NFE 10 出现一处例外，校正后 FID 从 3.93 升到 4.01，与全文 64 个设置中仅一处升高一致；其余子图和曲线呈现相应的总体下降趋势。

主文报告全部设置时称 64 个中有 63 个下降。为同时交代随机种子方差，下面展示原文表 18 中 CIFAR-10 的 DPM++(2M) 与 UniPC(3M) 两组：每个数是 50,000 个样本在三个评估种子下的 FID 均值与标准差，越小越好；表中还含同一校准后的结果，原文完整表 18 的其他数据集与求解器行见原文。

| DPM++(2M) | 36.24 ± 0.06 | 13.36 ± 0.07 | 6.88 ± 0.05 | 4.52 ± 0.03 |
| --- | --- | --- | --- | --- |
| + Ours | 17.44 ± 0.15 | 6.62 ± 0.07 | 3.94 ± 0.04 | 2.99 ± 0.02 |
| UniPC(3M) | 45.18 ± 0.14 | 11.29 ± 0.05 | 3.99 ± 0.02 | 2.94 ± 0.02 |
| + Ours | 28.68 ± 0.15 | 6.80 ± 0.06 | 3.94 ± 0.03 | 2.76 ± 0.01 |

表中 DPM++(2M) 在 NFE 4 的均值从 36.24±0.06 降到 17.44 ± 0.15，UniPC(3M) 从 45.18±0.14 降到 28.68 ± 0.15；到 NFE 8，两者分别为 6.88±0.05 对 3.94 ± 0.04、3.99±0.02 对 3.94 ± 0.03，收益随步数增加收窄，UniPC(3M) 的 NFE 8 差值也更小。就这段的两组而言，校正后的均值与 1 倍标准差区间彼此分开；全文则报告 64 个设置中 59 个 1 倍标准差区间彼此分开，4 个有重叠，另有前述 1 个均值上升。

除 FID 外，原文附录还报告 FID 协方差项在 57/64 设置下降、召回率在 55/64 提高，KID 在 59/64 下降，独立 DINOv2 特征距离在 46/64 下降；与同噪声 64 步样本相比，LPIPS 和 PSNR 分别在 39/64 与 33/64 设置改善。后者反映出集合统计改善与逐样本轨迹贴近属于两个目标，二者在部分设置上形成取舍。

在视觉感知上，DiT-XL/2 的人工盲测采用二选一强制选择，31 名参与者对每个 NFE 随机抽取的 100 对样本判断，每对左右顺序随机，共 300 对。NFE 4、6、8 中选择 ENCORE 的比例分别为 97.6%（95% 区间 96.7%–98.4%）、92.2%（89.9%–94.2%）、86.7%（83.5%–89.8%），区间是跨参与者的自助法 95% 区间。该证据来自图像盲测；音频侧的人工听测属于后续补充项。

#### 图像潜变量与音频潜变量

图像潜变量上，DiT-XL/2 的 FID 在 NFE 4、6、8、10 由基线 47.16、11.82、5.68、4.60 降至 16.10、4.70、3.68、3.43；Stable Diffusion 1.4 由 23.49、18.00、16.97、16.55 降至 20.67、16.18、14.55、15.23。两组使用不同参考统计量与评测协议，应分别解读；DiT-XL/2 校正后的 6 步与 8 步分别优于基线多两步的 8 步结果，Stable Diffusion 1.4 校正后的 6 步 FID 也低于基线 10 步值。

AudioLDM 2 的音频结果在 NFE 4、8、16 三档给出。FAD 从基线的 14.91、8.86、4.18 降到校正后的 11.30、3.24、2.30；KL 从 3.16、2.01、1.71 降到 3.00、1.85、1.64；CLAP 从 0.12、0.33、0.40 升到 0.17、0.39、0.43。三项在每个 NFE 都改善。由于 FAD 与 KL 在 VGGish 和 PANNs 网络上测，而系数在 CLAP 中求，主表的系数空间与指标网络分属不同空间，形成跨空间检验；附录把系数改在 VGGish 求解后，CLAP 仍从 0.118、0.329、0.397 升到 0.151、0.378、0.425，支持改善跨越多个特征空间。

### 阶段分工、方向来源与特征空间的可隔离影响

#### 阶段单独作用与先后顺序

阶段消融先看 CIFAR-10 上 Euler 求解器的频带功率。四个子面板分别对应 NFE 4、6、8、10；横轴仍为 1 至 16 的低到高频带，纵轴是相对目标的功率比。短虚线是原求解器，点线只做阶段 M，点划线只做阶段 S，实线是按 S2M 部署的两阶段结果。

![原论文 Figure 5：Band power after each stage.](/audio-research-portal/images/papers/2612.47778/figure-4-ebe09af1eade55bc.png)

> **图片来源：** 原论文 PDF 第 17 页（含图 5）

*论文图 4：阶段 S、阶段 M 单独及按 S2M 顺序的两阶段结果在四档网络评估次数下的频带功率比（原论文 Figure 5）。*

点划线阶段 S 单独把全部频带拉到 100% 附近，点线仅阶段 M 时各频带仍低于目标；实线两阶段又把功率推到目标以上，高号频带的偏离尤其清楚。这直接显示阶段 M 会改动阶段 S 刚匹配好的功率，因此最终输出在频带功率匹配之后仍受阶段 M 调节；原文认为阶段 S 的主要价值是给阶段 M 提供更有利的线性化空间，并降低后者近似误差。

Euler 在 CIFAR-10 与 ImageNet-64 的 FID 消融中，NFE 4 的 CIFAR-10 从未校正 67.31 依次变为仅阶段 S 40.72、仅阶段 M 32.59、逆序 M2S 27.33、部署的 S2M 24.58；ImageNet-64 对应 56.11、46.87、34.79、33.58、33.45。单独两阶段都能降低 FID，且阶段 M 的系数作用在表列各列都强于仅频带功率匹配。跨全部 64 个设置，S2M 比 M2S 在 46 个设置 FID 更低、3 个持平；主要例外是 FFHQ-64，M2S 在其中 12/16 设置更好，因该数据集基线频带功率缺口最小且阶段 S 单独带来的相对收益也偏小。

音频中分别从头标定的两阶段顺序也一致：FAD 在 NFE 4 从未校正 3.822 降到 S2M 2.818、M2S 2.840，在 NFE 8 从 2.343 降到 1.055 与 1.116，在 NFE 16 从 1.252 降到 0.791 与 0.843。这组 FAD 使用不同的 VGGish 实现，数值尺度与主音频表不同；S2M 在三档都略低于 M2S，但差值远小于相对未校正的收益。

为把阶段 S 的对齐与阶段 M 的最终均值改善放在同一组标定留出数据上，下面选看原文表 8 中 CIFAR-10 的 DPM++(2M) 在 NFE 4 与 NFE 6 三行：未校正、仅阶段 S、最终两阶段。两个指标分别是 16 个频带相对目标的最小到最大功率比，以及平均 Inception 特征到目标质心的 \(L_2\) 距离。

| DPM++(2M) | none | 0.08–1.30 | 4.21 | 0.22–1.29 | 2.26 |
| --- | --- | --- | --- | --- | --- |
|  | S only | 0.98–1.02 | 3.16 | 0.91–1.01 | 1.77 |
|  | Ours | 1.22–4.12 | 2.54 | 0.92–2.33 | 1.32 |

NFE 4 时，DPM++(2M) 未校正的频带功率比为 0.08–1.30、均值距离 4.21；仅阶段 S 把功率收紧到 0.98–1.02，均值距离降到 3.16；最终两阶段把均值距离进一步降到 2.54，代价是功率范围扩到 1.22–4.12。NFE 6 呈同样次序：未校正为 0.22–1.29 与 2.26，仅阶段 S 为 0.91–1.01 与 1.77，最终两阶段为 0.92–2.33 与 1.32。这里的 2.54、1.32 指特征均值距离，FID 另有指标口径；它们说明最终频带功率在阶段 M 后偏离 1，同时换来更小的特征均值偏差。

#### 差分方向、线性假设与特征空间

当前样本自己的 \(d_k\) 承担方向信息来源：附录把阶段 M 的方向替换为同范数随机向量或同设置另一样本的 \(d_k\)，并重解系数。相对位移误差在 64 个设置上平均从部署差分的 0.31 升到随机向量的 1.12、再到跨样本差分的 1.57，后两种在全部 64 处都更差；去掉阶段 S 则从 0.31 升到 0.41，且 45/64 设置变差。预测位移与实测位移的余弦在 59/64 设置至少 0.90，在所有设置至少 0.69，相对误差介于 0.05 到 0.81。这里的依据是经验证据，理论证明留待后续；结果支持线性位移假设和“方向取自所校正轨迹” 的做法。

若改用直接最小化方法，原文用高斯—牛顿法直接最小化特征均值偏差。该直接解在 30/64 设置降低 FID、14 个不变、20 个升高，平均变化为 −0.13；闭式岭回归仍被采用，因为计算保持一步闭式且与直接解效果接近。这个负平均值本身伴随 20 个反向案例，显示线性近似在规模上存在代价，普适胜出仍需更多证据。

特征空间更换也能检验是否只是在拟合 Inception 或 CLAP。像素空间用 DINOv2 求解而仍以 Inception 计 FID 时，CIFAR-10 NFE 4 从基线 67.31 降到 24.64，接近 Inception 求解的 24.58；ImageNet-64 NFE 6、8 则 DINOv2 的 15.87、10.71 略好于 Inception 的 15.96、10.95。音频把系数改在 VGGish、CLAP 或 PANNs 求解，NFE 8 的 FAD 分别为 4.08、3.24、3.81，均低于 8.86，3 种求解的 KL 最大只差 0.06；这些结果提供跨特征空间的稳健性证据，向新任务的外推仍需验证。

简单外推对照用于区分稳定收益与沿最后方向做一次固定推动。固定外推 \(x_N+c d_1\) 在 CIFAR-10 与 ImageNet-64、NFE 4 的 8 个设置中，有 7 个恢复了 ENCORE FID 降幅的 43% 到 89%，并在全部 32 个设置中的 4 个比 ENCORE 更低；先做阶段 S 再固定外推只在 1 个设置胜过 ENCORE，即 FFHQ-64 的 DPM++(2M) NFE 8，FID 为 6.44 对 6.60。锐化与主成分分析方向的 FID 始终高于或等于 ENCORE。因而 ENCORE 的收益超出固定幅度外推，同时简单外推在少数设置仍可胜出。

### 目标近似、跨设置迁移与部署代价划定的边界

#### 统计目标与未覆盖的分布性质

最根本的边界是目标本身：64 步运行只是同一模型、同一求解器的长程经验近似，不是真实数据分布。原文在四个像素数据集、Euler NFE 4 上把标定目标换成真实图像功率与 Inception 均值，真实目标只在 FFHQ-64 略好，其他三个数据集的 FID 都更差；选择 64 步目标主要因为不需要真实数据。音频侧没有对应的真实目标消融。方法只校正汇集频带功率与一个预训练特征均值，未拟合完整协方差、相位分布、小波统计或最大均值差异；最终频带功率范围较宽且可偏离目标。

偏差统计不是每步轨迹误差，所以指标改善也不保证逐样本保真；逐样本保真指标只在部分设置改善。前述 FFHQ-64 的反常以及 iPNDM(4M)+GITS 在 ImageNet-64 NFE 8 的升高说明校正并非在所有叠加设置都获胜。标定还绑定模型、求解器、NFE、引导尺度和某些提示集：把 NFE 6 的标定原样迁移到 NFE 4/8，Euler 与 DPM++(2M) 合计在 16/16 个设置降低 FID，UniPC(3M) 与 iPNDM(4M) 合计仅在 8/16 个设置降低，总计 24/32 个设置；把主实验引导尺度的标定迁移到其他尺度，5/6 降低，唯一例外是 DiT-XL/2 在引导尺度 4.0 时 FID 由 15.09 升到 16.46。

#### 迁移、复现与运行成本

线性位移假设由经验余弦与相对误差支持，却无理论保证；直接高斯—牛顿解也并非处处更好。历史深度 \(K\) 由留出半挑，但不总命中独立扫描的 Oracle 理论上限：图像潜变量示例中 Stable Diffusion 1.4 在 NFE 6 选中 \(K=1\)，对应 FID 为 22.71，而扫描最优 \(K=3\) 为 21.22，按显示两位小数相减为 1.49；音频辅助扫描采用 VGGish 而非部署 CLAP，在 NFE 4 选中 \(K=2\)、Oracle 为 \(K=1\)。音频潜变量与波形的阶段组合接口、部署时各设置的 \(K\) 等细节没有在主表逐项展开，复现时需要核对代码。

计算上，标定每个设置一次：64 步目标集按模型与求解器生成一次，可供所有 NFE 复用，在单块 RTX 4090 上 CIFAR-10 的 Euler 目标耗时 66 秒、AudioLDM 2 耗时 337 秒；NFE 4 的第二部分（生成少步集并求解）CIFAR-10 为 9 秒、AudioLDM 2 为 329 秒。采样结束后应用校正使单样本耗时增加 0.26% 到 2.10%，且不增加 NFE；音频侧 NFE 4 单样本中位耗时 487.8±2.7 ms，校正额外增加 0.45%，NFE 6、8、10 的额外比例为 0.35%、0.29%、0.26%。原文未报告显存峰值、TTFA、RTF、流式延迟，也未给音频采样率、帧移与码率，因此不能据此宣称实时流式部署。

作者代码仓库当前可访问，说明覆盖安装、推理与微调，但原文没有声明一并发布标定结果、方法专用权重、音频数据或演示；还需自备所引用的官方模型检查点与评测数据。因而代码可得、权重可得、系统可直接运行是三件事：本方法不需要训练新网络，却不等于下载代码即可复现所有表格，仍需按模型、求解器、NFE、引导尺度和提示划分重做标定并保留末端去噪输出。对音频研究者，最直接的验证是先用 AudioLDM 2 与 DDIM 在 AudioCaps 复现 FAD、KL、CLAP 三列，再补做人工听测，并记录原文缺失的采样率与延迟规格。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧长、帧移、通道数、码率、前瞻窗口、TTFA 与 RTF。AudioLDM 2 用 DDIM 在 NFE 4、8、16 下生成潜变量，阶段 S 在解码波形的 16 个对数间隔频带上施加增益，阶段 M 系数在潜变量空间求解；评测为 AudioCaps 的 957 条测试音频。
- **训练与评测数据**：无生成模型训练阶段。每个模型、求解器、NFE 与引导尺度组合用同一模型自生成的 1,000 对少步样本与 64 步目标做离线标定，分为拟合半与留出半；标定不读取真实或评测样本。像素空间评测 CIFAR-10、FFHQ-64、AFHQv2-64、ImageNet-64；图像潜变量评测 ImageNet-256 上的 DiT-XL/2 与 MS-COCO 上的 Stable Diffusion 1.4；音频评测 AudioCaps 的 957 条音频。文本条件模型的标定提示与评测提示互不重叠。
- **算力与训练耗时**：无需训练；标定、单样本耗时均在单块 RTX 4090 上测得。64 步目标集按模型与求解器生成一次，CIFAR-10 的 Euler 目标耗时 66 秒，AudioLDM 2 目标耗时 337 秒；NFE 4 下生成少步集并求解的第二部分，CIFAR-10 为 9 秒，AudioLDM 2 为 329 秒。
- **核心超参数与配置**：少步 NFE 为 4、6、8、10，音频另评测 16；目标为同一求解器 64 步。固定 16 个频带：图像为径向等宽频带，音频为波形上的对数间隔频带；历史深度 K 在 1 到 N−1 之间按留出半特征均值偏差选择。岭参数为系数矩阵迹项的 10 的负 3 次方倍再除以 K。图像时间表取 ρ=7、最小噪声 0.002、最大噪声 80；AudioLDM 2 默认引导尺度 3.5。
- **推理速度与部署开销**：校正不增加去噪网络的 NFE；单样本实际耗时增加 0.26% 到 2.10%。AudioLDM 2 在 NFE 4 的单样本中位基线耗时为 487.8±2.7 ms，校正增加 0.45%，NFE 6、8、10 分别增加 0.35%、0.29%、0.26%。原文未报告显存峰值、TTFA、RTF 或流式延迟。
- **开源产物与协议状态**：作者代码仓库当前可访问，仓库说明覆盖安装、推理与微调。原文未声明同时发布离线标定结果、方法专用权重、音频数据或演示；底层扩散模型检查点与评测数据仍需按各自官方来源准备，因此代码可得、权重可得与下载后直接运行是不同事项。
- **附录与补充材料要点**：附录 A 比较 64 步目标与真实数据目标；附录 B 说明模型、参考统计量、16 个径向或对数频带及 AudioLDM 评估网络；附录 C 报告阶段与顺序、线性假设、系数稳定性、其他指标、随机种子、简单基线、迁移、标定样本数与成本；附录 D 给出定性样本。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.47778v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 64 个像素设置的单次 FID 中有 63 个下降，并在 DiT 与 Stable Diffusion 的少步结果及 AudioLDM 2 的 FAD、KL、CLAP 上给出配对增益。

- 核心优势：提供 Stage S、Stage M、S2M/M2S 顺序、随机方向、固定外推与主成分方向等直接消融，差分方向和两阶段贡献可以逐项核对。

- 核心优势：校正不增加 NFE，并在 RTX 4090 上量化了单样本 0.26% 至 2.10% 的额外墙钟时间，同时报告了离线校准耗时。

- 主要短板：主 FID 在 63/64 设置降低但 ImageNet-64 的 GITS 在 NFE 8 由 4.82 退至 4.92，三评价种子下 64 个设置中 59 个的 1 倍标准差区间彼此分开，4 个有重叠，另有前述 1 个均值上升，不能视为全指标稳健领先。

- 主要短板：阶段 M 加入后会破坏 Stage S 的频带匹配，最终频带相对功率达 0.73 至 4.12；线性位移近似缺少理论保证，且 Inception 校准与主指标 FID 评价空间重合。

- 主要短板：音频仅覆盖 AudioLDM 2、AudioCaps 957 条且无听者盲测或直接音频加速基线；逐设置校准跨 NFE 迁移仅 24/32 改善，DiT 在引导尺度 4.0 时还由 15.09 退至 16.46。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
