---
title: "CS-YODAS: A Mined Dataset of In-the-Wild Code-Switched Speech"
date: 2026-11-28
draft: false
description: "针对大规模单语语料容不下自然语码切换的问题，作者用两阶段人机协同流程从约 166,000 小时中筛出 313 小时、覆盖 7 种矩阵语言的 CS-YODAS ，使挖掘精度从 18.0% 升至 70.0% ，并让法语切换标识从 0% 升至 51.1% ，代价是约三成残留噪声与有限语言覆盖。"
tags: ["数据集", "数据集构建", "代码转换", "语音", "语言识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从野外视频中挖掘自然语码切换语音"
paper_digest_original_title: "CS-YODAS: A Mined Dataset of In-the-Wild Code-Switched Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.456"
paper_digest_workbench_source_sha256: "7b1cbcffe18b02f60f2d3016e5a66056a45997a5287dbb494e4e3de9006d530b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.456/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.456.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语言识别"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对大规模单语语料容不下自然语码切换的问题，作者用两阶段人机协同流程从约 166,000 小时中筛出 313 小时、覆盖 7 种矩阵语言的 CS-YODAS ，使挖掘精度从 18.0% 升至 70.0% ，并让法语切换标识从 0% 升至 51.1% ，代价是约三成残留噪声与有限语言覆盖。"
paper_digest_reader_sections: [{"heading":"单语标签流程为何容不下自然语码切换","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 166,000 小时到 313 小时的两阶段挖掘流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"人机协同验证如何把误报率压下来","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"上下文切块与产出率揭示的野外分布","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"词性与领域对比为何指向合成文本的不自然","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"自然切换数据如何让语言标识从零开始泛化","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"精度 70.0% 与 7 种语言之外的使用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Brian Yan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qingzheng Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Matthew Wiesner"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Anuj Diwan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Olga Iakovenko"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Alex Polok"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Injy Hamed"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shuichiro Shimizu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Iris Emerman"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Thomas Hain"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"David R. Mortensen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Peter Viechnicki"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shinji Watanabe"}]
paper_digest_abstract_sha256: "9b9f2751552727972f08ef50ceb6ecac8f6686235a98564e3988d172e92e2f4c"
paper_digest_sidecars: {"citation.bib":{"sha256":"c7d0392cbac37b7601cfb1777ed6b175fbdd7749f2e90836165e722e81cb9dd3","url":"/audio-research-portal/client/papers/2026-11-28/conference-260dbbf674a6b17e48db09f8/citation.bib"},"citation.json":{"sha256":"994a417428cbdc6ead7dd0bd23f929103fd4d637852946256ad64fb82fb6af39","url":"/audio-research-portal/client/papers/2026-11-28/conference-260dbbf674a6b17e48db09f8/citation.json"},"citation.ris":{"sha256":"e4be388fb47e130e44003f15466ed66bddf25aa554e844a9aa5b4279550002ce","url":"/audio-research-portal/client/papers/2026-11-28/conference-260dbbf674a6b17e48db09f8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2c42488b325879ed650a9c5e2a22489da1be83d4755c187d5e81616ada31c846","url":"/audio-research-portal/client/papers/2026-11-28/conference-260dbbf674a6b17e48db09f8/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.456"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.456"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.456"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.456/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.456.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "977ff4ead58b585c7014012638d54a28e079e72f7bc4524cf62feef0baf2bb9c"
paper_digest_api_reader_plan_sha256: "0d8c6e5796ca2d1a4edf0009f62a7e675d3104fda84c79b86ef40d129720716f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e664da49d55b9825e3293302cc2d9e2d37e78f5b5b8bf6f7688511fdbeb358a3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "266bc5cb0ba41cf2daf606abf3787d9519c18aa696ad42bc9cd704f1edee6b91"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4b2a702178a4bfedd3f44565734e061160dd584440233667b277fc9efd87eb6a"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b603d1cc5bfc87bdafe61aea7336cfba36cc780255e22a8ee6fb267679d8e0c6"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.code-switching","label":"代码转换"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.language-identification","label":"语言识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从野外视频中挖掘自然语码切换语音

> 英文题目：*CS-YODAS: A Mined Dataset of In-the-Wild Code-Switched Speech*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.456`
> DOI：`10.18653/v1/2026.lrec-1.456`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.456/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.456.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.1/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Brian Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Qingzheng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Matthew Wiesner：机构信息未能从会议 PDF 纯文本可靠映射
- Anuj Diwan：机构信息未能从会议 PDF 纯文本可靠映射
- Olga Iakovenko：机构信息未能从会议 PDF 纯文本可靠映射
- Alex Polok：机构信息未能从会议 PDF 纯文本可靠映射
- Injy Hamed：机构信息未能从会议 PDF 纯文本可靠映射
- Shuichiro Shimizu：机构信息未能从会议 PDF 纯文本可靠映射
- Iris Emerman：机构信息未能从会议 PDF 纯文本可靠映射
- Thomas Hain：机构信息未能从会议 PDF 纯文本可靠映射
- David R. Mortensen：机构信息未能从会议 PDF 纯文本可靠映射
- Peter Viechnicki：机构信息未能从会议 PDF 纯文本可靠映射
- Shinji Watanabe：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现有大规模多语言语音资源多按单句单语言组织，挖掘流程倾向剔除混合语言内容，导致语码转换即单话语或单会话内语言交替在训练语料中系统性缺席。本文处理对象是从 YouTube 挖掘的野外自发语码转换语音，输入为带自动转写的语音片段，期望输出为经校验的句内转换目标片段及其上下文音频。已有语码转换语料多规模小、领域窄或依赖诱发朗读，合成方法难以复现真实对话的韵律与社会语言学特征，而现成语言识别工具在噪声转写、专有名词与同源词干扰下误报率高，难以直接在网页规模语料中高精度发现真实转换。

**核心思路与方法架构：** 与直接用词级语言识别筛选候选的做法相比，本文增量在于以多语言大语言模型做文本初筛，再用同矩阵语言人工反馈做上下文示例来校准大语言模型复判，仅保留通过 5 问过滤的片段。单条样本沿链路流动时，先将 YODAS 的一行转写送入 Qwen3-14B 模型，模型输出主语言即矩阵语言与全部出现语言，若检出 2 种及以上语言则进入候选集 mine_iter0，再对候选转写复用人工标注的 100 条同矩阵语言示例做上下文学习复答 5 问，仅当 Q1 至 Q4 为 Yes 且 Q5 为 No 时保留为 mine_iter1，随后向目标片段两侧各扩展 15 秒并合并 30 秒内相邻目标，得到上下文块。初筛用 3 条示例，复判用 100 条同语言示例，原文称前者意在保证吞吐，后者意在保证精度，该分工直接针对转写错误、专有名词与同源词三类干扰。

**关键实验与核心代价：** 在人工校验的 700 条 mine_iter0 候选上精度为 18.0%，经人工参与验证后 120 条 mine_iter1 的精度为 70.0%，高于前者，召回率为 49.1%。上下文音频共 312.7 小时，约 313 小时，其中句内转换片段为 37.3 小时，占比为 11.9%。口语语言识别基线在 FLEURS 测试上，w/o CS-YODAS 配置准确率为 97.4%，w/ CS-YODAS 配置准确率为 96.3%，略低于前者，而在 CS-FLEURS READ 的 fra-eng 子集上从 0% 变为 51.1%，高于前者，在 hin-eng 子集上表内为从 0% 变为 19.3%，高于前者，cmn-eng 子集从 0% 变为 0.3%。主要代价是召回率不足一半，且自然转换训练数据少于约 5 小时时对应识别准确率仍为 0，需要跨过该时长门槛才开始上升。正文一处将 hin-eng 写为 19.9%，与表内 19.3% 存在字面出入，原文未解释。

**适用边界与深读导览：** 结论成立依赖于转写基本正确、矩阵语言限定在阿拉伯语、汉语普通话、捷克语、法语、印地语、日语与俄语 7 种且嵌入语言以英语为主占 85.6% 的分布，不覆盖低精度语种与正式机构域中的稀疏转换。论文明确承认来源偏向公开播客式内容、未逐条人工核验及双语标注者瓶颈，深究两阶段提示词、按语种拆分的混淆矩阵与按领域计算的转换似然比可查阅下文方法概述和架构、实验结果与局限与问题对应段落。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/byan/cs-yodas> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单语标签流程为何容不下自然语码切换

语码切换指说话人在同一话语或同一段对话中交替使用两种语言，论文区分占主导的矩阵语言与嵌入其中的嵌入语言。例如以中文为矩阵语言时夹入英语单词，以法语为矩阵语言时夹入阿拉伯语，都属于研究对象。这种交替在多语社区日常交流中十分常见，却在大规模语音语料中长期缺席。理解该现象需要同时处理声学变化与语言角色转换，而非简单给出整句单一标签。

当前主流多语语音模型如 Whisper 、 MMS 与 OWSM 虽覆盖数百种语言，训练流程仍按单语假设组织。每条语音只配一个语言标签，挖掘流程主动剔除混合内容，口语语言标识也默认整句单语。这种设计在筛选训练数据与路由语言相关模块时很高效，却把真实存在的混合话语推到数据之外。下游识别与标识在遇到切换时缺乏依据，单语偏置直接限制了处理质量。

已有语码切换资源多为小规模、特定领域或诱发录制，例如东南亚英汉语料、肥皂剧语音或印度多语挑战集，难以反映自发的韵律与社会语言学细节。合成方案通过拼接单语片段或用语音合成生成切换文本，虽能扩大规模，却难以复现何时切换与为何切换的自然动机。论文指出这类合成在功能词分布与话语标记上与自然语料存在系统偏差。

为此作者提出 CS-YODAS ，从知识共享许可的 YouTube 多语数据中挖掘野外自然切换语音，最终得到 313 小时、覆盖 7 种矩阵语言的转写语音。工作包含可扩展的人机协同挖掘流程、对切换分布与模式的实证刻画，以及面向语码切换感知的语言标识基线。作者希望该数据能作为合成语音自然度的对照，也能直接用于训练更稳健的标识模型。

### 从 166,000 小时到 313 小时的两阶段挖掘流程

CS-YODAS 来源于 YODAS 语料经 OWSM v4 项目清洗后的版本，总量约 166,000 小时，覆盖 75 种语言，每段语音配有自动转写。原库按单一语言标签组织，但抽查发现其中混有切换现象。由于源数据来自公开 YouTube 内容，作者说明 CS-YODAS 依此沿用知识共享许可。挖掘目标是从海量单语标签数据中找出真正包含句内切换的少数片段，而非重新采集语音。

第一阶段为基于文本的语言标识。教学例子如下，一条转写为这些地区人口稀少并夹入 often 与 also ，模型需逐词核查并输出全部语言。系统向多语言大语言模型一次输入一条转写，仅配 3 个上下文示例以保证吞吐，令其输出主导语言与全部语言列表。若检出两种以上语言，该片段即保留为候选 mine_iter0 。该方式能捕捉音译与嵌入短语，但也易受转写错误干扰。

下图概括了从原始库到候选集再到终集的完整走向，建议先看左侧 3 个圆柱表示的数据沉淀，再看右侧两个矩形表示的模型筛选，最后顺着箭头理解两轮迭代关系。该图是理解全文方法分支与汇合位置的关键，阅读时可对照正文两阶段描述，确认每一箭头对应的筛选操作与数据集合名称。

[![原论文 Figure 1：Data mining pipeline: we use human feedback on 700 mine_iter0 utterances as in-context examples…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-1.png)

*论文图 1：两阶段挖掘流程：原始语料经文本标识得候选，再经人机协同验证得终集（原论文 Figure 1）。*

图中左侧自上而下为深蓝 YODAS 、中蓝 mine_iter0 与浅蓝 mine_iter1 3 个圆柱，颜色由深变浅表示数据量逐轮收缩。右侧上下各有一个矩形，上为基于文本的语言标识，下为人机协同验证。两组斜线箭头分别表示 YODAS 经首轮筛选得到候选，候选经第二轮验证得到终集，整体为单向过滤而无回路。圆柱与矩形的大小差异仅为示意，不代表真实数据比例。

第二阶段为人机协同验证。对阿拉伯语、普通话、捷克语、法语、印地语、日语与俄语 7 种矩阵语言，每种抽 100 条候选共 700 条请人工回答 5 个问题，涵盖转写是否正确、是否含第一语言、第一语言是否为矩阵语言、是否含第二语言，以及第二语言是否全为专有名词。每种语言的 100 条人工反馈作为同语种上下文示例，指导模型对全部候选作答，仅当第一至第四题为是且第五题为否时保留。目标片段多短于 5 秒，向前后各扩展 15 秒并在 30 秒内合并，总计 312.7 小时，其中句内切换 37.3 小时。

### 人机协同验证如何把误报率压下来

野外转写的最大困难是干扰项太多，文本语言标识常把非切换误判为切换。作者总结 3 类高频干扰，转写错误会把识别错误的日语音节切成英文碎片，专有名词如韩语人名地名在字形上易被当作英文，法语同源词因与英语拼写相同也会触发误报。这些干扰在含噪声的自动转写中反复出现，是首轮候选精度偏低的直接原因。

文本语言标识误报多源于 3 类干扰，下表列出每类的原文示例。阅读时可先看左侧类型名称，再看右侧示例字形，思考为何自动转写与借词会被模型当作英语，从而理解首轮候选精度偏低的来源。这些示例来自原文总结的高频情况，覆盖转写错误、专有名词与同源词。

| Types | Examples |
| --- | --- |
| Transcript Errors | paramことないんですけど |
| Proper Nouns | ᄋ ᅥᄅ ᅧᄋ ᆫᄋ ᅮ ᅧ ᆼᄋ ᅥᄅ ᆯᄎ ᅳ ᅡ ᆷᄎ ᅵ ᆫᄋ ᆷᄆ ᅥ ᅡᄉ ᅢ ᆼ |
| Cognates | moment là pour la phase 2 |

表中转写错误示例包含日语片段与韩语字块，同源词示例为 moment là pour la phase 2 与 seulement deux 。原文用红色标出触发误判的词形，本精简表保留文字内容而未复现颜色。为压制这类误报，作者设计 5 个是非问题，要求转写正确、两种语言真实出现、矩阵语言判断成立，且嵌入语言不全是专有名词。

人工反馈经上下文示例学习指导模型对全部候选作答，过滤条件为前四题答是且第五题答否。下表对比首轮候选与终集经人工核验的精度与评估条数，可直观看到第二轮的提纯效果，也为后文按语言拆分精度与召回率提供总量背景。阅读时先看评估条数，再看精度一列的跃升幅度。

| Set | Samples Evaluated | Precision |
| --- | --- | --- |
| mine_iter0 | 700 | 18.0% |
| mine_iter1 | 120 | 70.0% |

首轮 700 条候选仅 18.0% 为真切换，终集 120 条达 70.0% ，精度提升近 4 倍。分语言看印地语 82.9% 、普通话 76.9% 与阿拉伯语 55.2% 相对可靠，日语 40.0% 与俄语召回率仅 6.7% 则明显偏弱。作者指出日俄假阴性中多为嵌入语言仅含专有名词的样本，反映标注者对过滤标准存在分歧，方法重精度而轻召回。

### 上下文切块与产出率揭示的野外分布

为研究切换在何时何地发生，作者保留上下文语块而非孤立短句。目标片段多短于 5 秒，向左右各扩展 15 秒构成语块，若多个目标在 30 秒内相邻则合并为连续块。这种构造使总时长达 312.7 小时，其中句内切换 37.3 小时，占比 11.9% 。法语因基数大贡献 28.5 小时切换与 273.7 小时总量，印地语切换率高达 29.7% ，阿拉伯语达 21.4% 。

为保留切换发生的语境，作者将短目标扩展为上下文语块并合并近邻。下表按矩阵语言列出切换时长、语块总量与切换占比，阅读时可先看总量最大的法语，再看占比最高的印地语与阿拉伯语，以理解贡献与密度的差异。总量与占比共同决定后续训练可用时长，是评估数据价值的基础。

| Lang | CS Duration | Total Duration | CS Rate (%) |
| --- | --- | --- | --- |
| ara | 0.6 | 2.8 | 21.4 |
| ces | 0.0 | 0.3 | 13.7 |
| cmn | 0.5 | 4.1 | 12.1 |
| fra | 28.5 | 273.7 | 10.4 |
| hin | 6.3 | 21.2 | 29.7 |
| jpn | 0.3 | 2.0 | 15.0 |
| rus | 1.1 | 8.9 | 12.4 |
| all | 37.3 | 312.7 | 11.9 |

表中切换占比等于切换时长除以总量，全部语言平均 11.9% 。法语总量最大但占比仅 10.4% ，印地语与阿拉伯语占比显著更高，捷克语总量仅 0.3 小时而切换占比仍有 13.7% ，说明小语种样本虽少仍具研究价值。该统计基于约 70.0% 精度的数据，残留噪声不可忽视，引用时应留有余量。

下图展示各矩阵语言的挖掘产出率，即判为切换的片段数占源片段总数的比例。阅读时先看纵轴产出率 0% 至 8% 与横轴 7 种语言排列，再比较印地语高柱与其余低柱的落差，思考为何该指标只能作为真实切换率的下界。该视角有助于理解不同语言在源库中的可挖掘密度。

[![原论文 Figure 2：Yield (%) of segments identified as code-switched out of the total number of segments across…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-2.png)

*论文图 2：各矩阵语言挖掘产出率对比：印地语最高，俄语与日语最低（原论文 Figure 2）。*

像素中纵轴为产出率，范围 0% 至 8% ，横轴自左至右为阿拉伯语、捷克语、普通话、法语、印地语、日语与俄语。印地语柱高达 6.87% ，阿拉伯语 1.64% ，法语 0.66% ，普通话 0.52% ，其余三者均低于 0.05% ，其中俄语仅 0.01% 。作者强调该产出率重精度而轻召回，只能作为野外真实切换率的下界估计，实际比例应更高。

### 词性与领域对比为何指向合成文本的不自然

嵌入语言分布高度偏向英语，总体 85.6% 的样本以英语为嵌入语言。分语言看阿拉伯语非英语嵌入占 27.6% ，其中埃及阿拉伯语最多，法语非英语占 14.6% ，其中阿拉伯语最多，日语 5.9% 、俄语 5.7% 、印地语 3.5% 、普通话 0.4% ，捷克语为 0% 。阿拉伯语与法语的多源切换反映北非与欧洲多语接触的现实，而其余矩阵语言几乎完全与英语切换。

下表对比 CS-YODAS 与 CS-FLEURS 的规模、领域与语音类型。阅读时先看总时长相近而矩阵语言数差异显著，再看领域与语音类型一列，体会自然自发语音与维基百科朗读或合成语音在定位上的根本差异。该差异是后文词性对比的背景，也是论证合成不足的起点。

| Dataset | Matrix Langs | Domain Speech Type | Hours |
| --- | --- | --- | --- |
| CS-FLEURS | 52 | Wikipedia Read/Synthetic | 294 |
| - read-set | 14 | Wikipedia Read | 17 |
| - xtts-set | 16 | Wikipedia Synthetic | 221 |
| - mms-set | 45 | Wikipedia Synthetic | 56 |
| CS-YODAS | 7 | Youtube Spontaneous | 313 |

表中 CS-FLEURS 共 294 小时，覆盖 52 种矩阵语言，分为朗读 17 小时、语音合成 221 小时与 56 小时的另一合成子集，源文本均为维基百科。 CS-YODAS 以 313 小时、 7 种矩阵语言、 YouTube 自发语音与之对应，规模相近但领域与自然度互补。作者认为合成虽易扩展，却难以复现真实对话中的切换动机，需以自然数据为对照。

下图对比两套数据中嵌入英语词汇的词性构成。阅读时先看横轴占比 0% 至 100% 与下方四色图例，再比较上下两条堆叠柱中功能词与话语标记段的长度差异，思考合成文本在词法模式上何处不自然。该对比直接检验合成是否符合语言学预期。

[![原论文 Figure 4：Proportions (%) of embedded English words across 4 categories: content words, proper nouns,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-4.png)

*论文图 4：嵌入英语词性构成对比：自然语料功能词更少，话语标记更多（原论文 Figure 4）。*

像素中上方为 CS-FLEURS ，下方为 CS-YODAS ，自左至右 4 段分别为实义词、专有名词、功能词与话语标记。上方 4 段为 46% 、 36.7% 、 16.5% 与 0.8% ，下方为 48.2% 、 40.2% 、 8.4% 与 3.2% ，两组加总均为 100% 。自然语料功能词几乎减半，更符合嵌入语言少用功能词的语言学预期，同时含 3.2% 会话常见的话语标记，而合成几乎为零。

### 自然切换数据如何让语言标识从零开始泛化

基线实验检验自然切换数据对口语语言标识的价值。训练对比两种配置，一为 FLEURS 单语集加 CS-FLEURS 语音合成切换集，二为再加入 CS-YODAS ，两者均含 102 种单语与 16 个切换对，其中 6 对获自然数据补充，仅用英语为嵌入语言的样本并排除数据过少的捷克语。模型以 MMS 为上游编码器， ECAPA-TDNN 为下游嵌入，沿 ESPnet-SPK 实现训练，超参数与 VoxLingua107 配置一致。

下表对比未用与使用 CS-YODAS 的两套语言标识模型在单语与各切换对上的准确率，原文说明准确率以百分比报告，后六列属于朗读子集。阅读时先看前三列域内单语与合成切换的高分，再聚焦后六列朗读集中法语与印地语两列从零到数十的变化，其余仍为零的列同样值得注意。

| Train Set | FLEURS | XTTS1 | MMS | ara-eng | cmn-eng | fra-eng | hin-eng | jpn-eng | rus-eng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w/o CS-YODAS | 97.4 | 99.7 | 99.9 | 0 | 0 | 0 | 0 | 0 | 0 |
| w/ CS-YODAS | 96.3 | 99.5 | 99.8 | 0 | 0.3 | 51.1 | 19.3 | 0 | 0 |

未用自然数据的模型在域内表现很好， FLEURS 达 97.4% ，两组合成集达 99.7% 与 99.9% ，但在全部朗读切换对上均为 0% ，无法区分自然切换。加入自然数据后法语对从 0% 升至 51.1% ，印地语对升至 19.3% ，原文正文另写 19.9% ，原文如此报告，存在字面算术出入，原文未解释。普通话对微升至 0.3% ，其余 3 对仍为 0% ，单语略降至 96.3% 。

下图展示朗读集准确率随自然切换训练时长的变化。阅读时先看横轴时长 0 小时至 30 小时与纵轴准确率，再观察前段长期为零的平坦与约 5 小时后的爬升转折，思考数据量阈值对泛化的意义。该趋势是全文关于自然数据不可替代的核心证据之一，需结合上表零起步的背景理解。

[![原论文 Figure 6：Accuracy (%) on CS-FLEURS READ vs. Duration (hours) of CS-YODAS training data.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/680cdc3d37f1/figure-6.png)

*论文图 6：切换训练时长与朗读集准确率关系：超过 5 小时后开始上升（原论文 Figure 6）。*

像素中横轴为时长 0 小时至 30 小时，纵轴为准确率 0% 至 50% 以上，蓝色折线带圆点。 0 小时至约 1 小时内准确率均为 0% ，约 6 小时处升至约 19% ，约 28 小时处超过 50% 。作者据此指出 5 小时前无起色，之后持续上升，说明少量自然数据不足以泛化，需积累到一定规模才显现效果，但最高仍仅约 50%，远未解决。

### 精度 70.0% 与 7 种语言之外的使用边界

首要边界来自源数据。 YODAS 取自知识共享许可的 YouTube 公开与广播风格内容，以新闻、教育演讲与公告为主，日常随意闲聊可能代表不足。领域分析显示游戏、互联网与电信、计算机与电子的切换似然分别达 2.81 、 2.23 与 1.59 ，而法律与政府仅 0.46 ，健康 0.68 ，科学 0.51 ，正式制度场景切换更少，该结论依赖文本领域分类模型，本身带有噪声。

其次是精度与噪声。终集估计精度 70.0% ，意味着约三成仍为误检，且规模使逐条人工核验不可行。源库转写与切分误差会残留，分析阶段的词性标注与语言角色也基于自动工具。作者明确提醒后续分析均建立在该精度之上，引用分布数字时应留有余量，不宜当作纯净金标使用。

覆盖与评测亦有限。可靠评估切换需双语标注者，语言专长限制扩展，本版仅含 7 种矩阵语言，捷克语、日语与俄语样本极少。语言标识基线仅用英语嵌入并排除捷克语，在朗读集上多数对仍为 0% ，合成集高分不能迁移到自然朗读， 5 小时阈值与 51.1% 峰值均限于该实验配置与数据量，不支持跨语种外推。

复现方面，论文给出数据集链接，本次检查该链接可达，附录第 8 节给出两轮提示词示例与超参数，语言标识沿用公开工具配置，但原文未披露训练硬件、推理开销与代码权重公开状态。工程选型上，若需自然度对照或提升标识稳健性，可引入该数据并预留人工抽检。若目标为正式领域或非英语嵌入，仍需补充采集与标注，不宜直接部署。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、码率与声道规格，仅披露目标片段通常短于 5 秒，上下文切块为前后各 15 秒，近邻 30 秒内多目标合并，总上下文 312.7 小时，句内切换 37.3 小时，占比 11.9% ，未报告 RTF 与延迟
- **训练与评测数据**：源语料为 OWSM v4 清洗版 YODAS ，约 166,000 小时，覆盖 75 种语言，来自知识共享许可的 YouTube 内容；终集 CS-YODAS 共 313 小时，覆盖 7 种矩阵语言；语言标识基线另用 FLEURS 单语集与 CS-FLEURS 合成切换集，仅用英语为嵌入语言的样本并排除捷克语
- **算力与训练耗时**：原文未披露训练所用 GPU 型号、数量、训练步数与耗时，也未说明推理所用硬件
- **核心超参数与配置**：文本挖掘用 Qwen3-14B ，第一阶段配 3 个上下文示例，第二阶段每种语言配 100 个上下文示例，过滤条件为前四题答是且第五题答否；语言标识以 MMS 为上游编码器， ECAPA-TDNN 为下游嵌入， AAMSoftmax 附加子中心损失，沿用 VoxLingua107 配置选模型
- **推理速度与部署开销**：原文未披露语言标识模型的 RTF 、延迟、吞吐、显存与参数量，仅报告准确率、精度与召回率
- **开源产物与协议状态**：论文给出数据集链接，地址为 huggingface 数据集页，本次检查该链接可达；原文未披露代码、模型权重与可直接运行系统的公开状态，附录给出两类提示词示例
- **附录与补充材料要点**：第 8 节给出文本语言标识与人机协同验证的完整提示词示例，第 6 节讨论数据偏差与残留噪声，第 7 节说明志愿者标注与数据许可，参考文献列出 Whisper 、 MMS 、 OWSM 、 FLEURS 与 CS-FLEURS 等来源

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.1/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.456`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.456/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.456.pdf)
- DOI：`10.18653/v1/2026.lrec-1.456`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在公开FLEURS与CS-FLEURS上设w/o与w/直接对照，自然朗读fra-eng从0%提升至51.1%验证真实数据必要性。

- 核心优势：以Qwen3-14B初筛加同矩阵语言100条人工反馈复判的两阶段挖掘流程，将候选精度从18.0%提升至70.0%。

- 核心优势：构建约313小时野外自发语码转换语音覆盖7种矩阵语言并保留15秒上下文，填补自然资源空白。

- 主要短板：正文hin-eng写19.9%与表内19.3%矛盾，表3合计665条与所述700条及2.5节1400条口径不明，原文未解释。

- 主要短板：验证精度仅70.0%残留约三成噪声且召回率49.1%，日语精确率40.0%与俄语召回率6.7%显示跨语言不稳定。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
