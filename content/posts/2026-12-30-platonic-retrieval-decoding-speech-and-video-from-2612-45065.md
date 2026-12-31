---
title: "Platonic Retrieval: Decoding Speech and Video From fMRI Through the Shared Similarity Structure of Pretrained Encoders"
date: 2026-12-30
draft: false
tags: [言语神经解码, 统计分析, 脑信号, 语音, 多语言]
categories: [论文速递]
description: "EIDOS 以冻结的语音与语言模型构造共享相似度，通过正则化典型相关闭式对齐每位受试者的 fMRI；它凭候选检索在两个语音数据集达到约 80% 的前 10 命中率和明显的数据效率，但依赖离线五帧窗口、按人拟合与小时级配对扫描，不能据此声称实时流式或开放读心。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45065"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用共享相似度从 fMRI 检索语音、电影与静默视频：EIDOS 的闭式路线"
paper_digest_original_title: "Platonic Retrieval: Decoding Speech and Video From fMRI Through the Shared Similarity Structure of Pretrained Encoders"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45065v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45065v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45065v1.pdf"
paper_digest_version_manifest_sha256: "b5c3c5dce667d4dc3bc761e1ad9ee9ddd0b5f8cf8ad2ab9eae04f38aa8fece42"
paper_digest_primary_task: "言语神经解码"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.neural-speech-decoding","label":"言语神经解码"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"signal","id":"signal.neural","label":"脑信号"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "统计分析"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "EIDOS 以冻结的语音与语言模型构造共享相似度，通过正则化典型相关闭式对齐每位受试者的 fMRI；它凭候选检索在两个语音数据集达到约 80% 的前 10 命中率和明显的数据效率，但依赖离线五帧窗口、按人拟合与小时级配对扫描，不能据此声称实时流式或开放读心。"
paper_digest_reader_sections: [{"heading":"从大脑信号辨认听到了哪段语音：候选多、配对扫描少","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"用冻结视图建立共识，再以闭式映射把脑与刺激放到同一相似度坐标","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"正则化典型相关、画像相关与枢纽校正怎样把维度变成名次","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"受试者内语音检索：同视图复跑基线与邻近窗口考验","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨到静默视频、电影描述与少量扫描：收益有协议边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组成消融与对照显示收益来自哪些环节、哪些并不稳定","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署缺口与复现时必须区分的公开状态","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Giovanni Marraffini"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Victoria Shevchenko"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Trinidad Borrell"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Demian Wassermann"}]
paper_digest_abstract_sha256: "4c3c0f2cf8aa279856fcd9cdd6992d0267d277d53cdc45a59969435f66226228"
paper_digest_sidecars: {"citation.bib":{"sha256":"4557e050a4d02c116ed133217685e8b7a246b0a4b5650a769825ea94d00c0e94","url":"/audio-research-portal/client/papers/2026-12-30/2612-45065/citation.bib"},"citation.json":{"sha256":"71ace66f0bf6356b2ba4e69f39036d13b1da9416b1c5bef0b23f1b9630e5289d","url":"/audio-research-portal/client/papers/2026-12-30/2612-45065/citation.json"},"citation.ris":{"sha256":"d08ec52669f88bb0cf02e9e180ad1290c373f34ab4b470f77816b5aa9280ec87","url":"/audio-research-portal/client/papers/2026-12-30/2612-45065/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6b4e76c18f0a615aa9dd38c06671f9d825ff41b4e81a8e3f70c4b5a16e7538a1","url":"/audio-research-portal/client/papers/2026-12-30/2612-45065/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b4dce68a0d6daec25af0c0c4173f1d7b679b580601055cfb647da1124b6be6c9"
paper_digest_api_reader_plan_sha256: "06ba9bfed750895ca2fe603a27e7f2533914d4c8503dbe06bc82ea2b02876241"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f6a701e8593ae44ee0b319a21ac6b9113537dfeb98fdc529249f8bd0cef64860"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9a238a680d540c8d2ba147448ffbd2faa1b39126738249f6c4ebee8774ea158b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "655f20472747a7ee3fcd9a7125efb23d384216d8784340feff562c2ab56c81bb"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "86d9849c2fdaaf7582728e3b9cb58c3f363ea7b2ce2749f27304056adbc359bf"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用共享相似度从 fMRI 检索语音、电影与静默视频：EIDOS 的闭式路线

> 英文题目：*[Platonic Retrieval: Decoding Speech and Video From fMRI Through the Shared Similarity Structure of Pretrained Encoders](https://arxiv.org/abs/2612.45065v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 8.2/10 | 技术严谨 8.0/10 | 实验充分 8.2/10 | 清晰度 5.8/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Giovanni Marraffini：机构信息未能从 arXiv PDF 文本可靠映射
- Victoria Shevchenko：机构信息未能从 arXiv PDF 文本可靠映射
- Trinidad Borrell：机构信息未能从 arXiv PDF 文本可靠映射
- Demian Wassermann：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文检验能否只凭功能磁共振成像（fMRI）在候选片段中识别受试者听到的语音或看到的视频。现有主流解码器通常在特定数据集上以梯度下降学习从脑活动到固定刺激嵌入的映射，并逐参与者拟合；脑模型仍处于低数据状态。本文的目标是候选内检索，不是从脑信号生成任意语音、文本或视频，也不是无候选的开放式读心。

**核心思路与方法架构：** EIDOS 冻结 Qwen3-Embedding-8B 与 Parakeet-TDT-0.6B-v3，用十个视图描述刺激，覆盖当前窗及前三个窗。各视图先中心化并取主成分，再归一化总方差，形成全部视图、语言视图和语音视图三个共识。fMRI 侧取围绕配对帧的五帧皮层响应，每帧经仅由训练会话拟合的主成分分析（PCA）降到 2,048 维，拼成 10,240 维向量。两侧通过正则化典型相关分析（CCA）在训练锚点上闭式对齐，共享坐标按典型相关的幂加权。推理时，把测试脑活动与每个候选刺激表示成相对全部训练锚点的余弦相似度剖面，取两条剖面的相关；各候选先以随机锚点样本做枢纽校正，三张映射的分数在同一条测试窗的全部候选内标准化后按验证会话学到的权重合并。只有三个非负组合权重由梯度下降拟合，其余 PCA、协方差、CCA、锚点和枢纽统计量均来自训练数据。

**关键实验与代价：** 在 Cephalonauts One 的测试会话和约 2,050 个候选中，EIDOS 的 Top-10 为 81.3 ± 3.4%，高于同一十视图重训的 MindEye2 逐参与者版 50.7 ± 7.0%，也高于已发表 NOEMA 的 42.7 ± 3.8%。在未参与设计的 LeBel 上，EIDOS 为 79.7 ± 3.5%，高于同视图汇总版 MindEye2 的 63.4 ± 5.4%；NOEMA 的 43.6 ± 8.0% 来自另一测试会话选择与预处理口径。EIDOS 在 Cephalonauts One 用每名参与者 4.5 h、17% 的数据即达到下一最佳解码器用全量数据取得的 50.7%，在 LeBel 用 6.0 h、45% 的数据达到 63.4%。每个窗口只需两次预训练模型前向，表中拟合参数为 116 million，少于 NOEMA 的 254 million；含设置搜索的一次拟合约 0.7 min（1 张 H100，不含前向）。代价方面，EIDOS 不训练神经网络，其映射在单张 GPU 上不到一分钟内闭式拟合，只有三个组合权重由梯度下降学习；更大的 26 视图、7 帧版本平均提高 2.3 ± 1.3 个百分点，但每窗需八次前向。消融中，三共识相对单共识在 Cephalonauts One 从 77.0 ± 3.1% 升至 81.3 ± 3.4%，枢纽校正在无锚点点积版上从 78.1 ± 4.5% 升至 81.1 ± 3.8%；相似度剖面相对无锚点点积只增加 0.2 与 0.5 个百分点。更大的 26 视图、7 帧版本提高 2.3 个百分点，但每窗需八次前向；加入音频视图的开发折差值为 -0.1 ± 0.7 个百分点，没有显示增益。

**适用范围与深读导览：** 换用 V-JEPA 2 与 DINOv2 后，CC2017 上从 fMRI 识别无声视频的 Top-1 为 37.9 ± 6.1%，超过已发表的 22.2%；反向识别为 41.8 ± 6.4% 对 18.8%。在 Sherlock 后半段，从 15 人平均 fMRI 选出正确文字描述为 76%，已发表最佳为 72%，只差一个片段；反向为 80% 对 56%。Algonauts 2025 与 Sherlock 前半段的留出窗口没有同协议已发表检索结果，只能作为首次结果。把‘真答案’换成相差一帧的窗口时，大版本 Top-10 从 76.7% 降至约 44%，相差两帧约 12%，五帧低于 3%，说明精确时间分辨是主要退化边界。阅读时应把结论限定在逐参与者的候选检索、三项语音研究各仅三名参与者以及上述协议差异内，并核对控制实验、低数据优势和正文与附录的逆向编码口径。代码、拟合权重及其他模型产物的公开可用状态尚未确认。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 从大脑信号辨认听到了哪段语音：候选多、配对扫描少

任务是在一段测试扫描的约 2,050 个候选窗口中找出受试者当时听到的那一个。原文把听觉刺激和功能性磁共振成像（fMRI）录波都切成 2.08 s 窗口；Cephalonauts One 的每个窗口含 5 帧皮层活动，每帧 20,484 个顶点，而 LeBel 每 2.0 s 取一个体素帧。正确窗口只有一个，因此候选数增大时，首位命中与前 10 命中都迅速变难。输出范围限于这份候选清单内的排名。

这块数据有两个同时存在的统计障碍。其一，每位受试者只有数小时到十几小时扫描，却要估计 10,240 维左右的脑活动与多个维度的刺激表示之间的关系；按数据集训练一套深度网络容易把受试者和扫描噪声一起记住。其二，不同预训练编码器各有坐标，脑信号也处在独立坐标中；直接回归到一个固定刺激向量，会把坐标选择和有限样本误差绑在一起。

原文的做法是比较“谁和谁相似”。若不同模型在各自坐标中把同一批刺激排成相近邻域，那么可用训练窗口作为锚点：新的脑记录或新刺激先被描述成“它与约 45,000 个训练锚点分别有多相似” 的画像。两个画像形状相同，就说明它们靠近同一组锚点。这样利用了共享相似度结构，并把难点转到锚点选择、坐标校准和分数聚合，省去大型端到端网络。

因此这里的“检索” 限定为在已知候选清单中排名，输出是候选顺序；声音、文字或画面的任意重建属于另一种任务。三组共识先把多种冻结视图合成表示，3 路加权则在得到三个标量分数后融合。原文的“反向” 按同一分数矩阵的列读取，即由给定刺激寻找对应脑记录；时间顺序和生成式采样是另外的问题。把刺激特征回归到每个脑顶点，是另一套编码预测，与这种双向排名分开评估。

### 用冻结视图建立共识，再以闭式映射把脑与刺激放到同一相似度坐标

#### 相对固定嵌入网络的增量

已有视觉、视频和语音脑解码器大多训练一个网络，把 fMRI 回归或对比拉到固定刺激嵌入；训练集合小时，网络容量要服从该数据集的配对样本。EIDOS 冻结 Qwen3-Embedding-8B 的语言层与 Parakeet-TDT-0.6B-v3 的语音层，并用训练场次上的主成分分析（PCA）保留各视图共享的邻域结构，再用正则化典型相关分析（CCA）闭式求线性映射。梯度下降只拟合合并 3 张分数图时的 3 个非负权重。

下面的流程图把训练时的建图与测试时的排名分成上下两部分：上半部在训练窗口上拟合 PCA、三组共识与 CCA 映射，下半部把测试 fMRI 和每个候选刺激投到这些映射，再以锚点画像相关、枢纽校正和 3 路加权排序。雪花标出冻结模型，虚线框表示在验证场次选择的设置，绿色框是已拟合组件。

![原论文 Figure 1：EIDOS identifies heard speech from fMRI by retrieval: a test window and a candidate match when…](/audio-research-portal/images/papers/2612.45065/figure-1-92d90162df3347d5.png)

*论文图 1：双分支冻结编码器经主成分压缩、三组共识与正则化典型相关，把测试窗口和候选窗口送入同一画像检索流程（原论文 Figure 1）。*

流程图上半部从 5 帧 fMRI 的 \(5\times2,048\) 压缩向量和五个语言视图、五个语音视图出发，形成语言、语音、全部视图 3 种共识，并得到 3 对典型方向；下半部让测试脑窗口与每个候选分别生成约 45,000 维画像 \(p_i\)、\(q_j\)，按三个映射求相关后合并。示例中真窗口列第 3 名，说明它进入了前 10；总体准确率另由测试集统计。

#### 一个 2.08 s 窗口的端到端数据流

原文的基本步长是 Cephalonauts One 的 2.08 s 和 LeBel 的 2.0 s，因此以 Cephalonauts One 的一个窗口追踪更忠实。语言模型读取窗口结束前最后 30 s 的词，并在第 20 层把落入最后 2 s 与最后 10 s 的词元隐状态分别平均，得到两个 4,096 维视图；语音模型读取最后 3 s 音频，取倒数第二编码层与第 12 层并沿时间平均，得到两个 1,024 维视图。再取前三个窗口各自最后 3 s 的语音视图与最后 2 s 的语言视图：前者 3 个、后者 3 个。总计 10 个视图。

每个视图先在训练场次上做主成分分析，保留前 512 个分量，并让各视图在送入拼接前具有相同总方差。语言五个视图拼成 \(5\times512\)，语音五个视图同样，全部十个视图拼成 \(10\times512\)；三组各自再取 \(d\) 个主成分得到共识，\(d\) 在 1,024 与 2,048 中经验证场次选择。fMRI 侧每帧从 20,484 个顶点取 2,048 个分量，5 帧拼成 10,240 维向量 \(x\)。每组共识与 \(x\) 做正则化 CCA，得到一张映射；三组就是 3 张映射。

5 帧以刺激结束后约 2.5 s 的配对帧为中心，所以既用延迟血氧响应，也用了配对帧之后的 2 帧；刺激视图则只用窗口末尾及其之前的内容。故这套流程是离线窗口分类，运行时要等五个 fMRI 帧齐全后再进入排名；候选刺激的视图可由整段测试音频预先算好。

### 正则化典型相关、画像相关与枢纽校正怎样把维度变成名次

#### 正则化典型相关保留一致方向

对某一组共识 \(g_m\)，CCA 在锚点的 fMRI 向量 \(x_n\) 与共识向量 \(g_{m,n}\) 之间寻找成对线性方向，使两侧投影相关最大。原文先以训练锚点的协方差对两侧做白化，再加正则项 \(\eta\) 压低样本难以稳定估计的方向；白化后的互协方差做奇异值分解，得到典型相关系数 \(\rho_j\) 及两侧方向矩阵。脑侧 10,240 维、锚点约 45,000 个，协方差收缩可抑制许多小方向放大噪声。

映射后的共同坐标为 \(a_m=\rho^{\beta}\odot L_x^{\top}x\) 与 \(b_m=\rho^{\beta}\odot L_g^{\top}g_m\)，其中 \(a_m\) 来自脑窗口、\(b_m\) 来自刺激，\(\rho^{\beta}\) 逐维强调相关更高的方向。\(\beta\) 越大越依赖高相关方向，\(\beta=0\) 则按等权保留方向；\(\eta\)、\(\beta\) 与输出维数 \(d\) 都在验证场次按真实窗口相对名次的中位数选择。以原文可选 \(d=1,024\) 作结构算例，一条脑窗口从 10,240 维投成 1,024 维 \(a_m\)，一个候选从它的共识投成同样 1,024 维的 \(b_m\)，此处只作结构说明。

#### 从共同坐标到锚点画像与枢纽校正

共同坐标还要转化为跨窗口可比的画像。原文把脑窗口与每个锚点 \(a_{m,n}\) 的余弦相似度排成长度 \(N\) 的画像 \(p_m(x)\)，把候选共识与同一批锚点的余弦相似度排成 \(q_m(c)\)，再取两画像的皮尔逊相关 \(S_m(x,c)\)。在 Cephalonauts One 中 \(N\) 约为 45,000，每个候选与查询比较的是 45,000 个相对关系的起伏。若某个候选几乎对所有查询都相似，它会凭“枢纽” 身份挤到前列；枢纽校正用随机 2,000 个锚点计算该候选分数的均值 \(\mu_c\) 与标准差 \(\sigma_c\)，把分数改成标准化值，这两个统计量只由训练锚点的抽样计算。

3 张映射各有自己的相关尺度。启用校正时，先对每个候选做上述按锚点的标准化；合并时，再对每个测试窗口在所有候选上的分数做一次标准化，得到 \(z(\tilde{S}_m)\)。最终分数为 \(S(x,c)=\sum_m w_m z(\tilde{S}_m(x,c))\)，权重 \(w_m\ge0\)，通过在验证场次上最大化真实窗口在候选 softmax 中的对数概率来拟合，权重经 softplus 参数化并以 300 步 Adam 更新；权重平方惩罚和是否启用枢纽校正由验证场次的五折交叉验证选择。这里权重只学 3 个，各视图 PCA、共识、CCA 映射、锚点与枢纽统计都在训练场次闭式得到。

#### 推理路径与计算边界

测试时，一个 2.08 s 窗口只需一次语言模型前向和一次语音模型前向；当前视图取两个长度或两层，前窗视图复用已经算过的前向结果。随后用 3 张映射投影，分别生成候选画像相关分数，经可选枢纽校正、窗口内标准化与三个权重合并，再对约 2,050 个候选排序。无锚点路径则把最高典型相关方向保留前 \(k\) 个、拼成一个嵌入后点乘，再做一次枢纽校正；\(k\) 的候选值从 32、64 一直到 2,048，或保留全部方向。这条路径省去长度约 45,000 的画像相关，实测命中率增加不足 1 个百分点。画像路径需要保存锚点坐标和画像相关结构；原文披露范围尚止于拟合与检索机制，在线时延、吞吐和显存留作未报告项。

### 受试者内语音检索：同视图复跑基线与邻近窗口考验

#### 评测协议与公平性

评测单位是单个测试窗口：候选为同一测试场次的全部约 2,050 个窗口，正确答案在清单中恰好一个。首位命中率统计真窗口排第一的比例，前 10 命中率统计真窗口进前十的比例，相对名次用真窗口名次除以候选数后取所有测试窗口的中位数；数值越小越好，中位数相对名次的随机水平为 50%。建立映射、PCA、锚点都在训练场次完成，超参用验证场次；最终设计在测试场次只评分一次，同时原文说明更早版本也在同一测试场次评过，因此设计选择的历史需按原文保留。Cephalonauts One 使用场次 0 至 23，测试取 19 至 23 中一个、验证取紧随其后的一个，其余训练，每折约 45,000 个锚点。

原文有两类对照，需分别理解。NOEMA 及其四个早期网络只读 3 个刺激视图，数值从原论文图形按约 0.5 点精度读取；D’efossez et al. 与 MindEye2 是本文在同五折、同一组 10 个视图上重跑，用对比学习去预测 EIDOS 的视图共识，并分按受试者训练与跨 3 名受试者联合训练。LeBel 的对比在受试者、排除项与延迟上沿用 NOEMA，测试场次取最后五个，并使用数据集发布的预处理体素响应，而 NOEMA 自行预处理原始扫描，因此这组比较属于接近对齐。

#### 同视图基线与主结果

下面柱状图按左右两个数据集、每名受试者及宏平均列展开前 10 命中率。单受试者列显示五折均值与标准差，橙色柱上的叉号是本文方法各折值；宏平均列圆点是 3 名受试者各自的均值，误差棒是这 3 名受试者均值的 90% 学生 t 置信区间。五折叉号仅标在本文方法上。

![原论文 Figure 2：Top-10 accuracy among the 1,759 to about 2,100 candidates of a test session, on Cephalonauts One…](/audio-research-portal/images/papers/2612.45065/figure-2-973041dbcbdf89de.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 2）

*论文图 2：两个语音数据集上按受试者与宏平均的前 10 命中率比较（原论文 Figure 2）。*

左图 Cephalonauts One 的宏平均列中，EIDOS 为 81.3%，同图按受试者训练的 MindEye2 为 50.7%，NOEMA 为 42.7%；右图 LeBel 的宏平均列中，EIDOS 为 79.7%，跨受试者联合训练的 MindEye2 为 63.4%，NOEMA 为 43.6%。原文把与同视图复跑最强网络的差距概括为约 31 与 16 个百分点；若对已发表 NOEMA，则分别以 81.3% 对 42.7%、79.7% 对 43.6% 读取。读图时需同时保留协议差异，尤其 LeBel 的预处理与测试场次。

EIDOS 的其它指标也支撑高排名，同时首位命中仍约半数：Cephalonauts One 首位命中率 51.8% ± 7.9%，中位相对名次 0.07% ± 0.02%，最低折前 10 命中率 69.9%；LeBel 首位命中率 52.2% ± 5.9%，中位相对名次 0.08% ± 0.01%，最低折 68.8%。这里的 ± 在语音主结果表中是 3 名受试者均值的标准差，与把所有测试窗口合并后算出的二项误差口径不同。

#### 邻近窗口与候选集改变

连续语音窗口高度重叠，把候选限制在间隔窗口时任务难度会下降，因此原文分别报告 3 种候选集，并保持 EIDOS 分数不变，只改变被排名对象：间隔至少 10.4 s 且文本、音频均不重叠的窗口约 410 个，随机命中 0.24%；10 s 音频与目标重叠的邻近窗口共 9 个，随机命中 11.2%；再单独只与相邻窗口成对比较，随机命中 50%。EIDOS 列的 ± 是 3 名受试者均值的标准差，NOEMA 列仅有均值。下表数字在对应测试下为前 1 命中率（%），最后一行相邻窗口为成对排序正确率（%）。

| Test | EIDOS, Cephalonauts | NOEMA | NOEMA’s best baseline | EIDOS, LeBel |
| --- | --- | --- | --- | --- |
|  | One |  |  |  |
| Spaced candidates | 71.5 ± 4.8 | 30.3 | 26.5 (DynaDiff) | 70.6 ± 5.0 |
| Overlapping neighbours | 74.8 ± 7.8 | 38.8 | 32.9 | 82.8 ± 1.0 |
| Adjacent window alone | 87.6 ± 3.8 | 68.9 | 64.5 | 92.3 ± 1.0 |

表中 EIDOS 在间隔候选上仍为 71.5% 与 70.6%，高于 Cephalonauts One 的 NOEMA 30.3% 和其最佳基线 DynaDiff 26.5%；重叠邻窗与相邻窗口 2 行也保持同方向优势。Cephalonauts One 的 15 折中 EIDOS 三行均高于 NOEMA，最低折分别为 59.3%、63.2% 与 82.1%。相邻窗口行随机水平为 50%，与间隔候选的 0.24% 分属不同难度，应分别解读；NOEMA 数值来自其公开评审修订版，LeBel 三项在该修订版中缺省，DynaDiff 等最佳基线只覆盖 Cephalonauts One。

### 跨到静默视频、电影描述与少量扫描：收益有协议边界

#### 跨到静默视频与电影描述

静默视频基准 CC2017 有 3 名受试者，训练阶段观看 18 段 8 min 片段两次，测试阶段 5 段 8 min 片段各看 10 次且无声音；每个 2 s 测试样本要在一批 300 个候选中排第一。EIDOS 把原语言与语音两个冻结模型换成视觉编码器 V-JEPA 2 与 DINOv2，仍按十个视图、3 种共识和 3 张映射构造。NeuroClips 的 300 个候选抽样细节留在论文之外，故 EIDOS 对每个真样本随机另抽 299 个并重复 100 次；这里的比较基于这种候选抽样。

下面的图左侧比较已发表首位命中率及反向检索，右侧展示所有测试窗口或留出影片部分上的前 10 准确率；其中 Algonauts 2025 与 Sherlock 前半段两个电影任务属于首次报告。实心柱为从脑信号找刺激，斜线柱为从刺激找脑记录，虚线为随机水平。误差棒在 CC2017、Algonauts 2025 与 Sherlock 前半段上跨受试者，在 Sherlock 后半段是 25 个片段的 90% Wilson 区间。

![原论文 Figure 3：Left: top-1 accuracy on the published benchmarks the method could be scored on, against the best…](/audio-research-portal/images/papers/2612.45065/figure-3-2c7f7f16fdf95859.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 3：已发表基准上的单向与反向检索，以及两组无公开检索结果的电影任务（原论文 Figure 3）。*

左侧 CC2017 从 fMRI 找视频的 3 名受试者均值为 38%，NeuroClips 为 22%；反向从视频找 fMRI 为 42% 对 19%。左侧 Sherlock 后半段的橙色柱略高；两者相差 1 个片段，对照论文只给点估计，因此这一差异应按单个片段层面的差别解读。右侧 CC2017 全部 1,200 个窗口的前 10 命中率从 fMRI 找视频为 57%、反向为 61%；Algonauts 2025 留出电影或剧集为 71% 与 73%，Sherlock 前半段留出块为 56% 与 58%。后两组属于首次报告的任务，所用模型是以视频、声音、文字 3 种 TRIBE 编码器读取刺激的较大变体，与语音主结果的 2 模型十视图 EIDOS 不同；可将其视为新的检索结果。

Algonauts 2025 这组覆盖 4 名受试者，每个留出的电影或《老友记》剧集整段作为候选，候选数约 2,000 至 6,800；三个模态加入后前 10 命中率 71.2% ± 8.2%，单用视频时为 47.4% ± 8.7%。Sherlock 前半段覆盖 16 名受试者、留出块 87 个候选，随机水平 11.5%；三模态为 56.1% ± 6.4%。这里的误差棒表示受试者间标准差；Sherlock 后半段的误差棒则是 25 个片段的 90% Wilson 区间，两者统计对象不同。

Sherlock 后半段只提供每段 1 分钟的场景文字描述作为候选；真实名次在 25 个片段中决定，随机首位命中率为 4%。表中两列 Top-1 分别对应“从 fMRI 找描述” 和“从描述找 fMRI”，最后一列统计其它片段低于真片段的比例，随机水平为 50%；这三列结果均为百分数。

| Decoder | Data | Top-1, descriptions | Top-1, fMRI from | Ranking accuracy (%), |
| --- | --- | --- | --- | --- |
|  |  | from fMRI (%) | descriptions (%) | each direction |
| Vodrahalli et al., | response shared by 16 | 72 | 56 | about 96; 91 |
| best of their | participants |  |  |  |
| settings |  |  |  |  |
| EIDOS | mean of 15 participants | 76 (19 of 25 chunks) | 80 (20 of 25 chunks) | 98.0; 98.7 |
| EIDOS | each participant | 32.3 ± 13.2 | 34.7 ± 15.0 | 85.5 ± 6.3; 86.2 ± 6.7 |

Vodrahalli et al. 的最佳设置在共享反应上取得 72% 与 56%，即 25 个片段中约 18 个与 14 个；EIDOS 用 15 人平均 fMRI 得到 76% 与 80%，即 19 个与 20 个。正方向相差 1 个片段，反向相差 6 个；排名准确率从约 96% 与 91% 变为 98.0% 与 98.7%。这里的“15 人平均” 先合并脑反应再评分。若改为逐受试者评分，EIDOS 在两方向为 32.3% ± 13.2% 与 34.7% ± 15.0%，排名准确率为 85.5% ± 6.3% 与 86.2% ± 6.7%；两种口径对应不同聚合对象。

#### 少量扫描与拟合代价

下面两幅训练量曲线均以每位受试者的扫描小时数为横轴，采用对数刻度，纵轴为语音前 10 命中率；所有方法在嵌套的整场次子集上训练，验证与测试场次固定，所以同一横坐标位置仍平均同样的五折。曲线是 3 名受试者均值，色带为正负 1 倍标准差；NOEMA 由原论文图形按约 1 点读数。

![原论文 Figure 4：Top-10 accuracy against the amount of training data per participant (log scale).](/audio-research-portal/images/papers/2612.45065/figure-4-02b04206925ed152.png)

*论文图 4：训练扫描小时数与受试者内语音前 10 命中率的关系，并标出达到最强对比基线全量水平的数据量（原论文 Figure 4）。*

左图 Cephalonauts One 中，EIDOS 用 4.5 h，即全量的 17%，已达到下一名方法用全量数据时的 50.7%；右图 LeBel 中，EIDOS 用 6.0 h，即全量的 45%，达到下一名全量数据时的 63.4%。EIDOS 自身在全量时升到 81.3% 与 79.7%；上述交点描述低数据达到竞争方法全量水平时的数据效率，EIDOS 的自身全量上限仍更高。该方法仍需成对扫描作为锚点。数据量曲线上的“下一名” 会随小时数变化，因此 50.7% 与 63.4% 对应“下一名方法使用全量数据” 的设定；在同等小时数下逐一比较各竞争者时，参照值会随曲线位置变化。

计算方面，Cephalonauts One 上一窗口向 EIDOS 输入 10,240 个数字，约为 NOEMA 的 143,388 个输入数字的 7%；中位拟合参数为 116,000,000 个，其中闭式拟合部分为 116,000,000 个，单折在 1 块 H100 GPU 上连同设置搜索共 0.7 min，该计时只覆盖拟合与设置搜索，冻结模型前向另需两次。与 NOEMA 的 254,000,000 个参数相比，EIDOS 更少；Défossez et al. 为 8,300,000 个参数，其 2.7 min 计时使用 A100 GPU；MindEye2 为 347,000,000 个参数。在线排名延迟的披露止于原文的离线步骤，上述 0.7 min 对应拟合与设置搜索。

### 组成消融与对照显示收益来自哪些环节、哪些并不稳定

#### 哪些增量稳定、哪些可以省

消融最清楚的三项是：将三组共识分别保留，相较单一共识，在 Cephalonauts One 基准折上从 77.0% ± 3.1% 升到 81.3% ± 3.4%，差 4.3 ± 2.5 个百分点，15 折全部为正；在 LeBel 从 77.3% ± 3.3% 升到 79.7% ± 3.5%，差 2.4 ± 2.4 个百分点，14 折为正。加入目标窗口之前的三个窗口视图，在开发折上带来 4.9 ± 1.5 个百分点，15 折全部为正，因为它给最早几帧保留了刺激前文。点乘路径中加入枢纽校正带来 2.9 ± 1.1 与 2.7 ± 1.1 个百分点，也是 15 折全部为正。

相对而言，3 路权重按验证选择只比等权高 0.2 ± 0.4 与 0.3 ± 0.4 个百分点，各在 15 折中 10 折为正；锚点画像相关相比无锚点嵌入点乘只高 0.2 ± 1.1 与 0.5 ± 1.7 个百分点，分别为 7 折与 12 折为正。因此任意小的提升都应谨慎归因，复杂画像或学到的权重带来的收益有限；省去锚点画像的主要收益是避免长度约 45,000 的画像相关，而命中率损失有限。更大的 26 视图、7 帧、每窗口 8 次前向版本从 81.3% 升到 83.6%，增加 2.3 ± 1.3 个百分点，14 折为正；原文设计规则选了成本低得多的双前向版本。

把 EIDOS 限制到 NOEMA 的三个刺激视图时，Cephalonauts One 为 55.1% ± 3.8%，LeBel 为 47.3% ± 9.4%，后者相对 NOEMA 的 43.6% 只剩少数百分点优势。若改用三个模型的输出向量并沿用较大版设置，LeBel 为 40.0% ± 8.2%，低于 NOEMA 的 43.6%。跨数据集增益取决于所选中间层与额外时间视图；把 EIDOS 的算法套在已有嵌入上时，表现会随嵌入改变。

新增视图存在无效案例。把 LCO-Embedding-Omni-7B 的 10 s 音频视图加入较大版本的其他 25 个视图后，结果为 79.4% 对 79.4%，差 -0.1 ± 0.7 个百分点，15 折中仅 7 折为正；对映射做对比式微调在所试学习率上的增益为零。加入六个额外文本模型、把语言状态改成 30 s 或把全部 41 个视图压进一个共识等尝试均低于或等于相应参照。这些负结果说明模型和视图数量与收益之间需要逐项验证。

#### 对照说明时间位置的影响

因为测试候选来自同一段连续刺激，慢时间漂移或窗口位置可能制造虚高。原文做了五类对照：随机配对时前 10 命中率平均 0.49% 与 0.56%，一千次随机配对中最好也只有 1.4%；把测试刺激错开 10 个窗口或更多，命中率最多 2.7%；用随机训练刺激重拟合得 0.56% 与 0.61%；把每个训练刺激移开 5,000 个窗口得 0.82% 与 0.55%；只看窗口在连续段中位置的上界为 1.73% 与 1.11%。在 30 折里真配对都高于每个错误配对，\(p\le0.001\)。

原文还检查测试刺激与训练的重叠：测试窗口同时与训练窗口在最后 10 s 词视图和语音视图上达到 0.99 余弦相似度的情况始终未出现，LeBel 的训练故事与测试故事也保持分离。细粒度时间分辨仍有边界：在较大版本上把相隔一帧的窗口作为真值时，前 10 命中率从 76.7% 降到约 44%，相隔 2 帧约 12%，相隔 5 帧低于 3%。这说明高命中率与真实窗口的时间对齐精度密切相关，邻近窗口的稳定性有限。

### 适用边界、部署缺口与复现时必须区分的公开状态

#### 结果能外推到什么

证据支持的是：在若干已知候选集内、对配合的受试者、以小时级成对 fMRI 训练后，冻结预训练模型共享的相似结构足以做线性对齐并提高检索；开放端脑解读超出这一证据范围。每位受试者单独拟合，语音两数据集各只有 3 人；所谓反向是同一分数矩阵的列排名，覆盖语音到脑、脑与静默视频或电影描述等已测对，其他模态对留待验证。全部已测映射都是线性的，模型规模增大时脑与模型一致性的变化仍待检验。

工程上还必须保留时间方向：EIDOS 的脑输入取 5 帧中心窗口，含配对帧之后的响应，测试要等后续扫描；刺激视图要求候选前文，原文只在连续候选基准中保证这些窗口存在。原文披露范围限于拟合与检索机制；音频采样率、重采样与编解码、在线单条时延、吞吐、显存、实时因子与首次输出时间仍为缺项，因果流式部署属于未来工作。这些缺口需要在真实设备运行前补齐，拟合耗时 0.7 min 只对应离线步骤。

#### 公平比较、统计口径与复现前提

比较也留有对齐差异。LeBel 测试场次与预处理不同于 NOEMA；CC2017 的 300 候选抽样不同；Sherlock 后半段 72% 对 76% 只差一个片段且对照只给点估计；Algonauts 与 Sherlock 前半段只算首次报告，属于新任务结果；NOEMA 与若干早期基线从图中读数，精度约 0.5 点，训练量图中的 NOEMA 约 1 点。样本只有 3 名、4 名或至多 16 名受试者；误差棒有时是五折标准差，有时是 3 名受试者均值标准差、受试者间标准差、90% 学生 t 区间或 25 片段 Wilson 区间，应逐项区分。

统计平均也需分别处理。语音主结果的均值列先给每名受试者算命中率，再取 3 名受试者均值，属于宏平均，窗口数多的受试者仍只占一票；若把所有测试窗口按样本合并，则会按窗口数加权。Sherlock 的“15 人平均” 先对脑反应求平均再评分，属于另一种聚合方式，与宏平均和把 15 次单体成绩平均均不同。± 符号在各表分别指折间标准差、3 名受试者均值的标准差或差值标准差，原文有时只在表题说明；其余定义按原表题与原文核对。

复现要分清三件事：代码是否公开、模型权重是否可下载、系统是否可直接运行。原文给出了一个匿名链接，并称其中提供代码与保存的运行记录；该链接当前是否可访问尚无法确认，也不能据此确认代码、模型权重或本任务数据已经公开可用，模型权重能否再分发同样尚无法确认。原文称两个语音数据集为公开数据集，并给出 LeBel 的 OpenNeuro 标识 ds003020 以及 Cephalonauts One 的数据发布说明；这些数据集当前是否可直接获取尚无法确认，引用时仍要匹配受试者、场次划分、预处理与版本。现有证据支持的范围有限，因此代码、模型权重与数据是否均已公开可用，以及是否存在可下载权重且经独立复现的一键运行成品，均尚无法确认。

最后，使用范围限于合作受试者在扫描仪内、已知候选中的辨识，且需为个人训练小时级扫描。它可帮助筛选或标注同一受试者的后续记录；开放读心、跨人、跨语种零样本或任意内容生成均超出已有证据。原文的伦理影响说明也把这一点限定为候选名单内选择。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未给音频采样率、编解码与重采样方式；Cephalonauts One 以 2.08 s、LeBel 以 2.0 s 为刺激和扫描帧步长，fMRI 取配对帧前后共五帧，配对帧约在刺激后 2.5 s。语音视图读取最后 3 s 音频，语言视图使用最后 2 s、10 s 与输入前 30 s，并回看此前三个窗口；RTF、在线时延与前瞻未披露，流程为离线而非因果流式。
- **训练与评测数据**：Cephalonauts One（法语）3 名受试者、24 个场次，测试取 19 至 23 中一个，其余按折训练，约 45,000 个锚点；LeBel（英语故事）取 UTS01 至 UTS03、15 个场次并沿用排除项，每人保留 27,608 个窗口、约 24,000 个锚点。另评 CC2017、Sherlock、Algonauts 2025 与编码回归；数据来自原文所称公共数据集。
- **算力与训练耗时**：没有端到端神经网络训练；两个基座模型冻结，PCA、共识、CCA 与映射闭式拟合，只有三路权重做 300 步 Adam。Cephalonauts One 单折拟合与设置搜索在 1 块 H100 GPU 上为 0.7 min；D’efossez et al. 基线在 A100 GPU 上 2.7 min，其余模型训练硬件与耗时未完整披露。
- **核心超参数与配置**：Cephalonauts One 每帧 2,048 个主成分、五帧 10,240 维；每视图先取 512 个主成分，三组共识输出 1,024 或 2,048 维；典型相关正则项为 0.1、1、10、100，相关幂为 0、0.5、1、2、4；枢纽校正抽 2,000 个锚点；三路权重以 softplus 保持非负，权重平方惩罚取 0、0.001、0.01、0.1，验证选等权或学习权重。
- **推理速度与部署开销**：每窗口需两次冻结预训练模型前向，前窗视图复用；fMRI 输入 10,240 个数字，为 NOEMA 143,388 个的约 7%；Cephalonauts One 中位拟合参数 116,000,000 个，闭式部分同为 116,000,000 个，单折拟合 0.7 min 不含前向。在线单条时延、吞吐、显存、RTF 与 TTFA 原文未披露。
- **开源产物与协议状态**：原文称代码与保存的运行记录位于匿名链接；可核验公开状态未确认，冻结基座模型的作者权重再分发与本任务数据打包也未说明。两个语音数据集称为公共数据集，LeBel 给出 OpenNeuro ds003020；不能据此认定代码、权重已公开或系统可直接运行。
- **附录与补充材料要点**：附录 A 至 F 给出刺激视图与维度、数据和设置、各量拟合对象、基准数值、逐部件消融、邻近窗口、CC2017 与 Sherlock、电影任务、编码反向结果及未提升尝试。原文披露设计选择先后使用开发折，最终设计只测一次，但若干早期版本曾看过同一测试场次，引用时须保留这一限制。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.45065v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 Cephalonauts One 与独立 LeBel 的主设置下，EIDOS Top-10 分别为 81.3±3.4% 和 79.7±3.5%，高于同十视图重训的 MindEye2 相应版本（Cephalonauts One 为逐参与者版 50.7±7.0%，LeBel 为跨 3 名受试者汇总版 63.4±5.4%）及已发表 NOEMA。

- 核心优势：三共识相对单共识、枢纽校正开关均给出配对折直接消融，并辅以千次错配、整段移位及数据量曲线，主检索增益具有多重控制。

- 核心优势：方法将冻结多模型视图的等方差共识与正则化 CCA 闭式对齐相结合，仅由验证会话拟合三个组合权重，并明确 PCA、CCA 和枢纽统计量均不取自测试窗。

- 主要短板：逆向编码正文所述与挑战赛胜出模型的差值无法与附录表 10 的 0.300 对 0.342、0.234 对 0.238 直接对应，且慢变录次信号尚未与刺激内容分离。

- 主要短板：主语音实验各仅三名参与者，部分 NOEMA 数字从图读取或存在协议差异；沿用 NOEMA 输出嵌入的大版在 LeBel 为 40.0%，低于 43.6%，故不能概括为所有子设置均胜出。

- 主要短板：仅报告单张 H100 上约 0.7 分钟矩阵拟合时间，未给端到端推理延迟、吞吐、显存或能耗实测，工程效率证据不完整。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
