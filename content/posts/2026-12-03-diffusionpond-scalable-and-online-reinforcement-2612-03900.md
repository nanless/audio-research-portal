---
title: "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models"
date: 2026-12-03
draft: false
tags: [视频生成, 音视频生成, 强化学习, 扩散模型]
categories: [论文速递]
description: "针对少步生成器直接强化成本高与蒸馏侵蚀奖励的问题，DiffusionPOND 只用黑盒奖励排序构建正负分布并匹配在线与负样本混合到正目标，在 NFE = 4 下于图像六项少步对比居首与视频 VBench 达 84.25 分，代价是依赖排序信号质量与多轮采样开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03900"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "少步扩散模型的在线强化学习如何摆脱教师与似然依赖"
paper_digest_original_title: "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03900v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03900v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03900v1.pdf"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对少步生成器直接强化成本高与蒸馏侵蚀奖励的问题，DiffusionPOND 只用黑盒奖励排序构建正负分布并匹配在线与负样本混合到正目标，在 NFE = 4 下于图像六项少步对比居首与视频 VBench 达 84.25 分，代价是依赖排序信号质量与多轮采样开销。"
paper_digest_reader_sections: [{"heading":"少步生成器为何难以直接享用多步强化学习的红利","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DiffusionPOND 如何只用黑盒奖励做在线分布搬运","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合分布匹配如何分解为吸引与对比","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"图像与视频主结果在何种公平条件下成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"候选规模与混合权重如何决定稳定性与上限","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"更大模型与联合音视频上的扩展表现如何","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University","SII","Westlake University","Tencent"],"name":"Zhenglin Cheng"},{"affiliations":["Zhejiang University","Westlake University","Tencent"],"name":"Peng Sun"},{"affiliations":["Zhejiang University","SII","Westlake University","Tencent"],"name":"Jun Xie"},{"affiliations":["MBZUAI"],"name":"Jiacheng Liu"},{"affiliations":["Tencent"],"name":"Jiaming Liu"},{"affiliations":["SII"],"name":"Jiaqi Wang"},{"affiliations":["Westlake University"],"name":"Tao Lin"}]
paper_digest_abstract_sha256: "496c85947cabde23e831d97f91137432460ff8dc7349a9de270f5ea415dae7e5"
paper_digest_sidecars: {"citation.bib":{"sha256":"8603d59700500f8d012cd5d4f39564c15869682fc79bf0e893935b53d75d0460","url":"/audio-research-portal/client/papers/2026-12-03/2612-03900/citation.bib"},"citation.json":{"sha256":"c42b8f64b9f81cd5fae69861bd5614e685417cfc55bc819b51635df4756b2c3f","url":"/audio-research-portal/client/papers/2026-12-03/2612-03900/citation.json"},"citation.ris":{"sha256":"3cced74d341442809f9e49876a11c29c07d7cb60caa969ddd042871cfed1c94c","url":"/audio-research-portal/client/papers/2026-12-03/2612-03900/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9dce13f133ebe7232ad648ce31aa1fc91362b13921048266108c932f44c845b0","url":"/audio-research-portal/client/papers/2026-12-03/2612-03900/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b9888feadeff6e5a92edf4be7dec2a511965e6301c93ff148d2ac282f186c47e"
paper_digest_api_reader_plan_sha256: "4696068bec6f9f82847e39c6b9a60d306766118158c52bde0109874413b5628f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c85bc585ff945ee6bb0362e0768e0dddc0319929b28386381faac7cb9efe9d9f"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "3f52ef9c01cbbd101662271b615f137254c619f1e55f3cbfa484d496352d2621"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5b33f3f3b7b2b925f49b8a4be57deb2e2be697c08748bfc7b587d740bb6c023d"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e39e9b313598c16b62eb500f1e52d3b04f2009144442e0c9b972ebea2a88d85a"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 少步扩散模型的在线强化学习如何摆脱教师与似然依赖

> 英文题目：*[DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models](https://arxiv.org/abs/2612.03900v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 8.1/10 | 技术严谨 7.5/10 | 实验充分 7.0/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 1.5/10 | 可复现 8.2/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Zhenglin Cheng：Zhejiang University；SII；Westlake University；Tencent
- Peng Sun：Zhejiang University；Westlake University；Tencent
- Jun Xie：Zhejiang University；SII；Westlake University；Tencent
- Jiacheng Liu：MBZUAI
- Jiaming Liu：Tencent
- Jiaqi Wang：SII
- Tao Lin：Westlake University

## 📌 核心摘要

**问题与瓶颈：** 本文研究少步生成器在线强化学习，输入为文本条件 c 与采样噪声 z，输出为仅用 4 次或 6 次函数求值即完成的图像像素、视频帧序列或音视频联合信号。多步扩散强化学习需要在每次回放中使用数十步去噪链并计算转移似然或速度场回归，导致单次回放成本高，且先强化后蒸馏会侵蚀已获得的奖励增益。直接把基于瞬时速度场或概率流常微分方程随机转换的多步目标搬到蒸馏后的少步映射上，会破坏已学到的多步跳跃并引发低效或不稳定。已有少步强化学习多依赖三类机制组合，即保留预训练教师分数做正则或倾斜、经由可微奖励或学习代理做反向传播、显式估计转移或输出似然比，因而难以摆脱教师、复合目标、奖励梯度与似然计算的束缚。

**核心思路与方法架构：** 与最接近的保留教师分布匹配基线相比，本文最大增量是把固定教师目标替换为来自演化策略自身回放的奖励排序分布，仅用黑盒奖励做正负划分并做单次分布匹配。对于视频实验，832 × 480 分辨率、81 帧与 16 fps 对应约 5 秒片段，生成器以 4 步重加噪采样从噪声重建干净视频 x0。在每一训练轮中，指数滑动平均参考策略产生 N 个候选并按奖励排序，以 Top-1 与 Bottom-1 选择构建正分布 π+ 与负分布 π−，同时用在线输出与负样本按比例 ρ 混合成 πmix。两个辅助分数模型以去噪损失拟合对应噪声分数，冻结后在同一加噪点查询分数差，经由位移 d = t (vφmix − vφ+) 构造停梯度回归目标更新生成器，再以衰减 β 软更新参考策略。4 比 1 的评论家与生成器更新比、重放复用、归一化位移与截断反向仿真共同保持校准与稳定，并通过在线到正向吸引与正负对比的分解同时拉近高奖励区与推离低奖励区。

**关键实验与核心代价：** 图像实验在 SD3.5-M-Turbo 上以 NFE = 4 对比多步与少步基线，联合使用 GenEval、OCR 精度、PickScore、CLIPScore、HPSv2.1、美学分数与 ImageReward 七项指标，其中 GenEval、OCR 与 PickScore 取各自单奖励最优检查点，其余四项取联合奖励检查点。少步组内 DiffusionPOND 在除 GenEval 外的六项上高于 RTDMD、TDM-R1 与 MeanFlowNFT，例如 OCR 为 0.948 高于 TDM-R1 的 0.944，PickScore 为 23.885 高于 MeanFlowNFT 的 22.769，ImageReward 为 1.346 高于 TDM-R1 的 1.005，而 GenEval 为 0.767 低于 TDM-R1 的 0.823。对多步组，DiffusionPOND 在五项上位列前二，例如 PickScore 为 23.885 高于 Flow-GRPO 的 23.774，CLIPScore 为 30.867 低于 DiffusionART 的 31.082 但高于 DiffusionNFT 的 30.829。视频实验在 Wan2.1-T2V-1.3B 上以 NFE = 4 取得 VBench 总分 84.25，高于 rCM 初始化的 83.70 与 MeanFlowNFT 的 80.20，且测试 TA 为 -0.469 高于 MeanFlowNFT 的 -0.557。原文报告 GenEval 训练中有 62.7% 的候选对打平，可能解释 GenEval 差距。14B 扩展在 100 个 VidProM 提示上经 Gemini 3.8 Flash 双序评测，较 4 步初始化提升 20.1% 并较 50 步基座提升 10.9%。33B MiniMax-H3 联合音视频在 NFE = 6 时视频得分为 0.8005 高于 SMD T2VA 的 0.7661，PAM 为 0.7475 高于 Pika 的 0.7421，Audiobox PQ 为 6.9419 略低于 FastH3 v2 的 6.9433。本文未提供人工主观听测或 MOS，仅用上述自动指标与神经代理指标做评价，主客观一致性无法核对。收益主要来自 ρ = 0.75 的混合与 β = 0.99 的 EMA，代价是仍需训练两个分数模型并承担 764 个 GPU 小时的开销，虽低于 DiffusionNFT 的 2,682 小时但高于 ReFL 的 329 小时。

**适用边界与深读导览：** 结论成立前提是黑盒奖励可排序且参考分布轮内固定，NFE = 4 或 NFE = 6 的少步采样器与 LoRA 适配范围内，未覆盖奖励不可靠、分布外提示或实时交互世界模型等场景。MiniMax-H3 评估仅用 60 个社区提示与 120 个样本，14B 评估依赖 Gemini 模板，自动指标向人类偏好的外推仍需谨慎，项目页可对照视频自然度与波形峰值归一化现象但不替代受控听测。欲深究混合逆 KL 梯度推导、吸引与对比分解及池大小与混合权重的消融曲线，可查阅下文方法概述与架构中的公式说明、实验结果中的主表与退化对照及附录 D 的理论分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Tencent-TEXCH/DiffusionPOND> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Tencent-TEXCH/DiffusionPOND> — 链接可访问（HTTP 200）

- 演示资源：<https://zhenglin-cheng.com/diffusion_pond> → <https://zhenglin-cheng.com/diffusion_pond/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 少步生成器为何难以直接享用多步强化学习的红利

多步扩散强化学习通常把 K 步去噪链建模为序贯决策过程，每次采样都要执行数十次网络评估，训练与推理成本都很高。若先对多步模型做强化再蒸馏到少步，蒸馏阶段会改变已优化的映射，奖励增益容易被压缩。论文因此追问能否直接在少步生成器上做在线强化学习，既把函数评估次数降到 4 次左右，又避免先强化后蒸馏的二次损失，这一追问决定了后续设计必须摆脱转移似然依赖。

为量化先强化后蒸馏的损失，论文在图像任务上对比 4 种流程，统一报告 PickScore 与 ImageReward，推理步数覆盖 NFE = 40 与 NFE = 4，多步起点取 Flow-GRPO 检查点，蒸馏用 DMD2 且不做对抗训练。下表展示从 40 步多步强化到 4 步蒸馏，再到直接在 4 步模型上强化的完整链条，是理解少步直接强化动机的关键证据，也为后文避免二次损失提供了定量起点。

| Pipeline | NFE | PickScore | ImageReward |
| --- | --- | --- | --- |
| Multi-step RL | 40 | 23.774 | 1.422 |
| Multi-step RL then distill | 4 | 22.924 (−0.850) | 1.293 (−0.129) |
| Distill | 4 | 22.331 | 0.526 |
| Distill then few-step RL | 4 | 23.885 (+1.554) | 1.346 (+0.820) |

表中多步强化把 PickScore 从 22.331 提升到 23.774，把 ImageReward 从 0.526 提升到 1.422，但蒸馏到 4 步后分别回落 0.850 与 0.129，降幅约为 3.6% 与 9.1%。相反，直接在蒸馏后的 4 步模型上强化，PickScore 达到 23.885，ImageReward 达到 1.346，相对蒸馏起点分别提升约 7.0% 与 156%。这一对比说明蒸馏会侵蚀已获得的奖励，而少步直接强化可以绕开该损失，也是全文反复强调的顺序结论。

已有少步强化路线难以直接复用多步目标。基于流的目标常假设生成器预测沿概率流常微分方程的瞬时速度场，而蒸馏后的少步模型执行的是多步跳跃，直接套用会破坏映射并导致不稳定。另一类少步方法则组合 3 类依赖，分别是保留预训练教师分数做正则或倾斜，直接对奖励或其代理模型求梯度，以及优化转移或输出似然比。这些依赖带来可微奖励、白盒教师或似然计算的要求，限制了适用范围。

### DiffusionPOND 如何只用黑盒奖励做在线分布搬运

与最近的少步基线相比，DiffusionPOND 保留了蒸馏得到的少步采样器与 LoRA 适配结构，但去掉了预训练教师、复合生成器目标、奖励梯度或代理模型，以及显式策略似然。图像实验在 512 × 512 训练并在 1,024 × 1,024 评测，视频实验用 81 帧 832 × 480 在 16 fps 下采样，生成器只通过黑盒标量奖励获得反馈。下图展示了从在线采样到正负分布构建再到混合匹配的完整流程，是理解后续公式的路线图。

[![原论文 Figure 2：DiffusionPOND: positive–negative distribution matching.](https://arxiv.org/html/2612.03900v1/pond_method.svg)](https://arxiv.org/html/2612.03900v1/pond_method.svg)

*论文图 2：正负分布匹配流程：参考采样排序后构建正负目标并匹配混合分布（原论文 Figure 2）。*

该图从左到右分为四栏，条件 c 同时送入参考策略与在线策略，参考分支用指数滑动平均参数生成每条件 N 个候选并用黑盒奖励打分，在线分支输出当前样本。以文生图为例，单次采样从高斯噪声出发经 4 步重噪采样得到 512 × 512 图像，以视频为例则得到 81 帧时空张量。高奖励样本构成正分布，低奖励样本构成负分布，在线输出与负样本按 1 - ρ 与 ρ 混合后与正目标做分布匹配，梯度只更新在线生成器。

为估计含噪分数，方法为正分布与混合分布各训练一个辅助分数模型。记干净输出为 x0，独立采样 t 服从 0 到 1 均匀分布，z' 为标准高斯前向噪声，构造 xt = (1 - t) x0 + t z'，辅助模型 vφ 以速度形式拟合 z' - x0。下式给出单个分布上的辅助损失，正分支拟合高奖励参考输出，混合分支以 1 - ρ 与 ρ 概率分别拟合在线输出与低奖励输出，期望对输出、t 与 z' 取平均。

\[\mathcal{L}_{\mathrm{aux}}(\bm{\mathrm{\upphi}};\pi)=\mathbb{E}_{\bm{\mathrm{x}}_{0}\sim\pi,t,\bm{\mathrm{z}}^{\prime}}\left[\left\lVert\bm{\mathrm{v}}_{\bm{\mathrm{\upphi}}}(\bm{\mathrm{x}}_{t},t)-(\bm{\mathrm{z}}^{\prime}-\bm{\mathrm{x}}_{0})\right\rVert_{2}^{2}\right],\]

该损失的统计直觉是用去噪分数匹配估计含噪边际的对数梯度，t 接近 0 时输入接近干净样本，t 接近 1 时输入接近纯噪声，模型需在全噪声水平上校准。当 ρ = 0 时混合分支退化为纯在线分布，当 ρ 接近 1 时负样本主导混合估计，对比信号增强但在线成分稀释。学到的两个速度经换算得到正分数与混合分数，其差直接驱动生成器向高奖励区域移动，而辅助模型在每轮生成器更新前做 4 次更新以保持校准。

### 混合分布匹配如何分解为吸引与对比

生成器更新把在线与负样本的混合分布推向正目标，正负分布在本轮内固定，只移动在线成分。记在线输出为 x0 = Gθ(z, c)，重加噪得到 xt，查询两个辅助模型得到混合分数与正分数，位移 d 为两者速度差乘以 t。下式是实际使用的停梯度回归替代目标，sg 表示停止梯度，期望对在线采样、t 与 z' 取平均，冻结的辅助模型提供目标方向。

\[\mathcal{L}_{G}(\bm{\mathrm{\uptheta}})=\mathbb{E}\left[\left\lVert\bm{\mathrm{x}}_{0}-\sg(\bm{\mathrm{x}}_{0}+\bm{\mathrm{d}})\right\rVert_{2}^{2}\right],\qquad\bm{\mathrm{d}}=t\big[\bm{\mathrm{v}}_{\bm{\mathrm{\upphi}}_{\mathrm{mix}}}(\bm{\mathrm{x}}_{t},t)-\bm{\mathrm{v}}_{\bm{\mathrm{\upphi}}_{+}}(\bm{\mathrm{x}}_{t},t)\big],\]

该替代目标的样本梯度正比于分数差，方向为正分数减混合分数，经雅可比传回生成器参数。实现中对位移做了归一化并截断反向模拟，因此它对应带分离式有效权重的分布匹配梯度，而非固定权重的严格 KL 梯度。当混合分数远离正分数时更新步长大，当两者接近时更新自然减小。为看清对比的作用，需要把混合分数拆为在线与负成分的局部加权，下式给出该分解。

\[\bm{\mathrm{s}}_{+,t}-\bm{\mathrm{s}}_{\mathrm{mix},t}=\underbrace{(1-\omega_{t})(\bm{\mathrm{s}}_{+,t}-\bm{\mathrm{s}}_{\bm{\mathrm{\uptheta}},t})}_{\text{online-to-positive attraction}}+\underbrace{\omega_{t}(\bm{\mathrm{s}}_{+,t}-\bm{\mathrm{s}}_{-,t})}_{\text{positive--negative contrast}}.\]

该分解的物理直觉是混合分数为在线分数与负分数按局部责任 ωt 加权，ωt 为负密度在混合密度中的占比，负密度高的区域权重更大。第一项是在线到正的吸引，把当前输出拉向高奖励模式，第二项是正负对比，沿远离低奖励指向高奖励的方向修正。当 ρ = 0 时 ωt = 0，只剩吸引，当 ρ 趋于 1 时趋于纯对比，此时失去在线密度正则，优化可能不稳定。中间 ρ 如 0.5 到 0.75 在保持吸引的同时引入对比，是实验中最稳的选择。

### 图像与视频主结果在何种公平条件下成立

#### 公平前提与图像对比

图像与视频评测都固定了公平前提。图像在 SD3.5-M 与 4 步 SD3.5-M-Turbo 上对比，训练用 LoRA 秩 32，图像基线组每条件采样 24 个候选，DiffusionPOND 每条件采样 8 个并训练 5,000 步，其余基线训练 1,000 步。评测在 1,024 × 1,024 下用确定性种子，GenEval、OCR 与 PickScore 取各自奖励优化的检查点，其余四项取联合奖励检查点。下表列出七项指标的完整对比，方向均为越高越好。

| Method | NFE | In-domain↑ GenEval | In-domain↑ OCR | In-domain↑ Pick Score | In-domain↑ CLIP Score | In-domain↑ HPSv2.1 | Out-of-domain↑ Aesthetic | Out-of-domain↑ Image Reward |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Multi-step methods |  |  |  |  |  |  |  |  |
| SD3.5-M | ×2 | 0.683 | 0.534 | 22.773 | 29.272 | 0.288 | 5.265 | 0.989 |
| + Flow-GRPO | 40 | 0.791 | 0.959 | 23.774 | 30.463 | 0.336 | 5.918 | 1.422 |
| + DiffusionNFT | 40 | 0.913 | 0.953 | 22.618 | 30.829 | 0.271 | 4.932 | 1.078 |
| + DiffusionART | 40 | 0.684 | 0.942 | 22.508 | 31.082 | 0.311 | 4.748 | 1.254 |
| Few-step methods |  |  |  |  |  |  |  |  |
| SD3.5-M-Turbo | 4 | 0.587 | 0.284 | 22.331 | 28.145 | 0.266 | 5.275 | 0.526 |
| + RTDMD | 4 | 0.584 | 0.418 | 22.587 | 28.864 | 0.279 | 5.335 | 0.759 |
| + TDM-R1 | 4 | 0.823 | 0.944 | 22.047 | 29.635 | 0.274 | 5.127 | 1.005 |
| + MeanFlowNFT | 4 | 0.649 | 0.459 | 22.769 | 28.997 | 0.288 | 5.401 | 0.886 |
| + DiffusionPOND | 4 | 0.767 | 0.948 | 23.885 | 30.867 | 0.328 | 5.608 | 1.346 |

在少步组内，DiffusionPOND 在除 GenEval 外的六项上领先，OCR 为 0.948，PickScore 为 23.885，CLIPScore 为 30.867，HPSv2.1 为 0.328，Aesthetic 为 5.608，ImageReward 为 1.346，仅 GenEval 的 0.767 低于 TDM-R1 的 0.823。原文指出 GenEval 有 62.7% 候选对打平与 28.7% 整组打平，可排序信号稀疏。相对 40 步多步组，该方法在五项上进入前二，PickScore 居首，其余多为第二。

#### 视频效率与奖励 hacking

视频统一用 50,000 条 DanceGRPO 提示与 VideoReward 反馈，训练权重为文本对齐比运动质量 3 比 1，视觉质量留作 held-out。采样为 81 帧 832 × 480 在 16 fps 下进行，多步基线用 16 步采样与 50 步推理，少步方法用 4 步采样与推理。下表给出 VBench 总分、质量分、语义分与三项测试奖励，以及同代码库下的 GPU 小时。

| Method | NFE | GPU Hours | VBench↑ Total | VBench↑ Qual. | VBench↑ Sem. | Test Reward↑ MQ | Test Reward↑ TA | Test Reward↑ VQ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Multi-step methods |  |  |  |  |  |  |  |  |
| Wan2.1-T2V-1.3B | ×2 | – | 82.65 | 83.30 | 80.08 | 0.480 | −0.821 | 0.096 |
| + ReFL | ×2 | 329 | 82.82 | 83.46 | 80.23 | 0.398 | −0.547 | 0.006 |
| + Flow-GRPO Fast | ×2 | 704 | 82.83 | 83.42 | 80.50 | 0.472 | −0.712 | 0.157 |
| + DiffusionNFT | ×2 | 2,682 | 77.81 | 78.17 | 76.35 | 0.243 | −1.770 | −0.557 |
| + DiffusionNFT | ×2 | 2,682 | 82.98 | 83.37 | 81.42 | 0.982 | −0.622 | 0.209 |
| + DiffusionART | 50 | 1,113 | 75.30 | 78.18 | 63.75 | 3.561 | −1.187 | 1.251 |
| + DiffusionART*(0,1)(.7,0)(0,-1)(-.7,0) | 50 | 1,113 | 81.72 | 83.11 | 76.12 | 2.935 | −0.972 | 1.411 |
| Few-step methods |  |  |  |  |  |  |  |  |
| Wan2.1-T2V-1.3B-rCM | 4 | – | 83.70 | 84.57 | 80.21 | 0.326 | −0.638 | 0.021 |
| + MeanFlowNFT | 4 | 1,643 | 80.20 | 79.65 | 82.38 | 0.520 | −0.557 | 0.151 |
| + DiffusionPOND | 4 | 764 | 84.25 | 85.14 | 80.69 | 0.705 | −0.469 | 0.434 |

视频在 Wan2.1-T2V-1.3B 上，DiffusionPOND 以 NFE = 4 达到 VBench 总分 84.25，质量分 85.14，为展示列中最高，语义分 80.69 则低于 MeanFlowNFT 的 82.38。测试奖励中运动质量 0.705 与视觉质量 0.434 为展示列中较高，但远低于 DiffusionART 最优检查点的 2.935 与 1.411，后者伴随静帧与过饱和。训练耗时 764 个 GPU 小时，少于 DiffusionNFT 的 2,682 小时与 DiffusionART 的 1,113 小时。为直观理解自然度差异，下图并排展示两组提示下 8 种方法的 4 帧序列，是判断运动合理性的重要定性证据。

![原论文 Figure 5：Qualitative video comparison on Wan2.1-T2V-1.3B.](/audio-research-portal/images/papers/2612.03900/figure-3-9f7c69f15c4c4d2a.png)

> **图片来源：** 原论文 PDF 第 10 页（含图 5）

*论文图 3：1.3B 视频定性对比：猫与骑马序列中各方法的运动与饱和差异（原论文 Figure 5）。*

图中 DiffusionART 在 200 步已接近静帧，猫与骑马者在 4 帧中几乎无位移，1,000 步后进一步过饱和，这与它在组合奖励上虚高但 VBench 总分跌至 75.30 的现象一致。DiffusionNFT 在 200 步后总分从 82.98 跌至 77.81，测试文本对齐同步下降。相比之下，DiffusionPOND 的猫保持奔跑姿态变化，骑马序列保留尘土与光影过渡，视觉更自然且未出现冻结，这与它在总分与 held-out 视觉质量上的稳定提升相互印证。

### 候选规模与混合权重如何决定稳定性与上限

#### 跨蒸馏泛化与候选规模

为检验是否依赖特定蒸馏形式，论文把同一方法用于 3 类不同蒸馏目标的 1.3B 生成器，分别预测去噪终点、学习任意时刻流映射，以及沿学生轨迹回归教师速度。训练 1,000 步后统一在 NFE = 4 下报告测试奖励，下表给出强化前后的组合奖励变化，是判断跨蒸馏泛化能力的直接证据，目标函数覆盖 sCM 加 DMD、MeanFlow 加 DMD 与轨迹回归。

| Generator | Distillation Obj. | Before RL | After RL |
| --- | --- | --- | --- |
| rCM | sCM + DMD | −1.588 | −0.701 (+0.887) |
| AnyFlow | MeanFlow + DMD | −0.518 | −0.077 (+0.441) |
| SMD | Trajectory regression | −1.836 | −1.186 (+0.650) |

3 类生成器均获得提升，rCM 从 -1.588 升至 -0.701，AnyFlow 从 -0.518 升至 -0.077，SMD 从 -1.836 升至 -1.186，增量分别为 0.887、0.441 与 0.650。候选规模实验进一步显示，在 N 为 2、4、8、16、32 的扫描中，较大候选池在图像与视频上都带来更高训练与测试奖励，但从 16 到 32 的边际收益明显收窄，因此主实验取 N = 8 以平衡成本与增益，该结论在 2 模态上一致。

#### 选择 Top-k 与教师锚定

Top-k 与 Bottom-k 实验固定 N = 8，k = 2 在图像 Top-k 与视频上略优，k = 3 则在图像 Bottom-k 与视频上回落，说明放宽选择会削弱目标偏移。更少步数的训练采样在相同推理 NFE = 4 下反而提升测试奖励并加速采样。EMA 衰减中，在线 β = 0 与小衰减不稳定，β = 0.99 收敛最快最稳，β = 1 则停留在初始目标附近收敛较慢。混合权重 ρ = 0 收敛慢，ρ = 1 纯对比快但不稳定，中间值以 0.75 最好。下图对比是否加入冻结教师锚定，是理解演化目标必要性的关键。

![原论文 Figure 15：Fixed teacher anchor.](/audio-research-portal/images/papers/2612.03900/figure-13-35108bdd2bb8456f.png)

> **图片来源：** 原论文 PDF 第 14 页（含图 15）

*论文图 13：固定教师锚定对比：训练与测试奖励随步数的演化差异（原论文 Figure 15）。*

图中红色实线为 DiffusionPOND，蓝色虚线为加入教师锚定，左为训练奖励随步数变化，右为测试奖励在 0 到 1,000 步的离散采样。教师锚定在早期上升更快，但后期饱和在更低的测试奖励，而纯演化目标持续爬升并在 1,000 步取得更高终值。这一分离说明固定教师可以加速早期进程，却限制了上限，论文因此认为预训练教师对少步强化并非必要，该消融也呼应了无教师设计的主张。

### 更大模型与联合音视频上的扩展表现如何

#### 十四 B 模型的成对判定

在 Wan2.1-T2V-14B 上的扩展沿用 VideoReward 权重 7 比 2 比 1，训练用 2 步采样在 480 × 480 下进行 700 步，推理在 1,280 × 720 下生成 81 帧。评测用 100 条 VidProM 提示，由 Gemini 3.8 Flash 按 SMD 附录模板对两两呈现顺序取平均打分。下表列出相对 50 × 2 步基线与 4 步 rCM 初始化的 4 个维度得分，NFE 分别为 50 × 2 与 4。

| Dimension NFE | vs. Wan2.1-14B Base ×2 | vs. Wan2.1-14B Ours 4 | vs. rCM rCM 4 | vs. rCM Ours 4 |
| --- | --- | --- | --- | --- |
| Prompt Alignment | 2.80 | 3.05 | 3.00 | 3.03 |
| Structural Coherence | 3.29 | 3.60 | 2.92 | 3.64 |
| Temporal Coherence | 3.13 | 3.52 | 2.86 | 3.53 |
| Visual Naturalness | 3.22 | 3.63 | 2.80 | 3.71 |

相对 50 × 2 步基线，本方法在提示对齐从 2.80 升至 3.05，结构连贯从 3.29 升至 3.60，时间连贯从 3.13 升至 3.52，自然度从 3.22 升至 3.63。相对 4 步 rCM 初始化，四项分别为 3.00 对 3.03、2.92 对 3.64、2.86 对 3.53、2.80 对 3.71，均有提升。论文据此报告测试集视频质量相对 4 步初始化提升 20.1%，相对 50 步基模型提升 10.9%，但该百分比为跨维度汇总口径，具体计算未在正文展开，需按原文口径理解。

#### 联合音视频与自回归扩展

更大规模的联合音视频实验在 33B MiniMax-H3 上从 Pika 初始化出发，用 2 步采样在 VGGSound 的 1,000 条提示上训练 400 步，LoRA 秩为 128。评测在自收集的 60 个社区提示上每提示生成种子 0 与 1 共 120 个样本，视频用 VA-Judger 归一化打分，音频用 PAM 与 Audiobox PQ。下表对比 6 种开源少步 H3 模型与本方法，NFE 为 4 到 8。

| Model | NFE | Video↑ | PAM↑ | Audiobox PQ↑ |
| --- | --- | --- | --- | --- |
| LightX2V v1.2 | 4 | 0.7073 | 0.5050 | 6.4020 |
| HyperFlow H3 Flash | 6 | 0.7510 | 0.6914 | 6.6800 |
| PDD | 8 | 0.7443 | 0.7021 | 6.7523 |
| SMD T2VA | 8 | 0.7661 | 0.7109 | 6.7793 |
| FastH3 v2 | 8 | 0.7536 | 0.7173 | 6.9433 |
| Pika | 6 | 0.7557 | 0.7421 | 6.9253 |
| + DiffusionPOND | 6 | 0.8005 | 0.7475 | 6.9419 |

表中本方法以 NFE = 6 取得视频分 0.8005 与 PAM 0.7475 两项最高，Audiobox PQ 为 6.9419，略低于 FastH3 v2 的 6.9433，位居第二。Pika 基线视频分为 0.7557，PAM 为 0.7421，本方法相对其均有提升。下图展示自回归视频两类块尺寸下的训练增益，是判断该框架是否超越双向模型的关键，横轴均为 0 到 400 步。

[![原论文 Figure 9：Training reward gains for autoregressive video RL.](https://arxiv.org/html/2612.03900v1/causal_rl_training.svg)](https://arxiv.org/html/2612.03900v1/causal_rl_training.svg)

*论文图 9：自回归视频增益：两种块尺寸下组合与分项奖励的提升（原论文 Figure 9）。*

该图含 4 个子图，横轴均为 0 到 400 训练步，纵轴为相对初值的增量，红色实线为块尺寸 3，蓝色虚线为块尺寸 1。从左到右组合奖励、运动质量、文本对齐与 held-out 视觉质量均呈上升趋势，组合增量终值约 0.4 以上，运动质量块尺寸 1 上升更快，文本对齐块尺寸 3 略高。两条曲线在视觉质量上都超过 0.2，说明直接优化第 2 阶段因果生成器可以避开第 1 阶段的暴露偏差并获得稳定增益。

### 假设边界、复现前提与工程选型建议

#### 机制分工与执行过程

理论部分把在线强化表述为分布搬运，正分布奖励随机占优于参考分布，负分布被随机劣化，这一排序在打平仍成立。每一轮从指数滑动平均参考策略中采样多个候选输出，用黑盒奖励排序后分别构建正分布与负分布，正分布对应高奖励目标，负分布提供对比信号。在线输出与负输出按比例混合后向正分布靠拢，两个价值评估模型分别拟合正分布与混合分布的含噪分数，为生成器提供更新方向。该设计把异策略候选收集与在线生成器更新解耦，不依赖预训练教师、可微奖励与显式策略似然。

混合目标的梯度可分解为在线到正向的吸引与正负之间的对比，局部权重由负密度在混合密度中的占比决定，负样本相对密度越高处对比越强。当混合权重为零时更新退化为纯正向吸引，当权重趋近于一时更新趋近纯对比，中间取值同时保留自身密度约束与对比压力。参考策略的平滑系数控制目标滞后，取零时在线与参考一致但选择仍改变分布，取一时目标锚定在初始位置，中间取值在稳定目标的同时引入滞后。常用取值为候选数为 8 、混合权重为 0.5 与平滑系数为 0.99 ，候选数量与取前几名的方式共同决定选择强度。取首名与取末名是最常用的排序选择，增大候选池可增强选择强度但收益递减，增大所取数量会削弱随机占优程度与目标偏移。

理想单轮更新与平滑系数为零时的迭代分析给出向最高奖励集中的保证，但要求精确匹配与无限拟合。实际用含噪分数、有截断的反向模拟与归一化位移实现，含噪散度很小并不能上界干净误差，定理因此只给出条件性改进界，而非单调提升承诺，选择强度与滞后都会影响实际增益。实现中采用 4 比 1 的价值评估模型与生成器更新比例，保持分数估计在策略与目标演化过程中始终校准，重放已有在线采样并重新加噪以提高数据效率。归一化位移改变了有效时间权重，截断进一步偏离理想梯度，这些近似是稳定训练的必要代价。先强化后蒸馏会侵蚀奖励，而蒸馏后直接强化可避免该损失。每轮先固定正负分布并拟合两个价值评估模型，再冻结评估模型并重放带梯度的在线采样，配以新采样的时刻与前向噪声，在同一含噪位置查询正分数与混合分数，以停止梯度的回归损失推进生成器，随后按平滑系数柔性更新参考参数，使目标随策略演化而保持稳定。

#### 指标依赖与多样性表现

实验未包含大规模人工听测，图像依赖 GenEval 、 OCR 、 PickScore 等自动指标与神经代理，视频依赖 VBench 与 VideoReward ， 14B 规模依赖 Gemini 判定， 33B 联合音频视频依赖 VA-Judger 与音频美学分数。这些代理各有盲区，连续奖励排序可靠而打平严重的离散指标会稀释选择信号，例如组合对齐训练中大量候选打平，只能在打平候选中随机选择。视频训练将文本对齐与运动质量按 3 比 1 加权并保留视觉质量作为留出检验，这种划分有助于发现以运动虚高掩盖语义下降的奖励投机行为。少步图像在 4 步下达到有竞争力的多项指标，视频在 4 步下达到 VBench 总分 84.25 ，但仍需理解为代理意义下的提升。

多样性分析显示外观距离略有收缩，语义与运动多样性基本保持，说明未坍缩但多样性略有代价。奖励投机在对照方法中已出现，例如视频对照在数百步后画面近乎静止或过度饱和，视频基准总分与测试文本对齐同步下降而运动与视觉分数虚高。本方法虽更稳，仍需在新奖励与新提示上复核，尤其注意运动质量虚高而语义下降的失效模式。8 个种子同提示配对分析表明语义嵌入与光流方向分布无显著变化，外观与时空编码小幅下降，匹配种子下仍保留不同布局与光照，整体未出现模式坍缩。

#### 复现核实与选型建议

复现需要区分三件事，代码、权重与演示是否可直接运行。论文给出项目页、代码库与模型库链接，本次收到的第三方镜像显示代码与模型链接可达，演示页可达，但归属未确认为作者资源，长期维护与许可范围需以原文与仓库说明为准。训练侧披露了 LoRA 秩、优化器、学习率与采样步数，图像与视频的提示来源与分辨率完整，但未披露完整硬件型号与总耗时以外的显存占用，复现时需按自身设备调整批量与步数。图像训练使用 512 分辨率与 32 秩适配器并训练 5,000 步，视频训练使用 81 帧与 64 秩适配器并训练 1,000 步，这些细节有助于对齐计算开销。

选型上，若目标是 4 步左右的少步部署且只有黑盒奖励，该框架去掉了教师与可微奖励的要求，适合直接强化蒸馏后的模型。若奖励打平严重或候选过少，排序信号会稀疏，此时应增大候选或采用连续奖励。若追求上限且有可信教师，可短期加入锚定加速早期进程，但需及时撤除以免饱和。对于自回归视频，建议直接强化第二阶段少步模型，而非在第一阶段多步模型上做流式强化，以避开较大的暴露偏差。随机步重放比固定末步重放在全局构图编辑上更有效，可在相同代价下更早达到更高组合奖励，实际部署时可优先考虑该策略。

联合音频视频与自回归视频进一步验证了适用范围，前者在 6 步下对 33B 模型同时提升视频与音频分数，后者对两种块尺寸的第二阶段因果模型均提升组合奖励与保留视觉质量。这些结果表明同一套正负分布匹配逻辑可跨模态与跨架构复用，但具体提示分布、分辨率与帧率仍需按任务调整，不能直接照搬图像或双向视频的超参数。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像训练 512 × 512 评测 1,024 × 1,024 视频 81 帧 832 × 480 在 16 fps 下采样 14B 扩展训练 480 × 480 推理 1,280 × 720 联合音视频 124 帧 832 × 480 在 24 fps 下 5 秒 NFE 为 4 到 8 且无分类器引导
- **训练与评测数据**：图像用 Flow-GRPO 的 GenEval 与 OCR 切分及 Pick-a-Pic 视频用 50,000 条 DanceGRPO 提示 VidProM 取 100 条测试 14B 同样用 VidProM 100 条联合音视频用 VGGSound 1,000 条训练与自收集 60 个社区提示评测
- **算力与训练耗时**：原文未披露 GPU 型号与显存占用仅报告同代码库下 GPU 小时图像基线 1,000 步本方法 5,000 步视频 1,000 步耗时 329 到 2,682 小时不等本方法视频 1.3B 为 764 小时
- **核心超参数与配置**：优化器均为 AdamW 生成器与辅助模型学习率多为 1×10 负 4 次方 LoRA 图像秩 32 视频秩 64 联合秩 128 每条件候选 N 多为 8 负权重 ρ 为 0.5 滑动平均 β 为 0.99 辅助与生成器更新比为 4 比 1
- **推理速度与部署开销**：推理步数图像 NFE 为 4 视频 1.3B NFE 为 4 联合 H3 NFE 为 6 相对多步 NFE 为 40 到 50 延迟与吞吐未披露显存与 RTF 未披露仅能从 NFE 与 GPU 小时推断采样开销下降
- **开源产物与协议状态**：论文给出项目页代码库与模型库链接本次收到的第三方镜像显示代码与模型链接可达演示页可达但归属未确认为作者资源长期维护许可范围与可运行版本需以仓库说明为准
- **附录与补充材料要点**：附录给出排序选择与混合目标的证明含吸引对比分解 EMA 滞后与单轮奖励界补充训练配置多样性分析与更多定性对比并说明含噪匹配只提供条件性保证

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.03900v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以奖励排序的自身回放构造演化正负分布，仅用黑盒奖励做单次混合逆KL匹配，无需教师与似然计算。

- 核心优势：图像少步组六项领先、视频VBench总分84.25超越多步与少步基线，并扩展至14B与33B规模验证。

- 核心优势：对候选数N、Top-k、回放步数、EMA衰减β与混合权重ρ做了系统直接消融并明确最优配置。

- 主要短板：全部感知结论依赖自动指标与神经代理指标，未提供人工MOS/CMOS/ABX，主客观一致性无法核对。

- 主要短板：宣称少步高效却未提供RTF、前瞻延迟与硬件规格实测，工程价值仅停留于NFE与GPU小时口径。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
