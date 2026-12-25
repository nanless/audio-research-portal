---
title: "End-to-end Streaming Speaker-Attributed ASR for Continuous Audio"
date: 2026-12-24
draft: false
tags: [多说话人语音识别, 端到端学习, 流式处理, 多任务学习, 偏好优化]
categories: [论文速递]
description: "SPARC 把说话人标签、词与时间边界串成单一词元流，以分块编码、滑动上下文、由自身输出构造的在线登记和多任务加偏好优化，在低延迟下明显改善全录音说话人归属识别，但长式误差、登记质量与分块延迟仍限制结论。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38703"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "连续音频的端到端流式说话人归属识别"
paper_digest_original_title: "End-to-end Streaming Speaker-Attributed ASR for Continuous Audio"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38703v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38703v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38703v1.pdf"
paper_digest_version_manifest_sha256: "c02f9b319f4689437068a1f70b4c6d44c758c8c5e4a1287f4e4bd2d6aef9f138"
paper_digest_primary_task: "多说话人语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SPARC 把说话人标签、词与时间边界串成单一词元流，以分块编码、滑动上下文、由自身输出构造的在线登记和多任务加偏好优化，在低延迟下明显改善全录音说话人归属识别，但长式误差、登记质量与分块延迟仍限制结论。"
paper_digest_reader_sections: [{"heading":"连续会议音频要求同时回答谁在何时说了什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分块编码、滑动上下文与在线登记组成单模型流式闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒钟音频经编码投影后如何串成带标签和边界的输出","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多任务监督、部分登记与连续推理轨迹上的偏好优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"长式全录音与短式分段结果不能脱离评测单位比较","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"登记质量、训练成分与同段说话人数分别改变误差","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"长录音误差、解析延迟与复现缺口限定现有结论","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Amazon AGI"],"name":"Abhinav Jain"},{"affiliations":["Amazon AGI"],"name":"Soumyajit Mitra"},{"affiliations":["Amazon AGI"],"name":"Prabhat Pandey"},{"affiliations":["Amazon AGI"],"name":"Mohamed Rizwan Khan"},{"affiliations":["Amazon AGI"],"name":"K V Vijay Girish"}]
paper_digest_abstract_sha256: "88cc0de48e1f92e9216edac7524423ce0a480ddece47a5d6a9c271f1a7f02c4c"
paper_digest_sidecars: {"citation.bib":{"sha256":"1e7f5a07f157bb707f0a0eeea684e5281e8f1ce12ee59eb1c680c3df6893269d","url":"/audio-research-portal/client/papers/2026-12-24/2612-38703/citation.bib"},"citation.json":{"sha256":"14fc4e5f6b3f13d1fd5f870212a09cb9dce2c875ba0da45efe8258c0745efd47","url":"/audio-research-portal/client/papers/2026-12-24/2612-38703/citation.json"},"citation.ris":{"sha256":"26f42fee7f9c9fe00391b070da5ce7a3cf495d95cff5c51236be2c852a9aac37","url":"/audio-research-portal/client/papers/2026-12-24/2612-38703/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cf6ad2e7fb5d066aa8afe4d7e5aa61736c3d17b8dbb1d4e76f2d50c4a09a925c","url":"/audio-research-portal/client/papers/2026-12-24/2612-38703/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e839c8f23d06289b3daf2ead4b0c8071d530ffc0267c437e876833ec2ade257f"
paper_digest_api_reader_plan_sha256: "c7583ed78b0570146fe0cf329df699b98fa56fba0d49584e109b50f32a5bdf6d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "15a89d428908561299409c6dd85a1d5362558e48b6ee9b4c8eb924ec57fe05e2"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "980dd9622d37da0a0897038d1247db376afbee2a79e7dbc6ae8015fc7144675b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "83fd938ecfeed359ef7ce490b1e5e2ec6db8aeb412a67f0805fc376b594946e6"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4213541f1c7260f62b08697251f4f85eefceb1812932358a8fcf0a151199d577"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 连续音频的端到端流式说话人归属识别

> 英文题目：*[End-to-end Streaming Speaker-Attributed ASR for Continuous Audio](https://arxiv.org/abs/2612.38703v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Abhinav Jain：Amazon AGI
- Soumyajit Mitra：Amazon AGI
- Prabhat Pandey：Amazon AGI
- Mohamed Rizwan Khan：Amazon AGI
- K V Vijay Girish：Amazon AGI

## 📌 核心摘要

**问题与瓶颈：** 说话人归属自动语音识别（speaker-attributed automatic speech recognition，SA-ASR）要在连续音频到达时回答“谁说了什么以及何时说”，既转写重叠语音，又给每个词配说话人，并保持整条录音内说话人标签一致。多数既有系统面向短且预先切分的片段或离线处理；独立解码片段后需要事后聚类、拼接或校正来恢复一致性，通常依赖整段录音。固定 8K 词元滑窗可以限制上下文，但窗口滑动会淘汰最初证明某个匿名标签身份的证据。

**核心思路与方法架构：** SPARC 把连续录音切成固定长度音频块，由 25 Hz 的 Conformer 声学编码器产生表示，经两层带非线性激活的投影送入 Qwen3-4B-Instruct-2507，并以单一序列输出说话人标签、词和话语级起止时间。它采用转录内一致的匿名相对归属；滑窗保留最近若干块，在线注册则从模型已生成话语中为每个说话人选取代表片段，把对应编码切片写入后续窗口的系统提示，使身份证据不依赖外部说话人模型或离线索性聚类。训练使用两类模拟多人录音：约 65k 小时的非流式混合集和约 50k 小时的流式多轮集；四个任务覆盖带时间戳说话人归属转写、不带时间戳转写、说话人分离及目标说话人识别，并对每个样本随机注册从无到全的说话人子集。监督微调混入 AMI 与 Fisher，在冻结编码器的条件下以秩 16 的低秩适配（low-rank adaptation，LoRA）更新语言模型；直接偏好优化（direct preference optimization，DPO）再以监督微调模型的连续推理输出为被拒绝序列、真值序列为被接受序列进行比较。

**关键实验与核心代价：** AMI 短句话语组协议下，SPARC-30s 的拼接最小置换词错率（concatenated minimum-permutation word error rate，cpWER）为 IHM-Mix 12.3%、SDM 17.9%，低于 WavLM-BART 的 14.0% 和 19.5%。LibriSpeechMix 上，SPARC-30s 的 2/3 人结果为 3.8%/8.8%，仍高于离线 SSA 的 2.8%/5.0%；流式 SPARC-8s 为 6.8%/13.3%，优于 160 ms 的流式 SSA，却不及 2.72 s 的 4.9%/8.1%。AMI 整段长录音上，SPARC-DPO-8s 为 31.9%/44.7%，低于前一流式 SP-SURT 的 82.8%/83.9%，但离线 T2D、SLIDAR 与 VibeVoice-ASR 的结果仍更低。Fisher 整段评测中，SPARC-DPO-30s 取得 cpWER 14.12%、词级说话人归属错误率（word diarization error rate，WDER）1.56%，低于表列离线 JEDIS-LLM 的 15.03%/2.06%；同用 10 s 块时，SPARC-DPO-10s 的 15.71%/1.82% 也低于流式 JEDIS-LLM 的 16.60%/2.35%。注册消融中，Oracle 注册使 AMI 长录音从 28.9%/40.9% 降到 24.0%/35.3%，而取首个合格片段会升到 50.4%/63.9%；移除约 50k 小时流式合成数据后，短句评测中的 AMI/LibriSpeechMix 3 人结果由 12.3%/17.9%/8.8% 升至 15.8%/21.6%/19.2%。

**适用边界与深读导览：** 系统只保证同一录音内的匿名标签一致，不等同于识别真实姓名；主要评测为英语语料，所给结果未覆盖跨语言迁移。词时延是解析估计：4 s 块、4 QPS 下中位数为 1.97 s、第 99 百分位为 4.03 s，8 s 块中位数为 3.49 s，并未包含采集、网络传输和服务批处理，也不是端到端墙钟测量。在线注册和 AMI 分段方式会显著改变结果，块长则直接权衡准确率与词时延，例如 30 s 块在 4 QPS 下的中位词时延为 12.54 s；深读时应优先核查注册片段选择、匿名标签跨块一致性、分段诱导的并发说话人数变化，以及低延迟变体与更长块之间的准确率—延迟取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 连续会议音频要求同时回答谁在何时说了什么

说话人分离回答“谁在什么时间发言”，其输出通常给出每位说话人处于活动状态的时间区间，可以细到帧或语句，较少细到词。说话人归属自动语音识别（SA-ASR）进一步回答“谁在何时说了什么”：系统既要转写音频，又要把每个识别出的词归到相应说话人，并在含交叠、多人轮换的连续录音里保持标签一致。

归属有两种口径。相对归属只要求同一录音内的匿名标签前后一致，因而适合没有预先说话人名单的会议；绝对归属则把每个词映射到给定名单中的具名说话人。本文把相对归属作为主任务，核心误差指标也允许在评分单元内重新排列假设标签，衡量的是转写与匿名归属的一致性。

连续音频的困难在时间轴没有天然终点。多数既有系统先切成短片段独立解码，或先用外部说话人分离、聚类、拼接与事后校正，这些步骤往往要回看整段录音，因此属于离线处理，难以支持真正流式；若改成离线一次读完整场会议，上下文的计算与存储又随录音线性增长，模型对中段线索的注意力还会变弱。分块能限制成本，却会让滑出窗口的说话人证据丢失，造成局部标签一致而全局错配。

因此题目同时受三重约束：交叠语音要转写，词语要归属，任意长录音中的标签要持续一致，而音频到达时只能使用有限历史与可控前瞻。分块越短，等待越少，但可用于消歧的右侧上下文越少；分块越长，识别和归属通常更好，首字与整词延迟也更高。这个精度与时延的矛盾也是后文比较系统时必须连同分块长度一起看的理由。

### 分块编码、滑动上下文与在线登记组成单模型流式闭环

SPARC 把说话人标签、词元和语句起止帧串成单一输出流，让同一模型逐块完成转写、分离与时间定位。它把外部说话人模型、聚类和离线校正从流程中省去；每个分块解出的语句可以直接写回后续块的提示，形成流式闭环。

#### 串行输出与语句级时间边界

单流可以有多种排列，排列差异还决定模型何时必须等完整内容才能开始输出，以及语句是否还能携带时间边界。下图把非线性说话时间线与 3 种串行方案放在一起比较。

![原论文 Figure 1：Serialization schemes for serialized output training in multi-speaker ASR.](/audio-research-portal/images/papers/2612.38703/figure-1-b8d0fd5b9666687d.png)

*论文图 1：三种转写串行方式对比：说话人优先、词元交错与带时间边界的语句序列（原论文 Figure 1）。*

图中顶部时间线显示 3 位说话人的语句和简短附和语会交叠；说话人优先方案必须先把一位说话人的全部内容写完再切换下一位，因此需要等整段语音；词元优先方案可把不同说话人的词按时间交错，适合边到边解码，但缺少每条语句的起止时间。SPARC 采用的语句优先方案逐条输出说话人、文本和起止边界，同一说话人可在后续条目再次出现，因而既能按起始时间流式生成，也保留了交叠区间信息。

#### 滑动上下文与在线登记闭环

整场录音若一次输入，单小时音频在 25 Hz 下就超过 100,000 个编码帧，键值缓存随长度增长，预填充和显存成本都过高。SPARC 改用固定 8K 词元上下文滑窗，只保留最近若干音频块，并在窗口滑动时补回会随块被逐出的说话人身份；下图展示编码、提示、解码与登记更新的连接。

![原论文 Figure 2：SPARC architecture and streaming inference.](/audio-research-portal/images/papers/2612.38703/figure-2-adf0dd46bef01b28.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：流式音频分块、滑动上下文、在线登记与语言模型逐块解码结构（原论文 Figure 2）。*

图左侧淡色块表示已被移出窗口的更早音频；当前只保留最近几个块，各块进入冻结编码器，并通过最近 5 s 左上下文相连，再经可训练投影层送入大语言模型。系统提示中除任务指令外，还含有每位已登记说话人的代表表示；语言模型输出带标签、词句与时间边界的结果后，选出的代表发言片段又经编码与投影形成新登记项，在下一个滑窗更新，整个过程都在流内完成。

登记集合从空开始，所以第一个窗口没有登记信息；之后每遇到新说话人就追加一项，旧说话人的代表还可在证据更充分时替换。窗口中的旧音频会被逐出，但每条登记只保存标签与编码表示，集合大小随说话人数增长，与录音时长解耦。若某位说话人暂缺合格片段，就保持未登记并在后续窗口重新考虑。

### 一秒钟音频经编码投影后如何串成带标签和边界的输出

#### 从一秒波形到语言模型输入投影

取一段教学用的 1 s 输入，采样率为 16 kHz（千赫兹），波形张量含 16,000 个采样点。编码器以 25 Hz（赫兹）输出帧，因此当前块得到 25 帧，每帧的编码维度记为 \(d_{\mathrm{enc}}\)，原文未披露具体数值；为衔接边界，还要看前 5 s、即 125 帧的左上下文，条件输入合计 150 帧。当前块输出张量可写为 \(25\times d_{\mathrm{enc}}\)，送入语言模型的入口位于编码投影之后。

编码器采用 Conformer（卷积与自注意力结合的编码结构），卷积全部因果，未来上下文只由自注意力提供，并可按可变前瞻约束做块级注意力。编码帧经两层带非线性激活的线性投影映射到大语言模型的 2,560 维输入空间，于是当前块成为 \(25\times 2560\) 的音频嵌入序列；该路径保持连续嵌入形式，投影后仍保留这 25 帧。编码器层数、参数量、帧窗长度与具体前瞻帧数在原文中留空，复现时可保留为未知项。

#### 语句串行化与历史条件

一个块内可能有多个说话人，系统按起点把内容表示为若干语句 \(U_j=(s_j,b_j,e_j,T_j)\)：\(s_j\) 是说话人标签，\(b_j,e_j\) 是相对块起点的起止帧，\(T_j\) 是词元序列。词被归入它结束所在的块，所以跨块语句会在边界处拆开。解码顺序固定为说话人、文本、起始帧、结束帧；说话人只看历史，文本再看说话人，边界再看该语句已生成的文本与起点。

回到 1 s 教学块，若其中只有一位说话人从帧 0 说到帧 24，模型会先给出标签，再逐词生成，随后输出起点 0 帧和终点 24 帧的标记；词元数量随文本长度变化。若块内有交叠，则可出现多条起点递增而区间相交的语句。前一块已经生成的标签、文本与边界进入下一块的条件历史；训练时这些历史取真实串行标注，推理时则取模型自己的先前输出。

#### 候选登记切片的筛选与更新

登记条目由模型选中的说话人片段构成。设该片段在一块的预测区间为 \([b_k,e_k]\)，就取当前块编码输出 \(X_i[b_k:e_k]\) 作为登记表示，再经投影进入与提示相同的空间；它保留逐帧信息，投影后每帧为 2,560 维，切片长度随区间变化，裁剪上限为 8 s、即 200 帧。

同一位说话人的相邻片段若间隔小于 1 s 会先合并；候选需满足持续时长大于或等于 \(M_{\min}=3\) s。只有其预测时间跨度与其他标签的重叠比例严格超过 0.2 时才剔除，等于 0.2 时保留；存活候选少于 2 个时放宽筛选。随后在剩余候选中取余弦距离和最小者，并从中点两侧对称裁剪到不超过 \(M_{\max}=8\) s。更新已有登记时，新代表与当前登记的余弦相似度至少为 0.6 才通过第一道条件，且它到其他候选的平均距离必须严格更小，相等时保持原登记。

### 多任务监督、部分登记与连续推理轨迹上的偏好优化

#### 合成语料与四项监督任务

训练数据分两类。非流式混合集从 Yodas-Granary 取每位说话人的单说话人语句，每个样本随机放 2–4 条，首条从零时刻开始，后续起点按有界对数正态分布采样交叠量，再叠加波形并记录真实起止时间；超过编码器 30 s 上限的混合被丢弃，剩约 65,000 小时。流式混合集从 Common Voice、Multilingual LibriSpeech 与 VoxPopuli 取词级对齐语料，先抽 2–8 条语句，再把每条切小并保持同一说话人顺序，按词时间对齐交错形成对话时间线，约 50,000 小时。两部分合计约 115,000 小时。

只用最终带时间戳的说话人归属任务时，交叠转写、说话人区分和轮次定位只受联合监督，难以判断哪项能力被训练出来。训练因此为同一实例并行给出四项相邻任务，下图左侧是任务指令，右侧是对应目标输出。

![原论文 Figure 3：The four multi-task training tasks for the same training instance.](/audio-research-portal/images/papers/2612.38703/figure-3-afefd7428fd7c273.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 3：同一训练实例的四项任务：归属转写、时间戳转写、说话人分离与目标说话人转写（原论文 Figure 3）。*

四项任务分别是带说话人归属的转写、再加时间戳的转写、只给说话人时间区间而不转写的说话人分离，以及针对指定登记语音的目标说话人转写。最后一项的输出止于该说话人的词序列，说话人标签与时间字段在此任务中省略，因而把“认出目标声音并转写” 单独监督。推理时还常见只登记了部分说话人的提示，所以每个训练样本会随机把说话人登记子集从空集取到全集；已登记者按提示出现顺序编号，未登记者从其后继续按首次出现顺序编号，使编号规则可学习。

#### 参数冻结、训练阶段与偏好样本

所有阶段都冻结声学编码器，投影层始终可训练。预训练（PT）先用仅转写的自动语音识别（ASR）任务跑 50,000 步，此时仅投影层可训练（语言模型冻结），以稳定声学到文本的对齐；再加入多任务继续 100,000 步联合优化，此时语言模型不带 LoRA、以全参数更新，投影层仍可训练；仍不用登记，故排除需要登记的目标说话人转写。PT 的全局批大小为 256，所用样本都短于 30 s。

监督微调（SFT）改用流式合成集，并加入 AMI 162 小时与 Fisher 1,920 小时真实数据；分块长度在 1–30 s 均匀采样，登记语音必须来自同一录音中不与该段重叠的另一区域，语言模型用 LoRA（低秩适配）更新，秩 16，约 74,000,000 个可训练参数，峰值学习率 0.0001，预热 1,000 步，批大小 256。所有训练在 64 张 H100 GPU（加速计算卡）上进行。

直接偏好优化（DPO）针对 SFT 训练条件与部署条件之间的差异：训练时用真实历史做教师强制，连续推理时却要用模型自己前一块的输出和由自己预测挑出的登记，早期错误会向后传播。构造偏好对时，让 SFT 模型按连续推理方式逐块解码一个适合 8K 词元的训练窗口，模型自己的串行输出作为被拒回答，真实串行标注作为被选回答；两者共享系统指令、登记块与音频块，区别只在助手文本及后续上下文。若两回答在每一块都相同就丢弃该窗口。

DPO 同样用秩 16 的 LoRA，只训练带时间戳的说话人归属任务，偏好系数 0.1，批大小 32 对，峰值学习率 0.0000001，预热 100 步，最多 2,000 次优化步；每对的对数概率在窗口内所有助手词元上求和，标签与时间戳也算。偏好对比较的是同一提示下两条向前展开的生成轨迹：被拒轨迹承接模型自身先前输出，被选轨迹承接真实先前输出，因此优化直接覆盖误差传播。

### 长式全录音与短式分段结果不能脱离评测单位比较

#### 评测口径与短式表现

评测分短式与长式，两种口径需分别理解。短式把长会议按语句组切成若干评分片段，逐段独立解码后对所有片段在样本层做微平均，即按汇总错误与参考量计算，与先对每段百分比求等权平均区分开；多数 AMI 片段短于 30 s，所以 30 s 模型在短式中常把整段一次看完。长式把整场录音作为 1 个评分实例，系统必须在块间维持全局说话人一致，难度更高。

主指标为拼接最小排列词错误率（cpWER）：在每个评分单元内先把同标签假设语句和参考语句分别按时间拼接，再在所有标签排列中取总错误最少者，因此它同时计识别和归属错误，但对匿名标签如何命名不敏感。词级说话人分离错误率（WDER）只统计对齐词，分母为替换词数与正确词数之和，插词和删词位于该比值之外，因而更能单独看归属。

在 AMI 语句组短式协议下，SPARC-30s 在 IHM-Mix（头戴麦混合）为 12.3%，对照此前最佳 14.0%，在 SDM（远端单麦）为 17.9%，对照 19.5%；同一模型同时微调多个真实与合成数据集，而多数先前系统按目标数据集分别微调。LibriSpeechMix 上 SPARC-30s 为 2 说话人 3.8%、3 说话人 8.8%，仍落后仅在 LibriSpeech 系数据上训练的离线 SSA 的 2.8% 与 5.0%；低延迟 SPARC-8s 分别为 6.8% 与 13.3%。

#### 全录音结果与分块权衡

长式 AMI 把整场会议一次评分。下表选出若干离线系统、此前端到端流式系统与 SPARC 的 4 s、8 s、30 s 分块结果，数值为 cpWER（%）；带‡的 SE-DiCoW 行使用带 5 s 宽容窗的 tcpWER，与其余 cpWER 属于不同误差口径。

| Model | Str. | cpWER (%) IHM-Mix | SDM |
| --- | --- | --- | --- |
| SE-DiCoW‡ (2026) | ✗ | 15.3 | 18.5 |
| VibeVoice-ASR (2026b) | ✗ | 20.4 | 28.8 |
| SP-SURT (2024) | ✓ | 82.8 | 83.9 |
| SPARC-DPO-4s (ours) | ✓ | 36.0 | 50.6 |
| SPARC-DPO-8s (ours) | ✓ | 31.9 | 44.7 |
| SPARC-DPO-30s (ours) | ✓ | 28.9 | 40.9 |

此前流式端到端 SP-SURT 在 IHM-Mix 与 SDM 为 82.8% 和 83.9%，SPARC-DPO-4s 已降到 36.0% 与 50.6%，SPARC-DPO-8s 进一步为 31.9% 与 44.7%，相对前者有明显下降。分块从 4 s 增到 30 s 时两项均继续下降，说明右侧上下文有用，但代价是等待更久。即便是 SPARC-DPO-30s 的 28.9% 与 40.9%，也仍高于同表离线 VibeVoice-ASR 的 20.4%、28.8% 以及带 5 s 宽容窗的 SE-DiCoW 15.3%、18.5%，可见流式系统内部的领先与对最强离线系统的领先属于两个问题。

另有一处表述需对照数字：原文摘要称低延迟流式结果相对前一流式系统“减少一半以上”；按本表数值，SPARC-DPO-8s 的 SDM 为 44.7%，SP-SURT 为 83.9%，前者约为后者的 53.3%，与“降至一半以下” 的字面含义有出入。这里保留原文报告与表中数字，供按同一口径核对。

Fisher 是 2 人电话对话；下表比较整场录音评分下的 cpWER 与 WDER，单位均为 %，Str. 列标出是否流式，“NA” 表示原文缺失该项报告。

| Model | Str. | cpWER | WDER |
| --- | --- | --- | --- |
| DiarizationLM (2024) | ✗ | 16.93 | 2.37 |
| JEDIS-LLM (2025) | ✗ | 15.03 | 2.06 |
| G-STAR (2026a) | ✗ | 16.44 | NA |
| JEDIS-LLM (10s) (2025) | ✓ | 16.60 | 2.35 |
| SPARC-DPO-4s (ours) | ✓ | 18.60 | 3.12 |
| SPARC-DPO-8s (ours) | ✓ | 17.36 | 2.53 |
| SPARC-DPO-10s (ours) | ✓ | 15.71 | 1.82 |
| SPARC-DPO-30s (ours) | ✓ | 14.12 | 1.56 |

在表内完整给出两项数值的模型中，SPARC-DPO-30s 为 14.12% cpWER、1.56% WDER，低于离线 JEDIS-LLM 的 15.03%、2.06% 与 DiarizationLM 的 16.93%、2.37%；G-STAR 的 cpWER 为 16.44%，但 WDER 未报告。流式 10 s 对照中 SPARC-DPO-10s 为 15.71%、1.82%，优于 JEDIS-LLM（10s）的 16.60%、2.35%。较短分块 4 s 与 8 s 的 cpWER 分别为 18.60%、17.36%，说明在这里也要用更长块换取精度。

### 登记质量、训练成分与同段说话人数分别改变误差

#### 登记候选的选择质量

长式误差中，说话人登记怎样选影响很大。下表在 AMI 与 Fisher 长式协议下比较 4 种配置的 cpWER（%）：前三行只改变推理时登记构造，最后一行则把 DPO 模型换回 SFT 模型。Oracle 行代表使用理想登记信息的理论上限。

| Setup | IHM-Mix | SDM | Fisher |
| --- | --- | --- | --- |
| SPARC-DPO-30s (default) | 28.9 | 40.9 | 14.12 |
| oracle enrollment | 24.0 | 35.3 | 14.03 |
| first-eligible | 50.4 | 63.9 | 14.47 |
| SPARC-30s (SFT) | 36.4 | 44.2 | 15.30 |

Oracle 登记把 IHM-Mix 从默认配置的 28.9% 降到 24.0%，把 SDM 从 40.9% 降到 35.3%，原文报告分别恢复 4.9 与 5.6 个百分点。只取第一个达到 3 s 阈值的合格片段使 IHM-Mix 与 SDM 升到 50.4%、63.9%，原文报告分别比默认配置贵 21.5 与 23.0 个百分点，原因是最早够长的片段常含交叠或音色代表性较弱。Fisher 只有 2 位说话人且轮次较长，3 种登记构造全在 0.5 个百分点范围内，显示其对登记选择保持稳定。最后，DPO 相比 SFT 在 AMI IHM-Mix、AMI SDM、Fisher 三项均降低，说明偏好优化改善了判断说话人是否已登记以及未登记时如何编号的规则，这一作用集中在说话人归属与编号环节。

#### 合成数据与多任务监督

下表用 30 s 短式评分比较完整训练配方与分别去掉多任务训练、去掉大规模合成语料后的结果，单位为 cpWER（%），列依次为 AMI IHM-Mix、AMI SDM 与 LibriSpeechMix 3 说话人。

| Setup | IHM-Mix | SDM | LSMix-3spk |
| --- | --- | --- | --- |
| SPARC-30s (full) | 12.3 | 17.9 | 8.8 |
| – MTT | 13.0 | 18.4 | 9.4 |
| – synthetic data | 15.8 | 21.6 | 19.2 |

去掉多任务监督后三项都有所上升，但 IHM-Mix 与 SDM 的 13.0% 与 18.4% 仍好于文中列出的此前短式最佳 14.0% 与 19.5%，因此多任务监督提供额外改进；省去它时，模型仍跨过该基线。去掉合成语料的影响大得多，三项升至 15.8%、21.6% 与 19.2%；原文据此报告合成语料带来 22%、17% 与 54% 的相对下降。该表只含两项分别去除的结果，贡献之间是否存在交互需另行实验，当前数据支持对两项分别比较。

#### 评分片段内的说话人数

分段协议既改变切法，也改变每个评分单元同时要区分多少位说话人。下表按语句组切分后，再按片段内说话人数 1–4 分组；对应列为 SPARC 在 IHM-Mix、SPARC 在 SDM，以及 AMI SDM 上 Conformer 编码器—注意力解码器（Conf-AED）与 Whisper-large 多任务基线（MT-Whisp.）的 cpWER（%）。

| #Spk | IHM-Mix SPARC | SPARC | SDM Conf-AED | MT-Whisp. |
| --- | --- | --- | --- | --- |
| 1 | 6.5 | 10.7 | 14.7 | 12.0 |
| 2 | 11.5 | 17.7 | 19.6 | 20.2 |
| 3 | 17.1 | 23.1 | 25.7 | 29.3 |
| 4 | 23.2 | 30.5 | 35.5 | 40.6 |

每一列都从 1 人随人数增加而单调上升，且 4 人片段的数值都超过 1 人片段的 2 倍；四个模型都呈现这一增幅。原因是 cpWER 在同一评分单元内要求把不同说话人的文本分开并寻找最优标签排列，同段并发人数越多，说话人标签消歧越困难。因此，比较 AMI cpWER 时必须同时给出分段协议；长式把整场录音作为一个单元，人数波动更大，正是它明显难于短式的原因之一。

### 长录音误差、解析延迟与复现缺口限定现有结论

#### 说话人归属仍是长式主要瓶颈

作者结论指出，长式全录音的 cpWER 仍明显高于短式，消融把差距主要定位在说话人错标，转写识别本身居于其次。AMI 上理想登记仍能恢复数个百分点，远场 SDM 尤其明显，说明如何从模型自己的流式输出中选出干净、代表同一声音的片段仍欠佳；文中提出利用流式约束下更稳定的登记信号，或把已登记与未登记标签空间分开，避免说话人在中途被登记时改变编号，这些方向的效果留待后续验证。

这些结果对应相对归属，即标签可在整场录音内匿名一致；给定名单中的实名归属，以及任意声学条件、语言、远场混响、人数更多且轮换频繁的会议，均属于尚未覆盖的范围。Fisher 2 人长轮次对登记构造的稳定表现向 AMI 多人远场会议的外推仍缺少依据；短式 AMI 的领先也高度依赖语句组切法。

#### 延迟是解析估算，部署与复现尚有缺口

文中的延迟是解析估算：用参考词的声学结束时刻定位所属分块，加上等待分块闭合的时间、固定按 30 ms 计的编码器延迟，再叠加语言模型预填充（以首个词元等待时间 TTFT 计）和截至该词已输出词元的逐词元耗时（TPOT）。预填充与逐词元耗时取 Qwen3-4B 在 vLLM 0.24、单张 NVIDIA RTX 5090 GPU 上的已发表第 50 百分位数值，并假设实时因子小于 1、块间不排队；实际部署还需叠加音频采集、网络传输与服务批处理。

原文报告分块等待占主导：4 s 分块的中位词延迟为 1.97 s，其中分块闭合等待约 1.73 s，而语言模型部分只从 2 s 分块的约 0.15 s 增到 8 s 分块的约 0.37 s；最慢的第 99 百分位延迟接近分块长度本身。这些数字支持“分块策略决定主要延迟” 的判断，真实服务链路测量可作为下一步补充。

#### 复现边界与缺项

复现所需信息仍有一部分留空。原文给出了约 115,000 小时合成数据构成、真实数据规模、训练步数、批大小、LoRA 秩和 64 张 H100 GPU；编码器层数与参数量、总参数量、训练耗时、随机种子、置信区间以及解码温度等采样设置属于原文留空项，需保留为未知。所有结果为基于参考文本错误率的指标点估计；人工听感评分或神经质量代理不在该任务指标内，多次运行方差亦未报告。

就现有信息而言，作者代码、模型权重、数据下载地址与直接运行软件包是否公开、当前能否获取，均尚无法确认；这不妨碍依据论文确认指标口径与训练配置。复现还需数据许可细节、合成重叠分布参数、服务栈配置与精确实时因子，这些内容在原文中留空或仅作定性说明；当前可复原指标口径与训练配置框架，端到端复跑仍待补齐。

综合这些证据，SPARC 的可靠结论集中在低延迟全录音流式说话人归属的改善、Fisher 长式和 AMI 短式的强结果；部署时应把 4–8 s 分块视作低延迟点，把 30 s 视作更高精度点，同时为多人远场会议保留登记质量与说话人错标风险。任何单列 cpWER 的比较都必须同时报告分段协议、是否流式以及延迟口径。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入采样率 16 kHz（千赫兹）；编码器帧率 25 Hz（赫兹），帧间隔 40 ms（毫秒）；帧窗长度原文未披露。编码器卷积因果，未来上下文由自注意力提供，具体前瞻未披露；左上下文 5 s，分块长度 1–30 s，流式编码器延迟按 30 ms 计，滑窗上下文 8K 词元；码率、精确实时因子与显存未披露，原文仅称实时因子小于 1。
- **训练与评测数据**：约 65,000 小时非流式模拟多人音频（来自 Yodas-Granary，每个样本 2–4 条语句）与约 50,000 小时流式模拟音频（来自 Common Voice、Multilingual LibriSpeech、VoxPopuli，每个样本 2–8 条语句），合计约 115,000 小时；监督微调加入 AMI 162 小时（IHM-Mix 与 SDM，3–5 人）和 Fisher 1,920 小时（2 人）；DPO 使用 AMI 与 Fisher 训练分区。评测包括 AMI、Fisher 与 LibriSpeechMix。
- **算力与训练耗时**：所有训练使用 64 张 H100 GPU（加速计算卡），训练总耗时原文未披露。解析延迟中的首个词元等待时间（TTFT）与每输出词元耗时（TPOT）取自 Qwen3-4B 在 vLLM 0.24、单张 NVIDIA RTX 5090 GPU 上的已发表第 50 百分位数值，不是整系统实际端到端计时。
- **核心超参数与配置**：主干为 Qwen3-4B-Instruct-2507；Conformer 编码器帧率 25 Hz，两层带非线性投影输出 2,560 维；全程冻结编码器，投影层始终可训练。预训练批大小 256，先 50,000 步仅训练投影层（语言模型冻结），后 100,000 步多任务联合优化时语言模型不带 LoRA、全参数更新且投影层仍可训练；SFT 和 DPO 用秩 16 的 LoRA（低秩适配），约 74,000,000 个可训练参数。SFT 峰学习率 0.0001、预热 1,000 步、批 256；DPO 系数 0.1、批 32 对、峰学习率 0.0000001、预热 100 步、最多 2,000 步。分块 1–30 s，解码束宽 2；温度未披露。
- **推理速度与部署开销**：长式推理使用 8K 词元滑窗，窗口滑动时保留最近两个过去块，束宽 2；评估分块 4、8、10、30 s。原文未给总参数量、显存或精确实时因子；只称实时因子小于 1，并在单张 RTX 5090 上引用 Qwen3-4B 的 TTFT/TPOT 作解析延迟，编码器项固定记 30 ms。
- **开源产物与协议状态**：所给材料未见可确认的作者代码、模型权重、数据下载地址或直接运行包，因此代码是否公开、权重是否可下载、系统能否直接运行这三件事均不能确认；这不等于作者未公开，也不影响论文技术结论。
- **附录与补充材料要点**：附录给出登记构造：同一说话人相邻片段间隔小于 1 s 先合并，片段时长大于或等于 3 s 才成候选；与其他标签时间重叠超过 0.2 才剔除，恰好 0.2 不剔除；存活候选少于 2 个时放宽筛选，取余弦距离和最小者并对称裁剪到不超过 8 s。更新须与当前登记余弦相似度至少 0.6，且到其他候选的平均距离严格更小，相等时不替换。另给出 cpWER、WDER、AMI 分段影响、延迟解析假设与 DPO 偏好对构造。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38703v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在线注册把模型自身已解码话语的编码切片写回后续系统提示，在不依赖外部分离器或离线聚类下维持匿名标签一致性。

- 核心优势：在 AMI 话语组短句评测中取得 IHM-Mix 12.3%/SDM 17.9%，优于 WavLM-BART 的 14.0%/19.5%，并给出注册、DPO 与训练数据消融。

- 核心优势：Fisher 整段上 SPARC-DPO-30s 的 cpWER/WDER 14.12%/1.56% 低于表列 JEDIS-LLM 的 15.03%/2.06%，并量化了块长与说话人数分段代价。

- 主要短板：LibriSpeechMix 上 SPARC-30s 的 3.8%/8.8% 落后离线 SSA 的 2.8%/5.0%，AMI 整段也落后 T2D、SLIDAR 与 VibeVoice-ASR，不能宣称全指标最优。

- 主要短板：结果未报告重复运行方差或置信区间，长录音可比流式系统数量有限，且同一模型联合多源训练与分别适配基线的公平性不能完全分离。

- 主要短板：摘要将 SDM 44.7% 也描述为较 83.9% “减半”，且 4 至 8 QPS 时 30 s 块中位变化 0.32 s 与“低于 0.15 s”冲突。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
