---
title: "Robust Instrument-Agnostic Music Transcription for Western Classical Music"
date: 2026-12-14
draft: false
description: "针对音乐学语料需要跨乐器与录音条件稳定转录的问题，ClassicPitch 用全卷积帧主干加共享表示的起音检测实现乐器无关转录，在 7 个留出集上平均超越更大基线并在噪声真实录音与跨版本一致性上更稳定，代价是单钢琴峰值与大 Transformer 容量仍有差距。"
tags: ["CNN", "时频分析", "鲁棒性", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不估计乐器的西方古典音乐转录如何做到轻量而稳定"
paper_digest_original_title: "Robust Instrument-Agnostic Music Transcription for Western Classical Music"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-280"
paper_digest_workbench_source_sha256: "8e7af5ea57e401bedc8939ae02e03ec00636a0c0a8da1c5536d8fd908053d98f"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_280.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1sHdnJjxnakV5Rg86Dhby4wA4MKSg9Aec&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音乐学语料需要跨乐器与录音条件稳定转录的问题，ClassicPitch 用全卷积帧主干加共享表示的起音检测实现乐器无关转录，在 7 个留出集上平均超越更大基线并在噪声真实录音与跨版本一致性上更稳定，代价是单钢琴峰值与大 Transformer 容量仍有差距。"
paper_digest_reader_sections: [{"heading":"不估计乐器的转录为何更适合音乐学语料分析","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"ClassicPitch 如何把音频变成帧与起音概率图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享帧表示的起音检测与启发式解码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"加权位移容忍损失与 253 小时异构训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"七个留出集上的跨数据集评测与真实录音稳定性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"损失权重、共享表示与跨版本一致性的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany"],"name":"Yannik Venohr"},{"affiliations":["Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany"],"name":"Christof Weiß"}]
paper_digest_abstract_sha256: "6d7718d8bb62138d2873a1a75d25d3161edde41fa9b379b07d851044da80128c"
paper_digest_sidecars: {"citation.bib":{"sha256":"3fa21a59b41bec0f8e170931a67fc5d61c3a648ff1e10f43e06e2e2ba8d4ecc7","url":"/audio-research-portal/client/papers/2026-12-14/conference-8f6cfd50a0298d791ddfefed/citation.bib"},"citation.json":{"sha256":"1c0ad71178bf0618d3d781145c4ab91600fe78eef8f0a76a2eacf8f032de4c3d","url":"/audio-research-portal/client/papers/2026-12-14/conference-8f6cfd50a0298d791ddfefed/citation.json"},"citation.ris":{"sha256":"65c3aa153e6a2dee1230f59eb24e794b5da70e66a6ea11282c2ccf2b7ec0c12b","url":"/audio-research-portal/client/papers/2026-12-14/conference-8f6cfd50a0298d791ddfefed/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d10dd55ecf5aa9b1a4f6a37b9c2f9066f00280e239d0f2edaa00611d54397f0b","url":"/audio-research-portal/client/papers/2026-12-14/conference-8f6cfd50a0298d791ddfefed/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-280"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_280.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1sHdnJjxnakV5Rg86Dhby4wA4MKSg9Aec&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "da606240650177dd835e72b8a5e1a43479accf3ceeabbfbab9d2cc56ec0ff445"
paper_digest_api_reader_plan_sha256: "ce38e0b7c3daf1ec23e7f4b0f23a42e8bada32b15183d3a0dec7ed45d87cf541"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0586075f5041d6ef7bad9f54b93e63a366512d23bed183fe433767e1631e799b"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "640ea33aca68ae6d5b8148351fbd89a9ecd36fe81abb9f482f2d6fe1e5626150"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "44de9226dd86638449653a0b16e910daf93d6e7632edb17be3d282877faee098"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fc3a76e9476a5f52f8cee637bf7ef8ad2cb7985962e9a86436ed2140df3b17a2"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "CNN"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "57bad8b9b3a5ef72f432bd3d01b0e4bb02ed0b4f526f99e656814348ae816e0a"
paper_digest_publication_view_derivation_sha256: "140f4783cb1602d1182dfec32ff3a776ba70bda9617b7497bbed1643af6d5ecf"
paper_digest_publication_view_article_sha256: "b6c402f1c4c3ba3a2978fe29d946203dd35cf50507ba19ffab6c536895658d74"
---

# 📄 不估计乐器的西方古典音乐转录如何做到轻量而稳定

> 英文题目：*Robust Instrument-Agnostic Music Transcription for Western Classical Music*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-280`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_280.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1sHdnJjxnakV5Rg86Dhby4wA4MKSg9Aec&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yannik Venohr：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Christof Weiß：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany

## 📌 核心摘要

**问题与瓶颈：** 乐器无关转录要求从音频直接输出音高与起止时间的音符事件，而不估计乐器归属，输入是编制、混响与噪声差异很大的真实录音，输出是由帧级后验解码得到的音符序列。主流钢琴路线把起始点检测作为主信号，并以起始点调制帧激活，对缺少打击性起振的合唱与连弓弦乐并不适用。论文指出已有方法存在语料库偏置，在钢琴与合成音频上有效，但在同一作品的噪声真实版本上明显退化。这一退化限制了音乐学语料分析所需的跨编制与跨录音条件稳定性。

**核心思路与方法架构：** 核心直觉是把帧激活至少放在与起始点同等重要的位置，用共享帧表示同时支撑帧级与起始点预测。输入先计算每半音 3 bins、含 1 个次谐波与 5 个谐波的谐波常数 Q 变换 (Harmonic Constant-Q Transform，HCQT) 并做对数压缩，再经两阶段卷积编码器从每半音 3 bins 降至半音分辨率。编码器改用 ConvNeXt 块并把容量移至低分辨率第二阶段，原文称其占全部参数 80% 以上，轻量起始点头直接从共享帧表示导出，而不再由起始点条件化帧激活。模型输出 72 个音高槽 C1-B6 在 43.07 Hz 帧率下的两幅后验，训练用帧二元交叉熵加带正样本加权与位移容忍的起始点损失联合优化，解码对起始点阈值不敏感。

**关键实验与核心代价：** 在 7 个留出集的跨数据集评测中，仅用 MusicNet 训练的受控对照下，CP-MusicNet 在全部测试集平均上的音符级指标 F100_On 为 71.9%，高于全部基线中最强的 69.9%，帧级指标 FFr 为 76.6%，高于最强的 76.1%，说明增益并非仅来自更多训练数据。全量异构数据训练的 ClassicPitch (CP) 在数据集平均上进一步将音符级 F100_On 与帧级 FFr 分别领先最强基线 9.4 个百分点与 4.4 个百分点。在 TRIOS 上按 FFr 比较，CP-L 为 80.4%，低于 NoteEM 的 81.2%，为唯一未领先的格点。在合唱集 Choral Singing Dataset (CSD) 上，CP 的音符级 F 值从 65.0% 提高到更高容忍下的 83.0%，揭示起振标注模糊是主要误差源。代价方面，标准无加权二元交叉熵 L1-BCE 仅得 41.3% F100_On，仅加位移容忍为 67.4%，仅加权即恢复到 78.0%，而在全部测试集平均上 12K 参数的 CP-XS 以 70.0% F100_On 超过 13K 参数重训基线 BP+ 的 67.4%。

**适用边界与深读导览：** 结论成立前提是西方古典音乐的多编制场景与超过 250 小时的异构训练数据，未覆盖流行、爵士或非西方音乐。在 MAESTROv3 钢琴划分上，CP 的 F50_On 为 94.3%，多乐器数据训练的 CP 为 92.3%，低于 MT3 的 96% 与文献的 97.4%，说明轻量通用模型不追求单钢琴峰值。值得深读的是帧优先表征如何缓解合唱起振模糊，加权与位移容忍各自贡献多少，以及为何大模型在 RUBATO 上有效性尚可但跨版本一致性偏低。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/yannik-venohr/classic-pitch> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.21407831> → <https://zenodo.org/records/23472735> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 不估计乐器的转录为何更适合音乐学语料分析

音乐学语料研究越来越多直接面对音频而非乐谱，因为音频更易扩展，也能覆盖即兴、口传与纯电子制作等只有录音的情形。要从大规模收藏中提取音高内容，就需要跨乐器编制与录音条件都可靠的自动音乐转录。本文聚焦西方古典音乐的乐器无关场景，输入为混合录音，输出为音高与起止时间组成的音符事件，不估计每条音符来自哪件乐器。这样可以回避乐器集合开放与音色身份模糊两个根本困难。

下面一幅任务示意把输入输出关系画得很直白，左侧是钢琴、提琴、长笛、合唱、人声、吉他、电脑、萨克斯、未知问号与老式留声机等图标，中间是波形与转录模型，右侧是钢琴卷帘式音符。读者可先对照图标与箭头理解为何同一模型要处理如此多样的声源。

[![原论文 Figure 1：We aim to robustly transcribe note events from an audio recording without estimating the instrument.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/4d46d1b44194/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/4d46d1b44194/figure-1.png)

*论文图 1：多种乐器汇入同一波形并转录为音符事件的乐器无关任务示意（原论文 Figure 1）。*

左侧十个图标用虚线箭头共同指向同一段波形，说明无论声源如何变化，模型都只接收单通道混合音频，中间蓝色方块标为转录模型，右侧输出为多行横条表示的音符，横向为时间延续，纵向为不同音高，没有乐器标签。这种一对多的汇聚表达了乐器无关的核心约定，输出只保留音高内容。问号与留声机图标还暗示开放乐器与历史录音也在目标范围内。

主流路线在此遇到物理与统计瓶颈。钢琴转录常把起音检测作为主要信号，帧激活作为次要信号，这对有敲击性起音的钢琴成立，但对合唱与弓弦等起音模糊的乐器并不合适。已有方法还存在语料偏差，在训练集乐器与录音上过拟合，在钢琴与合成音频上分数很高，在噪声大的真实录音上即使同一部作品也会大幅下降。因此本文主张帧激活至少应与起音同等重要。

### ClassicPitch 如何把音频变成帧与起音概率图

#### 总览与张量形状

整体流程为音频经谐波常数 Q 变换进入编码器，再分出帧分支与起音分支，最后启发式解码为音符。模型输出两个概率图 \(\hat{Y}_{f}\) 与 \(\hat{Y}_{o}\)，取值在 0 至 1 之间，形状为 72 乘 \(T\)，覆盖 C1 至 B6 共 72 个音高槽，帧率为 43.07 Hz。变量类型上，两者都是逐帧逐音高的存在概率，前者表示该帧该音高正在发声，后者表示该帧该音高出现起音，结果去向分别是阈值比较与局部极大值拾取。

下面架构图分三个面板展示了从波形到音符的完整链路，左侧为总览，中间为编码器，右侧为卷积块内部，读者可重点看形状标注与箭头分叉，理解帧与起音何时共用表示、何时分开。

[![原论文 Figure 3：The ClassicPitch architecture: (a) Overview, (b) HCQT encoder, and (c) ConvNeXt block \[18\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/d063255e8e2b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/d063255e8e2b/figure-3.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 3（完整原页）。

*论文图 3：总览编码器与卷积块的张量形状与双分支连接示意（原论文 Figure 3）。*

总览面板显示输入谐波常数 Q 变换形状为 6 通道、216 频率槽、100 时间帧，经编码器后一路经逐点卷积变为 1 通道、72 音高、100 帧的帧激活，另一路经逐点卷积与起音检测器变为同形状的起音激活，两路共同进入解码得到起止与音高三元组，并分别受帧损失 \(\mathcal{L}_{f}\) 与起音损失 \(\mathcal{L}_{o}\) 监督。编码器面板显示 6 通道先映射至 \(C_{1}\)，经第一阶段 \(D_{1}\) 个卷积块，再经核 3 乘 3、步长 3 乘 1 的二维卷积转至 \(C_{2}\)，经第二阶段 \(D_{2}\) 个块后变为 \(C_{2}\) 通道、72 音高、100 帧。右侧卷积块为深度卷积加逐点卷积的倒瓶颈，含通道频率层归一化与跳跃相加。

#### 容量向第二阶段集中

为说明轻量如何实现，下表保留原文全部五行六列，首行为空表头加五个尺寸档，中间两行为通道与深度配置，末行为名义参数量。列数与数值均照原文矩阵抄录，未增删占位列。

|  | XS | S | M | L | XL |
| --- | --- | --- | --- | --- | --- |
| C1/C2/Co | 10/20/20 | 10/40/20 | 20/80/60 | 40/160/80 | 40/240/80 |
| D1/D2/Do | 1/2/1 | 2/4/2 | 2/8/2 | 2/8/4 | 4/12/4 |
| Param. | 12K | 48K | 289K | 1M | 3M |

表中 XS 仅 12K 参数，S 为 48K，M 为 289K，L 约 1M，XL 约 3M。与前人工作不同，几乎全部容量移至半音分辨率的第二阶段，因为低分辨率下计算更高效。核尺寸在各档各阶段均为 7 乘 7，仅 XS 第二阶段为 13 乘 7。编码器占全部参数 80% 以上，起音检测器仅用少量 \(D_{o}\) 个同类块。教学例子取 1 秒音频约 43 帧，则总览中 100 帧约 2.3 秒的例子按比例缩为约 43 帧，频率维仍从 216 槽经步长压缩至 72 音高。

### 共享帧表示的起音检测与启发式解码

与起音与帧模型用循环层以起音为条件调制帧不同，ClassicPitch 反其道而行，从共享帧表示派生起音。编码器先学好帧级多音高估计，起音检测器只是接在编码器输出后的少量卷积块，不做循环记忆。这种设计保留全卷积的强结构先验，小核与无循环使其不易记住特定数据集的时间模式，作者认为这有助于跨版本稳定。训练时帧监督的正确目标帧远多于稀疏起音，共享表示因此能反哺起音学习。

解码完全是启发式规则，不含可学习参数。先在起音概率图 \(\hat{Y}_{o}\) 中找局部极大值，高于阈值 \(\theta_{o} = 0.4\) 才算候选起音。每条音符从该起音开始延续，直到帧激活低于阈值 \(\theta_{f} = 0.4\) 且连续超过 5 帧才结束，短于 2 帧的事件直接忽略。这里阈值是标量，比较对象是 0 至 1 的概率，相等时的动作是只有严格高于起音阈值的极大值才触发，大于 5 帧的低激活段才切断，等于 5 帧仍延续。

为保持轻量，预实验中无效部件已被删去，包括前人用的起音前堆叠、池化层，以及可用逐点卷积替代的标准卷积。层归一化在通道与频率维进行，但不使用可学习的权重与偏置，因为它们会明显增加参数量。逐点卷积在文中记为 PW，只混合通道而不扩展时频感受野。这种简化使参数量大幅下降，为加深加宽留出余量。

这种以帧为先的选择直接回应合唱难题。合唱录音的起音指标远低于帧指标，并非模型完全漏检，而是起音本身定义模糊或标注不准。把帧作为主干可以先保证发声时间内的能量被检出，再用较宽松的起音容差评测，后文合唱在更大容差下从 65.0% 升至 83.0% 正说明了这一点。

输入采用谐波常数 Q 变换，每半音 3 个频槽，覆盖一个次谐波与五个谐波，之后做对数压缩。模型输出 72 个音高槽对应 C1 至 B6，帧率为 43.07 Hz，再经启发式解码得到音符事件。编码器包含两个计算阶段，第一阶段保持每半音 3 个频槽的高分辨率，第二阶段降至半音分辨率并集中几乎全部容量，因为低分辨率下计算更高效。编码器占全模型 80% 以上参数，这种以帧为先的分工使起音分支只需少量卷积块即可从共享表示派生，两者搭配的原因在于帧提供稳定的多音高骨架，起音只负责切分边界，新增作用是保留全卷积先验的同时降低对打击型起音的依赖。

### 加权位移容忍损失与 253 小时异构训练

总损失为帧损失 \(\mathcal{L}_{f}\) 与起音损失 \(\mathcal{L}_{o}\) 之和。帧损失用标准二元交叉熵，监督每一帧每一音高的 0 或 1 目标。起音损失若直接用无加权二元交叉熵会失败，因为典型样本中只有极小比例时频音高槽含起音，类别极不平衡导致预测欠自信。做法是把正样本项乘以 20，沿用轻量模型的经验，使稀疏起音获得足够梯度。变量类型上，权重是固定标量，目标是二值稀疏矩阵，输出驱动起音分支的逐点概率上升。

位移容忍处理标注时间不准。多乐器场景中人类标注偏差常超过 100 ms，歌剧等复杂作品尤甚。方法借用节拍跟踪的思路，在损失中引入最大池化，允许两侧各偏移 2 帧仍算命中。这属于训练时间的前向监督技巧，与扩散模型的反向采样完全不同，推理时也不做迭代去噪，只是阈值拾取。检索与融合在此也不适用，没有外部库检索，只有帧与起音在共享表示处的特征融合。

训练配置按原文披露为每批 128 个样本，每样本 100 帧约 2.3 秒，优化器为 AdamW，共 60,000 步，前 2% 步数线性升至 \(10^{-3}\) 后余弦退火，随机深度概率为 0.2。未用音高偏移等数据增强，因为预实验未见提升。训练方向是单向梯度下降更新全部卷积参数，原文未提及冻结任何模块，也未提及分阶段冻结边界，可视为端到端全参数训练。

从 1 秒视角看，100 帧窗口对应约 2.3 秒，1 秒约 43 帧仍走同一条链路，只是时间维按比例缩短，频率维压缩逻辑与通道映射不变。这种固定帧率与固定音高槽的设计使不同时长音频都能以相同步长滑窗推理，再拼接为全曲概率图。该窗口与帧率 43.07 Hz 相互印证，时长换算关系固定，不因乐器或录音条件改变。

推理耗时按模型名区分，M 变体处理 789 秒音频时，从谐波常数 Q 变换起算，在 CPU（中央处理器）上需 56 秒，在 GPU（图形处理器）上需 6 秒，XS 变体则分别为 4 秒与 1 秒。训练采用随机深度，概率为 0.2，推理时关闭该分支，只走确定的前向阈值拾取，不做迭代精修。训练目标是最小化帧与起音两项二元交叉熵之和，推理方向是单向由概率图到音符事件，不回传梯度，也不检索外部库，仅在共享表示处融合帧与起音特征，这种分工使耗时随变体规模单调变化。所给材料未见附录。

### 七个留出集上的跨数据集评测与真实录音稳定性

#### 评测口径与公平性前提

评测强调跨数据集，即测试集的任何部分都不参与训练。训练集为 253 小时 22 分的异构集合，评测为 7 个高质量留出集，另加 RUBATO 多版本稳健性基准。指标方向均为越高越好，平均精度 AP 直接在 0 至 1 概率上计算，与阈值无关，帧 F 值 \(F_{Fr}\) 对二值化钢琴卷帘计算，音符 F 值 \(F^{100}_{On}\) 要求音高在 1/4 音内且起音在正负 100 ms 内。100 ms 的选择正因多乐器标注精度有限。乐器敏感基线在评测时合并所有乐器通道并合并一帧内的起音，用 mir_eval 配对参考与预测，3 随机种子报告标准差，解码阈值扫描显示影响很小。平均栏为按数据集先算分再平均的宏平均，不是把所有音符混在一起的按样本合并。

#### 跨数据集主结果与例外

平均来看，ClassicPitch 超过最强基线 9.4 个百分点在音符级 \(F^{100}_{On}\) 上，超过 4.4 个百分点在帧级 \(F_{Fr}\) 上，且在各数据集各指标上均占优，只有一个例外是 TRIOS 的帧级 \(F_{Fr}\) 为 80.4% 对 81.2% 的 NoteEM。合唱集上所有模型的起音指标都明显低于帧指标，ClassicPitch 在更大容差下从 65.0% 升至 83.0%。尺寸上 XL 比 L 仅增 0.4%，M 与 S 逐步下降但仍具竞争力，最小 XS 以 12K 参数取得 70.0% 音符级，超过同数据重训的 13K 参数 BP+ 的 67.4%，说明结构增益独立于参数量与数据。

下面箱线图把同一作品的不同版本放在一起比较，横轴为自动钢琴、合成版与真实世界录音三组，纵轴为帧级 F 值百分比，4 种颜色分别对应 ClassicPitch、NoteEM、MT3 与 Basic Pitch，读者可先看三组高度变化与箱体离散程度。

[![原论文 Figure 2：Frame-level F-measure of pre-trained baselines and the proposed model on different versions of…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/75369547aad5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/75369547aad5/figure-2.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 2（完整原页）。

*论文图 2：同一作品三种版本下帧级 F 值分布的箱线对比（原论文 Figure 2）。*

三组中自动钢琴与合成版的四个箱体中位多在 65% 至 83% 之间，须线可达 90% 以上，组间差异较小。真实世界组出现分化，蓝色 ClassicPitch 箱体中位最高且箱体较紧，上方还有约 90% 的高离群点，其余三色中位降至约 50% 至 56%，下方出现大量接近 0% 至 20% 的低离群圆点。这种在相同音乐内容下仅因录音条件变化就塌陷的现象，正是正文所说的噪声真实录音退化，而 ClassicPitch 在该组保持了相对稳定。

受限数据进一步隔离结构与数据贡献。仅用 MusicNet 训练的版本在数据劣势下仍以 71.9% 对 69.9% 在音符级、以 76.6% 对 76.1% 在帧级超过全部基线的平均，保留全异构集合但抽至 25% 约 50 小时的版本进一步提升并缩小与全量差距，说明多样性比单纯时长更重要。常用 MAESTRO 划分内交叉验证中，架构可达 94.3% 的 \(F^{50}_{On}\)，多乐器数据训练仍有 92.3%，而 MT3 在该划分达 96%，另有工作达 97.4%，但换钢琴与录音条件即不可复现，提示对特定条件的过拟合。

### 损失权重、共享表示与跨版本一致性的消融证据

#### 损失与表示的隔离证据

起音损失的两项分别去掉后差异清晰。标准无加权二元交叉熵完全失败，音符级 \(F^{100}_{On}\) 仅 41.3%，证实稀疏监督下无加权不可行。只加位移容忍恢复至 67.4%，仍远落后。只加权重即恢复至 78.0%，接近完整模型，说明正样本加权是关键，位移容忍只提供小幅额外收益。这一结论与此前强调起音时间精修至关重要的工作形成反差。结构上，只用帧损失的版本在 RUBATO 上 AP 超过同数据重训的前代卷积基线 4.0 个百分点，证明 ConvNeXt 现代化有效。只用起音损失的版本帧级跌至 32%，音符级跌至 64.9%，证实帧监督通过共享表示帮助了起音。

下面散点把有效性与稳定性放在同一平面，横轴为跨版本一致性百分比，纵轴为音符级 F 值百分比，圆点大小粗略表示参数量，颜色区分模型，读者可先看右上与左下两端的归属。

[![原论文 Figure 5：Cross-version consistency and note-level efficacy F100 On on the RUBATO dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e11054fd0c00/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e11054fd0c00/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 5（完整原页；图注未完整抽取，以原页为准）。

*论文图 4：跨版本一致性与音符级有效性的散点与参数量气泡对比（原论文 Figure 5）。*

右上为蓝色 ClassicPitch 系列圆点，有效性与一致性双高，其中最大深蓝圆点位于最右上。棕色仅 MusicNet 训练版本居中上，紫色 BP+ 与小蓝点居中。橙色大圆 NoteEM 居中低，绿色大圆 MT3 位于左侧中等高度，一致性明显偏低，有效性尚可，说明其错误随版本不可预测地漂移，这是单数据集交叉验证无法揭示的失效。红色小圆 Basic Pitch 位于底部最低。对显式监督概率图的模型，有效性与一致性正相关，MT3 是 notable 例外。作者以归纳偏置解释，全卷积小核无循环不易记忆时间模式，而 Transformer 容量大但偏置弱，更易过拟合数据集特性，这也与 MT3 在见过的 GuitarSet 上达 95.9% 而 ClassicPitch 即使纳入全部测试集过拟合训练也仅 89.6% 相呼应。

### 假设边界、未验证条件与复现前提

本篇结论严格限定于西方古典音乐语料分析场景，是否外推至其他风格原文未验证。训练汇集管弦乐团与室内乐等多种编制，评测采用 7 个高质量留出集并坚持跨数据集检验，另以包含 14 部作品多版本的稳健性基准考察同一乐曲不同演绎下的稳定性。这种安排更贴近语料分析对编制与录音条件的适应要求，而非单一划分内的峰值表现，峰值导向的选型在换条件后容易失效。

标注质量因获取策略而异，硬件采集最为精确，多轨录音结合乐谱半自动校正次之，合成音频易于扩展但不够自然，乐谱对齐可扩展且多样但已知存在对齐误差。起音本身在多乐器合奏中难以精确界定，人力标注在复杂歌剧中的分歧常超过 100 ms，因此评测取正负 100 ms 容差。合唱在该口径下起音分数仍明显低于帧级分数，需放宽容差才能反映已检出的音高内容，这属于定义与标注困难而非单纯漏检。

#### 稳健性判断的使用边界

以单一钢琴划分内的峰值分数选型容易误导。在常用钢琴划分上，ClassicPitch 取得 94.3% 的 50 ms 起音分数，以多乐器数据训练时为 92.3%，而 MT3 在同一划分上取得 96%，Toyama 等人模型取得 97.4%。这些高分换至其他钢琴与录音条件即难复现，说明划分内最优不等于跨条件稳健，选型应看 7 个留出集的平均表现与真实录音下的稳定性，不宜只看单数据集峰值。

跨数据集平均趋势不能直接改写为逐组结论，例外须逐组核对。ClassicPitch 在平均意义上领先对照，但在三重奏集的帧级指标上为 80.4%，低于 NoteEM 的 81.2%，合唱集的起音指标也远低于帧级指标。跨版本一致性分析显示，显式监督后验图的模型多呈现有效性与一致性同向变化，而 MT3 有效性尚可但一致性偏低，说明其误差随版本漂移，这类失效在单数据集划分内难以暴露，需结合多版本散点判断。

为区分架构与数据的贡献，原文设置了受限数据对照。仅以 MusicNet 训练的 ClassicPitch 在全部留出集平均上取得 71.9% 的 100 ms 起音分数与 76.6% 的帧级分数，仍高于最优对照的 69.9% 与 76.1%。保留全部多样性但抽样至约 50 小时的 ClassicPitch 取得 76.6% 的 100 ms 起音分数，低于全量 ClassicPitch 的 79.3%，差距收窄说明多样性比单纯增加时长更重要，但该判断仍限于已评编制内。

起音损失的两项改进分工不同。仅用标准二元交叉熵的对照取得 41.3% 的 100 ms 起音分数，加入位移容忍后为 67.4%，仅加权正样本后为 78.0%，接近完整 ClassicPitch 的 79.3%。只用起音损失训练的 ClassicPitch 跌至 64.9%，帧级分数仅 32% 左右，说明加权是必要项，容忍提供小幅增益，而帧监督对稳定起音检测同样重要，不宜将多因素同变归为单项作用。

#### 复现前提与后续验证方向

工程稳定性来自可复现的解码与评估设置。起音阈值在较宽范围内波动对 100 ms 起音分数影响很小，帧级输出与起音输出联合训练有助于稳定帧级结果。未验证的部署条件包括极端历史噪声、开放乐器增量与实时流式，超出已评乐器与录音分布的使用仍需自备验证集复测。

复现前提上，论文称模型以开放形式发布并给出链接，但尚无法确认作者资源当前是否公开可用，也未提供可试听演示。所给材料未见附录，超参与数据细节以正文与规格卡为准。未来工作指向两点，一是重新审视起音位置精修与加权容忍的关系，二是检验所提方法在西方古典音乐之外的泛化。轻量全卷积作为强对照与语料分析工具的定位，在当前证据下成立。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为谐波常数 Q 变换，每半音 3 槽，含 1 个次谐波与 5 个谐波并做对数压缩，输出 72 个音高槽 C1 至 B6，帧率 43.07 Hz，概率图形状为 \(72 \times T\)，解码阈值起音与帧均为 0.4，短于 2 帧忽略，低于帧阈值连续 5 帧以上结束。
- **训练与评测数据**：训练共 253 小时 22 分，含贝多芬弦乐四重奏 59 小时 12 分等 12 套，评测用 7 个高质量留出集，另用含 14 部作品多版本的 RUBATO 稳健性基准，评测均为跨数据集。
- **算力与训练耗时**：训练硬件原文未披露，推理耗时在 MacBook M3 Pro 上测得，789 s 音频的 M 版本需 CPU 56 s 与 GPU 6 s，XS 版本需 CPU 4 s 与 GPU 1 s。
- **核心超参数与配置**：批量 128 个样本每样本 100 帧约 2.3 s，优化器 AdamW，共 60000 步，前 2% 线性升至 \(10^{-3}\) 后余弦退火，随机深度概率 0.2，无音高偏移等增强，起音正样本权重 20，两侧各容忍 2 帧。
- **推理速度与部署开销**：参数量 XS 12K 至 XL 3M，主力 L 约 1M，M 约 289K，从谐波常数 Q 变换起算的上述耗时为原文唯一延迟证据，未报告实时率与显存。
- **开源产物与协议状态**：论文称模型以开放形式发布并给出代码链接，但尚无法确认作者资源当前是否公开可用，也未提供可试听演示。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：CP-L 在 7 个留出集平均上 F100_On 79.3% 领先最强基线 NoteEM 69.9% 达 9.4 个百分点，FFr 80.5% 领先 BP+ 76.1% 达 4.4 个百分点。

- 核心优势：仅 MusicNet 训练的 CP-MusicNet 以 71.9% 超过全部预训练基线最强 69.9%，且 12K 参数 CP-XS 以 70.0% 超过同数据 13K 重训 BP+的 67.4%，证明增益独立于数据量与参数量。

- 核心优势：损失消融显示标准 BCE 仅 41.3%，加权单项恢复至 78.0%，完整位移容忍达 79.3%，且三种子标准差约 0.2，阈值扫描显示解码对起始阈值不敏感。

- 主要短板：TRIOS 上 CP-L 帧级 FFr 为 80.4% 低于 NoteEM 的 81.2%，为正文承认的唯一落后格点，MAESTROv3 钢琴 50 ms 下 CP 92.3%-94.3% 低于 MT3 96% 与文献 97.4%。

- 主要短板：结论仅限西方古典多编制与 253 小时异构数据场景，未覆盖流行爵士非西方音乐，CSD 需放宽至 200 ms 才从 65.0% 升至 83.0% 揭示起振标注模糊。

- 主要短板：训练硬件与时长及采样率与底层 STFT 参数未披露，Table 4 因列错位无法逐格复核，仅能采信正文 RUBATO AP 高 4.0 个百分点陈述。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
