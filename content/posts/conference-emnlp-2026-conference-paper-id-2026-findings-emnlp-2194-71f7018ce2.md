---
title: "Benchmarking Speech-to-Speech Translation Models"
date: 2026-12-01
draft: false
description: "离线语音到语音翻译缺少可比的统一协议，COMPASS 以 46 个指标统一 8 个维度并筛选出每方向 10 个代表，在 1,248 个配置上证实级联保说话人与时长而端到端赢自然度且单指标误导，人类听测显示翻译质量最能预测偏好而平均意见分失效，代价是朗读为主、噪声敏感且医疗信任仍无自动代理。"
tags: ["基准测试", "基准设计", "人类参与评测", "语音到语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音到语音翻译的统一评测： COMPASS 如何用精简指标揭示架构权衡与领域依赖"
paper_digest_original_title: "Benchmarking Speech-to-Speech Translation Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2194"
paper_digest_workbench_source_sha256: "c8bf4a3f36719af2ff1730940636dde9bdec32258be75bbb5c5b336fc5c91043"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2194/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2194.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音到语音翻译"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "离线语音到语音翻译缺少可比的统一协议，COMPASS 以 46 个指标统一 8 个维度并筛选出每方向 10 个代表，在 1,248 个配置上证实级联保说话人与时长而端到端赢自然度且单指标误导，人类听测显示翻译质量最能预测偏好而平均意见分失效，代价是朗读为主、噪声敏感且医疗信任仍无自动代理。"
paper_digest_reader_sections: [{"heading":"离线语音到语音翻译为何难以直接比较系统优劣","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"COMPASS 如何划分八个维度与组织 46 个指标","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 46 个指标到每方向 10 个代表的筛选如何去冗余","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"架构权衡与语言差异在精简维度上如何显现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"精简子集稳定性与评价偏差的对照检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"领域相关的选型建议与复现边界是什么","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Sony Group Corporation, Japan"],"name":"Alkis Koudounas"},{"affiliations":["Sony Group Corporation, Japan"],"name":"Hayato Futami"},{"affiliations":["Sony Group Corporation, Japan"],"name":"Quentin Jodelet"},{"affiliations":["Sony Group Corporation, Japan"],"name":"Osamu Take"},{"affiliations":["Carnegie Mellon University, USA"],"name":"Shinji Watanabe"},{"affiliations":["Sony Group Corporation, Japan"],"name":"Emiru Tsunoo"}]
paper_digest_abstract_sha256: "2ecac510d5b8af8966b7ddf32bd4f765eb30bfc41a11bb11c3233c4074b07a68"
paper_digest_sidecars: {"citation.bib":{"sha256":"0687c89163e46da29ce8ff34d8c55ea82745707acb712ee8bb67e7d1d9b87786","url":"/audio-research-portal/client/papers/2026-12-01/conference-71f7018ce2c067d6dedc324e/citation.bib"},"citation.json":{"sha256":"d4e5755571952cddeee4039cdefb17d4024118cf9972f5d1c425706a0ee8871f","url":"/audio-research-portal/client/papers/2026-12-01/conference-71f7018ce2c067d6dedc324e/citation.json"},"citation.ris":{"sha256":"83fbef4f5d371c41dd2e7f30d2a5612bd41b5298d4a0f661923c1b6d866532f8","url":"/audio-research-portal/client/papers/2026-12-01/conference-71f7018ce2c067d6dedc324e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c4adbeedeaee9ea676bda9b29c0c6199ead41c05d64a685519431adedf7f7a72","url":"/audio-research-portal/client/papers/2026-12-01/conference-71f7018ce2c067d6dedc324e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2194"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2194"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2194"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2194/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2194.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3104100c3ea58fa400cd380ab30ce0895dbc646a6e73b93ef832d05d2b7be95b"
paper_digest_api_reader_plan_sha256: "207e5ee775da683b79fdf0e663c7d18ca9cfc0eff71db0315e2a9cd3f28979c9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "46dd2932bb45af3ebfff0aa1ded8ebb012a5005cea328235448d3a889871578e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8e985773c47b85cdbce3c0c05464354f7670d1eb2b26c105cb2eacdb99de693f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b658f8d8b1ec80e9404eef69cb193859a632ec729e5141d7573158fedcba483e"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c796805a9e9f339f14d12a6682c41a9ea5197c01537b05b774b8efa05cc2c602"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音到语音翻译的统一评测： COMPASS 如何用精简指标揭示架构权衡与领域依赖

> 英文题目：*Benchmarking Speech-to-Speech Translation Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2194`
> DOI：`10.18653/v1/2026.findings-emnlp.2194`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2194/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2194.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Alkis Koudounas：Sony Group Corporation, Japan
- Hayato Futami：Sony Group Corporation, Japan
- Quentin Jodelet：Sony Group Corporation, Japan
- Osamu Take：Sony Group Corporation, Japan
- Shinji Watanabe：Carnegie Mellon University, USA
- Emiru Tsunoo：Sony Group Corporation, Japan

## 📌 核心摘要

**问题与瓶颈：** 语音到语音翻译以源语言语音为输入，直接生成目标语言语音，输出须同时保证语义准确、语音自然、说话人一致、韵律情感保留与时间对齐。现有离线评测缺乏统一协议，各研究选用互不重叠的指标子集，难以跨论文直接比较，既有工具仅覆盖同时传译或纯文本翻译环节。不同部署场景优先级分化明显，配音要求视素对齐与等时性，播客看重说话人一致与自然度，医疗对话要求最严格的准确性，而既有框架未能将这种领域差异操作化。

**核心思路与方法架构：** 与沿用单一翻译质量指标或零散感知指标的最接近基线相比，增量在于将 46 个既有指标统一到 8 个概念轴并以无监督相关过滤提炼出方向相关紧凑子集，再用人类偏好验证领域适配。沿单条样本追踪，源语言语音输入后由受测系统生成目标语音，目标语音一路经 Whisper-large-v3 转写为文本以计算基于转写的翻译质量，另一路直接与源语音比较声学、说话人、韵律与时长特征，中间文本输出同步计入纯文本翻译质量。46 个指标覆盖文本翻译质量、基于转写的翻译质量与音频接地相似度、自然度、说话人一致性、韵律情感、等时性、等长性与视素级对齐，全部使用固定检查点与贪心解码，受测模型参数全程冻结。过滤在系统级分数上计算等级相关并聚类去冗余，再按区分度、跨语言稳定性、独立性与文献采用度选代表，得到每方向 10 个指标的经验分组，评测全程为离线整句形式，不涉及流式延迟。

**关键实验与核心代价：** 在 FLEURS 的 X 到英方向上，Qwen3-Omni 的基于参考的神经翻译质量指标 COMET-DA 文本分为 0.880，高于两级级联 Voxtral 加 Chatterbox 的 0.861，而神经平均意见分预测器 UTMOS（越高越好 ↑）为 3.591，高于专用端到端 Seamless-Large-v2 的 3.060，同一设置下说话人相似度则为两级级联的 0.915 高于 Qwen3-Omni 的 0.606。在 FLEURS 的英到外方向上，Qwen3-Omni 的非侵入式语音质量预测器 NISQA-MOS（越高越好 ↑）为 4.321，高于两级级联的 2.410，而字符级翻译质量 ChrF++ 为三级级联的 57.342 高于 Seamless-Large-v2 的 49.931，呈现翻译质量接近而自然度与说话人保持差距超过 30% 的不对称。人类验证中 COMET-DA 在医疗英译中方向上与人评秩相关为 1.00，而 NISQA-MOS 在配音情感保留上为 -0.90，UTMOS 与 NISQA-MOS 在多域接近零或为负，显示神经代理指标与人工主观听测背离。计算代价上意大利语到英语前 100 条 FLEURS 全量 1597 秒对紧凑 689 秒，CVSS 全量 1085 秒对紧凑 430 秒，原文总结为评价时间降至约 2.5 分之一而系统排序保持 Spearman 相关大于 0.80。

**适用边界与深读导览：** 结论成立前提是朗读语音为主的 FLEURS 与 CVSS 及所测四类代表架构，医疗信任、无长时漂移与实时延迟场景尚未覆盖，英译外方向仅由 FLEURS 单一语料支撑，自发语音下经验维度是否稳定待验。需深究距离定义、综合打分权重、消融对照与分语言雷达差异，可查阅下文方法概述的过滤流程、实验结果的系统对照表与细节详述的检查点和超参数记录。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离线语音到语音翻译为何难以直接比较系统优劣

#### 任务内涵与离线评测缺口

语音到语音翻译以源语言语音为输入，直接生成目标语言语音，支撑视频配音、直播、会议对话与无障碍服务等场景。可靠系统须同时保证翻译准确、语音自然、说话人身份与情感连贯以及时长结构合理，任一维度短板都会损害实际可用性。离线评测长期缺少统一协议，不同研究常报告互不重叠的指标子集，导致跨论文比较难以进行，也难以回答何种指标适配配音、播客与医疗等不同部署场景。这种割裂使选型缺乏共同基准，亟需覆盖多维度的可复现框架。

从实现路线看，级联链路依次完成语音识别、机器翻译与语音合成，端到端模型则由同一网络从源语音直接合成目标语音，常附带中间文本以便诊断翻译与合成误差。两类路线共享同一目标，给定一段源语音，输出时长合理、内容忠实且听感可接受的目标语音。区别在于误差来源不同，级联易出现误差累积与时长失配，端到端易丢失说话人特征与细粒度时序约束，因而单一分数难以刻画架构差异。

#### 单指标误导与统一评测动机

已有评测工具多覆盖局部目标，面向同传与纯文本翻译的方案多关注翻译质量，语音合成评测多关注平均意见分，配音研究关注时长与视觉同步。典型系统报告也各有侧重，有的强调转录后计算的翻译分数与语音相似度，有的增加时长指标，但转录后端、归一化与实现细节并不一致。这种不一致使翻译质量相近的系统在语音与时间维度上可能排序完全相反，单指标排序会系统性误导选型。

本文的大规模比较显示，不同架构呈现互补优势，最优与最差之间在自然度与说话人保持上差距超过 30%，而在翻译质量上仅相差几个点。级联借助专用合成模块在时序与说话人保持上占优，端到端在语音自然度上占优并避免显式误差传递。若仅看翻译质量代表性分数，两类路线看似接近，一旦加入语音或时间指标，排序会发生显著变化，这正是统一多维评测的直接动机。

#### 应用约束与领域验证设计

不同部署场景的附加优先级并不相同，配音要求视素对齐与等时性以贴合原画面时序，播客更看重说话人一致性与长时间聆听的自然度，医疗对话则把准确性放在首位，容错空间最小。翻译质量是各场景的共同底线，但仅凭它无法区分场景特有的时序、视觉与可信要求。既有框架尚未把这些区别操作化，实践者难以据此选择系统。若沿用统一的单一指标集，配音的时长失配与医疗的术语偏差都会被平均分数掩盖，因而评测配置须随部署场景切换。

为此，本文提出 COMPASS 评测体系，统一 46 个指标与 8 个维度，覆盖文本翻译质量、语音转录翻译质量、自然度、说话人一致性、韵律情感、等时性、等距性与视素对齐，并通过数据驱动筛选得到每方向 10 个代表性指标。作者在 FLEURS 与 CVSS 上部署 1,248 个模型语言配置，涵盖级联与端到端主流路线，涉及 10 个语言对与双向翻译，并以配音、播客与医疗 3 类场景的人类听测验证领域相关性。筛选子集保持排序一致性 \( \rho \gt  0.80 \)，同时将评测耗时降低约 2.5 倍，领域相关指标与人类判断的相关性达到 \( \rho \ge 0.90 \)。

### COMPASS 如何划分八个维度与组织 46 个指标

#### 8 维划分与指标目录

COMPASS 先验划分 8 个维度。翻译质量拆分为文本与语音转录两路，前者衡量模型输出文本的充分性与流畅性，后者将合成语音经自动语音识别转写后再评分，以捕捉端到端输出质量，另有直接基于语音嵌入的相似度与音素准确性。自然度评估合成语音的感知质量，说话人一致性比较源与目标语音的说话人嵌入余弦相似度，韵律情感涵盖基频与能量轮廓、语速相关性、情感分布与发音准确性，等时性关注音频时长对齐，等距性关注文本长度比例，视素对齐关注音素到口型的视觉声学对应。

指标目录共 46 个，均来自成熟工具并固定检查点与确定性配置。文本侧采用 BLEU、ChrF、ChrF++、TER、COMET-DA 与语义分数，语音侧复用同一文本指标作用于 Whisper-Lv3 转写结果，并增加 BLASER 2.0、音素 F1 与分布相似度。自然度使用 UTMOS 与 NISQA-MOS，说话人使用 WavLM 嵌入，韵律使用 AutoPCP、基频能量相关性与语速相关性，情感使用 emotion2vec，时长使用相对时长误差与语音重叠等，所有音频统一重采样至 16 kHz 并做文本归一化。

以 1 秒源语音为例，信号规格为 16 kHz 采样，约 16,000 个采样点。级联链路中，该波形先经语音识别或语音到文本翻译得到目标文本，再经语音合成模块结合源语音提供的参考音色生成目标波形，最后重采样至 16 kHz 进入全部指标计算。端到端模型则由同一网络从源波形直接生成目标波形与中间文本，省去显式文本中转。原文未披露帧长、步长、码率与特征维度等细节，此处仅追踪模块级输入输出与分支汇合，不虚构张量形状。

#### 数据驱动筛选与基准执行

筛选过程完全无监督，直接对系统级分数向量计算两两 Spearman 相关，将距离定义为 \( 1 - |\rho| \)，并在阈值 0.15 处层次聚类，即把 \( |\rho| \gt  0.85 \) 的指标视为冗余组。每组内按可区分度、跨语言稳定性、独立性与文献采用度四项归一化打分并取平均，得分最高者作为代表，规模随组大小调整。跨组代表若仍高度相关，即平均 \( |\rho| \gt  0.70 \) 或轮廓系数低于 0.25，则迭代合并，直至得到 6 个经验维度下的每方向 10 个指标，同时保留原 8 维概念框架。

方向子集呈现不对称瓶颈，X→EN 保留 TER、UTMOS 与说话人相似度，EN→X 则对应采用 ChrF++、NISQA-MOS 与能量轮廓相似度，前者贴合形态简单的英语，后者更好处理非英语形态与多语言合成。声学、韵律与时序指标在 X→EN 中相互缠绕，而在 EN→X 中解耦为文本与声韵两簇。精简子集保持与全量 46 个指标的排序一致性 \( \rho \gt  0.80 \)，并将单配置耗时从约 3 小时降至约 1.2 小时，降幅约 2.5 倍，便于迭代开发。

筛选的稳健性经两项对照确认，其一是将四项权重分别扰动正负 20%，代表性指标排序仍保持稳定，Spearman 相关超过 0.80，说明等权平均并非偶然取舍。其二是每次留出一个语言对后重跑全部相关、聚类与代表选择，平均选择重叠率为 92.4%，经验维度数量不变，系统排序相关为 0.94 左右，表明精简子集不由单一语言驱动，可在已评语言对之间泛化。

基准覆盖 4 类代表性系统，专用端到端 SeamlessM4T、语音大模型 Qwen3-Omni、两阶段 Voxtral 与 Chatterbox 组合、三阶段 Whisper 与 Gemma 与 CosyVoice 组合，共 46 种系统与 10 个语言对组合，在 FLEURS 的 X→EN 与 EN→X 及 CVSS 的 X→EN 上形成 460 个、420 个与 368 个配置，总计 1,248 个。所有配置使用相同输入、固定检查点、贪心解码与固定随机种子 42，目标语音经 Whisper-Lv3 转写后取系统级平均，词错误率取反为词语准确率以便统一按越高越好展示，并以与原始报告正负 0.8 分以内的复现核对确认流程无系统偏差。

语料执行条件进一步限定比较口径，FLEURS 覆盖阿拉伯语、德语、西班牙语、法语、印地语、意大利语、日语、韩语、葡萄牙语与中文共 10 个语言，CVSS 的 X→EN 仅评估其中 8 个语言对，不含缺席的印地语与韩语，且每对取前 1,000 条发音。EN→X 分析以 FLEURS 为准，因 CVSS 该方向的英语源语音为合成语音，直接参评会引入偏差。两套语料均为朗读语音，韵律与情感变化相对受限，这也是后续以自然对话与高表现力语料检验说话人与韵律是否解耦的原因。

### 从 46 个指标到每方向 10 个代表的筛选如何去冗余

筛选流程完全无监督，不使用训练划分，直接对系统级分数分布操作。对每个指标，将其在特定系统语言配置上的逐句分数在语料上平均，得到跨系统的分数向量。计算两两 Spearman 相关绝对值并转换为距离矩阵，以 0.15 为阈值做层次聚类，将 \(|ρ|\) 大于 0.85 的指标归为同一冗余组。随后在组内按区分度、跨语言稳定性、独立性与文献采用度四项归一化打分取平均，保留组代表，并按组大小决定保留数量。

#### 聚类与四项评分的去冗余逻辑

为直观判断筛选是否保留互补维度，可先观察全部指标在系统分数空间中的二维投影，下图按评价维度着色，距离越近表示系统排序越相似，颜色区分翻译、自然度、说话人与时长等大类，导引读者先看簇间是否分离，再看同色点是否聚集，以预判去冗余是否成功。

[![原论文 Figure 4：Two-dimensional t-SNE visualization of the full S2ST metric space for X→EN (up) and EN→X (bottom)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-3.png)

*论文图 3：系统分数空间中精简指标的二维投影聚类显示维度分离（原论文 Figure 4）。*

上半为 X→EN，下半为 EN→X。紫色时长指标位于上方，橙色长度指标居中，绿色自然度与红色说话人韵律位于左侧或右下，蓝色翻译质量与黑色文本质量聚集于右下或左下，形成空间分离的簇。这种分离说明筛选在去除局部冗余的同时保留覆盖全面性，评选公式为四项平均，权重扰动 ±20% 仍保持排序稳定，去除文献项后每方向仅替换 1 个指标，数据驱动部分已决定主体。

#### 方向不对称的瓶颈差异

在确认簇分离后，还需核查保留代表之间是否真正独立，下图展示每方向精简子集的两两 Spearman 相关矩阵，颜色由蓝到红表示从负到正，数值越接近零表示互补性越强，导引读者对比文本、语音、时长 3 类块的关联强度，并注意方向左右两图的块结构差异。

[![原论文 Figure 5：Pairwise Spearman rank correlation (ρ) matrices between metrics selected for the final compact…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-4.png)

*论文图 4：每方向精简子集的两两排序相关矩阵证实跨维度低相关（原论文 Figure 5）。*

左为 X→EN，右为 EN→X，多数跨维度相关绝对值低于 0.50，例如等时代表与等距代表在 EN→X 为 -0.55，在 X→EN 为 0.26，证实语音时长与文本长度捕捉不同失效模式。方向子集构成不同，X→EN 保留 TER、UTMOS 与说话人相似度，EN→X 改用 ChrF++、NISQA-MOS 与能量轮廓相似度，反映源端多样性与目标端合成瓶颈不对称，前者在声学韵律时长上纠缠成块，后者分裂为文本与声学两个簇，单方向评测会漏掉另一方向的关键维度。

### 架构权衡与语言差异在精简维度上如何显现

#### 自动指标揭示的架构互补

公平性前提是理解结论边界的基础。评测使用 FLEURS 官方测试集的 10 个语言与 CVSS 前 1,000 条的 8 个语言对，目标语音统一经 Whisper-Lv3 转写，所有系统输入相同、检查点固定、贪心解码且种子固定。翻译质量以 COMET-DA（神经翻译质量）与词语准确率为核心，自然度在 X→EN 用 UTMOS，在 EN→X 用 NISQA-MOS，说话人与韵律、等时与等距各有代表，下表为 4 类代表系统在 3 组条件下的系统级平均分，相对时长误差越接近零越好，其余越高越好。

| Data | System | COMET-DA (text) | COMET-DA (ASR) | Word Acc. | UTMOS | Spk Sim | RDE | Char Compl. (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | S2TT+TTS | 0.861 | 0.878 | 0.960 | 3.071 | 0.915 | -0.361 | 18.920 |
|  | ASR+MT+TTS | 0.852 | 0.840 | 0.946 | 3.332 | 0.805 | -0.243 | 24.490 |
| FLEURS X→EN |  |  |  |  |  |  |  |  |
|  | SeamL | 0.833 | 0.847 | 0.977 | 3.060 | 0.663 | -0.404 | 24.812 |
|  | Q3O | 0.880 | 0.863 | 0.942 | 3.591 | 0.606 | -0.334 | 24.833 |
| Data | System | Text ChrF++ | COMET-DA (ASR) | Word Acc. | NISQA-MOS | SR Char Sp. | RDE | Char Compl. (%) |
|  | S2TT+TTS | 54.062 | 0.804 | 0.781 | 2.410 | 0.498 | -0.006 | 20.392 |
|  | ASR+MT+TTS | 57.342 | 0.716 | 0.650 | 2.661 | 0.165 | -0.024 | 19.463 |
| FLEURS EN→X |  |  |  |  |  |  |  |  |
|  | SeamL | 49.931 | 0.798 | 0.756 | 3.654 | 0.169 | -0.147 | 21.040 |
|  | Q3O | 51.321 | 0.777 | 0.746 | 4.321 | 0.166 | -0.091 | 18.692 |
| Data | System | COMET-DA (text) | COMET-DA (ASR) | Word Acc. | UTMOS | Spk Sim | RDE | Char Compl. (%) |
|  | S2TT+TTS | 0.809 | 0.784 | 0.933 | 2.882 | 0.889 | -0.391 | 28.881 |
|  | ASR+MT+TTS | 0.646 | 0.641 | 0.966 | 2.890 | 0.779 | -0.327 | 30.603 |
| CVSS X→EN |  |  |  |  |  |  |  |  |
|  | SeamL | 0.814 | 0.803 | 0.965 | 3.131 | 0.524 | -0.437 | 33.292 |
|  | Q3O | 0.838 | 0.839 | 0.941 | 3.492 | 0.608 | -0.421 | 31.101 |

从上表看，翻译质量差距很小，FLEURS 的 X→EN 文本 COMET-DA 在 0.833 至 0.880 之间，CVSS 的 X→EN 在 0.646 至 0.838 之间，而自然度与说话人差距超过 30%。Qwen3-Omni 的 UTMOS 达 3.591 与 3.492，NISQA-MOS 达 4.321，明显领先级联，而两阶段级联的说话人相似度达 0.915 与 0.889，远高于端到端的 0.606 与 0.524。相对时长误差均为负值显示系统性压缩，三阶段级联最接近零，字符合规率普遍低于 33.29%，说明长度控制仍是共性短板。下表转入人类偏好，配音场景以官方配音为参照，展示首选率与总体质量的关系。

| System | Direction | First rate | Second rate | Avg Q9 |
| --- | --- | --- | --- | --- |
| Official dub | JA→EN | 1.00 | 0.00 | 4.99 |
| S2TT+TTS | JA→EN | 0.00 | 0.60 | 3.71 |
| ASR+MT+TTS | JA→EN | 0.00 | 0.30 | 3.57 |
| Q3O | JA→EN | 0.00 | 0.10 | 2.59 |
| SeamL | JA→EN | 0.00 | 0.00 | 1.57 |
| Official dub | EN→JA | 1.00 | 0.00 | 4.95 |
| S2TT+TTS | EN→JA | 0.00 | 0.76 | 2.64 |
| ASR+MT+TTS | EN→JA | 0.00 | 0.24 | 2.01 |
| Q3O | EN→JA | 0.00 | 0.00 | 2.13 |
| SeamL | EN→JA | 0.00 | 0.00 | 1.27 |
| Official dub | Both | 1.00 | 0.00 | 4.97 |
| S2TT+TTS | Both | 0.00 | 0.46 | 3.17 |
| ASR+MT+TTS | Both | 0.00 | 0.30 | 2.85 |
| Q3O | Both | 0.00 | 0.14 | 2.30 |
| SeamL | Both | 0.00 | 0.00 | 1.42 |

配音人类评价显示官方配音在 JA→EN 与 EN→JA 均获 1.00 首选率与 4.99 与 4.95 的总体质量，显著高于所有系统。系统中两阶段级联总体质量 3.71 与 2.64 领先，三阶段次之，Qwen3-Omni 与 SeamlessL 居后，SeamlessL 在两方向总体质量仅 1.57 与 1.27 且首选率为零。原文 Both 聚合行第二偏好率合计为 0.90，原文如此报告，存在字面算术出入，原文未解释。除该印刷细节外，排序与自动指标一致，级联在翻译关键任务占优，端到端自然度优势未能转化为配音偏好，JA→EN 显著高于 EN→JA 暗示目标为日语时合成瓶颈更大。

#### 人类偏好与跨条件稳定性

为跨语言验证上述权衡是否稳定，可观察四系统在 3 组条件下的雷达轮廓，每轴为一个代表性指标，面积越大且越均衡表示综合越强，导引读者先看自然度与说话人两轴的开口方向是否相反，再看翻译轴是否接近重合，最后对比 3 组面板的主模式是否一致。

[![原论文 Figure 2：Models’ performance on key metrics. FLEURS X→EN (left), EN→X (middle), CVSS X→EN (right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-1.png)

*论文图 1：三组条件下四系统在翻译自然度说话人与时长轴上的雷达轮廓对比（原论文 Figure 2）。*

左为 FLEURS 的 X→EN，中为 EN→X，右为 CVSS 的 X→EN，图例中蓝色为 Voxtral 与 Chatterbox 组合，黑色为 Whisper 与 Gemma 与 CosyVoice 组合，绿色为 SeamlessL，橙色为 Qwen3-Omni。像素显示橙色在 UTMOS 与 NISQA-MOS 轴外扩至 3.59 与 4.32，蓝色在说话人相似度轴外扩至 0.91 与 0.89，黑色在相对时长误差轴最接近零，而翻译轴四线接近重合。例外依然存在，例如中图字符合规率绿色略高，但自然度与说话人优势互换的主模式在 3 组面板一致，证实单指标无法代表全局。

### 精简子集稳定性与评价偏差的对照检验

人类验证的另一端是医疗对话，该场景要求术语准确与真实可用性，参考语音缺失故仅比较系统。下表为 ZH→EN、EN→ZH 与合并条件下的首选率与总体质量，总体质量为 5 点量表平均，首选率为该系统被选为最佳的片段比例，数值越高表示越受偏好，可直接检验自动指标能否预测高风险场景的信任排序。

| System | Direction | First rate | Avg Q7 |
| --- | --- | --- | --- |
| S2TT+TTS | ZH→EN | 0.20 | 3.42 |
| ASR+MT+TTS | ZH→EN | 0.60 | 4.24 |
| Q3O | ZH→EN | 0.20 | 3.53 |
| SeamL | ZH→EN | 0.00 | 2.22 |
| S2TT+TTS | EN→ZH | 0.07 | 3.20 |
| ASR+MT+TTS | EN→ZH | 0.80 | 4.29 |
| Q3O | EN→ZH | 0.13 | 3.76 |
| SeamL | EN→ZH | 0.00 | 1.62 |
| S2TT+TTS | Both | 0.13 | 3.31 |
| ASR+MT+TTS | Both | 0.70 | 4.27 |
| Q3O | Both | 0.17 | 3.64 |
| SeamL | Both | 0.00 | 1.92 |

医疗结果中三阶段级联在两方向首选率达 0.60 与 0.80，总体质量达 4.24 与 4.29，Qwen3-Omni 以 0.20 与 0.13 居第二，两阶段居第三，SeamlessL 首选率为零且总体质量仅 2.22 与 1.62，显示专用翻译模块在术语密集场景的价值。自动指标中文本 COMET-DA 在 EN→ZH 与人类总体质量完全单调一致，而医疗术语准确性与真实信任在两方向均无可靠自动预测，构成明确缺口。下表转向自发语音对照，检验说话人与韵律合并是否只是朗读语料的假象。

| Pair (vs. spk_sim) | EN→JA | JA→EN |
| --- | --- | --- |
| AutoPCP | +0.80 | +0.71 |
| Emotion embedding sim. | +0.90 | +0.89 |
| F0 contour sim. | -0.70 | +0.94 |
| Energy contour sim. | -0.70 | +0.66 |
| Mean (embedding-based) | 0.70 | 0.80 |
| \|ρ\| |  |  |

上表为 MELD-ST 上说话人相似度与韵律情感指标的 Spearman 相关，EN→JA 平均绝对值为 0.70，JA→EN 为 0.80，低于朗读基准的 0.85 以上阈值。嵌入类指标如 AutoPCP 与情感嵌入仍保持 0.70 以上，而轮廓类如基频与能量在 EN→JA 转为 -0.70，出现方向性解耦。表现性语料进一步降至约 0.68，形成朗读、自发到表现性依次减弱的链条，说明 6 维经验合并部分源于语料韵律贫乏，但当代语音克隆同步迁移音色与韵律的系统特性也强化了该关联，故保留 8 维概念框架而视 6 维为快照更为稳妥。

稳定性与偏差对照进一步支撑结论。留一语言对照显示精简子集选择重叠率均值达 92.4%，最低 87.5%，排序一致性达 0.94，最低 0.89，替换仅发生在簇内高度相关指标之间。去除文献采用度后每方向至多替换 1 个文本指标，人类相关仍高于 0.85。更换转写后端为多语言与英文模型的对照显示排序稳定，相对时长等结构指标跨语言稳定性在 0.69 至 0.74 之间，神经文本指标在 0.83 以上，耗时从每配置约 10,845 秒降至约 4,300 秒，约 2.5 倍加速且排序保持 0.80 以上，代价是离线设定仍不覆盖延迟与长时漂移。

### 领域相关的选型建议与复现边界是什么

综合人类相关，翻译质量的 COMET-DA 与语义分数在三领域平均绝对相关达 0.82 与 0.79，为跨领域共享核心，而 UTMOS 与 NISQA-MOS 在播客接近零，在配音情感匹配上甚至达 -0.90，说明干净合成可能剥离表现力。配音最强预测为韵律时长类如 AutoPCP、每秒字符比与时长差，播客为长度合规与字符长度比，医疗为文本 COMET-DA 与 BLASER，三者互不通用。紧凑子集回答哪些指标不冗余，领域子集回答哪些不冗余指标在该场景更重要，两阶段流程兼顾成本与效度。

为将上述结论转为可操作步骤，可参考下图的决策流程，起点为待评系统，依次判断领域是否已知与翻译方向，导引读者先走左侧通用压缩路径，再按右侧领域路径补充关键轴，并始终保留共享核心而弱化平均意见分预测，注意左右分支的互补关系。

[![原论文 Figure 10：Practitioner decision flowchart.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-9.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6894789025d8/figure-9.png)

*论文图 9：按领域是否已知与翻译方向选择通用或领域专用指标的决策流程（原论文 Figure 10）。*

像素显示顶部为待评系统，首个菱形判断领域是否已知，未知则进入表格 2 的无监督精简子集，再按 X→EN 补充说话人相似度、TER 与 UTMOS，按 EN→X 补充能量轮廓、ChrF++ 与 NISQA-MOS。已知则进入配音、播客与医疗 3 个分支，分别强调时长重叠、长度合规与文本翻译质量。底部紫色框标明所有路径共享 COMET-DA 与语义分数，并弱化 UTMOS 与 NISQA-MOS，与人类相关排序一致，未出现例外分支。

边界与复现前提须明确。基准以朗读为主，自发与表现性覆盖有限，源端噪声会使干净合成在嵌入上失分，EN→X 仅基于 FLEURS，医疗信任无自动代理，长片段的音色漂移与累积延迟未被评测。实现上全量在单张 A6000 上运行，文本归一化、贪心解码与固定种子保证确定性，神经指标的浮点非确定性约千分之一，低于系统间差距。论文给出仓库地址，附录详列 46 个指标工具、许可与超参，本次未获得可验证的来源绑定，是否可直接运行未经确认，建议按附录核对检查点、采样率与转写后端后再做领域复估。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：所有音频统一至 16 kHz 采样后计算指标，评测片段时长多为 4 秒至 13 秒，医疗片段 8 秒至 14 秒，播客片段 30 秒，配音对白 15 秒至 25 秒，前瞻延迟与实时系数原文未披露，离线整句评测不跟踪延迟类分数。
- **训练与评测数据**：评测使用 FLEURS 官方测试集 10 个语言对与 CVSS 前 1,000 条 8 个语言对，另有人类听测用 MELD-ST 配音 50 个片段，欧洲议会播客 48 个片段与 MultiMed-ST 医疗 40 个片段，无模型训练阶段，仅做系统级平均与排序比较。
- **算力与训练耗时**：全部评测在单张 NVIDIA A6000 48 GB 上运行，系统为 Linux Ubuntu 24.04，100 条样本全量耗时 FLEURS 约 1,597 秒，精简约 689 秒，CVSS 约 1,085 秒对 430 秒，每配置全量约 10,845 秒，精简约 4,300 秒。
- **核心超参数与配置**：所有神经模块采用贪心解码与固定随机种子 42，目标语音重采样至 16 kHz 后由 Whisper-Lv3 转写，文本经统一归一化后计算翻译指标，聚类阈值 0.15，跨组融合阈值 0.70 与轮廓系数 0.25，四项评分等权平均。
- **推理速度与部署开销**：精简子集约 2.5 倍加速且排序保持 0.80 以上，神经指标浮点非确定性约千分之一，低于系统间差距，延迟吞吐与显存峰值原文未披露，离线评测不含实时部署开销。
- **开源产物与协议状态**：论文正文给出 COMPASS 仓库地址并在附录列出各指标工具与许可，本次未获得可验证的来源绑定，代码权重数据是否可直接运行未经确认，建议按附录核对检查点与许可限制后使用。
- **附录与补充材料要点**：附录覆盖 46 个指标工具与检查点，系统清单与推理设置，筛选流程细节，留一语言与文献偏差对照，自发与表现性语料解耦分析，跨语言稳定性，人类问卷与一致性系数，领域推荐与决策流程，以及噪声转写偏差与非朗读局限说明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2194`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2194/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2194.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2194`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次将46个指标统一到8个维度并在1248个系统语言配置上实现可比的离线语音到语音翻译基准框架。

- 核心优势：紧凑10指标子集保持系统排序Spearman相关大于0.80，同时将评价耗时从1597秒降至689秒实现约2.3倍加速。

- 核心优势：配音播客医疗三域人类验证显示领域最优指标与人评相关达0.90以上，而UTMOS与NISQA-MOS接近零或为负。

- 主要短板：人类验证每组相关仅基于4至5个系统，相关系数易取正负1.00且置信区间宽，统计稳定性明显不足。

- 主要短板：基于Whisper-large-v3转写的自循环评测存在偏置，且均为朗读语音及英译外仅FLEURS单语料支撑，公平与泛化受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
