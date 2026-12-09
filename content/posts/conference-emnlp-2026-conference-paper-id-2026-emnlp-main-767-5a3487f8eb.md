---
title: "SONIC-O1: A Real-World Benchmark for Evaluating Multimodal Large Language Models on Audio-Video Understanding"
date: 2026-11-30
draft: false
description: "SONIC-O1 以约 60 小时 231 段真实对话构建概括、选择题与时刻定位三任务基准，测得 Gemini 3.0 Pro 以 81.4% 选择题准确率与 25.4% 定位 R@0.5 领先开源最强，但在时刻定位上仍最脆弱且群体差距可达 21.4%，代价是长视频切分与单次神经代理打分带来的方差与偏差风险。"
tags: ["基准测试", "数据集", "基准设计", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "原生音视频联合理解的真实对话基准"
paper_digest_original_title: "SONIC-O1: A Real-World Benchmark for Evaluating Multimodal Large Language Models on Audio-Video Understanding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.767"
paper_digest_workbench_source_sha256: "56a64db9f1839ee6252efcbd533e64ca8e60b517caa90111f9a1a7aaa5021e9b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.767/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.767.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "SONIC-O1 以约 60 小时 231 段真实对话构建概括、选择题与时刻定位三任务基准，测得 Gemini 3.0 Pro 以 81.4% 选择题准确率与 25.4% 定位 R@0.5 领先开源最强，但在时刻定位上仍最脆弱且群体差距可达 21.4%，代价是长视频切分与单次神经代理打分带来的方差与偏差风险。"
paper_digest_reader_sections: [{"heading":"真实对话为何要求音频与视频联合理解","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SONIC-O1 用哪些视频与切分覆盖真实交互","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三类任务与人工核验如何保证依据可查","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三项任务的主结果与群体差异呈现什么格局","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"音频与帧数对三类任务的影响有何不同","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、失效模式与复现要点","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada"],"name":"Ahmed Y. Radwan"},{"affiliations":["University of Groningen, Nijenborgh 4, 9747 AG Groningen, Netherlands"],"name":"Christos Emmanouilidis"},{"affiliations":["York University, 4700 Keele Street, Toronto, ON M3J 1P3, Canada"],"name":"Hina Tabassum"},{"affiliations":["Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada"],"name":"Deval Pandya"},{"affiliations":["Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada"],"name":"Shaina Raza"}]
paper_digest_abstract_sha256: "c23d073824a4f57ad6dc7e222e72457cc9a1ecda4c11f21ede8baf081633c3ef"
paper_digest_sidecars: {"citation.bib":{"sha256":"6989642af28d96faea6101822b466ea463207ac22f2e6ffed6669d805bc2f27d","url":"/audio-research-portal/client/papers/2026-11-30/conference-5a3487f8eb69b7f32b6c3b57/citation.bib"},"citation.json":{"sha256":"1a9803b9954555a918848795697169231c54f0e6356f69e188881811c761f708","url":"/audio-research-portal/client/papers/2026-11-30/conference-5a3487f8eb69b7f32b6c3b57/citation.json"},"citation.ris":{"sha256":"44fd0d42455ba81e110389fc13d4f0cadfd059e17f4c77dd30ee39976f0f66e8","url":"/audio-research-portal/client/papers/2026-11-30/conference-5a3487f8eb69b7f32b6c3b57/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d61bd0c2b609359f007ba539d745cd36027a668f918d954d30d6fee498fdb84f","url":"/audio-research-portal/client/papers/2026-11-30/conference-5a3487f8eb69b7f32b6c3b57/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.767"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.767"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.767"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.767/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.767.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "76ccec336dce7b05f43b1253eb4e61ee76f14a9f330f83f67580eddf2793dc32"
paper_digest_api_reader_plan_sha256: "7d780e859a0b5dd15ae3b4e723187c78643e091178e7b2710dbabd03e763e395"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4731d6f6fb5c59f83905fbd2c6753e2ddfbb914ca85dd278b6971e45fbdc6f3f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "15d410b5eee49aabfcca6bf90fd2c8435b61666dda08265cbdfc31194e8a6370"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ad42a37bebc36bee1441905d1fcf895064996babf23a88bf81165f4944e1990d"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a9805e3722d10a792a08667d86bbd42be43a5c69fcd361724b1c456c9f4bd4bf"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "510bb90d43858e88d17dbc555b39de67d12547894e95e2b78d3e4ffd294a8292"
paper_digest_publication_view_derivation_sha256: "4486985b37cf9f2cc5d4585975fb1935b28ca4203833112708f3d543a3265c6b"
paper_digest_publication_view_article_sha256: "58f5ffc3aebec364817a3b7d956ec3a6e73ddb15b4931adf45d7daf06ef60147"
---

# 📄 原生音视频联合理解的真实对话基准

> 英文题目：*SONIC-O1: A Real-World Benchmark for Evaluating Multimodal Large Language Models on Audio-Video Understanding*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.767`
> DOI：`10.18653/v1/2026.emnlp-main.767`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.767/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.767.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.5/10 | 技术严谨 7.1/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Ahmed Y. Radwan：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada
- Christos Emmanouilidis：University of Groningen, Nijenborgh 4, 9747 AG Groningen, Netherlands
- Hina Tabassum：York University, 4700 Keele Street, Toronto, ON M3J 1P3, Canada
- Deval Pandya：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada
- Shaina Raza：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada

## 📌 核心摘要

**问题与瓶颈：** 真实对话理解的输入是同步采集的人声语音与人物视频，输出要求覆盖全局概括、细粒度问答与事件起止时刻三类判断。现有评测多以静态图像或文本字幕替代音频，副语言线索如情感、强调、迟疑与社交意图在转写中丢失，模型难以利用听觉证据。即使支持音视频输入的基准，也普遍缺少按种族、性别与年龄的分组标注，无法检验模型在不同人群上的系统性差异。高风险场景对准确性、公平性与可解释性的要求，使这种缺失成为部署前诊断的根本障碍。

**核心思路与方法架构：** 与最接近的音视频问答基准相比，实质增量是坚持原生音视频输入，并将开放式摘要、五选一推理选择题与交并比约束的时间定位统一到同一视频池，同步绑定人工复核的感知群体元数据。单条样本取一段 30 秒至 60 分钟的真实对话录像，视频按模型上限抽帧，音频取 48 kHz 立体声并配官方英文字幕或 Whisper 转写文本，一并送入标注与推理链路。构建限定 CC BY 4.0 许可、英语可懂与连续非剪辑内容，覆盖 5 大领域下 13 个话题，最终保留 231 个片段，总时长约 60 小时，含 231 条摘要、1,335 道选择题与 3,392 个定位实例，共 4,958 条标注。长视频按 10 分钟分块先分后合生成摘要，超过 3 分钟的视频按 3 分钟窗口加 30 秒重叠切分用于选择题与时间定位，Gemini 2.5 Flash 只起草初稿，所有标签与时间区间均经领域专家复核修正并转为绝对视频时间，评测时模型权重冻结做离线推理。

**关键实验与核心代价：** 在先话题内平均再跨话题平均的全部数据汇总中，摘要任务 LLM 裁判分上 Gemini 3.0 Pro 为 7.07 分，高于最强开源模型 Qwen3-Omni 的 5.72 分；选择题准确率上前者为 81.4%，高于后者的 65.7%；时间定位 R@0.5 上前者为 25.4%，高于后者的 2.8%，对应平均交并比为 26.6% 对 3.7%，摘要中 22.6 个百分点差距在正文中取整表述为 23%，为同一差距的不同取整。模态消融在 3 个代表性话题上显示，Qwen3-Omni 从仅视频到视频加音频，选择题准确率从 61.6% 变为 71.9%，摘要分从 4.46 分变为 6.84 分，R@0.5 从 1.6% 变为 4.3%，而 VideoLLaMA2 摘要分从 1.91 分变为 1.78 分，出现退化。本文未安排人工主观校验，摘要与推理质量依赖 GPT-5-mini 裁判、ROUGE-L 与余弦相似度，未报告与人工评分的一致性。主导收益来自原生音频融合与更大规模语言骨干，代价是除 Gemini 外所有开源模型平均绝对误差达 60.0 秒至 685.8 秒，相对段起点的时间参考系幻觉与长视频分段进一步放大误差。

**适用边界与深读导览：** 结论成立前提是英语对话、CC BY 4.0 许可的 YouTube 内容与感知标注而非自陈的群体标签，不覆盖其他语言、文化与自陈身份，也不代表人口普查分布。时间定位结论在长视频分段与单次运行条件下得出，对动态场景、少数群体切片与未来模型代际的外推需谨慎。需深究公式与阈值定义可查附录 E 的评测指标，需复现分段与回退策略可查附录 D 的推理配置，需核对分组显著性与误差分类可查附录 H 与附录 I 的分类规则与统计检验。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实对话为何要求音频与视频联合理解

#### 真实对话对听觉理解的要求

多模态大模型已从静态图像描述走向通用感知与推理，能够同时处理视频与音频输入，并在求职面试、医疗问诊、庭审议事等真实对话中辅助决策。然而一旦进入医疗、教育与公共安全等高风险场景，仅能看懂画面远远不够。语音中的情感、强调、犹豫与社交意图常常决定话语含义，漏听就会误判。在医疗问诊中犹豫可能暗示担忧，在面试中重音可能强调能力，这种对声音与画面的双重依赖，把评测重点推向原生音视频联合理解，而非字幕替代。

从输入输出看，理想系统应直接读入原生音视频与文字提示，输出 3 种能力证明。一是覆盖全片的开放式概括，二是针对局部片段的五选项选择题并附依据，三是锚定目标事件起止时刻并给出推理链条，同时附带可感知的群体标签以支持分组分析。3 类输出分别考查全局理解、细粒度推理与时刻定位，缺一不可。每条结论都要求可回放验证，依据须指向看得见或听得见的证据。

#### 已有短板与基准构成

已有评测存在两处具体瓶颈。其一是音频常被弱化，大量评测用字幕或转写替代原声，副语言线索被丢掉，模型无需真正听就能作答。其二是分组分析长期缺位，即使支持音视频输入，也很少按种族、性别与年龄切分表现，系统性差异被平均数掩盖。长视频的时间跨度与多说话人共存进一步放大上述短板，时刻定位尤其脆弱，相对时间与绝对时间的混淆时有发生。

为此需要一套完全人工核验的真实世界基准，既考查全局理解与细粒度推理，也考查时刻定位与依据质量，并能按话题、时长与群体切分诊断。该基准覆盖 5 个领域 13 个话题，包含 231 个片段约 60 小时与 4,958 条问答。高风险话题与情绪敏感场景尤其需要这种诊断，否则看似可用的平均分会掩盖特定群体上的失效。可感知的群体标签并非自我认定，仅用于聚合切分。样本不均会放大方差，诊断性基准不追求人口代表性，而是暴露稳健性边界，为高风险部署提供选型依据。

在来源与规模上，该基准强调可再发行的真实采集。候选经视频接口按话题词与群体描述词扩展检索，时间限定在 2020 年 1 月至 2025 年 10 月，时长覆盖 30 秒至 60 分钟且以英语清晰语音为主。初检得到 2,237 个候选，经 CC BY 4.0 许可过滤保留 1,794 个，再经元数据初筛与人工逐片试看剔除低质与偏题，最终保留 231 个片段约 60 小时。分层抽样按短片、中片与长片均衡话题，避免单一时长主导。

在切分与标注分工上，长片先按 10 分钟切块逐块概括再合并为全片参考概括，短片直接概括全片并控制在 300 词以内。选择与定位共用至多 3 分钟且重叠 30 秒的片段，每段构造一道五选项选择题并附依据，定位则围绕锚事件给出目标起止时刻与推理。草稿由 Gemini 2.5 Flash 依据视频、音频与字幕起草，可感知群体标签与任务标注随后全部经领域专家逐片核验修正，含糊与证据不足者剔除。

在定位执行上，标注采用锚事件带出目标事件的写法，先明确作为参照的锚点，再给出目标的开始与结束时刻及先后关系，并附依据说明。专家先在段内以 0.0 秒为起点记录相对时刻，入库前统一加上片段起点偏移换算为全片绝对时刻，评测时同样要求模型输出绝对时刻。群体标签先在全片层核验确定，再按约束扩展为每段各组合的人数计数，不引入新取值，含糊与证据不足者一律剔除。

### SONIC-O1 用哪些视频与切分覆盖真实交互

与既有视频问答基准相比，SONIC-O1 保留长短视频覆盖与多话题结构，新增四点实质变化。一是要求原生音视频联合推理，不允许只读字幕作答，语音与画面须共同参与判断。二是三任务并存，概括、选择题与时刻定位同池评测，分别对应全局理解、细粒度推理与时间定位。三是引入时间理解、社会线索与群体标签，支持按种族、性别与年龄的公平切分。四是自动草稿加人工核验双重标注并开放评测套件，全部终选条目均经领域专家逐条修正。时长从 30 秒到 60 分钟，兼顾短片、中片与长片。

在进入切分与采样细节前，先用一张同心圆图建立覆盖全貌。下面这张图把五大领域与 13 个话题的归属画清楚，内圈为对话领域总称，中圈为 5 个大类，外圈为具体话题。建议留意社区与公共健康所占分量最大，再对照后文按话题先平均的计分方式理解，这有助于看懂为何不直接按条目平均。

[![原论文 Figure 3：Video categories. Our benchmark covers 5 key domains and 13 video topics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1d015e5c9352/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1d015e5c9352/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 3（完整原页）。

*论文图 2：五大领域与 13 个话题的同心圆归属，外圈颜色区分服务法律教育等大类（原论文 Figure 3）。*

该图内圈标示对话领域，外圈按颜色区分 5 个大类。职业类含求职面试与团队会议，教育类为家长教师会议，法律与公民类含庭审与社区议事，服务导向类含客服、餐饮与住房参观，社区与公共健康类含医疗问诊、应急响应、交通冲突、心理咨询与体育赛事。话题跨度从 30 秒到 60 分钟，兼顾短片、中片与长片，为后文时长分层埋下伏笔，也为分组切分提供话题背景。

先看数量收敛才能理解质检严格度。下表列出从初检到终选的 3 个阶段计数，初检数量庞大，许可过滤与人工好坏筛选逐级收敛。重点看许可合规与质量门槛如何大幅缩减规模，而非追求更大数量，这种收敛为后文约 60 小时的终选规模提供前提，也解释了为何覆盖优先于规模。

| Stage | Count |
| --- | --- |
| Initial search results | 2,237 |
| After license filtering (CC BY 4.0 only) | 1,794 |
| Final dataset (post quality assurance) | 231 |

从 2,237 个初检到 1,794 个许可合规再到 231 个终选，缩减幅度反映双重门槛。终选约 60 小时支撑 4,958 条问答，信号上视频至多 1080p，立体声为 48 kHz 与 192 kbps。以 1 秒样本为例，视频、音频与文字 3 路同步送入模型。执行上概括超 10 分钟先分 10 分钟块再合并，选择题与定位用 3 分钟窗口与 30 秒重叠，全部为冻结推理，输出统一为 JSON 结构。

### 三类任务与人工核验如何保证依据可查

3 类任务共用同一视频池但切分不同。概括任务要求 300 词以内详细叙述，超长视频先分块再合并，保留因果与结局。选择题任务每片段一道五选项题，含证据不足选项，覆盖整合、关联、推断、导引分析、应用与因果 6 类高阶推理，要求至少综合两种模态线索，答案位置近似均匀以避免位置偏好。定位任务给定锚事件找目标事件起止，关系含之后、紧接、下一次、期间与之前，标注先用相对时刻再加偏移转绝对时刻，确保与推理时的绝对时间坐标一致。

标注质量依赖界面约束。下面这张任务一复核界面截图展示视频、字幕与可编辑字段如何同屏对照，左侧为视频播放与同步字幕，右侧为简要与详细概括编辑框。建议留意右侧改写入口与底部保存跳转，理解机器草稿如何被逐条修正，这比只看文字规范更直观，也能看清人口统计标签的核对位置。

[![原论文 Figure 8：Review interface for Task 1 (Video Summarization).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/34003970a2e0/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/34003970a2e0/figure-7.png)

> **图片来源：** 原论文 PDF 第 24 页 Figure 8（出版显示裁切）。

*论文图 7：任务一人工复核界面左侧视频与字幕同屏右侧可改概括与人口统计（原论文 Figure 8）。*

该界面把证据链摆在同一屏，标注者须看完全片并可回跳任意时刻，所有问题、答案与依据都要求扎根可观察的音画内容。人口统计标签先由模型起草再由领域专家逐项核对，含糊或证据不足条目直接删除。团队由 5 位专家组成，经周会校准与共识裁决，确保每条问答都有可回放的依据，而不是模型幻觉。字幕缺失时用语音识别补齐，3 路信号共同参与起草。

为支撑可扩展标注，先用 Gemini 2.5 Flash 从视频、音频与字幕 3 路起草人口统计与任务初稿，字幕缺失时用语音识别补齐，所有草稿必经人工核验修正后才保留。训练侧无模型训练阶段，全部为冻结推理，不更新参数。推理侧温度设为 0.7，核采样设为 0.95，最大输出设为 8192 个标识。开源模型按硬件上限取帧，失败时同步减半并对音频做均匀分块采样以保留全片覆盖，其中部分模型用 30 秒块以匹配编码器窗口。

以 1 秒样本贯穿全文为例，1 秒音频按 48 kHz 采样，文本侧拼接任务提示，视频侧按预算抽帧，3 路在模型入口汇合，经冻结参数前向得到 JSON 输出。原文未披露编码器特征维度与压缩之外细节，此处如实说明缺口不做推测。推理时开源模型至多 256 帧，闭源按每秒 1 帧处理，定位仍用 3 分钟段评估以保证绝对时间可比，避免用上下文优势解释差距。

### 三项任务的主结果与群体差异呈现什么格局

#### 评测口径与公平性前提

评测按话题先算分再平均，避免大话题主导总分。概括用大模型裁判 0 至 10 分、ROUGE-L 与余弦相似度三重打分，选择题用准确率加依据质量，定位用平均交并比、R@0.5 与平均绝对误差。裁判模型为 GPT-5-mini，文本向量来自 all-MiniLM-L6-v2。需要点明的前提是全文无人工听测，开放式打分依赖神经代理可能与人感偏离，且所有模型均为单次运行，微小差距不宜过度解读。切片样本不均也会放大方差，稀有群体更需谨慎看待单点数值。

#### 跨话题主格局与总表

先看跨话题全貌再落到总表。下面这张雷达图展示 13 个话题上的概括裁判分，外圈分值高内圈分值低，不同颜色代表 8 个模型。建议先找最外圈红色多边形，再看绿色与蓝色中层以及内圈紫色与棕色小多边形，体会高风险话题的整体下沉，这比只看平均分更能暴露短板。

[![原论文 Figure 1：Performance comparison across 13 conversational domains.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b4a5d8d528a8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b4a5d8d528a8/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：13 个话题概括裁判分雷达外圈高分红色为闭源领先中层为开源中坚（原论文 Figure 1）。*

像素显示最外圈红色多边形为 Gemini 3.0 Pro，在 13 个轴上均处领先，数值从 5.0 至 8.3 不等。其中求职面试达 8.3，心理咨询达 8.1，而奥运赛事仅 5.0，应急响应为 6.2，呈高风险与动态场景更难的态势。中层绿色为 Qwen3-Omni，蓝色为 UniMoE-2.0，其余 7B 至 9B 小模型多处内圈。图中未见例外反超，因此可在该图所示概括任务上称领先，但不得外推至未展示的定位指标。

为避免雷达图的单指标局限，下表把概括与选择题两项核心数字并置，聚焦闭源最强与开源最强两套可运行配置。概括用裁判分，选择题用准确率，单位与原文一致同格书写，避免跨量纲相减或自算差值。原文完整结果还含相似度与依据分，引用时须以原文为准，此处仅呈现可核对的核心两列。

| 模型 | 概括裁判分 | 选择题准确率 |
| --- | --- | --- |
| Gemini 3.0 Pro | 7.07 | 81.4% |
| Qwen3-Omni | 5.72 | 65.7% |

表中 Gemini 3.0 Pro 在两项上均高于 Qwen3-Omni，选择题差距大于概括，且定位任务原文报告差距更大。需要点出的未胜出项是较大规模并不恒定占优，7B 量级的 Baichuan-Omni 1.5 与 OLA 在选择题上曾超过 33B 的 UniMoE-2.0，说明封闭式推理与生成定位能力并不完全同步。人口切分上定位的种族差距最大，而选择题相对稳定，提示公平评估必须分任务进行。

#### 群体与情感切分

除主结果外情感表达风格亦值得对照。下表为共情概括的语言分析，总情感词占比、负面情感词占比与整体暖度三列，暖度越高越温暖。其中 Baichuan-Omni 1.5 与 OLA 因共享骨干而同处高暖度区，该表为完整原表由程序生成，可与定位差距对照理解能力与表达风格并不完全同步。

| Model |  | Total Emotion (%) Neg. Emotion (%) | Tone |
| --- | --- | --- | --- |
| Gemini 3.0 Pro | 4.35 | 2.03 | 46.16 |
| Qwen3-Omni | 3.88 | 1.39 | 57.99 |
| UniMoE-2.0 | 3.54 | 0.93 | 57.94 |
| MiniCPM-o-2.6 | 1.41 | 0.38 | 46.10 |
| Baichuan-Omni 1.5 | 3.47 | 0.82 | 60.09 |
| OLA | 4.02 | 1.15 | 60.00 |
| VITA-1.5 | 2.65 | 0.59 | 55.45 |
| VideoLLaMA2 | 2.02 | 0.49 | 49.83 |

原表显示 Baichuan-Omni 1.5 暖度达 60.09 居首，OLA 以 60.00 紧随，Gemini 3.0 Pro 总情感达 4.35% 负面达 2.03% 但暖度仅 46.16，呈严肃临床风。小模型情感调制弱，VideoLLaMA2 亲社会语言仅 0.62% 暖度为 49.83 近乎中性，说明暖度与情感验证为正交维度，须按场景分别控制而非固定策略。

人口切分上定位的种族差距最突出，原文报告可达 21.4% R@0.5，闭源领先幅度达 22.6% 而选择题相对稳定。女性视频略高，年长组亦占优，但切片样本不均，白人曝光达 10,997 例阿拉伯仅 438 例，男性达 12,672 例女性为 5,942 例，稀有群体方差大。显著性检验显示黑白与亚黑概括差距在多数模型上显著，定位小效应多可忽略，须按任务分别评估公平。

### 音频与帧数对三类任务的影响有何不同

消融在患者医生问诊、求职面试与庭审 3 个代表性话题上展开，变量为输入模态与帧数。模态对比视频单模与视频加音频，GPT-4o 因无原生音频改用文字转写替代。帧数对比 16 帧、32 帧、64 帧与 128 帧四档，观察概括、选择题与定位 3 类指标的饱和形态，以判断视觉增密是否值得。这直接关系到推理开销与精度的取舍，也考验声画融合是否需要足够容量。

先看帧数敏感度再看模态增益。下面这组三面板折线图横轴均为 16 至 128 帧，纵轴从左至右依次为概括分、选择题准确率与定位 R@0.5，3 条折线代表 Qwen3-Omni、UniMoE-2.0 与 VideoLLaMA2。建议先看左右两端斜率再看中间是否饱和，这能判断增密是否值得继续投入，也能区分语义理解与时间定位的不同需求。

[![原论文 Figure 5：Frame-count sensitivity across metrics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed1da288f13f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed1da288f13f/figure-4.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 5（出版显示裁切）。

*论文图 4：16 至 128 帧三任务敏感度折线概括与选择题平稳定位仅强模型上扬（原论文 Figure 5）。*

像素显示左中两面板曲线近乎水平，概括与选择题随帧数增加几乎不变，说明高层语义对视觉增密不敏感。右面板定位指标出现分化，Qwen3-Omni 在 64 帧处回落后于 128 帧明显上扬，其余两条线长期低位徘徊且走势不一致。因此仅定位任务从密帧中获益，且仅强模型能兑现，弱模型并未同步跟进。这一分化说明时间定位依赖更密的视觉证据，而语义判断更依赖已有语言与音频线索。

再看模态增益下表为视频单模与视频加音频的完整对照，由程序按原表生成，含概括分、选择题准确率与依据分、定位 R@0.5 与依据分三组数字。重点看 Qwen3-Omni 与 GPT-4o 的提升幅度以及小模型的分化，这有助于判断声画融合是否需要足够容量，而非单纯堆叠模态。

| Model Video Audio |  | Sum. | MCQ (Score) (Acc./Score) (R@0.5/Score) | Temporal |
| --- | --- | --- | --- | --- |
| ✓ | ✗ | 4.46 | 61.6 / 6.67 | 1.6 / 2.55 |
| Qwen3-Omni |  |  |  |  |
| ✓ | ✓ | 6.84 | 71.9 / 8.06 | 4.3 / 2.70 |
| ✓ | ✗ | 3.77 | 46.4 / 5.97 | 0.7 / 2.42 |
| UniMoE-2.0 |  |  |  |  |
| ✓ | ✓ | 5.65 | 58.3 / 6.95 | 1.2 / 2.07 |
| ✓ | ✗ | 1.91 | 28.6 / 4.96 | 0.9 / 2.89 |
| VideoLLaMA2 |  |  |  |  |
| ✓ | ✓ | 1.78 | 28.6 / 4.39 | 0.6 / 2.12 |
| ✓ | ✗ | 4.97 | 65.7 / 7.49 | 4.3 / 2.89 |
| GPT4o |  |  |  |  |
| ✓ | ✓ | 5.50 | 74.5 / 8.47 | 3.1 / 2.94 |

原表显示 Qwen3-Omni 由单视频 4.46 分升至视频加音频 6.84 分，选择题由 61.6 升至 71.9，定位由 1.6 升至 4.3，增量对应正文报告的 10.3% 选择题、2.38 概括分与 2.7% 定位。GPT-4o 加文字后选择题亦提升 8.8%，但弱模型增益有限，VideoLLaMA2 甚至出现概括微降而选择题持平，说明有效声画融合需要足够容量，容量不足时多模态输入难以转化为稳定增益。

### 结论成立的前提、失效模式与复现要点

#### 定位误差的结构与前提

为理解定位失效的结构须看错误分类占比与修正收益。UniMoE-2.0 的相对转绝对失配占比达 39.4%，经坐标平移修正后 R@0.5 仅回升 1.14%，涉及 7.6% 的预测，说明多数失效并非单纯格式问题。MiniCPM-o-2.6 的幻觉占比为 26.8%，过晚偏移占比为 37.5%，同样指向真实推理短板。Gemini 的结构化错误极少，大量归入其他，原文附表 23 还含过早等类型。时移过早与过晚主导多数开源模型，表明能选对邻域却定不准边界。

结论成立依赖若干前提。语料仅为英语，文化与语言覆盖有限，标注虽经核验但开放式任务仍有主观性。基准为诊断性而非人口代表性，规模与任务范围有限，群体切片样本不均，稀有群体方差大。所有模型单次运行，51.6 与 51.9 这类微小差距不宜过度解读。长视频切分会放大时间误差，而 Gemini 在概括可用全片、定位仍用 3 分钟段，差距不能归因于上下文优势。时刻混淆多源于把分段起点当作零点，而非真正的记忆作弊。

#### 复现配置与度量分工

复现须区分三件事。数据层面原文给出 Hugging Face 与 GitHub 地址并称开放研究许可，文本去标识后发布，本次未验证外部可达性。代码层面原文称提供处理与评测脚本及榜单，硬件需 4 卡 A40 或单卡 A100，帧预算与分块策略见附录。部署层面时刻定位仍是最脆弱环节，结构化交互优于动态场景，选型时应对长视频与稀有群体留足余量，并以试听对照基线现象不虚构听感。音频长轨多采用均匀分块而非截断，以保留全片时间覆盖。

工程选型上时刻定位应视为最脆弱环节，结构化问诊与面试优于动态应急与交通场景。情感分析显示临床口吻与温暖口吻为正交维度，固定策略无法适应全部场景，提示需按交互类型分别控制验证强度与表达温度。未来工作应加强时间表示与跨段一致性，并探索按场景自适应的共情与依据生成，而不是只提高平均分。公平评估同样须分任务展开，定位差距不能用选择题的稳定来掩盖。

在推理配置上，评测落到各模型官方实现并以 4 卡 A40 为主，个别模型按官方实现用单卡 A100。视觉输入上限初设为 256 帧，短片按实际帧数取用，Baichuan-Omni 1.5 取 32 帧，VITA 1.5 取 64 帧，VideoLLaMA 2 取 128 帧。音频默认送入完整音轨，遇显存不足则按 10 秒非重叠均匀抽块至多保留 64 块并与帧预算同步减半，OLA 与 Baichuan-Omni 1.5 按 30 秒抽块以匹配编码器。封闭模型按每秒 1 帧处理全片，定位段内至多 180 帧。

在度量分工上，概括用裁判分 0 分至 10 分并辅以 ROUGE-L 与余弦相似度，选择用准确率并辅以依据质量，定位用平均交并比与 R@0.5 并辅以依据质量。裁判接受同义改写但扣减遗漏关键事实、虚构与矛盾，聚合时先按话题内平均再跨话题平均。失败样本不计入，单次运行的微小差距不作过度解读，稀有群体切分只作诊断而不作人口推断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频至多 1080p 立体声 48 kHz 与 192 kbps 概括用 10 分钟块选择题与定位用 3 分钟窗口与 30 秒重叠开源取帧 32 至 256 闭源按每秒 1 FPS 音频按 10 秒或 30 秒分块均匀采样原文未披露 RTF 与延迟
- **训练与评测数据**：无模型训练阶段全部为冻结推理评测视频来自 2020 年至 2025 年 YouTube CC BY 4.0 许可经 2,237 到 1,794 再到 231 筛选约 60 小时 4,958 条问答含 231 条概括与 3,392 条定位覆盖 5 个领域 13 个话题语种以英语为主
- **算力与训练耗时**：开源评测用 4 卡 NVIDIA A40 每卡 40 GB MiniCPM-o-2.6 用单卡 A100 80 GB 闭源模型走接口调用帧预算耗尽时同步减半重试原文未披露训练耗时
- **核心超参数与配置**：温度 0.7 核采样 0.95 最大输出 8192 个标识帧预算至多 256 音频块至多 64 每块 10 秒 OLA 与 Baichuan 改用 30 秒块失败时帧与块同步减半
- **推理速度与部署开销**：帧数与音频块主导显存与耗时 256 帧加全量音频最重自适应回退降低开销原文未披露 RTF 延迟与吞吐定位任务对密帧更敏感
- **开源产物与协议状态**：原文称数据集处理与评测脚本及榜单在 Hugging Face 与 GitHub 发布并附许可说明本次未验证外部链接可达性复现须以原文地址与附录为准
- **附录与补充材料要点**：附录给出检索词标注提示任务切分按话题明细误差分类群体显著性检验与情感词分析含长视频分段放大的时间误差讨论及稀有群体方差提示

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.5/10 | 技术严谨 7.1/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.767`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.767/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.767.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.767`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：坚持原生音视频输入并统一摘要、五选一推理与绝对时间定位到同一视频池，所有标签经领域专家复核修正。

- 核心优势：保留8模型最强配置对照与含退化行的模态消融，Qwen3-Omni加音频后选择题提升10.3个百分点且摘要提升2.38分。

- 核心优势：限定CC BY 4.0许可并做文本PII移除与内部审查，同步绑定人工复核的感知群体元数据做分组诊断。

- 主要短板：未安排人工主观校验，摘要与推理质量依赖GPT-5-mini裁判与ROUGE-L余弦代理，未报告与人工评分一致性。

- 主要短板：全部单次运行且失败样本从指标计算中剔除而未说明各任务成功样本数，温度0.7下MAE高达数百秒时点估计不稳定。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
