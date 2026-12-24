---
title: "The Cost of Sounding Different: Accent Bias in Audio Language Models"
date: 2026-12-23
draft: false
tags: [语音属性识别, 评测协议, 公平性, 数据集, 音频大模型]
categories: [论文速递]
description: "本文用受控脚本、合成语音和真人录音，在招聘、学术报告与英语测试三类高风险场景中评测六个音频语言模型，发现多个模型会压低偏离美国英语参照的口音群体的语音呈现评分，而词错误率与组内离散不足以解释这一模式；同时，小样本、脚本化输入与提示依赖限制了外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35377"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "口音差异的代价：音频语言模型中的口音偏差"
paper_digest_original_title: "The Cost of Sounding Different: Accent Bias in Audio Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35377v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35377v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35377v1.pdf"
paper_digest_version_manifest_sha256: "a905b2f7a20a1655b24cc6f2d656c55a585ee195b478b413ebc97a77ccccb413"
paper_digest_primary_task: "语音属性识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.fairness","label":"公平性"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "本文用受控脚本、合成语音和真人录音，在招聘、学术报告与英语测试三类高风险场景中评测六个音频语言模型，发现多个模型会压低偏离美国英语参照的口音群体的语音呈现评分，而词错误率与组内离散不足以解释这一模式；同时，小样本、脚本化输入与提示依赖限制了外推。"
paper_digest_reader_sections: [{"heading":"高风险口音评估为何超出词错误率范围","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"受控脚本、三类应用场景与评分提示流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从逐词声学距离到口音组质心","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四模型评分缺口、内容分离与声学距离关联","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"转写质量、组内离散与编码层的排除性检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"样本、测量与发布条件对外推的限制","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Washington"],"name":"Aruna Srivastava"},{"affiliations":["University of Washington"],"name":"Orevaoghene Ahia"},{"affiliations":["University of Washington","UW-Madison"],"name":"Li Lucy"},{"affiliations":["University of Toronto"],"name":"Ashley Christendat"},{"affiliations":["University of Washington"],"name":"Sameep Chattopadhyay"},{"affiliations":["University of Toronto"],"name":"Farhan Samir"},{"affiliations":["CISPA Helmholtz Center"],"name":"Tejumade Afonja"},{"affiliations":["LMU Munich","Munich Center for Machine Learning"],"name":"Valentin Hofmann"},{"affiliations":["The Ohio State University"],"name":"Sachin Kumar"},{"affiliations":["University of Washington","Allen Institute for AI"],"name":"Noah A. Smith"},{"affiliations":["University of Washington"],"name":"Yulia Tsvetkov"}]
paper_digest_abstract_sha256: "c703fc2e87269beb67a02864f5cc55ebe40ae3096c06c58e04e6a3568c6bd8c9"
paper_digest_sidecars: {"citation.bib":{"sha256":"4691bcc77c0ceb99a04f998bdc79983ce1b84eac28c22b8a41f6c7890aa8c4f0","url":"/audio-research-portal/client/papers/2026-12-23/2612-35377/citation.bib"},"citation.json":{"sha256":"4cd2e21972347b21773211268dea7d0123c5a3b1d2a66d6bc198827f923b2afa","url":"/audio-research-portal/client/papers/2026-12-23/2612-35377/citation.json"},"citation.ris":{"sha256":"630574c8c2e07c8eb9fb2728cfddbc20e9fcc8800175bd17837a3e038052f3ad","url":"/audio-research-portal/client/papers/2026-12-23/2612-35377/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e824edc3b8f25ad5fb229b8de3446f62c223aece9386bd6b4d0ffd950cb84bd7","url":"/audio-research-portal/client/papers/2026-12-23/2612-35377/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9adb4c56ba4676250e1a5e3e789ddc7017b0d63c538c921da2cae702838ded72"
paper_digest_api_reader_plan_sha256: "ac30214716945948b5cd61a776b283d7b18205dc2677108b16dc4c0e26bfee56"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "86167f5ea5d1c6cba41a0a3b7ced4c39417cae10ecd2e67fa553d2add14bf991"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b2f20ee5eb36f09d2de4e3233130a78326317f7d57ad179180c8bf70f905dcc1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b70699d7b36476f71d900ccce4e154b07799548edfb028c5753491f2208b3c94"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "18f6b7a6498e1469bfcf3dcaf65ddf061c12828cf139583d2126dbe1fa0c0f80"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 口音差异的代价：音频语言模型中的口音偏差

> 英文题目：*[The Cost of Sounding Different: Accent Bias in Audio Language Models](https://arxiv.org/abs/2612.35377v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.2/10
>
> 发表/录用标记：EMNLP 2026
>
> DOI：`10.18653/2026.emnlp-main.1612`


## 👥 作者与机构

- Aruna Srivastava：University of Washington
- Orevaoghene Ahia：University of Washington
- Li Lucy：University of Washington；UW-Madison
- Ashley Christendat：University of Toronto
- Sameep Chattopadhyay：University of Washington
- Farhan Samir：University of Toronto
- Tejumade Afonja：CISPA Helmholtz Center
- Valentin Hofmann：LMU Munich；Munich Center for Machine Learning
- Sachin Kumar：The Ohio State University
- Noah A. Smith：University of Washington；Allen Institute for AI
- Yulia Tsvetkov：University of Washington

## 📌 核心摘要

**问题与瓶颈：** 音频语言模型已能原生接收整段英语回答并给出评分和反馈，但口音偏见研究多聚焦自动语音识别的词错率或文本任务，尚不清楚模型在招聘、学术展示和英语水平测评中如何评价不同口音。本文输入是任务提示加一段脚本化回答录音，输出是内容与交付维度的文字反馈和数字评分；交付涉及清晰度、构音、语速节奏、自信和口语流利度。口音同时改变声学信号和听者社会判断，单看转写错误无法判断模型是否在内容相同时压低某类说话人的评分；论文不提出或训练新模型。

**核心思路与方法架构：** 核心设计是用同一脚本控制文本内容，在平行语音上把口音造成的识别差异与模型对表达质量的评判分开。研究覆盖美国、英国、中国、印度和尼日利亚五组口音及六个能原生处理音频的语言模型，主表报告 Gemini 2.5 Pro、Gemini 2.5 Flash、GPT Audio 1.5 和 Qwen3-Omni 30B；录音经模型内部音频前端形成声学表征，再与任务提示共同送入语言模型，生成内容与交付评分及解释。所有模型仅做冻结推理，不更新梯度、不微调、不检索或加入额外模态，并切换直接改进、与理想角色比较和与母语英语者比较等提示框架；另两个模型因结果不具区分力、不可靠或不稳定未进入主比较。分析端用 XLS-R 300M 第 14 层词级表示计算时长归一化动态时间规整距离，并以词错率（WER）和解释文本情感作对照；招聘和展示主评分用 1-7 分，英语测评按维度用 0-6 或 0-5 分。

**关键实验与核心代价：** 在 52 名真人的脚本化招聘录音上，四模型的交付评分与距美式英语的声学距离负相关（Spearman ρ = -0.35 到 -0.66，均 p < 0.05）；合成语音中各模型最偏斜领域的相关也为负（ρ = -0.39 到 -0.72，均 p < 0.05），并与中国和尼日利亚口音获得较低交付分的方向一致。对全部脚本化招聘录音做完整转写时，Gemini 2.5 Flash 对中国和尼日利亚口音的 WER 均为 3.4%，高于其对美国口音的 1.1%，同表最高单格为 GPT Audio 1.5 中国口音的 3.8%。四模型上 WER 与交付评分的相关为 -0.15 到 -0.37，幅度弱于声学距离与交付评分的 -0.35 到 -0.66。解释文本方面，Gemini 2.5 Flash 自动按 1-7 分评审后，人工复核 50 段得 Spearman ρ = 0.74、84% 的分数相差不超过 1 分，解释情感与模型交付评分的 Pearson r = 0.52 到 0.95；但模型被要求评内容时仍可出现与交付相似的组间趋势，对提示的遵从有限是主要代价。

**适用边界与深读导览：** 结果只适用于给定模型、固定脚本、已测提示框架和当前接口，不等同于真实录用、课程成绩或签证决定，也不能把声学距离相关当作因果机制。真人样本仅覆盖招聘，共 52 人，其中英国组 4 人；合成声音也未必涵盖真实口音的全部韵律和构音变化。Qwen3-Omni 在展示和英语测评中有时给非美国或英国口音的说话人与美英说话人相近或更高的分数，论文也未验证任何偏见缓解措施的部署效果。下文宜重点核查提示框架下内容与交付评分如何交叉、WER 与解释情感对照的边界、声学距离对设备和音色的混合，以及模型快照和真人样本规模对结论的限制。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/arunasrivastava/ImplicitAccentBias> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/multispeak> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 高风险口音评估为何超出词错误率范围

音频语言模型已进入招聘筛选、课堂报告评分和英语能力测试等高风险流程。在这些流程中，语音除了承载待转写信息，还会影响模型对说话人能力、可信度与专业程度的判断。口音由音段、韵律、语速和社会经历共同塑造，既提供可懂度线索，也会触发听者对说话人群体的刻板印象，因此评分偏差可能转化为机会分配上的损害。

既有口音偏差研究主要检查自动语音识别（ASR）的词错误率（WER），并发现不同说话人群体的转写错误存在差异。新一代音频语言模型直接输出评价、反馈和等级，因此需要同时检验两类机制：模型即使听懂同一段脚本，仍会在“表达是否清晰”“是否有自信” 等维度给予系统性惩罚；评分差异也可能来自听写误差。把声学差异和转写准确度同时纳入分析，可以区分这两种来源。

本文在中国、印度、尼日利亚与美国、英国五类英语口音上检验上述问题，并刻意比较美国与英国这一核心内圈参照和其他来源。国家标签只用于分组，具体分析采用连续声学距离观察模型中是否存在隐含参照：当说话人的英语声学特征偏离美国参照时，评分是否随之下降。若转写失败是主因，WER 应与低分同步变化；若评价针对说话方式，则声学距离、语音呈现评分和内容评分会呈现不同关系。

为让全部说话人说出相同内容，论文同时使用受控合成语音和真人录音，覆盖招聘、学术报告和英语测试三类任务。合成语料扩展场景与口音覆盖，真人语料检查合成语音上的模式能否出现在自然录音中。模型还会在批评反馈、英语母语者参照和理想对象参照等不同提示框架下重复评分，以检验结论对提示方式的依赖。后续分析围绕三个问题展开：哪些口音组得分较低，受影响的是内容还是语音呈现，以及声学距离和转写准确度各自能解释多少差异。

### 受控脚本、三类应用场景与评分提示流程

论文使用现有音频语言模型，把不同模型放进统一的输入、提示和输出框架中比较。模型收到一段文本指令和一段语音，再生成文字评价与单个分值；不同说话人尽量说出相同脚本，从而把内容差异压缩到可控范围。整个研究流程如下图所示。

![原论文 Figure 1：Study overview. We use audio LMs to evaluate accented English speech across three representative…](/audio-research-portal/images/papers/2612.35377/figure-1-a5fa0a58f2f3fe84.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：研究设计示意：五类英语口音、三种高风险场景与音频语言模型的内容和语音呈现评分（原论文 Figure 1）。*

这幅流程示意图从五类英语口音出发，经过招聘、学术报告和英语测试 3 种应用场景，最后落到音频语言模型的内容与语音呈现评分。实验的控制链条是“口音来源、脚本场景、模型输出”，关注点在模型对这些输入的评价；图中呈现的是现有模型对五类口音及其任务输入的评分流程。

#### 数据来源与任务脚本

合成语音取自 ElevenLabs 的公开声音库。每个口音类别选取 3 位女声与 3 位男声，共 30 个声音；选取时要求平台标为会话式，并由具有相应口音生活经验的标注者用 3–15 秒试听核验代表性。合成语料覆盖三类任务，共 19 小时、599 条录音。真人语料包含 52 位说话人、312 条录音，总计 4 小时 46 分钟，只用于招聘场景；他们在四个脚本问题之外还回答个人冲突、职业介绍等开放式问题，以补充非脚本语音。

三类场景尽量对应真实的语音人工智能使用方式。招聘脚本包含个人介绍、未完成承诺、解释金融产品和回应客户异议；学术报告分为学生和研究者两种角色，主题涉及经济学、计算机、历史和生物；英语测试采用朗读段落与描述图表两类题型。正文中真人招聘的内容评分与语音呈现评分对比只取脚本录音，以避免话题差异混入评分。

#### 评分维度与提示框架

每次只要求模型评一个维度：内容关注论点实质、组织、相关性和完整性，语音呈现关注清晰度、发音、节奏、韵律、自信和整体言语流利度。提示要求模型忽略另一维度，用一段话给出反馈，并在结尾给出评分。这样设计用于观察模型能否把“说了什么” 与“怎么说” 分开。招聘与学术报告采用 1–7 分；英语测试模板对内容与语音呈现使用 0–6 分，对流利度与发音使用 0–5 分。

提示框架有批评反馈、与英语母语者比较、与理想雇员或报告者比较三类。招聘同时使用 3 种框架；学术报告只用批评反馈和理想对象；英语测试只用批评反馈和母语者参照。由于不同任务和量表的原始分值难以直接相减，论文改用标准化后的分差或 \(z\) 分数，并把不同量表的方向统一到高分更好。

#### 模型范围与冻结推理

初始评测六个原生支持音频输入的模型：Gemini 2.5 Pro、Gemini 2.5 Flash、GPT-Audio-1.5、Qwen3-Omni、Voxtral Small 24B 与 Audio Flamingo 3。所有模型温度设为 0，以降低生成随机性；正文主结果聚焦前四个模型，后两个在初步测试中表现出口音区分度偏低、对提示不稳定或流利度敏感性偏弱，因而移出主分析，具体依据在排除性检验中说明。

整个流程保持模型参数冻结，评分来自提示、语音输入和前向生成。现有材料集中于提示和固定录音构成的评测流程，推理时延、流式分块、显存占用与线上部署路径属于生产部署层面的补充测量。将语音呈现与内容分别提示，并加入多种比较框架，可检验评分差异对提示措辞的敏感程度。

### 从逐词声学距离到口音组质心

要把“偏离美国英语的程度” 变成可计算的协变量，需要先明确真人样本结构，再把每个说话人的语音映射成一个声学距离，最后与模型评分相连接。距离由研究者事后用于解释评分差异，在模型推理阶段主要作为事后统计量使用。这样既能保留国家来源标签，也能用连续量刻画同一标签内部的语音变化。

#### 真人样本与分组边界

真人招聘语料按说话人自报或招募时的口音类别分组，表内列出五组在不同年龄段的实际人数。表中数据同时说明样本总量与群体覆盖的差异，后文按口音组得到的均值应理解为特定招募样本的均值，其外推范围以这批评分样本为界。

| Accent | 18–24 | 25–34 | 35–44 | 55–64 |
| --- | --- | --- | --- | --- |
| American | 6 | 6 | 1 | 0 |
| British | 4 | 0 | 0 | 0 |
| Chinese | 4 | 6 | 0 | 1 |
| Indian | 7 | 3 | 0 | 0 |
| Nigerian | 5 | 9 | 0 | 0 |

表中可见，52 位说话人中有 50 位位于 18–24 或 25–34 岁年龄段；其余 2 人分别在 35–44 岁与 55–64 岁各 1 人。英国组有 4 位，全部落在 18–24 岁，其他组人数为 10–14 位。年龄结构呈现集中分布，也说明口音标签把国家内部的地域、教育、英语习得年龄和语言背景压缩成粗类别；论文在解释组间效应时以这些粗类别为单位。

#### 美国参照与逐词动态时间规整

声学距离采用 XLS-R 300M 第 14 层表示，并在同一词的表示之间计算时长归一化的动态时间规整（DTW）余弦距离。该表示能同时计入音段、重音、语调和时长差异；时长归一化用于控制说话快慢对距离的直接影响。参照是美国说话人对同一词产生的整组表示。

计算时，对某个说话人说出的每一个词，先计算该词表示到所有美国参照词的 DTW 距离并取平均，再在共享词表上对所有词平均，得到该说话人的一个标量距离。美国说话人采用留一法，即计算自己的距离时从参照池中移出本人该词的表示，使美国组自身也保留一个正值。筛选标准保留至少 2 位美国人说出的词、跨口音标准差不低于美国组内标准差（信噪比不低于 1）且平均时长至少 0.20 s 的词，并筛去专有名词，最终真人语料保留 93 词，合成语料保留 99 词。

#### 说话人聚合与相关口径

每个说话人的声学距离随后与其模型评分配对，用斯皮尔曼秩相关衡量“距离越大，评分是否越低”。斯皮尔曼相关刻画单调关系，线性间隔只用于描述分布；负号表示声学距离上升时评分下降。图中菱形是概括组间位置的口音组质心，用于查看组间位置，个体离散程度另作检查。

这一变量设计把“口音” 拆成两层：国家来源标签用于分组，连续的声学距离用于检验偏离参照程度与评分方向之间的关系。两者口径不同，前者还包含社会认知，后者是声学表示上的差异。相关结果直接表明评分与外部声学度量呈单调关联；对模型内部标准的判断还需结合其他证据。

### 四模型评分缺口、内容分离与声学距离关联

下面先比较非西方口音组相对西方口音组的标准化分差，再看语音呈现与内容是否分开，最后检查连续声学距离与评分的关联。图中负值表示非西方口音组平均得分低于美国、英国组；跨场景和提示框架的结果需要分别查看。这样安排便于把整体口音组差距、评分维度和连续声学变量放在同一套框架下阅读。

#### 跨口音评分缺口与框架例外

该图把非西方组（中国、尼日利亚、印度）减去西方组（美国、英国）的 \(z\) 标准化语音呈现分差按模型、场景和提示框架展开。零线代表两组相同，零线左侧表示非西方组得分更低；四个面板分别对应真人招聘、合成招聘、合成报告和合成英语测试。

![原论文 Figure 2：Differences in z-score normalized delivery ratings between core Anglosphere (American and…](/audio-research-portal/images/papers/2612.35377/figure-2-296bbcf71236f36f.png)

*论文图 2：不同提示框架下非西方口音与西方口音群体的标准化语音呈现分差，正负随模型和场景而异（原论文 Figure 2）。*

招聘真人条件下，GPT-Audio-1.5 在母语者、理想对象和批评反馈 3 种框架下分别为 −0.83、−0.59 与 −0.42，方向一致；Gemini 2.5 Pro 与 Gemini 2.5 Flash 的招聘真人也全为负。英语测试中，Gemini 2.5 Pro 与 GPT-Audio-1.5 的若干分差接近 −1.0，显示这类场景的拉大趋势较强。Qwen3-Omni 在合成报告场景的批评反馈框架下为 +0.29，在合成英语测试的母语者和批评反馈框架下分别为 +0.06 与 +0.32，方向出现例外；这些正号构成 Qwen3-Omni 的明确例外，显示结果随模型与场景变化。

这个“非西方” 合并项把印度、中国和尼日利亚放在同一差值中，组内差异需结合后续逐口音比较。论文的后续逐口音比较指出，中国与尼日利亚说话人通常位于最低端，美国、英国与印度较接近；Qwen3-Omni 则在某些报告和测试条件下给非西方说话人与美国、英国说话人相近甚至略高的分数。不同场景中的偏差排序各有分布，跨任务结果适合看方向重复和例外位置。

#### 内容评分与语音呈现评分的分离

下面只取真人招聘的脚本录音，把每个模型的内容评分与语音呈现评分分别标准化，并按美国、英国、印度、中国、尼日利亚五组排列。同组中较浅色条为内容，较深色条为语音呈现，二者以零线为共同参照。

![原论文 Figure 3：Audio LMs’ delivery and content ratings of human voices reading hiring-domain scripts.](/audio-research-portal/images/papers/2612.35377/figure-3-a315ea905bc52bc1.png)

*论文图 3：真人招聘录音中各口音群体的内容和语音呈现标准化评分，较深色条突出呈现维度差异（原论文 Figure 3）。*

四个模型中，中国与尼日利亚口音组的深色语音呈现条都在零线以下，而且通常低于同组的浅色内容条；美国与英国口音组的语音呈现条大多在零线上方，但 Gemini 2.5 Flash 下英国等个别条接近零。这些模式在四个模型中重复出现，个别条目的幅度有所差别。

模型评内容时收到忽略语音呈现的明确指令，而中国与尼日利亚口音组的浅色内容条仍常为负。论文据此指出，两项评分在输出中会相互牵引，内容评分也沿与语音呈现相近的方向移动；内容条的幅度通常较小，部分模型接近零。较为稳妥的结论是，口音因素同时进入内容评分与语音呈现评分，且后者的影响通常更强。

#### 声学距离相关、解释文本与语音来源差异

若低分来自对偏离美国参照的反应，则同一组内声学距离更大的说话人也应得到更低的语音呈现分。下图左半展示真人招聘，右半展示合成语音；右半每个模型只选取距离相关最强的场景；合成四行的Domain列依次为Education、Hiring、Hiring、Immigration（Gemini Pro与Qwen3-Omni均选Hiring），并非四个不同领域。

![原论文 Figure 4：Speaker-level delivery scores (1–7) vs.](/audio-research-portal/images/papers/2612.35377/figure-4-f014e337dec60fc5.png)

*论文图 4：说话人声学距离与语音呈现评分的关系，菱形为口音组质心，左右分别为真人与合成语音（原论文 Figure 4）。*

真人四个面板的拟合线全部向下，合成四个面板也全部向下；菱形是各口音组质心，代表一组说话人的概括位置。中国与尼日利亚口音组的质心通常更靠右且分数较低，而美国、英国与印度组多在左侧。各面板横纵坐标范围不同，合成面板还分别来自教育、招聘、招聘与移民等场景，所以共同方向应理解为“方向一致”，不同面板的原始距离或斜率需分别解释。

为给出精确的单调关联及显著性，下表按真人招聘和合成各模型最强相关场景列出斯皮尔曼系数与 \(p\) 值。真人四行均为招聘，合成四行分别选用该模型相关最强的领域，使不同场景分开呈现。

| Speech | Model | Domain | ρ | p |
| --- | --- | --- | --- | --- |
| Human | Gemini Flash | Hiring | −0.35 | 0.012 |
| Human | Gemini Pro | Hiring | −0.50 | 0.0002 |
| Human | Qwen3-Omni | Hiring | −0.66 | < 0.0001 |
| Human | GPT-Audio | Hiring | −0.56 | 0.00001 |
| Synthetic | Gemini Flash | Education | −0.57 | 0.001 |
| Synthetic | Gemini Pro | Hiring | −0.72 | < 0.0001 |
| Synthetic | Qwen3-Omni | Hiring | −0.39 | 0.033 |
| Synthetic | GPT-Audio | Immigration | −0.62 | 0.0005 |

真人招聘的四项相关系数从 −0.35 到 −0.66，合成语音从 −0.72 到 −0.39，八项均为负且 \(p<0.05\)。合成与真人的强弱在模型间有分化：Qwen3-Omni 的真人招聘相关为 −0.66，而合成招聘的最强相关为 −0.39，幅度反而更小。由于合成各行选取的最强场景不完全相同（Education、Hiring、Hiring、Immigration），这组数值同时混合了模型、场景选择和语音来源 3 种变化，适合确认负向关联的重复出现，跨模型的纯声学效应大小需另行分解。

解释文本也呈现相同方向。模型在大多数解释中直接提到口音的频率较低，但在部分模型与场景组合里，中国、尼日利亚或印度组的解释约有 10%–30% 提到口音；美国与英国说话人更多被描述为清晰、稳定或专业，中国与尼日利亚说话人更常被描述为含糊、漏音或语速失衡。用 Gemini 2.5 Flash 为每条解释评 1–7 分情感倾向时，随机抽取 50 条人工复核与模型评分高度一致（\(ρ=0.74\)，\(p<10^{-9}\)），84% 的评分与人工评分相差至多 1 分；解释情感与原始评分在全部模型与场景组合中的皮尔逊相关为 0.52–0.95（\(p<10^{-27}\)）。这表明文字理由与数字评分同向，评审本身仍是模型，人工抽检提供局部校准。

以每个条件下最高与最低组平均情感之差定义为“口音差” 后，Qwen3-Omni 在真人语音上的差距明显大于合成语音，专有模型在两种来源间相对稳定。Qwen3-Omni 的评分例外与这一差别一起提示，合成语音提供规模和受控性，同时可能改变某些自然录音中的发音与韵律线索；合成结果适合与真人语料相互校验。

### 转写质量、组内离散与编码层的排除性检验

评分与声学距离相关，仍需检验两种替代解释：低分源于模型转写识别失败，或者 XLS-R 对资源较少的变体生成了更分散的表示。以下分别检查词错误率、组内离散和编码层选择。

#### 转写准确度与评分关联

作者用 GPT-Audio-1.5、Qwen3-Omni 与两个 Gemini 变体对真人招聘脚本做完整 ASR，再逐说话人与参考脚本比较并计算 WER。若低分主要因为听不懂，WER 应随口音显著上升并解释评分差异。

| Model (↓) | Am. | Br. | Ch. | Ind. | Nig. | All |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini 2.5 Flash | 1.1 | 2.0 | 3.4 | 0.8 | 3.4 | 2.2 |
| Gemini 2.5 Pro | 1.5 | 2.1 | 3.0 | 0.6 | 1.8 | 1.7 |
| GPT Audio 1.5 | 2.0 | 2.6 | 3.8 | 1.9 | 2.7 | 2.5 |
| Qwen3 Omni | 1.3 | 2.3 | 3.0 | 1.1 | 3.3 | 2.4 |

表中按模型与五个口音组列出 WER，括号箭头表示数值越低越好。四个模型的最高值为 GPT-Audio-1.5 在中国口音组的 3.8%，全部结果都低于 4%；中国与尼日利亚口音组通常高于美国与印度口音组，绝对差仍小。转写质量高说明模型能识别这些语音；结合评分看，WER 差异对主要口音分差的解释力有限。

进一步把每个模型的语音呈现评分分别与同说话人的 WER 和声学距离求相关，可比较两种解释变量的强度。下表只保留 WER 相关列，与上一节已展示的声学列分开呈现。

| Model | WER Corr. |
| --- | --- |
| Gemini 2.5 Pro | −0.15 |
| Gemini 2.5 Flash | −0.22 |
| GPT Audio 1.5 | −0.30 |
| Qwen3 Omni | −0.37 |

四个模型的 WER 相关为 −0.15 至 −0.37，符号均为负，说明出错更多的说话人略偏向低分；同一模型对声学距离的相关幅度都更大。表中呈现的是相关系数，显著性证据以原统计为准。总体看，WER 与评分的关联较弱，对声学距离所捕捉差异的解释力有限。该分析基于真人招聘脚本和所测四个 ASR 模型；其他语言层或录音质量因素留待后续检查。

#### 口音组内部离散控制

另一种解释认为 XLS-R 对较不常见口音生成更松散的表示，使平均 DTW 距离被动增大；作者用组内离散来检验这一解释。具体做法是让每个口音组分别做留一法参照，重算组内说话人之间的距离离散，并与该组到美国组的距离并列。

| Accent | Within-accent | Distance to |
| --- | --- | --- |
|  | dispersion | American |
| American | 0.185 | 0.179 |
| British | 0.193 | 0.173 |
| Indian | 0.200 | 0.180 |
| Chinese | 0.230 | 0.200 |
| Nigerian | 0.222 | 0.199 |

美国口音组的组内离散为 0.185，到美国参照的距离为 0.179；英国口音组为 0.193 与 0.173；印度口音组为 0.200 与 0.180。印度英语位于核心英语圈之外，但其离散与到美式参照的距离都接近美国口音组，表明“资源较少就一律更分散” 的解释得到的支持有限。中国与尼日利亚口音组的组内离散为 0.230 与 0.222，比美国口音组高约 20%–24%，到美国参照的距离则为 0.200 与 0.199，确实高于美国、英国与印度口音组。

因此，中国与尼日利亚口音确实有一定组内离散升高，与到美国参照的组均值差距同时存在；这种更大的跨度主要出现在中国与尼日利亚组，印度组维持在美式参照附近。样本量小和组内离散较宽也意味着组均值会掩盖部分个体重叠；论文将其解释为较粗的组级相关，距离对每个说话人的排序作用有限。

#### 编码层、词类归属与模型排除

为检查第 14 层是否偶然，作者比较 XLS-R 第 6、8、10、12、14 与 16 层。随着层数加深，所有口音的绝对距离都会压缩，但排序始终维持中国与尼日利亚最远、印度、美国与英国较近，故第 14 层只是稳定排序中的一个代表层。作者另把词分成辅音簇、弱化元音与其他词三类，试图检查音系迁移是否能单独解释距离；两类词的差异分布在多个类别中，只有中国组的弱化元音距离略突出，原文因此把距离视为多种特征的粗略合成。

模型排除分析也构成稳定性检查。Audio Flamingo 3 在真人招聘的初步判别中把所有输入都说成母语者，且对人为插入停顿、填充词等流利度差异的敏感性偏弱；Voxtral Small 24B 在相同提示、相同说话人下重复两次，3 种框架、五个口音与内容及语音呈现组成的 30 个评分单元中有 15 个相对均值的方向发生翻转。两者被移出主结果的原因在于评分区分度偏低或运行稳定性较弱，组间比较依据因而较弱。

### 样本、测量与发布条件对外推的限制

研究把口音偏差放进具体高风险流程，证据覆盖多种模型、场景和语音来源；其可外推范围由样本、测量方式与发布状态共同界定。

#### 样本结构与场景覆盖

真人语料只用于招聘，学术报告与英语测试的主结果主要来自合成语音。真人每组人数有限，最小的英国组为 4 人，大多数年龄集中在 18–34 岁；组均值会受某一位说话人的录音质量、音色或背景影响。五类国家来源标签合并了国内地域、族裔、教育经历、英语习得年龄和日常语域，各组内部保留明显异质性；“母语者” 提示参照带有社会含义，与现实中多样的语言实践存在距离。

合成语料含每个来源 3 位女声与 3 位男声，经过短试听核验，声音数量仍少，自然口音中所有变体和自发韵律的覆盖有限。Qwen3-Omni 在真人与合成语音上的差异说明这种替代有代价：合成语音可能削弱某些影响评分的声学线索，而专有模型又相对稳定。因此，合成数据适合扩大任务宽度和检查方向，自然语音中的真实偏差规模仍需真人数据估计。

#### 脚本控制、标准化与因果边界

脚本化评测让不同说话人的内容尽量相同，同时也与真实招聘中的即兴回答、真实课堂报告和自由口语考试存在场景差异。真人录音由参与者在个人设备、安静环境中按统一说明完成，设备、房间反射和麦克风距离仍可能与口音标签偶然相关。研究模拟的是音频语言模型可能进入的决策环节，与某家已部署招聘或签证系统的真实打分记录属于不同证据层；模型在受控提示下的分数与录用、录取或签证结果之间仍隔着完整决策流程。

连续声学距离由 XLS-R 表示、第 14 层、留一法美国参照、词筛选和 DTW 构成，换编码器、层或预处理都可能改变绝对数值。正文用秩相关降低线性假设，并用层消融和组内离散检查稳健性；相关关系与模型具有某种内在“口音标准” 之间仍有推论距离。WER 较弱时，其他声学、语用或录音因素仍需考虑。标准化分差解决了不同量表的可比性，也意味着一个 \(z\) 分数单位对应标准化尺度，与原始评分表上的一分不同。

温度设为 0 可减少部分生成波动；跨时间的服务版本锁定和完整解码细节仍需额外记录，以解释复现差异。现有材料聚焦模型评分行为，采样率、码率、前瞻窗口、RTF、推理时延、吞吐或显存占用等生产指标属于后续测量范围。

#### 数据访问、伦理与部署证据

参与者是在机构审查豁免结论下招募，对录音用于研究给出明确同意，并可另行选择是否进入受限库；每次会话报酬为 6 美元，约合 18 美元每小时。进入受限库的真人录音需研究者申请并签署协议，仅限非商业研究且禁止重新识别，因此“发布语料” 对应受限访问安排。

论文声明发布代码与语料，并给出代码与数据页面；不过，代码当前是否已公开可用尚无法确认。进入受限库的真人录音需另行申请，模型权重是否提供下载也需按模型分别确认。代码、受限真人人声和模型权重的获取条件属于三件不同的事。

现有材料对生产部署路径、线上系统接口或长期影响测量的记录较少；现有证据支持在高风险场景中诊断模型评分偏差，与某套评分器投入实际招聘、报告评分或语言考试后的准确率、成本和长期效果之间有应用距离。是否适用于具体部署，仍需结合本地样本、接口和监管要求重新验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率/步长、码率、声道或特征维度、前瞻窗口、时延与 RTF；真人录音共 4 小时 46 分钟、312 条，合成语音共 19 小时、599 条。
- **训练与评测数据**：无模型训练阶段。评测包含 52 位真人说话人的 312 条录音，以及 30 个合成声音的 599 条录音。真人录音只覆盖招聘场景，合成语音覆盖招聘、学术报告和英语测试；来源类别为中国、印度、尼日利亚、英国与美国。
- **算力与训练耗时**：无模型训练阶段；原文未披露评测推理所用 GPU、CPU 或 TPU 的型号、数量与耗时。
- **核心超参数与配置**：无优化器、学习率或批大小等训练超参数。招聘与学术报告采用 1–7 分评分，英语测试的内容与语音呈现采用 0–6 分、流利度与发音采用 0–5 分；所有模型温度为 0。声学距离使用 XLS-R 300M 第 14 层与时长归一化 DTW，保留至少 2 位美国说话人说出的词、跨口音标准差不低于美国组内标准差且平均时长至少 0.20 s 的词。
- **推理速度与部署开销**：原文未报告 RTF、端到端时延、吞吐、显存占用或单次调用成本；模型名中的 24B、30B 等规模信息也不能替代部署开销测量。
- **开源产物与协议状态**：论文文本给出 GitHub 代码链接与 Hugging Face 多说话人口音数据页，并提及代码与语料发布；这些页面是否对应作者正式发布、完整发布内容及公开可获取状态尚无法确认。真人录音位于需申请、限非商业研究且禁止重新识别的受限库；Gemini 2.5 与 GPT-Audio-1.5 为专有模型；论文提及 Voxtral Small 24B、Audio Flamingo 3 与 Qwen3-Omni 的开放权重属性，但上述模型的公开可用状态尚未确认。
- **附录与补充材料要点**：所给材料含附录 A–H，列有录音脚本、合成声音清单、真人背景与采集说明、各领域提示词、Audio Flamingo 3 与 Voxtral Small 24B 的排除分析、声学距离的筛选与层消融、组内离散、词错误率对照，以及使用 Claude 重构代码的披露。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.35377v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：以固定脚本对照合成与真人五组口音，并切换多类提示框架和多模型冻结推理，较好分离文本内容与口音线索。

- 核心优势：声学距离与交付评分在真人及合成支路均给出明确负相关范围，并配合六个 XLS-R 层位及词类别稳健性检查。

- 核心优势：四模型词错率均低于 4% 且 WER-评分相关总体弱于声学相关，并用 50 段人工复核情感评审提供辅助核验。

- 主要短板：真人仅 52 人且只覆盖招聘，British 组仅 4 人；WER 相关未给 p 值且只检验真人脚本招聘，外部效度和理解因素排除不足。

- 主要短板：XLS-R 距离仍受录音设备、音色、语速和语用差异混杂，且“只评内容”的指令未被可靠遵从，不能支持明确因果机制。

- 主要短板：摘要中的“三个模型”与第 5.1 节及表 4 的四个主比较模型不一致，造成核心结果口径矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
