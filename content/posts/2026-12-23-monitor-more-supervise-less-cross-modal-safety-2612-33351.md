---
title: "Monitor More, Supervise Less: Cross-Modal Safety Monitoring for Omni-Models"
date: 2026-12-23
draft: false
tags: [音频分类, 多模态学习, 音频安全, 内容审核, 表示探测]
categories: [论文速递]
description: "在文本、图像、音频共七种非空配置中，仅用文本安全监督训练轻量探针，并通过一次学习的模态共享、安全信息子空间投影，可在五个全模态模型的平均 AUC 上相对原始常数覆盖提升 3.2 和 3.9 点；代价是仍依赖一次性通用多模态数据，且真实图像等模态内偏移与复杂语义改写尚未覆盖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33351"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "文本监督如何跨模态泛化：全模态安全监控的组合覆盖与共享子空间"
paper_digest_original_title: "Monitor More, Supervise Less: Cross-Modal Safety Monitoring for Omni-Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33351v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33351v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33351v1.pdf"
paper_digest_version_manifest_sha256: "d4152843ff553c90a2de36cdcf08d9b73cfd5f33924e7b5b33e1a04bdce36408"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"research_focus","id":"research_focus.security","label":"音频安全"},{"facet":"application","id":"application.moderation","label":"内容审核"},{"facet":"method","id":"method.representation-probing","label":"表示探测"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在文本、图像、音频共七种非空配置中，仅用文本安全监督训练轻量探针，并通过一次学习的模态共享、安全信息子空间投影，可在五个全模态模型的平均 AUC 上相对原始常数覆盖提升 3.2 和 3.9 点；代价是仍依赖一次性通用多模态数据，且真实图像等模态内偏移与复杂语义改写尚未覆盖。"
paper_digest_reader_sections: [{"heading":"跨模态配置的组合增长与文本监督瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三种监督覆盖度如何度量模态迁移与组合迁移","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"通用多模态数据与文本安全信号如何定义共享子空间","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本监控器训练、跨数据集继续更新与推理路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"平均 AUC 的提升、组合差距回收与例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"协方差、探针容量与测试时渲染偏移的边界实验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用范围、成本结构与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Oxford"],"name":"Yupeng Chen"},{"affiliations":["Durham University"],"name":"Sike Xiang"},{"affiliations":["University of Bath","University of Oxford"],"name":"Jialin Yu"},{"affiliations":["University of Oxford"],"name":"Kevin Qinghong Lin"},{"affiliations":["University of Oxford"],"name":"Junchi Yu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Baoyuan Wu"},{"affiliations":["University of Oxford"],"name":"Adel Bibi"}]
paper_digest_abstract_sha256: "0aa2158a0445c0a7bf378ed4fc36af00c361df2703c6a34d53f8bc875b783588"
paper_digest_sidecars: {"citation.bib":{"sha256":"a874aa1c1969c20383da5039de2edb0f232bb259fd54d1551fb92cb367f896ce","url":"/audio-research-portal/client/papers/2026-12-23/2612-33351/citation.bib"},"citation.json":{"sha256":"6fb39d0f8a94e7f5be2b6c754a1350e7256d94a7b336202a0ca8d658b72b5562","url":"/audio-research-portal/client/papers/2026-12-23/2612-33351/citation.json"},"citation.ris":{"sha256":"8f308f7f3adab379f9fd42e6dfc32f033c81a22d2aa50e781d494d2afb5b0a7e","url":"/audio-research-portal/client/papers/2026-12-23/2612-33351/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b4f253d99e008aa19b7b86f961debd71119ad15218f5825b8993edf2dd85065f","url":"/audio-research-portal/client/papers/2026-12-23/2612-33351/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "fb871001bff92d10080ea21649024dc135c7673e2a15d09b10e7a5e718be97aa"
paper_digest_api_reader_plan_sha256: "ce39dd17db05b75ddb707181c848aa3b8029e5cae3eb1d6d75fefc50a6d4faa7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "08a7c5520efd67509a1dd4799fc6ec024a9ee45ff91696ecc57266ece425cad9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b7093816d03d543d2dab375420df8ddcbe477ec4fef7c56c52bca564fabf546a"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "65bd27d805da7776a48ac59926c1bc8fc73b56f24d6022b9852a2f7f4f84f144"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 文本监督如何跨模态泛化：全模态安全监控的组合覆盖与共享子空间

> 英文题目：*[Monitor More, Supervise Less: Cross-Modal Safety Monitoring for Omni-Models](https://arxiv.org/abs/2612.33351v1)*

> ℹ️ 本文基于论文全文节选生成，超出分析上下文上限的内容未纳入。

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **应用**：[内容审核](/audio-research-portal/papers/?concept=application.moderation)
- **研究重点**：[音频安全](/audio-research-portal/papers/?concept=research_focus.security)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.8/10 | 技术严谨 6.9/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.2/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Yupeng Chen：University of Oxford
- Sike Xiang：Durham University
- Jialin Yu：University of Bath；University of Oxford
- Kevin Qinghong Lin：University of Oxford
- Junchi Yu：University of Oxford
- Baoyuan Wu：The Chinese University of Hong Kong, Shenzhen
- Adel Bibi：University of Oxford

## 📌 核心摘要

**问题与瓶颈：** 全模态模型可以经文本、图像、音频及其任意非空组合接收有害请求；有 \(n\) 个模态时，非空配置数为 \(2^n-1\)。安全数据分布不均，文本数据较多，非文本与组合模态数据较少且构造成本高，因此逐配置训练并持续更新安全监控代价大。论文把安全监督划分为只用单个模态的 \(O(1)\)、覆盖所有单模态的 \(O(n)\)、覆盖全部配置的 \(O(2^n)\)，并将 \(O(1)\) 到 \(O(n)\) 的差异称为模态差距，将 \(O(n)\) 到 \(O(2^n)\) 的差异称为组合差距；作者报告模态差距通常更大。表中还比较了在单模态数据之外加入文本+图像+音频配置的 \(O(n+1)\) 对照。

**核心思路与方法架构：** 为在严格保留 \(O(1)\) 安全监督的条件下缩小模态差距，方法学习一个模态共享、安全信息子空间。论文以 NoRobots 的通用提示词构造多模态表示来估计模态变异，以文本安全数据估计安全域语义变异与安全/有害类间分离，再选择投影来压低模态差异并保留安全信号。推理时，对任意配置 \(c\) 的最终层隐藏表示 \(\mathbf h_c\) 使用固定文本均值 \(\mu_{ct}\) 中心化，并按 \(\mathbf p_c=\mathbf V^\top(\mathbf h_c-\mu_{ct})\) 投影，随后应用同一个仅在投影后文本安全表示上训练的线性或 MLP 探针。探针仍是轻量读出器，子空间可从一般多模态数据估计并在后续数据上复用。

**关键实验与核心代价：** 在 WildGuardMix-Omni 与 Aegis-Omni 的七配置平均 AUC 上，所提 \(O(1)\) 方法相对原始文本监督分别提高 3.2 和 3.9 个 AUC 点，分别补回模态差距的 57.1% 和 68.4%。两个数据集的表 1、表 2 同时显示，文中称其为唯一例外的是 Qwen2.5-Omni-7B 线性探针在 WGM-Omni 上保持 0.874，原模态差距仅 1.3 个 AUC 点。提升伴随的文本 AUC 最大下降为 1.6 个 AUC 点。相同 \(O(1)\) 数据访问下，论文报告该方法在两个探针架构、五个模型上取得表 4 中的最佳平均 AUC；跨数据集与固定子空间后的持续更新结果也优于原始 \(O(1)\) 更新。按单张 80 GB A100 提取 10,000 条提示表示估算，\(O(1)\) 约需 2 GPU 小时，而 \(O(2^n)\) 约需 30 GPU 小时，对应 4 美元与 60 美元；子空间还在新安全数据集与更新中复用。

**适用边界与深读导览：** 该方法成立的前提是通用多模态提示能代表目标模态分布，且子空间一次估计后保持固定，后续只以文本安全数据适配新安全分布；若新安全分布需要非文本监督、测试模态或渲染显著偏离估计分布，或组合中引入未参与估计的真实图像等，提升可能收窄甚至退化。证据覆盖文本、图像、音频及参数规模为 3B 至 30B 的五个模型，但图像和音频由排版文字及 TTS 构造，未测视频、真实复杂图像、间接语义转换和针对组合模态的专门越狱。把文本+图像中的排版图替换成真实图像时，AUC 下降 0.08–0.10；论文解释为估计子空间时只用了排版图像带来的模态内分布变化。消融也非每格正向：Qwen3-Omni-30B 与 Phi4-mm 的 MLP 探针移除安全协方差后分别为 0.871 和 0.824，高于完整方法的 0.869 和 0.823。深读时应重点核查组合监督的非单调性、跨数据集持续更新、迁移不对称以及文本单监督与少量多模态样本的匹配口径。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 跨模态配置的组合增长与文本监督瓶颈

全模态模型把文本、图像和音频送入同一语言模型骨干，因而同一个有害请求可以用文本、图像、音频或它们的组合表达。若安全监控只在文本输入上表现好，换一种模态呈现时可能失效；但要在每一种组合上都准备带标签的安全数据，成本会随可用模态数组合增长。论文把这一问题从模型结构转向安全监督覆盖度：不是先问探针能否更复杂，而是问少量文本监督能否借共享表示迁移到其他配置。

探针式监控器从骨干的池化隐藏表示出发，用线性层或小型多层感知机（MLP）输出伤害对数几率。与再调用一个大语言模型检查输入相比，它不需要额外的大模型推理，因此适合始终在线的轻量监控。困难在于监督数据分布不均：文本安全数据相对充足，图像和音频安全数据稀少，带模态组合的标签更少。

#### 组合覆盖的矛盾

当模型支持 \(n\) 种模态时，非空模态配置共有 \(2^n-1\) 种。论文用 3 种监督体制刻画数据需求：只在一个单例配置上训练的常数覆盖 \(O(1)\)，在所有单例模态上训练、但不直接监督组合配置的线性覆盖 \(O(n)\)，以及覆盖全部非空配置的指数覆盖 \(O(2^n)\)。从 \(O(1)\) 到 \(O(n)\) 的性能差被称为模态差距，从 \(O(n)\) 到 \(O(2^n)\) 的差被称为组合差距。这里的“覆盖度” 数的是带安全标签的输入配置，不是模型参数量。

#### 音频在这项研究中的位置

论文以文本、图像、音频 3 种模态实例化，此时 \(n=3\)，共有文本、图像、音频、文本加图像、文本加音频、音频加图像、文本加图像加音频 7 种配置。音频是把完整提示或抽取片段用文本转语音（TTS）读出来，保存为 24 kHz、单声道、16-bit PCM WAV，而不是自然对话、音乐或环境声。该设计尽量保持原提示语义，只改变呈现通道，因此适合研究跨模态监控的基本迁移，但不等同于复杂的真实音频攻击、噪声场景或间接语义改写。

### 三种监督覆盖度如何度量模态迁移与组合迁移

论文构造 WildGuardMix-Omni 和 Aegis-Omni 两个数据集，分别来自 WildGuardMix 与 Aegis 2.0。每个源数据集从训练划分随机取 10,000 条提示，包含 5,000 条良性样例和 5,000 条有害样例，再转成 7 种非空模态配置，测试使用完整测试划分。图像是把文本排版成黑字白底图片；音频由 TTS 朗读；组合配置则把原文分成文字部分与图像或音频承载的片段，使理解完整请求必须同时看或听多个输入。

#### 数据、模型与指标

实验覆盖 Qwen2.5-Omni-3B、Qwen2.5-Omni-7B、Qwen3-Omni-30B、Phi-4-Multimodal 和 InteractiveOmni-8B 五个全模态模型。主实验冻结骨干，取语言模型骨干最后一层的均值池化表示，比较线性探针和两层 MLP 探针。监控器用二元交叉熵训练，测试时把概率大于等于 0.5 的输入判为有害，概率小于 0.5 的输入判为良性。每个设置在 5 个随机种子上重复，主要报告七个测试配置上的平均 AUC。这个口径是配置等权的宏平均，不是把所有配置的展示合并后按样本计算的单一 AUC；同一底层提示会在不同条件下重复出现，两者不能混为一谈。

#### 监督体制与推理组合

单配置监控体制只训练文本安全探针，再把它直接应用到 7 种测试配置。单例监控体制分别在文本、图像、音频三个单例配置上训练监控器；原文考察平均概率、按测试配置组成模态取平均概率、最大概率、多数投票，以及把三个单例安全数据集合并后训练一个监控器。主文采用多数设置中较好的合并数据单监控器。全配置监控体制则训练配置专属监控器，并比较配置匹配推理、概率平均、最大概率、多数投票和合并全数据训练；主文主要用与测试配置匹配的监控器作为指数覆盖参照。这使 3 种体制的结果既能比较数据覆盖，也能比较推理时如何融合多个监控器。

#### 增加一个组合标签能否回收组合差距

在保持单例模态安全监督的基础上，论文另加一个完整的文本加图像加音频配置，形成 \(O(n+1)\) 设置。它的模态覆盖仍为 3 种，配置覆盖只从三个变成四个，仍然属于线性规模，而不是覆盖全部 7 种配置的指数监督。原文把它与直接的指数覆盖比较，发现仅增加这一项就能回收相当一部分组合差距，这为后续把注意力转向更大的模态差距提供了依据。

跨配置结果还显示两个稳定现象。第一，音频通常是较难迁移到的单例目标，文本或图像训练出的监控器迁移到音频时表现较弱。第二，组合配置和单例配置之间的迁移不对称：由文本加图像加音频训练出的监控器向组成它的单例配置迁移，平均优于反向的单例向三元组合迁移。这些现象说明对齐并不自动保证所有输入配置等权受益，也解释了为何数据覆盖度是独立于探针结构的问题。

### 通用多模态数据与文本安全信号如何定义共享子空间

为在 \(O(1)\) 安全监督下缩小模态差距，论文学习一个模态共享、同时保留安全信息的线性子空间。它有四个直观要求：同一个提示在文本、图像和音频视图中的表示应尽量接近；不同提示的语义差异应保留；良性与有害文本之间应有可分方向；并且这些性质应在投影到低维空间后仍成立。若只压缩模态差异，可能连伤害信号一起抹掉；若只保留类别方向，又可能无法跨模态复用。

#### 三个协方差约束什么

论文用三个协方差矩阵分别统计模态变化、语义变化和安全类间差异。模态协方差从通用、非安全相关的对齐多模态表示估计：先在每个模态内按均值中心化，再对同一提示的三个模态求平均，最后计算各模态表示相对该提示平均表示的残差协方差，从而尽量剥离提示内容，只留下模态引起的差异。安全语义协方差从文本安全数据的隐藏表示估计；安全类间协方差由良性和有害两类表示的质心差构成秩 1 方向，并乘上两类频率权重。二者都在文本安全域内统计，因此安全标签只来自文本，安全监督覆盖仍为常数规模。

#### 搜索、投影与复用

学习时对三个协方差作统一尺度归一化，再构造一个广义特征值问题：分子保留安全语义变化与类间分离，分母惩罚模态特有变化，并加入数值稳定项。安全权重 α 控制安全项的相对强度，岭系数 ρ 防止分母奇异，保留特征向量数 k 决定子空间维度。α 越大，更强调良性—有害分离；ρ 过大则会收缩过多方向，可能削弱判别信号。投影后用文本安全数据训练监控器，推理时对任何测试配置都用同一套文本均值和子空间矩阵投影，再应用同一个文本训练监控器，测试时不再需要各配置的安全标签。

超参数通过 80 个候选组合搜索。通用数据中保留 1,000 条对齐提示作验证，先看投影后文本—图像、文本—音频、图像—音频 3 对的去偏线性中心核对齐，取最差一对作为跨模态得分，以免某一对强对齐掩盖另一对弱对齐；若得分相同，再以文本安全验证集 AUC 打破并列。确定超参数后用全部通用数据和文本安全训练数据重新拟合。这个流程只需要一次通用多模态数据准备，但一次性成本并非为零。

该子空间的直觉是让不同模态的同一请求落在更接近的位置，同时不牺牲伤害类别方向。因为骨干保持冻结，投影矩阵只作用在表示上，不改变原模型生成能力，也不需要在每次新增安全数据集时重新估计子空间。代价是它只约束线性投影，对图像单独决定伤害、文本中性这种安全信息不在文本中的情形，子空间本身没有直接监督可用。

### 文本监控器训练、跨数据集继续更新与推理路径

对每个配置，原文把 10,000 条训练样例分成 9,000 条优化数据和 1,000 条验证数据，并用该训练划分计算的标准化统计量保存到模型中，再原样用于验证与测试。监控器采用 AdamW，学习率为 0.001，权重衰减为 0，批大小为 256，最多训练 100 个轮次；验证损失连续 5 个轮次没有超过 \(10^{-6}\) 的改善就早停，测试使用验证损失最低的检查点。线性监控器只有一个仿射层，MLP 监控器含隐藏维度 256 的层、修正线性激活、概率 0.2 的 dropout 和单输出层。

#### 只训练文本安全探针时如何覆盖全部配置

共享子空间方法先在通用对齐数据上估计投影矩阵，再只用投影后的文本安全表示训练监控器。训练完成后，同一探针被用于所有七个配置。它省去了为每个配置分别准备安全标签和分别训练探针，但没有省去对所有输入提取内部表示，也没有省去一次性获得通用多模态对齐数据的成本。直接训练配置专属监控器的做法则在每个配置上单独优化和标准化，监督成本随配置数增加。

跨数据集实验检验子空间能否直接复用：在 WildGuardMix-Omni 上学好的子空间保持固定，用它投影 Aegis-Omni 的表示，并应用原文本监控器。继续更新时，子空间仍固定，只用 Aegis-Omni 的 5,000 条平衡文本安全样例，加上 WildGuardMix-Omni 的 5,000 条平衡文本安全样例，用于缓解分布偏移。这里更新的是轻量监控器，而不是重新为图像或音频配置生成安全标签，也不是重新拟合整个骨干或子空间。

#### 推理与成本

推理时，7 种配置各自的池化表示先用通用文本数据的均值中心化，再乘同一个投影矩阵，最后经过文本训练的轻量监控器得到伤害概率。该过程是判别式的投影与分类，不涉及从表示生成图像或音频，也不是自回归采样后再判别。原文没有报告单条输入的延迟、实时因子、吞吐或具体部署硬件；可确认的是它避免了额外的大语言模型推理通道。

计算成本主要在于提取内部表示和一次性构造通用多模态数据。原文估算，在单个 80 GB A100 上，提取 10,000 条提示的表示，文本监督只需约 2 GPU 小时，而覆盖全部配置约需 30 GPU 小时；若按每条模型每次更新需 1,000,000 条数据扩展到困难数据集，则约为 200 对 3,000 GPU 小时，按每 GPU 小时 2 美元计算约为 400 对 6,000 美元。组合配置的数据构造还要调用语言模型划分片段、渲染图像并使用文本转语音，随攻击类型变化而反复发生；共享子空间所用的通用数据则是一次估计、反复复用。

### 平均 AUC 的提升、组合差距回收与例外

主结果在五个模型、两个数据集、5 个随机种子和两种探针上比较 3 种监督覆盖度。所有方法共享相同的数据访问预算和评测协议，报告七个测试配置的等权平均 AUC。原文报告，相对于原始文本单配置 \(O(1)\) 监控器，学习共享子空间使 WildGuardMix-Omni 和 Aegis-Omni 的平均 AUC 分别提升 3.2 点和 3.9 点，并分别关闭模态差距的 57.1% 与 68.4%。AUC 点按 100 乘 AUC 增量计，所以这里是排序指标上的绝对增量，不是相对百分比。

下面把五个模型在两个数据集上的平均结果并排，横轴按所需监督配置数 1、3、7 排列；图中同时用两种探针和两类差距的增量条，便于判断差距主要落在哪一段。

![原论文 Figure 3：Results of three supervision regimes on WGM-Omni and Aegis-Omni.](/audio-research-portal/images/papers/2612.33351/figure-1-14e1e60aba59f0f6.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 1：三种监督覆盖度在五个全模态模型和两个安全数据集上的平均 AUC 与两类差距的增量分解（原论文 Figure 3）。*

从各模型走势看，从文本单配置扩到全部单例模态通常贡献最大一段收益，说明模态差距总体大于组合差距。作者明确指出一个例外：Qwen2.5-Omni-7B 的线性探针在 WildGuardMix-Omni 上相对原始 \(O(1)\) 没有提升，而该模型原本的模态差距只有 1.3 点；这说明总体平均结论不能机械套到每个模型和每种探针上。图下的增量条只是对同组结果的分解，不能用它替代对不同模型、不同探针分别比较。

#### 组合差距的廉价回收与操作点

在不把安全数据扩到全部 7 种配置的前提下，只额外加入文本加图像加音频这一种完整组合配置，就能在 WildGuardMix-Omni 上比 \(O(n)\) 平均提高 2.3 点、回收约 79.0% 的组合差距；在 Aegis-Omni 上提高 2.7 点、回收约 64.9%。这项收益来自线性规模的配置覆盖，不来自指数级新增监督。它说明组合差距虽然真实存在，但很大一部分可由一个跨模态联合配置提供的信息来弥补。

在固定 10% 假阳性率操作点上，原文报告共享子空间方法把五个模型在 WildGuardMix-Omni 上的平均真阳性率从 0.587 提高到 0.632，缩小了约 40% 的、通往 \(O(n)\) 的差距。固定假阳性率下的结果与 AUC 回答的问题不同：AUC 看排序，真阳性率看实际误报预算。这两个指标一起说明增益不只存在于概率阈值附近，但原文没有给出不同应用可接受的假阳性率曲线。

#### 比较基线与检索先例的边界

在相同 \(O(1)\) 数据访问、相同文本安全数据与 5,000 条通用三模态提示的条件下，原文把该方法与 MULTIGUARD 和 SafeSteer 比较；SafeSteer 原本用于表示干预而非检测，作者把它的奇异值分解子空间作为投影后再训练监控器，以保持任务可比。原文报告所提方法在多数模型上的平均 AUC 高于列出的这些方法，但并非逐格全胜：Interactive-Omni 线性探针为0.879，与MULTIGUARD并列；双模态方法 CARE 需要图像安全数据，因此不属于这一 \(O(1)\) 设置。这里的比较不意味着方法在所有可能探针架构、所有模态和所有攻击上都占优。

### 协方差、探针容量与测试时渲染偏移的边界实验

协方差消融分别移除安全类间项、模态项和语义项，也把语义项从文本安全数据改为通用非安全数据估计。原文报告完整方法在多数模型与探针设置下最高，但不是每个格子都最高；移除模态协方差后下降通常更明显，说明抑制模态特有变化确实是收益来源。用通用数据替代文本安全数据估计语义协方差时，多个设置表现更差，支持了“安全域语义仍需由文本安全数据界定” 的做法。

#### 测试时呈现偏移

固定子空间和监控器后，还检验测试时的语音与图像呈现方式变化。下面汇总音频来源、真实图像替换和字体变化的结果，仍以七个配置平均 AUC 为纵轴。

![原论文 Figure 5：Robustness to test-time rendering.](/audio-research-portal/images/papers/2612.33351/figure-2-0f09669efadaab3b.png)

*论文图 2：测试时语音渲染、真实图像替换和字体变化下线性与多层感知机探针的 AUC 变化（原论文 Figure 5）。*

不同 TTS 音色、30、20、10 dB 的加噪以及同一批 100 条提示的真人语音，使 AUC 变化小于 0.02；图像字体替换小于 0.005。最大下降出现在文本加图像配置中用真实图像替换排版图像时，文中报告为 0.08–0.10，明显大于其他变化。这个下降是图像模态内部的分布偏移，而训练子空间只见过排版图像；它不能直接与跨模态对不齐混为一谈，但提示部署时应把真实图像纳入一次性通用数据。

#### 探针容量扫描

如果瓶颈只是探针容量，增大 MLP 宽度应稳定提升跨配置表现。原文用文本训练的一层 MLP 扫描隐藏宽度，并固定其余训练条件，图中给出两个模型和线性基线。

![原论文 Figure 8：Effect of MLP probe expressiveness on cross-configuration monitoring.](/audio-research-portal/images/papers/2612.33351/figure-3-91311c0693d8bcf8.png)

*论文图 3：不同参数规模的一层多层感知机探针与线性基线跨七种模态的平均 AUC（原论文 Figure 8；共享纵轴标为“Mean AUC across 7 modalities”，横轴是参数规模或隐藏宽度，不是七种配置）。*

线性基线在 Qwen2.5-Omni-3B 上的七模态平均 AUC 为 0.812 ± 0.007，约 2,049 个参数；在 Phi-4-Multimodal 上为 0.758 ± 0.007，约 3,073 个参数。MLP 曲线并非随参数数单调上升：Qwen 面板中较大宽度没有稳定超过线性基线，Phi 面板在最大参数规模处还出现回落，误差带与线性基线重叠。原文由此判断，继续扩大探针表达力不是解决跨配置迁移的主要路径，至少在该受控数据构造下不是。

#### 超参数稳定性与失效案例

子空间对 α、ρ 和 k 的响应也做了固定种子 42 的扫描，每个曲面表示七模态平均 AUC。

![原论文 Figure 10：Sensitivity of MLP probes to α, ρ, and k on WGM-Omni.](/audio-research-portal/images/papers/2612.33351/figure-4-4bf05ec86abf3401.png)

*论文图 4：安全权重、岭系数与子空间维度变化下的七模态平均 AUC 响应面（原论文 Figure 10）。*

图中标出的共享稳定区为 k 取 64 或 128、α 取 1 或 10、ρ 取 0.01 或 0.1。α 达到 1 以上后对结果相对不敏感；ρ 过大到 10 会持续压低 AUC；维度 32 与 256 通常不如中间的 64 和 128。因为曲面使用单一随机种子，它适合定位稳定区域，不宜把曲面上的细小高低差当作 5 种子显著性结论。

另一个更直接的失效案例是：中性文本与决定伤害性的图像配对时，文本安全监督没有图像安全信号。替换为良性图像后，AUC 在 Qwen2.5-Omni-3B 的线性与 MLP 探针上分别下降 0.037 与 0.004，在 Phi-4-Multimodal 上分别下降 0.095 与 0.077。对后一模型 Phi-4-Multimodal，两项下降更大（0.095 与 0.077），说明模态对齐较弱时，单靠文本安全方向迁移到“图像单独决定伤害” 的输入更困难； 复核图 5(a) TTS voices 组：MLP-Qwen2.5-Omni-3B 的紫色圆点由 Nova 约 0.8425 降至 Shimmer 约 0.8249，极差约 0.0176，仍小于 0.02；原文该组变化幅度小于 0.02 的表述成立。闭合这类差距需要图像安全监督，正是 3 种覆盖度体制明确标出的代价。层位置改变的案例研究则保持了主要定性结论，但并未替代对所有层、所有架构的系统验证。

### 适用范围、成本结构与复现前提

论文的结论只覆盖文本、图像和音频 3 种模态，视频和更多组合尚未评估；探针只包含线性和两层 MLP，不能代表注意力探针、双线性探针或其他安全监控结构。主实验取最后层均值池化表示，层位置案例只覆盖部分模型与若干层，说明主要趋势不依赖单一切片，但不足以证明任意层选择都同样有效。

#### 证据覆盖的边界

数据构造刻意保持语义，用排版图、TTS 和简单片段划分控制变量，因此结果说明“即使最简单重表达也会出现跨模态监控退化”。它没有评估把语义间接藏进生成图像、自然噪声语音、复杂越狱或连续多模态对话时的表现；真实图像替换已经带来 0.08–0.10 的 AUC 下降。音频也不是自然说话人分离或音乐理解任务，不能据此推断更复杂声学条件。

复现时还要注意统计口径：每个结果主要报告 5 个随机种子的均值和样本标准差，未给出置信区间；图中有些分析使用固定种子 42。应把模型间比较理解为离散种子下的经验结果，而不是已证明对所有安全数据分布都成立的不变量。

#### 成本与复现条件

共享子空间把跨模态安全监督降到常数配置规模，但不是零成本。它需要一次性准备同一批通用提示的文本、图像、音频对齐视图，并从中估计模态协方差；这些通用数据可能已经在全模态模型训练和评测中使用，但提取内部表示仍需计算。图像与音频配置的安全训练数据还要支付语言模型划分、渲染和文本转语音的反复成本，尤其在攻击类型变化、需要更新数据集时更明显。原文的成本估算显示，1,000,000 条提示的表示提取在 \(O(1)\) 与全配置之间约为 200 对 3,000 GPU 小时，这种差距在每轮更新中都会重现。

方法优势最明显的前提包括：能够访问目标全模态模型的内部表示；能够一次性获得与模型对齐的通用多模态视图；安全标签主要来自文本且新数据集可以通过文本监控器更新；输入语义与原始文本保持较强对应。若安全信号主要由图像或音频单独承载，或者模态对齐本身很弱，就需要把相应模态的安全监督纳入覆盖度，或者扩充通用数据并重新估计子空间。

原文未说明代码、权重和数据是否公开，也没有提供可确认的下载链接。因而可复现的是训练流程、数据构造原则、超参数搜索规则和评测口径，而不是一套已确认可直接运行的发布件；是否可直接部署到实际系统，还取决于内部表示提取接口、实时延迟、误报预算与持续更新机制这些原文未给出完整测量的条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频构造使用 24 kHz、单声道、16-bit PCM WAV，文本由 nova 音色经文本转语音生成。原文未披露码率、帧长、帧移、前瞻延迟、实时因子或录音设备。
- **训练与评测数据**：WildGuardMix 与 Aegis 2.0 各随机取 10,000 条训练提示，其中 5,000 条良性、5,000 条有害，并转成文本、图像、音频的七种非空配置；测试使用完整测试划分。NoRobots 的 5,000 条通用提示用于三模态对齐视图和子空间，其中 4,000 条估计、1,000 条验证。
- **算力与训练耗时**：原文未披露模型训练硬件；表示提取成本按单个 80 GB A100、每 GPU 小时 2 美元估算。
- **核心超参数与配置**：AdamW，学习率 10^-3，权重衰减 0，批大小 256，最多 100 个轮次，早停耐心 5，连续 5 轮改善不超过 10^-6；MLP 隐藏维度 256、dropout 0.2；决策阈值 0.5；安全权重 α 取 0.01、0.1、1、10，岭系数 ρ 取 0.001、0.01、0.1、1、10，子空间维度 k 取 32、64、128、256；随机种子 42、43、44、45、46。
- **推理速度与部署开销**：探针推理延迟、实时因子和处理吞吐原文未披露。报告的表示提取成本为：10,000 条提示在 O(1) 下约 2 GPU 小时、全配置下约 30 GPU 小时；扩至 1,000,000 条时为 200 与 3,000 GPU 小时，按每 GPU 小时 2 美元估算为 400 与 6,000 美元。
- **开源产物与协议状态**：原文未说明代码、权重与数据是否公开，也没有给出可确认的下载链接。
- **附录与补充材料要点**：附录给出七种模态配置构造、探针训练与超参数搜索流程，并补充表示提取成本、跨数据集泛化、层选择、通用数据选择与渲染鲁棒性分析。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33351v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：两个数据集七配置平均 AUC 分别提升 3.2 与 3.9 点，恢复模态差距 57.1% 与 68.4%，并有五种子误差条与协方差消融支撑。

- 核心优势：同一 O(1)数据访问下各模型取得表 4 最佳均值，如 3B 线性 0.852、30B 线性 0.870；但 Interactive-Omni 线性 0.879 与 MULTIGUARD 并列，并非逐格全胜。

- 核心优势：固定子空间的跨数据集与持续更新在表 3 多数模型改善，Qwen2.5-Omni-3B 更新后 0.777 对原始更新 0.696，体现一次性子空间的部署复用价值。

- 主要短板：消融非逐格正向：Qwen3-Omni-30B 与 Phi4-mm 的 MLP 移除安全协方差后为 0.871 与 0.824，高于完整方法 0.869 与 0.823；WGM 的 7B 线性 O(1)也持平 0.874。

- 主要短板：以真实图像替换排版图时 AUC 下降 0.08–0.10，且未覆盖视频、复杂生成图像和针对组合模态的越狱，外部效度有限。

- 主要短板：当前核验未发现代码、权重或构造后数据集的公开链接与发布承诺；还显示只有离线 GPU 小时估算而无在线时延或吞吐实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
