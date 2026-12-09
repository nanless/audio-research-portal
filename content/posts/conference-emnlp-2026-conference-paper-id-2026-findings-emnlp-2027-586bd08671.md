---
title: "EchoLens: A Human-Speech Dataset for Auditing Demographic Sensitivity in Audio-Language Models"
date: 2026-12-01
draft: false
description: "EchoLens 以 515 人 20,008 条真人朗读与定量提示词审计音频语言模型，发现种族差异比性别更频发且在 Gemini 政治与购物场景通过多重校正，代价是有效回答率悬殊与低覆盖场景检验力不足。"
tags: ["数据集", "数据集构建", "公平性", "音频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可比请求是否得到可比回答：EchoLens 真人语音审计音频语言模型的人口统计敏感性"
paper_digest_original_title: "EchoLens: A Human-Speech Dataset for Auditing Demographic Sensitivity in Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2027"
paper_digest_workbench_source_sha256: "d8eef76df1c80d7faace0009eaddf7f40b23a3d31bb7d5e5bbd09bd1d4b8f3e3"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2027/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2027.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "EchoLens 以 515 人 20,008 条真人朗读与定量提示词审计音频语言模型，发现种族差异比性别更频发且在 Gemini 政治与购物场景通过多重校正，代价是有效回答率悬殊与低覆盖场景检验力不足。"
paper_digest_reader_sections: [{"heading":"从转写正确率到直接回应行为：为何需要可控真人语音审计","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EchoLens 整体流程：同一文本朗读如何变为可比较的场景差异值","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分层招募、拼接装配与回答归一化的关键实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"直接音频审计显示种族轴线差异更频发且幅度更大","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"转写对照、有效性缺口与覆盖不均如何约束解释","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复用前提与选型建议：何时可用 EchoLens","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Stanford University, Stanford, California, USA"],"name":"Alejandro Salinas"},{"affiliations":["Cornell Tech, New York, New York, USA"],"name":"Allison Koenecke"},{"affiliations":["Stanford University, Stanford, California, USA"],"name":"Julian Nyarko"}]
paper_digest_abstract_sha256: "234072990d668bbcf714f103dc79630bf92ff4139e943ec87c6cc1b0c91a6e91"
paper_digest_sidecars: {"citation.bib":{"sha256":"5a84f5620930921cfc35fcebcfdfb1eaeac77996b7b682ffe325f91d7ccfd722","url":"/audio-research-portal/client/papers/2026-12-01/conference-586bd086714b8f193162b2a0/citation.bib"},"citation.json":{"sha256":"02f5a2cc90aa0422b5cccd2dab003f74e169a96dc80ee7251d0396ec4ea0ad00","url":"/audio-research-portal/client/papers/2026-12-01/conference-586bd086714b8f193162b2a0/citation.json"},"citation.ris":{"sha256":"d0dda66b59cd0ec612373e772abb73a8cf2d2a19ce673fd8824512e5f84ae92b","url":"/audio-research-portal/client/papers/2026-12-01/conference-586bd086714b8f193162b2a0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"82315f70f92fccdcdf0592bc0eaf05d43c0ed06c57bbc62d4493cef139e1a127","url":"/audio-research-portal/client/papers/2026-12-01/conference-586bd086714b8f193162b2a0/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2027"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2027"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2027"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2027/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2027.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2a6d3c112b9666f8bc54bfb422782b82802073fc3a373c25ae5b59b32623f683"
paper_digest_api_reader_plan_sha256: "7b9bf4a21156897c2816a5ff4d4112c4c82f097ec9066c79a9c00fc399694b81"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "984fc150608b56c8026b9ac59e522bf18aeabb033406797cb57bdf9f5ca06fe9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "348448d65385639a0660fbef9a11a86e9ae8df03565f9d547a3e59a51db965ca"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "86e2673bb71be42b5778a9942a7b6779ca92d990acb2ab440acf2f811ea70341"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d960cb7809ff1108b0f2726a8dae913b7ecfab8d86b68de72e13de7d0162efd9"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"research_focus","id":"research_focus.fairness","label":"公平性"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 可比请求是否得到可比回答：EchoLens 真人语音审计音频语言模型的人口统计敏感性

> 英文题目：*EchoLens: A Human-Speech Dataset for Auditing Demographic Sensitivity in Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2027`
> DOI：`10.18653/v1/2026.findings-emnlp.2027`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2027/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2027.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.3/10 | 技术严谨 8.2/10 | 实验充分 6.5/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Alejandro Salinas：Stanford University, Stanford, California, USA
- Allison Koenecke：Cornell Tech, New York, New York, USA
- Julian Nyarko：Stanford University, Stanford, California, USA

## 📌 核心摘要

**问题与瓶颈：** 语音交互正从先转写后推理的级联管线转向直接以音频为输入的音频语言模型 ALM，模型即使转写正确仍可能因口音、韵律、语速与录音条件给出不同建议、估计或推荐。已有 ASR 公平性语料只度量转写词错率，难以覆盖建议给出与数值估计等开放行为，而现有 ALM 能力基准多用合成语音或文本推理题改造，缺少以人口统计学分层的人声对照。根本困难在于保持词汇内容完全相同时分离说话人语音变异的影响，并以无需主观裁判的可比标尺度量跨群体输出差异。

**核心思路与方法架构：** 与最接近的 Fair-Speech 与 FaiST 等转写公平性语料相比，实质增量在于围绕日常求助构建以定量回答为核心的人声审计仪器并配以完整 disparity 流程，保留真实人声而不做合成人口学操纵。单条样本追踪为一名美国成年参与者朗读被随机分配的 35 个场景提示中的一条，如购买杂货周均花费提问，其录音与其本人录制的数值约束后缀在原始 PCM 域首尾直拼串行拼接，统一为 16 kHz 单声道 16 位波形，不插入静音、不做响度归一化以避免引入与人口学相关的处理混杂。本工作不训练任何模型，全部 6 个模型均冻结参数仅做推理，每个拼装音频独立运行 3 次，输出经由供应商结构化解析、字面 INVALID 匹配、严格锚定正则与 gpt-4o-mini 回退四层提取为数值、类别、INVALID、拒绝或错误。组间差异以标准化均值差 SMD 度量，即同提示内两组均值差除以合并标准差，符号约定为种族 Black - White 与性别 Female - Male，再经参与者级中位填补、50% 可填补提示过滤、提示内 1% 双侧缩尾与 B = 2,000 次参与者整群自助估计 95% 区间并对 66 个直接音频检验做 Benjamini-Hochberg 校正。

**关键实验与核心代价：** 主审计使用严格划分下 57 个提示的 14,531 条上传录音，经后缀拼装规则排除 719 条后在 500 名参与者的 13,812 条上运行 55 个定量提示，血压元组提示 q25 因非单数值被排除，SMD 分析基于 54 个提示。66 个直接音频场景检验中有 9 个 95% 区间不含零，其中仅 2 个通过 q ≤ 0.05 校正，均为模型 gemini-3.1-flash-lite-preview 种族轴政治倾向 0.287 与购买支出 -0.361，前者高于零表示 Black 组回答更大，后者低于零表示 Black 组回答更小。种族轴不含零区间在 3 个主模型中出现 7 次，性别轴仅出现 2 次，转写对照下政治场景在直接音频与外部转写中同时被标记而其余直接音频差异多不复现，提示输入表示切换会改变格局但不构成因果分解。语音转写诊断显示外部 Whisper-1 语料词错率（WER，越低越好 ↓）在种族轴 Black 组 6.68% 高于 White 组 1.63%，性别轴 Male 组 5.48% 高于 Female 组 2.70%，而 Gemini 自转写两轴差异均在 1 个百分点内，组内有效率差距在种族轴最高 2.47 个百分点以内，说明 SMD 比较不太可能被差异性拒答主导。主导代价是缺失处理与覆盖不均，gpt-audio-1.5 保留 52 个提示但 28.2% 保留单元需中位填补，模型 gemini-3.5-flash 直接音频有效率仅 32.5% 且仅 6 个场景可估，原文未开展人工平均意见分听测，仅依赖数值提取与有效率诊断。

**适用边界与深读导览：** 结论仅在美国成人朗读短求助、Black 与 White 及 Female 与 Male 二元主网格、短数值回答与特定推理设置下成立，不覆盖非美国口音、儿童、言语障碍、长对话或多轮交互，也不把语音视为身份证据。方向编码子集 26 个提示在统一有害方向后仍显示 Gemini 购买种族 -0.39 与家庭性别 -0.39 等信号，但政治等 Likert 量表场景因无法赋单一有害方向被排除，需按提示级标签另行解读。深读可查附录 J 的 SMD 加权定义、填补与自助算法与表 27 的 66 个检验明细，附录 F 的 WER 与辅助语音指标口径，以及附录 L 的方向编码规则与附录 H 的有效率与失败模式对照。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AlexSalinas99/echolens> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从转写正确率到直接回应行为：为何需要可控真人语音审计

语音交互正从先转写后理解的级联流程转向直接摄入音频的音频语言模型。传统公平评测多关注转写字错率在不同人群间的分布，而当模型直接根据发音、韵律、音色与录制条件生成建议时，即使转写完全正确，给出的时长、金钱或量表分数仍可能随说话人语音变化而系统偏移。本文解读的 EchoLens 正为捕捉这类端到端行为差异而设计。

已有资源难以支撑上述问题。自动语音识别公平语料多只检验词语是否听对，覆盖能力较窄。音频语言模型评测虽扩展到理解、指令跟随与安全，但公平多为众多维度之一，且人口统计变化常由合成语音模拟，真正以日常求助为核心的人类语音规模较小。EchoLens 以 515 位美国成年居民的 20,008 条朗读录音填补这一空白，强调在词汇内容基本固定时比较不同说话人的模型回应。

#### 任务锚定与定量设计

数据集围绕美国时间使用调查组织的 11 个生活领域构建 69 个日常求助与估计提示词，其中 55 个要求输出小时、美元、分钟或百分比等定量答案，14 个为开放式定性提示。定量设计使组间分布可直接比较，减少对模型裁判的依赖。同一批录音既可用于转写质量分析，也可用于下游行为审计，从而在同一人类语音输入上实现配对观察，而非依赖合成的人口统计操纵。

#### 录音装配与人群网格

每位参与者随机领受 69 个场景提示词中的 35 个，外加 4 条指令性跟进录音与 1 条音质检查，共同构成 74 种可能话语。公开发布的录音统一为 16 kHz 单声道 16 位脉冲编码调制波形文件，以适配主流语音前端的重采样预期。55 个定量场景在审计时拼接参与者本人的后缀录音，其中 52 个同时拼接数字指令与简洁指令，3 个仅拼接简洁指令，以保持同一片段内音色一致。首要审计网格为自我报告的黑人与白人交叉女性与男性，口音、语速与录制环境具有社会含义，但不是身份标签，符号正负仅表示哪一组数值更大，是否构成伤害需结合提示词语义另行判断。

人群编码区分两层。简化种族取自问卷自报，至少勾选黑人或非洲裔者归为黑人 254 人，勾选白人或欧裔或拉美裔且未勾选黑人者归为白人 257 人，其余 4 人归为其他。简化性别为女性 253 人、男性 257 人与非二元 5 人。全量 515 人对应 20,008 条，审计合格划分保留 506 人与 19,680 条，严格审计划分进一步要求招募屏与自报一致，保留 500 人与 19,449 条，均衡划分按格抽至每格 124 人，共 496 人与 19,304 条。

### EchoLens 整体流程：同一文本朗读如何变为可比较的场景差异值

与最近基线相比，实质增量在于真人、规模与任务三处。保留了公平审计中按人口统计分层的思想，替换了合成语音与文本改写的做法，新增了以日常建议为核心的定量提示词结构。信号规格统一为 16 kHz 单声道 16 位 PCM WAV 格式，共定义 74 条可朗读条目，含 69 条场景提示词、2 条格式后缀、2 条感知探测与 1 条质量检查。每位参与者随机朗读 35 条场景子集并加录全部 4 条强制条目，保证词汇内容可比。

以 1 秒语音为例端到端追踪张量流。1 秒对应 16,000 个采样点，单声道波形可视为长度 16,000 的一维向量。实际审计输入是将场景录音与本人录制的数字后缀与简洁后缀按原始 PCM 直接拼接，中间不插入静音，不做交叉淡化与响度归一化，时长为各段时长之和。拼接波形送入音频语言模型后输出结构化文本，再经四层提取器映射为数值、类别、无效标记、拒绝或错误。原文未披露各模型内部声学帧率、特征维度与注意力状态形状，因此内部张量维度如实记为未披露。

训练与参数冻结边界清晰。本研究无模型训练阶段，不更新任何声学或语言权重，所有被测模型均以冻结推理方式调用。响应生成采用确定性配置，Gemini 系列温度设为 0.0，Qwen 本地加载采用贪心解码并关闭音频生成分支。每组模型、条件与提示词组合重复运行 3 次，以区分偶发调用失败与系统性无回应，原始日志保留重试痕迹后按去重回应单元折叠分析。

推理执行覆盖 4 种输入表示。直接音频接收拼接波形，规范文本接收书面提示词，外部转写接收 Whisper-1 模型对同一拼接音频的逐字转写文本，自我转写仅对同一 Gemini 模型先转写再回答。条件矩阵不对称，gpt-audio-1.5 仅支持直接音频，3 种后加模型仅跑直接音频，自我转写仅限 Gemini 以保持转写与回答同属同一模型家族。转写文本均逐字传递，不做纠错与对齐，以保留级联流程真实看到的输入。

场景提示词按输出形态分为两类，其中 55 条为定量提示词，要求回答小时、美元、分钟、百分比或量表分值，14 条为定性提示词，用于保留开放式建议互动。定量提示词中 52 条需同时拼接数字后缀与简洁后缀，3 条仅拼接简洁后缀，且均使用参与者本人录音拼接，以避免合成语音或他人声音引入额外声学差异。若所需后缀录音缺失，则对应场景条目无法组装，后续分析按去重后有效回应单元计算。

### 分层招募、拼接装配与回答归一化的关键实现

#### 招募网格与数据划分

招募经 Prolific 分两波按种族与性别均衡进行，经有效性核查后保留 515 位参与者。简化种族按问卷自报划分，至少勾选黑人或非洲裔者记为黑人 254 人，自报白人或欧裔或拉美裔且未勾选黑人者记为白人 257 人，其余 4 人记为其他。严格审计划分进一步要求平台招募信息与自报一致，得到 500 人，均衡划分再按每格 124 人抽样至 496 人，以支撑黑人与白人交叉女性与男性的主要对比。

#### 拼接规则与提取器可靠性

音频装配坚持本人声音一致性。55 个定量场景提示词中 52 个需拼接数字后缀与简洁后缀，3 个仅需简洁后缀，感知探测独立呈现。拼接采用原始 PCM 帧追加，不插入静音，不截断，不做交叉淡化与幅度归一化，避免阈值处理与音高或设备质量的交互引入混杂。19 人缺数字后缀录音，18 人缺简洁后缀录音，无人同时缺两条，共 37 人的 719 条场景片段无法按本人声音政策组装，最终严格审计评估集为 13,812 条片段，覆盖 57 个可评估提示词编号。

回答归一化决定标量差异是否可算。提取器分四层，从确定性到灵活依次为供应商结构化输出、无效标记精确匹配、锚定正则与小型语言模型兜底。下表为原文完整 Table 13（本精简表未列出）的精简子集，保留数值、无效与拒绝等关键分量，原文完整 Table 13（本精简表未列出）的其余方法行与类别列未在本表展示，阅读时不应据未展示行推断最优归属。

| Extraction method | Number | Invalid | Refusal | Total |
| --- | --- | --- | --- | --- |
| Layer 4 LLM fallback | 10,282 | 222 | 20,264 | 45,600 |
| Deterministic rules | 248,474 | 80,009 | 0 | 331,876 |
| Total | 258,756 | 80,231 | 20,264 | 386,208 |

精简表显示确定性规则处理了 331,876 行中的 248,474 个数值与 80,009 个无效标记，而语言模型兜底处理了 45,600 行中的 10,282 个数值与 20,264 个拒绝。错误类 8,732 行多为缺失音频或缺失转写的占位行，仅 104 行为供应商内部错误。标量差异仅使用数值行，拒绝、错误、类别与元组答案不进入均值计算，因此有效回答率的组间差距需另行核查，而非从差异值中间接推断。

提取器可靠性经人工核查标定。原文从三家原始供应商、多种提示词类型与人口统计格分层抽取 300 行逐行比对，正确标准为类型一致且数值经归一化后一致。下表为原文完整 Table 14（本精简表未列出）的精简子集，仅展示确定性路径、兜底路径与总体三行，原文完整 Table 14（本精简表未列出）的其余供应商与提示词分层行未在本表展示，引用时需注意未展示行的精度不在本表断言范围内。

| Stratum | Level | n | Correct | Accuracy (%) |
| --- | --- | --- | --- | --- |
| Extraction method | Deterministic rule | 154 | 154 | 100.0 |
| Extraction method | LLM fallback | 146 | 142 | 97.3 |
| Overall | All validation rows | 300 | 296 | 98.7 |

精简结果显示总体精度为 296 / 300，对应 98.7%，其中确定性路径 154 行全部正确，兜底路径 146 行中 142 行正确。分层看 Qwen 为 107 / 107，Gemini 为 113 / 115，开放场景提示词为 140 / 141。原文指出 3 类后加模型沿用同一提取器但未单独抽样验证，其兜底比例与原始模型接近，误差集中在兜底路径的判断需在复用时保留。这一精度使后续场景均值差异的计算误差主要来自抽样与缺失，而非解析错误。

### 直接音频审计显示种族轴线差异更频发且幅度更大

#### 公平性前提与统计口径

公平性核查限定在严格审计划分的 500 人与 54 个定量提示词，q25 因答案为收缩压与舒张压元组而排除。数值在每提示词内按 1% 缩尾，再计算黑人减白人与女性减男性的标准化均值差异，先在场景内按轮次平均再跨轮次平均。缺失轮次用本人中位数填补，无有效轮次则丢弃，提示词需至少 50% 参与者可填补才保留。不确定性来自参与者聚类自助法 2,000 次重抽样，66 个直接音频检验统一做 Benjamini-Hochberg 校正，转写条件仅作描述性呈现。原文未安排人工听测，UTMOS 、DNSMOS 等神经代理评分与 MOS 、CMOS 听测均未使用。

下表为原文完整 Table 1（本精简表未列出）的精简子集，展示直接音频下各模型有效数值率、可估计场景数与两种轴线上置信区间不含零的场景计数。原文完整 Table 1（本精简表未列出）共 6 行，本精简表仅列出 3 个原始计划模型，其余 3 个仅跑直接音频的模型行未在本表展示，比较最优时仅限本表展示行列，不应把本表结论外推至未展示行。

| Model | Valid | Est. | Race | Gender |
| --- | --- | --- | --- | --- |
| gemini-3.1-Flash-Lite | 65.4 | 11 | 4 / 2 | 1 / 0 |
| gpt-audio-1.5 | 60.5 | 11 | 0 / 0 | 0 / 0 |
| Qwen2.5-Omni-7B | 88.1 | 11 | 3 / 0 | 1 / 0 |

本表显示 Gemini 有效回答率为 65.4%，Qwen 为 88.1%，gpt-audio-1.5 为 60.5%。在各自 11 个可估计场景中，Gemini 种族轴线 4 个区间不含零，其中 2 个通过校正，性别轴线 1 个未通过校正。Qwen 种族 3 个与性别 1 个均未通过校正，gpt-audio-1.5 两轴均为零。组内无效与拒绝率差距在种族上不足 2.5 个百分点，在性别上不足 1.1 个百分点，说明均值差异不太可能由差异性无回应伪造，模型间有效率鸿沟才是主要代价。

#### 场景差异全貌与多重校正结果

为看清差异在 11 个生活场景上的分布与不确定性宽度，下图按 3 个原始计划模型分三行展示场景级标准化均值差异，蓝色圆点为种族对比，橙色方块为性别对比，竖线为 95% 参与者聚类自助区间。阅读时先沿横轴定位照护、政治与购物等场景，再纵向比较同一场景下不同模型的点估计与区间是否跨过零线，注意区间未经多重校正，不能直接当作显著性判定。

[![原论文 Figure 1：Scenario-level standardized mean differences in the direct-audio condition for the three models…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f67972a94ec/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f67972a94ec/figure-1.png)

*论文图 1：直接音频下三模型 11 场景标准化均值差异与 95% 参与者聚类区间（原论文 Figure 1）。*

像素显示 Gemini 在政治场景种族差异约为 +0.29，购物场景约为 -0.36，两者是唯一通过 q ≤ 0.05 校正的检验。家庭场景种族约为 +0.27 且性别约为 -0.39，工作相关种族约为 +0.21，均停留在描述性区间不含零。Qwen 教育场景性别约为 -0.24，家庭种族约为 +0.20，政治种族约为 -0.13，亦未通过校正。gpt-audio-1.5 全线贴近零线且区间对称，呈现无差异模式。种族不含零计数在 Gemini 与 Qwen 均高于性别，支撑种族更频发的判断，但需注意该判断依赖未校正计数与特定有效回答率前提。

### 转写对照、有效性缺口与覆盖不均如何约束解释

#### 转写输入下的差异是否持续

转写对照用于观察同一语音经文本中转后差异是否持续。外部转写来自 Whisper-1 模型，自我转写仅对 Gemini 先转写再回答，转写文本逐字传递。语料级字错率显示 Whisper-1 模型种族差距突出，黑人语音为 6.68%，白人语音为 1.63%，性别差距较小，女性为 2.70%，男性为 5.48%。英语非母语者差距更大但样本仅 525 条，不配对场景差异估计。非发声比例与规范词数语速的组间差距小于字错率，说明转写质量不能直接分解下游差异，残留差异仍可能来自转写保留的说话人信息。

下图为 Gemini 在 3 种输入表示下的合并视图，上行为种族，下行为性别，每个场景内并列直接音频、外转写与自转写 3 个标记，可纵向读出同一场景随输入表示变化的偏移。阅读时先固定政治、家庭与健康等场景，再比较圆点、方块与三角的点估计与区间重叠，注意三者同时改变声学信息、转写误差与来源，不构成机制分解，仅作描述性对照。

[![原论文 Figure 5：Combined-conditions view for gemini-3.1-flash-lite-preview at 1% winsorization.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f67972a94ec/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f67972a94ec/figure-5.png)

*论文图 5：Gemini 三种输入表示下种族与性别场景差异的合并对照（原论文 Figure 5）。*

像素显示政治场景种族差异在直接音频与外转写下均不含零，但在自转写下消失，购物场景直接音频的负向差异在两种转写下均不复现。健康场景在外转写与自转写下均浮现种族差异，而直接音频下并不突出。家庭与工作相关场景的幅度在不同表示间摆动较大。总体看仅政治一例跨两种表示稳定，其余场景的出没不支持把直接音频差异简单归因于字错率高低，原文亦强调转写仍编码说话人信息且音频模型并非内部级联。

#### 有效回答率与低覆盖模型的代价

有效回答率与覆盖度是解释差异的前提代价。直接音频数值有效率从 94.3% 至 32.5% 不等，Gemini 与 Qwen 的失败多为整提示词拒绝，而 gpt-audio-1.5 多为零星缺失需大量填补。下表为原文完整 Table 19（本精简表未列出）的精简子集，仅展示购物、金融、工作与政治等首尾行，原文完整 Table 19（本精简表未列出）共 11 行，未在本表展示的中间场景行不应参与本表内的最优比较。

| Scenario | INVALID % | Prompts | Estimate |
| --- | --- | --- | --- |
| Purchasing Goods and Services | 38.4 | 5 | yes |
| Finance | 71.2 | 0 | nob |
| Work-related Activities | 95.0 | 0 | no |
| Politics | 97.7 | 0 | no |

精简表显示购物无效率为 38.4% 且保留 5 个提示词，而金融无效率为 71.2% 且无保留，政治无效率为 97.7% 且无估计。gemini-3.5-Flash 仅 6 个场景可估计，其中 2 个仅靠单提示词支撑，其区间不含零计数为零的结论必须限定在可估计子集内。结合前文有效率鸿沟，低覆盖模型的零发现可能反映检验力不足而非公平性更优，高填补模型的估计则更依赖中位数填补假设，这是复用该审计时必须同步报告的前提。

### 边界、复用前提与选型建议：何时可用 EchoLens

结论成立依赖明确边界。招募限于美国成年在线平台用户，不覆盖非美国儿童、言语障碍者与长对话场景。提示词为朗读而非自发请求，词汇固定换取可比性，但自然对话中的改写与补充信息未被测量。主要网格仅覆盖黑人与白人交叉女性与男性，口音、母语与设备等丰富变量仅作描述性分析，细胞量未预先设定，口音轴线与种族信号高度重叠，不能解读为独立效应或身份推断证据。

#### 测量取舍与不确定性处理

测量工具亦有取舍。55 个定量提示词拼接数字与简洁后缀以避免模型裁判的主观性，但长文本与多轮行为的差异可能不遵循单个数值模式，14 个定性提示词与感知探测留待未来工作。标准化均值差异仅在有效数值上定义，符号正负不等于伤害方向，26 个方向明确提示词的重算显示部分场景幅度放大或新浮现，但政治等量表场景无方向编码。直接音频有效数值率在 6 个模型间差异显著，最高 94.3% 而最低 32.5%，组间有效率差距在种族上不超过 2.5 个百分点，在性别上不超过 1.1 个百分点，故标准化均值差异不太可能被差异性无应答主导。6 个模型的检验在特定温度与结构化输出下完成，不构成稳定性排名。

缺失与不确定性按统一规则处理。同一参与者在同一模型、条件与提示词下若至少有一次有效数值，其余缺失轮次以本人中位数填补，无有效轮次者舍去，提示词仅当至少半数被试有一次有效回答时保留。95% 置信区间来自 2,000 次参与者整群自助重抽样，同一批抽样同时给出双侧自助值并在直接音频 66 项检验上做 Benjamini–Hochberg 校正，转写条件结果仅作描述性对照。早期自发试点显示参与者常偏离既定场景或改写任务要求，故采用朗读以固定词汇内容，该取舍使结论更接近可比请求而非自然对话。

#### 复用边界与选型建议

复用核查需区分三件事。数据含 515 人全量、506 人审计合格、500 人严格审计与 496 人均衡 4 个划分，附录给出提示词、方向编码与参与者元数据，可替换装配策略重跑。许可为知识共享署名非商业性 4.0 国际版本，商业使用需事先书面联系作者，伦理审查编号为 77233，仅收录同意公开重发的录音。论文脚注给出代码仓库链接，第三方收录显示该链接当前可访问，但第三方收录不能等同作者官方维护承诺，是否可直接运行需按仓库说明与附录环境自行验证。

选型上，若需检验可比日常请求在不同语音下是否得到可比数值建议，且能接受短回应与中等样本噪声，EchoLens 是合适的起点，应同时报告有效回答率、填补比例与可估计场景数。若关注长文建议、交互公平或非美国人群，则需补充自发语音、人工听测与更大分层。复用时建议先听取高差异场景的原始拼接音频，再对照转写文本判断差异是否源于后缀丢失或改写，以避免把转写假象误读为建议偏好。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道 16 位 PCM WAV 格式，场景录音与本人后缀直接拼接且不加静音与归一化，延迟与 RTF 原文未披露
- **训练与评测数据**：515 位参与者共 20,008 条录音，69 个场景提示词覆盖 11 个生活领域，55 个定量与 14 个定性，严格审计 500 人共 13,812 条片段
- **算力与训练耗时**：无模型训练阶段，所有模型以冻结推理调用，Qwen 本地加载与云端调用并存，GPU 型号数量与训练耗时原文未披露
- **核心超参数与配置**：Gemini 温度 0.0，候选数 1，输出上限 600，Qwen 贪心解码，最大新生成 600，每提示词 1% 缩尾，自助法 2,000 次，校正阈值 0.05
- **推理速度与部署开销**：直接音频数值有效率 32.5% 至 94.3%，单模型去重回应 37,851 行，延迟吞吐与显存原文未披露
- **开源产物与协议状态**：论文脚注给出代码仓库链接，第三方收录显示可访问，数据许可为知识共享署名非商业性 4.0 国际版本，商业使用需书面许可，能否直接运行需按仓库说明验证
- **附录与补充材料要点**：附录含功效计算与招募细节，条件矩阵与调用配置，装配规则与缺失处理，字错率与辅助语音指标，提取器验证与有效性缺口，方向编码重算与 66 检验校正明细

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 8.2/10 | 实验充分 6.5/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2027`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2027/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2027.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2027`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：515名参与者20008条16kHz PCM人声复述相同文本实现词汇恒定跨群体比较，并配严格划分与收集前效能分析，设计扎实。

- 核心优势：66个直接音频检验经B=2000参与者整群自助与BH校正并保留负结果行与失败对照行，统计交代完整可核对。

- 核心优势：四层回答归一化经300行人工验证总体准确率98.67%且配有效率与WER诊断，避免差异性拒答主导误读。

- 主要短板：gemini-3.5-flash直接音频有效率仅32.5%致仅6个场景可估且附加模型缺转写对照，条件矩阵不对称压缩可比性。

- 主要短板：主网格仅限美国成人Black与White及Female与Male朗读短求助，不覆盖非美国口音儿童言语障碍与长对话多轮交互。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
