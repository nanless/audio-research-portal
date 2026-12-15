---
title: "Mitigating Structural Collapse in Multi-Codebook Autoregressive Music Generation via Structure-Aware Scheduled Sampling"
date: 2026-12-15
draft: false
description: "针对二维残差网格上的曝光偏差累积，结构感知采样以帧级联合替换缓解长时漂移，在保持文本对齐与似然的条件下改善节拍规律与听感偏好。"
tags: ["自回归模型", "音乐", "音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多码本自回归音乐生成的结构塌缩与结构感知采样"
paper_digest_original_title: "Mitigating Structural Collapse in Multi-Codebook Autoregressive Music Generation via Structure-Aware Scheduled Sampling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-338"
paper_digest_workbench_source_sha256: "3e3aa017f0f85e498ed792d9f7350bf2975d67f6ce391a1c3448891bd3a6542c"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_338.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1IVwubZ5jdNxpMPDdjoEML1p0U8kl9Yae&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对二维残差网格上的曝光偏差累积，结构感知采样以帧级联合替换缓解长时漂移，在保持文本对齐与似然的条件下改善节拍规律与听感偏好。"
paper_digest_reader_sections: [{"heading":"二维残差网格上的长时塌缩与曝光偏差","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两遍前向与四重门控构成的训练流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"定时、置信、采样与帧级替换的协同设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"受控消融与跨范式基准中的稳定性收益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"标记似然不变下的正则效应与部件排序","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Academia Sinica"],"name":"Chen Feng Tsai"},{"affiliations":["Academia Sinica"],"name":"Mi-Yen Yeh"}]
paper_digest_abstract_sha256: "265df3bd4590c0fa60b5d88a9a54a296a531a392140c87035c2c8ef43ddd18c2"
paper_digest_sidecars: {"citation.bib":{"sha256":"dbb065a9c96709fb0ba7e75940b61356b8f4f4e7d3e7667166cfb7919e8608f5","url":"/audio-research-portal/client/papers/2026-12-15/conference-0f401fff90267eec43d406f6/citation.bib"},"citation.json":{"sha256":"bd1f1621e4ae08a9bcbec9104e0440908e80bbb9320c6b844ccd68489331a710","url":"/audio-research-portal/client/papers/2026-12-15/conference-0f401fff90267eec43d406f6/citation.json"},"citation.ris":{"sha256":"1042cb5d35af0c4e387c356bf3e92344b09619e96ac208c1c66f5d4cfd78d6ea","url":"/audio-research-portal/client/papers/2026-12-15/conference-0f401fff90267eec43d406f6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b85911a273f450bd2dfd6c60a3271c040e88ffb7a22e94a6fdcff3b9f63ffcc8","url":"/audio-research-portal/client/papers/2026-12-15/conference-0f401fff90267eec43d406f6/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-338"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_338.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1IVwubZ5jdNxpMPDdjoEML1p0U8kl9Yae&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0d952c4915621f22b4cbea24d817df591292d318af81346317396643cf0483fd"
paper_digest_api_reader_plan_sha256: "b08a0ebc35dfaac4ade75f0c0f097c01c8351728f8412d10d822106dcb25cec3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f6e0b8e3c3e00dad95e77f8dfb30d89212ed500469a698bdf1187f7d447dc027"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "def57174a939f8e51d19fe062e87f6da5949c7907358a9a9d9f0ad253244d152"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2d3fee97a7c94f3a0a9642fb2e8b5814ce313a6cb7c6a48a358992b44519db07"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "70652d3970d2db0ab0cd2f0c6850067acff9984a953ea5b4e0e9e3c467906244"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多码本自回归音乐生成的结构塌缩与结构感知采样

> 英文题目：*Mitigating Structural Collapse in Multi-Codebook Autoregressive Music Generation via Structure-Aware Scheduled Sampling*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-338`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_338.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IVwubZ5jdNxpMPDdjoEML1p0U8kl9Yae&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Chen Feng Tsai：Academia Sinica
- Mi-Yen Yeh：Academia Sinica

## 📌 核心摘要

**问题与瓶颈：** 文本条件音乐生成以文字描述为输入，以波形为输出，中间经预训练 EnCodec 编码为离散单元，再由自回归变换器按延迟交错历史预测下一单元并沿时间与码本深度生成。训练只见真实历史而推理只能依据自身预测，误差同时沿时间轴与残差向量量化（Residual Vector Quantization，RVQ，多级残差量化的离散表示方式）深度轴传播并污染后续粗码本，论文称之为结构坍缩。标准计划采样在各码本独立替换单元，在同一帧内混合真实粗码与预测细码，构造出不应出现的嵌合帧，破坏码本间依赖。论文以分层分窗的分布距离刻画该漂移随生成时长与码本深度加剧的趋势，说明后期细码本误差会级联污染粗码本语境并引发长程失稳。

**核心思路与方法架构：** 与独立替换的香草计划采样相比，结构感知计划采样（Structure-Aware Scheduled Sampling，SASS，用自身预测替换部分真实帧以弥合训练推理差距的方法）保留自回归分解与推理解码不变，只把训练输入改为置信门控的整帧联合替换。波形先编码为 \(c \in \{1, \ldots, V\}^{K \times T}\) 的真实单元矩阵，其中 \(K = 4\)，\(k = 1\) 为粗层而 \(k = 4\) 为细层。先执行无梯度预检，模型置为评估模式并关闭丢弃，前向得到对数几率 \(\ell\)，经温度 \(\tau = 0.85\) 缩放并截断至前 \(K_{top} = 250\) 个单元采样得到候选替换 \(\hat{c}\)，再结合加权帧置信与双轴时序门控计算每帧替换概率。预检全程冻结参数，主前向才更新参数，以伯努利抽样决定整帧替换形成混合输入 \(\tilde{c}\)，再对原始真实目标计算交叉熵损失。主干为 300M 参数 MusicGen-small，另以 1.5B 参数中型验证可扩展性。

**关键实验与核心代价：** 在 Jamendo 受控消融 30 秒生成中，前向 KLD 上 SASS-MusicGen 为 0.67，低于 TF-MusicGen 的 0.71，反向 KLD 上 SASS-MusicGen 为 0.81，低于 TF-MusicGen 的 0.90，而同一划分 10–20 秒节拍规律性上 SASS-MusicGen 为 0.018，低于 TF-MusicGen 的 0.021。在 MusicBench 零样本 30 秒评测中，\(\Delta FAD\) 上 SASS-MusicGen 为 +0.81，低于 TF-MusicGen 的 +0.96，而同一设置实时系数（Real-Time Factor，RTF，越低越好 ↓）上 SASS-MusicGen 为 0.53，低于 TF-MusicGen 的 0.58，对比语言音频预训练相似度（Contrastive Language-Audio Pretraining，CLAP，越高越好 ↑）上两者为 0.389 与 0.388，原文称统计不可区分。去掉帧级相干后对称 KLD 从 1.48 变为 1.73，去掉衰减后从 1.48 变为 1.69，而 20–30 秒人工 A/B 音乐连贯性上 SASS 以 48% 高于 TF-MusicGen 的 28%，论文未使用神经代理指标。

**适用边界与深读导览：** 结论在 30 秒内音乐生成、4 码本 EnCodec 与 MusicGen 自回归分解下成立，论文明确将更长时程、高码本数、单遍训练近似与语音及音效迁移列为未来工作，未覆盖失效与部署场景。绝对 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）跨分词器与语料不可比，只主张自回归范式内退化斜率改善与效率保持。深读可沿同一混合输入追踪置信门控何时放行替换，并对照消融排序检验时序、相干、门控与探索各自的必要性，注意对称 KLD 单列上的排序反例。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 二维残差网格上的长时塌缩与曝光偏差

#### 教师强制与自回归推理的输入差异

自回归音乐生成常把预训练 EnCodec 离散化后的波形作为对象，每个声学帧由 4 个码本联合定义，形成时间与码本深度构成的二维网格。记号记为 \(c\) ，取值于离散词表，文本条件记为 \(y\) ，模型参数记为 \(θ\) 。训练时教师强制以前文真值作为输入，推理时则只能以前文自生记号作为输入，这种输入来源切换即为曝光偏差。在单码本语言模型中误差主要沿时间累积，而在残差量化网格中细码本误差会污染相邻上下文，并经延迟交错传向粗码本，最终整帧表示被破坏。

为直观理解塌缩沿时间窗与码本深度的分布，下一段放置的热图对比了教师强制与结构感知采样在三个生成窗内的前向分布偏离，横轴为生成窗口，纵轴为残差码本，颜色越红表示偏离越大，可据此定位最严重的漂移位置。

[![原论文 Figure 1：Empirical visualization of structural collapse.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-1.png)

*论文图 1：教师强制与结构感知采样在不同码本与生成窗口下的前向分布偏离热图对比（原论文 Figure 1）。*

左子图 TF-MusicGen 中，首窗粗码本 \(q1\) 处数值为 0.29 ，为该子图最低值，随窗口后移与码本变细迅速升高，细码本 \(q4\) 在 10–20 s 窗达到 0.51 ，为该子图最高值，粗码本 \(q1\) 在 20–30 s 窗也升至 0.49 ，呈现时间与深度双轴复合漂移。右子图 SASS-MusicGen 中，首窗 \(q1\) 处为 0.28 ，为该子图最低值， \(q4\) 在 10–20 s 窗为 0.41 ，为该子图最高值， \(q4\) 与 \(q2\) 在 20–30 s 窗均为 0.36 ，右侧色标为前向 KLD ，范围为 0.25 至 0.55 ，蓝色对应低偏离，红色对应高偏离。

#### 为何全局指标看不见塌缩

全局 Fréchet 音频距离对这种时变漂移几乎不敏感，单点均值会把早期优质段与后期塌缩段相互抵消。原文因此采用分窗评测与 KLD 族指标，前向 KLD 衡量生成对目标的精确性，反向 KLD 衡量召回覆盖，对称 KLD 为两者之和。普通独立替换会在同一帧内混合真值粗码与预测细码，形成训练中不可能出现的混合帧，使条件分布失真。结构感知采样的目标正是让训练输入提前经历可信的自生偏差，而不是在推理时首次遭遇长上下文。

### 两遍前向与四重门控构成的训练流程

#### 从波形到混合输入的端到端张量流

以一段 1 秒音频为例， EnCodec 先将其编码为 \(c\) ，形状为 \(K\) × \(T\) ，其中 \(K\) 为 4 ， \(T\) 为该秒对应的帧数，原文未披露帧率故不换算具体帧数。每帧包含 \(q1\) 至 \(q4\) 共 4 个离散索引， \(q1\) 承载粗结构， \(q4\) 承载细纹理。文本提示 \(y\) 作为条件与声学记号一同送入 Transformer ，输出每个位置每个码本的对数几率 \(ℓ\) 。第一遍前向关闭梯度并令模型处于评估模式，使丢弃失效，从而得到确定性预测与置信度估计。第二遍前向使用混合输入 \(\tilde{c}\) ，损失仍对照原始真值 \(c\) 计算，梯度只经第二遍回传。

为看清无梯度估计与有梯度学习如何分工，下一段放置两遍流程图，上半为第一遍的采样与置信计算，下半为第二遍的混合输入与损失回传，箭头颜色区分梯度是否流通，中间黄色框为帧级门控公式，可对照四个门控因子的乘积关系阅读。

[![原论文 Figure 2：The SASS two-pass procedure.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-2.png)

*论文图 2：两遍前向训练流程与帧级门控混合输入的生成路径示意（原论文 Figure 2）。*

上半第一遍中，左侧三列分别对应序列位置 \(s-1\) 、 \(s\) 、 \(s+1\) ，每列纵向为 \(q1\) 至 \(q4\) ，全部为真值记号，经无梯度前向得到 Transformer 输出，再经头部得到 Top-K 采样 \(\hat{c}\) 与帧置信度 \(\bar{σ}_{b,t}\) 。中间帧级门控按下式计算逐帧替换概率 \(p_{b,t}\) ，其中 \(b\) 为批内样本序号， \(t\) 为帧序号， \(p_{\max}\) 为上限， \(g_{\mathrm{sched}}\) 、 \(g_{\mathrm{time}}\) 、 \(g_{\mathrm{conf}}\) 分别控制训练进度、序列位置与置信度。下半第二遍中，中间帧整列变为橙色 \(t_{2}^{\prime}\) ，表示 4 个码本被联合替换，模型对此混合序列再做一次前向，损失记为 \(L_{\mathrm{SASS}}\) ，红色箭头表示梯度流向损失。

#### 训练方向与推理方向的分野

训练时间方向始终是前向自回归，即用过去帧预测当前帧，不存在反向扩散式采样。推理部署时解码与基线完全一致，不增加前瞻窗口或额外采样步数，因此效率差异只来自硬件调度。本文无检索模块，所谓融合是指真值帧与自生帧按掩码在输入端混合，而非跨样本检索后加权。第一遍的对数几率类型为连续值，置信度 \(σ\) 为概率值，掩码 \(m\) 为二值，概率 \(p_{b,t}\) 经上限截断后驱动伯努利抽样，抽中则整帧替换，否则保留真值并跳过填充记号。

### 定时、置信、采样与帧级替换的协同设计

#### 双轴定时与码本加权置信门

第一重为训练进度门 \(g_{\mathrm{sched}}\) ，采用先预热后衰减形态， \(u\) 为训练步数， \(u_{\mathrm{start}}\) 之前取 0 ，爬坡段线性上升，尾段按系数 \(ρ\) 线性衰减，原文取 \(ρ\) 为 0.7 ，衰减目的在于避免 late 阶段噪声淹没收敛。第二重为时间门 \(g_{\mathrm{time}}\) ，随帧位置 \(t\) 单调上升，指数 \(α\) 取 1.5 ，使替换集中于序列后段，因为累积误差在后段最严重。第三重为置信门 \(g_{\mathrm{conf}}\) ，先按权重 \(w\) 加权平均各码本最大 Softmax 概率得到 \(\bar{σ}_{b,t}\) ，权重取 0.17 、 0.17 、 0.33 、 0.33 ，细层占更大比重，再经下限 0.35 与上限 0.85 裁剪至 0 至 1 区间，低于下限取 0 ，高于上限取 1 ，中间线性映射。

为理解独立替换为何有害而整帧替换为何必要，下一段放置混合帧与相干帧的对照图，左侧为逐码本独立替换，右侧为整帧联合替换，红色与青色箭头分别标注混合与相干，底部图例区分真值与预测颜色，可重点观察中间帧的颜色构成。

[![原论文 Figure 3：Chimeric vs. coherent replacement in RVQ token grids (K = 4).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-3.png)

*论文图 3：独立替换形成的混合帧与整帧联合替换的相干帧对比（原论文 Figure 3）。*

左面板普通采样在中间位置 \(s\) 处形成混合帧， \(q4\) 仍为真值 \(t_{2}\) ， \(q3\) 变为预测 \(t_{2}^{\prime}\) ， \(q2\) 仍为真值 \(t_{2}\) ， \(q1\) 变为预测 \(t_{2}^{\prime}\) ，同一时刻粗细码本来源不一致，解码器在训练中被迫拟合这种不可能的声学组合。右面板结构感知采样在同一位置将 \(q1\) 至 \(q4\) 全部置为预测 \(t_{2}^{\prime}\) ，整列同为橙色，保留了帧内跨码本依赖。替换与否由每帧一次伯努利抽样决定，抽中则该帧 4 个码本同动，抽不中则整帧保留真值，填充记号位置不替换。

#### 可信探索的采样截断

第四重为温度缩放 Top-K 采样，温度 \(τ\) 取 0.85 ，候选集大小取前 250 个。对数几率先除以温度再截断至概率最高的 250 个词表项，其余概率置 0 ，归一化后采样得到 \(\hat{c}\) 。直接取最大值的贪心替换缺乏声学多样性，而全分布采样会引入低概率噪声，截断加温和缩放的折中使模型接触合理的谐波或纹理偏差。四个机制的乘积再乘以 \(p_{\max}\) 并与上限 \(p_{\mathrm{cap}}\) 取最小，原文两上限均取 0.15 ，构成单帧替换概率的硬约束。

### 受控消融与跨范式基准中的稳定性收益

#### 评测协议与公平性前提

第一层评测渲染波形并计算声学指标，内部对照在 Jamendo 上以相同条件微调，外部对比在 MusicBench 上零样本推理已发布权重。KLD 族经预训练 PaSST 分类器概率计算，前向对应精确性，反向对应召回，对称取和。音频质量用基于 VGGish 嵌入高斯拟合的 Fréchet 音频距离，按 10 秒切片得到分窗曲线，稳定性指标取 \(ΔFAD\) 等于 20–30 s 段减去 0–10 s 段，以隔离时间退化与绝对质量混杂。节拍规律性为拍间变异系数，越低越好，少于 4 个检出拍点的片段剔除。文本对齐为 CLAP 余弦均值，效率为实时率，越低越快。内部模型报告 5 个种子的均值与离散，外部模型用固定权重。

下面精简表摘自原文 Table 1 ，保留前向、反向、对称 KLD 与两段节拍规律性，行覆盖教师强制、普通采样、结构感知采样及其相对变化，可据此判断结构收益是否同时覆盖精确性、召回与节奏稳定。

| Model Fwd | KLD (↓) Rev | Sym | Beat Reg. (↓) 0–10s | Beat Reg. (↓) 10–20s |
| --- | --- | --- | --- | --- |
| TF-MusicGen 0.71 | 0.90 | 1.61 ± .05 | .021 | .021 |
| VSS-MusicGen 0.76 | 0.97 | 1.73 ± .10 | .023 | .022 |
| SASS-MusicGen (Ours) 0.67 | 0.81 | 1.48 ± .09 | .019 | .018 |
| ∆vs TF -5.6% | -10.0% | -8.1% | -9.5% | -14.3% |

精简表内， TF-MusicGen 前向为 0.71 ，反向为 0.90 ，对称为 1.61 ± .05 ， 0–10 s 节拍为 0.021 ， 10–20 s 节拍为 0.021 。 VSS-MusicGen 对应为 0.76 、 0.97 、 1.73 ± .10 、 0.023 、 0.022 ，全面劣于教师强制。 SASS-MusicGen 对应为 0.67 、 0.81 、 1.48 ± .09 、 0.019 、 0.018 ，相对教师强制分别下降 5.6% 、 10.0% 、 8.1% 、 9.5% 、 14.3% 。原文还报告 30 秒整体距离由 3.01 降至 2.95 ，降幅为 2.0% ， KLD 离散不超过 0.11 ，节拍离散不超过 0.002 。本精简表未列出原文完整 Table 1 中的帧级消融行与完整距离列，消融细节见后文。本表未出现反超项，普通采样的全面恶化反衬帧级相干的必要性。

下面精简表摘自原文 Table 2 ，保留 30 秒、首窗与尾窗距离、退化量、实时率与文本对齐，行覆盖同规模自回归与状态空间及扩散对照，可据此判断自回归内改进与跨范式权衡。

| Model (Type) | 0–30s | FAD (↓) 0–10s | 20–30s | ∆FAD (\| · \|↓) | RTF (↓) | CLAP (↑) |
| --- | --- | --- | --- | --- | --- | --- |
| TF-MusicGen (AR) | 6.68 | 6.62 | 7.58 | +0.96 ± .08 | 0.58 ± .02 | 0.388 ± .014 |
| (↓) SASS-MusicGen (Ours) | 6.40 | 6.47 | 7.29 | +0.81 ± .07 | 0.53 ± .01 | 0.389 ± .014 |
| SSM-TTM (SSM) | 8.71 | 8.94 | 8.82 | −0.12 | 11.21 | 0.437 |
| .15 SAO Small† (Diff) | 3.71 | 3.80 | 4.40 | +0.60 | 0.78 | 0.527 |

精简表内， TF-MusicGen 在 30 秒、 0–10 s 、 20–30 s 上分别为 6.68 、 6.62 、 7.58 ，退化量为 +0.96 ± .08 ，实时率为 0.58 ± .02 ，文本对齐为 0.388 ± .014 。 SASS-MusicGen 对应为 6.40 、 6.47 、 7.29 ，退化量为 +0.81 ± .07 ，实时率为 0.53 ± .01 ，文本对齐为 0.389 ± .014 ，退化绝对值缩小约 16% ，而文本对齐在统计上无区分。 SSM-TTM 退化量为 −0.12 ，实时率高达 11.21 ，文本对齐为 0.437 。扩散对照退化量为 +0.60 ，实时率为 0.78 ，文本对齐为 0.527 。原文完整 Table 2 还包含约 1.5B 规模的单码本与中型自回归对照，本精简表未列出，其中 InspireMusic 退化量接近水平而实时率慢于实时， SASS 中型退化量进一步降至 +0.75 。跨分词器绝对距离不可直接比大小，原文仅主张同范式内退化缩小且效率占优。

### 标记似然不变下的正则效应与部件排序

#### 无需渲染的记号层似然对照

第二层评测不渲染音频，直接在验证集上计算交叉熵与困惑度，含全局与分层 \(q1\) 至 \(q4\) 。该层回答部件是否以损害基本预测为代价换取生成指标，若验证似然持平而生成稳定性提升，则更像正则而非欠拟合。下面精简表摘自原文 Table 3 ，保留验证交叉熵、验证困惑度、粗层与细层交叉熵，行覆盖教师强制、普通采样、结构感知采样及其相对变化。

| Model | Val CE | Val PPL | q1 CE | q4 CE |
| --- | --- | --- | --- | --- |
| TF-MusicGen | 3.1719 | 26.22 | 2.351 | 3.757 |
| VSS-MusicGen | 3.1852 | 26.51 | 2.368 | 3.784 |
| SASS-MusicGen | 3.1747 | 26.30 | 2.351 | 3.763 |
| ∆vs TF | +0.1% | +0.3% | 0.0% | +0.2% |

精简表内， TF-MusicGen 验证交叉熵为 3.1719 ，验证困惑度为 26.22 ， \(q1\) 层为 2.351 ， \(q4\) 层为 3.757 。 VSS-MusicGen 对应为 3.1852 、 26.51 、 2.368 、 3.784 ，全面偏高。 SASS-MusicGen 对应为 3.1747 、 26.30 、 2.351 、 3.763 ，相对教师强制变化为 +0.1% 、 +0.3% 、 0.0% 、 +0.2% ，差异不超过 0.01 量级，可视为似然基本持平。原文完整 Table 3 还包含四个消融行，本精简表未列出，其中去掉衰减后验证交叉熵升至 3.1838 ，为各消融中最差，去掉帧相干、置信门控、 Top-K 后亦有不同程度上浮，但均未改变粗层易学细层难学的层级格局。

为看清训练与验证差距如何被压缩，下一段放置 5 个种子的交叉熵曲线，上子图为训练交叉熵，下子图为验证交叉熵，蓝色为教师强制，橙色为结构感知采样，阴影为离散带，可对照两条均线的相对位置与带宽阅读。

[![原论文 Figure 4：Cross-entropy (CE) across 5 seeds (mean ± std).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/39e3d133d5f2/figure-4.png)

*论文图 4：训练与验证交叉熵随轮次变化的均值与离散带对比（原论文 Figure 4）。*

上子图训练交叉熵中，教师强制蓝色均线在 10 轮后持续下探至约 3.11 附近，结构感知采样橙色均线则在约 3.18 附近波动，模型无法记住自身随机替换，故训练损失维持高位。下子图验证交叉熵纵轴为截断零点坐标，基线为 +3.106 ，教师强制蓝色均线约在 3.10643 附近且阴影带宽，结构感知采样橙色均线约在 3.10634 附近且带窄，两者在统计上无区分。训练下探而验证持平即形成教师强制的开口差距，训练持高而验证持平则形成近零差距，这正是隐式正则的典型形态。生成端对称 KLD 由 1.48 升至去掉 Top-K 后的 1.53 、去掉门控后的 1.58 、去掉相干后的 1.73 、去掉衰减后的 1.69 ，形成定时大于相干大于门控大于探索的严格排序。

### 适用边界、未验证条件与复现前提

#### 两遍训练与四项分工

SASS 在 MusicGen 上实现，编码器将波形离散为 \(K=4\) 个码本乘以 \(T\) 帧的符号矩阵，每个声学帧由跨码本联合定义。每个训练步包含两遍前向，第一遍在关闭梯度且关闭随机失活的评价模式下做教师强制，得到原始对数几率与逐帧置信度，第二遍才用混合输入计算交叉熵并回传梯度。这种分工使替换决策不受失活噪声干扰，也避免梯度穿过采样过程，同时让置信估计保持确定性。目标仍以原始真实符号为监督，对混合上下文取对数似然并按码本与帧求和，使自预测成为稳定的自条件信号。

替换概率由最大值 \(pmax\) 与截断上限 \(pcap\) 共同约束，两者均取 0.15，再乘以训练步调门控 \(gsched\)、序列时间门控 \(gtime\) 与置信门控 \(gconf\)。训练步调采用先预热后衰减，衰减系数取 0.7，避免后期噪声淹没收敛。序列内时间门控以 1.5 次幂强调尾部帧，与误差在生成后段持续放大的观察对应。对每帧只抽一次伯努利试验，一旦命中则整帧码本一并替换，填充符号位置除外，从而保留码本间协同。延迟交错下细码漂移会污染后续粗码上下文，尾部加权正针对这种跨时间与跨深度的级联。

置信门控先对每码本取最大柔最大概率，再按 0.17、0.17、0.33 与 0.33 加权，细粒度两层权重更高，只有当最难的声学细节也有把握时才放行。阈值区间取 0.35 至 0.85 做平滑截断，低于下限不替换，高于上限充分放行。一步运算是先得加权帧置信，再经线性映射截断到 0 至 1 区间得到放行系数。细层验证交叉熵约 3.76，粗层约 2.35，这种不对称是加权向细层倾斜的依据。替换符号来自温度 0.85 的截断分布，只在前 250 个最可能符号内采样，兼顾合理变化与避免低概率噪声。

整帧替换针对普通计划采样的嵌合帧问题，普通做法在各码本独立替换，易在同一帧内混入真实粗码与预测细码，形成不可能的声学组合。结构感知采样以帧为单位统一替换，保持帧内一致。按同一受控表逐组核对，对称距离原始为 1.48，去掉截断采样后为 1.53，去掉置信门控后为 1.58，去掉时序衰减后为 1.69，去掉整帧协同后为 1.73。词元层验证交叉熵原始为 3.1747，去掉整帧协同后为 3.1821，去掉时序衰减后为 3.1838，两项指标排序不完全一致，故不作单一最大归因，只说时序与协同两项影响居前。

训练动态显示教师强制的训练交叉熵持续下探而验证交叉熵趋平，缺口拉大反映对真实上下文的过拟合。结构感知采样的训练交叉熵因随机替换而停在更高位置，模型无法背诵自生噪声，但验证交叉熵与基线基本持平，差距接近于零。这种近零缺口说明方法起隐式正则作用，在保留泛化似然的同时消除对真实条件的脆弱依赖，这正是推理期长程稳定的来源。

#### 已验证范围与外推风险

当前证据止于 30 秒生成，三窗划分覆盖首段、中段与尾段各 10 秒，超过 30 秒的长时外推、更高码本数架构、单遍近似训练以及语音与音效等非音乐域均列为未来工作，未经验证不宜外推。超参数经初步调优并在补充材料中做敏感性说明，正文仅给出单组取值，换语种、换分词器或换数据分布时仍需重调。听测仅取尾段 20 秒至 30 秒的 10 秒片段，每组对比由 10 名评分者评价 100 个片段，共 1000 个成对判断，四个维度均报告显著偏好，但持平比例在 20% 至 34% 之间，说明仍有相当比例听不出区分。论文描述在 MusicBench 上对照采用不同分词器的架构，绝对距离不可跨行比大小，仅退化斜率可比。

受控消融在 Jamendo 上比较教师强制、普通计划采样与结构感知采样，报告前向、反向与对称三类分布距离、两段节拍变异系数与 30 秒整体距离，5 个随机种子下分布距离波动不超过 0.11，节拍波动不超过 0.002。分布距离经由音频分类器概率计算，前向表精度而反向表召回，对称项为两者之和。外部对照转至 MusicBench，用 20 秒至 30 秒与 0 秒至 10 秒的距离差隔离时间退化，并同时报告实时率与文本音频相似度。词元层评价不渲染音频，直接报告整体交叉熵、困惑度与第一层、第四层交叉熵，验证预测似然基本不变。

听测设计取结构崩塌最明显的尾段，比较对象包括同量级 TF-MusicGen 与 1.5B InspireMusic，四个评价轴为音乐连贯、节奏稳定、音频质量与文本跟随。对 TF-MusicGen 的偏好在音乐连贯上为 SASS-MusicGen 48% 对 TF-MusicGen 28%，在节奏稳定上为 SASS-MusicGen 44% 对 TF-MusicGen 30%，在音频质量上为 SASS-MusicGen 42% 对 TF-MusicGen 26%，在文本跟随上为 SASS-MusicGen 42% 对 TF-MusicGen 24%，四轴均达显著水平。

对 InspireMusic 的偏好在音乐连贯上为 SASS-MusicGen 56% 对 InspireMusic 24%，在节奏稳定上为 SASS-MusicGen 54% 对 InspireMusic 22%，在音频质量上为 SASS-MusicGen 52% 对 InspireMusic 20%，在文本跟随上为 SASS-MusicGen 50% 对 InspireMusic 22%，四轴均达显著水平。持平票的存在提醒读者自动分数的全面下降并不保证每一段都被听出差别，尾段抽样结论也不宜直接推广到首段或整曲。

#### 工程选型与复现清单

工程上结构感知采样只改训练流程，推理解码与基线一致，因此实时率差异被解释为调度噪声而非算法代价。节拍分析依赖 madmom（拍点跟踪工具）拍点跟踪，片段过短或节奏模糊时会被剔除，变异系数越低表示越稳，但不直接等价于音乐性。文本对齐以 CLAP（音频文本对比模型）余弦衡量，数值持平表示未牺牲提示跟随，但神经代理分数不能替代人工听测，本文同时报告人工成对偏好以互补。对结构感知采样的偏好在音乐连贯、节奏稳定、音频质量、文本跟随四轴均成立，且在与 1.5B InspireMusic 的对比中优势更大，支持针对性训练干预优于单纯放大参数的判断。

复现需区分三件事，代码链接是否可打开、权重是否可获取、系统是否可直接运行。论文脚注给出代码链接，尚无法确认当前是否可访问。论文写明在 Jamendo 上微调并在 MusicBench 上做零样本对照，相关数据与权重的当前可获取状态尚无法确认。训练侧需复现两遍前向、伯努利整帧替换、双轴门控与截断采样的联合逻辑，任一环节改动都会改变噪声强度。附录方面，所给材料未见附录，超参数稳定性、注意力检查与听测时间过滤等细节需查阅补充材料。试听时建议对照基线尾段片段，重点比较后 10 秒的节奏漂移与结构松散，而非仅凭首段音质判断。

代价方面，论文强调结构感知采样只改训练，推理解码与基线相同，300M 量级实时率为 SASS-MusicGen 0.53 对 TF-MusicGen 0.58，差别归因于 GPU（图形处理器）调度起伏，而非算法新增开销。文本音频相似度在受控对照中为 SASS-MusicGen 0.389 对 TF-MusicGen 0.388，基本持平，说明结构干预未削弱提示跟随。节拍变异系数在首段与中段分别下降约 9.5% 与 14.3%，整体距离由 3.01 降至 2.95，表明节奏稳定收益大于整体音质数值的温和变化。跨范式对照中退化斜率为 TF-MusicGen 正 0.96 对 SASS-MusicGen 正 0.81，1.5B 版本降至正 0.75，而 SSM-TTM 为负 0.12，InspireMusic 为负 0.17，Stable Audio Open 为正 0.60，但三者实时率分别为 11.21、1.09 与 0.78，效率代价明显不同。

退化斜率定义为 20 秒至 30 秒距离减去 0 秒至 10 秒距离，隔离时间退化与绝对质量混杂，分词器不同时只比斜率不比绝对值。状态空间模型以循环结构替代自回归，单码本模型绕开多码本脆弱性，扩散模型以迭代生成作为平坦参照，三者虽斜率更平但实时率代价显著。1.5B 可扩展验证延续同一结论，绝对距离与斜率同步下降，说明结构干预随参数规模依然有效。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：编码器为 EnCodec 残差量化，码本数 K 为 4 ，记号张量为 K × T ，采样率与帧率及每秒帧数原文未披露，评测音频按 10 秒窗口切片并覆盖 0–10 s 、 10–20 s 、 20–30 s ，节拍分析窗内少于 4 个检出拍点则剔除
- **训练与评测数据**：内部受控训练在 Jamendo 上微调 MusicGen-small ，外部零样本对比在 MusicBench 上评测已发布权重，验证层似然在第 30 轮报告，听测取 20–30 s 片段共 100 个片段
- **算力与训练耗时**：原文未披露训练所用加速器型号数量与整批耗时，仅说明内部模型报告 5 个随机种子的均值与离散，外部模型使用已发布权重，推理效率以实时率为准
- **核心超参数与配置**：最大替换概率与单帧上限均为 0.15 ，训练进度衰减系数为 0.7 ，时间门指数为 1.5 ，置信阈值下限为 0.35 上限为 0.85 ，码本权重为 0.17 、 0.17 、 0.33 、 0.33 ，采样温度为 0.85 ，候选截断为前 250 个
- **推理速度与部署开销**：300M 规模实时率由 0.58 降至 0.53 ， 1.5B 规模为 0.75 ，原文说明推理解码与基线一致，差异归因于调度噪声而非算法改变，文本对齐余弦基本不变
- **开源产物与协议状态**：正文称脚注链接提供完整代码，但本次收到的核验信息未确认该链接可用，不宜视为已公开，权重与数据是否可直接运行原文未进一步说明
- **附录与补充材料要点**：所给材料未见附录，仅在正文提及补充材料含训练与推理失配可视化、验证交叉熵分层曲线、超参数敏感性与听测细节，未能据此补充具体数值

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Jamendo 受控消融中对称 KLD 由 TF 的 1.61 降至 SASS 的 1.48，前向 0.67 对比 0.71 与反向 0.81 对比 0.90 及节拍 10-20 秒 0.018 对比 0.021 改善且 VSS 退化至 1.73 反证结构必要性。

- 核心优势：MusicBench 零样本中 AR 内 ΔFAD 由 0.96 降至 0.81 相对降低 16% 且 RTF 0.53 保持自回归效率，CLAP 0.389 与 0.388 统计不可区分，20-30 秒人工 A/B 连贯性 48% 高于 TF 的 28% 且 p_adj<0.001。

- 主要短板：300M 尺度 ΔFAD 绝对值 SASS 为 0.81 落后于 SAO 的 0.60 与 SSM-TTM 的 0.12，CLAP 0.389 低于 SAO 的 0.527，仅自回归范式内退化斜率改善未达非自回归近平坦区。

- 主要短板：作者称时序大于相干大于门控大于探索排序在生成与词元指标一致，但对称 KLD 单列去掉相干 1.73 劣于去掉衰减 1.69 构成反例，且 0-10 秒节拍完整 SASS 与去掉相干并列 0.019。

- 主要短板：训练优化器、学习率、批量、硬件、预处理与 u_start、u_ramp、U 及 T=1 处理与听众去重方式未披露，存在关键复现配置缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
