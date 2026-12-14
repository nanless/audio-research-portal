---
title: "ImIBR: Inter-modal Information Bottleneck Reconstruction Framework for Robust Multimodal Learning with Incomplete Modalities"
date: 2026-12-14
draft: false
tags: [多模态情感极性分析, 多模态学习, 对比学习, 注意力机制]
categories: [论文速递]
description: "针对模态缺失提出按缺失与可用模态成对提纯信息向量并以查询变换器重建的方法，在情感、电影类型与手写数字任务的完整与多种缺失条件下取得更优精度并以消融验证双向约束与重建监督的必要性与代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18843"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "缺失模态下如何用成对信息瓶颈提纯重建线索"
paper_digest_original_title: "ImIBR: Inter-modal Information Bottleneck Reconstruction Framework for Robust Multimodal Learning with Incomplete Modalities"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18843v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18843v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18843v1.pdf"
paper_digest_version_manifest_sha256: "ade058724a7c02f8532979ed3599e0f7e525aef4de5876bd417348f437728abf"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对模态缺失提出按缺失与可用模态成对提纯信息向量并以查询变换器重建的方法，在情感、电影类型与手写数字任务的完整与多种缺失条件下取得更优精度并以消融验证双向约束与重建监督的必要性与代价。"
paper_digest_reader_sections: [{"heading":"缺失为何破坏互补，直觉与主流路线的物理瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"成对分组、提纯、重建与融合的完整数据走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双向互信息约束如何同时压噪与保真","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练目标、掩码增强与推理执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"固定缺失与随机缺失下的精度与误差对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、重建保真度与计算开销的联合验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署限制与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sun Yat-sen University Cancer Center, Guangzhou 510060, China"],"name":"Shiqin Han"},{"affiliations":["School of Computer Science, South China Normal University, Guangzhou 510631, China"],"name":"Yuxia Lin"},{"affiliations":["School of Electronics and Information Technology, Sun Yat-sen University, Guangzhou 510006, China"],"name":"Haifeng Hu"},{"affiliations":["School of Computer Science, South China Normal University, Guangzhou 510631, China"],"name":"Sijie Mai"},{"affiliations":["Sun Yat-sen University Cancer Center, Guangzhou 510060, China"],"name":"Huiyan Luo"}]
paper_digest_abstract_sha256: "ee20be1cf40cbc629bfd896a73f8092236773895cec58f0922d81c4d658ed3b3"
paper_digest_sidecars: {"citation.bib":{"sha256":"449f4f82a0c587d57a10a089743a2e4ee47cd0b05de68dadcfc204411a3fd0eb","url":"/audio-research-portal/client/papers/2026-12-14/2612-18843/citation.bib"},"citation.json":{"sha256":"d068bb47ef176569e0de5a01526e5e80fa4f4b061e78ab16b0845a035a3f39a0","url":"/audio-research-portal/client/papers/2026-12-14/2612-18843/citation.json"},"citation.ris":{"sha256":"8b037689397b0f2726a128b8d6a6996a45dd26d90d37300b046b8961315b251f","url":"/audio-research-portal/client/papers/2026-12-14/2612-18843/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3367da46786561de5fe43f04031898dc6296299647127785de2e2d68c8f1e2d9","url":"/audio-research-portal/client/papers/2026-12-14/2612-18843/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "18ec20ddd5da1e6188541efcfb4f8f031de0802306953719ac1ee4e5886cab9b"
paper_digest_api_reader_plan_sha256: "85148ba4796ad2fa1d427c58d34dd58a0b2dbbb4e483e30f0e9c1f790403e744"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3fca700e236e1e986850f965057d8e27b79f1b5ff5a3025b1f0050610ca1345c"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9d8f289d721614b6f2b577bdd6eb2335a553393eef2fe97c810ce27f06efa226"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8bc83684ca9c22a52b7c3943e744c8f99e6c88e41e8839f467dce292e5fa3ec8"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e832bb20c597edf9e8f6701b9027dcb21fa87e621b4fbb7f68adf3c4582601cb"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 缺失模态下如何用成对信息瓶颈提纯重建线索

> 英文题目：*[ImIBR: Inter-modal Information Bottleneck Reconstruction Framework for Robust Multimodal Learning with Incomplete Modalities](https://arxiv.org/abs/2612.18843v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Shiqin Han：Sun Yat-sen University Cancer Center, Guangzhou 510060, China
- Yuxia Lin：School of Computer Science, South China Normal University, Guangzhou 510631, China
- Haifeng Hu：School of Electronics and Information Technology, Sun Yat-sen University, Guangzhou 510006, China
- Sijie Mai：School of Computer Science, South China Normal University, Guangzhou 510631, China
- Huiyan Luo：Sun Yat-sen University Cancer Center, Guangzhou 510060, China

## 📌 核心摘要

**问题与瓶颈：** 多模态学习需对齐语言、视觉与声学等信号并融合预测情感得分或类别，理想输入是多模态齐全的序列，现实中常因传感器失效、传输丢失或隐私约束而缺失部分模态，导致互补信息减少与性能下降。现有路线分为直接合成缺失模态的生成式补全与学习缺失鲁棒表示两类，前者能生成逼真 raw 数据但优化目标未显式约束跨模态语义关联，后者多将观测模态信息无差别传播到缺失端，容易混入与目标无关的模态特有噪声。论文据此提出以模态间信息瓶颈为原则目标来指导重建，而非直接由可用模态合成缺失模态。

**核心思路与方法架构：** 与直接合成缺失模态的常规重建相比，增量是将每个缺失模态与每个完备模态配对成组，为每组学习一个信息向量，再经双重互信息约束提纯后统一重建。沿语言缺失的 3 模态样本看，视觉与声学表示先经成对瓶颈得到 \(Z_{v \to l}\) 与 \(Z_{a \to l}\)，每个瓶颈用对角高斯编码器输出均值与对数方差并经重参数采样，同一目标的信息向量拼接为 \(H_{s}\)。随后模态专属 Query Transformer 以可学习查询聚合 \(H_{s}\) 并输出重建特征，补齐缺失位后与保留的观测表示按固定顺序拼接，经多层感知机融合与预测器得到结果。训练用重建损失直接监督特征误差，被掩码的目标表示仅用于计算 \(L_{InfoNCE}\) 与 \(L_{recon}\)，推理时无法访问缺失真值，当 \(S\) 为空时 \(L_{IB}\) 与 \(L_{recon}\) 置零，原文未说明各预训练编码器冻结范围，整体为离线处理，未声称流式或实时约束。

**关键实验与核心代价：** 在 CMU-MOSI 完整设置下，ImIBR 的 Acc7 为 50.7，Acc2 为 90.5，F1 为 90.5，MAE 为 0.585，Corr 为 0.874。在 CMU-MOSEI 完整设置下，Acc7 为 56.0，Acc2 为 88.0，F1 为 88.0，MAE 为 0.481，Corr 为 0.819。固定缺失平均值上，CMU-MOSI 的 Acc2 为 78.4，F1 为 78.4，Acc7 为 36.8，CMU-MOSEI 的 Acc2 为 83.1，F1 为 82.8，Acc7 为 49.6，IEMOCAP 的 WA 为 75.4，UA 为 75.0。跨任务上，AVMNIST 平均准确率为 97.67，MM-IMDb 平均 F1-Micro 为 56.01。计算代价上，MM-IMDb 的 GFLOPs 为 1.4184，Params 为 5.5338 M，AVMNIST 的 GFLOPs 为 0.4580，Params 为 3.5805 M，均为原文报告值，未实测延迟或吞吐。

**适用边界与深读导览：** 结论在 3 模态情感与 2 模态数字、电影类型任务的设定缺失率与随机缺失率下成立，语言缺失时下降最大，表明结论依赖语言主导的语义分布，未覆盖强噪声采集、开放域缺失或端侧部署。训练采用随机掩码模拟缺失，推理无缺失真值监督，缺代码与权重使复现依赖超参数表与文字流程。建议深读时对照成对瓶颈的压缩与保留目标如何共同决定重建保真度，并核查固定缺失下个别条件落后、噪声下文本 MSE 例外与 AVMNIST 参数量逆向的成因。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 缺失为何破坏互补，直觉与主流路线的物理瓶颈

多模态情感与类型判断依赖语言、视觉与声学在语义层面的互补，传感器故障、传输丢包、隐私限制或采集条件受限会使部分模态整段缺失。缺失不仅减少信息量，更改变模态共现分布，使直接在完整数据上学习的对齐与融合关系在测试时系统性偏移，模型易把可用模态的特有噪声当作缺失模态的证据。

以往处理分为两类，一类用生成对抗网络、变分自编码器或扩散模型直接合成缺失模态的原始数据或特征，另一类学习对缺失更稳健的高级表示。两类工作多把观测模态的信息不加区分地推向缺失端，缺少一个统一准则来回答保留多少才是恰好够用。本文把问题表述为如何从可用模态抽取既能最大保留缺失目标特有信息，又不引入无关噪声并保留跨模态互补线索的紧凑表示。

下图对照了两种思路的差异，左侧为以往路径，右侧为本文路径，阅读时先看箭头起点与终点，再看中间是否经过提纯环节，有助于理解后文成对分组的动机。

![原论文 Figure 1：Comparison between conventional reconstruction and our ImIBR.](/audio-research-portal/images/papers/2612.18843/figure-1-9a92d5c896fff427.png)

*论文图 1：以往直接合成缺失模态与本文先经信息瓶颈提纯再重建的对照示意（原论文 Figure 1）。*

该对照说明以往路径由语言表示直接分叉到视觉重建网络与声学重建网络，得到重建视觉与重建声学，声学端标有缺失。本文路径在同一分叉后先经过视觉信息瓶颈网络得到 \(Z_{l\to v}\) 类信息向量、声学信息瓶颈网络得到 \(Z_{l\to a}\) 类信息向量，再分别进入各自重建网络。多出的中间层正是后文双向互信息约束的作用点，其输出不再是源模态的复制，而是面向目标缺失模态的最小充分提纯。

### 成对分组、提纯、重建与融合的完整数据走向

记完整模态集合为 \(M\)，每个模态输入为 \(U_{m}\)，其形状为 \(T_{m}\) 行 \(d_{m}\) 列，其中 \(T_{m}\) 为序列长度，\(d_{m}\) 为输入特征维度。在给定缺失模式下，可用集合记为 \(O\)，缺失集合记为 \(S\)，二者互不相交且并集为 \(M\)。模型目标是由可用集合预测标签 \(\hat{y}\)，情感强度为连续分值，情绪与手写数字为单标签分类，电影类型为多标签分类。

单模态编码先把各模态映射到共享维度 \(d\)，得到 \(X_{m}\)。语言分支用预训练语言模型加投影，声学与视觉在情感任务中用一维时域卷积加变换器或多层感知机，手写数字用二维卷积下采样加瓶颈分布头，电影类型用双层感知机加分布头。特征维度表显示语言多为 768 维或 1024 维，声学为 74 维或 512 维，视觉为 47 维、35 维或 1024 维，共享维度 \(d\) 在情感任务中原文未披露具体数值。

下图以语言缺失的 3 模态为例展示端到端走向，阅读时沿从左到右的箭头追踪可用表示如何变为重建表示，再与保留表示汇合，注意虚线与实线的含义区分训练监督与推理可用。

![原论文 Figure 2：Overview of ImIBR in a representative trimodal setting with the language modality missing.](/audio-research-portal/images/papers/2612.18843/figure-2-00eaf564aafcd5b1.png)

*论文图 2：以语言缺失为例的三模态提纯、重建、融合与预测完整流程（原论文 Figure 2）。*

该流程说明可用视觉与声学表示先分别进入成对模态间信息瓶颈，得到 \(Z_{v\to t}\) 与 \(Z_{a\to t}\)，二者沿序列维度拼接为 \(H_{s}\)，其形状为可用源数目 \(K\) 行 \(d\) 列。当语言缺失而视觉与声学可用时 \(K\) 等于 2，拼接结果为 2 行 \(d\) 列的向量序列。查询变换器用与目标模态绑定的可学习查询从该变长序列中聚合目标相关线索，输出重建语言表示 \(\hat{X}_{t}\)，再与保留的视觉 \(X_{v}\) 与声学 \(X_{a}\) 按固定模态顺序拼接，经融合网络与预测器得到 \(\hat{y}\)。训练时真实目标 \(X_{t}\) 仅用于计算对比与重建监督，推理时不可见。

### 双向互信息约束如何同时压噪与保真

对每个可用源 \(o\) 与缺失目标 \(s\) 组成的一对，编码器输出对角高斯分布的均值 \(\mu_{o\to s}\) 与方差 \(\sigma^{2}_{o\to s}\)，再以重参数化采样得到信息向量 \(Z_{o\to s}\)。该向量类型为连续隐变量，形状为 \(d\) 维，其随机性来自标准正态噪声，梯度可经均值与方差回传。理想的信息向量应保留源中与目标相关的部分，丢弃仅属于源的细节。

为实现该目标，训练对同一向量施加方向相反的两个互信息要求。一方面最大化它与真实缺失目标 \(X_{s}\) 的互信息，使重建有据可依，原文以批量内对比损失作为下界代理，正样本为同一下标的配对，负样本为同批其余目标表示，相似度用共享对比空间的余弦相似度，温度 \(\tau\) 取值为 1。另一方面最小化它与源观测 \(X_{o}\) 的互信息，以标准正态为变分先验的上界代理压制源特有冗余，强度由非负系数 \(\beta\) 控制。

教学例子，仅示意平均过程，不引入新证据。假设某批缺失对集合含 2 对，一对的对比损失为 0.6，另一对为 0.4，则该批信息瓶颈对比项的平均为 0.5，再乘以 \(\beta\) 与外层 \(\lambda\) 进入总损失。该平均先在有效源目标对集合 \(P\) 上求均值，再与重建损失与任务损失相加，输出去向分别是更新瓶颈编码器、查询变换器与融合预测器的参数。极端取值直觉是 \(\beta\) 过大易连目标线索一并压缩，\(\beta\) 过小则源噪声长驱直入，二者都经重建误差与任务误差反映出来。

重建侧把同一目标的所有可用源信息向量拼接为 \(H_{s}\)，形状为 \(K\) 行 \(d\) 列，送入与目标绑定的查询变换器得到 \(\hat{X}_{s}\)。该模块可处理变长输入，当多个模态同时缺失时对每个目标独立执行一次。融合侧保留可用模态的原始表示，用重建表示替换缺失位置，再按固定顺序拼接，经多层感知机融合与预测，情感强度用平均绝对误差类损失，情绪与数字用交叉熵类损失，电影类型用二元交叉熵类损失。

### 训练目标、掩码增强与推理执行路径

总损失由三部分组成，任务损失保证最终判别正确，重建损失直接监督重建表示与真实缺失表示的平方误差，信息瓶颈损失包含压缩项与对比项并分别由 \(\lambda\) 与 \(\beta\) 加权。当缺失集合为空时，瓶颈损失与重建损失置零，模型退化为常规完整模态训练与推理。参数更新边界是单模态编码、瓶颈编码、查询变换器、融合网络与预测器均参与训练，先验为固定标准正态而不更新。

训练时采用随机掩码模拟缺失以增强数据，情感任务的缺失率定义为 1 减去所有样本可用模态数之和除以 3 倍样本数。教学例子，仅示意公式计算。假设 3 个样本可用数分别为 3、2、1，和为 6，分母为 9，则缺失率为 1 减去 6 除以 9，等于 0.333。该计算的输入是每样本可用计数向量，输出是标量缺失率，去向是控制每轮约 80% 小批保留 3 模态、10% 遮蔽一模态、10% 遮蔽 2 模态，同批共享同一掩码，相邻话语位置独立采样。

双模态任务按可用性评估 3 种情形，仅第一模态可用、仅第二模态可用与双模态均可用。手写数字视觉为必要时调整的 28 × 28 灰度图，音频为 20 × 20 梅尔频率倒谱谱表示。电影类型用处理好的文本与海报特征向量并按训练统计归一化，完整配对在数据集层面保留，缺失仅经可用向量在训练与评测时模拟。

推理与训练的方向差异在于训练时目标表示可见并参与对比与重建监督，推理时对缺失目标不可见，只能由可用源的信息向量经查询变换器重建，再与可用表示融合预测。执行路径不是自回归逐帧生成，而是一次前向得到整条目标表示，缓存与分块细节原文未披露。超参按数据集分别设置，重建权重、瓶颈权重与对比权重在不同任务上取值不同，验证集上经 50 次随机网格搜索选优后固定最优组合重复 5 次取平均。

### 固定缺失与随机缺失下的精度与误差对比

评测协议按划分与指标方向组织公平性。情感强度用七分类精度 \(Acc7↑\)、二分类精度 \(Acc2↑\)、二分类 \(F1↑\)、平均绝对误差 \(MAE↓\) 与相关系数 \(Corr↑\)，中性样本在计算二分类指标时排除。情绪识别用加权精度 \(WA\) 与非加权精度 \(UA\)，后者为各类别精度平均，每类权重相等。手写数字用不同可用配置下的分类精度及其平均，电影类型用先跨样本与标签累计真正例、假正例与假反例再算微平均精度、召回与 \(F1\) 的 \(F1\)-Micro。均为客观计算指标，所给材料未见人工听测或平均意见分。

下表为固定缺失下的基线对照完整原表，阅读时先看行头的模型名，再看列头的可用组合与平均列，同一划分下逐项比较，注意上升未必更好，误差类指标越低越好。

| ( g ) ImIBR | 87.6/87.6/55.4 | 78.2/77.5/44.3 | 78.1/77.3/42.2 | 87.9/87.9/56.1 | 87.9/87.9/56.0 | 78.9/78.3/43.7 | 83.1/82.8/49.6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Results on IEMOCAP |  |  |  |  |  |  |  |
|  | WA/UA | WA/UA | WA/UA | WA/UA | WA/UA | WA/UA | WA/UA |
| MMIN(Zhao, Li, and Jin 2021) | 66.6/68.0 | 52.5/51.6 | 56.6/59.0 | 72.7/73.6 | 72.9/75.1 | 64.0/65.4 | 64.2/65.5 |
| IF-MMIN(Zuo et al. 2023) | 67.0/68.2 | 52.0/50.4 | 55.0/53.2 | 72.7/73.6 | 74.1/75.4 | 65.3/66.5 | 64.3/64.6 |
| CIF-MMIN(Liu et al. 2024) | 68.0/69.3 | 53.3/51.3 | 56.3/58.4 | 73.2/74.0 | 74.3/75.7 | 65.7/66.9 | 65.1/65.9 |
| ADMC(Zhang et al. 2025) | 71.4/74.1 | 59.8/57.2 | 59.2/61.6 | 75.2/78.5 | 74.1/76.6 | 72.1/72.9 | 68.6/70.2 |
| MoMKE(Xu, Jiang et al. 2024) | 77.8/78.4 | 58.6/54.7 | 70.3/71.4 | 77.9/77.8 | 79.9/79.5 | 68.9/67.7 | 72.2/71.6 |
| TMDC(Zhuang et al. 2026) | 77.9/78.4 | 59.2/55.3 | 70.5/71.4 | 78.2/78.3 | 80.0/81.5 | 70.2/69.9 | 72.7/72.5 |
| ImIBR | 77.0/77.4 | 71.2/69.4 | 73.2/73.2 | 79.1/79.0 | 78.5/79.0 | 73.2/71.8 | 75.4/75.0 |

该表后半部分展示情绪数据的固定缺失结果，列为仅语言、仅视觉、仅声学、语言加视觉、语言加声学、视觉加声学与平均，单元格为加权精度与非加权精度并列。平均列上本文为 75.4 与 75.0，高于两阶段去噪补全的 72.7 与 72.5 以及混合专家知识的 72.2 与 71.6，平均意义上占优。但并非每列皆胜，例如仅语言时本文为 77.0 与 77.4，低于两阶段去噪补全的 77.9 与 78.4，仅视觉时本文为 71.2 与 69.4，高于后者的 59.2 与 55.3，说明优势集中在视觉或声学单独可用等弱模态情形。未胜出的列与负结果须与平均最优一并报告，不可只提平均。

下表为完整模态训练时是否使用掩码增强的对照，行仅两条，列为七分类精度、二分类精度与平均绝对误差，数值越大对精度越好、对误差越小越好。

| Model | Acc7↑ | CMU-MOSI Acc2↑ | MAE↓ |
| --- | --- | --- | --- |
| W/O Mask | 46.7 | 88.0 | 0.634 |
| ImIBR | 50.7 | 90.5 | 0.585 |

该表显示无掩码时为 46.7、88.0 与 0.634，本文掩码增强后为 50.7、90.5 与 0.585，七分类精度提升 4.0 个百分点，二分类精度提升 2.5 个百分点，误差下降 0.049。该对照隔离的是训练期模拟缺失这一因素，缺失对照是掩码策略的有无，而非瓶颈约束的有无，因此不能把该增益重复归因于互信息约束。结合缺失率定义可知完整模态训练仍保留约 10% 遮蔽一模态与 10% 遮蔽 2 模态的小批，推理时完整输入仍受益于更紧凑的跨模态表示。

### 消融、重建保真度与计算开销的联合验证

消融设计每次移除一个监督来源，分别对应最大化项、最小化项、整体瓶颈与重建项，固定其他设置后观察情感 2 数据集的变化。下表为 2 数据集上的完整消融，列按数据集分组，每组为七分类精度、二分类精度与平均绝对误差，方向分别为越高越好、越高越好与越低越好。

| Model | Acc7↑ | CMU-MOSI Acc2↑ | MAE↓ | Acc7↑ | CMU-MOSEI Acc2↑ | MAE↓ |
| --- | --- | --- | --- | --- | --- | --- |
| W/O LInfoNCE | 49.6 | 88.9 | 0.624 | 54.7 | 88.1 | 0.487 |
| W/O LKL | 49.7 | 88.4 | 0.581 | 55.0 | 88.0 | 0.489 |
| W/O LIB | 46.1 | 88.9 | 0.656 | 54.7 | 87.9 | 0.518 |
| W/O Lrecon | 48.4 | 88.6 | 0.614 | 54.5 | 87.8 | 0.494 |
| ImIBR | 50.7 | 90.5 | 0.585 | 56.0 | 88.0 | 0.481 |

该表显示本文在 CMU-MOSI 上为 50.7、90.5 与 0.585，在 CMU-MOSEI 上为 56.0、88.0 与 0.481。移除对比项后 MOSI 七分类精度降至 49.6，二分类精度降至 88.9，说明目标保真不足会使重建偏离真实缺失。移除压缩项后 MOSI 七分类精度降至 49.7，MOSEI 降至 55.0，说明源冗余会污染融合。整体移除瓶颈后 MOSI 七分类精度降至 46.1，降幅达 4.6 个百分点，MOSEI 平均绝对误差升至 0.518。移除重建后 2 数据集七分类精度分别降至 48.4 与 54.5，证实直接特征监督不可替代。多因素同变时只报联合差异，同一增量不在不同小节重复归因。

#### 瓶颈分工与重建执行顺序

按原文执行过程，每个缺失模态与每个可用模态组成独立源目标对，编码器对可用表示预测均值与方差并经重参数化采样得到信息向量。该向量受双重约束，一路以变分上界压缩源信息以抑制跨模态冗余，另一路以批量内对比下界保持与真实缺失表示的互信息，使紧凑表示既保留目标语义又不搬运无关细节，为后续重建提供最小充分输入。

重建时把来自全部可用源的向量沿序列维拼接为 Hs，再送入各缺失模态专属的查询变换器，以可学习查询 Qs 聚合变长输入并恢复缺失特征。得到完整表示集合后保留可用原始表示并替换缺失位置，按固定模态顺序拼接后经融合网络与预测器输出结果。训练以任务损失加 α 加权的重建损失与 λ 加权的瓶颈损失联合优化，完整输入时瓶颈与重建损失置零，掩蔽表示仅在训练期参与监督。

![原论文 Figure 3：Acc2 and MAE w.r.t. the impact of reconstruction loss weight α and inter-modal information…](/audio-research-portal/images/papers/2612.18843/figure-3-d71b70d44414df23.png)

*论文图 3：重建权重与信息瓶颈权重变化时二分类精度与平均绝对误差的敏感性曲线（原论文 Figure 3）。*

子图甲显示重建权重变化时的二分类精度在 0.6 附近为 90.2，在 0.7 附近降至 88.4，在 1.0 时为 88.6，呈先升后降。子图乙显示对应平均绝对误差在中间权重处约为 0.570 至 0.573，两端回升至 0.585 附近。子图丙显示瓶颈权重变化时的精度在 0.5 附近达 90.4，在 0.3 附近为 89.0，在 0.7 附近为 89.0，波动相对平缓。子图丁显示对应误差在 0.565 至 0.578 之间窄幅波动。例外是过大重建权重偏向恢复冗余细节，与最小充分目标冲突，因此适度加权最优。

从机理看，适度重建权重鼓励利用互补信息学习准确表示，过大则偏向恢复冗余细节并与最小充分目标冲突。瓶颈权重从小增大时过滤作用增强，表示更紧凑并对齐重建所需语义，超过一定范围后可用模态无法提供更多目标语义，增益趋于平缓，这与信息瓶颈保留充分目标关联并抑制跨模态干扰的动机一致。

#### 分布可视化与定量保真度

下图为视觉缺失时原始与重建表示的分布可视化，测试集上以视觉为缺失目标并用语言与声学生成对应信息表示。阅读时先看图例 3 类点的颜色，再看紫色与浅蓝色团块相对红色团块的距离，注意该图只反映相对贴近程度，不直接给出数值误差，定量比较仍需结合均方误差表。

![原论文 Figure 4：Visualization of the original representations and the reconstructed reconstructions.](/audio-research-portal/images/papers/2612.18843/figure-4-88c45c261ab4aa3b.png)

*论文图 4：原始表示与有无信息瓶颈约束重建表示的二维分布可视化（原论文 Figure 4）。*

该可视化说明带约束重建的紫色点团更靠近红色原始点团，无约束重建的浅蓝色点团整体偏离更远，支持瓶颈约束提升保真度的判断。图例把紫色记为 ImMIR，与正文方法名 ImIBR 存在一字之差，此处按像素拼写如实指出，不作猜测性配平。该图为定性证据，不能替代误差数值，定量保真度以下表均方误差为准。

| Model | Text | CMU-MOSI Visual | Acoustic | Text | CMU-MOSEI Visual | Acoustic |
| --- | --- | --- | --- | --- | --- | --- |
| Noise | 0.6960 | 0.4150 | 0.0098 | 0.7061 | 0.2088 | 0.0108 |
| W/O LIB | 0.7850 | 0.4730 | 0.0110 | 0.7948 | 0.3494 | 0.0119 |
| ImIBR | 0.6980 | 0.3970 | 0.0092 | 0.7095 | 0.2070 | 0.0100 |

该表显示在 CMU-MOSI 上本文文本、视觉与声学误差为 0.6980、0.3970 与 0.0092，低于去瓶颈的 0.7850、0.4730 与 0.0110，其中视觉降幅最大。在 CMU-MOSEI 上本文为 0.7095、0.2070 与 0.0100，同样低于去瓶颈的 0.7948、0.3494 与 0.0119。噪声设置下本文仅轻微上升，仍明显优于去瓶颈，说明提纯表示对扰动更稳健。分母为表示维度 \(d\)，分子为重建与真实之差的平方和均值，误差下降直接改善融合输入质量。

#### 开销对照与稳定性表现

下表为计算开销对照，列按数据集分组，每组为 1000000000 次浮点运算与 1000000 参数量，方向均为越低越好，行仅对比循环信息隐空间与本文两条。表前说明计算口径一致，表后评述区分运算量优势与参数互有胜负，避免把局部领先夸大为全面最优。

| Model | GFLOPs↓ | MM-IMDb Params (M)↓ | GFLOPs↓ | AVMNIST Params (M)↓ |
| --- | --- | --- | --- | --- |
| CyIN | 1.7774 | 6.1178 | 0.5582 | 3.4855 |
| ImIBR | 1.4184 | 5.5338 | 0.4580 | 3.5805 |

该表显示在 MM-IMDb 上本文为 1.4184 与 5.5338，低于循环信息隐空间的 1.7774 与 6.1178，运算量减少约 20.2%，参数减少约 9.5%。在 AVMNIST 上本文为 0.4580 与 3.5805，运算量低于对方的 0.5582，参数略高于对方的 3.4855，增幅约 2.7%。因此效率优势主要在运算量，参数在不同任务上互有胜负，不可笼统称为全面最优。标准差分析显示 5 次随机种子下七分类精度波动为 0.68，二分类精度与 \(F1\) 均为 0.34，误差波动为 0.01，相关系数波动为 0.004，表明重复运行稳定。

### 假设边界、部署限制与复现前提

方法假设缺失发生在模态级且训练时可用掩码模拟该分布，附录以部分特征缺失与高缺失率补充验证，但在传感器持续全缺、模态异步到达或分布外噪声下的表现原文未系统评测。双模态任务仅评估 3 种可用组合，情感任务固定训练缺失率为 0.1，随机缺失从 0.1 至 0.7 的外推依赖查询变换器对变长输入的适应性，缓存、前瞻窗口与流式延迟原文未披露。

#### 信息向量分工与重建执行

按原文管线，每个缺失模态与每个可用模态配对成组，每组经对角高斯编码器生成信息向量，采样沿用重参数化。向量一端以信息对比损失增大与真实缺失表示的互信息，保留目标语义，另一端以散度上界压制与源模态的互信息，滤除无关冗余。同一目标的多个向量沿序列维拼接为 \(H_{s}\)，再送入对应模态的查询变换器，以可学习查询聚合变长输入并恢复缺失特征。

训练目标分 3 路分工，重建损失直接监督恢复特征与真实缺失特征的偏差，任务损失按情感回归用平均绝对误差、按情绪与手写数字用交叉熵、按电影类型多标签用二元交叉熵，总损失再以 \(\alpha\) 加权重建项、以 \(\lambda\) 加权瓶颈项。训练时掩码表示仅用于计算对比与重建监督，推理时不可见缺失目标，空缺失集合则瓶颈与重建两项置零。情感任务每批内共享掩码组合，邻近语句位置独立采样。

#### 工程选型与复现核对

工程选型上，完整模态仍保留掩码增强，重建权重过大反而有害，瓶颈权重过大收益递减，实际部署需按数据集重搜重建、瓶颈与对比三组权重及批量与学习率。融合与预测用多层感知机，单模态编码依赖预训练语言模型与声学视觉特征抽取，特征抽取差异会改变输入分布，复现须保持与原文相同的面部、语音与文本编码流程。

复现前提分为三件事，代码是否开源、权重是否提供下载与系统是否可直接运行。所给材料未见可用资源绑定，不能写作者资源已公开。附录可见互信息上下界推导、单模态结构、数据集与指标定义、特征抽取、训练与缺失设置及补充结果，可据此重写实现。建议先复现固定缺失平均列与消融全表，再做随机缺失与重建误差对照，避免跨表混用指标判优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：手写数字音频为 8 kHz 采样并转为 20 × 20 梅尔频率倒谱系数表示，快速傅里叶变换点数为 256，跳步为 80，窗长为 256，梅尔滤波器组为 40，情感任务声学含 12 维倒谱系数与基频及极性等韵律描述，视觉语言维度见特征表且 CMU-MOSI 为 768 维、74 维、47 维而 CMU-MOSEI 为 768 维、74 维、35 维且 IEMOCAP 为 1,024 维、512 维、1,024 维，语言统一经投影进入共享维度而声学视觉经时序卷积与变换器或多层感知机编码后再经层归一化与均值池化压缩，原文未披露统一帧率与前瞻延迟。
- **训练与评测数据**：评测覆盖 CMU-MOSI 约 2,000 段视频片段并以负 3 到正 3 标注情感强度、CMU-MOSEI 超过 22,000 段视频片段并覆盖 1,000 余名说话人与 250 个话题且同样以负 3 到正 3 标注情感强度并附 6 类情绪标签、IEMOCAP 约 12 小时录音并按 5 对男女演员组织 151 组对话共 7,433 条话语且按生气高兴悲伤中性 4 类评测、AVMNIST 手写体与朗读数字配对并以 28 × 28 灰度图与 20 × 20 倒谱谱表示且训练集按 9 比 1 再分训练与验证、MM-IMDb 共 25,959 对海报情节对并按 15,552 个、2,608 个、7,799 个划分训练验证与测试且含 23 个类型标签，三模态缺失模拟以缺失率度量并在训练中固定缺失率为 0.1 且约 80 % 小批量保留三模态约 10 % 遮蔽一个模态约 10 % 遮蔽两个模态，双模态按仅首模态仅次模态与双全三种情形评测。
- **算力与训练耗时**：训练在单张 NVIDIA RTX4090 GPU 上完成并采用 CUDA 13.0 与 PyTorch 2.2.1 且以解耦权重衰减的自适应优化器优化，先以 50 次随机网格搜索在验证集上确定超参组合再以最优组合重复训练 5 次取平均，融合网络与预测器均以多层感知机实现并按固定模态顺序拼接完整表示后预测，缺失目标表示仅在训练中用于监督而在推理中不可见，邻近话语上下文使用时在各位置独立采样遮蔽且同批样本共享遮蔽模式。
- **核心超参数与配置**：五个任务批量依次为 32、32、32、64、128，学习率依次为 1e-3、1e-3、1e-5、1e-3、5e-4，权重衰减依次为 1e-5、1e-5、1e-5、1e-4、1e-4，重建权重依次为 0.6、0.2、0.8、0.4、0.5，瓶颈权重依次为 0.7、0.1、0.1、0.2、0.8，对比权重依次为 0.1、0.1、0.3、0.1、0.8，对比温度为 1 并以余弦相似度在共享对比空间计算，情感强度以平均绝对误差与均方误差优化而分类以交叉熵与二值交叉熵优化，重建以均方误差直接监督缺失模态而瓶颈以散度上界约束来源信息并以对比下界保留目标信息，成对目标按有效来源目标对平均。
- **推理速度与部署开销**：在 MM-IMDb 上为 1.4184 GFLOPs 与 5.5338 M 参数而对照方法为 1.7774 GFLOPs 与 6.1178 M 参数，在 AVMNIST 上为 0.4580 GFLOPs 与 3.5805 M 参数而对照方法为 0.5582 GFLOPs 与 3.4855 M 参数，折算在前者降低约 20.2 % 计算量并减少约 9.5 % 参数在后者降低约 18.0 % 计算量而参数增加约 2.7 %，原文未披露延迟吞吐与显存峰值故复现仍需实测，可变长查询变换器以可学习查询聚合信息向量因而能适应不同可用模态数组合。
- **开源产物与协议状态**：所给材料未给出代码权重或演示的可用链接，核验资源清单亦未发现可用绑定且仅见不可用标识，因此不能视为已公开，复现需按正文重写单模态编码瓶颈重建与融合模块并自行准备五套基准的划分与特征，任何关于作者资源当前可用或已公开的表述均不成立，来源未确认不构成对技术本身的否定。
- **附录与补充材料要点**：所见附录给出互信息上下界推导并以变分先验标准高斯约束来源信息上界且以批量内对比下界保留目标信息、单模态编码结构含语言投影与时序卷积加变换器及二维编码下采样与潜分布头、数据集划分与评测指标定义含七分类二分类调和平均平均绝对误差相关系数及加权非加权准确率及微观调和平均、特征抽取流程与掩码缺失设置、超参表与完整模态及随机缺失补充结果、重建误差与稳定性分析及固定缺失与随机缺失的对照说明、部分特征缺失与单模态剔除及多随机种子方差与计算量对照亦有记录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18843v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完整设置下 CMU-MOSI 与 CMU-MOSEI 六列指标均为数值最优且固定缺失平均值全面领先强基线。

- 核心优势：跨任务 AVMNIST 平均 97.67 与 MM-IMDb 平均 56.01 领先，并有重建 MSE 降低与掩码消融支撑机制有效性。

- 主要短板：IEMOCAP 单条件{l}的 WA77.0 低于 TMDC77.9 及{l,a}78.5 低于 80.0，且仅报 5 次种子标准差而无显著性检验。

- 主要短板：正文对 CMU-MOSI Acc2 与 CMU-MOSEI Acc7 及 MM-IMDb 最优基线的指认与同表 CyIN 数值不一致构成表文矛盾。

- 主要短板：原文未说明各预训练编码器冻结范围且共享维度与查询变换器层数头数等关键复现配置缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
