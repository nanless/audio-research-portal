---
title: "JAM: A Tiny Flow-based Song Generator with Fine-grained Controllability and Aesthetic Alignment"
date: 2026-12-09
draft: false
description: "JAM 针对歌词到歌曲缺少词级时间与时长控制的问题，用 530M 参数整流流模型统一词级音素对齐与双层时长约束，并以合成偏好迭代提升审美，在 JAME 上将词错误率降至 0.1507，代价是分布距离上升与依赖准确词级标注。"
tags: ["基准测试", "流匹配", "偏好优化", "歌唱生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "JAM 以词级时间控制与合成偏好做小参数歌曲生成"
paper_digest_original_title: "JAM: A Tiny Flow-based Song Generator with Fine-grained Controllability and Aesthetic Alignment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.48"
paper_digest_workbench_source_sha256: "76096e7f17cc11831d84b10e519da315e5e5195ac6027fbcabc7a877ef512e51"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.48/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.48.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "歌唱生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "JAM 针对歌词到歌曲缺少词级时间与时长控制的问题，用 530M 参数整流流模型统一词级音素对齐与双层时长约束，并以合成偏好迭代提升审美，在 JAME 上将词错误率降至 0.1507，代价是分布距离上升与依赖准确词级标注。"
paper_digest_reader_sections: [{"heading":"歌词到歌曲为何难在长时长下兼顾可懂度与结构","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"JAM 以 530M 整流流统一词级对齐与时长风格条件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"词级音素上采样与双层时长控制如何约束生成位置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练与合成偏好迭代如何做审美对齐","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"JAME 跨流派评测显示可懂度领先与分布距离代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时长门控与音素排布消融揭示的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"词级标注依赖与复现边界下的适用条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanyang Technological University"],"name":"Renhang Liu"},{"affiliations":["Nanyang Technological University"],"name":"Chia-Yu Hung"},{"affiliations":["Nanyang Technological University"],"name":"Navonil Majumder"},{"affiliations":["Singapore University of Technology and Design"],"name":"Dorien Herremans"},{"affiliations":["Nanyang Technological University"],"name":"Soujanya Poria"}]
paper_digest_abstract_sha256: "ef6cd645d6a1043660555a5a9599eb0b52709c1fb6c0566eafe6fb2560e3ff87"
paper_digest_sidecars: {"citation.bib":{"sha256":"ee92be62d7b7c50478e9e4eb63d4c2c67fee746600048967ca9970b914680acd","url":"/audio-research-portal/client/papers/2026-12-09/conference-d0864e9dbc9353b796a95113/citation.bib"},"citation.json":{"sha256":"cb7a9a09fe5840333c5c63be3c770f1e3042e6db92600ca81d60fdef74eb9ce3","url":"/audio-research-portal/client/papers/2026-12-09/conference-d0864e9dbc9353b796a95113/citation.json"},"citation.ris":{"sha256":"cfab3dc5520ed070698965b09394837895f35afcd8e3178c52b47ae6af1622b7","url":"/audio-research-portal/client/papers/2026-12-09/conference-d0864e9dbc9353b796a95113/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d4b61e824637329328d48e412528faed5595d035c653bbf5cfadaf54d6bd1eee","url":"/audio-research-portal/client/papers/2026-12-09/conference-d0864e9dbc9353b796a95113/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.48"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.48"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.48"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.48/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.48.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "499dd550f475d5bdc05474c98049a0171c80367302611843395d7d2e3cd72d3f"
paper_digest_api_reader_plan_sha256: "78ac6bd8b8e92dd5814bd6d59ea3d515fd56b8d60872c51a865ddb555815f890"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a2ca50121ae3016fb93753928ffadb147d2ff7b938f9517d23d16f1aaa086f05"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9f38df6056b394fbec80222eaf64c869efa179db1cee81517fcf6d6b9845e6f6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "05be1eb6aea017a536c939cdaf8fce8f28c09726579913e772ba11853704739d"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9cada2ef263c218532fbeff81d46cf95fe98b95417bd332b14e09ba06f1a2939"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"task","id":"task.singing","label":"歌唱生成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "035533d98a777c4d17ebf07313e71ead9a17e64e366f6ae39c43280980e33e6d"
paper_digest_publication_view_derivation_sha256: "d72c6c47f5821e5dc9113740c50e78b3615e218f67cd50ad08caef1b98ab6652"
paper_digest_publication_view_article_sha256: "1e442dfa9acf7638952cc678bff1f522f9b204e1cdb99624a63d0273190b2a45"
---

# 📄 JAM 以词级时间控制与合成偏好做小参数歌曲生成

> 英文题目：*JAM: A Tiny Flow-based Song Generator with Fine-grained Controllability and Aesthetic Alignment*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.48`
> DOI：`10.18653/v1/2026.findings-emnlp.48`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.48/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.48.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Renhang Liu：Nanyang Technological University
- Chia-Yu Hung：Nanyang Technological University
- Navonil Majumder：Nanyang Technological University
- Dorien Herremans：Singapore University of Technology and Design
- Soujanya Poria：Nanyang Technological University

## 📌 核心摘要

**问题与瓶颈：** 歌词到歌曲生成需由歌词、风格提示与目标时长联合生成 44.1 kHz 立体声全曲，最长 230 秒，并保持语言内容、韵律与伴奏的结构一致。现有自回归路线能维持长程连贯但解码缓慢，扩散路线保真度较高但生成较慢且词与音频对齐较弱。DiffRhythm、ACE-Step、LeVo 与 YuE 等开源系统参数量为 1.1B 至 8B，仅提供粗粒度时序控制，词错率（WER，越低越好 ↓）与音素错率（PER，越低越好 ↓）较高，且缺乏对歌曲总时长与间奏尾奏的精确控制。

**思路与架构：** 与最接近基线的实质差异在于保留整流流 DiT 主干与冻结音频变分自编码器（VAE）的同时，新增词级音素对齐、词元级时长偏置与迭代合成偏好对齐。JAM 含 16 层类 LLaMA Transformer，参数量为 530M，学习由标准正态先验到 VAE 潜表示的整流流速度场。歌词先转为词级时间标注，再经 DeepPhonemizer 转为国际音标并以 4 倍因子上采样，用歌曲填充符 `` `<S_F>` `` 与人声填充符 `` `<V_F>` `` 构造时序音素序列，经嵌入与卷积下采样得到与潜序列对齐的歌词条件。风格条件来自 MuQ-Mulan 共享表示，目标时长同时以全局嵌入与超出目标区的可学习偏置区分有效内容与填充静音，融合特征经前 8 层残差注入后由 Euler 求解器积分生成波形。训练分预训练、监督微调与直接偏好优化三阶段，VAE 参数冻结，推理采用多条件无分类器引导分别控制人声与风格强度。

**证据与代价：** 在 250 首跨 5 流派 JAME 评测集上，JAM 的 WER 为 0.1507，低于次优 DiffRhythm 的 0.3481，PER 为 0.1011，低于 DiffRhythm 的 0.2643。风格相似度 MuQ 为 0.7593，高于 YuE 的 0.705，流派准确率为 0.704，高于 YuE 的 0.702，内容欣赏度（CE，越高越好 ↑）为 7.4229，高于 LeVo 的 7.3783，Fréchet 音频距离（FAD，越低越好 ↓）为 0.2038，低于 ACE-Step 的 0.2296，而内容有用度（CU）、制作复杂度（PC）与制作质量（PQ）分别以 7.7046、6.2038 与 8.0639 次于 LeVo 的 7.7794、ACE-Step 的 6.3117 与 LeVo 的 8.1794。SongEval 整体连贯度（CO）、音乐性（MU）、记忆度（ME）、结构清晰度（CL）与自然度（NA）五维为 4.4163、4.2929、4.4276、4.2033 与 4.2026，均高于各基线对应最高值。8 名音乐背景评分者对 10 段歌词的 1 至 5 分人工听测中，JAM 在欣赏度 3.48、音乐性 3.73 与结构清晰度 3.7 上高于 LeVo 的 3.0、3.42 与 3.27，在音质 3.75 与自然度 3.66 上低于 LeVo 的 3.84 与 3.77。代价方面，三轮直接偏好优化将 PQ 从监督微调的 7.5915 提升到 8.0639，但 FAD 从 0.1479 上升到 0.2038，词元级时长控制将目标区后均方根幅度（RMS）相对占比从 35.96% 降到 0.41%。论文同时报告与训练奖励独立的 Audiobox-aesthetic 评测以验证泛化。

**边界与导读：** 结论成立前提是推理时可获得准确词级时长标注、输入为英文歌词且风格嵌入与目标时长有效，论文声称代码、模型权重与 JAME 评测集在 <https://github.com/declare-lab/jamify> 提供，本次仅依据论文文本记录，未独立验证链接可访问性与仓库内容完整度。缺失或含噪时长、快节奏说唱与多音节拖腔、非英文歌曲及实时延迟场景均未验证。欲深究整流流目标、条件融合与偏好损失形式可查阅下文方法概述与细节详述，消融与时长预测分析可查阅下文实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/declare-lab/jamify> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 歌词到歌曲为何难在长时长下兼顾可懂度与结构

歌词到歌曲需要同时生成人声与伴奏，并让语言内容落在合理的音乐结构上。演唱涉及字与音节的起止、换气与乐句停顿，伴奏则有前奏、主歌、副歌与尾奏的铺陈。若时间信息只给到句子或段落级别，模型容易把词挤在一起或拖长，导致听感含混与结构松散。词级起止与全曲时长因此成为关键约束，既决定咬字清晰度，也影响乐句呼吸与段落过渡的自然程度。

#### 从独唱到全曲的 3 条路线

近年来音乐生成沿 3 条路线展开。歌声合成从歌词与音符产生演唱，常结合音色克隆。文字描述到音乐把情绪或特征提示转为纯伴奏，与文字到音频模型思路相近。歌词到歌曲则要同时产生人声与伴奏，并保持两者协调，这是本文的重点。已有实现分为两类。自回归模型逐段产生离散音频符号，长程连贯较好但解码缓慢，生成数分钟歌曲代价很高。扩散类方法在隐空间迭代去噪，保真度与条件灵活性较好，但在生成速度与细粒度歌词音频对应上仍有困难，难以精确指定每个词何时出现。

歌词到歌曲的难点在于语言与音乐的双重对齐。音节需要贴合节拍与旋律起伏，乐句需要留出换气与间奏，全曲还需维持数分钟的音质稳定。开放模型已能给出可听的完整歌曲，但在词级落点、发音可懂度与时长可控性上仍有差距，这正是后文词级控制与时长建模要解决的问题。风格条件来自参考音频片段或文字描述，经由音乐表征模型映射到共享空间，为音色与结构提供全局指引。

#### 输入输出与现有开放模型的短板

论文把输入输出定义得很具体。输入为全曲歌词，每个词附带开始与结束时间，另有目标时长与风格条件，风格可以是一段参考音频或一段文字描述。输出为 44.1 kHz 立体声完整歌曲，最长 230 秒。变分自编码器负责在隐空间压缩与重建音频，主体为 16 层类大语言模型变换器结构，在隐空间学习由噪声指向歌曲隐表示的直线轨迹。目标时长同时以全局嵌入与填充区偏置两种方式注入，以约束有效演唱区与尾部静音区。

评测需要避免数据污染，因为各家训练集均未公开且多为版权音频。开放模型 DiffRhythm、ACE-Step、LeVo 与 YuE 已能给出可供娱乐的完整歌曲，但论文指出 4 个具体短板。模型体积大导致推理慢，时间控制粗糙而无词级对应，词错误率与音素错误率偏高，且缺少对全曲时长的有效约束。JAM 即为回应这些短板而设计，其 530M 参数规模约为 DiffRhythm 1.1B 的一半，强调更快的推理与更细的时间控制。为此，JAM 联合接受歌词、目标时长与风格 3 类条件，并以合成偏好数据迭代做直接偏好优化，以贴近听众审美。同时论文发布 250 首、覆盖 5 个流派的公开评测集 JAME，所有歌曲均取自主要对比模型训练期之后的新发行，以减少污染。评测覆盖演唱可懂度、风格贴合与内容审美三方面，后续章节分别对应词级控制、时长建模与偏好优化的效果。

### JAM 以 530M 整流流统一词级对齐与时长风格条件

JAM 的实质增量在于把词级时间输入作为一等条件，而非事后对齐。模型主体为 16 层类 LLaMA 扩散变换器，参数量约 530M，仅为 DiffRhythm 1.1B 的一半左右。音频编解码器直接沿用 DiffRhythm 的变分自编码器，其编码器取自 Stable Audio Open，解码器经微调以重建高品质音频，该模块在 JAM 训练中保持冻结。

下图为论文第 3 页页顶给出的完整架构与训练流程示意，可作为全篇条件注入与三阶段训练的总览。阅读时先看顶部变分自编码器与中间 16 层变换器主体，再沿上方预训练与迭代优化分支与下方词级时间分支展开，最后对照右侧时长预测与转录模块理解推理与训练分工。图中歌词示例与填充符号命名与后文音素上采样直接对应。

[![原论文 Figure 1：A depiction of our proposed architecture and training pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3860c15910f7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3860c15910f7/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 1（完整原页）。

*论文图 1：JAM 完整架构与训练流程：变分自编码器、16 层变换器、词级对齐与时长风格条件（原论文 Figure 1）。*

图中顶部为变分自编码器与 16 层类 LLaMA 变换器堆叠，中间浅蓝块标示 JAM 策略并配有回环箭头，上方分支标示预训练得到 JAM 基础版本与迭代偏好优化，下方分支展开词级时间与音素排布。左下图例区分 SONG_FILLER 与 VOCAL_FILLER，中间歌词框以 Should old acquaintance 为例，上方给出对应音素串，右侧黄色模块并列时长预测与 Parakeet，前者标示用于推理，后者标示用于训练并连有波形图标。该页下方正文另行解释编码器来源与整流流公式，属于文字论述而非图内结构。

训练分为 3 段。先用随机裁切的 90 秒片段预训练，再用全长歌曲微调至 230 秒，最后做 3 轮迭代直接偏好优化。风格嵌入来自 MuQ-Mulan 的音乐音频文本共享空间，全局时长嵌入与词级偏置共同约束有效音乐区与静音填充区，推理时对风格与歌词使用分离的无分类器引导强度。

### 词级音素上采样与双层时长控制如何约束生成位置

词级对应先把每个词转为国际音标形式。论文使用 DeepPhonemizer 把词拆为音素，再按隐序列长度上采样 4 倍，得到长度为 4 倍隐长度的音素序列。这样即使快歌每秒音素数超过隐帧率，也能在更密的网格上放置音素，避免拥挤在同一帧。音频编解码器本身不再训练，只负责波形与隐表示之间的转换，生成建模集中在隐空间的速度场回归，目标是拟合由噪声指向真实歌曲隐表示的直线方向。编解码器沿用 DiffRhythm 的变分自编码器，其编码器借自 Stable Audio Open，解码器经微调可从压缩音频的隐表示重建高质量波形。立体声音频被编码为隐序列，其长度由隐帧率与时长相乘决定，解码器再将其还原为波形，生成过程只学习隐空间中由噪声指向真实隐表示的直线速度方向。

#### 音素排布与填充分工

序列中有两类填充。SONG_FILLER 表示无词演唱区，包括间奏、换气停顿与超出目标时长的尾部填充。VOCAL_FILLER 表示词边界内部的音素过渡区，论文把词内音素按平均长度稀疏排布，而非全部堆在词首。具体做法是先以 SONG_FILLER 铺满加长后的序列，再按每词起止时间换算为帧区间，在区间内以 VOCAL_FILLER 打底，并按音素个数均分区间长度，把各个音素放在等间隔位置。起止时间换算时先乘以隐帧率与上采样倍数再向下取整，得到词在加长序列中的起始帧与结束帧，两者之差即为词区间长度，除以词内音素个数再向下取整即得平均音素间隔，各音素按该间隔依次落位，其余位置仍保留过渡填充。经嵌入与卷积下采样后得到与隐序列等长的歌词条件，记为 \(c_{lyric}\)。这种稀疏均分保留了词内先后顺序，又给过渡留出空白，有助于改善咬字清晰度与演唱连贯性。歌词条件与时长条件以前八层逐层残差注入方式加强监督，使早期隐层即能获得明确的时间指引。该偏置只叠加在超出目标时长的尾部填充上，曲内间奏与换气停顿不叠加，从而区分曲内停顿与尾部填充。

#### 时长与风格条件的注入方式

时长控制分全局与符号两层。全局时长把目标时长编码为向量并广播到全序列，提供整体长度信号，记为 \(c_{dur}\)。仅用全局信号时全曲微调仍会超出目标时长，因此增加符号级控制，对超出目标时长的隐嵌入叠加可学习偏置 \(b_{pad}\)，以显式区分有效音乐与填充区，改善尾部静音预测。预训练固定长度为 90 秒，全曲微调固定长度为 230 秒，超出部分随机截断，不足部分以静音填充，有效目标时长取真实时长与固定长度中的较小者。风格条件同样重要。

每首训练歌曲取 10 个随机 30 秒片段计算风格嵌入，训练时随机选其一，记为 \(c_{style}\)。风格嵌入来自可同时表征音乐音频与文字的预训练表征空间。3 类条件与含噪隐表示拼接后经线性层融合，再加入卷积位置嵌入以保持短程连续，随后进入 16 层解码器堆叠，其中歌词与时长信号还以前八层逐层残差叠加的方式再次注入，以强化时间监督。训练采用两阶段丢弃，风格以 0.10 概率丢弃，当风格丢弃时歌词再以 0.50 概率丢弃，以解耦两种条件。推理从噪声出发，用欧拉求解器沿学习到的速度场积分，并分别调节风格强度与歌词强度，以单独控制音乐风格贴合与人声清晰度。

### 三阶段训练与合成偏好迭代如何做审美对齐

流匹配直接回归从噪声到目标隐表示的直线速度。记目标隐表示为 \(z_1\)，噪声为 \(z_0\)，时间为 0 到 1，中间样本为两者的线性插值，目标速度为两者之差。模型预测该速度，均方误差即为流匹配损失。时间步按对数正态分布采样以偏向中间噪声水平，训练更稳定且采样效率较高。推理时从噪声出发，用欧拉求解器沿已学速度场积分得到歌曲隐表示，再经解码器还原波形。音频编解码器沿用 DiffRhythm 的变分自编码器且训练期间冻结，只训练变换器主体。

#### 三阶段训练与超参分工

三阶段超参公开完整。预训练全局批量 32，学习率 7.5 × 10 的负 5 次方，750K 步，学习 90 秒片段生成。微调同样批量 32 与学习率，全长歌曲 250K 步，目标时长扩展至 230 秒。偏好优化每轮全局批量 8，学习率 5 × 10 的负 7 次方，20K 步，梯度累积 4。优化器均为 AdamW，全部在 8 张 H100 上完成，微调与偏好阶段启用梯度检查点以容纳全长序列。线性预热后接线性衰减的学习率策略贯穿三阶段，偏好阶段的偏好系数取 2000。训练时风格嵌入随机丢弃概率为 0.10，风格丢弃时歌词嵌入再以 0.50 概率丢弃，以解耦两路条件的控制作用。

#### 审美偏好数据的构造与损失搭配

审美对齐不用人工标注。每轮随机选 13,000 至 20,000 个风格与歌词组合，每个组合生成 5 个候选，用 SongEval 5 个维度平均分选出最高与最低作为胜负对，分差低于 0.15 的舍去。偏好损失沿用扩散偏好优化形式并适配流匹配，系数为 2000，另加权重为 0.2 的真值重建项，以防输出偏离风格与流派过远。该真值项按流匹配损失在真实数据上计算，偏好项则拉开胜负样本的相对似然差距。带真值项的版本在后文以 Round-i-GT 标记，用于在感知质量与风格保真之间取得平衡。推理时风格与歌词采用各自独立的引导强度，分别调节音乐风格贴合与人声清晰度的取舍。

#### 推理输入与时长预测的执行路径

推理与时长预测构成另一条执行路径。理想输入是准确词级时间戳，但非专业用户难以提供。论文试验了大模型预测连续时间戳与节拍量化两种替代，前者即使加入句子边界与段落标签仍明显下降，后者把时间戳量化到 1/4 拍，虽牺牲连续灵活性但更易使用。训练时词级条件经由音素转换与 4 倍上采样对齐到隐序列，词内音素均匀稀疏排布，词间与间奏填充歌曲填充符，词内过渡填充人声填充符。全局时长嵌入提供整曲范围的约束，填充区偏置则显式区分有效音乐与尾部填充，帮助模型在目标时长之后输出干净静音。结论是若推理用量化输入，训练也应用量化自然演唱微调，以恢复细微时间起伏。

### JAME 跨流派评测显示可懂度领先与分布距离代价

评测协议围绕公平性展开。JAME 共 250 首，分乡村民谣、电子舞曲、说唱、节奏布鲁斯灵魂爵士、摇滚金属 5 组，每组 50 首，取自 2025 年 5 月至 7 月新歌歌单以避开基线训练期。英文过滤与流派分组借助模型完成，结构标签用 All-In-One 分割提取。可懂度用人声分离后转录的词错误率与音素错误率，风格用 MuQ 相似度与流派分类准确率，品质用 Audiobox 审美与 SongEval，加分布距离 FAD。

下表精简自主结果上半部分，聚焦可懂度与风格贴合，完整原表还含 Audiobox 四项与 SongEval 五项等多列，本精简表未列出。行选主基线与 JAM 最终版本，列选 MuQ 相似度、词错误率、音素错误率、流派准确率与 FAD。

| Model | MuQ ↑ | WER ↓ | PER ↓ | Genre Acc. ↑ | FAD ↓ |
| --- | --- | --- | --- | --- | --- |
| DiffRhythmfull | 0.5208 | 0.3481 | 0.2643 | 0.6667 | 0.4384 |
| ACE-Step | 0.444 | 0.4067 | 0.342 | 0.6194 | 0.2296 |
| LeVo | 0.5234 | 0.4586 | 0.3819 | 0.66 | 0.5336 |
| Yue | 0.705 | 0.5119 | 0.4263 | 0.702 | 0.2411 |
| JAM | 0.7593 | 0.1507 | 0.1011 | 0.704 | 0.2038 |

JAM 在该子表中词错误率 0.1507 与音素错误率 0.1011 均为展示行中最低，不到第二低 DiffRhythm 的一半。MuQ 相似度 0.7593 与流派准确率 0.704 亦为展示行中最高，FAD 0.2038 为展示行中最低。需要同时说明未胜出项，原文完整 Table 2 上半部分本精简表未列出的列中，内容有用性与制作质量以 LeVo 最好，制作复杂度以 ACE-Step 最好，JAM 居其次。

下表精简自原文同一大表下半部分，聚焦审美迭代，完整原表还含 MuQ 与流派等多列，本精简表未列出。行选微调起点至 3 轮偏好优化，列选内容享受度、制作质量、记忆度、自然度与 FAD，以观察审美增益与分布代价。

| Model | CE | PQ | SongEval ↑ ME | NA | FAD ↓ |
| --- | --- | --- | --- | --- | --- |
| SFT | 7.0006 | 7.5915 | 3.2712 | 3.0525 | 0.1479 |
| DPORound-1 | 7.1529 | 7.7666 | 3.8235 | 3.5444 | 0.1223 |
| DPORound-2 | 7.3851 | 8.0082 | 4.2465 | 3.9903 | 0.1527 |
| DPORound-3 | 7.4229 | 8.0639 | 4.4276 | 4.2026 | 0.2038 |
| DPORound-3-GT | 7.4159 | 8.0554 | 4.4185 | 4.1787 | 0.1791 |

由微调到第三轮，制作质量由 7.5915 升至 8.0639，内容享受度由 7.0006 升至 7.4229，记忆度与自然度同步上升，但 FAD 由 0.1479 升至 0.2038。加入真值正则的第三轮变体将 FAD 回落至 0.1791，流派相关指标有所企稳，但内容有用性等审美项提升有限。人工听测仅 8 位专业标注者评价 10 组歌词，JAM 在享受度、音乐性与结构清晰度领先，音质与自然度与 LeVo 相近。

### 时长门控与音素排布消融揭示的取舍

时长门控消融比较有无词符级时长控制的两版检查点，均在微调阶段训练 40K 步。度量取目标时长内参考段与超出目标 0 秒、1 秒、3 秒、10 秒处的均方根幅度及其相对百分比，百分比越低表示尾部抑制越好。全局时长嵌入给出整体时长信号，词符级偏置则在超出目标的部分叠加可学习偏置，以区分有效音乐内容与填充静音，从而实现更细的时域建模。

| Setting | Reference | +0s | +1s | +3s | +10s |
| --- | --- | --- | --- | --- | --- |
| JAM w/o TDC | 0.1359 | 0.04892 | 0.04513 | 0.03687 | 0.02550 |
|  |  | / 35.96% | / 33.19% | / 27.15% | / 18.76% |
| JAM | 0.1398 | 0.00058 | 0.00058 | 0.00058 | 0.00054 |
|  |  | / 0.41% | / 0.41% | / 0.41% | / 0.39% |

无词符级控制时超出目标 0 秒处仍有 0.04892，相对参考段达 35.96%，10 秒后仍有 18.76%。加入控制后各超出位置均降至 0.00058 左右，相对百分比仅 0.41% 与 0.39%。这说明仅靠全局时长嵌入不足以把歌曲截断在目标时长内，显式偏置对静音区的区分是精确时长控制的关键。

音素排布消融比较平均稀疏与右侧堆积两种做法。右侧堆积把词内音素依次放在词段起始帧，类似 DiffRhythm 与语音合成中的处理。平均稀疏按词内音素个数均分词段长度并分散放置，兼顾音素过渡与词内节奏，论文认为更利于韵律表现与长程音乐连贯。

| Method | MuQ ↑ | PER ↓ | FAD ↓ | AES ↑ | SongEval ↑ |
| --- | --- | --- | --- | --- | --- |
| Pad Right | 0.742 | 0.112 | 0.182 | 7.107 | 3.079 |
| Average Sparse | 0.727 | 0.129 | 0.154 | 7.091 | 3.132 |

右侧堆积在音素错误率 0.112 对比 0.129 与 MuQ 相似度 0.742 对比 0.727 上略好，平均稀疏则在 FAD 0.154 对比 0.182 与 SongEval 平均分 3.132 对比 3.079 上更好。时长预测方面，以大模型预测连续时间戳替代真实标注后内容享受度下降且音素错误率明显恶化。直接节拍量化更接近真实标注，但人声电子感增强，印证了训练与推理输入需要匹配。

### 词级标注依赖与复现边界下的适用条件

首要假设是拥有准确词级时长。若时间戳噪声大或缺失，生成质量会下降，论文明确提到可能出现机械感人声与人声伴奏错位。附录的时长预测仍需句子级边界或节拍信息，未实现端到端词级或音素级预测器，非专业用户直接手写精确时间戳并不现实。音素级时长控制同样缺失，词内只能均分近似，面对快节奏说唱或多音节拖唱时表现力受限，发音准确性与装饰性唱法都会打折扣。

#### 适用边界与评测规模

其次是语言与粒度边界。训练与评测均为英文歌曲，而 YuE 与 LeVo 等对比模型支持多语言，比较时应考虑范围差异。模型尚无音素级时长控制，对快节奏说唱或装饰音较多的唱法表现力受限，只能依靠词内均分近似处理细碎吐字。人工评测虽为专业背景，但仅 8 人与 10 组歌词，覆盖 5 个流派各 2 组，统计效力有限，不宜外推为大规模听众偏好。论文还指出，直接偏好优化虽提升审美与可懂度，但会使分布距离指标有所回升，说明感知自然度与贴近训练分布并不完全一致，需多类指标互补判断。偏好优化引入的真实数据重建项可在一定程度上保留流派一致性，但审美得分与风格一致性之间仍存在权衡。客观评测集 JAME 共 250 首，分为 5 组流派，每组 50 首，均取自 2025 年 5 月至 7 月的新发行，以避开已有模型的训练区间。

#### 复现要点与时长标注取舍

复现需区分三件事。训练语料为内部版权数据不对外分发，规模为 100 万首英文歌曲，合计约 54,000 小时音频，预处理依赖声伴分离、Parakeet 转录与 MuQ 风格嵌入，细节见附录。论文自述代码、权重与 JAME 存放在同一仓库，本次收到的第三方提及记录显示该地址暂时无法访问，该类型记录只证明论文提到该链接，不等同于作者资源已验证公开，能否直接运行需查看仓库页面与说明。工程选型上，若能拿到准确词级时间戳，优先使用连续标注以获得最佳可懂度与自然度。

若只能由用户简易指定，节拍量化是可行折中，论文的听感对比显示其虽使音素错误率与流派准确率略有损失，演唱略带电子规整感，但远好于粗糙的大模型连续预测。量化把词边界对齐到 1/4 拍网格，显著降低标注难度，客观指标仅小幅回落。未来更稳妥的做法是按量化自然演唱数据微调生成模型，或联合训练时长预测器，使模型学会补偿量化带来的僵硬感，从而兼顾易用性与表现力。句子级边界可作为中间提示，先定乐句起止再细化词内排布，也能减少预测误差向全曲扩散。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：44.1 kHz 立体声，变分自编码器隐表示，预训练固定 90 秒，微调固定 230 秒即 3 分 50 秒，词级时间戳按隐帧率上采样 4 倍，目标时长之外加可学习偏置区分填充，原文未披露隐通道数与帧率数值
- **训练与评测数据**：内部 1,000,000 首英文歌曲约 54,000 小时，声伴分离与强制对齐得到词级时间戳，每首取 10 个 30 秒片段计算风格嵌入并随机选其一作条件，评测用 JAME 共 250 首分 5 组流派每组 50 首
- **算力与训练耗时**：三个阶段均在 8 张 H100 上训练，微调与偏好优化启用梯度检查点以容纳全长序列，推理所用硬件与耗时原文未披露
- **核心超参数与配置**：16 层类 LLaMA 扩散变换器约 530M 参数，优化器为 AdamW，学习率预训练与微调为 7.5×10 的负 5 次方，偏好优化为 5×10 的负 7 次方，偏好系数为 2000，真值重建权重为 0.2
- **推理速度与部署开销**：由噪声经欧拉求解器积分得到隐表示再解码为波形，风格与歌词分设无分类器引导强度，采样步数延迟 RTF 与显存原文未披露
- **开源产物与协议状态**：论文自述代码模型权重与 JAME 评测集存放于 declare-lab 组织 jamify 仓库，本次收到的第三方提及记录显示该地址暂时无法访问，该记录只证明论文提到该链接，不等同于作者资源已公开验证，是否可直接下载运行需以仓库页面说明为准
- **附录与补充材料要点**：附录给出数据预处理评测指标主观量表与训练超参，含节拍量化时长预测提示词与直接量化对比，明确训练集因版权不对外分发，主观评测仅 8 位专业标注者与 10 组歌词

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.48`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.48/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.48.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.48`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在250首跨5流派JAME上WER降至0.1507、PER降至0.1011，MuQ与FAD等6列最优且SongEval五维全面领先基线。

- 核心优势：词元级时长控制将目标区后RMS占比从35.96%降至0.41%，三轮DPO与GT正则消融因果链条完整清晰。

- 核心优势：以530M整流流DiT加冻结VAE实现最长230秒全曲生成，参数约DiffRhythm一半而保持结构可控设计。

- 主要短板：人工听测仅8名音乐背景评分者与10段歌词，统计效力不足且音质与自然度仍次于LeVo。

- 主要短板：推理依赖准确词级时长标注且仅训练评测英文歌曲，缺失含噪时长与快节奏说唱等场景验证。

- 主要短板：以530M半参声称更快推理却未报告RTF、前瞻延迟与硬件规格实测，仅属口头工程主张。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
