---
title: "Continual Multilingual Automatic Speech Recognition Expansion via Identity-Guided Acoustic Modulation"
date: 2026-12-09
draft: false
tags: [语音识别, 持续学习, 语言识别, LoRA, 多语言]
categories: [论文速递]
description: "针对语言无关推理下易混语言识别偏置与声学偏移失配，IGA 以双尺度路由加相似度防御加权做语言分流，再以身份条件残差调制衔接冻结编码器与解码器低秩适配，在 CL-MASR 十步扩展上把平均词错误率降至 46.92% 与 37.22%，代价是仍需 10% 重演数据与分语言调制参数。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10498"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结编码器下多语种识别持续扩展的身份引导声学调制"
paper_digest_original_title: "Continual Multilingual Automatic Speech Recognition Expansion via Identity-Guided Acoustic Modulation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10498v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10498v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10498v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"task","id":"task.language-identification","label":"语言识别"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "持续学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对语言无关推理下易混语言识别偏置与声学偏移失配，IGA 以双尺度路由加相似度防御加权做语言分流，再以身份条件残差调制衔接冻结编码器与解码器低秩适配，在 CL-MASR 十步扩展上把平均词错误率降至 46.92% 与 37.22%，代价是仍需 10% 重演数据与分语言调制参数。"
paper_digest_reader_sections: [{"heading":"语言无关推理下冻结编码器扩展的两类失配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"IGA 两阶段流水线与冻结边界总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双尺度注意力路由与相似度防御加权如何保住易混语言","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"身份条件声学残差调制与两阶段损失如何衔接解码","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"CL-MASR 十步扩展的平均词错误率与稳定性表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"路由分支、加权策略与调制条件的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用前提、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Software, Shandong University, Jinan, China"],"name":"Hong Han"},{"affiliations":["School of Software, Shandong University, Jinan, China"],"name":"Bo-Lin Zhang"},{"affiliations":["School of Software, Shandong University, Jinan, China"],"name":"Xin Luo"},{"affiliations":["Jinan Inspur Data Technology Co., Ltd"],"name":"Bingheng Yan"},{"affiliations":["Jinan Inspur Data Technology Co., Ltd"],"name":"Guanquan Xu"},{"affiliations":["Jinan Inspur Data Technology Co., Ltd"],"name":"Jianxun Jiang"},{"affiliations":["School of Software, Shandong University, Jinan, China"],"name":"Xin-Shun Xu"}]
paper_digest_abstract_sha256: "1d4cec238b768562581c806a9aebe9884b50ad7aadd6e45cc42047d8f5415eec"
paper_digest_sidecars: {"citation.bib":{"sha256":"dc317887fb9ca8464e3edc99c831e25e30ad3b2b1a9a37b645d33611bd138e62","url":"/audio-research-portal/client/papers/2026-12-09/2612-10498/citation.bib"},"citation.json":{"sha256":"83144c7067eda381d8556d2e3115afd2b680f4805e225eca77554747af934ce4","url":"/audio-research-portal/client/papers/2026-12-09/2612-10498/citation.json"},"citation.ris":{"sha256":"906564d5f996a09e91199f3e19144cad5786171e0cc3a1cf3658849dec65a372","url":"/audio-research-portal/client/papers/2026-12-09/2612-10498/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9216ecb51bee27adbf2a5a426cf43df4106c087a11dfa89f0182892567992343","url":"/audio-research-portal/client/papers/2026-12-09/2612-10498/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "29a69b33f551099a3fd95535c477b20b8859cce03d660f9cb3d3c43d5da5739c"
paper_digest_api_reader_plan_sha256: "8e7dd23586a89dbbe3e8b986632cbe3aa1025d0347f45dd1e1eb5a5bc3b3e173"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "af9c04e8e8c2ac298a0bc5fa261c14d09963ff4a84f999bd25d0f9194a9c456e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "fb2503066e6bf0a4e1522de76858c9728d330476d0acaae0da59ddceb2f3d030"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "701c78269cca4e1b8eb1d9e5ccd1dc28a74a0b2b331cfcaf8a3deba5558eaf67"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e35a45937662de9fdd055ab41dcb5b60cf6b1b51d19abdd65998001823608945"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结编码器下多语种识别持续扩展的身份引导声学调制

> 英文题目：*[Continual Multilingual Automatic Speech Recognition Expansion via Identity-Guided Acoustic Modulation](https://arxiv.org/abs/2612.10498v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.2/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Hong Han：School of Software, Shandong University, Jinan, China
- Bo-Lin Zhang：School of Software, Shandong University, Jinan, China
- Xin Luo：School of Software, Shandong University, Jinan, China
- Bingheng Yan：Jinan Inspur Data Technology Co., Ltd
- Guanquan Xu：Jinan Inspur Data Technology Co., Ltd
- Jianxun Jiang：Jinan Inspur Data Technology Co., Ltd
- Xin-Shun Xu：School of Software, Shandong University, Jinan, China

## 📌 核心摘要

**问题与瓶颈：** 连续多语言自动语音识别扩展要求在不从头重训的前提下依次学习新语言语音到文字的映射，并在语言身份未知时转写全部已见语言。已有路线通常冻结编码器并只适配译码器，以降低更新成本并缓解遗忘。本文指出该范式在语言无关推理下存在两类失效，本文将语言辨识界定为从声学直接判定语种的过程。第一类是与已见语言声学相近的新语言易被偏向已见语言，如 Interlingua（ia）与基线语言区高度重叠，第二类是声学偏移较大的新语言使冻结编码器输出与预训练译码器失配，如 Kinyarwanda（rw）形成独立聚类，此时仅靠译码器适配难以恢复对齐。

**核心思路与方法架构：** 与仍依赖译码器完成语言辨识和转写适配的最接近基线不同，IGA 保留冻结编码器并将语言辨识解耦到自回归解码之外，再以身份引导的声学调制衔接编码器与译码器。单条语音先经冻结编码器得到声学表示，形状为批量大小、时间长度与特征维度构成的三维张量。双尺度注意力路由（Dual-Scale Attention Router，DSA）以核长 15 的全局卷积捕捉长时线索并以核长 3 的局部分支保留短时变化，再经时域注意力加权聚合得到全局与局部表示并拼接为身份特征用于语言辨识。推理时若预测为基线语言则直接使用原始模型，若预测为增量语言则激活对应语言的声学残差调制（Acoustic Residual Modulation，ARM）与译码器低秩适配，其中调制模块将编码器输出与身份特征投影后拼接生成门控权重并执行残差调制，调制矩阵零初始化以起始保持恒等映射。每个增量任务分两个阶段优化，先以当前数据加 10% 回放数据训练路由并在转写阶段冻结路由，再仅以当前语言数据训练对应调制与低秩适配及新语言词元嵌入。

**关键实验与核心代价：** 在 CL-MASR 基准的 Common Voice 13 数据上，10 个基线语言为任务 0 并依次引入 10 个 Whisper 未支持的新语言，评价采用平均词错率（average word error rate，AWER）越低越好 ↓ 与语言辨识平均准确率（average accuracy，AACC）越高越好 ↑ 等客观指标，论文未报告人工主观听测。在 Whisper-small 上 IGA 的平均 AWER 为 46.92%，低于最强基线 Two-Stage LoRA 的 51.38%，在 Whisper-large-v2 上为 37.22%，低于对应基线的 39.79%。语言辨识方面 Whisper-small 最终任务准确率为 90.56%，高于译码器侧 LID LoRA 的 85.42%，同一趋势在 Whisper-large-v2 上保持一致。调制消融显示 Whisper-small 平均 AWER 从无调制时的 50.85% 变为使用调制后的 46.92%，表明冻结编码器下接口调制带来收益。代价方面 IGA 总体兼顾稳定与可塑，但论文明确承认在任务 10 的 Interlingua 即时可塑性上不及使用历史样本参与转写训练的回放基线，且论文未报告时延或吞吐等部署成本。

**适用边界与深读导览：** 上述结论成立前提是冻结 Whisper 编码器、语言无关推理以及每语言至多 10 小时训练与各 1 小时验证和测试的低资源设置，未覆盖提供语言标签、流式识别或其他骨干模型的情形，也未验证真实部署中的噪声与域偏移。本文未提及音频试听页，深读时可重点核查路由身份特征如何同时支撑语言判决与声学重校准，以及仅用当前语言数据训练转写适配时稳定与可塑之间的取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 语言无关推理下冻结编码器扩展的两类失配

持续多语种识别扩展要求预训练模型在不从头训练的前提下依次接纳新语言，同时保留已学语言的识别能力。主流做法是冻结语音编码器，只调整解码器侧组件，以降低更新代价并缓解灾难性遗忘。编码器侧低秩适配在新语言数据有限时容易过拟合，因此冻结编码器成为近期基线的共同选择。

为建立直觉，可先看冻结 Whisper 编码器输出的降维散点。横轴与纵轴为降维后的第一维与第二维，蓝色圆点表示基座语言整体，粉色三角与绿色三角分别表示两种有代表性的新语言。两类新语言与基座云团的位置关系明显不同，这为后文两类挑战提供了视觉依据。

[![原论文 Figure 1：t-SNE visualization of features extracted by the frozen Whisper encoder.](https://arxiv.org/html/2612.10498v1/tsne.svg)](https://arxiv.org/html/2612.10498v1/tsne.svg)

*论文图 1：冻结编码器特征降维散点：基座语言、新语言卢旺达语与国际语的分布关系（原论文 Figure 1）。*

散点中卢旺达语在上方形成独立密集簇，与下方大片蓝色基座区域分离，说明其声学分布发生整体偏移。国际语则大面积落入中部蓝色区域，仅左下角有少量离散点，说明其与已见语言在声学上高度接近。原文把前者对应为编码器与解码器失配，后者对应为语言识别容易偏向声学相似的已见语言。

形式上记预训练模型为基座任务，包含 10 种基座语言，随后按固定顺序依次引入 10 种新语言。每步只提供当前语言的训练集，测试时不提供语言标签，模型需先判断语种再转写全部已见语言。若识别路径选错或编码器输出与解码器不匹配，都会直接抬高词错误率。

### IGA 两阶段流水线与冻结边界总览

IGA 保留冻结编码器范式，新增三个可训练部件。全局共享的双尺度注意力路由器负责语言识别，每种新语言各有一个声学残差调制模块与一个解码器低秩适配器。除低秩适配器与新语言词元嵌入外，原始解码器参数保持冻结，编码器在整个持续过程中始终不更新。

总体流程分为两个阶段，阶段划分与冻结关系可对照总览图理解。上半为语言识别训练，输入为当前语言数据与重演集，下半为语音识别适配，输入为当前语言数据。图中火焰图标表示可训练，雪花图标表示冻结，虚线箭头表示第二阶段复用第一阶段训练好的路由器。

[![原论文 Figure 2：Overview of IGA. Phase 1 trains the DSA Router for LID with current-language data and a rehearsal…](https://arxiv.org/html/2612.10498v1/main.png)](https://arxiv.org/html/2612.10498v1/main.png)

*论文图 2：IGA 两阶段总览：第一阶段训练路由，第二阶段训练调制与解码器适配（原论文 Figure 2）。*

第一阶段用当前数据集与来自已见语言的重演集训练路由器，并按相似度防御动态加权调整历史样本权重。第二阶段冻结路由器，只优化当前语言对应的调制模块、低秩适配器与新词元嵌入。推理时先过冻结编码器与路由器，若判为基座语言则直接用原始模型，若判为第 j 种增量语言则激活对应的调制与适配分支。

这一设计把语言分流与声学矫正解耦。路由器不再依赖自回归解码器的语言先验，调制模块在编码器与解码器接口处做身份条件矫正，解码器适配只负责内容转写。基座路径不新增参数，增量路径按语言独立存放，避免不同语言直接互相覆盖。

### 双尺度注意力路由与相似度防御加权如何保住易混语言

#### 全局与局部分支

解码器侧语言识别以内容解码的初始语言词元为条件，容易受预训练语言先验牵引。IGA 改为与解码器无关的路由器，直接对冻结编码器输出做判断。编码器输出记为 \(B \times T \times D\)，其中 \(B\) 为批量大小，\(T\) 为时间帧数，\(D\) 为特征维度。两条深度时间卷积先分别提取长程与短程线索，核长度分别为 15 与 3，并经非线性得到全局与局部隐状态。

下式为各分支的时间注意力权重计算，评分网络先给每帧打分，再沿时间维做掩蔽归一化，被遮蔽的填充帧不参与竞争。权重越大表示该帧对判断语种越重要，不同分支的权重分布可以关注不同位置的证据。

\[\mathbf{A}_{s}=\mathrm{Softmax}_{time}\left(\psi_{s}(\mathbf{H}_{s})\right),\]

权重得到后并不直接对卷积隐状态加权，而是回到原始编码器输出做加权时间汇聚，得到各分支的 utterance 级表示。全局表示捕捉韵律与音段分布等长程线索，局部表示保留音素细节等短程变化，两者拼接为 \(B \times 2D\) 的身份特征，再送入分类器输出语言对数几率。

\[\mathbf{F}_{s}=\sum_{t=1}^{T}\mathbf{A}_{s,t}\cdot\mathbf{E}_{t}\quad s\in\{g,l\},\]

#### 相似度防御加权

路由器结构可对照分支细节图理解。左右两路各有卷积、线性、非线性与归一化组成的评分栈，下方经拼接得到身份特征，最下经分类与取最大值得到语言标签。左侧全局核为 15，右侧局部核为 3，中间拼接节点同时向分类器与后文调制模块提供身份信息。

[![原论文 Figure 3：Architecture of the DSA Router.](https://arxiv.org/html/2612.10498v1/router.png)](https://arxiv.org/html/2612.10498v1/router.png)

*论文图 3：双尺度注意力路由器：全局与局部分支汇合为身份特征再分类（原论文 Figure 3）。*

仅有结构仍不够，重演数据有限时当前语言更新容易冲掉易混历史语言的决策面。相似度防御动态加权先用冻结编码器求各语言原型，再减去基座原型均值并做归一化，求中心化余弦相似度。原始原型相似度多在 0.95 以上难以区分，中心化后近远关系更清晰。当前语言样本权重保持为 1，历史样本权重随相似度单调上调，不相似者不加权，从而守住易混边界。

### 身份条件声学残差调制与两阶段损失如何衔接解码

#### 门控残差调制

即使语言判对，偏移语言的编码器输出仍可能与预训练解码器不兼容。声学残差调制为每种新语言单独保存一套参数，在接口处做身份条件矫正。编码器输出与路由器身份特征先经各自线性投影到共享空间，身份特征沿时间展开后与每帧拼接，再经线性、归一化与双曲正切生成逐特征调制门。调制矩阵初值置零，使训练起点接近恒等映射，保留原有对齐关系。

调制执行为逐元素相乘再加回原始输入，门控为正增强对应维度，为负抑制对应维度，残差支路保证梯度与信息直通。调制后的表示再送入带对应低秩适配的解码器，身份特征同时驱动分流选择与声学矫正，形成路由与调制的闭环。

\[\mathbf{E}^{\prime}=\mathbf{E}\odot\mathbf{G}+\mathbf{E},\]

#### 两阶段损失与冻结范围

语言识别阶段采用加权交叉熵，分子为各样本交叉熵按相似度权重求和，分母为权重之和，当前语言权重为 1，越相似的历史样本权重越大。语音识别阶段采用标准序列交叉熵，只在当前语言数据上优化对应调制与适配参数，路由器保持冻结。两阶段各训练 2 轮，优化器为 AdamW，学习率取 \(10^{-4}\)，梯度裁剪为 5。

\[\mathcal{L}_{\text{lid}}=\frac{\sum_{n=1}^{|\mathbb{D}|}w_{n}\cdot\text{CE}(\textbf{z}_{n},\ell_{n})}{\sum_{n=1}^{|\mathbb{D}|}w_{n}},\]

参数边界方面，编码器全程冻结，解码器主体冻结，可更新的仅为路由器、当前语言的调制模块、低秩适配器与新语言词元嵌入。解码器低秩适配作用于注意力与线性层，秩为 16，缩放系数为 64，分类器隐层维度为 256。重演比例为 10%，相似度加权系数为 4，推理时按路由结果做硬切换，不做多分支融合。

### CL-MASR 十步扩展的平均词错误率与稳定性表现

#### 评测口径与公平前提

实验基于 Common Voice 13 的 CL-MASR 划分，基座为英语、中文、德语、西班牙语、俄语、法语、葡萄牙语、日语、土耳其语与波兰语共 10 种。新语言按卢旺达语、世界语、卡拜尔语、卢干达语、草原马里语、中库尔德语、阿布哈兹语、库尔曼吉库尔德语、弗里西语与国际语顺序扩展，每种至多 10 小时训练与各 1 小时验证测试。骨干为 Whisper-small 与 Whisper-large-v2，任务 0 省略展示，平均值覆盖任务 0 至任务 10。

\[\text{AWER}_{t}=\frac{1}{t+1}\sum_{i=0}^{t}\text{WER}_{t,i}\quad t=0,\ldots,{T-1}.\]

上式为平均词错误率，数值越低越好。后向迁移为历史任务初始与当前词错误率之差的平均，越大越好。僵化度为当前任务持续学习与联合训练参照之差，越小越好。语言识别用平均准确率，越高越好。比较对象含微调、正规化与重演类基线，以及面向多语种的 A-GEM-M、ER-E-B 与双阶段低秩适配。

|  | Method | Task1 | Task2 | Task3 | Task4 | Task5 | Task6 | Task7 | Task8 | Task9 | Task10 | AVG↓ |
|  |  | rw | eo | kab | lg | mhr | ckb | ab | kmr | fy-NL | ia | AVG↓ |
| Whisper-small | FT (Della Libera et al. 2024) | 111.82 | 84.74 | 139.92 | 103.58 | 100.10 | 102.86 | 101.92 | 115.60 | 115.27 | 114.01 | 100.90 |
| Whisper-small | MAS (Aljundi et al. 2018) | 62.25 | 66.92 | 87.92 | 88.78 | 87.48 | 96.47 | 102.47 | 141.00 | 133.89 | 121.45 | 91.70 |
| Whisper-small | ER (Rolnick et al. 2019) | 65.72 | 58.17 | 64.38 | 68.69 | 66.12 | 67.47 | 72.21 | 74.98 | 71.62 | 67.24 | 63.34 |
| Whisper-small | A-GEM-M (Kwok et al. 2024a) | 47.42 | 47.38 | 53.58 | 57.24 | 58.56 | 58.79 | 60.33 | 62.21 | 61.48 | 58.21 | 53.21 |
| Whisper-small | ER-E-B (Kwok et al. 2024b) | 47.92 | 45.71 | 52.83 | 56.84 | 58.39 | 58.36 | 60.08 | 61.99 | 61.08 | 57.94 | 52.84 |
| Whisper-small | Two-Stage LoRA (Kwok et al. 2025) | 49.72 | 42.20 | 51.46 | 56.05 | 53.53 | 58.50 | 57.88 | 59.66 | 57.05 | 59.01 | 51.38 |
| Whisper-small | IGA (Ours) | 47.20 | 38.94 | 47.65 | 52.31 | 49.20 | 50.45 | 52.89 | 54.76 | 52.52 | 50.15 | 46.92 |
| Whisper-large-v2 | FT (Della Libera et al. 2024) | 117.42 | 81.65 | 131.98 | 105.04 | 99.57 | 103.32 | 102.24 | 118.97 | 117.39 | 106.14 | 99.69 |
| Whisper-large-v2 | MAS (Aljundi et al. 2018) | 57.40 | 55.08 | 74.57 | 80.01 | 91.30 | 96.00 | 100.36 | 93.56 | 93.21 | 90.05 | 76.76 |
| Whisper-large-v2 | ER-E-B (Kwok et al. 2024b) | 42.43 | 35.83 | 46.35 | 49.38 | 50.52 | 51.27 | 53.50 | 54.52 | 52.52 | 50.08 | 45.39 |
| Whisper-large-v2 | A-GEM-M (Kwok et al. 2024a) | 40.93 | 34.16 | 44.60 | 47.98 | 48.68 | 49.27 | 51.63 | 53.52 | 51.81 | 48.99 | 44.04 |
| Whisper-large-v2 | ER (Rolnick et al. 2019) | 55.79 | 46.86 | 53.22 | 60.01 | 57.18 | 58.43 | 63.06 | 63.44 | 61.81 | 56.68 | 53.58 |
| Whisper-large-v2 | Two-Stage LoRA (Kwok et al. 2025) | 39.38 | 30.90 | 39.60 | 43.42 | 41.19 | 44.02 | 45.40 | 51.48 | 44.35 | 45.11 | 39.79 |
| Whisper-large-v2 | IGA (Ours) | 38.11 | 29.89 | 38.07 | 41.02 | 38.92 | 41.02 | 42.72 | 44.16 | 41.02 | 41.15 | 37.22 |

完整主结果覆盖两个骨干各 7 种方法的 10 个增量任务与平均值，数值单位均为 %，方向为越低越好。在展示的全部任务列与平均列上，IGA 在两种骨干上均为最低。Whisper-small 上平均值为 46.92%，较最强基线双阶段低秩适配的 51.38% 低 4.46 个百分点。Whisper-large-v2 上平均值为 37.22%，较低 2.57 个百分点，任务 10 分别为 50.15% 与 41.15%。

#### 稳定性与可塑性曲线

为观察遗忘与新语言学习能力，可看后向迁移与僵化度随任务推进的变化。四幅子图从左到右依次为小型骨干的后向迁移、大型骨干的后向迁移、小型骨干的僵化度与大型骨干的僵化度。横轴为 L1 至 L10 的学习顺序，纵轴单位均为 %。图中省略微调与 MAS 以保持清晰，剩余曲线含 ER、A-GEM-M、ER-E-B、双阶段低秩适配与 IGA。

[![原论文 Figure 4：BWT (%) and IM (%) across 10 incremental tasks on Whisper-small and Whisper-large-v2, where…](https://arxiv.org/html/2612.10498v1/BWT-IM.svg)](https://arxiv.org/html/2612.10498v1/BWT-IM.svg)

*论文图 4：两种骨干上十个任务的后向迁移与僵化度曲线对比（原论文 Figure 4）。*

后向迁移子图中 ER 明显偏低，小型骨干上低至约负 30%，其余方法集中在 0 附近，IGA 多处略高。僵化度子图波动较大，多数任务上 IGA 处于偏低位置，但在任务 10 的国际语上出现例外。原文指出重演类基线在语音识别训练中复用历史样本，而 IGA 的识别适配只用当前语言数据，因此该单点可塑性不占优。总体上 IGA 在平均词错误率最优的同时保持了有竞争力的稳定性与可塑性，且结论在两种模型规模上一致。

### 路由分支、加权策略与调制条件的消融归因

在拆解各模块贡献之前，先完整列出跨 10 个增量任务的平均词错误率主结果，单位在表题注明为 %，方向为越低越好。任务顺序与数据集小节一致，依次为卢旺达语、世界语等 10 种新语言，基座包含小型与大型两种骨干。完整表格保留全部方法行与任务列，用于对照后续消融的起点与幅度。

|  | Method | Task1 | Task2 | Task3 | Task4 | Task5 | Task6 | Task7 | Task8 | Task9 | Task10 | AVG↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Method | rw | eo | kab | lg | mhr | ckb | ab | kmr | fy-NL | ia | AVG↓ |
| Whisper-small | FT (Della Libera et al. 2024) | 111.82 | 84.74 | 139.92 | 103.58 | 100.10 | 102.86 | 101.92 | 115.60 | 115.27 | 114.01 | 100.90 |
| Whisper-small | MAS (Aljundi et al. 2018) | 62.25 | 66.92 | 87.92 | 88.78 | 87.48 | 96.47 | 102.47 | 141.00 | 133.89 | 121.45 | 91.70 |
| Whisper-small | ER (Rolnick et al. 2019) | 65.72 | 58.17 | 64.38 | 68.69 | 66.12 | 67.47 | 72.21 | 74.98 | 71.62 | 67.24 | 63.34 |
| Whisper-small | A-GEM-M (Kwok et al. 2024a) | 47.42 | 47.38 | 53.58 | 57.24 | 58.56 | 58.79 | 60.33 | 62.21 | 61.48 | 58.21 | 53.21 |
| Whisper-small | ER-E-B (Kwok et al. 2024b) | 47.92 | 45.71 | 52.83 | 56.84 | 58.39 | 58.36 | 60.08 | 61.99 | 61.08 | 57.94 | 52.84 |
| Whisper-small | Two-Stage LoRA (Kwok et al. 2025) | 49.72 | 42.20 | 51.46 | 56.05 | 53.53 | 58.50 | 57.88 | 59.66 | 57.05 | 59.01 | 51.38 |
| Whisper-small | IGA (Ours) | 47.20 | 38.94 | 47.65 | 52.31 | 49.20 | 50.45 | 52.89 | 54.76 | 52.52 | 50.15 | 46.92 |
| Whisper-large-v2 | FT (Della Libera et al. 2024) | 117.42 | 81.65 | 131.98 | 105.04 | 99.57 | 103.32 | 102.24 | 118.97 | 117.39 | 106.14 | 99.69 |
| Whisper-large-v2 | MAS (Aljundi et al. 2018) | 57.40 | 55.08 | 74.57 | 80.01 | 91.30 | 96.00 | 100.36 | 93.56 | 93.21 | 90.05 | 76.76 |
| Whisper-large-v2 | ER (Rolnick et al. 2019) | 55.79 | 46.86 | 53.22 | 60.01 | 57.18 | 58.43 | 63.06 | 63.44 | 61.81 | 56.68 | 53.58 |
| Whisper-large-v2 | A-GEM-M (Kwok et al. 2024a) | 40.93 | 34.16 | 44.60 | 47.98 | 48.68 | 49.27 | 51.63 | 53.52 | 51.81 | 48.99 | 44.04 |
| Whisper-large-v2 | ER-E-B (Kwok et al. 2024b) | 42.43 | 35.83 | 46.35 | 49.38 | 50.52 | 51.27 | 53.50 | 54.52 | 52.52 | 50.08 | 45.39 |
| Whisper-large-v2 | Two-Stage LoRA (Kwok et al. 2025) | 39.38 | 30.90 | 39.60 | 43.42 | 41.19 | 44.02 | 45.40 | 51.48 | 44.35 | 45.11 | 39.79 |
| Whisper-large-v2 | IGA (Ours) | 38.11 | 29.89 | 38.07 | 41.02 | 38.92 | 41.02 | 42.72 | 44.16 | 41.02 | 41.15 | 37.22 |

从完整数值看，冻结编码器并只做解码器适配的基线已明显优于直接微调，而身份引导的声学调制进一步拉低平均误差。小型骨干上完整模型平均为 46.92%，大型骨干上为 37.22%，在各自量级的每一任务列与平均列均为同列最低。回放类基线在个别新语言上塑性尚可，但历史任务保持偏弱，说明稳定性与塑性需要联合权衡，而非单点取胜。

#### 路由器结构对比

下精简表对比不同语言识别路由器的平均准确率，单位为 %，方向为越高越好。报告含任务 10 与多任务平均，Whisper-large 简写指 Whisper-large-v2。双尺度注意力在小型骨干任务 10 上为 90.56%，高于语言低秩适配的 85.42% 与两层多层感知机的 78.06% 与 75.28%。大型骨干上同样为 87.88% 与 94.35%，高于对照结构，说明双尺度时间证据更利于区分声学接近的语言。

| Model | Whisper-small Task10 | Whisper-small AVG↑ | Whisper-large Task10 | Whisper-large AVG↑ |
| --- | --- | --- | --- | --- |
| MLP-3 | 75.28 | 85.14 | 79.59 | 85.09 |
| MLP-6 | 78.06 | 85.71 | 73.13 | 84.88 |
| LID LoRA | 85.42 | 90.16 | 83.82 | 92.22 |
| DSA (Ours) | 90.56 | 93.76 | 87.88 | 94.35 |

该表未报告方差与置信区间，也未做人工听测，判断仅基于识别准确率。优势在两个骨干与两个统计口径上一致，且与主结果的词错误率下降方向吻合，支持路由精度是整体增益的来源之一。

#### 双尺度与加权缺失的影响

下精简表拆解全局分支、局部分支与相似度防御加权，单位为 %，越高越好。当两分支同时关闭而退为均值池化时，小型骨干任务 10 降至 75.07%，大型骨干降至 77.56%，说明注意力汇聚不可或缺。单分支保留时小型骨干为 89.26% 与 88.56%，均低于完整组合的 90.56%，支持长短时线索互补。

| Global | Local | SD-DW | Whisper-small Task10 | Whisper-small AVG↑ | Whisper-large Task10 | Whisper-large AVG↑ |
| --- | --- | --- | --- | --- | --- | --- |
| ✓ | ✗ | ✓ | 89.26 | 93.14 | 87.87 | 93.81 |
| ✗ | ✓ | ✓ | 88.56 | 93.00 | 88.68 | 93.40 |
| ✗ | ✗ | ✓ | 75.07 | 84.80 | 77.56 | 83.02 |
| ✓ | ✓ | ✗ | 88.85 | 93.20 | 86.60 | 94.17 |
| ✓ | ✓ | ✓ | 90.56 | 93.76 | 87.88 | 94.35 |

该表存在一个未胜出项。大型骨干任务 10 上仅保留局部分支为 88.68%，略高于完整组合的 87.88%，其余三列完整组合仍最高。关闭加权时小型骨干任务 10 为 88.85%，低于加权后的 90.56%，说明相似度加权有助于守住易混历史语言的边界，但增益幅度与分支互补相当，并非单点决定。

#### 调制条件与参数共享的影响

下精简表考察声学残差调制的消融，单位为 %，方向为越低越好。去掉调制后小型骨干任务 10 为 54.86%，平均为 50.85%，明显高于完整模型的 50.15% 与 46.92%。改用编码器导出嵌入代替路由身份特征后为 52.80% 与 48.71%，多语言共享一套调制后为 51.66% 与 48.17%，均差于分语言身份条件调制。

| Model | Whisper-small Task10 | Whisper-small AVG↓ | Whisper-large Task10 | Whisper-large AVG↓ |
| --- | --- | --- | --- | --- |
| w/o ARM | 54.86 | 50.85 | 44.16 | 39.69 |
| w/o Identity | 52.80 | 48.71 | 43.84 | 39.50 |
| Shared ARM | 51.66 | 48.17 | 41.98 | 37.53 |
| ARM (Ours) | 50.15 | 46.92 | 41.15 | 37.22 |

大型骨干上规律相同，完整模型任务 10 为 41.15%，平均为 37.22%，优于 3 种变体。结果支持两个判断。第一，冻结编码器下接口处调制确有增益。第二，调制需要输入相关的身份信息，且不同语言的矫正模式不宜共享。消融未涉及推理延迟与存储代价，也未评估语言顺序打乱后的稳定性。

### 适用前提、复现核对与工程选型建议

结论成立依赖若干明确前提。评测限于 Common Voice 13 的固定 10 加 10 语言与固定学习顺序，每种新语言数据充足且含重演集，指标为自动词错误率与识别准确率，未含人工听测与噪声、口音、远场等部署条件。编码器全程冻结，增益来自路由与接口调制，若允许编码器充分微调或数据极少，相对排序可能变化。

复现需核对三件事。数据划分与三阶段时长、双阶段各 2 轮与重演比例 10% 等超参必须一致，低秩适配位置与秩 16 设置亦影响结果。本次核查未发现可用的作者代码、权重或数据链接，因此不能视为开箱可运行，复现需自行实现路由器、加权与分语言调制。原文未披露硬件、耗时、显存与实时率，工程部署前需补测延迟与存储随语言数增长的曲线。

选型上若场景为语言无关推理且编码器不宜改动，该方案提供了分流加矫正的完整路径。若历史语音不可保留或新增语言极多，需权衡重演存储与分语言参数增长。若更关注单点新语言可塑性，可留意国际语任务 10 的例外，必要时在识别适配阶段引入适量历史语音。试听与可视化方面可对照降维散点与相似度矩阵理解易混关系，不宜据此推断听感优劣。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长与码率等信号规格，仅说明使用冻结 Whisper 编码器输出，推理延迟与 RTF 未报告
- **训练与评测数据**：Common Voice 13 按 CL-MASR 划分，10 种基座语言加 10 种新语言顺序扩展，每种新语言至多 10 小时训练与各 1 小时验证测试
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅说明两阶段各训练 2 轮
- **核心超参数与配置**：DSA 卷积核 15 与 3，分类器隐层 256，解码器 LoRA 秩 16 缩放 64，AdamW 学习率 1e-4 梯度裁剪 5，重演比例 10%，SD-DW 系数 4
- **推理速度与部署开销**：原文未报告 RTF、首包延迟、显存与参数增量，仅说明按路由结果选择基座模型或对应语言调制加低秩适配
- **开源产物与协议状态**：本次核查未发现经确认可用的作者代码、权重或数据链接，不可视为已公开
- **附录与补充材料要点**：原文未设附录说明，正文已含消融与相似度矩阵可视化，未报告许可限制与完整失效案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10498v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Whisper-small 平均 AWER 从 Two-Stage LoRA 的 51.38% 降至 46.92%，large-v2 从 39.79% 降至 37.22%，双骨干一致领先最强基线。

- 核心优势：DSA 任务 10 准确率 90.56% 高于译码器侧 LID LoRA 的 85.42%，完整 ARM 四列均优于无调制与共享调制对照。

- 主要短板：转写适配仅用当前语言数据，任务 10 的 Interlingua 即时可塑性不及回放基线，整体最优以单点可塑性为代价。

- 主要短板：Whisper-large-v2 任务 10 局部单分支 88.68% 高于完整 DSA 的 87.88%，完整结构非该列最优，互补性主张存例外。

- 主要短板：任务 0 未列表致平均构成不可核对，BWT 与 IM 仅定性曲线且省略高误差基线，未报告显著性检验与噪声域偏移验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
