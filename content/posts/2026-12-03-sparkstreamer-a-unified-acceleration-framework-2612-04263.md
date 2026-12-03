---
title: "SparkStreamer: A unified acceleration framework for streaming audio-visual generation"
date: 2026-12-03
draft: false
tags: [音视频生成, 模型量化, 注意力机制, 一致性模型与少步蒸馏]
categories: [论文速递]
description: "原生 33B 音视频模型需整段离线渲染且权重远超消费级显存，SparkStreamer 以七阶段冻结适配将其改为每块约 0.7 s 的因果流式生成，并在多步阶段先学约一成稀疏、在自身展开上做块级量化感知训练，在四卡 H200 上以 33.0 s 完成 20 s 展开并在四卡消费级卡上以 96.62 s 端到端完成同等展开，代价是六项音视频指标均落后于原生行且动态跟随明显受限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04263"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从离线整段到按块流式 稀疏与量化如何被训练进 33B 音视频生成"
paper_digest_original_title: "SparkStreamer: A unified acceleration framework for streaming audio-visual generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04263v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04263v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04263v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"}]
paper_digest_primary_method: "模型量化"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "原生 33B 音视频模型需整段离线渲染且权重远超消费级显存，SparkStreamer 以七阶段冻结适配将其改为每块约 0.7 s 的因果流式生成，并在多步阶段先学约一成稀疏、在自身展开上做块级量化感知训练，在四卡 H200 上以 33.0 s 完成 20 s 展开并在四卡消费级卡上以 96.62 s 端到端完成同等展开，代价是六项音视频指标均落后于原生行且动态跟随明显受限。"
paper_digest_reader_sections: [{"heading":"整段离线生成的 33B 模型在消费级显卡上面临的三重矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"七阶段流程如何把冻结的 H3 改成按块生成的音视频流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"稀疏注意力与 MXFP8 为何必须放在特定训练阶段","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从 30 步到 4 步再到混合长度的自展训练如何闭合训练与部署差距","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"质量与耗时主表显示的加速收益与音频差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"20 s 连续生成的质量漂移与未被稀疏和量化解释的开销","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与面向消费级部署的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Peking University, Melon Group","Alibaba Group"],"name":"Yuxi Liu"},{"affiliations":["Peking University, Melon Group"],"name":"Zhengyang Huang"},{"affiliations":["Peking University, Melon Group"],"name":"Haiming Sun"},{"affiliations":["Peking University, Melon Group"],"name":"Shikun Ruan"},{"affiliations":["Alibaba Group"],"name":"Tengxu Sun"},{"affiliations":["Peking University, Melon Group"],"name":"Tianle Liu"},{"affiliations":["Alibaba Group"],"name":"Baole Ai"},{"affiliations":["Alibaba Group"],"name":"Ang Wang"},{"affiliations":["Alibaba Group"],"name":"Haoyu Li"},{"affiliations":["Alibaba Group"],"name":"Jiamang Wang"},{"affiliations":["Alibaba Group"],"name":"Lin Qu"},{"affiliations":["Peking University, Melon Group"],"name":"Yixiang Cai"},{"affiliations":["Peking University, Melon Group"],"name":"Zekun Zhang"},{"affiliations":["Peking University, Melon Group"],"name":"Kun Yuan"}]
paper_digest_abstract_sha256: "a86f92fd96d0448b2677472018bac98fcd98d3df1796af462a83153bba02a3e2"
paper_digest_sidecars: {"citation.bib":{"sha256":"8c140bc3fc6b61ca865b378434a2e232a3ddf5cc1d81f5cdc44b5795cbe3972f","url":"/audio-research-portal/client/papers/2026-12-03/2612-04263/citation.bib"},"citation.json":{"sha256":"caeb3e4ec6c1ccf6e6cef48d845f900c897d144adf414aabd904e9cf8911c316","url":"/audio-research-portal/client/papers/2026-12-03/2612-04263/citation.json"},"citation.ris":{"sha256":"68515328d570fa3b2c12a0972cede859c29de5f519c9f62d5648afd59283d305","url":"/audio-research-portal/client/papers/2026-12-03/2612-04263/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"608adc5a3329df1607fc67973230f583cd65a81441051c65b4e8a480f42efabd","url":"/audio-research-portal/client/papers/2026-12-03/2612-04263/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2013c7de51711b25c12df1203916d15d755779e59f8a83b07ecbc0abf3c8e6e1"
paper_digest_api_reader_plan_sha256: "00b252f248113bd4a7ddf280ae0373db35d74b794953d874a19204bde9605810"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06fedac1d37bb7ed18a958493d8dbac8381c4e24ceb2f70bbbb342faa7051f80"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "f1fdb3727691fb2ab4abec4d02a2cad34e35cee3e904f08d75fb976e8f9ea3f8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fc8bcbd5aa94f5854953a879c0deaa26161c678fba5de7d53907da3e47fa3996"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f107927f78c5dd1c7426dc882888710924580c70fbf3340912f4391b136eafde"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从离线整段到按块流式稀疏与量化如何被训练进 33B 音视频生成

> 英文题目：*[SparkStreamer: A unified acceleration framework for streaming audio-visual generation](https://arxiv.org/abs/2612.04263v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.9/10 | 技术严谨 7.4/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.4/10 | 开源 6.0/10 | 可复现 5.6/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Yuxi Liu：Peking University, Melon Group；Alibaba Group
- Zhengyang Huang：Peking University, Melon Group
- Haiming Sun：Peking University, Melon Group
- Shikun Ruan：Peking University, Melon Group
- Tengxu Sun：Alibaba Group
- Tianle Liu：Peking University, Melon Group
- Baole Ai：Alibaba Group
- Ang Wang：Alibaba Group
- Haoyu Li：Alibaba Group
- Jiamang Wang：Alibaba Group
- Lin Qu：Alibaba Group
- Yixiang Cai：Peking University, Melon Group
- Zekun Zhang：Peking University, Melon Group
- Kun Yuan：Peking University, Melon Group

## 📌 核心摘要

**问题与瓶颈：** 现有质量最强的音视频生成器是 33B 扩散变换器 (DiT，Diffusion Transformer) MiniMax-H3，可从文本生成 1344×768 分辨率 24 fps 视频与 32 kHz 立体声音频，但以整段离线方式经 50 步精炼一次渲染全片，权重以 BF16 精度占 66 GB，装不进 32 GB 显存的 RTX 5090 消费卡，且长视频成本成比例增长，播放前须等全片渲染完成。该模型仅经文本接受松散相机指令，论文自测仅 45.8 % 片段与请求模式吻合，干净弧线几乎缺失，流式播放所需的逐块因果生成与相机轨迹跟随均未解决。已有社区方案每次只解决一侧，或压缩至单卡仍离线整段渲染，或在 H3 基座上流式却保留重权重或需 8 卡数据中心节点，而单卡流式系统多基于小模型，达不到 H3 的画面与声音质量。

**核心思路与方法架构：** 与最接近的 SolarWM 三阶段基线相比，实质增量是把加速做成训练阶段并放在可学位置，基座 33B 权重全程冻结，只训练小适配器，经 7 个阶段连续接力。单条请求从文本提示、首帧与每帧相机位姿进入，按 5 个视频隐变量约 0.7 s 切块，每块在块因果掩码下只读文本与首帧条件、至多前 5 个干净历史块与自身，音频块提前 300 ms 截断以避开编码器约 290 ms 前视泄露，位置编码在窗口内局部化使每块布局相同而单块成本恒定。历史变长处的注意力成本由路由式低秩注意力 (RoLA，Routed Low-rank Attention) 承担，视频查询只对历史做 64 token 子块级 Top 约 10 % 精确注意力并以 128 秩分支经门控补回全局摘要，前 2 块与全部音频查询保持稠密，教学发生在 30 步多步模型上而非每步起于重噪声的 4 步模型上。30 步经离散因果一致性蒸馏压至每块 4 步，教师为稠密 Stage 2 模型，学生以指数滑动平均副本为目标，随后在自身 10 块自回归输出上以自强制与分布匹配 (DMD，Distribution Matching Distillation) 训练，MXFP8 块缩放量化感知训练自此进入，300 个注意力与前馈线性层权重与激活按每 32 值一缩放取整，学习容忍自身舍入误差。Stage 6 将适配器拆为去噪器与写入器双 LoRA 并以 BF16 校正维持单次量化矩阵乘，Stage 7 以 50、75、100、145 隐变量混合长度外推至约 20 s，相机在训练片段外匀速延续，47 隐变量评分器以步长 45 滑动打分。

**关键实验与核心代价：** 在 4 卡 H200 上，20 s 共 481 帧 rollout 的 DiT 时间从原生 H3 双向 50 步的 726.9 s 降至 33.0 s，快 22.0 倍，折合 14.6 fps，端到端含解码为 34.5 s，每块约 1.14 s。在无 NVLink 的 4 卡 RTX 5090 上，Stage 5 模型以 79.98 s DiT 时间与 96.62 s 端到端完成同规格 20 s rollout，分别比同卡原生 H3 的 2,000 s 与 2,250 s 快 25.0 倍与 23.3 倍，平均每块 DiT 约 2.76 s，稳态 7 至 29 块约 2.83 s，首帧像素约 5.70 s 到达，单卡以 29.1 GiB 峰值显存完成 6.6 s 共 158 帧请求，端到端 126.7 s。质量侧在 1,015 例 HelixBench 上，发布候选 4 步模型在全部 6 项音视频指标上低于原生 H3，如 KL 散度 (越低越好 ↓) 为 1.94 高于 1.70，FAD (Fréchet 音频距离，越低越好 ↓) 为 5.43 高于 5.0，CLAP (音频文本一致性，越高越好 ↑) 为 0.26 低于 0.32，DeSync 为 0.59 高于 0.46，ImageBind 为 0.21 低于 0.28，Spatial 为 20.4 低于 22，VBench-I2V 成像质量为 0.732 高于 0.705 但动态度为 0.260 低于 0.50。32 个 held-out 场景的 20 s rollout 中，首尾各 6.6 s 窗口成像质量从 0.753 降至 0.743，Audiobox 美学产量质量 (PQ) 从 6.80 降至 6.62，运动中 rollout 从 15 个增至 23 个，无冻结或循环，1 个出现 1 s 以上静音，论文未提供人工主观 MOS 听测，仅以自动指标与 PQ 代理指标报告。消融显示稠密 BF16 基准 52.4 s 上，单加稀疏至 38.2 s，单加 MXFP8 至 47.0 s，双开至 33.0 s，稀疏后线性层占比上升使量化收益从 1.12 倍增至 1.16 倍，权重从 66 GB 降至 MXFP8 的 47.6 GB，自适应层归一化 (adaLN) 留主机后 GPU 侧为 21.6 GB。

**适用边界与深读导览：** 上述结论成立于 1344×768 分辨率 24 fps、静态相机 HelixBench 单种子与相机外推匀速延续等条件下，RTX 5090 速度测的是随机 RoLA 权重的 Stage 5 模型而非 H200 上计时的 Stage 7 发布候选，静态、右移与拉远指令几乎不被执行，动态度持续低于真实视频分布。数据集 SparkStreamer-Data 共 56,000 片自生成片段在 Table 1 发布列标为未发布，权重、训练管线与基于 vLLM-Omni 的推理引擎为本次发布承诺，单卡与多卡的通信遮蔽与显存权衡不同，实时交互仍列为未来工作，可在官方博客演示页对照 20 s 样片的画面与声轨变化理解基线差异。欲深究块因果损失、RoLA 选块与门控混合公式、一致性蒸馏目标、双角色 BF16 校正与混合长度评分窗口，可查阅下方方法概述和架构、细节详述与实验结果中的消融表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/AlibabaResearch/SparkDiffusion> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://sparkdiffusion-ar.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整段离线生成的 33B 模型在消费级显卡上面临的三重矛盾

原生 MiniMax-H3 是一个 33B 参数的扩散变换器，它把视频与立体声放在一次双向去噪中整段生成，默认需要 50 步精炼。在 1344 × 768 与 24 fps 的常用规格下，它从文本提示与首帧出发，直接输出完整片段及其 32 kHz 立体声音轨，画面与声音规模是小模型难以企及的。代价是权重以 BF16 保存时约占 66 GB，远超单张 32 GB 显存的消费级显卡，同时整段必须渲染完成后才能观看，长视频成本随长度成比例增长。

流式播放要求边生成边观看，每一块的耗时不随总时长增长，而整段双向注意力必须看到未来，无法满足这一因果约束。显存与互连是第二重矛盾，66 GB 权重放不进 32 GB 显存，4 卡消费级设备之间又没有高速互连，通信占比会显著上升。第三重矛盾在相机控制，原生模型只通过文本接受相机意图，对轨迹的跟随比较宽松，像素反推的位姿显示不足一半的片段与请求模式一致，弧线几乎缺席，说明监督不能直接来自文本模板。

要看清已有方案为何只解决其中一部分，可以对照下表对训练内容、推理加速与发布物的划分。该表按 2026 年 11 月 28 日各论文与官方仓库状态统计，区分了是否训练声音、是否削减注意力、是否做量化感知训练，以及在哪种显卡上报告速度与发布权重、推理与训练流程。表中还注明了仅从文本生成与从游戏引擎语义图渲染的特例，有助于理解相机或动作输入的差异。

| System | Base | Training Audio | Training Reduced attention | Training QAT | Inference Low-bit | Inference GPUs | Release Weights | Release Infer. | Release Train | Release Data |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SolarWM | H3 (33B) | — | — | — | — | — | ✓ | ✓ | ✓ | ✓ |
| RAVEN | H3 (33B) | ✓ | — | — | — | — | △ | ✓ | ✓ | — |
| StreamRender-H3 | H3 (33B) | ✓ | — | — | — | 8×GB200 | ✓ | ✓ | — | — |
| HelixWorld | LTX-2.3 | stereo | — | — | — | 1×H800 | △ | ✓ | — | △ |
| EchoWM | LTX-2.3 | ✓ | — | — | — | — | △ | ✓ | — | — |
| SANA-WM | SANA-Video (2.6B) | — | linear | — | NVFP4, FP8 | 1×RTX 5090 | ✓ | ✓ | ✓ | △ |
| Matrix-Game 3.0 | Wan2.2 (5B) | — | — | — | INT8 | 8+1 GPUs | △ | ✓ | — | — |
| WorldPlay2 | Wan2.2 (A14B) | — | — | — | FP8 | 8×H20 | ✓ | ✓ | — | — |
| LingBot-World | Wan2.2 (A14B) | — | — | — | — | — | ✓ | ✓ | — | — |
| Yume-1.5 | Wan2.2 (5B) | — | linear (history) | — | — | 1×A100 | ✓ | ✓ | △ | △ |
| ForgeWM | Wan2.1 (1.3B) | — | — | — | — | 1×H20 | ✓ | ✓ | ✓ | ✓ |
| Light Forcing | Wan2.1 (1.3B) | — | block-sparse, after few-step | — | FP8 | 1×RTX 5090 | ✓ | ✓ | △ | — |
| SparkStreamer | H3 (33B) | stereo | sparse + low-rank, before few-step | ✓ | MXFP8 | 4×RTX 5090 (also 1×) | ✓ | ✓ | ✓ | — |

从精简对照可见，基于 H3 的已有变体要么保持 BF16 权重做离线整段，要么只做预览适配而保留重权重，需要 8 张数据中心卡才能展开。基于小模型的方案能在单张消费级卡上报告速度，但基座分别是 2.6B、5B 或 1.3B 量级，且多为无声或线性注意力，低比特格式也只在部署阶段引入。唯有 SparkStreamer 在同一 33B 基座上同时训练立体声、稀疏加低秩注意力与量化感知训练，并承诺在 4 张消费级卡与单卡上均可运行，训练流程与推理引擎均计划公开而数据不公开。

### 七阶段流程如何把冻结的 H3 改成按块生成的音视频流

真实语料很少同时提供同步立体声、逐帧相机位姿与平滑运镜，现有采集难以按需配比场景与运镜。为此，流程用 H3 自身生成 56,000 个片段，提示词由手写场景库与固定相机模板确定性组合，覆盖 16 个场景家族与 8 种请求运镜，每种 7,000 个。每个片段为 1344 × 768、24 fps 的 175 帧，配 32 kHz 立体声，相机标签则从像素反推，而非直接信任文本请求。

#### 数据规模与相机标签的构成

下表概括了这批数据的规模、规格与筛选划分，是理解后续分块与训练长度的起点。表中视频与音频规格、场景运动分布、严格几何子集占比、生成与标注耗费的计算量，以及训练表示的隐变量规模，都直接决定了分块大小与窗口设计的取值，阅读时可先留意 47 个视频隐变量与 263 个音频隐变量这一组训练表示。

| Item | Value |
| --- | --- |
| Clips | 56,000 selected from 97,285 candidates |
| Scene families | 16 |
| Video | 1344×768, 24 fps, 175 frames |
| Audio | Generated 32 kHz stereo sound |
| Prompts | Scene library × camera templates, deterministic |
| Camera modes | 8 requested, 7,000 clips each (estimated motion: Table 6) |
| Scene motion | 16,998 static; 39,002 with a moving subject |
| Camera labels | Per-frame poses, intrinsics, validity masks and quality measurements |
| Strict geometry criteria | 15,908 clips (28.4%) |
| Compute | 8,668 GPU-h H3 denoising (54,479 clips logged); 412 GPU-h DA3 |
| Split | 53,347 train / 2,653 test, scene-group disjoint |
| Training representation | 158 frames, 47 video latents and 263 audio latents |

从表中可见，97,285 个通过完整性检查的候选中按每种模式 7,000 个与每场景组至多 5 个的配额选出 56,000 个，再按场景组切分为 53,347 个训练与 2,653 个测试，训练只用每片段前 158 帧。严格几何检查通过 15,908 个，占比 28.4%，中位重投影误差在严格子集为 0.61 px，其余为 1.20 px，整体中位为 1.01 px。请求与像素估计的对照则揭示了另一层信息，下表按每种 7,000 个统计了同一模式、其他模式与无模式的占比，是理解静态模式缺席的关键。

| 统计口径 | 结果 |
| --- | --- |
| 与请求模式一致 | 45.8% |
| 落入其他模式 | 5.1% |
| 未归入任一原型 | 49.1% |
| 水平平移一致率 | 70–86% |
| 弧线请求中形成弧线 | 8 of 14,000 requests |

对照结果显示，全部片段中仅 45.8% 与请求模式一致，5.1% 落入其他模式，49.1% 未能归入任一原型。水平平移保持较高一致，一致率集中在 70–86% 区间，上下方向则明显分散，各有约一成多落入对方方向。两侧弧线几乎缺席，在 14,000 个弧线请求中仅形成 8 个。这一分布说明像素反推的必要性，也解释了静态相机在训练标注中缺席的原因。

#### 7 阶段总览与 1 s 信号的端到端路径

7 个阶段首尾相接，前两阶段先让冻结基座跟随相机并改为按块因果生成，每块 5 个视频隐变量约 0.7 s，29 块对应 481 帧，历史窗口至多保留 5 块。以 1 s 输入为例，第一步文本与首帧形成 2,161 行不变条件行，第二步相机位姿通过相对变换进入每块，第三步含噪块只能读取文本、首帧与前 5 个干净块及自身，第四步音频提前 300 ms 切分以避开约 290 ms 的编码器前视，第五步输出仍按时间戳拼接。训练表示中 47 个视频隐变量形状为 [24,47,48,84]，263 个音频隐变量形状为 [2,32,263]，文本与音频特征维度等原文未披露。记第 k 块干净隐变量为 x0 的上标 k，加噪状态为 xt 的上标 k，条件为 c，轨迹为 π，历史为 Hk，则第二阶段的流匹配目标可写成如下形式。

\[\mathcal{L}_{2}=\sum_{k}\mathbb{E}_{t,\epsilon}\big\|v_{\theta}(x_{t}^{(k)},t,c,\pi,\mathcal{H}_{k})-(\epsilon-x_{0}^{(k)})\big\|^{2},\quad\mathcal{H}_{k}=\{x_{0}^{(j)}\}_{j=\max(0,k-5)}^{k-1}.\]

该式的统计直觉是让网络预测从噪声指向干净片段的速度场，误差为均方差，对噪声水平与噪声样本取期望后按块求和。历史集合只取前 5 块且位置编码在窗口内局部化，因此第 100 块与第 6 块看到相同的版式，每块成本不随总时长增长。极端情形下，起始块历史为空则只读条件与自身，窗口填满后旧块移出，若允许读取未来块则训练与流式播放的因果约束脱节。该损失的梯度只更新外挂适配器而冻结 33B 基座，为后续稀疏化与步数压缩保留了干净的因果起点。

### 稀疏注意力与 MXFP8 为何必须放在特定训练阶段

注意力是随窗口填满而增长的那部分开销，前三块仅占约 7.4%，稳态约 33k 行时升至 38.6%，因此节省必须落在长窗口上。引擎为此配了定制的块稀疏内核与块级量化的矩阵乘法，前者执行学习到的选择而非掩码式稠密计算，后者利用 32 个值共享指数的缩放适应局部动态范围。请求级调度则把文本与首帧的 2,161 行键值只算一次并缓存，视频解码按瓦片分到各卡且与下一块的扩散计算重叠，使算量削减能在整请求上存活。

稀疏分支把历史键切成 64 token 子块，每查询块用均值池化特征的内积打分，只保留约 10% 的子块并与文本、首帧、音频及局部 token 一起做精确注意力。另一路秩 128 分支对全部可见 token 做低秩汇总，再经可学习门控与稀疏输出相加，使被跳过的历史仍以压缩形式到达查询。音频查询与每轮展开的前两块保持稠密，以防早期路由失误被后续复制。记查询均值为 q 上横线，块均值为 k 下标 c，保留集合为 B，稀疏输出为 Os，则选择与计算可写成如下形式。

\[\displaystyle\mathcal{B}=\mathrm{TopK}(\bar{q}^{\top}\bar{k}_{c}),\quad O_{s}=\mathrm{softmax}(QK_{\mathcal{B}}^{\top}/\sqrt{d})\,V_{\mathcal{B}}.\]

该式的物理直觉是先用粗粒度的块级相似度做硬选择，再在保留块上做精确的加权平均，低秩分支则兜底全局背景。极端情形下，若保留比例提至 100% 则退化为稠密注意力，若门控趋零则完全依赖稀疏分支，早期高噪下相似度不可靠正是要避开的情形。4 步调度的起点噪声均在 0.8 以上，内容仍埋在噪声中，选择器在该处无法学到结构，这也是稀疏必须在多步模型上先教会、再直接蒸馏给少步学生的原因。

量化在首次使用自身输出练习时进入，每次学生前向把外挂合并入冻结权重，再对 50 个主干块中 300 个注意力与前馈线性层的权重与激活做 8 位块级取整，梯度经直通估计回传给适配器。如此训练见到的算术与消费级卡原生运行的格式一致，模型在自身展开上学会容忍自身舍入误差。参数量上，主干权重从 66 GB 降至 47.6 GB，自适应层归一化权重驻留主机后显存占用进一步降至 21.6 GB。单块计时显示注意力从 6.63 ms 降至 1.50 ms，投影从 4.34 ms 降至 2.13 ms，整块从 10.97 ms 降至 3.64 ms，但整请求收益更小，因为解码、集合通信与键值装配不随注意力算量缩小。

### 从 30 步到 4 步再到混合长度的自展训练如何闭合训练与部署差距

7 个阶段各有明确分工与初始化链条，第一阶段在冻结基座上加全新外挂做双向流匹配，第二阶段改为块因果，第三阶段把注意力换成稀疏路由，第四阶段蒸馏为 4 步，第五至第七阶段在自身输出上做分布匹配并外推长度。下表列出每阶段目标、初始权重、目标函数、步数、每步样本数、学习率与步进耗费，学习率在后三阶段区分学生与辅助评分器。分项耗费相加为 27,504 H200 GPU-h，原文总计写作 27,505 H200 GPU-h，存在 1 GPU-h 字面出入，原文未解释。

| Stage | Goal | Init | Objective | Steps | Samples/step | LR | GPU-h |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | audio-visual adaptation | H3 + fresh LoRA | flow matching (bidirectional) | 500 | 100 | 1e-4 | 1,088 |
| 2 | block-causal | Stage 1 | flow matching (teacher forcing) | 300 | 100 | 3e-5 | 1,066 |
| 3 | sparse adaptation | Stage 2 | same as Stage 2 (attention → RoLA) | 300 | 100 | 3e-5 | 1,561 |
| 4 | 4-step distill | student: Stage 3; teacher: Stage 2 | discrete causal CD | 500 | 100 | 3e-5 | 3,667 |
| 5 | QAT + self-forcing | student: Stage 4; scorers: Stage 1 | SGF + DMD, MXFP8 QAT | 200 | 50 | 2e-6 / 4e-7 | 1,419 |
| 6 | dual-role | Stage 5 (two copies) | SGF+ + DMD, MXFP8 QAT | 1200 | 50 | 2e-6 / 4e-7 | 8,946 |
| 7 | length extrapolation | Stage 6 | mixed-length SGF+ + windowed scoring | 600 | 50 | 2e-6 / 4e-7 | 9,757 |
| Total |  |  |  |  |  |  | 27,505 |

从耗费分布看，前三阶段步进耗费合计约 3,715 H200 GPU-h，第四阶段蒸馏升至 3,667 H200 GPU-h，而第六阶段与第七阶段合计约 18,703 H200 GPU-h，占据主体，反映自身输出上训练与长度外推的代价。每步样本数由前四阶段 100 个降至后三阶段 50 个，学习率亦由 1e-4 与 3e-5 降至 2e-6 / 4e-7，体现长序列训练中以小步长维持稳定的取舍。该分布说明压缩步数与外推长度的收益伴随明显计算代价，后两阶段为整套流程的开销重心。

#### 步数压缩与一致性蒸馏的设置

从表中可见，前四阶段每步 100 个样本，后三阶段每步 50 个样本，第四阶段 500 步的离散因果一致性蒸馏把 30 步压缩为 4 步。噪声区间分为 48 箱，推理时刻位于第 0、12、24 与 36 箱，稠密的第二阶段模型做教师，每箱只做一次欧拉步。记 xn 为第 n 箱状态，σn 为噪声水平，教师速度为 v 下标 T，学生单跳干净预测为 f 下标 θ，指数滑动平均副本为 f 上横线 θ，则单步推进与一致性目标可写成如下形式。视频与音频在后三阶段与推理共用一组 4 步时刻，视频为 1、0.973、0.923、0.8 与 0，音频为 1、0.9、0.75、0.5 与 0。

\[\begin{aligned} \displaystyle x_{n+1} \displaystyle=x_{n}+(\sigma_{n+1}-\sigma_{n})\,v_{\theta_{T}}(x_{n},\sigma_{n}), \\ \displaystyle\mathcal{L}_{4} \displaystyle=\mathbb{E}_{n}\big\|f_{\theta}(x_{n},\sigma_{n})-f_{\bar{\theta}}(x_{n+1},\sigma_{n+1})\big\|^{2}. \end{aligned}\]

该式的直觉是让学生在任意噪声水平上单跳直达轨迹终点，并与自身慢平均副本在下一步的状态对齐，从而把多步轨迹压缩为四跳。极端情形下，若教师步长趋零则目标退化为自洽，若指数平均更新过快则目标抖动，过慢则跟不上学生。蒸馏后的 4 步学生即为发货模型，稀疏路由也随之被教师直接继承。第六阶段把外挂拆为去噪器与书写器两个角色，分别预测当前块与维护历史，以缓解共用参数的冲突。由于复制整个 33B 基座代价过高，流程采用双外挂变体，去噪器为 Bd Ad，书写器为 Bw Aw，路由分支也按角色拆分并新增约 2.1B 参数。为保持每层单次量化矩阵乘法，书写器在量化去噪输出上叠加 BF16 修正，记量化为 Q，基座为 W0，输入为 x，则写入输出可写成如下形式。

\[y_{\mathrm{write}}=Q(W_{0}+B_{d}A_{d})\,Q(x)\;+\;(B_{w}A_{w}-B_{d}A_{d})\,x.\]

#### 双角色拆分与混合长度外推

该式的第一项为量化去噪路径，第二项为两角色外挂差值在未量化激活上的修正，保持部署时的单次量化乘法。常规反向会把激活量化误差漏进出去噪外挂的梯度，流程为此替换了定制的反向，主运行中前 1,200 步尚未包含该修正，第七阶段才启用。第五至第七阶段均在无梯度下先展开 10 块共 50 个隐变量约 7 s，再带梯度重放，冻结真评分器与训练假评分器均从第一阶段初始化并以 BF16 运行，音频分布匹配权重为 0.2 且音视频共用一次噪声采样。第七阶段每步从 50、75、100 与 145 个隐变量中抽取长度，超 47 个训练长度后相机按恒定速度延续，评分器以 47 个隐变量窗口步 45 滑动并平均梯度。全部 7 阶段在 25 节点共 200 张 H200 上完成，前四阶段 2 路序列并行，后三阶段 4 路，墙钟估计约 30,362 GPU-h。

### 质量与耗时主表显示的加速收益与音频差距

#### 评测协议与主表质量

质量在 HelixBench 的 1,015 个案例上测量，每个案例为 6.6 s 共 158 帧，给定首帧与音视频描述并固定静态相机与单一种子。6 个指标方向各异，分布差异与同步误差越低越好，跨模态一致与立体声空间分越高越好，均为对照冻结参考特征的代理分数，并非人工听测。图像侧沿用 VBench-I2V 的 5,590 次生成，报告其中 5 个维度。耗时统一为 DiT 时间，即从生成开始到最后一个隐变量，吞吐以帧数除以该时间得到。4 卡 H200 的 4 个配置跑在同一提示、首帧、轨迹、种子与统一快速路径下并预热两次取第三次，原生 H3 则走自有 50 步双向流程且无相机输入。4 卡与单卡消费级显卡的数据来自第五阶段 4 步模型，路由为随机初始化。

原生 50 步与 4 步模型在 HelixBench 上分别为 KL 1.70 对照 1.94，FAD 5.0 对照 5.43，同步误差 0.46 对照 0.59，跨模态一致 0.28 对照 0.21 与 0.32 对照 0.26，空间分 22 对照 20.4。图像侧指令跟随主体为 0.980 对照 0.988，背景为 0.987 对照 0.995，平滑度为 0.988 对照 0.990，动态度为 0.50 对照 0.260，成像为 0.705 对照 0.732。20 s 共 481 帧的 DiT 时间在 4 卡 H200 上为 726.9 s 对照 33.0 s，在 4 卡消费级卡上为 2,000 s 对照 79.98 s，4 步模型在六项音视频指标上均落后于原生行，动态度也低于真实视频分布。

#### 分步加速、部署形态与对数轴视图

在 4 步块因果起点上，稠密 BF16 基准为 52.4 s，稀疏单独将其降至 38.2 s，约 1.37 倍，量化单独将其降至 47.0 s，约 1.12 倍，两者同开达到 33.0 s，相对稠密基准约 1.59 倍，超过两者单项乘积约 1.53 倍。稀疏移除了大部分长窗口注意力后，线性投影占比上升，量化在稀疏模型上带来约 1.16 倍收益，高于在稠密模型上的约 1.12 倍。峰值显存随格式从 58.1 GiB 升至 62.8 GiB，霍珀以专用 FP8 路径近似训练算术，相对均方根误差为 4.48%，对照 MXFP8 的 3.78%，预缓存权重以每卡 4.7 GiB 换取张量核吞吐。在新一代消费级架构上块级矩阵乘法为原生，稀疏加量化使块时间下降约 66.8%。

从部署形态看，4 卡 H200 上 481 帧对应 20 s 的 DiT 时间为 33.0 s，单块约 1.14 s，并发瓦片解码隐藏了除尾块外的解码，端到端为 34.5 s，首块约 2.2 s。4 卡消费级卡上 DiT 时间为 79.98 s，单块约 2.76 s，端到端含视频与立体声解码为 96.62 s，端到端较 2,250 s 约 23.3 倍，DiT 较 2,000 s 约 25.0 倍，首个视频像素约 5.70 s 后到达，峰值驱动显存为 31.06 GiB，余量约 803 MiB，窗口填满后第 7 至 29 块稳定在每块约 2.83 s，其中视频解码器约 0.44 s。单卡运行完整 33B 模型，158 帧对应 6.6 s 的请求 DiT 时间为 106.9 s，单块约 10.69 s，端到端为 126.7 s，峰值为 29.1 GiB，首块约 21 s，对照稠密非融合路径的 175.1 s。

![原论文 Figure 11：Where the speedup comes from: DiT time of a 20 s rollout on one logarithmic axis, against…](/audio-research-portal/images/papers/2612.04263/figure-11-d089bbd29a9d3b45.png)

*论文图 11：对数轴上 20 s 展开的分步加速条形图，比较原生与叠加稀疏和量化后的耗时（原论文 Figure 11）。*

图中上方面板为 4 卡 H200 的 20 s 展开共 481 帧，横轴为对数刻度的 DiT 时间，从 20 s 到 2,000 s 设有多处刻度。灰条原生 50 步为 726.9 s，黑条依次为按块 4 步的 52.4 s、加稀疏的 38.2 s 与加量化的 33.0 s，单步加速分别标注 13.9 倍、1.37 倍与 1.16 倍，总加速 22.0 倍。下面板为 4 卡消费级卡，原生为 2,000 s，第五阶段 4 步模型为 79.98 s，总加速 25.0 倍。两面板的大箭头均给出总倍率，小箭头给出每步倍率，底轴注明为 DiT 时间，对数轴使长短条的比例关系保持可读。

### 20 s 连续生成的质量漂移与未被稀疏和量化解释的开销

长序列评估用 32 个未见场景各生成 481 帧即 20 s，相机在前 47 个隐变量沿估计轨迹，之后按恒定速度延续，与第七阶段的训练方式一致。画面质量沿用长视频协议，把长视频切成短片段分别打分再平均，报告其中成像与动态度在 3 个 6.6 s 窗口上的变化，声音用美学生产质量打分，每窗口另做至少 1 s 的冻结、循环与静音自动检查。

首尾窗口对照显示成像从 0.753 降至 0.743，平均配对变化为 -0.010，区间为 -0.017 至 -0.003，声音生产质量从 6.80 降至 6.62，变化为 -0.18，区间为 -0.26 至 -0.10。动态度判断为运动中的展开数从 15 增至 23，其中 15 个首尾均运动，8 个仅在末窗运动，没有先动后静。自动检查未发现冻结或循环，1 个展开存在至少 1 s 的静音段，首次出现在 3.1 s。5 个精选演示分别为舞室、车站卖艺人、皮艇、海岸直升机与风格化礁石，每行给出 0、4、8、12、16 与 20 s 帧及整轨混单声道的梅尔谱。

整请求层面的稀疏收益小于单内核计时，第 5 至 9 块单卡长窗口注意力从 8,100 ms 降至 1,817 ms，路由为随机初始化权重下取约 10% 历史并保留必需条件前缀与当前块，折合有效块密度约 17%。解码、集合通信与键值装配不随注意力算量缩小，因此整请求延迟改善更小，这也解释了并发解码与条件行缓存的必要性。霍珀以张量内存加速稀疏内核并以持久历史缓存省去重复变换，全部选中时块稀疏内核与稠密注意力一致到 0.31%，重复运行的隐变量摘要按 SHA-256 字节一致，融合内核仅改变浮点累加顺序。

未胜出项集中在音频与运动跟随，发行模型在六项音视频指标上均落后于原生行，静态、右移与拉远指令几乎不被执行，动态度持续低于真实视频分布。数据侧风与环境声主导，去除视频条件仅改变音频损失约 0.07%，因此事件级音画同步无法在这批数据上检验。消费级卡的计时用的是第五阶段模型而非最终发行权重，书写器修正的定制反向也仅在第七阶段启用，第六阶段的训练均早于该修正，复现时需注意阶段对应。

### 假设边界、复现前提与面向消费级部署的选型建议

该流程的结论建立在合成数据假设上，相机标签来自深度估计与全局光束法，没有传感器真值，未通过严格几何检查仅记为有风险而非错误。音频以风与环境声为主，视频对音频损失影响极小，事件级同步不在检验范围内。超训练长度后相机按恒定速度延续，真实运镜的复杂性未被覆盖，静态等模式在标注中基本缺席，模型对这些指令的跟随自然受限。

部署侧仍有未验证区间，单卡仅计时了训练长度的短请求，更长展开在单卡上的稳定性与显存增长尚未报告。4 卡消费级卡的数字来自中间阶段模型而非最终发行权重，发行权重在该硬件上的实测仍待补充。无高速互连时通信占比更大，计算与通信重叠比单内核速度更关键，常驻解码器副本与权重及窗口缓存同争显存。霍珀路径为近似算术而非原生块缩放，预缓存以显存换吞吐，解码与像素搬运的计时口径在复现时需对齐。

复现需区分三件事，代码当前可访问且说明覆盖安装、推理与微调，权重、训练流程与推理引擎随本次发布提供，训练数据明确不发布。演示页链接在论文中给出且本次可访问，可对照响度条与梅尔谱观察声画对应，但第三方属性不单独证明开源状态。训练规模为 100 卡量级并区分序列并行路数，定时需固定种子、预热与统一快速路径才能得到字节一致的隐变量摘要，任一条件改变都会打破一致性。

试听与选型上，可从 5 个长演示入手，对照每行帧序列下方的响度条与整轨梅尔谱，观察运动是否持续、有无冻结循环或长静音，并与原生行的音视频指标差距一起理解代价。工程上追求吞吐可选数据中心卡的多卡并行，消费级多卡适合 100 秒量级的完整展开，单卡适合短请求并需接受 10 倍于片长的耗时与接近显存上限的占用。保持五块窗口、四步调度、约一成稀疏与块级量化是复现速度的前提，任一开关关闭都会显著增加耗时。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 32 kHz 立体声，每 25 ms 对应 1 个音频隐变量，视频 1344 × 768 与 24 fps，每 5 个视频隐变量约 0.7 s，音频分块比视频提前 300 ms，播放时音频滞后视频约 300 ms
- **训练与评测数据**：SparkStreamer-Data 共 56,000 个片段，取自 97,285 个候选，含 16 个场景家族与 8 种请求相机模式各 7,000 个，53,347 个训练与 2,653 个测试按场景组划分，训练用每片段前 158 帧对应 47 个视频隐变量与 263 个音频隐变量
- **算力与训练耗时**：7 个阶段在 25 个节点共 200 张 H200 上训练，阶段 1 至 4 用 2 路序列并行，阶段 5 至 7 用 4 路，步进计算共 27,505 H200 GPU-h，墙钟估计约 30,362 GPU-h 含启动与检查点
- **核心超参数与配置**：基座 33B 冻结，仅训练秩 384 的 LoRA 与秩 128 的路由分支，64 token 子块取约 10%，噪声分 48 箱并取第 0、12、24、36 箱为 4 步，学生与辅助评分器学习率分别为 2e-6 与 4e-7，音频分布匹配权重为 0.2
- **推理速度与部署开销**：4 张 H200 上 20 s 展开的 DiT 时间为 33.0 s，端到端 34.5 s，4 张 RTX 5090 上 DiT 时间 79.98 s，端到端 96.62 s，单张 RTX 5090 上 6.6 s 请求端到端 126.7 s，峰值显存分别为 62.8 GiB、31.06 GiB 与 29.1 GiB
- **开源产物与协议状态**：代码仓库当前可访问且说明覆盖安装、推理与微调，权重、训练流程与推理引擎随本次发布提供，训练数据明确不发布，演示页链接在论文中给出且本次可访问
- **附录与补充材料要点**：附录给出 56,000 片段的生成、标注与筛选细节，七阶段超参、双外挂与块稀疏内核的两种显卡路径，以及定时协议、数值误差与字节一致性说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.04263v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：20s rollout在4卡H200上DiT时间726.9s降至33.0s达22.0倍且每块约1.14s恒定，4卡RTX 5090达25.0倍并给出端到端与显存实测。

- 核心优势：冻结33B基座上七阶段接力，将稀疏放在30步多步模型教学、MXFP8量化放在自身rollout上容忍舍入误差，块因果与300ms音频截断避开约290ms前视泄露。

- 核心优势：在统一快速路径下给出稠密BF16 52.4s、稀疏38.2s、量化47.0s、双开33.0s的直接开关消融并保留质量落后的负结果。

- 主要短板：未做人工主观MOS与ABX听测，长视频质量仅以VBench成像与Audiobox PQ等自动代理指标报告，主客观一致性未知。

- 主要短板：RTX 5090速度测的是随机RoLA权重的Stage-5模型而非H200计时的Stage-7发布候选，两行并非同一权重，发布候选尚未在消费卡计时。

- 主要短板：发布候选在HelixBench全部6项音视频指标上落后原生H3且动态度0.260远低于0.50，静态右移拉远指令几乎不被执行。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
