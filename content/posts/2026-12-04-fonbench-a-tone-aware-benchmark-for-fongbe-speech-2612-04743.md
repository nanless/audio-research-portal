---
title: "FonBench: A Tone-Aware Benchmark for Fongbe Speech Recognition"
date: 2026-12-04
draft: false
tags: [语音识别, 基准设计, 基准测试, 低资源]
categories: [论文速递]
description: "FonBench 针对丰贝语缺少可比评测的问题，用 6,382 句私密测试与带声调和去声调双评分比较 87 个配置，发现最佳系统达到 13.59% WER 而未用域内数据者止于 54.10%，代价是单一采集协议与语言和领域效应混杂且无人工听测佐证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04743"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "声调决定成败：FonBench 如何比较丰贝语识别系统"
paper_digest_original_title: "FonBench: A Tone-Aware Benchmark for Fongbe Speech Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04743v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04743v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04743v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.low-resource","label":"低资源"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "FonBench 针对丰贝语缺少可比评测的问题，用 6,382 句私密测试与带声调和去声调双评分比较 87 个配置，发现最佳系统达到 13.59% WER 而未用域内数据者止于 54.10%，代价是单一采集协议与语言和领域效应混杂且无人工听测佐证。"
paper_digest_reader_sections: [{"heading":"丰贝语识别为何需要防泄漏的声调感知比较","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FonBench 如何组织提交与私密测试流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"带声调与去声调双评分如何估计声调恢复率","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"40 分差距与数据主导的总体排名","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"声调恢复、语言模型融合与系统投票的增益来源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单一私密测试与估计近似带来的复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fréjus A. A. Laleye"},{"affiliations":["Agency for Information Systems and Digital Affairs (ASIN), Benin"],"name":"Izzoudine M. L. Yahaya"},{"affiliations":["Agency for Information Systems and Digital Affairs (ASIN), Benin"],"name":"Gaëlle P. Gangbe"},{"affiliations":["Agency for Information Systems and Digital Affairs (ASIN), Benin"],"name":"Imane A. Adeoti"},{"affiliations":["IamYourClounon, Benin"],"name":"Fabroni B. Yoclounon"},{"affiliations":["Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin"],"name":"Jean-Eudes D. Awanvoeke"},{"affiliations":["Ministry of Digital Transformation and Innovation, Benin"],"name":"Kevin Degila"},{"affiliations":["Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin"],"name":"Ferdinand Sodokin"},{"affiliations":["Agency for Information Systems and Digital Affairs (ASIN), Benin"],"name":"Anziz A. Adehan"},{"affiliations":["Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin"],"name":"Mathieu Soglonou"},{"affiliations":["Agency for Information Systems and Digital Affairs (ASIN), Benin"],"name":"Marc-André Loko"},{"affiliations":["Ministry of Digital Transformation and Innovation, Benin"],"name":"Mahuna Akplogan"}]
paper_digest_abstract_sha256: "dcc1b6d412701d8887b4828d509ca549b84b57f28dfc903ea0ac49e48be8dc84"
paper_digest_sidecars: {"citation.bib":{"sha256":"0c6f5269d6d2b41dfb22cf2b77a9d2687534dc47038f8b61dc54505b214fd552","url":"/audio-research-portal/client/papers/2026-12-04/2612-04743/citation.bib"},"citation.json":{"sha256":"558f031209b5e178ec828e88d5806b8f1be4d289972652d59f31674e1859463b","url":"/audio-research-portal/client/papers/2026-12-04/2612-04743/citation.json"},"citation.ris":{"sha256":"22345ef4ca9d12f88e8a4c3c5956e57b7a4ba7795394de076fab720ab21f10bd","url":"/audio-research-portal/client/papers/2026-12-04/2612-04743/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"31d6e011bd97aecfb9dbe4df546cdad3c8b18eb0bea08d16a4ccbd1b0368a110","url":"/audio-research-portal/client/papers/2026-12-04/2612-04743/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f3f1645930fd9cee83202cc7345663e026d00738f4e845b8bb215c391218fc4e"
paper_digest_api_reader_plan_sha256: "fd11bbe45db7348fa28a79ec6eef0883124a770173c73a3d4bca0da6832aafe2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b60d233551277d046782d22b4fd4b4c028db55ee4eb00b97b8961083fb6b50c3"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "3bacc7be764668b18b4262085285b6865cec68e0a005308fb5c7fa603da09d26"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c13bc33689915c86f9122c9c77844cd8301b8e1cfbc129fd6713c90111340671"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "08c8c14dff20b3a7aa9ed8147af251777fc52d8ebe6fa060089670435c8deff6"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 声调决定成败：FonBench 如何比较丰贝语识别系统

> 英文题目：*[FonBench: A Tone-Aware Benchmark for Fongbe Speech Recognition](https://arxiv.org/abs/2612.04743v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.3/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Fréjus A. A. Laleye：机构信息未能在本次解析中与作者逐人可靠绑定
- Izzoudine M. L. Yahaya：Agency for Information Systems and Digital Affairs (ASIN), Benin
- Gaëlle P. Gangbe：Agency for Information Systems and Digital Affairs (ASIN), Benin
- Imane A. Adeoti：Agency for Information Systems and Digital Affairs (ASIN), Benin
- Fabroni B. Yoclounon：IamYourClounon, Benin
- Jean-Eudes D. Awanvoeke：Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin
- Kevin Degila：Ministry of Digital Transformation and Innovation, Benin
- Ferdinand Sodokin：Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin
- Anziz A. Adehan：Agency for Information Systems and Digital Affairs (ASIN), Benin
- Mathieu Soglonou：Regional Digital Lab, Institute for Inclusive Digital Africa (IIDiA), Benin
- Marc-André Loko：Agency for Information Systems and Digital Affairs (ASIN), Benin
- Mahuna Akplogan：Ministry of Digital Transformation and Innovation, Benin

## 📌 核心摘要

**问题与瓶颈：** FonBench 面向 Fongbe (Fon) 语音识别，输入为看图口述的 Fon 语音，输出为元音带声调变音符号的正字法文本，基字母 ɖ、ɛ、ɔ 与声调共同决定词义。现有路线依赖覆盖上千语言的自监督编码器加社区微调检查点，模型库每月新增 Fon 适配版本，却没有共享比较方式。根本困难有三重，公共 Fon 语料自 2016 年起流通使公开测试集易受污染，普通词错误率 (WER, 越低越好 ↓) 把音段听错与声调听错混为一词之错，而各语料声调标注量不一使跨库 WER 不可比。英文排行榜的数据集、指标与文本归一化不能直接搬运到有声调、非 Latin-1 字母的 Fon。

**核心思路与方法架构：** 与最接近的英文开放排行榜相比，FonBench 保留版本锁定与统一评分，增量在于私有不相交测试集、双轨声调感知协议与防泄漏评测链路。单条样本沿链路流动时，提交的 Hugging Face 仓库按版本锁定并路由至 Transformers、SpeechBrain 或 Omnilingual ASR 工具包解码，trust_remote_code 设为 False，仅音节单元模型使用受审解码包。同一 JML 参考评分器先做统一归一化，再分别计算带声调的 WER 与字错误率 (CER, 越低越好 ↓) 以及去声调的 WERnt 与 CERnt，去声调经 Unicode 分解去除组合变音符号而保留基字母。测试集为 JML Fon v2.1 的 6,382 条语音，共 13.97 小时，来自 60 位说话人的非朗读口述，与训练集在片段、说话人与句子三者不相交。排行榜共收录 87 个配置，来自 69 个仓库，覆盖 9 个架构族、CTC 与编码器解码器解码及 ROVER 词投票组合，分块错误计数求和与单遍结果一致且不存储私有转写。

**关键实验与核心代价：** 在 JML Fon v2.1 私有测试集上，最佳 5 系统 ROVER 组合的 WER 为 13.59%，未使用 JML 语料训练的最佳配置的 WER 为 54.10%，前者低于后者约 40 个百分点。同一 JML 训练流程下 4 个 0.6B 至 1B 参数编码器不论 CTC 还是编码器解码器，WER 集中在 16.30% 至 17.01%，相差 0.71 个百分点，而同一骨干有无 JML 训练相差 38 至 65 个百分点。Omnilingual ASR 无 Fon 微调的 20 个配置中规模与 WER 秩相关为 ρ = -0.05，p = 0.82，300M 与 7B 模型基本持平。声调恢复估计显示 JML 训练系统约恢复 88% 至 91% 声调，通用多语言模型为 45% 至 70%，18 个可评估社区模型中 14 个基本声调盲，声调 4 元语法与 ROVER 在摘要层面各带来 1 至 2 个百分点增益。本工作未做人工主观听测，仅报告 WER 与 CER 两类客观错误率。主要代价是顶端 ROVER 需运行 3 至 5 个系统，而 Whisper 系在 JML 训练下仍达 90.68%，3 个微调版本超过 100%，插入词多于参考词数。

**适用边界与深读导览：** 结论成立于单一采集协议的域内测试，40 个百分点差距混合语言与领域效应，论文明确声明在单测试集上无法分离两者，说话人不相交按标识符核验而非声纹，声调恢复仅为 WERnt 不高于 65% 时的聚合近似。未覆盖朗读、会话与长语音的域偏移，未报告置信区间、分说话人分解与推理速度，匿名提交与评分代码共享但私有转写不公开。深读可对照下方方法概述查双评分与防泄漏实现，对照实验结果查受控比较、声调分组与语言模型融合表。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/spaces/JaimeMaLangue/FonBench> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 丰贝语识别为何需要防泄漏的声调感知比较

丰贝语是主要在贝宁使用的格贝语分支，词汇声调由元音上的变音符号书写，字母 ɖ、ɛ、ɔ 为独立基础字母。对于刚进入语音领域的研究生，关键是先分清任务形态，输入是看图口述而非朗读的自然语流，输出是带声调符号的正字法文本，评测必须同时回答音节是否听对与旋律是否标对。排行榜共纳入 87 个配置，来自 69 个模型仓库，覆盖 9 个架构族，包含 CTC 与编码器解码器两类解码方式以及系统组合，为比较提供了足够宽的样本。

#### 共享比较为何缺失

此前公共平台已有数十个丰贝语检查点，但没有共享比较方式。英文排行榜的数据集、指标与文本归一化偏向高资源语言，难以处理非拉丁字母与声调符号，而丰贝语各语料在声调标注完整度上并不一致，直接比较原始错误率会把标注习惯差异误读为模型能力差异。自监督编码器已覆盖上千种语言，社区微调检查点逐月出现，越是此时越需要先解决测量问题，再谈建模改进。排行榜把重点放在可复现的比较流程，而非单点分数的罗列。

从已有评测看，冻结表征类评测多限定每种语言 1 小时或 10 分钟微调数据，朗读语料覆盖上百种语言却不含丰贝语，面向非洲口音英语的评测也不解决声调书写问题。开放排行榜以锁定版本与统一归一化保证可比，本文方法沿用锁定版本思路，但把归一化替换为带声调与去声调双评分。所有转写与假设经过同一归一化，字母经分解后仅去除组合变音符号，排序依据为带声调的词错误率，因为在丰贝语中声调写错即为另一词。

#### 污染声调与标注惯例

第一重瓶颈是污染，公开语料自 2016 年起流传，部分模型已在其上训练，若再用同一批句子做测试，分数反映的是记忆而非泛化。原文曾实测一个旧测试集有 83% 语句与某公开数据集训练划分重叠，且说话人标识按录音场次分配，标识不重叠不等于声音不重叠。测试集包含 6,382 条语句、13.97 小时语音与 60 名说话人，片段、说话人与句子三者均与训练集不重叠，其中 259 个片段沿用自旧版官方测试集，转写均经语言学家校验，语音为提示下看图描述所得。

第二重瓶颈是声调，普通词错误率把缺重音一律记为整词错误，无法区分音段听错与声调标错。第三重瓶颈是惯例不一，有的训练标签几乎不带声调，模型学不到标签中没有的对立。本文把排行榜视为测量仪器，目标是分离数据、架构、尺寸、解码器、语言模型与组合各自的作用。提交以模型仓库为单位并锁定具体版本，三元组不再重复评分，加载时默认关闭远端代码，评测按声明调用相应工具包，行来源记录评估方与计算方。后续小节沿此分工展开，先说明测试集与指标，再介绍参评系统族，最后给出受控比较与声调分析，避免把不同来源的分数直接并列。

### FonBench 如何组织提交与私密测试流程

提交物为 Hugging Face 模型仓库，每次评分锁定模型、版本与测试集三元组且永不重复评分。加载时默认不信任远端代码，仅音节模型运行经审查的自带解码包，评估器按声明库路由到对应工具包。每一行记录来源，分为排行榜实测、J’aime Ma Langue 用同一评分代码计算、作者提供输出后统一评分 3 种。

测试集设计是防泄漏的核心，下表给出其规模与访问方式，理解该表才能理解后文 40 分差距的公平性前提。表格列数与数值均来自原文，未做增删。

| Test set | JML Fon v2.1 |
| --- | --- |
| Utterances | 6,382 |
| Duration | 13.97 h |
| Speakers | 60 |
| Access | private (aggregate scores only) |
| Disjoint from v2.1 training | clips, speakers, sentences |
| Clips inherited from test v1.0 | 259 |

该测试集含 6,382 句、13.97 h、60 位说话人，仅公开汇总分数而不公开转写。其中 259 个片段继承自旧版 v1.0 测试集，且均不在 v2.1 训练集中。专用 GPU 工作线程处理官网提交，公共请求队列在配额耗尽时暂停而非失败，静态镜像读取同一数据库。

评分一致性由同一份参考代码保证，引用与假设经过相同归一化后计算带声调的 WER 与 CER，以及去掉全部声调符号后的 WERnt 与 CERnt。去声调经统一码分解并移除组合符号实现，基础字母不受影响，排序指标采用带声调的 WER，因为声调错误在丰贝语中即词错误。

### 带声调与去声调双评分如何估计声调恢复率

归一化之后每个系统得到 4 个错误率，带声调反映真实正字法要求，去声调反映纯音段能力。两者之差记为 Δton，即音段正确但声调错误或缺失所占的 WER 点数。直接读 Δton 会误导，因为音段正确率低的系统本就没有多少可错的声调机会。

为此原文引入声调恢复率，其计算目标是把声调损失归一化到声调盲系统应有的损失上。记 p 为参考中至少带一个声调符号的词占比，WERnt 为去声调词错误率，WER 为带声调词错误率，p 由无声调对照系统标定为 0.54，对照系统达到 59.70% WER 与 12.29% WERnt。

\[R_{\text{ton}}=1-\frac{\text{WER}-\text{WER\textsubscript{nt}{}}}{p\,(100-\text{WER\textsubscript{nt}{}})},\]

该式的统计直觉是线性插值，声调全对时分子为零故取值为 1，声调全盲时分子接近分母故取值为 0。当 WERnt 很高时插入与删除主导对齐，估计会退化，因此原文仅在 WERnt 不高于 65% 时报告该值。它不是对齐层面的声调错误率，而是由两个汇总量算出的近似，用于驱动跨系统分组而非梯度更新。

#### 参评系统的家族划分

下表按预训练、解码器与是否经丰贝语调优划分 87 个配置，有助于把后文数据效应与架构效应分开阅读。表中最佳与中位均为带声调 WER，单位为 %。

| Family | Configs | Fon-tuned | Best | Median |
| --- | --- | --- | --- | --- |
| ROVER combination [24] | 13 | 13 | 13.59 | 14.15 |
| w2v-BERT 2.0 [19] | 8 | 8 | 14.31 | 16.37 |
| wav2vec 2.0 / XLS-R / MMS [17, 2, 3] | 20 | 13 | 15.10 | 80.28 |
| Omnilingual ASR, LLM [6] | 16 | 3 | 16.08 | 62.84 |
| HuBERT / AfriHuBERT [18, 4] | 4 | 2 | 17.61 | 57.45 |
| Whisper [21] | 9 | 8 | 55.45 | 94.17 |
| SpeechBrain models [15] | 8 | 8 | 69.54 | 78.31 |
| Omnilingual ASR, CTC [6] | 8 | 0 | 80.25 | 93.47 |

全表共 87 个配置，其中 55 个经丰贝语调优，含 J’aime Ma Langue 的 32 个、社区的 23 个，其余 32 个为通用模型。CTC 分支共 49 个，编码器解码器分支含 Omnilingual LLM 的 16 个与 Whisper 的 9 个，另有 13 个为 3 至 5 系统的词投票组合。最小的域内编码器为 95M 参数的 AfriHuBERT，其余主力在 600M 至 1B 参数之间。

### 40 分差距与数据主导的总体排名

评测协议的公平性前提集中在三点，测试集与训练在片段、说话人与句子三者不重叠，转写经语言学家校验，全部 87 个配置用同一评分代码与同一归一化计算。排序只看带声调 WER，同时列出去声调与字符级结果。原文未安排人工听测，全部结论来自自动错误率，未用神经代理听感分数替代。

下图按家族展示全部配置的分布，阅读时先看横轴为带声调 WER 并在 110% 处截断，纵轴括号内为各家族数量，蓝色为 J’aime Ma Langue，橙色为社区，绿色为通用模型。

[![原论文 Figure 1：WER of the 87 configurations by architecture family (count in parentheses), colored by origin.](https://arxiv.org/html/2612.04743v1/fig_families_v21.svg)](https://arxiv.org/html/2612.04743v1/fig_families_v21.svg)

*论文图 1：87 个配置按架构家族的带声调 WER 分布，颜色区分来源，横轴截断至 110%（原论文 Figure 1）。*

像素显示蓝色点在各家族左侧 14% 至 21% 形成独立簇，右侧少数蓝色点为基线与无声调对照。橙色与绿色点多散布在 50% 至 110% 区间，语音基座与无丰贝语通用模型接近 100%。该图不支持跨家族单点外推，同一颜色在不同家族的位置差异仍需结合是否经域内训练来解释。

下表为排名子集，保留最优投票组合、J’aime Ma Langue 主力、通用最优、社区最优、无声调对照与失效案例，覆盖可运行策略与必要基线。

| System | Cat. | WER | WERnt | Δton | Rton |
| --- | --- | --- | --- | --- | --- |
| JML rover5 (fonasr, w2v-BERT, XLS-R, MMS, omniASR LLM) | J | 13.59 | 9.20 | 4.39 | 0.91 |
| JML-fon-asr-rover-3x-v1 (production) | J | 13.71 | 9.37 | 4.34 | 0.91 |
| omniASR/omniASR_LLM_Unlimited_7B_v2 | G | 54.10 | 41.16 | 12.94 | 0.59 |
| facebook/mms-1b-l1107 | G | 54.98 | 46.40 | 8.58 | 0.70 |
| bivariant/Griot-ASR-W-0.8-ALL | C | 55.45 | 46.98 | 8.47 | 0.70 |
| JML MMS-1B trained without tones (control) | J | 59.70 | 12.29 | 47.41 | 0.00 |
| whettenr/asr-fon-with-diacritics-bpe-256 | C | 69.54 | 48.84 | 20.70 | 0.25 |
| Zelyanoth/wav2vec2-bert-fon | C | 80.92 | 52.71 | 28.21 | 0.00 |
| amaniopia/whisper-small-fon-v1 | C | 138.99 | 138.84 | 0.15 | – |

最优 5 系统投票组合达到 13.59% WER 与 9.20% WERnt，生产用 3 系统组合为 13.71%。未用 JML 数据的最优通用模型为 54.10%，社区最优 LoRA 微调 Whisper 为 55.45%，三者相差约 40 个百分点。全部 28 个低于 22% 的配置且仅这些配置用过 JML 训练数据，社区中位为 84.55%，通用中位为 83.07%。3 个 Whisper 微调超过 100%，最高达 138.99%，意味着插入词多于参考词，另有 1 个社区模型输出为空。

### 声调恢复、语言模型融合与系统投票的增益来源

3 组近似受控比较指向同一结论，同一域内流程下 600M 至 1B 参数的 4 个编码器无论 CTC 还是编码器解码器，贪心结果在 16.30% 至 17.01% 之间相差 0.71 个百分点。同一骨干有无 JML 训练相差 38 至 65 个百分点，约为架构效应的数十倍。20 个未调优 Omnilingual 配置中尺寸与 WER 秩相关为 -0.05，300M 与 7B 的 LLM 解码器版本基本持平。

下图把带声调 WER 对去声调 WER 作散点，阅读时先确认实线为声调全对，虚线为按 p 为 0.54 算出的声调全盲，左上孤立点为无声调对照系统。

[![原论文 Figure 2：WER with tones against WER without tones for the 86 configurations under 110 % WER.](https://arxiv.org/html/2612.04743v1/fig_tone_v21.svg)](https://arxiv.org/html/2612.04743v1/fig_tone_v21.svg)

*论文图 2：86 个配置的带声调 WER 对去声调 WER 散点，实线为声调全对虚线为声调全错（原论文 Figure 2）。*

像素显示 28 个低于 22% 的 J’aime Ma Langue 系统紧贴实线，恢复率在 0.88 至 0.91 之间，声调占剩余错误的 1/4 至三分之一。通用多语模型居中，含丰贝语适配器的 MMS 为 0.67 至 0.70，Omnilingual LLM 第二版为 0.45 至 0.59。可估计的 18 个社区配置中有 14 个基本声调盲，恢复率不高于 0.05，仅 Griot 的 0.70 与 3 个带变音符号输出的 0.20 至 0.25 有实质恢复。

#### 语言模型与投票组合

下表为 6 个域内模型贪心到融合 KenLM 的变化，箭头前后分别为贪心与融合后，最后一列为声调独有错误。w2v-BERT 音节行还含神经语言模型，单独 KenLM 为 14.48%。

| Model | WER | WERnt | Δton |
| --- | --- | --- | --- |
| AfriHuBERT-cpt | 21.02 → 17.61 | 15.41 → 12.64 | 5.61 → 4.97 |
| w2v-BERT syllables† | 16.41 → 14.31 | 11.53 → 9.98 | 4.88 → 4.33 |
| MMS-1B-cpt | 16.76 → 15.10 | 11.77 → 10.42 | 4.99 → 4.68 |
| XLS-R-1B-cpt | 17.01 → 15.35 | 11.90 → 10.56 | 5.11 → 4.79 |
| w2v-BERT-cpt | 16.33 → 15.00 | 11.37 → 10.28 | 4.96 → 4.72 |
| omniASR LLM-1B v2 | 16.30 → 16.08 | 11.57 → 11.40 | 4.73 → 4.68 |

语言模型每次都有增益，去声调 WER 下降 0.17 至 2.77 个百分点，声调错误下降 0.05 至 0.64 个百分点，说明该文本语言模型确在带声调文本上训练。增益随声学模型增强而缩小，95M 模型提升 3.41 个百分点，0.6B 至 1B 的 CTC 模型提升 1.33 至 1.66 个百分点，已带内部语言模型的 LLM 解码器仅提升 0.22 个百分点。3 系统贪心投票由 16.30% 降至 14.22%，增益 2.08 个百分点约 12.8%，成员加语言模型后几乎不再增益，3 系统到 5 系统仅增益 0.17 个百分点。

### 单一私密测试与估计近似带来的复现边界

该排行榜建立在一个采集协议的私密测试集之上，版本锁定、公开评分代码与行来源记录能缓解信任问题但不能消除。J’aime Ma Langue 模型为域内而其他模型为域外，40 分差距同时混合语言接触与领域匹配，单测试集无法分离两者，跨采集协议的第二测试集才能检验保留下来的部分。提交以模型仓库为单位并锁定具体版本，三元组不再重复评分，加载时默认关闭远端代码，仅音节模型例外并锁定经审查的解码包版本，评测按声明调用相应工具包。

#### 标识与来源带来的不确定性

说话人不重叠按标识核对，而旧版语料曾出现同一声音使用不同标识，标识不重叠只是必要条件。部分行由团队计算或作者提供输出后统一评分，社区模型训练数据为自行申报且常缺失，排行榜尚无置信区间、按说话人分解与推理速度。原文完整排名有 87 行，本精简表未列出行仍以原文为准。评分端不保存私密转写，仅累加词与字层面带声调与去声调的命中、替换、删除与插入计数，分块求和与单次全量评分结果一致。专用 GPU 工作线程处理官网提交，公开空间处理匿名请求并在配额用尽时暂停而非失败，静态镜像读取同一数据库，并通过专用令牌调用受限数据库函数写入公共队列。

#### 声调恢复估计的适用边界

声调恢复率由两个汇总量与单一对照系统标定的 \(p\) 推导，非对齐层面度量，仅在去声调词错误率不高于 65% 时报告。对照系统在相同数据上去除声调训练，词错误率为 59.70%，去声调词错误率为 12.29%，据此估计约 54% 词携带声调标记。当去声调词错误率较高时插入与删除主导对齐，估计会退化，因此高错误率配置不给出该值。JML 训练系统恢复约 90% 声调，通用多语模型为 45% 至 70%，多数社区模型接近零，最可能的原因是公开训练语料本身缺少声调标注。

受控比较进一步限定解释边界。同一训练流程下 4 个 600M 至 1B 参数编码器带声调词错误率分布在 16.30% 至 17.01%，彼此相差 0.71 个百分点，而同一骨干有无域内训练相差 38 至 65 个百分点，约为架构差异的 50 至 90 倍。95M 参数小编码器落后 4.0 至 4.7 个百分点，叠加语言模型后差距收窄至 1.5 至 2.6 个百分点。20 个未微调通用配置中尺寸与精度秩相关为负 0.05，300M 与 7B 大小模型表现相当，解码器与版本差异远大于尺寸差异。

Whisper 在域内训练后仍达 90.68%，其字节词表切分每个带调元音、自回归解码器在听不懂时仍生成流利文本等三点中哪一点主导，排行榜本身无法裁决。未见丰贝语时解码器差异显著，同尺寸同版本下新式解码器领先 14.5 至 32.1 个百分点，新版本领先 6.9 至 30.3 个百分点，域内训练后两类解码器打成平手。任何关于最优的断言都需回到同表同列逐格核对指标方向，避免把去声调的优势误记为带声调的优势。

#### 工程选型与后续测量方向

工程选型上，结论成立的前提是标签携带一致的声调标注、域内语音可用于持续预训练、输出单元能同时承载音段与声调。未来工作包括置信区间、按说话人分解、速度测量、对齐层面声调错误率，以及朗读、会话与长语音等新测试集。有试听或演示页时建议对照系统细听声调缺失与音节误听两类错误，不宜仅看单一词错误率排序。

6 组对照显示外接语言模型使去声调词错误率下降 0.17 至 2.77 个百分点，声调单项误差下降 0.05 至 0.64 个百分点，声学模型越强增益越小。三系统投票由 16.30% 降至 14.22%，相对增益为 12.8%，再加语言模型几乎不再提升，三系统到五系统仅提升 0.17 个百分点。生产系统为三系统投票组合，词错误率为 13.71%，去声调词错误率为 9.37%，与最优配置相差 0.12 个百分点，但运行时仅需更少成员。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：测试音频为看图口述的丰贝语，共 13.97 h；采样率、帧长步长与码率等信号规格原文未披露，仅披露 wav2vec 2.0 系卷积前端输出为 20 ms 帧。
- **训练与评测数据**：评测用 JML Fon v2.1 私密测试集，含 6,382 句、13.97 h、60 位说话人，与训练在片段、说话人与句子三者不重叠；JML 训练集与社区模型所用公开语料规模原文未给完整时长。
- **算力与训练耗时**：评测用专用 GPU 工作线程与共享硬件上的公共请求队列，原文未披露 GPU 型号数量与训练耗时。
- **核心超参数与配置**：涉及持续预训练后全量微调、音节与字符单元、KenLM 融合与神经语言模型重打分、3 至 5 系统投票组合；优化器、学习率与批大小原文未披露。
- **推理速度与部署开销**：生产用 3 系统投票组合达到 13.71% WER，仅落后最优 0.12 个百分点但少运行 2 个系统；延迟、RTF 与显存原文未披露。
- **开源产物与协议状态**：原文称评分模块与单机评分器随评分空间发布，提交无需注册且版本锁定并记录行来源；本次收到的第三方链接本次未能确认可达，权重下载与可直接运行状态以原文为准。
- **附录与补充材料要点**：原文未设独立附录说明，正文已交代污染审计、说话人标识与声音非一一对应、行来源差异与声调恢复估计的适用边界。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.04743v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：6382条私有测试集实现片段说话人句子三重不相交核验加版本锁定与无转写累积防泄漏链路。

- 核心优势：同一参考评分器双轨报告带声调与去声调WER/CER并以无声调对照估计p=0.54推导声调恢复率。

- 核心优势：87配置覆盖9架构族的近似受控比较量化出数据效应38至65点远大于架构效应0.71点。

- 主要短板：依赖单一私有测试集与单一采集协议，40点差距混合语言与领域效应且无第二协议验证域偏移。

- 主要短板：排行榜暂无置信区间分说话人分解与推理速度，声调恢复仅为WERnt不高于65%时的聚合近似。

- 主要短板：说话人不相交仅按标识符核验，而旧版标识符按录音会话分配而不等于生理说话人。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
