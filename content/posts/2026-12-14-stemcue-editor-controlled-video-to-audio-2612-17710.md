---
title: "StemCue: Editor-Controlled Video-to-Audio Generation with Per-Stem Timelines for Film Post-Production"
date: 2026-12-14
draft: false
tags: [视频到声音生成, 流匹配, 参数高效微调, 主观评测]
categories: [论文速递]
description: "影视后期需要分干声独立定时，StemCue 用三态帧级时间线增强共享同步特征，在保真度和定时依从上超过同骨干微调与文本写时刻基线，求和混音更接近真实混音，代价是需要剪辑师给出时间线且当前仅 16 kHz、9 秒窗。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17710"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "StemCue：用分干声时间线控制影视后期声音何时响起"
paper_digest_original_title: "StemCue: Editor-Controlled Video-to-Audio Generation with Per-Stem Timelines for Film Post-Production"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17710v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17710v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17710v1.pdf"
paper_digest_version_manifest_sha256: "a9daedc58b2859b70eb55e2a58b42920e22ec672f88602a89ef5b2ba05c2cc8d"
paper_digest_primary_task: "视频到声音生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "影视后期需要分干声独立定时，StemCue 用三态帧级时间线增强共享同步特征，在保真度和定时依从上超过同骨干微调与文本写时刻基线，求和混音更接近真实混音，代价是需要剪辑师给出时间线且当前仅 16 kHz、9 秒窗。"
paper_digest_reader_sections: [{"heading":"同一画面对应多条干声定时，单视觉线索不够分","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"StemCue 全流程：共享视频特征分发与逐干声独立解码","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三态时间线编码、未指定训练与感知损失分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"请求静音帧处理与分开求和混音的分布距离","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"感知损失消融、无时间线推断、扰动鲁棒性与用户偏好","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Texas at Austin"],"name":"Jiu Feng"},{"affiliations":["Netflix"],"name":"Eric Hoehn"},{"affiliations":["Netflix"],"name":"Nikola Medic"},{"affiliations":["Netflix"],"name":"Luca Corigliano"},{"affiliations":["University of Texas at Austin"],"name":"Mingyuan Zhou"},{"affiliations":["Netflix"],"name":"Chao Pan"}]
paper_digest_abstract_sha256: "420d4f6080f02664bac9da1f7298335c000725ed332f5d408064bb90da07e87e"
paper_digest_sidecars: {"citation.bib":{"sha256":"f52888900297e655d23f24e3c7e1d0d8d651a995d94365e9c85a2a0b1bef56ec","url":"/audio-research-portal/client/papers/2026-12-14/2612-17710/citation.bib"},"citation.json":{"sha256":"12fd595f27543c393b96333ec99c45783d673538311363a92b70c526e15b664d","url":"/audio-research-portal/client/papers/2026-12-14/2612-17710/citation.json"},"citation.ris":{"sha256":"f4d201d411cd31869667c85c9b7678e3a8a64460faaf313b7841100b0d8f20eb","url":"/audio-research-portal/client/papers/2026-12-14/2612-17710/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fb7b53a87d44982086eaef6cad4d5568ca372bd60061b172d06d23b320679e9e","url":"/audio-research-portal/client/papers/2026-12-14/2612-17710/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5172b0bad73137468b2d9d0ed25481f46aeb8e6e300cff2364514d11d466b5be"
paper_digest_api_reader_plan_sha256: "76effb48c4340012dab84125463b5875c04eb9029e2836db5f4af01399539882"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fb68ee100f128bca24a0fd0548417823d1c85acebd7803b235d5e69be8628021"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "85b0abf20fc5d5117893e4bb716f2548f2ccadc811a001e8be8d92747527130a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "64f52d048c81a0a5bd11e623eb233f7d782543523a0166d14be44b3b864346dd"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d566824a3539a0c0088a3acb778605c6e500c44d4ebdd05bf09848d915e07377"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 StemCue：用分干声时间线控制影视后期声音何时响起

> 英文题目：*[StemCue: Editor-Controlled Video-to-Audio Generation with Per-Stem Timelines for Film Post-Production](https://arxiv.org/abs/2612.17710v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 5.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Jiu Feng：University of Texas at Austin
- Eric Hoehn：Netflix
- Nikola Medic：Netflix
- Luca Corigliano：Netflix
- Mingyuan Zhou：University of Texas at Austin
- Chao Pan：Netflix

## 📌 核心摘要

**问题与瓶颈：** 视频到声音生成（video-to-audio，V2A）以无声视频为输入生成与画面同步的声音，影视后期则要求以制作分轨（production stem）形式交付背景（BG）、人群（Crowd）、硬效果（FX）与拟音（Foley）等可独立编辑的输出。同一片段中各分轨发声时刻不同，引擎声可在汽车出现前进入并在切镜后淡出，脚步声可贯穿切镜，托盘脆响可提前进入，画外音与极小可见声源更无法仅由画面推断，属剪辑决策而非画面属性。现有单轨模型将全部声音烘焙为一条混合轨，即使在分轨上微调，所有分轨仍共享同一视频与同步特征而仅以文本区分，导致背景在要求静音处发声而拟音漏掉要求事件。把精确起止时间写入文本有所改善但仍误差明显，而从画面预测单条时间线无法为各分轨分别定时，前沿多模态大模型仅凭音频本身也只能粗略定位声音。

**核心思路与方法架构：** 与最接近的同基座无时间线基线相比，实质增量是为每个请求增加一条与潜帧对齐的三态时间线并以轻量编码器增强共享同步特征，其余主干与文本条件保留。以 9 s 片段为例，视频与多条文本请求进入共享编码，编辑器在音轨上为每条分轨逐帧标注活跃、静音或未指定，潜网格为 281 帧约 32 ms 每帧，音频经 16 kHz mel 变分自编码器处理。时间线编码器将活动值与指定位堆叠经线性投影叠加分轨类型嵌入，再经宽为 3 的时域卷积、线性插值到同步特征长度并以指定位掩蔽后相加，零初始化保证训练起点等同未改主干，未指定时间线则不增强并由视频与文本推断。训练以条件流匹配回归速度并叠加潜感知损失，20% 概率将整条时间线置为未指定，推理时各分轨独立生成互不干扰并可求和成混音，未指定预测还用作时间线引导的参照以加强定时。模型适配采用低秩适配，Synchformer、16 kHz mel 变分自编码器与解码器特征保持冻结，时间线编码器与低秩增量更新，论文未说明流式、因果或实时约束，实验以 9 s 片段生成。

**关键实验与核心代价：** 在 9,907 个测试请求上，StemCue 的 FDavg 为 80.97，低于同基座同数据无时间线基线的 92.43，Foley Segment F1 为 0.779，高于基线的 0.098。同一划分 FX 子组上，StemCue 的 Segment F1 为 0.672，高于基线的 0.145，BG 在 117 个含要求静音帧的请求上 FalseActivity 为 0.128，低于基线的 0.869。即使基线在文本中写入精确区间，其 Foley Segment F1 为 0.173 仍低于 StemCue 的 0.779，求和混音在 4,228 个测试片段上 FD 为 63.55，低于基线求和的 72.25 与最佳直接混音的 78.49。用户研究中每请求 3 名标注者按 5 点偏好打分，50 个人工设定请求有 92% 偏好 StemCue，1,000 个测试请求有 63% 偏好 StemCue。代价方面，无引导时 FDavg 为 78.71，加入引导后为 80.97 而 Foley F1 从 0.600 升至 0.779，潜感知损失在两模型上均降低 FD 且 F1 变化在 0.005 以内，原文未披露训练推理耗时与 RTF。

**适用边界与深读导览：** 结论成立于 16 kHz、9 s 窗口的临时轨制作场景，48 kHz、高时长与请求内事件排序等未覆盖，编辑扰动下定时误差仍接近参考线但超出测试的偏移与稀疏程度后行为未知。项目页提供演示可对照分轨跟随时间线的现象与基线差异。值得深读的是同步特征双路径增强与单路径残留视觉线索的对比、静音抑制与事件合成的分离证据，以及求和分轨为何在分布上更接近真实混音。

## 🔗 开源与复现资源

- 演示资源：<https://jiufengsc.github.io/StemCue/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一画面对应多条干声定时，单视觉线索不够分

影视后期把声音交付为分开剪辑的干声，背景环境、人群、硬效果与 Foley 各自拥有音轨。一段 9 秒无声画面里，男子在路上行走，汽车经过，随后切到室内派对，真实干声并不跟随画面起落。引擎声提前进入并在切点后淡出，托盘碰撞声提前进入，脚步声贯穿汽车镜头与反打镜头，几乎看不见的相机仍然触发快门声。定时来自剪辑决定，而不是画面属性。

下面示意把同一示例拆成四格对照，左侧从上到下为任务输入、期望干声与常规单轨结果，右侧为编辑手绘时间线与依从生成。注意橙色、绿色与紫色条带分别对应效果、 Foley 与人群声，灰色为静音，红色虚线框标出朴素方案的错位位置，时间轴对齐便于比较何时响起与何时安静。

![原论文 Figure 1：Overview. (a) A silent video, in which a man walks down a road, cars pass and the film cuts to a…](/audio-research-portal/images/papers/2612.17710/figure-1-f91db9101342624a.png)

*论文图 1：同一段无声画面对应多条干声不同定时，常规单轨与朴素分干声出现错位，编辑手绘时间线后各干声依从生成（原论文 Figure 1）。*

该图表明期望干声的定时意图丰富，引擎声跨越切点形成延续，托盘声提前进入，脚步声在画外延续，人群声只在派对段出现。常规单轨把所有成分烤进一条混音，无法拆分编辑。朴素分干声微调虽能分开输出，却出现引擎在切点结束、无画外脚步与派对前出现人群声三处错误，说明仅靠文本区分响什么不能决定何时响。

主流路线的统计瓶颈在于一条视觉定时信号要分配给定时各异的多条干声。同一片段的每条干声看到相同的同步特征，仅文本不同，背景声会在要求静音处响起， Foley 会漏掉被请求事件。把精确区间写进文本有所改善但仍留较大误差，从画面预测单条时间线的方案无法给各干声分别定时，因此需要显式逐干声时间线输入。

### StemCue 全流程：共享视频特征分发与逐干声独立解码

StemCue 把任务定义为干声级生成，干声集合 \(L\) 含 BG、Crowd、FX 与 Foley 四类。对含无声视频 \(V\) 的片段，用户请求子集 \(S\) ，每条被请求干声 \(\ell\) 给出文本描述 \(c_{\ell}\) 与可选时间线 \(\tau_{\ell}\) ，模型为每条返回一条干声 \(x_{\ell}\) ，混音为各条之和。推理时没有混音与参考音频可用，每条干声独立生成，修改一条请求不影响其他条。

下面流程图从左到右展示时间线来源、分支汇合、独立解码与编码器内部，同一段视频经两路视觉编码后分发给 3 条干声分支。每条分支拥有独立文本编码与时间线编码器，输出相加后进入主干，解码后可单独试听或向上求和为混音。注意虚线回路表示增强特征同时送入多处，颜色条带表示活动、静音与未指定 3 种状态。

![原论文 Figure 2：StemCue. (a) At inference, the editor draws a timeline; training and evaluation use timelines…](/audio-research-portal/images/papers/2612.17710/figure-2-7db85337512e90e2.png)

*论文图 2：训练时间线来自目标干声响度检测，推理时间线由用户手绘，每条请求经文本编码与时间线编码增强同步特征后独立解码并可求和（原论文 Figure 2）。*

该图子图 b 中视频同时送入 CLIP 与 Synchformer，得到语义与同步特征 \(f_{Sync}\) 。每条干声文本经 UM-T5 编码，时间线经编码器 \(E_{\varphi}\) 编码后与 \(f_{Sync}\) 相加，再进入主干扩散变换器。子图 c 中 FX、Foley 与 Crowd 各自解码为独立频谱，下方小条带重申其定时，需要时向上求和为混音。子图 a 区分训练与推理来源，子图 d 展示重采样与掩码位置。

以 1 秒 16 kHz 波形为例，共 16,000 个采样点，经冻结梅尔 VAE 压缩为约 31 个潜变量帧，对应时间线约 31 项。同步特征约 42 ms 每帧，1 秒约 24 帧，需线性插值到潜变量长度再相加。9 秒对应 \(T = 281\) 帧，约 32 ms 每帧。文本分支维度与主干隐藏维度原文未披露，此处不补数值，重采样与掩码保证全未指定时间线不改变原始同步特征。

### 三态时间线编码、未指定训练与感知损失分工

时间线每帧为活动值与指定位的二元组，\(\tau_{\ell,j} = (0,0)\) 表示未指定，由视频与文本推断，\(\tau_{\ell,j} = (0,1)\) 表示即使画面提示有声也要求无声，\(\tau_{\ell,j} = (1,1)\) 表示即使画面不可见也要求有声。活动帧允许请求画外声源、跨切点延续与过小目标的声音，静音帧要求在画面提示处保持安静。训练时间线由目标干声响度阈值导出，推理时间线由剪辑师在轨道上拖动，仅对选中干声给出或完全不给。每条请求对应 281 帧网格，9 秒时长约每帧 32 毫秒，同步特征重采样后约每帧 42 毫秒，两种分辨率在编码器内对齐。

#### 时间线编码与特征融合

轻量编码器把时间线注入共享同步特征上游，因为同步编码器在简单单场景视频上预训练，对复杂多干声电影场景并不适配，且同一片段 4 条干声看到相同视觉线索。编码器对活动值与指定位做线性投影，加上干声编号偏置，经宽为 3 的时域卷积、重采样与零初始化输出投影，再乘以指定掩码后加到原始 \(f_{Sync}\) 。零初始化使训练起点不改变原有同步特征，随后逐步学到时间线增量。干声类型偏置让同一时间线形状在不同干声上产生不同增量，避免 4 条干声共用同一增量。

增强特征同时送入每块加性适配器与跨注意力上下文，只增强一路会让另一路残留未增强视觉线索。上游一次增强可让两路同时收到含时间线的信息，不需要在两路重复编码。未指定时间线经掩码后增量为零，模型退化为仅由视频与文本推断时机，与无时间线基线行为一致。该设计把显式静音与未指定区分开，前者强制压低声音，后者交由画面与文本决定。

#### 训练组织与采样引导

训练方向与反向采样需要分清。训练采用条件流匹配，前向在噪声 \(x_{0}\) 与数据 \(x_{1}\) 间按流时间 \(t \in [0,1]\) 插值 \(x_{t} = (1-t)x_{0}+tx_{1}\) ，回归速度 \(x_{1}-x_{0}\) 。反向采样从噪声逐步去噪生成干声潜变量，再经冻结解码器得到波形。训练损失在潜变量上计算，采样轨迹在潜变量上展开，两者方向相反但共用同一速度预测模型，测试时不提供混合轨与参考音频。

训练时每条干声时间线以 0.2 概率独立替换为全未指定，保留无定时文本与目标，使同一模型支持有与无时间线请求。无时间线预测还作为时间线引导的参照，在早期采样步加上加权差值以加强定时，权重数值原文未披露。分开生成的干声单独试听时细节可闻，混音训练的流匹配损失不直接衡量该细节。StemCue 增加潜变量感知损失，比较冻结音频解码器三层特征图中预测干净潜变量与目标干声的归一化差异并掩去离群特征，仅在低噪声水平施加，总损失为流匹配损失加权重 \(\lambda\) 倍感知损失。主干冻结梅尔 VAE 与同步编码器，更新时间线编码器与 LoRA 参数，文本与视觉编码器保持冻结，没有检索模块，只有时间线与视频特征的融合。

### 请求静音帧处理与分开求和混音的分布距离

测试集为完整测试划分，共 4,228 个片段与 9,907 条请求，其中 BG 2,528 条、Foley 3,637 条、FX 2,812 条与 Crowd 930 条。质量相对真实干声计算，定时相对每条请求的时间线计算。FDavg 与 KL 越低越好，CLAP 与 BEATs 越高越好，FalseActivity 与 MissedActivity 越低越好，Foley 与 FX 另报段 F1 。FDavg、KL、CLAP 与 BEATs 按请求数加权平均，属于按样本合并，不是四类宏平均。

#### 请求静音帧的静音执行与事件合成分离

静音对照把生成干声在其请求静音帧上加 20 ms 淡化后静音，用于分离事件合成与静音抑制能力。下表用两行概括基线与 StemCue 在静音前后的 FDavg 变化与去除的 Foley 能量占比，数值来自正文逐字引文。基线为无时间线干声模型，StemCue 使用参考时间线，两者训练数据与文本相同，比较条件一致。

| 模型与处理 | FDavg 变化 | 去除的 Foley 能量占比 |
| --- | --- | --- |
| 无时间线基线 | 从 92.43 到 126.12 | 27% |
| StemCue | 从 80.97 到 79.37 | 0.05% |

基线静音操作平均去除 27% 的 Foley 能量，FDavg 从 92.43 升至 126.12 ，CLAP 从 .753 降至 .739 ，说明其在应静音处生成了大量声音，事后静音虽压住错误时间但破坏分布。StemCue 同样操作仅去除 0.05% 的 Foley 能量，FDavg 从 80.97 进一步降至 79.37 ，说明其已在请求静音处保持安静。同样加静音后，StemCue 的 Foley MissedActivity 为 .069 ，对照两条加静音基线的 .378 与 .258 ，表明其不仅会静音更会生成被请求事件。

另一侧对照把比较范围限制在每条请求时间线的活动段内，衡量生成干声与真实干声在被请求时刻的内容相似度。该做法不改动生成结果，只改变评分区间，从而把时间位置是否正确与声音内容是否正确分开考察。原文报告在 Foley、FX 与 Crowd 上按请求数平均后，StemCue 相对基线的 CLAP 增益在活动段内为 .062 ，在整段上为 .032 ，活动段内增益更大。两项检验共同说明时间线条件同时改善事件出现与被请求时刻的声音相似度。

#### 分开求和与直接混音的分布比较

混音比较以真实混音即真实干声之和为参照，对比直接生成的混音与分开生成再求和的混音。直接混音来自在混音上微调的三个视频到音频模型，求和混音来自干声模型各自生成再相加，StemCue 使用时间线。下表保留直接与求和分组与全部可比行，FD、KL、CLAP 与 BEATs 均以真实混音为参照，FD 与 KL 越低越好，CLAP 与 BEATs 越高越好。

| Model | FD↓ | KL↓ | CLAP↑ | BEATs↑ |
| --- | --- | --- | --- | --- |
| Mix generated directly |  |  |  |  |
| Foley-Omnimix [44] | 80.52 | 1.510 | .749 | .698 |
| MMAudiomix [6] | 78.49 | 1.700 | .738 | .719 |
| PrismAudiomix [36] | 91.72 | 1.552 | .749 | .732 |
| Stems generated separately, then summed |  |  |  |  |
| Baseline† | 72.25 | 1.388 | .767 | .709 |
| Baseline, timestamped† | 69.92 | 1.332 | .780 | .722 |
| StemCue (ours)† | 63.55 | 1.314 | .784 | .726 |

直接混音中最好 FD 为 78.49 ，来自 MMAudio 混音模型，对应 KL 为 1.700 ，CLAP 为 .738 ，BEATs 为 .719 。Foley-Omni 混音模型 FD 为 80.52 ，PrismAudio 混音模型 FD 为 91.72 。分开求和后基线 FD 为 72.25 ，带时刻文本基线为 69.92 ，StemCue 为 63.55 ，三者在 FD、KL 与 CLAP 上均优于每一个直接混音。BEATs 存在例外，PrismAudio 直接混音为 .732 ，高于 StemCue 求和的 .726 ，因此不能称全列最高。

StemCue 另有一项零样本单轨检验，把 FX 与 Foley 的文本拼接并取时间线并集后生成一条音轨，再与真实混音比较。该设置下 StemCue 的 FD 为 107.42 ，基线为 134.96 ，前者更接近真实混音。每条干声独立生成再求和保留各自细节，分开条件与独立合成带来更细的纹理，事后在请求静音帧上静音不能替代生成阶段的时间控制。求和结果更接近真实混音分布，同时每条干声仍可独立编辑。

求和混音的执行顺序是按片段生成全部被请求干声，按片段求和得到混音，然后相对真实混音计算分布距离与相似度。被比较的求和干声来自第 5.2 节为表 1 生成的干声，均经潜变量感知损失训练，其中 StemCue 带时间线。直接混音来自各自在混音上微调的主干，输入为全部被请求干声的描述，训练时即为单轨输出。同一组 4,228 个测试片段保证比较对象一致，评分只相对真实混音，不引入画面相似度评分。

从能量去除比例看，基线在 Foley 上被去除 27% ，说明其在请求静音处仍生成较强声音，错误时间上的声音计入分布后拉高 FDavg 并拉低 CLAP 。StemCue 仅被去除 0.05% ，说明其生成阶段已在静音处保持安静，事后静音几乎不改变结果，反而因去掉残余微弱成分使 FDavg 继续下降。加同样静音后 StemCue 在 Foley MissedActivity 上仍明显更低，表明其在活动段内生成更多被请求事件，而非仅靠压住静音处取胜。

在干声类型层面，BG 请求几乎全程活动，仅 117 条请求含请求静音帧，检验其是否能在被要求时停住具有针对性。Crowd 同时报告两类错误率，Foley 与 FX 另在最大连续活动段上报告段 F1 ，生成段与请求段在起始 100 ms 内对齐且结束容差取 100 ms 与请求段时长 20% 中较大者才算匹配，忽略请求延续会被扣分。全部定时指标均相对各请求自身时间线计算，含无时间线输入的模型，便于把时间位置与内容质量联合评价。

表 2 右侧把整段与活动段内的 CLAP 与 BEATs 并列，平均范围为 Foley、FX 与 Crowd 按请求数合并。整段相似度受静音处多余声音拖累，活动段内相似度更能反映被请求时刻的内容质量。StemCue 在两类区间上均领先基线，且活动段内领先幅度更大，说明其增益来自生成正确时刻的正确声音，而非仅靠静音处安静。

基线与 StemCue 共享主干、LoRA 设置、采样器与测试请求，区别仅在于是否输入二进制时间线并经同步路线增强。两者均在相同干声与文本上训练并加入潜变量感知损失，基线另有带时刻文本版本把精确区间写入描述。相同数据与文本保证时间线本身的增益可被分离，静音前后对比与活动段内对比进一步把抑制能力与合成能力分开。

从分布角度看，直接混音把全部事件压入一条音轨，响亮事件掩盖精细纹理。分开生成使每条干声独立条件与独立合成，细节在各自解码后保留，求和后更接近真实混音的整体分布。原文指出求和干声在 FD、KL 与 CLAP 上均优于直接混音，StemCue 求和最接近真实混音，FD 为 63.55 ，对照基线 72.25 与最好直接混音 78.49 。该比较不改变视频特征，只改变是否分干声建模与是否给定时间线。

### 感知损失消融、无时间线推断、扰动鲁棒性与用户偏好

时间线增益是否独立于感知损失、无时间线时质量是否保持、编辑后时间线是否仍被依从以及听者是否偏好，是三个不同问题，需要分开检验。下面分别对照是否加入潜变量感知损失、有与无时间线推断以及人工偏好份额。所有对照使用相同干声与文本，定时均相对请求时间线计算。

#### 感知损失只改善分布距离

潜变量感知损失对照使用无时间线干声模型与无时间线引导的 StemCue，训练用相同干声与文本，区别仅在于是否加入该损失。下表给出加入前后 FDavg 与 Foley 段 F1 ，用于判断时间线增益是否独立。该损失从第 18,000 步加入，仅在低噪声水平施加。

| Model | FDavg ↓ w/o LPL | FDavg ↓ + LPL | Foley F1↑ w/o LPL | Foley F1↑ + LPL |
| --- | --- | --- | --- | --- |
| Foley-Omnistem (no timeline)† | 94.86 | 92.43 | .098 | .098 |
| StemCue w/o timeline guidance† | 80.76 | 78.71 | .601 | .600 |

加入感知损失后 FDavg 从 94.86 降至 92.43 ，对应无时间线模型，以及从 80.76 降至 78.71 ，对应无引导 StemCue ，降幅相近。Foley 段 F1 保持在 .098 与 .601 至 .600 ，变化在 .005 以内。因此时间线带来的质量与定时增益不受该损失影响，该损失在每个 Foley-Omni 干声模型上均降低 FDavg ，跨 4 种时间线导出规则亦呈现相同方向。

#### 无时间线推断与编辑扰动

下图横轴为测试时无与有时间线，纵轴四格分别为 FDavg、KL、Foley F1 与 FX F1 ，蓝色折线连接空心圆与实心圆，棕色虚线为无时间线基线水平，菱形标记为全程给定时间线训练的对照。注意纵轴方向不同，前两格向下越好，后两格向上越好。

![原论文 Figure 4：With and without a timeline.](/audio-research-portal/images/papers/2612.17710/figure-3-a2d6951f99cf7f9a.png)

*论文图 3：同一模型在测试时给与不给时间线的四项指标对比，以及全程给定时间线训练的对照菱形标记（原论文 Figure 4）。*

该图四格中，有时间线实心圆在 FDavg、KL、Foley F1 与 FX F1 子图中均优于棕色虚线基线，无时间线空心圆贴近虚线，菱形标记紧邻实心圆。正文报告无时间线时质量与段 F1 接近基线，有时间线时 Foley 段 F1 从 .600 升至 .779 ，全程给定训练的 FDavg 为 78.32 ，对照 20% 未指定训练的 78.71 。对 500 条 Foley 与 500 条 FX 请求的 20 档扰动，编辑帧占比最高约 29% 与 22% ，定时误差距参考误差在 .019 以内，远低于基线在相同时间线下的误差。

#### 用户偏好

用户研究比较 StemCue 给定参考时间线与无时间线微调模型，每条请求由 3 位标注员看过视频与文本后按 5 档评价更愿保留哪一条。下表两行分别对应人工标题人工时间线与模型生成标题参考时间线，表头单位为请求占比与均分。

| Caption | Timeline | N | Preferred (% of requests) StemCue | Preferred (% of requests) Neither | Preferred (% of requests) Foley-Omni | Mean score |
| --- | --- | --- | --- | --- | --- | --- |
| Human | Human | 50 | 92 | 0 | 8 | +1.48 |
| MLLM | Reference | 1,000 | 63 | 10 | 27 | +0.57 |

人工标题人工时间线共 50 条请求，StemCue 占 92% ，平局占 0% ，Foley-Omni 占 8% ，均分为 +1.48 ，正分偏向 StemCue 。模型生成标题参考时间线共 1,000 条请求，StemCue 占 63% ，平局占 10% ，Foley-Omni 占 27% ，均分为 +0.57 。人工编辑请求的偏好更强，说明真实剪辑意图下时间线价值更大，每条请求均有 3 位评价者。

### 假设边界、未验证条件与复现前提

当前结论依赖专业混音母带导出的干声与响度阈值时间线，对白与音乐已排除。BG 几乎全程活动，仅 117 条含请求静音帧用于检验是否按要求停止。Crowd 只报两类错误率，BG 只报 FalseActivity ，Foley 与 FX 才报段 F1 。定时阈值、100 ms 起点容差与偏移取 100 ms 和请求段 20% 中较大者的规则固定，换规则需重新校准。两类错误率按条平均，只在含有对应帧的请求上平均，不把不同请求的帧数合并为统一分母。

#### 评估执行与对照口径

对照执行分 3 路展开。请求时刻保真先在请求静音帧上以 20 毫秒淡化静音再评分，把事件合成与静音抑制分开，并在请求活动段内比较生成干声与真实干声的相似度。编辑时间线把移位、边界抖动、删段、合并间隙、新增段与粗块化扰动后的时间线作为输入，并以该输入为基准评分。混音对照把同片段多条生成干声相加后与真实混音比较，不把单轨直接生成结果与干声混淆。

部署边界明确，模型面向后期临时轨创作，生成 16 kHz、9 秒窗音频，更高 48 kHz 采样率、长时生成与请求内事件排序的事件级时间线均列为未来工作。扰动测试仅覆盖移位抖动与增删合并，未验证跨镜头长程依赖。主表取 3 个随机种子均值，但置信区间与失效案例未系统披露，困难子集上 Foley 段 F1 从 .779 降至 .747 ，仍远高于基线 .063 。

#### 证据口径与复现前提

音频视觉同步分与图文相似分在该数据上真实干声差于生成结果，已不用于排序，缺少人工听测的神经代理分不能单独证明听感。方差方面主表取均值但未报告置信区间，未胜出项需对照原表逐格核对，不能跨表判最优。有效段内 CLAP 增益大于整片段增益，原文报告平均在 Foley、FX 与 Crowd 上按请求数平均为 .062 对 .032 。

复现前提区分三件事。训练需 58,503 个片段的干声、双描述与响度时间线，公开评测集如 AudioCaps 与 VGGSound 针对单轨任务而不含干声与时间线，不能直接替代。用户试听分两组，50 条人工给定文本与时间线，1,000 条机器文本与参考时间线，每条由 3 名评分者按 5 档比较保留意愿，正向分偏好时间线版本。代码与权重是否公开在所给材料中未披露，不能写已开源。演示页当前可用，可对照基线试听，但不编造听感与下载方式。训练 36,000 步与 0.2 未指定概率等可照抄，优化器、学习率与采样步数缺值不补。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 梅尔 VAE 潜变量，9 秒对应 281 帧约 32 ms 每帧，同步特征约 42 ms 每帧，静音处理淡化 20 ms，当前 9 秒窗与 16 kHz，上行 48 kHz 与长时生成原文未披露
- **训练与评测数据**：58,503 个 9 秒片段来自杜比全景声母带按调音台命名归并为 BG、Crowd、FX 与 Foley 四类，训练 50,662 个，验证 3,613 个，测试 4,228 个共 9,907 条请求，对白与音乐已排除，标题间无重叠
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅披露从公开 Foley-Omni 检查点出发用 LoRA 微调 36,000 步，3 个随机种子取均值
- **核心超参数与配置**：每条干声时间线整体以 0.2 概率替换为全未指定，感知损失从第 18,000 步加入，输出投影零初始化，时间线引导在早期采样步加权，优化器与学习率等原文未披露
- **推理速度与部署开销**：原文未披露实时系数与延迟数值，仅披露分干声独立生成可求和，单轨拼接与时间线引导行为，显存与步数未披露
- **开源产物与协议状态**：所给材料未见代码与权重下载说明，仅确认演示页当前可用，地址为 <https://jiufengsc.github.io/StemCue/> ，是否开源与可运行状态原文未披露
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17710v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 9907 请求上 Foley Segment F1 达 0.779 大幅超越同基座基线 0.098，FX F1 达 0.672 超越 0.145，BG 误激活降至 0.128。

- 核心优势：求和混音 FD 达 63.55 低于基线求和 72.25 与最佳直接混音 78.49，但加入引导后 FDavg 由 78.71 升至 80.97 存在质量定时权衡。

- 主要短板：活动检测阈值数值与相等边界处理及 λ、引导权重、LoRA 秩与硬件时长等关键复现配置均未披露。

- 主要短板：用户研究每请求仅 3 名标注者且无置信区间与盲测细节，评估限于内部影视数据无公开泛化与统计检验。

- 主要短板：核心代码、模型权重与数据集均未提供下载链接，仅演示页可访问验证为 available，无未来公开承诺。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
