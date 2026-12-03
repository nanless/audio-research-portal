---
title: "Miles Per Gallon: Efficiency Metrics & Preliminary Benchmarking Results for Very Efficient Low Latency Speech Enhancement"
date: 2026-12-02
draft: false
tags: [语音增强, 评测协议, 语音, 高效推理]
categories: [论文速递]
description: "针对实时语音增强中性能随延迟与规模增长而难以兼顾感知阈值的问题，本文提出以百万参数与毫秒为分母的效率比值并研制在 48 kHz 下延迟为 1.98 ms 的时域模型 VELLSE，在 VoiceBank-DEMAND 双组基准上以 PESQ 为 3.18 与延迟效率高出约两个数量级的成绩居首，代价是未经高通修正的可懂度偏低、轻量级尺寸效率仅居中游且缺人工听测与公开复现资源。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40966"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "每加仑英里数：语音增强的效率比与超低延迟基准"
paper_digest_original_title: "Miles Per Gallon: Efficiency Metrics & Preliminary Benchmarking Results for Very Efficient Low Latency Speech Enhancement"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40966v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40966v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40966v1.pdf"
paper_digest_primary_task: "语音增强"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-enhancement","label":"语音增强"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 5.5
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对实时语音增强中性能随延迟与规模增长而难以兼顾感知阈值的问题，本文提出以百万参数与毫秒为分母的效率比值并研制在 48 kHz 下延迟为 1.98 ms 的时域模型 VELLSE，在 VoiceBank-DEMAND 双组基准上以 PESQ 为 3.18 与延迟效率高出约两个数量级的成绩居首，代价是未经高通修正的可懂度偏低、轻量级尺寸效率仅居中游且缺人工听测与公开复现资源。"
paper_digest_reader_sections: [{"heading":"实时语音增强为何在低延迟与小体积下难以保持质量","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"效率比值定义与超低延迟模型的链路总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"听觉加权与高通修正如何解释指标分叉","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"仅用约 2 hrs 私有数据训练的边界与代价","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双组基准主结果在两种采样率口径下的排序","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"参数与延迟效率比如何重新排列名次","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Andrew J. R. Simpson"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Fabio Ritrovato"}]
paper_digest_abstract_sha256: "3f76798fc8e1efc98969df7ebe4b86a6594f6f875425b53546087dda0433bc64"
paper_digest_sidecars: {"citation.bib":{"sha256":"643ea6c548477164dfa41a8db2c6d0412e26008ad9bc5e412f1e1c4b7e10919a","url":"/audio-research-portal/client/papers/2026-12-02/2611-40966/citation.bib"},"citation.json":{"sha256":"a0fb4a45e3973ee3e188c70844a996a44ea96ff9c63e49cc78be0fb3d5f48b13","url":"/audio-research-portal/client/papers/2026-12-02/2611-40966/citation.json"},"citation.ris":{"sha256":"503f1a16f20f3b046150d90c7158a1ae5ed4d4ecff770d621370cbda87708e41","url":"/audio-research-portal/client/papers/2026-12-02/2611-40966/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c7ac749d74c240368580a235f6c8a10a7bc32acb4d8b77daa229b84f1e073c4b","url":"/audio-research-portal/client/papers/2026-12-02/2611-40966/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c0ddfa5570e29530092b234b920df4d97af978494d26f9f4bf77484af0a76f44"
paper_digest_api_reader_plan_sha256: "77a4158ad0f304227c5882d63ea9a5ca5c3f3794930ff941c177b40fad51f679"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bc362f43f06bb7c7d277d5b7567a64395248ad7a946a144647021a51ee2ad23a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f1f1315f8a8c810a6dcb20a7be50c252bc772253c885dc96189fc9a9ba751147"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "aa8df41cebc19e144b70216076fb103c4df6cdb96f5273a6716b8d7df3361090"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cd31f774dc99fa27e44976dc50a4602ced799b949e2a4aa3ae4c83abf4d3b3c3"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 每加仑英里数：语音增强的效率比与超低延迟基准

> 英文题目：*[Miles Per Gallon: Efficiency Metrics & Preliminary Benchmarking Results for Very Efficient Low Latency Speech Enhancement](https://arxiv.org/abs/2611.40966v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.5/10** | 创新 6.4/10 | 技术严谨 5.2/10 | 实验充分 6.0/10 | 清晰度 5.4/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 2.9/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Andrew J. R. Simpson：机构信息未能从 arXiv PDF 文本可靠映射
- Fabio Ritrovato：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 单通道实时语音增强以含噪语音为输入，以 48 kHz 干净语音波形为输出，需在可感知延迟、内存与算力约束下提升人耳感知的语音质量。现有主流路线性能多随延迟与模型规模增长，延迟由输入输出缓冲与处理时间决定，规模对应记忆与乘加开销，二者各自形成质量与成本的根本权衡。论文复绘 Real-time RE-USE 不同退出层的神经代理平均意见分随延迟变化并做线性拟合，示意若将延迟压至 3 ms 左右，输出分数几乎回落到未处理水平，前视增加质量但同步抬高延迟，超低延迟下相位任意性与次声能量进一步使感知无关指标失真。

**核心思路与方法架构：** 核心洞察是以质量除以成本的效率比重新定义优劣，让超低延迟与小尺寸本身成为设计目标而非事后妥协。沿 48 kHz 含噪波形表征流看，单通道时域超高效低延迟语音增强（VELLSE）模型在流式实时约束下原生处理全带宽信号，以 1.5 M 参数与 1.98 ms 算法延迟直接渲染干净语音输出，对应 Qualcomm S5 / S7 真无线耳机片上系统约 3 MB / 6 MB 内存、约 64 GOP/s 算力与低于 6 ms 感知阈值的总延迟约束，直击长序列注意力与大缓冲带来的延迟开销根因。训练与冻结边界清晰划在评测之外，模型仅在自有约 2 小时 48 kHz 语音上优化信号完整性与语音质量感知评估（PESQ，越高越好 ↑），未使用 VoiceBank-DEMAND 数据训练，评测端则以百万参数与毫秒为分母构造效率比，分子取 PESQ、扩展短时客观可懂度（ESTOI，越高越好 ↑）/ 短时客观可懂度（STOI，越高越好 ↑）与信号失真比（SDR，越高越好 ↑）/ 尺度不变信号失真比（SI-SDR，越高越好 ↑），延迟仅计算法延迟而不含实测计算与缓冲开销。重量级按 16 kHz PESQ 配宽带 ESTOI，轻量级按 8 kHz PESQ 配 STOI，SDR 均在 48 kHz 原始测试集上计算，两类之间不做跨类比较，并以 100 Hz 高通参考剔除无语音能量的次声干扰。

**关键实验与核心代价：** 在 VoiceBank-DEMAND 测试集重量级组 16 kHz PESQ 条件下，VELLSE v1.0alpha 为 2.51，低于最强可比基线 Real-time RE-USE（lookahead=1）的 2.82；在同一 VoiceBank-DEMAND 测试集轻量级组 8 kHz PESQ 条件下，VELLSE v1.0alpha 为 3.18，高于最强可比基线 UL-UNAS w/pesq loss 的 3.09。重量级 SDR 对照同样在 VoiceBank-DEMAND 测试集上，VELLSE 为 16.0 dB，低于 Real-time RE-USE（lookahead=1）的 18.8 dB，高于 Diffusion Buffer 的 14.5 dB，轻量级 STOI 为 0.91，低于同组常见的 0.94，高通参考后为 0.96。效率归一后重量级尺寸效率 VELLSE 为 1.673 MOS/Mp，高于 DeepFilterNet3 的 1.266，延迟效率为 1.268 MOS/ms，高于 Stream.FM 的 0.085，轻量级延迟效率以 1.606 MOS/ms 领先 GaGNet 的 0.094，但尺寸效率以 2.12 MOS/Mp 居中，远低于 LiSenNetb 的 76.8 MOS/Mp。代价是训练仅用自有约 2 小时语音与单机 2 块 TitanX GPU，他家数值均转引未重跑，无人工听测，算法延迟口径不含实测计算与缓冲开销。

**适用边界与深读导览：** 结论仅在 VoiceBank-DEMAND 原始测试集、48 kHz 输出经 16 kHz / 8 kHz 降采样评测 PESQ、算法延迟口径及约 2 小时自有训练数据条件下成立，未覆盖自动语音识别前端、实测计算延迟与功耗、多噪声与多语种泛化及可听主观偏好。模型结构、损失权重与超参数未公开，笔记本 CPU 双耳各一独立模型演示仅支持现场预约试听，Qualcomm S7 移植待硬件到位。欲深究比值定义与置换检验细节可查阅下文方法概述和架构与实验结果中的对照表，重点核对 SDR 代换、100 Hz 高通参考与延迟口径三处前提。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实时语音增强为何在低延迟与小体积下难以保持质量

单通道实时语音增强服务于消费电子、助听器、电信通话以及语音识别前端等场景。原文把约束分为 3 类：实时运行主要受算法延迟限制，硬件落地主要受内存与每秒运算量限制，功能体验主要受人对延迟与音质的感知限制。多数方法的性能随延迟增大而提升，也随模型规模增大而提升，由此形成两组根本性权衡。理解这种权衡是后文引入效率比值的前提。

原文图 1 转绘了 Real-Time RE-USE 在前视长度为 0 时不同退出层的 UTMOS 随延迟变化的结果。每个后续计算层都会带来额外延迟代价，因此横轴延迟越大，纵轴分数越高。作者在散点上叠加一条线性拟合，并将其向 0 ms 方向外推，用以粗略估计若把延迟压缩到约 3 ms 感知阈值以下可能付出的性能损失。这种外推并非严格预测，而是让读者直观看到延迟压缩的代价斜率。

![原论文 Figure 1：Illustration of the trade-off between performance and latency.](/audio-research-portal/images/papers/2611.40966/figure-1-265ad71b94672bf5.png)

*论文图 1：性能随总延迟变化的实测点与线性外推示意，红色点线外推至零延迟并逼近未处理含噪水平（原论文 Figure 1）。*

该图横轴为总延迟，单位为 ms，范围从 0 到约 110，纵轴为 UTMOS，范围从约 1.5 到 2.4。蓝色折线连接 5 个实测点，对应退出层为 4、6、8、10、12，位置随延迟从约 50 ms 升至约 66 ms 而从约 2.18 升至约 2.36。红色点线为线性拟合，向左下方延伸至 0 ms 附近约 1.62。紫色虚线为未处理含噪水平 1.56，外推线在 0 ms 端几乎触及该虚线，说明按此斜率外推，极低延迟下的增益可能趋于消失。

汽车工程用每加仑英里数衡量经济性，用单位重量马力衡量动力，原文借用这一思想，提出语音增强的两种效率比值。分母分别取参数量与算法延迟，单位采用 Mp 与 ms，分子取 VoiceBank-DEMAND 基准的输出误差或失真指标。由此得到每参数质量与每秒质量两类比值，分别对应经济效率与动态效率。前者衡量单位学习成本换来的功能智能，后者对晚到声音施加感知惩罚。

### 效率比值定义与超低延迟模型的链路总览

与重量级与轻量级两类既有设计相比，本文新模型 VELLSE 的实质增量不在复杂结构堆叠，而在按效率指标反向设计。模型为单通道时域架构，原生运行于 48 kHz，参数量为 1.5M，算法延迟为 1.98 ms。原文未披露网络层数、卷积核尺寸、特征维度、帧长与步长等内部规格，也未给出与某一具体设计的逐模块替换关系，因此只能把该模型视为满足耳端功耗与延迟约束的整体新设计，而非可逐层对照的改进。

以 1 s 样本贯穿链路为例，输入为单通道含噪语音，在 48 kHz 下对应 48,000 个采样点。信号进入时域增强模块后直接在 48 kHz 域输出干净语音，采样点数保持 48,000 不变，不经过短时傅里叶变换域的中转。1.98 ms 的算法延迟意味着输出相对输入仅滞后约 2 ms 量级，远低于 6 ms 的人耳感知阈值。原文未披露内部帧率变化、分支汇合与缓存形状，因此无法给出逐模块张量维度，只能确认输入输出采样率与延迟数量级。

效率比的计算方式是分子取输出质量指标，分母取成本。尺寸效率以 Mp 为分母，得到 MOS 每 Mp、相关系数每 Mp 与分贝每 Mp。延迟效率以 ms 为分母，得到 MOS 每 ms、相关系数每 ms 与分贝每 ms。重量级口径分子采用 16 kHz 下的 PESQ、ESTOI 与 SI-SDR，轻量级口径分子采用 8 kHz 下的 PESQ、STOI 与 SI-SDR，其中本模型以 SDR 代替 SI-SDR。这种分母归一化让小延迟与小体积的杠杆在排序中显形。

为保证口径公平，原文把评测分为重量级与轻量级两组，不做跨组直接对比。重量级面向生成式大模型，该组中最强模型在英伟达 A100 上以约 20 TFLOPS 算力才能实时运行至第八退出层。轻量级面向助听器与无线耳机系统芯片，算力在 GFLOPS 量级。所有 SDR 均在 48 kHz 原始测试集上测量，PESQ 与可懂度指标则按两组惯例分别取不同采样率与版本。这种分组避免了因采样率与指标定义不同而产生的错位比较。

### 听觉加权与高通修正如何解释指标分叉

PESQ 的优势在于内含听觉建模，包括按等响轮廓对不同频率灵敏度加权的感知滤波。由于人耳灵敏度与语音能量分布在语音区间高度吻合，该指标天然聚焦语音频段。原文因此把优化目标定为 PESQ 与延迟，让其他指标自然浮动。这种选择意味着模型更在意人耳可闻频段的包络相关，而非全频带波形逐点相等。

与之相比，SI-SDR、SDR 与 STOI 或 ESTOI 对次声与超声能量及其包络调制更为敏感，也对载波相位漂移敏感。时域超低延迟模型具有近乎任意的相位，这是极低延迟运行的直接后果，因此原文用 BSSEval 3.0 的原始 SDR 代替 SI-SDR，并注明在该基准上 SDR 约比 SI-SDR 高估约 0.5 dB。这一替换使绝对分贝数与其他模型的 SI-SDR 不完全同口径，解读时需保留约 0.5 dB 的偏差余量。

原文还发现干净参考本身混入了人耳几乎听不到的次声噪声，其低频功率虽弱却不可忽略。作者在 100 Hz 处施加高通滤波，确认该操作不去除任何语音能量，仅去除参考中的意外次声。PESQ 因听觉滤波已考虑不可闻能量而几乎不变，但感知无关指标读数大幅变化。为此结果表中增设 [HPF] 行，表示以高通后更干净的参考计算的 STOI、ESTOI 与 SDR，用于对照呈现这种参考污染的影响。

这一处理解释了后文看似矛盾的排序：同一模型在原始参考下可懂度低于含噪输入，经高通修正后跃居首位。这并非模型输出突变，而是分母参考变化所致。对初学者而言，关键直觉是侵入式指标永远依赖参考的洁净程度，参考的微小低频污染会在不加权指标中被放大，而在听觉加权指标中被抑制。理解分叉才能避免把单一数字误读为绝对听感。

### 仅用约 2 hrs 私有数据训练的边界与代价

VELLSE 在自有 48 kHz 训练集上训练，规模约为 2 hrs 优质语音，优化目标为输出信号完整性与 PESQ。遵循近期惯例，作者未使用 VoiceBank-DEMAND 数据训练，仅将其作为测试基准。这种做法避免了对测试分布的直接拟合，但也意味着训练数据量与多样性远小于领域常见规模，模型的泛化上限在很大程度上仍待更大数据的检验。

训练在一台本地机器的 2 块 TitanX 上完成，作者在致谢中强调电费与资源约束。与重量级模型动辄需要大算力集群的训练条件相比，这种资源量级明显偏小。原文据此预期存在未挖掘潜力，并称初步放大实验符合常见规模规律，但未给出具体扩展曲线与天花板位置。资源受限既是本文效率分析的起点，也是性能结论必须附带的前提。

关于训练目标与参数边界，原文未披露优化器类型、学习率、批大小、训练轮数、损失权重组合与数据增强细节，也未说明是否存在冻结与分阶段微调。时域波形损失与 PESQ 损失如何加权、梯度如何流经各模块，均无法从文本复原。缺失关键超参时，复现者只能按常规做法重构，无法保证与原文完全一致。

### 双组基准主结果在两种采样率口径下的排序

评测统一采用 VoiceBank-DEMAND 基准的侵入式指标，包括 SI-SDR、PESQ 与 STOI 或 ESTOI。为兼容两组惯例，所有 SDR 均在 48 kHz 原始测试集上测量，重量级口径配 16 kHz 下的 PESQ 与宽带 ESTOI，轻量级口径配 8 kHz 下的 PESQ 与 STOI，本模型以 SDR 代替 SI-SDR。排序显著性采用单尾置换检验，在 95% 子采样率下重复 10,000 次并经 Bonferroni 校正，加粗表示列内首位，星号表示 \(p\) 小于 0.01。

#### 重量级口径下的绝对分数

下表为重量级口径主结果，覆盖含噪输入、5 种既有模型与 VELLSE 的两行，延迟与参数量并列有助于同时看到绝对性能与成本。PESQ 取 16 kHz，可懂度取 ESTOI，分贝数对本模型为 SDR，对其他模型为 SI-SDR。延迟列单位为毫秒，采样率列单位为千赫兹，参数量中 M 表示百万。阅读时请先看延迟列的数量级差异，再看质量列的相对位置，以免把微小分差误读为代际差距。

| Model | PESQ | ESTOI | SISDR | Lalgo | Fs | Params |
| --- | --- | --- | --- | --- | --- | --- |
| Noisy Input | 1.97 | 0.79 | 8.4 | - | - | - |
| Diffusion Buffer (2025) | 2.45 | 0.84 | 14.5 | 176 | 16 | 2.2M |
| DEMUCS (2020) | 2.60 | 0.85 | 15.1 | 41 | 16 | 33.5M |
| DeepFilterNet3 (2023) | 2.71 | 0.84 | 17.3 | 40 | 48 | 2.14M |
| Stream.FM (2025) | 2.72 | 0.85 | 13.4 | 32 | 16 | 52.5M |
| Real-time RE-USE (2026) (lookahead=0) | 2.76 | 0.86 | 18.6 | 40 | 48 | 2.9M |
| Real-time RE-USE (2026) (lookahead=1) | 2.82 | 0.86 | 18.8 | 60 | 48 | 2.9M |
| VELLSE v1.0alpha | 2.51* | 0.78 | 16.0* | 1.98 | 48 | 1.5M |
| VELLSE v1.0alpha [HPF] | 2.51* | 0.90* | 16.5* | 1.98 | 48 | 1.5M |

重量级绝对分数显示 VELLSE 的 PESQ 为 2.51，位于 Diffusion Buffer 与 DEMUCS 之间且具有统计显著性。未经高通修正的 ESTOI 为 0.78，低于含噪输入的 0.79，高通后升至 0.90 并显著居首。SDR 为 16.0/16.5 dB，分别对应原始与高通修正行，领先前三者但落后于 Real-Time RE-USE 与 DeepFilterNet3。延迟为 1.98 ms，约为 Diffusion Buffer 的九十分之一，参数量为 1.5M，不足 DEMUCS 的二十分之一。

#### 轻量级口径下的绝对分数

下表为轻量级口径主结果，PESQ 取 8 kHz，可懂度取 STOI，行数更多且参数跨度从 0.04M 到 8M，适合观察小模型区间的拥挤排序。分贝列多数为空，仅少数模型报告数值，本模型仍以 SDR 代替 SI-SDR。阅读时请注意参数列跨越两个数量级，延迟列则集中在 30 ms 到 80 ms，仅 VELLSE 显著更低，星号同样表示显著首位。

| Model | PESQ[8 khz] | STOI | SISDR | Lalgo | Fs | Params |
| --- | --- | --- | --- | --- | --- | --- |
| Noisy Input | 1.97 | 0.921 | 8.4 | - | - | - |
| RNNoise (2018) | 2.29 | - | - | 30 | 48 | 0.06M |
| PercepNet (2020) | 2.73 | - | - | 30 | 48 | 8M |
| FullSubNet (2021) | 2.89 | 0.94 | - | 80 | 16 | 5.64M |
| DeepFilterNet (2022) | 2.81 | 0.94 | 16.6 | 40 | 48 | 1.8M |
| GaGNet (2022) | 2.79 | 0.93 | - | 30 | 16 | 5.95M |
| Fast FullSubNet (2021) | 2.79 | 0.93 | - | 80 | 16 | 6.84M |
| GTCRN (2024) | 2.87 | 0.94 | - | 40 | 8 | 0.05M |
| LiSenNet (2024) | 2.95 | 0.94 | - | 48 | 16 | 0.04M |
| LiSenNetb (2024) w/pesq loss | 3.07 | 0.94 | - | 48 | 16 | 0.04M |
| UL-UNAS (2026) | 2.96 | 0.94 | 18.2 | 48 | 16 | 0.17M |
| UL-UNAS (2026) w/pesq loss | 3.09 | 0.94 | 18.5 | 48 | 16 | 0.17M |
| VELLSE v1.0alpha | 3.18* | 0.91 | 16.0 | 1.98 | 48 | 1.5M |
| VELLSE v1.0alpha [HPF] | 3.16* | 0.96* | 16.5 | 1.98 | 48 | 1.5M |

轻量级绝对分数显示 VELLSE 的 PESQ 为 3.18，显著居首，高通后为 3.16 仍居首。STOI 原始值为 0.91，表现不佳，高通后为 0.96 并显著居首，印证次声污染的放大作用。SDR 为 16.0/16.5 dB，分别对应原始与高通修正行。延迟仍为 1.98 ms，为全场最低，但参数量为 1.5M，在 0.04M 量级主导的区间内不占优。显著性来自仪器指标置换检验，无人工听测，SDR 代替带来约 0.5 dB 高估，原始可懂度低于含噪输入说明并非全维度胜出。

### 参数与延迟效率比如何重新排列名次

效率分析把绝对分数除以成本，得到尺寸效率与延迟效率两套比值。原文以表 3 与表 5 呈现参数效率，以表 4 与表 6 呈现延迟效率，分别对应重量级与轻量级口径。本解读仅列表呈现重量级延迟效率的完整数值，原文完整 Table 3（本精简表未列出）、原文完整 Table 5（本精简表未列出）与原文完整 Table 6（本精简表未列出）的具体比值未在此列表，但其趋势在下文以定性方式交代，避免基于未展示行列宣称极值。

#### 重量级延迟效率的量级优势

下表为重量级延迟效率，单位为 MOS 每毫秒、相关系数每毫秒与分贝每毫秒，分母仅计算法延迟，不含计算与缓冲开销。分子与绝对分数表一致，PESQ 取 16 kHz，可懂度取 ESTOI，分贝对本模型为 SDR。阅读时请先比较分母的数量级，再看比值放大的倍数，星号表示经置换检验显著居首。该表最能体现小延迟的杠杆效应。

| Model | PESQ [MOS/ms] | ESTOI [r/ms] | SISDR [dB/ms] |
| --- | --- | --- | --- |
| Diffusion Buffer (2025) | 0.014 | 0.005 | 0.082 |
| DEMUCS (2020) | 0.063 | 0.021 | 0.368 |
| DeepFilterNet3 (2023) | 0.068 | 0.021 | 0.432 |
| Stream.FM (2025) | 0.085 | 0.026 | 0.419 |
| Real-time RE-USE (2026) (lookahead=0) | 0.069 | 0.021 | 0.465 |
| Real-time RE-USE (2026) (lookahead=1) | 0.047 | 0.014 | 0.313 |
| VELLSE v1.0alpha | 1.268* | 0.394* | 8.081* |
| VELLSE v1.0alpha [HPF] | 1.268* | 0.454* | 8.333* |

表中 VELLSE 的 PESQ 延迟效率为 1.268，ESTOI 为 0.394，高通后为 0.454，分贝为 8.081，高通后为 8.333，均显著居首。对比之下，Diffusion Buffer 仅为 0.014、0.005 与 0.082，Real-Time RE-USE 在前视长度为 0 时为 0.069、0.021 与 0.465。极端差距达到一至两个数量级，说明 1.98 ms 分母的杠杆远大于分子的微小差距，这是延迟效率排名与绝对排名完全不同的数学原因。

#### 尺寸效率的反转与缺失的消融

尺寸效率方面，重量级口径下 VELLSE 因分母较小而由中游升至首位，DeepFilterNet3 因参数量适中排名明显前移。轻量级口径下 VELLSE 因 1.5M 相对较大而被惩罚至中游，而 0.04M 量级的极小模型凭借分母优势占据前列，原文完整 Table 5（本精简表未列出）呈现了这种反转。延迟效率方面，轻量级口径下 VELLSE 仍在三项比值上舒适居首，保持一至两个数量级优势，原文完整 Table 6（本精简表未列出）与本表趋势一致。

原文未提供传统意义上的消融，即未逐项关闭某一模块以量化贡献，也未报告方差棒与置信区间之外的失效分布。负结果主要体现为未经高通修正的可懂度偏低，以及轻量级尺寸效率的中游位置。缺少的消融使读者无法判断增益来自时域结构、前视压缩还是 PESQ 导向训练，效率比解释了排序变化，但未解释模型内部因果。

### 结论成立的前提代价与复现核对清单

本文最强结论是延迟效率在两组三项指标上均居首，其成立依赖 3 个前提。第一，分母仅计算法延迟，不含计算与缓冲开销，实际固件还需叠加约 2-3 ms，总延迟仍需控制在 6 ms 感知阈值以下。第二，分子中本模型以 SDR 代替 SI-SDR，存在约 0.5 dB 高估，且 PESQ 口径在两组间分别为 16 kHz 与 8 kHz，不可跨组比较。第三，显著性来自仪器指标的置换检验，无人工听测佐证，可懂度结论依赖 100 Hz 高通修正的合理性。

代价方面，VELLSE 以 1.5M 参数换来最低延迟，但在轻量级尺寸效率上处于中游，说明其体积并非最小。训练仅用约 2 hrs 私有数据与 2 块 TitanX GPU，成本虽低却限制了泛化证据，作者预期放大规模可继续提升，但未验证。模型尚未作为语音识别前端测试，延迟优势能否转化为词错率收益仍未知，计算延迟与功耗的效率扩展也仅列为未来工作。

复现核对需区分三件事。原文未给出代码、权重、数据与演示的公开下载地址，系统尚不能直接运行。训练数据为私有，超参与架构细节未披露，仅测试集 VoiceBank-DEMAND 与指标定义可复用。演示方面，架构已在笔记本 CPU 演示机上实时运行，每耳独立一路模型，配合主动降噪耳机提供增强透传体验，可按预约现场试听，Qualcomm S7 便携参考设计的移植仍待硬件到位。试听时建议对照含噪输入与既有设计，关注低延迟下的可闻差异而非仅看数字。

工程选型上，若目标为耳端实时且延迟预算严苛，该模型提供了有吸引力的起点，尤其适合对 PESQ 敏感的通话场景。若目标为极小内存或极低功耗，0.04M 量级的极小模型在尺寸效率上更优，需在延迟与体积之间权衡。后续工作可补齐人工听测、计算延迟与功耗测量，并公开代码与权重，方能让每参数与每毫秒的比值真正成为可复用的选型依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原生采样率为 48 kHz，算法延迟为 1.98 ms，总延迟目标低于 6 ms，参数量为 1.5M，重量级口径采用 16 kHz 下的 PESQ 与 ESTOI，轻量级口径采用 8 kHz 下的 PESQ 与 STOI，所有 SDR 均在 48 kHz 测试集上测量，帧长与步长等内部规格原文未披露
- **训练与评测数据**：训练采用自有 48 kHz 数据集，规模约为 2 hrs 优质语音，未使用 VoiceBank-DEMAND 数据训练，评测采用 VoiceBank-DEMAND 测试集原始 48 kHz 版本，语种分布与划分细节原文未披露
- **算力与训练耗时**：训练在一台本地机器的 2 块 TitanX GPU 上完成，推理演示在笔记本 CPU 上实时运行，每耳独立运行一路模型，目标平台为 Qualcomm S5 与 S7 无线耳机系统芯片，算力上限约为 64 GOP/s
- **核心超参数与配置**：优化目标为输出信号完整性与 PESQ 并兼顾延迟，优化器类型与学习率与批大小与训练轮数与损失权重等关键超参原文未披露，网络层数与维度与码本等结构超参原文未披露，冻结与分阶段策略原文未披露
- **推理速度与部署开销**：算法延迟为 1.98 ms，固件实现中另有约 2-3 ms 计算与缓冲开销，总延迟仍低于 6 ms 感知阈值，参数量为 1.5M，以半精度存储约需 3 MB 内存，笔记本 CPU 演示机可实时运行，延迟与显存与吞吐的完整测量原文未披露
- **开源产物与协议状态**：原文未给出代码、权重、数据与演示的公开下载地址，系统尚不能直接运行，测试集 VoiceBank-DEMAND 为公开基准但训练集为私有
- **附录与补充材料要点**：原文未披露附录内容，无补充证明与补充消融与许可说明可转述，未来工作仅在正文提及带宽效率与训练数据效率与计算延迟与功耗的扩展

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.40966v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：显式定义质量除以成本的尺寸与延迟效率比并划分重量级与轻量级评测口径，附带Bonferroni校正的置换检验流程。

- 核心优势：在公开VoiceBank-DEMAND上对比十余个代表性基线，轻量级8kHz PESQ以3.18居同表首位且标注排名显著性。

- 核心优势：以1.5M参数与1.98ms算法延迟原生处理48kHz全带宽，直指耳端SoC内存算力与感知延迟约束根因。

- 主要短板：仅凭PESQ等客观代理指标优化与排名而无任何真人盲测主观听测支撑，缺乏听测协议置信区间与方差。

- 主要短板：宣称实时超低延迟但延迟仅为算法口径而不含计算与缓冲实测，无RTF功耗与硬件规格端到端实测。

- 主要短板：以SDR代换SI-SDR自认虚高约0.5dB且仅自家做100Hz高通致不可比，Diffusion尺寸效率反算低约10倍存在算术出入。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
