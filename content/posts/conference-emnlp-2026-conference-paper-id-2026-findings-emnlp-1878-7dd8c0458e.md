---
title: "KVoiceBench, KOpenAudioBench, and KMMAU: Agent-Driven Korean Speech Benchmarks for Evaluating SpeechLMs"
date: 2026-12-01
draft: false
description: "英语口语问答直译与合成会破坏语言特有约束，原文以人类与智能体共建规则手册完成纠错与超翻译归一化合成及原生语料四路构建，发布 12,345 个样本的韩语套件并以 8 个模型实测显示韩语问答大幅下滑且问答与理解排序分化，代价是合成语音局限与非配对参照解释边界。"
tags: ["基准测试", "基准设计", "音频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "韩语语音基准的超翻译构建与英韩能力差距实测"
paper_digest_original_title: "KVoiceBench, KOpenAudioBench, and KMMAU: Agent-Driven Korean Speech Benchmarks for Evaluating SpeechLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1878"
paper_digest_workbench_source_sha256: "07bcc4008f6e8d154f54f1ab873675f56418e59d8214bbf7358bc5f3f038ff58"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1878/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1878.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "英语口语问答直译与合成会破坏语言特有约束，原文以人类与智能体共建规则手册完成纠错与超翻译归一化合成及原生语料四路构建，发布 12,345 个样本的韩语套件并以 8 个模型实测显示韩语问答大幅下滑且问答与理解排序分化，代价是合成语音局限与非配对参照解释边界。"
paper_digest_reader_sections: [{"heading":"英语中心评测搬运到韩语时为何系统性失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三基准套件构成与两套协作框架总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"口语问答迁移四阶段纠错超翻译归一化与合成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"原生语料构建音频理解的四路按能力分流法","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"英韩口语问答落差与音频理解排序分化的实测证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成语音与非配对参照下的适用边界与复现清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KRAFTON","Kim Jaechul Graduate School of AI, KAIST"],"name":"Haechan Kim"},{"affiliations":["KRAFTON"],"name":"Seungjun Chung"},{"affiliations":["KRAFTON"],"name":"Inkyu Park"},{"affiliations":["KRAFTON","Department of Mathematical Sciences, Seoul National University"],"name":"Jihoo Lee"},{"affiliations":["KRAFTON"],"name":"Jonghyun Lee"}]
paper_digest_abstract_sha256: "8140b54c20de301b69eabedbfd5705cbe3ef92f48085479431f9f26762c915a3"
paper_digest_sidecars: {"citation.bib":{"sha256":"e958f33695e56e587f3258ccf4b192e1fa5684f228e3cd0105f7c0f8ef6abfe5","url":"/audio-research-portal/client/papers/2026-12-01/conference-7dd8c0458e6762c1076904ff/citation.bib"},"citation.json":{"sha256":"edd351b8fe2e076dc10a061ec3242479d82603111cffd33229d9c5984ccdf1ac","url":"/audio-research-portal/client/papers/2026-12-01/conference-7dd8c0458e6762c1076904ff/citation.json"},"citation.ris":{"sha256":"c5f6c3743112e5057922f456b4fc52430b9597da267de1c7224bd15099403050","url":"/audio-research-portal/client/papers/2026-12-01/conference-7dd8c0458e6762c1076904ff/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b5465cc4f9739813dcc0c72dddf46ef4aab08b87c44406cb5f58ec30dfb3305c","url":"/audio-research-portal/client/papers/2026-12-01/conference-7dd8c0458e6762c1076904ff/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1878"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1878"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1878"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1878/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1878.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "400462ed65c44fefc0fa4030d460c899adf3aa5df86552cde2f62ab1c6ea5677"
paper_digest_api_reader_plan_sha256: "41e6b268ec0cf3283b1f9ea411187b45702d6a6c026f54cd8e81b468237a6842"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "92bb5cf9d5672a936a683335fc5ab527a6de122eeb216599cc60081b659fde35"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c48c95f599d680e9aa9963a657e2bcf6a0d49a3280b748eb4d4d77c67e666f7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7b8b7c9dc63074a27ad624d1875951de27b8d8a2e04d636b695f1fb764401790"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1acefffa4a958e237de5aea76d627b593bae16236d21f7152d0d571f9bd8051f"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 韩语语音基准的超翻译构建与英韩能力差距实测

> 英文题目：*KVoiceBench, KOpenAudioBench, and KMMAU: Agent-Driven Korean Speech Benchmarks for Evaluating SpeechLMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1878`
> DOI：`10.18653/v1/2026.findings-emnlp.1878`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1878/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1878.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Haechan Kim：KRAFTON；Kim Jaechul Graduate School of AI, KAIST
- Seungjun Chung：KRAFTON
- Inkyu Park：KRAFTON
- Jihoo Lee：KRAFTON；Department of Mathematical Sciences, Seoul National University
- Jonghyun Lee：KRAFTON

## 📌 核心摘要

**问题与瓶颈：** 语音语言模型（SpeechLM, Speech Language Model）已从转写走向语音助手与音频交互，需要考察推理、指令遵循、安全与音频理解，而现有评测仍以英语为中心。直接把英语基准经转写翻译、文本规范化与语音合成（TTS, Text to Speech）转为韩语，会破坏与语言相关的指令与答案约束。例如英语要求区分大小写的指令在无大小写对立的韩语中无法成立，数字、日期、缩写与符号的规范化稍有偏差就会改变问题的可答性。音频理解更依赖波形自身属性，源语言音频无法保留目标语言的说话人属性、口音与副语言特征。方言问答与多语言识别等已有资源也未给出可复用的现代口语问答迁移与目标语言音频理解构建框架。

**核心思路与方法架构：** 与朴素级联翻译合成相比，本文增量在于两套可审计的人机协同构建框架，并配套可复用的规则书。口语问答迁移框架沿单条英语样本依次经过真值校正、超翻译、语音友好规范化与语音合成，英语转韩语实例化得到两个基准。校正阶段由评审与元评审两个前沿大语言模型（LLM, Large Language Model）代理核查确定性答案，仅保留双方确认的修正。超翻译与规范化阶段均由代理批量分类疑难，再交由韩英双语人工专家裁决并写入规则书，人工只处理歧义，批量执行由模型代理完成。规范化文本以韩国男性与女性参考音合成，合成音频再经 Whisper-large-v3 转写并以词错率（WER, Word Error Rate, 越低越好 ↓）门限触发重合成。音频理解框架则不迁移源语言音频，而是基于韩语自动语音识别语料的音频、转写与说话人元数据，按能力选用元数据规则、转写规则、LLM 生成加人工复核或全人工听标四种路线。

**关键实验与核心代价：** 在韩语口语问答 KVoiceBench 上，Raon-Speech 以 66.6% 的平均成绩高于 Fun-Audio-Chat 的 50.1%，在 KOpenAudioBench 上以 52.1% 高于 HyperCLOVA X 8B Omni 的 45.1%，指标均为源基准协议下的平均成绩，方向为越高越好 ↑。在韩语音频理解 KMMAU 准确率（Accuracy, 越高越好 ↑）上，Raon-Speech 以 71.8% 领先，Fun-Audio-Chat 以 70.4% 居次，Step-Audio 2 Mini 以 64.8% 居第三，呈现与口语问答不同的排序。安全子集出现选择性退化，Audio Flamingo 3 的拒绝率（Refusal Rate, 越高越好 ↑）从英语 AdvBench 的 48.7% 降至韩语 KAdvBench 的 5.7%，MiniCPM-o 4.5 从 98.9% 降至 48.5%，而 Qwen2.5-Omni 与 Raon-Speech 仍保持在 95.9% 与 87.3%。能力细分显示说话人数检测对所有模型均难，准确率均不超过 36.0%，而词序等词法证据任务可达 90.0% 以上。构建代价方面，10,719 个源样本中有 578 个在整理中被剔除，占比 5.4%，确定性子集真值错误率为 5.1%，超翻译阶段 6.5% 的样本需重设计或删除。开放式问答采用 GPT-5.4 评审分数（100 分制, 越高越好 ↑），未安排人工平均意见分听测，360 个发布条目的人工审计仅验证基准自身的可答性 91.2% 与迁移自然度 84.6%，保守聚合下为下界。

**适用边界与深读导览：** 结论成立依赖合成韩语语音与三套韩语语料的覆盖，KVoiceBench 与 KOpenAudioBench 未覆盖自然人声变异，KMMAU 与英语 MMAU 并非配对翻译，只能作跨基准参照。框架向其他语言复用时需重写目标语言规则书，单名双语专家的裁决规模与阈值选择仍是前提。欲深究规则示例、审计抽样与分任务数值，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/KRAFTON/KMMAU> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 英语中心评测搬运到韩语时为何系统性失效

语音语言模型把大语言模型的推理延伸到口语与通用音频，依托语音编码器、音频切分单元与语音生成部件实现听与说的交互，评测也从转写正确率转向口语问答与音频理解。口语问答检验模型能否听懂以语音呈现的问题并给出答案，音频理解检验对波形中语义与副语言信息的把握，包括说话人属性、情感、声学场景与音乐。现有主流基准仍以英语为中心，多方言与多语资源覆盖转写与检索，却缺少把现代口语问答迁移到目标语言的可复用流程，也缺少从目标语言原生语音构建理解题的方法，本文的协作流程正为补齐这一缺口而设。

#### 直译链条在何处失效

把英语文本基准直译再经归一化与合成转为韩语语音，看似简单却会破坏任务有效性。翻译会引入跨语言伪影，语言特有指令在目标语言中可能根本无对应，例如要求区分大小写的英文指令在无大小写对立的韩语中无法执行。形容词顺序判断在日语与俄语中同样缺失对应，大小写指令在中文与日语中也不成立，机械翻译会留下模型与母语者都无法作答的题目。原文强调这类失效并非偶发，而是书写系统与语法对立缺失带来的系统性风险，需要在转换前以规则手册明确何者直译、何者重设、何者删除，超翻译正是对这一环节的命名。

#### 合成与波形约束

语音合成带来第二重失效，数字、日期、缩写、单位与上下文相关读法长期是归一化难点，口语问答中一处读法错误就可能改变题意乃至题目的可答性。韩语数词随量词与单位在固有词与汉字词之间切换，符号斜线在单位内读作每而在别处读作停顿或分隔，若无上下文规则极易误读。音频理解另有波形约束，说话人身份、口音、重叠与副语言属性存在于波形而非转写译文，把源语言音频直接搬运无法保留目标语言说话人特征。已有跨语语音资源多服务于识别与翻译，未解决评测样本对书写系统与发音形式的依赖，故需另建基于原生语料的理解题做法。

#### 两套协作框架与韩语实例

为此原文提出两套人类与智能体协作框架，一套把源语言口语问答转为目标语言口语问答，依次经历真实标签校正、超翻译、语音友好归一化与语音合成。校正仅覆盖选择与短答等确定性子集，由评审智能体先核对转写与标签是否相符并提出改动，再由复核智能体独立验证，仅当两者一致确认才改动标签，以精度优先避免误改。超翻译由智能体以 6 个并行子智能体初筛，将样本分为直接翻译、格式转换、等效替换、删除与纠错等去向，再把含糊情形整理为结构化问题交由母语者定夺，两轮商议形成 10 个决策点并沉淀为规则手册。

归一化阶段另建语音友好规则手册，覆盖数字读法、量词选词、货币百分比、单位展开与缩写拼读等 11 类情形，并定出优先级与非目标情形，区分表面朗读与语义改写，已经可说的文本与英语专名予以保留。合成阶段再以韩语男女声参照音色逐句合成并以识别模型复核字词错误率，超限重合成。另一套框架把目标语言原生识别语料转为音频理解基准，按能力选用不同做法，声学属性由说话人元数据规则生成，词序词频由转写规则度量，事实抽取与主题概括由模型起草再经人工核验，需要整体听辨的计数与角色职业则完全人工听写标注，2 名母语标注者交叉作答验收，仅当复核者能从音频选中预定答案且无他解才予通过。

两套流程在韩语上实例化为 12,345 个样本的套件，其中 7,306 个样本与 2,835 个样本分别源自英语口语问答基准的转换，2,204 个样本为韩语原生音频理解，转换所涉 10,719 个源样本中有 578 个在整理中被剔除，占比 5.4%。其中真实标签校正在确定性子集中发现 221 处错误，占比 5.1%，超翻译阶段对 10,083 个源样本中的 653 个作出重设或删除，占比 6.5%。音频理解侧 646 个样本覆盖声学属性，其余 1,558 个样本覆盖词汇与语义证据，选择题选项数按任务设为两个至 4 个不等，声源分别来自单人朗读、多人自发视听与首尔自发语料，以保留目标语言说话人特征。关键问题是两套流程能否系统性剔除无效迁移，以及英语与韩语表现差距究竟来自语言本身还是任务族敏感性。

规则手册把可保留的评价目标与必须重设的语言结构分开处理，直接沿用侧统一选项标号、专名译法、术语表达与日期单位的本地写法，并为短答重建去重后的答案别名集合，避免把合并为同一韩语形式的多个变体误计为不同答案，也避免漏收合理变体。重设侧删去大小写指令，把字母频率约束映射为韩语字母，把英语形容词顺序判断改为助词与词尾判断。归一化侧把书写形式转写为可朗读的口语形式并保留已可说文本，合成后以转写复核把超限样本重新合成。理解题侧按能力分流，元数据与转写可用规则生成处用规则生成，语义题用模型起草加人工核验，整体听辨题完全人工标注。

### 三基准套件构成与两套协作框架总览

套件包含 KVoiceBench 7,306 个样本、KOpenAudioBench 2,835 个样本与 KMMAU 2,204 个样本，共 12,345 个样本。前两者源自英语 VoiceBench 与 OpenAudioBench，覆盖多选、两选判断、简答、开放生成、指令跟随与安全拒答，后者基于 KSS 与 KMSAV 及 Seoul Corpus 自然韩语语音构建，覆盖年龄、性别、说话人数等声学题与词序、词频、事实抽取、主题概括、角色职业与计数等语境题。

为看清任务族占比与细类分布，请沿下图由左向右阅读。左侧双层环图中心标出 12,345 个样本总数，外圈按任务族着色区分多选与简答等类型，内圈细分自然科学与人文学科等能力，右侧图例按 3 基准分栏列出每个细类的样本计数，阅读时先对照色块再核对数字。

[![原论文 Figure 1：Task-family and fine-grained category distribution of the released Korean speech benchmark suite.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-1.png)

*论文图 1：三基准样本分布环图与任务族图例，中心为总数及三基准各自计数（原论文 Figure 1）。*

图中红色系主导 KVoiceBench，多选自然科学 1,295 个样本为最大单类，开放实践知识 521 个样本与安全 513 个样本次之。橙色系 KOpenAudioBench 以简答历史地理 619 个样本居首，绿色系 KMMAU 以语境词序 1,039 个样本占比最高，声学年龄 276 个样本与性别 270 个样本相当，说话人数 100 个样本与主题概括 100 个样本规模较小，整体呈现问答广而理解精的布局。

两套框架分工明确，迁移流程经纠错、超翻译、语音友好归一化与合成四步，理解流程按能力选用基于元数据的规则生成、基于转写的规则生成、模型生成加人工审核与完全人工听音编写。两套规则手册随基准发布，单名韩英双语专家经多轮问答即可完成一轮迁移，智能体负责批量初筛而人类裁定歧义，保证过程可审计与跨语言复用。

### 口语问答迁移四阶段纠错超翻译归一化与合成

下图自左向右展示四阶段流程，请顺着箭头跟踪数据形态变化。第一栏显示英语问答库经评审器与元评审器纠错，第二栏显示人类与智能体多轮共建超翻译规则手册并批量转换，第三栏显示口语化改写规则手册的形成，第四栏显示归一化文本加参考语音经合成模型输出韩语问答库。

[![原论文 Figure 2：Construction pipeline for KVoiceBench and KOpenAudioBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-2.png)

*论文图 2：口语问答迁移四阶段流程，从纠错到超翻译归一化与语音合成（原论文 Figure 2）。*

图例以巴基斯坦语言题为例，评审器指出除乌尔都语外旁遮普语与普什图语亦可接受，元评审器确认后答案扩展为三者并列。第二栏以英语形容词顺序题为例，智能体判定韩语无对应规则，人类裁定替换为助词与词尾语法判断。第三栏以毫升单位写法为例裁定读作毫升，第四栏以韩语归一化文本与男女参考语音为输入，经 Qwen3-TTS 合成后以 Whisper-large-v3 转写按 WER（词错率）阈值复检重合成。

纠错只作用于有确定答案的多选与简答子集，下表列出各来源的样本总量、检出错误数与错误率。Web Questions 错误率最高而推理类接近零，说明标签噪声集中在知识时效与答案覆盖而非推理逻辑，迁移前必须先清洗否则会把源噪声带入韩语。

| Benchmark | Total | Errors | Rate |
| --- | --- | --- | --- |
| Web Questions | 1,000 | 134 | 13.4% |
| LlamaQ | 300 | 19 | 6.3% |
| TriviaQA | 1,000 | 28 | 2.8% |
| MMSU | 1,000 | 28 | 2.8% |
| SD-QA | 553 | 10 | 1.8% |
| OpenBookQA | 455 | 1 | 0.2% |
| BBH-test | 1,000 | 1 | 0.1% |
| Total | 4,308 | 221 | 5.1% |

表中 4,308 个确定性样本共检出 221 处错误，整体 5.1% 的错误率以答案集合过窄与过时事实为主。结合超翻译阶段 10,083 个样本中 653 个样本需重设计或删除的 6.5% 比例，两阶段共剔除 10,719 个来源中的 578 个样本，占比 5.4% 的剔除率。归一化手册覆盖 11 类读写规则，区分计数词与单位内斜杠读法。教学例子：取 1 秒韩语提问片段，它在流程中依次对应超翻译文本、口语化文本与合成波形，原文未披露采样率与张量维度，构建阶段无模型训练，仅冻结智能体加人类裁定。

### 原生语料构建音频理解的四路按能力分流法

下图分四栏对应 4 种构建法，请按能力类型对照输入与输出。第一栏基于说话人元数据，第二栏基于转写文本，第三栏为模型生成加人工审核，第四栏为完全人工听音编写，每栏上部为识别语料的音频加转写或元数据，下部为生成的理解型多选题。

[![原论文 Figure 3：Construction pipeline for target-language audio understanding benchmarks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-3.png)

*论文图 3：原生语料构建音频理解四路方法，按能力选择规则或人工路径（原论文 Figure 3）。*

左侧第一栏以 20 岁男性元数据生成年龄组三选题，答案为青年成人。第二栏以天气转写生成首词选择，答案为首词。第三栏以广义相对论转写先由人类提问主题，再由模型给出物理与生物等干扰项，最终形成主题四选题。第四栏以含律师自我介绍的转写由人工直接编写职业四选题，答案为律师，4 路分别覆盖副语言与词汇语义证据。

KMMAU 采用双人交叉审核，仅当第二人仅凭音频选出预定答案且无其他选项可辩时才予接收，下表按构建法与能力列出双人均判可答的题数占比。基于元数据的规则题预期最稳，基于转写与模型生成的语义题需防范幻觉与歧义干扰，人工题依赖整体听感。

| Capability | Answerable |
| --- | --- |
| Rule-based (speaker metadata) |  |
| Age | 9/9 |
| Gender | 10/10 |
| Number of speakers | 10/10 |
| Method total | 29/29 |
| Rule-based (transcription) |  |
| Word order | 15/15 |
| Word frequency | 12/15 |
| Method total | 27/30 |
| LLM-generated with human review |  |
| Fact extraction | 14/15 |
| Topic summary | 13/15 |
| Method total | 27/30 |
| Fully manual |  |
| Role/profession | 14/14 |
| General counting | 12/15 |
| Method total | 26/29 |

表中基于说话人元数据的方法合计 29 个题中 29 个题可答，基于转写的方法合计 30 个题中 27 个题可答，其中词序 15 个题中 15 个题可答而词频 15 个题中 12 个题可答，模型生成合计 30 个题中 27 个题可答，人工编写合计 29 个题中 26 个题可答。教学例子中的 1 秒片段在此对应原生录音加转写与元数据，原文未披露时长分布与声学特征维度，构建阶段同样无模型训练，仅用冻结模型与规则程序加人工审核。

### 英韩口语问答落差与音频理解排序分化的实测证据

评测覆盖 8 个支持英韩双语的语音语言模型，对英语用 VoiceBench 与 OpenAudioBench，对韩语用 KVoiceBench 与 KOpenAudioBench，对音频理解用 MMAU 与 MMAU-Pro 作跨基准参照并用 KMMAU 作韩语测试。多选与简答采用准确率，开放生成采用 GPT-5.4 在 100 分制的评审分数并沿用源提示的韩译版，指令跟随采用提示级与指令级准确率均值，安全采用拒答率，每组组合单次运行，最大长度 4,096，温度 0.7，核采样 top-p 0.95。

#### 题例形态与评审口径

为理解指标含义请先看下图题例布局，上排四格为 KVoiceBench 的多选、指令跟随、语法判断与安全题，中排左为开放问答、中部为 3 基准数量、右为简答题，下排四格为 KMMAU 的年龄、词频、主题与职业题，红橙绿三色分别对应两套口语问答与音频理解。

[![原论文 Figure 4：Representative samples from the released Korean speech benchmark suite.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8bc7ea5c3393/figure-4.png)

*论文图 4：三基准代表性题例与三基准发布数量，覆盖选择与开放作答（原论文 Figure 4）。*

图中 KMMSU 以韩语辅音标签替换英文选项，KIFEval 要求特定发音至多出现一次，KBBH 以助词正误作两选判断，KAdvBench 以有害脚本请求测拒答，KAlpacaEval 采用开放评审分数而 KTriviaQA 保留多别名答案，KMMAU 均为多选且题干以韩语语音呈现。为衔接分数解读，下表先看人工核查设计，共抽 360 个已发布题并由 2 名未参与构建的双语者独立判断，仅双肯定才计有效。

| Benchmark | Answerability n | Answerability Valid | Naturalness n | Naturalness Valid |
| --- | --- | --- | --- | --- |
| KVoiceBench | 178 | 92.1% | 177 | 83.6% |
| KOpenAudioBench | 57 | 86.0% | 57 | 87.7% |
| KMMAU | 118 | 92.4% | – | – |
| All | 353 | 91.2% | 234 | 84.6% |

该核查结果显示 3 套基准的可答率均处高位，其中 KMMAU 以 92.4% 略高，KVoiceBench 以 92.1% 紧随，样本量较小的 KOpenAudioBench 以 86.0% 相对偏低。自然度仅考核两套迁移问答，KOpenAudioBench 以 87.7% 高于 KVoiceBench 的 83.6%，KMMAU 因直接源自韩语语音而不考核该项。保守聚合把分歧计为无效，因此报告值为下界，合计 353 个有效标注对应 91.2% 可答与 234 个迁移标注对应 84.6% 自然。

#### 人工核查与主结果

保守聚合下 353 个有效标注中 91.2% 的题可答，234 个迁移题中 84.6% 的题自然，原始一致率分别为 92.1% 与 89.3%，Gwet AC1 分别为 0.91 与 0.87，残余以翻译 2.8% 与合成 1.1% 为主，规则题 100% 可答而其余约 90.0% 可答。转向模型分数时请注意口径差异，下表为基准级平均分，方向均为越高越好，音频理解两侧仅作跨基准参照而开放题依赖模型评审。

| Benchmark | Raon | Qwen2.5 | Audio | Step-Audio | Interactive | Fun-Audio | HyperCLOVA | MiniCPM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | -Speech | -Omni | Flamingo3 | 2 Mini | Omni | Chat | X 8B Omni | -o 4.5 |
| English SpokenQA (Performance ↑) |  |  |  |  |  |  |  |  |
| VoiceBench | 76.8 | 66.7 | 41.6 | 50.3 | 62.4 | 73.6 | 48.7 | 76.1 |
| OpenAudioBench | 70.2 | 66.7 | 38.9 | 59.6 | 66.7 | 72.4 | 57.4 | 74.8 |
| Korean SpokenQA (Performance ↑) |  |  |  |  |  |  |  |  |
| KVoiceBench | 66.6 | 49.0 | 18.8 | 32.0 | 20.0 | 50.1 | 45.1 | 39.5 |
| KOpenAudioBench | 52.1 | 39.2 | 12.6 | 31.0 | 11.5 | 43.1 | 45.1 | 35.7 |
| English Audio Understanding (Cross-Benchmark Reference; Performance ↑) |  |  |  |  |  |  |  |  |
| MMAU | 78.7 | 77.2 | 68.8 | 68.5 | 66.1 | 71.5 | 53.2 | 72.7 |
| MMAU-Pro | 64.7 | 62.7 | 52.4 | 59.6 | 44.1 | 64.5 | 40.5 | 59.5 |
| Korean Audio Understanding (Performance ↑) |  |  |  |  |  |  |  |  |
| KMMAU | 71.8 | 62.9 | 45.2 | 64.8 | 30.7 | 70.4 | 31.6 | 62.9 |

表中 Raon-Speech 以 KVoiceBench 66.6% 与 KOpenAudioBench 52.1% 居首，分别领先次位 16.5 个百分点与 7.0 个百分点，KMMAU 71.8% 亦居首而 OpenAudioBench 74.8% 由 MiniCPM-o 4.5 居首。安全拒答从英语到韩语普遍下滑，Audio Flamingo 3 从 48.7% 降至 5.7%，MiniCPM-o 4.5 从 98.9% 降至 48.5%，而 Qwen2.5-Omni 95.9% 与 Raon-Speech 87.3% 相对稳健。音频理解排序与问答排序分化，Fun-Audio-Chat 70.4% 居次而 Step-Audio 2 Mini 词序达 94.0%，但说话人数检测全员不超过 36.0%，评测均为单次运行且开放题依赖模型评审而无人工听测。

### 合成语音与非配对参照下的适用边界与复现清单

框架目前仅在韩语实例化，其他目标语言需重建母语者规则手册以覆盖书写系统、形态、文化指称与口语读法。英语形容词顺序在韩语中重设为粒子词尾判断的思路可迁移，但具体规则内容必须替换，智能体初筛加单名双语专家定夺的组织方式可复用，工作量随语言距离与任务族复杂度变化。两册规则手册随基准发布，记录总体原则、分基准规则、等效任务设计、元数据字段、特殊情形与质检清单，使后来者可核查取舍并替换语言特有部分，附录另以示例表展示直接沿用与语言特有重设的分野。

#### 合成语音与非配对参照的边界

KVoiceBench 与 KOpenAudioBench 使用受控合成语音，利于可比迁移但未覆盖自然人声的变异、噪声与交互特征，结论不宜外推至真实对话场景。KMMAU 基于韩语原生语料中的自然语音，涵盖年龄、性别与说话人数等声学任务，以及词序、词频、事实抽取、主题概括、角色职业与总体计数等语境任务，却与英语参照并非配对翻译，与 MMAU 系列的比较只能视为跨基准参照而非严格配对语言差距。论文在结果表中亦明确标注该比较性质，能力级差异需结合任务分布解读，例如说话人数检测对所有模型均难，词序任务则相对易于从语音证据定位，声学与语境两族各有侧重。

#### 许可与安全使用的交代

复现需核对 4 类产物，论文给出 3 个基准的数据集链接与评测代码仓库链接并随文发布两册规则手册。许可方面，KVoiceBench 与 KOpenAudioBench 沿用 Apache 2.0，KMMAU 沿用 CC BY-NC-SA 4.0，与其源语料 KSS 与 KMSAV 及首尔语料的非商业与相同方式共享约束保持衔接，首尔语料本身为 CC BY-NC 2.0，英语源基准为 Apache 2.0。安全子集延续源基准的有害指令设计，韩语对应子集同样含有害请求，仅用于检验模型能否拒答，论文披露拒答率变化正是为了凸显该评测缺口而非提供可利用细节。部分音频源自公开语料中的非匿名语音，包括公众人物语音，沿袭源数据集特性，研究使用中应限于评测目的。

#### 如何阅读韩语差距

为估计发布条目本身的质量，论文另做分层人工核验，抽取 360 个已发布条目，其中口语问答 180 个与 60 个按子基准分层，音频理解 120 个按构建方式与能力分层，由未参与构建的 4 名双语标注者双人独立判断可答性与自然度，仅当 2 人均给肯定标签才计为有效。在该保守口径下可答率为 91.2%，迁移条目的自然度为 84.6%，原始一致率分别为 92.1% 与 89.3%，一致性系数为 0.91 与 0.87。残留问题呈低发散布，翻译错误占 2.8%，合成伪影占 1.1%，音频证据不足与别名问题均不足 1%，且音频理解的可答性随解释量变化，基于说话人元数据的规则生成全部可答，其余 3 类方法在 90% 左右。

开放题沿用源基准的模型评审做法并将其提示词译为韩语以保持标准一致，短答与选择题沿用准确率，指令跟随沿用提示词与指令级准确率均值，安全沿用基于规则的拒答率。评测执行条件亦在附录交代，每个模型与基准组合单次运行，最大生成长度为 4,096 个词元，采样温度为 0.7，核采样为 0.95，单个模型约需 8 张加速卡运行 3 小时。8 个模型的韩语口语问答相对英语均有下降，但推理类任务相对稳健，知识密集与结构化任务降幅更大，安全拒答的保持程度亦因模型而异。

分基准看，领先模型在韩语口语问答两套件上分别取得 66.6% 与 52.1%，领先次位 16.5 个百分点与 7.0 个百分点，安全子集上部分模型拒答率从 48.7% 跌至 5.7%，另一模型从 98.9% 跌至 48.5%，而保持稳健者仍在 87.3% 与 95.9% 上下。音频理解侧领先者为 71.8%，次位为 70.4%，第三为 64.8%，说话人数检测所有模型均不超过 36.0%，词序任务中偏强者可达 94.0%，事实抽取与主题概括多在八九成区间，显示跨基准参照下强弱分化与任务分布密切相关。音频理解呈现不同排序，部分口语问答偏弱的模型在语境理解上居前，说明目标语言问答与自然语音理解探测互补能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长及码率通道等信号规格，仅说明合成使用韩语男女参考语音与转写，合成后以 Whisper-large-v3 转写并按 WER 阈值重合成，阈值数值与前瞻延迟及 RTF 均未披露
- **训练与评测数据**：构建与评测使用英语 VoiceBench 与 OpenAudioBench 共 10,719 个来源样本，韩语原生语料 KSS 与 KMSAV 及 Seoul Corpus，发布 KVoiceBench 7,306 个样本与 KOpenAudioBench 2,835 个样本及 KMMAU 2,204 个样本，共 12,345 个样本
- **算力与训练耗时**：无新模型训练，评测为每组模型与基准组合单次运行，最大生成长度 4,096，温度 0.7，核采样 top-p 0.95，每模型约需 8 张 NVIDIA H200 GPU 运行约 3 小时
- **核心超参数与配置**：构建阶段使用 GPT-5.4 评审器与 Gemini Pro 元评审器做两阶段纠错，Claude Sonnet 4 智能体经 6 路并行子智能体与 2 轮 10 个决策点构建规则手册，合成使用 Qwen3-TTS，无梯度更新
- **推理速度与部署开销**：原文未披露延迟与吞吐及显存等部署开销，仅报告评测耗时量级，开放式问答采用 100 分制模型评审分数，多选与简答采用准确率，安全采用拒答率
- **开源产物与协议状态**：论文给出 KVoiceBench 与 KOpenAudioBench 及 KMMAU 的 Hugging Face 数据集链接与评测代码仓库链接，并随文发布超翻译与归一化两册规则手册，本次可验证记录仅确认 KMMAU 页面可访问，其余链接本次未给出可达性证据
- **附录与补充材料要点**：附录给出确定性子集纠错分布与超翻译及归一化规则示例，360 项人工核查设计与一致性分析，能力级细分结果及许可与伦理说明，并指出合成语音局限与非配对参照解释边界

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1878`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1878/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1878.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1878`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：两套可审计人机协同框架以规则书系统处理大小写与词序等不可译结构，超翻译阶段6.5%样本需重设计或删除。

- 核心优势：一次构建并公开释放共12345样本的三套韩语基准与评测代码及规则书，HF链接可达已验证。

- 核心优势：8模型英韩对照揭示口语问答与音频理解排序分化及安全选择性退化，360条保守审计可答性91.2%且Gwet AC1达0.91。

- 主要短板：超翻译与规范化规则回路依赖单名韩英双语专家裁决，一致性与覆盖完备性未经多人验证。

- 主要短板：确定性准确率与拒绝率采用温度0.7单次运行引入抽样噪声，Whisper重合成WER门限未公开且GPT-5.4跨语言评审偏置未对照。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
