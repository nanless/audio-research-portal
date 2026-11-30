---
title: "Aligned, yet distinct: Shared--Private Factorization of Multimodal Representations with Formal Guarantees"
date: 2026-11-30
draft: false
tags: [音视频理解, 文本查询视频检索, 对比学习, 多模态学习]
categories: [论文速递]
description: "本文针对多模态共享与私有信息的可扩展分离问题，提出以均值锚点对比学习共享分支与品字形加法重建学习私有分支的 FAnchor 框架并证明块可识别性，在 Clevr-4 与 VGGSounder 上实现相当保持下更低泄漏，在 RoCOCO 上将对抗命中率降至 12% 以下且在三模态上保持线性扩展，代价是干净精度略低于微调对比基线且纠缠场景仍存权衡。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36054"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "均值锚点对比与品字形重建实现可证明的多模态共享私有分解"
paper_digest_original_title: "Aligned, yet distinct: Shared--Private Factorization of Multimodal Representations with Formal Guarantees"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36054v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36054v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36054v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.text-video-retrieval","label":"文本查询视频检索"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对多模态共享与私有信息的可扩展分离问题，提出以均值锚点对比学习共享分支与品字形加法重建学习私有分支的 FAnchor 框架并证明块可识别性，在 Clevr-4 与 VGGSounder 上实现相当保持下更低泄漏，在 RoCOCO 上将对抗命中率降至 12% 以下且在三模态上保持线性扩展，代价是干净精度略低于微调对比基线且纠缠场景仍存权衡。"
paper_digest_reader_sections: [{"heading":"共享信息必须全部且仅由共享分支携带","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结嵌入经双适配器与均值锚点完成分解流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"均值锚点对比如何实现线性扩展与块可识别","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"粗到精加法重建如何迫使私有分支只补残差","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"受控合成与真实音视频上的保持与泄漏实测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"对比目标与超参消融及计算开销核查","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与可复现性及选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, Saarland University, Germany","Max Planck Institute for Software Systems, Saarland Informatics Campus, Germany"],"name":"Huyen Vo"},{"affiliations":["Department of Computer Science, Saarland University, Germany"],"name":"María Martínez-García"},{"affiliations":["Max Planck Institute for Informatics, Saarland Informatics Campus, Germany"],"name":"Jonas Fischer"},{"affiliations":["Department of Computer Science, Saarland University, Germany","Max Planck Institute for Software Systems, Saarland Informatics Campus, Germany"],"name":"Isabel Valera"}]
paper_digest_abstract_sha256: "8b477c9ab76008f5752bb23795eb18c8cccc8aec7d1a56f9a12a14b2d660f888"
paper_digest_sidecars: {"citation.bib":{"sha256":"ed8eba6df5a91b0fe42e6a99508a712de34cd6ed3b9f6dc70c03efe91c88d832","url":"/audio-research-portal/client/papers/2026-11-30/2611-36054/citation.bib"},"citation.json":{"sha256":"b51f77f4a6c8f6cf8f2e90fde308df2ac4cdeaad8d46521dd06cc0e99fb56099","url":"/audio-research-portal/client/papers/2026-11-30/2611-36054/citation.json"},"citation.ris":{"sha256":"d994e313d1ef9d187bba33cc04271202938a6a3f30d17d21790d407ce82544b5","url":"/audio-research-portal/client/papers/2026-11-30/2611-36054/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"31deab0d0eae7f175ad56bf0c27e6086d03c17d198d3f558e6872d8212112282","url":"/audio-research-portal/client/papers/2026-11-30/2611-36054/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b4461880fc67c498ce496d9094b3db3d411072e77c5af2019c336a5d0a0ca742"
paper_digest_api_reader_plan_sha256: "57dd64966278a73b58e4c0ce5f14d21b7f982d5574b5e68d8f339ce3edddc8a2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1b9084168afb0d3ebf80e339c3c535e3a7d5c9a21f05b994143c33d866748553"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "26c6c49dfa9305de995444ef926edefe6c2e233b1b7d58fb573245495c55e78a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d234be8be55a361b1041446e921ec2de8b7a364514baba4d08c925d24b05dca1"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5934ded90b8ddf2ab2e8db8bd4577379a5db363a625fa64859da4fd4eb484b33"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 均值锚点对比与品字形重建实现可证明的多模态共享私有分解

> 英文题目：*[Aligned, yet distinct: Shared--Private Factorization of Multimodal Representations with Formal Guarantees](https://arxiv.org/abs/2611.36054v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.2/10 | 技术严谨 8.4/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 8.2/10 | 工程/实践 6.3/10


## 👥 作者与机构

- Huyen Vo：Department of Computer Science, Saarland University, Germany；Max Planck Institute for Software Systems, Saarland Informatics Campus, Germany
- María Martínez-García：Department of Computer Science, Saarland University, Germany
- Jonas Fischer：Max Planck Institute for Informatics, Saarland Informatics Campus, Germany
- Isabel Valera：Department of Computer Science, Saarland University, Germany；Max Planck Institute for Software Systems, Saarland Informatics Campus, Germany

## 📌 核心摘要

**问题与瓶颈：** 多模态表示分解要求把跨模态不变的共享信息完整装入共享表示，把剩余的模态特有信息留给私有表示，输入是各模态观测，如图像与文本对、音频与视频对或视频帧加音频加文本三元组，输出是每模态一对共享向量与私有向量。现有路线各有根本缺陷，对称 InfoNCE 等成对目标需要随模态数平方增长的计算量，固定单模态锚会遗漏非锚模态之间的共享信息，基于体积与面积的几何目标仍需选定锚或仅支持固定模态数。自监督分解方法依赖任务保持的数据增强提供私有监督，且多限于 2 个模态或成对比较，在纠缠数据中最小必要信息准则不可达，信息保持与泄漏削减之间存在固有权衡。

**核心思路与方法架构：** 与最接近的 CentroBind 及对称 InfoNCE 相比，实质增量是把对齐目标改为对齐到各模态均值构成的公共锚，并在锚空间而非各模态空间促进均匀性，再以无增强的 Matryoshka 重构学习私有部分，其余冻结编码器与轻量适配器分工保持不变。以 Clevr-4 的图像与模板文本为例，冻结编码器先输出预训练嵌入，共享适配器将其映射为单位范数共享向量，多个共享向量的算术均值归一化后得到公共锚，私有适配器将同一嵌入映射为私有向量，两个解码器分别从止梯度的锚得到粗重构并与从私有向量得到的细化项相加得到精重构。AnchorNCE 以温度与权衡系数控制对齐与均匀，所有编码器冻结而仅训练适配器与解码器，共享与私有维度在 Clevr-4 上联合取 4 至 64，条件变体把止梯度的锚拼接到私有适配器输入以只建模残差。

**关键实验与核心代价：** 在 RoCOCO 图像到文本检索中，干净 MS-COCO 5K 上的 R@1 为 FAnchor 的 50.71% 低于微调投影头 CLIP 的 58.57%，但在 Rand-voca 对抗集上 FAnchor 以 46.32% 高于该 CLIP 的 44.29%，相对下降为 8.66% 低于 24.38%，对抗首位率为 9.47% 低于 30.10%，其余三种词替换集也保持最高 R@1 与最低下降和对抗首位率。在 Clevr-4 无颜色图像与无形状文本且维度为 64 的设置中，共享纹理从文本私有表示的线性探针准确率为本文方法的至多 46% 低于全部基线超过 90% 的泄漏。在 VAST-150K 微调后零样本检索中，MSR-VTT 文本到视频 R@1 为 AnchorNCE 的 52.86% 高于 GRAM 的 52.58% 与 TRIANGLE 的 49.86%，ActivityNet 上则 GRAM 以 59.28% 高于 AnchorNCE 的 56.48%，呈现互有胜负。主导收益来自 AnchorNCE 与加性 Matryoshka 粗项，消融显示对称 InfoNCE 在 RoCOCO 图像到文本上的对抗首位率高出 2.5 至 3.4 倍，Clevr-4 上对称目标与 CentroBind 的共享泄漏显著更高。代价上 AnchorNCE 损失计算比 GRAM 快 2.3 倍、比 TRIANGLE 快 3.7 倍，序贯训练耗时为联合训练的 1.6 至 1.8 倍，推理仅需共享适配器而解码器只用于训练，全文未做人工主观听测，仅用检索与探针指标评价。

**适用边界与深读导览：** 结论成立前提是预训练编码器充分保留模态信息且冻结，仅用轻量适配器做分解，并以线性探针与余弦检索评价，真实世界中共享与私有纠缠时私有表示的独立贡献仍难分离，作者亦承认典型下游任务多依赖共享因子。未覆盖 token 级稠密预测与生成任务对私有信息的依赖验证，三模态以上仅在 VAST 系检索上验证，ActivityNet 上几何基线仍有优势。欲复核渐近分解与块可识别证明可查第 4 节与附录 A，欲对照对比目标、重构组合与超参数的完整消融可查附录 C 与第 5 节图表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/vothuckhanhhuyen/fanchor> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 共享信息必须全部且仅由共享分支携带

多模态自监督学习假设不同模态共享冗余信息， CLIP 与 ALIGN 等模型在大规模图文对上学习跨模态对齐表示。这种假设认为共享信息足以支撑下游任务，并有柏拉图表示假设呼应，即独立训练的表示会收敛到相近结构。然而图像中的球体形状、文本未提及的颜色细节、音频中的风噪声与视频中的树叶摆动等模态特有信息，同样影响预测与生成。若只保留共享部分，生成与细粒度理解会丢失关键线索，因此需要把表示显式分解为共享分支与私有分支，并能分别评估各自贡献与鲁棒性。

分解的形式化目标可表述为，给定 M 个模态的观测 x_m ，经冻结编码器得到嵌入 e_m ，再经适配器得到共享表示 s_hat_m 与私有表示 w_m ，以及跨模态锚点 a 。理想分解要求共享分支包含全部且仅包含跨模态不变信息，私有分支保留剩余的模态特有信息。违反任一侧会产生两种泄漏，私有到共享泄漏指共享分支混入模态特有属性，共享到私有泄漏指私有分支残留共享属性。评测时在冻结表示上训练线性探针，若共享探针能预测形状与纹理而不能预测私有颜色，私有探针反之，则认为分离成功。

已有路线存在 3 类具体瓶颈。第一，成对对比目标需要对比全部模态对，计算量随 M 二次增长，难以扩展到视频、音频与文本 3 模态以上场景。第二，固定单模态锚点的方法只需线性计算，但会遗漏非锚点模态之间共享的信息，几何体积与面积类目标仍需与选定锚点对比或仅支持固定模态数。第三，基于互信息的分解方法依赖任务保持的数据增强来提供私有学习信号，要求增强保留任务相关细节，且多限于 2 模态或模态对，无法捕获全局共享信息。在真实数据中共享与特有信息纠缠，最小充分信息准则不可达，保持与泄漏之间存在固有权衡，超参必须能显式调节该权衡。

本文要解决的核心是在冻结预训练嵌入上实现可扩展且可证明的分解。共享侧用全部模态输出的算术均值作为公共锚点，以单次对比实现线性扩展，并用单个超参 λ 调节对齐与均匀性的相对权重。私有侧不依赖增强，而是先从共享锚点粗重建嵌入，再用私有表示精修残差，并以停止梯度隔离两个分支的梯度流。理论上证明该对比目标在负样本无穷时分解为对齐项与均匀项，并实现任意模态数的块可识别。实验需在可控合成与真实音视频上验证保持与泄漏的权衡，并在对抗检索与 3 模态对齐上检验鲁棒性与扩展性。

### 冻结嵌入经双适配器与均值锚点完成分解流水线

下图给出 FAnchor 的整体数据流向，左侧为冻结编码器与两种适配器，中间为均值锚点与两个损失，右侧为加法解码与重建目标。阅读时先沿黑色前向箭头看主路径，再看紫色损失输入与粉色停止梯度，最后看绿色可选层次连接，有助于理解梯度隔离与残差补充的设计意图。图中火焰标记为可训练模块，雪花标记为冻结模块，条纹块表示除输出层外共享权重，圆圈加号表示向量相加。

[![原论文 Figure 1：FAnchor overview. Frozen pretrained encoders map the inputs \\mathbfx_m, m\\in\\1,2\\ (image and…](https://arxiv.org/html/2611.36054v1/architecture.png)](https://arxiv.org/html/2611.36054v1/architecture.png)

*论文图 1：冻结编码器经共享适配器汇入均值锚点并经加法解码重建的双分支分解流程（原论文 Figure 1）。*

像素显示顶部图像 x_1 为灰色背景上的棋盘纹理小球，底部文本 x_2 描述青色物体与棋盘纹理。两路分别经 Encoder_1 与 Encoder_2 得到条形嵌入 e_1 与 e_2 ，蓝色共享适配器输出 s_hat_1 与 s_hat_2 并汇入中央锚点 a 。橙色私有适配器输出 w_1 与 w_2 ，经私有解码器得到 e_hat_1_w 与 e_hat_2_w ，锚点经锚点解码器得到 e_hat_1_a 与 e_hat_2_a ，每路相加后与右侧原始 e_1 与 e_2 比较形成私有损失。紫色 L_shared 与 L_private 分别接收共享与重建输入，粉色虚线表示停止梯度，绿色虚线为可选的条件连接，将锚点拼接到私有适配器输入。

与最近的分解基线相比， FAnchor 保留冻结编码器与轻量多层感知机适配器的做法，替换了三处核心设计。一是以均值锚点对比替换成对对称对比，将复杂度从二次降为线性。二是以品字形加法重建替换依赖增强的互信息界与显式正交正则，无需设计保持任务信息的增强。三是以停止梯度加可选层次条件替换联合纠缠训练，实现梯度隔离。信号规格方面， Clevr-4 嵌入为 1,024 维，共享与私有维度在 4 、 8 、 16 、 32 、 64 间联合变化，隐藏维度为 256 ，层数为 3 。 VGGSounder 嵌入为 1,024 维，共享为 256 维，私有为 64 维，隐藏为 512 。 RoCOCO 嵌入为 512 维，共享与私有均为 256 维，重建目标均为归一化嵌入。

以 Clevr-4 无颜色图像与完整文本这一对样本贯穿流程为例，教学例子假设共享维度取 64 。冻结 CLIP-RN50 输出 1,024 维的 e_1 与 e_2 ，共享适配器各输出 64 维归一化向量 s_hat_1 与 s_hat_2 ，其算术均值再归一化得到 64 维锚点 a 。私有适配器由 e_m 或拼接停止梯度后的 a 得到 64 维 w_m ，锚点解码器与私有解码器各输出 1,024 维分量，相加得到重建嵌入。训练时共享损失只更新共享适配器，私有损失更新私有适配器与解码器。推理检索时仅用共享表示或锚点计算余弦相似度，解码器不参与， VAST 场景对前 50 名候选再用匹配头重排，温度初值为 0.07 且下界为 0.01 。

### 均值锚点对比如何实现线性扩展与块可识别

共享分支的计算目标是将每个模态的共享表示拉向公共锚点，同时让锚点在超球面上均匀分布。符号中 s_hat_m_i 表示第 i 个样本第 m 个模态的共享向量， a_i 为该样本的归一化均值锚点， τ 为温度， λ 为权衡系数， M 为模态数， B 为批量大小。所有编码器输出均归一化，此时点积等价于余弦相似度。下式为有限批量下的 AnchorNCE 目标，分子为模态与锚点的相似度，分母仅含锚点之间的相似度。

\[\begin{aligned} \displaystyle\mathcal{L}_{\text{AnchorNCE}}= \\ \displaystyle\mathop{\mathbb{E}}_{\{\mathbf{X}^{i}\}_{i=1}^{B}\sim p_{\text{data}}}\left[-\frac{1}{MB}\sum_{i=1}^{B}\sum_{m=1}^{M}\log\frac{e^{(\hat{{\mathbf{s}}}_{m}^{i})^{\top}{\mathbf{a}}^{i}/\tau}}{\left(\sum_{j=1}^{B}e^{({\mathbf{a}}^{i})^{\top}{\mathbf{a}}^{j}/\tau}\right)^{\lambda}}\right], \end{aligned}\]

该式的统计直觉是分子负责对齐，分母负责均匀。对齐项希望每个 s_hat_m_i 与同一 a_i 的内积尽量大，分母希望不同样本的锚点彼此远离以占据整个球面。超参 λ 以指数形式加权分母，增大时更强调均匀，可能削弱对齐并让共享分支丢失部分共享信息，减小时更强调对齐，可能导致锚点坍缩。与对称对比目标不同，此处熵正则直接施加在锚点空间而非每个模态空间，因此鼓励公共锚点本身不坍缩且捕获跨模态共识。极端温度下，较小 τ 使分布更尖锐而放大难负样本作用，较大 τ 则更平滑。该目标的梯度只流向共享适配器，锚点作为均值随适配器输出协同更新，从而实现无需成对对比的全局对齐。

当负样本数趋于无穷时，有限目标减去 λ log K 收敛到对齐与均匀两项之和，偏差以 O(K^-1/2) 速度衰减。第一项为各模态与未归一化均值锚点的均方误差，第二项为锚点的负熵。第一项最小时所有模态编码器完全对齐，第二项在锚点均匀时最小。下式为该渐近目标，它将对比学习转化为显式的几何约束，为可识别性证明提供桥梁。实验使用有限批量目标，理论针对渐近目标建立保证。

\[\begin{aligned} \displaystyle\mathcal{L}_{\text{AnchorAlignEnt}} \\ \displaystyle=\mathop{\mathbb{E}}_{\mathbf{X}^{i}\sim p_{\text{data}}}\left[\frac{1}{M}\sum_{m=1}^{M}\|{\mathbf{g}}_{m}({\mathbf{x}}^{i}_{m})-\tilde{\mathbf{a}}^{i}\|_{2}^{2}\right]-\lambda H(\tilde{{\mathbf{a}}}), \end{aligned}\]

块可识别指推断的共享向量经某个可逆映射即可恢复真实共享因子，不要求分离每个独立因子。假设每个模态由光滑可逆混合函数从共享潜变量 s 与私有潜变量 w_m 生成，共享部分跨模态几乎处处相等，条件分布以狄拉克函数固定共享部分，潜变量密度光滑且处处为正。在此假设下，存在经 Darmois 构造得到的均匀化映射达到全局最优，任何达到最优的光滑编码器必不依赖私有变量，否则会在正测度邻域内破坏对齐不变性，且其映射在单连通流形上为双射。附录证明沿用已有 2 模态结论并推广到任意 M ，且与同样使用锚点的 CentroBind 不同，后者对每个模态与锚点使用对称对比，隐式最大化各模态熵，本文直接最大化锚点熵，消融显示泄漏更低。

### 粗到精加法重建如何迫使私有分支只补残差

私有分支的计算目标是在不污染共享分支的前提下补足模态特有细节。符号中 e_hat_m_a 为仅由停止梯度后锚点解码的重建， e_hat_m_w 为由私有表示解码的残差分量，两者相加得到 e_hat_m ， e_m_tgt 为归一化后的冻结嵌入。私有适配器参数与两组解码器参数为优化对象，共享适配器不受该损失影响。下式为品字形重建损失，包含粗重建误差与精修重建误差两项的平均。

\[\mathcal{L}_{\mathrm{rec}}({\bm{\theta}}^{w},{\bm{\phi}})=\frac{1}{M}\sum_{m=1}^{M}\mathbb{E}\Big[\|\hat{{\mathbf{e}}}_{m}^{a}-{\mathbf{e}}_{m}^{\mathrm{tgt}}\|_{2}^{2}+\|\hat{{\mathbf{e}}}_{m}-{\mathbf{e}}_{m}^{\mathrm{tgt}}\|_{2}^{2}\Big],\]

该损失的粗到精直觉是先让锚点解码器解释尽可能多的嵌入能量，再让私有分支补充剩余残差。第一项只依赖锚点，迫使共享锚点本身具备重建能力，第二项允许私有表示修正误差。若锚点已捕获全部共享信息，私有只需编码球体形状或风噪声等特有线索。若锚点因 λ 过大而缺失共享信息，私有会被迫吸收共享内容，导致共享到私有泄漏上升，这解释了 VGGSounder 上随 λ 增大的对角线移动。加法组合有助于解耦两路贡献，停止梯度保证重建误差不回传到共享适配器。极端情况下去掉粗项或改用拼接单解码器，都会让私有更容易复制共享信息，消融显示泄漏明显上升。

层次条件变体 FAnchor 加 Cond 将私有适配器输入从 e_m 扩展为 e_m 与停止梯度后锚点的拼接，使私有分支直接看到锚点已解释的部分，从而更专注于残差。该设计不改变共享适配器，因此共享表示与无条件版本完全一致，但私有泄漏进一步下降。在 Clevr-4 64 维下，文本私有分支对共享纹理的预测准确率从基线的 90% 以上降至本文的至多 46% ，条件版本再降至更低。附录还比较了加法与拼接、是否保留粗项的 4 种组合，结论是粗项与加法均有助于降低泄漏，两者叠加最优。去掉锚点停止梯度会让图像共享分支对私有形状的预测从 32.4% 升至 80.8% ，证明隔离的必要性。

训练与参数边界方面，联合训练同时优化共享与私有，但因停止梯度，共享适配器在两种训练范式下收到相同梯度。序贯训练先训共享再冻结训私有，共享结果几乎一致，私有泄漏在 VGGSounder 上略低，原因是私有优化时锚点已固定。代价是序贯需要两轮完整训练，总耗时为联合的 1.6 倍至 1.8 倍，而推理开销完全相同。所有适配器与解码器均为轻量多层感知机，锚点解码器除输出层外共享权重，私有解码器同样如此，推理时解码器与私有分支可舍弃，检索仅用共享表示或锚点。

### 受控合成与真实音视频上的保持与泄漏实测

评测协议与公平性核查需先交代清楚。 Clevr-4 为合成图像加模板文本，含 72,011 个训练样本、 8,001 个验证样本与 19,988 个测试样本，通过是否移除图像颜色与文本形状构造 4 种共享与私有划分。 VGGSound 训练集含 164,389 个片段， VGGSounder 测试集含 12,014 个片段，标签分为仅可听、仅可见与两者皆有 3 类任务。 MS-COCO 训练集含 113,287 张图像与 566,747 条文本，测试集为 5,000 张图像与 25,010 条文本， RoCOCO 在此基础上每种干扰各增加 25,000 条对抗文本或 5,000 张对抗图像。 VAST-150K 含 140,208 个 3 模态片段，零样本评测于 MSR-VTT 、 ActivityNet 与 VATEX 。所有分解方法共享冻结编码器与隐藏层配置，每种超参取 5 个种子的平均值报告最优配置，3 模态对比另做双侧 t 检验。

#### 受控合成数据的分离精度

下图展示 Clevr-4 无颜色图像与完整文本这一划分下，共享与私有表示随维度变化的线性探针准确率。阅读时先看横轴潜在维度 4 至 64 与纵轴准确率，再区分左侧六格共享分支与右侧六格私有分支，注意红色向下箭头表示越低越好，绿色向上箭头表示越高越好，黑色虚线为 10% 的随机猜测水平。

[![原论文 Figure 2：Factorization on Clevr-4 (Image without color, Text).](https://arxiv.org/html/2611.36054v1/selected_image_no_color_text.svg)](https://arxiv.org/html/2611.36054v1/selected_image_no_color_text.svg)

*论文图 2：Clevr-4 无颜色图像与完整文本划分下共享与私有探针准确率随维度变化（原论文 Figure 2）。*

像素显示共享分支中形状与纹理在维度大于 8 后均接近 100% ，本文方法与最强基线持平，而 FactorCL 对纹理的捕获明显偏低。私有文本分支对私有颜色在全部维度均达到 100% ，基线需要更大容量。泄漏方面， 64 维下所有基线从文本私有分支预测共享纹理的准确率均超过 90% ，本文方法至多为 46% ，条件版本更低。图像私有分支对形状的泄漏同样以本文最低，且泄漏随维度增大而上升，表明过剩容量会让表示携带非目标因子。总体上本文在保持相当的同时显著降低双向泄漏。

其余 3 种划分的趋势一致，附录显示在全共享划分下本文私有泄漏随维度增长最慢，在形状私有于图像的划分下本文对图像共享分支的私有形状泄漏最低，例如 64 维下本文为 43.7% ，而对称对比与 CentroBind 分别为 90.6% 与 98.3% 。在仅纹理共享的划分下，本文从 4 维起即捕获各自属性，基线需要更大容量，且条件适配不改变共享结果。这些一致趋势支持均值锚点对比在可控条件下的分离优势，代价是维度过高时仍有残余泄漏。

#### 真实音视频的纠缠权衡

下图展示 VGGSounder 上音频私有、视频私有与共享 3 种表示的 F1@1 权衡，每点为一种超参配置，颜色由浅到深表示本文的 λ 从 1 增至 128 。阅读时先看横轴共享任务分数与纵轴私有或共享任务分数，注意左上与右下灰色箭头标出的理想区域，左列与中列理想在左上，右列理想在右下。

[![原论文 Figure 4：Factorization on VGGSounder.](https://arxiv.org/html/2611.36054v1/av_vs_single_f1_at1_lmd0.1.svg)](https://arxiv.org/html/2611.36054v1/av_vs_single_f1_at1_lmd0.1.svg)

*论文图 4：VGGSounder 音频私有视频私有与共享表示的保持与泄漏权衡散点（原论文 Figure 4）。*

像素显示私有表示各点沿对角线分布，私有任务越高则共享任务泄漏也越高，表明可听与可见标签依赖部分共享因子，无法完全分离。本文各点更靠近理想角，泄漏明显低于 DisentangledSSL 与 JointOpt ， λ 沿对角线移动，直接控制该权衡。在可比泄漏下本文音频私有表示的音频任务分数略高于前两者，而 RePercENT 私有任务最高但泄漏也最大。共享表示方面，本文与条件版本结果一致，在共享任务相当时对音频任务的泄漏更低，而 RePercENT 明显落后。 FactorCL 因保持过低未在图中展示，其三任务分数分别仅为 11.4% 、 18.4% 与 38.7% 。

#### 对抗检索与 3 模态扩展

下表摘选 RoCOCO 图像到文本检索的主要对比，保留干净集与两种对抗词表下的召回率、相对下降与对抗样本首位命中率。原文完整 Table 1（本精简表未列出）还包含同概念与危险词两类干扰，本表仅展示干净集、随机词表与同概念词表 3 组列，仅基于展示列判断最优。比较对象包括零样本 CLIP 、微调投影头 CLIP 与 3 种分解基线，本文取 λ 为 4 的配置。

| Image to Text | COCO 5K R@1↑ | Rand-voca R@1↑ | Rand-voca drop↓ | Rand-voca RSMS↓ | Same-concept R@1↑ | Same-concept drop↓ | Same-concept RSMS↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FAnchor (ours) | 50.71 | 46.32 | 8.66 | 9.47 | 45.90 | 9.48 | 11.08 |
| CLIP (proj. FT) [31] | 58.57 | 44.29 | 24.38 | 30.10 | 45.84 | 21.73 | 27.27 |
| DisentangledSSL [52] | 48.04 | 41.44 | 13.72 | 15.62 | 41.62 | 13.35 | 15.90 |
| JointOpt [52] | 50.46 | 43.38 | 14.03 | 15.96 | 43.57 | 13.65 | 16.37 |

数据显示干净 MS-COCO 5K 上微调投影头 CLIP 以 58.57% 居首，本文以 50.71% 居次并优于全部分解基线。对抗条件下本文在 Rand-voca 与 Same-concept 上均取得最高召回率，且相对下降低于 10% ，对抗首位命中率低于 12% ，而两种 CLIP 的下降至少为 17.60% ，命中率至少为 22.90% 。 DisentangledSSL 与 JointOpt 虽优于 CLIP ，其命中率仍比本文高 3.6 至 6.5 个百分点。换算为倍数，微调 CLIP 的命中率约为本文的 2.5 倍至 3.4 倍，表明对称对比目标更易依赖个别词或图像区域，而均值锚点更关注整体语义。未胜出项是干净集首位，本文仍落后于微调 CLIP ，说明鲁棒性提升以部分干净精度为代价。

下表为 3 模态微调后在 3 个零样本视频检索集上的文本到视频与视频到文本召回率，比较本文与几何目标 GRAM 、 TRIANGLE 及未微调的 VAST 参考。完整原文 Table 2 包含全部六列，本表保留全部行列以便核查每列最优归属。所有方法均在 VAST-150K 上微调 5 个轮次并在相同帧数下评测，本文取 λ 为 16 的配置。

| Method | MSR-VTT T2V↑ | MSR-VTT V2T↑ | ActivityNet T2V↑ | ActivityNet V2T↑ | VATEX T2V↑ | VATEX V2T↑ |
| --- | --- | --- | --- | --- | --- | --- |
| AnchorNCE (ours) | 52.86 | 51.34 | 56.48 | 50.92 | 79.64 | 74.74 |
| VAST [5] | 49.20 | 46.90 | 51.80 | 47.80 | 75.70 | 73.00 |
| GRAM [9] | 52.58 | 50.14 | 59.28 | 52.72 | 79.28 | 74.42 |
| TRIANGLE [8] | 49.86 | 50.86 | 56.06 | 53.44 | 77.56 | 74.78 |

数据显示微调后本文在全部数据集双向上均优于未微调 VAST ，表明锚点进一步对齐了 3 模态嵌入。在 MSR-VTT 与 VATEX 上本文与 GRAM 的差异多不显著，本文在 MSR-VTT 视频到文本上显著优于 GRAM ，在文本到视频上显著优于 TRIANGLE 。未胜出项在 ActivityNet ， GRAM 在双向上均显著优于本文， TRIANGLE 在视频到文本上亦显著优于本文。复杂度上本文每样本需 O(M d) 操作，而 GRAM 需计算全部模态对内积为 O(M^2 d) ， TRIANGLE 仅限 3 模态。本文损失计算比 GRAM 快 2.3 倍，比 TRIANGLE 快 3.7 倍，但整步训练仍由编码器主导，总体耗时相近。

### 对比目标与超参消融及计算开销核查

消融旨在分离对比目标、超参与结构设计的各自贡献，并核查计算开销。所有消融保持适配器结构与私有目标不变，仅替换共享损失或改变重建组合、停止梯度与训练范式。 Clevr-4 侧重维度曲线， VGGSounder 侧重 λ 扫描， RoCOCO 侧重干净精度与对抗命中率，效率侧重可训练与推理参数、每样本浮点运算与每批量耗时。

#### 超参 λ 的权衡作用

下图展示全共享划分下 λ 从 1 增至 128 时共享与私有探针准确率随维度的变化，深紫到金黄表示 λ 增大。阅读时先看左侧六格共享分支均标向上箭头，再看右侧六格私有分支均标向下箭头，注意横轴维度与纵轴准确率，以及随机猜测虚线位置。

[![原论文 Figure 13：Factorization on Clevr-4: \\lambda ablation.](https://arxiv.org/html/2611.36054v1/selected_all_lam_image_text.svg)](https://arxiv.org/html/2611.36054v1/selected_all_lam_image_text.svg)

*论文图 13：全共享划分下不同 λ 对共享保持与私有泄漏随维度的影响（原论文 Figure 13）。*

像素显示共享分支中较小 λ 的深紫曲线最高，较大 λ 的金黄曲线最低，例如图像颜色在 4 维下从约 70% 降至约 41% ，表明过强均匀约束会削弱共享保持。私有分支则相反，金黄曲线在高维明显更高，例如图像私有颜色在 64 维下从约 27% 升至约 71% ，表明缺失的共享信息被私有吸收。纹理等共享属性在文本侧受影响较小，因锚点仍能部分捕获。该机制解释了真实数据上的对角线权衡，纠缠时私有任务提升常伴随共享泄漏，调小 λ 可保共享，调大则转向私有，需按任务选择。

#### 对比目标与开销核查

下表摘选 FAnchor 换用不同对比目标后在图像到文本对抗检索上的结果，保留干净集与随机词表及异概念词表下的召回率与命中率。原文完整 Table 11（本精简表未列出）还包含同概念与危险词等列，本表仅展示干净集、随机词表与异概念词表 3 组列，仅基于展示列判断最优。3 种目标共享相同的私有结构与训练配置，对称对比取 λ 为 1 的原始形式。

| Image to Text | COCO 5K R@1↑ | Rand-voca R@1↑ | Rand-voca drop↓ | Rand-voca RSMS↓ | Diff-concept R@1↑ | Diff-concept drop↓ | Diff-concept RSMS↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AnchorNCE (ours) | 50.71 | 46.32 | 8.66 | 9.47 | 47.60 | 6.13 | 7.14 |
| Symmetric InfoNCE [28] | 55.92 | 42.50 | 23.99 | 30.05 | 45.60 | 18.45 | 23.50 |
| CentroBind [18] | 43.70 | 34.32 | 21.48 | 25.06 | 37.00 | 15.34 | 18.12 |

数据显示干净集上对称对比以 55.92% 居首，本文以 50.71% 居次， CentroBind 以 43.70% 最低。对抗集上本文在两类干扰下均取得最高召回率与最低下降与命中率，例如随机词表下命中率为 9.47% ，而对称对比为 30.05% ，约为 3.2 倍。 CentroBind 虽同样对齐锚点，但命中率为 25.06% ，约为本文的 2.6 倍，表明仅对齐锚点不够，直接最大化锚点熵才是鲁棒关键。文本到图像方向的正文描述呈现相同排序，本文命中率优势依然成立。代价是干净精度略低于对称对比，需在精度与鲁棒性间取舍。

下表为 VGGSounder 上的效率对比，包含可训练参数、推理参数、每样本浮点运算与每批量训练耗时。完整原文 Table 6 包含全部 6 种方法与四列，本表保留全部行列，数值带均值与标准差，时间在 A100 80 GB 上测得。推理参数不含冻结编码器，训练时间不含编码器外的额外检索开销。

| Method | Trainable params (M) | Inference params (M) | GFLOPs/sample | Training time (ms/batch) |
| --- | --- | --- | --- | --- |
| FAnchor (ours) | 7.35 | 3.68 | 0.0073 | 19.5 ± 0.4 |
| FAnchor + Cond. (ours) | 7.62 | 3.94 | 0.0079 | 20.1 ± 0.1 |
| FactorCL [24] | 6.83 | 3.15 | 0.0063 | 524.8 ± 0.1 |
| DisentangledSSL [52] | 3.94 | 3.94 | 0.0115 | 29.5 ± 3.9 |
| JointOpt [52] | 3.94 | 3.94 | 0.0079 | 38.1 ± 1.8 |
| RePercENT [33] | 6.85 | 6.85 | 0.1849 | 108.0 ± 1.6 |

数据显示本文可训练参数为 7.35 M ，因含解码器而多于两阶段方法的 3.94 M ，但推理仅需 3.68 M ，为最少之列。 FactorCL 推理参数虽少，但其检索需对每对查询与候选运行多层感知机评分器，未计入每样本浮点运算。本文每样本为 0.0073 GFLOPs ，与最优的 0.0063 GFLOPs 相当，而 RePercENT 因在完整词元序列上做交叉注意力高达 0.1849 GFLOPs 。训练耗时本文为 19.5 ms 每批量，最快， FactorCL 因训练多个估计器高达 524.8 ms 每批量。层次条件仅增加约 0.27 M 参数与 0.6 ms 耗时，开销可忽略。

### 假设边界与可复现性及选型建议

典型真实下游任务多依赖共享因子，私有分支的独立贡献难以分离，这是本文明确承认的主要局限。例如 VGGSounder 中雨与雷常共现，风噪声的视觉线索使仅可听标签可从视频部分恢复，导致保持与泄漏无法同时最优。附录定性检索显示共享、音频私有与视频私有三者返回邻居明显不同，但纠缠样本仍互相渗透。未来自然延伸是生成任务，因生成必须依赖私有细节且本文重建已含解码器，以及扩展到词元级特征以支持分割等密集预测。

#### 复现核对与现象对照

可复现性方面，代码当前可用，已公开于 <https://github.com/vothuckhanhhuyen/fanchor> ，文档完整性为完整，覆盖安装、推理与微调。实验基于冻结编码器与轻量适配器， Clevr-4 批量为 64 且训练 10 个轮次， VGGSounder 批量为 512 且训练 10 个轮次， RoCOCO 批量为 1,024 且训练 200 个轮次，优化器为 Adam ，学习率分别为 10−4 与 5×10−5 。 VAST-150K 微调使用 4 卡，批量为 256 ，学习率为 2×10−5 。所有分解结果为 5 个种子的平均值，3 模态显著性采用 p 小于 0.05 的双侧 t 检验。

对照现象与基线时可先看 RoCOCO 定性示例，比较本文与微调 CLIP 在随机词、同概念词等 4 类干扰下的相似度差，正值表示偏好真值，本文在 3 类上为正且幅度最大，危险词下各方法均为负但本文最接近零。再看 Clevr-4 维度曲线，维度超过 8 后共享保持趋于饱和，继续增大维度主要增加泄漏，因此实际选型建议共享维度取 16 至 32 ， λ 在合成数据取 1 ，在对抗检索取 4 ，在 3 模态取 16 ，并优先用联合训练以节省约四成时间。

#### 工程选型建议

工程选型上，若目标是跨模态检索鲁棒性，优先采用均值锚点对比与停止梯度，私有分支可按需启用，条件版本几乎不增加开销。若目标是最大化干净精度，对称对比可能更高，但需接受对抗命中率高出数倍。若模态数超过两路，本文线性扩展与 1.36 ms 的损失耗时更具优势，而成对目标与几何目标的二次开销会迅速放大。附录包含完整证明、剩余 Clevr-4 划分、 VGGSounder 定性邻居、双向鲁棒性、均值标准差与联合序贯耗时对比，未发现字面算术矛盾，复现时注意冻结编码器版本与是否使用融合头保持一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：VGGSound 与 VGGSounder 音频为单声道波形，重采样至 48 kHz ，每片段 10 秒对应 480,000 个采样点，视频每片段均匀抽取 16 帧并缩放到 336 × 336 。 Clevr-4 与 RoCOCO 图像缩放到 224 × 224 。嵌入维度 Clevr-4 与 VGGSounder 为 1,024 ， RoCOCO 为 512 。共享维度 VGGSounder 与 RoCOCO 为 256 ，私有维度分别为 64 与 256 。推理检索用余弦相似度， VAST 文本到锚点打分并对前 50 名重排，原文未披露实时系数与首词延迟。
- **训练与评测数据**：Clevr-4 含 72,011 个训练样本、 8,001 个验证样本与 19,988 个测试样本，图像加模板文本， 10 个类别的颜色形状与纹理，四种共享与私有划分。 VGGSound 训练集含 164,389 个片段，验证集含 18,225 个片段， VGGSounder 测试集含 12,014 个片段， 309 个类别分为可听可见与共享任务。 MS-COCO 训练集含 113,287 张图像与 566,747 条文本，测试集为 5,000 张图像与 25,010 条文本， RoCOCO 在此基础上增加对抗文本与图像。 VAST-150K 含 140,208 个视频音频与文本三元组，零样本评测于 1,000 个 MSR-VTT 、 3,987 个 ActivityNet 与 1,224 个 VATEX 样本。
- **算力与训练耗时**：实验在 NVIDIA A100 、 H100 或 H200 上运行，除 VAST-150K 使用 4 卡外其余单卡运行，计时均在 A100 80 GB 上测得。全部实验含基线与消融约需 2,300 个 GPU 小时，其中一半以上用于 VAST-150K ， Clevr-4 线性探针另需约 160 个 CPU 小时。
- **核心超参数与配置**：优化器为 Adam ， Clevr-4 学习率为 10−4 ， VGGSounder 与 RoCOCO 为 5×10−5 ， VAST-150K 为 2×10−5 。批量分别为 64 、 512 、 1,024 与 256 ，轮次分别为 10 、 10 、 200 与 5 。温度可学习初值为 0.07 且下界为 0.01 。本文 λ 在 Clevr-4 取 1 ， RoCOCO 取 4 ， VAST 取 16 ， VGGSounder 扫描 1 至 128 。适配器与解码器为 3 层多层感知机，隐藏维度分别为 256 与 512 。
- **推理速度与部署开销**：VGGSounder 上本文可训练参数为 7.35 M ，推理参数为 3.68 M ，每样本为 0.0073 GFLOPs ，每批量训练耗时为 19.5 ms 。 RoCOCO 上对应为 5.52 M 、 2.89 M 、 0.0058 GFLOPs 与 20.6 ms 。 VAST-150K 上损失前反向耗时为 1.36 ms ，整步为 3,724 ms 。条件变体仅增加约 0.27 M 参数，序贯训练总耗时为联合的 1.6 倍至 1.8 倍。
- **开源产物与协议状态**：代码当前可用，已公开于 <https://github.com/vothuckhanhhuyen/fanchor> ，文档完整性为完整，覆盖安装推理与微调。权重与数据是否提供下载原文未披露，系统可直接运行性需按文档核对环境。
- **附录与补充材料要点**：附录给出 AnchorNCE 渐近分解与块可识别的完整证明，含大数定律控制收敛与收敛速度分析。补充其余 Clevr-4 划分、 VGGSounder 定性邻居、双向 RoCOCO 结果、 VAST 均值标准差与显著性检验，以及对比目标 λ 重建组合停止梯度与联合序贯训练的消融与效率对比。未报告人工听测，仅用检索召回率与线性探针等代理指标，未发现字面算术矛盾。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.36054v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：公共锚均值归一化与锚空间均匀性分解给出渐近对齐均匀项与O(K^{-1/2})收敛及块可识别证明。

- 核心优势：RoCOCO四种文本对抗集均保持最高R@1与最低drop和RSMS且直接消融证实AnchorNCE效应。

- 核心优势：AnchorNCE损失计算比GRAM快2.3倍比TRIANGLE快3.7倍且推理仅需共享适配器保持最低GFLOPs。

- 主要短板：VAST三模态检索在ActivityNet上GRAM双向显著领先呈现互有胜负未能全面超越几何基线。

- 主要短板：真实纠缠下泄漏随维度增大而上升且典型下游多依赖共享因子私有贡献难分离生成与稠密预测未验证。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
