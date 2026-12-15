---
title: "Unified Music Identification for Tracks and Versions"
date: 2026-12-14
draft: false
description: "以三库三查询统一测准确率与两类鲁棒性，证明已有七个模型无法兼顾，Fish 在 10 s 查询下可行但受切分约束限制。"
tags: ["基准测试", "对比学习", "翻唱与曲目识别", "音频指纹"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "版本识别能否包含音轨识别：统一基准与 Fish 基线"
paper_digest_original_title: "Unified Music Identification for Tracks and Versions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-250"
paper_digest_workbench_source_sha256: "d37b5d9b1dccfb20da4e655d205b523c5dc5bf5ed3921e6e11611ac253edda65"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_250.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1ZSWkAX6COqPwY7-Sq3z6ufjFPWeoSWGj&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "翻唱与曲目识别"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以三库三查询统一测准确率与两类鲁棒性，证明已有七个模型无法兼顾，Fish 在 10 s 查询下可行但受切分约束限制。"
paper_digest_reader_sections: [{"heading":"同一录音与同一作品为何分属两种检索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三库三查询与分段检索如何保证可比性","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"相同乐句的片段团如何从弱标签中生长出来","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Fish 如何训练与推理以兼顾两种身份","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"边界错位与信息错配为何主导统一性能","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"动态阈值与难负例如何决定数据有效性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"10 秒前提与固定切分留下哪些未验证条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona"],"name":"R. Oguz Araz"},{"affiliations":["Sony AI"],"name":"Joan Serrà"},{"affiliations":["Sony AI","Sony Group Corporation"],"name":"Yuki Mitsufuji"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona"],"name":"Xavier Serra"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona"],"name":"Dmitry Bogdanov"}]
paper_digest_abstract_sha256: "8fb035ac98bf0eb8da066411d6014d970d50691d35dd61389a3271b56449a6c5"
paper_digest_sidecars: {"citation.bib":{"sha256":"8c1db8dba333e9ae4ebc4b15c1e01bb8eb0f0736aac76e958d7c9f27d532fcb4","url":"/audio-research-portal/client/papers/2026-12-14/conference-fddbb724f1ff87f5c93aba5f/citation.bib"},"citation.json":{"sha256":"a8d3622275add264c650eb93f886f9ada9c5f6dbedb921d1f3fd036af0c315a9","url":"/audio-research-portal/client/papers/2026-12-14/conference-fddbb724f1ff87f5c93aba5f/citation.json"},"citation.ris":{"sha256":"d947c6ce86ca8d570f4327ddab26ea07c712ed045c4fa485cf70579164223841","url":"/audio-research-portal/client/papers/2026-12-14/conference-fddbb724f1ff87f5c93aba5f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8c9d8f098a9319da1339c5fe52dffca2ea0224cd2212c2a88cf8ea550caace37","url":"/audio-research-portal/client/papers/2026-12-14/conference-fddbb724f1ff87f5c93aba5f/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-250"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_250.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1ZSWkAX6COqPwY7-Sq3z6ufjFPWeoSWGj&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0593b3d5b68d8a5e1dce61299cfa5ab6e0b16126d0c20af5869aa7726adf88d3"
paper_digest_api_reader_plan_sha256: "54623d514283bc1777ab1cddca30f26a6b99de4609d53e82a53d3bca657b18bb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "712f62c1d393e79946fd2b5f160fadae0bb90143288b4e829b8d606d2a8b4748"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b8c09c3ef4d987c2b431283f133d03d14a7682f05acb3acdd71ab0205c6b18e9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c3ea23250a6ff64dc83b4627f71e489e356675c08cb6aa9a2aa0d4f098f48802"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fee8564a91dfc6a7c3e379dc142f340be52338cd306f9c4e8b54081f48588ad6"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"task","id":"task.cover-song-identification","label":"翻唱与曲目识别"},{"facet":"task","id":"task.fingerprinting","label":"音频指纹"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 版本识别能否包含音轨识别：统一基准与 Fish 基线

> 英文题目：*Unified Music Identification for Tracks and Versions*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-250`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_250.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZSWkAX6COqPwY7-Sq3z6ufjFPWeoSWGj&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification)；[音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- R. Oguz Araz：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Joan Serrà：Sony AI
- Yuki Mitsufuji：Sony AI；Sony Group Corporation
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona

## 📌 核心摘要

**问题与瓶颈：** 音轨识别（track identification，TI）以音频片段为输入，在曲库中找回完全同一录音，版本识别（version identification，VI）则找回同一音乐作品的不同演绎，如翻唱、混音与现场版本。由于每首音轨都是自身最相近的版本，论文追问 VI 能否包含 TI，以在一个系统中同时提供录音级与作品级身份信息。现有分工存在根本缺口：神经 TI 模型多用 1 s 上下文短片段嵌入保留录音声学细节，只针对混响与背景噪声等音频退化做自监督增强，对移调与变速等信号操作脆弱；VI 模型则用 20 s 级长片段嵌入抑制演绎差异，只针对调速与转调训练，对真实采集链中扬声器、房间与麦克风退化缺乏系统性评测。

**核心思路与方法架构：** 与最接近的弱监督基线 CLEWS 相比，实质增量是全监督学习与面向双任务的数据构造，保留恒 Q 变换（Constant-Q transform，CQT）输入与主干架构，仅去掉前端频率步幅并对嵌入做 L2 归一化。沿一条 20 s、16 kHz 单声道训练片段看，系统先切分为固定窗、经 CQT 得到时频表示，再由网络映射为单个向量；训练时以平方欧氏距离计算三元组损失，边际为 0.2，每个批次独立采样 220 个片段团块并挖掘最难负样本，推理时用近似最近邻检索按向量距离排序，不做时域平均或学习聚合。团块构造先用冻结的预训练 CLEWS 对版本对计算片段距离矩阵，以每矩阵第 5 百分位距离为动态阈值，经泛洪填充找高相似盆地并只保留盆地最低点，再按 19 s 重叠跨版本分组为 644 k 个片段团块，从而恢复被阈值丢弃的困难正样本对。模型从零训练，无冻结层，TI 的 10 s 查询被编码为单个向量，论文未说明流式因果约束，评测为离线检索。

**关键实验与核心代价：** 在 Discogs-VI 测试集干净全曲 VI 查询上，以平均精度均值（mean average precision，MAP）在 N = 10 k 处衡量，Fish 为 0.687 ± 0.002，高于 CLEWS 的 0.628 ± 0.002；在操作与退化叠加查询上，Fish 为 0.612 ± 0.002，高于 CLEWS 的 0.523 ± 0.002，方向均为越高越好（↑），显示退化增强带来联合鲁棒性。在同一 Discogs-VI 干净条件下，音轨模型的 VI 能力基本缺失，NMFP 的 MAP@10 k 仅为 0.010 ± 0.000，远低于 Fish 的 0.687 ± 0.002，构成反例。检索约束分析显示，将 Fish 数据库片段统一为 10 s 以消除信息失配后，无边界错位时音轨命中率（hit rate，HR）@1 达 99.9，版本 HR@1 达 100.0，而 2.5 s 上界错位时分别回落至 92.7 与 99.6，说明错位是主要代价来源。主导消融中动态阈值 D2 的 VI 干净 MAP 为 0.611，高于静态阈值 D1 的 0.551，而 D4 上难负样本挖掘达 0.738，高于半难挖掘的 0.686。训练代价为 4 张 NVIDIA L40S 上约 4 天的 FP16 混合精度训练，VI 评测每种查询类型预算为 4 h。

**适用边界与深读导览：** 结论成立前提是 TI 查询有 10 s 音频可用，且数据库切分、跳步与查询时长匹配，短于 10 s 的查询必然面临信息失配，论文未覆盖该失效区；Discogs-VI 中翻唱版本作为难干扰使 TI 更具挑战，等价版本如复制与重制母带会造成真值歧义。20 s 数据库片段利于 VI 但损害 TI，10 s 片段则相反，统一模型需在时长上权衡，论文未提供听感试听页。值得深读的线索是动态阈值与难负样本如何共同决定乐句级团块质量，以及边界错位与信息失配这两个检索约束如何分别限制版本内与跨版本排序。

## 🔗 开源与复现资源

- 论文所列链接：<https://mtg.github.io/discogs-vi-dataset/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一录音与同一作品为何分属两种检索

#### 任务定义与统一提问

在音乐库中给定一段音频片段，音轨识别要在库中找到完全相同的录音，而版本识别要找到同一音乐作品的不同演绎，例如翻唱、混音与现场版本。原文把两者关系概括为每一首音轨都是其自身最接近的版本，并据此提问版本识别能否包含音轨识别。统一系统若成立，就能在同一套向量中同时给出录音身份与作品身份，服务于发现与版权管理。这一提问的前提是查询时长，本研究把音轨识别查询固定为 10 s 片段，把版本识别查询固定为整轨。

#### 输入与监督的不对称

音轨识别的输入通常很短，原文总结为 1 s 上下文与 128 维左右的向量，目标是保留刻画唯一录音的声学细节。多数已有音轨识别模型采用自监督学习，用同一片段的增强构造正例，但增强只覆盖音频劣化而很少覆盖信号操作。劣化指播放与采集引入的失真，操作指编辑阶段有意改变音高与时间的变换。两类失真物理来源不同，模型只见其中一类就难以在另一类下保持准确。

版本识别则走相反方向，需要压制录音与演绎差异而保留作品身份，输入通常更长，原文总结为 20 s 上下文与 1024 维左右的向量。字节覆盖系列与对比学习系列模型依赖弱监督，因为版本标签只说明整轨同属一部作品，并不指出哪些秒级片段唱的是同一乐句。猎手式模型先训练分类模型再定位相似片段对，进入第二阶段全监督训练。只有该猎手式模型在训练中加入背景噪声，其余版本识别模型几乎不考虑劣化，系统性劣化评测此前缺失。

#### 基准与研究起点

这种不对称造成统一的瓶颈，音轨识别缺操作稳健性，版本识别缺劣化稳健性，而同时含多版本的库还会让版本成为音轨识别的难负例。原文因此提出统一基准，在共享库与各自外库上同时测量准确率与两类稳健性。三个测试库分别包含约 116 k 首、约 8 k 首与约 95 k 首完整音轨，版本识别查询约为 372 k 条整轨查询，音轨识别查询约为 633 k 条片段查询，总量超过 1,000,000 条。原文还训练名为 Fish 的版本识别模型去兼顾音轨识别，后续机制分析要回答其在干净查询下落后是向量本身不行，还是切分与检索约束造成的。

### 三库三查询与分段检索如何保证可比性

评测用三个曲库，Discogs-VI 约 116 k 首整轨同时服务两种任务，SHS100K 约 8 k 首只服务版本识别，NMFP 约 95 k 首只服务音轨识别。Discogs-VI 全部为官方上传，NMFP 取自以非职业录音为主的 FMA ，SHS100K 混合两者，因此域差异本身就是公平性前提。每种参考音轨派生 3 种查询，干净查询取自母带，操作查询经过编辑链，操作加劣化查询再经过播放采集链。音轨识别每轨随机取 10 s ，3 种查询对齐起始时刻并补偿变速导致的时间伸缩，版本识别则用整轨查询，共约 372 k 个版本识别查询与约 633 k 个音轨识别查询，总量超过 1 M 。

下图把编辑、播放与采集连成一条从左向右的链路，有助于一次看清三类查询取自何处。顶部用 Signal 与 Sound 区分电信号与空气中的声音，中部画出限幅器、扬声器、房间与麦克风的连接，底部四个方框列出每一环节的具体变换，红色方框标出评测实际使用的查询信号。

[![原论文 Figure 1：Music editing-playback-capture chain.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b8d4d29724da/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b8d4d29724da/figure-1.png)

*论文图 1：音乐编辑播放采集链路与三类查询信号来源示意（原论文 Figure 1）。*

链路起点是标为 Clean audio 的 Master track ，经过 Editor 得到 Manipulated track ，再经 Playback Device 、Room 与 Microphone 得到 Manipulated 加劣化轨迹，三者正是干净、操作与操作加劣化查询的来源。操作链每次恰选其一，移调 \(p\) 在 ［-12 ，12］ 半音内，时间伸缩 \(t\) 在 ［0.5 ，2.0］ 内，变速 \(s\) 在 ［0.5 ，2.0］ 内，或保持恒等变换，随后以 0.5 概率做 7 段参量均衡等处理。劣化链依次建模限幅器阈值 \(T\) 在 ［-12 ，-1］ dBFS 、高通截止在 ［20 ，150］ Hz 、信噪比在 ［-3 ，15］ dB 的加性噪声与房间脉冲响应等，信号超 0 dBFS 时峰值归一化或削波各以 0.5 概率执行。

分段与检索方式直接决定可比性，库端按训练上下文切分，NMFP 等音轨识别模型用 1 s 上下文与 0.5 s 跳步，其余模型用 20 s 或 45 s 或 10 s 上下文与 5 s 跳步且保证至少 50% 重叠。10 s 音轨识别查询对可变长模型只得到一个向量，对 1 s 模型则得到 19 个向量。检索不用轨级平均汇聚而用片段级向量，以倒排文件列表 IVF-Flat 做近似最近邻 ANN 检索，聚类数 \(nlists\) 取库大小的平方根，音轨识别探测 1% 聚类并取 \(k\) 为 1,024 ，版本识别探测 3% 聚类并取 \(k\) 为 10,240 ，每个查询序列保留每轨最佳片段参与排序。指标方向为 HR （命中率）越高越好，MAP （平均精度均值）越高越好，NAR （归一化平均排名）越低越好，版本识别以 \(N\) 为 10 k 计算 MAP 与 NAR ，HR 按样本计数命中而 MAP 按查询宏平均，两者不可互换。

### 相同乐句的片段团如何从弱标签中生长出来

Fish 的训练数据不是整轨标签，而是唱同一乐句的不同版本的 20 s 片段团。做法是把 Discogs-VI 训练集按 20 s 窗与 1 s 跳步切分，用预训练 CLEWS 模型逐片段编码，对每一对版本算片段级距离矩阵，距离越小越相似。静音片段经能量阈值剔除，非音乐片段经音频事件模型剔除并把对应距离置为无穷大，避免桥段与间奏等不唱同一乐句的片段对污染正例。这一设计把训练时的采样方向固定为从同一片段团内跨版本抽锚与正例，与推理时从查询到库的检索方向相反，前者学乐句不变性，后者测跨库最近邻。

下图展示三个版本两两之间的距离地形，是理解动态阈值与漫水填充的钥匙。左上为 Version 0 对 Version 1 ，右上为 Version 0 对 Version 2 ，左下为 Version 2 对 Version 1 ，横纵轴均为片段序号，颜色条为 CLEWS 得分从 0.0 到 2.0 ，白色轮廓线圈出方法判定的高相似区。

[![原论文 Figure 2：Pairwise segment-level distance matrices of 3 musical versions, computed on audio segments of 20…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b8d4d29724da/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b8d4d29724da/figure-2.png)

*论文图 2：三版本片段距离地形与白色轮廓圈出的高相似乐句区（原论文 Figure 2）。*

深色背景对应高分即不相似，橙黄亮斑对应低分即高相似，且多呈沿对角延伸的条带，说明同一乐句在不同版本中以相近顺序出现但起止时刻漂移。白色轮廓线包住每块亮斑的核心，左上子图在中部与下部分别圈出两条长带，右上子图在同样位置呈现更短更斜的对应带，左下子图延续这一对应关系。原文把每块洼地的最低点称为孔，把连通的低于阈值邻域称为盆地，只取孔作为高置信代表对，再把重叠 19 s 的孔跨版本编组为片段团，既去重又以传递性找回被阈值丢掉的难正例。

该流程从 317 k 首音轨与 74 k 个音轨团中得到 644 k 个片段团，含 97 M 对 20 s 片段且时间戳精度为 1 s 。静态阈值在相似与困难版本间难以兼顾，原文改用每矩阵第 5 百分位距离做动态阈值，低于阈值才允许进入盆地。盆地含大量围绕高置信对的冗余对，只保留孔可平衡训练采样。最终同一片段团内跨版本采样保证正例真正唱同一乐句，这是 Fish 能做全监督三元组学习的前提，也是与 ByteCover3 和 CLEWS 只做弱监督的实质增量。

### Fish 如何训练与推理以兼顾两种身份

#### 结构与采样目标

Fish 的结构与 CQT （恒 Q 变换）输入完全沿用对比学习系列模型，唯一改动是去掉前端频率步长并对输出向量做 L2 归一化，原文未披露 CQT 频点数与嵌入维度的具体数值。每次迭代独立采样 220 个片段团，采样概率按所属音轨团版本数的对数计数加权，每个团内先均匀选版本抽锚片段，再从另一版本抽正例。批内每个样本都做锚，以平方欧氏距离计算三元组损失，间隔为 0.2 ，并挖掘最难负例。

#### 增强与优化过程

优化器为 Adam ，学习率从 \(3 \cdot 10^{-4}\) 余弦退火至 \(3 \cdot 10^{-5}\) ，共 100,000 次迭代，以 FP16 自动混合精度在 4 张 L40S 上耗时约 4 天。增强顺序为效率做了近似，理想顺序应完全跟随编辑播放采集链的先操作后劣化，实际先在波形上做劣化再提取 CQT ，最后在 CQT 上做操作。除时间平移恒执行且最大平移 1 s 外，其余操作各自以 25% 概率独立执行。劣化用神经指纹训练集的背景噪声、房间脉冲响应与麦克风响应，噪声按信噪比在 ［0，12］ dB 内混合。

操作含 ［0，12］ 半音的调性平移、比率在 ［0.55，1.80］ 内的时间伸缩，以及沿时间与频率轴占比在 ［0，15］ % 内的谱掩蔽。训练时前向从波形到向量，梯度经三元组损失回传更新编码器，推理时不再更新参数。这种先波形劣化后变换域操作的安排牺牲了严格物理顺序，但保留了两类失真的覆盖，使版本乐句聚类同时见过操作与劣化形态。

#### 推理方向与代价含义

推理执行路径与训练采样方向相反，查询向量到库向量做最近邻搜索而非反向生成。10 s 音轨识别查询对 Fish 只得一个向量，而 20 s 库向量总结更长上下文，由此产生信息错配。数据库按 5 s 跳步建索引，查询与库边界随机错位上限为跳步的一半，即 Fish 为 2.5 s ，神经指纹模型为 0.25 s 。Fish 以可变长方式一次编码整段查询，神经指纹模型以 1 s 窗与 0.5 s 跳步对同一 10 s 查询产出 19 个向量再分别检索。

部署代价差异正在于此，短窗短跳步以 10 倍量级的向量数与 19 倍的每录音搜索次数换取对齐精度，但其向量维度约为 8 分之一，单次搜索的运算量更小。Fish 的 5 s 跳步下限还受每个版本识别评测类型 4 h 计算预算约束，缩短跳步虽能减小错位但在大库下不可行。原文未披露前瞻窗口、缓存、流式分块与 RTF （实时因子）等时延数字，因此复现只能按离线整段检索理解，不宜外推到流式唤醒场景。

### 边界错位与信息错配为何主导统一性能

结果先讲协议公平性，共享的 Discogs-VI 库同时测两种任务且版本互为难负例，外加 SHS100K 只测版本识别、NMFP 只测音轨识别以看域迁移。音轨识别查询固定 10 s ，版本识别查询为整轨，分段、跳步与 ANN 参数按前文固定。指标方向为 HR@1 与 HR@10 越高越好，MAP@10 k 越高越好，NAR@10 k 越低越好，原文以 95% 置信区间报告波动。本研究无人工听测 MOS ，只有检索命中与排序指标，不存在神经代理与人工听感背离的判读问题，但仍需区分按样本计数的 HR 与按查询宏平均的 MAP ，前者看首位命中，后者看前 10 k 名内的平均精度。

主表趋势可分四句概括，音轨识别模型在干净查询上占优而几乎无版本识别能力，Fish 与 CLEWS 在版本识别上可实际支撑检索且兼顾音轨识别，CLAP 在干净与操作音轨识别上尚可但版本识别失效，CoverHunter 与 ByteCover2 在两任务上均偏弱。原文特别指出 Fish 在 Discogs-VI 操作加劣化查询上两项指标均超 NMFP ，而在 NMFP 库上 NMFP 以 HR@1 领先、Fish 以 HR@10 领先，这与 NMFP 训练域匹配非职业录音有关。至少一个未胜出项是 PeakNetFP 在操作加劣化下急剧退化，说明只保声学细节而不抗操作与劣化的指纹难以统一。

下表聚焦 Fish 在消除信息错配后的边界错位实验，数据库改用 10 s 片段重建索引，跳步仍为 5 s ，查询仍为 10 s ，以 Track HR@1 与 Version HR@1 区分录音命中与版本命中。

| Misalignment (s) | Track HR@1 | Version HR@1 |
| --- | --- | --- |
| 0.0 | 99.9 | 100.0 |
| 2.5 | 92.7 | 99.6 |

表中两行均为 Fish 在 10 s 库段下的表现，错位上界为 0.0 s 时 Track HR@1 为 99.9 ，Version HR@1 为 100.0 ，错位上界为 2.5 s 时对应为 92.7 与 99.6 。同为 2.5 s 错位下版本命中远高于录音命中，说明参考轨的版本排到了参考轨本身之前。消除错位后两项指标均接近满分，剩余差距归因于数据集中复刻与扩展混音等效版本带来的真值歧义。结合原文在保留 20 s 库段的对照，可判定统一差距主要来自检索约束而非向量空间本身，NMFP 以短窗与短跳步天然避开这两项约束。

### 动态阈值与难负例如何决定数据有效性

消融固定训练 40,000 次迭代与单卡验证流程，以半难负例为稳定比较基线，隔离数据清洗各阶段的贡献。D1 为全版本对下距离低于静态阈值 1.0 的全部片段对，D2 改为每矩阵第 5 百分位动态阈值，D3 再限为漫水填充找到的局部极小孔，D4 把跨版本重叠 19 s 的孔编组为片段团。负例策略分 SH （半难）与 H （难），主实验在 D4 上用难负例，其余阶段用半难负例以避免不稳定。

下表展示 D1 至 D4 在两种负例策略下的音轨识别与版本识别表现，中间两列为音轨识别干净与操作加劣化下的 HR@1 ，后两列为版本识别对应条件下的 MAP@10 k 。

| Data | N.M. | Clean | TI Manip. & Deg. | Clean | VI Manip. & Deg. |
| --- | --- | --- | --- | --- | --- |
| D1 | SH | 86.5 | 40.9 | 0.551 | 0.359 |
| D2 | SH | 86.1 | 45.7 | 0.611 | 0.469 |
| D3 | SH | 81.3 | 46.7 | 0.697 | 0.552 |
| D4 | SH | 84.5 | 51.6 | 0.686 | 0.550 |
| D4 | H | 90.3 | 64.6 | 0.738 | 0.645 |

表中 Fish 在 D1 半难下四格为 86.5 、40.9 、0.551 与 0.359 ，在 D2 半难下为 86.1 、45.7 、0.611 与 0.469 ，在 D3 半难下为 81.3 、46.7 、0.697 与 0.552 ，在 D4 半难下为 84.5 、51.6 、0.686 与 0.550 ，在 D4 难负例下为 90.3 、64.6 、0.738 与 0.645 。动态阈值主要提升版本识别，限为局部极小后版本识别再提升，编组为片段团在半难下无明确增益，但配难负例取得全部四格最优。

另一处缺失对照值得说明，难负例在 D3 上收敛但推理不稳定，原文称无法刻画根本原因，因此不能把难负例增益简单归因于数据量。原文还报告把库段与查询同改为 10 s 可提升音轨识别但大幅降低版本识别，说明单一时长难以两全。本表只隔离数据构建维度，时长权衡需另看时长对照，两因素同变时只报联合差异，不把同一增量重复归因。

### 10 秒前提与固定切分留下哪些未验证条件

#### 约束归因与开放问题

统一结论严格依赖 10 s 查询可用这一前提，若查询短于 10 s 则版本识别所要求的下限时长必然带来信息错配，原文明确留作开放问题。边界错位来自查询起点与库切分网格的随机偏离，其上限为跳步的一半。原文以 5 s 跳步为版本识别模型建库并以 0.5 s 跳步为音轨识别模型建库，分别对应 2.5 s 与 0.25 s 上限，且跳步保证相邻库段至少 1/2 重叠。其中 5 s 跳步还受每个评测类型 4 h 计算预算下限约束，在共享库规模下缩短跳步并不可行。音轨识别查询为每轨随机截取 10 s 音频，各查询类型起点对齐并考虑变速影响，以保证查询位置独立于库切分。

信息错配来自查询与库向量概括时长不一致。Fish 以 20 s 上下文建库，却以单个向量概括 10 s 查询，而 NMFP 以 1 s 上下文建库，查询与库向量概括时长一致，因此不存在此类错配。库轨均按各自训练上下文时长切分，可变长处理将每个 10 s 查询压缩为单个向量，而短窗方案为同一查询输出 19 个向量。这种切分与查询时长的不对称是理解后续对照的关键，也是短查询必然受限的根源。原文指出测试集规模下缩短跳步以减小错位并不可行，因而转向验证集穷举检索来分离两项影响。

为分离两项约束，原文在验证集上以穷举检索对照随机采样查询与移到最近网格点的对齐查询，并区分音轨 HR@1 与版本 HR@1，前者要求命中同一录音，后者只要求命中同一作品版本。为同时消除信息错配，原文进一步以 10 s 库段重提库向量并保持 5 s 跳步，此时错位下音轨命中远低于版本命中，说明版本更靠近查询而非参考录音本身。一旦同时消除错位，Fish 接近满分，剩余差距来自复刻与扩展混音等效版本造成的真值歧义。结合两组对照，原文将差距归因为检索约束而非向量空间局限。

#### 工程代价与时长选择

工程选型上短上下文与短跳步以索引膨胀换精度。短窗方案为每个查询输出 19 个向量，向量数约 10 倍，每录音搜索数约 19 倍，检索开销显著增加，但单向量维度仅为八分之一，单次距离计算更便宜。原文强调 NMFP 依靠短跳步与短上下文同时避开边界错位与信息错配，代价正在于此。这种以更大索引与更多搜索换取对齐精度的做法，与版本识别模型以长上下文压缩索引的做法形成鲜明对比。维度差异部分抵消了向量数量带来的运算压力，但并未改变索引规模与搜索次数的基本权衡。

时长选择存在明确权衡。Fish 用 20 s 上下文保持版本识别，改用 10 s 库段可改善音轨识别却明显损伤版本识别，说明单一时长难以两全。未来工作需搜索统一最优训练上下文时长，更短于 10 s 的查询表现仍是开放问题，若版本识别确有下限时长，更短查询必然附带信息错配。更强的抗操作音轨识别模型可能让基准更难，但原文判断其仍难具备版本识别能力，因为保留录音细节与保留作品身份的方向本来相反，抑制声学细节才能跨版本匹配。

#### 复现规格与资源说明

复现需按 16 kHz 单声道重采样，以音频增强工具复刻操作与劣化链，并采用神经指纹测试集中的背景噪声、房间脉冲响应与麦克风脉冲响应。检索采用 GPU 加速库的倒排文件平面索引近似最近邻，聚类数取库大小平方根，探测比例按音轨与版本两类检索分别取 1% 与 3%，每查询向量取回较多候选后再按每轨最优片段排序，音轨与版本分别以命中率与平均精度类指标衡量。论文在正文给出代码与训练权重地址，并指向版本识别数据集页面，读者可按文中地址自行查找核对。所给材料尚无法确认作者代码与权重已公开可用，数据集链接亦尚无法确认是可直接运行的公开资源，实际复现前需自行核对完整度。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz 单声道，库端上下文为 1 s 与 20 s 与 45 s 与 10 s ，跳步为 0.5 s 与 5 s ，训练切分另用 20 s 窗与 1 s 跳步，音轨识别查询固定 10 s ，操作参数含半音与时间比率与信噪比区间，劣化含限幅器与高通与混响。
- **训练与评测数据**：训练用 Discogs-VI 训练集切出的 20 s 片段团，共 644 k 个片段团与 97 M 对片段，源自 317 k 首音轨与 74 k 个音轨团，时间戳精度 1 s ，评测用 Discogs-VI 约 116 k 首与 SHS100K 约 8 k 首与 NMFP 约 95 k 首，共约 372 k 个整轨版本识别查询与约 633 k 个 10 s 音轨识别查询。
- **算力与训练耗时**：Fish 训练用 4 张 L40S GPU 以 FP16 自动混合精度耗时约 4 天，共 100,000 次迭代，消融验证用单卡训练 40,000 次迭代，版本识别每查询类型评测设 4 h 计算预算约束 5 s 跳步下限，检索用 NVIDIA cuVS 的 IVF-Flat 索引。
- **核心超参数与配置**：Adam 优化器学习率从 3 与 10 的幂次组合退火，起点为 3 乘 10 的负 4 次方终点为负 5 次方，批内每次采样 220 个片段团并按版本数对数加权，三元组损失用平方欧氏距离且间隔为 0.2 ，挖掘最难负例与半难负例对照，增强除 1 s 内时间平移恒执行外其余各以 25% 概率执行。
- **推理速度与部署开销**：原文未披露 RTF 与 TTFA 与显存数字，定性代价为 NMFP 类短窗方案向量数约 10 倍且每录音搜索数 19 倍但单向量维度约 8 分之一，Fish 库端 5 s 跳步与 20 s 上下文对应错位上界 2.5 s ，NMFP 对应 0.25 s ，近似检索探测 1% 与 3% 聚类并取 1,024 与 10,240 候选。
- **开源产物与协议状态**：原文声称代码与训练权重已共享并给出地址且元数据指向 Discogs-VI 页面，本轮第三方检查显示该数据集页面可用，但该记录只说明论文提到该链接，不等同于作者代码权重已公开可直接运行，实际运行需核对地址下代码权重与说明的完整度。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Fish 在 Discogs-VI 干净 MAP@10k 为 0.687±0.002 高于 CLEWS 的 0.628±0.002，退化 0.612±0.002 高于 0.523±0.002 且置信区间不重叠。

- 核心优势：D2 动态阈值 VI 干净 MAP0.611 高于 D1 静态 0.551，D4 难挖掘 0.738 高于半难 0.686，且 10s 库无错位时音轨 HR@1 达 99.9 版本达 100.0。

- 主要短板：SHS100K 干净 Fish0.806±0.007 与 CLEWS0.805±0.006 置信区间重叠为持平例外，且干净 TI 侧 NMFP 的 HR@1 大幅领先 Fish，未全面领先。

- 主要短板：D3 加难挖掘收敛但推理不稳定原因未明，D4 半难 0.686 与 D3 半难 0.697 无明确收益，稳定性依赖团块分组适用范围受限。

- 主要短板：短于 10s 查询必然信息失配性能未知，20s 利 VI 而 10s 利 TI 需权衡，等价版本致真值歧义且 ANN 近似与 5s 跳步受 4h 预算约束。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
