---
title: "Assessing the capabilities of modern LLMs for Guarani: From tokenization to language understanding, reasoning, and speech recognition"
date: 2026-12-24
draft: false
tags: [语音识别, 评测协议, 模型比较, 低资源, 基准测试]
categories: [论文速递]
description: "论文以四项独立评测考察现代模型对瓜拉尼语的分词、翻译、数学推理和语音识别，发现多语言系统可在若干任务领先、专用适配却可能以牺牲跨语言能力换取目标语言有效性，而小样本、合成数据和异构模型配置限制了因果归因。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39523"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "瓜拉尼语语言技术评测：从分词到语音识别"
paper_digest_original_title: "Assessing the capabilities of modern LLMs for Guarani: From tokenization to language understanding, reasoning, and speech recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39523v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39523v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39523v1.pdf"
paper_digest_version_manifest_sha256: "515cf881b1cc86da631c29dc0fb2fb8c00dcfa0b879beacb6167d51fed8d6539"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "论文以四项独立评测考察现代模型对瓜拉尼语的分词、翻译、数学推理和语音识别，发现多语言系统可在若干任务领先、专用适配却可能以牺牲跨语言能力换取目标语言有效性，而小样本、合成数据和异构模型配置限制了因果归因。"
paper_digest_reader_sections: [{"heading":"低资源语言能力不能由通用模型规模直接推出","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四项评测的输入、处理路径与输出分母","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分母、聚合层级与指标方向决定如何读分数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分词效率差异与语言专门适配并不重合","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"有效性、回译保真与语言专门化出现分离","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数学准确率随语言、数据集与提示共同变化","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"语音识别由大规模多语言系统领先但仍受时长与词界制约","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"未控制因素、适用范围与复现边界","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jorge Saldivar"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Marvin Aguero"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Luca Cernuzzi"}]
paper_digest_abstract_sha256: "5fe1733f697921b605ceedc3b5faf697babccfcebed4b33c819110f552bb7d69"
paper_digest_sidecars: {"citation.bib":{"sha256":"821ae8d12a90fef619e13bef59fd3a4286b6640cb011187eb4deb521e55bd66e","url":"/audio-research-portal/client/papers/2026-12-24/2612-39523/citation.bib"},"citation.json":{"sha256":"01184893d588636c37097b8ca5b4587fee1fa07f381a4e21edbab7aa87e0d7ce","url":"/audio-research-portal/client/papers/2026-12-24/2612-39523/citation.json"},"citation.ris":{"sha256":"7dd1df79f8889b9dc9af9169e7272744ee1a9185a853feeeb94861dbc2da287e","url":"/audio-research-portal/client/papers/2026-12-24/2612-39523/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"12be7ac9ee3ff5d8491786d1790af316d34e8ae2e1852a1dfde1c1655ffc177b","url":"/audio-research-portal/client/papers/2026-12-24/2612-39523/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bad2b00dde58e11277e9a8c1019c7fe73c78fa5df5bbb8b08bb17b9d7240578a"
paper_digest_api_reader_plan_sha256: "1dca2946c955fd8ee338544ebb27828e66b95a05501f11776b45a1fcc56a857a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ed56545060fa9397714f5ec8c6ae16543dbeeb32b40f398dfcbad0c66494c0a7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c958a1dc29d4a6a0d1cd156f6a2e5d2df864d707fdbd1d73da6a6875fe98c01"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c942a4c5e1bd91426e66ed9894e03efcbe6e2a0542025d24bcaf2d090dd5fa2f"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "512af49f1313112066065576e03f1892617b957a922eba4c2df0a5cea619199a"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 瓜拉尼语语言技术评测：从分词到语音识别

> 英文题目：*[Assessing the capabilities of modern LLMs for Guarani: From tokenization to language understanding, reasoning, and speech recognition](https://arxiv.org/abs/2612.39523v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 5.8/10 | 技术严谨 6.3/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 5.6/10 | 开源 6.0/10 | 可复现 7.8/10 | 工程/实践 5.4/10


## 👥 作者与机构

- Jorge Saldivar：机构信息未能从 arXiv PDF 文本可靠映射
- Marvin Aguero：机构信息未能从 arXiv PDF 文本可靠映射
- Luca Cernuzzi：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 本文面向巴拉圭的 Guarani 文本与语音，以及它与西班牙语长期接触形成的 Jopara 混合用法。现有自然语言处理（NLP）资源与评测多集中于高资源语言，Guarani 的黏着式构词会使子词切分过度碎片化，语言混合又让“中间文本是否像 Guarani”和“原意是否保住”成为两个不同问题；因此，多语言覆盖、较大词表或西班牙语上的强表现都不能直接外推为 Guarani 能力。

**核心思路与方法架构：** 论文不训练或更新模型，也没有检索或融合模块，而是对既有系统做四组相互独立的推理评测：用子词分词器（tokenizer，把文本切成模型处理的单元）对 13,371 篇文档、7,543,822 个参考单位计算 fertility（每个参考词需要的子词数，越低越省）和 continued-word rate（参考词被拆成多片的比例）；用 14 个大语言模型（LLM）对 1,250 句合成西班牙语做西班牙语→Guarani→西班牙语（es→gn→es）的往返翻译（RTT），用 GPT-5.4 判定中间文本是否为有效 Guarani，并抽 200 条人工复核；让 5 个模型回答 40 道 Guarani 与西班牙语配对数学题，覆盖 7 种提示，共 2,800 次请求；在 1,979 条经版本过滤的 Guarani 录音上比较 5 个自动语音识别（ASR）系统。以语音采样为例，统一格式为 16 kHz、单声道、16-bit 有符号 PCM（脉冲编码调制），1 秒对应 16,000 个采样点，固定模型由音频直接输出转写，再与人工参考计算 WER（词错率，越低越好 ↓）、CER（字符错率，越低越好 ↓）和整句精确匹配，不存在训练损失或参数更新。

**关键实验与核心代价：** 分词上，Guarani BERT Tiny 的 fertility 为 1.559、continued-word rate 为 29.6%，在前者上低于 Phi-4 的 2.348，Aya-101 的 continued-word rate 为 58.6%。翻译上，同一 1,250 句往返评测中，GPT-4o-mini 的 BLEU（n-gram 重叠的翻译相似度，越高越好 ↑）为 8.28，高于 Gemma 2 9B SimPO-Jopara 的 0.13，显示有效 Guarani 与回译保真并不总是一致。数学上，Gemini 3.5 Flash 在西班牙语为 96.4%、Guarani 为 90.7%，即 Guarani 低于西班牙语 5.7 个百分点；其余 4 个模型的西班牙语为 83.6%–90.7%，Guarani 为 18.6%–41.6%，后者均低于前者。ASR 上，在 Common Voice Guarani 的 1,979 条录音上，Omnilingual ASR 的 WER 为 0.379，低于最强可比基线 Wav2vec2-XLSR Guarani 的 WER 0.647；其 CER 为 0.077，低于 Wav2vec2-XLSR Guarani 的 CER 0.158。整句精确匹配为 632/1,979（31.9%），原文称这一比例是第二名 Wav2vec2-XLSR Guarani 的 10% 的三倍以上。代价是即使 Omnilingual ASR 也只在约三分之一录音上全对，且约 60% 的录音没有任何系统全对。核心限制还包括自动有效性判定与人工复核的一致率原文报告为 70%，但原文同时列出的 TP=40、TN=97、FP=60、FN=3 四格与这一比例存在字面算术出入，原文未解释；专用模型的提示语言和若干后处理也不统一。

**适用边界与深读导览：** 这些结果只适用于论文列出的模型版本、合成的西班牙语源句、40 题数学集与 Common Voice 脚本语音，不能推广到自发对话、不同语言变体或不同 Jopara 混合度，也不能把模型差异单独归因于“多语言”或“Guarani 专门化”；论文也没有测量推理时延、吞吐或应用程序接口（API）成本。深读时应重点核查回译保真与 Guarani 有效性为何分离、自动判定与提示语言及后处理的混杂、WER 与 CER 对黏着语词边界的不同反应，以及小样本配对比较的区间和分项表，而不把四组结果拼成统一排行榜。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/guaran-ia/base-llm> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

- 代码相关资源：<https://github.com/guaran-ia/math-experiment> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 代码相关资源：<https://github.com/guaran-ia/audio-transcription> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/guaran-ia/audio-transcription> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/guaran-ia/audio-transcription> — 链接可访问（HTTP 200）

- 第三方资源：<https://www.sympy.org/en/index.html> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/meta-llama/llama-models/blob/main/models/llama3/MODEL_CARD.md> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 低资源语言能力不能由通用模型规模直接推出

瓜拉尼语有超过 6,000,000 名使用者，是美洲使用人数第二多的原住民语言，也是巴拉圭与西班牙语并列的官方语言；该语言在语料、词表和评测基准中的资源仍明显有限。其粘着形态与复杂构词会增加计算表示难度，长期与西班牙语接触形成的 Jopara、Jehe'a 等混合用法，要求系统既识别瓜拉尼语，也在西班牙语混用场景保持流畅和准确。

多语言支持列表中的模型仍需逐项检验瓜拉尼语能力，高资源语言成绩也只能作为参照。论文因此把能力拆为 4 条互补的观察线：分词决定文本被切成多少子词并影响上下文容量与计算；生成与翻译同时检查中间译文是否形成有效瓜拉尼语、经回译后原意是否保留；数学题在相同数学内容的配对表述下比较语言引起的准确率差；自动语音识别（ASR）把口语音频转成文字，并检查词级和字级错误。

四项评测各自采用不同模型集合、数据和指标，论文将其作为互补证据分别解释。这样安排使跨任务因果判断保持谨慎，同时用多口径揭示不同瓶颈：分词效率受词表组成与算法影响，往返翻译分数受回译阶段和语言混合影响，数学错误可能来自读题困难，词错误率（WER）也会受瓜拉尼语词边界差异影响。后文围绕这些对象、分母和适用范围说明结果。

### 四项评测的输入、处理路径与输出分母

论文沿用已有检查点和接口，分别执行分词统计、往返生成、数学问答和语音转写推理。四个模型集各有来源，下文说明每种输入如何变成可评分输出，属于相互独立的流程。

#### 分词与往返翻译

分词研究取 FineWeb2 瓜拉尼语（gug）拉丁字母分区的训练、测试及筛选后的移除分区，共 13,371 篇文档、813 个域名，其中 10,551 篇来自训练、88 篇来自测试、2,732 篇为移除分区中恢复的文档；筛选条件包括瓜拉尼语维基页面，或语言识别分数至少 0.90 且域名属于巴拉圭（.py）或含 guarani 一词。文档日期覆盖 2013 年 5 月至 2024 年 4 月，语料纯度依赖自动识别，含混合语言和网页噪声。全部文本用 spaCy 空白多语言分词器切成 7,543,822 个含标点的参考词元，再让 13 个分词器在启用快速分词器字符偏移映射的模式下输出词元，统计时排除各自特殊词元；不确定性用按 813 个域名重采样的域簇自助法估计 2,000 次，随机种子为 42。

翻译研究使用 Azure OpenAI GPT-4.1 合成的 1,250 句西班牙语，25 个主题各 50 句，句长 15–32 个词。对每条句子，同一模型先做西班牙语到瓜拉尼语，再把中间译文做瓜拉尼语到西班牙语；这是两次顺序条件生成，和检索或候选融合属于不同流程。自动有效性评审用 GPT-5.4 对中间句只回答是或否；保真度则比较原西班牙语句与回译西班牙语句的 SacreBLEU 和 chrF++，二者越高表示文本越相似。

14 个模型中多数收到英文提示，只有 Gemma 2 9B SimPO-Jopara 收到西班牙语提示；本地模型用 BFloat16，单次最多生成 50 个新词元，其余采样参数沿用各模型默认值，Gemma 4 系列还保留输出到第一个句号前的文本。人工复核随机抽取 200 条自动判定，原文列出真阳性 40、真阴性 97、假阳性 60、假阴性 3。按四个数合计为 137/200，即 68.5%；原文同时报告 70%，两处数值并列呈现。

#### 数学配对题与提示条件

数学研究使用巴拉圭教育与科学部材料整理、语言专家准备的 40 道题，每题有瓜拉尼语版、西班牙语版和参考答案，模型每次接收单一语言版本，配对版本和参考答案保留在评测侧。三个学段子集如下。

| Dataset | Educational level | Num. Problems |
| --- | --- | --- |
| Elementary | Elementary education | 10 |
| K3 elementary | K-12 education third grade | 20 |
| Junior High School | High school second year | 10 |

三个子集合计 40 道题，分别有 10、20、10 道；这一小样本规模使后文差值保持探索性描述，总体统计结论需更大样本。

5 个模型在 7 种提示条件下处理两种语言，形成 2,800 次计划请求；提示包括最小请求、标准解题、跨语言中转、语义解释、双语词汇表、两个同语言示例以及题型提示，并统一要求返回含推理、步骤和最终答案的 JSON。请求温度为 0，最多输出 2,048 个词元，top_p 使用默认值；回答先尝试直接解析 JSON，失败时才从代码围栏或外围文字恢复单个 JSON 对象，答案只取自显式的最终答案字段。最终数值与参考答案绝对差不超过 \(10^{-4}\) 算正确，列表逐项比较，符号表达式用 SymPy 比较数学等价；最终答案缺失或无法恢复的响应记为错误。提供方请求失败另行报告并从准确率分母排除；成功接口响应均进入分母，答案错误或解析失败都按错误计。

#### 语音数据与五套系统

语音实验从 Common Voice 瓜拉尼语次级语音 23.0 版出发，原发布含 25,395 段录音、约 33 小时、近 300 名说话者且性别大致均衡；为降低训练污染，先移除 22.0 版中已出现且被报为 Wav2vec2-XLSR 瓜拉尼语与 Omnilingual ASR 训练源的录音，再删除空或损坏文件，最终保留 1,979 段、约 2.64 小时，平均 4.80 s。所有音频由 MP3 转为未压缩 WAV，统一为单声道、16 kHz、16 bit 有符号 PCM。这里只说明录音来源；Common Voice 为脚本朗读，说话人分离标注属于缺失项；后文提到的重叠说话指多人同时发声的声学干扰。

五套系统走各自推理接口：Omnilingual ASR 使用 omniASR_LLM_1B 模型标识并显式指定瓜拉尼语代码 grn_Latn，批大小为 1；Wav2vec2-XLSR 瓜拉尼语按最高概率词元做贪心联结时序分类（CTC）解码；LAMA-UT 先用 1,000,000,000 参数的 XLS-R 编码器做宽度 100 的 CTC 波束搜索生成罗马化转写，再由 GPT-4o-mini 在温度 0 下改成瓜拉尼语；GPT-4o Transcribe 通过接口调用，语言与提示采用接口默认设置；Gemma-3n 同时接收音频和英文转写指令，最多生成 512 个新词元，并取第一对反引号内文本。其余参数沿用模型或库默认值，具体取值在原文中缺失。

作为长度换算示例，1 s 片段在 16 kHz 下含 16,000 个采样点；各系统帧长、帧移、声学特征维度、编码器输出帧数和码本信息在原文中缺失，内部张量形状需按具体实现另行核对。各系统只返回转写文本，文本统一转小写并去掉句号和逗号，其他标点、空白、重音符号与语言特定正字法保持原样，随后对完整参考与预测集合计算分数；空转写记录表示该音频在接口处理阶段没有得到文本。

### 分母、聚合层级与指标方向决定如何读分数

#### 分词与生成的聚合口径

分词的两个指标从不同层级聚合。子词产出比是把所有文档生成的词元总数除以 spaCy 参考词元总数，属于按语料合并的比值；续词率先在每篇文档内统计一个参考词被多于 1 个非空词元跨度覆盖的比例，再对文档等权平均，即按文档的宏平均，因此文档长短会改变两种口径的相对权重。报告的是每个分词器各自的边际 95% 域簇自助区间；两两差异的区间需另行计算，显著性判断需专门检验。

翻译中，有效性比例衡量中间瓜拉尼语句被自动评审判为有效的比例；SacreBLEU 与 chrF++ 衡量原西班牙语和回译西班牙语的重合，中间句语法、自然度或意义需要直接评估。往返流程的 2 个方向都是条件生成，与训练中的前向/反向传播和反向采样属于不同过程。较高的回译相似度可能受保留或复述中间语言影响，需要与有效性并列解释。人工复核覆盖 200 条，自动判定承担全部样本评分，结论依赖评审器和提示设定。

#### 数学与语音的分母

数学准确率的分母是提供方成功返回的接口响应；提供方失败被排除，成功返回但答案错误、格式不可解析或最终答案缺失的响应都按错误计。配对语言差只在同一题两种语言都有可评响应时计算，和两个独立比例的直接差可能有差异；95% Wilson 区间和配对差均为小样本描述，同一道题在 7 个提示下的重复回答按重复评测处理，独立性有限。

WER 与字错误率（CER）分别以参考词数和参考字符数为分母，统计替换、删除、插入之和；数值越低越好，WER 可以超过 1.0 是因为插入和错误总数可能超过参考词数。原文先在每条录音上计算，再对完整集合的参考与预测文本合并计算总体值，报告中的总体数值来自完整集合合并，和逐条录音分数的简单平均有差别。完全匹配率以 1,979 段录音为分母，越高越好。CER 对空格边界不如 WER 敏感，二者合看可区分字词识别与词边界切分，语义后果需要额外指标。

### 分词效率差异与语言专门适配并不重合

13 个分词器的子词产出比从 1.559 到 2.348，续词率从 29.6% 到 58.6%，说明同一语料上的词元膨胀和词内切分差异很大。瓜拉尼语专用的 Guarani BERT Tiny 两项都最低：产出比 1.559（95% 区间 1.500–1.617），续词率 29.6%（27.6–32.0）；其后是 MADLAD-400 的 1.754 和 43.6%，以及 MaLA-500 的 1.814 和 43.0%。该分词器同时具有 30,000 个词表条目；训练语料、分词算法和词表分配一并变化，优势来源需保留为多因素解释。

另一端，Phi-4 的产出比最高，为 2.348（2.139–2.524），比 Guarani BERT Tiny 多约 51% 的词元；Aya-101 的续词率最高，为 58.6%（55.5–60.8）。其他两个瓜拉尼语导向分词器 Gemma 2 Jopara 与 Guarani BERT Base 的产出比分别为 2.077、2.149，均高于 MADLAD-400 和 MaLA-500；Guarani BERT Base 的续词率 51.4% 也高于这两个多语言分词器。可见，关联模型的瓜拉尼语适配与分词器紧凑程度需要分别考察；适配模型的分词器也可能沿用原有方案。

相同观察也在成对模型中出现：Gemma 3 1B 与 Gemma 3 4B 的逐文档测量完全相同，Llama 3.1 8B 与 EMMA-500 也相同；这表示在本语料上的观测切分一致，仓库是否共享同一分词器设计仍需核查。上述数字刻画词元切分效率；更改分词器后的语言模型训练和下游任务属于后续实验，产出比与生成、翻译或数学成绩的关系需要另行检验。语料由自动识别为瓜拉尼语，含混合语言和网页噪声，解释时需计入这一语料特征。

### 有效性、回译保真与语言专门化出现分离

#### 有效性的排序

第一层评测只看模型产出的中间瓜拉尼语句是否被自动评审判为有效，不把回译保真度混入同一分数。下图列出 14 个模型在全部评测句上的有效性比例，并按该比例从高到低排列。

![原论文 Figure 1：Proportion of valid Guarani translations generated by the 14 evaluated language models.](/audio-research-portal/images/papers/2612.39523/figure-1-1bd11d05c5393d8c.png)

*论文图 1：十四个模型生成有效瓜拉尼语译文的比例，按比例降序排列并突出最高者（原论文 Figure 1）。*

最高的是做过瓜拉尼语与 Jopara 追加适配的 Gemma 2 9B SimPO-Jopara，为 78.1%；Gemma 4 26B-A4B 为 43.5%，GPT-4o-mini 为 30.5%，Grok 4 Fast 为 13.2%，Gemma 2 9B SimPO 为 12.6%。Nemotron Mini 4B、Qwen3 4B、Mistral 7B v0.3 分别为 0.0%、0.1%、1.1%，原文据此把这三者排除出后续比较与翻译保真表；这一处理限于本研究的有效性门槛。

#### 保真度与有效性的分离

通过有效性筛选的 11 个模型继续比较往返翻译保真度。下表以原始西班牙语句和回译西班牙语句为对象，chrF++ 与 SacreBLEU 都是越高越好；未进入后续分析的三个低有效性模型不在表内。

| Model | chrF++ | SacreBLEU |
| --- | --- | --- |
| GPT-4o-mini | 33.50 | 8.28 |
| Gemma 2 9B SimPO | 28.57 | 7.89 |
| Gemma 4 26B-A4B | 25.64 | 4.42 |
| Llama 3.1 8B | 21.58 | 4.52 |
| Grok 4 Fast | 19.69 | 2.00 |
| Gemma 3 12B | 17.85 | 1.31 |
| Gemma 3 4B | 17.66 | 3.29 |
| Gemma 4 E4B | 17.18 | 3.32 |
| Mistral NeMo 8B | 10.78 | 0.77 |
| Apertus 8B | 7.68 | 0.38 |
| Gemma 2 9B SimPO-Jopara | 4.99 | 0.13 |

表中 GPT-4o-mini 两项最高，chrF++ 为 33.50，SacreBLEU 为 8.28；开放权重模型中 Gemma 2 9B SimPO 最高，chrF++ 为 28.57，Gemma 4 26B-A4B 为 25.64，Llama 3.1 8B 为 21.58。两列排序在局部有差异：Llama 3.1 8B 的 chrF++ 低于 Gemma 4 26B-A4B，但其 SacreBLEU 4.52 略高于后者的 4.42；总体趋势相近，名次需逐列阅读。

关键对照来自两个 Gemma 2 9B 版本：只做 SimPO 的版本有 12.6% 有效率和 28.57 chrF++，追加瓜拉尼语与 Jopara 适配的版本有效率达到 78.1%，chrF++ 却降至 4.99、SacreBLEU 仅 0.13。人工检查发现后者在回译阶段常直接复述中间瓜拉尼语；这提示专门化可能影响跨语言指令跟随与原有能力。微调步骤、提示语言和输出截断一并变化，原因解释需保留这些条件。Gemma 4 26B-A4B（总参数约 26,000,000,000、激活约 4,000,000,000 的稀疏混合专家模型）在这两项之间较均衡，单项上由其他模型领先。

解释这组结果还要保留 3 个条件。有效性指标来自自动判定，语法正确、自然度和语义准确需要另行评估；该适配模型用西班牙语提示，其余模型用英语提示；Gemma 4 系列按第一个句号前截取，其他模型采用各自停止规则；数据为合成的 1,250 句西班牙语，自然平行语料的适用性需另测。回译分数与有效性的分离是本文的稳健观察，具体名次需结合提示与后处理条件解释。

### 数学准确率随语言、数据集与提示共同变化

#### 准确率与聚合语言差

数学评测共计划 2,800 次请求，Mistral Large 3 在瓜拉尼语上有 1 次 HTTP 500 失败，其余请求均返回；若把该失败计为不正确，2,800 次中 1,849 次正确，为 66.0%，而准确率主分析只用 2,799 次成功响应。响应格式检查记录到未能恢复 JSON 的条目：Gemini 3.5 Flash、Llama 3.3 70B、Mistral Large 3 分别有 17、158、40 条，这些条目按错误计。下图先给出按模型和语言汇总、跨越全部数据集与 7 种提示的柱形对比；同一题被重复评测，柱高作为描述性汇总，重复响应作为重复评测处理。

![原论文 Figure 5：Accuracy by model and language, aggregated across datasets and prompt conditions.](/audio-research-portal/images/papers/2612.39523/figure-5-dc64b42766d536fe.png)

*论文图 5：五个模型在西班牙语与瓜拉尼语数学题上的总体准确率对比（原论文 Figure 5）。*

Gemini 3.5 Flash 两项都最高，西班牙语 96.4%、瓜拉尼语 90.7%，两款相差 5.7 个百分点；Mistral Large 3 为 90.0% 对 41.6%，相差 48.4 个百分点；Grok 4.1 Fast 为 90.7% 对 31.8%，GPT-4o mini 为 83.6% 对 31.8%，Llama 3.3 70B 为 85.4% 对 18.6%。Mistral Large 3（总计 675,000,000,000 参数、激活 41,000,000,000 参数的混合专家模型）与其他模型在参数量和架构上差异较大，这组差需要结合这些差异解释。

把 5 个模型与 7 种提示合并后，按三个学段子集汇总的结果如下；分母是成功接口响应，瓜拉尼语 K3 子集少 1 条正是那次提供方失败。

| Dataset | Spanish accuracy* | Guarani accuracy | Paired n | Spanish–Guarani (pp)† |
| --- | --- | --- | --- | --- |
| Elementary | 344/350 (98.3%) | 137/350 (39.1%) | 350 | +59.1 |
| K–3 elementary | 684/700 (97.7%) | 288/699‡ (41.2%) | 699 | +56.5 |
| Junior high school | 221/350 (63.1%) | 175/350 (50.0%) | 350 | +13.1 |

小学子集西班牙语 344/350（98.3%）对瓜拉尼语 137/350（39.1%），差 59.1 个百分点；K–3 小学子集西班牙语 684/700（97.7%）对瓜拉尼语 288/699（41.2%），配对差 56.5 个百分点；初中西班牙语 221/350（63.1%）对瓜拉尼语 175/350（50.0%），差 13.1 个百分点。初中瓜拉尼语准确率 50.0% 高于小学的 39.1%，这一现象更可能与题型和措辞有关：原文说明初中子集含圆方程等直接套公式题，而小学子集有多步文字题和不太自然的瓜拉尼语措辞，学段、题型和语言表述一起变化。

模型分层也显示同样交互：Gemini 3.5 Flash 在小学、K–3 小学、初中的配对差分别为 14.3、0.7、7.1 个百分点，后两个子集两种语言接近；其余模型在小学和 K–3 小学通常有更大差距，GPT-4o mini 在初中瓜拉尼语反而比西班牙语高 5.7 个百分点，是明确例外。配对差基于同一题两语言都可评的样本，和独立比例直接相减的含义有区别。

#### 提示条件带来的交互

7 种提示的效果随模型、语言和数据集变化，最优提示因组合而异。小学子集里，少样本与词汇表提示对瓜拉尼语较有帮助；K–3 小学子集中少样本提示在多数模型上最好；初中子集中差异更小且方向可变，例如 Gemini 3.5 Flash 的语义解释、GPT-4o mini 的跨语言中转、Mistral Large 3、Grok 4.1 Fast 和 Llama 3.3 70B 的少样本在若干组合中使瓜拉尼语高于西班牙语。这些属于提示条件下的组合现象；单一提示的因果作用需要单因素消融，通用方案也需跨设置验证。

样本规模使结论保持探索性：每个子集只有 10 或 20 道题，提示和模型交叉后每格通常只有 10 或 20 次观测；Wilson 区间与配对差用于描述差异，显著性检验需另行设计。最终答案正确性可揭示模型、语言、数据集与提示的联合差异；推理能力与瓜拉尼语理解各自的贡献需要额外任务分离。

### 语音识别由大规模多语言系统领先但仍受时长与词界制约

#### 总体误差与完全匹配

五套系统在同一 1,979 段处理后音频和人工参考转写比较；训练数据、模型大小、接口配置和适应策略各有差异，比较属于多因素观察。排除 Common Voice 22.0 重叠录音降低了已知污染，剩余录音的训练重叠情况仍未知；下表排序只对应这套评测条件，架构优劣需要受控实验。

下表给出总体 CER、WER、空转写数以及相对参考转写的完全匹配录音数和比例；CER、WER 越低越好，完全匹配越高越好。

| Model | CER | WER | Empty transcriptions* | Exact-match (rate) |
| --- | --- | --- | --- | --- |
| Omnilingual ASR | 0.077 | 0.379 | 0 | 632 (0.32) |
| Wav2vec2-XLSR Guarani | 0.158 | 0.647 | 0 | 203 (0.10) |
| GPT-4o Transcribe | 0.401 | 1.075 | 0 | 14 (0.007) |
| LAMA-UT | 0.528 | 1.202 | 19 | 8 (0.004) |
| Gemma-3n E4B-it | 0.510 | 1.140 | 317 | 1 (0.0005) |

Omnilingual ASR 的 CER 0.077、WER 0.379 均最低，空转写为 0，完全匹配 632 段（表中 0.32）；Wav2vec2-XLSR 瓜拉尼语的 CER 0.158、WER 0.647 位列第二，完全匹配 203 段（0.10）。GPT-4o Transcribe 为 0.401 与 1.075，LAMA-UT 为 0.528 与 1.202，Gemma-3n E4B-it 为 0.510 与 1.140；Gemma-3n E4B-it 的 CER（0.510）与 WER（1.140）均低于 LAMA-UT（0.528、1.202），两项排序一致；两项指标仍需并列报告。GPT-4o Transcribe 与 Gemma-3n 的 WER 都超过 1.0，说明替换、删除和插入合计超过了参考词数。

完全匹配上，632/1,979 为 31.9%，超过 Wav2vec2-XLSR 瓜拉尼语 203/1,979（约 10%）的 3 倍；Gemma-3n 只有 1 段，约 0.05%。五套系统共同正确转写的录音数为 0；2 段被 Omnilingual ASR、Wav2vec2-XLSR 瓜拉尼语、GPT-4o Transcribe 和 LAMA-UT 四套同时正确转写；约 60% 的录音在五套系统中没有完全正确结果。Gemma-3n 的原始输出在原文中缺失，因此 317 条空转写中可能包含采用其他格式的有效文本；LAMA-UT 有 19 条空转写。

#### 时长曲线与词内切分

为检查长录音是否更不稳，原文按录音时长分组绘制平均 CER。下图横轴为语音时长（秒），纵轴为平均 CER，5 条曲线按系统区分。

![原论文 Figure 6：Character Error Rate (CER) as a function of recording duration for the five evaluated ASR systems.](/audio-research-portal/images/papers/2612.39523/figure-6-af1abb554883f47a.png)

*论文图 6：五套语音识别系统的平均字错误率随录音时长变化的曲线（原论文 Figure 6）。*

Omnilingual ASR（蓝色实线圆点）在约 2–15 s 的可见采样点均低于其余 4 条，大多在 0.07–0.15 附近，约 14 s 处升至约 0.30，15 s 回到约 0.15。Wav2vec-XLSR（红色虚线方块）在约 2–8 s 多为 0.15–0.22，之后波动上升，约 14 s 为 0.61、15 s 达约 1.14，是图中末端最高点。Gemma-3n（紫色点划线菱形）波动较大，起点约 0.82，12 s 附近约 0.70，后段回落至约 0.38；LAMA-UT（橙色倒三角点划线）与 GPT-4o（绿色三角点线）多数在约 0.30–0.65 之间，整体高于 Omnilingual 和 Wav2vec-XLSR 的多数时段。

这些曲线只描述录音时长关联；时长与题型、说话者、录音质量、语言复杂度相互交织，数据以短句录音为主，结论限于这一时长分布。Omnilingual ASR 的相对平稳对应总体 CER 0.077；原文定性检查把剩余错误归于背景噪声、多人重叠说话和词边界。

其中词内切分错误可通过同一参考转写单位被模型拆成多个词来观察。下图列出 Omnilingual ASR 的四组示例及对应 WER、CER。

![原论文 Figure 7：Examples of word segmentation errors performed by Omniligual ASR.](/audio-research-portal/images/papers/2612.39523/figure-7-a10438303408eff8.png)

*论文图 7：四组词内切分错误示例及其词错误率、字错误率（原论文 Figure 7）。*

四行里模型输出都在一个参考转写单位内加入空格并拆成多个片段，粉红竖条标出的内部边界使词级对齐出现多个编辑单位，4 例 WER 都是 3.00；字符序列变化较小，CER 依次为 0.14、0.25、0.22、0.29。这说明瓜拉尼语粘着构词下，WER 会放大边界错误，CER 更接近字符重建情况；两者并列使用，语义正确性仍需额外指标。

Omnilingual ASR 在当时实现中支持最长 40 s，数据集处于该上限内；更长录音需要先切分。背景噪声、杂音以及多说话人同时发声造成漏转或错转，是其余错误的常见来源。

### 未控制因素、适用范围与复现边界

#### 条件差异与适用范围

四项结果来自不同模型集合、数据集和指标：分词是 13 个分词器，翻译是 14 个生成模型，数学是 5 个接口模型，语音是 5 套识别系统；跨能力相关性如“分词更省词元就翻译更好” 或“数学更强就语音更准” 需要另行验证。同一项内部，模型容量、训练语料、适应方式、接口和后处理也一起变化，专门化与多语言训练的比较限于具体条件，受控因果判断需要控制这些变量。

各研究边界也不同：分词只看切分效率，语料由自动识别并含混合语言；翻译依赖合成西班牙语、间接回译和自动有效性评审，提示语言与截断规则存在差异；数学是 40 道探索题，只评最终答案，语言理解与数学推理的贡献需要额外任务分离；语音使用脚本朗读的 Common Voice，时长分析受题型和录音条件影响，WER、CER 对语义损失的敏感度有限。覆盖范围集中在本文四项任务，Jopara 与 Jehe'a 的不同混合程度、不同方言、自然会话以及信息检索、问答、摘要、语音合成等能力仍待研究。

#### 可复现边界与选型含义

作者资源层面，翻译与模型适配、数学实验、音频转写三个代码仓库当前可访问，音频转写仓库同时列为模型与数据集资源；说明文档覆盖安装和推理的一部分，完整复现仍需按仓库内容核查。分词仓库仅在原文脚注出现，其当前可用性尚待确认；商业接口模型依赖服务端，本地复现受服务访问限制；推理硬件、RTF、延迟或显存信息在原文中缺失，部署成本需独立测量。

在证据能够支持的范围内，分词器应直接按目标语言语料评估，词表大小或模型支持瓜拉尼语的说法只作辅助信息；翻译模型要同时报告有效性与保真度，并保留提示和截断条件；数学应用需把语言理解评测和题型差异与总准确率并列；语音转写较现实的路径是把系统放进有人工监督和更正的语料建设流程，当前完全匹配水平适用于这一监督条件，无人监督使用需额外验证。上述选择针对本文观察到的瓶颈，对其他低资源语言的普适性需另行评估。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音识别输入统一为单声道、16 kHz、16 bit 有符号 PCM 的 WAV，由原始 MP3 转码而来；平均录音时长 4.80 s。分词、翻译和数学研究没有音频信号。原文未披露帧长、帧移、码率、前瞻窗口、RTF、TTFA 或显存。
- **训练与评测数据**：无模型训练阶段，论文只推理评测既有模型与接口，并比较已公开微调检查点。分词语料为 FineWeb2 瓜拉尼语（gug）拉丁字母分区 13,371 篇文档、813 个域名，含 10,551 篇训练、88 篇测试及 2,732 篇移除分区中筛选出的文档；翻译数据为 1,250 句合成西班牙语、25 个主题各 50 句；数学为 40 道瓜拉尼语与西班牙语配对题；语音为过滤后的 Common Voice 瓜拉尼语 23.0 版 1,979 段录音、约 2.64 小时。
- **算力与训练耗时**：无模型训练硬件报告。推理通过 Azure AI Services、Azure OpenAI、Gemini API、OpenAI API 以及本地 Hugging Face、PyTorch 接口执行；原文未披露 GPU、CPU 或 TPU 型号与数量，也未给出整批耗时、单条时延、吞吐或显存。
- **核心超参数与配置**：分词用 spaCy 空白多语言分词器作参考，并启用快速分词器的字符偏移映射；域簇自助法 2,000 次、随机种子 42。翻译本地模型使用 BFloat16，单次最多生成 50 个新词元，采样参数随模型默认值；数学请求温度为 0、最多输出 2,048 个词元，未显式设置 top_p，采用 7 种提示条件；语音中 LAMA-UT 使用波束宽度 100，Gemma-3n 最多生成 512 个新词元，其余未设置项沿用模型或库默认值，原文未给出具体值。
- **推理速度与部署开销**：原文未披露 RTF、TTFA、延迟、吞吐或显存开销。可确认的规模信息包括 Wav2vec2-XLSR 瓜拉尼语模型为 300,000,000 参数、LAMA-UT 语音编码器为 1,000,000,000 参数、Omnilingual ASR 使用 1,000,000,000 参数语音编码器与 1,000,000,000 参数文本解码器；部分商业模型未披露参数量。
- **开源产物与协议状态**：作者代码仓库当前可访问，分别覆盖翻译与模型适配、数学实验、音频转写；音频转写仓库同时列为模型与数据集资源。说明文档只部分覆盖安装、推理或部分能力，不能保证整套实验可一键运行。原文脚注给出分词仓库链接，其公开状态未能确认；部分商业模型只能经接口调用，原文未列出独立演示页面。
- **附录与补充材料要点**：所给材料含附录 A，按模型、提示条件、语言和三个数学数据集列出正确数、比例、95% Wilson 区间及配对西班牙语—瓜拉尼语差值；作者注明每套仅 10 或 20 题，结果只作描述和探索。所给材料未见其他附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.39523v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：分词研究在同一 13,371 篇文档和 7,543,822 个参考单位上比较 13 个分词器，并按 813 个域整群自助抽样报告边际区间，统计口径明确。

- 核心优势：在经 22.0 版过滤的 1,979 条 Common Voice Guarani 录音上，Omnilingual ASR 的 CER 0.077、WER 0.379 和 632 条整句匹配优于 Wav2vec2-XLSR Guarani 的 0.158、0.647 和 203 条。

- 核心优势：数学研究采用 40 题×2 语言×7 提示×5 模型的完全交叉设计，保留数据集和提示层反例，并给出 Wilson 区间与配对差且限定为探索性解释。

- 主要短板：翻译人工复核混淆矩阵合计 137/200=68.5%，与正文所报 70% 不一致，且 60 个假阳性表明自动有效性判定会明显误接受文本。

- 主要短板：翻译提示语言与 Gemma 4 截断规则不统一，低有效模型又先被排除出 RTT 对照，无法将差异单独归因于多语言训练或专门化。

- 主要短板：数学仅有 40 道唯一题且重复跨提示请求，翻译使用合成语料，ASR 使用脚本语音，且没有推理时延、吞吐或 API 费用实测，外部验证与部署证据有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
