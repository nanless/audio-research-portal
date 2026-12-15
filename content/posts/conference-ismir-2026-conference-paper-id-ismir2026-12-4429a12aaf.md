---
title: "TUTTI: Toward generalizable audio-to-score transcription via fully synthesized data"
date: 2026-12-15
draft: false
description: "TUTTI 以全合成多编制语料预训练标准 Transformer 实现通用音频到乐谱转录，在钢琴与四重奏上超越专用基线并迁移至未见萨克斯，代价是长曲与人工感知尚未验证。"
tags: ["数据集", "端到端学习", "Transformer", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全合成数据驱动的通用音频到乐谱转录"
paper_digest_original_title: "TUTTI: Toward generalizable audio-to-score transcription via fully synthesized data"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-12"
paper_digest_workbench_source_sha256: "040db390494e84a54506b95a3088d1bbf4587047c09a88df4a63d21f9b419767"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_12.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1rya50zmFzodu7K1RsAAgIoBtxiHVtDLf&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "TUTTI 以全合成多编制语料预训练标准 Transformer 实现通用音频到乐谱转录，在钢琴与四重奏上超越专用基线并迁移至未见萨克斯，代价是长曲与人工感知尚未验证。"
paper_digest_reader_sections: [{"heading":"配对稀缺与单乐器碎片化为何卡住乐谱转录","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"纯注意力链路与全合成预训练的全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声学适配、分层解码与 1 秒频谱张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"表达性渲染、合成对齐与训练配置边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多乐器预训练对照与未见音色的迁移证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"整曲转录缺位与复现选型前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Central Conservatory of Music"],"name":"Jianhuai Hu"},{"affiliations":["Central Conservatory of Music"],"name":"Yashan Wang"},{"affiliations":["Independent Researcher"],"name":"Shangda Wu"},{"affiliations":["Central Conservatory of Music"],"name":"Zhancheng Guo"},{"affiliations":["Central Conservatory of Music"],"name":"Shijie Liang"},{"affiliations":["Wuhan Conservatory of Music"],"name":"Wuna Meng"},{"affiliations":["Shanghai Conservatory of Music"],"name":"Chuanqi Yang"},{"affiliations":["Central Conservatory of Music"],"name":"Xiaobing Li"},{"affiliations":["Central Conservatory of Music"],"name":"Feng Yu"},{"affiliations":["Central Conservatory of Music","Tsinghua University"],"name":"Maosong Sun"}]
paper_digest_abstract_sha256: "e2c8944d35476a8a5f3f51f2d90b6a9383ea1c85fa56ab8e3d7c0c44882a39f6"
paper_digest_sidecars: {"citation.bib":{"sha256":"829bd6281a0082369f2530ecc8223603003cc54a53157a11cba23c922f415e64","url":"/audio-research-portal/client/papers/2026-12-15/conference-4429a12aaf37a79d4c504c96/citation.bib"},"citation.json":{"sha256":"0f4acf84d2f8feedf4e238720e874e3a20337362b299bba1ef758f4c0f0af643","url":"/audio-research-portal/client/papers/2026-12-15/conference-4429a12aaf37a79d4c504c96/citation.json"},"citation.ris":{"sha256":"8f8fcd29b4923f180702a9de342b3845c3d2c992c7c2340ccfd7681b9e6a0cb9","url":"/audio-research-portal/client/papers/2026-12-15/conference-4429a12aaf37a79d4c504c96/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c217fb84af7b89554cef63cc533d6440a274ed0d919112870e57be87935e371f","url":"/audio-research-portal/client/papers/2026-12-15/conference-4429a12aaf37a79d4c504c96/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-12"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_12.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1rya50zmFzodu7K1RsAAgIoBtxiHVtDLf&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d535a52ade3fbe2f4d783019ece1092ec79a67ecf71ee7617f4ae0b3ebc184a7"
paper_digest_api_reader_plan_sha256: "a0b64be5dc6eb3d3d0bbcd982923ac112b87f5897266d82139ff1bc1f59d8768"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6d22534da337269dd7d7b5fa89a56a2ba0bc1caef5c29f9a07ae87873ad85a5c"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c12bba0b4ea34aa59435aeac9ef2a749c3e9d0a3bfeb69fd026e1b36b7f5a9cf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3a9c01d2ea83ed5f34472359151005216d102ed4ed227b810c11dfdbfd8248ac"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "66df71393d7308ae4cfda35102951ac7c3a4b26d8d41f46acc1591095bd36db4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 全合成数据驱动的通用音频到乐谱转录

> 英文题目：*TUTTI: Toward generalizable audio-to-score transcription via fully synthesized data*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-12`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_12.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1rya50zmFzodu7K1RsAAgIoBtxiHVtDLf&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jianhuai Hu：Central Conservatory of Music
- Yashan Wang：Central Conservatory of Music
- Shangda Wu：Independent Researcher
- Zhancheng Guo：Central Conservatory of Music
- Shijie Liang：Central Conservatory of Music
- Wuna Meng：Wuhan Conservatory of Music
- Chuanqi Yang：Shanghai Conservatory of Music
- Xiaobing Li：Central Conservatory of Music
- Feng Yu：Central Conservatory of Music
- Maosong Sun：Central Conservatory of Music；Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 音频到乐谱（Audio-to-Score，A2S）转录指从声学音频信号直接提取乐谱级符号表示，本文输出为 ABC 记谱，一种用 ASCII 字符记录音高、时值与小节结构的文本乐谱格式。现有路线受限于高质量真实演奏与符号对齐数据稀缺，只能在钢琴独奏、弦乐四重奏与萨克斯等单一编制上训练专用模型，难以覆盖多样编制与复调织体。同时领域长期依赖卷积神经网络作声学前端以在小数据下防过拟合，带来任务专用混合架构复杂度，尚未验证仅用标准注意力架构能否在大规模数据下胜任跨乐器转录。

**核心思路与方法架构：** 与最接近的卷积加循环或注意力解码基线相比，本文实质增量是保留标准 Transformer 编码器解码器而去掉定制卷积前端，把能力来源转向全合成多乐器数据规模。沿一条样本看，22,050 Hz 采样音频先转为功率谱图，形状为 \(T \times F\)，其中 \(T\) 为时间步数，\(F\) 为频率 bins 数且取 1,025，再经线性投影层即声学适配器压缩为 \(T \times 512\) 维连续嵌入以匹配隐藏维度 512。9 层声学 Transformer 编码器在 \(T\) 步上建模瞬态与长时和声依赖，跨模态小节级解码器以交叉注意力对齐音频与小节结构并输出稠密上下文，3 层字符级解码器再以该向量为条件逐字符重建小节内音高与时值。模型共 88.9M 参数，输入上限约 14.8 秒，采用交错与精简的按小节分块 ABC 表示，预训练后在真实数据上微调，推理时自回归生成完整分块序列。

**关键实验与核心代价：** 在 ASAP 钢琴真实录音上，全乐器预训练的多音高以 70.7 分高于 Zeng 等基线的 63.3 分，总分以 76.1 分高于基线的 74.2 分，其中 ASAP 总分按原文为 4 项平均且不含节拍项。在弦乐四重奏上，全乐器预训练总分以 95.6 分高于 Alfaro-Contreras 等基线的 84.9 分。在训练集中完全缺席的次中音萨克斯上，全乐器预训练声部以 100.0 分高于基线的 48.1 分，中音萨克斯同样达 100.0 分，表明跨音色迁移成立。无预训练变体在同设置下大幅落后，证明合成预训练是关键使能因素，预训练在 8 张 H800 上约需 6 天，推理时延与实时率原文未披露。评估均为客观 MV2H 分数，未设人工主观听测，亦未用 UTMOS 等神经代理指标。

**适用边界与深读导览：** 结论仅在不超过 14.8 秒的切分音频与谱块上成立，原文明确将无约束整曲转录列为未来工作，萨克斯验证仍属单声部迁移，多声部泛化与真实部署成本未经检验。深读时可重点核查 ASAP 和声项单乐器预训练以 57.1 分高于全乐器预训练 55.6 分的例外，以及全量预训练在声部等其余子项上是否一致占优，从而判断多音色表示的增益边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/a-musiclover/TUTTI> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 配对稀缺与单乐器碎片化为何卡住乐谱转录

#### 表示与翻译视角

音频到乐谱转录的输入是连续声学信号，输出是乐谱级符号表示，本文统一采用 ABC 记谱。声学侧叠加了表情起伏与多声部同时发声，符号侧要求小节划分、声部归属、音高与时值严格自洽。早期做法常拆分为多音高估计与节奏量化两个独立子任务，阶段间误差容易累积。近年范式转向端到端学习，将转录视为音频到文本的序列到序列翻译，直接从频谱特征解码为字符序列。符号侧采用交错精简 ABC 记谱配合小节流块切分，保持小节边界清晰并压缩序列长度，为后文分层建模奠定表示基础。声学适配器将形状为 \(T \times F\) 的频谱逐帧从 1025 维映射至 512 维，保持时间长度不变，供编码器直接读取。

训练与推理的方向需要区分清楚。训练时模型同时看到完整频谱与目标字符序列，学习从声学到符号的映射。推理时只能自回归向前生成，先由块级解码器依据已编码声学特征确定小节级结构，再由字符级解码器补全具体音高、时值与结构符号。本文不含扩散式反向采样，也不用外部曲库检索。编码器到解码器的跨注意力是对已编码音频特征的加权融合，而非从库中取回片段，分清融合与检索、正向生成与反向采样是读懂后文结论的前提。

分层解码的分工需要补清。声学编码器在连续嵌入序列上提取高层声学与和声语境，同时兼顾音符起始等局部瞬态与乐句分句等长程依赖。块级解码器以已编码声学特征为条件，动态对齐小节级速度与复调结构与音频片段的对应，输出下一小节的稠密语境表示。字符级解码器以该语境为条件逐字符补全音高、时值与符号，保证局部句法正确。全局对齐与局部生成由此解耦，结构连贯与字符正确分别由 2 级解码器承担。

#### 瓶颈与数据中心转向

最关键的瓶颈是高质量配对稀缺。人类创作总量历史有限，能与符号乐谱精确对齐的真实演奏录音更少，高精度标注成本极高。依赖现有人工标注集只能覆盖独奏钢琴、弦乐四重奏或萨克斯等单编制场景，模型高度碎片化。原文指出，尚无统一模型能稳健处理编制不受限的多样作品。这一缺位直接源于数据规模与多样性不足，而非单纯调整结构所能解决。为此本文转向数据中心思路，用生成式符号模型程序化构造大规模多编制语料，再渲染为音频。生成时以乐派时期、作曲家与编制类型作为提示条件，以兼顾风格多样与音乐连贯。

在小数据条件下，领域长期依赖卷积前端提取局部声学特征，再接循环或注意力解码。卷积的局部归纳偏置有助于抑制过拟合，但增加了结构复杂度与定制成本。本文追问当合成数据规模足够大时，能否跳过定制声学前端，仅用标准 Transformer 完成转录。检验标准是能否解耦多音色复调并泛化到未见音色。原文同时说明，大规模预训练带来的增益并不绑定单一结构，传统卷积混合结构同样可能获得类似提升，争论焦点在数据规模而非结构本身。

数据规模与模型配置共同构成检验前提。原文以 NotaGen 程序化生成 363,610 首多编制 ABC 乐谱，提示覆盖巴洛克与浪漫时期、巴赫与贝多芬风格以及键盘与室内乐编制，并经微调与强化对齐保证音乐连贯。模型采用 9 层块级编码器与解码器、3 层字符级解码器与 512 维隐状态，总量为 88.9M 参数。频谱输入最长按约 14.8 秒设计，词表为 128 个 ASCII 字符，其中 0 至 2 号字符用作填充、起始与结束标记。

### 纯注意力链路与全合成预训练的全景

#### 全合成预训练的定位

TUTTI 被定义为统一注意力编码器解码器，直接将音频频谱转写为 ABC 记谱，不依赖传统卷积特征提取器。为摆脱对稀缺真实配对的依赖，作者引入全合成大规模数据集 TuttiCorpus ，用符号音乐生成模型 NotaGen 按时期、作曲家与编制提示批量产生 363,610 个多编制乐谱，再渲染为具有表情的音频。预训练在这批无约束语料上学习多乐器声学表示，微调时再适配真实数据集，整体属于先大规模合成预训练后小规模真实微调的两阶段做法。这种设计将声学理解与符号生成统一在同一注意力框架内，为跨编制泛化提供基础。

要看清连续频谱如何变为离散乐谱，需要先把握整体链路的分支走向与汇合位置，再对照张量形状从频谱到嵌入再到分层符号的完整变化。左侧负责声学编码，右侧负责 ABC 解码，中间以跨注意力连接，时间长度在编码侧保持不变，解码侧以小节块为单位推进，下段示意即为这一链路的模块与箭头关系。

[![原论文 Figure 1：Architectural overview of TUTTI.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/84291af2c4e0/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/84291af2c4e0/figure-1.png)

*论文图 1：从频谱到 ABC 记谱的编码器解码器链路，声学适配压缩频率并保留时间，跨注意力融合后分层生成小节与字符（原论文 Figure 1）。*

左侧声学分支自下而上先经声学适配器将频率维度压缩并保留时间长度，再经声学层 Transformer 编码器得到编码后音频特征序列。频谱标注为 \(T \times F\) ，适配后与编码后序列均标注为 \(T \times d_{model}\) ，时间长度保持不变。中间序列经编码器到解码器跨注意力融入右侧块级 Transformer 解码器，输出小节级稠密表示，再由字符级 Transformer 解码器逐字符还原为 ABC 字符，最终在顶部对应为钢琴双谱表乐谱，底部块输入含调号与拍号示例，表明解码以小节块为单位自回归推进。

#### 数据规模作为主要驱动

本文有意采用标准 Transformer 结构，配合交错式与精简式 ABC 记谱及小节流块切分，用块级与字符级 2 级解码处理乐谱的层次复杂性。作者强调，在大规模合成数据加持下，纯注意力模型无需定制卷积前端即可获得有竞争力的表示，数据规模是性能的主要驱动。同时承认这一数据中心范式与结构无关，卷积混合模型若接触同等规模预训练也可能获得平行提升，因此结论应理解为数据的使能作用，而非对卷积的否定。分层设计将全局音频到小节的对齐与局部小节到字符的生成解耦，兼顾结构连贯与语法正确。交错式记谱将多声部压缩为行内序列，减少了填充浪费，提高了训练效率。

### 声学适配、分层解码与 1 秒频谱张量流

#### 声学适配与编码的张量走向

教学示例，取一段 1 秒钢琴录音贯穿本节，采样率为 22,050 Hz ，按步长 160 点计算，每秒约得到 137 帧频谱。原文给出功率谱经对数分贝归一化，窗长为 2,048 点，对应频率仓数为 1,025 个，单秒频谱形状可记为 \(T \times F\) ，其中 \(T\) 为时间步数， \(F\) 为频率仓数。这一表示保留了发音起始等局部瞬态与乐句级持续音的全局依赖，是后文编码器的直接输入，时间方向始终向前，不存在反向扩散步骤。

声学适配器是单层线性投影，将每一帧的 1,025 维频谱向量映射为 512 维稠密嵌入，形状由 \(T \times F\) 变为 \(T \times d_{model}\) ，其中 \(d_{model}\) 为 512 ，时间长度保持不变。该操作压缩频率信息但保留序列长度，使 Transformer 能直接读取音频。声学层编码器在此序列上提取高层声学与和声上下文，同时捕捉音符起始等局部事件与乐句持续等长程依赖，输出仍为 \(T \times d_{model}\) 的编码后音频特征序列，供跨注意力融合使用。这种轻量嵌入避免了定制卷积堆叠，使规模扩大时的参数增长集中于注意力层本身。

#### 块级与字符级解码分工

块级解码器接收已编码音频特征与此前小节块嵌入，经编码器到解码器跨注意力动态对齐全局结构与声学片段，输出下一小节的稠密上下文表示。这里的跨注意力是加权融合，而非从外部库检索，查询来自已生成的块序列，键与值来自音频编码序列。设计意图是将全局音频到小节的对齐与局部小节到字符的生成解耦，前者管配速与复调布局，后者管具体音高时值，从而兼顾结构连贯与语法正确。

字符级解码器以块级输出为条件向量，逐字符自回归解码该小节内的 ABC 字符，关注局部句法如音高、时值与结构符号，直至生成完整乐谱。模型采用 128 个字符的 ASCII 词汇表，其中 0 至 2 号字符为填充、起始与结束等特殊符号，块长度原文记为 2,048 ，最大输入约为 14.8 秒。训练时沿正向一次性看到目标序列，推理时则必须等待前一字符生成后才能推进下一步，这种训练与推理的方向差异是理解误差累积的前提。未披露的块内字符维度与缓存细节按原文缺失处理，不做补充。

### 表达性渲染、合成对齐与训练配置边界

#### 3 路渲染与合成对齐

合成起点不是人工曲库，而是由符号生成模型 NotaGen 按时期、作曲家与编制提示批量产生的独特 ABC 乐谱，覆盖巴洛克到浪漫等风格与键盘到室内乐等编制。为避免与评测集泄漏，作者对生成语料与真实测试集计算规范化编辑距离，超过最小相似度阈值的合成实例被严格删除，未超过则保留，等于阈值时按未超过处理，确保评测完全未见。数据按 95% 训练与 5% 测试随机划分，为后文预训练提供规模基础。

原始 ABC 文件先经标准化与压缩，去除冗余元数据与不可演奏符号，展开反复结构使乐谱线性与音频时间线性一致，动态剔除空声部并将器乐元数据转移至有效声部，再压缩为行内稠密序列。随后经表达性演奏渲染，3 路并行，普通链路做严格量化与基线动态压缩及声部平衡，钢琴轨道用 VirtuosoNet 生成类人表情，其余乐器用规则式渲染注入扰动，速度扰动为 ±15 ，时延抖动为 ±10 ms ，速度伸缩为 ±3% ，以缩小量化合成与人类演奏的差距。3 路设计兼顾了量化基线、可学习表情与可控扰动，覆盖了不同乐器的渲染需求。

#### 切分约束与优化配置

处理后文件经 SFZ 采样格式渲染，依据乐谱音域动态匹配声部采样库，多轨线性叠加后归一化至 -23.0 LUFS 响度，避免通用合成器缺乏声学细节的问题。对齐阶段用双动态时间规整将表情化演奏回贴到量化乐谱，得到小节级时间锚点，再贪心切分为不超过 14.8 秒的对齐块，等于 14.8 秒时仍保留为一块，大于则继续切分。切分后音频转为功率谱，采样率为 22,050 Hz ，窗长为 2,048 点，步长为 160 点，并做对数分贝归一化，直接作为模型输入。

模型含 9 层块级编码器与解码器、 3 层字符级解码器，隐层为 512 维，总参数为 88.9M ，线性层将 1,025 维频谱映射至编码器空间。优化器为 AdamW ，预训练学习率为 \(2e-4\) ，微调为 \(1e-5\) ，预训练含 1,000 步热身随后保持恒定，共 32 轮，每卡批量为 10 ，在 8 张 H800 卡上耗时约 6 天，微调在 6 张 H800 卡上每卡批量为 6 ，同样 32 轮。原文未提及冻结范围与损失显式形式，视为预训练与微调均更新全量参数，梯度从字符级经块级回传至声学编码器。

### 多乐器预训练对照与未见音色的迁移证据

#### 评测协议与数据长尾前提

评测采用 MV2H 指标，包含多音高、声部、节拍、和声与音值五个子项，方向均为越高越好，总分由子项平均得到。为保证公平， TUTTI 与各领域基线在相同真实数据集上微调，基线分别对应 ASAP 钢琴、弦乐四重奏与萨克斯录音。在 ASAP 分组中，总分统一按多音高、声部、和声与音值四项宏平均得到，排除节拍项，以与缺失节拍的基线对齐。宏平均是对已在数据集上汇总的子项再平均，而非按样本合并，每个子项权重相等，这决定了后文和声单项异常不会被样本数稀释。

理解长尾是理解预训练泛化的前提，独奏是否主导、复调组合占比多少，直接决定模型是记住单音色还是学会解耦。下段左右条形分别展示编制规模与乐器频次，横轴均为曲目数，纵轴为类别，对比最长条与后续条形的落差即可判断分布形态，重点看独奏条的长度、三重奏与二重奏的接近程度，以及钢琴与小提琴的领先幅度。

[![原论文 Figure 2：Distributions of ensemble types (left) and individual instruments (right) across the TuttiCorpus…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/84291af2c4e0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/84291af2c4e0/figure-2.png)

*论文图 2：左子图为编制规模分布，右子图为乐器出现频次分布，均呈长尾形态，独奏与钢琴居首（原论文 Figure 2）。*

左子图 (a) 编制分布中，独奏条最长，对应 235,032 个曲目，占比 64.64% ，三重奏以 53,601 个居次，二重奏以 51,049 个紧随其后，四重奏降至 14,010 个，五重奏为 5,522 个，大型合奏为 4,396 个，呈典型长尾。右子图 (b) 乐器分布中，钢琴条最长，对应 228,964 次，小提琴以 208,119 次居次，大提琴为 102,367 次，羽管键琴为 63,974 次，中提琴为 44,912 次，人声与其他管乐依次递减，长笛以 16,202 次最短。这种独奏打底加复调覆盖的结构迫使模型学习跨音色通用表示，而非过拟合单一音色。

#### 主表对照与迁移诊断

下表为 ASAP 钢琴分组的精简展示，列为多音高、声部、节拍、和声、音值与总分，行含全编制预训练、单编制预训练、无预训练与基线。原文完整 Table 2（本精简表未列出）还含四重奏与萨克斯分组，此处仅就展示行讨论优劣，不跨组判定。数值越高越好，短横表示该项缺失，总分右上标 † 表示按四项平均计算，比较时需注意分母一致。

| Dataset Method | Multi-pitch | Voice | Metrics (MV2H) Meter | Harmony | Note Value | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Full Instrumentation Pre-training | 70.7 | 87.5 | 90.9 | 55.6 | 90.7 | 76.1† |
| Single Instrumentation Pre-training | 66.2 | 86.7 | 90.6 | 57.1 | 90.1 | 75.0† |
| ASAP |  |  |  |  |  |  |
| Without Pre-training | 13.2 | 74.2 | 78.4 | 54.6 | 71.5 | 53.4† |
| Zeng et al. [1] | 63.3 | 88.4 | – | 54.5 | 90.7 | 74.2† |

教学示例，按原文算一步全编制预训练的总分，取多音高 70.7 分、声部 87.5 分、和声 55.6 分与音值 90.7 分四项相加得 304.5 分，除以 4 得 76.125 分，与表中 76.1 分一致。每项均为数据集级汇总分数，类型为 0 至 100 分的客观得分，结果送入总分作为宏平均，不再按样本重新加权。横向看，多音高上全编制以 70.7 分领先单编制的 66.2 分与基线的 63.3 分，正文报告领先基线 7.4 分，节拍以 90.9 分略高于单编制的 90.6 分。例外有两处，和声项单编制以 57.1 分高于全编制的 55.6 分，声部项基线以 88.4 分高于全编制的 87.5 分，音值项全编制与基线以 90.7 分并列，总分全编制以 76.1 分居展示行首位。

无预训练对照出现严重退化，多音高仅 13.2 分，总分仅 53.4 分，远低于基线，印证纯注意力结构的数据饥渴，合成预训练是释放容量的关键使能。全编制优于单编制的差异是数据规模与多样性的联合差异，单编制仅用匹配目标的合成子集，规模更小，无法单独归因于多样性。正文另报告四重奏总分从 84.9 分提至 95.6 分，萨克斯完全缺席预训练语料，仍在声部上达到 100.0 分的理论上限，而基线与无预训练均未达到，作者将其归因于多音色表示的泛化，该解释属于推测而非直接实测。原文未报告方差、置信区间与人工听测，仅用客观 MV2H 评价，未验证整曲长音频转录。这种迁移表明多编制预训练学到更稳健的通用声学特征，但未见音色的音准细节仍需分项核查。

### 整曲转录缺位与复现选型前提

#### 合成与切分边界

合成假设是主要边界。规则式表情扰动与采样库渲染能否覆盖真实演奏的全部变化未经严格证明。钢琴用人声式神经渲染，其余乐器用规则式扰动，幅度为力度正负 15、时值抖动正负 10 毫秒与速度伸缩正负 3%。相似度审计依赖规范化编辑距离，只排除与测试集近似重复的生成样本，无法保证风格与和声逻辑完全未见。采样库按声部音域动态匹配并以线性叠加混音至负 23.0 LUFS，厅堂混响与录音条件的覆盖仍然有限。功率谱采样率为 22,050 Hz，窗长 2048 跳长 160 并做对数分贝归一化，直接作为模型输入。

乐谱标准化的执行过程限定了输入形态。原始 ABC 文件先去除冗余元数据、风格文本与不可演奏符号，再展开全部反复记号，使乐谱结构线性与音频时间线性一致。系统动态检测并剔除空声部，将乐器元数据转移至有效声部，再把多行声部压缩为稠密内联序列。该紧凑表示提升了训练效率，但也意味着反复展开方式、空声部判定与压缩规则共同决定了模型所见符号分布，偏离该流程的真实记谱仍需另行检验。

切分依赖小节级锚点，贪心切块限长保证了训练长度一致，却意味着未验证不受限整曲转录。用双动态时间规整将表情演奏对齐回量化乐谱后得到小节锚点，再切分为不长于 14.8 秒的对齐块，跨块结构连贯与长程调性维持仍是开放问题。部署条件同样未验证，原文未披露延迟、实时系数、吞吐与显存占用，最大输入按约 14.8 秒设计，流式分块与前瞻缓存均未说明。评测仅用客观 MV2H 五项平均，无人工听测对照，方差与失效案例也未系统呈现。

#### 评测与复现条件

单编制对照规模更小，多编制增益应理解为规模与多样性的联合效果，不作单项归因。萨克斯在预训练语料中完全缺席，其单声部 100.0 分的诊断价值限于模型未幻觉出多声部，不代表音高、节奏与和声全部正确。跨音色泛化仍需在更多未见乐器与重奏组合上检验，单点满分不能外推为普遍稳健。

复现前提需分三件事看，原文称源代码与 TuttiCorpus 数据集将在指定地址公开，论文提及的第三方链接本次可访问，但第三方转存不等同于作者已完成开源。权重是否提供下载、系统是否可直接运行在所给材料中均未明确。训练需 8 张 H800 卡约 6 天，微调需 6 张 H800 卡，数据按 95% 训练与 5% 测试划分，所给材料未见附录，复现时应以原文超参数与信号规格为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率为 22,050 Hz ，窗长为 2,048 点，步长为 160 点，功率谱经对数分贝归一化，频率仓为 1,025 个，单块最长不超过 14.8 秒，块长度记为 2,048 ，响度归一化至 -23.0 LUFS ，实时系数与前瞻延迟原文未披露
- **训练与评测数据**：合成语料 TuttiCorpus 含 363,610 个音频乐谱对，按 95% 训练与 5% 测试随机划分，由 NotaGen 按时期、作曲家与编制提示生成，经相似度审计去重，微调与评测用真实 ASAP 钢琴、四重奏与高低音萨克斯录音，萨克斯完全缺席预训练
- **算力与训练耗时**：预训练用 8 张 H800 卡约 6 天，每卡批量为 10 ，共 32 轮，微调在 6 张 H800 卡上每卡批量为 6 ，同样 32 轮，推理硬件与显存占用原文未披露
- **核心超参数与配置**：优化器为 AdamW ，预训练学习率为 \(2e-4\) ，微调为 \(1e-5\) ，含 1,000 步热身随后恒定，块级编码器与解码器各 9 层，字符级解码器 3 层，隐层 512 维，总参数 88.9M ，词汇表 128 字符， 0 至 2 号为特殊符号
- **推理速度与部署开销**：总参数为 88.9M ，最大输入约为 14.8 秒，自回归按小节块与字符两级生成，延迟、实时系数、吞吐与显存原文未披露
- **开源产物与协议状态**：原文称源代码与 TuttiCorpus 数据集将在指定地址公开，论文提及的第三方链接本次可访问，但第三方转存不等同于作者已完成开源，权重下载与直接运行状态需待仓库实际内容确认
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全乐器预训练在 ASAP 多音高以 70.7 分超越基线 63.3 分且总分 76.1 分高于 74.2 分，具备可核对的公开对比优势。

- 核心优势：四重奏总分 95.6 分大幅高于基线 84.9 分且声部 99.5 分远超 70.6 分，复调转录优势明确可验证。

- 核心优势：训练缺席的次中音与中音萨克斯声部均达 100.0 分理论上限，远高于基线 48.1 分与 40.1 分，跨音色迁移成立。

- 主要短板：ASAP 声部 87.5 分低于基线 88.4 分且和声单乐器 57.1 分高于全量 55.6 分，多乐器增益并非全子项一致占优。

- 主要短板：NotaGen 泄漏审计最小相似度阈值未量化且结论仅限 14.8 秒切分块，整曲转录与多声部泛化未验证。

- 主要短板：预训练需 8 卡 H800 约 6 天但推理时延与实时率未披露，无端到端部署实测支撑工程主张。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
