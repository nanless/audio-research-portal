---
title: "Context-Aware Generative Imputation for Robust Multimodal Learning in Missing Modality Scenarios"
date: 2026-12-08
draft: false
tags: [多模态情感极性分析, 多模态学习, 自监督学习, 鲁棒性]
categories: [论文速递]
description: "针对多模态中模态缺失导致目标表示不可辨识与逐点重建塌缩的问题， CEPA 以自适应掩码的潜空间预测替代原始合成并以上下文条件特征函数对齐约束分布，在 MIMIC 三项任务与 CMU-MOSEI 七子集平均上取得均值最优，而代价是训练耗时增加约 0.8 倍且高度缺失与极小批量下仍回落至单模态瓶颈。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07894"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "缺失模态下跨模态嵌入预测与上下文条件分布对齐"
paper_digest_original_title: "Context-Aware Generative Imputation for Robust Multimodal Learning in Missing Modality Scenarios"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07894v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07894v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07894v1.pdf"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多模态中模态缺失导致目标表示不可辨识与逐点重建塌缩的问题， CEPA 以自适应掩码的潜空间预测替代原始合成并以上下文条件特征函数对齐约束分布，在 MIMIC 三项任务与 CMU-MOSEI 七子集平均上取得均值最优，而代价是训练耗时增加约 0.8 倍且高度缺失与极小批量下仍回落至单模态瓶颈。"
paper_digest_reader_sections: [{"heading":"模态缺失为何让逐点重建失去可辨识依据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CEPA 以潜空间预测替代原始合成的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自适应掩码与跨模态预测如何制造有效监督","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"上下文条件特征函数对齐如何约束预测分布","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"受控缺失与自然缺失下的临床与情感评测呈现何种格局","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"掩码策略与对齐项的增益从何而来且代价为何","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"任务相关补全的边界与可复现部署前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Kim Jaechul Graduate School of AI, KAIST"],"name":"Jungwon Choi"},{"affiliations":["Kim Jaechul Graduate School of AI, KAIST"],"name":"Juho Lee"}]
paper_digest_abstract_sha256: "e6272bbfcce2a3af1057d785afd2baa0f05ef504de47c12cc92ce6d9d54c69da"
paper_digest_sidecars: {"citation.bib":{"sha256":"08e0e072221c20c4ea0689a7d02850e2762a7316079f3771eabf3be13b8558ec","url":"/audio-research-portal/client/papers/2026-12-08/2612-07894/citation.bib"},"citation.json":{"sha256":"ecd116d56359b5e4d3340cbd3edcbedb3b459d914768a59febb26ecabf08a90c","url":"/audio-research-portal/client/papers/2026-12-08/2612-07894/citation.json"},"citation.ris":{"sha256":"30ad3dc5b19341225b62be8b4fedc21d254e19b2e419ff630510d87a05616854","url":"/audio-research-portal/client/papers/2026-12-08/2612-07894/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a552a5a47e389aedf6dae9a0892947920a3580bd530ed247d1c759a0728f6f20","url":"/audio-research-portal/client/papers/2026-12-08/2612-07894/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1c540a21bc9f33d0fb60a59cdc54a2b98e37fe2b299dfea3efe50e7b3a09e091"
paper_digest_api_reader_plan_sha256: "f481625233c9e2ab2554df9e8c65dde7bf91e99e9cdd86512023679d03402d85"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "66e8f5ed1fd39936af536aeeb1d38140cbf5d68dfa6ae84d9fefba85d1766477"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "db920f0e4de12791fbb03fc3f4505cfdc7ea4c2abc10e4466912391905bd1c7a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2a1d43711778162b97be21ede26f245af4d31e6a454695daf04c5f6d37aaf5ad"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "935df7c70ab4fe3be47b24e0394aeb562a35b0a3d996169498e255d6fa8cd18d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 缺失模态下跨模态嵌入预测与上下文条件分布对齐

> 英文题目：*[Context-Aware Generative Imputation for Robust Multimodal Learning in Missing Modality Scenarios](https://arxiv.org/abs/2612.07894v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.4/10 | 技术严谨 8.2/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10
>
> 发表/录用标记：NeurIPS 2026


## 👥 作者与机构

- Jungwon Choi：Kim Jaechul Graduate School of AI, KAIST
- Juho Lee：Kim Jaechul Graduate School of AI, KAIST

## 📌 核心摘要

**问题与瓶颈：** 模型需同时处理小时级离散 EHR 时间序列、224 × 224 胸部 X 光图像与最长 512 词元放射报告，在 CMU-MOSEI 上则处理 512 维声学、1 024 维语言与 1 024 维视觉预提取特征，任务覆盖院内死亡二分类、剩余住院时长回归与 10 日分箱 κ 评价、25 病症多标签分类及情感非零二分类。实际中模态因采集成本、隐私、传感器故障或链接缺失而信息性缺失，X 光常在病情稳定时被略过。现有生成式填补重建高维原始输入成本高且语义漂移，共享空间对齐在模态信息不交叠或时间分辨率不同时失效。当模态完全缺失时目标表示不可唯一辨识，逐点重建病态，易诱发坍缩为平凡解。

**核心思路与方法架构：** 与最近跨模态基线相比，CEPA 保留模态专用编码器而将填补移至隐空间，实质增量是数据驱动跨模态掩码加上下文条件分布对齐，不重建原始像素或文本。沿一条 EHR 与 CXR 可见而 TXT 缺失的样本，EHR 经 2 层 Transformer 编码，CXR 经 SigLIP2 编码，TXT 缺失侧从可学习词元 U 出发，各模态叠加模态嵌入与位置编码后送入 2 层 8 头 256 维 Transformer 预测器 gϕ。掩码头 hω 基于 EMA 预测器输出为每个可见词元打分并取 Top-K 加掩，训练以 STE 回传，EMA 衰减 λ = 0.996。池化器 Φ 将变长序列映射为定长 h，集合编码器 Ψ 以可学习查询加权聚合可见模态得到上下文 c，Nadaraya-Watson 核 κ 以 σ = 1.0 在上下文空间构造条件特征函数目标，Na = 128 个单位投影与 Nτ = 64 个频率在 τmax = 5.0 内重采样，权重做 stop-gradient。损失为 ℒ = ℒtask + 0.01 ℒobs + 0.01 ℒcross + 0.1 ℒCF，CXR 编码器由公开预训练初始化并经同划分 CXR 单模态暖启动后与 EHR 编码器端到端更新，掩码重建与 CF 对齐仅训练期生效，推理仅用 gϕ 由未加掩输入填补缺失表示并拼接后经单层 Transformer 融合器预测。

**关键实验与核心代价：** 在全配对 MIMIC 50 % 缺失评测上，死亡 AUROC (↑) CEPA 为 81.1 ± 0.6，高于最强可比基线 MMVM-VAE 的 79.8 ± 0.3，死亡 AUPRC (↑) 为 50.6 ± 2.0，高于 Flex-MoE 的 48.5 ± 2.8。表型 AUROC (↑) 为 70.8 ± 0.3，高于并列最强的 SMIL 与 FuseMoE 的 70.5 ± 0.4，表型 AUPRC (↑) 为 42.8 ± 0.4，高于 FuseMoE 的 42.5 ± 0.3。住院时长 MAE (↓，小时) 为 72.9 ± 0.7，低于 M3Care 的 74.8 ± 1.3，κ (↑，× 100) 为 30.2 ± 3.6，高于 FuseMoE 的 27.7 ± 0.5，但该 κ 差异配对 p = 0.150 而不具显著性。在 CMU-MOSEI 平均 7 种可见组合上，Acc-2 (↑) 为 78.7 ± 0.3，高于 MoMKE 与 CMAD 的 78.2 ± 0.3 与 78.2 ± 0.4，F1 (↑) 为 78.1 ± 0.5，高于 MoMKE 与 SimMLM 的 77.6 ± 0.3 与 77.6 ± 0.8。本文任务为分类与回归，无人工主观 MOS 听测，也未报告 UTMOS / DNSMOS / NISQA 等神经代理指标。消融显示全目标最优，去除 ℒCF 或改用随机掩码均回落。代价为参数 213.8 M 略高于最轻基线 SMIL 的 205.8 M，推理吞吐 171.9 样本 / 秒与 173.2 样本 / 秒相当，训练墙钟约 1.8 倍。

**适用边界与深读导览：** 结论成立要求每小批量有足够可见侧参考支撑，在 90 % 缺失或上下文稀疏区增益收窄，且 CEPA 只预测任务相关隐表示而不适用于需人工可解释重建的场景，表型与住院时长增益小于死亡预测，验证限于 MIMIC 数据族与一个情感基准而缺前瞻性校准与亚组分析。需深究梯度有界证明可查附录 A，掩码与 CF 机制可查第 2.3 节至第 2.4 节，配对显著性、自然缺失、HAIM 检查与带宽支撑分析可查附录 D.4 至 D.9。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/jungwon-choi/CEPA> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 模态缺失为何让逐点重建失去可辨识依据

#### 缺失的信息性与评估格局

多模态模型通常假设各模态在训练与推理时齐备，但在临床与传感实践中这一假设很少成立。采集成本、隐私约束、传感器故障与数据链接缺口都会造成缺失，输入不完整常导致性能严重下降。原文强调部署中的缺失往往带有信息性，而非均匀随机，这决定了后续方法必须同时考虑缺失机制与任务目标，而不能把缺失当作独立噪声处理。这种信息性要求评估同时覆盖受控丢弃与自然可用性两种格局。

例如患者病情稳定时可能跳过胸片检查，读数冗余的传感器流可能被主动丢弃。原文因此同时要求受控缺失协议与自然可用性评估，前者用全配对子集人工模拟部分缺失与严重缺失，后者保留临床采集与链接形成的真实可用模式。两种格局互补，前者可比性强，后者更贴近部署，读者需区分人工丢弃与临床流程造成的缺失。

在受控协议中，每个训练批次由 3 类条件等比例构成，分别为模态齐备、缺失一个模态与缺失两个模态，缺失组合在条件内均匀抽样。评估时以缺失比例刻画测试样本中存在缺失的占比，其余样本保持完整，主结果取缺失比例为 50% 的情形。自然缺失队列则不施加人工丢弃，直接使用每位患者实际可用的模态，从而保留开单与配对流程留下的可用结构。

#### 已有路线的分工与短板

已有路线可归为 3 类典型思路。生成式填补通过自编码器重建原始缺失数据，但对高维模态代价高昂且易出现语义漂移，损害下游任务。特征对齐将各模态投影到共享空间，但当模态携带互补信息或时间分辨率不同时难以成立。领域专用结构内嵌任务归纳偏置，迁移能力受限，难以推广到新领域与新模态组合。

元学习、解耦表达与对比学习等扩展延续了重建或破坏视角，仍继承上述局限。元学习依赖完整模态迁移，解耦方法需划分共享与特有因素，对比目标在模态信息不重叠时约束不足。原文指出这些方法多把缺失当作破坏后重建，未回答缺失模态目标不可辨识时的监督应放在何处，因而需要更换监督层次而非堆叠更大重建器。

为应对上述困难，原文提出在潜空间填补缺失模态嵌入，而非重建原始高维信号。自适应遮罩模块先隐藏部分可观测记号，迫使预测器利用跨模态关联；表示预测器同时补全被遮罩的可观测表示与完全缺失模态的表示；上下文条件分布对齐项则约束填补结果与上下文相似样本的观测嵌入在分布上一致。三者分工互补，共同为缺失模态提供可训练的任务相关监督。

#### 从逐点重建到分布监督

核心矛盾在于当某一模态完全未被观测时，其目标表示并不唯一可辨识。逐点重建损失在此时是不适定的，容易诱导退化或塌缩解，使预测表示集中于平凡区域。即使重建误差下降，所得特征也可能与下游任务所需语义错位，表现为表示塌缩或任务无关特征，这是原文反对在潜空间外做像素级恢复的重要依据。

原文主张分布层面的监督更为自然，即要求缺失模态的预测嵌入在分布几何上与上下文相似样本的观测嵌入保持一致。上下文向量 \( \mathbf{c} \) 由可观测模态经集合编码器聚合而成，核回归按上下文相似度加权，形成条件特征函数目标。该目标作为任务相关的结构正则约束预测器，保留多样性并缓解塌缩，而非追求信号层面的忠实恢复。

为落实分布监督，原文先经模态专用池化将变长序列映射为定长表示，再以可学习查询为中心的集合编码器聚合可观测模态，得到上下文向量。核回归按上下文相似度在小批量内加权，形成条件特征函数目标；预测侧与观测侧的估计量均在各自子集内归一化，权重均从计算图中分离。该设计使上下文相近的样本获得相近的预测分布，既保留多样性，又避免预测器操纵上下文以走捷径。

#### 基准构成与阅读预期

为检验这一思想，原文构建了 3 模态临床基准与非临床情感基准。前者融合结构化电子健康记录时间序列、胸片影像与报告文本，覆盖院内死亡二分类、住院时长回归与 25 种表型多标签分类，输入严格限制于入院后 48 小时窗口。后者采用音频、语言与视觉 3 模态情感数据，考察 7 种观测子集下的平均性能。

临床基准遵循已有临床时间序列基准流程构建，生理测量按小时离散并附带观测掩码，胸片与报告按患者关联且一一配对，死亡与住院时长预测仅使用早期窗口内的信息。情感基准沿用预提取特征与固定划分，在全部观测子集上报告平均准确率与加权 F1 值。读者读完应能复述缺失的信息性、逐点目标的病态性，以及分布对齐作为替代监督的动机与适用边界。

### CEPA 以潜空间预测替代原始合成的总体设计

与最近既有基线相比， CEPA 的实质增量在于保留各模态专用编码器，同时彻底放弃原始输入合成。改动集中于三处，分别是数据驱动的自适应跨模态掩码、基于 Transformer 的表示预测器 \(g_{\phi}\) ，以及上下文条件特征函数对齐项 \(\mathcal{L}_{\mathrm{CF}}\) 。编码器沿用 EHR 两层 Transformer 、 SigLIP2 视觉编码器与 CXR-BERT 文本编码器，预测器采用隐藏维度 256 的两层 Transformer ，融合模块为单层 Transformer ，从而将缺失补全固定在潜空间语义层面。

以一个 3 模态样本贯穿流程有助于理解张量变化。假设 EHR 与 CXR 被观测而 TXT 缺失，输入先按模态分词为序列 \(\mathbf{X}^{(m)}\) ，观测模态经 Top-K 掩码替换为占位符 \(\mathbf{V}^{(m)}\) 后送入编码器得到 \(\tilde{\mathbf{Z}}^{(m)}\) ，缺失模态则从可学习向量 \(\mathbf{u}^{(m)}\) 复制为 \(\mathbf{U}^{(m)}\) 。拼接模态嵌入 \(\mathbf{E}^{(m)}\) 与位置编码 \(\mathbf{P}^{(m)}\) 后，预测器输出全部模态的 \(\hat{\mathbf{Z}}^{(m)}\) ，池化为 \(\mathbf{h}^{(m)}\) 再拼接融合为预测。下段示意对应总览图的 4 个面板。

![原论文 Figure 1：Overview of CEPA (modalities 1 and 2 observed, modality 3 missing).](/audio-research-portal/images/papers/2612.07894/figure-1-7da2e5b7be5ccbfb.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：双分支缺失下自适应掩码预测与分布对齐总览（原论文 Figure 1）。*

总览图自左向右展示了 4 个面板。左上掩码头 \(h_{\omega}\) 受指数滑动平均预测器 \(g_{\bar{\phi}}\) 指导，中部黄色第一模态与蓝色第二模态经编码进入预测器，紫色虚框第三模态无输入而以可学习向量参与，缺失分支标注问号表示无目标。右中散点以中心查询上下文聚合相似样本，右上绿色目标曲线与红色填补曲线以黑色竖线标记差距，右下推理直接由未掩码输入填补。为形式化拼接，记观测集合为 \(\{\tilde{\mathbf{Z}}^{(m)}\}_{m \in \mathcal{O}}\) ，缺失占位集合为 \(\{\mathbf{U}^{(m)}\}_{m \in \mathcal{M}}\) ，预测器映射的目标可写为如下形式。

\[\displaystyle(\widehat{{\mathbf{Z}}}^{\lx@scalerel@obj{(m)}})_{m\in[M]}:=g_{\phi}\Bigl(\texttt{concat}\bigl(\{\tilde{{\mathbf{Z}}}^{\lx@scalerel@obj{(m)}}\}_{m\in\mathcal{O}},\{{\mathbf{U}}^{\lx@scalerel@obj{(m)}}\}_{m\in\mathcal{M}}\bigr)\Bigr).\]

该式将变长观测表示与缺失占位统一为预测器的输入拼接，物理直觉是利用跨模态语义相关性同时恢复被掩码的观测标记与完全缺失的模态。当全部模态齐备时预测退化为去噪重建，当仅剩单一模态时则完全依赖跨模态映射，极端缺失下不确定性增大。输出的 \(\hat{\mathbf{Z}}^{(m)}\) 直接驱动观测重建损失、2 次一致性损失、上下文分布对齐与任务损失的梯度，使编码器、预测器与掩码头在端到端训练中协同更新，而推理时掩码与对齐分支关闭。

### 自适应掩码与跨模态预测如何制造有效监督

随机掩码假设各标记同等重要，忽视了模态间信息密度与语义相关性的差异。 CEPA 因此学习数据驱动的掩码模式，让掩码头估计当前模型状态下最具信息量的位置，迫使预测器挖掘跨模态依赖。同时对观测模态的人工遮挡为完全缺失的模态提供了辅助监督，避免仅优化缺失分支时陷入平凡解。下图细化了这一掩码生成与替换过程。

[![原论文 Figure 2：Adaptive cross-modal masking.](https://arxiv.org/html/2612.07894v1/adaptive_masking.svg)](https://arxiv.org/html/2612.07894v1/adaptive_masking.svg)

*论文图 2：指数滑动平均指导的跨模态 Top-K 掩码生成流程（原论文 Figure 2）。*

图中左侧 3 组输入分别对应第一模态、第二模态与第三模态占位，中间指数滑动平均分支 \(g_{\bar{\phi}}\) 与掩码头 \(h_{\omega}\) 逐标记输出分数 \(\mathbf{s}^{(m)}\) ，右侧经 Top-K 选择形成黑色二值掩码 \(\mathbf{M}^{(m)}\) ，虚线占位 \(\mathbf{V}^{(m)}\) 替换后送入编码器 \(\mathcal{E}^{(m)}\) 得到 \(\tilde{\mathbf{Z}}^{(m)}\) 。深色条带表示高分位置，浅色为保留区域。为量化观测分支的监督，记真值表示为 \(\mathbf{Z}^{(m)}\) ，掩码基数为 \(K^{(m)}\) ，仅在被掩码位置计算弗罗贝尼乌斯差距。

\[\displaystyle\mathcal{L}_{\text{obs}}=\frac{1}{|\mathcal{O}|}\sum_{m\in\mathcal{O}}\frac{1}{K^{\lx@scalerel@obj{(m)}}}\left\|\bigl(\widehat{{\mathbf{Z}}}^{\lx@scalerel@obj{(m)}}-{\mathbf{Z}}^{\lx@scalerel@obj{(m)}}\bigr)\odot{\mathbf{M}}^{\lx@scalerel@obj{(m)}}\right\|_{F}^{2},\]

该损失只惩罚被选中掩码位置的重建误差，直觉是遮住信息量最大的标记才能迫使模型利用另一模态的互补线索。若掩码比例过小则监督稀疏而平凡捷径仍存在，若比例过大则上下文不足导致欠定，原文对一致性分支采用更大的 \(K^{\prime}\) 以增强对预测缺失表示的依赖。梯度经直通估计器回传至连续分数，推动掩码头与预测器交替进化，推理时则关闭掩码而直接以完整观测与占位进行填补。

### 上下文条件特征函数对齐如何约束预测分布

不同模态序列长度与特征维度各异，无法直接比较，原文先经模态专用池化 \(\Phi^{(m)}\) 得到定长 \(\mathbf{h}^{(m)}\) ，再以可学习查询 \(\mathbf{q}\) 的集合编码器 \(\Psi\) 加权聚合为上下文 \(\mathbf{c}\) 。上下文注意力区别于简单平均，能适应不同观测组合的贡献。高斯核 \(\kappa\) 在经 ℓ2 归一化的上下文上计算相似度，主结果固定带宽 \(\sigma\) 为 1.0 ，权重经停止梯度截断以防操纵上下文几何。下图展示了小批量内的匹配结构。

[![原论文 Figure 8：Context-conditional CF matching on a minibatch.](https://arxiv.org/html/2612.07894v1/cf_matching.svg)](https://arxiv.org/html/2612.07894v1/cf_matching.svg)

*论文图 8：小批量内上下文加权的目标与填补特征函数匹配（原论文 Figure 8）。*

图中上部区分缺失侧 \(B_{m}^{c}\) 与观测侧 \(B_{m}\) ，两类权重各自归一化为 1 ，灰色查询列包含当前样本，弧线粗细与圆点半径表示权重大小且均已脱离计算图。下部 \(\mathbf{h}^{(3)}\) 空间中绿色为观测嵌入，红色为填补嵌入，底部绿色目标曲线与红色填补曲线沿频率轴 \(\tau\) 的差距即为 \(\mathcal{L}_{\mathrm{CF}}\) 。为构造目标，需先定义核回归形式的条件期望，记参考集为 \(B_{m}\) ，测试函数为 \(f\) ，形式如下。

\[\displaystyle\mathbb{E}^{\mathrm{NW}}_{B_{m}}\bigl[f({\mathbf{h}}^{\lx@scalerel@obj{(m)}})\mid{\mathbf{c}}_{i}\bigr]:=\sum_{j\in B_{m}}\underbrace{\frac{\kappa({\mathbf{c}}_{i},{\mathbf{c}}_{j})}{\sum_{j^{\prime}\in B_{m}}\kappa({\mathbf{c}}_{i},{\mathbf{c}}_{j^{\prime}})}}_{:=w_{ij}^{\lx@scalerel@obj{(m)}}}\,f({\mathbf{h}}^{\lx@scalerel@obj{(m)}}_{j}),\]

该估计以上下文相似度加权观测函数值，直觉是上下文相近的样本应具有相似的条件分布。当带宽过小时权重退化为近邻独热，对采样噪声敏感，当带宽过大时权重趋于均匀而丢失条件性，主结果 1.0 在 0.1 至 2.0 范围内波动至多 0.8 。权重停止梯度保证了目标不被预测反向操纵，其输出的加权结构直接用于构造观测侧与预测侧的条件特征函数。记投影方向为 \(\mathbf{a}_{\ell}\) ，频率为 \(\tau_{k}\) ，查询缺失集为 \(B_{m}^{c}\) ，匹配差距平均形式如下。

\[\displaystyle\mathcal{L}^{\lx@scalerel@obj{(m)}}_{\text{CF}}=\frac{1}{|B_{m}^{c}|}\sum_{i\in B_{m}^{c}}\sum_{\ell,k=1}^{N_{a},N_{\tau}}\frac{\bigl|\varphi^{\lx@scalerel@obj{(m)}}_{{\mathbf{c}}_{i}}(\tau_{k},{\mathbf{a}}_{\ell})-\widehat{\varphi}^{\lx@scalerel@obj{(m)}}_{{\mathbf{c}}_{i}}(\tau_{k},{\mathbf{a}}_{\ell})\bigr|^{2}}{N_{a}N_{\tau}}.\]

该式将复指数投影 \(\exp(\mathrm{i} \tau \mathbf{a}^{\top} \mathbf{h})\) 的加权平均差距平方后，再对 \(N_{a}\) 个方向、 \(N_{\tau}\) 个频率与全部查询取平均。映射到单位圆的几何使损失恒不超过 4 ，梯度范数不超过 \(4 \max_{k} |\tau_{k}|\) ，与上下文分布及带宽无关，因而不会爆炸。当频率采样上限 \(\tau_{\max}\) 为 5.0 且重采样保证覆盖时，预测嵌入被迫在分布层面贴近同上下文观测，避免塌缩为单一回退区域。总体训练目标还需叠加任务损失，形式如下。

\[\mathcal{L}=\mathcal{L}_{\text{task}}+\alpha\mathcal{L}_{\text{obs}}+\beta\mathcal{L}_{\text{cross}}+\gamma\mathcal{L}_{\text{CF}},\]

该目标以任务损失为主， \(\alpha\) 为 0.01 ， \(\beta\) 为 0.01 ， \(\gamma\) 为 0.1 ，分别权衡观测重建、跨模态一致性与分布对齐。若 \(\gamma\) 过大则过度约束多样性，若过小则失去防塌缩作用。梯度回传至预测器、融合模块、掩码头与编码器，指数滑动平均衰减为 0.996 ，丢弃率为 0.3 ，掩码与对齐仅在训练时激活，推理仅保留编码、预测与融合前向。

### 受控缺失与自然缺失下的临床与情感评测呈现何种格局

公平性核查先行。受控协议采用全配对子集，训练每批中完整、缺失一种与缺失两种各占三分之一，组合均匀采样。评测在缺失率 \(r\) 下一半部分缺失一半严重缺失，主结果取 \(r\) 为 50% ，五次随机种子平均。全部方法共享 256 维特征空间与编码器初始化，同任务同暖启动检查点，指标方向为 AUROC 与 AUPRC 越高越好， MAE 越低越好， \(\kappa\) 越高越好。下表为三任务主结果完整原表。

| Method | In-hospital Mortality AUROC (↑) | In-hospital Mortality AUPRC (↑) | Phenotyping AUROC (↑) | Phenotyping AUPRC (↑) | Length-of-Stay MAE (↓) | Length-of-Stay κ (↑) |
| --- | --- | --- | --- | --- | --- | --- |
| Missing modality methods |  |  |  |  |  |  |
| SMIL | 78.4 ± 1.7 | 43.4 ± 4.9 | 70.5 ± 0.4 | 41.6 ± 0.3 | 76.4 ± 0.8 | 23.7 ± 2.3 |
| MUSE† | 77.5 ± 1.4 | 44.8 ± 2.1 | 68.7 ± 0.5 | 39.8 ± 0.6 | – | – |
| ShaSpec | 77.6 ± 4.1 | 42.5 ± 7.2 | 68.0 ± 1.0 | 38.0 ± 1.3 | 77.8 ± 0.3 | 18.6 ± 6.9 |
| M3Care | 78.1 ± 1.1 | 46.8 ± 1.4 | 69.0 ± 0.4 | 39.3 ± 1.1 | 74.8 ± 1.3 | 26.1 ± 1.9 |
| DRIM | 78.7 ± 1.6 | 47.7 ± 4.0 | 69.3 ± 0.6 | 41.1 ± 1.4 | 76.2 ± 1.6 | 25.7 ± 1.8 |
| DiCMoR† | 77.3 ± 1.0 | 47.1 ± 2.5 | 70.0 ± 0.0 | 42.2 ± 0.2 | – | – |
| FuseMoE | 78.6 ± 0.6 | 47.6 ± 2.1 | 70.5 ± 0.4 | 42.5 ± 0.3 | 75.4 ± 2.1 | 27.7 ± 0.5 |
| Flex-MoE | 79.6 ± 1.2 | 48.5 ± 2.8 | 69.5 ± 0.7 | 40.2 ± 0.7 | 75.7 ± 1.8 | 26.8 ± 3.7 |
| SimMLM | 78.6 ± 1.2 | 46.9 ± 1.5 | 64.8 ± 0.5 | 34.7 ± 1.2 | 88.8 ± 5.9 | 16.0 ± 6.0 |
| Robult | 78.5 ± 2.3 | 44.5 ± 2.9 | 67.6 ± 0.5 | 38.2 ± 0.8 | 76.7 ± 0.8 | 20.7 ± 4.7 |
| MMVM-VAE | 79.8 ± 0.3 | 47.8 ± 0.5 | 68.9 ± 0.7 | 38.0 ± 1.0 | 78.1 ± 0.2 | 23.5 ± 0.8 |
| Cross-modal representation learning |  |  |  |  |  |  |
| M3-JEPA | 76.4 ± 2.2 | 43.7 ± 2.4 | 64.2 ± 0.4 | 34.2 ± 0.8 | 83.5 ± 1.1 | 17.2 ± 3.3 |
| CEPA (Ours) | 81.1 ± 0.6 | 50.6 ± 2.0 | 70.8 ± 0.3 | 42.8 ± 0.4 | 72.9 ± 0.7 | 30.2 ± 3.6 |

在当前展示的完整原表同列逐格核对下， CEPA 六列均值均居首。院内死亡 AUROC 为 81.1 ± 0.6 ， AUPRC 为 50.6 ± 2.0 ，表型 AUROC 为 70.8 ± 0.3 ， AUPRC 为 42.8 ± 0.4 ，时长 MAE 为 72.9 ± 0.7 ， \(\kappa\) 为 30.2 ± 3.6 。种子配对检验除时长 \(\kappa\) 外均显著， \(\kappa\) 对比 FuseMoE 的 \(p\) 为 0.150 且区间包含零，不宣称显著。下表转向自然缺失下的死亡预测。

| Method | AUROC (↑) |
| --- | --- |
| DRIM | 83.3 ± 0.2 |
| FuseMoE | 83.6 ± 0.6 |
| Flex-MoE | 84.4 ± 0.4 |
| CEPA (Ours) | 85.1 ± 0.5 |

自然队列保留临床实际可用性，约 74% 住院仅有 EHR ，其余同时具有 EHR 、 CXR 与 TXT ，其中 TXT 与 CXR 一对一配对而联合缺失。 CEPA 取得 85.1 ± 0.5 ，高于 Flex-MoE 的 84.4 ± 0.4 与 FuseMoE 的 83.6 ± 0.6 。退化曲线显示 25% 至 50% 为最具实际意义的优势区间， 90% 缺失时各方法收敛至单模态信息瓶颈。情感泛化采用相同特征缓存与缺失模式划分，平均 7 种子集如下。

| Method | Avg7 Acc-2 (↑) | Avg7 F1 (↑) |
| --- | --- | --- |
| COMPLETER | 74.3 ± 0.9 | 73.7 ± 0.8 |
| DiCMoR | 77.0 ± 0.4 | 76.1 ± 1.4 |
| IMDer | 75.8 ± 0.9 | 75.2 ± 0.7 |
| MoMKE | 78.2 ± 0.3 | 77.6 ± 0.3 |
| MMVM-VAE | 78.1 ± 0.2 | 76.9 ± 0.3 |
| SimMLM | 78.0 ± 0.3 | 77.6 ± 0.8 |
| CMAD | 78.2 ± 0.4 | 77.5 ± 0.6 |
| CEPA (Ours) | 78.7 ± 0.3 | 78.1 ± 0.5 |

在当前展示的完整原表中， CEPA 平均七子集准确率为 78.7 ± 0.3 ，加权 F1 为 78.1 ± 0.5 ，两列均值均居首。优势并非仅依赖保留主导语言模态，缺语言的 AV 与 A 子集同样取得领先，完整细节见附录逐子集表。下图展示了三任务随缺失率的退化形态。

[![原论文 Figure 4：Performance degradation across missing ratios (0%–90%) on the multimodal MIMIC clinical tasks.](https://arxiv.org/html/2612.07894v1/missing_ratio_degradation.svg)](https://arxiv.org/html/2612.07894v1/missing_ratio_degradation.svg)

*论文图 4：三项临床任务随缺失率上升的性能退化与优势区间（原论文 Figure 4）。*

三面板横轴均为缺失率 0% 至 90% ，纵轴分别为死亡 AUROC 、表型 AUROC 与时长 Cohen κ 乘 100 ，红色 CEPA 曲线带阴影置信区间。在 0% 至 50% 区间红色多居顶部， 75% 后差距收窄， 90% 处各色曲线挤压收敛，符合单模态瓶颈判断。逐配置分解显示保留文本的子集最强而单模态 EHR 与 CXR 较低，时长 \(\kappa\) 未显著与高度缺失收敛提示了方法的失效边界。

### 掩码策略与对齐项的增益从何而来且代价为何

消融固定死亡任务 50% 缺失以分离归因。损失消融逐项开关 \(\mathcal{L}_{\mathrm{obs}}\) 、 \(\mathcal{L}_{\mathrm{cross}}\) 与 \(\mathcal{L}_{\mathrm{CF}}\) ，掩码消融对比无掩码、随机掩码、块掩码与 3 种学习变体。损失仅观测重建时 AUROC 为 78.8 ± 0.8 ，逐步叠加后提升，完整目标最优。下表先看损失组合的完整原表。

| ℒobs | ℒcross | ℒCF | AUROC (↑) | AUPRC (↑) |
| --- | --- | --- | --- | --- |
| ✔ | ✗ | ✗ | 78.8 ± 0.8 | 43.7 ± 1.3 |
| ✔ | ✔ | ✗ | 79.5 ± 0.7 | 46.2 ± 1.5 |
| ✔ | ✗ | ✔ | 80.3 ± 0.9 | 48.1 ± 1.8 |
| ✗ | ✔ | ✔ | 80.5 ± 0.7 | 48.8 ± 1.6 |
| ✔ | ✔ | ✔ | 81.1 ± 0.6 | 50.6 ± 2.0 |

损失表中加入 \(\mathcal{L}_{\mathrm{cross}}\) 后 AUROC 升至 79.5 ± 0.7 ，加入 \(\mathcal{L}_{\mathrm{CF}}\) 后达 80.3 ± 0.9 ，两者并存无 \(\mathcal{L}_{\mathrm{obs}}\) 仍有 80.5 ± 0.7 ，三者齐备达 81.1 ± 0.6 ， AUPRC 同步升至 50.6 ± 2.0 ，表明分布对齐提供强于逐点重建的监督。掩码表中无掩码为 79.2 ± 0.9 ，随机为 79.6 ± 0.8 ，块为 79.9 ± 0.7 ，去掉指数滑动平均回落至 79.5 ± 1.0 ，去掉跨模态条件为 80.6 ± 0.8 ， ours 达 81.1 ± 0.6 。下表为掩码策略完整原表。

| Masking Strategy | AUROC (↑) | AUPRC (↑) |
| --- | --- | --- |
| No Masking | 79.2 ± 0.9 | 45.3 ± 1.6 |
| Random Masking | 79.6 ± 0.8 | 46.5 ± 1.5 |
| Block Masking | 79.9 ± 0.7 | 47.2 ± 1.4 |
| Learned (no EMA) | 79.5 ± 1.0 | 46.0 ± 1.5 |
| Learned (no cross-modal) | 80.6 ± 0.8 | 48.8 ± 1.4 |
| Cross-modal Masking (Ours) | 81.1 ± 0.6 | 50.6 ± 2.0 |

跨模态掩码较无掩码提升 1.9 个 AUROC 点与 5.3 个 AUPRC 点，去除任一设计均回落，证实增益来自机制而非容量。表示诊断上方差由 0.466 升至 0.540 ，多样性由 0.488 升至 0.568 ，边缘 MMD 的 80.4 ± 0.8 不及上下文条件 CF 的 81.1 ± 0.6 。带宽 0.1 至 2.0 波动至多 0.8 ，批量 16 时原始支撑 9.0 有效支撑 8.2 不足率仅 0.1% ，批量 4 时不足率达 59.4% 而性能回落。推理参数量 213.8 M 吞吐 171.9 样本每秒，训练耗时约 1.8 倍。

### 任务相关补全的边界与可复现部署前提

#### 适用边界与条件目标的支撑要求

CEPA 优化任务相关的潜预测而非忠实恢复缺失输入，因此不适用于需要人工可解释重建的场景。当缺失模态完全不可观测时，逐点真值本就不存在，模型只能保证预测嵌入在上下文相似样本的分布意义下合理，而不能还原原始影像或文本细节。若评价目标是可读的缺失补全，潜空间分布约束无法替代像素级生成，这是方法选型时必须首先确认的边界。

其条件目标依赖小批量内观测侧支撑，批量为 16 时可提供约 9.0 原始支撑与 8.2 有效支撑，不足率仅 0.1% ，权重在参考样本间保持分散而非集中于单点。核权重按上下文相似度归一化并从计算图中截断，避免模型通过操纵上下文几何来平凡最小化损失。支撑充足是低频特征函数目标稳定的前提，批量过小会直接抬高目标方差并削弱正则效果。

增益在院内死亡上最清晰，在表型与时长上较小，时长 \( \kappa \) 的配对区间包含零，不应宣称显著改善。死亡任务上平均性能领先且配对检验区间完全落在有利一侧，而表型提升幅度收窄，时长回归虽降低平均绝对误差但一致性系数仍不稳定。这种任务差异提示潜补全对死亡风险这类全局状态更有效，对细粒度多标签与时长分箱的帮助有限。

#### 可复现配置与执行过程

可复现前提需区分三件事。代码作者资源当前可用，地址为 <https://github.com/jungwon-choi/CEPA> ，说明文档覆盖尚不完整。视觉与文本编码器采用公开预训练权重， EHR 编码器从零训练，同任务胸片暖启动检查点供全部方法共享。这种共享暖启动保证了对照的公平性，避免把编码器初始化差异误读为缺失处理机制的优劣。

训练采用 Adam 与早停，死亡学习率为 0.00001 ，其余为 0.00005 ，批量为 16 ，周期为 100 ，掩码与对齐仅训练激活。损失权重经检索确定，观测重建与跨模态一致性权重较小，条件特征函数正则权重更大。掩码预测器由指数滑动平均预测器引导，衰减系数为 0.996 ，跨模态一致性分支采用更大掩码比例，迫使模型依赖预测的缺失表示而非残留可观测片段。

输入严格限制于入院后 48 小时窗口，胸片经时间与入库时间筛选并按内容链接，患者级划分避免泄漏。 EHR 取入院至入院后 48 小时逐小时观测，胸片仅保留窗口内最近一次检查，报告要求在截止前已入库。死亡任务采用 4,885 例训练、 540 例验证与 1,373 例测试，表型任务采用 7,744 例训练、 882 例验证与 2,166 例测试，住院时长与死亡共享划分。

#### 选型结论与使用约束

选型上 25% 至 50% 缺失区间收益最稳，极高缺失与极小批量下应预期回落至单模态瓶颈。受控评估显示缺失率为 50% 时上下文条件约束优势最明显，缺失率升至 90% 后各方法均向单模态信息瓶颈收敛。批量为 4 时不足率高达 59.4% ，性能明显下滑，批量为 16 时支撑与性能达到兼顾，继续增大批量并未带来进一步增益，说明估计器可靠性与优化动态需共同权衡。

评估覆盖 MIMIC 数据家族与一个非临床情感基准，尚未验证更广泛的外部队列。附录指出校准与亚组分析仍是临床部署前的重要工作， MIMIC 队列偏置可能随分布偏移而放大。即使自然缺失评估显示 EHR 单模态占比约 74% 时仍具优势，也不能外推为独立临床工具，前瞻性验证、校准与治理缺位时不应直接用于决策，填补表示毕竟不是真实观测。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：训练与评测采用 MIMIC-IV 与 MIMIC-CXR 按 MedFuse 与 Harutyunyan 流程构建的三模态队列，包含结构化 EHR 时间序列、 CXR 影像与 TXT 报告，死亡与时长划分 4,885 例训练 540 例验证 1,373 例测试，表型划分 7,744 例训练 882 例验证 2,166 例测试，部分配对队列约 74% 仅有 EHR ，另有 CMU-MOSEI 情感数据 3,225 个视频 22,856 条话语按 2,249 / 300 / 676 划分，采用声学语言视觉预提取特征。
- **算力与训练耗时**：训练使用 NVIDIA RTX 3090 24 GB 与 NVIDIA RTX A6000 48 GB ，推理耗时在 NVIDIA RTX PRO 6000 上以批量 16 实测，训练周期 100 轮并以验证性能早停，耐心为 10 轮，梯度裁剪范数为 1.0 ，全部编码器与预测器端到端更新。
- **核心超参数与配置**：优化器为 Adam ，死亡学习率 0.00001 ，表型与时长学习率 0.00005 ，批量 16 ，丢弃率 0.3 ，预测器隐藏维度 256 ，两层 8 头，掩码头指数滑动平均衰减 0.996 ，损失权重观测 0.01 一致性 0.01 分布对齐 0.1 ，投影方向 128 个，频率 64 个，上限 5.0 ，上下文高斯带宽 1.0 。
- **推理速度与部署开销**：CEPA 参数量 213.8 M ，推理吞吐 171.9 样本每秒，与轻量方法相当，掩码重建与分布对齐仅训练激活，训练耗时约为其余方法的 1.8 倍，推理仅保留编码预测与融合前向，批量 4 时支撑不足而批量 64 时性能回落。
- **开源产物与协议状态**：代码作者资源当前可用，地址为 <https://github.com/jungwon-choi/CEPA> ，说明文档覆盖尚不完整，视觉与文本编码器采用公开预训练权重， EHR 编码器从零训练，同任务胸片暖启动检查点供全部方法共享，未提供可直接运行的演示系统。
- **附录与补充材料要点**：附录给出特征函数有界与梯度上界证明，补充表示方差多样性诊断与掩码可视化，报告配对显著性区间与自然缺失及 HAIM 压力测试，分析带宽批量支撑与掩码比例敏感性，说明基线适配与数据泄漏筛查，并明确任务相关补全不适用于可解释重建与独立临床使用的边界。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07894v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以EMA驱动Top-K跨模态掩码加上下文条件特征函数对齐构成隐空间填补完整可验证链路。

- 核心优势：死亡AUROC81.1±0.6等6格点均领先且除κ外配对检验显著并有直接消融因果支撑。

- 核心优势：跨MIMIC全配对与自然缺失及HAIM与MOSEI多协议公平对照验证泛化。

- 主要短板：住院时长κ对比FuseMoE p=0.150区间含零不显著且AV子集F1与纯视觉V子集及90%缺失均收窄回落。

- 主要短板：ℒcross所用更大掩码比K'具体数值未说明致关键训练配置缺失影响复现完整度。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
