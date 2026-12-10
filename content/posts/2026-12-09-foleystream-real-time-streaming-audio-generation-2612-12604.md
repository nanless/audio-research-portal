---
title: "FoleyStream: Real-Time Streaming Audio Generation for Long Videos"
date: 2026-12-09
draft: false
tags: [视频到声音生成, 一致性模型与少步蒸馏, 流式处理, 实时处理, 测试时计算扩展]
categories: [论文速递]
description: "针对长视频流中拟音需要增量同步生成的难题，FoleyStream 用分块因果重构继承双向模型的声学先验，并以多模态缓存与语义时间监督维持连贯与对齐，在 200 个长视频上提升了 IB-Score 与 DeSync，代价是 5.31B 参数与测试时多候选带来的算力开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12604"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "FoleyStream 如何为长视频流实时生成连贯且对齐的拟音"
paper_digest_original_title: "FoleyStream: Real-Time Streaming Audio Generation for Long Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12604v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12604v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12604v1.pdf"
paper_digest_primary_task: "视频到声音生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"method","id":"method.test-time-scaling","label":"测试时计算扩展"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长视频流中拟音需要增量同步生成的难题，FoleyStream 用分块因果重构继承双向模型的声学先验，并以多模态缓存与语义时间监督维持连贯与对齐，在 200 个长视频上提升了 IB-Score 与 DeSync，代价是 5.31B 参数与测试时多候选带来的算力开销。"
paper_digest_reader_sections: [{"heading":"长视频流为何需要因果拟音：延迟、记忆与对齐三重矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FoleyStream 总览：因果重构、三阶段训练与双设备并发","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多模态缓存、历史刷新与多候选优选","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段因果训练：微调、蒸馏与分布匹配加对齐监督","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"长视频基准的数量优势与频谱现象","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"缓存与对齐损失的归因：数量下降与出画后的节奏维持","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"成立前提、复现边界与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Advanced Micro Devices, Inc."],"name":"Mengmeng Ge"},{"affiliations":["Advanced Micro Devices, Inc."],"name":"Takashi Isobe"},{"affiliations":["Xi’an Jiaotong University"],"name":"Weinong Wang"},{"affiliations":["Advanced Micro Devices, Inc."],"name":"Dong Zhou"},{"affiliations":["Advanced Micro Devices, Inc."],"name":"Dong Li"},{"affiliations":["Advanced Micro Devices, Inc."],"name":"Emad Barsoum"}]
paper_digest_abstract_sha256: "3eb1ed62afb9309dfa5fb833cd8f605fa033af6fb3ba19651ced18352cc2bc46"
paper_digest_sidecars: {"citation.bib":{"sha256":"c4b81d3c320f149e6d64616b17c8f00c848448b70f0f8208ef7d50509a1c90d5","url":"/audio-research-portal/client/papers/2026-12-09/2612-12604/citation.bib"},"citation.json":{"sha256":"9f4815ce534771673f1382ec57ac1833bd901ec3c25710346867acfb2470912c","url":"/audio-research-portal/client/papers/2026-12-09/2612-12604/citation.json"},"citation.ris":{"sha256":"7c4ed6c299a99eb6c22581d3b458b237ef565ac5efb4303737423a080e58b5c1","url":"/audio-research-portal/client/papers/2026-12-09/2612-12604/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4344d2efb93a8ac32651eef0f6cd8e1360e9f0cdd98a5d4ac7f76f06fcd5d290","url":"/audio-research-portal/client/papers/2026-12-09/2612-12604/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ae4ad857c1fea73018434195ba5eedbfd2aee666b6f0551ed16cab7f0e2a3b8a"
paper_digest_api_reader_plan_sha256: "750f4390ab1c74bad5e086c4275efed80552b3f5e4f4c6571b688b1694615298"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fdce57175d53a64699e80eb16db680dd194cfdde1bf181a20eaf218aeb2fca1b"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "47650da9a80a03ac359d2f0201c40969ac01b8630904302ff459acf0cc78b1ad"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bc1700c34fdec6f900c2ca263e6da9eaa8ab16c7cbe0837cc9b2b2354ccf6244"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d3a0eb81a75badbd143877646b46b20c0c98e063e90bcbfb1d8f93ba28f078f7"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 FoleyStream 如何为长视频流实时生成连贯且对齐的拟音

> 英文题目：*[FoleyStream: Real-Time Streaming Audio Generation for Long Videos](https://arxiv.org/abs/2612.12604v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Mengmeng Ge：Advanced Micro Devices, Inc.
- Takashi Isobe：Advanced Micro Devices, Inc.
- Weinong Wang：Xi’an Jiaotong University
- Dong Zhou：Advanced Micro Devices, Inc.
- Dong Li：Advanced Micro Devices, Inc.
- Emad Barsoum：Advanced Micro Devices, Inc.

## 📌 核心摘要

**问题与瓶颈：** 视频到音频生成以视频帧序列为输入，以与画面语义和时间对齐的拟音波形为输出，长视频流要求每到达一个短视觉块就增量给出声音并保持长程声学连续。现有主流路线是在完整短片上做双向扩散离线合成，推理时需缓冲足量未来帧才起声，造成声反馈延迟。若把短窗独立生成，窗内可用上下文少于训练，跨块事件语义与起音线索被切断，独立声段在边界处出现音色突变与节奏断裂。保留历史又在全双向注意力下重复计算历史特征与键值状态，计算随长度增长而难以维持实时，有限上下文还使跨块锤击等情形的材质归属与接触时刻同步失去依据。

**核心思路与方法架构：** 与最接近的预训练双向基线相比，本文保留其多模态扩散变换器声学先验与语义编码，仅把注意力、位置编码与局部时序聚合改为块级因果并增加缓存与对齐监督，其余生成能力通过三阶段因果训练继承。沿单条样本看，视频以 24 fps 输入，语义分支逐帧编码，同步分支用覆盖当前 1 秒块与前块末尾 0.28 秒的 1.28 秒重叠窗提取运动线索。音频以 48 kHz 采样，经 DAC-VAE 编码为 50 Hz 下每 1 秒块 50 个 128 维隐向量，模型每次只去噪当前块。音频缓存保留声学连续性，视觉缓存保留遮挡前动作语义，注意力同时融合双缓存与当前视觉输入，并用当前视觉刷新音频缓存，最近 5 个块滚动保留而不重算全部历史。解码时联合前块重建并延迟输出末尾 0.12 秒以补足卷积上下文。冻结与更新边界清晰，首阶段微调因果模型，次阶段同源蒸馏为 4 步推理，末阶段冻结双向教师并更新学生与辅助模型做分布匹配与自展历史训练，全程仅用当前及历史块，满足流式约束并直击延迟与断裂根因。

**关键实验与核心代价：** 在 200 个 30 秒至 60 秒的游戏、室内与室外长视频基准上，测试时扩展版本语义一致性指标 ImageBind 分数（IB-Score，越高越好 ↑）为 0.38，高于 HunyuanVideo-Foley 的 0.34，时间不同步误差（DeSync，越低越好 ↓）为 0.45，低于后者的 0.55，人工主观平均意见分语义项（MOS-S，越高越好 ↑）为 4.37，高于后者的 3.65，客观语义与同步指标与人工听测方向一致，但论文未说明听众数与区间计算方式。去掉多模态缓存后 IB-Score 从 0.38 变为 0.34，DeSync 从 0.45 变为 0.53，雪地行走遮挡后脚步瞬态消失，说明长程历史是主导收益来源。质量代价集中在扩展策略，表中用时（Time）4 步生成为 3.8 s，低于双向基线的 15.1 s，而 4 候选并行优选将该用时推高至 15.2 s，需双设备异步才能不增加端到端延迟。

**适用边界与深读导览：** 结论成立前提是 1 秒块、最近 5 个块缓存与 24 fps、48 kHz 处理链，在 30 秒至 60 秒的游戏与室内外视频上验证，未覆盖小时级直播、剧烈转场与多声源重叠下的缓存污染与误差累积，单设备部署仍需在质量与 15.2 s 级用时之间取舍，随文提及的演示可对照基线试听频谱瞬态与静音段泄漏现象。深读时可重点核查双缓存刷新与语义时序损失如何在只见历史条件下同时维持音色连续与起音对齐，以及空闲算力换质量策略的真实吞吐边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 长视频流为何需要因果拟音：延迟、记忆与对齐三重矛盾

拟音是理解交互与环境状态的重要听觉线索，脚步声应当跟随行走节奏，撞击声应当出现在接触瞬间，持续的环境声还应反映场景变化。对于长视频流，声音既要保持音色连续，又要随动作推进与场景切换保持语义与时间一致。这种同步的音视频输入还能服务场景理解与事件推理，并为具身智能提供互补信息。当动作持续或场景切换时，声音的延续性与切换的及时性同样重要，否则会出现声画脱节。

当前主流视频生成声音模型多采用双向扩散，对完整可见的短片段离线合成。将其直接用于流式视频会遇到延迟与上下文矛盾：等待完整视觉窗口会推迟声音反馈，改用更短窗口独立生成又缺少训练时的时域上下文，片段边界容易出现音色突变与不连续。若保留历史并用双向注意力重复处理，则历史特征与其键值状态需要反复计算，开销随序列变长而增加。这种矛盾在长视频中尤为突出，因为事件可能跨越多个分块，而模型在训练时见过的是完整上下文。

长时一致性需要同时保留声音历史与视觉历史，前者维持已建立的音色与连续性，后者保留当前帧缺失的运动与交互线索。例如机器被短暂遮挡时，仅看当前画面可能错误中断持续声。又如锤子在一个分块靠近物体，在下一个分块敲击，撞击声既要对准接触时刻，又要体现木材或金属等材质差异，跨分块的语义与起始点线索很容易被切断。若仅依赖当前分块，持续声会被误判为新事件，瞬态声则可能因上下文不足而错过起始时刻。

原文将难点归纳为四个方面：设计多模态因果架构，保留预训练声学先验的因果训练，跨分块维护与更新音视频缓存，以及在局部上下文中实现起始点与语义对齐。FoleyStream 正是围绕这四个方面，用分块因果生成继承双向模型的声学先验，并通过缓存与显式对齐监督实现实时合成，为后续方法与实验奠定目标。这种设计既要保证实时性，又要保证长时连贯与精细对齐，是全文评估的核心。

### FoleyStream 总览：因果重构、三阶段训练与双设备并发

下面总览图有助于一次看清数据流与监督关系，上方为双设备并发流程，下方从左至右为三个训练阶段。图中上方显示提示词驱动因果视频模型产生可视分块，FoleyStream 为每个可视分块生成音频分块，红色箭头表示历史传递，多个候选中的手势标记表示优选结果，下方虚线框区分不同阶段的输入与损失回传路径。

[![原论文 Figure 2：Overview of the FoleyStream framework.](https://arxiv.org/html/2612.12604v1/cvpr_foley_pipeline_v3.png)](https://arxiv.org/html/2612.12604v1/cvpr_foley_pipeline_v3.png)

*论文图 1：双设备并发与三阶段训练总览，上路交替推进视频与音频分块，下路展示因果微调到分布匹配流程（原论文 Figure 2）。*

图中上方显示提示词驱动因果视频模型产生 \(v^{1}\) 至 \(v^{N}\) ，FoleyStream 为每个可视分块并行生成多个音频候选并选出最优，选中者经红色历史箭头进入下一时刻。下方的三个训练框用火焰表示可训练模块，用雪花表示冻结模块，一致性蒸馏比较学生与指数滑动平均模型的干净音频预测，分布匹配则用双向教师与辅助模型约束学生分布，并附加语义与时间损失。

与最近的双向基线相比，保留的是预训练的多模态扩散变换器与声学先验，替换的是注意力与位置编码的时间依赖。音频自注意力与音视频联合注意力施加分块掩码，仅允许当前与此前分块，块内仍可双向交互。音频与视觉旋转位置编码对齐到同一时间轴，局部时域聚合保留前一分块并去除后续分块，分块相关的噪声条件按时序对应映射到视觉标记。这种重构使模型在推理时可复用历史键值状态，避免对长序列重复计算，从而支持滑动局部注意力窗口。

以 1 秒样本为例，24 fps 视频经 SigLIP 逐帧编码语义，Synchformer 用 1.28 秒重叠窗覆盖当前 1 秒与前一分块末 0.28 秒以捕捉跨界运动，48 kHz 音频经 DAC-VAE 编为 50 Hz 的 128 维隐向量，每块含 50 个向量，8 块组成训练序列。卷积解码时将新块与前一块联合解码并暂扣新块末 0.12 秒，待下一分块补足上下文后再输出，流式波形与整段解码基本一致，推理每块仅用 4 步去噪且无需单独的无条件评估。文本提示词同时参与条件，补充场景与动作的语义先验，与视觉线索共同约束声音身份。

### 多模态缓存、历史刷新与多候选优选

多模态缓存是维持长时连贯的核心，它用两路历史分别承担不同功能，声音历史维持音色连续，视觉历史补充当前缺失的运动线索。以下示意展示了缓存如何进入多模态融合、如何在局部注意力窗内复用，以及如何用当前视觉输入刷新音频缓存，有助于理解历史为何不必重复计算即可提供更长上下文。

[![原论文 Figure 3：Illustration of the Multi-Modal Caching mechanism.](https://arxiv.org/html/2612.12604v1/worldfoley_kvcache_new.png)](https://arxiv.org/html/2612.12604v1/worldfoley_kvcache_new.png)

*论文图 2：多模态缓存示意，融合层结合提示与新视觉块，局部窗口复用历史并用当前输入刷新音频缓存（原论文 Figure 3）。*

图中下方用蓝色表示已缓存可视分块，用深浅绿色区分当前与已缓存音频分块，黑色向上箭头表示新生成的音频分块进入注意力，红色弯箭头表示音频重缓存。注意力在局部窗口内同时看到当前视觉输入与最近 \(L\) 个历史分块，实验取 \(L\) 为 5 ，超出则淘汰最旧条目。关键在于每次用当前视觉输入刷新音频缓存，使历史音频表征随视觉内容演化，从而区分旧事件延续与新事件起始。两路缓存各保留最近 5 块，旧条目按序淘汰，既提供更长上下文，又避免显存随时间无限增长。

#### 候选评分的计算目标与选择规则

测试时扩展利用音频分支约 8 倍的速度优势，在等待下一可视分块的空闲时间内并行生成 \(M\) 个候选，实验取 \(M\) 为 4 。所有候选共享当前视觉输入 \(v^{k}\) 与缓存历史，仅噪声采样不同。评分需同时反映语义相似与时间同步，其中 \(S\) 为 ImageBind 相似度，\(D\) 为归一化到 0 至 1 的时间偏移幅度，偏移越小同步奖励越高。

\[\mathcal{R}(v^{k},a_{m}^{k})=\frac{1}{2}\left[\mathcal{S}_{\mathrm{IB}}(v^{k},a_{m}^{k})+1-\Delta\widetilde{T}(v^{k},a_{m}^{k})\right],\]

该式的直觉是将语义与同步放在同一量纲取平均，1 减去偏移幅度使方向与相似度一致，均为越大越好。当候选与画面语义无关或偏移接近归一化上限时，奖励明显降低。当偏移为零且语义完全匹配时奖励取高值。奖励直接驱动下一式的逐分块优选，选中者既作为当前输出，也进入后续历史影响自回归，下一式给出优选过程，其中 \(m\) 为最优索引。

\[m^{\star}=\arg\max_{m}\mathcal{R}(v^{k},a_{m}^{k}),\qquad a_{\star}^{k}=a_{m^{\star}}^{k}.\]

该式的直觉是在同一视觉条件下做逐块独立比较，不跨块累积，避免长序列搜索膨胀。当多个候选奖励接近时，取最大者仍能保持稳定输出。当奖励差距微小但噪声不同时，选择相当于用闲置算力做感知筛选。被选中的音频一方面直接送入波形解码，另一方面写入音频缓存，与视觉历史一起约束下一分块，从而将测试时计算转化为质量增益而不增加端到端延迟。这种机制把闲置算力转化为感知增益，是双设备异步流程中不增加端到端延迟的关键。

### 三阶段因果训练：微调、蒸馏与分布匹配加对齐监督

因果微调旨在把双向权重迁移为分块因果生成，同时保留声学先验。训练时选取音频分块 \(k\) ，用含噪隐变量连接干净隐向量与标准正态噪声，\(t\) 在 0 至 1 之间为归一化噪声水平，\(u\) 为条件速度预测器。模型以扰动后的音频历史、当前与前一视觉分块及提示词为条件，仅监督所选分块，部分样本随机丢弃历史以增强无历史时的视觉驱动能力。

\[\mathcal{L}_{\mathrm{FM}}=\mathbb{E}\left[\left\|u_{\theta}(a_{t}^{k},t)-(\epsilon^{k}-a_{0}^{k})\right\|_{2}^{2}\right],\]

该式的物理直觉是让预测速度逼近从干净样本指向噪声的直线方向，误差为均方距离。当 \(t\) 接近 0 时输入接近干净音频，目标接近噪声残差，当 \(t\) 接近 1 时输入接近纯噪声，监督仍指向同一向量场。梯度仅更新学生速度场，历史扰动与噪声水平条件使模型适应不完美历史。该阶段学习率为 \(2 \times 10^{-5}\) 量级，共 50,000 次迭代。下一阶段将多步模型压缩为少步模型，其中 \(s\) 为低于 \(t\) 的相邻噪声水平。

\[\displaystyle\mathcal{L}_{\mathrm{CD}}=\mathbb{E}\Big[\big\| \displaystyle a_{t}^{k}-t\,u_{\theta}(a_{t}^{k},t)-\big[\widetilde{a}_{s}^{k}-s\,u_{\bar{\theta}}(\widetilde{a}_{s}^{k},s)\big]\big\|_{2}^{2}\Big],\]

该式的直觉是要求学生在 \(t\) 处的干净音频预测与滑动平均模型在 \(s\) 处的预测一致，从而把引导蒸馏进学生，推理无需两次评估。若两端预测完全一致则损失为零，若教师单步偏差大则驱动学生修正。该阶段噪声表为 48 步，引导尺度为 4.5 ，滑动平均衰减为 0.99 ，学习率为 \(1 \times 10^{-5}\) 量级，共 20,000 次迭代，教师、学生与平均模型共享同一扰动历史。

第三阶段用冻结的原始双向模型做教师，可训练的双向辅助模型拟合学生分布，两者去噪差异引导学生更新，并引入自生成历史展开以缩小训练与推理差距。学生每 5 次迭代更新一次，学习率学生为 \(2 \times 10^{-5}\) 量级，辅助模型为 \(1 \times 10^{-5}\) 量级，共 20,000 次迭代，分布匹配权重为 1.0 ，语义损失与时间损失权重各为 0.1 。语义损失取完整生成片段与视频帧的 ImageBind 分数之负，时间损失用回归头预测每块偏移并惩罚偏离零，偏移采样在负 0.5 秒至 0.5 秒之间并归一化到负 1 至 1 ，同步预测器微调 6,000 次。同步回归头将原分类头替换为三层回归，直接惩罚偏移幅度，比离散分类更适合约束同步误差的大小。

### 长视频基准的数量优势与频谱现象

评测在 200 个 30 秒至 60 秒的 YouTube 视频上进行，覆盖游戏、室内与室外多事件场景。指标方向为 IS 越高越好，IB-Score 越高越好，DeSync 越低越好，CLAP 越高越好，人工听测 MOS-Q 、MOS-S 与 MOS-T 均为越高越好。公平性上，FoleyStream 参数量为 5.31B ，与 HunyuanVideo-Foley 相同，均为因果流式逐块输入，而对比的双向模型需全片观察或更多去噪步数。

| Method | Audio Quality IS ↑ | Semantic Consis. IB-Score ↑ | Temporal Align. DeSync ↓ | Text-Audio CLAP ↑ | Human Evaluation MOS-Q ↑ | Human Evaluation MOS-S ↑ | Human Evaluation MOS-T ↑ | Runtime Params. | Runtime Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MMAudio-L [3] | 17.19 | 0.30 | 0.51 | 0.23 | 3.28 ± 0.91 | 3.04 ± 0.79 | 3.15 ± 0.85 | 1.03B | 3.2s |
| ThinkSound (w/ CoT) [12] | 11.83 | 0.26 | 0.57 | 0.19 | 3.02 ± 0.85 | 3.32 ± 0.74 | 3.26 ± 0.80 | 1.3B | 2.8s |
| HunyuanVideo-Foley [18] | 15.06 | 0.34 | 0.55 | 0.22 | 3.42 ± 0.97 | 3.65 ± 0.81 | 3.54 ± 0.83 | 5.31B | 15.1s |
| Ours (w/o ITS) | 16.81 | 0.37 | 0.47 | 0.24 | 4.07 ± 0.94 | 4.28 ± 0.63 | 4.21 ± 0.73 | 5.31B | 3.8s |
| Ours (w/ ITS) | 17.35 | 0.38 | 0.45 | 0.25 | 4.15 ± 0.88 | 4.37 ± 0.68 | 4.30 ± 0.71 | 5.31B | 15.2s |

不使用测试时扩展时，FoleyStream 的 IS 为 16.81 ，IB-Score 为 0.37 ，DeSync 为 0.47 ，CLAP 为 0.24 ，已在语义与时间两项超过三个双向模型，此时 IS 仍低于 MMAudio-L 的 17.19 ，说明无扩展时纯音质未占优。使用扩展后 IS 升至 17.35 ，超过 MMAudio-L 的 17.19 ，IB-Score 为 0.38 ，DeSync 降至 0.45 ，CLAP 为 0.25 。人工听测中质量、语义与时间三项分别达 4.15 、4.37 与 4.30 ，均高于 HunyuanVideo-Foley 的 3.42 、3.65 与 3.54 。代价是耗时从 3.8 秒增至 15.2 秒，与 HunyuanVideo-Foley 的 15.1 秒相当，但原文指出双设备并发时音频分支的等待时间可被利用，稳态吞吐不受影响。神经代理与人工听测方向一致，均显示完整模型最优，且时间与语义增益大于纯音质增益。

以下 30 秒真实视频对比包含游戏与第一人称两组场景，绿色虚线标出动作切换点，有助于对照频谱瞬态与事件起始的关系。上方为视频帧与文字标注的动作阶段，下方四行分别为 FoleyStream 、HunyuanVideo-Foley 、MMAudio 与 ThinkSound 的频谱，横轴为时间，亮度表示能量。

[![原论文 Figure 4：Qualitative comparison with V2A models on 30-second real-world videos.](https://arxiv.org/html/2612.12604v1/worldfoley_real.png)](https://arxiv.org/html/2612.12604v1/worldfoley_real.png)

*论文图 3：游戏与第一人称场景的频谱对比，四行分别为本方法与三个双向模型，虚线标出动作切换（原论文 Figure 4）。*

从频谱形态看，FoleyStream 在奔跑段呈现密集而规则的垂直瞬态，在打斗与倾倒、摇晃段出现持续宽带成分，且静音段泄漏较少。相比之下，HunyuanVideo-Foley 与 MMAudio 在相同位置出现频谱涂抹，瞬态变宽或缺失，第一人称场景中 MMAudio 的细节更为模糊。ThinkSound 在静音段仍有较强底噪，听感上不够干净。这些现象与 DeSync 和 IB-Score 的数量差异一致，但频谱仅为视觉代理，仍需结合人工听测理解，神经代理与人工听测在此并未出现反转。游戏场景的密集瞬态对应脚步与打斗节奏，第一人称场景的宽带成分对应倾倒与摩擦，静音段的干净程度反映模型对无事件区间的抑制能力。

### 缓存与对齐损失的归因：数量下降与出画后的节奏维持

消融在同一长视频基准上移除多模态缓存或两项对齐损失，以验证各模块归因。表中 Ours 指带扩展的完整模型，其余行为去除某一项后的变体，指标方向与主表一致。缓存长度固定为 5 ，损失权重固定为 0.1 ，推理步数固定为 4 ，每次仅改变被考察的单一因素以保证可比性。

| Method | Audio Quality IS ↑ | Semantic Consis. IB-Score ↑ | Temporal Align. DeSync ↓ | Text-Audio CLAP ↑ | Human Evaluation MOS-Q ↑ | Human Evaluation MOS-S ↑ | Human Evaluation MOS-T ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| w/o MMCache | 15.97 | 0.34 | 0.53 | 0.22 | 3.73 ± 0.81 | 3.77 ± 0.64 | 3.68 ± 0.74 |
| w/o ℒsem | 16.24 | 0.35 | 0.49 | 0.23 | 3.95 ± 0.86 | 4.15 ± 0.69 | 4.09 ± 0.78 |
| w/o ℒtemp | 15.85 | 0.36 | 0.51 | 0.23 | 3.81 ± 0.81 | 4.02 ± 0.61 | 4.03 ± 0.82 |
| Ours | 17.35 | 0.38 | 0.45 | 0.25 | 4.15 ± 0.88 | 4.37 ± 0.68 | 4.30 ± 0.71 |

去除缓存后 IS 从 17.35 降至 15.97 ，IB-Score 从 0.38 降至 0.34 ，DeSync 从 0.45 升至 0.53 ，CLAP 从 0.25 降至 0.22 ，人工三项也分别降至 3.73 、3.77 与 3.68 ，为三项消融中数值最低。去除语义损失后 IB-Score 降至 0.35 ，去除时间损失后 DeSync 升至 0.51 且 IS 降至 15.85 ，说明两项损失分别主导语义与同步，但均未使模型崩溃。原文未做缓存长度、候选数与损失权重的细粒度扫描，是归因完整性的缺口。三项消融均保留其余模块不变，说明性能下降确由被移除项引起，而非训练波动。

以下雪地行走消融直观展示了缓存的作用，顶部 4 帧从脚部可见过渡到脚部出画，红色虚线标出阶段边界。该场景移除了直接视觉线索，适合检验历史是否维持节奏。中间为无缓存模型的频谱，下方为完整模型的频谱，横轴为 0 秒至 15 秒，纵轴为频率。

[![原论文 Figure 6：Ablation study of MMCache.](https://arxiv.org/html/2612.12604v1/foley_cache_ablation_new.png)](https://arxiv.org/html/2612.12604v1/foley_cache_ablation_new.png)

*论文图 5：雪地行走缓存消融，脚部从可见到出画，无缓存节奏中断而完整模型保持等间隔瞬态（原论文 Figure 6）。*

对比可见，无缓存时前 4 秒脚步瞬态清晰，出画后宽带能量迅速衰减，节奏中断。完整模型在 4 秒至 15 秒仍保持等间隔垂直瞬态，频谱结构与前段一致。这说明视觉历史与音频历史共同维持了持续事件的表征，避免仅依赖当前画面导致的错误中断。该结论成立的前提是事件在历史中已建立稳定模式，若起始即无视觉线索则无法外推，原文也未评测极长遮挡下的漂移。若历史中尚未建立脚步模式，或遮挡时间远超缓存长度，模型仍可能漂移，这一点未在现有评测中覆盖。

### 成立前提、复现边界与工程选型建议

上述结论成立依赖具体前提：训练为 100,000 个 VGGSound 音视频对，评测为 200 个 30 秒至 60 秒视频，音频 48 kHz 与视频 24 fps ，缓存 5 块与每块 4 步推理。泛化展示涉及枪战、格斗与动画等真实长视频，但原文未报告方差与置信区间，人工听测的听众数与流程未披露，而 MOS 标准差约 0.6 至 0.9 ，说明个体差异较大，IS 等神经代理不能替代人工听测。

部署与复现边界同样明确，双设备并发、0.12 秒解码延迟与 1.28 秒同步窗口之外的单设备、不同帧率或小时级视频均未验证。代码是否开源、权重是否提供下载、系统是否可直接运行三件事在原文中均未给出可核验链接，本次也未收到可验证资源，不可视为已公开。复现需按披露超参重建三阶段训练与同步回归头，补充材料中的视听演示仅可对照现象，不可作为数量证据。

工程上若追求低延迟可选用无扩展版本，其耗时为 3.8 秒且对齐已超过双向模型。若具备双设备并行条件，可用 4 候选扩展换取对齐增益而不增加稳态延迟。若场景遮挡较多应保留长度为 5 的缓存，若偏重语义或同步可分别检查两项对齐损失。代价是参数量 5.31B 较大，扩展时算力明显增加，而纯音质增益有限，选型应在延迟、算力与对齐需求之间权衡。若算力有限，应优先保证缓存与对齐监督，而非盲目增加候选数，因为后者对纯音质提升相对有限。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 24 fps，音频 48 kHz，DAC-VAE 编为 50 Hz 的 128 维隐向量，每块 50 个向量对应 1 秒，训练序列含 8 块，Synchformer 窗 1.28 秒，解码暂扣 0.12 秒，每块去噪 4 步
- **训练与评测数据**：训练用来自 VGGSound 的 100,000 个音视频对并带文本描述，评测用 200 个 30 秒至 60 秒 YouTube 视频，覆盖游戏、室内与室外多事件场景，原文未披露更细划分与标注流程
- **算力与训练耗时**：原文未披露训练所用加速器型号与数量、训练耗时与推理硬件配置，仅给出参数量与延迟数字
- **核心超参数与配置**：因果微调 50,000 次学习率 0.00002，一致性蒸馏 20,000 次学习率 0.00001，噪声表 48 步引导尺度 4.5 滑动平均衰减 0.99，分布匹配 20,000 次学生 0.00002 辅助模型 0.00001 学生每 5 次更新一次，匹配权重 1.0 语义与时间权重各 0.1，缓存 5 块候选 4 个，同步回归微调 6,000 次学习率 0.000002
- **推理速度与部署开销**：流式推理每块 4 步去噪且无需单独无条件评估，缓存最近 5 块，每块并行 4 候选，音频分支约快 8 倍，无扩展耗时 3.8 秒带扩展 15.2 秒，参数量 5.31B，解码输出延迟 0.12 秒
- **开源产物与协议状态**：原文未给出经核验可用的代码、权重、数据或演示链接，本次也未收到可验证资源，不可视为已公开，复现需按文中结构与超参自行实现
- **附录与补充材料要点**：补充材料含与因果视频模型结合及真实长视频的视听演示，提及枪战、格斗与动画场景的泛化现象，同步回归头由分类改为三层回归并在 1 秒窗口上微调

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12604v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：用扩展后 IB-Score 0.38 高于 HunyuanVideo-Foley 的 0.34，DeSync 0.45 低于 0.55，MOS-S 4.37 高于 3.65 且客观主观方向一致。

- 核心优势：去掉多模态缓存后 IB-Score 从 0.38 降至 0.34，DeSync 从 0.45 升至 0.53，雪地行走遮挡案例证实历史缓存是主导收益来源。

- 主要短板：未用扩展时 IS 16.81 低于 MMAudio-L 的 17.19 未达全指标最优，且 MOS 未说明听众数与区间计算，自建基准未公开划分无显著性检验。

- 主要短板：宣称实时流式却未给出 RTF 与测试硬件规格，测试时扩展用时从 3.8s 升至 15.2s 需双设备异步，单设备部署代价显著。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
