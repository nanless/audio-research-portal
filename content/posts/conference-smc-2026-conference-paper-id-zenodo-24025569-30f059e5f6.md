---
title: "BMDATASET: A MUSICOLOGICALLY CURATED LILYPOND DATASET"
date: 2026-11-27
draft: false
description: "针对 MIDI 丢失记谱细节而 LilyPond 缺乏精调语料的问题，作者构建 391 个专家转录乐谱并用 115 个原子词元适配代码模型，在域外探测中以 84.3% 作曲家精度显示小规模精调可超越大规模自动转换语料，而两阶段串联代价更高且风格增益有限。"
tags: ["数据集", "数据集构建", "自监督学习", "音乐分析"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "小而精的巴洛克乐谱文本如何训练音乐理解模型"
paper_digest_original_title: "BMDATASET: A MUSICOLOGICALLY CURATED LILYPOND DATASET"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025569"
paper_digest_workbench_source_sha256: "e2ce29e3dd5dc2e38c3fd4442bea77759d30f4d2cc3f7f91bc9595e35e49b93b"
paper_digest_workbench_record_url: "https://zenodo.org/records/24025569"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24025569/files/Paper_271.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对 MIDI 丢失记谱细节而 LilyPond 缺乏精调语料的问题，作者构建 391 个专家转录乐谱并用 115 个原子词元适配代码模型，在域外探测中以 84.3% 作曲家精度显示小规模精调可超越大规模自动转换语料，而两阶段串联代价更高且风格增益有限。"
paper_digest_reader_sections: [{"heading":"符号音乐为何需要可编译的乐谱文本：从 MIDI 到 LilyPond 的缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"BMdataset 如何从手稿转录变为可训练文本：多文件拼接与编译校验","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"LilyBERT 分词器与编码器：115 个原子指令与代码预训练的沿用","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段掩码预训练与跨库线性探测：语料规模与训练轮数的对照设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内小规模精调为何胜过大语料：Mutopia 探测的精度与层次差异","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"嵌入结构与易混作曲家：降维散点与混淆矩阵的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"偏斜分布与分块池化的边界：复现前提与尚未验证的部署条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"SPANIO, Matteo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"GULER, Ilay"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"RODÁ, Antonio"}]
paper_digest_abstract_sha256: "7080b13b810c237273aea52d0fcf7d5ae57ab56dc892394895e141f968951040"
paper_digest_sidecars: {"citation.bib":{"sha256":"4550ae0577ed8e01db2ed68cd57b1b5f6d7f3feec8fff306e8da3010bce0243f","url":"/audio-research-portal/client/papers/2026-11-27/conference-30f059e5f60aa64f8829c412/citation.bib"},"citation.json":{"sha256":"17893c9a201a5c6cae93524872e6a6649ff2e628afcbc8315c926e6553742416","url":"/audio-research-portal/client/papers/2026-11-27/conference-30f059e5f60aa64f8829c412/citation.json"},"citation.ris":{"sha256":"9e95895e63e5dcf95a852649582ff7bd9f4f59be0593e48ab08b45653bd9c25f","url":"/audio-research-portal/client/papers/2026-11-27/conference-30f059e5f60aa64f8829c412/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8a6cebe311160f1999847c0463cf8f34fc83e4932831ef9abb609cbc7ca2c4b4","url":"/audio-research-portal/client/papers/2026-11-27/conference-30f059e5f60aa64f8829c412/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025569"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24025569"
paper_digest_conference_doi: "10.5281/zenodo.24025569"
paper_digest_conference_record_url: "https://zenodo.org/records/24025569"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24025569/files/Paper_271.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "760061029483251bb3c3cab87daba3b5a411a6ad73a3c8aa4293f2c94f192b8c"
paper_digest_api_reader_plan_sha256: "dee7630c0a86989e4b9378aee56b2a3461a11930cee16e22e9d29d966ffc8f28"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "94b5bc47426e93561296a649dab6e123d4f6cf01d8040c7748a8c227be54475a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0aaace83eb61746c6583f00487084629d260ad0e078bc269389c87be130093d8"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4b76c2d0f751c486587128b61f91af76a05f9239faa56d5cb1e549bccab591bd"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 小而精的巴洛克乐谱文本如何训练音乐理解模型

> 英文题目：*BMDATASET: A MUSICOLOGICALLY CURATED LILYPOND DATASET*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025569`
> DOI：`10.5281/zenodo.24025569`
> Track：SMC 2026



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://zenodo.org/records/24025569) · [官方 PDF](https://zenodo.org/api/records/24025569/files/Paper_271.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- SPANIO, Matteo：机构信息未能从会议 PDF 纯文本可靠映射
- GULER, Ilay：机构信息未能从会议 PDF 纯文本可靠映射
- RODÁ, Antonio：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 符号音乐理解长期依赖 MIDI 数据集，如 Lakh MIDI 与公共领域 MusicXML 数据集 PDMX，但 MIDI 会丢弃雕版指令、发音记号位置与多乐章层次结构。MusicXML 保留了更丰富的乐谱信息，却仍绑定 XML 工具链。文本雕版系统 LilyPond 以人类可读且可版本控制的文本标记同时编码音乐内容与排版结构，其嵌套块、反斜杠命令与变量宏定义更接近编译型形式语言，但此前既无音乐学 curated 数据集，也无基于该表示的表示学习基线，社区众包的 Mutopia 语料仅有 2 123 个文件与粗粒度风格标签，难以检验代码预训练先验是否真正利用了乐谱结构。

**核心思路与方法架构：** 与直接沿用代码预训练编码器 CodeBERT 的最接近基线相比，实质增量是保留 12 层 RoBERTa 编码器主体，仅扩展词表并做领域掩码语言建模 masked language model (MLM) 适配。解析器先按 header 中的 `\include` 依赖顺序拼接宏定义、乐章与总谱文件为自包含文件，再切分为 512 个 token 的非重叠块并在首尾加 `[CLS]` 与 `[SEP]`，扩展后分词器将 115 个 LilyPond 专用命令保持为原子单元，词表从 50,265 增至 50,380，新增嵌入随机初始化并在预训练中更新，探测时冻结编码器并对全部块做均值池化得到文件级表示。该设计直击分词碎片化与结构失配根因，训练分大规模通用与领域自适应两阶段，均为离线无监督方式且不使用任何标签。

**关键实验与核心代价：** 在域外 Mutopia 语料上的线性探测直接比较了 4 个变体，任务为 30 类作曲家分类共 1 438 个样本与 10 类风格分类共 1 972 个样本，第 6 层 5 折分层交叉验证报告准确率、宏平均精确率与召回率。等规模约 90M token 对比中，BMdataset 变体作曲家准确率 0.829 高于 PDMX 90M 子集的 0.817，风格准确率 0.837 高于 0.823，原文报告为 +1.2pp 与 +1.4pp，两阶段组合的作曲家准确率 0.843 为 4 个变体中最高且两任务召回率最优，而风格准确率仍以单阶段 BMdataset 的 0.837 为最高。本工作不涉及听感评测，无人工主观 MOS 与 UTMOS 等神经代理指标对比。关键代价是全量 PDMX 约 15B token 仅训练 1 轮，而 BMdataset 约 90M token 训练 10 轮，两者轮数与规模混杂，推理时延与 RTF 原文未披露。

**适用边界与深读导览：** 结论成立前提是巴洛克弦乐协奏曲分布，Vivaldi 占 30.5%，小提琴出现在 91.6% 文件中，晚期巴洛克占 76.4%，浪漫派钢琴与 20 世纪记谱实践基本未覆盖，长文本以独立块均值池化处理而不建模全局曲式，更适合乐章级表示而非全曲结构，自动转换的 PDMX-LilyPond 冗余覆盖与风格接近性影响尚未解耦，乐谱纠错与风格补全等实用预期尚未实测。深究分词六类划分与两阶段超参可查下文方法概述与细节详述，层间动态与混淆矩阵可查下文实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/csc-unipd/lilybert> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 符号音乐为何需要可编译的乐谱文本：从 MIDI 到 LilyPond 的缺口

过去十年符号音乐检索与生成大多建立在 MIDI 语料之上，Lakh MIDI 与 PDMX 等大规模集合支撑了分类、生成与检索任务。MIDI 记录的是演奏事件，音高与时值紧凑易用，却丢弃了乐谱书写层的大量信息，例如排版指令、装饰音位置、声部划分与多乐章层级。对于音乐学分析、乐谱生成与需要精细控制结构的人机协作流程，这种丢失难以事后弥补，文本化的刻谱格式因此重新受到关注。

本文把问题界定为可编译乐谱文本的表征学习。输入是一段人类可读、可版本控制的 LilyPond 源码，包含嵌套花括号块、反斜杠命令、变量绑定与宏定义，编译后得到刻谱输出。输出是在域外语料上的作曲家与风格类别，评测时冻结编码器，把长文件切分为互不重叠的词元块，经平均池化得到文件级向量，再用单层线性分类器探测。若向量能区分时期并进一步区分同期不同作曲家，则认为编码器捕捉了音乐意义。

已有路线各有信息与统计瓶颈。MusicBERT 与 MidiBERT-Piano 把类 BERT 预训练搬到 MIDI 上，在下游分类取得进展，但输入本身已丢失记谱细节。ABC 记谱虽为文本，却在结构与刻谱表达上受限，部分规范仍标为测试版本。社区维护的 Mutopia 收集了 2,123 个公共领域 LilyPond 文件，覆盖 320 位作曲家与 13 种风格，却只有基础标签，未被用作表征学习基础。由 musicxml2ly 自动转换的语料虽规模巨大，却带有冗余覆盖与冗长声部写法，是否只增加词元多样性而不增加音乐信息，仍需检验。

LilyPond 文件由严格文法解析，更像编译型形式语言而非简单标记，这促使作者选用在 6 种编程语言上预训练的 CodeBERT 作为起点，假设其对层级与句法模式更敏感。本文的待答问题因此具体化为三点：能否用 391 个专家转录乐谱建立首个带系统元数据的 LilyPond 原生集合；能否用 115 个原子指令修补分词碎片；以及在控制语料规模后，小而精的巴洛克语料是否仍优于大规模自动转换语料，回答成立需要交代轮数、层位与分布前提。

### BMdataset 如何从手稿转录变为可训练文本：多文件拼接与编译校验

#### 转录来源与多文件组织

BMdataset 来源于 BaroqueMusic.it，由音乐学家直接对照原始手稿转录，每首乐谱附有手稿引用与目录编号，形成可追溯到一手来源的证据链。集合主体是较少被关注的巴洛克作曲家，作者称这是首个聚焦该时期非主流人物的音乐学精调 LilyPond 集合。每个工程按多文件工作区组织，包含速记标记的宏定义文件、经由包含指令指定乐章顺序的头文件、乐器变量置于相对调块内的分乐章文件，以及统筹多乐章与乐器的总谱文件。

为得到适合建模的自包含文件，作者解析头文件得到依赖顺序，按序拼接分乐章文件并追加总谱文件。拼接前把意大利音名统一转换为 nederlands 音名，与转换版 PDMX 及多数 Mutopia 文件保持一致。每个结果文件都用 LilyPond 可执行文件编译并扫描标准错误中的报错信息，最终得到 391 个可编译文件，共包含 2,645 个乐章与 1,679 个带速度标记的段落，按扩展分词器计量约 90,000,000 个词元。

#### 元数据口径与分布偏斜

在阅读具体数字前，建议先建立对 6 个子图的整体预期。左上为曲式横条，中间为时期环形，右上为乐器横条，左下为调号纵条，中下为拍号纵条，右下为作曲家横条。横轴均为计数，条尾标注计数与百分比，环形图中心标注样本量，颜色深浅区分时期，阅读时注意分母与百分比舍入差异，避免把不同口径直接等同。

[![原论文 Figure 1：BMdataset dataset statistics. The dataset is dominated by Late Baroque works, string-centric…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-1.png)

*论文图 1：六联分布图展示曲式、时期、乐器、调号、拍号与作曲家偏斜，晚期巴洛克与弦乐占主导（原论文 Figure 1）。*

像素显示分布高度偏斜。晚期巴洛克在环形图中占 76.8%，中心标注 n = 345，与正文按 391 个文件统计的 76.4% 口径不同，应理解为有时期标签的子集比例。小提琴出现 317 次约占 90%，中提琴与大提琴紧随其后，弦乐主导明确。维瓦尔第以 106 个居首，协奏曲以 120 个居首，调号集中于 C、F 与 D，拍号以 4/4 的 554 次居首，这些偏斜限定了模型的风格视野。

每个文件附有结构化 JSON 元数据，涵盖 71 位作曲家、16 种曲式、经由正则提取的 25 种 MIDI 乐器，以及每段的调、大小调、速度与拍号，还有早期、盛期、晚期与过渡古典 4 个时期划分。1,679 个段落共涉及 65 种段名，速度类出现 1,212 次，组曲舞曲出现 232 次，无速度标签出现 137 次，整体覆盖 10 个调与 12 种拍号，并以有向无环图保留重叠语义。为校验解析精度，作者编译输出并用正则统计符头字形，332 个文件达到一对一匹配，其余平均误差为 0.26%，归因于罕见排版边界情形。

### LilyBERT 分词器与编码器：115 个原子指令与代码预训练的沿用

标准字节对分词会把反斜杠命令切成无意义碎片，例如把相对调命令拆成斜杠与字母片段，破坏音乐语义单元。为此作者用增加词元机制在 CodeBERT 的 RoBERTa 字节对分词器 50,265 词表上追加 115 个 LilyPond 专用词元，使每个音乐命令在分词时保持不可再分。词表因此扩大到 50,380，新嵌入行随机初始化并在预训练中学习，同时把原生特殊符号重映射为 [CLS] 与 [SEP]，以与探测文献的 BERT 惯例一致。

115 个词元分为 6 类：乐谱命令 15 个，力度 19 个，结构块 20 个，装饰与演奏法 14 个，调式 9 个，属性覆盖及其他 38 个。典型例子包括拍号、调号、谱号、速度、反复、连音、装饰音与弱起小节等命令，强弱记号与渐强渐弱，乐谱、相对调、移调、标题、版式与 MIDI 输出等结构块，颤音、延长记号、跳音与重音等装饰，以及大调、小调与多利亚等调式和覆盖、设置、单次生效、反复记号与声部指令。这种按功能分组保证了高频排版语义不再被切碎。

LilyBERT 本体基于 microsoft/codebert-base，属于 RoBERTa 编码器，含 12 层、768 维隐藏层、12 个注意力头，约 125,000,000 参数。词嵌入矩阵从 50,265 行扩展到 50,380 行以容纳新增词元。选择代码预训练模型并非偶然，LilyPond 源码使用嵌套花括号、命令加参数、变量绑定、包含与宏定义，行为更接近编译型形式语言。CodeBERT 已在 6 种编程语言上学习层级与句法模式，作者假设这种归纳偏置比纯文本统计更适合刻谱文本，类似思路在化学记号与数学表达式上已有先例。

训练语料包含两套 LilyPond 文本。一是 BMdataset 约 90,000,000 个词元，二是由 PDMX 的 MusicXML 子集经 musicxml2ly 转换得到的 PDMX-LilyPond，按同一分词器计量约 15,000,000,000 个词元。合并时先统一音名语言，再刻意不对自动转换结果做风格归一化，保留冗余覆盖、冗长声部与显式指令等非惯用写法，使其代表全自动流程的真实产出。作者在后文提醒，这种写法会提高词元多样性而不一定增加音乐信息，是解读规模对照时的重要前提。

### 两阶段掩码预训练与跨库线性探测：语料规模与训练轮数的对照设计

预训练只用掩码语言建模目标，随机遮盖 15% 输入词元并从上下文预测原词元。CodeBERT 原始训练还用替换词元检测，需要额外生成器网络，且在原论文消融中仅带来边际增益，因此本文舍去该目标以简化流程，避免在领域词表上再训练辅助生成器。输入文件被切分为互不重叠的 512 个词元块，每块首尾加上 [CLS] 与 [SEP]，模型在无标签条件下学习乐谱上下文规律，任何类别标签都不进入预训练阶段。

两个阶段共用超参数，有效批量为 288，分散在 4 张 48 GB 的 A40 上并行，学习率为 2×10−4 带余弦衰减与 10% 预热，权重衰减为 0.01，梯度裁剪为 1.0，以 bfloat16 混合精度与 AdamW 优化器训练，最大序列长度为 512 个词元，并按训练与验证划分以耐心为 5 的早停监控验证损失。第一阶段在 PDMX-LilyPond 上做一轮连续预训练以建立通用读写能力，第二阶段在 BMdataset 上做 10 轮领域自适应预训练，完整两阶段模型为二者串联，其余变体只取其一。

探测在独立的 Mutopia 语料上进行，该语料时期与风格更广，构成域外评测。任务为作曲家分类与风格分类，剔除不足 10 个乐谱的类别后，得到 30 类作曲家 1,438 个样本与 10 类风格 1,972 个样本。为防止模型利用题头中的作者信息，嵌入前剥离文件头部的作曲家与修订记录。模型冻结后对每块取隐状态并在全部块上平均池化，分别取第 3、6、9、12 层，经标准化后接单层线性分类器，以 5 折分层交叉验证报告精度与宏平均精确率及召回率。

为分离数据来源、规模与领域微调的影响，作者比较 4 个变体：全量 PDMX 连续预训练、BMdataset 微调、等量 PDMX 子集微调，以及全量 PDMX 加 BMdataset 的两阶段训练。其中第二与第三变体均为约 90,000,000 个词元训练 10 轮，构成控制规模的公平对照，直接检验精调语料的领域特异性。第四变体检验课程式互补性，但全量 PDMX 一轮与 BMdataset 10 轮在规模和轮数上均不同，原文已提醒该对比为指示性而非严格对照。

### 域内小规模精调为何胜过大语料：Mutopia 探测的精度与层次差异

评测公平性建立在四点之上：4 种变体共用扩展分词器与冻结探测流程，题头已剥离，评测语料与训练语料来源独立，等量对照均为约 90,000,000 个词元训练 10 轮。报告的均为 5 折均值与标准差，指标方向均为越高越好。由于任务是符号分类而非音频质量评价，不涉及人工听测与神经代理分数的区分，重点在于轮数不同的对比不能读成严格等量，原文已明确全量与小语料的比较混杂了轮数因素。

先看层级曲线再读单层数值。左图为作曲家分类，右图为风格分类，横轴为第 3、6、9、12 层，纵轴为首位精度，图例用颜色与形状区分 4 种变体。注意纵轴范围较窄，作曲家约 0.80 至 0.85，风格约 0.815 至 0.838，微小斜率对应百分点差异，阅读时先核对坐标与图例再比较高低。

[![原论文 Figure 2：Layer-wise probing accuracy for composer and style classification.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-2.png)

*论文图 2：左右两图分别给出作曲家与风格分类随编码层变化的首位精度，四种训练变体趋势不同（原论文 Figure 2）。*

像素显示任务分化。作曲家在中间层达到峰值，两阶段模型在第 6 层最高，在第 9 层与第 12 层仍居首，仅在第 3 层略低于单阶段巴洛克模型，不存在所有层全面领先的单一曲线。风格分类则由单阶段巴洛克模型在 4 个探测层均为最高，在第 6 层达到峰值后向深层下降，其余变体同样呈早中层高、深层走低，符合风格特征偏表层分布的解释。

第 6 层均值显示，等量对照中 BMdataset 在作曲家上为 0.829 ± 0.013，风格上为 0.837 ± 0.004，均高于等量 PDMX 子集的 0.817±0.017 与 0.823 ± 0.009，差距为 1.2 个百分点与 1.4 个百分点。全量 PDMX 对应为 0.808±0.021 与 0.826 ± 0.015，数值上低于 BMdataset，但因轮数不同只能视为指示性。两阶段在作曲家上达到 0.843±0.010 并在两任务召回率上居首，风格精度为 0.829±0.011 次于单阶段 BMdataset，作曲家精确率最高者为等量 PDMX 子集，说明没有变体在全部 6 个格点上通吃。

### 嵌入结构与易混作曲家：降维散点与混淆矩阵的诊断

单点精度之后，用降维散点检验表征是否按音乐意义组织。左右两幅为同一批第 6 层两阶段嵌入的降维投影，左侧按风格着色，右侧按前十作曲家着色，图例分别列出巴洛克、古典、浪漫等与巴赫、莫扎特等人。阅读时对照同一位置在两种着色下的归属，关注边缘团块与中部交叠的差别。

[![原论文 Figure 3：t-SNE projection of layer-6 embeddings (CB + PDMX →BM) on Mutopia, colored by style (left) and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-3.png)

*论文图 3：第 6 层嵌入的降维散点按风格与作曲家着色，呈现时期分区与作曲家子团（原论文 Figure 3）。*

像素显示边缘团块分离清晰而中部仍有交叠。左侧底部绿色赞美诗团块、顶部红色民间团块与右侧紫色贝多芬团块、粉色霍雷茨基团块各自聚集，巴洛克深蓝色点在多处成团。同一风格内不同作曲家占据局部子区域，说明模型同时捕捉时期惯例与个人习语，但中部橙蓝交织提醒不能把风格分离读成完全无交叠。

最后看最优模型的行归一化混淆矩阵，横轴为预测作曲家，纵轴为真实作曲家，右侧色条为行归一化召回从 0.0 到 1.0，对角线越深表示该行召回越高。阅读时先沿对角线扫过 1.00 与低值行，再横向查看非对角数字的列归属，判断误判是随机噪声还是风格邻近。

[![原论文 Figure 4：Row-normalised confusion matrix for composer classification (CB + PDMX →BM, layer 6, aggregated…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/fdfac636e38f/figure-4.png)

*论文图 4：行归一化作曲家混淆矩阵，对角线为主，误判集中于风格相近者之间（原论文 Figure 4）。*

像素显示对角线为主但分散并存。切尔尼、迪亚贝利、霍雷茨基等多行达到 1.00，阿瓜多为 0.96，布格缪勒为 0.95，而维瓦尔第仅为 0.55 并分散到巴赫、亨德尔等人。非对角可读数值多在风格邻近者之间，例如格里格被判为肖邦占 0.30，海顿被判为莫扎特占 0.10，勃拉姆斯被判为传统曲目占 0.27，支持误判反映真实相似而非随机噪声的判断。

层位与规模对照构成 natural 消融：作曲家依赖中层整合句法与结构偏好，风格依赖浅中层表层分布，深层向掩码目标特化后全局属性下降。缺失的消融是转换伪影的定量分离，作者假设冗余写法增加多样性而不增加信息，但未用归一化后的等量语料重跑对照。另一未验证的是长程建模，当前独立分块加平均池化只捕获局部规律，维瓦尔第等高频类别的分散也提示分布偏斜仍在影响尾部判别。

### 偏斜分布与分块池化的边界：复现前提与尚未验证的部署条件

第一重边界是分布偏斜。训练语料向维瓦尔第、弦乐器与晚期巴洛克倾斜，在更广的 Mutopia 上虽显示迁移，但实验未证明在各时期与配器上表现均匀。浪漫主义钢琴文献、二十世纪记谱实践与当代管弦写作代表性不足，若把模型直接用于这些 repertoire，精度与混淆模式可能显著变化，选型时应把 84.3% 理解为特定探测层与特定类别划分下的结果，而非跨时期通用的保证。

第二重边界是归因不清。BMdataset 优于等量 PDMX 子集不能单独归因于专家精调，因为前者在风格上也更接近部分评测曲目，两因素在本设计中未解耦。作者假设转换伪影提高了词元多样性而不增加音乐信息，但量化其影响仍是开放问题，需要对转换语料做后处理归一化后重跑等量对照。同样，全量与小语料的比较混杂了语料规模与训练轮数，只能作为互补性的指示性证据。

第三重边界是长程结构。长乐谱被切为独立的 512 个词元块并平均池化，能够捕获局部句法与音乐规律，却不显式建模跨乐章依赖，更适合乐章级表征而非全局曲式建模。未来方向各有对应：扩充时期与来源并重平衡配器，对转换语料做归一化消融，引入稀疏注意力或长上下文结构，以及利用可解析文法尝试句法树与图增强编码器，用层级元数据做可控生成的条件信号。

复现需要区分三件事。论文给出代码仓库、权重镜像与数据集存档地址及分词器，并披露 4 卡训练超参数与探测流程，第三方镜像检查显示权重链接可达，但原始仓库的当前可达状态、版本与许可细节需自行核对，数据集许可为 CC-BY-NC-ND。工程上若看重作曲家细粒度判别，可选全量预训练加领域微调的两阶段路线并承担更高成本，若看重风格精度与较低成本，单阶段 BMdataset 已具优势，部署前应在目标时期与配器上另做校验，乐谱纠错与风格补全等应用目前仅为动机尚未实测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：无音频采样率与声学帧率，符号文本按 512 个词元切块，首尾加起始与结束符号，词表为 50,380，原文未披露音频延迟与 RTF
- **训练与评测数据**：BMdataset 含 391 个可编译文件与 2,645 个乐章及 1,679 个速度段约 90,000,000 个词元，PDMX-LilyPond 约 15,000,000,000 个词元，探测用 Mutopia 2,123 个文件过滤后为 30 类作曲家 1,438 个样本与 10 类风格 1,972 个样本
- **算力与训练耗时**：4 张 48 GB 的 A40 并行，有效批量为 288，最大序列长度为 512 个词元，以混合精度训练，原文披露训练配置，未披露推理显存与耗时
- **核心超参数与配置**：掩码比例为 15%，学习率为 2×10−4 带余弦衰减与 10% 预热，权重衰减为 0.01，梯度裁剪为 1.0，优化器为 AdamW，编码器为 12 层 768 维 12 头约 125,000,000 参数，词表从 50,265 扩展到 50,380，早停耐心为 5
- **推理速度与部署开销**：冻结编码器加单层线性探测，原文未披露 RTF、延迟、吞吐与显存开销，两阶段需全量预训练加领域微调，单阶段成本较低
- **开源产物与协议状态**：论文给出代码仓库、权重镜像与数据集存档地址及分词器，论文报告已公开，第三方镜像检查显示权重链接可达，原始仓库当前状态与许可细节需自行核对
- **附录与补充材料要点**：原文未披露独立附录，关键细节均在正文，数据集许可为 CC-BY-NC-ND，失效案例在混淆矩阵中讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025569`
- 会议来源：[官方记录](https://zenodo.org/records/24025569) · [官方 PDF](https://zenodo.org/api/records/24025569/files/Paper_271.pdf/content)
- DOI：`10.5281/zenodo.24025569`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：解析拼接后经LilyPond可执行文件编译验证得到391个可编译文件，332个音符计数1比1匹配。

- 核心优势：在独立公开Mutopia域外语料上设置约90M等规模对照，BMdataset两任务分别领先1.2pp与1.4pp。

- 核心优势：首次提出音乐学curated的LilyPond原生数据集，附作曲家体裁乐器调式等结构化可追溯元数据。

- 主要短板：数据分布高度偏斜且curation与风格接近性未解耦，长文本仅独立分块均值池化不建模全局曲式。

- 主要短板：评估仅为冻结线性探测且无显著性检验标准差重叠，风格两阶段0.829低于单阶段0.837呈退化。

- 主要短板：文头与正文zenodo编号字面不一致且摘要对全量比较的表述与正文指示性定性存在口径差异。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
