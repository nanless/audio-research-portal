---
title: "ARIA: Audio-Driven Melody–Tone Relation Modeling for Cantonese Lyric Authoring"
date: 2026-12-03
draft: false
description: "针对真实创作常从演唱录音而非符号谱开始的粤语填词问题，ARIA 以可编辑 0243 为接口解耦 TRATE 音频到计划估计与 DRA-TCLG 计划到歌词生成，在音频侧以 2.37M 参数取得 0.644 精确匹配率与 0.347 编辑距离，在歌词侧提升声调兼容，但依赖已知字符时槽且第二阶段只实现而不修复错误计划。"
tags: ["数据集", "参数高效微调", "检索增强", "音乐生成", "音乐转录"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "演唱音频如何经由 0243 中间序列生成粤语歌词"
paper_digest_original_title: "ARIA: Audio-Driven Melody–Tone Relation Modeling for Cantonese Lyric Authoring"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.695"
paper_digest_workbench_source_sha256: "6a513f910315224b96a93229924a54bcd5ae889400ce62dc9d87ef71f3cceb10"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.695/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.695.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对真实创作常从演唱录音而非符号谱开始的粤语填词问题，ARIA 以可编辑 0243 为接口解耦 TRATE 音频到计划估计与 DRA-TCLG 计划到歌词生成，在音频侧以 2.37M 参数取得 0.644 精确匹配率与 0.347 编辑距离，在歌词侧提升声调兼容，但依赖已知字符时槽且第二阶段只实现而不修复错误计划。"
paper_digest_reader_sections: [{"heading":"哼唱小样与粤语声调约束之间缺失的音频前端","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段解耦与数据准备的总流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三流声学线索与行内关系如何恢复相对层级","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先学声调映射再引入词典候选的生成策略","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"音频到 0243 与跨输入机制比较的评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件消融与检索引入时机的权衡","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界假设、人力评测规模与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Shengyu Li"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Jinting Wang"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Li Liu"}]
paper_digest_abstract_sha256: "65bfbd2dc5d0947da1d083f9fd8ff86b2422a1316f63e0b817e931dfb425345e"
paper_digest_sidecars: {"citation.bib":{"sha256":"0bb42e3163811c5cc51b117237ed45fe0dbdfccd23705866eeccf5936673b819","url":"/audio-research-portal/client/papers/2026-12-03/conference-315448edba720ca2c520e95b/citation.bib"},"citation.json":{"sha256":"b808796e7571aedcab3c545832121e03d8a195ac89b30e08f8550aebad8f5500","url":"/audio-research-portal/client/papers/2026-12-03/conference-315448edba720ca2c520e95b/citation.json"},"citation.ris":{"sha256":"10ac22cd1a6132c4016b9ed3c0f17e2c859ebce3d7b079e641c95c2cbbd93727","url":"/audio-research-portal/client/papers/2026-12-03/conference-315448edba720ca2c520e95b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f0426c2d99959802fbe4d92486dd6d35da532b1b08621907544d58e288125bf","url":"/audio-research-portal/client/papers/2026-12-03/conference-315448edba720ca2c520e95b/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.695"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.695"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.695"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.695/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.695.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f2731b865a3f95f9ed0122c9c8596ec0963914dfd7a26027a65079660f79ac0e"
paper_digest_api_reader_plan_sha256: "ac3d5acbab7e2e25b8546b4e7002d18357e83a9bebaac75d134f9cee51f65a88"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06cb6369e95e0da0b4af820682fd3d1e3598ec6ee7a0237a0816c43f3ebf829c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3c79384ab0ce6b682b85a66e302399342d325c305055f4d2374aebfbf1021676"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e385626a5dd9eb51c15e21fba51a9c83188c5b42f26ea1e76aec1c6d91f3cfba"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "48fa59b42547f3a52b5dbe4616e86530f90334e3ed4a19b892bc1c7f93896995"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 演唱音频如何经由 0243 中间序列生成粤语歌词

> 英文题目：*ARIA: Audio-Driven Melody–Tone Relation Modeling for Cantonese Lyric Authoring*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.695`
> DOI：`10.18653/v1/2026.findings-emnlp.695`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.695/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.695.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Shengyu Li：The Hong Kong University of Science and Technology (Guangzhou)
- Jinting Wang：The Hong Kong University of Science and Technology (Guangzhou)
- Li Liu：The Hong Kong University of Science and Technology (Guangzhou)

## 📌 核心摘要

**问题与瓶颈：** 粤语歌词写作要求词汇声调层级与旋律走向兼容，现有旋律引导生成多假设输入为干净符号音符，难以直接用于以演唱录音或哼唱小样起步的真实创作流程。本文研究更窄的槽位对齐设定，输入为演唱音频片段加字符级 lyric-slot 边界，目标是恢复可指导选词的相对调式计划。难点在于 0243 并非绝对基频，而是行内相对高度与序关系，同一类别在不同旋律上下文可对应不同音高实现，伴奏、vibrato、滑音与时值差异使简单分位阈值失效。同时 0243 到歌词是一对多映射，同一调式可对应语义差异很大的多个候选，流畅性与调式兼容常相互牵制。

**核心思路与方法架构：** 与最接近的符号条件生成相比，实质增量在于把外部符号或人工调式替换为音频侧估计，并以可编辑的 0243 为统一中间接口，保留行级控制与词典检索能力。沿一条含 N 个字符槽的演唱片段追踪，TRATE 为每槽构建绝对、轮廓与相对三路声学证据，经门控融合按 token 可靠性加权，再由关系感知 Transformer 以中位对数基频差、百分位秩差、距离与符号等关系偏置建模行内序依赖，输出 1 至 4 级高度并经固定映射 g 得到 0243 码。DRA-TCLG 以冻结的 Qwen3.5-4B 加 LoRA 适配先学习无检索基映射，再引入按语料频率排序的 0243.hk 词典，以 2 至 4 字滑窗检索紧凑候选作为可选词汇先验完成流畅生成。

**关键实验与核心代价：** 在 Stage 1 音频到 0243 评测上，TRATE 以 0.644 的 TokAcc 高于最强可比基线 Qwen 3-Br. 的 0.565，Macro-F1 为 0.615 高于 0.537，Within ±1 为 0.885 高于 0.844，NED 从 0.398 变为 0.347。在 0243 到歌词生成上，DRA-TCLG-Two-Stage 以 0.9740 的 Harmony 和 0.9421 的 Consistency 高于同分布 ToneCraft-Qwen2-7B，而 One-Stage RAG 降至 0.6449 和 0.1579。完整音频到歌词管线在 500 个共享样本上对自预测计划达到 0.9786 的 Harmony 和 0.9528 的 Consistency，但该值是对各自输入计划计算，属于跨体制比较而非同输入比较。人工评价在 40 个样本上由 12 位粤语评分者完成，DRA-TCLG 在 5 个维度均取得描述性均值第一并获得 160 张有效偏好票，未声称统计显著性。主训练代价约为 TRATE 在 1 张 NVIDIA A800-SXM4-80GB GPU 上 2.8 小时，DRA-TCLG 在 1 张 NVIDIA H20 GPU 上 7 小时。

**适用边界与深读导览：** 结论成立前提是字符边界已知且评估限定于粤语，0243 清单、Jyutping 映射、声调与旋律规则及词典均为语言专用，迁移需替换控制与资源。系统不从无约束音频发现槽位，第二阶段一般实现而非修正错误计划，人评规模有限且未报告全量置信区间，原始录音因版权未发布，仅承诺发布非音频标注与预处理脚本。欲深究门控融合与关系偏置公式可查阅方法概述和架构，欲核对消融、边界扰动与跨语压力测试可查阅实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 哼唱小样与粤语声调约束之间缺失的音频前端

以往粤语歌词生成多假设旋律已经是干净的符号谱，模型只需完成符号到文本的受控生成。下图上半部分概括了这类旧流程的输入缺口，下半部分给出本文的替代思路。阅读时请先对比上下两路的输入形态与中间表示，特别注意下路为何需要显式 0243 控制序列作为可编辑接口。

[![原论文 Figure 1：Motivation of ARIA. Existing melody-aware lyric systems typically rely on symbolic melody or…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-1.png)

*论文图 1：旧流程缺失音频与新流程经 0243 接口连接演唱录音和歌词生成的动机对照（原论文 Figure 1）。*

上路用虚线框标出缺失的音频信号，输入框并列符号旋律与声调约束，经由歌词生成模块输出歌词。下路输入框并列演唱音频与字符级时间戳，先经第一阶段 TRATE 完成音频到 0243 的映射，得到绿色 0243 声调控制块，再经第二阶段 DRA-TCLG 完成 0243 到歌词的生成。箭头均为从左向右的单向流程，中间 0243 是上下游唯一的显式交接点。

要理解该接口，需先看粤语声调如何坍缩为 4 个演唱层级。下表列出 6 个声调类别的类别名、五度值区间、相对演唱层级与对应 0243 码，可作为后文声学建模与词典检索的共同依据。高层对应 3，中高层对应 4，中层对应 2，低层对应 0，这种合并保留序关系而舍弃绝对音高细节。

| Tone | Category | Chao | Singing tier | 0243 |
| --- | --- | --- | --- | --- |
| 1 | Yin level | 55/53 | high | 3 |
| 2 | Yin rising | 35/25 | high | 3 |
| 3 | Yin departing | 33 | mid-high | 4 |
| 4 | Yang level | 11/21 | low | 0 |
| 5 | Yang rising | 13/23 | mid-high | 4 |
| 6 | Yang departing | 22 | mid | 2 |

表中第一类阴平 55 / 53 与第二类阴上 35 / 25 同归高层 3，第三类阴去 33 与第五类阳上 13 / 23 同归中高层 4，第六类阳去 22 独占中层 2，第四类阳平 11 / 21 独占低层 0。原文指出第二、第四与第五类的起点写法虽有分歧，但层级序关系保持稳定。入声第七、第八与第九类在正文论述中分别并入第一、第三与第六类，因其差异主要在韵尾与时长而非音高层级。

该设定带来两个具体困难。其一，0243 表征的是行内相对关系而非绝对基频，同层在不同旋律上下文中可对应不同音高实现，颤音、滑音与伴奏进一步污染观测。其二，0243 到歌词是一对多映射，同一骨架可对应多组语义与流畅度不同的词。此外，当前系统不从无约束音频中发现时槽，时槽需由用户给定或外部对齐器提供，参考 0243 由对齐歌词的粤拼确定性导出，并非唯一的音频标注。

### 两阶段解耦与数据准备的总流程

数据准备的质量控制集中在字符对齐而非人工听辨 0243。下图展示从歌曲音频到字符对齐、抽样过滤，再到歌词加粤拼、0243 映射与最终 0243 的单向流程。阅读时请注意质量控制点在前半段，确定性推导在后半段，这种分工直接决定了标签噪声的主要来源。

[![原论文 Figure 4：Practical dataset pipeline used in ARIA.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-4.png)

*论文图 4：从歌曲音频到字符对齐过滤再到粤拼映射得到最终 0243 的数据准备流程（原论文 Figure 4）。*

图中左上歌曲音频框向右指向字符对齐框，再指向浅绿色的抽样与过滤框，随后箭头向下进入右下歌词加粤拼框，再向左经 0243 映射框到达左下最终 0243 框。6 个方框均为圆角矩形，箭头均为黑色单向。布局表明主要工作量在对齐抽查与异常剔除，而一旦对齐可靠，最终 0243 无需再做人工校验，直接由文本侧粤拼映射得到。

在该数据之上，ARIA 以 0243 为唯一显式接口解耦音频侧与文本侧。第一阶段 TRATE 以演唱音频与字符级时槽为输入，为每个字槽预测四档相对高度，再经固定映射得到 0243 码，推理时不可见歌词与粤拼。第二阶段 DRA-TCLG 以 0243 序列为条件生成粤语歌词行，字数与码长一一对应，并可借助词典候选做词汇引导。两阶段分别评测，也可串联为完整音频到歌词流程。

第一阶段含 102,723 个对齐歌词音频行样本，来自 3,424 个录音，按歌曲划分训练、验证与测试比例约为 0.8 / 0.1 / 0.1，以避免歌曲泄露。第二阶段含 171,541 个 0243 到歌词对，划分比例为 0.9 / 0.05 / 0.05，另有 141,566 个 2 至 4 字去重候选词。共享评测子集取两阶段测试集交集的 500 个样本，按归一化 0243 序列匹配，用于比较理想控制与完整流程的差异。

### 三流声学线索与行内关系如何恢复相对层级

TRATE 承担音频侧声调计划估计，输入为歌声音频与已知字符槽位边界 \(B = \{(s_i, e_i)\}\)，输出为整行四档相对高度标签，再经固定映射 \(g(1)=0\)、\(g(2)=2\)、\(g(3)=4\)、\(g(4)=3\) 得到 0243 码。该设计对应粤语创作中先听小样再定声调层级的习惯，槽位可由用户给定、已有标注得到或外部歌词对齐器估计，系统本身不从无约束音频中发现槽位。音频侧资源包含 102,723 条对齐歌词音频行样本，来自 3,424 个录音，按歌曲以约 0.8 / 0.1 / 0.1 划分为训练、验证与测试集。训练与评测时参考序列由对齐原词的粤拼确定性导出，推理时不接触歌词文本与粤拼，只依赖槽内声学证据与行内上下文。由于同一声调类别在不同旋律上下文中可对应不同音高实现，该参考序列表示已观察歌词的声调计划，而非唯一音频标注，目标是字符级创作计划而非帧级基频或符号音符序列。

#### 声学证据的 3 流划分

TRATE 不直接对绝对基频做阈值划分，而是为每个字符构建 3 组互补特征。绝对流汇总窗内对数基频的均值、中值、标准差、极值、分位数、起点终点差、斜率与曲率等字符级统计，以及时长与浊音证据，反映当前槽位的局部音高与可信度。轮廓流保留窗内 16 点重采样对数基频轨迹及其逐点浊音与填补标记，保留滑音与颤音等形状信息。相对流编码行内中值相对行中值与四分位距的差、行内百分位秩、前后音程、峰谷标志、归一化位置与相对时长，刻画行内排序与邻接关系。持续音、滑音与中值相近的邻字可能需要不同证据，分流保留后再融合可让局部音高、窗内形状与行内顺序互补，而非挤入单一混合统计。这种划分贴合 0243 的行内相对属性，局部声学、窗内形状与句内顺序各自提供互补证据。

#### 门控融合与关系建模的衔接

3 流先各自编码再做字符级门控融合，权重依当前字符的可靠性动态分配。融合表示在拼接投影的残差基础上加权求和，使模型在不同时长与浊音条件下切换证据来源。例如持续较长的字可更多依赖轮廓形状，短促字则更多依赖行内秩与局部统计，这种切换正是门控要实现的新增作用。融合序列送入 Transformer 编码器，并在注意力对数几率中加入成对旋律关系偏置，关系向量概括中值对数基频差、百分位秩差、词距、符号与相对位置，使自注意力同时看到内容相似与旋律走向。该偏置把声学关系投影后加入注意力计算，使行内相对结构直接参与上下文建模。顶层在此表示上同时兼顾相邻一至两个位置的短距排序，使行内序关系成为序列建模的显式约束。

#### 结构化预测与训练配置

顶层除主高度头外，还设轮廓族、音区与短距成对排序头，成对范围覆盖邻近一至两个位置，对间距为一至两个位置的词对预测低、等、高 3 种排序关系，由结构化声调路径导出高度分布并正则主预测。直接高度头与结构路径导出的分布之间另设一致性约束，使主预测不偏离声调结构。训练组合主高度交叉熵、辅助分类、高度一致性与移调一致性等加权项，仅主高度头使用标签平滑，移调一致性要求音高平移增强下预测保持稳定。优化采用 AdamW，线性预热后余弦衰减，并启用指数滑动平均。主结果为 3 个训练种子 13、42 与 3407 的算术平均，训练耗时约为单张 NVIDIA A800-SXM4-80 GB 上 2.8 小时。TRATE 自身参数量为 2.37M，推理时做确定性前向，输出整行 0243 序列供第二阶段使用，序列整体稳定直接影响下游控制信号可用性。

### 先学声调映射再引入词典候选的生成策略

DRA-TCLG 以冻结的 Qwen3.5-4B 为骨干，仅训练注意力投影层的 LoRA 适配器，秩为 16，缩放系数为 32，丢弃率为 0.05，精度为 bf16。第一阶段不做检索，提示中仅含指令与 0243 序列，目标是建立码长、节奏结构与粤语词汇实现的直接映射，损失只对目标歌词词元计算，指令与控制序列完全掩蔽。基座微调用 3 个轮次，学习率为 1 × 10-5，为第二阶段提供稳定初始化，训练耗时约为单张 NVIDIA H20 上 7 小时。文本侧使用 171,541 对蜚声 0243 到歌词对，按 0.9 / 0.05 / 0.05 划分，词典侧对全部两字至四字码型枚举去重得到 141,566 条候选。该安排使生成器先掌握声调到歌词的直接对应，再引入外部词汇证据，避免早期被候选分散注意力。

#### 两阶段解耦的训练安排

这种解耦避免早期优化被含噪候选带偏。第二阶段从第一阶段模型出发，以 5 × 10-6 学习率微调 2 个轮次，骨干保持冻结，检索上下文在训练与推理中均作为提示出现，但损失仍只对目标歌词词元计算。先学映射再加词汇先验的分工，使检索只做词汇细化而不负责从零学声调对应，这正是两阶段搭配的原因。第一阶段提示只要求由 0243 生成粤语歌词且仅输出一行，第二阶段提示额外列出按码分组的候选并要求优先选用与码型及语义自然契合者，不合流畅则可忽略。这种提示密度优先的取舍可控制噪声，让高频且分布一致的词汇先验进入提示。解耦后检索作为可选创作语境，而非硬性解码约束，语言模型可舍弃与语义不合的候选。

#### 频率感知检索的构造与使用

第二阶段构建频率感知的 0243 到词语词典，按蜚声训练歌词中的出现频次对每条码的候选排序。对输入 0243 按空格分段后，用长度为二至四的滑动窗口枚举子码，优先保留两字与三字码，每段至多保留一个四字码并丢弃单字码，每码取前 4 个候选，每段至多 4 码，每样本至多 16 个候选并去重。单字候选多为高频功能词，易引入噪声，故默认舍去。检索上下文按码与候选词对序列化为提示，训练与推理均使用，保持码段与候选词的显式对应，使语言模型能按局部码型取用词汇证据。该模块追求提示密度而非最大召回，以紧凑的高频词汇锚点辅助生成，保留流畅选择的自由度。

#### 稀疏先验与写作流程的对应

训练集上约 37.7% 目标歌词逐字含有至少 1 个检索候选，表明检索是稀疏词汇先验而非答案库。输入 2433334 时模型使用了 2 个候选仍精确匹配计划，输入 22342433 时未使用任何候选同样精确匹配，2 例均精确遵循输入计划，说明候选是否命中参考词不决定声调服从。该设计与真实写作流程一致，模型先学会行长与码型如何约束整行，再在语义合适时借用高频声调兼容词。若候选与语境不合，语言模型可忽略它们，从而在声调兼容与词汇多样性之间取得平衡，也让检索起到扩展词汇搜索空间而非覆盖声调计划的作用。两阶段分工因此兼顾声调服从与表达多样，使声调计划保持可读可改，词汇搜索保持受控开放。

### 音频到 0243 与跨输入机制比较的评测

评测分理想控制与完整流程两种机制，需先讲清公平性前提。音频到 0243 在行级样本上报告精确匹配率、宏平均 F1、相差一层内的容忍率与归一化编辑距离，TRATE 取 3 个种子平均。0243 到歌词系统均接收由原歌词导出的参考 0243，而完整流程接收演唱音频与字符时间戳并自行预测计划，因此跨机制比较并非同输入比较。下表先聚焦音频侧四指标，方向为前三者越高越好，编辑距离越低越好。

| Model | Acc ↑ | F1 ↑ | ±1 ↑ | NED ↓ |
| --- | --- | --- | --- | --- |
| Rule RQ | 0.373 | 0.360 | 0.749 | 0.583 |
| Rule AQ | 0.370 | 0.357 | 0.747 | 0.585 |
| Qwen Rel. | 0.501 | 0.471 | 0.835 | 0.460 |
| Qwen 3-Br. | 0.565 | 0.537 | 0.844 | 0.398 |
| TRATE | 0.644 | 0.615 | 0.885 | 0.347 |

表中规则基线仅约 0.37 精确匹配率与 0.36 宏平均 F1，说明粗糙四分位划分难以处理演唱粤语。Qwen 相对特征基线达 0.501 精确匹配率与 0.460 编辑距离，全 3 流 Qwen 进一步升至 0.565 与 0.398，而 TRATE 以 0.644 、 0.615 、 0.885 与 0.347 在四列全面领先。原文完整 Table 1（本精简表未列出）中的参数列显示 Qwen 基线为 4.57B 骨干加 32.46M 可训练参数，TRATE 仅 2.37M，表明专用编码器以更小规模实现更稳定的整行控制。

在歌词侧，原文完整 Table 2（本精简表未列出）给出 DRA-TCLG 的和谐度为 0.9740，一致性为 0.9421，ToneCraft-Qwen2-7B 为 0.9684 和 0.9347，SmBART 与 SongNet 的对齐分数明显更低。共享 500 个样本的子集比较中，原文完整 Table 3（本精简表未列出）显示完整流程的和谐度为 0.9786，一致性为 0.9528。但这些对齐分均相对于各自输入的控制序列计算，不直接度量与原歌词导出参考的一致程度，因此不能视为同输入下的优胜证明。

误差分析进一步区分了计划实现与计划恢复。配对生成干预显示，将参考计划换为第一阶段预测计划后，最终与参考的和谐度从 0.9742 降至 0.8482，降幅为 0.1260，两次生成输出 0243 完全一致的比例仅 15.2%，且第一阶段编辑距离与最终输出编辑距离的斯皮尔曼相关系数为 0.8520。相邻层错误的和谐度仍有 0.8404 与 0.7810，非相邻错误则跌至 0.7568 与 0.5592，而最终与预测计划的和谐度保持在 0.9716 至 0.9738，表明第二阶段多为实现而非修复。

### 组件消融与检索引入时机的权衡

为判断 3 流表示、结构化关系与门控融合各自的贡献，可先看逐步叠加的性能曲线。下图横轴为从仅相对特征到完整模型的 4 个阶段，纵轴为分数与误差，4 条折线分别对应精确匹配率、宏平均 F1、容忍率与编辑距离，阅读时注意误差线向下为优而其余向上为优。

[![原论文 Figure 3：TRATE ablation. The progression isolates richer token features, structured relation-aware…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a0d625cd3b82/figure-3.png)

*论文图 3：逐步叠加三分支输入结构化关系与门控融合的音频到 0243 消融曲线（原论文 Figure 3）。*

像素显示 4 条线均随阶段单调改善。精确匹配率从 0.522 经 0.592 与 0.629 升至 0.644，宏平均 F1 从 0.464 经 0.556 与 0.599 升至 0.615，容忍率从 0.849 经 0.874 与 0.883 升至 0.885，编辑距离从 0.452 经 0.393 与 0.361 降至 0.347。其中 3 分支引入带来最大单步增益，精确匹配率提升 0.070，编辑距离降低 0.059，结构化关系与门控融合则分别带来进一步的精确与序列级改善。

另一组消融检验检索应在何时引入。下表对比基座模型、单阶段检索增强与两阶段检索增强在对齐与多样性上的表现，行按和谐度、一致性、平均相似度等展开，阅读时注意对齐列越高越好而相似度列越低越好。单阶段将候选与映射学习混在一起，两阶段先学映射再做词汇细化。

| Metric | Base | Method One-Stage | Two-Stage |
| --- | --- | --- | --- |
| Alignment |  |  |  |
| Harmony | 0.9104 | 0.6449 | 0.9740 |
| Consistency | 0.7619 | 0.1579 | 0.9421 |
| Diversity |  |  |  |
| Avg Sim | 0.5269 | 0.4912 | 0.5053 |
| Min Sim | 0.0731 | 0.0257 | 0.0193 |
| MaD1 | 0.9494 | 0.9548 | 0.9544 |
| MaD2 | 0.9888 | 0.9944 | 0.9944 |
| MiD1 | 0.0130 | 0.0193 | 0.0190 |
| MiD2 | 0.1368 | 0.2670 | 0.2967 |

基座模型的和谐度为 0.9104，一致性为 0.7619，单阶段检索增强反而跌至 0.6449 与 0.1579，尽管部分多样性分数上升，但对齐崩塌对粤语写作不可接受。两阶段检索增强回升至 0.9740 与 0.9421，同时保持有竞争力的多样性，平均相似度为 0.5053，最小相似度为 0.0193。对比表明原始候选是有用的词汇先验，但只能作为稳定映射后的可选细化，而非早期监督信号。

两组消融互补：音频侧改善序列接口的稳定性，文本侧证明词汇先验的引入时机决定成败。另一组负向证据是单阶段检索在多样性上看似更好，却以牺牲声调兼容为代价，说明仅看多样性会误判质量。普通话到粤语的跨版本压力测试对应原文完整 Table 16（本精简表未列出），Qwen 相对特征基线在精确匹配率与编辑距离上仍占优，TRATE 仅在容忍率上保持领先，提示跨语言泛化仍是短板。

### 边界假设、人力评测规模与复现核对

由于系统假设字符级时槽已知，有必要量化边界误差的敏感度。下表固定种子 3407 的最优指数滑动平均检查点，干净条件经同一特征重算流程单次评测，非零扰动对起止时间在正负范围内均匀采样并重算特征，每档取 3 个扰动种子的平均。阅读时注意干净值与主表 3 种子平均不可直接等同，原表中噪声标签分两行显示，数值行旁的 ms 与空行中的正负值合并即为对应扰动量级。

| Noise | Acc ↑ | F1 ↑ | ±1 ↑ | NED ↓ |
| --- | --- | --- | --- | --- |
| Clean | 0.6459 | 0.6173 | 0.8840 | 0.3462 |
| ms | 0.6447 | 0.6167 | 0.8853 | 0.3465 |
| ±25 |  |  |  |  |
| ms | 0.6391 | 0.6102 | 0.8837 | 0.3515 |
| ±50 |  |  |  |  |
| ms | 0.6178 | 0.5871 | 0.8773 | 0.3704 |
| ±100 |  |  |  |  |

干净条件下精确匹配率为 0.6459，宏平均 F1 为 0.6173，容忍率为 0.8840，编辑距离为 0.3462。正负 25 ms 扰动下四项几乎不变，精确匹配率仅降至 0.6447。正负 50 ms 时精确匹配率与宏平均 F1 分别下降 0.0068 与 0.0071，容忍率仅变化 0.0003。正负 100 ms 时下降扩大至 0.0281 与 0.0302，但容忍率仍有 0.8773，表明多数残余误差仍落在相邻层级，边界质量有益但模型具中等稳健性。

除边界外，结论仍有多重前提。参考 0243 由对齐歌词粤拼确定性导出，代表已观测歌词的声调计划而非唯一的音频标注。0243 码表、粤拼映射与词典资源均为粤语专用，跨语言需重做控制与资源。人力评测在 40 个非重叠样本上由 12 名粤语背景志愿者完成，共 9,600 个人维度评分与 413 张有效偏好票，其中 DRA-TCLG 获得 160 票为最多，另有 56 张不确定与 11 张空白被排除，DRA-TCLG 均值领先但原文仅做描述性报告，未声称统计显著性，也未报告置信区间与完整种子方差。

复现方面，原文称释放非音频标注含来源标识切分边界粤拼与音高元数据及处理脚本，但受版权限制不分发原始录音，原文未披露可验证的公开链接。训练耗时已披露，推理延迟、吞吐与显存原文未披露。工程上，若已有可靠字符对齐且需可编辑的声调计划，该两阶段分解值得考虑。若时槽未知或目标语言非粤语，则需先解决对齐与控制重设计，而非直接套用现有词典与映射。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧率步长原文未披露；字符时长均值约 0.43 秒中值为 0.34 秒；行时长与行长分布见正文；前瞻延迟与 RTF 原文未披露。
- **训练与评测数据**：第一阶段含 102,723 个对齐歌词音频行样本来自 3,424 个录音，按歌曲划分约 0.8 / 0.1 / 0.1；第二阶段含 171,541 个 0243 到歌词对划分约 0.9 / 0.05 / 0.05；另有 141,566 个 2 至 4 字去重候选与 500 个共享评测样本。
- **算力与训练耗时**：TRATE 主训练约 2.8 小时使用单张 NVIDIA A800-SXM4-80 GB；DRA-TCLG 约 7 小时使用单张 NVIDIA H20；以上不含基线训练消融评测与推理开销。
- **核心超参数与配置**：TRATE 使用 AdamW 线性预热加余弦衰减，仅主高度头用标签平滑并启用指数滑动平均，取种子 13 、 42 与 3407 平均；DRA 冻结 Qwen3.5-4B 骨干，LoRA 秩 16 缩放 32 丢弃 0.05 精度 bf16，基座 3 轮学习率 1 × 10−5，检索适应 2 轮学习率 5 × 10−6。
- **推理速度与部署开销**：RTF 延迟吞吐与显存原文未披露；TRATE 参数量 2.37M，对比 Qwen 基线为 4.57B 骨干加 32.46M 可训练参数；TRATE 为确定性前向，DRA 为随机解码生成。
- **开源产物与协议状态**：原文未披露可验证的公开代码与权重链接，仅说明释放非音频标注含来源标识切分边界粤拼与音高元数据及处理脚本，受版权限制不分发原始录音。
- **附录与补充材料要点**：附录系统说明粤语声调与 0243 方法来源、标签确定性推导、对齐抽查与过滤、三流特征清单、检索枚举与提示格式、普通话到粤语压力测试、边界扰动协议与人力评测细节及失效案例。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.695`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.695/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.695.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.695`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TRATE以2.37M轻量编码器取得TokAcc 0.644超越4.57B级Qwen 3-Br.的0.565且NED降至0.347。

- 核心优势：DRA-TCLG两阶段检索达到Harmony 0.9740并保留One-Stage退化至0.6449的负结果对照。

- 核心优势：按歌曲切分避免泄漏并明确跨体制比较口径，关系偏置与门控融合设计自洽可验证。

- 主要短板：人评仅40样本12人盲评且仅报告描述性均值，未声称统计显著性亦未报告全量置信区间。

- 主要短板：系统依赖已知字符级边界且不从无约束音频发现槽位，第二阶段一般实现而不修正错误计划。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
