---
title: "Dahlia: An MLLM-Based Metric for Fine-Grained Text-Audio Alignment in Text-to-Audio Generation"
date: 2026-12-02
draft: false
tags: [文本到音频生成, 多模态学习, 模型评估]
categories: [论文速递]
description: "针对文本到音频生成中全局嵌入相似难以捕捉事件包含与时间顺序等细节的问题，Dahlia 用冻结对齐证据与分布编码预测样本相关先验以校准大模型分数分布，在 XACLE、RELATE 与 Clotho 三套基准秩相关分别达 65.1、60.0 与 63.5 且九列中八列最好，代价是依赖 30B 量级大模型推理且仅在域内相关性上验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41822"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Dahlia 如何校准大模型打分分布以评价细粒度文本音频对齐"
paper_digest_original_title: "Dahlia: An MLLM-Based Metric for Fine-Grained Text-Audio Alignment in Text-to-Audio Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41822v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41822v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41822v1.pdf"
paper_digest_primary_task: "文本到音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.text-to-audio","label":"文本到音频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对文本到音频生成中全局嵌入相似难以捕捉事件包含与时间顺序等细节的问题，Dahlia 用冻结对齐证据与分布编码预测样本相关先验以校准大模型分数分布，在 XACLE、RELATE 与 Clotho 三套基准秩相关分别达 65.1、60.0 与 63.5 且九列中八列最好，代价是依赖 30B 量级大模型推理且仅在域内相关性上验证。"
paper_digest_reader_sections: [{"heading":"文本到音频生成为何需要细粒度语义对齐评价","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Dahlia 如何用对齐证据校准大模型打分分布","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频到文本对齐与打分分布编码如何构造联合表征","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自适应先验混合与期望打分如何训练与推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三套基准上与人类判断的一致性提升来自何处","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉混合、去掉证据分支会损失多少相关性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、代价与可复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Neurogica Inc.","Keio University"],"name":"Shuitsu Koyama"},{"affiliations":["Keio University"],"name":"Hiroki Nishimaki"},{"affiliations":["Keio University"],"name":"Koki Seno"},{"affiliations":["Keio University"],"name":"Yusuke Takagi"},{"affiliations":["Keio University"],"name":"Hina Kogure"},{"affiliations":["Keio University"],"name":"Yuiga Wada"},{"affiliations":["Neurogica Inc."],"name":"Shunya Nagashima"}]
paper_digest_abstract_sha256: "8f9f492ee8573203e99bb2bcbcac8e02b5d50d7cc5dced2e5f4aff21f5d843ed"
paper_digest_sidecars: {"citation.bib":{"sha256":"4625f0b84c7ff4764db1d8e75059d1478817091fe9a683c48e55ce5f0f15decb","url":"/audio-research-portal/client/papers/2026-12-02/2611-41822/citation.bib"},"citation.json":{"sha256":"4e108641f6b2c95b2427ca8caf0c89d0842a0bf99844f0f18c432124e4eb754b","url":"/audio-research-portal/client/papers/2026-12-02/2611-41822/citation.json"},"citation.ris":{"sha256":"f93883c5887ef2bb0c087e0ca7173f7b98e18493f81066b048d6ee3a5cf06b4f","url":"/audio-research-portal/client/papers/2026-12-02/2611-41822/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"88baf780e036809bf139c98459a1dc8f05d46f54b70f2cc7668fd2e9434fb87e","url":"/audio-research-portal/client/papers/2026-12-02/2611-41822/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6974ed89f45ef8dbe734a4f47c45abbf3ef460a6d3ab89aeeef532a3caad7fef"
paper_digest_api_reader_plan_sha256: "1e7aa9c095925a0340826055bcde2de2b00dc8d67f09e12a39f2123de7846106"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7bf43579d12b06fa408cc1eb8830fcc21ca2f6f855584952f5fd0cc1ecd74c55"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "bde99fdb87112658ef3eeb08e289ea0356a4f0ae0a3fab8b243d1b14a5cb88bc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0293ffb0e0f108388326d371059b86965b9a0bfda862512acbae48b6993364b2"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "93f593e4611cbbcbe512aac8afee62adead5ceda33e1ba826072663dca2ddb34"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Dahlia 如何校准大模型打分分布以评价细粒度文本音频对齐

> 英文题目：*[Dahlia: An MLLM-Based Metric for Fine-Grained Text-Audio Alignment in Text-to-Audio Generation](https://arxiv.org/abs/2611.41822v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Shuitsu Koyama：Neurogica Inc.；Keio University
- Hiroki Nishimaki：Keio University
- Koki Seno：Keio University
- Yusuke Takagi：Keio University
- Hina Kogure：Keio University
- Yuiga Wada：Keio University
- Shunya Nagashima：Neurogica Inc.

## 📌 核心摘要

**问题与瓶颈：** 文本到音频生成（text-to-audio generation, TTA）以文本提示为输入，以音频波形为输出，评测需要判断生成音频与提示在语义与事件层面的相关度（relevance, REL），而非整体音质、自然度与保真度。现有晚融合嵌入相似度指标如 CLAPScore 独立编码音频与文本再算全局相似，难以捕捉细粒度事件有无与时序一致性。早融合指标如 RELATE-Score 用 BYOL-A 与 RoBERTa 加 BLSTM 做跨模态交互，在特定分布有效但跨数据集泛化波动大。直接用多模态大语言模型（multimodal large language model, MLLM）生成数值分数同样不可靠，分数词元对数几率分布随样本变化并存在数字符号偏置，直接取期望易偏。

**核心思路与方法架构：** 与直接取 MLLM 分数期望的基线相比，Dahlia 的实质增量是保留 MLLM 推理的同时引入显式嵌入对齐证据，对样本相关的分数分布做自适应校准而非直接回归。沿单条样本看，文本提示与候选音频先送入骨干 MLLM Qwen3-Omni-30B-A3B-Instruct 得到 K + 1 个分数词元的对数几率向量，其中 K = 10，经归一化得到原始分数分布。并行一路中，冻结的 BEATs 音频编码器输出帧级表示经均值池化，冻结的 all-mpnet-base-v2 文本编码器输出经注意力掩码均值池化与 L2 归一化，两者投影到 d = 64 的共享空间并构造 4 个对齐词元，覆盖原向量、差绝对值与逐元乘积。分数分布编码（Score Distribution Encoding, SDE）模块把每个分数值连同其概率、对数几率与独热编码构成分数词元，与 [CLS] 及对齐词元一起送入两层 Transformer 编码器，从 [CLS] 预测混合系数、校准温度与高斯先验的中心和宽度，再经温度缩放与高斯先验混合后取期望得到最终分数，训练目标为预测分数与人工判断的平方误差，整体为无参考评测。

**关键实验与核心代价：** 在 XACLE 上，Dahlia 的 SRCC（Spearman 秩相关系数，越高越好 ↑）为 65.1，LCC（Pearson 线性相关系数，越高越好 ↑）为 67.1，Kendall τb（Kendall 等级相关系数，越高越好 ↑）为 47.1；最强可比基线 MoEScore 对应为 64.0、68.7、46.1，仅 LCC 未居首。在 RELATE 的 test-test 划分上，Dahlia 为 60.0、60.5、42.7，高于 AQAScore 的 55.6、54.4、39.6。在 Clotho 上，Dahlia 为 63.5、62.6、46.0，高于 Human-CLAPScore 的 50.7、51.0、35.6。直接用同一提示的 Qwen3-Omni 打分在三套基准 SRCC 上仅为 43.4、39.2 与 48.7。主导收益来自两路证据互补与分布校准，消融显示去掉任一路均大幅退化且直接回归方差更大，代价是需调用 30B 量级 MLLM 求对数几率，原文未披露推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立前提是无参考的文本音频相关度评测，不覆盖整体音质与录制质量，且训练与评测均在 XACLE、RELATE 与 Clotho 的英文描述分布内，未验证长音频、流式与部署成本，论文中未提及音频试听页与开源实现。欲深究高斯先验与混合公式推导可查阅下文方法概述和架构，消融中双路去除与直接回归的负结果及定性分布校准案例可查阅下文实验结果。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本到音频生成为何需要细粒度语义对齐评价

文本到音频生成以一段文字提示为输入，输出一段与描述匹配的声音，评价目标是判断生成音频与提示在语义与事件层面是否相关，而非仅判断录音是否清晰自然。论文将这种相关性记为 REL，区别于自然度、保真度与录制质量等整体听感属性。评价采用无参考设定，即仅给定文本提示 \(x_{\text{txt}}\) 与候选音频 \(x_{\text{audio}}\)，由指标输出分数 \(\hat{y}\)，再以自动分数与人类判断之间的皮尔逊线性相关、斯皮尔曼秩相关与肯德尔 \(\tau_b\) 衡量优劣，数值越大表示与人类排序越一致。人类评价可靠但费时费力，难以规模化，因此需要与人类高度一致的自动指标。

已有主流路线之一是晚期融合，以 CLAPScore 为代表，分别用音频编码器与文本编码器得到全局向量，再计算余弦相似度作为分数。这种设计可扩展性强，但全局相似难以捕捉细粒度对应，例如是否包含目标事件、事件数量与时间顺序是否正确。原文指出，这类指标与人类判断的相关性往往偏低，容易忽略细节差异。同一家族还包括不同 CLAP 主干的变体与在人类数据上微调的版本，但基本结构仍是独立编码后再比较，缺乏跨模态早期交互。

另一路线是早期融合，以 RELATE-Score 为代表，先用 BYOL-A 得到音频表征、用 RoBERTa 得到文本表征，再用双向长短时记忆网络进行融合。这种方式在特定基准上优于晚期融合，但跨数据集表现波动较大。原文认为原因在于交互模块与表征都训练于高度特定的分布，泛化能力受限。同样，PAM 等方法在不同基准上的排序也不稳定，说明仅靠固定嵌入或小规模交互模块难以覆盖多样化的文本到音频评价需求。

多模态大语言模型提供了更强的跨模态推理能力，近期出现了把大模型当作评价者的方法，例如 AQAScore 把对齐判断转化为音频问答，以回答是的概率作为分数，MoEScore 则采用混合专家结构参与挑战。然而，直接让模型生成数字分数与人类的一致性仍然偏低，分数词元的对数几率分布会随样本呈现单峰或多峰等不同形态，还存在符号偏置，即某些数字词元被异常放大。若直接对原始分布求期望，容易被形状变化与偏置带偏。与此同时，基于嵌入的显式对应信号虽不充分，却能提供互补的跨模态证据，这正是 Dahlia 试图结合的两路信息。

### Dahlia 如何用对齐证据校准大模型打分分布

#### 3 个模块如何分工

Dahlia 为无参考指标，输入为文本提示 \(x_{\text{txt}}\) 与候选音频 \(x_{\text{audio}}\)，输出为校准后的期望分数 \(\hat{y}\)。系统包含三部分，音频到文本对齐模块负责从冻结编码器抽取显式跨模态证据，打分分布编码模块负责把大模型分数分布与对齐证据沿离散分数轴联合建模，自适应混合负责用样本相关的先验校准分布后再求期望。主干大模型采用 Qwen3-Omni-30B-A3B-Instruct，最大分值 \(K\) 在全部实验中固定为 10，因此分数词元共 \(K + 1\) 个，即 0 至 10 共 11 个等级。

#### 1 秒样本的端到端走向如何汇合

以 1 秒音频为例，整条流程可理解为两条支路汇合后再校准。上支路把音频与文本分别送入冻结编码器并投影到 64 维共享空间，构造 4 个对齐词元。下支路把同一对文本与音频送入大模型，得到 11 个分数词元的对数几率向量 \(\hat{\ell}_{\text{MLLM}}\) 及其归一化分布 \(p_{\text{MLLM}}\)。两路词元与一个类别标记一起送入两层 Transformer 编码器，由类别表征预测 4 个样本相关参数，再用高斯先验与温度系数校准原始分布，最后对校准分布求期望得到分数。

为了建立晚期融合、早期融合与本文方法的直观对比，可以先看论文给出的总览示意，该图把两类传统路线与新方法放在同一生成音频与同一文本查询下比较，右侧并列 3 个自动分数与底部人类判断，下文结合图中波形、椭圆覆盖关系、箭头走向与颜色标记具体说明各分支的输入输出与分数含义。

[![原论文 Figure 1：Overview of Dahlia, an MLLM-based automatic evaluation metric for TTA generation.](https://arxiv.org/html/2611.41822v1/eyecatch.png)](https://arxiv.org/html/2611.41822v1/eyecatch.png)

*论文图 1：总览示意中晚期融合早期融合与本文方法在同一输入下的分数对比，右侧人类判断为参照（原论文 Figure 1）。*

图中左上为生成音频的蓝色波形，左中文本查询以 Dogs and cats 开头，中部有两个大椭圆分别标注晚期融合与早期融合，晚期融合内含 CLAPScore 分支，早期融合内含 Qwen3-Omni 分支，紫色 Dahlia 横跨两者交叠区。右侧分数栏显示 CLAPScore 为 9.5 并标红叉，Qwen3-Omni 为 8.3 并标红叉，本文方法为 5.3 并标绿勾，右下人类判断为 4.9。底部虚线框展示 3 个带星级标注的对齐示例，表明本文分数最接近人类，传统两路均明显偏高。

### 音频到文本对齐与打分分布编码如何构造联合表征

#### 对齐词元如何显式保留差异与一致

对齐模块的输入同样是候选音频 \(x_{\text{audio}}\) 与文本 \(x_{\text{txt}}\)，音频侧用冻结的 BEATs 抽取帧级表征后做平均池化，文本侧用冻结的 all-mpnet-base-v2 经注意力掩码平均池化并做归一化，分别得到池化向量 \(\bm{a}\) 与 \(\bm{t}\)。两者经不同投影矩阵映射到共享的 64 维空间并做层归一化，得到 \(\bm{c}\) 与 \(\bm{r}\)。该分支所有预训练编码器在训练中保持冻结，仅投影层与后续编码器参与更新，从而保留通用表征的稳定性。

\[\bm{A}_{\mathrm{A2C}}=[\,\bm{c};\,\bm{r};\,|\bm{c}-\bm{r}|;\,\bm{c}\odot\bm{r}\,]\in\mathbb{R}^{4\times d}.\]

该式把投影后的音频向量 \(\bm{c}\) 与文本向量 \(\bm{r}\) 拼接为 4 个 \(d\) 维词元，依次为自身、对方、绝对差与按位乘，构成 \(\mathbb{R}^{4 \times d}\) 矩阵。拼接保留各自原始信息，绝对差对距离敏感，当两向量接近时接近零向量，远离时幅值增大，按位乘则突出同向维度的一致性。极端情况下，若音频与文本完全无关，差向量大而乘积小，联合表征呈现显著差异模式，若完全匹配则差接近零而乘积接近平方。4 个词元随后与类别标记及分数词元一起送入编码器，为样本相关参数提供显式的对应证据。

#### 分数分布为何不直接求期望而要编码

大模型侧把提示 \(x_{\text{prompt}}\) 送入 Qwen3-Omni，得到 11 个分数词元的对数几率 \(\hat{\ell}_{\text{MLLM}}\)，归一化后为 \(p_{\text{MLLM}}\)。提示要求模型判断音频是否包含描述中的声音事件，以及当描述给出顺序时时间顺序是否一致。直接对该分布求期望会受形状变化与符号偏置影响，例如多峰分布会在极端分数处堆积质量，导致期望偏离人类。因此，分布编码模块不把分布坍缩为标量，而是为每个分数 \(i\) 构造一个分数词元，联合建模分布形态与对齐证据。

\[\bm{s}_{i}=W_{s}\left[p_{\mathrm{MLLM}}(i);\,\hat{\ell}_{\mathrm{MLLM}}(i)/K;\,\bm{e}_{i}\right]+\bm{b}_{s}+\bm{u}_{i},\]

该式对每个分数 \(i\) 把三部分拼接后再经线性映射，输入包括该分数的概率 \(p_{\text{MLLM}}(i)\)、除以 \(K\) 缩放后的对数几率 \(\hat{\ell}_{\text{MLLM}}(i) / K\) 与分数的独热向量 \(\bm{e}_{i}\)，再加偏置 \(\bm{b}_{s}\) 与可学习位置嵌入 \(\bm{u}_{i}\)。除以 \(K\) 使对数几率与概率、独热处于相近量级，避免大数值主导训练。另有可学习类型嵌入区分 3 类词元。当某分数概率异常偏高而对齐证据不支持时，编码器可在上下文中察觉不一致，为后续自适应先验提供依据，类别表征最终经线性层预测 4 个原始参数。

为了看清对齐词元、分数词元与参数预测之间的张量走向，可以查看论文给出的结构图，该图从左到右展示了冻结编码器、可训练投影、分布编码器与先验混合的完整路径，包含上下两条支路与右侧高斯先验和校准柱状，下文结合图中图标、箭头与柱状示意解释各模块的输入输出与汇合位置。

[![原论文 Figure 2：Architecture of Dahlia.](https://arxiv.org/html/2611.41822v1/model.png)](https://arxiv.org/html/2611.41822v1/model.png)

*论文图 2：对齐模块分布编码模块与自适应混合的参数预测及期望求解路径（原论文 Figure 2）。*

图中左上对齐模块内文本经 MPNet、音频经 BEATs 各自进入可训练投影，图中标注的 MPNet 与正文所述 all-mpnet-base-v2 对应，冰块图标表示冻结编码器，火焰图标表示可训练投影，随后经减法与乘法符号构造多路箭头汇入中部纵向的分布编码模块。左下大模型分支输入同一对文本与音频，输出 0 至 10 的紫色柱状，峰值集中在 8 与 9。中部模块输出 \(\hat{\mu}\)、\(\hat{\sigma}\)、\(\hat{\lambda}\) 与 \(\hat{\tau}\) 4 个参数，上方高斯曲线标注中心与宽度，下方校准柱状经混合后求和得到 \(\hat{y}\)，完整呈现从证据到期望的执行路径。

### 自适应先验混合与期望打分如何训练与推理

#### 样本相关高斯先验如何构造

分布编码器输出的类别表征经线性层得到 4 个原始参数，再经约束变换得到有界参数，其中 \(\hat{\lambda}\) 经反软正函数映射到 0 至 1 之间，\(\hat{\mu}\) 经 S 形函数乘以 \(K\) 落在 0 至 10 范围，\(\hat{\sigma}\) 与 \(\hat{\tau}\) 经软正函数保证为正，后者另加 \(10^{-3}\) 避免除零。\(\hat{\mu}\) 与 \(\hat{\sigma}\) 决定先验的中心与宽度，\(\hat{\lambda}\) 控制混合强度，\(\hat{\tau}\) 调整原始分布的锐度。这种参数化使每个样本拥有独立的校准强度，而不是共用全局温度或固定权重。

\[\hat{q}(i)=\frac{\exp\!(-\frac{(i-\hat{\mu})^{2}}{2\hat{\sigma}^{2}})}{\sum_{j=0}^{K}\exp{\!(-\frac{(j-\hat{\mu})^{2}}{2\hat{\sigma}^{2}})}},\quad i=0,\ldots,K.\]

该式以 \(\hat{\mu}\) 为中心、\(\hat{\sigma}\) 为宽度构造离散高斯先验，分子为负平方距离除以 2 倍方差的指数，分母为 0 至 \(K\) 求和的归一化项，使 11 个分数上的 \(\hat{q}(i)\) 和为 1。直觉上，先验把质量集中在模型认为合理的分数附近，起到平滑与纠偏作用。当 \(\hat{\sigma}\) 很小时先验尖锐，仅中心附近有质量，当 \(\hat{\sigma}\) 很大时先验趋于平坦，对原始分布约束很弱。先验随后在对数域与温度校准后的大模型分布混合，引导最终分布向合理区域收缩。

#### 混合分布如何求期望与反传梯度

得到先验后，需要对原始对数几率做温度缩放并在对数域混合，以同时缓解形状变化与符号偏置。温度系数直接除原始对数几率，混合系数在两者之间权衡，混合后的对数几率再经归一化得到校准分布，最终期望即为预测分数。训练目标为预测分数与人类分数之间的平方误差，梯度经期望、归一化、混合与先验参数一路回传至编码器与投影层，而大模型与音频文本编码器保持冻结。

\[\hat{\ell}(i)=\hat{\lambda}\,\frac{\hat{\ell}_{\mathrm{MLLM}}(i)}{\hat{\tau}}+(1-\hat{\lambda})\,\log\hat{q}(i),\quad i=0,\ldots,K,\]

该式对每个分数 \(i\) 计算校准对数几率 \(\hat{\ell}(i)\)，第一项为 \(\hat{\lambda}\) 乘以温度缩放后的大模型对数几率，第二项为 \(1 - \hat{\lambda}\) 乘以先验对数的加权和。当 \(\hat{\lambda}\) 接近 1 时保留更多大模型判断，接近 0 时更依赖对齐证据驱动的先验。当 \(\hat{\tau}\) 大于 1 时原始分布被压平，减小极端峰的影响，小于 1 时则变尖锐。混合在对数域进行，相当于几何加权，归一化后得到兼顾推理与证据的分布，直接决定期望分数的位置。

\[\hat{y}=\sum_{i=0}^{K}i\,p(i).\]

该式对校准分布 \(p\) 求期望，即每个分数 \(i\) 乘以其概率后求和，输出连续分数 \(\hat{y}\)，范围在 0 至 10 之间。若校准分布为单峰且集中在 6 附近，期望接近 6，若分布平坦则期望趋向中间值，若双峰则期望落在两峰之间。期望运算可微，平方误差损失对其求导后，经归一化雅可比回传至 \(\hat{\lambda}\)、\(\hat{\tau}\)、\(\hat{\mu}\) 与 \(\hat{\sigma}\)，再进一步更新编码器与投影参数，实现样本自适应的校准学习。推理时同样只需一次大模型前向与一次轻量编码器前向，无需自回归采样或分块流式缓存，原文未报告延迟与吞吐。

参数冻结边界清晰，所有预训练编码器保持冻结，包括 BEATs、文本编码器与 Qwen3-Omni 主干，仅训练投影矩阵、分数映射、位置与类型嵌入、两层 Transformer 与输出线性层。编码器结构为模型维度 64、四注意力头、前馈维度 128、GELU 激活、丢弃率为 0.1 与后层归一化，对齐投影维度同样为 64。训练采用 Adam 优化器，一阶矩系数为 0.9，二阶矩系数为 0.999，学习率为 \(10^{-3}\)，权重衰减为 \(10^{-4}\)，批大小为 256，最多 500 轮，验证集无提升 16 轮后学习率乘以 0.5，耐心为 50 轮早停，结果在 3 个随机种子上平均。

### 三套基准上与人类判断的一致性提升来自何处

#### 评测协议与公平性前提是什么

实验使用 XACLE、RELATE 与 Clotho 3 套基准，分别用训练集训练模型、验证集调超参、测试集评估指标性能，其中 RELATE 取 test-test 划分。评价指标为斯皮尔曼秩相关 \(\rho\)、皮尔逊线性相关 \(r\) 与肯德尔 \(\tau_b\)，三者均为越大越好，表格表头统一标注 [%]，数值为相关系数乘以 100 后的 100 分制表示。基线覆盖 RELATE-Score、PAM、不同 CLAP 主干的 CLAPScore 及其 MS 与 LAION 变体、在 RELATE 上用人类判断微调的 Human-CLAPScore、同提示直接打分的 Qwen3-Omni，以及仅在单基准可运行的 AQAScore 与 MoEScore，缺失处以横线表示不可执行或数据不可用。Dahlia 报告 3 个随机种子的均值与标准差，其余基线仅报告单点，人类分数均为事件相关性标注，而非 MOS 听测，论文未报告听众规模与置信区间。

#### 主结果在 3 个数据集上如何分布

下表为 XACLE 上的精简结果，保留全部 11 行与 XACLE 三列，便于核对该基准上的最强收益与唯一未胜出列，RELATE 与 Clotho 的列在下一张精简表中呈现，两表合在一起覆盖原文完整 Table 1 的全部行列，下文先剖析 XACLE 的数值关系。

| Metrics[%] | XACLE ρ | XACLE r | XACLE τb |
| --- | --- | --- | --- |
| RELATE-Score | 33.5 | 34.2 | 22.9 |
| PAM | 20.9 | 22.9 | 14.2 |
| CLAPScore | 33.3 | 37.2 | 22.8 |
| CLAPScore-MS | 34.0 | 41.2 | 23.3 |
| CLAPScore-LAION | 39.6 | 47.2 | 27.2 |
| Human-CLAPScore | 42.6 | 49.3 | 29.5 |
| Qwen3-Omni [25] | 43.4 | 46.6 | 35.1 |
| AQAScore [8] | – | – | – |
| MoEScore [17] | 64.0 | 68.7 | 46.1 |
| Dahlia | 65.1 ± 0.2 | 67.1 ± 0.8 | 47.1 ± 0.2 |

在当前展示的 XACLE 三列可比行中，Dahlia 秩相关为 65.1，肯德尔为 47.1，在同列中最好，较 MoEScore 分别高 1.1 个百分点与 1.0 个百分点。但线性相关 67.1 低于 MoEScore 的 68.7，低 1.6 个百分点，这是九列中唯一未胜出列。其余嵌入方法明显偏低，例如 RELATE-Score 三项为 33.5、34.2 与 22.9，CLAPScore-LAION 为 39.6、47.2 与 27.2，Human-CLAPScore 为 42.6、49.3 与 29.5，Qwen3-Omni 直接打分为 43.4、46.6 与 35.1，均与 Dahlia 存在较大差距。

下表为 RELATE 与 Clotho 上的精简结果，同样保留全部 11 行，列覆盖两个数据集的六列，与上一张 XACLE 精简表互补，共同还原原文完整 Table 1 的定量全貌，便于核对跨基准的一致性与最大增益，下文集中讨论这两套基准的提升幅度。

| Metrics[%] | RELATE ρ | RELATE r | RELATE τb | Clotho ρ | Clotho r | Clotho τb |
| --- | --- | --- | --- | --- | --- | --- |
| RELATE-Score | 35.1 | 35.5 | 24.3 | 20.1 | 19.3 | 13.5 |
| PAM | 19.9 | 19.9 | 13.5 | 13.3 | 13.4 | 9.5 |
| CLAPScore | 19.9 | 22.7 | 13.6 | 41.3 | 41.8 | 28.5 |
| CLAPScore-MS | 42.5 | 45.3 | 29.0 | 37.4 | 39.2 | 26.0 |
| CLAPScore-LAION | 41.6 | 43.9 | 28.8 | 41.9 | 43.1 | 28.2 |
| Human-CLAPScore | 46.1 | 49.0 | 32.4 | 50.7 | 51.0 | 35.6 |
| Qwen3-Omni [25] | 39.2 | 41.9 | 31.8 | 48.7 | 46.5 | 39.4 |
| AQAScore [8] | 55.6 | 54.4 | 39.6 | – | – | – |
| MoEScore [17] | – | – | – | – | – | – |
| Dahlia | 60.0 ± 0.6 | 60.5 ± 0.6 | 42.7 ± 0.5 | 63.5 ± 0.8 | 62.6 ± 1.0 | 46.0 ± 0.6 |

在当前展示的六列可比行中，Dahlia 均为最好。在 RELATE 上三项为 60.0、60.5 与 42.7，较 AQAScore 的 55.6、54.4 与 39.6 分别高 4.4 个百分点、6.1 个百分点与 3.1 个百分点。在 Clotho 上三项为 63.5、62.6 与 46.0，较 Human-CLAPScore 的 50.7、51.0 与 35.6 分别高 12.8 个百分点、11.6 个百分点与 10.4 个百分点。同时，Human-CLAPScore 已在 RELATE 上用人类判断微调，仍被拉开差距，而 CLAPScore 在 Clotho 尚可但在 RELATE 偏低，说明单一全局相似难以兼顾细粒度对齐。综合两张精简表，Dahlia 在九列中八列最好，一列次好，且 3 套基准的秩相关均为最好。

#### 定性案例如何显示分布校准的作用

为了理解数值提升背后的分布变化，可以看论文给出的 XACLE 成功案例，该图并列原始与校准后的分数分布、人类分数与两个 CLAP 变体的预测，并给出文本内容与事件缺失细节，下文结合横轴分数、纵轴概率与右侧分数框解释校准前后的形态差异。

[![原论文 Figure 3：Qualitative results on the XACLE dataset.](https://arxiv.org/html/2611.41822v1/qualitative-1.png)](https://arxiv.org/html/2611.41822v1/qualitative-1.png)

*论文图 3：成功案例中原始多峰分布经校准转为单峰并接近人类分数的对比（原论文 Figure 3）。*

图中横轴为 0 至 10 的分数，纵轴为概率，蓝色为原始大模型分布，红色为校准后分布，黑色虚线为人类分数 6.00，红色点线为预测 6.03，两线在 6 处几乎重合。文本为一位女性用西班牙语或葡萄牙语说话并伴随盘子碰撞声，实际音频缺失盘子声且更像键盘敲击，顺序也不符，因此人类仅给 6.00。原始分布呈多峰，在 1 处约 0.34 与在 8 处约 0.63 堆积质量，校准后转为单峰，主要质量在 6 处约 0.50 与在 5 处约 0.27，期望为 6.03。右侧显示 CLAPScore-MS 为 9.20，Human-CLAPScore 为 7.47，均明显偏高，表明仅靠全局相似会高估部分匹配的样本。

### 去掉混合、去掉证据分支会损失多少相关性

消融设置以完整模型为对照，变体包括去掉混合后直接回归的两种实现，分别经平均池化与经类别标记预测分数，去掉大模型分布后以均匀分布替代、仅保留对齐证据预测先验，以及去掉对齐模块后仅用大模型对数几率。所有变体均在 3 套基准上报告均值与标准差，评价仍用 3 个相关系数，重点观察秩相关下降幅度与波动变化，以判断两路证据与混合机制各自的贡献。

下表为消融实验的完整结果，行对应完整模型与 4 个变体，列覆盖 3 套基准上的 3 个相关系数，数值均为多次运行的均值与标准差，完整保留直接回归、均匀替代与仅用对数几率 3 种对照，便于对比证据缺失与混合缺失的损失，下文定量说明归因与方差变化。

| Metrics[%] (a) Dahlia (full) | XACLE ρ 65.1 ± 0.2 | XACLE r 67.1 ± 0.8 | XACLE τb 47.1 ± 0.2 | RELATE ρ 60.0 ± 0.6 | RELATE r 60.5 ± 0.6 | RELATE τb 42.7 ± 0.5 | Clotho ρ 63.5 ± 0.8 | Clotho r 62.6 ± 1.0 | Clotho τb 46.0 ± 0.6 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (b) w/o score blending (direct, mean pool.) | 63.5 ± 1.4 | 65.6 ± 2.5 | 45.5 ± 1.3 | 58.7 ± 1.3 | 58.9 ± 1.4 | 41.6 ± 1.0 | 59.3 ± 2.6 | 56.8 ± 3.4 | 42.4 ± 2.2 |
| (c) w/o score blending (direct, CLS) | 63.7 ± 0.7 | 65.9 ± 1.8 | 45.6 ± 0.7 | 59.0 ± 1.2 | 58.9 ± 1.5 | 41.9 ± 1.0 | 60.4 ± 2.7 | 57.8 ± 3.9 | 43.2 ± 2.3 |
| (d) w/o MLLM score distribution (uniform) | 48.4 ± 0.3 | 49.0 ± 0.2 | 33.7 ± 0.3 | 51.8 ± 0.5 | 49.7 ± 0.4 | 36.2 ± 0.3 | 45.5 ± 2.9 | 43.8 ± 2.8 | 31.6 ± 2.2 |
| (e) w/o A2C-Align (logits only) | 56.7 ± 0.1 | 58.6 ± 0.2 | 40.2 ± 0.1 | 51.4 ± 0.3 | 52.3 ± 0.4 | 36.2 ± 0.3 | 56.5 ± 0.6 | 55.5 ± 0.9 | 40.3 ± 0.5 |

完整模型在 3 套基准的秩相关上保持最好，去掉任一路证据均带来大幅下降。去掉大模型分布后，秩相关在 3 套基准上分别降至 48.4、51.8 与 45.5，较完整模型低约 16.7 个百分点、8.2 个百分点与 18.0 个百分点，最大降幅达 18.0 个百分点。去掉对齐模块后，秩相关降至 56.7、51.4 与 56.5，最大降幅为 8.6 个百分点。保留两路证据但去掉混合时，较强的直接回归变体在秩相关上低 1.4 个百分点、1.0 个百分点与 3.1 个百分点，在线性相关上低 1.2 个百分点、1.6 个百分点与 4.8 个百分点，且波动明显增大，例如 Clotho 线性相关的标准差从 1.0 增至 3.9，表明混合不仅提升均值还稳定了训练。

未验证的消融包括最大分值、投影维度、注意力头数与前馈维度的敏感性，以及温度与混合系数的单独作用，论文未报告仅调整先验宽度或仅做温度缩放的效果。方差方面，完整模型在 3 套基准上的标准差均在 1.0 以内，而直接回归变体在 Clotho 上标准差达 2.2 至 3.9，说明联合建模与混合对稳定性的贡献在小数据或难样本上更为明显。所有消融仍在域内训练测试，未涉及跨数据集零样本迁移，因此归因结论限于同分布设定。

### 结论成立的前提、代价与可复现边界

结论成立于特定问题界定之内，即只评价文本与音频在事件语义与顺序上的相关性，不评价自然度、保真度与录制质量。方法采用无参考设定，无需参考音频，训练与测试均在各自基准的划分内完成，属于域内学习，而非跨数据集零样本。相关性提升依赖于大模型推理与显式对齐证据的结合，若任一路缺失，秩相关会下降 8 个百分点以上，因此结论不适用于仅有单一证据或完全未训练混合模块的情形。

部署代价方面，推理需一次 30B 量级大模型前向得到 11 个分数的对数几率，再经轻量编码器预测参数并混合求期望，计算与显存开销显著高于余弦相似度计算。原文未披露采样率、帧长、步长、通道数、码率、前瞻延迟、RTF、TTFA 与显存占用，也未说明流式分块或缓存策略，因此实时性与端侧可行性无法判断。评价仅用已有基准的人类相关性标注，未开展 MOS 听测，未报告听众数与置信区间，未使用神经代理指标对照，失效案例除一例成功定性外未系统分析。

代码、权重与数据三件事需区分看待，原文未说明代码是否开源、权重是否提供下载、系统是否可直接运行，本次亦未收到可用资源绑定，无法确认可直接运行，复现需按正文描述自行实现。未提供试听页，无法对照听感。若任务需要细粒度事件与顺序判断且能承担大模型推理成本，可考虑此类校准方法，若仅需快速粗排或端侧实时运行，轻量嵌入相似度仍是更经济的选择，选型时应在相关性收益与计算代价之间权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、通道数与码率，前瞻延迟、RTF 与 TTFA 均未报告，无法判断流式与实时性
- **训练与评测数据**：训练使用 XACLE、RELATE 与 Clotho 各自训练集，验证集调超参，测试集评估，RELATE 取 test-test 划分，语种与时长原文未披露
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练步数与耗时，仅说明批大小为 256、最多 500 轮、早停耐心为 50
- **核心超参数与配置**：主干为 Qwen3-Omni-30B-A3B-Instruct 并冻结，BEATs 与文本编码器冻结，分布编码器为两层 Transformer 编码器，模型维度为 64，四注意力头，前馈维度为 128，GELU 激活，丢弃率为 0.1，对齐投影维度为 64，最大分值为 10，优化器为 Adam，学习率为 0.001，权重衰减为 0.0001
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存，推理需一次大模型前向得到 11 个分数对数几率并经轻量编码器与混合计算期望，30B 量级主干开销显著高于嵌入相似度方法
- **开源产物与协议状态**：原文未说明代码是否开源、权重是否提供下载、系统是否可直接运行，本次亦未收到可用资源绑定，无法确认可直接运行
- **附录与补充材料要点**：原文未披露附录证明、补充消融、许可限制或失效案例，仅报告主结果、消融与一例成功定性

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.41822v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在XACLE、RELATE与Clotho三套公开基准上SRCC分别为65.1、60.0与63.5均居对比最高并报告三种子均值标准差。

- 核心优势：五组直接消融证实MLLM分布与A2C-Align证据缺一不可，去单路最多下降18.0与8.6且校准降低Clotho方差。

- 主要短板：全文未提供第一方代码、模型权重、数据集链接与在线演示且无可验证官方HTTPS资源。

- 主要短板：完整MLLM评估提示文本未披露，训练数据规模预处理与硬件时长等复现细节缺失较多。

- 主要短板：需调用30B量级MLLM求对数几率却未披露任何推理时延吞吐与硬件规格实测。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
