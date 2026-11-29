---
title: "Radio Haiti-Inter: A Large-Scale Annotated Corpus of Spoken Haitian Creole"
date: 2026-11-28
draft: false
description: "针对海地克里奥尔语口语大规模转写资源匮乏问题，本文用 Kreyòl 专用 data2vec 转写加熵置信度筛选与通用依存词性标注构建逾千小时语料并抽取高质量子集公开，人工抽检字错误率为 7% 且词性准确率为 82.5% ，代价是评估仅覆盖高置信片段并存在显著男性偏态与单标注者局限。"
tags: ["数据集", "数据集构建", "不确定性估计与校准", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从广播档案到可检索语料 海地克里奥尔语大规模口语库的构建与验证"
paper_digest_original_title: "Radio Haiti-Inter: A Large-Scale Annotated Corpus of Spoken Haitian Creole"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.241"
paper_digest_workbench_source_sha256: "b50c1052232d0bdfa31fade91efb8228ec4794e5899a16594f6c97afd656d495"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.241/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.241.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对海地克里奥尔语口语大规模转写资源匮乏问题，本文用 Kreyòl 专用 data2vec 转写加熵置信度筛选与通用依存词性标注构建逾千小时语料并抽取高质量子集公开，人工抽检字错误率为 7% 且词性准确率为 82.5% ，代价是评估仅覆盖高置信片段并存在显著男性偏态与单标注者局限。"
paper_digest_reader_sections: [{"heading":"克里奥尔语口语资源为何长期匮乏与电台档案的价值","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从电台磁带到可检索语料的总体流水线与年代覆盖","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"转写对齐与熵置信度如何标记可靠片段","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"词性标注器的跨语料训练与口语适配过程","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"五十小时高质量子集的规模构成与人工验证结论","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"高置信度抽样的偏差边界与复现使用前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["LLL, Université d’Orléans, CNRS, F-45000 Orléans, France","LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France"],"name":"William N. Havard"},{"affiliations":["LLL, Université d’Orléans, CNRS, F-45000 Orléans, France"],"name":"Rayan Ziane"},{"affiliations":["LLL, Université d’Orléans, CNRS, F-45000 Orléans, France"],"name":"Mélissa Menclé"},{"affiliations":["LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France"],"name":"Maximin Coavoux"},{"affiliations":["LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France"],"name":"Benjamin Lecouteux"},{"affiliations":["LLL, Université d’Orléans, CNRS, F-45000 Orléans, France"],"name":"Emmanuel Schang"}]
paper_digest_abstract_sha256: "c9d8a83a02fb8fb20cb3c6954f5140a300f62b734191110ee72c5e8ef57b60c7"
paper_digest_sidecars: {"citation.bib":{"sha256":"e4ee50e027dcdb7804177c8755698a80cc300a6e412de55e0d042ab52f6d33a7","url":"/audio-research-portal/client/papers/2026-11-28/conference-244f80304032cec441887977/citation.bib"},"citation.json":{"sha256":"af5836a8d7a943c23a6835baf7db3f9a9e02df27cdd4aa845717faa46034a3d5","url":"/audio-research-portal/client/papers/2026-11-28/conference-244f80304032cec441887977/citation.json"},"citation.ris":{"sha256":"d10d2da14ca7ad2a1ddf2873862c33db1d6de9bdf66965bc41621caa43b78eb0","url":"/audio-research-portal/client/papers/2026-11-28/conference-244f80304032cec441887977/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ce8d20993026c4a0ee38c165a04e5ed7ecd420fb264da1fe5a32dff03fe5be9c","url":"/audio-research-portal/client/papers/2026-11-28/conference-244f80304032cec441887977/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.241"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.241"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.241"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.241/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.241.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f2fad82535f6e204e7160800b2b0166655cef508b4cb7feeb6b2ffa0b474be9c"
paper_digest_api_reader_plan_sha256: "b518d8ade54106e56eb039f06b197eb75edd4b797d30b5e8b13cb4b23b56dc2b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2a795a1b94a41ca3f08c068665b1708af7eb7e01ba99f0cdc908b16362270b2b"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "89417f5a16264d2aeef844bfc47edcaa5a71cb0f5aa669b0bc5aceee9c28af6c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c351952b0f7416aaa7d073abaf92c996a107e625f13ef17f2da2d0a9fb3a048b"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "15765f2cdd7a9fae6c35059a3f915f4df646864fa74ee69482033ce3a6db43d1"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从广播档案到可检索语料海地克里奥尔语大规模口语库的构建与验证

> 英文题目：*Radio Haiti-Inter: A Large-Scale Annotated Corpus of Spoken Haitian Creole*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.241`
> DOI：`10.18653/v1/2026.lrec-1.241`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.241/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.241.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.1/10 | 技术严谨 7.1/10 | 实验充分 5.7/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- William N. Havard：LLL, Université d’Orléans, CNRS, F-45000 Orléans, France；LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France
- Rayan Ziane：LLL, Université d’Orléans, CNRS, F-45000 Orléans, France
- Mélissa Menclé：LLL, Université d’Orléans, CNRS, F-45000 Orléans, France
- Maximin Coavoux：LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France
- Benjamin Lecouteux：LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F-38000 Grenoble, France
- Emmanuel Schang：LLL, Université d’Orléans, CNRS, F-45000 Orléans, France

## 📌 核心摘要

**问题与瓶颈：** 海地克里奥尔语 Kreyòl 约有 1200 万使用者，与法语同为海地官方语言，采用基于拉丁字母的表音正字法，名词数与定指以后置成分表达而动词不屈折，长期处于与法语的双层语言格局且可用的转写口语极度稀缺。计算层面该语言曾被列为第 0 类语言，意指技术资源极度匮乏，长期缺乏可比肩英语或法语的现代转写能力。已有克里奥尔口语资源多为约 20 小时的小集合或约 80 小时的电话与朗读混合语料，无法支撑音系、形态、句法、码转换与历时研究。直接套用法语工具会出现形态句法错配，而克里奥尔专用训练数据不足构成根本瓶颈，亟需大规模可检索且附可靠度指示的口语参考语料。

**核心思路与方法架构：** 与最接近的通用多语识别基线相比，本文实质增量是复用仅见过 Kreyòl 的专用 data2vec 识别模型对 Radio Haiti-Inter 档案做全量转写，并叠加熵置信度与口语适配词性标注形成可筛选工作流，识别模型本身不再重新训练。录音统一为 16 kHz 16 位单声道，先经语音活动检测 VAD 与说话人日志切分为平均约 3 秒的片段并去除非语音，再送入冻结的 data2vec 模型输出逐帧对数几率向量并经连接主义时间分类 CTC 解码得到字符序列，空格符界定词界但边界帧天然不可靠。随后在话语、词与字符三级上对帧熵取平均并归一化得到置信度，低置信区间对应音乐、歌唱、重叠与噪声等不可靠对齐，语言学家可据此筛选高可靠片段。转写文本再经基于 XLM-RoBERTa-large 的神经句法分析器做通用依存 UD 词性标注，该标注器先在圣经域树库训练再经 394 句口语样本适配微调，原文未说明流式或实时约束。

**关键实验与核心代价：** 在 Havard 等 2025 年报告的同一 Kreyòl 微调与测试集上，专用 data2vec 模型的词错率 WER（越低越好 ↓）为 33.7% 与字符错率 CER（越低越好 ↓）为 21.0%，均低于同集微调的最强可比基线 XLSR-2-300m-large 的 35.5% 与 21.5%，亦低于 MMS 系列高达 60% 与超过 30% 的误差。在 50 小时公开子集抽取的 155 条高置信话语上，人工修订后 WER 为 16% 与 CER 为 7%，分析样本 152 条平均每条修订耗时 44 秒且平均查看 1.7 次，总耗时 1 小时 52 分，未做人工主观听测亦未报告神经代理客观指标。句子级置信度与句平均字符错率呈负相关，Pearson r 为 -0.48、Spearman ρ 为 -0.57、Kendall τ 为 -0.42，分数对数几率 GLM 系数 β 为 -15.29，置信度增加 0.10 对应误差发生比约降低 78%。词性标注最终模型准确率为 88.7%，在 155 句真实口语验证上准确率为 82.5%，代价集中于专有名词 PROPN 与 X 类等低频类别及词界对齐不可靠，抽检中 149 段判为男性而仅 6 段判为女性。

**适用边界与深读导览：** 结论仅在高置信广播语料与 VAD 自动分句条件下成立，未覆盖低置信、音乐背景、非 Kreyòl 歌词、重叠严重与女性话语充足场景，单标注人且为马提尼克克里奥尔语母语者的设计亦限制了误差估计的外推。公开子集原始时长 59 小时 27 分、VAD 后 49 小时 15 分，按原训练、验证与测试划分抽取并提供 WAV、CSV、JSON 与 ELAN、Praat 可转换格式及说话人、年份与时长元数据，事件指称后缀 -aj/ay、-ad、-man、-ir、-ans 随年份的词元与类型频率演化用例展示了历时研究路径。欲深究熵置信度公式与词性适配细节可查阅下方方法概述和架构与实验结果中的对照表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 克里奥尔语口语资源为何长期匮乏与电台档案的价值

海地克里奥尔语 Kreyòl 被约 12,000,000 人使用，与法语同为海地官方语言，官方正字法基于拉丁字母且主要表音。作为法语词汇型克里奥尔语，其多数词汇词源来自法语，但语法与法语差异显著，数标记 -yo 与限定标记 -la、-a、-nan、-an 均后置于名词，动词不发生屈折而由前置标记 te、ap、pral 等表达时体态。该语言长期处于双语并存格局，法语仍被视为更有声望的变体，本土推动平等地位的努力尚未完全实现均势。

尽管使用人口进入全球前 100 位，Kreyòl 在语言学与计算两方面仍严重欠缺资源。Joshi 等将其列为零类语言，与 2,000 余种语言同属技术覆盖盲区，可用无标注数据极少。口语转写语料稀缺是直接瓶颈，已有克里奥尔语口语库多为小规模，英语词汇型仅约 20 小时，法语词汇型毛里求斯克里奥尔语新近发布小库，加勒比地区约 80 小时电话与朗读语料及约 20 小时朗读旧库，瓜德罗普与马提尼克语料更小。句法标注同样薄弱，海地语依存树库长期仅 144 句约 3,400 词元，新近圣经来源扩展至 3,314 句 300,000 词元以上，但口语日常覆盖仍不足。

#### 计算进展与电台档案来源

计算侧近期出现转机，Havard 等 2025 年提出仅用 Kreyòl 数据从零预训练的 wav2vec2 与 data2vec 模型，并在朗读与电话自发语料上微调，但进展尚未充分融入语言学研究。Radio Haiti 电台档案为弥合缺口提供契机，该台 20 世纪 70 年代由记者接手后以 Kreyòl 广播为主并捍卫民主，档案覆盖 20 世纪 70 年代至 21 世纪初新闻、圆桌、演讲、社论及街头自然访谈，记录重大历史与日常言谈，发言人从记者知识分子到普通市民，社会背景与语体多样。

原始档案藏于杜克大学图书馆，完整馆藏逾 5,000 条录音约 2,400 小时，其中约半数专属 Kreyòl，其余以法语或法语与 Kreyòl 并用为主，间有少量英语与西班牙语。本工作仅取 Kreyòl 子集约 2,900 条录音，原始时长 1,377 小时 32 分，语音活动检测后为 1,165 小时 17 分，说话人重叠仅 19 小时 21 分 55 秒，平均每文件约 5.7 位说话人，切分约 1,230,670 段，每段平均约 3 秒。

#### 语料定位与多层研究价值

本文贡献是以专用语音识别大规模转写该档案，构建 1,300 余小时自动转写口语库并附加通用依存词性标注，同时提供词级与字符级时间对齐及置信度分数以便筛选可靠片段。为保障高质量研究，作者从高置信片段抽取约 50 小时音频与标注，声称存放于 Zenodo 并采用开放表格与标注格式，支持音系、形态、句法、语义、语码转换、流利度及微观历时等多层研究，首次为 Kreyòl 提供大规模可检索口语参照。

相较法语 ESLO 逾 700 小时约 10,000,000 词与 Orféo 164 小时 3,500,000 词元的口语参照，本库以电台自然广播与田野街访为主，兼顾多年份连续覆盖与说话人多样性。尼日利亚皮钦语口语树库逾 9,200 句约 140,000 词元的规模表明口语依存标注可行而稀缺，本库以自动词性层先行，为后续依存与语码混合标注留下接口，使形态能产性、句法变异与微观历时得以在同一声音证据上展开。

### 从电台磁带到可检索语料的总体流水线与年代覆盖

与直接复用多语模型相比，本工作实质增量是全量采用 Kreyòl 专用模型做大规模转写，并在转写之上叠加三层可用性设计，保留原始录音而替换人工转写为自动流程。信号规格统一为 16 kHz 16 位单声道，原文披露先做语音活动检测 VAD 与说话人日志以剔除非语音与噪声并划分说话人，再送入识别。词表仅含海地克里奥尔语学院认可字母，空格符明确作为词边界，全部转写、切分与标注均围绕该离散字符集展开，未披露编码帧率与特征维度。

以 1 秒 Kreyòl 新闻语句为例，输入为 16,000 个采样点组成的单通道波形，经检测切出有效语音段并归属说话人后进入 data2vec 编码器得到帧级表示，再经联结时序分类 CTC 解码输出字符序列，空格切分为词。解码同时保留每帧与预测字符的映射，词内映射稳定而空格处因前后音素能量被迫对齐到空格而不可靠。随后在同一时间轴上计算语句、单词与字符 3 级置信度并调用词性标注器附加句法层，最终落盘为表格与标注文件，原文未披露帧移与每帧维度故无法还原确切张量形状。

为理解公开子集是否覆盖足够时间跨度，下图按年份展示全部录音与抽样子集的个数分布，蓝色为总数，红色斜线为抽样，横轴为年份与未知年份，纵轴为录音个数。阅读时先看整体从早期稀疏到后期密集的形态，再看红色抽样在 1987 年至 2003 年及未知年份的落点，判断历时研究的年份代表性。

[![原论文 Figure 1：Distribution of number of recordings per year for the whole corpus (blue) and for the sampled…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-1.png)

*论文图 1：按年份统计的录音总数与公开高质量抽样子集分布，蓝色为全部，红色斜线为抽样（原论文 Figure 1）。*

像素显示未知年份蓝色柱最高，标注总数 558 个，其中红色抽样 39 个，2000 年前后亦为高峰，2000 年总数 479 个中抽样 17 个，1996 年总数 426 个中抽样 16 个，而 1957 年至 1980 年代初多数年份不足 100 个且抽样多为个位数。抽样红色斜线集中在 1987 年至 2003 年，兼顾质量与年份跨度，但早期与 1992 年至 1994 年低谷覆盖薄弱，使用时需注意年代不均对微观历时结论的约束。

### 转写对齐与熵置信度如何标记可靠片段

转写采用 Havard 等 2025 年的 data2vec 模型，报告词错误率 WER（词错误率）为 33.7%，字错误率 CER（字错误率）为 21.0%。同一测试上微调的 XLSR 模型为 35.5% 与 21.5%，多语 MMS 系列更高达 60% 以上与 30% 以上，因而专用模型为当前最优选择。预训练池逾 2,000 小时，含朗读、电话自发、田野调查及网络视频，其中 Radio Haiti 本身约占 70%，微调仅用 Haiti-CMU 与 IARPA-Babel 并以联结时序分类 CTC 为损失，文本归一到学院字母。

为看清时间对齐与置信度如何同时呈现，下图为 ELAN 界面示例，顶部为波形与 3 段语句切分，中部为单词与字符两层切分，下部为字符、单词与语句 3 级置信度黄条及通用依存词性标注。阅读时沿时间轴对比同一词在三层的切分与分数，重点观察错转处的低分标记。

[![原论文 Figure 2：Example alignment viewed in ELAN. Sections that are incorrectly transcribed (e.g.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-2.png)

*论文图 2：在 ELAN 中查看的语句单词与字符三级对齐及置信度黄条示例，错转处分数偏低（原论文 Figure 2）。*

像素中第一段语句与第三段语句各词置信度多在 0.96 以上，而第二段语句中 no 仅 0.776，字符级约 0.70，显著低于邻词 wi 的 0.984 与 franse 的 0.953，语句级亦从 0.980 与 0.988 跌至 0.931，与图注 no 代替 nan 的错转对应。词边界由空格符界定，前后音素能量被迫归入空格导致边界对齐不可靠，而词内字符对齐稳定，背景音乐、歌唱、重叠与噪声下转写与对齐均不可信，需依赖分数过滤。

置信度直觉是对数几率 \(z_t\) 经柔性最大化转为概率 \(p_t\) 后，用熵 \(H_t\) 衡量每帧不确定性，段内多帧平均熵除以词表对数做归一，再用 1 减去该值得到分数 \(C_i\)，熵越高分数越低。对语句、单词与字符 3 级分别按各自起止帧平均，可得黄条所示 3 级分数。推理为离线整段解码，保留帧到字符映射后生成表格 CSV 与 JSON，再经脚本转为 ELAN 的 EAF 与 Praat 的 TextGrid，含说话人、年份与时长元数据，原文未披露延迟、吞吐与显存。

### 词性标注器的跨语料训练与口语适配过程

词性标注采用通用依存词性集 UPOS，标注器基于 Guiller 2020 年的 BERT 解析实现，以 XLM-RoBERTa-large 嵌入为底座。训练用较大的 UD-Haitian-Creole-Adolphe，含 3,314 句逾 300,000 词元，来源为圣经相关文本，开发集用 UD-Haitian-Creole-Autogramm，含 144 句约 3,400 词元，覆盖圣经、文学与新闻书面语，领域与口语存在落差。

为适配口语，作者另取一个完整录音共 394 句 7,778 词元，涉及 5 位说话人，先校对约 2,500 词元按通用依存指南兼顾口语调整作为开发集调参，最优配置达 81.3% 的词性准确率。再用该模型预标注剩余数据以加速人工校对全部 7,800 词元级样本，最终在新标注样本上重训得到口语化模型，报告整体准确率达 88.7%，较初始设置提升显著。

#### 模型分工与口语适配过程

该组合中通用依存标签集负责提供跨语言可比的句法类别，BERT 解析实现负责给出面向依存结构的标注骨架，多语大嵌入负责提供已见法语与多语言分布的字符与词表示，口语小样本负责把书面偏置拉向广播口语。搭配原因在于圣经书面语规模虽大却缺少自发断裂、缩合与混用，单靠书面训练无法覆盖街访与演播室话语，故需以一个未纳入公开 50 小时的完整录音做二次适配。新增作用是得到可直接标注全库转写的口语化模型，使大尺度句法初探不再依赖书面外推。

执行上先以圣经大库训练、以书面小库调参，锁定最优配置后预标注口语样本，人工校对反哺重训。训练目标为预测 UPOS 标签，重训后模型用于自动标注全库所有转写。切分沿用语音活动检测的语句单元，未经人工控制，后续需研究更适合高变切分的策略，语句边界流变仍会传导至标注。

#### 类别表现与误差来源

开发评估显示内容词名词 0.90、动词 0.91、代词 0.94 可靠，功能词介词 0.88、限定词 0.89、助动词 0.95 亦强，形容词 0.75、从属连词 0.77、数词 0.80 易混淆，X 类 0.40 主要为训练少见的假起与断裂，专有名词召回仅 0.69。法语混用、外来词缺席训练词表，加之口语拼写变体与大小写不一致，进一步拉低稀疏类别，自动标注可支撑大尺度句法初探但须谨慎使用低分项。

上述分工使高频骨架类别保持稳定，而低频与开放类别暴露词表与正字法缺口。混用与借词在训练中缺席，语音缩合与大小写摇摆又制造同一词形多种写法，模型易在形容词与数词之间、专有名词与普通名词之间摇摆。论文因此把该层定位为首个可用的 Kreyòl 口语大尺度句法层，而非可直接引用的终判，其价值在于提供可筛选、可复核的初标，便于后续依存与历时工作在此基础上收窄误差。

### 五十小时高质量子集的规模构成与人工验证结论

评测公平性建立在沿用 Havard 等的测试划分并保持训练、验证与测试无内容泄漏，公开子集亦尊重原划分以便可比。置信度有效性在测试集上以句级分数对字错误率做相关与回归检验，人工转写与词性验证则从公开测试部分按时间顺序抽取多句连续呈现，单次会话限 2 小时并记录每项耗时与浏览次数，全部为离线整段转写而非流式，误码方向越低越好而准确率越高越好。

#### 总量构成与置信度筛选有效性

下表为语料总览 Table 1 的全局部分，列出全库与公开子集及其训练、验证与测试划分的录音数、说话人数、原始时长、语音活动检测后时长与说话人重叠时长。抽样对应将公开发布的高质量部分，时长单位为小时与分钟，重叠以小时分钟秒计，可据此判断有效语音占比与重叠稀少程度。

| Set | Num. | Num. | Raw | VAD | Overlap |
| --- | --- | --- | --- | --- | --- |
|  | Recordings | Speakers | Duration | Duration | Duration |
| Full corpus | 3054 | 1429 | 1377h:32m | 1165h:17m | 19h:21m:55s |
| Sampled (All) | 217 | 223 | 59h:27m | 49h:15m | 0h:07m:12s |
| Sampled (train) | 186 | 195 | 49h:20m | 40h:54m | 0h:05m:44s |
| Sampled (val) | 10 | 20 | 4h:06m | 3h:24m | 0h:00m:18s |
| Sampled (test) | 21 | 36 | 5h:59m | 4h:56m | 0h:01m:09s |

全库共 3,054 个录音，1,429 位说话人，原始 1,377 小时 32 分钟经检测后为 1,165 小时 17 分钟，重叠仅 19 小时 21 分钟 55 秒，平均每文件 5.79 位说话人，1,230,670 个片段共 13,158,884 词元，平均段长 3 秒，每段约 10.69 词元。公开子集共 217 个录音，223 位说话人，原始 59 小时 27 分钟对应有效 49 小时 15 分钟，重叠仅 0 小时 7 分钟 12 秒，训练、验证与测试分别占 186、10 与 21 个录音，有效时长分别为 40 小时 54 分钟、3 小时 24 分钟与 4 小时 56 分钟，重叠稀少符合广播访谈特性。

为验证分数能否筛选可靠片段，下图按等宽置信度分箱展示句级字错误率分布，横轴为 0.65 至 1.0 的置信度区间，纵轴为 0.0 至 1.0 的字错误率，蓝色小提琴示分布，另标均值、中位数与上下四分位及虚线回归拟合，括号内为每箱样本量，阅读时对比箱间位置下移与宽度收窄。

[![原论文 Figure 3：Violin plots showing the distribution of CER by binned sentence-level confidence.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-3.png)

*论文图 3：按句级置信度分箱的字错误率小提琴分布，置信度越高误差越低，虚线为模型拟合（原论文 Figure 3）。*

像素显示随置信度升高，小提琴主体、中位数与均值同步下移，最高箱 0.95 至 1.0 含 4,690 句并集中于低误差，0.90 至 0.95 含 3,051 句次之，而 0.65 至 0.70 仅 4 句且误差集中于 0.40 以上，0.70 至 0.75 仅 12 句。单侧相关 Pearson r 为 -0.48，Spearman ρ 为 -0.57，Kendall τ 为 -0.42，均 p 小于 1e-16，分数逻辑回归系数 β 为 -15.29，置信度提升 0.10 对应错误几率下降约 78%，支撑按分筛选，但低分箱样本极少使尾部估计不稳。

#### 人工抽检偏差与形态演变示例

下表为人工评估 Table 2 的性别与音乐部分，统计百余项抽检中标注者判断的说话人性别及是否含背景音乐与歌唱，另设无法判断选项。标注者可前后回看并跳过纯音乐段，性别、音乐与歌唱三项均含无法判断选项，可据此观察公开子集抽检的人口代表性与声学干扰比例。

| Sex/Gender | Count |
| --- | --- |
| Female | 6 |
| Male | 149 |
| N/A | 0 |

抽检 155 项中剔除首尾训练与回忆项后 152 项纳入耗时分析，平均词错误率为 16%，字错误率为 7%，每项平均 44 秒共 1 小时 52 分钟，平均浏览 1.7 次，需修改时升至 1 分钟 22 秒，多数无需改动。性别 149 项判为男性，仅 6 项为女性，4 项含背景音乐，无歌唱，1 项歌唱无法判断。同一 155 句的词性验证准确率为 82.5%，助动词、代词、限定词、动词与名词 F1 在 0.84 至 0.96 之间，形容词、数词与专有名词仅 0.25 至 0.64，X 类为 0.0，切分依赖检测模型且未人工控制。

为示例语料的语言学用途，下图展示事件名词后缀在 1973 年至 2003 年间的相对频率演变，左图按词元计数，右图按词型计数，图例含 ad、aj、man、ir、ans 与 ay 6 个后缀，阅读时对比粉色 man 与绿色 aj 在两侧的位置及尖峰年份。

[![原论文 Figure 4：Relative frequency evolution of the Event-denoting suffixes, in Tokens (left) and Types (right)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/eb331dd978d8/figure-4.png)

*论文图 4：事件名词后缀在多年间的相对频率演变，左图按词元计数，右图按词型计数（原论文 Figure 4）。*

像素显示粉色 man 线在词元与词型两侧长期居首，绿色 aj 线多居次席，左图 1984 年粉线出现约 0.0017 的尖峰，右图 2003 年粉线升至约 0.0024 的最高点。词元中 aj 占比不高但词型覆盖广，表明可接多种词干，支撑派生形态生产力讨论。该示例仅呈相对频率随年份波动，未做显著性检验且早期年份样本稀疏，历时推断需结合置信度与年份不均谨慎解读。

### 高置信度抽样的偏差边界与复现使用前提

人工验证仅招募到一位外部专家，具克里奥尔研究学士学位，为马提尼克克里奥尔语母语者并接受过 Kreyòl 正式训练与职业实践，两变体相近可互通但仍有差异。抽检全部取自高置信测试片段，评估反映窄部高质量尾部，含音乐而歌词非 Kreyòl 却被转写的情形未被覆盖，作者亦承认此类片段稀少但在评估中代表不足，低分段真实误差被系统性低估。

性别偏态显著，抽检几乎全为男性，虽全库男性本就居多但抽检比例可能夸大失衡，女性、儿童及多样口音覆盖不足。内容上政治议题因电台民主抗争史而偏多，日常新闻、圆桌与街头访谈虽有收录但分布不均，法语与 Kreyòl 混用、法语借词、语音缩合与拼写变体在训练词表中缺席，专有名词与缩合变体易错，切分完全依赖检测模型而未经人工控制，语句边界流变进一步影响标注。

#### 抽检构成与代表性边界

转写抽检共 155 条，平均词错误率 16% 与字错误率 7%，剔除首尾训练与回忆项后以 152 条统计耗时，平均每条 44 秒、回看 1.7 次，共计 1 小时 52 分，需改动者平均 1 分 22 秒。性别归属中 149 段判为男性、6 段判为女性，4 段含背景音乐，未见歌唱言语。标注者反映多数转写无需改动，错误集中于专有名词，模型常把 gen yon 转写为口语缩合 gon，折射训练转写偏置。

论文明确指出该抽检仅覆盖高置信尾部，音乐歌词非 Kreyòl 却被转写、低分段噪声与重叠语音在评估中缺席，男性高度集中亦可能放大失衡。档案年份跨度从 20 世纪 70 年代至 21 世纪初并含未知年份，政治内容因电台史而偏多。全库共 3054 条录音 1429 位说话人，原始时长 1377 小时 32 分，检测后为 1165 小时 17 分，重叠为 19 小时 21 分 55 秒，上述分布使评估反映的是可发布 50 小时中最顺滑的部分，而非全库平均难度。

#### 发布形态与后续方向

公开发布部分原始时长 59 小时 27 分，检测后 49 小时 15 分，重叠仅 7 分 12 秒，共 217 条录音 223 位说话人，其中训练部分 186 条 195 位，验证部分 10 条 20 位，测试部分 21 条 36 位，并沿用转写模型的训练、验证与测试划分以避免内容泄漏。根目录分设原始波形、ELAN 对齐、表格与 JSON 文本及元数据 4 类，元数据记录说话人、年份与时长，每类再按划分存放，并提供转制实用脚本。抽样兼顾置信度最高、重叠最小与年份跨度，为优先校对提供抓手。

对齐方面空格对应边界不可靠，词内对齐相对稳定，语句、单词与字符 3 级分数以黄条显示，误转如 no 与 nan 处分数走低，便于语音学聚焦词内高分段。语料以开放表格与 JSON 分发并可转制为 ELAN 与 Praat 常用格式，帧级字符映射保留语音与符号对应，便于定位特定词与音段。形态示例追踪 -aj、-ay、-ad、-man、-ir、-ans 在 1973 年至 2003 年的词例与词型相对频率，-aj 词例不多而词型覆盖广，回应了克里奥尔语有无派生形态的旧争。后续工作指向依存树、语码转换与更大规模人工校对，以在现有 50 小时之外释放更多可靠内容。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，16 位单声道，语音活动检测后有效时长约 1,165 小时，公开子集有效时长约 49 小时 15 分钟，平均片段时长约 3 秒，延迟与 RTF 原文未披露
- **训练与评测数据**：训练与评测涉及 Radio Haiti 约 3,054 个录音 1,377 小时，公开子集 217 个录音 59 小时，语音识别预训练逾 2,000 小时含朗读电话田野与网络视频，微调用 Haiti-CMU 与 IARPA-Babel，词性训练用 UD-Haitian-Creole-Adolphe 3,314 句与 Autogramm 144 句及口语适配 394 句，划分沿用原训练验证测试无泄漏
- **算力与训练耗时**：原文披露使用 Grid5000、CaSciModOT 与 IDRIS 通道，分配号 2024-AD011014940，未披露 GPU 型号数量与训练耗时，推理硬件原文未披露
- **核心超参数与配置**：语音识别采用联结时序分类 CTC 损失，词表限学院认可字母，优化器学习率批大小层数维度原文未披露，词性标注以 XLM-RoBERTa-large 嵌入微调预测 UPOS，最优开发准确率 81.3% 而重训后 88.7% ，温度与损失权重原文未披露
- **推理速度与部署开销**：离线整段解码生成字符词与三级置信度及词性标注，再转存表格与标注格式，RTF 延迟吞吐显存与参数量原文未披露
- **开源产物与协议状态**：论文声称 50 小时音频与标注存放于 Zenodo，DOI 为 10.5281/zenodo.17818122，录音沿用 CC BY-NC-SA 4.0 而标注同许可，声称提供转换脚本，本次资源核验未确认可达，代码权重数据公开状态原文未披露
- **附录与补充材料要点**：原文称词性标注完整实验结果将在终版附录给出，本次证据未包含，许可限制失效案例与证明原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 6.1/10 | 技术严谨 7.1/10 | 实验充分 5.7/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 7.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.241`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.241/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.241.pdf)
- DOI：`10.18653/v1/2026.lrec-1.241`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：筛选3054个录音共1377小时并按原训练验证测试划分抽取约50小时公开子集防泄漏，为首个千小时级Kreyòl口语参考资源。

- 核心优势：专用data2vec以33.7%词错率低于同集XLSR的35.5%与MMS高达60%，且句子级置信度与字符错率强负相关并经GLM量化。

- 核心优势：提供话语词字符三级熵置信度与口语适配UD词性标注及多格式元数据，支撑可筛选高可靠片段的历时形态句法研究。

- 主要短板：仅单名马提尼克母语者复核全部标签且评估限最高置信155条，149比6性别失衡与非Kreyòl歌词缺代表限制外推。

- 主要短板：紧邻空格声学帧被强制对齐致词界对齐必然不可靠且话语切分完全依赖VAD未经人工控制，低频类别建模不足。

- 主要短板：全量1377小时未随文开放且未发现可验证官方HTTPS资源URL，仅50小时子集经Zenodo DOI开放，无独立代码仓库与新权重。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
