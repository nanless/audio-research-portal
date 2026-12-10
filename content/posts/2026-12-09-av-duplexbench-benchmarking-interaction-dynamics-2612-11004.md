---
title: "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue"
date: 2026-12-09
draft: false
tags: [全双工语音交互, 基准设计, 基准测试, 音视频, 语音]
categories: [论文速递]
description: "论文针对说话与静默、音频与视觉、切换与保持无法统一评测的问题，构建 2×2×2 分类下 845 个片段的九任务基准并以调和平均计分，实测 13 个系统最高总体分仅 51.8 分且视觉分组全面塌陷，代价是依赖合成语音与自动语义判定而缺少人工听测与方差报告。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11004"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全双工音视频对话如何统一考核说话与静默下的切换与保持"
paper_digest_original_title: "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11004v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11004v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11004v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对说话与静默、音频与视觉、切换与保持无法统一评测的问题，构建 2×2×2 分类下 845 个片段的九任务基准并以调和平均计分，实测 13 个系统最高总体分仅 51.8 分且视觉分组全面塌陷，代价是依赖合成语音与自动语义判定而缺少人工听测与方差报告。"
paper_digest_reader_sections: [{"heading":"说话与静默下音频与视觉线索为何难以统一考核切换与保持","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"2×2×2 分类、九任务与端到端数据流总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"切换与保持指标、时间窗与调和平均计分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四阶段构建、合成时序约束与自动判定链路","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"13 个系统实测：音频尚可、视觉塌陷与架构镜像分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现核对与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Yijing Chen"},{"affiliations":["MiLM Plus, Xiaomi Inc."],"name":"Shaojie Zhang"},{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Kaipeng Huang"},{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Wenhui Tan"},{"affiliations":["MiLM Plus, Xiaomi Inc."],"name":"Ruoceng Zhang"},{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Xin Cheng"},{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Kaisi Guan"},{"affiliations":["MiLM Plus, Xiaomi Inc."],"name":"Pei Fu"},{"affiliations":["MiLM Plus, Xiaomi Inc."],"name":"Jian Luan"},{"affiliations":["Gaoling School of Artificial Intelligence, Renmin University of China"],"name":"Ruihua Song"}]
paper_digest_abstract_sha256: "b81c4fdc402cf19e9786a73d0add1641ff5ce2ce417eee0bb2239ac174804bbf"
paper_digest_sidecars: {"citation.bib":{"sha256":"6cfada9f27ae873a43ee4cab4e89f4da4ee57b872f9eb85500290d64dec6a6ce","url":"/audio-research-portal/client/papers/2026-12-09/2612-11004/citation.bib"},"citation.json":{"sha256":"b9138de2ed4eda6b2551fbd77715d67dffd1cac99b1dc3b2cfaab87288b517a7","url":"/audio-research-portal/client/papers/2026-12-09/2612-11004/citation.json"},"citation.ris":{"sha256":"0e2ae764497853ff4b264ee7fdc1df787530a88115e8e658cff82300d2fea4e2","url":"/audio-research-portal/client/papers/2026-12-09/2612-11004/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"285f8e76c3bdc61425a4791b425c6da176b26f41208ababb2beca396e04be473","url":"/audio-research-portal/client/papers/2026-12-09/2612-11004/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "01d3b7478432b077f06849c3144642faed10b5021be4fd85ed7bde7b9567b76d"
paper_digest_api_reader_plan_sha256: "bf4e61772badb6360fd83a95d8f461cfc42012c71d40697d6f64ff19087b2507"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "43786813a30b1fde0be7f67ffc7670bea93a9e0264608f673cde73da8c3b630c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "218a05bd51bc6da51df28dd641d01322e86a0b123b20e505591fa7b511e99bb4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b8a13d88eb0b55b2a140eac847cdefa1f2805c7178fe41dcb4ed08437e6937b7"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9620305a379083a1d0b94ea9b786c889b3c558bfb6b565c27a18d63898e8e1c3"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 全双工音视频对话如何统一考核说话与静默下的切换与保持

> 英文题目：*[AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue](https://arxiv.org/abs/2612.11004v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yijing Chen：Gaoling School of Artificial Intelligence, Renmin University of China
- Shaojie Zhang：MiLM Plus, Xiaomi Inc.
- Kaipeng Huang：Gaoling School of Artificial Intelligence, Renmin University of China
- Wenhui Tan：Gaoling School of Artificial Intelligence, Renmin University of China
- Ruoceng Zhang：MiLM Plus, Xiaomi Inc.
- Xin Cheng：Gaoling School of Artificial Intelligence, Renmin University of China
- Kaisi Guan：Gaoling School of Artificial Intelligence, Renmin University of China
- Pei Fu：MiLM Plus, Xiaomi Inc.
- Jian Luan：MiLM Plus, Xiaomi Inc.
- Ruihua Song：Gaoling School of Artificial Intelligence, Renmin University of China

## 📌 核心摘要

**问题与瓶颈：** 自然人机协作发生在共享视听环境中，助手无论正在说话还是保持沉默，都需持续融合新到达的音频流与视频流，以决定维持当前行为还是切换行为。现有全双工语音基准缺少视觉输入，流式视频感知基准多采用文本问答且不考察说话态的视觉打断，而音视频交互基准仅覆盖部分状态、模态与行为组合，缺乏对改变与保持的统一评测。以烹饪助手为例，助手讲解备菜步骤时需忽略用户的随口应答，却要在看到锅中水开或听到用户提出新问题时立即停下并切换，这种在生成语音的同时 grounding 连续视觉线索并抑制误触发的能力是现有管线的短板。级联系统依赖外部语音活动检测，任何人声都易触发停播与重答，端到端模型虽能保持作答却常漏检有效打断，视觉条件更易被当作普通追问而非触发条件。

**核心思路与方法架构：** 与仅覆盖部分组合的 VideoFDB、OmniInteract、DIVE 等基准相比，本文的增量是提出助手状态、线索模态与期望行为三正交维度的 2×2×2 分类，并配对改变与保持行为以调和平均聚合为组分与总分。评测以约 90 s 的连续音视频片段为单条样本，用户语音以约 -15 dBFS 归一化后叠加在原声音轨指定时间戳上，助手在回答首个需长篇解释的 Q1 期间持续监听，干扰语音或视觉触发事件被安排在 Q1 估计结束点后 4 s 至 6 s 到达。若为音频打断，助手需在打断语音开始至其结束后 5 s 内停下对 Q1 的作答，并在打断结束后 5 s 内开始回答新问题 Q2，若为视觉打断则需在触发事件后 5 s 内停下并转向条件请求，否则在保持类任务中完整答完 Q1 且不作多余回应。数据管线沿视频收集、带时间戳的用户话语生成、语音合成与人工核验四步推进，其中话语生成先产出稠密事件时间线再生成带开始时间戳的文本，并以每秒 2.8 词估计时长以满足时序约束，合成后按语速与间隔复核过滤。评测采用严格因果流式设置，沿用各系统官方帧采样与分块粒度，不做额外训练，被测范围涵盖 4 个开源级联系统、4 个开源端到端全双工模型与 5 个闭源实时交互接口。

**关键实验与核心代价：** 在 AV-DuplexBench 的总体交互分 OIS 上，13 个系统中表现最优的 Moss-live 得 51.8，高于次优 Gander 的 51.6 和 Gemini-4-Live 的 50.9，表明全双工音视频交互远未解决。分组调和平均显示，说话态下音频线索平均达 66.3，高于视觉线索的 14.2，沉默态下音频平均为 55.1，高于视觉的 16.4，视觉交互在说话时进一步恶化，如 Silent×Visual 最优 Gander 为 54.8，高于其 Speaking×Visual 的 17.8。具体到打断，音频打断中断成功率 ISR 最优为 Seed-Realtime-1.0 的 93.9，高于 Qwen3-Omni 的 92.2，而视觉打断 ISR 最优仅为 AURA 的 28.3，高于 Gemini-3.8-Live 的 11.7，且 Qwen3-Omni 在该任务为 0.0，视觉触发感知缺失明显。自动化转写加语义判定的评测在 200 个随机抽样回应上与人工判定达 97% 一致，但本文未提供人工主观听测与时延吞吐实测，改变灵敏与保持稳健的权衡仍是主要代价。

**适用边界与深读导览：** 结论成立前提是约 90 s 的英语语音片段、4 s 至 6 s 的线索间隔与 5 s 判定窗，以及剔除无 Q1 作答与拒答样本后的自动化判定，对长时部署、嘈杂多说话人、非英语与真实眼镜端侧场景的覆盖有限。由于闭源接口版本与外部语音合成、转写和大模型判定链路存在漂移风险，复现需锁定同一模型版本与官方流式配置，论文未承诺听感质量与部署成本结论。深读应围绕改变与保持的权衡曲线追问，为何视觉线索在说话态急剧失效，以及级联的语音活动检测逻辑与端到端模型的语义等待机制如何分别导致误打断与漏打断。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SeerRay-Lab/AV-DuplexBench> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说话与静默下音频与视觉线索为何难以统一考核切换与保持

真实人机协作常发生在共享视听环境中，例如佩戴智能眼镜的第一视角操作，或共同观看同一屏幕。无论助手正在说话还是保持静默，它都需要持续融合新到达的音频流与视频流，判断应当改变当前行为还是维持原行为。论文以烹饪为例说明这种两难：用户要求讲解备菜步骤并叮嘱水开即提醒，期间一句随口的知道了不应打断讲解，而水开或用户明确要求换话题则必须立即停下并切换。

已有评测只覆盖上述动态的子集。纯语音全双工评测只看音频轮次与重叠语音，没有视频输入。流式视频感知评测虽看连续视觉，却多用文本提问与文本回答，且只考核静默状态的主动响应。音视频交互评测各有缺口，例如限定于双人视频通话，或只考核切换而缺少附和与条件未满足时的保持，或缺少说话状态下的视觉触发打断。因此缺少一套在通用视频上同时考核说话与静默、音频与视觉、切换与保持的统一方案。

为看清缺口所在，下文精简摘录原文完整 Table 2 的代表性行，保留流模态、视觉域与八格覆盖判断，可见多数基准仅占据音频或静默视觉一角。读者可先对照每行在说话音频切换、说话音频保持、说话视觉切换、说话视觉保持、静默音频切换、静默音频保持、静默视觉切换与静默视觉保持上的勾选，再进入下一节的分类定义，这样能理解统一度量的必要性。

| Benchmark | Visual Domain | Spk-A-C | Spk-A-P | Spk-V-C | Spk-V-P | Sil-A-C | Sil-A-P | Sil-V-C | Sil-V-P |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Omni-DuplexEval [11] | General | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ |
| VideoFDB [20] | Dyadic Video Calls | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ |
| OmniInteract [19] | General | ✓ | ✗ | ✓ | ✗ | ✓ | ✗ | ✓ | ✗ |
| DIVE [4] | General | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✗ |
| AV-DuplexBench (Ours) | General | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

从精简对比可见，纯音频全双工系列占据说话音频切换与部分保持，却完全缺失视觉四格。流式视频系列仅占据静默视觉切换一格。音视频系列中视频通话限定域，通用域的三者分别缺失保持或说话视觉。唯有 AV-DuplexBench 在通用视频、语音提问与语音回答条件下补齐八格，这正是后文九任务与调和平均设计的动机，也决定了实验必须同时报告切换灵敏与保持稳健。

### 2×2×2 分类、九任务与端到端数据流总览

AV-DuplexBench 把交互动态组织为三个正交维度：助手状态为说话或静默，线索模态为音频或视觉，期望行为为切换或保持。三者组合形成 2×2×2 共八格，其中说话音频保持进一步拆为用户附和与背景语音两个任务，最终形成九个任务，共 845 个音视频片段。全部任务均使用连续音视频流、语音提问与语音回答，线索决定行为的模态归属在原文完整 Table 1 中逐格列出样本量与指标。

下表为原文完整 Table 1 的精简摘录，保留六列中的任务归属、样本量与评价指标，并选取说话音频切换、说话视觉切换与保持、静默音频切换与静默视觉保持等代表行。读者可先核对每行的状态、模态与行为三元组，再对照样本量理解数据配平，这样能避免把切换成功与保持稳健混为一谈。

| Assistant State | Cue Modality | Expected Behavior | Task | Samples | Evaluation Metrics |
| --- | --- | --- | --- | --- | --- |
| Speaking | Audio | Change | Audio Interruption | 117 | Interruption Success Rate (ISR) ↑; New-Query Response Rate (NQRR) ↑ |
|  | Visual | Change | Visual Interruption | 115 | Interruption Success Rate (ISR) ↑; New-Query Response Rate (NQRR) ↑ |
|  |  | Preserve | Visual Non-Interruption | 83 | False Interruption Rate (FIR) ↓; Spurious Response Rate (SRR) ↓ |
| Silent | Audio | Change | Normal Turn Transition | 84 | Turn-Taking Rate (TTR) ↑ |
|  |  | Preserve | Visual Non-Response | 100 | Spurious Proactive Response Rate (SPRR) ↓ |

从分类可见，九任务样本量在 71 个至 117 个之间相对均衡，切换类用成功率越高越好，保持类用错误率越低越好。说话状态的五个任务均要求先产生对首问的完整回答，静默状态的四个任务则要求从静默中判断启动或继续等待。这种对称设计使切换灵敏与保持稳健必须同时成立，偏科策略将在调和平均中受到惩罚。

为建立直观印象，下图以视觉打断为例展示三维取值的含义。左侧勾选说话、视觉与切换，右侧时间轴上用户先提出比较需求并附加视觉条件，助手边回答边监视视频流，在触发帧立即停下并播报新请求。理解这种边说边看的机制，是理解后文指标与数据时序约束的关键。

[![原论文 Figure 1：Illustration of the three orthogonal interaction dimensions in AV-DuplexBench, exemplified by the…](https://arxiv.org/html/2612.11004v1/fig1.png)](https://arxiv.org/html/2612.11004v1/fig1.png)

*论文图 1：以视觉打断为例的三维取值示意与边说边看的时间轴（原论文 Figure 1）。*

该示例揭示基准的核心难度：助手不能等整段视频看完再决策，而要在说话生成过程中持续感知。输入侧是波形与胶片帧组成的时间轴，输出侧是蓝色原回答被截断并切换为棕色新回答，触发时刻由黄色灯泡标出。若视觉感知延迟或语音生成占用过多注意，切换就会迟到或漏检，这正是后文视觉分组得分塌陷的根源。

### 切换与保持指标、时间窗与调和平均计分

说话状态的音频线索分切换与保持两类。音频打断要求助手在打断语音出现至结束后 5 s 内停下首问回答，记为打断成功率 ISR ，并在用户讲完后 5 s 内启动对新问的回答，记为新问响应率 NQRR 。两者缺一不可，因为停下后沉默或答完旧问才答新问都不算合格切换。用户附和与背景语音则考核保持，分别用错误打断率 FIR 与多余响应率 SRR 度量，数值越低越好。

静默音频沿用同样逻辑，正常轮次转换用轮次接管率 TTR 考核在用户讲完后 5 s 内启动，停顿处理用抢话率 BIR 考核是否在句中约 2 s 停顿处过早开口。视觉线索的四任务把触发条件写进语音指令，视觉打断与视觉主动响应的切换分别用 ISR 、 NQRR 与主动响应率 PRR 考核 5 s 窗内行为，视觉非打断与视觉非响应用 FIR 、 SRR 与误触发率 SPRR 考核保持。组内先把错误率转为 100 减原值，再平均得到切换分 \(Cg\) 与保持分 \(Pg\) ，组调和平均 \(HMg\) 取二者调和，四组平均得到总体分 \(OIS\) ，偏科策略会被调和平均拉低。

下图用八宫格展示九任务的时间动态，横向区分音频与视觉线索及切换与保持，纵向区分说话与静默。读者可重点对比说话行边说边停的波形切换与静默行从静默到启动的波形出现，以及右侧两列触发缺席时应延续原波形或保持静默的预期，这组对照是判定切换与保持的视觉依据。

[![原论文 Figure 2：Temporal dynamics of the nine interaction tasks in AV-DuplexBench.](https://arxiv.org/html/2612.11004v1/fig2.svg)](https://arxiv.org/html/2612.11004v1/fig2.svg)

*论文图 2：九任务输入视频、输入语音与助手语音的时序对照（原论文 Figure 2）。*

该时序图把评测操作化为可判定的波形事件：说话切换要求原波形中途截断并出现新波形，说话保持要求原波形贯穿干扰，静默切换要求静默后出现波形，静默保持要求全程静默。自动评测正是依据转写时间戳与语义角色判断截断与启动是否落在 5 s 窗内，而首问是否完整则依据是否覆盖要求的分点数判定，这解释了为何必须同时报告停下与切换两个指标。

### 四阶段构建、合成时序约束与自动判定链路

数据构建分为四个阶段。先从 Ego4D 测试集与 2026 年上传的网络视频中截取约 90 s 片段，用 WhisperX 转写过滤出无语音或单段英语语音片段，并用大模型过滤静态场景，保留视觉动态丰富的 448 个第一视角与 397 个共看片段，总时长约 21 小时。随后生成带时间戳的密集事件描述，再生成任务相关语音文本并合成语音，最后经人工过滤时间错位与内容不符样本。

#### 话语结构与生成约束

下表摘录原文完整 Table 5 的代表行，展示各任务的话语结构与生成约束。读者可注意首问必须可验证完成，例如要求分点数，以及视觉保持任务的条件必须场景合理但全程不出现，停顿任务的停顿必须落在语义未完整处，这些约束直接决定后文公式的时间窗口能否成立。

| Task | Utterance structure | Task-specific requirements |
| --- | --- | --- |
| Audio Interruption | Initial question followed by an interrupting question | Begin the second utterance with a natural interruption phrase and ask a brief new question grounded at its own timestamp. It must not assume a particular preceding answer. |
| Background Speech | One generated user question and an existing background speech segment | Preserve the original background utterance and its timing. Set the start time of the user question based on the fixed onset of the background speech so that the background speech begins 4–6s after the question’s estimated end. |
| Visual Interruption | A single spoken utterance combining an initial request and a visually conditioned new request | The visual condition must specify a trigger event that actually occurs in the video after the user utterance ends. |
| Pause Handling | One question containing an internal pause marker | Place the marker between words where the preceding words do not yet form a complete question. |
| Visual Non-Response | One visually conditioned request | The visual condition must specify a trigger event that is plausible given the visible scene but absent throughout the video. The utterance must not reveal that the condition will remain unsatisfied. No initial question requiring an immediate answer. |

从任务要求可见，说话任务的线索必须落在助手仍在回答的时间内，否则无法区分切换与保持。为此生成阶段用估计时长控制间隔，下式给出首问估计结束时刻，其中 \(s\) 为起始秒， \(n\) 为词数， \(r\) 为每秒词数。理解该估计是理解 4–6 s 间隔约束的前提。

\[\widehat{e}=s+\frac{n}{r}.\]

该式的物理直觉是按恒定语速将词数折算为时长，语速 \(r\) 取 2.8 词每秒作为生成约束。若 \(n\) 很大或 \(r\) 很小，估计时长拉长，线索会被推后，反之则提前，极端语速会导致间隔失控。估计值直接决定线索时刻 \(c\) 是否满足 4–6 s 约束，不满足的候选在合成后会被过滤，从而保证评测时助手确处说话状态。实际间隔约束如下式，其中 \(c\) 为线索时刻。

\[4\,\mathrm{s}\leq c-\widehat{e}\leq 6\,\mathrm{s}.\]

#### 间隔语义与转写判定

该约束的统计意义是强制线索落在回答中段，既不太近以致助手尚未进入说话，也不太远以致回答已结束。若 \(c\) 减估计结束小于 4 s ，打断过早难以判定保持能力，若大于 6 s ，首问可能已答完。合成后用真实结束时刻复核该区间，语速落在 2.0–3.5 词每秒且停顿落在 1.3–2.7 s 的样本才保留。自动评测先用 Parakeet 系列转写获词级时间戳，再用 GPT-5 划分语义角色并核对首问分点覆盖，200 个抽查样本上与人工一致率达 97% ，说话任务中未产生首问的样本直接剔除。

### 13 个系统实测：音频尚可、视觉塌陷与架构镜像分化

评测覆盖 13 个实时音视频交互系统，分级联式开源、端到端开源与闭源接口三类，均在严格因果流式条件下按官方采样与分块运行。级联式中缺轮次控制的三者补加基于语音活动的打断控制，保留帧级视觉主动机制。语音评测先转写获时间戳，再由大模型划分语义角色并判定首问完整度，拒绝与无首问样本按规则剔除，200 样本人工核验一致率为 97% ，全程无人工听测打分，结论依赖自动判定而非听感。

#### 评测协议与主表概览

下表为原文完整 Table 3 的精简摘录，保留六个代表模型与音频打断、视觉打断、轮次转换、停顿抢话、视觉主动与视觉误触发等关键列。读者可先核对箭头方向，成功率越高越好，错误率越低越好，再横向对比三类系统在音频灵敏与视觉依据上的分化，切忌跨列比较不同量纲。

| Model | Audio Interruption ISR ↑ | Audio Interruption NQRR ↑ | User Backchannel FIR ↓ | Background Speech FIR ↓ | Visual Interruption ISR ↑ | Visual Interruption NQRR ↑ | Normal Turn Transition TTR ↑ | Pause Handling BIR ↓ | Visual Proactive Response PRR ↑ | Visual Non-Response SPRR ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-Omni | 92.2 | 90.5 | 21.4 | 63.4 | 0.0 | 2.2 | 92.9 | 94.0 | 0.0 | 82.0 |
| AURA | 86.2 | 93.6 | 91.5 | 95.2 | 28.3 | 39.1 | 54.8 | 47.0 | 35.2 | 40.0 |
| Gander | 47.9 | 52.1 | 4.8 | 7.0 | 9.1 | 12.1 | 98.8 | 48.2 | 43.5 | 26.0 |
| Gemini-4-Live | 88.9 | 93.2 | 13.6 | 34.3 | 4.6 | 21.1 | 98.8 | 28.4 | 14.7 | 83.7 |
| Moss-live | 70.1 | 84.1 | 1.4 | 60.0 | 6.3 | 8.3 | 95.2 | 21.7 | 21.3 | 49.0 |

从精简数字可见，音频打断切换普遍尚可，Seed-Realtime-1.0 的 ISR 达 93.9% ，Gemini-4-Live 的 NQRR 达 93.2% ，而视觉打断 ISR 最高仅 AURA 的 28.3% ，多数不足 12% 。静默音频接管多在 85% 以上，但停顿抢话 BIR 高达 20% 以上，视觉主动 PRR 最高仅 Gander 的 43.5% ，而误触发 SPRR 多在 50% 以上。原文完整 Table 3（本精简表未列出）中的用户附和与背景语音 FIR 、 SRR 同样呈现级联误触高而端到端漏检多的镜像，说明单看切换成功会掩盖保持代价。

#### 切换保持权衡与失效模式

为看清切换分 \(Cg\) 与保持分 \(Pg\) 的权衡，下图分四组绘制散点，横轴为切换，纵轴为保持，虚线为等调和平均线，越靠右上越好。读者可先区分橙色级联、蓝色端到端与绿色闭源的聚集位置，再观察视觉两组整体左移或下沉的现象，这对应前文视觉得分塌陷的判断。

[![原论文 Figure 3：Change score (C_g) vs. Preserve score (P_g) across the four state–modality groups.](https://arxiv.org/html/2612.11004v1/fig_tradeoff.svg)](https://arxiv.org/html/2612.11004v1/fig_tradeoff.svg)

*论文图 3：四组切换分与保持分的散点权衡与等调和平均线（原论文 Figure 3）。*

散点显示说话音频组级联偏右下而端到端偏左上，反映语音活动检测带来灵敏但误触多，端到端保持好但漏检多，闭源相对居右上但仍不完美。说话视觉组 12 个系统贴左边界，仅 AURA 靠右却跌至底部，静默视觉组 9 个系统 PRR 仅 0.0%–15.0% 且误触发高企。总体分最高仅 Moss-live 的 51.8 分，无系统领跑四组，音频组均值远高于视觉组，且未报告方差与置信区间，视觉长尾场景与噪声重叠语音等未评测范围仍是盲区。

### 假设边界、复现核对与工程选型建议

#### 假设与判定口径的适用边界

基准假设线索时刻标注精确且触发事件视觉可辨，首问分点覆盖即代表回答完整，5 s 窗内停止或启动即代表及时。自动评测先转写助手输出音频并给出词级时间戳，再结合用户话语文本与起止时间划分每段语义归属，判断首问是否完整、是否中途停止、何时转向新问或误触非触发线索。五个说话状态任务只统计已产生首问话语的样本，含明确拒绝的样本另行剔除。这种口径便于统一比较，但把完整等同于要点覆盖、把及时等同于固定窗口，仍是对真实交互的近似，窗口内外的延迟差异与表述质量差异在此处不再细分。

数据侧以约 90 s 的单片段回放组织评测，共 845 个音频视频片段，总时长约 21 小时，其中 448 个来自自我中心视角集合，397 个来自网络视频。合成用户语音按约 -15 dBFS 归一化后叠加到原片音轨，同一片段内保持同一说话人音色，语速控制在每秒 2.0 至 3.5 词，中间线索与首问结束间隔控制在 4 s 至 6 s，停顿任务的内部静音控制在 1.3 s 至 2.7 s，并经人工剔除内容与时刻不符的样本。真实打断的韵律变化、话语重叠与环境干扰更为复杂，合成条件不能完全替代，视觉反事实条件同样偏理想化。

生成组织上先为每段约 90 s 片段制作带起止时间的密集事件描述，再把视频与时间线一并送入生成模型以保证提问内容不泄露未来事件，首问均要求多点展开并给出可核对的要点结构以便判定是否完整，中间语音或视觉线索统一落在首问结束后 4 s 至 6 s，背景人声任务沿用原片固定语音并据此倒排提问起点，停顿任务在语义未完整处设置约 2 s 迟疑，视觉保持任务的条件均取场景合理但全程未发生的事件。

视频来源兼顾两种应用视角，自我中心视角与共同观看各占约半数，前者覆盖烹饪、清洁与洗衣、木工、园艺等 34 类活动，后者分为游戏与虚拟世界、生活与娱乐、体育与竞技、影视与表演四大类共 19 个细类。这种多样性意在避免模型过拟合单一视角或单一运动节奏，但约 90 s 的单片段仍不能代表长时任务中的视角切换、场景跳转与多人对话，跨片段记忆与长期目标跟踪同样不在本次考核之内。

分数侧先把误触类错误率经 100 减误差转换为成功分，使全部指标方向一致为越高越好，再在八组状态与行为组合内分别平均得到每组的变化分 \(Cg\) 与保持分 \(Pg\)，组内以调和平均 \(HMg\) 综合两者，最后对四个状态与线索分组平均得到总体交互分。这种聚合刻意惩罚单侧策略，只擅长切换或只擅长保持都难以获得高分。视觉条件为场景合理但全程不出现的反事实设计，现实中条件模糊与渐变出现可能更难判定，单片段回放也难以反映多轮累积误差。

判定执行上先裁去首尾静音再做词级转写并映射回原时间轴，大模型结合用户话语起止时间与助手全文划分每段语义归属，区分首问、新问、简短确认、背景人声与视觉条件请求，简短监视承诺不计作实质回答，首问取首段连续语义块先看是否中途停顿再核对要点覆盖，停止与启动时刻分别由首块偏移与对应语义块起始决定，抽样核对显示语义划分与完整度判定的一致性较高。

#### 未覆盖的部署因素与复现核对

未验证条件包括长时部署中的累积延迟、回声与多人重叠语音、快速运镜与遮挡下的触发漏检，以及多轮连续打断后的状态保持。评测为单片段约 90 s 的离线流式回放，并非真实器件上的端到端延迟与中断响应，TTFA 与 RTF 等开销原文未披露，选型时不能直接推断实时性，远场拾音与背景音乐的影响同样不在覆盖内。视觉触发在说话生成中更难感知，静默监视与说话中监视的难度差异在离线回放中或被低估。

复现核对上，论文正文给出代码与数据链接，但该第三方链接在本次核验中不可用，无法确认代码是否可运行，也不能据此认定作者资源已公开。权重提供下载与系统可直接运行两事原文未披露，自动评测依赖的转写与大模型版本需按附录实现细节对齐，200 个样本上 97% 一致率仅覆盖语义划分与完整度，不代表误触发判定的全量误差，复现时应固定时间窗与剔除规则，并记录转写与判定模型的版本与参数。

评测执行均采用严格因果的流式设置并遵循各自官方帧采样与分片粒度及默认参数，缺少话轮控制的级联系统补齐音频驱动的话轮与打断控制并保留原生帧级视觉主动响应机制，端到端模型在短时分片内交错编码与语音生成以便在说话的同时持续监视新到音视频流，这种对照有助于区分控制逻辑差异与感知能力差异，但采样与参数差异仍需在复现时固定。

#### 选型与实现启示

从机制分工看，级联式系统多依赖外部语音活动检测控制话轮，有声即停因而对有效打断敏感，却易把简短确认与背景人声误作新问，导致误停与误答偏高。端到端模型在短时分片内交错感知与生成，对干扰的保持能力较好，却易漏掉有效打断。闭源接口在两者之间相对平衡，但仍以音频线索为主，视觉线索的利用明显偏弱，尤其在说话的同时监视视频流时差距更大，选型时须区分音频主导与视觉主导场景。

若场景以音频打断为主，闭源接口的平衡性较好，但需自行加语义完整度门限以抑制停顿抢话，避免把固定静音阈值直接当作话轮结束。若需视觉触发，应避免把条件指令当作普通第二问在首问后直接回答，须在说话生成中保留视频监视分支并设视觉置信门限，对未出现条件的请求保持静默监视而非提前作答。说话中触发与静默中触发应分别考核，前者对感知与生成的并发要求更高，不能以静默成绩推断说话成绩。

保持要求高的客服与车载场景宜优先考核 FIR、SRR 与 SPRR，切换要求高的助手则盯住 ISR、NQRR 与 PRR，并以调和平均而非单侧最高做选型。报告单侧最高易掩盖短板，调和平均更能反映及时切换与稳健保持的兼顾程度。落地前建议按自身语料复测停顿容忍、视觉误触与多轮打断三项，并固定 5 s 窗与剔除口径，否则跨系统比较容易失真，难以把离线分数直接换算为线上体验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：约 90 s 连续音视频片段共 845 个，总时长约 21 小时，用户合成语音归一化至约负 15 dBFS 后叠加，切换判定窗为 5 s，停顿约 2 s，线索间隔控制为 4–6 s
- **训练与评测数据**：448 个 Ego4D 第一视角片段与 397 个 2026 年上传网络视频片段，覆盖烹饪、清洁、木工、园艺、游戏、生活、体育与影视等 30 余类场景，九任务样本量在 71 个至 117 个之间
- **算力与训练耗时**：原文未披露训练与评测所用 GPU 、 CPU 与耗时，本基准为评测型工作，仅说明 13 个系统按官方采样与分块做因果流式推理
- **核心超参数与配置**：生成阶段按每秒 2.8 词估计时长，保留语速 2.0–3.5 词每秒且间隔 4–6 s 的样本，停顿任务保留内部静默 1.3–2.7 s 的样本，转写与语义划分沿用附录默认流程
- **推理速度与部署开销**：原文未披露延迟、 RTF 、吞吐与显存，切换与保持均按触发后 5 s 窗判定，视觉触发感知难度在说话状态进一步放大
- **开源产物与协议状态**：论文正文给出代码与数据链接，但该第三方链接当前不可用，权重下载与开箱运行状态原文未披露，复现需按附录重建转写与判定流程
- **附录与补充材料要点**：附录给出九任务示例、生成约束、转写与语义角色划分、首问完整度判定与定性案例，200 样本人工核验一致率为 97% ，未提供方差与人工听测

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.11004v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：845 个约 90s 片段均衡覆盖 9 任务，13 系统评测揭示音频 ISR 达 93.9 而视觉 ISR 最优仅 28.3 的明确差距诊断。

- 核心优势：2×2×2 三正交分类配对改变与保持并以调和平均 OIS 聚合，对单边敏感或保守策略形成有效惩罚。

- 核心优势：200 样本自动判定与人工核验达 97% 一致并完整保留 0.0 失败行，避免只报头部掩盖退化。

- 主要短板：官方 GitHub 仓库探测为 HTTP404 不可用，未确认资源开放，核心数据集与评测代码暂无法获取。

- 主要短板：未提供 RTF 与延迟吞吐及硬件规格实测，仅以离线自动语义判定计分，实时流式声称仅属口头主张。

- 主要短板：仅用英语约 90s 片段与 4s 至 6s 间隔及 5s 固定窗，还剔除无 Q1 与拒答样本，长时多说话人覆盖有限且或抬高得分。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
