---
title: "Nos_Brais-GL: A FAIR Galician TTS Corpus for Neural Speech Synthesis"
date: 2026-11-28
draft: false
description: "针对加利西亚语高质量合成语料稀缺问题，论文构建约 18 小时单男声开放语料 Nos_Brais-GL 并以 VITS 与 Matcha-TTS 验证，主观听测显示 VITS 自然度达 3.74 分接近既有女声库最佳水平，代价是合成与真音差距扩大且 UTMOSv2 客观排序与人耳判断倒挂。"
tags: ["数据集构建", "主观评测", "语音", "语音合成"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "加利西亚语男声开放语料 Nos_Brais-GL 的设计改进与双模型验证"
paper_digest_original_title: "Nos_Brais-GL: A FAIR Galician TTS Corpus for Neural Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.771"
paper_digest_workbench_source_sha256: "118ee1e1d3000d86364254b5dce11d0f272937e92afa6c09c8d618e03b93df3f"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.771/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.771.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音合成"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对加利西亚语高质量合成语料稀缺问题，论文构建约 18 小时单男声开放语料 Nos_Brais-GL 并以 VITS 与 Matcha-TTS 验证，主观听测显示 VITS 自然度达 3.74 分接近既有女声库最佳水平，代价是合成与真音差距扩大且 UTMOSv2 客观排序与人耳判断倒挂。"
paper_digest_reader_sections: [{"heading":"加利西亚语语音合成的语料瓶颈与既有女声库的句式短板","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Nos_Brais-GL 语料流程全景与三版波形的技术规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"说话人优选与文本均衡：感知打分与音素覆盖设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双架构验证训练：字形输入与 VITS 和 Matcha-TTS 配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主观听测显示 VITS 自然度领先而合成差距扩大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"客观代理指标倒挂诊断：UTMOSv2 跨语种失配","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与小语种选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Instituto da Lingua Galega"],"name":"Adina Ioana Vladu"},{"affiliations":["Instituto da Lingua Galega","Centro Singular de Investigación en Tecnoloxías Intelixentes Universidade de Santiago de Compostela"],"name":"Antonio Moscoso Sánchez"},{"affiliations":["Instituto da Lingua Galega","Departamento de Electrónica e Computación"],"name":"Carmen Magariños"},{"affiliations":["Instituto da Lingua Galega"],"name":"María Perez Lago"},{"affiliations":["Instituto da Lingua Galega"],"name":"Elisa Fernández Rei"}]
paper_digest_abstract_sha256: "24ddca7e6e43c67bae3ab4f0c740642e18d5ddb42cd5a8170871a472489c7eeb"
paper_digest_sidecars: {"citation.bib":{"sha256":"97783a0500a46d776d65e689c6a28db96346cf87ead2e38910b49b3cc1948066","url":"/audio-research-portal/client/papers/2026-11-28/conference-63390c4f25920b25fb365950/citation.bib"},"citation.json":{"sha256":"7a5c2771b7204455367e52af91a4c12e31cce247dcd442e38a5fdedf4f208997","url":"/audio-research-portal/client/papers/2026-11-28/conference-63390c4f25920b25fb365950/citation.json"},"citation.ris":{"sha256":"1135e366c7a4b624db946e7f00fba1e697289e68f5a964402606dfcbb03ac031","url":"/audio-research-portal/client/papers/2026-11-28/conference-63390c4f25920b25fb365950/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c3ff0403fa17cb35d1a117397ed94ae0eda21cbd953da3a82e5780af10e7dba5","url":"/audio-research-portal/client/papers/2026-11-28/conference-63390c4f25920b25fb365950/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.771"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.771"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.771"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.771/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.771.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bd8ba2e3028ccb8233f3e318fab55db8252ebff89c90f21a528539e19fc9bd46"
paper_digest_api_reader_plan_sha256: "51aba1381a821b558e2e140ac1a56ca12df6a3c74d9caa5c46dabe00b7b3863c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2d223ed70023bf74756d0fc63fe5f3a4f825d3e19e0535ef352c7b49c8cd78bb"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "37202a7a9a8800bdb8c44894a6c5ead9c69b2fd10b90dd9ad001a369fb56f0d8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "75522e56ad2d8fdc7ae7ff17440320b3a2aeee301cac2e7fa79e27923f3aaf06"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3dfa466ef112ebbfaf94151d2d949412883646dd7e3d7c7f3a364b71d26cb8f8"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 加利西亚语男声开放语料 Nos_Brais-GL 的设计改进与双模型验证

> 英文题目：*Nos_Brais-GL: A FAIR Galician TTS Corpus for Neural Speech Synthesis*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.771`
> DOI：`10.18653/v1/2026.lrec-1.771`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.771/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.771.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Adina Ioana Vladu：Instituto da Lingua Galega
- Antonio Moscoso Sánchez：Instituto da Lingua Galega；Centro Singular de Investigación en Tecnoloxías Intelixentes Universidade de Santiago de Compostela
- Carmen Magariños：Instituto da Lingua Galega；Departamento de Electrónica e Computación
- María Perez Lago：Instituto da Lingua Galega
- Elisa Fernández Rei：Instituto da Lingua Galega

## 📌 核心摘要

**问题与瓶颈：** 加利西亚语属于低资源语言，文本资源相对较好而语音技术明显落后，缺乏可公开复用的高品质文本到语音语料。已有女性单说话人语料 Nos_Celtia-GL 存在句式失衡、感叹与祈使句不足、数字与程式化短语词汇重复以及特定语音语境覆盖不足的问题，而男性声音资源更为稀缺。根本困难在于同时保证录音室级音质、音素与双音素覆盖、陈述与疑问及感叹等韵律多样性、现行正字法与当代用法的代表性，并满足可查找、可访问、可互操作、可重用与开放许可要求。

**核心思路与方法架构：** 与女性前作相比，增量在于新建男性单说话人语料并系统修正文本失衡，同时保留严格的语言学筛选与录音室录音标准。文本先经 Cotovía 前端规范化为字素表示，再分别送入端到端 VITS 模型或非自回归 Matcha-TTS 声学模型加 HiFi-GAN 声码器，最终输出 48 kHz 波形。语料共 16,121 句，正文统计为 168,320 词，摘要写作 168,000 词，约为 18 小时，经 37 名语言学与语音技术专家从清晰度与可懂度、发音准确性、愉悦度、自然韵律与总体评分五个维度选出最优男声，客观上保持约每秒 2.8 词的稳定节奏与 172 Hz 平均基频，并提供原始、剪辑去口噪加首尾 600 ms 静音、归一化至 -10 dBTP 三个版本。

**关键实验与核心代价：** 在 21 句未见挑战集与 34 名听众的 5 点平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 评测中，真人录音质量为 4.65 分、自然度为 4.37 分，VITS 合成质量为 3.99 分、自然度为 3.74 分，Matcha-TTS 合成质量为 3.89 分、自然度为 3.38 分，自然度上 VITS 显著高于 Matcha-TTS 而质量差异在 95% 置信水平下不显著。客观自然度预测器 UTMOSv2 (越高越好 ↑) 给出真人 3.66 分、VITS 3.22 分、Matcha-TTS 3.55 分，排序与主观感知完全相反，论文将其归因于以英语数据为主的训练失配。主要代价是疑问、感叹与省略句拉低了整体合成得分，VITS 与真人的合成差距为质量 0.66 分、自然度 0.63 分，大于女性语料的对应差距，作者认为仍需针对该语料调参。

**适用边界与深读导览：** 结论仅在标准加利西亚语男性朗读体、录音室干净条件与字素输入下成立，未覆盖自发对话、情感变化、噪声远场、多说话人与实时部署约束。需要复核文本领域构成、音素统计、录音版本矛盾与双模型评测细节时，可查阅下方方法概述、实验结果与细节详述对应小节，并结合 Zenodo 与 Hugging Face 发布的音频与模型对照试听。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 加利西亚语语音合成的语料瓶颈与既有女声库的句式短板

神经语音合成的输入是字符序列，输出是连续波形，中间需要建模时长、音素衔接与语调起伏。近年自然度与可懂度的跃升，一方面来自注意力模型与神经声码器对复杂分布的拟合能力，另一方面依赖音素丰富、韵律多变的录音语料。对于加利西亚语这类资源较少语言，缺少此类语料直接限制了稳健系统的构建，论文把这一矛盾作为起点。

为补齐缺口，圣地亚哥德孔波斯特拉大学牵头联合加利西亚地方政府发起 Proxecto Nós 计划，目标是建设加利西亚语语言资源生态。计划遵循 FAIR 数据原则，强调可查找、可获取、可互操作与可复用，并与加泰罗尼亚语 Projecte AINA 计划、巴斯克语 GAITU 计划、瓦伦西亚语 VIVES 计划汇入国家层面的 ILE-NIA 协作，进而衔接 ALIA 公共智能基础设施。

加利西亚语文本资源相对扎实，语音技术仍显薄弱。早期开放工作包括 Cotovía 系统与约 21 小时多说话人数据集 CRPIH_UVigo-GL-Voices 。团队随后推出单女声大库 Nos_Celtia-GL 数据集，并在 Hugging Face 平台发布神经模型与 Nós-TTS 网页界面。该女声库暴露 3 类短板，句式分布失衡而感叹与祈使稀少，数字与固定表达词汇重复，特定音素语境覆盖不足，直接影响韵律建模的泛化。

论文要解决的核心问题，是如何在更小规模下做出方法更严的单男声高质量语料。新库 Nos_Brais-GL 定位为女声库的互补而非简单扩充，目标是在保持录音室技术标准的同时，系统改善句式平衡、音素覆盖与语言自然度。语料约 18 小时，共 16,121 句，摘要称约 168,000 词，正文精确为 168,320 词，为后续双架构验证提供统一基准。

### Nos_Brais-GL 语料流程全景与三版波形的技术规格

与 Nos_Celtia-GL 女性库相比，新库保留了文本筛选方法与感知评测框架，替换了三处核心设计。第一是重构句式配比，补足疑问尤其是感叹与混合类型。第二是新增 500 单字发音词典子库与约 1,500 句文学增强句，专补特定双音子与韵律语境。第三是压缩总规模至 16,121 句，依据是 13,000 句已可获得高质量结果的先验证据，以此降低时间与经济成本。文本域覆盖议会 780 句、电视广播 1,239 句、词典 652 句、口语档案 1,224 句、新闻构造 4,151 句、混合 6,075 句、文学 1,500 句与发音词典 500 单字，加总恰为 16,121 句。

#### 录音规格与单秒信号追踪

录音在专业录音棚受控声学条件下完成，话筒为单心形 NEUMANN U-87 话筒，工作站使用 Pro Tools 软件，后期使用 Izotope Rx 软件修整。分发为 48 kHz （采样率单位） 、16 位 PCM WAV （波形音频格式） ，模数转换按 48 kHz 、24 位设置。单次录制时长为 2.5 小时至 5 小时，按说话人需求安排休息。语言学家实时监听文本与朗读对应、发音准确与韵律连贯，偏差标注并在必要时返工重录，最终呈现噪声极低、强度与基频稳定的约 18 小时数据。

教学示例：取 1 秒 48 kHz 单声道语音为例，共 48,000 个采样点。流程按序为第一，文本挑选与正字法校订，第二，录音棚采集为高分辨率波形，第三，实时监听标注与返工保证一致性，第四，后期生成三版波形，原始版保留完整录制，剪辑版去除口唇杂音与呼吸并补 600 ms （毫秒） 首尾静音，归一化版按 -10 dBTP （分贝真峰值） 定标可直接用于训练，第五，字形文本经 Cotovía 前端归一化后与波形配对送入声学模型。原文未披露帧长步长、梅尔维度与码本结构，追踪到此止于波形层级，不虚构张量形状。

#### 句式配比的改进方向

下表对比两库句式分布，直接体现新库为补足疑问与感叹所做的配比调整。句式对韵律建模至关重要，疑问上扬与感叹起伏若样本稀少，模型难以学到稳定模板。阅读时注意表头百分号适用于整列数值，第二行补充说明两库名称，重点看陈述句下降与疑问感叹上升的相对关系，而非孤立单格。

| Sentence type | Nos_Brais- | Nos_Celtia- |
| --- | --- | --- |
|  | GL (%) | GL (%) |
| Declarative | 67.07 | 80.28 |
| Interrogative | 15.02 | 12.06 |
| Exclamative | 11.51 | 4.3 |
| Containing ellipsis | 3.05 | 2.5 |
| Mixed type | 3.35 | 0.78 |

新库陈述句占比由 80.28% 降至 67.07% ，疑问句由 12.06% 升至 15.02% ，感叹句由 4.3% 升至 11.51% ，含省略与混合类型亦有提升。在所有占比上升的类型中，感叹句增加的百分点最多，说明文学增强与混合挑选主要补在表现力最弱的环节。句长设计以 10 词至 11 词为中心近似高斯分布，兼顾 2 词至 5 词短句、6 词至 15 词中句与 16 词至 26 词长句，并刻意超配一词句以保证极短发音建模。

### 说话人优选与文本均衡：感知打分与音素覆盖设计

理想说话人需兼顾职业经验、嗓音稳定与标准加利西亚语能力，要求发音准确、语调自然、节奏稳定且耐久。由于语音演员群体对智能语音项目信任不足，初选 4 人中一人为非职业声音，一人因个人原因退出，最终 3 人在相同录音棚条件下试读兼顾音素丰富与韵律多变的短句。37 位语言学与语音技术专家使用 FOLERPA 在线感知实验工具，从清晰可懂、发音准确、愉悦度、自然韵律与总体评分 5 维打分，选出综合最优者作为录制者。

#### 感知打分与声学核验

下面堆叠柱图汇总 3 位候选人的 5 维平均分，横轴为说话人 1 至说话人 3 ，纵轴为 0 分至 25 分，图例自下而上为清晰度、发音、愉悦度、语调与总体评分。阅读时先看每段内标注的单维分数，再看整柱总高度代表的 5 维之和，注意总高度并非单项满分，而是五项相加的视觉比较，重点比较说话人 1 是否在发音与语调领先。

[![原论文 Figure 1：Voice talents’ scores for the five dimensions under evaluation: clarity, pronunciation,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-1.png)

*论文图 1：三位候选说话人五维感知得分堆叠比较，重点看发音与语调领先者（原论文 Figure 1）。*

像素显示说话人 1 5 段分别为清晰度 4.11 分、发音 4.47 分、愉悦度 3.87 分、语调 4.29 分与总体 3.86 分，总和最高。说话人 3 次之，5 段为 4.15 分、3.87 分、3.92 分、3.77 分与 3.95 分，清晰度略高于说话人 1 但发音与语调落后。说话人 2 5 段为 3.43 分、3.42 分、3.04 分、3.13 分与 2.85 分，全部最低且总高度明显最矮。声学核验显示当选者语速约 2.8 词每秒，停顿清晰，平均基频 172 Hz 为 3 人最高，7 个元音开闭对立分明，问句语调符合加利西亚语特征。

#### 音素与双音子覆盖

下表给出音素与双音子统计，列为类别、种类数、总数、最大绝对频次与每千次归一化频次。文本经 Cotovía 转写后用专用脚本统计，区分重读与非重读元音并计入句首句末停顿。阅读时先看种类与总数反映的规模，再看最大频次与归一化频次反映的偏态，重点理解补充子库如何保证长尾双音子仍有足够样本。

| Unit | Count | Total | Max a.fr. | Max n.fr. |
| --- | --- | --- | --- | --- |
| Phonemes | 38 | 823,261 | 64,076 | 77.83 |
| Diphones | 947 | 806,351 | 10,906 | 13.53 |

全库含 38 种音素共 823,261 个，947 种双音子共 806,351 个，最高频音素出现 64,076 次，折合每千次 77.83 次，最高频双音子出现 10,906 次，折合每千次 13.53 次。99.75% 双音子出现至少 30 次，98% 音素出现超过 5,000 次，辅以 CorpusCrt 工具与发音词典 500 单字子库保证每双音子最低 30 例，证实音素丰富性既来自规模也来自针对性设计。

### 双架构验证训练：字形输入与 VITS 和 Matcha-TTS 配置

验证选用两类代表性架构，分别对应成熟端到端与高效新路线。VITS 为全端到端框架，联合优化基于条件变分自编码器与归一化流的声学模型和对抗声码器 HiFi-GAN 声码器，以 Transformer 编码器提取语言特征，以随机时长预测引入节奏变化。Matcha-TTS 为非自回归编码器解码器结构，经最优传输条件流匹配学习从高斯噪声到声学特征的常微分方程映射，以类 U-Net 解码器快速生成梅尔谱，再经同一 HiFi-GAN 声码器合成波形。

2 模型均采用字形输入，文本归一化由 Cotovía 前端处理。VITS 训练 1,300 轮，使用 Adam 优化器，学习率 0.0001 ，批大小 48 。Matcha-TTS 训练 4,000 轮，同样使用 Adam 优化器，学习率 0.0001 ，批大小 32 ，遵循作者默认超参配置。原文未披露损失权重、温度系数与模块冻结边界，梯度同时更新声学模型与声码器联合部分，冻结细节无从核对。

评测集为训练未见的 21 句，按句式分层抽取，含 14 句陈述、4 句疑问、1 句感叹与 1 句省略，另有 1 句高复杂自发语音作为最难情形，内容涉及旋转陀螺游戏的感叹与反问。每位听众随机评测 15 条，每条件 5 条，条件为原始录音、VITS 合成与 Matcha-TTS 合成，顺序随机。34 位参与者中 29 位为母语者，5 位为高水平使用者，20 位为语音技术用户，3 位为领域专家，采用 1 分至 5 分质量与自然度双量表。客观侧辅以 UTMOSv2 预测，该模型为 VoiceMOS 挑战 2024 第一赛道 T05 个系统，结合图像预训练谱特征与自监督语音特征。

推理侧原文未披露自回归或分块流式方式、前瞻窗口、缓存策略、采样步数与延迟指标。评测采用离线整句合成后集中听测，不涉及实时交互。显存占用、RTF （实时系数） 与 TTFA （首音频延迟） 均未报告，部署选型无法从本文直接推断时延代价，只能确认训练与合成流程可复现至波形层级。

### 主观听测显示 VITS 自然度领先而合成差距扩大

公平性前提为同库、同前端与同测试集。2 模型均在 Nos_Brais-GL 全库上训练，输入均为经 Cotovía 归一化的字形，测试均为上述 21 句未见句。指标方向均为越高越好，主观为 1 分至 5 分的 MOS （平均意见分） 质量与自然度，客观为 UTMOSv2 （自然度预测模型） 预测分。主观报告 95% 置信区间，听测规模 34 人，每人 15 条，随机化呈现以抵消顺序效应。参数量、码率与因果流式对比原文未披露，比较限定于离线合成质量。

#### 主观听测的排序与差距

下面柱图并列 3 条件的质量与自然度，横轴为原始录音、VITS 与 Matcha 3 种方法，纵轴为 1 分至 5 分的 MOS ，蓝色为质量，橙色为自然度，柱顶标注均值，竖线为 95% 置信区间。先看同色柱高排序，再看同组内蓝色是否高于橙色，最后比较两合成模型间差距是否超出区间重叠，以此判断自然度领先是否显著而质量差异是否可忽略。

[![原论文 Figure 2：MOS results for quality and naturalness, including 95% confidence intervals, for the original…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-3.png)

*论文图 3：三条件质量与自然度主观均值及 95% 置信区间，蓝色为质量橙色为自然度（原论文 Figure 2）。*

像素显示原始录音质量 4.65 分，自然度 4.37 分，均为最高。VITS 质量 3.99 分，自然度 3.74 分。Matcha 质量 3.89 分，自然度 3.38 分。3 组内质量均高于自然度。自然度上 VITS 明显高于 Matcha ，质量上两者置信区间重叠，原文称差异在 95% 置信水平下不显著。VITS 自然度与女性库最佳模型的 3.74 分持平，质量略低于该库的 4.19 分，换算的合成差距为质量 0.66 分与自然度 0.63 分，大于女性库的 0.18 分与 0.36 分，挑战性句式被指为拉低总体分的可能原因。

#### 带基线的数字汇总与未胜出项

为便于对照 3 条件双维度与客观预测，下表汇总主观质量、主观自然度与 UTMOSv2 预测自然度，分数越高越好，客观列仅有自然度预测。主观来自 34 人听测均值，客观来自同一批波形的模型预测，两者样本对齐可直接比较排序是否一致。阅读时先看行内质量是否高于自然度，再看列内 3 条件排序，最后聚焦客观列是否复现主观列的领先关系。

| 评测条件 | 主观质量 MOS | 主观自然度 MOS | UTMOSv2 预测自然度 |
| --- | --- | --- | --- |
| 原始录音 | 4.65 | 4.37 | 3.66 |
| VITS 合成 | 3.99 | 3.74 | 3.22 |
| Matcha-TTS 合成 | 3.89 | 3.38 | 3.55 |

跨行看，真音在两主观维度全面领先，VITS 在主观自然度领先 Matcha ，主观质量两者接近。客观列排序与主观自然度倒挂，Matcha 客观最高而 VITS 客观最低，提示神经代理不可直接替代人耳。未胜出项明确，Matcha 自然度落后且需针对本库调参，质量差异不显著，21 句中小样本与高难度自发句可能放大方差，原文亦指出 2 模型均需进一步超参调优。

### 客观代理指标倒挂诊断：UTMOSv2 跨语种失配

客观评测选用 UTMOSv2 个模型，该模型在英语为主的 BVCC 数据集与 SOMOS 数据集上训练，融合图像预训练谱表示与自监督语音声学特征，专为高质量合成自然度预测设计。论文用其预测同批 21 句的 3 条件样本，期望客观排序复现主观排序。若复现失败，则说明跨语种校准不足，而非合成本身逆转，诊断价值正在于此。

下面单色柱图只评自然度，横轴为原始录音、VITS 与 Matcha 3 种方法，纵轴为 MOS ，三柱均为浅蓝，柱顶标注预测均值。阅读时先记三柱高低顺序，再与上一节主观自然度排序对照，重点看最高柱是否易主以及真音是否被低估，同时注意纵轴上限与主观量表不同，不可直接跨图比绝对值。

[![原论文 Figure 3：Objective naturalness scores predicted by UTMOSv2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/a8eb33a93423/figure-2.png)

*论文图 2：UTMOSv2 预测的三条件自然度对比，排序与人耳听测倒挂（原论文 Figure 3）。*

像素显示原始录音 3.66 分，VITS 3.22 分，Matcha 3.55 分，排序为原始大于 Matcha 大于 VITS ，与上一节主观自然度排序完全倒挂。模型把真音与 VITS 压得明显低于人耳评分，却把 Matcha 抬至高于人耳评分。论文将其归因于严重跨语种失配，模型主要见过英语数据，未见加利西亚语音素与韵律特征，校准不良导致预测不可靠。

缺失的消融使归因受限。论文未做音素输入对比字形输入、未做时长预测开关、未做数据量由 13,000 句至 16,121 句的增益曲线，也未报告方差与显著性之外的失效分布。高复杂自发句与疑问感叹句被点名为挑战类型，但未按句式拆分 MOS ，无法定位哪类句式拖累最大。工程含义是小语种场景下英语训练的神经代理不可单独作为选型依据，必须配母语听测。

### 假设边界、复现核对与小语种选型建议

结论成立依赖四项假设。单一男声、录音棚朗读、标准加利西亚语与受控文本域，覆盖议会、媒体、词典与口语档案的书面与转写口语，不含自发对话、噪声、电话信道与多说话人混叠。发音以七元音开闭对立与精准辅音实现为基准，韵律以陈述疑问感叹的规范读法为基准，方言与接触变体不在保证范围内。

未验证的部署条件包括流式合成、长文本连贯、数字缩写全读规则的泛化、儿童与老年音色迁移，以及跨方言与双语码切换。约 1,500 句文学增强虽补特定语境，仍属朗读而非真实自发，极端口语化与情感表现不在评测集内。延迟、吞吐与功耗未测，实时产品需另行压测。

复现核对需区分三件事。数据集经 Zenodo 平台与 Hugging Face 平台公开，含原始、剪辑与归一化三版波形及 CSV 元数据，许可为 CC BY 4.0 国际版，需署名可改编再分发。模型权重在 Hugging Face 平台提供 VITS 与 Matcha-TTS 两版，网页界面可公开试用对照合成与真音差异。训练代码是否开源原文未明确，超参仅给轮数、优化器、学习率与批大小，硬件与随机种子未披露，直接复训需自行补齐环境。

选型建议上，若需开放许可的加利西亚语男声基线，新库是当前方法最透明的选择，可与女性库 Nos_Celtia-GL 数据集互补构建双声系统，或与多说话人旧库搭配扩展覆盖。若追求自然度上限，优先复现 VITS 配置并针对疑问感叹调参，而非仅凭客观分选择 Matcha 模型。质量监控必须以母语者听测为准，神经代理仅作调试参考，附录缺失时以许可与伦理章节为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：录音 48 kHz 采样，16 位 PCM WAV 分发，模数转换 48 kHz 24 位，单心形 NEUMANN U-87 话筒，Pro Tools 采集与 Izotope Rx 后期，剪辑版含 600 ms 首尾静音，归一化版按 -10 dBTP 定标，约 18 小时共 16,121 句，原文未披露帧长步长与梅尔维度及实时系数
- **训练与评测数据**：文本 16,121 句共 168,320 词，覆盖议会 780 句电视广播 1,239 句词典 652 句口语档案 1,224 句新闻构造 4,151 句混合 6,075 句文学 1,500 句与发音词典 500 单字，评测为 21 句未见集含 14 陈述 4 疑问 1 感叹 1 省略加 1 高复杂自发例，听测 34 人每人 15 条
- **算力与训练耗时**：原文未披露计算硬件型号数量与训练耗时，仅给出训练轮数与批大小，推理硬件与显存占用未披露，录音棚与监听人力配置有说明但非计算资源
- **核心超参数与配置**：字形输入经 Cotovia 前端归一化，VITS 训练 1,300 轮 Adam 学习率 0.0001 批大小 48，Matcha-TTS 训练 4,000 轮 Adam 学习率 0.0001 批大小 32 遵循作者默认配置，声码器均为 HiFi-GAN，损失权重与冻结边界原文未披露
- **推理速度与部署开销**：原文未披露实时系数延迟吞吐与显存开销，仅说明离线整句合成后每人随机评测 15 条且每条件 5 条，部署时延代价无法直接推断
- **开源产物与协议状态**：语料经 Zenodo 与 Hugging Face 公开并提供三版波形与 CSV 元数据，模型权重在 Hugging Face 提供 VITS 与 Matcha-TTS 两版，网页界面可公开试用，许可为 CC BY 4.0 需署名，训练代码是否开源原文未明确
- **附录与补充材料要点**：原文无独立附录，许可见第 5 节伦理见第 7 节，参考文献列出 Cotovia 与 CorpusCrt 及 UTMOSv2 来源，失效类型指向疑问感叹省略与高复杂自发句但未按句式拆分汇报

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.6/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.771`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.771/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.771.pdf)
- DOI：`10.18653/v1/2026.lrec-1.771`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：经37名语言学与语音技术专家五维感知筛选最优男声，并以每秒2.8词与172Hz基频及七元音对立客观验证保证清晰自然。

- 核心优势：16121句多领域文本经Cotovía转写统计达38个音素与947个双音素，其中99.75%双音素至少30例，覆盖数量可核对。

- 核心优势：以VITS与Matcha-TTS双架构对照加34人质量自然度MOS，并保留UTMOSv2排序反转负结果诊断英语训练跨语言失配。

- 主要短板：录音位深同文并写48kHz16位PCM与模数板24位且Zenodo包写24位未解释，正文168320词与摘要168000词存在出入。

- 主要短板：21句测试中感叹与省略等关键类型各仅1句，未报告可懂度或词错率，图注称含95%置信区间却未给数值且跨不同听众直比女性语料绝对MOS。

- 主要短板：未披露训练验证划分、损失权重、调度、模型层数维度及硬件时长解码设置，复现边界不清。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
