---
title: "MVEB: Massive Video Embedding Benchmark"
date: 2026-12-01
draft: false
description: "针对视频表征评测碎片化与单任务过拟合问题，MVEB 以 184 个任务池经相关性剪枝得到 23 个任务的统一基准并配对度量音频贡献，发现 LCO-Embedding-Omni-7B 以 57.6 居首而小体量 eBind 以 62.3 夺得检索最强，代价是精简仍需十余个 GPU 小时且音频在纯视觉标注上平均带来 -0.046 的惩罚。"
tags: ["基准测试", "数据集", "基准设计", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视频嵌入基准如何统一多任务评测并揭示音频与规模效应"
paper_digest_original_title: "MVEB: Massive Video Embedding Benchmark"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2327"
paper_digest_workbench_source_sha256: "397f7ad249606de0a6680c62a83a9a7e9a46105802a3c851703ba501ee302dbc"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2327/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2327.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对视频表征评测碎片化与单任务过拟合问题，MVEB 以 184 个任务池经相关性剪枝得到 23 个任务的统一基准并配对度量音频贡献，发现 LCO-Embedding-Omni-7B 以 57.6 居首而小体量 eBind 以 62.3 夺得检索最强，代价是精简仍需十余个 GPU 小时且音频在纯视觉标注上平均带来 -0.046 的惩罚。"
paper_digest_reader_sections: [{"heading":"视频表征评测为何碎片化与跨任务失准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 184 个任务池到 23 个任务的精简基准构成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结编码器与多模态输入的评测执行方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主榜单分化与受限榜单的模型排序变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"音频增益的标注来源依赖与帧数收益变化","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界与复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Harvard University"],"name":"Adnan El Assadi"},{"affiliations":["DAIMLD","Applied AI Institute"],"name":"Roman Solomatin"},{"affiliations":["Zendesk"],"name":"Isaac Chung"},{"affiliations":["Shanghai University of Finance and Economics"],"name":"Chenghao Xiao"},{"affiliations":["Google LLC"],"name":"Deep Shah"},{"affiliations":["Cornell University"],"name":"Shriya Sudhakar"},{"affiliations":["Indian Institute of Technology, Kharagpur"],"name":"Ayush Sunil Munot"},{"affiliations":["Aarhus University"],"name":"Márton Kardos"},{"affiliations":["Stanford University"],"name":"Niklas Muennighoff"},{"affiliations":["Aarhus University"],"name":"Kenneth Enevoldsen"}]
paper_digest_abstract_sha256: "b92bcbf7381dfe2eda2d47d91621b0746e762e13a79cf6c127a911dd37a19134"
paper_digest_sidecars: {"citation.bib":{"sha256":"6a077276c7f782ddb116ec3c839bd8a89d031c14faa6eb5a4b91afb03c6d1336","url":"/audio-research-portal/client/papers/2026-12-01/conference-9405aa955616a581538c0339/citation.bib"},"citation.json":{"sha256":"530cc71c39a71cbc1358999f21c6d868a1f6982976ff31a938b71c8100c812a5","url":"/audio-research-portal/client/papers/2026-12-01/conference-9405aa955616a581538c0339/citation.json"},"citation.ris":{"sha256":"1c430894a5d6b79c7c3e6b5ba8e6a290f2268f77faf24f9c65fbbaf0775db4cf","url":"/audio-research-portal/client/papers/2026-12-01/conference-9405aa955616a581538c0339/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"039888e905bc0e7905acc2c13931bd9a4a9064e643a02bde5ce1485eba319e2a","url":"/audio-research-portal/client/papers/2026-12-01/conference-9405aa955616a581538c0339/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2327"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2327"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2327"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2327/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2327.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0c7646f0d3a333d5f1a983e35034058f8124f34662dc367eb1effcf69ef96eef"
paper_digest_api_reader_plan_sha256: "1ba3f72334ff026d9181df98507943854518a5e2226ca7bade43ff47d213720d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "453843fd764be69ba6a8f20208167d5cd7d9e6e4d603880059a3b5e043b52a8f"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "542bafb3e2933c1f3e7d562f8ea36838579160e88542c908a89773015157b04c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bf783a840879099eef65825bf28130bd176ef56f2aa15066e2675168f95746c8"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "51d2bce62afc4f0f3c9af60dd6a526ed9dca6a1c5f3284c8b289fad7b8acfb39"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 视频嵌入基准如何统一多任务评测并揭示音频与规模效应

> 英文题目：*MVEB: Massive Video Embedding Benchmark*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2327`
> DOI：`10.18653/v1/2026.findings-emnlp.2327`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2327/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2327.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.6/10 | 技术严谨 6.9/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 8.1/10

排名：前25% | 文档类型：数据集与基准

## 👥 作者与机构

- Adnan El Assadi：Harvard University
- Roman Solomatin：DAIMLD；Applied AI Institute
- Isaac Chung：Zendesk
- Chenghao Xiao：Shanghai University of Finance and Economics
- Deep Shah：Google LLC
- Shriya Sudhakar：Cornell University
- Ayush Sunil Munot：Indian Institute of Technology, Kharagpur
- Márton Kardos：Aarhus University
- Niklas Muennighoff：Stanford University
- Kenneth Enevoldsen：Aarhus University

## 📌 核心摘要

**问题与瓶颈：** 视频嵌入需把可变长视频片段连同可选音频轨道映射为单个向量，以支撑分类、零样本分类、聚类、配对分类、检索与视频问答。现有评测多只覆盖单一能力，动作识别强者在跨模态检索上常失准，且缺乏统一协议横向比较。更关键的是音频贡献不明，多数基准把音频当作独立模态或直接忽略，无法在同一任务上对比有无音频的差异，标注是否依赖声音也未被区分，导致音频有时是信息有时是干扰而无从判断。

**核心思路与方法架构：** MVEB 的直觉是在同一任务池内系统配对视频与视频加音频两种变体，并以多样性剪枝保留代表性，从而分离标注来源带来的音频增益。MVEB 从 184 个任务的 MVEB+ 池中筛选出 23 个任务，覆盖 6 个任务族与 8 个检索方向，另设文本视频与纯视频受限榜单以兼容不同输入模型，全套接入 MTEB 生态。分类在冻结视频嵌入上训练逻辑回归并以准确率为指标，零样本分类以视频嵌入匹配类标签文本嵌入，聚类用 MiniBatchKMeans 并以 V-measure 为指标，检索按余弦相似度排序并以 nDCG@10 为指标，配对分类以余弦相似度上的最大平均精度为指标，问答做小候选池上的检索式选择。全程采用冻结编码器推理而不更新参数，多模态查询按各模型自有通路处理，全能模型用原生多模态编码器，其余回退到单模态嵌入的 late fusion。

**关键实验与核心代价：** 在可跑全 23 个任务的 16 个模型范围内，LCO-Embedding-Omni-7B 以平均分 57.6 按 Borda 计分居首，并在问答与聚类上最强，但在分类上让位于 BidirLM-Omni-2.5B-Embedding 的 61.2，在检索与零样本分类上让位于多模态绑定的 eBind，在配对分类上让位于 LCO-Embedding-Omni-3B，表明尚无单一模型全面占优。在 48 组配对任务与 16 个模型上以平均音频增量 Δ 为指标比较标注来源，AV 标注组为 +0.016，高于 V 标注组的 -0.046，音频在双模态标注时有帮助而在纯视觉标注时有害。代价上 MVEB 把 184 个任务剪至 23 个以降低评测开销，主榜单前沿从 764M 的 eBind-AV 到 8.9B 的 LCO-Omni-7B 需 12 倍参数才换来 2.1 分提升，检索 8 个方向聚为 3 组能力而非 8 个独立能力。

**适用边界与深读导览：** 上述结论仅在冻结编码器与各自声明采样配置下成立，未披露训练数据的模型记为 NA 而不能认证为零样本，基于名称的审计也无法发现网络规模的重复片段。重排验证显示主榜单顶部在清洗后基本不变，聚类分数受标签粒度与数据集噪声限制而只宜做相对比较。附录 D 给出全部逐任务分数与 8 个检索方向分解，附录 I 给出逐数据集音频增量，附录 M 给出留族与污染清洗重排验证，可据此深究剪枝映射与稳健性细节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视频表征评测为何碎片化与跨任务失准

现有视频表征评测多聚焦单一能力，动作识别、文本视频检索与问答各自拥有独立榜单，缺少统一协议来衡量通用表征质量。实践中动作识别得分高的模型常在检索上落后，反之亦然，高分可能来自对某一任务分布的过拟合而非真正的理解能力提升。这种碎片化使研究者难以判断新设计究竟改善了表征还是仅适配了评测偏好，亟需覆盖多任务家族的统一度量。

基准把输入输出限定为冻结编码器输出的单向量，不做面向任务的微调。模型接收视频、可选音频与文本，输出一个向量后由共享评测器按任务族打分。6 个任务族包括分类、零样本分类、聚类、配对分类、8 个方向的检索与以视频为中心的问答，主指标分别为准确率、nDCG@10、V 测度、最大平均精度与问答准确率，方向均为越高越好。

音频轨是独立信号还是干扰取决于标注来源这是本文要检验的核心矛盾。同一批带音频的源视频被配成仅视频与视频加音频两种变体送入同一模型以直接度量音频贡献。先前工作多把音频当作独立模态做跨模态检索或仅做视觉评测缺少在同一任务上联合输入音频与视频的对照，因而无法回答何时应加入音频。

成本与污染是另外两个现实约束。对 184 个任务全量评测一次需上百个 GPU 小时，多数团队难以承担。同时 Kinetics、UCF101、MSR-VTT 与 VATEX 等网络视频源广泛出现在大规模视频文本预训练中训练与评测重叠风险真实存在。基准因此需要用相关性剪枝保持排序代表性并对每个模型标注已披露的零样本比例而非默认其干净。

在执行层面，全量池先按有效性、独特覆盖、多语言广度、相关性去重与运行效率五项准则筛出 23 个任务，排序高度一致的重复任务仅保留覆盖更广或开销更低者。评测时编码器保持冻结，分类在冻结向量上用每一类 8 个样本训练逻辑回归，零样本分类比对视频向量与标签提示文本向量，聚类检验无监督语义成团，检索按余弦相似度排序语料。这种分工使同一向量同时接受判别、成团与跨模态对齐检验，仅接受部分输入的模型则分别在 19 个任务与 9 个任务的子榜单上评测。

### 从 184 个任务池到 23 个任务的精简基准构成

#### 任务构成与执行分工

任务池 MVEB+ 包含 184 个任务覆盖动作识别、社交媒体理解、情感识别、音乐、场景理解与教学等多个领域模态组合包括仅视频、视频加文本与视频加音频。语言覆盖以英语为主并包含多语言子集例如 AVMeme 的 16 种语言视频时长从数秒短片到 Breakfast 的 17 小时与 WorldQA 的 3 天总量不等。所有任务沿用 MTEB 系列的标准化指标与版本化产物支持社区持续贡献而非静态快照。

六族任务的执行分工各不相同。分类在冻结视频向量上训练逻辑回归并采用每类 8 个样本的少样本探测，零样本分类将视频向量与标签提示词的文本向量直接比对而不训练分类器，聚类使用小批量均值聚类并以 V 测度计分。检索覆盖文本、音频与视频组合的 8 个方向并以 nDCG@10 计分，配对分类以余弦相似的最大平均精度计分，问答化为候选池上的检索并以准确率计分。同一来源若带音频则同时给出仅视频与视频加音频两种变体。

下图为任务类型总览阅读时请先看中央 MVEB+ 标识周围的 6 张卡片每张卡片标题对应一个任务族卡片内给出划分依据与示例。注意卡片底部的小图标行分别表示任务数、领域数、语言数与模态组合中央标注 184 个任务、9 个领域与 17 种语言。沿箭头对照示例文字与选项框可理解分类用标签选择、检索用分数排序、问答用候选回答的差异。

[![原论文 Figure 1：Overview of task types and example subtypes in MVEB+.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-1.png)

*论文图 1：六任务族总览与示例子类型及任务领域语言模态计数（原论文 Figure 1）。*

像素显示 6 个任务族的规模差异明显检索卡标注 82 个任务为数量最多的一族分类 28 个、零样本分类 26 个、问答 20 个、聚类 15 个与配对分类 13 个相加恰为 184 个。示例上配对分类展示人物重入画面的文字描述与一致性判断零样本分类展示吸烟等标签提示词聚类展示游戏体育音乐的分组分类展示喂山羊等动作选项检索展示问候语的相似分数问答展示与音乐能量相关的国家选择。这种布局说明基准刻意保留领域与能力多样性。

#### 耗时与精简依据

全量评测成本是筛选的直接动因下表对比在单块 NVIDIA H100 上运行 MVEB+ 与精简后 MVEB 所需的 GPU 小时与加速比。表中四行分别对应不同参数规模的代表模型列给出总耗时与精简耗时。读者可先看 MVEB+ 列的上百小时量级再看 MVEB 列的十余小时量级以体会剪枝的实际价值。

| Model | Params | MVEB+ | MVEB | Speedup |
| --- | --- | --- | --- | --- |
| LCO-Embedding-Omni-7B | 7B | 302.7 | 31.9 | 9.5× |
| Qwen2.5-Omni-7B | 7B | 267.3 | 29.4 | 9.1× |
| pe-av-small | 847M | 159.7 | 16.7 | 9.6× |
| ebind-audio-vision | 764M | 122.7 | 16.8 | 7.3× |

表中 LCO-Embedding-Omni-7B 从 302.7 小时降至 31.9 小时约 9.5 倍，pe-av-small 从 159.7 小时降至 16.7 小时约 9.6 倍整体维持 7 至 10 倍加速。精简遵循 5 条准则包括保留语义更有效的方向、保留独特覆盖、保留多语言、剔除斯皮尔曼等级相关超过 \(\rho \gt  0.85\) 的冗余任务以及优选低成本任务。精简后 23 个任务在代表模型上与全量均值的皮尔逊相关为 0.996 等级相关为 0.944 并在留一族与重选验证中保持稳定排序因此能以约十分之一成本近似全量排序。

排序采用博尔达计数并同时报告算术均值，能跑完全部 23 个任务的 16 个全模态模型进入主榜。另设 19 个任务的文本视频榜与 9 个任务的仅视频榜以容纳缺少音频或文本路径的模型，同一任务池因此可比出不同模态范围下的排序变化。

### 冻结编码器与多模态输入的评测执行方式

评测覆盖 33 个公开检查点参数从约 200M 到 10.7B 划分为 6 种范式。自监督视频编码器仅从视频学习视频文本对比编码器以 X-CLIP 为代表音视频对比编码器以感知编码器系列为代表多模态绑定以 eBind 系列为代表基于多模态大语言模型的嵌入模型为最大一族另有生成式多模态大语言模型经隐状态池化直接充当嵌入器以检验无对比适配时的表现。

采样尊重各模型声明的配置而非统一强制。可变长度模型按 2 帧每秒采样并以 64 帧封顶以控制长片显存固定长度模型按训练所需帧数采样例如 8 帧或 16 帧。音频统一重采样为 16 kHz 单声道并按模型声明截断例如 30 秒上限或交由处理器自行截断无音频路径的模型自动跳过音频变体与含音频的检索方向。

举一个教学示例以贯穿 1 秒信号的端到端形态变化。1 秒视频按 2 帧每秒得到 2 帧图像序列，1 秒 16 kHz 单声道音频得到 16,000 个采样点文本侧为任务指令或标签提示例如一段视频的类别描述。3 路输入分别经各自编码路径后汇入统一嵌入空间形成单向量原文未披露各阶段的特征维度与注意力细节故此处不虚构具体宽度。随后分类训练每类 8 个样本的逻辑回归探针检索计算余弦相似排序聚类运行小批量 K 均值问答在候选回答集合上做检索式选择。

所有编码器保持冻结不做微调与层级或池化调优梯度不回传至骨干仅在探针阶段更新轻量分类器。指令调优模型会收到任务指令例如面向检索的表述其余模型接收原始输入以保证与训练时格式一致。推理按声明的帧预算与音频上限执行无需自回归解码或前瞻缓存采样帧数可在评测参数中调整以做匹配预算对照。基准本身不训练新模型仅做评测因此无传统训练损失曲线。

### 主榜单分化与受限榜单的模型排序变化

公平性前提需先交代清楚。所有分数为冻结向量上的主指标已缩放到 0 至 100 检索用 nDCG@10 分类与零样本分类及问答用准确率聚类用 V 测度配对分类用最大平均精度方向均为越高越好。排序采用博尔达计数把每个任务视为投票者同时报告算术均值能跑完全部 23 个任务的 16 个全模态模型进入主榜另有 25 个模型进入文本视频榜与 33 个模型进入仅视频榜。污染核查把未披露训练数据的模型记为不可认证而非默认干净，采样上可变长度模型以每秒 2 帧与至多 64 帧为上限，固定长度模型按训练所需帧数采样。

#### 全模态榜单的类别分化

下图为 5 个代表模型在 6 个类别上的雷达图外圈刻度从 20 到 100 中心为低分边缘为高分 6 个顶点分别对应检索、问答、分类、聚类、配对与零样本分类。图例用蓝绿橙紫红区分 LCO-Omni-7B、eBind-full、PE-AV-large、BidirLM-Omni-2.5B 与 Qwen2.5-Omni-7B。请先看红色多边形是否整体塌陷再对比其余 4 条轮廓在各顶点的相对伸展以判断有无单一模型包揽全部顶点。

[![原论文 Figure 2：Per-category mean scores for five representative models spanning the four paradigms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-2.png)

*论文图 2：五模型六类别均值雷达生成式模型全面内缩无单模型主导（原论文 Figure 2）。*

像素显示红色生成式模型在每个轴上都明显内缩其余 4 条轮廓大致相似但各有突出。LCO-Embedding-Omni-7B 在问答与聚类方向伸展最远，eBind 在检索与零样本方向占优，BidirLM 在分类方向突出，PE-AV-large 在检索方向紧随。配对分类顶点上多条轮廓都处于高位而聚类顶点整体偏低这种形状差异直观印证了没有单一模型同时主导 6 个类别。

下表提炼主榜单的关键分化完整 16 行榜单见原文附录此处仅呈现 3 组代表性对照以说明范式差距。阅读时先看总均值列再看类别领先列注意生成式模型的均值数量级差异。表格数字全部来自原文连续原句引文不做四舍五入与单位追加。

| 模型 | 总均值 | 类别领先 |
| --- | --- | --- |
| LCO-Embedding-Omni-7B | 57.6 | 问答与聚类领先，分类 61.2 归属 BidirLM-Omni-2.5B-Embedding |
| eBind 系列 | 并列第三 | 检索 62.3 与零样本分类 61.1 均居首 |
| Qwen2.5-Omni-7B 与 3B | 12.8 与 11.4 | 同骨干 e5-omni-7B 为 55.0 对 12.8 |

引文显示 LCO-Embedding-Omni-7B 以 57.6 的均值居博尔达首位并在问答与聚类上领先但分类让位于 BidirLM-Omni-2.5B-Embedding 的 61.2 检索与零样本分类让位于 eBind 配对分类让位于 LCO-Embedding-Omni-3B。eBind 以 1.8B 与 764M 的体量并列第三并以 62.3 的检索与 61.1 的零样本分类直接取胜体量约为大模型 1/4 到十分之一。生成式 Qwen2.5-Omni-7B 与 3B 仅得 12.8 与 11.4 的均值与同规模嵌入模型相差一个数量级同骨干对比中 e5-omni-7B 的 55.0 对 12.8 更凸显对比嵌入阶段近乎必需但该判断仅基于一个生成式家族与一种池化方式。

类别绝对值上聚类与零样本分类最低最强聚类仅 27.3 而顶级配对分类可达 74 至 81 说明瓶颈在细粒度情感标签的几何结构而非单纯缺模态。本基准未采用人工听测类主观评分所有指标均为自动计算无需区分神经代理与人工评分。污染核查显示主榜首位在剔除未披露模型或重叠任务后保持稳定等级相关约 0.99 但文本视频榜首位的 Qwen3-VL 系列因未披露数据不能认证其干净榜首在干净重排中让位于 LCO 系列这提示跨榜比较必须同时看零样本比例列。

#### 参数效率与受限榜单的排序变化

下图为 3 个榜单的平均分随参数量的散点与帕累托前沿横轴为对数参数量从 200M 到 10B 纵轴为平均分。左中右分别对应全模态、文本视频与仅视频榜颜色区分 6 种范式深色连线为前沿模型。请先看左图前沿仅两点再看中右两图前沿是否切换为另一家族以理解模态范围如何改写效率排序。

[![原论文 Figure 3：Mean score vs. parameter count for the three leaderboards: MVEB (16 models), MVEB(text, video)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-3.png)

*论文图 3：三榜单平均分随参数量变化帕累托前沿随模态范围切换家族（原论文 Figure 3）。*

像素显示全模态前沿从 764M 的 eBind-AV 连至 8.9B 的 LCO-Omni-7B 参数扩大约 12 倍仅换来约 2.1 分提升说明大力出奇迹在此区间收益有限。去掉音频后前沿切换为 Qwen3-VL-Embedding 的 2B 与 8B 在文本视频榜上以 60.9 与 58.1 居前 2 位超越所有全模态模型在仅视频榜上同样居前。这种重排表明文本视频范围奖励另一家族而非全模态榜的简单子集因此两个榜单应视为互补的评测面而非主次关系。

### 音频增益的标注来源依赖与帧数收益变化

音频贡献以配对差值衡量即同一任务上视频加音频分数减去仅视频分数记为差值。正文汇集 48 个配对任务组与 16 个音频兼容模型的比较按标注来源分为两类。音频视觉共同标注的数据集标签来自视听双通道纯视觉标注的数据集标签仅来自画面即使源片带声两组在视频加音频变体中都实际送入了音频因此差异反映标签信息而非有无声音。

#### 标注来源决定音频正负

下表为按标注来源划分的平均差值与离散度表中列分别为数据集类型、平均差值、标准差与模型数据集对数。阅读时先对比两行平均差值的符号再看样本量与离散度以判断 6 分差距是否稳健。原表解析中纯视觉行的均值被拆分显示此处保留全部四行原样呈现并在正文中按原文语义归并解读。

| Dataset type | ¯∆ | σ | N |
| --- | --- | --- | --- |
| AV-grounded | +0.016 | 0.064 | 544 |
| V-grounded |  | 0.058 | 223 |
|  | −0.046 |  |  |

归并后音频视觉共同标注平均增益为 +0.016 标准差 0.064 基于 544 个模型数据集对纯视觉标注平均为 -0.046 标准差 0.058 基于 223 个对两者相差约 6 分。纯视觉惩罚约为增益 3 倍且组中位数仅 +0.001 而 14 个纯视觉任务组全部为负稳健效应在惩罚侧。范式内差异大于范式间差异 4 类范式均值落在 -0.023 至 +0.010 之间多模态绑定两款均为 -0.023 而多模态大语言模型嵌入跨度从 -0.039 到 +0.023 说明音频处理取决于具体实现而非范式标签。剔除修正后的金纳两款后差距仍为 +0.062 区间估计同样为正。

分数据集看增益集中在少数音频视觉共同标注来源而惩罚更具普遍性。YouCook2 的视听对齐较低却获得约 +0.054 的配对提升，旁白携带帧外信息，VGGSound 虽对齐较高却为 -0.032 视频向量已捕获声学结构。跨模态检索对齐分解释了这种分化，也与标注来源决定标签是否奖励声音的判断一致。

#### 帧数放缩的收益与饱和

下图为 5 个模型在长片子集上随采样帧数变化的均值曲线横轴为 1、8、16、32 与 64 帧纵轴为平均表现黑色虚线为跨模型均值。图例区分 LCO-Embedding-Omni-3B、eBind-full、e5-omni-3B、omni-embed-nemotron-3b 与 pe-av-small。请先看从 1 帧到 8 帧的陡升再看 32 帧之后是否走平并对比橙色与紫色曲线的早晚饱和差异。

[![原论文 Figure 4：Per-model performance as a function of sampled frame count.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7b59063afd98/figure-4.png)

*论文图 4：五模型平均表现随采样帧数变化 1 到 8 帧陡升 32 帧后趋平（原论文 Figure 4）。*

像素显示从单帧到 8 帧相对提升达 43.7% 均值从 27.88 升至 40.07 而从 32 帧到 64 帧仅增加 2.2% 绝对值 32 帧是通用评测的合理上限。eBind-full 在 8 帧已达 45.62 到 64 帧仅 46.68 提前饱和而其余 3 类模型延续至 64 帧。分任务看早餐分类从 15.88 升至 45.35 与 VATEX 文本到视频加音频从 38.24 升至 76.03 陡峭而 OmniVideoBench 问答仅从 25.85 微移至 26.68 说明单帧可解的场景题与已有音频文本饱和的任务对帧数不敏感。

检索 8 个方向并非 8 个独立能力斯皮尔曼相关显示 3 组结构。文本到视频与文本到视频加音频高达 0.94 视频到文本与视频加音频到文本为 0.96 音频相关三向在 0.89 至 0.95 之间。最解耦的一对为文本到视频加音频对比音频到视频仅 0.37 其次为文本到视频加音频对比音频文本到视频仅 0.40 均涉及音频在查询侧还是目标侧的差异这与音频轨独立信号的判断一致也解释了为何先前仅做音频到视频单向的榜单看不到第三组能力。

### 适用边界与复现核对清单

单向量接口决定了能力天花板。该接口适用于分类、检索、聚类、配对与零样本分类却无法认证需要时间戳或结构化预测的能力例如时序定位、细粒度时序排序与组合推理。帧数分析虽显示嵌入对时序上下文敏感但高分不应解读为具备完整时序推理强检索不等于强定位这是选型时必须守住的边界。

帧与音频预算未做计算量对齐是公平性代价。各模型沿用声明配置可变长度按 2 帧每秒 64 帧封顶固定长度按 8 帧或 16 帧采样音频上限从 30 秒到不设上限不等因此绝对分部分反映训练预算差异。原文保留部署配置以避免把半数模型推离分布另以帧数放缩展示分数如何随预算移动评测工具把帧数与音频上限暴露为可调参数支持匹配预算复测。

数据集覆盖仍有薄弱处。低资源语言、讲座与纪录片等长视频、少数体育细分、科学与医学视频与手语覆盖有限检索与问答沿用源数据集原始候选池未挖掘难负例。标注质量上 MELD 单句单情感标签会把惊讶指责与笑声压成一个标签，RAVDESS 剧本表演的复合过渡态未被单标签捕获，AVE 共现事件仅标主事件。原文保留原标签以保与既有发表可比并在附录逐个标注受影响数据集后续版本计划替换或重标注。

复现核对需区分三件事。任务与模型版本化、按子集增量写入与运行耗时记录已纳入 MTEB 生态评测无需重新训练冻结编码器。原文给出仓库地址与榜单位置可达性与版本需自行核对。污染方面名称审计无法发现网络规模的重复片段未披露模型记为不可认证主榜首位在干净重排中不变而受限榜首位会易主。重复实验显示分类两次标准差中位数约 4.8 分聚类约 1.4 分自助重采样榜单相关为 0.993 首位保持第一因此引用分数时应同时报告零样本比例与榜单范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频按 2 帧每秒采样 64 帧封顶或按训练所需 8 帧 16 帧等固定采样，音频统一为 16 kHz 单声道按模型声明截断如 30 秒或不设上限，原文未披露嵌入维度与帧融合细节
- **训练与评测数据**：评测基于 MVEB+ 共 184 个任务与精简 MVEB 23 个任务另设 19 个任务文本视频榜与 9 个任务仅视频榜覆盖动作社交情感音乐场景教学等领域语言以英语为主含 16 种语言子集
- **算力与训练耗时**：运行耗时在单块 NVIDIA H100 上计量代表模型全量需 122.7 小时至 302.7 小时精简需 16.7 小时至 31.9 小时训练硬件原文未披露
- **核心超参数与配置**：冻结编码器分类每类 8 个样本逻辑回归探针聚类小批量 K 均值取真实类别数为簇数检索余弦相似 nDCG@10 问答候选池检索准确率冗余剔除阈值斯皮尔曼 0.85 排序用博尔达计数
- **推理速度与部署开销**：精简榜较全量加速 7 至 10 倍单模型精简耗时约 16 小时至 32 小时延迟吞吐显存与 RTF 原文未披露帧数与音频上限可调
- **开源产物与协议状态**：原文称发布 MVEB 与全部 184 个任务及代码与榜单并给出仓库地址可达性与版本需自行核对
- **附录与补充材料要点**：附录含任务明细污染对照表采样配置表帧数与音频增益分任务曲线检索方向相关矩阵标注质量说明与留一族及重选验证等稳健性分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.6/10** | 创新 7.6/10 | 技术严谨 6.9/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 8.1/10
- 排名：前25% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2327`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2327/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2327.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2327`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从184任务池以Spearman相关ρ>0.85迭代去重至23任务，覆盖6任务族与8检索方向并保持r=0.996相关性。

- 核心优势：在33模型与48组配对任务上量化标注来源音频增量，AV组+0.016而V组-0.046揭示六点差距规律。

- 核心优势：随MTEB生态发布23任务与184任务池、逐任务分数与采样配置表及版本化排行榜管线支撑复用。

- 主要短板：训练披露审计不完全，7个模型记为NA无法认证零样本，基于名称审计无法发现网络规模重复片段。

- 主要短板：帧与音频预算按部署配置而不做计算控制，聚类V-measure受标签粒度与数据集噪声限制仅宜相对比较。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
