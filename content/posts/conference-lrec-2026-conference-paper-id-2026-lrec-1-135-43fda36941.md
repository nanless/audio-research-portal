---
title: "Building Collaborative Speech Corpora for Low-Resource Languages: The Galician Dataset in Mozilla Common Voice"
date: 2026-11-28
draft: false
description: "针对加利西亚语开放语音数据稀缺且代表性不足的问题，本文以 Mozilla Common Voice 为平台通过批量 CC0 文本治理与多通道采集把录制推至 364.54 小时并使文本达 696,448 句，但已校验仅约 37% 且性别年龄缺失高达六成左右，揭示规模可快速拉升而代表性仍受校验产能与元数据稀疏制约。"
tags: ["数据集", "数据标注", "数据集构建", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "协作众包如何为加利西亚语建成开放语音语料"
paper_digest_original_title: "Building Collaborative Speech Corpora for Low-Resource Languages: The Galician Dataset in Mozilla Common Voice"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.135"
paper_digest_workbench_source_sha256: "9c2a1787764db060bd4d7975c7a5118a4c57583c549da7900c50bab2e57ea677"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.135/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.135.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 5.7
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对加利西亚语开放语音数据稀缺且代表性不足的问题，本文以 Mozilla Common Voice 为平台通过批量 CC0 文本治理与多通道采集把录制推至 364.54 小时并使文本达 696,448 句，但已校验仅约 37% 且性别年龄缺失高达六成左右，揭示规模可快速拉升而代表性仍受校验产能与元数据稀疏制约。"
paper_digest_reader_sections: [{"heading":"加利西亚语语音技术为何卡在开放语料规模与代表性上","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Mozilla Common Voice 的开放协作流程与加利西亚语接入选择","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可朗读文本库如何从公共文本一步步建成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从试点录音棚到校园与企业：多通道语音采集如何推高时长","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"MCV-22-gl 的规模、标注缺失与欧洲横向对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"规模与代表性之间还有哪些未解决的边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Adina Ioana Vladu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Elisa Fernández Rei"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"María Pérez Lago"}]
paper_digest_abstract_sha256: "44d4766daa0388c03619bcd0f72ab3763db7f5201045b48251e33f4bd7369cc4"
paper_digest_sidecars: {"citation.bib":{"sha256":"e94bd81a185989ce77616e55ad70e62b5f501cf52fc140eb82a1b88c380bb919","url":"/audio-research-portal/client/papers/2026-11-28/conference-43fda36941eebacc1ee2aa1d/citation.bib"},"citation.json":{"sha256":"d350c98eeec46cfd22cd017eba758b9c5bb5fafe34a2f89dd44db7437705a51a","url":"/audio-research-portal/client/papers/2026-11-28/conference-43fda36941eebacc1ee2aa1d/citation.json"},"citation.ris":{"sha256":"473e7d0f56fded177e75ea9d08d0a5a20063fd713f44ba618db374bf47248d95","url":"/audio-research-portal/client/papers/2026-11-28/conference-43fda36941eebacc1ee2aa1d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e9bb6efda58fa7f87781c4c1698d60e4d4b9dca8bade7205eae536aa891bdae5","url":"/audio-research-portal/client/papers/2026-11-28/conference-43fda36941eebacc1ee2aa1d/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.135"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.135"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.135"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.135/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.135.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "84df1faf2b14df942128c5700abce8d76e1e2a94579cd4f8a06220e718c645ae"
paper_digest_api_reader_plan_sha256: "9c8a40b7428356f10beba72fe8883a59855f1ede88459a901620b22220066bab"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "22bbc28f9b61f255ef1777e442af926369088da27f6a058fce4c8868acb392f9"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c61291f060f5d9f29145c095c8aca25e6e47c975d79dbb4fec90e360373cc827"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "97de817d8e18156306fa89bd6d26d14283061321104ca703e752c04d1ab2dcf6"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c7c0e7bf06a116c362947aafbafef687e8a065e9e7e93f7664f5f0150e9665f8"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.data-annotation","label":"数据标注"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 协作众包如何为加利西亚语建成开放语音语料

> 英文题目：*Building Collaborative Speech Corpora for Low-Resource Languages: The Galician Dataset in Mozilla Common Voice*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.135`
> DOI：`10.18653/v1/2026.lrec-1.135`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.135/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.135.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.1/10 | 技术严谨 6.9/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 6.4/10

排名：后50% | 文档类型：数据集与基准

## 👥 作者与机构

- Adina Ioana Vladu：机构信息未能从会议 PDF 纯文本可靠映射
- Elisa Fernández Rei：机构信息未能从会议 PDF 纯文本可靠映射
- María Pérez Lago：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 加利西亚语已有约 1,600 小时的议会录音 Nos_ParlaSpeech-GL、53 小时多领域手工转写 Nos_TranscriSpeech-GL、250 小时的 FalAI 口语理解数据、约 10 小时的 Open SLR77 及 FLEURS 加利西亚语子集，多为领域专用或在口音与说话人多样性上不足，难以支撑稳健的语音识别与语音合成。朗读建库虽可控，却使发音趋向标准体，弱化西部、中部与东部方言区的语音差异，以及与西班牙语长期接触产生的变异现象。开放众包依赖志愿者自报人口统计信息与每条音频经 2 名独立听众验证，在共享设备与隐私顾虑下易出现注册率低、验证滞后与元数据缺失。这是规模与代表性之间的根本张力。

**核心思路与方法架构：** 与一次性录音竞赛不同，本文保留 Mozilla Common Voice 统一流程，即本地语言学社群策展文本、志愿者用自有设备录音、验证后以 CC0 许可发布并遵循可查找、可访问、可互操作、可重用原则，增量是由 Proxecto Nós 补上加利西亚语适配层与长期动员管线。一条样本沿表征流推进：来自议会、地方广播、报刊与文化机构的公共文本被切分为句子并限制在 14 词以内，经清洗、数字与缩写规范化、外来词剔除、去重与内容过滤，再经 Hunspell 与 LanguageTool 结合正则表达式与人工抽检修正后批量入库。志愿者在网页端朗读成片段，再经社区验证或受过训练的语言学验证者复核后进入公开版本。同期动员管线并行推进 2022 年 12 月校园试点、2023 年至 2024 年线上广告加 17 个市镇现场采集、大学学分制、半日 Validatón 验证马拉松与企业 Faino x Nós 活动，并将自发问答语音作为朗读之外的补充模态，直击方言覆盖与持续参与根因。

**关键实验与核心代价：** 在 MCV-22 加利西亚语文本库的词汇多样性评测设置下，以类型/形符比为原文指标，加利西亚语为 49.67%，低于最强可比基线加泰罗尼亚语的 58.85%，亦低于英语的 57.29%，表明词汇覆盖中等但仍有差距。该库共 696,448 个句子与 6,030,332 个词，平均 8.66 词每句，含 121,385 种词形、12,915,511 个音节与 29,989,344 个双音素，已验证句子 696,265 个，音节种类 5,861 个，双音素种类 1,101 个。语音侧共 262,400 个片段约 364.54 小时，其中 136.74 小时获至少 2 人验证，最新未发布版本总量约 409 小时，贡献者 6,866 人，验证量 282 小时，自发语音子集含 2,184 个片段约 5 小时，其中 1.88 小时已转写。人口统计方面，170,228 个片段占 64.87% 缺性别信息，34,348 个片段占 13.09% 标为男性，56,595 个片段占 24.57% 标为女性，1,229 个片段占 0.47% 标为其他，年龄侧 24.67% 片段来自 0 至 39 岁，19.97% 来自 40 至 69 岁，0.05% 来自 70 岁以上，逾半数缺年龄标注，本文未报告词错率等识别精度实验，验证滞后与匿名贡献是主要代价。

**适用边界与深读导览：** 结论成立依赖 CC0 文本可得性、语言学家人工策展、平台双人验证与机构持续动员，未覆盖未注册匿名贡献的性别与年龄推断、离散方言标签缺失下的口音鲁棒性，以及朗读体向自发语码转换场景的迁移能力，也不构成部署级成本与延迟依据。欲深究文本清洗与音节双音素统计可查第 5.2 节与表 1，欲核对录制量、验证率与性别年龄缺失的跨语言对比可查第 6.1 节与图 5 至图 7，欲复现动员与伦理治理细节可查第 5.3 节至第 6.2 节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 加利西亚语语音技术为何卡在开放语料规模与代表性上

语音技术已经深度融入人机交互，但不同语言的受益程度并不均衡。对于加利西亚语这类低到中等资源语言，文本数据与工具的可用性正在改善，多媒体语音数据的数量与多样性仍然不足。原文强调，只有少部分已有资源以开放方式提供，限制了更广泛的使用。这一判断构成全文起点，即语料缺口不仅是技术问题，还涉及动员说话人与保障公平透明使用的社会与伦理框架。

在语音合成方面，开放贡献包括 Cotovía 系统与多说话人资源 CRPIH_UVigo-GL-Voices 约 21 小时，以及两个大规模高质量单说话人数据集 Nos_Celtia-GL 与 Nos_Brais-GL 。在语音识别方面，Nos_ParlaSpeech-GL 约 1,600 小时议会录音，Nos_TranscriSpeech-GL 为 53 小时多领域人工转写对齐数据，FalAI 以 250 小时成为当时最大的公开口语理解数据集，另有谷歌 Open SLR77 约 10 小时与 FLEURS 加利西亚语子集。原文指出，这些资源或是领域单一，或是说话人与口音多样性不足，难以代表语言全貌。

为弥补缺口，原文回顾了两个众包范例。FalAI 设计约 3,500 个多领域句子，邀请志愿者通过网页工具每人朗读 30 句，配合社交网络与名人传播、市镇竞赛与奖品，最终超过 11,000 人贡献超过 250 小时，远超最初 100 小时目标。加泰罗尼亚语 AINA 则在 Mozilla Common Voice 内通过批量获取 CC0 句子、协调多渠道动员与付费校验波次，实现超过 3,500 录制小时。两者共同指向透明沟通、文化贴近提示、易用多设备界面与公私社群联盟的重要性。

落在本文，加利西亚语工作的输入是公共文本与志愿者语音，输出是在 MCV 平台上持续增长的 CC0 朗读语料及其元数据。研究范围明确限定为朗读语音，不包含 MCV 近期新增的自发语音分析。评价不依赖自动语音识别字错率等模型分数，而是考察文本与音频规模、词汇与音素覆盖、录制与已校验时长比例，以及性别、年龄与方言标注的完整度，并与欧洲高录制量语言横向比较，从而判断规模增长是否伴随代表性提升。

### Mozilla Common Voice 的开放协作流程与加利西亚语接入选择

#### 开放协作的总体设想

MCV 由 Mozilla 发起，论文将其定位为降低语音技术对专有数据依赖的社区协作尝试。其设计强调包容、透明与开放，论文介绍的设想是任何人均可提交短文本提示、参与文本校验或录制朗读，并由他人完成听辨校验，成果在许可设想上与可查找、可访问、可互操作与可复用的 FAIR 理念衔接。统一技术框架使各语言语料在采集方式上保持可比，同时留出文化与语言定制的空间。跨年龄、口音与录制条件的汇聚，被论文视为提升模型稳健性的来源，而社区驱动的持续采集则使语料能够随时间逐步累积。论文把这种可比性与可扩展性看作开放语料长期维护的基础。

论文指出，各语言社区分别承担组织召集、沟通联络与校验安排，志愿者一般使用自有设备完成录制。这种分工使平台侧提供一致的采集流程，语言侧保留对提示内容与校验标准的把握。论文认为，这种安排既有助于尚缺大规模公开语料的语言获得起点，也能为已有技术支撑的语言补充多样性，从而拓宽训练数据的说话人与环境覆盖，并在相对较低的组织成本下实现语料的持续更新。论文特别提到，多样化的说话人与录制环境有助于增强语音模型的稳健性，这一点对资源相对充足的语言同样成立。这一判断为后文评估加利西亚语采集的规模与代表性提供了参照。

在许可与治理层面，论文说明相关成果采用 CC0 许可的设想，以保障复用与跨语言对照。本地语言社区负责提示的正字法与句法把关，并避开版权争议，志愿者提交的句子按专门指南接受校验。论文强调，统一流程与在地把关相互配合，才能在保持开放入口的同时守住文本质量，这也是理解后文大规模句子整理投入的关键背景。论文还提到，持续汇入的朗读数据能够反映不同录制条件下的发音差异，为多语言模型的比较研究保留一致的输入形态。这种开放与规范并重的思路，使语料既能保持跨语言可比，又能容纳特定语言的表达习惯。

#### 文本与语音两侧的分工衔接

要理解后续加利西亚语工作的改动位置，需要先看清 MCV 的通用协作链条。下图把文本侧与语音侧放在同一张示意中，左侧为句子撰写与校验，中间经虚线进入录音，录音再分叉到两路独立校验，最终汇合成已校验录音。沿箭头与虚线阅读，可以定位志愿者、校验者与发布环节之间的衔接点，这一定位有助于区分平台通用机制与本地补充策划的边界。这种先文本后语音、多次校验的布局，决定了后文分析录制量与已校验量差异时的观察角度。

[![原论文 Figure 1：Workflow of collaborative corpus creation in MCV.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-1.png)

*论文图 1：协作语料创建流程示意：文本撰写校验与录音及录音校验的衔接关系（原论文 Figure 1）。*

示意左侧以书写图标表示撰写与校验句子，中间以话筒图标与 Record 框表示录音环节，下方以播放与赞成反对图标表示两路录音校验，最终汇入 Validate recordings 框。虚线强调文本先行、录音随后、校验独立重复的顺序。论文指出，每段录音须经 2 名独立听众校验，这种最小共识机制兼顾规模与质量，但也会带来文本与录音质量不均、方言与语体覆盖不均，以及性别与年龄等分布失衡，需要在地补充策划加以应对。

在文本一侧，论文区分了整理与校验的分工，本地语言社区负责确保提示的拼写与句法规范并排除版权风险，志愿者新增的句子则依据公开指南接受复核。这种安排把语言学判断前置，避免把正字法争议与版权隐患带入录音环节。论文提到，加利西亚语的句子整理经历了分句、长度过滤、字符清理与规范化等步骤，并结合自动校对与人工抽检，说明通用链条中的文本节点在落地时仍需大量专业投入。随机抽检与规则迭代被用来不断修正自动处理的疏漏，体现了人工复核在开放协作中不可替代的作用。

在语音一侧，录制与校验相互独立，同一段录音交由不同听众分别判断，只有达成一致才计入已校验集合。这种重复判断能够过滤误读、断句不当与明显的技术瑕疵，却无法完全消除人群与环境带来的结构性偏差。论文列举的风险包括录音与文本质量参差、方言与语体代表性不足，以及性别与年龄分布失衡，这些局限直接对应后文对加利西亚语语料代表性与元数据缺失的讨论。因此，校验数量的增长并不自动等同于覆盖面的均衡，元数据的完整性与招募方式同样决定语料的可用边界。

#### 加利西亚语工作的组织依托

从方法角度看，论文把加利西亚语工作纳入 Proxecto Nós 的总体安排，牵头力量为 Santiago de Compostela 大学语言研究所与智能技术研究中心，并在 Xunta de Galicia 支持下与 ILENIA 与 ALIA 等项目衔接。论文提出的目标是将加利西亚语置于数字经济与技术版图之中，借助一致的采集方式实现跨语言对照，例如与 CoVoST 系列翻译语料所代表的多语言对照思路保持一致，从而在方法层面与其他语言的工作相互参照。这一组织设计使语言研究、技术研发与地方行政力量在同一采集目标下协同，为长期投入提供了制度依托。

论文对平台作用的表述侧重方法可比与协作延续，一方面统一框架有助于横向比较不同语言的采集进展，另一方面持续汇入的朗读数据能够拓宽说话人与录制条件的覆盖。论文也强调，通用机制不能替代在地工作，文本规范、版权筛查与校验组织仍需本地语言学者与社区共同承担，这正是后文讨论采集策划与代表性局限的起点，也说明通用链条之外仍需另设补充策划。换言之，平台提供可比的起点，代表性与质量的提升仍取决于持续的在地组织与规范执行。

### 可朗读文本库如何从公共文本一步步建成

朗读语料对文本有双重要求，既要反映当下语言使用，又要适合志愿者朗读与识别训练。句子需要简短易读、内容得体且有吸引力、语法正确，同时对应 30 秒以下音频，避免数字、缩写、首字母缩略词与外来词的多重读法。MCV 的开放政策进一步要求所有句子无版权限制，以 CC0 提供，这是后续只能选用公共文本或权利人捐赠文本的直接原因。

加利西亚语文本库起点是议会文本、地方广播公司、数字与纸质报纸，以及公共文化与语言机构提供的材料。受过训练的语言学家执行自动脚本与人工监督结合的结构化流程，先切分句子并过滤至最多 14 词，清除多余字符与格式不一致，再做归一化，包括数字与缩写展开、去除外来词但保留已适应形式与常见地名人名、去重与内容过滤。每一步都围绕可读性与单一明确读法展开。

由于缺少高度可靠的深层语法纠错工具，校对只能走半自动路线，先后使用 Hunspell 与 LanguageTool 拼写检查，配合精心维护的正则表达式表与批量人工修正，并对每个子库随机抽样复核以迭代规则。这一前期整理投入了大量方法与人力。考虑到语码转换主要出现在口语而较少出现在书面朗读，团队决定不在文本库中专门纳入语码转换现象，常见外来人名地名除外。

经过上述流程，大量句子以批量提交方式进入平台并由语言学家预先校验，形成可供录音的文本池。词汇多样性与音节及双音素覆盖的具体数值见结果小节表格，这里只需把握结论，即文本侧在类型与协同发音模式上已具备较广覆盖，为语音采集提供了充足提示句，同时保留了少量外来词带来的语音变异。

### 从试点录音棚到校园与企业：多通道语音采集如何推高时长

文本库巩固后，团队设计了 2022 年至 2025 年的多通道长期采集策略，起点为 18 录制小时与 161 位贡献者，目标包括向公众介绍 MCV 、培养重复参与、测试在线与现场及机构与企业等不同方式、观察行为与障碍，并保证数据集持续增长。2022 年 12 月在大学布设移动录音棚的试点受考试、假期关闭、技术故障与注册缓慢影响，但仍从近 400 位说话人获得 19 小时录音，形成基线并沉淀了行为与动机观察。

要判断活动是否真正拉动增长，需要同时看时长与人数两条累积曲线。下图左右分别显示录制小时与独立贡献者随时间的变化，横轴为年月，纵轴为累积值，线上标注具体数值。阅读时先看平缓段，再看陡升段出现的时间，就能把宣传投放与实地采集的效果区分开来，并理解为何活动间歇增速会明显回落。

[![原论文 Figure 2：Evolution of the Galician presence in MCV.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-2.png)

*论文图 2：加利西亚语录制时长与贡献者数量随时间累积增长曲线（原论文 Figure 2）。*

左图显示从 06/22 的 18 小时经 11/22 的 21 小时、03/23 的 60 小时与 11/23 的 62 小时缓慢爬升，在 12/23 达 80 小时、01/24 达 110 小时后加速，经 10/24 的 166 小时在 01/25 跃至 319 小时，随后经 366 小时与 378 小时在 02/26 达 406 小时。右图从 06/22 的 161 人经 11/22 的 180 人，在 03/23 达 1,008 人与 11/23 的 1,017 人持平，随后在 12/23 达 1,599 人、01/24 达 2,970 人、10/24 达 4,336 人并在 01/25 跃至 6,359 人，最终在 02/26 达 6,864 人。两次跃升对应多媒体广告与 17 个市镇实地工作，广告获超过 1,000,000 次观看并带来 25,000 次落地页访问，其中 20% 形成捐赠，2024 年底新增 151 小时使总量翻倍以上。

校园网络是加利西亚模式的特色，截至 2024 年底学分制已带动 40 名学生贡献超过 60 小时录音并参与校验，仪表盘实现过程透明。半日 Validatón 马拉松把宣传、采集与培训结合，2024 年单日校验超过 23,000 片约 40 小时，达日常目标 3 倍，2025 年再增 10,000 片已校验音频与 6 录制小时，并新建 1,366 个可朗读句。2025 年 Faino x Nós 把参与延伸到企业，SDG Group 的 38 名员工在工作场所捐赠超过 10 小时，将语音贡献与企业社会责任连接起来。

### MCV-22-gl 的规模、标注缺失与欧洲横向对比

结果分析以 MCV v22.0 加利西亚语子集 MCV-22-gl 为主，口径为录制总量与至少经 2 人独立校验的已校验量，人口元数据来自用户自愿填写，现场笔记中的性别年龄口音仅作内部参考而无法并入公开元数据。横向对比取录制量居前的欧洲语言，重点看录制与已校验比例及缺失标注比例。本节不含自动语音识别准确率实测，也不含人工听测与神经代理分数，因此关于下游识别稳健性的推论属于基于代表性的间接判断，而非直接性能验证。

先看文本侧家底，下表汇总 MCV-22-gl 文本库的句子、词汇、音节与双音素统计，可据此判断词汇与语音覆盖是否足以支撑大规模录音。阅读时关注已校验句占比、平均句长、类型数与平均出现次数，以及音节与双音素的总量与种类数。该口径与语音侧录制校验口径相互独立，文本充足是语音增长的前提而非保证。

| Statistic | Value |
| --- | --- |
| Sentences | 696,448 |
| Validated sentences | 696,265 |
| Total words | 6,030,332 |
| Average words / sentence | 8.66 |
| Total tokens (types) | 121,385 |
| Average token occurrence | 49.67 |
| Total syllable count | 12,915,511 |
| Syllables (individual units) | 5,861 |
| Total diphone count | 29,989,344 |
| Diphones (individual units) | 1,101 |

该表显示文本库达 696,448 句，其中 696,265 句已校验，总词数 6,030,332 ，平均句长 8.66 词，类型数 121,385 ，平均出现次数 49.67 ，正文将其解读为中等词汇多样性，可比于加泰罗尼亚语 58.85% 与英语 57.29% 。语音层面经 Cotovía 自动转写切分，共 12,915,511 个音节、5,861 种音节，29,989,344 个双音素、1,101 种双音素，计算时把句首句尾停顿计入并区分重读。接下来看语音侧人口标注，下图用两条堆叠条对比片段层面与人数层面的性别分布，灰色为未标注段，重点看未标注占比与已标注中男女方向。

[![原论文 Figure 3：Gender distribution of recorded clips and contributors.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-3.png)

*论文图 3：录制片段与贡献者两个层面的性别标注分布对比（原论文 Figure 3）。*

图中片段层未标注灰段约 60%，人数层灰段超 80%，已标注片段中女性段长于男性段。对应数字为贡献者女性 682 位占 10.3% ，男性 366 位占 5.5% ，片段男性 34,348 片占 13.09% ，女性 56,595 片原文标为 24.57% ，原文如此报告，存在字面算术出入，原文未解释。已标注女性多于男性与多数语言男性主导不同，下图进一步把总量与已校验量放到八语言中比较。

[![原论文 Figure 5：Recorded and validated hours for the 8 European languages with most data in MCV-22.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/f2a350fffcb7/figure-5.png)

*论文图 5：MCV-22 中录制量前八欧洲语言的录制与已校验时长对比（原论文 Figure 5）。*

全集 262,400 片约 364.54 小时中 136.74 小时已校验，占比约 37% ，总量居欧洲前八但校验率偏低。年龄 0 岁至 39 岁占 24.67% ，40 岁至 69 岁占 19.97% ，70 岁以上仅占 0.05% ，超半数缺失，方言无显式标注，朗读也会弱化 gheada 与 seseo 等特征。横向看加利西亚语未标注性别约 65% 与未标注年龄约 55% ，高于多数语言 24% 至 47% 区间。可录句子最新达 1,001,996 句，接近西班牙语 1,078,181 句与加泰罗尼亚语 1,162,365 句，语音最新约 409 小时与 6,866 位说话人，已校验 282 小时约 69% ，自发语音仅 2,184 片 5 小时，规模仍小。

### 规模与代表性之间还有哪些未解决的边界与复现前提

加利西亚案例呈现三重张力。其一，录制可经高强度活动快速拉升，校验却需持续人力与稳定参与，MCV-22-gl 录制居前但已校验仅约 37% 即为例证。其二，在地现场依赖公用设备与隐私顾虑，匿名捐赠推高缺失标注，性别年龄难以加权，隐藏偏置无法可靠评估。其三，朗读可控但削弱方言与语码转换等口语现象，又缺少方言标签，地理分布虽广而标识缺失，代表性只能间接推测。

质量上双人校验只提供最小共识，不能替代专家复核。团队据此制定基于语言正确、可懂度与技术合格的内部指南并培训志愿者，后期由 4 名专业语言学家大规模校验把已校验量推高。伦理上文本材料由权利人捐赠，录音前告知 CC0 开放复用与研究公益用途，避免权属误解。隐私沟通与家庭私人设备上的注册持续参与，被视为改善元数据的关键，但原文未给出可验证的长期留存率。

复现层面，语音与元数据随 MCV 版本发布，文本库与分析工具在正文中给出网络链接，但本次未能确认可达，原文未披露训练算力与超参，因为不涉及模型训练。现场性别年龄口音笔记保留在内部，未并入公开数据集，因此第三方只能复现公开元数据口径的统计，无法复现内部地理分布判断。自发语音转写与校验仍在协作进行中，规模与口径会随版本变化。

选型上，若需要开放可复用朗读语料并接入多语言训练流程，该语料具备文本充足、许可清晰与持续增长优势，Mozilla 微调 Whisper 加利西亚语模型即为下游用例。但若目标是老年语音、方言识别或语码转换，需额外补充采集与标注，不能直接假设覆盖均衡。后续可行的增量包括沿用 MCV 变体标签、建设方言标记子库，以及用变体识别模型回标已有音频，配合居家注册参与以补齐元数据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率与通道数，已知朗读句对应 30 秒以下音频且文本过滤至最多 14 词，前瞻延迟与 RTF 未披露
- **训练与评测数据**：文本来自议会、广播、报纸与文化语言机构，经整理达 696,448 句；语音 MCV-22-gl 为 262,400 片约 364.54 小时，6,610 位贡献者，已校验 136.74 小时；横向对比欧洲高录制量语言，未划分训练测试集
- **算力与训练耗时**：原文未披露 GPU 与 CPU 型号数量及训练耗时，无模型训练阶段，仅涉及语料整理与社区校验的人力投入
- **核心超参数与配置**：无优化器学习率与批大小，关键规则为句子最多 14 词、音频 30 秒以下、每段录音经两名独立听众校验，拼写检查先后使用 Hunspell 与 LanguageTool
- **推理速度与部署开销**：原文未披露 RTF 与延迟吞吐显存，校验人力为 Validatón 单日超 23,000 片约 40 小时，后期四名语言学家把已校验推至 282 小时约 69%
- **开源产物与协议状态**：原文称数据以 CC0 许可经 MCV 发布并提及文本库与脚本链接，但本次未能确认可达，原文未披露代码是否开源与权重下载，系统可直接运行性未说明
- **附录与补充材料要点**：原文未设独立附录，补充信息散见正文，包括 FalAI 与加泰罗尼亚语 AINA 经验、方言连续体标注困难、现场笔记未并入公开集，许可为 CC0 与 FAIR 对齐

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.7/10** | 创新 5.1/10 | 技术严谨 6.9/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 6.4/10
- 排名：后50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.135`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.135/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.135.pdf)
- DOI：`10.18653/v1/2026.lrec-1.135`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：文本库达696,448句与6,030,332词，音节种类5,861与双音素种类1,101，词汇与协同发音覆盖基础扎实。

- 核心优势：保留MCV双人独立验证并叠加4名专业语言学家集中复核，验证量从136.74小时提升至282小时。

- 核心优势：语音经MCV以CC0发布且读文本库与处理脚本经GitHub公开，符合FAIR可查找可重用原则。

- 主要短板：平均词形复现49.67次被表述为类型形符比49.67%，女性56,595片标注24.57%存在字面算术出入。

- 主要短板：未报告词错率等识别精度实验，自发语音仅1.88小时已转写，性别缺失64.87%且无方言标签验证。

- 主要短板：音频采集采样率与设备参数未说明，验证指南全文与现场方向性记录未并入公开元数据。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
