---
title: "Scene by Scene: A Dataset and Novel Multimodal Models for Movie Scene Segmentation"
date: 2026-12-16
draft: false
tags: [音视频理解, 数据集构建, 多模态学习, 数据集]
categories: [论文速递]
description: "论文用剧本推理加视频对齐构建 460 部电影的 SbS 叙事场景标注，并证明冻结视觉嵌入加 PE-AV 声音嵌入的轻量融合能在六个模型上提升场景切分，代价是依赖忠实剧本且自动标注与融合搜索仍有偏差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.22523"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "场景边界应看叙事连续而非画面切换：SbS 数据集与声音融合"
paper_digest_original_title: "Scene by Scene: A Dataset and Novel Multimodal Models for Movie Scene Segmentation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.22523v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.22523v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.22523v1.pdf"
paper_digest_version_manifest_sha256: "5d3042da9855a295f6867004161eed3bbd4dfb796b0ca5c21e7d05dd9043a109"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文用剧本推理加视频对齐构建 460 部电影的 SbS 叙事场景标注，并证明冻结视觉嵌入加 PE-AV 声音嵌入的轻量融合能在六个模型上提升场景切分，代价是依赖忠实剧本且自动标注与融合搜索仍有偏差。"
paper_digest_reader_sections: [{"heading":"画面切换频繁不等于叙事场景更换","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先用剧本划分场景再把边界转移到视频镜头","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结视觉与声音嵌入后学习何时融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只训练融合模块时冻结边界如何隔离声音贡献","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"高质量标注改变模型表现且声音融合继续提升边界精度","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"声音增益在匹配对照后仍成立但并非所有指标同步上升","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"剧本可得性与自动标注偏差限定了适用范围","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Oxford"],"name":"Manshika Charvi Bissessur"},{"affiliations":["Ellison Institute of Technology"],"name":"Mangal Prakash"},{"affiliations":["Ellison Institute of Technology"],"name":"Cheng Zhang"},{"affiliations":["University of Oxford"],"name":"Andrew Zisserman"}]
paper_digest_abstract_sha256: "fbc5403d14ca16f9255f981546ea9f1753a14903d0a01390eef0f4be841e33f1"
paper_digest_sidecars: {"citation.bib":{"sha256":"71d5d1a7a15356fdd3cf8a02a7c9adadb93023b6a8d0ae27b2f65178f5269957","url":"/audio-research-portal/client/papers/2026-12-16/2612-22523/citation.bib"},"citation.json":{"sha256":"3536903a26464a4eb9825a63f2c7dfff8a2a670d59375da5a814ba0d5f9fef74","url":"/audio-research-portal/client/papers/2026-12-16/2612-22523/citation.json"},"citation.ris":{"sha256":"63f11acfbbb1adc91990504590a2d4c143393250498df27e02cdc50810524e3a","url":"/audio-research-portal/client/papers/2026-12-16/2612-22523/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5ec1bebd83d86c3c42cb45e8e172fd79f863ed3128ea2017de9192b6977d0f69","url":"/audio-research-portal/client/papers/2026-12-16/2612-22523/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b673ca8527e5036dea0110fb5c22277e7d6e885e5eabdd890f93c3f0b020cdf1"
paper_digest_api_reader_plan_sha256: "c6068ffbf8bdeb7da2e8797e00267d99a490d2490b284f758a8812c3ebcd7ef2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "010fbffca2f57a737f78203c9d93603308c8410e4b552396bad6225f71255c19"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6cfb81bf47c3717c65988fddda390969222c0f17c8f14cd6220add0d85a56fc6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ba15b7d04fcdabe134764fd59c8d576fbe232bbd9d0fe740a7ee7f335a07c4cc"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ec3ed1e3054fbcf65c053a916134d611c690c48dccebcae0e6454f9748eb01b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 场景边界应看叙事连续而非画面切换：SbS 数据集与声音融合

> 英文题目：*[Scene by Scene: A Dataset and Novel Multimodal Models for Movie Scene Segmentation](https://arxiv.org/abs/2612.22523v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Manshika Charvi Bissessur：University of Oxford
- Mangal Prakash：Ellison Institute of Technology
- Cheng Zhang：Ellison Institute of Technology
- Andrew Zisserman：University of Oxford

## 📌 核心摘要

**问题与瓶颈：** 电影场景是高于镜头的叙事单元，论文采用 Bordwell 与 Thompson 的定义，即同一时间与空间中的叙事片段，或用交叉剪辑呈现两个或以上同时动作的片段，例如电话通话在两个地点间互切仍可属于同一场景。现有 MovieNet-SSeg 的标注过度依赖局部视觉变化，容易把蒙太奇、互切和建立镜头误拆为多个场景，这既污染训练监督，也会扭曲模型排名。场景分割的输入是完整电影的镜头序列，输出是每个镜头后是否结束场景的判断，难点在于跨越视觉跳切保持叙事连续性，同时又不能漏掉地点、时间或戏剧情境的实质变化。

**核心思路与方法架构：** 本文先在剧本层面推理叙事边界，再把边界迁移到视频镜头。剧本按 slug line（场景标头）切成单元，GPT-5.5 先对每个单元作结构分类并写一句理由，再判断是否开启新场景；默认规则把地点、时间或直接戏剧情境变化视为边界，但蒙太奇、互切和跨地点动作序列按类别特定的连续性规则保持为同一场景。对齐阶段以对白匹配划分窗口，再结合字幕和每镜头 3 帧画面为每个镜头指派剧本单元，过滤剧本与影片不匹配的配对。Big Fish 的例子中，七个不同地点的标头被归为一个青少年成就蒙太奇场景，第七个标头才开启新场景，说明该流程区分地点变化与叙事新场景。数据集 SbS 含 460 部完整电影、约 625K 个镜头和约 30K 个场景，划分为 335 部训练、50 部验证和 75 部测试，其中 24 部测试片另有三人独立标注及调和参考。在模型侧，冻结的视觉分割模型给出单镜头表示，PE-AV 音频塔编码该镜头音轨，两者经时序融合后由线性分类器输出边界概率，只有融合模块训练。

**关键实验与核心代价：** 在 24 部 Test-Human 测试片的调和参考上，SbS 标注的边界 F1 为 0.775、mIoU（平均交并比）为 0.748，高于 MovieNet-SSeg 的 0.619 与 0.617；原文摘要报告标注者间边界 F1 为 0.772–0.846，而同页表格 Inter-annotator 行列出的 F1 为 0.776–0.813，两个口径并存。全量训练时，BaSSL 加全音轨融合的 AP（平均精度）为 70.5，仅用 SbS 训练为 65.9，仅用 MovieNet-SSeg 训练为 59.7；100 部相同电影的匹配训练中，BaSSL 用 SbS-100 的 AP 为 62.6，用 MovieNet-SSeg-100 为 58.2，说明差异来自标注来源而非影片内容，不过 MEGA 是例外，其 SbS-100 AP 为 35.4，低于 MovieNet-SSeg-100 的 36.3。原文报告全音轨融合在 SbS-100 的 Test-Human 上使 SceneVLM 提高 +1.7 AP 点、LGSS 提高 +11.5 AP 点，TranS4mer 与 MEGA 则在匹配训练下用音乐声部超过全音轨。下游 LVBench 上，SceneVLM 用 SbS-100 边界在时间定位任务的准确率为 71.5%，用 MovieNet-SSeg-100 时为 68.7%，在推理任务上分别为 62.6% 与 58.1%。计算代价方面，原文未说明 GPT-5.5 调用成本、训练硬件与融合推理时延。

**适用边界与深读导览：** 结论成立的前提是剧本能忠实反映最终成片，原文明确指出公开剧本不一定反映最终发行版本，并以字幕词覆盖过滤不匹配配对，因此方法只在有可用剧本的影片上验证，电视与纪录片仅作零样本迁移评测。75 部自动标注测试集与排除歧义边界的 Test-Human 标注来源不同，绝对数值不能直接互换解释，原文报告 SbS 监督的增益在自动测试集上略小于 Test-Human。值得重点核查的是 100 部匹配电影如何隔离标注质量、表 H.6 如何以同头仅视觉对照隔离音频增益，以及正文对齐数值 0.697 与 0.810 为何在补充表中对应 Ours (Astra) 行而非 Ours (GPT-5.5) 行。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 画面切换频繁不等于叙事场景更换

电影中的镜头是连续拍摄或剪辑得到的最小画面单位，场景则是由多个镜头组成的叙事单位，同一场景可以包含地点变化、时间跳跃和交叉剪辑，关键在于人物行动与戏剧情境是否连续。论文采用 Bordwell 与 Thompson 的定义，即一个场景发生在同一时空，或通过交叉剪辑同时呈现两个以上同步行动，例如两处公寓之间的电话通话尽管地点不同仍算一个场景。这一定义把判断对象从画面外观转为叙事连续性，后续标注与模型以叙事连续性为切分依据。

既有 MovieNet-SSeg 数据集由标注者在相邻镜头之间作局部判断，论文指出约 40% 的标注边界出现在另一个边界的一个镜头之内，形成大量极短场景。这类标注更偏向视觉变化，叙事连贯在判断中权重较低，在建立镜头、交叉剪辑、蒙太奇和短暂视觉偏移处尤其容易过度切分。受此影响，BaSSL 的误报中有 73.1% 与另一个误报相邻，SceneVLM 约三分之一的漏报紧跟在另一个真值边界之后，训练信号与评测参照本身会改变模型排名。

下面两行示例把问题具体化，每一行从左到右按时间顺序排列，每幅小图代表一个镜头，红色竖线代表原标注给出的场景边界。第一行来自《Vertigo》，第二行来自《Pretty Woman》，两行各自在真值上都只属于单个场景，却被原标注切成多个片段。读者可以先数红色竖线的位置，再对照每行下方的说明，观察切分落在叙事转折上，普通剪辑点保持在同一场景内。

![原论文 Figure 1：Examples of problematic scene-boundary annotations in MovieNet-SSeg.](/audio-research-portal/images/papers/2612.22523/figure-1-c3b9e26105478d63.png)

*论文图 1：MovieNet-SSeg 在单个场景内误切边界的两个示例，红色竖线为原标注边界（原论文 Figure 1）。*

第一行中，一个本应完整的场景被切成 3 段，中间插入的短暂特写镜头被误认为场景转换，而前后人物对话与空间关系并未改变。第二行中，同一段开场蒙太奇在 2 位人物之间交叉剪辑，原标注却在交叉处多次给出边界，把连续的叙事动作拆散。两行共同说明，局部画面变化强度与场景边界属于两个概念，缺少前后文时，标注者容易把剪辑节奏误读为叙事结构变化。

场景切分是长视频理解的中间层，上层问答、检索与摘要依赖场景把数千个镜头组织成可推理的叙事单元，若边界系统性偏向视觉切换，下游得到的单元就会碎片化。论文进一步指出，音乐、环境声和对白的连续性有时能跨越画面跳变，例如同一首歌曲贯穿蒙太奇时，声音层面仍是一个整体。因此问题同时包含两部分，一是需要符合叙事定义的监督信号，二是需要能利用声音连续性的模型输入。

### 先用剧本划分场景再把边界转移到视频镜头

#### 数据集规模与划分

SbS 的做法是先在剧本层面判断叙事场景，再把剧本边界对齐到视频镜头，从而避免直接在数千个镜头之间逐一切分。数据集包含 460 部完整电影，约 900 小时视频、625,000 个镜头和 30,000 个场景，覆盖 1932 年至 2024 年的 21 类类型。训练、验证与测试的划分保证同一部电影只进入一个集合，另有 24 部测试电影由 3 位标注者独立标注全片并形成协调真值，用于检验自动标注与人工判断的接近程度。

下表比较现有场景切分数据集的领域、总时长、片段数与源视频数，目的是说明规模与时长两个维度为何同时重要。MovieNet-SSeg 虽有 318 部电影，但标注一致性存疑；BBC Planet Earth 只有 11 个源视频；MovieChat-SSeg 有 1,000 个片段却来自 143 个源视频且平均时长很短。把这张表与 SbS 的 899 小时和 460 部电影对照，可以看出新数据集试图同时补齐长片规模与叙事标注质量。

| Dataset | Domain | Total Dur. (h) | # Clips | # Source Videos |
| --- | --- | --- | --- | --- |
| MovieNet-SSeg [22] | M | 661 | 318 | 318 |
| SbS | M | 899 | 460 | 460 |

表中 SbS 为 899 小时、460 个片段与 460 个源视频，MovieNet-SSeg 为 661 小时、318 个片段与 318 个源视频，BBC Planet Earth 仅 9 小时与 11 个源视频。MovieChat-SSeg 的领域覆盖电影、纪录片与电视节目，但总时长只有 124 小时。规模与质量属于两个维度，长片完整性与叙事定义切分构成质量判断的主要依据，这一点需要后面的 3 人独立标注来验证。

下表给出 SbS 训练、验证、测试与人工测试子集的电影数、时长、镜头数和场景数，读者应先看划分比例再看绝对规模。训练集占绝大多数样本，验证集用于选择融合配置与阈值，测试集有 75 部电影，其中 24 部进入人工子集。人工子集的场景数按 3 人协调结果统计，与自动测试集的统计口径存在差异，比较时需要区分两种口径。

| Split | Films | Duration (h) | Shots | Scenes |
| --- | --- | --- | --- | --- |
| Train | 335 | 652.0 | 463,202 | 21,469 |
| Val | 50 | 97.9 | 59,111 | 3,204 |
| Test | 75 | 148.4 | 100,210 | 4,851 |
| Test-Human | 24 | 53.5 | 36,319 | 1,497 |

训练集为 335 部电影、652.0 小时、463,202 个镜头与 21,469 个场景，验证集为 50 部、97.9 小时、59,111 个镜头与 3,204 个场景。测试集为 75 部、148.4 小时、100,210 个镜头与 4,851 个场景，人工测试子集为 24 部、53.5 小时、36,319 个镜头与 1,497 个场景。镜头数远多于场景数，说明任务本质是在稀疏边界上作二分类，类别分布差异会影响阈值与平均精度。

#### 从剧本到镜头的两步转移

剧本筛选先用字幕与剧本对白的词元重叠衡量一致性，句子相似度采用多重集 Jaccard 指数 \(J(s,c)\)，其中 \(s\) 与 \(c\) 分别是字幕句与剧本句的词元多重集。候选匹配取相似度最高者且仅保留顺序一致的最长递增子序列，再以词元召回率 \(WR\) 汇总覆盖比例，\(WR\geq0.25\) 时保留，等于 0.25 时按保留处理。这一筛选把剧本与成片差异严重的样本排除在后续自动标注之外。

剧本切分使用 GPT-5.5 读取带编号的场景标题行及其动作与对白，每个单元先按优先级归入蒙太奇、交叉剪辑、动作、对白、转场或叙事六类，再应用地点、时间或戏剧情境变化的默认规则，并检查类别专属的连续性覆盖规则。模型必须依次输出类别、一句理由与二元边界决定，蒙太奇与交叉剪辑在结束前保持单场景，动作序列中短暂返回旧线索保持连续，除非该线索成为持续的戏剧单元。

视频对齐使用 MiniCPM-V 2.6 为每个镜头的 3 张关键帧生成一至两句描述，并结合字幕句子与剧本单元的标题行、动作和对白，由 GPT-5.5 在重叠窗口内把每个镜头指派给一个剧本单元。窗口以高置信对白匹配为锚点划分，相似度 \(J\geq0.8\) 时可作锚点，等于 0.8 时同样保留，相邻窗口重叠两个镜头与两个剧本单元。边界转移时，新场景首个标题行对应的首镜头之前记为上一场景结束，随后强制每个场景为单一连续区间，后处理仅改动 0.1% 的镜头指派。

### 冻结视觉与声音嵌入后学习何时融合

#### 声音连续性补充视觉碎片

论文用《L.A. Confidential》中的蒙太奇说明声音的价值，该段在多个地点之间交叉剪辑，但同一首歌曲贯穿始终，叙事上属于城市恢复正常表象下的连续段落。画面自相似矩阵会因地点与人物切换而碎片化，声音自相似矩阵则在同一歌曲覆盖的镜头之间保持高相似。这一观察提示：当视觉变化大但声轨连续时，模型应降低切分倾向，声音证据与视觉证据共同参与判断。

下面两幅自相似矩阵的横轴与纵轴都是镜头编号，颜色深浅表示对应两镜头嵌入的相似程度，橙色框标出真值蒙太奇场景的范围。子图 (a) 使用 BaSSL 视觉嵌入，子图 (b) 使用 PE-AV 音频嵌入，两图取同一段镜头范围以便直接对照。读者应分别看橙框内部是否连贯以及框外是否出现高相似区域。

![原论文 Figure 5：Shot self-similarity matrices for the montage in L.A.](/audio-research-portal/images/papers/2612.22523/figure-4-68368a29cbd6a4db.png)

*论文图 4：L.A. Confidential 蒙太奇的视觉与音频自相似矩阵，橙框为真值场景（原论文 Figure 5）。*

子图 (a) 的视觉相似在橙框内部出现多个块状结构并延伸到框外，容易提示多个边界；子图 (b) 的音频相似在橙框内部形成更集中的深色块，框外大片区域较浅，与连续声轨的解释一致。两图都保留对角线高相似，因为同一镜头与自身最相似，对角线区域源于镜头与自身比较。判别信息来自非对角区域的块结构是否与真值场景对齐。

#### 两种模态的嵌入规格

每个镜头先由既有视觉模型提取嵌入，再由 PE-AV 音频塔提取声音嵌入，两条分支在融合阶段都冻结。PE-AV 以单声道 48 kHz 解码完整镜头音轨并单次前向，取对比头输出的 1024 维向量并做 L2 归一化，超过 400 s 的镜头裁剪到前 400 s，这类镜头共 21 个且几乎都是片尾。音乐分支则先用 Demucs 去除人声得到背景音乐干声，再以同样方式提取嵌入。

视觉嵌入取各模型边界分类器实际读取的表示，维度随架构而异。BaSSL、ShotCoL 与 TranS4mer 使用 768 维的中心镜头上下文关系网络输出，LGSS 使用 1024 维的双向长短期记忆输出，MEGA 使用 3 路视觉流拼接的 2304 维输出，SceneVLM 使用第 20 层在回答位置的 3584 维隐藏状态。维度差异意味着融合模块的输入投影按模型分别配置，权重随模型单独设置。

融合模块先对两种模态分别做层归一化，再比较四类汇合方式。早期融合把视觉向量 \(v_t\) 与音频向量 \(a_t\) 拼接后送入同一时间编码器；晚期融合让两种模态各有时间编码器，再拼接、门控或交叉注意力汇合，其中门控多模态单元按镜头与通道学习权重 \(z\)，公式为 \(h=z\odot\tanh(W_vh_v)+(1-z)\odot\tanh(W_ah_a)\) 且 \(z=\sigma(W_z[h_v;h_a])\)。时间编码器可选双向门控循环单元或 Transformer，并限制注意力只看邻近镜头。

下面架构图把输入电影、镜头切分、冻结视觉分支、冻结声音分支与两种融合路径画在同一流程中，紫色区域为早期融合，蓝色区域为晚期融合。图中每个镜头输出边界概率 \(p_t\)，表示该镜头之后结束场景的概率，最终由验证集平均精度选择配置。读者应注意冻结标记覆盖基础模型与 PE-AV，融合模块是唯一在该阶段训练的部分。

![原论文 Figure E.2：Figure E.2. Early- and late-fusion architectures for multimodal scene segmentation.](/audio-research-portal/images/papers/2612.22523/figure-12-0f785dee30d45307.png)

*论文图 12：冻结视觉与 PE-AV 音频嵌入的早期融合与晚期融合架构对比（原论文 Figure E.2）。*

早期融合让两种模态在时间建模前就混合，适合声音与画面在同一镜头内互补的情况；晚期融合先各自建模再汇合，适合两种模态时间尺度存在差异的情况。门控汇合允许模型在某些镜头更信任声音、在另一些镜头更信任画面，交叉注意力则让一侧模态按另一侧的查询重新加权。论文对每个基础模型与每个训练集分别搜索，选定配置随模型与训练集变化。

### 只训练融合模块时冻结边界如何隔离声音贡献

#### 匹配划分与全量划分的训练对照

六个基础模型包括 BaSSL、ShotCoL、TranS4mer、MEGA、LGSS 与 SceneVLM，论文先在 100 部共享电影上用相同 60/16/24 划分分别以 MovieNet-SSeg 与 SbS 标注训练，以隔离标注质量的影响。再在全量数据上训练，MovieNet-SSeg 为 318 部电影，SbS 为 460 部电影，此时内容与规模同时变化，解释范围为联合差异。复现时保留这两种对照，标注收益与数据规模收益由此分开估计。

#### 冻结与更新的边界

基础视觉模型按各自原始流程在对应监督下训练或微调，随后整体冻结，融合阶段只读取其边界头输入作为视觉嵌入。SceneVLM 以 Qwen2.5-VL-7B 为底座并用 LoRA 微调四个训练轮次，BaSSL 从官方四十个训练轮次的检查点初始化并微调上下文关系网络与边界头。PE-AV 音频塔始终冻结，融合模块用加权二元交叉熵训练，梯度只更新归一化、投影、时间编码器、汇合层与线性分类头。

融合训练使用 AdamW，权重衰减为 \(10^{-2}\)，梯度范数裁剪为 1.0，最多训练 200 个训练轮次并按验证集平均精度早停。双向门控循环单元的学习率为 \(10^{-3}\) 且丢弃率取 0，Transformer 的学习率为 \(3\times10^{-4}\)，前 5 个训练轮次线性预热后保持恒定，丢弃率为 0.1。时间编码器搜索深度 1 或 2、隐藏宽度 128 或 256，注意力范围搜索全片、±8 个镜头或 ±32 个镜头，交叉注意力带宽搜索 ±4 或 ±16 个镜头。

#### 标注流程中未训练的模型与阈值动作

剧本切分与视频对齐没有训练新模型，而是用 GPT-5.5 的提示推理与 MiniCPM-V 2.6 的贪心解码生成描述，镜头检测使用 MovieNet 检测器，黑白电影改用 PySceneDetect 的亮度检测。剧本与字幕一致性在 \(WR\geq0.25\) 时保留，等于 0.25 时进入后续流程；高置信对白锚点要求 \(J\geq0.8\)，等于 0.8 时可作锚点；后处理中的对白匹配要求 \(J\geq0.3\)，等于 0.3 时计为直接证据。复现时沿用上述阈值与相等时的处理动作。

推理时先对全片镜头逐个提取冻结嵌入，再由融合时间编码器在邻近镜头范围内计算每个镜头后的边界概率 \(p_t\)。平均精度在阈值变化时保持同一数值，边界 F1 则分别报告固定阈值 0.5 与验证集选定阈值的结果。原文未披露实时率、首个结果延迟与显存占用，当前证据支持全片离线处理的计算路径。

### 高质量标注改变模型表现且声音融合继续提升边界精度

#### 评测口径与公平性前提

场景切分在边界层面报告平均精度与带 ±1 个镜头容忍的边界 F1，在片段层面报告对称平均交并比，即每个预测场景与任一真值场景的最佳交并比和每个真值场景与任一预测场景的最佳交并比的平均。人工测试集有 24 部电影，3 位标注者在全片上下文下独立标注，协调真值保留至少 2 位标注者给出的边界，单人边界记为歧义并从评测中排除。歧义转移占全部转移的 1.7%，占至少一人标为边界的转移的 29%，排除歧义边界后，人工测试集分数与自动测试集分数采用分开的比较口径。

下表在人工测试集上比较 3 位独立标注者、协调真值与两种自动标注的边界 F1 和片段 mIoU，数值越高表示与人工判断越一致。表中 MovieNet-SSeg 与 SbS 都在同一批 24 部电影上评测，差别只来自标注来源。结论以协调真值列为主，并核对 3 位标注者列的方向一致性。

|  | Annotator 1 F1 | Annotator 1 mIoU | Annotator 2 F1 | Annotator 2 mIoU | Annotator 3 F1 | Annotator 3 mIoU | Reconciled F1 | Reconciled mIoU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Inter-annotator | 0.809 | 0.810 | 0.813 | 0.816 | 0.776 | 0.775 | – | – |
| MovieNet-SSeg | 0.556 | 0.568 | 0.560 | 0.577 | 0.581 | 0.598 | 0.619 | 0.617 |
| SbS | 0.685 | 0.692 | 0.702 | 0.711 | 0.775 | 0.768 | 0.775 | 0.748 |

协调真值上，SbS 的 F1 为 0.775、mIoU 为 0.748，MovieNet-SSeg 分别为 0.619 与 0.617，3 位标注者列上 SbS 也都高于 MovieNet-SSeg。标注者之间的 F1 约在 0.776 至 0.813 之间，说明任务本身有歧义，SbS 已接近该区间下限。每部电影场景数中位数 SbS 为 69，人工范围为 61 至 68，MovieNet-SSeg 为 108，过度切分是主要差距来源。

下表给出六个模型在人工测试集上的片段与边界指标，包含 100 部匹配电影与全量数据两种训练设置。每个方法报告固定阈值与验证集阈值的 mIoU/F1 配对，以及与阈值选择保持分离的 AP。匹配设置中训练电影与划分相同，适合隔离标注质量；全量设置中数据规模存在差异，适合看实际可用上限。

| Method Train | mIoU0.5/F 1 0.5 | mIoU∗/F 1 ∗ | AP |
| --- | --- | --- | --- |
| (a) Matched-film setting: 100 identical films |  |  |  |
| MN-SSeg-100 | 45.2/40.2 | 55.7/55.8 | 58.2 |
| BaSSL |  |  |  |
| SbS-100 | 49.6/45.9 | 60.6/62.7 | 62.6 |
| MN-SSeg-100 | 34.5/26.8 | 47.8/47.2 | 37.8 |
| ShotCoL |  |  |  |
| SbS-100 | 37.4/31.4 | 48.5/47.7 | 38.4 |
| MN-SSeg-100 | 43.3/38.8 | 52.9/54.2 | 51.9 |
| TranS4mer |  |  |  |
| SbS-100 | 45.1/41.2 | 57.3/59.2 | 55.9 |
| MN-SSeg-100 | 38.2/31.8 | 49.3/49.6 | 36.3 |
| MEGA |  |  |  |
| SbS-100 | 39.6/34.2 | 49.4/48.2 | 35.4 |
| MN-SSeg-100 | 39.9/33.8 | 46.1/43.9 | 32.0 |
| LGSS |  |  |  |
| SbS-100 | 49.4/47.8 | 51.9/51.7 | 43.2 |
| MN-SSeg-100 | 58.0/60.5 | 58.0/60.5 | 55.1 |
| SceneVLM |  |  |  |
| SbS-100 | 68.1/71.8 | 67.7/71.7 | 64.4 |
| (b) Full-dataset setting |  |  |  |
| MN-SSeg | 47.0/41.8 | 55.5/55.2 | 59.7 |
| BaSSL |  |  |  |
| SbS | 49.4/45.8 | 64.5/67.8 | 65.9 |
| MN-SSeg | 40.6/34.0 | 53.1/52.9 | 49.3 |
| ShotCoL |  |  |  |
| SbS | 44.4/39.5 | 60.2/62.8 | 57.8 |
| MN-SSeg | 44.5/39.7 | 55.0/55.1 | 57.4 |
| TranS4mer |  |  |  |
| SbS | 47.2/44.3 | 61.7/64.1 | 61.9 |
| MN-SSeg | 44.8/40.0 | 52.3/52.6 | 48.8 |
| MEGA |  |  |  |
| SbS | 46.1/41.9 | 59.4/62.2 | 55.7 |
| MN-SSeg | 37.0/29.9 | 48.7/47.6 | 37.6 |
| LGSS |  |  |  |
| SbS | 49.1/46.8 | 54.4/55.9 | 50.4 |
| MN-SSeg | 58.8/60.4 | 57.3/58.1 | 49.4 |
| SceneVLM |  |  |  |
| SbS | 68.1/71.6 | 69.2/73.4 | 65.2 |

匹配设置下，SbS-100 在六个模型中有五个的 AP 高于 MovieNet-SSeg-100，例外是 MEGA 的 AP 为 35.4 对 36.3；BaSSL 为 62.6 对 58.2，SceneVLM 为 64.4 对 55.1，LGSS 为 43.2 对 32.0。全量设置下 SbS 在六个模型上都高于 MovieNet-SSeg，例如 BaSSL 的 AP 为 65.9 对 59.7，ShotCoL 为 57.8 对 49.3。只用三分之一电影的 SbS-100 已超过全量 MovieNet-SSeg 的 BaSSL、LGSS 与 SceneVLM，提示标注质量能部分抵偿规模。

对齐质量另有独立基准结果，论文报告其方法在 Script-to-Shot 上达到 0.697 的平均场景 IoU 与 0.810 的边界 F1，高于最强先前方法的 0.599 与 0.690，且有对白与无对白场景都有增益。模型排名也随标注改变，先前在 MovieNet-SSeg 上占优的 TranS4mer 与 MEGA 在 SbS 与人工测试集上不再全面领先 BaSSL。自动标注的 75 部测试集上分数整体更低，解读时需要结合歧义排除口径，模型变化仅为其中一个因素。

### 声音增益在匹配对照后仍成立但并非所有指标同步上升

#### 用匹配视觉对照隔离融合头与声音

声音增强模型同时改变了两件事，一是加入 PE-AV 音频嵌入，二是把原边界分类器换成新融合头。为隔离声音贡献，消融设置原始模型、仅视觉的匹配融合头、音乐干声融合与完整音轨融合四档，后三档使用相同冻结视觉嵌入与相同选择流程。原始模型与加声音模型的直接比较混合了分类头变化，匹配视觉对照把声音贡献单独分离出来。

下表在人工测试集与 SbS-100 监督下报告四档设置的 mIoU、F1 与 AP，每格依次为验证集阈值下的 mIoU、F1 与 AP。R 为原始模型，V 为只用视觉嵌入的新融合头，+Amusic 为加入音乐干声嵌入，+A 为加入完整音轨嵌入。融合配置按验证集 AP 选择并对 3 种子取平均，比较时应逐模型看同一指标列。

| Model | R | V | +Amusic | +A |
| --- | --- | --- | --- | --- |
| BaSSL | 60.6/62.7/62.5 | 61.8/64.5/62.6 | 64.9/68.6/65.9 | 65.0/68.8/67.2 |
| ShotCoL | 48.5/47.7/38.4 | 48.3/46.9/39.0 | 54.7/56.1/45.3 | 55.4/56.7/48.6 |
| TranS4mer | 57.3/59.2/55.9 | 60.9/63.1/59.7 | 64.8/67.5/64.1 | 63.9/67.0/63.9 |
| LGSS | 51.9/51.7/43.2 | 53.6/54.2/47.5 | 55.8/57.9/52.6 | 58.2/60.3/54.7 |
| SceneVLM | 67.7/71.7/64.4 | 66.8/71.0/64.5 | 67.3/71.2/65.5 | 67.3/71.4/66.1 |

加入任一声音来源后，五个模型在表中的三项指标都高于 V，完整音轨通常最好但有例外。BaSSL 的 AP 从 V 的 62.6 升至音乐的 65.9 与完整音轨的 67.2，LGSS 从 47.5 升至 52.6 与 54.7，ShotCoL 从 39.0 升至 45.3 与 48.6。TranS4mer 的音乐 AP 为 64.1，略高于完整音轨的 63.9。SceneVLM 的 AP 从 64.5 升至 66.1，但 mIoU 从原始模型的 67.7 降至 67.3，说明其原模型已用字幕与对白，声音边际收益主要体现在排序指标上。

下表报告 SceneVLM 零样本迁移到 MovieChat-SSeg 的结果，包含全部内容与电影、电视、纪录片三类子集，阈值由源验证集选定，目标域保持零样本设置。训练来源包括全量 MovieNet-SSeg、匹配的 MovieNet-SSeg-100 与 SbS-100。跨域比较的价值在于检验标注效果在电影测试集与分布更远的内容类型之间是否保持一致。

| Train | mIoU | All F1 | AP | mIoU | Movie F1 | AP | mIoU | TV F1 | AP | Documentary mIoU | Documentary F1 | Documentary AP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MN-SSeg | 56.5 | 54.1 | 39.1 | 57.0 | 56.1 | 42.7 | 61.5 | 59.0 | 44.5 | 49.9 | 41.8 | 24.0 |
| MN-SSeg-100 | 56.9 | 55.1 | 49.7 | 56.9 | 56.2 | 51.1 | 60.9 | 59.3 | 56.0 | 51.6 | 45.1 | 33.8 |
| SbS-100 | 61.0 | 57.3 | 51.8 | 59.9 | 56.4 | 53.5 | 66.2 | 63.2 | 58.4 | 59.0 | 51.9 | 38.0 |

全部内容上，SbS-100 的 AP 为 51.8，高于 MovieNet-SSeg-100 的 49.7 与全量 MovieNet-SSeg 的 39.1，mIoU 为 61.0 对 56.9 与 56.5。纪录片子集的 AP 为 38.0 对 33.8 与 24.0，F1 为 51.9 对 45.1 与 41.8，增益在离训练分布最远的类别上仍存在。其他五个模型在同一迁移设置下用 SbS-100 训练时 F1 全部更高、mIoU 有 4 例更高，MEGA 的 mIoU 为例外。

下游任务方面，论文把 HAVEN 的大语言模型场景分组替换为 BaSSL 或 SceneVLM 的边界，在 LVBench 上时间定位、推理与摘要等依赖场景结构的任务更稳定，关键信息检索与实体识别结果混合。LVU 片段分类中，作家预测在各模型上增益最一致，SceneVLM 在地点、说话方式、作家与类型四项上都提高。下游数字在本节表格中仅作方向性呈现，片段分类增益与场景边界增益分开解读。

### 剧本可得性与自动标注偏差限定了适用范围

#### 适用边界与未验证条件

SbS 流程依赖能忠实反映成片的剧本，公开剧本可能来自早期草稿，拍摄与剪辑也会改动对白、增删或重排场景，因此筛选保留一致性足够高的配对。这一前提把方法限制在有可靠剧本的剧情长片上，电视系列等其他脚本化长内容仍需另行验证。缺少剧本时，论文方法的应用范围限于有可靠剧本的剧情长片，纪录片、真人秀或无脚本视频需要另行验证。

自动标注仍有系统偏差，GPT-5.5 的推理与 MiniCPM-V 2.6 的关键帧描述都可能出错，镜头检测在黑白片上需要单独处理，窗口对齐也可能在无对白段落误配。75 部自动测试集与训练集来自同一标注流程，存在流程偏差被共同放大的风险；24 部人工测试集更独立，但规模有限且排除了单人歧义边界。复现时同时报告人工集与自动集，泛化结论以人工集为主要依据。

融合搜索按每个模型与每个训练集在验证集上选择，搜索维度包括汇合方式、时间编码器、深度、宽度与注意力范围，多次选择可能高估验证集适配程度。PE-AV 编码完整音轨的计算成本、实时率与延迟未披露，超过 400 s 的镜头被裁剪也可能影响片尾等特殊段落。音乐干声依赖分离质量，完整音轨与音乐干声的优劣随模型而变，部署时需要按目标模型重新验证。

工程选型上，若已有可靠剧本且任务重视叙事连贯，SbS 监督加冻结融合是训练成本较低的路线，因为只需训练融合模块。但六个基线的复现存在替代与偏差，例如 MEGA 用标准 CLIP 替代电影微调版本，LGSS 只用地点特征，TranS4mer 用 S4 变体替代数值稳定性较差的 GS4，SceneVLM 为重新实现。原文称数据与模型将公开，代码、权重与数据当前可获取状态需要通过项目页面与补充材料核对，补充材料中包含八部电影对比示例。

综合来看，论文最有力的结论集中在标注口径与声音连续性共同改变任务难度。在 SbS 监督下加入声音的增益大于在 MovieNet-SSeg 监督下，说明干净的叙事边界能让模型学到声音线索的正确用法。对音频方向的研究者而言，可迁移的启示是先检查监督信号与叙事定义的一致程度，再讨论模态融合；监督信号把剪辑点误作场景点时，声音编码器可能学到错误相关。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：PE-AV 音频塔输入为单声道 48 kHz 完整镜头音轨，单次前向不做固定时长填充，输出 1024 维并做 L2 归一化，超过 400 s 的镜头裁剪至前 400 s；原文未披露 RTF、TTFA 与码率
- **训练与评测数据**：SbS 包含 460 部完整电影，约 899 小时、625,000 个镜头与 30,000 个场景，划分为 335 部训练、50 部验证与 75 部测试，其中 24 部测试电影另有三位人工标注并形成协调真值；MovieNet-SSeg 包含 318 部电影，匹配实验使用 100 部共享电影的 60/16/24 划分
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量与训练总耗时；融合模块训练最多 200 个训练轮次并按验证集 AP 早停，基础模型复现细节见附录 D 与 E
- **核心超参数与配置**：融合训练使用 AdamW，权重衰减为 \(10^{-2}\)，梯度范数裁剪为 1.0；BiGRU 学习率为 \(10^{-3}\) 且无丢弃，Transformer 学习率为 \(3\times10^{-4}\)，前 5 个训练轮次线性预热，丢弃率为 0.1；时间编码器搜索深度 1 或 2、隐藏宽度 128 或 256，注意力范围搜索全片、±8 或 ±32 个镜头，损失为加权二元交叉熵
- **推理速度与部署开销**：原文未披露 RTF、TTFA、吞吐与显存占用；推理时基础视觉模型与 PE-AV 均冻结，仅融合模块对全片镜头序列输出每个镜头后的边界概率，SceneVLM 视觉嵌入为 3584 维，BaSSL 为 768 维，PE-AV 音频嵌入为 1024 维
- **开源产物与协议状态**：原文称数据集标注与模型将公开并给出项目页面，但本次材料未包含可确认的代码、权重或数据下载状态，不能据此认定当前可直接下载或运行
- **附录与补充材料要点**：附录给出 MovieNet-SSeg 错误类型、剧本筛选与对齐阈值、镜头检测、六个基线复现偏差、融合搜索范围与各模型选定配置，以及跨数据集、下游任务与历史场景时长分析

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.22523v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：SbS 对调和参考边界 F1 为 0.775、mIoU 为 0.748，显著高于 MovieNet-SSeg 的 0.619 与 0.617。

- 核心优势：100 部相同电影匹配训练隔离标注来源，BaSSL 等五种架构 AP 提升，但 MEGA 为 35.4 低于 36.3。

- 核心优势：剧本优先分类加类别连续性规则与同头仅视觉对照，支撑叙事边界与音频增益的分离验证。

- 主要短板：对齐 0.697 与 0.810 在补充表中对应 Ours (Astra)而非 Ours (GPT-5.5)，且评测 49 部对基线 50 部口径不一致。

- 主要短板：主 AP 表未给标准差或置信区间，MEGA 匹配训练落后且 BaSSL 下游三项低于对照，不能宣称全面领先。

- 主要短板：流水线依赖具名 GPT-5.5 与公开剧本，调用成本、时延和替代模型同条件结果均未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
