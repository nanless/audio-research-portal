---
title: "Cascade-Free Mandarin Visual Speech Recognition via Semantic-Guided Cross-Representation Alignment"
date: 2026-12-14
draft: false
description: "针对中文声调与大词表导致的级联误差累积，提出音素视素多任务无级联架构与语义引导局部对比，在 CMLR 数据集上以纯视频取得 20.38% 与 38.23% 的 CER（字错率），代价为按需激活的参数与时延增长。"
tags: ["对比学习", "多任务学习", "唇读"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无级联中文唇语识别：语义引导的跨表示对齐"
paper_digest_original_title: "Cascade-Free Mandarin Visual Speech Recognition via Semantic-Guided Cross-Representation Alignment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790739"
paper_digest_workbench_source_sha256: "abc3bd0838eeb99dcfae18fdf402f18f4223be61e922410bd973236d5221e23a"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11790739"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2603.21808v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "唇读"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对中文声调与大词表导致的级联误差累积，提出音素视素多任务无级联架构与语义引导局部对比，在 CMLR 数据集上以纯视频取得 20.38% 与 38.23% 的 CER（字错率），代价为按需激活的参数与时延增长。"
paper_digest_reader_sections: [{"heading":"声调与大词表为何让中文唇语难以直接建模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"串行级联与无级联结构的数据走向有何不同","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音素与视素双分支如何补充视觉特征","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多任务损失与局部窗口如何实现时间对齐","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"CMLR 上的字错率对比：精度提升与公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与按需激活：对齐损失与分支的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现前提：未验证的条件与工程选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Lei Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yi He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Fei Wu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shilin Wang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"9b8d907ececee297b3d0b592daeb13a8d5b4b7ea0ed8aa49f84df111fed56611","url":"/audio-research-portal/client/papers/2026-12-14/conference-d02c72bcdc4c533331798c93/citation.bib"},"citation.json":{"sha256":"225a5fc70238e059a119c9353036439a0c4acae6616143a2796c274501813a36","url":"/audio-research-portal/client/papers/2026-12-14/conference-d02c72bcdc4c533331798c93/citation.json"},"citation.ris":{"sha256":"07ad5abad4a352e6f589a1c1c523113744fc040d23ce5f70a81c767ba23cce69","url":"/audio-research-portal/client/papers/2026-12-14/conference-d02c72bcdc4c533331798c93/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3d02e4501a49d7e03735d438733171ef66f928e5813f77537f4cfc59b703d414","url":"/audio-research-portal/client/papers/2026-12-14/conference-d02c72bcdc4c533331798c93/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790739"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11790739"
paper_digest_conference_doi: "10.1109/icme66108.2026.11790739"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11790739"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2603.21808v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "59337ae3fe3710795b235e57d6c09922a9d58f4bc14f4fe919205c8694aac5ee"
paper_digest_api_reader_plan_sha256: "a90bcfc1859445a8aaed0ef30c4a9fd5eaa008a4fe5d9c9811ca8d6b93f8f6c9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "38a7e4b7f4ece44e5fab35ff7dc8bf5275298e882b5d41ddb9559bddec763e81"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3255025ee8e353f193649e7a00c6d429699a5441b8f9a317f4876fce311c0781"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "872dc3b0e8e0bc513802e9b9edab4fdc5b66ecf34ced7e7d721f3f62a2fdad5b"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "da073829e6a75e5d11227869707982fc2c85f39715ddfcad7c28193fbe4e27c9"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"task","id":"task.lip-reading","label":"唇读"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "2df630ffc73f6035d8fd2077f4e65d6a45cec0cdd784c333c1320a0849f3f061"
paper_digest_publication_view_derivation_sha256: "215f1ee40746c96a0b73577800ab251ee60132ea2debf67ae05c1179b4a7929b"
paper_digest_publication_view_article_sha256: "0cd84915bd795199f24d8729506b36debafa9f3e70c0f431039d9e7fc641506c"
---

# 📄 无级联中文唇语识别：语义引导的跨表示对齐

> 英文题目：*Cascade-Free Mandarin Visual Speech Recognition via Semantic-Guided Cross-Representation Alignment*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11790739`
> DOI：`10.1109/icme66108.2026.11790739`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790739) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.21808v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Lei Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Yi He：机构信息未能从会议 PDF 纯文本可靠映射
- Fei Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Shilin Wang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 普通话视觉语音识别 (Visual Speech Recognition, VSR) 以无声视频为输入，以汉字字符序列为输出，目标是在没有音频时仅从唇动与面部变化恢复语句，论文中亦称唇读。普通话为声调语言且词汇量大，汉字字形与视觉或听觉信号之间缺乏直接对应，使常规序列到序列模型难以学到稳定映射。既有中文系统常在级联结构中引入拼音音节与声调或声母韵母等中间表示，先预测中间符号再转写汉字。级联在推理时要求阶段串行执行，前一阶段的拼音错误会传导至汉字预测，且阶段间的投影与重嵌入会引入额外误差与梯度不连续，并增加时延。

**核心思路与方法架构：** 与最近的双阶段级联基线相比，本文保留音素 (phoneme) 与视素 (viseme) 两种中间表示的监督思想，改动在于取消阶段间投影与重嵌入的串行依赖，转为多任务并行学习加推理时按需激活，并以语义引导的局部对比损失实现跨表示时间对齐。以 CMLR 数据集中一条 T 帧无声语句为例，局部 3D 卷积先捕捉时空动态，再经预训练残差网络得到逐帧视觉表示 F，F 的形状为 \(B \times T \times C\)，其中 \(B\) 为批量大小，\(T\) 为帧数，\(C\) 为通道维。同一 F 并行送入 3 层音素编码器得到 P 与 3 层视素编码器得到 V，两分支各带多层感知机头并以 CTC 损失监督，以提供互补的发音与视觉口型视角。训练时的融合不使用相似度检索，而是以多分支 DropPath 按 \(\tilde{F} = \phi(F + (P \odot B_{p}) + (V \odot B_{v}))\) 相加聚合，其中 \(B_{p}\) 与 \(B_{v}\) 为服从 \(Bernoulli(1-p_{drop})\) 的独立随机掩码，\(\phi\) 为非线性激活，\(p_{drop}\) 的取值论文中未提及。对齐检索则另用余弦相似度 \(S_{i,j} = v_{i}^{T}p_{j} / (||v_{i}|| ||p_{j}||)\) 经温度系数 \(\tau\) 缩放形成局部分布，\(\tau\) 的取值论文中未提及，与融合的加法路径完全分开。融合后的表示送入 6 层字符编码器得到记忆 \(F_{mem}\)，再经 3 层字符解码器与分类头输出汉字，训练目标为混合 CTC 与注意力损失加中间表示 CTC 与对齐损失，推理时可只用 F 以求更快，也可并行启用 P 或 V 以求更准与可解释，预训练残差网络是否冻结论文中未说明，其余分支是否更新及冻结范围论文中未说明，论文中未说明严格因果或流式约束。

**关键实验与核心代价：** 在 CMLR 数据集可见说话人划分下以字符错误率 (Character Error Rate, CER，越低越好 ↓) 衡量，本文视频方法为 20.38%，低于同划分同指标下视频基线 CT-MIR-Net 的 21.45%。在同一数据集不可见说话人划分下以同一指标衡量，本文方法为 38.23%，低于同划分同指标下视频基线 LCSNet 的 46.98%。在同一不可见划分下以同一指标衡量，本文方法的 38.23% 也低于引入面部地标的 LipFormer 的 43.18%。主导消融显示，在可见划分下去掉语义引导局部对比损失后 CER 从 20.38% 变为 24.34%，在不可见划分下从 38.23% 变为 42.13%，同时去掉音素与视素监督后则变为 35.25% 与 49.78%，表明中间表示与对齐损失各自不可或缺。代价方面，在同一效率对比中仅用 F 时激活参数量为 86.79M 且推理时延为 79.1 ms，启用 F+P+V 后为 129.58M 与 95.2 ms，精度换取了参数与时延，论文未报告硬件型号与批量大小及测试协议与人工听感评测，仅以 CER 客观指标验证。

**适用边界与深读导览：** 上述结论成立前提是普通话语句级唇读与 CMLR 数据集的可见与不可见说话人划分，未覆盖其他语言与其他数据集，也未覆盖强噪声或真实部署中的实时与算力约束，且示例显示即使启用全部表示仍有同音字混淆，不可见说话人误差仍接近 4 成。后续深读可围绕语义映射与局部窗口究竟在多大程度上独立贡献于时间对齐，以及按需激活在不同精度与时延预算下的取舍是否稳定来核查证据链。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/mozillazg/python-pinyin> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 声调与大词表为何让中文唇语难以直接建模

视觉语音识别又称唇语识别，仅利用静音视频推断说话内容，可辅助听障人群理解视频，也能在高噪声环境下辅助语音识别。现有神经网络方法分为视觉特征提取与时间特征聚合两段。词级常用二维卷积、三维卷积与时间移位模块，时间聚合常用时间卷积网络、循环神经网络与注意力机制。句子级更依赖上下文，循环神经网络、Transformer 及其变体 Conformer 提升建模能力，监督常用 CTC（联结时序分类）损失与 CTC 与注意力混合结构。

下面结合第一幅原图理解级联为何脆弱。该图左侧为两组连续唇部裁剪，右侧并列给出标签与预测的拼音与汉字，错误音节以红色标出。上组标签为青年是国家的未来，预测在句首与句尾出现混淆。下组标签为经贸合作成果丰硕，预测在句首出现混淆。观察时请注意同一句话中拼音错误与汉字错误的对应位置，以及即使存在视觉捷径仍未纠正的现象。

[![原论文 Figure 1：The error accumulation in cascade structures during inference.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/2d16962e49ec/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/2d16962e49ec/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页）。

*论文图 1：级联结构中的误差累积示例：拼音错误牵连汉字预测的两组唇形对照（原论文 Figure 1）。*

该图说明前级拼音错误会直接牵连后级汉字，即使加入视觉捷径或跨层注意力仍无法完全阻断。上组把青年读成相近音节并连带改变句尾未来为奋进来，下组把经贸读成相近音节并改写为既保等字形。这种同音或近音替换表明离散的投影与重嵌入把错误固化，后级只能在错误拼音限定的范围内选择汉字，梯度也不连续，串行等待进一步增加时延。

中文普通话为声调语言，汉字与声学或视觉信号缺乏直接对应，词表庞大增加训练难度。常见对策是引入与信号更相关的中间表示，如拼音音节、声调、声母韵母与视素，再以两阶段或三阶段串行级联建模。但严格的分阶段依赖要求推理时逐阶段顺序执行，前一阶段的错误必然影响后一阶段，投影与重嵌入引入额外误差，难以并行。本文提出基于多任务学习的无级联架构，同时学习音素与视素并按需激活，以消除严格依赖并在效率与精度之间权衡。

### 串行级联与无级联结构的数据走向有何不同

为看清差异，先梳理 3 种信息走向。第一种为多阶段方法，特征依次经过第一编码器、第一解码器，再经投影与重嵌入进入第二编码器与第二解码器，输出中间表示与最终文本。第二种增加捷径连接，把原始特征送入第一解码器，并把第一编码器输出送入第二解码器，试图以跨层注意力缓解信息丢失。第三种为无级联方法，第一编码器同时分出两路，一路经第一解码器输出中间表示，另一路直接进入第二编码器与第二解码器输出文本，两路可并行。

下面结合第二幅原图对照三行结构。该图共三行，每行从左至右为特征、编码器与解码器方框，箭头表示前向，末端小圆圈表示输出。第一行无额外连线，第二行多了从特征到第一解码器的上跨线，以及从第一编码器到第二解码器的下跨线。第三行中第一编码器分叉，一路上行至第一解码器，另一路横向直达第二编码器。请重点比较跨阶段连线是否存在离散投影，以及第三行两路是否需要相互等待。

[![原论文 Figure 2：The comparison between multi-stage methods versus cascade-free method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/b04ad1f1bbe3/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/b04ad1f1bbe3/figure-2.png)

*论文图 2：多阶段与无级联三种结构的数据走向对比：串行等待与并行分支的差异（原论文 Figure 2）。*

第一行与第二行的第二阶段必须等待第一阶段的离散结果完成，即使有捷径仍需等待束搜索结束，误差随投影累积。第三行取消了阶段间的离散依赖，第一解码器仅用于训练监督与可解释输出，不阻塞第二编码器。推理时可仅用视觉特征快速解码，也可叠加音素或视素分支提升精度，从而在参数量与时延之间灵活选择，避免了重复投影与重嵌入带来的累积与梯度断裂。

具体到本文，视觉特征提取器先以三维卷积捕捉局部时空动态，再以预训练 ResNet 逐帧提取表示，得到 \(F\) 。音素编码器与视素编码器分别从 \(F\) 学习 \(P\) 与 \(V\) ，经多分支随机丢弃融合后送入文本编码器与解码器。语义引导的局部对比损失在时间窗内对齐 \(P\) 与 \(V\) ，使视觉提取器捕获更多与发音相关的上下文。

### 音素与视素双分支如何补充视觉特征

#### 音素与视素的语言依据

中文普通话为非拼音文字，不同声调的同音字含义不同，汉字与唇形缺乏一一对应。英语等拼音文字中字母顺序与发音高度相关，序列到序列学习更直接。为弥合这一鸿沟，本文选用音素与视素作为中间表示。音素基于国际音标，更贴近发音过程，拼音为书写便利做了归并，难以刻画细微差异。视素为音素的视觉等价物，把唇形相似的音素归为一组，映射关系为跨表示对齐提供结构化监督，预处理以 pypinyin 从汉字标签生成音素与视素序列。

#### 训练与推理流程的全景

下面结合第三幅原图把握整体流程。该图分为三个编号区域，区域 1 为训练流程，左侧为视觉特征提取器，中间上方为音素编码器，下方为视素编码器，中央为文本编码器，右上方为文本解码器，最右侧为语义局部上下文损失的相似度网格。每个编码器内标注 \(F\) 前馈、\(C\) 卷积、\(A\) 自注意力，解码器内标注 \(X\) 交叉注意力。区域 2 为推理流程，视频序列经视觉特征进入 3 路，虚线表示按需接入文本编码器。区域 3 为损失细节，左侧灰度为原始相似度，右侧橙色为加窗后的目标分布。

[![原论文 Figure 3：The overall architecture of the proposed method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/b04ad1f1bbe3/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/b04ad1f1bbe3/figure-3.png)

*论文图 3：训练与推理整体架构及语义局部对比损失：双分支编码与按需激活路径（原论文 Figure 3）。*

训练时视觉特征 \(F\) 形状为 \(B \times T \times C\) ，其中 \(B\) 为批大小，\(T\) 为帧数，\(C\) 为通道维度，原文未披露 \(C\) 取值与图像分辨率。\(F\) 同时送入音素与视素编码器得到 \(P\) 与 \(V\) ，长度均为 \(T\) 。三者经随机丢弃融合后进入文本编码器得到记忆，再经 CTC 头与注意力解码器输出汉字。推理时虚线分支可关闭，仅用 \(F\) 快速解码，或接通 \(P\) 与 \(V\) 提升精度与可解释性。区域 3 的橙色对角带表明对齐集中在局部窗内，而非全局强迫对应。

#### 视素划分的频率分布

为理解视素分组的覆盖范围，下面精简展示视素编号、出现频率与对应国际音标。原表共 17 行 3 列，这里选取第 3 、第 4 、第 9 与第 10 号视素，连同表头共同呈现，兼顾低频与高频示例。阅读时请关注不同视素对应的发音部位，以及频率分布不均对监督强度的影响。

| Viseme | Frequency | IPA |
| --- | --- | --- |
| 3 | 1.34% | f |
| 4 | 15.30% | t, th, n, l |
| 9 | 8.81% | A |
| 10 | 11.43% | e, o, @, @ô |

保留行显示第 3 号视素频率为 1.34% ，第 4 号为 15.30% ，第 9 号为 8.81% ，第 10 号为 11.43% ，对应国际音标详见表内同行。高频组在训练中提供更密集的监督，低频组监督相对稀疏，分布不均意味着不同视素的监督强度差异明显。这种语言学先验把发音相似但汉字不同的样本拉近，使视觉提取器关注唇形动态，局部对比损失仍允许窗内软对应，避免硬标签的时间错位。

### 多任务损失与局部窗口如何实现时间对齐

#### 混合监督目标与表示分工

训练目标为混合 CTC 与注意力损失加两路 CTC 与对齐损失。字符分支以权重 \(\alpha\) 平衡注意力交叉熵与 CTC 负对数似然，音素分支与视素分支各有 CTC 监督，对齐项以 \(\lambda_{1}\) 加权，中间表示 CTC 以 \(\lambda_{2}\) 加权。\(F\)、\(P\) 与 \(V\) 为连续张量，分别承载视觉外观、发音过程与唇形分组信息。\(M\) 为由预测对数几率经音素到视素映射得到的二值语义矩阵，\(W\) 为局部窗二值掩码，\(S\) 为归一化余弦相似度，\(q\) 为温度 \(\tau\) 缩放后的局部分布，\(p\) 为正样本分布，\(L_{align}\) 为按有效样本平均的散度期望。反向传播同时驱动视觉提取器与双分支编码器，使视觉特征更贴近发音相关的时间结构。

#### 发音表示的互补分工与预处理依据

音素与视素从发音与唇形两个视角提供互补约束，因此搭配学习。音素采用基于国际音标的转写，更贴近发音动作的实际过程，而拼音为书写便利做过归并简化，难以表达细微差别。视素是视觉等价单元，把唇形相近的音素归为同一组，提供结构化监督。预处理借助第三方拼音工具由汉字生成两路序列，映射关系以原表给出。两路标签共同约束视觉提取器捕捉时间动态，而非检索候选重排，融合指特征相加后的非线性变换。

#### 局部语义对齐的一步运算与优化执行

按原文算一步局部窗。原文设定窗口宽度 \(w\) 为 5 帧，则半窗 \(r\) 为 \(w\) 除以 2 向下取整，即 2 帧。对第 \(i\) 个视素帧，仅与满足 \(\lvert i-j\rvert\leq r\) 的音素帧对比，也就是 \(i-2\) 至 \(i+2\) 共 5 帧。窗外相似度不参与分母归一化，窗内再结合语义掩码 \(M\) 筛选正样本。若窗内无语义对应，有效指示为零的样本不计入平均，并以极小量 \(\epsilon\) 避免除零。温度 \(\tau\) 的具体取值原文未披露，不按惯例补充。融合时 \(B_{p}\) 与 \(B_{v}\) 为伯努利掩码，\(\phi\) 为非线性激活，鼓励互补而非依赖单一分支。

优化采用 AdamW 与余弦退火预热调度，字符编码器为 6 层，字符解码器为 3 层，音素编码器与视素编码器各为 3 层。课程学习先在少于 64 帧的子集训练 50 轮，最大学习率 \(1\times10^{-3}\)，再以全量训练集继续训练，最大学习率 \(1\times10^{-4}\)。两阶段均用随机裁剪，第二阶段加随机时间掩码。\(\lambda_{1}\)、\(\lambda_{2}\)、\(\alpha\) 与丢弃率的具体取值原文未披露。逐帧提取器基于预训练 ResNet，原文未披露是否冻结与冻结范围。本文无检索步骤，融合指特征相加而非检索重排，对齐损失按批内有效样本平均，而非按说话人宏平均。

#### 训练更新与按需推理的方向区分

推理与训练方向不同值得区分。训练时 3 路联合更新，可并行计算各损失。推理时无级联允许并行处理，文本编码器不再等待离散的中间符号，可仅用 \(F\) 快速输出，也可接通 \(P\) 或 \(V\) 提升精度。传统多阶段在推理时必须等待前级束搜索完成，而本文的中间解码头不阻塞主路，从而在精度与效率之间按需选择，避免投影与重嵌入的误差固化。

### CMLR 上的字错率对比：精度提升与公平性前提

#### 数据划分与评测口径

评测采用公开 CMLR 数据集，超过 100,000 句，11 位说话人。可见划分按官方 7 比 1 比 2 切分，不可见划分以 s2 与 s6 为测试，其余为训练。指标为 CER（字错率），定义为 \(S\) 替换加 \(D\) 删除加 \(I\) 插入除以 \(N\) 参考长度，数值越低越好，表中以 CER% ，可见 ↓ 与不可见 ↓ 标示方向。比较涉及纯视频、音频加视频与视频加地标 3 种模态，参数量与数据增广等条件在原文未完全对齐，解读时需注意模态与容量的联合差异。人工听测未开展，仅有 CER 数值，无方差与置信区间报告。

为建立样本量概念，下面展示数据集划分的 utterance 数与时长及最大帧数。原表为 4 行 5 列，这里完整呈现表头与训练、验证与测试三行。阅读时请注意可见与不可见划分的时长差异，以及最大帧数在 208 帧至 223 帧之间，为后续时延与建模长度提供背景。

| Dataset | Seen # U / T | Max Frames | Unseen # U / T | Max Frames |
| --- | --- | --- | --- | --- |
| Train | 71448 / 60.6h | 223 | 64879 / 54.9h | 208 |
| Valid | 10206 / 8.6h | 208 | 16224 / 13.8h | 216 |
| Test | 20418 / 17.3h | 223 | 20980 / 17.8h | 223 |

保留行显示可见训练为 71,448 句 60.6h ，最大 223 帧，验证为 10,206 句 8.6h ，最大 208 帧，测试为 20,418 句 17.3h ，最大 223 帧。不可见训练为 64,879 句 54.9h ，最大 208 帧，验证为 16,224 句 13.8h ，最大 216 帧，测试为 20,980 句 17.8h ，最大 223 帧。两划分量级接近，不可见测试说话人与训练无重叠，因此不可见 CER 普遍高于可见，这一差距为衡量泛化能力的关键背景。

#### 主结果与模态对比

下面进入主结果对比。原表为 13 行 4 列，这里选取表头与 CSSMCM 、CTCH-LipNet 、CT-MIR-Net 、LipFormer 、GusLip 及本文方法共 7 行，覆盖纯视频与视频加地标基线。阅读时请逐行对照可见与不可见两列 CER% ，注意模态标注 V 为视频，V 加 L 为视频加地标，方向均为越低越好。

| Method | Modality | CER%, Seen ↓ | CER%, Unseen ↓ |
| --- | --- | --- | --- |
| CSSMCM [15] | V | 32.48 | 50.08 |
| CTCH-LipNet [17] | V | 22.02 | 62.47 |
| CT-MIR-Net [18] | V | 21.45 | 51.38 |
| LipFormer [25] | V+L | 27.79 | 43.18 |
| GusLip [26] | V+L | 29.98 | 43.61 |
| Proposed | V | 20.38 | 38.23 |

在可见条件下，Proposed 为 20.38% ，CT-MIR-Net 为 21.45% ，CTCH-LipNet 为 22.02% ，LipFormer 为 27.79% ，GusLip 为 29.98% ，CSSMCM 为 32.48% 。在不可见条件下，Proposed 为 38.23% ，LipFormer 为 43.18% ，GusLip 为 43.61% ，CSSMCM 为 50.08% ，CT-MIR-Net 为 51.38% ，CTCH-LipNet 为 62.47% 。本文方法在两列均为保留行中最低，且仅用纯视频超越了使用地标的 LipFormer 与 GusLip 。例外是 CTCH-LipNet 在可见较好但不可见恶化至 62.47% ，提示其泛化不稳。即便最优，不可见 38.23% 仍远高于可见 20.38% ，同音混淆与说话人差异尚未解决。

### 消融与按需激活：对齐损失与分支的代价

#### 对齐损失与中间表示的贡献

为隔离各因素的贡献，下面先看消融表。原表为 4 行 3 列，这里完整呈现表头与本文方法、去掉对齐损失、去掉音素与视素三行。阅读时请对照可见与不可见两列，注意去掉一项后两列是否同步恶化，以判断该因素是仅改善拟合还是同时改善泛化。

| model | CER%, Seen ↓ | CER%, Unseen ↓ |
| --- | --- | --- |
| Proposed | 20.38 | 38.23 |
| w/o Lalign | 24.34 | 42.13 |
| w/o phoneme and viseme | 35.25 | 49.78 |

保留行显示本文方法可见为 20.38% ，不可见为 38.23% 。去掉 \(Lalign\) 后可见为 24.34% ，不可见为 42.13% 。去掉音素与视素监督后可见为 35.25% ，不可见为 49.78% ，退化为纯视频到汉字的单阶段序列到序列模型。两处退化表明中间表示学习不可或缺，而语义引导的局部对比进一步带来时间对齐收益。原文未报告方差，同一增量不重复归因，多因素同变时仅报联合差异。

#### 参数量与时延的权衡

下面考察按需激活不同分支时的精度与参数代价。原表为 5 行 4 列，这里完整呈现表头与仅 \(F\) 、\(F\) 加 \(P\) 、\(F\) 加 \(V\) 、\(F\) 加 \(P\) 加 \(V\) 四行。阅读时请注意每行的激活参数量与两列 CER% 的联动，以及视素在可见与不可见中的不同作用。

| features | CER%, Seen ↓ | CER%, Unseen ↓ | #Active Params |
| --- | --- | --- | --- |
| F | 24.47 | 45.72 | 86.79M |
| F + P | 22.61 | 40.15 | 108.20M |
| F + V | 24.37 | 41.37 | 108.18M |
| F + P + V | 20.38 | 38.23 | 129.58M |

保留行显示仅 \(F\) 时可见为 24.47% ，不可见为 45.72% ，参数为 86.79M 。\(F\) 加 \(P\) 时可见为 22.61% ，不可见为 40.15% ，参数为 108.20M 。\(F\) 加 \(V\) 时可见为 24.37% ，不可见为 41.37% ，参数为 108.18M 。三者全用时可见为 20.38% ，不可见为 38.23% ，参数为 129.58M 。视素在可见仅带来微弱改善，但在不可见改善更明显，提示其说话人无关特性。精度提升伴随参数增长，使用时需按场景选择。

下面对照推理时延。原表为 9 行 4 列，这里选取表头与 CSSMCM 、CT-MIR-Net 、仅 \(F\) 及三分支全开共 5 行，覆盖长短时记忆与 Transformer 与 Conformer 结构。阅读时请对照参数量与 Infer(ms) 列，注意串行级联是否随阶段数线性增长，以及无级联并行是否降低等待。

| Method | Structure | #Params | Infer(ms) |
| --- | --- | --- | --- |
| CSSMCM [15] | three-stage, LSTM | 38.45 M | 137.2 |
| CT-MIR-Net [18] | dual-stage, Transformer | 122.57 M | 160.9 |
| F | cascade-free, Conformer | 86.79 M | 79.1 |
| F + P + V | cascade-free, Conformer | 129.58 M | 95.2 |

保留行显示 CSSMCM 为 137.2 ms ，CT-MIR-Net 为 160.9 ms ，参数为 122.57M 。本文仅 \(F\) 为 79.1 ms ，参数为 86.79M 。三分支全开为 95.2 ms ，参数为 129.58M 。长短时记忆级联因顺序处理时延随阶段增长，多阶段 Transformer 需等待前级束搜索完成。无级联 Conformer 消除阶段间等待，在容量相近时时延更低，但三分支全开时延高于单分支，为精度付出的直接代价。测试硬件未披露，跨表比较需谨慎。

### 假设边界与复现前提：未验证的条件与工程选型

#### 同音混淆与可见不可见差距

即便激活全部中间表示，同音混淆依然存在。原文讨论指出，部分预测在音节相近但声调或语义不同时出错，说明音素与视素改善了局部声视觉对应，但语义消歧仍需更长上下文。普通话为非拼音文字，发音相近的不同汉字在视觉上几乎不可分，仅靠局部对应难以彻底解决。可见与不可见说话人之间的差距在各类方法中普遍存在，未来可探索身份解耦与上下文建模以提升对未见说话人的泛化。

#### 字例渐进改善与残留混淆

以原文字例看渐进改善，参考为国务院督察组将督促整改。仅用 \(F\) 时预测为国务院督查组将陆续展开，字错率为 0.4545。加入音素后预测为国务院督查组将突出整改，字错率为 0.2727。加入视素后预测为国务院督查组将图书整改，字错率同样为 0.2727。全量 \(F+P+V\) 时预测为国务院督查组将督促整改，字错率降至 0.0909。督察与督查的混淆始终残留，说明局部对应改善后仍需更长上下文消歧。

#### 度量含义、成对比较与复现边界

字错率（CER）按参考序列长度计算，即 \(CER=(S+D+I)/N\)，其中 \(S\) 为替换数，\(D\) 为删除数，\(I\) 为插入数，\(N\) 为参考长度，分母变化可能改变方向，不可与构成占比混淆。在同一可见划分同一指标下，所提方法为 20.38%，CT-MIR-Net 为 21.45%，CTCH-LipNet 为 22.02%。在同一不可见划分同一指标下，所提方法为 38.23%，LipFormer 为 43.18%，GusLip 为 43.61%，LCSNet 为 46.98%。纯视频输入已优于部分音频加视频与视频加地标系统，但未测试高噪声或跨数据集迁移。评测仅有 CER 数值，无人工听测与方差置信区间，失效分析以文字概括为主。

信号与超参边界需要如实说明。采样率、帧率、图像分辨率与特征维度 \(C\) 均未披露，温度 \(\tau\)、平衡权重 \(\lambda_{1}\)、\(\lambda_{2}\)、\(\alpha\) 与丢弃率的具体取值也未披露，无法复算完整梯度细节。方法代码、权重与演示的公开状态原文未披露，仅第三方 pypinyin 工具当前可用，该可用性不证明作者已开源。复现需自行准备 CMLR 数据集并按可见 7 比 1 比 2 与不可见 s2 与 s6 划分，实现三维卷积加 ResNet 提取、多分支随机丢弃融合与局部对比。所给材料未见附录，直接运行原文配置存在不确定性，原文已披露的课程学习与 5 帧窗口可作为核对 CER 趋势的起点。

#### 总体权衡与后续方向

综合来看，无级联框架消除了严格分阶段依赖与重复投影重嵌入，多任务同时学习音素与视素，语义引导的局部对比实现时间对齐，推理时按需激活在效率与精度之间权衡。最强证据为 CMLR 可见 20.38% 与不可见 38.23% 的纯视频结果。代价随分支增多而增长，按模型名核对，仅 \(F\) 为 86.79M 与 79.1 ms，全量 \(F+P+V\) 为 129.58M 与 95.2 ms。顺序等待使多阶段延迟偏高，而无级联允许分支并行，全量仍保持在较低延迟。后续可在上下文建模与说话人无关表示上继续推进，以缩小未见说话人差距并缓解同音字错误。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、图像分辨率、帧率、码率与通道数，仅给出最大帧数 208 帧至 223 帧与时长 8.6h 至 60.6h ，视觉特征记为连续张量，局部窗口宽度为 5 帧，推理时延以 ms 报告。
- **训练与评测数据**：CMLR 数据集，超过 100,000 句，11 位说话人，可见训练 71,448 句 60.6h ，验证 10,206 句 8.6h ，测试 20,418 句 17.3h ，不可见训练 64,879 句 54.9h ，验证 16,224 句 13.8h ，测试 20,980 句 17.8h ，字符标签经 pypinyin 生成音素与视素序列。
- **算力与训练耗时**：原文未披露训练硬件型号数量与总耗时，仅披露优化器为 AdamW 与余弦退火预热调度，课程学习先在小于 64 帧子集训练 50 轮，推理时延在未具名硬件上测得 52.3 ms 至 160.9 ms 。
- **核心超参数与配置**：字符编码器 6 层，字符解码器 3 层，音素与视素编码器各 3 层，局部窗口宽度 5 帧，课程阈值 64 帧，最大学习率先 1e-3 后全量 1e-4 ，随机裁剪与随机时间掩码增强，平衡权重与温度与丢弃率原文未披露具体取值。
- **推理速度与部署开销**：激活参数 86.79M 至 129.58M ，推理时延 79.1 ms 至 95.2 ms ，双阶段 Transformer 结构最高 160.9 ms ，三分支全开时延高于仅视觉分支，未披露显存与吞吐。
- **开源产物与协议状态**：原文未披露方法代码、权重与演示的公开状态，仅提及第三方 pypinyin 工具可用，该可用性不证明作者已开源，无法确认可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 CMLR 可见划分 CER20.38% 低于视频基线 CT-MIR-Net 的 21.45%，不可见划分 38.23% 大幅低于 LCSNet 的 46.98% 与 LipFormer 的 43.18%，双划分视频模态内最优。

- 核心优势：直接消融显示去掉语义引导对比损失后可见 CER 从 20.38% 升至 24.34%、不可见从 38.23% 升至 42.13%，去掉音素视素监督退化至 35.25% 与 49.78%，因果支撑充分。

- 主要短板：效率对比仅报告 79.1 ms 至 95.2 ms 时延却未说明硬件型号与批量大小及测试协议，跨方法可比性不足且无法外推部署。

- 主要短板：核心超参 p_drop 与温度系数 τ 及权重 α、λ1、λ2 与 ε 取值均未说明，残差网络冻结范围与初始化亦未说明，复现关键缺口明显。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
