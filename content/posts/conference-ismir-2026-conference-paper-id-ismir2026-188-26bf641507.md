---
title: "Latent Trace Guidance for Generative Control Without Disentangled Data in Symbolic Melodic Harmonization"
date: 2026-12-14
draft: false
description: "针对同一旋律只有一种和声标注导致风格与内容纠缠的问题，本文用模型自身末层池化轨迹经特征调制回注生成，对比激活转向，在逐曲跨风格引导中以平均偏离降低为收益，以实例波动与结构保持的权衡为代价。"
tags: ["Adapter", "生成模型", "音乐", "符号音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无拆分数据时如何用潜在轨迹引导符号旋律配和声"
paper_digest_original_title: "Latent Trace Guidance for Generative Control Without Disentangled Data in Symbolic Melodic Harmonization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-188"
paper_digest_workbench_source_sha256: "8546b381e1a60db73cb7bd7e100e44e6e32e9e6dbe562fec8d42eaca1116a954"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_188.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1IMVMZj7N1HL1ezbbJRD28zNswYf2TMGc&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对同一旋律只有一种和声标注导致风格与内容纠缠的问题，本文用模型自身末层池化轨迹经特征调制回注生成，对比激活转向，在逐曲跨风格引导中以平均偏离降低为收益，以实例波动与结构保持的权衡为代价。"
paper_digest_reader_sections: [{"heading":"单一和声标注为何卡住风格控制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双主干与特征调制的端到端流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"池化轨迹、仿射注入与激活转向的对照","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"外来与归位损失如何联合训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"逐曲引导的平均偏离与方向不对称","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece","Athena RC, Athens, Greece"],"name":"Maximos Kaliakatsos-Papakostas"},{"affiliations":["Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece"],"name":"Dimos Makris"},{"affiliations":["Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece","Athena RC, Athens, Greece"],"name":"Konstantinos-Theodoros Tsamis"},{"affiliations":["Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece","Athena RC, Athens, Greece"],"name":"Konstantinos Soiledis"},{"affiliations":["Athena RC, Athens, Greece"],"name":"Vassilis Katsouros"}]
paper_digest_abstract_sha256: "5b20d92960e88fda1df71a30624f5f0011450886ec38a141bb007554c882cc7f"
paper_digest_sidecars: {"citation.bib":{"sha256":"3f08ebf7a7631d636e4c12b82dc55d25ad28b5a59ebc38b3aec85592553c77ec","url":"/audio-research-portal/client/papers/2026-12-14/conference-26bf641507a83159d816cd41/citation.bib"},"citation.json":{"sha256":"0218a66e1c1750399c3fa3e2d044944097da208f887204d38795d031ec8c892c","url":"/audio-research-portal/client/papers/2026-12-14/conference-26bf641507a83159d816cd41/citation.json"},"citation.ris":{"sha256":"3b6d556dc90a841d36993ec55f3c1d2939c511d91612ce1fbdc3119aa49fa82b","url":"/audio-research-portal/client/papers/2026-12-14/conference-26bf641507a83159d816cd41/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9d9ea3d6c8befbe443d2e9104dbcbd0978bfffec0fcd30c345f5c072c65677e9","url":"/audio-research-portal/client/papers/2026-12-14/conference-26bf641507a83159d816cd41/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-188"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_188.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1IMVMZj7N1HL1ezbbJRD28zNswYf2TMGc&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "530dc2dbf46595daadd65bc58bf39043d7eb7d80d5b79da429d5fdb99dc00960"
paper_digest_api_reader_plan_sha256: "ea211c1b66ee738572b2e31eac40fc18e6f1d6512cead7bf8c57907c64061228"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "022bb30bfacdae582302648a1ee2843014524a01ccc03dd8008f8544b2ce8750"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "45df103510998d697e6c3a74e8115ccd3be2b887db0e68c6c13562a59f7e0f8d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3a007a772cc9ef6a020f9d3b7faa427ec19d482f8544f618a928ab733855a668"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "86c27bf349cffe28c7a9675c5116ad2282b6b69925eed01f9438bfa81cd73b7d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "Adapter"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 无拆分数据时如何用潜在轨迹引导符号旋律配和声

> 英文题目：*Latent Trace Guidance for Generative Control Without Disentangled Data in Symbolic Melodic Harmonization*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-188`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_188.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IMVMZj7N1HL1ezbbJRD28zNswYf2TMGc&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[生成模型](/audio-research-portal/papers/?concept=method.generative)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Maximos Kaliakatsos-Papakostas：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Dimos Makris：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece
- Konstantinos-Theodoros Tsamis：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Konstantinos Soiledis：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Vassilis Katsouros：Athena RC, Athens, Greece

## 📌 核心摘要

**问题与瓶颈：** 符号化旋律配和声输入为按四分音符量化的旋律，输出为同一时间网格上的和弦符号序列，两者共享时序且呈一对多关系。现有数据对每条旋律仅提供一种配和声，把潜在多样性坍缩为固定映射，使旋律内容与和声风格在数据层面纠缠。常规条件生成依赖配对监督选择已有行为，而循环一致性与说话人嵌入类解耦依赖同一内容跨风格多次出现的隐式监督，在此难以成立，直接操控表示同样假设目标变化已在训练分布中出现，因而难以实现单映射数据下的跨风格可控配和声。

**核心思路与方法架构：** 与激活转向直接在完整激活空间做加性偏移不同，本文冻结预训练 Transformer 主干，仅经紧凑池化潜在轨迹由可学习的特征线性调制完成全局对齐。轨迹指末层与和声位置对应隐表示的时间平均池化，用于概括一次配和声在旋律上下文中的整体谐波倾向，可取自与当前旋律无关的异源乐曲。以单条样本为例，长度为 L 的旋律被编码为二值钢琴卷帘 PC ∈ {0, 1}L×13，前 12 维为音级、第 13 维标记小节线，和声为词表 12 乘 29 共 348 种的符号序列并以 `<nc>`、`<pad>` 与 `<bar>` 处理缺失与结构。异源轨迹经每层后调制按 H̃(l) = γ(l)(g) ⊙ H(l) + β(l)(g) 做逐通道仿射变换，无引导时旁路而完全恢复预训练行为，单编码器迭代解掩码生成，因果掩码双栈则由编码器读旋律、解码器经交叉注意力自回归生成，训练以外源轨迹仅施加潜在对齐损失、以同源真实配和声同时施加对齐与交叉熵，两类样本同批出现以兼顾可控性与结构正确性。

**关键实验与核心代价：** 跨风格评测在 Nottingham 传统和声与 Jazz 标准曲两域间进行，以 9 项和声、旋律和声对齐与节奏指标相对目标风格均值的归一化偏差均值衡量，越低越接近目标风格，生成均采用核采样 p = 0.9 与温度 0.5。在平均引导下，单编码器 LT-fhl (λ = 0.15) 平均偏差 0.6341 低于未引导参照的 0.8132，也低于全层激活转向的 0.7713，分方向看 Nottingham 导向 Jazz 为 0.8645 低于参照的 1.0361，Jazz 导向 Nottingham 为 0.4038 低于参照的 0.5902。代价上，仅调制基线 LT-l 的 0.8055 与仅对齐变体 LT-f 的 0.8052 均近乎回到未引导水平，f 变体虽在部分对数几率计数上放大目标却伴随序列级质量退化，逐曲实例引导整体弱于平均分布引导。在因果掩码架构下激活转向平均 0.7570 低于 LT-fhl 的 0.8256，控制以冻结主干、仅更新轻量调制投影与紧凑池化向量为代价，替代了激活转向逐层高维转向张量的存储与施加，无引导旁路则零额外开销但仍保留单步解掩码的推理步数。

**适用边界与深读导览：** 结论成立前提是目标风格可由模型自身隐空间的池化轨迹表达，且引导轨迹与待配旋律失配可调和，任意外部模态经适配器映射仅为框架设想而未经验证。未覆盖多风格混合、人声演唱旋律与实时部署约束，两域均为西方调性与爵士和声而存在传统偏置，且评测仅用符号统计指标而无人工听测。深读可沿外源可控性与同源结构锚定如何经 λ 权衡、单编码器与显式交叉注意力双栈为何对同一调制响应不同，以及平均分布引导与单曲实例引导的稳定性差异这条线索核查机制与权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/NeuraLLMuse/LatentTraceGuidance.git> → <https://github.com/NeuraLLMuse/LatentTraceGuidance> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单一和声标注为何卡住风格控制

#### 旋律内容与和声风格的纠缠

符号旋律配和声的输入是旋律，输出是与之对齐的和弦序列，二者在同一时间网格上共同推进。关系本质是一对多，同一旋律可以走向传统进行，也可以走向爵士色彩，但现有数据集对每条旋律只保留一种和声，把多峰分布坍缩为固定映射。模型因此只见过内容与风格绑定的样本，学不到在保持旋律骨架的同时切换和声倾向的对照信号，这是后续控制困难的根源。

主流可控生成路线在此处遇到统计与物理双重瓶颈。即插即用类方法靠梯度修正输出或隐表示，前缀调谐类方法靠可学习嵌入引导行为，特征调制类方法靠仿射变换缩放中间激活，它们都假设待控制行为已在训练分布中出现，引导只是选择或放大。视觉中跨域翻译与语音中说话人嵌入或风格词元，依赖同一内容在不同风格下自然出现，从而获得隐式拆分监督。配和声数据恰好缺少这种多样性，显式条件与解耦训练都失去支点。

#### 纯形设置隔离的干扰因素

本文把控制重写为隐空间对齐。引导信号不必来自标签，可以是任意来源的向量，只要能经适配器映射到模型表示空间。在纯形实例中，引导直接取自模型自身末层隐状态在和声位置上的时间平均，再在生成时回注。这样做排除了辅助模块与学习变换的干扰，可以与激活转向做同分布对照，检验跟随潜在模式本身是否足以产生控制，而无需同一输入的多种解耦实现。

输入输出规格因此很干净。旋律被聚合成四分音符分辨率的二值音级表示，附加一维小节边界，和声是固定词表中的和弦词元序列，跨多步的和弦按步重复，另设无和弦、填充与小节标记。评测不看单步命中，而是看生成群体的和声统计是否靠近目标风格。对入门者而言，关键是区分训练时可见掩码的课程遮挡方向与推理时解掩码的顺序，前者是遮挡多少，后者是按置信度优先还是从左到右，二者不可混为一谈。

#### 骨干结构与评测视角的分工

两类骨干分工不同。单编码器结构联合编码旋律与和声，源自 BERT 并以遮蔽语言建模适配生成，推理时将和声初始化为全遮蔽并按置信度逐个解开，低熵高确定预测优先显现。因果遮蔽双栈结构保留双栈形态，由编码器处理旋律、解码器经交叉注意力生成和声，训练仍用遮蔽目标并施加因果约束，推理时从头至尾自回归生成。该对照隔离了交叉注意力接口的作用，而不引入训练目标或对齐方式的额外混杂。

预训练与评测条件同样明确。预训练使用转写为符号形式的四个清洗曲库，规模分别为 15,440 首、4,436 首、888 首与 547 首，采用 95% 与 5% 的训练验证划分。评测覆盖和弦分布、和声与旋律协调、节奏连贯三组共 9 个指标，对每个指标计算生成均值相对真实均值的归一化偏离再取无权重平均，数值越低表示越靠近目标风格。这一设计使风格靠近程度可比，也为后文跨风格引导的不对称现象留下解释线索。

### 双主干与特征调制的端到端流程

#### 主干保留的部分与新增的调制

方法保留预训练主干的权重与表示网格，只新增每层之后的特征调制模块。单编码器主干联合编码旋律与和声，基于掩码语言建模改写为生成器，推理时从全掩码出发迭代揭示词元。因果掩码双栈保留编码器处理旋律、解码器经交叉注意力生成和声的双栈结构，但训练仍用掩码预测加因果约束，而非标准逐词元教师强制。这种设计固定了音高网格与位置对齐，只隔离交叉注意力的影响。无引导向量时调制模块被旁路，网络精确回到预训练行为，这就是相等条件下的规定动作。

信号规格决定张量形状。以 8 小节、每小节 4 个四分音符为例，步数 \(L = 32\)。旋律张量形状为 \(32 \times 13\)，前 12 维是音级有无，第 13 维标小节起始且该步音级全置零。和声序列长度同为 32，词表名义为 12 音级乘 29 和弦质量共 348 种，再加无和弦、填充与小节等特殊词元。隐表示记为 \(H^{(l)} \in R^{L \times d}\)，其中 \(d\) 的具体数值原文未披露。

#### 引导向量的取出与注入分工

潜在轨迹是对末层和声位置隐状态的时间平均，用以概括整段和声在旋律语境中的全局特征。单编码器只取和声位置而排除旋律输入，因果掩码双栈只取解码器侧表示。取出属于检索，注入属于融合，二者分工不同，不可互换。检索指从单个参考或多个目标曲目平均中得到引导向量，融合指经特征调制把该向量注入各层。异源引导来自另一首乐曲的轨迹，同源引导来自本旋律真实和声的轨迹，通用设想还允许经可学习适配器接入任意外部信号，但本文为隔离机制仅验证自指情形。

调制的用途是一步仿射变换，形式为 \(\tilde{H}^{(l)} = \gamma^{(l)}(g) \odot H^{(l)} + \beta^{(l)}(g)\)，其中 \(g\) 为引导向量，\(\gamma^{(l)}\) 与 \(\beta^{(l)}\) 为可学习投影，\(\odot\) 为逐元素相乘并沿时间广播，步数保持不变。训练目标同时约束轨迹对齐与词元正确，异源只用轨迹损失，同源兼用轨迹损失与交叉熵，总目标为二者之和加权。不同版本分别检验全损失组合与不同权重、仅异源损失与仅词元损失，批量内同时包含异源与同源样本，后者锚定合法和声结构，避免忽略旋律的退化解。

#### 推理走向与采样条件

推理方向与训练目标不可混淆。训练学对齐与预测，推理则按原解码走向生成并在每层施加调制，可写为在给定旋律与引导下采样和声。单编码器按低熵优先逐轮单次揭示一词元，不用多词元加速揭示，因果掩码双栈从左到右自回归推进。所有和声生成用核采样，\(p = 0.9\) 且温度为 0.5，以保留分布特性。实例级引导用单首参考轨迹，风格级引导用目标域全部轨迹的均值，后者是分布层面的全局信号。

部署代价原文未披露。延迟、首音时延、实时系数与显存开销均无数字，符号步长固定为四分音符，无法推断音频实时系统的时延。单编码器迭代步数与缓存策略未给出，双栈自回归的显存与吞吐未给出，其他采样配置下的鲁棒性未知。训练时的课程遮挡是先增后减可见词元，推理时的解掩码是置信度优先或从左到右，两类方向意义不同，不可互换。

### 池化轨迹、仿射注入与激活转向的对照

#### 引导向量是什么类型

潜在轨迹被定义为末层隐状态在和声位置上的时间池化。对单编码器只取和声位置，排除旋律输入位置。对双栈只取解码器侧表示。设末层输出为 \(H^{(L)}\)，首尾和声位置为 \(harm_{1}\) 与 \(harm_{T}\)，词元数为 \(T\)，旋律为 \(m\)，和声为 \(y\)，则轨迹是 \(T\) 个向量求和再除以 \(T\) 的均值向量。它是全局摘要向量，维度记为 \(d_{g}\)，具体数值原文未披露。结果去向很明确，该向量作为 \(g\) 送入各层调制器的可学习投影，生成缩放 \(\gamma^{(l)}(g)\) 与偏置 \(\beta^{(l)}(g)\)。

特征调制执行逐元素仿射。调制后隐表示等于缩放逐点乘原隐表示再加偏置，广播覆盖全部时间步，然后送往下一层。该操作不直接改输出投影处的对数几率，但逐层累积会改变上层分布。无引导时旁路保证行为不变，有引导时则让模型调和输入旋律与外来风格的错配。实例级引导取单条参考的轨迹，风格级引导取目标数据集中全部和声轨迹的均值，前者保留个性，后者强调分布中心。

#### 加性转向为何不同

激活转向基线直接在全激活空间做加法。记第 \(l\) 层隐状态为 \(H^{(l)}(m,y)\)，转向张量为 \(s^{(l)}\)，强度为 \(\alpha\)，则新隐状态等于原隐状态加 \(\alpha\) 乘转向张量。转向张量由目标旋律和声对与源旋律加掩码和声输入的隐表示差归一化得到，逐层逐词元保存，粒度细但存储大，且不显式约束全局一致性。潜在轨迹引导则操作紧凑池化表示，并在训练中显式对齐全局结构。教学例子须标出，此处例子为帮助理解形状的假设性 32 步样本，原文未给出具体曲目步数。

训练目标与参数冻结边界也需分清。预训练主干权重在引导训练阶段保持不动的意图是保持无引导行为 intact，实际更新的是调制器投影与对齐所需的参数。外来引导鼓励可控性，归位引导锚定合法和声结构，防止忽略旋律的退化解。普通特征调制只训对数几率项的版本对应典型引导方法，可用来检验潜在轨迹损失是否必要。

### 外来与归位损失如何联合训练

#### 损失组合与版本划分

训练同时在每批中放入外来与归位样本。外来引导的向量 \(g_{f}\) 来自另一条和声，此时目标和声未知，只算潜在轨迹损失，即当前预测轨迹与 \(g_{f}\) 的平方欧氏距离。归位引导的向量 \(g_{h}\) 来自当前旋律的真实和声，此时既算潜在轨迹距离，也算预测序列与真实序列之间的交叉熵对数几率损失。总目标是外来损失加归位损失加 \(\lambda\) 乘对数几率损失，\(\lambda\) 在 0.1 或 0.15 或 0.2 中取值。版本记法为 fhl 表示三项全用，f 表示只用外来损失，l 表示只用对数几率损失。

预训练采用课程遮挡。训练从几乎无可见和声词元开始，只保留小节标记，逐步增加可见数至接近全可见，再降低可见度继续训练。原文报告验证准确率在无可见词元时维持在 60% 左右，引入可见词元后上升，而困惑度先升后改善，表明高可见阶段学到的结构在降可见后仍被保留。选中检查点按测试集平均归一化指标偏离最小选取，单编码器为第 203 轮可见 2 个词元，双栈为第 196 轮可见 5 个词元。

下图是理解训练分支的关键，左为外来分支，右为归位分支，请先看屏蔽与保留的通路，再对照文字中的损失项。

[![原论文 Figure 1：(a) When latent conditioning from another piece is used, it is not known what the target harmony…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfd8764f92cd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfd8764f92cd/figure-1.png)

*论文图 1：外来引导只算潜在对齐损失而屏蔽输出头，归位引导同时计算潜在对齐与对数几率损失的训练示意（原论文 Figure 1）。*

该图左子图对应外来引导损失，顶部和声、中间对数几率与输出头被红色叉号屏蔽，表示不监督具体和弦词元。底部输入为蓝色旋律块加灰色掩码块，中部为生成式单编码器层，右侧橙色特征调制模块与主干双向连接。隐层输出经池化得到绿色 \(h'\)，再与底部绿色 \(h'\) 比较形成纵向外来引导损失。右子图对应归位引导，顶部蓝色和声块保留，右侧标注归位对数几率损失，隐层输出同样池化得蓝色 \(h\)，纵向形成归位引导损失。图后解释是，外来分支只对齐全局潜在结构，归位分支同时要求词元正确，这正是联合目标中 \(\lambda\) 权衡结构正确与风格跟随的图像对应。

推理时模型接收旋律 \(m\) 与可选引导 \(g\)，按各自解码流程采样得到 \(\hat{y}\)。引导可来自单条参考，也可来自多条轨迹的平均。采样配置固定为核采样 \(p = 0.9\) 与温度 0.5。词元级分析另用阈值统计，对象是预测概率超过 80% 的不重复和弦词元个数，比较符为超过，相等时不计入，方向是目标侧越高越好、源侧残留越低越好。优化器、批大小、学习率与隐层维度原文未披露，复现时不得按惯例补充。

### 逐曲引导的平均偏离与方向不对称

#### 评测协议与公平性前提

序列级评测用 9 个既有指标。和弦进行侧为和弦直方图熵、和弦覆盖率与和弦调性距离，和声旋律对齐侧为和弦音与非和弦音比、音高协和度与旋律和弦调性距离，节奏连贯侧为和声节奏直方图熵、和声节奏覆盖率与和弦节拍强度。对每个指标 \(m\)，先算生成均值与真实均值的归一化偏离，即二者差除以真实均值，最终得分为全部指标的无权重平均，数值越低表示越靠近目标风格，表中以 ↓ 标示。该口径是宏平均，先在每指标内平均再跨指标平均，与按样本合并不同，按样本合并指先对曲目或方向求平均。原文还试过弗雷歇音乐距离，但发现它对音高高度等质地敏感，不能反映和声相似，故弃用。无人工听测，仅用统计指标，这是重要局限。

下表是本轮完整展示的逐曲引导结果，表前说明是，该表比较单编码器与因果掩码双栈在两种跨风格方向上的归一化平均差异，列为 Nottingham 到 Jazz、Jazz 到 Nottingham 与二者均值，行含激活转向与潜在轨迹各版本。

| Instance | Nott2Jazz ↓ | Jazz2Nott ↓ | avg ↓ |
| --- | --- | --- | --- |
| Single encoder |  |  |  |
| AS-mid(α=5.0) | 1.1557 | 0.5454 | 0.8505 |
| LT-fhl(λ=0.15) | 0.9327 | 0.5835 | 0.7581 |
| LT-l | 1.1249 | 0.6975 | 0.9112 |
| LT-f | 1.1378 | 0.6990 | 0.9184 |
| Causal masking |  |  |  |
| AS-mid(α=5.0) | 1.2523 | 0.5666 | 0.9095 |
| LT-fhl(λ=0.1) | 1.1583 | 0.5333 | 0.8458 |
| LT-l | 1.1871 | 0.8668 | 1.0270 |
| LT-f | 1.1708 | 0.8757 | 1.0233 |

表后解释至少覆盖关键对照与例外。先按原文算一步验证均值列，以单编码器潜在轨迹 fhl 为例，Nottingham 到 Jazz 为 0.9327，Jazz 到 Nottingham 为 0.5835，二者相加除以 2 得 0.7581，与表中平均列 0.7581 一致，说明平均列是两方向的等权合并，而非跨指标或其他加权。同理可验算其他行，差值多在小数点后第四位内，属舍入范围，不构成算术矛盾。方向不对称贯穿全表，Jazz 到 Nottingham 普遍低于 0.7，而 Nottingham 到 Jazz 普遍高于 0.9，说明规则性强的传统和声更易逼近，爵士的复杂逐曲模式更难迁移。

#### 最强收益与未胜出项

在逐曲设置下，平均列最优均为潜在轨迹 fhl。单编码器侧，潜在轨迹 fhl 平均 0.7581，优于同组激活转向中间层 0.8505，也优于仅对数几率版本 0.9112 与仅外来版本 0.9184。因果掩码双栈侧，潜在轨迹 fhl 平均 0.8458，优于激活转向中间层 0.9095，也优于仅对数几率版本 1.0270 与仅外来版本 1.0233。这说明仅靠特征调制而不做潜在对齐是不够的，仅用外来损失则序列级质量退化。例外必须点明，单编码器 Jazz 到 Nottingham 一列中，激活转向中间层 0.5454 反而优于潜在轨迹 fhl 的 0.5835。因果掩码 Nottingham 到 Jazz 一列中，潜在轨迹 fhl 的 1.1583 仍高于单编码器同版本 0.9327，说明双栈对潜在调制响应较弱。

原文还报告平均引导整体优于逐曲引导，逐曲因个体和声特质与输入旋律不兼容而退化。词元级趋势转述如下，完整行未在本轮结构化展示中故不复述格值，原文称 Nottingham 相关对数几率放大更强，爵士放大较弱，单编码器比因果掩码更敏感，fhl 对齐稳定，f 有时目标放大最高但序列质量差，l 目标放大弱。方差、置信区间与失效曲例原文未披露，人工听测规模为零，复现时应补报多次采样的波动与人工盲听，避免把统计靠近等同于听感偏好。

### 假设边界、部署缺口与复现前提

#### 结论成立依赖的前提

纯形结论的前提是引导来自自身隐空间，未验证跨模型、文本嵌入或图神经网络等任意信号经适配器映射后的效果。方法假设目标风格可被末层均值向量概括，若风格藏在时序细节或声部进行中，均值池化会抹平关键信息。评测假设 9 个统计指标的无权重平均能代表风格靠近，但未做人工听测，也未报告方差，因此小幅差异不宜直接判为可听改进。数据集以西方调性与爵士为主，存在传统过表示，生成结果不应被解读为广泛音乐实践的代表。所给材料未见附录，补充证明只能以正文已披露的机制与条件为准。

#### 尚未验证的部署与采样边界

未验证的部署条件较多。采样率、帧率、码率、前瞻延迟与实时系数均未披露，符号步长固定为四分音符，无法推断音频实时系统的时延。单编码器迭代解掩码的步数与缓存策略未给出，双栈自回归的显存与吞吐未给出，参数量、冻结范围与耗时也未给出，不能按模型名补算。核采样阈值为 0.9，温度为 0.5，其他采样配置下的鲁棒性未知。风格级平均引导虽稳，但需要目标域全部轨迹的均值，实际应用中目标曲库规模与更新成本需另行评估。

平均引导与逐曲引导的边界也需分开理解。前者取目标域全部和声轨迹均值作为全局信号，后者以少量目标曲目各自轨迹为条件，原文报告后者整体偏离更大，说明个体特异进行与输入旋律不易兼容。这一对比只说明分布级信号更稳，不能反推逐曲在特定曲目上必然失败，也不改变爵士转向传统较易、反向较难的不对称格局，后者与爵士和声变化更多、更依赖曲目个性有关。

#### 复现前需要核对的三件事

复现前提分三件事。第一是数据，需按原文清洗四库并转符号形式，保持 95% 与 5% 划分与四分音符聚合规则，音级表示含小节维，和弦按相关规范归一化，词表为 348 种加特殊标记。第二是训练与对照，需先跑课程遮挡预训练并按平均归一化偏离选点，再只训调制与对齐分支，对比不同损失组合与激活转向不同层位和强度。第三是公开物，论文提到的代码地址本次可以打开，但仅能说明论文提及该地址，不能据此认定作者资源已公开，另一符号文件地址本次未能确认可达，复现前须自行核对链接有效性与许可范围，不编造听感描述与网址。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号域无采样率与声学帧率披露，时间为四分音符网格，旋律为 \(L \times 13\) 二值音级钢琴卷，和声为固定词表序列，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：预训练用 4 个清洗后旋律配和声数据集并转 MIDI，Hooktheory 15,440 条，Wikifonia 4,436 条，Nottingham 888 条，Jazz 547 条，采用 95% 与 5% 训练验证划分，跨风格评测在 Nottingham 与 Jazz 之间进行
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅披露选中检查点为单编码器第 203 轮可见 2 个词元与因果掩码双栈第 196 轮可见 5 个词元
- **核心超参数与配置**：总目标含外来损失、归位损失与对数几率损失，权重 \(\lambda\) 取 0.1 或 0.15 或 0.2，版本含 fhl 与 f 与 l，推理用核采样 \(p = 0.9\) 与温度 0.5，词元激活统计阈值为超过 80%，30 次随机跨配试验取平均
- **推理速度与部署开销**：单编码器为按置信度逐词元解掩码的迭代精修，因果掩码双栈为从头到尾自回归生成，无引导时特征调制被旁路，RTF、延迟、吞吐与显存原文未披露
- **开源产物与协议状态**：原文给出代码链接与生成及真实 MIDI 文件链接，第三方检查显示代码链接本次可达，但归属未确认为作者资源，不作已公开断言，MIDI 链接本次未给出可达性结论，持续可用性以原文链接状态为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单编码器平均引导下 LT-fhl 平均偏差 0.6341 显著低于未引导参照 0.8132 与全层激活转向 0.7713，分方向均胜出。

- 核心优势：直接消融显示仅调制 LT-l 的 0.8055 与仅对齐 LT-f 的 0.8052 均退回基线水平，证实轨迹目标与调制缺一不可。

- 主要短板：因果掩码架构下 LT-fhl 平均 0.8256 落后于激活转向 0.7570，且逐曲引导整体弱于平均引导，未实现全面领先。

- 主要短板：评测仅用九项符号统计偏差而无人工听测与显著性检验，且以测试集偏差选检查点存在泄漏风险，公平性受损。

- 主要短板：原文未披露名义参数量、可训练参数量、优化器学习率批量层数维度与硬件时长，冻结范围亦无逐层列表。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
