---
title: "Exploring LLMs for South Asian Music Understanding and Generation"
date: 2026-12-06
draft: false
description: "针对通用语言模型能否处理拉格与塔拉约束的南亚低资源音乐，本文以 504 道基准与五级提示评测 33 个模型，发现 Gemini 2.5 Pro 理解达 90.8% 而多数开源模型仅处 23-40% 且最强生成风格忠实仅 40%，代价是自动指标失效与记谱表达上限。"
tags: ["数据集", "基准设计", "音乐分析", "符号音乐生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "拉格与塔拉约束下语言模型的南亚音乐理解与生成评测"
paper_digest_original_title: "Exploring LLMs for South Asian Music Understanding and Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.626"
paper_digest_workbench_source_sha256: "f8ff88862893321ede18c0b14fef8365717b0d1cf49bec4d3ee5ec108e6145c8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.626/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.626.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对通用语言模型能否处理拉格与塔拉约束的南亚低资源音乐，本文以 504 道基准与五级提示评测 33 个模型，发现 Gemini 2.5 Pro 理解达 90.8% 而多数开源模型仅处 23-40% 且最强生成风格忠实仅 40%，代价是自动指标失效与记谱表达上限。"
paper_digest_reader_sections: [{"heading":"为何通用语言模型难以应对拉格与塔拉约束","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两分支评测框架如何串起理解与生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"504 道基准题与五级提示是如何构造的","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"理解鸿沟与生成忠实度差距何以同时成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"提示级别与自动指标为何无法替代人工风格判断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"表达上限污染核查与复现选型意味着什么","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Central Florida"],"name":"Faria Binte Kader"},{"affiliations":["Auburn University"],"name":"Mohtasim Hadi Rafi"},{"affiliations":["University of Central Florida"],"name":"Shah Wasif Sazzad"},{"affiliations":["University of Central Florida"],"name":"Santu Karmaker"}]
paper_digest_abstract_sha256: "adfb81fd29b16d5b63f40f02b245ed6c5f36bf78fb2954f8827becce36cb9629"
paper_digest_sidecars: {"citation.bib":{"sha256":"8fd95baf0a4f18cfff3076e7b0ff35c5d777f5988d22946994e4ac8e219cdb39","url":"/audio-research-portal/client/papers/2026-12-06/conference-132a47aad063390712a10924/citation.bib"},"citation.json":{"sha256":"f6fc55c8c45467c8e1425dc58eed7cddd626beabe14454353e9ce2f8dd21458b","url":"/audio-research-portal/client/papers/2026-12-06/conference-132a47aad063390712a10924/citation.json"},"citation.ris":{"sha256":"7c75a26eabf2334f5335223e059fa1ffd19de32a66077f34e0cc8f12e1f5a960","url":"/audio-research-portal/client/papers/2026-12-06/conference-132a47aad063390712a10924/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"61780689a23d71f5dcf8f2571e53364243b73a49fb09e7569befaa1bc293abc1","url":"/audio-research-portal/client/papers/2026-12-06/conference-132a47aad063390712a10924/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.626"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.626"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.626"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.626/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.626.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bd7524c86243d40c6866f22426948d029f102f392d84c268d04615b64597fc09"
paper_digest_api_reader_plan_sha256: "f7ce0bd38063f478efdfa25e748d0b542052cf3b3fcd0ef5af0c8bf072c6bec1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "220b46c0ad39e36012f2ed447a8c89c9144a9aeed4c27d7449809271860598bc"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "194f6ef73025842a143d0555026674344df5f2c41116c14664a9e1ffaa8cb75a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e096f3536d96963175b084af3d15a5910c1b3ef6b3deb13a791b09ef9d19c7e3"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "daa69edf77c2e92d9c58c51cc2ad8e8d9a7775a781b6ebebf2718abc94735fe0"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "5d32f39ef00578eca7d4e5a80eac1f2376ec0e1d2a5ba124475c6b983b666eab"
paper_digest_publication_view_derivation_sha256: "81abc0b2dc79c09eb956a8f2f0fb38ce888349ce180da061aaeeb99a43d80883"
paper_digest_publication_view_article_sha256: "a5170c83318aaf8fa3d47a31f47a655db4516a9eb751fe29bdeed2c6d0cd6efa"
---

# 📄 拉格与塔拉约束下语言模型的南亚音乐理解与生成评测

> 英文题目：*Exploring LLMs for South Asian Music Understanding and Generation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.626`
> DOI：`10.18653/v1/2026.findings-emnlp.626`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.626/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.626.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.2/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Faria Binte Kader：University of Central Florida
- Mohtasim Hadi Rafi：Auburn University
- Shah Wasif Sazzad：University of Central Florida
- Santu Karmaker：University of Central Florida

## 📌 核心摘要

**问题与瓶颈：** 现有 LLM 音乐工作默认西方调性体系，以和声进行与调性功能为结构中心，对南亚体系的模态框架、循环节律与装饰性旋律运动缺乏覆盖。南亚古典音乐以拉格 (raga) 规定可用音高、特征乐句与情感属性，以塔拉 (tala) 组织循环节拍，再以加马卡 (gamaka) 塑造连续音高游移，三者形成区别于和声写作的长程约束。孟加拉传统中的 Rabindra Sangeet 与 Nazrul Sangeet 进一步把歌词韵律、raga-tala 规则与风格化装饰绑定，使推理必须同时满足音法与文化惯例。符号层面 ABC 记谱以纯文本记录音高、时值、拍号与调号，序列短于 MIDI 与 MusicXML，但无法精确表达 meend 滑音与微分音变化，构成与模型能力无关的表示上限。

**核心思路与方法架构：** 与沿用西方和声提示直接生成的做法不同，本文不训练新模型而是冻结通用 LLM 参数，仅以南亚理论重构评测任务与提示约束来诊断能力边界。沿单条样本追踪，输入为一首 Rabindra 或 Nazrul 完整歌词叠加 Level 3 列表式约束，明确要求印度古典风格、指定 Rabindra 或 Nazrul 归属、Scale C 与原曲拍号并只输出记谱。模型输出的 ABC 文本经 music21 解析为 MIDI，再经 FluidSynth 合成为 WAV 音频供人工试听与自动计算，解析失败记为句法错误。支撑资源为 504 道孟加拉语选择题与 100 首 Swaralipi 手抄谱转写的 ABC 参考谱，转写统一把主音 Sa 映射为 C，全部生成也被约束在 Scale C 以保证可比。

**关键实验与核心代价：** 理解评测在孟加拉语提示下比较 33 个模型，Gemini 2.5 Pro 在理论理解、常识知识与续写三项上分别达到 90.8%、89.4% 与 85.2%，高于多数开源模型在理论理解上的 23% 至 40% 区间。关键消融显示 Qwen2.5 家族 32B、14B 与 7B 在理论理解上分别为 36.2%、36.8% 与 35.6%，几乎相同，说明单纯扩大规模不能突破文化知识天花板，付出的参数与计算增量未转化为收益。生成人工评测共 180 个样本，每模型 20 个 Level 3 样本经 3 名受过音乐理论训练的标注者盲听打分，Gemini 2.5 Pro 在南亚古典体裁归属上为 0.95，高于次强的 GPT-4o 的 0.75，但在 Rabindra 或 Nazrul 风格准确率上仅为 0.40，与 GPT-4o 和 Qwen2.5-7B-Instruct 的 0.40 并列最高，而 Qwen2.5-14B-Instruct 在该列仅为 0.00。自动指标中平均音阶依从在 0.901 至 0.923 附近保持高位，却与上述风格失效并存，仅 KL 散度 (KL Divergence) 与人工风格准确率呈显著负相关，r 为 -0.73 且 p 小于 0.05。本工作为免训练冻结推理诊断，不更新任何 LLM 权重，实际工程代价为多轮提示推理加 music21 解析与 FluidSynth 合成试听，而把提示从 Level 2 加码至 Level 5 并未带来持续增益，弱模型反而出现句法解析率下降与通用重复生成。

**适用边界与深读导览：** 结论仅在 ABC 表达上限内成立，仅覆盖两种孟加拉声乐传统与作为孟加拉实践的 Hindustani 理论，不可直接推广为整个南亚音乐能力，真实表演中的装饰差距可能大于报告值。Swaralipi 本身仅以连字符与连音记号暗示装饰，ABC 再以装饰音与延音线近似，连续滑音与微分音仍不可表达，风格得分只反映该上限内的忠实度。需深究转写映射、五级提示全文、KL 散度与熵等自动指标实现以及人工标注量规，可查阅下文方法概述与细节详述中对应的基准构建、提示设计与评测协议说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何通用语言模型难以应对拉格与塔拉约束

#### 西方评测的覆盖与缺口

既有音乐理解与生成评测多围绕西方调性与和声进行展开，常用 MARBLE 与 CMI-Bench 等覆盖分类与节拍等任务，符号侧则以 MusicTheory-Bench 与 ABC-Eval 检验西方乐理。ABC 记谱以纯文本编码音高时值调号，序列远短于 MIDI 与 MusicXML，因而更适合语言模型处理。论文引述已有比较指出语言模型在 ABC 编码任务上表现更稳，这也是本文选择 ABC 作为符号接口的原因。然而拉格规定的可用音与情绪走向、塔拉规定的循环节拍结构以及装饰音驱动的旋律运动，在此类基准中基本缺席，模型能否迁移至结构原则迥异的低资源传统仍未得到系统检验。

#### 南亚传统的组织原则

南亚古典音乐不以和声进行组织，而是围绕拉格旋律框架、塔拉循环节奏与伽玛卡装饰音展开，并带来不同于西方主导的长程依赖。拉格限定可用音、特征进行与情绪，塔拉以循环节拍组织时间，塔特仅为七音母音阶而不规定乐句与表情，三者分工不同。孟加拉传统中的拉宾德拉歌曲收录 2,232 首，强调歌词格律与旋律轮廓的紧密耦合，纳兹鲁尔歌曲则有近 4,000 首，更贴近古典表演规范。两者均有明确的作曲规则与拉格塔拉来源，记谱依赖相对唱名的 Swaralipi 体系，装饰细节多经口传，构成检验文化扎根推理的理想低资源案例。

#### 结构段落与记谱对应

论文将印度斯坦理论中在孟加拉实践的部分作为理解起点，并以两类孟加拉声乐体裁作为生成载体，明确定位为首个系统性案例而非对南亚全貌的穷尽。声乐结构常以斯塔伊与安塔拉交替展开，前者为反复出现的主段，后者多在高音区展开再返回主段，听评时据此判断段落是否清晰。拍号只表示小节内节拍分组，并不等同于塔拉的循环结构，主音 Sa 在转写中固定对应 C，斯瓦拉音节依次对应 D 至 B，为后续跨谱比较提供统一参照。米德式滑音与微分音在该参照中只能近似或省略，其缺失属于表达体系的固有限制。

#### 两部分评测的任务界定

本文将理解定义为孟加拉语单项选择，输入为题干加 4 个选项，输出为 A 至 D 的选项字母，涵盖拉格语法、塔拉体系、塔特分类、装饰音与记谱，以及作曲家人物、乐器与地域风格传统。生成则定义为歌词到旋律，输入为原词加音阶拍号流派与主题等约束，输出为 ABC 文本，再经解析转 MIDI 并合成 WAV 供听评。评测分两路，一路抽取选项算准确率，一路对生成谱做自动结构度量与人工听评，以区分表面合规与风格忠实。理解侧覆盖 504 道题目与 100 首参照谱，生成侧以 5 级提示控制约束增量，分别对应结构有效与风格忠实两类目标。

#### 研究问题与主证据定位

围绕四项研究问题展开，理论语法能否掌握，文化常识是否具备，符号谱能否按孟加拉流派规范生成，以及现有自动指标能否反映风格属性。主证据显示前沿模型在三项理解任务达 90.8%、89.4% 与 85.2%，而多数开源模型理论理解仅处 23-40% 区间。即使最强模型在更宽的南亚流派归属上达 95%，能被判为拉宾德拉或纳兹鲁尔风格者仅 40%，揭示结构有效与风格忠实是两类不同目标，而代价是自动指标近乎失效与表达体系自带上限。

#### 基准构成与增量控制

基准以 163 道理论理解、143 道通识与 198 道续写构成 504 道题目，另以 50 首拉宾德拉歌曲与 50 首纳兹鲁尔歌曲转写为统一参照谱，既作续写干扰项来源，又作生成对照。干扰项多取自同集合内他曲片段，并经跨流派替换与节奏错位处理，使表面延续合理而拉格一致或塔拉对齐失效。理论与通识题均以孟加拉语编制与提问，作答只按 A 至 D 抽取选项字母。生成侧以同一批歌词构造 5 级提示，逐级加入音阶拍号、流派归属、主题与风格限定，理解侧覆盖 33 个模型，生成侧取其中平均超过 40% 的前 9 个再做自动度量与人工听评。参照谱转写把主音固定为同一高度，使跨曲比较与提示约束保持一致，也为后续音高分布与音阶依从度量提供可比基础，从而把结构合规与风格忠实分开检验。

### 两分支评测框架如何串起理解与生成

请先沿图 1 自左向右看清主路径，左侧 4 个色块区分理解三项与生成一项，中间虚线框分别对应基准题库与 5 级提示，中央为被测语言模型，右侧上下两大虚线框分别对应理解准确率与生成双路评测。注意箭头汇合位置与黄色块的双路分叉，这决定后文所有数字的来源与比较前提，读懂该走向即可复述端到端数据流。

[![原论文 Figure 1：LLMs’ South Asian Musical Capabilities Evaluation Pipeline melodic transitions (Basu et al.,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/60c3a60655aa/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/60c3a60655aa/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：两分支评测流程：左侧任务经基准与提示进入模型后分向准确率与双路生成评测（原论文 Figure 1）。*

左侧蓝色三块为音乐理解、音乐常识与音乐延续，粉色一块为音乐生成，分别指向中间两组输入。中间上方虚线框内为 163 道、143 道与 198 道单选题构成的 504 道基准，下方为基于 TELeR 分类的人工提示与 L1 至 L5 5 个级别。中央模型同时接受两类输入，右上经答案抽取算准确率，右下将生成 ABC 记谱转音频后分向自动评测与人工评测，黄色块强调自动评测与人工评测双路不可互替。

理解分支以孟加拉语题干提示模型，允许孟加拉语或英语自由作答，再经语言无关的选项字母抽取判定，先找显式声明格式，未命中则统计独立 A 至 D 出现频次，平局或无有效选项判错并经人工复核。全部 33 个模型统一采用温度 1.0、Top-p 1.0、Top-k -1、固定种子 492 与最大 4,096 词元解码，保证不同规模与家族间的比较处于相同采样与截断条件下进行。

生成分支以 100 首手抄谱为参照，其中拉宾德拉与纳兹鲁尔各 50 首，100 段歌词各配 5 种提示变体，单个模型对应 500 条提示。仅平均超 40% 的前 9 个模型进入生成，其中 2 模型因 ABC 语法错误率高被剔除。生成 ABC 经 music21 解析转 MIDI，成功者再经 FluidSynth 合成 WAV，自动侧算 KL 散度、熵、重复率、语法成功率与音阶遵循率，人工侧对每模型 20 个 L3 样本共 180 个样本按六项标准盲听打分。

### 504 道基准题与五级提示是如何构造的

#### 基准构成与语言处理

基准共 504 道，其中理论理解 163 道覆盖拉格语法、塔拉体系、塔特分类、装饰音与记谱，常识 143 道覆盖作曲家人物、乐器与地域风格传统，延续 198 道要求从 4 个 ABC 片段中选出最连贯者。理论与常识题全用孟加拉语撰写以保留术语原意，延续题干为拉宾德拉或纳兹鲁尔开头加候选延续，所有题目经熟悉两类流派的专家审核，定位为可扩展至其他南亚与非西方传统的诊断模板而非穷尽式覆盖。作答时模型以孟加拉语提示并可自由回覆，抽取时先剥离题干再匹配显式声明，否则统计独立字母，缺失或平票记为错误并辅以人工复核，以保证准确率只反映选项命中。

#### 干扰项与参照谱来源

延续干扰项并非随机裁剪，而是从同批 100 首标注谱中跨曲采样旋律片段，经跨流派替换与节奏错位刻意制造结构失配。干扰项在表面轮廓上保持可唱性，却在拉格一致性或塔拉对齐上违背规范，以此检验模型是真正运用调式语法还是仅靠表层模式匹配。正式评测中部分中等模型延续显著高于理论的现象，正是该设计想要暴露的浅层捷径问题。100 首参照谱含 50 首拉宾德拉与 50 首纳兹鲁尔，均由官方 Swaralipi 手工转写，既作延续种子又作生成参照，其相对唱名特性决定了后续统一转写约束。

#### 5 级提示与转写约束

生成提示按 TELeR 思路设 5 级， L1 仅给全部歌词要求输出 ABC ， L2 增加 C 调、 3/4 等拍号、印度古典主题、歌词主题、民族乐器与约 2 至 3 分钟时长， L3 改为列表式并显式要求印度古典风格与拉宾德拉或纳兹鲁尔歌曲质感， L4 追加连贯可奏、主题鲜明、风格真实与语法合法的用户期望， L5 再补拉格音集、伽玛卡、微分音、情感氛围与塔拉循环及单声部旋律发展的背景。由于官方 Swaralipi 以相对唱名记谱无绝对音高，转写时将 Sa 固定映射为 C ，故 100 首真值统一扎根 C 调，提示亦全限 C 调以保证公平。50 首拉宾德拉与 50 首纳兹鲁尔歌词各配 5 种提示，共得 500 组提示，附录给出 5 级全文以供复刻。

#### 解码执行与模型取舍

方法上无任何模型训练阶段， 30 个开源模型加 3 个专有系统均为冻结推理，不更新权重，仅比较提示条件下的符号理解与生成。解码取温度 1.0 、 top-p 1.0 、 top-k -1 、固定种子 492 与最大长度 4096 个词元，理解侧覆盖 Qwen 、 Falcon 、 DeepSeek 、 Gemma 、 OLMo 、 Llama 、 Phi 、 Mistral 、 Cogito 与 ChatMusician 等家族及 3 个专有系统。生成侧仅取理解平均分超 40% 的前 9 个模型，其中 QwQ-32B-Preview 与 Phi-4 虽达门限但因 ABC 语法错误率高而剔除， L1 因无约束生成发散而不在自动比较之列。

#### 自动度量与人工听评的分工

自动指标分两类，参照真值的 KL 散度比较音高分布相似度，免参照的音阶遵循率、 ABC 语法成功率、重复率与音高直方图熵检验是否守住给定约束。音高经正则抽取并归一化后计算分布相似与多样性，重复率只看是否出现重复记号，语法成功率以 music21 能否解析并转 MIDI 为准，音阶遵循要求全部音高落入 C 调允许集。人工六项含结构性、情感、指令遵循与和谐性四项 1 至 5 分序数标准，以及流派与风格两项多数投票准确率，标注指南明确要求按提示主题评价而非与原曲相似度。3 名标注者均具乐理训练并熟悉两类流派，盲听由 ABC 解析转 MIDI 再合成的 WAV ，每模型取 20 个生成共 180 个样本且均用 L3 ，无多数一致者记为不匹配。

### 理解鸿沟与生成忠实度差距何以同时成立

请先看图 2 的热图结构，三行自上而下为理论理解、常识与延续，原文图注称 33 列按理论理解准确率排序，右侧色条自浅黄至深红对应 0 至 100% 准确率。像素显示仅大致下降而非严格单调，存在多处逆序，阅读时以实际数值而非列序为准。先定位最左深红列与最右浅黄列的整体落差，再横向对比同一列三行的高低起伏，特别留意中部延续行明显深于理论行的列，这直接对应后文表层匹配的讨论。

[![原论文 Figure 2：Heatmap of 33 model accuracy scores across three South Asian music understanding subtasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8d92ec8c068f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8d92ec8c068f/figure-2.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 2（出版显示裁切）。

*论文图 2：33 个模型三项理解准确率热图，颜色越深越高，列序仅大致按理论理解下降（原论文 Figure 2）。*

图中显示 Gemini 2.5 Pro 三行分别达 90.8%、89.4% 与 85.2% 呈最深红色，GPT-4o 与 GPT-3.5 紧随其后，多数开源模型理论行仅处 23-40% 的浅黄区间。Qwen2.5 家族 32B、14B 与 7B 理论分别为 36.2%、36.8% 与 35.6% 几乎持平，深思蒸馏 14B 与 32B 同为 39.3%，推理导向的 QwQ-32B 预览版理论 49.1% 不及 GPT-3.5 的 50.6%，音乐微调的 ChatMusician 以 12.3%、11.9% 与 1.9% 垫底。Qwen2.5-32B 延续 69.3% 远高于理论，提示延续可被表层利用。下表为 9 个生成模型的人工主结果，基于 180 个样本每模型 20 个 L3 生成的盲听评价。

| 模型 | 结构性 (1-5) ↑ | 情感 (1-5) ↑ | 指令遵循 (1-5) ↑ | 和谐性 (1-5) ↑ | 流派准确率 ↑ | 风格准确率 ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini 2.5 Pro | 3.65 | 3.42 | 3.25 | 3.53 | 0.95 | 0.40 |
| GPT-4o | 2.96 | 2.18 | 2.35 | 2.77 | 0.75 | 0.40 |
| GPT-3.5 | 2.43 | 2.12 | 2.22 | 2.97 | 0.50 | 0.25 |
| Qwen2.5-32B-Instruct | 1.50 | 1.33 | 1.55 | 1.62 | 0.05 | 0.05 |
| Qwen2.5-14B-Instruct | 1.95 | 1.35 | 1.60 | 2.05 | 0.00 | 0.00 |
| DeepSeek-R1-Distill-Qwen-32B | 2.07 | 2.18 | 2.17 | 2.25 | 0.55 | 0.25 |
| Cogito-v1-preview-llama-8B | 3.30 | 3.00 | 3.08 | 3.35 | 0.65 | 0.30 |
| Qwen2.5-7B-Instruct | 2.33 | 2.53 | 2.25 | 2.32 | 0.55 | 0.40 |
| DeepSeek-R1-Distill-Qwen-14B | 2.07 | 2.33 | 2.05 | 2.30 | 0.60 | 0.25 |

表中 Gemini 2.5 Pro 四项序数分（1-5 分制）达 3.65 分、3.42 分、3.25 分与 3.53 分，流派准确率为 0.95（即 95%）而风格准确率仅为 0.40（即 40%），GPT-4o 与 Cogito-8B 分列其后，多数开源模型四项序数分均低于 2.5 分，Qwen2.5-14B 甚至在两项准确率上均为 0.00（即 0%），Qwen2.5-7B 虽情感项达 2.53 分但结构项仅 2.33 分，呈现可解析不等于可听可感。风格栏最高亦仅 0.40（即 40%）且多模型不足 0.30（即 30%），证实表面南亚特征易得而拉宾德拉与纳兹鲁尔区分难得。

| Criteria | 𝛼 | 𝜅 | Majority agreement |
| --- | --- | --- | --- |
| Structureness | 0.437 | 0.441 | 83.2% |
| Emotion | 0.325 | 0.347 | 78.8% |
| Adherence | 0.268 | 0.282 | 77.1% |
| Harmoniousness | 0.430 | 0.431 | 81.6% |
| Genre Analysis | 0.152 | 0.151 | 100% |
| Style Analysis | 0.206 | 0.204 | 92.2%f |

3 位标注者在结构性与和谐性上一致性中等，\(\alpha = 0.437\) 与 \(\alpha = 0.430\)，加权卡帕 \(\kappa = 0.441\) 与 \(\kappa = 0.431\)，多数一致分别达 83.2% 与 81.6%，说明对段落与调性有共享基准。指令遵循与情感一致性偏弱，\(\alpha = 0.268\) 至 \(\alpha = 0.325\)，反映主观性。流派与风格名义指标 \(\alpha = 0.152\) 与 \(\alpha = 0.206\)，卡帕 0.151 与 0.204，但多数一致却高达 100% 与 92.2%，分歧源于标签高度偏斜而非真正争议，多数样本被一致判为无明确风格，证实模型确实未能产出可辨风格而非标注者无法分类。

### 提示级别与自动指标为何无法替代人工风格判断

下表为 9 个模型在 L2 至 L5 上的平均自动分数，L1 因无约束噪声大被排除。KL 散度越低越好，重复率、音阶遵循率与语法成功率越高越好，熵反映音高多样性，参考真值熵为 2.86。先横向看 L2 与 L3 在多数指标上占优，再纵向看 Gemini 在 KL 与熵上最接近真值，开源模型虽音阶遵循多处超 0.90 但语法成功率普遍偏低，提示音高守规不是主要瓶颈而结构格式化才是分水岭。

| Metric | L2 | L3 | L4 | L5 |
| --- | --- | --- | --- | --- |
| KL Divergence (↓) | 3.911 | 4.320 | 4.232 | 3.971 |
| Repetition Rate (↑) | 0.047 | 0.196 | 0.107 | 0.080 |
| Scale Adherence (↑) | 0.901 | 0.923 | 0.860 | 0.884 |
| Pitch Histogram Entropy | 2.477 | 2.300 | 2.394 | 2.411 |
| ABC Syntax Accuracy (↑) | 0.438 | 0.520 | 0.397 | 0.434 |

均值显示 L3 引入显式拉宾德拉或纳兹鲁尔列表要求后并未持续提升，L4 与 L5 追加期望与印度古典背景后多数模型反而持平或下滑，故选 L3 为人工评测代表级别。开源生成多显通用重复，细节可看附录谱例。为检验自动指标能否代理风格，请看图 4 的五幅散点，每点为一个模型 L3 生成的自动值与人工风格准确率关系，横轴为自动指标纵轴为风格准确率，虚线为线性趋势，星号表显著。

[![原论文 Figure 4：Pearson and Spearman correlations between each automatic evaluation metric and human Style…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0c1cf5118cb4/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0c1cf5118cb4/figure-4.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 4（出版显示裁切）。

*论文图 4：自动指标与人工风格准确率在 9 个模型上的散点相关，虚线为线性趋势（原论文 Figure 4）。*

图中显示仅 KL 散度呈显著负相关，皮尔逊 \(r = -0.73\) 且 \(p \lt  0.05\)，斯皮尔曼 \(\rho = -0.66\) 不显著，其余四项均不显著，音阶遵循 \(r = -0.41\)，语法成功率 \(r = -0.06\) 近乎水平，即使音阶遵循达 99% 至 100% 者风格仍可为 0%，证实句法与音高分布层面可被轻易满足。请再看图 5 的堆叠条，横轴为百分比，灰为无明确风格，绿为拉宾德拉，橙为纳兹鲁尔，纵轴为 9 个模型。

[![原论文 Figure 5：Percentage of generated Styles (Rabindra, Nazrul, None) for each model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bd7177006c52/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bd7177006c52/figure-5.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 5（出版显示裁切）。

*论文图 5：9 个模型生成样本被判为无明确风格与两种目标风格的占比堆叠条形（原论文 Figure 5）。*

条形显示除 Gemini 与 GPT-4o 外多数模型灰段超 57%，Qwen-14B 灰段达 95%，Qwen-32B 灰段达 87%，深思 32B 灰段达 73%，说明输出多落入不可辨类别。Gemini 灰段仅 18%，绿段 60% 加橙段 22% 合计 82% 可辨，GPT-4o 灰 39% 绿 14% 橙 47% 合计 61% 可辨，该堆叠仅为标签分布，而与提示指定一致的风格准确率两者均仅 40%。Cogito-8B 标注 58%、18% 与 23% 合计 99%，深思 32B 标注 73%、13% 与 13% 合计 99%，原文如此呈现，存在 1 个百分点字面出入，原文未解释。理解与生成相关中理论与常识同序数标准 \(r = 0.35\) 至 \(r = 0.67\)，而延续同风格准确率 \(r = -0.03\)，几乎无关。

### 表达上限污染核查与复现选型意味着什么

#### 适用边界与外推限制

结论仅限两类孟加拉流派与作为孟加拉实践的印度斯坦理论，不可外推至整个南亚或孟加拉音乐全貌。理论子任务未覆盖更广的拉格塔拉体系，生成亦未触及卡纳提克等传统，任何将 90.8% 或 40% 直接解读为南亚音乐通解的说法均超出原文证据，跨传统扩展需另建模板与参照谱。理解侧三项分数与生成侧流派风格分数分属不同条件，前者为孟加拉语单选准确率，后者为 L3 生成的盲听多数投票，比较时须守住任务与提示级别的一致，不可跨条件混读。同家族规模无一致增益与延续虚高的现象，亦只在该基准与固定解码条件下成立，原文解码固定为温度 1.0 与种子 492 等设置。

#### 表达体系的上限

表达上限独立于模型能力， Swaralipi 本为骨架式提示，以连字符与连音线暗示装饰而不硬性编码伽玛卡、米德与微分音， ABC 再经装饰音与连音近似，连续滑音与微分音仍不可表达。官方谱本以相对唱名记谱而无绝对音高，转写时固定将萨对应 C ，其余各音对应 D E F G A B ，全部 100 首参照谱统一植根于 C 调，生成提示亦限定 C 调以保证可比。更丰富的 MIDI 或 MusicXML 本可更好承载装饰，但基于相对唱名无绝对音高与时值编码的 Swaralipi 无法直接转换，故报告的风格分应理解为 ABC 表达上限内的上限，真实表演实践差距可能更大。

#### 自动度量的失效位置

现有自动度量多停留于句法与音高分布层面，即使 KL 散度与风格呈显著负相关，最强者仍止步 40% ，更需发展对拉格装饰与体裁惯例敏感的文化感知度量。实现上 KL 散度比较生成与参照的音高分布并以极小量平滑避免零概率，重复率以是否出现重复记号统计，语法成功率以能否解析并转为 MIDI 为准，音阶遵循要求全部音高落入允许音集且出现升号或还原号即判不遵循。音阶遵循在 90% 至 100% 之间仍可对应 0% 风格命中，语法成功率与风格近乎无关，说明守住音集与可解析只是必要条件。

#### 污染核查与复现条件

污染核查上 100 首 ABC 系手工转写，实验期未公开，多数开源模型表现偏低且同家族规模无一致增益，构成非记忆主因的旁证。人工听评取 9 个模型各 20 首共 180 个 L3 生成样本，转为音频后盲听打分，序数项取 3 人均值，流派风格项以 3 人多数投票为准，无多数一致计为不匹配。复现方面原文脚注给出 GitHub 地址，称 504 道题目与 100 首参考谱已公开，本次未确认链接可用性，不声称代码、权重或数据已公开。原文无模型训练阶段，解码与标注流程已足够复刻理解与 L3 生成对比。

#### 选型启示与后续模板

选型上前沿模型可作低资源探针与参照，开源部署若需风格可控仍须文化微调与人工听评，勿以音阶遵循或语法成功率代理风格忠实。附录术语、3 类例题、5 级提示全文、指标实现、标注指南与 9 模型谱例可作核对清单，试听时建议对照附录谱例与参照听辨结构段落与装饰缺失，而非仅看自动分数，未来工作可沿该框架向其他拉格塔拉传统延伸。标注一致性显示结构与和谐较易达成共识，情感与指令遵循更具主观性，流派风格虽多数投票高度一致但分布偏斜，恰好印证多数生成本就落入无明确风格一类。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率细节，生成经 music21 转 MIDI 再经 FluidSynth 合成 WAV 供人工听评，提示限定 C 调与 3/4 等拍号，未报告延迟与 RTF
- **训练与评测数据**：504 道单选题含 163 道理论 143 道常识 198 道延续，100 首手抄 ABC 参考谱各 50 首拉宾德拉与纳兹鲁尔，180 个人工评测样本每模型 20 个 L3 生成
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，无模型训练阶段，33 个模型冻结推理，解码温度 1.0 等，未报告推理硬件
- **核心超参数与配置**：解码温度 1.0 Top-p 1.0 Top-k -1 固定种子 492 最大 4,096 词元，理解用孟加拉语提示与字母抽取，生成用五级提示均限 C 调
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量对比，仅报告 ABC 语法成功率与音阶遵循率等结构指标，人工听评需合成音频
- **开源产物与协议状态**：原文脚注给出 GitHub 地址称 504 道题目与 100 首参考谱已公开，本次未确认链接可用性，不声称代码权重或数据已公开
- **附录与补充材料要点**：附录含音乐术语定义三类例题五级提示全文六项自动指标实现人工标注指南与九模型 L3 生成谱例，明确 ABC 表达上限与污染讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.2/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.626`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.626/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.626.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.626`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以504道三子任务与100首官方Swaralipi手抄谱转写ABC参考谱构建首个南亚系统诊断，专家审校与跨流派结构错配干扰项设计扎实。

- 核心优势：以33模型统一解码对比与9模型180样本盲听结合KL与风格显著相关论证结构有效与风格忠实分离，证据链完整。

- 主要短板：封存矩阵与正文对L2与L3提示均值列归属错位，重复率等三项对调须以矩阵为准，存在表文口径矛盾。

- 主要短板：数据污染仅以转写未公开与无规模增益间接论证而无语料检索，续写可被表层匹配破解且情感依从α低至0.268-0.325。

- 主要短板：代码与评测代码均未提及且无可验证HTTPS资源，仅数据集声称经GitHub公开，核心产物开放不完整。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
