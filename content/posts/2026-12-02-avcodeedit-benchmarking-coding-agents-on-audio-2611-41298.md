---
title: "AVCodeEdit: Benchmarking Coding Agents on Audio-Video Editing"
date: 2026-12-02
draft: false
tags: [音频编辑, 语音编辑, 基准测试, 基准设计]
categories: [论文速递]
description: "AVCodeEdit 把长视频重建与多目标音视频编辑合为可执行代码任务并以客观加清单双层评测度量改对与保住，最强模型整体质量仅 2.99 分而保住率仅 58.60%，且音频与跨模态要求下降最大，代价是更多工具调用与更长耗时并不能换来保真。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41298"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用可执行代码重建并编辑长视频的声音与画面"
paper_digest_original_title: "AVCodeEdit: Benchmarking Coding Agents on Audio-Video Editing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41298v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41298v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41298v1.pdf"
paper_digest_primary_task: "音频编辑"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.speech-editing","label":"语音编辑"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AVCodeEdit 把长视频重建与多目标音视频编辑合为可执行代码任务并以客观加清单双层评测度量改对与保住，最强模型整体质量仅 2.99 分而保住率仅 58.60%，且音频与跨模态要求下降最大，代价是更多工具调用与更长耗时并不能换来保真。"
paper_digest_reader_sections: [{"heading":"代码编辑智能体为何难以同时改对画面与声音并保住其余内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从源视频加指令到成片的任务闭环与 38 种操作分类","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三步数据流水线与双层评测如何构造可验证的编辑清单","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"205 个任务子集上的主结果与音频跨模态短板","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"工具代价复杂度渲染与评审一致性揭示的权衡","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与可复现的选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Fudan University, Shanghai, China"],"name":"Zhenghan Chen"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Zekai Shao"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Leting Cheng"},{"affiliations":["Sun Yat-sen University, Guangzhou, China"],"name":"Xin Lin"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Siming Chen"}]
paper_digest_abstract_sha256: "f4107731bc3ca89de05ea21c7563da1b8017f79cc9238e898add353e83571d7d"
paper_digest_sidecars: {"citation.bib":{"sha256":"96e1291c64cd04a96c9d1407b8847503651f123f48fd0d174973a4a18c8260c0","url":"/audio-research-portal/client/papers/2026-12-02/2611-41298/citation.bib"},"citation.json":{"sha256":"7e46816a3a3a44208c497c8ebf7b93f10b195f906ce9f860c9d2f5a67707261a","url":"/audio-research-portal/client/papers/2026-12-02/2611-41298/citation.json"},"citation.ris":{"sha256":"a083b6b2492fb6587fcbdfecb7a93f048d554469051a5b85fabd42797a4a5f1d","url":"/audio-research-portal/client/papers/2026-12-02/2611-41298/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"48fd2c320e52496c246078b368e2f884003192e72e83e0f98b548ad96d39800a","url":"/audio-research-portal/client/papers/2026-12-02/2611-41298/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "418d9c9fc945b718777c49cf28d96951404b80e38a7dd72b5a7d8cd6d9d9a3b5"
paper_digest_api_reader_plan_sha256: "2a18710cca4bc10f52d609ecdb8989109ba740e8a926afc83962ea9dbc40e0f7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cd19c59544d812efabef7dd800ed45f51ed86c5dc0690e9c2eacf4d961446e0b"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b3d704861893170c6aee22ba7d4f75aa72480318d2fb378b4a6a736732f4137a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a679394e7674e53d521aa9770c0d664d91f5bd586bd659fc8555c85fd82a10ca"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0ebb0d208bcebdbedc3b5558f13b2a895fe1acb8651476d3c82ce12fa27ac0f3"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用可执行代码重建并编辑长视频的声音与画面

> 英文题目：*[AVCodeEdit: Benchmarking Coding Agents on Audio-Video Editing](https://arxiv.org/abs/2611.41298v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 6.3/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 7.4/10


## 👥 作者与机构

- Zhenghan Chen：Fudan University, Shanghai, China
- Zekai Shao：Fudan University, Shanghai, China
- Leting Cheng：Fudan University, Shanghai, China
- Xin Lin：Sun Yat-sen University, Guangzhou, China
- Siming Chen：Fudan University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 代码式音视频编辑要求智能体同时理解源视频的画面与伴音，在时间轴上定位目标，用可执行程序重新生成完整音视频并保留未改内容。现有代码式基准多聚焦无声重建或特定域生成，直接生成式编辑基准多针对短片段，缺乏对较长视频多目标视听重建与协同修改的系统考核。根本困难在于程序化合成须同时处理场景几何、运动连贯、声音合成与视听对齐，任一环节失配都会引发编辑错误或重建失真。

**核心思路与方法架构：** AVCodeEdit 的核心洞察是把重建加编辑统一为可执行程序交付，以禁止源片复用的程序化约束逼出对未改内容的显式保真与对视听对齐的联合建模，直击长视频多目标协同失配的根因。第一步做任务界定与分类，单条输入为一段带原声的源视频加一条含一个或多个兼容目标的自然语言指令，38 种操作覆盖联合音视频、纯视频、非语音音频与语音编辑，基准共含 1026 个任务与 3024 个编辑目标，平均每任务 2.95 个目标，覆盖 11 个类别与 28 个子类且平均时长大于 1 分钟。第二步做程序化合成与执行，智能体在隔离环境中查看源片、编写并执行代码并依据渲染反馈迭代，最终交付可执行程序与完整音视频，其中视觉与非语音音频须程序化生成而语音允许用 TTS（文本转语音）合成，评测时模型权重冻结，仅允许在 90 分钟离线执行内迭代代码。第三步做构建校验与双层评测，人工联合 GPT-6.1 Sol 提炼指令与问题并经 Gemini 3.8 Flash 校验，形成 35048 个二值检查项，其中 9619 条考核指令遵循、25429 条考核保真，客观层用 10 个指标衡量有效输出率与视听质量、对应与同步，主观层用 Gemini 4 Argon 评估指令遵循、保真与 5 维视听质量。

**关键实验与核心代价：** 在 205 个任务固定子集上，GPT-6 Astra 的总体视听质量为 2.99 分，高于 Claude Opus 5.5 的 2.96 分，但低于源视频基线的 4.12 分，原文报告差距为 1.13 分。指令遵循最高为 Gemini 4 Argon 的 86.73%，保真最高为 GPT-6 Astra 的 58.60%，原文报告比基线 99.83% 低 41.23 个百分点，且所有模型总体质量均低于 3.0 分，语音自然度用 UTMOSv2 神经代理指标衡量而无人工 MOS（平均意见分）听测。模态细分显示指令遵循从视觉问答到跨模态问答持续下降，如 GPT-6 Astra 从 89.17% 降至 71.68%，客观高分并不对应主观保真，如 GPT-6 Luna 美学 4.010 分但保真仅 23.01%。代价上 DeepSeek-V4.1-Flash-1017 中位调用 147 次与平均 15.17M 词元仍只得 2.74 分，超时 81 次与缺文件 44 次为主要失败，表明堆叠工具调用不能弥补重建短板。

**适用边界与深读导览：** 结论成立依赖程序化生成与 90 分钟隔离执行环境，未覆盖实时交互编辑、端侧部署与版权素材复用等场景，对长视频复杂依赖的泛化仍待检验。多轮追加编辑主要损伤保真而非已完成编辑，重建本身已具挑战。欲深究分类与复杂度定义可查阅第 3.1 节，构建与标注流程见第 3.2 节，双层指标定义见第 3.4 节，模态、效率与复杂度细分见第 5.1 节至第 5.3 节。

## 🔗 开源与复现资源

- 代码相关资源：<https://avcodeedit.github.io> — 链接可访问（HTTP 200）

- 数据相关资源：<https://avcodeedit.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 代码编辑智能体为何难以同时改对画面与声音并保住其余内容

代码式音视频编辑要求智能体输出可执行程序，由程序重新生成完整成片，而非直接输出像素或波形。这种方式能精确控制较长时间轴上的视觉与声音改动，并支持反复迭代。完成一次编辑需要同时理解画面与声音内容，定位指令涉及的对象、事件与时间区间，实现请求的视觉或声学变化及其连带后果，同时原样重建未要求改动的部分。

基准为每个任务提供一段带原始配乐的源视频，以及一句包含一个或多个兼容编辑目标的自然语言指令。每个目标指明改动对象、变化内容与时间范围。智能体可以在隔离工作区中查看源视频、编写并执行代码、查看渲染结果，最终交付程序与渲染出的完整音视频。按规则，画面与非语音声音须完全用代码生成，不得复用源媒体，语音部分允许使用语音合成以保证可懂度。

已有路线各有缺口。代码生成与重建类基准多关注通用视频生成，或只重建无声画面与特定领域场景，例如教育视频、网页动画或结构化二维视频，未同时考核声音重建与多目标编辑。直接生成式编辑基准多针对不足 1 分钟的短片段，用生成模型直接改写画面，近期虽加入声音与多目标，但不要求输出可执行重建程序，也未系统覆盖较长视频的保真重建。

难点因此落在三处。第一，智能体须在重建几何、外观、运动、声音组织与视听对应关系的同时实现编辑，任何一处重建偏差都会被计为保真损失。第二，音频源复杂度与跨模态关联需要推断画面与声音的隐含对应，而非仅定位可见对象。第三，评测须同时回答是否改对、是否保住以及整体视听质量如何，这要求把有效性、客观质量与细粒度清单判断结合起来，而这正是后文双层框架要解决的问题。

### 从源视频加指令到成片的任务闭环与 38 种操作分类

要理解任务范围，先看操作分类的全貌。下图把 38 种操作按模态分组与编辑视角展开，是后文难度标注与按模态计分的基础。阅读时先从内圈 4 个模态组向外看 14 个视角，再对照外圈具体操作，重点看联合音视频与纯视频的边界。

[![原论文 Figure 2：Editing taxonomy with 38 operations across joint audio-video, video-only, non-speech audio, and…](https://arxiv.org/html/2611.41298v1/editing-taxonomy.svg)](https://arxiv.org/html/2611.41298v1/editing-taxonomy.svg)

*论文图 2：38 种编辑操作的环形分类，内圈 4 组向外展开为 14 个视角与具体操作（原论文 Figure 2）。*

该环形分类内圈为 4 个模态组，中圈为 14 个编辑视角，外圈为 38 个具体操作。联合音视频组含 12 个操作，要求单目标内同时改变画面与声音。纯视频组含 16 个操作，非语音音频组与语音组各含 5 个操作。分类还区分主体增删改、场景与特效、运动参数、事件时序、播放速度与倒放，以及文本、声音内容、声学变化与说话人表达等，单条指令可组合兼容的多个目标。

与最近的代码生成或无声重建基线相比，实质增量在于把重建与编辑合为一个可执行任务。保留的是用 Blender、Manim、Three.js、Remotion、FFmpeg 等工具以代码生成画面的做法，替换的是只生成或只重建的单一目标，新增的是对配乐与语音的程序化重建、联合音视频目标，以及跨越不同视频长度与复杂度、区分局部与全局改动的 38 种操作。信号规格方面，原文未披露统一采样率、帧率或码率，只明确要求输出为可解码的完整音视频且包含声音。

复杂度标注分开处理重建与编辑。每个源视频沿 5 个重建维度各分 3 级评估，分别考察场景几何与构图、运动与镜头、对象事件状态依赖、声音合成与组织，以及事件声音关联与时序协同。编辑难度沿 3 个属性刻画，对象定位分 2 级，音频源复杂度分 3 级，跨模态关联分 2 级，用于区分指令是否直说视听关系，还是需要智能体自行推断。平均每个任务含 2.95 个目标，为多目标耦合提供了统计基础。

端到端数据流按任务闭环进行。智能体先检查源视频与指令，在对应工具链中编写生成画面的代码并合成声音，其中语音可用 Piper TTS 等合成，其余声音须程序化产生。代码执行渲染出带声音的视频后，智能体可回看渲染结果并修改代码，多次迭代直至 90 分钟时限或自行停止。最终产物是两部分，一份可执行程序与一份完整渲染成片，评测对两者都检查有效性与内容规则，禁止复用源媒体。

### 三步数据流水线与双层评测如何构造可验证的编辑清单

数据构造分为收集筛选、精选标注与指令清单三步，下图按箭头给出每步的输入规模、过滤条件与人工核验位置。阅读时先对照每步左右两侧的数字变化，从 426,079 到 2,205 再到 1,380 与 1,026，再看质量检查与清单校验的分支条件，重点理解人工在去重、精选与清单修订中的位置。

[![原论文 Figure 3：Overview of the AVCodeEdit data construction pipeline.](https://arxiv.org/html/2611.41298v1/dataset-construction.png)](https://arxiv.org/html/2611.41298v1/dataset-construction.png)

*论文图 3：三步数据流水线从 426,079 条记录筛选到 1,026 个任务并生成校验清单（原论文 Figure 3）。*

第一步从论文来源、数据集与视频平台汇总 426,079 条记录，经标题描述筛选、可解码非静音检查与网址编号哈希去重得到 2,205 个视频，再按视觉、运动、音频与完整性 4 个五分维度打分，取总分高于 18 分的 1,380 个候选。第二步对相似度不低于 0.8 的视频对人工复核，并完整试看带原声的片段，最终保留 1,026 个视频并标注主体、运动、声音、事件与 5 维重建复杂度。第三步为每个视频生成 2 至 3 个候选指令，人工选定最合适的一条并标注三维编辑复杂度，再生成二值问答清单，经来源验证要求保真项成立而编辑项不成立，不一致处由人工修订。

#### 数据规模与多样性如何支撑长视频编辑

最终数据集包含 1,026 个编辑任务与 3,024 个编辑目标，其中联合音视频 946 个，纯视频 1,256 个，非语音音频 115 个，语音 707 个。配套 35,048 个二值清单项，其中 9,619 个考核是否改对，25,429 个考核是否保住。任务覆盖 11 个视频大类与 28 个子类型，源视频在风格、主体、声音、运动、事件与时长上保持多样，时长平均超过 1 分钟，区别于以往不足 1 分钟的短片段编辑基准。

#### 双层指标如何同时度量改对保住与整体质量

客观评测共 10 项。有效输出率度量可解码且符合规格与内容工具规则的任务占比，无效输出在所有内容分数上记零，全静音输出在音频与跨模态质量上记零。视频质量用 DOVER++ 技术分支度量技术质量，用美学预测器度量视觉美感，用基于 AMT 插帧误差的指标度量运动平滑，用 DINOv3 相邻帧特征相似度量外观稳定并跳过 PySceneDetect 检出的切镜。音频质量用 Audiobox 美学度量制作质量与内容实用性，用 UTMOSv2 在应含语音的任务上度量语音自然度，未检出预期语音时记零。跨模态用 ImageBind 分段相似加权度量语义对应，用 SyncReward 第二阶段在重叠时间窗上度量视听同步。

主观评测共 7 项，由 Gemini 4 Argon 担任评审者。指令遵循与保真保持分别按各自清单中满足项的百分比计分，再按任务平均，并区分视觉问答、音频问答与视听问答 3 种证据类型，只在有对应题目的任务上平均。整体视听质量为 5 个 1 分至 5 分评分的等权平均，分别考察视觉呈现、结构完整、动态质量、音频质量与视听时序。原文未采用人工听测的平均意见分或成对比较，客观侧的语音与美学分数均为神经代理指标，这一点在解读最强证据时须与人工判断区分。

### 205 个任务子集上的主结果与音频跨模态短板

#### 评测子集与公平性口径

评测固定抽取 205 个任务作为子集，与剩余任务在 5 个重建复杂度、对象定位、音频源复杂度与编辑类别上经皮尔逊卡方检验无显著差异，指令长度经韦尔奇 t 检验也无显著差异，联合 Holm 校正后九项检验的效应量均很小。所有智能体使用各自默认推理设置，在隔离工作区与相同算力约束下运行，可调用 Blender、Manim、Three.js、Remotion、FFmpeg 与 Piper TTS 等预装工具，每轮允许 90 分钟代码生成与不限次工具调用。同一批源视频按相同指标作为参照基线，主表未报告标准差或置信区间，未包含人工平均意见分或成对比较听测，主观侧依赖模型评审者，客观侧依赖神经代理指标。

#### 总体质量与客观主观背离

下表为原文 Table 2 的精简子集，仅保留基线与高、中、低代表性配置的总体完成度，列为有效输出率、改对率、保住率与整体视听质量。原文完整 Table 2（本精简表未列出）的其余模型行与客观分项列未在此展示，阅读时先对照基线再看高中低三档的落差。

| Model | Validity VOR↑ (0–1) | Task Completion IF↑ (%) | Task Completion FP↑ (%) | Audiovisual Quality Overall↑ |
| --- | --- | --- | --- | --- |
| Baseline | – | 0.05 | 99.83 | 4.12 |
| GPT-6 Astra | 1.000 | 83.22 | 58.60 | 2.99 |
| Claude Opus 5.5 | 1.000 | 83.20 | 57.43 | 2.96 |
| Gemini 4 Argon | 0.961 | 86.73 | 57.00 | 2.67 |
| DeepSeek-V4.1-Flash | 0.990 | 73.73 | 42.13 | 2.74 |
| GLM-5.3-Flash | 0.576 | 38.48 | 20.93 | 1.43 |

精简表显示，GPT-6 Astra 以 2.99 分居整体视听质量首位，Claude Opus 5.5 以 2.96 分紧随，DeepSeek-V4.1-Flash 以 2.74 分居开放权重首位，GLM-5.3-Flash 仅 1.43 分。改对率最高为 Gemini 4 Argon 的 86.73%，保住率最高为 GPT-6 Astra 的 58.60%，所有模型整体质量均低于 3.0 分。与源视频基线的 99.83% 保住率和 4.12 分整体质量相比，最高保住率低 41.23 个百分点，最高整体质量低 1.13 分，说明同时改对与保住仍有较大缺口。

下表为原文 Table 2 的另一精简子集，聚焦客观视频、音频与跨模态分项，保留基线与呈现主客观背离的代表模型。原文完整 Table 2（本精简表未列出）的其余行列未在此展示，阅读时重点比较客观领先者与主观保住率是否同向。

| Model | Video Quality TQ↑ | Video Quality VA↑ | Audio Quality PQ↑ | Audio Quality CU↑ | AV Quality AVC↑ | AV Quality AVS↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline | 0.115 | 3.813 | 7.189 | 6.726 | 0.213 | 0.662 |
| GPT-6 Astra | 0.125 | 3.997 | 7.258 | 6.904 | 0.176 | 0.585 |
| Claude Opus 5.5 | 0.115 | 3.865 | 7.340 | 7.040 | 0.167 | 0.552 |
| GPT-6 Luna | 0.115 | 4.010 | 6.751 | 6.403 | 0.161 | 0.474 |
| DeepSeek-V4.1-Flash | 0.119 | 3.926 | 7.044 | 6.778 | 0.162 | 0.527 |

客观分项与主观判断并不一致。GPT-6 Luna 在视觉美感、运动平滑与外观稳定上分别达 4.010、0.994 与 0.975，均居展示行前列，但其保住率仅 23.01%，整体质量仅 2.34 分。Claude Opus 5.5 在制作质量 7.340 与内容实用性 7.040 上领先，而语义对应与视听同步的最高分仍低于基线的 0.213 与 0.662，基线之外的最好对应 0.181 与同步 0.585 分别来自 Gemini 4 Argon 与 GPT-6 Astra，表明客观清晰不等于改对保住。

#### 按证据模态拆分后谁更难

下表为原文 Table 3 的精简子集，按视觉问答、音频问答与视听问答拆分改对率与保住率，保留高中低代表模型。原文完整 Table 3（本精简表未列出）的其余模型行未在此展示，阅读时沿视觉到音频再到视听的方向观察下降幅度。

| Model | VQA IF↑ | VQA FP↑ | AQA IF↑ | AQA FP↑ | AVQA IF↑ | AVQA FP↑ |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra | 89.17 | 64.55 | 79.76 | 53.56 | 71.68 | 42.01 |
| Claude Opus 5.5 | 86.31 | 61.59 | 82.87 | 55.59 | 76.07 | 42.70 |
| Gemini 4 Argon | 91.36 | 59.01 | 84.59 | 55.78 | 79.89 | 39.59 |
| DeepSeek-V4.1-Flash | 80.38 | 45.24 | 69.33 | 42.65 | 61.48 | 24.61 |
| GLM-5.3-Flash | 40.21 | 21.13 | 39.94 | 24.24 | 30.15 | 11.66 |

所有展示模型均呈现从视觉到音频再到视听的改对率下降，且视听问答的保住率最低。以 GPT-6 Astra 为例，改对率从 89.17% 降至 79.76% 再降至 71.68%，保住率从 64.55% 降至 42.01%。分项最优分散在不同模型，Gemini 4 Argon 在视觉与视听改对率上领先，Claude Sonnet 5.5 在音频改对率上达 84.63%，保住率则分属三家，说明音频与跨模态要求普遍更难，且不同模型各有偏向，未见某一模型在原文完整 Table 3（本精简表未列出）的全部列上包揽最优。

### 工具代价复杂度渲染与评审一致性揭示的权衡

#### 更多调用与更长耗时为何不换来更高质量

为理解效率代价，先看各模型的中位工具调用、中位耗时与平均报告词元消耗。下图左侧为调用次数，中间为分钟数并带四分位距，右侧按输入、缓存读、缓存写与输出拆分每任务 1000000 词元。阅读时先对比调用与耗时的排序是否与质量排序一致，再看缓存占比与输出规模的关系。

[![原论文 Figure 5：Median tool calls and runtime with interquartile ranges, and mean reported token usage per task.](https://arxiv.org/html/2611.41298v1/tool-use-and-runtime.svg)](https://arxiv.org/html/2611.41298v1/tool-use-and-runtime.svg)

*论文图 5：中位工具调用、中位耗时与每任务平均词元消耗的效率对照（原论文 Figure 5）。*

像素显示，DeepSeek-V4.1-Flash 中位调用 147 次、平均 15.17M 词元，约为 GPT-6 Astra 的 56 次与 7.29M 的 2 倍以上，但整体质量 2.74 分低于后者的 2.99 分。GLM-5.3-Flash 中位 129 次调用与 90.0 分钟耗时最长，但整体质量仅 1.43 分。Claude Opus 5.5 以更短平均耗时与更低估计成本接近 Astra 的质量，DeepSeek 在更低估计成本下超过 GPT-6.1 Terra，而缓存读在 DeepSeek 与 MiMo 的词元中占比较大，说明堆调用与堆上下文并不能直接换来改对与保住。

复杂度差距集中在保真而非表面质量。5 个重建维度上，保住率的归一化差距为 38.1% 至 44.6% 的量级，其中音频重建复杂度的保住差距达 44.6%，而音频质量差距仅 10.8%。编辑侧音频源复杂度的影响大于对象定位，保住差距为 48.1% 对 22.7%，整体质量差距为 15.6% 对 8.1%。动态维度甚至出现视觉呈现的负向小幅变化，说明单纯提升画面清晰度不能弥合高复杂度下的保真损失。

#### 渲染集中与失败分布如何解释保真差距

渲染框架与失败原因进一步区分了质量来源。下图左为各模型有效输出中主要渲染器的占比，右为每 205 个任务中的无效输出数与原因。阅读时先看高质量与低质量模型的渲染多样性差异，再对照超时与缺失文件的分布，判断能跑通与能保住的区别。

[![原论文 Figure 8：Primary renderer among valid outputs (a) and invalid runs by cause out of 205 tasks per model (b).](https://arxiv.org/html/2611.41298v1/renderers-and-failures.svg)](https://arxiv.org/html/2611.41298v1/renderers-and-failures.svg)

*论文图 8：有效输出的主要渲染器占比与每 205 个任务的无效原因分布（原论文 Figure 8）。*

像素显示，GPT-6 Astra 与 Claude Opus 5.5 的渲染器较为分散，覆盖光栅 2 维、Blender 与网页三维等，而 GPT-6 Luna 的 95.6% 与 Claude Haiku 5.5 的 86.8% 有效输出集中于光栅 2 维。无效输出中超时 81 次、缺失必需文件 44 次、代码运行错误 21 次、接口响应失败 11 次，另有 2 次违规复用源媒体。按模型看，GLM-5.3-Flash 无效达 87/205，Haiku 31/205，MiMo 15/205，而 Astra、Opus 与 Luna 均为零失败，但 Astra 保住 58.60% 而 Luna 仅 23.01%，证明能跑通不等于能保住。

多轮与纯重建对照剥离了编辑本身的代价。在 50 个三目标任务上逐轮加入目标时，已通过的编辑检查保持率维持在 92% 以上，而初始满足的保真检查到第三轮降至 87.93% 至 92.21%，多轮整体质量略高于一次性三目标编辑，说明累积编辑更伤保真而非已完成编辑。去掉编辑只做重建时，保真与整体质量本已不高，弱模型尤甚，加入编辑后保住率进一步下降，较强模型虽保住下降更多，但整体视听质量反而略有提升。

#### 评审者分数在多大程度上可信

下表为原文 Table 4 的完整呈现，汇总评审者与人工在成对偏好、模型排序、重复稳定性与跨评审者一致性上的 4 组系数。列为成对一致率、排序相关、组内相关与跨评审者系数，阅读时先看人机一致，再看重复运行与跨模型评审的稳定性。

| Metric | Pair | Model | Stability | Cross-Judge |
| --- | --- | --- | --- | --- |
| Instruction Following | 0.976 | 0.917 | 0.959 | 0.862 |
| Fidelity Preservation | 0.960 | 0.933 | 0.992 | 0.921 |
| Overall Audiovisual Quality | 0.980 | 0.850 | 0.976 | 0.871 |

三项待评内容的人机成对一致率分别为 0.976、0.960 与 0.980，模型排序的斯皮尔曼相关为 0.917、0.933 与 0.850，三次运行均值的组内相关为 0.959、0.992 与 0.976，视频级跨评审者系数为 0.862、0.921 与 0.871。人工侧 3 位评审者盲评 205 对视频，肯德尔协同系数在三项上达 0.937、0.800 与 0.826，另 2 位评审者与主评审者的两两排序相关在保真上高达 0.950 至 0.983，表明排序结论较为稳健，但仍不能替代缺失的人工平均意见分听测。

### 结论成立的前提代价与可复现的选型建议

结论成立依赖 4 个前提。其一，任务限定为代码重建加多目标编辑，画面与非语音声音须程序化生成，语音可用合成，禁止复用源媒体，违规单独计数。其二，视频平均超过 1 分钟，覆盖 11 类 28 子类与 38 种操作，205 个子集经统计检验与剩余任务无显著差异。其三，双层评测中客观侧为神经代理指标，主观侧为模型评审者打分，未包含人工听测，基线 99.83% 保住率中的误差经人工抽查确认为评审者误判。其四，主表未报告方差与置信区间，单次分数的稳定性需结合三次运行的组内相关来理解。

未验证的部署条件包括流式分块与实时交互、低延迟前瞻与缓存复用、超长视频与多轮用户修正，以及商业工具链中的字体、版权音乐与真实录音约束。原文仅报告中位耗时、平均词元与估计成本，未披露采样率、帧步长、码率、实时系数与显存占用，推理侧的延迟与吞吐需在自有环境中重测。跨模态同步的客观指标基于重叠窗平均，其与人耳感知的对应关系仍需听测校准。

复现核对需区分三件事。代码与数据集已在作者页面公开，本次收到的作者代码资源与数据集资源均显示可用，可获取任务标注与清单。模型权重方面，13 组配置分属 8 个智能体工具链，包含专有与开放权重模型，需各自的接口或本地权重与默认推理设置，并预装 Blender、Manim、Three.js、Remotion、FFmpeg 与 Piper TTS。系统不能开箱即运行，需在隔离工作区中复现 90 分钟不限次调用的执行流程，并用 Gemini 4 Argon 的三次运行复现主观分数。

工程选型上，若追求最高整体质量与保住率，可优先考虑 GPT-6 Astra 与 Claude Opus 5.5 一档，其中后者在音频制作与内容实用性上更强且耗时成本更低。若考虑开放权重与成本，可考虑 DeepSeek-V4.1-Flash，其整体质量领先同组但保真仍低约 16 个百分点。应避免只看客观清晰度选型，高度集中于单一光栅渲染与频繁超时缺失文件的流程往往伴随低保真。可到作者页面对照示例成片与基线，重点听辨声音缺失、语音自然度与视听错位，再决定是否引入。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率、帧率、步长、码率与声道数，仅明确要求输出为可解码的完整带声视频，全静音在音频与跨模态上记零，语音允许合成而非语音须程序化生成
- **训练与评测数据**：无模型训练阶段，纯评测基准，源记录 426,079 条经筛选得 2,205 个视频，再得 1,380 个候选，最终 1,026 个任务含 3,024 个目标与 35,048 个清单项，固定评测子集 205 个任务并设源视频基线对照
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，评测在隔离工作区与相同算力约束下运行，预装 Blender、Manim、Three.js、Remotion、FFmpeg 与 Piper TTS，每任务允许 90 分钟与不限次工具调用
- **核心超参数与配置**：无训练优化器与学习率设置，各智能体使用各自默认推理设置，评审者 Gemini 4 Argon 对全部输出独立运行三次取均值，另用 Gemini 3.8 Flash 与 MiMo-V2.6-Pro 做跨评审者对照
- **推理速度与部署开销**：中位耗时 8.8 分钟至 90.0 分钟，平均报告词元 1.16M 至 15.17M 每任务，估计成本随模型而异，原文未披露实时系数、吞吐与显存占用
- **开源产物与协议状态**：代码与数据集已在作者页面公开，本次收到的作者代码资源与数据集资源均显示可用，可获取任务标注与清单，13 组模型配置需各自接口或权重与工具链配合运行
- **附录与补充材料要点**：原文未设独立附录编号，关键补充包括伦理审查批准的三人盲评、影响声明、数据仅发布链接与标注且源视频归原站，以及模型辅助构建与评审的披露

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.41298v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：1026任务3024目标与35048二值检查项覆盖38种操作、11类28子类且平均时长大于1分钟，分类与规模完整可核对。

- 核心优势：205任务固定子集经卡方与Welch检验确认无显著差异，评测13种配置并细分模态复杂度与失败，人机一致率达0.96以上。

- 核心优势：代码与数据集均在官网验证HTTP200可达并明确释放，为代码式音视频编辑提供可复用公开基准产物。

- 主要短板：语音自然度仅用UTMOSv2神经代理指标而无人工MOS听测协议与听众数置信区间，人类仅做205对偏好校验。

- 主要短板：Gemini 4 Argon既参评又主评存在同源偏向风险，且基线保真99.83%非100%显示检查项存在法官噪声。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
