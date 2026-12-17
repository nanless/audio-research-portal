---
title: "Small Enough for One Core: Multilingual Streaming TTS with 4.6M Parameters"
date: 2026-12-16
draft: false
tags: [文本到语音, 语音克隆, 神经声码器, 流式处理, 多语言]
categories: [论文速递]
description: "针对单核设备需同时支持多语言、多声音与逐词流式的需求，本文以无神经上采样的前馈变换器加源滤波声码器实现 4.6 M 参数八语模型，在 123.2 小时自由许可录音上以 2.37% 平均词错误率与 16 至 69 倍实时速度达到小系统最优并支持跨语言朗读与零样本克隆，代价是克隆相似度仅为大系统的约七成且跨语言一致需 1.2 个点的词错误。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24460"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单核上 4.6 M 参数的八语种流式语音合成"
paper_digest_original_title: "Small Enough for One Core: Multilingual Streaming TTS with 4.6M Parameters"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24460v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24460v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24460v1.pdf"
paper_digest_version_manifest_sha256: "6b860010e2a635ffe2ca8c3d8d8b4fbca5de4dbb0858af3bfe969ba3d7d71140"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"method","id":"method.neural-vocoder","label":"神经声码器"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "神经声码器"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对单核设备需同时支持多语言、多声音与逐词流式的需求，本文以无神经上采样的前馈变换器加源滤波声码器实现 4.6 M 参数八语模型，在 123.2 小时自由许可录音上以 2.37% 平均词错误率与 16 至 69 倍实时速度达到小系统最优并支持跨语言朗读与零样本克隆，代价是克隆相似度仅为大系统的约七成且跨语言一致需 1.2 个点的词错误。"
paper_digest_reader_sections: [{"heading":"多语言多声音与单核短延迟为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"前馈变换器加源滤波声码器的全景与参数分布","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三词块流式与声音语言条件的注入位置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"端到端损失、统计匹配与跨语言拉回的训练边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同句同识别器下的可懂度、速度与跨语言代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"克隆运行点、微调增益与机械感修复的隔离证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"度量、数据与部署边界及复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Belgrade, Faculty of Organizational Sciences"],"name":"Andrija Petrović"},{"affiliations":["University of Belgrade, Faculty of Organizational Sciences"],"name":"Boris Delibašić"},{"affiliations":["University of Belgrade, Faculty of Organizational Sciences","Factory Group, Belgrade"],"name":"Miloš Milićević"},{"affiliations":["University of Belgrade, Faculty of Mathematics","Factory Group, Belgrade"],"name":"Vasilije Todorović"}]
paper_digest_abstract_sha256: "a76619309e0aa2235b59fe644a1c793fd3f03a65d8445ace4bcba07a4b3ae36f"
paper_digest_sidecars: {"citation.bib":{"sha256":"0fbf56ef902d6e6e72fecde98686a6a918fcb1469ea7b4cbab9e69febea6c73e","url":"/audio-research-portal/client/papers/2026-12-16/2612-24460/citation.bib"},"citation.json":{"sha256":"a7e309127e9faf17259d713f7b221c4fcdfe247ccde0c84339248c4667e502e9","url":"/audio-research-portal/client/papers/2026-12-16/2612-24460/citation.json"},"citation.ris":{"sha256":"7eb62ba3658ed5dbea4945502e8e7b99009f7b37d1f8ae384b4f2e46236e1b52","url":"/audio-research-portal/client/papers/2026-12-16/2612-24460/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"abb7eee0fa38a7c19512f7e7a67e2d82cfb72ffc750a473c9f9c02b0cffa52a2","url":"/audio-research-portal/client/papers/2026-12-16/2612-24460/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "29d9ac3662ad9e69d36fff52d6e52b65f99b6fbc2851276b15bdbdfd38bd43ba"
paper_digest_api_reader_plan_sha256: "d03987a43aa4811337c03bee358ca7c711f2683540efafd7de395e3ba83632fe"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1a8e6c41b6d1eb648122124ecae47d5d77b6e95c9cc835ce4808712f2870eb77"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2e47ba43bf073f5098ce50851f5c705d7c35845ce1839298eb7562a37918f2f3"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1736e48a283d31b28f202c36aa9714a4ab3fc4b6bc0f0b8ad49e45d9a7c20212"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单核上 4.6 M 参数的八语种流式语音合成

> 英文题目：*[Small Enough for One Core: Multilingual Streaming TTS with 4.6M Parameters](https://arxiv.org/abs/2612.24460v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [神经声码器](/audio-research-portal/papers/?concept=method.neural-vocoder)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.6/10 | 技术严谨 7.4/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 8.5/10 | 工程/实践 8.0/10


## 👥 作者与机构

- Andrija Petrović：University of Belgrade, Faculty of Organizational Sciences
- Boris Delibašić：University of Belgrade, Faculty of Organizational Sciences
- Miloš Milićević：University of Belgrade, Faculty of Organizational Sciences；Factory Group, Belgrade
- Vasilije Todorović：University of Belgrade, Faculty of Mathematics；Factory Group, Belgrade

## 📌 核心摘要

**问题与瓶颈：** 文本到语音的输入是多语言文本，输出是 24 kHz 采样语音，产品要求在 CPU 单核上从逐词到达的文本开始实时发声并保持多语言多音色可扩展。现有大系统以数百 M 参数实现多语言零样本克隆但依赖 GPU，小系统以数 M 参数实现 CPU 推理却每种语言独立成模且音色固定并需要整句输入。同一组权重需同时容纳 8 种语言发音与 88 名朗读者音色且无任何跨语言平行数据，整句注意力在流式输入下输出不一致，而无神经上采样的源-滤波器声码器只能依赖慢变包络参数，回归平均导致低音色发闷发机械。

**核心思路与方法架构：** 本文保留前馈 Transformer 预测可微源-滤波器合成器控制的链路，增量在于条件解耦、分块因果与包络统计匹配。注意力与卷积仅见当前 3 词块及过去，音频滞后音素 3 帧以取得下一帧基频与半个合成窗，训练以每句随机概率决定每词首是否开启新块，该概率在 0.15 至 0.8 间抽取以覆盖约 1 至 7 词块，推理可用任意切分。训练从随机权重端到端进行，时长来自强制对齐，声学栈输入中录制韵律占比前 3 000 步为 1 并在随后 7 000 步降至零，振荡器训练全程跟随录制基频。音色与语言以 voice 表行加 language 表行融合，克隆时以说话人嵌入投影替代 voice 行。跨语言拉回阶段以内造的异语合成作无波形监督，以两个不同架构冻结说话人网络作裁判计算 1 减余弦相似度，并以音素识别器分布散度与 10 频带长时谱漂移不超过 2 dB 护住发音。

**关键实验与核心代价：** 在每种语言 100 句公共句上，8 种语言均值词错误率（WER ↓）为 2.4 %（95 % 区间 1.9-2.8）。在 7 种共有语言上比 Piper 平均低 0.9 个百分点（0.4-1.4），在 6 种共有语言上比 MMS-TTS 平均低 6.7 个百分点（5.7-7.7；去阿拉伯语后为 4.4，阿拉伯语测试文本无元音符号），在英语上与 Kokoro 无差异，这些系统大 3 至 18 倍且前两者每种语言独立成模。CPU 单核上本文以 16-69 倍实时合成并在 13-32 ms 内给出首音频，阿拉伯语约 80 ms，而小基线需整句 150 ms 至 2.1 s。流式拼接与整句合成差异在信号以下 59 dB，无流式限制模型词错误率与说话人相似度相同而预测自然度高 0.19。88 名 voice 读另 7 语平均多 0.4 个百分点词错误率（0.2-0.6），与 voice 语音量无关。零样本克隆 capped WER 为 2.5 %，低于 XTTS-v2 在其 7 语上的 3.8 % 与 OmniVoice 的 8.3 %，速度为单核 12-53 倍实时，但相似度英语 0.38、他语 0.24，明显低于 XTTS-v2 的 0.57 与 0.47 及 OmniVoice 的 0.59 与 0.55。拉回将他语相似度提至 0.40，与英语相同，与他者间隔从 0.13 增至 0.21，代价为 1.2 个百分点词错误率，单网络作裁判增益仅 0.015。1 分钟语音 4 分钟单卡微调在英语上再高 0.10，而在未录制 7 语上单样本拉回模型仍更相似。包络修复前后词错误率相同，相似度移动 0.02， learned 自然度预测器上升 0.23。

**适用边界与深读导览：** 结论成立于短日常句、同一 Whisper 与同一说话人验证网络打分及服务器 CPU 实测，训练为 123 小时免费许可录音，一次 60 000 步约 3.4 小时单卡可复现词错误率与相似度，不覆盖长篇朗读、数字缩写、手机浏览器与端侧功耗，微调仅在 GPU 上验证。FLEURS-R 8 kHz 以上频带为修复模型生成，voice 标签为自聚类，跨语言口音未测量，克隆依赖约 95 M 外部说话人网络且不计入参数。深读可沿同句追踪分块与整句何时分叉，对照双裁判与单裁判增益及包络展宽与脉冲形状两条损失的人耳分野，理解小模型以统计匹配补偿回归平均的得失。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/andrijaster/small_tts> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://github.com/rhasspy/piper> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/OHF-Voice/piper1-gpl> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/n4ze3m/tiny-voca> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/n4ze3m/tiny-voca> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/espeak-ng/espeak-ng> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/rhasspy/gruut> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/daremc86/serbian_common_voice> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pemistahl/lingua-py> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多语言多声音与单核短延迟为何难以兼得

语音合成常作为以语言模型结尾的流程最后一步，文字逐词到达，听者在等待，语音需要在句子写完之前开始。在手机、浏览器、小设备或每个处理器核心同时承载多路会话的服务器上，模型大小决定能否装下、单核是否足够以及一台机器能同时服务多少路流，尺寸本身即是功能属性。单核算力有限时，大模型无法随路扩展，只有小模型才能保证首段音频及时发出。

设定能力的系统规模很大，多语言克隆声音的系统有 467 M 与 813 M 参数，均需在图形卡上运行。另一端 1 至 20 M 参数的系统可在处理器上运行，但一个模型只支持一种语言与固定声音集合，且需要完整句子输入。需要多语言、多声音、新声音与短延迟的用户只能求助大系统，而塞尔维亚语在比较的小系统中甚至没有可用声音。

本文的工程目标是单个文件小于 20 MB 的单一语音模型，覆盖塞尔维亚语、英语、法语、普通话、德语、西班牙语、俄语与阿拉伯语共 8 种语言与 88 个声音，允许从数秒或数分钟语音加入新声音，接受逐词文本，首段音频在句子完成前发出且与整句音频一致，仅用可自由再发行的 123.2 小时录音训练，单次 3.4 小时复现词错误率与说话人相似度。

同一套权重需同时容纳 8 种语言发音与 88 人音色，多数人不足半小时语音且无人用两种语言录音，数据从未展示声音跨越语言边界。看到整句的注意力在只给前几个词时会给出不同结果，听到的音频随文本到达方式变化。无神经上采样网络的声码器不能自己补充细节，每帧仅靠数百个数预测的谱包络，回归平均使低沉男声听感机械，而词错误率与相似度对此几乎无反应。

为此模型以三处设计承接需求。发音条件写成声音表一行与语言表一行之和，表格声音在音素层与帧层两处进入，语言只在音素层进入，克隆时以说话人嵌入投影代替表格行，使未见过的跨语组合无需新增权重。注意力与卷积只见当前三词分块与过去，训练时块边界随机抽取，推理时按三词切分，流式拼接与整句合成仅差 59 dB 以下残差。声码器以预测基频驱动的脉冲串供给周期性，网络只预测缓慢变化的双倒谱包络，另以基频摆动幅度与包络时域展度等统计量损失约束平均化倾向。

### 前馈变换器加源滤波声码器的全景与参数分布

下图给出 4.6 M 参数模型的全貌，蓝色为音素速率，橙色为帧速率，绿色为源滤波声码器，虚线承载声音条件，理解分支汇合有助于跟踪 1 秒音频的张量流。

![原论文 Figure 2：The model (4.6 M parameters). Blue: phoneme rate.](/audio-research-portal/images/papers/2612.24460/figure-2-eb8629149a9ad33b.png)

*论文图 2：前馈变换器与源滤波声码器相连的双速率架构及声音条件的三路注入（原论文 Figure 2）。*

编码器读入音素与重音，时长预测器重复音素到帧，韵律栈输出每帧对数基频、浊音与能量，声学栈输出倒谱包络驱动声码器。预测基频驱动脉冲串振荡器，白噪声经另一滤波器，两路相加得到 24 kHz 波形。表格声音在音素层与帧层两处进入，克隆变体的第三路进入声学栈，3 路均为说话人嵌入的独立投影。

按名核对，音素与重音及语言嵌入 33,024 参数，编码器 4 块 1,588,864 参数，时长预测器 123,906 参数，韵律栈 2 块及帧位置 796,739 参数，声学栈 5 块 1,985,984 参数，声码器 49,022 参数，声音表格 33,792 参数，共 4,611,331 参数。克隆模型表格增一行并以 372,816 参数投影替换，共 4,984,531 参数，不计约 95 M 参数的说话人验证网络，该网络每声音仅算一次 512 维嵌入。

信号规格为采样率 24 kHz，帧长 256 个采样点对应 10.7 ms，谐波支短时傅里叶窗 512 步长 128，噪声支窗 256 步长 64。谐波滤波器以 200 个因果加 16 个反因果复倒谱系数表示，噪声包络以 32 系数表示，80 系数在男声嗡嗡作响而 200 系数才如录音，400 系数增益至多 0.05 故取 200。注意力均为 4 头旋转位置，通道 192，前馈 640，卷积核宽 7。

8 种语言各有转写器共享 151 个符号，其中 134 个音素、12 个标点与 5 个特殊符号，13 种重音等级承载英语重读、普通话声调与塞尔维亚语长短重音。条件为声音表格行与语言表格行之和，语言只在音素层进入。以 1 秒为例，24,000 个采样点对应约 93 至 94 帧，音素表示按预测时长重复到帧率并加入帧内位置，韵律三量与声学包络逐帧生成，音频比音素滞后 3 帧因需下一帧基频与半个合成窗。

### 三词块流式与声音语言条件的注入位置

流式要求每个三词块只见自身与过去，训练与使用采用同一限制，理解该限制才能明白为何拼接音频与整句音频一致，以及首音频为何不含等词等待。

![原论文 Figure 3：Streaming. A chunk of three words is computed from itself (solid arrows) and from what earlier…](/audio-research-portal/images/papers/2612.24460/figure-3-fb3730db969f5650.png)

*论文图 3：三词块只见自身与过去的流式拼接示意及与整句同边界的一致关系（原论文 Figure 3）。*

示例句按三词切块，实线箭头表示块内计算，虚线表示先前块留下的状态，块 2 与块 3 不等待后续词。相同块边界下拼接音频与整句音频仅差浮点运算顺序累积的残差，2 例分别为低于信号 77.5 dB 与 59.5 dB，时长完全相同且使用同一噪声。多线程数不同已能引入低于信号 83 至 87 dB 差异，缺上下文的块则差异大得多，故模型可在语言模型边写边说。

训练时每句词边界以 0.15 至 0.8 之间为该句抽取的概率随机开新块，使模型见过约一词至七词的块，四个头旋转位置、自注意力与核宽 7 的深度卷积及前馈均只处理自身块与过去。推理固定三词一块，同一权重兼顾流式与整句，首音频等待的是首块三词，语言模型每秒写 10 词时约 0.3 s 集齐，该等待不计入 13 至 32 ms 的计算耗时，阿拉伯语因变音符号模型约 80 ms。

单核上德语男声与英语女声速度分别为 55 与 64 倍实时等，法语约 28 至 30 倍实时、阿拉伯语约 16 至 18 倍实时较慢，归因于词典查询与变音符号模型而非网络，网络各语言相同。混合八语单进程 39.3 倍实时，四进程 142.7 倍，十六进程 383.5 倍达线性约 61%，中位首音频 22 至 39 ms，95 百分位 21 至 50 ms 而阿拉伯语 135 至 146 ms，进程内存 1.2 至 1.4 GB，纯塞尔维亚语 0.8 GB，纯英语 0.6 GB，模型文件 18,512,136 字节。

### 端到端损失、统计匹配与跨语言拉回的训练边界

模型从随机权重端到端训练，时长来自强制对齐，声学栈输入在最初 3,000 步全部采用录制韵律，随后 7,000 步内线性降至零，振荡器在训练全程跟随录制基频，因为波形目标要求周期与录音一致。损失包括时长对数平方误差与有无停顿二元交叉熵，基频与能量采用 L1 而浊音采用交叉熵，声学栈输出后辅助线性层预测梅尔谱并在训练后丢弃，多分辨率谱与梅尔波形损失共同约束波形，各权重分别为时长 1、停顿 1、基频 2、浊音 1、能量 1、辅助梅尔 2、多分辨率谱 2、梅尔 10，时长与韵律分工使音素时长与帧级韵律分别受控。

#### 对抗训练的执行过程

训练至 8,000 步起经 3,000 步淡入最小二乘对抗与特征匹配损失，含有周期 2、3、5、7 与 11 的五个周期判别器与窗长 512、1,024 与 2,048 的三个谱判别器，每步取 2 段 8,192 采样点，判别器共 2,675,312 参数仅用于训练。优化器为 AdamW，\(\beta\) 取 \(0.8\) 与 \(0.99\)，权重衰减 0.01 而判别器除外，每批 9,000 帧至多 32 句，梯度裁剪范数 10，学习率 \(3\times10^{-4}\) 经 1,000 步预热后以 300,000 步半衰期连续衰减，单张图形卡 60,000 步约 3.4 小时。对抗项每步重缩放使波形处梯度范数为重建损失的 0.7 倍，固定权重会使其不足 1% 而失效，重缩放保证判别信号持续参与。

#### 统计匹配与跨语言拉回

小回归平均使曲线偏平偏滑，附加三项整句级统计匹配损失。基频运动损失比较浊音帧 25 帧滑动平均对数基频的标准差，包络扩展损失对 0.27 至 3.3 ms、7.5 kHz 以下每倒谱系数求浊音帧标准差并惩罚对数差均值，脉冲形状损失在四个频带比较 30 ms 窗内 1 ms 包络均值之标准差比即周期内尖锐度。三者均在生成波形或预测基频上计算，无需额外网络，帧差项权重为零因会压平旋律，扩展与形状损失分别约束共振峰运动深度与周期尖锐度。

克隆数据仅有英语录音，10,000 步拉回阶段在训练内造出缺失样本。取他语言表格声音句，以其录制时长与随机克隆说话人嵌入二次合成，无波形可比故由冻结网络评判。两个结构不同的说话人网络各以 0.3 倍重建损失梯度将输出嵌入拉向该说话人录音均值，内容以音素识别器帧级分布散度约束，长期谱十频带相对均值能量漂移不得超过 2 dB，内容权重 2、谱权重 1，克隆人重建片段同法拉回。单网络作判据时自评从 0.72 升至 0.93 而独立评估在他语仅增 0.015，证明学会迎合单一判据，双网络才保留 0.165 增益并控制发音代价。

### 同句同识别器下的可懂度、速度与跨语言代价

评测协议与公平性先行。可懂度以 Whisper large-v3 给定语言转写，统一小写、无标点、塞语西里尔转拉丁、阿语去元音并归一、繁转简，报告汇合词错误率即错误总数除以参考词总数，普通话为字错误率。系统比较另给封顶率即每句错误率在 1 处截断后平均，两者为不同平均，前者按样本合并，后者先逐句再宏平均，故封顶率可高于汇合率。区间为 5,000 次重采样句或说话人的 95% 百分位自助区间，差值同句同采样配对，单语言区间未做多重校正。相似度以在 VoxCeleb 上训练而训练未用的 ResNet 嵌入余弦表示，目标因实验而异仅实验内可比，自然度以 UTMOS 强学习器在 1 至 5 分预测，英语听感训练未校准他语言只看配对差，速度在 Xeon Platinum 8480C 单核逐词计时，整句系统计整句，未测手机与浏览器。

#### 速度与首音频的跨系统对比

下图左右两子图分别展示对数横轴上的速度倍数与首音频计算耗时，蓝色为单核运行的本文两模型，灰色为三小系统与图形卡上两大克隆系统，横条跨度为语言间范围，右子图克隆与他系统为整句耗时而固定声音模型为首音频耗时。归一化与截断的设置都是为了让不同语言的转写错误可以合并比较，而转写偶发的整句重复会显著抬高汇合率，封顶率正好限制这种极端句的影响。

![原论文 Figure 1：Speed and computation time to the first audio of our two models and of the systems we compare with…](/audio-research-portal/images/papers/2612.24460/figure-1-0f725a73e6c9ed8e.png)

*论文图 1：单核与图形卡上速度倍数与首音频计算耗时的跨系统对数对比（原论文 Figure 1）。*

左子图速度轴上本文 4.6 M 模型蓝色横条标 16 至 69，克隆 5.0 M 标 12.5 至 53.2，均在最右。Piper 灰条 1.1 至 12.7，MMS-TTS 两点 2 至 2.1，Kokoro 两点 1.16 至 1.3，XTTS-v2 方块 4.8 至 6.4，OmniVoice 方块 3.5 至 4.8。右子图首音频轴上本文 13 至 80，克隆 40 至 183，Piper 151 至 1702，MMS-TTS 1002 至 1975，Kokoro 2076 至 2240，XTTS-v2 400 至 590，OmniVoice 560 至 615。极值条件为单核对图形卡、流首音频对整句，硬件类别不同不可视为同条件快慢，阿拉伯语因变音符号模型在两模型中均为最慢一端。

#### 可懂度与跨语言的配对差异

母语声音 100 句均值 2.37% 区间 1.92% 至 2.84%，西班牙语最低 0.8%，阿拉伯语最高 5.1%，单语言区间宽约正负 1 至 2 个点。配对句上 Piper 七语平均高 0.92 个点区间 0.43 至 1.43，可靠差异在西班牙语加 1.2、普通话加 2.0、阿拉伯语加 2.1，同数据德法分别加 0.8 与 0.1 且区间含零。MMS-TTS 六语平均高 6.73 个点区间 5.74 至 7.73，去阿语后 4.38 个点区间 3.50 至 5.31，阿语 23.5% 因无变音符号模型不可比。Kokoro 英语加 0.3 区间负 0.5 至 1.2 无差异，普通话封顶亦无差异，未开发 60 句上差异符号与大小保持。

任一声音读他语言，德男、英女与塞女三声音七语外代价平均 0.7 至 1.4 个点，仅阿语三者可靠加 2.3 至 4.6。88 声音各 30 句共 704 对中，外语声音词错误率 2.55% 对母语 2.18%，差 0.37 个点区间 0.17 至 0.58，可靠仅阿语加 1.8、普通话加 0.6、法语加 0.4，外语超 5% 仅 5 对最高 5.9%，阿语外语最高 12.7% 对阿语声音 6.1%。外语错误与语音量相关 0.01 无关，相似度自语言 0.61 降至他语言平均 0.48，降 0.13 区间 0.13 至 0.14，对不同朗读者 0.14，616 对中外语片段均更近本人，最近者命中 98.6% 对 71%，半小时以上 85% 至 99%，半小时以下 58% 其中十声音低于 20%。发音由多说话人共享学习而音色依赖本声音录音，这解释了可懂度与语音量无关而身份保持与语音量有关的分化。

### 克隆运行点、微调增益与机械感修复的隔离证据

零样本克隆仅以 7 至 13 秒英语参考的 512 维嵌入为声音依据，每 60 未见人各 8 语各 3 句共 1,440 句，比较在同句同采样配对下进行，下图对比拉回前后与两大系统的说话人相似度。嵌入由约 95 M 参数的说话人验证网络每声音计算一次，合成运行时只需该向量，网络本身不计入 5.0 M 参数。

![原论文 Figure 8：Zero-shot cloning: similarity of the generated speech to the reader in English and in the other…](/audio-research-portal/images/papers/2612.24460/figure-6-c40f98cac755385f.png)

*论文图 6：零样本克隆在英语、他语与他人上的说话人相似度及拉回前后的变化（原论文 Figure 8）。*

柱按蓝英语本人、橙他语本人与绿他人划分，虚线为同一人两段真实录音 0.775。朴素模型为 0.384、0.240 与 0.111，拉回后为 0.402、0.405 与 0.198，XTTS-v2 为 0.569、0.467 与 0.135，OmniVoice 为 0.591、0.552 与 0.139。拉回使他语与英语差从负 0.144 变为正 0.003 区间负 0.012 至 0.018，本人与他人边际从 0.129 增至 0.207，60 人中最近命中从 26% 升至 37%，大系统仍在 87% 至 100%。第二网络评测趋势一致，朴素在他语 0.223 对不同人 0.216，说明差距接近偶然水平，拉回后才拉开距离。

#### 发音代价与判据数量的隔离

发音代价为拉回比朴素高 1.17 个点区间 0.75 至 1.57，塞尔维亚语加 4.7 区间 2.6 至 6.8、阿语加 2.6 区间 0.7 至 4.6，法德各加 0.6 至 0.7 可靠，其余区间含零，去塞后 0.67 个点。比较为低错误低相似与高相似高错误的运行点之别，非等相似下可懂度。克隆语音 6 kHz 以上比 2 kHz 以下低 35.9 dB，录音为 25.9 dB，拉回后 37.1 dB 再暗约 1 dB，自然度降 0.06 区间 0.05 至 0.07。塞语新增错误多为单音按英语习惯发出，判据只见过英语录音，因而连带部分发音习惯被拉入。

单网络判据自评 0.72 升至 0.93 而独立网络在他语仅增 0.015 区间 0.007 至 0.023、英语减 0.008，自然度降 0.14，词错误升 0.55。加第二网络梯度 0.3 后独立评估增 0.188，英语增 0.031，报告权重双 0.3 保留 0.165 而代价降三分之一。微调以最接近表声音行为起点冻结其行，每语言常数调基频，仅训声学栈与声码器 2.04 M 参数，1,000 步约图形卡 4 分钟。10 秒 0.48 与 0.31 不优于单样本，1 分钟比同人朴素高 0.12 区间 0.08 至 0.17 与 0.11，他语拉回仍高出 1 分钟微调 0.09，12 至 22 分钟英语追平 XTTS-v2 区间含零，他语仍低 0.09，代价为每声音约 8 MB 独立副本。

#### 包络过平滑的定位与修复

机械感定位分 4 级，80 系数包络神谕在男声嗡嗡作响，200 系数神谕如录音，尖锐度相对录音 1.02 至 1.60 变为 0.87 至 1.41，400 系数变化至多 0.05 故取 200。缺陷在录制韵律驱动声学栈的第二级出现，包络时域扩展仅录音 0.68 至 0.82，合成时乘 1.25 听感偏好证实诊断。训练加权 5 的扩展损失升至 0.89 至 0.99，5 帧平均同升而帧差少升，说明靠共振峰运动而非闪烁达标。词错误差负 0.11 区间负 0.33 至 0.10 无变化，相似升 0.02，自然度升 0.23 区间 0.21 至 0.24，阿男升 0.56。脉冲形状损失将 0.69 至 1.23 收至 0.88 至 1.09 而听者无差，自然度却升 0.07，证明跟随缺陷的度量未必是有效的修复手段，评价需并列三项指标而不能只看前两项。

### 度量、数据与部署边界及复现前提

#### 度量口径与统计含义

评价依赖自动度量与一位跟踪开发的听者。词错误由给定语言的大型识别器转写后统计，识别器自身分语言误差与复读循环未在同朗读者录音上校准，阿拉伯语与塞尔维亚语偏高部分无法分给模型与识别器。每语 100 句时区间宽 1 至 2 个点，差异区间经同句同重抽样计算，句级重抽样 5000 次，含说话人结构时按朗读者重抽样。单语区间未按语言与系统数做多重比较校正，单语可靠仅作描述，结论依据多语平均。

每模型仅训一次，区间覆盖句与说话人抽样而不覆盖训练随机性，不差异结论限于该对运行与区间含零。相似度以余弦度量生成片段与目标朗读者录音嵌入距离，网络对所说语言敏感，且与定义声音聚类的网络同族，跨语下降中度量自身反应不可分。自然度预测器在英语听感上训练，未校准他语言，曾在无听感差异时移动 0.07，也在单次重训与流式对比中移动 0.09 至 0.19。测试句均为短日常句，未测长篇与数字缩写。

#### 数据来源与声音覆盖

三语西班牙语、普通话与俄语全靠修复语料，多数声音不足 1 小时，16 kHz 经修复后 8 kHz 以上高频为生成，朗读者标签为按说话人嵌入余弦 0.5 平均链接聚类、至少 100 片成声，可能合并或拆分他人。塞尔维亚语单人集依作者声明免费而文本来源未核验。15 分钟以下声音中位相似度为 0.57，1 小时以上为 0.67，低于 0.5 的 5 个声音均至多 21 分钟但词错误不高。跨语朗读口音未测量，半小时以下声音在外语中最近命中仅 58%，其中 10 个声音低于 20%。

#### 听感残留与跨语代价

部分男声残留少许机械感，克隆语音在 4 kHz 以上比录音偏暗，高频能量低于录音约 10 个点，拉回后进一步偏暗约 1 个点。拉回后跨语相似度约大系统 70%，60 选 1 命中为 30% 至 43%，对应大系统为 87% 至 100%。跨语一致耗费 1.2 个点词错误，主要在塞尔维亚语由 3.3% 升至 8.0% 与阿拉伯语，判据仅见过英语录音，可能把英语发音习惯一并带入。克隆依赖约 95 M 参数的外部验证网络为每新声音计算一次嵌入，文中参数计数仅为合成器本身。

#### 运行环境与使用边界

文本前端自带小型模型与词典，进程常驻 1.2 至 1.4 GB 内存，仅塞尔维亚语约 0.8 GB，仅英语约 0.6 GB，模型文件本身为 18.5 MB。速度与内存仅在服务器处理器上测得，未测手机、浏览器与嵌入式设备，微调仅在图形卡上运行。情感、风格控制与非语音不在范围。权重以非商业研究发布，商用需经工厂集团同意，并禁止未经本人同意克隆其声音，输出不带水印。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz，帧长 256 个采样点对应 10.7 ms，谐波支窗 512 步长 128，噪声支窗 256 步长 64，谐波包络 200 个因果加 16 个反因果复倒谱系数，噪声包络 32 系数，推理三词一块，音频滞后音素三帧，单核速度 16 至 69 倍实时，首音频计算 13 至 32 ms 而阿拉伯语约 80 ms，克隆 12 至 53 倍实时整句 40 至 183 ms。
- **训练与评测数据**：训练用 123.2 小时 70,620 片 88 个声音，覆盖塞、英、法、普通话、德、西、俄、阿 8 种语言，来源为 LJSpeech、Thorsten、SIWIS、ClArTTS、一位塞尔维亚朗读者与 FLEURS-R，克隆另加 LibriTTS-R 1,135 人 38,168 片 56.7 小时，测试为每语 100 句日常句与 60 未见人各 8 语各 3 句共 1,440 句。
- **算力与训练耗时**：训练在单张 Nvidia H200 图形卡上 60,000 步约 3.4 小时，发布检查点累计 346,000 步分阶段达成，推理与计时在 Xeon Platinum 8480C 单核单线程单进程，微调仅在图形卡上每声音 1,000 步约 4 分钟，未在手机、浏览器或嵌入式设备测量。
- **核心超参数与配置**：AdamW 的 \(\beta\) 取 \(0.8\) 与 \(0.99\)，权重衰减 0.01，批 9,000 帧至多 32 句，梯度裁剪范数 10，学习率 \(3\times10^{-4}\) 经 1,000 步预热以 300,000 步半衰期衰减，对抗自第 8,000 步经 3,000 步淡入，损失权重时长 1、停顿 1、基频 2、浊音 1、能量 1、辅助梅尔 2、多分辨率谱 2、梅尔 10、基频运动 2、包络扩展 5、脉冲形状 10，拉回梯度各 0.3、内容 2、谱 1，谱漂移上限 2 dB。
- **推理速度与部署开销**：模型文件 18,512,136 字节，单核八语混合 39.3 倍实时，四进程 142.7 倍，十六进程 383.5 倍，进程内存 1.2 至 1.4 GB，纯塞语 0.8 GB，纯英语 0.6 GB，首音频中位 22 至 39 ms，95 百分位 21 至 50 ms 而阿拉伯语 135 至 146 ms，微调每声音约 8 MB 独立副本。
- **开源产物与协议状态**：作者代码链接当前可访问，说明文档覆盖安装、推理与微调；代码包以 Apache-2.0 发布，权重限非商业研究使用，商用需经 Factory Group 同意，并禁止未经本人同意克隆其声音；模型文件当前是否公开可用尚未确认。
- **附录与补充材料要点**：所见附录给出最终配方权重与数据选项、八语转写器与重音规则、88 声音明细、运行版本与固定随机种子、验证集韵律与梅尔损失、流式分语分声音速度与延迟、多核吞吐与内存、按语言剔除率、语言识别与难例、按语言克隆相似度与词错误、单次从零运行、每声音语音量对照、每对声音语言汇总、微调双网络相似度与词错误及 UTMOS 分语言得分。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.24460v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：8 语均值 WER 2.4%（95% 区间 1.9-2.8），7 语上较 Piper 低 0.9 点，6 语上较 MMS-TTS 低 6.7 点，参数仅 4.6M 为基线 3-18 分之一。

- 核心优势：CPU 单核 16-69 倍实时合成、首音频 13-32 ms 阿拉伯语约 80 ms，流式与整句差异低至信号以下 59 dB 且 WER 与相似度持平。

- 核心优势：3 词块因果注意力卷积随机块训练、双冻结裁判拉回与包络统计匹配均有直接消融支撑，60000 步 3.4 小时单卡可复现 WER 与相似度。

- 主要短板：零样本克隆相似度英语 0.38、他语 0.24，拉回后他语 0.40，仍明显低于 XTTS-v2 的 0.57 与 0.47 及 OmniVoice 的 0.59 与 0.55，未实现全面领先。

- 主要短板：自然度仅用他语未校准的 UTMOS22 预测器报告 0.19 与 0.23 差异，无真人盲测人数样本量与置信区间支撑人类感知主张。

- 主要短板：结论限于短日常句与服务器 CPU 实测，未覆盖长篇朗读数字缩写与端侧功耗，且克隆依赖约 95M 外部说话人网络不计入参数。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
