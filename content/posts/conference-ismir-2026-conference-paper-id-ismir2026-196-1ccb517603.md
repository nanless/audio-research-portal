---
title: "Playability-Aware Audio-to-Tablature Guitar Transcription via Diffusion Models"
date: 2026-12-15
draft: false
description: "同一音高对应多处弦品，Noise2Fret 以扩散去噪统一估计音高与指法并用五项物理和声损失约束手型，在 GOAT 精简对照中全面领先基线而单次前向计算量更低。"
tags: ["扩散模型", "音乐", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可弹奏指法约束的吉他音频转谱扩散模型"
paper_digest_original_title: "Playability-Aware Audio-to-Tablature Guitar Transcription via Diffusion Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-196"
paper_digest_workbench_source_sha256: "42d1b401f4883d3090d656bbb3ff2cb9a5c5c118c21d304156d29a1689be49d6"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_196.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=119qRfudnJkaieMP9MQ50oLvvv7qjTh4y&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "同一音高对应多处弦品，Noise2Fret 以扩散去噪统一估计音高与指法并用五项物理和声损失约束手型，在 GOAT 精简对照中全面领先基线而单次前向计算量更低。"
paper_digest_reader_sections: [{"heading":"同一音高多处可按，转录为何必须联合求解音高与指法","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从噪声张量到弦品对数几率的推理流程与条件注入","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五项辅助损失刻画音级、把位距离与手掌跨度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"评测口径、GOAT 精简对照与漏检主导的误差","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"辅助损失与条件特征的消融权衡","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France"],"name":"Riccardo Simionato"},{"affiliations":["Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France"],"name":"Louis Bigo"}]
paper_digest_abstract_sha256: "eac59377b6c3c0ce66f14583e08ad31b79b8f90252f4cc2ba523fde48538998d"
paper_digest_sidecars: {"citation.bib":{"sha256":"7555500dcb47d8f1e6cc9ec9b99dbb3f1e636a01399b7e89c08c6308d9cb0a8c","url":"/audio-research-portal/client/papers/2026-12-15/conference-1ccb517603cfd4fd6735d295/citation.bib"},"citation.json":{"sha256":"1baa5f3e477ea351a9ef4c5c0906322a560e45d5d4f59b720f46025229e1a4bb","url":"/audio-research-portal/client/papers/2026-12-15/conference-1ccb517603cfd4fd6735d295/citation.json"},"citation.ris":{"sha256":"8a6be8e337a6d5f38aeff9cc7776591c93786878a7d5c615ebc0e4f939a683f3","url":"/audio-research-portal/client/papers/2026-12-15/conference-1ccb517603cfd4fd6735d295/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2d6e773ef107e195625484fe09ec1c10d92af992773693fd4c5fd246460ff97f","url":"/audio-research-portal/client/papers/2026-12-15/conference-1ccb517603cfd4fd6735d295/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-196"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_196.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=119qRfudnJkaieMP9MQ50oLvvv7qjTh4y&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ee125cff72618dbb9155d1d9d6d6ee10c468711106db528b9974421fe95daf5e"
paper_digest_api_reader_plan_sha256: "7334494708bccdda3ab820f622fff5ace3b5b543095cffaa01971f74bb5c928e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "29af2c9af2f38155c7fa39170505fcf322f47918cb94bee08627b87b3159ee0e"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cd4bc2a608d0d5bd5bcb7f54343a4df6b429e0a898b360a3e38bb80319fff9aa"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "794662b2e2e0db60e91825e414e5e51ec80de8c1ad2d1eac8d0930b134ae5f33"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a13eee854e634fb118c063b0033c8ce3e1ff2a135e4d58b3f91381801544d6e6"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a75423c4e3ea6922376bf01978b3fe9b801afbc3ebad763d7b80ea997c6bf932"
paper_digest_publication_view_derivation_sha256: "ef1ce688399b018a952f746f71fff07ebf8f8c9d19015a82ed25766e1fb1359e"
paper_digest_publication_view_article_sha256: "a87785cdc90df30bab4762023dbc7491e0f6e5395deb3a1ca96cbfa462267a35"
---

# 📄 可弹奏指法约束的吉他音频转谱扩散模型

> 英文题目：*Playability-Aware Audio-to-Tablature Guitar Transcription via Diffusion Models*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-196`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_196.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=119qRfudnJkaieMP9MQ50oLvvv7qjTh4y&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Riccardo Simionato：Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France
- Louis Bigo：Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France

## 📌 核心摘要

**问题与瓶颈：** 吉他指板谱转录要求从录音同时恢复音高与物理指法，输入为 16 kHz 单声道波形，输出为每事件 6 弦各取 muted、空弦或 1 至最大品位间一态的离散序列，同一音高可对应多个弦品组合。现有主流路线将其作标准分类，仅以事后约束或统计共现抑制处理可演奏性，只编码何种组合罕见而不解释手跨几何、品序与和声结构为何不可行。成对似然建模无法刻画三指以上同时按弦的高阶约束，也未在端到端生成框架内联合优化音高准确与物理可行。

**核心思路与方法架构：** 与最接近的直接分类基线相比，实质增量是将离散指板谱经可学习嵌入映射到连续空间做条件扩散去噪，并保留频谱与波形多路条件，再以 5 种辅助损失显式惩罚音乐性错误。5 种损失分别编码音高类别距离、位置距离、五度圈距离、弦相似性与手跨可行性，以可微软预测形式 sharpen 对音乐意义错误的惩罚，直击均匀均方误差忽略物理因果的根因。沿单条样本看，16 kHz 波形先得 1024 点 FFT、256 点跳跃与 Hann 窗的 513 维 STFT 幅度，再得半波整流 L2 谱通量与刻画高频泛音衰减的亮度，原始波形另经三层步进 CNN 压缩为 64 维序列。从高斯噪声出发的一维卷积 U-Net 在基宽 C = 64 下经编码器、含自注意力的 8C 瓶颈与对称解码器迭代去噪，时间步经高斯傅里叶投影为 128 维并以 FiLM 调制注入，每块以 1 × 1 卷积残差注入谱与音频条件。训练预测速度目标 v，推理以确定性 DDIM 按线性 sigma 表去噪，再将去噪嵌入投影为每弦 F 类对数几率并取最大类，100 ms 窗内输出 T = 7 帧至多 2 事件的指板谱。

**关键实验与核心代价：** 在 GuitarSet 上按 Tab F-measure（TF ↑）比较，Noise2Fret（+Laux）为 0.845，高于 TabCNN 的 0.717。在同一划分按 Pitch Precision（PP ↑）比较，Noise2Fret（+Laux）为 0.855，低于 TabCNN 的 0.902。在 GOAT 上按 TF ↑ 比较，Noise2Fret（+Laux）为 0.795，高于 TabCNN 的 0.656。在 GOAT 上按 PF ↑ 比较，去除 STFT 的配置为 0.219，低于全条件配置的 0.800。代价上 Noise2Fret 可训练参数量为 15M，大于 TabCNN 的 834K 参数与 FretNet 的 8.4M 参数，但单次前向操作量为 341M，低于 TabCNN 的 3.4B 与 FretNet 的 17.4B，并在单块 NVIDIA GeForce RTX 3090 GPU 上测得实时率为 0.67。

**适用边界与深读导览：** 结论仅在标准调弦、无效果器、剔除变调夹、电吉他音色与非标准调弦的 100 ms 短窗条件下成立，未覆盖演奏技法、长窗与实时部署优化，GOAT 中 Let Ring 缺标的讨论属作者经人工频谱分析的推测。Figure 2 可对照多条件注入的去噪链路，Figure 3 左侧真实面板含浅橙色 let ring 标注而右侧预测面板无橙色文字，宜对照红色错音标记理解高 Tab Disambiguation Rate 下以漏检为主的误差形态。下文值得核查 5 种损失如何拆解精确率与召回率权衡，以及频谱线索缺失为何主要损伤音高检出而非弦品选择。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/RiccardoVib/Noise2Fret> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一音高多处可按，转录为何必须联合求解音高与指法

#### 同音多位与输出定义

吉他谱转录的输入是 16 kHz 单声道吉他录音，输出是每一时刻六根琴弦各自的品位状态，包含闷音、空弦与按弦品位。教学例子：同一音高可以在高弦低品与低弦高品上发出，音高判断正确仍可能弦号错误。这种一对多映射意味着系统必须同时回答发什么音与在哪里按弦，六弦组合还需在时间上连贯，才能被真实手掌完成。

既有路线多把该任务当作逐弦分类，对每一弦独立预测品位类别，或在训练后用动态规划施加可行指法。另一类抑制损失统计哪些弦品共现罕见，以此惩罚不太可能的组合。这类做法只记录共现是否罕见，没有解释为何不可弹，不包含手掌跨度几何、品位顺序与和声结构，也难以刻画三根以上手指同时参与的高阶约束。

#### 谱面示例对照

要理解五线谱与六线谱的分工，可以对照下面一例观察：上方高音谱表记录音高与节奏，下方六线谱用数字记录每根弦的品位，闷音以叉号表示，弯音与击勾弦另有记号。请注意本次收到像素的版式特点，再看右下主体记谱。

[![原论文 Figure 1：A guitar tablature (bottom) and its equivalent standard notation (top).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b1cd1d87ac51/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b1cd1d87ac51/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：五线谱与六线谱对照示例：上方记录音高节奏，下方记录弦品位置与演奏技法（原论文 Figure 1）。*

本次收到像素顶部混入被截断的作者署名与邮箱，中部存在大面积空白，记谱主体位于右下小块且右侧谱线贴近边缘。上方高音谱表给出附点与连音节奏，下方六线谱可见 0、3、5、7 等品位数字与闷音叉号，第三个音符带有 1/4 音弯音上行箭头，最后两音带有击勾弦连音线。该例说明音高相同仍需指明弦品与技法，这正是后文位置距离与跨度约束的现实来源。

### 从噪声张量到弦品对数几率的推理流程与条件注入

#### 一秒信号的张量旅程

教学例子：取 1 秒 16 kHz 单声道输入共 16,000 个采样，经 1,024 点 FFT 与 256 采样跳距得到约 60 余帧频谱，每帧 513 个频点。原文 GOAT 实际用 100 ms 窗切为 7 帧并支持至多 2 个事件，1 秒情形可视为多个此类短窗的拼接。离散谱面先经每弦查表映射到维度为 \(E\) 的向量，六弦拼接为每事件维度为 \(SE\) 的表示，再进入扩散与去噪流程，全程为条件融合而非检索外部谱库。

下图是理解全文的关键，左侧灰色长条为连续隐空间中的高斯噪声张量，中间绿色与橙色块为一维卷积编解码与注意力瓶颈，顶部 5 路箭头为波形、频谱、频谱通量、亮度与扩散时间步，右侧黄色立方体为待投影的去噪表示。请对照右下图例中噪声张量、残差张量、去噪张量与瓶颈张量的颜色与字母含义阅读。

[![原论文 Figure 2：Overview of the proposed Noise2Fret architecture at inference time.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2edd44d1f5de/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2edd44d1f5de/figure-2.png)

*论文图 2：推理时间 Noise2Fret 架构：噪声张量经一维卷积编解码与注意力瓶颈去噪后输出弦品分布（原论文 Figure 2）。*

该架构在推理时间从形状为 \(T \times SE\) 的噪声出发，其中 \(T\) 为事件数，\(S\) 为弦数 6，\(E\) 为每弦嵌入维度，\(F\) 为每弦类别数。编码器经四个残差阶段与步长卷积下采样至 8 倍通道，中间块加入自注意力，解码器经转置卷积上采样并用跳跃连接拼接同分辨率编码特征。最终归一化与卷积投影输出形状为 \(T \times S \times F\) 的每弦品位对数几率，取最高分类别即得谱面。

训练时间前向过程按余弦噪声表以干净嵌入与标准高斯噪声插值加噪，时间步在 0 至 1 之间均匀采样，模型预测速度目标并据此恢复干净估计。反向采样则采用线性噪声表上的确定性去噪隐式模型策略，用较少步数完成去噪，两者方向相反。原始波形经三层步长卷积编为 64 维序列，频谱特征经 1×1 卷积投影后在每一残差块插值对齐再残差相加，时间步经高斯傅里叶投影为 128 维嵌入并经特征调制注入。

### 五项辅助损失刻画音级、把位距离与手掌跨度

#### 离散类别与连续隐空间

每个事件以 6 个每弦类别标签表示，每类取闷音、空弦或 1 至 \(M_{f}\) 品，其中 \(M_{f}\) 为数据集中最大品位，总类别数满足 \(F = M_{f} + 2\)。每弦查表得到 \(E\) 维向量后拼接为单事件表示，扩散全程在此连续空间进行。训练目标为嵌入空间均方损失加权重为 0.1 的舍入交叉熵，再加五项辅助损失，辅助项作用于软预测分布以保持可微，不直接对硬独热标签求导。

音频侧采用 16 kHz 单声道波形，短时频谱幅度以 1024 点快速傅里叶变换、256 点跳步与汉恩窗提取，每窗得到 513 个频点并形成 \(T\) 帧序列。频谱通量以半波整流二范数度量相邻帧频谱变化，给出 \(T\) 帧起音强度信号，为音符边界提供显式时间锚点。亮度定义为 1,500 Hz 以上能量占总能量的比值，形状为 \(T \times 1\)，高品位弦劲度增大并压制高频泛音，质心下降，该特征帮助区分同音高不同弦品位置。

#### 扩散过程与主干结构

前向过程将目标谱面嵌入 \(x_{0}\) 与高斯噪声 \(\epsilon\) 按余弦时刻表插值，满足 \(x_{t} = \alpha_{t} x_{0} + \beta_{t} \epsilon\)，其中 \(\alpha_{t} = \cos\left(\sigma_{t} \pi / 2\right)\)，\(\beta_{t} = \sin\left(\sigma_{t} \pi / 2\right)\)，\(\sigma_{t}\) 在 \(\left[0, 1\right]\) 内均匀采样。模型不直接预测噪声，而是预测速度目标 \(v = \alpha_{t} \epsilon - \beta_{t} x_{0}\)，再由 \(\hat{x}_{0} = \alpha_{t} x_{t} - \beta_{t} v\) 恢复干净估计。推理采用确定性去噪隐式模型线性时刻表迭代去噪，以较少函数求值保持转录质量。

主干为沿序列维的一维卷积编解码结构，输入先投影至基础通道宽度 \(C\) 并加入正弦位置嵌入。编码器含四个残差块，通道宽度为 \(C\)、\(2C\) 与 \(4C\)，再经步进卷积下采样至 \(8C\) 通道，中间残差块在 \(8C\) 通道运行并含自注意力。解码器以转置卷积上采样对称重建并设四个残差块，编码器与解码器同分辨率激活拼接形成跳跃连接，最终经归一化、激活与卷积投影至每弦 \(F\) 类对数几率，取最高分类别为预测。

每残差块含两层卷积、组归一化与平滑激活、残差连接，时刻嵌入经线性投影与特征调制注入，频谱与波形经 \(1 \times 1\) 卷积投影并插值至目标长度后残差相加。条件信号在每一残差块注入，频谱特征投影至当前宽度，原始波形经三层步进卷积编码为 64 维嵌入序列，长度为输入样本数 \(L\) 除以 64 向下取整。时刻 \(\sigma_{t}\) 经高斯傅里叶投影编码为 128 维时间嵌入，四者分工为音高结构、时间边界、演奏把位与细粒度音色细节互补。

#### 把位与跨度的阈值动作

音高类距离把预测与目标事件各映射为 12 维二值音级向量，以杰卡德距离度量集合差异，输出为 0 至 1 的距离，驱动模型补齐漏音与抑制错音。五度圈距离先给 12 个音级赋予五度圈位置，以加权平均位置代表和弦调性中心，再取圆周距离，互补地按调性远近加权错音，而非对所有错音一视同仁。

位置距离在活跃非空弦集合上计算预测品与目标品平均绝对差，空弦与闷音不计入，单位为品。弦相似度在 6 维二值弦激活向量上用同样杰卡德距离度量，直接惩罚选错弦。手掌跨度可行性取同时按弦中最大品 \(f_{max}\) 与最小品 \(f_{min}\) 之差，阈值为 \(M_{span} = 6\) 个品。当超出量 \(\left(f_{max} - f_{min}\right) - M_{span} \le 0\) 时损失为 0，相等时动作为零惩罚，仅当差值大于阈值时按超出量除以阈值的比例惩罚。五项权重为位置项 1，其余四项各 0.1，以使量级可比。由于 GuitarSet 含变调夹演奏，跨度权重在该数据集上置为 0，以避免把借助变调夹可行的指法误判为不可弹。

### 评测口径、GOAT 精简对照与漏检主导的误差

#### 按音符聚合的口径与公平前提

评测在音符级按起音附近窗口匹配预测与真实，先聚合多次迭代产生的多个音符，再按样本合并计分，而非先按曲目宏平均再平均分数。指标方向为音高准确率 PP ↑、音高召回率 PR ↑、音高调和平均 PF ↑、谱面准确率 TP ↑、谱面召回率 TR ↑、谱面调和平均 TF ↑与谱面消歧率 TDR ↑，其中 TDR 等于 TP 除以 PP。新增漏检率 FNR ↓分母仅为目标活跃弦槽，误触率 FPR ↓分母仅为目标闷音弦槽，高漏检配低误触意味着模型偏保守而宁可预测闷音。

下表为原表完整矩阵的手写呈现，保留原表头方向符号与全部行列，最后一行为原矩阵如此报告的字符行，阅读时先看音高三列再看谱面三列，最后看消歧率与漏检误触两列，注意分母不同不可互换。

| Model |  | PP ↑ | PR ↑ | PF ↑ | TP ↑ | TR ↑ | TF ↑ | TDR ↑ | FNR ↓ | FPR ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TabCNN [17] |  | 0.753 | 0.594 | 0.664 | 0.744 | 0.587 | 0.656 | 0.987 | 0.293 | 0.047 |
| FretNet [21] |  | 0.689 | 0.650 | 0.669 | 0.681 | 0.643 | 0.662 | 0.989 | 0.171 | 0.066 |
| Noise2Fret |  | 0.765 | 0.729 | 0.747 | 0.757 | 0.724 | 0.740 | 0.990 | 0.145 | 0.031 |
| i 2 ( L | ) | 7 | 7 | 7 | 7 7 | 7 | 7 |  |  |  |

表后解释需逐列核对本表同列全部可比行。PP 列 Noise2Fret 为 0.765，高于 TabCNN [17] 的 0.753 与 FretNet [21] 的 0.689。PR 列 Noise2Fret 为 0.729，高于 0.594 与 0.650。PF 列 0.747 高于 0.664 与 0.669。TP 列 0.757 高于 0.744 与 0.681。

TR 列 0.724 高于 0.587 与 0.643。TF 列 0.740 高于 0.656 与 0.662。TDR 列 0.990 高于 0.987 与 0.989。FNR 列 0.145 低于 0.293 与 0.171。FPR 列 0.031 低于 0.047 与 0.066。

因此在本表可比三行范围内 Noise2Fret 在各列上均处最优方向，但该判断不含未展示的消融行。

#### 谱例对照

下图为 GOAT 测试集一例，左侧为真实谱面板，右侧为预测面板，上下均为五线谱与六线谱对照，红色圆点标出弦品不一致，左侧下方另有浅橙色延音记号文字作为参照。请先整体比较左右和弦块数与品位数字，再聚焦红色圆点所在音符的弦号与品位差异，最后注意橙色文字只出现在哪一侧。

[![原论文 Figure 3：Example from the GOAT test set.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2edd44d1f5de/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2edd44d1f5de/figure-3.png)

*论文图 3：GOAT 测试示例：左侧真实谱与右侧模型预测对照，红色圆点标出弦品不一致处（原论文 Figure 3）。*

左侧真实面板下方可见浅橙色延音记号文字，右侧预测面板无对应橙色文字，橙色并非由预测侧补充。右侧多个音符旁叠加红色实心圆点，左侧低音进行与右侧低音品位数字存在出入，高音区亦有弦号或品位差异。原文据频谱人工分析认为部分表面错误可能源于标注缺口而非模型局限，阅读时应将红色差异与标注完整性分开看待，像素本身不证明缺失方向。

### 辅助损失与条件特征的消融权衡

#### 评价口径与数据集难度

转录按音符级在起音窗内匹配预测与真值，每次迭代多音符聚合为最终谱面。音高准确率与召回率分别度量预测音高与真值音高中正确部分，调和平均为音高综合值，弦品准确率与召回率在弦品级镜像定义，综合值为弦品综合值。消歧率 TDR 为弦品准确率除以音高准确率，度量音高检出后定准弦品的能力。漏检率 FNR 仅在目标活跃弦槽上计算，误触率 FPR 仅在目标闷音弦槽上计算，高漏检配低误触表示模型偏保守而倾向预测闷音。GOAT 绝对值低于 GuitarSet，反映指法更复杂与风格更多样。

指标方向以箭头标示，向上越高越好，向下越低越好，阈值相等时的取舍须按方向判定。漏检率与误触率分母不同，前者按参考活跃槽计数，后者按参考闷音槽计数，属于按参考量计算的率而非构成占比。分母变化可能使方向相反，同一模型在两项上可能一升一降，不能直接以次数多少判断优劣。消歧率为两项准确率之比，仅在音高检出成立时讨论弦品归属，避免把漏检误读为错位。

#### 主结果与单项损失权衡

GuitarSet 上扩散序列方法在综合值上优于 TabCNN 与 FretNet，加入辅助损失后各指标略有提升，说明显式编码物理与音乐约束带来一致增益。音高准确率略低于基线而召回率提升显著，代价权衡后仍收回更多真值音符，消歧率接近 1 说明一旦音高检出则弦品基本能定准。

在 GOAT 同一划分下，Noise2Fret 音高准确率为 0.765，TabCNN 为 0.753，FretNet 为 0.689，召回率三者分别为 0.729、0.594 与 0.650，综合值分别为 0.747、0.664 与 0.669。弦品侧准确率三者分别为 0.757、0.744 与 0.681，召回率分别为 0.724、0.587 与 0.643，消歧率分别为 0.990、0.987 与 0.989。原文指出基线为重新实现并适配 GOAT，性能可能受适配影响。

辅助损失单项消融呈现精度召回权衡。原文报告位置损失召回最高且漏检最低，音高类损失保持高精度与低误触但牺牲召回，五度圈损失单独使用时退化最明显，弦相似与跨度损失更像正则项而权衡较均衡。五项联合时在几乎全部指标上获得一致增益且保持有竞争力的召回，说明单项的偏向在联合优化中得到调和。

五项联合为多因素同变，不能把整体增益归于单一损失。训练目标在扩散损失之外叠加五项辅助项，位置项权重为 1 其余四项为 0.1 以对齐量级，推理方向则从高斯噪声出发经确定性采样逐步去噪为谱面。两阶段目标不同，训练侧重音乐意义误差的加权惩罚，推理侧重在音频条件下恢复与演奏一致的指法序列。

#### 条件消融与计算代价

条件消融上全配置在全部指标上最好，去除短时频谱幅度退化最大，去除亮度主要影响精度，去除频谱通量更影响召回，去除原始波形同样降低召回并抬高漏检，说明波形提供频谱未完全替代的细粒度信息。含短时频谱的各配置下音高与谱面调和平均保持稳定，消歧率亦保持高位。

单看条件消融组，消歧率持续保持高位，说明该组误差以漏检为主而非弦品错配，被移除特征更多影响音高检出而非弦品选择。辅助损失组内消歧率同样保持高位，原文亦据此判断误差主因一致，但两组划分与指标集合不同，不把合并趋势外推为跨组统一结论。GuitarSet 组同样报告音高准确率略低而召回提升且消歧率接近 1，支持一旦检出即能定准的判断。

代价上 Noise2Fret 可训练参数量为 15M，大于 TabCNN 的 834K 与 FretNet 的 8.4M，但单次前向仅需 341M 操作，低于 3.4B 与 17.4B，在单张 NVIDIA GeForce RTX 3090 GPU 上实时系数为 0.67。选型含义是部署瓶颈更接近算子效率而非参数存储，计算量优势使长窗与多采样步的扩展更具可行性。

条件融合在每一残差块内独立执行，频谱特征经 1 × 1 卷积投影至当前通道宽度并在必要时插值至目标序列长度后残差相加，原始波形经三层步进卷积编码为 64 维序列后同样逐块注入。该设计属于特征融合而非片段检索，音高结构、起音边界、把位亮度与波形细节互补，缺失任一模态均造成可度量的退化。

### 假设边界、部署缺口与复现前提

#### 适用边界与划分口径

实验限定标准调弦且无效果器处理的录音，GOAT 进一步排除非标准调弦、电吉他音色与含变调夹样本，GuitarSet 含变调夹演奏故跨度权重在该集上置为 0。音频窗为 100 ms 切 7 帧并支持至多 2 个事件，共 45,972 个样本窗，超出该窗长的乐句依赖多窗拼接，窗间把位连贯性原文未单独度量。GuitarSet 约 3 小时并沿用先前工作的预处理与六折交叉验证，GOAT 为 5.9 小时并采用原文划分，调弦与效果器限定使结论暂不外推至失真音色或特殊定弦。

离散谱面以每事件 6 根弦的类别标记表示，每弦取闷音、空弦或 1 至最大品位之一，共 \(F = M_{f} + 2\) 种状态，经可学习嵌入表映射为连续向量后拼接为单事件表示。音频侧采用 16 kHz 单声道输入，短时频谱以 1024 点变换与 256 点跳距提取 513 个频点，频谱通量度量帧间变化以锚定起音，亮度取 1,500 Hz 以上能量占比以区分同音高不同把位的泛音衰减。

#### 未验证的技巧与标注缺口

未验证范围包括弯音、击勾弦、滑音与揉弦等技巧标注，非标准调弦与变调夹把位的泛化，以及更长输入窗是否提升精度。原文指出 GOAT 存在延音标注缺口并经人工频谱分析发现，训练可能被不完整目标误导。音色敏感性在相关工作中被强调，但本文未做跨音色系统测试，实际部署的混响、拾音器与演奏噪声影响亦未量化。

原文在结论中点名缺失的延音标注在示例中以橙色补充对照，红色标记为弦品错配，说明部分表观误差可能源于标注缺口而非模型失效。是否延长输入窗能提升精度仅列为初步观察，原文未给出完整对照。演奏技法与非标准定弦的扩展亦列为未来工作，当前结论不覆盖这些情形。

可弹性的先前处理多以后处理或成对共现似然编码，难以表达手掌跨度几何、品位序数与和声结构，更无法刻画三指以上高阶约束。本文以五项辅助损失在训练目标中直接编码，位置项权重为 1 其余为 0.1 以对齐量级，但阈值 6 个品取自 GOAT 观测最大值，是否适用于不同手幅或变调夹等效品位偏移，原文未给出敏感性分析。

五项损失分工为音高类距离约束音高集合重合，五度圈距离按完全五度加权和声远近，位置距离度量非空弦品位平均绝对差，弦相似度约束活跃弦集合重合，跨度可行性以铰链形式仅惩罚超出 6 个品的伸展。上述损失在软预测分布上保持可微，与嵌入空间均方误差及权重为 0.1 的舍入交叉熵共同构成训练目标，推理时则切换为迭代去噪方向。

#### 工程与复现前提

工程选型上 Noise2Fret 以 15M 参数换取 341M 操作的单次前向成本，对比 TabCNN 的 834K 参数与 3.4B 操作、FretNet 的 8.4M 参数与 17.4B 操作，参数量更大但计算量更小。是否满足流式分块与缓存约束需按目标硬件实测延迟与显存，原文未披露流式分块与采样步数细节，因此实时转录优化仍列为未来工作。

去噪主干为沿序列维的一维卷积网络，输入投影至基础宽度 64，编码器经 4 段残差块与步进卷积下采样至 8 倍宽度并在瓶颈引入自注意力，解码器以转置卷积上采样并经跳跃连接拼接对应分辨率特征。训练至多 1000 轮，批量为 128，优化器采用权重解耦的自适应方法并以余弦退火从 \(3 \times 10^{-4}\) 衰减，扩散步在 0 至 1 间均匀采样。

复现前提为 GuitarSet 六折交叉验证与 GOAT 原文划分，优化器、学习率、批量与通道宽度已披露，但随机种子、折划分细节与完整采样步数原文未披露。论文正文给出代码与模型链接，读者可按文中地址获取，本文所给材料未确认该链接的作者归属，不宜直接断言作者资源已公开，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道波形，短时频谱用 1,024 点 FFT、256 采样跳距与汉恩窗得到每帧 513 个频点，亮度取 1,500 Hz 以上能量占比，GOAT 窗长 100 ms 切为 7 帧并支持至多 2 个事件
- **训练与评测数据**：训练与评测使用 GuitarSet 约 3 小时原声吉他录音与 GOAT 约 5.9 小时真实吉他录音，均限标准调弦并排除效果器，GOAT 另排除非标准调弦、电吉他音色与变调夹样本，共 45,972 个窗样本，GuitarSet 用六折交叉验证，GOAT 用原文训练验证测试划分
- **算力与训练耗时**：原文未披露训练用加速器型号数量与整批耗时，仅披露推理在单张 NVIDIA GeForce RTX 3090 GPU 上实时系数为 0.67，训练最多 1,000 轮，批量为 128
- **核心超参数与配置**：基础通道宽为 64，优化器为 AdamW，初始学习率为 3×10-4 并用余弦退火，嵌入均方损失加舍入交叉熵权重为 0.1，位置权重为 1，其余四项辅助权重均为 0.1，GuitarSet 上跨度权重为 0，手掌跨度阈值为 6 个品
- **推理速度与部署开销**：可训练参数量为 15M，对比 TabCNN 为 834K 与 FretNet 为 8.4M，单次前向为 341M 操作，对比 3.4B 与 17.4B，单张 NVIDIA GeForce RTX 3090 GPU 上实时系数为 0.67
- **开源产物与协议状态**：论文正文给出代码与模型链接并称提供代码与训练模型，第三方检查显示该链接当前可达，但来源未确认为作者资源归属，是否可直接运行原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：GuitarSet 上 TF 0.845 高于 TabCNN 的 0.717 且 PF 0.856 高于 FretNet 的 0.818，GOAT 上 TF 0.795 高于 TabCNN 的 0.656，优势可核对。

- 核心优势：去除 STFT 后 PF 从 0.800 骤降至 0.219 而 TDR 多配置保持 0.98 以上，条件贡献与弦品消歧有直接消融支撑。

- 核心优势：单次前向 341M 操作量远低于 TabCNN 的 3.4B 与 FretNet 的 17.4B，并在单块 RTX 3090 上测得实时率 0.67，效率有实测。

- 主要短板：GuitarSet 上 PP 0.855 低于 FretNet 的 0.919，GOAT 联合模型 FNR 0.165 高于无辅助基线的 0.145，存在精确率召回权衡故不称全指标最优。

- 主要短板：第 4 节引言称三编码器解码器阶段而 Figure 2 题注称四编码器阶段且第 4.2 节称四 ResNet 块，计数口径未统一。

- 主要短板：Figure 3 像素显示浅橙色 let ring 位于左侧真实面板而正文称真实谱缺失该标注，图文表述存在字面出入须以像素为准。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
