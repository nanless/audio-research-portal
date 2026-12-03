---
title: "V2SA-Bench: A Source-Aware Benchmark for Video-to-Spatial Audio Generation"
date: 2026-12-02
draft: false
tags: [空间音频生成, 基准测试, 数据集, 基准设计, 主观评测]
categories: [论文速递]
description: "针对视频生成空间音频评测仍以单声道与全局场景为主的问题，V2SA-Bench 以 1,274 个人工核验视频与 5 个维度 12 个无参考声源感知指标评估 13 个基线，发现空间对齐是最大瓶颈且中心偏置与多声源退化显著，代价是指标精度受限于分离与定位等评估器能力。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40630"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视频到空间音频为何需要逐声源评测"
paper_digest_original_title: "V2SA-Bench: A Source-Aware Benchmark for Video-to-Spatial Audio Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40630v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40630v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40630v1.pdf"
paper_digest_primary_task: "空间音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.spatial-audio-generation","label":"空间音频生成"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对视频生成空间音频评测仍以单声道与全局场景为主的问题，V2SA-Bench 以 1,274 个人工核验视频与 5 个维度 12 个无参考声源感知指标评估 13 个基线，发现空间对齐是最大瓶颈且中心偏置与多声源退化显著，代价是指标精度受限于分离与定位等评估器能力。"
paper_digest_reader_sections: [{"heading":"从整体场景打分到逐声源核验：视频空间音频评测为何需要重建","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"V2SA-Bench 全景：数据规模、五维十二指标与无参考评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语义与时间对齐如何先验存在再判同步","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"空间与声学一致性如何从双耳线索映射到画面位置","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"十三基线对比揭示空间对齐是最大瓶颈","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"评估器可靠性、中心偏置与多声源退化的诊断证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、可复现性与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Dallas"],"name":"Saksham Singh Kushwaha"},{"affiliations":["Sony Group Corporation"],"name":"Kazuki Shimada"},{"affiliations":["Sony Group Corporation"],"name":"Koichi Saito"},{"affiliations":["Sony Group Corporation"],"name":"Takashi Shibuya"},{"affiliations":["The University of Texas at Dallas"],"name":"Yapeng Tian"},{"affiliations":["Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "36916cd89dd44e2a5e1ab64b2d600118d79d9fb519247ea2884e0e5e23923c09"
paper_digest_sidecars: {"citation.bib":{"sha256":"9ed9dbcfb57117e90b5437a884cba3efaa3c74ef468ed865278425b33aa2a393","url":"/audio-research-portal/client/papers/2026-12-02/2611-40630/citation.bib"},"citation.json":{"sha256":"a419810781cbc73bb002a73f953d32e74f4c3741b1c5170758c657285b77ffc7","url":"/audio-research-portal/client/papers/2026-12-02/2611-40630/citation.json"},"citation.ris":{"sha256":"4bd16d36fe3b7d4d14b105507f5ac0fbb59058118e2383b7aa289484f2115353","url":"/audio-research-portal/client/papers/2026-12-02/2611-40630/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"15de1d7edb0a68f709a1c8628be91d1d9b2dfed6a41d6a689cba05e3ed05ebc1","url":"/audio-research-portal/client/papers/2026-12-02/2611-40630/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3447874c744f94159f5091f7386987b508260ec7f3412343e427f4dca4909c26"
paper_digest_api_reader_plan_sha256: "6d5ae6f9fa54f880814721590fd82df79bffc351a0ad0539d2892e7bb1035c25"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2f57dac056958cfc6d16771d54a1112541b5ef9c5b2f4734a3f7d9e459d98495"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "bb21736a3fd918fc0b0e5e11f03699aaeb79b221862e31618af618913f419cc4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "65e3d66560a7d1f337790e6a345c6972913fbdd70cbe80f4289cb50ca8f832de"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "06096cd1b6eb44d41d7733d2cb72c1624f1d9fc96d6ced527b2e0388a28cebc0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 视频到空间音频为何需要逐声源评测

> 英文题目：*[V2SA-Bench: A Source-Aware Benchmark for Video-to-Spatial Audio Generation](https://arxiv.org/abs/2611.40630v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.3/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 6.4/10 | 开源 3.0/10 | 可复现 7.0/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Saksham Singh Kushwaha：The University of Texas at Dallas
- Kazuki Shimada：Sony Group Corporation
- Koichi Saito：Sony Group Corporation
- Takashi Shibuya：Sony Group Corporation
- Yapeng Tian：The University of Texas at Dallas
- Yuki Mitsufuji：Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 视频到空间音频生成要求从输入视频推断应有何种声音以及声音在空间中的位置，输出为双通道立体声、双耳音频或一阶 Ambisonics。现有评测以单声道为中心，在全局场景层面计算 Fréchet Audio Distance（FAD，越低越好）或 KL 散度等分布相似度，无法检验多通道结构，不能判断单个声源是否存在、是否同步、是否位于左侧、中央或右侧，也无法诊断中心偏置与多源混淆。人类与 Dolby Atmos 等基于对象的音频都将场景感知为多个独立声源的混合，风扇在上方旋转而脚步声来自下方，全局指标会掩盖这种源级错位。

**核心思路与方法架构：** 与最接近的全局单声道基准相比，增量是转向源感知、参考无关、可解释的音视频对齐评测，并以语义门控防止对缺失或错误声源给出误导高分。论文沿单条样本组织流程：以包含狗与汽车的透视视频为例，先用人工核验的声源标签与 SAM3 分割掩膜确定目标，再用 PE-AV 计算生成音频与 162 类词汇的相似度并取前 5 名验证存在，只有通过才继续评估时间、空间或声学。时间分支用 SAM-Audio 分离目标并用 Synchformer 估计偏移，以 0.7 s 为阈值判定同步；空间分支对立体声用左右能量差、对双耳用耳间级差与相位差匹配头相关脉冲响应模板估计方位角，再投影到视频横坐标并按 0.45 与 0.55 划分为左、中、右，深度分支用 Depth Pro 估计深度并检验与均方根响度的反相关，混响分支仅针对语音用 BERP 估计 RT60 并映射为干燥或高混响，感知质量分支用 AudioBox Aesthetics 的 Production Quality（PQ，越高越好）打分。数据集经过候选裁剪、维度过滤、标注与多样性核验，得到 767 个透视视频与 507 个 360° 视频共 1274 个视频，评测时所有生成模型仅用视频推理且文本输入置空，评测器本身冻结使用。

**关键实验与核心代价：** 在透视视频设置下，级联基线 MMAudio + Mono2Binaural（M2B）在 12 个细粒度指标中的 8 个高于全部可比端到端与多通道模型，其单源语义为 98.1，低于真值 GT 的 99.0，差距很小，但静态单源空间为 26.4，低于 GT 的 77.2，多源空间为 15.1，低于 GT 的 68.6，表明空间对齐是最大瓶颈。多源空间最优为 AudioX 的 16.28，仍远低于 GT，MMAudio + M2B 为 15.12。AudioX 的 PQ 为 6.5，高于 MMAudio + M2B 的 6.1，但其静态空间仅为 16.1，低于后者的 26.4，说明感知质量更高不意味着音视频对齐更好。从单源到多源，MMAudio + M2B 的语义从 98.1 变为 70.0，时间从 66.2 与 75.0 变为 42.0，空间从 26.4 与 25.3 变为 15.1，全部下降。定位误差在中央最小并向两侧增大，呈现中心偏置，人类双盲成对比较在多数维度与自动指标的相关高于 0.9，但 GT 在多源语义与瞬态同步等维度也未达到 100。主要代价是多源分离与定位误差叠加，以及评测精度受限于底层模型。

**适用边界与深读导览：** 结论成立前提是视频中声源清晰可见且预期声音明确，依赖 PE-AV、SAM-Audio、同步、定位与混响估计器的可靠性，不适用于声源不可见、高度模糊或文本条件生成，也未充分覆盖语音与音乐的声学多样性与部署时的实时性。项目页提供了示例页面，可对照试听现象与基线差异。深究语义前 5 名与同步容限选择可查阅附录阈值鲁棒性分析，深究空间与深度公式与评估器对比可查阅方法与可靠性实验章节，深究主表与人类研究可查阅实验结果与附加分析章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://sakshamsingh1.github.io/v2sa-bench_webpage/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从整体场景打分到逐声源核验：视频空间音频评测为何需要重建

沉浸式体验依赖空间音频传递方向、距离与房间混响等线索，虚拟现实、增强现实、远程会议与影片配音都期待由画面直接生成对应声音。单声道只能表达发声内容，无法表达声源在空间中的位置与运动。近年由文本或视频生成音频取得进展，出现了直接由视频合成双耳、立体声与 FOA 信号的端到端模型，以及先生成单声道再做空间化的多阶段串联方案，但评测方法仍明显滞后。

#### 单声道与全局视角的三处局限

已有评测存在三方面瓶颈。第一是以单声道为中心，仅检验生成了何种声音，无法检验多通道结构与定位是否正确，也难以暴露偏向中间的系统误差。第二是在全局场景层面打分，把混合声当作整体比较，即使钢琴与吉他各自错位也可能被平均掩盖。第三是依赖分布距离或需要参考音频的指标，如 Fréchet Audio Distance（FAD）与 KL 散度，只能给出整体相似度，难以指出哪一个声源在语义、时间或空间上出错。

下表精简对比了已有条件音频生成基准的输入输出、规模与评测能力，输入涵盖透视视频与文本，输出多为单声道，规模从 185 到 5,000 不等。可见多数基准仍聚焦单声道与全局场景，缺乏声源感知、空间定位与声学检验，仅有个别支持 360° 到 FOA 的空间指标。

| Benchmark | Output Modality | Bench Size | # Eval Dimensions | Source Aware | Spatial Metrics | Audio-visual Alignment |
| --- | --- | --- | --- | --- | --- | --- |
| FlatSounds | A (Mono) | 185 | 9 | ✗ | ✗ | ✓ |
| VidAudio-Bench | A (Mono) | 1,634 | 13 | ✗ | ✗ | ✓ |
| Sphere360-Bench | A (FOA) | 3,000 | 5 | ✗ | ✓ | ✗ |
| V2SA-Bench (Ours) | A (Stereo/Binaural/FOA) | 1,274 | 12 | ✓ | ✓ | ✓ |

精简子集显示，FlatSounds 规模为 185，VidAudio-Bench 为 1,634，Sphere360-Bench 为 3,000，而 V2SA-Bench 为 1,274 且覆盖透视与 360° 视频到立体声、双耳与 FOA 的 12 个维度，全部指标无需参考音频。原文完整 Table 1（本精简表未列出）还列出其余单声道基准，同样缺乏空间与声源能力，结论与精简子集一致。

#### 以犬吠与吉他为例看全局与逐声源之别

为理解全局指标为何失效，可看一个具体例子。同一视听场景中左侧犬吠与右侧吉他同时发声，若生成音频混合正确但左右颠倒，全局能量分布仍可能得分不低，而逐声源核验会分别检查每个声源是否存在及其位置是否匹配，这种差异正是重建评测的动机。

[![原论文 Figure 1：Global metrics overlook source-level mismatches, while our V2SA metrics explicitly evaluate the…](https://arxiv.org/html/2611.40630v1/teaser.png)](https://arxiv.org/html/2611.40630v1/teaser.png)

*论文图 1：全局混合打分与逐声源分离核验的对比示意，左侧整体波形易掩盖错位，右侧分路检验每个声源（原论文 Figure 1）。*

左图把混合波形整体打分，得到一个灰色进度条并标记为错误，右图则把蓝色犬吠与红色吉他分离为两路波形，各自给出对齐进度并标记为正确。该对比说明，V2SA-Bench 的核心思想是先确认每个可见声源是否被生成，再检验其时间、位置、深度与混响是否与画面一致，而非只看混合声的整体相似度。

### V2SA-Bench 全景：数据规模、五维十二指标与无参考评测流程

V2SA-Bench 包含 1,274 个经人工核验的视频，其中 767 个为透视视频，507 个为 360° 视频，每个片段均确认含有清晰可见且可预期的活跃声源，并标注了对应掩膜。评测覆盖语义、时间、空间、声学与感知质量 5 个维度，共 12 个细粒度指标，其中多数在单个声源层面计算，另有声景与整体质量指标补充全局视角。所有对齐指标均无需参考音频，直接由视频及其标注推导期望声音。

#### 数据来源与四步筛选流程

数据流程分为四步。先从 UnAV-1001、AVSync48、YouTube-Stereo、FAIR-Play、MUSIC-Duet、AVSBench、TAU、UrbanSAS、VGGSound、AVSpeech、Sphere360 与 YT-Ambigen 等来源抽取候选片段，其中单声源空间片段多由 360° 视频裁剪透视图并解码 FOA 得到立体声与双耳信号。随后按维度筛选，要求声源在视觉上明确且无歧义，多声源还要求互不重叠，并用模型初筛加人工复核。接着统一 162 类声源词表并标注活跃声源，对可分割类别用 SAM3 生成掩膜，其余用边界框表示。最后核验标签与音画一致性并保持类别多样，同时排除基线训练集中的片段。

5 个维度的检验逻辑高度统一，可用一组实例一次看清。每个声源感知指标都先验证声源是否存在，仅在通过后才检验其同步、位置、深度或混响，感知质量则由纯音频模型独立打分，这种先存在后对齐的结构贯穿全部空间与时间指标。

![原论文 Figure 2：Examples and evaluation procedures for each dimension: semantic, temporal, spatial, acoustic, and…](/audio-research-portal/images/papers/2611.40630/figure-2-8070d534b51ecbac.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：五维十二指标的实例与检验流程，每项先确认声源存在再检验时间位置深度或混响（原论文 Figure 2）。*

该图左侧自上而下展示语义与时间检验，右侧展示空间、深度、声学与质量检验。语义栏用网球单声源的词汇检索、SAM-Audio 分离后的小号加男声多声源核验，以及公共汽车与公园的声景分类为例。时间栏以电弧焊持续声、枪声瞬态声与吉他加小提琴多声源为例，均先确认声源存在再用同步模型比较掩膜后视频与分离音频。空间栏以西塔琴静态位置、海浪移动轨迹与大提琴加吉他相对左右为例，深度栏以汽车靠近变响为例，声学栏以干声与高混响语音的 RT60 分类为例，底部则以频谱与波形对比展示高低感知质量的纯音频打分。

#### 五维十二指标的统一检验逻辑

具体到 12 个指标，语义含单声源事件、多声源事件与声景三项，时间含持续、瞬态与多声源三项，空间含单声源静态、单声源移动、多声源相对排序与深度响度一致性四项，声学含语音混响一致性一项，感知质量含 AudioBox 美学产量分一项。除声景与感知质量外，其余均采用先语义门控再检验对齐的计数结构，通过片段比例或视频内平均体现得分。

### 语义与时间对齐如何先验存在再判同步

语义单声源检验把生成音频与 162 类声源文本比较，用 PE-AV 计算相似度并取前 5 名，若目标类或其等价类出现即判命中。提示词经 ESC-50 对比优选为 I hear 类别句式，在该集合上达到 93.75% 的首位准确率，高于其余 5 种模板。30 个片段的 held-out 验证显示前 5 名可达 100.0% 召回，而前 1 名仅 83.3%，因此取 5 兼顾声学歧义与开放词汇扩展能力。最终语义得分为命中片段占比，越高表示画面中可见声源在音频中越完整。

\[c_{i}=\begin{cases}1,&\mathcal{T}_{K}(a_{i})\cap\mathcal{G}(y_{i})\neq\emptyset,\\ 0,&\text{otherwise}.\end{cases}\]

该式定义了单片段命中变量。若生成音频的前 5 预测集合与目标类及其等价类交集非空，取值为 1，否则为 0。极端情形下，若模型完全未生成目标声音或词汇覆盖缺失，交集恒为空而得 0 分，若生成清晰且 PE-AV 排序稳定则稳定得 1 分。该二值结果直接作为门控信号，只有取值为 1 的片段才进入时间同步、空间定位与深度检验，避免对错误声源的位置或时间给出虚高分数。

\[S_{\mathrm{sem}}=\frac{1}{N}\sum_{i=1}^{N}c_{i}.\]

该式把所有片段的命中变量平均，得到语义对齐率。直觉上它是在回答，在全部测试视频中有多大比例的可见声源被听见。当 N 较大且类别均衡时，该均值对偶发排序抖动不敏感。极端取值为 0 表示全部漏检，为 1 表示全部命中。该分数既是语义维度的最终成绩，也是其余声源感知指标的语义门，只有语义通过的片段才会计入后续对齐统计。

#### 单声源命中与跨片段平均

下表为语义单声源评估器对照的精简结果，用于说明为何选择 PE-AV 作为存在性门控。该对照在受控数据上比较了开放词汇相似度与闭集分类思路，数值含义为准确率，越高越好。

| Model | Acc.(%) |
| --- | --- |
| PE-AV1(ours) | 99.1 |
| CLAP | 86.1 |
| IB3 | 93.5 |

精简表显示，PE-AV 达到 99.1%，高于 IB 的 93.5% 与 CLAP 的 86.1%，在当前对照范围内居首。该结果支持用 PE-AV 前 5 检索作为语义门，但其精度仍受限于音频文本相似度本身，声学相近类别仍可能混淆。

#### 多声源分离与声景时间检验

多声源语义对每个标注声源独立执行，先以类别文本为提示用 SAM-Audio 从混合音频中分离对应成分，再对分离结果做同样的前 5 检索，视频得分为命中声源数除以标注总数，最后跨视频平均使每个视频权重相等。声景则用 Qwen3-Omni-30B-A3B-Thinking 模型做 10 类城市声景闭集分类，取前 3 命中即算正确，以容忍地铁与车站等易混场景的评估不确定性。时间检验同样先做语义验证，再用 SAM-Audio 分离目标声并对视频做掩膜裁剪以减少干扰，随后用同步模型估计音画偏移绝对值，仅当偏移不大于 0.7 s 才判同步，单片段得分为语义与同步二值相乘，多声源则在视频内先平均再跨视频平均。

### 空间与声学一致性如何从双耳线索映射到画面位置

单声源空间检验把画面水平位置量化为左、中、右三档，以归一化坐标 0.45 与 0.55 为界。静态片段直接用标注位置，移动片段按 1 秒窗口取掩膜中位位置再量化。立体声方向由左右能量差估计，双耳方向则匹配耳间强度差与相位差与头相关脉冲响应模板，再经相机视场角投影到画面坐标并同样 3 分。视频掩膜来自 SAM3，移动轨迹跟踪相对相机变化，从而比较预测音频位置与视觉位置是否一致。

\[c=\frac{E_{L}-E_{R}}{E_{L}+E_{R}},\qquad E_{L}=\sum_{t}L_{t}^{2},\quad E_{R}=\sum_{t}R_{t}^{2}.\]

该式用左右通道能量归一化差刻画横向偏置，分子为左减右，分母为总能量。当声音完全偏左时比值趋近于 1，完全偏右时趋近于负 1，居中时接近于 0。极端静音或双通道同时为零时分母退化，实际评估需依赖有效能量窗口。该连续线索与渲染器在负 90° 至 90° 间隔 2° 生成的期望模板比对，取最接近的方向作为估计方位，再投影到画面坐标进入左右判断。

\[S_{\mathrm{loc}}=\frac{\sum_{i}s_{i}r_{i}}{\sum_{i}s_{i}},\qquad S_{\mathrm{SemLoc}}=\frac{1}{N}\sum_{i=1}^{N}s_{i}r_{i}.\]

该式区分了条件定位准确率与联合声源感知得分。前者分母仅统计语义通过的片段，衡量在声音正确时位置有多准，后者对全部 N 个片段平均语义与位置同时通过的比例，衡量正确声音出现在正确位置的严格程度。极端情形下，若语义全错则分母为零而条件分无定义，联合分则为 0，若语义全对则两者退化为同一位置准确率。联合分直接用于主表排名，条件分则用于诊断定位能力与语义检测的各自贡献。

#### 左右 3 分与能量方位估计

该联合结构保证了空间分不会奖励发错声音但位置偶然正确的样本。移动声源按窗口平均正确比例，多声源则比较连续位置的相对左右顺序，仅当成对声源均通过语义验证且视频与音频左右差同号才得分，从而把语义检测与空间排序解耦。

\[h_{i,t}=\mathbf{1}\!\left[(d_{i,t+1}-d_{i,t})(e_{i,t+1}-e_{i,t})<0\right].\]

该式定义了深度响度检验的单步正确性。其中深度由 Depth Pro 估计的 1 秒中位深度表示，响度由分离目标声的均方根幅度表示，当深度变化与响度变化乘积为负即判正确，表达靠近变响、远离变轻的逆相关。无变化或深度无效的转移不计入，多步平均后再经语义门控得到联合分。多声源空间则比较连续位置的相对左右顺序，声学仅针对语音，用 BERP 估计混响时间 RT60，小于 0.3 s 判干声，大于 0.5 s 判高混响，中间为不确定且不得分，再与语义命中相乘。感知质量则用 AudioBox 美学产量分直接平均，不做语义门控。

### 十三基线对比揭示空间对齐是最大瓶颈

评测比较了公开权重的视频到空间音频方法，涵盖原生立体声的 AudioX、ThinkSound、PrismAudio 与 SpatialSonic，双耳的 MMAudio 加 Mono2Binaural 串联，以及可解码为双通道的 ViSAGe 的 FOA 与 SEE-2-SOUND 的 5.1 声道方案，并以真实音频作为参考。所有模型推理时仅输入视频，文本提示置空以保证公平，且候选片段已排除各基线训练集。全部 12 个指标均为越高越好，除感知质量为平均分外其余为通过率含义，空间与时间得分均已乘上语义门控。

#### 公平性前提与主表趋势

下表为透视视频主结果的精简子集，保留了高、中、低代表性策略与真实参考，完整维度与基线对比见原文。精简列覆盖单声源语义、多声源语义、持续时间、多声源时间、静态空间、多声源空间、深度与感知质量，行保留 AudioX、ThinkSound、SEE-2-SOUND 立体声、ViSAGe 立体声、MMAudio 加 Mono2Binaural 与真实参考。

| Method | Semantics Single (Events) | Semantics Multi. (Events) | Temporal Sustained | Temporal Multi | Spatial Static (Single) | Spatial Multi. | Spatial Depth | Perceptual Quality |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AudioX | 87.9 | 50.9 | 32.3 | 15.4 | 16.1 | 16.2 | 40.8 | 6.5 |
| ThinkSound | 83.3 | 57.0 | 32.3 | 33.3 | 25.0 | 15.1 | 28.6 | 6.1 |
| SEE-2-SOUND (Stereo) | 16.6 | 16.4 | 2.8 | 6.8 | 4.4 | 3.4 | 1.2 | 5.2 |
| ViSAGe (Stereo) | 29.6 | 27.4 | 2.8 | 7.9 | 17.6 | 3.4 | 15.1 | 5.4 |
| MMAudio + M2B8 | 98.1 | 70.0 | 66.2 | 42.0 | 26.4 | 15.1 | 33.8 | 6.1 |
| GT | 99.0 | 77.7 | 70.4 | 65.2 | 77.2 | 68.6 | 72.8 | 6.3 |

精简表显示，MMAudio 加 Mono2Binaural 在单声源语义上达到 98.1%，接近真实参考的 99.0%，但在静态空间上仅 26.4%，远低于真实参考的 77.2%，多声源空间 15.1% 对 68.6% 同样差距悬殊，说明空间对齐是最大瓶颈。单到多声源退化普遍存在，该串联方案语义从 98.1% 降至 70.0%，持续时间从 66.2% 降至多声源时间的 42.0%。AudioX 感知质量以 6.5 分居首，但静态空间仅 16.1%，而串联方案感知质量 6.1 分却在多数对齐维度领先，表明好听不等于对准。同样为串联的 SEE-2-SOUND 立体声版本多项低于 10.0%，说明仅有串联结构不够，关键在于首阶段单声道质量。原文完整 Table 3（本精简表未列出）还包含 PrismAudio、SpatialSonic 与双耳解码等行列，趋势一致，FOA 与 5.1 方案并未在空间维度占优。

#### 附加诊断与跨格式一致性

附加分析进一步拆解了语义门控必要性、中心偏置与单声道对比，右图还展示了 360° 到 FOA 的平行结论。左上扰动实验、左下误差柱状图、中间雷达图与右侧 FOA 雷达共同指向定位偏差与多声源难度，而非单纯音质问题。

[![原论文 Figure 4：Additional analyses. (A) Under semantic perturbations, temporal and spatial scores stay high while…](https://arxiv.org/html/2611.40630v1/additional_exp.png)](https://arxiv.org/html/2611.40630v1/additional_exp.png)

*论文图 4：语义门控必要性，中心偏置，单声道对比与 360° 到 FOA 结果的附加分析（原论文 Figure 4）。*

左上两条折线显示，当用错误语义但相似时序或相同位置的音频替换后，时间去同步值与空间准确率几乎不变而语义准确率大幅下跌，证明不对声源存在设门会虚高。左下柱状图按左、中、右分组显示定位误差，几乎所有方法的中间紫色柱最低而两侧蓝色与橙色柱更高，呈现明显中心偏置。中间雷达图比较单声道与空间生成在非空间指标上，前者多边形更大而感知质量与声景略弱。右图 360° 到 FOA 雷达中黑色真实参考包络最大，串联方案次之，空间移动维度凹陷最深，与透视结论一致。

### 评估器可靠性、中心偏置与多声源退化的诊断证据

为理解真实参考为何不到满分，先看其分数分解。真实音频在严格声源层面检验下仍受重叠声源、细微瞬态与评估器误差影响，放宽前 K 或同步容限可提升绝对分但基线排序保持稳定，说明相对比较稳健而绝对天花板不宜视为 100%。

#### 真实参考为何不到满分

下表为真实参考分解的精简子集，行分为声源存在准确率、给定语义通过时的评估器条件分与两者联合的最终分，列保留单声源语义、持续时间、静态空间、混响与感知质量。联合分等于存在与条件正确同时成立的比例，感知质量为例外，直接报告平均分。

| Metric | Semantics Single | Temporal Sust. | Spatial Static | Acoustics Reverb | PQ Quality |
| --- | --- | --- | --- | --- | --- |
| Source presence | 99.0 | 97.0 | 97.0 | 95.5 | – |
| Evaluator score | – | 72.4 | 79.5 | 100.0 | 6.3 |
| Joint score | 99.0 | 70.4 | 77.2 | 95.5 | 6.3 |

精简表显示，单声源语义存在准确率已达 99.0%，持续时间条件分为 72.4% 而联合为 70.4%，静态空间条件分为 79.5% 而联合为 77.2%，混响条件分为 100.0% 而联合为 95.5%，感知质量为 6.3 分。可见时间与空间评估器本身存在约 20% 至 30% 的误差上限，多声源语义存在仅 77.7% 则反映分离与排序在重叠下的难度。原文完整 Table 9（本精简表未列出）还列出声景、多声源时间与移动等多列，分解逻辑相同。

#### 多声源语义与定位的分离

下表进一步把多声源空间拆为成对语义、给定语义通过时的定位条件分与联合分，有助于区分是声音没找到还是位置没放对。该拆分显示，即使语义通过，定位条件分仍明显低于单声源静态，说明多声源相对排序本身更难。

| Method | Pair semantics (%) | Localization (sem. passed, %) | Joint (%) |
| --- | --- | --- | --- |
| AudioX | 24.42 | 66.67 | 16.28 |
| ThinkSound | 33.72 | 44.83 | 15.12 |
| ViSAGe (Binaural) | 19.77 | 52.94 | 10.47 |
| MMAudio + M2B | 33.72 | 44.83 | 15.12 |
| GT | 88.37 | 77.63 | 68.60 |

精简子集显示，AudioX 成对语义为 24.42%，定位条件分为 66.67%，联合为 16.28%，ThinkSound 与 MMAudio 加 Mono2Binaural 成对语义均为 33.72%，定位条件分均为 44.83%，联合均为 15.12%，真实参考成对语义为 88.37%，定位条件分为 77.63%，联合为 68.60%。该对比表明，生成模型的主要损失来自语义漏检，而定位条件分与真实参考的差距则指向空间排序能力不足。原文完整 Table 11（本精简表未列出）还包含其余基线的对应行，趋势一致。

#### 人工听测与自动指标的一致性

人工验证采用盲听成对比较，20 名参与者共完成 168 个人与维度组合，每维度比较 AudioX、SpatialSonic、MMAudio 加 Mono2Binaural、ViSAGe 立体声与 SEE-2-SOUND 立体声中的模型对。胜记 1 分，负记 0 分，平局记 0.5 分，无法判断则剔除，自动指标与人工在相同可比样本上计算胜率并求相关。

[![原论文 Figure 5：Human study. Per-dimension win rates from our automatic metrics (Metric Win Rate) and from…](https://arxiv.org/html/2611.40630v1/human_study.svg)](https://arxiv.org/html/2611.40630v1/human_study.svg)

*论文图 5：十二维度上自动指标胜率与盲听人工胜率的散点相关性，多数维度相关系数超过 0.9（原论文 Figure 5）。*

该图每子图对应一个维度，横轴为人工胜率，纵轴为指标胜率，不同颜色区分模型对，红色直线为线性拟合。多数维度相关系数超过 0.9，混响达 0.9997，单声源静态达 0.9868，多声源时间达 0.9889，仅瞬态时间为 0.7012 相对较低。该结果支持自动指标与人工偏好总体一致，但瞬态同步仍需谨慎解读，且感知质量为神经代理打分而非人工平均意见分，两者能力不可互换。

### 假设边界、可复现性与工程选型建议

V2SA-Bench 的结论成立依赖若干明确前提。片段均经过人工筛选，要求声源可见且预期声音无歧义，声景多为城市 10 类，声学仅覆盖语音混响，音乐与复杂语言场景覆盖有限。阈值如前 5、前 3 与 0.7 s 均在验证集上选定，放宽可抬高绝对分但原文显示排序稳定。评估器本身如 PE-AV、SAM-Audio、同步模型、Depth Pro 与 BERP 均有误差，分离后定位在 100 个真实立体声片段上从 75.1% 降至 68.7%，仍远高于恒猜中间的 16.0% 与随机的 33.3%，说明空间线索大体保留但非无损。

#### 未验证的部署条件与复现核对

未验证范围包括文本条件生成、长时运动与强混响大厅之外的多样房间，以及 360° 到 FOA 之外的更高阶格式。复现时需注意，该工作未训练新的生成模型，全部为冻结评估器加公开基线推理，文本置空，仅用视频输入。原文称将发布代码与基准，本次证据中仅有第三方项目页面可访问，未确认作者代码、权重或数据的当前可用状态，附录则提供了词表、公式与鲁棒性曲线的完整细节。

#### 面向选型的权衡建议

若目标是音画对齐优先，多阶段串联中首阶段单声道质量是关键，MMAudio 加 Mono2Binaural 在多数对齐维度领先，可作为起点。若目标是整体听感，AudioX 感知质量最高但空间与时间居中，需额外校准定位。多声源场景应坚持逐声源核验，不宜由单声源成绩外推，训练数据存在方向不均衡时可考虑声源方向重平衡。试听时可对照项目页面中的实例，重点比较同一声源是否存在、左右是否颠倒以及靠近时响度是否反向变化，而非仅凭整体响亮或清晰做判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率，帧长与步长，码率与通道维度，空间评测按 1 秒窗口聚合，同步容限为 0.7 s，左右三分界为 0.45 与 0.55，混响阈值为 0.3 s 与 0.5 s，推理时延与 RTF 未披露。
- **训练与评测数据**：评测集含 1,274 个视频，其中 767 个透视视频与 507 个 360° 视频，每维度约 50 至 150 个片段，来源覆盖 UnAV-1001 与 Sphere360 等 12 组数据集，基线训练规模见原文附录，最大达 4.48M 条样本与 8.13k 小时。
- **算力与训练耗时**：原文未披露评测与基线训练所用 GPU 或 TPU 型号数量，训练步数与耗时，以及分离与定位等评估器的运行硬件。
- **核心超参数与配置**：语义前 5 命中，声景前 3 命中，多声源视频内平均，同步阈值 0.7 s，立体声方位每 2° 采样，深度按 1 秒中位聚合，RT60 干声小于 0.3 s，高混响大于 0.5 s，提示词优选 I hear 类别句式。
- **推理速度与部署开销**：原文未披露各基线的参数量之外的延迟，吞吐，显存或 RTF，仅报告对齐通过率与 AudioBox 感知质量平均分。
- **开源产物与协议状态**：原文称将发布代码与基准以促进后续研究，本次收到的证据中仅有第三方项目页面可访问，未确认作者代码，权重或数据的当前可用状态。
- **附录与补充材料要点**：附录给出全部 12 个指标的公式与阈值选择，162 类声源词表，提示词与前 K 对照，真实参考分解，分离前后定位对照，以及 360° 到 FOA 的平行评测与阈值鲁棒性分析。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.40630v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：提出跨透视与360°视频、立体声与双耳并扩展FOA的统一源感知参考无关评测，含语义门控条件分支设计。

- 核心优势：在受控验证上所选评估器显著优于CLAP与BAT等对照，且多数维度自动指标与人类胜率相关高于0.9。

- 核心优势：以1274个视频统一5维度12细粒度指标，覆盖单源多源与静态移动，超越既有单声道全局基准。

- 主要短板：代码与1274视频V2SA-Bench均仅承诺未来发布，未提供仓库地址与数据集下载链接。

- 主要短板：360°到FOA扩展仅定性报告级联与端到端表现，未提供具体数值表以供核对。

- 主要短板：GT在多源语义与瞬态同步等维度未达100，严格前k与0.7s阈值带来系统性低估风险。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
