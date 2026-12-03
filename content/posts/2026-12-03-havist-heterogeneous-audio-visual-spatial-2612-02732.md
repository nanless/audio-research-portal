---
title: "HAViST: Heterogeneous Audio-Visual Spatial-Temporal Distillation"
date: 2026-12-03
draft: false
tags: [音频事件检测, 音视频发声对象分割, 音视频问答, 知识蒸馏, Adapter]
categories: [论文速递]
description: "针对轻量音视频适配器每任务从零学习且模态不对齐的问题，HAViST 把冻结多模态大模型的空间时间与语义知识一次蒸馏到每阶段适配器与低秩更新中，同一套初始化在分割与定位上取得展示范围内最高精度而问答整体次优，代价是离线教师推理与单轮评测等前提限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02732"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "异构蒸馏让轻量适配器复用大模型的时空知识"
paper_digest_original_title: "HAViST: Heterogeneous Audio-Visual Spatial-Temporal Distillation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02732v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02732v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02732v1.pdf"
paper_digest_primary_task: "音频事件检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.adapter","label":"Adapter"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对轻量音视频适配器每任务从零学习且模态不对齐的问题，HAViST 把冻结多模态大模型的空间时间与语义知识一次蒸馏到每阶段适配器与低秩更新中，同一套初始化在分割与定位上取得展示范围内最高精度而问答整体次优，代价是离线教师推理与单轮评测等前提限制。"
paper_digest_reader_sections: [{"heading":"发声位置与事件语义为何难以用轻量模块直接学到","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先蒸馏一次再复用的两阶段总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"每阶段一次融合的空间交互与瓶颈时间建模","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"重采样对齐与空间时间融合三项损失的分工","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"同一套初始化在分割定位问答中的精度与开销","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融指向空间监督多阶段交互与可复用对齐","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论适用的边界复现核对与工程选型提醒","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Michigan State University"],"name":"Yifan Li"},{"affiliations":["The Ohio State University"],"name":"Zheda Mai"},{"affiliations":["Michigan State University"],"name":"Yu Kong"}]
paper_digest_abstract_sha256: "10fa7ac61dbd8d8586fd3004c74ac5ed9411cb929975002ea9eae7a7068a33f8"
paper_digest_sidecars: {"citation.bib":{"sha256":"6bf0629447d6f6a17ae5cdfdce3bcdfb87db9a44289f5f2718baa23a3367e586","url":"/audio-research-portal/client/papers/2026-12-03/2612-02732/citation.bib"},"citation.json":{"sha256":"49be3c2f0509ef06e5ae8a2c42d48a73b1224c7e3685b2b1aaf0975879608003","url":"/audio-research-portal/client/papers/2026-12-03/2612-02732/citation.json"},"citation.ris":{"sha256":"b80f614a80a86fd09c08ba72e23f9e675968145bcac8be2b8346b108a2e3211b","url":"/audio-research-portal/client/papers/2026-12-03/2612-02732/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e1a24b536a31856d86baf131d6f9a0fd2c052e21f00e64f65861e189872a0cb7","url":"/audio-research-portal/client/papers/2026-12-03/2612-02732/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d8bb95b3f4633d9a7835ab846b598b5c9d8bb398ed5d39bc747358cac3e072ce"
paper_digest_api_reader_plan_sha256: "45e746833db5a68e339d3ec59effb44b6769bd8dfc579911399e62d9114c49d7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c65bf6d824592f8835843151c208a49bb9890034bd73fb32255f44fddded47fb"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "08ef7ecd7dca6762a90e31c08d92369646ededf2a77e094a5538c4876e821fc8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fc221c1b7fc34c451b8c429c3e3593e9898e108469f448aa98ccffa496a2fd7a"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "02c7c5ec32f9dc321d7308f720c670366517fca582cc0165e242a7d89c912d40"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 异构蒸馏让轻量适配器复用大模型的时空知识

> 英文题目：*[HAViST: Heterogeneous Audio-Visual Spatial-Temporal Distillation](https://arxiv.org/abs/2612.02732v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yifan Li：Michigan State University
- Zheda Mai：The Ohio State University
- Yu Kong：Michigan State University

## 📌 核心摘要

**问题与瓶颈：** 音视频感知要求对齐声音与图像并在时间上定位事件或分割发声区域，输入为按秒对齐的音频片段与视频帧，输出为事件类别、问题答案或逐像素掩膜。参数高效的音视频适配保持单模态编码器冻结，仅训练跨模态小模块，但逐层插入带来推理负担，且单模态预训练特征彼此不对齐，每到一个新任务都要从零重新学习交互。多模态大语言模型（multimodal large language models, MLLMs）在大规模音视频数据上学到对齐的空间时间与语义先验，却以数十亿参数与句子级输出为代价，难以给出逐帧掩膜并满足实时部署。教师与学生还存在异构鸿沟，教师在同一序列内联合建模音频、视觉与文本，学生则按模态与时刻独立编码，且两者每秒词元数不同，无法直接对应匹配。

**核心思路与方法架构：** 与每层插入适配器的最近基线相比，本文的实质增量是每编码器阶段只插一个阶段适配器并配合模态专属低秩适配（low-rank adaptation, LoRA）位移单模态特征，再用一次异构蒸馏继承冻结 MLLM 先验，下游复用同一初始化而丢弃教师与重采样器。以一个 10 秒片段为例，10 帧 224 × 224 图像与 32 kHz 音频按 1 秒切分为 10 段，每段音频块被重复补齐至编码器所需的 10 秒输入长度，音频编码器 HTS-AT 与视觉编码器 Swin-V2-L 分别输出每段词元。阶段适配器内部分支用双向多头注意力（multi-head attention, MHA）在段内融合另一模态信息，另一瓶颈时间分支先池化压缩再经双向长短期记忆网络与时间自注意力建模 10 段演变，两路残差以零初始化可学习标量门控相加。蒸馏时可学习重采样器把学生词元映射到教师每秒音频 25 与视觉 64 的 3584 维布局，空间损失逐词元对齐语义，时间损失对齐段间相似分布，融合损失对齐片段级联合表征，预训练仅更新适配器、LoRA 与重采样器，骨干与教师全程冻结。

**关键实验与核心代价：** 在 AVE 全监督设置下按 1 秒片段分类准确率衡量，HAViST 以 83.0% 高于最强可比适配器 AVMoE 的 82.6%，同架构无蒸馏对照仅为 74.5%。在 AVSBench 上按平均交并比（mean Intersection-over-Union, mIoU）衡量，S4 单源为 82.3% 高于 AVMoE 的 81.1%，MS3 多源为 64.3% 高于 Mettle 复现的 56.0%，而 MUSIC-AVQA 总体准确率为 75.3% 低于 AVMoE 的 75.7%，其中联合问答同为 71.9%。主导收益来自空间监督与蒸馏初始化，移除空间监督使 AVE 下降 3.6 个百分点、MS3 下降 2.8 个百分点，关闭空间分支使 MS3 从 64.3% 变为 47.8%。部署代价是离线 MLLM 推理与轻量适配器，骨干加适配器小计 268.6 M 中可训练占 3.2%，AVE 全模型可训练占 3.5%，AVS 全模型因含解码器占 21.7%，AVS 五帧推理延迟为 89.4 ms 而 AVE 十段为 175.5 ms。

**适用边界与深读导览：** 结论成立依赖于冻结的 HTS-AT 与 Swin-V2-L、在 VGGSound 训练划分上 10 轮蒸馏以及 10 秒片段的评测划分，效率数字来自单张 A6000 GPU 上批量为 1 且剔除任务头、问题编码器与预训练重采样器的 float32 测量，基线为 192 × 192 帧而本文方法为 224 × 224 帧，音频拼贴长度亦不同。未覆盖因果流式推理、更细时间边界校准与除分割、定位、问答之外的下游任务，全部主结果为单轮记录而未估计种子间波动。欲深究双向注意力与瓶颈时间分支的公式含义可看方法概述和架构，欲核对损失消融、分支干预与失败分布可看实验结果与局限讨论。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 发声位置与事件语义为何难以用轻量模块直接学到

在资源受限的实时理解中，机器需要同时听见与看见。已有路线分为两类。一类冻结单模态编码器，只训练跨模态小模块，推理便宜但编码器特征本来不对齐，且每个任务都要从零学习关系。另一类多模态大语言模型在海量音视频上联合建模，特征对齐且语义丰富，但参数达数十亿量级，只能输出语句或片段级表征，难以直接给出逐帧发声掩膜。

#### 两条路线的代价与缺口

本文把输入定义为包含 \(T\) 个片段的视频，每个片段含一帧画面与对齐的 1 秒音频。学生侧用冻结的音频编码器与视觉编码器各自独立处理单模态单时刻，记第 \(t\) 秒模态 \(m\) 的学生标记为特定维度张量。教师侧用冻结的 WAVE-7B 模型联合处理 10 秒音视频，得到数量不同的教师标记。下游考查分割掩膜重合、每秒事件分类与问答回答 3 类能力。预训练在 VGGSound 训练划分上进行，每段预训练片段含 10 帧 224 × 224 画面与 10 秒 32 kHz 音频，每一秒音频块重复补齐以匹配音频编码器输入长度。

直接蒸馏的困难来自异构。第一是上下文差异，教师每个标记都融合了跨时间跨模态的联合上下文，而学生每个标记只见单模态单时刻。第二是粒度差异，教师与学生每秒的视觉与音频标记数不同，不存在一对一对应，无法直接匹配特征。先前按网格插值对齐的方法假设严格空间对应，在此并不成立，这也是需要可学习重采样器的原因。该重采样器用跨注意力按内容聚合标记，再经线性映射进入教师通道维度，训练后即丢弃。

执行过程分为两个阶段。第一阶段冻结单模态编码器与教师，只训练阶段适配器、低秩更新与重采样器，用空间、时间与融合三项损失传递局部语义、段间演化与片段整体含义。第二阶段丢弃教师与全部重采样器，保留蒸馏得到的适配器与低秩初始化，只与任务头一起微调，主干权重始终冻结，学生原生特征直接进入分割、定位与问答头。这种先耦合训练后解耦部署的安排使推理时不再承担教师与重采样开销。

#### 异构差异与一次蒸馏的安排

为兼顾效率与融合，作者在每个编码器阶段只放一个阶段适配器，而非逐层插入。该模块含两条并行分支。空间分支在同一秒内用双向多头注意力让音频标记查询视觉标记，反之亦然，再经前馈网络与零初始化门控残差回加。时间分支先在段内池化并降维，只对 \(T\) 个紧凑特征运行双向长短时记忆网络与带旋转位置编码的时间自注意力，再上投影广播到同秒全部标记。模态专属低秩更新则作用于编码器查询键值投影，推动单模态变换向教师共享空间偏移。

蒸馏目标由三项构成，权重依次为 1 、 0.5 与 1 ，教师取最后一层特征。空间损失在每秒内把重采样后的学生音频与视觉标记同时向同一教师标记靠拢，用均方误差加余弦距离保留局部细节，也让 2 模态彼此靠拢。时间损失不直接比特征，而是比较段间余弦相似经温度系数 \(\tau\) 缩放后的行分布，以行方向散度传递内容随时间演化的关系。融合损失用两个可学习查询汇总全片段双流标记，分别对齐教师末尾两处整体读出，重采样后音频为 25 个标记而视觉为 64 个标记，通道维度为 3584 。

时间分支为降低开销先在段内平均池化并降维，只对 \(T\) 个紧凑特征建模时序，再经双向长短时记忆网络、带旋转位置编码的时间自注意力与前馈网络叠加残差连接，最后上投影并广播到同秒全部标记。融合分支先把双流映射到 512 维并加入模态标记，再用两个可学习查询汇总全部时刻标记并分别投影到教师维度，以对应教师末尾两处整体读出，训练后同样丢弃。两条分支均以零初始化门控残差回加，保证初期不扰动冻结主干。

学生采用 HTS-AT 与 Swin-V2-L 作为音频与视觉编码器，低秩秩数为 16 ，适配器瓶颈宽度为 128 ，融合投影维度为 512 。预训练用 AdamW 优化 10 轮，每卡 8 个片段，新模块与低秩更新采用不同学习率与权重衰减，并经 200 步热身的余弦调度。蒸馏时教师与重采样器参与训练，下游只用学生原生特征加任务头，同一套初始化可直接用于分割、定位与问答，不再需要教师。

### 先蒸馏一次再复用的两阶段总体流程

下图展示总体两阶段结构，左侧为蒸馏，右侧为适配。建议沿箭头看主路径，从音视频输入经冻结编码器与阶段适配器，再经重采样器与投影对齐到冻结教师。同时注意火焰与雪花标记分别表示训练与冻结，右侧虚线框表示蒸馏后丢弃的模块，下游只保留学生原生特征与任务头。

[![原论文 Figure 2：Overview of HAViST. In Stage 1, stage adapters model spatial and temporal interactions between…](https://arxiv.org/html/2612.02732v1/figures-framework.png)](https://arxiv.org/html/2612.02732v1/figures-framework.png)

*论文图 2：两阶段总体结构，左侧蒸馏对齐教师，右侧适配复用学生原生特征（原论文 Figure 2）。*

左侧第一阶段冻结 WAVE-7B 教师与主干编码器，只训练阶段适配器、低秩更新与蒸馏用的重采样器。右侧第二阶段丢弃教师与全部重采样器，复用蒸馏得到的适配器与低秩更新，只训练任务头。总体目标为三项损失之和，其中 \(\mathcal{L}_{\mathrm{sp}}\) 管每秒局部语义，\(\mathcal{L}_{\mathrm{tmp}}\) 管片段间关系，\(\mathcal{L}_{\mathrm{fus}}\) 管片段级联合理解。

\[\mathcal{L}_{\mathrm{distill}}=\mathcal{L}_{\mathrm{sp}}+0.5\,\mathcal{L}_{\mathrm{tmp}}+\mathcal{L}_{\mathrm{fus}}.\]

上式把三项损失加权求和，时间项系数为 0.5，其余两项系数为 1。从直觉看，空间项拉近局部特征，时间项拉近关系分布，融合项拉近片段级摘要，三者互补。当某项系数取零时对应消融设置，梯度不再约束相应结构。下游训练时该目标不再出现，蒸馏所得的适配器与低秩更新作为初始化直接影响任务梯度的起点。

与逐层插入的已有方法相比，实质增量是每阶段只融合一次，并在编码器查询键值投影上加模态专属低秩更新。信号规格为每片段 10 秒、10 帧 224 × 224 画面与 32 kHz 音频，每一秒音频块复制补齐至 10 秒输入。推理时保留适配器与低秩更新，丢弃教师与重采样器，因此下游不增加对齐模块的额外开销。

### 每阶段一次融合的空间交互与瓶颈时间建模

下图为阶段适配器结构，顶部为第 i 阶段的视觉与音频输入，中部为 4 个并行分支，底部经相加进入下一阶段。建议先区分红色与绿色箭头分别对应的视觉与音频流，再看中间两个跨模态空间分支与两侧时间分支的位置，最后看相加节点如何把残差写回各模态。

[![原论文 Figure 3：Stage adapter architecture. Stage adapter includes two components: cross-modal spatial adapter and…](https://arxiv.org/html/2612.02732v1/figures-stage-adapter2.svg)](https://arxiv.org/html/2612.02732v1/figures-stage-adapter2.svg)

*论文图 3：阶段适配器结构，双向空间分支与瓶颈时间分支并行后相加（原论文 Figure 3）。*

图中 A 到 V 与 V 到 A 分支做双向多头注意力，查询来自本模态，键与值来自另一模态，输出经前馈网络与上投影加回输入。时间分支先在每秒内平均池化再降维，只在 T 个紧凑特征上建模。计算目标是让每层特征在进入下一阶段前已融合另一模态的空间线索与跨秒的时间上下文，其中 \(X^{m}\) 为本模态输入，\(X^{\bar{m}}\) 为另一模态输入。

\[H^{m}=\operatorname{MHA}\bigl(\mathcal{Q}_{m,\theta}(X^{m}),\mathcal{K}_{m,\theta}(X^{\bar{m}}),\mathcal{V}_{m,\theta}(X^{\bar{m}})\bigr),\]

上式用本模态做查询、另一模态做键值，直觉是让声音去检索相关图像区域，同时让图像去检索相关声音成分。注意力权重均匀时接近平均融合，尖锐时接近选择性指向。若键值语义不对齐，检索就会失准，这正是低秩更新要把单模态特征移向教师共享空间的原因。输出经前馈细化与门控残差写回，直接改变下一阶段编码器的输入分布。

时间分支用双向长短时记忆网络与时间自注意力堆叠，并在查询键上用旋转位置编码，输出上投影后广播到同一秒的全部标记。2 分支门控均初始化为零，训练初期接近恒等映射，后期逐步加入跨模态更新。低秩更新作用于编码器内部的查询键值投影，与阶段边界的特征交换互补，共同完成编码器对齐。

### 重采样对齐与空间时间融合三项损失的分工

粒度差异需要可学习的重采样器来弥合。每个模态用 Mm 个可学习查询做交叉注意力，把本秒归一化后的学生原生标记聚合成与教师相同版式，再经线性投影映射到 D 维。原文取音频查询数为 25，视觉为 64，教师维度为 3,584。融合侧另用两个查询汇总全部 T 乘 N 个标记，分别对应教师的两个片段级读出，投影维度为 512。

\[\mathcal{L}_{\mathrm{sp}}=\frac{1}{2T}\sum_{m\in\{a,v\}}\sum_{t=1}^{T}\frac{1}{M_{m}}\sum_{i=1}^{M_{m}}\ell_{\mathrm{align}}\bigl(\widehat{X}_{t,i}^{m},Y_{t,i}^{m}\bigr).\]

上式先对重采样后的学生标记与同秒教师标记计算均方误差加余弦距离，再在两种模态与 T 秒上平均。均方项约束幅度接近，余弦项约束方向一致，两者相加可同时保留细节与语义。若完全匹配则损失为零，若方向相反或幅度远离则损失增大。梯度同时推动学生特征向教师靠拢，并因双模态共用同一教师目标而间接拉近音频与视觉。

时间结构不在原生特征上直接匹配，而在关系上匹配。先把每秒原生标记池化为 \(s_{t}^{m}\) 与 \(u_{t}^{m}\)，再对除对角线外的余弦相似度做温度为 0.05 的行归一化，得到学生分布与教师分布，其中 \(\tau\) 控制分布尖锐程度，\(D_{\mathrm{KL}}\) 衡量行分布差异。

\[\mathcal{L}_{\mathrm{tmp}}=\frac{1}{2T}\sum_{m\in\{a,v\}}\sum_{t=1}^{T}D_{\mathrm{KL}}\!\left(P_{t,:}^{m,\mathrm{T}}\,\|\,P_{t,:}^{m,\mathrm{S}}\right).\]

上式对每个查询秒计算教师关系分布到学生关系分布的行向散度，再平均。直觉是传递内容如何随时间演变，而不要求特征绝对相等。温度趋近零时分布集中于最相似邻秒，温度增大时趋于均匀。散度为零意味着演变节奏一致。融合损失用同样距离约束片段级摘要，重采样器只在预训练出现，下游直接使用学生原生特征。

### 同一套初始化在分割定位问答中的精度与开销

评测采用标准划分，分割在 AVSBench 的 S4 与 MS3 上用平均交并比，定位在 AVE 上用每秒分类准确率，问答在 MUSIC-AVQA 上分音频视觉与联合问题统计准确率。公平性上需注意，学生用 224 × 224 帧而多数基线剖析用 192 × 192 帧，参数口径含任务头与旁路模块差异，显存为代理指标且不含任务头，消融均为单轮最佳而非多种子均值。

| Method | Backbone + adapters Total (M) | Backbone + adapters Adapter trainable (%) | Full model Total (M) | Full model Trainable (%) | Backbone + adapter GPU costs Training proxy memory (GB) | Backbone + adapter GPU costs Inference memory (GB) | Backbone + adapter GPU costs Inference latency (ms) | mIoU (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AVSBench-S4 (single source) |  |  |  |  |  |  |  |  |
| LAVisH† [36] | 362.2 | 28.2 | 508.4 | 55.0 | 5.8∗ | 1.7∗ | 95.7∗ | 78.0 |
| DG-SCT† [14] | 448.6 | 42.0 | 594.8 | 61.5 | 6.7∗ | 2.0∗ | 100.5∗ | 80.9 |
| AVMoE† [13] | 459.8 | 43.4 | 606.0 | 62.2 | 8.9∗ | 2.1∗ | 142.6∗ | 81.1 |
| Mettle‡ [79] | 264.1 | 1.5 | 327.6 | 20.6 | 1.3∗ | 1.3∗ | 57.6∗ | 80.5 |
| Stage adapter w/o HAViST | 268.6 | 3.2 | 332.3 | 21.7 | 3.8 | 1.3 | 89.4 | 79.6 |
| Stage adapter w/ HAViST | 268.6 | 3.2 | 332.3 | 21.7 | 3.8 | 1.3 | 89.4 | 82.3 |
| AVSBench-MS3 (multiple sources) |  |  |  |  |  |  |  |  |
| LAVisH† [36] | 370.3 | 29.8 | 516.5 | 49.6 | 5.3∗ | 1.7∗ | 98.6∗ | 49.1 |
| DG-SCT† [14] | 456.7 | 43.0 | 602.9 | 56.9 | 7.1∗ | 2.1∗ | 118.8∗ | 53.5 |
| AVMoE† [13] | 371.2 | 29.9 | 517.4 | 49.7 | 7.7∗ | 1.7∗ | 152.1∗ | 54.5 |
| Mettle‡ [79] | 270.6 | 3.9 | 291.7 | 21.6 | 1.6∗ | 1.4∗ | 64.6∗ | 56.0 |
| Stage adapter w/o HAViST | 268.6 | 3.2 | 332.3 | 21.7 | 3.8 | 1.3 | 89.4 | 48.4 |
| Stage adapter w/ HAViST | 268.6 | 3.2 | 332.3 | 21.7 | 3.8 | 1.3 | 89.4 | 64.3 |

上表显示分割收益与部署成本。在 S4 与 MS3 上，含蒸馏的阶段适配器分别取得 82.3% 与 64.3% 的平均交并比，在展示行列范围内均为最高。相对此前较强的可复现方法，MS3 领先约 8.3 个百分点，相对同结构无蒸馏控制提升约 15.9 个百分点。两阶段适配器变体共享同一剖析成本，推理延迟与显存未因蒸馏增加。

| Method | Backbone + adapters Total (M) | Backbone + adapters Adapter trainable (%) | Full model Total (M) | Full model Trainable (%) | Backbone + adapter GPU costs Training proxy memory (GB) | Backbone + adapter GPU costs Inference memory (GB) | Backbone + adapter GPU costs Inference latency (ms) | Acc. (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LAVisH† [36] | 362.3 | 28.2 | 374.9 | 30.6 | 8.3∗ | 1.9∗ | 158.1∗ | 78.6 |
| DG-SCT† [14] | 448.7 | 42.0 | 461.3 | 43.6 | 11.0∗ | 2.2∗ | 185.8∗ | 82.2 |
| AVMoE† [13] | 350.6 | 25.8 | 404.0 | 34.9 | 8.8∗ | 1.8∗ | 171.4∗ | 82.6 |
| Mettle‡ [79] | 337.5 | 22.9 | 338.0 | 23.0 | 3.4∗ | 1.8∗ | 130.8∗ | 82.0 |
| Stage adapter w/o HAViST | 268.6 | 3.2 | 269.6 | 3.5 | 6.1 | 1.5 | 175.5 | 74.5 |
| Stage adapter w/ HAViST | 268.6 | 3.2 | 269.6 | 3.5 | 6.1 | 1.5 | 175.5 | 83.0 |

上表显示定位结果。含蒸馏模型取得 83.0% 的准确率，在展示行列范围内最高，相对同结构无蒸馏控制提升 8.5 个百分点。其主干加适配器约 268.6 M，可训练占比约 3.2%，明显小于对比方法的 22.9% 至 42.0%。推理延迟约 175.5 ms，与无蒸馏控制相同，说明精度增益来自初始化而非增加部署参数。

| Method | Backbone + adapters Total (M) | Backbone + adapters Adapter trainable (%) | Full model Total (M) | Full model Trainable (%) | Backbone + adapter GPU costs Training proxy memory (GB) | Backbone + adapter GPU costs Inference memory (GB) | Backbone + adapter GPU costs Inference latency (ms) | Accuracy (%) AQ | Accuracy (%) VQ | Accuracy (%) AVQ | Accuracy (%) Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LAVisH† [36] | 360.8 | 27.9 | 372.6 | 29.5 | 7.8∗ | 1.9∗ | 160.3∗ | 75.4 | 79.6 | 70.1 | 73.6 |
| DG-SCT† [14] | 447.2 | 41.8 | 517.6 | 49.1 | 10.5∗ | 2.2∗ | 193.1∗ | 77.4 | 81.9 | 70.7 | 74.8 |
| AVMoE† [13] | 373.0 | 30.3 | 443.5 | 40.5 | 12.6∗ | 1.9∗ | 259.6∗ | 77.6 | 82.7 | 71.9 | 75.7 |
| Mettle‡ [79] | 278.0 | 6.4 | 289.8 | 9.3 | 1.7∗ | 1.5∗ | 112.7∗ | 74.3 | 78.7 | 69.5 | 73.1 |
| Stage adapter w/o HAViST | 268.6 | 3.2 | 277.7 | 6.3 | 6.1 | 1.5 | 175.5 | 73.4 | 80.2 | 69.1 | 72.8 |
| Stage adapter w/ HAViST | 268.6 | 3.2 | 277.7 | 6.3 | 6.1 | 1.5 | 175.5 | 75.8 | 82.3 | 71.9 | 75.3 |

上表显示问答结果。含蒸馏模型整体为 75.3%，低于最强对比方法的 75.7%，联合问题与该方法同为 71.9%，视觉问题为 82.3%，略低于 82.7%。该结论依赖原文完整 Table 3 的展示列，未展示列不参与排序。原文指出该方法省去了对比方法常用的额外跨模态定位阶段，但剖析未覆盖最终问答头的完整成本，且均为任务准确率而无人工听测对照。

### 消融指向空间监督多阶段交互与可复用对齐

消融均为单轮记录的最佳下游分数，不估计多种子方差。下图比较移除各项损失后的精度变化，协议在附录中说明空间移除同时去掉其训练期重采样器，时间移除保留时间网络结构。建议先看完整模型的基准条，再看三处移除条形的缩短幅度，最后对比分割与定位任务的敏感差异。

[![原论文 Figure 5：Distillation objective ablations. Recorded single-run AVE accuracy and AVS mIoU (%).](https://arxiv.org/html/2612.02732v1/distillation-ablation.svg)](https://arxiv.org/html/2612.02732v1/distillation-ablation.svg)

*论文图 5：蒸馏目标消融条形图，空间监督移除后下降幅度最大（原论文 Figure 5）。*

图中完整模型在 AVE、S4 与 MS3 上分别为 83.0%、82.3% 与 64.3%。移除空间监督后分别降至 79.4%、79.8% 与 61.6%，为三项中最大降幅。移除融合监督对 AVE 影响约 3.1 个百分点而对 MS3 仅约 0.4 个百分点，时间监督呈现类似的任务差异。重采样器对比插值的另一组条形显示可学习聚合在三任务上均更高。

[![原论文 Figure 8：Cross-modal update strength by stage.](https://arxiv.org/html/2612.02732v1/stage-av-residual.svg)](https://arxiv.org/html/2612.02732v1/stage-av-residual.svg)

*论文图 8：各阶段跨模态更新强度，视觉到音频早峰值而音频到视觉后增强（原论文 Figure 8）。*

图中视觉到音频更新在第 2 阶段峰值达 64.1%，而音频到视觉更新从第 1 阶段的 3.1% 增至第 4 阶段的 49.2%。这种非对称深度分布支持多阶段交互优于仅末阶段融合。仅末阶段保留双分支会损失定位精度，把时间建模集中到末阶段并加宽也未恢复分布式交互的精度，说明容量集中不能替代分布式的时空交换。

| Visual encoder | Audio encoder | AVE Acc. | S4 mIoU | MS3 mIoU | AVQA Acc. |
| --- | --- | --- | --- | --- | --- |
| Swin-V2-L | HTS-AT | 83.0 | 82.3 | 64.3 | 75.3 |
| EUPE ViT-B/16 | HTS-AT | 81.9 | 82.3 | 65.1 | 75.0 |

上表比较更换视觉编码器后的兼容性。EUPE 与 HTS-AT 组合在 S4 上同为 82.3%，在 MS3 上为 65.1% 略高于主参考的 64.3%，在定位与问答上略低。原文明确两行预训练时长、微调策略与任务头不同，不能归因于编码器排序。冻结蒸馏所得低秩更新仍保留大部分精度，微调再带来约 0.6 个百分点与 2.2 个百分点以内的增益。

### 结论适用的边界复现核对与工程选型提醒

结论成立依赖 3 个前提。第一需要离线教师推理成本，蒸馏时需运行冻结的 7B 量级教师并缓存特征，训练后方可丢弃。第二时间模块只建模片段级关系，依靠池化后的段间相似分布传递演化结构，未探索更细粒度与因果流式。第三下游仅验证分割、定位与问答，更多任务的通用性尚未验证。平均特征一致性提升不保证每条决策同步改善，附录用反例说明了这一点，如整体相似改善仍可能改变最近邻排序。

#### 前提约束与复现口径

复现核对上，本次未发现可验证的作者资源链接，不得声称代码模型或数据已公开。训练硬件型号原文未披露，剖析用单张 RTX A6000 批量为 1 且不含任务头，训练显存为代理测度而非任务训练实测。对照方法与学生分辨率不同，部分精度来自文献而部分来自复现，跨方法延迟差异不能完全归因于适配器。消融与主结果多为单轮最佳，未报告多种子标准差，邻近轮次差异不宜解读为显著优劣。

教师选择与训练轮次追踪进一步限定了结论口径。冻结最后一层特征的读出比较显示 WAVE 更具竞争力，完整蒸馏后达 83.0% 事件精度，高于记录的另一教师配方 82.1% 。预训练轮次追踪显示多声源分割的大部分增益在前 4 轮内出现，第 8 轮达 64.4% 而第 10 轮为 64.3% ，单声源分割则改善更为平缓，说明有效迁移出现较早而后期增益与任务相关。

效率比较限定在主干与适配器范围内，任务头、问题编码器与旁路模块不计入剖析，训练显存为三次前向反向与优化器步骤的代理测度，而非任务损失训练实测。同一部署容量下比较显示，阶段适配器可训练占比仅 3.2% ，显著少于对照方法的 20% 至 40% 区间，分割、定位与问答仍取得一致提升，多声源分割与事件分类的增益最为明显，说明一次蒸馏的初始化在不同空间与语义需求间复用。剖析输入与随机权重仅度量结构开销，与精度测量分离。

#### 失效形态与部署取舍

失效分布提示校准短板。在 AVE 的 665 个错误秒中，误激活占 388 个，漏检与错类分别占 123 个与 154 个，存在与否错误占比约四分之三，背景秒被赋予事件标签的比例远高于事件秒被判为背景。在 MS3 的 320 帧中，88 帧低于 0.5 ，其中小目标更易丢失，前景占比至多 2% 时 36 帧中有 25 帧低于 0.5 。问答中定位比较与时间 3 组错误率均超 33%，而存在性问题仅约 17.7%，关系型问题集中贡献了 40% 以上错误，视觉定位错误率则仅为 18.6% 。

分支平均增益下仍有局部回退。在同一检查点上关闭空间残差会使测试平均交并比下降 16.5 个百分点，关闭时间残差下降 1.2 个百分点，但仍有 5 个与 20 个片段分别被空间与时间分支拉低。空间分支开启后前景召回从 64.3% 升至 71.4%，背景误报从 8.0% 降至 2.9%，说明并非单纯放大掩膜。时间分支在已有解码器时间模块之上进一步降低误报，代价是召回小幅回落，整体更偏向精选掩膜。

跨模态更新的深度分布呈现不对称，视觉到音频的更新在第 2 阶段达 64.1% ，而音频到视觉的更新从第 1 阶段的 3.1% 递增至第 4 阶段的 49.2% ，这与仅保留末阶段交互时掩膜预测下降更多而事件分类保留较多的现象一致。时间关系监督则校准了连续性偏差，音频关系散度从 0.4 降至 0.1 ，视觉从 0.3 降至 0.1 ，相邻段概率质量更接近教师，表明显式关系传递补足了仅有时序结构难以恢复的部分。多阶段交互因此比末端单点融合更符合 2 模态在不同层级获益的规律。

工程上若追求低部署成本，可复用蒸馏初始化并冻结低秩更新以保留大部分精度，多声源分割再考虑微调，微调带来约 0.6 个百分点与 0.4 、 2.2 个百分点的增益。重采样器与教师只用于预训练，下游无额外开销，阶段适配器每阶段仅一次融合也比逐层插入更省。需要更低延迟时可合并低秩并将主干转 BF16 ，适配器保持单精度，5 帧与 10 帧延迟分别降至约 52.7 ms 与 92.5 ms ，但该数值不与 FP32 对照混排。选型应以任务校准需求为准，而非仅看平均精度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：预训练每片段含 10 秒音频与 10 帧画面，画面为 224 × 224，音频采样率为 32 kHz，每一秒音频块复制补齐至编码器所需的 10 秒输入长度，视频按每秒 1 帧切分，下游沿用相同切分，剖析时基线用 192 × 192 帧，延迟在单张 RTX A6000 上批量为 1 时测得
- **训练与评测数据**：蒸馏用 VGGSound 训练划分，下游评测用 AVSBench 的 S4 与 MS3 划分、AVE 全监督划分与 MUSIC-AVQA 划分，均采用标准划分，原文未在正文给出各划分样本数与时长统计，分析另用 VGGSound 测试集的 500 个与 100 个片段子集
- **算力与训练耗时**：原文未披露蒸馏训练所用 GPU 型号与数量，仅说明用 AdamW 训练 10 轮，每 GPU 8 个片段，效率剖析在单张 RTX A6000 上批量为 1 测得，训练显存为代理指标而非任务损失训练显存
- **核心超参数与配置**：低秩更新秩为 16，适配器瓶颈宽度为 128，时间分支宽度为 128，低秩学习率为 2e-4，新模块为 5e-4，权重衰减分别为 0 与 0.05，余弦调度含 200 步热身，温度系数为 0.05，蒸馏权重为 1 与 0.5 与 1，教师维度为 3,584，融合维度为 512
- **推理速度与部署开销**：学生主干加适配器约 268.6 M，可训练占比约 3.2%，5 帧输入推理延迟约 89.4 ms，10 帧约 175.5 ms，推理显存约 1.3 GB 至 1.5 GB，合并低秩并转 BF16 可降至约 52.7 ms 与 92.5 ms，剖析不含任务头与重采样器
- **开源产物与协议状态**：本次未发现来源绑定且完成验证的作者资源链接，不得声称代码模型或数据已公开，原文未说明开源许可与可运行版本
- **附录与补充材料要点**：附录含阶段残差测量方法、时间关系可视化、分支干预协议、消融单轮协议与教师选择配置、跨骨干配置、效率口径与参数分解、融合语义分析与全量失效分布及代表性错误案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02732v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：HAViST在AVE83.0%、S4 82.3%、MS3 64.3%均为同表最高，MS3超Mettle复现8.3个百分点且同架构无蒸馏对照仅74.5%/48.4%。

- 核心优势：同一模型分支干预与三项损失消融齐备，关闭空间分支MS3下降16.5个百分点且2000次自助95%区间为[12.3,20.4]。

- 核心优势：每阶段单适配器并行空间双向注意力与瓶颈时间分支，配合LoRA与可学习重采样器及空间/时间/融合三重损失，形式化完整自洽。

- 主要短板：全部主结果为单轮最佳且附录声明不估计种子间波动，相邻轮次差异不具显著性含义。

- 主要短板：MUSIC-AVQA总体75.3%低于AVMoE的75.7%，可学习重采样仅图示趋势无数值，教师选择两面板协议不匹配不能孤立教师效应。

- 主要短板：效率对比基线192×192而本文224×224且剔除任务头与问题编码器，训练显存为代理值，跨方法延迟归因受限。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
