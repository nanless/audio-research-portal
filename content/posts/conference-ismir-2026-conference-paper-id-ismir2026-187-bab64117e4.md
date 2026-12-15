---
title: "Beat This! Live - Online Beat and Downbeat Tracking by Predicting the Future"
date: 2026-12-14
draft: false
description: "把离线基线改造为因果流式结构并用标签前移换取判决时间，在 GTZAN 数据集上超越在线最优，代价是注意力上下文丢失与提前预测难度上升。"
tags: ["Transformer", "实时处理", "流式处理", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "预测未来以实现低延迟在线节拍与下拍跟踪"
paper_digest_original_title: "Beat This! Live - Online Beat and Downbeat Tracking by Predicting the Future"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-187"
paper_digest_workbench_source_sha256: "71740681fc12208c6a645a0b7c37e5c93c466c9ea4abf7f0d2f590ef89508d5b"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_187.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1QYXjRNCLvZsJm4DodpZAivsVIgiGnEbQ&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把离线基线改造为因果流式结构并用标签前移换取判决时间，在 GTZAN 数据集上超越在线最优，代价是注意力上下文丢失与提前预测难度上升。"
paper_digest_reader_sections: [{"heading":"节拍与下拍在线跟踪的因果与延迟瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从频谱到双头概率的因果流水线与提前预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"阈值触发与移位因果局部极大的判决差异","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标签前移、滑动窗口与训练冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"因果代价、预热衰减与在线最优的实测权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、实时缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Computational Perception, Johannes Kepler University Linz, Austria"],"name":"Bánk Juhász"},{"affiliations":["Institute of Computational Perception, Johannes Kepler University Linz, Austria","LIT AI Lab, Linz Institute of Technology, Austria"],"name":"Gerhard Widmer"},{"affiliations":["Institute of Computational Perception, Johannes Kepler University Linz, Austria"],"name":"Jan Schlüter"}]
paper_digest_abstract_sha256: "b53e0c5bfc98472591a3aa3e0815ab01a9a521d1bf81998a52c55f54d95d0702"
paper_digest_sidecars: {"citation.bib":{"sha256":"0d88ec311477674350087cfd590a3dabcd8ef89d014a214f42d5d5464ecbe0c3","url":"/audio-research-portal/client/papers/2026-12-14/conference-bab64117e4cf5c8ad623b963/citation.bib"},"citation.json":{"sha256":"02dc34d269e3fc4384f578d49bf490896ddb683aa1e18871520a131e04ad1163","url":"/audio-research-portal/client/papers/2026-12-14/conference-bab64117e4cf5c8ad623b963/citation.json"},"citation.ris":{"sha256":"d2032884eaf81c09c79caf7f6b4dc875136cc505ca72dfcf5b594aa7ca499ac5","url":"/audio-research-portal/client/papers/2026-12-14/conference-bab64117e4cf5c8ad623b963/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d0fcb8b290623e4762d8b2163c6f939ec3ea7949ebdb8d700720d936c65a31c4","url":"/audio-research-portal/client/papers/2026-12-14/conference-bab64117e4cf5c8ad623b963/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-187"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_187.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1QYXjRNCLvZsJm4DodpZAivsVIgiGnEbQ&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f2e7068fb4470956ba625315f6c85c1ac1592fc7942f341dece82683950f0c34"
paper_digest_api_reader_plan_sha256: "e290b5e7b3e05e6f7b85676f764eec759b8cbbc1eb70589321009644ee4c460e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fc0c2fee8af4ea6453df64154b7fa5774b38d77e5fe7f31c09dbc19ef5affcbf"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2e799a397b95d3ac3fc9b931e5fb703af8f353bd9a25ab5aa5a0b538f12ce059"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1203233810663b7c8f4f9b18901b26cb26b4a98232d068f70d6e7eba6a352746"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ea13624a359bb49746795bd2566a829a9bb051f5908d5cb1111bbbb7dff86ca"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 预测未来以实现低延迟在线节拍与下拍跟踪

> 英文题目：*Beat This! Live - Online Beat and Downbeat Tracking by Predicting the Future*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-187`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_187.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1QYXjRNCLvZsJm4DodpZAivsVIgiGnEbQ&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Bánk Juhász：Institute of Computational Perception, Johannes Kepler University Linz, Austria
- Gerhard Widmer：Institute of Computational Perception, Johannes Kepler University Linz, Austria；LIT AI Lab, Linz Institute of Technology, Austria
- Jan Schlüter：Institute of Computational Perception, Johannes Kepler University Linz, Austria

## 📌 核心摘要

**问题与瓶颈：** 拍点（beat，指音乐规则脉冲的时间位置）与下拍（downbeat，指小节首拍，指示节拍结构）任务输入为音乐音频，输出为离散时间点序列。现有高精度系统多为离线结构，依赖整曲上下文与双向序列建模，在直播音频流中无法获得未来帧。即使改为因果（causal，指推理仅用当前及过去帧）仍不够，离线常用的 7 帧局部极大值峰值拾取需要前瞻，逐帧立即判决会因宽钟形概率峰过早触发或漏检。人类可感知约 50 ms 音频延迟，实时系统须把特征、推理与后处理延迟一并压低。

**核心思路与方法架构：** 本文保留离线 Beat This! 的旋转 Transformer 主干与拍点和下拍双头输出，仅把时间维算子全部因果化并引入前瞻预测。22.05 kHz 音频经中心化短时傅里叶变换（1024 点窗，隐含约 23 ms 前瞻）得到 T × 128 谱图，再经因果卷积主干、频率方向不变而时间方向改为因果自注意力的部分 Transformer 及 6 个因果 Transformer 块处理，轻量变体维度为 128，大变体为 512，输出 T × 2 概率。训练时把真值标签整体前移 s 帧，迫使模型提前预判，如图 1 第 11 帧即输出对第 14 帧的估计。推理采用滑动窗口注意力（sliding-window attention，仅关注前 W 帧，使每帧计算量恒定），批量归一化在推理侧替换为固定逐帧线性变换以保持因果，下拍以窗内对数几率高于阈值且受拍点门控发射。

**关键实验与核心代价：** 在 GTZAN、±70 ms 容差且忽略每首前 5 s 的 F1 口径下，拍点 F1 从 BeatNet+ 的 80.6 变为 Beat This! Live Large 的 86.7，下拍 F1 从 56.5 变为 74.1。即使 -17 ms 负延迟的 Beat This! Live Zero 在拍点与下拍上仍为 85.9 与 72.2，高于 BeatNet+。验证集上 1 帧偏移加 1 帧前瞻拍点为 84.5 而下拍为 76.5，高于无偏移的 83.1 与 75.8。代价是 5 帧偏移加 5 帧前瞻回落到 82.4 与 73.8，低于无偏移基线，构成明确负结果。单线程 CPU 实测实时率因子（Real-Time Factor，RTF，指总处理时间除以音频总时长，越低越好 ↓）为 0.05 至 0.08，原文结论为 10 至 20 倍快于实时。

**适用边界与深读导览：** 结论成立前提是沿用 Beat This! 的 15 个数据集共 4556 首训练池与 GTZAN 留出测试集划分及 mir_eval 容差口径，且谱图沿用已发布中心化版本而未重算因果谱图。未覆盖场景包括真正逐帧低开销部署，作者明确说明卷积与 Transformer 中间表示缓存复用仍需工程实现。评测用 F1 与连续性指标 CMLt 和 AMLt（越高越好 ↑），未做主观听测。建议深读时紧扣因果梯度验证、滑动窗口与偏移前瞻的联合权衡，以及阈值与冷却约束如何把宽峰判决推向峰顶。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/CPJKU/beat_this_live> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 节拍与下拍在线跟踪的因果与延迟瓶颈

节拍对应音乐中规则的脉冲，下拍为小节内第一拍并指示小节结构，两者跟踪都要估计录音中的时间位置。离线系统可在处理前看到整段音频，能用双向序列建模融合过去与未来帧，精度较高但无法用于直播流。在线系统必须对连续输入流逐帧给出判决，未来上下文不可用，只能依赖因果信息，这是本文改造的起点。

#### 在线路线与离线起点

已有在线路线包括多智能体假设维持、基于心理声学的梳状滤波、卷积循环网络结合粒子滤波、分块继承上下文的流式变换器等。卷积循环路线以 BeatNet 模型为代表并用粒子滤波同时给出节拍与下拍，流式变换器路线以 BEAST 模型为代表并在块间继承上下文，当前在线最优为 BeatNet+ 模型，在原有循环结构上加深至 4 层并增加训练分支以提升鲁棒性。下拍因依赖更长节拍结构而更难，对上下文缺失更为敏感，这也是后文因果改造中损失最大的部分。

离线任务受到更多关注，近年路线包括频谱时序变换器结合动态贝叶斯网络，以及基于 MERT 模型与 MusicFM 模型等音乐基础模型的微调与自监督多假设学习。本文选择离线 Beat This! 模型为起点，因其精度接近离线最优且完全开放，该模型以旋转位置编码变换器处理频谱并设节拍与下拍双头，每帧输出两类概率。工作归纳为三项，其一为将该结构系统改为因果形式，其二为实测因果改造与后处理对精度的影响并保持低延迟，其三为提出移位因果局部极大值判决以在因果约束下实现有效峰值检测。

#### 因果约束、延迟来源与提前预测

因果只是实时化的必要条件而非充分条件，推理计算本身也消耗时间。人耳一般可察觉约 50 ms 的音频延迟，部分听者更为敏感，任何特征前视与计算等待都会被听感放大。原文输入由居中短时傅里叶变换得到，1,024 点窗在 22.05 kHz 下带来约 23 ms 的特征级前视，该延迟未计入网络结构，需在后处理中抵消。训练数据沿用作者发布的增强频谱与划分而不重算，部分训练集无公开音频而无法重算因果频谱，这是保留该前视的直接原因。

离线常用的 7 帧局部极大值拾取与下拍吸附都要偷看未来帧，直接搬运必然破坏因果，需要重做判决逻辑。本文把训练标签往回搬数帧，迫使模型提前预测未来帧，如同跟随节拍器时提前敲击，该设计同时换取计算时间与更好的峰值判决。该思路借鉴 Meier 等人以节拍前视实现零延迟的思想，并将其扩展为可训练的移位与窗口判决。在 GTZAN 数据集上，节拍 F1 分数由 80.6 提升至 86.7 ，下拍 F1 分数由 56.5 提升至 74.1 ，比较对象在同一划分与同一指标下均为 BeatNet+ 模型与 Beat This! Live Large 模型，该对比为全文主结论的比较条件。

训练目标前移与推理时刻延迟发射是两件不同的事，前者改变监督信号，让模型在当前帧学习未来帧的真值，后者改变判决时机，允许等待数帧证据再决定是否在中心时刻发射。频率方向注意力只在频带间运算而不破坏因果，时间方向注意力与 6 个变换器块必须改为因果形式，滑动窗口只保留固定长度的近期历史以保持每帧计算量恒定。上述分工使提前预测不等于偷看未来，而是用可学习的规律性换取判决余量。

为使比较条件可比，训练与评测沿用原文设置，训练数据包含 4,556 首曲目并来自 15 个数据集，抽取 15% 作为验证集并避免同一曲目的不同版本分属不同划分。GTZAN 数据集 993 首中除去 7 首缺标注样本作为留出测试集，训练在随机截取的 30 秒片段上进行。评测采用容差为 ±70 ms 的 F1 分数并忽略每首前 5 秒，全部分数为 3 个不同随机种子的平均值，连续性另以 CMLt 指标与 AMLt 指标在验证集上报告，耗时以处理总时长与音频总时长之比衡量并包含频谱计算与完整推理。

### 从频谱到双头概率的因果流水线与提前预测

基线处理预计算的频谱张量，记帧数为 \(T\) ，频带数为 \(F\) ，输入形状为 \(T\) 乘 128 ，经旋转位置编码变换器后由节拍与下拍两个任务头输出 \(T\) 乘 2 概率。轻量变体多取变换器维度 128 ，原始离线维度为 512 ，离线推理按 30 秒非重叠块做全注意力。改造把二维卷积换为因果卷积并用填充裁剪保证因果，批量归一化在推理时换为固定逐帧线性变换，频率方向部分变换器保留，时间方向与 6 个变换器块改用因果自注意力。

为看清提前预测如何换取时间，先对照三排示意。子图 (a) 为真值脉冲，子图 (b) 为未移位因果模型的钟形宽峰，子图 (c) 为移位 3 帧后的提前峰，红色虚线标出当前帧 11 ，移位模型已给出对未来帧 14 的估计，留出计算余量。该对比直接引出零延迟与负延迟的实现思路。

[![原论文 Figure 1：Example estimates for the unshifted (b) and shifted (c) causal models with the corresponding true…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8e518a8e3c26/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8e518a8e3c26/figure-1.png)

*论文图 1：真值脉冲与未移位、移位 3 帧因果预测的对比，红色虚线标出当前帧，移位模型提前给出未来帧估计（原论文 Figure 1）。*

子图 (a) 在帧 4 、帧 9 与帧 14 有青色真值柱，子图 (b) 峰顶与真值基本对齐但左右拖尾，帧 11 处仅剩矮柱，尚未看到下降沿则无法确认极大。子图 (c) 整体左移约 3 帧，帧 11 处出现高柱，对应未来帧 14 的节拍，系统可在帧 11 完成计算并等到帧 14 再发射，从而用未来证据做极大值判断而不破坏因果。

以 1 秒为例端到端追踪张量，22.05 kHz 采样下 1 秒含 22,050 采样点，居中短时傅里叶变换窗口为 1,024 采样点，隐含约 23 ms 的特征前视。30 秒对应 1,500 帧，折合每秒约 50 帧，帧步长为 20 ms ，1 秒对应约 50 乘 128 张量，经因果前端后帧数不变，双头输出约 50 乘 2 概率，每帧两个浮点数分别表示节拍与下拍存在概率，供后处理判决。流式推理改用固定窗口 \(W\) 的滑动注意力，每帧只看前 \(W\) 个历史词元，计算量按窗口恒定。

### 阈值触发与移位因果局部极大的判决差异

离线后处理取 7 帧局部概率极大且大于 0.5 阈值才发射，并把下拍吸附到最近节拍以保证音乐合理性。阈值对象为帧级概率估计，比较符为大于，原文未说明等于阈值时的动作。两种操作都要看到未来预测，违背因果。未移位因果模型只能逐帧阈值触发加发射后冷却，阈值过低会提前触发并让真值落入冷却期，过高则漏检。

对照四排后处理示意能看清阈值与前视的分工，子图 (a) 为离线极大值拾取，子图 (b) 与子图 (c) 为不同阈值下的因果阈值触发，子图 (d) 为移位因果局部极大。红色虚线标出 0.5 与 0.8 阈值，青色柱为最终发射帧，浅色柱为判决时刻尚未可见的未来，绿色虚框为确认极大所需的证据窗。

[![原论文 Figure 2：Comparison of postprocessing strategies.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8e518a8e3c26/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8e518a8e3c26/figure-2.png)

*论文图 2：离线极大值、两种阈值触发与移位因果局部极大的判决对比，虚线为阈值，青色为发射帧（原论文 Figure 2）。*

子图 (a) 中帧 6 为青色峰顶，绿色虚框覆盖帧 3 至帧 9 ，需两侧证据才能确认极大。子图 (b) 在阈值 0.5 下首个超阈帧 4 即触发，比真峰提前 2 帧。子图 (c) 把阈值提至 0.8 后触发推迟到帧 5 ，更接近峰顶但可能漏检。子图 (d) 把预测整体提前，绿色虚框覆盖帧 0 至帧 6 ，在当前帧 6 即可确认帧 3 为窗内最大并回指发射，实现因果下的极大值判决。

对移位 \(s\) 帧模型，移位因果局部极大在帧 \(t\) 取对称窗 \(w\) ，大小为 \(2s+1\) ，覆盖帧 \(t-s\) 至帧 \(t+s\) 。仅当中心预测大于阈值且为窗内最大才在时刻 \(t\) 发射节拍，若窗内任一下拍对数几率大于阈值则随节拍附带发射下拍，概念上等同离线吸附但保持因果。取 \(w\) 小于 \(2s+1\) 时可牺牲部分前视换更低延迟，阈值比较均为大于，等于阈值时的动作原文均未单独说明。

### 标签前移、滑动窗口与训练冻结边界

#### 数据划分与训练执行

训练与评测沿用 Beat This! 模型的原始代码、数据与超参，训练含 4,556 首来自 15 个数据集，15% 按曲目去重划为验证集，避免同曲不同版本分属不同划分。验证取每首中央 30 秒再切 3 段 10 秒以评估预热，测试用 GTZAN 数据集 993 首中去除缺标注 7 首后的剩余曲目，训练在随机 30 秒片段上进行，对应输入长度 1,500 帧。全部增强频谱与划分均由原作者提供且不做改动，超参沿用原文设置。

评测沿用文献常用口径，在 70 ms 容差内计分数并忽略每首前 5 秒，连续性以 CMLt 指标与 AMLt 指标在验证集上报告，所有分数均为 3 个随机种子平均。预热实验为例外，该实验不忽略前 5 秒，以便观察上下文不足时的表现，256 帧窗口约 5 秒上下文在 5 秒后接近填满。实时能力以 RTF（实时系数）衡量，即总处理耗时与音频总时长之比，在 GTZAN 数据集上以 AMD Ryzen 5 7600 CPU（中央处理器）单线程测得，计时含频谱计算与完整推理及后处理。

#### 标签前移与窗口判决分工

标签前移指训练时把真值节拍与下拍往回搬 \(s\) 帧，迫使模型在当前帧输出未来帧的概率，\(s\) 取 1 帧、3 帧或 5 帧等。推理时不再被迫立即发射，可等待 \(s\) 帧未来证据做窗内比较，\(s\) 越大预测越难。频率方向注意力保持原样并参与训练，时间方向与 6 个变换器块的注意力改为因果或滑动窗口形式并参与训练。前者改变监督方向，后者改变推理可用的历史范围，两者分工不同，不可混为一事。

未移位模型只能用因果阈值加冷却期判决，逐帧比较概率与阈值，节拍触发后再看下拍概率，因下拍为节拍子集而以节拍门控下拍，发射后设冷却期以免快速误触。比较符为大于阈值才发射，等于阈值不发射，阈值过低会过早发射并使真值落入冷却期，阈值过高则漏检。合适阈值可把发射点推向宽钟形峰顶，阈值与冷却期共同决定查准与查全的平衡，单调调整无法同时解决过早与漏检。

移位模型则用对称窗 \(w\) 比较，窗长为 \(2s+1\) 并以 \(t\) 为中心比较 \([t-s, \cdots, t+s]\) 内概率，中心大于阈值且为窗内最大时才在 \(t\) 时刻发射，下拍在窗内任一对数几率大于阈值且有节拍时同步发射。该下拍门控沿用离线吸附的思想，但只用窗内已到证据而不偷看窗外未来，保持因果。窗取小于 \(2s+1\) 时可牺牲部分前视换更低延迟，这是用判决前视换发射延迟的取舍。

#### 延迟算例、窗口与维度选择

按原文算一步，频谱固有延迟约 23 ms ，若取移位 3 帧并只用 1 帧做前视，剩余 2 帧每帧 20 ms 共 40 ms 可抵消延迟，23 ms 减 40 ms 得负 17 ms ，即轻量负延迟版可在真值到来前 17 ms 给出判决，留出计算与传输余量。预热对比显示，离线模型首段已较强但仍弱于后段，全因果模型逐段提升，滑动窗口模型在第二段后趋平，256 帧与 512 帧效果接近，故轻量首选 256 帧。

1 帧移位在分数上最优，3 帧移位在连续性上更优，最终以 128-SW256-3-1 作为负延迟轻量版，以 128-SW512-1-1 作为低延迟版，以 512-SW512-1-1 作为大尺寸版。窗口由 \(W\) 控制并只保留短程依赖，完整因果注意力的计算量随累积帧数增长而无法跟上帧率，滑动窗口使每帧计算量恒定。维度由 128 增至 512 时各项指标均有提升，但计算代价同步上升，需按模型名核对耗时。

### 因果代价、预热衰减与在线最优的实测权衡

评测用 mir_eval 常用口径，容差为 ±70 ms ，每首忽略前 5 秒，验证段预热分析时不忽略前 5 秒以暴露冷启动。所有分数为 3 个不同种子运行的平均，另报连续性指标 CMLt 与 AMLt（连续性指标）。实时系数 RTF（总处理时间除以音频时长的比值）计时含频谱计算与完整推理后处理，硬件为单线程 AMD Ryzen 5 7600 CPU（计时用硬件），主频 3.80 GHz ，既往工作的实时系数因硬件与评测设置不同仅供参考。本文未做人工听测，仅用客观节拍指标。

下表在 GTZAN 数据集上用离线后处理隔离因果改造本身的影响，排除因果后处理带来的额外损失，可视为后续在线变体的性能上限，比较对象为小型基线及其因果化版本。

| Model | Beat F1 | Downbeat F1 |
| --- | --- | --- |
| Beat This! small | 88.8 | 77.2 |
| - with Causal Convolutions | 88.9 | 76.9 |
| - with Causal Attention | 88.1 | 73.6 |
| - with Causal Conv. & Attn. | 87.9 | 73.4 |

表中 Beat This! 小型基线节拍 F1（精确率与召回率的调和平均）为 88.8 ，下拍 F1 为 77.2 ，全因果卷积加注意力变体节拍 F1 为 87.9 ，下拍 F1 为 73.4 。仅改因果卷积后节拍 F1 为 88.9 ，下拍 F1 为 76.9 ，几乎不掉点。仅改因果注意力后节拍 F1 为 88.1 ，下拍 F1 为 73.6 ，说明时间方向注意力丢失未来上下文是主要代价，且对更难的下拍影响更为显著。

流式预热上，全因果注意力在首段 10 秒明显最弱，第二段与第三段回升并趋平，滑动窗口版第二段后基本持平。256 帧与 512 帧大体相当，故后续轻量首选 256 帧。移位 1 帧相对未移位提升显著，移位 5 帧反而弱于未移位，F1 最优在移位与前视均为 1 帧，连续性最优在 3 帧，取移位 3 帧、前视 1 帧的负延迟轻量版为 Beat This! Live Zero ，窗口扩至 512 帧的低延迟版为 Beat This! Live ，维度扩至 512 的大版为 Beat This! Live Large 。

与在线最优的对比中，GTZAN 数据集上节拍 F1 从 BeatNet+ 模型的 80.6 提升至 Beat This! Live Large 模型的 86.7 ，下拍 F1 从 56.5 提升至 74.1 ，即使负延迟版仍超越前最优。分流派看除一个例外外各流派节拍与下拍均优于 BeatNet+ 模型，下拍在古典、爵士与雷鬼等最难类别进步尤其大。代价是因果与流式仍弱于离线小型基线，且 5 帧大前移因预测难度抵消后处理收益，未评测实时缓存复用与编译部署后的抖动，方差仅以 3 次种子平均呈现而无逐组置信区间。

### 假设边界、实时缺口与复现前提

#### 因果检验与适用边界

因果验证依赖中心帧 750 对 1,500 帧输入的梯度求和，全因果时首个大于 0 的梯度为帧 0 、最后大于 0 的梯度为帧 750 。仅因果注意力而卷积未改时最后非零延至帧 754 ，暴露卷积感受野 4 帧未来泄漏，双因果才彻底截断。该检验只用随机单例说明机制，未给出统计分布，不能外推为所有曲风与速度下的保证，变速与弱拍段落仍可能打破可提前预测的假设。

同表同列逐格核对显示，GTZAN 数据集离线后处理下 Beat This! 小模型节拍为 88.8 、下拍为 77.2 ，仅因果卷积后为 88.9 与 76.9 ，仅因果注意力后为 88.1 与 73.6 ，双因果后为 87.9 与 73.4 。因果注意力损失最大，且下拍损失远大于节拍，说明下拍更依赖长程上下文。该上限以后处理为离线方法测得，后续因果判决只会更低，不可把合并平均趋势写成逐组都成立，逐组例外须单独说明。

方法假设音乐节律规则可提前数帧预测，对变速、弱拍与非节律性段落可能失效。频谱沿用作者发布的非因果居中谱而未重算因果谱，训练数据复用增强谱与划分，缺音频的数据集无法消除 23 ms 级特征前视，只能以后处理前视抵消，实际部署需重算因果特征才能严格对齐。批量归一化在推理时换为固定逐帧线性变换而不再依赖批统计，卷积核改为因果填充裁剪后仍参与训练，该冻结边界需按模型名核对，不可混为全冻结或全微调。

流式预热也是已披露而需补清的执行过程，验证时取每首中央 30 秒并切为 3 个 10 秒段分别计分，不忽略首 5 秒以暴露上下文不足的影响。离线模型在首段已较强但仍弱于后段，全因果模型随上下文增加逐段提升，滑动窗口模型在第二段与第三段基本持平。256 帧窗口与 512 帧窗口结果接近，因而后文以更小的窗口推进，该选择兼顾每帧恒定开销与短程依赖保留。

#### 工程代价与复现说明

原文明确尚未实现真正实时系统，原理上可比实时快 10 倍至 20 倍，但逐帧低开销处理需缓存卷积与变换器中间表示并复用，理想上用编译语言实现，该工程量超出本文范围。实时系数在单线程 CPU（中央处理器）上与 BeatNet+ 模型相当，提示可行但不等于已验证直播抖动与累计延迟。滑动窗口使每帧计算量恒定，窗口由 \(W\) 控制并只保留短程依赖，完整因果注意力的计算量则随累积帧数增长而无法跟上帧率，这是选择滑动窗口的直接原因。

复现前提上，论文正文给出代码链接，本次收到的第三方记录显示该链接可达，但按归属规则第三方可达不证明作者已开源。原文称公开代码与模型权重，是否含完整训练脚本与权重下载以链接实际内容为准，系统不可直接实时运行。复现需按原文超参与数据划分重训，并用相同容差、忽略首段与多种子平均口径对比，否则跨硬件实时系数与跨划分分数不可比。所给材料未见附录，附录细节无法核对。

多因素同变时不作单项归因，窗口、维度与移位同时改变的结果不能只归于其中一项，更换比较对象须重核差值。移位模型的判决在中心时刻 \(t\) 取对称窗口 \(w\) 内比较，窗口长度为 \(2s + 1\) ，仅当中心预测超过阈值且为窗口内最大值时发射节拍，下拍则以节拍为门控并在窗内寻找高于阈值的下拍对数几率。阈值与冷却期共同决定查准与查全的平衡，过低会过早发射并使真值落入冷却期，过高则会漏检。分流派对比中除一组例外整体占优，下拍在古典、爵士与雷鬼等困难类别提升最大，未展示的表行与参数不作猜补。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为预计算频谱，每帧 128 维，帧率约每秒 50 帧，帧步长 20 ms ，短时傅里叶变换窗口 1,024 采样点，采样率 22.05 kHz ，居中谱隐含约 23 ms 特征前视，滑动窗口取 256 帧或 512 帧，变换器维度取 128 或 512 ，标签前移取 1 帧、3 帧或 5 帧，前视取 1 帧或 3 帧，负延迟版为负 17 ms ，评测容差为正负 70 ms 。
- **训练与评测数据**：训练含 4,556 首来自 15 个数据集，15% 按曲目去重划为验证集，验证取中央 30 秒再分三段 10 秒，测试为 GTZAN 数据集 993 首中去除缺标注 7 首后的剩余曲目，训练用随机 30 秒片段与作者发布的增强频谱及划分，超参沿用原始设置。
- **算力与训练耗时**：实时系数计时用单线程 AMD Ryzen 5 7600 CPU ，主频 3.80 GHz ，含频谱计算与完整推理后处理，既往工作实时系数因硬件与评测设置不同仅供参考，训练硬件原文未披露。
- **核心超参数与配置**：变换器维度 128 或 512 ，滑动窗口 256 帧或 512 帧，标签前移 1 帧、3 帧或 5 帧，前视 1 帧或 3 帧，离线后处理取 7 帧局部极大且概率大于 0.5 ，下拍吸附到最近节拍，因果阈值加冷却，移位窗大小为移位帧数两倍加一，优化器与学习率等沿用原始设置，等于阈值时的动作原文未说明。
- **推理速度与部署开销**：原理上可比实时快 10 倍至 20 倍，低延迟版延迟为 23 ms ，负延迟版为负 17 ms ，实时系数在单线程 CPU 上与 BeatNet+ 相当，实际逐帧实时实现超出本文范围，需缓存中间表示并用编译语言重写。
- **开源产物与协议状态**：论文正文给出代码链接，本次收到的第三方记录显示该链接可达，但第三方可达不证明作者已开源，原文称公开代码与模型权重，是否含完整训练脚本与权重下载以链接实际内容为准，系统不可直接实时运行。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：GTZAN 上拍点 86.7 与下拍 74.1 大幅超越 BeatNet+的 80.6 与 56.5，负延迟变体 85.9 与 72.2 仍保持领先优势明确。

- 核心优势：全因果改造经 1500 帧中第 750 帧梯度验证收窄至 0-750，滑动窗口使每帧算量恒定并以 1 帧偏移前瞻提升 F1。

- 主要短板：全因果离线上限 87.9 与 73.4 低于原始 88.8 与 77.2，冷启动首段偏弱且有一个流派任务组合被 BeatNet+反超。

- 主要短板：中心化谱图隐含约 23 ms 前瞻未消除，最终阈值与冷却帧数具体取值未披露而调参边界不清。

- 主要短板：作者明确承认尚未实现真正逐帧实时版本，卷积与 Transformer 中间表示缓存复用仍需大量工程实现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
