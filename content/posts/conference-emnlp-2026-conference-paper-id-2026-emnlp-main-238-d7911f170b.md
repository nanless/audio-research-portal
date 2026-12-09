---
title: "Learning to Reason Before Masking for Referring Audio-Visual Segmentation"
date: 2026-12-09
draft: false
description: "本文提出需多步视听语言推理才能定位目标的推理型指代任务与 ReAVS 基准，并给出先编码实体证据再生成推理链后条件解码的 Re2Seg 在总体与跨数据集上提升分割与推理一致性代价是约一成延迟与离线假设。"
tags: ["基准测试", "数据集", "多模态学习", "音视频发声对象分割"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先推理后分割：隐式指代音频视觉分割任务与方法"
paper_digest_original_title: "Learning to Reason Before Masking for Referring Audio-Visual Segmentation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.238"
paper_digest_workbench_source_sha256: "e1d014a3acc430561e2c63d19bb585c4c87223617be7983cf17cd4c7ab6a6bc3"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.238/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.238.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出需多步视听语言推理才能定位目标的推理型指代任务与 ReAVS 基准，并给出先编码实体证据再生成推理链后条件解码的 Re2Seg 在总体与跨数据集上提升分割与推理一致性代价是约一成延迟与离线假设。"
paper_digest_reader_sections: [{"heading":"从直接对应到多步推理：隐式指代为何需要先推理后分割","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先编码证据再推理后解码：Re2Seg 三模块总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"实体槽位与对象令牌如何承接推理与分割","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据筛选留存一半与单轮微调的训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跳数越多下降越陡：总体增益与跨数据集泛化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"实体证据与链监督谁更关键：消融与架构解耦","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"效率只增一成与离线假设：局限复现与选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications"],"name":"Zhixuan Wu"},{"affiliations":["Southeast University"],"name":"Ye Ni"},{"affiliations":["Huaqiao University"],"name":"Yiming Chen"},{"affiliations":["State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications"],"name":"Wenyuan Gu"},{"affiliations":["State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications"],"name":"Bo Cheng"}]
paper_digest_abstract_sha256: "81711e5650b36869cd1101c8e62f7a6788c31e4977b2f6c22bb7560a30f28a78"
paper_digest_sidecars: {"citation.bib":{"sha256":"8bca6e83103f216c9caf9c74df029088f7bc643ca6082b30c51ec36c2805eaad","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7911f170ba1d41006154ece/citation.bib"},"citation.json":{"sha256":"7dd84729f95d463345da86269a1aadbe5ced14c1dab9f6c7e7a1c59938283bf2","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7911f170ba1d41006154ece/citation.json"},"citation.ris":{"sha256":"c559cf44e4fc5dcdf0c399d795e7f695c57b503ab223ffbc63dc9efc2013c42d","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7911f170ba1d41006154ece/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"999a913c07c65af112e398545c11cd4afedf6f9a699b86bc78d3c99c33bbdcc8","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7911f170ba1d41006154ece/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.238"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.238"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.238"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.238/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.238.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9bf4f745678c5784975725b9bb27454701032a30c72a14e0c7b1d59f1d2f27b2"
paper_digest_api_reader_plan_sha256: "b7f42a10714aab34f2e27fa7e814dcf1f856ad7568780036256ad6e306b1f5d5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "88331c138441820beaa3f4797f80d2e50298ea4bfafa504fe0b19dbd85925da2"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "603f13668d73f534a06b365a804294cf89e63b8351eec1106b5def002d53c06b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0940f5b62435706e7a08a769af2215617beac51cc69d53e79e510693462f224c"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "322f739d751f486bcb4a27c7b22ff4c5ebb45f9ee7f40ef06d89d79cd1d33d2c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "e9eb5d18fe2d0b2eed0bac5e8dc9453c1a5ff378102ee968bfddb95d58af335c"
paper_digest_publication_view_derivation_sha256: "0d91b81f7a91316eb2669afeb1f3997d9b4d327735f6458fe763cb221bc68b49"
paper_digest_publication_view_article_sha256: "cf977ae5708b2ef56b0805fe68282f5d383959d99c3d9d3bafbc5a54777d97f1"
---

# 📄 先推理后分割：隐式指代音频视觉分割任务与方法

> 英文题目：*Learning to Reason Before Masking for Referring Audio-Visual Segmentation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.238`
> DOI：`10.18653/v1/2026.emnlp-main.238`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.238/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.238.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhixuan Wu：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications
- Ye Ni：Southeast University
- Yiming Chen：Huaqiao University
- Wenyuan Gu：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications
- Bo Cheng：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications

## 📌 核心摘要

**问题与瓶颈：** 现有指代音频视觉分割多聚焦显式表达，可通过类别、外观、动作或声源对应直接定位，缺乏对隐式指代的多步推理覆盖。本文定义推理型指代音频视觉分割任务，输入为视频序列 V 、同步音频 A 与推理型指代表达 Q ，输出为跨帧二值掩膜序列 M ，要求先从多模态证据推断目标对象再生成掩膜。根本困难在于指代常依赖事件顺序、因果链、社会角色与功能语义，单步跨模态匹配只能捕捉显著对象而无法还原指代意图，且已有基准缺少推理链、推理跳数与模态依赖标注，难以诊断失败来自对象推断、时间定位、音频建模还是掩膜预测。

**核心思路与方法架构：** 与最接近基线 OISA-1B 直接映射全模态特征到分割查询不同，Re2Seg 保留感知与掩膜预测能力，增量为对象中心证据空间、链监督多跳推理与推理条件解码。单条样本沿视频 V 、音频 A 与表达 Q 进入全模态证据编码器，先以可学习实体查询聚合视觉特征得到 Ev ，再经跨模态交叉注意力注入音频特征 Fa 与文本特征 Fq 形成实体证据 Ze ，每个 token 融合外观、时序、声学与语义线索。Ze 经投影进入大语言模型作为候选实体 token ，模型自回归生成推理链 R 与特殊对象 token [OBJ] ，以其隐状态对 Ze 注意加权得到推理感知对象表示 zobj ，再以 zobj 为共享查询与多尺度视觉特征交互并逐帧预测前景概率图。训练使用推理链监督对象推断，推理仅需 V 、 A 与 Q ，感知与预测部件以 OISA-1B 权重初始化，未说明冻结范围。

**关键实验与核心代价：** 在 ReAVS 基准上，以区域相似度 J 与轮廓精度 F 的均值 J &F 、对象一致性 OC 与推理质量分 S 为指标，Re2Seg 的 J 为 51.5 、 F 为 56.2 、 J &F 为 53.9 ，高于 Qwen2.5-Omni-7B 结合 SAM3 的 47.8 、 54.2 与 51.0 ，也高于 OISA-1B 的 47.2 、 53.6 与 50.4 ；OC 为 54.5 、 S 为 3.78 ，高于最强基线的 50.9 与 3.45 ，以及 OISA-1B 的 40.2 与 2.45 。跨数据集上 Re2Seg 在 Ref-AVS 、 OmniAVS 、 MeViS 与 ReVOS 的 J &F 为 59.1 、 41.4 、 44.6 与 47.3 ，均高于 OISA-1B 的 58.0 、 40.7 、 43.8 与 46.7 。关键消融显示去掉推理损失后 J &F 为 49.5 、 OC 为 40.6 、 S 为 2.53 ，去掉实体 token 后 J &F 为 49.8 、 OC 为 41.5 ；表 10 进一步显示在 OISA-1B 上加推理损失仅提升 0.7 、 1.6 与 0.87 ，而同监督下 Re2Seg 比该变体再高 2.8 、 12.7 与 0.46 。代价方面参数量从 1.61B 变为 1.63B ，峰值显存从 16.2 GB 变为 17.3 GB ，单视频时延从 6.58 s 变为 7.31 s 。推理质量采用大语言模型裁判打分，论文未提供人工主观听测或视觉 MOS 对照。

**适用边界与深读导览：** 结论成立依赖离线视频分割设定与人工筛选后的视频池，对象类别与交互模式未覆盖全部真实场景，推理类型与跳数标注存在主观性，高跳数与多模态组合查询下性能仍随跳数下降。ReAVS 含 2261 个视频、 4046 个对象、 49762 条推理型指代表达与等量解释，79.6% 样本需多跳推理，标注一致性 Kappa 为 0.71 至 0.88 ，指代一致 exact agreement 为 0.91 。深读可查第 3 章基准构建与标注管线、第 4 章编码器、推理与解码公式及损失设计、第 5 章与附录 D 的模态分组、跳数细分与效率对照，表 1 中 R2-AVSBench 行原文如此报告为 0,400 ，存在字面疑似笔误原文未解释。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从直接对应到多步推理：隐式指代为何需要先推理后分割

#### 显式对应在事件型指代前为何失效

现有指代音频视觉分割多依赖显式对应，类别、外观、动作或发声位置可以直接定位目标，模型把跨模态匹配当作端到端映射。真实场景的指代表达往往隐式且事件相关，需要在时间累积的视听证据上做多步推断。这种浅层匹配在显著目标上容易成功却无法解释何时何因指代成立。下面的任务对比图把差异摆得很清楚阅读时先看输入是否含音频再看是否有显式推理链。

[![原论文 Figure 1：Comparison of Reasoning Ref-AVS with related referring segmentation tasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51359ab04c16/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51359ab04c16/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：三类指代分割任务对比：视觉推理缺音频，音频分割缺显式链，本文兼具两者（原论文 Figure 1）。*

图中自上而下排列三行。(a) 行输入为视频加推理表达示例询问鲤科鲫属的鱼中间为隐式视觉推理框右侧输出掩码并标注无音频线索、无推理链。(b) 行增加音频波形与发声物体查询中间为全模态分割框右侧标注有音频线索、无显式推理链。(c) 行输入视频、音频与涉及袭击者受害者关系的实体查询中间列出三步推理链右侧同时勾选有音频线索与显式推理链。

#### 三阶段构建如何保证证据可诊断

为了支撑上述推理需求作者构建 ReAVS 基准包含 2,261 个视频、4,046 个对象与 49,762 条推理型指代表达及对应解释。每条样本还带有对象掩码与结构化推理标注覆盖推理类型、跳数、时间依赖与音频依赖。下面的构建流程图展示三阶段如何从原始视频变成可诊断样本阅读时沿箭头看数据从收集到标注再到质检的走向。

[![原论文 Figure 2：Overview of the ReAVS benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c7797e4e7bc8/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c7797e4e7bc8/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 2（出版显示裁切）。

*论文图 2：ReAVS 构建三阶段：视频收集改写多跳标注，人工质检形成闭环（原论文 Figure 2）。*

上栏数据整理汇聚两路来源现有分割集与挑战集经片段抽取对齐得到视频、音频与掩码右侧用问答改写示例把根本原因问题改写为进入危险区的人中间经 GPT-4o 改写并接受人工核验。中下左栏多跳标注列出实体抽取、证据核验、因果推理到定位四步标注借助 GPT-4o 与 SAM3。中下右栏质检从语义有效性漏斗经人工复核、跨字段一致性、歧义难度标注到最终基准不合格样本退回重写或丢弃。

统计显示功能与行为推理占比较高强调角色与动作理解而非外观匹配。79.6% 样本需要多跳推理其中 39.8% 需要三跳及以上。查询模态覆盖文本、语音、图像、声音及其组合文本约占 47% 语音约占 38% 其余组合占比较小。一致性检验中 10 种推理类型为 0.78 跳数加权为 0.71 时间与音频依赖分别为 0.86 与 0.88 最终指代对象精确一致率为 0.91。

### 先编码证据再推理后解码：Re2Seg 三模块总览

Re2Seg 在 OISA-1B 感知与掩码解码权重上继续训练保留全模态特征提取与帧级分割能力新增实体级证据空间与链监督推理。已有方法多把融合特征直接送入解码器隐式完成指代新框架则显式拆分为证据编码、多跳推理与条件解码。训练时推理链提供中间监督推理时仅需视频、音频与表达生成的链条只用于解释不依赖真值。

下面的架构图从左到右贯穿一次完整前向左侧为视频、音频与带图像声音参照的表达接入全模态证据编码器中间为大语言模型多步推理与对象令牌重定位右侧为推理条件解码器与逐帧掩码输出。阅读时先沿主箭头看证据如何变成对象表示再看同一表示如何被所有帧共享以保持时间一致。

[![原论文 Figure 4：Overview of Re2Seg. Re2Seg constructs candidate-entity evidence, performs entity-conditioned…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8ca26ab70500/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8ca26ab70500/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 4（出版显示裁切）。

*论文图 4：Re2Seg 全览：左侧编码实体证据中部推理重定位对象令牌右侧条件解码逐帧分割（原论文 Figure 4）。*

像素显示左侧输入区含视频帧、音频波形与参照图像声音经多模态交叉注意汇入实体证据棕色方块为实体证据白色方块为大语言模型嵌入图例区分视频、实体、音频、声音、图像、文本与证据。中部推理区列出多步符号与对象令牌对象隐状态经注意汇聚得到推理感知的对象表示该表示保留链条历史并经相似度加权选出最相关证据。右侧解码区以该表示为查询与多尺度视觉特征交互逐帧生成掩码同一表示跨帧共享保证语义一致。

形式上任务拆为两阶段记 \(o^*\) 为推断对象 \(M\) 为掩码序列先由视频、音频与表达推断被指对象再以该对象为条件逐帧预测掩码。编码器先用可学习实体槽位聚合视觉线索再拼接声学与语义线索形成实体证据。推理器把证据投影到语言空间做多步比较验证对象令牌隐状态经相似度加权选出最相关证据同一表示共享给所有帧各帧结合自身视觉特征适配外观变化。

### 实体槽位与对象令牌如何承接推理与分割

任务被表述为先推断后分割的两阶段过程第一阶段从视频、同步音频与推理型表达中推断被指对象第二阶段以推断结果为条件预测逐帧二值掩码。这种划分把对象推断与像素定位解耦使隐式表达必须经过多跳证据整合才能进入解码避免由显著目标直接跳到掩码。推理跳数按证据依赖的转移次数界定掩码定位本身不计为一跳只有决定性证据过渡会被保留为有效步骤超过三跳的情形只保留关键过渡以免引入冗余标注。

#### 实体证据组织与链式推断

证据编码器维护一组可学习的实体槽位初始时不绑定固定类别或外部检测器仅作为潜在候选实体的容器。槽位先与视觉编码特征做交叉注意以聚合外观与时间上下文再与声学特征和查询语义拼接后做第二次交叉注意形成实体证据集合。每个证据向量 \(z_{i}\) 融合外观、时间上下文、声音线索与表达语义保留可供核验的中间证据空间而非直接映射为分割查询因而推理器可在解码前比较候选对象。

推理模块把实体证据投影到多模态大语言模型嵌入空间记为 \(H_{e}\) 作为候选对象令牌与表达一同输入。模型把对象推断显式分解为证据定位、候选比较、跨模态验证、关系推理与目标定位等步骤训练时用标注链做自回归监督学习在给定证据与表达时生成链条与对象标记的概率。对象标记 \([OBJ]\) 紧随链条之后其隐状态自然汇总全部推理历史与多模态证据避免直接从表达跳到分割查询。

训练样本同时给出视频、音频、表达、真实掩码序列与标注推理链标注链仅在训练时提供中间监督。每条链条是按序排列的推断步骤覆盖视觉证据、声学证据、时间证据、对象交互或跨模态核验末步必为目标定位并与标注对象标识一致。这种设计使语言侧轨迹与实体证据对齐解码器只接收紧凑对象表示而不直接消费长文本从而把语义推断误差与像素定位误差分开约束。

#### 推断表示转译与掩码生成

解码前用对象标记隐状态 \(h_{obj}\) 对实体证据做注意匹配以可学习相似度计算权重并加权求和得到推理感知的对象表示 \(z_{obj}\)。该表示不再保留冗长文本只保留与推断对象最相关的证据组合起到连接语言推理与像素解码的桥梁作用。同一表示在不同帧之间共享保证语义一致帧级视觉特征则负责适配位置与形变从而兼顾时间稳定与每帧定位精度。

掩码解码器以该对象表示为查询与多尺度视觉特征交叉交互得到每帧掩码嵌入再与稠密像素特征点积并经激活函数得到前景概率图。训练总目标包含像素级交叉熵、区域重叠损失与推理链损失三项加权系数平衡分类稳定、前景不均衡与推理监督。交叉熵逐像素惩罚前景背景错分区域重叠项直接优化区域交叠推理项则约束中间轨迹忠于证据。推理时仅需视频、音频与表达生成的链条可保留用于解释掩码预测只依赖模型推断的对象表示不依赖真实链条标注。

### 数据筛选留存一半与单轮微调的训练配置

训练与评测数据均来自 ReAVS 视频在划分上无重叠避免同一场景同时出现在训练与测试。每个训练样本包含视频、同步音频、推理型表达、真值掩码序列与标注推理链链条仅在训练时提供监督。推理阶段模型只接收视频、音频与表达自行生成链条与对象令牌掩码预测不依赖任何真值链条保证与实际部署条件一致。

标注流程的候选审计能量化筛选严格程度。初始候选共 94,806 条最终保留 49,762 条保留率为 52.49%。其中未经修改直接通过仅 26,450 条占 27.90% 经人工修正后保留 23,312 条占最终基准的 46.85%。下表完整列出保留与 5 类拒绝原因的数量及占比可对照理解何为证据不足与可直接求解。

| Quality-control outcome | Count | Percentage |
| --- | --- | --- |
| Initial candidate expressions | 94,806 | 100.00% |
| Accepted without revision | 26,450 | 27.90% |
| Accepted after manual revision | 23,312 | 24.59% |
| Final retained samples | 49,762 | 52.49% |
| Rejected: directly solvable expression | 11,421 | 12.05% |
| Rejected: insufficient multimodal evidence | 12,854 | 13.56% |
| Rejected: ambiguous referent | 8,648 | 9.12% |
| Rejected: absent/small/occluded object | 6,431 | 6.78% |
| Rejected: cross-field or mask inconsistency | 5,690 | 6.00% |
| Total rejected samples | 45,044 | 47.51% |

拒绝的 45,044 条中证据不足占 28.54% 可直接求解占 25.36% 两者合计占拒绝池的 53.89% 说明过滤压力主要来自是否真正需要推理。指代歧义占 19.20% 目标不可见或过小遮挡占 14.28% 跨字段掩码不一致占 12.63%。总体看 72.10% 初始提议需要实质人工干预反映隐式表达的构造与核验成本远高于显式改写。

模型以 OISA-1B 的多模态感知与掩码预测权重初始化在 ReAVS 上继续训练一个周期全局批量为 16 学习率为 2 × 10^-5 预热比例为 0.03 训练与评测在 4 张 NVIDIA A100 上完成。推理时证据编码器先产生实体证据并投影为候选令牌模型自回归生成推理链与对象令牌再经注意汇聚得到对象表示并逐帧解码生成的文字链可保留用于解释但分割只依赖模型自身推断的表示。

### 跳数越多下降越陡：总体增益与跨数据集泛化

#### 评测口径与总体对比

所有方法在同一划分下评测掩码质量以区域相似度与轮廓准确度的均值衡量前者为交并比后者由边界精确率与召回率调和得到。认知过程另设对象一致性检查链条末端推断的对象类别与编号是否与真值一致以及大语言模型评判的中间步骤质量分。传统分割方法不产生链条只比较掩码分数通用音频大模型外接分割器作为强对照保证比较前提一致。

下面的统计图从左到右依次为推理类型与跳数分布、证据强度与难度分布、不同跳数下的性能曲线与查询模态占比。阅读时先看柱状与饼状的高度与面积再看折线随跳数增加的下降斜率重点比较红色本方法折线与其他灰色折线的相对位置。

[![原论文 Figure 3：Statistical analysis of ReAVS. (a) Reasoning Type vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/22b0001dc9fd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/22b0001dc9fd/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 3（出版显示裁切）。

*论文图 3：ReAVS 分布与跳数曲线：多跳占比高，文本为主，跳数增加分数下降（原论文 Figure 3）。*

像素显示 (a) 行为、社会与功能 3 组柱明显更高且两跳与三跳段高于单跳身份类最低。(b) 环形中外圈中等难度占比最大内圈部分证据占比最大清晰与微弱证据分居两侧。(c) 折线横轴为单跳、两跳、三跳与三跳以上纵轴为分割分数所有方法均随跳数增加而下降红色本方法始终在最上方蓝色与橙色次之灰色传统方法在下方下降更快。(d) 饼图中文本约占 47% 语音约占 38% 语音图像、文本图像等组合各占 2% 至 3%。

#### 跳数与模态的细化趋势

总体指标最能说明推理带来的分割收益。下表仅列总体分割分数、对象一致性与推理评分三列原文完整 Table 3 还包含 10 种推理类型的细分 J &F（本精简表未列出）。其中通用大模型加分割器为最强对照实体建模方法为直接对照完整方法为最终结果可先比较三者的相对高低。

| 方法 | J &F | OC | 推理评分 S |
| Qwen2.5-Omni-7B + SAM3 | 51.0 | 50.9 | 3.45 |
| Re2Seg | 53.9 | 54.5 | 3.78 |

表中完整方法以 53.9 的分割分数、54.5 的对象一致性与 3.78 的推理评分领先较最强通用对照分别提升 2.9、3.6 与 0.33 较直接对照分别提升 3.5、14.3 与 1.33。细分上功能、行为、交互与社会类提升更大外观与空间类提升相对较小。跨数据集上 4 个基准分别达 59.1%、41.4%、44.6% 与 47.3% 较对照均有提升但在 OmniAVS 上仅高 0.7。原文未报告方差与置信区间单跳样本上各方法接近差距主要在三跳以上拉开。

### 实体证据与链监督谁更关键：消融与架构解耦

#### 主成分消融

消融在结构化标注下进行默认报告各子集的分割均值用于分离实体表示、链监督、对象令牌与条件解码的贡献。完整模型以 53.9 的分割分数、54.5 的对象一致性与 3.78 的推理评分作为参照后续变体逐一移除单一部件其他训练配置保持不变便于归因。实体证据编码先把视觉外观、时间上下文、声音线索与指代表达组织到候选实体槽位推理模块再对这些槽位做多步比较与验证对象令牌把链条信息汇总为紧凑表示解码器以该表示为查询做逐帧预测四者分工衔接先取证再推断最后成掩码。

整体比较关注推理密集指代下分割质量与对象推断是否同步提升特别是在需要结合类别、外观、动作、空间与声源线索的样本上。下表列出最强对照与本文方法在分割分数、对象一致性与推理评分上的取值首列为方法后三列为三项总体指标便于先看绝对值再看增量判断提升来自定位还是推断。

| 方法 | 分割分数 | 对象一致性 | 推理评分 |
| --- | --- | --- | --- |
| 最强对照 | 51.0 | 50.9 | 3.45 |
| 本文方法 | 53.9 | 54.5 | 3.78 |

本文方法相对最强对照提升 2.9 的分割分数、3.6 的对象一致性与 0.33 的推理评分相对分割对照提升 3.5、14.3 与 1.33 说明链监督与实体结构结合后增益明显大于单加监督。跨库检验中本文方法在 4 个外部集合上分别取得 59.1%、41.4%、44.6% 与 47.3% 的分割分数表明推理感知的实体建模有助于跨数据泛化而非仅拟合本库分布。

下表完整展示 4 种移除变体的变化首列为变体名称次列为分割分数及其相对完整模型的下降值后两列为对象一致性与推理评分。阅读时先看下降值最大的行再对照一致性与评分是否同步变差以判断损伤来自定位还是推理。

| Variant | Segmentation J &F∆ | OC | Reasoning S |
| --- | --- | --- | --- |
| Full Model | 53.9−0.0 | 54.5 | 3.78 |
| w/o Entity Tokens | 49.8−4.1 | 41.5 | 3.42 |
| w/o Lreason | 49.5−4.4 | 40.6 | 2.53 |
| w/o [OBJ] Token | 52.1−1.8 | 53.7 | 3.75 |
| w/o Reasoning-Conditioned Decoding | 50.8−3.1 | 54.1 | 3.75 |

移除实体令牌下降 4.1 一致性从 54.5 跌至 41.5 说明没有实体级证据就难以区分候选。移除链监督下降 4.4 推理评分从 3.78 跌至 2.53 为最大分割损伤表明中间监督对对象推断至关重要。移除对象令牌仅下降 1.8 移除条件解码下降 3.1 但一致性与评分基本不变说明后者主要影响掩码质量而非推理本身。实体槽位缺失时推理无从比较候选链监督缺失时多步关联失去中间约束两者损伤互补共同解释完整模型为何在高跳数样本上优势更大。

#### 架构与监督解耦

为区分架构增益与单纯增加监督下表比较初始对照、对照加链监督、去掉链监督的完整架构与完整方法。阅读时关注加监督后对照仅小幅提升而同监督下新架构提升是否远大于此以确认交互作用来自结构而非数据。实体证据空间保留可验证的中间表示使链条每一步都能对应到具体候选对象令牌再把链条汇总为检索向量这种结构让同样的监督信号产生更强的对象选择效果。

| Method | J &F | OC | S |
| --- | --- | --- | --- |
| OISA-1B | 50.4 | 40.2 | 2.45 |
| OISA-1B + | 51.1 | 41.8 | 3.32 |
| Re2Seg w/o | 49.5 | 40.6 | 2.53 |
| Re2Seg | 53.9 | 54.5 | 3.78 |

固定有链监督时完整方法相对对照加监督直接相减得 2.8、12.7 与 0.46 其中 J &F 与 OC 两列为百分点 S 为评分差。链监督在对照上的增益为 0.7、1.6 与 0.87 在完整架构上的增益为 4.4、13.9 与 1.25 同样前两项为百分点末项为评分差。两个增益相减得到 3.7、12.3 与 0.38 这才是架构与监督的交互差说明同样监督在新实体结构下产生远大于对照的提升。

跳数分析中三跳样本领先 5.3 三跳以上领先 7.7 去掉监督后三跳从 49.8 跌至 44.2 三跳以上从 44.5 跌至 36.1 表明链监督专门帮助复杂多步推断而非简单改善单步匹配。多模态表达中语音与声音图像组合更难仅靠语言匹配无法解决显式取证与回看实体的做法因而在这些分组上保持稳定。

### 效率只增一成与离线假设：局限复现与选型

推理开销决定方法能否落地。下表比较参数量、单视频延迟、峰值显存与分割分数完整方法参数仅增 1.2% 显存增加 6.8% 延迟从 6.58 秒增至 7.31 秒涨幅为 11.1% 换来 3.5 的分数提升。去掉条件解码的变体延迟为 6.95 秒显存为 16.8 GB 完整解码仅多 0.36 秒与 0.5 GB 却提升 3.1 可先看这组权衡。

| Method | Params(B) ↓ | Latency (s/video) ↓ | Peak Memory (GB) ↓ | J &F ↑ |
| --- | --- | --- | --- | --- |
| OISA-1B | 1.61 | 6.58 | 16.2 | 50.4 |
| Re2Seg | 1.63 | 7.31 | 17.3 | 53.9 |
| w/o Reasoning-Conditioned Decoding | 1.63 | 6.95 | 16.8 | 50.8 |

表中完整方法以 53.9 领先对照的 50.4 额外开销有限。表达模态上纯文本最易涉及语音、声音与图像联合的组合更难完整方法在各组均有提升去掉链监督后在多模态组下降更明显。绝对分数上多模态组仍偏低单视频秒级延迟也不适合实时在线场景选型时需权衡精度与速度。

基准视频经人工筛选遮挡严重、低质与弱对应样本已被剔除对象类别与交互模式不能覆盖全部现实场景。推理类型与跳数划分存在主观性虽经双人独立标注与专家仲裁加权一致性在 0.71 至 0.88 之间自由链条的语义等价仍只能经结构化属性与最终定位间接检验。当前框架聚焦离线视频分割未验证流式在线推理与低延迟部署效率对比也仅在单种硬件下测得。

复现方面原文未披露代码、权重、数据与演示的公开链接本次未发现可用作者资源因此不能视为已开源。模型以公开的 OISA-1B 权重初始化训练超参与上文一致附录补充推理类型定义、候选审计、提示词与对象加权公式等细节可按原文配置复现。若任务以显式类别与发声定位为主传统方法已够用若需处理事件因果与社会角色等隐式指代且能接受秒级延迟显式推理再分割的路线更合适。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、步长、码率、前瞻延迟与实时系数，视频帧数记为 T，掩码尺寸记为 H × W，音频为同步单轨具体规格缺失。
- **训练与评测数据**：ReAVS 含 2,261 个视频、4,046 个对象、49,762 条推理型指代表达与 49,762 条解释，训练测试按视频无重叠划分，视频来源为已有分割集与推理挑战集，查询覆盖文本语音图像声音组合。
- **算力与训练耗时**：4 张 NVIDIA A100 上训练与评测，学习率 2 × 10^-5，预热比例 0.03，单周期训练全局批量 16，推理硬件与训练相同。
- **核心超参数与配置**：以 OISA-1B 感知与预测权重初始化，优化目标为像素交叉熵加区域重叠加推理链损失，平衡系数原文未披露具体数值，实体槽位数量与特征维度原文未披露。
- **推理速度与部署开销**：参数量 1.63 对 1.61，峰值显存 17.3 GB 对 16.2 GB，单视频延迟 7.31 秒对 6.58 秒，增幅约 11.1%，完整解码较简化变体多 0.36 秒与 0.5 GB 提升 3.1 分。
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开链接本次未发现可用作者资源不能视为已开源，附录提供类型定义审计与提示词细节。
- **附录与补充材料要点**：附录含相关工作扩展、候选审计、十种推理类型定义、表达与链条生成提示词、跳数定义、令牌级监督、对象加权与掩码损失公式、模态效率与解耦分析及可视化案例。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.238`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.238/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.238.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.238`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Re2Seg在ReAVS上J&F达53.9超越Qwen2.5-Omni+SAM3的51.0与OISA-1B的50.4，OC与S同步领先且跨四基准一致泛化。

- 核心优势：四项直接消融与表10架构监督解耦量化交互增益3.7、12.3与0.38，3-hop以上领先5.3与7.7，高跳数收益因果明确。

- 核心优势：定义先推理后掩膜的新任务并构建含49762条推理链与跳数模态标注的ReAVS基准，Kappa达0.71至0.88可核查。

- 主要短板：推理质量分S为大语言模型裁判代理指标，无人工主观MOS对照、置信区间与统计显著性检验。

- 主要短板：实体查询数N、层数维度、LLM骨干型号与三项损失权重及冻结范围均未说明，关键复现配置缺失较多。

- 主要短板：表1中R2-AVSBench行报告为0,400存在字面疑似笔误未解释，正文附录混用Re2Seg与RAVS-Reasoner指代同一框架。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
