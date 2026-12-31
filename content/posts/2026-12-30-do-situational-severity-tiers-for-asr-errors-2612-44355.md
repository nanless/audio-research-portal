---
title: "Do Situational Severity Tiers for ASR Errors Match Human Judgment?: A Controlled Single-Error Study of Japanese Business Conversations"
date: 2026-12-30
draft: false
tags: [语音识别, 主观评测, 评测协议, 模型评估, 数据集]
categories: [论文速递]
description: "论文以 112 条各含 1 个受控错误的日语商务转写，对照三层级、0–10 分、LLM 与 CER、BERTScore、句向量等自动指标及人工判断，发现层级粗分约八成一致且 LLM 排序接近上限，但最高层内仍有类型差、绝对水平需少量人工评分校准，结论受单错误、单一领域和展示正确答案等条件限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44355"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "日语商务转写错误的严重度层级与 0–10 分：人评、LLM 与自动文本指标对照"
paper_digest_original_title: "Do Situational Severity Tiers for ASR Errors Match Human Judgment?: A Controlled Single-Error Study of Japanese Business Conversations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.44355v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44355v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44355v1.pdf"
paper_digest_version_manifest_sha256: "7d1f075fd8fb5bace105fdcb82c302c1a7b682fc3d909f086828949b0e67ded7"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "主观评测"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以 112 条各含 1 个受控错误的日语商务转写，对照三层级、0–10 分、LLM 与 CER、BERTScore、句向量等自动指标及人工判断，发现层级粗分约八成一致且 LLM 排序接近上限，但最高层内仍有类型差、绝对水平需少量人工评分校准，结论受单错误、单一领域和展示正确答案等条件限制。"
paper_digest_reader_sections: [{"heading":"等权错误率遮蔽读者后果，单错误控制用来隔离错因","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 16 条商务话语到 112 条单错误转写，再到人评与模型分数","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三层级、0–10 分与自动文本指标各自回答什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"层级粗分约八成一致，连续评分又拆出最高层内的轻重","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"表层编辑量主导 CER 与 BERTScore，句向量只给弱排序却保留否定方向","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"LLM 分数贴近人评排序上限，分数水平却随层级偏移","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"少量人评校准水平很便宜，描述评分倾向却难再提高排序","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单错误控制换来可解释比较，也留下多错误与真实转写缺口","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Knowledge Work Inc."],"name":"Taishi Yamaoka"},{"affiliations":["Knowledge Work Inc."],"name":"Jihun Choi"}]
paper_digest_abstract_sha256: "3c51d8acc8a18b1c76dbb5b78b2a78f505216e283560d0a923d440cf259b31cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"64b31dee998da504d838ee391aa35cd92867b8f3be25e82f3d2414189f1bba9e","url":"/audio-research-portal/client/papers/2026-12-30/2612-44355/citation.bib"},"citation.json":{"sha256":"a9b8cec2991fd8d4a5e4292177df2669398a67711e68b76e8ae730e9bf49e66d","url":"/audio-research-portal/client/papers/2026-12-30/2612-44355/citation.json"},"citation.ris":{"sha256":"bbaba8078b6c4c3683c8740e807f761043dd1489fb7578bff1e9b4b16596ade6","url":"/audio-research-portal/client/papers/2026-12-30/2612-44355/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2beaed37f77663dbe9b73af201699babb88a1a0700186f09b7b2e9f1605b82f4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44355/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "40c8790fac61113cab69d2991ad1f2d5aa5153ae7aa602bdc1b45ebb5ece1a14"
paper_digest_api_reader_plan_sha256: "fe180f1f619aeea6295e56f84b3577f9d6bedd2bbaeccbd4e3cc2e8e42b8cf06"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "be24f353bbda321ddbd3dd0b3ce5079c9410e05bb45d1a7ec1a4ca2983a118b7"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "06bfb5ad1ec2a01230f4627db2804bf3c2a3df1ea13576f384ef51139b2d6f97"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "913b952677ac1fa277fc844f6ff7b9bd0e430c07cc881d3c61ab8fbb7a27d5ca"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6d9f106b76d19a0323b5f2e991326b7eef9c0d98b70058c259a39c8820d6d6fd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 日语商务转写错误的严重度层级与 0–10 分：人评、LLM 与自动文本指标对照

> 英文题目：*[Do Situational Severity Tiers for ASR Errors Match Human Judgment?: A Controlled Single-Error Study of Japanese Business Conversations](https://arxiv.org/abs/2612.44355v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 7.1/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Taishi Yamaoka：Knowledge Work Inc.
- Jihun Choi：Knowledge Work Inc.

## 📌 核心摘要

**问题与瓶颈：** 在会议记录系统中，未参会同事只读自动语音识别（ASR）转写并据此行动：漏掉一个填充词通常无伤大雅，否定词翻转却会颠倒原意。词错率（WER）和字错率（CER）把每个词或字符错误等权计数；CER 中删去填充词与把“ます”改成“ません”可能都只记为一两个字符错误，无法体现后果差异。SITAR（情境失真指标）按读者处境把错误分为三层，但由大语言模型（LLM）给出的层级是否吻合日文商务读者判断、层内是否仍有差异，以及现有字面与语义指标能否补足，仍缺受控证据。

**核心思路与方法架构：** 核心洞察是把严重度视为“错误是否改变未参会读者的工作结果”，并在同一基句上只改一处来隔离错误类型与句长。作者先以 16 条日文商务销售会话基句各生成 7 个单错误版本，形成 112 项、12 类的受控材料，且同一评分者不重复看到同一基句；随后用 80 项收集三层选择、用 112 项收集 0–10 分严重度评分，并同步取得 LLM 层级与评分。分析端按同一基句对齐人类与 LLM 判断，分别比较三层一致性、层内类型评分和配对排序，并以按基句留出的交叉验证比较 CER、两种 BERTScore 距离及 4 种句子嵌入余弦距离，检验现有指标能否补足层级所未解释的差异。该研究不训练 ASR 或新严重度模型，现有指标与 LLM 均按冻结设定评测，另用人类评分做回归校准。

**关键实验与核心代价：** 在 80 项三层选择调查的准确率（ACC）评测中，LLM 多数层级与人类众数层级一致 63 项（79%）；在最高层 T2 的 45 项中一致 43 项，17 项分歧中有 15 项由人类判得更重。按 LLM 三层汇总 112 项人类 0–10 分严重度评分，T0、T1、T2 组的均值分别为 3.0、5.1、7.1，随 LLM 层级升高而增加。在模型 T2 的 49 项内，T2 子集各类别均值为否定 8.0、金额 7.5、日期 7.2、专名 6.7、条件/范围 6.6，否定较金额项高 0.5 分；混合效应模型显示否定比条件高 1.9 分（区间 1.3–2.6），而否定较金额项的区间包含 0，说明层级仍不能消解层内差异。在 112 项单错误转写上，以与人类严重度评分的 Pearson 相关评测，CER 为 -0.14，低于 ruri-large 句子嵌入余弦距离的 0.44，两种 BERTScore 距离为 -0.27 和 -0.33，也低于 ruri-large 的 0.44。在 235 组同基句且人类评分至少差 1 分的配对中，按 ACC 的排序正确率 CER 为 45%，ruri-large 为 77%，后者高于前者。在 112 项上，LLM 与人类严重度评分的 Pearson 相关为 0.92（95% 置信区间 0.89–0.95），高于 ruri-large 的 0.44 与 CER 的 -0.14；T2 子集内 LLM 的 0.64 高于 ruri-large 的 0.05。在 112 项的按基句留出交叉验证中，线性校正使 LLM 评分的平均绝对误差（MAE）从 1.38 降至 0.58；写入人类评分倾向提示后，MAE 从 1.44 降至 0.65，但 Spearman 排序相关仅增 0.01，未带来清晰排序收益。

**适用边界与深读导览：** 结果来自同一领域的人工构造单错误转写，评分者同时看到正确文本和错误位置，不能直接外推到真实读者在未提示错误时的理解、决策或行动。每个错误类型只有 7–11 项，相邻类型排序并不稳定；11 个否定项中有 9 个是同一类句末“す→せん”改动。多错误句只有 12 项、11 名评分者的初步结果：在 0–2 分量表上，以两个单错误中较重者预测整体判断的 MAE 为 0.17，低于 SITAR 规则的 0.20、noisy-OR 的 0.30 和求和规则的 0.42，但多错误交互仍未充分验证。数据仅声明可向作者索取，LLM 推理硬件、采样参数与随机种子未完整披露；深读时应重点核对三层边界、层内类型差异、否定方向与层内短距离的分离，以及 LLM 排序和水平校准能否外推到其他提供方、领域和共存错误。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 等权错误率遮蔽读者后果，单错误控制用来隔离错因

会议录音经自动语音识别（ASR）转成文字后，没有参会的同事常常只读转写就继续跟进工作。缺一个语气词通常不影响后续行动，但“我们会下单” 被写成“我们不会下单”，读者得到的结论就相反。日语中否定标记常落在句末，把「ます」 改成「ません」 只需很小的文本改动，却可能翻转整句含义；一个单字助词还可能改变谁对谁做了什么。因而，读者感知的严重度取决于错误后果，超出错误个数本身。

词的错误率（WER）与字符错误率（CER）按词或字符逐次计数，分别刻画错误数量；上述后果差异需要层级或评分另行表达。已有自动路线包括：按 SITAR 给错误分三档，用 BERTScore 或句向量距离比较语义差异，以及让大语言模型（LLM）直接评分。这些工具是否适合日语商务转写，取决于它们是否与未参会读者的严重度判断同向且同水平，而原文正是在同一批受控条目上检验这一点。

论文把严重度写成两种变量：三层类目 T0、T1、T2，以及 0–10 的连续评分。每条转写只放入 1 个受控错误，使错误个数固定，从而比较不同错误类型；在真实 ASR 输出中，错误数与类型会一起变化，较高的错误率也可能来自句子中错误更多，因此评价轻重时需要分离数量与类型。本研究以日语文本对为输入，关注转写后的严重度判断；声学模型性能由音频与解码评价另行考察。

### 从 16 条商务话语到 112 条单错误转写，再到人评与模型分数

数据从一个受控文本库开始：作者准备 16 条销售会议场景中的基础话语，长度 32–48 个字符，平均 39.5 个字符；每条含语气词或自我修正，多数含姓名、日期和金额。每条基础话语再生成 7 条转写，每条只在一处改动且对应不同错误类型，按 16×7=112 得到 112 条条目，覆盖 12 种错误。基础话语与错误先用 Claude 起草，再由作者检查和修改。去掉标点后，这些条目的 CER 中位数为 4.6%，范围为 2.3%–23.3%。

以否定错误为例，正确文本「発注します」 是“我们会下单”，转写「発注しません」 是“我们不会下单”；两段读音 shimasu→shimasen 的音素编辑距离为 2。这里比较的是文本对，声学读音用于说明音素编辑距离。它属于 11 条否定错误，在 0–10 分问卷中一定被评分；层级问卷只覆盖 112 条中的 80 条，因此比较层级时分母是 80，比较分数时分母是 112。下游有 4 个去处：人的多数层级、人的平均分、LLM 的多数层级与平均分，以及 CER、BERTScore 和句向量距离；这些输出再进入交叉表、混合模型、相关与成对排序。

问卷表分成 7 份，每份 16 条，7×16=112，恰好从 16 条基础话语各取 1 条，使每位评分者只看到每条基础话语的一种版本。层级调查有 159 份回应，剔除未通过注意力检查或在 16 题中相同选择达到 15 个及以上（≥15 个）者，留下 112 位评分者，其中销售经验组 52 位、无销售经验组 60 位；每条获得 17–26 个有效判断，中位数 24 个。

0–10 分调查有 211 份回应，按同一排除规则留下 145 位评分者，销售经验组 70 位、无经验组 75 位；每条获得 14–24 个评分。两轮主调查由不同参与者完成。筛选调查本身有 2,000 名年龄 20–64 岁的调查对象；至少 1 年销售经验（≥1 年）者 873 人归入销售经验组，无经验者 1,051 人归入另一组，另有 76 人不足 1 年而未进入主调查或分析。

### 三层级、0–10 分与自动文本指标各自回答什么

层级采用 SITAR 的三档定义：T0 保留情境而只改措辞；T1 改变读者的感知但保留预期结果；T2 改变最终结果。SITAR 还把档与档之间按三分之 1 级扩展成 7 个位置，本文使用其中三档。层级是离散的有序类目变量；人评层级取多数选择，4 个平局按所选层级的均值处理，模型层级取 4 个 Claude 模型的多数票。4 个模型包括 Claude Haiku 5.5、Sonnet 5.5、Opus 5.5 和 Fable 5.2。

连续分取 0–10，0 表示“无影响”，10 表示“直接导致严重麻烦、错误决策或行动”。人评分者在正确文本与转写并排、差异处高亮的界面下，被要求设想自己没有参会、只能依靠转写行动；条目人评分是所有评分者分数的均值。LLM 收到相同情境与量表，只问分数；4 个 Claude 模型各运行 2 次不同条目顺序，条目模型分是 8 次输出的均值。层级取第一遍同时回答分数与层级的结果，连续分取第二遍只问分数的结果，以免刚把条目判为 T0 就把分数拉向 0。原文只称使用默认设置，温度等采样参数未披露。

自动指标都以文本对为输入，计算一个标量后与人评分比较。CER 去掉标点后比较表层字符；BERTScore 用 bert-base-multilingual-cased 与 cl-tohoku/bert-base-japanese-v3 两个编码器，并把分数改成距离 \(1-\mathrm{F1}\)；句向量距离使用 multilingual-e5-large、GLuCoSE-base-ja-v2、ruri-large、LaBSE 四个编码器计算余弦距离。主结果报告 Pearson \(r\)、Spearman 等级相关、模型 T2 层内的 \(r_{\mathrm{T2}}\)、与改动字符数的相关，以及在 235 对来自同一基础话语且人评分相差至少 1 分（≥1 分）样本中的成对排序准确率；置信区间用按条目重采样的 95% 自助法。各距离定义不同，需按相应方向解释相关符号；数值大小对应的严重程度取决于具体指标。

全文使用现成的 LLM 与冻结文本编码器：LLM 仅按提示作判别与打分，编码器计算距离；后文的线性校准与岭回归属于条目级统计分析，模型权重保持不变。相关流程处于推理与统计校准阶段，与生成式反向采样这一训练机制分属不同环节。运行方式为离线批处理，使比较成本较低；复现时需固定模型版本、提示和原文默认设置。

### 层级粗分约八成一致，连续评分又拆出最高层内的轻重

#### 人工层级与模型层级的错位

先看只覆盖 80 条的层级问卷。每条的模型层级由 4 个 Claude 模型多数票决定，人评层级由多数读者决定，选项（a）（b）（c）分别对应“内容不变”“分散注意但结果不变”“结果改变”。下方完整表把两条层级轴与 3 条个体选择比例放在同一分组内；右侧三列的分母是该模型层级内的个体判断数，能直接看出数量与分歧方向。

| LLM tier | Items | Human tier T0 | Human tier T1 | Human tier T2 | Judgments (a) | Judgments (b) | Judgments (c) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T0 | 16 | 7 | 9 | 0 | 44% | 44% | 12% |
| T1 | 19 | 0 | 13 | 6 | 14% | 46% | 40% |
| T2 | 45 | 0 | 2 | 43 | 9% | 23% | 69% |

按表中三行相加，人评与模型同层的有 7+13+43=63 条，63÷80=78.75%，原文取整报告为 79%，科恩 κ 为 0.63；模型判为 T2 的 45 条中有 43 条也被人评为 T2。17 条分歧全部只差一层，其中 15 条是人的层级更重，2 条是模型更重。个体判断也同方向：模型 T0 条目中选（b）或（c）的合计 44%+12%=56%，模型 T1 条目中选更高一层（c）的为 40%，而选更低一层（a）的仅 14%。

两侧边界呈现不同模式。T0 与 T1 之间的 T0 条目几乎被均分在“内容不变” 和“分散注意” 两端，所以语气词或书写变体可同时符合两种描述；T1 与 T2 之间，19 条模型 T1 中有 6 条被多数人放到 T2，模型会把它们当作保留结果。评分者间一致性只属中等：中位条目有 64% 的人选最常选项，条目平均选择的分半信度为 0.89。

#### 0–10 分与最高层内部差异

接着使用覆盖全部 112 条的评分问卷，按模型三层级汇总人评分，并保留 Claude 与 Gemini 的模型分数列以便观察水平差。下表的人均值与标准差单位都是 0–10 分。

| Tier | Items | Human mean | SD | Claude | Gemini |
| --- | --- | --- | --- | --- | --- |
| T0 | 22 | 3.0 | 0.9 | 0.5 | 0.3 |
| T1 | 31 | 5.1 | 1.2 | 3.3 | 3.5 |
| T2 | 59 | 7.1 | 0.9 | 7.2 | 8.7 |

人评分均值随层级升为 3.0、5.1、7.1；Spearman 相关为 0.81。把评分者与条目设为随机效应后，T1 比 T0 高 2.0 分（95% 置信区间 1.5–2.5），T2 比 T0 高 4.1 分（3.6–4.5）；145 位评分者中有 126 位给自己的 T2 条目打分高于自己的 T0 条目。名义严重度为 0 的 T0 层级中，语气词与功能词变体的人评均分仍达 2.6–2.7 分，而模型只给 0.0–0.3 分。层级解释条目均分方差的 73%，错误类型解释 81%，说明档内仍有信息。

人评分条目均值可靠，单人波动较大：单人组内相关为 0.33，条目均分分半信度为 0.91；有/无销售经验者之间的条目排序相关为 0.86，男女之间为 0.83，因此比较对象是条目均分。下面只看模型 T2 中否定、金额、日期、专名、条件/范围 5 种类型的 49 条，列出连续评分与层级问卷中选“结果改变” 的比例。前两列来自 112 条评分数据，最后比例列来自 80 条层级问卷，两个分母不同。

| Error type | T2 items | Mean score | “Result changes” |
| --- | --- | --- | --- |
| Negation | 11 | 8.0 | 77% |
| Amount / quantity | 10 | 7.5 | 81% |
| Date / time | 11 | 7.2 | 70% |
| Proper noun | 11 | 6.7 | 57% |
| Condition / scope | 6 | 6.6 | 59% |

连续分仍把最高层拆开：否定 8.0 分，按表中均值比条件/范围高 1.4 分（8.0−6.6），混合效应模型估计的该差值为 1.9 分（95% 置信区间 1.3–2.6），比专名高 1.3 分（0.6–2.0），比日期高 0.8 分（0.1–1.5）。否定比金额高 0.5 分，该差值区间为 −0.2 至 1.2，包含 0，现有样本只把这一差异视为尚未确认。类别选择比例与连续均值呈不同排序：金额 81% 被认为结果改变，略高于否定的 77%，而连续均值却是否定更高；比例的分母是各类型条目数，需与均值分开读取。

#### 类型间差别与助词例外

助词错误暴露出单权重的困难。10 条助词错误在模型层级中分为 T0 3 条、T1 5 条、T2 2 条，人评分均值覆盖 4.0–7.1；同样改一个助词可能无害，也可能改变谁对谁做什么。例如「木村から」（从木村）改成「木村に」（向木村）会反转交付方向，该条被评为 7.1 分。每种类型只有 7–11 条，相邻类型均值差估计较粗，所以原文只解释置信区间不含 0 的差异。

若把 80 条的模型层级换成多数人层级，T1 与 T2 个体分数分布重叠从 71% 降到 60%，差为 −11 个百分点（95% 置信区间 −22 至 −2）；T1 条目均分反而高过 T2 条目的成对比例由 15% 降到 4%，而解释方差仍为 73%。人评层级在 T1/T2 边界切得更准，并筛出更多边界案例；档内差异仍由连续分呈现。

### 表层编辑量主导 CER 与 BERTScore，句向量只给弱排序却保留否定方向

#### 表层距离与编辑字符量

评分问卷覆盖全部 112 条，因此这里每个指标与同一条目的人评分相关，分母为全部 112 条，与前一问卷的 80 条不同。若一个距离指标符合“差得越远越严重” 的直觉，它与 0–10 人评分应当正相关；成对排序沿用前节定义，编码器全部冻结，112 条只用于评价。

| Metric | Pearson r | Spearman ρ | rT2 | Pair accuracy | redit |
| --- | --- | --- | --- | --- | --- |
| CER | −0.14 | −0.19 | −0.11 | 45% | 0.90 |
| BERTScore distance (multilingual BERT) | −0.27 | −0.28 | 0.18 | 34% | 0.83 |
| BERTScore distance (Tohoku BERT v3) | −0.33 | −0.35 | −0.14 | 33% | 0.74 |
| Sentence-embedding distance (multilingual-e5-large) | 0.35 | 0.40 | 0.27 | 66% | 0.19 |
| Sentence-embedding distance (GLuCoSE-base-ja-v2) | 0.16 | 0.33 | −0.12 | 66% | 0.19 |
| Sentence-embedding distance (ruri-large) | 0.44 | 0.51 | 0.05 | 77% | −0.08 |
| Sentence-embedding distance (LaBSE) | 0.26 | 0.29 | 0.17 | 63% | 0.30 |
| Human score |  |  |  |  | −0.26 |

表中 CER 与 BERTScore 距离都是负相关：CER 的 \(r=-0.14\)（95% 置信区间 −0.29 至 0.01，含 0），成对排序仅 45%；2 个 BERTScore 编码器为 −0.27 与 −0.33，排序更低到 34% 与 33%。4 个句向量距离转为正相关 0.16–0.44，排序 63%–77%，ruri-large 的 0.44 最高，但它在模型 T2 层内只有 0.05。CER 与改动字符数的相关高达 0.90，而这些条目的改动字符数与人评分相关 −0.26；14 条改动至少 4 个字符的条目正是无意义词、语气词和删除，因此表层指标和错误类型在该设计里仍缠在一起。

把 112 条逐条画在去标点 CER 与人评均分平面上，并用形状标出模型层级，可以核对表格里的弱相关是否由少数点驱动。

![原论文 Figure 2：CER and human score (112 items). Marker shape shows the LLM tier.](/audio-research-portal/images/papers/2612.44355/figure-2-7ad06baf211e5de8.png)

*论文图 2：CER 与人评均分散点：按模型层级标记 T0、T1、T2，横轴为去标点后的 CER，纵轴为 0–10 分（原论文 Figure 2）。*

点云随 CER 增大呈横向散布；T0 方块与 T1 三角在低 CER、低到中人评分处大量重叠，T2 圆点在 CER 约 2%–14% 间广泛分布。横轴最右端 CER 约 23% 的 T1 三角点人评分只有约 4.0；反过来，CER 约 2%–4% 处仍有多个 T2 圆点落在约 7–8.5 分。图中整体标注的 Pearson 相关为 −0.14，与上述弱相关一致。

#### 句向量距离的排序与误排

句向量距离虽把方向转正，却只回答句子表示移动了多远。按类型均值排名，人把同音异义词排第 9，ruri-large 与 multilingual-e5-large 都把它排到第 2；助词错误被排得接近语气词，而助词中人评分可从 4.0 到 7.1。距离对否定仍有响应，只是排序较弱；逆转含义需要在方向信息里判断，单凭距正确句的远近不够。

下面取 11 条含否定项话语中距离与评分等级相关最低的一条，把 7 条单错误转写放到二维度量多维尺度分析（MDS）平面；左右分别为 ruri-large 与 multilingual-e5-large，括号内是同一转写的人评分。

![原论文 Figure 3：Cosine distance of seven erroneous transcripts of one utterance from the correct text (×),…](/audio-research-portal/images/papers/2612.44355/figure-1-a44ea62d63314f66.png)

*论文图 1：同一话语 7 个错误转写的二维度量 MDS：左为 ruri-large，右为 multilingual-e5-large，颜色对应人评分（原论文 Figure 3）。*

两个子图都以 × 标正确转写，用标出 0.01 与 0.03 的同心圆作余弦距离参照。ruri-large 面板中，8.6 分的否定位于 × 左下方、0.01 内圈之外且在 0.03 外圈之内，真正紧邻 × 的是 6.0 分的 particle；4.3 分的同音异义词与 5.7 分的姓氏在上方更远。multilingual-e5-large 面板中，3.6 分的无意义词落到外圈附近，8.6 分的否定位于 × 右侧、介于 0.01 与 0.03 两圈之间。二维投影会压缩部分距离（两面板应力为 0.09 与 0.11），排序失配与原文的相关系数一致。

#### 否定方向与距离丢掉的信息

为检查嵌入内部是否保留距离之外的信息，作者把错误句与正确句的 L2 归一化向量相减，得到差异向量，再用岭回归从距离、差异向量、二者联合或错误类型独热编码预测人评分，按整条基础话语留一交叉验证。错误类型本身对未用于拟合的条目预测相关为 0.87；把差异向量加到类型上几乎不变，4 个编码器×3 种主成分数共 12 种设置下，增益的置信区间都跨越 0。控制类型均值后，残差相关最多为 0.22；仅从差异向量分类 12 类错误的正确率为 23%–33%，高于总选多数类的 10%，但稳定性仍有限。

否定是一个例外：112 条中 11 条否定差异向量的平均余弦相似度为 0.30–0.44，其他类型不超过 0.14；但 11 条里有 9 条都是同一处「す→せん」，可能只是字符相同。为区分字符与语义，作者重写 14 条基础话语的句尾为 10 种表达，并比较它们与「す→せん」 差异方向的余弦相似度；该方向由其余 13 条基础话语估计。下方 4 个分面分别为 4 个句向量编码器，点为 14 条上的均值，横条为范围。

![原论文 Figure 4：Cosine similarity between the difference vectors of ten rewrites of the end of the sentence and…](/audio-research-portal/images/papers/2612.44355/figure-3-3743acbfb96a066d.png)

*论文图 3：10 种句尾改写相对「す→せん」 差异方向的余弦相似度：4 个编码器分面，颜色区分是否反转语义（原论文 Figure 4）。*

反转语义的 5 种改写——包括「ません」「ないです」「ない」 和「のは無理です」 等——在 4 个分面都靠右，原文汇总相似度 0.52–0.84；含有「ません」 却不反转语义的「に違いありません」 等只有 0.03–0.34，既不否定也不含「ません」 的改写为 0.02–0.11。因而嵌入确实编码了一个可复用的“意义反转方向”。压成单一余弦距离后，方向信息减少；以 ruri-large 为例，真正变成否定的改写离原句 0.023–0.028，不否定改写只有 0.001–0.009，专名错误平均 0.035 反而更远。高严重度错误可能沿某个方向移动一小步，而低严重度专名替换造成大位移；要识别意义反转需保留或显式利用方向，单靠余弦距离难以恢复。文本错因识别在真实 ASR 中仍待研究，助词角色反转是否有独立方向也有待验证。

### LLM 分数贴近人评排序上限，分数水平却随层级偏移

LLM 分与同一批条目的人评分比较，成对排序沿用前节口径，区间仍按条目重采样。除 4 个 Claude 模型均值外，还用 Gemini Helium 按同流程作跨提供方检查，并重列此前最好的 ruri-large，便于看增益。

|  | r | ρ | rT2 | Pair acc. | redit |
| --- | --- | --- | --- | --- | --- |
| Claude (mean) | 0.92 | 0.90 | 0.64 | 96% | −0.28 |
| Gemini | 0.90 | 0.89 | 0.55 | 95% | −0.33 |
| ruri-large | 0.44 | 0.51 | 0.05 | 77% | −0.08 |

Claude 4 个模型均值与人评的 Pearson \(r=0.92\)（原文 95% 置信区间 0.89–0.95），Spearman 为 0.90，成对排序 96%；Gemini 为 0.90、0.89、95%，二者都远高于 ruri-large 的 0.44、0.51、77%。0.92 已接近由人评均值可靠性给出的约 0.95 上限，所以后续调整提示的提升空间很小。档内也保留了信息：Claude 的 \(r_{\mathrm{T2}}=0.64\)、T1 层内 0.74，而其他指标在档内仅约 −0.31 至 0.27；按类型均值排名时各类型均在人评排名 1 位以内。

在 80 条层级问卷上，Claude 区分 T2 高于 T1 的曲线下面积为 0.96，句向量距离为 0.61–0.67；在人评 T2 的 49 条内相关为 0.69。下面把两个 Claude/Gemini 面板的 LLM 分与人评均分逐条对照；形状对应模型 T0、T1、T2，虚线是两轴相等的等分线，实线是线性拟合线，可同时看排序与水平。

![原论文 Figure 5：LLM scores and human scores (112 items). Dashed line: equal scores. Solid line: linear fit.](/audio-research-portal/images/papers/2612.44355/figure-4-4ebb72b482c8df42.png)

*论文图 4：Claude 4 个模型均值与 Gemini 分数对人评均分的散点：虚线为等分线，实线为线性拟合（原论文 Figure 5）。*

左面板 Claude 4 个模型均值在低分段多高于等分线，即人评分比模型分高；到高分段实线落到等分线下方，模型相对人评偏高但幅度较小。右面板 Gemini 的倾斜更明显：轻错处模型低于人，重错处模型高于人。两面板逐条相关仍分别为 0.92 与 0.90，说明主要差异在评分水平，排序一致性保持。

水平偏移随层级变化。4 个 Claude 模型平均比人评低 0.9 分，偏移随层级为 T2 +0.1、T1 −1.7、T0 −2.5 分；Gemini 则为 T0 −2.8、T1 −1.5、T2 +1.6 分，方向在两端不同。人倾向避开量表低端，模型会把语气词直接给 0；单一常数平移会让轻错和重错顾此失彼，后续因此采用单独拟合或提示校准。

### 少量人评校准水平很便宜，描述评分倾向却难再提高排序

为了分开“排序” 和“水平”，作者比较提示变体与线性后处理。平均绝对误差与偏差都以 0–10 分为单位，偏差按“预测减人评” 定义，所以负值表示模型整体打低；每条模型分都以 4 个模型均值为基准。描述人的评分倾向时，提示包含其余 84 条的错误类型均分，以及人很少使用 0 或 10 的观察。

| Condition | r | ρ | MAE | Bias |
| --- | --- | --- | --- | --- |
| Plain prompt, first run | 0.92 | 0.90 | 1.44 | −0.88 |
| Plain prompt, second run | 0.93 | 0.91 | 1.36 | −0.96 |
| Differing span marked | 0.93 | 0.91 | 1.34 | −0.85 |
| Human tendencies described | 0.93 | 0.90 | 0.65 | −0.15 |
| First run + linear correction | 0.91 | 0.89 | 0.61 | 0.00 |
| Error-type mean only (no LLM) | 0.87 | 0.83 | 0.76 | −0.02 |

普通提示的两次运行已有 0.08 分平均绝对误差和 0.01 相关系数波动；描述人的评分倾向后，平均绝对误差从 1.44 降到 0.65 分，差 −0.79 分（95% 置信区间 −0.95 至 −0.62），排序相关增约 0.01（区间 0.00 至 +0.03），与运行波动处于同一量级。标出差异区间也只到 1.34 分。仅用从其他 84 条得到的错误类型均值、不调用 LLM 时，相关已达 0.87，说明类型均值解释了大量排序。

对普通提示作线性拟合可得 \(\text{人评}=2.91+0.59\times\text{模型分}\)。用全部条目拟合时，12 种错误类型中有 11 种平均残差绝对值在 0.4 分以内；功能词变体是唯一置信区间排除 0 的类型，残差 −0.45 分（−0.83 至 −0.13）。按整条基础话语留出 4 条、用其余 12 条拟合的交叉验证中，平均绝对误差从 1.38 降到 0.58 分；只随机取 20 条人评来拟合，误差仍有 0.60 分，接近用其余 84 条的结果。

Gemini 用同类线性校准可把交叉验证平均绝对误差从 2.00 降到 0.67 分，说明校准思路跨提供方有用；两提供方的斜率与截距需分别拟合。提示里描述人倾向与线性校准效果接近；区别在于提示所需均分仍来自人类评分，而校准还需一组人评条目。两者都在推理与统计后处理阶段完成，模型权重保持不变；输出为评分校准，转写文本保持原样。这些“够用” 的数量只在本领域、本批条目与这些模型版本下成立，换领域仍需重新留出人评条目。

### 单错误控制换来可解释比较，也留下多错误与真实转写缺口

结果支持分工使用而不是让一个数包办：三层级适合先筛掉改变结果的严重错误，0–10 分适合在同类转写间排优先顺序；CER 可保留“错了多少” 的信息，LLM 分补充“后果多重”，若不同模型分数要比较或要卡阈值，再用少量人评条目校准水平。这里的前提是任务只关心转写文本后果；论文没有验证真实会议中多个错误同时出现时怎样合并。

内部效度来自控制：每条只改 1 处，所以能把类型与错误数分开；代价是外部效度窄。基础话语只有 16 条且来自单一销售场景，每类错误只有 7–11 条，相邻类型的细排序并不稳；11 条否定中 9 条都是同一句尾「す→せん」，句中否定和反义词未测。当前分数是读者在看见正确文本和错误位置后给出的预期影响，不等于读者只看转写时的理解或真实业务行动；对无意义词等，正确文本可能降低其评分。

评分者与来源还带来偏差。没有人同时参加两轮调查，条目数足够做条目均值但单人一致性有限；有效者在年龄分布上偏向年长，且注意力题筛掉不少年轻回应，含提示中点的问卷与不含者又覆盖不同条目集合。调查条目由 Claude 起草，随后又由 Claude 打分，是否存在同源偏好尚未检验；Gemini 检查虽复制了排序，却给出相反方向的水平偏移。

复现边界也清楚：数据不公开，但转写和条目级分数可向作者申请；论文未说明代码、权重或演示公开，也没有音频推理、采样率、延迟或计算费用可复算。多错误试点只有 24 条和 11 位评分者，其中 12 条双错误；用其中更严重的单错预测双错条目的平均绝对误差为 0.17（0–2 量表），SITAR 规则约 0.20，概率合并约 0.30，求和约 0.42，样本太小只能作预实验。真实 ASR 输出、其他领域、只看转写而不展示正确答案的读者，仍待后续调查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：本论文不处理音频波形，只处理日语文本转写；未披露采样率、帧长、码率、通道数、特征维度、前瞻延迟或 RTF。研究对象是 16 条基础话语构造的 112 条单错误文本，而非真实 ASR 输出。
- **训练与评测数据**：无模型训练。评测数据为日语商务会话的 16 条基础话语（32–48 字符，平均 39.5 字符）构造的 112 条单错误文本，覆盖 12 种错误；评分问卷用全部 112 条，层级问卷用其中 80 条。筛选调查 2,000 人；至少 1 年销售经验者 873 人，无经验者 1,051 人，不足 1 年者 76 人未进入主调查。层级问卷由 159 份筛至 112 位评分者，评分问卷由 211 份筛至 145 位评分者。
- **算力与训练耗时**：无模型训练阶段。原文未披露 GPU、TPU 或 CPU 型号与数量，也未披露模型调用耗时或问卷平台硬件；4 个 Claude 模型与 1 个 Gemini 检查模型均按默认设置调用。
- **核心超参数与配置**：无优化器、学习率或批大小。每个 LLM 把 112 条分为 4 批、每批 28 条，并以不同条目顺序运行 2 次；Claude 条目分数取 4 个模型共 8 次均值，Gemini 取 2 次均值。层级取第一遍同时询问分数与层级的结果，连续分取第二遍只问分数的结果。温度等采样参数原文未披露。岭回归正则强度在训练折内选择，原文未报具体值。
- **推理速度与部署开销**：未做 ASR 或音频推理；未披露延迟、TTFA、RTF、吞吐、显存或费用。LLM 评分工作量为 4 个 Claude 模型各运行 2 次，再加 Gemini 2 次，覆盖 112 条；每次只需输出一个 0–10 分，调用耗时与费用未报告。
- **开源产物与协议状态**：原文明确数据集不公开；转写与条目级分数可向作者申请。代码、模型权重与演示没有公开说明。
- **附录与补充材料要点**：附录给出人评与 LLM 的问卷场景、按错误类型划分的层级计数、单独询问层级与 Gemini 检查、提示变体、嵌入差向量岭回归、评分者属性和多错误试点。所有结论仍限于 16 条基础话语构成的单错误日语文本。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.44355v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：受控设计在 16 条同一基句上每项仅改一处，形成 112 项 12 类材料，并用 80 项三层判断、112 项 0–10 分及 235 组同基句配对控制句间差异。

- 核心优势：统计比较较完整：LLM 评分总体 Pearson r 为 0.92、同基句配对正确率 96%、T2 内 r 为 0.64，并提供混合模型、bootstrap 区间和按基句留出交叉验证。

- 核心优势：差向量分析在 12 种编码器与主成分配置中均未显示可靠增益，同时保留负相关、低配对准确率和层内失效等负结果，增强了诊断结论的可信度。

- 主要短板：基句仅 16 条且来自单一销售领域，每类仅 7–11 项、11 个否定项中 9 个属同一句末改动，多错误仅 24 项 11 人的预实验，缺少跨领域和真实 ASR 输出验证。

- 主要短板：评分者同时看到正确文本与高亮错误，测的是预期影响而非实际理解、决策或返工；条目由 Claude 起草且 Claude 又参与层级和评分，存在构念与来源单一风险。

- 主要短板：摘要称“模型 T2 的 49 项”，而账本中 LLM 的 T2 为 59 项，且表 3 与正文对 Claude T1 偏移留有未解释的舍入差，影响关键口径核对。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
