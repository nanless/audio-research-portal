---
title: "AthenaTTS-Bench: Evaluation Framework for Complex Linguistic Challenges in Modern Greek"
date: 2026-12-30
draft: false
tags: [文本到语音, 语音可懂度评估, 基准设计, 基准测试, 主观评测]
categories: [论文速递]
description: "AthenaTTS-Bench 用 140 条七场景希腊语句子和三种文本规范化条件评测 5,040 个合成片段，显示确定性规则已解决多数数字类错误、语码转换仍最难，而自动指标必须靠 30 位听众与留出集校准；代价是专有训练语料不可得、UTMOS 等跨语言预测器并不可靠，且音频大语言模型评审与 8B 规范化模型带来云服务和算力依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44674"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "AthenaTTS-Bench：现代希腊语文本现象如何暴露合成系统与评测短板"
paper_digest_original_title: "AthenaTTS-Bench: Evaluation Framework for Complex Linguistic Challenges in Modern Greek"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.44674v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44674v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44674v1.pdf"
paper_digest_version_manifest_sha256: "d72459c8b6561cc11cf0799714c41cc79354ae8cff56b618480d43cdd3a25dcd"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.intelligibility","label":"语音可懂度评估"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AthenaTTS-Bench 用 140 条七场景希腊语句子和三种文本规范化条件评测 5,040 个合成片段，显示确定性规则已解决多数数字类错误、语码转换仍最难，而自动指标必须靠 30 位听众与留出集校准；代价是专有训练语料不可得、UTMOS 等跨语言预测器并不可靠，且音频大语言模型评审与 8B 规范化模型带来云服务和算力依赖。"
paper_digest_reader_sections: [{"heading":"现代希腊语合成系统的短板为什么先暴露在文本前端","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分层测试集把七类语言现象与三种文本处理拆成配对因子","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一条波形怎样走完质量门、转写、自然度、说话人相似度与评审","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"八套系统的训练边界与零样本、微调、LoRA 对照","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"规则与上下文模型在不同场景上各有胜负，数字类收益并不靠同一个处理","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"人工听测校准自动指标，也暴露跨语言预测器和大模型相似度判断的盲点","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"可以确认的结论、未覆盖条件与复现门槛","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute for Language and Speech Processing, Athena R.C., Greece"],"name":"Georgios Syllas"},{"affiliations":["Institute for Language and Speech Processing, Athena R.C., Greece"],"name":"Kosmas Kritsis"},{"affiliations":["Institute for Language and Speech Processing, Athena R.C., Greece"],"name":"Georgios Paraskevopoulos"},{"affiliations":["Institute for Language and Speech Processing, Athena R.C., Greece"],"name":"Vassilis Katsouros"}]
paper_digest_abstract_sha256: "6605e6d63f6c7387bbd3863d6bddf9f0ff2f06fbdd49a483667a64d96a66c9fb"
paper_digest_sidecars: {"citation.bib":{"sha256":"97c24a759c9f88ebb88883f91bd32efbb81e707f270200a5d7ca43cce8d29531","url":"/audio-research-portal/client/papers/2026-12-30/2612-44674/citation.bib"},"citation.json":{"sha256":"630f92a42a221766b948fd5d74bfe002d76ad910f17052fd70f7d356f4e166a5","url":"/audio-research-portal/client/papers/2026-12-30/2612-44674/citation.json"},"citation.ris":{"sha256":"24134281a8db2fd9046472dc4dae1d8b70707921036998e4212bb3155104a7f4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44674/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1403128b73f0eeda25a93256bb301378820cecddb58ef1f40d689761179c20f4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44674/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "acbb973ef30ba1f799ffc3b286ba6383f6dfba7baa6f0c9d505de32ac3c8a85c"
paper_digest_api_reader_plan_sha256: "be5c0bb4155b5bbed53a99568269c9dc567069c6f441ed722935ac6e9113dbb5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "769961581826c2d211d508841ff97288f5169131081ff8ce38e4aa449e20279d"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c77c15ab22f7c4d66adb8ad4100cea79f7f06116fe928296e57d319a900738af"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d83ec07c486d087cb37ea3d83128749fcf535adf2facae9b7b968ecc341b2c5e"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "24887f6921fbfbce0da0dcc3cf0b9227471ac779d53a7b728d36fa1703a2a2bb"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 AthenaTTS-Bench：现代希腊语文本现象如何暴露合成系统与评测短板

> 英文题目：*[AthenaTTS-Bench: Evaluation Framework for Complex Linguistic Challenges in Modern Greek](https://arxiv.org/abs/2612.44674v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音可懂度评估](/audio-research-portal/papers/?concept=task.intelligibility)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.2/10 | 技术严谨 7.1/10 | 实验充分 7.3/10 | 清晰度 5.7/10 | 影响力 6.4/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 7.0/10
>
> 发表/录用标记：SLT 2026


## 👥 作者与机构

- Georgios Syllas：Institute for Language and Speech Processing, Athena R.C., Greece
- Kosmas Kritsis：Institute for Language and Speech Processing, Athena R.C., Greece
- Georgios Paraskevopoulos：Institute for Language and Speech Processing, Athena R.C., Greece
- Vassilis Katsouros：Institute for Language and Speech Processing, Athena R.C., Greece

## 📌 核心摘要

**问题与瓶颈：** 现代希腊语约有 13.5 百万使用者且是欧盟官方语言，但论文指出其缺少公开 TTS 基准、听测协议和希腊语质量预测器。现有系统几乎只用已经口播化的希腊语转写训练，训练文本中没有数字、字形缩略语，也几乎没有拉丁字母或英语词；推理时直接输入原始数字、日期、缩略语或希腊语—英语代码转换就会进入分布外条件。只报告总体平均意见分又难以定位前端规范化、形态变化和代码转换造成的局部失效。

**核心思路与方法架构：** AthenaTTS-Bench 从维基百科选取 140 条句子，分为 7 个场景、每场景 20 句，覆盖常规文本、形态、缩略语、数字与日期、标点、缩写和希腊语—英语代码转换。同一句分别经过 `raw`、确定性规则 `regex` 和自托管 8B 希腊语模型 `llm` 三种规范化条件，再由 12 个基准系统声音合成，共得到 5,040 个片段。评价时先将参考文本和自动语音识别（ASR）假设按同一规则口播化，再计算词错误率（word error rate, WER）与字符错误率（character error rate, CER；缩略语逐字拼读与全称展开保持不同结果），并联使用 UTMOS（一种 MOS 预测器）、ECAPA-TDNN（一种说话人嵌入模型）的说话人余弦相似度和参考感知音频大语言模型裁判。另有 80 条留出文本生成 560 个合成片段及配对的自然录音，用于 30 人听测和指标效度核验。

**主结果与代价：** 7 个场景的汇总 WER 均值从 `raw` 的 0.273 降到 `regex` 与 `llm` 各 0.173，但收益高度依赖现象。数字与日期场景由 0.349 降至 `regex` 的 0.087，而 `llm` 为 0.145；代码转换最困难，从 `raw` 的 0.473、`regex` 的 0.450 仅降到 `llm` 的 0.359。常规文本的 `llm` 条件由 0.090 升至 0.104，形态场景由 0.104 升至 0.141，说明上下文模型并非处处有益。系统训练预算并不统一：VITS 在全部训练语料上以 22.05 kHz 从头训练 300 轮，MMS-TTS 在 38.9 小时男声与 37.8 小时女声新闻语料上各微调 50 轮、采样率 16 kHz；Chatterbox 的关键消融显示仅对 T3 主干做 LoRA（低秩适配）优于全量微调。Parler-TTS 虽自然度较强，但 WER 约为 0.21-0.25，体现流畅与准确性的权衡。主基准中 `cb_base_M` 的 WER 0.103 最低、裁判总体分 3.995 最高，`cb_lora_F` 的 UTMOS 4.197 与说话人相似度 0.872 最高；`vits_M` 的 WER 0.315 最高。人工听测中自然录音的自然度与可懂度分别为 4.21、4.94，合成语音汇总为 3.58、4.57；在留出集 10 个条件上，UTMOS 与人工自然度的 Spearman 相关为 -0.20，显示该英文训练代理不能直接当作希腊语听感真值。

**适用边界与深读导览：** WER 通过离线 WhisperX 转录测得，会继承希腊语 ASR 误差；UTMOS 主要在英文评分上训练，ECAPA 与参考感知音频大语言模型裁判均作为现成评分组件使用，其中裁判是带自身偏好的云端代理；原文未报告 RTF（实时率）、显存或单片段推理时延。人工效度只在 80 句留出语料与 10 个合成条件上计算，代码转换等困难场景没有听者评分，因此相关结果应视为小样本验证。阅读时应重点检查场景×规范化条件交互是否支持三类处方，并对照 WER、UTMOS、ECAPA 和音频裁判各自与人工自然度、可懂度及说话人相似度的对应关系。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/athena-ilsp/athena-tts-bench> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 现代希腊语合成系统的短板为什么先暴露在文本前端

现代希腊语约有 13,500,000 名使用者，是欧盟官方语言；据原文，公开的文本到语音合成（TTS）基准与希腊语 MOS 语料目前仍属空白，常用多语种零样本系统缺少希腊语条目，希腊语主要经由大规模多语种模型触达。实际部署前，开发者需要回答该选哪套系统、系统会在哪些输入上失效。既有希腊语资源集中在语音识别与自然语言处理，合成评测的发展相对滞后。

评测方法的稀缺与资源稀缺同样关键。Blizzard Challenge 一类语料级人工听测奠定了 MOS 评价方式；原文强调 MOS 受听众池、说明文字和协议细节影响，单一总体 MOS 还会掩盖局部失败。本文保留人工 MOS 作为感知参照，同时转向多维度诊断，并借用 CheckList 式行为测试，把“系统平均听起来如何” 进一步拆成“哪类文本现象会使它读错、停顿失当或音色不稳”。

希腊语的具体难点包括数词随性别变化、日期和货币展开、首字母缩略词究竟逐字念还是按词念、标点停顿、缩写，以及希腊语—英语语码转换。规则前端确定且离线，处理依靠上下文的歧义时能力有限；神经序列到序列规范化器覆盖面更广，却可能出现难以恢复的臆造错误。更关键的前提是，本文系统的训练转写几乎全部为已经口语音译的希腊正字法，数字与字形缩略词在转写中转化为希腊词，拉丁字母与英语词也近乎绝迹；因此测试时的原始文本属于分布外输入，语码转换场景在训练中缺席。

这组前提把四个研究问题连在一起：哪些希腊语文本现象最伤合成；文本预处理是否改善可懂度；何时确定性规则已经足够、何时需要上下文感知的大语言模型；不同模型族是否以不同方式失败。回答这些问题需要同时观察多个指标，因为原始文本与规范化文本之间既有真正的朗读改善，也可能只是把表面数字改成了更容易被识别系统匹配的词形。

### 分层测试集把七类语言现象与三种文本处理拆成配对因子

相对于传统语料级 MOS 评测，AthenaTTS-Bench 的增量在于把输入文本按语言现象分层，并把文本规范化作为独立变量，评测对象仍是现有合成系统。评测输入是一条带来源链接、词数统计和现象标记的希腊语句子；输出既包括各系统在 3 种规范化条件下的波形，也包括词错误率（WER）、字符错误率（CER）、UTMOS、说话人相似度、音频大语言模型评审分数，以及留出集上的人工评分。词形变化、标点、缩略词等标签由持续集成脚本校验，减少人工筛句带来的随意性。

#### 评测框架的五个环节

第一环是七场景文本：普通叙述、词形变化、首字母缩略词、数字与日期、标点、缩写、语码转换，每场景 20 句，共 140 句；每句不超过 25 个词元，约 10 s，并记录来源链接、词数和现象标记。第二环是 3 种文本条件：原始文本、确定性规则、上下文大语言模型。第三环是系统合成：八个模型级系统、12 个基准系统声音在每句上各生成一次，得到 140×3×12=5,040 个片段；多说话人 VITS 按单个系统声音计数，但片段在男女说话人间拆分并按说话人分别报告。第四环是质量门与 4 路自动评分。第五环是 80 句留出自然语音集上的人工听测，用来校准自动指标。

规则规范化器覆盖随性别变化的基数词与序数词、日期、时间、百分比、货币、小数与分数、电话号码，还含约 50 个首字母缩略词和约 30 个缩写条目；覆盖列表止于上述项，格变化与依赖上下文的缩略词消歧在覆盖范围之外。其规则由前沿大语言模型依据希腊语规范化说明起草，经单元测试后冻结，评测时确定且离线。大语言模型条件使用自托管的 8B 希腊语适配模型，配详细系统提示词并以贪心解码；输出保护会检查空响应、拒答和长度异常，失败时回退原文并逐句审计。

#### 为什么要把参考与假设一起改写

转写评分前，参考文本与自动语音识别得到的假设都会先做同一套口头化：数字、日期、时间、百分比、货币和词典缩写展开为希腊语词，折叠重音并统一词尾 sigma。这样比较的是系统实际念出的内容，使 WER/CER 聚焦实际读音差异，减少表面书写形式对错误率的主导。与此同时，原文明确区分首字母缩略词与它的全称：逐字念出一串字母与念出完整名称代表不同的语音结果，该词仍按实际读音判断。整套设计保留句子层面的配对性，使同一句在 3 种条件下的差异可直接比较。

### 一条波形怎样走完质量门、转写、自然度、说话人相似度与评审

原文对声学模型的帧长、帧移、通道数、码本大小、声学特征维度与生成码元数均留白，下面以“1 s、16 kHz 单声道波形” 作纯教学示例，共 16,000 个采样点；该例独立于论文报告的具体片段，仅用于说明路径。实际系统输出采样率分别为 MMS-TTS 的 16 kHz、VITS 的 22.05 kHz、Chatterbox 的 24 kHz 和 Parler-TTS 的 44.1 kHz。采样点进入评分前先通过质量门，检查文件是否存在、时长边界、各系统采样率一致性、接近静音和削波；时长边界的具体数值在原文中留白。

#### 波形进入 4 条分支

在转写分支，波形送入 WhisperX large-v3，语言设为希腊语，关闭时间对齐，得到自动语音识别（ASR）转写。参考句和假设都按上一节所述口头化，再在词与字符层对齐，输出 WER 和 CER 两个标量。这里的“关闭” 指 WhisperX 的时间戳对齐，评分阶段仍进行词序列比较；内部梅尔帧数与编码器维度在原文中留白。转写轨道依赖 ASR 的希腊语能力，因此它是可懂度的代理证据，用于逼近“听懂了什么”。

在自然度分支，波形直接送入 UTMOS，输出一个 1–5 的预测分数；该轨道独立于转写，因而与 WER 轨道具有不同的失败模式。在说话人分支，波形经 ECAPA-TDNN 变为说话人嵌入向量，再与按性别指定的目标声音参考 WAV 的嵌入向量计算余弦相似度。嵌入维度在原文中留白，可以确定输出为向量形式。这个分数衡量相对的目标声音保留程度，与说话人分离和身份认证属于不同任务。

在评审分支，参考感知的云端音频大语言模型把片段评为 1–5 分，同时给出总体质量、自然度和可懂度，使用 temperature 0、严格 JSON 和先列缺陷的提示方式。送入模型的音频特征、参考文本或参考音频拼接方式在原文中留白。它是 4 路信号中唯一的云端组件，与人类听众的角色相区别。

#### 指标并列而非融合

4 条分支各自输出，评分流程采用并列指标；总分融合、检索与候选重排三项目前从评分流程中省去，后续在系统或条件层面比较相关性和排序。因此，“自动分数高” 可以指转写错误少、预测自然、音色接近或评审模型偏好，四者含义各异。对 16 kHz 教学片段，可确定的终点是：16,000 个采样点进入质量门，分别得到一份希腊语转写及两个错误率标量、一个 UTMOS 标量、一个与参考嵌入比较的余弦标量，以及一个含评审字段的 JSON；中间帧率与向量维度在原文中留白。

### 八套系统的训练边界与零样本、微调、LoRA 对照

训练语料由公共与专有两部分组成。Common Voice 希腊语清理子集含 14,312 句多说话人语音，约 17 h，带说话人标识；CSS10 含 1,843 句单说话人音频书，约 4 h。另有三套专有单说话人数据：男性新闻 12,220 段、38.9 h，女性新闻 10,120 段、37.8 h，以及 2,570 段、3.5 h 的男声集合，均在 44.1 kHz 下提供并有人工校核转写。输入会重采样到各模型目标采样率，并做轻度静音裁剪与质量筛选；训练前还从 2 位新闻说话人处保留一小批不相交录音作验证，且这些录音没有进入任何训练或微调集合。

VITS 从零训练 300 轮，使用全部语料，在 22.05 kHz 输出，并渲染 1 男 1 女两个新闻声音。MMS-TTS 从希腊语检查点微调成两个单说话人声音，各训练 50 轮，男性使用 38.9 h、女性使用 37.8 h，输出 16 kHz。Chatterbox 有两种形态：基座保持零样本，只用 1 女 1 男参考片段；LoRA 版只适配 T3 主干，在两个约 40 h 单说话人新闻语料上训练 3 轮，原文说明全量微调效果更差，输出 24 kHz。Parler-TTS 从多语种 Mini v2 检查点训练两个多说话人希腊语系统各 200 轮，输出 44.1 kHz。

Parler 的两套系统看到相同音频，差别在于声音与录音条件的描述方式：det 使用确定性的逗号分隔属性串，llm 使用自然语言句子，再各自渲染男女声音。另有 par_greek_male 作为独立开发的外部比较点，先在 CSS10、Common Voice 和 3.5 h 男声数据上训练，再在 3.5 h 男声数据上微调；其完整配方见先前工作。这个安排为“描述条件” 提供受控对照；det 与 llm 的差异对应整套描述风格，单个属性词的效应需要另行拆分。

生成方向上，Parler-TTS 是自回归离散音频码元生成器，从转写与声音描述逐步生成码元；原文的机制描述止于自回归生成，采样步数、分块窗口和码本大小属于留白参数。VITS 与 MMS 属于带流的端到端变分自编码器族，Chatterbox 以零样本或 T3 主干 LoRA 使用。推理均为整句离线合成，延迟、RTF 或首段可听时间在原文中留白。训练和微调共用单块 A100 级 GPU 节点，优化器、学习率、批大小、总参数量及各模块冻结细节除上述 LoRA 范围外均在原文中留白；推理时的大语言模型规范化保持所有 TTS 参数固定。

### 规则与上下文模型在不同场景上各有胜负，数字类收益并不靠同一个处理

自动评测的公平性来自同一套 140 句、3 种条件和 12 个基准系统声音，共 5,040 个片段；句子固定且跨条件配对，专有训练语料留在基准集之外，所有系统在训练阶段均沿用原有规范化。原文按系统×场景×规范化方法报告单元均值，7 个场景各 20 句，因此每场景的综合值再在 7 个场景间取均值，采用的是场景层面的宏平均；按样本合并则先累加全部词错误数，再除以总参考词数。上述汇总结果对应宏平均口径，与词数加权 WER 相区分。

#### 场景难度与规范化收益

按 3 种条件综合后的场景 WER，普通叙述为 0.094、词形变化为 0.120，原文把二者归为接近解决（WER ≤ 0.12）；首字母缩略词、数字与日期、标点、缩写分别落在 0.192、0.194、0.199、0.219 的中间带；语码转换为 0.428，约为最高中间场景的 2 倍，是单独一类。这个排序显示通用叙述测试集与实际部署高频出错的文本入口之间存在覆盖缺口。

7 个场景平均后，原始、规则和大语言模型 3 种条件的 WER 分别为 0.273、0.173、0.173，两个规范化器的汇总收益几乎相同，但来源不同。数字与日期从原始的 0.349 降到规则的 0.087，而大语言模型为 0.145，反而差于规则；标点也从 0.238 降到 0.158（规则）和 0.201（大语言模型）。首字母缩略词为 0.276、0.162、0.138，缩写为 0.377、0.152、0.127，规则已拿到多数收益，大语言模型再补若干点。语码转换则是 0.473、0.450、0.359，只有上下文模型明显更好，却仍是所有场景中最难的一项。

于是原文按最便宜的有效处理给出分类：普通叙述和词形变化归入无需规范化的类别；数字与日期、标点采用规则；首字母缩略词和缩写采用规则，大语言模型可再改善；语码转换需要上下文，规则带来的改善有限。判断同时参照 WER 与评审模型分数。在 1–5 分制下，数字与日期的评审模型平均分在原始、规则、大语言模型 3 种条件下依次为 2.65、3.92、4.02；大语言模型的 WER 数值高于规则，但平均分仍略高。原文据此指出更自然的措辞可能被词错误率惩罚，说明前端策略需结合错误率与评审分数综合决定。

#### 模型族的差异与失败项

在 AthenaTTS-Bench 的合成条件中，cb_base_M 的 WER 为 0.103 且评审模型总分（1–5 分制）为 3.995，cb_lora_F 的 UTMOS（1–5 分制）为 4.197、说话人相似度为 0.872。独立微调的 par_greek_male 在 UTMOS 2.696、说话人相似度 0.446、评审总分 2.990 上都是较弱项，vits_M 的 WER 为 0.315，是表中最差的一档。Parler 系统整体自然度较强，但 WER 约为 0.21–0.25，显示流畅度与准确度之间的交换；MMS 微调较平，相应可懂度收益有限。

同一多说话人系统内，每个男女声对照中女性声音的 UTMOS（1–5 分）均高于男性，差距最大的是 par_det 的 3.850 对 3.130，同时女性声音的 WER 数值往往略高。评审模型分数上，12 个基准系统声音的 66 个两两比较中有 53 个在 Holm 校正后达到 \(p < 0.05\)，其余 13 个为局部并列，其中 10 个连接 Chatterbox、Parler 的较强声音，3 个连接 VITS 与 MMS 微调；总体质量差异清晰，邻近系统之间保留局部并列。在 1–5 分制下，评审模型给出的可懂度均分 4.23 高于自然度均分 3.59，这是模型评审内部的维度差异，人工听测结论另见下一节。

### 人工听测校准自动指标，也暴露跨语言预测器和大模型相似度判断的盲点

人工研究由 30 位希腊语母语听众完成，覆盖自然录音和 10 个合成条件：Chatterbox 4 个声音、Parler 4 个声音、VITS 的男女声音各一。MMS 2 个单说话人微调和 par_greek_male 被省略，以控制单次会话长度。A 部分评价自然度与可懂度，初筛移除 30 个片段后有 450 个单片段刺激，其中 370 个合成、80 个自然；原文写明每位听众评 31 条主片段和 1 条重复片段，同时在另一处报告 Part A 共采集 930 次单片段评价（重复试次 30 次）；原论文这两项计数并不一致（按 31+1 应为 960 次），此处按原文并列保留，不据此换算每人题数，每次分别给自然度与可懂度打分，两项独立记录。B 部分单独评价说话人相似度，每位听众评 7 个主配对和 1 个已知答案锚点，共 210 个主配对评价与 30 个锚点评价，合计 240 次。

#### 听众如何给分

在 1–5 分制下，自然录音的自然度均分 4.21、可懂度均分 4.94 居前；全部合成条件汇总后的可懂度为 4.57，已接近天花板，自然度则为 3.58，二者明显分离。合成条件中 par_det_M 与 cb_lora_M 的自然度分别为 4.05 和 4.01，vits_F 最低、为 2.85；说话人相似度方面整体上 Parler 条件更高，Chatterbox 与 VITS 条件更低。下面把这 11 个条件在 3 个维度上的分布并列呈现，右侧附听众组成。

![原论文 Figure 1：Human MOS distributions by condition: naturalness, intelligibility, and speaker similarity (SMOS)…](/audio-research-portal/images/papers/2612.44674/figure-1-9fd8c48e853d6cca.png)

*论文图 1：按条件分组的人类自然度、可懂度与说话人相似度评分分布，以及 30 位听众的人群构成（原论文 Figure 1）。*

自然度子图里，自然录音参照的点在约 4.21 处，合成条件的自然度从 vits_F 的约 2.85 一直分布到 par_det_M、cb_lora_M 的约 4.0 附近，“是否像自然语音” 在各条件间仍有明显区分。可懂度子图的多数点挤在 4 到 5 分之间，vits_M 约 3.94 已属下限，这与汇总可懂度 4.57 的天花板效应一致；这一分布只对应可懂度维度，自然度维度仍保留前述明显区分。说话人相似度子图中自然录音为已知答案、接近 5.00，Parler 条件下移较少，Chatterbox 与 VITS 条件下移更明显。右侧人群面板说明这些判断来自 20–40 岁 18 人、>40 岁 12 人，女性 16 人、男性 14 人，自评 AI 熟悉度为 3/5、4/5、5/5 的分别 4、8、18 人；听众规模与年龄构成限制了结论外推。

统计上，A 部分先把每位听众在同一条件下剔除重复记录后的评分取均值，再对 30 个听众级条件均值做双侧 Wilcoxon 符号秩检验，并在每个维度内对所有条件对做 Holm 校正。自然度有 24/55 对显著，可懂度有 17/55 对显著，自然度更能区分系统；Holm 校正后，自然录音与两个自然度最高的合成条件之间的显著差异计数为零。重复片段上，自然度的平均绝对差为 0.53，可懂度为 0.30；B 部分已知答案锚点的 SMOS 达到 5.00，说明说话人配对任务存在天花板。早先的质量筛选还因硬截断等移除了 30 个片段，其中 14 个来自 par_llm_F，这本身是该条件的鲁棒性负面信号。

#### 自动分数与听众判断的相关

留出集上的效度核对在 10 个可听测条件上，将每个自动指标逐项与人工维度对齐，求 Spearman 相关系数；系统层的收敛效度另在下文报告。下表给出结果，表中横线格对应原文留白的配对，其余数据格逐项对应原文给出的估计。

| Automatic metric | human nat. | human intel. | human SMOS |
| --- | --- | --- | --- |
| WER (↓) | −0.77 | −0.48 | — |
| UTMOS (↑) | −0.20 | 0.28 | — |
| ECAPA spk-sim (↑) | — | — | 0.30 |
| judge MOS (↑) | 0.44 | 0.32 | 0.50 |

读这张相关表，WER 与人工自然度的相关达到 −0.77、与人工可懂度为 −0.48。留出文本较容易，人工可懂度被压在 3.9–4.9，错误率离差更能反映系统整体自然度，因此 −0.48 反映的是系统整体质量联动与可懂度天花板压缩的叠加，可懂度测量在该区间内敏感度较低。UTMOS 与人工自然度为 −0.20、与可懂度为 0.28，方向不一致且幅度有限，原文据此只保留它作相对比较；这与其主要用英语评分训练有关。ECAPA 说话人相似度与人工 SMOS 的秩相关为 0.30，原文另报 Pearson 相关为 0.51，说明它只是相对声音保留信号。评审模型分数与自然度、可懂度、SMOS 分别为 0.44、0.32、0.50，是唯一一个与自然度和可懂度都呈正相关的非错误率信号，但其强度低于 WER，人工评分仍是参照标准。

系统级收敛效度也支持这种分工：在 12 个系统上，评审模型总分与 UTMOS 的相关系数为 0.70（\(p\) 约 0.01），与 WER 为 −0.83、秩相关 −0.88；评审的可懂度维度与 WER 的秩相关为 −0.95，自然度维度与 UTMOS 为 0.70。另一方面，探索性的音频大语言模型 SMOS 在 B 部分 112 个实际配对上饱和到接近顶部，按人类试验次数加权均值为 4.83，人工为 3.81，10 个条件中有 7 个不低于 4.9；即便秩相关有 0.50，原文据此将该结果保留在探索性分析中，效度证据仍以表中已验证指标为准。

留出集本身比现象分层基准容易。560 个留出片段上的片段级平均 WER 为 0.147、评审总分为 3.97，系统排序与基准集保持稳定，显示难度差异主要来自文本内容。自然录音作为控制时，WER 为 0.053、CER 为 0.017，均低于每个合成系统；说话人相似度 1.000 来自对自身参考的上界检查，应归为自身上界，并与跨系统比较区分。质量门还把多数自然录音标为可能存在满幅削波，因为它们正是人工研究使用的文件，仍按原样保留并评分，这构成对留出集结论的一项限制。

### 可以确认的结论、未覆盖条件与复现门槛

就本文证据而言，最稳妥的结论是 3 条：现代希腊语合成的主要局部风险集中在数字、日期、标点、缩略词、缩写和语码转换，而不是普通叙述；文本规范化能显著降低 WER，且多数收益由成本较低的规则拿到；不同模型族确实以不同方式失败，Chatterbox 在多数综合指标上强，Parler 常更自然但错误率较高，MMS 的微调收益有限。语码转换即使使用上下文模型仍有 0.359 的 WER，不能被描述为已经解决。自动评分只能作为三角验证，不能替代人工。

这些结论受若干前提约束。文本全部来自 Wikipedia 语域，因此只评估表达是否合理，不评估情绪表达；WER 继承 WhisperX 的希腊语识别错误；UTMOS 主要用英语评分训练，不能直接按绝对分数跨语种比较；音频大语言模型是云端模型，可能带有自身偏好。人工研究只有 30 位听众，十个合成条件，且使用较容易的留出文本，目的在验证指标行为，不是重新建立现象难度排序。原文未报告多数均值的方差或置信区间，故系统间小差距不宜作强解释；MMS 与 par_greek_male 没有进入人工听测，held 自动结果对这些项也大量未报告，不能用未列值推断为零。

工程选择的代价清楚可见。普通叙述与词形变化上运行 8B 规范化模型没有收益，原文称这种计算“浪费”；数字与日期、标点用规则更便宜且 WER 更低；只有语码转换显示出较强的上下文需求。音频大语言模型评审虽然比 UTMOS 更贴合人工，但需要云服务，也不是完全离线评测；若部署环境要求离线，4 路信号中的这一路无法直接照搬。原文没有给出流式、实时系数、首段可听时间或分块缓存策略，因此这套结果不能证明在线低延迟场景同样有效。

复现时必须区分三件事。第一，论文称基准、评测代码、提示词和逐片段输出公开，对应代码仓库当前可访问，文档含安装说明但覆盖范围有限；第二，三套专有训练语料不能发布，原文也未说明各 TTS 模型权重是否随本工作提供；第三，因此“代码可访问” 不等于所有系统、全部训练数据和听测刺激都能一键重建。基准本身可以在没有专有训练语料的情况下评测新系统，这是该工作的主要可复用价值；完整重训 VITS 或 Parler，以及复现全部声音条件，则受语料与权重可得性限制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成采样率分别为：MMS-TTS 16 kHz、VITS 22.05 kHz、Chatterbox 24 kHz、Parler-TTS 44.1 kHz；基准句不超过 25 个词元，约 10 s。自动转写使用 WhisperX large-v3，language=el、alignment off；说话人相似度使用 ECAPA-TDNN。帧长与帧移、码本大小、码率、前瞻窗口、RTF 和 TTFA 原文未披露。
- **训练与评测数据**：公开语料为 Common Voice 希腊语清理子集 14,312 句、约 17 h（含说话人标识），以及 CSS10 希腊语 1,843 句、约 4 h。专有语料三套：男性新闻 12,220 段、38.9 h；女性新闻 10,120 段、37.8 h；一套 3.5 h、2,570 段的男声数据，均为 44.1 kHz 且有人工校核转写。评测集是 140 条 Wikipedia 句子，七个场景各 20 句；另留出 80 句、560 个片段用于人工校准。
- **算力与训练耗时**：训练与微调使用单块 A100 级 GPU 节点；WhisperX、UTMOS 和 ECAPA-TDNN 三路自动评分在单个 GPU 节点离线运行；音频大语言模型评审走云端服务。致谢说明项目获得 EuroHPC LEONARDO 超算访问。原文未报告总 GPU 小时或训练耗时。
- **核心超参数与配置**：VITS 从零训练 300 轮；MMS-TTS 两个单说话人微调各 50 轮；Chatterbox 使用零样本基座，并在 T3 主干上做 3 轮 LoRA 适配，原文称全量微调更差；Parler-TTS Mini v2 两个系统各训练 200 轮；正则规范化覆盖约 50 个首字母缩略词和约 30 个缩写条目；LLM 规范化使用自托管的 8B 希腊语适配模型和贪心解码；音频大语言模型评审 temperature 为 0。优化器、学习率、批大小、码本与声学维度未披露。
- **推理速度与部署开销**：原文未披露 RTF、TTFA、逐句延迟、吞吐、显存占用或 TTS 模型参数量。执行方式是整句离线合成，再做 WhisperX、UTMOS、ECAPA-TDNN 三路离线评分，最后由云端音频大语言模型评审；LLM 规范化另需自托管 8B 模型。
- **开源产物与协议状态**：论文称公开基准、评测代码、提示词和逐片段输出；对应代码仓库当前可访问，文档提供安装说明但覆盖范围有限。三套专有训练语料不发布，原文也未说明各 TTS 模型权重是否随本工作提供，因此代码可访问不等于整套系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.44674v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：建立了 7 类现象×3 种规范化条件×12 系统声音的配对主基准，并公开可追溯的 140 句文本与逐片段输出。

- 核心优势：表 1 完整保留各场景三条件 WER，显示汇总从 0.273 降至 0.173，同时暴露形态退化与代码转换仍困难，诊断力扎实。

- 核心优势：以 30 人听测校验 WER、UTMOS、ECAPA 和音频裁判，并如实报告 UTMOS 负相关等有限效度负结果。

- 主要短板：主基准每场景仅 20 句且未报告条件均值的不确定区间或效应量，人工效度仅覆盖较容易留出集的 10 个条件，困难现象缺少听测。

- 主要短板：正文称留出集包含男女 MMS 微调却与表 II 的 n/a 标记冲突，且预筛选移除 30 个片段中 14 个来自 par_llm_F，报告口径与条件平衡说明不足。

- 主要短板：三套专有训练语料和多项训练超参数未公开，外部无法完整重建全部受测 TTS 系统。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
