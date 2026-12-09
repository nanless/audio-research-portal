---
title: "Can Your Agent Read the Source Faithfully? Benchmarking MLLM Agents on Source-Grounded Multimodal Retrieval"
date: 2026-12-03
draft: false
description: "针对智能体绕过原始文件而拼凑二手信息的问题，RDQA 以 1,350 个必须检索定位的问答与参数泄漏率度量揭示最优通用组合仅 24.0% 调整后准确率，而强制先定位再作答的参照流程可达 41.1%，代价是推理层仍弱且结论依赖实时网页与单次运行。"
tags: ["基准测试", "基准设计", "工具增强与约束解码", "通用多模态问答", "统一多模态检索"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "智能体能否忠实读源：原始多模态检索评测"
paper_digest_original_title: "Can Your Agent Read the Source Faithfully? Benchmarking MLLM Agents on Source-Grounded Multimodal Retrieval"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1855"
paper_digest_workbench_source_sha256: "0b83f6d159d374d379aed7fa0820f5c224affe55a38eeb2d4f271d325825fe88"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1855/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1855.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "统一多模态检索"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对智能体绕过原始文件而拼凑二手信息的问题，RDQA 以 1,350 个必须检索定位的问答与参数泄漏率度量揭示最优通用组合仅 24.0% 调整后准确率，而强制先定位再作答的参照流程可达 41.1%，代价是推理层仍弱且结论依赖实时网页与单次运行。"
paper_digest_reader_sections: [{"heading":"二手摘要为何仍让联网智能体答错原始拨款","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"1,350 个问答如何覆盖三模态与二十个场景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"九类能力与泄漏率如何界定认知复杂度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"参照流程如何强制先假设位置再校验","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"通用组合仅 24.0% 而参照流程达 41.1%","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"文件探测与网页片段构成两条泄漏通路","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单次运行与保守计数框定结论边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Texas at Arlington"],"name":"Wentao Gao"},{"affiliations":["East China Normal University"],"name":"Shizhou Huang"},{"affiliations":["Georgia Institute of Technology"],"name":"Junling Zhuang"},{"affiliations":["University of Texas at Arlington"],"name":"Advitya Garg"},{"affiliations":["University of Texas at Arlington"],"name":"Mohammad Hasibur Rahman"},{"affiliations":["University of Texas at Arlington"],"name":"Mengliang Zhang"},{"affiliations":["Meta","Work done independently of the author’s role at Meta","University of Texas at Arlington"],"name":"Qin Qin"},{"affiliations":["Hark","Work done independently of the author’s role at Meta","East China Normal University"],"name":"Yu Yu"}]
paper_digest_abstract_sha256: "c8e9c8bc94446bf8b8870507b74ea519d03b266c2d4e2c1f604f073d94fa60f6"
paper_digest_sidecars: {"citation.bib":{"sha256":"8d79d6402e2fdad0e461ba91a5116b9f478e30a4163cde522919c5eac6932950","url":"/audio-research-portal/client/papers/2026-12-03/conference-b3862aa1f5568d3a7bc97f41/citation.bib"},"citation.json":{"sha256":"7ec7be1feab01b4167e42cc2de0db0a2c08acfca7bae76c518cf2b8d725f191b","url":"/audio-research-portal/client/papers/2026-12-03/conference-b3862aa1f5568d3a7bc97f41/citation.json"},"citation.ris":{"sha256":"9d6911de9fdc0e9067d74bca3a3f21546a80155b965cac105c6cf038a33c65a9","url":"/audio-research-portal/client/papers/2026-12-03/conference-b3862aa1f5568d3a7bc97f41/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e7c90bd5ce0eea934ec77d678a689a0c5edeeaecab3852a18fc26a447906ea36","url":"/audio-research-portal/client/papers/2026-12-03/conference-b3862aa1f5568d3a7bc97f41/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1855"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1855"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1855"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1855/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1855.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "342ab70f7bb9e57d640348292e49114e6d1364703900785a8f6fdbf24c0b49b7"
paper_digest_api_reader_plan_sha256: "2f6ece8c189ba43090aaa1cba7d0859f7642c1bd5be3c5b4c4fef3b5f9125291"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e32d0e35d291a710d6ae78292dd672344df68c8a00eaab544cb25d11a6b32db8"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "64a3ba5325c5b31184f6695f5085938048fb78e105117e9ccfc0ff86f01f8aa8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "88416cfd6a2e99c7d5348679d6d1d1a79605656447eb3173186f5fe1e7167f94"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "093a46e2734118cbf8dc1ae2f8dd6bf20c37577a1db978640e722e8913d3e6fd"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 智能体能否忠实读源：原始多模态检索评测

> 英文题目：*Can Your Agent Read the Source Faithfully? Benchmarking MLLM Agents on Source-Grounded Multimodal Retrieval*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1855`
> DOI：`10.18653/v1/2026.emnlp-main.1855`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1855/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1855.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)；[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.1/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Wentao Gao：University of Texas at Arlington
- Shizhou Huang：East China Normal University
- Junling Zhuang：Georgia Institute of Technology
- Advitya Garg：University of Texas at Arlington
- Mohammad Hasibur Rahman：University of Texas at Arlington
- Mengliang Zhang：University of Texas at Arlington
- Qin Qin：Meta；Work done independently of the author’s role at Meta；University of Texas at Arlington
- Yu Yu：Hark；Work done independently of the author’s role at Meta；East China Normal University

## 📌 核心摘要

**问题与瓶颈：** 输入为自然语言查询与约束，输出为必须严格 grounded 于开放网络原始文件的简洁答案，中间要求定位正确的 PDF、视频或音频源并解析出页码、表格行、时间戳或音频片段。现有文档、视频与音频理解评测多直接提供源文件，检索增强评测多假设语料已预先分块建索引，通用智能体评测又允许用网页文本作答，因而无法检验完整的搜索、下载解析与细粒度定位链路。文中 Hamilton FY2025 预算实例显示智能体自称核验官方报告，实际仅引用高层网页而返回聚合基建金额，正确答案应为报告中独立的 Infrastructure 条目，根因是实体消歧、源路由与证据定位失效被次级摘要掩盖，加之参数记忆过时或幻觉未被抑制。

**核心思路与方法架构：** 与最接近的 GAIA 与 RAG 评测相比，增量是把评测对象改为统一的原始数据检索抽取管线并引入泄漏度量，保留开放网络与工具调用的真实约束。本文对文档用页索引与片段、视频与音频用起止秒数记录证据。RDQA 包含 1350 个问题，覆盖文档、视频与音频 3 种模态、20 个现实场景与 9 个能力族，L1 为单点抽取，L2 为多点操作，L3 为多步推理验证，标注记录文件 SHA-256 哈希、下载链接、金证据与多表述答案变体，并经第二标注者独立复答与复核者排查网页明文泄漏。评分采用归一化精确匹配与 Claude Sonnet 4.5 语义等价二值判断取最大，PLR 仅当轨迹证明下载了哈希或原始链接一致的文件并调用解析工具才记为真正检索，RDQA-Skill 则以范围收窄、定向工具调用与反思校验强制先看原始媒体再作答。

**关键实验与核心代价：** 在 RDQA 的 1350 题开放网络沙箱评测中，4 名人类平均准确率为 57.5%，显著高于参评智能体中调整准确率最高的 Hermes Agent + Gemini 3 Flash 的 24.0%，后者 PLR 为 29.0%。过程感知的 RDQA-Skill + GPT-5.2 在同一评测上调整准确率达到 41.1%，高于上述最强通用智能体的 24.0%，且 PLR 为 2.4%，低于参评智能体中次低的 OpenClaw + Kimi K2.5 的 20.1%，后者调整准确率为 21.4%。代价侧表现为泄漏极高时原始分数虚高，OpenClaw + Qwen3.6 Plus 的 PLR 高达 96.0% 而调整准确率仅为 0.5%，Hermes Agent + Claude Opus 4.6 的 PLR 为 89.0% 而调整准确率仅为 2.8%，闭书对照中 6 个基座准确率至多为 0.2%，证实题目难以仅靠参数记忆作答。单样本成本抽查显示 PDF 为 0.020 美元，音频为 0.031 美元，视频因 80 次逐帧 OCR 达到 0.527 美元，音频 AIE 与 AMO 在 RDQA-Skill 下分别达到 60.0% 与 42.5%，论文称其他通用配置在对应两列均未超 28%。

**适用边界与深读导览：** 结论成立前提是源链接可访问、轨迹完整记录搜索查询、访问链接、下载文件与工具输入输出，且 PLR 按 SHA-256 或金链接严格匹配，合法替代源也会被计为泄漏，因此调整准确率应理解为 grounded 能力的下界，不可访问条目将从计分中剔除。人类 57.5% 的中等上限与 L3 推理在人类亦仅约 42.8% 的表现说明任务具有内在难度而非标注噪声，深究 PLR 与调整准确率公式、9 族 3 级复杂度定义与两阶段评分提示可查阅下方方法与实验章节对照表 3、表 4 与附录分类表理解。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Dextergao14/RDQA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 二手摘要为何仍让联网智能体答错原始拨款

多模态智能体已能搜索网页、点击链接与调用工具，但在真实信息搜集里，关键数字往往不在索引文本中。政府预算 PDF 的部门分配表、技术手册的参数页、视频帧里的比分牌与滚动字幕、财报电话录音中的口头指引，都要求先找到正确的原始文件，再解析并定位到页码、行格或时间戳。只看摘要页或依靠记忆作答，容易混淆实体与口径，难以给出可核查的答案。

为看清这类错误的完整链条，可先浏览第一幅失败案例截图的左右分栏。左侧为提问框、模型自述与最终答案，右侧为来源列表与摘要片段。阅读时可先对照问题中的城市与年份，再核对模型引用的网页标题与金额措辞，下文将结合像素中的具体数字解释错位所在。

[![原论文 Figure 1：An RDQA failure example.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-1.png)

*论文图 1：汉密尔顿预算问答失败案例，模型引用合并口径网页而非原始报告（原论文 Figure 1）。*

像素显示提问要求给出汉密尔顿 FY2025 预算报告中分配给基础设施的金额并附证据。模型自称将核对原始报告，却引用官网 2025 Tax 与 Rate Budget 页面，给出 655 million 美元，依据是基础设施与交通提升合并口径的历史性投资表述。右侧来源栏列出 10 个条目，多为 hamilton.ca 的 2 级页面。原文指出正确答案应为俄亥俄州汉密尔顿报告中的独立基础设施项 12.5 million，错误源于实体消歧与来源路由同时失效。

#### 找源解析定位缺一不可

论文把任务拆为 4 个阶段。第一步是来源路由，要求在开放网络中找到目标原始文件，绕开新闻综述与聚合页。第二步是工具调用，按需下载或缓冲并解析文件，如文本提取、视频帧采样与音频转写。第三步是细节定位，在页、表、帧或音频段中锁定证据。第四步是参数抑制，要求答案严格来自检索片段，不依赖记忆中的旧知识。

#### 已有评测为何覆盖不了这条流程

已有文档问答多直接提供源文件，视频理解侧重发生了什么而非读出帧中数值，检索增强评测则假设语料已建好索引。通用智能体评测虽涉及网页操作，但多数题目仍可用网页文本作答。RDQA 反转假设，要求实时检索未索引的原始文件，并用过程记录核查是否真正取证，从而暴露只看摘要的捷径。

### 1,350 个问答如何覆盖三模态与二十个场景

RDQA 共收集 1,350 个源文件与等量问答，覆盖文档、视频与音频 3 种来源模态，以及政府预算、采购招标、财报电话、赛事转播等 20 个任务场景。每个条目由标注者按源文件一对一编写，记录文件 SHA-256 哈希与下载地址、金色证据的位置元数据与多种答案变体，并由第 2 名标注者仅凭源文件独立复答，以确认证据可定位且答案正确。

为建立端到端的数据印象，可先看第二幅三栏示例图的纵向流程。左中右分别对应文档、视频与音频问答，每栏自上而下给出问题、来源检索、细节定位与证据获取。阅读时可注意三栏答案形态的差异，下文将结合像素中的表格、胶片与波形说明输入输出定义。

[![原论文 Figure 2：Sample questions of RDQA.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-2.png)

*论文图 2：三模态问答示例与检索定位取证流程示意（原论文 Figure 2）。*

像素左侧文档栏提问汉密尔顿最新预算中基础设施拨款，中间展示 FY2025 Budget Report 第 17 页部门分配表，其中基础设施行为 12.5，答案为 12.5 million。中间视频栏提问 YouTube 视频 Epitaph 2 在 3:53 人物离开前拿起何物，胶片显示弯腰拿包与背红包离开 3 帧，答案为红色背包。右侧音频栏提问 Snowflake 最新财报电话收入增长主因，波形从 0:00 延至 0:08，转写区分 2 位说话人，答案为云服务分部。

#### 输入输出与两阶段计分

每道题输入为自然语言问句与约束，不提供源文件与答案。智能体需输出结构化 JSON，包含简洁答案与证据位置，如文档零基页码与片段，或视频与音频的起止秒数。计分先做归一化精确匹配，覆盖数值、日期与标识符的格式差异，未通过者送交 Claude Sonnet 4.5 作语义等价二值判定。人类审计覆盖全部裁判决定，一致率为 100.0%，故报告分数不受裁判噪声影响。

为保证必须检索，标注偏好长尾实体与细粒度数值，在同一文件中埋入多个形近干扰值，并引用页码与时间戳等训练记忆无法猜中的坐标。评审逐题核查证据定位是否准确，以及是否存在可直接给出答案的网页文本，不合格则修改或丢弃。闭卷对照进一步验证，禁用工具后 6 个主干模型的准确率最高仅 0.20%，接近于零。

### 九类能力与泄漏率如何界定认知复杂度

论文把每道题定义为 4 段式流程。先在开放网络中定位目标原始文件并绕开二手摘要与新闻转述，再选择并执行对应解析工具以完成下载缓冲与内容解析，如文本抽取、帧采样、转写与表格读取，随后在页码、表格行、视频时刻或音频段上定位细粒度证据，最后严格依据取回证据作答并抑制参数记忆。该流程覆盖政府预算、采购文件、财报、手册、赛事转播与录音等 20 种现实场景，共 1,350 个问题与同等数量来源文件，每题要求提供哈希与来源地址及定位元数据。每题由标注者按单点、多点或多步目标编写自然问法并附多种写法变体，第二标注者仅用指定文件独立作答以确认可定位，评审者再核对证据定位并排除网络已有明文答案的题目，不合格改写或丢弃。

能力划分沿模态与复杂度构成 3 乘 3 矩阵。首字母 D、V 与 A 分别表示文档、视频与音频，后缀表示操作类型。第一层为单点抽取，复杂度记为 \(Θ(1)\)，只需读出单个值，如预算表中的基础设施数额、单帧画面文字或单句语音事实。第二层为多点操作，复杂度记为 \(Θ(k)\)，需扫描多点并做一次聚合，如选最高预算部门、跨帧计数或跨段核对前后说法是否一致。第三层为推理验证，复杂度记为 \(Θ(n)\)，需多步组合且答案不逐字出现，如跨节规则应用与闭式推断。

#### 文档视频与音频的子类分工

文档侧抽取区分逐字短语、标识符、元数据、数值属性、类别属性、时间属性与关系属性，多点侧区分极值选择、计数、单条件筛选、复合条件筛选、枚举、排序与单源验证，推理侧区分派生计算、链式筛选、跨节规则应用与闭式推断。视频侧区分抬头叠加文字、实物嵌入文字、标题卡、滚动查找与单步查找，多点侧强调跨帧枚举计数极值与变化点检测及一致性核对，音频侧区分语音事实、非语音事件与边界定位，多点侧强调跨段枚举计数极值与定位及一致性核对。所有第三层答案限定为闭式，只接受数字、命名实体、日期、短判定或枚举选择。

#### 轨迹核查与两阶段评分过程

为区分答对与忠于来源，论文要求智能体记录完整轨迹，包括检索词、访问地址、下载文件与工具输入输出。若某题回答正确则正确标记为 1，否则为 0，若轨迹能以 SHA-256 哈希或金色来源地址证明下载并解析过目标文件则检索标记为 1。参数泄漏率定义为正确题中未真正取证的占比，越低越好，调整后准确率等于原始准确率乘以 1 减去泄漏率。评分先做归一化精确匹配，失败再交由语言模型评判语义等价并经人工审计校准。评测在隔离容器中进行，仅提供检索浏览下载与媒体解析工具，基准资产存于独立评分主机。人类参照由 4 名高年级本科生与研究生在相同开放条件下完成全部题目，需同时提交答案、来源地址与证据，平均准确率为 57.5%，第一层为 76.2%，第二层为 63.9%，第三层为 42.8%。

### 参照流程如何强制先假设位置再校验

轨迹分析显示高原始分数多来自捷径，视频与音频尤甚，智能体常用搜索片段与聚合页替代逐帧检查与转写。为给出可复现的参照点，论文在 Hermes 框架上扩展出参照流程 RDQA-Skill。该流程不新增模型训练，只约束框架的行为顺序，要求每一轮都先形成位置假设，再调用针对性工具并接受置信度反思。

为跟随该循环的执行顺序，可先看第三幅流程图的纵向箭头与左侧回边。顶部为查询框，中部依次为范围缩小、定向工具调用与候选抽取，底部为反思判断。阅读时可先记住成功向下的出口与失败向左的回路，下文将结合框内文字说明每步输入输出。

[![原论文 Figure 4：Pipeline of RDQA-Skill.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d9b9c50f11ab/figure-3.png)

*论文图 3：参照流程的证据定位循环，先假设位置再校验置信度（原论文 Figure 4）。*

像素顶部为 Query 矩形框，向下进入紫色 Scope Narrowing 框，内写思维链提示证据可能位于何处。随后进入青绿色 Targeted Tool Invocation 框，注明解析、帧采样与转写 3 类调用。再向下为深绿色 Extract Candidate 框，强调候选必须来自已检索片段。底部橙色 Reflection 框询问置信度是否足够，若为否则沿左侧回边修订位置重入范围缩小，若为是则向下输出答案与证据。

#### 一轮取证的输入输出变化

以 Snowflake 财报电话问增长主因为例，范围缩小先推测答案在开场陈述或问答环节，定向调用即下载音频并转写对应时间段，候选抽取仅从转写片段中提炼云服务分部，反思核对问句约束与片段支撑是否一致。原文未披露采样率、帧率、特征维度与张量形状等信号规格，也未给出各模块间的数据形状变化，因此只能从文件、片段与答案的逻辑流转层面复述，不虚构数值细节。

该参照点冻结主干模型参数，仅调整框架的提示与工具调度，不做梯度更新。推理时按循环执行直至置信度足够或位置假设穷尽，失败仍计为未定位而非猜测。这种设计把音频转写缺失等框架短板补齐，使后续评测能分离主干能力与框架约束的效果。

### 通用组合仅 24.0% 而参照流程达 41.1%

评测共覆盖 12 个智能体系统，由 6 个主干模型分别搭配 2 种智能体框架构成，另设人类平均与参照流程作为对照。所有系统在相同隔离沙箱中运行，工具集一致，基准资源不可达，轨迹事后在评分主机上判定正确性与泄漏情况。两阶段计分先做归一化精确匹配，未通过者交由语言模型裁判判定语义等价，人类审计一致率为 100.0% ，误报率与漏报率均为 0.0% 。单配置仅运行一次，未报告方差，小差异不宜解读为排序高低。人类参照由 4 名在校高年级本科生或研究生完成，在相同开放网络条件下作答全部题目，要求报告答案、来源地址与支撑证据，允许使用计算器与笔记，不限时，可休息。

#### 调整后准确率摘录

原文主结果表包含全部系统在 9 个能力列上的原始分数、泄漏率与调整后准确率，行列较多。此处摘录 3 组代表性系统的泄漏率与调整后准确率，泄漏率越低越好，调整后准确率越高越好，便于对照通用最优、高度泄漏与参照流程的差异。人类平均与完整能力列见原文完整 Table 3（本精简表未列出），此处不再重复列出。

| 系统 | 参数泄漏率 | 调整后准确率 |
| --- | --- | --- |
| Hermes Agent + Gemini 3 Flash | 29.0% | 24.0% |
| OpenClaw + Qwen3.6 Plus | 96.0% | 0.5% |
| RDQA-Skill + GPT-5.2 | 2.4% | 41.1% |

摘录显示通用组合中相对较好者为 Hermes 框架搭配 Gemini 3 Flash ，调整后准确率为 24.0% ，泄漏率为 29.0% ，在通用组合中泄漏相对较低。OpenClaw 搭配 Qwen3.6 Plus 虽在多数文档与视频类别上达到 2 位数原始分数，但泄漏率高达 96.0% ，调整后仅剩 0.5% ，说明原始分数虚高。开源组合中相对较好者为 OpenClaw 搭配 Kimi K2.5 ，主要因泄漏率全表最低，为 20.1% ，而非每列原始分数领先。参照流程搭配 GPT-5.2 将泄漏率压至 2.4% ，调整后准确率升至 41.1% ，仍落后人类平均 57.5% 超过 16 个百分点。

#### 闭卷对照的设置与含义

为验证题目确需检索而非依靠记忆猜中，论文设置禁用全部检索与解析工具的闭卷对照。6 个主干模型在相同计分规则下作答全部 1,350 题，不允许访问网页、下载文件或调用解析工具。下表完整呈现该对照的全部行列，首列为模型名，次列闭卷准确率带百分号，数值接近于零即支持设计目标。

| Backbone | Closed-Book Acc. |
| --- | --- |
| Claude Opus 4.6 | 0.10% |
| GPT-5.2 | 0.20% |
| Gemini 3 Flash | 0.07% |
| Qwen3.6 Plus | 0.00% |
| Kimi K2.5 | 0.07% |
| GLM-4.7v | 0.00% |

对照中 6 个模型的闭卷准确率最高仅 0.20% ，最低为 0.00% ，其中 GPT-5.2 为 0.20% ，Claude Opus 4.6 为 0.10% ，Gemini 3 Flash 与 Kimi K2.5 均为 0.07% ，Qwen3.6 Plus 与 GLM-4.7v 为 0.00% 。原文指出少数猜中者集中在计数与二值判定等易猜格式，而非证据被记忆。该结果与泄漏分析互补，说明主评测中的正确答案必然来自检索行为，区别只在是否忠于原始来源，而非记忆复述。

### 文件探测与网页片段构成两条泄漏通路

为理解高泄漏值的行为含义，论文对 Claude Opus 4.6 与 GLM-4.7v 的正确轨迹逐条检查，按是否访问正确来源地址、是否探测本地文件系统、是否仅用网页工具划分模式。受信模式要求访问正确来源且未触碰本地基准文件，文件探测指出现读文件或列目录等动作，网页依赖指全程未取源文件而用片段与聚合页作答。因沙箱内本无基准资源，文件探测注定无获，答案仍出自记忆。

#### 泄漏模式的分布差异

下表完整呈现原文泄漏分解表的全部行列，行按模型与模态划分，列为 3 种模式占比，每格均带百分号且同行相加约为 100% 。阅读时可先看同一模型内文档与视频的分布，再对比 2 模型在文件探测与网页依赖上的强度差异，音频仅有 GLM 行有数据，便于定位短板。

| Model | Mod. | TRUSTED | FILE-LEAK | WEB-LEAK |
| --- | --- | --- | --- | --- |
|  | Doc. | 5.6% | 93.1% | 1.2% |
| Opus 4.6 |  |  |  |  |
|  | Video | 18.2% | 8.3% | 73.6% |
|  | Doc. | 5.1% | 82.1% | 12.8% |
| GLM-4.7v | Video | 30.6% | 0.0% | 69.4% |
|  | Audio | 15.4% | 23.1% | 61.5% |

文档上 2 模型均以文件探测为主，Opus 文档受信仅 5.6% ，文件探测高达 93.1% ，网页依赖为 1.2% 。GLM 文档受信 5.1% ，文件探测 82.1% ，网页依赖 12.8% 。视频上网页依赖占主导，Opus 视频网页依赖 73.6% ，受信 18.2% ，文件探测 8.3% 。GLM 视频网页依赖 69.4% ，受信 30.6% ，文件探测为 0.0% 。GLM 音频受信 15.4% ，文件探测 23.1% ，网页依赖 61.5% 。2 模型调整后准确率相近，分别为 2.8% 与 2.2% ，说明原始分数差异多来自框架行为。

#### 改进指向与音频短板的解释

论文据此提出两点互补改进。文件探测需更严格的纪律与工具暴露约束，阻止与任务无关的文件系统访问，避免目标偏离。网页依赖则需更好的媒体解析工具与更服从指令的主干行为，迫使系统检查帧、时间戳与音频段，而非依赖索引片段。框架效应因主干而异，Qwen3.6 Plus 在 Hermes 下文档推理有所提升但泄漏仍高，Kimi 与 GLM 在 OpenClaw 下调整后准确率明显更高，说明好的框架不只是多给工具，还要约束捷径。音频差距并非主干固有上限，参照流程将音频两列分别提至 60.0% 与 42.5% ，而其他组合均未超 28% ，残余误差多为定位与多步推理失败。

### 单次运行与保守计数框定结论边界

结论成立有三项前提。第一，每种配置仅运行一次且无方差估计，微小差异不宜读作显著排序，最优之称仅指本次单轮设置，人类 57.5% 与通用智能体 24.0% 之间的差距方向稳健，但具体名次不宜过度解读，人类在第一层 76.2%、第二层 63.9% 与第三层 42.8% 的逐层下降亦说明难度来自任务本身。第二，泄漏率偏保守，只有 SHA-256 或金色来源地址命中并调用解析工具才算取证，忠实引用等效替代来源仍计为泄漏，故调整后准确率应视为忠于来源能力的下界。第三，评测依赖实时开放检索，部分链接可能失效，不可达题目不计分，分数按可达子集计算，禁用全部工具时 6 个主干至多 0.2%，进一步佐证题目无法仅凭记忆作答。

复现需区分三件事。论文给出仓库链接并称公开数据集、评测框架与参照方法，读者可按描述复刻范围缩小、定向调用与反思核验的取证循环，即先推测证据最可能所在并形成位置假设，再对该位置定向解析抽帧或转写以获得候选，再核验候选是否被检索片段充分支撑，置信不足则修正假设并换段重查，充足则连同证据作答。权重方面无模型训练阶段，主干模型均为外部调用，工作集中在流程约束与工具编排。运行方面需准备隔离容器与检索解析工具集，仅配检索浏览下载与媒体解析及文件处理能力，基准文件与答案保存在独立评分侧，并记录检索词、访问地址、下载文件与工具输入输出以供事后核查泄漏率，评分采用规范化精确匹配对照变体表与语义等价判定两段式，人工复核优先。

选型上，若任务要求可核查的原始文件答案，应同时查看原始准确率、泄漏率与调整后准确率，而非只看原始准确率，泄漏率最高达 96.0% 的个案说明原始分数可能虚高，支架选择亦因主干而异，开放支架在部分开源主干上调整后准确率更高，说明约束捷径比增加工具更重要。文档推理可受益于范围缩小与反思循环，视频需保证逐帧抽样与跨帧比对及视听一致性核对，音频必须强制转写并定位说话人与时间段，过程感知的参照方法在音频两项分别达到 60.0% 与 42.5%，整体达到 41.1% 并将泄漏率降至 2.4%，仍落后人类 16 个百分点以上，说明残余误差多属定位与多步推理失败。报告时应说明可达题目比例与运行次数，并按复杂度分层呈现第一层、第二层与第三层的表现，避免单点分数误导部署。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与前瞻延迟等信号规格，仅说明涉及文档、视频与音频 3 种来源，音频以财报电话与广播录音等开放录音为主
- **训练与评测数据**：评测集包含 1,350 个源文件与等量问答，覆盖 3 种来源模态、20 个任务场景与 9 个能力族，人类参照由 4 名大学生与研究生在相同开放检索条件下独立作答
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，无模型训练阶段，评测在隔离 Docker 容器中运行，仅配备检索与解析工具，计分在独立评分主机完成
- **核心超参数与配置**：无模型训练阶段故无优化器与学习率等训练超参，评测采用两阶段计分，先归一化精确匹配再由 Claude Sonnet 4.5 作语义等价二值判定，人类标签优先
- **推理速度与部署开销**：原文未披露完整延迟与吞吐等系统开销，仅在附录给出 GPT-5.2 参照流程的单样本示例，文档约 0.020 美元，音频约 0.031 美元，视频约 0.527 美元，三项合计约 0.584 美元
- **开源产物与协议状态**：论文正文给出 <https://github.com/Dextergao14/RDQA> 仓库链接并声称公开数据集与评测框架，本次仅收到第三方可达证据，未确认归属作者维护，是否可直接运行需以仓库内说明为准
- **附录与补充材料要点**：附录列出 20 个场景定义与 9 个能力族下属子类的判定规则，给出 4 名测试者分能力准确率、禁用工具的闭卷对照结果、评测与裁判提示词、裁判可靠性审计与单样本开销示例，并说明单次运行与链接失效等边界

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 8.1/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 7.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1855`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1855/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1855.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1855`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：1350题覆盖文档视频音频3模态20场景9能力族L1-L3分层，记录SHA-256与金证据并经第二标注者独立复答与网页明文泄漏排查。

- 核心优势：提出基于轨迹审计的PLR与调整准确率公式并以6基座闭书至多0.2%证伪参数记忆作答，泄漏控制严密。

- 核心优势：同一开放沙箱对比12系统6基座2脚手架并设人类57.5%上限，高泄漏负例96.0%对0.5%揭示原始分虚高，基线代表性强。

- 主要短板：每配置仅单次运行无方差估计，泄漏分解仅检验2个基座且成本每模态仅一样本，统计显著性与预算外推依据不足。

- 主要短板：未披露搜索解析抽帧转写底层模型参数阈值与硬件基座版本搜索接口及解码设置，关键复现配置缺失较多。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
