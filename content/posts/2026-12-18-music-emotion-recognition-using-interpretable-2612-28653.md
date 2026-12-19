---
title: "Music Emotion Recognition Using Interpretable MIDI Features: An Empirical Study of 6,000 XMIDI Files"
date: 2026-12-18
draft: false
tags: [声音感知情感估计, 统计分析, 音乐信息检索, 可解释性, 音乐]
categories: [论文速递]
description: "在从 XMIDI 抽出的 6,000 首并清洗至 5,951 首 MIDI 中，LightGBM 以 63 个可解释特征达到 0.446 准确率和 0.449 宏 F1，高于仅用流派的 0.134 宏 F1，但 893 首测试集、较宽置信区间、未检出的移调或改谱重复以及单一整曲标签限制了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28653"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用 63 个可解释 MIDI 特征识别 11 类音乐情绪：主结果、特征组消融与流派泛化边界"
paper_digest_original_title: "Music Emotion Recognition Using Interpretable MIDI Features: An Empirical Study of 6,000 XMIDI Files"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28653v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28653v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28653v1.pdf"
paper_digest_version_manifest_sha256: "ade56d761aed7d6625148d15c153ef98fc6cfca6db729dc88758080332c3ec6e"
paper_digest_primary_task: "声音感知情感估计"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-affect-estimation","label":"声音感知情感估计"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"scientific_topic","id":"scientific_topic.music-information","label":"音乐信息检索"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"signal","id":"signal.music","label":"音乐"}]
paper_digest_primary_method: "统计分析"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在从 XMIDI 抽出的 6,000 首并清洗至 5,951 首 MIDI 中，LightGBM 以 63 个可解释特征达到 0.446 准确率和 0.449 宏 F1，高于仅用流派的 0.134 宏 F1，但 893 首测试集、较宽置信区间、未检出的移调或改谱重复以及单一整曲标签限制了结论外推。"
paper_digest_reader_sections: [{"heading":"MIDI 符号记录为何能承载情绪识别，以及本研究要分开的 11 类标签","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定种子抽样、逐步清洗与从一首 MIDI 到单个情绪标签的流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"训练、验证、测试三向划分与四类分类器的职责边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"11 类情绪主结果：LightGBM 的宏 F1 优势、成对检验与逐类召回","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"特征组增量消融：乐器与和声的增益、单种子边界及解释限制","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未见流派泛化、价态与唤醒难易及调式关联的适用边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"样本、去重与跨流派设置限制下，这组结果能支持什么结论","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Mountain Top University, Ibafo, Ogun State, Nigeria"],"name":"Abiola Mayokun Aderoju"},{"affiliations":["Mountain Top University, Ibafo, Ogun State, Nigeria"],"name":"Great Linus Etim"},{"affiliations":["Federal University of Technology, Akure, Ondo State, Nigeria"],"name":"Adekunle Oyewumi Ojewande"},{"affiliations":["Mountain Top University, Ibafo, Ogun State, Nigeria"],"name":"Mba Obasi Odim"}]
paper_digest_abstract_sha256: "d463c9063963452bbe37ba00a9abe211d6315f1a917fe3f0cc1f199925aaf444"
paper_digest_sidecars: {"citation.bib":{"sha256":"adf9d7b891fcc9bccf16857d84c6ad1931d4cd02dd653eec7c4500334aafe701","url":"/audio-research-portal/client/papers/2026-12-18/2612-28653/citation.bib"},"citation.json":{"sha256":"ed1337ad18ef1df25c65b85294f78c55007cf748263572aa1053c9d3b86b12e7","url":"/audio-research-portal/client/papers/2026-12-18/2612-28653/citation.json"},"citation.ris":{"sha256":"b6ac3c96b581fffc26ed303fcdc7a1788856ee819083ef2b4f7f3695dd255799","url":"/audio-research-portal/client/papers/2026-12-18/2612-28653/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"99e76826ff8d0687abdb945c64527a670abc7a97909910b259627063ae1c8a29","url":"/audio-research-portal/client/papers/2026-12-18/2612-28653/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "62bd58c04e4f3ae6c5d533eeb70384900f502a3dcc3bb0cc1087d2b3aac50472"
paper_digest_api_reader_plan_sha256: "13e8f0fd066ebd90233fbbfef12f4cb1d83f619194f7ffb969e03ba410a70168"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9c4a6d0ff521fedaebd916a565f6c26cd321e74b082ef882362e2d6b3cdaaaf2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0109f9afbf206474bea0a2a977af3e8cdf008d6a2472dbdb4938cffd20789332"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "94afc662ac9faec641c7bf4c70aba296de18bc57e4f150de2cb8d0723e34d7ca"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e41de6a8911a9ecd98de4cf6bd30e0a5cff199647ede468591be619ffab085ad"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用 63 个可解释 MIDI 特征识别 11 类音乐情绪：主结果、特征组消融与流派泛化边界

> 英文题目：*[Music Emotion Recognition Using Interpretable MIDI Features: An Empirical Study of 6,000 XMIDI Files](https://arxiv.org/abs/2612.28653v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)
- **科学主题**：[音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.0/10** | 创新 5.8/10 | 技术严谨 6.8/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.0/10


## 👥 作者与机构

- Abiola Mayokun Aderoju：Mountain Top University, Ibafo, Ogun State, Nigeria
- Great Linus Etim：Mountain Top University, Ibafo, Ogun State, Nigeria
- Adekunle Oyewumi Ojewande：Federal University of Technology, Akure, Ondo State, Nigeria
- Mba Obasi Odim：Mountain Top University, Ibafo, Ogun State, Nigeria

## 📌 核心摘要

**问题与瓶颈：** 音乐情绪识别的任务是对给定的一首音乐预测其情绪，本文的输入是乐器数字接口（Musical Instrument Digital Interface，MIDI）文件中的音高、起音、时值、力度和乐器事件，输出为 11 种整曲情绪标签之一，可用于音乐推荐、配乐选择和按情绪生成音乐。录音模型依赖的声学统计与音乐人常用的调性、和声、节奏和配器并不总对应，预测依据较难追踪；MIDI 则直接记录这些内容，使相关线索可以计算。既有 MIDI 情绪研究常限于数百首钢琴曲；XMIDI 虽含 108,023 个带标签文件，整库试验又慢且不便于提前发现流程错误，因此可先用随机样本核对方法并考察未见曲风。

**核心思路与方法架构：** 作者从 XMIDI 随机抽取 6,000 个文件，清除过短文件、标签冲突副本并完成两级去重后保留 5,951 首，再按情绪与曲风联合分层划分为 4,165、893 和 893 首训练、验证与测试集。缺失值填补、偏态变换和标准化只依据训练集拟合；随后从每首 MIDI 的非鼓音符、调性轮廓、最高声部旋律、和声采样点、节奏与配器计算 63 个可解释特征。同一划分上比较逻辑回归、随机森林、多层感知机和 LightGBM，均使用类别权重，以验证集选参并控制部分模型的停止时机，测试集只用于最终评估；另设始终预测最常见情绪与仅依据曲风两个基线。

**关键实验与核心代价：** LightGBM 在测试集上达到准确率 44.6% 与宏平均 F1 0.449，高于两个基线；随机森林的宏平均 F1 为 0.403 ± 0.004，原文报告二者差值为 0.045（95% 区间 0.013 至 0.081），但 McNemar 检验经 Holm 校正后 p = 0.43，总正确数差异不显著。向基础特征加入乐器组与和声组的增益最大，分别为 +0.085 和 +0.076，但两者区间重叠；反向删除乐器组时分值由 0.445 降至 0.391。留出整类曲风重训后，LightGBM 保留宏平均 F1 的 86.4%（95% 区间 78.2% 至 96.5%），各模型的下降经校正后均不显著，但宽区间不能证明没有损失。高、低唤醒度二分类准确率为 82.1%、宏平均 F1 为 0.817，比 11 类情绪容易；效价分类准确率为 82.9%、宏平均 F1 为 0.723，但约 81% 的样本为正效价，须防多数类造成的高准确率。安静类仅 26% 被正确识别，却有 41% 被判为悲伤；happy 等积极类别的混淆也表明共同效价或唤醒水平下细分情绪仍困难。

**适用边界与深读导览：** 这些结果只直接适用于带 XMIDI 标签的整曲符号 MIDI 分类，不能外推到录音波形或其他数据集合；移调、重新编配的副本可能逃避去重，曲内情绪变化也会被单一整曲标签和全局平均特征掩盖。留出曲风实验的模型设置与标准化仍参考六种曲风，可能低估损失；测试集只有 893 首，多数模型仅使用两个随机种子，效价与唤醒度归属含作者判断，且分析代码不公开。论文未报告模型参数量、硬件、训练耗时或部署时延，因此应把结论视为单一数据集上的初步实证证据；深读时重点核对宏平均 F1、平衡准确率与 McNemar 总正确数检验的不同口径，以及留出曲风时保留率的区间对泛化范围的限制。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### MIDI 符号记录为何能承载情绪识别，以及本研究要分开的 11 类标签

音乐情绪识别要预测一首作品所表达的情绪，可用于音乐推荐、影视配乐和按指定心情生成音乐。录音波形上的声学特征能帮助预测，而乐手描述音乐常用的音符、调式、和声与节奏，在 MIDI 事件中可以直接测量。MIDI 文件保存音高、起音时刻、时值、力度、乐器和鼓轨，因而可以构造具有音乐含义的特征，并让分类器把判断对应到可解释的音乐属性。本文分析这类符号记录，评价对象是 MIDI 事件与情绪标签的对应关系；音质或听感评分属于另一类评价。

可用数据规模是长期瓶颈。原文举例说 EMOPIA 只有 387 首钢琴曲，而 XMIDI 有 108,023 个带情绪和流派标签的 MIDI 文件。对全部数据反复试验成本高，错误也可能到分析结束才暴露，因此作者用固定随机种子抽取 6,000 首做实证研究。抽样、清理和去重后留下 5,951 首，覆盖 11 种情绪与 6 个流派；类别并不均衡，例如兴奋类有 1,184 首，而壮丽类只有 135 首。

研究问题有三项：在 11 类标签上，可解释 MIDI 特征能否胜过简单规则基线；哪几组特征带来最大增量；某流派完全未进入训练时性能还能保留多少。任务方向是一首作品的特征向量前向判到一个情绪标签。四个学习模型各自训练并比较，分别给出结果。文章还按流派留一和价态—唤醒度映射开展后续分析，使主要结果能与规则基线、组间增量及迁移条件逐项对照。

对语音、音乐或音频方向的研究生，这项工作的价值在于展示一种端到端但非神经的符号音乐路线：音符事件先变成数值特征，再进入表格分类器。输入单位是一首曲目的 63 维特征向量，处理链从 MIDI 事件解析开始，经特征计算进入表格分类器。阅读结果时尤其要分清类别等权的宏 F1、按曲目计数的准确率、跨流派留一验证以及重复文件可能造成的泄漏，因为这些口径会改变同一批预测所呈现的强弱。

### 固定种子抽样、逐步清洗与从一首 MIDI 到单个情绪标签的流程

#### 数据抽选与去重规则

XMIDI 的每个文件名给出一个情绪标签和一个流派标签，作者从 108,023 个文件中固定种子随机取 6,000 个。11 种情绪对应愤怒、兴奋、恐惧、滑稽、快乐、慵懒、壮丽、安静、浪漫、悲伤和温暖；6 个流派为古典、乡村、爵士、流行、摇滚和传统。清理先删去有音高音符少于 10 个或时长少于 2 s 的文件，再处理冲突标签、字节级重复和同音符重复。

清理按原文顺序先处理过短文件，再删除标签冲突副本，随后分别做字节级和音符级去重。每一步移除数量与剩余数量如下，起始随机样本为 6,000 首，最终保留 5,951 首；这些计数均指文件数，63 才是特征数，原表没有另给比例或置信区间。

| Step | Files removed | Files left |
| --- | --- | --- |
| Random sample | – | 6,000 |
| Fewer than 10 pitched notes or shorter than 2 s | 2 | 5,998 |
| Copies with conflicting labels | 27 | 5,971 |
| Byte-identical files | 13 | 5,958 |
| Files with identical notes | 7 | 5,951 |

冲突标签的 27 个文件被删除，原因是同一作品的副本带有不同标签，正确情绪难以确定。字节级查重用 MD5 哈希识别完全相同的文件；音符级查重只看有音高音符的音高与起音时刻，并把起音时刻取整到 10 ms，因此还能发现轨道顺序、响度、音符时值或乐器不同而音高与时间相同的副本。移调或改谱会改变音符骨架，这些版本仍可能留在最终数据中；若它们落在训练集和测试集两侧，分数会偏高。

#### 符号事件到 63 维表格向量

每首文件由专门解析器读入，鼓音符单独计数；音高、调性、和声或旋律统计只使用有音高音符。旋律定义为每个起音时刻最高的音；和声在曲中均匀分布的观察点测量，每首最多 400 个点。最终一首曲子得到一个 63 维数值向量，涵盖基本统计、调性、和声、节奏、旋律与响度、乐器六组。特征包括时长与密度等连续量、音符和轨道等计数、乐器份额等比例，以及调式或拍号指示等二值量。

特征抽取直接从 MIDI 事件计算，时值以秒计，起音位置取整到 10 ms。得到 63 维向量后，缺失值填补、偏态特征对数变换和标准化都使用训练数据统计量，再把同一规则用于验证和测试曲目。这个方向从文件到特征再到分类器分数；处理链的输入是 MIDI 事件表，输出是表格特征向量。

### 训练、验证、测试三向划分与四类分类器的职责边界

#### 防泄漏的三向划分与预处理

5,951 首作品按情绪和流派联合分层，划分为训练集 4,165 首、验证集 893 首和测试集 893 首，使三个集合具有相近的情绪与流派混合比例。联合分层同时约束情绪和流派，使各集合中两类标签的搭配尽量接近，并把总体情绪比例作为共同约束。缺失值用训练集中位数填补，明显偏态的特征做对数变换，再按训练集的均值和标准差标准化。这三步的统计量都只从训练集估计，随后以同一套数值处理验证集和测试集，从而避免验证和测试样本改变填补值、变换参数或标准化尺度。验证集用来在三四个选项的小网格中选设置，并为 LightGBM 和多层感知机决定何时停止训练；测试集留作最终评估。

所有分类器都使用类别权重，以减轻稀有情绪被忽略的问题。类别权重作用于训练损失，使稀有类别的误差在拟合中占更大分量，验证、测试样本的输入特征和基线预测规则保持原样。训练阶段更新的是相应分类器的参数，预处理统计量建立在训练集上，验证集反馈用于选设置和早停，测试集用于最终报告。设置确定后，训练在训练集上完成，最终在测试集上报告结果。本文采用表格分类流程，核心边界是三个集合的用途隔离。

#### 四类模型、规则基线与推理路径

原文最终采用的设置是：逻辑回归的 C = 1；随机森林 100 棵树、不限深度、每个叶节点至少有 1 个样本；LightGBM 学习率 0.05、63 个叶节点、每个叶节点至少有 20 个样本；多层感知机隐层依次 512、256、128 个单元，丢弃率 0.4。原文未给出更细的搜索范围或早停轮数。除逻辑回归只训练一次外，其余模型使用 2 个随机种子，用于观察训练波动；训练集、验证集和测试集的划分保持一致，验证网格每种模型只有三四个候选设置。

两个非学习基线分别是始终预测最常见情绪，以及只依据流派标签预测情绪。基线给出一条不利用 63 维特征的参照：第一个基线忽略输入内容，第二个基线使用流派标签作为输入。对一首未见曲目，推理路径是把 MIDI 解析为 63 维向量，用训练集统计量做同样的预处理，再由某一个分类器给出 11 类分数并取预测标签。四个学习模型各自输出并单独取标签；原文报道停在离线评估，推理流程由特征解析、预处理和分类器打分组成。

### 11 类情绪主结果：LightGBM 的宏 F1 优势、成对检验与逐类召回

#### 总体指标、基线与成对检验

主实验固定使用 893 首测试集，以宏 F1 为主要指标并同时报告准确率。宏 F1 先为 11 种情绪各算一类 F1，再等权平均，所以少数类与大类在汇总中权重相同；准确率按 893 首逐一计对错，常见类占比会自然抬高它。95% 置信区间由测试集的 300 次自助重采样、使用第一随机种子的预测得到；模型间用配对自助比较宏 F1，并用 McNemar 检验比较逐曲正确数，p 值再经 Holm 法作多重比较校正。

四个学习模型和两条规则基线共享同一测试集与同一套 63 维输入。下表的准确率与宏 F1 均为 0 至 1 的比例，± 号后为 2 个随机种子之间的标准差；逻辑回归只训练一次，故表中该行没有种子离散项，自助置信区间也反映测试曲抽样。

| Model | Accuracy | Macro F1 |
| --- | --- | --- |
| Most common emotion | 0.199 | 0.030 |
| Genre only | 0.213 | 0.134 |
| Logistic regression | 0.401 | 0.402 |
| Random forest | 0.427 ± 0.007 | 0.403 ± 0.004 |
| Multilayer perceptron | 0.405 ± 0.025 | 0.411 ± 0.028 |
| LightGBM | 0.446 ± 0.000 | 0.449 ± 0.006 |

从表内数值看，LightGBM 的 0.446 准确率和 0.449 宏 F1 在所列模型中最高，而“最常见情绪” 基线只有 0.199 和 0.030，“仅用流派” 基线为 0.213 和 0.134。逻辑回归为 0.401 和 0.402，随机森林为 0.427 ± 0.007 和 0.403 ± 0.004，多层感知机为 0.405 ± 0.025 和 0.411 ± 0.028；四个学习模型都高于两条规则基线。

LightGBM 相对随机森林的宏 F1 差为 0.045，95% 置信区间为 0.013 至 0.081；McNemar 对逐曲正确数的检验经 Holm 校正后 p = 0.43，逐曲差异未达到显著水平。两项检验关注不同层面：宏 F1 按情绪类别等权，若干稀有类改善就能明显抬升；McNemar 按曲目计数，由常见情绪支配。平衡准确率也给出同一方向，LightGBM 为 0.456、随机森林为 0.390，比总体准确率 0.446 与 0.427 的差距更宽，因此相对顺序取决于所选指标，仍属不确定。

#### 逐情绪召回和错误去向

总体宏 F1 会掩盖类别间差异，逐类召回能看出 LightGBM 在哪些情绪上较稳、哪些标签彼此靠得太近。以下条形对应 893 首测试集上的逐情绪召回率，横轴按百分比表示；图注标注到模型、测试集和召回指标，随机种子与置信区间属于图外信息。

![原论文 Figure 2：Recall of LightGBM for each emotion on the test set.](/audio-research-portal/images/papers/2612.28653/figure-2-11e5dbe8564492f3.png)

*论文图 2：LightGBM 在 893 首测试曲上对 11 种情绪的逐类召回率横向条形图（原论文 Figure 2）。*

类别轴上的结果为：慵懒 57%、愤怒 56%、兴奋 55%、壮丽 52%、恐惧 50%、浪漫和悲伤各 45%、滑稽 39%、温暖 36%、快乐 34%、安静 26%。其中慵懒、愤怒和兴奋位列前三，安静最低。测试集中壮丽类只有约 20 首，因此 52% 这一条的抽样波动会很大；图上以条长呈现点估计，相邻类别的差异是否稳定需要误差条或区间支持。

作者报告，安静曲目只有 26% 被判为安静，却有 41% 被判为悲伤、12% 被判为温暖；三者唤醒度都偏低，音符密度和音符时值等统计可能接近，而且安静类全数据只有 222 首。快乐类全数据有 783 首、召回 34%，其误判去向包括兴奋 25%、温暖 17% 和浪漫 16%，均在正价态一侧，作者据此推测特征捕捉到了正向色彩，却难以细分相近的正情绪。

这些去向描述的是预测与数据集标签之间的关联，因果解释需要进一步证据。每首作品只有一个整曲标签时，段落从平静进入激昂的变化也会被平均进同一组特征，部分“错误” 可能对应作品的另一段情绪。

### 特征组增量消融：乐器与和声的增益、单种子边界及解释限制

#### 逐组加入基本特征的分数

第二个研究问题用增量消融回答：固定 LightGBM，在 27 项基本特征上每次只加入另一个特征组并重新训练，比较同一测试集上的宏 F1。这里改变的是输入列集合，每个方案是一个重新训练的 LightGBM；结果取第一随机种子，图中呈现点估计。

![原论文 Figure 1：Test macro F1 of LightGBM when one feature group is added to the 27 basic features (first seed).](/audio-research-portal/images/papers/2612.28653/figure-1-96b0c2337fce6755.png)

*论文图 1：单次随机种子下 LightGBM 在 27 项基本特征上逐组加入其他特征后的测试宏 F1 横向条形图（原论文 Figure 1）。*

横向条形图的横轴为测试宏 F1，刻度从 0.0 至 0.5。基本组为 0.310；只加入旋律与响度后为 0.338，加入调性为 0.347，加入节奏为 0.359，加入和声为 0.385，加入乐器为 0.395，全部 63 项特征为 0.445。和声与乐器两条以蓝色画出，其余为灰色；原图将蓝色用于突出这两条，显著性判断以原文的区间说明为准。五个单组加入方案都高于基本组，单项加入时乐器条末最高、和声次之。

正文报告乐器与和声相对基本组分别增加 0.085 和 0.076，同时明确说两者的置信区间相互重叠，因此组间排序仍不确定。全部 63 项的 0.445 属于“全部特征” 这一层级，与“基本组加单一特征组” 的比较条件不同；该数值取第一随机种子，而主结果表中的 0.449 ± 0.006 是两粒种子均值，两个数值各有其比较语境。

#### 反向删减、单个特征与解释限制

另一项反向删减实验从全部特征中拿掉乐器组，LightGBM 宏 F1 从 0.445 降到 0.391，是原文报告的最大损失，与正向加入时的方向一致。单个特征中，平均音符时长的组间效应量最大，ε² = 0.352；在流派内部计算仍为 0.363，作者据此认为它不太可能完全由流派差异解释。效应量衡量情绪组间的分布分离，与单特征给分类器带来的准确率增量属于不同量。

解释需要停在关联层面。原文提醒，MIDI 文件里的乐器既可能反映情绪，也可能反映 MIDI 的制作者或来源；因此乐器组得分高更适合解释为数据关联，因果判断需要额外证据。和声与乐器的区间重叠、增量图取第一随机种子、缺少跨曲库复验，都使组间排序保持谨慎。

### 未见流派泛化、价态与唤醒难易及调式关联的适用边界

#### 留一流派重训与相同测试曲比较

为检验跨流派泛化，作者依次留出 6 个流派中的一个：把该流派的全部曲目从训练集和验证集中移除，用其余 5 个流派重训，再在同一批留出流派的测试曲上评估。每个流派分别计算宏 F1，再对 6 个流派求平均；评估时与主实验模型在同一批测试曲上的结果比较，所以两次条件改变的是训练数据，测试曲保持一致。模型设置和特征缩放沿用已见过全部 6 个流派的主实验，留出流派的信息在设置阶段已经出现，因此该实验对应较温和的跨流派泛化检验。

下表列出四个学习模型在含该流派训练与留出该流派时的平均宏 F1，以及未见值占已见值的保留百分比和 95% 置信区间。均值按流派分别计算，与主结果表的整体 0.449 属于不同汇总层级。

| Model | Seen | Unseen | Retained (95% CI) |
| --- | --- | --- | --- |
| Logistic regression | 0.338 | 0.298 | 88.1% (80.8 to 96.4) |
| Random forest | 0.326 | 0.269 | 82.6% (72.5 to 93.1) |
| Multilayer perceptron | 0.332 | 0.306 | 92.3% (83.7 to 102.0) |
| LightGBM | 0.386 | 0.332 | 86.4% (78.2 to 96.5) |

表内四个模型的未见列都低于对应已见列：逻辑回归从 0.338 降到 0.298，保留 88.1%；随机森林从 0.326 降到 0.269，保留 82.6%；多层感知机从 0.332 降到 0.306，保留 92.3%；LightGBM 从 0.386 降到 0.332，保留 86.4%。保留率的含义是未见分数除以已见分数，100% 表示没有损失，表示的是两类条件的相对保持程度。

Holm 校正后，这些下降均未达到显著性，p 值均不低于 0.09；宽置信区间允许中等损失存在。LightGBM 的保留区间为 78.2% 至 96.5%，与约 4% 至 22% 的损失相容；多层感知机上限为 102.0%，说明数据与两条件性能相当相容，结论仍限于相等或较低。区间只反映测试曲目选择，重训波动在其外。

#### 价态、唤醒度与大小调分布

价态表示从不愉快到愉快，唤醒度表示从平静到有活力。作者按 Russell 模型把 11 种情绪粗分到四个象限，再分别训练价态和唤醒度二分类模型；这项分析给出的是粗粒度情感维度，11 类标签仍用于前三节。

下表同时给出四象限中的情绪和作品数；四行作品数相加为 5,951 首，与清洗后的总样本一致。壮丽被作者判为正价态、高唤醒，慵懒被判为正价态、低唤醒，这两项包含主观判断，映射由作者设定。

| Valence | Arousal | Emotions | Pieces |
| --- | --- | --- | --- |
| Positive | High | Exciting, happy, funny, magnificent | 2,783 |
| Negative | High | Angry, fear | 656 |
| Negative | Low | Sad | 500 |
| Positive | Low | Warm, romantic, quiet, lazy | 2,012 |

按这个映射训练后，LightGBM 区分高唤醒与低唤醒的准确率为 82.1%，宏 F1 为 0.817，而测试曲中高唤醒占 58%。区分正负价态的准确率为 82.9%，宏 F1 为 0.723；正价态约占 81%，所以单看准确率只比始终预测正价态高不到 2 个百分点，宏 F1 才揭示出两类并不均衡。唤醒度较容易区分有较清楚证据，价态则需连同多数类占比一起解读。

大小调分布也呈描述性关联：大调在浪漫类中占 87.0%、快乐类中占 82.8%，在愤怒类中占 51.2%、恐惧类中占 47.4%。这与既有音乐心理学发现方向一致；该表格统计支持调式与情绪标签的关联，因果方向需要实验或理论支持，制作来源或流派混合等因素也可能解释这一关联。

### 样本、去重与跨流派设置限制下，这组结果能支持什么结论

#### 样本、种子与潜在重复导致的精度边界

最终样本 5,951 首约占 XMIDI 108,023 首的 6%，测试集只有 893 首，除逻辑回归外多数模型只训练 2 个随机种子。置信区间因此较宽；自助重采样反映测试曲抽样，重训波动由多种子另行粗略观察。精确重复文件已移除；移调或改谱副本仍可能保留，若它们落在训练与测试两侧，当前分数可能偏高。

跨流派实验沿用了主实验确定的设置与缩放，留出流派的信息在设置阶段已经出现，性能损失可能被低估。所有结果来自单一数据集；单一整曲情绪标签还会把段落变化混在一起，特征平均值难以分辨平静开头与激昂副歌。未来若采用分段标签、多情绪标签或价态与唤醒度随时间的轨迹，就可能区分这些情形。

#### 指标解释、部署条件与资源状态

论文的分数全部是模型预测与 XMIDI 给定标签的一致程度；人工听测、听众规模和听感一致性属于另一类评价，本文报告限于符号标签。因此 0.449 宏 F1 说明特征对数据集标签有预测信息，其外推还需经过听测以及录音噪声、混响、压缩失真和跨语言文化差异等条件检验。

研究对象是整首符号 MIDI；原文未披露单曲特征提取时间、延迟、吞吐、内存或硬件，部署结论因而限于离线表格分类。若要进入在线流式、检索系统或移动端，需要补测实时提取与硬件需求。工程上较稳妥的结论是：表格特征上的 LightGBM 数值较强，但必须在本方数据上重新验证、清除移调与改谱副本，并把宏 F1 与准确率分开报告；乐器组的高贡献可用于排查线索，作为情绪原因的结论仍需额外证据。

资源方面，原文声明 XMIDI 数据集由原作者免费提供并给出 GitHub 地址，现有证据尚不足以确认该链接当前可达；代码可向通讯作者申请，模型权重、推理包或在线演示的下载方式在原文中尚待说明。作者称已把方法用于完整 XMIDI 集合并会另行报告，该后续实验的结果尚待另文披露，本文结论仍基于抽样。

综合三项问题：在抽样数据内，可解释 MIDI 特征确实优于只看流派；乐器与和声相对基本特征带来较大增量，但区间重叠且受第一随机种子限制；未见流派平均保留约 80% 上下，样本尚不足以区分小幅下降与无下降。因此这是一项有信息量的初步实证，跨曲库或生产系统结论仍需后续验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：研究对象为符号 MIDI，没有音频采样率、声道、帧长或步长、码率。音符起音时刻按 10 ms 取整；和声在每个文件中取最多 400 个等距观察点。原文未披露波形处理、流式分块或 RTF（实时因子）。
- **训练与评测数据**：从 XMIDI 的 108,023 个文件中固定种子随机抽取 6,000 首，清洗后为 5,951 首，覆盖 11 种情绪和 6 个流派；按情绪与流派联合分层划为训练 4,165 首、验证 893 首、测试 893 首。
- **算力与训练耗时**：原文未披露训练或推理所用硬件型号、数量、训练步数、耗时与能耗。
- **核心超参数与配置**：逻辑回归 C = 1；随机森林 100 棵树、不限深度、每叶至少 1 个样本；LightGBM 学习率 0.05、63 个叶节点、每叶至少 20 个样本；多层感知机隐层 512、256、128 个单元，丢弃率 0.4。所有模型使用类别权重；设置由验证集小网格选择；除逻辑回归训练一次外，其余使用两个随机种子。
- **推理速度与部署开销**：论文只报告测试集准确率和宏 F1，未披露单曲特征提取耗时、推理延迟、吞吐、内存或显存占用；模型输入是 63 维表格特征而非流式音频。
- **开源产物与协议状态**：原文声明 XMIDI 数据集由其原作者免费提供并给出 GitHub 地址，但当前可达性未获确认；代码目前不公开，可向通讯作者申请；原文未提供模型权重、推理包或在线演示。
- **附录与补充材料要点**：所给材料含附录 A，定义 63 项特征；附录说明旋律取每个起音时刻的最高音，和声在每首 20 至 400 个等距点观测，音符超过 40,000 个时最多取 200 点，起音时刻取整到 10 ms。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.28653v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：明确给出 63 项音乐含义特征的定义、仅用训练集拟合的预处理、双哈希去重和按情绪与曲风联合分层划分，流程可核对。

- 核心优势：在 893 首测试曲上，LightGBM 的准确率 0.446、宏平均 F1 0.449 高于两个简单基线，但 McNemar 总正确数检验相对随机森林不显著，不能宣称全指标最优。

- 核心优势：提供逐组特征添加、删除乐器组反向核对、混淆分析及留一曲风重训，并用 Holm 校正和区间报告保留率，证据呈现较完整。

- 主要短板：测试集仅 893 首且多数模型仅两个随机种子，留一曲风的区间较宽且下降不显著，无法排除实质退化；同时缺少 MidiBERT、MusicBERT 等强预训练基线及跨数据集验证。

- 主要短板：留一曲风实验沿用六种曲风齐全时选出的设置与标准化，可能低估泛化损失；乐器组贡献也可能反映制作者或来源差异，不能作因果解释。

- 主要短板：分析代码不公开，且类别权重公式、选参网格、早停规则、优化器与训练轮数等关键复现细节缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
