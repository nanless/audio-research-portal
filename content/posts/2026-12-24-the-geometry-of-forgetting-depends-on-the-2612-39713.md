---
title: "The Geometry of Forgetting Depends on the Optimizer: Effective Interference Spectra in Multimodal LLM Post-Training"
date: 2026-12-24
draft: false
tags: [语音识别, 形式化分析, 持续学习, 多模态模型, 可解释性]
categories: [论文速递]
description: "统一多模态主干的后训练中，跨模态遗忘由受保护 Fisher 曲率与实际优化器更新二阶矩共同形成的有效干扰谱决定；局部诊断能解释秩 16 硬投影主要在子空间和映射失配处失败，但跨样本阈值、实际 Muon 近似、离散目标与训练开销仍有明确边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39713"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "优化器如何塑造多模态后训练中的跨模态遗忘"
paper_digest_original_title: "The Geometry of Forgetting Depends on the Optimizer: Effective Interference Spectra in Multimodal LLM Post-Training"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39713v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39713v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39713v1.pdf"
paper_digest_version_manifest_sha256: "27180f96beefc18d02e959ebf88ff51049cb927233d46d54922af21b7d3ff823"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.formal-analysis","label":"形式化分析"},{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"model_family","id":"model_family.multimodal","label":"多模态模型"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"}]
paper_digest_primary_method: "形式化分析"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "统一多模态主干的后训练中，跨模态遗忘由受保护 Fisher 曲率与实际优化器更新二阶矩共同形成的有效干扰谱决定；局部诊断能解释秩 16 硬投影主要在子空间和映射失配处失败，但跨样本阈值、实际 Muon 近似、离散目标与训练开销仍有明确边界。"
paper_digest_reader_sections: [{"heading":"共享主干为何会在跨模态后训练中遗忘","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"受保护曲率、更新二阶矩与固定秩误差","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"连续谱平坦化为何只能提供排序诊断","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"后训练中门控、谱信赖域与停止符校准","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"机制审计和端到端双向扫描的净结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"秩控制、支撑外映射与停止符干预的隔离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与训练开销","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Nolan Ho"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Menghan Zheng"}]
paper_digest_abstract_sha256: "75e4a6d8a49787849babb8ffee497595cd0ef4c2e926471c5c417fabe34580ef"
paper_digest_sidecars: {"citation.bib":{"sha256":"deb58aae7713714eeac646b6b2057a3825d14ed9182ac2b25d653231de487a05","url":"/audio-research-portal/client/papers/2026-12-24/2612-39713/citation.bib"},"citation.json":{"sha256":"ba43cee448b50bf49e0cff913d455172f4d62bfdfdc2980fe57ffef2ce6d1542","url":"/audio-research-portal/client/papers/2026-12-24/2612-39713/citation.json"},"citation.ris":{"sha256":"46a50e86ca009e05ce410ebe2aee947671aca9da2677a2107efb4354e9369d1a","url":"/audio-research-portal/client/papers/2026-12-24/2612-39713/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"adf8571187b797e3d3610ff074446353636dc4ba7f975baebe2902a6165b3d0d","url":"/audio-research-portal/client/papers/2026-12-24/2612-39713/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "38afcb64de3c18a5b1912cb87c3b7d328b809cabb9a6e9f4ded5ec91e8cded01"
paper_digest_api_reader_plan_sha256: "ac957cb8187c3644460d955060da4278e4faee76b84221ce504f9d6e7ac51831"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e8c6a2255b7f39784595986d3fed2b0320e089f0237edd5fab30cb1b6d91a4e9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8548968ea25233b06ddf03e72071f4f2801b0d9db3efc669bfe300d8669899eb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0b1326834b5fa6d9eecacf6662fd2b8e963bc26ba65875a7694c644762fd2f66"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e2ca176926be41daa34a57db94b9ab5236c279f12793f76eafa0902b2d1f0ba0"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 优化器如何塑造多模态后训练中的跨模态遗忘

> 英文题目：*[The Geometry of Forgetting Depends on the Optimizer: Effective Interference Spectra in Multimodal LLM Post-Training](https://arxiv.org/abs/2612.39713v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis)；[持续学习](/audio-research-portal/papers/?concept=method.continual)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 7.8/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Nolan Ho：机构信息未能从 arXiv PDF 文本可靠映射
- Menghan Zheng：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 统一多模态大模型用同一套 Transformer 主干处理视觉、音频和文本，在目标模态上做监督后训练时可能损伤留出模态。已有投影式持续学习依赖保护模态梯度子空间彼此分离，但论文在四个骨干上报告，任务提示下的模态内与跨模态重叠之比可达 8.8 倍至 16.1 倍时，秩 16 硬投影仍经常失效；在匹配单位位移下切换动量随机梯度下降、AdamW 与 Muon 等优化器，局部跨模态前向 KL 散度（KL）可相差 1 至 4 个数量级。仅看梯度夹角或相对子空间比例，无法判断风险是否被抑制。

**核心思路与方法架构：** 论文把保护模态曲率 \(F_Y\) 与目标优化的未中心化更新二阶矩 \(C_X\) 合成为有效干扰算子 \(K_{X\to Y}=F_Y^{1/2}C_XF_Y^{1/2}\)。对秩不超过 \(r\) 的修正映射 \(d\mapsto(I-B)d\)，论文在风险加失真惩罚下给出最优秩 \(r\) 解，并把任意次优映射的目标严格拆成正则地板、秩尾部、子空间误差和映射失配四项；当 \(r\) 达到参数维数时，解退化为不依赖 \(C_X\) 的 Woodbury 平滑 Fisher 收缩。为比较从动量随机梯度下降到精确 Polar-SVD 的连续谱变化，论文定义奇异值幂次族 \(D_q\)，由 \(\partial R_{\mathrm{diag}}/\partial q=2\mathrm{Cov}_{p_q}(a_i,\log\sigma_i)\) 判断谱展平降低还是升高风险，并以同 \(K_{\mathrm{mode}}\) 的非对角耦合界给出符号保证。实际算法包括逐层流式校准的谱信任域 Muon+SpecTR、全坐标对角 Fisher 门控 Diag-Fisher，以及只校准句末标记的停止边界干预。

**关键实验与核心代价：** 在五个模型—方向设置的 600 个自然更新上，谱展平对角分数的分层自然样本受试者工作特征曲线下面积（AUROC）为 0.833，95% 置信区间为 0.776 至 0.882；零阈值仅召回 14.3%（5/35），且 29/35 个自然负例被非对角符号翻转。秩 16 误差审计中，子空间误差与映射失配合计超过 99%，秩尾部在 AdamW True-K16 上不超过 0.23%。端到端训练中，Diag-Fisher 相对保持门控边缘分布的打乱对照，把位移平方归一化 KL 降低 2.40 倍至 6.68 倍，并在 36 次运行的离散目标上取得 27 胜、4 平、5 负；Muon+SpecTR 相对普通 Muon 降低 KL 1.11 倍至 1.94 倍，但离散目标仅为 10 胜、20 平、6 负。90 步 ChartQA 停止边界干预中，冻结起点的教师强制句末标记（EOS）概率为 0.748，Vanilla AdamW 降至 0.146，仅校准 EOS 的变体维持在 0.565±0.083，并使停止边界对数几率余量在 3/3 个种子上为正。Qwen2.5-Omni-3B 上，AdamW 单步为 813.1 ms、稳态峰值显存 59.22 GiB，Diag-Fisher 为 845.2 ms、80.07 GiB；GPU 常驻 Muon+SpecTR 为 3,348.1 ms、134.82 GiB，比普通 Muon-NS5 慢约 7.3%。

**适用边界与深读导览：** 结论成立于固定初始权重的局部二次风险、秩受限线性映射和同一 \(K_{\mathrm{mode}}\) 下的比较；跨校准与留出集的谱漂移、奇异训练更新二阶矩的支持域外扩展以及五步 Newton–Schulz 近似都可能偏离理论。180 步长时程显示 Muon+SpecTR 在过训练 Noisy-ASR 上饱和到 1.02 倍改善，95% 置信区间为 0.95 至 1.12；90 步 EOS 实验只证明教师强制停止边界受控，并未在该三种子协议中复现自由解码崩溃。高学习率 PathVQA 负对照还显示，特定联合门控在类别坍缩时可退化为标量收缩。值得重点核查的是支持秩不足时训练等价映射为何在留出集翻转、自然负例的非对角耦合、五步 Muon 与精确 Polar-SVD 的差距，以及二维主干、全主干与 EOS 局部证据各自能外推到多远。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 共享主干为何会在跨模态后训练中遗忘

统一多模态大模型把视觉、音频和文本放进共享的 Transformer 主干。对目标模态 X 做监督后训练时，同一主干的更新可能损害留出模态 Y 的能力，形成跨模态遗忘。音频方向最直接的载体是 Qwen2.5-Omni：在 EuroSAT 视觉分类上微调时保护干净 LibriSpeech 的自动语音识别（ASR），或在带噪语音识别上微调时保护 ChartQA 与 MMLU。这里 X→Y 按目标模态到受保护模态的影响方向记写，反向传播采用另一套记号。

看似合理的解释是模态梯度子空间已经分开。原文在 Qwen2.5-Omni-7B 上报告，任务提示下模态内与跨模态梯度重叠之比达到 8.83×–16.08×，匹配内容时为 2.35×–7.21×；但绝对重叠仍可达到 0.0418–0.0463 与 0.113–0.156。比率在尺度变换下保持相同，低绝对重叠才能说明可迁移性；在秩 8 的校准/留出划分之间，重叠仅为 0.0026–0.0952。因此，按校准子空间做硬正交投影常在留出数据上失效，甚至放大 2 次风险。

问题因此落在优化器上。给定受保护模态的曲率 \(F_Y\)，目标模态更新 d 的分布由优化器决定；同一梯度经动量随机梯度下降（Momentum SGD）、AdamW 或 Muon 映射后，更新二阶矩 \(C_X=\mathbb{E}[dd^\top]\) 随优化器而变，跨模态局部 KL 可在匹配单位位移时相差 1–4 个数量级。只比较梯度夹角会漏掉更新能量如何沿谱分布。论文用 \(K_{X\to Y}=F_Y^{1/2}C_XF_Y^{1/2}\) 把二者耦合起来，再分析有限秩投影、谱平坦化与端到端后训练。

证据范围覆盖监督后训练与局部机制审计。音频证据来自 Qwen2.5-Omni 的 LibriSpeech 识别与模态 KL，LLaVA-1.5、Qwen2.5-VL 提供跨架构对照；研究任务集中在这些监督微调与局部机制探针。波形级编码器结构与流式推理链路留待其他研究，检索、多模态融合、扩散生成、RLHF 与 GRPO 等任务另行处理。

### 受保护曲率、更新二阶矩与固定秩误差

#### 局部 2 次风险与张量对象

设共享主干参数为 \(P\) 维向量 \(\theta\)，分析可在选定子集 \(P_{sel}\) 上进行：机制审计选二维注意力与多层感知机投影，约 162.0M–489.9M 个参数，端到端实验更新全部二维共享参数，或在停止符干预中更新完整主干。受保护模态的模型 Fisher 矩阵 \(F_Y\in\mathbb{R}^{P\times P}\) 为对称半正定矩阵，目标模态一次优化器更新记为向量 d，其非中心二阶矩 \(C_X=\mathbb{E}[dd^\top]\) 也是对称半正定矩阵。

在初始点 \(\theta_0\) 附近，留出模态的词元平均教师强制前向 KL 二阶满足 \(2\,\mathrm{KL}_Y(\theta_0\Vert\theta_0-d)=d^\top F_Yd+O(\lVert d\rVert^3)\)。左边是两次参数下预测分布差的 Kullback–Leibler（KL）散度，右边二次项由模型 Fisher 决定，三阶余项在局部小位移下忽略。经验估计用金标标签的每样本梯度矩阵 \(G_Y\in\mathbb{R}^{N_Y\times P}\) 构造 \(F_Y^{emp}=(1/N_Y)G_Y^\top G_Y\)；该估计采用序列均值口径，后文会看到它在 ASR 高置信样本上会明显低于实际 KL。

耦合矩阵定义为 \(K_{X\to Y}=F_Y^{1/2}C_XF_Y^{1/2}\)，其迹为 \(\operatorname{tr}(K_{X\to Y})=\mathbb{E}[d^\top F_Yd]\)，正好等于未保护更新的局部 2 次风险期望。它的非零特征值与相应加权梯度矩阵的平方奇异值一致，因此原文用分块 FP64 Gram 累积，在 \(P_{sel}>4\times10^8\) 时通过参数空间算子代数完成计算，省去显式构造巨大稠密矩阵。

#### 四项误差与满秩极限

为了区分“更新被截掉” 和“保护方向选错”，令映射 B 把 d 变成残差 \((I-B)d\)，并限制 \(\operatorname{rank}(B)\le r\)。留出风险为 \(R(B)=\mathbb{E}[((I-B)d)^\top F_Y((I-B)d)]\)，更新失真为 \(D(B)=\mathbb{E}[(Bd)^\top H(Bd)]=\operatorname{tr}(B^\top HBC_X)\)，其中 H 为对称正定的失真度量，\(\lambda>0\)，\(A=F_Y+\lambda H\)。记 \(Z=A^{-1/2}F_YC_X^{1/2}\)、奇异值 \(\sigma_i\)，则最优秩 r 映射为 \(B_r^*=A^{-1/2}Z_rC_X^{\dagger/2}\)，\(Z_r\) 为最佳秩 r 截断。

对任一满足 \(\operatorname{rank}(B)\le r\) 的映射，其目标 \(R(B)+\lambda D(B)\) 可精确拆成 4 个非负项：正则化地板 \(\operatorname{tr}(F_YC_X)-\lVert Z\rVert_F^2\)；秩尾项 \(\sum_{i>r}\sigma_i^2\)；子空间误差 \(\sum_{i\le r}\sigma_i^2-\lVert P_VZ\rVert_F^2\)；以及映射失配 \(\lVert L-P_VZ\rVert_F^2\)，其中 \(L=A^{1/2}BC_X^{1/2}\)，\(P_V\) 是 \(A^{1/2}B\) 值域上的正交投影。秩尾项只问是否保留足够奇异值，后两项问保留的方向及在该子空间内怎样映射。

当 \(r=P\) 时，Woodbury 极限给出 \((I-B_\infty^*)d=(H+\gamma F_Y)^{-1}Hd\)，\(\gamma=\lambda^{-1}\)。该映射由受保护曲率、失真度量和阻尼决定，训练侧 \(C_X\) 的支撑选择退居次要；\(H=I\) 时化为沿校准曲率的平滑谱收缩。这说明硬截断与平滑收缩各自处理专门问题，也预示满支撑硬投影追求更低单步 KL 与 Woodbury 降低失真之间存在代价交换。

#### 一次后训练步的变量去向

可核对的数据流从目标监督批开始：前向与反向得到 \(P\) 维梯度 \(g_X\)，基础优化器 \(O\) 将其变成 \(P\) 维更新 d；受保护校准样本给出 \(N_Y\times P\) 的梯度矩阵及 \(P\times P\) 的 \(F_Y\)；目标训练批次累计出 \(P\times P\) 的 \(C_X\)，再形成 \(P\times P\) 的 K 或逐层 \(m\times n\) 的二维更新矩阵。原文的变量链止于这些模态层与参数层对象，采样率、帧长、码本大小和音频特征维度在现有证据中留白。

下游的硬投影、对角门控或逐层奇异方向收缩都作用在 d、更新矩阵或参数增量上，结果回到下一训练步的主干权重。这些操作属于训练期参数更新，推理阶段保持权重固定，音频波形在推理期按模型既有前端送入。

### 连续谱平坦化为何只能提供排序诊断

#### 从动量谱到 Polar-SVD 的诊断插值

对一个二维权重 W 的动量矩阵 \(M=\sum_i\sigma_i u_iv_i^\top\)（紧凑奇异值分解），原文构造 \(q\in[0,1]\) 的归一化谱族 \(D_q=U\Sigma^qV^\top/\lVert\Sigma^q\rVert_F=\sum_iw_q(i)u_iv_i^\top\)，其中 \(w_q(i)=\sigma_i^q/\sqrt{\sum_j\sigma_j^{2q}}\)。当 \(q=1\) 时为归一化 Momentum SGD，当 \(q=0\) 时为精确 Polar-SVD；\(q\) 从 1 走向 0 表示诊断插值的比较方向，训练时间仍由后训练步推进。该插值压缩大奇异值的权重，故称连续谱平坦化。

把二维基向量写成 \(b_i=\operatorname{vec}(u_iv_i^\top)\)，令 \((K_{\mathrm{mode}})_{ij}=b_i^\top F_Yb_j\)、\(a_i=(K_{\mathrm{mode}})_{ii}\)，并记非对角耦合 \(E=K_{\mathrm{mode}}-\operatorname{diag}(a)\)。取 \(p_q(i)=w_q(i)^2\)，对角化的风险为 \(R_{\mathrm{diag}}(q)=\sum_ip_q(i)a_i\)。一阶恒等式给出 \(\partial R_{\mathrm{diag}}(q)/\partial q=2\operatorname{Cov}_{p_q}(a_i,\log\sigma_i)\)。若高敏感度 \(a_i\) 更多落在高奇异值端，协方差为正，朝 \(q=0\) 平坦化就降低风险；若落在尾部，协方差为负，反而升高风险。

#### 同一 K 的符号界与跨划分限制

完整风险还含非对角项。原文证明在同一 \(K_{\mathrm{mode}}\) 下，\(\lvert\Delta R_{\mathrm{full}}-\Delta R_{\mathrm{diag}}\rvert\le 2\lVert E\rVert_{op}\sqrt{1-\langle w_1,w_0\rangle^2}\)。因此当 \(\lvert\Delta R_{\mathrm{diag}}\rvert\) 严格大于该界时，校准诊断的符号与完整风险变化保持一致；等号处符号保持开放。换到留出模态时，\(K_{\mathrm{held}}-K_{\mathrm{cal}}\) 还会额外引入划分差带来的误差，所以即使校准端通过界，它的适用层级仍是排序诊断或保守筛选。

另一条边界是 \(q=0\) 对应精确 Polar-SVD，实际 Muon 使用 5 步 Newton–Schulz（NS-5）近似，二者需要分开审计。两者在左零空间保持上相近，有限步多项式映射与精确极分解的交换性存在差异；后文审计显示，即使匹配每个矩阵的能量，NS-5 的 KL 仍比 Polar-SVD 高 4.23×–9.71×。因此 \(q=0\) 恒等式用于精确极分解的诊断，实际 Muon 的排序由单独审计给出。

### 后训练中门控、谱信赖域与停止符校准

#### 审计期冻结与端到端更新边界

机制审计在固定初始点 \(\theta_0\) 上做局部探针，训练范围止于该探针。每次符号审计轨迹前，以及训练/留出 Gram 矩阵之间，都把指数移动平均（EMA）状态重置为 \(m=0\)、\(v=0\)，以消除优化器历史对划分的泄漏。随后端到端实验才在 Qwen2.5-Omni 上真正更新共享主干：双向扫描更新统一二维主干，停止符干预更新完整主干；全程 FP32，梯度范数裁剪阈值设为 1.0。受保护模态沿用同一共享权重的留出样本测量，保护指标直接反映共享参数的跨模态影响。

保护映射分三类。第一类是硬投影：Fisher16 取校准 Fisher 的前 16 个特征向量，FCF16 取 \(F_cC_{tr}F_c\) 的前 16 个方向，True-K16 取精确 \(K_c=F_c^{1/2}C_{tr}F_c^{1/2}\) 的前 16 个方向，Hardfull 取 \(F_c\) 的完整支撑。第二类是平滑收缩：WB16 是秩 16 截断 Woodbury，Woodbury 使用 \((I+\gamma F_c)^{-1}\gamma F_c\)。第三类是端到端门控：Diag-Fisher 与逐层谱信赖域。审计固定 \(r=16\)、\(\lambda=0.05\)；三类设计分别检验支撑秩、映射方向与平滑度。

#### 坐标门控与逐层谱收缩

端到端 Diag-Fisher 用受保护 Fisher 的对角元素 \(F_{jj}\) 给 AdamW 的坐标更新乘门控。二维主干采用步长为 4 的展平子采样中位数归一化，\(g_j=(1+F_{jj}/(\operatorname{mediansub}(F)+10^{-12}))^{-1}\)；辅助完整主干用均值归一化 \(g_j=(1+2F_{jj}/\operatorname{mean}(F))^{-1}\)。坐标打乱对照保留完全相同的边缘门值分布，只破坏门值与坐标的对齐，用来区分真正的方向保护与各向同性标量收缩。

Muon+SpecTR 属于训练期逐层谱信赖域。它先在冻结的 \(\theta_0\) 上用流式 Brand 奇异值分解为每层累计校准特征方向 \(U_\ell\) 与特征值 \(\mu_{\ell,k}\)，归一化后设收缩权重 \(w_{\ell,k}=\gamma\tilde\mu_{\ell,k}/(1+\gamma\tilde\mu_{\ell,k})\)；每个后训练步先由基础 Muon-NS5 算出候选更新，再沿校准方向减去加权分量，最后写回权重。端到端 3B 使用 \(r=8\)、7B 使用 \(r=4\)，原文将其定位为 Muon 内谱阻尼的机制测试。

#### 停止符校准与推理范围

停止符干预把校准样本拆成不同掩码条件：仅 EOS 校准只在序列结束符（EOS）位置累计层方向，仅内容校准屏蔽 EOS 位置，联合校准同时包含二者，随机秩 8 对照使用仅内容的收缩权重配随机方向。教师强制金标 EOS 概率 \(p_{\mathrm{EOS}}\) 与停止对数几率间隔 \(m_{\mathrm{EOS}}\) 是训练分布上的诊断量，自由解码的词错误率（WER）与截断率则是生成行为，二者刻画两种层面，需要分别报告。

推理侧，论文只做分类或生成的离线评测，报告范围覆盖分类、生成与停止统计；流式自回归部署、前瞻窗口、缓存步数、实时因子（RTF）或采样温度等指标留白。3B 分类评测的自由解码最大新标记数为 16；停止符干预分别在长度 36 与 72 两个输出上限下统计 WER。后文所有收益都属于后训练算法与离线评测，语音交互的首包延迟或吞吐需另行测量。

### 机制审计和端到端双向扫描的净结果

评测先固定公平性前提：机制审计跨 LLaVA-1.5-7B、Qwen2.5-Omni-3B/7B 与 Qwen2.5-VL-7B，在全程 FP32 下检查每个主干选定的 15 个二维矩阵，每次重置 EMA。每个设置跑 8 条独立 3 步动量轨迹×15 个矩阵，共 120 条自然更新，5 个设置合计 600 条，并与 600 条尾谱反转对照组成 1,200 条；通用协议的校准与留出样本分别为 \(n_{cal}=64\)、\(n_{held}=48\)；下表经验 Fisher 审计按主干逐行报告实际留出数，三行依次为 48、48、36，其中 Omni-7B（V→A）为 \(n_{held}=36\)，是通用 48 的例外，实现规格卡所列 64/48 仅指通用口径。LLaVA 与 VL 提供视觉–文本跨架构对照，音频证据来自两个 Omni 模型。

#### 样本外谱排序与阈值代价

先检查校准预测能否给自然更新排序，再看只依赖谱形状的对照是否同样有效。图中 4 个主干覆盖 Qwen2.5-Omni-3B/7B、Qwen2.5-VL-7B 与 LLaVA-1.5-7B，子图依次给出符号一致性、样本外 AUROC 和受控 KL 反转。

![原论文 Figure 1：Out-of-sample spectral-flattening audit across four backbones (true FP32, independent EMA-reset…](/audio-research-portal/images/papers/2612.39713/figure-1-42000578dee3dec4.png)

*论文图 1：四类多模态主干上的谱平坦化样本外审计：校准风险、自然与尾谱反转对照的排序及前向 KL 变化（原论文 Figure 1）。*

子图 (a) 中，自然更新的实心点与尾谱反转的空心点总体沿对角线分布，说明校准谱变化能在留出完整风险上保留线性趋势。子图 (b) 中自然记录单独的 AUROC 低于混合记录，但仍明显高于接近 0.50 的谱熵与稳定秩；混合记录含人为反转样本，主要难度证据来自自然记录。子图 (c) 的绿色柱表示精确 Polar-SVD 相对 SGD 的 KL 降低，橙色柱降到 1 以下表示尾谱反转时方向相反；五个主干条件中，自然绿色降幅在 Qwen2.5-Omni-3B 的 V→A 条件最大（369×），在 Qwen2.5-Omni-7B 的 V→A 条件最小（4.4×），橙色扩大幅度在 Omni-3B 的 A→V 最大（243×）、在 LLaVA 的 V→T 最小（7.1×），20/20 对均反转。

排序能力与零阈值分类之间存在距离。600 条自然记录中只有 35 个自然负例，29/35 被非对角项翻号；按 \(\Delta R_{\mathrm{diag}}\le0\) 把等于 0 也纳入负类时，只召回 \(5/35\)，即 14.3%，有 1 个假阳性，假阳性率为 0.18%，精确率为 \(5/6\)，即 83.3%。用同一 K 的误差界在校准集筛选，则在 1,200 条中选 69 条，覆盖率 5.8%，留出精确率为 100%（95% 置信区间为 94.8%–100%），其中自然记录为 61/61。按设置分层合并 600 条自然记录的受试者工作特征曲线下面积（AUROC）为 0.833（轨迹聚类自助法 95% 置信区间 0.776–0.882），各设置从 0.737 到 0.997；这是保留设置内排序的分层合并值，五个设置各自的 AUROC 算术平均属于另一统计量。设置仅有 2–3 个自然负例时区间更宽，故原文把合并值作为主总结。

#### 经验 Fisher 与模型 Fisher 的核对

机制审计还需确认所用 Fisher 的失配来源；下表比较经验 Fisher 与无偏蒙特卡洛模型 Fisher 对实际教师强制 KL 的恢复。

| Model & Dir. | ¯T | ¯pgold | Act/Emp (α=0.05) | Act/Model (α=0.05) | Muon-SVD Act/Model (α=0.15) | Model Sign |
| --- | --- | --- | --- | --- | --- | --- |
| Omni-3B (V→A, nheld=48) | 10.9 | 0.937 | 16.8–21.9× | 1.01–1.32× | 4.35×10−5 / 4.42×10−5 (0.98×) | 15/15 (57.3×) |
| Omni-3B (A→V, nheld=48) | 3.8 | 0.676 | 1.9–4.2× | 0.85–1.11× | 1.93×10−4 / 2.14×10−4 (0.90×) | 15/15 (41.7×) |
| Omni-7B (V→A, nheld=36) | 10.6 | 0.918 | 12.9–54.0× | 0.91–1.41× | 5.62×10−6 / 5.61×10−6 (1.00×) | 15/15 (6.6×) |

表内三行分别对应 Omni-3B 的 V→A、A→V 与 Omni-7B 的 V→A，留出样本数分别为 48、48、36；\(\bar T\) 与 \(\bar p_{\mathrm{gold}}\) 是原文列出的序列长度与金标概率统计量。实际/经验比在三行分别为 16.8–21.9×、1.9–4.2×、12.9–54.0×，模型 Fisher 在 \(K=4\) 个蒙特卡洛抽样、\(\alpha=0.05\) 下恢复到 0.85×–1.41×，并在 45/45 项保持符号一致；Muon/Polar-SVD 在 \(\alpha=0.15\) 下的实际/模型比也接近 1。这说明经验失配主要来自序列均值口径与高置信分布的方差，受保护曲率方向另有实际作用。

#### 端到端双向扫描的收益

端到端双向扫描真正更新权重。Qwen2.5-Omni-3B 与 7B 全程 FP32，使用统一二维共享主干、梯度范数裁剪阈值 1.0、\(N=80\) 个评测样本和 3 个随机种子；EuroSAT 方向为 V→A，即目标视觉、保护干净 LibriSpeech ASR 与 MMLU，训练 55 步；Noisy LibriSpeech 方向为 A→V，即目标音频、保护 ChartQA 与 MMLU，信噪比为 2 dB，训练与评测按说话人集合切分，3B 为 45 步、7B 为 55 步。这里的按说话人切分用于阻断同一说话人跨划分；说话人分离则指逐时刻标注发言人，属于另一任务。

比较对象包括原始 AdamW、保留同样门值边缘分布的坐标打乱对照、Diag-Fisher AdamW、单独 Muon-NS5 与 Muon+SpecTR；Momentum SGD 在很小位移就发散，图中从对数轴省略。

![原论文 Figure 3：Bidirectional LR sweeps on Qwen2.5-Omni-3B (true FP32, unified 2D trunk, 3 seeds, N=80, mean ± std).](/audio-research-portal/images/papers/2612.39713/figure-2-e9cb45bfa07f2111.png)

*论文图 2：Qwen2.5-Omni-3B 双向学习率扫描：目标指标、受保护 KL 与位移平方归一化降幅（原论文 Figure 3）。*

子图 (a) 显示 EuroSAT 扫描中，各方法在约 60%–70% 目标准确率附近比较音频 KL，SGD 因发散省略；Diag-Fisher 与 AdamW 族总体位于较高准确率、较低 KL 的区域，领先关系随档位变化。子图 (b) 显示 Noisy-ASR 扫描中 WER 与视觉 KL 同时变化，受保护视觉 KL 越小越靠左，WER 越低越靠下，保护改善与目标收益总体同向：视觉 KL 与 WER 均越低越好，图中各系列总体从左下（低 KL、低 WER）延伸至右上（高 KL、高 WER），并非取舍关系。。子图 (c) 把 6 个任务–学习率单元的 KL 除以位移平方 \(D_T^2\)，两类干预的柱都高于 1。

图注同时给出了位移平方归一化降幅与离散目标胜负计数。下表据此列出 Qwen2.5-Omni-3B 6 个任务–学习率单元中的两类比较，图中曲线位置用于读取变化趋势，表内数值用于核对精确倍数与胜负计数；降幅均按位移平方归一化，计数对应同一批 3 种子评测。

| 比较对象 | 条件 | 原文报告 |
| --- | --- | --- |
| Diag-Fisher 对坐标打乱 Diag-Fisher 对照 | Qwen2.5-Omni-3B 全部 6 个任务–学习率单元 | 位移平方归一化 KL 降幅 2.40×–3.10× |
| Muon+SpecTR 对 Muon-NS5 | 同上 | 位移平方归一化 KL 降幅 1.19×–1.79× |
| 离散目标指标 | 同上 | 收益分化，5 胜/9 平/4 负 |

该表说明，在 3B 6 个任务–学习率单元里，Diag-Fisher 相对其坐标打乱对照的位移平方归一化 KL 降幅为 2.40×–3.10×，Muon+SpecTR 相对单独 Muon-NS5 为 1.19×–1.79×，后者的离散目标为 5 胜、9 平、4 负，收益呈分化。降幅是同一位移下受保护 KL 的比值，目标准确率或 WER 的改善比例另由离散指标列呈报。

把 3B 和 7B 共 36 个双向运行合并，Diag-Fisher 对坐标打乱对照为 27 胜、4 平、5 负，对原始 AdamW 为 25 胜、1 平、10 负；Muon+SpecTR 对单独 Muon-NS5 只有 10 胜、20 平、6 负，3B 为 5 胜、9 平、4 负。7B 上 Diag-Fisher 对坐标打乱对照的 KL 除位移平方降幅在 EuroSAT 为 4.17×–6.68×、在 Noisy-ASR 为 3.55×–4.02×，相应离散计数为 15 胜、2 平、1 负；秩 4 的 Muon+SpecTR 分别把 KL 降低 1.32×–1.94× 和 1.11×–1.23×，离散收益仍呈分化。

步骤匹配的外部代理在 3B EuroSAT 上给出复杂权衡：Diag-Fisher 比逐层秩 8 的 OGD 代理在 KL 除位移平方上低 6.41×–24.3×，比秩 8 的 Adam-NSCL 代理低 2.41×–3.02×，比 \(\lambda=1\) 的 EWC 低 1.06×–2.35×，其中最高学习率一格的相对区间为 0.96×–1.18×，跨过 1；目标准确率上 Diag-Fisher 在低、中学习率比 EWC 高 4.5–7.0 个百分点，在最高学习率却为 60.8%，低于 EWC 的 67.1% 与 Adam-NSCL 的 65.8%。180 步时 EuroSAT 收益仍在，过度训练的 Noisy-ASR 上 Muon+SpecTR 相对 Muon 的区间为 0.95×–1.12×，且仅 1/3 种子改善；Diag-Fisher 仍把 WER 维持在 0.170，而对照为 0.716–0.885。

### 秩控制、支撑外映射与停止符干预的隔离

#### 秩截断与支撑外映射分歧

局部算子审计在 FP64 Gram 代数下把四项误差与 3×3 优化器移植分开，所有比较采用独立 EMA 轨迹；审计取 \(\alpha=0.15\)、\(\lambda=0.05\)、\(r=16\)，训练与测试行数均满足 \(m_{tr}=m_{te}=48>r_{max}=32\)。下面精简表保留秩 16 映射、支撑外映射和 NS-5/Polar 对照。

| Setting (rFc) | r=16 Hard / Soft F16 / WB16 RR F16 / WB16 KL | Off-Support r=16 B 1∗ 6 / B˜1︁ 6 RR | NS-5 / SVD KL pm / raw / asp |
| --- | --- | --- | --- |
| Omni-3B V→A (96) Omni-3B A→V (96) Omni-7B A→V (64) LLaVA-1.5-7B V→T (64) | -45.0 / -44.7% 2.11×10−6 / 2.11×10−6 +2.3 / +2.3% 2.84×10−5 / 2.84×10−5 +17.0 / +16.9% 1.82×10−5 / 1.82×10−5 +32.1 / +32.1% 7.99×10−6 / 7.99×10−6 | +27.9 / -2.3% +58.8 / +63.3% +14.7 / +22.6% +27.1 / +58.6% | 4.23 / 1.67 / 0.87× 5.27 / 2.23 / 1.38× 4.23 / 2.36 / 1.86× 9.71 / 6.95 / 6.25× |

所选列按 4 个设置依次为 Omni-3B 的 V→A、Omni-3B 的 A→V、Omni-7B 的 A→V、LLaVA 的 V→T。在秩 16 下，Fisher16 与 WB16 的留出风险变化很接近，差别在约 0.23% 以内，等秩时平滑与硬截断的差异较小，主因位于子空间与映射失配；支撑外两列中，伪逆 \(B_{16}^*\) 与 Fisher 延拓在训练更新上的差小于 \(10^{-15}\)，留出风险变化在 Omni-3B 的 V→A 分别为 +27.9% 与 −2.3%，在 LLaVA 分别为 +27.1% 与 +58.6%，显示 \(C_{tr}\) 奇异时支撑外映射存在多种同样贴合训练更新的解。右列给出匹配每矩阵能量的 NS-5/Polar-SVD KL 比，4 个设置依次为 4.23×、5.27×、4.23×、9.71×；从 \(q=0\) 恒等式外推到 NS-5 时，需要独立核对这一比值。

四项误差审计显示，秩 16 失配中秩尾项在 0.23% 以内，子空间误差与映射失配合计超过 99%；True-K16 在 4/4 设置、29/32 探针上优于 Fisher16、WB16 与 FCF16。附录表 8 还报告：满支撑时硬投影给出更低的纯 KL，Woodbury 把单步失真降低 12%–70%，评价重点落在纯 KL 或失真预算时会导向相异的优先项。3×3 校准到目标优化器移植中，True-K 在 33/36 格胜出；Omni-3B 的 V→A、AdamW 到 AdamW 格中，FCF 的风险降幅为 −24.0%，True-K 为 −30.5%。

#### 停止符干预的因果范围

停止符实验通过把 EOS 位置纳入或移出校准，考察同一共享主干的停止边界随校准构成如何变化。该实验在 Qwen2.5-Omni-3B 上更新完整 1D+2D 主干并训练 90 步，用 3 个随机种子比较普通 AdamW、随机秩 8、内容单项、EOS 单项与联合校准，金标停止概率和停止对数几率间隔在训练分布上测量。

![原论文 Figure 4：3-seed 90-step full-trunk EOS intervention and 5-seed auxiliary CIs.](/audio-research-portal/images/papers/2612.39713/figure-3-0775aea81787eba0.png)

*论文图 3：停止符专项干预：教师强制停止概率、步 90 对数几率间隔与文本 KL 差异置信区间（原论文 Figure 4）。*

子图 (a) 中，冻结 \(\theta_0\) 的金标 EOS 概率为 0.748；步 90 时普通 AdamW、随机秩 8 对照和内容单项校准分别降到 0.146、0.139 与 0.101，EOS 单项校准与联合校准仍为约 0.565 和 0.555。子图 (b) 在匹配位移 \(D_T\approx3.89\) 下，EOS 单项校准的停止对数几率间隔为 +0.58，联合校准为 +0.48，二者保持正值；普通 AdamW、随机对照与内容单项校准分别为 −2.03、−2.12、−3.02；冻结值为 +1.33。子图 (c) 用 5 个随机种子按评估样本聚类给出文本 KL 相对 AdamW 的配对 95% 置信区间，低学习率 AdamW、Diag-Fisher 与两类 Muon 位于零左侧较远处，Post-Subspace 与 Spectral-TR 更靠近零，各方法显著性存在强弱差异。

3 个种子的停止符干预共 18 个终点，其中 17 个达到 0% 截断；内容单项校准第 3 个种子出现 2.5%（2/80）截断，36 步处 WER 为 0.0547（5.47%），72 步处 WER 为 0.1107（11.07%），插入错误从 28 增到 73。这个协议里，普通 AdamW 的自由解码行为保持稳定，与早期单种子探针的失控截断形成对照；证据支持教师强制停止边界可被因果控制，自由解码层面的普适效果可由后续实验进一步检验。

对照实验也界定了结论的外推范围。高学习率 PathVQA 二分类出现类别塌缩时，坐标打乱门控匹配甚至超过对齐门控，说明优化塌缩后对角门控退化为标量收缩。单种子 90 步在线子空间刷新反事实中，同池刷新保留约 0.80 的方向重叠，新池刷新降到约 0.10–0.11；静态与刷新 4 个实验臂的 WER 均为 0.024（2.4%），AdamW 的 WER 为 1.42（142%），提示有限样本校准方差贡献了大部分方向漂移。

### 适用边界、复现前提与训练开销

#### 理论边界与证据强度

理论上，固定秩定理适用于固定线性映射的局部 2 次风险；单个样本的 KL 排序需要额外验证，硬预算下的对偶间隙需另作分析；\(C_X\) 奇异时，支撑外延拓对应多个可行解。同一 K 的符号界在 K 从校准换到留出时还要加划分差，非对角项也让零阈值自然负例召回只有 14.3%。精确 Polar-SVD 与 5 步 Newton–Schulz 的差距提示，理论量须由实际优化器审计补足。

证据强度受具体条件约束。端到端 3B、7B 扫描通常只有 3 个种子、80 个评测样本，区间以已观测种子为条件，多重比较校正留待另行处理；Qwen2.5-VL 等跨架构扩展只有 2 个种子设置，LLaVA 与 VL 的模态覆盖限于视觉与文本。所有 KL 是教师强制量，WER 和分类准确率来自自由解码，EOS 概率来自金标位置，三者服务 3 种问题。论文的研究对象集中于监督后训练；生成式扩散、RLHF/GRPO、真实流式语音部署、音频采样率或帧率层面的实现、检索模块与跨模态特征融合模块属于其他研究范围。

#### 训练开销与复现条件

工程复现需要把算法收益和训练成本一起看。下表只取原材料中随耗时同列的 4 种训练配置，列出每步耗时、稳定峰值显存以及相对 AdamW 或单独 Muon 的增量，便于把速度、显存与校准开销合并比较；这些数据来自独立 CUDA 进程基准，单位与实验条件保持一致。

| 配置 | 原文报告耗时 | 同列显存 | 备注 |
| --- | --- | --- | --- |
| 原始 AdamW | 813 ms/步 | 59.2 GiB | 基线 |
| Diag-Fisher AdamW | 845 ms/步 | 80.1 GiB | 相对增加 +4.0%，另有一次校准 11.0 秒 |
| Muon-NS5 | 3,120 ms/步 | 41.1 GiB | — |
| 使用 r=8 的 Muon+SpecTR，参数驻留 GPU | 3,348 ms/步 | 134.8 GiB | 相对单独 Muon 增加 +7.3% |

表内显示，Diag-Fisher 相比原始 AdamW 每步耗时增加约 4.0%，显存从 59.2 GiB 升到 80.1 GiB，并另付 11.0 秒一次性校准；Muon-NS5 总步耗时约为 AdamW 的 3.84×，显存为 41.1 GiB，而 GPU 驻留的 Muon+SpecTR 把总耗时再提高约 7.3% 并升到 134.8 GiB。该基准在 1×NVIDIA B200 独立 CUDA 进程、全程 FP32、每臂 3 次重复×18 个计时步×4 个微批下测得；把张量放到 CPU 可在显存和延迟之间交换。原文的指标范围止于训练耗时与显存，推理实时因子（RTF）或服务首包延迟留白。

复现状态要分开看代码、权重与数据。材料中出现了 EuroSAT、LibriSpeech、ChartQA 等实验数据集名称；作者代码仓库、模型权重下载与打包数据的确认归属和链接在现有来源记录中留白，需要另行核实。可复现的关键配置至少包括全程 FP32、EMA 重置、校准与留出样本数、阻尼参数与秩上限、门控归一化方式和停止符掩码。

工程选择上，\(\Delta R_{\mathrm{diag}}\) 更适合作为连续排序诊断；零阈值分类与实际 NS-5 预测需要各自验证。校准保护曲率时应把 EOS 位置纳入，因为限制 EOS 会改变停止边界。单步 KL 与失真预算也要分开：满支撑硬投影追求更低受保护 KL，平滑 Fisher/Woodbury 收缩减少失真；Diag-Fisher 在多数打乱或基线比较改善目标，却在最高学习率 EuroSAT 与 EWC、Adam-NSCL 有准确率代价，Muon+SpecTR 的离散收益有限且在过长训练中出现饱和。

对语音与音频方向读者，可用结论是共享多模态主干的后训练需要把实际优化器的更新二阶矩纳入，与梯度夹角和受保护子空间秩 1 起检查，并把教师强制 KL、自由解码 WER、停止行为与训练成本分别报告。流式低延迟语音、码率受限音频或真实音乐生成场景的验证留待后续实验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧率或步长、码率、前瞻延迟与 RTF；只使用 LibriSpeech 干净语音和信噪比为 2 dB 的 Noisy LibriSpeech。训练与评测按说话人集合切分，用来避免同一说话人跨划分，并非逐时刻标注谁在说话的说话人分离任务；自由解码下统计 WER。
- **训练与评测数据**：Qwen2.5-Omni-3B/7B 的双向监督后训练：EuroSAT 视觉→音频，保护干净 LibriSpeech 自动语音识别与 MMLU；Noisy LibriSpeech 音频→视觉，保护 ChartQA 与 MMLU。另有 ChartQA 停止符干预。机制审计还覆盖 LLaVA-1.5-7B 与 Qwen2.5-VL-7B；常见评测规模为 80 个样本、3 个随机种子，更多训练语料细节未披露。
- **算力与训练耗时**：延迟与显存基准在 1×NVIDIA B200 上以独立 CUDA 进程运行，全程 FP32，每臂 3 次重复×18 个计时步×4 个微批；主双向扫描的完整硬件配置原文未逐一披露。
- **核心超参数与配置**：机制审计使用阻尼参数 0.05、秩上限 16、扰动半径 0.15、训练与测试矩阵行数均为 48、校准 64 条、留出 48 条（经验 Fisher 核对表的 Omni-7B V→A 行为例外，nheld=36 条），并设 5 步 Newton–Schulz 与精确 Polar-SVD 对照。端到端使用统一二维共享主干、梯度范数裁剪阈值 1.0 和三档学习率；3B EuroSAT 三档为 0.000002、0.000005、0.000009，停止符干预为 0.000008。Diag-Fisher 用子采样中位数归一化门控，Muon+SpecTR 用逐层奇异值分解；采样温度及更多优化器超参数未披露。
- **推理速度与部署开销**：原文未报告推理 RTF、首包延迟或生成吞吐；报告的是训练每步耗时与显存：原始 AdamW 为 813 ms/step、59.2 GiB，Diag-Fisher 为 845 ms、80.1 GiB，Muon-NS5 为 3,120 ms、41.1 GiB，GPU 驻留 Muon+SpecTR 为 3,348 ms、134.8 GiB。
- **开源产物与协议状态**：原文材料没有给出可确认归属的作者代码、模型权重或打包数据下载链接；开源状态未知，不能把论文方法视为已有公开实现或可直接运行的系统。
- **附录与补充材料要点**：附录给出定理证明、随机几何与匹配内容对照、全程 FP32 与 FP64 累积的精度检查、PathVQA 高学习率负对照、蒙特卡洛模型 Fisher 随抽样数的方差扫描、跨优化器移植表及完整消融；所给材料未见独立软件使用文档。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.39713v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将保护曲率与优化器更新二阶矩合为有效干扰算子，并给出秩受限最优映射、四项误差分解及连续谱展平诊断恒等式。

- 核心优势：在五个模型—方向设置的 600 个自然更新上报告分层 AUROC 0.833 及 95% 置信区间 0.776 至 0.882，并配套逐设置与留一设置分析。

- 核心优势：端到端以打乱门控保持同边缘分布作对照，Diag-Fisher 在 36 次运行中 27 胜 4 平 5 负并降低 KL 2.40 至 6.68 倍，同时给出单块 B200 延迟和显存实测。

- 主要短板：零阈值自然负例仅召回 14.3%（5/35），且 29/35 个自然负例被非对角项翻转，说明对角诊断不能作为安全判据。

- 主要短板：机制审计仅覆盖 15 个二维投影和部分参数，端到端固定 80 条样本、多为 3 种子且部分区间未校正多重比较，外部持续学习基线容量与实现预算也不完全一致。

- 主要短板：正文与附录对经验 Fisher 低估范围为 13 至 54 倍与 21 至 57 倍，对 Muon-NS5/Polar-SVD 原始差距为 1.66 至 6.96 倍与 1.67 至 6.95 倍，存在表文字面不一致。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
