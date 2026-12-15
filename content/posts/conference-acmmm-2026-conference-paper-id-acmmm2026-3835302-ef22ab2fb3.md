---
title: "If You Hear It, Help Find It: Orthogonal Knowledge Distillation for Open-Vocabulary Audio-Visual Event Localization"
date: 2026-12-15
draft: false
description: "在开放词汇音视事件定位中把视觉教师放在决策路径、把音频教师限制在辅助表示路径并用文本原型与正交约束配合，测试平均精度达到 0.816 且未见类片段 F1 提升 0.034，代价是固定角色与短片段假设及离线教师开销未计入推理"
tags: ["知识蒸馏", "多模态学习", "音视频", "音频时间定位"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听到也要找准边界：面向开放词汇音视定位的非对称蒸馏"
paper_digest_original_title: "If You Hear It, Help Find It: Orthogonal Knowledge Distillation for Open-Vocabulary Audio-Visual Event Localization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835302"
paper_digest_workbench_source_sha256: "296f355da2559c82eaa06d557396d6c4dc52e487a912493ae4264ec87c6eea7b"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835302"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2609.23376v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频时间定位"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在开放词汇音视事件定位中把视觉教师放在决策路径、把音频教师限制在辅助表示路径并用文本原型与正交约束配合，测试平均精度达到 0.816 且未见类片段 F1 提升 0.034，代价是固定角色与短片段假设及离线教师开销未计入推理"
paper_digest_reader_sections: [{"heading":"文本查询音视事件定位的监督归置难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三路投影与查询门控的训练推理分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"几何正交与四项损失的职责划分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主表精度与协议阈值下的未见类增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"路径指派、角色互换与损坏音频的稳健性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定角色、短片段与复现前提的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tongji University, Shanghai, China"],"name":"Yi Xu"},{"affiliations":["Tongji University, Shanghai, China"],"name":"Cheng Chen"},{"affiliations":["Tongji University, Shanghai, China"],"name":"Wenzhuo Lei"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"54d180c86e3e3ae1650fa48c2c8ee5131e9d2e6acf3a5ec799b0aad7dfa788b9","url":"/audio-research-portal/client/papers/2026-12-15/conference-ef22ab2fb3690349dda30ae9/citation.bib"},"citation.json":{"sha256":"b4a0a6f1f6cfab8a4d2cc86fdd8fa75e54b0dc209151a95d1a103a2a1b0e8ee0","url":"/audio-research-portal/client/papers/2026-12-15/conference-ef22ab2fb3690349dda30ae9/citation.json"},"citation.ris":{"sha256":"58e75ab3d3281b521d8c2adf22c9a3ccdc03a9241c1177827b960eb48dd38e92","url":"/audio-research-portal/client/papers/2026-12-15/conference-ef22ab2fb3690349dda30ae9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aae3df9d2bfee0d18904d39735cfdb07b07a2fea3b9a7d1013b5c5f15f5cb5bf","url":"/audio-research-portal/client/papers/2026-12-15/conference-ef22ab2fb3690349dda30ae9/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835302"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835302"
paper_digest_conference_doi: "10.1145/3767308.3835302"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835302"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2609.23376v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a0623b1981e99e00a1738217eedc2b5676e47ddf9c95aa6bd2ce05af259c8e5d"
paper_digest_api_reader_plan_sha256: "b7dcd76c5c8c20aec0f143b6be494a14af90b292c3a6e8af2314fb7b23385276"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7c96ceffa3b2071605ff01e4063da34828ddada2231b6ff56a827f7dc485d5c5"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "778f1df081cbb1f53cba04913fb5e88e1417ec1e53b9fa3a8a5d28c24474d356"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eea26825fd38a3dfd0bb548b5c46728a544c3dd3b027b3d81a619d021ec308a3"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2a14e58fe9697ea5fffdc8cc6455159ec05ea64bcf6554017c37b514ef3fe372"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 听到也要找准边界：面向开放词汇音视定位的非对称蒸馏

> 英文题目：*If You Hear It, Help Find It: Orthogonal Knowledge Distillation for Open-Vocabulary Audio-Visual Event Localization*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835302`
> DOI：`10.1145/3767308.3835302`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835302) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.23376v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yi Xu：Tongji University, Shanghai, China
- Cheng Chen：Tongji University, Shanghai, China
- Wenzhuo Lei：Tongji University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 开放词汇音频视觉事件定位（open-vocabulary audio-visual event localization，OV-AVEL）以视频流、音频流与语言查询为输入，输出每个时间分段是否包含查询事件的二值掩码。在 OV-AVEBench 的配置下，可用监督在时间边界可靠性上并不对等，提供视觉监督的 InternVideo2 给出更可靠的边界线索，提供音频监督的 BEATs 虽是强大的预训练音频模型且语义信息丰富，但在该基准的边界评测下时间可靠性较低，作者明确该判断只针对所测教师、数据与评测协议而非通用的视觉与音频排序。现有路线多在融合或优化层面调节模态如何组合，或在蒸馏中调节每位教师贡献多少，未能回答学生内部何处允许每种教师起作用，直接把时间不可靠的音频监督压到分段对数几率决策面上可能把学生拉向受损的决策面。

**核心思路与方法架构：** 本文的实质增量是保留轻量学生编码与查询门控融合，只改变训练时监督进入位置，视觉特征传递塑造与决策对齐的表示，音频特征传递被限制在辅助投影子空间，文本原型锚定可见与未见类别语义，正交损失限制两个教师专用投影的方向重叠，默认训练将音频教师监督排除在分段对数几率路径之外。以查询为 dog barking 的 16 个分段短片为例，224×224、16 fps 视频与 16 kHz 音频在同一时间轴上切分，学生分别经 ConvNeXtV2-Tiny 与 EfficientNetV2-B2 编码并连同经 CLAP 编码的查询投影到 384 维公共空间，查询门控按每段分配视觉与音频权重，再经 4 层时序 Transformer 得到上下文特征。该特征分三路读出，轻量映射分别得到视觉对齐、音频对齐与查询对齐表示，教师侧对齐 InternVideo2 与 BEATs 特征，训练时教师特征与查询原型离线导出并冻结，推理时丢弃所有教师分支仍保留门控融合以逐段使用双模态证据，部署学生为 45.78M 参数且只处理 16 个分段短片。

**关键实验与核心代价：** 在 OV-AVEBench 测试集上，OV-OrthKD 的分段平均精度（average precision，AP，越高越好 ↑）为 0.816，高于官方微调基线的 0.745，曲线下面积（area under ROC curve，AUROC，越高越好 ↑）为 0.750，高于基线的 0.650；协议对齐的 Seg. F1 总体从 56.9 提升至 59.6，提升 2.7，其中未见类别 Seg. F1 从 55.0 提升至 58.4，提升 3.4，均采用标准 0.5 阈值。关键消融显示文本锚定不可或缺，移除文本对齐后未见类别 AP 从 0.584 跌至 0.086，而仅加正交约束的视觉对照与纯视觉特征传递几乎持平，角色互换把音频放到决策路径后测试 AP 从 0.816 跌至 0.737。代价侧学生推理为 45.78M 参数、18.3 GFLOPs、144.2 ms 延迟与 2.15 GB 峰值显存，该值仅覆盖单次 16 个分段短片的学生推理且不含离线教师导出与整体训练开销。

**适用边界与深读导览：** 上述结论成立前提是经数据集级诊断后固定的视觉决策与音频辅助分工，在暗光、遮挡或声音主导片段中该固定分工可能不再最优，作者亦指出正交约束仅作用于教师专用投影特征而非原始融合模态，且在模态高度一致时可能抑制有益共识。评测集中于 16 个分段的单事件短片，无微调的 UnAV-100 迁移与受损音频对照仅为支撑性证据，不能替代长多事件视频评测，开放词汇在此仅指基准的可见与未见类别划分，未检验释义、同义词与复合查询。细读时可沿同一查询追踪门控融合的在线证据使用与训练监督的路径分离如何分工，并核对辅助音频、文本锚定与投影正交三者缺一时的性能变化。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ScottBlizzard/OV-OrthKD> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本查询音视事件定位的监督归置难题

开放词汇音视事件定位的输入是切分为 \(T\) 个时间段的视频与音频流加一条文本查询 \(q\) ，输出是对查询事件的二值掩码 \(y_{1:T}\) ，其中取值为 1 的分段表示该段包含被查询事件。学生在融合后给出分段特征 \(f^{s}_{1:T}\) 与分段对数几率 \(z^{s}_{1:T}\) ，再经阈值比较得到定位结果。OV-AVEBench 共 24,800 个样本，覆盖 67 个事件类别，其中 46 个已见类与 21 个未见类，训练验证测试分别为 13,182 个与 5,798 个及 5,820 个样本。开放词汇的难点在于既要用文本语义覆盖未见类别，又要给出准确的时间边界。

本轮配置下的诊断结论具有明确的设定前提。视觉教师 InternVideo2 给出更可靠的边界线索，音频教师 BEATs 仍具语义信息但更易受画外声源与延迟及背景干扰影响。原文反复强调 BEATs 本身是强的预训练音频模型，在黑暗与遮挡或声音主导的片段中音频可能是主导证据，因此时间边界上不够可靠只是对所测教师与数据及边界协议的诊断，并非视觉恒优于音频的普遍排序。理解这一点才能避免把一次配置性发现误读为模态优劣论。

主流多模态方法多在融合或优化层面调节各模态如何组合，而本文提出监督归置问题，即哪一路教师信号允许塑造定位决策面，哪一路只应停留在辅助表示层。直接作用于分段对数几率的监督属于决策路径，会改变边界位置。只作用于教师专用辅助投影的特征监督属于表示路径，可以传递语义而不强制施加教师的边界行为。推理时查询门控按段调节视听混合权重，训练时路径分离决定异构教师信号的注入位置，二者分属不同层面。

#### 查询门控与时序建模

学生在推理时使用轻量主干，视觉侧采用 ConvNeXtV2-Tiny 提取画面特征，音频侧采用 EfficientNetV2-B2 提取声音特征，文本查询沿用冻结语义向量。三者经投影进入维度为 \(D\) 的公共隐空间，公共维度为 384 。门控按段读取视听投影与查询投影的拼接，给出两路权重后再与查询向量相加送入变换层。融合序列再经 4 层时序变换器得到上下文相关的分段特征，定位头据此输出分段对数几率。教师只在训练前离线导出特征，推理只用学生。

#### 3 路分工与评价口径

3 路读头分工明确。视觉对齐路支撑边界预测并以平方误差保留绝对几何，音频对齐路只做辅助并以余弦方向传递语义而不强制幅度，查询对齐路以文本原型锚定已见与未见类别的语义。两路教师专用投影之间的方向重叠由平方余弦项约束，该项只作用于投影后特征而不要求原始视听模态正交。默认训练不设音频教师对数几率监督，可选视觉对数几率分支仅作分析对照，部署时丢弃全部教师分支。

还需要区分三组易混口径。第一是训练监督与推理使用之别，训练时教师离线导出特征并按路径注入学生，推理时只用学生按段融合视听证据。第二是检索与融合之别，检索指跨视频找回事件，融合指同一剪辑内按段加权视听特征，本文任务属于后者基础上的查询条件定位。第三是阈值无关排序与阈值相关判定之别，平均精度与受试者工作特征曲线下面积考察排序质量，片段 F1 在 0.5 阈值下判定，校准 F1 则用验证集选定阈值一次性用于测试集，分母均为分段而非视频数。

### 三路投影与查询门控的训练推理分工

学生先用轻量编码器保证推理效率，再用查询门控处理段间证据变化。视觉分支为 ConvNeXtV2-Tiny，音频分支为 EfficientNetV2-B2，二者输出经学习投影映射到维度 \(D\) 为 384 的公共隐空间，同时冻结文本嵌入给出查询表示。门控按段输出视觉与音频权重，对加权和再加查询表示后送入变换器层，序列再经 4 层时间变换器得到上下文相关的学生特征。这一设计让视觉主导的段与音频提供弱而有用语义的段可以采用不同混合比例，但门控本身不解决教师监督不可靠的问题。

为贯穿全文追踪一个具体样本，取 1 秒对齐输入为例。视频按 16 fps 给出 16 帧，每帧尺寸为 224×224，音频按 16 kHz 给出 16,000 个采样点，二者共享同一时间轴并被组织为 16 个时间段。视觉与音频编码器分别给出分段特征，未披露的原始特征维度如实保留。投影后每段得到 384 维的视觉表示与音频表示及查询表示，门控给出每段两个非负权重并经归一化求和为 1，加权融合后再经时间建模得到 384 维的学生特征。三个 2 层投影头分别读出视觉对齐与音频对齐及查询对齐表示，教师侧用轻量投影对齐到同一空间，未披露的中间层宽度不作猜测。

下面先看整体训练与推理分工，再追踪张量去向，重点区分训练时监督路由与推理时融合的位置差异。

[![原论文 Figure 1：Overview of OV-OrthKD. AV encoders, query-aware fusion, and temporal modeling produce a shared…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-1.png)

*论文图 1：学生训练与仅学生推理总览：离线三教师导出与三条学生投影路径的分工（原论文 Figure 1）。*

该总览把流程分为输入与离线教师及学生训练三栏。左侧输入栏给出采样关键帧与波形语谱图及开放词汇查询示例，查询示例为狗吠声文本。中部离线教师栏自上而下为视觉教师 InternVideo2 与音频教师 BEATs 及文本原型编码器 CLAP，并标注离线导出。右侧学生栏上方为视听编码器与融合加时间模型及视觉对齐路径与定位头，下方为对齐投影路径与训练目标。视觉对齐路径支撑边界预测，音频对齐路径只做音频特征迁移，查询对齐分支连接语义原型。默认配方不含音频教师对数几率蒸馏并用红色叉号阻断该虚线，灰色视觉对数几率分支仅作分析对照，所有教师在推理时丢弃。

### 几何正交与四项损失的职责划分

训练目标把五项职责分开。监督项用分段二元交叉熵学习边界，视觉特征项用平方误差保留绝对几何结构，音频特征项用余弦对齐只传递方向而不强制幅值，文本项先把余弦相似度从负 1 到 1 线性重缩放到 0 到 1 再做二元交叉熵以锚定查询语义，正交项用余弦平方减小视觉与音频投影的方向重叠。默认权重为监督 1.0 与文本 0.8 及视觉特征 0.4 与音频特征 0.1 及正交 0.5，且视觉对数几率蒸馏权重为 0.0，即默认不使用音频教师对数几率损失。温度取值为 2.0，只用于仅分析的视觉伯努利蒸馏分支。

变量类型与结果去向需要逐项落实。\(f^{s}_{t}\) 为 384 维的学生分段特征向量，\(g_{v}\) 与 \(g_{a}\) 及 \(g_{q}\) 为 2 层投影函数，输出分别为视觉对齐与音频对齐及查询对齐表示。教师特征经 \(h_{v}\) 与 \(h_{a}\) 映射为同空间目标，查询原型记为 \(\tilde{q}\)。视觉平方误差的梯度同时约束方向与长度，音频余弦对齐的梯度主要约束方向，文本分支的梯度把学生拉向查询语义以支持已见与未见类别划分，正交项的梯度推开两路教师投影以降低辅助音频方向主导决策方向的可能。各损失汇入总目标后只更新学生，教师保持冻结。

下面借助几何示意理解正交约束的作用对象，关键是区分投影空间分离与原始模态分离。

[![原论文 Figure 2：Geometric intuition for the teacher-specific projection heads.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-2.png)

*论文图 2：教师专用投影头的几何直觉：正交损失只分离投影方向而不正交化原始模态（原论文 Figure 2）。*

该示意用三轴表示同一学生特征的三次投影。横轴为视觉对齐投影，纵轴为音频对齐投影，斜轴为查询对齐分支，中间弧线标注正交损失。红色点聚集在纵轴附近，蓝色点聚集在横轴附近，绿色点分布在斜轴附近，粉色与浅紫及浅绿底纹分别衬托三簇方向。正交损失减小视觉与音频投影之间的方向重叠，使辅助音频监督更少挤占决策对齐方向。原文明确指出该约束不要求推理时原始视觉与音频特征正交，单独使用正交而不配合辅助音频角色与文本锚定时并不能带来开放词汇迁移。

### 主表精度与协议阈值下的未见类增益

#### 评测口径与公平前提

评测围绕三个问题展开，先诊断教师信号是否非对称，再检验监督位置而非教师数量或单项正则是否解释增益，最后在协议对照与损坏及跨数据集下检验稳健性。OV-AVEBench 采用官方划分，报告 0.5 阈值下的片段 F1 以便与官方微调配方直接比较，同时报告平均精度与受试者工作特征曲线下面积作为阈值无关的排序诊断，以应对查询条件下的类别不平衡。官方基线的平均精度与曲线下面积数值为用同一分段排序代码重评官方输出得到，而非照抄基准论文。评价中没有人工听测，平均意见分与比较平均意见分及可懂度等主观或代理听感指标均未使用，因此结论只关于边界排序与阈值判定，不涉及听感偏好。

为与主表小数口径统一，本节将协议对照表数值换算为小数表述，换算只改变小数点位置而不改变行间大小关系。按原文算一步可看清阈值判定的去向。学生分段对数几率经逻辑函数得到概率，与 0.5 比较得到二值掩码，再与二值标注 \(y_{t}\) 比较得到片段 F1。术语中 0.5 为判定阈值，比较符为大于阈值判为正，相等时的动作按不高于阈值处理。变量类型上概率为 0 到 1 的连续量，掩码为 0 或 1 的离散量，结果去向是已见与未见及总体三个划分下的准确率与片段 F1。

主排序表覆盖零样本与大语言模型及官方微调与内部学生对照，适合先看排序质量再看阈值协议。

| Model | AP | AUROC | F1@0.5 | Calib. F1 |
| --- | --- | --- | --- | --- |
| ImageBind (zero-shot) | 0.592 | 0.534 | 0.467 | 0.467 |
| Video-LLaMA2 (LLM) | 0.489 | 0.455 | 0.391 | 0.391 |
| Zhou et al. [37] | 0.745 | 0.650 | 0.569 | - |
| Student-only (no teacher) | 0.714 | 0.612 | 0.523 | 0.719 |
| Visual feature only | 0.778 | 0.701 | 0.568 | 0.774 |
| OV-OrthKD (Ours) | 0.816 | 0.750 | 0.596 | 0.781 |

该表在展示的 6 行可比行中完整模型的平均精度为 0.816，高于视觉特征对照的 0.778 与官方微调基线的 0.745 及仅学生对照的 0.714，也高于零样本 ImageBind 的 0.592 与大语言模型 Video-LLaMA2 的 0.489。曲线下面积同样以 0.750 居于展示行首位，高于视觉特征对照的 0.701 与官方基线的 0.650。总体片段 F1 为 0.596，高于官方基线的 0.569，提升 0.027。校准 F1 为 0.781，同样高于视觉特征对照的 0.774 与仅学生对照的 0.719。同一指标换基线另起一句比较可以避免把不同对照的增量混为一谈，多值格中各指标量纲均已在列头注明。

协议对照表把阈值固定为 0.5，适合检验未见类的协议增益是否大于已见类。

| Split | Model | Acc. | Seg. F1 | Δ |
| --- | --- | --- | --- | --- |
| Unseen | Zhou et al. [37] | 64.9 | 55.0 | - |
| Unseen | OV-OrthKD (Ours) | 67.2 | 58.4 | +3.4 |
| Seen | Zhou et al. [37] | 72.5 | 61.8 | - |
| Seen | OV-OrthKD (Ours) | 76.5 | 62.5 | +0.7 |
| Total | Zhou et al. [37] | 67.1 | 56.9 | - |
| Total | OV-OrthKD (Ours) | 70.5 | 59.6 | +2.7 |

该表按未见与已见及总体三个划分分别比较。为统一量纲，下文一律用小数表述片段 F1。未见类别片段 F1 从 0.550 提升至 0.584，提升 0.034，已见类别从 0.618 提升至 0.625，提升 0.007，总体从 0.569 提升至 0.596，提升 0.027。准确率同样以小数表述，未见类别从 0.649 提升至 0.672，已见类别从 0.725 提升至 0.765，总体从 0.671 提升至 0.705。最大增益出现在未见类别片段 F1，与文本原型锚定已见与未见语义的设计一致。结合主排序表看，阈值无关的平均精度提升与 0.5 阈值下的 F1 提升同向，因此差异不只是阈值校准带来的。

下面用正交权重灵敏度曲线检验增益是否依赖单一超参取值，重点看峰位与零权重基线的距离。

[![原论文 Figure 4：Five-seed sensitivity to λorth.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-4.png)

*论文图 4：正交权重灵敏度曲线：验证与测试平均精度随权重先升后降并在中间取峰（原论文 Figure 4）。*

该曲线横轴为正交权重，取值为 0.0 与 0.1 及 0.3 与 0.5 与 0.7 与 1.0，纵轴为平均精度。蓝色实线为验证平均精度，橙色虚线为测试平均精度，每个标记点为 5 个随机种子的均值，误差条表示正负 0.003 的标准差。两条曲线均从零权重附近的最低处上升，在 0.5 附近达到峰值，随后在 0.7 与 1.0 处回落但仍明显高于零权重基线。峰形说明正交约束在完整角色指派内有效，但过大权重也会回落，因此不能把正交单独解释为越大越好。该灵敏度检验只覆盖正交权重，其余五个损失权重未做穷举扫描。

### 路径指派、角色互换与损坏音频的稳健性

#### 监督位置消融与角色互换

关键机制结果来自监督位置消融。仅视觉特征迁移已给出较强起点，叠加正交而不引入辅助音频时几乎与仅视觉持平，说明正交单独不是免费增益。把音频监督放到决策层或共享特征头的对称迁移反而低于视觉特征迁移，说明不经归置地增加教师信号可能有害。完整模型把音频限制在辅助路径并配合正交与文本锚定后，未见类平均精度达到 0.584，而去掉文本对齐会跌至 0.086，平均精度跌至 0.485，证实跨越已见与未见划分的语义锚点是文本对齐而非正交本身。局部权重证据给出最佳组合为视觉特征 0.4 与音频特征 0.1 及正交 0.5，加重音频或减弱正交的组合均低于该配方。

角色互换直接检验指派是否重要。正常指派为视觉决策加音频辅助，平均精度为 0.816，互换为音频决策加视觉辅助后跌至 0.737。更换教师对的检验显示视觉决策加音频辅助的原则不绑定于唯一教师组合，使用 CLIP-L 替代视觉教师仍有 0.782，使用 CLAP 替代音频教师仍有 0.798，但这些正结果不等同于建立普遍的教师排序。教师质量与迁移路径质量因此是两个不同坐标轴，前者回答哪路信号更可靠，后者回答可靠与否的信号应放在何处。

无微调跨数据集转移用于检验原则是否超出主表配置，表中箭头向上表示数值越大越好。

| Model | F1 (↑) | AP (↑) | AUROC (↑) |
| --- | --- | --- | --- |
| Student-only | 0.521 | 0.707 | 0.582 |
| Visual feature only | 0.615 | 0.712 | 0.587 |
| OV-OrthKD (Ours) | 0.675 | 0.728 | 0.612 |

该表比较仅学生与仅视觉特征及完整模型三行。在展示的三行可比行中，完整模型的片段 F1 为 0.675，高于仅视觉特征的 0.615 与仅学生的 0.521。平均精度以 0.728 居于展示行首位，高于仅视觉特征的 0.712 与仅学生的 0.707。曲线下面积以 0.612 居于展示行首位，高于仅视觉特征的 0.587 与仅学生的 0.582。三列方向均为越大越好，完整模型在三列同时领先，说明辅助音频加正交与文本锚定的组合在未微调转移下仍保留优势，但这只是支持性证据，不能替代长多事件视频的评价。

下面用损坏音频曲线检验把音频放在决策路径与放在辅助路径的稳健性差异，极值须按子图与曲线及条件指明。

[![原论文 Figure 5：Robustness under corrupted audio cues.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e6e668134a84/figure-5.png)

*论文图 5：损坏音频下的稳健性对比：时间抖动与高斯噪声下完整模型下降更平缓（原论文 Figure 5）。*

左子图为时间抖动，横轴为音频错位秒数，取值为 0 与 1 及 2 与 4，纵轴为测试平均精度。蓝色实线为完整模型，橙色虚线为仅视觉对照，灰色点线为对称蒸馏对照。在 4 秒错位条件下，蓝色实线仍位于最上方，橙色虚线居中，灰色点线位于最下方且几乎水平，说明把音频监督放入决策或共享路径的对照起点更低且对抖动更钝感但整体更差。右子图为高斯噪声，横轴为噪声标准差，取值为 0.0 到 1.0，纵轴为测试平均精度。蓝色实线为完整模型，红色虚线为决策蒸馏对照。在标准差为 1.0 的条件下，蓝色实线仅从 0.816 微降至 0.811，红色虚线从 0.745 大幅降至 0.650。两子图共同说明辅助路径加投影分离使损坏音频更少直接冲击边界，而决策层音频监督在噪声下更为脆弱。

### 固定角色、短片段与复现前提的边界

支持的主张是有意收窄的。在所测教师诊断与开放词汇音视协议下，监督位置比监督数量更具解释力，对称迁移与决策层迁移及角色互换均更差，而完整辅助音频路径需要文本锚定与投影空间正交共同工作。角色在数据集级诊断后固定，黑暗与遮挡或声音主导的片段可能需要按样本或按段自适应指派。正交只作用于教师专用投影特征，即使如此也可能在模态高度一致时压制有用共识，自适应重叠惩罚是自然的后续方向。

数据与评价的边界同样明确。OV-AVEBench 为 16 段单事件剪辑，无微调转移到 UnAV-100 是有用的支持证据，但不能替代长多事件视频的评价。主表未报告误差条，只有正交权重做了 5 个种子的系统扫描并给出标准差为 0.003 ，其余损失权重证据是局部而非穷举。外部对照紧扣仍较新的基准协议，闭集定位与弱监督视频解析因标注与查询协议不同只作相邻工作讨论，未放入数值不可比的行。开放词汇在此指基准的已见与未见类别划分下的文本类别查询，同义改写与复合查询及更广语言分布偏移均未测试。

工程口径需要分开陈述。学生推理侧为 45.78M 参数与 144.2 ms 时延及 2.15 GB 峰值显存，该口径不含离线教师导出与训练总开销。教师主干在训练前冻结并离线导出特征，部署只用学生。论文脚注给出一个仓库链接，读者可按需自行打开查看，本文不据此断言作者已公开实现或权重。复现应以原文输入规格与冻结教师及损失权重为准，所给材料未见附录。

鲁棒性与定性观察同样支持收窄的结论。时间抖动与特征噪声下保持辅助路径的模型退化更小，而把音频监督放入决策路径的对照退化更大。四个代表性查询覆盖增益清晰与大体一致及共同困难 3 种情形，说明展示兼顾成功与失败而非只挑有利情形。跨数据集无微调转移保留最优，但仍不能替代长多事件视频的评价，评价广度换取机制深度的取舍需要如实说明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频为 224×224 与 16 fps 且每段剪辑含 16 个时间段，音频与同一时间轴对齐并以 16 kHz 采样，学生公共隐空间维度为 384，默认正交权重为 0.5 且温度为 2.0 仅用于分析分支
- **训练与评测数据**：使用 OV-AVEBench 的官方划分，共 24,800 个样本覆盖 67 个事件类别，其中 46 个已见类与 21 个未见类，训练验证测试分别为 13,182 个与 5,798 个及 5,820 个样本，跨数据集检验使用 UnAV-100 的无微调转移
- **算力与训练耗时**：学生视觉编码器为 28M 的 ConvNeXtV2-Tiny 且音频编码器为 8.7M 的 EfficientNetV2-B2，优化器为 AdamW 且基础学习率为 2×10-4 并采用步进 400 与早停，推理在 RTX 5090 上按每 16 段剪辑计量
- **核心超参数与配置**：损失权重为监督项 1.0 与文本项 0.8 及视觉特征项 0.4 与音频特征项 0.1 及正交项 0.5 且视觉对数几率蒸馏权重为 0.0，温度为 2.0，学生含 4 层时间变换器与 2 层投影头
- **推理速度与部署开销**：学生推理参数量为 45.78M，计算量为 18.3 GFLOPs，时延为 144.2 ms，吞吐为 6.9 剪辑每秒，峰值显存为 2.15 GB，该口径仅含学生且不含离线教师导出与训练总开销
- **开源产物与协议状态**：正文脚注给出仓库链接，本轮资源核验将其记为第三方可达，尚不能据此认定作者代码与权重已公开或可直接运行，复现仍需以原文实现细节与冻结教师配置为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：OV-OrthKD 在 OV-AVEBench 测试集 AP 达 0.816 高于官方微调基线 0.745 且 AUROC 达 0.750 高于 0.650 排序质量一致提升。

- 核心优势：六种监督放置消融与角色互换对照完整，正常 0.816 降至角色互换 0.737 且高斯噪声下仅降至 0.811 支撑路径解释。

- 核心优势：无微调 UnAV-100 迁移 F1 达 0.675 高于纯视觉 0.615 且 AP 达 0.728 保持最优，校准 F1 达 0.781 亦保持领先显示泛化。

- 主要短板：主表无误差棒且仅正交权重系统扫描五个种子标准差，其余六项权重仅局部灵敏度而非穷尽扫描。

- 主要短板：官方基线 AP 与 AUROC 系用同一分段排序代码重打分而非照抄基准论文，协议一致性依赖该重算代码。

- 主要短板：角色在数据集级诊断后固定，暗光遮挡或声音主导片段可能不再最优且评测限于 16 分段单事件短片。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
