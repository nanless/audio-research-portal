---
title: "ConvSeqBoost: A CNN-LSTM-AdaBoost Framework for Binary Respiratory Diagnosis-Label Prediction and Shortcut Auditing on ICBHI 2017"
date: 2026-12-23
draft: false
tags: [音频分类, 集成学习, CNN, RNN, 模型评估]
categories: [论文速递]
description: "在患者隔离的 ICBHI 2017 二分类任务上，两级 CNN–LSTM 与 AdaBoost 融合达到的合并周期平衡准确率可由元数据或年龄规则复现，且掩盖了儿科患者漏诊与设备外推失效。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33288"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "呼吸声诊断的两级融合与年龄、设备捷径审计"
paper_digest_original_title: "ConvSeqBoost: A CNN-LSTM-AdaBoost Framework for Binary Respiratory Diagnosis-Label Prediction and Shortcut Auditing on ICBHI 2017"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33288v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33288v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33288v1.pdf"
paper_digest_version_manifest_sha256: "8b0fd214e61a3a5daeac7c2da8ba6b3343c6452d5091871e992540e180842ac6"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.ensemble-learning","label":"集成学习"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "集成学习"
paper_digest_score: 5.8
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "在患者隔离的 ICBHI 2017 二分类任务上，两级 CNN–LSTM 与 AdaBoost 融合达到的合并周期平衡准确率可由元数据或年龄规则复现，且掩盖了儿科患者漏诊与设备外推失效。"
paper_digest_reader_sections: [{"heading":"呼吸声诊断标签与年龄、设备捷径为何纠缠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"一个 4.59 秒周期如何经过对数 Mel 频谱进入声学编码器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"元数据分支与 AdaBoost 在何处汇合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"患者隔离、折外预测与只作用于训练折的采样","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合并周期高分与患者级漏诊并存","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示元数据主导、骨干差异与失败集中","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论边界、复现条件与未验证部署","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Indian Institute of Technology Kharagpur (IIT Kharagpur), Kharagpur, West Bengal, India"],"name":"Jatin Gupta"},{"affiliations":["International Institute of Information Technology Naya Raipur (IIIT-NR), Naya Raipur, Chhattisgarh, India"],"name":"Santosh Kumar"},{"affiliations":["Sharda University, Greater Noida, Uttar Pradesh, India"],"name":"Ali Imam Abidi"}]
paper_digest_abstract_sha256: "3090ccbc9798be3931c0fda8fede6b6a7ac9679d3a22b7eeb12211ef2213bf33"
paper_digest_sidecars: {"citation.bib":{"sha256":"7cc3f81f1b2bbd12f4e85080b356486f2bddb21fa64991196336b2602e3f5b65","url":"/audio-research-portal/client/papers/2026-12-23/2612-33288/citation.bib"},"citation.json":{"sha256":"ac7763391d6ef1740e79297fccbcf234d86524233d0e2b3ac9550bd92b8a543a","url":"/audio-research-portal/client/papers/2026-12-23/2612-33288/citation.json"},"citation.ris":{"sha256":"7d26aaac869b75e59b0ffa91ebeea060aaa8ca9b2cedff11d014b9a8bf79f969","url":"/audio-research-portal/client/papers/2026-12-23/2612-33288/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cb019f156f22c72d97a278e1f400b4a26d513f5f1f07e2cde689ec9eb1609752","url":"/audio-research-portal/client/papers/2026-12-23/2612-33288/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8cb674842b5eef57cfc74e63439c050dc4bd8938763ec1bc60998087e11d789a"
paper_digest_api_reader_plan_sha256: "1145e4aff017ff3cff4bd2d80d9164d2cce7ca3fb2a0a4999b1d338f4ef4a5b0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9ac95e7ff0b01e442eaff74e42fb5ec5e38db22fa4d3cd06ec43309daad67c5f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ce94704f370b07362766ab83c7f4fb0a31a2348992cead192242531ac9c279a0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1a206c976a1fc2d170d69f763fbc2dd920b8872fd55ff507f09ea415fa276fe2"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8081d593ce06dc7134de149d1574cf4dc3aeb4fdc708ccc866f8b7af10ebca27"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 呼吸声诊断的两级融合与年龄、设备捷径审计

> 英文题目：*[ConvSeqBoost: A CNN-LSTM-AdaBoost Framework for Binary Respiratory Diagnosis-Label Prediction and Shortcut Auditing on ICBHI 2017](https://arxiv.org/abs/2612.33288v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[集成学习](/audio-research-portal/papers/?concept=method.ensemble-learning)；[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.8/10** | 创新 5.8/10 | 技术严谨 6.3/10 | 实验充分 6.0/10 | 清晰度 7.0/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Jatin Gupta：Indian Institute of Technology Kharagpur (IIT Kharagpur), Kharagpur, West Bengal, India
- Santosh Kumar：International Institute of Information Technology Naya Raipur (IIIT-NR), Naya Raipur, Chhattisgarh, India
- Ali Imam Abidi：Sharda University, Greater Noida, Uttar Pradesh, India

## 📌 核心摘要

**问题与瓶颈：** ICBHI 2017 提供 126 名患者的 6,898 个呼吸周期，但本文不是逐周期检测湿啰音（crackle）或哮鸣音（wheeze），而是把患者“健康/患病”诊断标签赋给其所有周期。周期在同一患者内高度相关，年龄、听诊设备与标签又近乎绑定：全部健康患者均使用 Meditron 听诊器，18 岁及以上患者均为患病者。若只报告把所有周期合并后的得分，年龄和设备捷径可能制造很高的表观准确率，并掩盖患者级及低龄儿童失败。

**核心思路与方法架构：** 作者提出两阶段 ConvSeqBoost，并不宣称提出新的骨干网络。第一阶段把每个重采样至 16 kHz、补零或截断至 4.59 s 的周期转换为 64 带对数梅尔频谱，经两层卷积提取时频模式，把每步 32×16=512 维特征送入 64 单元的长短期记忆（LSTM）网络，再由全连接层输出两类概率；该声学模型共有 154,914 个可训练参数。训练阶段以 5 折患者分组且类别分层的折外概率训练元分类器，测试阶段取 5 个折模型的概率均值。第二阶段固定声学模块，只把患病概率与元数据送入 AdaBoost 元分类器：特征集 1（F1）含年龄组、性别和体质指数（BMI），特征集 2（F2）再加入独热编码的听诊设备与采集模式，弱学习器为决策树桩。

**关键实验与核心代价：** 在修正官方划分后的 78 名训练患者、48 名测试患者及 2,743 个测试周期上，原文按周期汇总、在阈值 0.5 下以二元平衡准确率（BA，敏感度与特异度的均值）报告主结果：特征集 F2 的 96.92% 与同设置下仅元数据模型的 96.92% 持平，完整模型没有高于该基线，也未高于特征集 F1 和简单年龄规则各自的 96.92%；该结果的患者聚类 95% 置信区间为 93.8%–99.1%。患者级聚合后 BA 为 89.71%，34 名患病患者中 27 名正确、14 名健康患者全部正确。在患者级分析中，7 名 5 岁以下、使用 Meditron 的患儿均被漏诊，共涉及 158 个周期；其中 4 名为上呼吸道感染（URTI）患者，共 72 个周期，3 名为毛细支气管炎患者，共 86 个周期。声学模块消融也暴露代价：在阈值 0.5 的患者不交叠测试周期上，CNN-LSTM 以 154,914 参数取得 67.60% 的 BA，低于 CNN-only（21,282 参数）的 79.73% 和 LSTM-only（35,426 参数）的 81.44%。在 21 名 12 岁及以下 Meditron 患者组成的单设备儿童子集中，CNN–LSTM 声学概率的周期级受试者工作特征曲线下面积（AUC）为 0.531，患者均值 AUC 为 0.469。每次留出一种听诊设备后，敏感度降至 46.9%–50.6%，而这些设备没有健康记录，特异度无法估计。

**适用边界与深读导览：** 上述结果只适用于该单数据集、固定患者不交叠划分、所测阈值和现有折外堆叠协议，不能证明声学信号没有信息，也不能支持临床部署、早期诊断或跨设备独立性。平衡、多设备、年龄匹配队列仍需验证，实时边缘部署尚未评测。阅读时需同时关注全数据集插补与周期时长选择、第二阶段复用第一阶段折外概率而造成的非完全嵌套、仅 48 名测试患者带来的宽不确定性，以及留出设备时训练患者群体同时改变的影响。论文的主要启示是：在 ICBHI 诊断标签任务上应同时报告患者级结果、设置简单规则基线，并检查设备与年龄子组。

## 🔗 开源与复现资源

- 第三方资源：<https://bhichallenge.med.auth.gr/ICBHI_2017_Challenge> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 呼吸声诊断标签与年龄、设备捷径为何纠缠

ICBHI 2017 共含 126 位患者、920 段录音和 6,898 个呼吸周期，时长为 5.5 小时。本文的因变量采用患者临床诊断，并把该诊断赋给该患者每个周期：健康记为 0，任一疾病记为 1。输入包括呼吸声和患者、录音元数据，输出是健康或疾病的二分类。周期级喘息、爆裂音标注与患者级诊断标签在这里分别处理，分析对象明确为患者诊断的二分类。

对照周期级附加音标注与患者诊断标签的交叉计数，有助于明确任务边界。表内列出健康与疾病患者各有多少周期带爆裂音、喘息、两者兼有或无附加音，并列出无附加音比例。两个患者组的总周期数不同，百分比比较以各自组内周期总数为分母，两类合计后的直接比较会改变分母含义。

| Patient label | Crackle | Crackle+wheeze | Wheeze | None | % none |
| --- | --- | --- | --- | --- | --- |
| healthy (patient) | 16 | 1 | 2 | 303 | 94.1 |
| unhealthy (patient) | 1848 | 505 | 884 | 3339 | 50.8 |

健康患者的 322 个周期中有 303 个不含爆裂音或喘息，占 94.1%；疾病患者的 6,576 个周期中有 3,339 个不含二者，占 50.8%。两个百分比分别以各自患者类别的周期总数为分母。疾病患者的一半以上周期没有附加音，说明标签依据是患者诊断，周期级附加音出现情况提供的是另一层信息。

标签计数之后，按记录设备和年龄组查看患者诊断分布。若同一设备或年龄区间集中出现一种标签，模型就可能借人口学变量而非声学特征得分；声学判别分析因此需要同时考察这种分布捷径。这种分布检查为后续消融和规则基线提供解释背景。左、右两个面板分别对应设备与年龄组，颜色深浅和格内数字都表示患者数。

![原论文 Figure 2：Number of patients per recording device and diagnosis (left) and per age group and diagnosis…](/audio-research-portal/images/papers/2612.33288/figure-1-9be6708d86041002.png)

*论文图 1：设备与年龄分组的患者诊断热力图：健康患者只见于年轻组和 Meditron（原论文 Figure 2）。*

左侧设备面板中，健康患者只出现在 Meditron，AKGC417L 与 Litt3200 记录的全部是 COPD 患者；右侧年龄面板中，26 位健康患者都落在 child、Age ≤5 或 teen，senior 则集中了 54 位 COPD 患者。原文还指出 18 岁及以上患者均为疾病组，故年龄与设备几乎可单独预测标签，声学判别分析需与这种分布捷径分开看。

周期样本来自同一患者并具有相关性；把所有周期混在一起时，来自少数患者的大量周期会主导分数，14 位健康测试患者的影响可能被正确率掩盖。设备的域偏移使同一模型换到未见听诊器时性能可能下降，这就是本文同时报告合并周期、患者级、儿科子集和留一设备结果的动机。

### 一个 4.59 秒周期如何经过对数 Mel 频谱进入声学编码器

为把形状讲具体，先取一个教学用的 1 秒呼吸周期：在 16 kHz 采样率下它有 16,000 个采样点；模型实际会把它补足或截断到统一窗口 4.59 秒，即 73,440 个采样点。16 kHz 可保留 0–8 kHz 分量；原文在全部 6,898 个周期上取第 95 百分位 4.59 秒，声称约 94.9% 的周期可完整保留。短时傅里叶变换用 1024 点 Hann 窗（约 64 ms）、512 点步长（约 32 ms），再经 64 个 Mel 滤波器得到时频矩阵。

固定窗口来自全体周期时长分布的第 95 百分位；观察长尾和阈值位置，可同时理解保留多数周期的收益和截掉长周期带来的代价。横轴为周期时长，纵轴为频数，绿色直方图及曲线展示分布，红色虚线是 4.59 秒位置。图中直方图采用绿色填充并叠加平滑曲线，横轴覆盖 0–16 秒；阈值线将主体分布与右侧长尾分开。

![原论文 Figure 3：Distribution of Cycle Durations of Segments (all 6,898 cycles)](/audio-research-portal/images/papers/2612.33288/figure-2-f3a553a408a47533.png)

*论文图 2：呼吸周期时长分布：峰值约在 2–3 秒，红色虚线标出 4.59 秒的第 95 百分位（原论文 Figure 3）。*

频数在约 2–3 秒最高，随后下降并在右侧形成长尾；红色虚线标出 4.59 秒的第 95 百分位。用第 95 百分位能保留多数周期，约 5% 的长周期被截掉；这个选择使用了全体数据（含后续测试周期），因此后续泛化结论需保留相应解释边界。

功率谱经 Mel 滤波器组后，原文用 \(S_{\mathrm{log}}=10\log_{10}(S_{\mathrm{mel}}/\max(S_{\mathrm{mel}}))\) 压缩动态范围，再按折内训练部分的均值 \(\mu\) 与标准差 \(\sigma\) 做 \(S_{\mathrm{norm}}=(S_{\mathrm{log}}-\mu)/(\sigma+\epsilon)\)，其中 \(\epsilon=10^{-6}\)，统计量在重采样前计算并用于训练、折内验证、折外和测试频谱。这样压缩能缩小响度差异，但分母含最大值也会压低绝对响度信息；频谱标准化统计量取自相应训练部分，使训练流程与测试折信息分离。

单个标准化频谱送入形状为 \([1,1,64,T]\) 的张量，其中 \(T\) 是时间帧数，原文以该符号表示。第一层 3×3 卷积把通道从 1 变为 16，经 ReLU 与 2×2 最大池化得 \([1,16,32,T/2]\)；第二层卷积到 32 通道再池化得 \([1,32,16,T/4]\)；在频率与通道 2 维展平后，每个时间步成为 512 维向量，序列为 \([1,T/4,512]\)。LSTM 在每步接收 512 维向量并使用 64 个隐藏单元，最终隐藏状态经 32 维全连接和 2 个输出对数几率，归一化后给出 \(P_{\mathrm{healthy}}\) 与 \(P_{\mathrm{unhealthy}}\)。整个声学模型共 154,914 个可训练参数，输出是连续概率，下一阶段只接收 \(P_{\mathrm{unhealthy}}\)。

### 元数据分支与 AdaBoost 在何处汇合

声学分支之外，患者级元数据先形成静态特征。年龄连续值被切成六个有序生命阶段，性别编码为二值变量，身高体重用于计算体质指数（BMI）并在缺失时按同性别、同年龄组可用均值补齐；采集模式和听诊器型号从录音记录提取。声学模型对训练集患者的预测必须采用折外概率，推理时测试患者的 \(P_{\mathrm{unhealthy}}\) 取 5 个折模型概率的均值；折外概率使第二阶段使用的声学证据来自未见过该患者的模型。

作者定义两套输入：F1 只含 \(P_{\mathrm{unhealthy}}\)、有序年龄组、二值性别和 BMI；F2 再加入独热编码的设备和采集模式。第二层把这一向量送入 AdaBoost，以浅层决策桩为弱分类器，按每轮误分情况更新样本权重，并把多个分类器按置信权重求和后取符号，形式为 \(\operatorname{sign}(\sum_{t=1}^{T}\alpha_t h_t(x))\)。这里的决策级融合把概率标量与元数据在数值层拼接；频谱特征与元数据在深度网络内部逐层融合属于另一类方案。

推断时，每个 4.59 秒周期先得到声学概率，再与元数据拼接后由 AdaBoost 输出最终类别；现有设计以完整周期为单位，分块流式、前瞻窗口或缓存复用属于后续设计。计算量方面，原文把第一阶段写成随帧数 \(T\) 线性增长，5 折平均仍为固定常数倍的 \(O(T)\)，AdaBoost 在线判定为 \(O(T')\)；单个声学模型 FP32 权重为 0.62 MB（0.59 MiB），5 个折模型约 3.10 MB（2.95 MiB），这些数字覆盖声学权重，元分类器、激活、缓冲和运行时开销另计，嵌入式设备上的延迟、首次正确时间（TTFA）或实时因子（RTF）实测留待后续。

### 患者隔离、折外预测与只作用于训练折的采样

原始官方划分在患者层面存在交叉：患者 156 和 218 的周期同时出现在两侧，患者 226 还有 11 个周期缺少官方归类。作者按测试周期数是否多于训练周期数决定患者归属，无任何归类的患者放入训练，于是 156、226 进入训练，218 进入测试；相对合并后的原划分有 111 个周期改边，其中 63 个由测试改到训练、48 个反向改到测试。最终训练集为 78 位患者、4,155 个周期（147 个健康和 4,008 个疾病周期），测试集为 48 位患者、2,743 个周期（175 个健康和 2,568 个疾病周期，其中 14 位健康、34 位疾病患者）。

第一阶段在 78 位训练患者内做 5 折患者分组且按类别分层的划分，每折用其余四折训练，输出未见患者的折外概率；使用 Adam、学习率 \(2\times10^{-4}\)、批大小 64、最多 30 轮，并以约六分之一训练折患者组成折内验证集，连续 3 轮无改善就停止，损失为类别平衡交叉熵。测试集的声学概率是 5 个折模型预测的均值。标准化与重采样都在每折训练部分内部重新拟合，使训练流程与测试分布分离。

类别失衡会改变采样后的训练分布，训练时间方向必须与测试分开：只对每折训练部分欠采样、过采样或混合采样，折内验证集与测试集保持原样。下列计数直接列出采样前后的疾病与健康周期数。

| Sampling Strategy | Before (1 / 0) | After (1 / 0) | Train Samples |
| --- | --- | --- | --- |
| Undersampling | 4008 / 147 | 147 / 147 | 294 |
| Oversampling | 4008 / 147 | 4008 / 4008 | 8016 |
| Hybrid sampling | 4008 / 147 | 2077 / 2077 | 4154 |

欠采样把 4,008 个疾病周期降到 147 个，总样本 294；过采样把 147 个健康周期复制到 4,008，总样本 8,016；混合采样则两边各取 2,077，总样本 4,154。作者最终选混合采样，意在少复制少数类并控制多数类删除；测试集始终保留 2,743 个周期，交叉验证时也在每折训练部分重新采样。

第二阶段的 AdaBoost 用折外声学概率与元数据训练；多层感知机与 k 近邻改用随机少数类过采样，其余分类器使用类别平衡的样本或类别权重。估计器数只在训练患者上按患者分组交叉验证，在 \(\{10,20,50,100,200\}\) 中按合并周期平衡准确率选择，并列时取较少树，主流程选中 20。该交叉验证重复使用同一批第一阶段折外概率，验证折患者的信息可能已经进入用于拟合其他折的声学特征，因此属于非完全嵌套，内部得分可能偏乐观。原始声学概率以 \(P_{\mathrm{unhealthy}}\ge 0.5\) 判为疾病，等于 0.5 也归疾病侧；患者级则先平均同一患者的周期概率，再用同一规则判一次。

### 合并周期高分与患者级漏诊并存

#### 合并周期口径的阶段一表现

以下数值均在固定的 48 位患者测试集上计算，分类器和停止轮次的选择在训练患者内完成。除非明确写患者级，指标都把周期混在一起：准确率是正确周期数除以总周期数，灵敏度是真疾病周期占疾病周期的比例，特异度是健康周期判对比例，平衡准确率是灵敏度与特异度的算术平均。按患者整群自助重采样取第 2.5 与第 97.5 百分位得到 95% 置信区间，全体重采样 1,000 次、限制子集 500 次；这些区间描述固定模型对 48 位患者抽样的不确定性，重复训练带来的波动属于另一层不确定性。

先看第一阶段声学模型本身，才能判断第二阶段融合前声学证据有多强。下表在相同患者隔离测试集和 \(P_{\mathrm{unhealthy}}\ge 0.5\) 判定规则下比较 3 种采样策略，准确率、特异度、灵敏度、平衡准确率、置信区间与 AUC 同时列出。

| Sampling Method | Accuracy | Sp. (%) | Se. (%) | BA (%) | 95% CI | AUC |
| --- | --- | --- | --- | --- | --- | --- |
|  | (%) |  |  |  |  |  |
| Under-sampling | 59.31 | 86.86 | 57.44 | 72.15 | 63.4–79.7 | 0.740 |
| Over-sampling | 91.54 | 52.57 | 94.20 | 73.38 | 63.0–83.9 | 0.880 |
| Hybrid-Sampling | 89.68 | 42.29 | 92.91 | 67.60 | 57.3–78.1 | 0.880 |

欠采样在特异度与灵敏度之间偏向健康侧，疾病周期灵敏度为 57.44%；过采样把灵敏度推到 94.20%，同时保留 52.57% 特异度；混合采样灵敏度 92.91%、特异度 42.29%。三者平衡准确率点估计以过采样 73.38% 最高，但置信区间 63.0–83.9 与欠采样 63.4–79.7、混合采样 57.3–78.1 明显重叠，各策略优势在重叠区间下仍需更多证据；AUC 则由欠采样的 0.740 升到另外两者的 0.880，且混合模型在训练患者上的折外 AUC 为 0.71。

#### 融合结果与患者级口径

混合采样、F1 与 F2 的 AdaBoost 在测试集均为灵敏度 93.85%、特异度 100%、平衡准确率 96.92%（95% 置信区间 93.8–99.1），逻辑回归在 F1 也为同一平衡准确率；九类分类器和各采样策略的测试点均以此为最高水平。只使用有序年龄组、性别和 BMI 的元数据 AdaBoost 同样达到 96.92%，一条“年龄不超过 12 岁判健康，其余判疾病” 的规则在患者隔离测试集也达到 96.92%；它在原始合并测试划分上的对应结果是灵敏度 93.81%、特异度 100%、平衡准确率 96.90%。这条规则是描述性对照，独立验证留待后续。

按周期合并的 96.92% 与患者层面存在落差。把每位患者各周期概率求均值后只判一次，完整模型的患者级平衡准确率为 89.71%：34 位疾病患者中 27 位判对，灵敏度 79.4%；14 位健康患者全对，特异度 100%。漏掉的 7 位全部是 5 岁以下、患 URTI 或毛细支气管炎的儿童；测试集中 2,410 个中老年周期以 COPD 等为主，在合并周期口径下压过了这些少数患者。这里的患者级统计采用每位患者一个二分类预测，再计算类别灵敏度和特异度。

#### 儿科单设备子集和设备外推

把测试范围缩到 Meditron 记录、年龄不超过 12 岁的子集，可减少年龄和设备跨度的变化，并直接检验全测试周期上看似不错的声学概率是否仍能区分健康与疾病。该子集共有 333 个周期、14 位健康患者和 7 位疾病患者，共 21 人，样本量也意味着区间会很宽。

![原论文 Figure 7：ROC curve of the stage-1 audio probability on all test cycles and on the restricted pediatric…](/audio-research-portal/images/papers/2612.33288/figure-6-1fd6bd33c7f64605.png)

*论文图 6：第一阶段声学概率的 ROC 曲线：全测试周期区分较好，单一设备儿科子集接近对角线（原论文 Figure 7）。*

蓝色全测试周期曲线在低假阳性处迅速上升，图例 AUC 为 0.88；橙色限制子集曲线贴近对角虚线，图例 AUC 为 0.53。对应表内精确值为全测试周期 0.881、限制子集按周期 0.531、按患者均值聚合 0.469；仅用 CNN 或 LSTM 的按周期限制子集 AUC 为 0.449 与 0.518，患者均值聚合为 0.418 与 0.408。接近随机且区间很宽，可解释为该子集中观测到的区分有限；声学信号是否存在需更大样本判断。

留一设备实验更直接地显示外推代价：训练时去掉目标设备患者后，AKGC417L 上 4,346 个周期的灵敏度从分布内 98.7% 降到 46.9%（95% 置信区间 40.6–53.3），Litt3200 从 76.1% 降到 50.6%，LittC2SE 从 82.2% 降到 50.5%。这些设备只含疾病周期，特异度在现有设计中缺少可估计的健康对照；训练患者构成也随设备被删而改变，下降反映设备与患者分布的综合变化。

### 消融揭示元数据主导、骨干差异与失败集中

#### 声学概率、元数据与设备信息各自贡献多少

输入消融固定同一批折外声学概率、同一患者划分和同一分类器设置，只替换进入第二阶段的特征集合；这样可以把收益归到年龄、BMI、设备、采集模式或声学概率，并与重训练带来的偶然差异分开。下面用 AdaBoost 汇总各个输入组合的合并周期平衡准确率。

![原论文 Figure 6：Test pooled-cycle binary balanced accuracy of AdaBoost for each input set with patient-clustered…](/audio-research-portal/images/papers/2612.33288/figure-5-79b18511fa1921e9.png)

*论文图 5：输入集合消融：加入年龄与设备元数据后，AdaBoost 的平衡准确率接近年龄规则（原论文 Figure 6）。*

原论文Figure 6的PDF派生图像像素实测：横轴0–100的刻度校准后，红色虚线（年龄规则）约在97%，而仅元数据、仅元数据加设备、声学加元数据、声学加元数据加设备这四根长柱的端点相同，均约为94%（约93.8%），都比红线低约3个百分点，并非四类都达到96.92%或与红线几乎重合；仅设备与声学加设备约88%，仅声学约50%。正文表格报告的合并周期测试96.92%是与图示不同的统计口径，不能用来替代该图的逐柱像素读数。这个 50% 对应单特征 AdaBoost 在该输入上的常数预测（灵敏度 0%、特异度 100%）；原文改用逻辑回归评估声学概率，得到合并周期平衡准确率 78.88%（95% 置信区间 67.3–87.8，AUC 0.88），患者级为 75.2%。元数据单独达到 96.92% 和患者级 89.7%，设备单独达到 93.79% 和患者级 85.3%，把声学概率加进元数据后测试点保持相同。

#### 声学骨干、隐藏单元与提升轮数

声学模块本身的结果也表明复杂结构的测试点优势有限。CNN 单独使用为 21,282 个参数，LSTM 单独使用为 35,426 个，CNN–LSTM 为 154,914 个；在相同折外协议下三者的阶段一平衡准确率点估计分别为 79.73%、81.44% 与 67.60%，置信区间重叠，而全测试周期 AUC 分别为 0.885、0.903 与 0.881，融合元数据后又都落到同一个 96.92% 水平。LSTM 隐藏单元取 32、64、128 时，参数为 75,250、154,914 与 341,890，折内验证损失为 0.444 ± 0.213、0.365±0.251 与 0.330 ± 0.276；组间差小于折间波动，阶段一平衡准确率为 74.52%、67.60% 与 71.49%，融合后都为 96.92%，所以保留 64 单元是紧凑选择。

AdaBoost 的轮数敏感性显示选择与测试需要分开理解。额外把估计器从 5 变到 1,000 时，5 个估计器的训练交叉验证平衡准确率为 91.7%，20 个为 87.0%，主流程网格选中 20；两者在测试集上都得到 96.9%。超过约 30 个估计器后，模型逐步偏向数量众多的成人疾病周期，特异度下滑，到 1,000 个估计器时测试平衡准确率降到 76.8%、特异度 58.3%，训练交叉验证也降到 53.8%。低轮数下的高特异度与年龄规则相似，泛化解释需谨慎。

#### 失败病例的分布

失败病例的分布需同时看年龄、病理和设备。下表给出患者隔离测试集上完整输入 AdaBoost 的假阴性、假阳性及涉及患者数；分组是同一批周期的不同切面，读取时按各切面独立解释。总测试集为 2,743 个周期、48 位患者，年龄组、病理和设备列会重复覆盖同一些周期。

| Category | Subgroup | Total Samples | Patients | False Nega- tives | False Pos- itives | Patients with errors |
| --- | --- | --- | --- | --- | --- | --- |
| Age Group | child | 30 | 3 | 0 | 0 | 0 |
|  | age ≤5 | 303 | 18 | 158 | 0 | 7 |
|  | middle-aged | 514 | 6 | 0 | 0 | 0 |
|  | senior | 1896 | 21 | 0 | 0 | 0 |
| Pathology | Bronchiectasis | 14 | 1 | 0 | 0 | 0 |
|  | Bronchiolitis | 86 | 3 | 86 | 0 | 3 |
|  | COPD | 2396 | 26 | 0 | 0 | 0 |
|  | Healthy | 175 | 14 | 0 | 0 | 0 |
|  | URTI | 72 | 4 | 72 | 0 | 4 |
| Equipment | AKGC417L | 1775 | 15 | 0 | 0 | 0 |
|  | Litt3200 | 474 | 10 | 0 | 0 | 0 |
|  | Meditron | 494 | 24 | 158 | 0 | 7 |

测试集共 2,743 个周期和 48 位患者；158 个假阴性全部集中在 Meditron、5 岁以下患儿，其中 URTI 72 个周期来自 4 位患者，毛细支气管炎 86 个周期来自 3 位患者，假阳性为 0，175 个健康周期全部判对，2,396 个 COPD 周期也无错误。年龄、病理和设备三个分组是同一批周期的不同切面，且设备患者数可重复计数，各行的解释以各自切面为准。高度偏向成人的分布让大量 COPD 周期轻易判对，而真正的难例被合并指标稀释。

### 结论边界、复现条件与未验证部署

现有证据支持的是一个审计结论：在本文的患者隔离划分、固定阈值和合并周期口径上，所评估的 2 级融合与元数据模型或简单年龄规则达到同一水平；患者级和儿科子集则暴露出被合并分数掩盖的漏诊。关于呼吸声诊断价值、临床早期筛查、严重程度判断和听诊替代的推断仍需外部验证。原文将 ConvSeqBoost 定位为透明的紧凑基线，其结构新颖性和跨协议领先结论均在本文主张范围之外。

统计与预处理边界限制外推。年龄、性别和 BMI 在全体患者表上填补，4.59 秒窗口来自全部周期分布，设备与采集模式类别由全体数据枚举；这些选择虽未直接使用测试标签，却让预处理见过测试分布。第二阶段交叉验证重复使用同一批第一阶段折外概率，属于非完全嵌套，内部得分可能偏乐观。测试集只有 48 位患者，其中仅 14 位健康；儿科子集只有 21 位患者；评估使用一个数据集、一个患者划分和一套随机种子安排，置信区间描述固定预测对患者重采样的波动，重复训练的方差属于另一层不确定性。

设备与部署条件仍需验证。留一设备实验中的目标设备只有疾病病例，特异度缺少健康对照，同时去掉该设备患者会改变训练分布，结果反映设备与患者分布的综合变化。外部数据验证、年龄匹配且设备平衡的队列验证、严重程度或早期发现标注均有待补充；声学模型有 154,914 个参数，嵌入式硬件上的运行时间、内存、延迟、首次正确时间（TTFA）或实时因子（RTF）测量留待后续，便携听诊器实时可行性需据此评估。

复现材料需区分数据、代码和权重。ICBHI 2017 数据来自官方第三方仓库，该链接目前暂时不可达；原文说明患者级划分、结果表、日志和分析笔记本可向通讯作者提出合理请求，模型代码或权重的公开状态在原文中未说明。若把 2 级融合作为参照，工程上应固定患者隔离划分、把重采样限制在训练折、同时报告合并周期与患者级及儿科亚组，并在多设备、年龄平衡和外部数据上重新验证后再评估嵌入式部署。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 采样；每周期补足或截断至 4.59 秒（73,440 个采样点），填充值未披露；FFT 窗 1024 点（约 64 ms）、步长 512 点（约 32 ms）、Hann 窗、64 个 Mel 频带；码率与位深未披露，无流式前瞻窗口、TTFA 或 RTF 实测。
- **训练与评测数据**：ICBHI 2017：5.5 小时、126 位患者、920 段录音、6,898 个呼吸周期；修正为患者隔离划分后训练 78 位患者、4,155 个周期（147 个健康、4,008 个疾病周期），测试 48 位患者、2,743 个周期（175 个健康、2,568 个疾病周期），测试含 14 位健康与 34 位疾病患者。
- **算力与训练耗时**：主结构评估记录使用 CUDA 训练，后续采样策略与隐藏单元复跑使用 CPU 并复用已缓存的混合采样 64 单元预测；GPU 型号与数量、总训练耗时未披露，也没有嵌入式硬件实测。
- **核心超参数与配置**：第一阶段为 5 折患者分组分层；Adam，学习率 0.0002，批大小 64，最多 30 轮，连续 3 轮无改善停止，类别平衡交叉熵；最终采用混合采样 2,077/2,077；LSTM 64 个隐藏单元，声学模型 154,914 个可训练参数；AdaBoost 决策桩，主网格 {10,20,50,100,200} 选出 20；疾病概率 ≥0.5 判疾病，等号归疾病侧。
- **推理速度与部署开销**：单个声学模型为 154,914 个参数，FP32 权重 0.62 MB（0.59 MiB）；5 折集成声学权重为 5 × 154,914 × 4 = 3,098,280 字节，约 3.10 MB（2.95 MiB），不含元分类器、激活、缓冲与运行时；未测 RTF、TTFA、内存或嵌入式延迟。
- **开源产物与协议状态**：模型代码与权重公开状态原文未说明；ICBHI 2017 官方第三方数据链接目前暂时不可达；患者级划分、结果表、日志和分析笔记本可向通讯作者提出合理请求。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.33288v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：按患者多数官方归属修正跨集患者并保证训练与测试患者不交叠，再以患者聚类重采样报告不确定性。

- 核心优势：在同一患者不交叠划分下并列完整融合、仅元数据、年龄和仅音频分支及规则对照，直接暴露年龄与设备捷径及主指标无增益。

- 核心优势：给出汇总周期分数掩盖的患者级集中失败，并量化儿童单设备子集和留出设备压力实验的结果与解释边界。

- 主要短板：完整 F2 在汇总周期平衡准确率上与仅元数据模型及年龄规则同为 96.92%，仅声学 CNN-LSTM 的 67.60% 又低于 CNN-only 和 LSTM-only，且 7 名低龄患儿全部漏诊。

- 主要短板：全数据集插补与 4.59 秒时长统计先于训练/测试划分，第二阶段交叉验证复用一次生成的折外概率且非完全嵌套，使泛化隔离和内部估计强度受限。

- 主要短板：未实测声学模块的实时因子、单周期时延、吞吐、功耗或目标嵌入式资源，参数量小不足以证明部署工程可行性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
