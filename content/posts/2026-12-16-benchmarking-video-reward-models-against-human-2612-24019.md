---
title: "Benchmarking Video Reward Models Against Human Preference"
date: 2026-12-16
draft: false
tags: [视听联合质量评估, 评测协议, 统计分析, 模型比较]
categories: [论文速递]
description: "统一同提示聚合下原生视频奖励模型领先开源基线但远不及参考与音频条件的前沿成对裁判，而窄前沿区间的细粒度排序对所有评估器仍统计不确定且伴随高延迟与天花板代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24019"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视频奖励模型能否复现人类偏好排序"
paper_digest_original_title: "Benchmarking Video Reward Models Against Human Preference"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24019v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24019v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24019v1.pdf"
paper_digest_version_manifest_sha256: "e74cb9198edd8b0b2b61940a3d1a931472dd80eca6a7bd471fd699ab7bd09002"
paper_digest_primary_task: "视听联合质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-quality-assessment","label":"视听联合质量评估"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "统一同提示聚合下原生视频奖励模型领先开源基线但远不及参考与音频条件的前沿成对裁判，而窄前沿区间的细粒度排序对所有评估器仍统计不确定且伴随高延迟与天花板代价。"
paper_digest_reader_sections: [{"heading":"在线强化学习为何需要可替代人工的视频奖励信号","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同提示成对比较与统一排序聚合流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"15 个开源评估器与 3 个前沿裁判的实现清单","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"开源对齐分层与匹配赛程上前沿裁判的优势","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"窄前沿压缩、任务分化与残差偏置诊断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"窄差距排序的不确定性与复现选型边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianpan Zhou"}]
paper_digest_abstract_sha256: "4528d5471e6638ace716f1a7a4676695e094406d54c63f52799e608f476605cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"cb715b160c94b44faa64bda7c7cdac2e85682a408bded38e96e443d8ce557bd9","url":"/audio-research-portal/client/papers/2026-12-16/2612-24019/citation.bib"},"citation.json":{"sha256":"234a3cf20eafe01c967f4632b6768b5d4f3cf81f5848c484199196312d7c112d","url":"/audio-research-portal/client/papers/2026-12-16/2612-24019/citation.json"},"citation.ris":{"sha256":"a92febf1a7658b3fd0b25790024458e169c2337a88e04848907d52b5e0660db4","url":"/audio-research-portal/client/papers/2026-12-16/2612-24019/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"525d1b7268b66d87f73639bd4f5c74f9d79675f6d4e0a7869e060a48c456e914","url":"/audio-research-portal/client/papers/2026-12-16/2612-24019/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0e2c381de1af9473cd2c077eaae928f1a2d831e37b2a170c08b7aa44165b50d3"
paper_digest_api_reader_plan_sha256: "13cbe68b8f534d1130cb7a2803735381b9a0ced9c85a26fe2dc5193ee016f2d4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4d97cbade10cac5c82824888ad9f55bf86d78b4c87cfda027bfcb8edf1185fc7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "727f1bb308ec8eb112c4ea433024fd1ad76b6e34c43f5928365367beacc6f932"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "df42fd53733a58ffe770b4621809b32e4c62fa82c4e8d59537b02f825a4e32e7"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 视频奖励模型能否复现人类偏好排序

> 英文题目：*[Benchmarking Video Reward Models Against Human Preference](https://arxiv.org/abs/2612.24019v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视听联合质量评估](/audio-research-portal/papers/?concept=task.av-quality-assessment)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.5/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Xianpan Zhou：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 视频生成强化学习后训练依赖自动奖励模型进入在线循环，直接人工评估成本过高而难以扩展。本文研究对象是从文本到视频与图像到视频等生成视频预测人类偏好排序的评估器，输入为同一提示下多家生成器的视频与提示文本，输出是对生成器相对优劣的排序，真值为 Artificial Analysis 盲测比较汇总的人类 Elo 排行榜。现有 VBench 与 EvalCrafter 等基准多围绕早期文本到视频模型，而人类竞技场已覆盖文本到视频、图像到视频、视频编辑与原生音频等多赛道，开源的原生视频奖励、帧级图像偏好、多模态感知质量与经典无参考质量四类路线，以及直接用前沿多模态大模型做两两裁决的做法，尚未在同一协议下用最新生成器系统比对。更根本的困难是跨提示平均分会把生成器质量与提示难度及非线性分数尺度混在一起，无法公平反映同提示偏好。

**核心思路与方法架构：** 与跨提示平均相比，本文实质增量是只用同提示内比较做 Bradley–Terry 最大似然估计，即从同提示两两结果中估计各生成器潜在能力并换算为 Elo，从而消除提示难度混杂。沿一条样本看，同一文本提示下多家生成器的视频先被评估器打分或两两裁决，逐点式奖励模型比较分数大小得到胜负平，记为大于时 1、小于时 0 与恰好相等时 0.5，前沿裁决器则直接输出胜者、置信度与分项胜者等结构化 JSON，再跨同提示累积胜场与场次并用带正则的 Bradley–Terry 目标经 L-BFGS-B 求解，其中 \(\lambda = 10^{-4}\)。实现上区分两种实例化，全量同提示按提示均匀加权聚合 3,915 个视频，匹配调度则把 18 个评估器放在完全相同的 2,883 场跨生成器对战上以单位权重重放。开源模型均使用官方预训练检查点做推理而未做训练更新，前沿裁决器额外获得图像到视频的参考首帧与编辑的源视频，并在含音频赛道上评音频视觉同步，而开源模型不以参考图或音频为条件。

**关键实验与核心代价：** 人类端为 6 档 Artificial Analysis 人类 Elo，无人工 MOS 主观分，自动端为奖励分与裁决胜负。在全量同提示估计下，原生视频奖励模型 VideoScore-v1.1 在 4 个主赛道 Main-4 上的 Spearman 秩相关（Spearman rank correlation，ρ，越高越好）为 +0.567，高于最佳图像偏好基线 PickScore v1 的 +0.215。在共同 2,883 场匹配调度下，GPT-6.3 Astra 在 Main-4 上的 ρ 为 +0.862，高于匹配的 VideoScore-v1.1 的 +0.542，原文报告差距为 +0.321，95% 共享生成器区间为 [+0.138, +0.516]。同调度下 Gemini 4 Neon 为 +0.842，与 Astra 的差距为 +0.020，原文报告区间为 [-0.024, +0.067]，未形成统计可分辨差异。在置信区间过滤的两两排序准确率（Accsig，仅当人类 Elo 差大于区间合成阈值时计入，无法区分时给 0.5 分）上，Astra 为 88.6%，高于 VideoScore-v1.1 的 72.5%。机制上，视觉-only 的 Qwen4-Max 为 +0.722，在 197 场音频决定性对战中与 Astra 的一致率降至 38.0% 至 58.1%，而其余对战为 73.2% 至 79.7%。代价上，VideoScore-v1.1 在 A100 上为 0.74 s / 视频，VideoScore2 在 L4 上为 56.94 s / 视频且其视觉质量分在 51.0% 片段上恰取最大值 5.0。

**适用边界与深读导览：** 结论主要在 4 个主赛道的高统计功效下成立，两个视频编辑赛道分别仅 12 个与 10 个生成器，原文明确列为探索性质。前沿 Top-15 内 Elo 跨度仅 44 至 56 分，而 16 名之后跨度为 271 至 296 分，模拟的人类重测可靠性从 0.99 降至 0.74 至 0.82，n 为 15 时双侧 0.05 临界值约为 0.52，单赛道 Top-15 区间多跨过零。参考图与音频单独不能解释全部差距，原文指出剩余的成对诱发、视觉感知、评分准则与模型规模等多因素在观察性比较中无法单独隔离，仍需离线蒸馏为快速学生模型，该蒸馏句为动机推测而非已验证训练结论。后续深读可盯住同提示加权与匹配调度如何改变开源模型的排序、音频决定性对战中视觉-only 裁决失效的幅度、以及窄差距下不确定性对蒸馏动机的约束。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/christophschuhmann/improved-aesthetic-predictor> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 在线强化学习为何需要可替代人工的视频奖励信号

在线强化学习已成为视频生成能力提升的重要路径，直接偏好优化与组相对策略优化都依赖自动奖励信号在训练循环内提供排序与梯度方向。人工盲测虽然可信，但成本高且速度慢，无法嵌入高频在线更新。理想的自动评估器应接受提示与生成视频，必要时兼顾参考图像与原生音频，输出可比较的标量分数或成对胜负，并能复现人类 Elo 榜单的生成器排序。原文梳理了四类开源方案，原生视频强化学习奖励模型、帧级图像偏好打分、多模态感知质量模型与经典无参考视频质量网络，它们在信号粒度和时间建模上差异很大。

已有视频评估基准多围绕早期文本到视频模型构建，而人类偏好竞技场持续评测最新模型，覆盖文本到视频、图像到视频、视频编辑与原生音频生成。与此同时，直接用专有前沿多模态大模型做成对裁判也成为常见做法。两类路线谁更接近人类排序，在现代生成器与统一协议下尚未系统比较。跨提示平均分数会把生成器质量与提示难度混在一起，非线性分数尺度进一步扭曲差距，稀疏不平衡的竞技场记录更放大这种混淆，这正是统一同提示聚合要解决的首要矛盾。

从信号角度看，静态图像打分逐帧平均会丢失时间连贯与物理合理性，感知质量判断侧重伪影与美学，与总体偏好相关较弱。开源逐点模型既不用参考起始帧，也不用音频，难以判断参考保持与音画同步。天花板饱和会制造大量并列，窄前沿区间内生成器差距很小，排序分辨天然困难。若评估赛程不一致，抽样多少本身就会改变相关数值，公平比较必须把所有评估器放在同一组同提示对战上。

本文审计 15 个开源奖励与质量模型与 3 个前沿成对裁判，在 100 条量级提示与数千条视频上对比数十个生成器，以多条人类 Elo 榜单为基准，统一采用同提示 Bradley–Terry 极大似然估计聚合排序。后文先讲数据集与聚合公式的变量含义与结果去向，再列出各模型的采样与打分实现，然后分别剖析开源对齐、前沿裁判的音频机制与分层诊断，最后讨论窄差距不确定性与复现边界。评估聚合只产生排序，不更新生成器参数，方向与训练循环内奖励驱动参数更新的方向相反，逐点打分与成对裁决的比较方式也需区分。

### 同提示成对比较与统一排序聚合流程

人类基准取自 Artificial Analysis 视频基准 2026 年 11 月 26 日快照，匹配语料含 113 条独特提示与 3,915 条标注视频，覆盖 50 个当代生成器。四个主生成轨道为主要高统计功效端点，每轨 39 个至 45 个匹配模型，每轨 661 条至 1,212 条视频。两条视频编辑轨道仅 12 个与 10 个生成器，作探索性报告。主轨道平均与全部 6 轨非加权平均及逆方差 Fisher-z 加权平均并列呈现，前者为宏平均，后者为不同加权口径，均不等同于按战斗加权的样本合并。

#### 逐轨规模与置信半宽

逐轨规模与人类榜单离散如下，文本到视频有声轨 50 条提示 1,151 条视频 39 个模型，区间为 829 至 1,175，跨度为 346，平均置信半宽为 ±12.4。文本到视频无声轨 27 条提示 774 条视频 44 个模型，区间为 801 至 1,145，跨度为 344，平均置信半宽为 ±14.2。图像到视频有声轨 50 条提示 1,212 条视频 40 个模型，区间为 829 至 1,163，跨度为 334，平均置信半宽为 ±13.4。图像到视频无声轨 26 条提示 661 条视频 45 个模型，区间为 812 至 1,153，跨度为 341，平均置信半宽为 ±14.6。编辑有声轨 7 条提示 64 条视频 12 个生成器，区间为 1,000 至 1,216，跨度为 216，平均置信半宽为 ±8.8。编辑无声轨 6 条提示 53 条视频 10 个生成器，区间为 1,000 至 1,167，跨度为 167，平均置信半宽为 ±14.4。

#### 聚合目标与对齐指标

同提示聚合的原因是竞技场记录稀疏不平衡，而人类榜单本身由同提示成对比较构建，跨提示平均会混淆难度与尺度。在轨道内，同一提示下两个不同生成器的比较产生结果 \(S_{ij}\)，取值为 1 或 0.5 或 0，逐点模型由分数大小关系 \(s_{i,p} \gtrless s_{j,p}\) 决定，成对裁判由盲测胜负决定。跨同提示对累积加权胜场 \(W_{ij}\) 与场次 \(N_{ij}\)，经 L-BFGS-B 求解严格凸正则化目标，正则系数取 10 的负 4 次方以稳定近可分边界情形，解出的强度向量经线性变换得到 \(Elo_{i}\)。其中 \(β\) 为生成器强度向量，\(W_{ij}\) 为胜场质量，\(N_{ij}\) 为比较总量，输出的 Elo 直接驱动生成器排序与后续相关计算。

全文用两种一致实例，全对提示均匀实例聚合语料中每一对同提示组合，每提示权重为 \(w_{p} = 100 / k_{p}^{2}\) 使各提示贡献等质量。匹配赛程实例把 18 个评估器放在完全相同的 2,883 场跨生成器赛程上，每场权重为 1。对齐指标包括 Spearman 秩相关 \(ρ\) 及其 95% 百分位自助区间，前沿对比用 50 个生成器身份的 2,000 次共享重采样，Kendall 秩相关 \(τ_{b}\)，以及置信过滤成对准确率，其判定为 \(|Elo_{i} - Elo_{j}| > \sqrt{CI_{i}^{2} + CI_{j}^{2}}\) 的模型对中排序正确的比例，持平按 0.5 计入。该聚合不训练任何模型，仅把分数转化为排序，与在线强化训练中奖励驱动参数更新的方向相反。分层还包括 Top-15 与 Rank 16+ 及多档截断敏感性与模拟重测可靠性。

### 15 个开源评估器与 3 个前沿裁判的实现清单

原生视频强化学习奖励模型共 7 套，VideoScore-v1.1 基于 Mantis-Idefics2 8B，每视频 16 均匀帧在 A100 上评估，输出视觉质量与时间一致性等 5 个连续头并平均为总体分。VisionReward-Video 基于 CogVLM2-Video 13B，按 1 fps 至多 24 帧在 A100 上评估，复用共享视觉键值前缀串联 29 个官方二值清单问题，按官方权重求和，记录离散正负 1 与归一化连续概率及无加权肯定率。SoliReward 运行 InternVL3-1B 双头，按 8 均匀帧在 A100 上评估物理形变与文本对齐并平均。UnifiedReward-2.0 的 Qwen3-VL-8B 版按 16 帧与 384 px 最大边在 A100 上逐点打分，含对齐与物理与风格维度。

#### 图像与感知及指标区分

VideoReward 基于 Qwen2-VL-2B 2.2B，按 2 fps 与 200Kpx 在 L4 上评估，采用官方标准化求和。VideoScore2 基于 Qwen2.5-VL-7B 8.3B，按 2 fps 在 L4 上做生成式思维链打分，取 1 至 5 分词上的概率加权软期望。UnifiedReward-2.0 的 Qwen2.5-VL-7B 版同样按 16 帧与 384 px 最大边在 L4 上评估。帧级图像偏好与感知模型多按 8 均匀帧评估，PickScore 基于 CLIP ViT-H/14 986M 在 L4 上取帧平均对数几率，LAION 美学基于 CLIP ViT-L/14 428M 在 L4 上取帧平均，ImageReward 基于 BLIP-Large 450M 在 A100 上取帧平均，HPSv3 基于 Qwen2-VL-7B 8.3B 在 A100 上取帧平均，HPSv2 基于 CLIP ViT-H/14 986M 在 L4 上取帧平均。

多模态感知质量模型中 One-Align 与 Q-Align 基于 mPLUG-Owl2 7B 按 8 均匀帧在 A100 上评估，DeQA-Score-Mix3 同样基于 mPLUG-Owl2 7B 按 8 均匀帧在 A100 上做分布回归。经典无参考模型 DOVER 基于 Swin-T 与 ConvNeXt 50M 按多视角在 L4 上评估，输出技术与美学及融合分。全文区分 15 个预先指定的主要评估器配置与 40 个探索性标量指标，后者含各总体复合分与各子维度，子维度事后挑选不能替代主配置。原文未披露视频帧率与音频采样率，无法按 1 秒换算张量形状，仅能说明采样帧数与特征分支的拆分汇合，未披露维度如实保留。

#### 前沿裁判与匹配赛程

3 个前沿成对裁判共享视觉与提示遵循与参考保持及果断性准则，有声轨另加音画同步与音频胜者字段，仅视觉的 Qwen4-Max 省略音频准则。GPT-6.3 Astra 以高推理投入经代理视频查看工具按需检查帧与原生音频，A 选择率为 49.5%，B 选择率为 50.5%，平局率为 0.0%。Gemini 4 Neon 原生摄入完整 .mp4 同步音视频，A 选择率为 50.8%，B 选择率为 49.0%，平局率为 0.2%。Qwen4-Max 仅视觉经原生视频链接评估，温度为 0.2，A 选择率为 50.4%，B 选择率为 49.3%，平局率为 0.3%，平均每场 14.9K 词元，共 43.1M 词元，提示缓存命中率为 27.7%，其余裁判温度原文未披露。匹配赛程每主轨 600 场贪心度平衡抽样，每生成器 26 场至 31 场，编辑轨穷举同提示跨生成器对，分别为 272 对与 211 对，身份隐藏且槽位随机，前沿裁判在图像到视频轨可见参考起始图，在编辑轨可见源视频，而开源模型不以参考图或音频为条件。

### 开源对齐分层与匹配赛程上前沿裁判的优势

为建立开源基线的排序能力，先看全对同提示聚合下 15 个评估器在 6 条轨道上的秩相关热力图。该热力图行为模型，列为 4 条主轨与 2 条编辑探索轨及主轨道均值与全部 6 轨均值，格内为 Spearman 相关值与显著性星号，右侧色条从深绿高相关连续过渡到橙红低相关，星号对应双侧未校正阈值。

![原论文 Figure 1：Same-prompt BT-MLE Spearman rank correlation (ρ) of all 15 open-source evaluators against AA…](/audio-research-portal/images/papers/2612.24019/figure-1-c7cfee033809d4f7.png)

*论文图 1：15 个开源评估器在 6 条轨道上的同提示排序相关热力图，深绿为高相关，橙红为低相关（原论文 Figure 1）。*

主轨道均值列呈现清晰分层，原生视频强化学习奖励模型占据前列，静态图像打分集中在中段，感知质量与经典模型沉底。编辑探索轨样本很少，数值波动大，出现个别极端正负值，不能与主轨同等解读。全对聚合下主轨道均值最高的 VideoScore-v1.1 在 4 条主轨上相对均衡，而 VisionReward-Video 在两条文本到视频轨上更高，这种任务分化在散点中进一步展开。

#### 开源最优与代价

VideoScore-v1.1 在主轨道上为 +0.567，95% 自助区间为 [+0.426，+0.670]，Kendall 相关为 +0.412，置信过滤准确率为 74.2%。VisionReward-Video 在主轨道上为 +0.528，95% 区间为 [+0.375，+0.640]，Kendall 相关为 +0.381，准确率为 71.8%，两者差距的后验概率为 68.7% 支持前者更高，而后者在全部 6 轨上为 +0.447，Fisher-z 加权为 +0.523，且在两条文本到视频轨上分别达 +0.67 与 +0.68。7 个视频奖励模型的主轨道均值为 +0.378，静态图像区间为 +0.133 至 +0.215，感知质量区间为 +0.030 至 +0.128。UnifiedReward-2.0 的 Qwen2.5 版仅 +0.196 排第 9，原文归因于图像到视频分数过度聚集放大近似并列噪声。

单遍连续回归显著优于生成式思维链，VideoScore-v1.1 的 +0.567 超过 VideoScore2 的 +0.283，差值为 +0.284，轨内区间为 [+0.098，+0.458]，后验概率为 99.9%，共享生成器区间为 [+0.044，+0.526]，后验概率为 98.7%。前者每视频耗时为 0.74 s 在 A100 上，后者每视频耗时为 56.94 s 在 L4 上。轻量 SoliReward 为 +0.382，VideoReward 为 +0.341，同样超过思维链版本。原文强调主干与训练数据与采样与硬件均不同，该对比属于成对系统比较，而非受控思维链消融。主干规模提升有助于视频奖励模型，UnifiedReward-2.0 从 Qwen2.5 版 +0.196 升级到 Qwen3 版 +0.347，增量为 +0.151，区间为 [-0.012，+0.305]，后验概率为 95.8%。相反，帧级图像打分从 CLIP 的 HPSv2 +0.133 升级到 7B 多模态的 HPSv3 +0.134，增量为 +0.000，视频迁移增益为零。经典 DOVER 为 +0.030，DeQA-Score-Mix3 为 +0.035，One-Align 为 +0.128，总体排序相关很弱，原文认为它们仍可作多目标强化中的辅助抗伪影项。

#### 匹配赛程与音频机制

为检验当代多模态系统能否大幅恢复人类排序，原文把 3 个前沿裁判与 15 个开源模型放在完全相同的匹配赛程上重放比较。左子图为前沿截断敏感性曲线，横轴从 Top-10 经 Top-15 与 Top-20 与 Top-25 到全量主轨道，纵轴为匹配战斗聚合 Spearman 相关，红色实线为 Astra，橙色为 Neon，浅蓝为仅视觉 Qwen，虚线为开源代表，浅黄阴影为模拟人类重测可靠性。右子图为音频机制分组条形，横轴为 3 组有声轨道，纵轴为与 Astra 的精确一致率，虚线为 50% 随机水平，深色为其他战斗，浅色与红色为音频决定性战斗。

![原论文 Figure 5：(a) Frontier cutoff sensitivity (matched same-prompt BT-MLE): GPT-6.3 Astra sustains higher…](/audio-research-portal/images/papers/2612.24019/figure-4-d2ae2d70722b159e.png)

*论文图 4：前沿截断敏感性曲线与有声轨道上音频决定性战斗的一致率分组条形（原论文 Figure 5）。*

左子图显示 Astra 在 Top-15 与 Top-20 与 Top-25 上均领先全部开源模型，但在 Top-10 附近多数系统走弱，且低于浅黄阴影所示的人类重测可靠性。右子图显示音频决定性战斗是区分音频感知的关键，仅视觉模型在该条件下一致率大幅下跌，而可听音频的 Neon 跌幅小得多，直接支持原生音频感知的必要性。

匹配赛程上 Astra 主轨道为 +0.862，准确率为 88.6%，全部 6 轨为 +0.827，超过匹配最强开源 VideoScore-v1.1 的 +0.542，差值为 +0.321，共享生成器区间为 [+0.138，+0.516]，后验概率为 1.000，即使对事后最优视觉质量头仍领先 +0.257。Neon 为 +0.842，差值为 +0.301，区间为 [+0.129，+0.493]，仅视觉 Qwen 为 +0.722，差值为 +0.180，区间为 [+0.008，+0.372]，三者均显著超过全部预先指定开源基线。抽样至 600 场会拉低部分开源分数，例如 SoliReward 从 +0.382 降至 +0.183，证实匹配赛程的必要性。

Astra 与 Neon 的模型级排序无统计分辨，差值为 +0.020，区间为 [-0.024，+0.067]，后验概率为 82.6%。在 2,292 场人类差距满足 |ΔElo| ≥30 的战斗上，Astra 一致率为 79.5%，Neon 为 77.4%，精确 McNemar 检验 p = 0.008，提示簇自助差值为 +2.12 个百分点，区间为 [+0.36，+3.91] 个百分点，两者远超 Qwen 的 70.7% 与 VideoScore-v1.1 的 62.3% 及 VisionReward 的 59.7%。Astra 超过每轨最强开源的幅度在 4 条主轨上近乎持平，无声文本到视频轨为 +0.216，无声图像到视频轨为 +0.233，有声文本到视频轨为 +0.206，有声图像到视频轨为 +0.193，因此参考输入与音频不能解释全部差距，剩余成对比较与感知与准则与规模等捆绑因素无法单独隔离。

Neon 超过仅视觉 Qwen 的差值为 +0.121，区间为 [+0.040，+0.220]，Qwen 从无声到有声轨下降 -0.168，区间为 [-0.367，-0.010]，相对 Astra 的双重差分为 -0.154。在 197 场 Astra 总胜负跟随音频胜者而违背视觉胜者的有声战斗中，仅视觉 Qwen 与 Astra 的一致率跌 15 至 39 个百分点至 38.0% 至 58.1%，而其他战斗为 73.2% 至 79.7%，可听音频的 Neon 仅跌 13 至 17 个百分点至 67.6% 至 72.0%，6 轨总体 Astra 与 Neon 一致率为 84.5%。音频词出现在 Neon 有声理由的 87.9% 与 Astra 的 60.3% 中，而 Qwen 仅 7.3%。Astra 在 Top-15 为 +0.415 且 4 轨均不低于 +0.36，Top-20 为 +0.427，Top-25 为 +0.518，但单轨 Top-15 区间在样本为 15 时均跨零，Top-10 附近 Astra 降至 +0.143，编辑轨 Astra 为 +0.757 与 +0.758，领先 Neon 与 Qwen，但小样本区间仍很宽。

### 窄前沿压缩、任务分化与残差偏置诊断

#### 前沿压缩与天花板

开源模型的平均相关掩盖了区间依赖，先看分层条形与探索性指标排序。左子图按生成器层级拆分，主横轴为同提示聚合 Spearman 相关，绿色长条为 Rank 16+ 中低层，红色短条为 Top-15 前沿，红色箭头标出开源 Top-15 最高者。右子图为 40 个标量中前 20 名的横向排序，深色为预先指定的主要配置，浅色为子维度，横轴同为秩相关。

![原论文 Figure 2：(a) Tier-stratified open-source alignment (same-prompt BT-MLE): most models separate Rank 16+…](/audio-research-portal/images/papers/2612.24019/figure-2-7cf2956502ac9dd2.png)

*论文图 2：按层级拆分的前沿与中低层对齐条形及 40 个标量中前 20 名的排序（原论文 Figure 2）。*

左子图显示多数模型在 Rank 16+ 上可较好分开中低层，而在 Top-15 内跌至零附近或负值，其中 10 个严格为负，仅 Qwen2.5 版总体分达 +0.318。Top-15 跨度为 44 至 56，模拟重测可靠性为 0.74 至 0.82，样本为 15 时双侧显著临界约为 0.52，而 Rank 16+ 跨度为 271 至 296，重测可靠性为 0.99。原始分数存在严重天花板，VideoScore2 加权视觉质量在 51.0% 片段取精确最大值 5.0，并列率为 13.5% 至 16.2%，One-Align 视频质量中位数为 4.797，偏度为 -1.13。

右子图显示连续视觉与时间头及无加权清单率领先，VideoScore-v1.1 视觉质量达 +0.614，时间一致性为 +0.565，VisionReward 肯定率达 +0.553。对齐头在各自逐点模型内一致优于风格与视觉头，而 SoliReward 的信号主要来自物理形变头，其中文提示的文本对齐头在英文提示上贡献很小。原文强调子维度为事后挑选，主基线仍以预先指定配置为准。

#### 任务分化与系统性低估

任务分化与系统性偏置需用散点与残差条形进一步定位。左子图横轴为平均文本到视频相关，纵轴为平均图像到视频相关，对角虚线为无分化基准，左上标注图像到视频专化，右下标注文本到视频专化，蓝色深点为视频奖励模型，暖色与灰点为图像与感知模型。右子图为 7 个视频奖励模型平均秩残差，横轴为人类名次减去评估器名次，红色左向为系统性低估，蓝色右向为系统性高估，黑色菱形为匹配相关的均值回归零假设，绿色圆点为 Astra 残差。

![原论文 Figure 3：(a) T2V vs. I2V specialization (same-prompt BT-MLE): checklist/alignment RMs lead T2V while…](/audio-research-portal/images/papers/2612.24019/figure-3-b2f8b8f232f28732.png)

*论文图 3：文本到视频与图像到视频专化散点及 7 个视频模型的平均秩残差条形（原论文 Figure 3）。*

左子图显示清单与对齐模型偏向文本到视频，VisionReward 文本到视频均值高而图像到视频均值低，UnifiedReward Q3VL 亦如此。连续时间与物理形变模型偏向图像到视频，VideoScore-v1.1 图像到视频达 +0.616 而文本到视频为 +0.518，SoliReward 图像到视频达 +0.529 而文本到视频为 +0.234。8 个图像与感知模型在图像到视频上均不超过 +0.11，且 15 个开源模型均不以参考图或音频为条件。右子图显示旗舰存在大幅负残差，MAGI-2 为 -19.4，Kling 4.0 为 -17.4，Seedance 2.5 为 -13.8，Utopai X 为 -13.4，匹配零假设为 -9.8 至 -13.5，其中 Utopai X 与零假设基本重合，而前两者超出 6 个至 8 个名次，Astra 将其分别收窄至 0.0 与 -3.3。正残差端 Vidu Q3 Pro 为 +11.3，PixVerse V6 为 +13.0，同样偏离零假设。

### 窄差距排序的不确定性与复现选型边界

窄差距排序的不确定性是首要边界，前沿区间跨度很小，单轨前沿样本很少，单轨区间跨零，多数系统在更靠前的截断走弱，且低于模拟人类重测可靠性。编辑轨道样本更少，只能作探索性报告，置信区间很宽。全量排序上区分度高的模型不等于前沿细粒度可辨，评估结论不能外推到未覆盖的提示类型与未来生成器。

公平性边界同样重要，聚合 A 选择率接近一半不能证明完全顺序不变，确认顺序不变需交换顺序重评，原文未做。开源逐点分数在相同赛程上按单位权重重放，并列按半分计入，与前沿裁判的求解器一致，但开源模型未见参考起始图与源视频及音频，而前沿裁判可见，剩余捆绑因素无法从观察性比较中单独剥离。主干与数据与采样与硬件不同的系统比较属于成对系统比较，不构成受控消融。

工程选型需权衡精度与代价，单遍连续回归在低耗时下取得开源最优，而生成式思维链耗时高出很多且伴随严重天花板饱和，轻量双头与小参数模型亦超过思维链版本。感知质量总体相关很弱，但仍可作多目标强化中的辅助抗伪影项。前沿音视频裁判排序保真度高且跨家族一致率高，原文据此提出离线蒸馏参考与音频条件成对偏好到快速学生模型的动机，但原文未训练学生模型，蒸馏收益未经验证。

复现需满足采样与接口前提，评估需按官方推荐的帧采样与权重设置组织全部视频，并在指定硬件上执行，附录给出赛程构造与提示模板及结构化输出字段，可据此重建匹配比较。所给材料未见作者代码权重数据演示的公开声明，论文提及第三方美学预测器链接，该提及不证明作者已开源，系统不可直接运行。无可试听演示可对照，复现时应保持提示均匀与按场单位两种权重的区分，保留阈值比较符与并列计分动作，不按惯例补充未披露温度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与视频帧率，采样设置以帧为单位，视频奖励模型采用 16 均匀帧或 1 fps 至多 24 帧或 8 均匀帧或 2 fps 等，图像与感知模型多为 8 均匀帧，前沿裁判中 Astra 按需查看原生音频，Neon 原生摄入完整 .mp4 同步音视频，Qwen4-Max 仅用视觉帧无音频，延迟与 RTF 原文未披露
- **训练与评测数据**：评测语料为 113 条独特提示与 3,915 条视频，覆盖 50 个当代生成器，对齐 6 条 Artificial Analysis 人类 Elo 榜单快照，文本到视频与图像到视频各分有声与无声，主轨道每轨 39 个至 45 个模型，编辑轨道仅 12 个与 10 个生成器作探索性报告，各奖励模型自身训练数据与划分原文未披露
- **算力与训练耗时**：全部 3,915 条视频的开源模型评估在 NVIDIA L4 24 GB 与 A100-SXM4 40 GB 上执行，VideoScore-v1.1 等在 A100 上评估，部分模型在 L4 上评估，前沿裁判经在线接口调用，本地显存与训练耗时原文未披露
- **核心超参数与配置**：排序聚合用正则系数取 10 的负 4 次方经 L-BFGS-B 求解，排序相关以 95% 百分位自助法给出置信区间，前沿对比用 2,000 次共享生成器重采样，Qwen4-Max 温度为 0.2，其余裁判温度与优化器学习率批大小等原文未披露
- **推理速度与部署开销**：VideoScore-v1.1 为 0.74 s 每视频在 A100 上，VideoScore2 为 56.94 s 每视频在 L4 上，Qwen4-Max 平均每场 14.9K 词元共 43.1M 词元提示缓存命中率为 27.7%，主干参数从 50M 至 13B 不等，RTF 与显存峰值原文未披露
- **开源产物与协议状态**：所给材料未见作者代码权重数据演示的公开声明，论文提及第三方美学预测器链接，该提及不证明作者已开源，系统不可直接运行，复现需自行组织视频语料与裁判接口并按附录模板实现
- **附录与补充材料要点**：所见附录给出匹配赛程构造与成对裁判提示模板，包括同提示跨生成器抽样方式，身份隐藏与槽位随机，参考图像与源视频的供给条件，以及结构化输出字段与音频胜者字段的设置

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.24019v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：全量同提示下 VideoScore-v1.1 在 Main-4 上 ρ 为 +0.567 区间[+0.426,+0.670]高于图像最优 PickScore v1 的 +0.215 且 Accsig 74.2% 高于 57.9%，但 Top-15 仅 +0.061 近零且 All-6 被 VisionReward-Video 反超。

- 核心优势：共同 2883 场匹配调度下 GPT-6.3 Astra 在 Main-4 上 ρ 为 +0.862 高于匹配 VideoScore-v1.1 的 +0.542 差距 +0.321 区间[+0.138,+0.516]且 Accsig 88.6% 高于 72.5%，但与 Gemini 4 Neon 差距 +0.020 区间[-0.024,+0.067]未形成分辨。

- 主要短板：15 个开源评估器中 14 个 Top-15 内降至零附近或负值且 10 个严格为负，最高仅 UnifiedReward-2.0 Q2.5-7B 为 +0.318，前沿 Astra Top-15 虽 +0.415 领先但 n 为 15 时单赛道区间仍跨零统计不确定。

- 主要短板：前沿裁决额外获得 I2V 参考首帧 I0、编辑源视频 V0 与原生音频同步评判而 15 个开源均不以参考图或音频为条件，原文明确剩余成对诱发等多因素无法单独隔离属观察性比较。

- 主要短板：人类端单一依赖 2026 年 11 月 26 日 AA 快照私有评估者无独立重复，编辑两轨仅 12 与 10 个生成器列为探索，VideoScore 新老版本主干数据采样 GPU 均不同属成套比较而非受控思维链消融。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
