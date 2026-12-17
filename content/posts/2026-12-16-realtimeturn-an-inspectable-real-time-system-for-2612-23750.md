---
title: "RealTimeTurn: An Inspectable Real-Time System for Multiparty Turn-Taking via Causal Floor Awareness and Action Selection"
date: 2026-12-16
draft: false
tags: [轮次切换, Transformer, CNN, 实时处理]
categories: [论文速递]
description: "针对多人对话中静默不等于可发言的实时判断难题，RealTimeTurn 以因果未来活动预测衔接等待与发言选择，在 44 个保留会议的合理性过滤评测中 SA Policy 以宏平均 F1 0.369 超过 GB Policy 的 0.329 并大幅减少打断，但传统事件定义与 120 片段盲评均未确认听感优势且漏检更多，因此演示保留 GB Policy。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.23750"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多人实时轮次决策的可检验因果系统"
paper_digest_original_title: "RealTimeTurn: An Inspectable Real-Time System for Multiparty Turn-Taking via Causal Floor Awareness and Action Selection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.23750v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.23750v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.23750v1.pdf"
paper_digest_version_manifest_sha256: "8ca3d196451929a9e5e8f1237d5cc25fa0755919e4b641cf4476c616e7917ccf"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "Transformer"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对多人对话中静默不等于可发言的实时判断难题，RealTimeTurn 以因果未来活动预测衔接等待与发言选择，在 44 个保留会议的合理性过滤评测中 SA Policy 以宏平均 F1 0.369 超过 GB Policy 的 0.329 并大幅减少打断，但传统事件定义与 120 片段盲评均未确认听感优势且漏检更多，因此演示保留 GB Policy。"
paper_digest_reader_sections: [{"heading":"多人对话中静默不等于可发言与实时检验需求","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"百毫秒因果闭环与可检验执行路径总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"84 维因果特征与四前瞻窗口的参与者相对预测","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"伪智能体参照、支持对齐等待补充与阈值门控","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合理性过滤占优而传统事件与人工听感反转的权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"独立通道假设、静默检测边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rutherford A. Patamia"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyuan Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ye Zhu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Akan Cosgun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wei Luo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ming Liu"}]
paper_digest_abstract_sha256: "e18271d7ce134af436f8031f0303b3ecc902a4a86f598dccc1f5edbe1b1a4c61"
paper_digest_sidecars: {"citation.bib":{"sha256":"131fc2aba67d41ec91d29ebd0e0f33495ab07dafaf3d8a0ed2314ade4769a785","url":"/audio-research-portal/client/papers/2026-12-16/2612-23750/citation.bib"},"citation.json":{"sha256":"85ba32f39e47b43163717e10cc66aa87274d33f6fe6ebf9fdf9e60e8455ec2b1","url":"/audio-research-portal/client/papers/2026-12-16/2612-23750/citation.json"},"citation.ris":{"sha256":"270ce9ab3164fbf093c06f8c2da5da156083cc89439df0e8803965746e9dbf94","url":"/audio-research-portal/client/papers/2026-12-16/2612-23750/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a5e27a8e87e4460f41e9e950a0a0660232404ffe0ca58085a749a1fc45937bb2","url":"/audio-research-portal/client/papers/2026-12-16/2612-23750/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c5cc3b5445e56db7777d4252727f957deae4e56d79a61846449c01dced1a0cd9"
paper_digest_api_reader_plan_sha256: "7047f160d4eef4539d41a11b87ea9ce685d21f04c4a02626f0044bb49c71ac14"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4102b16cafb751b8bb4e4aa52001a1327d6b0045c2d8bfaf39b3457406bccb97"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "522d2f022ac534b1d3fa76b178549e5babf54c99fd1fba2c64e5704a6ee4a22f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1e8a65eba9d45c1680792b82e22ad5a668b34a1450826b045b0cfcbc582017a8"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cd939f8669fb9d2a211d5fd6a34dc923d764585699ffbcc7d23721d095305c22"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多人实时轮次决策的可检验因果系统

> 英文题目：*[RealTimeTurn: An Inspectable Real-Time System for Multiparty Turn-Taking via Causal Floor Awareness and Action Selection](https://arxiv.org/abs/2612.23750v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Rutherford A. Patamia：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyuan Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Ye Zhu：机构信息未能从 arXiv PDF 文本可靠映射
- Akan Cosgun：机构信息未能从 arXiv PDF 文本可靠映射
- Wei Luo：机构信息未能从 arXiv PDF 文本可靠映射
- Ming Liu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 多方会议中语音代理需依据音频上下文决定保持沉默、给出简短确认还是抢占发言权，输入为最多 5 路 16 kHz 单声道头戴通道，输出为每 100 ms 一次的 WAIT、BACKCHANNEL 与 SPEAK 选择。沉默并不意味着话轮开放，可能是停顿、他人进入或倾听确认，现有主流路线或只预测参与者未来活动而不回答人工参与者何时行动，或仅在检测到的停顿处做二选一，或依赖文本与注视等非纯音频线索，难以在因果实时约束下刻画话轮保持与转换。这种预测与决策脱节导致训练监督与部署状态错位，也使预测准确与行动恰当之间的落差难以被检查。

**核心思路与方法架构：** 与最接近的梯度提升基线相比，新方案保留音频因果预测加阈值触发框架，增量在于用 6 层 Transformer 编码 10 s 上下文并以 713,092 行针对性 WAIT 标注补齐部署中少见的发言后状态。未来活动预测器（FA Predictor，估计每位参与者未来语音活动概率的模块）在 327 个训练会议上训练后冻结，每 100 ms 生成一组 84 维因果特征，经 6 个因果残差 Conv1D 块以 12.7 s 感受野编码时序，再经跨说话人 Transformer 层与线性头输出 4 个窗口的活动概率，涵盖 0-200、200-600、600-1200 与 1200-2000 ms。动作策略仅消费其概率、跨他人的 noisy-OR、斜率、滞后不确定性与持续长度等特征，在严格大于 0.30 的 SPEAK 概率与严格大于 0.15 的 BACKCHANNEL 概率下产生候选，并经静音检测与自上次触发至少 1.5 s 的不应期门控后触发，恰好等于阈值时不触发，静音检测数值阈值未提及。整条链路全程因果且支持流式，每 100 ms 决策一次，未部署的声学扩展保持 XLS-R 分支冻结。

**关键实验与核心代价：** 在 44 个 held-out 会议经合理性过滤的 0 - 0.50 s 先行窗口评估下，SA Policy 的 macro-F1 为 0.369，高于 GB Policy 的 0.329，配对差为 0.040，95% CI 为 [0.018, 0.061]。在 24 个 AMI English 会议与 20 个 AliMeeting Mandarin 会议组成的同一 held-out 划分评估中，FA Predictor 的 AUPRC 在 AMI 上为 0.823，高于最优规则基线的 0.620，在 AliMeeting 上为 0.855，高于最优规则基线的 0.709。代价侧 SA 的 cut-ins 为 1.06 次 / 代理小时，低于 GB 的 3.67 次 / 代理小时，false starts 为 4.06 次 / 代理小时，低于 GB 的 16.90 次 / 代理小时，原文报告分别减少 71% 和 76%，但漏检开口率 0.612 高于 GB 的 0.542，且在 120 个片段的盲评双语人工主观 1 - 5 分恰当性评分中 SA 均值 3.28 低于 GB 的 3.58，差值 -0.29 的 95% CI 为 [-0.80, 0.21]，未建立可靠差异，未使用 UTMOS 等神经代理指标。实时性上 Linux PC 中位决策时延为 27.2 ms 且 6000 步无超时，Apple M4 中位为 13.5 ms 但有 6 次超时，FA Predictor 占其中 24.2 ms，未部署 SA 策略本身在 RTX 4070 上中位仅 0.81 ms，硬件与部署状态不同不可直接对比。

**适用边界与深读导览：** 结论依赖独立头戴通道与最多 5 人的设置，单麦克风、串音、回声与语音生成均未验证，且检测到的静音不等于话轮释放，在 2 个示例片段的 14 次 SPEAK 触发中有 3 次误为当前持有者触发，原文明确不是语料级比率。演示保留 GB Policy 而非自动指标更优的 SA Policy，提示自动增益未转化为感知恰当性，可通过回放对照检查预测、时序与动作的关系而不虚构听感。值得深读的线索是参考事件定义如何翻转排名，以及支持对齐监督在减少打断与增加漏检之间的权衡是否可接受。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/snakers4/silero-vad> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话中静默不等于可发言与实时检验需求

在多人会议中，静默并不意味着话轮已经让出。当前发言人可能只是在停顿，另一位参与者可能正要进入，听者也可能正在做简短应答。语音助手必须在短时间内判断等待、做简短应答还是发言，依据是连续音频上下文以及多位参与者之间的动态互动。误判会打断他人或错过开口时机，因此需要把谁在何时说话的跟踪与何时行动的选择分开处理。

#### 从跟踪到行动的分工

系统输入是每位参与者的独立头戴通道，以 16 kHz 单声道采集，最多支持 5 位可交换的参与者且不使用说话人或语种身份。系统每 100 ms 输出一次，对每位参与者给出未来 2 s 内的语音活动预测，并为当前静默的参与者选择等待、简短应答或发言。整个过程不依赖转写或词汇输入，只用因果音频特征完成从波形到行动候选的映射。

#### 为何需要可检验的实时循环

此前语音活动预测多集中于 2 人对话，近期扩展到 3 人或多人并关注话轮保持与转换以及下一位说话人判断，另有工作引入面部轨迹或语言模型转写线索。这些方法刻画了参与者可能做什么，但没有直接回答人工参与者何时应当行动。能够检测错误的完整双工语音助手又常来不及打断，基准评测也凸显了多人场景下话轮协调的困难。

本文围绕三个相互关联的问题展开，因果的参与者级预测能在多大程度上刻画多人活动，动作监督与评价标准如何同时影响自动得分与人工感受，以及这些计算能否实时完成并被检验。为此，作者构建了可检验的实时系统，每 100 ms 暴露预测、不确定性、动作与延迟，训练了跨英语与普通话会议的共享因果预测器，并对比了 SA Policy 与 GB Policy 在 44 个保留会议上的表现与盲评结果。

未来活动预测器每 100 ms 估计各参与者未来 2 s 的发声可能，在 AMI 英语上达到 0.823，在 AliMeeting 普通话上达到 0.855。动作策略在此基础上每拍给出等待、简短应答或发言之一，支持对齐策略在合理性过滤评价下宏平均为 0.369，对照梯度提升策略为 0.329，配对差为 0.040，区间为 [0.018，0.061]。两者在传统语料事件评价下名次反转，而 120 个片段的双语盲评总体差为 -0.29，区间为 [-0.80，0.21]，未确立可靠差异，因此演示保留梯度提升策略。

可检验性落实在同一 100 ms 推理循环处理重放、麦克风与混合来源，每位参与者时间线并置检出语音、4 路预测、熵与已触发动作，当前得分与历史选择分开显示，重放轴止于浏览器音频位置。界面只呈现选择而不评判对错，也不生成语音，可在本地与纯 CPU 托管运行，接受 1 至 4 路浏览器麦克风，每路对应一位参与者。

### 百毫秒因果闭环与可检验执行路径总览

要一次看清从波形到行动的完整流程，可以从输入方式入手。系统支持重放、实时与混合 3 种来源，以 100 ms 因果节拍推进，每位参与者各占一条时间线。图中 P1 至 P3 分别代表 3 位参与者的连续波形与语音状态，点线下方省略号表示可扩展至更多参与者，底部标注强调每次只用历史信息做决策，不存在偷看未来。

![原论文 Figure 1：REALTIMETURN architecture: causal participant-level projections feed an action policy every 100 ms.](/audio-research-portal/images/papers/2612.23750/figure-1-ae630f38a3f868f3.png)

*论文图 1：流式输入经因果前端与共享预测器形成分参与者未来活动并交由动作策略输出可检验执行（原论文 Figure 1）。*

架构从左到右依次为流式输入、因果前端、未来活动预测器、分参与者未来活动、动作策略与实时引擎。前端为每位参与者计算声学特征，共享的因果预测器输出四个未来窗口的概率与不确定性，再由动作策略在等待、简短应答与发言之间三选一。右侧引擎负责界面展示、数值记录与实时调度，底部注明支持对齐只增加等待监督而演示采用 GB Policy。

相对最近的多人预测工作，保留的是因果声学预测与参与者相对的决策视角，替换的是把预测直接等同于行动的做法，转而用伪智能体参照学习何时行动。信号规格为 16 kHz 单声道独立通道，帧级特征每 100 ms 更新一次，预测覆盖 0–200 ms 直至 1,200–2,000 ms 4 段，不确定性以比特为单位，动作只在参与者被判静默且距离上次触发至少 1.5 s 时才允许触发，等于 1.5 s 时允许。

同一 100 ms 推理循环处理重放、麦克风与混合来源，每条时间线显示检测语音、四个预测、不确定性与已触发动作，当前策略得分与历史选择分开显示，重放轴止于浏览器音频位置。界面只展示选择而不评判对错且不生成语音，可在本地与仅 CPU 托管上运行，接受 1 至 4 个浏览器麦克风且每麦克风对应一位参与者。

### 84 维因果特征与四前瞻窗口的参与者相对预测

以 1 s 的 16 kHz 单声道为例，单通道共 16,000 个采样点，按 100 ms 节拍切分为 10 个决策点。每个决策点为每位参与者计算 84 维因果特征，其中 40 维为平均对数梅尔值，40 维为节拍内差分，剩余 4 维为能量、相对最响其他通道的能量、最近完整的 Silero 语音概率与浊音标志。教学例子在此标出，上述 1 s 与 10 拍为贯穿全文的假设性跟踪用例，数值均来自原文规格而非新增录音。

#### 卷积感受野与跨参与者融合

特征进入 6 个因果残差一维卷积块，空洞率从 1 扩大至 32，感受野为 12.7 s，再经跨说话人变换层与线性头输出四个窗口的活动概率。参数在最多 5 位参与者之间共享，且不使用说话人或语种身份，因此 P1 至 P3 的时间线只是谁在何时说话的占位符，蓝色、绿色与紫色区分不同参与者而非固定身份。

因果残差结构保证每一拍只见当前及过去采样，空洞扩大使 12.7 s 内的停顿、延续与重叠痕迹仍能进入当前判断。跨说话人变换层让同一时刻其他通道的发声状态参与本通道预测，因而某人独白时他人通道的低活动会压低其被预测为下一说话人的可能。线性头对四个前瞻窗口分别给出概率，彼此独立但共享底层表示。

#### 窗口判定与不确定性用途

四个窗口为 0–200 ms、200–600 ms、600–1,200 ms 与 1,200–2,000 ms，若语音占据窗口 1 半以上则目标为正，等于一半时判正。训练用二元交叉熵，推理时对四个前瞻窗口的伯努利熵取平均并以比特为单位报告不确定性。概率越高表示对应参与者在对应未来窗口越可能发声，不确定性越高表示四个窗口分歧越大，下游策略据此抑制冒进的发言候选。

预测器在 327 个会议上训练 24,000 次迭代，每 500 次在 34 个开发会议上以二元交叉熵评估，最低损失为 0.2357，出现在第 18,000 次。更长训练满足预设选择准则后冻结检查点，保留会议评价不再影响选择。单一种子下的消融显示对数梅尔贡献最大，移除后起点区域曲线下面积在英语上降 0.04，在普通话上降 0.06，而移除 Silero 或能量至多变化 0.003，该结论只限本次消融而非一般重要性排序。

因果性通过扰动未来音频验证，保持此前输出按比特完全一致，确保训练时的时间方向与部署时的前向采样一致，不存在反向采样偷看未来。模型在 AMI 英语与 AliMeeting 普通话上联合训练且不输入转写，单一种子完成 24,000 次迭代。系统无检索模块，只有跨参与者融合，预测器本身只输出分参与者的概率与不确定性，融合细节留给动作策略处理。

### 伪智能体参照、支持对齐等待补充与阈值门控

为把预测与行动衔接，每位真实参与者轮流被视为伪智能体，其实际的轮次起点与简短应答作为参照事件。等待表示无行动，简短应答表示简短确认，发言表示进入话轮的机会。在部署时，非等待候选只有在对应参与者被判静默且距离该参与者上次触发至少 1.5 s 时才允许触发，等于 1.5 s 时允许，未满则继续等待。

GB Policy 用两个独立的梯度提升分类器分别判断发言对其他与简短应答对其他，输入为 46 维因果特征，涵盖预测概率、每窗口最大值、对其他参与者的或融合、斜率、滞后不确定性与游程。候选条件为 \(P_{SPEAK}\) > 0.30 与 \(P_{BC}\) > 0.15，等于阈值时不触发，若两者同时超过则发言优先，静默门与不应期门决定最终是否触发。

SA Policy 用 6 层变换器编码 10 s 窗口内的 58 维因果特征，维度为 256。为缓解训练监督与部署状态不一致，训练采用 5 个按会议分组的折外预测状态，覆盖 327 个训练会议，并针对部署中常见但训练少见的智能体发言后状态补充 713,092 行等待标注，架构、特征与优化器保持不变。若无此补充，仅有时序建模的策略在开发集上宏平均 F1 从 0.273 降至 0.167，而补充后回升至 0.306。

SA Policy 先用 287 个训练会议与 40 个验证会议确定训练时长，再在 327 个训练会议上重训，阈值在 34 个开发会议上选定。GB Policy 在开发会议上拟合且开发结果用嵌套交叉拟合，未来活动预测器的选点只用开发集损失而不拟合参数。两者在 44 个保留会议共 88.65 个伪智能体小时上评测，模型、阈值与解码器冻结后不再改动。SA 加音频分支接入冻结的 XLS-R 声学特征，SA 加文本分支接入因果流式识别与 Qwen2.5-0.5B 语义特征，前者增益 0.003 且区间跨零，后者下降且不满足运行时要求。

### 合理性过滤占优而传统事件与人工听感反转的权衡

评测使用独立头戴通道，AMI 为英语每会 3–5 位，AliMeeting 为普通话每会 2–4 位，划分沿用官方，327 个训练会议含 119 个 AMI 与 208 个 AliMeeting，34 个开发会议含 26 个 AMI 与 8 个 AliMeeting，44 个保留会议含 24 个 AMI 与 20 个 AliMeeting。主要指标为 0–0.50 s 前瞻窗口内发言与简短应答的宏平均 F1，即两类 F1 等权平均而非按样本合并，精确率统计命中首次即将到来参照的触发，召回率统计被触发覆盖的连续参照机会。合理性过滤只保留高置信标签与重叠转移状态并屏蔽含糊情形，传统评价则用更宽的语料事件标签，会议级自助法以 2,000 次重采样给出 95% 区间，0.7 s 与 1.0 s 只作描述性补充。

#### 预测准确性与策略自动得分

未来活动预测的曲线下面积在 AMI 上为 0.823 对最优规则 0.620，在 AliMeeting 上为 0.855 对 0.709，200–500 ms 的话轮保持与转换曲线下面积达 0.82–0.84。下一位说话人准确率在 AMI 上超过随机水平，在 AliMeeting 上区间为 [0.693, 0.906] 包含随机水平 0.72 而最优规则达 0.792，因此未确立优势。单种子开发消融显示对数梅尔贡献最大，移除后起点曲线下面积在 AMI 下降 0.04 在 AliMeeting 下降 0.06，移除 Silero 或能量至多变化 0.003，该结论仅针对已测消融而非一般特征重要性。

策略主对照覆盖 44 个保留会议的合理性过滤 0–0.50 s 窗口，保留 GB Policy 与 SA Policy 两行以及配对差值行，列含发言、简短应答与宏平均 F1 及其 95% 区间、单位时间打断数、漏检率、传统宏平均与实际触发流。两策略的模型、阈值与解码器在评测前冻结，触发流只屏蔽智能体自身语音以区别评测性能与运行行为，符合公平性前提。

| Policy | SPEAK F1 | BC F1 | Macro-F1 [95% CI] | Cut-ins/h | False starts/h | Missed open | Legacy macro-F1 | Emitted/h |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GB Policy (demo) | .462 | .195 | .329 [.297, .358] | 3.67 | 16.90 | .542 | .305 | 256.6 |
| SA Policy | .509 | .228 | .369 [.327, .402] | 1.06 | 4.06 | .612 | .262 | 118.7 |
| SA −GB (paired) | +.047 | +.033 | +.040 [.018, .061] | −2.61 | −12.84 | +.070 | −.042 [−.055, −.028] |  |

表中 SA Policy 在发言 0.509 对 0.462、简短应答 0.228 对 0.195、宏平均 0.369 对 0.329 上占优，配对差值 0.040 的 95% 区间为 [0.018, 0.061] 不跨零。单位时间打断分别从 3.67 降至 1.06 与从 16.90 降至 4.06，对应原文报告的 71% 与 76% 降幅，但漏检率从 0.542 升至 0.612，实际触发流从 256.6 降至 118.7，传统宏平均从 0.305 降至 0.262，说明更少冒进伴随更多错过，评价规则改变会反转排序。

为把表格中的三类差异一次看清，子图（a）展示发言、简短应答与宏平均的动作质量，子图（b）展示误启动与打断的单位时间不期望打断，子图（c）展示不同前瞻与参照定义下配对宏平均差异的方向与大小。橙色为 GB Policy，深青色为 SA Policy，横轴方向已在轴标签注明越高越好或越低越好，阅读时需先确认方向再比较长短，避免倒置象限。

![原论文 Figure 3：Held-out policy comparison: (a) action F1, (b) cut-ins and false starts per agent-hour, (c) paired…](/audio-research-portal/images/papers/2612.23750/figure-2-9b7bbd0a1d08b90d.png)

*论文图 2：保留测试上两策略在动作质量、单位时间打断与评价规则影响下的对比（原论文 Figure 3）。*

子图（a）中 SA Policy 的深青色柱在发言 0.51、简短应答 0.23 与宏平均 0.37 上均略长于 GB Policy 的橙色柱 0.46、0.20 与 0.33。子图（b）中误启动从 16.9 降至 4.1 的灰线最长，打断从 3.7 降至 1.1 的短线次之，均以单位智能体小时计且越低越好。子图（c）中合理性过滤下三个前瞻的实心点位于零右侧约 0.040 至 0.047，而传统语料事件下三个空心点位于零左侧约负 0.042 至负 0.073，表明同一增量在不同参照定义下符号反转，不能跨量纲相减或归因为单一因素改进。

#### 盲评听感与评价规则反转

人工盲评用 120 个 8 s 片段取自 39 个保留会议，每策略 60 个且每策略、语种与动作格 15 个，混合除假想智能体外的各通道并在触发时刻结束，不做合理性过滤。12 名评价者按语种各 6 名，每人评 30 个片段并经 4 个练习片段，每片段 3 次评分，以 1–5 分判断假想参与者是否适合发言或简短应答。360 次评分的均值与占比一并纳入比较，分析计划在数据收集后、策略比较前确定且未经预注册。

均值上 GB Policy 为 3.58，SA Policy 为 3.28，配对差值负 0.29 的 95% 区间为 [−0.80, 0.21] 跨零，既未确立偏好也未确立等效。评为适合的占比从 0.556 降至 0.494，评为不适合的占比从 0.222 升至 0.333，区间均跨零。描述性切分中发言低负 0.84 且区间 [−1.45, −0.20] 不跨零，简短应答高 0.26 但区间 [−0.51, 1.02] 跨零，两者仅具探索性且 10 名评价者平均更倾向 GB Policy，其中一名持平。

为对照自动得分与听感的差距，左侧堆叠条展示两策略 1–5 分的占比分布，右侧森林图展示支持对齐减梯度提升的均值差异与 95% 交叉会议乘评价者自助区间。首行总体为确证性结果，其余语种与动作切分为描述性结果，横轴以零为界左侧表示梯度提升更高，阅读时需区分确证与描述。

![原论文 Figure 4：Blind rating study (12 raters, 360 ratings): (a) rating distribution, (b) SA-minus-GB mean…](/audio-research-portal/images/papers/2612.23750/figure-3-8b3a3bd012a2dafa.png)

*论文图 3：12 名评价者 360 次盲评的分布与支持对齐减梯度提升的均值差异（原论文 Figure 4）。*

子图（a）中 GB Policy 的 5 分深蓝色段占 32% 长于 SA Policy 的 19%，而 SA Policy 的 2 分橙色段占 26% 长于 GB Policy 的 14%，两者评为适合的合计分别为 56% 与 49%。子图（b）中总体实心点为负 0.29 且横线跨零，英语负 0.28 与普通话负 0.31 的空心点区间均跨零，发言负 0.84 的横线位于零左侧而不跨零，简短应答正 0.26 的横线跨零，说明自动优势未转化为可确认的听感优势。

#### 延迟测量与实时边界

延迟从 100 ms 数据块末采样名义到达时刻计至决策完成，含特征提取、未来活动预测器、GB Policy 与引擎开销。在 4 参与者定速重放各 5 分钟的 6,000 步中，Linux 台式机中位 27.2 ms 且无超时，Apple M4 中位 13.5 ms 有 6 次超时且最大 184.0 ms。两机 p95 分别为 28.3 ms 与 26.4 ms，p99 分别为 32.1 ms 与 32.3 ms，最大分别为 42.2 ms 与 184.0 ms，超时数分别为 0 与 6，6 次均在普通话会议。

台式机上预测器占中位 24.2 ms，空载时为 8–10 ms，与 CPU 频率调节一致，未部署的支持对齐策略在 RTX 4070 上仅需中位 0.81 ms。流式与离线在 36,000 步一致，测量不含语音合成、网络传输与麦克风缓冲。6 次超时出现在非隔离机器的孤立普通话步骤，操作系统调度是主要原因而非计算量增加。

为核对两台机器在相同定速重放条件下的决策延迟分布，下表列出步数与延迟分布及超时次数，延迟单位为 ms。

| Machine (CPU) | Steps | Median | p95 | p99 | Max | Miss |
| --- | --- | --- | --- | --- | --- | --- |
| i7-12700 (Linux) | 6000 | 27.2 | 28.3 | 32.1 | 42.2 | 0 |
| Apple M4 (macOS) | 6000 | 13.5 | 26.4 | 32.3 | 184.0 | 6 |

表中两台机器步数均为 6000，Apple M4 的中位延迟为 13.5 ms，低于 Linux 台式机的 27.2 ms，但其最大值达到 184.0 ms 且有 6 次超时，说明中位更快不等于尾部更稳，实时边界需同时看中位与最大值。

### 独立通道假设、静默检测边界与复现前提

自动指标与人工感受之间存在可检验的落差。SA Policy 在合理性过滤的宏平均与打断数上占优，但漏检率升至 0.612 即约 61% 的开口被错过，简短应答 F1 仅 0.23 仍具挑战。传统语料事件评价反而支持 GB Policy，盲评总体区间跨零且演示因此保留 GB Policy，说明预测准确性不直接等同于行动质量。

#### 取样与评价条件的约束

人工研究只评孤立决策而非交互行为，120 个片段取自 39 个会议，每片段 8 s 且每格仅 15 个，12 名评价者每人 30 个片段，一致性为 Krippendorff 系数 0.48 且 80% 评价者对间差异在 1 分以内。训练均为单一种子，限制了对训练变异的结论，语言乘动作的切分均为描述性且区间多跨零，不能作为确证性偏好。

保守化是有代价的。支持对齐监督为部署中少见的发言后状态补加 713,092 行针对性等待标注，保持结构、特征与优化器不变，使策略在可疑处更倾向等待。这解释了为何每小时触发数下降而漏检率上升，评价流与实际发射流的区分也正在于此，掩码仅屏蔽智能体自身语音。自动得分的提升因此来自更少打断，而非更多抓住开口。

#### 通道要求与复现边界

系统要求最多 5 位参与者的独立音频通道，共享麦克风分离、串扰、回声与语音生成均未验证。检测到的静默不等于话轮让出，检测延迟与轮内停顿可能为当前持有者触发发言，两个示例片段的 14 次发言触发中有 3 次属此情形，该比例为举例而非全语料比率。未来工作需区分话轮保持与进入机会，并在实时交互中评价行动。

演示素材按语音活动标签选取而不依模型输出，转写已筛查姓名、联系方式与个人陈述。两段 70 s 4 人开发片段含换人、短重叠与停顿，另有 4 段 90 s 保留示例覆盖不同人数组合。预测器 12.7 s 感受野长于 10 s 预热，前 20 s 内预测差可达 0.65，30 s 后降至至多 0.004，普通话窗内后期仍有约 0.2 的残差，说明重放须与连续回放区分看待。

工程选型上，演示保留 GB Policy 是因为未确立听感优势而非自动得分最高。代码以 Apache-2.0 维护但当前仓库私有，冻结权重与独立安装包经公开记录描述且下载需授权访问，本地安装包在 Linux 与 macOS 可运行相同界面并校验冻结输出，浏览器演示提供 1,126 个选项覆盖 405 个会议。托管复现为动作级而非按比特一致，跨环境差异至多 \(5.4\times10^{-6}\)，个别步骤因 CPU 后端算术跨过树分裂而超 \(10^{-3}\) 容差，禁用相关优化后差异消除。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：独立头戴通道 16 kHz 单声道输入，每 100 ms 输出一次，每参与者每节拍 84 维因果特征，前瞻窗口为 0–200 ms、200–600 ms、600–1,200 ms 与 1,200–2,000 ms，感受野为 12.7 s，候选需满足 \(P_{SPEAK}\) &gt; 0.30 与 \(P_{BC}\) &gt; 0.15 且参与者被判静默并距离上次触发至少 1.5 s，等于阈值时不触发而等于 1.5 s 时允许，决策期限为 100 ms 且超过判超时。
- **训练与评测数据**：训练用 327 个会议含 119 个 AMI 英语会议与 208 个 AliMeeting 普通话会议，开发用 34 个会议含 26 个 AMI 与 8 个 AliMeeting，保留测试用 44 个会议含 24 个 AMI 与 20 个 AliMeeting，对应 88.65 个伪智能体小时，评价窗口以 0–0.50 s 为主并以 0.7 s 与 1.0 s 作描述性补充。
- **算力与训练耗时**：本地决策延迟在 Linux 台式机与 Apple M4 笔记本以单线程 CPU 推理测量，FA Predictor 在台式机中位 24.2 ms，未部署 SA Policy 在 RTX 4070 上中位 0.81 ms，托管评测另见附录，训练硬件原文未披露。
- **核心超参数与配置**：FA Predictor 以二元交叉熵训练 24,000 次迭代并在第 18,000 次以损失 0.2357 选点，SA Policy 用 6 层变换器编码 10 s 窗口 58 维特征并经 5 折会议分组交叉拟合补充 713,092 行等待监督，候选阈值 \(P_{SPEAK}\) &gt; 0.30 与 \(P_{BC}\) &gt; 0.15 且等于阈值时不触发并以发言优先，开发集用于阈值与选点。
- **推理速度与部署开销**：Linux 台式机 6,000 步中位 27.2 ms 无超时，Apple M4 中位 13.5 ms 有 6 次超时且最大 184.0 ms，流式与离线在 36,000 步一致，触发前需静默且间隔至少 1.5 s，评测屏蔽后为 47.0 与 113.2，实际触发流为 118.7 与 256.6。
- **开源产物与协议状态**：代码以 Apache-2.0 维护但当前仓库私有尚未直接公开，冻结权重与独立安装包经公开记录描述并需授权访问后下载，本地安装包可在 Linux 与 macOS 运行相同界面并校验冻结输出，浏览器演示无需账号并提供重放与实时模式。
- **附录与补充材料要点**：所给材料可见附录含开发集策略对照、评价者安排与平衡不完全区组、浏览器部署与本地校验的动作一致性及数值容差、热启动差异与计时设置，完整语料不随代码分发且演示片段经敏感内容筛查。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.23750v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：FA 预测器在 AMI 上 AUPRC 达 0.823 超越最优规则基线 0.620，在 AliMeeting 上 0.855 超越 0.709 且均附 95% 置信区间。

- 核心优势：SA 策略在合理性过滤 0-0.50s 窗口下 macro-F1 为 0.369 高于 GB 的 0.329，配对差 0.040 的 95%CI 为[0.018,0.061]且 cut-ins 降至 1.06 次/代理小时。

- 核心优势：Linux PC 中位决策时延 27.2 ms 且 6000 步无超时，流式与离线决策在 36000 步上一致，具备含硬件规格的真实端到端时延实测。

- 主要短板：SA 漏检开口率 0.612 高于 GB 的 0.542，legacy 定义下 macro-F1 为 0.262 低于 GB 的 0.305 且配对差 -0.042 区间不跨零，排名随定义反转。

- 主要短板：盲评双语人评 SA 均值 3.28 低于 GB 的 3.58，差值 -0.29 的 95%CI 为[-0.80,0.21]未建立可靠差异，10/12 评分者倾向 GB 且分析计划未预注册。

- 主要短板：作者代码维持在当前私有 GitHub 仓库且文件下载需授权访问，具体仓库与权重下载链接均未提及尚未构成已开源，第三方 Silero 可达不计入作者产物。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
