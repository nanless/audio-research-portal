---
title: "When Can You Prune Your Network? A Study of Intermediate Neurons in Multilingual Speech Parsing"
date: 2026-12-01
draft: false
description: "论文追问端到端语音解析中三个中间神经单元是否必要，提出删除它们的简化架构，以三语 12% 参数削减持平或超越基线，证明冻结时中间单元可桥接表示差距，代价是低资源偏置与标点漏识仍限制解析。"
tags: ["端到端学习", "多语言", "语音识别", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "何时可以剪掉中间网络：多语语音解析中的表示差距与简化架构"
paper_digest_original_title: "When Can You Prune Your Network? A Study of Intermediate Neurons in Multilingual Speech Parsing"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2132"
paper_digest_workbench_source_sha256: "d916e5cc8b0e953145b0615a673444de4fa32d67b6cb9d2a7dfd8fc2c1dcaf5b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2132/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2132.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文追问端到端语音解析中三个中间神经单元是否必要，提出删除它们的简化架构，以三语 12% 参数削减持平或超越基线，证明冻结时中间单元可桥接表示差距，代价是低资源偏置与标点漏识仍限制解析。"
paper_digest_reader_sections: [{"heading":"从波形直接生成句法树：任务内涵与自发语音难点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"基线与简化架构全览：删掉了什么与保留了什么","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"帧均值词向量与双仿射解析：为何可省去中间变换","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据规模与训练冻结设计：四套语料与两阶段规模实验","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"简化架构能否持平基线：三语主结果与数据量效应","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"冻结表示差距与语言特有现象：文本对照、中间层与标点","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的部署条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Minnie Kabra"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Benjamin Lecouteux"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Maximin Coavoux"}]
paper_digest_abstract_sha256: "14d6b08408341e77e3309b642b984378880a21fcffa45c160baf339b6bcfd664"
paper_digest_sidecars: {"citation.bib":{"sha256":"beebdcad2098c0537193164304893ceec4ea858286ef75a3a71f32bfb18b64aa","url":"/audio-research-portal/client/papers/2026-12-01/conference-eadea7fa7293e87ffe7e35e9/citation.bib"},"citation.json":{"sha256":"f266d5ec0db400c534abe49becbf151b419e0e60734401d54e14b8321dc98fbc","url":"/audio-research-portal/client/papers/2026-12-01/conference-eadea7fa7293e87ffe7e35e9/citation.json"},"citation.ris":{"sha256":"d301fc21774c28caaacb2022ec67da8a7c4f2f1f7dd83cae409041787a8344e3","url":"/audio-research-portal/client/papers/2026-12-01/conference-eadea7fa7293e87ffe7e35e9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3ffe4dd9ae1e9a062978608fc5ae3209f5a85251e982a5b60f376894957aae57","url":"/audio-research-portal/client/papers/2026-12-01/conference-eadea7fa7293e87ffe7e35e9/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2132"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2132"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2132"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2132/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2132.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6f657f17ac88f6365199bb400839db0a12fe8834d5d6d0fed078b4aef5c1417f"
paper_digest_api_reader_plan_sha256: "b79d295fe74f442ba3a9b654ce442758612cf7b6b17e0e8a2279747f57409e72"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9b71be51986c24b18353d7c3e2314f1ddb9d64feacd6fc75a3eaab487be119a3"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "49be4ed0098d39603a29b2aee1facc5310ac930dbbcfec5f8e955f1a2e798d98"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "73a814d967da33c8d5a9cbea0cc6caacee2ec0e315dd67dd539cf3609c0ad77e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "390048218a3d3d05f181e2490d53ece372a8adc6a5729d700e39c2c1c7bafc2b"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"setting","id":"setting.multilingual","label":"多语言"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "端到端学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 何时可以剪掉中间网络：多语语音解析中的表示差距与简化架构

> 英文题目：*When Can You Prune Your Network? A Study of Intermediate Neurons in Multilingual Speech Parsing*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2132`
> DOI：`10.18653/v1/2026.findings-emnlp.2132`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2132/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2132.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Minnie Kabra：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Benjamin Lecouteux：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Maximin Coavoux：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France

## 📌 核心摘要

**问题与瓶颈：** 端到端语音解析以原始语音波形为输入，同时输出词转写序列与依存句法树，树中包含词形、词性序列、词引理与依存弧及关系标签。现有 Wav2Tree 路线在预训练语音编码器与依存解析器之间插入 3 组中间神经网络单元，即前馈特征编码器、基于词边界的长短期记忆词嵌入器与双向长短期记忆上下文编码器，带来额外训练开销，而其必要性未经系统检验。根本困难在于表征失配，当编码器冻结时，其表征仍面向自监督预训练目标优化，并未对准解析任务，作者称之为表征鸿沟；当编码器与解析器联合微调时，编码器自身已可向任务对齐，中间单元可能冗余。这一问题在自发语音中更突出，Naija、Slovenian 与法语口语语料包含修正、停顿与中断等现象，与朗读语料差异明显，低资源条件下解析精度长期不理想。

**核心思路与方法架构：** 与最接近基线的实质差异是删除全部 3 组中间单元并保留语音编码器、联结时序分类层与双仿射解析器，参数量减少 12%。沿单条样本看，原始波形 s 先经 Wav2Vec2 编码得到帧序列 F(1)，维度为帧数 ℓ 与特征维 f 的矩阵，联结时序分类（Connectionist Temporal Classification，CTC）直接在 F(1) 上做字符级预测并经贪心解码得到转写与帧到词映射。为获得词表示，不再经长短期记忆建模，而是对同一词边界内所有帧向量做均值池化得到固定维向量，序列直接送入双仿射图解析器预测词性、未标记依存与标记依存。为验证表征鸿沟，作者另设文本对照，用预训练文本编码器替代语音编码器，对比联合微调与冻结编码器下有无中间长短期记忆单元的表现，并用线性中心核对齐度量表征相似度。整个简化架构以语音识别与解析多任务目标端到端训练，编码器参与更新，属离线整句处理，未主张流式或严格因果约束。

**关键实验与核心代价：** 在 Naija、Slovenian 与法语 ParisStories 测试集上，简化架构与基线 Wav2Tree 的词错率（Word Error Rate，WER，越低越好 ↓）基本持平，而标记依存准确率（Labeled Attachment Score，LAS，越高越好 ↑）在 Slovenian 上从 37.7 变为 38.9，在 ParisStories 上从 50.9 变为 53.3，在 Naija 上从 62.7 变为 61.8，略低于基线。文本对照显示，冻结文本编码器且无中间单元时 LAS 在 3 个语料上分别为 51.5、40.9 与 44.8，加入长短期记忆单元后分别变为 74.6、55.4 与 62.9，明显回升并接近联合微调水平，中心核对齐相似度也从 17%、21% 与 23% 提高到 44%、32% 与 34%。使用编码器中间层替代顶层时解析保持稳定，Naija 用 21 层时 LAS 为 61.3，Slovenian 用 18 层时为 40.7，ParisStories 用 11 层时为 54.2，同时参数减少 12% 到 24%，Naija 训练耗时从 676 分钟变为 403 分钟，推理耗时从 25 秒变为 20 秒。本文无人工主观听测，仅用自动指标与代理相似度，未出现主客观背离可讨论。

**适用边界与深读导览：** 结论成立前提是自发口语依存树库与联合微调条件，覆盖 Naija 约 6.78 小时训练语音、Slovenian 约 4.88 小时、ParisStories 约 1.34 小时及 Orféo 122.1 小时扩展实验，未覆盖英语 Switchboard 等大规模电话对话，超参数搜索仅限学习率。Slovenian 上流水线文本解析的 LAS 为 50.9，高于端到端的 38.9，说明端到端优势并非普遍成立，Naija 标点分割标注的负结果也表明音频中无对应声音的符号难以识别。欲深究公式与消融细节，可查阅下文方法概述中的式 1 至式 8 与架构对比，以及实验结果中端到端对照表与冻结文本对照表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从波形直接生成句法树：任务内涵与自发语音难点

端到端语音解析要求模型只听声音就同时给出转写文本与依存句法树，输出包含词形切分、通用词性、中心词指向与依存关系标签，与先识别再解析的两步做法不同，任务直接面对自发对话中的口误重复、中断重叠与韵律边界模糊，句法树仍是语言学分析与口语文献记录的重要依据，自然语料的稀缺使高质量语音解析器具有方法价值。

为建立直观印象，可先观察 Naija 语料中的一棵依存树示例，图中自左向右排列词形序列，下方另有两行分别标注词性与词元，弧线上标有依存关系，重点观察首部大括号包裹的修正结构与分隔符的依附方式，理解口语不流利现象如何被编码为树节点与弧。

[![原论文 Figure 1：Dependency parsing tree from the NaijaNSC treebank.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-1.png)

*论文图 1：Naija 语料依存树示例，展示修正结构、词性与词元三行标注及依存弧关系（原论文 Figure 1）。*

该树对应英文大意为阿拉斯加胡椒粉惊呆了，首行词形为 { Ala~ || # Alaska Pepper } just shock // ，第二行词性为 X X X X PROPN NOUN X ADV VERB X ，第三行词元为小写形式，弧标签包含 dep 、reparandum 、flat 、nsubj 与 advmod ，顶部纵向箭头标示 root 指向 shock ，花括号表示含误起的修正序列，|| 表示重述分隔，# 表示短暂停顿，// 表示语调单元边界，这些符号在声音中并无清晰对应，给识别与解析带来额外负担。

已有 Wav2tree 架构在语音编码器与解析器之间插入 3 个中间神经单元，虽能变换表示却增加训练开销，其必要性尚未得到系统检验，冻结编码器时预训练表示停留于预训练目标，与句法目标之间存在表示差距，而联合微调可能已使编码器对齐，低资源条件下 Naija 克里奥尔语与 Slovenian 语的预训练覆盖有限，识别偏置与对齐误差会进一步传导至句法评价。

### 基线与简化架构全览：删掉了什么与保留了什么

基线包含语音编码器、识别模块与解析模块 3 个部分，中间依次串联前馈特征编码器、词嵌入长短时记忆网络与双向长短时记忆网络，简化架构删除这 3 个中间块，参数量减少 12% ，保留 wav2vec2-xls-r-300m 24 层用于 Naija 与 Slovenian 语，以及 Speech_Large_fr_114K 16 层用于法语 ParisStories ，识别仍用字符级联结时序分类加贪心解码，解析仍用双仿射图解析器，原文未披露采样率与帧步长细节。

对比两套流程可先看架构总图，上半为基线下半为简化，左侧均为波形输入与表示抽取框，右侧上为识别分支下为依存解析分支，虚线表示识别得到的词边界回传至词嵌入计算，观察重点是中间蓝色方块的去留，以及语音编码器输出是经过变换还是直连到后续模块。

[![原论文 Figure 2：Comparison of the original architecture (Pupier et al., 2024) and our proposed architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-2.png)

*论文图 2：基线与简化架构流程对比，上为保留三个中间块，下为直连与帧均值替代（原论文 Figure 2）。*

像素显示基线中语音编码器先接前馈特征编码器，再分两路分别进入 Softmax 与联结时序分类得到转写，以及进入长短时记忆网络得到词向量，随后经双向长短时记忆网络进入解析器输出通用词性、中心词与依存关系，简化图中语音编码器直接分两路，一路进入识别分支，另一路按词边界对帧取均值得到词嵌入后直送解析器，省去 3 个蓝色中间块，虚线回传路径保持不变。

以 1 秒语音为例追踪张量流，第一步语音编码器将原始波形映射为 F(1) ，形状为 ℓ 帧乘 f 维，ℓ 为帧数 f 为表示维度，具体数值原文未披露，第二步联结时序分类直接对 F(1) 逐帧预测字符，贪心解码合并重复并由分隔符切分得到转写与帧到词映射，第三步对每个词区间内所有帧向量求均值得到音频词向量序列，第四步双仿射解析器对该序列预测词性与依存弧，全程联合优化识别与解析目标。

### 帧均值词向量与双仿射解析：为何可省去中间变换

#### 中间单元删减分工

删除前馈特征编码器的依据是自监督变换器已通过自注意力建模跨帧依赖，帧表示本身已含上下文，无需再经三层前馈变换，删除词级长短时记忆网络的依据是同一编码器输出已融合词内帧间信息，对区间内帧求均值即可得到稳定词向量，替代按帧序列递推的做法，删除双向长短时记忆网络的依据是联合微调已使编码器表示面向句法目标调整，额外上下文编码不再带来增量价值。

原架构在语音编码器与识别之间放置特征编码器，在识别与词向量之间放置单向递推，在词向量与解析器之间放置双向递推，分别对应原文式 1 至式 5 的变换链条，简化架构以 \(F^{(1)}\) 直接送入联结时序分类，再对每词起止帧内向量求均值得到音频词嵌入，对应式 6 至式 8，在所用超参下参数量下降约 12%，该删减不改变语音编码器与双仿射解析器的主体分工，只减少中间可学习变换。

#### 从波形到依存树的执行过程

词向量构造细节是先由字符级联结时序分类给出每帧字符，空白符与空格符用于区分词界，解码示例显示法语转写的未合并序列中含有空白与空格标记及词序号，映射给出每词起止帧下标，同一词内全部帧向量取均值后作为该词的音频嵌入，该操作无可学习参数，误差可直通回语音编码器，推动声学表示向句法可分方向调整，边界质量直接决定后续解析输入的切分稳定性。

识别侧以字符为粒度逐帧标注，贪心解码在语音工具包解码基础上修改，一次输出单条转写与帧到词的映射，并据此提取每词起止帧，解析侧采用双仿射图解析器，对词向量经弧与标签打分，同时输出词性、未标注依存与有标注依存，训练以识别与解析多任务目标联合优化，以减少两任务间的误差传导，推理先得转写与边界再解析，并按原文程序对预测与真实序列做对齐后评分。

#### 条件判断与代理对照

解析模块对词向量序列分别经弧与标签多层感知机打分，输出通用词性、未标注依存与有标注依存三项指标，训练采用识别与解析多任务目标，推理先得到转写与边界再解析，属于两步串接而非自回归逐词生成，语音编码器在奈贾语与斯洛文尼亚语采用多语预训练声学模型，在法语采用 114,000 小时法语数据预训练的模型，文本对照采用大规模多语文本编码器，原文未披露延迟与显存占用，效率增益主要体现为训练时间缩短与参数量下降。

上述取舍隐含一个条件判断，当语音编码器与解析器联合微调时表示已对齐，中间单元冗余，当编码器被冻结而解析器单独训练时，冻结表示停留于预训练目标，与句法目标存在差距，此时中间单元可能起到桥接作用，这一判断无法直接在语音上验证，因语音编码器必须经目标语言微调，后文用冻结文本编码器作代理对照加以检验。

### 数据规模与训练冻结设计：四套语料与两阶段规模实验

编码器选用 wav2vec2-xls-r-300m 处理 Naija 与 Slovenian 语，法语选用 Speech_Large_fr_114K，文本对照选用 xlm-roberta-large，超参统一为 80 轮、批大小 4、识别学习率 0.00005、其余部分 0.0003、优化器 AdamW，按开发集选最优检查点在测试集报告，工具基于 SpeechBrain 实现，全部实验在 NVIDIA H100 NVL 96 GB 上完成，总预算为 800 GPU 小时，解析器均为双仿射图解析器，基线结果来自原实现。

4 套语料的规模差异是理解结论前提的关键，训练集时长从 1.34 小时到 122.1 小时跨越两个数量级，树数量与说话人数同样悬殊，下表列出每套语料训练、开发与测试三部分的时长、树数与说话人数，可对照观察低资源与大语料的划分方式，注意 ParisStories 说话人数原文记为 N/A，Orféo 超过 2,000 人，时长单位均为小时。

| Dataset | Section | Duration | Trees | Speakers |
| --- | --- | --- | --- | --- |
|  | Train | 6.78h | 7,268 | 67 |
| Naija | Dev | 0.87h | 990 | 10 |
|  | Test | 0.91h | 972 | 11 |
|  | Train | 4.88h | 3,474 | 464 |
| Slovenian | Dev | 0.67h | 400 | 80 |
|  | Test | 0.99h | 358 | 36 |
|  | Train | 1.34h | 1,265 |  |
| ParisStories | Dev | 0.58h | 640 | N/A |
|  | Test | 0.59h | 631 |  |
|  | Train | 122.1h | 158,778 |  |
| Orféo | Dev | 11.57h | 15,000 | 2000+ |
|  | Test | 11.62h | 15,000 |  |

表中 Naija 训练集为 6.78 小时 7,268 棵树 67 位说话人，Slovenian 训练集为 4.88 小时 3,474 棵树 464 位说话人，ParisStories 训练集仅 1.34 小时 1,265 棵树，Orféo 训练集达 122.1 小时 158,778 棵树，开发与测试集量级对应较小，这种不均衡决定了规模实验选择 Naija 与 Orféo 两套语料，斯洛文尼亚语料另经去噪与强制对齐修正以改善语音与转写错位，标点处理后统一去除以避免识别漏检传导。

规模实验将训练数据切为 20%、40%、60%、80% 与 100% 五档，第一阶段直接运行简化架构，第二阶段先用 100% 数据得到预微调识别模型并冻结语音编码器，再加中间长短时记忆网络单元训练解析器，冻结设置的词错误率基本恒定，从而隔离数据量对解析本身的影响，动机是识别精度直接决定解析输入质量，中间层实验另取开发集最优层同时供给识别与解析以检验效率与精度的权衡。

### 简化架构能否持平基线：三语主结果与数据量效应

评测采用词错误率越低越好，通用词性准确率、未标注依存分数与有标注依存分数越高越好，依存指标需在预测序列与金标准序列对齐后计算，基线与简化架构超参完全一致，基线来自原实现，串接对照用简化架构编码器转写加文本解析器，需两套预训练模型参数量约为简化的 2.75 倍，金标准转写作为理想上界，任务不涉及听感主观评分故无人工听测对照。

主结果表按 Naija、Slovenian 与 ParisStories 分三块列出基线、简化全层、简化中间层、串接对照与金标准 5 类，列包含所用层数、有无中间单元、词错误率、三项句法指标与参数量，箭头标示越低或越高越好，加粗表示端到端范围内最优，下划线表示统计显著，可先纵看简化相对基线的变化再横看串接对照与金标准的差距，中间层行对应开发集最优层的测试集表现。

| Model | Wav2Vec2 Intermediate NN WER ↓ UPOS ↑ UAS ↑ | LAS ↑ | Parameters |
| --- | --- | --- | --- |
| Baseline W2T | 24 layers yes 31.4 77.8 70.2 | 62.7 | 315Mw+13Mi+4.5Mp |
| Simplified W2T | 24 layers no 31.8 79.1 69.1 | 61.8 | 315Mw+5Mp |
| Simplified W2T | 21 layers no 31.5 78.5 68.5 | 61.3 | 278Mw+5Mp |
| PIPELINE | 24 layers no 31.8 77.9 68.0 | 61.2 | 315Mw+5Mp+559Mr |
| GOLD | - no 0.0 96.9 88.0 | 83.9 | 559Mr+5Mp |
| (a) Evaluation on the Naija-NSC treebank. |  |  |  |
| Model | Wav2Vec2 Intermediate NN WER ↓ UPOS ↑ UAS ↑ | LAS ↑ | Parameters |
| Baseline W2T | 24 layers yes 33.2 73.0 46.6 | 37.7 | 315Mw+13Mi+4.5Mp |
| Simplified W2T | 24 layers no 33.0 76.8 45.7 | 38.9 | 315Mw+5Mp |
| Simplified W2T | 18 layers no 34.3 76.7 47.4 | 40.7 | 240Mw+5Mp |
| PIPELINE | 24 layers no 32.9 80.2 56.3 | 50.9 | 315Mw+5Mp+559Mr |
| GOLD | - no 0.0 97.8 74.9 | 71.3 | 559Mr+5Mp |
| (b) Evaluation on the Slovenian treebank. |  |  |  |
| Model | Speech_large_fr Intermediate NN WER ↓ UPOS ↑ UAS ↑ | LAS ↑ | Parameters |
| Baseline W2T | 16 layers yes 38.2 72.1 58.4 | 50.9 | 313Mg+13Mi+4.5Mp |
| Simplified W2T | 16 layers no 37.6 73.6 59.9 | 53.3 | 313Mg+5Mp |
| Simplified W2T | 11 layers no 38.1 73.5 60.7 | 54.2 | 250Mg+5Mp |
| PIPELINE | 16 layers no 37.5 71.7 55.9 | 48.7 | 313Mg+5Mp+559Mr |
| GOLD | - no 0.0 96.1 76.4 | 71.9 | 559Mr+5Mp |

Naija 基线有标注依存为 62.7%，简化全层为 61.8% 略降 0.9 个百分点，词错误率 31.4% 与 31.8% 基本持平，Slovenian 基线 37.7% 简化 38.9% 有所回升，ParisStories 基线 50.9% 简化 53.3% 提升且通过显著性检验，除 Slovenian 外端到端优于串接对照，Slovenian 串接对照 50.9% 明显高于端到端，金标准达 83.9%、71.3% 与 71.9%，下图进一步展示数据量对两项指标的影响，横轴为数据划分纵轴为分数，星形圆点三角叉形分别代表两套设置下的识别与解析，可对照观察爬升与平稳的差异。

[![原论文 Figure 4：Scaling training data across 2 setups - Endto-End (Baseline) and Frozen ASR - as described in…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-4.png)

*论文图 4：Naija 与 Orféo 在五档数据量下识别与解析分数的变化趋势（原论文 Figure 4）。*

像素显示 Naija 基线解析圆点从约 47% 升至约 61%，冻结解析叉形从约 54% 升至约 59%，基线识别星形从约 41% 降至约 31%，冻结识别三角恒定在约 31% 附近，Orféo 基线解析从约 57% 升至约 63%，冻结解析在约 62% 附近基本平稳，基线识别从约 43% 降至约 35%，冻结识别恒定在约 35% 附近，表明冻结识别后解析增益在 9 小时至 10 小时后减弱，Naija 在 80% 前仍爬升而 Orféo 趋平，差异源于总量不同，冻结设置隔离了识别精度变化的影响。

### 冻结表示差距与语言特有现象：文本对照、中间层与标点

为检验中间单元何时起作用，改用文本解析作代理对照，输入均为金标准转写，编码器为冻结或微调的文本模型，中间是否加入长短时记忆网络单元构成 4 种组合，语音编码器因必须经目标语言微调而无法直接冻结，这一代理设计可分离表示差距的影响，评价仍用有标注依存分数，相似度度量另用线性中心核对齐比较冻结与微调表示的接近程度。

下表列出 3 套语料在联合微调无单元、联合微调有单元、冻结无单元与冻结有单元 4 种设置下的有标注依存分数及参数量，加粗表示分段最优，可先看微调段两行差异再看冻结段两行跃升，注意冻结直连参数量仅含解析器部分，单元行参数量增加中间单元开销，数值与参数量符号按原文如实记录。

| Text parsing architecture | Intermediate NN | LAS | LAS | LAS | # of parameters |
| --- | --- | --- | --- | --- | --- |
|  | (LSTM) | (Naija) | (Slovenian) | (ParisStories) | (fine-tuned) |
| Joint fine-tuning | no | 83.9 | 71.3 | 72.0 | 559Mr+5Mp |
| Joint fine-tuning + LSTM | yes | 81.7 | 66.1 | 69.8 | 559Mr+5Mp+16Mi |
| Frozen pre-trained text model | no | 51.5 | 40.9 | 44.8 | 5Mr |
| Frozen pre-trained text model + LSTM | yes | 74.6 | 55.4 | 62.9 | 5Mp+16Mi |

从微调段看，无单元在三语均高于有单元，冻结直连则明显走低，加单元后明显回升并接近微调水平，冻结直连参数量仅含解析器部分而加单元需额外开销，跨行对比可见单元在微调时无增益而在冻结时缩小差距，未胜出项为微调加单元与冻结直连，这一分工表明联合微调已使编码器对齐下游任务，而冻结时需中间变换承接适配。

#### 冻结文本对照与表示相似度

为进一步比较冻结表示与微调表示的接近程度，需要观察编码器输出与中间单元输出的差异，比较基准为联合微调无单元的编码器输出，对照对象分别为冻结直连的编码器输出与冻结加单元的中间单元输出，度量采用线性中心核对齐，基于样例对间特征相似衡量两组表示的接近程度，下表列出三语相似度，可对照有无单元的差异。

| Similarity between | CKA | CKA | CKA |
| --- | --- | --- | --- |
| fine-tuned encoder & | Naija | Slovenian | French |
| Frozen encoder without | 17% | 21% | 23% |
| intermediate NN unit |  |  |  |
| Frozen encoder with | 44% | 32% | 34% |
| intermediate NN unit |  |  |  |

相似度上无单元时三语分别为 17%、21% 与 23%，有单元时升至 44%、32% 与 34%，三语一致提升，增幅与冻结加单元后分数回升相互印证，说明中间单元输出更接近联合微调的表示状态，支持中间单元缩小冻结编码器与解析器之间表示差距的判断，未胜出项为冻结直连的低相似度设置，这一搭配原因在于冻结编码器保留预训练目标表示，需可训练变换桥接至解析器。

#### 标点缺失与中间层表现

下图以 Naija 一句话的金标准与预测树对照标点缺失的影响，编号为 WAZL_15_MC_AbiMG__180，上为金标准下为预测，句中含井号、左右括号与尖括号等切分标记，预测缺失其中两类，重点观察括号与尖括号的去留及弧标签变化，横向比较可理解漏识如何传导至解析，并与按标点数量分层的统计相互印证。

[![原论文 Figure 6：Gold and predicted transcription and trees for a Naija utterance (sent_id: WAZL_15_MC_AbiMG__180).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c9450f0d076/figure-6.png)

*论文图 6：Naija 同一句话金标准与预测树的对比，标点缺失导致弧结构变化（原论文 Figure 6）。*

图中上半金标准含井号、左右括号与转义尖括号等标点，下半预测缺失左右括号与尖括号，三项分数均为 72.7，0 至 2 个标点时两类有标注依存均为 66.0，13 个以上标点时分别为 44.0 与 54.0，标点越多漏识越多，中间层 21 层、18 层与 11 层分别为 61.3、40.7 与 54.2，非英语词错误率为 52.5% 高于英语词 24.5%。

### 结论成立的前提、未验证的部署条件与复现核对

#### 统计结论与适用条件

结论依赖联合微调使编码器表示面向句法目标调整这一前提，冻结时表示停留于预训练目标因而需要中间单元桥接，中间层句法保留的解释借用探测研究的发现，标点无增益的解释是识别漏检传导至解析，统计上仅斯洛文尼亚语与法语巴黎故事语料拒绝无差异原假设，奈贾语的 \(p\) 值为 21.6% 不能拒绝，表明小幅下降不具统计意义，适用前提是端到端联合微调与足够时长的目标语言语音。

显著性检验采用非参数符号秩检验，以有标注依存分数为度量，先检验简化与原架构无差异的原假设，斯洛文尼亚语与法语的 \(p\) 值分别为 0.2% 与 3.6%，在 5% 置信水平下拒绝原假设，再检验简化优于原架构的备择假设，对应 \(p\) 值分别为 0.1% 与 1.8%，同样在 5% 水平下拒绝对称分布假设，文本对照中冻结编码器直接解析下降至少 30%，加入长短时记忆单元后回升 15% 至 20%，表示相似度从 17% 至 23% 提升至 32% 至 44%，共同支撑桥接解释。

#### 机制分工与执行过程

简化架构分工为三处去除与直接衔接，语音编码器输出的帧向量不再经过前馈特征编码器而直接进入字符级分类层，词向量不再经由循环单元逐帧组合而取词边界内全部帧向量的均值，上下文表示不再经过双向循环单元对齐而由均值向量直接送入双仿射句法解析器，上述改动对应原文第一至第五式向第六至第八式的替换，参数量减少 12%，训练耗时降至约 60%，推理耗时由 25 秒降至 20 秒，识别精度在 3 套语料上保持稳定。

两阶段数据量实验覆盖约 7 小时奈贾语与约 122 小时法语奥尔费语料，先以简化架构在 20% 至 100% 五档数据上联合微调，观察识别错误率下降与有标注依存分数上升，再以 100% 数据得到的识别模型固定编码器并加入中间单元对齐解析模型，以隔离识别精度对解析的影响，中间层实验则以开发集最优层输出同时供给识别与解析，奈贾语取 21 层，斯洛文尼亚语取 18 层，法语取 11 层，参数下降 12% 至 24%，训练提速 5% 至 9%，串接对照以简化架构识别转写输入文本解析器，金色转写对照以人工转写输入作为理想上限。

#### 未验证边界与复现核对

未验证范围包括超参仅搜索学习率、未评英语电话语料因录音未公开、未测流式延迟与实时率、法语奥尔费语料词错误率偏高与自发讨论及部分子语料录音质量有关、串接做法在斯洛文尼亚语反超的原因尚未解释、中间层保持稳定的机制仍待研究，这些边界限制了结论向其他语种与部署环境的直接推广，未来工作将围绕上述两点展开。

语言特有分析显示奈贾语标点在转写输入时有用而在语音输入时无增益，随真实标点从 0 至 2 个增至 13 个以上，预测标点从 1.9 个增至 12.6 个，有标注依存差距从 0.0 扩大至 10.0，因标点无对应可辨声音而漏识，斯洛文尼亚语经去标点与过滤错位及占位符噪声并以强制对齐修正后评估，非英语词错误率为 52.5%，英语词为 24.5%，反映预训练中相关语言时长有限带来的偏向，训练集切分为 20% 至 100% 五档，冻结识别器下超过 9 小时至 10 小时后增益减弱。

复现需核对编码器名称、80 轮与学习率设置及按开发集选点的流程，耗时上原架构 676 分钟简化架构 403 分钟约为 60%，推理 25 秒对 20 秒，21 层进一步降至 381 分钟，原文脚注提及用于生成过滤后语料的链接，来源状态为未确认，本解读不判断可达性，权重与数据状态原文未披露，耗时与超参细节以原文完整大表为准。

训练统一采用 80 轮、批量大小为 4、识别学习率为 0.00005、其余部分为 0.0003 的自适应权重衰减优化器，奈贾语与斯洛文尼亚语采用 300,000,000 参数多语声学模型，法语采用 114,000 小时法语数据预训练模型，文本对照采用大规模多语文本编码器，均在开发集选最优点后在测试集报告，全部实验在 NVIDIA H100 NVL GPU（96 GB 显存）上完成，总计约 800 GPU 小时，中间层取 21 层与 18 层及 11 层时参数下降 12% 至 24%，训练提速 5% 至 9%。

#### 工程选型含义

工程上低资源端到端可优先采用简化架构以节省约 12% 参数与约 40% 训练时间，冻结编码器场景应保留中间单元，数据超过 9 小时至 10 小时后单纯增加解析训练数据的增益减弱，若转写精度优先且能承担约 2.75 倍参数，斯洛文尼亚语可考虑串接做法，选型时应结合标点漏识与非英语词高错误率的实例进行误差核查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长与码率，语音编码器输出为 ℓ 帧乘 f 维，具体数值未披露，字符级联结时序分类含空白与分隔符，词表示为区间内帧均值，延迟与实时率未披露
- **训练与评测数据**：Naija 训练 6.78 小时 7,268 棵树 67 位说话人，Slovenian 训练 4.88 小时 3,474 棵树 464 位说话人，ParisStories 训练 1.34 小时 1,265 棵树，Orféo 训练 122.1 小时 158,778 棵树，开发与测试划分见主表，语种覆盖尼日利亚皮钦语、斯洛文尼亚语与法语
- **算力与训练耗时**：NVIDIA H100 NVL 96 GB 配合 64 核，总预算 800 GPU 小时，基线训练 676 分钟，简化训练 403 分钟，21 层简化 381 分钟
- **核心超参数与配置**：80 轮，批大小 4 ，识别学习率 0.00005 ，其余部分 0.0003 ，优化器 AdamW ，编码器为 wav2vec2-xls-r-300m 与 Speech_Large_fr_114K ，文本对照为 xlm-roberta-large ，解析器为双仿射图解析器
- **推理速度与部署开销**：参数量基线含语音编码器约 315M 加中间单元约 13M 加解析器约 5M ，简化仅保留编码器加解析器，推理耗时基线 25 秒简化 20 秒，延迟吞吐与显存峰值原文未披露
- **开源产物与协议状态**：正文提及用于生成过滤后斯洛文尼亚语数据的代码链接，本次未完成可达性验证，不作已公开断言，权重、数据与演示的公开状态原文未披露，许可与说明文档覆盖范围未披露
- **附录与补充材料要点**：附录给出超参表、Naija 标点三设置对照、斯洛文尼亚语去噪与强制对齐修正、显著性检验、耗时表及词错误率按英语词表分层结果，并说明未评英语电话语料的原因与超参仅搜学习率的限制

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 5.3/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2132`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2132/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2132.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2132`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：删除全部3组中间单元并以均值池化直连双仿射解析器，参数减少12%且推导自洽。

- 核心优势：三语料基线对照与冻结编码器四条件析因及CKA相似度验证表征鸿沟解释，统计检验完备。

- 核心优势：在H100上实测Naija训练676分钟降至403分钟且推理20秒，中间层进一步降参12%到24%。

- 主要短板：Slovenian流水线LAS为50.9显著高于端到端38.9且趋势相反，原文未解释声学或句法来源。

- 主要短板：仅提供过滤版Slovenian数据生成代码，未见完整端到端训练仓库与微调权重及可验证URL。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
