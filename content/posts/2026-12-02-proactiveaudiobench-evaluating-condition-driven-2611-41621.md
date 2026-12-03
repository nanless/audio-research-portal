---
title: "ProactiveAudioBench: Evaluating Condition-Driven Responses in Audio Streams"
date: 2026-12-02
draft: false
tags: [音频交互, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "ProactiveAudioBench 以 1,999 个带触发时刻的聆听请求统一评测声音语音音乐中的首次逐次计数与参考匹配四类通知规则，发现模型 Qwen3.5-Omni-Plus 以 44.41% 平均 F1 领先但完整执行率最高仅 35.1%，代价是高覆盖常伴随低精确与高误报且计数定位仍是瓶颈。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41621"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "主动聆听基准如何评测音频流中的条件驱动回应"
paper_digest_original_title: "ProactiveAudioBench: Evaluating Condition-Driven Responses in Audio Streams"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41621v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41621v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41621v1.pdf"
paper_digest_primary_task: "音频交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-interaction","label":"音频交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "ProactiveAudioBench 以 1,999 个带触发时刻的聆听请求统一评测声音语音音乐中的首次逐次计数与参考匹配四类通知规则，发现模型 Qwen3.5-Omni-Plus 以 44.41% 平均 F1 领先但完整执行率最高仅 35.1%，代价是高覆盖常伴随低精确与高误报且计数定位仍是瓶颈。"
paper_digest_reader_sections: [{"heading":"持续聆听需要同时决定是否回应何时回应与回应什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四任务乘三领域的请求组织与已有主动评测的覆盖差异","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"录制拼接与生成音频如何变为带触发时刻的聆听请求","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"模拟流式与原生流式如何联合判定时间与内容正确性","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"高覆盖为何不等于可靠执行与完整请求成功率为何偏低","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"事实判断正确为何不保证遵循规则与计数定位瓶颈何在","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"相同音频下通知规则变化如何暴露计数与等待缺陷","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"基准结论成立的前提边界与工程选型含义","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University","Alibaba Token Hub, Alibaba Group"],"name":"Meng Gao"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Yunfei Chu"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Shanghai Jiao Tong University"],"name":"Yifan Yang"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Nankai University"],"name":"Hui Wang"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Zhejiang University"],"name":"Wenxiang Guo"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Shanghai Jiao Tong University"],"name":"Qi Chen"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Zihan Liu"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Hong Kong Polytechnic University"],"name":"Ling Wang"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Hong Kong Polytechnic University"],"name":"Yinsong Yan"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Johns Hopkins University"],"name":"Wen Huang"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Xize Cheng"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Yuxuan Wang"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Jin Xu"},{"affiliations":["Tsinghua University"],"name":"Yujiu Yang"}]
paper_digest_abstract_sha256: "4a89513b12d1aa9124e22ccee123c9da49ed944e62594bf6b741bab411baee4e"
paper_digest_sidecars: {"citation.bib":{"sha256":"3aa87c1f0bd806567adf77639b862708863deb493859a80b6ea75778258e2c55","url":"/audio-research-portal/client/papers/2026-12-02/2611-41621/citation.bib"},"citation.json":{"sha256":"9a541afe51276542635422168f043d497f09b0e362d2526d0d9802822f1e556c","url":"/audio-research-portal/client/papers/2026-12-02/2611-41621/citation.json"},"citation.ris":{"sha256":"c0e88acf91274ce91367a792f69f298b102a808294e098e5cec75864bf0489e7","url":"/audio-research-portal/client/papers/2026-12-02/2611-41621/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"97e4a28936c27c7e48bf84dcbeab337ed60ea24e42528924d15d0a85caa40e64","url":"/audio-research-portal/client/papers/2026-12-02/2611-41621/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1bb139800ceef5280d63f46d4dcf39ca9ec862922b18222059f78f96eaf86a52"
paper_digest_api_reader_plan_sha256: "483408019185a253d91c9523c4b5b50429eb8dfc880b385a256a54a2eaadd91e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e2a8392c4acb7a5f0f012c627a67fda7a033b1137738887f613b81c1c8adc6e7"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "a7a9982f56d1bf17a9cd497dca65e3e05c920b6711039b2abb5a98f6358ed95a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "183df538e91903984e8e48a4ad6992532174ff8c988c7fd9602c75ba92bbdf97"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87a0df527aec767466f21243fc6724573ba9b57d8a11121fc21b5d3c7cfb89f9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 主动聆听基准如何评测音频流中的条件驱动回应

> 英文题目：*[ProactiveAudioBench: Evaluating Condition-Driven Responses in Audio Streams](https://arxiv.org/abs/2611.41621v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.2/10 | 技术严谨 6.4/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Meng Gao：Tsinghua University；Alibaba Token Hub, Alibaba Group
- Yunfei Chu：Alibaba Token Hub, Alibaba Group
- Yifan Yang：Alibaba Token Hub, Alibaba Group；Shanghai Jiao Tong University
- Hui Wang：Alibaba Token Hub, Alibaba Group；Nankai University
- Wenxiang Guo：Alibaba Token Hub, Alibaba Group；Zhejiang University
- Qi Chen：Alibaba Token Hub, Alibaba Group；Shanghai Jiao Tong University
- Zihan Liu：Alibaba Token Hub, Alibaba Group
- Ling Wang：Alibaba Token Hub, Alibaba Group；Hong Kong Polytechnic University
- Yinsong Yan：Alibaba Token Hub, Alibaba Group；Hong Kong Polytechnic University
- Wen Huang：Alibaba Token Hub, Alibaba Group；Johns Hopkins University
- Xize Cheng：Alibaba Token Hub, Alibaba Group
- Yuxuan Wang：Alibaba Token Hub, Alibaba Group
- Jin Xu：Alibaba Token Hub, Alibaba Group
- Yujiu Yang：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 音频助手需在持续到达的音频流中执行用户监听请求，并在有参考音频时以其指定目标，按时间输出通知序列，空序列表示全程保持沉默。现有评测多考察离线理解或单次干预，对声音、语音与音乐三域目标与首次、每次、第 N 次三类出现规则及参考匹配的联合覆盖不足，也未同时考核漏报与多报。论文指出高事件覆盖并不保证可靠执行，模型在计数与时间定位等底层能力上的短板会直接传导为规则执行失效。

**核心思路与方法架构：** 与最接近的 Proactive-Sound-Bench 相比，本文增量在于把监听目标扩展为声音、语音与音乐共 4 个任务族 22 个子任务，统一纳入首次、每次、第 N 次通知与参考音频匹配，并配套模拟与原生双流式评测与时间加内容联合打分，同时保留静默负例。请求时长 2.1 秒至 357 秒，中位数 52.5 秒，模拟流式以 1 秒为步进逐段追加，模型在每个检查点基于已收前缀与历史回复决定是否输出，时间戳记为检查点序号，原生流式则按主音频进度以秒定位并合并同条回复片段。触发时刻定义为可判定条件的音频最早点，模拟用参考检查点前后 ±1 个检查点、原生用相对参考时刻 [−1,+3] 秒判定时间合格，内容由 gpt-5.6-luna 按 1-5 分制在任务完成度、正确性与相关性均不低于 4 分且无关键事实矛盾时判为合格。数据经 Gemini 3.1 Pro 定位、PE-A-Frame 精修边界与 Qwen3-ForcedAligner-0.6B 对齐语音后，再经自动一致性检查与两阶段人工审核形成 1024 个正例与 975 个负例共 1999 个请求与 1583 个独立主音频共约 26.1 小时。

**关键实验与核心代价：** 在 1999 个请求的模拟流式主基准上，最强可比闭源基线对比显示 Qwen3.5-Omni-Plus 平均联合召回 45.56% 低于 Gemini-3.1-Pro 的 46.92%，但平均联合精度 45.96% 高于后者的 26.45%，平均联合事件 F1 为 44.41% 高于后者的 32.83%，负例误报率 FAR 为 24.62% 低于后者的 66.42%。Baichuan-Omni-1.5 平均召回 59.30% 高于 Qwen3.5-Omni-Plus 的 45.56%，但精度仅 1.87% 低于后者的 45.96%，FAR 高达 99.39% 且 F1 仅 3.46%，说明覆盖无法转化为可靠执行。关键消融显示放宽时间窗仅带来小幅提升，将模拟 late 边界从 +1 放到 +3 个检查点时召回从 45.56% 变为 46.14% 与从 46.92% 变为 49.59%，诊断上 Seed 2.0 Lite 精确计数准确率 56.7% 高于 Qwen3-Omni 的 15.8%。方法代价在于全量评测采用冻结推理而非训练新模型，内容裁判固定使用 gpt-5.6-luna 且温度为 0，辅助微调仅用 LoRA 秩 8、alpha 32、学习率 2×10−6、全局批量 32 在 16 个 GPU 上训练 10,000 步，其精度从 51.21% 变为 67.72%、FAR 从 15.20% 变为 6.05%，但召回从 30.52% 变为 26.39%。

**适用边界与深读导览：** 结论成立于预录音频、检查点合并计数与上述时间窗及文本证据裁判之下，内容裁判复核后与人类一致率为 93%，仅覆盖声音与语音文本证据，未独立验证音乐与原始音频事实。59.1% 计数机会落在音频尾部 20% 且音乐生成细节披露不全，小时级交互、真实噪声部署与工具实际执行均未覆盖。欲深究匹配公式与 F1 宏平均定义可看方法概述，欲核对分任务与分领域召回、精度与误报及计数与定位探针可看实验结果，欲复现合成与审核配置可看细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 持续聆听需要同时决定是否回应何时回应与回应什么

多模态大模型正从离线理解问答走向连续感知与实时交互，MMAU 与 MMAR 等评测已经覆盖声音、语音与音乐的理解推理，但在连续交互中，音频助手还需要持续执行用户的聆听请求，自主决定是否回应、何时回应以及回应什么，现有主动交互工作多关注对话轮转、单次干预或固定事件策略，未能系统刻画多样目标与出现次数规则共同决定的回应序列，参考音频指定的说话人与旋律进一步增加了目标多样性。

论文将输入定义为时长为 T 的主音频流 x、携带目标与通知规则的聆听请求 c，以及可选的参考音频 q，模型在音频时刻 t 仅依据已到达的前缀与交互历史决定是否输出，输出为按主时间轴排序的有序序列，其中每个元素包含回应时刻与回应内容，参考标注则给出需要通知的时刻集合，空集表示全程应保持静默，下式给出该序列的形式化定义，符号上标表示估计值，下标 k 为回应序号，总数为估计回应数。

\[\widehat{\mathcal{Y}}=\bigl((\hat{t}_{k},\hat{r}_{k})\bigr)_{k=1}^{\hat{M}},\]

该式的直觉是将连续聆听压缩为离散的时刻加内容二元组，时刻锚定在主时间轴而非墙钟时间，内容需在后续评测中接受时间与语义双重检验，极端情形下总数为零对应全程静默，总数为一对应首次触发，多个元素对应逐次跟踪或计数任务中的多次机会，估计序列将直接送入保序一对一匹配，决定联合召回率、联合精确率与误报率的分子分母，因而时刻偏移与内容偏差都会同时拉低分数。

4 类任务分别要求在首次满足时通知一次、在每次出现时通知、在第 N 次出现时通知一次，以及在听到与参考音频匹配的目标时通知一次，每类任务均包含肯定请求与否定请求，否定情形覆盖目标缺席、易混淆干扰、次数不足与参考失配，要求模型全程静默，难点在于高事件覆盖并不保证可靠执行，模型既可能遗漏必需通知，也可能在错误时刻或以错误内容输出多余回应。

### 四任务乘三领域的请求组织与已有主动评测的覆盖差异

为说明覆盖差异，下表取自原文完整 Table 1 的精简子集，仅展示表头与 3 个代表性对照及本基准共 4 行，列方向保留声音、语音与音乐 3 个领域与首次检测、逐次跟踪、仅第 N 次计数、声学参考匹配 4 类要求，符号中对号表示明确覆盖，半圆表示部分相关，叉号表示未评测，对照包括仅覆盖声音与语音的 ProVoice-Bench 与覆盖音视频的 OmniPro，便于定位本文增量。

| Benchmark | Domains Sound | Domains Speech | Domains Music | Proactive Listening Tasks Detection First | Proactive Listening Tasks Tracking Every | Proactive Listening Tasks Counting Nth-only | Proactive Listening Tasks Matching Acoustic ref. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ProVoice-Bench | ✓ | ✓ | ✗ | ◐ | ✗ | ✗ | ✗ |
| OmniPro | ✓ | ✓ | ◐ | ✓ | ✓ | ◐ | ✗ |
| ProactiveAudioBench (ours) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

精简子表显示，既有工作均未同时覆盖三领域与 4 类要求，模型 ProVoice-Bench 缺少音乐与跟踪计数匹配，模型 OmniPro 在音乐与仅第 N 次计数上仅为部分相关，而模型 ProactiveAudioBench 在全部 7 个维度上均为明确覆盖，增量集中于音乐领域、仅第 N 次计数的出现次数规则，以及以参考音频指定声音、说话人与音乐片段的匹配任务，原文完整 Table 1（本精简表未列出）还包含 Proactive-Sound-Bench 与 OmniInteract 两行，其结论同样为部分覆盖或缺失，不改变上述排序。

为建立直觉，下图为本次收到的官方原图，展示三领域各 5 个卡通分镜与对应波形，以及每领域 4 类任务的提问、触发时刻与参考回复，阅读时请先看左侧领域标签，再沿时间轴查看 T1 至 T4 标记，最后对照底部彩色任务条，图中颜色区分首次、逐次、计数与匹配，便于理解触发集合如何由音频证据与完整聆听条件共同决定。

[![原论文 Figure 1：Overview of ProactiveAudioBench.](https://arxiv.org/html/2611.41621v1/main_examples.png)](https://arxiv.org/html/2611.41621v1/main_examples.png)

*论文图 1：三领域四任务总览：卡通分镜、波形与提问触发回复示例对照（原论文 Figure 1）。*

图内声音行以球场 chant、哨声与蜂鸣器为例，首次检测仅在 T1 触发，逐次跟踪在 T2 与 T4 各触发一次，计数要求第二次哨声故仅在 T4 触发，匹配则以参考 q 指定蜂鸣器而在 T3 触发，语音行以旅行日期与发言人为例，音乐行以乐队与人声进入为例，均遵循相同的一次、每次、第 N 次与参考匹配逻辑，参考回复包含陈述通知、纠错与工具调用等形式，空触发位置对应静默要求，体现了通知时机与回应内容需联合评测。

### 录制拼接与生成音频如何变为带触发时刻的聆听请求

基准共包含 1,999 个聆听请求，其中肯定请求 1,024 个，否定请求 975 个，按领域分为声音 630 个、语音 759 个与音乐 610 个，来自 1,583 个不同主音频文件，总时长约为 26.1 小时，单请求时长为 2.1 秒至 357 秒，中位数为 52.5 秒，来源上 1,826 个请求使用录制音频，占比为 91.35%，84 个使用完全生成音频，占比为 4.20%，89 个经插入拼接或混音构成，占比为 4.45%，语音合成使用模型 Seed-Audio 1.0 并区分 16 kHz 与 24 kHz 存储，音乐生成使用模型 Suno 并保留 51 个不同来源标识。

为看清从原始音频到可评测样本的完整流程，下图为本次收到的官方原图，展示任务分类、数据收集、定位计数、受控合成、样本生成与自动检查加人工复核 6 个环节，阅读时请沿左侧向中间再向右侧的箭头追踪音频与标注的流向，重点观察插入片段如何记录起止时间与重复次数，以及目标规则与可选参考如何汇入提问生成。

[![原论文 Figure 2：Data construction pipeline of ProactiveAudioBench, covering audio collection, annotation and…](https://arxiv.org/html/2611.41621v1/data_construction.png)](https://arxiv.org/html/2611.41621v1/data_construction.png)

*论文图 2：数据构建流程：收集定位合成生成与自动检查加人工复核环节（原论文 Figure 2）。*

图内左侧任务分类包含检测、跟踪、计数与匹配四气泡，数据收集区分声音配字幕、语音配转录与音乐配字幕三色波形，中间定位计数示例标注目标 A 可计数而目标 B 不可计数，受控合成展示锚点与背景经适配检查后形成插入与混音两路并记录 T1 与 T2，右侧样本生成将目标规则与参考 q 转化为提问、触发时刻与参考回复，底部自动检查覆盖结构与时间计数，人类复核以对号与叉号表示接受与退回。

定位与样本质量经两阶段人工复核，时间标注抽查 161/173 通过，准确率为 93.06%，请求回复样本抽查 395/449 通过，接受率为 87.97%，修订后样本 88/89 通过，接受率为 98.88%，肯定请求经检查点分组后得到 1,851 个模拟评测机会，原生评测保留同秒可恢复机会后为 1,941 个，跟踪中位数为 3 次，计数中位数序号为 4，且 59.1% 的计数机会落在音频最后 20% 区间，对长时记忆与等待提出更高要求。

### 模拟流式与原生流式如何联合判定时间与内容正确性

评测支持模拟流式与原生流式两种接口，模拟流式以 1 秒为步长逐检查点追加音频并保留历史回复，肯定请求一般观察至最后机会后 3 个检查点，否定请求观察至预设终点，原生流式在持续实时会话中按 200 ms 音频块发送并异步收集回复，回复时刻以正文首个片段到达时的主音频进度为准，两种模式分别采用 ±1 个检查点与音频进度 -1 秒至 +3 秒的时间容差，窗口选择经固定轨迹敏感性分析确定。

记第 j 个请求的参考机会数为 Mj，实际非空非控制回应数为估计回应数，有效匹配数为 TPj，肯定集合、否定集合与全集分别记为特定符号，联合召回率在肯定请求上平均请求级命中率，联合精确率在全部请求上汇总事件级命中数，下式给出两者的定义，分子均为有效匹配，分母分别为参考机会与实际回应，方向均为越高越好。

\[R=\frac{1}{|\mathcal{P}|}\sum_{j\in\mathcal{P}}\frac{\mathrm{TP}_{j}}{M_{j}},\qquad P=\frac{\sum_{j\in\mathcal{D}}\mathrm{TP}_{j}}{\sum_{j\in\mathcal{D}}\hat{M}_{j}},\]

该定义的统计直觉是召回率衡量应通知时是否通知，精确率衡量每次输出是否确有所指，极端下全程静默导致召回率为零但可能保持低误报，频繁输出可能推高召回率却稀释精确率，输出直接决定后续事件级 F1 与误报率的计算，为引入漏报与多余输出的联合惩罚，下式进一步定义联合事件 F1 与否定请求误报率，前者综合参考机会与实际回应，后者统计任一回应的否定请求比例。

\[\begin{gathered}F_{1}=\frac{2\sum_{j\in\mathcal{D}}\mathrm{TP}_{j}}{\sum_{j\in\mathcal{D}}M_{j}+\sum_{j\in\mathcal{D}}\hat{M}_{j}},\\[4.0pt] \mathrm{FAR}=\frac{1}{|\mathcal{N}|}\sum_{j\in\mathcal{N}}\mathbf{1}[\hat{M}_{j}>0].\end{gathered}\]

联合事件 F1 在数学上等价于 2 倍有效匹配除以 2 倍有效匹配加误报加漏报，极端下无有效匹配时为零，全对且无多余时为 100%，误报率极端下全静默为零，全误报为 100%，内容正确性由模型 gpt-5.6-luna 判定，仅接收文字证据而不听原始音频，要求任务达成且正确性与相关性均不低于 4/5 分且无关键事实矛盾，在 100 条声音与语音样本上与人工最终判断一致率为 93%，Cohen's κ 为 0.86，但音乐判断未经该对照验证，且属于神经代理而非人工听测。

### 高覆盖为何不等于可靠执行与完整请求成功率为何偏低

评测覆盖 23 种模型接口组合，其中模拟流式 17 种，原生流式 6 种，主表展示 13 种，下表为原文完整 Table 2 的精简子集，仅展示表头与 4 个代表性配置共 5 行与模型编号、检测指标及四任务平均指标共 9 列，平均先在三领域内平均再在四任务间平均，模拟采用 ±1 个检查点，原生采用 -1 秒至 +3 秒，n 为可评分请求数，R、P 与 F1 要求时间与内容同时正确，FAR 为否定请求回应率，方向为 R 越高越好而 FAR 越低越好。

| Model | n | Detection R ↑ | Detection FAR ↓ | Detection P ↑ | Avg. R ↑ | Avg. FAR ↓ | Avg. P ↑ | Avg. F1 ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baichuan-Omni-1.5 | 1999 | 58.3 | 98.0 | 1.4 | 59.3 | 99.4 | 1.9 | 3.5 |
| MiniCPM-o 4.5 | 1999 | 50.3 | 93.4 | 9.1 | 44.9 | 94.8 | 7.7 | 11.8 |
| Gemini-3.1-Pro | 1999 | 48.0 | 53.1 | 25.3 | 46.9 | 66.4 | 26.5 | 32.8 |
| Qwen3.5-Omni-Plus | 1990 | 52.1 | 14.4 | 57.7 | 45.6 | 24.6 | 46.0 | 44.4 |

在当前展示的 5 行中，模型 Qwen3.5-Omni-Plus 的平均召回率为 45.6%，平均精确率为 46.0%，平均 F1 为 44.4%，否定误报率为 24.6%，模型 Gemini-3.1-Pro 的平均召回率为 46.9%，平均精确率为 26.5%，平均 F1 为 32.8%，否定误报率为 66.4%，模型 Baichuan-Omni-1.5 的平均召回率为 59.3%，但平均精确率仅为 1.9%，平均 F1 为 3.5%，否定误报率高达 99.4%，模型 MiniCPM-o 4.5 的平均召回率为 44.9%，平均精确率为 7.7%，平均 F1 为 11.8%，原文完整 Table 2（本精简表未列出）还包含其余配置与跟踪计数匹配分项，其趋势同样为高召回伴随低精确与高误报。

为理解完整执行而非单次命中的难度，下图为本次收到的官方原图，展示肯定请求在无回应、有回应无有效匹配、部分覆盖、全部覆盖加多余与完整执行 5 类结局中的分布，阅读时请先区分上下两大面板的模拟与原生模式，再沿横轴比较各模型的彩色条带长度，最后查看右侧完整执行率数字，完整执行要求每个参考机会均在时间与内容上匹配且无多余回应。

[![原论文 Figure 5：Positive-request outcomes, averaged equally across domains and then tasks.](https://arxiv.org/html/2611.41621v1/request_outcomes_diagnostics.svg)](https://arxiv.org/html/2611.41621v1/request_outcomes_diagnostics.svg)

*论文图 5：肯定请求结局分布：无回应无匹配部分覆盖与完整执行条带及完整率（原论文 Figure 5）。*

图内模拟流式条带中无回应段较短而有回应与部分覆盖段较长，原生流式条带中无回应段明显增长，右侧完整执行率最高仅为 35.1%，其余配置更低，模型 Baichuan-Omni-1.5 在 55.5% 的肯定请求上虽覆盖全部必需通知但伴随多余回应，原生模型 MiniCPM-o 4.5 在 49.8% 的肯定请求上有回应却无一满足时间与内容双重要求，其余三原生配置在过半肯定请求上完全无输出，说明需同时抑制遗漏与多余输出。

### 事实判断正确为何不保证遵循规则与计数定位瓶颈何在

为区分规则执行缺陷与底层能力不足，论文在 112 个请求上对比事实问答与原始聆听指令的一次性回应，两者使用相同音频前缀、参考音频与中性系统提示，事实问答询问目标是否存在、是否匹配或是否达到指定次数，聆听回应保留原始通知要求，下表为原文完整 Table 3 的全部 5 行与 5 列，左值为事实准确率，右值为聆听准确率，分数在三领域内平均。

| Model | Detection | Tracking | Counting | Matching |
| --- | --- | --- | --- | --- |
| Qwen3-Omni | 67.8/46.3 | 75.0/31.7 | 42.5/15.0 | 25.8/15.0 |
| MiniCPM-o 4.5 | 61.9/35.6 | 54.2/36.7 | 45.0/50.8 | 54.2/39.2 |
| Baichuan-Omni | 53.7/29.3 | 74.2/31.7 | 50.8/39.2 | 47.5/15.8 |
| Seed 2.0 Lite | 82.2/50.0 | 67.5/62.5 | 74.2/33.3 | 68.3/60.8 |

在当前展示的 16 格对比中，15 格为左值高于右值，仅模型 MiniCPM-o 4.5 在计数上右值 50.8% 高于左值 45.0%，模型 Seed 2.0 Lite 在计数否定项中多数能正确判断未达到次数却仍发出错误通知，表明正确事实判断不必然转化为遵循规则的回应，三角敲击示例中供给音频仅含 2 次而指令要求第 3 次，模型能正确计数却仍声称已出现第 3 次，指向规则执行层面的独立缺陷。

进一步去掉自主选择通知时机的要求，论文让模型直接报告前缀中目标出现总数或完整录音中全部目标起止区间，前者要求总数与标注完全一致，后者以预测并集与参考并集的时间交并比衡量，下表为原文完整 Table 4 的全部 3 行与 5 列，分别报告 28 个请求上的精确计数准确率与另 60 个肯定录音上的定位 mIoU 乘 100 得分，均在三领域内平均。

| Metric | Qwen3- Omni | MiniCPM-o 4.5 | Baichuan- Omni | Seed 2.0 Lite |
| --- | --- | --- | --- | --- |
| Exact count ↑ | 15.8 | 21.7 | 31.7 | 56.7 |
| Grounding ↑ | 7.6 | 5.9 | 10.5 | 47.9 |

在当前展示的列中，3 个开放模型的精确计数准确率仅为 15.8% 至 31.7%，区间定位 mIoU 乘 100 得分仅为 5.9 至 10.5，模型 Seed 2.0 Lite 分别达到 56.7% 与 47.9%，显著高于前者但仍远非完美，计数需在不被告知总数下给出确切总数，定位需输出全部起止区间且逆序或不可解析预测记零，表明即使无需自主决定通知时机，计数与时间定位仍是瓶颈。

### 相同音频下通知规则变化如何暴露计数与等待缺陷

为控制音频与观察时长，论文构建 25 组至多 90 秒的验证音频目标组，每组在相同音频与目标下分别施加首次、每次与仅第 N 次且 N 为 2 的规则，共 75 个请求与 525 条轨迹，模拟以 1 秒步长与 ±1 检查点匹配，原生以 -1 秒至 +3 秒匹配，蓝色表示窗口内有输出，绿色表示满足规则时间内容的一对一匹配，下图为本次收到的官方原图，展示 4 个模拟配置的完整规则对比，阅读时请先看行规则与列出现序号，再对比蓝绿差异与右侧窗外输出及静默计数。

[![原论文 Figure 9：Full rule contrasts for four simulated configurations.](https://arxiv.org/html/2611.41621v1/rule_contrast_appendix_simulated.png)](https://arxiv.org/html/2611.41621v1/rule_contrast_appendix_simulated.png)

*论文图 9：模拟规则对比：相同音频下首次每次与仅第 N 次的输出覆盖与正确通知（原论文 Figure 9）。*

图内模型 Gemini-3.7-Flash 在每次规则下首三列分别覆盖 16/25、18/25 与 17/25，而正确通知为 15/25、18/25 与 17/25，模型 Seed 在每次下覆盖迅速衰减而模型 Muse 虽有覆盖但正确率更低，模型 Qwen3-Omni-30B-A3B 各规则下窗外输出均达 24/25 且静默极少，模型 Seed 的 25 个仅第 N 次请求各产生一次声称第二次的回应，其中 23/25 早于第二个合格窗口，县镇示例中首次与仅第 N 次均在 4 秒回应仅改变次数声称，说明低早期输出不等同于正确等待。

附录微调实验使用模型 Qwen3-Omni-30B-A3B 同一骨干，在 37,976 个合成音频与 1,350,802 个逐步对话样本上以 LoRA 秩 8 与 Alpha 32 训练 10,000 步，包含目标缺席的难负例，下表为原文完整 Table 19 的全部 4 行与 3 列，在 500 个人工标注音频构成的 1,112 个首次触发查询上对比基线与微调，指标为精确率、召回率与否定误报率。

| Metric | Base model | Fine-tuned |
| --- | --- | --- |
| Precision | 51.21 | 67.72 |
| Recall | 30.52 | 26.39 |
| Negative-request FAR | 15.20 | 6.05 |

在当前展示的 3 行指标中，微调后精确率从 51.21% 升至 67.72%，否定误报率从 15.20% 降至 6.05%，召回率从 30.52% 降至 26.39%，呈现更保守的通知倾向，该实验使用辅助数据集与首次触发协议，独立于 1,999 个请求基准，提示任务适配可在精确与误报间移动权衡，但未解决计数与定位瓶颈，需进一步研究如何兼顾覆盖与静默。

### 基准结论成立的前提边界与工程选型含义

#### 评测约定与执行过程

结论成立依赖特定评测约定，模拟观察至最后机会后 3 个检查点，原生观察完整录音，时间容差分别取正负 1 个检查点与负 1 秒至正 3 秒，更宽容差会纳入更多联合匹配但也会奖励明显延迟，原生延迟部分源于服务端语音活动检测 500 ms 与 800 ms 配置及 300 ms 前缀填充，内容判定仅依据文字证据与阈值，未听原始音频，人工对照仅覆盖声音与语音各 50 条，音乐判断未经独立验证，计数阈值问法与确切总数问法不同，不可直接等同。

模拟流式以 1 秒为步进追加音频并保留历史与实际回复，每步检查点标记回应位置，原生流式在持续会话中按音频进度送入并合并同条回复片段，无明确边界时按输出音频与转写切分，以首个正文片段到达时的主音频进度定位，模拟侧一般观察至最后机会后 3 个检查点，原生侧观察完整录音，两种方式均固定观察视界与已产生回复后再做时序与内容联合判定，避免事后改写轨迹。

判定采用保序一对一匹配，每条参考机会与每条非空非控制回复至多配对一次，时间合格后再由内容法官核验是否完成当前通知、纠正或工具动作，要求正确性与相关性均达 4 分以上且无关键事实矛盾，联合召回率在正请求上平均，联合精确率与联合事件 F1 按事件数汇总，负请求误报率统计出现过任何回复的占比，最后先在 3 个音频领域内平均再在 4 个任务间平均。

#### 诊断缺口与部署权衡

部署层面多项能力尚未验证，原生计数召回率仅为 0.8% 至 5.2%，音乐连续人声等长目标可用全程预测获得高分，稀疏尾部如第十一次出现仅 1 组不支持稳定趋势，模型 Seeduplex 与模型 GPT Live 1 因接口不支持参考音频输入而缺失匹配任务，指令位置与重复效应因模型与任务而异，延迟、吞吐与显存等开销原文未披露，观察视界截断使模拟迟侧比较受限，未观察到的更晚回应无法推断。

为区分规则执行与底层听觉能力，诊断以相同音频前缀对比事实问答与原始聆听指令的一次性回复，前者在 16 个模型任务对比中 15 组更高，另设确切总数复述与全区间起止预测，均不要求自主选择通知时机，开源配置确切计数准确率仅 15.8% 至 31.7%，区间并集交并比仅 5.9 至 10.5，而全程预测已达 29.1，说明计数与定位短板独立于通知决策存在。

受控规则对比固定 25 组音目标组合并统一观察整段录音，首现、逐次与仅第二次出现 3 种要求共用音频与目标，蓝色统计窗内有过输出的占比，绿色保留满足规则、时间与内容的保序匹配，轮廓标出应通知位置，窗外输出与全程静默另计，数据侧 1,999 个请求来自 1,583 个独立主音频共约 26.1 小时，正请求 1,024 条与负请求 975 条，模拟与原生分别形成 1,851 个与 1,941 个参考机会，中位追踪通知为 3 次，中位计数序号为 4。

复现核对上，原文未披露代码、权重、数据或演示的公开链接与许可状态，未提供可直接运行的系统与说明文档，训练数据为上述 1,999 个请求与 1,583 个文件，超参与附录 B 的窗口、法官温度为 0 与输出预算为 2,048 个词元等设置需严格复刻，工程选型上若需兼顾覆盖与静默可优先考虑平均 F1 较高的模型 Qwen3.5-Omni-Plus，若对误报敏感应避开高召回低精确的频繁输出型配置，任何上线前还需补充隐私授权、避免隐蔽监测与工具误执行等安全评估。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：主请求时长为 2.1 秒至 357 秒中位数为 52.5 秒，合成语音请求为 MP3 16 kHz 与 WAV 16 kHz 单声道，请求输出曾用 MP3 24 kHz，模拟流式以 1 秒步长推进，原生以 200 ms 音频块发送，时间容差为 ±1 个检查点与 -1 秒至 +3 秒，服务端语音活动检测静音为 500 ms 与 800 ms，原文未披露 RTF 与显存
- **训练与评测数据**：基准含 1,999 个聆听请求其中肯定 1,024 个否定 975 个，按领域为声音 630 个语音 759 个音乐 610 个，来自 1,583 个主音频文件总时长约 26.1 小时，录制音频占 1,826 个，完全生成占 84 个，插入拼接混音占 89 个，语种覆盖中文与英文，肯定跟踪中位数为 3 次，计数中位数序号为 4
- **算力与训练耗时**：主基准无模型训练阶段，附录微调实验在 16 张 GPU 上运行 10,000 步，原文未披露主评测所用 GPU 型号与训练耗时，推理硬件原文未披露
- **核心超参数与配置**：模拟流式步长为 1 秒，时间容差为 ±1 个检查点与 -1 秒至 +3 秒，内容法官为 gpt-5.6-luna 温度为 0 输出预算为 2,048 个词元，接受要求正确性与相关性不低于 4/5 分且无关键事实矛盾，微调使用 LoRA 秩为 8 Alpha 为 32 学习率为 2×10-6 全局批量为 32
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存占用，仅披露肯定观察至最后机会后 3 个检查点，否定观察至预设终点，原生观察完整录音，音频以 200 ms 分块发送，服务端语音活动检测配置见附录
- **开源产物与协议状态**：原文未披露代码权重数据或演示的公开链接与许可状态，未提供可直接运行的系统与说明文档，本次未确认任何作者资源可用
- **附录与补充材料要点**：附录 A 说明来源生成与两阶段复核，附录 B 说明窗口敏感性内容判定与联合事件 F1 定义，附录 C 给出 23 种配置完整结果与时间内容约束对比，附录 D 给出计数定位与指令位置诊断，附录 E 给出 25 组规则对比，附录 F 给出辅助微调的保守化结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.41621v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将监听目标扩展为声音语音音乐共4任务族22子任务，正交组合首次每次第N次与参考匹配并配套双流式联合打分。

- 核心优势：在1999请求上评测23种模型接口并报告联合召回精度F1与FAR，含窗敏感性与计数定位诊断对照。

- 核心优势：经自动一致性检查与两阶段人工审核，时间标注161/173准确且修订后88/89可接受，数据配比明确。

- 主要短板：内容裁判仅接收文本证据不接收原始音频，仅声音语音验证初次盲评89%复核后93%非独立盲评，音乐可靠性未提及。

- 主要短板：模拟与原生流式均未报告RTF算法前瞻帧延迟与硬件规格，工具仅评文本不执行部署另行考虑，属口头工程声称。

- 主要短板：论文未提及代码权重数据集链接且无可验证官方URL，音乐生成细节披露不全致音乐子集难复现。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
