---
title: "DarijaEEG: An EEG Corpus of Imagined and Articulated Speech in Moroccan Darija, with a Reproducible Decoding Benchmark"
date: 2026-12-04
draft: false
tags: [言语神经解码, 基准设计, 数据集, 脑信号]
categories: [论文速递]
description: "针对想象语音脑电解码长期受肌电污染与时间漂移与小样本高估困扰而缺乏跨天基准的问题，本文采集 1 名母语者 8 天 3,600 试次的达里贾语想象与发音配对语料并预定义留一会话评估与嵌套选择与三组对照，发音跨天达 30.5% 而想象嵌套估计仅 7.62% 未达显著，代价是单人设计无法估计个体变异且无肌电记录使 26 Hz 至 45 Hz 贡献无法排除。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.06184"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "达里贾语想象与发音脑电语料与可复现解码基准"
paper_digest_original_title: "DarijaEEG: An EEG Corpus of Imagined and Articulated Speech in Moroccan Darija, with a Reproducible Decoding Benchmark"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.06184v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.06184v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.06184v1.pdf"
paper_digest_primary_task: "言语神经解码"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.neural-speech-decoding","label":"言语神经解码"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"signal","id":"signal.neural","label":"脑信号"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对想象语音脑电解码长期受肌电污染与时间漂移与小样本高估困扰而缺乏跨天基准的问题，本文采集 1 名母语者 8 天 3,600 试次的达里贾语想象与发音配对语料并预定义留一会话评估与嵌套选择与三组对照，发音跨天达 30.5% 而想象嵌套估计仅 7.62% 未达显著，代价是单人设计无法估计个体变异且无肌电记录使 26 Hz 至 45 Hz 贡献无法排除。"
paper_digest_reader_sections: [{"heading":"想象语音解码为何需要跨天检验与伪影排查","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"八天配对采集与可复现基准的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从连续记录到生产窗表示的预处理与解码流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"发音语音跨天可解码而想象语音停留在分辨率极限","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间频谱与电极三组对照揭示假阳性来源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单人深采样的适用边界与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco"],"name":"Sanae Belfrouh"},{"affiliations":["Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco"],"name":"Fatima Zahra Salmam"},{"affiliations":["Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco"],"name":"Rahhal Errattahi"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y","Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain"],"name":"Owais Mujtaba Khanday"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y","Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain"],"name":"Mohamed Baha Ben Ticha"},{"affiliations":["Mind, Brain and Behavior Research Center (CIMCYC), University of Granada, Campus Universitario Cartuja s/n, Granada, 18071, Spain","Department of Experimental Psychology, University of Granada, Campus Universitario Cartuja s/n, Granada, 18071, Spain"],"name":"Marc Ouellet"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y","Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain"],"name":"Jose A. Gonzalez-Lopez"}]
paper_digest_abstract_sha256: "0e2f51f71d7bc517a05d0f95f2a71d52edc6e2bdd23665d73f52a42dc54b3bd2"
paper_digest_sidecars: {"citation.bib":{"sha256":"cf97d7a0b53124762cda8cfc1cac1b5b828855d8cd4dfc25086771f1e9ee358a","url":"/audio-research-portal/client/papers/2026-12-04/2612-06184/citation.bib"},"citation.json":{"sha256":"2ad1f33ee32cc3c736c6c1f707b8cb397494800f62ad2e0342f05e68e9688e7f","url":"/audio-research-portal/client/papers/2026-12-04/2612-06184/citation.json"},"citation.ris":{"sha256":"52624b26a16316c546be4682e7ad32213c16595932064f79fafa91aa5c5667ed","url":"/audio-research-portal/client/papers/2026-12-04/2612-06184/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8dd5f323fe97071d25dc42ca94e2f981eed093f02cbed3fea3b69de704c5d745","url":"/audio-research-portal/client/papers/2026-12-04/2612-06184/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "33ff1674840693c41a87b5e691b54913e27ccc01077ef63163e4f7e0d6a44bfa"
paper_digest_api_reader_plan_sha256: "a6868f2abce8352708e6eecf0c4acac82a086891edbb6fb01ff24dbb9f733052"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a067f9b14a6782df52ae1302e6c788103b165d68e2bb3e1063b15161e4022b37"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eb332ada99809ea642cae41d828fedf727e41278c9deb30913137e60bfe7dd2e"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "29b1470a86f8af85eaa4a0ac655378aaa7d9d83dfe03ce0d93bb173a1fc47f4c"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 达里贾语想象与发音脑电语料与可复现解码基准

> 英文题目：*[DarijaEEG: An EEG Corpus of Imagined and Articulated Speech in Moroccan Darija, with a Reproducible Decoding Benchmark](https://arxiv.org/abs/2612.06184v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 8.1/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Sanae Belfrouh：Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco
- Fatima Zahra Salmam：Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco
- Rahhal Errattahi：Laboratory of Information Technologies, National School of Applied Sciences El Jadida, Chouaib Doukkali University, El Jadida, 24000, Morocco
- Owais Mujtaba Khanday：Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y；Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain
- Mohamed Baha Ben Ticha：Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y；Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain
- Marc Ouellet：Mind, Brain and Behavior Research Center (CIMCYC), University of Granada, Campus Universitario Cartuja s/n, Granada, 18071, Spain；Department of Experimental Psychology, University of Granada, Campus Universitario Cartuja s/n, Granada, 18071, Spain
- Jose A. Gonzalez-Lopez：Department of Signal Theory, Telematics and Communications, University of Granada, ETS Ingenierías Informática y；Center for Research in Information and Communication Technologies (CITIC), University of Granada, C./ Periodista Rafael Gómez Montero s/n, Granada, 18071, Spain

## 📌 核心摘要

**问题与瓶颈：** 研究对象是从头皮脑电图 (electroencephalography, EEG) 解码 15 个摩洛哥 Darija 照护词汇，条件分为无动作无声音的想象发音与出声发音，输入为 64 通道 EEG 与同步麦克风音频，输出为词标签。现有想象语音评测多在单会话印欧语料上进行，存在三重失效因果：发音肌电混入 EEG 高频并可被解码，块式呈现与慢漂移使随机划分虚高精度，约 1797 个试次下 15 分类机会水平为 6.67 % 而可检测效应仅高出约 1 个百分点，欠功效研究易把随机波动当解码。Darija 尚无公开 EEG 语料，其音系特点亦未被覆盖。

**核心思路与方法架构：** 与最接近的单会话语料相比，实质增量在于语料与基准联合设计并预定义跨天泛化与伪影对照，保留标准黎曼几何与卷积解码作参照而不宣称新解码器。沿 1 个试次看，流程包含注视点 1000 至 1500 ms、Arabizi 词呈现 1000 ms、800 至 1200 ms 空屏抖动与 ∗∗∗ 提示后 2 s 生产窗。标记、EEG 与 48 kHz 音频经 Lab Streaming Layer (LSL) 同步写入单个 XDF 文件并转存 BIDS。解码分支对连续记录做 50 Hz 陷波与 0.5 至 45 Hz 带通，取生产窗 0 至 2 s、重采样至 250 Hz、去趋势与共平均参考。协方差经跨会话均值协方差主向量投影降至 32 维后求切空间特征并用收缩线性判别分析分类，会话补偿用无标签黎曼重心白化或欧氏对齐且明确为直推式。卷积基线用原始 EEGNet-8,2 与 ShallowConvNet 在 1 s 随机裁剪上训练并平均 11 个滑窗概率，评测固定为留一会话与子块划分，管线选择只用训练会话内嵌套完成，属离线评测。

**关键实验与核心代价：** 在 DarijaEEG 八会话留一会话跨天评测下，以 15 词平衡准确率 (balanced accuracy) 为指标且无会话补偿时，发音解码最强的 EEGNet-8,2 为 30.7 %，高于次强可比基线 xDAWN 加切空间收缩线性判别分析的 30.5 %，两者均高于 6.67 % 的机会水平。想象固定滤波器组切空间配置为 8.02 %，加逐会话重心对齐后为 8.18 %，未校正 p = 0.006 但家族 Holm 校正后 pHolm = 0.19。嵌套选择的无偏估计为 7.62 %，p = 0.056，低于显著阈值 7.63 % 与 80 % 功效可检测界 8.13 %。发音训练迁移到想象为 8.68 %，pHolm = 0.035，但与想象到想象相差 -1.3 至 +1.3 个百分点且配对 pHolm = 1.0，去下颌环或枕区后分别降至 7.46 % 与 7.39 % 且校正后均不显著。想象伴随 theta 至 beta 去同步，mu 在左侧中央达 -1.28 dB 而无发音式低 gamma 升高。本研究不生成语音，不涉及人工主观 MOS 与 UTMOS 等神经代理指标对比。主代价是秩降维与会话对齐只在有信号时生效，发音协方差切空间经对齐从 16.3 % 升至 23.8 %，想象则从 8.02 % 变为 8.18 % 且配对 p = 0.85。

**适用边界与深读导览：** 结论仅在单名母语说话人、15 个照护词、离线跨天评测与无肌电记录条件下成立，不覆盖跨被试泛化、在线因果解码与连续语句场景，想象块恒在发音块之前亦混淆条件比较。深读可查第 2.8 节嵌套选择与置换检验定义、第 2.9 节分辨率界推导、第 3.3 节与第 3.4 节时间频段电极对照及表 4 与表 5 的全部配置记录。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SanaeBelfrouh/UGRDarijaEEG> — 链接可访问（HTTP 200）

- 论文所列链接：<https://osf.io/2n7f9> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 想象语音解码为何需要跨天检验与伪影排查

#### 临床动机与非植入记录的选择

失去说话能力意味着失去最直接的人际通道，肌萎缩侧索硬化与脑干卒中可导致发音困难或完全失语。植入式语音神经假体已能从皮层电图或微电极阵列恢复文本与语音，但手术风险使非植入方案仍有必要。头皮脑电具有安全便携与毫秒级时间分辨率优势，但信噪比低与空间分辨率有限，且言语相关皮层源小而深，发音肌电还会混入记录。想象说话指无动作无声音地在内心产生指定词汇，接近无残余运动者仍可尝试的形式，可作为健康被试中无肌电污染的代理条件，而同一词汇的发音记录可提供验证产出与训练迁移的对照。

想象说话动用与发音相近的运动前区与感觉运动网络，但缺少运动输出与听觉反馈，颅内记录多从低频功率与跨频特征解码，而非承载发音的高频活动，头皮层面则预期为感觉运动区缪节律与贝塔节律功率下降。与发音不同，想象没有外部声音可核对实际产出内容，同一刺激的发音记录因此兼具阳性对照与训练数据双重作用，配对语料比单一条件更有价值。健康被试的尝试发音无法剥离运动，想象反而是可无肌电记录的接近形式。

#### 3 类偏差与既有语料缺口

既有解码结果常受 3 类偏差影响。第一是肌肉伪影，发音时的肌电可被头皮电极记录并轻易解码，仅比较电极子集无法排除容积传导的弥散，弥散信号可到达每个子集。第二是时间漂移，同一类别试次若集中记录，分类器可能学习阻抗与警觉度的缓慢变化而非任务，跨天分布偏移更使单天模型失效。多数语料每人仅一会话，跨天泛化与会话间校正缺少检验条件，随机划分还会把相邻试次同时放入训练与测试而抬高估计。

第三是统计分辨率，典型语料试次数百量级时高出偶然水平数个百分点仍可能出于随机，多流程多划分仅报告最优值会进一步抬高估计，多数研究未报告可检出下限。已公开语料多为英语等印欧语，西班牙语与荷兰语与汉语与日语亦有小规模集合，阿拉伯语仅有 8 至 14 通道低密度头戴设备的字符与埃及方言指令集，且均为单会话记录。摩洛哥达里贾语是日常口语，约 91.9% 的 36,800,000 人口使用，无标准阿拉伯文正字法，日常以拉丁字母转写 Arabizi 书写，数字 3 表示咽音，其音节核可为辅音，与已采样语言不同。

#### 语料与基准的联合设计

本文语料与基准联合设计以封堵上述漏洞。语料包含 15 个照护词汇的想象与发音配对记录，涵盖请求与需求与状态及是与否， 1 名母语者在 8 天独立会话完成 3,600 个试次，每会话每条件每词 15 次共 225 个试次，随机顺序呈现并以 8 个记录子块组织。试次含 1,000 ms 至 1,500 ms 注视与 1,000 ms 词呈现及 800 ms 至 1,200 ms 空屏间隔，星号为提示后设 2,000 ms 产出窗，想象块恒在前以降低发音动作向想象试次的残留。 64 通道脑电与同步音频写入同一文件并提供可扩展数据格式与脑成像数据结构版本，生产窗对齐标准差为 1.11 ms，提示至提示的抖动使视觉诱发反应与提示不对齐。

基准预定义留一会话与子块分组划分，要求报告平衡准确率与样本量决定的可检出界，处理流程仅能在训练会话内选择，并以时间与频谱与电极 3 组对照核查信息来源，全部数字可由公开代码一键重算。解码默认使用提示后 0 至 2 s 窗，协方差经跨会话均值协方差主成分降维，会话补偿与秩选择均在无标签下完成。显著性以会话内置换与族内校正判定，配对比较在相同试次上交换预测，时间分辨与空域簇置换控制窗间族误差，使阳性可信而阴性有界。

### 八天配对采集与可复现基准的总体设计

被试为 24 岁右利手女性母语者，视力矫正正常，为团队成员并了解实验意图，签署含音频公开的知情同意，获格拉纳达大学伦理委员会批准。采用深采样单人设计， 8 个会话间隔至少 24 小时，不追求人群变异估计，而换取同一说话人跨天泛化检验。大规模证据显示增加单人数据量比增加人数更能提升词解码，单人多天因此是固定预算下的合理安排，结论外推需后续多人复现。

词汇表覆盖请求与需求与状态及是与否，共 15 个达里贾语词，以 Arabizi 呈现于 1,920 × 1,080 分辨率 60 Hz 显示器， PsychoPy 控制，注视十字 0.10 屏高，词 0.12 屏高，星号提示 0.15 屏高。每会话先想象后发音，各 8 个记录子块，各 225 个试次，每词每条件每会话 15 次随机排序，子块间短暂休息。想象块在前避免发音动作向想象试次的残留，代价是条件与时间先后混杂，块内随机排序抑制慢漂移被误作类别信息。

#### 试次时序与抖动设计

单试次依次为注视 1,000 ms 至 1,500 ms、词呈现 1,000 ms、空屏 800 ms 至 1,200 ms、星号提示后 2,000 ms 生产窗与 500 ms 间隔。从提示到生产起点平均 2.008 秒，标准差 115 ms，使阅读诱发反应与生产起点解耦，而生产窗长 2.001 秒，标准差仅 1.11 ms，在 250 Hz 下不足 0.28 个采样，保证跨试次对齐。下图以中位时长展开单会话与单试次结构，并以对数轴对比各段实测抖动，可直观核对上述设计是否落实。

![原论文 Figure 1：Protocol and measured timing.](/audio-research-portal/images/papers/2612.06184/figure-1-36cc1e1266717815.png)

*论文图 1：单会话双条件八子块与单试次时序及各段实测抖动的对数对比（原论文 Figure 1）。*

像素显示蓝色为协议预设抖动，灰色为软件时钟驱动，黑色短线为均匀分布理论标准差。注视 142.45 ms 与空屏 114.64 ms 紧贴理论线，词呈现 1.65 ms 与生产 1.11 ms 与间隔 1.00 ms 处于 1 ms 量级。生产窗的极小抖动说明按提示对齐的切分不会引入错位，而提示前 115 ms 抖动使解码器无法利用固定延迟的视觉反应，时间对照的逻辑起点因此成立。

#### 基准划分与统计口径

基准将上述划分固化为可复现协议，评估采用留一会话与子块分组，指标为平衡准确率即各类召回率均值，偶然水平为 6.67%，并列出 50% 功效显著阈值 7.63% 与 80% 与 95% 功效可检出界 8.13% 与 8.60%。处理流程选择限定在训练会话内嵌套进行，或报告全部尝试配置，显著性以会话内标签置换与 Holm 校正判定，配对比较在相同试次上交换预测，全部配置列于结果文件，仿真数据验证植入效应可被找回而纯噪声不产生效应。

### 从连续记录到生产窗表示的预处理与解码流程

记录使用 64 通道 actiCAP 与 actiCHamp 系统，按扩展 10-20 排布，接地在 Fpz，分析采用全脑平均参考。 6 个会话以 1,000 Hz 采样， S006 与 S007 因误设为 500 Hz，分析前统一至 250 Hz，音频经实验室流层以 48 kHz 16 位采集，话筒距口约 20 cm，标记与脑电与音频经时钟校正写入同一可扩展数据格式文件，并转写为脑成像数据结构。每会话含 3 流同步标记，可独立重建全部试次阶段，语料连同词表存放于开放科学框架，知识共享署名 4.0 许可，接受后公开并分配标识符。

#### 一秒片段的张量变化与滤波分支

以生产窗中 1 秒片段为例， 64 通道在 250 Hz 下为 64 × 250 采样矩阵，求空间协方差得 64 × 64 对称正定矩阵，再向训练会话均值协方差主特征向量投影至 32 维，秩选择 8 至 64 均纳入嵌套搜索。连续记录先经 50 Hz 陷波与 0.5 Hz 至 45 Hz 四阶零相带通，陷波不可省略因低通在 50 Hz 仅衰减约 10 dB，切分取提示前后 -0.5 秒至 2.0 秒，去线性趋势后重参考。另设 0.5 Hz 至 30 Hz 诱发分支与 55 Hz 至 95 Hz 肌电对照分支，后者取包络并以提示前 500 ms 为基线转分贝。单试次超 15% 通道峰峰值超 150 µV 或中位峰峰值超会话中位 6 倍绝对中位差则剔除，仅剔除 7 个试次，保留 1,797 个想象与 1,796 个发音试次。

解码输入默认为提示后 0 秒至 2 秒，比较 10 种表示与线性分类器组合，含四频带功率与收缩线性判别与逻辑回归，一对多共空间模式，黎曼均值最小距离，切空间投影及其滤波器组与时延嵌入变体，以及监督空域滤波 xDAWN。会话校正采用黎曼中心化与欧氏对齐，均无标签但使用测试会话全部试次估计均值，属直推式，在线系统需以校准试次近似。两卷积网络 EEGNet-8,2 与 ShallowConvNet 在 64 通道未标注标准化后，以随机 1 秒裁剪扩增训练，测试平均 11 个间隔 100 ms 裁剪预测，早停使用训练会话内留出，结构与学习率沿用原始文献而不调优。眼动成分按额部分量占比挑选，有无去除构成两套存档以实测贡献。

#### 与解码无关的质量检验

下图汇总与解码无关的 4 组质量检验，分别检验频谱与视觉诱发与发声合规与发音潜伏期，可在查看解码数字前先判断记录本身是否跨天稳定。

![原论文 Figure 3：Technical validation, independent of any decoding.](/audio-research-portal/images/papers/2612.06184/figure-3-bc480529cc0e13dc.png)

*论文图 3：枕区频谱与词诱发反应及话筒电平与发音起点直方图的质量检验（原论文 Figure 3）。*

像素显示枕区未滤波谱在 8 Hz 至 13 Hz 有 alpha 隆起与 50 Hz 尖锐工频峰，中位线与 8 条单会话线重合。词呈现后枕区诱发在 129 ms 至 138 ms 出现 P100， 8 天波形重叠， 400 ms 后晚期负波以眨眼为主。话筒电平在发音窗相对注视中位上升 33.3 dB，想象为 0.0 dB，发音第 5 百分位 16.4 dB 仅 26 个想象试次越过，其中多为低频非语音成分。发音声学起点中位 630 ms，四分位 530 ms 至 750 ms，为肌电进入发音试次的上界。

### 发音语音跨天可解码而想象语音停留在分辨率极限

公平性先于数字。留一会话每次留出一整天共 8 折，组内将会话切为 5 个连续 45 试次块，混合划分每次留出各会话第 k 块，子块分组将 64 个记录子块按时间分为 5 组每组 12 个至 13 个，任何划分均不随机打散相邻试次，避免慢漂移在训练与测试间泄漏。指标为平衡准确率，多数类占比仅作参考，结构化对照另设首音类别 7 类与咽音有无 2 类与用途 6 类及是与否 2 类，每对照 44 配置。显著性来自会话内置换 5,000 次，族内 Holm 校正，配对比较交换同试次预测， Wilson 区间仅作尺度参考。本研究无人工听测，全部为机器解码准确率，不涉及听觉质量神经代理指标。

#### 阳性对照与分辨率极限

发音语音在所有表示下远超偶然水平， xDAWN 加切空间达 30.5% 跨天与 43.3% 会话内， EEGNet-8,2 达 30.7%， ShallowConvNet 达 29.5%，功率与协方差等表示亦在 12.9% 至 18.0% 之间。会话黎曼中心化将协方差切空间从 16.3% 提至 23.8%，滤波器组从 13.7% 提至 16.2%，欧氏对齐提升幅度相当，说明有信号时校正有效。发音因此是合格阳性对照，证明处理流程在信号存在时能提取词信息，想象结果偏弱不能归因于流程失效。

想象语音停留在分辨率极限。固定滤波器组切空间无中心化为 8.02%，未校正 p 为 0.010，加中心化最优 8.18%，未校正 p 为 0.006，但在 32 配置族中 Holm 校正后 p 为 0.19。嵌套在训练会话内 36 候选中选择后为 7.62%， p 为 0.056，低于显著阈值 7.63% 与 80% 功效界 8.13%，3 种变体 7.29% 与 7.29% 与 7.17% 更低。 148 对配对比较最大差 1.7 个百分点，最小校正后 p 为 0.17，两卷积网络 6.90% 与 6.68% 处于偶然水平，任何表示均未分离。

#### 3 种划分下的位置对比

下图并列 3 种划分下 10 种表示的平衡准确率，橙色为发音，蓝色为想象，垂直线标出偶然水平与显著阈值与两档可检出界，可一眼判断两条件所处位置。

![原论文 Figure 4：Balanced accuracy on fifteen classes for both conditions and ten representations under three…](/audio-research-portal/images/papers/2612.06184/figure-4-6040f83b5685c621.png)

*论文图 4：三种划分下十种表示的平衡准确率与偶然水平与可检出界的对比（原论文 Figure 4）。*

像素显示左侧留一会话中橙色点全部位于垂直线右侧，最高达 30% 量级，蓝色点挤在 6% 至 8% 附近并带 Wilson 误差条。中部会话内橙色进一步右移，标注想象未运行，仅结构化网格最优会话内 8.29% 另行报告。右侧子块分组蓝色仍未散开。垂直线自左至右依次为 6.67% 偶然， 7.63% 显著， 8.13% 与 8.60% 可检出，想象无一点稳定越过后两者，方法间差异在样本量下不可分辨。

### 时间频谱与电极三组对照揭示假阳性来源

时间对照检验信息是否与生产并发。提示前 500 ms 窗 8 配置最高想象 7.74%，未校正 p 为 0.032，校正后 p 为 0.13，发音最高 7.46%，校正后 p 为 0.40，而同一发音配置在生产窗达 14.5% 至 43.3%。提示前空结果在语料分辨率内为无证据，而非无效应证明，它排除正字法准备的固定延迟来源，但无法分离皮层运动与肌电，因两者均仅在生产期出现。

#### 频谱依赖与电极分布

频谱与电极对照指向外周贡献。单电极解码发音在生产期 43 个电极经 Holm 存活，峰值 FT9 达 14.4%，最贴近下颌肌， 8 个枕电极整体亦达 8.8% 至 12.0% 均存活，提示前无电极存活。想象生产期峰值 FT10 达 8.7%， 0 个存活，提示前 PO4 达 8.7%， 1 个存活。监督空域滤波对发音提升 14.1 个百分点，对想象仅 1.4 个百分点且不显著。固定配置限至 26 Hz 以下跌至 6.79%，嵌套限至 30 Hz 以下为 7.17%，说明超偶然部分依赖 26 Hz 至 45 Hz，该段皮层节律与肌电尾部重叠。 55 Hz 以上单独解码想象为 6.1% 至 7.1%，发音为 14.3% 至 17.2%，下颌环 0.11 dB 至 0.17 dB 微增无词特异性。

下图以同一色标展示单电极解码地形，圆圈为 Holm 存活电极，下颌环与乳突置于耳线之外，可检验信息是否局灶于运动区。

![原论文 Figure 5：Single-electrode decoding of the fifteen words.](/audio-research-portal/images/papers/2612.06184/figure-5-6abc50c549c147dd.png)

*论文图 5：生产期与提示前单电极解码地形与 Holm 存活电极的分布（原论文 Figure 5）。*

像素显示左上发音生产期大面积蓝色，深蓝集中于左右颞下与枕区，黑圈密集，色条虚线为可检出界，蓝色在上灰色在下。右上想象生产期几乎全灰白，仅淡蓝散点，无黑圈。左下发音提示前全灰，右下想象提示前仅 PO4 一黑圈。发音可读性遍布全头且峰值在下颌，符合大外周成分经容积传导弥散的预期，但左优势皮层运动源经传导亦可呈弥散图，无肌电记录时两者无法分离。

#### 迁移与时程与功率变化

迁移结果同样脆弱。发音训练测想象达 8.68%，校正后 p 为 0.035，但不优于想象自训练，加发音数据亦无提升，限 26 Hz 以下仍存 8.51%，去下颌环或枕区后分别降至 7.46% 与 7.39% 且不再显著，降幅 1.5 个至 1.6 个百分点自身不显著，属分辨率极限的脆弱显著。

250 ms 滑窗发音在 0.08 秒至 1.52 秒成簇，峰值 13.98% 位于 0.82 秒，想象生产期无簇，仅提示前 -0.31 秒至 -0.01 秒一簇，峰值 8.18% 位于 -0.18 秒。功率相对提示前 500 ms，想象在 theta 与 mu 与 beta 宽泛去同步 -0.59 dB 与 -0.88 dB 与 -0.49 dB， mu 左 -1.12 dB 右 -0.34 dB 差 -0.78 dB， 7 个会话同向，低伽马几乎不变而发音上升 0.55 dB。 crossnobis 距离发音 p 为 0.005，想象 p 为 0.20，理论模型经校正均不相关。

### 单人深采样的适用边界与工程选型建议

#### 单人深采样与条件顺序的边界

首要边界是单人。 1 名队员被试 8 天 3,600 个试次可精确度量跨天泛化与对照，但无法估计个体间变异，不支持被试无关建模。队员身份与未盲目的意图、未预注册但报告全部配置、想象块恒在前导致的条件与疲劳与阻抗漂移混杂、无注意力抽查、无肌电记录、前额与左顶相邻电极相关超 0.995 疑似桥接，均限制因果解释。书面 Arabizi 提示使提示前单枕电极与滑窗簇可能反映阅读而非想象，听觉提示的未来版本可避免此混杂。

8 个会话共 1,797 个想象与 1,796 个发音试次进入分析，剔除仅 0.2%，中位峰峰值 25.0 µV 至 49.6 µV，枕区阿尔法峰与 8 天稳定的 P100 潜伏期 129 ms 至 138 ms 共同佐证对齐。话筒在发音窗中位上升 33.3 dB 而想象中位为 0.0 dB，仅 1.4% 想象试次越过发音 5% 分位 16.4 dB，发音声学起点中位 630 ms，四分位 530 ms 至 750 ms，为肌电进入时序提供上界。单人深采样不外推群体，但为跨天泛化与会话校正提供多被试单会话语料无法提供的检验。

#### 分辨率界与多重比较的读法

分辨率界决定读法。 1,797 个试次下 15 分类偶然 6.67%，50% 功效阈值 7.63%，80% 与 95% 功效界 8.13% 与 8.60%，试次独立假设已偏乐观。想象估计 7.62% 至 8.18% 正在界上，最优固定配置未校正显著但 32 选 1 后不显著，嵌套无偏估计不显著，两者应并列记录，共同说明语料未分辨想象解码，任何存在效应至多在界以下。 220 个粗粒度对照仅 1 个经校正存活且低于自身界并在留一会话跌至 14.61%，空分布均值偏离偶然至多 0.001，与文献中位 71.8% 的会话内最优不可比。

频谱与转移结果支持同一读法。想象伴随低频至贝塔频段去同步，缪节律在左中央最强而无发音的低伽马升高，左右中央差值为 -0.78 dB 且 8 个会话中 7 个同号，发音同向差值为 -1.23 dB，说明被试以不同于发音的方式参与任务，但该变化对 15 个词无区分度。发音经监督空域滤波提升 14.1 个百分点而想象仅 1.4 个百分点且不显著，两卷积网络在发音增益 16 至 17 个百分点而在想象停留偶然，提示差异来自信噪比而非流程失效。由发音训练的解码器读取想象为 8.68%，去下颌环或枕区后不再显著，唯一滑窗簇位于提示前 -0.31 s 至 -0.01 s，均指向提示阅读而非想象本身。

#### 复现核对与选型建议

复现核对区分三件事。论文给出代码仓库链接与开放科学框架 8 个文件与词表与分区文件，单命令可重算全部数字与图形，并经仿真验证，脑成像数据结构副本可直接以常用工具读取。第三方本次可达不等于作者已公开可直接运行，接受后公开并分配标识符的安排意味着评审时为受限查看链接，权重是否提供下载原文未披露，运行需遵循仓库说明与许可。重算应核对事件抖动 1.11 ms 与枕区阿尔法峰与 P100 跨天重合与话筒 33.3 dB 分离，作为解码前必过检查。

选型上发音阳性对照必须配时间对照与专用肌电导联，仅电极子集比较不能定性肌电， 8 个无言语功能枕电极亦能解码即是反例。想象 15 分类在当前信噪比下不宜作为可用接口，应转向预注册的粗粒度音系对照并在新记录确证，配置与标注预先固定并在未见词上评估。语料支持跨天校正研究与声学起点对齐的时序分析与基础模型微调，快速跨被试校准是向新达里贾语使用者迁移的可行路径。试听时可对比发音段与想象静默， S002 感冒致 18.9 dB 偏低与 1.4% 想象越线可作为合规性参照，不虚构任何解码听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：64 通道脑电 6 个会话以 1,000 Hz 采样 2 个会话以 500 Hz 采样后统一至 250 Hz 解码带通 0.5 Hz 至 45 Hz 诱发带通 0.5 Hz 至 30 Hz 肌电对照带通 55 Hz 至 95 Hz 同步音频 48 kHz 16 位生产窗 2 秒基线 500 ms 事件对齐标准差 1.11 ms
- **训练与评测数据**：1 名 24 岁右利手母语者 8 天独立会话 15 个照护词汇每条件每会话 15 次重复共记录 3,600 个试次剔除后保留 1,797 个想象试次与 1,796 个发音试次划分为留一会话与子块分组无跨被试数据
- **算力与训练耗时**：原文未披露 GPU 型号与数量与训练步数与耗时仅说明以 BrainVision LSL Viewer 在线监测记录于隔音暗室卷积网络早停使用训练会话内留出验证
- **核心超参数与配置**：收缩线性判别采用 Ledoit-Wolf 收缩逻辑回归 L2 惩罚 C 取 0.1 与 0.05 与 0.02 共空间模式每侧保留 2 个滤波器时延嵌入在 1 Hz 至 8 Hz 堆叠 3 个副本间隔 32 ms 秩 32 可选 8 至 64 滤波器组含 4 个频带置换检验 5,000 次
- **推理速度与部署开销**：原文未披露延迟与吞吐与显存与实时系数解码窗为提示后 0 秒至 2 秒时分辨滑窗 250 ms 步长 50 ms 卷积网络测试平均 11 个 1 秒裁剪发音跨天 30.5% 想象嵌套 7.62%
- **开源产物与协议状态**：论文给出代码仓库链接与开放科学框架数据链接及词表与分区文件含一键重算脚本与仿真验证数据以可扩展数据格式与脑成像数据结构存放采用知识共享署名 4.0 许可接受后公开并分配标识符第三方本次可达不等同于作者已公开可直接运行
- **附录与补充材料要点**：附录主要为参考文献与伦理批准信息无独立附录消融失效案例包括单电极与高频对照未通过校正相邻电极高度相关与部分会话眨眼率偏高条件顺序未平衡与无肌电记录列为主要局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.06184v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个摩洛哥Darija想象与发音配对8会话64通道语料，同步音频与BIDS存档及1.11ms生产窗对齐验证扎实。

- 核心优势：预定义留一会话与子块划分并在训练会话内嵌套选择36管线，附分辨率界推导与Holm校正置换检验，防泄漏设计严密。

- 核心优势：联合生产前窗口、低于26Hz限制、去下颌环枕区及55至95Hz单独解码三重对照，系统拆解表面阳性假阳性来源。

- 主要短板：仅1名团队成员被试不支持人群建模，想象块恒在前混淆条件比较，且未记录肌电使26至45Hz贡献无法排除。

- 主要短板：想象嵌套无偏估计7.62%低于显著阈值7.63%且p=0.056，发音迁移8.68%去任一电极组即回落至不显著，处于分辨率极限波动。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
