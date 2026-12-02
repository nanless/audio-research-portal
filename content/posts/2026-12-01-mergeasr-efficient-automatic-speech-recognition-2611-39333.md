---
title: "MergeASR: Efficient Automatic Speech Recognition with Lightweight Cache-Based Token Merging"
date: 2026-12-01
draft: false
tags: [语音识别, 聚类与类别匹配, 硬件系统设计与验证, 流式处理]
categories: [论文速递]
description: "针对 Whisper 类模型中 1,500 个声学令牌带来的稠密计算与流式重复开销，MergeASR 以编码器逐层匹配加解码器首层复用、两槽缓存在线匹配与轻量合并引擎实现免重训压缩，在自研加速器上取得平均离线 1.32 倍与流式 1.40 倍加速、Medium 流式运算量减少 41.75% 的同时，付出流式平均 0.51 至 1.27 个百分点准确率损失及 Base 离线大幅下降的代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39333"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MergeASR 以缓存合并降低声学令牌计算量的实时转写加速"
paper_digest_original_title: "MergeASR: Efficient Automatic Speech Recognition with Lightweight Cache-Based Token Merging"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39333v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39333v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39333v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"method","id":"method.hardware-system-design","label":"硬件系统设计与验证"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "聚类与类别匹配"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对 Whisper 类模型中 1,500 个声学令牌带来的稠密计算与流式重复开销，MergeASR 以编码器逐层匹配加解码器首层复用、两槽缓存在线匹配与轻量合并引擎实现免重训压缩，在自研加速器上取得平均离线 1.32 倍与流式 1.40 倍加速、Medium 流式运算量减少 41.75% 的同时，付出流式平均 0.51 至 1.27 个百分点准确率损失及 Base 离线大幅下降的代价。"
paper_digest_reader_sections: [{"heading":"密集声学令牌与流式重复为何推高转写成本","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"编码器逐层匹配与解码器跨层复用的合并总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两槽缓存如何沿时间自适应发现可合并邻帧","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相似度判定的平方化变形与两阶段重叠调度","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"跨模型离线流式评测中的加速与精度保持","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合并位置与匹配复用消融揭示的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Wenhui Ou"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Qiawei Zheng"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Pingcheng Dong"},{"affiliations":["School of Information Technology, Monash University Malaysia, Jalan Lagoon Selatan, 47500 Bandar Sunway, Selangor Darul Ehsan, Malaysia"],"name":"Zhuoyu Wu"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Dongjun Wu"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Yijian Wu"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"Yu Sen To"},{"affiliations":["School of Integrated Circuits, Nanjing University, Suzhou, China"],"name":"Zheng Wang"},{"affiliations":["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong"],"name":"C. Patrick Yue"}]
paper_digest_abstract_sha256: "7ad579293e322d7167326560b1e8fac8f363253de78c8c214a3e247f2989ca2d"
paper_digest_sidecars: {"citation.bib":{"sha256":"1e02c68f3ae4b6f0c378d365a08fd2c0967a630d4c33f16d52bb5403c75c37cc","url":"/audio-research-portal/client/papers/2026-12-01/2611-39333/citation.bib"},"citation.json":{"sha256":"ec02d5c61a5d5447efc657b5c140a25bed645e4fb85bed5675e50311fd3c2207","url":"/audio-research-portal/client/papers/2026-12-01/2611-39333/citation.json"},"citation.ris":{"sha256":"4c61ec2c636279fe1f83efe70f41adf56ac8d5ab1d023f2bcb63d8295d0a253c","url":"/audio-research-portal/client/papers/2026-12-01/2611-39333/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7e828a966030bd0b6d29e93e9f2d596b5eacaa0137290ee5a04535cc2eac57f4","url":"/audio-research-portal/client/papers/2026-12-01/2611-39333/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cfba548c4541d4bf81dd4bbb64c9e5524612209cf3e680d3c647483412fb094a"
paper_digest_api_reader_plan_sha256: "adeb55cc3918cd37279d1c5e4c403663f43b4beeb0f5bc356ed1d813f3026164"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b5314040f99cd3787dd8a7f3f07d661905b17a38d6634239df2fdbc9c5e1005a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "feb99f8e0e9cc1efbf310ac6f955d09dc965ffdb0757fb09a911adcdbbc7af3f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "85e4f4838a8f90cba98419dd97028810583431aa3ea1821e291a6d96fd002f72"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "378c7d92dac7d9b0f987bd4de52d51f437b4bdd97334a1e497e7c63e629b775d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MergeASR 以缓存合并降低声学令牌计算量的实时转写加速

> 英文题目：*[MergeASR: Efficient Automatic Speech Recognition with Lightweight Cache-Based Token Merging](https://arxiv.org/abs/2611.39333v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 7.8/10


## 👥 作者与机构

- Wenhui Ou：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Qiawei Zheng：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Pingcheng Dong：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Zhuoyu Wu：School of Information Technology, Monash University Malaysia, Jalan Lagoon Selatan, 47500 Bandar Sunway, Selangor Darul Ehsan, Malaysia
- Dongjun Wu：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Yijian Wu：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Yu Sen To：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong
- Zheng Wang：School of Integrated Circuits, Nanjing University, Suzhou, China
- C. Patrick Yue：Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon, Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 现代编码器-解码器语音识别以语音波形为输入，以文字转写为输出，Whisper 类模型将每个 30 s 窗口转换为 1500 个声学词元，同一语音上下文的词元数约为大语言模型输入的近 23 倍。编码与预填充阶段均被声学词元上的稠密计算主导，其中编码器多层感知机约占编码延迟的 49.6%，交叉注意力投影约占预填充延迟的 91.9%，伪流式转写将累计音频重复推理，进一步放大开销。逐词元优化难以兼顾效率与质量，激活量化从 16 位降至 4 位或 2 位时延迟收益递减而词错率急剧恶化甚至超过 100%，低秩压缩对小模型更敏感。直接沿用视觉 Transformer 的词元合并会遭遇两重失配，编码器层间相似性快速演变而解码器层间保持稳定，固定窗口无法适应随语音内容变化的局部相似跨度，全局二分匹配则带来 \(O(T^2)\) 量级的比较开销。

**核心思路与方法架构：** 与每层重复匹配或跨层直接复用的基线不同，MergeASR 保留免训练合并的总体框架，将增量集中在部件感知策略、时序缓存匹配与专用硬件引擎。沿单条样本追踪，1500 个有序词元进入编码器后，每层对注意力头平均后的键向量计算余弦相似度并分组，组内词元按合并公式压缩为代表词元，多层感知机仅处理 M 个代表而非 T 个原始词元，输出再复制回原位置以恢复时序对齐。编码器每层独立匹配以保留演变中的声学细节，解码器仅在首层匹配并复用分组压缩各层交叉注意力的键与值。匹配采用容量为 2 表项的最近最少使用缓存，每个新词元至多比较 2 次，复杂度为 \(O(T)\)，组中心取首个与最新键向量的平均，代表取到达顺序中部词元，预训练权重全程冻结，仅在推理时合并。INT4 量化键用于相似度计算而稠密计算仍用 INT8，相似度匹配单元、缓存管理单元与合并解合并单元与计算核心流水重叠，支持离线与流式两种约束。

**关键实验与核心代价：** 主评测覆盖离线与流式两种模式，论文摘要报告实时转写获得 1.49× 推理加速且词错率仅增加 0.38 个百分点，该 0.38 个百分点对应流式 LibriSpeech test-other 上 Whisper-Medium 原始 93.05% 与本文方法 92.67% 的准确率差，而同为 1.49× 的部件消融在硬件模拟器上报告为 +0.29 个百分点，原文未解释该口径差异。在流式 test-other 上本文方法低于原始但在压缩方法中占优，同一配置下 MAC 降低率达到 41.75%，高于同表其他可比方法。NPU 模拟器上平均获得离线 1.32× 与流式 1.40× 加速，在 Whisper-Small 上最高达到 1.50×，CPU 流式平均为 1.26×，而 GPU 因逐词元依赖难以并行而多数组合慢于原始基线。消融显示仅合并多层感知机获得 1.37× 加速且词错率增加 0.18 个百分点，优于仅合并自注意力的 1.15× 与 0.26 个百分点，两者联合可达 1.86× 但词错率增加 0.60 个百分点，编码器复用首层匹配将加速限制在 1.31× 至 1.32× 且词错率增加约 0.96 至 0.99 个百分点。匹配键从 16 位降至 4 位时词错率增量从 3.42 个百分点降至 0.38 个百分点且合并率保持 72.61%，降至 2 位则合并率跌至 29.10%，专用引擎使合并开销仅占编码器延迟的 2.23%，面积占比 4.05% 却带来编码器 27.0% 延迟下降与 29.0% 能量节约。

**适用边界与深读导览：** 结论成立依赖于 Whisper 式编码器-解码器结构、批量为 1 与贪心解码、流式 1 s 音频块与每秒音频至多 6 个词元的启发式截断，以及按模型分层经验选取的阈值，未覆盖 Tiny 模型、非 Transformer 架构与多批量并发，也未验证真实芯片部署下的功耗与延迟。评测以词错率导出的准确率与 MAC 降低率为核心指标，未涉及人工主观听测，因转写质量不依赖听感评分。欲深究组划分公式、阈值重写技巧与两级流水调度，可查阅下方方法概述和架构中的公式含义与引擎数据流，以及实验结果中主表与部件消融表的对比与代价分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 密集声学令牌与流式重复为何推高转写成本

现代语音识别常作为大语言模型的前端，把口语转成文本后再做理解与生成。Whisper 类模型把固定 30 秒语音窗经特征提取与下采样转成 1,500 个按时间排列的声学令牌，逐层送入编码器。同一段 20 秒至 30 秒提问转写后仅剩 33 个至 88 个词，送入语言模型时平均约 66 个文本令牌。下图把语音问句、声学转写与语言模型回答串成一条纵向流程，直观呈现声学侧与语义侧的令牌数量落差。

[![原论文 Fig. 1：ASR models process far more tokens per spoken context than LLMs, leading to high computational demand.](https://arxiv.org/html/2611.39333v1/figures/ou1.png)](https://arxiv.org/html/2611.39333v1/figures/ou1.png)

*论文图 1：语音问句经声学转写再送语言模型回答的纵向流程与令牌数量落差示意（原论文 Fig. 1）。*

该示意顶部为波形与两句英文问句，中部浅蓝条标注 1,500 个声学令牌与高计算成本，红色数字强调数量，下部浅蓝条标注平均 66 个文本令牌。左侧红色弯箭头标出约 23 倍令牌差距，表明为相同语音语境，识别侧需处理的序列远长于语言模型输入。这种稠密性是编码器与预填充阶段计算集中的根源，也直接推高边缘部署与云端规模服务的延迟与能耗。

Whisper 推理分为编码、预填充与自回归解码 3 个阶段。编码把 1,500 个令牌送入编码器块得到编码声学序列。预填充把任务提示送入解码器，各层把编码声学序列投影为跨注意力键值并缓存，同时产生首个预测。解码复用缓存的声学键值逐词预测直至结束。Whisper-Medium 实测中，编码器多层感知机约占编码延迟的 49.6%，预填充中跨注意力约占 91.9%，多层感知机与自注意力合计不足 10%，两阶段瓶颈均来自声学令牌的稠密运算。

离线模式一次处理完整话语，而伪流式把连续语音切成 1 秒音频块，每来新块就对累积音频重做编码与预填充，仅输出新增文本并复用历史文本作提示。示例中同一话语在流式下需三次编码与预填充，离线仅需一次，声学计算被数倍放大。逐令牌压缩对此乏力，激活精度从 16 位降至 8 位时词错误率增量以个百分点计几乎为零，再降至 4 位或 2 位时额外延迟缩减以百分比计明显收窄而词错误率可超 100%，低秩压缩率从 0% 增至 45% 时小模型准确率以百分比计更早下降。视觉领域的令牌合并可减序列长度而不丢信息，但直接搬运面临跨层复用与匹配开销的双重矛盾。

### 编码器逐层匹配与解码器跨层复用的合并总览

与最近的视觉合并思路相比，MergeASR 保留无需重训即插即用的总体做法，改动集中在三处。第一，按部件区分匹配复用，编码器每层独立匹配，解码器仅首层匹配后跨层复用。第二，用两槽缓存沿时间顺序在线匹配，替代全局二分匹配与固定窗口。第三，匹配用 4 位量化键，计算仍用 8 位激活，另配专用合并引擎隐藏延迟。评测覆盖 Base、Small、Medium 与 Large 四档，离线与 1 秒块流式两态，批量大小均为 1 并采用贪心解码。下图对照编码器与解码器的匹配走向，是理解全流程的关键。

![原论文 Fig. 5：Component-specific token merging in MergeASR.](/audio-research-portal/images/papers/2611.39333/figure-5-446f82826cfd9039.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 5）

*论文图 5：编码器逐层独立匹配与解码器首层匹配跨层复用的合并走向对照（原论文 Fig. 5）。*

该图上半为编码器逐层匹配，每层从键向量出发经红色箭头产生分组索引，指导合并与解散，层间不共享索引。下半为解码器跨层复用，首层匹配产生共享索引，红色长线直接送往后续各层，灰色 M 框表示不再重复匹配。结合 1 秒输入看，30 秒窗恒产生 1,500 个令牌，形状记为 [1,500, D]，其中 D 具体数值原文未披露。编码器中该序列经自注意力后在多层感知机前被压缩，感知机内部维度按 [1,500, 4 倍 D] 展开，算后解散回全长再进下一层。解码器则压缩跨注意力键值序列，首层分组被后续层直接复用。

\[\widetilde{\boldsymbol{x}}_{m}=\operatorname{Merge}\bigl(\{\boldsymbol{x}_{i}\mid i\in\mathcal{C}_{m}\}\bigr).\]

该式把第 m 组内所有原始令牌集合经合并算子压成一个代表令牌，M 为压缩后组数且不大于原长 T。同一组共享一次稠密运算，直觉是余弦相似度高于阈值的邻近帧多为静音、填充或稳态段，重复计算收益低。极端下阈值过低会把发音差异帧强行同组，导致细节丢失，阈值过高则几乎不合并，加速消失。压缩后序列送入编码器多层感知机或解码器跨注意力，运算量随 M 下降，全程无需更新参数，推理时直接减少乘加次数。

\[\boldsymbol{y}_{i}=\widetilde{\boldsymbol{y}}_{m},\qquad\forall i\in\mathcal{C}_{m}.\]

该式把代表输出复制回组内每个原始位置，恢复长度为 T 的完整布局，保持时间对齐供下一层或注意力使用。直觉是合并省计算，解散保结构，避免把压缩序列直接传给后续层而打乱位置对应。极端下若跳过解散，深层将基于错位序列建模，误差沿层累积。若全组合并为一组，所有位置共享同一输出，转写必然崩溃。MergeASR 全程不训练模型权重，仅在推理时按分组压缩与恢复，编码器重叠匹配与注意力计算，解码器首层后复用索引，流式下每个新块独立重建分组，批量为 1 时延迟隐藏最充分。

### 两槽缓存如何沿时间自适应发现可合并邻帧

声学相似具有时间局部性，第 12 层分析显示相似对多集中在当前令牌附近并连成近似连续区，但跨度随语音内容变化，填充区宽而语音区窄。全局二分匹配需 \(O(T^{2})\) 量级比较，固定窗 w 等于 8 或 16 时窗窄漏合并、窗宽引无关比较。MergeASR 改为沿时间顺序单遍扫描仅与缓存中两个候选组中心比较，每令牌至多两次比较，复杂度为线性 \(O(T)\)。下图分三步展示扫描、中心更新与代表选取，是理解自适应跨度的关键。

![原论文 Fig. 6：Cache-based token matching in MergeASR.](/audio-research-portal/images/papers/2611.39333/figure-6-446f82826cfd9039.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 6）

*论文图 6：沿时间扫描的两槽缓存匹配与首尾键均值及中间代表选取过程（原论文 Fig. 6）。*

顶部三格为步骤 N、N+1 与 N+2，灰底为两槽缓存，黑色箭头为扫描指针。蓝色命中分支表示命中当前缓存组并更新为最近使用，红色未命中分支表示与两组皆不相似则新建组，缓存满时按最近最少使用替换，左绿组在 N+2 时被逐出。左下细节显示中心更新仅用首次命中键与最新命中键求均值，右下显示被逐出组按到达顺序取中间位置令牌为代表，仅保留该代表参与后续稠密运算，其余成员共享其结果。

\[\widehat{\boldsymbol{c}}_{m}=\frac{\boldsymbol{k}_{m}^{\mathrm{first}}+\boldsymbol{k}_{m}^{\mathrm{last}}}{2}.\]

该式把组内首次键与最新键相加除以 2 作为匹配中心，分子为两向量，分母为标量 2。直觉是首键锚定建组时的语音内容末键跟踪漂移后的内容，两者均值兼顾稳定与新鲜，避免只用首键僵化或只用末键漂移。极端下组极大时仍只看两端忽略中间细节，但声学组多为局部连续偏差有限。若退化为全员均值需累加所有成员并拓宽数值位宽硬件代价上升。更新后的中心仅用于后续匹配代表选取另取中间令牌兼顾相似度量与信息保留。

每令牌仅比较两个中心匹配开销随长度线性增长，缓存从 1 增至 2 项时可找回被间隔帧隔开的相似帧合并率微升而词错误率下降，更大缓存则收益平坦且增加存储与比较，2 项足够。原文把每组上限设为 255 个令牌组大小仅需 8 位存储，映射表记录每令牌组号，组大小表记录计数。扫描时按序递减计数计数归零的令牌即为代表合并完成。解码器中该代表索引被跨层复用编码器则每层重建，避免跨层复用引入的过期关联。

### 相似度判定的平方化变形与两阶段重叠调度

硬件由计算核心、令牌合并引擎、片上互连与 DDR 接口组成。计算核心含矩阵乘法单元、向量处理单元、激活与权重缓冲、直接存储访问与 8 位量化解量化单元负责稠密运算。合并引擎含 4 位量化单元、键缓冲、相似度匹配单元、缓存管理单元与合并解散单元键缓冲存量化后的头平均键计算仍用 8 位激活。匹配需判定余弦相似度是否不低于阈值直接实现涉及除法与开方硬件代价高下式给出原始判定目标。

\[\frac{\boldsymbol{k}_{n}^{\mathsf{T}}\boldsymbol{c}_{i}}{\lVert\boldsymbol{k}_{n}\rVert_{2}\lVert\boldsymbol{c}_{i}\rVert_{2}}\geq\tau.\]

该式中分子为当前键与组中心的点积分母为两者二范数乘积比值为余弦相似度阈值为标量 \(\tau\)。直觉是角度越小越应同组阈值控制合并激进程度编码器分层设阈解码器固定为 0.927。极端下阈值接近 1 时几乎无命中加速消失但精度无损阈值过低则无关帧被合并误差在离线长解码中持续放大。命中则加入该组并更新中心未命中则新建组该判定驱动后续缓存替换与分组表更新。

\[\bigl(\boldsymbol{k}_{n}^{\mathsf{T}}\boldsymbol{c}_{i}\bigr)^{2}\geq\tau^{2}\lVert\boldsymbol{k}_{n}\rVert_{2}^{2}\lVert\boldsymbol{c}_{i}\rVert_{2}^{2},\qquad\boldsymbol{k}_{n}^{\mathsf{T}}\boldsymbol{c}_{i}>0.\]

该式把余弦判定平方化并移项左为点积平方右为阈值平方与两平方范数乘积附加点积大于 0 约束以排除反向向量。平方后无需除法与开方两点积单元可并行求点积与范数标量寄存器存范数并合成比较阈值共享比较器按缓存优先级裁决。为解连续键的数据依赖引擎采用两阶段调度第一阶段两单元并行求当前键与两中心的点积判命中第二阶段一单元算更新后中心的范数另一单元算下一键范数并入库匹配与键生成及注意力计算重叠仅占编码器延迟约 2.23%。

缓存管理单元每项存 256 位首次命中键与 256 位中心键各含 64 个 4 位分量加 11 位组索引与 1 位替换标志可覆盖 1,500 组。平均器把首次键与输入键相加右移 1 位因对称量化可直接对量化值运算每次仅多 1 位防溢出生成中心即流向点积单元求范数。合并解散单元用映射表与组大小表记录分组合并时把组大小转为半数并按序扫描选代表解散时复制输出。编码器中代表选取与注意力计算重叠解码器首层后免匹配免选取专用引擎面积仅约 0.33 mm2 占总面积 4.1%。

### 跨模型离线流式评测中的加速与精度保持

评测用 LibriSpeech 英文朗读语料的 test-clean 与 test-other 划分兼顾易与难另用多语言语料中意大利语、葡萄牙语与波兰语测试集检验跨语种泛化。精度以准确率呈现方向为越高越好由 100% 减词错误率换算运算量以 MAC 减少比例呈现越高越好。模型覆盖 Base、Small、Medium 与 Large 四档 Tiny 因转写质量有限被略去。离线一次处理整句流式以 1 秒块经 Simul-Whisper 增量处理批量均为 1 并用贪心解码每秒至多输出 6 个词。硬件含至强金牌 6430 CPU 服务器通用计算硬件、RTX 4090 GPU 并行计算硬件与 1 GHz 自研加速器线性层用 8 位权重量化对比时把投影与重构开销一并计入。

| Setting | Dataset Metric Model | LibriSpeech (test-clean) Accuracy (%)↑ M | LibriSpeech (test-other) Accuracy (%)↑ M | LibriSpeech MAC Reduction (%)↑ M | MLS (test set) Accuracy (%)↑ M |
| --- | --- | --- | --- | --- | --- |
| Offline | Original | 97.12 | 94.09 | 0.00 | 88.60 |
|  | AToM | 96.68 | 93.61 | 24.75 | 87.64 |
|  | AdapTiV | 97.13 | 93.87 | 35.59 | 88.16 |
|  | ToMe | 96.77 | 92.76 | 22.79 | 86.56 |
|  | LiteASR | 97.11 | 93.61 | 20.30 | 87.02 |
|  | Ours | 95.26 | 91.77 | 40.97 | 87.28 |
| Streaming | Original | 97.10 | 93.05 | 0.00 | 86.19 |
|  | AToM | 96.90 | 92.16 | 23.15 | 85.16 |
|  | AdapTiV | 96.94 | 92.33 | 36.97 | 85.52 |
|  | ToMe | 96.59 | 91.27 | 22.98 | 83.47 |
|  | LiteASR | 96.97 | 92.13 | 20.41 | 84.24 |
|  | Ours | 96.96 | 92.67 | 41.75 | 85.61 |

主对比阈值固定解码器取 0.927，ToMe 编码器多层感知机合并比取 50%。精简子表聚焦 Medium 一档原文完整 Table 1 本精简表未列出另含 Base、Small 与 Large 三档。离线下本方法 Medium 准确率为 95.26% 与 91.77% 运算量减少 40.97% 为同列最高。流式下 Medium 准确率为 96.96% 与 92.67% 运算量减少 41.75% 同列最高其中 test-other 与多语言集的 92.67% 与 85.61% 均为受压缩方法中最高。下图对比 4 种匹配策略的合并率与候选相似度是理解缓存优势的关键。

[![原论文 Fig. 7：Comparison of token matching strategies.](https://arxiv.org/html/2611.39333v1/figures/ou7.png)](https://arxiv.org/html/2611.39333v1/figures/ou7.png)

*论文图 7：四种匹配策略在已合并比例与候选平均相似度上的双轴对比（原论文 Fig. 7）。*

该双轴柱状图左轴为已合并令牌比例右轴为候选平均余弦相似度横轴从左至右为分区匹配、固定窗 8、固定窗 16 与本方法。分区匹配合并约 40% 但相似度仅约 0.3 固定窗 8 合并约 65% 且相似度约 0.75 固定窗 16 合并约 68% 但相似度回落至约 0.70 本方法合并约 73% 且相似度约 0.81 两项皆为四者最高。增大窗口虽能多合并却引入更多弱相关候选缓存保留近邻组则兼顾跨度自适应与候选质量。

平均看离线运算量减少 37.36% 流式减少 38.56% 流式 test-clean 与 test-other 相对原始模型平均下降 0.51 个百分点与 1.27 个百分点。离线同句特征贯穿全程合并误差易累积流式每新块刷新特征与分组损失反而更小。加速器上平均离线 1.32 倍、流式 1.40 倍 Small 可达 1.50 倍通用硬件流式平均 1.26 倍但并行计算硬件上迭代匹配的帧间依赖限制并行多数配置慢于原始模型。Base 离线准确率从 94.83% 跌至 84.71%，test-other 从 87.73% 跌至 77.76% 原文未报告方差与置信区间结果为单次贪心解码值。

### 合并位置与匹配复用消融揭示的取舍

消融在 Whisper-Medium 流式与自研模拟器上进行，以词错误率增量与加速比为指标，增量以个百分点计越低越好，加速比以倍数计越高越好。基准为关闭合并的 1.00 倍与 0.00 个百分点，分别考察合并算子位置与匹配复用策略。编码器阈值分层设置，解码器固定为 0.927，主对比外另扫阈值看合并率曲线。下表完整呈现 8 种配置，是归因的核心依据。

| Encoder Operation | Encoder Matching | Decoder Matching | Speedup (×) | ΔWER (pp) |
| --- | --- | --- | --- | --- |
| Off | — | Off | 1.00 | 0.00 |
| SA† | Per-layer | Off | 1.15 | +0.26 |
| SA† + MLP | Per-layer | Off | 1.86 | +0.60 |
| MLP | Per-layer | Off | 1.37 | +0.18 |
| MLP | Reuse‡ | Per-layer | 1.31 | +0.96 |
| MLP | Reuse‡ | Reuse‡ | 1.32 | +0.99 |
| MLP | Per-layer | Per-layer | 1.48 | +0.32 |
| MLP | Per-layer | Reuse‡ | 1.49 | +0.29 |

仅合并自注意力得 1.15 倍与 0.26 个百分点增量，仅合并多层感知机得 1.37 倍与 0.18 个百分点增量，后者数据流更规则且为编码主瓶颈，权衡更优。两者同层共享匹配可达 1.86 倍，但增量升至 0.60 个百分点，深层表示趋同带来额外合并，适合容忍损失的场景。编码器跨层复用首层结果仅得 1.31 倍至 1.32 倍，增量高达 0.96 个百分点至 0.99 个百分点，证实编码器相似性逐层漂移，过期关联不可靠。解码器跨层复用则从 1.48 倍微升至 1.49 倍，增量从 0.32 个百分点降至 0.29 个百分点，相似性稳定使复用成立。

灵敏度研究平均 Base、Small 与 Medium 的仅编码器合并结果。匹配键从 16 位降至 4 位时，相对原始模型的词错误率增量从 3.42 个百分点降至 0.38 个百分点，合并率仍达 72.61%，阈值固定下低位量化使匹配更保守，保住关键帧。进一步从 4 位降至 2 位时，增量以个百分点计继续下降，但合并率跌至 29.10%，相似信息已丢失，故选 4 位。缓存从 1 项增至 2 项时，词错误率增量以个百分点计更低且合并率以百分比计微升，缓存更大时合并率以百分比计几乎不再提升，仅增加存储与比较开销，故保留 2 项足够。

合并率权衡中所有方法仅合并编码器多层感知机并用离线推理，在 LibriSpeech test-other 上平均合并率超 50% 后本方法仍稳定， ToMe 近 50% 处急跌， AdapTiV 在 Large 高比率失准， AToM 在 Base 高比率退化。编码器延迟分解显示并行计算硬件上合并主导延迟，而专用引擎仅占编码器延迟的 2.23%，多层感知机延迟以百分比计降 71.3%，编码器整体加速至 1.38 倍。面积仅增 4.1%，却换来 27.0% 延迟下降，能耗降 29.0%，而合并开销仅 6%。

### 假设边界未验证部署与复现核对

#### 适用前提与部件分工

结论成立依赖多项前提。模型仅验证多语言 Whisper 的 Base 至 Large 四档 Tiny 因质量有限被略去其他编码器解码器或纯编码器结构未验证。输入恒为 30 秒窗补足的 1,500 个令牌流式固定 1 秒块、批量为 1、贪心解码且每秒至多 6 个词不同块长、批量大于 1 或束搜索下的分组稳定性未知。阈值靠经验分层选取解码器取 0.927 缺乏按层特性与延迟精度需求的系统化选取策略换模型与场景需重调。

编码器与解码器分工不同也限制外推。编码器在每一层独立匹配并压缩多层感知机输入输出再恢复完整布局以保留时间对齐解码器仅在首层匹配并复用分组以压缩跨注意力键与值。该安排对应层间相似在编码器快速变化而在解码器保持稳定的观察若换用其他注意力形态或提示结构首层复用是否依然稳定尚未验证。

缓存匹配按时间顺序单遍扫描每次仅与两个最近分组中心比较命中则加入该组并更新为最近使用未命中则新建分组并替换最久未用条目。分组中心取首个键与最新键的平均代表取到达顺序中部令牌。该设计适应相似区间随语音内容伸缩但对静音填充、语种切换与说话人交替等突变能否及时替换缺乏单独度量不同块长与噪声下的分组稳定性仍未知。填充区相似跨度较宽而语音区更局部多变固定窗口易在窄区间浪费比较并在宽区间遗漏可合并令牌这也是原文未采用固定窗口的原因。

#### 评估条件与硬件约束

部署侧多处未覆盖。加速数据来自周期级模拟器与编译器分块优化 1 GHz、8.2 TOPS、1 MB 双缓冲与 51.2 GB/s 带宽为特定配置真机 DDR 行为与工艺偏差可能改变收益。通用硬件与并行计算硬件结果为中位数延迟未给方差与置信区间难例长尾与噪声、口音、重叠语音未单独剖析。离线 Base 大幅下降提示小模型与难例为失效集中区多语言仅测 3 种欧洲语言跨语种泛化仍需更多语种与领域检验。

硬件代价评估同样附带条件。匹配用 4 位键而稠密计算仍用 8 位激活中心更新仅平均两个键并右移一位避免累加全部成员键带来的位宽膨胀。代表选取需待全部分组确定编码器侧与注意力计算重叠解码器首层仍会延迟首次跨注意力。面积与能耗基于特定工艺与存储宏建模编码器能耗降低 29.0% 与合并开销约 6% 的配比随数据搬运与分块策略而变真机表现可能偏移。令牌合并引擎仅占约 4.1% 面积却带来平均约 27.0% 的编码器延迟下降该收益依赖专用匹配与合并单元及与注意力重叠的调度换算到其他面积与带宽配比时需重新评估。

#### 公开情况与工程取舍

复现核对上原文未披露代码、权重、数据公开链接与许可本次资源核查亦未发现可用绑定故不可视为已公开或可直接运行。附录情况原文未披露关键细节需按正文参数重建模拟器与量化流程。工程选型上若目标为实时流式且可接受约 0.3 个百分点增量优先采用编码器多层感知机合并加解码器首层复用与两槽缓存。若追求极限压缩可叠加自注意力合并至 1.86 倍但需预留 0.6 个百分点损失预算。小模型与离线长句应收紧阈值或关闭合并。

离线与流式差异也影响取舍。离线对整句使用同一组声学特征合并误差可能在整个解码中延续流式随每个新音频块刷新特征与分组。原文指出离线可通过收紧阈值缓解损失流式在难例上保留更多精度。评估固定批量为 1 与贪心解码未给出方差与置信区间长尾难例、口音与重叠语音未单独剖析小模型与离线长句仍是高风险组合换场景需重新权衡压缩比例与损失预算。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，固定 30 秒窗产生 1,500 个声学令牌，流式按 1 秒音频块增量处理，编码器示例形状为 1,500 行，特征维度 D 数值原文未披露，多层感知机内部展开为 4 倍 D，前瞻延迟与 RTF 未以标准比值披露仅给加速比
- **训练与评测数据**：无模型训练与权重更新阶段，仅做推理时合并，评测用 LibriSpeech test-clean 与 test-other 英文朗读语料，另用多语言语料中意大利语葡萄牙语与波兰语测试集检验跨语种泛化，Tiny 模型因质量有限被略去
- **算力与训练耗时**：周期级模拟器配置 1 GHz 主频，8.2 TOPS 算力，1 MB 激活缓冲与 1 MB 权重缓冲，51.2 GB/s 带宽向量单元 32 通道，点积单元各 4 通道，对比用 Intel Xeon Gold 6430 CPU 服务器通用计算硬件 32 核与 GeForce RTX 4090 GPU 并行计算硬件，综合以 Design Compiler 在 28 nm 工艺合成
- **核心超参数与配置**：无优化器与学习率，推理用贪心解码，批量为 1 每秒至多 6 个词，编码器分层阈值经验设置，解码器固定 0.927，ToMe 合并比 50%，其余对比方法按原文固定，匹配键 4 位量化，计算用 8 位激活，缓存 2 项，每组上限 255 个令牌
- **推理速度与部署开销**：自研加速器上平均离线 1.32 倍，流式 1.40 倍，Small 可达 1.50 倍，编码器 1.38 倍多层感知机延迟降 71.3%，合并引擎占编码延迟 2.23%，面积 8.06 mm2 中合并引擎占 4.1%，编码器能耗降 29.0% 而合并开销 6%，通用硬件流式平均 1.26 倍，并行计算硬件多数配置慢于原始模型
- **开源产物与协议状态**：原文未披露代码权重数据公开链接与许可，本次资源核查未发现可用绑定，不可视为已公开或可直接运行，重建需按正文参数自研模拟器与评测流程
- **附录与补充材料要点**：原文未披露附录，补充消融证明与许可限制均未提供，失效分析仅见 Base 离线大幅下降与小模型高合并比退化等文字描述

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2611.39333v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：流式Medium上同时实现压缩方法中最高准确率92.67%与最大MAC降低率41.75%，超越AToM等四个可比基线。

- 核心优势：8种合并位置与匹配复用组合的直接部件消融完整支撑编码器逐层匹配与解码器复用策略的有效性。

- 核心优势：基于键值重叠与跨层持久性差异设计O(T)时序缓存匹配与首末键平均中心，专用引擎使合并开销仅占编码器延迟2.23%。

- 主要短板：摘要0.38个百分点与同名1.49×消融配置的+0.29个百分点分属不同统计口径且原文未解释，正文图引用与图注编号存在错位。

- 主要短板：编码器按模型分层经验选取阈值但具体每层数值未披露，滤波器组与模型维度等复现关键参数缺失较多。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
