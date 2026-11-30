---
title: "Are All Models Multimodal? Linear Bridges Connect Frozen Models Within, Not Outside, Their Training Subspaces"
date: 2026-11-30
draft: false
tags: [语音识别, 模型融合, 多模态学习]
categories: [论文速递]
description: "本文检验冻结模型间线性映射能否搬运能力，以闭式最小二乘加半径移植词表、单矩阵语音适配与跨模型桥接三条冻结流程证明同分布内可达 77.48% PIQA 与 2.98% / 7.31% WER 但换分布即失效，代价是仍需成对数据与目标反向传播且仅覆盖拟合过的子空间。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36942"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结模型之间线性桥接的适用边界"
paper_digest_original_title: "Are All Models Multimodal? Linear Bridges Connect Frozen Models Within, Not Outside, Their Training Subspaces"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36942v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36942v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36942v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文检验冻结模型间线性映射能否搬运能力，以闭式最小二乘加半径移植词表、单矩阵语音适配与跨模型桥接三条冻结流程证明同分布内可达 77.48% PIQA 与 2.98% / 7.31% WER 但换分布即失效，代价是仍需成对数据与目标反向传播且仅覆盖拟合过的子空间。"
paper_digest_reader_sections: [{"heading":"冻结模型之间能否用线性映射搬运能力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"输入嵌入半径与三条冻结流水线的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"词表移植手术与单矩阵语音适配器的构造细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"闭式词表移植保留推理但检索不等于功能","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"单层线性适配器在冻结语言模型中实现识别","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"桥接组合只在训练过的软提示分布内有效","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"软提示与词元行分处不同子空间的几何证据","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"成立前提、未验证范围与工程选型建议","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Google"],"name":"Gregory Kielian"},{"affiliations":["Google"],"name":"Shenil Dodhia"},{"affiliations":["VeriSilicon"],"name":"Phan Douangphachanh"},{"affiliations":["Google"],"name":"Umberto Ravaioli"},{"affiliations":["Google"],"name":"Anand Patel"},{"affiliations":["Google"],"name":"Kahye Song"},{"affiliations":["Google"],"name":"Alec Go"},{"affiliations":["Google"],"name":"Andrew Yeung"},{"affiliations":["Google"],"name":"Jiageng Zhang"},{"affiliations":["Google"],"name":"Alex May Ramirez"},{"affiliations":["Google"],"name":"Priyanka Gupta-Martinez"},{"affiliations":["Google"],"name":"Naveen Dodda"},{"affiliations":["Google"],"name":"Aaditya Kandibanda"},{"affiliations":["Google"],"name":"Matthew Wilson"},{"affiliations":["Google"],"name":"Julian Mullings-Black"},{"affiliations":["Brown University"],"name":"Xinting Jiang"},{"affiliations":["Kyushu University"],"name":"Yuting Zhao"},{"affiliations":["Institut Teknologi Bandung"],"name":"Ayu Purwarianti"},{"affiliations":["Brown University"],"name":"Junyi Luo"},{"affiliations":["UCLA"],"name":"Kauna Lei"},{"affiliations":["De La Salle University"],"name":"Charibeth Cheng"},{"affiliations":["Seoul National University"],"name":"Dohyeong Kim"},{"affiliations":["De La Salle University"],"name":"Ann Franchesca Laguna"},{"affiliations":["University of Michigan"],"name":"Xinyi Xu"},{"affiliations":["Google"],"name":"Ben Laurie"},{"affiliations":["Google","Brown University"],"name":"Mehdi Saligane"}]
paper_digest_abstract_sha256: "fa80bb72aa947337dce26bcda9280ed42af6d4160205849c34a0a2956cd40fa0"
paper_digest_sidecars: {"citation.bib":{"sha256":"8e7987d38564b8eb5337e02a23b695847be7edde3ff995a6838020df630e2ae4","url":"/audio-research-portal/client/papers/2026-11-30/2611-36942/citation.bib"},"citation.json":{"sha256":"df2c682829583b45a77eb1c07429b21169b4d9578158f50d371b70894328b6e2","url":"/audio-research-portal/client/papers/2026-11-30/2611-36942/citation.json"},"citation.ris":{"sha256":"90c30c9585366791cbe33d7e6c6b1b7e2b418dfe4947b3c30122ce80e37a9064","url":"/audio-research-portal/client/papers/2026-11-30/2611-36942/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"efb10453ddfee2ae35ccfee0398070ac69c2590bd05fdc941433ca0adb3feb06","url":"/audio-research-portal/client/papers/2026-11-30/2611-36942/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2a8399d9217595c23cfe3ab3794259bb27b44685992ec844d29f59fa9c9ef260"
paper_digest_api_reader_plan_sha256: "8b551c8db9b0e372a37292652e20d0c0a2443399b1cd56ff80be9b2606c6354d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ec3d29a22679e4eeb77d1456a8b91fcdba79a1899859d35268ba11ff3c7b409f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "efbf70e665f06cf2498311177af6f448fef73460a9f8affc2bded8ca0b293cb8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9b9b533bb695042a16ac4f136982d1eb56c5f84b146d162cedfc4e447c62e634"
paper_digest_api_reader_author_count: 26
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bb75e096e409aa8c1020a62f2be4ad66537b6029b16b548790195244e8593ce2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结模型之间线性桥接的适用边界

> 英文题目：*[Are All Models Multimodal? Linear Bridges Connect Frozen Models Within, Not Outside, Their Training Subspaces](https://arxiv.org/abs/2611.36942v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 4.6/10


## 👥 作者与机构

- Gregory Kielian：Google
- Shenil Dodhia：Google
- Phan Douangphachanh：VeriSilicon
- Umberto Ravaioli：Google
- Anand Patel：Google
- Kahye Song：Google
- Alec Go：Google
- Andrew Yeung：Google
- Jiageng Zhang：Google
- Alex May Ramirez：Google
- Priyanka Gupta-Martinez：Google
- Naveen Dodda：Google
- Aaditya Kandibanda：Google
- Matthew Wilson：Google
- Julian Mullings-Black：Google
- Xinting Jiang：Brown University
- Yuting Zhao：Kyushu University
- Ayu Purwarianti：Institut Teknologi Bandung
- Junyi Luo：Brown University
- Kauna Lei：UCLA
- Charibeth Cheng：De La Salle University
- Dohyeong Kim：Seoul National University
- Ann Franchesca Laguna：De La Salle University
- Xinyi Xu：University of Michigan
- Ben Laurie：Google
- Mehdi Saligane：Google；Brown University

## 📌 核心摘要

**问题与瓶颈：** 论文研究冻结语言模型输入嵌入空间中的跨模型线性连接，输入为离散文本词表行或冻结语音编码器输出的连续帧向量，输出为目标冻结模型可直接解码的输入向量。主流做法为每对模型训练专用连接器，常配合帧堆叠、隐藏非线性与主干微调。根本困难在于尺度与分布同时错位，六个语言模型的平均 token 半径跨越约 78 倍区间，离散 token 行与语音软提示在方向、能量与邻居结构上分属不同子空间，词表检索相似度高并不能保证推理功能可用。

**核心思路与方法架构：** 与最接近基线的实质差异是全程冻结编码器与语言模型，只保留一个矩阵加前后归一化，或词汇侧只用闭式最小二乘加一个半径标量，不更新目标模型权重。沿一条 16 kHz 语音样本追踪，Whisper-Small 先算 80 维对数梅尔谱并补齐到 30 秒对应 3000 帧，经冻结编码器得到 50 Hz 约 1500 帧，每帧经输入归一化后乘矩阵加偏置，再经输出归一化得到与目标同宽度的软 token，放入原生聊天模板中 Transcribe this audio 之前，由冻结 Gemma-3-4B-IT 贪婪解码为文本，Moonshine-Base 则直接输入原始波形得到 41.67 Hz 帧序列，桥接器 A 到 B 保持同形并在 B 冻结下训练。输出归一化初始化到目标平均半径，桥接训练使用适配器真实软提示分布，从而绕开对 token 分布的错误假设。

**关键实验与核心代价：** 在冻结 Gemma-3-4B-IT 的零样本多选评测中，Qwen3-4B 经最小二乘加目标半径移植后 PIQA 准确率 (↑) 为 77.48%，低于同主机未改动原生 78.73%，SmolLM2-1.7B-IT 跨宽度移植后 HellaSwag 准确率 (↑) 为 56.70%，低于原生 57.50%。在 LibriSpeech 测试集 2620 条 test-clean 与 2939 条 test-other 上，Whisper-Small 到 Gemma-3-4B-IT 的单矩阵适配器词错率 (WER ↓，越低越好) 为 2.98% / 7.31%，低于同口径下 Whisper-Small 原生解码器零样本 4.05% / 8.36%。同一适配器经 Gemma-2 到 Gemma-3 软提示桥接后组合词错率为 3.22% / 7.53%，与直接训练在 Gemma-2 上的该适配器 3.24% / 8.02% 相当，而 113 组从未见音频的词表或文本拟合桥共有 628167 条解码，其中 0.00% 低于 50% WER，16 组跨编码器单元中 14 组完全失效，仅 2 组部分解码。代价侧单适配器参数为 0.64M 到 1.98M，直接适配训练 5 轮 87890 步而桥接训练 1 轮 17578 步，无帧堆叠带来约 5 倍软 token 数量，论文未提供延迟或吞吐实测，也未做人工听测。

**适用边界与深读导览：** 结论成立前提是读式英语、贪婪解码、单一种子与特定模板槽位，词汇移植只测到一个目标模型，输入空间映射只覆盖 Gemma-2 到 Gemma-3 一对模型与 200 条 utterance 抽样，文本桥使用复制目标而非下一词预测，目标 Gemma-3-4B-IT 本身含图像训练是否利于语音软提示未经检验。深究闭式解与归一化设计可查方法概述，消融数值、跨对网格与几何计数的完整对照可查实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 冻结模型之间能否用线性映射搬运能力

独立训练的模型是否共享线性相关的坐标系，是本文的核心问题。如果输入嵌入空间之间仅差一个线性变换，那么语音适配器等已训练模块只需一次矩阵乘法即可搬到新的语言模型，无需成对数据，也无需对目标模型求梯度。原文将全部语音编码器与语言模型冻结，只做英语朗读识别，其他音频任务与视觉留待后续工作，全部解码采用贪心策略，软提示均放入各模型原生聊天模板的转录提示位置。

#### 输入输出与评测口径

语音侧每帧编码器输出映射为一个软向量，放入各模型原生聊天模板中转录提示前后缀之间，贪心解码得到文本。评测用 PIQA 1,838 个条目与 HellaSwag 2,000 个条目的多选对数概率准确率，以及 LibriSpeech 测试干净集 2,620 条与测试困难集 2,939 条的词错误率，另以保持集余弦与最近邻召回和半径比作诊断。平均词元半径 \(\bar{r}_{M}\) 定义为按结构缩放后词表行欧氏范数的均值，6 个模型间跨 78 倍，从 Qwen2.5-1.5B-IT 的 1.03 到 Gemma-2B-IT 的 80.7 ，这是后文归一化层级需要处理的尺度背景。

锚点取双方词表经原生解码器渲染后完全相同的字符串，80% 用于拟合，20% 留作保持检验。行向量构成源侧矩阵 \(\mathbf{X}\) 与目标侧矩阵 \(\mathbf{Y}\) ，闭式最小二乘解为 \(\mathbf{W}_{\mathrm{LS}}\) ，正交约束解为半正交矩阵集合上的迹最大化解 \(\mathbf{Q}_{\mathrm{Proc}}\) ，另以均匀随机正交矩阵作阴性对照。所有闭式求解均在 64 位精度下完成，不做前向传播与梯度更新，移植时只覆盖共享词表行并解绑输出头，保持原生分类头不变。

#### 尺度差异与已有路线

已有主流路线多在连接器中加入非线性隐层、帧拼接、交叉注意力重采样或问答变换器，并常伴随主干微调。这类做法依赖大量成对语音文本与对大模型的目标反向传播，训练代价较高。与之相比，本文适配器每个编码器帧只经一个矩阵映射，不做帧拼接，不设隐层非线性。对比对象 SLAM-ASR 投射器拼接连续 5 帧并使用 2,048 维隐层的非线性结构，本文以更窄的单矩阵检验语音能否进入冻结语言模型。

尺度差异直接决定归一化设计。平均词元半径在 6 个模型间相差 78 倍，闭式移植以目标锚点均值半径校准输出长度，训练式适配器与桥则把输出归一化初值设在目标半径处。单位球投影把各方向压到长度为 1 ，虽保留方向余弦，却抹去目标所需的长度与偏置，因而在移植与适配两侧均跌至机遇或最差一档。最小二乘允许各向异性缩放，目标半径缩放补回长度，层归一化进一步补回逐通道增益与均值偏置。

#### 3 组试验的边界指向

本文的 3 组试验共同指向一条边界：每个线性映射只在拟合过的输入与任务上有效，换到词元、文本或另一编码器的适配器输出即失效。词元移植以闭式最小二乘加一个半径标量，在零梯度步数下达到 77.48% 的 PIQA 准确率与 56.70% 的 HellaSwag 准确率，接近原生 78.73% 与 57.50% 。单层语音适配在 LibriSpeech 281,241 条语料上训练，从 Whisper-Small 进入 Gemma-3-4B-IT 达到 2.98% 与 7.31% 的词错误率，低于该编码器原生解码器零样本的 4.05% 与 8.36% 。

单矩阵适配器形式为输入归一化接线性映射接输出归一化，输出归一化初值设在目标平均词元半径处，与视觉侧以层归一化对齐文本范数的做法一致，可写为 \(\hat{\mathbf{z}}=\mathrm{Norm}_{\mathrm{out}}(\mathrm{Norm}_{\mathrm{in}}(\mathbf{h}_{E})\mathbf{W}+\mathbf{b})\) 。组合桥把源适配器输出经输入归一化、矩阵加偏置与输出归一化送入目标聊天模板，可写为 \(\hat{\mathbf{z}}_{B}=\mathcal{N}_{B}(\mathcal{N}_{A}(\hat{\mathbf{z}}_{A})\mathbf{W}_{A\to B}+\mathbf{b}_{A\to B})\) ，文本桥训练为复制任务，软提示桥训练为在冻结目标下对参考文本的负对数似然，链条中间存在归一化故不可合并为单个矩阵。

为定位边界，原文对比 113 种从未见过音频的配置共 628,167 条解码，其中落在 50% 词错误率以下的为 0.00% 。同适配器桥在最佳对上达到 3.22% 与 7.53% ，与源适配器自身精度相当，而跨编码器 16 格中 14 格完全失效。联合拟合两适配器输出后单映射同时服务两者，说明限制在于覆盖范围而非线性容量，这与词元行和软提示分处不同方向的测量一致。

### 输入嵌入半径与三条冻结流水线的总体设计

总体设计保持冻结原则。6 个语言模型与两个语音编码器全程冻结，可训练的仅是映射矩阵、偏置与两侧归一化。第一条流程是闭式词表移植，第二条是单层语音适配，第三条是将适配器输出再经桥接送入第二个冻结语言模型。3 种流程共享输入嵌入空间概念，区别在于拟合数据是共享词元、成对语音文本还是某适配器的软提示。

\[\bar{r}_{M}\;=\;\frac{1}{|V_{M}|}\sum_{i\in V_{M}}\bigl\lVert\mathbf{e}^{(M)}_{i}\bigr\rVert_{2}\]

平均词元半径度量目标空间的整体尺度，即全部词元行经结构缩放后欧氏范数的均值。直觉上不同系列因缩放因子不同而半径悬殊，Gemma 系列乘以宽度而其他系列缩放为 1。若将向量投影到单位球而不恢复半径，所有移植在 PIQA 上跌至机会水平。下游使用时输出归一化按该半径初始化，使映射起点与原生词元长度比为 1，避免解码器见到长度失配的输入。

闭式映射在 80% 共享锚点上求解，20% 保持集检验，归一化分无、单位范数、目标半径、均方根与层归一化五档，前两者无参或单标量，后两者逐通道增益与偏置。组合链路为源适配器输出经源侧归一化、桥矩阵加偏置、目标侧归一化后送入目标模板。以 1 秒 16 kHz 音频为例，Whisper-Small 约产生 50 帧，Moonshine-Base 约产生 41 帧，每帧对应一个目标宽度软向量，如 2,560 维，共 50 个或 41 个软词元参与解码。

\[\hat{\mathbf{z}}_{B}\;=\;\mathcal{N}_{B}\!\Bigl(\mathcal{N}_{A}(\hat{\mathbf{z}}_{A})\,\mathbf{W}_{A\to B}+\mathbf{b}_{A\to B}\Bigr)\]

该式描述桥接的计算目标：把源空间软提示搬到目标空间。直觉是线性部分只做旋转与各向异性缩放，归一化处理长度与中心。若拟合在词元行而作用于远离词元集的软提示，外推导致合计词错误率超过 200%。下游是否可解码取决于落点是否靠近直接适配器向量，同分布时同帧余弦中位 0.55 至 0.62，异分布时仅 0.08 至 0.11。训练规模上直接适配 5 轮 87,890 步，单适配器桥 1 轮 17,578 步，双数据流桥 35,156 步，预算不等故不比效率。

### 词表移植手术与单矩阵语音适配器的构造细节

移植手术先以原生解词器渲染词表字符串并匹配完全相同的表层形式，排除特殊符号、不可渲染块、少于 2 字符与纯空白，重复时取最低目标序号一对一对应。例如 Qwen3-4B 共享 82,663 个锚点，SmolLM2-1.7B-IT 45,554 个，Phi-2 44,975 个，Gemma-2B-IT 到 Gemma-3-4B-IT 共享 163,983 个。目标侧仅改写输入表并解绑输出头，若绑定则 PIQA 下降 2.72 至 5.06 个百分点，恒等门验证手术本身零损伤。

\[\begin{aligned} \displaystyle\mathbf{W}_{\text{LS}} \displaystyle=\arg\min_{\mathbf{W}}\lVert\mathbf{X}\mathbf{W}-\mathbf{Y}\rVert_{F}^{2}, \\ \displaystyle\mathbf{Q}_{\text{Proc}} \displaystyle=\arg\max_{\mathbf{Q}\in\mathcal{S}}\operatorname{tr}\bigl(\mathbf{Q}^{\top}\mathbf{X}^{\top}\mathbf{Y}\bigr)=\mathbf{V}\mathbf{U}^{\top}, \end{aligned}\]

最小二乘以弗罗贝尼乌斯范数平方为目标，允许各主轴不同倍率并压缩噪声方向；正交映射约束为半正交矩阵，经奇异值分解求得，仅允许旋转。极端对照中随机正交余弦约 0，召回约 0.02%，直接替换同样接近 0。下游差异在于最小二乘保留 0.555 至 0.675 的半径比并保留推理，而正交映射虽召回 97.59% 至 98.64%，在匹配半径后仍近机会水平，说明检索不等于功能。

语音适配器将每帧编码器输出经输入归一化、一次矩阵加偏置、输出归一化变为目标空间软向量，全程无帧拼接与隐层非线性，与 5 帧拼接加 2,048 维隐层的已有投射器不同。输入输出归一化同步更换，输出侧按目标平均半径初始化，起始长度比为 1。无归一化与单位范数无尺度可学，目标半径每侧学一个标量，层归一化与均方根归一化学逐通道增益。

\[\hat{\mathbf{z}}\;=\;\mathrm{Norm}_{\text{out}}\bigl(\mathrm{Norm}_{\text{in}}(\mathbf{h}_{E})\,\mathbf{W}+\mathbf{b}\bigr),\]

该式直觉是先稳定帧分布，再线性旋转，最后恢复长度。极端上两侧固定长度为 1 时在两个目标上均为最差，Gemma-2 上达 7.30% / 12.76%，Qwen2.5 上为 5.61% / 11.80%。下游训练并不固守半径，Gemma 上输出为原生 1.02 至 1.12 倍，Qwen2.5 上达 12.74 至 12.87 倍仍可解码。优化器对比中 Muon 在测试干净集 6 组中低 0.11 至 0.48 个百分点，有效秩 90.1% 至 95.3%，高于对照的 81.7% 至 89.4%。

### 闭式词表移植保留推理但检索不等于功能

移植评测采用零样本多选对数概率，PIQA 1,838 个条目 50.00% 机会水平，HellaSwag 2,000 个条目 25.00% 机会水平，输出头保持原生。下表精简自原文完整 Table 1，仅展示原生、恒等门与三供体在目标半径与无归一化下的最小二乘和正交映射，完整表还含表面匹配与全部随机对照。

| Donor LLM | Linear Map | Output Norm | PIQA ↑ | HellaSwag ↑ |
| --- | --- | --- | --- | --- |
| Native Gemma-3-4B-IT (unmodified) | — | — | 78.73% | 57.50% |
| Identity gate (target → target) | Identity | None | 78.73% | 57.50% |
| Qwen3-4B | Least squares | Target-radius norm | 77.48% | 56.40% |
| Qwen3-4B | Least squares | None | 77.48% | 53.45% |
| Qwen3-4B | Orthogonal Procrustes | Target-radius norm | 53.86% | 27.95% |
| SmolLM2-1.7B-IT | Least squares | Target-radius norm | 76.82% | 56.70% |
| SmolLM2-1.7B-IT | Orthogonal Procrustes | Target-radius norm | 51.63% | 26.10% |
| Phi-2 | Least squares | Target-radius norm | 74.16% | 49.30% |
| Phi-2 | Orthogonal Procrustes | Target-radius norm | 56.37% | 27.90% |

最小二乘加目标半径在 Qwen3-4B 上达 77.48% 与 56.40%，SmolLM2-1.7B-IT 跨宽度 2,048 维到 2,560 维达 76.82% 与 56.70%，Phi-2 达 74.16% 与 49.30%，原生为 78.73% 与 57.50%。正交映射在相同半径下仅 51.63% 至 56.37% 与 26.10% 至 27.95%，单位球投影全部跌至 49.35% 至 52.45%。下图对比检索与保留的分离，横轴为供体，纵轴为准确率与保留比例。

[![原论文 Figure 7：Lexical retrieval accuracy does not predict downstream reasoning retention in closed-form…](https://arxiv.org/html/2611.36942v1/fig3_ws1_retention.svg)](https://arxiv.org/html/2611.36942v1/fig3_ws1_retention.svg)

*论文图 7：词表移植中检索准确率与推理保留的分离：最小二乘保留功能而正交映射接近机会水平（原论文 Figure 7）。*

图中左图最近邻召回两类解法均在 97% 以上高位，3 组供体柱高几乎齐平。右图保留比例中最小二乘深色柱接近顶部原生虚线，达原生 94.2% 至 98.4% 的 PIQA 与 85.7% 至 98.6% 的 HellaSwag，而正交映射橙色柱贴近底部机会带。Phi-2 上层归一化对正交映射救回至 75.30% 与 54.10%，但需中心化与偏置，原文未单独分离两者，也不检验中心化后旋转，表明方向正确远不足够。

### 单层线性适配器在冻结语言模型中实现识别

适配器评测固定冻结编码器与语言模型，仅训练归一化线性投射，训练用 281,241 条话语 5 轮 87,890 步，验证负对数似然在各自词元划分内可比，解码均为贪心。测试用干净集 2,620 条与困难集 2,939 条，同一极简文本归一化对原生解码器更不利。下表精简自原文完整 Table 2，展示原生参照与关键行，完整表还含配对对照与完整归一化阶梯。

| Speech Encoder | Frozen LLM / Decoder | Optimizer | Best Val NLL ↓ | WER (clean / other) ↓ |
| --- | --- | --- | --- | --- |
| Whisper-Small | Native Whisper decoder | Pretrained | — | 4.05% / 8.36% |
| Moonshine-Base | Native Moonshine decoder | Pretrained | — | 3.62% / 8.56% |
| Whisper-Small | Qwen2.5-1.5B-IT | Muon | 0.1394 | 4.33% / 9.96% |
| Whisper-Small | Gemma-2B-IT | Muon | 0.0958 | 3.24% / 8.02% |
| Moonshine-Base | Gemma-3-4B-IT | Muon | 0.1112 | 3.79% / 10.16% |
| Whisper-Small | Gemma-3-4B-IT | Muon | 0.0847 | 2.98% / 7.31% |

Whisper-Small 到 Gemma-3-4B-IT 的适配达 2.98% / 7.31%，低于原生 Whisper 解码器 4.05% / 8.36%，换用 Whisper 自身归一化后为 2.88% / 7.16% 对 3.44% / 7.55% 仍低。Moonshine-Base 最佳 3.79% / 10.16% 未超原生 3.62% / 8.56%，与其训练含 LibriSpeech 有关。单位范数在 Gemma-2 上 7.30% / 12.76% 最差，目标半径与层归一化并列约 3.24% 至 3.27%。下图展示大半径与小半径目标上的阶梯。

[![原论文 Figure 9：Normalization ladders (input and output normalization change together) under gradient training for…](https://arxiv.org/html/2611.36942v1/fig7_ws2_norm_ladder.svg)](https://arxiv.org/html/2611.36942v1/fig7_ws2_norm_ladder.svg)

*论文图 9：不同归一化下验证损失与词错误率阶梯：固定单位长度最差而可学习长度并列最优（原论文 Figure 9）。*

图中左图验证损失柱显示单位范数高达 3 以上，而无归一化、目标半径、均方根与层归一化均在 0.11 至 0.13 低位。中图 Gemma-2 上原生干净 4.05% 虚线，无归一化 4.16%，单位范数 7.30%，后三者约 3.24% 至 3.27% 并列。右图 Qwen2.5 上无归一化 4.99%，单位范数 5.61%，目标半径 4.30% 最低。长度固定为 1 在小半径目标上仍输给无归一化，说明匹配半径不是关键，可学习长度足够。

### 桥接组合只在训练过的软提示分布内有效

组合评测固定 Gemma-2B-IT 到 Gemma-3-4B-IT 的 2,304 维到 2,560 维映射，闭式用目标半径，梯度训练用层归一化。行按拟合数据分组，列为作词表时 PIQA、文本验证负对数似然、接同适配器与异适配器时的测试干净集词错误率。半文本与双适配器桥跑 35,156 步，其余梯度桥 17,578 步。下表精简自原文完整 Table 3，完整表还含通用文本与混合行的全部数值。

| What the Gemma-2 → Gemma-3 Map Was Fit On | As Vocabulary: PIQA ↑ | Text Val NLL ↓ | Speech WER, Same Adapter ↓ | Speech WER, Other Adapter ↓ |
| --- | --- | --- | --- | --- |
| No bridge (native Gemma-3-4B-IT / direct adapter) | 78.56% | — | 2.98% (Wh) / 3.79% (MS) | — |
| Shared vocabulary tokens, closed-form least squares (target-radius norm) | 77.15% | — | — | 263.67% (Wh) / 331.45% (MS) |
| Speech transcripts (LibriSpeech text), gradient | 54.24% | 0.0043a | — | 374.90% (Wh) / 394.50% (MS) |
| One adapter’s soft prompts (Moonshine), gradient | 51.90% | 6.92a | 4.29% (MS) | 67.35% (Wh; med. 20.83%)† |
| One adapter’s soft prompts (Whisper), gradient | 52.50% | 7.44a | 3.22% (Wh) | 75.35% (MS; med. 23.81%)† |
| Two adapters’ soft prompts (Whisper + Moonshine), gradient | 51.96% | 6.91a | 3.09% (Wh) / 4.27% (MS) | — |

同适配器桥达 3.22% 与 4.29%，接近直接适配 2.98% 与 3.79%，零空解码。共享词元最小二乘为 263.67% / 331.45%，转录文本桥为 374.90% / 394.50%，通用文本桥为 475.17% / 490.78%，113 种未见音频配置共 628,167 条解码中 0.00% 低于 50% 词错误率。跨编码器 14/16 完全失效，中位不低于 98.00%，仅两格部分解码中位 20.83% 与 23.81% 但合计 67.35% 与 75.35%。双适配器联合达 3.09% 与 4.27% 同时服务两者。下图分解逐话语分布。

[![原论文 Figure 4：Per-utterance LibriSpeech test-clean word error rate (\\downarrow) distributions across…](https://arxiv.org/html/2611.36942v1/fig11_utt_wer_dist.svg)](https://arxiv.org/html/2611.36942v1/fig11_utt_wer_dist.svg)

*论文图 4：同适配器跨适配器与词元文本桥的逐话语词错误率累积分布与中位合计对比（原论文 Figure 4）。*

图中左图横轴为逐话语词错误率，纵轴为 2,620 条累积比例，同适配器曲线陡升中位 0.00%，跨适配器曲线缓升中位 20.83% 与 23.81%，最小二乘与转录桥虚线贴底 0.00% 低于 50%。右图条形对比中位与合计，同适配器两者重合 3.2% 与 4.3%，跨适配器中位约 20% 但合计超 67%，最小二乘 273.06% 与转录桥 394.50% 远超参考长度。合计被少数连绵与 361 条空输出放大，中位更反映典型话语部分可懂而非全部失效。

### 软提示与词元行分处不同子空间的几何证据

同帧沿不同路线到达目标的余弦直接检验落点。比较经桥到达向量与直接适配器同帧向量的中位余弦，另以异话语帧为对照，附路线词错误率。下表完整取自原文 Table 5，含同适配器桥、跨适配器桥、最小二乘加层归一化与转录桥 6 条路线。

| Soft Tokens | Bridge | Same Frame | Different Utterances | WER ↓ |
| --- | --- | --- | --- | --- |
| Whisper | Fit on the Whisper adapter | 0.55 | 0.18 | 3.22% |
| Whisper | Fit on both adapters | 0.55 | 0.20 | 3.09% |
| Moonshine | Fit on the Moonshine adapter | 0.62 | 0.19 | 4.29% |
| Whisper | Fit on the Moonshine adapter | 0.39 | 0.20 | 67.35% |
| Whisper | Least squares with layer norm (fit on tokens) | 0.08 | 0.03 | 273.06% |
| Whisper | Transcript-trained (fit on text) | 0.11 | 0.07 | 374.90% |

经自身适配器桥同帧余弦为 0.55、0.55 与 0.62，对照仅 0.18 至 0.20，对应词错误率 3.22%、3.09% 与 4.29% 可解码。经异编码器桥降至 0.39，对应 67.35% 部分解码。经词元最小二乘为 0.08 与经文本桥为 0.11，对照 0.03 与 0.07，对应 273.06% 与 374.90% 失败。直接适配器间同编码器不同优化器同帧为 0.61 与 0.72，可作参照，桥接达到相近量级即算靠近。下图展示源空间四视图。

[![原论文 Figure 5：Token rows and speech soft tokens in Gemma-2B-IT’s input space: four views of 175,983 vectors.](https://arxiv.org/html/2611.36942v1/fig_geo_source_alltok.png)](https://arxiv.org/html/2611.36942v1/fig_geo_source_alltok.png)

*论文图 5：源输入空间中词元行与两编码器软提示的三团分离与变异方向正交（原论文 Figure 5）。*

图中上排降维横轴约 -100 至 75，纵轴 -100 至 100，黑色词元大团居中，橙色 Whisper 聚于下方，蓝色 Moonshine 聚于左侧，三团分离。平面内词元最近邻 100.00% 为词元，软提示跨编码器为 0.00%，优化器内部分享 24% 至 38%。下排左图词元主成分平面词元散开占 5.0% 方差而各适配器仅 0.12% 至 0.17%，右图软提示主成分平面编码器重叠而词元仅 0.10%。全 2,304 维计数中 163,983 个词元行无软提示邻居，最大跨类余弦仅 0.189。

### 成立前提、未验证范围与工程选型建议

#### 种子与主机效应

每配置仅用单一种子，未测种子方差，小于 0.10 个百分点的差异判为持平，不主张优劣。运行跨多台主机与软件组合，换主机使未改动模型 PIQA 移动 3 / 1,838 条，即 78.73% 对 78.56% ，故差异取同主机原生值为参照。一次组合评测换栈移动测试词错误率 0.01 个百分点，156 / 5,559 条转录变化，两故障单元已重跑，附录列出 11 种软件组合的分布影响。

原文共用 11 种软件组合，涵盖 PyTorch 2.6.0 至 2.10.0 与 Transformers 4.53.3 至 5.22.2 ，优化器对比的两轮同对运行分处不同主机，进入 Gemma-3-4B-IT 的 2 对还分处不同软件栈。训练侧的主机效应未测，优化器差异同时伴随权重衰减设置差异，故不把谱差异单独归因于正交化更新。复现时须在同一主机上重测原生值，再比较移植与桥接的相对保持度，避免跨主机直接相减。

#### 任务与模型边界

任务与模型边界清晰。仅用英语朗读 LibriSpeech ，语言模型至多 4B 参数，两编码器为 Whisper-Small 与 Moonshine-Base ，另一适配器仅指另一者。解码均为贪心，极简归一化对原生解码器更不利，统一转小写、连字符转空格并过滤符号，Whisper 自身英语归一化下原生为 3.44% 与 7.55% ，适配器为 2.88% 与 7.16% ，差距缩小但方向不变。

无帧堆叠使每编码器帧都送入模型，为堆叠投射 5 倍软词元量，未对比该投射器精度。Gemma-3-4B-IT 含图像训练，是否有助接受软提示未检验。适配器训练用 281,241 条语料跑 5 轮共 87,890 步，单适配器桥与文本桥跑 17,578 步，双流桥跑 35,156 步，桥与直接适配预算不等，故只用桥衡量可搬运性，不在等预算下比优劣，工作桥仍需成对音频与目标反向传播。

#### 评测口径与目标差异

评测口径亦有限。移植以平均延续对数概率计多选，未测生成，79.16% 至 86.11% 输入落在覆盖行，其中 62.41% 至 72.18% 为拟合行，11.74% 至 17.68% 为保持行，其余沿用目标原生行。覆盖行承载任务的判断来自阴性对照：同行换为未对齐或随机映射即跌至机遇水平。文本桥为复制目标，拷贝前缀重现原文，损失近 0 ，未试映射后下一词元预测，故文本损失低不代表可作静态词表。

适配器与桥均含输入输出归一化，仅适配器试过去归一化，层归一化与均方根归一化在适配器两侧同步变化。单位球投影在两侧固定长度为 1 ，在大半径与单位半径目标上均为最差一档，目标半径档以每侧一个可学长度达到与层归一化持平。非受限适配器结论不一定适用于码本约束的输出，以词表加权组合构造输出的图像与语音路线未测，转移特性可能不同，本文结论只限无约束单矩阵。

单对覆盖亦需说明。双适配器桥、同编码器对照与输入空间映射均只在 Gemma-2B-IT 到 Gemma-3-4B-IT 这一对上运行，输入空间映射只用 200 条朗读语音与单次训练的适配器和桥实例。移植只进入一个目标模型，供体宽度均不大于目标宽度，生成式解码未测。文本桥训练为复制目标，未试映射输入上的下一词元预测，故不能把复制损失低等同于词表可用性。

#### 可复现性与工程取舍

可复现性上原文未提供代码、权重或数据下载，本次未发现可用资源绑定，不可视为已公开。数据侧 LibriSpeech 与 WikiText-103 公开可获，协议见附录：种子 42 ，锚点 80% 与 20% 划分，模板前后缀与终止符，掩码与解码设置。验证取验证干净集前 1,000 条选点，测试用全部测试干净集 2,620 条与测试困难集 2,939 条，训练微批与累积组合多档但总批 16 不变。

工程上需换词表用闭式最小二乘加半径，需接新语音宜直接训练或联合覆盖拟合，不宜指望词元或文本桥零样本搬运。双适配器桥在 Gemma-2B-IT 到 Gemma-3-4B-IT 上同时服务两编码器，单适配器精度为 3.22% 与 4.29% ，联合桥为 3.09% 与 4.27% ，而跨编码器 16 格中 14 格完全失效。复现须同主机对照原生值，桥需成对音频加目标反向传播，且与直接适配预算不等。

从机制看，失效主因是输入分布偏移而非映射容量不足。词元行与软提示分处不同分组，单编码器桥拟合的子空间只容纳另一适配器输出的部分能量，联合覆盖两适配器输出后单映射可同时服务两者。复现时应先在同主机上校准原生值，再按输入类型分别检验词表、文本与语音 3 条路线，避免把一类输入上的成功外推到另一类。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 采样 Whisper-Small 80 维对数梅尔帧长 400 步长 160 编码器 50 Hz Moonshine-Base 直接波形 41.67 Hz 步长 384 训练剔除大于 30 秒片段 1 秒约 50 帧与约 41 帧目标宽度 1,536 维 2,304 维 2,560 维贪心解码原文未披露延迟与实时率
- **训练与评测数据**：LibriSpeech 960 小时 281,241 条训练话语验证取前 1,000 条干净集测试干净集 2,620 条困难集 2,939 条 PIQA 1,838 条 HellaSwag 取 2,000 条 WikiText-103 按 48 词切分上限 281,241 段语种为英语朗读
- **算力与训练耗时**：原文未披露加速器型号与数量仅说明跨多台主机与多种软件组合运行单一种子 42 部分评测在第二主机复测主机差异未系统测量训练影响
- **核心超参数与配置**：对比正交动量更新与自适应矩估计同步长与固定学习率二维参数 0.02 一维参数 5×10-4 批量 16 预热 100 步平台减半直接适配 87,890 步单桥 17,578 步双流 35,156 步输出归一化按目标半径初始化
- **推理速度与部署开销**：贪心解码左填充批量 8 最多 160 个新词元参数量 0.64M 至 1.98M 原文未披露延迟吞吐显存与实时率
- **开源产物与协议状态**：原文未提供代码权重数据下载链接本次未发现可用资源绑定不可视为已公开协议细节见附录
- **附录与补充材料要点**：附录给出五种归一化完整网格谱几何与验证曲线组合网格与噪声对照双适配器与同编码器对照输入空间地图设置能量与杠杆逐帧同路对照复现性核对与协议细节

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.36942v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单矩阵无堆叠适配在LibriSpeech上达2.98%/7.31% WER，低于同口径原生解码器4.05%/8.36%，并附五档归一化直接消融对照。

- 核心优势：闭式最小二乘加目标半径标量零梯度移植保留77.48% PIQA，跨宽度仍达76.82%，随机正交对照跌至机遇水平。

- 核心优势：同适配器软提示桥接达3.22%/7.53%可用，而113组词表文本桥628167条中0.00%低于50% WER，确立清晰失效边界。

- 主要短板：每配置仅单一种子且多主机运行可移动3项PIQA，词汇移植仅单个目标模型，桥接与映射仅Gemma-2到Gemma-3一对，泛化受限。

- 主要短板：Muon对比AdamW仅单一种子且分处不同主机、权重衰减设置不同，test-other仅3低1平2高，优化器结论证据较弱。

- 主要短板：论文未提供延迟或吞吐实测，也未做人工听测，无帧堆叠带来约5倍软token数量的效率含义未经验证。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
