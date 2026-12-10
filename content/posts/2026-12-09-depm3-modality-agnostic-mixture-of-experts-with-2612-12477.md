---
title: "DepM³: Modality-Agnostic Mixture-of-Experts with Mamba for Depression Detection"
date: 2026-12-09
draft: false
tags: [会话抑郁风险筛查, 混合专家模型, 状态空间模型]
categories: [论文速递]
description: "DepM3 针对推理时音频、视觉与文本可能缺失且抑郁线索长时弥散的问题，以三模态 Mamba 加两阶段存在感专家混合与三编码器集成为方法，在 D-Vlog 、 MUD3 与 DAIC-WoZ 上取得最高的平均 F1 分数，代价是参数量与延迟显著高于固定融合对照。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12477"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "DepM3 以存在感路由与状态空间建模应对缺失模态的抑郁检测"
paper_digest_original_title: "DepM\\(^3\\): Modality-Agnostic Mixture-of-Experts with Mamba for Depression Detection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12477v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12477v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12477v1.pdf"
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.state-space","label":"状态空间模型"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DepM3 针对推理时音频、视觉与文本可能缺失且抑郁线索长时弥散的问题，以三模态 Mamba 加两阶段存在感专家混合与三编码器集成为方法，在 D-Vlog 、 MUD3 与 DAIC-WoZ 上取得最高的平均 F1 分数，代价是参数量与延迟显著高于固定融合对照。"
paper_digest_reader_sections: [{"heading":"抑郁行为的时间弥散性与推理时模态缺失的现实矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DepM3 三模态状态空间流程与多编码器集成的总体链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"缺失感知投影与融合前 FiLM 专家的模态适配","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"融合后存在感路由、负载均衡与多样性集成的训练目标","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三类粒度主结果与观测窗口下的早期筛查优势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"缺失模态与局部污染下的路由重组与表征变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署假设、计算代价与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Applied Artificial Intelligence, Sungkyunkwan University"],"name":"Junyeop Cha"},{"affiliations":["Department of Applied Artificial Intelligence, Sungkyunkwan University","Robotic Intelligence Laboratory, Jaume I University"],"name":"Eunil Park"}]
paper_digest_abstract_sha256: "606be21bb8e3a19fc191a3a667911bbee542d2ecb81c4005e22ee602ca9a9d20"
paper_digest_sidecars: {"citation.bib":{"sha256":"472515f8ea53dfda803e2c35f99f9bcd8b131e621d0239c33456d90f6e609aad","url":"/audio-research-portal/client/papers/2026-12-09/2612-12477/citation.bib"},"citation.json":{"sha256":"065a147195a66950626860652550bf0c1739722a7c2155ca1528b45aac5bcc9d","url":"/audio-research-portal/client/papers/2026-12-09/2612-12477/citation.json"},"citation.ris":{"sha256":"3f7435684463179956764c7e1173b0f3b7258ee5f5d16e1bb5b5d1b5c48ace3a","url":"/audio-research-portal/client/papers/2026-12-09/2612-12477/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d7cb1251781067728055f5dcffcca3b947b326fac0e83090aa25e185a16f7beb","url":"/audio-research-portal/client/papers/2026-12-09/2612-12477/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ca2ad654535941b10a5893cd1d75579fa9fa204e3764b00e4ee5aace375a1993"
paper_digest_api_reader_plan_sha256: "80485395be244248904b7a6f9c50b222a9f18382efe41e1c9f5e05084043a26c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "78e68102e4aeef14e66b33fbc5562827e93bdd4676be1fa13e3bf6b48cbbd338"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "2c534c8ed1a1bcc60e68d9eb4bad990ea97794bd5da390a3741ef63fc9c2f184"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "41c5cc93dfccbb910045f06b59dbe09064b53d21d086d0bba5c99bacad9a1156"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "45ff5a6ad979d3db8ed9a8d12d8d16e06561df44cde4066ba8a4fd0f0ea29436"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 DepM3 以存在感路由与状态空间建模应对缺失模态的抑郁检测

> 英文题目：*[DepM³: Modality-Agnostic Mixture-of-Experts with Mamba for Depression Detection](https://arxiv.org/abs/2612.12477v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Junyeop Cha：Department of Applied Artificial Intelligence, Sungkyunkwan University
- Eunil Park：Department of Applied Artificial Intelligence, Sungkyunkwan University；Robotic Intelligence Laboratory, Jaume I University

## 📌 核心摘要

**问题与瓶颈：** 任务输入为时间对齐的音频、视觉与文本特征序列，输出为单个帖子或单个用户是否处于抑郁高风险的二分类标签。已有方法多假设推理时三路模态完整可用，一旦音频缺失、画面遮挡或仅剩文本，固定融合路径便明显退化。补偿缺失的重型结构难以同时承担分钟级长程建模与筛查管线的时延和显存约束。抑郁线索多为精神运动迟缓和言语变异性降低等持续性改变，而非孤立瞬时事件，D-Vlog 以 961 个 vlog 累计约 160 小时为代表，使自注意力二次复杂度成为实际瓶颈。DepMamba 虽以线性状态空间建模长序列，却仅支持双模态固定融合，未解决三模态缺失下的自适应计算分配。

**核心思路与方法架构：** 与 DepMamba 相比，DepM3 保留协同与增强状态空间主干，将协同扩展至三模态，并新增两阶段存在条件混合专家与多样性约束的多编码器集成。单条样本先经 ℓ1 范数检测缺失，零编码位置替换为可学习缺失嵌入，再经逐点一维卷积投影至维度 D 为 256 的公共空间。模态感知混合专家以池化特征、模态嵌入与缺失标志选通，从 4 个 FiLM 专家中取 top-2 加权并残差相加，完成融合前适配。三路特征拼接后送入共享状态转移矩阵 A 的 TriModal CoSSM 交换信息，再经卷积与双向 Mamba 建模局部与长程时序。融合后混合专家结合存在分数与池化表示计算门控，从 6 个专家中取 top-2 输出，并以负载均衡损失维持专家利用均匀。3 个独立编码器并行输出对数几率并经注意力融合，用户级再以双向 Mamba 对视频序列掩码均值池化，路由只改变专家选择而不减少执行计算量。

**关键实验与核心代价：** 在 D-Vlog 帖子级检测基准上以同表 F1 对比，DepM3 为 85.41±1.09，高于最强可比基线 SimMLM 的 82.20±2.60，也高于同表 DepMamba 主干的 71.64±1.94，三者均为三次随机种子的均值与标准差。MUD3 用户级纵向基准上以同表 F1 对比，DepM3 为 80.05±1.09，高于 Transformer 基线的 79.85±1.25 与 DepMamba 的 78.25±2.65。DAIC-WoZ 临床访谈基准上以同表 F1 对比，DepM3 为 50.60±5.14，高于 Flex-MoE 的 43.88±2.86，且召回率为 90.48±4.12，高于后者的 82.14±25.25 并保持更低波动。LMVD 双模态帖子级基准上 DepM3 的 F1 为 75.53，高于 DepMamba 的 73.20，但低于同期方法 MDDformer 的 76.85，原文称总体差距在 1.3 个 F1 点以内，属有竞争力而非最优。消融中移除模态感知混合专家使 D-Vlog 的 F1 从 84.82 变为 80.89，为最大降幅，而 4,000 帧下参数量 53.2M 与计算量 441.03 GFLOPs 明显大于 DepMamba 的 7.7M 与 42.53 GFLOPs，时延 36.57ms 仍满足原文所述筛查实时要求。

**适用边界与深读导览：** 结论在缺失呈现为零编码流并可用存在分数建模时成立，非零污染如连续遮挡与加性噪声不被 ℓ1 规则标记，主要靠融合后门控调节，极端缺失下仍明显下滑。LMVD 与 MUD3 文本恒缺失、DAIC-WoZ 仅 47 个测试样本且基线波动大，限制跨域与小样本外推，较大参数量亦需权衡部署。值得深读的是路由究竟是内容相关还是模式查表，以及多样性集成如何在缺失格点上对冲单一路径失效。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/dxlabskku/DepM3> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 抑郁行为的时间弥散性与推理时模态缺失的现实矛盾

抑郁的表现并非孤立的表情峰值或单句措辞，而是横跨数分钟的持续变化，例如精神运动迟缓、面部活动减少与言语变异性下降，需要音频韵律、视觉动态与文本语义共同佐证。单个模态的线索都很微弱，联合建模在既有研究中持续优于单模态，也因此成为面向筛查的多媒体系统的重要方向。这种时间弥散性要求处理长达数分钟的行为序列，此时二次复杂度的注意力成为实际瓶颈，而状态空间模型以线性时间处理长序列，因而成为后续时间建模的出发点。

既有抑郁检测多假设推理时模态齐备，例如 Depression Detector、TAMFN、MDD-Net 与 DepMamba 均在固定融合路径下验证，一旦上传缺失音频、视频被遮挡或仅剩文本，性能会静默下降。另一类补偿思路采用零填充、模态丢弃或跨模态重建，仍保留固定计算路径。Flex-MoE 按离散组合索引专家，SimMLM 对每模态专家做门控，均把模态视为全有或全无。DepMamba 虽以选择性状态空间实现线性长序列处理，却仅支持双模态固定融合。DepM3 则把存在感作为路由信号，融合前以特征调制适配各模态，融合后按存在分数重选专家，并以多编码器分散互补线索，3 模态不确定性由此得到处理。

四个基准在层级与文本可得性上形成从完整到缺失的谱系，下表汇总训练、验证与测试划分及带有转录文本的样本数量，为后文公平性讨论提供对照。其中发帖级、用户级与临床访谈分别对应单条内容、多视频聚合与受控访谈，三者缺失程度不同，共同检验存在感路由的适应范围。缺席流在基准中以零编码记录，输入端以可学习嵌入替代并计算样本级缺失标志，为门控提供一致依据。

| Level | Dataset | Train | Valid | Test | Text |
| --- | --- | --- | --- | --- | --- |
| Post | D-Vlog | 647 | 102 | 212 | 334 |
| Post | LMVD | 1458 | 182 | 183 | 0 |
| User | MUD3 | 520 | 65 | 66 | 0 |
| Clinical | DAIC-WoZ | 107 | 35 | 47 | 189 |

D-Vlog 包含 647 个训练样本、102 个验证样本与 212 个测试样本，其中 334 个样本带有转录文本。LMVD 包含 1,458 个训练样本、182 个验证样本与 183 个测试样本且文本数量为 0 。MUD3 包含 520 个训练用户、65 个验证用户与 66 个测试用户且文本数量为 0 。DAIC-WoZ 包含 107 个训练样本、35 个验证样本与 47 个测试样本且 189 个样本均有原生转录。评测统一报告精度、召回与 F1 分数，数值越大越好。除注明引自原文者外，其余为 3 个随机种子下均值加减标准差。缺失模态对照在相同特征与划分下重训，用户级共用同一层级聚合。本研究不涉及人工听测，均为分类指标。

### DepM3 三模态状态空间流程与多编码器集成的总体链路

相对最近的 DepMamba 基线，DepM3 保留协作状态空间加增强状态空间的 Mamba 主干，但把双模态协作扩展为 3 模态协作，三者共享状态转移矩阵，而其余参数仍由各自输入动态生成。增量集中在三处，融合前加入 4 个专家取前 2 的 FiLM 模态感知混合，融合后在每个增强层加入 6 个专家取前 2 的存在感混合，并以 3 个独立编码器做注意力后期融合。公共投影维度为 256 ，融合后专家隐藏维度为 1,024 ，用户级聚合采用维度为 128 的两层双向 Mamba 。

以一段具有时间长度为 \(T\) 的样本贯穿全文，原始特征维度分别为音频、视觉与文本的不同维度。缺失帧先被可学习嵌入替换并经逐点一维卷积映射为时间与公共维度构成的矩阵。融合前混合输出后再拼接为 3 倍宽度的融合矩阵。增强层内一维卷积提取局部特征，双向 Mamba 建模长程依赖，再经融合后混合得到输出。每个编码器池化为定长向量，各自输出对数几率后加权为最终预测。用户级则把每段视频的集成平均表征投影后组成序列，经掩码均值得到用户向量。

为一次看清 3 路特征如何经门控进入多个并行编码器再汇合为抑郁预测，下面给出总体架构示意，重点对照占位替换、两阶段专家混合与集成融合在流程中的相对位置。

[![原论文 Figure 1：Overall architecture of DepM3.](https://arxiv.org/html/2612.12477v1/figure/overall.png)](https://arxiv.org/html/2612.12477v1/figure/overall.png)

*论文图 1：DepM3 总体架构：三路特征经可学习占位与两阶段专家混合进入多编码器集成再融合预测（原论文 Figure 1）。*

架构左侧为音频、视觉与文本 3 路输入，虚线框表示可学习占位符，文本缺失示例以特殊图标标注替换。中间橙色大框为融合前模态感知混合，上方条形表示各专家信息分数，下方展开显示特征均值、模态嵌入与缺失标志拼接后进入门控网络并选出前二专家。右侧为多个并行编码器，每个编码器内含 3 模态协作模块、一维卷积、双向 Mamba 与红色框出的融合后专家混合及池化，多个输出经融合层进入抑郁预测，呈现先适配再融合再按存在感重分配的思想。

### 缺失感知投影与融合前 FiLM 专家的模态适配

输入级目标是把零编码的缺失流与真实观测区分开，同时给出可供门控使用的样本级缺失信号。记模态取自音频、视觉与文本，时间下标为帧序号，可学习嵌入维度与对应模态一致并服从均值为 0 的高斯初始化。逐帧计算输入向量的一阶范数，若为 0 则替换为对应嵌入，否则保留原值。样本级标志在该模态所有帧缺失时取 1 。训练时还随机替换单个模态并保证至少保留一个活跃模态，对应标志同步更新。

\[\tilde{\mathbf{x}}_{\tau}^{(m)}=\begin{cases}\mathbf{e}_{\text{miss}}^{(m)}&\text{if }\|\mathbf{x}_{\tau}^{(m)}\|_{1}=0\\ \mathbf{x}_{\tau}^{(m)}&\text{otherwise}\end{cases}\]

该替换的统计直觉在于零向量本身不携带可学习信号，还会扭曲跨模态交互，而可学习嵌入可经协作模块与分类目标的梯度端到端优化出缺席语义。极端情形下，若某模态整段缺失，则每帧均被替换且样本标志为 1 ，门控可调用补偿专家。若输入为非零污染，例如加性噪声或连续遮挡，一阶范数不为 0 而无法被判为缺失，这正是原文明确声明的检测边界，此类退化留待融合后门控在推理时自适应吸收。下游逐点卷积输出进入融合前混合，标志与连续特征摘要共同决定路由。

融合前目标是在跨模态融合之前为每个模态做真正模态相关的变换，而非仅靠门控权重区分。每个专家以模态嵌入为条件生成仿射缩放与偏置，其中缩放经函数映射后落在 0 到 2 之间并以 1 为中心，偏置为线性映射。专家内部先经线性映射、非线性激活、逐元调制与偏置，再经另一线性映射输出。门控输入拼接时间均值、模态嵌入与缺失标志，经前二稀疏选择与重归一化加权并保留残差与层归一化。

\[\begin{gathered}\gamma_{i}=2\cdot\sigma(W_{\gamma}^{(i)}\mathbf{e}_{m}),\quad\beta_{i}=W_{\beta}^{(i)}\mathbf{e}_{m}\\ \text{FiLM}_{i}(\mathbf{x},\mathbf{e}_{m})=W_{2}\left(\gamma_{i}\odot\text{GELU}(W_{1}\mathbf{x})+\beta_{i}\right)\end{gathered}\]

把条件放在专家内部的含义是，无论路由选中与否，被激活的专家都执行与模态绑定的缩放与平移。缩放可压制无真实信号的维度，偏置给出与模态可用性相关的修正，参数量远小于交叉注意力。初始化时仿射参数为 0 而缩放接近 1 ，专家近似恒等变换，训练再逐渐分化。极端缺失下门控因标志位而偏向补偿专家，同时连续摘要使同一缺失模式内的路由仍随内容变化，原文以最频繁前二组合在完整条件下仅占 38.5% 为证，若为离散查表则应为 100% 。输出进入共享状态转移矩阵的 3 模态协作模块，实现跨模态信息交换。

### 融合后存在感路由、负载均衡与多样性集成的训练目标

融合后目标是让已拼接的 3 模态表征按实际贡献重分配计算。记拼接后属于各模态的切片经平均池化与可学习检测矩阵加函数映射得到存在感分数，取值在 0 到 1 之间，缺失时置 0 。增强层输出经平均池化后再与三个分数拼接得到门控对数几率。仅激活得分最高的前 2 个专家，温度系数控制选择锐度，输出为选中专家结果的加权和。为防止少数专家垄断，还在密集概率上施加负载均衡辅助损失。

\[\mathbf{g}=W_{g}\cdot[\bar{\mathbf{h}};o_{a};o_{v};o_{t}]\]

该门控把存在感作为一等路由信号，而非仅依赖输入特征，因而不同模态子集可由不同专家专门处理。直觉上完整输入与缺音频、缺视觉、缺文本以及单模态条件将落入不同的专家组合，权重随样本连续变化而非硬查表。极端取值下温度越小选择越尖锐，越大越平滑，缺失模态分数为 0 会系统性压低依赖该模态的路径。需要强调 3 路特征始终参与前向，路由只改变使用哪些专家而不减少执行计算量。下游加权输出继续经池化进入分类器，密集门控概率经散度与方差惩罚推向均匀。

集成目标是以多个独立编码器对冲单一路由路径处理不好的缺失模式。记 3 个编码器中每个编码器输出序列与池化向量，各自拥有独立的协作模块、混合专家、门控与分类头。多样性损失取两两余弦相似度的平均，余弦对向量模长不敏感，故只能视为抑制表征冗余的正则项而非语义互补的保证。最终预测为各编码器对数几率的注意力加权和，总目标为二元交叉熵加两阶段平衡损失与多样性损失。

\[\mathcal{L}_{\text{diversity}}=\frac{1}{N(N-1)/2}\sum_{i=1}^{N}\sum_{j=i+1}^{N}\text{CosSim}(\mathbf{z}_{i},\mathbf{z}_{j})\]

最小化该余弦均值会把不同编码器的池化方向推开，极端重合时惩罚接近 1 ，正交时接近 0 ，完全相反时为负而进一步降低损失，但原文也提醒不能据此断言语义互补。下游每个编码器经层归一化、丢弃与线性头得到各自对数几率，注意力融合给出最终预测。用户级扩展中每段视频先经发帖级编码器并在集成间平均，再经线性、层归一化与激活投影后，双向 Mamba 聚合后以有效掩码做掩码均值得到用户向量。MUD3 文本全零填充会自动触发各编码器的缺失文本嵌入。优化采用 AdamW ，批量为 4 ，共 120 个周期并使用余弦退火调度。

### 三类粒度主结果与观测窗口下的早期筛查优势

评测公平性建立在四个方面。数据集划分如前表所示，指标方向均为越大越好，报告精度、召回与 F1 分数。缺失模态对照在相同特征、划分与训练流程下重训，用户级所有发帖级方法连同 Transformer 编码器均接入与 DepM3 相同的层级用户聚合。这种共享聚合隔离了视频级表示能力差异，使纵向建模的比较聚焦于编码器本身。结果均为三个种子均值加减标准差，本研究未做人工听测，均为分类指标。为对比单条内容粒度下的检出能力，先看 D-Vlog 上的精度、召回与 F1 分数，该表同时保留引自原文的早期对照与重训的强混合专家对照。

| Method | P | R | F1 |
| --- | --- | --- | --- |
| DD† | 65.40 | 65.57 | 63.50 |
| TAMFN† | 66.02 | 66.50 | 65.82 |
| MDD-Net† | 73.92 | 80.65 | 77.07 |
| DepMamba | 71.49 ± 2.59 | 72.09 ± 5.88 | 71.64 ± 1.94 |
| Flex-MoE | 89.27 ± 4.78 | 75.61 ± 6.14 | 81.63 ± 1.90 |
| SimMLM | 84.66 ± 4.38 | 79.94 ± 2.04 | 82.20 ± 2.60 |
| DepM3 (Ours) | 83.36 ± 4.84 | 87.80 ± 2.93 | 85.41 ± 1.09 |

该表给出 D-Vlog 上单条内容粒度的精度、召回与 F1 对比，DepM3 的 F1 为 85.41 加减 1.09 且召回 87.80 加减 2.93 为所展示行中最高，优势主要来自召回端恢复漏检。

#### 社交媒体与临床访谈上的精度与召回分布

DepM3 在该表取得 83.36 加减 4.84 的精度、87.80 加减 2.93 的召回与 85.41 加减 1.09 的 F1 分数，其中召回与 F1 为所展示行中最高，精度低于 Flex-MoE 的 89.27 加减 4.78 。相对 DepMamba 基线的 71.64 加减 1.94 ，F1 提升 13.77 个百分点且精度召回双升。Flex-MoE 精度虽高但召回仅 75.61 加减 6.14 ，SimMLM 为 82.20 加减 2.60 ，优势主要来自召回端恢复漏检。为检验原生文本与受控采集下的泛化，再看临床访谈的结果，该集合文本为真实转录而非事后收集。

| Method | P | R | F1 |
| --- | --- | --- | --- |
| DepMamba | 32.60 ± 7.69 | 52.38 ± 17.98 | 39.34 ± 7.93 |
| Flex-MoE | 30.41 ± 0.88 | 82.14 ± 25.25 | 43.88 ± 2.86 |
| SimMLM | 35.09 ± 6.46 | 40.48 ± 27.04 | 33.53 ± 6.37 |
| DepM3 (Ours) | 35.22 ± 4.75 | 90.48 ± 4.12 | 50.60 ± 5.14 |

DepM3 取得 35.22 加减 4.75 的精度、90.48 加减 4.12 的召回与 50.60 加减 5.14 的 F1 分数，在所展示的三列上均为最高。关键差异在稳定性，对照召回标准差介于 17.98 与 27.04 之间，而 DepM3 把召回稳定在 90.48 附近且标准差仅 4.12 。Flex-MoE 呈现高召回低精度的退化解，SimMLM 则偏向保守。为检验纵向多视频聚合下的用户级表现，再看 MUD3 的结果，该集合每用户关联多段音视频，执行时先由发帖级编码器得到视频级表示，再在集成间平均并经线性映射与双向状态空间聚合，最后以掩码平均得到用户表示。

| Method | P | R | F1 |
| --- | --- | --- | --- |
| Transformer | 71.94 ± 4.16 | 90.00 ± 3.33 | 79.85 ± 1.25 |
| DD | 66.74 ± 2.37 | 84.44 ± 1.92 | 74.52 ± 1.13 |
| TAMFN | 74.13 ± 4.06 | 85.56 ± 1.92 | 79.42 ± 3.17 |
| DepMamba | 76.58 ± 2.10 | 80.00 ± 3.33 | 78.25 ± 2.65 |
| Flex-MoE | 45.36 ± 0.17 | 97.78 ± 3.85 | 61.96 ± 0.94 |
| SimMLM | 71.75 ± 1.89 | 64.44 ± 8.39 | 67.65 ± 4.08 |
| DepM3 (Ours) | 78.51 ± 6.49 | 82.22 ± 5.09 | 80.05 ± 1.09 |

DepM3 取得 78.51 加减 6.49 的精度、82.22 加减 5.09 的召回与 80.05 加减 1.09 的 F1 分数，其中精度与 F1 为所展示行中最高，召回低于 Transformer 的 90.00 加减 3.33 与 Flex-MoE 的 97.78 加减 3.85 。Transformer 以 79.85 加减 1.25 紧随其后，Flex-MoE 精度仅 45.36 加减 0.17 ，几乎把每位用户判为抑郁。在 LMVD 上原文完整 Table 8 本精简表未列出，DepM3 为 73.20 、78.02 与 75.53 ，优于 DepMamba 但低于同期方法的 76.85 。下面给出 MUD3 上随观测窗口比例变化的 F1 曲线，横轴为观测比例，纵轴为 F1 分数百分比，红色圆点为 DepM3 ，蓝色方块为 DepMamba 。
#### 观测窗口长度对用户级筛查的含义

[![原论文 Figure 3：F1-score comparison between DepM3 and DepMamba across observed window ratios on MUD3.](https://arxiv.org/html/2612.12477v1/figure/temporal_drift_compare.png)](https://arxiv.org/html/2612.12477v1/figure/temporal_drift_compare.png)

*论文图 3：MUD3 上随用户观测窗口比例变化的 F1 分数对比：红色为 DepM3 ，蓝色为 DepMamba（原论文 Figure 3）。*

曲线横轴从 10% 增至 100% ，纵轴从 60% 到 100% 。该曲线在 MUD3 上按每位用户的视频序列比例截取后分别推理，反映随观测增多而累积证据的过程。差距在早期最大，仅用 10% 到 20% 序列时 DepM3 已达约 75% 到 76% ，而 DepMamba 从约 65% 起步并在 20% 处约 68% ，需到 30% 到 40% 才追至约 74% 到 77% 。中段两者交织，90% 处 DepMamba 约 79.3% 反超，100% 处 DepM3 回升至约 82.0% 重新领先。两条曲线均非单调递增，说明更多录制并不直接增加判别证据。其实践含义是 DepM3 更适合仅有少数录制的早期筛查。

### 缺失模态与局部污染下的路由重组与表征变化

鲁棒性协议覆盖三个层次，全局移除考察单模态缺失与仅单模态可用，片段级考察视觉连续帧遮挡，声学侧考察加性高斯噪声。每种污染重复 20 次抽样并报告最坏 F1 ，以保守估计真实多媒体流中的局部退化。需要先说明一阶范数检测只识别零编码的缺席流，非零噪声与遮挡不能被置为缺失，训练时以模态丢弃模拟缺失并至少保留一个有效模态，其维持性能的机制在融合后门控而非输入标志。为系统比较不同可用子集下的保持能力，下表给出 D-Vlog 上完整输入、去掉单一模态、仅保留单一模态以及平均值的 F1 分数。

| Condition | Flex-MoE | SimMLM | DepM |
| --- | --- | --- | --- |
| Full (A+V+T) | 79.44 | 79.67 | 84.82 |
| w/o Audio | 79.25 | 76.92 | 81.82 |
| w/o Visual | 77.61 | 79.67 | 74.55 |
| w/o Text | 22.07 | 60.38 | 61.68 |
| Audio only | 0.00 | 60.38 | 74.16 |
| Visual only | 18.44 | 27.85 | 32.26 |
| Text only† | 77.61 | 77.61 | 75.45 |
| Average | 39.47 | 61.04 | 64.89 |

该表给出 D-Vlog 上完整输入、去掉单一模态、仅保留单一模态与缺失平均的 F1 对比，DepM3 完整条件为 84.82，高于 Flex-MoE 的 79.44 与 SimMLM 的 79.67。

#### 全局缺失格点与局部遮挡噪声下的优雅降级

DepM3 在完整条件下为 84.82 ，高于 Flex-MoE 的 79.44 与 SimMLM 的 79.67 。去掉音频后为 81.82 ，去掉文本后为 61.68 ，仅音频时为 74.16 ，仅视觉时为 32.26 ，五项缺失平均为 64.89 ，高于对照的 39.47 与 61.04 。两个例外必须指出，去掉视觉时 SimMLM 的 79.67 高于 DepM3 的 74.55 ，仅文本时 DepM3 的 75.45 低于对照的 77.61 ，因而不能断言在每一行均最优。局部污染方面原文完整 Table 9 本精简表未列出，DepM3 在遮挡与噪声下仍高于完全去掉视觉的结果，而 SimMLM 视觉各列完全持平。组件消融方面原文完整 Table 5 与 Table 6 本精简表未列出，D-Vlog 上去掉融合前混合下降约 3.93 个点，MUD3 上下降约 16.45 个点。为验证混合专家是否学到模态相关路径，下面给出两阶段路由分布。

[![原论文 Figure 2：Expert routing in the two MoE stages on D-Vlog.](https://arxiv.org/html/2612.12477v1/figure/moe_routing_combined.png)](https://arxiv.org/html/2612.12477v1/figure/moe_routing_combined.png)

*论文图 2：D-Vlog 上两阶段专家路由：左侧为融合前各模态平均门控权重，右侧为融合后各缺失条件样本级权重（原论文 Figure 2）。*

本图左侧为融合前各模态平均门控权重热图，右侧为融合后各缺失条件的样本级权重，阅读时先确认两侧横纵轴含义，再比较各专家权重分布差异。

#### 两阶段路由重组与嵌入空间变化

左侧热图行为音频、视觉与文本，列为融合前专家 1 至 4 。音频权重为 0.12 、0.21 、0.18 与 0.48 ，视觉为 0.08 、0.32 、0.16 与 0.44 ，文本为 0.49 、0.32 、0.18 与 0.02 ，三者偏好明显不同的专家子集。融合前门控同时利用时序平均特征、模态身份嵌入与缺失标志，因而同一缺失模式下仍随内容变化。右侧横轴为融合后专家 1 至 6 ，纵轴门控权重为 0.3 到 0.8 ，不同颜色代表完整、缺音频、缺视觉、缺文本、仅音频、仅视觉与仅文本。专家 4 在缺文本下高达约 0.55 到 0.69 ，专家 5 在仅视觉下约 0.58 到 0.64 。最频繁前二组合在完整条件下仅占 38.5% ，远低于模式查表的 100% ，证实路由随内容变化。为观察缺失对表征本身的影响，下面给出分类器前表征的二维投影。

[![原论文 Figure 4：t-SNE projections of the representations on the D-Vlog test set under four modality-availability…](https://arxiv.org/html/2612.12477v1/figure/embedding_baselines.png)](https://arxiv.org/html/2612.12477v1/figure/embedding_baselines.png)

*论文图 4：D-Vlog 四种模态条件下分类器前表征的二维投影与原始空间轮廓系数的对照（原论文 Figure 4）。*

第一行 DepM3 在完整与缺视觉下面板左右分离较清晰，轮廓系数分别为 0.297 与 0.352 ，仅音频与仅视觉下分别跌至 0.007 与 0.002 而红蓝混叠。第二行 DepMamba 四列均约负 0.002 到 0.002 而无明显类结构。第三行 Flex-MoE 完整为 0.378 且缺视觉为 0.394 而最高，但严重缺失下迅速坍缩至 0.015 与负 0.022 。第四行 SimMLM 为 0.196 、0.337 、0.035 与负 0.011 。严重可用性偏移下所有模型轮廓系数均不高于 0.035 ，面板观感同样重叠，但 F1 却明显分化，Flex-MoE 在仅音频下退化为单类预测而 DepM3 仍保持相对最好，说明几何形态与筛查性能并不等价。原文完整 Table 12 本精简表未列出对应数值，超参敏感性原文完整 Table 10 本精简表未列出，显示 F1 在约 2.7 个点内波动。

### 部署假设、计算代价与复现核对清单

当前结论成立依赖若干明确假设。缺席检测依赖零编码与一阶范数，只能处理基准中整段为零的缺失，不能标记非零噪声与部分遮挡，此类情况的保持完全依赖融合后门控的推理时重选。MUD3 与 LMVD 文本以零填充触发可学习文本嵌入，用户序列截断至每人至多 50 段并以二进制掩码忽略填充，超出该长度或采样方式不同的部署未经验证。方法未做显式跨模态对齐，也未端到端学习特征，专家分工的可解释性仍有限。训练采用公共投影维度 256 、融合前 4 专家选 2 、融合后 6 专家选 2 与 3 编码器集成，平衡与分散权重均为 0.01 ，为后文代价讨论提供配置依据。

| Method | Params | GFLOPs | Latency | Peak Mem |
| --- | --- | --- | --- | --- |
| Flex-MoE | 1.2M | 0.03 | 4.58ms | 54.5MB |
| SimMLM | 0.6M | 1.19 | 18.30ms | 91.8MB |
| Transformer | 1.8M | 43.06 | 4.25ms | 1080.3MB |
| Performer | 1.8M | 18.92 | 2.28ms | 133.3MB |
| Mega-chunk | 1.9M | 16.24 | 11.87ms | 899.3MB |
| DepMamba | 7.7M | 42.53 | 2.90ms | 364.7MB |
| DepM3 (Ours) | 53.2M | 441.03 | 36.57ms | 550.6MB |

DepM3 为 53.2M 参数、441.03 GFLOPs 、36.57 ms 延迟与 550.6 MB 峰值显存，参数量、计算量与延迟均为所展示行中最高，峰值显存低于 Transformer 的 1,080.3 MB 。DepMamba 为 7.7M 、42.53 GFLOPs 、2.90 ms 与 364.7 MB ，Flex-MoE 为 1.2M 、0.03 GFLOPs 、4.58 ms 与 54.5 MB 。原文另报告从 500 帧到 4,000 帧计算量约从 55.2 增至 441.0 GFLOPs 而延迟约从 34.2 增至 36.6 ms ，约 67 分钟录制可在 40 ms 内处理，满足筛查流程的实时要求，但这是以三编码器集成与两阶段路由为代价换来的。

复现核对上，论文正文给出代码链接的 DepM3 仓库，附录给出公共投影、专家数、损失权重、优化器与调度等完整细节，未在正文披露权重下载与可直接运行系统，四个基准需按原许可自行获取特征与划分。本研究无试听演示，不涉及听感对比。工程选型上，若部署以早期筛查与缺失容忍为优先且可接受约数十毫秒延迟与数百兆显存，三编码器集成具有价值。若终端算力受限或模态长期完整，固定融合的延迟更低，但需承担文本缺失时急剧退化与纵向早期窗口不足的风险，是否保留集成应按缺失模式的不确定性与误检漏检的相对代价权衡决定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧步长，以预提取特征为输入，公共投影维度为 256 ，文本缺失时以可学习嵌入替代，序列长度以时间维度表示，用户级聚合维度为 128 。
- **训练与评测数据**：D-Vlog 共 961 个视频，LMVD 训练 1,458 个样本，MUD3 共 651 个用户每人至多 50 个视频，DAIC-WoZ 按 107 个训练 35 个验证 47 个测试划分，文本可得性差异显著。
- **算力与训练耗时**：全部实验在 RTX PRO 6000 GPU 上完成，训练批量为 4 ，共 120 个周期，推理代价在批量为 1 且序列为 4,000 帧条件下测量。
- **核心超参数与配置**：优化器为 AdamW ，学习率为 0.00003 ，权重衰减为 0.01 ，融合前 4 个专家取前 2 ，融合后 6 个专家取前 2 ，隐藏维度为 1,024 ，平衡与多样性权重均为 0.01 。
- **推理速度与部署开销**：DepM3 参数量为 53.2M ，计算量为 441.03 GFLOPs ，延迟为 36.57 ms ，峰值显存为 550.6 MB ，计算量随序列长度线性增长且延迟近乎持平。
- **开源产物与协议状态**：论文正文给出代码链接的 DepM3 仓库，附录给出完整超参与数据细节，未在正文披露权重下载与可直接运行系统，公开基准需按原许可自行获取特征与划分。
- **附录与补充材料要点**：附录补充 LMVD 结果、视觉遮挡与声学噪声鲁棒性、超参敏感性、用户观测长度影响、计算效率对比与嵌入空间可视化，并说明轮廓系数与预测分数可能背离。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12477v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：D-Vlog 以 85.41±1.09 超越 SimMLM 的 82.20±2.60 与 DepMamba 的 71.64±1.94，MUD3 与 DAIC-WoZ 同表亦最高，但 LMVD 以 75.53 低于 MDDformer 的 76.85 仅具竞争力。

- 核心优势：D-Vlog 五种缺失平均 64.89% 高于 SimMLM 的 61.04%，仅音频 74.16% 远超后者 60.38%，30% 遮挡 83.70% 与噪声 σ=1.0 时 82.81% 仍优雅降级。

- 核心优势：两阶段存在分数路由最频繁 top-2 在全模态仅占 38.5% 而非模式查表的 100%，证实内容相关路由且移除模态感知 MoE 导致最大 3.93 点退化。

- 主要短板：D-Vlog 主表 85.41 与消融表 84.82、MUD3 主表 80.05 与消融表 81.97 不一致且原文未解释，存在表文数字矛盾。

- 主要短板：DAIC-WoZ 测试仅 47 例且基线召回标准差高达 17.98 至 27.04，50.60% 最优稳定性有限，且 LMVD 与 MUD3 文本恒缺失削弱三模态覆盖。

- 主要短板：ℓ1 规则仅检测零编码完全缺失而不处理非零污染，路由只改变专家选择而不减少执行计算量，且 53.2M 与 441.03GFLOPs 远超主干代价。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
