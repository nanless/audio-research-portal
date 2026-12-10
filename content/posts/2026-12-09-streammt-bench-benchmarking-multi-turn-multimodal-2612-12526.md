---
title: "StreamMT-Bench: Benchmarking Multi-Turn Multimodal Dialogue over Long-Horizon Video Streams"
date: 2026-12-09
draft: false
tags: [音视频问答, 基准设计, 基准测试, 音视频]
categories: [论文速递]
description: "StreamMT-Bench 把 548 个视频组织为事件图并用蒙特卡洛树搜索生成 817 个带时间戳多轮长回答对话，在流式评测中发现结构化记忆以 4K 词元达到均匀采样 16K 词元的 F1 且延迟更低，但双模态增益与历史利用仍依赖组织方式且最优 F1 仅 35.32%。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12526"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频直播中多轮长回答如何同时记住画面、语音与对话"
paper_digest_original_title: "StreamMT-Bench: Benchmarking Multi-Turn Multimodal Dialogue over Long-Horizon Video Streams"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12526v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12526v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12526v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "StreamMT-Bench 把 548 个视频组织为事件图并用蒙特卡洛树搜索生成 817 个带时间戳多轮长回答对话，在流式评测中发现结构化记忆以 4K 词元达到均匀采样 16K 词元的 F1 且延迟更低，但双模态增益与历史利用仍依赖组织方式且最优 F1 仅 35.32%。"
paper_digest_reader_sections: [{"heading":"长视频直播中多轮长回答为何难以同时顾及画面、语音与对话","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从长视频到带时间戳对话：事件切分、事件图与搜索总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视频事件图与蒙特卡洛树搜索如何产生连贯且覆盖全片的对话","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流式评测如何限制可见证据并用原子事实衡量召回率与精确率","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果：结构化记忆以更少上下文实现更高 F1 与更低延迟","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态互补、对话历史与视频时长的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与面向部署的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Osaka"],"name":"Junhao Chen"},{"affiliations":["The University of Osaka"],"name":"Bowen Wang"},{"affiliations":["The University of Osaka"],"name":"Zhiqian Yang"},{"affiliations":["The University of Osaka"],"name":"Yupei Guo"},{"affiliations":["Mitsubishi Electric Corporation"],"name":"Misato Naito"},{"affiliations":["Mitsubishi Electric Corporation"],"name":"Ken Miyamoto"},{"affiliations":["AIST"],"name":"Shotaro Miwa"},{"affiliations":["The University of Osaka"],"name":"Yuta Nakashima"}]
paper_digest_abstract_sha256: "08939f63ad4626d7c783a3c50cc653a720d1bb56ab344a7d3f9cf2fdc8c5a4fd"
paper_digest_sidecars: {"citation.bib":{"sha256":"1f3dee32d6de70315443b6029f872ef4432368ecbdf82078ed54c2d073231710","url":"/audio-research-portal/client/papers/2026-12-09/2612-12526/citation.bib"},"citation.json":{"sha256":"37abe79649d5a6d2f07fcb30c98173312413e80f5636e274a4d84c1bbea46fef","url":"/audio-research-portal/client/papers/2026-12-09/2612-12526/citation.json"},"citation.ris":{"sha256":"caeb4408261574be7513b58bcec4534ebc85d86a27facb942044ce768bdfb71b","url":"/audio-research-portal/client/papers/2026-12-09/2612-12526/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a14fcecc6445bddb152453d4f2c017ab1274a6ee0f9627efb557f3563bee24a0","url":"/audio-research-portal/client/papers/2026-12-09/2612-12526/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "96cf63c40ff7c1cf856ba15f6dabb79fe15e2548ded48556bb72b6541a2b435e"
paper_digest_api_reader_plan_sha256: "752e04c8abb5d88548f507bfd59f8566246401a7b3686beff4aa6d9153bcdbd1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "60821c2891d59753f1822016a9f771ab315e773a4a33d52d5f85c6694f5746e8"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "d8c0e7729e29569ce8e324404eaebac2f10e7b8329fa51e127bfb90cf5de0d88"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "215c9c257dc925ede34bed7be39d8ee7aa57d29ac142323a2cf2706d98556c23"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c94244eaa80428acd5df29254c0cd9fd46f4884353b374f775401bdec165e5c3"
paper_digest_api_reader_resource_count: 8
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长视频直播中多轮长回答如何同时记住画面、语音与对话

> 英文题目：*[StreamMT-Bench: Benchmarking Multi-Turn Multimodal Dialogue over Long-Horizon Video Streams](https://arxiv.org/abs/2612.12526v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Junhao Chen：The University of Osaka
- Bowen Wang：The University of Osaka
- Zhiqian Yang：The University of Osaka
- Yupei Guo：The University of Osaka
- Misato Naito：Mitsubishi Electric Corporation
- Ken Miyamoto：Mitsubishi Electric Corporation
- Shotaro Miwa：AIST
- Yuta Nakashima：The University of Osaka

## 📌 核心摘要

**问题与瓶颈：** 目标助手需要在长视频播放过程中持续跟随活动，在每个提问时刻仅用截至该时刻可见的画面与可听的口语内容回答多轮长文本问题。现有流式评测多为单轮短答或缺少语音，离线长视频评测则一次性给出完整视频，无法检验随时间积累的证据、跨轮指代与视觉口语融合。根本困难在于可用前缀单调增长而均匀采样在视频变长时变稀疏，相关证据易被无关观测稀释，而前轮回答中的错误还会污染后续上下文。

**核心思路与方法架构：** 核心洞察是把长流评估拆为离线可控对话构造与在线前缀受限评测，用事件图保证时间覆盖、用可检索记忆对抗稀疏采样失效。构造流从 548 个视频共 491.5 小时起步，先按语音识别语句与静音间隔铺满时间轴，以 16 秒窗口、8 秒步长累积完整语音单元并生成多模态描述，再由大语言模型按叙述连续性合并为带起止时间的事件。事件内抽取主谓宾三元组并筛选关键实体，在事件内建事实边、在跨事件共享实体间建链接形成视频事件图，蒙特卡洛树搜索在图上选择移动与提问动作生成问答，奖励为 \(J(\mathcal{Z})=0.7J_{qual}(\mathcal{Z})+0.3J_{time}(\mathcal{Z})\)，兼顾对话质量与时间覆盖。评测时仅回放提问时间戳之前的视觉与语音前缀并携带模型自身前轮回答，在冻结开源骨干上以 4,096 tokens 上下文与 2,048 tokens 答案上限做免训练推理，用 Qwen3.5-9B 分解原子事实并做双向蕴含判断得到召回率、精确率与 F1，同时统计请求处理延迟。

**关键实验与核心代价：** 在 817 个对话与 3,286 个轮次的主评测中， Qwen3.5-9B 在 Vision + ASR 输入下 StreamChat 的 F1 为 34.99%，高于 Uniform 的 23.75%，两者请求处理延迟（request processing delay，RPD，越低越好 ↓）分别为 11.553 s 与 11.078 s。即使仅用 4K tokens， StreamChat 的 F1 为 34.99%，仍达到或超过 Uniform 在 16K tokens 下的 32.33%，而后者延迟为 29.589 s。模态消融中 StreamChat 联合输入的 F1 为 34.99%，高于仅语音的 29.64% 与仅视觉的 20.42%，而 Uniform 以仅语音的 27.09% 为最高，加入视觉后降至 23.75%。历史消融中 StreamChat 使用参考答案历史的 F1 为 36.18%，高于使用自身历史的 34.99% 与无历史的 35.67%，自历史几乎无增益。

**适用边界与深读导览：** 结论成立前提是视频长于 20 分钟、平均 53.8 分钟、覆盖 9 个公开来源与 16 个类别且带有可转写语音，评测使用 Whisper 转写或原生音频切片、固定对话预算与单机延迟测量。超出该范围的短视频、无语音视频、其他语言分布或不同硬件延迟结论可能变化，视觉专用切分中框架排序已经反转。深读时值得紧盯三处权衡，即记忆组织如何同时改变召回完整性与延迟，语音与视觉在检索时是互补还是相互挤占，以及前轮错误沿轮次传播的条件。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/3244we/StreamMT-Bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3.5-9B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3.8-27B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/google/gemma-4-12B-it> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/lmms-lab/LongVA-7B-DPO> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Catalan258/VST-7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3.5-27B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/openai/whisper-large-v3-turbo> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频直播中多轮长回答为何难以同时顾及画面、语音与对话

设想一位会议助手跟随一场持续近 1 小时的讨论，它需要同时看清幻灯片与发言人动作，听清发言内容，并在不同时刻回答参会者的追问，可穿戴伴随与操作指导也有相同形态的需求，这类任务的输入是随播放不断到达的视觉帧与语音流，输出是在每个提问时间戳上给出的句子级自由文本长回答，回答还可引用此前的对话，难点在于证据随时间累积且分散在不同模态与轮次中，模型必须在只能使用提问时刻之前证据的前提下完成整合。

为看清已有评测的缺口，下表对比十个代表性视频基准在平均时长、是否流式、是否多轮、是否包含语音与是否要求长回答五个维度的取值，表中时长以分钟为单位，流式指提问时只能使用此前视频，多轮指同一视频内存在关联的连续提问，对比显示了同时满足五项的空位，也为后文理解 StreamMT-Bench 的定位提供依据。

| Benchmark | Duration (min) | Stream -ing | Multi- turn | Audio/ speech | Long- form |
| --- | --- | --- | --- | --- | --- |
| LongShOTBench [19] | 41.3 | ✗ | ✓ | ✓ | ✓ |
| OVO-Bench [24] | 6.0 | ✓ | ✗ | ✗ | ✗ |
| OmniStarPro [36] | 34.7 | ✓ | ✓ | ✗ | ✓ |
| StreamMT-Bench | 53.8 | ✓ | ✓ | ✓ | ✓ |

从精简子表可见，离线长视频基准时长可达 41.3 分钟但不支持流式，流式基准多为 6.0 分钟以内的短视频，OmniStarPro 虽达 34.7 分钟并支持流式与多轮却缺少语音，StreamMT-Bench 以 53.8 分钟的平均时长同时满足流式、多轮、语音与长回答四项，原文完整 Table 1（本精简表未列出）还包含 Video-MME 与 LVOmniBench 等行的完整取值，精简表仅展示其中五行的对照，结论是此前工作无法检验助手在长时直播中持续对话的能力。

StreamMT-Bench 为填补该空位而构建，它包含 548 个视频共 491.5 小时，平均 53.8 分钟，中位 43.5 分钟，最长 3.7 小时，覆盖 16 个内容类别与 9 个公开来源，最终得到 817 个对话共 3,286 个问答轮次，平均每个对话 4.02 轮，取值范围为 3 轮至 10 轮，评测时模型在每个时间戳只能使用此前画面与语音，并携带自身此前的问答作为历史，这就把记忆组织、跨模态整合与多轮可靠性的压力同时暴露出来。

### 从长视频到带时间戳对话：事件切分、事件图与搜索总览

与最接近的既有工作相比，StreamMT-Bench 的实质增量不是简单加长视频，而是把长视频切分为带时间戳的事件，再用事件图显式记录事实与跨事件共享实体，并用搜索在图上规划提问时机与话题衔接，信号规格上原文披露视频窗口最长 16 秒且按语音边界对齐，每个窗口取 32 个均匀采样帧，语音经自动语音识别得到带时间戳文本，原生音频评测则使用 16 kHz 片段并以 6 秒窗口与采样帧对齐，特征维度原文未披露。

为建立端到端印象，先看总体构建流程图，左侧从帧与语音经视觉语言模型描述与大语言模型合并得到事件与三元组，右侧展示在事件图上经选择、扩展、模拟与回传完成 100 次迭代搜索并输出带时间戳对话的闭环，理解该闭环有助于后文跟随 1 秒样本的张量变化与提问时间戳的单调性。

[![原论文 Figure 2：Overview of StreamMT-Bench construction: (a) construction of the video event graph from events…](https://arxiv.org/html/2612.12526v1/streammt_overview.png)](https://arxiv.org/html/2612.12526v1/streammt_overview.png)

*论文图 2：从帧与语音到事件图再到搜索输出带时间戳对话的总体构建流程（原论文 Figure 2）。*

图中左侧箭头表明视频语言描述是事件的唯一内容来源，事件再经三元组抽取形成事件图，右侧循环表明每次迭代先按置信上限分数挑选前沿节点，再尝试未走过的移动或跳转，模拟阶段按策略决定继续、提问或停止，有效性检查与大语言模型质量分加时间覆盖分共同决定奖励并回传更新访问计数，最终保留奖励并列最高的合法对话，该设计把对话质量与时间覆盖同时纳入优化目标。

以 1 秒新到达的音视频为例，它首先被归入按语音与静音边界切分的窗口，窗口描述与此前事件摘要共同决定下一个事件边界，事件构建可写成紧凑形式，式中 \(E_{k}\) 表示第 \(k\) 个事件，\(S_{\lt k}\) 表示此前事件摘要集合，\(d_{\geq j}\) 表示从第 \(j\) 个窗口描述起的待处理描述序列，输出包含起止时间 \(\tau_{s,k}\) 与 \(\tau_{e,k}\)、摘要 \(s_{k}\) 与细节 \(x_{k}\)，张量形状与编码维度原文未披露，此处只强调时间对齐与单调推进。

\[E_{k}=\mathcal{F}_{\mathrm{event}}(\mathcal{S}_{\lt k},d_{\geq j}),\]

该式的直觉是事件不是按固定时长切分，而是让大语言模型在观察叙述人与场景连续性的前提下选择边界，当前面摘要已覆盖同一叙述线索时倾向于延长事件，遇到说话人或目标突变时倾向于截断，若待处理描述为空或超出输入预算则无法推进，输出的事件直接决定后续三元组抽取与提问时间戳，构建阶段使用的 Qwen3.5-27B 仅用于描述、合并、抽取与评分而不更新权重，评测阶段各流式框架以冻结骨干进行增量记忆更新并在问题到达时生成至多 2,048 个新词元。

### 视频事件图与蒙特卡洛树搜索如何产生连贯且覆盖全片的对话

视频事件图把同一实体在不同事件中的出现区分建模，节点记为 \(v\) 即实体 \(e\) 在事件 \(E_{k}\) 中的出现并继承该事件时间区间，事实边来自同一事件内的主谓宾三元组，共享实体链接把属于遍历子集 \(C\) 的重要实体的跨事件出现连接起来，关键实体 \(K\) 按频率、覆盖度与主语比例选出前 100 名，遍历子集取其中排名靠前的一半且不少于 20 个，这种表示既保留事件内细节又提供跨越数十分钟的跳转线索。

为看清移动与跳转的区别，先读事件图局部示例图，图中横向为 E1、E3、E4 与 E7 四个事件，纵向为关键实体与普通实体的节点连线，橙色箭头为实际搜索游走，虚线为共享实体链接，底部徽章标出提问时刻，理解该游走有助于把握时间戳为何单调递增。

[![原论文 Figure 3：Excerpt of the video event graph for the example video in Figure 2, with the walk that produced…](https://arxiv.org/html/2612.12526v1/streammt_event_graph.png)](https://arxiv.org/html/2612.12526v1/streammt_event_graph.png)

*论文图 3：示例视频的事件图局部与产生对话的搜索游走及提问时刻（原论文 Figure 3）。*

图中搜索游走包含 E1→E3、E3→E4、E4→E7 三次跨事件跳转与事件内多次移动，具体为从 E1 跳转至 E3，再从 E3 跳转至 E4，最后从 E4 跳转至 E7，事件内则沿事实边在秃顶男子、浅色连衣裙女子与浅色西装男子等节点间移动，虚线省略了两步移动，提问徽章显示 Q1 在 02:12 提出，Q2 至 Q4 同在 10:48 提出，Q5 至 Q6 同在 15:18 提出，Q7 至 Q8 同在 21:56 提出，即使游走回到早期事件，已见视频时间仍取最大值，保证时间戳永不倒退。

对话搜索的整体奖励在有效性通过后由质量分与时间覆盖分加权得到，式中 \(Z\) 表示候选对话，\(J_{qual}\) 为 6 维质量分的加权归一化，\(J_{time}\) 由时间跨度、十分位覆盖与间隔均匀性加权得到，权重分别为 0.7 与 0.3，质量分中相关性与连贯性占双倍权重，任一有效性检查失败则质量分置零但仍保留时间覆盖项。

\[J(\mathcal{Z})=0.7J_{\mathrm{qual}}(\mathcal{Z})+0.3J_{\mathrm{time}}(\mathcal{Z}).\]

该加权的直觉是仅优化质量会把提问挤在信息密集的短区间内，因此用时间项奖励跨越全片的提问分布，若所有提问集中于同一分钟则时间项接近零，若均匀覆盖十个等长分箱则接近一，奖励经回传累积为 \(Q(v)\) 并与访问计数 \(c(v)\) 共同计算置信上限分数以平衡利用与探索，每视频运行 100 次迭代，每次模拟至多 30 个图步骤与 10 个对话轮次，连续 15 步不提问则提前停止，最终保留奖励并列最高的合法对话。

### 流式评测如何限制可见证据并用原子事实衡量召回率与精确率

评测按时间戳重放对话，问题 \(q_{t}\) 在时刻 \(\tau_{t}\) 提出时模型只能使用此前视觉观察与对齐语音，连续同时间戳问题不推进流，对话历史采用自身此前的提问与回答而非参考答案，并经选择性管理器压缩至 1,200 个字符以内，视频证据按 4,096 词元预算分配，回答至多生成 2,048 个新词元，这种自身历史设置使错误有机会向后传播，从而检验多轮可靠性。

长回答无法用词面匹配衡量，因此把参考答案与模型回答分别分解为原子事实集合，记 \(A_{t}\) 为参考答案的事实集，\(\hat{A}_{t}\) 为模型回答的事实集，\(A_{t,+}\) 为被模型回答支撑的参考事实，\(\hat{A}_{t,+}\) 为被参考答案支撑的预测事实，召回率 \(R\) 与精确率 \(P\) 分别在对话内跨轮池化后求和再相除，\(F1\) 为二者的调和平均并在对话间等权平均。

\[R=\frac{\sum_{t=1}^{T}|\mathcal{A}_{t,+}|}{\sum_{t=1}^{T}|\mathcal{A}_{t}|},\qquad P=\frac{\sum_{t=1}^{T}|\hat{\mathcal{A}}_{t,+}|}{\sum_{t=1}^{T}|\hat{\mathcal{A}}_{t}|}.\]

该定义的物理直觉是召回率衡量参考事实中有多少被覆盖，精确率衡量模型事实中有多少被支撑，二者共同惩罚漏答与编造，若模型回答为空或全部失败则该对话精确率与 F1 置零，若模型冗长但多为无关陈述则召回率可能尚可而精确率显著走低，分解与蕴含判断均由 Qwen3.5-9B 完成，响应延迟 RPD 只计问题到达后到首词元的时间并排除播放期间已完成的计算，VST 的延迟则用因果虚拟时钟估计。

语音接入按骨干能力区分，Qwen 与 LongVA 系列接收 Whisper turbo 转写的带时间戳文本并以 6 秒窗口与采样帧对齐，Gemma4-12B 直接接收 11 个原始音视频采样与每帧中心 6 秒音频，检索型框架按 196 词元或 64 词元分块配额选取视觉与语音块，StreamChat 按 220 词元记忆块保留至多 4 个短期与 12 个长期块，所有实验在 8 张 NVIDIA RTX A6000 上完成，较小模型每进程占 1 张卡，Qwen3.8-27B 每进程占 2 张卡。

### 主结果：结构化记忆以更少上下文实现更高 F1 与更低延迟

主比较固定 4,096 词元视频证据与自身历史，在 817 个对话与 3,286 个轮次上报告召回率、精确率、F1 与 RPD，覆盖 Qwen3.5-9B、Qwen3.8-27B 与 Gemma4-12B 三组骨干及均匀采样与结构化记忆等 5 种流式框架，下表精简为均匀采样与 StreamChat 在各骨干上的对照以突出记忆组织的作用。

| Metric | Qwen3.5-9B Vision + ASR Unif. | Qwen3.5-9B Vision + ASR SC | Qwen3.8-27B Vision + ASR Unif. | Qwen3.8-27B Vision + ASR SC | Gemma4-12B Vision + Audio Unif. | Gemma4-12B Vision + Audio SC | Others Vision + ASR SC | Others Vision + ASR VST |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Recall (%) ↑ | 25.47 | 44.03 | 23.74 | 39.66 | 19.21 | 18.13 | 24.11 | 24.54 |
| Precision (%) ↑ | 25.89 | 31.04 | 31.98 | 34.71 | 32.19 | 32.83 | 40.49 | 55.66 |
| F1 (%) ↑ | 23.75 | 34.99 | 25.17 | 35.32 | 22.05 | 21.37 | 27.65 | 32.13 |
| RPD (s) ↓ | 11.078 | 11.553 | 18.873 | 17.702 | 9.224 | 4.737 | 6.715 | 5.043 |

精简表显示 StreamChat 在两个 Qwen 骨干上 F1 最高，Qwen3.5-9B 上 StreamChat 以 44.03% 召回率、31.04% 精确率与 34.99% F1 超过均匀采样的 25.47%、25.89% 与 23.75%，两者 RPD 分别为 11.553 秒与 11.078 秒基本相当，Qwen3.8-27B 上差距为 35.32% 相比 25.17% 高 10.2 个百分点，即使最优也仅覆盖不足半数参考事实，原文完整 Table 2（本精简表未列出）还包含 ReKV 等三列的取值，其趋势为 Response-G1 次高但延迟最长。

为理解上下文量与延迟的权衡，看 F1 随 RPD 变化与时长分组变化图，图中橙色方块为 StreamChat，蓝色圆点为均匀采样，线型区分 Qwen3.5-9B、Qwen3.8-27B 与 Gemma4-12B，横轴为对数刻度的 RPD，灰色阶梯为帕累托前沿，理解前沿位置有助于判断增加词元是否值得。

[![原论文 Figure 5：Effect of context capacity and video duration.](https://arxiv.org/html/2612.12526v1/capacity_duration.svg)](https://arxiv.org/html/2612.12526v1/capacity_duration.svg)

*论文图 5：上下文容量与视频时长对 F1 与响应延迟的影响及帕累托前沿（原论文 Figure 5）。*

图 5（a）显示增加上下文通常提升 F1 但也推高 RPD，而所有位于帕累托前沿的配置均来自 StreamChat，且 StreamChat 以 4K 词元即可达到或超过均匀采样 16K 词元的 F1，例如 Qwen3.5-9B 上 StreamChat 4K 为 34.99%，均匀采样 16K 为 32.33%，前者 RPD 为 11.553 秒远低于后者的 29.589 秒，图 5（b）显示均匀采样随视频变长而 F1 下滑，StreamChat 则无一致下滑趋势，表明组织方式比单纯增加容量更关键。

反例同样重要，Gemma4-12B 上 StreamChat 的 21.37% F1 略低于均匀采样的 22.05%，但 RPD 从 9.224 秒降至 4.737 秒，VST 以不同骨干取得 32.13% F1 与 5.043 秒延迟，说明框架排序依赖骨干与输入模态，不存在跨条件全面领先，任何全面高于的表述都与像素中的例外相矛盾。

### 模态互补、对话历史与视频时长的消融证据

为检验画面与语音各自的贡献，对比视觉加语音、仅语音、仅视觉与仅对话文本 4 种输入，下表精简为均匀采样与 StreamChat 在 Qwen3.5-9B 上的关键行，完整行列以原文为准，表中召回率与精确率均以 % 为单位且方向均为越高越好，仅对话文本用于检验不看视频能否作答，精简表保留了最能说明互补与缺失代价的行。

| Input | Recall(%) ↑ | Precision(%) ↑ | F1(%) ↑ |
| --- | --- | --- | --- |
| Vision + ASR | 25.47 | 25.89 | 23.75 |
| ASR only | 29.54 | 28.32 | 27.09 |
| Dialogue text only | 15.01 | 12.36 | 11.34 |
| Vision + ASR | 44.03 | 31.04 | 34.99 |
| ASR only | 34.66 | 28.71 | 29.64 |
| Vision only | 22.7 | 22.05 | 20.42 |

均匀采样在仅语音时 F1 为 27.09% 反而高于视觉加语音的 23.75%，而 StreamChat 在视觉加语音时达 34.99% 高于仅语音的 29.64% 与仅视觉的 20.42%，仅对话文本在均匀采样上仅 11.34% F1，说明问题必须依赖视频证据且双模态互补能否兑现取决于记忆组织，接下来看对话历史是否总有帮助。

| History /Manager | Uniform F1 ↑ | StreamChat F1 ↑ |
| --- | --- | --- |
| Self / Selective | 23.75 | 34.99 |
| Ref. / Selective | 24.87 | 36.18 |
| None / None | 23.77 | 35.67 |
| Self / Selective | 25.17 | 35.32 |
| Ref. / Selective | 26.51 | 36.75 |
| None / None | 24.25 | 35.23 |

历史消融显示参考答案历史一致提升 F1，例如 Qwen3.5-9B 上 StreamChat 从自身历史的 34.99% 升至参考历史的 36.18%，而自身历史与无历史的 35.67% 相比几乎无增益甚至略低，Qwen3.8-27B 上规律相同，说明错误会沿轮次传播，为理解流式限制，再看均匀采样在流式与离线访问下的对比图，图中颜色区分流式与离线，形状区分骨干，数字为离线相对流式的百分点变化。

[![原论文 Figure 6：Streaming versus offline access with Uniform.](https://arxiv.org/html/2612.12526v1/streaming_offline_merged.svg)](https://arxiv.org/html/2612.12526v1/streaming_offline_merged.svg)

*论文图 6：均匀采样在流式与离线访问下的召回率、精确率与 F1 对比（原论文 Figure 6）。*

图 6 显示离线访问在三个骨干上 F1 均更低，两个 Qwen 骨干的召回率与精确率下降约 7 至 9 个百分点，原因是有限预算下整片采样会稀释与问题相关的前缀证据，时长分组进一步表明均匀采样在超过 120 分钟组比 20 分钟至 40 分钟组低约 8 个百分点而 StreamChat 保持稳定，视觉专用切分上均匀采样以 25.14% F1 高于 StreamChat 的 23.85%，而基于蒙特卡洛树搜索的构造以 7.25 分总体质量与 100.0% 合法率远超直接生成的 2.04 分与 34.7% 合法率。

### 假设边界、复现核对与面向部署的选型建议

当前结论在四组明确前提下成立，脱离前提直接引用排序容易产生误读。质量打分依赖 Qwen3.5-9B 完成的原子事实分解与双向蕴含判断，召回率衡量参考答案事实被模型回答覆盖的比例，精确率衡量模型回答事实被参考答案支撑的比例，两者再合成为 F1。对话内先按轮汇总事实再按对话平均，空回答的精确率与 F1 按零处理，执行失败经复核后才计入完整均值。

#### 适用前提与指标含义

6 维对话质量依赖大语言模型评审，相关性与连贯性占更高权重，时间覆盖奖励问题时间戳在视频时长上的跨度、占用时段比例与间隔均匀性。主比较固定 4,096 词元证据预算、自身历史与选择性管理，历史管理至多保留 1,200 字符并限制压缩生成的长度。若更换评审模型、放大上下文或改用参考历史，F1 绝对值与框架排序都可能移动。解读时不应把精确率混同为分类意义上的正确率，它只统计模型事实被支撑的比例。

主结果中表现最好的 StreamChat 加 Qwen3.8-27B 也仅为 35.32% 的 F1，召回率为 39.66%，精确率为 34.71%，说明覆盖不足与支撑不足同时存在。在两个 Qwen 骨干上，StreamChat 的 F1 分别为 34.99% 与 35.32%，领先均匀采样约 11.2 个百分点与 10.2 个百分点，而请求处理延迟基本可比。参考历史在两个框架与两个骨干上一致提升 F1，而模型自身历史相对无历史几乎无稳定提升，这与多轮错误传播的解释一致。

#### 未验证的部署边界

未验证的部署条件包括真实直播中的实时转写噪声与原生音频长尾、超过 3.7 小时的连续流、多用户打断与需要主动等待未来证据的提问。原文的离线对比仅用均匀采样完成，检索与记忆框架在离线整片下的行为尚未报告。RPD 只计问题到达后到首个词元的延迟而不含播放期已完成的计算，在高并发服务中的排队与解码延迟仍需实测。视频时长分组显示均匀采样随片长稀释，而结构化记忆相对稳定，但该结论仍限于 4K 预算与当前三组骨干。

模态标注显示 3,286 轮中有 34.0% 仅需语音、28.8% 仅需视觉、30.6% 同时需要两者，21,699 条事实中仅 2.6% 被标为两者皆无。无视频证据时均匀采样仅为 11.34% 的 F1，说明问题不能仅靠模型知识与对话历史回答。纯视觉分支另有 906 段对话与 558 个视频，均匀采样为 25.14% 的 F1，StreamChat 为 23.85% 的 F1，此时排序发生反转，说明框架相对优劣随可用模态而变。

#### 复现核对要点

复现需把三件事分开核对。原文给出仓库地址与 Qwen、Gemma、LongVA、VST 及语音转写工具的下载地址，附录列出 9 个视频来源、窗口切分、事件合并、三元组抽取、搜索与评测的完整提示模板。是否长期可用与许可限制需以原文与对应页面为准。建议按附录核对每视频 100 次迭代、单次模拟至多 30 步与 10 轮、连续 15 步无提问即止等预算后再运行，硬件以 8 张 NVIDIA RTX A6000 为参照，较小模型单卡运行而较大规模模型需双卡。

视频集合共 548 个视频、491.5 小时，平均时长为 53.8 分钟，中位时长为 43.5 分钟，约七成视频位于 20 分钟至 60 分钟区间。817 段对话共 3,286 轮，平均每段 4.02 轮，分布在 3 轮至 10 轮之间。上下文控制在 4K 设置下为均匀采样 48 帧、语音文本 384 词元，StreamChat 按 220 词元分块保留至多 4 块短期记忆与 12 块长期记忆，检索框架按视觉与语音分别限定块数，回答统一至多生成 2,048 词元。

#### 工程选型建议

工程上若使用 Qwen 系列加语音文本并追求长时稳定，可优先考虑 StreamChat 类分层短期与长期记忆并保持 4K 预算，其在两个 Qwen 骨干上各时长组均领先且延迟可控。证据组织方式的差异可从两处图例读出，视频事件图示例中橙色搜索游走包含三次跨事件跳转与事件内多次移动，虚线段省略了两次事件内移动，徽标标出提问位置。上下文与延迟对比中橙色方块为 StreamChat，蓝色圆点为均匀采样，线型区分骨干模型。

模态消融显示 StreamChat 在视觉加语音下为 34.99% 的 F1，高于仅语音的 29.64% 与仅视觉的 20.42%，而均匀采样在仅语音下为 27.09% 的 F1，反而高于视觉加语音的 23.75%。若使用 Gemma4-12B 加原生音频则需注意均匀采样在 F1 上反超的例外，此时应先在目标模态上小规模对比再决定是否引入复杂记忆，任何时候都应保留参考历史的上界测试以判断多轮下滑来自记忆还是来自此前回答的错误传播。

对话构造方式同样值得在复现时核对，直接生成仅 34.7% 通过有效性检查而搜索构造全部通过，加权总体评分由 2.04 提升至 7.25，平均轮数由 9.99 收敛至 4.11。有效性检查要求至少 3 轮非空回答并限制重复提问，时间覆盖同时奖励跨度、占用时段与间隔均匀性。结合请求处理延迟只计到达后首词元时间的定义，可在延迟预算内比较不同记忆组织的实际代价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频窗口最长 16 秒并按语音边界对齐，每窗口 32 个均匀采样帧，语音经自动语音识别得到带时间戳文本，原生音频使用 16 kHz 片段并以 6 秒窗口与采样帧对齐，主比较每问题 48 帧与至多 4,096 个视觉词元加 384 个语音词元，RPD 在 2.371 秒至 27.389 秒之间，原文未披露码率与特征维度
- **训练与评测数据**：评测基于 548 个视频共 491.5 小时，平均 53.8 分钟，中位 43.5 分钟，最长 3.7 小时，覆盖 16 个内容类别与 9 个公开来源，得到 817 个对话共 3,286 个轮次，平均 4.02 轮，另有视觉专用切分 906 个对话共 3,408 个轮次覆盖 558 个视频，评测采用固定切分与自身历史
- **算力与训练耗时**：所有实验在配备 8 张 NVIDIA RTX A6000 的服务器上完成，较小模型每推理进程占 1 张卡，Qwen3.8-27B 每进程占 2 张卡，构建与评测均调用冻结模型完成描述合并抽取评分与问答，原文未披露总耗时与功耗
- **核心超参数与配置**：每视频 100 次搜索迭代，每次模拟至多 30 个图步骤与 10 个对话轮次，连续 15 步不提问则停止，奖励权重 0.7 与 0.3，置信上限探索权重为 1，视频证据 4,096 词元，回答至多 2,048 个新词元，对话历史保留 1,200 个字符并以 512 个词元压缩，8K 与 16K 对比分别用 96 帧与 192 帧
- **推理速度与部署开销**：主比较中均匀采样与 StreamChat 在 Qwen3.5-9B 上 RPD 分别为 11.078 秒与 11.553 秒，Gemma4-12B 上分别为 9.224 秒与 4.737 秒，VST 为 5.043 秒，16K 均匀采样可达 29.589 秒与 61.998 秒，StreamChat 以 4K 词元达到相近 F1 且延迟更低，原文未报告 RTF 与显存占用
- **开源产物与协议状态**：原文给出仓库地址与 Qwen、Gemma、LongVA、VST 及语音转写工具的下载地址，附录列出 9 个视频来源与提示模板，代码权重数据是否长期可用与许可限制需以原文与对应页面为准，建议按附录核对版本后复现
- **附录与补充材料要点**：附录给出符号表与事件合并三元组抽取搜索状态与奖励定义的完整流程，补充 4K 至 16K 容量数值按时长分组结果按语音与视觉需求的召回分解视觉专用切分与直接生成对比，以及全部构造与评测提示模板与失效案例说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.12526v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：Qwen3.5-9B 下 StreamChat 的 F1 达 34.99% 显著高于 Uniform 的 23.75% 且 RPD 相当，4K 即可达到或超过 Uniform16K 的 32.33%。

- 核心优势：基于 548 视频 491.5 小时与 9 来源 16 类别构建 817 对话 3286 轮事件图与 MCTS 对话，覆盖流式多轮语音长回答空白。

- 主要短板：Gemma4-12B 下 StreamChat 的 F1 仅 21.37% 不及 Uniform 的 22.05%，视觉专用切分中也被 Uniform 以 25.14% 反超 23.85%。

- 主要短板：构造评分与原子事实蕴含均由 Qwen3.5 系列完成且论文未提供置信区间与显著性检验，无人工对照存在同源偏好风险。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
