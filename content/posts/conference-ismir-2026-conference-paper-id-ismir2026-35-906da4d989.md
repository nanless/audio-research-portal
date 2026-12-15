---
title: "Multi-Task Multi-Frame Visual Piano Transcription"
date: 2026-12-14
draft: false
description: "针对踏板延长声音导致音频结束偏离按键复位的问题，V2N 用 1 s 视频与起始、结束、保持、力度四头联合监督实现完整视觉转录，在 PianoVAM 与 R3 上大幅提升物理离键与力度，主代价是几何耦合导致的跨数据集失效与较高算量。"
tags: ["Conformer", "多任务学习", "音乐", "视觉音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只看键盘如何转录完整钢琴音符"
paper_digest_original_title: "Multi-Task Multi-Frame Visual Piano Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-35"
paper_digest_workbench_source_sha256: "c0f2e518f9a3adf0d17fde6ac5c75eb568ac8d442d5de83248ec2123dcb68ff4"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_35.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1vxLggJEM0PujJENSCv9m9haJNrk6byme&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "视觉音乐转录"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对踏板延长声音导致音频结束偏离按键复位的问题，V2N 用 1 s 视频与起始、结束、保持、力度四头联合监督实现完整视觉转录，在 PianoVAM 与 R3 上大幅提升物理离键与力度，主代价是几何耦合导致的跨数据集失效与较高算量。"
paper_digest_reader_sections: [{"heading":"踏板持续发声时琴键物理状态为何与声音脱钩","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"V2N 如何用 1 s 视频与四头输出实现完整转录","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享卷积主干与四路双向头如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三角软标签、加权损失与分段推理如何衔接","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主指标、架构增量与跨数据集崩塌的代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"几何耦合、踏板缺失与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Informatics Group, Georgia Institute of Technology, USA"],"name":"Yonghyun Kim"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Hoyeol Sohn"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Juhan Nam"},{"affiliations":["Music Informatics Group, Georgia Institute of Technology, USA"],"name":"Alexander Lerch"}]
paper_digest_abstract_sha256: "63b2c0a314684acf797bedba9701c171b664026094ffa71dabd0fe399cabf8cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"357a31e0a21164cbbf2d3772f8721f56ba7790d823d3b9cc3cbef9166f8a110c","url":"/audio-research-portal/client/papers/2026-12-14/conference-906da4d989322e905bbad4f8/citation.bib"},"citation.json":{"sha256":"e9353d0778dfc5239e7098560fde3ab514d018266760f10228588d23d6b224a3","url":"/audio-research-portal/client/papers/2026-12-14/conference-906da4d989322e905bbad4f8/citation.json"},"citation.ris":{"sha256":"17913d4c0b19635fc557d1383529cd0b3e4a2dd7cc21fca3d530a8b1c6366c8f","url":"/audio-research-portal/client/papers/2026-12-14/conference-906da4d989322e905bbad4f8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c654b5a1f8928eb6b5de625c45a0c44547e22355602425218adf672fac239bd7","url":"/audio-research-portal/client/papers/2026-12-14/conference-906da4d989322e905bbad4f8/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-35"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_35.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1vxLggJEM0PujJENSCv9m9haJNrk6byme&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b5820b55574706f52d8b4df6913ceb36cb92422c55fdeaf92f8a352a6e6bf376"
paper_digest_api_reader_plan_sha256: "a11ec0a522c2f1756681ccaf3632a73bc9277bad285f0afc27e7d41db1e048ed"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "44607a215ba7e9411fbf2366fcf10a381d43db5a2a8fb1003e46f55732d117c8"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b3a9b7d8df667436b47105cf90e7462406a1d0a464da352d72be2e79b2d5c601"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1facbaec5fe4b8d9c3fdd248dc4af1a447f3a5fe5ba34d716e20a42c06bfeb67"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0f24a13605b6cd6e8e22cb06852bf40f0cd0ccc557e8415f039e7fa214c7cfd9"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.conformer","label":"Conformer"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.visual-music-transcription","label":"视觉音乐转录"}]
paper_digest_primary_method: "多任务学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 只看键盘如何转录完整钢琴音符

> 英文题目：*Multi-Task Multi-Frame Visual Piano Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-35`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_35.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1vxLggJEM0PujJENSCv9m9haJNrk6byme&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription)
- **研究方法**：[Conformer](/audio-research-portal/papers/?concept=method.conformer)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yonghyun Kim：Music Informatics Group, Georgia Institute of Technology, USA
- Hoyeol Sohn：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Graduate School of Culture Technology, KAIST, South Korea
- Alexander Lerch：Music Informatics Group, Georgia Institute of Technology, USA

## 📌 核心摘要

**问题与瓶颈：** 视觉钢琴转谱（Visual Piano Transcription，VPT）指从俯视键盘视频直接识别琴键按下、保持与释放，以恢复音高、onset、offset 与 velocity，其价值在于延音踏板使声音远长于按键物理保持、音频缺失或混响噪声时仍可直接观测真实键状态。音频转谱按惯例把 offset 延长到踏板释放，与 MIDI NoteOff 可相差数秒，而现有 VPT 只用至多 0.2 s 视频窗并只监督窗中心帧，offset 远落后于 onset，且未报告音符级 velocity。根本困难在于视觉 onset 依赖手指运动而非频谱瞬态，纯空间头难区分按下与保持，而短窗与单帧监督进一步丢失了判断释放所需的长时机械上下文。

**核心思路与方法架构：** V2N（Video to Notes）的直觉是把键力学拆成四个可联合监督的逐帧目标，用共享时序主干加并行头实现完整视频 MIDI 转谱。沿一条 1 s 样本追踪，25 fps 下 25 帧 800×144 灰度裁剪帧逐帧经 ResNet-18 与全局平均池化得到 T×512 序列，经线性投影加 dropout 后进入 3 个 Conformer ConvModule 块，该块仅含前馈网络与核长 31 的深度可分离一维卷积并省略自注意力。随后序列分给四个双向 LSTM 加线性头，输出 T×88 的 onset 概率、offset 概率、key hold 概率与归一化 velocity 回归值，全部参数从零训练且无冻结，velocity 采用 onset 掩码损失并在推理裁剪到 [0，1] 再重缩放到 0 至 127。音符解码在阈值 0.5 下取 onset 峰为起点，以同键 offset 峰截断并以 key hold 下降为回退，推理对整曲用 1 s 窗、0.5 s 步进滑动并只保留每段中央 0.5 s 以避开边界截断。

**关键实验与核心代价：** 在 PianoVAM 测试集 +Off 50 ms 上，V2N 为 89.5%，PPAN 为 45.9%，V2N 高于 PPAN。在同一划分 +Off+Vel 50 ms 上，V2N 为 78.3%，PPAN 为 29.7%，V2N 高于 PPAN。在同一划分 Onset 两种容差下，V2N 为 94.7% 与 97.0%，Li 等视频分支为 94.2% 与 97.4%，论文报告两种容差差距均在 0.5 个百分点以内。在 R3s 测试集 Onset 100 ms 上，V2N 为 91.7%，PPAN 为 83.4%，V2N 高于 PPAN。主导消融显示 0.2 s 窗下加多帧损失使 Onset 从 90.5% 变为 91.8%，+Off 从 78.5% 变为 83.0%。再加入序列建模后 Onset 从 91.8% 变为 94.3%，+Off 从 83.0% 变为 88.7%，为单步最大增益。代价上 V2N 每 1 s 片段用 125 GFLOPs 与 28.2 M 参数，特征提取器占约 99%，按 0.5 s 重叠折合约 250 GFLOPs 每秒视频，在 NVIDIA RTX 5080 上 bfloat16 约 40 ms，RTF 约为 0.04。

**适用边界与深读导览：** 结论成立依赖固定俯视几何与透视变换到同一像素网格，一旦相机与键盘宽度分布变化即失效，且系统不预测延音踏板 MIDI CC64，R3 中 70 个文件存在超 200 ms 音画系统偏移。跨数据集交换时 Onset F1 跌至接近零，中位键盘宽度在 R3 约 784 px 而 PianoVAM 约 606 px，同列像素对应不同琴键。建议对照公开代码与预测 MIDI 核查 offset 峰截断与 key hold 回退如何改变长音与重复同音的 piano-roll 形态，并重点核查多任务头在训练监督与解码信号两条路径上的各自增益是否可分离。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 踏板持续发声时琴键物理状态为何与声音脱钩

#### 声音延续与按键复位为何分开

音频钢琴转录在音高、起始与力度上已经成熟，但延音踏板让声音在琴键复位后继续延续，偏离可达数秒。按音频惯例，训练与评测把音符结束延长到踏板松开而非 MIDI NoteOff 事件，因此报告的结束准确率量的是声音消失而非手指离开。这种物理状态与声音包络的脱钩是全文起点，也是视频发挥作用的前提。

下面示意用同一琴键的两次敲击对比两类区间，有助于一次看清按键保持与声音活跃为何只在踏板未踩下时重合，以及起始、结束与力度在两种模态中如何对应，请重点比较顶部长线与中部短线的长度差异与端点空实心含义。

[![原论文 Figure 1：Why video: physical key state decouples from audio under the sustain pedal.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-1.png)

*论文图 1：踏板接合时声音活跃与按键保持分离的示意，两次同键敲击对比起始、结束与力度对应关系（原论文 Figure 1）。*

该示意顶部深色长线为声音活跃，从第一次按键起始一直延续到踏板松开对应的声音结束，中部两段蓝色短线为按键保持，分别覆盖各自的按键起始到按键结束。红色下箭头表示下键且力度与按压力成正比，蓝色上箭头表示离键，底部标出踏板接合与踏板松开。实心端点表示边界帧计入活跃区间，空心端点表示不计入，起始帧计入而结束帧不计入。琴键到声音的小延迟被评测容差吸收，两类区间仅在踏板未接合时一致。

#### 短窗视觉转录留下的缺口

视觉直接观察键盘，按下与抬起在图像上可分，不受踏板影响，在多乐器混音、混响或音频缺失损坏的录像中仍可工作。既有视觉钢琴转录多用至多 0.2 s 视频上下文，只监督窗口中心帧，结束准确率远低于起始，且未报告音符级力度。最近的音视频融合工作仍从声音活跃推导结束，也未报告音符级力度，因此需要同时给出起始、结束、保持与力度的完整视频系统。

### V2N 如何用 1 s 视频与四头输出实现完整转录

#### 输入规格与五环清单

V2N（Video to Notes） 的输入是裁剪灰度视频，经透视变换统一为 800×144 像素与 25 fps，1 s 对应 25 帧。实质增量是把短窗中心帧监督换成 1 s 多帧监督，把单一 press 判断换成起始、结束、保持与力度四头，把纯空间残差头换成共享卷积时序主干加 4 路双向头。保留的是 S2S 特征提取与斜率先验思想，替换的是上下文长度、监督密度与解码依据，目标是直接输出物理按键状态而非声音延续。

下图把视频模块、共享主干与四头汇合画成一路流程，建议按从左到右追踪批量、帧数、特征维度与 88 键维度的出现位置，特别注意全局池化如何去掉空间维度，以及三层卷积如何让每一帧看到整段 1 s 而不引入二次代价的自注意力。

[![原论文 Figure 2：V2N (Video to Notes) architecture. Cropped, grayscale video frames pass through the video module:…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-2.png)

*论文图 2：V2N 架构流程，视频模块与共享卷积主干后接四路并行头用于起始、结束、保持与力度解码（原论文 Figure 2）。*

图中左侧输入标注为批量 16 与 25 帧及高 144 与宽 800，经逐帧残差网络得到批量、帧数、512 维与高 5 与宽 25 的特征，再经全局平均池化去掉空间维度，得到批量、帧数与特征维度的序列。序列经线性投影与丢弃率为 0.5 的正则进入层归一化与三层卷积模块，输出仍为批量、帧数与特征维度，随后分 4 路进入双向长短时记忆加线性投影。原文未披露投影后特征维度具体数值，此处记为未知维度 D，四头输出均为批量、帧数与 88 键。

#### 1 s 样本的张量旅程

教学例子：取 1 s 的 25 帧样本，每帧先联合相邻 5 帧共 0.2 s 做空间编码，得到每帧 512 维向量，池化后投影为未知维度 D 的 25 步序列。三层核长为 31 的一维深度卷积使每步感受野覆盖全部 25 帧，再由四头分别映射到 88 键。起始、结束与保持三头输出经 S 形函数得到每帧每键在 0 到 1 之间的概率，力度头为线性回归并在推理时裁剪到 0 到 1 再乘 127 取整。起始峰定起点并附带该点力度，结束峰定终点，若保持先下降则在保持下降处截断，同键重复起始形成独立音符对，重叠保持经逐元素最大值合并。

### 共享卷积主干与四路双向头如何分工

#### 视觉前端与共享时序主干

裁剪后的灰度视频帧先经过 S2S 特征提取器，该提取器以从零训练的 ResNet-18 灰度网络处理每帧周围共 5 帧窗口，在 25 帧每秒下对应 0.2 秒，并以可学习的斜率先验把水平位置映射到 88 个琴键。全局平均池化后得到每段 512 维的序列，再经丢弃概率为 0.5 的线性投影送入共享主干。主干先做层归一化，再堆叠 3 个 Conformer 卷积模块，每个模块按前馈、深度一维卷积、前馈的顺序连接并保留残差，卷积核长为 31 且省略自注意力。三层堆叠使 1 秒内任意输出帧都能看到全部 25 帧，代价远低于自注意力，该部分与后续双向头合计不足全部计算的 1%。

#### 四个任务头的分工与取值的下游去向

四个并行头各用一个隐层维度为 256 的 BiLSTM（双向长短时记忆网络）加线性投影，输出均为 25 步乘 88 键。记 \(t\) 为 1 到 25 的帧序号，\(k\) 为 1 到 88 的键序号，则 \(o_{t,k}\) 为起始概率，\(r_{t,k}\) 为结束概率，\(f_{t,k}\) 为保持概率，三者经逻辑函数映射到 0 到 1 并在解码时以 \(\tau = 0.5\) 二值化，上升沿首帧作为峰。\(v_{t,k}\) 为归一化力度，线性头原始输出可超出 0 到 1，推理时先裁剪到 0 到 1 再重缩放到 0 到 127 的整数。保持信号稠密标注起始到结束的左闭右开区间，为稀疏的起始与结束核提供互补监督，推理时若保持先结束则音符在此截断，否则在结束峰处截断。

#### 训练监督与推理分段的衔接

起始与结束标签采用以事件帧为中心向两侧各延伸 2 帧的三角软核，峰值为 1.0 并线性衰减到 0，以容忍标注抖动并把梯度扩散到邻帧。保持标签在起始到结束区间内取二值 1，力度标签把原始力度除以 127 归一化并只在真值起始位置计算掩膜回归，损失权重为起始 2 其余各 1。训练时以 1 帧步长密集抽取 1 秒片段并跨视频打乱，推理时以 1 秒片段、0.5 秒步长处理全曲并只保留每段中央 0.5 秒预测，以避开段边界处感受野截断带来的伪影。

### 三角软标签、加权损失与分段推理如何衔接

#### 训练标签形态与梯度流向

起始与结束标签均采用以事件帧为中心取 1.0 并向两侧线性衰减至 0 的三角软核，半宽为 \(l = 2\) 帧。该形态把单帧正样本的监督扩散到邻帧，既容忍小幅标注抖动，又避免正负样本极端不平衡导致的梯度稀疏。保持标签在起始到结束的左闭右开区间内全为 1，为稀疏的起始与结束峰提供稠密的帧级监督。力度标签为 MIDI 力度除以 127 归一化到 \(0\) 到 \(1\) 的小数，仅在真实起始位置参与回归，其余位置被掩码屏蔽。

四个头的任务权重为起始 2 其余各 1，总损失为 2 倍起始损失加结束损失加保持损失加快力度损失，延续音频转录中强调起始的做法。力度损失为起始掩码下的均方误差，即掩码位置预测与真值差平方的平均。训练时 1 s 片段以 1 帧步长稠密抽取并跨视频打乱，每一帧都在多轮中既做过中心也处于不同相对偏移，从而覆盖全部边界条件。

#### 优化配置与显存控制

优化器为 AdamW，学习率为 \(5 \times 10^{-4}\)，权重衰减为 0.01，余弦调度含 5% 线性预热，半精度下经梯度累积实现有效批量为 16。为在单卡装下 1 s 窗口，采用梯度采样执行，前向仍计算全部 25 帧，反向只随机通过其中 50% 帧，其余帧仅前向而不保留梯度，约减半反向显存而不减少帧级监督覆盖。PianoVAM 训练 100,000 步，R3 训练 200,000 步，均取最后一步检查点上报结果。

增强沿用注意力模型的训练配方子集，亮度抖动为正负 10% 且概率为 0.4，随机旋转为正负 0.2 度且概率为 0.4，随机擦除概率为 0.5，高斯噪声标准差为 0.1 且概率为 0.4。该组合只改变像素外观而不改变键位几何与时序对应，因此不破坏起始与结束的帧对齐。R3 数据更多样故训练步数翻倍，以充分收敛异质钢琴与光照条件下的外观变化。

#### 推理分段与音符解码执行

推理与训练采用不同分段策略。推理按 1 s 分段以 0.5 s 步长滑窗，即 50% 重叠，只保留每段中央 0.5 s 预测以避开感受野在段边截断的边界伪影。峰定义为同键二值概率的上升沿，即紧随关断帧之后的首个高于阈值帧。音符从不低于 0.5 的起始峰开始，向前延伸到同键下一个不低于 0.5 的结束峰，或起始与保持概率同时低于阈值处，取较早者作为结束。

概率头经 S 形函数约束到 \(0\) 到 \(1\) 并在解码时以 0.5 二值化，力度头为线性回归，原始输出可能超出区间，推理时先裁剪到 \(0\) 到 \(1\) 再乘以 127 并取整到 0 到 127 整数以导出 MIDI。预测时间戳量化到 25 帧每秒对应的 40 ms 网格，真值为连续时间，50 ms 容差可吸收至多 40 ms 量化误差而不受帧率瓶颈限制。延音踏板控制变化未被任何模型预测，音频偏移与物理释放的区别仍由评估约定区分。

### 主指标、架构增量与跨数据集崩塌的代价

#### 评测口径与公平性前提

评测用 mir_eval 把预测 MIDI 与真值比较，报告一个帧级与四个累加音符级 F1 指标。帧级为 60 Hz 栅格上的多音高 F1，与起始容差无关。音符级含起始、加结束、加力度与同时加结束加力度四档，起始要求音高与起始在容差内，结束要求结束也在同一容差内而非音频常用的与音长相关的自适应容差，力度要求在 10% 内并经 L2 最优全局系数调整。结果同时报告 50 ms 与 100 ms 起始容差，结束容差跟随起始容差。

预测音符时间戳量化到 25 fps 视频网格，分辨率为 40 ms，真值 MIDI 时间戳连续，50 ms 容差可吸收至多 40 ms 量化误差，评价不受视频帧率制约。延音踏板不由 V2N 或任何基线预测。基线均为纯视频，Li 等人融合模型的音频输入未用，S2S 与 V2R 经既有复现训练，Li 等人与 PPAN 用作者代码，显著性为配对单侧 Wilcoxon 检验。

解码时以二值化概率的上升沿为峰，每键在阈值上首帧为新事件起点。起始峰高于 \(τon\) 开始音符，结束峰高于 \(τoff\) 结束音符，阈值均为 0.5。若按键保持信号先下降，则音符在此处结束，取结束峰与保持下降两者较早者。力度头为线性回归，经裁剪到 \(0\) 到 \(1\) 再乘 127 取整为 MIDI 整数，训练时以真值起始位置掩码监督，推理时取起始峰处力度。

四头分工明确，起始头捕捉按键发起，结束头对准 MIDI 关音的物理离键，区别于音频延音尾端，按键保持头密集标注起始到结束区间，力度头回归归一化 MIDI 力度。四者共享同一时序主干，稀疏的起始结束核与稠密的保持标注互补，训练时共同强化主干，推理时起始定起点，结束定终点，保持为兜底。

训练以三角软核标注起始与结束，峰值 1.0 向两侧 \(ℓ\) 帧线性衰减到 0，容忍标注抖动并把梯度扩散到邻帧。按键保持在区间内取二值 1，力度除以 127 归一。损失权重起始为 2 其余为 1，强调起始头。训练以 1 帧步长密集抽取 1 s 片段并跨视频打乱，推理以 0.5 s 步长滑窗并只保留每段中央 0.5 s 预测，避免边界截断。增强含亮度抖动正负 10% 与微小旋转正负 0.2 度与随机擦除与高斯噪声，概率分别为 0.4、0.4、0.5 与 0.4。

数据覆盖 PianoVAM 与 R3，PianoVAM 为顶视 Disklavier 实录，训练用 81 段，验证用 9 段，测试含 9 段 1.63 h 与 42241 个音符，另有 8 段特殊模糊与四手联弹未用。R3 含 31 h 2 名职业演奏者 62 个乐段，R3s 训练 219 段测试 74 段，R3x 训练 495 段测试 107 段。两集均经透视变换统一为 800×144 灰度 25 fps，框高保留手腕运动以供力度线索，R3 由 60 fps 下采样而来，曲目与机位更多样。

#### 主结果与关键对照

在 PianoVAM 测试划分上，V2N 起始与 Li 等人视频分支差距在 0.5 个百分点以内，两容差下均持平，并在全部结束相关指标上领先所有基线。物理离键增益最大，加结束 F1 在 50 ms 下由 PPAN 的 45.9% 升至 V2N 的 89.5%，同时加结束加力度由 PPAN 的 29.7% 升至 V2N 的 78.3%，提升 48.6 个百分点。V2N 是唯一在音高、起始、结束与力度四属性上同时保持高准确的纯视频系统。

在 R3 上分划分报告，V2N 在 R3s 与 R3x 的起始与结束均领先。R3s 在 100 ms 下起始达 91.7%，加结束达 88.9%，短窗口基线虽起始尚可但结束明显落后，说明物理离键需专用监督而非由按键保持自然导出。复现的 S2S 与 V2R 起始与发表值差距约 1 个百分点以内，因此结束差距反映模型设计而非训练差异。

下表先看架构增量的逐行累加，窗口与监督方式是唯一变化，推理代价为零或很小。四行均在 PianoVAM 上以 50 ms 容差报告起始、加结束与加力度三列，可直接读出多帧损失、序列主干与长上下文各自的贡献。该表对应 0.2 s 中心帧基线到 1.0 s 完整 V2N 的累加路径，每一步只改一处，便于区分监督密度、时序建模与上下文长度的作用。

| Variant | Window | Onset | +Off | +Vel |
| --- | --- | --- | --- | --- |
| Ours (center-frame loss) | 0.2 s | 90.5 | 78.5 | 77.4 |
| + multi-frame loss | 0.2 s | 91.8 | 83.0 | 78.5 |
| + sequence model | 0.2 s | 94.3 | 88.7 | 80.5 |
| + longer context (V2N) | 1.0 s | 94.7 | 89.5 | 82.8 |

中心帧损失基线起始为 90.5%，加结束为 78.5%，加力度为 77.4%。把损失扩到全部 5 帧后起始提升 1.3 个百分点且结束提升 4.5 个百分点，相当于每段监督信号增至约 5 倍而推理不变。加入卷积序列主干是单步最大增益，起始再提升 2.5 个百分点且结束再提升 5.7 个百分点，说明纯空间头无法区分按下与保持，时序建模消除了该歧义。

从 0.2 s 扩到 1.0 s 在该集上仅再提升 0.4 个百分点起始与 0.8 个百分点结束，但在 R3 上是决定性上下文，支持 91.7% 起始与 88.9% 结束。R3 曲目难度与成像条件更多样，先进曲目与多钢琴多机位要求更长上下文，因此原文以 1.0 s 为两数据集默认。并行四头在训练提供互补监督，在推理提供互补线索，级联变体未带来实质增益，故保留并行设计。

代价方面，V2N 每 1 s 片段用 125 GFLOPs 与 28.2 M 参数，特征提取占 99%。以 0.5 s 步长摊薄后每秒输入约 250 GFLOPs，在 RTX 5080 上以半精度约 40 ms 完成，实时系数约 0.04，低于 Li 等人视频分支约 430 GFLOPs 每秒的水平，与 PPAN 每次 6 帧调用 9.7 GFLOPs 的实际耗时相当，长窗口未带来实用耗时惩罚。

#### 定性对比的导读

下图用 10 s 的 PianoVAM 片段对比真值与三系统，曲目为 Yiruma 的 Kiss the Rain，录音编号为 2024-02-17_21-44-37，时间为 130 s 到 140 s。建议先看横轴 0 s 到 10 s 与纵轴 MIDI 音高 50 到 85 构成的矩形宽度与高度，再看颜色明暗对应的底部 MIDI 力度 30 到 90，重点比较短时值音符是否被压成竖线以及低声部横线是否连续。

[![原论文 Figure 3：Qualitative piano-roll comparison. 10 s PianoVAM excerpt (Yiruma, Kiss the Rain; test recording…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bebf9a408d4f/figure-3.png)

*论文图 3：10 s 钢琴卷帘定性对比，真值与三种系统在音高、时值与力度明暗上的差异（原论文 Figure 3）。*

四子图从左到右为真值、Li 等人视频分支、PPAN 与 V2N。Li 等人视频分支的矩形宽度塌缩为近零时值，只剩竖线状瞬时，无法表达保持。PPAN 给出合理时值但全段明暗单一，因其无力度头而按段内真值平均力度渲染。V2N 同时还原时值与明暗起伏，高声部跳音与低声部持续音的宽度与颜色最接近真值。该定性差异与主表的结束与力度差距一致，说明专用结束监督与力度头既是训练信号也是解码依据。

#### 跨数据集迁移的数值与原因

下表报告跨数据集起始 F1，以 50 ms 与 100 ms 并列，斜线前后分别为两种容差。行是训练与测试组合，列是 S2S、V2R、PPAN 及 V2N，该表只比较起始一档，不含结束与力度，反映几何失配下的定位能力而非完整转录水平。三行覆盖 PianoVAM 到 R3s、PianoVAM 到 R3x 以及 R3 联合训练到 PianoVAM 3 种迁移方向，可直接读出所有系统的塌缩程度。

| Train | Test | S2S | V2R | PPAN | V2N |
| --- | --- | --- | --- | --- | --- |
| PianoVAM | R3s | 0.6/2.4 | 0.3/0.5 | 0.0/0.0 | 1.5/5.6 |
| PianoVAM | R3x | 0.2/1.8 | 0.0/0.0 | 0.0/0.0 | 0.9/2.7 |
| R3s+R3x | PianoVAM | 0.1/0.1 | 0.0/0.0 | 0.3/0.6 | 1.1/4.9 |

该表所有格均接近零，PianoVAM 训练到 R3s 测试时 V2N 为 1.5% 与 5.6%，到 R3x 为 0.9% 与 2.7%，反向 R3 训练到 PianoVAM 测试时 V2N 为 1.1% 与 4.9%，其余三基线多为 0.0% 到 0.6%。原文解释为几何原因，800×144 透视变换只统一像素网格而未统一其中键盘，中位键盘宽在 R3 约 784 px 而在 PianoVAM 约 606 px，同列对应不同琴键。

R3 另有同步问题，895 个文件中有 70 个视频与 MIDI 偏移超 200 ms 且均为 MIDI 超前，剔除 10 个受影响的 R3x 测试文件后 V2N 在 100 ms 下起始从 86.6% 到 94.3%，结束从 85.2% 到 93.2%，力度从 69.8% 到 76.4%，三重加严从 69.0% 到 75.7%，但原文仍在原始划分上报告以保证对各模型公平。跨数据集失配指向固定几何预处理，几何不变表示与键盘定位仍待未来工作解决。

### 几何耦合、踏板缺失与复现前提

#### 尚未解决的两个边界

当前工作明确两个局限，一是跨数据集迁移几乎完全失效，像素到琴键的映射在透视归一化后仍不跨相机几何泛化，二是 V2N 与所有对照系统均不估计延音踏板控制变化，因此声音延续仍不在输出中。800 像素乘 144 像素的透视归一化只统一了像素网格，没有统一键盘在其中的位置，R3 的键盘中位宽度约为 784 像素，PianoVAM 约为 606 像素，同一列在不同数据集中指向不同琴键。R3 覆盖多台钢琴、多种机位与光照及更高难度的曲目，长上下文的价值更大，但几何失配使已学映射无法直接搬运。

#### 同步噪声的范围与剔除后的变化

R3 还存在系统性的视频与 MIDI 同步偏差，以 10 毫秒分辨率在正负 3 秒内对 MIDI 起始序列与视频音频能量做互相关，发现 895 个文件中 70 个偏差超过 200 毫秒，且均为 MIDI 超前于视频。由于该偏差对所有模型同等作用，原文仍在原始测试划分上报告。为说明影响，剔除受影响的 10 个 R3 扩展集测试文件后，V2N 在 100 毫秒容差下起始从 86.6% 升至 94.3%，结束相关指标从 85.2% 升至 93.2%，力度相关指标从 69.8% 升至 76.4%，最严格的四项全对指标从 69.0% 升至 75.7%。逐文件的同步偏差已随代码发布，未来工作需联合处理同步对齐与几何不变的键盘定位。

#### 工程选型与可复现性说明

计算上 V2N 每一秒片段为 125 GFLOPs 与 28.2 M 参数，特征提取约占 99%，卷积主干与双向头合计不足 1%。以 0.5 秒步长重叠推理时平均每秒输入约 250 GFLOPs，在 NVIDIA RTX 5080 GPU（图形处理器）上以半精度约 40 毫秒完成，对应 RTF（实时率）约 0.04。原文称该实际耗时与 6 帧调用约 9.7 GFLOPs 的 PPAN 相当，因此 1 秒窗口没有带来实际耗时惩罚，但高于短窗的浮点总量仍是部署代价。复现需同尺寸透视预处理、25 帧每秒灰度输入、阈值 0.5 的上升沿解码与中央 0.5 秒保留策略，原文给出仓库链接，其可达状态以读者实际访问为准。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频统一为 25 fps 灰度与 800×144 像素，1 s 输入对应 25 帧，5 帧聚合对应 0.2 s，帧级评测栅格为 60 Hz，预测时间戳量化到 40 ms 网格，起始与结束容差为 50 ms 或 100 ms，结束容差跟随起始容差，力度范围为 0 到 127 整数。
- **训练与评测数据**：PianoVAM 共 107 个顶视视频，训练用 81 个录音，验证用 9 个，测试用 9 个录音共 1.63 h 与 42,241 个音符，另有 8 个特殊模糊与四手录音未用，R3 共 31 h 与 62 个会话，R3s 为 219 个训练与 74 个测试，R3x 为 495 个训练与 107 个测试，均经透视变换到同尺寸。
- **算力与训练耗时**：单 GPU 训练，PianoVAM 模型用 100,000 步，R3 模型用 200,000 步，取最后一步检查点报告，有效批量为 16，经梯度累积与半精度实现，推理在 NVIDIA RTX 5080 上每秒输入约 40 ms 硬件时间，对应 RTF 约 0.04。
- **核心超参数与配置**：优化器为 AdamW，学习率为 5 × 10 的负四次方，权重衰减为 0.01，余弦调度含 5% 线性预热，线性投影丢弃率为 0.5，时序主干为 3 层卷积模块且一维深度卷积核长为 31，各头双向长短时记忆隐层为 256，任务权重为起始 2 其余各 1，三角核半宽为 2 帧，二值化阈值为 0.5 且大于等于判开而小于判关。
- **推理速度与部署开销**：每 1 s 片段用 125 GFLOPs 与 28.2 M 参数，其中视频特征提取占约 99%，以 0.5 s 步长滑窗时平均每秒输入约 250 GFLOPs，半精度下约 40 ms 硬件时间，推理只保留每段中央 0.5 s 以避开边界截断，对比视频分支约 430 GFLOPs 每秒，原文未披露峰值显存与首次响应延迟。
- **开源产物与协议状态**：原文脚注给出代码与训练检查点及预测 MIDI 的仓库链接，所给材料未见附录与可验证的当前可达确认，是否可直接下载运行以原文仓库实际状态为准，本文不作已公开断言。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：PianoVAM 50 ms 切片 V2N 五列均为最高，Frame 90.9% 高于 PPAN 80.4%，+Off 89.5% 较 PPAN 45.9% 高 43.6 个百分点，+Off+Vel 78.3% 较 29.7% 高 48.6 个百分点。

- 核心优势：架构消融中加序列模型为最大单步增益，Onset 从 91.8% 升至 94.3%，+Off 从 83.0% 升至 88.7%，并在 R3s 100 ms 上以 Onset 91.7% 与+Off 88.9% 验证长窗必要性。

- 主要短板：同一划分 Onset 100 ms 下 V2N 为 97.0% 低于 Li 等视频分支 97.4% 低 0.4 个百分点，且 R3 有 70/895 文件超 200 ms 音画偏移主表未剔除，基线常数 velocity 全局重缩放代理亦使对比天然有利。

- 主要短板：跨数据集交换时所有系统 Onset F1 均坍缩至接近零，中位键盘宽度 R3 约 784px 而 PianoVAM 约 606px，固定俯视几何失效且不预测延音踏板 CC64，限制跨场景复用。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
