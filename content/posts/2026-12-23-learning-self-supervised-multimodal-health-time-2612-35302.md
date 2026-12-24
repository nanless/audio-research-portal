---
title: "Learning Self-Supervised Multimodal Health Time Series Representations by Selecting from a Library of Shared Dynamical Systems"
date: 2026-12-23
draft: false
tags: [健康时序表示学习, 对比学习, 多模态学习, 生理信号]
categories: [论文速递]
description: "SALSA 把多模态健康时序的对比学习从同窗视图匹配改为从共享动力学库选择并向前预测潜在轨迹，以受试者先验鼓励跨人复用；它在冻结表示与模拟在线发作检测上显示收益，但代价是更重的结构化目标、受试者先验的权衡以及尚未披露的部署细节。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35302"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "共享动力学如何改善跨受试者多模态健康时序表示"
paper_digest_original_title: "Learning Self-Supervised Multimodal Health Time Series Representations by Selecting from a Library of Shared Dynamical Systems"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35302v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35302v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35302v1.pdf"
paper_digest_version_manifest_sha256: "e5a1f7e9026cebb4cde51df94e9e59311c30201d72d8f6782e1c5e8decc4a333"
paper_digest_primary_task: "健康时序表示学习"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.health-timeseries-representation","label":"健康时序表示学习"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.biosignal","label":"生理信号"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SALSA 把多模态健康时序的对比学习从同窗视图匹配改为从共享动力学库选择并向前预测潜在轨迹，以受试者先验鼓励跨人复用；它在冻结表示与模拟在线发作检测上显示收益，但代价是更重的结构化目标、受试者先验的权衡以及尚未披露的部署细节。"
paper_digest_reader_sections: [{"heading":"多模态短窗匹配为何会漏掉健康状态的变化方式","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SALSA 用共享动力学库替代无结构投影","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"状态编码、系统编码与跨视图预测如何衔接","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双目标训练、冻结边界与在线推理路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"线性探测、在线发作检测与少标签表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示预测目标、跨视图一致性与受试者先验的代价差异","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署假设与复现条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yenho Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maxwell A. Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Christopher Rozell"}]
paper_digest_abstract_sha256: "8ba9c83dfdae9866ba73eec21ce68b93e38a91b1f803e12a4206aa0443bf5802"
paper_digest_sidecars: {"citation.bib":{"sha256":"21155f42b5b2b9ffc210afc03bb33e4b9c525edf3aeaf7bc8f320d8b0dfd28b3","url":"/audio-research-portal/client/papers/2026-12-23/2612-35302/citation.bib"},"citation.json":{"sha256":"c6e83ba1bff5a854dd9aa4833bf139f0569cbf35c24cb2225497e50fdb31372a","url":"/audio-research-portal/client/papers/2026-12-23/2612-35302/citation.json"},"citation.ris":{"sha256":"d8c5f6263aa8bae3e41dcce70eba9d05aafc0d7bf3fc678ac98d46ac26bcbe4a","url":"/audio-research-portal/client/papers/2026-12-23/2612-35302/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c4193d27f227cc49ca658b2487670d1251f042fa98021afa5a0ff0b6fe2c6844","url":"/audio-research-portal/client/papers/2026-12-23/2612-35302/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "31c86c79aa819f4286a5abdd89cda097ab40e9ea65d6ec9f027b9566d28de32d"
paper_digest_api_reader_plan_sha256: "0e20ae6eda3007bb1fe8803821c0ce31fb457b85750250e392d9ce7478962ee6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5e1bd7595e6889c90571a04652328672d02953dfe51d09038280b4718c7d181a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "17ac1c3a0e3c9daeb538936cfe884a9bfcc0c62b6257d62b741973da70d2d294"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5e2142b7ac98b3d3eef7e60ebb8dc2d36ba016e4596d722e7a02a781669443c8"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d7667600487c548c1e1c7f1e01e19cd5f2160ab855692fc169c81b24c5c56b89"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 共享动力学如何改善跨受试者多模态健康时序表示

> 英文题目：*[Learning Self-Supervised Multimodal Health Time Series Representations by Selecting from a Library of Shared Dynamical Systems](https://arxiv.org/abs/2612.35302v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[健康时序表示学习](/audio-research-portal/papers/?concept=task.health-timeseries-representation)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[生理信号](/audio-research-portal/papers/?concept=signal.biosignal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Yenho Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Maxwell A. Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Christopher Rozell：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 可穿戴设备可同步记录惯性测量单元（IMU）、脑电（EEG）、光电容积脉搏波（PPG）和音频等连续信号，许多健康状态由跨模态共同演化且在受试者间重复出现的动力学定义。强直-阵挛发作与运动都可能出现节律性 IMU 和高幅 EEG，却有不同的时间展开方式。现有跨模态对比学习常把同一窗口的不同视角经无结构投影头拉近，目标可能由非动力学短时特征或受试者特异线索完成，因而忽略状态之间的动力学差异并削弱对新受试者的迁移。

**核心思路与架构：** SALSA（Selecting from A Library of Systems Across subjects，跨受试者共享系统库选择）分别学习状态编码器 \(g_z\) 和系统编码器 \(g_\theta\)。\(g_z\) 将每个时间片的全部模态融合为单位球面上的潜状态；\(g_\theta\) 依据部分模态被遮蔽的窗口输出 \(\theta\)，再生成代码 \(c\)，从共享动力系统库 \(f_j\) 中软选择系统。该混合系统经球面切空间投影和归一化欧拉步执行多步 rollout，预测另一视角的未来状态，并用 InfoNCE（噪声对比估计）拉近预测与对应真实状态、推开包括同一窗口其他时刻在内的负状态。为消除两个视角可任意选择不同但等效系统的问题，SALSA 用 Sinkhorn-Knopp 均衡目标做跨视角交换预测；再以仅依赖受试者编号的先验调整对数几率，压低过度使用的分量并抬高使用不足的分量。完整目标为 \(L_{\mathrm{total}}=L_{\mathrm{Pred}}+L_{\mathrm{Cons}}(\lambda)\)，两项等权。

**关键证据与代价：** 在四个多模态可穿戴数据集上，SALSA 在 12 项线性探针指标中的 11 项取得表内最佳；例如 HARMES 平衡准确率为 87.9±1.5，CoMM 为 81.7±1.5，SeizeIT2 上为 75.0±4.6 对 71.2±3.9。1% 标签下，其在 HARMES 与 Wearanize+ 上分别比最强基线高约 14 和 7 个百分点。SeizeIT2 官方留出患者的模拟在线评测中，SALSA 检出 21/22 次发作（95%，95% 置信区间 83%–100%），误报 0.34 次/24 h，15/29 名患者无误报；CoMM 误报为 4.24 次/24 h。移除预测损失、一致性损失和受试者先验后，平均平衡准确率按原文分别下降 6.5、3.6 和 2.9。代价是增加结构化预测、Sinkhorn 交换目标和需调节的 \(\lambda\)，且论文未报告训练或推理开销、代码及完整超参数。

**适用边界与深读导览：** 上述结论以同步多模态窗口、预训练阶段可用的受试者标识以及跨受试者共享动力学占主导为前提，并依赖共享系统库能够覆盖相应状态的时间演化。若健康状态主要由局部单模态线索或受试者特异模式决定，或信号存在明显不同步、缺失与域偏移，选择结果可能退化；受试者先验过强（如较大的 \(\lambda\)）还会移除类别信息并使平衡准确率回落。现有验证限于四个可穿戴数据集，癫痫检测仍是回顾性数据上的模拟在线评测，尚未覆盖真实前瞻部署、端到端告警时延、分层公平性与跨设备迁移。读者可按需查阅下方长文，重点核查共享库规模与球面 rollout 的设定、Sinkhorn 目标避免塌缩的机制、\(\lambda\) 的跨数据集取舍，以及冻结嵌入迁移到事件级阈值时的条件。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多模态短窗匹配为何会漏掉健康状态的变化方式

可穿戴设备连续采集多路信号，语音方向熟悉的音频只是其中一路；例如 HARMES 同时记录腕部惯性测量单元（IMU）与声音。许多健康状态由信号随时间的展开方式决定：强直阵挛发作和运动都会同时出现节律性 IMU 与高幅脑电（EEG），病因与自主用力来源不同，二者的时间展开方式也不同。模型要在新受试者上识别这些状态，关键是抓住跨人重复出现的动力学，并把某个人的传感器位置或动作习惯留在次要位置。

常规多模态对比学习把同一窗口的不同视图当正样本，把其他窗口当负样本，再通过无结构投影头计算相似度。该目标关注窗口是否匹配，对信号怎样随时间演化提出较少要求；当动作强度、器件位置或受试者特异的静态统计足以区分窗口时，任务便可完成。于是，演化方式不同而短时统计相近的状态容易靠拢。只做跨模态对齐的方法还会弱化各模态内部的动态信息，为后续事件分离和误报警控制留下难点。

论文将窗口 \(i\) 的生成过程写成 \(z_{\tau+1}=f(z_\tau;\theta_i)+\epsilon_\tau\) 与观测 \(X^{[m]}_\tau=o_m(z_\tau)+\nu_{m,\tau}\)。这里 \(z_\tau\) 承载多模态共享的潜在状态，\(f(\cdot;\theta_i)\) 给出该窗口从当前状态到下一步的演化，\(\theta_i\) 在同一窗口内固定、随活动改变；\(\epsilon_\tau\) 和 \(\nu_{m,\tau}\) 分别表示过程噪声与模态观测噪声，\(o_m\) 把共享状态映射为第 \(m\) 路观测。跨受试者共享对应条件 \(p(\theta_i\mid y_i,s_i)=p(\theta_i\mid y_i)\)：给定类别 \(y_i\) 后，系统参数 \(\theta_i\) 的分布与受试者 \(s_i\) 无关。

这一设定对应三个统计瓶颈。第一，类标签稀缺，尤其强直阵挛发作很少，大规模人工标注的成本高；第二，不同受试者的生理基线和记录条件差异大，模型需要把个人特征与健康状态动力学分开，才能换人迁移；第三，仅靠同一窗口 2 视图对齐会留下捷径，而要求同一窗口不同时间段也选出相同动力学，能把预测重点推向轨迹。SALSA 因此在预训练阶段只用受试者编号调整目标分布，输出可供下游线性分类器或发作检测头使用的冻结表示，类别标签留到下游评测。

### SALSA 用共享动力学库替代无结构投影

SALSA 保持潜空间对比学习并跳过信号重建，以结构化预测器替换原有预测器。每个窗口取两个覆盖不同时间区间的随机裁剪，并从各视图随机丢弃一部分模态；系统编码器把掩蔽视图压成一个在共享组件库上的连续权重向量，随后按该权重混合动力学组件，从另一个完整视图的某个起始时间片向前积分若干步。预测状态与真实状态配成正样本，批内其他真实或预测状态都作负样本，其中也包括同一窗口的其他时刻。这样，编码器只能通过“选了哪些动力学” 影响损失，表示因而围绕信号随时间的演化展开。

下面的对照示意概括了目标函数的结构差异：左边比较同窗视图，右边把系统选择与状态预测分开。

![原论文 Figure 1：SALSA explicitly models multimodal dynamics.](/audio-research-portal/images/papers/2612.35302/figure-1-542c589e64eb75e9.png)

*论文图 1：标准多模态对比学习与 SALSA 的差异：前者直接对齐同窗视图，后者先选共享动力学再预测状态轨迹（原论文 Figure 1）。*

左侧把同一窗口的两个视图拉近，把其他窗口推远，投影头关注视图匹配。右侧先用掩蔽视图经系统编码器得到组件权重，再从共享库选出混合动力学场；真实状态画作实心圆，预测状态画作虚线空心圆，绿色箭头拉近预测与对应真实状态，红色箭头把其余状态推开。同一窗口其他时刻作为负样本，促使模型区分轨迹中的不同时刻，全窗常量特征单独承担这项任务会信息不足。

整条流程可概括为五个汇合点：原始多模态窗口先被裁成两个视图并掩蔽模态；状态编码器与系统编码器分别产生局部状态和整窗动力学参数；连续权重从组件库选出向量场并沿时间向前滚动；滚动预测与真实状态进入 InfoNCE；两个视图的权重再借批内均衡目标和受试者先验互相约束。这里的“选择” 是连续加权求和，各组件共同作用于同一个潜在状态，属于参数化融合；与数据库最近邻检索相比，它的下一步直接是潜在状态滚动。

### 状态编码、系统编码与跨视图预测如何衔接

#### 输入时间片与两套编码器

用一个具体的 HARMES 窗口贯穿说明：它含腕部 IMU 与音频两路同步模态，即 \(M=2\)；设窗口有 \(T\) 个时间步，两路通道数分别为 \(C_1\) 与 \(C_2\)，于是 \(X^{[1]}\in\mathbb{R}^{T\times C_1}\)、\(X^{[2]}\in\mathbb{R}^{T\times C_2}\)。按长度 \(w\)、步长 \(r\) 切成 \(P\) 个连续时间片 \(X_\tau=X_{(\tau-1)r:(\tau-1)r+w}\)。原文说明实际中每个模态保留原生采样率、只在时间上对齐时间片；HARMES 音频采样率、窗口秒数、音频码率以及 \(w、r、P\) 的具体数值留待来源补充，张量尺寸保持符号形式，原文对此给出的说明止于原生采样率和时间对齐。

状态编码器 \(g_z\) 对单个时间片内的全部模态工作：每路先过 1 层卷积网络，再用 1 层 Transformer 融合，最后归一化到单位球面，得到 \(z_\tau=g_z(X_\tau)\in\mathbb{S}^{d_z-1}\)。它保持较浅，是为了让状态只携带局部信息。系统编码器写成 \(g_\theta=h_p\circ h_e\)：\(h_e\) 对掩蔽后视图的每个模态使用扩张卷积编码，再以 1 层 Transformer 融合；\(h_p\) 是 3 层多层感知机，输出 \(d_\theta\) 维参数 \(\theta\)。因此表示粒度从逐时间步变成每个时间片一个状态，序列长度由 \(T\) 变为 \(P\)，具体帧率变化取决于 \(w\) 与 \(r\)。下游使用的是主干 \(h_e\) 的输出，投影头只服务预训练目标；\(h_e\) 的维度、\(d_z\) 与 \(d_\theta\) 的数值留待补充。

#### 动力学库与跨视图预测

两类编码器如何在两个视图上分工，以及比较损失在哪里汇合，见下方三联示意。

![原论文 Figure 2：SALSA learns multimodal dynamics that are consistent across views and shared across subjects.](/audio-research-portal/images/papers/2612.35302/figure-2-fb1c3d532bf5d7f1.png)

*论文图 2：SALSA 三联结构：状态与系统编码器、跨视图动力学预测、带受试者先验的交换预测（原论文 Figure 2）。*

左侧面板中，状态编码器读取完整时间片，系统编码器读取随机掩蔽模态后的两个视图并分别给出连续权重；上方面板中，视图 1 的权重从 \(f_1,\ldots,f_J\) 中混合动力学，沿潜在状态向前滚动视图 2，预测与真实状态及批内负样本进入 InfoNCE；下方面板中，两个视图的权重通过均衡目标互换预测，受试者使用率先调整对数几率，再送入 Sinkhorn。图中 4 个组件是符号示意，通用组件数记为 \(J\)。

系统输出 \(\theta\) 后计算 \(c=\mathrm{softmax}(W\theta+b)\)，得到 \(J\) 维概率单纯形上的权重。第 \(j\) 个组件为 \(f_j(z)=(I-zz^{\top})\phi_j(z)\)，其中共享多层感知机 \(\phi\) 的第 \(j\) 路输出被投影到球面在 \(z\) 处的切空间；混合向量场是 \(f(z;c)=\sum_j c_j f_j(z)\)。与把 \(\theta\) 直接拼到状态上的预测器相比，这种结构让 \(\theta\) 只能经组件权重影响向量场，从而把系统参数的用途固定在“选择动力学”。切空间投影把更新限制在球面方向。一步运算依次为：取混合向量场，按范数归一化，按步长 \(\eta\) 做一次欧拉更新，再投影回球面；固定同一 \(c\) 迭代该更新，就得到 \(k\) 步预测 \(\hat z_{\tau+k}^{(2)}=\Phi^k(z_\tau^{(2)};c^{(1)})\)，范围写作 \(1\le k\le k_{\max}\) 且 \(\tau+k\le P\)。

预测方向沿时间向前，从视图 2 的起始时间片滚向以后各步；视图交换发生在两个视图的编码目标之间。真实正样本 \(z_{\tau+k}^{(2)}\) 来自完整模态状态编码器，候选集还含同批其他真实或预测状态，温度记为 \(\beta>0\)。状态已归一化，InfoNCE 用内积形成相似度；负样本促使其他时刻的状态保持可分，正样本要求所选动力学能预测全模态状态。\(\beta、\eta、k_{\max}\) 与通用组件数 \(J\) 的具体取值留待来源补充。

#### 一致性与受试者先验

只看预测损失，同一窗口的两个视图可能选到不同但都能预测的动力学组合，表示会随模态和时间段划分而抖动；直接把两视图权重拉成相同又会退化为所有窗口选同一混合。SALSA 因此借用 SwAV 式交换预测：把一批窗口的权重对数几率排成 \(B\times J\) 矩阵 \(L^{(v)}\)，用 Sinkhorn-Knopp 归一化使每行和为 1、每列和为 \(B/J\)，得到均衡目标 \(q_i^{(v)}\)；随后让视图 1 的权重预测带停止梯度的视图 2 目标，视图 2 反向预测视图 1，两项交叉熵各乘 1/2。批内均衡推动各窗口分散选择组件。这里的批大小记为 \(B\)，每个窗口对应一行，每个组件对应一列。

为抑制受试者特异动力学，论文用受试者 \(s_i\) 的历史组件使用率 \(\hat P(j\mid s_i)\) 修正对数几率：\(\tilde L^{(v)}_{ij}=L^{(v)}_{ij}-\lambda\sigma_L\log(J\hat P(j\mid s_i))\)，其中 \(\lambda\ge0\)，\(\sigma_L\) 是对数几率的标准差，\(\hat P\) 与 \(\sigma_L\) 由前若干批的指数滑动平均估计。\(J\hat P\) 把某受试者用量与均匀份额 \(1/J\) 比较，于是过度使用的组件对数几率被下调，少用的组件被上调；修正发生在 Sinkhorn 之前，改变的是停止梯度目标。该先验只使用受试者编号，类别信息留给预测与一致性目标，目标是让各受试者趋向均匀复用组件，同时保留窗口按类别选组件的空间。

### 双目标训练、冻结边界与在线推理路径

#### 联立目标与梯度去向

总损失写成 \(L_{\mathrm{total}}=L_{\mathrm{Pred}}+L_{\mathrm{Cons}}(\lambda)\)，原文采用两项等权。预测损失让系统编码器产生的连续权重影响滚动预测，梯度经 InfoNCE、多步欧拉滚动、混合向量场与组件多层感知机回到 \(\theta\)、共享动力学组件和状态编码器；真实状态本身由状态编码器生成，正负候选都受对比目标塑造。一致性项的目标 \(q\) 带停止梯度标记，梯度只沿预测侧的权重流动；当 \(\lambda>0\) 时，先验只改变目标分布。

预训练阶段只使用受试者编号进入上述先验，类别标签留到下游。方法段描述的编码器、投影头和共享组件都参与预训练，下游才冻结表示：四个数据集的线性探测只在冻结嵌入上训练逻辑回归；SeizeIT2 的在线检测先对因果预处理信号取冻结嵌入，再接一个检测头，并拼接前 15 s 与前 60 s 的上下文嵌入。这里 15 s、60 s 是检测上下文的回溯长度，与音频窗口长度分开理解。

#### 推理路径、部署口径与信息缺口

训练与推理的路径分工明确：多步滚动用于预训练中构造预测监督；下游线性探测直接读主干输出，在线发作检测读单窗及历史上下文嵌入，再做事件层面判定。方法以潜在状态和组件权重为对象，推理阶段直接读取嵌入；连续权重的作用是加权混合，下一步为滚动或分类。在线检测采用因果预处理，窗口率、前瞻窗口与缓存策略留待工程说明。

原文的调阈值规则是检出至少 95% 的训练集发作（\(\ge95\%\)）；检出比例达到或超过 95% 即满足约束，随后在患者层面折外预测上固定阈值，对正式留出患者只评一次。具体阈值数值、多个阈值并列时的选择方式留待来源补充。

优化器、学习率、批大小、批内受试者构成、时间片宽度与步长、状态维度和参数维度、通用组件数、温度 \(\beta\)、Sinkhorn 温度、步长 \(\eta\)、最大预测步数、主结果统一采用的 \(\lambda\)、参数量、显存、训练步数、耗时、实时因子（RTF）和首帧延迟等配置信息尚待来源补充。原文在消融中列出 \(\lambda=0、0.25、0.5、1、2\) 的扫描，且不同数据集的最佳点各有差异；因此主结果的具体设置需对照原始配置。上述信息缺口主要影响复现和实际部署速度评估。

### 线性探测、在线发作检测与少标签表现

#### 冻结嵌入的跨受试者线性探测

评测先从冻结表示看类别可分性。四个数据集各有不同任务：HARMES 用腕部 IMU 与音频分 15 种家务活动；Stress-Exercise 用加速度计、光电容积脉搏波（PPG）、皮肤电活动（EDA）与皮肤温度等腕带信号分 4 种状态；Wearanize+ 用 EEG 与 PPG 分 5 个睡眠阶段；SeizeIT2 是多模态二分类。各方法先做自监督预训练，再以按受试者划分的 5 个交叉验证折训练逻辑回归，嵌入保持冻结，报告平衡准确率、受试者工作特征曲线下面积（AUROC）与宏平均 F1 的均值±标准差。

平衡准确率对各类召回等权，宏平均 F1 先按类求 F1 再对类别等权平均；AUROC 汇总不同判定阈值下的排序表现。比较方法包括 7 种多模态时序自监督方法与一个完全监督基线，所有方法共享相同主干，即每模态扩张卷积编码器、需要融合时再接 1 层 Transformer，原文以此把差异归于预训练目标。除 SeizeIT2 在线评测部分外，数据总量、各数据集受试者数与各模态采样率的相关数值留待来源补充。

下面的线性探测表把四个数据集的三项指标并列；数值为折均值±标准差，可视为离散度描述，置信区间需另看。

| Model | Bal Acc | HARMES AUROC | F1 | Stress-Exercise Bal Acc | Stress-Exercise AUROC | Stress-Exercise F1 | Wearanize+ Bal Acc | Wearanize+ AUROC | Wearanize+ F1 | Bal Acc | SeizeIT2 AUROC | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Supervised | 84.4 ± 2.5 | 99.1 ± 0.3 | 83.9 ± 2.7 | 58.1 ± 4.6 | 86.5 ± 1.8 | 54.4 ± 4.2 | 57.4 ± 3.9 | 84.9 ± 3.1 | 54.1 ± 4.7 | 71.9 ± 2.3 | 77.8 ± 5.0 | 61.0 ± 3.3 |

当前展示表可逐格核对的只有完全监督基线：HARMES 平衡准确率 84.4 ± 2.5、AUROC 99.1 ± 0.3；Wearanize+ 平衡准确率 57.4 ± 3.9、F1 54.1 ± 4.7；SeizeIT2 平衡准确率 71.9 ± 2.3、AUROC 77.8 ± 5.0、F1 61.0 ± 3.3。其余方法行在本展示中未完整列出，因此不据此表声称 SALSA、CoMM 等未列方法的表内排名、数值或例外；各折标准差存在一定幅度，相关比较需完整原表与配对统计支持。

#### 模拟在线强直阵挛发作检测

第二套评测针对 SeizeIT2 的强直阵挛发作事件。模型只在官方训练分区的 96 名患者上训练与调参，随后在 29 名正式留出患者上评一次，留出者含缺失传感器的记录。为模拟在线使用，检测头读取因果预处理窗口的冻结嵌入，并拼接前 15 s 与前 60 s 的上下文嵌入；两段上下文的拼接维度与权重留待来源补充。阈值按患者层面折外预测中检出至少 95% 训练集发作来确定，最终按事件层面、依 SzCORE 口径计分。

当前展示表仅保留可逐格核验的 SALSA 条目；原文另报告的自监督、纯 EEG、手工特征与端到端监督比较方法行在本展示中未完整列出，因此不据此缺行表做表内排名。原表括号给出检出数/总数，方括号是 95% 患者自助法置信区间。

| Model | Sensitivity | FA / 24 h | FA-free patients |
| --- | --- | --- | --- |
| SALSA (Ours) | 95% (21/22)[83%, 100%] | 0.34[0.17, 0.54] | 15/29 |

当前表保留的 SALSA 条目显示：检出 21/22 次发作，灵敏度 95%，95% 患者自助法置信区间为 83%–100%；每 24 h 假警报数为 0.34，区间为 0.17–0.54，并在 15/29 名患者上保持零假警报。其余对比方法行在本展示中未完整列出，不逐项引用不可见表行或声称表内排序；这仍是回顾性数据上的模拟在线结果，前瞻性临床验证是下一步。

#### 少标签下冻结表示的收益

标签比例实验只改变线性探测所用有标签训练窗口比例，冻结预训练表示与主干保持一致；每折从各类等量抽取 1%、5% 或 10% 的训练窗口，并在每个按受试者划分的折内重复 10 个随机子集，报告类别平衡的线性探测结果。下面四联图给出 1%、5%、10% 与 100% 标注窗口下的平衡准确率曲线。

![原论文 Figure 4：Label efficiency. SALSA leads at nearly every label fraction, with the largest gains in low-label…](/audio-research-portal/images/papers/2612.35302/figure-4-ffde09d20c1b63db.png)

*论文图 4：四个数据集上平衡准确率随标注训练窗口比例 1%、5%、10%、100% 的变化（原论文 Figure 4）。*

四个子图依次是 HARMES、Stress-Exercise、Wearanize+ 与 SeizeIT2。红色 SALSA 曲线在 1% 标注端位于四图曲线最上方；随标注比例升到 100%，灰色虚线监督基线在 HARMES、Stress-Exercise 和 SeizeIT2 仍低于红线，在 Wearanize+ 末端非常接近，精确排序以原始数值表为准。原文报告 1% 时 SALSA 比最强比较方法约高 14 个百分点（HARMES）与约 7 个百分点（Wearanize+），并称 SeizeIT2 上仅 1% 标注的 SALSA 可匹配最佳比较方法和使用全部标签的监督模型；这些是作者给出的文字结论，图像呈现总体曲线高低。

### 消融显示预测目标、跨视图一致性与受试者先验的代价差异

消融只改变预训练组件，随后仍用同一按受试者划分的 5 折线性探测，报告平衡准确率相对完整 SALSA 的变化；顶行是完整模型的绝对值，后三行负号表示删除该组件后下降。表中的平均列按四个数据集先汇总、再等权平均，与按样本数合并平均的口径分开；删除受试者先验对应 \(\lambda=0\)。表题说这些差值在 5 折上配对，± 的统计定义留待来源补充。

| Model | HARMES | Stress-Exercise | Wearanize+ | SeizeIT2 | Avg. |
| --- | --- | --- | --- | --- | --- |
| SALSA | 87.9 ± 1.5 | 60.5 ± 3.3 | 57.8 ± 2.8 | 75.0 ± 4.6 | 70.3 ± 1.3 |
| w/o LPred | −7.2 ± 2.4 | −1.5 ± 3.9 | −11.5 ± 4.0 | −5.7 ± 4.2 | −6.5 ± 1.8 |
| w/o LCons | −4.9 ± 0.7 | −3.5 ± 4.2 | −3.9 ± 1.5 | −2.0 ± 1.6 | −3.6 ± 0.8 |
| w/o Subj. Prior | −2.4 ± 0.8 | −0.9 ± 3.0 | −7.1 ± 3.2 | −1.0 ± 1.9 | −2.9 ± 0.8 |

表内完整模型四数据集平衡准确率为 87.9 ± 1.5、60.5 ± 3.3、57.8±2.8 与 75.0 ± 4.6，等权平均 70.3 ± 1.3。删除预测目标 \(L_{\mathrm{Pred}}\) 后四集变化分别为 −7.2 ± 2.4、−1.5 ± 3.9、−11.5±4.0 与 −5.7 ± 4.2，平均 −6.5 ± 1.8；删除跨视图一致性 \(L_{\mathrm{Cons}}\) 后平均 −3.6 ± 0.8；把受试者先验去掉后平均 −2.9 ± 0.8。三点都说明这些约束对平均表现有贡献，其中预测目标删去后的平均降幅最大；Stress-Exercise 的 −1.5±3.9 与 −0.9±3.0 波动范围较大，该数据集的稳定下降仍需 ± 的统计含义作支撑。

数据集差异也有信息：去掉受试者先验在 Wearanize+ 为 −7.1 ± 3.2，而在 HARMES、SeizeIT2 为 −2.4±0.8 与 −1.0 ± 1.9，原文将其联系到居家整夜睡眠记录更不受控的个体差异；这属于解释性联系。去掉预测目标在 Wearanize+ 为 −11.5 ± 4.0，也提示连续动态在该任务中更重要。消融表聚焦平衡准确率，AUROC、宏平均 F1 或在线发作检测的灵敏度与假警报不在该表；随机模态掩蔽、切片段方式、球面切向投影等设计因子尚待单独隔离，相关因果归属需等更细的消融。

### 适用边界、部署假设与复现条件

#### 假设边界与评测范围

方法的共享条件 \(p(\theta_i\mid y_i,s_i)=p(\theta_i\mid y_i)\) 是建模目标，有限数据上的实现由组件使用率均衡、预测目标和一致性目标共同近似。受试者先验只借组件使用率均衡削弱身份信息，类别相关动力学依靠预测与一致性目标保留；若 \(\lambda\) 过强，身份可分性下降会连同类别信息一起受损。生成模型假设一个窗口内只有一个固定的自主系统，并把观测写成共享潜在状态的模态观测；真实生理过程可能呈现非平稳、传感器漂移，窗口边界改变时，\(\theta_i\) 对应的时间尺度也会改变。

评测范围比标题中的“健康状态” 窄。四个数据集只有 HARMES 同时含音频，该音频的采样率、编码率、帧长或声道规范留待来源补充；离线线性探测覆盖活动、压力与运动、睡眠和二分类，在线事件实验只针对强直阵挛发作。SeizeIT2 留出集只有 29 名患者与 22 次目标发作，漏掉 1 次就使灵敏度从 100% 降到 95%，患者自助法区间也较宽。所有在线结果来自回顾性数据的模拟，前瞻性报警系统验证是后续工作；首次报警时间、实时因子（RTF）、吞吐、显存或床旁噪声场景等部署指标也留待补充。

#### 工程权衡与复现前提

工程上，这套方法用更结构化的训练流程换取类可分性和少标签效率：每批需要两个裁剪视图、随机模态掩蔽、多步滚动、跨视图 Sinkhorn 均衡及受试者使用率维护；下游只读冻结主干，仍需留出足够的受试者层面数据做阈值选择。阈值越高越少误报但会漏发作，作者选择训练集至少 95% 检出率的约束（达到或超过即满足）；在真实部署中若发作患病率、传感器缺失率或报警成本改变，这个工作点需要重新校准。先验 \(\lambda\) 也随数据集变化，原文扫描显示过强会损失类别信息，不同数据集最优点各有差异。

复现状态需分开看三件事：论文描述了方法；现有证据显示作者代码、模型权重或数据资源的公开状态尚待确认，一键可运行包也尚待确认。原文的配置信息止于已披露内容，优化器、学习率、批大小、参数量、训练硬件与耗时，以及若干维度、时间片参数、温度、步长、最大滚动步数和主结果先验强度留待补充，所给材料中的附录信息也待补充。按本文可以复现的是目标结构与评测口径，包括共享组件库、切向球面滚动、交换预测、受试者先验、按受试者划分的冻结线性探测，以及“训练集检出至少 95% 才选定阈值、正式留出只评一次” 的规则；某个已核验的数值配置或可直接运行系统则需等待这些材料。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：HARMES 含腕部惯性测量单元与音频，但原文未披露音频采样率、帧率、帧长与步长、比特率、声道、前瞻或实时因子；时间片宽度与步长只以时间步符号给出。在线发作检测使用前 15 s 与前 60 s 的上下文嵌入，这是检测回溯窗口，不是音频协议。
- **训练与评测数据**：预训练使用 HARMES（腕部惯性测量单元与音频分 15 种家务）、Stress-Exercise（加速度计、PPG、EDA、皮肤温度分 4 种状态）、Wearanize+（EEG、PPG 分 5 个睡眠阶段）与 SeizeIT2（多模态二分类）。线性探测用 5 个按受试者划分的折；SeizeIT2 在线检测在 96 名训练患者上调参，在 29 名留出患者上评一次，留出者含缺失传感器。
- **算力与训练耗时**：原文未披露 GPU、TPU 或 CPU 型号与数量，也未给出训练步数、总耗时或能耗；只说明先做自监督预训练，再做冻结表示的线性探测或因果在线检测头训练。
- **核心超参数与配置**：预测损失与一致性损失等权；预测温度、Sinkhorn 温度、欧拉步长、最大预测步数、时间片宽度与步长、状态维度、系统参数维度、优化器、学习率、批大小均未披露。系统编码器含扩张卷积、1 层 Transformer 融合与 3 层多层感知机投影；状态编码器含每模态 1 层卷积与 1 层 Transformer 融合。先验强度扫描含 0、0.25、0.5、1、2；HARMES 组件选择分析提到 32 个组件。
- **推理速度与部署开销**：原文未披露参数量、乘加量、显存、吞吐、实时因子（RTF）、首帧延迟或在线单窗耗时；在线发作检测的因果路径只说明会拼接前 15 s 与前 60 s 的上下文嵌入。检测阈值按训练集患者折外预测检出至少 95% 发作来确定（≥95%；达到即满足），正式留出只评一次。
- **开源产物与协议状态**：现有材料未确认作者代码、模型权重、数据或演示资源已公开，原文也没有可核验的归属资源链接；不能据此判断可直接运行或已开源。
- **附录与补充材料要点**：所给材料未见附录；正文未交代优化器、学习率、批大小、硬件、耗时、采样率及若干模型维度，因此无法从附录补充这些要点。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.35302v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将窗口表示解释为从跨受试者共享动力系统库中选择系统，并以球面切空间多步 rollout 和含同窗口负例的跨视角预测约束表示。

- 核心优势：在四个公开可穿戴数据集线性探针的 12 项指标中取得 11 项表内最佳，唯一例外是 Wearanize+ 宏 F1 为 53.7±3.4，低于监督基线 54.1±4.7，并报告 5 折均值与方差。

- 核心优势：直接消融报告移除预测损失、一致性损失和受试者先验使四数据集平均平衡准确率分别下降 6.5、3.6 和 2.9，同时给出 λ 扫描与受试者身份可解码性变化。

- 主要短板：线性探针并非所有指标均胜出：Wearanize+ 宏 F1 低于监督基线；主表 SALSA 在各数据集采用的 λ 与表 4 最优 λ 对应关系也未明确说明。

- 主要短板：表 3 的“±”统计含义未定义，Stress-Exercise 部分消融差值按原文形式跨零且未给显著性检验；还表明模拟在线检测仅覆盖 29 名留出患者，缺真实部署与分层泛化验证。

- 主要短板：未公开代码、权重与完整训练配置，窗口长度、库规模、rollout 步长、预测步数、温度、优化器、算力及主表 λ 选择等关键复现信息缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
