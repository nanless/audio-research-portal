---
title: "DIAL: Diffusion Post-Training for Inference-Time Adjustable Alignment by Reward Importance and Strength"
date: 2026-12-02
draft: false
tags: [视频到声音生成, 强化学习, 扩散模型, 音视频]
categories: [论文速递]
description: "针对固定权重与固定特化难以适应用户偏好的问题，本文提出以奖励权重与偏离强度为条件的单模型在线微调方法，满强度下与专用多奖励方法相当，代价是大强度超出理论一阶范围且依赖自动评价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01075"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双控制扩散微调：权重与强度在推理时可调"
paper_digest_original_title: "DIAL: Diffusion Post-Training for Inference-Time Adjustable Alignment by Reward Importance and Strength"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01075v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01075v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01075v1.pdf"
paper_digest_primary_task: "视频到声音生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对固定权重与固定特化难以适应用户偏好的问题，本文提出以奖励权重与偏离强度为条件的单模型在线微调方法，满强度下与专用多奖励方法相当，代价是大强度超出理论一阶范围且依赖自动评价。"
paper_digest_reader_sections: [{"heading":"固定权重与固定强度为何难以满足真实偏好","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单模型如何同时装入奖励权重与偏离强度","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结奖励尺度与参照锚点如何锁定收敛位置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"条件采样与损失加权如何覆盖整个控制空间","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"满强度对齐与连续强度调节的证据与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"一阶近似与单种子自动评测划定的适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sony Group Corporation"],"name":"Masato Ishii"},{"affiliations":["Sony Group Corporation"],"name":"Akio Hayakawa"},{"affiliations":["Sony Group Corporation"],"name":"Takashi Shibuya"},{"affiliations":["Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "da0bd4a163e315489fc541128522f4a7bb9cdb054a640ec9999a53a57708f377"
paper_digest_sidecars: {"citation.bib":{"sha256":"fc134560ab548e1b7007d1e69afc7544ad9798b00ad89ae35e66060155d19289","url":"/audio-research-portal/client/papers/2026-12-02/2612-01075/citation.bib"},"citation.json":{"sha256":"19b2380b33d9d61aa3c106ca4b4fafa5ec72b498a22b8f5d67fe48e19d411c0b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01075/citation.json"},"citation.ris":{"sha256":"a3b2090e1cd96211bac9902a4570c7fe4a95dee5351cddb314da740dd1f27f7b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01075/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e0feea19b36de4a65a6dbe925ce4d40f3acef93fe3911f2d79c3e3c349aa5786","url":"/audio-research-portal/client/papers/2026-12-02/2612-01075/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9542e3ac096fce1c7817fc4a2dee52237507f3542624ca7c7da735e2747c185c"
paper_digest_api_reader_plan_sha256: "92acce765047a9b164afaa72e3b2c5057db203d6f738de7d707cd6637c7685d3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fa36879388a324d334d74e33bb1f6909af36926efc25f21bb67d63796ac45769"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "318f5f877b2c0b4d023bef18ef2d49d40ada0b547a8b8e937e948dd8a463a570"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f3e0f4bd5143a719e7c259dd2c4b20c3672d28f384c18c8b75ffd1e791980c8"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4fcd4d81110c7df58acf84073b54db05faaf10fb6baa1a0d365754483eb3c714"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 双控制扩散微调：权重与强度在推理时可调

> 英文题目：*[DIAL: Diffusion Post-Training for Inference-Time Adjustable Alignment by Reward Importance and Strength](https://arxiv.org/abs/2612.01075v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.2/10 | 技术严谨 8.0/10 | 实验充分 6.2/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Masato Ishii：Sony Group Corporation
- Akio Hayakawa：Sony Group Corporation
- Takashi Shibuya：Sony Group Corporation
- Yuki Mitsufuji：Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 文本到图像任务输入为自然语言提示，输出为 512 × 512 图像，视频到声音任务输入为视频片段，输出为 8 秒 44.1 kHz 音频，目标是在多个冲突奖励之间按用户意图折中并控制偏离预训练模型的程度。现有奖励微调把权重与特化程度固定在训练阶段，更换折中需要重新训练，而权重插值与模型混合需为每个奖励单独微调并在采样每步多次评估网络。根本困难在于归一化依赖被训练策略导致有效强度漂移，以及在线更新无锚定时强度只改变收敛速度而不改变收敛点，因而无法用单一模型在推理时同时调节方向与距离。

**核心思路与方法架构：** 与最接近的 ParetoSlider 基线相比，DIAL 保留在线对比框架，新增强度输入并冻结奖励尺度与增加指向预训练模型的锚定项，使每组控制值对应不同平稳策略。沿一条具体样本追踪，文本提示与控制对 z = (a, γ¯) 先经旧策略生成一组 rollout 样本，其中 a 位于单纯形并定义加权奖励 r_a，γ¯ 在 0 到 1 之间并经 γ = γ_max γ¯ 映射为实际强度。再对同组样本计算组内均值并除以训练前由预训练模型估计并冻结的尺度 Z_c(a) 得到规范化奖励，损失同时回归旧速度场经奖励线性偏移后的目标与预训练速度场 v_ref，旧策略经指数滑动平均更新。条件通过正弦嵌入加多层感知机注入时间步嵌入并经自适应层归一化调制主干，叠加零初始化 LoRA 增量使初始时刻还原为预训练模型，推理时用户选定 a 与 γ¯ 后用任意求解器单次网络评估每步生成。理想目标为奖励倾斜分布且小强度下该分布满足平稳条件的一阶近似。

**关键实验与核心代价：** 在 200 个测试提示的光生端 γ¯ = 1 时，UnifiedReward（图像质量，越高越好 ↑）上 DIAL 为 2.81，高于 ParetoSlider 的 2.63；在同组提示的素描端，训练素描奖励上 DIAL 为 0.722，高于 ParetoSlider 的 0.682，但外部 InternVL3 素描分上 DIAL 为 0.732，低于 ParetoSlider 的 0.756。在 2048 个验证片段的语义端，MS-CLAP（音频文本对齐度，越高越好 ↑）上 DIAL 为 0.393，低于 ParetoSlider 的 0.426，而 SparseSync 零偏移概率上 DIAL 为 0.311，高于 ParetoSlider 的 0.231。消融显示无锚定时低强度已接近满强度且 γ¯ = 0 偏离参考，组内归一化使小强度响应过强，证实冻结尺度与锚定必要。推理每步单次评估，文本到图像训练约 42 个 H100 GPU 小时，视频到声音约 82 个小时，均与单次 ParetoSlider 相当。

**适用边界与深读导览：** 结论在满强度附近与外部评估下成立，一阶刻画仅覆盖 γ¯ 较小范围，更大强度单调性为经验观察且响应在 γ¯ = 0.5 前饱和，γ¯ = 0 未完全还原参考，单种子与 K = 2 为主且自动评估器与训练奖励同族。生成配乐可增删事件且高分不代表更忠实，需按披露要求标注生成，理论推导可查附录 F，强度路径与三奖励扩展可查附录 D，玩具验证可查附录 E。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定权重与固定强度为何难以满足真实偏好

奖励微调已成为扩散模型与流动模型构建流程中的常见步骤。现有做法常把多个奖励按训练时固定的权重合并，并把偏离预训练模型的程度固定下来。然而在真实使用中，这两项都是随用户与提示变化的偏好。写实与素描风格相互冲突，语义匹配与时间对齐也难以兼顾。过度偏向有缺陷的奖励还会引发过度优化。每次改变选择都重新训练，成本难以接受。已有推理时组合需要多个专用模型或每步多次评估，单模型同时控制两者的理论依据仍然缺失。两域均用 2 个冲突奖励，另有 3 奖励动漫扩展可供对照。

为对比不同路线的控制能力与计算代价，下表整理原文 Table 1 的完整内容。行覆盖单设置微调、权重合并、扩散混合、偏好滑动条与本文方法，列对比微调模型数量、是否支持测试时选择奖励权重与强度，以及每采样步的网络评估次数。其中扩散混合的强度指其权重系数。该表是理解后文单模型单次评估价值的起点。单设置方法每种偏好都需单独训练，合并类方法需在测试时重新组合权重。

| Method | Fine-tuned models | Importance at test | Strength at test | NFEs per step |
| --- | --- | --- | --- | --- |
| Single-reward fine-tuning | 1 per setting | ✗ | ✗ | 1 |
| Rewarded Soups [54] | K | ✓ | ✗ | 1† |
| Diffusion Blend [8] | K | ✓ | ✓ | K+1 |
| ParetoSlider [23] | 1 | ✓ | ✗ | 1 |
| DIAL (ours) | 1 | ✓ | ✓ | 1 |
| †after re-merging the weights for each 𝐚. |  |  |  |  |

从表中可见，仅本文方法用 1 个微调模型同时支持测试时选择权重与强度，且每步仅需 1 次网络评估。权重合并与扩散混合各需 K 个专用模型，后者在双控制时每步需 K 加 1 次评估。偏好滑动条虽为单模型单次评估，但不支持强度选择。其中 K 为奖励个数，单次评估的节省在多奖励时更为明显。为直观感受双控制的预期效果，下图展示同一模型在写实到素描之间随两轴变化的采样网格，可对照后文流程理解。

![原论文 Figure 1：Samples of a single DIAL model.](/audio-research-portal/images/papers/2612.01075/figure-20-8673523653d47fdb.png)

*论文图 20：单模型在写实到素描之间的双轴采样网格，行列分别对应强度与权重（原论文 Figure 1）。*

该网格左右两组分别对应红谷仓与企鹅玩偶两个测试提示，列为奖励权重 \(a_{2}\) 从 0 到 1，行为强度从 0 到 1。顶行接近预训练模型，各列差异很小。随强度增大，同一列逐渐向目标风格偏移，底行在素描端呈现清晰铅笔线条，在写实端保持彩色照片质感。输入方面，文本到图像以提示为条件，视频到音频以视频与类别标签为条件。输出分别为 512×512 图像与 8 秒音频。控制变量为单纯形上的权重与 0 到 1 的强度，推理时自由选择。

### 单模型如何同时装入奖励权重与偏离强度

本文目标是学习一个以权重与强度为条件的速度模型。权重 \(a\) 位于单纯形上，加权奖励记为 \(r_{a}\)。强度 \(\bar{\gamma}\) 在 0 到 1 之间取值，0 对应参考模型，1 为训练固定的最强特化。参考分布记为 \(\pi_{\mathrm{ref}}\)，逆温度记为 \(\tau\)，条件记为 \(c\)。理想解是下式定义的奖励倾斜分布族，它在奖励期望与偏离参考之间实现最优权衡，为后文平稳分析提供目标。该设计把用户偏好显式参数化，避免为每种偏好重新训练。

\[\pi_{\mathbf{a}}^{\tau}(x_{0}\mid c)\propto\pi_{\mathrm{ref}}(x_{0}\mid c)\exp\!\big(\tau\,r_{\mathbf{a}}(x_{0},c)\big),\quad\tau\propto\bar{\gamma},\]

该式的统计直觉是指数倾斜，参考分布乘以加权奖励的指数因子后重归一化。由吉布斯变分原理，该族是带相对熵惩罚的奖励最大化解，惩罚权重为逆温度倒数。\(\tau\) 为 0 时退化为参考分布。\(\tau\) 增大时，分布向高奖励区域集中，奖励期望与相对熵同时增大，且在固定偏离下无法同时改进所有奖励。训练的平稳条件在一阶上逼近该族，强度通过 \(\tau\) 线性调节偏离，权重选择倾斜方向。下图展示训练流程与平稳策略的几何含义，可对照三处改动理解整体结构。

![原论文 Figure 2：Overview of DIAL. (a) Training. Gray parts follow DiffusionNFT (Sec.](/audio-research-portal/images/papers/2612.01075/figure-1-8f1bb84d64889385.png)

*论文图 1：训练流程与平稳策略示意，蓝色编号标出三处改动与等偏离椭圆（原论文 Figure 2）。*

左图灰色部分沿用已有在线强化流程，蓝色编号标出三处改动，控制经采样组与奖励归一化进入损失，参考模型的协方差仅估计一次，锚点项拉回参考。右图以高斯参考与线性奖励示意，\(a\) 选择移动方向，\(\bar{\gamma}\) 选择与参考的相对熵，虚线椭圆为等偏离线，零强度回到参考。与最近基线相比，本文保留在线对比结构，替换组内归一化为冻结尺度并新增锚点。信号方面，图像为 512×512，音频为 44.1 kHz 的 8 秒声轨，骨干均加 32 阶 LoRA 适配。适配器把正弦嵌入经多层感知机加到时间嵌入，经层归一化调制骨干，交互项在零强度或零权重时消失。

### 冻结奖励尺度与参照锚点如何锁定收敛位置

为让零强度有定义并让强度决定收敛点，损失需同时处理残差回归与参考约束。记 \(\delta_{\theta}^{z}\) 为当前模型与旧策略的速度残差，\(\delta^{z}\) 为采样速度与旧策略之差。\(\gamma_{\max}\) 为最大强度，\(\tilde{r}_{a}\) 为中心化裁剪后的归一化奖励，\(\kappa\) 为锚点权重，\(\omega\) 为强度加权。单样本损失如下式所示，锚点在同一噪声点上评估，旧策略与参考均不计算梯度。裁剪保持概率在 0 到 1 之间，两域裁剪率分别为 4.6% 与 2.4%，阈值取 2 倍参考标准差。

\[\ell=\omega(\bar{\gamma})\big[\|\delta_{\theta}^{z}-\gamma_{\max}\bar{\gamma}(2\tilde{r}_{\mathbf{a}}{-}1)\delta^{z}\|^{2}+\kappa\|v_{\theta}-v^{\mathrm{ref}}\|^{2}\big],\]

该损失把模型向旧速度移动一步，步长与归一化奖励线性相关，同时以 \(\kappa\) 拉回冻结参考。\(\omega\) 按强度倒数加权，使不同强度的梯度量级一致，且不改变最优点。\(\bar{\gamma}\) 为 0 时奖励项消失，仅剩锚点，模型被约束在参考附近。实现用自归一化回归并设下界，避免零强度处的相干回拉主导自适应优化。在无限数据与容量下逐点最小化，可得带锚点的最优更新，进而得到在线迭代的平稳条件，如下式所示。

\[v^{\infty}(\cdot;z)=v^{\mathrm{ref}}+\frac{2\gamma}{\kappa}\tilde{\Delta}^{z,\infty}=v^{\mathrm{ref}}+\frac{\gamma}{\kappa Z_{c}(\mathbf{a})}\sum_{i=1}^{K}a_{i}\Delta_{i}^{z,\infty},\]

平稳式的统计含义是旧策略与新策略一致时的自洽速度场。强度通过比值 \(\gamma / \kappa\) 进入，\(\bar{\gamma}\) 为 0 时对任意权重都回到参考速度。有效强度为 \(\gamma / Z_{c}\)，其中分母为冻结尺度，与训练中的策略无关。若改用组内标准差，分母随特化缩小而形成正反馈，平稳温度将依赖收敛后的策略本身。该性质对自归一化损失仍成立，仅后验需按残差倒数重加权。逐轮更新因此不再漂移，强度真正设定收敛位置而非收敛速度，权重则设定更新方向。

### 条件采样与损失加权如何覆盖整个控制空间

训练需覆盖权重单纯形与强度区间，并让同一强度在不同权重下含义一致。记 \(S\) 为满强度增益，\(s_{c}\) 为参考下加权奖励的标准差，下限为 \(s_{\min}\)，裁剪宽度为 \(\zeta\)。冻结尺度取 \(\zeta\) 乘以标准差与下限的最大值。协方差在 128 个提示或视频上平均，避免逐提示估计噪声。归一化增益满足下式，高于下限时与提示无关的统一刻度成立，为选择锚点权重提供依据。独热向量标识单个奖励方向，狄利克雷混合覆盖单纯形内部。

\[\tau(z,c)\operatorname{std}_{\pi_{\mathrm{ref}}}(r_{\mathbf{a}})=S\bar{\gamma}\quad\text{if }s_{c}(\mathbf{a})\geq s_{\min},\]

该式的含义是逆温度乘以参考标准差等于 \(S\) 乘以归一化强度，即满强度带来约 \(S\) 个参考标准差的一阶奖励增益。对所有权重成立，切换权重时沿等偏离前沿移动。\(S\) 为 50 时一阶区间仅覆盖很小强度，更大强度超出理论小量范围，依赖经验单调性与饱和行为。\(S\) 同时决定每轮向参考收缩的速度，取值需权衡范围与收敛步数，图像约需 73 次更新，平方密度让大强度训练更充分，零强度保留 0.2 概率以锚定参考。

实现上，权重以 0.5 概率取独热向量，否则取狄利克雷采样。强度以 0.2 概率取 0，否则按正比于平方的密度采样。每组 8 个样本，同一提示或视频可含多组，奖励在组内中心化。旧策略按指数滑动平均更新，图像每 12 步更新一次，音频每步更新。参考模型冻结，控制嵌入与 LoRA 零初始化，禁用即回参考。两域均用 32 阶 LoRA，学习率为 3×10−4。图像训练 25 步评估 40 步，音频均为 25 步。推理时任选控制，单步仅需 1 次网络评估，强度还可按采样步调度。

### 满强度对齐与连续强度调节的证据与代价

评测分文本到图像与视频到音频两域。图像在 200 个测试提示上各采 1 张，40 步确定性常微分方程求解，无引导。音频在 2,048 个验证片段上评估，25 步欧拉求解。训练奖励为 PickScore 加素描判断与 LAION CLAP 加同步奖励，主要依据为未参与训练的留出评价。所有方法共享初始噪声，配对比较，95% 区间来自提示或片段上的配对自助。下表为原文 Table 4 在 200 个提示上的端点结果，列出照片端与素描端的训练奖励与留出评价。

| Model | 𝐚=(1,0) (photorealism) Target PickScore | 𝐚=(1,0) (photorealism) Target UR | 𝐚=(1,0) (photorealism) Non-target Sketch | 𝐚=(1,0) (photorealism) Non-target IVL | 𝐚=(0,1) (sketch) Target Sketch | 𝐚=(0,1) (sketch) Target IVL | 𝐚=(0,1) (sketch) Non-target PickScore | 𝐚=(0,1) (sketch) Non-target UR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Reference | 0.776 | 2.55 | 0.131 | 0.168 | 0.131 | 0.168 | 0.776 | 2.55 |
| ParetoSlider | 0.808 | 2.63 | 0.073 | 0.078 | 0.682 | 0.756 | 0.696 | 1.54 |
| DB / RS (λ=1) | 0.799 | 2.66 | 0.090 | 0.141 | 0.694 | 0.749 | 0.693 | 1.55 |
| Ours, γ¯=0.25 | 0.789 | 2.62 | 0.100 | 0.116 | 0.631 | 0.612 | 0.737 | 2.10 |
| Ours, γ¯=0.5 | 0.813 | 2.77 | 0.075 | 0.078 | 0.735 | 0.713 | 0.728 | 2.00 |
| Ours, γ¯=1 | 0.815 | 2.81 | 0.093 | 0.098 | 0.722 | 0.732 | 0.716 | 1.79 |

从端点表可见，满强度模型在照片端 PickScore 达到 0.815，留出整体质量达到 2.81，均高于所列其他方法。素描端训练奖励达到 0.722，高于偏好滑动条的 0.682 与单奖励模型的 0.694，但留出素描分 0.732 低于偏好滑动条的 0.756。中间强度 0.5 的素描训练奖励更高，提示响应在满强度前已接近饱和。下表为原文 Table 7 的内容保持对比，聚焦提示内容这一非目标维度。

| Model | Photo end PickScore | Photo end VQA-c | Sketch end Sketch | Sketch end VQA-c |
| --- | --- | --- | --- | --- |
| Reference | .776 | .764 | .131 | .764 |
| ParetoSlider | .808↓ | .738↓ | .682↓ | .599↓ |
| Single-reward | .799↓ | .769 | .694↓ | .596↓ |
| Ours, γ¯=1 | .815 | .788 | .722 | .664 |

内容表显示，满强度模型在照片端内容分达到 0.788，高于偏好滑动条的 0.738 与单奖励模型的 0.769。在素描端内容分达到 0.664，明显高于偏好滑动条的 0.599 与单奖励模型的 0.596，但低于参考的 0.764。照片端训练奖励与内容同时领先，素描端则以部分内容为代价换取风格。下图为原文 Figure 3 的满强度前沿，横轴为目标的留出评价，纵轴为另一维度的保持，可观察整体权衡形状。

[![原论文 Figure 3：Reward fronts at full strength.](https://arxiv.org/html/2612.01075v1/fig_pareto_main_v74.svg)](https://arxiv.org/html/2612.01075v1/fig_pareto_main_v74.svg)

*论文图 2：满强度奖励前沿，左右分别为留出评价与训练奖励，含引导基线（原论文 Figure 3）。*

前沿分四幅，左两幅为留出评价，右两幅为训练奖励。图像域横轴为整体质量，纵轴为素描风格。音频域横轴为语义匹配，纵轴为同步概率，加号为需 2 次评估的引导基线。满强度前沿在图像域相同素描分处位于基线外侧，在音频域两端更靠近右上。响应多在 0 到 0.5 之间完成，0.5 后趋于饱和。下表为原文 Table 10 在 2,048 个片段上的视频到音频结果，列出训练奖励与留出评价。

| Model | async | CLAP | Sync | MS-CLAP | SpS | Larger CLAP | ImageBind |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Reference | – | 0.294 | −0.739 | 0.329 | 0.183 | 0.204 | 0.310 |
| ParetoSlider | 0 | 0.567 | −0.649 | 0.426 | 0.231 | 0.330 | 0.282 |
|  | 0.5 | 0.517 | −0.431 | 0.399 | 0.324 | 0.309 | 0.311 |
|  | 1 | 0.279 | −0.262 | 0.292 | 0.373 | 0.183 | 0.275 |
| DB / RS | 0 | 0.549 | −0.904 | 0.408 | 0.114 | – | – |
| DB | 0.5 | 0.437 | −0.478 | 0.368 | 0.293 | – | – |
| RS | 0.5 | 0.447 | −0.513 | 0.386 | 0.306 | – | – |
| DB / RS | 1 | 0.264 | −0.277 | 0.302 | 0.386 | – | – |
| Ours, γ¯=1 | 0 | 0.447 | −0.512 | 0.393 | 0.311 | 0.297 | 0.330 |
|  | 0.5 | 0.416 | −0.384 | 0.375 | 0.357 | 0.278 | 0.330 |
|  | 1 | 0.307 | −0.309 | 0.324 | 0.379 | 0.211 | 0.284 |

从音频表可见，语义端本文训练奖励为 0.447，低于偏好滑动条的 0.567，但同步奖励为负 0.512，高于偏好滑动条的负 0.649。同步端本文同步奖励为负 0.309，低于偏好滑动条的负 0.262，但语义留出为 0.324，高于偏好滑动条的 0.292。单奖励模型在各自目标上更高，但另一奖励跌幅更大。两域均无人工听测，结论依赖神经代理评价，留出评价与训练奖励同属视觉语言判断。比较采用共享噪声的配对自助，消融显示无锚点与组内归一化都会让低强度过强。

### 一阶近似与单种子自动评测划定的适用边界

#### 一阶近似的适用边界与大强度行为

从机理上看，一阶表征的成立依赖前向一致与大组数及裁剪不激活等理想条件，定理给出速度场之差为二阶残差。当参考后验下奖励与样本联合为高斯时残差为零，倾斜分布精确满足平稳条件。对于两档切换型二值奖励，三阶混合中心矩较大，展开参数会低估偏离，即使增益仅为一个参考标准差，仍需实测校准。下限 \(s_{\min}\) 只限制逆温度上界，不恢复精度，成功概率接近零或一时预测偏差更大。

图像范围 \(S\) 为 50，音频范围 \(S\) 为 500，一阶区间仅覆盖最小强度，满强度远超该范围。大强度依赖经验单调性，理想化平稳解的加权奖励随强度单调上升并趋于饱和。隐式单步欠冲导致有效温度次线性增长，响应在 0.5 前饱和，继续增大强度不再带来可观增益。欠冲方向可通过参考采样估计检验，对比倾斜族预测与定理二预测两条参考曲线随强度的变化。

零强度在理论上精确回到参考模型，理想迭代以固定因子收缩，任意奖励权重下平稳点均为参考。对共享参数的有限容量训练，实测并未完全回到参考，素描端在零强度留出质量仍低于参考，内容分接近但整体质量分偏低。这说明小强度路径起点已偏离参考，比较小强度优劣时需扣除起点差异，不能把起点差距计为路径斜率差异。单一种子训练也限制了对零强度波动的估计。

倾斜族本身具有明确的权衡含义。固定逆温度时，期望加权奖励随温度上升而增加，偏离参考的散度同步增大，两者增速均由倾斜分布下奖励方差决定。奖励间协方差决定权重微调对各奖励期望的影响，全部权重为正时该族达到奖励与负散度联合意义下的帕累托最优，否则为弱最优。默认尺度下温度依赖权重，沿控制族求导会多出一项温度变化项，但最优性结论不受影响。

#### 锚点与冻结尺度的分工及多奖励扩展

锚点与冻结尺度分工不同。锚点使不同强度对应不同平稳点，无锚点时迭代仅在奖励方向为零处平稳，强度只改变收敛快慢，低强度早早到达满强度水平，训练还会泄漏到零强度。冻结尺度保证有效强度映射在训练全程不变，组内归一化会随策略集中而缩小分母，形成正反馈，平稳温度取决于收敛后自身分布。每奖励单独归一化还会把有效权重推向提升更快的一端，偏离设定权重。

除 3 个奖励动漫扩展外，实验以两个奖励为主，更多奖励需更多采样估计协方差。逐提示估计在冲突组合下方差较小，噪声较大，可用跨提示平均的合并协方差或向其收缩缓解。强度大于 1 或权重超出训练支撑属于外推，在未见提示上的行为取决于条件模型的泛化。条件嵌入在零强度与零权重处按设计消失，但外推区仍无保证，实际使用应将强度限制在 0 到 1 之内，权重限制在单形支撑之内。

条件实现上，正弦嵌入分别编码各权重与强度，交互项使缺席奖励不响应强度，嵌入经多层感知机加入时间嵌入并经归一化层调制主干，低秩分支与输出层零初始化保证初始时刻各控制均回到参考。训练前先用参考采样估计奖励协方差，采样时每组独立抽取条件与控制并生成多个样本，组内中心化消除奖励平移影响，裁剪保持最优概率解释，旧策略经指数滑动平均更新，权重均衡不同强度的梯度规模。

损失加权只改变收敛速度，不改变平稳点，权重须同时乘锚点项，否则平稳点偏移。自归一化形式以分支残差均值作分母，已均衡梯度规模，权重此时均衡损失规模。下限避免零强度附近常数级回拉主导梯度，去除下限会使写实端难离开参考。无加权时小强度采样稀少，难以与满强度区分，低强度早早到达高位，满强度仍能上升但校准已失真。

#### 评价手段复现条件与使用边界

所有评价均为自动打分，无人工听测。留出素描评价与训练奖励出自同类视觉语言判断，逐图相关达 0.81，独立性有限，结果需与内容分与整体质量分联合解读。同步留出虽能区分人工偏移，原声音频在该分类器下得分低于微调模型，高分只代表符合分类器而非超越真实录音。生产质量分高于真实录音时亦需谨慎解读，它只评价技术质量，不比较与真实声音的内容一致性。

二维玩具问题可精确计算倾斜族，条件模型在零强度回到参考，奖励增益与有效温度随强度上升，冻结尺度下两组权重含义一致，组内归一化则有效强度远超设定。强度计划在采样中由小到大提升，可在匹配训练奖励时提高构图多样性，写实端增益约占零到满强度损失的五分之一，音频域内容多样性增益则不显著，说明计划效果与模态及风格切换性质有关。

复现方面，原文未披露代码与权重及数据与演示页面的公开状态，不视为已公开。训练约需 42 个 H100 小时与 82 个 H100 小时，推理单步 1 次评估约 0.69 秒。超参取最大强度 10，裁剪宽度 2，锚点权重 0.1 与 0.01，下限 0.01。评估用 200 个提示与 2,048 个片段，单一种子，区间来自配对自助。组大小为 8，每提示 24 张图像或每视频 24 条轨迹，旧策略按指数滑动平均更新。

选型上，需双控制单次评估时宜用单模型，仅小强度可用缩放适配，强目标仍需多模型多评估并承担内容损失。在相等目标处，单奖励模型在两端可达更高留出目标分，但丢失更多内容或另一奖励。写实端多模型组合在相等训练奖励处可保留更多内容，但每步需多次评估。素描端小强度插值或缩放适配可保留更多质量，但插值需 2 次评估。生成声轨陪伴真实画面时应明确标注为生成内容，避免增删事件被误认为实录，较大强度可能放大奖励模型偏见。

范围选择通过锚点权重实现，最大强度与裁剪宽度固定后，范围 \(S\) 由锚点权重决定。增大范围会按比例增加趋近平稳所需的迭代数，文本图像模型特征迭代数约为 73 次更新，约 18 轮。条件模型趋近平稳的速度与固定控制模型相当，达到九成终值约需 1.0 倍到 1.8 倍迭代数。选择范围时需兼顾覆盖度与训练步数，超出 \(1/S\) 的大强度只具启发意义，必须用奖励随强度单调且过渡随强度变窄等经验特征检验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像 512×512，音频 44.1 kHz 的 8 秒声轨，图像评估 40 步常微分方程求解，音频 25 步欧拉求解，单步 1 次网络评估约 0.69 秒，多评估组合每次增加约 0.6 秒
- **训练与评测数据**：文本到图像沿用 PickScore 提示集，在 200 个测试提示上评估，128 个提示估计奖励协方差，每提示 24 个参考采样，视频到音频在 VGGSound 训练集 179,280 个片段上训练，在 2,048 个验证片段上评估，奖励为写实与素描判断及语义与同步奖励，留出评价用整体质量与风格及内容与同步度量
- **算力与训练耗时**：原文报告文本到图像约 42 个 H100 小时，视频到音频约 82 个 H100 小时，与单次偏好条件训练相当，双单奖励模型约需两倍时长，推理批量 8 时单图约 0.69 秒
- **核心超参数与配置**：最大强度 10，裁剪宽度 2，图像锚点权重 0.1 对应范围 50，音频锚点权重 0.01 对应范围 500，尺度下限 0.01，加权下限 0.1，组大小 8，每提示或视频 24 个采样，32 阶 LoRA，学习率 3×10−4，指数滑动平均 0.85 与 0.9，独热概率 0.5，强度零点概率 0.2
- **推理速度与部署开销**：推理时用户任选权重与强度，单步 1 次网络评估，无需引导，图像约 0.69 秒，权重合并重组约 0.75 秒至 0.81 秒，双评估组合约 1.31 秒，三评估约 1.92 秒，强度可按采样步调度
- **开源产物与协议状态**：原文未披露代码与权重及数据与演示页面的公开状态，未提供可验证的下载与运行说明，不视为已公开
- **附录与补充材料要点**：附录给出多奖励与可控对齐的扩展讨论，前向一致性偏差分析，共享与默认尺度的对比，锚点的路径空间解释，强度范围与收敛速度的耦合，玩具二维问题的倾斜族验证，三奖励动漫扩展，强度调度与多样性增益，以及局限与社会影响说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01075v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结奖励尺度与锚定项使每组控制值对应不同平稳策略并给出倾斜族一阶刻画，设计完整可验证。

- 核心优势：满强度前沿在两域与专用ParetoSlider基线相当且共享初始噪声配对自助给出95%区间，含无锚定与组内归一化直接消融对照。

- 主要短板：两域均无人工主观MOS/CMOS/ABX且仅凭自动代理指标评估，素描外部IVL与语义MS-CLAP均低于基线致感知一致性无法验证。

- 主要短板：一阶刻画仅覆盖γ¯较小范围且响应在0.5前饱和、γ¯=0未完全还原参考，大强度单调性仅为经验观察。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
