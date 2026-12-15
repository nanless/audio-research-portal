---
title: "End-to-End Motif Discovery for Symbolic Polyphonic Music via Differentiable Label Propagation on Note-Pair Graphs"
date: 2026-12-14
draft: false
description: "针对符号多声部动机发现的嵌套划分难题，本文以可学习的音符对亲和矩阵统一训练与推理，将建立层 F1 从 0.676 提升至 0.732、三层 F1 从 0.273 提升至 0.286，并把每首出现数从 1181.1 压至 105.1，代价是召回与音符级精度略降且结论限于贝多芬风格内。"
tags: ["图神经网络", "音乐", "音乐结构分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可微标签传播如何端到端压缩动机发现的过度生成"
paper_digest_original_title: "End-to-End Motif Discovery for Symbolic Polyphonic Music via Differentiable Label Propagation on Note-Pair Graphs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-246"
paper_digest_workbench_source_sha256: "359ec8b8d4514da1cceb1d60cc5f2c44e33982e04857865295535cee7cc57b0c"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_246.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Da1sRYCYyp_lRLbtZbUuU_JF3nkHIWoR&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐结构分析"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对符号多声部动机发现的嵌套划分难题，本文以可学习的音符对亲和矩阵统一训练与推理，将建立层 F1 从 0.676 提升至 0.732、三层 F1 从 0.273 提升至 0.286，并把每首出现数从 1181.1 压至 105.1，代价是召回与音符级精度略降且结论限于贝多芬风格内。"
paper_digest_reader_sections: [{"heading":"嵌套划分难题与固定几何搜索的过度生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享亲和矩阵的训练推理双路径总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"类型化局部图、关系卷积与成对亲和打分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"种子保持传播与七项损失的联合训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"精度提升、数量压缩与结构误差分解","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单作曲家边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Graduate School of Engineering, Kyoto University, Japan"],"name":"Raynaldi Lalang"},{"affiliations":["Graduate School of Engineering, Kyoto University, Japan"],"name":"Kazuyoshi Yoshii"}]
paper_digest_abstract_sha256: "417ac0e3b6d69fb9dc4daf701e5d4017f2fa254004c27538d7891606a729ffae"
paper_digest_sidecars: {"citation.bib":{"sha256":"1078ab1c60b4a2290aca8c91bacc33c1ed33237c9f9b161f40b87199f8d0522f","url":"/audio-research-portal/client/papers/2026-12-14/conference-1bbfadf2765fdf5ee6259b00/citation.bib"},"citation.json":{"sha256":"6ac3a0eaa89852169cba787f66c37f8ca56e54ab36c355d73c4276f9847ca9b6","url":"/audio-research-portal/client/papers/2026-12-14/conference-1bbfadf2765fdf5ee6259b00/citation.json"},"citation.ris":{"sha256":"310a227fa9122ea6a649fa211451ccf302760c92fd56186863ad24a9c9196852","url":"/audio-research-portal/client/papers/2026-12-14/conference-1bbfadf2765fdf5ee6259b00/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0d1e6122509b32dcb193857e95341e425e338f9b0b0cf3daee6eeace2827b081","url":"/audio-research-portal/client/papers/2026-12-14/conference-1bbfadf2765fdf5ee6259b00/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-246"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_246.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Da1sRYCYyp_lRLbtZbUuU_JF3nkHIWoR&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8534f4592b2383bad769502b5e0ac9013d4aa8015573b4141978817bfbdb86a5"
paper_digest_api_reader_plan_sha256: "bc33db5bbecd05315ead8d598fa4e5008c5683f3c26feae3c27c4c8993dbad90"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "39386e6e48f934a4ad9064359daed37d25a8ba09aba7f0725b9f87dac26c05a4"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "73ee358a9020c5a46eaee19d474ff85a7958f7a3e1a229b53194e68b312f995b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "14cc2d336e2b07aa65faf05d0cd217ada57a9aa7e9ce523e52b7cf6776e58a10"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fa10c82eb1f85ebd98ef33ebfccd5b03888aa7e53d851277d837c36beb9decaa"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.gnn","label":"图神经网络"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"}]
paper_digest_primary_method: "图神经网络"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 可微标签传播如何端到端压缩动机发现的过度生成

> 英文题目：*End-to-End Motif Discovery for Symbolic Polyphonic Music via Differentiable Label Propagation on Note-Pair Graphs*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-246`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_246.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Da1sRYCYyp_lRLbtZbUuU_JF3nkHIWoR&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Raynaldi Lalang：Graduate School of Engineering, Kyoto University, Japan
- Kazuyoshi Yoshii：Graduate School of Engineering, Kyoto University, Japan

## 📌 核心摘要

**问题与瓶颈：** 符号复调动机发现要求从一首含 N 个音符的乐谱中输出嵌套划分，输入为带 onset、音高、时值与谱面位置的音符序列，输出为动机音符二分类标签、动机音集合到出现 O1 到 OK 的划分，以及出现到动机类型的二次分组。已有参考路线 CSA-MNID 先用 MidiBERT 类动机音符识别过滤音符，再用固定公共结构几何搜索枚举、剪枝与聚类，两阶段分别优化。作者复现显示该路线平均每首预测 31.812 个动机类型与 1181.125 个出现，而真值仅为 8.219 个与 154.500 个，摘要一位小数写作 1181.1、105.1 与 154.5 属舍入差异。固定关系为覆盖变体不得不放宽，从而产生大量冗余候选，且出现恢复或类型分组损失无法改变分组方式。

**核心思路与方法架构：** 与最接近基线的实质增量是保留音符级监督而把固定几何关系替换为可学习的音符对亲和度，用同一矩阵 A 统一训练与推理。音符先经预训练 MidiBERT-Piano 编码器得到初始表示，再经关系图卷积 backbone 融合同同时、邻近与交叠三类邻居上下文得到 hi，动机音符头输出属于任一动机的概率 mi，候选对特征拼接 hi、hj、逐元乘积与时间音高差并经 MLP 与 Sigmoid 得到同属一次出现的亲和度，非图边位置填零。训练时亲和度经松弛 Bernoulli 采样并以 mi 门控后行归一为转移矩阵 T，经 \(M^{(t+1)} = \alpha S + (1-\alpha)M^{(t)}T\) 传播得到软成员与软出现嵌入，推理时关闭松弛并以门控亲和度阈值求连通分支，再经数量、跨度与密度过滤得到硬出现，硬均值池化后按乐曲独立拟合对角协方差高斯混合模型并以贝叶斯信息准则选 Q。

**关键实验与核心代价：** 在 BPS-motif 五折按乐曲划分评测中，LP-CC 相对复现 CSA-MNID 的 establishment F1 从 0.676 变为 0.732，three-layer F1 从 0.273 变为 0.286，平均每首出现数从 1181.125 变为 105.095，仍低于真值 154.500。LP-CC 加出现补全后平均每首出现数为 133.405，更接近真值，作者报告其获得最高出现精确率与最低聚类混杂度，但 three-layer 召回提升的同时 three-layer F1 未超过 LP-CC，LP-CC 保持最高 three-layer F1 与精度。结构指标显示 LP-CC 分裂度从 6.917 变为 1.882，混杂度从 3.967 变为 2.779，补全后混杂度进一步降至 2.673 但分裂度略升至 2.133。代价是 CSA-MNID 在三层召回与音符级 MNID F1 上仍更高，本文以音符召回损失换取结构精度，且原文未披露训练推理硬件耗时与实时因子。

**适用边界与深读导览：** 结论成立前提是单作曲家单乐器语料内的风格一致性，按乐曲分折不能排除贝多芬式惯例被亲和度编码，作者明确将其定为风格内结果，未覆盖跨作曲家、跨编制与更广基线比较。解码分位数阈值、高斯混合分支范围与过滤阈值等复现细节未给出具体界限。深读时值得核查同一亲和度如何同时支撑局部出现连通与全局类型聚类，以及保守解码加补全在召回与冗余之间的权衡是否稳定。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/raylalang/graph-motif-discovery> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 嵌套划分难题与固定几何搜索的过度生成

调性音乐中的动机是短小而可辨识的音符序列，会在节奏、旋律与和声变化下反复出现。对于一首含 \(N\) 个音符的乐曲，发现任务不是二分类音符标注，也不是无约束枚举，而是嵌套划分。模型需先选出动机音符集合，再将其划分为出现 \(O_{1}\) 至 \(O_{K}\)，最后把出现归并为动机类型。评测沿用建立层、出现层与三层指标，分别考察类型是否找对、出现是否找全，以及音符内容、边界与分组是否彼此一致。数据集采用贝多芬 32 首钢琴奏鸣曲第一乐章，带有音符、出现与类型三层标注。

参考方法是复现的 CSA-MNID 方法，即通用结构算法结合基于 MidiBERT 的动机音符识别。分类器先滤除非动机音符，几何搜索再用固定通用结构关系枚举、剪枝与聚类。两段分别优化，分类器的漏检会在搜索前丢掉主题音符，误检则扩大候选集，而出现恢复或类型分组的损失无法改变分组方式、切分位置与候选数量。复现中该方法平均每首预测 31.8 类动机与 1181.1 个出现，而参考标注仅为 8.2 类与 154.5 个出现，呈现典型过度生成。

#### 从单音符标签到音符对亲和

本文主张学习音符对亲和度，而非仅学习单音符标签。出现编号本身任意且数量随乐曲变化，但同出现链接即可定义划分，无需命名簇，也不必预设出现长度。亲和矩阵 \(A\) 取值于 0 至 1 区间，强链接连接同一出现内的主题音符，弱链接把装饰或无关音符隔离开。当链接一致时，连通分支恢复的出现大小完全由学习到的图决定，时间跨度亦随预测自然形成。

为使每对打分带有音乐上下文，方法先把同时、邻近与交叠关系编码进图结构，分别对应纵向和声、横向旋律节奏上下文与持续音。每个音符先聚合来自同时、附近与交叠音符的信息，再计算对分数，因此分数反映局部语境，而非两个孤立音符的比较。这种设计避免对全部 \(N\) 平方对枚举，也剔除大量明显无关的远距离对，同时保持图稀疏。

#### 不连续解码与训练推理分工

难点在于从 \(A\) 到最终分组的映射不连续。翻转一条边就可能合并两个出现、劈开一个出现，或改变动机簇数。普通音符分类看不到这类结构误差，标准可微池化也不适用，因为出现数逐首变化，训练时出现与标注音符集绑定，而测试解码没有种子可用。因此局部出现分组与整首类型划分必须共享同一套对亲和度，并让上下文感知的图主干先把关系编码进每对打分。

训练时标注出现提供软隶属种子，经由行归一化的学习图传播，形成测试时连通分支应恢复的软版本。推理时同一亲和度经门控与阈值处理后进入确定性连通分支解码，再对出现嵌入做聚类得到动机类型。同一对象在训练与推理时输出形态不同，但亲和度始终是唯一学习目标。摘要报告的改进为建立层 F1 值从 0.676 升至 0.732，三层 F1 值从 0.273 升至 0.286，平均每首出现数从 1181.1 降至 105.1。

两种评测变体共享同一主干与训练目标。记为 LP-CC 的变体表示标签传播训练结合连通分支解码，附加出现补全的变体则在初次解码之后，为未被覆盖的高置信度动机音符计算贴附分数并补入相应出现。音符初始表示来自预训练的 MidiBERT 钢琴编码器，再经关系图卷积主干细化，使每对亲和度都带有同时与邻近语境。

训练中的单步传播可写为种子锚定与图扩散之和。种子矩阵 \(S\) 的每行在所属标注出现上均匀分布，转移矩阵 \(T\) 由亲和度加自环后行归一化得到，则下一步隶属度 \(M\) 为旧隶属沿学习边扩散后再与种子加权混合。重启项将每行锚定在标注出现上，扩散项沿学习边搬运隶属质量，四步迭代后已接近不动点，从而使出现重建与共隶属损失可微地传回亲和度打分器。

### 共享亲和矩阵的训练推理双路径总览

下面流程图是理解全文的关键，它把共享亲和矩阵画成上下游分叉，上路为图编码与亲和计算，下路左侧为训练软传播，中间为推理硬解码，右侧为动机分组与钢琴卷帘示意，请先沿箭头方向通读一次。

[![原论文 Figure 1：Overview of the proposed method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/87abbc0ce657/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/87abbc0ce657/figure-1.png)

*论文图 1：训练与推理双路径总览：符号音符经图表示与编码得到亲和矩阵，训练走软隶属传播，推理走连通分支解码后做动机分组（原论文 Figure 1）。*

左上符号乐谱经图表示模块变为右上带色边的小图，圆圈为音符节点，红、绿、蓝边分别对应同时、邻近与交叠等局部关系。同时乐谱经音符编码器得到初始编码 \(H^{(0)}\)，其形状为 \(N\) 行乘特征维数，再与图结构一起送入 GNN 得到精炼嵌入 \(H\)，形状仍为 \(N\) 行乘特征维数。嵌入送入成对亲和与 MNID 模块，输出对称稀疏亲和矩阵 \(A\)，形状为 \(N\) 行乘 \(N\) 列，仅在候选边上有非零值。

从 \(A\) 向下出现分叉，实线为训练，虚线为推理。训练侧经软出现隶属得到 \(M\)，其形状为 \(K\) 行乘 \(N\) 列，每行是对应标注出现的概率分布，再经软隶属矩阵得到出现嵌入。推理侧经出现解码得到 \(\hat{O}_{1}\) 至 \(\hat{O}_{\hat{K}}\)，经连通分支得到硬音符集，再平均池化为出现嵌入。两路出现嵌入最终都指向右侧动机分组，右下橙灰色块示意三次重复的 A 段与 E 段材料如何被切分为出现。

以一首含 \(N\) 为 800 个音符的乐曲为例，设标注出现数 \(K\) 为 12，则种子矩阵 \(S\) 为 12 行乘 800 列，每行在所属出现音符上取 \(1 / |O_{k}|\)。传播后软隶属 \(M\) 同为 12 行乘 800 列，每行仍为分布，加权池化后得到 12 个出现向量 \(z_{k}\)。推理时若阈值保留 105 条边，连通分支可能给出 10 个硬出现，再经 GMM 聚为 7 类。训练输出软分布用于求梯度，推理输出硬集合用于评测，但两者共用同一套 \(A\)，这正是端到端含义。

### 类型化局部图、关系卷积与成对亲和打分

每首乐曲被建为类型化局部音符图 \(G\)，顶点为音符，边按同时、有限窗内时间邻近与时间交叠连接。这种设计抓住纵向和声、横向旋律节奏上下文与持续音，同时保持稀疏。候选无序对集合 \(C\) 仅取自图边，这是控制计算量的关键，避免对全部 \(N\) 平方对枚举，也剔除大量明显无关的远距离对。3 种边类型分工不同，同时边刻画共时和声，邻近边刻画旋律进行，交叠边刻画持续音保持。

每个音符先经预训练 MidiBERT-Piano 编码器得到初始表示 \(h^{(0)}_{i}\)，所有下游头共享该表示。给定关系邻域 \(N_{r}(i)\)，关系图卷积按邻域平均聚合各关系信息，再与自变换相加后经非线性更新，空邻域贡献为零。堆叠 \(L\) 层后记最终表示为 \(h_{i}\)，其维度记为 \(d\)，原文未披露具体取值。此时每对打分已带局部音乐上下文，而非两个孤立音符的比较，为后续亲和学习提供基础。

#### 动机音符概率与音符对亲和

动机音符识别头输出动机音符概率 \(m_{i}\)，取值于 0 至 1 区间，估计该音符是否属于任一出现。该概率复用于三处，一是训练时对亲和度的门控，二是软出现嵌入加权时的权重，三是补全阶段判断未覆盖音符是否值得回填。高置信动机音符在池化与回填中占更大比重，低置信音符则被抑制，从而把单音符证据与结构分组联系起来。

对候选对 \((i, j)\)，特征拼接 \(h_{i}\)、\(h_{j}\)、逐元乘积、起音差绝对值经中位间隙 \(q\) 归一化、音高差绝对值经常数 \(s_{p}\) 归一化，以及同起音指示。亲和度为多层感知机后接逻辑斯蒂函数，解释为是否同属一次出现的软分数，对称写入 \(A\)，其余位置为零。训练时对数几率先经松弛伯努利估计再受 \(m_{i}\) 门控写入，以保持对打分器的可微，测试时松弛关闭。

#### 自适应阈值解码与补全回填

测试时先按门控亲和 \(A^{dec}_{ij}\) 加权，门强度由 \(\alpha_{dec}\) 控制。再按分位数规则在首内自适应取阈值 \(\tau_{occ}\)，保留满足 \(A^{dec}_{ij} \geq \tau_{occ}\) 的边，等于阈值时亦保留，再跑连通分支并按最小音符数、有界时间跨度与音符密度过滤，即为 LP-CC 方法。分位数规则使阈值随每首分数分布自适应，过滤器剔除不合理分支，保证出现大小由图决定而非预设长度。

第二变体对未覆盖高置信动机音符按附着分回填。对未分配音符 \(i\) 与已解码出现 \(\hat{O}_{k}\)，附着分取该音符到出现内所有音符门控亲和的最大值。当动机概率与附着分同时超过各自阈值，且扩大后出现仍通过过滤器时，才把音符并入对应出现。解码得到的出现再经平均池化得到嵌入，按首独立拟合对角协方差高斯混合模型，成分数在有界范围内按贝叶斯信息准则选择，不依赖固定全局动机表。

### 种子保持传播与七项损失的联合训练

每首乐曲先建成类型化局部音符图，顶点为音符，边只连同时发声、时域邻近与时域交叠三类关系，分别对应纵向和声、旋律节奏上下文与持续音，保持稀疏。每音符先经预训练钢琴编码器得到初始表示，再经关系图卷积逐层聚合各关系邻域，空邻域贡献为零，使对分数带有局部音乐上下文，而非只看两个孤立音符。下游两头共享该表示，一头做动机音符判断，一头做对亲和打分。

动机音符头输出每个音符属于任一出现的概率，记为门控与软池化权重，也用于补全。候选对集合只取图边中的无序对，避免全量平方枚举并去掉大量明显无关远距离对。对每个候选对拼接两端表示、逐元乘积、经中位发声间隔归一化的发声时间差、音高差与同时发声指示，再经多层感知机加逻辑斯蒂函数得到同属一个出现的亲和分量，对称写入矩阵，其余位置为零，只视为亲和而不作校准概率。

#### 种子传播与软嵌入

训练时每首按标注出现构造种子矩阵 \(S\)，行为 \(K\) 行，列为 \(N\) 列，若音符 \(i\) 属于 \(O_{k}\) 则取 \(1 / |O_{k}|\)，否则为 0，每行是单个出现的均匀分布。加自环权重 1 后行归一化得行随机转移 \(T\)，每行度和大于 0，归一化恒有定义。传播从 \(M^{(0)} = S\) 出发，按 \(M^{(t+1)} = \alpha S + (1 - \alpha) M^{(t)} T\) 迭代，重启强度 \(\alpha\) 取 0.55，共跑 4 步。偏差每步缩小 \(1 - \alpha\)，4 步后距不动点约 \((1 - 0.55)^{4} \approx 0.041\)，与原文约 0.04 一致。首项锚定标注，次项沿学习边搬运隶属质量。

软出现嵌入 \(z_{k}\) 按 \(M_{ki} m_{i}^{\beta}\) 加权平均 \(h_{i}\) 得到，分母加极小量防零，\(\beta\) 控制动机门权重，动机概率越高影响越大。该向量是测试时硬均值池化的训练对应物，归一化后送入动机对判断与间隔对比损失。梯度经传播链回到亲和打分器，使出现重建与共隶属监督直达音符对分数。类型上 \(S\) 与 \(M\) 为行分布矩阵，\(T\) 为行随机矩阵，\(z_{k}\) 为向量，去向均为三层损失。

#### 解码分组与损失分工

推理时关闭训练松弛，先以动机概率门控亲和得 \(A^{dec}\)，再按首内分位数定阈值保留大于等于阈值的边，等于阈值不丢弃，随后求连通分支并按最少音符数、有界时间跨度与音符密度过滤，记为 LP-CC。补全变体对首轮未覆盖音符计算到各已解码出现的最强附着分，即到该出现内最大门控亲和，仅当动机概率与附着分同时达到阈值且扩展后仍通过过滤才并入，补回保守解码漏掉的成员。

动机分组对硬嵌入先均值池化再归一化，按首独立拟合对角协方差高斯混合模型，成分数在有界范围按贝叶斯信息准则选择，从不依赖全局固定标签表。前者定边界，后者定类型，前者为局部成块，后者为整首融合，而非跨首检索固定标签。总损失为 7 项加权和，权重依次取 1、1、1、1、0.1、0.25 与 0.2，对比间隔取 0.6，涵盖类别平衡对亲和、逐行重建、共隶属分组、归一化软嵌入间隔对比、加权音符判断、动机对判断与覆盖维持。原文仅说明初始表示来自预训练编码器，未披露该编码器是否冻结，也未披露优化器与批大小，不得按惯例补充。

### 精度提升、数量压缩与结构误差分解

评测用 BPS-motif 数据集，含贝多芬 32 首钢琴奏鸣曲第一乐章，BPSD 乐谱版本，共 263 类动机与 4944 个出现。划分为 01 至 07、08 至 14、15 至 20、21 至 26、27 至 32 共 5 折。基线为同划分、同预处理与同评测代码下的复现值，而非引用原论文数字。每个变体只报一个工作点，LP-CC 按留出折三层 F1 选择，补全版按结合建立层、出现层、三层、MNID F1 与重叠 F1 至少 0.4 匹配占比的覆盖敏感分数选择，其余超参跨折固定。结构度量中碎裂度越低越好，簇杂质越低越好，每首出现数以接近参考为好。

下表把摘要中连续原句报告的核心数字整理为精简对照，便于一次看清精度提升与数量压缩的对应关系，列名沿用原文指标含义。

| 方法 | 建立层 F1 | 三层 F1 | 每首出现数 |
| --- | --- | --- | --- |
| CSA-MNID | 0.676 | 0.273 | 1181.1 |
| 本文方法 | 0.732 | 0.286 | 105.1 |
| 参考标注 | – | – | 154.5 |

表中建立层 F1 从 0.676 升至 0.732，三层 F1 从 0.273 升至 0.286，每首出现数从 1181.1 压至 105.1，参考为 154.5。按原文算一步，若标注出现 \(O\) 有 10 个音符，预测 \(\hat{O}\) 有 8 个音符，交集 6 个，则重叠 F1 为 \(2 \times 6 / (10 + 8) \approx 0.667\)，因 0.667 \(\geq\) 0.4 且等于阈值时亦算匹配，故继承最佳匹配标签，否则记为未匹配。碎裂度是对已匹配动机标签取宏平均，杂质则按簇内已匹配出现数加权，两者口径不同。每首计数为逐首平均，F1 为跨折汇总，须分开理解。基线三层与各层召回更高，MNID F1 亦最高，说明密集候选换覆盖但稀释精度。

补全版每首出现数为 133.4，更接近参考，且出现精度最高、杂质最低，但三层 F1 未超过 LP-CC，三层精度亦以 LP-CC 最高。重解码分位数从 0.90 降至 0.70 时，音符级 MNID 召回从 0.60 升至 0.68，而碎裂度、杂质与出现数基本持平，建立层精度从 0.78 降至 0.71，说明召回部分可免重训挽回。消融在同工作点确认各部件，去掉标签传播损失后三层 F1 从 0.286 回落至 0.273，去掉图主干降至 0.239，去掉解码时 MNID 门降至 0.238。未胜出项同样明确，基线保持各层召回与音符级精度优势，补全未带来三层 F1 新高，欠覆盖仍是主要失效。

### 单作曲家边界、未验证条件与复现前提

全部结论限于单作曲家、单乐器语料，即唯一带此类音符、出现与类型三层标注的多声部数据集，含 32 首奏鸣曲第一乐章的 263 类动机与 4944 个出现。五折按乐章划分，依次为 01 至 07、08 至 14、15 至 20、21 至 26 与 27 至 32 首，其余超参与阈值跨折固定。折划分隔开乐章，但无法排除风格泄漏，学习到的亲和可能部分编码贝多芬式惯例，因此增益应理解为风格内结果，未验证跨作曲家泛化。

工程上每首独立拟合混合模型并按准则选成分数，阈值按首内分位数自适应，过滤器剔除不合理分支。原文未披露训练硬件、优化器、批大小、推理延迟、实时率 (RTF) 与显存，流式分块等部署条件亦未验证。评测未报告方差与置信区间，无人工听测对照，符号任务不涉及听感，案例仅展示第 5 奏鸣曲 86 至 101 小节，对照方法大框合并不同乐思，本文方法更干净但欠覆盖。

#### 复现前提与参数沿用

复现前提需区分三件事，代码当前可用，仓库提供安装与推理说明但文档完整性为部分，权重是否提供下载与系统能否直接运行在所给材料中未见明确证据，须以仓库现状为准。附录方面，所给材料未见附录。对照方法采用同划分、同预处理与同评测代码下的复现值，而非引用原论文报告值，避免跨条件比较。

超参与阈值须沿用原文，重叠阈值取 0.4，传播步数取 4，重启强度取 0.55，自环权重取 1，对比间隔取 0.6，损失权重依次取 1、1、1、1、0.1、0.25 与 0.2，缺失的温度等超参不得按惯例补充。每种变体只报一个工作点，LP-CC 在留出折上按三层 F1 选点，带补全变体按兼顾建立、出现、三层、音符判断与覆盖率的固定分数选点，其中覆盖指有预测匹配的标注出现占比，匹配要求重叠 F1 达到 0.4，其余超参跨折固定。

训练与推理的方向差异须保留，训练用软传播使出现重建、共隶属与类型对损失可微，推理用确定性连通分支产生硬音符集。检索与融合亦须区分，成分数选择与出现嵌入聚类属于首内融合，而非跨首检索固定标签。比较符与阈值相等时的动作须与原文一致，附着与解码均在大于等于阈值时保留，等于阈值不丢弃。

#### 选型建议与未来方向

选型建议是，若目标是干净可用的动机划分，优先采用 LP-CC 并在推理时调分位数权衡召回与精度，若需补回漏检再开补全并检查杂质是否上升。按原文重解码试验，分位数从 0.90 调低至 0.70 时，音符召回从 0.60 升至 0.68，碎裂度、杂质与出现数基本平稳，而建立层精度从 0.78 降至 0.71，说明召回可在不重训下部分恢复，但须按应用对漏检与误检的容忍度定点。跨风格部署前应先在新风格标注上重估碎裂度与杂质，而非直接沿用阈值。

未来工作指向无过度生成的覆盖恢复、跨作曲家评测与更广对照比较。覆盖恢复需在不扩大候选池的前提下补回弱证据音符，跨作曲家评测需检验亲和对新风格惯例的适应性，更广比较需纳入近年表征学习与图谱排序方法。当前证据仅支撑风格内更小更干净的划分，尚未证明跨风格稳定性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号多声部音符序列，无采样率与帧率，图边为同时、邻近与交叠，初始表示来自 MidiBERT-Piano，亲和矩阵稀疏，解码阈值按首内分位数自适应，原文未披露采样率与实时率
- **训练与评测数据**：BPS-motif 数据集，贝多芬 32 首钢琴奏鸣曲第一乐章，BPSD 乐谱版本，共 263 类动机与 4944 个出现，划分为 01 至 07、08 至 14、15 至 20、21 至 26、27 至 32 共 5 折
- **算力与训练耗时**：原文未披露训练硬件型号、数量、步数与耗时
- **核心超参数与配置**：传播步数取 4，重启强度取 0.55，自环权重取 1，损失权重取 1、1、1、1、0.1、0.25 与 0.2，对比间隔取 0.6，重叠阈值取 0.4，解码分位数为 0.90 至 0.70，优化器与批大小原文未披露
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与显存，每首出现数从 1181.1 压至 105.1，补全版为 133.4，参考为 154.5，解码为阈值连通分支加按首高斯混合
- **开源产物与协议状态**：作者代码当前可用，已公开于作者仓库，文档完整性为部分，覆盖安装与推理，权重下载与直接运行状态以仓库现状为准，所给材料未见演示链接
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LP-CC 将 establishment F1 从 0.676 提升至 0.732 且 three-layer F1 从 0.273 提升至 0.286，分裂度从 6.917 降至 1.882 且出现数大幅下降。

- 核心优势：去掉标签传播损失后 three-layer F1 从 0.286 回落至 0.273 基线水平，去图 backbone 与去解码门控分别降至 0.239 与 0.238，直接消融支撑因果。

- 主要短板：CSA-MNID 在三层召回与音符级 MNID F1 上仍更高，LP-CC 以召回损失换取结构精度且补全后 three-layer F1 仍未超过 LP-CC。

- 主要短板：仅单作曲家单乐器语料按乐曲分折不能排除风格泄漏，增益为风格内结果且未覆盖跨作曲家与更广基线比较。

- 主要短板：解码分位数上下界、过滤阈值、GMM 分支范围及 MidiBERT 冻结状态与训练硬件耗时等关键复现细节缺失较多。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
