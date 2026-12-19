---
title: "Stem Fission: Source Separation Using Pre-learned Embeddings"
date: 2026-12-18
draft: false
tags: [音乐源分离, 迁移学习, Transformer, 预训练]
categories: [论文速递]
description: "Stem Fission 用冻结的频率感知音乐基础表征经多层零初始化门控注入 256 频带 SFC 分离主干，并以三阶段课程与三遍 MIMO 将 MUSDB18-HQ 四声部平均 cSDR 推到 14.97 dB（四声部联合的最严口径 14.48 dB），代价是依赖私有分轨数据、推理较慢且多数消融仅单种子。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.27694"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结音乐基础表征如何提升四声部音乐分离"
paper_digest_original_title: "Stem Fission: Source Separation Using Pre-learned Embeddings"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.27694v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.27694v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.27694v1.pdf"
paper_digest_version_manifest_sha256: "d1584cb2cd5089c8027265cd3e6e7b57c64bcd8f3a80c6be491a7a0850908d13"
paper_digest_primary_task: "音乐源分离"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.pretraining","label":"预训练"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Stem Fission 用冻结的频率感知音乐基础表征经多层零初始化门控注入 256 频带 SFC 分离主干，并以三阶段课程与三遍 MIMO 将 MUSDB18-HQ 四声部平均 cSDR 推到 14.97 dB（四声部联合的最严口径 14.48 dB），代价是依赖私有分轨数据、推理较慢且多数消融仅单种子。"
paper_digest_reader_sections: [{"heading":"四声部音乐分离为何受限于带真值声部的数据规模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结 PupuM2D 特征驱动 SFC 分离主干的端到端路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SFC-CA 前端与多层频率感知条件注入如何对齐","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段课程、混合一致性 MIMO 与富数据优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"MUSDB18-HQ 四声部结果、评测口径与盲听验证","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"条件编码器、频带前端、训练配方与迭代细化消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现前提、部署代价与未覆盖边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta"],"name":"Reuben Dunn"},{"affiliations":["Meta"],"name":"Labinot Polisi"},{"affiliations":["Meta"],"name":"Zhentian Qian"},{"affiliations":["Meta"],"name":"Jiahui Cheng"},{"affiliations":["Meta"],"name":"Gene-Ping Yang"}]
paper_digest_abstract_sha256: "84db8ad2f23fbce6b3d567ef94212581c5e6fce823387e4023ede410852010ca"
paper_digest_sidecars: {"citation.bib":{"sha256":"4c91c5ccbd5f3251c1e291e3c2c1e4d31aa78696882b44f10236dfb55bbf3a0b","url":"/audio-research-portal/client/papers/2026-12-18/2612-27694/citation.bib"},"citation.json":{"sha256":"9b893e7ff9453f625f4a24e58086ace689ce3d4825249334fe8aa50536e30371","url":"/audio-research-portal/client/papers/2026-12-18/2612-27694/citation.json"},"citation.ris":{"sha256":"07c338ccf6d140f11bfdcd783c498912d67be460e51551ade07c531a9c841b5e","url":"/audio-research-portal/client/papers/2026-12-18/2612-27694/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"34031624d78e494675064785f137c8aa1d1c2ee7fa8af477e5d79e8a99ba675c","url":"/audio-research-portal/client/papers/2026-12-18/2612-27694/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "062763a03a3a3dd7f0f895f9939ed992080b23c0fb2eab116c9f63ef2b3e3470"
paper_digest_api_reader_plan_sha256: "b730baec53af1bca4e72f7d41cd3fe74535114d2c8ec0ff300cc734581327163"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5990a7c4b026237d4f2df76c0fc2672d000c615ed5591b33bcbe78f3dcbad3c5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "44c13dc347b4c23dd48140b510a9e2e40e3fd6c5f10dfadce3477f107b2316b0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "51f9679233e39e1587184611742171a45ecedf613a6ee829941e4b60a659c380"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "02bb6ee9b0c14d502f2e6a537ec25c572a2ce0fc082f9644cea196c4bc3eb09e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结音乐基础表征如何提升四声部音乐分离

> 英文题目：*[Stem Fission: Source Separation Using Pre-learned Embeddings](https://arxiv.org/abs/2612.27694v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[预训练](/audio-research-portal/papers/?concept=setting.pretraining)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.2/10 | 技术严谨 7.6/10 | 实验充分 7.5/10 | 清晰度 7.7/10 | 影响力 7.6/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Reuben Dunn：Meta
- Labinot Polisi：Meta
- Zhentian Qian：Meta
- Jiahui Cheng：Meta
- Gene-Ping Yang：Meta

## 📌 核心摘要

**问题与瓶颈：** 音乐源分离需要从 44.1 kHz 立体声混合中恢复人声、鼓、贝斯与其他声部，监督训练却依赖带干净分轨的多轨歌曲，这类数据远少于可获取的混合音乐。现有 Band-Split 与 RoFormer 类强分离器主要依赖分轨监督从零学习；预训练编码器此前多用于查询编码或冻结特征探针，少量条件化方案在强分离器上的收益有限，何种编码器能稳定受益仍未定。

**核心思路与方法架构：** Stem Fission 以 256 频带的跨注意力频谱特征压缩 Mel-Band RoFormer 为骨干，把冻结的 PupuM2D-Huge 多层频率感知表示经零初始化门控适配器注入第 1 阶段之前及 8 个阶段各自之后共 9 个位置。输入先经 44.1 kHz 复短时傅里叶变换（2,048 点窗、441 点步长，约 100 帧/秒），8 秒裁剪得 801 帧、每帧 1,025 个频点；256 个可学习频带查询跨注意力覆盖全部频点，对称解码器输出复掩膜后逆变换。冻结编码器接收 24 kHz 单声道对数梅尔谱，以 25 Hz 输出 8 个频带表示；系统汇集补丁嵌入与 32 个 Transformer 块共 33 个隐藏状态，每频带池化为 128 通道，插值到 100 Hz 后逐帧融合并广播到所有频带词元。参考配置可训练参数约 65.5M（分离器 57.4M、适配器 8.0M），另含 840M 冻结编码器；人声、鼓和贝斯各训练一个模型，“其他”由混合减去三者得到。训练采用三阶段课程：单遍基线、保持单遍输出等价初始化的三遍多输入多输出（MIMO）微调，以及分轨增强 MIMO 微调。

**关键实验与核心代价：** 在 MUSDB18-HQ 的 50 首测试曲上，按四声部联合丢窗的最严格 museval v0.4.1 协议，Stem Fission 的四声部平均分块信号失真比（cSDR）为 14.48 dB，高于 Logic Pro 的 11.72 dB，也高于 iZotope Photon 的 11.40 dB；按各声部单独评分协议，其平均 cSDR 为 14.97 dB，评测采用 8 秒重叠相加推理且不做测试时增强。三阶段课程完成后的最终模型相对单遍基线，使各声部单独评分平均 cSDR 从 13.72 dB 提至 14.97 dB（+1.25 dB）。在固定 46.7M 的 60 频带 Mel-Band RoFormer 的 15 轮单变量消融中，加入冻结 PupuM2D-Huge 相对无编码器对照使 MUSDB18-HQ 与私有评测集的整曲均值信号失真比（uSDR）从 8.80/8.13 dB 提至 10.03/9.29 dB，该收益以 840M 冻结编码器为代价。盲听研究收集 11 名听者的 330 条 1–5 星评分，Stem Fission 均值 3.89，高于 Demucs 的 2.85，与真实人声分轨的 3.86 差异未达统计显著。

**适用边界与深读导览：** 上述结论建立在约 17,000 首私有全分轨监督数据，以及冻结编码器所依托的约 100,000 小时无标签预训练音频之上；消融多在固定 46.7M 分离器、15 轮预算下完成。当分离器换成更强的 57M SFC-256 w512 且仅做 5 轮筛查时，编码器从 840M Huge 扩至 1.51B Giant 在 MUSDB18-HQ 上收益饱和、在私有评测集整曲均值 uSDR 上回落 0.20 dB，说明更大编码器并不保证增益。MUSDB18-HQ 仅 50 首测试曲，私有评测集 176 首（105 首含有效人声），主观盲听只覆盖 10 秒人声片段与 330 条评分，尚不能验证器乐主观质量、更长片段、其他音乐分布或完整四轨联合听感；各声部单独、五估计标准与四轨联合三种 museval 丢窗协议会改变均值，联合协议在 12,446 个 1 秒窗中丢弃 3,907 个，且额外丢弃者偏向稀疏高 SDR 段落，“其他”声部又只是混合减去人声、鼓和贝斯的残差，会继承前三者的误差。下文可重点核查不同丢窗协议下的可比性、编码器规模收益的饱和与回落、训练规模对条件化收益的边界，以及残差声部的误差传播。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 四声部音乐分离为何受限于带真值声部的数据规模

音乐源分离要把一首立体声混音拆成可单独使用的人声、鼓、贝斯和伴奏残差等声部。传统做法把这件事当作纯监督学习：训练时提供混音及与之一一对应的真值孤立声部，测试时再预测复数掩膜或波形。这样直接，却把模型对音色、和声、编曲和录音风格的认知限制在带完整声部的歌曲里；公开高质量分轨远少于可获得的混合音频，形成明显的数据量不对称。

频带建模提高了分离精度。Band-Split 与 Mel-Band RoFormer 一类模型把频率分带后交替做时间与频带注意力，使谐波等频率关系较远的频点可直接交互，MUSDB18-HQ 人声指标从低于 8 dB 推高到超过 13 dB；但这些系统绝大多数只用声部标注数据从零训练。固定分带边界还限制频率分辨率，逐带投影和掩膜估计的参数随频带数线性增长。频谱前端若只看幅值会丢相位，一维帧级编码器又会坍缩频率并受低帧率限制，难以支持高保真重建。

可用的大规模混合音乐恰适合自监督预训练。PupuM2D 一类音乐基础模型可在没有孤立声部标签的约 100,000 h、约 1,500,000 首音乐上预训练，并保留频率带表示。关键问题是：如何把冻结的 840M 参数编码器变成强分离器的有效条件信号，超越检索查询或伪标签的用途；以及收益能否在高容量分离主干、约 17,000 首自有分轨数据和迭代细化后仍然存在。Stem Fission 围绕这一组合问题展开，注意力块属于既有组件。

### 冻结 PupuM2D 特征驱动 SFC 分离主干的端到端路径

Stem Fission 接收 44.1 kHz 立体声混音，对整首歌按 8 s 窗口重叠相加推理；分离器以复数短时傅里叶变换（STFT）为输入，FFT 长度 2,048、跳步 441 个采样点，对应 100 Hz 帧网格和 1,025 个频点。8 s 片段有 801 帧。主干保留 8 个轴向 Transformer 阶段，宽度 512、8 个注意力头（每头 64 维）、旋转位置编码（RoPE）和 4 倍前馈网络，交替沿时间轴与频带轴做注意力。与逐带投影不同，前端采用交叉注意力频谱特征压缩（SFC-CA），只把频点压成 256 个可学习频带令牌，并在后端解码回 1,025 个频点，再做逆短时傅里叶变换（iSTFT）得到目标声部。

#### 一秒输入的张量路径

取一个 1 s、44,100 个采样点、双声道样本作贯穿例子。混音先变成约 101 帧 × 1,025 频点 × 2 声道的复数 STFT 张量；约 101 帧由每 8 s 801 帧的同一帧率推得，1 s 边界补齐方式原文未细述。每个 STFT 频率帧经共享卷积输入层投到内部宽度 192，256 个频带查询在每帧对所有 1,025 个频点作 8 头交叉注意力，经 SwiGLU 与投影后得到约 101 × 256 × 512 的频带令牌序列。该前端约 7,000,000 个参数，无条件时整个分离主干约 57,400,000 个参数。

该 1 s 样本另混为 24 kHz 单声道，经对数梅尔谱送入 25 Hz 的冻结 PupuM2D-Huge。约 25 帧中，每帧保留 8 个频率带、每带 128 信道，即 8 × 128 通道、合计 1,024 维；补丁嵌入加 32 个 Transformer 块共 33 个隐藏状态都先按频率带平均池化。33 个状态分别做层归一化，再由一个可学习的逐信道归一化指数权重在层间加权，线性插值到 100 Hz 的 STFT 网格。每个注入点的门控多层感知机把融合特征投到 512 维，使用核宽 3 的深度时间卷积和零初始化输出门，然后广播到当帧全部 256 个频带令牌，在首个轴向阶段前及每个阶段后共 9 处相加。

#### 多声部、残差与三次前馈

频带令牌依次经过 8 个轴向阶段，输出先解码成与输入同规格的复数掩膜，再乘到混音 STFT 并反变换，得到 1 s 立体声目标估计。模型对人声、鼓、贝斯各训练一个专用分离器；“其他” 采用残差方式，由混音减去这三个估计得到。训练后推理采用三遍带混合一致性的多输入多输出（MIMO）前馈反馈。这里的三遍是同一确定性网络在混合一致性约束下的重复前向；条件特征由冻结编码器的前向提取、线性插值和门控融合得到。第四遍及更多前向的设计与非显著性后果在后文说明。

### SFC-CA 前端与多层频率感知条件注入如何对齐

#### 学习频带划分

固定 Mel 分带先决定哪些频点属于同一个令牌，后续逐带投影与掩膜网络的参数量因而随频带数增长；SFC-CA 改让 256 个频带查询对每帧全部 1,025 个频点做交叉注意力。查询自带可学习的、以梅尔频率布局初始化的位置偏置，因而能按输入自适应地把频点分组，再用 SwiGLU 与 512 维投影形成频带令牌。解码端使用对称的 1,025 频点结构预测全分辨率复数掩膜，既保留相位信息，也把该前端压到约 7,000,000 个参数；相比固定分带在同配置下少 2.4 至 6.4 倍参数，这一点在消融中会直接检验。

#### 八个频率带表示的保留理由

一维帧级编码器通常把一帧压成一个向量且帧率较低，适合标签或检索，却把频率轴折叠掉；对分离而言，一个高频镲片谐波与低频鼓基频若被压进同一向量，重建时难以再区分。PupuM2D-Huge 在 25 Hz 每帧输出 8 个频率带表示，再乘 128 信道后形成 8 × 128 通道，插值到 100 Hz 后仍保有频率结构。层间融合对 33 层分别归一化后加权：每个注入位置先对每个隐藏层做归一化，再用逐信道归一化指数权重在 33 层间加权，之后过带核宽 3 时间卷积的门控多层感知机。这样不同轴向深度的分离器都能获得适合本层的语义尺度。

#### 零初始化门控与轴向主干

每个注入点输出都经过零初始化的门，训练开始时条件支路贡献为零，模型初始输出与无条件时的同一分离主干一致，从而避免大模型随机特征破坏收敛。训练后 9 处广播相加让频带令牌在每个轴向阶段都能读取同一帧的全局音乐上下文；256 个频带令牌共享同一条件向量，参数代价来自门控适配器约 8,000,000 个，加上分离主干的 57,400,000 个，原文合计记作约 65.5M 个可训练参数。840M 参数的编码器保持冻结，反向梯度只穿过门控层和分离器，预训练特征保持不变。

轴向注意力的作用是把时间与频率分开处理：时间轴注意力连接前后帧以利用节奏和持续音，频带轴注意力连接不同频带令牌以建模谐波和宽带瞬态。只在时间轴上做序列建模时，远处谐波缺少直接交互；把 1,025 个频点全压平则序列长度和参数量都会上升。SFC-CA 提供可学习频带，轴向阶段在 256 个频带令牌上交替关注两个轴，形成高分辨率频带主干。这里的主要权衡是质量优先于速度：冻结的 840M 编码器与三遍反馈都会增加推理开销；原文的定位是质量优先于速度，流式低延迟方案属于另一类设计目标。

### 三阶段课程、混合一致性 MIMO 与富数据优化

#### 私有分轨与三信号清洗

训练数据仅来自私有约 17,000 首 44.1 kHz 立体声无损分轨与母带混音；MUSDB18-HQ 与 MoisesDB 曲目在训练集之外，MUSDB18-HQ 测试集因此是分布外评测。原始多轨文件常有“Stem 1”、自由命名或重复乐器名。作者用 3 路独立信号清洗：在早期弱分离模型上训练的四分类器判断声源，大语言模型（LLM）解析文件名并映射到规范声部名，轻量音频标签模型 CED-Mini 直接听音频；只有高置信且彼此不冲突的标签才接收，任何冲突或歧义都丢弃。这里以精确率优先，必要时牺牲召回率，因为少量错标就会污染目标声部。

#### 三阶段课程与优化配置

本文的一个训练轮次指固定 2,048 次优化器更新、全局批大小 48，即 98,304 个 8 s 片段，约访问 1,500 首歌；因此 60 个训练轮次才约等于在 17,000 首歌上完整走 5 遍。第一阶段训练 60 个训练轮次（鼓取 45 个），每声部一个单遍模型，只用真实母带混音，跨曲重混和声部级增强安排在后续阶段。损失为波形 L1 加五尺度多分辨率复数 STFT L1；二维隐藏矩阵用 Muon 优化器，峰值学习率 \(6\times 10^{-4}\)，500 步预热，余弦降到 \(1\times 10^{-5}\)，其余参数用 AdamW，随机丢弃概率设为 0，采用 0.999 的指数移动平均（EMA），并在 8 块 H200 GPU 上启用 torch.compile。

第二阶段把已收敛的单遍检查点转换为三遍 MIMO：用零初始化的反馈投影与逐遍嵌入，在混合一致性约束下使起始步匹配原单遍输出，误差落在单精度浮点舍入范围，再只用真实混音微调 30 个训练轮次。三遍权重比 1∶2∶3，余弦学习率从 \(1.5\times 10^{-4}\) 降到 \(1\times 10^{-5}\)。第三阶段从第二阶段权重、EMA 和优化器状态继续，先以 1 个训练轮次从 \(1\times 10^{-5}\) 预热到 \(1\times 10^{-4}\)，再余弦降到 \(1\times 10^{-5}\)，训练 40 个训练轮次；每个片段施加一到四项声部感知增强，其概率依次为 35%、30%、20%、15%，增强池包括分声部增益、均衡、压缩、混响、宽度与声像、时间偏移、极性、±5% 时间拉伸、全局增益、左右声道交换以及部分或全部重混。

#### 冻结边界与为何分阶段

PupuM2D-Huge 在训练全程保持冻结，反向传播只更新分离主干的 57.4M 参数和适配器约 8.0M 参数，原文合计约 65.5M 可训练参数；预训练编码器作为冻结条件特征提供者，微调对象是分离主干和适配器。整个流程采用确定性前馈，三遍指同一确定性网络在混合一致性约束下重复前向；条件提取与融合均在前向完成。分阶段的原因是三遍 MIMO 每步耗时约为单遍的 1.39 至 1.51 倍，短筛中匹配算力时增益很小，所以先把单遍模型训稳，再启用 MIMO，最后才加入较慢的声部增强。人声分支在第三阶段之前还多做 5 个训练轮次的声部判别器延续，仅带来 +0.03 dB uSDR 的小幅变化，统计上不显著；鼓与贝斯跳过这一步。

### MUSDB18-HQ 四声部结果、评测口径与盲听验证

评测先固定口径。MUSDB18-HQ 测试集 50 首立体声歌曲完全不在训练中，私有评测集 176 首中有 105 首含有效人声；推理用 8 s 重叠相加、不做测试时增强，人声、鼓和贝斯由各自专用模型输出，“其他” 由混音减去三者。主指标为 museval v0.4.1 的按块复合信号失真比（cSDR），辅指标包括整曲平均 uSDR、SI-SDR、L1-SNR 与 SIR/SAR/ISR；消融则报告整曲均值 uSDR 并用歌曲聚类自助法给 95% 置信区间。

四声部平均先对每个声部求均值，再在四个声部间取宏平均；uSDR 先对每首歌得到整曲值，再跨歌曲用聚类自助法给区间。两种平均的分组单位分别是声部与歌曲。主结果同时报告各声部单独与四声部联合两套数；二者逐窗 SDR 相同，静音窗取舍不同。

主结果对照如下，列出两个关键口径及原文给出的主要对照；同条件排名以披露评测协议的条目为限，其余商业条目作为旁证。

| 系统或对照 | 原文直接披露的结果或比较 |
| --- | --- |
| Stem Fission（各声部单独口径） | 14.97 dB 平均 cSDR |
| Stem Fission（四声部联合最严口径） | 14.48 dB |
| BS-RoFormer L=12 | Stem Fission 比其高 +2.98 dB |
| Apple Logic Pro 13.0.1 | Stem Fission 比其高 +2.83 dB |
| iZotope Photon (4 Stem Ultra) | Stem Fission 比其高 +3.15 dB |
| Apple Logic Pro 13.0.1（四声部联合口径重评） | 11.72 dB；Stem Fission 比其高 +2.76 dB |
| iZotope Photon（四声部联合口径重评） | 11.40 dB；Stem Fission 比其高 +3.08 dB |
| Stem Fission 残差“其他” | 12.05 dB |
| 第一阶段→最终（平均 cSDR） | +1.25 dB 平均 cSDR 增量 |

这张对照显示，各声部单独口径下平均为 14.97 dB，四声部联合的最严口径仍为 14.48 dB；二者逐窗 SDR 相同，均值差来自静音窗取舍。原文特别指出 Logic Pro 与 Photon 是在相同 museval v0.4.1 代码下重评，因此可与联合口径并列；其余商业数字作为旁证。残差“其他” 达到 12.05 dB，省去第四个模型时仍保持可用质量；该方案以残差项实现，模型只为前三个声部训练专用分离器。

主结果柱形把四个分轨声部与平均并排展示；最右两枚蓝柱是 Stem Fission 的联合与单独口径，其余为已发表学术系统或商业系统，纵轴单位均为 dB。

![原论文 Figure 3：Four-stem MUSDB18-HQ cSDR (dB, 50 test tracks) comparing prior published baselines against Stem…](/audio-research-portal/images/papers/2612.27694/figure-1-71551ff0ec52508e.png)

*论文图 1：MUSDB18-HQ 四声部 cSDR 柱形比较及两种静音窗统计口径（原论文 Figure 3）。*

柱形横轴分为人声、鼓、贝斯、“其他” 和平均五组，每组最右两枚蓝柱对应 Stem Fission 的两种口径。明亮数字标在最右柱上，人声、鼓、贝斯、“其他” 和平均依次为 15.30、16.84、15.68、12.05 与 14.97；结合纵轴 dB，可读出原文关于四项分轨及平均均领先的结论。带星号的“其他” 是混音减去前三个估计的残差，该声部以残差方式得到，模型只为前三个声部训练专用分离器。柱高比较需同时考虑不同编码、静音窗规则和供应商报告口径。

#### 静音窗协议为何改变均值

同一逐窗 SDR 在 3 种 museval 规则下数值相同，差别只在丢哪些 1 s 窗。若每个分轨声部单独评分，仅当该声部参考或估计静音时丢窗；若四声部联合评分，只要任一声部静音就丢窗。原文统计 12,446 个窗：人声、鼓、贝斯、其他在单独规则下分别丢失 2,780、918、1,852、389 个，联合规则丢 3,907 个、约 31%，多丢掉的往往是稀疏而 SDR 高的片段，例如人声中位 SDR 18.93 dB 对保留窗 14.55 dB，贝斯 17.20 dB 对 15.25 dB，其他 15.50 dB 对 11.27 dB，因此歌曲中位数被人声 −0.75 dB、贝斯 −0.43 dB、其他 −0.78 dB。严格协议因此更保守；14.48 dB 与 14.97 dB 对应不同的丢窗规则。

#### 盲听只证明人声片段接近真值

客观指标与听感的关系需要盲听核验，作者另做盲听：11 位听众各给 10 首歌曲中的 30 个随机 10 s 片段评分，3 种系统每种 110 个评分，共 330 个 1 至 5 星评分。Stem Fission 均值 3.89（标准差 1.06），Demucs 为 2.85（标准差 1.29），差 +1.05 星，95% 置信区间 +0.81 至 +1.28，配对 Wilcoxon 检验为 \(p=1.3\times 10^{-11}\)，参与者层面 \(p=0.0039\)，胜负平 70/31/9；真值孤立人声 3.86（标准差 1.09），与 Stem Fission 差 +0.03 星，95% 区间 −0.15 至 +0.21，\(p=0.85\)，胜负平 30/47/33。

这组听测覆盖人声、10 s 片段、10 首歌曲和 11 位听众；330 个评分提供本样本内的听感证据，鼓、贝斯、其他和整曲长时间听感属于待验证范围。统计不显著表示在本样本中未观察到差异，结论限于本样本。主表同时列出商业产品自报数字与协议说明有限的条目，公平比较以原文标注的相同 museval 重评和协议说明为准。

### 条件编码器、频带前端、训练配方与迭代细化消融

消融分两类预算：编码器、前端、几何和上下文多为 15 个训练轮次即 30,720 次更新；训练配方、数据和细化筛选在 65.5M 参考配置上用 5 个训练轮次。除特别说明外只跑一个种子，95% 自助法区间反映歌曲间差异，训练随机种子方差另行评估；主要决策依据多基准一致大增益，对单项小波动作保守判断。

#### 条件编码器、容量与因果

先在固定 46.7M（正文简称 47M）的 60 频带主干上把编码器换成不同冻结特征，并保持 8 s 片段与 15 个训练轮次。柱形与误差棒给出相对无条件基线的配对 ΔuSDR：一维帧级编码器、多编码器合并与二维频率感知的 PupuM2D 同台比较，蓝色为 50 首 MUSDB18-HQ，橙色为 105 首私有含人声歌曲，误差棒是 95% 自助法置信区间。

![原论文 Figure 5：Paired ∆uSDR (dB, 95% bootstrap CIs) over the unconditioned 47M baseline across frozen pre-trained…](/audio-research-portal/images/papers/2612.27694/figure-2-eb873da76ca4a718.png)

*论文图 2：冻结预训练编码器相对无条件主干的配对增益与置信区间（原论文 Figure 5）。*

从左到右，ACE-Step VAE 的增量约 +0.36/+0.29 dB，MOSS-Music 约 +0.59/+0.26 dB，MusicFM 约 +0.68/+0.35 dB；把 MusicFM 与 MOSS 合并或三者全加，MUSDB 不升反低于 PupuM2D-Large，私有集也只到约 +0.40 dB。最右 PupuM2D-Large 与 PupuM2D-Huge 分别约 +1.06/+1.02 dB 和 +1.23/+1.16 dB，而且在两个评测集均最高。多编码器组合的收益低于 PupuM2D-Large；由于规模、预训练数据和目标函数同时不同，差异来源需要联合考虑。

条件编码器不仅看总体增幅，还要看容量交互、编码器继续放大与测试时因果干预；下面的原表汇集这些配对结果，并保留每行对应的基准、编码器参数和两个测试集。

| Study | Setting | Enc. | MUSDB | Priv. Eval | Paired ∆uSDR (MUSDB / Priv. Eval) |
| --- | --- | --- | --- | --- | --- |
|  | PupuM2D-Large | 403M | 9.85 | 9.15 | — |
| Scale (47M) |  |  |  |  |  |
|  | PupuM2D-Huge | 840M | 10.03 | 9.29 | +0.18 [+0.07, +0.33] / +0.14 [+0.02, +0.28] |
|  | PupuM2D-Huge | 840M | 11.64 | 10.34 | — |
| Scale (57M) |  |  |  |  |  |
|  | PupuM2D-Giant | 1.51B | 11.76 | 10.14 | +0.12 [−0.05, +0.30] / −0.20 [−0.37, −0.03] |
|  | 47M BS-60 (+H) | 840M | 8.80 →10.03 | 8.13 →9.29 | +1.23 [+1.06, +1.45] / +1.16 [+0.97, +1.36] |
| Capacity |  |  |  |  |  |
|  | 57M SFC (+H) | 840M | 12.14 →12.88 | 11.23 →11.61 | +0.73 [+0.28, +1.55]† / +0.37 [+0.20, +0.57] |
|  | Correct (MusicFM 30 s) | 330M | — | 8.47 | — |
| Causality | Wrong-song donor | 330M | — | 0.95 | −7.52 dB |
|  | Bypassed (zeroed) | 330M | — | −0.02 | −8.49 dB |

表中 47M 主干上由 Large 到 Huge 增加 +0.18/+0.14 dB；换到 57M SFC-256 w512 后，Huge 到 1.51B Giant 在 MUSDB 仅 +0.12 dB 且区间跨零，在私有集反而 −0.20 dB，继续放大编码器已不划算。容量交互显示加 PupuM2D-Huge 在 57M SFC 上平均记作 +0.73/+0.37 dB，但 MUSDB 增益受单首异常曲目影响，去掉该曲后是 +0.36 dB，较 47M 主干的 +1.23/+1.16 dB 小得多。最后三行在私有集做因果替换：MusicFM 30 s 正确条件为 8.47 dB，换错歌供体降至 0.95 dB，清零条件降到 −0.02 dB，支持增益来自编码器内容，与仅增加适配器参数的情形不同。单种子的歌曲区间与训练种子方差属于不同来源。

作者另以同种子比较冻结随机初始化与预训练 PupuM2D-Huge；随机初始化只比无条件多 +0.20/+0.12 dB，预训练比同种子随机初始化高 +0.96/+0.98 dB，三个种子相对无条件平均增益为 +1.20（标准差 0.04）/+1.14（标准差 0.03）。该对照区分预训练内容与额外增加 840M 特征提取器的作用。

#### 频带前端与几何

第二组消融区分频带数、前端和宽度。固定宽度 256、深度 8、15 个训练轮次时，按 Mel 频带数改变分别比较 SFC 与 Band-Split；右侧面板则在匹配结构下画出 SFC 相对 Band-Split 的增益及误差棒，蓝色为 MUSDB18-HQ，橙色为私有评测集。

![原论文 Figure 7：(a) Mel band count scaling at fixed width 256, depth 8 (15 epochs, uSDR): Band-Split saturates…](/audio-research-portal/images/papers/2612.27694/figure-4-f766fc803d6e65f1.png)

*论文图 4：频带数缩放曲线与 SFC 相对 Band-Split 的匹配增益（原论文 Figure 7）。*

左侧面板中，SFC 的实线与虚线在 60 到 256 频带持续上升，256 到 368 趋平；Band-Split 到 128 后增量明显变小。右侧五个匹配配置里，SFC 均为正增益，60、128、256 频带处的 MUSDB 增益约 +0.92、+1.26、+1.81 dB，以 256 频带最高，而 SFC 参数比 Band-Split 少 2.4 至 6.4 倍。增益随频带数增大而扩大，支持可学习频带查询在高频带分辨率下更有效，评估时需同时看参数与频带数。

频带数增加的代价与上限可从固定 Band-Split 的步进消融看清，下表保留参数增量、GPU 小时和两个数据集的配对增益。

| Front-End | Band Step | ∆Params | GPU-h | MUSDB ∆uSDR [95% CI] | Priv. Eval ∆uSDR [95% CI] |
| --- | --- | --- | --- | --- | --- |
| Band-Split (w256 d8) | 60 →128 | +18.3M | 51 →85 | +0.59 [+0.48, +0.71] | +0.43 [+0.31, +0.54] |
| Band-Split (w256 d8) | 128 →256 | +33.9M | 85 →208 | +0.15 [+0.02, +0.26] | +0.17 [+0.06, +0.27] |

表里 Band-Split 从 60 增至 128 频带增加 18.3M 参数、GPU 小时由 51 到 85，换来 +0.59/+0.43 dB；再从 128 增到 256 要再加 33.9M 参数与 85 到 208 GPU 小时，却只 +0.15/+0.17 dB，呈现明显饱和。原文另报告 SFC 从 60 到 128 仅增 0.6M 参数得 +0.93/+0.86 dB，128 到 256 增 1.1M 得 +0.70/+0.54 dB，256 到 368 仅 +0.12/+0.19 dB；这与曲线走势相吻合。因此 256 频带是文中采用的工作点，继续加频带在算力上不划算。

几何消融的收益更不平衡：60 频带下宽度 256 到 384 在 MUSDB 上对固定分带与 SFC 分别约 +0.71 与 +0.50 dB；SFC 在 256 频带下由宽度 384 到 512 的 MUSDB 区间跨零；深度 8 到 12 通常只有约 0.1 至 0.3 dB，内部宽度翻倍在大配置下可带来 +0.27/+0.33 dB，但再翻倍时私有集为 −0.06 dB。幅相分解、2 × 2 立体声头等替代方案与原设计持平或略降，BS-Locoformer、SCNet、BSMamba2 等屏幕则明确落后。整体采用宽度 512、8 层、256 频带和内部宽度 192，是质量与参数、算力之间的工程选择。

#### 训练配方与数据策略

训练配方在 65.5M 参考模型上用 5 个训练轮次筛选。左面板纵轴标为 Vocals SDR (dB)，比较逐项加 EMA、关闭随机丢弃、放大峰值学习率与组合；右面板纵轴为人声整曲均值 uSDR，沿课程从第一阶段基座、MIMO 转换、第二阶段微调到第三阶段增强。需要注意，原图注把左面板称为 uSDR，这与左面板纵轴标的 Vocals SDR (dB) 不一致；右面板才是 uSDR。左面板蓝色为 MUSDB18-HQ 评测，橙色为私有集，纵轴单位均为 dB。

![原论文 Figure 10：(a) Single-variable training recipe ablations (5-epoch screens, uSDR): EMA, removing dropout,…](/audio-research-portal/images/papers/2612.27694/figure-6-b054891e36c5a408.png)

*论文图 6：训练配方与课程 MIMO：左面板纵轴为 Vocals SDR (dB)、右面板为 uSDR；原图注把左面板写作 uSDR，与轴标签有出入（原论文 Figure 10）。*

左面板中普通参考在 MUSDB18-HQ 约 11.64 dB；单独加 EMA、关闭随机丢弃、或将学习率相对参考取值 0.0003 翻倍到 0.0006，都各有提升，组合配置达到 12.38 dB。横轴的 +EMA LR 4× 柱对应相对参考学习率 0.0003 取 4 倍，约 0.0012，也就是 0.0006 的 2 倍，并非在 0.0006 基础上再乘 4 倍；该柱从 +EMA LR 2× 的 12.19 dB 回落到 12.02 dB，显示相对参考过大的学习率会过冲，峰值需停留在适中位置。原文给出的组合相对普通参考增量为 +0.74/+0.71 dB，且每步耗时降到 0.88 倍。右面板第一阶段基座与零步 MIMO 转换都为 14.34 dB，说明转换保持单遍功能；第二阶段变 14.77 dB，第三阶段变 15.05 dB，对应第二阶段相对基座 +0.43 dB、第三阶段相对第二阶段约 +0.27 dB。右面板为整曲人声 uSDR，第三阶段 15.05 dB；主表人声 cSDR 为 15.30 dB，两者指标不同。

其他屏幕给出几条与 100 首歌曲小数据经验相反的结果。原数据规模下从零做跨曲重混会降低指标；伪标签自训练相对监督延续为 −0.13/−0.16 dB；标签保持增强做 20 个训练轮次时增益接近中性；目标质量过滤虽短期 +0.20/+0.13 dB，但会永久删掉安静或稀疏人声段落，故将其排除在流程外。声部感知增强在第三阶段第五个训练轮次先有 −0.17 dB 短暂下跌，到第 40 个训练轮次才转成对第二阶段约 +0.27 dB 的稳定增益。用 L1-SNR 替换重建损失使第五个训练轮次验证低 0.86 dB；启用 torch.compile 则把 8 卡训练提速 2.17 至 2.34 倍并把峰值显存降 25% 至 28%。

#### 上下文、整曲记忆与迭代细化

时间上下文与整曲记忆的单变量结果如下。表内比较在相同 8 s 训练与推理基线附近改变条件上下文或增加半秒级整曲记忆；理论上的干净人声上限仅用于诊断可达到的余量，部署输入以正常混音条件为限。

| 比较条件 | 两个评测集的配对结果 |
| --- | --- |
| MusicFM 条件窗口延长 | +0.09 / −0.01 dB |
| 理论上限的干净人声整曲记忆 | +0.13 / +0.09 dB |

MusicFM 把条件上下文从 8 s 扩到 30 s 在 MUSDB 只多 +0.09 dB，私有集基本为零；即使给理论上限的干净人声整曲记忆也只多 +0.13/+0.09 dB，低于作者设定的 +0.20 dB 采用门槛。30 s 训练片段对 8 s 也没有稳定增益，私有集的对照模型甚至为 −0.19 dB。由此，最终模型采用 8 s 输入与正常混音条件；长上下文和整曲记忆在这些匹配屏幕里剩余提升空间有限。该结论限于本组实验。

迭代细化先在短筛里评价从零训练三遍 MIMO：等步数比单遍高 +0.55 至 +0.57 dB，但每步贵 1.39 至 1.51 倍，匹配算力后只剩小而不稳的增益；携带草稿的方案在第三个训练轮次验证降 0.36 dB 而停止。对已收敛的 60 训练轮次模型做功能保持转换，第二阶段人声 +0.43 dB uSDR，第三阶段再加约 +0.27 dB。最终四声部模型按推理遍数看，平均 cSDR 从单遍 14.06 dB、两遍 14.84 dB、三遍 14.97 dB 升到四遍 15.01 dB；三遍比单遍多 +0.91 dB，第四遍只多约 0.05 dB 且区间跨零，而且第四遍复用第三遍嵌入、训练只覆盖到三遍，因此部署采用三遍。

### 复现前提、部署代价与未覆盖边界

#### 数据、权重与可复现性

复现需要完整数据、权重与训练配置。训练数据为约 17,000 首具完整真值声部的私有母带分轨，并配有三信号清洗流程来避免错标；该数据的公开可得性尚待确认，MUSDB18-HQ 和 MoisesDB 明确在训练之外。PupuM2D-Huge 是冻结的 840M 参数条件编码器，分离器另有约 65.5M 可训练参数；训练使用 8 块 H200 GPU，并以特定训练轮次定义、优化器分组、课程和 EMA 状态复现。作者代码、Stem Fission 权重和私有评测集的可获得性需以来源确认；原文提到的若干外部预训练检查点链接，其开源范围限于各自来源。

#### 推理速度与证据边界

部署代价同样清楚。对一首 3 min（180 s）歌曲分离全部四声部，三遍推理在 NVIDIA B300 GPU 上耗时 26.4 s，按 180 s ÷ 26.4 s 约为 6.8 倍实时速度；在 NVIDIA RTX PRO 6000 GPU 上为 71.8 s、约 2.5 倍实时速度。两者来自不同显卡，固定加速比仅适用于同一硬件比较；原文把这种较慢推理作为质量优先的直接代价。它报告的是离线分离耗时，流式分块延迟、前瞻窗口、批量并发吞吐与显存占用属于另行评测项。因此离线耗时与平均指标对应不同部署条件；实时会话延迟和在线服务成本需要单独测量。

证据边界还包括：绝大多数消融只跑一个训练种子，95% 区间反映歌曲间自助法差异；三个种子只在 47M 重跑上测到 0.03 至 0.04 dB 的差异，5 个训练轮次筛选和更大模型的种子方差尚待测量。残差“其他” 省掉第四个模型，但在“其他” 本身安静或稀疏时继承三个被减模型的误差。盲听覆盖人声 10 s 片段与 330 个评分；鼓、贝斯、其他、长程序列与整体音乐性属于待验证范围；客观结果又受静音窗丢弃、厂商协议披露程度与不同硬件评测影响。

因此，这篇工作最有力的可迁移结论是：在数据丰富、允许离线且需要高音质时，冻结的频率感知音乐基础特征配合零初始化多层门控，能稳定增强强频带分离器；同时，三阶段课程、算子优化和三遍 MIMO 有可测但成本不一的额外收益。结论范围限于上述配置；其他一维编码器、长上下文与低延迟流式部署需要各自评测。复现时应按原文保留两种静音窗口径、配对自助法、随机初始化对照和未披露的缺值；参数项以原文为限，温度等原文未列项保持缺失。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：44.1 kHz 立体声混音；FFT 长度 2,048、跳步 441 个采样点、帧率 100 Hz、1,025 个频点，8 s 片段 801 帧，1 s 按同口径约 101 帧；SFC-CA 输出 256 个频带令牌、宽度 512；条件分支输入 24 kHz 单声道对数梅尔谱、25 Hz、每帧 8 个频带 × 128 信道，并插值到 100 Hz；复数掩膜经逆变换重建立体声波形。码率未披露，训练数据为无损；前瞻窗口、流式延迟与显存未报告。
- **训练与评测数据**：约 17,000 首私有 44.1 kHz 立体声无损歌曲及完整声部母带，经四分类弱分离器、大语言模型文件名分类器与 CED-Mini 音频标签三路高置信一致性清洗；前两阶段只用真实混音，第三阶段加入声部增强。MUSDB18-HQ 与 MoisesDB 均不参与训练；评测为 MUSDB18-HQ 测试 50 首和私有 176 首，其中 105 首含有效人声。
- **算力与训练耗时**：训练在 8 块 NVIDIA H200 GPU 上启用 torch.compile；PupuM2D-Huge 的约 100,000 h 自监督预训练算力未披露，本工作冻结使用。推理报告 NVIDIA B300 GPU 上 3 min 整曲耗时 26.4 s、NVIDIA RTX PRO 6000 GPU 上耗时 71.8 s；三个阶段分别为 60、30、40 个训练轮次，每个训练轮次固定 2,048 次更新和全局批大小 48。
- **核心超参数与配置**：第一阶段单遍 60 个训练轮次（鼓 45 个），损失为波形 L1 加五尺度多分辨率复数 STFT L1；Muon 峰值学习率 0.0006、500 步预热、余弦降至 0.00001，其他参数用 AdamW，随机丢弃概率 0，EMA 系数 0.999。第二阶段 30 个训练轮次的三遍 MIMO，遍权重 1∶2∶3，学习率 0.00015 降至 0.00001；第三阶段 40 个训练轮次声部增强，预热至 0.0001 再降至 0.00001。主干宽 512、8 头、8 层，SFC 内部宽 192、256 频带。原文未报告温度；该确定性推理路径不含按温度随机采样。
- **推理速度与部署开销**：模型含冻结 PupuM2D-Huge 约 840M 参数及约 65.5M 可训练参数；推理用三遍 MIMO、8 s 重叠相加、无测试时增强。分离 3 min 整曲四声部，在 NVIDIA B300 GPU 上 26.4 s、原文实时因子 6.8×；在 NVIDIA RTX PRO 6000 GPU 上 71.8 s、实时因子 2.5×。第四遍只再增约 0.05 dB 平均 cSDR 且不显著，故采用三遍；流式前瞻、显存和并发吞吐未披露。
- **开源产物与协议状态**：未能确认作者是否公开代码、Stem Fission 权重、私有训练数据或私有评测集，不能声称整套系统可直接获取；原文引用的 PupuM2D、CED-Mini 等外部检查点链接只说明论文提及该资源，不证明作者交付或当前可达。论文没有给出可核验的作者完整仓库地址。
- **附录与补充材料要点**：附录 A 至 F 给出编码器骨干、容量与因果对照，随机初始化复现实验，频谱前端及频带、宽度、深度消融，时间上下文与整曲记忆，训练配方和数据策略，三遍 MIMO 从零训练与收敛模型转换对照，以及四声部完整 uSDR、SI-SDR、L1-SNR、SIR/SAR/ISR 和 museval 三种静音窗协议分析；多数消融为单种子。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.27694v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同协议四轨联合平均 cSDR 为 14.48 dB，高于 Logic Pro 重算 11.72 dB、Photon 重算 11.40 dB 和 Sparse HT Demucs 的 9.27 dB；逐轨独立为 14.97 dB。

- 核心优势：在固定 46.7M 基线中，冻结 PupuM2D-Huge 使 MUSDB18-HQ 与私有集 uSDR 分别提高 +1.23 与 +1.16 dB 且 95% CI 不含 0，并报告匹配随机初始化单点对照。

- 核心优势：11 名听者、330 条评分的盲听显示 Stem Fission 均值 3.89 高于 Demucs 的 2.85，并与真实分轨的 3.86 在统计上不可区分。

- 主要短板：57M 强基线短轮筛查中，编码器由 Huge 扩至 Giant 在 MUSDB18-HQ 仅获 +0.12 dB 且 CI 含 0、私有集却回落 0.20 dB，强模型增益还对单个离群点敏感，说明并非所有设置均获益。

- 主要短板：匹配随机初始化对照仅有单种子且为 2 卡对 4 卡，部分关键消融只跑一次或采用 5 轮短预算，小幅差异的稳健外推证据不足。

- 主要短板：盲听仅覆盖 10 秒人声片段与 330 条评分，未验证鼓、贝斯或整曲联合听感；残差“其他”还会继承前三者的分离误差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
