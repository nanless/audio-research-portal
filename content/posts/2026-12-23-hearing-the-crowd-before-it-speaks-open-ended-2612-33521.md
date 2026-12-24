---
title: "Hearing the Crowd Before It Speaks: Open-Ended Social Response Generation from Videos"
date: 2026-12-23
draft: false
tags: [视频社会状态推理, 生成模型, 基准测试, 数据集, 大语言模型]
categories: [论文速递]
description: "论文把同一视频会被观众读成不同问题这一事实显式化为带计数与份额的视角图，再以真实历史评论作写作示例，并通过模拟发帖、点赞与排序生成评论区；在 OpenSocial-Bench 上，它让 Gemma-4-12B 在真实感与视频关联上超过更强模型及受众智能体，但覆盖度仍逊于 GPT-5，并依赖大量推理调用，代码与数据公开状态也未确认。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33521"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先发现受众视角，再模拟评论区：视频开放式社会反应生成"
paper_digest_original_title: "Hearing the Crowd Before It Speaks: Open-Ended Social Response Generation from Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33521v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33521v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33521v1.pdf"
paper_digest_version_manifest_sha256: "f1ae8fa0b7a139e491c7f840ba310bcebab5ef96240d26f0107eab4e565ed9d3"
paper_digest_primary_task: "视频社会状态推理"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-social-reasoning","label":"视频社会状态推理"},{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"}]
paper_digest_primary_method: "生成模型"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把同一视频会被观众读成不同问题这一事实显式化为带计数与份额的视角图，再以真实历史评论作写作示例，并通过模拟发帖、点赞与排序生成评论区；在 OpenSocial-Bench 上，它让 Gemma-4-12B 在真实感与视频关联上超过更强模型及受众智能体，但覆盖度仍逊于 GPT-5，并依赖大量推理调用，代码与数据公开状态也未确认。"
paper_digest_reader_sections: [{"heading":"开放评论区的难点是为每段视频发现不同问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段框架把带份额的视角图放在写评论之前","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"阶段一：从视频草拟关注点，再用基础模型样本补全读数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"阶段二：按读数份额组成受众，并让写作与点赞反馈共同排序","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主基准与下游任务：真实感提升，覆盖度并非全面领先","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融说明视角图、模拟反馈和指标各自贡献什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与部署代价","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Massachusetts at Amherst"],"name":"Ruiqi Yang"},{"affiliations":["University of Massachusetts at Amherst"],"name":"Qinhong Zhou"},{"affiliations":["University of Massachusetts at Amherst"],"name":"Fnu Mayank"},{"affiliations":["Phillips Academy Andover"],"name":"Xing Jing"},{"affiliations":["University of Massachusetts at Amherst"],"name":"Jiaben Chen"},{"affiliations":["University of Massachusetts at Amherst"],"name":"Zeyuan Yang"},{"affiliations":["University of Pennsylvania"],"name":"Jianbo Shi"},{"affiliations":["University of Massachusetts at Amherst"],"name":"Chuang Gan"}]
paper_digest_abstract_sha256: "882ba744cfa2c468e16d14e9a7a471e8b274c785197d17d8e909eb0f03ec237f"
paper_digest_sidecars: {"citation.bib":{"sha256":"ba454749f426f2ab7ab5a802b5555cba9a06ff2b6ba0e96016ad9fb8ab4894ee","url":"/audio-research-portal/client/papers/2026-12-23/2612-33521/citation.bib"},"citation.json":{"sha256":"1c3c977b03c41cc7bc152ec346a5dd34673a2c9187fd7e44c75da2ee37f598f2","url":"/audio-research-portal/client/papers/2026-12-23/2612-33521/citation.json"},"citation.ris":{"sha256":"462d856ae0b457f1ee801e1e48a133e5763691cc9b750fcef478e1d8712a0471","url":"/audio-research-portal/client/papers/2026-12-23/2612-33521/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bae59987a4fd2652cd4e73c070db869b7d01d1d43a4b2114ce756635c79f7673","url":"/audio-research-portal/client/papers/2026-12-23/2612-33521/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0134c45c17109610eb5b0d27ec15dfb8ec18ecc778eae5cf9efd0ac137ce5cfd"
paper_digest_api_reader_plan_sha256: "db91fbc6912998fe9a806553ce02a73c68b43b1c252403c742d6a1ae6b8aafb0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4e56e7504c57a5e7bf0a9dfec125aa1907d9f78db150c5ddc38598d2e312d61d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "00df160a81bc13006c62f605c39c7d16276eb9b414d4680467e63f24991ef308"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dbdfa4703b5bd70cedccd57c81228a48969e1cef3f3711aab54af47fb0ca5048"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "af9493c9864d0320210360da62b1f0586037fa2f33c908a7db7914a89c05f341"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 先发现受众视角，再模拟评论区：视频开放式社会反应生成

> 英文题目：*[Hearing the Crowd Before It Speaks: Open-Ended Social Response Generation from Videos](https://arxiv.org/abs/2612.33521v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频社会状态推理](/audio-research-portal/papers/?concept=task.video-social-reasoning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.9/10 | 影响力 3.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Ruiqi Yang：University of Massachusetts at Amherst
- Qinhong Zhou：University of Massachusetts at Amherst
- Fnu Mayank：University of Massachusetts at Amherst
- Xing Jing：Phillips Academy Andover
- Jiaben Chen：University of Massachusetts at Amherst
- Zeyuan Yang：University of Massachusetts at Amherst
- Jianbo Shi：University of Pennsylvania
- Chuang Gan：University of Massachusetts at Amherst

## 📌 核心摘要

**问题与瓶颈：** 给定一段尚未发布的视频、发布语境和平台环境，开放结尾社会反应生成要同时预测观众会说什么、各类反应占多大比例以及哪些评论最终更突出。核心困难不是同一问题上的立场分歧，而是观众会关注不同细节、推测不同意图并援引不同评价原则，因而把同一视频读成不同问题。直接让模型写评论会把这种视角多样性留在隐式采样过程中，容易反复返回少数平均回答；以固定人格为单位的观众代理又让反应取决于“谁在说”，并可能压平群体差异。

**核心思路与方法架构：** Kaleido 先做视角图诱导：代理观看视频并借助重看片段、查询陌生词等工具列出观众可能谈到的视角焦点（focus），基础模型在多个独立批次中续写候选评论，再由指令微调模型用关键点分析把它们归并为具体解读（reading）并累计出现次数。随后地图在批次间交替吸收 reading、补齐 focus，并用紧凑子集保留具有代表性的解读及占比。群体模拟为每个入选 reading 建立一个观众组，写作组按群体占比和继续发言意愿抽取，基础模型结合从更早视频检索的真实评论示例撰写新评论；读者组查看当前最热与最新评论，决定点赞及是否继续发言，点赞按跨视频共享的轮次权重累加到评论热度，最终取热度最高的一批作为模拟评论区。全程不更新 Gemma-4-12B 的基础模型或指令微调检查点。

**关键实验与核心代价：** 在 OpenSocial-Bench 上，相比同样采用 Gemma-4-12B 的直接生成基线，Kaleido 将 Style 从 0.82 提至 0.85、Coverage 从 0.29 提至 0.35，并将 ED 从 0.25 降至 0.16、MAUVE 提至 0.75；0.35 的 Coverage 高于 DeepSeek-V4-Flash-Vision 的 0.34。WildSCOPE 按帖子平均的 F1 从同骨干普通提示的 0.37 升至 0.44，高于原论文 GPT-4.1 的 0.361。Video2Reaction 上，与同骨干零样本加温度缩放基线相比，Kaleido 在全部 2,070 个测试片段上的 MRR 从 0.379 升至 0.674，KL 则从 1.504 升至 1.810，方向变差。MF-LLM Weibo 在 Gemma 骨干组内领先，换成 Qwen2-7B 后则在 DTW 和 micro F1 上落后于 Recent。视角图消融显示，完整地图比批量生成、顺序生成和口头化采样更接近真实观点。算力上，每个视频由基础模型采样 2,000 条候选评论并写入 80 条评论，全部运行使用 4 张 B200 GPU，每张同时服务一个基础和一个指令微调检查点。

**适用边界与深读导览：** 评价只覆盖视频评论区中最受关注的高热度评论，不模型化评论随发布时间形成的过程或回复线程，也不覆盖未发言观众。事件驱动视频仍是困难类别，观众常依赖视频未展示的人物和事件背景；闭源模型中 GPT-5 与 Claude Sonnet 4.6 的 Coverage 高于 Kaleido，但其描述真实性较低。深读应重点核对视角图选择怎样在稀有观点和常见观点之间取舍、自动 LLM 判分与指标有效性分析的边界，以及采样数量、工具访问和检索预算是否对齐并会否改变“框架收益而非更强模型收益”的归因。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 开放评论区的难点是为每段视频发现不同问题

任务输入包括待发布的视频 \(v\)、发布上下文 \(c\)（平台与配文）和平台环境 \(e\)。输出为整段评论区集合 \(R\)，其中每个元素由自由文本回应 \(r_i\) 与它在评论区中的显著度 \(w_i\) 组成。显著度对应点赞份额一类量，形成于观看者浏览、点赞和继续发帖的过程，属于评论区的群体结果。因而任务同时涵盖两层：视频会引出哪些视角，以及哪些回应最终排在前面。

难点在视角发现。原文把评论背后的社会解释拆成关注点与读数：关注点说明评论谈什么，读数说明评论如何理解或反应于该关注点。观众会因注意到的细节、推断的意图和采用的评价原则不同，把同一视频读成不同问题，其差异先于具体立场。以喂 11 只宠物的视频为例，观众可能追问鸽子品种、主人如何照顾并记住给 11 只宠物喂食，也可能称赞主人照顾周到或兔子 Finnigan 可爱。这些视角会在不同视频间重现，其具体组合则随视频变化，因此需要逐视频发现。

直接生成依赖单个模型一次或多次采样碰巧得到的视角，指令对齐后的模型常收缩到少数典型答案；多样化提示能扩大范围，最终仍由模型挑选视角，并容易回到常见项。受众智能体先构造人设，再让人设回应，差异主要寄托于“谁在说”。原文引用的人设研究表明人设变量解释力有限，群体角色容易压平差异或退回刻板立场；在作者基准上，若干受众智能体表现低于各自直接提示的底座模型。这些路线都把视角留作隐式产物。

评测因此需要贴合整段评论区：比较回应类型的分布、措辞习惯、真实观众观点的覆盖，以及评论与视频的关联方式。单看文本流畅度或观点覆盖，模型可能写出漂亮却偏离视频、或观点齐全而比例失真的评论区；单看视频贴合，又难以吸收真实观众带来的背景知识。这一张力要求方法显式列出视角、保留各视角的出现份额，并借助历史评论校准语言风格。

### 两阶段框架把带份额的视角图放在写评论之前

Kaleido 采用免训练的两阶段框架。第一阶段只从视频及可用工具构造视角图：列出关注点，在每个关注点下收集带计数 \(n_m\) 的读数 \(m\)，再选出一组有代表性的读数。第二阶段把每个选中读数变成一个虚拟观看者群体，以计数份额初始化，随后在平台环境中由写作者发评论、读者点赞并决定是否继续发帖，最后按显著度排出评论区。整个过程中模型权重保持冻结，差异来自提示、采样、检索示例与多轮交互。

下面的路线对照把直接生成、受众智能体与 Kaleido 并排展示，重点在视角信息何时被写出：前两条路线的视角信息停留在生成过程内部，Kaleido 则先形成明确清单。

![原论文 Figure 2：Kaleido vs. direct generation and audience-agent systems.](/audio-research-portal/images/papers/2612.33521/figure-2-94c852e20d27d89f.png)

*论文图 2：三类视频评论生成路线对照：直接生成、人设智能体与先建视角图的两阶段框架（原论文 Figure 2）。*

对照图显示，直接生成由单个大语言模型采样若干回应，结构简单且可扩展，产出集中在典型视角；人设智能体为不同人设分别生成评论，能够模拟个体观看者，其视角随人设而来。Kaleido 在两阶段之间放一张视角图，先写出视频可能引出的关注点与读数，再让群体沿图活动。原文消融显示，随机抽样生成回应时覆盖度尚可，关注点与读数份额却偏离真实，说明这张图既列出观点，也决定各类回应的保留比例。

沿一段视频走完整数据流：代理读取元数据、转写与抽样帧，产出分段概述并草拟关注点；基础模型以概述和转写为页面上下文，分 5 批、每批 400 条，共采样 2,000 条候选评论；指令微调模型对每批做关键点分析，把候选归并成读数并累计计数，经阈值合并与代表性筛选后保留至多 200 条读数，平均约 160 条。各读数按计数形成初始份额，写作者生成 80 条评论，读者分轮点赞并更新继续发帖意愿，最终保留显著度最高的 20 条。流程主路是视觉与文本理解链路；音频经 Whisper 转写后进入视频理解。

### 阶段一：从视频草拟关注点，再用基础模型样本补全读数

#### 视频输入、抽帧与关注点草拟

每段视频进入代理时包含平台、配文、发布日期、时长、Whisper large-v3-turbo 的转写和音频。代理按每秒 1 帧抽帧，长视频抽稀到至多 60 帧，每帧编码为 560 个视觉标记；先按片段写概述，再结合片段自己的画面与声音改写，最后给出全片一两句总结。代理还会列出视频默认观众可能知道的明星、节目、梗等外部信息，并按发布当日查询 Wikipedia、Urban Dictionary 与 Reddit。已披露的输入规格包括抽帧频率、视觉标记数和 Whisper 模型；音频采样率、位深、码率与帧移仍属复现时的待补参数。

以十一只宠物视频作为贯穿样本，代理从画面草拟兔子 Finnigan、鸽子 Hedwig、宠物数量与早晨喂食安排等关注点，这些内容直接显示在视频中。基础模型以概述与转写为页面上下文，继续评论页面来采样可能回应；页面只呈现转写与概述，视角图留待采样之后加入，使候选评论的频率估计保持独立。指令微调代理随后把每批样本压成读数，例如问鸽子品种、说兔子可爱、问如何照顾 11 只宠物，并把每条样本只指派给一个读数，累计得到 \(n_m\)。这种分工让视频负责列出观众可能谈什么，样本负责呈现观众实际如何反应。

读数合并与关注点生长都有明确阈值。新读数与已有读数的文本嵌入余弦相似度至少 0.85 时并入已有读数并累加计数；低于 0.85 时作为新读数归入某个关注点。每处理一批后，代理检查未归入具体关注点的最大组，只有该新关注点下至少聚集 3 条评论时才保留；低于 3 条则维持原关注点集合。余弦恰为 0.85 时并入，新关注点恰有 3 条评论时保留。表情符号、空泛夸赞等内容先被删除；其余读数进入代表性选择。

#### 代表性读数选择与十一宠物案例

若把每个读数都当作观看者群体，既会增加模型调用量，也会留下大量近义项。原文因此用子集选择：在给定数量约束下，使所有读数和采样评论到最近选中读数的余弦相似度总和尽量大，并贪心地每次加入一个读数。评分同时包含两类求和：对读数的求和让每个不同想法获得相等待遇，对样本评论的求和让持常见想法的多数观众拥有更大权重；因此稀疏读数与常见反应都能保留。选中读数继续携带各自的 \(n_m\)，供下一阶段决定群体大小。最终保留至多 200 条、平均约 160 条。

十一宠物视频的案例显示两种来源如何互补：视频草拟的 25 个关注点覆盖约 49% 的基础样本，例如兔子、鸽子与宠物数量；样本生长出的 9 个关注点覆盖约 25%，例如对主人照顾的称赞、可爱与日程；余下约 27% 落在总体关注点，如“治愈”“自家宠物”“表情符号”。逐批累计时，第一批样本覆盖 83 条真实回应中的 61 条，后续批次补上“我也有好多鱼缸” 等稀有反应；其余 10 条涉及地毯来源或作者是否单身等细节，这些内容在视频里呈现极少。49%、25%、27% 均来自同一批基础样本，四舍五入后合计为 101%。

### 阶段二：按读数份额组成受众，并让写作与点赞反馈共同排序

#### 群体初始化、示例写作与读者反馈

第二阶段把选中的读数 \(m\) 变成观看者群体，初始份额与该读数的计数 \(n_m\) 成正比并对所有选中读数归一化，记为 \(\pi_m\)。一次模型调用代表该读数下的一群观看者，覆盖群体内部若干个体。模拟运行 6 轮，轮权重 \(\alpha_t\) 跨视频共享，用来调节早发评论获得的先发优势。写作者每轮按与 \(\pi_m q_t(m)+\epsilon\) 成比例的概率抽取群体，其中 \(q_t(m)\) 是该群体当前发帖意愿；\(q_t\) 让活跃群体更常继续写，小的 \(\epsilon\) 又给安静群体提供加入机会。\(\alpha_t\)、\(\epsilon\) 与初始 \(q_t\) 的具体数值属于复现时的待补参数。

被抽中的写作者由基础模型写出评论，条件包括该群体的关注点与读数；页面还放入从约 2,000 个其他视频中检索到的 10 个最相近评论区的真实评论，每个评论区取 20 条并带点赞数，同时给出目标视频的概述与转写。检索只采用发布时间早于目标视频的评论，使目标视频的未来评论与生成端隔离。这里“检索” 把历史文本充作页面示例，模型内部表示保持独立。

读者由指令微调模型分批扮演，每批 25 个群体。平台在每轮向它们展示两类可见评论：当时点赞最多的 20 条与最新的 20 条。每个群体判断自己喜欢哪些可见评论、自己是否还想继续发帖；点赞为被赞评论的显著度 \(w_i\) 增加 \(\alpha_t\pi_m\)，继续发帖意愿决定下一轮的 \(q_{t+1}(m)\)。早期被看见的高份额群体因此更容易继续获得点赞，形成与真实平台类似的反馈。整个模拟累计写 80 条评论，最后按显著度取前 20 条；轮次分配与同分排序细节留待复现资料。

#### 训练边界、推理方式与代价

这套流程完全由冻结模型的前向推理构成：基础模型与指令微调模型保持固定权重，采样通过文本续写或指令调用完成。部署时先对整段视频完成概述、外部信息查询和 2,000 条评论采样，再建图，随后做 6 轮群体模拟，属于离线批处理。全部运行使用 4 块 B200，每块同时服务一个基础模型和一个指令微调模型。每个视频需要 2,000 条基础采样、80 条写作者生成以及多轮代理调用，计算开销高于单次直接生成。

### 主基准与下游任务：真实感提升，覆盖度并非全面领先

#### 评测口径、公平性与主基准

OpenSocial-Bench 含 1,000 个来自 TikTok、Instagram、YouTube 的视频与约 179,000 条评论；四类话语各 5 个小类，共 20 小类，每类 50 个视频，每个视频保留至多 200 条最受点赞的评论及点赞数与发布时间。每个系统输出 20 条评论；评测把目标视频真实评论中最受点赞的 40 条按点赞名次交替分到两半，每半 20 条，系统分别与两半比较后取平均。能量距离 ED 越低越好；MAUVE 越高越好，并在整个语料上汇聚比较。

写作风格指标按长度、表情、标点、大小写、语域等 16 个表层特征及 distinct-2 计算，越高越接近真实。覆盖度由 3 个小模型评审对每个真实观点取中位判断，观点被完整达到记 1、部分达到记 0.5、未达到记 0；每条模拟评论至多计入一个观点，空泛评论记为未达到具体观点，再按持有该观点的真实评论数 \(n_p\) 加权求和。因此覆盖度按样本评论权重合并，各真实观点按其 \(n_p\) 在整体分母中计权。

主基准中，每个模型行（含直接生成）看到相同元数据、Whisper 转写、至多 60 帧画面，接受音频的模型还听到声音；它在一个调用里直接给出 20 条最受点赞评论。受众智能体与 Kaleido 使用同一 Gemma-4-12B 底座：MatrAIx、OASIS 模拟 1,000 个人设，MOSAIC 模拟其作者的 204 个人设且每个视频固定不变；MatrAIx 保留人设最可能发的 20 条，OASIS 与 MOSAIC 保留模拟结束后点赞最高的 20 条。Kaleido 采用免微调、免标签设置，使用同一底座的基础模型采样与写作、指令微调模型驱动代理，并以“同底座直接生成” 作为检验框架增益的关键对照。

主表逐列比较时，Kaleido 的 ED 为 0.16，低于 GPT-5 的 0.17；MAUVE 为 0.75，高于 GPT-5 的 0.54；写作风格为 0.85，高于 GPT-5 的 0.82；R-Prec 差距为 0.77，低于 GPT-5 的 0.87；CLIPScore 差距为 1.14，略低于 GPT-5 的 1.15。相对同底座直接生成，ED 从 0.25 降至 0.16，MAUVE 从 0.33 升至 0.75，写作风格从 0.82 升至 0.85，视频关联两项差距也下降，表明增益来自框架本身。

覆盖度是例外：Kaleido 为 0.35，低于 GPT-5 的 0.42 与 Claude Sonnet 4.6 的 0.40；在开源权重模型与策略中它仍高于 DeepSeek-V4-Flash-Vision 的 0.34。MatrAIx、MOSAIC、OASIS 在同底座上的 ED 分别为 0.52、0.62、0.63，MAUVE 为 0.06、0.01、0.01；直接生成的 ED 为 0.25、MAUVE 为 0.33。ED 越低越好，因此三者的 ED 均高于直接生成的 0.25（更差）；MAUVE 越高越好，三者的 0.06、0.01、0.01 低于 0.33（也更差）。两组指标都表明人设条件与真实分布之间仍有距离；MOSAIC 与 OASIS 的覆盖度还只有 0.09 与 0.05，文风偏离真实且遗漏大量观点。

#### 三类下游任务能否迁移

Video2Reaction 用 2,070 个测试片段预测 21 种情绪分布；原论文模型行在其带标签验证集上拟合了温度缩放，具体温度留待原文补充，而 Kaleido 采用无标签流程，先模拟评论再按数据集流程给评论标情绪。Gemma-4-12B 上，Kaleido 相对零样本加温度缩放把 Cos 从 0.468 提到 0.771、MRR 从 0.379 提到 0.674、F1@1 从 0.216 提到 0.482，KL 则从 1.504 升到 1.810；在 Qwen2.5-VL-7B 上同样除 KL 外占优。KL 升高的原因在于真实分布包含一些候选池覆盖较少的情绪，该指标会对这些类别施加惩罚；主情绪排名与完整分布拟合各有侧重。

分布指标是平均值，容易掩盖具体片段上的差别。下面的六组情绪柱状图给出 Video2Reaction 中真实分布、Kaleido 与零样本加温度缩放的具体对照，均由 Gemma-4-12B 完成，柱越长表示该情绪概率越高。

![原论文 Figure S6：Figure S6. More audience emotion distributions on Video2Reaction.](/audio-research-portal/images/papers/2612.33521/figure-12-e3005e910d84d66b.png)

*论文图 12：六个电影片段的情绪分布柱状对照：真实评论、Kaleido 与零样本加温度缩放（原论文 Figure S6）。*

图中 6 个条件覆盖击球、开场、迷雾、登月、发布会与重逢等片段；每个面板列出 5 种情绪，完整 21 类分布需结合汇总指标判断。面板标题给出的交集显示，Kaleido 与真实分布的 6 组交集在 0.68 到 0.87 之间，零样本加温度缩放在 0.21 到 0.44 之间；例如《The Impossible》重逢片段的 Kaleido 交集为 0.68，零样本加温度缩放为 0.23。原文说明全部 2,070 个测试片段的平均交集为 0.60 与 0.34，局部片段仍有形状偏差，某些情绪柱高于真实柱。

WildSCOPE 要给一个 Reddit 帖子写 10 条回复，由裁判检查回复是否匹配至少两个真实观点，并检查全部真实观点被触达的比例。论文把匹配回复占比记为 P（匹配至少两个真实观点的回复比例）、被触达观点占比记为 R，并报告精确率/召回率的 F 口径。按封存原文 Table 4 所列已舍入的均值，Naive Prompting 的 P=0.367、R=0.479、F=0.368，Kaleido 的 P=0.463、R=0.518、F=0.442；这些 F 值是原论文按自身聚合口径报告的指标，不能直接用表内已四舍五入的 P 与 R 反算调和平均来验证，逐项数值以原表为准。Kaleido 的 F 高于原论文列出的 GPT-4.1 的 0.361。附录按三个子版块拆分时，Kaleido 的 F1 分别高于朴素提示约 0.07 到 0.08，原文称增益主要来自 P；各子版块的单项领先幅度存在差异。

#### 微博动态与意见排序

微博公开事件任务比静态回复更强调时间顺序：给定帖子和最初的真实转发，系统要逐步预测后续群体的立场、情绪、谣言与行为等 8 个决策维度的占比。比较包含每步分布 KL 散度与 Wasserstein 距离（Wass）、跨事件动态时间规整（DTW），以及逐标签的宏平均 F1 和按标签样本合并计算的微平均 F1；KL、Wass、DTW 越低越好，两种 F1 越高越好。宏平均先对每个标签算 F1 再平均，微平均先汇总所有标签的命中、误报和漏报再算 F1，二者衡量的对象不同。

下面表格固定了各底座的提示策略与 Kaleido 在同一事件协议下的比较，读者需要连同模型分组一起看。

| Model / Method | KL↓ | Wass↓ | DTW↓ | Macro F1↑ | Micro F1↑ |
| --- | --- | --- | --- | --- | --- |
| Models |  |  |  |  |  |
| GPT-4o-mini [20] | 1.647 | 0.100 | 0.329 | 0.399 | 0.724 |
| DeepSeek-R1-32B [15] | 1.280 | 0.088 | 0.307 | 0.418 | 0.724 |
| Qwen2-1.5B [62] | 0.645 | 0.065 | 0.152 | 0.486 | 0.839 |
| Qwen2-7B [62] |  |  |  |  |  |
| State | 1.243 | 0.094 | 0.269 | 0.500 | 0.717 |
| Recent | 1.152 | 0.088 | 0.205 | 0.527 | 0.769 |
| Popular | 1.347 | 0.086 | 0.221 | 0.521 | 0.752 |
| MF-LLM | 0.961 | 0.082 | 0.233 | 0.532 | 0.750 |
| Kaleido (Ours) | 0.865 | 0.082 | 0.247 | 0.565 | 0.735 |
| Gemma-4-12B [49] |  |  |  |  |  |
| State | 2.728 | 0.120 | 0.322 | 0.423 | 0.664 |
| Recent | 3.335 | 0.151 | 0.317 | 0.369 | 0.664 |
| Popular | 2.739 | 0.150 | 0.291 | 0.396 | 0.684 |
| MF-LLM | 3.593 | 0.158 | 0.343 | 0.351 | 0.649 |
| Kaleido (Ours) | 0.660 | 0.089 | 0.223 | 0.582 | 0.755 |

表中的 Qwen2-7B 分组里，Kaleido 的 KL 为 0.865、宏平均 F1 为 0.565，均优于 Recent 的 1.152 与 0.527；其 DTW 0.247 高于 Recent 的 0.205，微平均 F1 0.735 低于 Recent 的 0.769，与 MF-LLM 的 Wass 同为 0.082，表现为各有胜负。换到 Gemma-4-12B 分组，Kaleido 的 5 项均优于该组 State、Recent、Popular、MF-LLM 4 种提示策略，KL 由至少 2.728 降至 0.660；表内另一底座 Qwen2-1.5B 的 KL 0.645 与微平均 F1 0.839 仍优于 0.660 与 0.755，因此全表范围内的最优结论需要结合模型底座。

平均指标之外，下面的六组意见动态曲线直接比较真实转发、MF-LLM 基线与 Kaleido 在不同标签上的份额随代理序号变化；浅色阴影区是第 1 到 48 个真实转发，平滑线用于显示后续趋势。

![原论文 Figure S7：Figure S7. More opinion dynamics on MF-LLM Weibo.](/audio-research-portal/images/papers/2612.33521/figure-13-49f87ec481aa2631.png)

*论文图 13：六个微博事件上的标签份额变化：真实转发、MF-LLM 与 Kaleido（原论文 Figure S7）。*

六个面板分别涉及 iPhone 赠品帖的冷静情绪、恒大亚冠决赛的支持立场、延迟退休的冷静情绪、房产税新闻的反对立场、清遗复辟谣言的辟谣行为与刘翔谣言的只转发行为。在恒大亚冠决赛支持份额面板中，MF-LLM 曲线在第 48 个代理后持续升到接近 1.0，而真实曲线停在约 0.5 上下、Kaleido 约在 0.5 到 0.7 之间波动；在刘翔谣言只转发行为面板中，MF-LLM 在第 48 个代理后降到接近 0，真实与 Kaleido 仍保持约 0.3 到 0.5 的份额。在其他面板中，Kaleido 并非都能随真实曲线紧密起伏：iPhone giveaway post 面板阴影后 Real 曲线多处约在 0.6–0.9，而 Kaleido 多在约 0.4–0.7，个别横轴位置差异更大；Delayed retirement 末段 Real 升至约 0.85 而 Kaleido 降至约 0.35，方向相反。阴影区呈现真实数据，阴影之后为模型预测；因此只能概括部分面板较接近，不能把整体写成仅局部点位略有偏差。

#### 重复运行与尺度

单次运行的提升还需排除随机种子偶然性。作者用种子 0、1、42 重跑完整流程，只在三次运行都完成的 992 个视频上比较；下表同时列出每个种子与三者的样本标准差。

| Metric | 0 | Seed 1 | 42 | Std |
| --- | --- | --- | --- | --- |
| ED↓ | 0.164 | 0.167 | 0.163 | 0.002 |
| MAUVE↑ | 0.748 | 0.747 | 0.757 | 0.006 |
| Style↑ | 0.849 | 0.849 | 0.848 | 0.000 |
| Coverage↑ | 0.352 | 0.348 | 0.350 | 0.002 |
| R-Prec Gap↓ | 0.776 | 0.789 | 0.762 | 0.013 |
| CLIPScore Gap↓ | 1.137 | 1.106 | 1.116 | 0.016 |

表中 ED、写作风格与覆盖度的标准差至多 0.002，其他两项视频差距至多 0.016，MAUVE 标准差为 0.006；原文称种子 1 和 42 与种子 0 的配对检验均不显著。这里种子波动范围小于方法相对直接生成的变化，该结论的适用范围限于 992 个完成三次运行的视频和三个种子；解码设置或更小样本量下的表现需另行验证。原文的置信区间宽度留待补充。

### 消融说明视角图、模拟反馈和指标各自贡献什么

#### 阶段一消融：覆盖度与份额的联合约束

为单独考察视角图归纳，作者在每个变体已采样的前 100 条回应上评测，位置在群体模拟之前，并把分母限制在有至少 100 条真实回应的 782 个视频。表内 R@0.7 统计真实回应中至少有一条采样回应余弦相似度达到 0.7 的比例；流形覆盖（Manifold）看真实聚类是否被采样触达；关注点 Jensen–Shannon 散度（Focus JSD）与读数 Jensen–Shannon 散度（Reading JSD）越低，表示关注点及关注点内立场份额越接近真实。

| Method | R@0.7↑ | Manifold↑ | Focus JSD↓ | Reading JSD↓ |
| --- | --- | --- | --- | --- |
| Methods |  |  |  |  |
| Batch Generation | 0.555 | 0.654 | 0.440 | 0.253 |
| Sequential Generation | 0.481 | 0.608 | 0.492 | 0.263 |
| Verbalized Sampling [66] | 0.575 | 0.652 | 0.431 | 0.221 |
| Ablations |  |  |  |  |
| w/o base model | 0.571 | 0.657 | 0.452 | 0.220 |
| w/o perspective map | 0.613 | 0.683 | 0.381 | 0.209 |
| Kaleido (Ours) | 0.652 | 0.709 | 0.356 | 0.199 |

Kaleido 的 R@0.7 为 0.652、流形覆盖为 0.709，均高于批处理生成、顺序生成、言语化采样及两种消融；同时关注点散度为 0.356、读数散度为 0.199，均为表内最低。关键取舍在“无视角图”：它的 R@0.7 为 0.613，低于 Kaleido 但高于“无基础模型” 的 0.571，关注点散度 0.381 与读数散度 0.209 则显示覆盖提升伴随比例偏差。反之，“无基础模型” 让指令微调模型代替基础模型采样与压缩，R@0.7 降至 0.571、关注点散度升至 0.452，支持基础模型扩大稀疏视角覆盖的用途。与言语化采样相比，Kaleido 在增加不同回应数量的同时压低两类份额散度。

群体模拟的构件消融显示不同部件各自承担一项作用。去掉读者后，写作仍能用示例生成，覆盖度从 Kaleido 的 0.35 降到 0.32；去掉点赞、改按发帖时间排序，覆盖度降到 0.31；去掉从其他视频检索的真实评论示例后，覆盖度仍为 0.35，写作风格则从 0.85 降到 0.83。这与设计意图一致：读者点赞帮助筛出更有视频内容的回应，历史评论示例主要校准措辞；各部件分别支撑不同指标，彼此承担专门作用。

#### 指标是否真的区分破坏，以及排序是否稳定

因为主结果大量依赖自动指标，下面的受控扰动图检查评论被不同方式破坏时指标是否朝错误方向移动。横轴是从真实半区中替换 0% 到 100% 评论的比例；3 条曲线分别替换为同类别其他视频的真实评论、固定空泛评论，以及目标视频配文和话题标签的片段。

![原论文 Figure S2：Figure S2. Metrics under controlled perturbation. Each point averages the 1,000 videos.](/audio-research-portal/images/papers/2612.33521/figure-8-38c651ce6eea89da.png)

*论文图 8：评论受控替换后的六项指标曲线：其他视频评论、通用空话与配文回声（原论文 Figure S2）。*

六个面板中，ED、R-Prec 差距与 CLIPScore 差距随替换比例增加而变差，写作风格与覆盖度总体下降；原图片说明指出 18 条曲线中有 17 条按预期单调变化，唯一例外是 MAUVE 在替换为其他视频评论时仍维持在约 0.90。MAUVE 在整语料层面混合比较，对评论所属目标视频的区分度有限，这也说明逐视频的视频关联差距承担补充作用。该图检验指标对合成破坏的敏感性，其证据范围限于此；与人类观众主观判断的一致性属于另一类验证。

指标的区分力与排序可靠性见下表：作者在 12 个系统的 66 个系统对上做逐视频配对 t 检验，并比较分别以两个真实半区为参照得到的系统排名。

| Metric | Median \|t\|↑ | \|t\| > 1.97↑ | τ↑ |
| --- | --- | --- | --- |
| ED↓ | 42.83 | 0.98 | 1.00 |
| MAUVE↑ | – | – | 0.97 |
| Style↑ | 44.77 | 0.98 | 1.00 |
| Coverage↑ | 24.49 | 0.94 | 0.94 |
| R-Prec Gap↓ | 10.42 | 0.92 | 0.97 |
| CLIPScore Gap↓ | 10.45 | 0.88 | 0.97 |

逐视频计分的 ED、写作风格、覆盖度及两项视频差距都在 88% 到 98% 的系统对上达到 \(|t|>1.97\)，且两种半区排名 Kendall \(\tau\) 均至少 0.94。MAUVE 行的配对 t 统计两格为“–”，对应它在语料层面计算、逐视频配对检验的适用范围有限；破折号表示该检验不适用，与零值含义不同。原文还报告系统内逐视频相关性最高 0.37、覆盖度与写作风格仅 0.03，支持这些指标抓住不同方面。这里的比较范围是 12 个系统与自动评分，结论限于该设置。

### 适用边界、复现前提与部署代价

#### 未验证范围与方法假设

OpenSocial-Bench 只保留每个视频最受点赞的至多 200 条评论，评测也只取前 40 条分半；它能检查评论区上部内容，却不覆盖评论区随时间形成、回复串如何生长以及低赞长尾如何演化。虽然数据记录了发布时间与点赞，论文的模拟只用轮次权重与每轮可见的点赞/最新评论近似反馈，没有复现完整平台推荐、回复关系和外部事件冲击。模拟中的“观看者群体” 由读数定义，不等于真实人口统计群体，不能据此估计具体人群的态度。

事件驱动类视频仍是多数模型最弱的一类；在附录按话语类型拆分的覆盖度中，Kaleido 对事件驱动为 0.295，低于信息类 0.341、表达类 0.371 与观点类 0.399，总体为 0.352。这类视频大量依赖发布时不显示的公众人物、竞品或历史事件知识，作者虽用发布当日查询补充，但原文没有评估查询覆盖率、查询错误或知识时效。评测主要靠自动指标和 3 个小模型评审，所给材料没有人工观众研究或信度区间；受控扰动和重复种子只能证明指标敏感性与稳定性，不能替代真实观众验证。

#### 复现材料、缺值与部署权衡

复现状态要分开看三件事：模型权重方面，论文使用的是已发布 Gemma-4-12B 基础与指令微调检查点；Kaleido 代码方面，原文列出项目页和代码入口，但所给资源信息没有可确认的公开下载记录；数据与系统方面，OpenSocial-Bench 的 179,000 条评论数据并未显示可直接获取，完整流程也不能仅凭论文一键运行。因而不能声称作者代码、数据或系统当前已公开；视频语种分布也未报告。

复现还缺若干会影响结果的量：模拟的 6 轮权重 \(\alpha_t\)、最小概率下限 \(\epsilon\)、初始发帖意愿、每轮写多少条、生成温度与并列排序规则均未在正文或所给附录披露；Video2Reaction 基线温度只说明在带标签验证片段上拟合，也未给数值；音频采样率、码率、延迟和实时率同样未给。已披露的计算配置是 4 块 B200，每个视频要采 2,000 条候选、写 80 条评论并做多轮 25 组一批的读者判断，单条成本无法从吞吐或时延表中读取。工程上若更重措辞真实，应保留历史评论检索；若更重观点覆盖与排名，应保留读者点赞与视角图；去掉这些构件会分别损失写作风格或覆盖度，但可减少调用次数，原文没有给出成本与收益的精确曲线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频按每秒 1 帧抽帧，长视频抽稀至至多 60 帧，每帧 560 个视觉标记；音频用 Whisper large-v3-turbo 转写。原文未披露音频采样率、位深、码率、帧移、前瞻延迟、流式窗口与 RTF。
- **训练与评测数据**：无模型训练阶段；评测集 OpenSocial-Bench 含 1,000 个来自 TikTok、Instagram、YouTube 的视频与约 179,000 条评论，覆盖 4 类话语、20 个小类，每类 50 个视频，每视频至多保留 200 条高赞评论；另在 Video2Reaction、WildSCOPE 与 MF-LLM Weibo 上测试迁移。
- **算力与训练耗时**：无训练硬件；全部推理与代理运行使用 4 块 B200 GPU，每块同时服务 1 个基础模型与 1 个指令微调模型，底座为 Gemma-4-12B；原文未披露单次运行总时长或显存。
- **核心超参数与配置**：无需优化器或学习率；代理按每秒 1 帧抽帧、至多 60 帧；基础模型分 5 批、每批 400 条，共采样 2,000 条；读数余弦相似度至少 0.85 时合并，新关注点至少 3 条评论支撑才保留，最终至多 200 条读数、平均约 160 条；群体模拟 6 轮、写 80 条并取前 20 条，读者每批 25 组并查看 20 条最赞与 20 条最新评论；轮权重、最小概率下限、温度及并列规则未披露。
- **推理速度与部署开销**：每个视频需 2,000 条基础模型候选采样、80 条写作者生成及多轮代理和读者判断；论文只给 4 块 B200 的部署配置，未给单视频时延、吞吐、显存、RTF 或流式延迟。按调用量看，成本明显高于单次直接生成。
- **开源产物与协议状态**：原文提到项目页、代码入口以及所用的 Gemma-4-12B 两个检查点，但截至当前，尚无法确认 Kaleido 的代码、权重或 OpenSocial-Bench 数据已经公开可用；完整系统不能仅凭论文直接运行。
- **附录与补充材料要点**：所给附录披露数据构建与清理、4 块 B200 配置、逐秒抽帧并使用 Whisper 转写、读数合并阈值与 6 轮模拟、评测指标公式、受控扰动和相关性分析、三种子结果、按话语类型覆盖度及 WildSCOPE 子版块结果，并指出只评高赞评论、未建模完整平台反馈且事件驱动类最难。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33521v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 OpenSocial-Bench 上相对同骨干直接生成明显降低 ED 并提升 MAUVE、Style 与 Coverage，且视角图和群体模拟均报告直接组件消融。

- 核心优势：在 Video2Reaction、WildSCOPE 和 MF-LLM 三个外部任务完成跨数据验证，并提供三种子稳定性及受控扰动与系统区分度分析。

- 核心优势：以 focus/reading 视角图及按 reading 组建观众组的两阶段免训练流程，与开放评论集合及热度排序的输出结构对应清楚。

- 主要短板：总体与事件驱动 Coverage 落后 GPT-5 和 Claude，Video2Reaction 的 KL 以及 Qwen2-7B 在 MF-LLM 的 DTW、micro F1 也未占优，不能宣称全指标最优。

- 主要短板：每视频 2,000 条候选采样、工具查询、关键点分析和检索未与单次直接生成基线匹配预算，框架收益归因受到额外计算混杂。

- 主要短板：全部评测依赖嵌入模型、观点抽取模型和 LLM 判分，未提供人工相关性评价，也未说明目标视频或评论进入预训练语料的泄漏排查。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
