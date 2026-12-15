---
title: "Does Notation Matter? MusicXML Tokenisation for Symbolic Music Generation and Understanding"
date: 2026-12-14
draft: false
description: "以 26 个自回归与掩码模型控制分词变量，检验 MusicXML 记谱信息在理解探测与生成偏好上相对 MIDI 与 ABC 纯文本的收益与序列更长的代价。"
tags: ["自回归模型", "Transformer", "音乐生成", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "记谱丰富度是否有用：MusicXML 分词 MxlTok 的理解与生成对照"
paper_digest_original_title: "Does Notation Matter? MusicXML Tokenisation for Symbolic Music Generation and Understanding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-371"
paper_digest_workbench_source_sha256: "0e1eb650b16f3b40a3c2af6758cab2208c8efc137b5d038a1fa1d4738f88f429"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_371.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1tKUWsfPuIHRZmSdXOZEM_F3E8pFVuV29&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以 26 个自回归与掩码模型控制分词变量，检验 MusicXML 记谱信息在理解探测与生成偏好上相对 MIDI 与 ABC 纯文本的收益与序列更长的代价。"
paper_digest_reader_sections: [{"heading":"演奏记录与完整乐谱的张力：为何比较三种符号表示","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MxlTok 如何把完整乐谱展平成词元流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声部优先与小节优先、字节对编码与基线分词","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"26 个模型的规模、早停与冻结探测","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"理解探测稳定领先，生成以分布贴近与人工偏好取胜","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、代价与复现前提：更长序列与版权隐忧","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Andrea Poltronieri"},{"affiliations":["University of Padova, Padova, Italy"],"name":"Matteo Spanio"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Simone Chieppa"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Xavier Serra"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Martín Rocamora"}]
paper_digest_abstract_sha256: "ed95e21194b0a0b74b5df3428c41d1016166a92c56503e0579c7ba428acc5cdd"
paper_digest_sidecars: {"citation.bib":{"sha256":"10de6395c0569b1ed200fc70f910c9bc3360ee612b11605fe3198af54132dafc","url":"/audio-research-portal/client/papers/2026-12-14/conference-efb4a65cb7cd6166b5d8794f/citation.bib"},"citation.json":{"sha256":"5d8f8b320c877b7c03fdbe246090614d0db703a2eed118cff48f42115a532235","url":"/audio-research-portal/client/papers/2026-12-14/conference-efb4a65cb7cd6166b5d8794f/citation.json"},"citation.ris":{"sha256":"d5c0b71f0a6c8bf4ed79cbf62d983c251743f9009fc953ff27ccbb5eed6e0b81","url":"/audio-research-portal/client/papers/2026-12-14/conference-efb4a65cb7cd6166b5d8794f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3fa273d2861ed0e0d635ba3dc14fef6188ddac5a94e29cb629c007f49bcb014d","url":"/audio-research-portal/client/papers/2026-12-14/conference-efb4a65cb7cd6166b5d8794f/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-371"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_371.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1tKUWsfPuIHRZmSdXOZEM_F3E8pFVuV29&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d1072dc0add7eca5d749b5a05a30299fe2e9c797f9933316c24df8cc76b669c9"
paper_digest_api_reader_plan_sha256: "51963fe41ae7036ae45652ae812ae0c9129c99a931b15c76aa2110230d61b29b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "021c9a9c957f89559342fc278d7b1a9750acab6d2513fdf9f49920b7f675ae10"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8309a88f88e5b2f533c3679004d38d1c01a10c2878f7f8c1fbbede2624471279"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d77bebf043e0546189d075414cadc9f3285d1f155a755fa52094c537c5479973"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "297520ccbe36b84d3fedec037884d9156b98f31aa9092f50a108edb269514bc0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 记谱丰富度是否有用：MusicXML 分词 MxlTok 的理解与生成对照

> 英文题目：*Does Notation Matter? MusicXML Tokenisation for Symbolic Music Generation and Understanding*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-371`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_371.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1tKUWsfPuIHRZmSdXOZEM_F3E8pFVuV29&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Andrea Poltronieri：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Matteo Spanio：University of Padova, Padova, Italy
- Simone Chieppa：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 符号音乐在演奏记录与乐谱规定之间存在张力。演奏导向的 MIDI 记录音高、力度与时间，但等音异名坍缩为同一音高类别，声部、谱表与分谱层级被拍平为事件与音轨。乐谱导向的 MusicXML 作为乐谱交换的事实标准，显式编码等音拼写、多声部复调、力度与渐强弱记号、速度标记、奏法与装饰音、和声符号、反复记号及多分谱结构，却长期缺乏通用词元化工具。以往 ABC 工作把乐谱当纯文本做通用子词切分，音高概念被拆为字符，REMI+ 等 MIDI 词元器无法利用记谱语义，格式选择与切分粒度谁决定性能并不清楚。

**核心思路与方法架构：** 本文保持 Transformer 主干与训练流程不变，只改变输入表示与词表语法以隔离词元化因素。新框架 MxlTok 指 MusicXML 通用词元化工具，沿用 MidiTok 的可扩展基类设计，基础词表约 750 个词元，对应 MIDI 词元器典型的 200 至 400 个。单个音符被编为有序词元组，前缀词元编码 grace 与 chord 等上下文修饰，根词元编码 quarter 与 eighth 等时值类型，后缀词元编码附点、tied:start、力度与奏法，voice、stem 与 staff 采用差分编码仅在取值变化时发射，并支持微分音高与音程编码及移调增强。序列化顺序对应标准的两种文档类型，Part-First 对应 `<score-partwise>` 按分谱依次遍历，Measure-First 对应 `<score-timewise>` 按小节聚合各分谱，两者无损但归纳偏置不同。另提供把 REMI+ 与 Octuple 方案作用于 MusicXML 解析内容的内置词元器，并在除 Octuple 外的每种配置下独立训练无 BPE、5k 与 10k 字节对编码词表。理解用 BERT，生成用 GPT-2，均采用 6 层、8 注意力头、隐藏维度 512、总量约 20M 参数，自回归生成在 `<BOS>` 后统一前置分谱数与乐器名做结构条件。训练数据为 PDMX v5 的 R∩D 子集共 13K 乐谱，其中 53% 含力度、50% 含奏法、61% 含至少一个无法从音高类别恢复拼写的音符。

**关键实验与核心代价：** 在以 PDMX R∩D 训练分布为参考的客观统计评测中，MxlTok-PF 5k 的 JS 相似分 89.2 高于 MIDI REMI+ 5k 的 79.4，也高于 ABC 词级别 5k 的 56.0，MxlTok-MF 5k 的 88.3 次之，方向均为越高越好。在同一人类成对偏好 Bradley-Terry 评测中，MxlTok-PF 无 BPE 的总体偏好 0.81 ± 0.36 高于 ABC 无 BPE 的 -1.40 ± 0.42，也高于 MIDI REMI+ 5k 的 -0.50 ± 0.35。在作曲家分类同一划分与准确率指标下，MxlTok-MF 无 BPE 的 0.769 高于 MIDI REMI+ 无 BPE 的 0.721，也高于 ABC 无 BPE 的 0.707。主要代价是 10k BPE 多数情况下弱于 5k，Octuple 池化嵌入未能处理 MusicXML 新增表达词元而落后，伴奏检索与人类听感中 BPE 未带来一致增益，作者将其归因于全序列级 BPE 破坏小节边界而非小节级 BPE。

**适用边界与深读导览：** 结论成立前提是古典与民谣为主的 R∩D 高评分小规模数据、20M 参数量级与 2048 词元生成长度，以及平均 Gold-MSI 5.5 的偏音乐经验听众样本，未覆盖大规模模型、跨流派泛化与实时部署约束。深读时值得核查记谱信息究竟在何种任务中最不可替代，序列化顺序为何在理解与生成上呈现互补偏置，以及压缩词表何时从增益转为过参数化，同时以表格数值为准核对听感维度归属。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/andreamust/MxlTok> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 演奏记录与完整乐谱的张力：为何比较三种符号表示

符号音乐可以在不同完备度上编码同一首作品，演奏导向的 MIDI 记录如何弹，乐谱导向的 MusicXML 规定应该如何弹。MIDI 保存音高编号、力度与时间，ABC 把乐谱当作纯文本字符流，MusicXML 则保留声部、小节、音符拼写、力度、速度、装饰音、和弦符号与反复记号的层级结构。问题在于，这种记谱丰富度能否被深度模型真正利用，还是只增加工程负担。

过去的分词研究集中在 MIDI，REMI＋ 与 Octuple 是最常用的两种方案。REMI＋ 在每音符前加音色号并显式记录小节与位置，Octuple 把多属性池化为一个嵌入以缩短序列。ABC 生成模型把乐谱当作普通字符，用通用子词分词切分，音高需要由字母组合隐式拼出。MusicXML 虽是乐谱交换的事实标准，却长期缺少通用分词工具，只有面向钢琴改编或光学识别的专用方案，且会丢弃力度、踏板、多声部或反复。

#### 完备度与记谱职能的区分

论文用两组对立刻画符号格式的差异，一组是表达完备度对照结构通用性，能否忠实重建原内容，能否表示与操作高层结构。另一组是指示性对照描述性，乐谱规定应当如何演奏并抽象掉演奏细节，演奏记录捕捉实际如何演奏，代价是丢失谱面层级。MIDI 可经量化恢复节拍位置，可从力度与时值部分推断力度与发音，但等音异名会坍缩为同一音高编号，声部与谱表的层级会被拍平为事件与音轨。

原文以对照表说明各表示的支持范围，MusicXML 在等音拼写、力度与渐强弱记号、速度标记、发音法与装饰音、和声与和弦符号、多声部结构与反复记号上均完整支持，而 MIDI 多为部分支持或不支持，ABC 与 LMX 各有缺失。图示以中央 C 四分音符带断奏置于 C 大三和弦之上为例，对比 REMI＋ 与 MxlTok，前者只给事件序列，后者同时给出和声与记谱上下文。

#### 受控变量与开放模型的分工

本文把分词作为受控变量，提出首个通用 MusicXML 分词框架 MxlTok。框架沿用 MidiTok 的可扩展设计，默认分词器把每个音符写成前缀修饰、表示类型与时值的根词元、后缀修饰的有序组，对声部、符干与谱表做增量编码，只在取值变化时才输出。基础词表约 750 个词元，明显大于 MIDI 分词常见的 200 个至 400 个词元，序列也更长，这是丰富度的直接代价。

为回答记谱是否有用，作者训练 26 个自回归与掩码模型，沿三个轴对照。第一是 MusicXML 内部的序列化顺序，声部优先与小节优先。第二是符号输入表示，MusicXML 对照 MIDI 与 ABC。第三是词元语法，音乐专用分词对照通用子词分词。理解侧用线性探测，覆盖作曲家分类、难度估计与伴奏建议，生成侧用分布统计与人工成对偏好，共同检验收益是否稳定出现。作者同时放出 7 个基于 MusicXML 的预训练模型权重，覆盖生成与理解两类与全部 MxlTok 配置，自述为首批通用公开的 MusicXML 语言模型。

### MxlTok 如何把完整乐谱展平成词元流

下面用原文图中的同一个教学例子贯穿全文，一个写在钢琴谱上的中央 C 断奏四分音符，上方标有 C 大三和弦，拍号为 2／4 并带有中弱力度。这个例子同时暴露了演奏记录与乐谱记录的分歧，适合一次看清两种分词保留了什么与丢掉了什么。

[![原论文 Figure 1：Tokenisation of a C4 staccato quarter note over a C major chord under REMI+ and MxlTok.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/20bdc6a48771/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/20bdc6a48771/figure-1.png)

*论文图 1：同一断奏四分音符在两种分词下的词元对照，展示和声与力度记号是否被保留（原论文 Figure 1）。*

图中上方为五线谱片段，下方两行分别为两种分词结果。REMI＋ 给出 Bar、TimeSig＿2／4、Position＿0、program＿6、pitch＿60、Tempo＿120、Velocity＿51 与 Duration 数值共 8 个词元，音高只记 MIDI 编号 60，断奏与中弱没有独立词元，和弦符号 Cmaj 也未出现。MxlTok 给出 Part：Piano、measure、key：fifths：0、time＿sig：2／4、tempo：120、clef：G2、harmony：Cmaj、dynamics：mp、C4、dur：quarter、stem：up 与 staccato 共 12 个词元，拼写、时值名称、和声与表情记号均为原子词元。

#### 从谱面到词元流

端到端数据流可以按该音符追踪。解析器先读出声部归属、调号、拍号、谱号、和声与力度，再读出音符本身的拼写 C4 与时值 quarter。默认分词器把 grace 与 chord 这类上下文修饰放在前缀，把 quarter 这类类型与时值放在根词元，把附点、连音线、力度与 articulation 放在后缀。声部、符干与谱表采用增量编码，取值不变时省略，从而在多音符乐曲中节省长度。微分音变化也被支持，便于非西方传统音乐。

#### 与 MIDI 词元的差异

同一音符在 REMI＋ 中变成位置、音色、音高编号、速度、力度与持续时间的事件序列，时值需要由 Duration 数值近似，拼写 C4 与 B♯ 等异名同音的区别被合并，谱面层级被展平为事件与音轨。MxlTok 则保留层级，先有声部与小节，再有调号拍号与和声，最后才是音符与修饰。两种序列化都无损且编码同一音乐内容，但归纳偏置不同。声部优先对应先走完一个乐器的全部小节，小节优先对应先走完同一小节的全部声部，后者把同时发声材料放在一个小节距离内，代价是跨声部交叉排列。

### 声部优先与小节优先、字节对编码与基线分词

#### 分词器种类与词表压缩的分工

MxlTok 内置 3 种分词器，默认 mxl 分词器分别在声部优先与小节优先下训练，另有把 Octuple 思想用于 MusicXML 解析内容的 MxlTok-Octuple。对照侧用 MIDI 的 REMI＋ 与 Octuple，以及把 ABC 当纯文本的词级分词。ABC 对照使用通用字节对编码分词器，与已有 ABC 生成工作保持一致。所有分词器除 Octuple 外都对比无字节对编码、5,000 与 10,000 三档词表，Octuple 因自身池化已是压缩策略而不做字节对编码。

字节对编码在这里是词元融合，不是检索。它统计最频繁的相邻词元对并迭代合并，直到达到目标词表大小。无字节对编码保留细粒度分辨率，5,000 词表在本文训练规模下常好于 10,000 词表，原文解释为大词表相对数据量过参数化。Octuple 的融合更激进，把多属性池化为一个嵌入，训练时需要多头输出配合，原生设计并不面向自回归生成，因此生成评测排除两种 Octuple 变体。

#### 序列化顺序与条件对齐的分工

两种序列化顺序直接对应 MusicXML 标准定义的两种文档类型，声部优先对应逐声部书写，写完一个乐器的全部小节再换乐器，小节优先对应逐小节书写，同一小节内各声部集中连续出现后再进入下一小节。小节优先让同时发声材料在词元流中保持一小节距离，代价是跨声部穿插，两种写法无损且音乐内容相同，只是给模型的归纳偏置不同。每个音符仍写成前缀修饰、根词元与后缀修饰的有序组，装饰音与和弦归前缀，时值归根部，附点、延音起始、力度与发音法归后缀，声部、符干与谱表采用增量编码。

公平性通过数据与条件前缀保证。MIDI 文件直接取自 PDMX 数据集，ABC 由 xml2abc 转换得到，转换相对目标格式无损，因为 MusicXML 是三者中最丰富的表示。自回归生成时，每个序列在起始符后立即加上声部数量与乐器名，保证不同分词配置收到相同的结构条件。生成还统一给定声部数、乐器类型、调式与拍号，最大长度均为 2,048 个词元。

此外，MxlTok 支持微分音高变化，可用于非西方音乐传统，基础词表之外的可配维度还包括音程式音高编码与移调增强，沿用已有研究所探索的设计空间。字节对编码在每种分词配置下独立训练，词表取 5,000 与 10,000 两档，与已有工作的做法一致。独立训练保证合并结果只反映本配置的相邻共现，不跨配置混用频率，避免把一种分词的合并偏好带入另一种分词。

需要区分训练时间方向与生成采样方向。GPT 训练时从左到右预测下一词元，BERT 训练时双向掩码预测被遮蔽词元，两者方向不同。生成延续时一律从给定提示向后自回归采样，不是反向采样。提示取乐谱前 4 小节再加 4 个词元，延续 12 小节并经合成渲染后供人评判，字节对编码在整序列上训练可能在提示边界切断合并，这是原文讨论感知质量时提出的方法差异。

### 26 个模型的规模、早停与冻结探测

#### 训练配置与数据子集的分工

全部 26 个模型从零训练，使用 HuggingFace 变换器库。生成族为自回归变换器 GPT-2，理解族为掩码语言模型 BERT，均采用 6 层、8 注意力头、512 维隐层的配置，总量约 20M 参数。该规模沿用同数据集先前工作的验证结论，意在让差异归于分词而非结构。由于有无字节对编码的序列长度差异很大，收敛速度不同，训练上限设为 100k 步并以 1500 步耐心早停。优化器、学习率与批大小在所给材料中未披露。

训练统一使用 PDMX 第 5 版中已评分并去重的子集，该子集约 13,000 个乐谱，完整集合约 254,000 个乐谱，去重后约 102,000 个，已评分约 14,000 个。去重依据标题相似度嵌入与音符数量聚类，每类保留评分最高的编配，评分来自社区，作为质量代理。子集覆盖古典、民谣、摇滚、流行、爵士与影视配乐，记谱内容密集，约 53% 乐谱带力度，约 50% 带发音法，约 61% 至少有一个音符的拼写无法从音高类别恢复。沿用已有消融结论，基于评分过滤比单纯扩大规模更有效，该子集训练的模型在客观指标与人工偏好上优于更大子集训练的模型。

#### 探测冻结与变量类型的分工

理解任务不微调整个 BERT，而是把掩码模型的上下文嵌入当作固定特征，只训练两层线性探测头，隐层同样为 512 维。这种冻结主干的做法能隔离表示质量，避免探测头容量掩盖分词差异。作曲家识别用 KernScores 的 1968 个乐谱覆盖 20 位作曲家，类别均衡并做 5 折交叉验证。难度估计用 CIPI 的 652 首古典钢琴曲覆盖 9 个难度等级，采用预定 5 折划分。伴奏建议用 Wikifonia 的 5,000 份主音谱，把旋律轨与剩余伴奏组成正对，非匹配组合组成负对。

变量类型需要一次讲清。分词器、输入格式与字节对编码档是自变量，模型结构固定为控制变量。探测输出的准确率按样本合并，每个样本等权，分母为样本总数。宏平均 F1 先按类别算 F1 再对类别平均，每个作曲家等权，能惩罚只偏向大类的模型。伴奏建议输出的是检索分数，平均精度与 HITS 在 \(k\) 为 1 与 5 时衡量正确伴奏是否被排在前面，分母是查询数量与相关项位置，不是分类样本数。

结果去向也不同。BERT 嵌入只去往冻结探测，不更新主干梯度。GPT 词元流去往自回归采样，生成完整乐谱后再转回可演奏与可记谱形式。MxlTok 生成的是完整记谱乐谱，保留力度与发音法，而 MIDI 生成需要再经量化才能恢复谱面位置，ABC 生成仍是字符流，需要解析才能恢复多声部层级。消融把同一批乐谱先转成 MIDI 再转回 MusicXML 与 ABC，保证三者在同一有损起点上比较，以分离表示丰富度与分词策略的影响。

### 理解探测稳定领先，生成以分布贴近与人工偏好取胜

评测协议先讲公平性前提。理解侧三套划分各不相同，作曲家识别类别均衡，难度估计有预定折，伴奏建议是检索划分。指标方向均为越大越好，作曲家侧看准确率与宏平均 F1，难度侧看 9 分类准确率与容差 1 的平衡准确率，伴奏侧看平均精度与 HITS。生成侧以 PDMX 已评分去重子集的训练分布为参考，统计复音率、音阶一致性与 groove 一致性并聚合成 JS 分数，越高表示与参考分布越接近。人工侧为成对偏好经 Bradley-Terry 模型估计潜质量并做均值中心化。标准差均 < 0.05，故原文省略具体数值。

#### 理解任务的探测设置与主表

下表为原文完整 Table 3 的精简选择，保留作曲家准确率、难度 9 分类准确率、伴奏平均精度与 HITS 在 5 时的数值，行取同为 5,000 档或无字节对编码的可比配置。原文完整 Table 3（本精简表未列出全部行）将每列最佳加粗，此处只描述展示行之间的对照，不据精简表自称全表最优。

| Format | Tokenizer | BPE | Composer Classification Acc ↑ | Difficulty Estimation Acc-9 ↑ | Accompaniment Suggestion MAP ↑ | Accompaniment Suggestion H@5 ↑ |
| --- | --- | --- | --- | --- | --- | --- |
|  | MxlTok-MF | 5k | 0.775 | 0.301 | 0.810 | 0.965 |
|  |  | None | 0.769 | 0.278 | 0.815 | 0.973 |
|  | MxlTok-PF | 5k | 0.746 | 0.246 | 0.804 | 0.958 |
| MIDI | REMI+ | 5k | 0.744 | 0.228 | 0.726 | 0.925 |
| ABC | Word-level | 5k | 0.715 | 0.256 | 0.595 | 0.811 |

在展示行中，MxlTok-MF 在 5,000 档的作曲家准确率为 0.775，MxlTok-PF 在 5,000 档为 0.746，同档 MIDI 的 REMI＋ 为 0.744，同档 ABC 词级为 0.715。难度 9 分类准确率一列，MxlTok-MF 在 5,000 档为 0.301，MxlTok-PF 在 5,000 档为 0.246，MIDI 的 REMI＋ 在 5,000 档为 0.228，ABC 词级在 5,000 档为 0.256，可见 ABC 在难度上排在 MIDI 之前。伴奏平均精度一列，MxlTok-MF 无字节对编码为 0.815，MxlTok-PF 在 5,000 档为 0.804，MIDI 的 REMI＋ 在 5,000 档为 0.726，ABC 词级在 5,000 档为 0.595。伴奏 HITS 在 5 时，MxlTok-MF 无字节对编码为 0.973，MxlTok-PF 在 5,000 档为 0.958，MIDI 的 REMI＋ 在 5,000 档为 0.925，ABC 词级在 5,000 档为 0.811。

下表仍取相同展示行，但换为宏平均与容差准确率、检索首位命中与消融对照列，用于区分按样本合并与按类别平均，以及检索与消融的不同分母。原文完整 Table 3（本精简表未列出全部行）的其余行仍需对照原文，不在此处推断。

| Format | Tokenizer | BPE | Composer Classification Macro F1 ↑ | Difficulty Estimation Acc-±1 ↑ | Accompaniment Suggestion H@1 ↑ | Ablation Study Acc ↑ | Ablation Study Macro F1 ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | MxlTok-MF | 5k | 0.772 | 0.650 | 0.695 | 0.733 | 0.725 |
|  |  | None | 0.765 | 0.619 | 0.702 | 0.701 | 0.690 |
|  | MxlTok-PF | 5k | 0.741 | 0.620 | 0.687 | 0.678 | 0.667 |
| MIDI | REMI+ | 5k | 0.735 | 0.551 | 0.579 | 0.743 | 0.729 |
| ABC | Word-level | 5k | 0.707 | 0.633 | 0.432 | 0.674 | 0.666 |

在展示行中，作曲家宏平均 F1 一列，MxlTok-MF 在 5,000 档为 0.772，MxlTok-PF 在 5,000 档为 0.741，MIDI 的 REMI＋ 在 5,000 档为 0.735，ABC 词级在 5,000 档为 0.707。难度容差 1 准确率一列，MxlTok-MF 在 5,000 档为 0.650，MxlTok-PF 在 5,000 档为 0.620，MIDI 的 REMI＋ 在 5,000 档为 0.551，ABC 词级在 5,000 档为 0.633。伴奏 HITS 在 1 时，MxlTok-MF 在 5,000 档为 0.695，MxlTok-PF 在 5,000 档为 0.687，MIDI 的 REMI＋ 在 5,000 档为 0.579，ABC 词级在 5,000 档为 0.432。消融两列把同一乐谱先转 MIDI 再转回 MusicXML 与 ABC，MxlTok-MF 在 5,000 档的消融准确率为 0.733，宏平均 F1 为 0.725，与 MIDI 对应行接近，说明优势来自转 MIDI 时丢失的记谱内容，而非分词技巧本身。

#### 生成任务的分布贴近与人工偏好

生成侧原文报告，MxlTok 在 JS 分数上跨字节对编码配置好于两种基线，声部优先在 5,000 档取得 89.2，之后为小节优先的 88.3。REMI＋ 处于中间且平均复音更高，ABC 词级在各配置下最低，分布偏离参考最远。5,000 档一致好于 10,000 档，原文同样归因于大词表相对训练集过参数化。理解侧小节优先常好于声部优先，生成侧则相反，两种顺序呈现互补偏置。

人工听评共 16 名参与者，每人评 30 组随机分配的成对比较，共 960 次判断。每模型约出现 120 次比较，每条刺激被不同参与者评 5 次至 6 次。刺激取未用于训练的子集随机 7 首，每首每模型生成 10 条延续并随机抽 3 条，共每模型 21 条，总计 168 条刺激。参与者平均 Gold-MSI 为 7 分制中的 5.5 分，属于音乐经验较丰富的样本。维度含保真度、正确性、多样性与整体偏好，声部优先在整体偏好 0.81 与多样性 0.89 上领先，小节优先在保真度 1.19 与正确性 0.63 上领先，ABC 最低，MIDI 略低于 MusicXML 对应配置。字节对编码未提升感知质量，原文归因于整序列级合并切断提示边界，而先前工作在小节级做合并。

代价同样清晰。Octuple 在理解侧弱于其他分词器，与先前结论相反，原文解释为池化嵌入未考虑 MusicXML 新增的表情词元。伴奏检索中字节对编码不提升成绩，5,000 档好于 10,000 档，检索更受益于细粒度分辨率而非压缩表示。至少要指出一个未胜出项，Octuple 与 ABC 在多列落后，10,000 档在多处不敌 5,000 档，说明更大词表不是免费午餐。

### 边界、代价与复现前提：更长序列与版权隐忧

假设边界首先是数据分布。训练采用已评分去重子集，共 13,000 个乐谱，古典与民间占比最大，其后依次为摇滚、流行、爵士与影视配乐。记谱内容并非点缀，53% 的乐谱带有力度记号，50% 带有演奏法记号，61% 至少有一个音符的拼写无法从音高类别恢复。结论在该分布下成立，若换到以演奏记录为主或以单声部民歌为主的分布，丰富记谱带来的收益可能缩小。难度估计与作曲家识别均采用五折交叉验证，但原表省略标准差且未给出置信区间，跨折方差与显著性无法在此核查。

未验证的部署条件包括实时与流式。小节优先把同时发声材料拉近到一个小节距离内，但跨声部交叉会打乱声部连续性。声部优先保留同一声部的连续推进，但同时刻材料在词元流中相距很远。两者均按整序列训练与生成，生成最大长度为 2,048 个词元，未报告分块流式、前瞻窗口、首音时延、实时系数与显存占用。人工偏好部分为 16 人共 960 次判断，每模型约 120 次比较，参与者音乐经验偏高，能否推广到普通听众仍未知。

#### 序列开销与记谱取舍

工程选型要在质量与长度之间权衡。MusicXML 基础词表约 750 个词元，天然长于 MIDI 常用的 200 个至 400 个词元规模，训练收敛步数与早停行为随字节对编码词表规模变化。5,000 词元档在理解与生成多处表现更稳，10,000 词元档在现有数据规模下多处回落，可能与词表过大有关。Octuple 以池化压缩序列长度，但未考虑记谱新增的表情与层级词元。ABC 把乐谱当作纯文本处理，多声部扩展互不兼容，且把 C7 这类乐理概念切成字符，复现与互操作成本更高。

#### 复现范围与试听口径

复现前提分三件事说明。代码方面，文中给出 MxlTok 仓库链接并称支持自定义策略、字节对编码训练与数据预处理。权重方面，文中称公开 7 个覆盖全部 MxlTok 配置的生成与理解模型，并称是首批通用公开 MusicXML 语言模型。数据方面，文中称训练数据与分词后数据按公有领域许可发布，可支撑复现。伦理上需注意，许可元数据未必反映底层作曲的真实版权状态，部分语料可能是仍受版权保护作品的改编。

试听口径应与原文一致，均采用合成渲染，先听提示再听两段延续并按随机顺序呈现，从保真度、正确性、多样性与总体偏好四方面给出选择，并以提示加 12 小节延续为准。若目标只是难度粗分，ABC 在该任务上整体排在 MIDI 之前，不必支付完整记谱的全部代价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：本研究为符号乐谱建模，无音频采样率与帧率报告，生成最大序列长度为 2,048 个词元，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练用 PDMX 第 5 版中已评分且去重的 R∩D 子集，约 13,000 个乐谱，源自 MuseScore 平台并按 CC-0 或公有领域发布，另用 KernScores 的 1,968 个乐谱、CIPI 的 652 首钢琴曲与 Wikifonia 的 5,000 份主音谱做探测
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，训练上限为 100,000 步并以 1,500 步耐心早停，探测时冻结 BERT 主干
- **核心超参数与配置**：GPT-2 与 BERT 均为 6 层 8 注意力头 512 维隐层约 20,000,000 参数，基础词表约 750 个词元，字节对编码对比 5,000 与 10,000 两档，探测头为两层线性层且隐层为 512 维，优化器与学习率原文未披露
- **推理速度与部署开销**：生成评测为 20 个提示各延续 10 条共 200 首，最大长度 2,048 个词元，人工对比共 960 次判断，解码温度与显存占用原文未披露
- **开源产物与协议状态**：文中给出 MxlTok 仓库链接并称公开 7 个 MusicXML 模型的权重与预处理后数据，本轮检查显示该第三方链接当前可达，是否可直接运行需按仓库说明另行确认
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：作曲家分类 MxlTok-MF 无 BPE 准确率 0.769 领先 MIDI REMI+无 BPE 的 0.721 与 ABC 无 BPE 的 0.707，伴奏 MAP0.815 领先 MIDI 的 0.724，生成 JS 中 PF 5k 的 89.2 高于 MIDI 5k 的 79.4 与 ABC 5k 的 56.0。

- 核心优势：首个通用 MusicXML 词元化框架完整支持等音拼写、力度渐强弱、速度、奏法装饰、和声反复与多分谱，保持主干不变下以 26 模型受控对比 PF/MF 序列化、BPE 与纯文本切分。

- 主要短板：难度容差准确率 Acc-±1 上 MIDI REMI+无 BPE 的 0.667 与 ABC 无 BPE 的 0.660 均高于 MusicXML 无 BPE 行，未实现全面领先，须并列写出胜出项与未胜出项。

- 主要短板：正文称 MF 保真度 1.19 领先而表格 1.19 位于多样性列，且称 PF 多样性最高与表格最高为 MF 无 BPE 矛盾，JS 换算公式排版缺损，核对以表格数值为准。

- 主要短板：人类评测仅 16 人共 960 次判断每模型约 120 次比较，随附±0.34 至 0.42 区间较宽且样本平均 Gold-MSI5.5 偏音乐经验，序列化互补结论需更大样本验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
