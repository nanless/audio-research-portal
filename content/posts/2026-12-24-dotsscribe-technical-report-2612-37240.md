---
title: "dots.scribe Technical Report"
date: 2026-12-24
draft: false
tags: [多说话人语音识别, 重叠语音识别, 说话人分离标注, 可验证奖励强化学习, 基准测试]
categories: [论文速递]
description: "dots.scribe 把 0.65B 音频塔与 30B 总参数、3B 激活的混合专家语言模型接成单次全上下文识别器，借助每 2 秒插入的十进制时间锚点、双轨合成数据和带重叠覆盖奖励的 GSPO-token 后训练，将多人重叠对话直接写成含说话人、起止秒数和文本的 JSON；其收益是长会话时间漂移与持续重叠召回同时改善，代价是 64K 上下文下的分钟级上限、离线非流式约束以及开放域中更高的说话人混淆。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37240"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "dots.scribe：用单次全上下文把多人语音转成带说话人与时间的结构化文本"
paper_digest_original_title: "dots.scribe Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37240v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37240v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37240v1.pdf"
paper_digest_version_manifest_sha256: "7569dc35ea9e8572b05582399048330fc277169c490b6a8b16b737fe3fe0af53"
paper_digest_primary_task: "多说话人语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"task","id":"task.overlapped-speech-recognition","label":"重叠语音识别"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "dots.scribe 把 0.65B 音频塔与 30B 总参数、3B 激活的混合专家语言模型接成单次全上下文识别器，借助每 2 秒插入的十进制时间锚点、双轨合成数据和带重叠覆盖奖励的 GSPO-token 后训练，将多人重叠对话直接写成含说话人、起止秒数和文本的 JSON；其收益是长会话时间漂移与持续重叠召回同时改善，代价是 64K 上下文下的分钟级上限、离线非流式约束以及开放域中更高的说话人混淆。"
paper_digest_reader_sections: [{"heading":"多人对话要同时回答谁在何时说了什么，重叠与长时漂移是两道硬障碍","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"dots.scribe 用 0.65B 音频塔接 30B 总参数混合专家语言模型，单次全上下文直接生成 JSON","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒波形到 13 个音频嵌入，再到带小数时间戳的重叠 JSON","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双轨多人数据与两阶段训练：先用监督学习固定格式，再用验证性奖励强化时间与重叠","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一评测显示长音频重叠召回明显提升，但不同语言和场景并非全胜","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示十进制时间锚点在长会话上更稳，但强化学习各稳定组件尚未单独拆开","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单次全上下文带来跨轮收益，也把时长、流式与说话人混淆留在边界之外","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yufeng Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jing Peng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junfeng Tian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Da Zheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bohan Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hankun Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shi Lian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changtao Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chiyang Zeng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yun Xing"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yun Tian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"La Mi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongye Luan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Colin Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shuai Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kai Yu"}]
paper_digest_abstract_sha256: "44f3629a196c1c2f542115c9f6ec116a29033dcbf1bf9a38637f7a4a0f4211c3"
paper_digest_sidecars: {"citation.bib":{"sha256":"cd660ca3e713343f400c1bf4015114ca408d35b9edcf281bade5dc56150282b0","url":"/audio-research-portal/client/papers/2026-12-24/2612-37240/citation.bib"},"citation.json":{"sha256":"ffbd34cf9a0596ed51b093fd5e37d486304576407fafc9e7c33b122bf80fa0b6","url":"/audio-research-portal/client/papers/2026-12-24/2612-37240/citation.json"},"citation.ris":{"sha256":"b65a4a3b60139296511d97c0d23cc523ab13bf41d83740d8a6f73ae52695012c","url":"/audio-research-portal/client/papers/2026-12-24/2612-37240/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"01f0915cc4e031dce7667ae1b275e67c58efb62b969f707c9f0d6c95a680a696","url":"/audio-research-portal/client/papers/2026-12-24/2612-37240/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4eb850a4a460d69d7398ae01d6d0d521a01469855e9033ae97a924b9bda82912"
paper_digest_api_reader_plan_sha256: "f8b2f8dddaca5063aeed9a451a00e12b084b977e27aaffa554ca8565c44b55f6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fdc7933adeb4dc566e178a110b32d9281fe4fed26deeb3e7bb83514a43e8e51d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "59be8f4cabb2c268a080bf19a0ae9a41f14335898f453d88e35043d7ae171d91"
paper_digest_api_reader_author_count: 16
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1eb110aef8101841027b6b0dff73e827188adfd22cd0a50099c5bcaab1528789"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 dots.scribe：用单次全上下文把多人语音转成带说话人与时间的结构化文本

> 英文题目：*[dots.scribe Technical Report](https://arxiv.org/abs/2612.37240v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [重叠语音识别](/audio-research-portal/papers/?concept=task.overlapped-speech-recognition)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.4/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 7.2/10 | 影响力 8.0/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Yufeng Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Jing Peng：机构信息未能从 arXiv PDF 文本可靠映射
- Junfeng Tian：机构信息未能从 arXiv PDF 文本可靠映射
- Da Zheng：机构信息未能从 arXiv PDF 文本可靠映射
- Bohan Li：机构信息未能从 arXiv PDF 文本可靠映射
- Hankun Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Shi Lian：机构信息未能从 arXiv PDF 文本可靠映射
- Changtao Li：机构信息未能从 arXiv PDF 文本可靠映射
- Chiyang Zeng：机构信息未能从 arXiv PDF 文本可靠映射
- Yun Xing：机构信息未能从 arXiv PDF 文本可靠映射
- Yun Tian：机构信息未能从 arXiv PDF 文本可靠映射
- La Mi：机构信息未能从 arXiv PDF 文本可靠映射
- Hongye Luan：机构信息未能从 arXiv PDF 文本可靠映射
- Colin Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Shuai Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Kai Yu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现实多方会话的说话人归属自动语音识别（speaker-attributed ASR，SA-ASR）需要从 16 kHz 多说话人音频中同时确定谁在何时说了什么。现实录音常见频繁换人、严重重叠和说话人数变化；单通道统一模型容易通过丢弃次说话人来压低假警报，这种策略可能改善拼接最小排列词错率（cpWER ↓）和说话人分离错误率（DER ↓），却遗漏真实重叠。若长录音缺少显式时间锚点，词元级时间戳还会逐渐漂移。

**核心思路与方法架构：** dots.scribe 从 Qwen3-Omni-30B-A3B-Instruct 出发，把 0.65B 音频塔与 30B 总参、3B 激活的混合专家（MoE）语言模型耦合，在单个 64K 上下文中直接生成含 speaker、start_s、end_s 和 text 的 JSON。每个 2 秒音频块含 26 个投影音频词元，块前插入原生十进制秒标记，不扩大 152,064 的词表。第一阶段做 64K 上下文监督微调（SFT），联合更新音频塔和 MoE；第二阶段冻结音频塔，用组序列策略优化的词元级变体（GSPO-token）更新语言模型，并以 Rollout Routing Replay（R3）和截断重要性修正（IcePOP）稳定稀疏专家训练。训练数据包含未人工转写的双语大规模语音、五个公开会议语料的官方训练分区，以及用脚本或真实单说话人语句构造的双轨合成会话。

**关键实验与核心代价：** 在 AMI、AliMeeting、AISHELL-4 的短片段（≤60 s）与约 10 分钟长会话共六个划分上，按 600 ms 单说话人停顿规范计算的宏平均显示，最终模型把 DER@0.25s 由 Full SFT 的 12.10% 降至 6.28%，把 cpWER/cpCER 由 18.30% 降至 14.30%，把持续重叠召回率（SOR@0.6s ↑）由 55.28% 升至 84.57%，帧级重叠 F1（ovF1 ↑）由 58.70% 升至 76.00%；最终宏平均带时间戳拼接最小排列词错率/字错率（tcpWER/tcpCER@5s ↓）为 14.62%。在同一单次推理的官方盲测 CHiME-8 NOTSOFAR-1 单通道测试集上，dots.scribe 的 tcpWER@5s 为 23.25%，高于 GPT-6.3 Astra 的 22.76%（该指标越低越好），其 DER@0.25s 为 5.43%、SOR@0.6s 为 91.90%。在 133 段开放域测试集上，未合并原始 DER@0.25s 为 16.39%，低于 Nemotron-3.5-Transcribe 的 17.63% 与 MOSS-Transcribe-Diarize 的 18.95%。时间戳受控试点在相同数据子集与训练调度下比较 AMI Long（约 10 分钟），交错十进制标记取得最低的 cpWER 26.47% 与 DER@0.25s 21.76%，低于无标记的 35.11% 与 29.72%，也低于特殊 tick 词元的 29.67% 与 23.70%。计算上，模型每词元仅激活 3B 参数，交错时间戳不增加词表，可用 BF16 或 FP8 单标准服务端点部署；代价是当前推理仅支持离线整段处理，不支持流式。

**适用边界与深读导览：** 模型主要面向英语和普通话、以 2–8 名说话人为主的离线录音；单次推理的约 25–30 分钟是受 64K 上下文约束的估算，不是实测上限，小时级录音需借助额外的停顿分块和说话人聚类管线。作者也承认，在音色相近的拥挤讨论、强混响远场房间和紧凑轮次边界上仍有说话人混淆、人数估计或边界精度问题；开放域八个类别中仅七个类别领先。阅读时应重点核对统一检查点、600 ms 单说话人停顿规范、不同基线因 API 或时间戳能力造成的不可比，以及 GSPO-token 后训练与 R3/IcePOP 稳定机制的实际贡献边界。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/studio-dots-ai/dots.scribe> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/collections/dots-studio/dotsscribe> — 链接可访问（HTTP 200）

- 第三方资源：<https://studio-dots-ai.github.io/dots.scribe> → <https://studio-dots-ai.github.io/dots.scribe/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话要同时回答谁在何时说了什么，重叠与长时漂移是两道硬障碍

#### 任务输出与“谁、何时、什么”

把一段多人对话交给系统，目标涵盖文字转写与对话结构还原。说话人归属自动语音识别（SA-ASR）的每个结果条目要回答谁（如“speaker_0”）、从何时到何时（“start_s” 与“end_s”，单位为 s）以及说了什么（“text”）；说话人编号按首次可识别发声的顺序保持一致。这里的“说话人分离标注” 更直白的含义，是标明哪位说话人在哪段时刻发声，并让这些时段与文本逐段对应，用于把说话人落实到每个发言段。

实际对话存在频繁换人、同一时刻多人发声和长程身份一致性要求。模块化路线先把说话人分离结果交给识别器，前端漏检和说话人混淆会传递到文本；固定说话人槽位在重叠发声时也受限。端到端语音大语言模型直接从音频生成带时间与说话人的文本，省掉外部语音活动检测、说话人聚类和语音分离，同时需要处理两件事：`<li>` 同时出现的声音如何写进同一条序列；`</li>``<li>` 分钟级录音上的时间基准如何保持稳定。`</li>`

#### 重叠被漏掉为何仍能得到好看的平均分

重叠回避是指标结构造成的陷阱。论文指出，同时发声通常只占会议活跃时长的 8%–25%。模型对一段并发话语缺少把握时，照写但边界略偏或把说话人写反，会在说话人分离错误率中付出误报或说话人混淆，同时在拼接最小排列词错误率中形成“错人插入加真人漏删” 的双重编辑代价；直接压掉或串行化次要说话人，只会在较小的重叠区域内产生一次漏检或删除。单看平均错误率，模型可能通过少说重叠内容来压低误报。

第二个障碍是从短片段到长录音的时间漂移。缺少显式时间锚点时，模型要在上下文里隐式计数；训练主要覆盖 1 分钟以内片段，推理拉长到 10 分钟以上后，局部边界误差会逐渐累积，进而抬高说话人分离错误率和带时间约束的识别错误率。滑动窗口能覆盖任意长音频，代价是切断跨窗上下文并可能丢掉窗口边缘的并发话语；单次全上下文能保留全局上下文，同时受有限词元窗口约束，这就是该任务核心的设计权衡。

### dots.scribe 用 0.65B 音频塔接 30B 总参数混合专家语言模型，单次全上下文直接生成 JSON

#### 与模块化基线的实质差别

dots.scribe 从 Qwen3-Omni-30B-A3B-Instruct 初始化，保留 0.65B 参数的 Transformer 音频塔（AuT，含音频编码器与多模态投影器）和 30B 总参数、每词元激活 3B 的混合专家（MoE）语言模型；未使用的视觉塔保持冻结。它省去外部语音活动检测、说话人聚类和语音分离，也省去滑动窗口，而是从单声道 16 kHz 录音一次性生成结构化结果。输入既可以是多人对话，也可通过普通识别提示完成单说话人纯文本转写。

音频前端把波形变为 100 Hz 的 128 维 log-Mel 滤波器组特征，音频塔用 32 层 Transformer、隐藏维度 1,280、20 个头、前馈网络宽度 5,120 编码，并投影到 13 Hz 的音频表示，即每 2 s 有 26 个音频词元。语言模型有 48 层、隐藏维度 2,048，使用 32 路查询与 4 路键值的分组查询注意力（GQA），每层 128 个专家中选 8 个激活；词表为 152,064，上下文窗口为 65,536 个位置。输出是严格 JSON（结构化键值文本），顶层含说话人数和按时间排序的片段列表；每个片段含说话人、起止秒数和文本，时间分辨率 0.01 s，多人并发时直接写成区间相交的独立条目。主要面向 2–8 人、英语与中文对话，并估计可外推到 12 人以上与 25–30 分钟。

下面的架构图把固定任务提示、十进制秒标记和音频块的拼接顺序，与自回归解码后的重叠 JSON 条目放在一起看。

![原论文 Figure 2：Architecture of dots.scribe.](/audio-research-portal/images/papers/2612.37240/figure-2-b60856989b3b1c98.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：dots.scribe 架构：音频塔输出按 2 秒分组并夹入十进制时间标记，混合专家语言模型自回归生成重叠片段（原论文 Figure 2）。*

架构图的输入序列先放任务提示前缀，再按每个非空 2 秒块放置 26 个音频嵌入，并在块前插入“0”“2”“4” 这类原生十进制秒标记；30B 总参数、3B 激活的混合专家语言模型随后按从左到右的因果方向一次生成一个词元。图底部的示例把 speaker_0 的 0.20–3.40 s 与 speaker_1 的 2.60–4.85 s 写成两个独立条目，两个区间相交即表示重叠；后续 speaker_0 的 4.90–5.80 s 继续沿用同一编号，说明身份覆盖整个录音，每次换段仍沿用既有编号。

#### 推理路径与 64K 上下文边界

推理采用单次全上下文方式：提示前缀与时间对齐后的音频流一次性送入模型，再由自回归解码产生 JSON。因为 64K 上下文要同时容纳每秒 13 个音频词元、间隔标记和生成文本，论文把单次推理的实际上限估计为 25–30 分钟，留给音频与生成文本的空间因此受限。代码仓库另提供面向小时级录音的参考流程：按停顿对齐切块，再用 WeSpeaker 说话人嵌入和 PLDA-VBx 聚类在全局统一身份；该流程属于可选工程路径，主结果采用无滑窗单次推理。

部署说明支持在单 GPU 上以 BF16 或 FP8 经 vLLM 作为标准服务端点，使用确定性贪心解码；每个词元只激活 3B 参数。论文披露范围集中在上述推理配置，RTF（实时因子）、TTFA（首个输出时延）、单条延迟、显存占用和采样温度等数值留待补充，实时性能结论以这些数据为前提。

### 从 1 秒波形到 13 个音频嵌入，再到带小数时间戳的重叠 JSON

#### 1 秒输入的统一张量流

设输入是一段 1 秒、16 kHz、单声道一维浮点波形，共 16,000 个采样点。前端按 100 Hz 帧率提取 128 维 log-Mel 特征，形成按时间排列的时频帧序列；音频塔把每个完整的 1 秒跨度下采样并投影成 13 个音频嵌入向量，因此这个样本得到 13 个音频嵌入。有效 Mel 帧按解析方式计算，尾端填充省略。插入标记按每个非空 2 秒块计算，13 个嵌入只占一个块，于是序列在固定任务提示之后先出现一个原生十进制标记“0”，再接这 13 个音频嵌入。若录音为 2 秒，一个完整块含 26 个音频嵌入；到 4 秒时，第二个块前再插入“2”。投影后的嵌入维度在公式处只以符号表示，未在同一处给出数值；论文另列语言模型隐藏维度为 2,048，提示前缀占多少词元也未披露。

输入时间标记来自普通十进制数字串，经分词器处理后直接查询语言模型已有的词元嵌入矩阵，词表条目与输出层均保持原样；词表仍为 152,064。从机制上看，标记每 2 秒把音频锚到绝对秒数，且每条录音都从 0 s 重置；这些输入标记仅作条件，训练损失集中在助手输出位置。与之不同，目标 JSON 中的“start_s” 与“end_s” 是受监督的输出词元，精度为 0.01 s，并按 2 位小数生成。论文用这种安排让模型在任意位置看到明确的秒数参考，同时复用已有的时间词表。

生成阶段，语言模型在提示、时间对齐音频和此前已生成词元的条件下，从左到右逐个产生词元，直到形成合法 JSON。顶层“speaker_count” 是整数，必须与片段中出现的不同说话人数一致；“segments” 是按“start_s” 升序排列的对象列表，每项含字符串“speaker”、以秒为单位的数值“start_s” 与“end_s”，以及非空字符串“text”。字段约束要求“start_s”≥0 且严格小于“end_s”，起止秒数保留 2 位小数，文本保持原语言逐字转写；同时发声的不同说话人必须写成独立的重叠条目，各自时间保持原样。静音与非语音噪声应忽略。这个结构把“谁、何时、什么” 一次性交给下游，省去先输出同一条时间线上互斥分段的中转步骤。

#### 十进制时间锚点与重叠表示

时间锚点的直觉是让“第几秒” 成为输入中直接可见的符号，由该符号承担显式计时，位置编码继续处理相对位置。每个 2 秒块前的十进制秒数会随录音增长变为多位数，但仍复用预训练已有的数字表示，词表与输出层保持原样；模型可把局部声学内容和明确秒数绑定，再由目标中的十进制时间戳生成片段的起止。这种设计与用旋转位置编码的连续音频、或额外学习一个专用时间词元不同，后者的对照见消融实验。

重叠的表示同样直接。说话人槽位采用开放集合，并省去辅助语音分离头；同一时刻出现两个人时，模型只需生成两个 speaker 编号不同、区间相交的 JSON 条目；说话人编号按首次可识别发声排序，并在全录音保持一致。这样槽位上限保持开放，代价是说话人身份与边界都依赖自回归序列决策，微小的标签互换或时间偏移都会进入后续错误统计。

### 双轨多人数据与两阶段训练：先用监督学习固定格式，再用验证性奖励强化时间与重叠

#### 数据来源与双轨合成

训练数据由三类来源组成。第一类是大规模中英双语语音语料，标注方式为无需人工逐字转写，用于扩大声学领域与词汇覆盖并维持单说话人识别能力；第二类是公开多人会议语料的官方训练划分，包括 AMI、AliMeeting、AISHELL-4、DiPCo 和 NOTSOFAR-1，这些是整条训练流程中依赖人工金标的公开部分；第三类是为多人对话补充的双轨合成数据，以及最长 22 分钟的自动整理中英双语多人录音。开发与测试划分的录音和说话人均排除在训练集外；各来源的总时长、说话人数分布和采样比例仍待原文补充。

多人数据最难的是同时得到准确的说话人身份、文本和采样点级重叠边界。下一个双轨数据流程图把“脚本驱动合成” 和“真实语音拼接” 两路来源，以及它们共同经过的确定性质量门列在一起。

![原论文 Figure 3：Dual-track synthetic multi-party data pipeline for dots.scribe.](/audio-research-portal/images/papers/2612.37240/figure-3-f7e721b8e605083f.png)

*论文图 3：双轨多人数据生成：一条支路用脚本驱动合成，另一条拼接筛选后的真实语音，最终经统一质量门导出（原论文 Figure 3）。*

左侧脚本驱动支路围绕 32 类场景、每场景 32 个中性角色槽和 4 种说话风格构建语义角色，生成带“无重叠、反馈性插话、打断” 等提示的多轮对话并做一致性审查；随后给角色绑定彼此独立且音色互异的真实参考语音，零样本合成中英双语语音，再做裁剪、质量检查、时长校准和按并发上限排布。右侧真实语音支路先经语音活动检测（VAD）清静音、单说话人纯度与声纹可区分性筛选，再用保持、切换、打断和反馈性插话四类事件状态及真实会议转移先验组合 2–12 人时间线，最后对每个说话人施加同房间不同位置测得的房间脉冲响应（RIR），并按信噪比档位混入经音频事件检测门控的真实噪声。

底部的统一质量门检查按首次出现顺序编号、采样点级边界、重叠与独话配额、整体信号完整性，以及划分隔离和零话语复用；两路声音都导出为 16 kHz 混合波形和精确 JSON/RTTM（说话人时间段标注格式）。这里的“精确” 指由合成或拼接过程可知的金标边界，真实会议录音在声学上的复杂度仍需单独评估；合成部分对真实场景分布的覆盖偏差，原文留待单独审计。

#### 第一阶段与第二阶段的冻结边界

第一阶段是统一 64K 上下文的监督微调（SFT）。它从 Qwen3-Omni-30B-A3B-Instruct 开始，用序列打包和样本文档隔离的注意力掩码，把多条录音放入同一长上下文，并在每条录音开始时把时间重置为 0 s。对输入提示、带十进制时间标记的音频以及目标 JSON，只在助手输出位置计算掩码因果交叉熵：给定提示、音频条件和更早的目标词元，最大化下一个正确输出词元的对数概率。损失不覆盖提示、音频和输入时间标记位置，反向传播更新音频塔和混合专家语言模型；视觉塔保持冻结。生成的时间方向是因果从左到右，反向传播用于参数更新，2 个方向彼此分离。

第二阶段是强化后训练，冻结音频塔，只更新混合专家语言模型。对每个音频查询，从旧策略采样一组 G 条候选转写，利用可验证的序列级奖励计算优势；奖励覆盖输出结构合法性、转录准确度、说话人归属和时间对齐等，具体权重与完整设计留待后续论文。优化采用组序列策略优化词元级变体（GSPO-token）：保留长度归一化的序列重要性比作为整体尺度，用停止梯度隔开尺度更新，同时允许按词元分配优势；再以相对参考策略的 KL 散度惩罚和不对称裁剪区间约束更新幅度。为稳定稀疏混合专家的采样与训练一致性，还加入采样与训练路由重放（R3）和截断重要性修正（IcePOP）。

与交叉熵相比，这套后训练把说话人排列、重叠覆盖、全局时间一致性和 JSON 结构等序列级标准转成奖励信号，用于抑制“少写重叠以降低误报” 的保守解。每项奖励的数值权重、组大小 G、KL 散度系数、裁剪上下界以及 R3 与 IcePOP 的阈值留待原文补充，常见强化学习配方仅作参照。训练硬件的型号数量、步数和耗时同样留待补充，单位训练成本有待这些数据确定。

### 统一评测显示长音频重叠召回明显提升，但不同语言和场景并非全胜

#### 指标口径、参考切分与比较前提

所有公开基准都在完整时长区间内计入重叠语音，并用统一文本归一化和 MeetEval v0.4.3 评分。cpWER（拼接最小排列词错误率）和字级版 cpCER 先把参考中同一说话人的词或字按时间拼接，再对预测说话人做最优一对一匹配并计算编辑距离，除以参考总长度；它同时惩罚内容错误与说话人归属错误，时间戳对齐由下一指标单独考察。时间约束版 tcpWER/tcpCER@5s 要求预测词或字的时间落在参考对应区间向两侧各扩展 5 s 的范围内才可匹配，因此同样识别错误下，时间越漂误差越高。后文的 WER（词错误率）和 CER（字符错误率）分别按英文词级、中文汉字级计算。

DER@0.25s（0.25 秒容差下的说话人分离错误率）在每个划分内把全部录音的漏检、误报和说话人混淆时长相加，除以总有效计分时长，参考和预测边界带 ±0.25 s 容差，重叠区域也计入。ovF1（帧级重叠 F1，精确率与召回率的调和平均）只看参考和预测中说话人数 ≥2 的时间区间；SOR@0.6s（持续至少 0.6 秒重叠召回）先取持续时长 ≥0.6 s 的参考重叠事件，再在每个事件上判断预测重叠覆盖其时长是否达到比例 ≥0.5，达到才计为召回。域外开放场景中事件低于 0.6 s 的快速插话更多，论文去掉时长下限，按同一覆盖率判据报告 SOR@0s。

**DER@0.25s × 按划分池化 × 宏平均：** 按划分池化指：DER@0.25s 先在每个划分内把全部录音的漏检、误报和说话人混淆时长求和，再除以该划分的总有效计分时长；宏平均则对各划分已经池化的 DER 取等权平均，不按录音数量或总时长再加权。因此六划分宏平均不能当作把所有样本混在一起重算的全局池化值。

主评测由三组数据构成。短/长双语会议基准取自 AMI、AliMeeting、AISHELL-4 的官方测试划分：短片段为 ≤60 s 的 2,163 段，共 31.5 h，平均 52.4 s；长会话为 196 段连续约 10 分钟录音，共 32.0 h，平均 588.6 s、最长 11.9 分钟；两者共 2,359 段，活跃重叠比例均为 12.85%，含 6,239 个持续时长 ≥0.6 s 的重叠事件。NOTSOFAR-1 使用 160 段官方盲测远场单通道整场录音，每段约 6 分钟、3–7 位说话人，含 9,482 个持续时长 ≥0.6 s 的重叠事件。

域外测试集由 109 个真实录音来源剪出 133 段对话，平均 141.1 s、中位 79.0 s，其中中文 73 段、英文 60 段；说话人分离在全部 133 段上评分，转录只在 93 段边界完整样本上评分，含 35 段中文和 58 段英文。108 段带 18 种开放域场景标签，另 25 段归入未标注的通用组；识别评分允许标注中的等价口语变体并跳过标记的非语音段，所有模型用固定参考分母。

除监督微调参照行外，文中结果来自同一个检查点，并在 2,519 段公开会议录音与 133 段域外样本上采用无滑窗端到端评测；公开基准用 BF16 权重，域外用 FP8 权重。比较对象包括模块化、专用语音模型和商业多模态接口，GPT-6.3 Astra 为无外部工具的单次接口调用，Gemini 4 Neon 使用中等思考强度与 65,536 词元输出预算。Qwen3.8-Omni-Flash 与 Qwen3.1-ASR-Flash 因接口时长上限，长会话主表中省略二者；其中 300 s 上限会使 196 段长会话里的 169 段超过可处理范围。NOTSOFAR-1 上 Qwen3.1 同样因 160 段均超过 300 s 而省略，Nemotron-3.5-Transcribe 在该集只输出无时间文本，故 tcpWER@5s 项空缺。

在比较 DER 前还必须固定参考如何切分同一位说话人的停顿。粗标常把较长静默并入连续语音段，切得紧的预测会被记为漏检；不同切分阈值甚至能改变模型排名，所以参考口径本身就是公平性条件。

![原论文 Figure 4：Sensitivity of SA-ASR diarization rankings to single-speaker pause conventions.](/audio-research-portal/images/papers/2612.37240/figure-4-792a0e3975f16985.png)

*论文图 4：单说话人停顿切分差异会改变排序：参考阈值收紧使 Nemotron 从第五升至第一，而模型预测保持不变（原论文 Figure 4）。*

该图左侧示意原始粗标把一位说话人的 0.85 s 静音并入语音，右侧子图 b 则在 AMI Short 的 602 段短片段上，仅改变纯声学 FireRedVAD 的参考停顿阈值而保持模型预测不变。横轴从 Original 收紧到 600 ms、400 ms、200 ms；橙色 MOSS 和深绿色 GPT 等曲线与紫色 Nemotron 走向不同，其中 Nemotron-3.5-Transcribe 从原标注的 24.05% 第五，降到 200 ms 的 14.12% 第一，变化 9.93 个百分点。图中这条纯声学扫描不带文本边界核验，正式冻结参考还在孤立单说话人段内做保守文本边界核验，dots.scribe 在 AMI Short 上因此报告 9.54% DER@0.25s。

论文冻结的规范是切分 >600 ms 的单说话人静音，并在其他表述中把 <600 ms 的同人间隔合并；恰好等于 600 ms 时的动作留待原文说明，正文按严格大于与严格小于两侧分别表述。对照附录 A，原始参考下六划分宏平均 DER@0.25s 为 6.01%，改成 600 ms 归一参考后为 6.28%；dots.scribe 在两种参考下均为第一，Nemotron 则由 12.86% 降至 12.58%，说明归一化主要改变漏检与边界误报的分解，整体排序保持一致。NOTSOFAR-1 保留官方原始参考，域外测试集采用与主会议基准相同的 600 ms 规范。

#### 短长会话、盲测远场与开放域结果

把短片段与约 10 分钟长会话并列，可以同时看识别、说话人分离和两种重叠指标。下面的柱图按四个指标分列，上排是短片段，下排是长会话，每组包含逐数据集和宏平均柱；蓝柱对应 dots.scribe。

![原论文 Figure 5：Per-dataset and macro-average comparison across Short (≤60 s, top row) and Long (∼10 min, bottom…](/audio-research-portal/images/papers/2612.37240/figure-5-1c2ee7c632f9b61f.png)

*论文图 5：短片段与约 10 分钟会话上的逐数据集和宏平均比较，覆盖转录、分离和重叠指标（原论文 Figure 5）。*

在长会话下排的宏平均柱中，dots.scribe 在 DER 子图为约 6.0%，在 SOR 子图为约 84.7%，明显优于图中其他可见基线；短片段上排的 DER 宏平均蓝柱为约 6.5%。短片段 AISHELL-4 的 DER 子图中，Nemotron-3.5-Transcribe 的约 4.1% 略低于 dots.scribe 的约 4.5%，蓝色柱在每个子图都最低的说法与图不符；长会话下排中该例外收敛，dots.scribe 在 AISHELL-4 的 DER 约 4.4%，低于 Nemotron 的约 5.0%。

论文报告，在六个短/长划分的 2,359 段录音上，dots.scribe 的宏平均为 14.30% cpWER/cpCER、14.62% tcpWER/tcpCER@5s、6.28% DER@0.25s、76.00% ovF1 和 84.57% SOR@0.6s。从短片段宏平均移到长会话宏平均，DER 由 6.53% 降到 6.03%，cpWER/cpCER 由 14.93% 降到 13.68%，tcpWER/tcpCER@5s 由 15.13% 降到 14.12%，SOR 从 84.39% 微升到 84.74%；ovF1 则从 76.08% 微降到 75.92%。因此结论限定为时间锚定抑制长会话漂移；各指标在长片段的表现存在差异，其中 ovF1 略降。

官方盲测 NOTSOFAR-1 上，dots.scribe 得到 23.25% tcpWER@5s、22.50% cpWER、5.43% DER@0.25s、85.19% ovF1、91.90% SOR@0.6s 和 83.12% 说话人数完全正确率。MOSS-Transcribe-Diarize 的对应 tcpWER 为 29.18%、DER 为 11.09%、SOR 为 57.48%；Nemotron 的 cpWER 为 25.68%、DER 为 6.67%、SOR 为 85.41%，该集输出为无时间文本，表中 tcpWER 项空缺。GPT-6.3 Astra 的 tcpWER@5s 为 22.76%，略低于 dots.scribe，说话人数完全正确率 96.25% 更高，但 DER 为 12.25%、SOR 仅 29.57%；附录的逐例显示它把并发话语串行化，说明这里存在“转写略强、重叠保留更弱” 的权衡。

开放域 133 段上，dots.scribe 的 DER@0.25s 为 16.28%，分解为漏检 4.40%、误报 3.86%、说话人混淆 8.01%，低于 Nemotron 的 18.23% 和 MOSS 的 19.31%；ovF1 为 69.54%，SOR@0s 为 68.90%，也高于 Nemotron 的 64.26%、46.69% 和 MOSS 的 25.65%、12.07%。收益主要来自漏检由 Nemotron 的 9.80%、MOSS 的 11.52% 降到 4.40%，代价是说话人混淆 8.01% 高于 Nemotron 的 6.01% 和 MOSS 的 5.50%，误报 3.86% 也更高。这组结果把“更愿意写并发话语” 与“更容易混淆说话人” 同时暴露出来。

转录按语言分开：在 93 段边界完整样本里，英文 58 段的说话人归属 cpWER 为 15.42%，优于 MOSS 的 20.78%，但说话人无关 WER 为 17.87%，MOSS 为 17.78%，两者接近且 MOSS 略低 0.09 个百分点；中文 35 段的 CER 为 16.01%，优于 MOSS 的 19.31%，但 cpCER 为 33.86%，高于 MOSS 的 32.15%。按 8 类开放场景看，dots.scribe 在 7 类取得较低 DER；19 段综艺与群像剧由 MOSS 领先，MOSS 为 36.92%，dots.scribe 为 43.53%，原文归因于快速镜头切换和画外音带来的更高说话人混淆。

#### 单说话人回归、长上下文鲁棒性与未胜出范围

把多人对话模型用于单人音频时，一个现实风险是凭空拆出多个说话人。论文在 LibriSpeech test-clean/test-other、AISHELL-1 与 AISHELL-2 的 17,735 条官方测试话语上比较纯识别提示与生产用说话人 JSON 提示。JSON 提示下的 WER/CER 分别为 1.56%/3.11%、1.68%/2.73%；与纯识别提示的 1.54%/3.44%、1.56%/2.61% 相比，test-other 改善 0.33 个百分点，其余三项相差 0.02–0.12 个百分点。所有话语 JSON 合法率 100.0%、零长度截断，单说话人命中率 99.65%，误拆为说话人数 ≥2 的比例 0.35%；其中中文两套各 0.04%，英文约 0.61%–1.40%。

长上下文检验把标注片段的同一来源音频向前后补足到 2、4、6、8、10 分钟，只对原片段和原标注计分，并只保留足以构造全部 5 种长度的 71 段。dots.scribe 的 DER@0.25s 从原片段到 10 分钟输入由 9.66% 降到 8.83%，MOSS 与 Nemotron 分别上升 0.51 和 0.94 个百分点；在 58 段全部 5 种长度均完整输出的子集上，dots.scribe 从 7.96% 到 7.91% 基本持平，两个基线仍分别上升 0.56 和 0.61 个百分点。所有原长与扩展输入中，dots.scribe 均输出合法 JSON 且零长度截断，MOSS 有 9 次、Nemotron 有 32 次截断。

这些数字同时限定了结论强度。原文披露集中在点估计，重复训练的随机种子、置信区间、统计显著性检验与人工听测均留待补充；因此小幅差异的统计必然性仍待验证。其他需并列看待的领先项包括：NOTSOFAR-1 上 GPT-6.3 Astra 的 tcpWER@5s 与说话人数完全正确率更高；开放域中文 cpCER 和综艺群像类的 DER 由 MOSS 更低；英文说话人无关 WER 也由 MOSS 略低。它们与高重叠召回收益并列，说明模型选择取决于任务是更重“保留并发话语” 还是更重“避免说话人混淆和人数误判”。

### 消融显示十进制时间锚点在长会话上更稳，但强化学习各稳定组件尚未单独拆开

#### 时间标记形式的受控对照

时间标记的对照属于 Qwen3-Omni-30B-A3B-Instruct 上的受控试点，位于完整监督微调和强化学习之前，并使用匹配的数据子集与训练日程。评测集是 AMI Short 的 602 段 ≤60 s 片段与 AMI Long 的 56 段约 10 分钟会话，统一采用 600 ms 参考规范。3 种输入布局分别是：连续音频配合标准旋转位置编码的时间表示；每 2 秒插入一个新增的专用 AUD_TICK 词元并把词表增加 1、相应切片语言模型输出头；以及每 2 秒插入原生十进制数字串。

在无时间标记的布局下，AMI Short 的 cpWER 与 DER@0.25s 为 21.85% 和 19.64%，AMI Long 恶化到 35.11% 和 29.72%。随机初始化的 AUD_TICK 在短片段上把 cpWER 抬到 23.19%，DER 为 19.37%；长会话为 29.67% 和 23.70%。原生十进制时间戳方案在短片段为 21.11% 和 19.12%，在长会话为 26.47% 和 21.76%。相对无标记，长会话 cpWER 与 DER 分别低 8.64 和 7.96 个百分点；相对专用时间词元，分别低 3.20 和 1.94 个百分点。这里能隔离的是时间表示形式的效果，样本只覆盖 AMI，多次运行的方差留待补充。

#### 强化后训练与仍缺失的分项证据

在同一监督微调基线上开启完整强化后训练后，六个短/长划分的宏平均 DER@0.25s 从 12.10% 降到 6.28%，cpWER/cpCER 从 18.30% 降到 14.30%，下降 4.00 个百分点；ovF1 从 58.70% 升到 76.00%，增加 17.30 个百分点；SOR@0.6s 从 55.28% 升到 84.57%，增加 29.29 个百分点。监督微调阶段的 17 次重复输出型截断也全部消失。收益最突出的是持续重叠召回，说明奖励确实把模型从“少写重叠” 的保守区域拉了出来，同时只在词错误率上做小幅微调的解释与 DER、cpWER 同步下降的结果相容度有限；DER 与 cpWER 同时下降，收益归因限于整套组合。

分项隔离证据的披露范围同样明确：原文报告的是 GSPO-token 加 R3、IcePOP 的联合效果，分别关闭 R3、IcePOP 或某个奖励项的消融留待后续；各稳定组件和奖励分量的独立贡献有待分项实验。奖励的完整定义、优势构造与数据选择留待后续论文，组大小、KL 散度系数、裁剪上下界和硬件成本的具体数值留待补充；置信区间与随机种子同样留待补充。现有消融的结论范围限于该试点数据和该训练日程，十进制标记与完整后训练在该设置下优于所给对照，向所有语料迁移的固定增益仍待验证。

### 单次全上下文带来跨轮收益，也把时长、流式与说话人混淆留在边界之外

#### 精度与场景上的代价

模型在开放域表现出的主要短板是说话人混淆和说话人数判断。原文指出，在表达更自由、音色接近或密集插话的媒体对话中，主动保留快速重叠会提高说话人混淆；域外分解中的混淆率也确实高于 Nemotron-3.5-Transcribe 与 MOSS-Transcribe-Diarize。远场混响房间里的说话人数完全正确率仍低于领先商业多模态系统，词元级时间戳在紧凑换人边界上较专用帧级说话人分离器粗，表现为更高的边界误报；中文说话人归属 cpCER 和综艺群像类场景也由基线上领先。这些都是保留重叠策略需要付出的归属与误报代价。

范围上，模型主要面向 2–8 人、英语和普通话对话；64K 词元上下文把单次全上下文推理限制在估计 25–30 分钟，并说明更大规模人群时精度下降。当前版本面向完整录音离线处理，低延迟流式输出与小时级原生建模列入后续方向；论文也把更广语言和方言支持列为后续方向。超过窗口时应采用可选分块流程，以符合原设计边界。

#### 工程选型与复现前提

时长和延迟的工程选择很直接：分钟级离线录音可用单次全上下文，保留跨轮说话人一致性；小时级录音必须借助可选分块流程，先按停顿对齐切成块，再用 WeSpeaker 嵌入与 PLDA-VBx 做全局身份统一。分块会丢失跨块联合上下文，且前级分段与聚类误差会传播到最终结果，该可选流程的量化延迟、错误率与显存数据留待补充，主结果仍以单次推理指标为准。

现有部署材料确认单 GPU 上 BF16 或 FP8 两种精度可用；RTF（实时因子）、TTFA（首个输出时延）、单条时延、吞吐和显存的数值均留待披露，现有材料支持的认识是分钟级录音的离线单次推理，实时性的量化结论需补充数据。训练侧 GPU/TPU 型号数量、步数、耗时和完整奖励权重同样留待补充，训练预算有待这些数据估算。

公开状态需要分清三件事。作者代码仓库当前可访问，README 覆盖安装与推理但完整度标注为部分；模型资源集合页当前可访问；第三方演示页可访问。模型被论文称为开放权重，短片段/长会话评测集、对齐标注和评测脚本也已公开，完整奖励设计仍待后续论文，训练数据和算力清单的公开范围有限。因此可以复现文档化的推理入口与部分评测，端到端重训同一检查点的依据仍待补强；小时级可选流程与完整系统级直接运行的证据也有待补充。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入是 16 kHz 单声道波形，前端取 100 Hz 的 128 维 log-Mel 特征（帧间隔 10 ms，窗长原文未披露）；完整 1 秒跨度投影为 13 个音频嵌入，2 秒块为 26 个，并在每个非空 2 秒块前插入原生十进制秒标记，标记间隔 2 s。输出时间戳分辨率 0.01 s、保留 2 位小数；主模型为全上下文非流式单次推理，未定义流式前瞻窗口，码率、RTF（实时因子）与 TTFA（首个输出时延）原文未披露。
- **训练与评测数据**：训练来源包括无人工转写的大规模中英双语语音、仅使用官方训练划分的公开多人语料 AMI、AliMeeting、AISHELL-4、DiPCo 与 NOTSOFAR-1，以及双轨合成数据和最长 22 分钟的自动整理多人录音；开发与测试划分的录音和说话人均未进入训练。各来源总时长、配比与说话人数分布原文未披露。
- **算力与训练耗时**：训练所用 GPU/TPU 型号、数量、步数与耗时原文未披露；推理说明可在单 GPU 上以 BF16 或 FP8 经 vLLM 作为服务端点。未披露 RTF（实时因子）、TTFA（首个输出时延）、显存占用或单位训练成本。
- **核心超参数与配置**：初值为 Qwen3-Omni-30B-A3B-Instruct；音频塔 0.65B、32 层、d=1,280、20 头、前馈网络 5,120；语言模型 30B 总参数、3B 激活、48 层、d=2,048、分组查询注意力 32Q/4KV、128 个专家取 8 个；上下文 65,536 个位置，词表 152,064。第一阶段联合更新音频塔与语言模型，第二阶段冻结音频塔只更新语言模型；视觉塔冻结。GSPO-token 的组大小、KL 散度系数、裁剪上下界、学习率、批大小与采样温度原文未披露。
- **推理速度与部署开销**：每次录音单次全上下文推理，不使用滑动窗口；64K 上下文下的实际范围估计为 25–30 分钟，主要面向 2–8 人。每个词元只激活 3B 参数，可在单 GPU 用 BF16 或 FP8 经 vLLM 服务；RTF（实时因子）、TTFA（首个输出时延）、单条延迟与显存占用原文未披露。
- **开源产物与协议状态**：作者代码仓库当前可访问，README 覆盖安装与推理且完整度标注为部分；模型资源集合页当前可访问，第三方演示页当前可访问；短片段/长会话评测集、对齐标注与评测脚本公开。论文称模型为开放权重，但完整奖励设计和训练数据清单未披露；许可条款与全部复现实验细节未在论文中说明。
- **附录与补充材料要点**：附录 A 比较未改原始参考与 600 ms 归一参考下的 DER 分解及排序稳定性；附录 B 给出固定任务提示、JSON 字段约束和重叠片段示例；附录 C 对一段盲测远场重叠对话做逐字对比，展示串行输出与重叠输出的差异。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.37240v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：同一最终检查点在六个公开会议划分上把 DER@0.25s 由 Full SFT 的 12.10% 降至 6.28%，并把 SOR@0.6s 由 55.28% 升至 84.57%，长会话保持能力有直接对照支撑。

- 核心优势：模型以 64K 上下文直接输出含起止时间和重叠区间的 JSON，交错十进制秒标记不扩词表，并用 GSPO-token、R3 和 IcePOP 完成 MoE 语言模型后训练。

- 核心优势：官方盲测 NOTSOFAR-1 上取得 5.43% 的 DER@0.25s 与 91.90% 的 SOR@0.6s，分离和持续重叠列领先同表系统；但 tcpWER@5s 为 23.25%，高于 GPT-6.3 Astra 的 22.76%。

- 主要短板：并非全指标最优：NOTSOFAR-1 的 tcpWER@5s 和说话人数完全正确率落后于 GPT-6.3 Astra，开放域中文 cpCER 及某个综艺类别的 DER 也落后于 MOSS。

- 主要短板：GSPO-token 奖励权重、优势构造、R3、IcePOP 及双轨合成数据缺少逐组件消融，且报告未给统计显著性、重采样区间或多随机种子误差，不能把整体后训练收益唯一归因。

- 主要短板：当前仅支持离线整段处理，账本未提供 RTF、首词时延、吞吐、显存或功耗实测；约 25–30 分钟只是 64K 上下文容量估算，小时级输入还需额外的停顿分块和聚类管线。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
