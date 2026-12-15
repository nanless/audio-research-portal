---
title: "FMANet: Efficient and Lightweight Beat Tracking via Fourier Modulation Attention"
date: 2026-12-14
draft: false
description: "针对节拍与小节首拍联合跟踪的二次复杂度与大模型冗余，FMANet 以频域调制求全局周期、以多尺度分支保局部定位，在 1.6M 参数下达到可比精度，但对非平稳古典音乐仍有下滑。"
tags: ["注意力机制", "高效推理", "音乐", "节拍跟踪"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以傅里叶调制求全局节律的轻量节拍跟踪"
paper_digest_original_title: "FMANet: Efficient and Lightweight Beat Tracking via Fourier Modulation Attention"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-105"
paper_digest_workbench_source_sha256: "b4b8187335c76590cc99a488b77b8624ef67284b70e639d799575a36c6e1eac8"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_105.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1tFW0X6XxM0uyDPiFMyJSat71bD3lO3HJ&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "节拍跟踪"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对节拍与小节首拍联合跟踪的二次复杂度与大模型冗余，FMANet 以频域调制求全局周期、以多尺度分支保局部定位，在 1.6M 参数下达到可比精度，但对非平稳古典音乐仍有下滑。"
paper_digest_reader_sections: [{"heading":"节拍跟踪要同时回答何时落拍与何处换小节","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段流程与 1 秒张量的形状变化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"频域增益调制求全局，多尺度卷积保局部","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨曲风交叉验证与独立测试的精度与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉全局调制与多尺度分支各损失多少","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"平稳周期假设的边界与复现前必须确认的事","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Computer Science and Artiﬁcial Intelligence, Fudan University"],"name":"Ganghui Ru"},{"affiliations":["Graduate School of Advanced Science and Engineering, Hiroshima University"],"name":"Yi Yu"},{"affiliations":["College of Computer Science and Artiﬁcial Intelligence, Fudan University","Shanghai Key Laboratory of Intelligent Information Processing, Fudan University"],"name":"Wei Li"}]
paper_digest_abstract_sha256: "544f44231796b2a96944dc4484eebf9b95964a453bd7d6b85d1558d31fedbd1f"
paper_digest_sidecars: {"citation.bib":{"sha256":"1c69353156752d3547f91a5f1c65d59143ee9896a7a7267b42e3462a2566d0b3","url":"/audio-research-portal/client/papers/2026-12-14/conference-d43a05a0576f44add47b0790/citation.bib"},"citation.json":{"sha256":"72685d0ed9912af32551e82119fc88213aec5e681fdb3ab1b7a84c11ba31debc","url":"/audio-research-portal/client/papers/2026-12-14/conference-d43a05a0576f44add47b0790/citation.json"},"citation.ris":{"sha256":"6986e9a857e682ed882d7f9c26817f8e8b59e283e94357ae80bd22b84295da85","url":"/audio-research-portal/client/papers/2026-12-14/conference-d43a05a0576f44add47b0790/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"932f04112fb6ef7e1f2aa02f01d443eeed91f3267bbaef76aa6cfeeba6a76c3f","url":"/audio-research-portal/client/papers/2026-12-14/conference-d43a05a0576f44add47b0790/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-105"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_105.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1tFW0X6XxM0uyDPiFMyJSat71bD3lO3HJ&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9e0ff1eef8ce5e2180378c683628c2ca11ad50459bb8e39e6e9669f16da597d7"
paper_digest_api_reader_plan_sha256: "0fa2dbac5c30bd06cf543ddaf407cb711b06b0e5e0ce66a6fa9f67e1d7b72a21"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "150c65ace6ef85a8a3052b044a187e41f2118aaf63cf3fca3e6e5154b4bf1318"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "931c407f2a2c8e616aecb2b5b3ddb33a90b7119615d4382849cc509831440b7a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "00465c9445d8dec7259ee7422bfc1657761758a1d3c3d1b3f65030b59a9b542a"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8ad70eada220507b6f43b11e012aeecfafc05f135e50b309eb112a41b84cc6a3"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.beat-tracking","label":"节拍跟踪"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 以傅里叶调制求全局节律的轻量节拍跟踪

> 英文题目：*FMANet: Efficient and Lightweight Beat Tracking via Fourier Modulation Attention*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-105`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_105.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1tFW0X6XxM0uyDPiFMyJSat71bD3lO3HJ&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Ganghui Ru：College of Computer Science and Artiﬁcial Intelligence, Fudan University
- Yi Yu：Graduate School of Advanced Science and Engineering, Hiroshima University
- Wei Li：College of Computer Science and Artiﬁcial Intelligence, Fudan University；Shanghai Key Laboratory of Intelligent Information Processing, Fudan University

## 📌 核心摘要

**问题与瓶颈：** 拍点与下拍点跟踪的输入为原始音乐音频波形，输出为拍点与下拍点在时间轴上的离散时刻序列，为转录与结构分析提供时间骨架。主流 Transformer 路线把音频当作一般时序数据，用标准自注意力计算全部帧之间稠密交互，复杂度为 O(L^2)，其中 L 为序列长度，且缺乏对节奏周期性与节拍结构的任务先验。这一失配在长时音乐信号上造成与节奏无关帧之间的大量冗余计算，并迫使模型依赖数亿参数的通用骨干或大规模预训练音乐理解模型来换取精度。结果是在部署时出现性能与计算效率难以兼顾的系统性瓶颈，轻量模型则常因感受野不足而丢失长程节律一致性。

**核心思路与方法架构：** 本文保留端到端拍点与下拍点联合预测框架，把全局依赖建模改为频域可微调制，并保留局部卷积精修以直击周期先验缺失与二次复杂度根因。沿一条 30 秒原始波形样本看，信号先经一维卷积前端分层下采样与时间池化，得到 128 Hz 浅层特征 FS，通道维度 C 为 96，再交替经过 6 个傅里叶调制注意力与多尺度前馈块。傅里叶调制注意力负责全局周期建模，局部值通路对层归一化输入做一维卷积得到 V，全局通路经实数快速傅里叶变换、可学习复数谱卷积与逆变换得到 G，两路按 M 为 4 的时间补丁做逐元相乘融合，再叠加一维卷积实现的卷积位置编码并经一维卷积残差输出。多尺度前馈网络负责局部谐波与起振精修，对输入先做层归一化与跨通道一维卷积，再用 1×3、1×5 与 1×7 三路并行卷积同时覆盖不同时域感受野后拼接融合。训练用二值交叉熵加标签展宽拟合帧级激活概率，推理用 madmom 库中的动态贝叶斯网络把概率转为离散时间戳。

**关键实验与核心代价：** 在 GTZAN 独立测试集上，以 ±70 ms 容差与动态贝叶斯网络后处理为统一评测设置，FMANet 拍点 F-Measure 为 88.6，高于同设置 Beat trans 的 88.5，下拍点 F-Measure 为 76.3，高于同设置 Beat trans 的 71.4。同一划分下拍点 AMLt 上，FMANet 为 88.7，高于 Beat trans 的 84.4，拍点 AMLt 为 92.7，高于 Beat trans 的 92.2，表明在保持精度的同时实现跨节拍层级的一致增益。这一精度仅用 1.6M 参数与 2.2G FLOPs 实现，远低于 BeatFM 的 332.3M 参数与 178.6G FLOPs，以及 HingeNet 的 334.7M 参数与 179.2G FLOPs。GTZAN 消融显示，将 FMA 换为标准自注意力后 FLOPs 从 2.2G 激增至 15.4G，而 Beat F1 从 88.6 回落至 88.1，Downbeat F1 从 76.3 回落至 75.7，证明频域调制不仅更轻而且更适配节奏建模。去掉前馈网络后 Beat F1 从 88.6 跌至 82.4，Downbeat F1 从 76.3 跌至 72.7，而普通前馈网络仅恢复至 86.7 与 75.1，凸显多尺度局部分支对精确本地化的必要代价。

**适用边界与深读导览：** 上述结论在结构化流行节奏与 30 秒输入、128 Hz 特征分辨率及动态贝叶斯网络后处理条件下成立，在 SMC 非等时古典乐与极端速度变化上 Beat F1 回落至 60.8，作者归因于全局平稳周期先验与非平稳信号失配。Ballroom 稳定脉冲上 Beat F1 与 DownBeat F1 分别为 96.7 与 94.7，Hainsworth 上 DownBeat F1 为 78.7，说明结论对风格稳定性敏感而非全场景最优。深读应紧扣频域逐元乘法何以等价为全长循环卷积而不引入有效精度损失，以及全局周期建模与多尺度局部定位的分工在下拍点上是否稳定。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 节拍跟踪要同时回答何时落拍与何处换小节

#### 任务定义与评测口径

节拍跟踪的输入是一段连续音乐音频，输出是离散时间戳序列。其中拍点指音乐中可感知的等时脉冲位置，小节首拍指每小节第一个拍点位置，也就是听者会在此处感到换小节。两者共用同一套声学证据，但小节首拍更依赖和声变化与低频重音等长程线索，因此原文采用共享深层表示加两个并行线性分类头的多任务结构。

评测先把帧级概率经后处理变为时间戳，再与人工标注对比。拍点正确要求落在标注前后正负 70 ms 容差窗内，据此计算事件级 F1。长程指标另看连续性，其中一类只接受节拍层级一致的序列，另一类允许差 1 倍或一半速度以及弱拍偏移的序列。理解后文数字时要分清三者分工，F1 管单点是否打准，后两类管整段是否走稳。原文统一用动态贝叶斯网络实现该转换，保证不同模型在同一解码条件下比较。

三个指标的计算口径并不相同，F1 只看单个事件是否落入容差窗，长程连续性指标则要求整段序列在节拍层级上保持一致，变速或错位会被扣分。容差窗取正负 70 ms，与 128 Hz 细粒度表示相匹配，每帧约 7.8 ms，足以分辨毫秒级抖动。解码阶段把两组概率分别送入动态贝叶斯网络求最优路径，网络本身不参与训练，只在推理时施加节拍连续性约束，因此精度是声学模型与解码约束共同作用的结果。

#### 数据划分与建模立场

数据集划分为三组以保证比较公平。披头士乐队曲集、流行音乐数据库与和声进行曲集用于模型训练，舞厅舞曲集、海恩斯沃思集与 SMC 集采用八折交叉验证报告平均性能，GTZAN 集则作为独立测试集检验泛化能力。为扩大训练多样性并缓解过拟合，原文采用时间拉伸与音高偏移增强，前者在 0.8 至 1.2 之间，后者在正负 5 半音以内。

过去十年的主流路线各有短板。循环网络能记忆长时依赖但难以并行，卷积网络擅长抓局部起振与鼓点但感受野有限，时间卷积依靠空洞扩大感受野却要为每种节律周期精心设计覆盖范围，换曲风容易失配。Transformer 结构以自注意力直接建模任意 2 帧关系，精度占优但复杂度随序列长 \(L\) 呈 \(O(L^{2})\) 增长，处理数十秒音频时帧间两两计算大量与节律无关，造成冗余。

另一条路线是直接放大规模，例如引入大规模预训练音乐理解模型，参数量超过 330M，计算量超过 170G 浮点运算。这类做法把通用语义嵌入迁移到节律分析，精度虽高但与节拍任务的周期先验不对齐。FMANet 的立场是结构应对齐信号物理属性，音乐节律具有强周期与稳定节拍网格，最自然的全局建模空间是频域，而局部起振仍需多尺度精修，这就引出后文的双模块分工。

#### 前端执行顺序与多任务输出

前端先用一维卷积逐级下采样原始波形，每级配合时间池化降低分辨率并扩大浅层感受野，得到 \(L\) 行 \(C\) 列的浅层序列。随后 6 个交替堆叠的注意力与前馈块在谱域与时域轮流精修，并以全局残差将深浅特征相加，再送入两个并行线性头分别输出拍点与小节首拍概率。这种共享表示加任务专属输出的设计，让小节首拍可复用拍点的周期证据，同时保留对和声重音的敏感性。

执行顺序上，30 秒原始波形先经卷积前端压缩为 128 Hz 潜特征，再经 6 个块提炼为深层特征，通道数全程保持 96 个通道，每次卷积后接非线性激活。深层特征与浅层特征相加构成最终表示，避免深层堆叠丢失细粒度起振。两个线性头独立输出概率，训练时各自计算二元交叉熵，推理时各自解码为时间戳，互不干扰又共享周期骨架，这正是多任务在此处的具体含义。

训练监督同样围绕帧级概率展开。原文以二元交叉熵为损失并配合标签展宽策略，用以缓解人工标注在精细时刻上固有的不确定性。优化采用 Adam，初始学习率为 \(3 \times 10^{-4}\)，批量大小取 32。若验证损失连续 20 个轮次不再下降则提前停止，以抑制过拟合。该监督配置与 30 秒输入时长、128 Hz 时间分辨率以及 6 个交替堆叠块相互配合，使深层表示既能覆盖完整乐句周期，又保留对起振瞬态的敏感性。标签展宽并不移动标注位置，只在损失层面放宽对邻近帧的惩罚，从而与正负 70 ms 容差窗的评测口径形成呼应。

### 三阶段流程与 1 秒张量的形状变化

FMANet 可分为三个阶段。第一阶段是一维卷积前端加时间池化，把原始波形逐级下采样为浅层特征序列 \(F_{S}\)。第二阶段是由 6 个相同块串联的骨干，每块内先做傅里叶调制注意力，再做多尺度前馈网络，最后对整个骨干加一条从输入直达输出的全局残差。第三阶段是两个并行线性分类头，分别输出拍点与小节首拍的帧级激活概率。

为看清各分支在何处分叉又在何处汇合，建议对照本次收到的总览图来读。子图甲看整体从左到右的走向，子图乙看全局与局部分支如何配对相乘，子图丙看三个不同核长分支如何先分后合，图底图例还说明了实数快速傅里叶变换与复数卷积等符号含义。

[![原论文 Figure 1：Overall architecture of the proposed FMANet.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/233ad503a099/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/233ad503a099/figure-1.png)

*论文图 1：从波形到拍点与小节首拍的端到端流程，以及频域注意力与多尺度前馈两个子模块的数据走向（原论文 Figure 1）。*

总览图的子图甲从左侧蓝色波形出发，经前端得到 \(F_{S}\)，再进入虚线框内标注重复 6 次的堆叠，最后经分类器分出拍点与小节首拍两路。子图乙从输入 \(X\) 经层归一化后分出上下两路，上路经 1×1 卷积得局部表示 \(V\)，下路经实数快速傅里叶变换加复数卷积再逆变换得全局表示 \(G\)，两路各自按时间切块后对应相乘。子图丙从顶部 \(\bar{X}\) 经层归一化与 1×1 卷积后分出 3 路，再经拼接与 1×1 卷积后与输入残差相加得 \(\tilde{X}\)。

用一个贯穿全文的 1 秒例子跟踪形状有助于入门。原文前端输出恒定 128 Hz，因此 30 秒对应序列长 \(L\) 为 3840 帧，1 秒对应 128 帧。通道维恒为 96，故 1 秒浅层特征形状为 128×96。进入骨干后形状保持不变，只是内容被全局分支拉长视野、被局部分支磨 sharp 起振边界，最终深层特征仍为同形状，再被双头逐帧打分为两个长度相同的概率序列，等待后处理变为时间戳。原文未披露前端具体层数与下采样倍数，故只能从 128 Hz 结果反推，不能补算输入采样点数。

### 频域增益调制求全局，多尺度卷积保局部

#### 频域调制注意力的双路分工

傅里叶调制注意力的输入记为 \(X\)，类型为 \(L\) 行 \(C\) 列的实数矩阵，\(L\) 为压缩后帧数，\(C\) 为通道数。局部分支先做层归一化再经一维卷积得到 \(V\)，作用是保留通道感知的近邻声学细节，结果去向是后续分块相乘的一侧。该分支不看整段，只负责起振与音色等短时线索，为全局调制提供待加权的本地证据。

全局分支同样从层归一化出发，先经一维离散实数快速傅里叶变换到频域，再经可学习的复数谱卷积调制幅值与相位，最后逆变换回时域得到 \(G\)。直觉在于频域逐点相乘等价于时域以整段长为核的循环卷积，原文据此得到线性对数复杂度 \(O(L \log L)\)，而标准自注意力为 \(O(L^{2})\)。复数乘法同时含实部与虚部交叉项，因此既能缩放周期性能量，又能调整脉冲相位对齐。原文也承认无补零滤波可能带来轻微循环混叠，但经验上对帧级概率影响可忽略，这是一个明确的建模假设。

从数学动机看，核心运算可写成先变换再逐点复数相乘再逆变换的形式，依据卷积定理等价于时域整段长的循环卷积。标准卷积核只看邻域，标准自注意力要算任意 2 帧的相似度，而该等价卷积让每一输出帧都直接聚合整段信息，却只付出变换所需的线性对数代价。幅值缩放管周期能量强弱，相位调整管脉冲时刻对齐，两者在复数乘法的实虚交叉项中自然耦合。

谱调制的物理含义在于同时调整能量与时刻。可学习的复数谱滤波器与频谱逐点相乘，其实部与虚部交叉项分别作用于幅值谱与相位谱，前者缩放周期性能量强弱，后者校准脉冲时刻对齐。无补零实现会引入轻微循环混叠，相当于序列首尾在频域首尾相接，原文指出其对帧级概率影响可忽略，这构成全局平稳假设之外的第二个明确近似。

#### 多尺度前馈与训练推理分界

由于 \(L\) 可能达到数千，原文把 \(V\) 与 \(G\) 沿时间各切为 \(M\) 个不重叠块，\(M\) 取 4。以 1 秒为例，128 帧切 4 块则每块 32 帧，以 30 秒为例，3840 帧切 4 块则每块 960 帧。对应块逐元素相乘后再沿时间拼接，经柔性最大值归一化，并与卷积位置编码相加，最后经一维卷积加输入残差得到 \(\bar{X}\)。分块不是改变感受野，而是控制一次参与调制的长度，位置编码则为变长输入补上局部时序。

多尺度前馈网络接在注意力之后，输入为 \(\bar{X}\)。它先做层归一化与 \(1 \times 1\) 卷积做通道交互，再并行使用核长 \(1 \times 3\)、\(1 \times 5\) 与 \(1 \times 7\) 的 3 路一维卷积，分别覆盖短、中、长 3 种局部窗，最后拼接并经 \(1 \times 1\) 卷积融合通道，再与输入残差相加得到增强表示。3 路并行不是简单加宽，而是让不同持续时间的起振与和声过渡同时被捕捉，以补足全局调制对细粒度定位的不足。

位置编码与残差在此各司其职。卷积位置编码用一维卷积隐式注入局部时序，使变长输入仍能区分先后，不依赖固定长度的位置表。注意力输出经一维卷积后再与输入相加，前馈输出同样保留残差，两处残差让深浅特征与原始节拍脉冲直通，避免频域全局平均抹平细粒度起振，这也是深层特征最终与浅层特征相加的呼应。

训练侧采用二元交叉熵加标签展宽，以容忍标注本身缺乏细粒度精度的问题。骨干内没有冻结模块，6 个块与双头均为可训练参数，中间层通道数恒为 96 个通道，每次卷积后接非线性激活。推理时前向一次得到拍点与小节首拍两组概率，再交由外部动态贝叶斯网络求时间戳，不存在反向采样过程。这种分界意味着精度既取决于网络对周期的建模，也取决于解码器对连续性的约束，两者不可混为一谈。

### 跨曲风交叉验证与独立测试的精度与代价

评测协议要先讲清公平性前提。训练只用 Beatles、RWC Popular 与 Harmonix 3 个流行向数据集，Ballroom、Hainsworth 与 SMC 采用 8 折交叉验证取平均，GTZAN 完全留作独立测试以看泛化。指标方向均为越高越好，其中 F1 看容差窗内单点，另两类看长程节拍层级一致性。解码统一使用 madmom 库动态贝叶斯网络，把概率变为时间戳，因此精度差异主要来自网络表示而非后处理切换。

下表为原文交叉验证部分的完整对应表，保留了模型名与拍点 F1、小节首拍 F1 三列。表中部分小节首拍位置原文以横线表示缺测，阅读时应理解为该配置未报告该项，不能当作 0 分，也不能把后列左移。表前已有协议说明，表后将逐数据集解释关键对照与例外。

| Model | Beat F1 | DownBeat F1 |
| --- | --- | --- |
| Ballroom |  |  |
| BeatKAN [15] | 96.7 | - |
| Beat trans [22] | 96.8 | 94.1 |
| Beat This [25] | 97.5 | 95.3 |
| BeatFM [24] | 97 | 95.2 |
| HingeNet [26] | 97.3 | 95.8 |
| FMANet(Ours) | 96.7 | 94.7 |
| Hainsworth |  |  |
| BeatKAN [15] | 91.3 | - |
| Beat trans [22] | 90.2 | 74.8 |
| Beat This [25] | 91.9 | 80.0 |
| BeatFM [24] | 90.9 | 77.6 |
| HingeNet [26] | 91.4 | 78.3 |
| FMANet(Ours) | 90.8 | 78.7 |
| SMC |  |  |
| BeatKAN [15] | 59.8 | - |
| Beat trans [22] | 59.6 | - |
| Beat This [25] | 62.7 | - |
| BeatFM [24] | 61.3 | - |
| HingeNet [26] | 61.7 | - |
| FMANet(Ours) | 60.8 | - |

从保留数字看，Ballroom 因节律稳定而整体偏高。FMANet 在该集拍点记为 96.7，小节首拍记为 94.7，对照原文记为 97.5 与 95.3 的 Beat This，以及 97.3 与 95.8 的 HingeNet，差距在 1 个百分点以内。Hainsworth 更具挑战，FMANet 拍点记为 90.8，小节首拍记为 78.7，对照 Beat This 的 91.9 与 80.0，拍点低 1.1，小节首拍低 1.3，但高于 BeatFM 的 90.9 与 77.6 中的小节首拍项。SMC 只有拍点报告，FMANet 记为 60.8，对照 Beat This 的 62.7 低 1.9，对照 HingeNet 的 61.7 低 0.9，说明在非等时古典与极端速度变化下全局周期先验的优势减弱。

正文另以文字报告了 GTZAN 独立测试的代价对比，需要与上表分开理解。FMANet 以 1.6M 参数与 2.2G 计算量达到拍点 F1 为 88.6，小节首拍长程指标为 88.7，而 BeatFM 与 HingeNet 均超过 330M 参数与 170G 计算量，约为前者的 200 倍以上。本次材料没有人工听测，也没有神经代理听感分数，所有数字均为事件检测指标，不能外推为听感好坏。未胜出项同样明确，SMC 与 Hainsworth 小节首拍均非表中最高，这与全局平稳假设的边界是一致的。

### 去掉全局调制与多尺度分支各损失多少

消融在 GTZAN 上进行，固定训练划分与解码方式，只切换注意力类型或前馈结构，因此能隔离单一因素。计算量以 G 为单位，精度仍为拍点与小节首拍 F1。下表为原文消融部分的完整对应表，首列为配置名，后三列依次为计算量、拍点与小节首拍分数，阅读时换指标需另起比较，不能跨量纲相减。

| Configuration | FLOPs | Beat F1 | D.Beat F1 |
| --- | --- | --- | --- |
| Attention Analysis |  |  |  |
| Self-Attn | 15.4G | 88.1 | 75.7 |
| FMA | 2.2G | 88.6 | 76.3 |
| FFN Architecture |  |  |  |
| w/o FFN | 1.8G | 82.4 | 72.7 |
| Vanilla FFN | 2.0G | 86.7 | 75.1 |
| MSFFN | 2.2G | 88.6 | 76.3 |

注意力对比最能说明代价。将傅里叶调制换为标准自注意力后，计算量从 2.2G 升至 15.4G，约为 7 倍，但拍点从 88.6 降至 88.1，小节首拍从 76.3 降至 75.7。也就是说，更贵的结构并未带来更高精度，反而略低。原文的解释是通用两两依赖缺乏周期先验，而频域调制直接对准节律的循环本质，因此轻量反而更对路。

前馈结构对比说明局部精修不可省。完全去掉前馈时计算量为 1.8G，拍点仅 82.4，小节首拍仅 72.7，比完整模型低 6.2 与 3.6。换为原生单分支前馈后计算量为 2.0G，拍点回升至 86.7，小节首拍回升至 75.1，但仍低于多尺度版本的 88.6 与 76.3。多因素同变时只报联合差异，此处每次只动一处，故可把增益归于并行多核对不同长度瞬态的同时覆盖。缺失的对照是未测试其他分块数与核数组合，原文固定 \(M\) 为 4 与核长组合不变，因此不能外推最优分块。

### 平稳周期假设的边界与复现前必须确认的事

#### 平稳性假设与分组例外

首要边界是平稳性假设。频域调制在整段上调用谱卷积定理，天然假设节律在长窗内近似稳定，这对流行与舞曲有效，但对 SMC 中大量非等时古典与大范围变速则先验不对齐。在同一划分同一指标下比较，SMC 拍点 F1 为 FMANet 60.8，对照 Beat This 62.7，前者低 1.9 个百分点。原文把这归为未来需自适应谱窗或混合建模的开放问题，而非简单加大参数。

分组例外需要逐组看，不能把平均趋势当成逐组结论。在 Hainsworth 小节首拍 F1 下，FMANet 为 78.7，对照 Beat This 为 80.0，仍未居首。在 Ballroom 拍点 F1 下，FMANet 为 96.7，对照 Beat This 为 97.5，对照 HingeNet 为 97.3，轻量设计保持接近但并未超越。这种分布说明全局周期先验在稳定节拍上最有效，在自由速度与弱拍模糊处仍需局部增强。

独立测试集检验泛化。在 GTZAN 划分下，FMANet 拍点 F1 为 88.6%，小节首拍长程指标为 88.7%，参数量为 1.6M，计算量为 2.2G 浮点运算。对照 BeatFM 与 HingeNet，参数量超过 330M，计算量超过 170G 浮点运算，约为前者的 200 倍以上。精度持平而量级骤降，说明结构对齐周期物理属性比单纯放大规模更有效，但该结论只在相同训练划分下成立，更换训练集须重核差值。

#### 消融对照与工程边界

消融先看注意力。在 GTZAN 划分同一指标下比较，标准自注意力拍点 F1 为 88.1，小节首拍 F1 为 75.7，计算量为 15.4G 浮点运算。对照傅里叶调制注意力拍点 F1 为 88.6，小节首拍 F1 为 76.3，计算量为 2.2G 浮点运算。计算量下降约 7 倍而精度反而略升，说明周期先验比通用两两相似度更适合长时节律建模，而非单纯轻量化替代。

再看前馈结构。同一划分下，无前馈时拍点 F1 为 82.4，小节首拍 F1 为 72.7，计算量为 1.8G 浮点运算。普通前馈恢复至 86.7 与 75.1，计算量为 2.0G 浮点运算。多尺度前馈进一步升至 88.6 与 76.3，计算量为 2.2G 浮点运算。3 路核长分别为 1 × 3、1 × 5 与 1 × 7，并行覆盖短中长局部窗，与全局调制形成互补，代价仅增加 0.2G 浮点运算。

工程选型上要分清已验证与未验证。已验证的是参数量与计算量数量级下降，以及 128 Hz 细粒度表示足以支撑正负 70 ms 容差。FMANet 以 1.6M 参数与 2.2G 计算量对照超过 330M 参数与超过 170G 计算量的预训练方案，骨干 6 个块全参数可训而无冻结。未验证的是真实部署延迟、吞吐与显存，原文未报告实时率、首音触发时延与流式缓存，也未说明 30 秒输入在变长推理时的切分策略。

训练条件同样影响复现。优化器采用 Adam，初始学习率为 \(3 \times 10^{-4}\)，批量为 32，若验证损失连续 20 轮不下降则提前停止。损失为二元交叉熵配合标签展宽，以吸收人工标注在帧级上的抖动。增强仅用时间拉伸与音高偏移，未引入额外数据集或外部预训练权重，因此 1.6M 参数的结论是在同等数据划分下成立，更换训练集或引入大规模预训练时须重新核算差值，不可单项归因。

动态贝叶斯网络虽统一了评测，但其本身的搜索开销未计入 2.2G，实际落地需另测。复现前需区分三件事，第一是代码是否开源，第二是权重是否提供下载，第三是系统是否可直接运行。所给材料未给出经验证的可用链接，因此三者均应视为原文未披露，不能写成已公开。所给材料未见附录，超参之外的前端细节、标签展宽宽度与验证集划分均需按正文文字自行补齐。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 30 秒原始音频波形，前端输出恒定 128 Hz 潜特征，骨干通道数 96，堆叠块数 6，分块数 4，多尺度分支核长为 1×3、1×5 与 1×7，原文未披露输入采样率与前端卷积层细节
- **训练与评测数据**：训练集为 Beatles、RWC Popular 与 Harmonix，评测为 Ballroom、Hainsworth 与 SMC 的 8 折交叉验证平均，以及 GTZAN 独立测试集，增强为时间拉伸 0.8 至 1.2 与音高偏移正负 5 半音
- **算力与训练耗时**：原文未披露训练所用 GPU 或 TPU 型号与数量，也未披露总训练时长，仅给出批大小 32 与早停 patience 为 20 轮未下降则终止
- **核心超参数与配置**：Adam 优化器，初始学习率 3×10-4，批大小 32，二元交叉熵损失加标签展宽策略，骨干 6 块，通道 96，分块 4，每层卷积后接激活函数
- **推理速度与部署开销**：名义参数量 1.6M，计算量 2.2G FLOPs，帧级概率经 madmom 库动态贝叶斯网络解码为时间戳，原文未披露 RTF、首音延迟与显存占用
- **开源产物与协议状态**：所给材料未给出经可用性验证的代码、权重、数据或演示链接，不能视为已公开，复现需按正文自行实现前端、骨干与双头
- **附录与补充材料要点**：所给材料未见附录，未见超参表与附加消融细节

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：GTZAN 下拍点 F-Measure 以 76.3 胜过 Beat trans 的 71.4 且 AMLt 以 88.7 胜过 84.4，拍点 F1 与 AMLt 亦小幅胜出，仅用 1.6M 参数与 2.2G FLOPs 实现跨层级增益。

- 核心优势：GTZAN 消融中 FMA 以 2.2G FLOPs 取得拍点 88.6 与下拍点 76.3，优于标准自注意力 15.4G 的 88.1 与 75.7，MSFFN 亦明显优于去掉前馈与普通前馈配置。

- 主要短板：GTZAN 拍点 CMLt 为 79.3 落后于 Beat trans 的 80.0，且 SMC 拍点 F1 仅 60.8 显著回落，原文未提供置信区间与显著性检验，泛化存在边界。

- 主要短板：模型效率仅以参数量与 FLOPs 论证，未提供延迟吞吐或 RTF 与硬件规格的端到端部署实测，工程实证不足。

- 主要短板：核心复杂度在正文一处表述为线性另一处为 O(L log L)，两处口径并存构成表文矛盾，影响严谨表述。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
