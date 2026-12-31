---
title: "ProCal-Omni: Zero-Eviction Calibration for Duration-Driven Modality Starvation in Audio-Visual LLMs"
date: 2026-12-31
draft: false
tags: [音视频问答, 注意力机制, 全模态模型, 高效推理, 长音频处理]
categories: [论文速递]
description: "论文表明，音视频词元数随片长反向变化会在早期全局注意力中形成可计算配额偏差，以词元数一比例锚定地放大少数模态并匹配视觉帧预算，可在冻结权重、保留前缀键值缓存的单遍推理中改善双端问答，同时对平衡样本、固定时间网格和额外融合内核提出明确适用范围。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.48325"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ProCal-Omni：音视频时长失衡下的单遍双向校准"
paper_digest_original_title: "ProCal-Omni: Zero-Eviction Calibration for Duration-Driven Modality Starvation in Audio-Visual LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.48325v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.48325v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.48325v1.pdf"
paper_digest_version_manifest_sha256: "c960ac42a9892d9114af69e1f8a2eef55e4c1a7cefb7838220b70e946891734c"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"model_family","id":"model_family.omni-multimodal","label":"全模态模型"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文表明，音视频词元数随片长反向变化会在早期全局注意力中形成可计算配额偏差，以词元数一比例锚定地放大少数模态并匹配视觉帧预算，可在冻结权重、保留前缀键值缓存的单遍推理中改善双端问答，同时对平衡样本、固定时间网格和额外融合内核提出明确适用范围。"
paper_digest_reader_sections: [{"heading":"片长使音视频词元反向失衡，注意力配额随比例改变","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"按词元数一比分流的单遍控制器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对数配额偏差与少数模态的统一平移","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"纯 CPU 重帧与保留前缀的注意力执行","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三种骨干合并评测与双端收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"受控单遍对照定位早半双向校准与语音抽帧","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"早期注意力恢复、单遍速度位置与多轮复用","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"平衡区间、固定时间网格与部署前提限制适用范围","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University","Wuhan University of Technology"],"name":"Zhiruo Zhou"},{"affiliations":["Tsinghua University"],"name":"Zelin Li"},{"affiliations":["Tsinghua University","Shanghai Jiao Tong University"],"name":"Xiwen Chen"},{"affiliations":["Harbin Institute of Technology, Shenzhen"],"name":"Yinghao Wang"},{"affiliations":["Tsinghua University"],"name":"Kangkang Dong"},{"affiliations":["Tsinghua University"],"name":"Xiaojun Zhu"},{"affiliations":["Tsinghua University"],"name":"Houde Liu"}]
paper_digest_abstract_sha256: "93009c29c5723a0844e94b3118f750485eeaf2e732e25fdaa113cdb95c10957b"
paper_digest_sidecars: {"citation.bib":{"sha256":"0a2620f1bffe0a9a570c4f92f02b8bdc66435555af29ba5f555e2b0786ae482c","url":"/audio-research-portal/client/papers/2026-12-31/2612-48325/citation.bib"},"citation.json":{"sha256":"e78b7f73a12b77eda8a65ab14cc2e9eb349cb2702a2744f7f77932bd56cbc375","url":"/audio-research-portal/client/papers/2026-12-31/2612-48325/citation.json"},"citation.ris":{"sha256":"4315cb3e43c67ca1fe7c98ea37f52c79e757139bb099ab33c681510b86891137","url":"/audio-research-portal/client/papers/2026-12-31/2612-48325/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a43f84ec9af19afade38e08bb00bd847cfa4d1c31d0aac882bc3af410f6c89f9","url":"/audio-research-portal/client/papers/2026-12-31/2612-48325/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3bd47f326e7806494964b887c596a4897175db4b85337109c16a0253a8cf9e81"
paper_digest_api_reader_plan_sha256: "736ad51a62058f7488724c33642bde4968d1e79964955b31081bc935b165cf30"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e7c041a153c3ac824c4f237c21ca4c7473fed8c33f59bdc40a41d6c4d239d662"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dadd827e91447e9749a872896a371a2baf4f53e4d19601892b287ef7977c6c6b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "88f9c63b0da58228b0d94147e038335be87af69ffa076a314e486af2f31df9c9"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "80413d5840ce26584e163e0a3d92e5a4c31e10843077cae24acf5f7e68844adb"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 ProCal-Omni：音视频时长失衡下的单遍双向校准

> 英文题目：*[ProCal-Omni: Zero-Eviction Calibration for Duration-Driven Modality Starvation in Audio-Visual LLMs](https://arxiv.org/abs/2612.48325v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal) → [全模态模型](/audio-research-portal/papers/?concept=model_family.omni-multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.1/10 | 技术严谨 7.3/10 | 实验充分 7.5/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.4/10


## 👥 作者与机构

- Zhiruo Zhou：Tsinghua University；Wuhan University of Technology
- Zelin Li：Tsinghua University
- Xiwen Chen：Tsinghua University；Shanghai Jiao Tong University
- Yinghao Wang：Harbin Institute of Technology, Shenzhen
- Kangkang Dong：Tsinghua University
- Xiaojun Zhu：Tsinghua University
- Houde Liu：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 音视频全模态大模型（Omni-LLM）把语音和一般音频按固定帧率线性转成词元，却给视觉帧设置上限，因而音视频词元数量会随片段时长反转。论文以 \(r=N_A/N_V\) 表示音频与视觉词元数之比，报告其从 30 s 时的 0.37 升到音频封顶平台的典型值 8.18、跨宽高比最高达 8.93，并在约 1.3–1.5 min 穿过 \(r=1\)。词元数量直接进入注意力 softmax 的分母，短片段会稀释稀疏语音，长视频则用大量音频键压制视觉证据。已有训练无关路线中，词元裁剪或键值（Key-Value, KV）驱逐可能永久删除后续追问所需证据，4 遍音视频对比解码（AVCD）带来 3.66× 延迟，而均匀长度缩放或仅增强视觉不能同时纠正两种反转。

**核心思路与方法架构：** ProCal-Omni 保留原有模型权重与完整 KV，采用零调优、单次前向的固定 \(r=1.0\) 门控，在短片端重排同预算的关键帧，在两种失衡端只校准少数模态。以 Qwen2.5-Omni-7B 上一条 30 s 片段为例，16 kHz 单声道波形进入纯 CPU 的副语言帧分配器（PFA），在 0.5 s 窗口用 YIN 估计基频，并把基频偏离与活动—停顿边界合成为显著性 \(s(t)\)，选出 4 个高分辨关键帧与 12 个粗帧配对；由于初始 \(r<1.0\)，门控把少数方锁定为音频。双向 softmax 分区校准（B-SPC）把词元分成音频、视觉与其他 3 个区，仅在前 50% 全局注意力层给少数键加偏移 \(\Delta_{\mathrm{cal}}=\beta|\operatorname{clip}(\log r,-\tau,\tau)|\)，取 \(\beta=1.0\)、\(\tau=3.0\)。在单层 softmax 中，\(\beta=1\) 且未触发截断时可抵消词元数量项，且 \(r\) 接近 1 时偏移连续趋零；论文还报告所有基准的 \(|\log r|<2.71\)，因此 \(\tau=3\) 实际未饱和。当 \(r\ge1.0\) 时关闭 PFA、保留均匀帧，并把同一偏移施加给视觉键。前缀查询仍经未修改的 FlashAttention-2，只有问题边界后的查询尾段带偏移，因此同一输入前缀的 KV 位级不变；逐词元解码时，零掩码分组查询注意力（GQA）Triton 核把一维偏置送入在线 softmax，无需驱逐缓存。

**关键实验与核心代价：** 在 3 种骨干、2,097 条唯一查询、872 个视频的 6,291 次核心运行中，汇总准确率（ACC）由 65.32% 提高至 67.33%；原表给出的增益为 +2.02 个百分点（95% 置信区间 [+1.20, +2.85]，视频聚类配对检验 \(p<0.0001\)），而按表内两位小数直减为 +2.01，该细微差异来自原文四舍五入；单独启用 PFA 为 +1.11，单独启用早期 50% B-SPC 为 +1.05，合成控制器为 +2.02，这些是不同消融的观测，不能简单相加。消融也有限度：Qwen3-Omni-30B-A3B 的汇总 \(p=0.0312\)，但 9 项 Holm 校正后为 0.1560；在 Qwen2.5 的 7,102 条四基准查询中，准确率仅从 48.87% 到 49.35%（+0.48，\(p=0.1352\)），且 WorldSense 的时间定位下降 4.17 个百分点。代价方面，30 s 短片段串行 CPU PFA 为 185 ms（含 109 ms 音频解码），Qwen2.5 的 GPU 预填充开销在各时长低于 1.1%，但 Gemma-4 在 30 min 解码的表中开销为 +8.9%。相对 4 遍 AVCD，早期 B-SPC 在 N=550 上以 51.27%→53.27%（+2.00）和 1,418.7→1,430.4 ms（+0.83%）取得 1× 延迟点；AVCD \(\alpha=2.5\) 可达 56.55%，两者叠加的边际增益不显著（\(p=0.56\)）。

**适用边界与深读导览：** 结论建立在 RTX A6000、BF16、批量为 1、贪心解码及原生 600–660 s 音频上限，对 3 个具体骨干和相应层索引成立；比例均衡或文本密集负载多保持中性，固定网格对时间定位的损伤也表明 PFA 不能替代查询意图感知。论文承认多层残差耦合使多数保留率低于单层命题上界，并把长时流式、批量融合校准和查询导向关键帧留作未来工作；代码、权重与数据发布均未提及。深读时应核查前 50% 全局层的跨架构依据、少数模态对数几率偏移与多数保留率之间的取舍，以及 PFA 声学线索、零驱逐前缀复用和时间定位的证据口径。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 片长使音视频词元反向失衡，注意力配额随比例改变

#### 词元计数与双向饥饿

把同一段音频-视觉输入交给全模态大语言模型（Omni-LLM）时，音频编码器按 13–25 Hz 线性产生词元，直到原生 600–660 s 音频窗口；视觉侧则把不同片长的词元预算压在约 1,760–2,112 个。记提示中音频词元数为 \(N_A\)、视觉词元数为 \(N_V\)，比值 \(r=N_A/N_V\) 随片长上升。原文测得 30 s 时为 0.37，长视频平台约为 8.18，纵横比变化时可达 8.93，并在约 1.3–1.5 min 穿过一比例。

数量反转直接改变注意力分母中的竞争关系。短片段里密集视觉图像块进入同一分母，稀疏语音线索被稀释，均匀抽帧还会漏掉与重音同步的短画面；长视频里数千音频键占据分母，受固定预算约束的视觉词元陷入饥饿，简单下采样长音频又会损伤语音和声学细节。永久驱逐键值（KV）缓存会把后续未见提问所需的证据移出上下文，四遍音频-视觉对比解码虽保留缓存，却增加多轮前向和时延；统一缩放全部对数几率或只增强视觉的单向规则各自只覆盖一种方向。

#### 四套基准中的比例分布

下面的原始图把随片长变化的实测词元曲线与四套公开基准在 \(r\) 上的样本占比并列，读图时可将左图的片长条件与右图的基准加权分布一起核对。两者共同显示真实查询覆盖双端饥饿和中间比例，控制器因此需要同时设置 2 个方向的分支。

![原论文 Figure 1：Motivation for bidirectional calibration.](/audio-research-portal/images/papers/2612.48325/figure-1-c1bbfee06c5ae76f.png)

*论文图 1：片长使音视频词元数翻转，四套基准的比值分布同时包含视觉饥饿、音频饥饿与平衡样本（原论文 Figure 1）。*

子图（a）的条件为 600–660 s 音频上限：Qwen2.5 音频曲线在 30 s 低于近 \(2\times10^3\) 的视觉上限，标注 \(r=0.37\)，约 1.3–1.5 min 穿过一比例，至 660 s 上限处标注 \(r=8.18\)，Gemma-4 曲线同期升至同量级。子图（b）中，Daily-Omni 的 100% 落在 \(r<1\)，Video-MME 有 59% 落在 \(r\ge4\)，WorldSense 为 45% 对 11%，Video-Holmes 则有 65% 位于 \(2\le r<4\) 的中间区。

这组分布把设计约束写得很清楚：短片段需要补语音注意力并让关键画面跟随发声，长视频需要补视觉注意力；中间比例则要求平移在 \(r\approx1\) 附近平滑趋近零。后文的比例门、截断对数平移和语音重帧正分别回应这三类条件。

### 按词元数一比分流的单遍控制器

#### 比例门与校准层

ProCal-Omni 与既有思路的实质差别，是把数量偏差视为推理时注意力配额的平移问题，并采用冻结骨干上的闭式注入。它读取初始 \(N_A,N_V\)，固定 \(\beta=1.0,\tau=3.0\)：当 \(r<1.0\) 时运行纯 CPU 的副语言帧分配器（PFA），把平移加到音频；当 \(r\ge1.0\) 时跳过 PFA、保持均匀抽帧，把平移加到视觉。边界 \(r=1.0\) 明确归入后一支，此时 PFA 时延为 0 ms、平移为 0，同时锁定该方向以抵消帧数舍入产生的极性翻转。

三步路径分别处理输入比例、被校准的全局层位置和保留前缀的注意力计算。下面的原始架构图把比例门、前端抽帧、早半全局层与前缀拆分注意力放在同一条路径上，可据此分清哪些模块改写输入、哪些模块只读缓存。

![原论文 Figure 2：Architecture of ProCal-Omni.](/audio-research-portal/images/papers/2612.48325/figure-2-3624fe8226d16ef3.png)

*论文图 2：比例门、早半全局层校准与保留前缀的注意力路径组成单遍控制器（原论文 Figure 2）。*

子图（a）画出上界为 3 的比例门，平移量随 \(|\log r|\) 增大并在两端截断；\(r<1\) 支路选择 CPU PFA 与音频平移，\(r\ge1\) 支路选择均匀前端与视觉平移。子图（b）只让最早 50% 的全局全注意力层接收平移，深半层与局部滑窗层保持原值，同一规则覆盖稠密、混合与稀疏混合专家骨干。子图（c）把预填充前缀送入 FlashAttention-2 原路径，仅对问题尾部查询叠加偏置，并在解码时用分组查询注意力（GQA）的 Triton 内核把一维偏置注入在线归一化，前缀 KV 保持原样。

#### 1 秒样本的张量流

取 Qwen2.5-Omni-7B 的一条 1 s、16 kHz 单声道波形作为贯穿样本。原始波形含 16,000 个采样点；主音频编码器按 25 Hz 词元率产生约 25 个音频词元，张量形状记作 \([N_A,d]\)，其中 \(N_A\approx25\)，隐藏维 \(d\) 的具体值原文未披露。同一波形另走 16 kHz 的 PFA 支路，0.5 s 分箱得到 2 个箱；YIN 基频与活动-停顿特征归一化后合成 2 个显著性值。该支路目标为 4 个高分辨率关键帧，片长低于 8 s 时按原文将非极大值抑制间距放宽 0.5 倍并回填均匀时间点，因此这个 1 s 样例的高分辨率帧确切数量列为未披露项。

前端产生的视觉词元 \(N_V\)、文本与系统词元 \(N_O\) 同音频词元拼接成长度 \(L=N_A+N_V+N_O\)、宽度 \(d\) 的序列。原文未给出该 1 s 样例的 \(N_V,N_O,L\) 与 \(d\)，按短片段规律可判断其进入 \(r<1.0\) 分支；论文给出的总体视觉词元预算约为 1,760–2,112。进入 Qwen2.5 的全局层 0–13 后，前缀查询在问题起点 \(q_{\mathrm{start}}\) 之前沿 FlashAttention-2 原路径计算，问题尾部查询给少数音频键的对数几率加同一标量，局部层和更深层保持原值，最终前缀 KV 与未修改路径逐位一致。解码阶段每个新词元查询在在线归一化中读取一维偏置，按贪心方式生成答案。

系统的执行方向是冻结模型的前向预填充与自回归词元生成；训练阶段零参数更新。扩散模型的反向去噪采样、外部检索器与两阶段检索-融合均未出现在这条路径中，增益来自模型自身的早期注意力校准与短片段重帧。

### 对数配额偏差与少数模态的统一平移

对一个查询向量与音频、视觉、文本或系统键，记未校准模态注意力质量为 \(M_A,M_V\)，模态未归一化指数配额和为 \(Z_m=N_m\bar{\phi}_m\)，其中 \(m\in\{A,V,O\}\)，\(N_m\) 是该模态键数，\(\bar{\phi}_m\) 是集合内平均指数亲和度，O 代表文本与注意力汇。总配额归一化后，原文分解出 \(\log(M_A/M_V)=\log(N_A/N_V)+\log(\bar{\phi}_A/\bar{\phi}_V)\)。即使两种模态平均语义亲和度相等，注意力质量仍直接按 \(r=N_A/N_V\) 缩放；数量失衡在很早的全局层便进入分母，先于深层语言推理。

双向分区校准（B-SPC）只给少数模态集合 \(I_{\min}\) 的每个键加同一非负标量 \(\Delta_{\mathrm{cal}}=\beta|\operatorname{clip}(\log r,-\tau,\tau)|\)；\(r<1\) 时少数集为音频，\(r\ge1\) 时为视觉。给同一集合所有键加相同标量，会把这些键的指数配额整体乘以 \(e^{\Delta_{\mathrm{cal}}}\)，于是少数模态质量按 \(\tilde M_{\min}=e^{\Delta_{\mathrm{cal}}}M_{\min}/[1+(e^{\Delta_{\mathrm{cal}}}-1)M_{\min}]\) 随平移严格上升。当 \(\beta=1\) 且裁剪未触界时，该平移使两模态未归一化配额比等于平均亲和度比；同一集合内与未校准键内部的相对次序均由共同加数或共同分母维持原序。由于文本与注意力汇在早期层占大量质量，\(M_{\min}\) 较小时分母增长有界；原文测量范围内 \(|\log r|<2.71\)，故 \(\tau=3.0\) 对应的 \(e^3\approx20\) 倍上界未饱和。

校准范围限定在最早 50% 的全局全注意力层：跨模态词元路由在这一区间较活跃，深半层更多承担语言推理与注意力汇作用，局部滑窗层只做局部注意力。Qwen2.5-Omni-7B 取层 0–13，Gemma-4-12B-IT 取全局层 5、11、17、23，Qwen3-Omni-30B-A3B 取层 0–23。另一方案从多数模态减去同一标量，单层中也能改变配额比，却把释放质量主要送入占比较大的文本与注意力汇，受控准确率降至 -0.05 个百分点，因此实现采用增益少数模态。命题假设单层对数几率固定，多层残差耦合使实际多数保留率低于单层理论上界。

### 纯 CPU 重帧与保留前缀的注意力执行

#### 语音显著性与匹配预算

副语言帧分配器（PFA）只在 \(r<1.0\) 的短片段运行，用 16 kHz 单声道音频在 0.5 s 箱上构造声学显著性。YIN 在 75–450 Hz 搜索基频，再把有声基频门控到 80–440 Hz，并对活动-停顿边界与片内中位数基频偏差做 5–99 百分位归一化；合成分数为 \(s(t)=0.6\tilde p(t)+0.4\tilde b(t)\)。它用贪心非极大值抑制选 4 个高分辨率关键帧，目标间距取 \(\max(2.0\,\mathrm{s},T/8)\)；片长低于 8 s 时把间距放宽 0.5 倍并回填均匀时间点，有声活动低于 8% 时退回均匀时间点，核心 2,097 个查询中有 4 个触发这一回退。

匹配预算让短片段比较保持等词元量。Qwen2.5 采用 12+4 帧、单帧分辨率上限 200,704 px、28×28 图像块，对齐 16 个均匀帧；Qwen3 采用 12+4 帧、上限 262,144 px、32×32 图像块；Gemma-4 采用 16+4 帧、最大边上限 768 px，对齐 32 个均匀帧。核心 4,121 次 PFA 运行的预算比中位数为 1.0000，5–95 百分位区间为 \([0.911,1.047]\)；粗均匀帧维持全时段覆盖，4 个高分辨率帧按语音事件插入，兼顾整体时间轴与发声附近的细节。

#### 前缀拆分、解码内核与冻结边界

预填充在问题起点 \(q_{\mathrm{start}}\) 切开查询：前缀查询沿用原生 FlashAttention-2，因此前缀 KV 与基线逐位一致并支持共享前缀复用；仅长度 \(L_q=L-q_{\mathrm{start}}\) 的问题尾部在早半全局层对少数模态键加偏移，把掩码成本从 \(O(L^2)\) 降到 \(O(L_qL)\)。解码时查询长度为 1，零掩码 GQA Triton FlashDecode 把缓存的一维偏置注入寄存器中的在线归一化，键值本身保持原样；原文另用 FlexAttention 作对照核查。

这套执行路径把算法上的零驱逐与工程成本分开：校准沿用既有缓存，持久 KV 增量为 +0.00 GB；显式二维掩码会关闭融合注意力并拉长解码时间，所以低时延收益依赖融合内核。CPU PFA 只在短片段串行处理，视频进入 \(r\ge1.0\) 后该项耗时为 0 ms；CPU 毫秒与 GPU 相对百分比分别计时，复现时按各自单位和条件记录。

参数边界同样明确：Qwen2.5、Gemma-4 与 Qwen3 骨干保持冻结，额外筛选器也未训练；B-SPC 是固定标量的闭式注入，PFA 是确定性的基频、活动与抑制规则。推理沿前向预填充与贪心自回归解码展开，原文采用 BF16，采样温度未报告，复现配置需将该字段保留为未披露项。

### 三种骨干合并评测与双端收益

#### 评测协议与合并口径

核心评测固定三类骨干：Qwen2.5-Omni-7B 为 28 层稠密模型，校准全局层 0–13；Gemma-4-12B-IT 为 40 个局部滑窗层加 8 个全局层的混合骨干，校准全局层 5、11、17、23；Qwen3-Omni-30B-A3B 为 48 个全局层稀疏混合专家模型，校准层 0–23。两臂共享模型原生 600–660 s 音频上限与相同视觉预算，短片段帧预算按上节对齐；推理使用 RTX A6000、BF16 与贪心解码。核心统计为 6,291 次模型—查询运行，对应 2,097 个唯一查询乘 3 个模型，涉及 872 个视频；Daily-Omni 为 1,197 个查询，Video-MME 为 900 个查询，Video-MME Long 另列 300 个查询。

准确率方向为越高越好。原文采用按视频聚类的双侧配对自助法，重采样 10,000 次、随机种子 42，并以 9 项检验做 Holm 校正。合并列按查询样本数加权：Daily-Omni 的 1,197 与 Video-MME 的 900 权重不同，Video-MME Long 的 300 个查询属于 Video-MME 子集并单列；三骨干查询设计相同，因此 6,291 次运行的总体口径与三模型等权均值数值一致。这里的 6,291 是运行数，2,097 是唯一查询数，872 是视频聚类数，三者分母各有用途。

性能证据都来自下游问答准确率；所给材料未包含人工听测、MOS 或语音客观质量代理，因此结论落在问答表现，语音保真度需要另设听测或声学指标验证。下表整理三架构合并口径下可实际运行的单项臂与联合控制器，并以未修改基线为参照。

#### 主结果与分组检验

下表把三架构合并口径下 3 种可运行策略并列，第三列给出相对未修改基线的准确率变化，便于核对单项补足与联合控制器的幅度。

| 评测口径 | 可运行策略 | 相对未修改基线的准确率变化 |
| --- | --- | --- |
| 三架构合并 | ProCal-Omni 单遍控制器 | +2.02 pp |
| 三架构合并 | 仅短片段 PFA | +1.11 pp |
| 三架构合并 | 仅早半全局层 B-SPC | +1.05 pp |

这三行中，最终单遍控制器的 +2.02 pp 高于只启用短片段 PFA 的 +1.11 pp 与只启用早半全局层 B-SPC 的 +1.05 pp，三架构合并对应 \(p_{\mathrm{vid}}<0.0001\)。分模型看，通过 9 项 Holm 校正的主要是 Qwen2.5-Omni-7B 与 Gemma-4-12B-IT；Qwen3-Omni-30B-A3B 的点估计为正，校正后的显著性证据较弱。合并显著性反映共同协议下的总体增益，具体骨架的结论按各自检验列读取。

### 受控单遍对照定位早半双向校准与语音抽帧

受控账需要固定视觉预算、单遍解码和同一骨干，才能把差异归给校准方向、层范围或前端抽帧。下文并列 Qwen2.5 的单遍方法对照与 Gemma-4 的前端归因：子图（a）给出 95% 视频聚类置信区间的水平误差棒，并用空心、实心标记区分不显著与显著结果；子图（b）只画出两个前端条件下 3 条系列的点线及右端差异括号，没有误差棒、置信带或 95% 置信区间标注。

![原论文 Figure 3：Controlled single-pass comparisons.](/audio-research-portal/images/papers/2612.48325/figure-3-93c3f458e485ec0d.png)

*论文图 3：受控单遍对照揭示双向校准、语音关键帧与多数模态惩罚的不同作用（原论文 Figure 3）。*

子图（a）在 Qwen2.5-Omni-7B、\(N=2,097\)、未修改准确率 60.1% 的同一预算下比较：ProCal-Omni 为 +2.00 pp，早半层 B-SPC 为 +1.05 pp，固定双向平移对照为 +1.05 pp，全全局层校准 +0.81 pp，LogN-Scaling +0.38 pp，只增强视觉的 PAI +0.29 pp，1/4 深度校准 +0.24 pp，多数模态惩罚 -0.05 pp；空心标记对应区间跨零。子图（b）在 Gemma-4、\(N=400\)、基线 64.5% 下显示：语音 PFA 前端单独为 +3.25 pp，再加 B-SPC 为 +3.75 pp；均方根响度从 +1.75 pp 变为 +0.75 pp，均匀关键帧从 +1.50 pp 变为 +0.50 pp。语音 PFA 加校准后领先均匀关键帧 +3.25 pp，\(p=0.0066\)。

这些对照分开了两个因素。LogN-Scaling 同时缩放两模态，配额比例保持原值；只增强视觉的 PAI 在短片段音频饥饿时作用有限，原文还记录它会加重短端失衡。在子图（a）的 Qwen2.5 单骨干口径中，早半层校准的 +1.05 pp 与全全局校准的 +0.81 pp 按展示值相差 +0.24 pp；论文正文另在 6,291 次运行的三架构合并口径报告早半层较全全局高 +0.48 pp（\(p_{\mathrm{vid}}=0.0220\)），该差值并非子图（a）的单骨干差值。1/4 深度校准只有 +0.24 pp 且区间跨零，说明校准位置前移后，继续改动深层的收益反而变小。多数模态惩罚把释放质量更多分给文本与注意力汇，结果为 -0.05 pp，支持采用增益少数模态的做法。

前端归因显示抽帧质量与校准方向需要配套。均方根响度选帧容易命中背景瞬态，语音 PFA 选择音高变化与话轮转换附近的高分辨率帧；在视觉饥饿的 Video-MME \(r\ge1\) 区间，原文报告自适应 B-SPC 增加 +1.26 pp，高于 PAI 的 +0.38 pp 与固定 +1.0 平移的 +0.38 pp。固定平移在短片段合并口径达到 +1.05 pp，但其幅度在近一比例处保持给定量，截断对数比例则在 \(r\approx1\) 自动趋零，因而默认规则采用后者。

### 早期注意力恢复、单遍速度位置与多轮复用

#### 早半层注意力质量

主表回答合并准确率，接下来从注意力质量、时延位置与共享前缀复用三方面补足机制与代价。下表从原结构化材料选择 Qwen2.5 与 Gemma-4 的早半层行，分别给出 \(r<1\) 的音频注意力质量、\(r\ge1\) 的视觉注意力质量及多数模态最小保留率；音频列与视觉列对应不同样本条件，按各自基线读取。

| Arch. / Layer Group | Status | Base A% | Cal A% (r < 1) | Base V% | Cal V% (r ≥1) | Maj. Ret. (r<1/r≥1) | JS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2.5-7B Early (L0–13) | Calib. | 4.84 | 9.56 (1.98×) | 0.63 | 3.92 (6.26×) | 79.5% / 89.1% | – |
| Gem4-12B Early (4G) | Calib. | 8.68 | 16.56 (1.91×) | 7.55 | 26.86 (3.56×) | 89.5% / 79.4% | – |

所选两行显示：Qwen2.5-7B 在 \(r<1\) 时音频质量由 4.84% 升到 9.56%，为 1.98 倍；在 \(r\ge1\) 时视觉由 0.63% 升到 3.92%，为 6.26 倍；两条件多数模态最小保留率分别为 79.5% 与 89.1%。Gemma-4 对应为 8.68% 到 16.56%（1.91 倍）、7.55% 到 26.86%（3.56 倍），保留率为 89.5% 与 79.4%。原文完整 Table S4（本精简表未列出）另含 Qwen3 四层组行；本表仅就展示两行判断。所选两行的多数保留率均低于单层命题上界，原文将差值与多层残差耦合联系起来。

#### 白盒恢复与单遍时延位置

下面原始图将三方面证据并列：子图（a）为早期注意力倍率，子图（b）为单遍与四遍解码的端到端时延—准确率位置，子图（c）为共享前缀在多轮提问中的复用准确率。三面板横轴量纲彼此独立，读取时按各自条件解释。

![原论文 Figure 4：Mechanism, Pareto trade-off, and shared-prefix KV reuse.](/audio-research-portal/images/papers/2612.48325/figure-4-fe737e3a279317e4.png)

*论文图 4：白盒注意力恢复、四遍解码速度位置与多轮前缀复用共同刻画收益边界（原论文 Figure 4）。*

子图（a）横轴为对数刻度，1 倍竖线表示校准前后相等；左于该线对应多数模态保留，右于该线对应少数模态放大。Qwen2.5 与 Gemma-4 的位置同上一表两行一致；Qwen3-Omni-30B-A3B 的最小多数保留率为 94%，短端音频与长端视觉约为 1.19 倍与 1.36 倍。三个骨干的少数放大都位于 1 倍右侧，多数保留点落在 1 倍左侧。

子图（b）在 \(N=550\) 上给出准确率与时延：未修改基线 51.27%，单遍 B-SPC 为 53.27%（+2.00 个百分点），时延从 1,418.7 ms 增至 1,430.4 ms，相对 +0.83%，仍处于 1 倍时延区；四遍音频-视觉对比解码（AVCD）的时延为 5,187.9 ms（3.66 倍），其中 \(\alpha=0.5\) 为 51.64%，\(\alpha=2.5\) 为 56.55%，再叠加 B-SPC 为 57.09%，额外 +0.55 个百分点的 \(p=0.56\)。单遍方案占据低时延一端，高阈值组合的额外收益已有数据点，显著性证据仍弱。

子图（c）在 900 个多轮问题上显示 ProCal 首轮与后续两轮均位于 SnapKV 两条曲线之上。保留完整前缀使后续轮相对首轮预填充获得 28.5 倍加速，未修改基线的复用加速为 29.3 倍；多轮总体 ProCal 比完整 KV 基线高 +1.56 个百分点（\(p=0.0444\)），比 SnapKV-50% 高 +2.67 个百分点，比 SnapKV-25% 在未见后续问题上高 +6.17 个百分点（\(p<0.0001\)）。SnapKV 首轮与基线接近，永久驱逐的代价在后续未见问题中显现，ProCal 的领先随轮次扩大。

### 平衡区间、固定时间网格与部署前提限制适用范围

#### 未胜出区间与统计边界

扩展结果显示主表结论覆盖的是双端饥饿条件。Qwen2.5-Omni-7B 在四套基准合计 7,102 个查询的自然分布上提升 +0.48 个百分点，\(p_{\mathrm{vid}}=0.1352\)；WorldSense 的平衡比例占比大，Video-Holmes 偏文本，合并收益随之收窄，分桶两端仍有增益，中间区接近中性。WorldSense 整体为 -0.32 个百分点（\(p=0.5340\)），其中 \(r<0.5\) 桶为 +1.57 个百分点、\(0.5\le r<1\) 桶为 -0.60 个百分点；事件识别与声源定位改善，固定网格的时间定位因非均匀 PFA 间距下降 4.17 个百分点。Video-Holmes 对 Qwen2.5 仅 +0.11 个百分点（\(p=0.8264\)），Gemma-4 的 Video-Holmes 为 -0.40 个百分点（\(p=0.7472\)），均属于明确未胜出项。

Gemma-4 在扩展的 3,508 个查询上四基准合并 +2.08 个百分点（\(p=0.0002\)）；按自然占比重加权 WorldSense 为 +1.67 个百分点。\(r\ge4\) 桶为 +8.70 个百分点（\(p=0.0378\)），五桶 Holm 校正后 \(p=0.189\)，稳健性有待更高检验功效；145/161 个未截断片段仍有 +6.90 个百分点。超参上，\(\beta\in[0.5,1.5]\) 的合并准确率接近 \(\beta=1.0\)，五折嵌套交叉验证与固定值差在 0.10 个百分点以内；排除 112 个跨基准共享视频后三架构收益 +1.79 个百分点，排除双重 PFA 重叠后 +2.05 个百分点，排除 9 个近一比例片段后 +2.01 个百分点。上述切分覆盖所测四套基准与三类骨干，外部语料与更广采样参数留待后续验证。

#### 工程成本、未验证条件与复现

下面按原文口径汇总能核对的计时与相对开销，条件分别是串行 CPU 前端、GPU 预填充和 32 词元贪心解码；这些计时环节单位各异，复现时分别记录。

| 计时环节 | 适用条件 | 原文报告的成本 |
| --- | --- | --- |
| 串行 CPU PFA | 30 s 短片段 | 185 ms（含 109 ms 音频解码）；r≥1 时为 0 ms |
| GPU 预填充与 30 min 融合解码 | 所测时长范围 | Qwen2.5-Omni-7B：预填充低于 1.1%；融合解码在 2.0% 以内（Gemma-4 的 30 min 解码为 +8.9%，预填充为 -2.26%） |
| 零掩码 Triton 解码 | 最多 10 min；30 min | 2.3–5.5%（最多 10 min）；+1.96%（30 min） |

表中 185 ms 是 30 s 短片段上的串行 CPU PFA 耗时，包含 109 ms 音频解码，仅在 \(r<1.0\) 时发生；视频进入 \(r\ge1.0\) 后该项为 0 ms。对 Qwen2.5-Omni-7B，GPU 预填充相对开销在所测时长内低于 1.1%，30 min 融合解码在 2.0% 以内；Gemma-4 的 30 min 解码表中开销为 +8.9%，预填充为 -2.26%；零掩码 Triton 解码把 10 min 前开销保持在 2.3–5.5%，30 min 时为 +1.96%。原文未报告 RTF、TTFA、批处理吞吐与 GPU 数量，实测针对批大小为 1 的 RTX A6000 BF16；未来工作列有批解码、小时级连续流式与查询意图驱动关键帧。

复现边界还涉及软件状态与验证范围。原文给出比例门、平移公式、PFA 协议和融合执行规则；所给资源未出现可确认的作者代码、模型权重、数据下载或演示链接，公开状态待确认。仅凭论文复现需要自行准备三类骨干权重并实现相应融合内核，文中方法说明与可直接运行系统之间还有工程步骤。所选实验覆盖问答、命中率与生成重复统计，人工听测与语音客观质量评分留待补充；稠密骨干缺少对应融合内核时，显式掩码最高带来 45.3% 解码减速，复现前需把这项工程成本计入。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：主模型音频词元率为 13–25 Hz，原生音频窗口上限 600–660 s；Qwen2.5 与 Gemma-4 为 25 Hz、上限分别 660 s 与 600 s，Qwen3 为 13 Hz、上限 660 s。PFA 支路使用 16 kHz 单声道音频、0.5 s 分箱，YIN 在 75–450 Hz 搜索并在 80–440 Hz 门控；前瞻窗口、RTF 与 TTFA 原文未披露。
- **训练与评测数据**：无模型训练阶段；评测使用冻结的 Qwen2.5-Omni-7B、Gemma-4-12B-IT、Qwen3-Omni-30B-A3B。核心为 Daily-Omni 1,197 个查询与 Video-MME 900 个查询，每模型 2,097 个查询，三模型共 6,291 次运行，涉及 872 个视频；扩展 Qwen2.5 至四套基准 7,102 个查询，Gemma-4 至 3,508 个查询，WorldSense 剔除 4 个损坏文件后为 3,168/3,172。
- **算力与训练耗时**：无训练算力消耗披露；推理使用 RTX A6000、BF16、批大小为 1，GPU 数量原文未披露；另有串行 CPU PFA 支路。统计采用按视频聚类的自助法。
- **核心超参数与配置**：固定阈值 r=1.0、β=1.0、τ=3.0；r&lt;1.0 时运行 CPU PFA 并校准音频，r≥1.0 时跳过 PFA 并校准视觉；r=1.0 归入后一支，平移为 0 并锁定极性。校准最早 50% 全局层：Qwen2.5 为 L0–13，Gemma-4 为全局层 5、11、17、23，Qwen3 为 L0–23；局部滑窗与深半层保持未校准。PFA 使用 0.5 s 分箱、4 个高分辨率帧、间距取 2.0 s 与 T/8 的较大值，片长&lt;8 s 间距乘 0.5，有声活动&lt;8% 时回退均匀时间点。解码为贪心，采样温度原文未报告。
- **推理速度与部署开销**：批大小为 1 的 RTX A6000 BF16 下，CPU PFA 在 30 s 片段为 185 ms（含 109 ms 音频解码），r≥1 时为 0 ms；对 Qwen2.5-Omni-7B，GPU 预填充相对开销低于 1.1%，30 min 融合解码在 2.0% 以内；Gemma-4 的 30 min 解码为 +8.9%，预填充为 -2.26%。零掩码 Triton 解码在 10 min 前为 2.3–5.5%、30 min 为 +1.96%；前缀 KV 持久增量为 +0.00 GB。RTF、TTFA、吞吐及显存总量原文未披露。
- **开源产物与协议状态**：原文未给出可确认的代码、模型权重、数据或演示公开链接；公开可用性待确认。按现有材料复现需自行准备三类骨干权重并实现相应融合内核。
- **附录与补充材料要点**：原文附录给出单层归一化配额命题证明、多数模态惩罚对照、PFA 协议与静音回退、β 稳健性和五折嵌套交叉验证；还列出统计台账、四基准边界、白盒注意力、融合内核微基准、共享前缀复用与分任务结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.48325v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三种骨干共 6,291 次核心运行汇总由 65.32% 升至 67.33%，95% 置信区间[+1.20,+2.85]、视频聚类配对 p<0.0001，跨架构主效应有配对重采样支持。

- 核心优势：PFA-Only 为 +1.11 个百分点、B-SPC Early-50% 为 +1.05 个百分点、组合配置为 +2.02 个百分点，且早期层配置较全全局层高 0.48 个百分点，提供了直接组件和层段对照。

- 核心优势：单遍 B-SPC 在 N=550 上以 51.27%→53.27%、1,418.7→1,430.4 ms 形成约 1×延迟折中点，Vocal 选帧的 Video-Holmes Hit@3 还以 70.47% 高于 RMS 的 60.04%。

- 主要短板：收益并非覆盖全部主指标和关键子集：Qwen2.5 四基准仅提高 0.48 个百分点且 p=0.1352，WorldSense 为 -0.32 个百分点、时间定位为 -4.17 个百分点，Qwen3 汇总经 Holm 校正后 p=0.1560。

- 主要短板：前 50% 全局层的选择依赖对三种特定架构的探针结果，缺少面向新架构的自动选择规则；PFA 也未专门验证纯环境声或低浊音但仍含关键视觉事件的片段。

- 主要短板：当前结果限批量 1 和所列最长片段单请求，小时级流式与批量融合校准未覆盖，且骨干间重负载开销不一，例如 Gemma-4 的 30 min 解码为 +8.9% 而预填充为 -2.26%。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
