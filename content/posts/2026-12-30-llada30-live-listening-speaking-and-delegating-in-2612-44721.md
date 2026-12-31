---
title: "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex"
date: 2026-12-30
draft: false
tags: [全双工语音交互, 语音代理规划与工具使用, 语音合成, 扩散模型, 混合专家模型]
categories: [论文速递]
description: "LLaDA3.0-Live 用统一因果时间线串联流式编码、共享骨干上的自回归与块扩散自推测解码以及流式语音合成，在交互、合成和委派上取得多项优势，同时仍受紧凑骨干、代理指标、评测条件和未披露复现细节的约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44721"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "LLaDA3.0-Live 如何在实时全双工语音中兼顾听、说与异步委派"
paper_digest_original_title: "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex"
paper_digest_arxiv_version: 2
paper_digest_arxiv_versioned_id: "2612.44721v2"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44721v2"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44721v2.pdf"
paper_digest_version_manifest_sha256: "e1d0bf06c568c2f564bcac67b1f517d1fd7208933b516912af99811d86e65ee1"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.moe","label":"混合专家模型"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "LLaDA3.0-Live 用统一因果时间线串联流式编码、共享骨干上的自回归与块扩散自推测解码以及流式语音合成，在交互、合成和委派上取得多项优势，同时仍受紧凑骨干、代理指标、评测条件和未披露复现细节的约束。"
paper_digest_reader_sections: [{"heading":"全双工对话为何不能只优化低延迟合成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"一条因果时间线串起流式编码、思考骨干与发声模块","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"块内双向注意力与共享骨干上的自推测解码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双流训练如何把草稿重建与下一词元预测放进同一次更新","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"交互延迟、语音质量与委派成功率的收益及例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"自推测变体的增益混合了额外预训练与解码策略","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"能力边界、评测条件与复现接口","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Inclusion AI"],"name":"Haoxing Chen"},{"affiliations":["Inclusion AI"],"name":"Kun Chen"},{"affiliations":["Inclusion AI"],"name":"Xueyi Chen"},{"affiliations":["AntAfu"],"name":"Zhiyu Cui"},{"affiliations":["AntAfu"],"name":"Jinjie Gu"},{"affiliations":["Venus Team} Ant Group"],"name":"Zhangxuan Gu"},{"affiliations":["Venus Team} Ant Group"],"name":"Yuge Huang"},{"affiliations":["Inclusion AI"],"name":"Yilei Jiang"},{"affiliations":["Inclusion AI"],"name":"Zhenzhong Lan"},{"affiliations":["AntAfu"],"name":"Hao Li"},{"affiliations":["Inclusion AI"],"name":"Jianguo Li"},{"affiliations":["AntAfu"],"name":"Yuke Li"},{"affiliations":["Inclusion AI"],"name":"Huabin Liu"},{"affiliations":["AntAfu"],"name":"Haoxuan Liu"},{"affiliations":["AntAfu"],"name":"Kaiyang Liu"},{"affiliations":["Venus Team} Ant Group"],"name":"Jian Liu"},{"affiliations":["Inclusion AI"],"name":"Lin Liu"},{"affiliations":["Venus Team} Ant Group"],"name":"Zihang Liu"},{"affiliations":["Inclusion AI"],"name":"Yuxuan Lou"},{"affiliations":["Inclusion AI"],"name":"Yuxin Ma"},{"affiliations":["AntAfu"],"name":"Guobin Ma"},{"affiliations":["AntAfu"],"name":"Xiusong Sun"},{"affiliations":["Venus Team} Ant Group"],"name":"Renhe Sun"},{"affiliations":["AntAfu"],"name":"Ye Tao"},{"affiliations":["Inclusion AI"],"name":"Qi Wang"},{"affiliations":["Inclusion AI"],"name":"Huanyu Wang"},{"affiliations":["Venus Team} Ant Group"],"name":"Weiqiang Wang"},{"affiliations":["Inclusion AI"],"name":"Lingxiao Wei"},{"affiliations":["Venus Team} Ant Group"],"name":"Jincenzi Wu"},{"affiliations":["AntAfu"],"name":"Rumeng Wu"},{"affiliations":["Inclusion AI"],"name":"Yipeng Xing"},{"affiliations":["Inclusion AI"],"name":"Chenyi Yan"},{"affiliations":["Inclusion AI"],"name":"Kai Yang"},{"affiliations":["Inclusion AI"],"name":"Yingtao Zhang"},{"affiliations":["AntAfu"],"name":"Zhihui Zhang"},{"affiliations":["AntAfu"],"name":"Yuan Zhou"},{"affiliations":["Inclusion AI"],"name":"Liwang Zhu"},{"affiliations":["AntAfu"],"name":"Pengcheng Zhu"}]
paper_digest_abstract_sha256: "8b5c4a06ec76bef0df393e2c373b3f722438e300b021e6b51692cfee46e9c13b"
paper_digest_sidecars: {"citation.bib":{"sha256":"d6047f8d12143df1ed5be2ae3d500c47ac66bf4412162e7c09b198a6f58e2f02","url":"/audio-research-portal/client/papers/2026-12-30/2612-44721/citation.bib"},"citation.json":{"sha256":"8138ad5e0b4334d23e3d1f41e8d5d47a13e09cf05b75f10720f8a5b367fb5dce","url":"/audio-research-portal/client/papers/2026-12-30/2612-44721/citation.json"},"citation.ris":{"sha256":"2e96821de79e9c34d24bb2cdfb4971921996992db49a933d0bd9f045b17c3e5d","url":"/audio-research-portal/client/papers/2026-12-30/2612-44721/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"849c613947fa51f474fbdc10ddb09f09a4fa4d2755ed0de2fe8ac1e00d16e2c4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44721/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d9c7444520ebec16990d8712e0738b6f2fb6c3b9d79013bab200c825746bf19a"
paper_digest_api_reader_plan_sha256: "3c3ec953036b87debe656cc8af3c7b26ed42cb0242c1a2f71c98860b21ac5e71"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "21f8be726724842610dc6a0b052e18203237447d8e94c847e424939afd236391"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "14438ad9c304a2c85b6019372e83822c043df2e0fbd3519965988444f809b4fe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "02b991c464e283ef52db7f706a1d5f3dbe60121024def1e988eef4790df26c4c"
paper_digest_api_reader_author_count: 38
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "eb004c209e6d63ce12198a0e6eee8656637f42e2625be27b11cc1619ffcfefd9"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 LLaDA3.0-Live 如何在实时全双工语音中兼顾听、说与异步委派

> 英文题目：*[LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex](https://arxiv.org/abs/2612.44721v2)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.8/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 7.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Haoxing Chen：Inclusion AI
- Kun Chen：Inclusion AI
- Xueyi Chen：Inclusion AI
- Zhiyu Cui：AntAfu
- Jinjie Gu：AntAfu
- Zhangxuan Gu：Venus Team} Ant Group
- Yuge Huang：Venus Team} Ant Group
- Yilei Jiang：Inclusion AI
- Zhenzhong Lan：Inclusion AI
- Hao Li：AntAfu
- Jianguo Li：Inclusion AI
- Yuke Li：AntAfu
- Huabin Liu：Inclusion AI
- Haoxuan Liu：AntAfu
- Kaiyang Liu：AntAfu
- Jian Liu：Venus Team} Ant Group
- Lin Liu：Inclusion AI
- Zihang Liu：Venus Team} Ant Group
- Yuxuan Lou：Inclusion AI
- Yuxin Ma：Inclusion AI
- Guobin Ma：AntAfu
- Xiusong Sun：AntAfu
- Renhe Sun：Venus Team} Ant Group
- Ye Tao：AntAfu
- Qi Wang：Inclusion AI
- Huanyu Wang：Inclusion AI
- Weiqiang Wang：Venus Team} Ant Group
- Lingxiao Wei：Inclusion AI
- Jincenzi Wu：Venus Team} Ant Group
- Rumeng Wu：AntAfu
- Yipeng Xing：Inclusion AI
- Chenyi Yan：Inclusion AI
- Kai Yang：Inclusion AI
- Yingtao Zhang：Inclusion AI
- Zhihui Zhang：AntAfu
- Yuan Zhou：AntAfu
- Liwang Zhu：Inclusion AI
- Pengcheng Zhu：AntAfu

## 📌 核心摘要

**问题与瓶颈：** 实时语音代理若先以语音活动检测等待用户说完，再串联识别、推理和合成，通常只能半双工运行；助手说话时难以区分附和、停顿和真正打断，搜索或电脑操作等耗时任务也容易阻塞当前话轮。这种串行级联把感知、决策和发声切成不同阶段，端到端延迟与轮流控制难以统一优化。

**核心思路与方法架构：** LLaDA3.0-Live 将流式音频编码器、总参数 7.9B 且每词元激活 1.3B 的混合专家 Thinker 和流式语音解码器 Talker 放在同一因果时间轴。客户端每 400 ms 送入 16 kHz 单声道音频，编码器每块只向 Thinker 传入当前 5 个音频嵌入并复用历史缓存。Thinker 先预测 listen、silence、response 或 backchannel，在可说话状态每块至多输出 5 个口说词元，也可发出委托请求；请求在 `</delegation>` 到达后异步执行，结果摘要随后续音频块回注。Talker 把口说词元映射为 12.5 Hz、16 码本的语音表示，以 24 kHz、80 ms 帧增量合成，并可控制语调、响度、语速、情绪、非语言发声和方言。Thinker 在共享骨干与输出头上联合优化自回归和块内双向、块间因果的块扩散目标；推理时由块扩散并行起草，自回归通路检查并接受最长匹配前缀，无需独立草稿模型。这一设计让监听、转写、工具调用和语音生成共享同一条时间线，而非等待一段音频结束再切换阶段。

**关键实验与核心代价：** Artificial Analysis 对话动力学基准得分为 0.943，图 7 以百分制写作 94.30；摘要另报告 600 ms 打断响应和 990 ms 恢复时延。Full-Duplex-Bench v3 委托 Pass@1 为 53.0%，高于 AmphionLive 9B 的 52.0%，低于 GPT-Realtime 的 60.0%；工具选择 F1 较高，但参数准确率和响应质量仍偏低。流式合成在 400 例鲁棒性集合上的 CER 为 1.67%，UTMOSv2 为 3.47，高于 GPT-Realtime-2 的 3.32，但低于 NemotronLabs-VoiceChat 的 3.73，论文未报告直接人工 MOS。Long-TTS-Eval 上中文 CER 为 6.70%，与 MiniCPM-o 4.5 的 6.97% 接近；英文 WER 为 5.33%，低于其 12.99%。自推测变体的每次前向生成词元数（TPF）为 2.63，串行前向次数约减少 62%，但中文 ASR 的 CER 从 4.20% 升到 4.32%，且该对照同时改变 S3 预训练与解码方式。启用 CUDA Graph 后，吞吐量从 129.34 升至 426.33 TPS，95 百分位首词元时延从 54.97 ms 变为 57.52 ms。

**适用边界与深读导览：** 这些结论限定于论文的流式协议、指定外部后端和内部评测集，跨模型比较还受商业 API 报告口径影响，且时延测量排除了网络往返。已有结果显示，天津话 CER 为 36.20%，高于 Realtime-Venus-Audio 的 21.58%；CommonVoice-15 中文 CER 为 8.64%，也高于其 6.16%，说明方言覆盖与部分中文口音或领域仍是退化场景；紧凑语言骨干在知识密集任务、口语参数抽取和长程委托上也存在短板。长时音色一致性在 Long-TTS-Eval 统一比较时采用前 320 s、以首个 10 s 为参考的 ECAPA 余弦相似度：LLaDA3.0-Live 为 0.896，最强基线为 0.843；更长会话、噪声与真实通话条件尚未覆盖，且自推测的平行起草收益不能仅由 TPF 推断为端到端墙钟加速。复现与复用时宜重点核查对话动力学及全双工时延的评测口径、异步摘要回注行为、模型评委与自动自然度分和真实听感的对应关系，以及未公开的训练配方、自推测的实际墙钟收益和长时音色一致性的边界。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/inclusionAI/LLaDA3.0-Live> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/inclusionAI/LLaDA3.0-Live> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工对话为何不能只优化低延迟合成

全双工语音交互要求系统在持续收音时保持可控发声，并在用户停顿、附和、插话或改口时决定继续听、暂停还是改说。依赖语音活动检测等待整轮结束的半双工流程，容易把短暂停顿视为轮次结束；也较难区分附和与抢话：两者都发生在助手说话期间，前者适合继续说，后者应让出话轮。论文把这种时序判断、回复内容和委派决定放到同一条因果时间线上。

输入侧是 16 kHz 单声道连续音频，客户端按 400 ms 成块送入；输出侧同时产生文本、工具调用与 24 kHz 语音。音频编码器把高采样率波形压成较少词元，语言骨干在有限时间内完成理解、交互控制与推理，语音解码器按 80 ms 帧持续出声。采样率与帧率转换、跨块缓存、长上下文和时延预算同时存在；单纯放大模型或增加串行解码步数，会挤压听与说并行所需的计算余量。

委派任务使执行周期常常超过当前话轮。用户要求搜索、计算或操作图形界面时，助手先给出简短确认，同时把请求交给后台；后台运行期间系统继续倾听，结果到达后再决定何时、如何说。检索结果先留在后台，最新摘要随后续音频块送回思考模块，声学码流只承载可朗读内容。

论文的目标是让感知、发声、轮次控制、长时推理和异步执行共享一套时间约束。系统既要保持流式输入输出和毫秒级响应，又要为推理、纠错与后台任务留出时间；破坏持续监听或打断能力的单点优化难以支撑自然对话。

### 一条因果时间线串起流式编码、思考骨干与发声模块

#### 与近期架构相比保留与替换的设计

与级联的自动语音识别、语言模型和语音合成流程相比，LLaDA3.0-Live 保留三块已有基础并做联合改造。音频编码器由 Qwen3-Omni 的 AuT 初始化，约 0.6B 参数并在训练中微调；思考模块采用 Ling3.0-tiny 混合专家骨干，7.9B 总参数、每词元激活 1.3B，共 24 层，线性 KDA 与门控多头潜在注意力按 3:1 交替，每层有 128 个路由专家和 1 个共享专家，推理时启用 8 个路由专家及共享专家；发声模块以 Qwen3-TTS 路线为基础。论文新增的核心是把用户音频、模型输出、委派调用和后台结果对齐到统一因果时间线，并在共享骨干上兼顾因果生成与块内并行重建。

信号链按固定节拍工作。输入为 16 kHz 单声道音频，每 400 ms 一块；音频滤波器组特征先经二维卷积做 8 倍下采样，进入注意力层后降到 12.5 Hz，即每 80 ms 一个表征，再由两层多层感知机投影到语言骨干输入空间。编码器把当前特征与至多 8 个先前块的缓存合并，每个 400 ms 块向思考模块提交当块的 5 个音频嵌入。发声模块在 12.5 Hz 上操作 16 个语音码本，因果神经编解码器以 80 ms 帧恢复 24 kHz 波形；合成开始后约 10 ms 可给出首个音频帧，客户端回报播放进度，使服务端默认领先播放不超过 400 ms。原文未披露码率、投影维度与词表大小。

运行时，思考模块复用注意力缓存与循环状态，根据音频、系统提示、对话历史和新的后台事件，先预测倾听、静默、回应、附和四类交互状态之一；进入回应或附和状态时，每个音频块至多产生 5 个可朗读文本词元。文本词元映射到发声模块词表后流式转成语音。思考模块让出话轮时，服务端取消合成，客户端丢弃缓冲帧和迟到帧。遇到后台任务时，思考模块先生成简短口头确认，再把委派请求写入专用标签；请求跨块缓冲并由运行框架截走，不进入语音合成，闭合后校验并异步派发，完整结果单独保存，最新摘要随后续音频块回流。

#### 1 秒输入如何走到语音输出

下面用一个明确的教学样例追踪数据形状。取 1 秒、16 kHz 单声道音频，共 16,000 个采样点。客户端按 400 ms 一块发送时，每块含 6,400 个采样点，因此先形成两个完整块共 12,800 个采样点，余下 3,200 个采样点，即 200 ms，尚不足一块。若流继续，余音等待下一批凑满；若语音在此结束，原文未说明如何补齐。每块经 12.5 Hz 编码得到 5 个当前表征，两个完整块先后各向思考模块送入形状为 \(5\times d\) 的嵌入组，其中 \(d\) 是语言骨干输入维度，原文未给数值；编码器缓存至多 8 个先前块，但每个 400 ms 块只提交当块的 5 条嵌入。

思考模块把每个 \(5\times d\) 音频嵌入组与提示、历史及可能的后台摘要拼接，先输出一个交互状态，再在允许发声时输出至多 5 个文本词元。倾听或静默状态只更新交互状态；回应或附和状态下，这些词元映射到发声模块词表。发声模块每 80 ms 时间步先由 28 层骨干预测第一个码本词元，再由 4 个共享时序层与 15 个码本专属层依次预测其余 15 个码本词元，形成一条含 16 个离散码本索引的帧，随后因果编解码器恢复波形。24 kHz 下每 80 ms 帧对应 1,920 个波形样本；一帧含 16 个码本词元，输出帧数由生成内容决定，与输入的 1 秒没有固定一一对应。委派标签由运行框架拦截，只进入后台执行路径；其余词元和码本词表维度原文未披露。

把状态控制、后台委派和结果回流放到同一时间轴上，可用下面的天气查询过程来理解。

![原论文 Figure 2：Architecture and inference of LLaDA3.0-Live.](/audio-research-portal/images/papers/2612.44721/figure-2-962f0b987f920ce3.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：天气查询的全双工时序：思考模块在确认语播放期间发出委派，并在收到 18 °C 后并入后续回复（原论文 Figure 2）。*

时序中，思考模块在用户发问期间连续保持倾听，随后一边让发声模块播放确认语，一边生成天气委派。后台先收到查询，再返回 18 °C，结果沿单向箭头回到思考模块并进入后续回复；委派文本沿后台路径传递。该过程展示持续监听、边说边执行以及后台结果延后合流可以同时发生。

### 块内双向注意力与共享骨干上的自推测解码

#### 块内看双向，块外仍保持因果

为了让同一骨干同时服务自回归路径和块扩散路径，自回归路径保留因果注意力，块扩散路径把线性 KDA 的块内递推扩展为双向。对当前块中的某一位置，正向状态包含此前历史及当前块中从开头到该位置的内容，反向状态覆盖该位置之后到块尾的内容，且反向递推从块尾的零状态开始；合并两个状态时当前位只计算一次。查询、键、值的短卷积仍保持因果，并额外加入零初始化、仅观察同块后续位置的向右分支；门控多头潜在注意力遵守同样的可见性。这里的“反向” 指块内上下文方向，音频仍按正常时间顺序生成；跨块缓存由自回归路径更新。

推理时，给定已经确认的前缀，块扩散路径一次前向并行草拟多个候选词元，自回归路径随后对照自身贪心预测核对整段候选，接受最长连续匹配前缀，并从首个不一致处丢弃后续候选。两条路径共享语言骨干、输出头和音频特征，因此不需要独立草稿模型，同一输入音频块也只需编码一次。这种设计减少了串行前向次数；端到端加速还取决于块扩散与核验的单次计算量，接受长度用于衡量顺序前向步数压缩程度。

#### 发声模块如何并行补全 16 个码本

发声模块采用分层的自回归语音表示，每个 12.5 Hz 时间步对应 16 个码本词元。28 层骨干在可用文本和先前语音帧条件下预测第一个码本词元，随后多词元预测模块先执行 4 个共享时序层，再由 15 个码本专属层依次预测其余 15 个残差码本词元；跨帧因果注意力保持时间上的声学依赖。相较每一帧反复调用同一个五层码本预测器，这种拆分减少同一帧内的重复前向，同时保留每个码本的专属输出。原文未披露码本词表大小、隐藏维度和码流码率。

复现时要区分两套“块” 的尺度：预训练阶段块扩散训练使用块大小 \(B=8\)；流式运行时每个 400 ms 音频块至多产生 5 个可朗读文本词元，天气示例也说明每次生成块含 5 个词元。两套尺度分别服务于训练和在线网关，换算关系原文未说明。即便自推测一次提出多个候选，发声仍受当前交互状态约束，用户真正抢话时合成会被取消。

### 双流训练如何把草稿重建与下一词元预测放进同一次更新

#### 双流输入与从左向右的遮罩

训练一个样本时，系统构造位置对齐的干净流和加噪流，2 流共享模型参数、音频特征与位置编码。干净流保留原序列，用因果注意力预测下一个词元，并为加噪流提供当前块之前的完整历史；加噪流对目标回复做块内破坏，采用块内双向、块间因果的可见性，每个位置可以查看当前块的全部加噪词元以及干净流中位于当前块之前的历史。这样，加噪流能并行重建块内被遮住的内容，同时保持对干净流未来答案的不可见，避免目标泄漏。

从左向右的后缀遮罩用于模拟在线确认前缀逐步扩张。助手回复从开头起被切成若干扩散块，设一块中最后一段可监督文本长度为 n；当 n>0 时，从 1 到 n 均匀抽取遮罩长度 m，保留这 n−m 个前缀词元，把后 m 个位置换为遮罩。若一块含完整的 B 个有效目标，m=B 对应整块全遮的初始状态，m=B−1 对应第一个词元已知、只草拟余下部分的状态，其他长度覆盖前缀逐步增长的中间状态。遮罩方向为保留左侧前缀、遮蔽右侧后缀，时间顺序保持正向。

干净流上的自回归损失与加噪流遮罩位置上的块扩散损失分别按各自有效目标词元数归一化；不计辅助混合专家路由损失时，总语言建模目标为自回归损失加 0.3 倍块扩散损失。由于自推测只接受从开头起的最长匹配前缀，早位错误会连带丢弃后面全部草稿，训练还提供可选的从左向右重加权：根据块扩散贪心预测与真值首次不一致的位置，早于该位置的权重保持基础值，首个错误位置增强，之后位置逐步衰减；归一化后总权重仍等于遮罩长度，每位权重至少为 0.5。它把梯度集中在决定接受长度的前段，同时保留后段监督。

#### 思考模块与发声模块的分阶段更新

思考模块预训练分 4 段。S0 用约 10B 词元的自动语音识别数据只训练音频投影器，音频编码器与语言骨干均冻结，最大序列长 8,192。S1 解冻编码器、投影器和语言骨干做全参数训练，总计约 450B 词元，其中 300B 为纯文本、150B 为音频，覆盖语音问答、音频问答、音频描述、语音翻译、副语言特征等。S2 把最大序列长由 8,192 延至 32,768，提高长音频比例，使用约 100B 词元。S3 从 S2 的自回归检查点出发，以 \(B=8\) 联合训练自回归与块扩散路径，约 100B 词元由音频文本和纯文本各半组成；S1 至 S3 的训练组件在原文表中均为全部组件。

后训练分三步：先做通用监督微调；再把全双工对话与任务委派数据加入，同时把一半非流式音频理解数据转换为流式格式，以缓解流式场景下编码方式变化造成的理解退化；最后进行大规模强化学习，奖励分别针对响应时延、轮次判断、回应质量，以及委派决策、任务执行和最终答复质量。真实对话与合成交互保留停顿、犹豫、附和、自纠和重叠语音，还模拟插话、转而对他人说话、背景人声、结果延迟与执行失败。

发声模块也分 3 段训练。S0 从 Qwen3-TTS-12 Hz-1.7B-Base 出发，使用约 5,000,000 小时清洗后的中英语音，并把反复复用的五层码本预测器改成 4 个共享时序层加 15 个专属层。S1 使用约 11,000 小时语音，其中约 10,000 小时带指令、方言和副语言标注，约 1,000 小时为长语音，以维持长时发音、音色与韵律。S2 使用约 100 小时高质量、有情绪表现力的目标说话人录音，并补充该说话人的音高、情绪和副语言控制指令。除思考模块 S0 明确只训练投影器外，其余各阶段及最终联合时的逐组件冻结边界原文未逐项说明；优化器、学习率、批大小、温度等同样缺失。

### 交互延迟、语音质量与委派成功率的收益及例外

结果覆盖文本与通用音频理解、音乐和长音频、语音翻译、自动语音识别、口语交互、语音合成、全双工对话及任务委派。公开任务采用各自官方协议，除明确标注外，准确率、BLEU、F1 和 pass@1 等越高越好，CER、WER 等错误率越低越好。参数量方面，本文思考模块为 7.9B 总参数、每词元 1.3B 激活参数，而对照中既有 7B 或 9B 稠密模型，也有闭源系统；合成对比还需结合是否支持流式，表中“未知” 是原文给出的流式状态。

语音自然度报告的是 UTMOSv2 自动分数，属于神经代理，可与人工听音的 MOS 区分；材料没有报告人工 MOS、CMOS 或 ABX 的听众数与置信区间。语音指令遵循使用 Gemini2.5-Pro 做成对比较，裁判本身在人工专家标注验证集上的准确率为 91.39%，方言控制另用 Qwen3.8-Omni-Flash 评判。因此这些分数说明裁判判定下的控制成功率，人工听测属于另一评价维度。

#### 语音合成与指令遵循

在流式合成条件下，LLaDA3.0-Live 在 Seed-TTS-Eval 上得到 1.10% 的字符错误率和 1.56% 的词错误率；400 例内部鲁棒性集的字符错误率为 1.67%，对照 Qwen3-Omni 为 3.52%。它的 UTMOSv2 为 3.47，低于 NemotronLabs-VoiceChat 的 3.73，在所列模型中排第二。Long-TTS-Eval 中文错误率为 6.70%，小幅优于 MiniCPM-o 4.5 的 6.97%；英文错误率为 5.33%，明显低于同一模型的 12.99%。长时说话人一致性按前 320 秒比较，本文的 ECAPA 余弦相似度为 0.896，最强对照 MiniCPM-o 4.5 为 0.843；截取同一时长是因为 MiniCPM-o 4.5 会生成超出目标文本的内容，而 Qwen3.5-Omni-Plus 会过早结束。四个回复长度组中，本文均未出现块边界断播或停顿超过 1 s 的样本；更差网络和长时间运行需要另测。

下面保留六类语音指令遵循的全部可比模型。成功率以百分比计且越高越好；Streaming 列记录原文给出的流式支持状态，属于条件而非评分。

| Model | Streaming | Pitch | Speaking Rate | Loudness | Emotion | Nonverbal | Dialect |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Closed-source Models |  |  |  |  |  |  |  |
| GPT-Realtime-2 | Unknown | 98.00% | 97.33% | 99.33% | 99.71% | 77.64% | 28.20% |
| Qwen3.5-Omni-Plus | Unknown | 100.00% | 93.33% | 98.00% | 98.00% | 56.00% | 18.42% |
| Open-source Models |  |  |  |  |  |  |  |
| MiniCPM-o 4.5 | No | 98.67% | 96.67% | 96.67% | 95.71% | 33.82% | 27.70% |
| Qwen3-Omni | No | 80.00% | 58.67% | 67.33% | 89.14% | 28.18% | 19.60% |
| LLaDA3.0-Live (Ours) | Yes | 100.00% | 100.00% | 99.33% | 100.00% | 83.82% | 58.40% |

在保留行中，本文的 Pitch 与 Speaking Rate 均为 100.00%，Pitch 与 Qwen3.5-Omni-Plus 并列，Speaking Rate 高于其余所列模型；Loudness 为 99.33%，与 GPT-Realtime-2 的 99.33% 并列；Emotion 为 100.00%，高于 GPT-Realtime-2 的 99.71%；Nonverbal 为 83.82%，高于 GPT-Realtime-2 的 77.64%；Dialect 为 58.40%，高于 GPT-Realtime-2 的 28.20%，相差 30.20 个百分点，同时是本文六项中最低。这里是模型裁判口径；MiniCPM-o 4.5 与 Qwen3-Omni 为非流式，GPT-Realtime-2 与 Qwen3.5-Omni-Plus 的流式状态为未知，跨行比较需结合条件差异。各列分母是对应属性的指令样本，具体样本数原文未列出；400 例鲁棒性集服务于质量测试。

#### 对话动态、推理吞吐与交互延迟

在对话动态基准上，本文平均分为 0.943，在所列开源系统中居首，也是唯一一项开源系统中四项均不低于 0.90 的模型；其 Pause Handling 为 0.92、Turn Taking 为 0.97、User Interruption Handling 为 0.91、Backchannel Handling 为 0.97。全系统中仍有更高项：AmphionLive 9B 的 Turn Taking 为 0.98，高于本文的 0.97；PersonaPlex 的用户插话处理为 0.94，也高于本文的 0.91；闭源 GPT-Live 的平均分 0.973 更高。表中的 Average 是原文汇总列，统计口径未说明，解读时沿用原文汇总值。

推理吞吐测试统一关闭 SGLang，共测量每种配置 360 个请求；所有模型在同一台装有 4 张 NVIDIA H20-3e GPU 的服务器上运行，8 个基线各独占 1 张 GPU，单进程，批大小和请求并发均为 1。吞吐由生成文本词元总数除以请求总时长得到。

![原论文 Figure 4：Inference speed for spoken question answering.](/audio-research-portal/images/papers/2612.44721/figure-4-4807d26e51555c05.png)

*论文图 4：口头问答推理速度：第 95 百分位首文本词元时延与每秒文本词元吞吐，时延轴在 250 至 3,450 ms 间断开（原论文 Figure 4）。*

在面板 (a) 中，首文本词元时延的横轴在 250 至 3,450 ms 间断开，数值越低越好；本文不启用 CUDA Graph 时第 95 百分位为 54.97 ms，启用后为 57.52 ms。面板 (b) 中吞吐越高越好；本文由 129.34 文本词元/秒升到 426.33 文本词元/秒，为自身的 3.30 倍，也是所列最强基线 Step-Audio2-mini 的 81.76 文本词元/秒的 5.21 倍。后者启用前对应的第 95 百分位时延为 85.55 ms，本文启用 CUDA Graph 后为 57.52 ms。该结论对应单请求和统一关闭 SGLang 的设置，多用户并发需要另行测量。

交互延迟区分三个区间：用户轮次结束到助手开始回应、用户开始插话到助手停说、用户插话结束到助手再次开口。Full-Duplex-Bench v1.0 衡量第一段，v1.5 分别衡量后两段；对托管服务，原文测得的时延不含网络往返时间。

![原论文 Figure 6：Interaction latency on Full-Duplex-Bench in seconds.](/audio-research-portal/images/papers/2612.44721/figure-6-7c0d55eada8393e6.png)

*论文图 6：全双工基准的三项交互延迟：轮次响应、被打断后的停说与再次回复（原论文 Figure 6）。*

面板 (a) 的轮次响应中，本文为 0.73 s，较 AmphionLive 9B 的 1.00 s 短 0.27 s。面板 (b) 的停说时延中，本文为 0.60 s，Qwen-Audio-3.1-Realtime 的 0.41 s 更快；面板 (c) 的打断后再回复中，本文为 0.99 s，较 AmphionLive 9B 的 1.22 s 短 0.23 s。所列系统中只有本文三项均低于 1 s；其中停说与再回复的 0.60 s、0.99 s 对应摘要中的 600 ms 中断与 990 ms 恢复。

#### 理解、识别与委派中的领先和短板

通用能力呈现明显分化。本文在所列全部模型的 MMAU 上得到 78.90，分数最高；BBA 为 98.10，比最强双工对照 Realtime-Venus-Audio 的 67.10 高 31.00 分，低于非双工 Ming3.0-Audio-Tiny 的 99.20；MuChoMusic 为 57.58，低于 Ming3.0-Audio-Tiny 的 58.59。音频理解的各项强弱并不一致：MMAU-Pro 为 57.77，低于 Realtime-Venus-Audio 的 63.20；MMAR 为 64.60，也低于后者的 65.60。文本任务上，数学和编程相对双工模型较强，例如 AIME-25 为 33.33、KorBench 为 51.60、BIRD-SQL 为 36.64、CruxEval 为 67.12；MMLU-Pro 为 50.00，低于 MiniCPM-o 4.5 的 59.41，知识面是紧凑激活参数骨干的短板。

识别结果同样呈现分工。英语六个测试集上，本文在双工模型中均为最低错误率，例如 LibriSpeech clean 的 WER 为 1.55%，低于 NemotronLabs-VoiceChat 的 3.63%。中文方面，本文在 AISHELL-2 两个测试集和 WenetSpeech 两个测试集的双工模型中领先，WenetSpeech meeting 的 CER 为 5.95%；CommonVoice-15 中文 CER 为 8.64%，高于 Realtime-Venus-Audio 的 6.16%。内部方言 15 个子集中，本文在双工模型里 10 个最低；天津话 CER 为 36.20%，高于 Realtime-Venus-Audio 的 21.58%。

任务委派也有交换。Full-Duplex-Bench v3 要求每次调用都选对且提供正确参数，整条请求才计入通过；本文在 3 种后端下 Pass@1 均为 53.0%，比开源对照 AmphionLive 9B 的 52.0% 高 1.0 个百分点，低于 GPT-Realtime 的 60.0%。本文的工具选择 F1 为 92.6% 至 93.8%，高于 GPT-Realtime 的 87.6%；参数准确率最高的后端也只有 60.5%，低于 GPT-Realtime 的 68.0%，响应质量项为 49.0% 对 79.2%。在半双工的 τ-Voice 上，本文总体 pass@1 为 18.6%，低于开源对照 AmphionLive 9B 的 23.4%；电信域以 27.6% 对 18.4% 领先，航空域为 31.3% 对 40.0%，零售域仅 5.4% 对 21.1%。

### 自推测变体的增益混合了额外预训练与解码策略

消融比较两个变体：自回归变体从长上下文预训练 S2 的检查点直接做后训练，推理时使用标准自回归；自推测变体在相同后训练之前多经过 S3，即联合优化自回归与块扩散目标，推理时启用自推测解码。两者使用完全相同的后训练数据和流程，因此观察到的差异共同来自 S3 预训练与在线解码策略，论文未给出将二者拆开的对照。

下图把任务分数、识别错误率和每次前向生成词元数并列展示；各面板的指标方向由标题箭头给出，报告未包含误差条、置信区间或样本方差。

![原论文 Figure 7：Autoregressive (AR) and self-speculative (Self-spec) variants of LLaDA3.0-Live.](/audio-research-portal/images/papers/2612.44721/figure-7-61fbf81953ccd084.png)

*论文图 7：自回归与自推测变体的任务分数、识别错误率及每次前向词元数对照（原论文 Figure 7）。*

面板 (a) 分数越高越好：自推测变体把通用音频理解分从 69.22 提到 73.61，把对话动态分数由 91.40 提到 94.30，把全双工委派通过率从 50.00% 提到 53.00%，文本任务分数由 56.95% 变为 56.86%，略有下降。面板 (b) 错误率越低越好：中文 CER 从 4.20% 升至 4.32%，提高 0.12 个百分点，属于退步；英语 WER 从 5.21% 降到 5.14%，中文方言 CER 从 20.40% 降到 19.18%，这两项改善。面板 (c) 的每次前向词元数由 1.00 升至 2.63。报告未给出置信区间；文本任务的 0.09 个百分点差异和中文 CER 的 0.12 个百分点变化是否统计显著，尚需检验。

每次前向平均生成 2.63 个词元，意味着相同长度输出时顺序前向次数约减少 62%；TPF 衡量每次前向接受多少词元，块扩散草拟与自回归核验的单次前向耗时可能不同，62% 描述顺序前向次数压缩，端到端时延和吞吐还需另看。前面的单请求吞吐测试采用独立条件，CUDA Graph 优化也会改变吞吐；该消融与吞吐实验分别解读。

### 能力边界、评测条件与复现接口

#### 模型能力与交互假设

论文明确承认，较紧凑的语言骨干可能限制复杂推理与长周期任务；当前系统虽能持续听音并配合外部图形界面代理执行任务，屏幕视觉与语音尚未放进同一个实时感知器。图形界面的动作修正仍需等待语音模型发出新的委派，用户改口后由视觉模型直接即时接管的路径留给了后续 LLaDA-Dive。对多步界面操作或长链推理，本文的强项集中在低时延语音衔接，全模态自主规划仍在发展。

现有证据也界定了若干适用边界。自然度用 UTMOSv2 自动代理，人工听测是另一评价维度；指令遵循由验证准确率为 91.39% 的模型裁判给出，完备人评仍需另行开展；多数主结果没有报告置信区间或方差。托管服务的交互时延排除了网络往返，端到端部署还需计入这部分和播放设备缓冲。推理吞吐是在单进程、单并发、批大小 1 且关闭 SGLang 的受控条件下测得，多租户生产服务需要另行测量。流式稳定判据覆盖块边界断播与停顿超过 1 s，网络抖动更严重或设备时钟漂移时需要补充测试。

#### 复现前还需确认的接口与资源

多项复现接口原文没有给出：滤波器组特征维度与窗移、两层投影器的隐藏维度、语言骨干输入宽度、文本词表与 16 个码本的码本大小、语音结束或 400 ms 分块不足时的补齐方式、强化学习奖励权重，以及训练优化器、学习率、批大小、温度和权重衰减。不同阶段的冻结范围只在思考模块 S0 明确为仅训练投影器；发声模块各层及最终系统联合时哪些参数更新，应以作者说明为准。

公开状态需要分层判断。论文把 LLaDA3.0-Live 称为开源模型，并列出 GitHub 与 Hugging Face 地址；所给资源把两处链接记为第三方且本次可达。这些记录证明链接存在并可达，代码覆盖范围、权重是否完整可下载、说明文档是否覆盖训练与推理，以及系统能否一步运行，仍需逐项核实。部署还依赖原文提到的 SGLang 流式会话及可选的 SGLang-Omni 进程内推理，自推测解码又涉及 CUDA Graph 条件和底层硬件，这些环节应分别验证。工程选型上，7.9B 总参数仅激活 1.3B 与流式网关有利于控制单请求延迟；与此同时，知识面、部分方言识别、参数抽取和半双工任务完成率仍有明显缺口，选型时需按目标场景评估交互速度与任务能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道，客户端按 400 ms 分块；AuT 经滤波器组特征与二维卷积 8 倍下采样到 12.5 Hz（每 80 ms 一个表征），每块向思考模块送入 5 个音频嵌入并缓存至多 8 个先前块。输出语音为 24 kHz、80 ms 帧；Talker 在 12.5 Hz 使用 16 个码本，合成开始后约 10 ms 输出首个音频帧，默认最多领先播放 ≤400 ms；码率、特征维度、词表与码本大小、实时因子数值原文未披露。
- **训练与评测数据**：思考模块预训练 S0 约 10B 词元识别数据，S1 约 450B（300B 文本、150B 音频），S2 约 100B 长上下文，S3 约 100B 且音频文本与纯文本各半；随后进行通用监督微调、全双工与委派监督微调及强化学习，样本量未披露。发声模块 S0 约 5,000,000 小时中英语音，S1 约 11,000 小时，S2 约 100 小时目标说话人语音。
- **算力与训练耗时**：原文未披露训练所用 GPU 或 TPU 型号、数量、训练步数与总耗时，只说明采用 VeOmni 与 ASystem 分布式框架。推理速度评测在装有 4 张 NVIDIA H20-3e GPU 的同一服务器完成，8 个基线各独占 1 张 GPU，单进程且批大小与并发数均为 1，吞吐对比统一不使用 SGLang。
- **核心超参数与配置**：思考模块为 7.9B 总参数、1.3B 激活参数、24 层，线性 KDA 与门控 MLA 按 3:1 交替，每层有 128 个路由专家与 1 个共享专家，每个词元启用 8 个路由专家；最大序列长由 8,192 延至 32,768，扩散块大小 B=8，总目标为自回归损失加 0.3 倍块扩散损失。发声模块为 28 层、16 码本、12.5 Hz，并以 4 个共享层加 15 个专属层预测其余码本。优化器、学习率、批大小、温度与权重衰减原文未披露。
- **推理速度与部署开销**：每次 400 ms 音频块在可发声状态下至多输出 5 个可朗读文本词元，语音输出默认领先播放 ≤400 ms。自推测解码平均每次前向生成 2.63 个词元，顺序前向次数约减少 62%，但未给整体时延的隔离值。口头问答测试在单并发、不使用 SGLang 时，第 95 百分位首文本词元时延在不启用与启用 CUDA Graph 下分别为 54.97 ms 和 57.52 ms，吞吐分别为 129.34 与 426.33 文本词元/秒；显存原文未披露。
- **开源产物与协议状态**：论文称 LLaDA3.0-Live 为开源模型并列出 GitHub 与 Hugging Face 地址；所给资源将两处链接记为第三方且本次可达，但不能据此确认由作者直接提供、权重是否可下载或系统能否直接运行。代码、权重、说明文档与数据各自覆盖范围原文未逐项说明，链接可达不等同于完整复现。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.44721v2)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在统一因果时间线上整合流式编码器、MoE Thinker、流式 Talker 与异步委托，并给出 BiKDA 和共享骨干自推测机制。

- 核心优势：多项胜出结果可核对，如 Seed-TTS-Eval CER/WER 为 1.10%/1.56%，优于 GPT-Realtime-2，且英文 6 个 ASR 测试集在双工组最低。

- 核心优势：在 NVIDIA H20-3e 上实测 CUDA Graph 将吞吐由 129.34 提至 426.33 TPS，并报告自推测 TPF 为 2.63、串行前向约减少 62%。

- 主要短板：关键子集并非全胜：MMLU-Pro 50.00 低于同配置 55.47 和 MiniCPM-o 4.5 的 59.41，CommonVoice-15 中文 8.64% 高于 6.16%，天津话 36.20% 高于 21.58%，FDB v3 Pass@1 53.0% 低于 GPT-Realtime 60.0% 和 Gemini 54.0% 且响应质量仅 49.0%。

- 主要短板：自推测消融同时改变 S3 预训练与解码策略，只能视为联合效果，尚不能单独归因于块扩散训练或自推测解码。

- 主要短板：语音自然度主要由 UTMOSv2 代理指标支撑、可控性由模型评委判定，缺直接人工 MOS、听测人数、样本量与置信区间。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
