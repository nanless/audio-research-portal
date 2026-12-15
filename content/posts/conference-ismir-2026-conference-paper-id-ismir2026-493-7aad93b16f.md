---
title: "Inferring Implied Harmonies through Voice Leading in Monophonic Instrumental Music Using Graph-Based Methods"
date: 2026-12-15
draft: false
description: "以贪心图推断隐含声部线并经不协和交集与纵向对齐得到和弦约简，在和弦音识别上可比有监督基线且高效可解释，但固定窗口与白名单限制风格泛化。"
tags: ["规则与词典方法", "音乐", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单音中的潜伏复调：基于图的声部进行与和声约简"
paper_digest_original_title: "Inferring Implied Harmonies through Voice Leading in Monophonic Instrumental Music Using Graph-Based Methods"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-493"
paper_digest_workbench_source_sha256: "ab612a17b8765092f9bd55b071f05025a504e2c3c38656091e41993140873dc9"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_493.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=14OLj0yLTXu5zWORrJ0tnsewpLQy-s3xv&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以贪心图推断隐含声部线并经不协和交集与纵向对齐得到和弦约简，在和弦音识别上可比有监督基线且高效可解释，但固定窗口与白名单限制风格泛化。"
paper_digest_reader_sections: [{"heading":"单音质地为何能蕴含和声：潜伏复调与约简困境","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段贪心循环总览：声部线推断、非和弦音去除与纵向对齐","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声部进行边的两种构造：贪心局部选择与稳定对全局剪枝","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"非和弦音判别与纵向聚合：三音子图、不协和白名单与小节内对齐","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"代理评测与风格差异：音高集合相似度、和弦音识别与实例还原","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、代价与复现前提：固定阈值、白名单与未验证条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["École Polytechnique Fédérale de Lausanne"],"name":"Marina Borsodi-Benson"},{"affiliations":["École Polytechnique Fédérale de Lausanne"],"name":"Martin Rohrmeier"}]
paper_digest_abstract_sha256: "de1639e039cfd92443dd10fb3c4743c654f99d1b36bd620464cd94dfe2a41517"
paper_digest_sidecars: {"citation.bib":{"sha256":"e70f7a2aef4ae93c8b41f6ef788fc32ecff6f3e92ad3a9e45c875c94aa386fc0","url":"/audio-research-portal/client/papers/2026-12-15/conference-7aad93b16f15befe7f86a751/citation.bib"},"citation.json":{"sha256":"7b190d4a3729a570bf63afc1e94766ee1422f0c45fa2e4636415dd7cfcdb32ff","url":"/audio-research-portal/client/papers/2026-12-15/conference-7aad93b16f15befe7f86a751/citation.json"},"citation.ris":{"sha256":"5c0673dacc6feed35273e2b3746331bd75ff16820215763887c7340792c5fa3a","url":"/audio-research-portal/client/papers/2026-12-15/conference-7aad93b16f15befe7f86a751/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"00edb3f56eea12fb5a851336a5a2fa928dc9df5bd77436a0d891f1d1912b267a","url":"/audio-research-portal/client/papers/2026-12-15/conference-7aad93b16f15befe7f86a751/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-493"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_493.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=14OLj0yLTXu5zWORrJ0tnsewpLQy-s3xv&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ad023b2f069c002fa122fb28d5252f440738cfd75158145b1ac781d8ecc38506"
paper_digest_api_reader_plan_sha256: "b4173bad9e040a04dc3c92473c73df72b07a1a53512b9de4148d9d831a6b8690"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ceae9eda417e9121f1f14501af308fa3a333ee5082e9dfcea5a8316d304c7675"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "50367ff8a88a4ee269dbdeeafb64ff52a664e9ee36fcc78f1b52978ccba0a6f7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bb4b06296bbbdd967d85744971214ffa6507c661b1dccf5ca9e5c3be9dc283fb"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0b4201ba53c6b19150358791d0613da91ff55a505a5a8241f0daee80f3d27412"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 单音中的潜伏复调：基于图的声部进行与和声约简

> 英文题目：*Inferring Implied Harmonies through Voice Leading in Monophonic Instrumental Music Using Graph-Based Methods*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-493`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_493.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=14OLj0yLTXu5zWORrJ0tnsewpLQy-s3xv&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Marina Borsodi-Benson：École Polytechnique Fédérale de Lausanne
- Martin Rohrmeier：École Polytechnique Fédérale de Lausanne

## 📌 核心摘要

**问题与瓶颈：** 本文处理单声部器乐符号音乐，输入为 MusicXML 编码的离散音符事件序列，输出为保留声部进行结构的和弦式缩减谱。潜在复调指非相邻音符在听觉上归属同一声部的现象，即使记谱为单声部，多个隐含声部仍交错形成隐含和声。难点在于和声证据分布在时间上，功能协同的音常被中间音隔开，而节拍突出的音仍可能是装饰音。依赖纵向同时发声或短时窗的方法在音阶与琶音段落存在固有歧义，缩减决策与和声上下文相互依赖而欠约束。

**核心思路与方法架构：** 核心直觉是用可变声部有向无环图统一表示隐含复调，以不协和音判定驱动缩减与对齐迭代，全程为免训练贪心规则推理。输入音符转为图 G = (V, E)，声部线定义为图中一条路径，允许声部出现、合并或消失，全曲离线处理。贪心实现按 surface、implied 与 pitchClass 优先级提议连接，在默认 4 个四分音符窗内选择满足二度内级进的路径，稳定对偶变体则按时间接近度赋权剪枝。非和弦音判定为水平模板与垂直不协和的交集，水平仅匹配级进的经过音、邻音、先现音与延留音，垂直以大三、小三、减三、属七与减七白名单判别并将纯四度视为不协和。对齐阶段将剩余结构音聚为离散和声单元，预测分按和弦完整性与对齐比例估计，三阶段在分数不再提升时停止。

**关键实验与核心代价：** 评价基于 Roman numeral 标签派生的音级集合，以 Jaccard 指数与不计缺失音的 Overlap 度量相似，无听测指标。在 Bach Chorales 和弦音识别中，Stable+Weighted 精确率 Precision 为 0.905，高于 Ju et al. 最优模型的 0.860。同一任务召回率 Recall 同列内，Stable+Weighted 为 0.933，高于该基线的 0.631。同一任务 F1 同列内，Stable+Weighted 为 0.916，高于该基线的 0.722，该基线准确率格为空故不比较准确率。同一任务准确率 Accuracy 同列内，Stable+Weighted 为 0.891，高于 Greedy+Binary 的 0.804，两者相差声部连接与不协和判定两个条件。代价上整个 Bach Solo 语料 BWV 1001-1012 在消费级 CPU 上 26 分钟完成，平均每首 20 s，接近线性运行。

**适用边界与深读导览：** 结论在巴洛克与古典共性实践白名单及固定窗阈值下成立，Schubert 主调织体更稳，Schumann 与 Debussy 因织体与和声词汇复杂得分走低，Debussy 需扩展白名单。质性失效包括前奏曲持续 G 踏板音致 F# 被误删，以及萨拉班德低音 D 缺乏连接而漏检纵向紧张，作者推测专用踏板检测与加长窗可改善但未经对照验证。值得深读的是贪心局部优先与全局剪枝在单声部线性与主调织体上的优劣反转，以及白名单刚性与加权阈值敏感性如何传导至对齐完整性。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 单音质地为何能蕴含和声：潜伏复调与约简困境

西方调性音乐中的潜伏复调是指不相邻音符可被听成同一声部的现象。即使在单音质地中，每一时刻记谱上只有一个音高，听者仍能从旋律延续、音区跳动与隐含声部跨时间的相互作用中推断和声。本文方法以 MusicXML 格式的乐谱为输入，输出同样为 MusicXML 格式的和弦约简谱，中间保留推断出的延续与删减痕迹。与依赖显式声部与同时发声的纵向和声的计算模型不同，这里把声部看作潜伏实体，可以在单音纹理中出现、汇合或消失，而非固定数量的人声或乐器分部。

困难在于单音和声分布在时间上，共同起和声功能的音可能被插入音隔开，而节拍上突出的音仍可能是装饰音。依赖纵向同时发声或短时窗口的方法在音阶与琶音段落会遇到内在歧义，局部都有多种看似合理的解释。原文强调，即使在复调质地中，跨越时间的和声与声部进行结构也超出表面所见所听，仅靠表面发声的和声不足以理解完整和声背景。这种证据非局部化使得和弦或结构音很少能定位到单个起音时刻。

潜伏复调的歧义建模处在三个关联问题的交叉点，分别是推断隐含复调、通过约简识别结构音与识别潜在和声。只优化其中一个问题的表示未必能支撑另外两个问题，没有和声背景时约简决策欠约束，没有隐含同时性与延续性假设时和声背景又难以估计。申克约简与 GTTM 偏好规则提供了按音高与时间邻近分组的直觉， Kirlin 与 Utgoff 、 Marsden 的全申克约简遭遇组合爆炸，原型声部模型因穷举搜索在非平凡作品上过慢， Wang 与 Rohrmeier 的无监督多声图更接近旋律性约简而非和弦约简。声部分离中的 VoiSe 与 VISA 虽使用音高与时间邻近启发式，但维持固定分部约束，把声部当作声乐或器乐分部，而本文把声部当作可间歇的潜伏路径。

由于不存在标准化的和声约简语料库，本文用罗马数字标记派生的代理指标评价，不直接比较罗马数字标记，而是从真值罗马数字标记派生音高集合，再与预测的音高集合比较音高集合相似度与和弦音判别。相似度用 Jaccard 指数与子集值重叠度，判别用准确率、精确率、召回率与 F1 指标。方法声称无需训练数据且运行高效，支持快速分析与简便重配置，并以分步定性示例可视化中间状态，说明声部进行推断与约简决策如何塑造最终输出。

### 三阶段贪心循环总览：声部线推断、非和弦音去除与纵向对齐

方法分为三个主要阶段，分别是声部线识别、非和弦音去除与纵向和声对齐。预测分依据估计的和弦完整度与已对齐音符比例计算，三个阶段在预测分增加时重复执行。算法维护当前图 \(Gcurr\) 与当前分 \(Scurr\) ，以上一分 \(Sprev\) 为基准，每轮依次执行声部边提议、节点声部角色指派、节点不协和指派、节点删除与节点对齐得到候选图 \(Gcand\) ，再计算新分。若满足 \(Scurr \gt  Sprev\) 则接受候选并继续，否则停止，相等时不更新也不继续。输入为 MusicXML 格式的乐谱文件，输出为和弦约简的 MusicXML 文件，还可选择输出中间步骤与包含原谱对照的合并文件。

为建立端到端直觉，下面以泰勒曼小提琴幻想曲 TWV 40:14 第一至第四小节的六行谱例为贯穿样本，依次观察原始单音、声部线箭头、概念持续时值、声部标记、不协和标记、删除重连与最终纵向合并的衔接。该样本后文还将用于说明节点与边的去向，蓝色与红色箭头以及蓝色与红色音符的含义将在图后逐行解释，有助于一次看清各模块输入输出的衔接位置。

[![原论文 Figure 1：Telemann Violin Fantasie 1 TWV 40:14 measures 1–4 with each step of the model’s reduction process.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-1.png)

*论文图 1：泰勒曼小提琴幻想曲 TWV 40:14 第一至第四小节六行谱例展示声部线推断到最终和弦约简的完整步骤（原论文 Figure 1）。*

该谱例第一行用箭头表示推断的声部线，其中蓝色箭头为表面连接，红色箭头为隐含连接。第二行把源音的隐含终止点延长至目标音起音，实现概念上的持续发声，持续时值等于隐含止音减去起音。第三行蓝色音符为赋予声部进行标记的中央音，第四行红色音符为不协和标记，第五行删除交集判定的非和弦音并重新连接前后音，第六行为最终约简。第六行第二小节保留了名义上无效的纯四度和声，体现持续规则允许维持既有和声即使名义不协和的例外。

核心表示为有向无环图 \(G\) ，其中每个节点 \(v\) 代表一个离散音符事件，每条边 \(e\) 代表假设的声部进行连接。每个节点保存音名、起音、止音、隐含止音、不协和标记与声部进行标记，每个边保存边类型、音程与权重。声部线形式化定义为图中一条路径，允许同时存在可变数量的声部、和弦或分部。以泰勒曼片段为例，原始单音事件先变为节点，经边构造形成多条交错路径，再经标记与删除收束为纵向和声单元。原文未披露采样率、帧率、码率、通道数与张量形状等信号规格，也未给出特征维度，因此只能以音符事件为单位跟踪分支汇合，凡涉及维度处均按未披露处理。

本方法无模型训练阶段，不更新任何神经网络权重，无需训练数据，属于纯冻结规则推理。流程中不存在训练时间前向与反向采样的区分，只有推理时前向构造图并迭代约简。三个阶段重复执行直至预测分不再增加，相等时停止，这种贪心局部决策规避了传统规则解析器的组合爆炸。推理与部署按整曲离线执行，原文未披露分块流式、前瞻窗口、缓存、采样步数、延迟与显存开销。

### 声部进行边的两种构造：贪心局部选择与稳定对全局剪枝

贪心实现在每个声部线尾端做局部选择，每个节点至多保留一条出边。边按表面连接、隐含连接与音级连接的层级优先提议，一旦获得出边即退出更低优先级的候选池。表面连接要求后音起音恰等于前音止音，且旋律音程满足 \(i ≤ M2\) 的步进或同音条件。隐含连接面向无表面连接的节点，在时间窗口 \(w\) 内搜索，默认 \(w = 4\) quarter notes ，仅限已存在路径的根节点以避免与既有旋律线交叉，取时间上第一个满足 \(i ≤ M2\) 的候选。剩余无出边节点再按音级步进连接，例如 \(C4\) 经八度等价可视为 \(D5\) 的音级邻音。边实例化后，源节点的隐含止音更新为目标节点的起音值。

为看清局部贪心与全局剪枝的差别，下面以阿尔贝蒂低音型为例，对比同一音型在贪心、稳定对与剪枝后 3 种状态下的连接方式。该例子聚焦上声部与中声部的独立性如何被保持或切断，红色与蓝色箭头的数量与指向将在图后逐行说明，并与时间邻近权重衰减与按权重剪枝的规则相呼应，便于定位断裂位置。

[![原论文 Figure 2：Difference in edges created between the greedy and the stable pairs voice leading implementation,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-2.png)

*论文图 2：阿尔贝蒂低音型同一音型在贪心、稳定对与剪枝后三种状态下的边构造对比（原论文 Figure 2）。*

该图分为三行，上行标注为贪心，中行标注为稳定对，下行标注为剪枝后。贪心行在第四组音型中只保留一条红色箭头，把中声部音连向上声部，切断了原有分线。稳定对中行在同一位置先生成两条红色候选边，分别指向高音与低音，剪枝后下行保留两条蓝色边，使上声部与中声部各自延续。这种对比说明单次贪心连接可能造成声部线断裂，而先多后剪的策略更能维持多线独立，不同音型下的表现仍需逐例核对。

稳定对实现把步进谓词推广为生成全部有效边，节点初始化时通常有多条入边与出边。边按时间邻近度在 \(0\) 至 \(1\) 范围加权，其中表面连接满足 \(offset(nj) = onset(nk)\) 时权重为 \(1\) ，随间隔趋近 \(w\) 衰减至 \(0\) 。构造后按权重从低到高迭代剪枝，直至每个节点在可能范围内至少保留一条入边与一条出边以维持连通。若节点有多条出边，其隐含止音取所连节点起音中的最晚值。以下为教学例子，假设某前音止音恰等于后音起音且音程为小二度，则满足 \(i ≤ M2\) 与权重为 \(1\) 的表面连接条件，应优先建立连接并把隐含止音延长至后音起音，结果去向为后续不协和判断时的持续声部背景。

### 非和弦音判别与纵向聚合：三音子图、不协和白名单与小节内对齐

非和弦音识别基于纵向不协和与横向声部进行模板的双重标准，模板仅用步进，涵盖经过音、邻音、先现音与延留音 4 种。方法通过子图匹配寻找由边 \(e1\) 与 \(e2\) 串联的三元组 \(nj-1\) 、 \(nj\) 与 \(nj+1\) ，对中央节点 \(nj\) 赋予声部进行标记。进一步过滤要求被标记音在时值上短于或等于周围音且节拍位置更弱，匹配只应用于表面连接与隐含连接边，不应用于音级连接边，中央音的标记去向为后续交集判断的横向依据。

#### 声部进行模板与标记过滤

为逐项核对 4 种模板的音程模长与方向条件，下表列出每种名称对应的边音程谓词。经过音与邻音同为步进但方向相同或相反，先现音与延留音涉及同音停留，表中的模长与符号含义将在表后结合三元组中央音的标记去向逐一解释。该表是后续交集判断的横向依据，只有同时满足纵向不协和的中央音才会被删除。

| Name | Predicate (e1, e2) |
| --- | --- |
| Passing tone | \|i(e1)\| = \|i(e2)\| = 1 ∧sgn(i(e1)) = sgn(i(e2)) |
| Neighboring tone | \|i(e1)\| = \|i(e2)\| = 1 ∧sgn(i(e1)) = −sgn(i(e2)) |
| Anticipation | \|i(e1)\| = 1, \|i(e2)\| = 0 |
| Retardation | \|i(e1)\| = 0, \|i(e2)\| = 1 |

表中经过音要求 \(|i(e1)| = |i(e2)| = 1\) 且方向符号相同，邻音要求模长同样为 \(1\) 但方向相反，先现音要求 \(|i(e1)| = 1\) 且 \(|i(e2)| = 0\) ，延留音则相反为 \(|i(e1)| = 0\) 且 \(|i(e2)| = 1\) 。其中 \(i\) 为边的旋律音程，符号为方向， \(0\) 表示同音。以下为教学例子，若三音呈上行级进且中央音更短更弱，则命中经过音谓词，中央音获得相应标记并进入后续交集判断，结果去向为删除候选集合。

#### 不协和判定与纵向聚合

二值不协和按起音时刻的发声背景判定，活动集合定义为满足 \(impliedOffset(v) ≥ onset(n) ≥ onset(v)\) 的节点 \(v\) 全体，记为 \(S\) 。若集合 \(C = {n} ∪ S\) 构成协和音程或对应有效和声，则 \(n\) 判为协和，否则标为不协和。有效和声限定为大三和弦、小三和弦、减三和弦、属七和弦与减七和弦的短白名单，纯四度按巴洛克与古典对位惯例视为不协和。加权实现计算每个音与同时发声诸音形成不协和音程的比例，得不协和权重，仅当权重超过阈值 \(t\) 时判为不协和，原文未披露 \(t\) 的具体数值，也未说明等于阈值时的动作，不按惯例补充。

最终非和弦音取交集，即同时满足不协和与具有声部进行标记的节点，删除后将其前驱的隐含止音延长至后继起音，且仍需满足 \(i ≤ M2\) 。纵向聚合有两种实现，协和对齐从弱到强逆向遍历节拍层级，向前合并至更强拍，前提是合并后纵向协和，另有持续规则允许维持既有和声即使名义不协和，对齐以小节线为界以保持与形式节拍同步并消除表面切分。加权分段把每小节所有节奏切分候选按纵向协和与和弦完整度打分，偏好完整三和弦而惩罚稀疏单音与不协和，取分最高者，以最少分段数打破平局，把搜索限制在单小节内以保持可计算性。此处无外部检索，只有图内标记的汇合与纵向合并。

### 代理评测与风格差异：音高集合相似度、和弦音识别与实例还原

#### 评测协议与实例还原

评测使用西方调性内多类语料，包括巴赫六首大提琴组曲 BWV 1007 至 BWV 1012 与小提琴奏鸣曲和帕蒂塔 BWV 1001 至 BWV 1006 、 26 首舒伯特舞曲、舒曼童年情景 Op. 15 、德彪西贝加马斯克组曲 L.75 ，以及 music21 语料库中 371 首巴赫众赞歌。前者用 MS3 格式与 DCML 标准并经 music21 转为 MusicXML 文件，后者用 RomanText 标准。由于无标准约简语料库，评价从真值罗马数字标记派生音高集合，比较 Jaccard 指数与重叠度子集值，并以准确率等指标评价和弦音判别。对照为 AugmentedNet 与 Ju 等人有监督模型，本文方法无需训练。原文未披露宏平均或按样本合并，也未报告方差与置信区间。

下面三组谱例分别展示单音琶音、鸣响与隐含混合以及主调织体的还原效果，每组上行为原始乐器声部，下行为生成的约简谱。该对比有助于定位保留与删除的位置，子图 (a) 、 (b) 、 (c) 的乐曲、乐器与小节范围以及第二小节等关键位置的细节将在图后逐项解释，便于理解保留与删除的依据。

[![原论文 Figure 3：Examples of generated reductions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fabfff5a7df5/figure-3.png)

*论文图 3：巴赫独奏两段与舒曼主调一段的原始声部与生成约简对照（原论文 Figure 3）。*

子图 (a) 为巴赫第一号组曲 BWV 1007 前奏曲第一至第四小节，上行大提琴琶音对应下行三音纵向约简，四小节中三小节恢复了潜在和声结构。子图 (b) 为第二号组曲 BWV 1008 萨拉班德第一至第四小节，混合了鸣响与隐含和声，第二小节约简为 C 与 E 两音。子图 (c) 为舒曼童年情景 Op. 15 中 Fürchtenmachen 第九至第十二小节，上行钢琴织体对应下行和弦块约简，旋律低音中的经过音被准确去除，说明为单音设计的声部逻辑在表面连接真实存在的主调质地中依然稳健。

#### 和弦音判别对照与风格差异

为隔离和弦音识别的效果，下表对比两种本方法配置与 Ju 等人最优模型在同一划分下的准确率、精确率、召回率与 F1 指标。该表列数与原表一致，准确率格空缺的处理、精确率与召回率的分母差异以及跨列不可比的原则将在表后逐列说明，换指标另起一句以避免分母混淆。

| Model | Accuracy | Precision | Recall | F1 |
| --- | --- | --- | --- | --- |
| Stable+Weighted | .891 | .905 | .933 | .916 |
| Greedy+Binary | .804 | .900 | .839 | .865 |
| Ju et al. best model |  | .860 | .631 | .722 |

准确率列中， Stable+Weighted 为 .891 ， Greedy+Binary 为 .804 ， Ju et al. 最优模型该格为空，不视为零，不可参与该列比较。精确率列中， Stable+Weighted 为 .905 ， Greedy+Binary 为 .900 ， Ju et al. 最优模型为 .860 。召回率列中， Stable+Weighted 为 .933 ， Greedy+Binary 为 .839 ， Ju et al. 最优模型为 .631 。F1 列中， Stable+Weighted 为 .916 ， Greedy+Binary 为 .865 ， Ju et al. 最优模型为 .722 。两配置精确率几乎相同且召回率高于有监督基线，原文认为垂直观察训练的监督模型可能遗漏经横向延续恢复的结构音。

跨语料上贪心加二值加加权最为稳健，舒伯特高于巴赫独奏，贪心在巴赫独奏持续优于稳定对，加权对齐一致高于启发式对齐，舒曼与德彪西偏低而德彪西因白名单外词汇在所有度量上偏低。与 AugmentedNet 比较中神经基线在复杂织体 Jaccard 占优，本方法在舒伯特占优且精确率持续占优，纵向切分为主要优化空间。标准 Jaccard 因缺席音对模型扣分，子集值不计缺席为误差故在巴赫独奏提升明显。框架处理全部巴赫独奏 BWV 1001 至 BWV 1012 共用 26 分钟，平均每首 20 s ，在消费级 CPU 上接近线性运行。

### 边界、代价与复现前提：固定阈值、白名单与未验证条件

方法依赖固定超参数与白名单，时间窗口默认 \(w = 4\) quarter notes，不协和权重阈值 \(t\) 未披露具体数值，音程谓词限定 \(i ≤ M2\) 的步进或同音，纯四度一律视为不协和，有效和声限于大三和弦、小三和弦、减三和弦、属七和弦与减七和弦。对齐以小节线为界并逆向遍历节拍层级，非和弦音模板仅覆盖步进型经过、邻音、先现与延留，贪心每节点至多一条出边的局部选择优先于全局最优。

概念持续以隐含终止时刻实现，源音的隐含终止取目标音起始，持续时长为隐含终止减去起始，多条出边时取最晚起始。删除非和弦音后前驱隐含终止延至后继起始，且须满足 \(i ≤ M2\) 的步进谓词。模板匹配只用表层连接与隐含连接，不用音级连接，中心音时长不长于两侧且节拍更弱，预测分以和弦完整度与对齐音符比例估计，提升才进入下一轮，三阶段循环至预测分不再提升为止。

未验证条件包括晚期浪漫与印象主义的多样和声、持续踏板音与长时程关联。巴赫第一号组曲前奏曲第三小节中 G 作为持续踏板音与白名单失配，导致 F# 被误判为不协和而删除。萨拉班德第二小节 C 与 E 的表面经过音因低音 D 缺乏声部进行连接而未被标为不协和，原文认为把窗口放宽至长于 4 quarter notes 可使首尾 D 相连。德彪西在所有度量上偏低，说明按语料更新白名单或引入专用踏板音检测可能改善跨风格准确率，但原文未验证。

复现前提是输入与输出均为 MusicXML 文件，可选择输出中间步骤与原谱对照合并文件，无模型训练阶段，无可训练参数与冻结边界之分。整批耗时与单条时延之外的显存、前瞻延迟与 RTF 原文未披露，所给材料未见附录。代码是否开源、权重是否提供下载、系统是否可直接运行三件事均无可用证据，不可称为已公开或可用，工程选型需以白名单风格范围与窗口设置为前提。

综合来看，方法以图路径统一可变声部、和弦与分部，以概念持续重建隐含同时性，再以不协和与声部模板的交集做删减，最后以对齐或分段聚合为纵向单元，得到保留音高内容与声部进行结构的和声约简。推断出的延续与约简痕迹解释了保留或删除的理由，适合面向分析的应用与不同延续或约简策略在同一表示下的比较评价。未来工作提出以乐理约束剪枝的有限组合搜索，结合贪心启发式与概率稳健性，缓解固定阈值与白名单刚性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文为符号乐谱而非波形，未披露采样率、帧率、码率、通道数、前瞻延迟与 RTF ，输入输出均为 MusicXML 文件，以音符事件为单位，无 FFT 、 MDCT 、 kHz 与 ms 声学参数
- **训练与评测数据**：无模型训练阶段，无需训练数据，评测用巴赫六首大提琴组曲 BWV 1007 至 BWV 1012 与小提琴奏鸣曲和帕蒂塔 BWV 1001 至 BWV 1006 、 26 首舒伯特舞曲、舒曼童年情景 Op. 15 、德彪西贝加马斯克组曲 L.75 与 music21 语料库中 371 首巴赫众赞歌，前者用 MS3 格式与 DCML 标准并经 music21 转为 MusicXML 文件，后者用 RomanText 标准
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量，仅说明全部巴赫独奏 BWV 1001 至 BWV 1012 在消费级 CPU 上共用 26 分钟，平均每首 20 s ，接近线性运行，因无训练故无训练步数与耗时
- **核心超参数与配置**：无优化器与学习率，规则超参为时间窗口默认 w = 4 quarter notes ，旋律音程谓词 i ≤ M2 ，边权重在 0 至 1 范围表面连接为 1 衰减至 0 ，不协和权重阈值 t 具体数值未披露，预测分基于和弦完整度与已对齐音符比例，循环条件为 Scurr &gt; Sprev 相等时不更新不继续，活动判定为 impliedOffset(v) ≥ onset(n) ≥ onset(v) 含等于时成立
- **推理速度与部署开销**：原文未披露 RTF 、延迟、吞吐与显存，仅报告整批 26 分钟与平均每首 20 s 的消费级 CPU 离线处理耗时，规避组合爆炸，未披露分块流式、前瞻窗口、缓存与采样步数
- **开源产物与协议状态**：所给材料未提供代码下载、权重下载或可直接运行系统的证据，代码是否开源、权重是否提供下载、系统是否可直接运行三件事均无法确认，不可称为已公开或可用
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Stable+Weighted 在 Bach Chorales 和弦音识别中精确率 0.905、召回率 0.933、F1 值 0.916 均高于 Ju et al.基线的 0.860、0.631、0.722。

- 核心优势：Greedy+Binary+Weighted 在 Schubert 主调织体得分高于 Bach 独奏，且同为 Greedy+Binary 前提下加权对齐一致高于启发式对齐，可归因于对齐因素。

- 主要短板：Debussy 在各项音级集合与和弦音指标上均落后于 AugmentedNet，Schumann 亦因织体与和声复杂得分走低，仅 Schubert 占优而非全面领先。

- 主要短板：加权不协和阈值 t 数值、时间接近度精确衰减函数与预测分 f 精确公式均未说明，推理硬件仅称消费级 CPU，存在复现缺口。

- 主要短板：前奏曲 G 踏板音致 F#误删与萨拉班德低音 D 缺连接漏检，加长窗与踏板检测仅为作者推测未经对照验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
