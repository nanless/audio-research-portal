---
title: "DragAV: Motion-Controllable Joint Audio-Video Generation"
date: 2026-12-23
draft: false
tags: [音视频生成, 多模态学习, 数据集, 基准测试]
categories: [论文速递]
description: "DragAV 将点轨迹分别压成视频运动记忆标记和按 40 Hz 对齐的音频运动学标记，并用注意力对应损失与运动致声数据训练，在自建基准上同时降低运动与声音时点误差，但受固定短时长画幅、不含语音及非等算力比较限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34078"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "DragAV：用点轨迹同时约束视频运动与声音时点"
paper_digest_original_title: "DragAV: Motion-Controllable Joint Audio-Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34078v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34078v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34078v1.pdf"
paper_digest_version_manifest_sha256: "e5f4baa096df2b43a906838b5bcdc1e55c24292900aff49fddc30949e5d641eb"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DragAV 将点轨迹分别压成视频运动记忆标记和按 40 Hz 对齐的音频运动学标记，并用注意力对应损失与运动致声数据训练，在自建基准上同时降低运动与声音时点误差，但受固定短时长画幅、不含语音及非等算力比较限制。"
paper_digest_reader_sections: [{"heading":"视频轨迹为何必须同时进入音频时钟","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双路运动条件如何汇入单流扩散变换器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"运动记忆与形变残差如何压缩视频条件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频专属运动学标记与一秒端到端张量流","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"对应监督、流匹配目标与反向采样","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"DragAV-Bench 上的主比较与公平性边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"各组件的消融收益与音频引导代价","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"数据集筛选、评测混淆与复现前提","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Guangzhao Li"},{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Jiaming Wang"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Huayu Zheng"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Qingyan Wei"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Xiufeng Song"},{"affiliations":["Hong Kong Polytechnic University"],"name":"Yunan Ding"},{"affiliations":["Shanghai Innovation Institute","Xi’an Jiaotong University"],"name":"Chaoyang Zhang"},{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Xiaohong Liu"}]
paper_digest_abstract_sha256: "9c5eccf1d5360743809679959f0826c5f4d8ded824bc8b30ca7d332c889aa9ed"
paper_digest_sidecars: {"citation.bib":{"sha256":"5e6a5210b89d91399800d47613e8ab8b7ae966cc2f14a69d0b19fbef1156b1ce","url":"/audio-research-portal/client/papers/2026-12-23/2612-34078/citation.bib"},"citation.json":{"sha256":"ac9c54bbed33a9872f75e5ffc51cee1e1efc65a99ba9666c5d350d3000059f5d","url":"/audio-research-portal/client/papers/2026-12-23/2612-34078/citation.json"},"citation.ris":{"sha256":"b37eb890ff5f94f95181f66fc07cffea12a4c8887c5fa2ac416729aff89d1705","url":"/audio-research-portal/client/papers/2026-12-23/2612-34078/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"dfcecb5ac567e1cab34b35f2e422284358c413c10bd3ee6b15302c4acca3ece2","url":"/audio-research-portal/client/papers/2026-12-23/2612-34078/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e81f0bde41abf4ecdca25b79b95b227b5884b3cdc2f09c0e034335b0b6f5b3a4"
paper_digest_api_reader_plan_sha256: "d5b49c9fd1746f1a6797ff43a00da80e0e0ac9a0656c87be84e2a929d0d6cda4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "96f2ca22a33c8342e8ffb4667b271fa9b6934ebe6cf4953b912c388f73070ba5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5228ea17a91a1f422af25a871c7aa86eb90c9af3ae9b1942fe5ee3ce209ed7c3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ef5e90b9893efdd5eee475a22cddcd30731f8c92d2b2f4d9590d7ed0b000481c"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b5363d3772ccf412b089cf93bb2072f58c94b981e036d40857c2d908cfe8c244"
paper_digest_api_reader_resource_count: 8
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 DragAV：用点轨迹同时约束视频运动与声音时点

> 英文题目：*[DragAV: Motion-Controllable Joint Audio-Video Generation](https://arxiv.org/abs/2612.34078v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.5/10 | 技术严谨 7.1/10 | 实验充分 7.3/10 | 清晰度 7.2/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Guangzhao Li：Shanghai Jiao Tong University；Shanghai Innovation Institute
- Jiaming Wang：Shanghai Jiao Tong University；Shanghai Innovation Institute
- Huayu Zheng：Shanghai Jiao Tong University
- Qingyan Wei：Shanghai Jiao Tong University
- Xiufeng Song：Shanghai Jiao Tong University
- Yunan Ding：Hong Kong Polytechnic University
- Chaoyang Zhang：Shanghai Innovation Institute；Xi’an Jiaotong University
- Xiaohong Liu：Shanghai Jiao Tong University；Shanghai Innovation Institute

## 📌 核心摘要

**问题与瓶颈：** 联合音视频生成若只把点轨迹接入视频令牌，画面运动虽能被约束，声音却只能经由共享 Transformer 间接接收运动信息，撞击、摩擦等声音事件容易偏离轨迹对应的时点。公开数据中，许多音频是语音、对话或音乐，与可见运动关系有限；同时，缺少参考音频时也难以检验生成声音是否随指定运动出现。DragAV 的输入是首帧、文本和带可见性标记的二维点轨迹，输出为 124 帧、24 fps 的视频与 32 kHz 立体声音频，要求视频和声音共同遵循给定运动。

**核心思路与方法架构：** DragAV 在 MiniMax-H3 单流音视频扩散 Transformer 中，把同一轨迹分别送入两种模态的原生令牌网格。视频侧先由冻结的视频 VAE 编码轨迹渲染图，按轨迹描述符聚成 16 组并逐潜帧形成运动记忆令牌，再做 \(2\times2\) 空间池化，把每潜帧条件令牌由 264 个压到至多 82 个；首帧信息还沿轨迹以门控残差注入目标视频令牌。训练时，对已离开起点的轨迹点读取其在第 35、36、48 个 Transformer 块中对首帧令牌的注意力，并以起点位置分布施加交叉熵；该损失只在训练期使用，不增加推理模块。音频侧从点位移计算速度、加速度、方向反转、可见性变化等逐帧特征，插值到 40 Hz，经两层时间卷积得到运动学令牌；这些令牌只对音频令牌可见，并以零初始化门控接入额外注意力分支。训练采用流匹配目标加对应损失，用低秩适配微调底模。推理取 30 步，对音频速度施加 \(w=5\) 的轨迹条件引导，因此每步增加一次无轨迹前向。

**关键实验与核心代价：** 在 DragAV-Bench 的 1,000 段、200 类发声物体片段上，DragAV 的端点误差 EPE 为 7.65 px，低于 Wan-Move 的 17.21 px；其音频—运动接触分数 AMC 为 0.406，高于 AVControl 的 0.167；事件时序误差 ETE 为 101 ms，短于 AVControl 的 204 ms；FVD 为 66.2，低于可见基线中同列最低的 H3 的 106.3。其 FAD 为 0.215，高于 H3 的 0.129，说明音频分布质量并非全面领先。消融中，去掉运动学令牌使 AMC 从 0.406 降至 0.281、ETE 从 101 ms 升至 142 ms，而 EPE 与 FVD 仅小幅变化；去掉对应损失使 EPE 从 7.65 px 升至 9.71 px、FVD 从 66.2 升至 78.9；稠密条件虽保留相近音频指标，却把每潜帧条件令牌从至多 82 个增至 264 个。\(w=5\) 相对 \(w=0\) 改善 AMC 与 ETE，却使 EPE 从 7.50 px 变为 7.65 px。24 名参与者、每个基线 50 个样本的二选一强制选择研究给出 78.4% 的总体胜率，但可见结果未给置信区间。

**适用边界与深读导览：** 这些结论限于 5.2 s、704×384、二维像平面轨迹和由可见运动直接产生的非语音声音；训练与筛选流程排除或弱化了语音、音乐与无关音频，模型在自然混合声、画外声和深度运动上的表现仍缺证据。论文称 DragAV-500K 为公开数据集，并称其为同类首个完全开源数据集；可见原文未说明下载内容、许可、DragAV 代码或权重。深读时应重点核查两种模态如何各自“看见”轨迹、注意力对应损失在训练期的作用，以及 AMC 与 ETE 在错位音轨、视频退化和生成分布差异下能否支撑跨方法结论。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/guangzhaoli/DragAV> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 代码相关资源：<https://github.com/guangzhaoli/DragAV.git> → <https://github.com/guangzhaoli/DragAV> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 代码相关资源：<https://github.com/aigc-apps/VideoX-Fun.git> → <https://github.com/aigc-apps/VideoX-Fun> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 代码相关资源：<https://github.com/aigc-apps/VideoX-Fun> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：Apache-2.0

- 代码相关资源：<https://github.com/huggingface/diffusers> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/guangzhaoli/DragAV> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 数据相关资源：<https://huggingface.co/datasets/guangzhaoli/DragAV-500K> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/MiniMaxAI/MiniMax-H3> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视频轨迹为何必须同时进入音频时钟

联合音视频生成常被描述为“给定文字和首帧，同时产出画面与声音”。文字提示能指出动作类别，对物体路径、速度、急停和碰撞时刻的约束较粗。声音事件常落在运动突变处：碰撞、摩擦、滚动和切割的起始时刻与速度变化相关，因此画面单独受控时，音频的自然度与时点一致性需要分别检验。

文章把输入具体化为一段首帧图像、一个文字提示和一组点轨迹。每个点在各视频帧有二维位置与可见标志；相邻 2 帧均可见时计算位移，再结合视频帧率估计速度、加速度与减速度。轨迹还给出反向运动比例、速度加权质心及出现或消失比例，这些量被线性插值到 40 Hz 的音频潜在时钟，成为音频可直接读取的运动学信号。

轨迹若仅编码进视频标记，音频需要先从画面潜变量推断物体何时急停，再由该推断决定冲击声起点，推断链条较长。训练数据若多为旁白、音乐或画外声，这种对应关系更难学习。文章因此同时处理三件事：在视频侧压缩轨迹条件，在音频侧提供音频帧率的运动学标记，并筛选声音由可见动作直接产生的样本与相应评测。

### 双路运动条件如何汇入单流扩散变换器

DragAV 以 MiniMax-H3 为基础模型，整体包含文本编码器、视频变分自编码器（VAE）、音频 VAE、一个单流音视频扩散变换器（DiT）和两路解码器。文本编码器与两个 VAE 保持冻结；运动记忆模块、运动学编码器和融合门控从零训练，基础 DiT 通过低秩适配（LoRA）微调。输入为首帧、文字和点轨迹，输出是 124 帧画面与同步双声道音频。

沿整体结构可以确认三组编码、单流去噪和两路解码的分工，再观察每一路运动条件落在哪个时间网格上。

![原论文 Figure 2：Overview of DragAV. Given a text prompt, a first frame, and point trajectories, we encode the…](/audio-research-portal/images/papers/2612.34078/figure-2-69c98ff8f3541596.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：双路运动条件经运动记忆与运动学编码汇入单流音视频扩散变换器的结构示意（原论文 Figure 2）。*

该结构把视频与音频放在同一个 DiT 中联合去噪：文本标记、干净首帧标记、运动记忆与池化条件、加噪音频标记、加噪视频标记依次排进序列，运动学标记附在序列末端。音视频标记共享旋转位置编码（RoPE）的时间轴；除运动学标记外，其余标记维持基础模型的可见关系。运动学标记只允许音频标记读取，且自身只关注自身，视频分支因此保持原有条件关系。

视频侧还有两类机制在条件标记数量之外改善控制：第一类沿轨迹把首帧隐藏状态双线性形变到目标位置，作为受覆盖度约束的残差加回视频标记；第二类在若干中间层用注意力监督，把当前视频标记对首帧起始位置的对应关系显式拉近。前者推动外观沿运动迁移，后者改善内部对应，二者都在去噪主干内工作；最终视频与音频分别经各自 VAE 解码为帧序列和立体声波形。

### 运动记忆与形变残差如何压缩视频条件

#### 条件压缩与外观形变

最直接的轨迹条件是把每个时刻的点画成独立颜色圆盘，得到与视频同尺寸的轨迹渲染视频，再由冻结的视频 VAE 编码。设渲染视频为 \(R(P)\)，经编码与线性投影后得到 \(c=W_c E_v(R(P))+e_c\)，其中 \(e_c\) 是可学习的类型嵌入。此时每个视频标记都带一个条件向量，位置与目标视频标记对齐；每潜在帧有 264 个条件标记，序列长度接近翻倍。

文章利用同一物体上的点往往一起运动这一事实，先把每个点的可见位置按潜在帧取平均，并把位移路径与起始位置拼成描述量，再做 \(G=16\) 组的 k-means 聚类。对每组、每个潜在帧，把所有可见点所在位置的条件向量取平均，加上组嵌入，得到运动记忆标记；其 RoPE 位置放在该组质心。若该组在某潜在帧无可见点，则该帧省略对应标记。组平均主要保留运动，外观需要另由形变残差迁移；因此还要在每潜在帧对原条件网格做 \(s=2\) 的 2×2 平均池化，产生 11×6=66 个池化标记。这样每潜在帧最多有 16+66=82 个条件标记，相较 264 个明显压缩；完整片段 37 个潜在帧的条件位置由 9,768 个降至最多 3,034 个。

形变残差在块 0、10、20、30、40 前运行：对目标标记覆盖到的轨迹点，把首帧隐藏状态沿轨迹双线性分配到目标位置，并按所有点的覆盖权重归一化。若目标标记的覆盖度为 \(ρ_i\)，则把形变后的隐藏状态与当前隐藏状态之差乘以零初始化门控后作为残差加回。零初始化使训练起点保持基础模型行为；随着训练推进，残差只在有轨迹覆盖的位置搬移首帧外观，直接作用于现有视频标记。

### 音频专属运动学标记与一秒端到端张量流

#### 从逐帧速度到音频时钟的运动学标记

音频侧直接由逐点位移构造特征。对每个在相邻帧均可见的点，文章用位移 \(d_f^k\) 的大小乘视频帧率得到速度，再用相邻 2 帧位移向量之差乘帧率得到加速度，位置按画面宽度归一化；随后在每帧内汇总平均与高分位速度、平均与高分位加速度、平均减速度、反向运动比例、速度加权质心、可见与出现/消失比例以及速度的时序差分。原表以 13 项列出这些量，其中质心占两个坐标，部分统计还经过对数压缩。汇总后的逐帧特征被线性插值到 40 Hz 音频时钟，送入两层一维卷积与一个线性层组成的编码器，每音频帧输出一个运动学标记。

该标记的 RoPE 使用对应音频帧的时间索引，其余坐标取左、右声道标记的中点。可见性通过掩码实现：其他标记仍关注原序列，音频标记同时计算原序列与运动学标记的注意力，再用零初始化的逐头门控混合两者。训练开始时音频输出与基础模型一致；新增参数来自编码器、类型嵌入、门控与调制偏移，运动学标记自身只关注自身。

#### 标准片段的序列与解码路径

以原文给出的标准 124 帧片段为例，视频在 24 fps 下输入，704×384 画面经空间步长 16 的 VAE 编码，再做 2×2 分块后每潜在帧有 22×12=264 个视频标记；标准片段对应 \(T=37\) 个潜在帧。首帧提供 264 个干净标记，目标视频每潜在帧提供 264 个加噪标记，轨迹条件的记忆与池化结果每潜在帧最多 82 个。音频 VAE 把 32 kHz 双声道波形压成 32 通道、40 Hz 的潜在表示，左、右声道分属两组标记；运动学标记每音频帧一个，附在序列末端。主干对视频和音频各输出同形状的速度场，解码端把音频潜在表示还原为双声道波形，把视频潜在表示还原为帧序列。

### 对应监督、流匹配目标与反向采样

#### 流匹配与对应监督

训练采用流匹配。对干净视频或音频潜在表示 \(x_0\)、噪声 \(ε\) 与噪声水平 \(σ∈[0,1]\)，先构造 \(x_σ=(1-σ)x_0+σ ε\)，模型预测从噪声指向干净表示的速度 \(u=x_0-ε\)。视频与音频速度误差按权重相加，另加轨迹对应损失；音频权重为 1，对应损失权重为 0.05。视频与音频标记由此共同更新 DiT 的 LoRA 参数，新模块同时从零学习；文本编码器与两个 VAE 保持冻结。训练时以 5% 概率丢弃全部轨迹输入，使模型也学会无轨迹预测，并以 10% 概率独立丢弃运动学标记。

对应损失解决的是“当前视频标记应把注意力投向首帧哪个位置”。对已离开起始块且仍然可见的点，其目标潜在帧所在视频标记成为查询；目标分布把该点在首帧的起始位置双线性分到最近的四个首帧标记。多个点落入同一查询时对目标取平均，每片段最多保留 1,024 个查询。在选定的第 35、36、48 块，计算该查询对所有首帧标记的注意力，先按注意力头平均，再与目标分布做交叉熵。该损失约束训练时的内部注意力，推理阶段沿用基础网络；静止不动的点被排除在监督之外。

#### 反向采样与训练代价

反向采样与上述加噪方向相反：推理从高斯噪声开始，用采样器积分 30 步预测的速度，对应损失此时关闭。音频还采用分类器无关引导，权重 \(w=5\)；每个去噪步分别计算带轨迹与去掉全部轨迹条件的音频速度，再按差值修正音频速度，视频仍使用条件速度。因此一个引导步包含两次前向。训练在 16 个 GPU、批大小 16 下进行一轮；完整模型每训练步约 16.1 s。该数值衡量训练吞吐，单条音频的生成时延需另行实测。

### DragAV-Bench 上的主比较与公平性边界

评测使用 DragAV-Bench 的 1,000 个片段，覆盖 200 类发声物体且每类不超过 30 个；这些样本排除在训练之外。每段长 5.17 s、24 fps，含首帧、字幕与 64 个物体点加至多 256 个格点，另有 1,500 个密集轨迹点留给评分。基准限制每段由一个移动物体产生离散声音事件，并避免语音、音乐和背景噪声。端点误差 EPE、音频—运动接触分数 AMC 和事件时点误差 ETE 分别检查画面是否沿轨迹、音频谱通量是否随轨迹加速度变化、声音事件是否落在运动事件附近；FVD、PSNR、SSIM、FAD、CU 与 PQ 则补充画质和音质代理指标。

所有方法使用同一首帧、文字与逐片段随机种子；接受轨迹输入的方法收到同一组轨迹。各方法先在原生分辨率、帧数与采样设置下生成，再统一转到 704×384、124 帧、24 fps 与 32 kHz 双声道后评分。Wan-Move 与 ATI 原生为 81 帧、16 fps 的视频模型，仅输出视频；AVControl 让轨迹控制视频，音频来自基础模型；MOVA、LTX-2 与 H3 以首帧和文字为输入。各模型的参数量、采样步数和引导方式不同，因此这是输出格式受控的横向比较，训练量与推理算力各有差异。

#### 主表上的运动与声音指标

下面只摘录原文正文中带单位的运动与端点对照；破折号表示原文未报告或不适用。

| 方法或参考 | 端点误差 EPE↓ | 音频—运动接触分数 AMC↑ | 事件时点误差 ETE↓ |
| --- | --- | --- | --- |
| TI2AV 模型 | 81.45–103.51 px | 0.054–0.080 | — |
| 静态视频（参考） | 74.38 px | — | — |
| Wan-Move 与 ATI | 17.21 和 33.33 px | —（仅输出视频） | — |
| AVControl | 39.70 px | 0.167 | 204 ms |
| DragAV | 7.65 px | 0.406 | 101 ms |
| 真实音频（参考） | — | — | 97 ms |

表中的 EPE 与 ETE 均把单位随数值写出，AMC 为无量纲相关系数。Wan-Move 与 ATI 能把 EPE 降到 17.21 px 和 33.33 px，同时只输出视频；AVControl 的 AMC 为 0.167，但 204 ms 的 ETE 已接近把另一片段音频拿来时的 208 ms。DragAV 的 AMC 为 0.406，ETE 为 101 ms；这组结果表明收益同时来自音频侧直接读取轨迹与画面贴合轨迹。

原文主对照还给出：DragAV 的 FVD 为 66.2，PSNR 为 20.76，SSIM 为 0.691，PSNR 与 SSIM 略高于视频专用的 Wan-Move；FAD 为 0.215，在展示行中高于 H3 的 0.129；CU 与 PQ 分别为 6.51 与 7.03，高于有音频输出的其他基线。FAD、CU、PQ 是基于 CLAP 嵌入或 Audiobox Aesthetics 的神经代理，与人工听测各有侧重；在展示行中，DragAV 的 FAD 高于 H3 的 0.129，因此音频质量呈现互有高低的格局。

#### 定性接触与人工偏好的边界

主表之外，定性对照用于观察拖拽规定的接触时刻能否在画面和声音中出现，整体结论仍以统计评分为据。

![原论文 Figure 5：Qualitative comparison on two clips of DragAV-Bench.](/audio-research-portal/images/papers/2612.34078/figure-5-b4f9b75fae2ef369.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 5）

*论文图 5：曲棍球接球与高尔夫挥杆两组样本上各方法的定性帧对照（原论文 Figure 5）。* **图文编号说明：** 封存PDF第5图的图注与像素确为上述定性帧对照；但同源正文另有“Figure 5 shows the same trend: only DragAV 74.6 to 66.2, while the audio metrics barely change.”，其中74.6→66.2对应正文消融的FVD数值。来源内部存在Figure 5指代冲突，不能从本定性图读取该消融数值，量化结论应以正文消融表为准。

在两段基准样本中，所有方法收到相同首帧和文字，AVControl 与 DragAV 还读取轨迹。第一段标出接触时刻为 1.2 s，LTX-2 出现“手套不动”，H3 出现“额外声音”，AVControl 出现“接球时无声”；第二段标出 3.0 s 接触，LTX-2 与 H3 在 1.8 s 附近出现“未挥杆”，AVControl 出现“周期性点击声”。DragAV 行显示接球动作在接触前后完成，以及高尔夫球杆从后摆到击地的连续姿态，与轨迹在对应时刻的急停或转向相吻合。这些可见案例提供直观示例，整体结论仍以 1,000 段统计评分为据。

人工评估采用两选一强制选择（2AFC），24 名参与者对每个基线各比较 50 个样本，在轨迹跟随、音画一致和整体质量上偏向 DragAV 的比例为 78.4%。该结果提供了神经指标之外的人工证据；原文未报告逐指标置信区间或各方法独立 MOS，因此应把它看作有限规模的总体偏好，对每个属性的精确排序保持谨慎。

### 各组件的消融收益与音频引导代价

#### 记忆、对应损失、音频运动学与数据的分离作用

所有消融变体使用相同训练步数。用整格条件替代运动记忆时，每潜在帧条件标记从 82 个回到 264 个，16 个 GPU 上的每训练步耗时由完整模型的 16.1 s 增到 22.8 s；EPE 为 8.83，FVD 为 74.6，均差于压缩后的完整模型，而 AMC 为 0.403、ETE 为 102 ms，与完整模型接近。可见压缩主要节省序列与训练成本，视频对应还略有改善，音频时点与完整模型接近。

去掉轨迹对应损失后，EPE 升到 9.71，FVD 升到 78.9，但 AMC 为 0.404、ETE 为 102 ms，几乎不变。这说明该损失约束的是当前视频标记与首帧起始位置的内部对应，作用集中在视频内部对应。去掉运动学标记则相反：EPE 为 7.68、FVD 为 66.4，画面指标接近完整行，AMC 却降到 0.281，ETE 升到 142 ms，FAD 为 0.241；音频专属通道的作用被清楚隔离出来。

改在 VGGSound 上以相同训练步数训练时，AMC 仅为 0.071、ETE 为 263 ms，FVD 为 118.7、FAD 为 0.412，均明显退化；EPE 也升到 10.94。这一行同时改变数据分布与声音—运动对应关系，归因应视为整体数据条件变化；它支持文章的核心数据假设：若音频主要来自旁白、音乐或画外声，新增的音频通道也难以学到可靠的时点对应。

#### 音频引导的收益与代价

下表固定同一模型与噪声，只改变推理时音频引导权重；EPE、ETE 与去同步量越低越好，AMC 越高越好。

| Metric | w = 0 | w = 5 |
| --- | --- | --- |
| EPE↓ | 7.50 | 7.65 |
| AMC↑ | 0.338 | 0.406 |
| ETE (ms)↓ | 118.5 | 101.0 |
| DeSync (s)↓ | 0.252 | 0.184 |

权重从 0 增至 5 后，AMC 从 0.338 升到 0.406，ETE 从 118.5 ms 降到 101.0 ms，去同步量从 0.252 s 降到 0.184 s；视频 EPE 却从 7.50 px 略升到 7.65 px。也就是说，音频引导用很小的视频轨迹代价换取声音时点改善；由于它只改写音频速度，画面变化只可能是联合去噪中的间接影响。权重为 0 时，AMC 0.338 也约为 AVControl 的 2 倍，说明收益首先来自训练与结构，引导是在此之上的推理强化。

#### 对应监督是否真的改变注意力

除最终指标外，还需检查对应损失是否训练到了所声称的注意力路径，并观察视频质量之外的效果。

![原论文 Figure 6：Correspondence accuracy per block. Top-1 accuracy of the attention readout (Eq.](/audio-research-portal/images/papers/2612.34078/figure-6-6e6a772b86583661.png)

*论文图 6：对应损失训练前后各变换器块首帧注意力命中率曲线（原论文 Figure 6）。*

该曲线以变换器块索引为横轴、首帧注意力读出的首位命中率为纵轴。训练前蓝线多数在 0.4 以下，选作监督的三个块命中率在 25.2% 至 37.4% 之间；训练后橙线在块 35 附近快速上升至约 0.6，随后仍有起伏，块 34 至 49 均达到 51% 至 62%，受监督的三个块按图中黑色空心圆所在位置读取橙线并非都达到 61%–62%（前段至少一个约 0.54–0.58），只能说训练后曲线整体抬升且部分后段块达到约 61%–62%。增益扩展到受监督块之外，同时后段块间仍有起伏，橙线呈区间抬升。

### 数据集筛选、评测混淆与复现前提

#### 数据构造的代表性偏移

DragAV-500K 先筛真实片段：剔除低画质、静态、重复画面以及含旁白、音乐、画外声或人声的样本，留下声音由可见动作直接产生的片段。对被淘汰片段，再选一个画面清楚、物体与动作明确的参考帧，用固定模板把动作和发声方式交给 H3 生成新片段，并按动作可信、接触与形变、物体连续性、音画因果和无发声人声五项全部通过才收录。所有片段用 AllTracker 跟踪 128×128 网格并自动配字幕，后者同时参考视频与视觉、声音说明。

最终数据含 200,000 个真实片段和 300,000 个生成片段。真实片段长 5.2–12 s、时长中位数 7.6 s，生成片段统一长 5.17 s；抽样统计中，真实与生成片段的轨迹长度中位数分别为 85 px 和 56 px（704×384 画布），声音事件密度中位数分别为 1.4 个/s 和 2.3 个/s。生成子集因此更短、运动位移更小、事件更密，受生成模型和五重筛选共同塑形。

下面列出字幕提及各类声音的比例；同一条字幕可提及多类声音，因此各行合计超过 100%。

| Sound type | Real | Generated |
| --- | --- | --- |
| Friction (scrape, rub) | 47.6 | 38.3 |
| Engine, machine | 36.2 | 19.2 |
| Water, liquid | 21.8 | 16.5 |
| Impact (hit, tap, knock) | 15.2 | 33.4 |
| Cutting, tools | 13.6 | 7.7 |
| Traffic, vehicle | 8.1 | 3.7 |
| Birds, animals | 3.0 | 1.8 |
| Wind | 2.1 | 1.4 |
| Footsteps | 0.6 | 0.3 |
| Music (diegetic) | 0.3 | 1.1 |
| Speech, voices | 0.19 | 0.07 |

字幕统计显示，真实片段中摩擦由 47.6% 降到生成片段的 38.3%，而冲击由 15.2% 升到 33.4%，机器与切割也有所下降；语音只占 0.19% 与 0.07%。这与生成筛选强调可见接触、同时排除语音和音乐的设置一致，也解释了为何模型定位为物理动作发声。百分比变化与两组片段总量和字幕长度不同有关。

#### 指标质量与 EPE 的混淆控制

EPE 受生成视频的清晰度、压缩和帧率影响；下列对照在 500 个参考片段上逐项加入退化，全部以像素计。

| Video | EPE↓ |
| --- | --- |
| Reference, re-encoded | 2.48 |
| + Gaussian blur (σ = 3) | 3.03 |
| + pixel noise | 5.28 |
| + strong compression (H.264, CRF 42) | 13.47 |
| + 6 fps | 16.70 |
| Static video | 74.38 |

仅重编码的参考视频已有 2.48 px 的跟踪本底，高斯模糊与像素噪声把 EPE 提到 3.03 px 和 5.28 px，强压缩与降到 6 fps 则分别提到 13.47 px 和 16.70 px；静止视频远高于这些值。故不同画质方法之间几个像素的差异需结合 FVD、PSNR、SSIM 以及退化程度一起读。DragAV 的 EPE 优势相对静态视频仍很大，与视频专用方法比较时，画质和帧率差异会影响差值。

AMC 侧重时点一致性：它取音频谱通量与轨迹加速度在中心帧前后一个视频帧、即 ±42 ms 内的最大皮尔逊相关，不需要参考音频，容易受整体能量起伏影响；ETE 则把每个轨迹事件匹配到最近音频事件并把误差截在 0.5 s，完全缺少音频事件时按该上限计。二者检验时点一致性；音色、保真度或悦耳度由 FAD、CU、PQ 与有限规模的人工比较补充。

#### 可复现范围与部署边界

作者代码仓库当前可达，所收文档为部分覆盖并含安装与推理说明；DragAV 模型页面、DragAV-500K 数据集页面与论文提到的基础模型资源也可达。点轨迹、字幕和索引以 CC BY-NC 4.0 发布，源视频与音频仍受原作者及来源条款约束，生成片段还要遵守生成模型的使用条款。所收材料中完整训练脚本和权重包是否一键齐全仍需实际环境核对；原文未报告 GPU 型号、总训练时长、推理时延、实时因子与显存。

模型边界也很明确：它验证 124 帧、5.2 s、704×384 的固定规格，更长或更高分辨率生成留待后续；输入轨迹位于图像平面，直接控制深度运动需要扩展；数据以物理动作发声为主，字幕中语音仅占 0.19% 与 0.07%，并非绝对排除语音；模型定位为物理动作发声，语音、歌唱或对话生成超出当前范围，并存在被滥用于误导性音视频的风险。复现时若要比较效率，应分别记录训练步耗时、30 步采样、音频引导所需的双前向和实际硬件，训练步时间或采样步数需结合实测硬件换算实时因子。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练与输出音频为 32 kHz 双声道；音频 VAE 的潜在表示频率为 40 Hz、32 通道，左、右声道构成两组标记。视频为 24 fps，视频 VAE 空间压缩 16 倍、约 4 倍时间压缩；704×384 下每个潜在视频帧有 22×12=264 个标记。原文未报告推理时延、实时因子与显存占用。
- **训练与评测数据**：DragAV-500K 含 500,000 个片段、总计 858 h，其中真实片段 200,000 个、427 h，生成片段 300,000 个、431 h，并带字幕与密集点轨迹。DragAV-Bench 含 1,000 个片段、200 类发声物体，单片段 5.17 s、24 fps，不纳入训练；标注输入为 64 个物体轨迹点和至多 256 个格点轨迹点，另有 1,500 点留作评分。
- **算力与训练耗时**：原文说明使用 16 个 GPU 训练，批大小为 16；消融表给出完整模型每个训练步在 16 个 GPU 上需 16.1 s。GPU 型号、总训练步数与总训练时长未披露；推理硬件也未披露。
- **核心超参数与配置**：视频 704×384、124 帧、24 fps；音频 32 kHz 双声道。采用 AdamW，β 取 0.9 与 0.999，权重衰减 0.01，梯度裁剪 1.0；LoRA 与新模块学习率分别为 3×10⁻⁵、10⁻⁴ 并保持恒定，训练一轮。LoRA 秩与缩放系数均为 128；λa=1、λcorr=0.05，轨迹分组 α=2、G=16、池化 s=2；每片段查询至多 1,024 个；轨迹丢弃率 5%、运动学标记丢弃率 10%、音频独立噪声水平概率 50%。
- **推理速度与部署开销**：推理从高斯噪声开始采样 30 步；音频引导权重 w=5 时，每个去噪步同时运行带轨迹与无轨迹的音频分支，因此每步增加一次前向，视频使用条件速度。输出为 704×384、124 帧、24 fps 视频与 32 kHz 双声道音频；延迟、实时因子与显存未披露。
- **开源产物与协议状态**：作者代码仓库当前可达，所收文档标为部分覆盖并列出安装与推理说明；DragAV 模型页面、DragAV-500K 数据集页面及论文提到的基础模型 MiniMax-H3 资源页当前可达。所收材料不能确认完整训练脚本、权重包或一键复现流程是否齐全，也不能据此声称系统可直接运行。
- **附录与补充材料要点**：补充材料给出轨迹视频分辨率为 704×384、点为半径 3 像素圆盘并按随机颜色区分；长度规则 F=17n+5 对应 T=5n+2 个潜在视频帧，124 帧得 37 帧。每潜在帧至多 16 个记忆标记加 66 个池化标记，共 82 个。形变残差用于块 0、10、20、30、40，对应损失用于块 35、36、48；运动学编码器含两层核长 9、宽 256 的一维卷积和线性层，感受野约 ±200 ms。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.34078v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 DragAV-Bench 上 EPE 7.65 低于 Wan-Move 17.21，AMC 0.406 高于 AVControl 0.167，ETE 101 ms 短于 204 ms，FVD 66.2 低于 H3 106.3，且同训练步数消融可定位模块作用。

- 核心优势：分别向视频和音频原生令牌注入轨迹，视频侧以运动记忆与池化压缩条件，音频侧构造 40 Hz 运动学令牌和零初始化门控，并有对应损失在训练期监督跨帧注意力。

- 核心优势：去掉对应损失使 EPE 与 FVD 回升、去掉运动学令牌使 AMC 与 ETE 明显恶化，VGGSound 替代训练及错位/退化控制也表明指标具有区分力，支持组件级结论。

- 主要短板：并非全指标领先：FAD 0.215 高于 H3 的 0.129，SSIM 0.691 仅略高于 Wan-Move 的 0.688，且 w=5 使 EPE 由 7.50 升至 7.65，不能宣称视频和音频均全面最优。

- 主要短板：24 人二选一研究只给总体 78.4% 胜率而无置信区间、随机化与一致性统计，且基线能否接收轨迹或输出音频并不对等，缺显著性检验与独立跨域泛化验证。

- 主要短板：训练数据中生成片段 300K 高于真实片段 200K 且事件更密，结果限于可见运动直接产生的非语音声音与固定短片，未报告推理时延、吞吐和显存，实际部署效率仍待核。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
