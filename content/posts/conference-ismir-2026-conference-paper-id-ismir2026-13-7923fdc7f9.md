---
title: "Streaming Generation for Music Accompaniment"
date: 2026-12-14
draft: false
description: "现场伴奏须边听边弹，本文用未来可见度与块长量化延迟与响应性的权衡，证明跨过零点带来陡增而超前补偿塌陷，大块有利有弊，朴素似然训练不足以支撑预判与协作。"
tags: ["自回归模型", "Transformer", "流式处理", "音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时音乐伴奏的流式生成与延迟权衡"
paper_digest_original_title: "Streaming Generation for Music Accompaniment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-13"
paper_digest_workbench_source_sha256: "be159c9e5040937a30be7dab34d73f15be7ffb4322bc4c1dbb89ae7124aeae74"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_13.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1WLSKu0rVy-Y3t_LuGBd8uqJsaR726fs2&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "现场伴奏须边听边弹，本文用未来可见度与块长量化延迟与响应性的权衡，证明跨过零点带来陡增而超前补偿塌陷，大块有利有弊，朴素似然训练不足以支撑预判与协作。"
paper_digest_reader_sections: [{"heading":"现场合奏为何等不及听完再生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"未来可见度与块长如何把延迟装进一次预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双流解码器怎样把混合输入与目标音轨对齐","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"前缀分块训练与采样如何保持因果","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"扫过零点的未来可见度为何带来陡增与饱和","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"提示、随机输入与块长如何分离出因果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"超前补偿不稳定时现场部署还缺什么","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal"],"name":"Yusong Wu"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Mason Wang"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Heidi Lei"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Stephen Brade"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Lancelot Blanchard"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Shih-Lun Wu"},{"affiliations":["Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal","Canada CIFAR AI Chair"],"name":"Aaron Courville"},{"affiliations":["MIT – Massachusetts Institute of Technology"],"name":"Anna Huang"}]
paper_digest_abstract_sha256: "01fd996094f8546caeeafadfd3ccfb09786e10c8afd0a6ebb5a4d23a2561990f"
paper_digest_sidecars: {"citation.bib":{"sha256":"526e7e39f2af5d1e2ae1c54bfd144b09fcc6240c681e6bc577a5224c4af96a97","url":"/audio-research-portal/client/papers/2026-12-14/conference-7923fdc7f9b2e0fe5d56c528/citation.bib"},"citation.json":{"sha256":"1c8aa2e8b3e92da3abf5cccd593c9e9f0a8acceced009101ce98a1892986f951","url":"/audio-research-portal/client/papers/2026-12-14/conference-7923fdc7f9b2e0fe5d56c528/citation.json"},"citation.ris":{"sha256":"4d87a3570b3da6a09821ba32f643fefd23ef221ed32739fb1cb2738d89e82eda","url":"/audio-research-portal/client/papers/2026-12-14/conference-7923fdc7f9b2e0fe5d56c528/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cdeb2ee56f977f773a0a5aff44512144d9a30f148493564cb182fb714add2ade","url":"/audio-research-portal/client/papers/2026-12-14/conference-7923fdc7f9b2e0fe5d56c528/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-13"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_13.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1WLSKu0rVy-Y3t_LuGBd8uqJsaR726fs2&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5d83df41b49ed132448d90fa30ad933d5fc9cfa5228432e7c9a088bf7600101b"
paper_digest_api_reader_plan_sha256: "f77c089709f74aa2b959e7d14559ee0cf431ef890593d992ff6f3e21b80bc191"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b54bda77a29a947a6670120624eeeab55b2a55ec36372b34e174ab9fae486ed7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c5497811ae2400549c08f3bd685508f9d0444e8cdee09dd7e1c4c9593ae34d14"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "10e31e35e9522dca7b5c239cf228c1656cdb5bbfd35aa085cf7500ca521b3ad0"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "342f8710302f05cace78acaaad00817cbc65d32cb63d3fe167a958ea77355022"
paper_digest_publication_view_derivation_sha256: "da74717f3f65604dbbe8c776643f86f6207a52753ade4327efa6f53b4a8fe22a"
paper_digest_publication_view_article_sha256: "f407f47467397debb71bc6ca632919cd514b0b13438d6959918fa048810f2f5f"
---

# 📄 实时音乐伴奏的流式生成与延迟权衡

> 英文题目：*Streaming Generation for Music Accompaniment*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-13`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_13.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1WLSKu0rVy-Y3t_LuGBd8uqJsaR726fs2&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yusong Wu：Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal
- Mason Wang：MIT – Massachusetts Institute of Technology
- Heidi Lei：MIT – Massachusetts Institute of Technology
- Stephen Brade：MIT – Massachusetts Institute of Technology
- Lancelot Blanchard：MIT – Massachusetts Institute of Technology
- Shih-Lun Wu：MIT – Massachusetts Institute of Technology
- Aaron Courville：Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal；Canada CIFAR AI Chair
- Anna Huang：MIT – Massachusetts Institute of Technology

## 📌 核心摘要

**问题与瓶颈：** 研究对象是实时音频到音频伴奏，输入为 vocals 等混合音频流 x（1:T），输出为 guitar 等伴奏音频流 y（1:T），要求在墙钟时间 t 渲染播放的伴奏与同一时刻输入在和声与节奏上对齐，且生成速度跟上播放。现有高保真多轨生成依赖完整输入后离线解码，大模型音频 I/O、推理与渲染带来不可忽略延迟，直接用于 live jamming 会出现错位与不协和。小型实时系统多输出音符对位或和弦等符号，无法保留音色、效果与演奏表现力，而原始波形序列长且层级低，需要同时维持内容与音色连贯。

**思路与架构：** 核心是将一次生成改为流式分块预测 \(p_{\theta}(y_{(t:t+k)} \mid y_{(1:t)}, x_{(1:t+t_f)})\)，其中 tf 为预测起点 t 与最新可用输入的时间偏移，k 为每次调用发出的时长。tf &lt; 0 为提前预测以补偿系统延迟，tf = 0 为严格同步，tf &gt; 0 为获得未来输入的前视，仅缓冲或离线可用。音频经自训练因果 Descript Audio Codec（DAC）编码为残差向量量化（RVQ）码流，32 kHz 编解码，50 Hz 码率，训练 10 级而建模用前 4 级。输入混合用冻结码本嵌入求和，输出用可学习嵌入按延迟模式（delay pattern）交错求和，经投影、层归一化与零初始化门控向量相加融合，头部加入乐器类别嵌入，用填充对齐实现 tf 偏移。k = 1 时标准因果自回归训练，k > 1 时每批采样前缀长度后只在随后 k 步计交叉熵损失，块间非重叠自回归解码而块内仍自回归，离线前缀解码器对应 tf = T、k = 1，掩码语言模型对应 tf = T、k = T。

**实验与代价：** 评测固定在 Slakh2100 测试集 1024 个 10 s 片段与 24 名听众成对偏好上，指标为连贯性 COCOLA 分数越高越好 ↑、节奏 Beat F1 越高越好 ↑ 与 Fréchet 音频距离（FAD，Fréchet Audio Distance）越低越好 ↓，具体分值原文未以数值表给出。k = 1 帧即 0.02 s 时，从 tf ≤ 0 到小正 tf 连贯性与节奏陡增，最大增益在 -0.2 s 至 0.2 s 附近，tf ≥ 1 s 或 tf ≤ -1 s 趋于饱和，tf ≤ 0 接近随机配对下限，小正 tf 接近离线前缀解码器而离线 StemGen 高于全部流式模型。代价侧为 tf = -1 s 的主观偏好显著低于随机配对，FAD 在 tf = 0 附近出现退化峰而向两侧改善，k 增大在 tf > 0 时有助于缓冲稳定而在 tf < 0 时因块尾超出可见输入而损害连贯，非常小 k 如 0.04 s 至 0.2 s 反而偏低，作者推测为每样本仅提供 k 帧监督致训练低效。

**边界与导览：** 结论成立前提是 MIDI 渲染的 Slakh2100、每例随机选一条非人声目标干声、其余随机抽子集混音、18 类 General MIDI 条件、50 Hz A 加权短时均方根低于 -60 dB 判静音且输入与目标非静音帧重叠至少 50%、固定响度归一与 +5 dB 混音，未覆盖真实延迟抖动、双向协同适应与带错纠错。论文提供音频示例页，可对照试听不同 tf 与随机配对的协调差异。深读线索可围绕随机输入替换在 tf ≤ -0.4 s 时真假难分而 tf 趋正后差距拉开、长提示在 tf ≤ 0 增益更大两组对照，核查模型何时依赖自身历史、何时真正利用输入，以及该证据如何支撑最大似然不足而需预期与协作目标的论断。

## 🔗 开源与复现资源

- 论文所列链接：<https://streamgen-model.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 现场合奏为何等不及听完再生成

离线伴奏模型在拿到完整输入后可以生成高保真且连贯的吉他或其它声部，但只能服务于编辑与循环流程。大型生成模型从读取输入到渲染输出存在不可忽略的端到端延迟，在离线使用中只是等待更久，在现场合奏中则直接破坏时间对齐。即使单轨本身悦耳，错位与不协和仍会使合奏失效，这正是本文把研究起点放在实时部署约束上的原因。

本文把输入记为 \(x(1:T)\)，伴奏记为 \(y(1:T)\)，两者帧数 \(T\) 相等。当前时刻 \(t\) 属于 \(\{1,\ldots,T\}\)，模型只能用输入历史与自身既往输出做音乐决策，理想还能对近未来输入有所预判以便提前生成。这种部分可观察与持续适应的设定是流式伴奏与离线生成的根本差别，也是后续引入可见度与块长的原因。

音频作为统一接口能保留真实音色、效果器与演奏细节，这是音符对位或和弦符号难以承载的表现力。代价是原始波形比符号序列更长更底层，模型必须自己推断音乐结构，并在内容与音色两端同时保持连贯。对大生成模型而言，从采集输入到推理再到渲染的延迟不可忽略，系统设计必须把延迟装进模型接口。

#### 对齐与吞吐的部署约束

作者把部署约束归为对齐与吞吐两项，伴奏在墙钟时刻 \(t\) 渲染播放时须与同刻输入音乐对齐，生成速度须跟上播放速度。以往实时工作多用小模型做符号级对位或和弦预测，近期不间断声学生成则用加权文本提示响应用户。本文聚焦声学到声学的实时聆听与发射，目标是量化延迟与响应性如何制约伴奏质量，并为现场即兴提供可复现的设计空间。

未来可见度、输出块长与最近性差距构成一组分工明确的术语组合。未来可见度 \(t_f\) 度量预测起点与最新可用输入之间的时间偏移，输出块长 \(k\) 度量每次调用发出的帧数，最近性差距度量最新输入与首个预测样本之间的间隔。三者搭配的原因是延迟补偿与响应性无法由单一旋钮刻画，新增作用是把模型行为与系统约束分离，暴露延迟与响应性的设计空间。

#### 统一空间中的离线与实时实例

在该空间中，较小的 \(t_f\) 能容忍延迟波动但拉大最近性差距并降低反应性，较大的 \(k\) 能改善稳定与吞吐但降低更新率并推迟最新输入的纳入。实时控制中的死区补偿、有限预测视域与动作分块为这种折中提供了类比，本文把小 \(t_f\) 配合小 \(k\) 视为高反应但低容忍的角落，把适中 \(k\) 配合可覆盖预期延迟的 \(t_f\) 视为兼顾稳定与适应的可行走向。

同一接口还统一了离线区间与既有实时实例。忽略输入即退化为仅对伴奏建模的无条件生成，取 \(t_f = T\) 并令 \(k = 1\) 即回到编码器解码器式的自回归解码，取 \(k = T\) 则对应并行生成的扩散或掩码语言建模。先行音乐 Transformer 的固定前视与实时和弦模型的同步单步都可视为该平面上的特定点，扫视 \(t_f\) 与 \(k\) 即在在线与离线之间连续插值。

评价侧以三项互补指标度量约束对质量的影响，总体连贯同时捕捉和声与节奏，节奏对齐孤立时间协调，音频质量独立于输入评估信号保真。客观评价在 1024 个生成片段上计算，另以 24 人听测盲评验证指标与感知的对应，样本取 10 s 并为降低认知负荷限 6 轨以内，显著性以符号秩检验加校正判断。

### 未来可见度与块长如何把延迟装进一次预测

要理解提前生成与滞后生成的区别，可以先对照三栏示意中蓝色输入上下文与红绿输出块的左右错位，再看 \(t_f\) 括号与 \(k\) 括号分别量度哪一段空隙，以及横轴时间方向如何决定因果是否成立。

[![原论文 Figure 1：We formalize real-time accompaniment as a streaming, chunked prediction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-1.png)

*论文图 1：三栏时间示意对比提前、准时与滞后生成下输入上下文与既往输出、当前输出块的相对位置（原论文 Figure 1）。*

左栏提前生成对应 \(t_f \lt  0\)，蓝色输入明显短于红绿输出，模型要在没听到的位置先弹，以抵消系统延迟。中栏准时生成对应 \(t_f = 0\)，输入右沿与既往输出右沿对齐，为严格同步的极端情形。右栏滞后生成对应 \(t_f \gt  0\)，蓝色输入超出绿色当前块，模型获得了未来输入，现场对齐播放已不可行。绿色为当前输出，红色为既往输出，蓝色为输入上下文。

一次流式预测写作给定 \(y(1:t)\) 与 \(x(1:t+t_f)\) 预测 \(y(t:t+k)\) 的条件分布，参数为 \(\theta\)。其中 \(t_f\) 属于 \([-T,T]\) 为未来可见度，\(k \gt  0\) 为每调用发射帧数。模型逐次调用并渲染，负 \(t_f\) 预留系统延迟，正 \(t_f\) 获得前视，\(k\) 提供缓冲与异步调度，更新率 \(r_{update} = 1/k\) 随 \(k\) 增大而降低，响应性随之下降。

可行域由两条不等式划定，延迟条件为 \(t_f \ge \tau_{sys}+\tau_{jitter}\)，吞吐条件为 \(t_{gen}(k) \le k\)，前者对象是端到端系统延迟与抖动余量，后者对象是平均生成耗时与块时长。小 \(t_f\) 配小 \(k\) 反应快但容抖差，适中 \(k\) 配能覆盖延迟的 \(t_f\) 更稳。取 \(t_f = T\) 则看到全部输入，\(k = 1\) 回到自回归编解码，\(k = T\) 回到并行整段生成，固定前视对应 \(t_f = \delta \gt  0\)，逐帧实时和弦对应 \(t_f = 0\) 且 \(k = 1\)。

### 双流解码器怎样把混合输入与目标音轨对齐

从多轨波形到分块预测的张量通路集中在双流解码器示意中，左侧两路波形进入同一编解码器，中间用填充与延迟图案对齐时间，右侧相加后进入解码器并输出绿色块，可以据此追踪帧率与嵌入的去向。

[![原论文 Figure 2：We implement streamed generation models as decoder-only Transformer conditioned on two streams.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f9269cdd99a2/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f9269cdd99a2/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 2（完整原页）。

*论文图 2：双流解码器通路从波形混合与编解码到填充对齐、嵌入相加再到分块预测的完整过程（原论文 Figure 2）。*

左侧输入多轨先混合再进入 DAC 编解码器，目标单轨单独进入同一编解码器，各自得到残差向量量化的码本网格。中间示例取 \(t_f = -2\)，输入侧在帧前补灰色填充，输出侧经延迟图案交错并在序列首拼接橙色乐器标记，以满足条件分布的时间对齐。右侧输入用冻结码本嵌入，输出用学习嵌入，相加后送入解码器，一次输出 \(k = 4\) 的绿色块。

【教学例子】取 1 s 输入为例，32 kHz 采样对应 32,000 个样点，经 50 Hz 编解码得到 50 帧，每帧保留 4 层码本索引。输入帧嵌入把 4 层冻结嵌入求和得到 \(e^{x}_{\tau}\)，输出帧嵌入把 4 层学习嵌入按延迟交错求和得到 \(e^{y}_{\tau}\)，再经层归一化、投影矩阵 \(W\) 与零初始化门控向量 \(g\) 相加融合后送入 16 层模型，驱动下一块 \(k\) 帧的码本预测，乐器查表嵌入放在输出序列开头。

延迟图案只给粗糙层之后各层逐级错开一帧，在 \(N_{q} = 4\) 与 50 Hz 下额外增加 0.06 s，若把 4 层展平则计算量扩大为 \(N_{q}\) 倍。编解码器采用只看过去上下文的因果变体，主干为类 LLaMA 解码器，16 层、16 头、隐层尺寸 1,024，乐器条件用 18 类通用 MIDI 查表嵌入放在输出序列开头，\(t_f \le 0\) 时输入侧补填充，\(t_f \gt  0\) 时输出侧补填充。

### 前缀分块训练与采样如何保持因果

训练在 Slakh2100 上进行，共 145 小时由 MIDI 经专业音源渲染的多轨音频，每首曲目含数量不等的乐器分轨与对齐 MIDI。每次随机选一路非人声目标分轨，再从剩余分轨中按均匀整数分布抽取若干路混合为输入。截取 10 s 窗口，用 50 Hz 的 A 加权短时均方根筛活跃度，低于 -60 dB 判静音，只有输入混合与目标在非静音帧上至少有 50% 重叠才保留，并以 18 类乐器标记为条件。

#### 表征规格与因果约束

表征侧用残差向量量化的神经编解码器实现双流离散化。作者训练的描述音频编解码器按 32 kHz 编解码，按 50 Hz 输出音频码，共设 10 级量化而建模只用前 4 级。为满足实时因果，编码器采用仅看过去上下文的因果变体，每帧码字不依赖未来。输出流采用延迟模式，高层码相对粗层错开一步，在 50 Hz 与 4 级下只增加 0.06 s，而把各层展平会使计算膨胀至 4 倍，该选择直接服务于低延迟目标。

块长 \(k = 1\) 时用标准自回归因果掩码训练。\(k \gt  1\) 时用前缀解码器，每批均匀采样前缀长 \(\ell\) 属于 \(\{0,k,2k,\ldots,T-k\}\)，把输入输出对齐到 \(\ell\) 再要求预测 \(\ell+1\) 至 \(\ell+k\)，损失只算这 \(k\) 步。全序列只用单一因果掩码，不对前缀加双向掩码。块内仍自回归解码，块间无重叠，推理时可按块推进，未来支持块内并行的工作留待后续。

#### 架构分工与条件实现

冻结码本嵌入、可学习输出嵌入与加性门控构成一组分工明确的术语组合。冻结码本嵌入把输入混合各层码映射为求和向量，保留编解码器已学到的声学结构而不参与更新。可学习输出嵌入为目标声部另学一套码本并按延迟交织求和，负责适配生成分布。加性门控把输入投影与归一化后的输出历史按元素相加，零初始化使其偏向利用输入而非仅延续自身，三者搭配把声学先验、生成自由度与条件偏置解耦，一步运算即为先投影再相加后归一化并送入解码器。

乐器条件以可学习查找嵌入置于输出序列开头，\(t_f \le 0\) 时在输入流补填充嵌入，\(t_f \gt  0\) 时在输出流补填充记号，以严格实现对齐。主干为 16 层 16 头隐层 1024 的类 LLaMA 变换器，离线前缀解码器与流式同规模，掩码模型则为 20 层同头数同隐层并沿用原 StemGen 结构。离线前缀对应 \(t_f = T\) 与 \(k = 1\)，掩码对应 \(t_f = T\) 与 \(k = T\)，参数量与冻结范围按模型名一一对应，不可混用。

#### 优化采样与方向区分

优化用交叉熵与 Adam，学习率线性热身加余弦衰减，峰值为 \(1\times10^{-4}\)。流式与离线前缀批大小 64，掩码模型批大小 96。推理时解码器用 Softmax 温度 1.0 与采样截断阈值 200，掩码模型按层用最大噪声温度与多步采样及无分类器引导强度 2.0，置信度写作 \(conf(\hat{y}_{t}) = \log p(\hat{y}_{t})+temp\cdot g_{t}\)，其中 \(g_{t}\) 服从 Gumbel 分布，\(temp\) 线性退火至 0，原 StemGen 排序被 VampNet 式排序取代。

此处没有检索库，双流靠可学习门控相加融合，不是检索增强，冻结的是 DAC 码本嵌入，更新的是输出码本嵌入、门控与解码器。训练时间方向是前向因果，推理是分块自回归，掩码模型是多轮置信度重排的并行更新，三者方向不同，不可把掩码迭代当作反向去噪的逆过程，融合与检索的职责也不可混淆。

采样与响度执行亦有明确分工。解码器以 Softmax 温度 1.0 与截断阈值 200 采样，掩码模型按层设最大噪声温度与多步采样并以 2.0 的无分类器引导强度推进。评价前把预测轨与目标轨统一响度归一至 -18 dB，输入各轨等响度求和，预测轨相对每路输入提升 5 dB 后混音，保证连贯与节奏比较不受整体响度起伏主导。

### 扫过零点的未来可见度为何带来陡增与饱和

评测固定在 1,024 个测试片段上，每个 10 s。响度流程固定，预测轨与目标轨归一至 -18 dB，输入各轨等响相加，预测或目标轨再高出每路输入轨 +5 dB。连贯性用 COCOLA（连贯性对比编码）分数越高越好，节奏用节拍对齐 F1 越高越好，音质用 FAD（音频分布距离）越低越好。离线 StemGen 与离线前缀解码器作参照，随机配对作地板，真实录音作天花板。听测招募 24 位参与者盲评成对偏好，样本限 6 轨以内，用 Wilcoxon 符号秩检验加 Bonferroni 校正。

#### 可见度扫描与主曲线

要一次看清三项客观指标与主观偏好如何随未来可见度变化，可以先看四子图的横轴未来可见度与纵轴方向，再对照蓝色在线曲线与离线点的相对位置与背景分区的含义。

[![原论文 Figure 3：COCOLA score, rhythm alignment, audio quality and subjective preference of generated…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-3.png)

*论文图 3：固定块长下连贯性、节拍对齐、音质与主观偏好随未来可见度变化的四子图对比（原论文 Figure 3）。*

子图（a）COCOLA 与子图（b）节拍对齐 F1 共用横轴未来可见度，单位为秒，纵轴均为越高越好。蓝色在线解码器曲线在 \(t_f \le 0\) 紧贴绿色随机配对虚线，在区间 \([-0.2,0.2]\) 内陡升，此后 \(t_f \ge 1\) s 或 \(t_f \le -1\) s 趋于饱和。小正 \(t_f\) 已接近紫色离线前缀点，有时略超，红色离线 StemGen 仍高于全部流式曲线，灰色真实参考为顶线。子图（b）中紫色离线前缀点反而低于蓝色平台，说明节拍单项上流式小前视已具竞争力。

#### 音质与主观偏好

子图（c）FAD 越低越好，蓝色曲线在 \(t_f = 0\) 附近出现退化峰，向两侧改善，离线 StemGen 红色菱形明显更低，离线前缀紫色圆点偏高。子图（d）主观胜次条形按胜次从上到下为真实参考、离线 StemGen、离线前缀、\(t_f = 1\)、\(t_f = 0\)、随机配对、\(t_f = -1\)，\(t_f = -1\) 显著差于随机配对，说明朴素超前补偿的听感损伤大于错配本身。客观排序与主观排序大体一致，但音质与连贯性并不完全同向，三项指标须分开解读。

### 提示、随机输入与块长如何分离出因果

两组诊断解释了负可见度为何塌陷。把目标分轨配给随机输入后，\(t_f \le -0.4\) 时真实输入与随机输入的 COCOLA 几乎重合，说明解码器主要依赖自身历史与乐器标记，而非输入音频。只有当 \(t_f\) 趋近 0 并转正，两者差距才显著拉大，模型开始利用输入的和声与节奏线索。用真实前后缀预热 \(L\) 秒后，长提示在 \(t_f \le 0\) 增益最大，随 \(t_f\) 增大增益减弱，说明低可见时历史能缓解暴露偏差，高可见时近期上下文已够。

#### 块长与可见度的交互

要看清块长与可见度的联合权衡，可以先看横轴未来可见度与 5 条块长曲线的相对高低，再注意左侧提前区与右侧滞后区的开口方向与地板天花板的位置。

[![原论文 Figure 5：COCOLA score across k > 1 and tf.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/27b268ea804d/figure-5.png)

*论文图 5：不同块长下连贯性分数随未来可见度变化的五条曲线与随机地板、真实参考的对比（原论文 Figure 5）。*

该图纵轴为 COCOLA 分数越高越好，横轴为未来可见度单位为秒，5 条曲线对应块长 0.04 s、0.1 s、0.2 s、1.0 s 与 2.0 s，绿色虚线为随机配对地板，灰色虚线为真实参考。在 \(t_f \lt  0\) 一侧，最浅的 0.04 s 曲线最高，深色大块曲线更低。在 \(t_f \gt  0\) 一侧，大块反超，小块趋平。当 \(k \gt  t_f \gt  0\) 时，每块尾部 \(k-t_f\) 实际看不到近期输入，连贯性受损。极小 \(k\) 每例只提供 \(k\) 帧监督目标，训练低效也会偏低。

代价是更新率 \(r_{update} = 1/k\) 与稳定性的互换。小 \(k\) 更新频繁但容抖与吞吐压力大，大 \(k\) 缓冲稳定但纳入最新输入更慢。三项指标均在同一批 1,024 个片段上汇总，原文未说明按样本平均还是分组宏平均，也未报告方差与置信区间，不宜把曲线差距读作逐样本显著性，多因素同变时只报联合差异。

### 超前补偿不稳定时现场部署还缺什么

核心结论是朴素极大似然流式训练不足以支撑连贯伴奏。训练语料是编配完好的多轨合成音频，缺少错音、纠错动作与双向互适应，模型在 \(t_f \le -0.4\) 时对真实输入与随机输入的评分几乎无差，学到的是依赖自身历史与乐器标记的延续，而非预判与协作。随机输入无差与长提示增益两项证据共同指向这一点，听测中 \(t_f = -1\) 的流式模型差于随机配对，进一步排除了只是分数假象的可能。

#### 后续方向的任务分工

预判、纠错与互适应构成一组分工明确的术语组合。预判指在输入尚未到达前对近未来走向做出音乐决策，用于补偿不可避免的系统延迟，纠错指在出现错位后调整后续块以恢复对齐，用于把失配拉回同拍，互适应指双方演奏者相互让步而非单向跟随，用于刻画现场合奏的协作关系。三者搭配的原因是现场即兴同时需要前瞻、容错与协作，缺一即退回离线延续，新增作用是把朴素延续式生成的单点目标拆为可训练的交互能力，一步运算可理解为在模拟延迟造成的错位下要求模型下一块输出纠正偏差而非重复最优延续。

作者据此提出 3 条后续方向。在训练中注入由模拟延迟带来的合成错位，让模型学会纠错而非只预测最优延续。把单向跟随扩展为演奏者之间的相互适应，捕捉共同调整而非一方迁就。把从领先到跟随的不同交互风格显式编码进生成目标，以区分主动引导与被动配合。这些都超出本文网格扫描的范围，本文未验证其中任何一种，须当作待检验的假设，不宜当作已证改进。

#### 部署边界与复现口径

块长与可见度的交互进一步限定了可部署组合。较大块在 \(t_f \gt  0\) 时靠缓冲与稳定解码获益，在 \(t_f \lt  0\) 时因每块更大部分落在可见输入之外而受损，原文明确指出仅在 \(k \gt  t_f \gt  0\) 时后段 \(k - t_f\) 实为缺乏近期依据的延续。过小块如 0.04 s 至 0.2 s 也可能偏弱，原因是每例仅提供 \(k\) 帧监督目标，训练效率偏低，该多因素同变不宜单归因于更新率一项，也不宜反推更小即更灵敏。

部署边界同样未验证。可行域只给出 \(t_f \ge \tau_{sys} + \tau_{jitter}\) 与 \(t_{gen}(k) \le k\) 的条件，没有报告真实系统延迟、抖动余量、生成耗时、实时率与显存。数据为合成器渲染的 145 小时多轨音频，听测限 10 s 片段与 6 轨以内输入，与人声吉他现场即兴仍有距离，离线整段生成的最优值不宜直接当作现场可达目标，阈值相等时的对齐动作也未实测。

边界侧须区分已验证的网格趋势与未验证的系统断言。原文把交互系统工程留待后续，未报告真实采集延迟、抖动余量与生成耗时，网格最优与系统可达须分开理解。所给材料未见附录，复现时应以正文披露的编解码采样率、每秒帧率与块长单位为准，不宜凭记忆补充缺失数值。

原文称发布代码库与预训练检查点并给出试听页链接，所给资源清单把该链接标为第三方提及且当前可达，未确认作者仓库的公开状态。复现时应先核对采样率、帧率与块长单位，再对照同一输入下 \(t_f = 0\)、\(t_f = 1\) 与随机配对的试听差别，也不宜把神经代理分数当作人工听感的替代。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入与目标均为 32 kHz 音频，经因果 DAC 编解码以 50 Hz 输出码本帧，每帧取前 4 层残差向量量化索引，延迟图案额外增加 0.06 s，训练与评测截取 10 s 窗口，活跃度筛选用 50 Hz 的 A 加权短时均方根，低于 -60 dB 判静音，输入与目标非静音帧至少 50% 重叠，块长 \(k = 1\) 对应 0.02 s，另扫 0.04 s、0.1 s、0.2 s、1.0 s 与 2.0 s
- **训练与评测数据**：Slakh2100 数据集，共 145 小时由 MIDI 经专业音源渲染的多轨音频，每次随机选一路非人声目标分轨并混合其余分轨为输入，按 18 类通用 MIDI 乐器条件，评测在 1,024 个测试片段上进行，听测用 10 s 且 6 轨以内样本并招募 24 位参与者
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量、训练步数与总耗时，只给出批大小与优化器设置，推理硬件与显存占用同样未披露
- **核心超参数与配置**：解码器 16 层、16 头、隐层尺寸 1,024，掩码参照 20 层同头宽，交叉熵损失与 Adam 优化器，学习率线性热身加余弦衰减峰值 \(1\times10^{-4}\)，流式批大小 64，掩码批大小 96，解码器采样温度 1.0 与截断阈值 200，掩码层噪声温度与步数及引导强度 2.0 按原文逐层设置
- **推理速度与部署开销**：原文未披露实时率、首包延迟与显存实测，只给出吞吐条件与延迟条件，解码器块内自回归而块间无重叠推进，掩码参照按层多步迭代更新
- **开源产物与协议状态**：原文称发布代码库与预训练检查点并给出试听页链接，所给资源清单把该链接标为第三方提及且当前可达，未确认作者仓库的公开状态，复现前须自行核对链接与版本
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以未来可见度 tf 与块时长 k 双轴形式化流式分块预测并统一离线前缀解码与掩码生成，问题建模清晰可验证。

- 核心优势：小正 tf 下连贯性与节奏陡增并接近离线前缀解码器，随机输入替换与长提示暖启动对照揭示低可见度依赖自身历史。

- 核心优势：在 1024 片段上以 COCOLA、BeatF1 与 FAD 对比随机配对与双离线参照，并以 24 人盲听 Wilcoxon 符号秩 Bonferroni 检验验证偏好排序。

- 主要短板：可行域写作 tf≥τsys+τjitter 与 tf<0 提前补偿直觉存在方向矛盾且未解释，FAD 零点退化峰与极小 k 低效止于作者推测无对照隔离。

- 主要短板：离线 StemGen 高于全部流式且 tf=-1 主观显著低于随机配对，FAD 在零点最差，评测仅限 Slakh2100 渲染 10s 窗无跨数据集泛化且无数值表。

- 主要短板：论文明确只做模型设计训练而交互系统工程留待未来，未实测 tgen、RTF、延迟抖动与硬件规格，实时流式主张仅属口头声称。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
