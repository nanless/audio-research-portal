---
title: "NeoGut: Multi-Label Neonatal Bowel Sound Segmentation Framework"
date: 2026-12-16
draft: false
tags: [音频事件检测, 医疗音频, LoRA, 信号处理]
categories: [论文速递]
description: "针对新生儿腹部多声源重叠难以单独判断蠕动的难题，NeoGut 以冻结预训练表示加手工特征与时间平滑实现四标签共存识别，二值准确率 0.936 与多标签微平均 0.8820 为最强证据，代价是小样本不均衡与未验证的长时部署条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.23463"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "新生儿肠鸣音多标签识别：从噪声感知二值检测到主干可替换框架"
paper_digest_original_title: "NeoGut: Multi-Label Neonatal Bowel Sound Segmentation Framework"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.23463v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.23463v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.23463v1.pdf"
paper_digest_version_manifest_sha256: "bfdc5d004069a80afa0cba8ff98559c1d2fe86b886622feb954bcf720b3264d7"
paper_digest_primary_task: "音频事件检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"application","id":"application.medical","label":"医疗音频"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.signal-processing","label":"信号处理"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对新生儿腹部多声源重叠难以单独判断蠕动的难题，NeoGut 以冻结预训练表示加手工特征与时间平滑实现四标签共存识别，二值准确率 0.936 与多标签微平均 0.8820 为最强证据，代价是小样本不均衡与未验证的长时部署条件。"
paper_digest_reader_sections: [{"heading":"新生儿腹部声音为何不能只做蠕动有无判断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条任务线共用同一预处理与受试者独立评估","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结声谱变换器如何结合手工特征与双向时序","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双分支投影与辅助摩擦头如何支撑四标签共存","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"噪声感知二值检测与三主干多标签识别的定量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时序建模与手工特征取舍的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"小样本与标签不均衡下的适用边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Electrical and Computer Systems Engineering, Monash University, Clayton, VIC 3800, Australia"],"name":"Hosna Nasiriyan Rad"},{"affiliations":["Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia","Grace Neonatal Intensive Care Unit, The Children’s Hospital at Westmead, Sydney, NSW, Australia"],"name":"Archana Priyadarshi"},{"affiliations":["Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia"],"name":"Stephanie Morakeas"},{"affiliations":["Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia"],"name":"Mark Tracy"},{"affiliations":["School of Biomedical Engineering, The University of Sydney, Camperdown, NSW 2006, Australia"],"name":"Alistair McEwan"},{"affiliations":["Monash Newborn, Monash Children’s Hospital, and the Department of Paediatrics, Monash University, Clayton, VIC 3800, Australia"],"name":"Atul Malhotra"},{"affiliations":["Department of Electrical and Computer Systems Engineering, Monash University, Clayton, VIC 3800, Australia"],"name":"Faezeh Marzbanrad"}]
paper_digest_abstract_sha256: "3f3b45611bbb3edeffec702cb9661c7d9c97ad047478e192922adeb0973c7095"
paper_digest_sidecars: {"citation.bib":{"sha256":"1acbceea1885fa64d8fd0e96e259af30965d874868c0ce758328622c9dabfc8c","url":"/audio-research-portal/client/papers/2026-12-16/2612-23463/citation.bib"},"citation.json":{"sha256":"e9a75bf9eadcec6c52049b81e1763eff1cdabbda901816666f38ff1eb4d71984","url":"/audio-research-portal/client/papers/2026-12-16/2612-23463/citation.json"},"citation.ris":{"sha256":"7de89ea0345bc2479acf8bc6b902d938e3a1b360b6c5a0305f7dbb7db1ed7a63","url":"/audio-research-portal/client/papers/2026-12-16/2612-23463/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c747f0f754e8dbd1d8fe0833c29103cbfa755fc784ab7185bbdafdfef5033fa1","url":"/audio-research-portal/client/papers/2026-12-16/2612-23463/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "dc1798889c0c8421ff2d44095f80900651e7bf23c1d9fd0bd8f20381e5dec704"
paper_digest_api_reader_plan_sha256: "0b4967a9fc5562d697e2d59067007b64482b650cbf4e1c06f5ec35a6ca4d2131"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e2144e489acc5eec23c9a778baa97411e89c159e9077cf38c093ce7e4af20096"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0756e0a927c6ac1bc008901146ddf9405200d10ae11b0861fc651b222fbf77ec"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ac3854092b2139a04de8aab9bcfd7e82c63ccb748efba91a7d807b663bfffe0b"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "001f6a3e5cf5fa3eda99c41486b24e1d2bd8f2bcf22d918cceae12c1f972f40f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 新生儿肠鸣音多标签识别：从噪声感知二值检测到主干可替换框架

> 英文题目：*[NeoGut: Multi-Label Neonatal Bowel Sound Segmentation Framework](https://arxiv.org/abs/2612.23463v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.5/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Hosna Nasiriyan Rad：Department of Electrical and Computer Systems Engineering, Monash University, Clayton, VIC 3800, Australia
- Archana Priyadarshi：Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia；Grace Neonatal Intensive Care Unit, The Children’s Hospital at Westmead, Sydney, NSW, Australia
- Stephanie Morakeas：Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia
- Mark Tracy：Department of Neonatology, Westmead Hospital Neonatal Intensive Care Unit, Sydney, NSW, Australia
- Alistair McEwan：School of Biomedical Engineering, The University of Sydney, Camperdown, NSW 2006, Australia
- Atul Malhotra：Monash Newborn, Monash Children’s Hospital, and the Department of Paediatrics, Monash University, Clayton, VIC 3800, Australia
- Faezeh Marzbanrad：Department of Electrical and Computer Systems Engineering, Monash University, Clayton, VIC 3800, Australia

## 📌 核心摘要

**问题与瓶颈：** 新生儿喂养依赖胃肠蠕动，但肠鸣音幅度低且与心脏音、摩擦伪迹及新生儿重症监护室（Neonatal Intensive Care Unit，NICU）设备与呼吸支持噪声同时出现，常规短时听诊仅覆盖不足 24 小时 1% 的过程且主观性强。既有新生儿研究多把任务简化为蠕动音与非蠕动（non-peristaltic）二分类，把生理与环境干扰合并为单一负类，含干扰的窗口若直接丢弃也会连带丢弃同时存在的胃肠活动。输入为经右下腹仰卧位采集的约 60 秒腹部录音，采样频率为 4 kHz，输出为每个 6 秒窗口上蠕动音、心脏音、摩擦噪声与环境噪声 4 个可同时为阳性的二值标签，难点在于弱目标与重叠干扰的共存建模而非互斥分类。

**核心思路与方法架构：** 与最接近的既有新生儿集成方法相比，本文增量是保留预训练音频表示主体并增加手工特征、任务特定辅助监督与标签独立时序后处理，同时保持主干可替换的模块化设计。多标签分类指允许同一分析窗口同时标注多个声源的识别方式，预训练音频表示指在大规模外部音频上预先学习并迁移至新生儿腹部声音的特征，低秩适配（Low-Rank Adaptation，LoRA）指冻结原始主干参数、仅训练注入注意力投影的低秩增量的参数高效适配方法，隐半马尔可夫模型（Hidden semi-Markov Model，HSMM）指显式建模每种声源状态持续时间的时序平滑方法。信号先经 20 至 1800 Hz 巴特沃斯带通滤波并从 4 kHz 重采样至 16 kHz，二分类分支中音频频谱变换器（Audio Spectrogram Transformer，AST）冻结编码并与手工特征拼接后经双向门控循环单元与注意力分类，多标签分支中预训练表示与通用组及摩擦敏感组手工特征经各自投影融合后由多层感知机输出 4 个标签的独立对数几率（logit，\(\log(p/(1-p))\)）。训练时主分类器与摩擦辅助头联合优化二值交叉熵，推理时主头与辅助头的摩擦概率按验证集选择的融合权重合并，再对每个标签的窗级概率序列用训练集估计的 HSMM 独立平滑，二值判定阈值原文未说明。

**关键实验与核心代价：** 在 49 例新生儿腹部录音的留一受试者交叉验证中，二分类噪声感知设置下本文 AST 模型的准确率为 0.936，高于同一设置下既有集成方法的 0.920，曲线下面积（Area Under the Curve，AUC，越高越好 ↑）为 0.925，高于既有方法的 0.694，宏平均 F1（macro-F1，越高越好 ↑）为 0.834，高于既有方法的 0.732，但蠕动类精确率为 0.961，低于既有方法的 0.975，形成例外。多标签任务经 HSMM 后处理后，NeoGut-AST 的微平均 F1（micro-F1，越高越好 ↑）为 0.8820、宏平均 F1 为 0.8430，高于适配的文献 AST 方法的 0.7681 与 0.7046，也高于适配的文献 HuBERT 方法的 0.8023 与 0.5407，分标签上 NeoGut-BEATs 的环境噪声 F1 为 0.7800 且蠕动音 F1 为 0.9627，NeoGut-AST 的摩擦噪声 F1 为 0.7235，NeoGut-HuBERT 的心脏音 F1 为 0.9221，显示无单一主干在 4 个标签上同时领先。主导代价与消融显示，二分类中 HSMM 使准确率从 0.936 变为 0.934、宏平均 F1 从 0.834 变为 0.827 而未被保留，多标签中 HSMM 则使 3 个完整配置的微平均与宏平均 F1 均提升，完整 214 维手工特征与 6 秒窗口在对照后被保留，单分支加 LoRA 宏平均 F1 几乎无变化而双分支加辅助监督需与 LoRA 联合才高于同组其余配置，原文未披露延迟、吞吐与显存实测。

**适用边界与深读导览：** 结论成立依赖单中心 49 例、每例约 60 秒短记录、6 秒窗口划分、受试者独立评估且外部噪声伪受试者仅加入训练、验证与测试仅用原始新生儿窗口的前提，未覆盖长时连续监护、婴儿啼哭与呼吸支持等环境噪声细分类、胎龄 27 至 43 周与出生后 1 至 133 天发育差异分层以及床旁实时部署失效场景。值得重点核查的是手工特征分组与辅助摩擦监督为何在冻结主干时失效而与低秩适配联合时增益，以及窗前共享循环建模与窗后按标签独立持续时间建模在二分类与多标签中效果相反的内在原因。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 新生儿腹部声音为何不能只做蠕动有无判断

新生儿喂养是否顺利不只取决于吃进奶量，还取决于吞咽、胃肠转运与肠蠕动等连续生理过程，早产儿常出现喂养不耐受，需要暂停肠内喂养并让肠道休息，进而推迟达到全肠内喂养的时间，肠鸣音是气体与液体在肠收缩期相互作用产生的声学表现，可从腹壁表面无创采集，有望作为胃肠功能的替代标志，常规床旁听诊一次仅约 3 分钟，不足 24 小时周期的 1%，且带有主观性并受操作者经验与环境干扰影响，难以刻画长时间动态变化。

新生儿重症监护室的声学环境比成人病房更为复杂，蠕动音本身幅度微弱，同时可能叠加心音、呼吸音、摩擦伪迹以及设备报警、说话声与持续气道正压通气相关的腹胀噪声，采集时必须保持轻柔接触以适合脆弱早产儿，这些声源在同一 6 秒窗口内可以共存而非互斥，若把所有非蠕动干扰合并为单一类别并直接丢弃受污染片段，也会丢掉其中包含的胃肠活动信息，因此需要把干扰显式区分而非简单剔除，这正是二分类向多标签扩展的临床动机。

既有成人研究多在受控采集或均衡子集上评估，近期可穿戴连续监测在约 136 小时 27 名成人的数据中肠鸣音占比仅 0.0089，中位 F1 为 0.73，事件稀疏与背景噪声显著影响检出，信噪比高于 4 dB 时检出率与精确率明显提升，新生儿既往工作把任务简化为蠕动与非蠕动的二分类，把生理与环境干扰都压入非蠕动类，预训练音频表示在成人肠鸣音检测与模式分类上显示出迁移潜力，但尚未解决新生儿腹部多声源重叠识别问题，本文先以噪声感知训练加固二值检测，再以多标签同时识别 4 种声源。

评价口径需要先讲清，蠕动与心音高发而摩擦与环境噪声低发，稀疏类别的漏检容易被总体准确率掩盖，本文后续以宏平均 F1 与微平均 F1 区分对待，前者对 4 个标签等权平均而后者先合并所有标签的真正例与假正例再计算，样本平均则先算每一窗口的 F1 再平均，只有受试者独立的留一受试者交叉验证才能避免同一新生儿的片段同时出现在训练与测试中，外部增强样本仅加入训练而不进入验证与测试，以保证对未见新生儿的评估公平。

### 两条任务线共用同一预处理与受试者独立评估

研究所用腹部声音来自 49 名入住 3 级新生儿重症监护室的新生儿，出生胎龄中位 33 周范围 27 周至 43 周，出生体重中位 1,892 g 范围 580 g 至 4,600 g，记录日龄为 1 天至 133 天，每名新生儿在仰卧位下于右下腹象限以 3M Littmann 3200 型数字听诊器膈膜模式采集约 60 秒录音，采样率为 4 kHz 并经蓝牙传输至研究电脑，由新生儿专家结合同步超声在 ELAN 中标注蠕动音、心音与各类干扰的起止与持续时间，为后续窗口切分提供时间依据。

二值与多标签实验共用同一预处理，先以巴特沃斯带通滤波器保留 20 Hz 至 1,800 Hz 成分，该上限是在 1,800 Hz、1,900 Hz 与 2,000 Hz 对比后保留的选择，信号随后从 4 kHz 重采样至 16 kHz 以兼容预训练音频模型，多标签任务按 6 秒窗口切分并保留时间顺序与受试者归属，共得到 2,665 个分析窗口，手工特征归一化与类别权重仅由训练受试者拟合，验证与测试不受影响，外部增强样本同样仅加入训练。

多标签把每一 6 秒窗口表示为 4 个独立二值目标，分别为蠕动音、心音、摩擦噪声与环境噪声，其中环境噪声合并报警、监护仪与说话声，只要对应事件与窗口有重叠即判为正，因此同一窗口可同时为多个标签的正例，这种共存标注保留了新生儿腹部声音的重叠本质，下表列出 4 个标签在 2,665 个窗口中的正窗口数与占比，可直观看到高发与低发标签的悬殊差距。

| Label | Positive windows | Prevalence (%) |
| --- | --- | --- |
| Peristaltic sound | 2456 | 92.2 |
| Heart sound | 2289 | 85.9 |
| Rubbing noise | 1170 | 43.9 |
| Environmental noise | 907 | 34.0 |

表中蠕动音 2,456 个占比 92.2% 与心音 2,289 个占比 85.9% 明显高于摩擦噪声 1,170 个占比 43.9% 与环境噪声 907 个占比 34.0%，按原文算一步可验证 2,456 除以 2,665 约为 0.9218 即 92.2%，标签并不互斥，二值任务仍保留蠕动与非蠕动的划分并在训练中加入外部噪声伪受试者，多标签则同时识别 4 个声源，评估采用留一受试者交叉验证，每折留 1 名新生儿测试，其余新生儿中 20% 受试者作验证用于模型选择与超参调优，测试新生儿全程不可见，手工特征归一化与类别权重也仅由训练受试者拟合。

### 冻结声谱变换器如何结合手工特征与双向时序

二值分支的目标是在含干扰条件下判断每一窗口是否为蠕动，流程先经过预处理与窗口切分，再并行提取冻结的声谱变换器表示与手工声学特征，经融合后以双向门控循环单元建模受试者内时间顺序，最后以注意力全局上下文增强当前窗口表示，下图展示了从腹部录音到二分类输出的完整走向，可对照后续张量变化理解各分支的拆分与汇合位置。

![原论文 Figure 1：Overview of the proposed framework for binary neonatal peristaltic-sound detection.](/audio-research-portal/images/papers/2612.23463/figure-1-754c07470393b231.png)

*论文图 1：二值蠕动检测流程：冻结声谱表示与手工特征融合后经双向时序与注意力分类（原论文 Figure 1）。*

图中左侧蓝色块为录音、预处理与窗口切分，中间上方绿色块为冻结的预训练 AST 与其输出的声谱表示，下方黄色块为时域、频域、倒谱与小波四组手工特征及其表示，两路在紫色特征融合处汇合，随后粉色双向门控循环单元输出窗口表示并分出一路经注意力得到上下文向量，两者在加号处拼接后送入二分类器，输出蠕动或非蠕动，箭头方向均为前向推理方向，不包含反向梯度回路，颜色与线型仅用于区分模块而非性能高低。

以 1 秒新生儿腹部片段为例，在 4 kHz 下对应 4,000 个采样点，经 20 Hz 至 1,800 Hz 滤波后仍为 4,000 点，重采样至 16 kHz 后变为 16,000 点，实际分类以第 \(i\) 个 6 秒窗口为单位即 96,000 点，1 秒仅占窗口的六分之一，需与前后 5 秒拼接成窗，窗内 AST 分支输出维度原文未披露的声谱向量，手工分支输出时域统计、偏度、峰度、能量、谱形状、梅尔频率倒谱系数及其差分、对数梅尔带能量与小波子带能量等多组标量，向量经各自投影后与预训练表示拼接，双向门控循环单元每方向 128 个隐单元，拼接后为 256 维窗口表示，再与注意力上下文向量拼接后送入分类器。

训练时 AST 以音频集微调检查点初始化并保持冻结，仅优化融合、循环、注意力与分类器参数，采用加权交叉熵补偿类别不均衡，权重仅由真实新生儿训练录音计算，外部持续气道正压、泡泡持续气道正压、水泡声、哭声与心音等噪声按 6 秒切分后作为独立伪受试者归入非蠕动类，仅加入训练而不进入验证与测试，最终保留注意力版本而不加隐半马尔可夫平滑，窗口级判定阈值比较符与相等时归属原文未披露，不作补充，验证集仅用于模型选择与早停。

### 双分支投影与辅助摩擦头如何支撑四标签共存

多标签分支允许蠕动、心音、摩擦与环境噪声在同一窗口内同时为正，架构保持主干可替换，手工特征拆分为通用与摩擦敏感两路并各经独立投影，另设摩擦辅助头提供任务监督，窗口级概率再经逐标签隐半马尔可夫模型平滑，下图给出从波形示例到最终四标签输出的完整结构，可对照双分支汇合与辅助头位置阅读，有助于理解此处融合与跨库检索的不同分工。

![原论文 Figure 2：Overview of the proposed NeoGut framework for multi-label neonatal abdominal acoustic-source…](/audio-research-portal/images/papers/2612.23463/figure-2-03fa8c4209f8fc1e.png)

*论文图 2：多标签识别框架：双路手工投影与预训练表示融合后经主辅分类与时间平滑输出四标签（原论文 Figure 2）。*

图中顶部虚线框内为 3 秒代表性波形，自上而下分别为蠕动、心音、摩擦噪声与环境噪声，可见心音呈周期性短脉冲而摩擦多为孤立尖峰，左侧蓝色纵列为录音、预处理、窗口切分、预训练音频模型与预训练表示，右侧橙色大框为手工特征，其中通用特征与附加摩擦特征各经投影后与预训练表示在蓝色特征融合处汇合，红色多标签分类器内主预测输出 4 个标签而虚线辅助摩擦头单独预测摩擦，两者在加号处按验证集选择的融合权重合并，再经浅蓝色隐半马尔可夫时间精修得到绿色最终预测。

为考察预训练表示本身的迁移能力，3 种主干在冻结且训练设置相同时先作直接比较，均不引入低秩自适应与双分支辅助监督，评价采用留一受试者交叉验证的汇合预测，下表列出 AST、HuBERT 与 BEATs 的微平均、宏平均与加权 F1，可为后续完整框架的主干选择提供依据，并初步揭示噪声相关标签的敏感度差异。

| Backbone | Micro-F1 | Macro-F1 | W-F1 |
| --- | --- | --- | --- |
| AST | 0.8579 | 0.8069 | 0.8583 |
| HuBERT | 0.8342 | 0.7669 | 0.8338 |
| BEATs | 0.8594 | 0.8162 | 0.8594 |

冻结比较中 BEATs 以微平均 0.8594 与宏平均 0.8162 略高于 AST 的 0.8579 与 0.8069，HuBERT 则为 0.8342 与 0.7669，加权 F1 走向一致，差异提示主干对噪声相关标签敏感度不同，此处融合指预训练表示与两路投影特征的拼接而非跨库检索，完整 NeoGut 在此基础上引入低秩自适应，仅在注意力投影中加入可训练低秩增量而原始主干保持冻结，增量与融合分类部件联合优化，主分类器对 4 个标签输出独立对数几率并以逐标签加权二值交叉熵训练，辅助头只预测摩擦并在推理时与主输出加权合并，权重仅由验证集选择，外部环境与摩擦示例仅作训练伪受试者，验证与测试保持纯新生儿窗口。

### 噪声感知二值检测与三主干多标签识别的定量对比

评测均采用受试者独立的留一受试者交叉验证，所有指标由各折留测新生儿的汇合预测计算，而非先算每折再平均，训练规模、码率与因果流式条件在比较组间保持一致，外部增强与手工归一化参数均不接触测试，二值侧重准确率、受试者工作特征曲线下面积与宏平均 F1 并重，多标签同时报告微平均、宏平均、加权与样本平均 F1 以区分高发与低发标签的不同代价，人工听测缺席而神经代理指标亦未使用，均为分类计数指标。

#### 二值噪声感知检测

二值最终模型为声谱变换器结合手工特征、双向门控循环单元与注意力的配置，不含隐半马尔可夫平滑，对照的既往集成方法在同一噪声感知设置下重评，而非沿用其原文数字，训练仅在非蠕动类中加入外部噪声伪受试者，验证与测试保持原始新生儿窗口，下表列出准确率、曲线下面积、宏平均与加权 F1 及蠕动类的召回、精确率与 F1，可直接读出召回与精确率的此消彼长。

| Model | ACC | AUC | MA-F1 | W-F1 | REC | PRE | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Previous ensemble [10] | 0.920 | 0.694 | 0.732 | 0.912 | 0.937 | 0.975 | 0.956 |
| Proposed AST model | 0.936 | 0.925 | 0.834 | 0.935 | 0.967 | 0.961 | 0.964 |

提议模型以准确率 0.936 高于既往集成的 0.920，宏平均 F1 以 0.834 高于 0.732，曲线下面积从 0.694 跃升至 0.925 为差异最大处，加权 F1 为 0.935 高于 0.912，蠕动类召回 0.967 高于 0.937 而精确率 0.961 略低于 0.975，F1 则以 0.964 高于 0.956，按原文算一步可核对提议模型的蠕动 F1 约为 2 乘 0.961 乘 0.967 除以两者之和即 0.964，总体为以少量精确率代价换取召回与整体区分度的提升，未胜出项为精确率一列，需如实指出。

#### 时间平滑对完整框架的作用

完整 NeoGut 选定低秩自适应双分支加辅助摩擦监督的配置后，分别以 BEATs、HuBERT 与 AST 实例化并比较隐半马尔可夫前后，时序参数仅由训练受试者估计而发射尺度与相关后处理参数仅由验证选择，测试保持未见，下表以前后两组微平均与宏平均展示增益，可判断平滑是否对所有主干一致有效，并与二值任务中平滑无效形成对照。

| Model | Micro-F1 | Before HSMM Macro-F1 | Micro-F1 | After HSMM Macro-F1 |
| --- | --- | --- | --- | --- |
| NeoGut-BEATs | 0.8653 | 0.8281 | 0.8777 | 0.8372 |
| NeoGut-HuBERT | 0.8389 | 0.7769 | 0.8624 | 0.8030 |
| NeoGut-AST | 0.8724 | 0.8297 | 0.8820 | 0.8430 |

三配置经平滑后均提升，NeoGut-AST 从微平均 0.8724 升至 0.8820，宏平均从 0.8297 升至 0.8430，为三者中总体最高，NeoGut-BEATs 从 0.8653 升至 0.8777，宏平均从 0.8281 升至 0.8372，NeoGut-HuBERT 从 0.8389 升至 0.8624，宏平均从 0.7769 升至 0.8030，增幅最大，说明逐标签两状态模型对持续性与状态时长建模有助于窗口级分类，而二值任务中平滑未带来增益因而未被保留，体现时间信息加入位置不同则效果不同，训练时双向利用过去与未来而平滑在推理后独立执行。

#### 四标签细节与跨主干分工

下表保留 26 行 6 列，列出改编文献方法与 3 种 NeoGut 配置在平滑后的逐标签精确率、召回率、F1 及真正例与假负例数，改编方法保留各自原有预处理与切分因而标签支持数与 6 秒窗口的 2,665 体系不同，需按各自支持数理解分母，例如蠕动支持数在改编 AST 方法中为 1,410 加 244 而在 NeoGut 中为 2,451 加 5，不可跨体系直接比绝对计数，需对比同体系内的精确率与召回率。

| Model Label | Precision | Recall | F1 | TP | FN |
| --- | --- | --- | --- | --- | --- |
| Peristaltic sound | 0.8570 | 1.0000 | 0.9230 | 2452 | 0 |
| Heart sound | 0.8238 | 1.0000 | 0.9034 | 2357 | 0 |
| Adapted HuBERT method [13] |  |  |  |  |  |
| Rub noise | 0.6760 | 0.2238 | 0.3363 | 169 | 586 |
| Environmental noise | 0.0000 | 0.0000 | 0.0000 | 0 | 873 |
| Peristaltic sound | 0.9313 | 0.8525 | 0.8902 | 1410 | 244 |
| Heart sound | 0.8645 | 0.8112 | 0.8370 | 1250 | 291 |
| Adapted AST method [14] |  |  |  |  |  |
| Rub noise | 0.5672 | 0.6827 | 0.6196 | 540 | 251 |
| Environmental noise | 0.5126 | 0.4366 | 0.4715 | 265 | 342 |
| Peristaltic sound | 0.9298 | 0.9980 | 0.9627 | 2451 | 5 |
| Heart sound | 0.8574 | 0.9873 | 0.9178 | 2260 | 29 |
| NeoGut-BEATs |  |  |  |  |  |
| Rub noise | 0.6553 | 0.7248 | 0.6883 | 848 | 322 |
| Environmental noise | 0.8494 | 0.7211 | 0.7800 | 654 | 253 |
| Peristaltic sound | 0.9225 | 0.9837 | 0.9521 | 2416 | 40 |
| Heart sound | 0.8584 | 0.9961 | 0.9221 | 2280 | 9 |
| NeoGut-HuBERT |  |  |  |  |  |
| Rub noise | 0.7247 | 0.7111 | 0.7179 | 832 | 338 |
| Environmental noise | 0.6576 | 0.5865 | 0.6200 | 532 | 375 |
| Peristaltic sound | 0.9226 | 0.9947 | 0.9573 | 2443 | 13 |
| Heart sound | 0.8581 | 0.9930 | 0.9206 | 2273 | 16 |
| NeoGut-AST |  |  |  |  |  |
| Rub noise | 0.7045 | 0.7436 | 0.7235 | 870 | 300 |
| Environmental noise | 0.8029 | 0.7409 | 0.7706 | 672 | 235 |

蠕动识别在 3 种 NeoGut 中均高于 0.95，其中 NeoGut-BEATs 以 0.9627 为蠕动最高并以环境噪声 0.7800 为环境最高，对应真正例 2,451 与假负例 5 及环境真正例 654 与假负例 253，NeoGut-HuBERT 以心音 0.9221 为心音最高，NeoGut-AST 以摩擦 0.7235 为摩擦最高而总体微平均 0.8820 与宏平均 0.8430 居首，改编 HuBERT 方法微平均 0.8023 而宏平均仅 0.5407，其环境噪声三项均为 0.0000，对应真正例 0 与假负例 873，构成明确失效案例。

改编 AST 方法微平均 0.7681 而宏平均 0.7046，比较时须注意两者原为成人肠鸣音检测或模式分类且切分不同，属于间接对照而非原方法最优排名，宏平均对低发噪声等权而微平均受高发蠕动主导，样本平均则先按窗口平均，口径不同不可混读，真正例与假负例之和即为该标签支持数，分母随切分而变，不可跨体系比绝对计数。

### 时序建模与手工特征取舍的消融证据

消融以 BEATs 为参照主干并在隐半马尔可夫之前比较，以隔离外部增强、窗口时长、循环建模、低秩自适应与手工特征分支各自的联合差异，多因素同变时只报联合差异而不重复归因，验证集仅用于选择融合权重与发射尺度，测试保持受试者独立，下文先看二值按加入顺序的增量，再看多标签双分支与手工取舍的走向。

二值消融按加入顺序逐步累加部件，以准确率、宏平均 F1 与召回及非蠕动类 F1 与召回观察增量，基线为仅声谱变换器表示的配置，随后依次加入双向门控循环单元、手工特征、注意力与隐半马尔可夫平滑，下表列出 6 行 6 列，可逐行读出每一增量的收益与代价，并定位最优组合与未带来增益的部件。

| Configuration | ACC | MA-F1 | MA-REC | NP-F1 | NP-REC |
| --- | --- | --- | --- | --- | --- |
| AST | 0.897 | 0.746 | 0.751 | 0.550 | 0.562 |
| + BiGRU | 0.929 | 0.811 | 0.793 | 0.662 | 0.616 |
| + HCF | 0.934 | 0.820 | 0.795 | 0.677 | 0.616 |
| + Attention | 0.936 | 0.834 | 0.826 | 0.704 | 0.685 |
| + HSMM | 0.934 | 0.827 | 0.813 | 0.691 | 0.658 |

仅 AST 时准确率 0.897 而宏平均 F1 为 0.746，加入双向门控循环单元后升至 0.929 与 0.811，非蠕动 F1 从 0.550 升至 0.662，再加入手工特征后为 0.934 与 0.820，再加入注意力后达 0.936 与 0.834 且非蠕动召回从 0.616 升至 0.685 为最优，进一步加隐半马尔可夫后回落至 0.934 与 0.827，因而最终二值保留注意力版本而不做平滑，表明时序建模对二值增益最大而平滑在此任务上无益，训练时双向同时利用过去与未来上下文而推理需整段序列。

多标签以 BEATs 为参照的消融显示外部增强在所报告指标上均有提升，4 秒、6 秒与 8 秒窗口中 6 秒总体最优因而保留，叠加双向门控循环单元并未超越仅 BEATs 的配置因而未被保留，冻结与低秩自适应单分支差异很小而双分支加辅助摩擦监督在冻结时宏平均降至 0.8012，结合低秩自适应后明显回升并在该组消融中达到最优且改善摩擦识别，提示有限自适应需与特征分离及辅助监督配合才显效，缺失对照为循环与平滑联合使用的组合未评估。

手工特征侧比较无手工、32 维、64 维、128 维与完整 214 维子集，完整集在三项指标上最高因而保留，说明有用信息分散在多组特征而非集中于小子集，低秩自适应在单分支上变化很小而在双分支辅助配置上提升最明显，摩擦与环境噪声因正例较少且内部异质而性能低于高发标签，环境噪声单标签的异质性尤为突出，细分哭声与持续气道正压等需更多示例而未建模，构成未评测范围。

### 小样本与标签不均衡下的适用边界与复现前提

结论的前提是 49 名新生儿的量级数据与每名约 60 秒短录音，尽管留一受试者交叉验证避免受试者泄漏，仍需更大独立队列验证泛化，胎龄 27 周至 43 周与日龄 1 天至 133 天跨度大而样本不足以按成熟度分层，胃肠动力随成熟变化可能带来声学差异，原文未做年龄分层评估，单中心采集与特定听诊器型号也限制外推，对更长且更少受控的连续监测的评价仍待开展。

标签不均衡与定义粗细构成第二重边界，蠕动与心音高发而摩擦与环境低发，噪声类内部变异大，环境噪声把哭声、持续气道正压、报警与说话合并为一标签，比其他三类更异质，细分需更多示例因而未建模，改编文献方法的切分不同导致支持数差异，对比只能视为间接，缺人工听测而仅以分类计数指标评价，未报告方差与置信区间，失效案例仅能从环境 0.0000 等极端值间接推断，未胜出项与负结果已在上文如实指出。

部署条件尚未验证，长时连续监测与家长或非熟练者采集的录音质量指示、源特定去噪与质量指数均属展望，未披露流式分块、前瞻窗口、采样步数、相对实时系数、延迟与显存，双向门控循环单元在训练时同时利用过去与未来上下文，推理需整段序列而非逐帧因果，隐半马尔可夫为推理后按标签独立平滑而非训练时联合学习，选型上可按目标声源选主干，蠕动与环境侧重 BEATs，心音侧重 HuBERT，摩擦与总体侧重 AST，此处融合指特征拼接而非跨库检索，宏平均与样本平均口径不可混用。

复现前提上预处理、窗口、伪受试者划分、冻结范围与验证选择均有交代，但判定阈值比较符与相等时归属、注意力维度、多层感知机结构、低秩秩数与优化器学习率批大小等原文未披露，温度等缺值不补，论文正文给出比特桶链接并声明知识共享署名非商业性 4.0 许可，本轮未完成该链接的可达性验证，尚不能断言代码与权重当前可用，数据涉及新生儿伦理同意无直接下载，演示试听需对照基线自行验证，本文未编造听感或网址。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 4 kHz 采集，经 20 Hz 至 1,800 Hz 巴特沃斯带通滤波后重采样至 16 kHz，多标签以 6 秒窗口切分，对比过 1,800 Hz 与 1,900 Hz 及 2,000 Hz 上限后保留 1,800 Hz，通道数与帧步长原文未披露
- **训练与评测数据**：49 名新生儿腹部录音，每名约 60 秒，胎龄中位 33 周范围 27 周至 43 周，体重中位 1,892 g 范围 580 g 至 4,600 g，日龄 1 天至 133 天，多标签共 2,665 个 6 秒窗口，留一受试者交叉验证，非测试集中 20% 受试者作验证，外部噪声仅加入训练
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，仅说明声谱变换器以音频集微调检查点初始化并冻结，低秩自适应仅更新增量，时间模型参数仅由训练受试者估计
- **核心超参数与配置**：二值双向门控循环单元每方向 128 个隐单元，加权交叉熵权重与手工特征归一化仅由训练集拟合，多标签每标签独立正类权重，低秩秩数与目标模块原文未披露，融合权重与发射尺度仅由验证集选择，判定阈值比较符与相等时归属原文未披露
- **推理速度与部署开销**：原文未披露相对实时系数与延迟吞吐及显存占用，二值最优不含时间平滑，多标签推理需经逐标签两状态隐半马尔可夫平滑，具体步数与缓存原文未披露
- **开源产物与协议状态**：论文正文给出比特桶代码链接并声明知识共享署名非商业性 4.0 许可，本轮未完成该链接的可达性验证，尚不能断言代码与权重当前可用，数据涉及伦理同意无直接下载
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.23463v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：二分类噪声感知下准确率 0.936、AUC0.925、宏平均 F1 为 0.834，均高于既有集成方法的 0.920、0.694、0.732。

- 核心优势：多标签 NeoGut-AST 微平均 0.8820 宏平均 0.8430 高于适配文献方法的 0.7681/0.7046 与 0.8023/0.5407，且 HSMM 使三个完整配置微宏平均均提升。

- 主要短板：蠕动类精确率 0.961 低于既有集成的 0.975 为唯一逆向格，且无单一主干在 4 个标签上同时领先。

- 主要短板：两种适配文献方法保留各自原始分割致标签支撑数与表 1 不同，仅能作间接比较而非原始方法最优排名。

- 主要短板：判定阈值比较符、LoRA 秩与目标层、融合权重与发射尺度数值及训练超参与硬件均未披露，且无置信区间与显著性检验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
