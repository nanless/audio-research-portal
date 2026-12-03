---
title: "Where You Put It Matters: Characterizing Positional Sensitivity in Large Audio Language Models"
date: 2026-12-02
draft: false
tags: [音频推理, 评测协议, 统计分析, 音频大模型]
categories: [论文速递]
description: "该研究用固定答案标识的平衡排列评测 5 个大音频语言模型在 10 个多音频比较任务上的位置敏感性，发现 5.8 至 13.8 个百分点的位置差距具有任务与目标条件性，并在候选增至 32 个时伴随一致的绝对准确率下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41267"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "录音放在哪里为何重要：大音频语言模型位置敏感性的系统刻画"
paper_digest_original_title: "Where You Put It Matters: Characterizing Positional Sensitivity in Large Audio Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41267v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41267v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41267v1.pdf"
paper_digest_primary_task: "音频推理"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "该研究用固定答案标识的平衡排列评测 5 个大音频语言模型在 10 个多音频比较任务上的位置敏感性，发现 5.8 至 13.8 个百分点的位置差距具有任务与目标条件性，并在候选增至 32 个时伴随一致的绝对准确率下降。"
paper_digest_reader_sections: [{"heading":"多音频比较为何必须把录音顺序与答案标识分开考察","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定标识与平衡排列构成的完整评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"位置准确率、位置差距与统计校正的定义","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"十任务汇总显示系统性位置效应且改写模型相对排序","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"重复波动与任务共享轮廓检验是否支持单一偏好解释","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"任务与目标标准如何塑造位置轮廓的形状与抵消","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"条件性位置敏感性对评测与选型的启示","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["College of Computer Science, Nankai University","Alibaba Token Hub, Alibaba Group"],"name":"Hui Wang"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Meng Gao"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Yunfei Chu"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Jin Xu"},{"affiliations":["College of Computer Science, Nankai University"],"name":"Yong Qin"}]
paper_digest_abstract_sha256: "13eb3ce1c2393918ae7cebc988c7390f5da47e77db3ce2e2d847405ecf5a46e4"
paper_digest_sidecars: {"citation.bib":{"sha256":"ef81d70d8c09ea0c98a647d6ce400fc2199e2d1333d1465447b7b40d1663a446","url":"/audio-research-portal/client/papers/2026-12-02/2611-41267/citation.bib"},"citation.json":{"sha256":"5b7d0b530a2de78d9fe991d30ed0bfa1dd9e84d9308e09370d265f8c9904c881","url":"/audio-research-portal/client/papers/2026-12-02/2611-41267/citation.json"},"citation.ris":{"sha256":"21ff475e2db9a9c4caab267371525c78727a7c7968d73b72076c3ad8c54c2b2d","url":"/audio-research-portal/client/papers/2026-12-02/2611-41267/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"61242c94598ad5d8b10c97e5dc8be4876f907ef15052148a9dcff9e183ab1578","url":"/audio-research-portal/client/papers/2026-12-02/2611-41267/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "47063cdf215d4e275e935a952ae1936c5cbbc1693553d8fa997b825938585b71"
paper_digest_api_reader_plan_sha256: "5251f22f8d984a44d8dcb3718632c01116abf0586e0eb8650b8d658373d7878b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bba761441ea059556e03c88db815ab7a81805dbdfb0ef42bd0987acd28c45d00"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "26650bdf74497eaea99cb90a1483083ff1110fd767b072b3caa56313b47852b3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "885f327becc7b35fea3911c25fb4036fc1c488b5129e384af3df0326a696b479"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "400b0198e8fc1c4dd13d1dea5ed98a29f59fc37431e60aa91a67457c28116cc9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 录音放在哪里为何重要：大音频语言模型位置敏感性的系统刻画

> 英文题目：*[Where You Put It Matters: Characterizing Positional Sensitivity in Large Audio Language Models](https://arxiv.org/abs/2611.41267v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.4/10 | 技术严谨 8.2/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Hui Wang：College of Computer Science, Nankai University；Alibaba Token Hub, Alibaba Group
- Meng Gao：Alibaba Token Hub, Alibaba Group
- Yunfei Chu：Alibaba Token Hub, Alibaba Group
- Jin Xu：Alibaba Token Hub, Alibaba Group
- Yong Qin：College of Computer Science, Nankai University

## 📌 核心摘要

**问题与瓶颈：** 本文研究多录音比较推理中输入位置是否干扰大型音频语言模型判断。任务输入为 1 组指令加 K 个待比录音，输出为符合给定准则的目标录音标识，理想判断应只依赖声学内容与准则。现有主流做法须把多个录音串行化为单一输入序列，每个候选处于不同位置并带有不同前后文与前置音频时长。若模型对位置敏感，基准分数便混入编排因素，单次排列下的准确率无法代表比较能力，跨模型排序也可能随目标位置改变而失真。

**核心思路与方法架构：** 与直接重排答案选项的做法不同，本文把标识与录音绑定并随录音一起移动，使正确答案标识固定，仅改变目标录音位置，从而分离位置效应与答案标识效应。沿单条样本看，问题 i 包含指令 \(q_{i}\) 与候选集 \(\mathcal{X}_{i}\)，目标为其中唯一满足准则的 \(x_{i}^{\star}\)，评测时指令置于序列之前，每个标识置于对应录音之前，5 候选实验使用 ZK、QV、HN、BF 与 JM 并在任务内均衡正确答案分布。每个问题构造 5 个随机拉丁方排列，使每段录音恰在每个位置出现一次，标识分配与排列使用相互独立的随机源，音频保留原始格式且不做重采样、裁剪或拼接，模型读取完整序列并在温度为 0 的条件下生成至多 2 048 个输出词元，不可解析答案记为错误，整个评测过程不训练模型。位置准确率 \(A(p)\)、位置间隔 PG、首槽对比 \(B\) 与排列一致性 PC 等指标与 Cochran Q 检验、按问题重采样的自助置信区间及 Holm 校正共同构成条件位置效应的度量链路，直击单次排列评测混淆内容能力与编排偶然性的根因。

**关键实验与核心代价：** 在 10 个 MUGEN 任务共 500 道题目的位置均衡评测中，Qwen3.5 Omni Plus 的位置均衡准确率 \(\bar{A}\) 为 70.7%，高于 Gemini 3.8 Flash 的 66.6%，而两者位置间隔 PG 分别为 6.2 个百分点与 7.8 个百分点，5 个模型整体 PG 范围为 5.8 至 13.8 个百分点且经 Holm 校正后均显著。Qwen3.5 对 Gemini 3.8 的平均领先约为 4 个百分点，在 P1 处扩大为 11.2 个百分点，音高任务上位置均衡领先为 14.8 个百分点，在 P1 处为 38.0 个百分点而在其余位置为 9.0 个百分点，配对模型差异检验经十任务校正后 \(p_{H}=0.0144\)。时长任务顺序控制条件下，最长与最短目标对 Gemini 3.8 的位置间隔分别为 24.4 与 18.1 个百分点，首槽对比分别为 -12.3 与 +15.0 个百分点，Qwen3.5 对应为 15.9 与 21.9 个百分点及 -10.2 与 +17.2 个百分点，混合后分别收缩至 10.8 个百分点与 7.3 个百分点。候选从 5 增至 32 时 20 个模型-任务-位置锚点准确率均下降 8.6 至 37.5 个百分点，相同提示重复调用的正确性不一致率为 6.8% 至 16.2%，改变干扰项顺序进一步引入 1.5 至 10.8 个百分点的不一致，本研究为推理正确率评测而不涉及听感质量的人工听测。

**适用边界与深读导览：** 上述结论成立于目标标识随录音移动、正确答案标识固定且位置暴露经拉丁方均衡的前提，作者明确将其定性为位置条件敏感而非纯绝对位置效应，因移动目标同时改变邻近录音与前置音频量。证据限于 10 个 MUGEN 任务各 50 题、5 个闭源模型及 2 个任务上的 5 至 32 候选扩展，未覆盖缓解方法、真实部署延迟与更广语种场景。欲深究准确率、位置间隔与首槽对比的定义、跨任务共享轮廓检验与规模-位置交互的统计细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多音频比较为何必须把录音顺序与答案标识分开考察

大音频语言模型已从单条录音的识别与转写，扩展到对语音、环境声与音乐的综合推理。许多新任务要求比较或整合多条录音的信息，MUGEN 与 PolyAudio 等评测因此把多音频推理作为独立考察对象。每道题给出指令与包含唯一目标的候选录音集，模型需按给定标准选出目标，例如挑出最长、最低音高或最清晰的一条。这种设置把比较能力作为核心，但也引入了单音频评测没有的结构约束。

约束来自串行化。多条录音必须排成一个输入序列，每条候选占据不同位置并拥有不同上下文，前置音频时长与相邻录音都会变化。理想判断应只依赖声学内容与给定标准，与目标出现在首位、中间或末位无关。若同一道比较题仅因目标位置改变就给出不同答案，评测分数就会部分反映排列方式，而非被测的比较能力本身。可靠性问题因此是位置改变时比较结论是否保持一致。

文本选择题与大音频语言模型答案选项重排已报告过顺序效应，但既有工作多关注回答选项的顺序。多音频推理的顺序依赖来源不同，被比较的录音本身必须顺序呈现。本文沿用符号与内容绑定的做法，为每条录音分配随录音移动的中性标识，使正确答案标识保持不变，从而把目标位置效应与答案标识身份区分开。标识分配与排列采用相互独立的随机来源，每题用 5 个拉丁方排列保证每条录音在每个位置恰出现一次。

研究围绕 3 个问题展开，存在性关注固定答案身份时系统性位置效应是否仍然出现，结构关注位置轮廓如何随任务与目标标准变化，规模变化关注候选数量增至更多、上下文变长时敏感性如何演变。评测覆盖 5 个模型与 10 个任务，每任务 50 题共 500 题，汇总位置差距为 5.8 至 13.8 个百分点。效应方向与形态并不统一，聚合时可能部分抵消，提示单次排列下的成绩不足以代表比较能力。

### 固定标识与平衡排列构成的完整评测流程

方法增量不在新模型结构，而在可分离位置效应的评测流程。研究保留 MUGEN 原有 5 条候选与目标划分，仅更换标识符与排列方式，延续 MUGEN 与 PolyAudio 确立的多音频推理场景，但补上此前未被系统刻画的位置维度。信号规格方面，音频保留原始格式，未做重采样、裁剪或拼接，采样率、帧长与步长、通道数与特征维度原文未披露，因此无法给出张量形状与帧率变化的数值追踪，下文只做逻辑顺序与统计口径的端到端说明。

以时长任务选最长录音为例，题面包含指令 \(q_i\) 与候选集 \(\mathcal{X}_i\)，其中唯一目标为 \(x_i^{\star}\)。5 候选实验为每条录音分配 ZK、QV、HN、BF 与 JM 中的一个标识，标识随录音一起移动，正确答案标识固定不变。指令置于序列之前，每个标识置于其对应录音之前，模型输出标识即代表选中的录音身份。每题构造 5 个随机拉丁方排列，使每条录音轮流占据 5 个位置，标识分配与排列使用相互独立的随机来源，避免两者混杂。

推理执行采用冻结模型的纯前向调用，无参数更新。请求使用温度 0 与至多 2,048 个输出标记，其余采用服务默认值，无法解析的回答计为错误。由于未披露采样率与编码帧率，1 秒样本经过编码器、序列拼接与解码的具体维度变化无法复述。能确定的是目标移动同时改变相邻录音与前置音频量，因此观测到的差异应理解为位置条件敏感性，而非剥离上下文后的绝对位置效应。

评测规模分两层，主调查为 10 个任务各 50 题共 500 题，所有问题具备完整跨模型结果并等权重计分，模型覆盖 Gemini 3.1 Pro、Gemini 3.5 Flash、Gemini 3.8 Flash、Qwen3.5 Omni Plus 与 Doubao Seed 2.0 Lite。扩展比较从每任务 128 个金标准样本池重组出 5、8、12、20 与 32 个候选的嵌套集合，每种规模取首位至末位共 5 个名义相对位置锚点，并对干扰项做独立随机重排，用于观察绝对准确率与相对位置优势的变化。

### 位置准确率、位置差距与统计校正的定义

记第 \(i\) 题在目标位置 \(p\) 的正确性为 \(y_{i,p}\)，取值为 0 或 1，\(N\) 为问题总数，\(\mathcal{P}\) 为位置集合。计算目标是先得到每个位置上的平均正确率 \(A(p)\)，再得到跨位置平均 \(\bar{A}\) 与最大最小差 \(\mathrm{PG}\)。首位对比 \(B\) 定义为首位准确率减去其余位置均值，排列一致性 \(\mathrm{PC}\) 定义为同一题不同排列下预测录音身份的两两一致率，无效预测按零一致计入。

\[\begin{aligned} \displaystyle A(p) \displaystyle=\frac{1}{N}\sum_{i}y_{i,p},\qquad\bar{A}=\frac{1}{|\mathcal{P}|}\sum_{p\in\mathcal{P}}A(p), \\ \displaystyle\mathrm{PG} \displaystyle=\max_{p\in\mathcal{P}}A(p)-\min_{p\in\mathcal{P}}A(p). \end{aligned}\]

公式直觉是把同一位置上的题目先平均，再看跨位置的离散程度。\(A(p)\) 反映目标在该位置时的通过率，\(\bar{A}\) 在覆盖全部位置时即为位置平衡准确率，否则只是锚点平均，\(\mathrm{PG}\) 刻画最好排列与最坏排列之间的跨度。若 \(\mathrm{PG}\) 为 0，则各位置表现相同，若达到十余个百分点，则单次排列成绩高度依赖放法。\(B\) 为正表示首位占优，为负表示首位吃亏，其变化直接驱动下游对任务轮廓与目标轮廓差异的检验。

为排除重复调用波动与干扰项顺序的影响，研究在时长与构音障碍 2 个任务上对 Gemini 3.8 Flash 与 Qwen3.5 Omni Plus 做交叉控制。每个问题位置组合测试 5 种目标位置与 5 种干扰项顺序，每种提示调用 2 次，平均每个问题位置对得到 10 次回答。重复调用不一致率为 6.8–16.2%，固定目标位置而改变干扰项顺序再引入 1.5–10.8 个百分点的额外不一致，其中 Gemini 3.8 Flash 在时长上的 95% 区间包含零。平均后 8 个模型任务目标条件的位置轮廓仍显著，Holm 校正后 \(p\) 值最高为 0.0286。

统计上单轮扫描用 Cochran Q 检验各位置准确率是否相等，自助法通过保持配对观测的问题重抽样给出不确定性区间，区间为逐点且未经校正。轮廓与交互检验采用 19,999 次问题簇野自助抽样，并在每个分析族内做 Holm 校正。由于移动目标必然改变相邻录音与前置时长，显著结果不解释为纯粹绝对位置因果，而是位置条件敏感性的证据，关键词任务 98.0–100.0% 的天花板表现也说明高准确率任务可能掩盖位置差异。

### 十任务汇总显示系统性位置效应且改写模型相对排序

评测协议把公平性放在前面，10 个任务各取 50 题共 500 题，覆盖关键词检测、构音障碍、情感强度、音高、时长、语速、信噪比、中断、乐器与最大属性选择，所有问题具备完整跨模型结果并等权重计分。指标方向为平均准确率越高越好，位置差距越小越稳定，排列一致性越高越一致，差距与 95% 自助区间的单位为百分点，校正后 \(p\) 值为 5 个模型范围内的 Holm 校正结果。下表给出 5 个模型的汇总成绩与显著性。

| Model | Acc (%) | PG | 95% CI | pH | PC |
| --- | --- | --- | --- | --- | --- |
| Gemini 3.1 Pro | 67.9 | 5.8 | [4.2, 9.8] | 0.003 | 0.779 |
| Gemini 3.5 Flash | 64.0 | 11.2 | [7.4, 15.2] | <0.001 | 0.712 |
| Gemini 3.8 Flash | 66.6 | 7.8 | [5.0, 12.0] | 0.003 | 0.712 |
| Qwen3.5 Omni Plus | 70.7 | 6.2 | [4.4, 9.8] | 0.003 | 0.776 |
| Doubao Seed 2.0 Lite | 65.2 | 13.8 | [10.0, 18.0] | <0.001 | 0.647 |

汇总差距为 5.8 至 13.8 个百分点，5 个模型经校正后均显著，校正后 \(p\) 值为 0.003 或小于 0.001，95% 区间下限全部大于零。平均准确率为 64.0% 至 70.7%，排列一致性为 0.647 至 0.779，准确率与稳定性并未同步。Qwen3.5 Omni Plus 平均领先 Gemini 3.8 Flash 约 4 个百分点，但在首位差距扩大至 11.2 个百分点，说明绝对成绩与模型间比较都会随位置改变，无法用单一全局偏好概括。

#### 首位方向相反导致跨模型比较不稳定

下图展示 10 个任务平均后每个位置的准确率分布，横轴为准确率，纵轴为 5 个模型，圆圈为各位置准确率，菱形为均值，横线为最小最大跨度，标签标出 P1 至 P5 并合并并列。观察时先对比同一行内圆圈的分散程度，再对比不同模型首位圆圈相对于本行均值的位置，重点看 Qwen3.5 与 Gemini 3.8 在 P1 处方向是否相反。

[![原论文 Figure 1：Ten-task position accuracies (circles), means (diamonds), and minimum–maximum spans.](https://arxiv.org/html/2611.41267v1/model_position_profiles_refined.svg)](https://arxiv.org/html/2611.41267v1/model_position_profiles_refined.svg)

*论文图 1：十任务平均后各位置准确率分布，圆圈为位置准确率，菱形为均值，横线为最小最大跨度（原论文 Figure 1）。*

像素显示各行跨度均清晰可见，Gemini 3.5 Flash 与 Doubao Seed 2.0 Lite 的跨度最宽，与表中 11.2 与 13.8 个百分点的差距对应，Gemini 3.1 Pro 跨度最窄。关键差异在首位方向，Qwen3.5 Omni Plus 在 P1 处处于本行偏高一侧，而 Gemini 3.8 Flash 在 P1 处处于偏低一侧，与正文描述一致。这种方向相反意味着跨模型领先幅度随锚点变化，单位置抽样可能夸大或缩小真实差距，位置平衡平均因此是更稳妥的汇总方式。

### 重复波动与任务共享轮廓检验是否支持单一偏好解释

为检验上述跨度是否来自重复调用波动或特定干扰项排列，研究固定目标位置并对比两种不一致率。对象为 Gemini 3.8 Flash 与 Qwen3.5 Omni Plus 在时长与构音障碍上的表现，每种目标位置测试 5 种干扰项顺序，每种提示调用 2 次。重复为相同提示两次调用的不一致率，顺序为固定目标位置而改变干扰项顺序的不一致率，超额为后者减前者。下表给出按问题位置对内平均再跨位置平均后的结果。

| Model | Task | Repeat | Order | Excess |
| --- | --- | --- | --- | --- |
| Gemini 3.8 Flash | Duration | 16.2 | 17.8 | +1.5 |
| Gemini 3.8 Flash | Dysarthria | 12.7 | 20.0 | +7.3 |
| Qwen3.5 Omni Plus | Duration | 8.5 | 19.3 | +10.8 |
| Qwen3.5 Omni Plus | Dysarthria | 6.8 | 14.3 | +7.5 |

重复不一致率为 6.8–16.2%，顺序不一致率更高，超额为 1.5–10.8 个百分点，其中 Gemini 3.8 Flash 在时长上的超额最小，其 95% 区间包含零。对每个问题位置对平均 10 次回答后，8 个模型任务目标条件的位置轮廓仍显著，校正后 \(p\) 值最高为 0.0286。因此观测到的敏感性不能仅用重复波动或某一特定干扰项顺序解释，但由于相邻录音与前置时长仍在变化，结论保留为位置条件敏感性。

#### 跨任务共享轮廓的拒绝

任务层面是否共享同一位置轮廓需要单独检验，检验用问题加权偏离度量各任务中心化轮廓与共享轮廓的差异，单位为百分点，并在 2 个模型范围内做 Holm 校正。关键词任务平均准确率已达 98.0–100.0%，接近天花板，可能压缩位置差异，因此还报告了排除关键词后的结果。下表给出 10 个任务下的偏离度与校正后显著性。

| Model | RMS (pp) | 10 tasks pH |
| --- | --- | --- |
| Gemini 3.8 Flash | 6.5 | 0.00010 |
| Qwen3.5 Omni Plus | 5.8 | 0.00010 |

2 模型的偏离度分别为 6.5 与 5.8 个百分点，10 个任务下的校正后 \(p\) 值均为 0.00010，排除关键词后在更小任务集上依然显著。结果拒绝共享位置轮廓的假设，说明不同任务的位置偏好不能折叠为一条全局曲线。本节未使用人工听测与神经代理质量分数，全部为行为准确率比较，失效案例是关键词任务因天花板效应几乎看不到位置差异。

### 任务与目标标准如何塑造位置轮廓的形状与抵消

#### 热图揭示任务特异的偏离位置

下图为任务位置热图，左侧为 Gemini 3.8，右侧为 Qwen3.5，横轴为 P1 至 P5，纵轴为乐器、音高、时长、语速与信噪比等任务，数值为该位置准确率减任务均值，单位为百分点。蓝色表示低于均值，橙色表示高于均值，右侧色标从负向正过渡，零附近为浅色。观察时先找颜色最深的格子，再对比同一任务在 2 模型中的位置是否相同。

[![原论文 Figure 2：Accuracy at each position minus the task mean (pp). Blue is below the mean; orange is above.](https://arxiv.org/html/2611.41267v1/task_position_profiles.png)](https://arxiv.org/html/2611.41267v1/task_position_profiles.png)

*论文图 2：任务位置热图，数值为该位置准确率减任务均值，蓝色偏低橙色偏高（原论文 Figure 2）。*

像素显示深色格子集中在少数任务位置，而非整列一致偏离，说明不存在统一的首位或末位偏好。Gemini 3.8 在音高上平均为 77.6%，但在 P1 处仅为 44.0%，而 P2 至 P5 平均为 86.0%。Qwen 在语速上 P2 处为 42.0%，而 P1 与 P5 平均为 60.0%。音高上 Qwen 位置平衡领先为 14.8 个百分点，但在 P1 处扩大至 38.0 个百分点，其余位置仅为 9.0 个百分点，配对模型位置检验校正后 \(p\) 值为 0.0144，任务平均会掩盖位置特异弱点。

#### 定点数值对照表

为便于对照上述热图中颜色最深的两处偏离，下表整理音高与语速任务的定点准确率，单位均为 %，条件列标出 P1 与其余位置的划分。表中 5 个准确率数值均来自正文连续原句，模型简称与任务名称保留原文写法，位置符号保留 P1 至 P5 与 P2–P5 的原始形式。

| 任务 | 模型 | 条件 | 准确率 |
| --- | --- | --- | --- |
| pitch | Gemini 3.8 | 平均 | 77.6% |
| pitch | Gemini 3.8 | P1 | 44.0% |
| pitch | Gemini 3.8 | P2–P5 | 86.0% |
| speaking rate | Qwen | P2 | 42.0% |
| speaking rate | Qwen | P1 and P5 | 60.0% |

表中可见 Gemini 3.8 在音高上的 P1 低谷与 P2–P5 高位形成鲜明反差，Qwen 在语速上的 P2 低谷同样突出。这种定点弱点在任务平均中被稀释，但配对检验显示模型间领先幅度随位置剧烈变化。热图与定点表共同说明位置效应具有任务条件性，不能用单一首位或末位偏好解释。

#### 最长与最短目标的相反首位效应及规模退化

下图为时长任务按最长与最短目标拆分后的位置曲线，左为 Gemini 3.8，右为 Qwen3.5，横轴为目标位置，纵轴为准确率，蓝色为最长目标，橙色为最短目标，灰色虚线为汇合结果，须线为逐点 95% 配对自助区间。观察时先对比蓝线与橙线的相对高低，再看灰色汇合线是否位于两者之间，以及首位处两线方向是否相反。

[![原论文 Figure 3：Duration accuracy over five orders and two calls, with pointwise 95% bootstrap CIs.](https://arxiv.org/html/2611.41267v1/crossed_target_profiles.svg)](https://arxiv.org/html/2611.41267v1/crossed_target_profiles.svg)

*论文图 3：时长任务最长与最短目标及汇合后的位置准确率曲线，须线为逐点区间（原论文 Figure 3）。*

像素显示最长曲线整体高于最短曲线，但两者在首位附近走向相反，汇合曲线波动更小。Gemini 3.8 最长与最短差距分别为 24.4 与 18.1 个百分点，首位对比分别为 −12.3 与 +15.0 个百分点。Qwen3.5 差距分别为 15.9 与 21.9 个百分点，首位对比分别为 −10.2 与 +17.2 个百分点。汇合后差距降至 Gemini 3.8 的 10.8 个百分点与 Qwen3.5 的 7.3 个百分点，分别显著，说明方向相反的目标效应在聚合时会部分抵消。规模从 5 增至 32 候选时 20 个锚点全部下降，降幅为 8.6 至 37.5 个百分点，构音障碍上 Qwen3.5 首位退化远慢于其余锚点，而 Gemini 3.8 下降相对均匀，交互仅在前者显著。

### 条件性位置敏感性对评测与选型的启示

结论成立的前提是位置条件敏感性，而非剥离上下文的绝对位置因果。移动目标同时改变相邻录音与前置音频量，区间为逐点且未经校正，关键词任务因 98.0–100.0% 的天花板难以显示差异。顺序控制仅覆盖 2 个模型与 2 个任务，规模扩展仅覆盖时长与构音障碍及 Gemini 3.8 与 Qwen3.5，未验证音乐多轨、会议长上下文或流式分块等部署条件。评测也未包含人工听测，全部为选择准确率与一致性统计。

复现需要区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。依据本次收到的证据，未发现来源绑定且完成可用性验证的作者资源，不得视为已公开。能复述的执行前提是音频保留原始格式，温度为 0，至多 2,048 个输出标记，其余采用服务默认值，每题 5 个拉丁方排列，顺序控制每种提示调用 2 次，显著性采用 Cochran Q、自助区间与 19,999 次问题簇野自助抽样并在族内做 Holm 校正，无法解析计为错误，500 题等权重计分。

工程选型上应把位置作为必报维度，而非只报单次排列成绩。建议同时报告位置平衡准确率、位置差距、首位对比与排列一致性，并按最长与最短等目标标准拆分，避免相反效应在汇合时相互抵消。对候选较多的检索或排序流程，应在 5 至 32 的多个规模与首尾锚点上复测，因为绝对下降一致存在，但相对优势可能重塑。模型间比较应在平衡平均下进行，单锚点领先可能夸大差异。

本文无试听页与听感结论可对照，不虚构网址或听感。若需将结论用于实际多音频流程，应先在自身任务分布上重做平衡排列与干扰项重排，确认位置差距、目标拆分与规模曲线的具体形态，再决定提示顺序固定、多次排列投票或候选截断等策略，避免把排列带来的波动误读为模型能力差距。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、通道数与码率，仅说明音频保留原始格式，未重采样、裁剪或拼接，候选规模覆盖 5 至 32 个录音的序列输入。
- **训练与评测数据**：无模型训练阶段，纯评测工作，评测改编自 MUGEN 十个任务，每任务 50 题共 500 题，所有问题具备完整跨模型结果并等权重计分，扩展集从每任务 128 个金标准样本池重组嵌套候选。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，本研究无训练，评测调用 5 个在线模型服务，扩展实验使用支持 32 个录音的 Gemini 3.8 与 Qwen3.5，服务端硬件配置原文未披露。
- **核心超参数与配置**：推理使用温度 0 与至多 2,048 个输出标记，其余采用服务默认值，五候选标识为 ZK、QV、HN、BF 与 JM，每题 5 个拉丁方排列，顺序控制每种提示调用 2 次，检验采用 Holm 校正。
- **推理速度与部署开销**：原文未披露延迟、RTF、吞吐与显存开销，仅披露串行多音频输入方式为指令在前、每个标识在其录音之前，候选规模为 5、8、12、20 与 32，相对锚点共 5 个，无法解析计为错误。
- **开源产物与协议状态**：本次未发现来源绑定且完成可用性验证的作者资源，不得视为已公开，原文仅给出模型服务文档链接，未声明代码、权重、数据或可运行系统已开源。
- **附录与补充材料要点**：原文未披露附录编号与许可限制，正文已含重复调用与干扰项顺序控制及跨尺度交互检验，关键词任务接近天花板，部分条件下位置轮廓差异不显著。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.41267v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：标识随录音移动并固定正确答案标识，结合拉丁方均衡与独立随机源分离位置与标识效应。

- 核心优势：十任务500题五模型PG为5.8至13.8个百分点并经Holm校正均显著，附自助区间与排列一致性。

- 核心优势：以Cochran Q、按问题重采样自助区间、19999次wild自助与Holm校正构成严密统计检验链路。

- 主要短板：每任务仅50题致细分估计不确定性较大，规模扩展仅限时长与构音障碍两任务外推依据不足。

- 主要短板：全文未提及代码权重数据集链接且无可验证官方资源URL，核心产物无法核验复用。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
