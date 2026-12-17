---
title: "STREAM: Sentiment-Enhanced Dynamic Policy Optimization for Multimodal Early Depression Detection in Social Media Streams"
date: 2026-12-16
draft: false
tags: [会话抑郁风险筛查, 可验证奖励强化学习, 注意力机制, 对比学习]
categories: [论文速递]
description: "STREAM 先以情感引导检索与用户级对比学习构建时间稳健的用户表示，再以组相对策略优化学习何时停止，在 MUD3 上实现 Flatency 为 0.7509 与 Accuracy 为 0.7242 的最优权衡，代价是单平台数据与阳性样本评估的局限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.22203"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "社交媒体视频流中抑郁风险的早期准确权衡与停止决策"
paper_digest_original_title: "STREAM: Sentiment-Enhanced Dynamic Policy Optimization for Multimodal Early Depression Detection in Social Media Streams"
paper_digest_arxiv_version: 2
paper_digest_arxiv_versioned_id: "2612.22203v2"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.22203v2"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.22203v2.pdf"
paper_digest_version_manifest_sha256: "aa08dda64fa06c8ddffccd135ef08988cb9171eae44ebddc71fa0f5d9da7ec96"
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.contrastive","label":"对比学习"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "STREAM 先以情感引导检索与用户级对比学习构建时间稳健的用户表示，再以组相对策略优化学习何时停止，在 MUD3 上实现 Flatency 为 0.7509 与 Accuracy 为 0.7242 的最优权衡，代价是单平台数据与阳性样本评估的局限。"
paper_digest_reader_sections: [{"heading":"从单视频判别到纵向视频流监测的任务跨越","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先做稳表示再学何时停止的两阶段总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"情感查询检索、双向视听交互与因果早偏掩码的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"以准确率加及时性奖励为目标的组相对策略学习与执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主表显示的准确率与及时性同步提升及其公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉对比学习、早偏置、情感引导与更换强化学习方法的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单平台数据、阳性样本评估与筛查定位决定的使用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Harbin Institute of Technology"],"name":"Yixin Sun"},{"affiliations":["Harbin Institute of Technology"],"name":"Bichen Wang"},{"affiliations":["Harbin Institute of Technology"],"name":"Yufei Hou"},{"affiliations":["Harbin Institute of Technology"],"name":"Weixiang Zhao"},{"affiliations":["Harbin Institute of Technology"],"name":"Yu Zhang"},{"affiliations":["Harbin Institute of Technology"],"name":"Yanyan Zhao"}]
paper_digest_abstract_sha256: "37a2cc7173ea92f7eb32629432b765ff3c0ab706a81cd1d9e6ddc2dc9336f476"
paper_digest_sidecars: {"citation.bib":{"sha256":"b9770528ecee335b7cb03f53cc4f7684d9fe657b46261c2352c87a47904bb578","url":"/audio-research-portal/client/papers/2026-12-16/2612-22203/citation.bib"},"citation.json":{"sha256":"69dabf3e42b245d083532d99e3071bbab90be0d692ee4a3ce484885658f4f011","url":"/audio-research-portal/client/papers/2026-12-16/2612-22203/citation.json"},"citation.ris":{"sha256":"8547b33533ef266ea492d756fcf0c3ec79e6d77e07203b47e190589f46c048d8","url":"/audio-research-portal/client/papers/2026-12-16/2612-22203/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f78db9d4ea39219a7942e6749cd0d2f08c8758b796f502cf038e2db178ce643d","url":"/audio-research-portal/client/papers/2026-12-16/2612-22203/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f20954a2616d360384b008edcc6c3f8840ef4a6f77271e5dd3b74cde709ebcad"
paper_digest_api_reader_plan_sha256: "6f2c77b99effc3ee4209ab222966c0b9385a48617c794354c9a3338161432ba7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3a185124c507a7046d571cdb69482878c45d150474ebcca1648b2d6856b08a12"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6dc60ae95748972d44ea77a3a8edf529ef73feb748d767df650ce334497c94d5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b355230d0f7d9a8f2273aa6054b30d2085efa3c64a94f4102ee7bc2ab257ee2a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0ea63d5560722b4fe8b61dc601026dea4de198a7885c680dca3493151ef29532"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 社交媒体视频流中抑郁风险的早期准确权衡与停止决策

> 英文题目：*[STREAM: Sentiment-Enhanced Dynamic Policy Optimization for Multimodal Early Depression Detection in Social Media Streams](https://arxiv.org/abs/2612.22203v2)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Yixin Sun：Harbin Institute of Technology
- Bichen Wang：Harbin Institute of Technology
- Yufei Hou：Harbin Institute of Technology
- Weixiang Zhao：Harbin Institute of Technology
- Yu Zhang：Harbin Institute of Technology
- Yanyan Zhao：Harbin Institute of Technology

## 📌 核心摘要

**问题与瓶颈：** 多模态早期抑郁检测（Multimodal Early Depression Detection，简称 MEDD）以同一用户按时间排序的社交视频流为输入，计算建模仅用 136 维面部关键点坐标与 25 维声学低层描述子，模型在每个时刻基于历史决定等待更多证据还是立即预警抑郁，一旦预警则全程终止，否则遍历全部视频后判为非抑郁。现有路线多迁移静态视频级检测做法，将纵向序列做简单拼接并在每个时刻拟合最终标签，缺乏显式停止机制。视频级编码直接依赖语义稀疏的底层非言语信号，难以抵抗日常波动与环境噪声，用户级拼接又无法形成时间鲁棒的表征。逐时刻监督迫使模型用早期噪声拟合最终标签，属于短视单步优化，不能在证据累积与检测及时性之间做动态权衡。

**核心思路与方法架构：** 与同架构但用验证集阈值做停止的抑郁检测器基线相比，STREAM 保留交叉注意力编码，仅新增情感语义查询、用户级一致性约束、早期偏置掩码与可学习的停止策略，将阈值选择改为直接优化整条停止轨迹的效用。沿单个用户的第 t 个视频追踪，136 维关键点与 25 维声学特征经 Transformer 编码并投影到统一 256 维隐空间，视觉与声学互为查询做双向交叉注意力，来自 MAFW 预训练并冻结的 256 维情感嵌入则作为查询从拼接的视听特征中检索抑郁相关证据，四路拼接后经注意力池化得到单个视频向量。对同一用户的视频序列，用户级 Transformer 解码器在因果约束下聚合历史并施加随位置增大的早期惩罚，输出每步停止概率 pt，训练时从冻结的行为策略中采样 K = 8 条停止时刻并按准确与及时的权衡奖励优化，推理时以固定阈值 0.5 做二值判决并取首次阳性为检测时刻。情感编码器冻结，用户级编码器、解码器与停止头联合更新，早期偏置系数从 0.05 起学习，观测满足只用历史信息的因果约束。

**关键实验与核心代价：** 在 MUD3 同一测试划分下，延迟加权 F1（Latency-weighted F1，简称 Flatency，越高越好 ↑）上 STREAM 为 0.7509，高于次优 DepMamba 的 0.6824。准确率（Accuracy，越高越好 ↑）上 STREAM 为 0.7242，高于次优 TAMFN 的 0.6667。早期风险检测误差（Early Risk Detection Error，简称 erde，越低越好 ↓）的 erde5（↓）上 STREAM 为 0.2119，erde10（↓）上 STREAM 为 0.1866，均低于全部基线。召回率（Recall，越高越好 ↑）上 BiLSTM 为 1.0000，高于 STREAM 的 0.9156，构成明确反例。主导消融显示去掉用户级对比学习后 Flatency 为 0.7294，低于完整模型的 0.7509。最显著代价是每用户序列推理在单张 A100 40GB 上平均需 600–900 ms，含情感特征预处理，但得益于通常仅看少数视频即停止，仍支持近实时辅助筛查。

**适用边界与深读导览：** 结论仅在 TikTok 来源的 MUD3 基准上成立，源输入限于不可逆的 136 维关键点与 25 维声学描述子，256 维情感为派生表示而不构成独立源模态，未覆盖跨平台与原始视频像素场景，作者明确定位为研究型辅助筛查而非自主临床诊断。人类对比仅用 30 名抑郁用户的 105–360 个视频比较最早检出时刻，未评估非抑郁用户的特异性与误报代价。值得深读的线索是显式停止策略如何在情感增强的稳定表征上实现早停与精度的联合增益，以及积分梯度归因中视觉 39.2%、情感 36.0%、声学 24.8% 的权重分配与面部左侧偏置是否可复现。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Syx1030/STREAM> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从单视频判别到纵向视频流监测的任务跨越

抑郁是全球致残的主要原因之一，临床实践表明早期干预能够明显改善预后并降低自杀风险。传统面对面评估依赖主观判断，难以支撑大规模早期筛查。短视频流记录了用户日常生活的连续叙事，无意中捕捉了面部微表情与语音语调的渐进变化。相较于容易修饰的文字帖子，这类非言语信号更加客观且难以伪装，为心理健康资源调度与及时支持提供了新的观测窗口。

沿用 MUD3 基准的任务定义，每个用户的输入是按时间从最早 1 至最晚 \(L\) 排列的多模态序列 \(X\)，即 \(X = \{x_{1}, x_{2}, \ldots, x_{L}\}\)，目标是尽早判定抑郁状态 \(y \in \{0, 1\}\)，其中 1 表示抑郁而 0 表示非抑郁。在每个时刻 \(t\)，模型只能观测历史前缀 \(X_{1:t}\) 并输出决策 \(d_{t}\)，取值为预测抑郁或等待更多证据。一旦在任一时刻触发预测抑郁，观测立即终止并判为抑郁。若直至全部视频都选择等待，则判为非抑郁。等待越久证据越多而及时性越差，这构成了准确率与及时性之间的核心权衡。

现有做法多由静态视频级方法迁移而来，把纵向数据流当作原始特征的平坦拼接。编码层面直接使用语义稀疏的低层非言语信号，用户层面简单拼接难以抵抗日常波动与环境噪声，无法形成时间稳健的用户表示。决策层面在每个时刻强行拟合最终标签，隐含假设每步特征都足以分类，属于短视的单步优化，容易过拟合早期噪声。MUD3 数据集包含 291 个抑郁用户与 360 个非抑郁用户的完整 TikTok 视频历史，平均每位用户有 294 个视频，时间跨度多为 1 至 3 年，并按 8:1:1 划分为训练集、验证集与测试集。为保护隐私，仅发布 136 维面部关键点坐标与 25 维声学低层描述子。

为了看清监测流程的时间方向与停止动作的分叉，下段示意展示了从最早到最晚的纵向视频流，以及右侧以天平表示的及时性与准确率权衡。请区分三类信息：右向箭头是视频输入，左向箭头是 Action 决策反馈，指向下方的 Wait 等待与 Predict Depression 预测抑郁两条路径，右侧框内的面部关键点与声学低层描述子波形是向下汇入的特征输入，并注意红色报警图标在何处触发终止。

![原论文 Figure 1：Illustration of the MEDD task.](/audio-research-portal/images/papers/2612.22203/figure-1-57812b01832fc307.png)

*论文图 1：纵向视频流监测示意与及时性准确率动态权衡及等待预测两条执行路径（原论文 Figure 1）。*

左侧纵向箭头表示视频流按时间从最早滑向最晚，标为 \(v_{1}\)、\(v_{2}\)、\(v_{3}\) 至 \(v_{N}\) 的右向箭头是各时刻视频输入。标为 \(a_{1}\)、\(a_{2}\)、\(a_{3}\) 至 \(a_{N}\) 的左向箭头是 Action 决策反馈，对应右侧框下方的 Wait 等待与 Predict Depression 预测抑郁两条动作路径，中间时刻一旦触发抑郁则以红色喇叭与大脑图标报警并终止观测。声学信息不由这组左向箭头表示，而是右侧框内上方的 Acoustic LLDs 波形作为独立输入向下汇入，与面部关键点视觉输入分开后共同进入以天平表示的动态权衡，一端以时钟表示及时性，另一端以靶心表示准确率。该示意把等待更多证据与立即干预的代价摆在同一决策点，有助于理解为何需要显式学习何时停止，而非逐时刻分类。

### 先做稳表示再学何时停止的两阶段总体设计

STREAM 围绕两阶段原则组织，先获得可靠且时间稳定的用户心理状态表示，再基于该表示学习何时停止。与直接拼接视听特征并逐时刻监督的基线相比，保留的是分层时序建模思路，替换的是三处设计。以情感嵌入作语义查询检索抑郁相关视听证据，以用户级对比学习收紧同一用户不同视频的表示分布，以因果早偏掩码鼓励更早且因果有效的决策边界。在稳定表示之上，模型不再拟合每步标签，而是用组相对策略优化直接优化整条停止轨迹的最终效用。

信号规格上，计算模型训练与评测只使用 136 维面部关键点坐标与 25 维声学低层描述子，不触碰原始视频像素。跨注意力情感编码器在 MAFW 情感数据集上预训练，把视听描述子映射为 256 维帧级情感表示。单模态编码器与用户级时序解码器统一采用隐维度 256、注意力头数 4、变换器层数 6 的配置，对齐层为 256 至 256 的线性投影后接层归一化与修正线性单元。逐视频的前向流程可追踪为原始描述子经编码器得到模态向量，经对齐层进入统一子空间，再经双向视听交互与情感引导检索后拼接并经注意力池化得到单个视频表示 \(z_{i}\)，多个视频按用户身份重组为序列后送入用户级解码器，未披露的中间帧率与维度如实保留未知。

下段框架示意从左至右串起了视频级情感增强、用户级时序聚合与组相对策略优化 3 段流程，包含了对齐层、拼接、因果早偏掩码热力与多轨迹采样等关键汇合点。请先看左侧视频流如何分出情感、视觉与声学 3 路，再看中间视频表示如何汇入用户级解码器，最后看右侧停止概率如何转化为最终预测。

![原论文 Figure 2：Overview of the STREAM framework.](/audio-research-portal/images/papers/2612.22203/figure-2-4998e7c3d47f7c71.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：情感增强视频表示用户级时序聚合与组采样奖励优化构成的两阶段框架流程（原论文 Figure 2）。*

左侧视频流以 \(x_{1}\) 至 \(x_{L}\) 表示纵向输入，情感特征经情感编码器，68 个面部关键点表示的视觉特征经视觉编码器，25 个低层描述子表示的声学特征经声学编码器，3 路在对齐层进入统一子空间。中部以视觉查询声学键值、声学查询视觉键值完成双向视听交互，以情感查询视听键值完成情感引导检索，4 路拼接后池化为视频表示 \(z_{i}\)。中右部以用户级对比学习收紧同用户分布，经片段注意力池化与变换器解码器聚合历史，叠加随时间增强负偏置的因果早偏掩码。右侧以停止概率随时间变化的曲线引出 \(K\) 条采样轨迹，每条轨迹的停止时刻送入准确率加及时性奖励，最终经策略梯度优化得到最终预测。该流程把检索与融合分开，把训练时的多轨迹探索与推理时的单轨迹执行分开。

### 情感查询检索、双向视听交互与因果早偏掩码的分工

视频级情感增强要解决低层描述子语义稀疏的问题。抑郁的核心病理与持续低落情绪相关，因此用高层情感嵌入作查询，从视听物理特征中检索支持证据，既增强抑郁线索又过滤无关噪声。具体做法是在与多模态早期抑郁检测数据集对齐的视听特征上，用 MAFW 数据集预训练多模态跨注意力变换器，再为检测数据集生成 256 维高层情感嵌入。3 路原始特征先经变换器编码器得到模态向量 \(m_{t}\)，再经对齐层映射为统一子空间表示，随后视觉与声学互为查询与键值完成双向交互，情感嵌入作查询、拼接后的视听特征作键值完成情感引导检索。

需要区分检索与融合的不同作用。跨注意力属于检索操作，查询、键与值分工明确，情感查询只取回与抑郁相关的物理证据。拼接属于融合操作，把视觉指向声学的输出、声学指向视觉的输出、情感引导输出与原始情感先验连接成宽向量，再经注意力池化压缩为单个视频级特征 \(z_{t}\)。检索决定取什么证据，融合决定如何拼成判别性表示。若把两者混为一谈，就无法解释为何去掉情感引导后及时性与准确率同时下降，而保留视听交互仍不足以捕捉潜在病理模式。

用户级时序聚合要抵抗跨日视频的环境噪声并保持因果方向。用户级对比学习把同一用户的视频表示拉近、不同用户的表示推远，以温度系数 \(\tau = 0.1\) 调节分布锐度，缓解同一用户内部方差。变换器解码器叠加因果早偏掩码 \(M_{t,j}\)，当查询时刻为 \(t\)、键时刻为 \(j\) 时，若 \(j > t\) 则取负无穷以屏蔽未来，若 \(j \le t\) 则施加随 \(j\) 增大的早偏惩罚。训练时间方向严格前向，不存在反向利用未来信息。组采样是在停止时间分布上前向抽取多条轨迹，不是反向去噪采样。早偏惩罚抑制模型过度关注近期上下文，促使注意力回看早期关键信号。

以一位拥有数百个视频的用户为例，视频级表示先按用户身份重组并在小批量内零填充，再送入用户级解码器聚合历史前缀 \(Z_{1:t}\)。对比学习作用于池化后的视频表示，正样本为同用户其他视频，负样本为不同用户视频。情感编码器在生成 256 维表示后处于冻结状态，用于全部检测样本的特征提取，不构成独立源模态。早偏系数 \(\lambda_{early}\) 初始化为 0.05 并可学习，解码器输出的每步上下文表示直接驱动停止概率，避免了逐时刻拟合最终标签的短视行为。

### 以准确率加及时性奖励为目标的组相对策略学习与执行

在用户级输出的每一步，模型经投影头加 S 形激活得到停止概率 \(p_{t} \in [0, 1]\)，继续等待的概率为 \(1 - p_{t}\)。停止时间 \(T\) 定义在扩展空间 \(\{1, \ldots, L, L+1\}\) 上，其中 \(t \in [1, L]\) 表示在该步终止并预测抑郁，虚拟步 \(t = L+1\) 表示全程等待并预测非抑郁。停止时间分布为连乘形式，终止在 \(t\) 的概率等于该步停止概率乘以之前各步等待概率的连乘，全程等待的概率等于全部等待概率的连乘。预测标签 \(\hat{y}_{t_{k}}\) 由采样停止时刻 \(t_{k}\) 是否不超过 \(L\) 决定，指示函数取 1 表示抑郁，取 0 表示非抑郁。

训练时从冻结的行为策略中为同一输入采样 \(K = 8\) 个停止时刻，以探索决策空间。推理时不再采样多条轨迹，而是采用确定性执行，选用二值动作解码阈值 0.5，第一个正向停止动作时刻作为检出时间。若在有效用户序列内未出现正向动作，则判为非抑郁，填充位置不计入停止时间与评测计算。需要区分训练时的多轨迹探索与推理时的单轨迹执行，前者用于估计相对优势，后者用于实际报警。奖励函数按分段设计，正确检出抑郁时给予准确率权重 \(\lambda_{acc} = 0.8\) 加上与 \(1 - t_{k} / L\) 成正比的及时性奖励，正确判为非抑郁时给予固定准确率奖励，误判时给予负惩罚 \(-\gamma\)，其中 \(\gamma = 1.0\)。该设计鼓励对抑郁用户尽早停止，同时避免虚警。

组内相对优势通过对奖励做组内归一化得到，均值 \(\mu_{R}\) 为 \(K\) 条轨迹奖励的平均，标准差为组内标准差，并以极小量 \(\epsilon_{A} = 10^{-8}\) 防止除零。重要性比率 \(r_{k}(\theta)\) 为当前策略与旧策略在同一停止时刻概率之比，裁剪上下界由 \(\epsilon = 0.25\) 控制。停止策略目标对裁剪前后优势的较小值取平均并取负，组内高于平均奖励的停止决策被增强，低于平均的被抑制，无需学习价值评估网络。总目标为策略目标加上对比学习目标乘以权重 \(\lambda_{CL} = 0.2\)，两项目标联合优化。优化器采用 Adam，学习率为 \(1 \times 10^{-5}\)，小批量为 8 个用户，训练 30 个轮次，以验证集最高 Flatency 选择最优模型，并在 3 个独立随机种子上取平均。

参数冻结边界上，情感编码器冻结后为全部检测样本提取表示，单模态编码器、对齐层、跨注意力、注意力池化与用户级解码器参与更新。推理开销主要在训练侧，推理为轻量前向路径。输入为低维非言语特征而非原始视频像素，动态早停使多数用户只需处理少数视频而非数百个视频的完整历史。在单个 A100 40 GB GPU 上，包含情感特征提取预处理在内，处理一个用户序列平均为 600–900 ms，支持近实时辅助筛查的可行性。与依赖验证集阈值扫描的基线不同，STREAM 直接通过策略学习获得停止行为，确定性推理阈值固定为 0.5。

### 主表显示的准确率与及时性同步提升及其公平性前提

#### 评测公平性与主表对照

评测采用 MUD3 的 8:1:1 用户划分，训练集、验证集与测试集按用户切分，避免同一用户视频跨集泄漏。基线选择两类经典模型与 5 种先进多模态视频级抑郁检测方法，包括 BiLSTM 、Transformer 、Depression Detector 、TAMFN 、STE-Mamba 、DepMamba 与 MMFformer，均经分层时序聚合、时间惩罚损失与基于阈值的停止策略适配到早期检测设定。每个基线的停止阈值在 0.1 至 1.0 范围内遍历，依据验证集表现选择各自最优阈值用于测试。评价同时报告常规分类指标与早期检测专用指标，Flatency 越高越好，Accuracy 越高越好，Recall 越高越好，Precision 越高越好，erde5 越低越好，erde10 越低越好。所有结果在 3 个独立随机种子上取平均，STREAM 的检查点以验证集最高 Flatency 选定。

下表完整列出 7 个基线与 STREAM 在 6 个指标上的测试表现，列顺序为 Flatency、Accuracy、Recall、Precision、erde5 与 erde10，行按原文顺序排列，数值为 3 个随机种子的平均。请先看 Flatency 与 Accuracy 两列的最强收益，再看 erde 两列的及时性代价，并注意 Recall 列是否存在未胜出项，以判断增益是否来自偏向阳性类的偏置。

| Models | Flatency (↑) | Accuracy (↑) | Recall (↑) | Precision (↑) | erde5 (↓) | erde10 (↓) |
| --- | --- | --- | --- | --- | --- | --- |
| BiLSTM | 0.6553 | 0.5303 | 1.0000 | 0.4918 | 0.2481 | 0.2276 |
| Transformer | 0.6747 | 0.5909 | 0.9333 | 0.5283 | 0.2309 | 0.2137 |
| Depression Detector | 0.6667 | 0.5758 | 0.9333 | 0.5185 | 0.2475 | 0.2264 |
| TAMFN | 0.6745 | 0.6667 | 0.8334 | 0.6123 | 0.2707 | 0.2279 |
| STE-Mamba | 0.6444 | 0.5152 | 0.9667 | 0.4833 | 0.2522 | 0.2294 |
| DepMamba | 0.6824 | 0.5909 | 0.9667 | 0.5273 | 0.2588 | 0.2179 |
| MMFformer | 0.6705 | 0.6212 | 0.8667 | 0.5592 | 0.2583 | 0.2360 |
| STREAM (Ours) | 0.7509 | 0.7242 | 0.9156 | 0.6419 | 0.2119 | 0.1866 |

Flatency 列中，STREAM 为 0.7509，DepMamba 为 0.6824，Transformer 为 0.6747，TAMFN 为 0.6745，MMFformer 为 0.6705，Depression Detector 为 0.6667，BiLSTM 为 0.6553，STE-Mamba 为 0.6444，STREAM 居该列最高。Accuracy 列中，STREAM 为 0.7242，TAMFN 为 0.6667，MMFformer 为 0.6212，Transformer 与 DepMamba 均为 0.5909，Depression Detector 为 0.5758，BiLSTM 为 0.5303，STE-Mamba 为 0.5152，STREAM 仍居最高。

Recall 分母为实际抑郁用户数，Precision 分母为预测抑郁用户数，两者口径不同，不可混淆。Recall 列中，BiLSTM 为 1.0000，STE-Mamba 与 DepMamba 均为 0.9667，Transformer 与 Depression Detector 均为 0.9333，STREAM 为 0.9156，MMFformer 为 0.8667，TAMFN 为 0.8334，STREAM 未居最高，说明其增益并非偏向阳性类的偏置。Precision 列中，STREAM 为 0.6419，TAMFN 为 0.6123，MMFformer 为 0.5592，其余基线均在 0.53 以下，STREAM 居最高。erde5 列中，STREAM 为 0.2119，其余基线均在 0.23 以上，STREAM 最低。erde10 列中，STREAM 为 0.1866，其余基线均在 0.21 以上，STREAM 最低。

#### 提前量分布与延迟惩罚口径

为了直观比较提前量，下段小提琴分布展示了 STREAM 与人类专家在触发抑郁检出前平均观测视频数的分布形态，左侧蓝色为 STREAM 跨 3 个随机种子的平均，右侧红色为 5 位专家平均。请先看主体集中位置，再看上尾延伸与中线箱体，并结合纵轴平均观测视频数理解早期集中的含义。

![原论文 Figure 4：Distribution of the number of videos observed by STREAM and experts before triggering depression…](/audio-research-portal/images/papers/2612.22203/figure-4-79aeb40830b99577.png)

*论文图 4：模型与专家触发检出前平均观测视频数的分布形态与集中趋势对比（原论文 Figure 4）。*

在该人机提前量比较面板中，左侧蓝色 STREAM 小提琴主体集中在纵轴 1 至 5 个视频区间，中线箱体靠近 1 个视频附近，上尾细尖延伸至纵轴 16 至 18 之间。右侧红色人类小提琴主体更宽，覆盖纵轴 1 至 10 个视频区间，中线箱体靠近 4 个视频附近，上尾延伸至纵轴 18 以上。STREAM 分布更集中在早期阶段，而人类分布拖尾更长，说明人类通常等到更明确的病理症状才下判断。该对比基于 MUD3 测试集中 30 个抑郁用户的视频流，每位用户有 105 至 360 个视频，STREAM 结果为 3 个随机种子的平均，人类结果为 5 位专家的平均。Flatency 不是逐样本延迟的宏平均，而是先算集合 \(F1\) 再乘以正确检出抑郁用户延迟惩罚的中位数，erde 则对每个决策点按成本函数计分，两者口径不同。

### 去掉对比学习、早偏置、情感引导与更换强化学习方法的代价

#### 去掉三个编码部件的联合损失

消融以组相对策略优化加视听跨注意力的基础变体为起点，逐步去掉用户级对比学习、早偏置与情感引导，以隔离各部件对准确率与及时性的贡献。另以相同设置比较 REINFORCE 与 PPO 两种强化学习方法，验证组相对优势的稳定性。所有消融结果同样在 3 个独立随机种子上取平均，指标方向与主表一致，Flatency、Accuracy、Recall 与 Precision 越高越好，erde5 与 erde10 越低越好。

下表按原文顺序列出基础变体、去掉对比学习、去掉早偏置、去掉情感引导与完整 STREAM 在 6 个指标上的表现，列为 Flatency、Accuracy、Recall、Precision、erde5 与 erde10，数值为 3 个随机种子的平均。请先看完整模型是否在多数列居首，再看各去掉项的下降幅度，并注意 Precision 列是否存在例外。

| Variants | Flatency (↑) | Accuracy (↑) | Recall (↑) | Precision (↑) | erde5 (↓) | erde10 (↓) |
| --- | --- | --- | --- | --- | --- | --- |
| Base (GRPO+CrossAttn) | 0.7201 | 0.6818 | 0.9000 | 0.6113 | 0.2297 | 0.2077 |
| w/o Contrastive Learning | 0.7294 | 0.7111 | 0.8622 | 0.6412 | 0.2165 | 0.1902 |
| w/o Early Bias | 0.7373 | 0.7202 | 0.9022 | 0.6452 | 0.2286 | 0.1947 |
| w/o Emotion-Guided | 0.7395 | 0.7222 | 0.8800 | 0.6480 | 0.2124 | 0.1867 |
| STREAM (Full) | 0.7509 | 0.7242 | 0.9156 | 0.6419 | 0.2119 | 0.1866 |

Flatency 列中，完整 STREAM 为 0.7509，去掉情感引导为 0.7395，去掉早偏置为 0.7373，去掉对比学习为 0.7294，基础变体为 0.7201，完整模型居首。Accuracy 列中，完整 STREAM 为 0.7242，去掉情感引导为 0.7222，去掉早偏置为 0.7202，去掉对比学习为 0.7111，基础变体为 0.6818，完整模型居首。Recall 列中，完整 STREAM 为 0.9156，去掉早偏置为 0.9022，基础变体为 0.9000，去掉情感引导为 0.8800，去掉对比学习为 0.8622，完整模型居首。

Precision 列中，去掉情感引导为 0.6480，去掉早偏置为 0.6452，完整 STREAM 为 0.6419，去掉对比学习为 0.6412，基础变体为 0.6113，完整模型未居最高，存在小幅权衡。erde5 列中，完整 STREAM 为 0.2119，去掉情感引导为 0.2124，去掉对比学习为 0.2165，去掉早偏置为 0.2286，基础变体为 0.2297，完整模型最低。erde10 列中，完整 STREAM 为 0.1866，去掉情感引导为 0.1867，去掉对比学习为 0.1902，去掉早偏置为 0.1947，基础变体为 0.2077，完整模型最低。与 Depression Detector 对比，引入组相对策略优化的基础变体已带来 Flatency 提升，说明停止策略本身的贡献独立于编码增强。

#### 更换强化学习方法与模态贡献可视化

下表在其他设置完全相同时比较 REINFORCE、PPO 与组相对策略优化驱动的 STREAM，列仍为 Flatency、Accuracy、Recall、Precision、erde5 与 erde10，数值为 3 个随机种子的平均。请关注组相对策略优化是否在 Flatency 与 erde 两端同时占优，以及 PPO 高召回背后的精确率代价，并注意单因素替换只报联合差异。

| Models | Flatency (↑) | Accuracy (↑) | Recall (↑) | Precision (↑) | erde5 (↓) | erde10 (↓) |
| --- | --- | --- | --- | --- | --- | --- |
| STREAM (REINFORCE) | 0.7197 | 0.6919 | 0.8889 | 0.6152 | 0.2435 | 0.2193 |
| STREAM (PPO) | 0.7131 | 0.6515 | 0.9250 | 0.5914 | 0.2149 | 0.1963 |
| STREAM (GRPO) | 0.7509 | 0.7242 | 0.9156 | 0.6419 | 0.2119 | 0.1866 |

Flatency 列中，STREAM（GRPO）为 0.7509，STREAM（REINFORCE）为 0.7197，STREAM（PPO）为 0.7131，组相对策略优化居首。Accuracy 列中，STREAM（GRPO）为 0.7242，STREAM（REINFORCE）为 0.6919，STREAM（PPO）为 0.6515，组相对策略优化居首。Recall 列中，STREAM（PPO）为 0.9250，STREAM（GRPO）为 0.9156，STREAM（REINFORCE）为 0.8889，组相对策略优化未居最高。

Precision 列中，STREAM（GRPO）为 0.6419，STREAM（REINFORCE）为 0.6152，STREAM（PPO）为 0.5914，组相对策略优化居首。erde5 列中，STREAM（GRPO）为 0.2119，STREAM（PPO）为 0.2149，STREAM（REINFORCE）为 0.2435，组相对策略优化最低。erde10 列中，STREAM（GRPO）为 0.1866，STREAM（PPO）为 0.1963，STREAM（REINFORCE）为 0.2193，组相对策略优化最低。PPO 以精确率下降换取召回提升，未实现更好的准确率与及时性权衡。

为了理解情感引导为何关键，下段四面板可视化展示了模态贡献、面部关键点热力、面部分区聚合与声学描述子排序，基于积分梯度归因的绝对值汇总。请先看子图（a）的整体占比，再看子图（c）中总影响与敏感密度的分化，最后看子图（d）中正负梯度方向的含义，并注意颜色与条形长度的对应关系。

![原论文 Figure 3：Visualization of multimodal interpretability analysis.](/audio-research-portal/images/papers/2612.22203/figure-3-77f752eec38d345d.png)

*论文图 3：模态占比面部热力分区聚合与声学描述子排序构成的多模态归因可视化（原论文 Figure 3）。*

在子图（a）的饼图中，视觉占 39.2% ，情感占 36.0% ，声学占 24.8% ，情感接近视觉，声学最低，与社交媒体流中常有背景音乐或稀疏发声的性质一致。在子图（b）的面部关键点热力中，口部、下颌及图像右侧面颊的圆点更大更深，眉部与其他地标的圆点相对较小较浅。在子图（c）的面部分区条形中，口部总影响为 31.3% 居首，下颌总影响为 26.0% 居次，左眉敏感密度为 14.5% 而总影响仅为 7.2% ，说明地标少但单点敏感。在子图（d）的前 10 个声学描述子条形中，F3freq 以 30.2% 居首且为正梯度，表示高值指向抑郁，F2freq 以 21.3% 居次且为负梯度，表示低值指向抑郁，末四项均不足 1.0% ，为该子图最低一组。该分布与去掉情感引导后 Flatency 与准确率同时下降的消融结果相互印证。

### 单平台数据、阳性样本评估与筛查定位决定的使用边界

当前动态多模态早期抑郁检测的公开基准稀缺，MUD3 是目前唯一支持动态序列预测的公开基准且来源于 TikTok，跨平台泛化尚未得到充分验证。为缓解平台特有偏差，STREAM 严格依赖通用的低层非言语特征，即 136 维面部关键点与 25 维声学低层描述子，而不使用平台元数据。这类物理信号被视为跨平台标准特征，但仍需未来跨平台数据集进一步检验。作者也明确期待后续数据集出现后以较小代价适配到其他以视频为中心的社交媒体环境。

人类评估有意限定为抑郁用户，目标是比较 STREAM 与精神科医生发现抑郁线索的最早时刻，而非评估诊断准确率。评估使用 MUD3 测试集中 30 个抑郁用户的视频流，每位用户有 105 至 360 个视频，由 5 位专科医院精神科医生独立按时间顺序审看并标记最早可自信识别抑郁的时刻，平均两两 Pearson 相关为 0.73。对于非抑郁用户不存在有效的最早检出点，要求专家审看完整冗长历史而无阳性终点，将带来过重负担与过高时间成本。因此该评估无法度量特异性、虚警行为或临床诊断性能，只能解读为阳性样本上的提前量与证据一致性分析。

STREAM 定位为研究原型，用于探索纵向视频流中准确率与观测及时性之间的权衡，不作为自主临床诊断工具。预期用途是经明确用户同意与合格人工复核的早期风险筛查或辅助分诊，预测仅为初步风险信号，最终医疗干预须由合格精神科医生依据临床标准作出。误报可能带来污名化与不必要的接触，漏报可能带来虚假安心，部署须权衡两类错误的情境代价、校准工作点并保障用户申诉与退出权利。作者代码仓库当前可用，说明文档覆盖不完整，权重提供与系统直接运行条件在所给材料中未明确，复现需以原文超参与验证集选择为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，仅披露 136 维面部关键点坐标与 25 维声学低层描述子为唯一源输入，情感表示为 256 维，对齐后隐维度为 256 ，推理处理一个用户序列平均为 600–900 ms，含情感特征提取预处理
- **训练与评测数据**：MUD3 数据集包含 291 个抑郁用户与 360 个非抑郁用户的完整 TikTok 视频历史，平均每位用户有 294 个视频，时间跨度多为 1 至 3 年，按 8:1:1 划分为训练集、验证集与测试集，仅发布 136 维面部关键点与 25 维声学低层描述子，人类评估另用测试集中 30 个抑郁用户的视频流，每位用户有 105 至 360 个视频
- **算力与训练耗时**：所有实验在单个 A100 40 GB GPU 上进行，训练 30 个轮次，小批量为 8 个用户，采样轨迹数为 8 ，以验证集最高 Flatency 选择最优模型，并在 3 个独立随机种子上取平均
- **核心超参数与配置**：优化器为 Adam，学习率为 \(1 \times 10^{-5}\)，对比学习温度 \(\tau = 0.1\)，准确率与及时性权衡系数 \(\lambda_{acc} = 0.8\)，对比学习权重 \(\lambda_{CL} = 0.2\)，裁剪阈值 \(\epsilon = 0.25\)，数值稳定量 \(\epsilon_{A} = 10^{-8}\)，误判惩罚 \(\gamma = 1.0\)，早偏系数初始化为 0.05 并可学习，基线停止阈值在 0.1 至 1.0 范围内遍历，确定性推理阈值固定为 0.5
- **推理速度与部署开销**：动态早停使多数用户只需处理少数视频，处理一个用户序列平均为 600–900 ms，含情感特征提取预处理，训练侧复杂度高于推理侧，推理为轻量前向路径
- **开源产物与协议状态**：作者代码仓库当前可用，已公开代码链接，说明文档覆盖不完整，附录披露了架构与训练细节，权重提供与系统直接运行条件在所给材料中未明确，运行需遵循伦理审查与保密要求
- **附录与补充材料要点**：所给材料包含附录，披露了跨注意力情感编码器结构与冻结提取流程，评价指标 erde 与 Flatency 的计算口径，组相对策略优化相对近端策略优化的内存与稳定性理由，推理延迟测量条件，以及人类评估的知情同意与保密流程与难度分层结果

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.22203v2)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：STREAM 在同一 MUD3 划分下 Flatency 达 0.7509 显著高于次优 DepMamba 的 0.6824，Accuracy 达 0.7242 高于次优 TAMFN 的 0.6667，erde5 为 0.2119 全面低于基线区间。

- 核心优势：直接消融显示完整模型 Flatency 为 0.7509，去掉用户级对比学习后降至 0.7294，去掉情感引导后为 0.7395，Base 仅 0.7201，验证多组件联合增益。

- 主要短板：Recall 上 BiLSTM 以 1.0000 高于 STREAM 的 0.9156，且 w/o Emotion-Guided 精确率 0.6480 与 w/o Early Bias 精确率 0.6452 均高于完整模型的 0.6419，并非全指标最优。

- 主要短板：结论仅在 TikTok 来源 MUD3 上成立，3 个种子平均未报告标准差，人类对比仅用 30 名抑郁用户 105-360 个视频未评估非抑郁特异性与误报代价。

- 主要短板：代码链接虽 HTTP200 可达但探测显示为未检出代码权重数据文件的疑似占位仓库且许可证未声明，权重与数据集均无下载链接，真实开放度不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
