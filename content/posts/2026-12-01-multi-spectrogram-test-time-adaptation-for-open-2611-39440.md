---
title: "Multi-Spectrogram Test-Time Adaptation for Open-Set Underwater Acoustic Target Recognition on Recording-Ordered Streams"
date: 2026-12-01
draft: false
tags: [音频分类, 测试时自适应, 信号处理, 模型融合]
categories: [论文速递]
description: "针对按录音顺序到达的开放集水声流中依赖当前批次统计的方法从约 72% 跌至约 42% 的问题，多频谱测试时适应以冻结拼接检测加谱均衡段平滑自适应阈值与在线教师实现三流平均 H-score 为 57.2% 并在主表四个设置均为最高，代价是检测编码器从 8 个增至 14 个运行约增 70% 且依赖单一种子与模拟海况。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39440"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "录音顺序下开放集水声识别的多频谱测试时适应"
paper_digest_original_title: "Multi-Spectrogram Test-Time Adaptation for Open-Set Underwater Acoustic Target Recognition on Recording-Ordered Streams"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39440v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39440v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39440v1.pdf"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.model-combination","label":"模型融合"}]
paper_digest_primary_method: "测试时自适应"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对按录音顺序到达的开放集水声流中依赖当前批次统计的方法从约 72% 跌至约 42% 的问题，多频谱测试时适应以冻结拼接检测加谱均衡段平滑自适应阈值与在线教师实现三流平均 H-score 为 57.2% 并在主表四个设置均为最高，代价是检测编码器从 8 个增至 14 个运行约增 70% 且依赖单一种子与模拟海况。"
paper_digest_reader_sections: [{"heading":"按录音顺序到达的开放集水声流为何让依赖当前批次统计的方法失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结多频谱编码器与三路在线调整结合的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两组编码器分工与拼接检测器保留多频谱证据的方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只改输入决策与分类器的在线调整与检测器选择","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主数据流上平均 57.2 分的领先在何种公平对比下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与编码器组合揭示的增益来源与互补","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"同船泄漏、轴承泛化与部署代价划定的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Engineering, Southeast University, Nanjing 211189, China"],"name":"Jinhang Hu"},{"affiliations":["School of Information Science and Engineering, Fudan University, Shanghai 200433, China"],"name":"Mubai Ding"},{"affiliations":["School of Computer Science and Engineering, Southeast University, Nanjing 211189, China"],"name":"Longyu Jiang"}]
paper_digest_abstract_sha256: "97ad242ba71621867905352fbcf4cc6e12b4dfc1ebb127d2ce4ee8b7cdf0b6d7"
paper_digest_sidecars: {"citation.bib":{"sha256":"33cba553fc33d221a14a38bb9a044fd7b490949d4bf6a7e9cf577dfc9e962fdc","url":"/audio-research-portal/client/papers/2026-12-01/2611-39440/citation.bib"},"citation.json":{"sha256":"5d034737fa2ab51b61359bca992dc3ad9b7307f92076ee7e456df2aaa77d92ff","url":"/audio-research-portal/client/papers/2026-12-01/2611-39440/citation.json"},"citation.ris":{"sha256":"b3edad56cdb9429534aed63a5d1bdac6684533b41c846e19d365869953240223","url":"/audio-research-portal/client/papers/2026-12-01/2611-39440/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2b570e0f14ba110074971f73b0a172751b83511cbdae3c7cb7ba83c7f8a8664e","url":"/audio-research-portal/client/papers/2026-12-01/2611-39440/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1040374e316ffa5d4af2c3b26817b2cc4e4a024f008f8a973fe65be74535d56a"
paper_digest_api_reader_plan_sha256: "cbbdc3ec1fd955cc77ecfdfa14ca9bfa2fd888712ed5377c4925870ae6d52b1c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a5e8e0568148d1fd12a5ac24e5da94a5cf1e9d2a3ecc3f81b67ea349855a3db1"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "bb20f85a42471d25a3bff7e458c64d2459b81f706dd0a28cbabc01cba9f884d0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "958b15d814a40ee22118c5d2e26bd4e113477787d5a30ae38dbad6403d97a34b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9e1ddc738dd08ed602e9c7589a29a937e45d86c23134c0f3f467049ea0355ebf"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 录音顺序下开放集水声识别的多频谱测试时适应

> 英文题目：*[Multi-Spectrogram Test-Time Adaptation for Open-Set Underwater Acoustic Target Recognition on Recording-Ordered Streams](https://arxiv.org/abs/2611.39440v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Jinhang Hu：School of Computer Science and Engineering, Southeast University, Nanjing 211189, China
- Mubai Ding：School of Information Science and Engineering, Fudan University, Shanghai 200433, China
- Longyu Jiang：School of Computer Science and Engineering, Southeast University, Nanjing 211189, China

## 📌 核心摘要

**问题与瓶颈：** 部署后的水下声目标识别以无标签音频流为输入，每段为 8 kHz 采样的 5 s 片段，输出为已知船型标签或拒判，未知包括未见船型与纯背景噪声，测试以 16 个片段为一批且常来自同一条记录。依赖当前批次统计的适应路线在此失效，因批归一化（batch-normalization，BN）统计、批量熵或批内已知未知划分均被当前船舶主导，不再反映多类混合假设。原文报告 TENT 与 OSTTA 结合 UniEnt+ 及 open-set GOLD 在域内打乱时闭集准确率为 71.6 % - 72.1 %，在记录顺序下仅为 41.2 % - 42.6 %，低于未适应源模型的 68.8 %，而固定校准阈值的单片段分数难以跟踪海况变化。

**核心思路与方法架构：** 与最接近的批量熵适应基线相比，本文增量是保留全部编码器冻结、仅适应输入、决策与分类器，并以四种物理意义不同的谱互补检测。单条 5 s 样本经 8 kHz 波形生成各 157 帧的四种谱，描述整体谱形的对数梅尔谱（log-Mel）、低频精细分辨谱（CQT）、仅保留线谱的 LOFAR 谱（LOFAR）与描述包络调制的 DEMON 谱（DEMON），分别送入 ResNet-18 编码器得到 512 维特征。记录感知编码器以船型加记录编号双头训练而对背景噪声敏感，联合训练的四谱模型以互补分支对未见船型敏感，二者特征拼接后以马氏距离（Mahalanobis distance）与最近邻距离（k-nearest-neighbor distance）融合打分，参考检测器估计整体偏移后在域内检测器与跨域检测器之间二选一，分类则融合冻结编码器、联合模型与冻结预训练音频模型（AST，PANNs，BEATs）及在线教师。检测特征全程冻结，在线更新仅作用于谱均衡曲线、自适应阈值与教师分类器，决策先于更新，属流式串行处理。

**关键实验与核心代价：** 在 DeepShip 仿真海况七场景流与 DeepShip 到 ShipsEar 真实跨域流上，以 H-score 为谐波均值 \(H=2AR/(A+R)\) 度量已知准确率 \(A\) 与未知拒判率 \(R\)，同一主测试流四设置均值中 MSTA 为 57.1 %，高于最强改进基线的 40.5 %，作者报告领先 16.6 个百分点，三条独立测试流均值为 57.2 %。在 Paderborn 轴承振动谱三噪声条件下，作者报告调整上界版本 MSTA 领先最强测试时适应基线 15.8 - 25.6 个 H-score 百分点。本文均为分类与检测指标，未用 UTMOS / DNSMOS 等神经代理指标。主导收益来自静态五编码器到在线适应的约 10.7 个百分点提升，谱均衡与检测器切换再带来小幅提升，代价是每批检测编码器由 8 个增至 14 个，在 RTX 3060 笔记本 GPU 上每 5 s 片段约 40 ms，不切换时约 25 ms。

**适用边界与深读导览：** 结论成立依赖记录顺序到达、多数片段为已知类以支撑分位数偏移估计与段内平滑，以及校准集分位数界定的阈值范围，未覆盖高度混合乱序或未知占比极高的失效情形。vessel 重合分析显示域内未知信号部分实为未见 vessels，跨域全为新 vessels 而更困难，轴承实验的上界调整在水声三流仅改变均值 -0.1 个百分点故不计入主方法。欲深究拼接协方差放大机制、均衡基设计与消融细节，可查阅下方方法概述和架构与实验结果对应小节及原文表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 按录音顺序到达的开放集水声流为何让依赖当前批次统计的方法失效

水声目标识别部署时训练与测试声学条件常不一致，更换水听器改变频响，海况水深改变多径传播信道，环境噪声谱级随时间地点漂移。源模型在标注源数据上学习已知船型集合，部署后无标注测试片段按每批 16 个到达，偏移随时间无告警切换。每个片段属于已知类、未见船型近域外或背景噪声远域外，方法只能用当前及历史批次无标签数据输出已知类或拒绝。这是开放集持续测试时适应的任务定义。

水声音频按录音逐段到达，一艘过往船产生数十个连续 5 s 片段，一批 16 个常来自同一录音。依赖当前批次统计的方法因此偏向该船，批归一化统计、批量熵或批内已知未知划分在有序流下失准。域内基准上，TENT 与 OSTTA 配合 UniEnt+ 及开放集 GOLD 在场景内打乱时闭集准确率为 71.6% 至 72.1%，按录音顺序仅为 41.2% 至 42.6%，低于未适应源模型。固定域外检测逐片段独立打分不受顺序影响，但已知与未见船型分离有限，固定校准阈值无法跟踪海况变化。

为一次看清评测如何构造顺序陷阱，请沿下图自上而下阅读。上半为同一货船片段在 7 种模拟海况下的对数梅尔缩略图，同一色标便于比较传感器、噪声与双径的影响。下半对比按录音排序的主设置与场景内打乱的对照设置，注意颜色代表源录音，一批为 16 个片段，观察有序时单色连续而打乱时每批杂色混合。

[![原论文 Fig. 2：In-domain test stream. Top: the seven scenes, each simulated on the waveform (log-Mel thumbnails of…](https://arxiv.org/html/2611.39440v1/fig_stream_en.png)](https://arxiv.org/html/2611.39440v1/fig_stream_en.png)

*论文图 2：七种模拟海况缩略图与按录音排序及场景内打乱两种流顺序示意（原论文 Fig. 2）。*

上半七景按序为原始、传感器 A、5 dB 信噪比噪声、传感器 B 加 10 dB 噪声、4 ms 双径加 400 Hz 高通、±14 dB 强传感器加 15 dB 噪声再回到传感器 A，波形级模拟使缩略图纹理渐变。下半有序流中一个录音至多 64 个片段占满连续 4 个批次，单色长条直观显示时间相关性。打乱对照在场景内随机混合颜色，每批仍为 16 个但来源分散，这正是后文闭集准确率从约 72% 跌至约 42% 的对照基础。

### 冻结多频谱编码器与三路在线调整结合的总体流程

与最近基线相比，实质增量不在更大主干，而在检测与适应的解耦。保留 ResNet-18 编码器与 4 种频谱输入，替换对当前批次统计的依赖与批内划分。测试时全部编码器冻结，拼接特征的拒绝分数不受在线更新污染。适应只改输入的谱均衡、决策的段内平滑与自适应阈值及检测器选择、分类器的在线教师与预训练融合，兼顾稳定性与跟踪能力。

阅读下图请从左至右沿实线看前向通路，再看虚线看仅用历史无标签数据的在线更新。左为按录音排序的 16 个片段测试流，中为冻结编码器与联合模型，右上为检测与选择，右下为分类，极右为平滑阈值与决策，注意圆圈 c 与加号的含义及颜色图例的训练方式区分。

[![原论文 Fig. 1：MSTA on one batch of 16 clips (the spectrograms are real ones from a cargo-ship clip in the test…](https://arxiv.org/html/2611.39440v1/fig_overview_en.png)](https://arxiv.org/html/2611.39440v1/fig_overview_en.png)

*论文图 1：多频谱冻结编码器与检测分类双分支及在线更新回路示意（原论文 Fig. 1）。*

像素显示每批 16 个 5 s 与 8 kHz 片段输入 4 种频谱，对数梅尔与倒谱经谱均衡加补偿，联合模型对四谱做层归一拼接与多层感知机，AST 与 PANNs 及 BEATs 只参与分类。检测分支将 8 乘 512 维标准化拼接向量送马氏距离与近邻距离，标准化平均得未知分数 \(s\)。分类分支将 11 份概率平均得 \(p\)，平滑后与大津阈值比较决定拒绝或取最大类。橙色虚线回路为均衡曲线与教师的因果更新。

以一个 5 s 片段为例，40,000 个采样点先算 4 种频谱各 157 帧，对数梅尔为 157 乘 256，倒谱为 157 乘 224，线谱与调制谱维度原文未披露。编码器各输出 512 维，经源均值方差标准化拼接。参考检测器估计偏移选域内或跨域检测器算 \(s\)，11 份平均算 \(p\)，检测录音边界后段内指数平滑得平滑分数与概率，先决策后用该批更新均衡器、阈值与教师。切换时每批用 14 个检测编码器，否则约 8 个，笔记本 RTX 3060 上每片段约 40 ms 与约 25 ms。

### 两组编码器分工与拼接检测器保留多频谱证据的方式

#### 录音感知与联合训练的分工

第一个编码器组为单频谱录音感知编码器，每种频谱一个。训练目标除船型分类外增加录音判别，迫使特征保留录音级细节。式中 \(z\) 为 512 维特征，\(y\) 为船型标签，\(r\) 为训练录音索引，\(W\) 与 \(A\) 为两头权重，\(CE_{0.1}\) 为标签平滑 0.1 的交叉熵，录音损失权重为 0.5。联合模型则将四谱特征层归一拼接后由两层感知机输出融合概率 \(p_{J}\)，分支各零化概率为 0.25。

\[\mathcal{L}_{\mathrm{rec}}=\mathrm{CE}_{0.1}(Wz,y)+0.5\,\mathrm{CE}(Az,r),\]

直觉在于要求区分同船型不同录音，特征必须保留信道与背景细节，无训练录音可匹配的背景噪声因此远离所有类。极端下若去掉录音头，特征坍缩到船型语义，远域外噪声易被误收。输出的 4 个录音感知编码器对噪声敏感，联合训练的 4 分支互补使单谱合理但多谱矛盾的未见船型更易暴露，二者供拼接检测，分类另融合联合概率与预训练模型。

#### 拼接向量的距离平均

检测器对 \(n\) 个编码器特征按源训练集均值方差逐维标准化拼接，共享收缩协方差估计类均值与马氏距离 \(d_{M}\)，另将各特征归一再拼接归一，取与 8,000 个源片段第 20 大余弦相似度负值为近邻距离 \(d_{K}\)。两者各用校准集中位数与四分位距标准化后平均得未知分数 \(s\)，\(med\) 与 \(IQR\) 来自校准分数，平均权重各二分之一。

\[s=\tfrac{1}{2}\big[(d_{M}-\mathrm{med}_{M})/\mathrm{IQR}_{M}+(d_{K}-\mathrm{med}_{K})/\mathrm{IQR}_{K}\big].\]

拼接后共享协方差放大源数据未见的组合，例如倒谱像货船而线谱不像，单谱无信息时只占向量一部分，不稀释其他频谱证据，这区别于平均分支分数会被无信息分支拉低。极端下若校准 \(IQR\) 极小，标准化会放大抖动，阈值上下界截断提供保护。\(s\) 送段内平滑与自适应阈值，\(p\) 走 11 份平均分类，全程冻结保证教师更新不污染检测。

### 只改输入决策与分类器的在线调整与检测器选择

#### 偏移估计与谱均衡

参考检测器固定用两个对数梅尔编码器加普通倒谱线谱调制谱编码器，保证切换前后同一尺度。取最近 600 个参考分数下四分位数与校准分数下四分位数之差为偏移估计，符号 \(Q_{0.25}\) 为 25% 分位数，\(S^{ref}_{t}\) 为滑动窗，\(S^{ref}_{cal}\) 为校准集，阈值 0.85 以上选跨域检测器否则选域内，150 个分数前沿用跨域，阈值上下界与认证阈值随当前检测器校准分位数取值。

\[\delta_{t}=Q_{0.25}\big(S^{\mathrm{ref}}_{t}\big)-Q_{0.25}\big(S^{\mathrm{ref}}_{\mathrm{cal}}\big),\]

多数片段为已知时，下四分位数整体上移指示场景漂移而非未知增多，这是用低分位数而非均值的原因。极端下若未知占比极高，分位数被污染会误判，600 窗与 0.85 在调谐流上设定，测试流 2 完全留出验证。输出驱动检测器选择与阈值界限。谱均衡针对传感器与信道在线性谱相乘、对数谱相加的特性，\(q\) 为片段时均对数梅尔，\(\bar{q}_{s}\) 为源均值谱，\(\hat{g}\) 为步长 \(\eta\) 为 0.01 的滑动信道估计，\(P\) 为去常数的最小二乘投影，\(c\) 对应约 ±12 dB 软限，\(e\) 为加到每帧的补偿。

\[\hat{g}\leftarrow(1-\eta)\,\hat{g}+\eta\,(q-\bar{q}_{s}),\qquad e=c\tanh\big(P(-\hat{g})/c\big),\]

#### 平滑阈值与在线教师

平滑余弦 8 阶拟合传感器响应可解释均值谱偏 96%，但双径 1 加 \(a\) 乘指数项的梳状周期 1 除以时延变化太快仅解释 8%，加入 \(\Delta\) 为 1 ms、2 ms、4 ms 与 8 ms 的正余弦梳状基后升至 89%。极端下步长过大抖动，过小跟不上场景切换。均衡对数梅尔参与检测与分类，均衡倒谱仅供分类。阈值取最近 600 个平滑分数的大津分裂点，截断到校准 70% 与 99% 分位数，150 个前用 95% 分位数，大于阈值拒绝否则取最大平滑概率。

\[\tau_{t}=\mathrm{clip}\big(\mathrm{Otsu}(\bar{S}_{t}),\,q_{70},\,q_{99}\big),\]

大津阈值在段内平滑 \(\bar{s}_{t}\) 为 0.8 旧值加 0.2 新值后更稳定，边界以余弦距离超 0.2 或均值谱标准化偏超 2 开新段，新段率超 0.25 判定非录音顺序关闭平滑。极端整体上移超上界时阈值顶格致高误拒，轴承数据需上移。分类概率为 11 份等权平均，教师经认证片段每类至多 64 个记忆与每批每类 8 个抽样，以 Adam 步长 3e-3 更新学生，对称交叉熵加与源模型散度约束，教师指数滑动 0.999 且 1% 重置源值，检测冻结故只影响分类。

### 主数据流上平均 57.2 分的领先在何种公平对比下成立

#### 公平对比与主表

域内用 DeepShip 609 个录音四船型，重采样 8 kHz 切 33,770 个 5 s 片段，按录音分 426 个训练、90 个校准与 93 个测试，四折留一类为未知，加 ShipsEar 背景噪声为远域外。测试流 3,769 个片段 97 个录音至多 64 个连排，走七场景波形级模拟。跨数据在 4 类上训练到 ShipsEar 测试 2,035 个片段 85 个录音。指标 H-score 为已知准确率 \(A\) 与未知拒绝率 \(R\) 的调和平均，辅以闭集准确率、误拒率与近远 AUROC。所有方法同流同批量 16 个，改进基线保留源批归一化统计并跨最近 20 批分离未知，单一种子调谐流与测试流 1 域内重合流 2 留出。

| Type | Method | In-domain Ordered | In-domain Shuffled | Cross-dataset Ordered | Cross-dataset Shuffled | Mean | Cross acc. | 3 streams |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No adaptation | Source + MSP [22] | 12.2 | 12.2 | 15.8 | 15.8 | 14.0 | 46.9 | 13.8 |
| No adaptation | Source + energy [23] | 13.8 | 13.8 | 17.0 | 17.0 | 15.4 | 46.9 | 14.9 |
| No adaptation | Source + Mahalanobis + residual [11] | 26.2 | 26.2 | 30.3 | 30.3 | 28.3 | 46.9 | 28.0 |
| No adaptation | Kim et al. [34] | 17.7 | 18.1 | 12.6 | 12.6 | 15.3 | 53.1 | 15.2 |
| Open-set TTA | TENT [3] + UniEnt+ [9] | 32.8 | 45.2 | 22.6 | 25.8 | 31.6 | 28.9 | 31.6 |
| Open-set TTA | OSTTA [8] + UniEnt+ | 32.7 | 45.3 | 22.8 | 25.9 | 31.7 | 29.1 | 31.5 |
| Open-set TTA | Open-set GOLD [7] | 31.3 | 41.3 | 21.6 | 28.8 | 30.7 | 28.6 | 31.4 |
| Open-set TTA | DOCO [10] (AST backbone) | 38.6 | 41.0 | 31.0 | 23.7 | 33.6 | 52.2 | 33.9 |
| Open-set TTA | TENT + UniEnt+, improved† | 46.5 | 46.3 | 31.0 | 29.4 | 38.3 | 39.3 | 37.5 |
| Open-set TTA | Open-set GOLD, improved† | 42.6 | 43.7 | 37.2 | 38.4 | 40.5 | 69.5 | 39.9 |
| Ours | MSTA | 60.2 | 58.5 | 56.6 | 53.3 | 57.1 | 74.8 | 57.2 |

主表完整显示 12 行四设置均值与 3 流均值，未适应源模型 H-score 仅 12% 至 30%，TENT 与 OSTTA 及 GOLD 有序时为 22% 至 33%，洗牌明显恢复，证明顺序是致因。改进版部分恢复但主表均值仍低至少 16.6 个百分点，3 流均值低至少 17.3 个百分点。DOCO 与 Kim 近域外 AUROC 为 47.6% 至 52.0% 近乎随机。MSTA 在 4 个设置均为最高，主表均值为 57.1%，3 流均值为 57.2%，另 2 流为 57.6% 与 56.8%。

#### 细分指标拆解

为看清准确率与拒绝的权衡，下表拆解主数据流有序设置的闭集准确率、未知拒绝率、已知误拒率与近远 AUROC，斜线前后为域内与跨数据，全部为录音顺序平均。请重点对比误拒率与近域外 AUROC，观察适应基线是否以大量误拒换取拒绝率。

| Method | Acc. | Rej. | FRR | AUROCnear | AUROCfar |
| --- | --- | --- | --- | --- | --- |
| Source + Maha. | 68.8/46.9 | 17.6/25.5 | 14.3/20.7 | 55.6/54.1 | 85.3/63.0 |
| TENT + UniEnt+† | 69.2/39.3 | 53.1/57.4 | 46.5/51.8 | 55.1/55.1 | 79.0/34.5 |
| Open-set GOLD† | 59.9/69.5 | 53.4/59.3 | 47.9/56.9 | 50.0/51.3 | 44.1/42.8 |
| DOCO | 60.7/52.2 | 56.2/58.6 | 54.9/60.1 | 50.7/47.6 | 38.7/18.9 |
| MSTA | 78.5/74.8 | 61.2/57.7 | 32.0/26.5 | 66.6/68.1 | 97.8/77.5 |

适应基线以 46.5% 至 60.1% 的误拒换取 53.1% 至 59.3% 的拒绝，近域外 AUROC 仅 47.6% 至 55.1%。MSTA 误拒降至域内 32.0% 与跨数据 26.5%，闭集准确率达 78.5% 与 74.8%，近远 AUROC 为 66.6% 与 68.1% 及 97.8% 与 77.5%，在两类 AUROC 与准确率上最高。跨数据拒绝率 57.7% 低于改进 GOLD 的 59.3%，为未胜出项。教师使跨域闭集准确率从 68.7% 升至 73.4%。全文无人工听测 MOS，仅统计与代理指标，缺方差与置信区间，结论依赖单一种子。

### 消融与编码器组合揭示的增益来源与互补

#### 逐步消融

消融从静态单对数梅尔起，逐步加五编码器与预训练融合、段平滑自适应阈值与批归一化教师、两组编码器与联合融合、全网教师、谱均衡到检测器切换。每流平均四设置，主、流 1、流 2 与 3 流均值并列，固定阈值对照用校准 95% 分位数，均衡自 (f) 起加入，对照含注入检查与阈值重置逻辑。

| Configuration | Main | Stream 1 | Stream 2 | Mean |
| --- | --- | --- | --- | --- |
| (a) Static single log-Mel | 29.6 | 28.3 | 28.8 | 28.9 |
| (b) Static five encoders | 43.8 | 42.1 | 42.1 | 42.7 |
| (c) + Online adaptation | 53.5 | 54.3 | 52.4 | 53.4 |
| (d) Two groups + joint-model fusion | 55.4 | 54.8 | 53.6 | 54.6 |
| (e) Full-network teacher update | 56.0 | 55.5 | 54.2 | 55.2 |
| (f) + Spectral EQ (log-Mel and CQT) | 56.6 | 56.9 | 56.4 | 56.6 |
| (g) + Detector switching (MSTA) | 57.1 | 57.6 | 56.8 | 57.2 |

单编码器 3 流均值 28.9% 至五编码器 42.7% 提升 13.8 个百分点，在线适应至 53.4% 再升 10.7 个百分点。两组加联合融合至 54.6% 增 1.2 个百分点，其中跨数据 50.4% 至 53.0% 上升而域内 56.4% 至 56.2% 微降。全网更新至 55.2% 增 0.6 个百分点且拒绝不变。均衡至 56.6% 增 1.4 个百分点，域内平均增 2.1 个百分点闭集 78.1% 至 82.0%，跨数据增 0.7 个百分点。切换后域内每流增 0.5 至 1.9 个百分点。负结果中逐类大津从 54.0% 降至 52.1%，教师半权从 54.0% 降至 50.8%，温度权重拟合从 56.0% 降至 54.2%。

#### 检测编码器组合

为分离检测与分类贡献，下表固定分类与均衡全网教师，只变检测编码器集，每组均含普通对数梅尔编码器。对比五分离、联合分支、录音感知分支、普通加感知 8 编码器、联合加录音号域内检测器、两组分开跨域检测器及配普通倒谱线谱调制谱的变体，指标为均值、域内与跨数据近远 AUROC。

| Detection encoders | Mean H | In-dom. | AUROC near / far |
| --- | --- | --- | --- |
| 5 separate | 55.1 | 58.7 | 64.8 / 77.5 |
| Joint-model branches | 53.3 | 56.2 | 72.4 / 66.2 |
| Recording-aware branches | 54.8 | 57.8 | 62.0 / 82.2 |
| Plain + recording-aware (8) | 55.5 | 59.7 | 63.4 / 81.6 |
| Joint training + rec. IDs (Din) | 53.3 | 60.8 | 53.3 / 85.5 |
| Two groups, separately (Dcr) | 56.6 | 58.3 | 68.7 / 77.4 |
| with plain CQT/LOFAR/DEMON | 54.7 | 55.7 | 69.2 / 76.7 |

联合分支近域外 72.4% 最高而远域外仅 66.2%，录音感知分支近 62.0% 而远 82.2%，印证前者敏于未见船型后者敏于噪声。两者分开拼接的跨域检测器近 68.7% 远 77.4% 均值 56.6% 最高。普通加感知 8 编码器为 55.5%，五分离为 55.1%。联合加录音号域内达 60.8% 最优但跨近仅 53.3%，故仅作域内检测器。未做多种子方差与每类阈值以外的缺失消融，注入检查细节未计入主增益。

### 同船泄漏、轴承泛化与部署代价划定的适用边界

#### 未见船只与同船泄漏

按船只是否在训练出现分组，可检验域内未知信号多大程度实为未见船只。下表为录音有序域内流 3 流四折平均，每流已知见过船 2,120 个片段、已知未见船 652 个、未见船型 924 个，对比拒绝率、闭集准确率与对未见船型的 AUROC。请重点看拒绝率与 AUROC 的分组差异，理解同船泄漏对评测的抬升作用。

| Test clips | Clips/stream | Rej. | Acc. | AUROC |
| --- | --- | --- | --- | --- |
| Known type, seen vessel | 2120 | 30.0 | 87.9 | 71.0 |
| Known type, unseen vessel | 652 | 45.1 | 65.1 | 54.3 |
| Unseen ship type | 924 | 58.3 | – | – |

匹配的 92 个测试录音中 68 个约 74% 来自训练见过船只，其片段拒绝 30.0% 准确 87.9% AUROC 为 71.0%，而同船型未见船只拒绝 45.1% 准确 65.1% AUROC 降至 54.3%，未见船型拒绝 58.3%。大量域内未知信号实为该船未在训练出现，与 UniqueShip 随机划分虚高 10 至 48 个百分点的结论一致，也解释跨数据全为新船只更难。未验证严格按船只隔离与更多真实海域，模拟海况外推有限。

#### 轴承振动与复现前提

为检验逐段到达的通用性，轴承振动流用 6 个健康与 5 个外圈损伤为已知，6 个内圈损伤仅测时出现为未知。训练用一种工况测量 1 至 10，校准用 11 至 13，测试走四工况 68 个录音 4,556 个 1 s 片段 35% 未知，另加 20 dB 与 10 dB 白噪声，重采样 12 kHz 重训频带，不用预训练与梳状基。下表为有序与打乱平均 H-score。

| Method | Clean | 20 dB | 10 dB |
| --- | --- | --- | --- |
| Source + Mahalanobis + residual | 74.7 | 73.5 | 68.6 |
| Best other baseline | 59.3 | 60.3 | 61.3 |
| TENT + UniEnt+, improved | 53.0 | 53.2 | 57.8 |
| MSTA, unchanged | 65.7 | 66.4 | 56.9 |
| MSTA, shifted upper bound | 78.6 | 78.7 | 73.5 |

未改 MSTA 无噪声仅 65.7% 低于源模型 74.7%，因已知分数整体超校准 99% 分位数阈值顶格致多误拒。将上界改为 99% 分位数加 max(0，\(\delta_{t}\)) 后达 78.6%、78.7% 与 73.5%，超最强测试时适应基线 25.6、25.5 与 15.8 个百分点，超源模型 3.9 至 5.2 个百分点，AUROC 无噪声 89.0% 与 10 dB 83.1% 对源 86.1% 与 79.1%。该改动水声 3 流均值仅减 0.1 不计入主方法。原文未披露代码、权重下载与可运行系统的公开状态，未提供试听页，单一种子，调谐与测试流 1 域内重合，工程上录音顺序优先冻结检测加段平滑，跨域大偏移选跨域检测器，振动需调上界并权衡 14 编码器约 70% 耗时。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 8 kHz 片段 5 s 每种频谱 157 帧对数梅尔 256 带 100 Hz 至 2,000 Hz 倒谱自 20 Hz 起每倍频 32 个共 224 个线谱 50 Hz 至 1,000 Hz 调制谱 0.5 Hz 至 125 Hz 取自 800 Hz 至 3,800 Hz 包络逐片段标准化批量 16 个轴承重采样 12 kHz 片段 1 s 推理每 5 s 片段约 40 ms 关闭切换约 25 ms
- **训练与评测数据**：DeepShip 609 个录音四船型重采样 8 kHz 切 33,770 个 5 s 片段按录音分 426 个训练 90 个校准 93 个测试四折留一类未知加 ShipsEar 背景噪声测试流 3,769 个片段 97 个录音至多 64 个连排跨数据 2,035 个片段 85 个录音轴承 68 个录音 4,556 个 1 s 片段 35% 未知
- **算力与训练耗时**：原文未披露训练用 GPU 型号数量与耗时推理在 RTX 3060 笔记本 GPU 上每 5 s 片段约 40 ms 关闭检测器切换约 25 ms
- **核心超参数与配置**：AdamW 批量 64 学习率 5e-4 权重衰减 1e-4 训练 12 轮联合再微调 4 轮标签平滑 0.1 录音权重 0.5 分支置零 0.25 均衡步长 0.01 软限约正负 12 dB 平滑 0.8 边界余弦 0.2 谱偏 2 新段率 0.25 窗 600 分位数 70 与 99 与 95 切换 0.85 与 150 个教师学习率 3e-3 滑动 0.999 重置 1% 记忆每类 64 个每批每类 8 个
- **推理速度与部署开销**：切换时每批 14 个检测编码器否则约 8 个运行约增 70% 每 5 s 片段约 40 ms 关闭切换约 25 ms 参数量与显存原文未披露
- **开源产物与协议状态**：原文未披露代码权重下载与可运行系统的公开状态需自行复现编码器训练校准分位数与在线更新流程
- **附录与补充材料要点**：原文未披露附录补充信息见正文逐类阈值教师半权温度权重与检测器加 BEATs 负结果及船只泄漏与轴承阈值上界分析

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.39440v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：主流四设置均值57.1%领先最强改进基线16.6个百分点，三条独立测试流均值57.2%稳定复现。

- 核心优势：具备(a)-(g)直接组件消融与跨谱组合对照并报告多组负结果，可定位在线适应与谱均衡收益来源。

- 核心优势：四谱物理互补与记录感知加联合双组拼接打分，冻结检测而仅适应输入决策分类器的解耦设计完整。

- 主要短板：仅用单训练种子且切换阈值0.85在域内种子1调优而测试流1域内部分重合，存在调优泄露风险。

- 主要短板：68/92条已匹配测试记录来自训练见过vessels致域内未知混杂vessels偏移，轴承无改动版低于源模型而依赖特定上界修正。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
