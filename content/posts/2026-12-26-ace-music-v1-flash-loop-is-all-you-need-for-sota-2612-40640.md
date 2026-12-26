---
title: "ACE Music v1 Flash: Loop Is All You Need for SOTA Music Generation"
date: 2026-12-26
draft: false
tags: [音乐生成, Transformer, 流匹配, 流式处理, 长音频处理]
categories: [论文速递]
description: "论文用共享中段的环状语言模型减少参数而不减少执行深度，用整曲训练的渲染器按重叠窗口流式接续，并通过令牌帧对齐与可选草稿器缩短首段音频等待；证据显示歌曲自动质量进入第一梯队、延迟显著下降，但部分制作质量指标落后，评测与消融仍有明显边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40640"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ACE Music v1 Flash：共享循环层与无重训窗口渲染的整曲生成"
paper_digest_original_title: "ACE Music v1 Flash: Loop Is All You Need for SOTA Music Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40640v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40640v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40640v1.pdf"
paper_digest_version_manifest_sha256: "252ad0aabef242e1233231142f98d48f8c6d535beaf86a4a9b46e496ad672b36"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "Transformer"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "论文用共享中段的环状语言模型减少参数而不减少执行深度，用整曲训练的渲染器按重叠窗口流式接续，并通过令牌帧对齐与可选草稿器缩短首段音频等待；证据显示歌曲自动质量进入第一梯队、延迟显著下降，但部分制作质量指标落后，评测与消融仍有明显边界。"
paper_digest_reader_sections: [{"heading":"长歌曲生成同时受时间尺度与串行等待约束","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五层条件链把计划、谱面、音乐令牌与波形串起来","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享循环段以较少参数换取可调执行深度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"单令牌单帧的扩散渲染与重叠窗口续写","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"整曲流匹配训练与可学习深度分布","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"配对自动评测显示音质收益、退项与候选预算影响","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"固定深度、自适应深度与流式计时的对照","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"长程漂移、评分器盲点与复现边界","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junmin Gong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junyan Jiang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shengyuan Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Sen Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yulin Song"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenxiao Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jing Guo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruibin Yuan"}]
paper_digest_abstract_sha256: "0397d5437d47f4b6ba98ef98b8b1304f0c0a6ab1010a904b3bc9306f97b6504d"
paper_digest_sidecars: {"citation.bib":{"sha256":"47b1824e5cc3d0438b752c6d248a493db02f0e4831f56461f49c1a144c8c3357","url":"/audio-research-portal/client/papers/2026-12-26/2612-40640/citation.bib"},"citation.json":{"sha256":"635d93b73aeac6317c7a2550a88c401aa8bb2216ba039d63790fd94fc6c2a818","url":"/audio-research-portal/client/papers/2026-12-26/2612-40640/citation.json"},"citation.ris":{"sha256":"f3c76633180af75064f6e70ba1aaede794189f9539c657c03e644d487505ee1c","url":"/audio-research-portal/client/papers/2026-12-26/2612-40640/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ebca6a10812fe1e76fb19869cf22e88e3afa374c21e1149c77fe66d3fb36c5a2","url":"/audio-research-portal/client/papers/2026-12-26/2612-40640/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "854097d191e9eb39d2b7608a72313f82af1c27a5f34fa190998d16c048721bf7"
paper_digest_api_reader_plan_sha256: "abc469bc2e3d30fe57e3a0c6a5e440e8cdebce9ade50f953be65f2229572cb04"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "96299dcc18553f4fc97ccc20d9d8bd3487b8b32ba7e054bc94babf9959e488bb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cb20476158358204961d22e43dccc5953be60d28502c4ab1b02d75d6835ceef5"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5ebd136d3a407da00219c1cd3a15ce6ec9888f6dadd13e93bf5e82af9809c992"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 ACE Music v1 Flash：共享循环层与无重训窗口渲染的整曲生成

> 英文题目：*[ACE Music v1 Flash: Loop Is All You Need for SOTA Music Generation](https://arxiv.org/abs/2612.40640v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.4/10 | 实验充分 6.9/10 | 清晰度 7.1/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Junmin Gong：机构信息未能从 arXiv PDF 文本可靠映射
- Junyan Jiang：机构信息未能从 arXiv PDF 文本可靠映射
- Shengyuan Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Sen Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Yulin Song：机构信息未能从 arXiv PDF 文本可靠映射
- Wenxiao Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Jing Guo：机构信息未能从 arXiv PDF 文本可靠映射
- Ruibin Yuan：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文面向从文本描述和可选歌词生成含人声的完整歌曲，最终输出 48 kHz 立体声音频。较强的开放系统先写可读乐谱，再以 25 Hz 串行预测音乐词元；三分钟歌曲约需 4,500 次顺序预测，而且音频要等词元序列完成后才渲染。缩小模型又会削弱跨乐器、人声的音色一致性以及主歌、副歌等长程组织，消费级部署与高品质、快首音因此构成核心矛盾。

**核心思路与方法架构：** Flash 保留 YuE2 的“计划或描述—可选 ABC 乐谱—音乐词元”层次，并在 ACE-Step 1.5 的筛选录音语料上训练自己的音乐分词器。语言模型采用 24 层、8/8/8 的前置段、共享权重循环段和收尾段；默认 R=2 时每词元执行 32 层计算而只保存 24 层参数，完整模型为 1.95B。深度自适应训练从学习分布中抽取 R∈{1,2,3}，使单个检查点按请求选择深度，默认仍为 R=2，该分布只控制训练时深度出现频率。渲染器是流匹配扩散 Transformer，把每个音乐词元对齐到一个 25 Hz、128 通道潜变量帧，以描述、歌词和扩散时间通过注意力条件化，再由 0.18B 解码器恢复 48 kHz 立体声。推理时以 768 帧窗口、512 帧步长和 256 帧重叠进行局部重绘，锁定 240 帧、重生成 16 帧并融合，再对保留的波形交叉淡化；第一块 112 帧即 4.48 s 可先播放，可选 DSpark 草稿器一次提出最多 7 个词元供目标模型验证。

**关键实验与核心代价：** 在 WildSongBench 的 192 个中英文提示上，每个系统生成 2 首并保留音素错误率（PER）较低者。按 Table 6 的配对口径，Flash 的 SongBench 均值 6.582 对 YuE2 的 6.494，差 +0.089，95% 区间 [0.039, 0.136]；Qwen3-Omni 指令跟随评审 4.791 对 4.682，SongEval 均值 4.294 对 4.235；PER 为 7.53% 对 8.30%，差 -0.77 个百分点但区间 [-1.92, 0.25] 跨零，MuQ-MuLan 与 AudioBox 生产质量则由 YuE2 领先。Flash 的逐指标数值来自 8 种已测配方分别取最好，没有一个配置同时达到全部数值。循环对照中，固定深度模型在 R=1 时 SongBench 均值 5.974、PER 59.65%，在默认 R=2 时为 6.484、7.34%；深度自适应模型在 R=1 时达到 6.463、PER 9.25%，R=2 为 6.484、8.38%，R=1→2 的 SongBench 增量 +0.021，区间 [-0.031, 0.072]。这些差异同时混合了输入注入、批量、优化更新和生成设备，不能单独归于权重共享。

**延迟、适用边界与深读导览：** 在单个预热 H100、一次请求且开启乐谱规划时，R=2 的首音等待由无草稿的 12.87 s 降到加 DSpark 的 6.06 s，音频秒/墙钟秒由 6.17 升到 9.96。消费端 4-bit、不开启乐谱规划时，RTX 3080 Ti 和 M5 Max 分别约 6.9 s、6.1 s 首音，并约为 3.6× 与 4.3× 实时。窗口化与整曲渲染在 34 个提示、17 种风格上的 SongBench 配对差 0.014，区间 [-0.027, 0.053]，只在 SongBench 上未测出可分辨损失。第三方盲听中，同法构建的托管 ACE Music v1 以 2,802 票获 Elo 1158 分并排名第一；这不直接验证开源 Flash。论文所有质量指标都来自自动评审器，SongBench 参与训练筛选，深度对照与单请求时延的外推范围有限，长曲后段漂移的发生率和来源也尚未定量，因此结论应限定在默认解码器、所列硬件、歌曲长度和给定采样协议内。

## 🔗 开源与复现资源

- 第三方资源：<https://acemusic.ai/acemusic-v1-flash/> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/ACE-Music/ACE-Music-V1-Flash> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/datasets/m-a-p/WildSongBench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长歌曲生成同时受时间尺度与串行等待约束

完整歌曲生成要同时处理多种时间尺度：不同乐器与歌声的音色要前后一致，编曲要协调进入和退出，还要把主歌、副歌等结构组织成可辨认的整体。现有开放系统中最强的层次化自回归路线会先写可读谱面，再预测音乐令牌；主要代价是串行，按每秒 25 个令牌计算，一首约 3 分钟的歌需要约 4,500 次顺序预测，整段令牌完成后再渲染音频。

另一条路线把语言模型规划器与扩散合成器组合，能在消费设备上数秒内开始出声，但在当前歌曲级基准上落后于层次化系统。论文要回答的是，能否让一个紧凑模型在歌曲质量上达到或超过最强层次化系统，同时从收到请求起数秒内开始流式播放。输入是文字描述与可选歌词，输出是 48 kHz 立体声波形；中间依次经过歌曲计划、可选 ABC 谱面、25 Hz 音乐令牌、25 Hz、128 通道声学潜在表示和最终波形。

参数与计算之间的矛盾体现在语言模型上：要在显存有限的笔记本电脑 GPU 上运行，参数规模受设备限制；要让约 30 秒的首次渲染窗口保持音乐性，又需要足够的逐令牌计算深度。论文让 24 层中的中间 8 层重复执行，从而用共享权重获得更深的计算图。渲染器按整曲样本训练，论文保持这一训练目标，通过采样时的重叠窗口组织方式实现流式，并用可选草稿器缩短开头令牌的等待时间。

### 五层条件链把计划、谱面、音乐令牌与波形串起来

在条件链中，\(x\) 表示包含歌词的文字提示，\(p\) 表示计划，\(s\) 表示可选 ABC 谱面，\(m_{1:N}\) 表示音乐令牌序列。生成顺序是 \(P(p\mid x)\)、\(P(s\mid x,p)\)，再逐个生成 \(m_n\)，每一步都以 \(x,p,s\) 及此前令牌为条件；关闭谱面时直接从计划进入令牌。单个因果语言模型完成三个阶段，只按当前阶段限制词表，并分别设置温度、截断和重复惩罚。计划给出风格描述及速度、调性、拍号和预期长度，谱面给出旋律与和声，因此用户能在进入音频令牌前修改文本谱面，也可用 SheetSage2 从录音转写后输入。

把目标音频中的任意 1 秒作为核算窗口：语言模型此前先写出计划与可选谱面，这两段长度原文未披露；随后在 25 Hz 速率下产生 25 个音乐令牌，每个令牌取自 32,768 个码字。每个音乐令牌对应渲染器的一个潜在帧，因此这 1 秒对应 25 帧、每帧 128 通道；两路文本编码器把描述与歌词投影到模型宽度，同扩散时间令牌一起经注意力提供条件。渲染输出经 0.18B 参数的卷积频谱解码器与逆短时傅里叶变换成为 48 kHz 立体声，即每个声道 48,000 个采样。实际流式服务以 768 帧窗口送入渲染器；这里的 25 帧只是同一张量流中的时间切片。

下图把同一首生成歌曲在五个层级上的输出按相同时长并排展示：从左上的文字提示与计划、可读 ABC 谱面，到蓝色 25 Hz 音乐令牌、橙色 128 通道潜在表示摘要和灰色 48 kHz 波形包络，读者可以据此追踪抽象表示如何逐级变成可听声音，以及它们在同一时间轴上的对齐关系。

![原论文 Figure 3：One generated song (WildSongBench prompt WSB-091) at each of the five levels, from the user’s…](/audio-research-portal/images/papers/2612.40640/figure-2-43ab80b5dd09c8ee.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 3）

*论文图 2：同一首歌从计划与 ABC 谱面到 25 Hz 音乐令牌、128 通道潜在表示及 48 kHz 立体声波形的五层对齐示例（原论文 Figure 3）。*

图中计划写 176 BPM、G 大调，而 ABC 谱面写 178 BPM、D 大调；后续 25 Hz 音乐令牌同时以两者为条件，允许谱面与计划在局部参数上存在差异。谱面是普通文本，所以这种差异可被人工修订，而音乐令牌继续编码谱面没有写出的演唱、配器和演奏细节。令牌、128 通道潜在帧与 48 kHz 波形的三行都对齐到同一首歌的前 15 秒，说明三者是同一时间轴上的不同抽象层。

### 共享循环段以较少参数换取可调执行深度

语言模型从公开 Qwen3.5-2B 检查点起步，把 24 层按 8、8、8 划为前段、循环段和尾段，宽度 2,048。每 4 层里有 3 层门控线性注意力和 1 层全注意力；循环段权重只存一份，但执行 \(R\) 次时每次循环保留各自的注意力缓存与门控循环状态。于是 \(R=1,2,3\) 分别执行 24、32、40 层计算，而全部语言模型参数仍约 1.95B，其中循环段为 458,000,000 个。每步先由前段得到输入表示，再在每次进入循环段前注入前段输出，最后经尾段预测下一个令牌。

输入注入在固定深度模型中用对角衰减控制旧状态保留量，在深度自适应模型中改用正交投影，去除注入向量与衰减后状态在平行方向上的重复分量；训练时初始状态从零均值、标准差为 \(1/2048\) 的正态分布抽样，推理时按绝对位置从固定随机种子生成表项，使缓存前缀与重算前缀从相同状态出发。推理默认 \(R=2\)，调用者可对每个请求选择 \(R\)；训练时学到的深度分布用于采样训练计算量，推理时仍可按请求选择深度。

因为语言模型串行决定首次窗口能否开始渲染，可选的 5 层 DSpark 草稿器先用约 0.41B 参数提出最多 7 个令牌，目标模型在所选深度的一次前向中并行核验。双方一致的最大前缀被保留，第一个不一致位置由目标模型自己的令牌替换；若 7 个全部一致，再多接收 1 个，所以每轮可确认 1 至 8 个令牌。直接用低循环模型为高循环模型作草稿时，后段令牌接受率偏低：在 192 段带谱面续写中，1 次循环草稿对 2 次循环目标的条件分布重叠度在计划、谱面和音乐令牌上分别为 0.88、0.95 和 0.61，正式计时因此使用另训草稿器。

### 单令牌单帧的扩散渲染与重叠窗口续写

#### 单令牌单帧的渲染路径

渲染器是 1.45B 参数的 24 层流匹配扩散 Transformer，宽度 2,048。每 4 层中 3 层门控 DeltaNet 线性注意力依次前向、反向、前向扫描，另一层为双向全注意力，因此每个音频帧在序列线性开销下获得过去与未来信息。描述与歌词分别由两个 0.75B、24 层、宽度 1,024 的因果文本编码器编码并投影，随后与扩散时间令牌一起置于音频帧之前；条件通过注意力进入，自适应归一化在该结构中省略，描述和歌词直接编码后送入序列。

在每个音乐令牌位置，渲染器把含噪潜在向量、上下文潜在向量、生成掩码和位置标记拼接后线性投影，再加该令牌在 32,768 项码本中的 512 维嵌入投影；一个令牌恰好对应一个潜在帧，令牌与时间帧的对应关系固定为一对一，窗口可停在任意令牌处。最终线性头输出每帧 128 通道的速度。采样从 \(t=1\) 降向 \(t=0\)，用 15 个等距区间的 Adams–Bashforth 求解器，首区间两次中点评估、第二区间二阶、其余三阶，共 16 次网络评估；求解器状态为 FP32（32 位浮点），分类器引导处于关闭状态（引导比例为 1），所以每步只算条件预测一次。

#### 重叠窗口与首段音频

流式沿用整曲训练的渲染器，利用流匹配路径上的修补能力形成接续。相邻窗口共享同一套按歌曲种子生成的噪声；重叠区前 240 帧被锁定，每个求解时刻都改写为从上一窗口输出指向该噪声的直线路径上的点，后 16 帧重新生成后与旧值渐变混合。最后一个窗口直接收尾。波形层面把上一窗口保留的重叠音频与下一窗口新波形在整个重叠区线性交叉淡化，再把解码器按 128 帧一块、32 帧重叠地运行，使每个采样只由一个块写出。

下面的窗口时序图把首个 768 帧窗口、之后每隔 512 帧启动的窗口、音乐令牌流和最终发布音频放在同一时间轴上，并用不同颜色区分新帧、从上一窗口复制的锁定帧以及重新生成后混合的帧，读者可据此看出重叠、保持和提前释放发生的位置。

![原论文 Figure 7：Streaming windows with the constants of the released code.](/audio-research-portal/images/papers/2612.40640/figure-4-ef54fd6937074570.png)

*论文图 4：768 帧流式窗口、512 帧步长、240 帧锁定与 16 帧重算的时序，以及首个 4.48 秒音频块的提前发布（原论文 Figure 7）。*

从安排可以看到，首个解码块在 112 帧即 4.48 秒处先释出，随后每个窗口在其第 512 帧处完成可发布段，窗口末尾 256 帧先被保留，等下一窗口到达后再交叉淡化，因此每次后续启动净扩展 512 帧、即 20.48 秒音频。首段音频的总等待由计划、可选谱面、768 个音乐令牌、一次 16 次评估的渲染和前 112 帧解码共同决定；最后一个窗口全部发布。语言模型与渲染器可在不同工作进程重叠执行，低显存设备则在窗口渲染期间暂停语言模型。

### 整曲流匹配训练与可学习深度分布

#### 数据筛选与语言模型深度训练

语言模型语料来自 ACE-Step 1.5 使用的录音池，先删除描述与音频不符、歌词文本与演唱不符以及自动评分器判定音质或音乐性差的样本，这些评分器包括 SongBench 与歌词准确度奖励模型；再用此前生成结果的评估反馈调整采样权重，以压低过度代表的流行风格并增加较少见风格和语言。训练消息包含系统指令、描述与歌词条件，以及模型要预测的计划、可选 ABC 谱面和音乐令牌；下一个令牌交叉熵覆盖这三类输出，条件本身作为输入。音乐令牌在统一词表中占独立区间，词表共 280,845 项，输入输出嵌入绑定；序列打包到至多 49,152 个令牌，每首歌重置位置并隔离注意力与线性注意力状态。

固定深度模型每个样本都执行 \(R=2\)，梯度穿过两次循环；深度自适应模型每个微批从学习到的类别分布中抽一个 \(R\in\{1,2,3\}\)，同一微批在所有数据并行进程上使用相同抽样值，损失只在最后一次循环后计算，但梯度穿过实际执行的每一次循环。深度分布以奖励 \(e^{-\ell}\) 的策略梯度更新，其中 \(\ell\) 是全局平均交叉熵，并加一项把平均深度拉向 2 的惩罚和保持三档深度的熵项；最终检查点给三档概率 0.1436、0.7051、0.1513，均值为 2.008。两套配方读取相同顺序的数据、使用相同优化器与学习率安排，自适应运行的全局批量为固定深度的 4 倍，所以更新次数只有 1/4。

#### 整曲流匹配与反向采样

渲染器始终按整首歌训练。干净潜在表示记为 \(x_0\)，高斯噪声记为 \(\epsilon\)，训练时在 \(t\) 上构造 \(x_t=(1-t)x_0+t\epsilon\)，并让网络回归速度 \(\epsilon-x_0\)；这一步把 \(t\) 从干净端推向噪声端，而推理的反向采样从 \(t=1\) 的噪声端沿同一流反向积到 \(t=0\)。整曲最多取 600 秒即 15,000 帧，打包到至多 32,768 个位置；任务分配为音乐令牌渲染 81%、纯文本渲染 9% 和重绘 10%，重绘只在给定上下文两侧时生成 75 至 750 帧并借掩码保留其余帧。前 937,973 步用分块大小 2，后 62,027 步改为分块大小 1，总计 1,000,000 步。

循环段在各次执行间共享权重，且反向传播覆盖所有执行循环；文本编码器、音乐令牌器或波形解码器的独立冻结与更新边界属于原文未说明项，其参与端到端更新的范围需要另行核实。解码器负责从 128 通道潜在表示重建 48 kHz 立体声，语言模型和渲染器则分别有词表交叉熵与流匹配速度回归作为明确目标。

### 配对自动评测显示音质收益、退项与候选预算影响

#### 配对自动评测的收益与退项

主评测 WildSongBench 有 192 个提示，其中 94 个中文提示、98 个英文提示；每个系统为每提示生成 2 个候选，只保留自动语音识别转写后音素错误率（PER）较低的那首，若 PER 相等则依次比较编辑次数与候选序号，再由同一个保留音频计算全部指标。Flash 与 YuE2 用相同自动评分器、相同候选选择和配对提示自助重采样 10,000 次得到 95% 区间；合并 PER 在每次重采样中按“总编辑次数/总参考音素数” 重新计算，采用按参考音素数加权的比率。Flash 每个指标取 8 种实测配方中的最佳值，YuE2 使用官方代码、默认配方与发布默认解码器；所有系统都采用引导比例为 1 的设置，分类器引导处于关闭状态。

下面把 Flash 与 YuE2 在 WildSongBench 上的配对差汇总到一图。由于 SongBench、SongEval、相似度和 PER 的量纲不同，横轴采用标准化配对差：把每个均值差及其 95% 区间除以该指标逐提示差的标准差；PER 已翻转方向，所以零点右侧统一表示 Flash 更好，蓝色、橙色与灰色分别表示区间在零右、零左或跨零。

![原论文 Figure 8：Flash minus YuE2 on WildSongBench, paired by prompt (192 prompts, lower-PER song of two per system).](/audio-research-portal/images/papers/2612.40640/figure-5-bd581f11dff3d537.png)

*论文图 5：Flash 与 YuE2 的标准化配对差及 95% 区间：多数歌曲质量与指令遵循指标向右，MuQ-MuLan 与 AudioBox 制作质量向左，PER 区间跨零（原论文 Figure 8）。*

配对结果显示，Flash 的 SongBench 音乐性为 5.743 对 5.652，均值 6.582 对 6.494；SongEval 音乐性 4.234 对 4.194，均值 4.294 对 4.235；Qwen3-Omni 评委给出的指令遵循为 4.791 对 4.682，AllMusicCaps 为 0.434 对 0.419，这些差值区间都在 0 右侧。代价也清楚：MuQ-MuLan 为 0.472 对 0.496，AudioBox 制作质量为 8.216 对 8.285，两个区间都在 0 左侧，表示 YuE2 更好；PER 为 7.53% 对 8.30%，差 −0.77 个百分点，其区间跨 0，歌词准确率的差异尚不确定。

#### 速度–质量位置、候选预算与盲听

候选预算会改变比较结论：允许每提示 8 个候选后，两系统在 SongBench 音乐性与七轴均值上持平，Flash 仍在 SongEval 与指令遵循领先，而 YuE2 保留制作质量与 MuLan 优势。200 个提示的 ACE Song Bench 采用每提示 1 首、直接计分的协议，原文报告 Flash 在歌曲质量与指令遵循上超过 YuE2 和 ACE-Step 1.5 XL。第三方 Artificial Analysis 的盲听榜使用约 3 分钟歌曲、模型自行写词、验证听众至少听 10 秒并两两投票；与 Flash 方法相同的托管版 ACE Music v1 以 Elo 1158 ± 18、2,802 票排名第 1，可信名次范围为 1–2，使用的是另一套提示与评测协议。

下图把各系统放在首段音频等待时间与 WildSongBench 综合指数两轴上，用于观察速度与质量的整体取舍。横轴是对数刻度且越靠左越快，纵轴越高越好；图中用不同点形与颜色区分系统类别，橙色星标标出 Flash，阴影区表示比 Flash 同时更慢且更低的区域。论文列出了演示页、代码仓库和数据集页面；这些页面本身可以访问，但代码与数据集是否已由作者正式公开、可供获取，尚无法确认；作者模型权重是否已公开提供，也尚无法确认。

![原论文 Figure 1：ACE Music v1 Flash reaches the top quality tier of current systems while starting playback within…](/audio-research-portal/images/papers/2612.40640/figure-1-3f5539372a5e9fa3.png)

*论文图 1：首段音频等待时间与 WildSongBench 综合指数的系统分布：Flash 位于快速且高质量区域，但并非综合指数唯一最高（原论文 Figure 1）。*

在可见系统里，Flash 星标位于约 6 秒且靠近质量顶带，YuE2 更慢且更低，Suno v6 与它速度接近但综合指数略低；Mureka 9 的综合指数更高且横轴更靠右。Flash 所处位置体现速度–质量前沿优势，单项指标仍各有胜负。星标的综合指数和多项指标取 8 种配方逐项最佳组合，单项最优来自不同配方；托管版盲听验证同一路线的服务，对 Flash 本体的直接听测仍留待补充。

### 固定深度、自适应深度与流式计时的对照

循环深度实验在同一套 WildSongBench 提示、带谱面、每提示保留较低 PER 候选的条件下比较两套训练模型。固定深度模型在 \(R=1\) 时 SongBench 均值降到 5.974，PER 升到 59.65%；默认 \(R=2\) 为 6.484 与 7.34%，未见过的 \(R=3\) 为 6.191 与 15.60%，说明它对两次循环形成专门依赖，跨循环数的泛化有限，\(R=1\) 到 2 的配对增益为 +0.510，区间 [0.445, 0.576]。深度自适应模型在 \(R=1,2,3\) 的 SongBench 为 6.463、6.484、6.509，PER 为 9.25%、8.38%、8.31%；1 到 2 循环的增益仅 +0.021，区间 [−0.031, 0.072] 跨 0，三档都可使用，PER 随更多循环下降而歌曲质量变化不显著。这些数值按原文规则在较早与发布解码器中取较好结果。

流式接缝在 34 个提示、17 种风格下做配对诊断，固定音乐令牌、文本条件、噪声和波形解码器，只改变整曲渲染与窗口渲染。SongBench 均值差为 0.014，95% 区间 [−0.027, 0.053]，在自动分数噪声范围内；这支持整曲训练渲染器直接用于流式，完整人工听测仍待补充，其他风格或更长歌曲的接缝可闻性也需要检验。

在 1 块 H100、单请求、带谱面、目标与草稿器均为 BF16（16 位浮点）的条件下，对相同 4 个提示取均值：关闭草稿器时，\(R=1,2,3\) 的首段音频等待分别为 10.42、12.87、14.28 秒，生成速度为 7.18、6.17、5.55 倍实时；启用 DSpark 后降至 5.52、6.06、6.21 秒，速度为 10.54、9.96、9.23 倍实时。\(R=2\) 时平均完成时间从 32.57 秒降到 19.00 秒，计划、谱面和音乐令牌吞吐分别提高到 2.43、3.92、1.59 倍，端到端速度提高 1.61 倍。消费级 4-bit 构建关闭谱面时，RTX 3080 Ti 首段音频 6.9 秒、约 3.6 倍实时，M5 Max 为 6.1 秒、约 4.3 倍实时；H100 结果来自一块预热显卡上的单请求短基准，生产尾延迟或缓冲欠载率仍需另行测量。

### 长程漂移、评分器盲点与复现边界

#### 长程漂移与评分盲点

长程漂移目前主要依据听感观察，全曲频率统计还待补充。论文报告部分完整生成歌曲在后续段落出现立体声像变窄、频谱平衡漂移或节奏脉冲偏离；自动整曲分数难以定位这些变化。语言模型早期令牌偏差会进入后续全部上下文，渲染器也可能贡献误差。附录对两条录音做 3 秒窗、1 秒步长的 9–16 kHz 相对 20 Hz–20 kHz 总能量诊断：M01 从原录音的 +0.82 dB 变为提取令牌重合成的 −4.52 dB、生成令牌重合成的 −3.74 dB，M03 对应 −0.63、−0.97、−4.91 dB。它们只是选出的长例，且换令牌同时改变音乐内容，因此漂移发生率和令牌模型与渲染器的责任比例仍待进一步测量。

自动分数存在可量化盲点。SongBench 对声学解码器很敏感：同一批 YuE2 潜在表示换旧解码器可使 SongBench 均值提高 0.22 分，而 SongEval 变化不足 0.01，前者大于 Flash 与 YuE2 的部分报告差值；Flash 的训练筛选又使用 SongBench 等评分器，故分数可能包含评分器复用优势。自动榜里 Mureka 9 的 SongBench 均值高于 Suno v6，第三方盲听中相应版本却排在 Suno v6 之后；Qwen3-Omni 单项评委未与人工校准，MuQ-MuLan 与 AllMusicCaps 更偏向风格和配器匹配。PER 来自对歌声的自动转写，可能把转音、伴唱和泄露伴奏算作错误，且插入错误可令数值超过 100%；WildSongBench 还让每个候选取 4 次转写的最低 PER、每提示再取 2 首中较低者，后续指标都在被选择样本上计算。

#### 证据边界与复现前提

证据边界还体现在运行组合与训练因素的隔离尚不充分。质量与延迟数字来自不同运行，完整人工听测仍需在同一冻结配置上补充；8 配方逐指标取最佳展示的是跨配方上界，单一部署配置需另行核对。两套循环模型各只训练一次，且在输入注入、深度采样和全局批量上同时不同，差异来源涉及多个同时变化的因素，需要进一步消融；参数与执行层数都匹配的非共享权对照仍是原文缺失项。固定深度单循环的高 PER 被少数超长转写显著放大，说明均值对少量样本敏感；配对区间只对现有候选重采样，换种子方差仍待评估。部署方面，H100 与消费端结果分别是单请求和无谱面配置，生产尾延迟、长时间运行和显存不足时的暂停策略仍需另行测量。

复现时，原文列出训练格式、优化器、数据阶段、随机种子、候选平局规则、评分器与两种后端，并说明质量评测和延迟评测各自条件；训练硬件型号与数量、部分模块冻结边界属于原文未说明项。论文列出了演示、代码仓库与 WildSongBench 数据集入口，这些页面当前可以访问；代码与模型权重是否已由作者公开提供并可用于复现，仍需按仓库说明核对权重、依赖与后端。总体而言，证据支持“共享循环深度让一个紧凑语言模型具备可调计算量、整曲训练的渲染器可无重训地按窗口流式播放，并在自动歌曲质量上进入第一梯队” 这一有限结论，同时保留生产质量、长期稳定性和公平消融方面的重要未决问题。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出为 48 kHz 立体声波形；音乐令牌与声学潜在帧均为 25 Hz，即每 40 ms 一帧，音乐码本含 32,768 个码字，潜在表示 128 通道。渲染窗口长 768 帧（30.72 s），步长 512 帧（20.48 s），重叠 256 帧（10.24 s），其中前 240 帧锁定、后 16 帧重算并混合；解码块 128 帧（5.12 s）、重叠 32 帧，首块先释放 112 帧（4.48 s）。
- **训练与评测数据**：语言模型以 ACE-Step 1.5 录音池为基础，剔除描述与音频不符、歌词与演唱不符及音质或音乐性差样本，并按评估反馈调整风格和语种权重；训练序列含计划、可选 ABC 谱面和 25 Hz 音乐令牌。渲染器在整曲上训练，任务混合为音乐令牌渲染 81%、纯文本 9% 与重绘 10%；原文未披露录音总时长与样本数量。
- **算力与训练耗时**：训练所用加速器型号、数量与训练耗时原文未披露；推理和评测出现 H100、MI350X、Mac MLX 平台、RTX 3080 Ti 与 M5 Max。H100 计时使用 vLLM 0.34.0、BF16 目标和草稿器；消费设备使用 4-bit 构建。
- **核心超参数与配置**：语言模型为 1.95B 参数，24 层按 8/8/8 分为前段、共享循环段和尾段，宽度 2,048，每 4 层为 3 层门控线性注意力加 1 层全注意力；默认循环 2 次，自适应模型训练循环 1、2、3 次。渲染器为 1.45B 参数、24 层、宽度 2,048，两个文本编码器各 0.75B；流匹配采样 15 个区间、16 次网络评估，无分类器引导。语言模型全局批为固定深度 64 包、自适应 256 包，峰值学习率 0.0003、末端 0.000006，Adam 的 β1、β2 为 0.9、0.95，权重衰减 0.1，梯度裁剪 1.0。
- **推理速度与部署开销**：H100 单请求、带谱面、BF16、四提示均值：首段音频等待时间随循环 1、2、3 次在不启用草稿器时为 10.42、12.87、14.28 s，启用 DSpark 时为 5.52、6.06、6.21 s；对应生成速度为 7.18、6.17、5.55 倍实时与 10.54、9.96、9.23 倍实时。无谱面、4-bit 消费设备首段音频为 RTX 3080 Ti 6.9 s、M5 Max 6.1 s，速度约 3.6 倍和 4.3 倍实时。
- **开源产物与协议状态**：原文称代码、模型权重、演示和 WildSongBench 数据随报告提供，并列出仓库、演示页与数据入口；现有证据仅确认原文列出这些第三方入口，不能据此保证作者直接托管或当前持续可下载，复现前应核对仓库说明、权重许可与依赖。
- **附录与补充材料要点**：附录给出训练格式、两套循环训练配方、推理设置、WildSongBench 全部八配方与配对结果、H100 单请求计时、时变频谱诊断、ACE Song Bench 及跨系统比较。要点包括固定深度单循环的 PER 被少数超长转写显著推高、解码器选择会改变 SongBench 分数，以及带种子与重采样规则的复现步骤。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.40640v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 WildSongBench 配对口径下，Flash 的 SongBench 均值、SongEval 均值和 Qwen3-Omni 指令跟随区间高于 YuE2，但 MuQ-MuLan 与 AudioBox PQ 仍落后。

- 核心优势：与显示 24 层循环语言模型以 1.95B 参数在默认深度执行 32 层计算，并使单一检查点可选用 1 至 3 次循环，改善单循环可用性。

- 核心优势：在预热 H100 单请求上实测 DSpark 将 R=2 首音由 12.87 秒降至 6.06 秒，并在 RTX 3080 Ti 和 M5 Max 给出约 6.9 秒、6.1 秒及 3.6 倍、4.3 倍实时的证据。

- 主要短板：与表明 Table 6 的 Flash 数值逐指标取自 8 种配方最佳值，且 PER 区间跨零、MuQ-MuLan 和 AudioBox PQ 落后，因而不能宣称单一配置全面领先。

- 主要短板：指出 Flash 本身没有独立盲听，第三方榜首属于同法构建的托管模型，且 SongBench 与歌词评分器参与训练筛选，人耳偏好收益尚未直接验证。

- 主要短板：与显示固定深度和深度自适应对照同时改变输入注入、批量、解码器选择和生成设备，只能解释为训练配方组合差异，不能单独归因于权重共享或深度采样。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
