---
title: "EgoSOS: Benchmarking Streaming Off-Screen Sound Understanding for Proactive Egocentric Assistants"
date: 2026-12-02
draft: false
tags: [音视频理解, 语音交互, 基准设计, 数据集]
categories: [论文速递]
description: "EgoSOS 以 380 个片段的 2,249 个人工核验问题在同一声源上同时考验视野外声音感知与主动发声抉择，发现 14 个全模态大模型全面落后于人，而标注信息能使感知超过 93% 却仍难解决抉择，训练无关基线仅能部分缩小差距且伴随误报与时机偏差的代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01461"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视野外声音理解与主动提醒：EgoSOS 如何分离感知与抉择"
paper_digest_original_title: "EgoSOS: Benchmarking Streaming Off-Screen Sound Understanding for Proactive Egocentric Assistants"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01461v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01461v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01461v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.speech-interaction","label":"语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "EgoSOS 以 380 个片段的 2,249 个人工核验问题在同一声源上同时考验视野外声音感知与主动发声抉择，发现 14 个全模态大模型全面落后于人，而标注信息能使感知超过 93% 却仍难解决抉择，训练无关基线仅能部分缩小差距且伴随误报与时机偏差的代价。"
paper_digest_reader_sections: [{"heading":"视野外声音变化为何同时难住感知与发声抉择","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一水壶上的三步任务与两种主动考验","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从旁白挖片段到同源出题的三阶段构建流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"十四模型落后于人的主结果与可见性及变化偏向","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"标注信息分离出的感知瓶颈与抉择瓶颈","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可验证规则的近似边界与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta","KAIST"],"name":"Chaeyoung Jung"},{"affiliations":["Meta","KAIST"],"name":"Juil Koo"},{"affiliations":["Meta","POSTECH"],"name":"Kim Jun-Seong"},{"affiliations":["Meta"],"name":"Teja Gollapudi"},{"affiliations":["Meta"],"name":"Siddhant Arora"},{"affiliations":["Meta"],"name":"Renjie Tao"},{"affiliations":["Meta"],"name":"Kai Sun"},{"affiliations":["Meta"],"name":"Haibin Wu"},{"affiliations":["KAIST"],"name":"Joon Son Chung"},{"affiliations":["Meta"],"name":"Anuj Kumar"},{"affiliations":["Meta"],"name":"Ahmed Aly"},{"affiliations":["Meta"],"name":"Yue Liu"},{"affiliations":["Meta"],"name":"Seungwhan Moon"},{"affiliations":["Meta"],"name":"Xin Luna Dong"},{"affiliations":["Meta"],"name":"Zhaojiang Lin"}]
paper_digest_abstract_sha256: "192c1d012728bff6e5723265671ff9b3af0fe775a40eae6701d4da971b8710fe"
paper_digest_sidecars: {"citation.bib":{"sha256":"1c0c156abffb363ced4d658d0ca689a3738ebf450a25d8973cb2bb3ecdd1e647","url":"/audio-research-portal/client/papers/2026-12-02/2612-01461/citation.bib"},"citation.json":{"sha256":"31a42173b7c1f5dfa8b0538c52d34fa4897348da216968107a75de0230774e09","url":"/audio-research-portal/client/papers/2026-12-02/2612-01461/citation.json"},"citation.ris":{"sha256":"e3287858844ce45c61451e4151b507bb16871c66572d58f83c3c7520378a57a0","url":"/audio-research-portal/client/papers/2026-12-02/2612-01461/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"049a8d2d38ac36896c7d15b6623c48457b9114b147398b68ac91a3c1f8dbc078","url":"/audio-research-portal/client/papers/2026-12-02/2612-01461/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "37a1f9edb916435c1d1cfc22ae72363fd65145385aeb1cdabb77432e6d9575d8"
paper_digest_api_reader_plan_sha256: "08ec79799b315e477fcc39be8b9b8e56174993822980b28520a721ee38d92d8b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c1e9596c54c4f82aac8fcd9c2174a88879c08e1f96a930485ab2564491c3230a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "0847c3ca5ad932157ef5a185f5dd48fac88efb0225fb256dd7feb656c2417a6f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6bcd6bea40ff636c7448e841afaa2c9960eaeb518f384dc49d4346c45e48ad57"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "790832bcba852c5aac32a6db10c75686fbcd146fc3cfcfeb674f74d218f4ad06"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 视野外声音理解与主动提醒：EgoSOS 如何分离感知与抉择

> 英文题目：*[EgoSOS: Benchmarking Streaming Off-Screen Sound Understanding for Proactive Egocentric Assistants](https://arxiv.org/abs/2612.01461v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.4/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 3.0/10 | 可复现 7.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Chaeyoung Jung：Meta；KAIST
- Juil Koo：Meta；KAIST
- Kim Jun-Seong：Meta；POSTECH
- Teja Gollapudi：Meta
- Siddhant Arora：Meta
- Renjie Tao：Meta
- Kai Sun：Meta
- Haibin Wu：Meta
- Joon Son Chung：KAIST
- Anuj Kumar：Meta
- Ahmed Aly：Meta
- Yue Liu：Meta
- Seungwhan Moon：Meta
- Xin Luna Dong：Meta
- Zhaojiang Lin：Meta

## 📌 核心摘要

**问题与瓶颈：** 主动式第一视角助手接收从片段起点到当前时刻 t 的第一视角视频与音频，输出此刻保持沉默还是开口提醒及一句话内容。佩戴者忙于他事时，视野外声源变化只能靠声音察觉，例如先前启动的微波炉在身后从嗡鸣变为完成提示音，而头部转动使相机同样看不见该声源。现有音频视觉基准多考察可见声源，流式与主动式基准又在不同对象上分别考感知与决策，使一次错误提醒无法归因到感知失败还是决策失败。

**核心思路与方法架构：** EgoSOS 的核心洞察是把同一声源贯穿感知与决策，用同一套可验证提醒规则统一判定，从而分离感知瓶颈与决策瓶颈。管线第一步从纯文本视觉叙述中挖掘独立发声生命周期，选定待跟踪声源而不看听片段，避免向后续提问泄漏答案。第二步由 Gemini 3.1 Pro 提议候选变化时刻，再经人工逐条核验、修正并补漏，修正或新增超过半数问题以消除生成偏置。第三步围绕同一具名声源构建 R1 感知、R2 跟踪与 R3 干预问题，主动式任务沿同一变化在说话窗口 W 内外设置多个固定查询时刻追问是否应提醒。全部评测模型冻结参数，以贪婪解码生成，反应式问题至多 96 个新词元而主动式查询时刻至多 64 个词元，结构化推理与对象记忆仅以文本形式外加而不更新权重，直击离屏关联与何时开口的根因。

**关键实验与核心代价：** 在 380 个片段上，反应式平均准确率方面 Gemini 3.1 Pro 为 60.8% 高于最佳开源模型的 32.1%，主动式平衡准确率方面其自发任务 62.3% 与请求任务 60.3% 高于随机猜测的 50.0%，但在相同协议下仍低于人类反应式约 18 个百分点与主动式约 31 个百分点。Oracle 记录使 Gemini 3.5 Flash 的 R1 从 49.1% 变为 95.3% 且 R2 从 55.6% 变为 93.8%，而自发任务仅从 58.4% 变为 83.3%，说明感知修复后决策仍是瓶颈，结构化推理与确定性脚本才分别进一步推高至 89.1% 与 95.7% 上限附近。自动对象记忆使 MiniCPM-o 4.5 的 R1 从 30.6% 变为 37.8%，叠加结构化推理后自发任务从 45.8% 变为 53.8%，仍远低于 oracle 上限。作为免训练诊断基准，EgoSOS 不训练新权重，代价集中在推理与人工核验，Gemini 得分取三次运行平均，候选时刻精度仅 67.3% 而召回率为 85.7%，故超过半数问题需人工修正或补加。固定查询时刻比每 2 s 连续轮询节省约 22 倍调用量，提醒中约 90% 为误报且记住历史提醒只会更安静而非更准时，因此该高效评测不低估模型。

**适用边界与深读导览：** 结论仅在客观提醒规则下成立，即仅当变化发生在视野外且非佩戴者直接造成时才应提醒，不覆盖佩戴者已察觉或个性化偏好，数据亦偏向厨房场景的 280 个 EPIC-KITCHENS 片段与 100 个 Ego4D 片段。长片段中位数为 177 s 且平均为 264 s，固定查询时刻经连续评测验证与逐 2 s 决策排序一致，不因忽略历史提醒而低估模型。深读可查第 3.1 节与附录 B 的三阶段管线与模板、第 3.2 节公式 2 的提醒规则与窗口定义、第 4.3 节表格 3 的 oracle 诊断与第 4.4 节表格 4 的训练无关基线。

## 🔗 开源与复现资源

- 论文所列链接：<https://cyongong.github.io/egosos/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视野外声音变化为何同时难住感知与发声抉择

在佩戴第一视角设备时，主动助手需要在佩戴者未开口时判断是否出声提醒，而视野外声音往往是唯一线索。以微波炉为例，佩戴者在水槽处忙碌时，身后加热完成由嗡鸣转为提示音，头戴相机随头部转动同样看不见声源，助手必须将提示音与早先见过的微波炉联系起来，并确认加热已经结束。同时，对于视野内变化或佩戴者亲手造成的变化，助手应当保持沉默，因为佩戴者大概率已经知晓。这种在看不见处听出变化并决定何时开口的能力，正是主动自我中心助手的核心考验。

评测的输入是片段起点至查询时刻 \(t\) 的完整音视频流，模型不得看到未来。被动问题在单个时刻给出 4 个选项，选项已写明早先步骤会发现的内容，从而将考验聚焦于当前步骤。主动问题则在变化前后多个时刻重复询问，模型需自行输出 [SPEAK] 并命名声源与变化，或输出 [SILENT] 保持沉默。提醒规则只看两条可核验条件，即变化发生在视野外且非佩戴者直接造成，满足才应提醒。一次应提醒的变化会打开发声窗口，直至声源回到视野或声音再次变化才关闭。

为定位该任务的增量，需对比既有基准在自我中心、音视频、流式、主动、视野外音频、状态跟踪与同源感知到抉择等维度的覆盖情况。下表精简自原文完整 Table 1，选取视野外音频、同源评测与规模列，可见仅 EgoSOS 同时满足全部要求，这也是后续分离两类瓶颈的前提。

| Benchmark | Off-screen audio | Perception →decision | #Clips | #Questions |
| --- | --- | --- | --- | --- |
| EgoSound (2026a) | △ | ✗ | 900 | 7,315 |
| EgoAVU-Bench (2026) | ✗ | ✗ | 900 | 3,000 |
| OmniPro (2026) | ✗ | ✗ | 1,262 | 2,700 |
| EgoSOS (Ours) | ✓ | ✓ | 380 | 2,249 |

精简表显示，自我中心音视频理解两项基准均无流式与主动设计，原文完整 Table 1（本精简表未列出）的视觉流式与音视频主动流式行虽有流式与主动，但视野外音频与同源评测列均为缺失或部分覆盖。EgoSOS 以 380 个片段与 2,249 个人工核验问题补上该空白，其中 1,721 个为被动问题，528 个主动问题在 1,649 个查询时刻计分，片段平均时长为 264 s，中位为 177 s，总计 27.9 小时。其中 152 题含多个同时发声源，94 题问及双声源状态，需同时答对每条声源。这种在同一声源上同时考验感知与抉择的设计，使得失败提醒可追溯至听错声源、听错变化或选错时机，而非不同事件间的混淆。

### 同一水壶上的三步任务与两种主动考验

EgoSOS 将一次提醒拆为先后三步，前两步考验感知，第三步考验抉择，且 5 类题目均建在同一声源上。以水壶为例，助手先要在嗡鸣中认出视野外的水壶，再判断其声音是持续还是变化，最后决定是否开口。被动任务对应三步各一题，主动任务则将第三步放在无选项的时间线中考验，分别对应无提示的自主守候与有明确请求的两类情形。R1 看过去 3 s，R2 与 R3 看过去 5 s，自主回看至查询时刻，请求看过去 5 s，这种同源设计让感知与抉择的失败可在同一变化上直接对比。

#### 同一声源上的被动选择题

提醒规则的计算目标是判断给定声源 \(s\) 在变化时刻 \(\tau\) 是否应当提醒，关键符号包括声源编号 \(s\)、变化时刻 \(\tau\)、可见性函数 \(v_s\) 与佩戴者造成标记 \(h_s\)。\(v_s\) 为 1 表示在视野内，为 0 表示在视野外，\(h_s\) 为 1 表示佩戴者直接造成。被动第三题与主动任务均以该判断为依据，区别在于被动题只看过去 5 s 内是否存在满足条件的 \(\tau\)，而主动任务还需判断当前查询时刻是否落在发声窗口内。

\[\begin{aligned} \displaystyle y(s,\tau)=\texttt{alert}\iff{} \displaystyle(s,\tau)\in\mathcal{C}_{2}, \\ \displaystyle v_{s}(\tau)=0,\ h_{s}(\tau)=0. \end{aligned}\]

该式的物理直觉是只有视野外且非佩戴者造成的新变化才值得提醒，视野内变化或佩戴者亲手操作均视为佩戴者可能已知。若取极端，全部变化都提醒会导致在视野内与佩戴者造成处大量误报，全部沉默则漏掉真正需要提醒的视野外变化。该输出直接驱动被动题的发声与沉默选项划分，并为自主任务生成发声窗口与沉默窗口标签，为请求任务生成仅在变化后 2 s 内发声的标签。自主窗口在 \(\tau\) 打开，在声源回视野或声音再变时关闭，请求任务则在变化前 5 s、后 2 s 与后 9 s 各设查询时刻。

#### 无选项时的持续守候

为看清 5 类题目在时间轴上的关系，下图以同一水壶贯穿被动三问与两种主动考验，展示胶片、音频波形与查询时刻的对应。图中绿色为感知题，黄色为抉择题，粉色圆点为主动查询时刻，音频带标出水壶声的持续区间，画面标签区分视野内与视野外，该布局有助于理解查询窗口与发声窗口的区别。

[![原论文 Figure 2：Task taxonomy of EgoSOS. All tasks are built on the same kettle.](https://arxiv.org/html/2612.01461v1/EgoSOS_task.png)](https://arxiv.org/html/2612.01461v1/EgoSOS_task.png)

*论文图 2：同一水壶贯穿五任务的时间线：被动三问与两种主动守候的查询时刻与发声窗口（原论文 Figure 2）。*

像素显示胶片自 0:05 延续至 2:05，音频带以橙色标出水壶声自 0:16 至 2:05，粉色圆点标出 0:11、0:18 与 0:25 等主动查询时刻。01:00 处规则要求沉默，因为水壶在 00:55 回到视野并关闭窗口。02:05 处佩戴者在视野内关停水壶，规则同样要求沉默，但事先请求会在此时要求提醒。这种同一时刻因规则不同而答案相反的安排，正是区分自主守候与请求提醒的关键。

### 从旁白挖片段到同源出题的三阶段构建流程

构建从长视频旁白出发，先由文本模型依据佩戴者动作叙述挖掘可能在无人看管时持续发声的对象，并截取离开至返回的区间，合并重叠片段以保留同片段多声源问题。该流程保留 Ego4D 与 EPIC-KITCHENS 长视频来源，新增视野外跟踪与同源出题环节。端到端以 1 秒为例，模型收到的是自片段起点至查询时刻 \(t\) 的叠加时钟视频文件，文件以 360p 与 2 fps 封装画面，以单声道 64 kbps 封装音频。专有接口每秒约取 1 帧，流式模型每秒取 1 帧至 2 帧并保留音频，其余开源模型按默认采样少量帧，中间张量形状与特征维度等细节原文未披露。

#### 先看后听与只听校准的标注

下图概括三阶段流程，阶段 1 从叙述挖片段与待跟踪声源，阶段 2 以音视频跟踪记录可见性与声音，再以纯音频校准变化并挖掘候选时刻，阶段 3 围绕核验后时刻生成被动与主动题目。图中绿色为可见区间，橙色为声音区间，红色为变化，人工核验在时间线与题目两处把关，该分工旨在减少视频对声音判断的牵引。

[![原论文 Figure 3：Data construction pipeline.](https://arxiv.org/html/2612.01461v1/EgoSOS_pipeline.png)](https://arxiv.org/html/2612.01461v1/EgoSOS_pipeline.png)

*论文图 3：三阶段构建流程：旁白挖片段、音视频跟踪加纯音频校准、模板出题与人工核验（原论文 Figure 3）。*

像素显示阶段 2A 由音视频模型跟踪候选声源，2B 仅听音频确认变化并给出精确边界，2C 从精炼时间线挖出可听而不可见时刻与持续变化时刻。2B 以变化点为中心放置 10 s 窗，遇早已变化或尚未变化则前后移动，遇遮蔽则丢弃。人工核验聆听全部片段，修正或补足超过半数问题，阶段 2 提案时刻精度为 67.3%，召回为 85.7%，200 题抽检中平均 97.5% 被判有效，仅 1.0% 被 2 名核验者同时标记，感知与主动的一致性系数分别为 0.79 与 0.78。

#### 可听而不可见与持续变化的时刻集合

候选时刻挖掘的计算目标是从精炼时间线中找出需出题的时刻，关键符号包括声源 \(s\)、时刻 \(t\)、声音描述 \(\sigma_s\) 与可见性 \(v_s\)。\(\sigma_s\) 为空集表示静默，非空表示可听，\(v_s\) 为 0 表示视野外。\(t-\) 与 \(t+\) 分别表示紧前与紧后，变化仅保留新态持续的开始、停止或响度与音色改变，佩戴者造成标记 \(h_s\) 则另由叙述判断。

\[\begin{aligned} \displaystyle\mathcal{C}_{1} \displaystyle=\{(s,t)\mid\sigma_{s}(t)\neq\varnothing,\ v_{s}(t)=0\}, \\ \displaystyle\mathcal{C}_{2} \displaystyle=\{(s,t)\mid\sigma_{s}(t^{-})\neq\sigma_{s}(t^{+})\}, \end{aligned}\]

该式的物理直觉是 \(\mathcal{C}_1\) 捕捉可听而不可见的守候点，\(\mathcal{C}_2\) 捕捉声音状态发生持续改变的提醒候选。若取极端，短暂重叠或一闪而过的波动不计入 \(\mathcal{C}_2\)，被遮蔽的变化直接丢弃，回到视野或再次变化则关闭既有窗口。该输出直接锚定查询时刻，R1 在 \(\mathcal{C}_1\) 时刻问过去 3 s 内何者在视野外发声，R2 与 R3 在 \(\mathcal{C}_2\) 后数秒问过去 5 s 内如何变化与是否开口，主动任务则围绕同一 \(\tau\) 布置多个查询时刻。

### 十四模型落后于人的主结果与可见性及变化偏向

评测对所有模型输入同一叠加时钟的视频文件，文件自片段起点至查询时刻 \(t\)，画面为 360p 与 2 fps，音频为单声道 64 kbps，各模型按默认预处理与系统提示运行，不可见未来。解码多为贪心，被动最多生成 96 个新词，主动查询时刻最多 64 个，思维型模型按推荐采样并取推理后回复，专有两款取 3 次平均。指标方向均为越大越好，被动为四选一准确率，主动为发声与沉默召回均值的平衡准确率与发声精度，随机与答案类型先验作为参照，人类在 390 题子集上按相同流程作答，区间来自 380 个片段的 10,000 次自助重采样。模态消融显示缺音频或视频均下降，纯文本平均仅 35.0% 与 23.5%，见原文完整 Table S14（本精简表未列出），说明题目需双模态。

#### 主表揭示的全面差距

下表精简自原文完整 Table 2，保留随机、先验、两款专有与流式代表在 R1、R2、R3 与两类主动任务上的总体表现，用于比较感知与抉择的跨行趋势。完整 14 模型的其余开源行与分类型列见原文完整 Table 2（本精简表未列出），方向均为越大越好，精度无发声时无定义。

| Model | Reactive (Acc.) R1: Perceive All | Reactive (Acc.) R2: Track All | Reactive (Acc.) R3: Intervene All | Reactive (Acc.) Avg. | Proactive Self-init. BAcc | Proactive Requested BAcc |
| --- | --- | --- | --- | --- | --- | --- |
| Random | 25.0 | 25.0 | 25.0 | 25.0 | 50.0 | 50.0 |
| Answer-type prior | 32.9 | 35.0 | 48.5 | 38.8 | 50.0 | 50.0 |
| Gemini 3.1 Pro (2026a)† | 61.6 | 60.3 | 60.5 | 60.8 | 62.3 | 60.3 |
| Gemini 3.5 Flash (2026b) | 49.1 | 55.6 | 56.4 | 53.7 | 58.4 | 57.7 |
| MiniCPM-o 4.5 (2026b) | 30.6 | 32.2 | 25.8 | 29.5 | 45.8 | 54.9 |

精简表显示 Gemini 3.1 Pro 在 R1、R2 与 R3 上分别为 61.6%、60.3% 与 60.5%，平均为 60.8%，Gemini 3.5 Flash 平均为 53.7%，而所展示的流式代表 MiniCPM-o 4.5 平均为 29.5%。原文报告最强专有平均落后人类约 18 个百分点，被动约 31 个百分点在主动上，人类在原文完整 Table S3（本精简表未列出）中被动平均为 79.0%，主动为 81.1% 与 90.0%。开源多在 21.9% 至 32.1% 间近随机，无一显著超答案类型先验，主动平衡准确率多在 50% 附近，OmniVinci 从不发声，发声精度多在 20% 至 40% 区间，代价是大量误报与错失时机。

#### 可见干扰物与持续音误报

为解释被动失败的来源，下图左为 R1 在同时含两类干扰物问题上可见与不可见选择的比值，虚线 1 为无偏好，右为单声源持续发声 5 s 时被误报为开始或停止的比例。横轴分别为比值与百分比，纵轴为 14 个模型，红色为专有，蓝色为开源，该视图可同时看到偏向强度与例外。

[![原论文 Figure 4：Perceive and Track biases. (a) R1: selection rate per visible distractor over that per non-visible…](https://arxiv.org/html/2612.01461v1/EgoSOS_fig4.png)](https://arxiv.org/html/2612.01461v1/EgoSOS_fig4.png)

*论文图 4：感知偏向的两组条形：可见干扰物选择比与持续音误报为变化的比例（原论文 Figure 4）。*

像素显示左图全部条形均在 1 右侧，比值自 1.29 至 4.25，其中 Gemini 3.5 Flash 达 4.25，OmniVinci 达 4.21，置换检验均显著，说明各模型更易选视野内干扰物。右图除双 Gemini 均为 28% 外，其余多在 69% 至 100% 间将持续音报为变化，Qwen3-Omni-Thinking 例外为 26% 因其很少报变化。对照显示在视野内无变化问题上准确率高 9 至 17 个百分点，见原文完整 Table S16（本精简表未列出），说明失败不只是通用听觉弱，更在视野外加重。

### 标注信息分离出的感知瓶颈与抉择瓶颈

为分离感知与抉择，诊断给 Gemini 3.5 Flash 逐级叠加标注记录，记录列出查询窗口内每条可听声源的身份、状态与可见性，佩戴者造成也在状态中标记。自主任务的状态还记录回视野时刻以标定窗口关闭，结构化推理要求模型先回答固定分解问题再给出答案，确定性脚本直接对记录套用规则作为参照，避开提案模型的偏好影响。子集上两款开源各以 253 个被动问题与 228 个自主查询时刻验证，格式与记录文本与主诊断一致。

|  | Perception | Perception | Decision | Decision | Decision |
| --- | --- | --- | --- | --- | --- |
| Oracle record | R1 | R2 | R3 | Self-init. | Requested |
| Base | 49.1 | 55.6 | 56.4 | 58.4 | 57.7 |
| + Source identity | 80.1 +31.0 | 67.1 +11.5 | 61.5 +5.1 | 66.8 +8.4 | 62.2 +4.5 |
| + Source state | 79.9 −0.2 | 90.1 +23.0 | 78.4 +16.9 | 75.7 +8.9 | 83.7 +21.5 |
| + Source visibility | 95.3 +15.4 | 93.8 +3.7 | 93.1 +14.7 | 83.3 +7.6 | 81.5 −2.2 |
| + Reasoning | 93.2 −2.1 | 95.0 +1.2 | 93.5 +0.4 | 89.1 +5.8 | 95.5 +14.0 |

叠加显示声源身份使 R1 提升 31.0 个百分点至 80.1%，状态使 R2 提升 23.0 个百分点至 90.1%，可见性再使 R1 提升 15.4 个百分点至 95.3%，R3 提升 14.7 个百分点至 93.1%，两感知任务均超 93%。同一记录下自主与请求主动仅为 83.3% 与 81.5%，结构化推理后至 89.1% 与 95.5%，而无模型脚本达 95.7%，高模型 12.4 与 6.6 个百分点。两款开源在子集上 R3 仅 58% 至 65%，见原文完整 Table S18（本精简表未列出），说明知晓何事仍难定何时开口。

针对两处瓶颈，训练无关基线分别构建自动对象记忆与结构化推理。记忆由 Gemini 3.5 Flash 以 10 s 窗每 5 s 推进，先仅听音频列出声音再结合视频归因，记录发声、可见与佩戴者造成区间，评测时以同标注格式作为参考并提醒可能遗漏。推理沿用诊断的固定提问，普通思维链作为对照以检验增益是否仅来自更长推理。

| Condition | Perception R1 | Perception R2 | Decision R3 | Decision Self-init. | Decision Requested |
| --- | --- | --- | --- | --- | --- |
| Base | 49.1 | 55.6 | 56.4 | 58.4 | 57.7 |
| + Memory | 54.7 | 57.3 | 59.3 | 60.8 | 60.3 |
| + Reasoning | 59.1 | 57.2 | 59.3 | 65.9 | 66.7 |
| Base | 30.6 | 32.2 | 25.8 | 45.8 | 54.9 |
| + Memory | 37.8 | 36.0 | 27.8 | 49.5 | 54.8 |
| + Reasoning | 42.2 | 37.4 | 25.8 | 53.8 | 55.6 |

记忆使 Gemini 3.5 Flash 的 R1 自 49.1% 升至 54.7%，R2 自 55.6% 升至 57.3%，MiniCPM-o 4.5 的 R1 自 30.6% 升至 37.8%，主动分别至 60.8% 与 49.5%。叠加结构化推理后主动至 65.9% 与 53.8%，R1 至 59.1% 与 42.2%，普通思维链几乎无增益。内容裁判显示 Gemini 3.1 Pro 在 327 个窗口内时刻仅 42.9% 说对声源与变化，最佳开源为 16.8%，见原文完整 Table S7（本精简表未列出）。两者仍远低于标注记录，连续全片判决记住既往提醒后更安静但时机未改善，误报中约九成在窗口外，瓶颈均未闭合。

### 可验证规则的近似边界与复现选型建议

#### 提醒规则与时间线的分工

提醒规则以视野外且非佩戴者造成近似佩戴者可能错过，佩戴者是否真正注意或是否想要的主观标准未直接评测。时间线记录每条声源的身份、状态、可见性与佩戴者造成标记，为个性化或主观规则留下可重标基础。自主提醒沿用同一规则，变化一旦满足条件即打开发声窗口 \(W=[\tau,\tau_{e})\)，直至声源回到视野或声音再次变化才关闭。受邀提醒则以佩戴者事先点名的变化为准，仅在变化后 5 秒内允许发声，变化前与超时后均应保持沉默。场景聚焦日常尤其是厨房，炊具与电器在无人看管时持续发声，另有车辆、电动工具与他人说话等 52 类声源，R1 答案覆盖其中 45 类，窗口中位自主发声与沉默分别为 8.6 秒与 8.5 秒。

数据组织分 3 段衔接。先从佩戴者行为叙述中挖掘可能在无人看管时发声的片段并合并重叠区间，再结合视频与音频逐条跟踪声源何时在视野内、何时发声以及声音如何变化。为避免视频诱导判断偏向视野内目标，声音变化另以纯音频复核起止时刻并剔除被掩蔽的变化，随后从精化时间线中挖掘视野外可听时刻与声音变化时刻。全部时间线与题目均经人工逐片试听核验，修正或补增半数以上题目，并在盲测中取得较高有效率与一致性。

#### 连续评估与输入核查的执行过程

固定查询时刻近似连续轮询，在 109 个含窗口片段上与每 2 秒判决的差异在 3 个百分点内，且排序一致。在提示中加入既往提醒后发声率降至 10% 至 35% 但时机比回落至约 1，说明少说并未带来更准时。整片每 2 秒判决显示两款专有模型在窗口内外发声比为 3.8 与 4.0，而开放流式模型接近 1。按窗口与提醒计分时，专有模型召回约半数窗口，但约九成提醒落在窗口之外，与随机打乱提醒时刻的分数仅差约 1 个百分点。将窗口延长 10 秒后分数至多升至 11.8，说明误报多远离任何发声窗口。

输入核查保证比较条件一致。全部片段统一裁至从 0 秒起并叠加分秒时钟，所有模型均从片头看到查询时刻且不超过每秒 2 帧，解码与采样按各自默认设置执行。多数模型能正确读出末帧时钟，个别模型因均匀采样或音频截断而缺失最后 5 秒输入，但仅用最后 30 秒重测并未明显回升，说明低分并非单纯缺失尾段输入所致。去除任一模态后两款专有模型在各项任务上均下降，仅用文字时更低于答案类型先验，表明题目同时需要声音与画面。

#### 记忆与推理协作及复现边界

自动对象记忆先以 10 秒窗每 5 秒步进处理流，每窗先只听音频列出全部声音并延续仍在响的音，再结合视频把每段音归属到已知或新声源，并标注是否由佩戴者造成与何时在视野内。代码把区间拼接到各声源的可听与可见时间线，渲染格式与标准记录一致，并注明自动记忆可能遗漏，提醒模型兼顾音视频核对。结构化推理把抉择拆成固定问题，先确认此刻钟点与覆盖时段，再判断题型是辨认声源、描述变化还是决定发声，继而逐项核对是否在视野外、是否由佩戴者造成以及窗口是否已关闭。普通逐步思考未带来同等增益，说明增益来自问题分解而非单纯拉长推理。

复现方面，本文评估阶段无模型训练与梯度更新，记忆与推理均为冻结调用，原文称基准将公开且完整提示将随代码发布，正文提及项目页但未披露代码、权重与数据是否已可下载运行，附录给出各阶段提示要点与核验细节。试听建议对照原文示例聆听全片，观察视野外持续音与提示音的边界。选型上需为感知配自动记忆，为抉择配结构化分解，并以人工核验约束误报与延迟，方能在厨房等高频场景中稳妥试用。

全库含 380 个片段共 27.9 小时，平均 264 秒，中位 177 秒，其中 280 个来自厨房活动，100 个来自更广泛的日常采集。2,249 道人工核验题目含 1,721 道即时题与 528 道主动题共 1,649 个查询时刻，半数以上题目在核验中被修正或补增。盲测 200 题中平均 97.5% 被判有效，双方均判无效的仅 1.0%，一致性达较高水平。人类在同题子集上即时平均约 79.0%，主动约 81.1% 与 90.0%，均明显高于全部 14 个模型，说明题目可解但需细听。

#### 标准记录对照与误报来源

标准记录对照进一步区分感知与抉择的责任归属。同一份身份、状态与可见性记录交由确定性脚本执行提醒规则时，自主提醒可达 95.7% 平衡准确率，而同一模型持相同记录仅得 83.3%，加入结构化分解后为 89.1%。差距说明记录已含抉择所需信息，短板在模型执行规则与判断窗口关闭时机的过程。开放模型持完整记录时在两项感知任务上明显回升，但在直接判断是否发声时仍只得 58.1% 至 64.5%，主动任务至多 65.7%。误报多为条件或时机错配，而非虚构未发生的变化，核验者在全部沉默时刻试听后未发现可报而未标的变化。

内容核查只认同时说对声源与变化的提醒。评判者对照人工标注与核验后时间线，按是否点名正确声源、是否描述正确变化以及是否附加无依据断言划分等级，仅最高等级计为正确。专有模型在窗口内虽频繁发声，但正确说对变化的比例明显偏低，开放模型则常不发声或只说有声而说不对来源与变化。多数误报对应片中真实发生但条件不符或时机已过期的变化，而非完全虚构，沉默时刻复听亦未发现漏标的可报变化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测文件为 360p 与 2 fps 画面加单声道 64 kbps 音频，查询窗口为 R1 过去 3 s 与 R2 与 R3 过去 5 s，自主任务回看至查询时刻，标注用 10 s 窗每 5 s 推进，流式以至多 2 s 为单位，MiniCPM-o 4.5 以 1 s 块运行，延迟与 RTF 等原文未披露
- **训练与评测数据**：380 个片段中 280 个来自 183 个 EPIC-KITCHENS 视频与 100 个来自 86 个 Ego4D 视频，平均 264 s 中位 177 s 总计 27.9 小时，2,249 个人工核验问题含 1,721 个被动与 528 个主动在 1,649 个查询时刻计分，覆盖 52 类声源
- **算力与训练耗时**：原文未披露训练用 GPU 或 TPU 型号数量与训练步数耗时，本次为无模型训练的冻结评测，评估调用专有接口与 12 个开源模型本地运行，连续评估在 109 个片段上每 2 s 判决共 17,220 次
- **核心超参数与配置**：无优化器学习率与批大小等训练超参，推理多为贪心解码，被动最多 96 个新词主动最多 64 个，思维型按温度 0.6 采样至多 4,096 个词，专有两款取 3 次平均，结构化推理放宽至 1,024 个词
- **推理速度与部署开销**：参数量覆盖 7B 至 30B-A3B，原文未披露 RTF 与显存开销，固定查询时刻比全片每 2 s 连续评估约少 22 倍调用，记住既往提醒后发声率降至 10% 至 35% 但时机未改善
- **开源产物与协议状态**：原文称基准将公开且完整提示将随代码发布，正文提及项目页但未披露代码权重数据是否已可下载运行，附录给出各阶段提示要点与核验细节，是否可直接运行原文未披露
- **附录与补充材料要点**：附录给出被动与主动示例时间线与答案依据，三阶段提示与过滤规则，候选时刻精度 67.3% 与召回 85.7% 及生成偏好对照，人类有效性 97.5% 与一致性，输入覆盖时钟读取格式与内容裁判及连续评估，模态遮蔽与同源配对等分析与局限讨论

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.01461v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同源贯穿感知与决策的离屏基准设计以C1与C2及提醒规则统一判定，有效分离两处瓶颈。

- 核心优势：三阶段管线经人工逐条试听修正超半数问题且盲测有效性达97.5%一致性较高。

- 核心优势：来源身份状态可见性逐级累加诊断使感知达95%以上而主动决策仍困难，证据链完整。

- 主要短板：基准仅承诺很快发布而无数据集下载链接与开源协议，产物尚未实际可用。

- 主要短板：未提供实测RTF与算法前瞻及帧延迟和硬件规格，仅为离线固定查询评测。

- 主要短板：数据偏向厨房场景且客观规则不覆盖佩戴者已察觉或个性化偏好，适用边界较窄。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
