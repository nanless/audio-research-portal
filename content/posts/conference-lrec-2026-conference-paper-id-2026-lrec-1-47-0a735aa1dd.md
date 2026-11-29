---
title: "Neural Network-assisted Analysis of Tube Vocal Tract Models"
date: 2026-11-28
draft: false
description: "针对声管形状到共振峰的非线性映射难以逐段解释的问题，DeepVocalTube 以声学仿真生成真值、用浅层多层感知机拟合再以沙普利值归因，在 80,000 个样本下对 F1、F2 与 F3 分别达到 0.9849、0.9768 与 0.9521 的决定系数，代价是线性模型完全失效且数据生成与归因耗时随规模快速增长。"
tags: ["信号处理", "可解释性", "语音", "声学响应预测"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "神经网络辅助的声管声道模型分析：从随机管形到共振峰归因"
paper_digest_original_title: "Neural Network-assisted Analysis of Tube Vocal Tract Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.47"
paper_digest_workbench_source_sha256: "cb0976d5e04fffadcb6e7dee64929936144f6bf7c54bda6ba7099e249e6d244b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.47/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.47.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "声学响应预测"
paper_digest_score: 5.6
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对声管形状到共振峰的非线性映射难以逐段解释的问题，DeepVocalTube 以声学仿真生成真值、用浅层多层感知机拟合再以沙普利值归因，在 80,000 个样本下对 F1、F2 与 F3 分别达到 0.9849、0.9768 与 0.9521 的决定系数，代价是线性模型完全失效且数据生成与归因耗时随规模快速增长。"
paper_digest_reader_sections: [{"heading":"从可变形状共振腔到元音：声管模型要回答的发音声学映射问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DeepVocalTube 全流程一览：随机管形、声学仿真、网络拟合与分段归因","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"开闭管声学仿真如何由面积向量算出共振峰频率","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"随机数据集生成与浅层多层感知机的训练设置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数据量拐点、三个共振峰精度与分段贡献的语音学一致性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现核对前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Runhui Song"},{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Johan Sjons"},{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Axel G. Ekstrom"}]
paper_digest_abstract_sha256: "9c75e0ca180c59b54eb7ddbc702e5a2948094414b28506dc960b69633b181e16"
paper_digest_sidecars: {"citation.bib":{"sha256":"e9652df98ad30468ec22c5a58dbdf6f6392c100688a1fd4ab51ca0568a8062c7","url":"/audio-research-portal/client/papers/2026-11-28/conference-0a735aa1dd2ba776ec879217/citation.bib"},"citation.json":{"sha256":"76ec1e17799594c0a01ffdd126aa15ddbf0dd02e1084fb2786841b05d1c15fbd","url":"/audio-research-portal/client/papers/2026-11-28/conference-0a735aa1dd2ba776ec879217/citation.json"},"citation.ris":{"sha256":"1ffe5ea24b7a062ede0e093a9b46198be6c10db5ab6ebff52d89f0c8cb06a56c","url":"/audio-research-portal/client/papers/2026-11-28/conference-0a735aa1dd2ba776ec879217/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7d53eb42241498636f1a3aef9a0089fd46003767ab135dd3ccb1d1256d4f1d96","url":"/audio-research-portal/client/papers/2026-11-28/conference-0a735aa1dd2ba776ec879217/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.47"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.47"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.47"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.47/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.47.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "46e3c09d9013d3654bdb19cf20767b0bb6a6495a2c65ff99e1bbf30ab5e4b626"
paper_digest_api_reader_plan_sha256: "f746e766a19befe509dc37c3e9f7dc39c5c0f140c72e1cb3ca4600b02d601e03"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "964b6141598343ccef54001f03b543b9d5887721fca3f03dc35957a518e45b81"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a577317f9492830d232c4ac28b28012cd7d4624a173f20c6f7d3acf5e7acef0"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "06b61ed3acfec28dab20d871140deadc58ce65b6ed44dd2f94b35874be0247d8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.acoustic-response-prediction","label":"声学响应预测"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 神经网络辅助的声管声道模型分析：从随机管形到共振峰归因

> 英文题目：*Neural Network-assisted Analysis of Tube Vocal Tract Models*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.47`
> DOI：`10.18653/v1/2026.lrec-1.47`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.47/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.47.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 5.3/10 | 技术严谨 6.5/10 | 实验充分 5.4/10 | 清晰度 5.6/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：方法研究

## 👥 作者与机构

- Runhui Song：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Johan Sjons：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Axel G. Ekstrom：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University

## 📌 核心摘要

**问题与瓶颈：** 人类声道可视为随构音器官运动不断变形的声共振器，其共振频率即共振峰 (formant)，其中第一共振峰 F1、第二共振峰 F2 与第三共振峰 F3 决定元音音质，是管声学建模必须通过的检验。现有研究将声道抽象为一系列等长圆柱管段，每段以长度与横截面积表征，并用电路类比算法由形状预测共振峰，但形状与共振峰之间存在强非线性，简单线性映射难以拟合，残差中仍保留大量结构信息。论文以 16 cm 长的开闭管为例，将其等分为 16 个 1 cm 管段，仅变化横截面积，如何从数万种随机管形中可靠学习面积到 F1、F2 与 F3 的映射，并定量解释每段对预测的贡献，是需要解决的瓶颈。

**核心思路与方法架构：** 与直接拟合线性回归的最接近基线相比，实质增量是保留 Fant 无损耗开闭管理论计算共振峰真值，再用浅层非线性回归器逼近该映射并以博弈论解释工具分解贡献。沿一条 16 维面积向量样本追踪，输入为 16 个在 0.1 cm2 至 10 cm2 间随机取值的面积，长度固定为 1 cm，声速取 35300 cm / s，先经标准化器 (StandardScaler) 变换为均值 0 与标准差 1 的分布，再送入多层感知机 (multilayer perceptron, MLP) 的 16 输入、64 与 32 神经元双隐层与 ReLU 非线性结构，分别输出 F1、F2 或 F3 的连续预测。传递行列式经角频率与相位角递归计算，最终由准谱函数确定峰值，并在窄段突入宽段时按 Ingard 与 Fant 式做末端修正以处理面积突变。解释侧采用沙普利加性解释 (Shapley Additive Explanations, SHAP) 的 KernelExplainer，通过扰动输入构建局部线性模型，汇总图展示全局敏感性，瀑布图展示单样本从基线均值到最终预测的增减，全程离线建模，未涉及流式或参数冻结设计。

**关键实验与核心代价：** 在 F3 敏感性测试中，同一 MLP 方法随合成数据量从 1000 个样本增至 80000 个样本，决定系数 R2（越高越好 ↑）从 0.3262 升至 0.9521，平均绝对误差 MAE（越低越好 ↓）从 285.02 Hz 降至 66.27 Hz，平均绝对百分比误差 MAPE（越低越好 ↓）从 15.39% 降至 3.51%，原文在同一连续表格中给出双方数值，比较方向明确。选定 80000 个样本后，三共振峰 5 折交叉验证结果为 F1 的 R2 为 0.9849 与 MAE 为 8.73 Hz，F2 的 R2 为 0.9768 与 MAE 为 31.37 Hz，F3 的 R2 为 0.9521 与 MAE 为 66.27 Hz，均高于线性回归在三共振峰上 R2 低于 0.32 的基线水平，示例元音 [a] 的 MLP 预测为 705 Hz、1300 Hz 与 2709 Hz，接近电路算法参考值 722 Hz、1290 Hz 与 2710 Hz。代价侧收益递减明显，80000 个样本增至 120000 个样本时 R2 仅在 0.9521 至 0.9537 间波动且均方误差 MSE 在 120000 个样本时为 9477.86，差于 100000 个样本时的 9316.56，数据生成耗时从 1000 个样本的数秒增至 120000 个样本的约 220 秒，SHAP 分析从 1000 个样本的 1 分钟内增至 80000 个样本的近 1 小时，任务为连续值回归，未安排听测。

**适用边界与深读导览：** 结论仅在无损耗开闭管、每段长度固定为 1 cm、仅面积随机变化于 0.1 cm2 至 10 cm2、真值由特定传递函数算法生成的合成条件下成立，未覆盖有损耗、长度可变、真实人声数据或管段间交互效应，作者亦明确将交互效应与超参数搜索列为未来工作。解释结论依赖 SHAP 近似而非因果干预，管道声称可用于任何按分段长度与面积参数化的声管模型，但本文仅示范 16 段情形。欲深究递归行列式与末端修正的推导可查阅下方方法概述和架构，定量对比与敏感性细节可查阅实验结果中的两张原表与相邻说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从可变形状共振腔到元音：声管模型要回答的发音声学映射问题

任何形状与尺寸确定的共振腔都存在特定频率使声波相互加强，形成较强振动。在语音产生中，这类共振频率被称为共振峰。声道可看作由唇、舌尖、舌体等发音器官不断改变形状的共振器，因此能抽象为由长度与横截面积定义的级联圆柱管。这一思想在语音科学中历史悠久，可追溯至 75 年前的电学声道类比，至今仍是计算声管声学、探讨发音声学理论现象的基础。本文提出的 DeepVocalTube 流程正是为大规模管形数据集提供神经网络辅助分析工具。

流程的输入是声管形状，输出是前 3 个共振峰频率。在本文示例中，声管总长为 16 cm，等分为 16 段，每段长 1 cm，横截面积在 0.1 cm2 至 10 cm2 之间随机变化，长度固定不变。输出的第一个、第二个和第 3 个共振峰分别记为 F1、F2 与 F3，其中前两个主要对应元音音质，第 3 个也有贡献。因此，能否准确建模这 3 个共振峰，成为检验任何大规模声管声学建模是否可信的首要标准。核心难点在于形状与频率之间高度非线性，局部收缩或扩张会以不同方式推高或压低不同共振峰。

为度量这种映射的线性程度，作者先拟合以各段面积预测共振峰频率的多元线性回归。结果显示 3 个共振峰的决定系数 R2 均低于 0.32，残差仍保留明显非线性结构。由于未做对数或多项式等非线性特征变换，线性模型只能作为诊断基线，证明必须转向非线性建模。同时，前向声学仿真虽能由形状算出频率，却不能直接回答每一段对结果的贡献有多大。神经网络虽能拟合，却是黑箱，这就引出对逐段贡献进行一致度量的需求。

语音学中的特征区域模型曾指出，仅 8 个敏感区域便足以捕捉类似自然语音的管行为，说明不同部位的扰动对共振峰具有选择性影响。本文流程的目标正是系统刻画这种发音声学关系：用大量随机管形学习形状到频率的映射，再用可解释方法量化每一段的扰动效应。贯穿全文的实例是对应开放前不圆唇元音 [a] 的一组 16 段面积组合，后续声学仿真、网络预测与归因分析都围绕该实例与全局数据集展开。

### DeepVocalTube 全流程一览：随机管形、声学仿真、网络拟合与分段归因

DeepVocalTube 包含 4 个依次衔接的环节。第一步按 16 段、每段面积在 0.1 cm2 至 10 cm2 之间随机取值生成大量管形，长度固定为 1 cm，总长保持 16 cm。第二步用基于电路理论的声学算法由每个管形计算声门到唇的传递函数，并提取前 3 个共振峰作为真值。第三步以各段面积为输入、每个共振峰频率为输出，分别训练非线性回归模型。第四步用沙普利加性解释统一度量每一段对预测的贡献，区分单个样本解释与全局敏感性解释。

要理解形状如何参数化，可先看声管分段示意。该图把复杂的声道简化为均匀切分的直管，标出开放端与闭合端以及气流方向，有助于建立从唇到喉的编号习惯。观察时请注意左右两端的标注差异与中间虚线箭头的指向，这决定了后文 A1 至 A16 的空间对应关系。只有先固定这一空间坐标，才能正确解读后续面积柱状图与归因图中前后段的语音学含义。

[![原论文 Figure 1：An open-to-closed acoustic tube, segmented into 16 equal-length segments.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-1.png)

*论文图 1：开闭声管分段示意：左侧开放对应唇，右侧闭合对应声门，中轴虚线指示气流方向（原论文 Figure 1）。*

图中显示一根水平放置的直管被等距切分为 16 个圆柱段，左侧标注开放端，右侧标注闭合端，中轴有一条向左的虚线箭头并注有气流字样。按原文说明，闭合端对应喉部声门开口，开放端对应口腔末端即唇。后续编号中 A1 靠近唇侧，A16 靠近声门侧，距离唇的厘米数从 0 cm 连续延伸至 16 cm。这种开闭设置对应无损耗开闭管假设，是后文递推计算传递行列式的物理前提。

以元音 [a] 实例为例，输入是一个 16 维面积向量，具体取值为 5.0 cm2、5.8 cm2、8.0 cm2 等，前部宽大、后部窄小。声学仿真将其映射为 3 个频率真值，网络则学习从同一向量到频率的近似映射，归因方法再把预测值拆解到 16 个分量上。训练时仅使用面积特征，不使用长度特征，因为长度在数据生成中保持恒定。整个流程适用于任何以分段参数化声管并预测其行为的方法，不限于本文选用的特定声学算法。

### 开闭管声学仿真如何由面积向量算出共振峰频率

前向仿真采用 Fant 与 Liljencrants 的无损耗开闭管算法，用数字方式复现早期电学声道类比中的行为。基本思想是沿声管逐段递推阻抗变换，用传递行列式汇总从声门到唇的声学响应。角频率由频率换算得到，相位角由角频率、段长与声速决定，相邻段面积比决定段间耦合系数。声速取 35 ℃ 下的 35,300 cm/s，段长固定为 1 cm，因此相位角随频率线性增长，而面积比只与形状有关。

为把抽象递推与具体数值联系起来，可看元音 [a] 的管形与传递函数配对图。上半为面积随距唇距离的变化，下半为声压传递随频率的变化。阅读时请先对照上半横轴 0 cm 至 16 cm 与 A1 至 A16 的标注，再看下半横轴 0 Hz 至 8,000 Hz 上 3 个红色峰点的位置与数值，这三点正是前向仿真的输出真值。注意上半纵轴为面积单位，下半纵轴为分贝，两者量纲不同，不能直接比较高低。

[![原论文 Figure 2：Tube segment parameters and predicted formant frequencies for vowel \[a\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-2.png)

*论文图 2：元音 [a] 实例管形与传递函数：上为 16 段面积分布，下为共振峰峰值位置（原论文 Figure 2）。*

图中上半显示蓝色柱状面积分布：唇侧 A1 为 5.0 cm2，A2 为 5.8 cm2，A3 至 A5 均为 8.0 cm2，A6 为 7.3 cm2，形成宽大的前腔；中后部迅速收窄，A7 为 4.5 cm2，A8 为 2.4 cm2，A9 为 2.6 cm2，A10 为 1.8 cm2，A11 为 1.2 cm2，A12 仅为 0.6 cm2；咽部附近 A13 为 1.3 cm2，A14 回升至 3.3 cm2，A15 为 1.2 cm2，A16 为 2.1 cm2。整体呈前宽后窄、咽部有局部扩张的 [a] 典型格局。这种分布说明唇侧开口较大，中部形成收缩，咽下部略有起伏，编号越小越靠近唇，编号越大越靠近声门，阅读时需保持方向感，避免前后颠倒。

图中下半显示一条随频率衰减的传递曲线，纵轴为 dB，横轴为频率。在低频段出现 3 个标有红点的显著峰，数值分别为 722 Hz、1,290 Hz 与 2,710 Hz，依次对应 F1、F2 与 F3。在约 4,000 Hz 附近还有一个未标注的较小共振峰，随后曲线单调下降至负值区间。原文指出多层感知机对该实例的预测为 705 Hz、1,300 Hz 与 2,709 Hz，与仿真真值接近，说明网络已学会该映射。该曲线起点在 0 Hz 附近约为 28 dB，峰谷交替明显，高频段衰减平滑。

由于随机管形可能出现窄段突入宽段的极端不连续，流程加入内部末端修正。当小段面积 A0 与大段面积 A 的关系满足 A0 小于 0.16 倍的 A 时，小段长度按 Ingard 与 Fant 的公式进行补偿，补偿量与大段面积及面积比开方项有关。原文强调早期针对真实声道构形的计算未加此修正，因为真实构形很少出现此类突变，但为覆盖广泛的随机声管行为，修正必不可少。按建模目的不同，还可加入其他形式的末端修正。

### 随机数据集生成与浅层多层感知机的训练设置

为训练多层感知机，作者生成 40,000 组 16 段管形的随机组合起步，每段面积在 0.1 cm2 至 10 cm2 之间独立随机取值，理论上可扩展至全部排列。为检验数据量是否充分，另生成从 1,000 至 120,000 共 8 档数据集，以对微小变化更敏感的 F3 为对象评估拟合效果。输入特征仅为面积向量，长度恒定不作为特征，但流程本身也可用于研究段长变化的影响。

网络采用 scikit-learn 中的多层感知机回归器，输入层含 16 个单元对应 16 段面积，接着是分别含 64 个与 32 个神经元的两个隐藏层，每层后接 ReLU 非线性，输出层为单个神经元，分别预测 F1、F2 或 F3，即 3 个共振峰各训练一个回归器。所有输入先经标准化处理，使每维特征均值为 0、标准差为 1，以消除量纲差异导致的梯度更新不平衡，避免收敛缓慢或训练不稳定。

训练使用 Adam 优化器，初始学习率为 0.001，批大小为 200，损失为均方误差并附加 L2 正则系数为 0.0001，随机种子固定为 42，其余参数保持默认值，共训练 500 轮。作者尝试加宽、加深网络并调整超参数，但性能无明显提升反而大幅增加训练时间，因此保留浅层结构。浅层结构已足以表达中等维度的结构化非线性，深层反而易不稳定且可解释性下降。另曾测试基于梯度提升的集成树算法，但前期结果显示其效果稳定地弱于多层感知机。评估采用 5 折交叉验证，每折以 32,000 个样本训练、8,000 个样本测试并平均指标，较小规模的 4 段与 8 段实验改用 2 折划分。

为打开黑箱，流程采用沙普利加性解释，以博弈论思想把每段面积视为参与者，把模型预测视为合作收益，计算跨越全部特征排序的平均贡献。正值表示该特征使预测高于平均输出，负值表示使其低于平均。实现上用扰动输入并构建局部线性模型的核解释器，同时提供汇总图与瀑布图，前者展示全局重要性与高低取值的方向，后者展示单样本如何从基线值累积到最终预测。模型质量以决定系数、平均绝对误差、平均绝对百分比误差、均方误差与均方根误差五项回归指标共同衡量。

### 数据量拐点、三个共振峰精度与分段贡献的语音学一致性

评测围绕合成数据的拟合质量展开，不涉及真人听测或语音识别等下游任务。数据集为随机管形与声学仿真算出的共振峰配对，输入仅为面积，输出为频率。指标方向明确：决定系数越高越好，平均绝对误差、平均绝对百分比误差、均方误差与均方根误差越低越好。16 段主实验用 5 折交叉验证平均指标，数据量敏感性实验以更易受微小变化影响的 F3 为探针，保证结论不受单一划分偶然性主导。

随数据量从 1,000 增至 80,000，F3 的决定系数由 0.3262 升至 0.9521，平均绝对误差由 285.02 降至 66.27，平均绝对百分比误差由 15.39% 降至 3.51%，均方误差同步大幅下降。超过 80,000 后收益收敛，120,000 的决定系数为 0.9537，甚至略低于 100,000 的 0.9543。在选定的 80,000 规模下，F1、F2 与 F3 的决定系数分别为 0.9849、0.9768 与 0.9521，平均绝对误差分别为 8.73、31.37 与 66.27。生成 120,000 个样本需约 220 秒，归因在 80,000 规模需近 1 小时，权衡后选用 80,000。

#### 单个元音实例的逐段归因

为理解单样本预测如何由基线累积而成，可看 3 个共振峰的瀑布图。上、中、下三排分别对应 F1、F2 与 F3，横轴为频率，红色条表示推高预测，蓝色条表示压低预测。阅读时请先找到每排底部的基线均值与顶部的最终预测，再按贡献绝对值从上到下观察 A13、A12、A11 等关键段的正负与大小。注意每排左侧标注了具体面积取值，便于对照形状。

[![原论文 Figure 3：Waterfall plots of SHAP values for predicting F1 (top), F2 (middle), and F3 (bottom) for an…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-3.png)

*论文图 3：单个 [a] 管形的三共振峰瀑布归因：由数据集均值累积到最终预测的逐段贡献（原论文 Figure 3）。*

图中显示 F1 从基线 520.666 Hz 累积至 705.342 Hz，全部为正向贡献，前 3 位为 A13 的 +53.18 Hz、A15 的 +42.33 Hz 与 A16 的 +39.67 Hz。F2 从基线 1,569.527 Hz 降至 1,300.781 Hz，主导为 A12 的 -197.77 Hz 与 A11 的 -81.20 Hz，同时 A16 贡献 +49.08 Hz。F3 从基线 2,638.612 Hz 升至 2,709.883 Hz，呈现相邻段对冲：A11 为 +144.78 Hz，A13 为 -143.27 Hz，A10 为 +142.77 Hz，A16 为 +113.00 Hz，A12 为 -110.58 Hz。最终三值与仿真真值 722 Hz、1,290 Hz、2,710 Hz 接近，排序反映咽部与中后口腔对该 [a] 实例的主导作用。这种对冲说明后口腔与咽部相邻收缩扩张会相互抵消，单独看一段无法预判整体走向，必须结合相邻段一起解读。

#### 全局敏感性与各共振峰的主导部位

瀑布图只解释单个管形，要看规律是否稳定，需看覆盖全数据集的蜂群汇总图与平均绝对值条形图。左列蜂群图横轴为沙普利值，颜色由蓝到红表示面积由小到大；右列条形图横轴为平均绝对值，数值越大说明该段总体影响越大。三行自上而下分别对应 F1、F2 与 F3，请对比前后段的条形高度与颜色分布方向。

[![原论文 Figure 4：Beeswarm summary plots (left) and bar summary plots (right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/6e563ef074fe/figure-4.png)

*论文图 4：全数据集蜂群与平均绝对值汇总：三共振峰下各段影响大小与面积方向（原论文 Figure 4）。*

图中 F1 的平均影响沿声管由前向后递减，前端 A1 为 22.19、A2 为 21.08、A3 为 20.19，末端 A11 仅为 8.87，蓝色小面积点多分布于负向，红色大面积点偏向正向，说明前腔扩大推高 F1。F2 在两端最强，A12 为 60.30、A1 为 59.47、A11 为 59.05，中部 A8 仅为 22.78。F3 最强的为 A1 的 87.18、A7 的 85.37、A13 的 81.05 与 A14 的 80.63，A11 仅为 38.22。需注意这仍是合成数据上的拟合与归因，未报告方差或置信区间，也未做真人听测验证，更高频共振峰与真实发音数据的泛化均未评测。

### 假设边界、未验证条件与复现核对前提

当前分析将每段视为独立贡献，未探索段间交互效应。语音学曾提出声道存在稳定区与不稳定区之分，验证这类非线性交互需要专门的交互建模与模型选择评估，例如信息准则比较。原文明确把交互效应留待未来工作，也未进行系统的超参数搜索，仅在加宽加深等少量尝试无明显增益后保留浅层结构，因此现有精度可能并非该数据规模下的上限。

全部真值来自无损耗开闭管仿真与随机均匀管形，并非真实发音测量的声道形状与声学记录。随机组合覆盖了大量非自然构形，虽有助于学习完整映射，却不能证明对自然元音分布的泛化能力。推理与部署的延迟、吞吐与显存开销原文未披露，归因在大规模数据下耗时显著增加，接近 1 小时的量级意味着若要在线使用，还需额外的工程优化与流式设计验证。

复现方面，原文称分析所需的软件包可在线获取，但正文证据中未给出可确认的地址，代码、权重、数据与演示的当前公开状态无法确认。超参数层面披露较为完整，包括优化器、学习率、批大小、正则系数与随机种子，附录未在本次证据中提供。复现时应固定 42 号种子、标准化流程与 5 折划分，并核对声速、段长与末端修正阈值是否一致，否则共振峰真值会发生系统偏移。

工程选型上，若目标是快速验证发音声学假设，这一流程适合作为低成本的理论探索工具：先用仿真生成真值，再用浅层网络拟合，最后用归因定位敏感部位。若目标是面向真实语音的合成或识别，则需补足真实数据评估、交互效应建模与不确定性量化。该工作的方法贡献在于把大规模合成、非线性拟合与一致归因串成可复用的分析闭环，其结论成立的前提是开闭无损耗假设与随机管形分布，代价是计算随数据量快速增长与对真实语音泛化的未知。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：声学仿真基于无损耗开闭管假设，总长 16 cm，等分 16 段，每段长 1 cm，面积 0.1 cm2 至 10 cm2，声速 35,300 cm/s 对应 35 ℃，传递函数峰值提取 F1、F2 与 F3，延迟与实时因子原文未披露
- **训练与评测数据**：合成随机管形数据，16 段面积独立随机，主实验 80,000 个样本，敏感性覆盖 1,000 至 120,000 共 8 档，5 折交叉验证每折 32,000 训练与 8,000 测试，另提及 4 段与 8 段用 2 折，元音 [a] 实例为说明用例，无真实录音
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅给出数据生成耗时约 220 秒对应 120,000 规模与归因耗时近 1 小时对应 80,000 规模
- **核心超参数与配置**：多层感知机回归器，输入 16 维，隐藏层 64 与 32 神经元，ReLU 非线性，输出单值，标准化均值 0 标准差 1，Adam 优化器初始学习率 0.001，批大小 200，均方误差加 L2 系数 0.0001，种子 42，500 轮
- **推理速度与部署开销**：原文未披露延迟吞吐显存或参数量，仅可知浅层结构在加宽加深后训练时间明显增加而精度无明显提升，归因在大规模下耗时显著
- **开源产物与协议状态**：原文称分析软件包可在线获取，但正文证据中未给出可确认的地址，代码权重数据演示的当前公开状态无法确认
- **附录与补充材料要点**：本次证据无附录内容，原文引用大量语音声学与可解释性文献，失效案例与许可限制未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.6/10** | 创新 5.3/10 | 技术严谨 6.5/10 | 实验充分 5.4/10 | 清晰度 5.6/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.5/10
- 排名：后50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.47`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.47/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.47.pdf)
- DOI：`10.18653/v1/2026.lrec-1.47`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：80000样本下F1/F2/F3的R2达0.9849/0.9768/0.9521并经5折交叉验证，显著高于线性基线R2低于0.32的水平。

- 核心优势：同一MLP在F3上完成1000至120000共8档数据量敏感性测试，完整报告R2/MAE/MAPE/MSE/RMSE及收益递减与退化证据。

- 核心优势：沿用Fant无损耗开闭管递归行列式与准谱函数并加入窄突宽末端修正，物理公式与声速长度参数交代完整。

- 主要短板：全部结论限于合成无损耗固定长度管形，未验证真实声道、有损耗或长度可变情形且管段间交互效应未探索。

- 主要短板：XGBoost持续差于MLP仅引既往工作无同期可核对数字，调参无改进仅为文字说明且4段与8段实验无结果展示。

- 主要短板：输入层描述称含长度与面积与后文仅面积作特征存在口径出入，且敏感性样本量存在40000与80000表述不一致。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
