---
title: "Probing Large Audio-Language Models for Compositional Understanding of Sounding Actions"
date: 2026-12-01
draft: false
description: "论文针对大型音频语言模型能否仅凭声音从原子声事件组合推理到高层人类活动，构建 99 节点分类体系与中心外围、远近干扰双因子四分支评测，最大规模对比显示人类多数投票在最难分支仍领先最佳模型 0.194，而事件支撑分解普遍带来回退，代价是结论依赖 CLAP 嵌入与单标签短片段设定。"
tags: ["基准测试", "评测协议", "音频大模型", "环境声", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "探测大型音频语言模型的发声动作组合理解"
paper_digest_original_title: "Probing Large Audio-Language Models for Compositional Understanding of Sounding Actions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2460"
paper_digest_workbench_source_sha256: "85a4e6a8f308afd1649cf1ce3a1608e56b12dc3f33df2e3c0d4d83312333388a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2460/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2460.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对大型音频语言模型能否仅凭声音从原子声事件组合推理到高层人类活动，构建 99 节点分类体系与中心外围、远近干扰双因子四分支评测，最大规模对比显示人类多数投票在最难分支仍领先最佳模型 0.194，而事件支撑分解普遍带来回退，代价是结论依赖 CLAP 嵌入与单标签短片段设定。"
paper_digest_reader_sections: [{"heading":"从孤立声事件到日常人类活动的组合推理缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以可听性筛选与双因子难度构建组合评测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"典型样本与干扰项的嵌入空间构造与低支持警示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五种探测协议与语言模型裁判的公平性设计","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"典型性敏感、分解不对称与人类差距的定量证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证部署与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris"],"name":"Michel Olvera"},{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris"],"name":"Paraskevas Stamatiadis"},{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris"],"name":"Changhong Wang"},{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris"],"name":"Gaël Richard"}]
paper_digest_abstract_sha256: "8390196724e9ffb2c4b36a7ad6b360f6a39383270503203ac10ae3def939e5f5"
paper_digest_sidecars: {"citation.bib":{"sha256":"bfeca9e90d1f8020b56b603bc0209cea11a2a519c71d08f27d66aa49aa0cb769","url":"/audio-research-portal/client/papers/2026-12-01/conference-15b8c619b93410b963f51947/citation.bib"},"citation.json":{"sha256":"d0a350adf6051456a818ef9f7eb8fb4edc032b21600530a11c00586a5698b1b1","url":"/audio-research-portal/client/papers/2026-12-01/conference-15b8c619b93410b963f51947/citation.json"},"citation.ris":{"sha256":"1fe4ab2c6dd3f02c6315af5111cd5524a7336e61ead7da3fb29271d16030280b","url":"/audio-research-portal/client/papers/2026-12-01/conference-15b8c619b93410b963f51947/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cee6b17bafaba1d81084d8d533c75ed103eb169c1537f6f0ec6aa1e2cb72e9ce","url":"/audio-research-portal/client/papers/2026-12-01/conference-15b8c619b93410b963f51947/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2460"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2460"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2460"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2460/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2460.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a859c18629f3698f9e5aff316da9e6333c1be8cceeaae5f784f4c074fb40521f"
paper_digest_api_reader_plan_sha256: "75bb6674af71ee8a3e3407d9d4c9192b794662382aac28d1f2babfc04b7b530f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8dd301b8610255f729ed0506b0fd6afe29f9108fcade92d58d82f9113e3c7a43"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e50de7834f8ab8881d0144df01adafd4c55b29eb91ccfca9832928cb1e813fe0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "48dc2faa90b122c9b3272b22a78593fb85a3245d8a0143e56c454a0692d8c24d"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7e0d4901e746ee338273b1bdde3d1e9524813415fc9a1d3bf9f5559e231e6e5e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"signal","id":"signal.environmental","label":"环境声"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 探测大型音频语言模型的发声动作组合理解

> 英文题目：*Probing Large Audio-Language Models for Compositional Understanding of Sounding Actions*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2460`
> DOI：`10.18653/v1/2026.findings-emnlp.2460`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2460/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2460.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.3/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Michel Olvera：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Paraskevas Stamatiadis：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Changhong Wang：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Gaël Richard：LTCI, Télécom Paris, Institut Polytechnique de Paris

## 📌 核心摘要

**问题与瓶颈：** 日常人类活动如布置餐桌或准备早餐并非由单一孤立声事件定义，而是由时间上分布且松散耦合的多声音线索组合涌现。现有大音频语言模型（Large Audio-Language Model, LALM）在原子声事件识别与短场景检索上表现较强，但训练与评测多围绕狗吠或玻璃破碎等声学显性类别展开。这种事件中心粒度使任务常退化为列举构成事件，而非把水流声加橱柜开合与金属碰撞抽象为正在备餐等高层行为。由此产生的根本困难是模型停留在训练信号的粒度上，缺乏从原子声学证据经语言推理组织为语义连贯活动的组合抽象能力。

**核心思路与方法架构：** 与最接近的原子事件分类基线相比，本文不训练新模型而新增层次语义约束与双因子难度控制，保留真实自我中心录音的可变声学条件。分类体系整合 Ego4D、Ego-Exo4D 与 HD-EPIC 活动标注并经 SALT 标准化与可听性筛选，覆盖家务、工具、运动、出行、娱乐与社交，最终形成 85 个标签共 1,938 个片段，其中 903 个为中心范例而 1,035 个为边缘范例。难度由范例典型性与干扰相似度交叉构成 Central–Distant、Central–Near、Peripheral–Distant 与 Peripheral–Near 四条件，探测分扁平直接推理、事件 grounded 推理、开放式推理与联合及序列层次抽象，CLAP 仅用于难度构造而被测模型冻结评测。

**关键实验与核心代价：** 在 P1 直接推理的 Central–Distant 条件下，Frontier 与推理增强类平均准确率 0.60 高于开源类的 0.41，而在 Peripheral–Near 条件下各类别均压缩至仅略高于随机猜测 0.25 的窄带。典型性敏感呈现模型级差异，Qwen3-Omni Captioner 从最易到最难下降约 -0.34，Gemini-2.0-Flash 下降约 -0.12，而 Gemini-2.5-Flash-Lite 几乎不变约 -0.02。引入显式事件列举的 P1 到 P2 带来近乎普遍惩罚，思考变体平均增益在 P1 仅约 +0.03，在 P2 达约 +0.12，在 H1 与 H2 约 +0.05。在 301 个条目的人类对照中，易集人类平均 0.864 高于模型平均 0.320 且多数投票 0.965 高于最佳模型 0.780，难集人类平均 0.580 高于模型平均 0.275 且多数投票 0.694 高于最佳模型 0.500。本文不训练新模型而对所有被测模型冻结推理，评测以准确率为主要指标，由大语言模型（Large Language Model, LLM）裁判 Meta-Llama-3.1-8B-Instruct 给出二值 Correct/Incorrect 判定，裁判以 bfloat16 加载并以 temperature 0.1 近贪心解码、max_new_tokens 10 运行；序列层次分解在易集与难集各有 25 / 26 个模型提升，但需两次调用与更长测试时推理为代价，而事件 grounded 推理则只付出统一处理代价且无收益。

**适用边界与深读导览：** 结论成立于单标签固定时长自我中心录音与四选一或限定开放式评测，不覆盖共现与迁移活动、长录音及音乐言语与非自我中心场景。典型性与相似度均由 CLAP 嵌入定义，未经独立嵌入或知识增强变体交叉验证，低支持标签已在元数据中标为高不确定。伴随网站集中托管分类体系、元数据、提示、干扰项、模型输出与评测脚本，可直接复算图表，试听时可对照中心与边缘范例的难度差异。欲深究筛选依据、裁判提示与误差传播分解，可查阅下方方法概述、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://alm-sounding-actions.onrender.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从孤立声事件到日常人类活动的组合推理缺口

人类听觉自然工作在多个抽象层级。流水声接续柜门开合与金属碰撞时，人会直接联想到准备餐食；脚步、钥匙与开门声交替出现时，则指向到家。这些日常活动并非由单一声事件定义，而是由时间上分散、耦合松散的多个事件组合涌现。对机器而言，如何从原子声事件推理到高层人类活动，仍是尚未解决的听觉理解难题。

为建立直观，可先看论文首图展示的 6 个日常发声活动插画。该组插画以简笔人物配合生活器具呈现，覆盖家务、饮食、出行与娱乐等不同领域，有助于理解后文组合推理的对象为何不是孤立声标签，而是多事件构成的活动整体与时间组合关系。

[![原论文 Figure 1：Sounding activities. Examples of everyday human activities inferred from compositional sequences…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-1.png)

*论文图 1：六个日常发声活动示例，说明高层活动由多个时间分散的声音线索组合构成（原论文 Figure 1）。*

该图分为上下两排共六格。左上为使用吸尘器的房屋清洁，中上为搅拌锅具的食物准备，右上为骑行；左下为操作咖啡机的咖啡制作，中下为使用锤子与钳具的工具劳作，右下为弹奏钢琴。每格均以人物动作与器具共同暗示场景，说明同一活动对应多种声音线索的组合，而非单一标志性声响。

过去几年，对比预训练让音频与文本关联，在声事件分类、检索与开放词汇理解上取得进展。但 AudioSet、FSD50K、ESC-50 与 VGGSound 等仍以短片段单标签为主，即使多声源共现，任务常退化为列举构成事件。CompA 与 MMAU 系列虽涉及组合与推理，却缺少对活动典型性与干扰相似度的系统控制。论文据此提出核心问题：大型音频语言模型能否仅凭听到的内容，通过推理识别人类活动。

### 以可听性筛选与双因子难度构建组合评测

评测起点是一套面向可听动作的层次分类体系。作者汇总 Ego4D、Ego-Exo4D 与 HD-EPIC 等第一视角与第三视角日常行为标注，并用 SALT 统一标签口径。选择这些来源的原因在于标注描述的是人在做什么，而非孤立声标签，同时记录条件保留真实听觉变异。整理后形成 99 个节点、最多 5 层抽象的严格父子结构，例如扫地归入家务清洁再归入家政活动。

理解难度控制需看双因子交叉设计示意。该图用同心椭圆与原型边界表达样本典型性，用干扰点与原型的远近表达类别相似度，四象限分别对应由易到难的 4 个评测分支。下文结合该几何直觉，再核对各协议在每个分支上的题目量与评测次数，可完整把握公平性前提。

[![原论文 Figure 2：Combining exemplar typicality (central vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-2.png)

*论文图 2：中心与外围样本典型性对照远近干扰相似度的四分支难度设计（原论文 Figure 2）。*

像素显示左上为中心样本配远干扰的最易分支，样本菱形紧贴原型圆点；右上为中心样本配近干扰，左下为外围样本配远干扰，右下为外围样本配近干扰的最难分支。蓝色圆点为干扰项，品红圆点与菱形分别为原型与当前样本，虚线为原型边界。下表进一步给出各协议在每个交叉分支上的题目量、提示模板数与总评测次数，可据此核对评测规模。

| Protocol | Items/split | Prompts | Evaluations/split |
| --- | --- | --- | --- |
| P1 | 420 | 15 | 1,680 |
| P2 | 140 | 5 | 560 |
| P3 | 270 | 10 | 540 |
| H1 | 140 | 5 | 560 |
| H2 | 130 | 5 | 520 |

该表列出 P1 在每个分支安排 420 个题目并搭配 15 套提示，共计 1,680 次评测；P2 与 H1 各为 140 个题目与 5 套提示，H2 为 130 个题目，P3 为 270 个题目与 10 套提示。全部片段均取自单一标签激活的 5 秒至 10 秒区间，确保单标签分类设定。每条样本独立抽取 3 个干扰项并排除祖先与后代类别，避免分类层级带来的平凡混淆。

### 典型样本与干扰项的嵌入空间构造与低支持警示

作者用 CLAP 将片段编码为音频嵌入，该模型在数百万音频文本对上训练，几何距离反映人类可理解的类别差异。对每个标签取全部片段嵌入均值作为类别原型，用与原型的欧氏距离度量典型性。距原型最近者为中心样本，代表规范实例；距离最远者在剔除超出均值 2 倍标准差的极端离群后取为外围样本，代表非典型实例。为避免单一录制主导，每个录制至多贡献一个片段，每类至多保留 20 个中心与 20 个外围样本。

可听性筛选分两轮执行，只有通过两轮共识的标签才能进入分类体系。第一轮判断动作原则上能否仅凭声音识别，类别 1 与类别 2 予以剔除，类别 3 与类别 4 予以保留。下表列出 4 个初筛类别的具体含义及其处理决定，可据此理解保留与剔除的边界划分。

| Category | Meaning | Decision |
| --- | --- | --- |
| 1 | Predominantly visual; not use- | Reject |
| ful for audio (e.g. moving_baby, |  |  |
| reading, writing) |  |  |
| 2 | Too specific or too brief to | Reject |
| yield consistent audio signal (e.g. |  |  |
| archery) |  |  |
| 3 | Ambiguous, but plausibly audi- | Retain |
| ble (e.g. acting_in_play) |  |  |
| 4 | Clearly and reliably audible (e.g. | Retain |
| applauding, drilling, playing piano) |  |  |

表中类别 1 指以视觉为主的动作，例如照顾婴儿与读写，予以剔除；类别 2 指过于专门或短促而缺乏稳定声信号的动作，例如射箭，同样剔除；类别 3 指含糊但可能可听的动作，例如舞台表演，予以保留；类别 4 指清晰可靠可听的动作，例如鼓掌、钻孔与钢琴演奏，予以保留。第二轮则在 6 个至 14 个不同来源文件中抽取 1 分钟至 2 分钟音频，核验动作能否稳定从声音中辨认，下表给出核验等级与处理决定。

| Category | Meaning | Decision |
| --- | --- | --- |
| 1 | Very poor — sound absent or un- | Reject |
| informative |  |  |
| 2 | Poor — audible events present | Retain |
| but insufficient to detect the action from sound alone |  |  |
| 3 | Good — action clearly recognis- | Retain |
| able from sound |  |  |
| 4 | Very good — action acoustically | Retain |
| dominant and unambiguous |  |  |

第二轮中仅类别 1 因声音缺失或无信息被剔除，类别 2 至类别 4 均保留，以兼顾不同强度但仍具信息量的声证据。最终有效数据覆盖 85 个标签与 1,938 个片段，其中中心样本 903 个、外围样本 1,035 个，中位每类 35 个片段，范围为 6 个至 40 个。但 19 个标签不足 20 个片段，4 个不足 10 个，8 个呈现 5 比 1 以上的偏斜，元数据已标注为高不确定性，解读时需谨慎。

### 五种探测协议与语言模型裁判的公平性设计

#### 扁平推理与层次抽象的分工

分类体系是全部探测设计的基础。论文整合第一视角与第三视角日常行为标注，经 SALT 标准化后组织为 99 个节点、最多 5 个抽象层级，例如扫地归入家政清洁再归入家政活动。来源语料强调人在做什么而非孤立听见什么，并提供真实听音条件下的声学多样性。作者说明已有文档未记载这些第一视角数据出现在开源模型的预训练语料中，前沿专有模型的训练数据因未公开而无法独立核验。

两轮可听性筛选决定哪些标签进入体系。首轮判断活动原则上能否仅凭声音辨认，仅保留含糊但可能可听与清晰可靠可听两类，剔除纯视觉主导与过细过短两类。次轮抽取 6 个至 14 个不同来源文件的 1 分钟至 2 分钟音频，核验动作能否从声音中稳定辨认，仅剔除声音缺失或无信息一类，保留其余 3 类。两轮均需作者交叉验证并达成完全一致，完整评判标准见附录。

片段抽取与原型计算衔接声学表示与难度控制。片段仅取自单一标签处于激活状态的测试录音，时长限定在 5 秒至 10 秒之间，以容纳多个先后出现的声音事件又不混入多类。经抽取后 99 个标签中保留 85 个有效标签，其余 14 个因数据过少退出候选。每类用 CLAP 嵌入均值构建声学原型，代表该活动听起来的平均形态，再按与原型的 \(ℓ2\) 距离挑选中心样本与外围样本，并剔除超出类内均值两个标准差的极端离群点。

干扰项与配额规则保证比较条件可控。每个正确标签搭配 3 个干扰标签，干扰源限定为原型距离最远的 10 类或最近的 10 类，并排除与正确标签存在直接祖先与后代关系的类别，避免层级泄露答案。中心样本与外围样本分别与远干扰和近干扰交叉，形成中心远、中心近、外围远与外围近 4 个条件。为避免单一录音主导，每个录音至多贡献 1 个片段，每类至多选取 20 个中心样本与 20 个外围样本，中心样本不足 5 个的标签不再充当正确项，但仍可充当干扰项。

最终规模与分布如论文所列。基准包含 85 个标签和 1,938 个片段，其中 903 个中心样本与 1,035 个外围样本，中位每标签 35 个片段，范围为 6 个至 40 个。多数标签在两类样本间近乎均衡，但 19 个标签总量不足 20 个，4 个标签不足 10 个，8 个标签呈现 5 比 1 以上偏斜或单侧分布，例如饮水为 0 比 6，数钱为 7 比 0。论文在元数据中将这些低支持标签标为高不确定情形，HD-EPIC 在片段抽取后未贡献有效音频，仅贡献标签空间。

#### 探测协议与裁判执行细节

探测家族分为扁平组合推理与层次抽象两组。协议 P1 为直接活动推理，给出音频与四选一对照集，要求仅返回一个标签。协议 P2 为事件支撑推理，要求在同一轮内先列出显著声音事件，再据此推断最可能的活动。协议 P3 为开放式推理，要求以不超过 5 个词的名词短语自由作答，不提供候选标签。层次家族中每段音频同时对应粗粒度语义类别与细粒度活动节点，协议 H1 要求单轮同时输出两者，协议 H2 则分两轮调用，先预测粗类别再以其为条件选择细标签。

评测规模按分支与提示套数展开。表 1 所列协议 P1 每分支为 420 个条目配合 15 套提示，单分支共 1,680 次评测，协议 P2 与层次协议每分支约 130 个至 140 个条目配合 5 套提示，单分支约 520 次至 560 次评测，协议 P3 每分支为 270 个条目配合 10 套提示，单分支为 540 次评测。为控制措辞敏感性，作者建立多风格提示库，覆盖直接分类、指令式与完形填空 3 类，封闭集使用 15 套互不重叠模板，层次协议使用 5 套，开放式使用 10 套。

正确性由 Meta-Llama-3.1-8B-Instruct 担任裁判，封闭集在限定词汇表内判定并容忍拼写与格式偏差，层次协议另计粗类别、细标签与联合准确率，开放式按语义等价判定，允许有效改写。裁判采用近贪心解码，温度为 0.1，最大新词元为 10。封闭集上裁判与阈值为 0.8 的模糊匹配结果几乎一致，4 名人类标注者在 200 对样本上的校验显示开放式裁判与多数人类标签一致率达 96.8%，封闭集一致率为 90.2%，对应一致性系数分别为 0.90 与 0.803，开放式裁判与标注者一致性系数为 0.745，高于人类之间 0.714 的水平。

评测覆盖约 30 个音频语言模型，分为开源生成、指令微调、推理增强与前沿专有 4 类，并纳入同一家族的思考与非思考配对以分离测试时推理的作用。具体包括 LTU、GAMA、SALMONN、Qwen3-Omni 系列、Audio Flamingo 系列、Gemma 系列、Kimi-Audio、DeSTA2.5-Audio、Phi-4-Multimodal-Instruct、AudSemThinker、MiMo-Audio 以及 Gemini 系列。思考变体在支持中间抽象的协议中增益更明显，而在直接选择任务中提升有限，这一分化为后文工程取舍埋下伏笔。

### 典型性敏感、分解不对称与人类差距的定量证据

#### 典型性敏感与难度压缩

扁平推理结果首先显示典型性是独立于整体能力的主要难度轴。固定干扰相似度对照中心远干扰与外围远干扰，非典型样本带来普遍下降。为看清能力与稳健性的关系，可先看峰值与稳健性能散点，横轴为最易分支准确率，纵轴为最难分支准确率，对角线为无变化线，点线为 0.25 的随机猜测水平。

[![原论文 Figure 3：Typicality robustness across model capability.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-3.png)

*论文图 3：最易分支对照最难分支的散点，多数模型落在对角线下方显示典型性敏感（原论文 Figure 3）。*

像素显示多数点落在对角线下方，说明对典型性偏移普遍敏感，且与整体高低无关。Qwen3-Omni 描述器在最易分支最高但向最难分支下降约 0.34，Gemini-2.0-Flash 下降约 0.12，Gemini-2.5-Flash-Lite 几乎不变，下降约 0.02。Gemma-4-E4B 与 Gemma-3n-E4B 反而略高于对角线，但处于低准确率区间与其语音侧重设计有关。难度阶梯的类别均值走势可看下一幅按模型类别聚合的折线，横轴为 4 个交叉条件，纵轴为平均准确率，阴影为类内正负 1 倍标准差。

[![原论文 Figure 5：Accuracy degradation across the difficulty ladder.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/369cc8357424/figure-5.png)

*论文图 5：按模型类别聚合的平均准确率随四分支难度增加而压缩并靠近随机水平（原论文 Figure 5）。*

该折线显示最易分支前沿与推理增强类别约达 0.60，开源类别约 0.41，随难度增加各类别差距压缩并向随机猜测靠近。前沿类别在中心近干扰后于外围远干扰略有回升，呈非单调形态；开源类别则接近水平，提示已进入早期饱和。人类在最易与最难分支的表现对照下表，表中平均模型、最佳模型、平均人类与多数投票人类的准确率可直接比较组合推理差距。

| Split | Avg M | Best M | Avg H | Maj H | ∆Avg | H>M |
| --- | --- | --- | --- | --- | --- | --- |
| Easy | 0.320 | 0.780 | 0.864 | 0.965 | +0.544 | 96.6% |
| Hard | 0.275 | 0.500 | 0.580 | 0.694 | +0.305 | 87.5% |

人类平均在简单分支达 0.864，多数投票达 0.965，超出平均模型 0.544；在困难分支人类平均为 0.580，多数投票为 0.694，仍超出平均模型 0.305 与最佳模型 0.194。人类在 96.6% 的简单题目与 87.5% 的困难题目上优于模型，标注者间 Fleiss κ 在简单与困难分支分别为 0.797 与 0.582。跨协议排序显示 P1 与 P2 的 Kendall τ 达 0.63 以上，P1 与 H1 达 0.726，而 P3 与各封闭集协议均不高于 0.27，说明开放式生成重排了模型顺序。

#### 分解不对称与测试时思考

分解方式呈现不对称效应。由 P1 转向 P2 的事件支撑步骤在两难度下几乎普遍带来回退，23 个至 25 个模型下降，仅 0 个至 1 个改善，且与基线高低无关，表现为均匀处理代价。相反由 H1 转向 H2 的顺序层次分解在两难度下各有 25 个与 23 个模型改善，仅 1 个回退。误差归因显示首轮粗类别错误主导最终失败，恢复比例有限。测试时思考在 P1 仅增益约 0.03，在 P2 达约 0.12，在 H1 与 H2 约 0.05，MiMo-Audio 在 H1 例外。

### 假设边界、未验证部署与复现核对

#### 结论成立的前提与边界

结论成立依赖若干明确前提。典型性与干扰相似度均由 CLAP 嵌入距离定义，未用独立嵌入模型或知识增强变体交叉验证，存在循环论证风险，尽管人类评测显示难度排序具有行为一致性。单标签与 5 秒至 10 秒固定时长设定排除了共现与过渡活动，也未检验长音频与音乐、语音、环境声景或非第一视角场景，作者明确表示不主张推广到更广义的组合听觉推理。

数据来源集中于第一视角日常行为，文化与语言覆盖受限于成熟标注语料的可用性。HD-EPIC 在片段抽取后未贡献有效音频，仅贡献标签空间。裁判依赖语言模型对开放式作答做语义判定，虽经人类一致性校验，仍可能引入措辞偏好，未来可用人类裁判作补充校准。低支持标签与强偏斜类别已在元数据中标注，复现时应单独审视其方差。

人类评测为难度排序提供了外部锚点。4 名标注者完成与模型相同的四选一任务，共 301 个条目，其中 160 个困难项与 141 个容易项。容易分支上人类平均准确率达 0.864，模型平均仅为 0.320，多数人类投票达 0.965，仍领先最优模型的 0.780。困难分支上人类平均为 0.580，模型平均为 0.275，多数人类投票为 0.694，领先最优模型的 0.500。人类在 96.6% 的容易条目与 87.5% 的困难条目上超越模型，标注者间一致性与类别难度排序均显示模型误判集中于人类可区分的易混活动，而非均匀落后。

典型性稳健性与整体能力脱钩是核心发现之一。多数模型落在对角线之下，对非典型样本敏感且与起始能力无关。Qwen3-Omni 描述器在最易分支表现最高，但到最难分支下降约 0.34，依赖原型匹配而泛化不足。Gemini-2.0-Flash 下降约 0.12，Gemini-2.5-Flash-Lite 仅下降约 0.02，成为前沿组中最稳定者。两个 Gemma 模型出现反转，在低准确率区间外围样本反而更高，与其偏重语音的设计有关。难度阶梯上，前沿与推理模型在最易分支达 0.60，开源模型约 0.41，到最难分支共同压缩至仅略高于 0.25 的随机水平。

#### 复现链条与工程取舍

复现层面需区分三件事。论文称在伴随网站提供分类体系、评测元数据、提示库、模型输出与评测脚本，源音频因 Ego4D 与 Ego-Exo4D 许可不可再分发，需持证免费注册后用确定性脚本按标识与时间戳重建。附录详列筛选标准、提示示例、全量模型名单、裁判提示词与计分公式，以及按模型与分支展开的热图，便于逐格核对。工程选型上，若目标是日常活动识别，应优先采用顺序层次分解而非先列事件再推断，并对非典型样本做专项增强。

分解方式的选择构成关键工程分歧。顺序层次分解在容易与困难分支上均使 26 个模型中的 25 个获得细粒度提升，原因是先定粗类别再收缩细粒度候选，避免了额外预测负担。相反，先列事件再推断在各模型家族与难度层级上近乎一致地带来损失，表现为与起始能力无关的处理代价。跨协议排序也支持这一分化，封闭集扁平协议之间排序一致性不低于 0.63，开放式协议与各封闭集的一致性不高于 0.27，扁平与层次封闭集之间仍达 0.726，而联合与顺序层次之间为 0.594，说明顺序分解微调排序但未破坏整体结构。

测试时思考的增益同样依赖协议，直接选择任务平均仅提升约 0.03，事件支撑任务可达约 0.12，层次任务约为 0.05，而个别家族几乎无增益。最佳系统的优势主要来自第一轮粗类别错误率更低，而非下游纠错更强，困难条件下误差传播进一步放大。从最易到最难，传播误差在所有模型上系统性上升，最佳与最差之间的差距被压缩，表明早期失败决定了顺序推理的上限，延长推理反而可能引入漂移而非纠正结构。

未来工作指向共现活动、过渡行为与长时录音的评测扩展，以及跨文化与跨语言场景的覆盖补齐。典型性与干扰相似度的构建可尝试独立嵌入模型或知识增强嵌入重建，以降低单一空间自证的风险。裁判侧可在语言模型判定之外引入人类判定作为补充校准，低支持标签单独报告不确定性。当前结果表明组合听觉理解是独立能力，不会随通用音频语言预训练自然涌现，评测时应将其作为独立维度，而非整体准确率的附带产物。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，片段时长为 5 秒至 10 秒，单标签设定，CLAP 嵌入用于原型计算，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：无新模型训练阶段，仅做冻结推理探测，分类体系源自 Ego4D 与 Ego-Exo4D 及 HD-EPIC 标签空间，有效数据覆盖 85 个标签与 1,938 个片段
- **算力与训练耗时**：原文未披露训练用硬件型号与数量、训练步数与耗时，评测为约 30 个模型的推理对比，裁判模型在推理硬件上运行
- **核心超参数与配置**：CLAP 嵌入均值作原型，欧氏距离选例，每类至多 20 个中心与 20 个外围，剔除超均值两倍标准差离群，裁判温度为 0.1
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量对应的实测开销，报告以准确率与 Kendall τ 为主，提示模板数为 15 套与 5 套及 10 套
- **开源产物与协议状态**：论文称在伴随网站提供分类体系与评测元数据及提示库与模型输出和评测脚本，源音频因许可不可再分发需持证获取后重建
- **附录与补充材料要点**：附录给出两轮可听性筛选标准与示例及提示库风格家族与全量模型名单和裁判提示词与计分公式及许可说明和全量热图

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.3/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.5/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2460`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2460/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2460.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2460`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：基于SALT标准化与两轮全体一致可听性筛选构建85标签层次体系并保留真实自我中心声学变异，设计基础扎实。

- 核心优势：在约30个冻结LALM上覆盖五协议与四难度条件的系统评测，并以301条目人类四选一对照证实组合推理鸿沟。

- 核心优势：伴随网站以HTTP200集中托管分类体系、元数据、提示、干扰项、模型输出与评测脚本，可直接复算图表。

- 主要短板：典型性与干扰相似度均由单一CLAP嵌入定义且未经独立嵌入交叉验证，CLAP同时用于难度构造可能引入共享偏差。

- 主要短板：结论仅成立于单标签固定时长自我中心短片段四选一评测，未覆盖共现迁移与长录音等场景，且低支持偏斜标签与专有模型泄漏不可核查放大不确定性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
