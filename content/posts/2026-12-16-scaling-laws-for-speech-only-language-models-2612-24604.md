---
title: "Scaling Laws for Speech-Only Language Models"
date: 2026-12-16
draft: false
tags: [语音合成, 语音属性识别, 统计分析, 自回归模型]
categories: [论文速递]
description: "统一码流使单个预测目标兼顾说什么与怎么说，验证损失可预测核心语言与声学能力，最优分配明显偏向容量并外推至 7B 误差在 0.25% 内，但同语料文本模型仍领先约 17.7 个百分点。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24604"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "纯语音语言模型的缩放规律与跨模态差距"
paper_digest_original_title: "Scaling Laws for Speech-Only Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24604v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24604v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24604v1.pdf"
paper_digest_version_manifest_sha256: "582add88ada7537b4b69bc67a2a07f3b929a4f584181fe06e4f7ba772f2563c7"
paper_digest_primary_task: "语音合成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"}]
paper_digest_primary_method: "统计分析"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "统一码流使单个预测目标兼顾说什么与怎么说，验证损失可预测核心语言与声学能力，最优分配明显偏向容量并外推至 7B 误差在 0.25% 内，但同语料文本模型仍领先约 17.7 个百分点。"
paper_digest_reader_sections: [{"heading":"说什么与怎么说为何难以用一个目标建模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结编解码与可训练变换器构成的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒语音的张量流、加权损失与推理路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"等计算量扫描揭示的容量偏向分配","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"验证损失能预测什么与基线对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"外推精度与同语料文本模型的语言差距","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Adel Moumen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Eeshan Gunesh Dhekane"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dan Busbridge"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tatiana Likhomanenko"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zakaria Aldeneh"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jie Chi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maureen de Seyssel"}]
paper_digest_abstract_sha256: "77e10baeaa11dd822e3932088a5eb05438dd1bf6159d030d6ade5cfed5ace94b"
paper_digest_sidecars: {"citation.bib":{"sha256":"d655ba93a6cf53ee72b720876ddf3f59140b993accb0da861c71fb273ea4decf","url":"/audio-research-portal/client/papers/2026-12-16/2612-24604/citation.bib"},"citation.json":{"sha256":"d3e24d8123d4d20ab9601e4c11cec553e9597f8548dd310056b612fb3ddbe3d1","url":"/audio-research-portal/client/papers/2026-12-16/2612-24604/citation.json"},"citation.ris":{"sha256":"112dc3b05c929b50bed0cc329017bd33eaa47479625005647ee7f8f6a16eda3a","url":"/audio-research-portal/client/papers/2026-12-16/2612-24604/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ca7d81dde7322a26931adae561c1afe9f4c9ce15bde06494a697e7dada6cd74d","url":"/audio-research-portal/client/papers/2026-12-16/2612-24604/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b01e6a6dc8980d026558d3605f63fac80d42fa5484eb049fa0c6e6377afa39aa"
paper_digest_api_reader_plan_sha256: "d2458cc2c0f41445eca756b7864ffa726034cf9c4c6ceb9d1cf98537a78aeaf4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1fde9f493138265119b4dbc26eeed6b24b48a5e540c14d8b3161bbc984c0e80e"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e8a2ace3e5132cd3da3cba233f38414e80484ae8d04542b8db1053004035a254"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b2b377ca606b661f9d522fbd37697faa5f192a01b5006cd1dd56392ff3da6c71"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "78844d01898d716e1b24f3230c69de04dac7dbeccb99603fb017e74c2570995f"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 纯语音语言模型的缩放规律与跨模态差距

> 英文题目：*[Scaling Laws for Speech-Only Language Models](https://arxiv.org/abs/2612.24604v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Adel Moumen：机构信息未能从 arXiv PDF 文本可靠映射
- Eeshan Gunesh Dhekane：机构信息未能从 arXiv PDF 文本可靠映射
- Dan Busbridge：机构信息未能从 arXiv PDF 文本可靠映射
- Tatiana Likhomanenko：机构信息未能从 arXiv PDF 文本可靠映射
- Zakaria Aldeneh：机构信息未能从 arXiv PDF 文本可靠映射
- Jie Chi：机构信息未能从 arXiv PDF 文本可靠映射
- Maureen de Seyssel：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 统一语音词元器把说什么、如何说、谁在说以及房间与背景信息压缩到同一离散序列，单个下一词元目标必须同时建模从局部声学到长程语言的多尺度抽象。文本大模型的容量与数据幂律能否迁移并不清楚，因为验证损失下降可能仅来自更精细的局部声学预测，而词汇、句法、常识、韵律与说话人一致性并未改善。既有工作或只用音素单元，或引入文本监督或交错文本，或改用连续扩散，无法在同一语料下隔离模态与数据组成差异，也缺乏可外推的容量与数据分工。

**核心思路与方法架构：** 本文固定词元器与主干架构，仅从零训练解码器语言模型并用 IsoFLOP 扫描拟合容量与数据的耦合幂律。冻结的 Mimi 把波形下采样至 12.5 Hz，经残差向量量化得到每帧 Q 为 8 路、词表 K 为 2048 项的离散符号，首码本蒸馏 WavLM 音素特征而残差码本编码音色与声学细节。延迟码本模式将码本 q 前移 q-1 步，每步输入为上一步 8 路嵌入之和，同一主干经 8 个独立输出头预测下一帧各流符号。训练目标为加权平均交叉熵，主文取 w1 为 10 而 w2 至 w8 为 1，推理时首码本温度为 0.8 而残差为 0.6。超参数经 µP 与 CompleteP 从 4 层 40M 参数代理零样本迁移，代理训练 10k 步约 5B 词元，选中基学习率 0.5、基权重衰减 6×10^-3、β2 为 0.95，原样用于各规模。

**关键实验与核心代价：** 在 LibriHeavy test-clean-large 验证损失上，7 个小算力拟合的耦合幂律在留出 3×10^20 FLOPs 上达到 0.307% 平均相对误差，训练拟合误差为 0.163%，而 1B 至 7B 计算最优模型在约 1.5×10^21 FLOPs 外推上达到 0.251% 平均相对误差，优于原文引用的连续扩散口语模型 0.49% 训练与 0.80% 测试误差。拟合表明计算最优分配随总算力向更大参数量与更多数据共同外推，原文以该拟合指导 1B 至 7B 计算最优模型的训练与留出验证。在同一 Kokoro af heart 重合成刺激的表 1 中，从零训练模型在 sSC 为 54.9% 高于 Flow-SLM 的 51.1–51.8%，在 SALMon 为 70.4% 高于 Flow-SLM 的 67.2–67.8%，但在 sWUGGY 为 67.3% 低于 Flow-SLM 的 69.9–70.7%，在 SALMon 仍低于报告为 73.4% 的对照。首码本权重消融中 w1 为 10 时语言平均为 60.78% 而 w1 为 1 时为 54.61%，一致性平均为 74.26% 而 w1 为 1 时为 77.86%，总体平均为 61.96% 而 w1 为 1 时为 60.21%。全部听感结论依赖弗雷歇音频距离（Fréchet Audio Distance，FAD ↓）、DNSMOS ↑、NISQA ↑ 与 AudioBox ↑，原文未提供人工主观平均意见分（MOS ↑）听测，ARC-Easy 等四选常识任务停留在 25% 随机附近构成未改善的负结果。

**适用边界与深读导览：** 结论成立前提是从零训练、固定 Mimi 与解码器主干、在 7M 小时英语对话语音上无文本监督预训练，并以 LibriHeavy 与域内对话验证损失为代理目标。未覆盖其他词元器、其他架构、其他语言与数据分布、针对性后训练与实时交互部署，自动指标改善不等同于人工感知的自然度与事实可靠性。语料匹配的文本对比控制了语料组成，但词元粒度、有效语言上下文与语音变异差异仍然存在，效率差距的模态权衡解释为假设。建议深读时紧扣验证损失何时能代理语言与说话人声学质量、何时在韵律敏感与知识问答上失效，以及容量饥渴分配与文本对比效率差距是测量结论还是模态权衡假设。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/hexgrad/> → <https://huggingface.co/hexgrad> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/microsoft/wavlm-base-plus-sv> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说什么与怎么说为何难以用一个目标建模

语音同时承载语言内容、副语言线索、说话人特质与环境声学。同一句话在不同语调、停顿与混响下可能传达不同意图，播客延续若漂移说话人或房间感，即使词句合理仍显不自然。统一码流将音素结构与声学细节压入同一离散序列，使纯语音语言模型只能依靠下一个词元预测同时学习局部声学与长程语言结构。与只处理词法内容的文本模型不同，语音模型必须在同一容量与计算中分配资源，给扩展规律带来根本不确定性。

#### 统一码流把多层信息压入同一损失

主流路线各有取舍。早期离散单元主要保留音素，丢弃韵律与说话人信息，后续靠声码器补回声学实现。两阶段级联分别建模音素与声学，多通道对话建模增加复杂度。统一码流以残差向量量化把第一码本蒸馏为音素、其余码本编码嗓音与细节，用延迟模式一次预测多码流。Mimi 在 12.5 Hz 帧率下提供 31 个残差码本，每个码本含 2048 表项，本研究保留前 8 个码本并将首码本权重设为 10 ，其余权重设为 1 ，从而在同一验证损失中纠缠语言判别与声学连续性。

损失下降的含义并不自明。更精细的局部信号预测即可降低交叉熵，而语言或说话人连贯未必改善。延迟模式将第 \(q\) 个码本后移 \(q-1\) 步，使当前帧预测同时看到过去帧与同帧更粗码本。每一步对上一帧多码流嵌入求和后输入主干，并以 8 个线性头分别预测各码流。冻结的语音码流器与波形解码器只负责编码与重建，不参与梯度更新，全部学习压力落在变换器主干与输入输出头上。因此必须先检验验证损失能否同步预测音素、词汇、句法、常识推理、说话人一致、声学连续与感知质量，再谈扩展规律。

#### 三个待验证问题与等计算量安排

由此引出三个待验证问题。第一，验证损失能否可靠预测音素、词汇、句法、常识推理、说话人一致、声学连续与感知质量，还是只在部分维度有效，需区分单调改善、早期饱和与长期停滞 3 种形态。第二，损失随容量 \(N\) 与数据 \(D\) 如何变化，最优分配是否偏向容量或数据，是否呈现容量偏向且随计算越发节省数据。第三，与同一会话语料转写的文本模型相比，语音模型在纯语言任务上的差距源于数据构成差异还是模态本身的代价，需要转写匹配的对照才能判断。

本文以等计算量方法系统回答。固定 Mimi 码流与变换器主干，在 7,000,000 小时英语会话语音上从零训练约 50 种参数与词元组合，覆盖 40M 至 3B 参数与 8 档计算预算。预算从 \(1.8\times10^{18}\) 到 \(3\times10^{20}\) 次浮点运算，对应数据量为 3.5B 至 20.3B 词元。每种组合运行 3 个随机种子，共超过 150 次训练。计算估计包含主干矩阵乘法、输出投影与因果注意力开销，保证不同分配之间可比。

超参数经由 40M 参数小规模代理零样本迁移，宽度与深度分别沿用相应迁移原则，保持最优学习率、权重衰减与 \(\beta_{2}\) 跨规模稳定，避免逐规模调参引入偏差。训练采用 2,048 帧步上下文，每步 524,288 词元且不重复数据。验证以 LibriHeavy test-clean-large 为主，并在 test-other-large 与域内会话留存集上复核趋势，以 33 项似然与续写指标检验相关性，为后续拟合与外推奠定基础。

在执行层面，似然判别与开放续写分工互补。似然任务沿用训练码本权重对候选排序，覆盖词汇句法、情感一致与声学一致等对照。续写评估取 2,000 条验证语音，每条以 3 秒提示生成后续音频，再经冻结波形解码器重建波形。首码本采样温度设为 0.8 ，其余码本设为 0.6 ，并以真实后续作为参照计算相似与质量指标。同一会话语料的转写同时用于从零训练文本模型，以控制语料构成差异，使后续语音与文本比较聚焦模态本身的代价，从而在验证损失之外检验生成连贯与保真。

### 冻结编解码与可训练变换器构成的完整链路

为隔离规模效应，全文固定同一码流与主干，仅改变深度与宽度。下表列出外推阶段 1B 至 7B 计算最优模型的层数、宽度、头数、主干参数量与含嵌入输出头的总量，是后文分配与外推的锚点，表中总量包含全部 8 路码本嵌入表与非绑定输出头及词表填充。主干定义为不含嵌入与输出头的 12 倍层数乘宽度平方，用于全部拟合。

| Model | Layers (L) | Width (d) | Heads (H) | Backbone (N) | Total |
| --- | --- | --- | --- | --- | --- |
| 1B | 28 | 1792 | 14 | 1.079B | 1.139B |
| 3B | 40 | 2560 | 20 | 3.146B | 3.231B |
| 5B | 46 | 2944 | 23 | 4.784B | 4.882B |
| 7B | 52 | 3328 | 26 | 6.911B | 7.022B |

对比可见主干与总量差值来自 8 路码本嵌入表与非绑定输出头。1B 模型以 28 层与 1792 宽度得到 1.079B 主干与 1.139B 总量，7B 模型以 52 层与 3328 宽度达到 6.911B 主干与 7.022B 总量，头维度始终保持 128 ，宽度随层数按 \(d\) 等于 64 倍层数线性扩展，中间 3B 与 5B 亦严格遵循该规则。

为控制语料构成，作者另训 6 个文本模型，沿用同一稠密解码器主干，仅把 8 路延迟音频流替换为单个子词嵌入与语言建模输出头。下表列出层数、宽度、头数、主干、词元、更新步数与计算量，词元参数比 \(D/N\) 约为 15.13 ，是后文跨模态比较的公平前提。

| Layers (L) | Width (d) | Heads (H) | Backbone (N) | Tokens (D) | Updates | Compute (C) |
| --- | --- | --- | --- | --- | --- | --- |
| 12 | 768 | 6 | 84.93M | 1.29B | 2,451 | 1.7 × 1018 |
| 16 | 1024 | 8 | 201.33M | 3.05B | 5,810 | 7.1 × 1018 |
| 20 | 1280 | 10 | 393.22M | 5.95B | 11,348 | 2.3 × 1019 |
| 24 | 1536 | 12 | 679.48M | 10.28B | 19,608 | 6.1 × 1019 |
| 28 | 1792 | 14 | 1.079B | 16.33B | 31,138 | 1.4 × 1020 |
| 32 | 2048 | 16 | 1.611B | 24.37B | 46,480 | 3.0 × 1020 |

两表共同界定公平性。语音侧训练数据为 7,000,000 小时英语会话语音，转写文本训练文本侧模型，验证分别用 LibriHeavy 与域内留存转写。优化沿用 AdamW 与余弦衰减，1,000 步线性预热至零，每步 524,288 个词元且不重复数据，线性层用 FP8 精度、其余操作用 FP32 精度，上下文为 2,048 帧步。首码本权重取 \(w_{1}\) 等于 10 ，其余 \(w_{2,...,8}\) 等于 1 ，超参经零样本迁移避免每规模调参偏差。

### 1 秒语音的张量流、加权损失与推理路径

以 1 秒会话语音为贯穿例子。设输入为 1 秒波形，经 Mimi 以 12.5 Hz 下采样得到约 12 至 13 帧，每帧含 \(Q\) 等于 8 个离散词元，形状为帧数乘 8 。第一路码本经蒸馏承载音素结构，其余 7 路承载嗓音与声学细节，每路词表为 2048 项。语音编码器与波形解码器在全程冻结，仅变换器语言模型参与训练，原文未披露输入采样率与比特率，帧率、码本数与词表为唯一明确的信号规格。

#### 1 秒语音如何变成多码本帧序列

延迟模式将第 \(q\) 路偏移 \(q-1\) 步，偏移量取 0 至 7 ，使当前帧第 \(q\) 个词元同时看到过去帧与当前帧更粗码本。单步执行过程为先将上一时刻 8 路嵌入相加作为变换器输入，再经 8 个独立输出头分别预测下一时刻各路词元，保持每帧一步的自回归节奏。上下文长度为 2,048 帧步，每步处理 524,288 个词元且数据不重复，线性层用 FP8 精度，其余运算用 FP32 精度，全部更新只作用于主干与输入输出头。

按原文验算一步可确认参数量定义。非嵌入主干满足 \(N\) 等于 12 倍层数乘宽度平方。以 1B 模型为例，\(L\) 等于 28 ，\(d\) 等于 1792 ，则 \(N\) 等于 12 乘 28 乘 1792 的平方，1792 的平方为 3,211,264 ，乘 28 得 89,915,392 ，再乘 12 得 1,078,984,704 ，约 1.079B ，与表中主干一致。这里 \(L\) 为层数，\(d\) 为宽度，\(N\) 为容量计数，去向是容量项，\(D\) 为训练词元总数，去向是数据项，\(C\) 为训练 FLOPs ，去向是预算约束。

#### 参数量定义与损失权衡

损失直觉在于加权平衡语言与声学。训练最小化 \(L\) 等于权重和归一后的 \(w_{q}\) 乘 \(l_{q}\) 之和，其中 \(l_{q}\) 为第 \(q\) 路平均交叉熵，\(w_{q}\) 为标量权重，\(E\) 为不可约熵。主文取 \(w_{1}\) 等于 10 ，其余 7 路取 1 ，提高首码本权重使梯度更关注音素判别，调低则更偏向残差声学。冻结的编码器与解码器不接收梯度，全部梯度只更新变换器主干与 8 路输入输出头，评测似然沿用相同训练权重。

区分训练走向与生成走向可避免混淆。训练为从左至右的教师强制，条件为过去帧与同帧粗码本，目标为下一时刻各路词元。推理为逐步前向采样，用已生成帧作为下一步条件，波形由冻结解码器重建，不回传梯度，不做反向扩散或检索增强，融合仅指嵌入相加与多头联合预测。续写以 3 秒提示生成后续音频，首码本温度为 0.8 ，其余码本温度为 0.6 ，核采样 \(p\) 等于 0.95 。

区分各组分母与合并分母同样重要。SALMon 指标先在一致性与对齐子任务内取平均，再跨任务平均，表注明确 SALMon 为一致性与对齐子任务的平均。不同分组分母不同，不可将单项分数直接与总平均比较，比较时须固定同一分组口径。相关性采用对验证损失的斯皮尔曼 \(\rho\) ，负 \(\rho\) 在 \(\uparrow\) 指标与正 \(\rho\) 在 \(\downarrow\) 指标均表示损失下降带来提升。3 种子均值用于拟合，拟合目标为对数残差，附录以均匀权重与仅首码本损失复核，差异极小。

### 等计算量扫描揭示的容量偏向分配

为找到每档计算的最优点，作者在 8 档计算预算下扫描参数量与数据量的组合，预算为 \(1.8\times10^{18}\) 至 \(3\times10^{20}\) FLOPs ，覆盖 3.5B 至 20.3B 词元，计算包含主干、输出投影与因果注意力代价。每种组合运行 3 个种子，取种子均值拟合，观察验证损失随两者的 U 形变化，并用参数定律拟合最优比率随计算的变化。下图展示三组关系，是理解容量偏向的关键证据。

![原论文 Figure 2：IsoFLOP analysis for spoken LMs.](/audio-research-portal/images/papers/2612.24604/figure-2-d3718826464213d2.png)

*论文图 2：等计算量下损失随参数量与数据量的 U 形曲线及最优词元参数比外推（原论文 Figure 2）。*

子图（a）以参数量 \(N\) 为横轴对数刻度，纵轴为验证损失，不同颜色曲线对应 8 档计算，每条呈 U 形，实心菱形标出预测最优点，空心菱形为留出的最高预算。子图（b）以训练词元 \(D\) 为横轴呈现对称 U 形，横轴为 1B 至 60B 量级。子图（c）以计算量 \(C\) 为横轴对数刻度，纵轴为最优词元参数比 \((D/N)^{*}\) 对数刻度，黑色实线为拟合，虚线为外推，标注斜率为 \(C\) 的负 0.373 次方，随计算增大稳定下降，表明更大计算应把更多预算给容量而非数据。下表给出两种参数形式的拟合系数与拟合质量，是判断外推可信度的直接依据。

| Weighting | E | A | Coefficients α | β | k | R2 | Fit quality MREtrain | MREtest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Skaling (Videau et al., 2026) |  |  |  |  |  |  |  |  |
| w1 = 10 (CW10) | 2.312 | 915.31 | 0.3507 | 0.7923 | 0.3176 | 0.9972 | 0.163% | 0.307% |
| Chinchilla (Hoffmann et al., 2022) |  |  |  |  |  |  |  |  |
| w1 = 10 (CW10) | 2.8604 | 22.51 | 0.2077 | 0.5325 | 1 | 0.9872 | 0.349% | 0.529% |

Skaling 形式取 \(E\) 等于 2.312 ，\(A\) 等于 915.31 ，\(\alpha\) 等于 0.3507 ，\(B\) 等于 3.156 × 10⁷ ，\(\beta\) 等于 0.7923 ，\(k\) 等于 0.3176 ，\(R^{2}\) 等于 0.9972 ，训练与留出平均相对误差分别为 0.163% 与 0.307% ，明显优于加性形式的 0.349% 与 0.529% 。由此解得 \(N^{*}\) 正比于 \(C\) 的 0.70 次方，\(D^{*}\) 正比于 \(C\) 的 0.34 次方，10 倍计算对应参数扩大约 5.0 倍、词元扩大约 2.2 倍，与文本模型近乎均分的分配形成对照。下图检验该前沿的外推精度，覆盖约 \(1.5\times10^{21}\) FLOPs 。

![原论文 Figure 4：Predictive accuracy and out-of-sample extrapolation of Equation 2 (w1 = 10).](/audio-research-portal/images/papers/2612.24604/figure-4-64edd944b185c1db.png)

*论文图 4：缩放定律预测与观测损失的一致性及最优损失前沿外推至 7B（原论文 Figure 4）。*

子图（a）上方面板横轴为观测验证损失，纵轴为预测验证损失，拟合点、留出空心点与 1B 至 7B 菱形点均落在正负 1% 带内，下方面板相对误差在负 0.5% 至正 0.5% 间波动。子图（b）横轴为训练计算 \(C\) 对数刻度，纵轴为验证损失，实线为拟合前沿，虚线为外推至约 \(1.5\times10^{21}\) FLOPs ，1B 菱形落在约 \(1.0\times10^{20}\) FLOPs ，3B 、 5B 与 7B 依次落在更高计算的虚线附近，平均相对误差为 0.251% ，正文称在 0.25% 误差内预测损失。

### 验证损失能预测什么与基线对照

评测覆盖词汇、句法、故事常识、多说话人变体、音素分布、转录困惑度、语义相似、韵律边界、情感一致与对齐、说话人一致、房间与背景一致、分布距离与神经代理质量。所有似然任务以长度归一化对数似然打分，延续任务以 2,000 条 LibriHeavy 语料的 3 秒提示生成，延续转录用 Whisper large-v3-turbo ，语义相似用 all-MiniLM-L6-v2 ，说话人相似用 wavlm-base-plus-sv 。下图以验证损失为横轴展示 12 项代表性趋势，横轴自左至右损失自 3.6 降至 3.2 ，颜色自紫至黄绿对应计算自低至高。

![原论文 Figure 1：Evaluation metrics versus LibriHeavy test-clean-large validation loss across (a) linguistic and…](/audio-research-portal/images/papers/2612.24604/figure-1-0c121a1997457f0d.png)

*论文图 1：验证损失下降时语言、说话人与声学指标的变化，含线性拟合与人类参考（原论文 Figure 1）。*

子图（a）中 sBLiMP 的 \(\rho\) 等于负 0.98 ，sTopicCloze 的 \(\rho\) 等于负 0.85 ，sStoryCloze 的 \(\rho\) 等于负 0.41 ，音素散度 \(\rho\) 等于正 0.88 ，语义余弦 \(\rho\) 等于负 0.92 ，均随损失下降改善。子图（b）中说话人余弦 \(\rho\) 等于负 0.77 ，逼近 0.935 的真实参考，房间一致性 \(\rho\) 等于负 0.95 ，AudioBox 三项和 \(\rho\) 等于负 0.97 。例外是 ProsAudit 词汇 \(\rho\) 等于正 0.93 ，在 \(1.8\times10^{18}\) FLOPs 已达 77.5% 超过 60.38% 人类准确率后微降至 74.0% 。子图（b）第 3 个 SALMon 情感对齐子图纵轴约为 46% 至 50% ，\(\rho\) 等于负 0.74 ，拟合线随验证损失降低向上，右侧模型点约为 48% 至 49% ，仍接近 50% 机会水平，远低于 93.3% 的人类参考。说话人任务解释谁在何时说话，比较单人贯穿与中途切换为另一人的偏好，性别一致区分标注性别内与跨性别切换，延续相似度比较 3 秒提示与后续至多 5 秒浊音段的嵌入余弦。

为确认配方竞争力，作者用同一 Kokoro af heart 语音重合成 sBLiMP 、 sSC 、 sTC 与问答选项，使统一码流敏感的声学伪影在基线间一致。下表展示展示行中语音文本模型、文本初始化语音模型与流式模型的准确率，机会水平为 50% ，SALMon 为一致性与对齐子任务的平均。

| Model | N | D | sBLiMP | sWUGGY | sSC | sTC | SALMon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Speech–text LMs |  |  |  |  |  |  |  |
| Spirit LM Base (Nguyen et al., 2025) | 7B | ∼175B | 58.5 | 66.8 | 61.0 | 82.9 | 56.7 |
| Spirit LM Expressive (Nguyen et al., 2025) | 7B | ∼175B | 54.6 | 64.7 | 56.9 | 75.4 | 65.7 |
| Text-initialised spoken LMs |  |  |  |  |  |  |  |
| Llama-Mimi-8B (Sugiura et al., 2025) | 8B | ∼26.2B | 58.0 | 67.7 | 50.7 | 67.6 | 73.4 |
| Flow-SLM-1B (Chou et al., 2025) | 1B | ∼2B | 60.1 | 69.9 | 51.1 | 68.2 | 67.8 |
| Flow-SLM-1B-Ext (Chou et al., 2025) | 1B | ∼2.9B | 61.3 | 70.7 | 51.8 | 70.9 | 67.2 |

逐组比较可见，展示行中 Flow-SLM-1B-Ext 在 sBLiMP 取得 61.3% ，在 sWUGGY 取得 70.7% ，在 sTC 取得 70.9% ，均高于 Llama-Mimi-8B 的 58.0% 、 67.7% 与 67.6% 。Llama-Mimi-8B 在 SALMon 取得 73.4% ，高于 Flow-SLM 的 67.8% 与 67.2% 。Spirit LM Base 在 sSC 取得 61.0% ，在 sTC 取得 82.9% ，高于展示行中其他模型在该两列的数值，反映交错文本监督在故事与话题任务的直接增益。原文完整 Table 1（本精简表未列出）另含等计算最优与 1B 至 7B 外推行，其 sBLiMP 从 59.0% 升至 62.7% ，sTC 从 69.7% 升至 72.8% ，SALMon 从 69.7% 升至 71.7% ，需结合正文看完整增益。

### 外推精度与同语料文本模型的语言差距

跨模态比较固定语料构成，文本模型直接吃转写，语音模型吃同一会话的音频码流，差异仅在模态与切分粒度。下图以训练计算 \(C\) 为横轴对数刻度，纵轴为准确率，橙色菱形为文本，蓝色圆点为语音，各配幂律拟合与 \(\rho\) ，是判断效率差距的核心证据。文本侧 6 模型自 \(1.7\times10^{18}\) 至 \(3.0\times10^{20}\) FLOPs ，语音侧为计算最优系列，两者均用长度归一化似然，机会水平在二选一为 50% ，四选一为 25% ，等于机会即无判别。

![原论文 Figure 3：Linguistic accuracy versus compute C for corpus-matched text LMs (diamonds) and compute-optimal…](/audio-research-portal/images/papers/2612.24604/figure-3-f4d203b30a35cc31.png)

*论文图 3：同语料文本与语音模型语言准确率随计算的变化及幂律拟合（原论文 Figure 3）。*

子图（a）sBLiMP 中文本拟合为 \(A\) 等于 46.2 乘 \(C\) 的 0.011 次方，语音为 23.3 乘 \(C\) 的 0.020 次方，文本始终高约 20 个百分点。子图（b）故事因果中文本斜率 0.039 而语音仅 0.002 ，\(\rho\) 等于正 0.25 ，几乎持平。子图（c）话题延续中文本斜率 0.023 而语音 0.012 ，需约 83 倍计算追赶 10 倍文本增益。子图（d）ARC-Easy 中文本从 31.4% 升至 41.6% ，语音在 26% 至 27% 围绕 25% 机会水平波动，斜率为负 0.008 。下表给出全部幂律指数与拟合优度，是量化相对效率的依据。

| Model | Training data | sBLiMP γ | sBLiMP R2 | sTC γ | sTC R2 | sSC γ | sSC R2 | ARC-Easy γ | ARC-Easy R2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Text LMs |  |  |  |  |  |  |  |  |  |
| Pythia (Cuervo & Marxer, 2024) | The Pile | 0.066 | 0.97 | 0.039 | 0.96 | 0.046 | 0.98 | — | — |
| Ours | Conversational | 0.011 | 0.69 | 0.023 | 0.91 | 0.039 | 0.99 | 0.059 | 0.96 |
| Spoken LMs |  |  |  |  |  |  |  |  |  |
| HuBERT units (Cuervo & Marxer, 2024) | Mix + TTS | 0.021 | 0.99 | 0.025 | 0.99 | 0.017 | 0.97 | — | — |
| Unified tokens (ours) | Conversational | 0.020 | 0.98 | 0.012 | 0.78 | 0.002 | 0.11 | −0.008 | 0.75 |

表中会话文本在 sBLiMP 的 \(\gamma\) 等于 0.011 ，\(R^{2}\) 等于 0.69 ，sTC 的 \(\gamma\) 等于 0.023 ，sSC 的 \(\gamma\) 等于 0.039 ，ARC-Easy 的 \(\gamma\) 等于 0.059 。统一码流语音对应为 0.020 、 0.012 、 0.002 与负 0.008 ，sSC 的 \(R^{2}\) 仅 0.11 ，ARC-Easy 为 0.75 但斜率为负。先前 Pile 文本与混合 HuBERT 语音的斜率更高，但因语料不同不可比，凸显同语料对照的必要。\(3\times10^{20}\) FLOPs 语音模型跨越词数约当 9B 文本词元，仍落后于 \(1.7\times10^{18}\) FLOPs 的 85M 文本模型，说明差距超出每词 3 倍帧率的密度差异。语音需 104 倍以上计算才能在 \(3\times10^{20}\) FLOPs 之外弥合 sBLiMP 约 20 个百分点的差距，作者将其归因于容量在语言、韵律、说话人与声学间的分配权衡，仍属假设。

### 假设边界、未验证条件与复现前提

结论严格限定于给定设置。全部规律基于 Mimi 统一码流、固定稠密解码器主干与英语会话语音，未验证其他码流、其他架构、其他语种与数据分布。首码本权重固定为 10 的结论来自三规模平均，改变权重会同时移动语言与一致性，附录外的权重组合原文未展开。训练上下文固定为 2,048 帧步，每步 524,288 词元且不重复数据，超出该配方的行为不在验证范围内。

#### 适用边界与未验证事项

验证损失在三验证集上趋势一致，包括 LibriHeavy test-clean-large、test-other-large 与域内会话留存集，相关性差异在极小范围内。但人类感知质量未做听测，DNSMOS、NISQA 与 AudioBox 均为神经代理分数，不等同于人工听感。生成评测统一采用 3 秒提示与固定温度采样，首码本温度为 0.8 ，其余码本温度为 0.6 ，续写只在提示之后评分，波形经由冻结解码器重建。改变提示长度、采样温度或转写工具可能移动绝对分数，但原文未提供此类敏感性分析。

跨模态差距的解释亦有边界。转写匹配控制了语料构成，文本与语音模型共享同一会话来源与主干形态，但切分粒度、有效语言上下文与语音可变性依然存在，效率差距刻画的是本设置的实测现象。文本以子词直接承载词法，语音则需同时保留韵律、说话人与环境，容量分配方式不同。模态权衡即文本剥离声学变异而语音需分配容量给多层信息的说法，正文明确为假设而非证实，不应视为已定论的因果解释。

为得到可比对照，文本模型在同一会话语料转写上从零训练，共 6 个规模，容量从 84.93M 至 1.61B 参数，词元量按约 15.13 倍容量配比，上下文为 2,048 个子词。两类模型共享稠密解码器主干形态与迁移原则，文本侧以单一子词嵌入与输出头替代 8 路音频码流。评测采用对应书面基准的长度归一化似然，保证任务形式一致。即使如此，语音帧率与子词速率不同，有效语言跨度仍不一致，因此差距不能简单归因于词元密度。

#### 跨模态差距与工程选型含义

工程选型需看清代价。容量偏向意味着同等计算下应优先扩大参数而非一味增加数据，10 倍计算对应参数约 5.0 倍、词元约 2.2 倍，最优词元参数比随计算持续下降。7B 外推虽在 0.251% 误差内命中损失，但句法在 5B 达 62.7% 后持平，故事因果在 3B 达 55.4% 后波动，背景对齐长期徘徊在约 53% 至 54% 附近，情感对齐则在约 46% 至 49% 之间，均接近 50% 机会水平。世界知识四选一与跨层语义声学对齐在当前无筛选预训练下几乎不随损失改善，是否需后训练才能解锁原文未验证。

复现前提区分三件事。代码是否公开、权重是否提供下载、系统是否可直接运行需分别确认，所给材料未见作者资源可用声明，三个链接均为第三方提及，不证明作者已公开。训练需 7,000,000 小时许可与公开会话语音、LibriHeavy 划分、约 50 种配置乘 3 种子的计算量，以及 FP8 与 FP32 混合精度、2,048 帧步与 524,288 词元步长的完整配方。部署时冻结码流与解码器仅重建波形，流式能力来自 Mimi 设计，原文未披露延迟、未来帧依赖、RTF 与显存，不可据此估计实时性。缺失采样率、总耗时与硬件型号时勿按惯例补充，应以原文未披露记之。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Mimi 码流帧率为 12.5 Hz ，保留 8 路码本，每级词表 2,048 项，首码本权重为 10 ，其余权重为 1 ，上下文为 2,048 帧步，延续采样首码本温度为 0.8 ，其余为 0.6 ，核采样 p 为 0.95 ，输入采样率与比特率原文未披露
- **训练与评测数据**：训练为 7,000,000 小时英语会话语音，转写训练同语料文本模型，验证以 LibriHeavy test-clean-large 为主，test-other-large 与域内会话留存集复核，延续用 2,000 条 3 秒提示
- **算力与训练耗时**：原文未披露具体硬件型号与数量，仅说明约 50 种配置乘 3 个种子共超过 150 次训练，线性层用 FP8 精度，其余用 FP32 精度
- **核心超参数与配置**：AdamW 优化，余弦衰减，1,000 步线性预热至零，每步 524,288 个词元且不重复，上下文 2,048 帧步，宽度与深度经零样本迁移，基础学习率为 0.5 ，权重衰减为 0.006 ，beta2 为 0.95 ，首码本权重为 10
- **推理速度与部署开销**：原文未披露 RTF 、延迟、吞吐与显存，仅披露自回归分步生成，首码本温度为 0.8 ，其余为 0.6 ，核采样 p 为 0.95 ，3 秒提示生成后续至多 5 秒浊音段参与说话人相似度
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态，所给材料未见可运行仓库说明，三个链接为第三方提及，不证明作者已公开
- **附录与补充材料要点**：所给材料包含附录 B 至 L ，给出 1B 至 7B 层宽头配置、文本模型 6 档配置、两种参数形式的系数、33 项指标在三验证集与两种权重下的相关及 7B 外推续写全量指标

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24604v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：7 组小算力拟合耦合幂律在留出 3×10^20 FLOPs 上 MRE 仅 0.307% 训练误差 0.163%，1B-7B 外推至 1.5×10^21 FLOPs 上 MRE 0.251% 优于连续扩散基线 0.49% 训练与 0.80% 测试误差且 R2 达 0.9972。

- 核心优势：同一 Kokoro 重合成刺激下从零 5B 在 sBLiMP 达 62.7% 超 Flow-SLM-Ext 的 61.3%，7B 在 sTC 达 72.8% 超 70.9%，sSC 54.9% 超 51.8% 与 SALMon 70.4% 超 67.2% 验证冷启动竞争力。

- 主要短板：主指标存在明确未胜出项：7B 在 sWUGGY 为 68.7% 低于 Flow-SLM-Ext 的 70.7%，SALMon 为 71.7% 低于 Llama-Mimi-8B 的 73.4%，且 sBLiMP 与 sSC 峰值不在 7B 呈规模内非单调。

- 主要短板：全部听感结论仅依赖 FAD 下降与 DNSMOS/NISQA/AudioBox 上升等自动代理指标，原文未提供人工 MOS 盲测人数与置信区间，ARC-Easy 停留 26%-27% 随机附近且背景内容对齐近 50% 随机。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
