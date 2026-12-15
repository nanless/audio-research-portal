---
title: "Low-Latency Real-Time Automatic Music Transcription with Band-Split RNN and Temporal Lookahead"
date: 2026-12-15
draft: false
description: "针对卷积编码器依赖未来帧导致延迟与精度权衡，BSRNN-AMT 以全因果频带时间编码器与可选未来帧聚合实现 94 ms 零前瞻与 174 ms 高精度转谱，钢琴带偏移分数提升 8.5 个百分点，吉他零前瞻仍有明显下滑且离线仍占优。"
tags: ["RNN", "实时处理", "音乐", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "低延迟实时音乐转谱的频带切分循环架构"
paper_digest_original_title: "Low-Latency Real-Time Automatic Music Transcription with Band-Split RNN and Temporal Lookahead"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-83"
paper_digest_workbench_source_sha256: "b0c74a9eeb59452f72d892a3cf7220e1942ee6c1e3b3a47eeee77cc6c7a5a431"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_83.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Ei3eXzve8NgmS6k5cvlN1DH96Zc3cxQ8&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对卷积编码器依赖未来帧导致延迟与精度权衡，BSRNN-AMT 以全因果频带时间编码器与可选未来帧聚合实现 94 ms 零前瞻与 174 ms 高精度转谱，钢琴带偏移分数提升 8.5 个百分点，吉他零前瞻仍有明显下滑且离线仍占优。"
paper_digest_reader_sections: [{"heading":"在线转谱的低延迟瓶颈与卷积编码器的未来帧依赖","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"频带切分循环编码器与可选未来帧聚合的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"等效矩形带宽切分、形状幅度表示与频带时间建模","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练目标、优化配置与在线解码执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"钢琴与吉他上的延迟精度对比、帧移变化与消融诊断","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证部署条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["MINA Lab, Yamaha Corporation, Japan"],"name":"Yuta Kusaka"},{"affiliations":["MINA Lab, Yamaha Corporation, Japan"],"name":"Akira Maezawa"}]
paper_digest_abstract_sha256: "e693cfdd231b76b47a1db0b717e2e8ec3084cfc107c20892a137611578ec05e4"
paper_digest_sidecars: {"citation.bib":{"sha256":"ae531be679ca8bdb15e614e454ee064abfd26bf2a1f1854e8416baa3e79db56b","url":"/audio-research-portal/client/papers/2026-12-15/conference-b88d9365ca5168f8fa106605/citation.bib"},"citation.json":{"sha256":"1b9f4fc32befab664db26448ce4f37e9a52327c5a4a183b82822345ccd05becc","url":"/audio-research-portal/client/papers/2026-12-15/conference-b88d9365ca5168f8fa106605/citation.json"},"citation.ris":{"sha256":"d9a9b719df3b6b75d57eb1e917ef5e99c300b808a58553bc7f8e1564e483d93d","url":"/audio-research-portal/client/papers/2026-12-15/conference-b88d9365ca5168f8fa106605/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7231006c7560b166fda1f433f531aeb070ce33978d2cdf1c7613f1f7bc954334","url":"/audio-research-portal/client/papers/2026-12-15/conference-b88d9365ca5168f8fa106605/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-83"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_83.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Ei3eXzve8NgmS6k5cvlN1DH96Zc3cxQ8&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "302a726e8253e9e3de1ab85ca6e19d6abca9b7a9c6185e79ed7b2cdc78257358"
paper_digest_api_reader_plan_sha256: "ed72fc57a234a86d6bacd9bba349a3671c452ade755183178d805258851e2c24"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1054ca5dc3ee583039849709aa1601fff11494628b615a9e26d7904975c37c6e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f49c1f6180413b6aa355886aa7454a2a75341cb581cb50ba8170b59c25f2794e"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9a3aef6fcd8f1dba188f75749dec2ef315900bfae0c760aeef2e77b62f8c27f1"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "RNN"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 低延迟实时音乐转谱的频带切分循环架构

> 英文题目：*Low-Latency Real-Time Automatic Music Transcription with Band-Split RNN and Temporal Lookahead*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-83`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_83.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Ei3eXzve8NgmS6k5cvlN1DH96Zc3cxQ8&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuta Kusaka：MINA Lab, Yamaha Corporation, Japan
- Akira Maezawa：MINA Lab, Yamaha Corporation, Japan

## 📌 核心摘要

**问题与瓶颈：** 自动音乐转写（automatic music transcription，AMT）指把音乐音频波形转为音符事件的符号表示，本文输出为每帧的起始（onset）、结束（offset）、持续帧（frame）与力度（velocity）激活，再经后处理解码为 MIDI。主流在线路线用卷积神经网络（convolutional neural network，CNN）从频谱帧提取局部特征，再用因果循环神经网络（recurrent neural network，RNN）或 Transformer 建模时间，CNN 的未来感受野即前视（lookahead）直接决定模型时延。缩小前视会压缩局部特征提取可用的时间上下文，导致音符检测与跟踪失准，PAR 在零前视时把卷积核全置 1 后性能大幅下跌，形成时延与精度难以兼顾的权衡，实用实时演奏需要 100 ms 以下时延。

**核心思路与方法架构：** 与最接近的 PAR、Mobile-AMT 等卷积编码器基线相比，本文的实质增量是保留音高分支解码思路，改用全因果的带划分 RNN 编码器（Band-Split RNN，BSRNN）同时建模谱间与带内时间依赖，并以可选的时域前视卷积按需引入未来帧。以 16 kHz 单声道音频为例，信号经短时傅里叶变换（short-time Fourier transform，STFT，NFFT = 2048，Nhop = 320）得到每秒约 50 帧幅度谱，每帧按等效矩形带宽（equivalent rectangular bandwidth，ERB）标度划为 K = 32 或 48 个交叠子带，每个子带经形状幅度表示映射为 Cenc = 32 或 48 维嵌入，堆叠为 Zt。B = 3 个带时域块交替用双向门控循环单元（gated recurrent unit，GRU）沿频带维与单向 GRU 沿时间维建模，并加入带旋转位置嵌入（Rotary Positional Embedding，RoPE）的多头自注意力增强全局谱依赖，L = 0 时省略前视块，L = 4 时用核长 L + 1 的一维卷积聚合当前至未来 L 帧，再经带内多层感知机得到 Qt。音高解码器用瓶颈多层感知机展开为 P × Cdec 音高嵌入，接两层跨音高共享的单向 GRU 与 Sigmoid 输出四种激活，原文未说明预训练、冻结或教师模型，推理为逐帧流式。

**关键实验与核心代价：** 在 MAESTRO 测试集、mir_eval 音符级指标下，零前视 BSRNN-AMT-16M 的含时值 F1 为 83.7%，高于同条件 PAR 的 75.2%，时延为 94 ms，低于 PAR 的 128 ms，原文报告为提升 8.5 点并降低 34 ms。在前视 L = 4、时延 174 ms 时，BSRNN-AMT-16M 的音符 F1 为 97.7%，含时值 F1 为 89.0%，含时值与力度 F1 为 88.0%，高于同表在线基线 PAR（L = 6，320 ms）的 97.0%、87.9% 与 86.8%，但仍低于离线 SemiCRF V2 的 98.3%、93.5% 与 92.9%。原文报告前视从 L = 1 降至 0 时本文模型下降 3.6 点（从 85.3% 变为 81.7%），PAR 下降 10.1 点（从 85.3% 变为 75.2%），其中 81.7% 与 75.2% 分别对应表 2 中 9M 与 PAR 的零前视含时值 F1，原文未明确标注该组对比的模型容量。代价上 9M 模型为 1.85 GMACs/s、实时因子（real-time factor，RTF）为 0.30，16M 模型为 5.23 GMACs/s、RTF 为 0.36，均为单 CPU 核 ONNX 测量。本文无人工主观听测，仅用 F1 客观指标。

**适用边界与深读导览：** 结论成立前提是 16 kHz、固定 STFT 与阈值在验证集调优的在线后处理，以及式（4）定义的 STFT 窗、前视与 1.5 跳长后处理时延，在钢琴 MAESTRO 官方划分上最扎实。未覆盖场景包括吉他零前视大幅退化、FFT 减半导致退化、更大非钢琴数据与 Transformer 全局建模缺失，训练设备与时长未披露。演示页提供了转写示例，可对照试听基线差异。深读应重点核查形状幅度表示与音高 GRU 对时值和力度指标的真实贡献，以及 ERB 划分在零前视下是否独立成立。

## 🔗 开源与复现资源

- 论文所列链接：<https://doi.org/10.5281/zenodo.13962272> → <https://zenodo.org/records/13962272> — 链接可访问（HTTP 200）

- 论文所列链接：<https://kusaka-y.github.io/bsrnn-amt-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 在线转谱的低延迟瓶颈与卷积编码器的未来帧依赖

自动音乐转谱是将音乐音频信号转换为 MIDI 等符号表示的基础任务，离线方法可利用长时音频段落获取全局上下文，在线方法则需将音频作为流逐帧处理并逐帧预测音符事件，以支撑自动伴奏与乐谱跟随等交互应用。模型输入为幅度谱帧序列 \(X_{1:T}\)，其中每帧 \(X_t\) 为 \(F\) 维向量，\(T\) 为时间帧数，\(F\) 为频率点数，每个时间步输出四组 \(P\) 维激活，分别对应起始、结束、持续帧与力度，取值区间为 \([0,1]\)，最终经由在线后处理解码为音符开与关事件。真值以高分辨率标签编码将精确起始与结束位置到谱帧中心的时距写入起始与结束激活，以精确定位音符时刻。

主流在线结构先用卷积神经网络从输入谱帧提取局部特征，再用因果序列模型沿时间建模，卷积编码器的未来感受野即前瞻帧数直接决定模型延迟。音高条件自回归模型在 128 ms 至 320 ms 延迟下达到当时较优转谱性能，轻量化卷积模型面向资源受限处理，流式序列到序列模型以因果变换器做时域建模，三者仍依赖卷积编码器提取局部特征，因而带来不可忽略的延迟。缩小前瞻虽能降低延迟，却会收窄局部特征提取可用的时间上下文，而这部分上下文对准确检测与跟踪音符事件至关重要，因而形成延迟与精度之间的权衡，零前瞻时卷积核尺寸退化为 1，局部动态信息最为受限。

总延迟由三部分相加构成，分别为短时傅里叶变换加窗引入的固定开销、模型前瞻 \(L\) 帧引入的可调开销，以及后处理中局部最大值检测与基于回归输出的事件时刻校准引入的 1.5 倍帧移开销。其中局部最大值检测需要向后多看一帧，基于回归输出的时刻校准带来半帧延迟，两者合计为 1.5 倍帧移。训练与评测将音频转为单声道并重采样至采样率 16 kHz，幅度谱以 2048 点傅里叶变换与 320 点帧移提取，时域前瞻块是唯一引入模型延迟的部件，前瞻帧数 \(L\) 为每个模型预先设定，默认取 4，零前瞻配置时省略该块。

评测需同时考察音符、带偏移的音符、带偏移与力度的音符三档口径，其中偏移与力度决定音符时值与表现力是否可用，分数在每个划分的全部样本上平均，吉他因缺少力度数据而省略力度口径。谐波结构同时依赖频带间谱依赖与频带内时间依赖，而跨帧幅度变化是检测起始与跟踪持续的关键线索，逐帧归一化会压制这部分幅度信息，不利于在线检测与持续跟踪。为此论文提出基于频带划分循环网络的在线架构，以全因果编码器在零前瞻下建模时谱依赖，前瞻可接受时再聚合未来帧，在 94 ms 至 334 ms 范围内改善延迟精度权衡。实验覆盖钢琴约 200 小时录音与吉他 201 条、10 条与 25 条轨道划分子集，并以带偏移的音符分数挑选验证集最优检查点，实用目标是总延迟低于 100 ms 时仍保持音符级分数不出现大幅下滑。

### 频带切分循环编码器与可选未来帧聚合的整体流程

BSRNN-AMT 由前端模块、频带时间编码器与按音高解码器三部分组成，输入幅度谱帧先被切分为重叠子带并映射为嵌入，再经频带与时间两个维度交替建模，最后按音高分支输出四组激活。以 1 秒 16 kHz 单声道为例，帧移为 320 采样时帧率为 50 Hz，共得到 50 个时间步，每个时间步的全频带被切分为 32 个或 48 个子带，分别对应 9M 与 16M 两种容量配置，编码器通道数 \(C_{\mathrm{enc}}\) 为 32 或 48。

为看清三个模块的拆分与汇合位置以及起始分支如何调节其余分支，可对照架构示意观察自左向右的数据走向与上下两路并行结构，并注意下方两个放大部分与图例符号的对应关系。

[![原论文 Figure 2：Overview of the BSRNN-AMT architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff51aa6da335/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff51aa6da335/figure-2.png)

*论文图 2：频带切分前端、频带时间编码器与按音高解码器三段流程及两处放大结构示意（原论文 Figure 2）。*

架构示意自左向右分为前端模块、频带时间编码器与按音高解码器三栏，前端将幅度谱送入两个并行的频带切分块并堆叠为 \(Z_t\)，编码器内频带时间块重复 \(B\) 次后经由未来帧聚合与多层感知机得到 \(Q_t\)，解码器中起始分支在多个阶段调节偏移、持续帧与力度分支，最终输出 \(Y^{\mathrm{on}}_t\)、\(Y^{\mathrm{off}}_t\)、\(Y^{\mathrm{frame}}_t\) 与 \(Y^{\mathrm{vel}}_t\)，下方分别放大频带切分块的形状幅度表示与频带时间块中沿频带维 \(K\) 与沿时间维 \(T\) 的建模顺序，图例区分逐元素相加、逐元素相除、拼接与旋转位置编码 4 种操作。

零前瞻配置省略未来帧聚合块而保持其余结构全因果，允许额外延迟时则以核长为 \(L+1\) 的一维时间卷积聚合从当前帧 \(t\) 至未来 \(L\) 帧的嵌入序列，该块是模型中唯一引入延迟的可选部件，堆叠次数 \(B\) 在两种容量下均为 3，前端与编码器分支按属性独立设置以保留起始信息的调节作用。

### 等效矩形带宽切分、形状幅度表示与频带时间建模

梅尔尺度在低频区分辨率不足，而音乐音符基频集中于低频，难以区分邻近音高。前端采用基于等效矩形带宽尺度的子带映射，该尺度用于刻画人耳听觉滤波器带宽，相比梅尔尺度在低频分配更多子带，从而保留区分密集音高的频率分辨率。子带数 \(K\) 为 32 或 48，编码器通道数 \(C_{\mathrm{enc}}\) 为 32 或 48，分别对应两种容量，堆叠次数 \(B\) 均为 3，解码器通道数 \(C_{\mathrm{dec}}\) 同样取 32 或 48，瓶颈维度 \(D\) 为 512。

每个子带谱帧 \(x_{t,k}\) 为 \(F_k\) 维向量，先求沿频率的均方根值得到标量幅度，再将原向量除以该均方根值得到形状分量并经线性投影，同时对均方根值取对数得到幅度分量，两者拼接为 \(C_{\mathrm{enc}}\) 维嵌入 \(z_{t,k}\)，其中投影矩阵 \(W_k\) 为 \((C_{\mathrm{enc}}-1) \times F_k\) 维，小常数 \(\epsilon\) 用于数值稳定。全部 \(K\) 个嵌入堆叠为 \(Z_t\)，其形状为 \(K \times C_{\mathrm{enc}}\)，训练时对每个子带索引随机将整条时间上的嵌入置零以实现子带丢弃，丢弃率为 0.3，减少对特定子带的过度依赖。

频带时间块沿频带维与时间维交替建模，先对每个时间步以双向门控循环单元与全连接层建模子带间局部依赖，并以多头自注意力与旋转位置编码补充全局谱依赖，再对每个子带以单向门控循环单元与全连接层建模带内时间依赖，输入为截至当前时刻的历史序列，输出仍为 \(K \times C_{\mathrm{enc}}\)，每层含层归一化与残差连接，门控循环单元与全连接层参数分别在时间步或子带间共享。编码器门控循环单元隐层维度取 \(2 C_{\mathrm{enc}}\)，注意力为 4 个头，每头维度取 \(C_{\mathrm{enc}}\)，以兼顾局部与全局谱依赖。

时域前瞻块对每个子带以一维时域卷积聚合从当前步 \(t\) 至未来 \(L\) 帧的嵌入序列，核尺寸为 \(L+1\) 并保持通道数，经参数化修正线性单元激活得到 \(K \times C_{\mathrm{enc}}\) 输出，该块是唯一引入模型延迟的部件，零前瞻配置时省略。为避免边界效应，末尾 \(L\) 帧不计入损失计算。随后逐频带多层感知机经层归一化、全连接、双曲正切与门控线性单元映射，首层全连接将通道数翻倍再由门控线性单元减半，各频带输出拼接为 \(K C_{\mathrm{enc}}\) 维向量 \(Q_t\)，9M 配置下为 1024 维，16M 配置下为 2304 维，默认前瞻 \(L\) 为 4。

### 训练目标、优化配置与在线解码执行路径

预处理将输入转为单声道并重采样至 16 kHz，训练时每次送入 10 s 音频段，短时傅里叶变换取 2,048 点窗长与 320 采样帧移，标签编码采用高分辨率方案并设锐度参数为 3，吉他目标音高数 \(P\) 为 51 个，钢琴为 88 个。优化器采用 AdamW，批大小为 24，初始学习率为 \(10^{-3}\) 且每 2 个周期乘以 0.9，梯度二范数裁剪至 1，起始、结束与持续帧采用二元交叉熵损失，力度采用均方误差损失，为避开未来帧聚合的边界效应，损失计算排除最后 \(L\) 帧。

模型在 MAESTRO 上训练 30 个周期，在 GAPS 上训练 15 个周期，以验证集上带偏移的音符 F1（精确率与召回率的调和平均）最高为准挑选检查点，子带丢弃率为 0.3，按音高多层感知机丢弃率为 0.2。按音高解码器先以两层瓶颈结构将 \(K C_{\mathrm{enc}}\) 维输入经瓶颈维度 \(D\) 映射为 \(P C_{\mathrm{dec}}\) 维空间并重塑为 \(P \times C_{\mathrm{dec}}\)，其中 \(D\) 为 512，\(C_{\mathrm{dec}}\) 为 32 或 48，再沿时间以两层单向门控循环单元建模并经全连接与 Sigmoid 输出激活，解码器门控循环单元隐层维度取 \(C_{\mathrm{dec}}\) 且参数在音高间共享。

在线后处理对每个时间步 \(t\) 与每个音高 \(p\) 检查 \(Y^{\mathrm{on}}_{t,p} \gt  \theta_{\mathrm{on}}\) 且为 \(Y^{\mathrm{on}}_{t-1:t+1,p}\) 内局部最大值时发送音符开事件并置激活标志，力度取 \(127 \cdot Y^{\mathrm{vel}}_{t,p}\) 四舍五入，阈值取 \(\theta_{\mathrm{on}} = 0.4\)，\(\theta_{\mathrm{off}} = 0.4\)，\(\theta_{\mathrm{frame}} = 0.3\)，等于阈值时不触发而保持原状态。已激活音高若满足 \(Y^{\mathrm{off}}_{t,p} \gt  \theta_{\mathrm{off}}\) 且为局部最大值则发送音符关事件，否则若 \(Y^{\mathrm{frame}}_{t,p} \lt  \theta_{\mathrm{frame}}\) 同样关音，等于阈值时不关音，起始时刻与结束时刻按回归输出校准，局部最大值检测引入 1 帧前瞻，时刻校准引入半帧延迟，合计后处理延迟为 1.5 倍帧移。

按原文延迟公式带入默认短时傅里叶参数与零前瞻验证一步，分子为窗长一半 1,024 采样加前瞻 \(L \cdot N_{\mathrm{hop}}\) 加后处理 1.5 倍帧移 480 采样，分母为采样率 16,000 Hz，当 \(L = 0\) 时分子为 1,504 采样，相除得 0.094 s 即 94 ms，与原文报告的零前瞻延迟一致，结果去向为权衡曲线横轴与部署预算。实时系数 RTF（处理耗时与音频时长之比）以 ONNX Runtime 在单 CPU 核心上测得 9M 为 0.30，16M 为 0.36，每秒乘加运算量 MACs（每秒乘加计算量）分别为 1.85 G 与 5.23 G，参数量分别为 9.0 M 与 16.2 M，零前瞻 16M 因省略聚合块记为 16.1 M。

### 钢琴与吉他上的延迟精度对比、帧移变化与消融诊断

#### 评测口径与公平性前提

MAESTRO V3.0.0 为约 200 h 独奏钢琴录音，沿用官方训练、验证与测试划分，GAPS 为源自网络演奏视频的原声吉他数据，公开第 2 版仅含 240 个 MIDI 文件且无验证集，原文从可获取曲目构造子集，训练、验证与测试分别为 201 首、10 首与 25 首。评测采用 mir_eval 库默认参数下的音符、带偏移的音符、带偏移与力度的音符三档，分数在每个划分的全部样本上平均，GAPS 因缺力度数据省略力度档，后处理阈值按验证集取为 0.4、0.4 与 0.3。为保证公平，Mobile-AMT 去除非严格在线的压缩激励模块后重训，Streaming Seq2Seq 在不使用持续音踏板检测时取值，离线与在线之分按延迟公式统一折算为毫秒，原文未报告方差、置信区间与人工听测。

#### 主对比与延迟变化

为观察延迟增加时两档分数如何爬升以及零前瞻点的落差差异，可对照权衡曲线比较深浅两条本模型曲线与灰色虚线基线的斜率，并注意右侧孤立符号与左侧 0 帧标注的位置关系。

[![原论文 Figure 1：Latency–accuracy trade-off of online AMT models on the MAESTRO dataset \[1\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff51aa6da335/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff51aa6da335/figure-1.png)

*论文图 1：不同延迟下音符与带偏移音符分数的权衡曲线及前瞻帧数标注（原论文 Figure 1）。*

权衡图上下两子图共享横轴延迟，纵轴分别为音符 F1 与带偏移的音符 F1，上子图纵轴约 92% 至 98%，下子图约 75% 至 90%，深蓝色实线为 BSRNN-AMT-16M，浅蓝色虚线为 BSRNN-AMT-9M，灰色点线为 PAR，圆圈为 Mobile-AMT，方框为 Streaming Seq2Seq，线上数字为前瞻帧数，本模型两条曲线在 0 至 4 帧区间爬升最陡，随后趋平并在全程位于基线之上，PAR 在 0 帧处下探幅度明显更大，右侧 19 帧方框孤立于高延迟区。

在 MAESTRO 零前瞻下，BSRNN-AMT-16M 的音符 F1 为 96.2%，PAR 零前瞻为 93.0%。同档带偏移方面，BSRNN-AMT-16M 为 83.7%，PAR 零前瞻为 75.2%，原文报告提升为 8.5 个百分点。带偏移与力度方面，BSRNN-AMT-16M 为 82.5%。延迟方面，BSRNN-AMT-16M 为 94 ms，PAR 零前瞻为 128 ms，原文报告减少 34 ms。9M 零前瞻音符 F1 为 95.7%。同模型带偏移为 81.7%。同模型带偏移与力度为 80.3%，该对比表明循环编码器在无未来帧时仍能保留谐波建模能力。

前瞻为 4 帧且延迟为 174 ms 时，BSRNN-AMT-16M 的音符 F1 为 97.7%，9M 为 97.4%。同延迟带偏移方面，16M 为 89.0%，9M 为 87.5%。带偏移与力度方面，16M 为 88.0%，9M 为 86.4%。Mobile-AMT 音符 F1 为 96.4%。同模型带偏移为 83.2%。同模型带偏移与力度为 81.9%。PAR 6 帧 320 ms 音符 F1 为 97.0%。同模型带偏移为 87.9%。同模型带偏移与力度为 86.8%，表明同延迟下本模型在偏移档优势更为明显。

Streaming Seq2Seq 19 帧 380 ms 音符 F1 为 96.4%。同模型带偏移为 86.5%。离线最强的 SemiCRF V2 音符 F1 为 98.3%。同模型带偏移为 93.5%。同模型带偏移与力度为 92.9%，仍高于全部在线配置，表明在线尚未追平离线全局建模，原文未给出离线延迟与方差口径，复现时不应跨延迟直接对比离线与在线。

在 GAPS 前瞻为 4 帧时，BSRNN-AMT-9M 的音符 F1 为 92.2%，16M 为 92.1%。同档带偏移方面，9M 为 62.1%，16M 为 62.7%。Mobile-AMT 音符 F1 为 90.0%。同模型带偏移为 53.9%。零前瞻下 9M 音符 F1 为 79.3%。同模型带偏移为 47.8%。16M 音符 F1 为 78.9%。同模型带偏移为 49.4%，明显低于前瞻配置，也低于 Mobile-AMT，增大容量仅带来边际变化，原文指出非钢琴乐器的低延迟准确转谱仍需更大数据验证。

原文在 MAESTRO 上训练前瞻帧数为 0、1、2、3、4、8、12 的模型，覆盖 94 ms 至 334 ms 区间。前瞻从 1 帧降至 0 帧时本模型带偏移 F1 从 85.3% 降至 81.7%，降幅为 3.6 个百分点。PAR 同区间从 85.3% 降至 75.2%，降幅为 10.1 个百分点，显示零前瞻鲁棒性差异，原文未说明 85.3% 对应容量归属，复现时应以同容量前后对比为准而不跨容量相减。

#### 消融与短时傅里叶参数

改变短时傅里叶参数时，零前瞻默认配置音符 F1 为 95.7%。同配置带偏移为 81.7%。窗长减半至 1,024 采样而帧移保持 320 采样时延迟为 62 ms，音符 F1 为 90.1%。同配置带偏移为 72.1%。窗长保持 2,048 采样而帧移减半至 160 采样时延迟为 79 ms，音符 F1 为 96.0%。同配置带偏移为 81.3%。两者均减半时延迟为 47 ms，音符 F1 为 89.8%。同配置带偏移为 70.4%，零前瞻对窗长更敏感而对帧移不敏感，表明频率分辨率是零前瞻瓶颈。

前瞻为 4 帧默认配置音符 F1 为 97.4%。同配置带偏移为 87.5%。窗长减半时延迟为 142 ms，音符 F1 为 97.0%。同配置带偏移为 86.5%。帧移减半时延迟为 119 ms，音符 F1 为 97.1%。同配置带偏移为 84.5%。两者均减半时延迟为 87 ms，音符 F1 为 96.5%。同配置带偏移为 84.4%，仍保持较强性能，表明前瞻可部分补偿时频分辨率损失，低延迟部署可优先压缩帧移而保留窗长。

以 BSRNN-AMT-9M 前瞻 4 帧为参照，其音符 F1 为 97.37%。换为梅尔尺度后为 97.27%。去除子带注意力后为 97.30%。将形状幅度表示换为层归一化加全连接后为 96.96%。去除子带丢弃后为 96.93%。去除按音高门控循环单元后为 97.27%。共享前端与编码器分支后为 96.66%，其中前两项变化轻微，表明该档对频带划分与注意力不敏感，需结合偏移档综合判断隔离效果。

同参照带偏移为 87.53%。换为梅尔尺度后为 87.47%。去除子带注意力后为 87.31%。将形状幅度表示换为层归一化加全连接后为 85.12%。去除子带丢弃后为 85.59%。

去除按音高门控循环单元后为 85.57%。共享分支后为 85.75%。带偏移与力度参照为 86.36%。形状幅度替换后为 83.76%。去除子带丢弃后为 84.31%。

去除按音高循环后为 84.00%。共享分支后为 84.73%。验证分数在去除子带丢弃约 10 个周期后开始下降，共享分支每秒乘加运算量从 1.85 G 降至 1.24 G，原文未报告方差与显著性，多因素同变时仅报联合差异。

### 假设边界、未验证部署条件与复现前提

#### 序列建模取舍与钢琴吉他分组例外

所提架构为控制计算开销而依赖门控循环单元沿时间与频带建模，论文明确指出 Transformer 在音频域凭借更强的全局建模能力表现突出，未来工作将聚焦高效集成而不改变当前因果约束。这种取舍区分了训练目标与推理走向，训练以二元交叉熵约束起始、结束与持续并以均方误差约束力度且排除最后 \(L\) 帧，推理则沿时间逐帧检测局部最大值并结合阈值翻转活跃状态。

在 MAESTRO 同一测试划分与同一带时值口径下，PAR 为 75.2%，BSRNN-AMT-16M 零前瞻为 83.7%，延迟分别为 128 ms 与 94 ms，论文给出提升 8.5 个百分点且延迟降低 34 ms。前瞻从 1 帧降至 0 帧时，本模型仅下降 3.6 个百分点，从 85.3% 至 81.7%，而 PAR 下降 10.1 个百分点，从 85.3% 至 75.2%，表明卷积编码器对前瞻的依赖更强，循环频带建模在零前瞻下更稳健。

吉他子集呈现不同例外，在同一测试划分与同一音符口径下，前瞻 4 帧的 BSRNN-AMT-9M 为 92.2%，BSRNN-AMT-16M 为 92.1%，均高于 Mobile-AMT 的 90.0%，带时值口径下前两者分别为 62.1% 与 62.7%，同样高于 Mobile-AMT 的 53.9%。零前瞻时两者分别回落至 79.3% 与 78.9%，带时值口径为 47.8% 与 49.4%，增大容量仅带来边际变化，分数均为全样本平均且吉他缺失力度数据故省略力度档，低延迟准确转谱仍需更大规模数据验证。

#### 开销折中、分组消融与使用前提

工程选型上共享前端与编码器分支可将每秒乘加运算量从 1.85 G 降至 1.24 G，性能虽有下滑但仍具部署价值，适合资源受限设备。不同窗长与帧移的分组结果并不一致，零前瞻下窗长减半显著拉低性能而帧移减半影响轻微，两者同时减半可将延迟压至 47 ms 但性能大幅下滑，前瞻 4 帧时任一减半仅带来轻微下滑且两者同时减半仍保持较强性能，不可将合并趋势误读为逐组结论。

以 BSRNN-AMT-9M 前瞻 4 帧为基准时，音符、带时值与带力度口径分别为 97.37%、87.53% 与 86.36%，改用梅尔划分仅微变为 97.27%、87.47% 与 86.23%，去除频带注意力后为 97.30%、87.31% 与 86.12%。形状幅度表示改为归一化加投影后大幅降至 96.96%、85.12% 与 83.76%，去除音高时序建模后带时值与带力度口径降至 85.57% 与 84.00%，共享分支降至 96.66%、85.75% 与 84.73%，多因素同变时不作单项归因。

使用前提上训练与评测划分、采样率、帧移、阈值与挑选准则均已明确，MAESTRO 沿用官方划分，吉他子集按首数划分为 201 首、10 首与 25 首，阈值取 0.4、0.4 与 0.3 且等于阈值时不触发状态翻转。论文提及演示页与数据集链接，其当前是否可达尚无法确认，代码与权重尚无法确认是否已公开，附录情况以所给材料未见附录为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为单声道 16 kHz 音频，短时傅里叶变换取 2,048 点窗长与 320 采样帧移，帧率为 50 Hz，训练段长为 10 s，1 s 对应 50 帧，前瞻帧数 \(L\) 默认取 4，零前瞻取 0，延迟按窗长一半加 \(L\) 倍帧移加 1.5 倍帧移除以采样率计算，默认零前瞻为 94 ms，前瞻 4 帧为 174 ms，实时系数 RTF 分别为 0.30 与 0.36，每秒乘加运算量 MACs 分别为 1.85 G 与 5.23 G，原文未涉及音频码率
- **训练与评测数据**：MAESTRO V3.0.0 为约 200 h 独奏钢琴录音，沿用官方训练、验证与测试划分，GAPS 子集从可获取曲目构造，训练为 201 首，验证为 10 首，测试为 25 首，钢琴目标音高为 88 个，吉他为 51 个，评测采用 mir_eval 默认参数下的三档音符口径，分数在每个划分全部样本上平均，GAPS 省略力度档
- **算力与训练耗时**：实时系数测量使用 ONNX Runtime 在 2023 款 MacBook Pro Apple M3 Max 单 CPU 核心上进行，训练硬件型号与数量原文未披露，训练周期为 MAESTRO 30 个与 GAPS 15 个，批大小为 24
- **核心超参数与配置**：优化器为 AdamW，初始学习率为 \(10^{-3}\) 且每 2 个周期乘以 0.9，梯度二范数裁剪至 1，起始、结束与持续帧用二元交叉熵损失，力度用均方误差损失并排除最后 \(L\) 帧，子带丢弃率为 0.3，按音高多层感知机丢弃率为 0.2，瓶颈维度 \(D\) 为 512，后处理阈值取 \(\theta_{\mathrm{on}} = 0.4\)，\(\theta_{\mathrm{off}} = 0.4\)，\(\theta_{\mathrm{frame}} = 0.3\)，检查 \(Y^{\mathrm{on}}_{t,p} &gt; \theta_{\mathrm{on}}\) 且局部最大值触发开音，\(Y^{\mathrm{off}}_{t,p} &gt; \theta_{\mathrm{off}}\) 触发关音，\(Y^{\mathrm{frame}}_{t,p} &lt; \theta_{\mathrm{frame}}\) 触发关音，等于阈值时不翻转状态
- **推理速度与部署开销**：零前瞻延迟为 94 ms，前瞻 4 帧为 174 ms，覆盖 94 ms 至 334 ms 权衡区间，每秒乘加运算量 MACs 为 1.85 G 与 5.23 G，实时系数 RTF 为 0.30 与 0.36，参数量为 9.0 M 与 16.2 M，共享分支降至 1.24 G，短时傅里叶减半配置最低至 47 ms
- **开源产物与协议状态**：论文提及演示页与数据集链接，其当前是否可达尚无法确认，代码与权重尚无法确认是否已公开，是否可直接运行尚无法确认
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：零前视 BSRNN-AMT-16M 含时值 F1 为 83.7% 高于同条件 PAR 的 75.2%，时延 94 ms 低于 128 ms。

- 核心优势：L=4 时 16M 音符与含时值及力度 F1 为 97.7%/89.0%/88.0% 超在线 PAR，且 A2/A5 退化约 2 点支撑形状幅度和音高 GRU。

- 主要短板：离线 SemiCRF V2 三项 98.3%/93.5%/92.9% 均高于所有在线行，且吉他零前视 49.4% 低于 Mobile-AMT 的 53.9% 构成例外。

- 主要短板：全表无统计显著性与置信区间，GAPS 验证集仅 10 轨跨研究可比性弱，PAR 零前视全核置 1 属极端对照可能放大优势。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
