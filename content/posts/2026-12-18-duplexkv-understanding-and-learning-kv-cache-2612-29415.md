---
title: "DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models"
date: 2026-12-18
draft: false
tags: [全双工语音交互, 模型压缩, 高效推理, 实时处理, 长音频处理]
categories: [论文速递]
description: "全双工语音模型即使静音也持续写入键值缓存，DuplexKV 用轻量 \\(L_0\\) 门控联合注意力和近因，在每键值头固定预算下淘汰词元，并用大语言模型评审器的判定调优门控；在 Full-Duplex-Bench v1.0 用户打断任务中，它在原文比较里以每键值头 32 与 64 个词元的预算取得最高评审分并扩大长会话优势，代价是额外训练、判定收集以及质量结论仍依赖模型评审而非人工听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.29415"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全双工语音模型的键值缓存淘汰：内容、说话流与固定预算"
paper_digest_original_title: "DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.29415v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.29415v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.29415v1.pdf"
paper_digest_version_manifest_sha256: "e3b7cd14aab0ac2fd197b33338f6396eb304b1d329ce10685f6cfb54fa588d89"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "模型压缩"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "全双工语音模型即使静音也持续写入键值缓存，DuplexKV 用轻量 \\(L_0\\) 门控联合注意力和近因，在每键值头固定预算下淘汰词元，并用大语言模型评审器的判定调优门控；在 Full-Duplex-Bench v1.0 用户打断任务中，它在原文比较里以每键值头 32 与 64 个词元的预算取得最高评审分并扩大长会话优势，代价是额外训练、判定收集以及质量结论仍依赖模型评审而非人工听测。"
paper_digest_reader_sections: [{"heading":"全双工会话把静音也写进缓存，错误淘汰会让回答失去内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"门控、注意力与近因在每个键值头内合成固定预算排名","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"缓存内容与说话流共同决定淘汰代价，固定回复的似然无法覆盖生成失败","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两遍前向让门控对自身淘汰负责，评审调优再把生成回复的判定纳入训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"固定预算比较中评审分领先，长会话里差距随历史增长而扩大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"门控、评审调优与骨干适配可分开检验，统计显著性并非处处一致","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"质量结论受数据与评审方式约束，部署与复现仍有结构前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST AI"],"name":"Jungwon Choi"},{"affiliations":["Kakao"],"name":"Saehoon Kim"},{"affiliations":["Kakao"],"name":"Byungseok Roh"},{"affiliations":["KAIST AI"],"name":"Juho Lee"}]
paper_digest_abstract_sha256: "4b4d5c123eb5d24ae0f7c7667e7e8fecbcb5fa0ab2fc70b6e6a7f661dbc565a7"
paper_digest_sidecars: {"citation.bib":{"sha256":"24ff43522865c176844f60c2b473cde7b27562c19c852c96dd05722545fac911","url":"/audio-research-portal/client/papers/2026-12-18/2612-29415/citation.bib"},"citation.json":{"sha256":"dd65de5b2f94681db849b41974a1fe27cf0f213064d22f18f805a90c0e73820c","url":"/audio-research-portal/client/papers/2026-12-18/2612-29415/citation.json"},"citation.ris":{"sha256":"e1376826ff0c1b7b6bacee9813d7340bcd5383fe0c4d310077a2f8b511a89410","url":"/audio-research-portal/client/papers/2026-12-18/2612-29415/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4c70541a7c1a255b798a87178bf4b98b1c800f3f50626a17b59cb24ad8d5756e","url":"/audio-research-portal/client/papers/2026-12-18/2612-29415/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9e7e2a5f98336a6e23547a7a7c71aa2d879f15f6c6f1c8e4e9197063d403097f"
paper_digest_api_reader_plan_sha256: "c4038ba2cd5b021628d22d5a86523f17e69306e9d3c4f64e9093b5a342b5335b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e4f40eb88a10552f3a7bdc1e060f5828048d8d612f1ccbae41e3eda9a98f1d60"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e8c027a02d4aa56e1aa06fc7c667633b1774c9993e4b3aec36b0925ab6dccf8a"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8b81c09e679075f3f33bf324fb2d7325cd17ec69959118c825346c05a1ad9613"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 全双工语音模型的键值缓存淘汰：内容、说话流与固定预算

> 英文题目：*[DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models](https://arxiv.org/abs/2612.29415v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.7/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 5.6/10 | 影响力 7.2/10 | 开源 6.0/10 | 可复现 8.2/10 | 工程/实践 8.0/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Jungwon Choi：KAIST AI
- Saehoon Kim：Kakao
- Byungseok Roh：Kakao
- Juho Lee：KAIST AI

## 📌 核心摘要

**问题与瓶颈：** 全双工语音对话模型同时接收用户语音并生成代理语音，按固定帧率把两路音频对应的状态写入 KV 缓存；即使双方沉默，缓存仍随会话时长增长，而不只随实际交换的言语增长。已有缓存驱逐研究多面向文本提示或“先压缩输入、再生成回复”的音频输入，未覆盖两路语音流按帧交错、轮次控制与静音占位的场景。论文进一步指出，丢弃一个 token 的代价不只取决于新旧程度与累计注意力，还取决于内容类型及它属于用户还是代理；而只按逐词下一词损失评价选择，无法很好追踪模型在驱逐后真正生成的回复是否失败。

**方法与架构：** 原文在 MiniCPM-o 4.5 和 Raon-SpeechChat 上分析缓存中的用户音频、代理音频、代理文本与轮次控制 token，并提出 DuplexKV：在固定缓存预算下与主干联合训练轻量 L0-Gate，使其输出保留分数，推理时再把门控分数、累计注意力和新旧程度组合起来排序。针对“固定回复的似然看不出生成回复败因”，论文又提出 Judged Eviction Tuning（JET）：先让模型在驱逐策略下生成回复，再由 LLM 评审器对跨层、跨 KV 头条目意见不一致的边界词项给出保留或丢弃判断，并在冻结主干后据此调优门控。JET 使用 Qwen3.8-27B 产生判定，和 FDB 评测所用的 gpt-5.6-luna 是不同模型。

**关键结果与核心代价：** 在 FDB v1.0 的用户打断任务中，MiniCPM-o 4.5 上 DuplexKV+JET 在 \(M=32\) 与 \(M=64\) 的回复评分分别为 4.46 和 4.44，接管率均为 1.00；Raon-SpeechChat 上对应为 3.90、0.98 与 4.27、0.99。Raon-SpeechChat 的 \(M=32\) 评分 3.90 高于所比较驱逐策略，但仍低于不设预算的 Full KV 的 4.01；\(M=64\) 的 4.27 则高于该列最高的驱逐策略 DefensiveKV 4.20。JET 把 Raon-SpeechChat 的 \(M=32\) 从 3.53 提到 3.90；关闭推理分数中的门控通道，在两条主干、两套评估集和两个预算组成的八种组合中均降低评分，Raon-SpeechChat 在 \(M=32\) 的 Behavior-SD 与 FDB v1.0 上分别下降 0.80 和 0.94。长会话中，MiniCPM-o 4.5 的 DuplexKV 在 \(M=64\) 的评分维持 3.79–3.89，最高基线由 3.78 降至 3.00，JET 后升至 4.19–4.48；在 H200 上，Raon-SpeechChat 的 Full KV 中位每步时延从第 10 分钟起超过 80 ms 帧预算，20 分钟时中位显存增长 10.3 GB，MiniCPM-o 4.5 为 3.5 GB，而有界缓存策略相对第 1 分钟的增长至多 0.042 GB。

**适用边界与深读：** 长会话驱逐比较只对 MiniCPM-o 4.5 成立，因为 Raon-SpeechChat 即使使用 Full KV，也从第 4 分钟起最多只接管 3% 的回合；主实验的可见表集中在 \(M=32/64\)，正文另称 MiniCPM-o 4.5 在 \(M=32,64,128,256\) 均为驱逐策略中最高，但摘录未展示后两个预算的完整表。主线评分衡量回复与用户打断内容的相关性，不是语音自然度或人工整体体验；第二 LLM 判断器的复核也只说明模型间一致性。DuplexKV 的代码链接已给出，资源核验记录标注其许可证含非商业限制；门控或联合训练后的检查点是否发布，摘录未说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/jungwon-choi/DuplexKV> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工会话把静音也写进缓存，错误淘汰会让回答失去内容

全双工语音对话模型同时接收用户语音并生成代理语音，用户打断、附和声与自然轮换都可能在代理说话时发生。按公共帧时钟，模型每过一步都要把用户与代理的键和值写入缓存，即使双方静默也照常写入，所以缓存随会话已过时间增长；交换的语音量只决定其中一部分。服务端同时承载多路会话时，单路缓存还会随会话数相乘；要支持长会话与并发用户，每个键值头保留固定预算 \(M\) 个词元，前缀单列，不计入预算。

研究比较 MiniCPM-o 4.5 与 Raon-SpeechChat 两种开放权重骨干。二者都把用户与代理写在缓存的不同位置，因此能够按说话流分析；Moshi 把两路嵌入相加，同一位置同时混有两方，按流保留受限。MiniCPM-o 4.5 以 1.0 s 为一步，代理语音由缓存外的语音解码器生成；Raon-SpeechChat 以 80 ms 为一帧，代理音频即使代理正在聆听也每帧写回。MiniCPM-o 4.5 每秒至少写 13 个词元，Raon-SpeechChat 每秒至少写 25 个词元，文本与轮次控制还会增加计数。

文本大语言模型常用的淘汰依据是保留最近词元或累计注意力排序。滑动窗口把旧词元视为最不重要；注意力方法把历史查询分给某词元的权重相加。在全双工缓存里，占比很少的轮次控制词元可能极重要，词元属于用户还是代理、写在说话还是静音阶段也会改变淘汰代价；累计注意力随词元之后写入的查询数增长而增加，自然偏向更老的词元。预算下还可能出现模型成功接管话轮，却生成残缺或答非所问的回复；在完整缓存下对某个既成回复计算逐词元似然，与实际生成内容的质量关联较弱。DuplexKV 因而既要学固定预算内保留哪些内容，也要按实际生成回复的好坏校正排名。

### 门控、注意力与近因在每个键值头内合成固定预算排名

DuplexKV 学习一个词元保留分数。门控读取最后一层表示 \(h_j\)，经 RMSNorm 和单个线性投影输出标量对数几率，跨层和全部键值头共享；隐层宽为 4,096 时只有 8,193 个参数。前缀始终保留且不计入预算，其余写入词元都受 \(M\) 约束。门控与语言模型联合训练，音频编码器和语音解码器冻结。推理时门控与注意力和近因共同逐头合成排名。

整体过程可分为 3 条路径：推理时按门控、注意力与近因给每个键值头选词元；联合训练时先用完整缓存读取表示，再在同一会话的预算掩码下重新前向；评审驱动淘汰调优处理各头保留意见不一致的边界词元。下面的流程示意把 3 条路径放在同一张图中，箭头标出训练、调优和回传方向。

![原论文 Figure 1：Overview of DuplexKV and JET. At inference, each KV head keeps the M tokens with the highest…](/audio-research-portal/images/papers/2612.29415/figure-1-c558903d8e0dbd54.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：DuplexKV 推理三通道排序、两遍前向训练与评审驱动边界调优总体流程（原论文 Figure 1）。*

示意图左栏把新一步写入的词元与旧缓存排在同一条时间行，3 条通道分别给出分数，由固定预算决定各键值头保留对象；右上分支从完整缓存生成预算掩码，再让被保留上下文参与第二次语言模型前向，优化目标包含语言建模损失与正则项；右下分支把部分头保留、部分头淘汰的词元交给大语言模型评审器，得到保留或丢弃判定。柱形表示示意排名，供说明流程。

#### 三通道排名与固定预算

对每个层 \(ℓ\) 与键值头 \(h\)，候选词元 \(j\) 淘汰分数由门控、累计注意力与近因三个通道的百分位秩按 \(w_g,w_a,w_d\) 加权求和。每个通道先映射为当前候选集内的百分位秩，并列值取平均秩，因此权重表达该通道在决策中的份额，原始量纲经百分位秩统一。近因通道取 \(d_j=-n_j\)，其中 \(n_j\) 是词元 \(j\) 之后已写入的词元数，所以越新排名越高。门控和近因的原始值在层间与头间相同，不同键值头保留集合的差异只能来自注意力通道。

推理时，新一步写入集合 \(N_t\) 先全部保留并计入 \(M\)，每个键值头只从旧缓存补足 \(M-|N_t|\) 个分数最高者；候选不足或总数不超过 \(M\) 时全部保留，淘汰为单向过程，已移除词元退出该头缓存。当前步词元从下一次淘汰起进入候选；完成前向后由门控打分，并把接收到的注意力累计到注意力通道，供下一次淘汰使用。保留词元保持原始位置，淘汰词元从该头缓存移除；整个规则按因果流式执行，只使用已经处理的查询。

#### 一秒音频的写入与保留路径

以 1 秒用户请求作为教学例子，用于说明写入路径。MiniCPM-o 4.5 接收一个 1.0 s 块，Whisper 编码器按每秒 50 个特征输出，经多层感知机压缩 5 倍后得到 10 个用户音频词元；这一步还写 2 个块标记、1 个轮次控制词元、0 或 1 个停止词元，以及数量随生成的代理文本，代理音频留在缓存之外。每个词元由 4,096 维最后一层表示 \(h_j\) 产生一个门控对数几率，同时在各层键值头形成键和值状态。

Raon-SpeechChat 的 1 秒窗口约含 12.5 个 80 ms 帧，每帧各写 1 个用户音频词元和 1 个代理音频词元，并把 16 个编码词元合成一个代理嵌入；每帧最多再写 1 个代理文本或轮次控制词元。按整秒折算，仅两侧音频就至少写入 25 个词元。两种骨干的语言模型都有 36 层、8 个键值头、头维 128，一个词元在各层的键和值各占 2 字节，合计 147,456 字节，即约 144 KiB；因此 \(M=32\) 与 \(M=64\) 时，前缀之外的预算分别约为 4.5 MiB 与 9.0 MiB。

### 缓存内容与说话流共同决定淘汰代价，固定回复的似然无法覆盖生成失败

缓存词元分为用户音频、代理音频、代理文本、轮次控制和前缀五类。轮次控制是选择接话或聆听等动作的特殊词元，在 Raon-SpeechChat 中称为轮次状态；前缀是会话前缓存的系统提示，始终保留且不计入预算。音频类别按模态划分，静音帧同样计入用户音频或代理音频；两路记录谁在何时说话、静音或聆听。FDB v1.0 用户打断片段中，音频分别占两种骨干缓存的 64.8% 与 90.4%，轮次控制或轮次状态占 6.5% 与 4.0%。

若仅保留最近词元，\(M=32\) 覆盖 MiniCPM-o 4.5 的 2.0 s 和 Raon-SpeechChat 的 1.2 s；在联合训练骨干上，仅用近因通道相对三通道 DuplexKV，评审分在两种预算下分别下降 2.13、0.37，以及 2.39、0.80。因此近因适合作为一条通道，淘汰还需要其他信号。为观察各类词元的价值，下面从完整缓存整类移除一个类型，再用相同协议比较评审分与接管率，误差棒为 95% 配对区间。

![原论文 Figure 2：Effect of removing each token type from the Full KV cache on FDB v1.0 user interruption, with 95%…](/audio-research-portal/images/papers/2612.29415/figure-2-cd138dc6f3f5d9b5.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：两种骨干移除各词元类型后的缓存份额、评审分变化与接管率变化（原论文 Figure 2）。*

上部占比子图给出各类或各说话状态词元的缓存份额，中部评审分变化与下部接管率变化分别报告整类移除后的差值。MiniCPM-o 4.5 去掉占 6.5% 的轮次控制词元，评审分下降 4.03，与去掉全部用户音频相近；Raon-SpeechChat 去掉占 4.0% 的轮次状态，接管率从 0.935 降到 0.050。右侧子图中，代理聆听时写入的代理音频占 25.4%，去掉后评审分下降 0.05；代理说话时的代理音频去掉后下降 3.44；用户静音段音频去掉后下降 1.86。占比与淘汰代价呈现明显差异。

#### 累计注意力混入写入时间

累计注意力混合了写入时间带来的查询量增长。完整缓存下，累计注意力与词元之后写入的查询数在全部 21 个层与词元类型组合中正相关，而每查询平均注意力在 18 个组合中负相关；前者奖励老词元，与近因方向相反。整类移除显示的是某类内容的总体代价；预算下逐个淘汰还会产生另一类行为：模型顺利接管，回复内容却变差。

#### 固定回复的词元损失与生成内容变化

在两种骨干和多种预算设置中，接管率与完整缓存相差 0.05 以内、评审分却至少损失 1 分的回复，仅见于预算淘汰；16 种整类移除呈现不同变化。若把完整缓存生成的回复固定下来，只测各干预下该既成回复的词元损失变化，其与评审分变化的秩相关为 −0.76 和 −0.23。例如 Raon-SpeechChat 去掉近因通道时，\(M=32\) 下词元损失增加 2.23，\(M=256\) 下增加 0.11；后一设置评审分仍下降 2.59，接管率差为 0.02。MiniCPM-o 4.5 去掉块标记与停止词元时，词元损失下降 0.10，评审分下降 1.36。固定回复损失与实际生成回复的失效存在偏差，因此门控训练之外还需要面向生成回复的判定信号。

### 两遍前向让门控对自身淘汰负责，评审调优再把生成回复的判定纳入训练

#### 预算约束与两遍前向的联合训练

学习目标是在一步 \(t\) 选择不超过 \(M\) 的保留集 \(K_t\)，使仅依据保留上下文的输出分布接近完整上下文，并要求保留指标满足淘汰约束：被淘汰的老词元永久退出，保留指标随时间从 1 降至 0。逐词元保留与否在推理时随输入动态产生，全部选择组合又随会话长度增长，因此 DuplexKV 用参数化门控把淘汰指标摊到词元表示上，并在前向执行硬预算规则，反向用直通估计器回传梯度。

一次训练步包含两遍整段前向。第一遍使用完整缓存且停止梯度，提供各词元最后一层表示 \(h_j\) 与门控分数；随后在每一步对当前已有词元按门控对数几率保留最大的 \(M\) 个，形成随时间演化的掩码，不超过预算时全部保留。第二遍在掩码下重算语言模型，查询可访问前缀、\(K_t\)，以及作为近似约定而豁免的当前步和上一步词元；被淘汰键的注意力权重按约 \(1.0×10^{-6}\) 缩放。前向使用离散保留指示，反向把导数替换为逻辑值经 sigmoid 后的导数，所以语言模型损失能反映门控自己造成的淘汰。

训练掩码由门控分数单独构造，推理时的三通道合成留到推理阶段。若沿用合成分数，多数训练淘汰由注意力和近因决定，梯度仍传给门控，门控便偏向修正两个统计量，淘汰代价的学习受到干扰。正则项把每个门控视为以一定概率开启的门，取全部计分词元开启概率的均值作为预期保留比例。硬预算规则已控制保留数量；该项用于压低语言模型不支持的门控对数几率，使它们在预算线外与受支持词元进一步分开。总目标为语言建模损失加 \(λ\) 倍预期保留比例；训练更新语言模型与门控，音频编码器和语音解码器冻结。权重上，MiniCPM-o 4.5 的代理输出词元全为 1；Raon-SpeechChat 对填充、静音与声学码给 0.1，其余给 1。

#### 边界词元与生成回复的判定

语言建模损失针对记录中的代理回合，与淘汰后实际生成回复仍有距离。JET 先让已训练门控在预算下实际生成；判定回合开始前使用完整缓存，淘汰只在该回合内持续到回复开始，因此后续评分差异可归因于该回合内的淘汰。送入评审器的是该回合用户音频与代理文本中，被部分层和头保留、另一些淘汰的边界词元，其保留头比例严格大于 0 且严格小于 1；轮次控制承担结构作用，排除在评审词项之外。

边界词元按时间对齐归并成口说词，每个词作为独立项目交给大语言模型评审器。评审器读取此前对话、实际生成回复与候选项目，对每项二选一判断应保留还是丢弃；词元继承所属词判定，判定收集后保持不变。JET 冻结骨干，从原门控初始化，在原目标之外加入对门控逻辑值施加 sigmoid 后的类别平衡交叉熵，使保留与丢弃两类总权重相等。它只调门控，推理时的注意力、近因和权重照旧；判定收集使用每骨干 1,000 段 Behavior-SD 训练对话，额外评审调用发生在判定收集与调优阶段，推理阶段维持原流程。

### 固定预算比较中评审分领先，长会话里差距随历史增长而扩大

#### 评测口径与预算对照

主评测使用 Full-Duplex-Bench v1.0 用户打断任务的 200 个片段：用户先提出请求，模型开始回答，随后用户打断。接管率统计全部片段中模型在打断后成功接话的比例，成功条件是回复至少持续 1 s 或包含超过 3 个词。评审分以成功接管片段为单位，由大语言模型评审器按 0 至 5 分逐片段评分，再对这些片段取宏平均。配对比较限于两种方法共同接管的片段，并报告 95% 自助置信区间。

为提供独立验证，原文从 Behavior-SD 验证集另构造 185 个同格式打断片段，使用相同评审提示与统计口径。预算取每键值头 32、64、128 与 256 个词元；所有方法都保留前缀且不计入预算，前缀以外写入的词元都计入，保留词元维持原始位置。无训练的策略运行在发布权重上，学习型基线与 DuplexKV 在 Behavior-SD 训练集上训练。DuplexKV 加 JET 在两种骨干、\(M=32\) 与 64 上取得原文基线比较中的最高评审分；Raon-SpeechChat 上若干高评审分基线的接管片段范围较小，例如 R-KV 在 \(M=32\) 的接管率为 59%，其评审分宜与接管率合读。

下面左侧按预算从 256 降至 32 比较两种骨干，上排为评审分、下排为接管率；右侧固定 MiniCPM-o 4.5，把 1 至 8、10 至 14、16 至 24 分钟三个会话时段分组，分别展示 \(M=64\) 与 \(M=32\) 的评审分和接管率。图中空心标记表示均值基于少于 10 条评分回复，解读时降低权重。

![原论文 Figure 3：Comparison with eviction policies across budgets on FDB v1.0 user interruption.](/audio-research-portal/images/papers/2612.29415/figure-3-88c3410aca2a6ed9.png)

> **图片来源：** 原论文 PDF 第 9 页（含图 3）

*论文图 3：预算与长会话对照：评审分和接管率随预算与会话时段的变化（原论文 Figure 3）。*

左侧两种骨干上，深红星形的 DuplexKV 加 JET 与圆形标记的 DuplexKV 在小预算处维持上排高评审分，下排接管率接近 1；许多基线在预算降到 32 时评审分与接管率一起下滑，Raon-SpeechChat 尤其明显。右侧 MiniCPM-o 4.5 长会话中，\(M=64\) 的深红星形在三个时段都保持较高位置；\(M=32\) 的下排子图中，深红星形在三个时段均接近 1，其他曲线在 16 至 24 分钟时段明显降低。空心标记对应样本较少，稳定性有限。

#### 长会话收益随记录历史扩大

长会话评测使用 otoSpeech 中 58 段英语任务对话，总长 20.0 h，单会话 11.1 至 24.9 分钟。原文在一组 1 至 24 分钟的 9 个会话时刻各取 30 个轮次边界，共 270 个点；边界前，模型接收用户信道并被迫输出录制说话者的话，边界后接收静音并自行生成 30 s 回复。评审统一读取请求前最近 12 个回合，使上下文长度在各会话时刻保持一致。Raon-SpeechChat 即使使用完整缓存，从第 4 分钟起也几乎不接管，因此长会话质量比较集中于 MiniCPM-o 4.5。

在 \(M=64\) 时，DuplexKV 的评审分随会话时刻保持在 3.79 至 3.89，表现最好的基线从 3.78 降到 3.00，差距从 0.01 扩大到 0.85；加入 JET 后，\(M=64\) 的三个时段评审分在 4.19 至 4.48，均高于发布权重的完整缓存。\(M=32\) 时 DuplexKV 在每个会话时段都接管，而基线在 16 分钟以后接管 19% 至 80% 的轮次。这里的优势体现为长历史下仍保留与当前请求相关的内容；在 \(M=32\) 时，评分均值覆盖全部片段。

#### 固定预算支撑实时长会话

为检验固定预算在实时输入下支持长会话的能力，原文把 5 段各 20 分钟的 otoSpeech 会话按录制速度输入 H200 GPU，每段会话占一个 GPU 进程，在 \(M=64\) 比较完整缓存、StreamingLLM、H2O 与 DuplexKV。下面三幅子图依次给出相对第 1 分钟的显存增长、实时因子与每步时延、以及端到端时延。

![原论文 Figure 18：Real-time factor, end-to-end latency and VRAM growth of Raon-SpeechChat over 20- minute sessions.](/audio-research-portal/images/papers/2612.29415/figure-15-e3a911cb56edff7e.png)

*论文图 15：Raon-SpeechChat 在 20 分钟会话中的显存增长、实时因子与端到端时延（原论文 Figure 18）。*

显存子图中，完整缓存曲线随会话时间明显上扬，第 20 分钟相对第 1 分钟增长约 10.3 GB；其余固定预算方案贴近底部，增长最多 0.042 GB。端到端时延子图中，完整缓存的会话中位时延从第 9 分钟的 79 ms 升到第 10 分钟的 2.2 s，第 20 分钟达到 241 s；固定预算曲线保持在较低量级。正文另报告 MiniCPM-o 4.5 的完整缓存显存增长约 3.5 GB，而固定预算方案的说话块中位时延维持在 278 至 313 ms。时延与实时因子曲线取逐分钟会话中位数的中位数，带上沿是各会话第 95 百分位的中位数；显存增长的带表示各会话从最低到最高的范围，带边缘为多会话范围的上下界。

吞吐按每路连续会话计算。Raon-SpeechChat 使用 DuplexKV 时，单 GPU 一路会话在第 16 至 20 分钟的实时因子第 95 百分位为 0.54，语言模型前向与淘汰策略占每帧 80 ms 中的约 10 ms；完整缓存下，单路会话的端到端中位时延从第 10 分钟起超过 80 ms 帧预算。MiniCPM-o 4.5 使用 DuplexKV 时，单 GPU 可同时跑 4 路会话，说话块的第 95 百分位实时因子为 0.61；完整缓存下单路会话从第 13 分钟起第 95 百分位超过 1。含约 70 个前缀词元时，DuplexKV 每会话缓存约 18.8 MiB，而 MiniCPM-o 4.5 完整缓存在第 20 分钟约 2.6 GiB。

H2O 与 StreamingLLM 在相同 \(M=64\) 下也把显存增长和时延压低到接近水平，因此固定预算方案之间的主要差别落在保留哪些内容；DuplexKV 的增量价值来自门控排名与评审调优。3 种有界方案的时延曲线在该图中靠得很近，与原文的数值报告一致。

### 门控、评审调优与骨干适配可分开检验，统计显著性并非处处一致

#### 去掉门控通道与骨干适配

在同一由 DuplexKV 联合训练的骨干上，把门控权重 \(w_g\) 设为 0，只保留注意力和近因通道，评审分在两种骨干、两个评测集与 \(M=32\)、64 的全部 8 个组合中都低于保留门控的 DuplexKV。降幅最大的是 Raon-SpeechChat 的 \(M=32\)：Behavior-SD 验证集下降 0.80，FDB v1.0 下降 0.94。这说明骨干适配之后，注意力与近因统计同门控排名仍有差距。Behavior-SD 验证集还参与选择 \(λ\) 与推理权重，其外部测试独立性有限。

为分开骨干适配与门控本身的作用，原文另训练一个去掉门控、始终用完整缓存的同配方微调骨干，再把各策略移植其上。DuplexKV 加 JET 在已评估预算上的评审分点估计都更高：MiniCPM-o 4.5 包括 \(M=16、19、24、32、64\)，Raon-SpeechChat 包括 \(M=32、53、64\)。显著性随预算和基线而异：例如 MiniCPM-o 4.5 在 \(M=64\) 时，对 AudioKV、DefensiveKV、TOVA 与 Ada-KV 的 95% 配对区间包含 0。Raon-SpeechChat 在 \(M=32\) 时 DuplexKV 加 JET 接管率为 0.985，该微调骨干上的策略为 0.540 至 0.885，差距同时体现在是否接管。

#### 判定可靠性与结果范围

JET 改变的保留内容与评审分变化方向一致。Raon-SpeechChat 在 \(M=32\) 时，回复开始步骤中保留代理此前内容词的键值头比例由 7.8% 降到 3.5%，\(M=64\) 时由 21.1% 降到 11.1%。在评分被 JET 提高的片段里，回复包含请求中词语的比例从 6% 升到 14%，复用更早话题内容词的比例从 47% 降到 19%。这些是同批片段的伴随变化，逐词因果归属仍有限；结果支持学习门控减少跑题复述并增加对当前请求的响应。

JET 标签还做了位置稳健性检查：随机打乱候选列表后，逐项判定与原始结果一致率为 81.4%，Gwet AC1 为 0.744；同一文档换随机种子重复判定的一致率为 79.2%，AC1 为 0.690。两组变化接近，判定主要跟随项目内容。主评测另用第二个大语言模型复评 768 条回复，二次加权 κ 系数为 0.885，98.3% 的分数相差不超过 1 分，对两种骨干的排序方向相同。这些检查降低了单一评审器与候选顺序偶然性的影响；所有质量分数均为模型评审，人工听测仍是后续独立维度。

### 质量结论受数据与评审方式约束，部署与复现仍有结构前提

结论适用的首要条件是数据与评审。主评测片段与 Behavior-SD 训练对话为文本转语音合成的口语对话，长会话 otoSpeech 与部分停顿、附和声任务来自录制语料；所有回复质量分来自大语言模型评审器，并以第二评审器和打乱验证提高稳定性。人工听测仍是独立评价维度，音色、韵律、自然度、噪声下可懂度与长时间听感疲劳需要另行评估；开放域事实一致性与隐私敏感记忆可靠性也属于额外风险。

第二个条件是训练窗口与部署会话的差距。DuplexKV 使用 Behavior-SD 的 60 s 窗口训练，主评测片段不足 1 分钟；24 分钟会话检验推理时对更长淘汰状态的泛化。Raon-SpeechChat 的完整缓存也很少接话，长会话比较集中于 MiniCPM-o 4.5。长会话结果说明固定预算可继续运行；超长会话上的端到端微调与验证仍是后续工作。长期记忆部署需自行检查被淘汰内容对事实一致性、用户隐私或轮次策略的影响。

第三个条件是模型结构。两种骨干都把用户与代理写到不同位置，因此可按说话流保留或淘汰；Moshi 一类多流模型把两路嵌入相加，同一位置混合两方，直接迁移按流保留方式仍需验证。前缀之外所有词元都计入预算，前缀永久保留；淘汰采取删除操作，保留词元的原始位置，以维持时间信息。共享位置、量化、层间共享或缓存合并的组合仍需单独验证。

复现前提要分清源码、权重和可直接运行系统。作者代码仓库当前可用，说明文档覆盖安装、推理与微调；模型权重是否公开可用尚待确认，复现时应按需单独核实。现有公开说明未列出 MiniCPM-o 4.5、Raon-SpeechChat、Behavior-SD、FDB v1.0 或 otoSpeech 的直接下载地址，训练、语音识别器、评审模型与评测数据的一键安装流程也需另行准备。JET 在每个骨干上以 1,000 段对话收集评审判定并做数百步调优；推理阶段运行 8,193 参数的门控，额外成本集中在训练和标签构建。工程复现应按各自许可准备数据、模型与 GPU 资源，并重新检查本部署中的记忆保留需求与轮次边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：MiniCPM-o 4.5 每 1.0 s 一步：Whisper 编码器给每秒 50 个特征，经 5 倍压缩的多层感知机输出 10 个用户音频词元，另写 2 个块标记、1 个轮次控制词元、0 或 1 个停止词元及可变的代理文本；代理语音由缓存外语音解码器生成。Raon-SpeechChat 每 80 ms 一帧，每帧写 1 个用户音频、1 个代理音频和最多 1 个代理文本或轮次控制词元，16 个编码词元合成一个嵌入。前缀不计入每键值头预算 \(M\) 且不淘汰。原文未披露波形采样率。
- **训练与评测数据**：Behavior-SD 训练划分有 105,178 段带词级时间戳的双声道口语对话，验证划分有 932 段，训练窗口为 60 s；JET 判定在每骨干 1,000 段 Behavior-SD 训练对话上收集。主评测为 Full-Duplex-Bench v1.0 用户打断任务的 200 个片段，另有由 Behavior-SD 验证集构造的 185 个片段；长会话使用 otoSpeech 的 58 段英语任务对话，共 20.0 h，单会话 11.1 至 24.9 分钟。
- **算力与训练耗时**：训练与常规评测使用 NVIDIA A100 80 GB GPU：MiniCPM-o 4.5 占一个 8 卡节点，Raon-SpeechChat 占两个 8 卡节点；20 分钟会话的时延与吞吐另在 H200 GPU 上测量。JET 判定由单独运行的大语言模型评审器产生，原文未披露其硬件开销。
- **核心超参数与配置**：按 MiniCPM-o 4.5、Raon-SpeechChat 顺序，两骨干均训练 300 步；AdamW 权重衰减 0.01，余弦调度含 5% 预热，骨干退火至峰值 0.1；门控学习率为 \(3×10^{-4}\) 与 \(1×10^{-4}\)，骨干为 \(1×10^{-5}\) 与 \(3×10^{-6}\)，梯度裁剪 1.0，bfloat16 精度。训练预算 \(M=64\)，\(λ=0.05\) 或 0.01，\(β=2/3\)、\(γ=-0.1\)、\(ζ=1.1\)。推理权重 \(w_g:w_a:w_d\) 为 0.2:1:1 或 1:2:3；JET 总权重 \(η=1\)，训练 300 或 400 步，门控学习率为 \(1×10^{-5}\) 或 \(3×10^{-4}\)。MiniCPM-o 4.5 语音解码器采样温度为 0.8 并固定随机种子，文本两骨干均贪心解码。
- **推理速度与部署开销**：门控有 8,193 个参数，跨层与键值头共享；36 层、8 个键值头、头维 128，每词元键和值各占 2 字节，共 147,456 字节，即约 144 KiB，不含前缀的缓存为 \(144M\) KiB，\(M=32\) 与 64 时约为 4.5 MiB 与 9.0 MiB。\(M=64\) 下三种有界方案的时延接近；Raon-SpeechChat 单会话实时因子第 95 百分位为 0.54，MiniCPM-o 4.5 四会话说话块为 0.61。含约 70 个前缀词元时每会话缓存约 18.8 MiB。
- **开源产物与协议状态**：作者代码仓库 <https://github.com/jungwon-choi/DuplexKV> 当前可访问，说明文档覆盖安装、推理与微调；代码仓库可达不代表模型权重同样可达。MiniCPM-o 4.5 与 Raon-SpeechChat 的权重当前是否公开可用尚无法确认，复现时不能假定可直接获取；论文与公开说明也未给出权重、Behavior-SD、Full-Duplex-Bench v1.0 或 otoSpeech 的直接下载入口，也未说明系统可一键运行。
- **附录与补充材料要点**：附录说明两种骨干的流与词元计数、预算掩码与算法、JET 判定收集和一致性、完整训练与推理设置、完整缓存微调基线、其他 Full-Duplex-Bench 任务、门控对数几率在完整缓存与淘汰状态下的一致性、实时开销和并发吞吐；Raon-SpeechChat 在长会话中几乎不接管，故长会话质量只比较 MiniCPM-o 4.5。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.29415v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MiniCPM-o 4.5 在 FDB v1.0 的 M=32/64 上，DuplexKV+JET 的 Judge 分别为 4.46/4.44、TOR 均为 1.00，均为表内最高并高于 Full KV 的 4.03/0.96。

- 核心优势：关闭门控通道在两条主干、两套评估集与两个预算的八种组合均降分，其中 Raon-SpeechChat M=32 在 Behavior-SD/FDB 分别下降 0.80/0.94，直接支持门控通道作用。

- 核心优势：H200 长会话实测显示有界缓存相对第 1 分钟显存增长至多 0.042 GB，而 Raon Full KV 从第 10 分钟起超过 80 ms 帧预算；DuplexKV 每会话缓存为 18.8 MiB，对照 Full KV 为 2.6 GiB。

- 主要短板：Raon-SpeechChat 的 M=32 上 DuplexKV+JET 为 3.90，仍低于 Full KV 的 4.01；且该主干长会话从第 4 分钟起最多接管 3% 的回合，不能把结果外推到两条主干。

- 主要短板：FDB/Behavior-SD 主线与 JET 判定均由 LLM 完成，缺少人工相关性评分、人工听测和真实用户任务验证，单一评审器标签的构念效度仍待核。

- 主要短板：主表中训练-free 基线与联合训练主干不同，微调主干上的控制对照仅零星报告 95% 配对区间是否包含 0，未系统列出全部配对差值或区间数值，主干适应度效应与门控排序效应的因果及统计归因尚不充分。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
