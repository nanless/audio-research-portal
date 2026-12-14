---
title: "NIQIA: A General Non-Intrusive Framework for Speech Quality and Intelligibility Assessment"
date: 2026-12-14
draft: false
tags: [语音质量评估, 语音可懂度评估, 注意力机制, Transformer]
categories: [论文速递]
description: "问题是非侵入式评估缺少干净参考仍要准确打分，方法是同一套声学与听力图条件结构为每个指标单独训练，证据是所展示的对照表上多项可懂度与质量指标在可见说话人与噪声条件下保持竞争力而部分质量项存在代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17884"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不用干净语音也能打分：NIQIA 如何一套结构预测多种语音质量与可懂度"
paper_digest_original_title: "NIQIA: A General Non-Intrusive Framework for Speech Quality and Intelligibility Assessment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17884v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17884v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17884v1.pdf"
paper_digest_version_manifest_sha256: "3cda0b6188bf297aac18ac977ed18bcd0d03edfff6fa401cf0effa7f947357b9"
paper_digest_primary_task: "语音质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.intelligibility","label":"语音可懂度评估"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.transformer","label":"Transformer"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是非侵入式评估缺少干净参考仍要准确打分，方法是同一套声学与听力图条件结构为每个指标单独训练，证据是所展示的对照表上多项可懂度与质量指标在可见说话人与噪声条件下保持竞争力而部分质量项存在代价。"
paper_digest_reader_sections: [{"heading":"没有干净参考时如何给语音质量与可懂度打分","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"NIQIA 五环结构与一条完整语音流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"听觉前端、听力图注入与最大值选择卷积的作用分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"单指标单独训练、注意力池化与均方误差的梯度去向","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"可见与未见条件下的对照、收益与未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证部署条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan"],"name":"Wenyu Luo"},{"affiliations":["Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan"],"name":"Nan Ding"},{"affiliations":["Center for Innovative and Joint Research, Wakayama University, Wakayama, Japan"],"name":"Toshio Irino"},{"affiliations":["Prefectural University of Hiroshima, Hiroshima, Japan"],"name":"Xunquan Chen"},{"affiliations":["Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan"],"name":"Yuki Kameyama"},{"affiliations":["Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan"],"name":"Jinhui Chen"}]
paper_digest_abstract_sha256: "d8b72bda12051fcd1abe274834691465ef10e8f709851f942844aba214f1b5a3"
paper_digest_sidecars: {"citation.bib":{"sha256":"41e3a40c747a06f6c0bb88a4d79e958456a81e2163b5ae538dd75cc898d91b0c","url":"/audio-research-portal/client/papers/2026-12-14/2612-17884/citation.bib"},"citation.json":{"sha256":"b88c8de43990545765fe984f788ef37a82de8844c60f2b3c5dca73cc9a2a07cb","url":"/audio-research-portal/client/papers/2026-12-14/2612-17884/citation.json"},"citation.ris":{"sha256":"98b579178d65bced21d749a301495e78ab2c2bcb1f7699cf4ff845444c1130fb","url":"/audio-research-portal/client/papers/2026-12-14/2612-17884/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"165717c407702b6e3a88d5fed6e52beecf9d7203bf69a4c4b08284b54aa809c3","url":"/audio-research-portal/client/papers/2026-12-14/2612-17884/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7d137f373a5d6a00d8b8f5282e19909123c7c92304026d8fdeeb44882fd73bdb"
paper_digest_api_reader_plan_sha256: "ac86979d4a1e0ef9c74281829632358c74ab6cd1950b00b644f04388f558b848"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1677e4fd7713a7b5c83513a23783d9096ac50a6339ce9cf920e6278257d957bf"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b5173b265d981b482526bc90ce2ec8462633dd53b3c01666227fb7deb4c7c91b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7e5b46bbf15eaabfc9f8f01c996078a706dee05c6c5b48f9a44d06d43b83514e"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f10d76676ee2a505dea5e82a523c8d2d6047380d77701b0ce028568adc86abaa"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 不用干净语音也能打分：NIQIA 如何一套结构预测多种语音质量与可懂度

> 英文题目：*[NIQIA: A General Non-Intrusive Framework for Speech Quality and Intelligibility Assessment](https://arxiv.org/abs/2612.17884v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[语音可懂度评估](/audio-research-portal/papers/?concept=task.intelligibility)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Wenyu Luo：Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan
- Nan Ding：Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan
- Toshio Irino：Center for Innovative and Joint Research, Wakayama University, Wakayama, Japan
- Xunquan Chen：Prefectural University of Hiroshima, Hiroshima, Japan
- Yuki Kameyama：Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan
- Jinhui Chen：Graduate School of Systems Engineering, Wakayama University, Wakayama, Japan

## 📌 核心摘要

**问题与瓶颈：** 语音质量指退化语音整体感知优劣，语音可懂度指语言内容可被正确理解的程度。侵入式客观指标如 PESQ（语音质量感知评估，越高越好 ↑）、STOI（短时客观可懂度，越高越好 ↑）需干净参考语音与退化语音比对，在真实场景难以获得干净参考。已有深度非侵入式方法多为单一指标或有限指标集设计，架构与目标绑定，跨评估目标灵活性不足。注意力建模另受位置编码限制，固定线性、对数、幂或余弦偏置难以适配不同指标所需的时间关系。

**核心思路与方法架构：** 与多指标基线相比，NIQIA 的增量是保留通用声学与听力条件输入，在相同架构与训练流程下更换训练目标标签即适配不同指标，并以可学习相对位置偏置 DFRPE（基于导数特征的相对位置编码）替代固定形式。沿 16 kHz 输入波形看，短时傅里叶变换（Short-Time Fourier Transform，STFT）分支与 SincNet 可学习滤波器组分支各输出 257 维并在时间对齐后拼接为 514 维，6 维听力图向量经两层多层感知机（Multilayer Perceptron，MLP）映射为 257 维并广播相加形成听力感知特征，再经含 Maxout 激活的卷积块压缩频率维，送入 Transformer 编码器建模长程依赖，可懂度预测用 3 块而质量预测用 1 块，最后由注意力池化加权聚合帧表示并经全连接回归输出单一指标分。

**关键实验与核心代价：** 在 VoiceBank-DEMAND 官方未见集上，ESTOI（扩展短时客观可懂度，越高越好 ↑）预测的 RMSE（均方根误差，越低越好 ↓）为 NIQIA 0.0537，低于 MOSA-Net+ 0.0753，LCC（线性相关系数，越高越好 ↑）为 NIQIA 0.9336，高于 MOSA-Net+ 0.9208。在同一未见集 PESQ-NB 上 RMSE 为 NIQIA 0.2271，高于 MOSA-Net 0.1909，显示并非全胜。在同一未见集 HASQI（助听器语音质量指数，越高越好 ↑）上 RMSE 为 NIQIA 0.0263，低于 HASA-Net 0.0574。主导消融显示去掉 Transformer 编码器在多数指标上退化。摘录内未见 RTF（实时因子，越低越好 ↓）或时延等部署代价报告，也未见人工 MOS（平均意见分，越高越好 ↑）听测。

**适用边界与深读导览：** 结论成立于 VoiceBank-DEMAND 加噪英语与 CPC2 听力图条件，听力损失相关指标依赖听力图输入与标签计算，跨语种、真实混响与助听器链路未经验证。表 II 中 HASPI 见集与表 I 同行存在 LCC 与 SRCC 对调，原文如此报告，存在字面出入，原文未解释。深读可围绕同一架构换标签是否真正隔离指标特性，以及 DFRPE 学到的头与层相关偏置形状为何随 ESTOI 与 VISQOL-Audio 而变化展开核查。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 没有干净参考时如何给语音质量与可懂度打分

语音质量描述整体听感中的自然度与清晰度及可闻失真，语音可懂度衡量语言内容被正确理解的程度。两类感知指标常用于评价语音增强在噪声与混响及失真下的效果，也用于助听器与人工耳蜗效果分析，以及语音识别与语音转换对语言信息的保留情况。主观听测贴近人耳感知，依托较多受试者与严格环境，时间与人力投入较大，大规模或实时系统更倾向客观指标。

客观评价沿两条路线展开。侵入式路线同时输入干净参考语音与退化或处理后语音，经过基于参考的比较计算分数，代表性质量指标包括 PESQ 与 POLQA 与 ViSQOL 及 HASQI，可懂度指标包括 STOI 与 ESTOI 及 HASPI。非侵入式路线仅输入退化或处理后语音，直接预测分数。真实环境中干净语音获取条件苛刻，侵入式适用场景集中在具备参考信号的对照评测，非侵入式面向更广泛的实际部署。

已有深度非侵入式方法学习从退化语音到分数的映射，例如 Quality-Net 预测 PESQ，MOSNet 预测 MOS，STOI-Net 预测 STOI，AMSA 与 MOSA-Net 系列及 HASA-Net 探索多任务统一。原文指出，许多方法面向特定指标或有限指标集设计，结构与训练目标结合紧密，切换评估标准时期望同一框架复用。通用框架的目标是同一结构适配不同指标，仅更换训练标签。

下图把两条路线并置，有助于建立全文判断基准。上方侵入式有两个输入箭头汇入比较模块，下方非侵入式只有一个输入箭头进入预测模型。读者可先确认输入数量差异，再进入方法部分追踪 NIQIA 如何以一路退化语音加听力图向量完成预测，理解训练与推理输入条件的衔接。

![原论文 Figure 1：Comparison between intrusive and non-intrusive objective speech assessment methods.](/audio-research-portal/images/papers/2612.17884/figure-1-bf379a29e8f477b3.png)

*论文图 1：侵入式需干净参考与退化语音共同比对，非侵入式仅用退化语音直接预测分数（原论文 Figure 1）。*

上图上方为侵入式评估，干净参考语音与退化或处理后语音共同进入基于参考的比较模块，再输出评估分数。下方为非侵入式评估，仅退化或处理后语音进入非侵入式评估模型，再输出评估分数。输入数量是区分关键，输出都是目标指标分数。NIQIA 属于下方路线，训练标签由侵入式指标离线算出，推理阶段输入为退化语音与听力图向量。

### NIQIA 五环结构与一条完整语音流水线

NIQIA 以原始波形为输入，同时利用频谱与听觉两类信息。第一环是听觉前端，常规短时傅里叶变换特征与基于 SincNet 的可学习滤波器组特征并行提取，各自每帧 257 维，经时间对齐后沿特征维拼接为 \(F \in B \times T \times 514\)，其中 \(B\) 为批量大小，\(T\) 为特征序列时间长度，514 为两路 257 维之和。第二环是听力图条件，6 维听力图向量经两层多层感知机映射为 \(c \in B \times 257\)，再沿时间广播为 \(\tilde c \in B \times T \times 257\)，分别与两路特征逐元素相加，形成听力感知特征。

第三环是带最大值选择激活的卷积编码器，逐层提取局部时频模式并压缩频率维，形成紧凑高级表示。第四环是变换器编码器，用于长程上下文与全局时间信息，可懂度预测用 \(N = 3\) 个块，质量预测用 \(N = 1\) 个块。第五环是注意力池化与回归，先为每帧计算权重 \(\alpha_t\)，再加权求和得到话语级表示 \(u\)，最后经回归多层感知机输出预测分数 \(\hat y\)，完成从帧序列到话语分数的汇聚。

为具体化张量流动，取 1 秒 16 kHz 语音为例，输入为 16,000 个采样点。设特征序列长度为 \(T\) 帧，则两路特征各为 \(B \times T \times 257\)，拼接后为 \(B \times T \times 514\)。听力图输入为 \(B \times 6\)，映射广播后为 \(B \times T \times 257\)，与两路分支分别相加后保持 \(T\) 与特征维数对应。卷积环保持时间维并压缩频率维，变换器环输出仍为 \(B \times T \times C\)，其中 \(C\) 为变换器通道数。注意力池化把 \(T\) 帧压缩为 1 个话语向量，再回归为 1 个标量分数，原文聚焦维度对应关系呈现这一流程。

听力图条件是理解数据构造的关键。原文使用第二届清晰度预测挑战的 15 张听力受损者听力图，覆盖轻度与中度及中重度三类，再加 1 张正常听力听力图在 6 个频率上均为 0 dB HL，共 16 种条件。下图展示横轴频率为 250 Hz、500 Hz、1,000 Hz、2,000 Hz、4,000 Hz、6,000 Hz，纵轴为听力损失级，单位为 dB HL，数值越大表示该频率听力损失越重。多数曲线随频率升高而下移，呈现高频损失更重的趋势，顶部水平线为正常听力零线，构成后续标签扩展的基础。

![原论文 Figure 4：Audiograms used in this study. Fifteen audiograms selected from CPC2 \[7\] cover three hearing loss…](/audio-research-portal/images/papers/2612.17884/figure-4-2114d26c2f508c2c.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 4）

*论文图 4：16 种听力图条件随频率变化的听力损失分布，含正常听力零线（原论文 Figure 4）。*

上图共 16 条折线，顶部一条在 0 dB HL 处水平延伸，对应正常听力条件。其余 15 条在不同频率取不同损失值，高频段最低达到约 80 dB HL 至 90 dB HL。HASPI 与 HASQI 的标签计算纳入听力图参与，模型输入也同步纳入听力图向量。对于 STOI 与 ESTOI 及 PESQ 与 VISQOL 这类侧重信号本身的指标，标签计算以信号比较为主，模型侧保持统一输入结构，填入正常听力零向量作为辅助输入，保证各指标流程对齐。

### 听觉前端、听力图注入与最大值选择卷积的作用分工

短时傅里叶变换分支提供常规谱特征，可学习滤波器组分支直接处理原始波形。SincNet 中每个滤波器的下截止频率 \(f_1\) 与上截止频率 \(f_2\) 为可学习参数，时域响应写成两个辛克函数之差，有利于提取窄带听觉相关信息并稳定训练。两路在时间对齐后拼接，得到 514 维统一序列表示。这种拼接属于特征融合路径，融合后信息同时进入后续卷积与变换器，与从候选中挑选一路的检索路径形成对照。

听力图注入解决听损相关指标的条件建模问题。6 维向量先经多层感知机升至 257 维，再广播至每一帧并逐元素相加。相加对象是融合前的两路分支，得到听觉感知后的特征表示。教学例子标出维度对应关系：若批量 \(B = 2\) 且 \(T = 100\)，则声学表示为 \(2 \times 100 \times 514\)，条件表示广播后为 \(2 \times 100 \times 257\)，原文对两路各 257 维分别相加的写法意味着每路各加一次，514 维整体一次相加的理解与原文写法对应不同实现。变量类型上，\(B\) 与 \(T\) 为整数计数，257 与 514 为特征维数，dB HL 为听力损失单位。

卷积环采用最大值选择激活，同一输入对应多个线性变换并取最大响应，激活形状随数据调整。原文对比了 ReLU 与 SiLU 及 GELU 与 PReLU 及 Leaky ReLU，文字结论是最大值选择在 STOI 与 ESTOI 的可见与未见测试上取得最低均方根误差与最高线性相关及排序相关，在 PESQ 窄带与 HASQI 及 VISQOL-Audio 上也保持稳定。PReLU 在个别未见条件下取值接近，差距较小。这一对比隔离的是卷积特征提取能力，位置编码与池化变量保持一致，便于归因。

注意力机制侧重内容交互，顺序信息由位置编码补充。下图给出三类作用点：左侧绝对位置编码把位置向量 \(p_1\) 至 \(p_T\) 与输入 \(x_1\) 至 \(x_T\) 相加后再做输入投影，中间相对偏置把偏置矩阵 \(B\) 加到注意力对数几率 \(S\) 上，右侧旋转位置编码对查询 \(Q\) 与键 \(K\) 按位置做旋转。NIQIA 采用的 DFRPE 属于中间一类，直接修正注意力对数几率，为时序建模提供可学习偏置。

![原论文 Figure 2：Conceptual comparison of absolute positional encoding, relative positional bias, and rotary…](/audio-research-portal/images/papers/2612.17884/figure-2-c490580599fc7b42.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：三类位置编码作用点对比：输入相加、注意力对数几率偏置与查询键值旋转（原论文 Figure 2）。*

上图左侧方框标注注意力，输入下方可见加号，含义是位置与内容相加。中间方框标注修正后注意力，\(S+B\) 出现在查询与键相乘之后，含义是相对距离偏置改变注意力权重。右侧方框标注基于旋转的注意力，\(R(i)q_i\) 与 \(R(j)k_j\) 表明查询与键各自先旋转再相乘。DFRPE 与 T5 偏置及 ALiBi 及 KERPLE 及 Sandwich 同属中间路线，区别在于偏置函数形态，DFRPE 用压缩距离与导数特征加小型多层感知机从数据学习偏置，适配不同指标的时序特点。

### 单指标单独训练、注意力池化与均方误差的梯度去向

#### 独立训练与标签构成

训练目标采用单指标独立训练模式。原文明确指出，对每个目标指标独立训练一个模型，网络结构与训练流程保持一致，仅更换标签。目标包括 STOI 与 ESTOI 及 HASPI 三个可懂度相关指标，以及 PESQ 与 VISQOL 及 HASQI 三个质量相关指标，其中 PESQ 又分窄带与宽带，VISQOL 又分语音与音频两种模式。标签由对应基于参考的客观指标离线算出，干净语音作参考，退化语音作被评语音，听损相关标签还纳入听力图参与计算。

标签计算条件与模型输入条件分工不同。计算听损相关标签时，每个干净与退化语音对结合全部 16 种听力图条件，其中 15 种来自第二届清晰度预测挑战的听障听力图，覆盖轻度与中度及中重度三类，另外 1 种为各频率均为 0 dB HL 的正常听力听力图。对于 STOI 与 ESTOI 及 PESQ 与 VISQOL，标签计算以信号比较为主，模型侧为保持统一输入结构，仍接收正常听力对应的零向量作为辅助输入，保证各指标流程对齐。

数据划分决定标签规模与泛化含义。原始训练部分按 8 比 1 比 1 划分为训练与验证及可见测试，对应 9252 条训练语音与 1150 条验证语音及 1170 条可见测试语音，官方测试集作为未见测试集以检验说话人与噪声未见条件下的泛化。对于 HASPI 与 HASQI，每个语音对再结合 16 种听力图条件，训练样本增至 148032 条，验证为 18400 条，可见测试为 18720 条，未见测试为 13184 条，样本量随条件数成比例扩展。

前端分工同样服务于统一训练目标。短时傅里叶变换分支与基于可学习正弦滤波的滤波器组分支各输出 257 维特征，时间对齐后沿特征维拼接为 514 维统一表示，属于特征融合路径。6 维听力图向量经两层多层感知机映射为 257 维条件向量，沿时间广播后以逐元素相加方式注入两路声学分支，形成听力感知特征。随后卷积网络负责局部时频模式，变换器负责长程上下文，其中可懂度预测用 3 个块，质量预测用 1 个块。

#### 注意力汇聚与误差回传

注意力池化替代全局平均池化，动机是各帧贡献不等。含语音信息丰富或失真严重的帧对感知影响更大，静音或信息少帧贡献小，直接平均会稀释重要信息。实现上，对变换器输出 \(H = [h_1,\dots,h_T]\) 先用注意力多层感知机算每帧分数 \(s_t\)，再经归一化得权重 \(\alpha_t = \exp(s_t) / \sum_i \exp(s_i)\)，话语表示为 \(u = \sum_t \alpha_t h_t\)，最后经回归多层感知机输出 \(\hat y\)。权重满足非负且和为 1，重要帧获得更大权重。教学例子：若某话语 \(T = 3\) 且归一化前分数为 1.0、2.0、0.0，则分母约为 2.718 加 7.389 加 1.0，权重分别约为 0.245、0.665、0.090，加权后第二帧主导话语表示。

损失为均方误差，对 \(M\) 个训练样本求 \((y_i-\hat y_i)^2\) 的平均，\(y_i\) 为真实指标分数，\(\hat y_i\) 为预测分数。该目标与评估阶段的均方根误差方向一致，训练时最小化平方误差，评估时同时报告线性相关与等级相关以考察一致性。梯度从回归头经话语向量反向流向每帧表示，再按权重分配流向变换器与卷积及前端。注意力分数网络同时接受梯度，从而学会给信息帧更高权重，帧级监督留空，话语级误差作为监督来源。

全局平均池化把所有帧等权平均，帧级监督常把话语级分数直接赋给每一帧，隐含等重要假设。注意力池化以话语级误差为监督，通过学习到的权重突出信息帧并抑制静音帧。训练时误差经回归网络到达话语向量，再按权重分散到各帧表示，注意力分支同时更新，从而逐步形成对失真严重或语音丰富帧的偏好，汇聚方式与监督粒度的对应关系清晰。

训练时间方向是从波形到分数的前向，再从误差到参数的反向，推理与部署执行前向一次通过：输入退化语音与听力图向量，输出一个分数。原文明确给出 \(N\) 取值与优化配置，流式分块与前瞻窗口等部署细节聚焦主路径呈现。训练时标签生成使用干净参考，推理时输入为退化语音，两阶段输入条件各有分工。

训练配置保持一致以支撑公平比较。优化器采用 AdamW，学习率为 1 × 10-4，训练目标均为均方误差，各指标网络结构一致。评估采用均方根误差与线性相关系数及斯皮尔曼等级相关系数，其中均方根误差越低表示平均预测误差越小，两个相关系数越高表示预测分数与真实客观分数的一致性越强。每个指标的模型在可见测试集与未见测试集上分别报告三项指标，方向含义始终保留。

### 可见与未见条件下的对照、收益与未胜出项

评测协议先讲清公平性前提。训练用 28 位说话人与 10 种噪声在 0 dB、5 dB、10 dB、15 dB 下混合，测试分可见测试与未见测试。可见测试来自原训练划分的保留部分，含 1170 条。未见测试用官方测试集，含 2 位未见说话人与 5 种未见噪声在 2.5 dB、7.5 dB、12.5 dB、17.5 dB 下混合。听损指标再乘 16 种听力图条件，未见部分为 13184 条。指标方向为均方根误差 RMSE↓ 越低越好，线性相关系数 LCC↑ 与斯皮尔曼排序相关系数 SRCC↑ 越高越好。同一划分下逐项比较，换指标或换基线另起判断。

#### 可懂度指标的对照与泛化差异

下表为可懂度与窄宽带质量的精简对照，保留原表全部 7 列与 RMSE↓、LCC↑、SRCC↑ 方向标记及可见与未见划分。表前说明已交代划分与方向，此处直接读数。每个数值紧跟对应模型名，同一指标组内比较最优归属。

| Metric Model | RMSE↓ | Seen LCC↑ | SRCC↑ | RMSE↓ | Unseen LCC↑ | SRCC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| NIQIA | 0.0416 | 0.9260 | 0.9296 | 0.0390 | 0.8427 | 0.8010 |
| STOI-Net | 0.0444 | 0.9120 | 0.9153 | 0.2149 | 0.5275 | 0.5331 |
| STOI |  |  |  |  |  |  |
| MOSA-Net | 0.0454 | 0.9096 | 0.9012 | 0.0729 | 0.7631 | 0.7164 |
| MOSA-Net+ | 0.0637 | 0.8961 | 0.8942 | 0.0777 | 0.7941 | 0.7467 |
| NIQIA | 0.0494 | 0.9652 | 0.9674 | 0.0537 | 0.9336 | 0.9161 |
| STOI-Net | 0.0539 | 0.9604 | 0.9613 | 0.1046 | 0.7888 | 0.7629 |
| ESTOI |  |  |  |  |  |  |
| MOSA-Net | 0.0497 | 0.9643 | 0.9670 | 0.1381 | 0.7833 | 0.7814 |
| MOSA-Net+ | 0.0643 | 0.9490 | 0.9558 | 0.0753 | 0.9208 | 0.8986 |
| NIQIA | 0.1742 | 0.9740 | 0.9629 | 0.2271 | 0.9518 | 0.9549 |
| MOSA-Net | 0.1736 | 0.9737 | 0.9636 | 0.1909 | 0.9641 | 0.9666 |
| PESQ-NB |  |  |  |  |  |  |
| MOSA-Net+ | 0.3168 | 0.9426 | 0.9443 | 0.4528 | 0.9144 | 0.9149 |
| Quality-Net | 0.2821 | 0.9334 | 0.9296 | 0.3407 | 0.8788 | 0.8767 |
| NIQIA | 0.1964 | 0.9145 | 0.8979 | 0.3425 | 0.8915 | 0.9046 |
| MOSA-Net | 0.2102 | 0.8966 | 0.8869 | 0.3395 | 0.9023 | 0.8990 |
| PESQ-WB |  |  |  |  |  |  |
| MOSA-Net+ | 0.2289 | 0.8807 | 0.8654 | 0.4305 | 0.8454 | 0.8518 |
| Quality-Net | 0.2620 | 0.8428 | 0.8477 | 0.6196 | 0.7509 | 0.8039 |

上表覆盖 STOI 与 ESTOI 及 PESQ 窄带与 PESQ 宽带四个指标组，每组含 NIQIA 与 STOI-Net 或 MOSA-Net 系列或 Quality-Net 的对照。STOI 可见条件下 NIQIA 的 RMSE↓ 为 0.0416，LCC↑ 为 0.9260，SRCC↑ 为 0.9296，未见条件下 RMSE↓ 为 0.0390，LCC↑ 为 0.8427，SRCC↑ 为 0.8010，三个未见数值的量纲与方向与可见一致。同一 STOI 未见组中，STOI-Net 的 RMSE↓ 为 0.2149，LCC↑ 为 0.5275，SRCC↑ 为 0.5331，与 NIQIA 差距明显。ESTOI 未见组中 NIQIA 的 RMSE↓ 为 0.0537，LCC↑ 为 0.9336，SRCC↑ 为 0.9161，而 MOSA-Net 的 RMSE↓ 为 0.1381，LCC↑ 为 0.7833，SRCC↑ 为 0.7814，差距同样指向未见泛化收益。PESQ 窄带未见组最高属于 MOSA-Net，其 RMSE↓ 为 0.1909，LCC↑ 为 0.9641，SRCC↑ 为 0.9666，NIQIA 对应为 0.2271 与 0.9518 及 0.9549。PESQ 宽带可见组 NIQIA 领先，未见组 NIQIA 的 SRCC↑ 为 0.9046，高于 MOSA-Net 的 0.8990，RMSE↓ 的 0.3425 与 MOSA-Net 的 0.3395 接近，属于按指标拆分的胜负。

#### 听损相关与 VISQOL 指标的对照与代价

下表为听损相关与 VISQOL 的精简对照，同样保留原表 7 列与方向标记。HASQI 与 HASPI 纳入听力图条件，VISQOL 分语音与音频两种模式。表前已说明条件，此处聚焦跨行趋势与未胜出项的分布。

| Metric Model | RMSE↓ | Seen LCC↑ | SRCC↑ | RMSE↓ | Unseen LCC↑ | SRCC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| NIQIA | 0.0231 | 0.9941 | 0.9923 | 0.0263 | 0.9940 | 0.9900 |
| HASQI |  |  |  |  |  |  |
| HASA-Net | 0.0560 | 0.9692 | 0.9624 | 0.0574 | 0.9768 | 0.9666 |
| NIQIA | 0.0900 | 0.9616 | 0.9472 | 0.1243 | 0.9211 | 0.8276 |
| HASPI |  |  |  |  |  |  |
| HASA-Net | 0.1449 | 0.8969 | 0.8470 | 0.1313 | 0.9108 | 0.7912 |
| NIQIA | 0.2532 | 0.9546 | 0.7715 | 0.6668 | 0.7216 | 0.7632 |
| VISQOL-S |  |  |  |  |  |  |
| Quality-Net | 0.3789 | 0.8956 | 0.7374 | 0.6744 | 0.7053 | 0.7368 |
| NIQIA | 0.2419 | 0.9573 | 0.9469 | 0.4196 | 0.9021 | 0.9019 |
| VISQOL-A |  |  |  |  |  |  |
| Quality-Net | 0.3576 | 0.9045 | 0.8960 | 0.4407 | 0.8419 | 0.8435 |

上表显示 HASQI 可见组 NIQIA 的 RMSE↓ 为 0.0231，LCC↑ 为 0.9941，SRCC↑ 为 0.9923，未见组 RMSE↓ 为 0.0263，LCC↑ 为 0.9940，SRCC↑ 为 0.9900，而 HASA-Net 可见 RMSE↓ 为 0.0560，未见 RMSE↓ 为 0.0574，NIQIA 在两划分全面领先。HASPI 可见组 NIQIA 的 RMSE↓ 为 0.0900，LCC↑ 为 0.9616，SRCC↑ 为 0.9472，未见组 RMSE↓ 为 0.1243，LCC↑ 为 0.9211，SRCC↑ 为 0.8276，而 HASA-Net 可见 RMSE↓ 为 0.1449，未见 RMSE↓ 为 0.1313，NIQIA 依然领先。VISQOL 语音未见组 NIQIA 的 RMSE↓ 为 0.6668，LCC↑ 为 0.7216，SRCC↑ 为 0.7632，相对可见组的 0.2532 与 0.9546 及 0.7715 有所回落，提示未见泛化代价集中在该模式。VISQOL 音频未见组 NIQIA 的 RMSE↓ 为 0.4196，LCC↑ 为 0.9021，SRCC↑ 为 0.9019，优于 Quality-Net 的 0.4407 与 0.8419 及 0.8435。VISQOL 语音未见的 LCC↑ 为 0.7216，排序相关高于线性相关，表明单调趋势保持好于线性拟合。

#### 位置编码与消融的定性边界

原文另有消融与位置编码对比，本轮完整展示的表行覆盖与现有模型的对照，消融数值以文字趋势呈现。文字证据表明，移除变换器编码器后多数指标回落，尤其 STOI 与 ESTOI 及 PESQ 窄宽带与 HASQI 及 VISQOL 语音与音频，移除注意力池化后多数指标同样回落，HASPI 未见与 VISQOL 语音可见呈现个别差异。位置编码效应与指标相关，DFRPE 在 ESTOI 与 HASQI 及 VISQOL 音频上表现突出，在 STOI 与 PESQ 及 HASPI 上各方法互有领先。方差与置信区间及听测规模在所给材料中呈现有限，人工 MOS 听测的对照构成后续验证环节，神经代理分数与主观听感的一致性聚焦客观分数拟合层面。

### 假设边界、未验证部署条件与复现前提

#### 标签来源与感知外推边界

假设边界首先是标签来源。所有训练标签由侵入式客观指标算出，模型学习对 STOI 与 ESTOI 及 HASPI 与 PESQ 与 VISQOL 及 HASQI 的拟合，拟合对象为客观分数。侵入式评估同时使用干净参考语音与退化语音计算分数，非侵入式评估仅从退化语音直接预测分数，训练阶段使用干净参考生成标签，推理阶段输入为退化语音。人工听测对照构成进一步验证环节，LCC↑ 与 SRCC↑ 高说明客观分数拟合程度好。

主观听测贴近人耳感知，可懂度常以听者正确识别词数占呈现总词数的比例度量，质量常用 1 到 5 分的平均意见分反映自然度与清晰度及整体听感。主观试验依托较多受试者与精心设计的流程及受控环境，时间与人力投入较大，大规模或实时场景更倾向客观指标替代。本文的高相关说明对客观分数的拟合程度，听测场景下的感受一致性有待专门对照验证。

#### 适用条件与复现约束

适用条件聚焦说话人与噪声之外的失真类型、混响与编解码及助听器处理链，以及流式分块与前瞻延迟及 RTF。原文给出 \(N\) 取值区分可懂度与质量，卷积通道压缩与时延及显存占用的细节聚焦主路径呈现。VISQOL 语音未见条件的回落提示，高频细节或特定失真在未见噪声下泛化压力更大，实际部署前适合在目标场景复测。

工程选型上，NIQIA 依托短时傅里叶变换与可学习滤波器组及听力图条件，未引入自监督语音表示，算力受限场景下流程简洁，大规模预训练增益构成后续探索方向。每个指标单独训练对应多个模型文件，切换指标对应切换模型权重，一次前向多头输出的理解对应不同实现。复现前提是数据划分与听力图配置严格对齐，HASPI 与 HASQI 的样本数随条件数成比例变化。

复现规格见顶层复现卡。代码与权重及数据公开情况以所给材料为准，顶层卡汇总可核实项。复现流程先按 16 kHz 与可见及未见划分重建标签，再为每个指标单独训练并分别报告 RMSE↓ 与 LCC↑ 及 SRCC↑，相等比较时保留 ↓ 与 ↑ 的方向含义，显著性判断以原文统计为准。训练集覆盖 28 位说话人与 10 种噪声在 0 dB 与 5 dB 及 10 dB 与 15 dB 下的混合，未见测试集使用 2 位未见说话人与 5 种未见噪声在 2.5 dB 与 7.5 dB 及 12.5 dB 与 17.5 dB 下的混合。

网络规模的选择也构成边界。变换器块数记为 \(N\)，可懂度预测用 3 个块，质量预测用 1 个块，原文呈现该取值的实验配置，搜索过程细节聚焦主结果呈现。卷积部分采用最大值输出激活以适应非线性声学特征，复现时按已给的前端维度与块数对齐，延迟数值以原文披露为准。实验所用工作站配备 16 GB 显存的 NVIDIA GeForce RTX 5080 GPU 与 AMD Ryzen 7 9700X CPU，换硬件时训练时长与吞吐会有变化，分数趋势适合重测确认。

泛化声明的适用范围集中在说话人与噪声未见条件。训练噪声与测试噪声类型不同，信噪比区间也错开，未见集的变化来自多因素综合。对于听损相关指标，听力图条件在训练与测试中保持 16 种配置，泛化压力主要来自语音与噪声，新的听力损失曲线构成后续扩展方向。对于侧重信号本身的指标，统一输入的零向量起占位对齐作用，模型增益主要来自声学分支，比较时按多条件训练的实际含义理解。

不同指标对时序建模的敏感度各有特点。原文比较多种位置编码后指出效果与指标相关，可学习相对偏置在部分指标上更稳，另一些质量指标上固定形式也取得相近结果。某一指标上的位置编码选择适合按目标指标分别验证，推广到通用最优需要更多证据。激活函数的比较显示最大值输出在多个指标上稳定，个别未见条件下其他激活也有接近表现，工程选型适合保留复测环节。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部语音下采样至 16 kHz 输入，短时傅里叶变换分支与可学习滤波器组分支各 257 维并拼接为 514 维，听力图为 6 维向量并映射至 257 维，可懂度用 3 个变换器编码块而质量用 1 个，帧长与步长等短时分析窗参数原文未披露
- **训练与评测数据**：VoiceBank-DEMAND，训练 28 位说话人乘 10 种噪声乘 0 dB、5 dB、10 dB、15 dB，官方测试为 2 位未见说话人乘 5 种未见噪声乘 2.5 dB、7.5 dB、12.5 dB、17.5 dB，原训练部分按 8 比 1 比 1 划出 9,252 条训练与 1,150 条验证及 1,170 条可见测试，听力相关标签再乘 16 种听力图条件得到 148,032 条训练与 18,400 条验证及 18,720 条可见测试，未见测试为 13,184 条
- **算力与训练耗时**：工作站配备 NVIDIA GeForce RTX 5080 16 GB 与 AMD Ryzen 7 9700X CPU，训练步数与整批耗时原文未披露
- **核心超参数与配置**：优化器为 AdamW，学习率为 1×10⁻⁴，训练目标为均方误差，每个目标指标独立训练同一结构且仅更换标签，批量大小与训练轮数原文未披露
- **推理速度与部署开销**：非侵入式推理仅需退化语音与听力图向量，无需干净参考，延迟与 RTF 及显存占用原文未披露
- **开源产物与协议状态**：所给材料未说明代码与权重及演示是否公开，无法确认可直接运行
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17884v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 VoiceBank-DEMAND 未见集 ESTOI 上 RMSE 0.0537 显著低于 MOSA-Net+ 0.0753 且 LCC 0.9336 高于 0.9208，STOI 与 HASQI 亦优于所列基线。

- 核心优势：提出 DFRPE 以 Lorentz 函数值及一二阶导数经 3→16→1 轻量 MLP 生成头层相关相对位置偏置，在 ESTOI/HASQI/VISQOL-Audio 上领先。

- 主要短板：同一未见集 PESQ-NB 上 RMSE 0.2271 落后于 MOSA-Net 0.1909，且基线使用 SSL 表示而 NIQIA 不用，存在输入差异公平性缺口。

- 主要短板：表 II 与表 I 同一 NIQIA 行 HASPI 见集 LCC 与 SRCC 互换，原文如此报告且未解释，存在表文数字矛盾。

- 主要短板：评测仅用 RMSE/LCC/SRCC 拟合客观标签，未见真人 MOS 盲测，主客观一致性无法判断。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
