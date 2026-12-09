---
title: "Decoupling Turn-Taking from Semantics: A Decoupled Data Approach for Finite-State-Machine-Based Full-Duplex Dialogue"
date: 2026-11-30
draft: false
description: "针对合成文本难以同时教授自然轮次与可靠语义的问题，本文以真实人人对话学轮次、可配置人机文本保语义并引入来源感知校准损失，在等词元量下将轮次 F1 从 0.3436 提升至 0.6498 并在放量后恢复语义至 64.84 分，代价是词级感知碎片化与更激进的抢话策略。"
tags: ["规则与词典方法", "语音", "全双工语音交互", "轮次切换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "解耦轮次与语义的全双工对话磁带学习"
paper_digest_original_title: "Decoupling Turn-Taking from Semantics: A Decoupled Data Approach for Finite-State-Machine-Based Full-Duplex Dialogue"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.995"
paper_digest_workbench_source_sha256: "6d140c88db8a38d7baa6e45c36cce66e65a5edf1cc2877e15003ca6680a79aa8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.995/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.995.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "全双工语音交互"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对合成文本难以同时教授自然轮次与可靠语义的问题，本文以真实人人对话学轮次、可配置人机文本保语义并引入来源感知校准损失，在等词元量下将轮次 F1 从 0.3436 提升至 0.6498 并在放量后恢复语义至 64.84 分，代价是词级感知碎片化与更激进的抢话策略。"
paper_digest_reader_sections: [{"heading":"半双工等待与合成数据失真如何制约全双工对话","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦数据源与双磁带流水线总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"事件导引的人人对话磁带序列化机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"来源感知校准损失与系统模块实现","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"等词元量约束下的轮次与语义评测表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融诊断长尾校准与数据配比的作用边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Kyoto University"],"name":"Yihang Li"},{"affiliations":["Kyoto University"],"name":"Chenhui Chu"}]
paper_digest_abstract_sha256: "b8d3329c7da59fb417273411bb84555a81477f98aa68d247ca4d9cf137916a12"
paper_digest_sidecars: {"citation.bib":{"sha256":"88f83b9a7f220b253bd64d3e6fe53b371e74ac4ae36a4b4d791b528c05d948f6","url":"/audio-research-portal/client/papers/2026-11-30/conference-73aa913d65055a7496069bcf/citation.bib"},"citation.json":{"sha256":"33cb42a674ac6953a2785f854ae64600d7459819d63f6138aafa8360b4658bcd","url":"/audio-research-portal/client/papers/2026-11-30/conference-73aa913d65055a7496069bcf/citation.json"},"citation.ris":{"sha256":"5ff94236aa910182ba3efa74c3f8982ed4af2540af72c22e082564433aaa3f7a","url":"/audio-research-portal/client/papers/2026-11-30/conference-73aa913d65055a7496069bcf/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5b8b65960908b80fc3317c164aa8703933aee8c08bcc30a8c8903d9d7a001197","url":"/audio-research-portal/client/papers/2026-11-30/conference-73aa913d65055a7496069bcf/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.995"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.995"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.995"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.995/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.995.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "251de53d3dd2d9571bb4a3df1970476fb8f3ae3a3b38383e4e713c290860e7d7"
paper_digest_api_reader_plan_sha256: "2894c1f952f5998a68f47085f80be8291ad4f22f9260096172bee332e525e55a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "99e268cda6b7531129bb2a107753e076fb484d8696822248f8b7720d47acaabd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "aad195aa489cb70ce09d1c0348e822d374a13746946fa892e4d5dce7c98567eb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7326b672017483b3d22dc76c1f21907496a5763b4dc03d7762a09250769adcaf"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5e9b128140ef306a3f864a68fc30b083970e3dd72e2ec65d3739c0ba9e027295"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "84aea229eb81cd5ddb6ea0a12a0a3be953d4c79aeaa473943709cfd752f798b2"
paper_digest_publication_view_derivation_sha256: "47184364a88d58964a14fc1e0873502049847dda1832c1a31a83365b9dd45c7f"
paper_digest_publication_view_article_sha256: "74d16ddbf01a3a5d6c4551d8ee6d38ccdfc5637ab09e82acb76358fa0edb7f13"
---

# 📄 解耦轮次与语义的全双工对话磁带学习

> 英文题目：*Decoupling Turn-Taking from Semantics: A Decoupled Data Approach for Finite-State-Machine-Based Full-Duplex Dialogue*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.995`
> DOI：`10.18653/v1/2026.emnlp-main.995`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.995/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.995.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yihang Li：Kyoto University
- Chenhui Chu：Kyoto University

## 📌 核心摘要

**问题与瓶颈：** 全双工对话要求智能体同时听与说，能处理打断、附和与动态话轮转换。神经有限状态机把双状态机控制与回复生成序列化到单条因果带上，在标准下一词元预测目标下驱动，无需新增参数，并能感知完整话轮历史。但该极简设计把话轮能力全部压在带的文本内容上，而原路线用大语言模型生成的合成转写同时蒸馏话轮与语义。由于基础模型多预训练于结构化无重叠文本，缺乏对真实人人对话中细粒度声学时序动态的建模能力，联合控制真实话轮与丰富语义进一步放大失真，使合成监督难以成立。

**核心思路与方法架构：** 与最接近的合成数据基线相比，本文保留单带序列化与下一词元目标，实质增量是按能力解耦数据源并配套校准目标，用真实人人电话对话学习话轮，用可配置的人机文本对话塑造语义。单条样本沿用户与智能体双通道推进，用户通道经部署中的感知模块转写为带时间戳的细粒度文本块与静音词元，暴露真实识别粒度与误差，智能体通道采用细粒度标准转写以学习干净文本。时间线按暂停合并为话间停顿单元，再划为 7 种话轮事件并结合 2 种发起者形成 14 条确定性映射规则，插入延续与切换词元并拆分自然结束与打断截断两类停止监听词元，经 4 条操作启发式与状态合法性校验编成因果带。人机侧经规则清洗与大语言模型口语改写后赋予平凡轮替结构。源感知校准损失在受限转移词表上做对数几率调整以校准长尾先验，再按来源加权使人人数据主导话轮而人机数据主导语义。感知对比词级流式与话间停顿级流式，认知为 Qwen3-4B，电机为 Kokoro TTS，辅以贪心转移解码与受限词表掩码等实时策略，直击粒度失配与稀有切换被淹没的根因。

**关键实验与核心代价：** 在与合成基线严格等词元量条件下，Faster-Whisper 感知下人人语料平均 F1 从 0.3436 变为 0.6498，VoiceBench 从 53.57 变为 62.14，词级流式感知下 F1 从 0.3025 变为 0.6404，VoiceBench 从 53.57 变为 54.80，显示细粒度感知带来语义代价。消融显示去掉源感知校准损失后 F1 回落至 0.6105 而语义基本持平，混淆矩阵显示稀有切换词元召回明显改善，仅用人人数据语义跌至 18.30，仅用人机数据话轮仅为 0.4170，证实单源无法兼顾。按比例上采样扩大训练后 F1 为 0.6539，VoiceBench 为 64.84，与零样本上限 64.93 差距为原文报告的 0.09，远高于引用报告中端到端 Moshi 的 27.36。双向打断上两感知变体均高于基线，Full-Duplex-Bench 上附和时机与频率及用户附和恢复率占优而暂停处理更激进。评测未含人工主观 MOS，语义用 VoiceBench，双向打断用 Qwen3.5-27B 评判，重叠语义质量部分引用 GPT-4o 评判，端到端首词元发射时延均值为 0.5955 秒，含感知与认知及电机三段开销。

**适用边界与深读导览：** 结论成立于双人英语电话对话与问答助手角色，依赖文本中介带必然压缩连续时间信息，且无法表征韵律与情感，表达力受现成 TTS 约束，智能体通道保留普通人话语风格未经提炼。未覆盖多人对话与角色条件化及噪声环境部署，未验证真实交互听感。欲深究对数几率校准公式与来源加权推导可查方法概述和架构中损失部分，欲核对混合比与阈值敏感性可查实验结果与细节详述，局限的完整承认见局限与问题。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 半双工等待与合成数据失真如何制约全双工对话

全双工对话要求智能体在聆听的同时发声，能够处理打断、短促反馈与说话人轮换，而不是等待一方完全结束才回应。半双工的等待机制虽然实现简单，却破坏了真实交谈的节奏感。自然对话中存在大量重叠、停顿与抢话，精确的进入与让出时机直接影响交互体验。如何在保持语义质量的同时获得自然的轮次控制，成为语音助手走向拟人化的关键矛盾。

当前研究分为端到端与模块化两条路线。端到端直接从交错音频学习表征，延迟低且轮次精细，但强制跨模态对齐常损伤语言模型的语义能力。模块化则为语言模型外挂状态管理，例如分类头或词表内的状态标记。神经有限状态机走得更简洁，它把状态转移与回应内容序列化到同一条因果磁带上，用标准下一词预测完成全双工控制，不增加参数，还能让模型看到完整的轮次历史后再做决策。

这种简洁把全部轮次压力压在磁带文本之上，而原有做法用大模型生成的合成文本同时教授轮次与语义，可靠性不足。基础模型主要见过结构化非重叠文本，难以想象真实对话的细粒度声学时序。若再要求一次生成兼顾逼真轮次与丰富语义，难度进一步放大。合成文本很少出现频繁的话轮更替、短反馈与抢话，也无法复现感知模块的切分粒度与识别误差，因此难以作为真值监督。

本文任务可概括为输入双通道对话音频的时间线，输出插入状态转移标记的因果磁带，标记需如实反映声学轮次动态，文本需保持可懂与连贯。评测沿两个维度展开，轮次在人人对话真值上采用教师强制下的逐步二分类计分，按标记类型算 F1 再跨集合平均，语义采用 VoiceBench 子集的平均分并排除与纯音频不匹配的指令遵循项。所有输入前均拼接同一状态机提示，微调模型用各自感知转写交错输入，零样本上限则用连续纯文本以避免碎片化损伤。

### 解耦数据源与双磁带流水线总览

与既有耦合做法相比，本文的实质增量在于按能力拆分数据源。轮次动态只向真实人人通话学习，语义行为则由可配置的人机文本塑造。两侧各自生成符合状态机格式的磁带，再混合训练同一语言模型。状态机本身保留说话与聆听两种状态，用继续与切换两类标记实现转移，并把自然结束与被打断的聆听切换拆分为两个子类型，以便更精细地控制合成语音是播完还是截断。

为直观把握耦合与解耦的流程差别，可先浏览下图左右两侧的输入来源、变换模块与监督指向。左侧为单路合成文本，右侧为双路真实音频与可配置文本，箭头方向表示磁带生成与能力归属。核对汇合点与图标含义，有助于理解后文按来源分工的损失设计。图中颜色区分轮次与语义两类监督，感叹号强调事件变换为新增关键，拇指图标表示期望保留的能力。

[![原论文 Figure 1：Comparison between the coupled and decoupled data approaches.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a074e5af8a8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a074e5af8a8/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：左侧合成文本耦合监督与右侧真实对话解耦监督的双路径对比（原论文 Figure 1）。*

像素显示左侧上下排列两个对话气泡，上方标注未完成标记，下方为省略号，统一标注为大模型生成的合成文本。黑色箭头向下指向单个磁带节点，再以双向弧线同时指向轮次与语义并汇入状态机。右侧顶部并排蓝色与绿色波形表示真实人人音频，右侧另有蓝绿气泡表示可配置人机文本。下方橙色事件变换框带感叹号气泡生成轮次磁带，紫色风格改写框生成语义磁带，两路箭头共同汇入同一状态机，并分别以橙色与紫色拇指标注期望能力，底部以竖线分隔既有与本文两大区域。

考虑 1 秒左右的双人片段，处理按序推进。用户通道经流式识别切分为带时间戳的词块并插入固定时长静音标记，智能体通道则采用带时间戳的真值文本以学习干净表达。两路先按停顿阈值合并为话语单元，再取并集切分时间线并判定事件类型，随后按发起者查表插入转移标记。原文未披露采样率、帧率与词向量维度等张量细节，仅给出静音时长与切分阈值等时序参数，此处不虚构缺失维度。

### 事件导引的人人对话磁带序列化机制

非对称预处理刻意贴合推理条件。用户通道采用与状态机相同的感知模块转写，保留细粒度时间戳与固定时长静音标记，使语言模型见到真实的切分粒度与识别误差。智能体通道则采用细粒度时间戳真值文本，确保模型学习干净表达而不模仿识别伪影。文本块尽量保持词级，以支撑后续精确的事件切分。过滤阶段剔除词错误率超过 0.3 的对话，以去除破损音频与通道间串音。停顿切分取 32 毫秒，单枚静音标记代表 0.64 秒，短反馈判定上限为 1 秒。

事件分类先把各通道相邻块按停顿阈值合并为话语单元，再取双通道边界并集得到离散时间线。参照既有标注体系，单人语音分为话轮更替与话轮延续，分别对应持有者是否变化。静音分为轮内停顿与轮间间隙，重叠语音则按词表与时长判为伴随性短反馈，按是否成功夺得话轮判为抢话成功与抢话未遂，共计 7 类。发起者定义为触发前段转移的行动方，轮间间隙的发起者记为前段持有者，为后文查表提供第二维度。

序列化阶段把 7 类事件与两类发起者组合为 14 条确定性映射。例如话轮更替在用户发起时插入自然结束的聆听切换并接用户文本，在智能体发起时插入说话切换并接智能体文本。话轮延续则用继续标记维持状态，停顿与间隙插入静音标记，重叠段则同时保留双方文本并按因果先后排列智能体文本在前。编译时遵循 4 条启发，首块后紧跟治理性转移标记、后续块用继续维持、重叠时智能体在前、静音仅保留于聆听区间。边界相邻的两枚转移标记按前后状态对折叠为单枚，自然与打断子类型由含该类标记的一侧继承，打断优先。

为保障合成语音的韵律质量，连续智能体文本经标点模型合并为从句粒度，该粒度被视为兼顾自然度与可控性的最细切分，从句边界补入说话继续标记，并按状态机约束校验序列合法性。人机侧采用三阶段流程，先按规则清洗超文本标记、角色交替、代码公式与过长上下文，再用两阶段提示词先判别是否适合口语化再改写为自然口语，最后过滤过长轮次与残留标记符号。随后同样按从句切分，轮次交替处插入切换标记，轮内从句间插入继续标记，形成结构平凡但语义可靠的磁带。

### 来源感知校准损失与系统模块实现

联合训练面临双重挑战，一是状态转移标记呈极端长尾，继续标记数量远超关键切换标记，标准交叉熵易将其边缘化。二是两路磁带监督价值不对称，人人磁带轮次权威但语义含噪，人机磁带语义可靠但轮次结构平凡。训练采用选择性掩码，仅对智能体回应与转移标记计算损失，屏蔽提示词与用户文本。损失按标记类型与数据来源划分为 4 个象限，分别对应回应与转移在两类来源中的不同定位。

为量化长尾偏斜的严重程度，可先查看下表在合成磁带与两种感知粒度下的标记占比。注意继续标记与切换标记的数量级差异，以及回应文本占据的整体比例，再思考为何需要对受限词表做先验校准。同时对比词级与短语级感知下继续聆听占比的变化，有助于理解碎片化对语义的潜在影响。

| Token | Synthetic | Real HH Faster- Whisper | Simul- Streaming |
| --- | --- | --- | --- |
| [C.LISTEN] | 0.91% | 8.75% | 13.77% |
| [C.SPEAK] | 8.31% | 10.63% | 10.42% |
| [S.LISTEN.I] | 0.17% | 0.77% | 0.53% |
| [S.LISTEN.N] | 0.99% | 2.83% | 2.38% |
| [S.SPEAK] | 1.24% | 3.66% | 2.97% |
| Response | 88.38% | 73.37% | 69.93% |
| Total | 100.00% | 100.00% | 100.00% |

表中合成磁带的回应文本占 88.38%，状态切换 3 类合计仅 2.40%，真实人人磁带在短语级感知下回应占 73.37%，切换合计为 7.26%，词级感知下回应占 69.93%，切换合计为 5.88%。受限词表内继续标记合计占比分别达 70% 以上，词级感知更升至 80% 左右。词级感知把继续聆听从 8.75% 推高至 13.77%，定量印证了频繁插标记造成的碎片化。合成磁带极少复现换轮与重叠，因而切换占比最低，这正是解耦数据源的直接动机。

系统从零搭建多语言感知、认知与合成模块。感知对比两种同主干方案，词级流式识别时间分辨率高，短语级结合静音检测的方案语义更连贯。认知采用 Qwen3-4B 并扩展转移标记、静音与角色前缀词表，合成采用从句级输入首音频延迟较低的方案。推理对转移标记贪心解码以避免采样噪声，对回应内容保持采样多样性，并以状态合法掩码兜底。控制器采用有界前视平衡空隙与算力浪费，打断时按继续、截断与自然结束 3 类重写磁带。训练在 4 张 NVIDIA RTX A6000 上以批大小 256 与上下文 1,024 进行，混合比为人人比人机 1 比 1，内部 Fisher 比 Switchboard 为 4 比 1，校准温度取 1，来源权重取 0.6。

### 等词元量约束下的轮次与语义评测表现

评测在严格控制词元总量的前提下展开，以保证与合成对照的公平对比。轮次以人人语料为自然真值，在教师强制下把每步预测视为独立二分类，按转移标记类型算 F1，先在集合内平均再跨 Switchboard 与 Fisher 平均。语义采用 VoiceBench 中 4 个与纯音频相容的子集平均，排除指令遵循项。微调模型用各自感知转写交错输入，零样本上限用连续纯文本转写，以避免碎片化低估其语义能力。所有输入前拼接同一状态机提示，延迟另按首音频发射时延拆解。

#### 词元量受限下的主对比

为核对解耦方案相对合成对照的收益与各消融分支的分工，可先查看下表在短语级感知下的轮次分数与语义分数。注意本方法、去校准损失、仅用人人、仅用人机与合成对照五行的两列数值，再对比轮次与语义的此消彼长。该表词元总量受限，混合比固定，因而差异可归因于数据来源与损失设计而非数据规模。

| Configuration | F1 ↑ | VB ↑ |
| --- | --- | --- |
| Ours | 0.6498 | 62.14 |
| w/o SAC loss | 0.6105 | 62.19 |
| HH only | 0.6182 | 18.30 |
| HA only | 0.4170 | 63.15 |
| Synthetic only (NFSM) | 0.3436 | 53.57 |

本方法轮次 F1 为 0.6498，语义为 62.14 分，较合成对照的 0.3436 与 53.57 分提升明显。去除校准损失后轮次降至 0.6105，语义为 62.19 分基本持平，说明校准主要改善轮次。仅用人人数据时轮次为 0.6182 但语义跌至 18.30 分，仅用人机数据时语义达 63.15 分但轮次仅 0.4170 分，表明单一路数据无法兼顾两者。在所展示行中，轮次以本方法 0.6498 为最高，合成对照 0.3436 为最低，语义以仅用人机 63.15 分为最高，仅用人人 18.30 分为最低。

#### 放量混合与混淆矩阵诊断

为判断放量后语义能否恢复至基础模型水平，可查看下表零样本上限、端到端参照与本方法受限子集及成比例放量混合的对比。注意语义列从 27.36 分到 64.93 分的跨度，以及本方法放量前后两行的变化幅度。该对比保持混合比不变，仅通过过采样补齐小规模语料，因而可观察规模效应。

| Configuration | F1 ↑ | VB ↑ |
| --- | --- | --- |
| Qwen3-4B (zero-shot) | 0.1200 | 64.93 |
| Moshi | — | 27.36 |
| Token-matched subset | 0.6498 | 62.14 |
| Proportionate upsampling | 0.6539 | 64.84 |

成比例放量后轮次从 0.6498 微升至 0.6539，语义从 62.14 分升至 64.84 分，与零样本上限 64.93 分仅差 0.09 分，可视为基本恢复基础模型的语义能力。作为参照，端到端 Moshi 在同一子集上为 27.36 分，明显更低，与既有观察一致，即端到端全双工常以语义为代价。放量通过过采样补齐小规模语料并保持既定分布，因而增益可归因于数据规模而非配比漂移。

为理解校准损失如何缓解长尾压制，可先浏览下图左右两幅混淆矩阵的对角线深浅与非对角分布。左侧为标准交叉熵，右侧为来源感知校准损失，行表示真值，列表示预测，颜色越深表示比例越高。重点对比 3 个切换标记行的对角格变化，以及回应行的稳定性。

[![原论文 Figure 3：Confusion matrices for state transition and response tokens on Switchboard with the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/699c64802084/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/699c64802084/figure-2.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 3（出版显示裁切）。

*论文图 2：标准交叉熵与来源感知校准损失下的状态转移混淆矩阵对比（原论文 Figure 3）。*

像素显示左侧切换行大量误入继续列，例如自然结束的聆听切换有 75.58% 被判为继续说话，打断切换有 47.67% 被判为继续说话，说话切换有 43.38% 被判为继续聆听。右侧校准后打断切换对角从 43.57% 升至 75.10%，自然结束从 10.35% 升至 70.56%，说话切换从 55.72% 升至 66.83%，而继续说话从 94.83% 降至 57.49% 并分流至自然结束 35.77%。回应行两侧均保持 99.80% 左右，说明校准未损伤文本生成。继续聆听对角从 89.77% 降至 85.02%，部分让渡给说话切换 14.36%，呈现召回提升而精确率下降的典型形态。

### 消融诊断长尾校准与数据配比的作用边界

消融围绕损失权重、数据配比、感知粒度与模型规模展开，全部在词元总量受限下对比，以分离设计选择的影响。校准损失的来源权重控制两类能力的倾斜，混合比决定轮次与语义的此消彼长，感知粒度决定时间分辨率与语义连贯的矛盾，模型规模则检验磁带模式对容量的需求。下图两组曲线分别对应配比热图与权重扫描，可与数值表交叉印证。

#### 配比热图与权重扫描

为观察人人比人机与 Fisher 比 Switchboard 2 维配比的影响，可先查看下图左右热图的颜色深浅与格内数值。左侧为轮次分数，右侧为语义分数，横轴为内部语料比，纵轴为人人比人机比，深色在两侧分别代表更高分数。注意纵向变化是否单调，以及横向是否存在明显趋势。

[![原论文 Figure 4：Impact of dataset mixture ratios on model performance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1d94b0b28d41/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1d94b0b28d41/figure-3.png)

> **图片来源：** 原论文 PDF 第 15 页 Figure 4（出版显示裁切）。

*论文图 3：人人比人机与内部语料比两维配比对轮次与语义的影响热图（原论文 Figure 4）。*

像素显示左侧轮次热图随纵轴人人占比增加而总体走高，例如中间列从 0.6255 经 0.6526 至 0.6404，右列从 0.6189 经 0.6363 至 0.6612，虽有个别波动但方向一致。右侧语义热图则随人机占比增加而走高，底层 0.5 行多在 62 分以上而顶层 2.0 行多在 60 分左右，但末列底层降至 60.79 分构成例外。横轴内部比无一致趋势，4.0 列在中间行取得轮次峰值 0.6526，但他列并未同步最优，因此原文取 1 比 1 与 4 比 1 为折中而非全局最优点。

为理解来源权重取值的权衡，可查看下图随权重系数增大的 4 条曲线走势。左侧纵轴为轮次分数，右侧纵轴为语义分数，横轴为权重系数，图例区分轮次、语义、精确率与召回率，注意双纵轴方向均为向上更优。重点观察召回与精确率的背离，以及轮次与语义的反向变化。

[![原论文 Figure 5：Impact of α in the SAC loss.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/170db41a227a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/170db41a227a/figure-4.png)

> **图片来源：** 原论文 PDF 第 15 页 Figure 5（出版显示裁切）。

*论文图 4：校准权重系数变化时的轮次语义与召回精确率走势（原论文 Figure 5）。*

像素显示红色召回曲线随权重增大先升后持平，绿色精确率曲线持续下行，蓝色轮次分数缓降，紫色语义分数缓升。召回升而精确率降的背离与语言模型最大似然偏向召回的既有观察一致。原文据此取 0.6 为折中，既保留语义回升又避免轮次精确率过度下滑，而非任一单项的最优点。

#### 粒度规模与打断补充

感知粒度呈现清晰矛盾，短语级感知的语义明显高于词级感知，而轮次分数两者接近，原因是词级输出被频繁交错的转移标记高度碎片化，挑战语义理解。模型规模方面，语义随 1.7B 至 4B 至 8B 单调提升，轮次在 4B 处达峰，原文推测大模型拟合高度专门化的磁带模式需更多努力。双向打断复刻既有协议，机器打断用户 F1 从 0.7203 升至 0.7698 与 0.7786，用户打断机器回应率从 0.7260 升至 0.8037 与 0.8367，表明事件监督与校准损失在重叠场景的收益不限于平均分数。

### 假设边界未验证条件与复现核对

单条因果磁带必然压缩连续时间信息。双通道并行音频被展平为离散标记顺序时，虽通过因果时延与状态对折叠维护了时序一致性，仍会丢失精细的相对时差与重叠细节。事件切分依赖停顿阈值与词表启发，对模糊边界与非典型重叠的鲁棒性仍需检验，阈值外推到新语域时可能需要重新校准。

#### 信息与角色假设边界

韵律、情感与音质等副语言信息无法承载于文本中介的磁带之上，合成语音的表现力受限于现成合成模块。本工作聚焦轮次自然度，未开展感知层面的听感研究。附和性短反馈的词表判定与时长上限均为启发式，难以覆盖开放场景的多样实现，外部评测中暂停处理的接管率偏高也反映了偏激进的抢话策略，而非严格意义的缺陷，保守策略则会在平滑换轮上付出代价。

人人语料保留了普通参与者的智能体侧原文内容，其回应风格未必符合语音助手的期待。若改写该侧文本可能扰动双通道的时间对齐，进而损伤来之不易的轮次动态，原文因此保持原样并将可控改写列为未来方向。语料仅覆盖双人问答，多人场景与角色条件对话尚未验证，相关扩展仍需新的数据与评测支撑。

#### 实时性核对与选型建议

为核对系统能否维持实时响应，可查看下表首音频发射时延按感知、认知与合成 3 段拆解的均值、中位与 90 分位。注意 3 段各自的量级与合计是否满足交互要求，再结合前文感知粒度的语义差距思考选型。若需部署，应优先权衡延迟、语义与打断及时性的相对重要性。

| Component | Mean (s) | P50 (s) | P90 (s) |
| --- | --- | --- | --- |
| Perception | 0.1689 | 0.1226 | 0.3347 |
| Cognitive | 0.2786 | 0.2669 | 0.4357 |
| Motor | 0.1481 | 0.1371 | 0.2024 |
| Total | 0.5955 | 0.5312 | 0.9105 |

表中感知均值 0.1689 秒，认知 0.2786 秒，合成 0.1481 秒，合计均值 0.5955 秒，中位 0.5312 秒，90 分位 0.9105 秒，表明短语级方案具备实时交互能力。原文称代码与模型将公开，但本次未发现可验证的公开链接，应视为尚未公开，复现需依赖附录提示词、重建参数与阈值自行搭建。工程上若语义优先宜选短语级感知，若打断及时性优先再考虑词级并接受语义损失，来源权重维持 0.6 附近，混合比维持 1 比 1 为稳妥起点。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，单枚静音标记代表 0.64 秒，话语单元停顿阈值 32 毫秒，短反馈判定上限 1 秒，感知为词级流式与短语级结合静音检测两档，合成采用从句级输入
- **训练与评测数据**：人人对话采用 Fisher 与 Switchboard，内部比例 4 比 1，人机文本采用 ShareGPT 经规则过滤与大模型口语改写，混合比例人人比人机 1 比 1，另以 1,500 组合成对话复现既有方法作对照，划分多为 7 比 1 比 2，Fisher 验证集比例压缩
- **算力与训练耗时**：4 张 NVIDIA RTX A6000，批大小 256，上下文长度 1,024，词元量受限组至多 300 轮早停，成比例放量组至多 700 轮早停，优化器 AdamW，权重衰减 0.01，峰值学习率 1.0 × 10 的负 5 次方，预热比例 0.03
- **核心超参数与配置**：校准温度取 1，来源权重取 0.6，混合比人人比人机 1 比 1，内部 Fisher 比 Switchboard 为 4 比 1，词错误率过滤阈值 0.3，上下文 1,024，线性计划带预热
- **推理速度与部署开销**：首音频发射时延合计均值 0.5955 秒，中位 0.5312 秒，90 分位 0.9105 秒，其中感知 0.1689 秒，认知 0.2786 秒，合成 0.1481 秒，转移标记贪心解码并设状态合法掩码，控制器采用有界前视
- **开源产物与协议状态**：原文称代码与模型将公开，本次未发现可验证的公开链接，应视为尚未公开，复现需依赖附录提示词与重建参数自行搭建
- **附录与补充材料要点**：附录给出合成对照重建参数，状态标记分布，边界合并规则，成比例过采样计数，混合比例与权重与模型规模分析，双向打断与完整外部评测及延迟拆解

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.995`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.995/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.995.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.995`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：等词元量下Faster-Whisper感知F1从0.3436提升至0.6498，VoiceBench从53.57恢复至62.14，上采样后达64.84接近64.93上限。

- 核心优势：提出7种事件结合2种发起者的14条确定性映射、非对称预处理与受限转移词表对数几率校准公式，推导完整可核对。

- 核心优势：在两种感知粒度下均设去SAC损失与单源直接消融，证实单源无法兼顾且稀有切换词元召回明显改善。

- 主要短板：评测未含人工主观MOS，语义依赖VoiceBench自动基准，双向打断依赖Qwen3.5-27B评判且重叠语义部分引用GPT-4o评判，无真人盲测支撑。

- 主要短板：以贪心转移解码与实时策略宣称实时低延迟，但仅报告首词元发射时延均值0.5955秒，未给实测RTF、前瞻帧延迟与测试硬件规格。

- 主要短板：有限前视界K具体取值未说明，批量学习率调度上下文长度训练时长硬件等关键配置缺失，合成基线解码设置未披露影响严格复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
