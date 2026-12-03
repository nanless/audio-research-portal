---
title: "UTMOST: A Multi-Task Model for Assessing Emotional Speech Synthesis"
date: 2026-12-02
draft: false
tags: [语音质量评估, 语音情感识别, 多任务学习, 语音]
categories: [论文速递]
description: "UTMOST 以单个多任务模型同时预测质量、情感相似度、效价、唤醒度、优势度与感知情感类别，在 VoiceMOS 2026 第二赛道评测集上以 0.785 与 0.758 的 utterance 级排序相关取得两项第一，单模型以微小损失保留集成性能，但 system 级仅列第五且跨域表现随语料明显变化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.00824"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用一个模型同时预测情感语音的质量与情感相似度"
paper_digest_original_title: "UTMOST: A Multi-Task Model for Assessing Emotional Speech Synthesis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.00824v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.00824v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.00824v1.pdf"
paper_digest_primary_task: "语音质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "多任务学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "UTMOST 以单个多任务模型同时预测质量、情感相似度、效价、唤醒度、优势度与感知情感类别，在 VoiceMOS 2026 第二赛道评测集上以 0.785 与 0.758 的 utterance 级排序相关取得两项第一，单模型以微小损失保留集成性能，但 system 级仅列第五且跨域表现随语料明显变化。"
paper_digest_reader_sections: [{"heading":"情感语音合成为何需要同时预测质量与情感相似度","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"T02 多模型集成与 UTMOST 单模型如何共享声学表征","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"听众相关建模与类别条件如何支撑相似度预测","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"七项加权目标与按语音来源划分的训练流程","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"挑战赛排序领先与跨语料泛化的收益代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪些组件真正影响排序与听众平均数量的作用","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Joonyong Park"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hounsu Kim"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yoonjeong Park"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ryota Kawamatsu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wataru Nakata"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuki Saito"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Satoru Fukayama"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "f61ec810f35b4efe07a01b932021dcb442477645d2c984cdb3418f871a5166e6"
paper_digest_sidecars: {"citation.bib":{"sha256":"c2b50bd1a5e8925069621cf231bc09f8cde56b943d00757bbb076057e6f52637","url":"/audio-research-portal/client/papers/2026-12-02/2612-00824/citation.bib"},"citation.json":{"sha256":"38c9d2d023923e161d42b101db7412d40cd30e671c321558199ae12643563bde","url":"/audio-research-portal/client/papers/2026-12-02/2612-00824/citation.json"},"citation.ris":{"sha256":"e8b2a774c6aaa8e5ce3cd5104fc1c54b4f6488228b9b1dd6f5d28a7dfdee7394","url":"/audio-research-portal/client/papers/2026-12-02/2612-00824/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bc559a779b1d81482a24ddcb99a381823f86868a007e30d3e01321c306ac315e","url":"/audio-research-portal/client/papers/2026-12-02/2612-00824/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f080d8542422b7591c6e0ac337ff59bc7481af032e12349b6c393f25440a493c"
paper_digest_api_reader_plan_sha256: "bc8fcf9edf854cd231446408d3e01fb8a6591c9ecd3c45738a8bda5b3db73f9e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d8c1e7516b3cc6c16eef7163395386db02169d2724271bb5cdf0db9f5f10759d"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "1ccbc86dfb32ce4a42dfb535c7fb89428d86878f02eac2870066293953ffc225"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "32ab2e61ec9ad6a98807466165e6bf151ba9a64d9727ad4228dadd4a94f514f3"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "11fa0ee712f07ee82f6eb00467b42be494dcd7107997123a0543905f734b6966"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用一个模型同时预测情感语音的质量与情感相似度

> 英文题目：*[UTMOST: A Multi-Task Model for Assessing Emotional Speech Synthesis](https://arxiv.org/abs/2612.00824v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Joonyong Park：机构信息未能在本次解析中与作者逐人可靠绑定
- Hounsu Kim：机构信息未能在本次解析中与作者逐人可靠绑定
- Yoonjeong Park：机构信息未能在本次解析中与作者逐人可靠绑定
- Ryota Kawamatsu：机构信息未能在本次解析中与作者逐人可靠绑定
- Wataru Nakata：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuki Saito：机构信息未能在本次解析中与作者逐人可靠绑定
- Satoru Fukayama：机构信息未能在本次解析中与作者逐人可靠绑定
- Juhan Nam：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 情感语音合成的主观评价需要同时回答两件事，语音质量好不好，以及语音与指定情感有多像。输入是待评语音波形与 5 种指定情感之一，输出是 1-5 分的质量平均意见分（mean opinion score, MOS）与情感相似度平均意见分，还有效价、唤醒度、优势度与感知情感类别。现有 MOS 预测器主要为中性合成语音训练，做法是从频谱特征回归或微调自监督编码器加线性头，代表路线包括 MOSNet、SSL-MOS、UTMOS 与 UTMOSv2，另有面向退化自然语音的 NISQA 与 DNSMOS。语音情感识别模型多在表演或自然人声上训练类别或维度，没有合成伪影与指定情感标签，因而无法预测与指定情感的匹配程度。不同听音测试的听者群与条件不同，分数不可直接比较，频繁依赖人工听测也不现实。

**核心思路与方法架构：** 与最接近的单任务微调基线相比，本文增量是保留共享声学表示，同时增加指定情感嵌入与感知类别分支对情感相似度分支的条件化，并用听者相关多任务损失联合训练 6 个输出。单条样本的流向是波形进入可微调的 WavLM Large 编码器，末层隐状态经双向长短期记忆网络得到 512 维帧级共享表示，再与 64 维听者嵌入、32 维指定情感嵌入及类别分支信息拼接，由情感相似度分支的单层双向长短期记忆网络与多层感知机输出 1-5 分帧级分数并对非填充帧平均。质量分支采用同样听者条件结构，类别分支用 5 路 sigmoid 输出选择概率，另有 3 路回归输出效价、唤醒度与优势度。冻结的 UTMOS22-Strong 提供 1,025 维话语级侧特征并投影为 64 维后拼入共享链路，WavLM 与后继网络参与更新，侧特征抽取器保持冻结。推理时对 64 个训练听者标识取平均以估计平均意见分，属于离线话语级预测。这一设计直接回应训练标签分析，情感相似度与类别匹配率的话语级斯皮尔曼等级相关系数高达 0.91，控制匹配率后情感相似度与质量仍保留 0.36 的偏秩相关，故同时需要类别表示与声学信息。

**关键实验与核心代价：** 主基准是 VoiceMOS Challenge 2026 Track 2 评测集 2,731 个话语与 14 个语音源，指标为斯皮尔曼等级相关系数（Spearman's rank correlation coefficient, SRCC）、线性相关系数（linear correlation coefficient, LCC）、均方误差（mean squared error, MSE）与肯德尔等级相关系数（Kendall's rank correlation coefficient, KTAU）。T02 话语级质量 SRCC 为 0.785，高于官方基线 B02 的 0.609，情感相似度 SRCC 为 0.758，高于基线的 0.347，效价、唤醒度、优势度分别为 0.721、0.779 与 0.693，类别误差（category error, CAT error）为 0.150，低于基线的 0.220。统一单模型 UTMOST 对应 6 项为 0.783、0.752、0.735、0.774、0.696 与 0.153，与多模型集成的差距经配对自助法检验在质量上包含零，在情感相似度上为小幅下降。外部比较中 UTMOST 在挑战开发集质量 SRCC 为 0.710，高于 SHEET-8 的 0.436，但在 BC23 法语合成与 SingMOS 歌唱等语料上相对名次下降。关键消融显示去掉 Sphere9 头、改用 SmoothL1 情感损失或去掉类别条件后质量与情感相似度变化不超过 0.005 且区间覆盖零，仅训练质量分支使质量 SRCC 从 0.783 变为 0.774。最显著代价是集成复杂度与参数量，单模型可训练参数为 321.9M 个，Base+ 家族为 100.0M 个，且原文未披露真实延迟或吞吐测量。

**适用边界与深读导览：** 结论成立前提是美式英语听者、5 种情感、10 个训练源与 ESD 测试划分文本的特定分布，训练集不含 DailyTalk 对话语音，仅开发集与评测集含 DailyTalk 自然对话及基于其合成的对话语音。中性情感子集样本最少且情感相似度标签标准差最低，话语级排序也最低。未覆盖场景包括新合成系统、新语言、新听者群与实时部署，系统级仅 14 个源的排序竞争力不足，跨家族混合分数依赖被评集合均值方差而不具备单句校准意义。发布地址已在摘要和引言给出，未提及在线演示。欲深究损失权重、排序损失与 Sphere9 退火及听者平均数影响，可查阅下方方法与实验章节对应公式与表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/sarulab-speech/UTMOST> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 情感语音合成为何需要同时预测质量与情感相似度

合成语音的感知质量常用平均意见分听测来衡量，但组织听测需要招募听众、设计语料与统计分析，难以支撑语音合成开发中的频繁迭代。已有质量预测模型主要面向中性合成语音，在 VoiceMOS 挑战赛等基准上与听众评分保持较好排序一致性。情感合成则多出一维要求，合成语音不仅要清晰自然，还要准确传达指定的情感类别，传统质量模型无法回答相似程度是否达标。本文解读的 UTMOST 正是为补齐这一空白而设计，目标是对每条输入同时给出质量与情感相似度等多维预测。

#### 数据划分与评分口径

为判断排序结论是否公平，先看第二赛道的数据划分与评分口径。下表汇总训练集、开发集与评测集的语音条数、来源数、说话人数、保留系统占比与听众记录规模，是理解泛化难度与指标方向的前提，也为后文讨论中性子集与系统级排序落差埋下伏笔，表中括号内数字表示训练中未见过的来源或说话人数。

|  | Train | Dev | Eval |
| --- | --- | --- | --- |
| Utterances | 12,746 | 2,731 | 2,731 |
| Sources | 10 | 13 (4) | 14 (4) |
| Speakers | 28 | 21 (2) | 24 (2) |
| Utterances from the held-out system | — | 1,500 | 1,500 |
| Listener-rating records | 91,121 | — | — |
| Listeners | 262 | — | — |

训练集包含 12,746 条语音，来自 9 套情感合成系统与 ESD 自然语料共 10 个来源，覆盖 28 位说话人与生气、高兴、中性、悲伤与惊讶 5 种指定情感，文本取自 ESD 测试集划分。开发集与评测集各有 2,731 条语音，分别包含 13 个与 14 个来源，其中各有 4 个来源在训练中未出现，说话人中各有 2 位未出现。每套划分中保留系统各贡献 1,500 条，占比过半，且仅开发集与评测集包含 DailyTalk 对话语音与在其上训练的合成语音。

听测流程固定为先评质量，再多选感知情感类别，再评与指定情感的相似度，最后评效价、唤醒度与优势度，5 个数字属性均采用 1 分至 5 分量表。每条训练语音由 4 位至 9 位美国英语母语听众评分，并公开逐条个体评分与听众编号，开发集与评测集仅发布 utterance 级均值。官方以 utterance 级与 system 级的均方误差、线性相关、斯皮尔曼排序相关与肯德尔排序相关衡量数字预测，以类别误差衡量感知类别概率，正式排名依据 utterance 级质量与相似度排序相关。

#### 标签关联指引结构选择

标签之间的关联决定多任务结构应独立还是级联。下图展示训练集上 utterance 均值之间两两斯皮尔曼排序相关的热力图，包含质量、相似度、效价、唤醒度、优势度与类别匹配率共 6 个变量，颜色深浅对应相关强弱，对角线为 1.00，可据此判断情感相似度更依赖类别信息还是声学质量，并为分支条件设计提供依据。

[![原论文 Figure 1：Pairwise SRCCs among utterance-level mean ratings and CAT match rate across training utterances.](https://arxiv.org/html/2612.00824v1/fig_label_corr.png)](https://arxiv.org/html/2612.00824v1/fig_label_corr.png)

*论文图 1：训练集 utterance 均值间两两排序相关热力图，相似度与类别匹配率关联最强（原论文 Figure 1）。*

数据显示，情感相似度均值与类别匹配率的相关为 0.91，是全矩阵最强关联。当听众选中指定情感时个体相似度均值为 4.31，未选中时仅为 2.03，说明能否听出指定情感几乎决定相似度高低。控制匹配率后相似度与质量仍保留 0.36 的偏秩相关，表明声学信息仍有独立贡献。效价与匹配率呈微弱负相关，唤醒度与优势度之间则存在 0.72 的较强关联，这组结构直接引出后文用类别表征条件化相似度分支，同时保留声学支路的设计。

### T02 多模型集成与 UTMOST 单模型如何共享声学表征

#### 整体流水线与分支汇合

参赛的 T02 系统由多个多任务模型经折叠集成与跨族混合得到，UTMOST 则将其压缩为单个多任务模型，直接输出质量平均意见分、情感相似度平均意见分、效价、唤醒度、优势度与感知情感类别共 6 个目标。两者共享同一声学前端与分支划分思想，差异在于集成规模与条件细节。T02 在赛道评测中取得两项主指标 utterance 级排序相关第一，UTMOST 以相近性能实现单模型部署，是理解收益与代价的核心对象。

下图左侧为 T02 系统框图，右侧上方为单模型内部结构，右侧下方为 UTMOST 单模型结构。沿箭头可看到情感语音、听众编号与指定情感 3 路输入如何经声学编码器、类别分支与情感编码器汇合，最终输出 6 个目标，图中圆圈 C 表示拼接，虚线表示仅训练使用的辅助路径，颜色区分共享路径与两族特有路径。

[![原论文 Figure 2：Overview of T02 and UTMOST.](https://arxiv.org/html/2612.00824v1/T02_combined_compact_a_hs_aligned_v5.svg)](https://arxiv.org/html/2612.00824v1/T02_combined_compact_a_hs_aligned_v5.svg)

*论文图 2：T02 集成系统与单模型内部结构及 UTMOST 统一模型的三路输入汇合示意（原论文 Figure 2）。*

右侧上方结构中，WavLM Base+ 与 WavLM-Large 两路编码器经拼接与线性压缩后进入声学编码器，听众编号与指定情感分别汇入类别与情感分支，类别嵌入与概率经截断或直通两种方式条件化相似度分支。右侧下方 UTMOST 只保留 WavLM-Large 主干与 UTMOS22 边特征，类别分支输出 64 维嵌入并回传梯度，区域辅助头仅在训练时出现。左侧 T02 将多任务模型的折叠集成结果再经聚合与跨族混合得到最终分数，质量与相似度采用不同集成规模。

#### 大模型族与轻量族的实质差异

两族模型在编码器规模、外部特征与条件方式上存在实质差异，下表对比语音编码器、边特征、类别条件、辅助头、情感损失与排序权重及可训练参数量，是理解集成互补与单模型取舍的关键，也有助于解释跨族混合为何能在开发集上超越任一单族集成。

|  | qMOS, eMOS Large | eMOS Base+ |
| --- | --- | --- |
| Speech encoder | WavLM-Large | WavLM Base+ |
| UTMOS22 side feature | 1,025-d → 64-d | — |
| Category conditioning | 64-d embedding | detached probabilities |
| Sphere9 head | yes | no |
| Affect loss Lv | CCC | SmoothL1 |
| qMOS ranking weight λrq | 0.5 | 0.1 |
| Trainable parameters | 321.9M | 100.0M |

大模型族采用 WavLM-Large 编码器，引入 1,025 维冻结 UTMOS22 特征并经线性层压缩至 64 维后逐帧拼接，类别条件为 64 维嵌入且不截断梯度，包含区域分类头，情感损失采用一致性相关系数，质量排序权重为 0.5，单模型可训练参数为 321.9M 个。轻量族采用 WavLM Base+ 编码器，无边特征与区域头，类别条件为截断梯度的概率，情感损失为平滑平均绝对误差，排序权重为 0.1，参数为 100.0M 个，冻结的特征提取器均不计入参数。

#### 跨族混合为何只保序不保刻度

提交的情感相似度分数并非单模型直接输出，而是两族折叠集成的等权混合。记 \(s\) 为各族折叠集成分数，\(\mu\) 与 \(\sigma\) 为在被评集合 \(\mathcal{D}\) 上的均值与标准差，混合式先做 z 分数标准化再平均，以消除两族量纲差异，仅保留相对排序信息。

\[\begin{aligned} \displaystyle b(\mathbf{x},r;\mathcal{D})={} \displaystyle\frac{1}{2}\frac{s_{\mathrm{Base+}}(\mathbf{x},r)-\mu_{\mathrm{Base+}}(\mathcal{D})}{\sigma_{\mathrm{Base+}}(\mathcal{D})} \\ \displaystyle+\frac{1}{2}\frac{s_{\mathrm{Large}}(\mathbf{x},r)-\mu_{\mathrm{Large}}(\mathcal{D})}{\sigma_{\mathrm{Large}}(\mathcal{D})}. \end{aligned}\]

该式的统计直觉是对不同量纲的分数先标准化再平均，避免大方差一族主导混合结果。当标准差趋近于零时分母会放大噪声，但评测集合包含 2,731 条语音，方差不会退化。极端情况下若被评集合改变，均值与方差随之改变，混合分数随之漂移，因此它只提供集合内排序而不提供独立校准的平均意见分。发布版本将均值与方差固定为评测集取值，使单条语音也能按报告顺序打分，但跨集合比较时仍需重新校准。

### 听众相关建模与类别条件如何支撑相似度预测

#### 共享表征与 3 路分支的分合

所有模型共享同一声学前端，微调后的 WavLM 编码器输出经双向长短期记忆网络得到 512 维帧级表征。质量分支将每帧表征与 64 维听众嵌入拼接后送入多层感知机，经缩放平移的 S 形函数映射到 1 分至 5 分区间，再对非填充帧平均得到 utterance 级预测。类别分支对帧级表征取时域均值与标准差，经 5 路 S 形函数估计每类被选中的概率。

情感相似度分支额外引入指定情感的 32 维嵌入与类别分支信息，与共享帧表征及听众嵌入共同送入单层双向长短期记忆网络，再经相似度头映射到 1 分至 5 分并平均。大模型族传入 64 维类别嵌入且梯度回传，轻量族传入截断梯度的类别概率，避免相似度梯度干扰类别分支，而共享声学表征仍联合训练。效价、唤醒度与优势度由独立回归头从共享表征预测，区域辅助头仅在训练中使用。

#### 听众平均如何近似平均意见

质量与相似度头在训练时预测指定听众的个体评分，而非均值。记 \(\mathbf{x}\) 为语音波形，\(\ell\) 为 1 至 262 的听众编号，\(r\) 为 1 至 5 的指定情感，\(\mathbf{e}(r)\) 为 32 维情感嵌入，\(f_{\mathrm{q}}\) 与 \(f_{\mathrm{e}}\) 为两类个体预测。下式将固定子集 \(\mathcal{S}\) 上的个体预测平均，默认取 64 个等间隔听众，以较低计算量近似全听众平均。

\[\begin{aligned} \displaystyle\bar{f}_{\mathrm{q}}(\mathbf{x}) \displaystyle=\frac{1}{|\mathcal{S}|}\sum_{\ell\in\mathcal{S}}f_{\mathrm{q}}(\mathbf{x},\ell), \\ \displaystyle\bar{f}_{\mathrm{e}}(\mathbf{x},r) \displaystyle=\frac{1}{|\mathcal{S}|}\sum_{\ell\in\mathcal{S}}f_{\mathrm{e}}(\mathbf{x},\ell,\mathbf{e}(r)). \end{aligned}\]

该平均的统计直觉是用多个听众的偏置相互抵消，模拟平均意见分对个体差异的平滑。当子集较小时预测方差最大，对听众偏好最敏感，随子集扩大而趋于稳定。输出的平均值直接作为质量与相似度估计，驱动后续折叠集成、跨族混合与评测集排序，相似度分支因依赖听众与情感条件而对平均数量更为敏感。

以 1 秒情感语音为例，波形输入经 WavLM 编码器得到帧级隐状态序列，具体帧数与隐维度原文未披露。冻结的 UTMOS22 模型输出 1,025 维 utterance 级特征，经线性层与 ReLU 压缩至 64 维后复制到每一帧，与 WavLM 状态拼接后送入共享双向长短期记忆网络，得到 512 维帧级共享表征。此后质量、类别与情感分支按上述拼接与平均步骤汇合，最终输出 6 个目标，推理时对 64 个听众嵌入平均。

### 七项加权目标与按语音来源划分的训练流程

#### 加权目标的组成与分工

每个训练样本对应一条个体听众评分，每轮打乱顺序，包含波形、指定情感、听众编号与该听众的全部标签。全部损失均基于非填充帧平均后的 utterance 级预测计算，数字目标保留原始 1 分至 5 分量表。五折划分按语音来源进行，9 套合成系统与 ESD 自然录音共 10 个来源，每折用 8 个来源训练、剩余 2 个验证，折叠集成对各折原始预测平均，质量选用 4 折子集，相似度混合 5 折轻量族与 4 折大模型族。

总目标为 7 项加权求和，记 \(L_{\mathrm{q}}\) 与 \(L_{\mathrm{e}}\) 为质量与相似度回归损失，\(L_{\mathrm{c}}\) 为类别二元交叉熵，\(L_{\mathrm{v}}\) 为情感回归损失，\(R_{\mathrm{q}}\) 与 \(R_{\mathrm{e}}\) 为排序损失，\(L_{\mathrm{s}}\) 为区域分类交叉熵。权重固定为 \(\lambda_{\mathrm{q}}\) 与 \(\lambda_{\mathrm{e}}\) 为 1，\(\lambda_{\mathrm{c}}\) 为 0.25，\(\lambda_{\mathrm{v}}\) 为 0.1，\(\lambda_{\mathrm{re}}\) 为 0.2，排序与区域细节因族而异，无区域头的族省略最后一项。

\[\begin{aligned} \displaystyle\mathcal{L}={} \displaystyle\lambda_{\mathrm{q}}L_{\mathrm{q}}+\lambda_{\mathrm{e}}L_{\mathrm{e}}+\lambda_{\mathrm{c}}L_{\mathrm{c}}+\lambda_{\mathrm{v}}L_{\mathrm{v}} \\ \displaystyle+\lambda_{\mathrm{rq}}R_{\mathrm{q}}+\lambda_{\mathrm{re}}R_{\mathrm{e}}+\lambda_{\mathrm{s}}(t)L_{\mathrm{s}}. \end{aligned}\]

该加权的物理分工是回归项拟合绝对分值，排序项优化相对顺序，类别与区域项提供情感空间约束。当某权重为零时对应任务失去直接监督，单任务实验显示质量单训使质量排序相关下降 0.008，其余 5 个输出则无监督。极端大权重会使某一任务主导梯度，原文以 0.25 与 0.1 等小权重平衡辅助任务。联合梯度除截断概率支路外均回传至共享表征，使声学前端同时服务质量与情感目标。

#### 排序约束与优化细节

排序损失只关注真值差距超过阈值 \(m\) 为 0.3 的样本对，记 \(s_{ij}^{a}\) 为真值大小关系的符号，\(\hat{y}_{i}^{a}\) 与 \(\hat{y}_{j}^{a}\) 为预测值。下式为成对逻辑损失，当预测顺序与真值一致时损失趋近于零，不一致时随差值幅度增长，是对回归损失只看绝对误差的重要补充。

\[R_{a}=\frac{1}{|\mathcal{P}_{a}|}\sum_{(i,j)\in\mathcal{P}_{a}}\log\!\left(1+e^{-s_{ij}^{a}(\hat{y}_{i}^{a}-\hat{y}_{j}^{a})}\right).\]

其统计直觉是直接优化排序而非数值，阈值过滤掉标签噪声主导的难分对。当预测差值与符号同向且幅度增大时损失指数衰减，反向且幅度增大时损失近似线性增长。输出的排序约束通过梯度更新共享编码器与分支头，提升斯皮尔曼与肯德尔相关。若阈值过大则有效对过少，若为零则引入大量噪声对，0.3 是在小批量内平衡信号与噪声的选择。

区域辅助头将归一化效价、唤醒度与优势度向量的方位角与仰角划分为 4 乘 2 区域，加上原点附近半径 1e-6 以内的中性类共 9 类，采用逆类频加权交叉熵，系数随轮次线性衰减至第五轮后关闭，仅在早期提供粗粒度情感空间约束，避免后期干扰细粒度回归。

三族均用 AdamW 优化器，权重衰减为 0.01，批量大小分别为 16、64 与 16，主干与头部学习率组合分别为 1e-5 与 1e-4 等 3 组，5% 预热后线性衰减至峰值 1% 。早停监测验证集排序相关，耐心为 3 轮且至少训练 8 轮。UTMOST 在全部训练评分上训练，双指标耐心为 4 轮并选择开发集质量排序相关最高者，结构与大模型族一致。

### 挑战赛排序领先与跨语料泛化的收益代价

#### 评测集上的 utterance 级排序与 system 级落差

评测协议与公平性是解读数字的前提。官方在 2,731 条评测语音与 14 个来源上同时报告 utterance 级与 system 级的均方误差、线性相关与排序相关，正式排名只看 utterance 级质量与相似度排序相关。下表对比参赛系统与官方对照的 utterance 级排序相关、类别误差与 system 级排序相关，是判断领先幅度与短板的主证据。

| Team | Utterance-level SRCC QMOS | Utterance-level SRCC EMOS | Utterance-level SRCC VAL | Utterance-level SRCC ARO | Utterance-level SRCC DOM | CAT ERR↓ | System-level SRCC QMOS | System-level SRCC EMOS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B02 (baseline) | 0.609 | 0.347 | 0.369 | 0.452 | 0.305 | 0.220 | 0.824 | 0.538 |
| T02 (ours) | 0.785 | 0.758 | 0.721 | 0.779 | 0.693 | 0.150 | 0.956 | 0.938 |
| T03 | 0.781 | 0.690 | 0.694 | 0.738 | 0.675 | 0.168 | 0.982 | 0.947 |
| T05 | 0.770 | 0.737 | 0.705 | 0.778 | 0.710 | 0.160 | 0.974 | 0.947 |
| T08 | 0.771 | 0.715 | 0.700 | 0.763 | 0.681 | 0.153 | 0.943 | 0.969 |
| T10 | 0.463 | 0.133 | — | — | — | — | 0.811 | 0.322 |
| T13 | 0.764 | −0.087 | 0.712 | 0.740 | 0.694 | 0.154 | 0.960 | 0.068 |
| T14 | 0.781 | 0.745 | 0.706 | 0.774 | 0.707 | 0.151 | 0.978 | 0.960 |

T02 的 utterance 级质量排序相关为 0.785，相似度为 0.758，均列第一，领先第 2 名分别为 0.004 与 0.013，效价 0.721、唤醒度 0.779 与类别误差 0.150 同为最优，优势度 0.693 则不及 0.710 的最高者。system 级质量与相似度分别为 0.956 与 0.938，仅列第五，样本仅 14 个来源，排序易受单系统波动影响。对照系统质量为 0.609 而相似度仅 0.347，T13 质量达 0.764 而相似度为负值，说明相似度是区分各队的关键维度。

单模型能否保留集成性能决定部署代价。下表对比提交的 T02 集成、UTMOST 单模型、3 种子平均与现成预测器的 utterance 级排序相关与类别误差，可直接读出统一模型的损失与相对现成方法的增益，并结合自举置信区间判断差异是否显著，避免将微小波动误读为实质退化。

| Output | T02 | UTMOST | UTMOST, 3 seeds | Off-the-shelf |
| --- | --- | --- | --- | --- |
| qMOS | 0.785 | 0.783 | 0.782 ± 0.004 | 0.609 |
| eMOS | 0.758 | 0.752 | 0.752 ± 0.003 | 0.347 |
| VAL | 0.721 | 0.735 | 0.733 ± 0.005 | 0.360 |
| ARO | 0.779 | 0.774 | 0.775 ± 0.003 | 0.679 |
| DOM | 0.693 | 0.696 | 0.698 ± 0.002 | 0.507 |
| CAT | 0.150 | 0.153 | 0.153 ± 0.002 | 0.220 |

UTMOST 质量为 0.783，与 0.785 的差异置信区间包含零，相似度为 0.752，较 0.758 低 0.0066，区间为 [-0.0122,-0.0012]，降幅虽小但显著。效价从 0.721 升至 0.735，唤醒度与优势度基本持平，类别误差从 0.150 微升至 0.153，3 种子标准差仅 0.002 至 0.005，现成预测器质量 0.609、相似度 0.347 与类别误差 0.220 均明显落后，表明统一模型以极小代价保留了集成的大部分增益。

#### 单模型收敛与外部语料的领域差异

跨域泛化需要区分已暴露与未暴露模型。下表在 10 个外部语料与赛道开发集上对比 6 个质量预测器的 utterance 级排序相关，斜体表示经训练或模型选择见过该语料，加粗与下划线分别标记未暴露与已暴露组内最优，是识别优势域与失效域的关键。

| Corpus | n | UTMOS22 | UTMOSv2 | SHEET-8 | DNSMOS | NISQA | UTMOST (proposed) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BVCC subset [2] | 741 | 0.905 | 0.946 | 0.860 | 0.518 | 0.689 | 0.742 |
| VMC 2026 dev | 2,731 | 0.414 | 0.254 | 0.436 | 0.225 | 0.071 | 0.710 |
| TTSDS2 [3] | 460 | 0.222 | 0.290 | 0.344 | 0.304 | 0.025 | 0.335 |
| HablaMOS [38] | 329 | 0.416 | 0.525 | 0.554 | 0.474 | 0.467 | 0.576 |
| BC23 [5] | 1,460 | 0.178 | 0.421 | 0.337 | 0.147 | 0.299 | 0.291 |
| SingMOS [29] | 2,883 | 0.480 | 0.458 | 0.629 | 0.311 | 0.475 | 0.365 |
| CHiME-7 [39] | 688 | 0.392 | 0.394 | 0.638 | 0.452 | 0.377 | 0.536 |
| TMHINT-QI [40] | 1,600 | 0.636 | 0.568 | 0.767 | 0.556 | 0.562 | 0.677 |
| Tencent [31] | 1,600 | 0.658 | 0.575 | 0.958 | 0.726 | 0.752 | 0.781 |
| NISQA test [19] | 712 | 0.672 | 0.605 | 0.625 | 0.550 | 0.845 | 0.572 |
| TCD-VOIP [30] | 384 | 0.815 | 0.562 | 0.549 | 0.575 | 0.843 | 0.719 |

赛道开发集上 UTMOST 达 0.710，远超未暴露最优的 0.436，但这是训练与选择均见过赛道数据的结果，不宜与未适配的公开模型直接比优劣。TTSDS2 与 HablaMOS 上与 SHEET-8 差异区间包含零，法语 BC23 上 UTMOSv2 以 0.421 领先，UTMOST 的 0.291 显著低于 SHEET-8。SHEET-8 在歌声、会议与中文语料上领先，NISQA 在自有测试与电话语料上领先，仅看未暴露组时 UTMOST 在 TMHINT-QI 与 Tencent 上领先，BVCC 子集仅 741 条且边特征见过该库，结果不可与完整测试发表值相比。

按指定情感拆分显示中性子集质量与相似度排序相关最低，分别为 0.722 与 0.685，同时是样本最少且相似度标签标准差最小的组。直接用类别概率估计相似度不如专用相似度头，UTMOST 相似度头为 0.752，类别头概率为 0.718，emotion2vec 加代理为 0.443，官方 Gemini 法官为 0.347，质量头代理仅为 0.239，真值匹配率高达 0.882。在自然语音审美迁移上，EARS 内容愉悦度中平均相似度达 0.401，远超质量头的 0.082，LibriTTS 上则相反，提示相似度预测捕捉到部分愉悦度信息但具域相关性。

### 哪些组件真正影响排序与听众平均数量的作用

消融在评测集上固定种子与全量训练，仅改动单一组件或退为单任务监督，下表报告质量、相似度、三维情感与类别误差的变化，是判断各设计是否不可或缺的依据，表中短横表示该输出无直接监督，不参与对应任务训练，有助于区分性能波动与监督缺失的差异。

| Variant | qMOS | eMOS | VAL | ARO | DOM | CAT ERR ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| UTMOST (all components) | 0.783 | 0.752 | 0.735 | 0.774 | 0.696 | 0.153 |
| w/o Sphere9 region head | 0.781 | 0.747 | 0.729 | 0.762 | 0.690 | 0.152 |
| w/ SmoothL1 affect loss instead of CCC | 0.784 | 0.752 | 0.733 | 0.775 | 0.695 | 0.153 |
| w/o category conditioning of the eMOS branch | 0.780 | 0.750 | 0.735 | 0.772 | 0.703 | 0.148 |
| w/o any auxiliary task (qMOS only) | 0.774 | — | — | — | — | — |
| w/o any auxiliary task (eMOS only) | — | 0.747 | — | — | — | — |

去掉区域头、将一致性相关系数换为平滑平均绝对误差、去掉相似度分支的类别条件后，质量与相似度排序相关变化至多为 0.005，且配对自举区间均覆盖零，无统计显著差异。质量单训为 0.774，较完整模型低 0.008，区间为 [-0.014,-0.003]，差异显著，相似度单训为 0.747，较完整模型低 0.005，区间为 [-0.011,+0.002]，覆盖零，其余输出因无监督而未报告，表明联合训练对质量有实质帮助，对相似度帮助有限。

听众平均数量的影响远大于组件微调。k 从 1 增至 64 时相似度排序相关从 0.656 升至 0.752，提升区间为 [+0.0832,+0.1082]，质量仅从 0.777 升至 0.783，区间为 [+0.0025,+0.0085]，全量 262 个与 64 个差异在 0.001 以内，说明相似度对听众平均更敏感，默认 64 个是计算与稳定的折中。

未见对听众嵌入维度、指定情感嵌入维度、共享双向长短期记忆网络层数与边特征开关的系统消融，跨族混合的等权与标准差估计也未做权重敏感性分析。结合评测集 system 级仅 14 个来源，utterance 级领先并不保证 system 级稳定，组件级结论应理解为在当前数据与种子下的无显著差异，而非普遍无关。

### 假设边界、复现前提与工程选型建议

结论成立依赖特定前提，语句级领先基于 2,731 条评测语音，系统级仅 14 个来源且 T02 仅列第五，中性子集样本最少且标签方差最小，排序相关天然偏低。跨域对比显示法语、歌声与传输损伤语料上专用模型更优，BVCC 子集不完整且边特征已见过该库，开发集结果含训练暴露，审美迁移中五情感平均方式在 EARS 上经选择，存在暴露偏置，原文未披露延迟、RTF 与显存，新系统、新语言与新听众群的迁移仍待验证。

复现需区分三件事，论文文末给出仓库链接，本次仅确认该第三方链接被提及，不证明作者资源已公开，也不证明代码完整、权重可下载或可直接运行。训练数据为赛道全量个体评分与开发集均值，超参及早停等细节已披露，硬件型号与耗时原文未披露，附录关键证明与许可限制原文未披露，复现时需自行核对五折划分、听众平均实现与混合统计量的固定方式。

工程上若需快速迭代情感合成，单模型 UTMOST 以 64 个听众平均实现相近性能，远比多模型集成与依赖被评集合的混合更易部署。若关注系统级排序或中性情感，应预留人工听测。若处理法语、歌声或电话语音，优先考虑对应域最优的公开质量模型。若探索内容愉悦度，可试探平均相似度预测，但须注意其在不同自然语料上的表现相反，不宜单独作为审美指标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与通道数，输入为情感语音波形，帧级共享表征为 512 维，听众嵌入为 64 维，指定情感嵌入为 32 维，边特征为 1,025 维压缩至 64 维，输出为 1 分至 5 分区间分数，推理时对 64 个听众嵌入平均
- **训练与评测数据**：训练使用 VoiceMOS 2026 第二赛道训练集 12,746 条语音与 91,121 条个体评分，覆盖 262 位听众、10 个来源、28 位说话人与 5 种指定情感，开发集与评测集各 2,731 条，分别含 13 个与 14 个来源，保留系统各 1,500 条，仅后两者含对话语音，另用 10 个外部语料与 450 条自然语音审美评分做对比
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练步数与耗时，也未披露推理硬件配置
- **核心超参数与配置**：优化器为 AdamW，权重衰减为 0.01，批量大小分别为 16、64 与 16，主干与头部学习率组合分别为 1e-5 与 1e-4 等三组，5% 预热后线性衰减至峰值 1%，排序对阈值为 0.3，平滑平均绝对误差阈值为 1，多任务权重分别为 1、1、0.25、0.1 与 0.2，区域分类系数在第五轮后关闭
- **推理速度与部署开销**：单模型可训练参数为 321.9M 个，推理时对 64 个听众嵌入平均，全量 262 个差异在 0.001 以内，原文未披露延迟、前瞻窗口、采样步数、RTF 与显存开销，跨族混合依赖被评集合统计量而不支持单条独立校准
- **开源产物与协议状态**：论文称 T02 系统与 UTMOST 已发布于 <https://github.com/sarulab-speech/UTMOST>，本次仅能确认该链接被提及，不证明代码完整、权重可下载或可直接运行，原文未说明运行环境与覆盖范围
- **附录与补充材料要点**：原文未披露附录证明、补充消融细节、许可限制或完整失效案例，相关讨论分散于正文消融与跨域对比中

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.00824v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：T02话语级质量0.785与情感相似度0.758大幅领先官方基线0.609与0.347，单模型压缩质量差距区间含零。

- 核心优势：共享WavLM表示叠加指定情感嵌入与类别分支条件化，直接回应0.91与偏相关0.36的标签分析动机明确。

- 核心优势：在挑战开发集与10个外部语料及美学迁移上系统刻画跨域边界，并用配对自助区间诚实报告BC23等下降。

- 主要短板：三个组件消融变化不超过0.005且区间覆盖零，系统级仅14源排名第5且话语级领先仅0.004与0.013。

- 主要短板：跨家族等权z分数混合依赖被评集合均值方差计算，只具集合内排序意义而不输出独立校准的平均意见分。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
