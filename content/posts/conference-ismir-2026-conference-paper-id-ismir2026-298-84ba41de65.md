---
title: "SKY-Piano: A Multimodal Piano Performance Dataset"
date: 2026-12-14
draft: false
description: "仅靠音频与 MIDI 无法分辨触键细节，SKY-Piano 以 11 小时帧同步实测动作与共享曲目实现技术、难度与水平的对照，并以三层指法标注与 Tipiano 微调验证可用性，代价是小规模曲库、伪标签歧义与指尖定义错位导致的指标摆动。"
tags: ["数据集", "数据集构建", "音乐驱动演奏动作生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SKY-Piano：以实测手部与身体动作支撑可控比较的钢琴演奏数据集"
paper_digest_original_title: "SKY-Piano: A Multimodal Piano Performance Dataset"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-298"
paper_digest_workbench_source_sha256: "8f73bf7d64f228093a88ab8abf4120f6ec696d6d0753dcbf627fd23a4e5a0c77"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_298.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1X-W8HufHeCEt1eDL94Q0R654-laNeVPz&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "仅靠音频与 MIDI 无法分辨触键细节，SKY-Piano 以 11 小时帧同步实测动作与共享曲目实现技术、难度与水平的对照，并以三层指法标注与 Tipiano 微调验证可用性，代价是小规模曲库、伪标签歧义与指尖定义错位导致的指标摆动。"
paper_digest_reader_sections: [{"heading":"为何仅靠音频与 MIDI 无法分辨触键差异","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多流同步采集与发行前处理流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享核心曲目与两档水平的对照设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三层指法标注的几何证据、深度精修与插补","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"Tipiano 跨域微调的误差收缩与指尖惯例错位","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"小规模曲库与伪标签边界下的复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST"],"name":"Joonhyung Bae"},{"affiliations":["Seoul National University"],"name":"Dawon Park"},{"affiliations":["KAIST"],"name":"Taegyun Kwon"},{"affiliations":["Seoul National University"],"name":"Yoon-Seok Choi"},{"affiliations":["Seoul National University"],"name":"Hyeon Hur"},{"affiliations":["Yamaha Corporation"],"name":"Satoshi Obata"},{"affiliations":["Yamaha Corporation"],"name":"Shigeru Kai"},{"affiliations":["Yamaha Corporation"],"name":"Yohei Wada"},{"affiliations":["Yamaha Corporation"],"name":"Yu Takahashi"},{"affiliations":["Yamaha Corporation"],"name":"Akira Maezawa"},{"affiliations":["Seoul National University"],"name":"Jaebum Park"},{"affiliations":["Seoul National University"],"name":"Jonghwa Park"},{"affiliations":["KAIST"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "7aab762ffd9f3c65b7b113e3c0b7fc36cfe3c1f731320632af2a1d1d6341bdc0"
paper_digest_sidecars: {"citation.bib":{"sha256":"e7d311b34adbbd3319f38fa848d091b19f0f6f4e0304a67a4930c4a12507c485","url":"/audio-research-portal/client/papers/2026-12-14/conference-84ba41de652b254f9add49ba/citation.bib"},"citation.json":{"sha256":"42caf70c3b4b108651f180809b6de8f4b8b369cdaaf0d487df08dafd4fa7bdee","url":"/audio-research-portal/client/papers/2026-12-14/conference-84ba41de652b254f9add49ba/citation.json"},"citation.ris":{"sha256":"5d1206b779f12f61c847899b27ed3b9077a391ba20d17dfb5cadfe6fc82555c5","url":"/audio-research-portal/client/papers/2026-12-14/conference-84ba41de652b254f9add49ba/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8c0b87b6a7ed957d7e2cf38cf0f2d6c796497106ecbb3e878bd342dbbb06258f","url":"/audio-research-portal/client/papers/2026-12-14/conference-84ba41de652b254f9add49ba/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-298"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_298.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1X-W8HufHeCEt1eDL94Q0R654-laNeVPz&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0d4c9d80696e6fb98f06af973e0879494227fd422ab99c773545cab2b3eab3e7"
paper_digest_api_reader_plan_sha256: "d3198b9e80546afbcf0bb046f74d163c228eab5d3ed909e42ffc08a60e145d8d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3ee2ba9f5306dd7fc99f8880db7434c4be90793b4c2d3af7399a5f51d56e8864"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f79a97af8a3eed6fedcec241ad8f940ccaf42953c7288254104552f29e2848c8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "22bb1352bb2864a5d9d58236bfb654e82e65ff743e853d1a48330d5e0ca1155b"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ead57f47abed59912e14bac81f7fa9315ff87e98438aa228035725e923e2c5f0"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 SKY-Piano：以实测手部与身体动作支撑可控比较的钢琴演奏数据集

> 英文题目：*SKY-Piano: A Multimodal Piano Performance Dataset*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-298`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_298.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1X-W8HufHeCEt1eDL94Q0R654-laNeVPz&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Joonhyung Bae：KAIST
- Dawon Park：Seoul National University
- Taegyun Kwon：KAIST
- Yoon-Seok Choi：Seoul National University
- Hyeon Hur：Seoul National University
- Satoshi Obata：Yamaha Corporation
- Shigeru Kai：Yamaha Corporation
- Yohei Wada：Yamaha Corporation
- Yu Takahashi：Yamaha Corporation
- Akira Maezawa：Yamaha Corporation
- Jaebum Park：Seoul National University
- Jonghwa Park：Seoul National University
- Juhan Nam：KAIST

## 📌 核心摘要

**问题与瓶颈：** 钢琴演奏的声音只记录按了哪些键，无法记录手形、重量转移与乐句间腕部转动如何塑造音色，音频与 MIDI  alone 无法支撑细粒度演奏分析。现有路线在精度与覆盖上失效：由视频估计的伪运动单关节误差达数厘米，直接模糊区分触键所需的亚厘米细节；仅有的两套真实动捕语料各缺一角，DAEMG 仅含单首乐曲的身体运动，MOSA 虽有 10 首乐曲却缺 MIDI 与最具钢琴信息量的手部运动。由此产生三项硬要求：运动须直接测量而非估计，多流须在帧级同步，曲目须在匹配条件下支撑跨演奏者比较，而此前无语料同时满足三者。

**核心思路与方法架构：** 与最接近的真实动捕基线相比，SKY-Piano 保留光学直接测量与帧同步，实质增量是同时实测手部与身体运动，并以同一共享核心曲目交叉两种技巧类别、三种难度等级与职业业余双层结构。采集以 Yamaha Disklavier DC7X 直接输出 MIDI，Focusrite 声卡以 48 kHz / 24-bit 录制 WAV，OptiTrack 以 120 Hz 记录双手标记三维坐标，Qualisys 以 120 Hz 记录全身标记，四视角相机以 4K / 60 fps 记录键盘与上半身，所有流经由 30 fps SMPTE 时间码对齐到同一帧索引。公共主干完成试次切分、腕速互相关与加权正交 Procrustes 坐标对齐及基于 MIDI 静音间隙的乐曲切分与指纹识别，再扇出为带有效标记的保守流与 SAITS 重建流、17 关节 Visual3D 身体节段运动学分支与三层指法分支，MusicXML 经自动音符匹配并由音乐学家逐首核验后与各流在交互式浏览器中按公共时间轴浏览。

**关键实验与核心代价：** 在职业子集全部 113,023 个 MIDI 音符上，按 MIDI 发音起始 ±50 ms 内且指尖进入目标键区并低于键面 15 mm 的检出标准，触键检出率为 91.4%，跨任务范围为 86-94%，登记按压时刻指尖深度中位数为键面下 -10.1 mm，证实为真实下键而非靠近。在 3 首 Set 1 分级乐曲共 2,269 个音符的人工审计上，几何加深度起始细化的指法标注在 94.0% 覆盖的已提交子集上严格精确率为 94.5%，PianoVAM 在约 82% 覆盖上报告的 95.6% 精确率对应更低覆盖，分母均为各自已提交子集而非全部音符，Tier C 插补将覆盖补至 100%，并在 10% 试次级留出上以 84.3% 恢复算法标签，高于 10 类上 10% 的随机 chance。在 5 折留一演奏者职业组上，Tipiano 跨域零样本 MPJPE 为 65.9 mm，微调后为 48.8 mm，原文报告降低 25.9% 并进入域内 32.8 mm 的 1.5 倍内；同一跨域测试下按键接触 F1 从 0.93 变为 0.66，域内报告为 0.910，但域、数据与指尖约定均不同，不可比为优劣。本工作未涉及人工主观听感评测，遮挡代价为 565 个乐曲级手部文件上标记缺失率中位数 14%，腕与近端为 6%，拇指腕掌对为 44%。

**适用边界与深读导览：** 结论成立前提是 19 位演奏者、西方古典为主的技巧练习与分级小曲、职业组才有四视角视频、自由曲目指法子集小于录制量且指法为带歧义标记的伪标注，未覆盖扩展技巧、更大规模演奏者池与部署级实时推理。论文提供交互式网页浏览器，可对照查看同步音频、MIDI、手部与身体运动及指法叠加，不作听感优劣断言。值得深读的线索是三层指法中几何阈值、深度起始细化与插补覆盖之间的权衡，以及指甲物理标记与 MANO 关节点数毫米位移如何同时改善位置误差却恶化接触判分，该机制为作者解释而非独立实测。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 为何仅靠音频与 MIDI 无法分辨触键差异

钢琴演奏的差别不只在按了哪些音，更在如何触键。手部姿态、重量转移与乐句之间的腕部转动都会塑造音色，而这些信息在音频与 MIDI 中并不直接出现。要分辨哪根手指按下了哪个键，需要亚厘米级动作精度，数厘米的逐关节误差就会抹平区分不同演奏者的触键细节。这正是精细音乐信息检索分析依赖的关键，也是本文要解决的测量瓶颈。

#### 直接测量、帧同步与可比曲目

由此产生三项要求。第一，动作须直接测量而非从视频估计。第二，音频、MIDI、乐谱与视频须在帧级共享同一时间基准。第三，曲目须让不同演奏者在相同材料与匹配条件下可比。只有三者同时满足，才能把技术、难度与水平三个人为因素分开，在同一语料内比较演奏者之间与音乐结构之间的差异。已有工作把音频与 MIDI 同手部和身体动作结合，支撑动作条件下的手部姿态生成、音频视觉转谱、表情建模与指法估计，而动作保真度直接决定了这些任务能否分辨键击级差别。

已有语料未能同时满足。由视频估计手部动作的方法可做大规模曲库，但逐关节误差达数厘米，恰好模糊了键击级区分。两个实测动作钢琴语料各有缺口，DAEMG 仅含一首曲目由 2 位专业演奏者完成，MOSA 覆盖十首曲目并带有丰富标注，却缺少 MIDI 与对钢琴最关键的手部动作。其余语料依赖由视频估计的动作，或缺音频与 MIDI，或缺身体数据，无法在同一语料内同时分解演奏技术、难度与演奏者水平。由视频估计动作的方法在大曲库上可扩展，却以厘米级误差为代价，先前尚无语料在实测动作之上同时组织技术、难度与水平变化。

#### 共享核心、实测动作与可用性验证

SKY-Piano 以 11 小时同步录音回应这一缺口，覆盖 7 位专业演奏者与 12 位业余演奏者。数据包含专业光学动作捕捉直接测得的手部与身体动作，并与音频、MIDI、多视角视频、MusicXML 乐谱与 Visual3D 身体节段运动学在帧级同步。曲目把两类技术练习与三个难度等级交叉到两档水平之上，并共享核心曲目，曲目选择兼顾演奏技术、难度与演奏者专长。另附以动作捕捉为依据的伪指法流程、交互式网页浏览工具与 Tipiano 微调实例作为可用性验证，便于在同一时间基准下对照多模态证据。

三项实质增量相互配合。实测手部与身体动作提供键击级证据，帧同步保证多模态在同一时间游标下对照，受控曲目结构保证技术、难度与水平可在匹配条件下比较。其中两类技术分别对应动作导向练习与音阶、琶音和八度进行等常规钢琴模式，三个难度等级覆盖初级到高级，演奏者分档区分专业与业余。伪指法流程把几何评分与深度起始证据结合，浏览工具把乐谱、手部与身体动作、俯视视频、音频、MIDI 与 Visual3D 运动学收拢到同一时间线，生成实例检验与现有动作生成方法的兼容性。

### 多流同步采集与发行前处理流程

采集硬件按流分工。手部动作用 OptiTrack 红外系统，8 台红外相机，120 Hz，单侧 23 个 4 mm 反光标记点，含腕部锚点与肘部及肩部锚点以跟踪手臂。身体动作用 Qualisys 红外系统，8 台红外相机，120 Hz，全身标记点服，按 17 关节点 Visual3D 模型输出身体节段运动学。音频经 Focusrite Scarlett 以 48 kHz 24 位 WAV 记录。MIDI 由 Yamaha Disklavier DC7X ENPRO 直接取自乐器，含力度、时间与踏板。多视角视频用 4 台同步相机，4K 60 fps，取俯视、左侧、右侧与低右视角，发行时降采样至 HD 并仅对专业组做面部匿名化。同步由 Rosendahl nanoSync 发生器受 Blackmagic 主时钟驱动，以 30 fps SMPTE 时间码为各流打上同一帧序号。

取 1 秒演奏看端到端张量流。音频 1 秒为 48,000 个采样点，通道数原文未披露。手部与身体动作 1 秒为 120 帧，每帧双手共 46 个标记点，每个标记点为三维坐标，另有 17 关节点身体运动学，逐关节自由度原文未披露。视频 1 秒为每视角 60 帧，共 4 个视角。MIDI 为稀疏事件流，含音高、起音、止音、力度与踏板。后期以时间码直接继承或腕部速度互相关实现时间同步，再经六个双侧界标的加权正交 Procrustes 变换统一到手部坐标系，键盘两端四个静止参考标记点保证跨场次轴向一致，最终各流共享同一时间索引，在分曲后以逐曲包汇合。此处无码本结构，特征维度以标记点坐标与关节点运动学为准。

发行前处理呈公共主干加分曲扇出。原始场次先切分为单次演奏，即 trial，有时间码时按录制员打点直接切分，无时间码的早期场次按文件名、动作或音频中可用的边界信号恢复并逐 trial 手工核验。随后做坐标对齐，有时间码的场次直接继承共享码，无时间码的场次先做腕部速度互相关再做加权正交 Procrustes，中位逐 trial 界标残差为厘米量级。trial 化与对齐后的流按 MIDI 静音间隙分曲，曲目身份由音级加 IOI 的 n 元哈希指纹匹配器检索确定并对照录制记录手工复核。此处检索指曲目身份查找，融合指多流在同一时间码下汇合，两者分工不同。分曲后扇出到各模态分支，含 SAITS 插补、Visual3D 运动学、伪指法与乐谱对齐，每阶段结束前均经人工复核再公开发行。

下图为交互式浏览器的实际像素，左侧为乐谱，右上为动作与视频，右下为音频、MIDI 与运动学共用同一竖线游标，适合对照同步关系后再读后文的切分与对齐细节。

[![原论文 Figure 1：SKY-Piano at a glance. Hardware-synchronized modalities for one released trial in the interactive…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92ce79c206de/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92ce79c206de/figure-1.png)

*论文图 1：交互浏览器中同一演奏的乐谱、手部与身体动作、多视角视频、音频波形、MIDI 卷帘与运动学曲线同步视图（原论文 Figure 1）。*

该视图对应 Clementi 钢琴奏鸣曲 Op.36 No.1 的一次发行 trial，上方标签示出分级与专业组。右上动作窗以骨架叠加键盘示意身体与手部位置，视频窗示出右侧视角的演奏者与键盘。下方 3 条时间轨分别为音频波形、MIDI 钢琴卷帘与躯干矢状面倾角曲线，共用同一虚线播放位置，右下角示出约 110.4 秒总时长，直观呈现多流在同一时间轴上逐帧同步的发行形态。

### 共享核心曲目与两档水平的对照设计

#### 受控曲目、难度锚定与片段发行

结构化部分含 26 个受控任务条目，包括 6 个技术一练习、5 个技术二练习与 15 首分级曲目，另有专业自由曲目。技术一强调位移类动作，技术二覆盖音阶、琶音、八度重复、八度音阶与分解八度琶音等标准钢琴织体。分级曲目按皇家音乐学院钢琴教学大纲锚定初、中、高三档，自由曲目由演奏者自选，暴露更高水平的个性化行为。

两类技术练习取自 Fink 演奏技术教程，共 11 个练习因运动学差异显著而入选。多数分级曲目以片段而非全曲录制，发行 MusicXML 已裁剪至录制段落并注明覆盖范围。技术练习同时交叉演奏者水平，分级曲目在专业组内交叉难度，合在一起在共享核心上交叉技术、难度与水平，自由曲目则呈现个性化高水平行为。曲目由 3 位专家钢琴家与研究团队共同选定，其中一位具有 19 年教学经验。

#### 按组覆盖、录制规模与人均时长

演奏者按组覆盖任务。总量为 7 位专业演奏者与 12 位业余演奏者共 19 位，其中一位业余同时出现在业余组与混合组，使按组计数为 20 条而去重后为 19 位。专业组为模态完整子集，含音频、MIDI、手部与身体动作、Visual3D 运动学、伪指法与四视角面部匿名化视频。专业演奏者具有学院训练与活跃演出经历，业余演奏者为基础至中等水平。

发行总量为 11 小时同步录音，专业演奏者平均 39.4 分钟，范围 30 分钟至 53 分钟，标准差 6.4 分钟，业余演奏者平均 32.1 分钟，范围 20 分钟至 56 分钟，标准差 11.3 分钟。此处平均为按人合并后的组内平均，非把全部单次演奏直接合并，范围与标准差说明业余组离散更大。技术二每次落座含同一 5 个练习各以慢速与快速演奏，C 大调慢速音阶由全部 19 位完成，技术一同样实现 19 位全覆盖。

分级曲目按录制设计仅专业组完成，自由曲目为演奏者自选。5 位专业演奏者各贡献约 11 分钟自由曲目，一位业余演奏者另贡献时长相近的自由曲目，自由录音按单次演奏发行音频、MIDI 与动作。分曲级指法子集仅覆盖一专业与一业余落座，单次演奏级录音范围更广，两者覆盖口径不同，不可直接互换。

#### 缺失模式与双形态发行取舍

遮挡集中在远端手指界标。565 个分曲手部文件共 46 个标记点通道，逐标记平均缺失单元率从腕部与近端指节的 6% 至拇指腕掌关节对的 44%，语料中位值为 14%，与既有钢琴标记点预处理研究的缺失模式一致。此处缺失率为逐标记平均后再取中位，非把全部缺失单元直接合并计算，分母口径不同可能改变方向，须按标记分别阅读。

动作成双形态发行，保守流保留缺失标记为不可靠样本，重建流以 SAITS 填补缺口。用户按分析对合成样本的容忍度选用，前者避免引入虚假运动，后者提供连续轨迹，指尖深度 \(z\) 越过触发深度记为一次按键即在重建流上的一步运算示例。伪指法使用带标记的手部动作与分曲 MIDI，乐谱经 Parangonar 自动音符匹配并由音乐学者逐曲核验，视频仅专业组经 EgoBlur 面部匿名化后发行，体现按模态授权的发行边界。

### 三层指法标注的几何证据、深度精修与插补

#### 几何评分与深度精修

伪指法标注的核心直觉很直接，在 MIDI 音符发声时刻，按下该键的手指应是其实测指尖正好落在该键内且在深度上最低者。键盘坐标系以两端参考标记点锚定，沿键轴为 \(u\)，跨键轴为 \(w\)，深度轴为 \(z\)，每键按 Yamaha 固定键几何映射为三维矩形。每 MIDI 音符对每指尖累积时长平均分，键内记 1.0 分，半键容差内按二次衰减，仅统计 \(z\) 低于按压阈值的帧。

Tier A 做几何候选评分，按 50% 与 80% 阈值区分单个、多候选与无候选并保留显式歧义上报。Tier B 在 ±25 ms 起音窗内精修，含端点，多候选取最低 \(z\) 指尖，要求最低与次低之间 \(z\) 间隙 ≥ 5 mm，等于 5 mm 时判为可分辨而取最低者，无候选则放宽 \(u\) 与 \(w\) 容差但收紧按压深度，只挽救无歧义的 \(z\) 下潜，残余歧义保留显式标记。击键检出与指派分两阶段，前者可用 MIDI 真值全自动验证，后者需人工审计。

下图为三层流程的像素裁切，上方为 Tier B 精修规则，中部区分已解决与仍模糊分支，下方汇入逐音标签，适合对照阈值与覆盖关系理解各层分工。

[![原论文 Figure 4：Fingering annotation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92ce79c206de/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92ce79c206de/figure-2.png)

*论文图 2：三层指法标注流程，从几何评分经深度精修到双向网络插补的分支与汇合（原论文 Figure 4）。*

该流程图示出 Tier B 对多候选取最低 \(z\) 指尖、对无候选放宽容差加深 \(z\) 要求的规则。左侧已解决分支汇集 Tier A 或 Tier B 的确定结果，右侧仍模糊分支标注约 6% 的音符，随后进入 Tier C。Tier C 标注为 4.2M 参数、候选掩蔽 Softmax 覆盖 10 个手指类别，底部绿框为逐音手指标签加来源标记，区分为算法与插补两类，完整呈现从几何证据到模型填补的走向。

#### 插补与验证口径

以下精简表把正文中分散的判据收拢为三组逐字条件，便于核对阈值、对象与覆盖口径，数值与单位同格呈现。

| 验证环节 | 原文判据 |
| --- | --- |
| 击键检出 | a fingertip enters the target key region within ±50 ms of the MIDI onset and below 15 mm above the key surface for 91.4% of notes (range 86–94% across tasks) |
| 按压深度中位值 | The median fingertip z at the registered press is −10.1 mm relative to the key surface |
| Tier B 精修 | Tier B operates in a ±25 ms onset window. The multi-candidate pass requires a ≥ 5 mm z gap between the lowest fingertip and the runner-up |

三组判据共同说明几何证据的边界，±50 ms 与低于 15 mm 的检出窗覆盖 91.4% 的音符而非全部，中位 −10.1 mm 证实为真实下键而非靠近，Tier B 的 ≥ 5 mm 间隙只解决部分歧义，剩余约 6% 须由插补补足，这正是保留来源标记的原因。

Tier C 以 SAITS 掩蔽填补思路训练，逐音符消费音高、音符间起音间隔与时值，输入为几何指法或掩蔽符，多候选时 Softmax 掩蔽至候选集以保证几何合理。在专业子集上训练并排除混合组，以 PIG 符号先验增强，在 10% 按 trial 划分的留出集上恢复算法标签达 84.3%，随机猜测在 10 类上为 10%。人工审计覆盖三首分级曲目的 2,269 个音符，每首由不同专业演奏者完成，几何加 \(z\) 精修在 94.0% 已承诺子集上严格精确率达 94.5%，PianoVAM 在约 82% 上达 95.6% 而余下 18% 无插补层，SKY-Piano 以 Tier C 补至 100% 覆盖。每发行音符携带来源标记，区分算法、插补或空值。此处已承诺子集精度与全量覆盖不可直接比较，分母不同。

### Tipiano 跨域微调的误差收缩与指尖惯例错位

评测协议与公平性先行。手部动作生成任务输入为 MIDI 事件与逐音符伪指法，目标为键盘坐标系下 120 Hz 手部标记点轨迹。原文建议两套划分，留一演奏者划分以清单中稳定的演奏者标识保证跨场次无泄漏，留一曲目划分按技术与难度分层各留一首，建议指标含键按压精确率与召回率、相对插补动作的逐关节位置误差、逐手指加加速度与指间碰撞率。本次实例在专业组做 5 折留一演奏者验证，以留出演奏者的曲目为测试集，MPJPE 在全部 21 个手部关节点上以毫米计，方向为越低越好，键接触 F1 以指尖 \(z\) 越过对 Disklavier 声学触发深度标定的阈值记为按压，方向为越高越好。

下表为 Tipiano 微调对照的核心三行，首行为域内基线，后两行为跨域零样本与微调，需结合量纲与指尖定义一起读。

| Setting | F1 ↑ | MPJPE (mm) ↓ |
| --- | --- | --- |
| Tipiano (Für Elise, in-domain) | 0.910 | 32.8 |
| Zero-shot on SKY-Piano | 0.93 | 65.9 |
| + fine-tune | 0.66 | 48.8 |

带读者按原文算一步，零样本 MPJPE 为 65.9 mm，微调后为 48.8 mm，差值 17.1 mm 除以 65.9 mm 得 25.9%，与原文报告的下降幅度一致，微调后误差约为域内 32.8 mm 的 1.5 倍内。此处毫米为连续长度量，差值仍为毫米，除法消去量纲得相对百分比，结果去向是跨域适应的误差收缩，而非按压判定的改善。同一增量不可重复归因，MPJPE 与 F1 分属不同量纲，不可相减。

F1 走向相反，域内为 0.910，零样本在 SKY-Piano 上为 0.93，微调后降至 0.66。原文解释为指尖定义错位，Tipiano 目标为 MANO 关节点，SKY-Piano 指尖为指甲盖上的物理标记点，与关节点相距数毫米。零样本预测停留在关节点惯例而命中检测器标定范围，微调后贴合标记点惯例而移出检测器标定范围，MPJPE 下降证实跨域适应，F1 摆动说明依赖指尖惯例的指标不能跨语料直接转移。多因素同变时只报联合差异，域与标注惯例同时变化，不可把 F1 下降单归因于模型退化。

该对照至少留下一个未胜出项，F1 在微调后低于零样本与域内，抖动与碰撞率等建议指标未报告，方差与置信区间及听测规模不适用动作生成但缺跨折离散度，失效案例未系统披露。留一曲目划分仅为建议而未执行，业余组与自由曲目未进入本次微调，跨难度与跨技术泛化仍未验证。

### 小规模曲库与伪标签边界下的复现前提

#### 适用边界与未验证条件

演奏者池为 19 位，曲目偏重技术练习与西方古典，无扩展技术，指法标签为带歧义标记的伪标注而非人工全量真值，审计仅覆盖三首分级曲目的 2,269 个音符，扩大审计与演奏者池为后续工作。自由曲目个性化强但数量少，分曲指法子集小于录制总量，按曲目与按演奏者划分的结论不可互换，合并口径与分组口径须分别阅读。

部署条件多未验证，无延迟、前瞻、RTF 与显存开销披露，无流式分块或自回归采样步数说明，SAITS 插补与双向网络插补引入合成样本，保守分析应选用带标记流。早期场次经互相关与加权正交普罗克鲁斯特事后对齐，中位残差为厘米量级，跨场次轴向依赖键盘端标记点，研究复用时须保留该坐标系定义。双向网络训练同时利用过去与未来音符，与推理时只能利用过去的前向生成不同，复现时须区分训练时间方向与生成方向。

#### 复现前提、授权发行与伦理批准

复现前提分三件事说明。代码方面，原文称经由项目页提供交互浏览器与处理代码，本次材料未验证可达性，不作已公开断言。权重方面，Tipiano 微调结果与 4.2M 参数双向长短期记忆网络插补模型的下载状态本次未确认，不作可直接下载断言。系统方面，数据集按模态授权发行，视频仅专业组可发行，完整系统能否直接运行本次未验证。所给材料未见附录。

伦理方面，经 KAIST 机构审查委员会批准，批准号为 KH2022-190、KH2023-064 与 KH2023-235，参与者书面知情同意覆盖音频、MIDI、动作捕捉与面部匿名化视频，公开发行范围按模态许可执行。上述批准号与同意范围为原文披露的发行边界，不扩大解释为其他模态或未授权用途的许可。

#### 总体定位与试看建议

综合看，SKY-Piano 把精确多模态钢琴捕捉与受控音乐结构装入同一语料，实测手部与身体动作、帧同步与共享核心曲目为三项实质增量。建议经由交互浏览器对照同一时间游标下的乐谱、手部动作、多视角视频、音频波形、MIDI 卷帘与运动学曲线试看，重点比较慢速与快速同一练习在不同水平演奏者手中的指尖深度 \(z\) 与身体倾角差异，工程选型时按是否容忍合成样本在带标记流与重建流之间取舍。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频 48 kHz 24 位 WAV，手部与身体动作 120 Hz，视频 4K 60 fps 共 4 视角，同步 30 fps SMPTE 时间码，附加约 3 ms 精度音频到 MIDI 校准，RTF 与前瞻延迟原文未披露。
- **训练与评测数据**：发行 11 小时同步录音，覆盖 7 位专业与 12 位业余共 19 位演奏者，含受控练习、分级曲目与自由曲目，专业子集用于指法插补训练并排除混合组，Tipiano 微调仅用专业组做 5 折留一演奏者验证。
- **算力与训练耗时**：动作捕捉为 OptiTrack 与 Qualisys 各 8 台红外相机，音频接口与 Disklavier 钢琴直接录制，训练与推理硬件型号数量与耗时原文未披露。
- **核心超参数与配置**：Tier A 几何评分 50% 与 80% 阈值，Tier B 起音窗 ±25 ms 与最低间隙 ≥ 5 mm，Tier C 为 4.2M 参数双向网络覆盖 10 个手指类别并做候选掩蔽，SAITS 用于动作缺口填补，优化器与学习率原文未披露。
- **推理速度与部署开销**：逐关节位置误差与键接触 F1 为离线评估指标，延迟、吞吐与显存开销原文未披露。
- **开源产物与协议状态**：原文称经由项目页提供交互浏览器、处理代码与数据集，代码是否开源、权重是否提供下载、系统是否可直接运行三件事本次均未验证可达性，不作已公开断言。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：职业子集 113,023 音符触键检出率 91.4% 且登记按压中位深度 -10.1mm，证实为真实下键的高精度直接测量优势。

- 核心优势：光学手部加身体双路 120 Hz 直接测量经 30fps SMPTE 帧同步，19 人共享核心交叉两类技巧与三档难度，填补同时满足三要求空白。

- 核心优势：指法几何加深度细化在 94.0% 覆盖上达 94.5% 严格精确率并经 Tier C 补至 100% 覆盖，覆盖胜出但精度略低于 PianoVAM 约 82% 覆盖上 95.6%，须并列看待。

- 主要短板：Tipiano 微调后 MPJPE 由 65.9mm 降至 48.8mm 改善，但按键 F1 由 0.93 降至 0.66 恶化，单一指标易误导且域与指尖约定不同不可比优劣。

- 主要短板：仅 19 位演奏者且曲目偏技巧练习与西方古典，指法为带歧义伪标注且人工审计仅 3 首 2,269 音符，拇指腕掌对缺失率高达 44%。

- 主要短板：Tier C BiLSTM 与微调后 Tipiano 权重是否发布未说明，且未发现可验证官方 HTTPS 资源 URL，核心产物覆盖不完整。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
