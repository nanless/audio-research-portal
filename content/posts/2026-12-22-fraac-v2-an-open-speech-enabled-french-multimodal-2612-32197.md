---
title: "FRAAC-v2: An Open Speech-Enabled French Multimodal LLM and Dataset for Pictogram-Based AAC"
date: 2026-12-22
draft: false
tags: [通用多模态问答, 多模态学习, 数据集, 模型权重, 无障碍]
categories: [论文速递]
description: "论文用开放许可的法语文本—图示与单说话人语音数据训练 Panta-v3，通过三阶段冻结与微调和语音、图示两类 GRPO 奖励，实现三种模态的输入输出与问答；主要收益是图示理解、说话人相似度与预测语音质量，但人工证据规模小且由单名作者排序，AAC 使用者、实时部署与资源当前可用性仍未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32197"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "法语图示辅助沟通的三模态语音模型：开放许可语料、三阶段训练与证据边界"
paper_digest_original_title: "FRAAC-v2: An Open Speech-Enabled French Multimodal LLM and Dataset for Pictogram-Based AAC"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32197v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32197v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32197v1.pdf"
paper_digest_version_manifest_sha256: "e57525f27712b919d3149b79beab423585f0e772fb47f0c5dd374ac352ee0657"
paper_digest_primary_task: "通用多模态问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.model-weights","label":"模型权重"},{"facet":"application","id":"application.accessibility","label":"无障碍"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "论文用开放许可的法语文本—图示与单说话人语音数据训练 Panta-v3，通过三阶段冻结与微调和语音、图示两类 GRPO 奖励，实现三种模态的输入输出与问答；主要收益是图示理解、说话人相似度与预测语音质量，但人工证据规模小且由单名作者排序，AAC 使用者、实时部署与资源当前可用性仍未验证。"
paper_digest_reader_sections: [{"heading":"法语图示辅助沟通为何受限于数据与语音输入","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Panta 用共享文本骨干连接三种输入与三种输出","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒语音的编码路径与开放数据构建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练在冻结边界间切换并加入回译奖励","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开放许可语料与语音能力带来收益，也保留明显权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、资源状态与实时部署的未验证项","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Alexandre Audibert"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"François Portet"}]
paper_digest_abstract_sha256: "45eb6c1977eaddc2104bb93d18e1b240604f6986e0b9006075ccfa2e4541d642"
paper_digest_sidecars: {"citation.bib":{"sha256":"27626e7ecf932d0fe75108821b4506846bae36d659a06a6478d5355b472f05e6","url":"/audio-research-portal/client/papers/2026-12-22/2612-32197/citation.bib"},"citation.json":{"sha256":"0ba9902f546962166b47b07ffda2e2afcf586bb3cb6b54d9b3c34fa27f7e7d43","url":"/audio-research-portal/client/papers/2026-12-22/2612-32197/citation.json"},"citation.ris":{"sha256":"e84195382f404aaf02320c847b1177c83284001fdec9838582ae6ff3c4a89957","url":"/audio-research-portal/client/papers/2026-12-22/2612-32197/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0ff50ee597987066f13164918408e7a0595891bab037ea8a55c318d015889321","url":"/audio-research-portal/client/papers/2026-12-22/2612-32197/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c12f3f4f95714a4b7d862f0fad9f56865341e83378969fa997bddcb41f59ac9d"
paper_digest_api_reader_plan_sha256: "ba239f87930ff85ca32b63d1fe041b2ba4b3d92e7d747a86736c644b9f1e7b86"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d234ff253d14d85e3096f3ba9bd3bf1dd8ed8e37eb1ddb634f974934c929c721"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "540c473fde1c36859988b4d75300c2058719b61429d1fe785cfd769c34d62624"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f143ba6167725f3aa0c043f01945cfd486f25ff268a3f1fad83f3120499a449a"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8226f78cae851fa06317fbf5814762cedab9539590be56198f21f31592d2242b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 法语图示辅助沟通的三模态语音模型：开放许可语料、三阶段训练与证据边界

> 英文题目：*[FRAAC-v2: An Open Speech-Enabled French Multimodal LLM and Dataset for Pictogram-Based AAC](https://arxiv.org/abs/2612.32197v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **应用**：[无障碍](/audio-research-portal/papers/?concept=application.accessibility)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.5/10


## 👥 作者与机构

- Alexandre Audibert：机构信息未能从 arXiv PDF 文本可靠映射
- François Portet：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 基于象形图的辅助与替代沟通（AAC）用视觉概念支持有复杂沟通需求的人，但法语开放模型和标注语料稀缺；前作 FRAAC 受训练数据许可限制，模型也不能接收语音，因此无法直接完成“听照顾者说话并生成象形图”的语音到象形图转译。RAPS 以规则加语言模型生成接近人工的文本—象形图标注，却要依次调用大语言模型三次；象形图生成还缺少可靠的无参考指标。

**核心思路与方法架构：** 论文以 Ministral-3-8B-Instruct-2512 为主干，接入 Whisper-large-v3 语音编码器、Pixtral 象形图编码器及适配器，由主干文本答案第 -4、-6 层的隐状态分别驱动 4 层象形图解码器和 6 层语音解码器；语音解码器输出离散音频词元，再由 BiCodec 解码成波形。训练依次为模态对齐、七任务指令微调与组相对策略优化（GRPO）：第 1 阶段冻结主干，模态对齐各任务使用 4 或 8 块 GPU；第 2 阶段微调主干、输出解码器与输入适配器，采用 FSDP2 与 bf16 混合精度训练 850 步；第 3 阶段冻结主干并分别更新输出解码器，其中象形图奖励搜索运行 36 次、每次 2,000 步，语音奖励搜索 4 次、计划 2,000 步并取第 750 步检查点。音频解码器 1,359.04M 参数，BiCodec 音频编解码器 92M 参数。象形图 GRPO 用冻结的第 2 阶段模型回译象形图序列得到文本对数似然奖励，并在 min 变体中取视觉重建与文字释义重建的组内归一化优势最小值；长度奖励抑制堆砌，语音奖励由词错率（WER）、ECAPA 说话人相似度和 UTMOS-v2 预测平均意见分（MOS）构成。

**关键实验与核心代价：** 新语料含 1,931,370 个开放许可文本—象形图对；合并 RAPS 调用把平均标注时间从 2.52 s/句降到 1.47 s/句，Panta 为 0.10 s/句。40 句医学语料单标注者盲评中，Panta-v3 GRPO-min 平均名次为 2.13，数值上低于旧模型 Panta-v1 的 2.55，但仍高于人工参考的 1.80（名次越低越好）；其词形还原序列 WER 为 41.77，低于 SFT 的 45.58 与 GRPO-vis 的 42.75，BLEU 35.25 则低于 GRPO-vis 的 36.34。象形图到文本在 Medical 与 Email、8 个上下文示例时 BERTScore 分别为 68.7 和 58.8；语音识别宏平均 WER 19.36，略高于 Whisper-large-v3 的 19.17，宏平均幻觉率 4.91% 低于后者的 5.69%。语音生成 GRPO 将文本到语音设置的 UTMOS-v2 预测 MOS 从 3.36 提到 3.58，却使 WER 从 2.70 升到 2.91；语音到象形图的词形还原 WER 在 SFT 下由文本输入的 79.5 升到语音输入的 83.9，GRPO 后为 78.3 对 81.8。

**适用边界与深读导览：** 结论主要成立于法语、象形图和单一目标音色；Panta-v3 在象形图与语音提问下的指令问答总体分为 0.772 和 0.760，仍低于文本输入的 0.842。语音输出只有 UTMOS-v2 等代理指标，人工排名只有 40 句且无 AAC 用户或治疗师参与。部署前还需核查多说话人、长时语音、实时性与真实用户可用性；下文重点呈现回译奖励与长度奖励的权衡、语音输入误差来源及开放数据对复现的支撑。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 法语图示辅助沟通为何受限于数据与语音输入

辅助与替代沟通（AAC）面向智力障碍、后天失语等有复杂沟通需求的人，常用图示表达概念，既支持理解也支持表达。把图示序列与常规法语互相转换，可帮助 AAC 使用者与非 AAC 使用者交流，也有助于缩小数字使用差距。论文指出，法语场景中开放的多模态模型和数据集数量有限，而已有规则系统虽能翻译，却依赖分词、词形还原、词性标注或句法分析等固定语言流程，风格受预定义语法约束。

作者前一工作 FRAAC 用规则与大语言模型结合的 RAPS 合成文本—图示标注，效果接近人工标注并优于纯规则方法，但留下三个直接限制：主要预训练语料受许可约束，模型发布受限，公开数据仅占训练数据的 20%；模型仅接收文本，语音到图示任务尚未覆盖；强化学习后训练留待本文探索。因而本文的增量是开放许可语料、语音编码输入与语音和图示两类输出的后训练。

难点还涉及评价与生成条件。图示序列的可靠无参考评价指标仍然缺位，大语言模型回译或规则匹配提供的是间接信号；语音生成又必须同时保留内容与说话人音色，一个训练目标内换人时，音色身份难以由输入预测，模型会平均观测到的变化。主流规则路线和微调编码器—解码器路线各有代价：前者受语法约定约束，后者的分数又常与训练标注约定纠缠。ImageCLEFtoPicto 上微调 T5-large 的训练与评测都靠近规则生成，所得分数主要反映与预定义语法的一致程度，这使跨系统比较必须连同标注协议一起解释。

### Panta 用共享文本骨干连接三种输入与三种输出

论文题目使用 FRAAC-v2，正文把最终模型称为 Panta-v3；Panta-v1 和 Panta-v2 是前代或中间对照，三者属于同一工作的不同模型版本。与最近基线相比，Panta 保留共享文本骨干加专用输出解码器的结构，替换的是训练数据来源、加入语音编码器，并在两阶段监督训练之后增加组相对策略优化（GRPO）后训练。原文还把每个输入限定为文本、图示或语音中的单一模态，输出则同时给出文本、图示和语音；其生成路径由共享骨干先生成文本答案，再以隐藏状态条件化图示与语音输出。

语音由 Whisper-large-v3 的编码器部分处理，随后用门控线性单元（GLU）适配器在时间维按因子 4 降采样并投影到骨干维度。每个图示先经 Pixtral 视觉塔、线性投影和 Perceiver 重采样器压成 \(K=4\) 个词元；文本直接使用骨干嵌入层。骨干是 Ministral-3-8B-Instruct-2512，图示解码器和语音解码器分别由骨干权重初始化，深度为 4 层和 6 层，并分别读取骨干倒数计第 \(-4\) 层与第 \(-6\) 层的文本答案隐藏状态；语音解码器还接收 BiCodec 全局词元。

下面用原文架构示意图说明 3 种输入如何汇入共享骨干，以及文本答案隐藏状态如何驱动另外两个输出分支。读图时重点看箭头的分叉位置、Perceiver 重采样器的 \(K=4\) 标注、Whisper 与 Pixtral 两条编码路径，以及两处按层号取隐藏状态的连接；颜色对应图中所示的冻结与训练参数，三阶段冻结边界另见训练流程。

![原论文 Figure 1：Architecture of the model.](/audio-research-portal/images/papers/2612.32197/figure-1-e63d0d64fce35aad.png)

*论文图 1：三模态输入经各自编码器进入共享文本骨干，文本、图示与语音分支分别产生对应输出（原论文 Figure 1）。*

从箭头关系看，语音先经 Whisper 编码器和适配器，图示经 Pixtral、适配器和 Perceiver 重采样器，文本直接走嵌入层，3 路都汇入 Ministral 骨干。骨干一方面向上经文本解码器输出文本，另一方面把倒数计第 4 层和倒数计第 6 层的隐藏状态分别送往图示分支和音频分支。图中的蓝色与红色按图例表示冻结与训练参数，三阶段冻结边界随训练流程变化，具体哪部分更新以训练流程为准。

生成时存在文本先行的条件依赖：骨干先根据输入与提示生成文本答案，图示解码器和语音解码器再分别读取该答案在不同深度的隐藏状态，因此文本答案的内容会约束另外两路输出；原文把最终响应描述为一次给出 3 种模态。纯文本输入时，语音解码器所需的说话人全局词元 \(s\) 来源属于原文缺省信息，这里按原文保留该缺省。

### 1 秒语音的编码路径与开放数据构建

#### 一秒语音的编码与输出路径

把流程落到一个具体教学样本：假设输入一段 1 s 语音，该内容仅作教学示例。原文对采样率、声道数、帧长/步长、码率与具体帧率保持缺省，因此这里把 1 s 语音记作长度 \(N\) 的波形序列，样点数与帧数留作未知。Whisper 编码器先产生长度 \(T\) 的帧级表示，GLU 适配器再在时间维按因子 4 降采样并投影到隐藏维度 \(d\)；\(T\)、舍入边界与填充方式属于原文缺省信息，因此这里只说明相对缩减关系，确定中间长度留作未知。

骨干把这串语音词元与提示词元一起处理，生成文本答案 \(O_X=(o^X_1,\ldots,o^X_L)\)。随后，倒数计第 \(-4\) 层的隐藏状态 \(H^{(-4)}\) 作为图示解码器前缀，倒数计第 \(-6\) 层的 \(H^{(-6)}\) 与 BiCodec 全局词元 \(s\) 一起作为语音解码器条件。原文写 \(s\) 来自对语音输入应用 BiCodec 分词器；纯文本输入时 \(s\) 的取得方式属于原文缺省信息。图示输出是 ARASAAC 图示标识符序列；语音分支先生成 BiCodec 语义词元，再由 BiCodec 解码器变成波形。若输入 \(P\) 张图示，每张压成 4 个词元，合计约 \(4P\) 个词元，视觉块数属于原文缺省信息。

这样设计的作用是把不同长度的原始输入压到骨干可处理的序列，同时让共享文本答案承担语义中枢。语音适配器的因子 4 降采样缩短序列，图示重采样器用固定 4 个词元控制每张图的成本；两个输出解码器读取不同深度的隐藏状态，是为了让图示标识符与语音词元都条件于同一文本答案。需要区分的是，图示编码是对输入图像的表示压缩，与数据库检索不同；骨干按原文定义接收单一输入模态，三模态输出属于条件生成。

#### 开放语料、说话人分离与指令数据

文本—图示语料由开放许可来源构建，共 1,931,370 对，来源包括 Gutenberg、Vikidia、Cosmopedia、Tatoeba、Wikipedia 导语、Wikilivres、合成句和单图示项。构建流程依次做非法语内容的机器翻译、分句、正则清洗、近重复删除与语义筛选；去重使用句向量余弦相似度阈值 0.9，语义筛选由 Qwen3-32B 判断并剔除过复杂、歧义或不适合图示表示的句子。RAPS 的关键改动是把原先依次执行的 REPLACE、ADD、REMOVE 三次调用合并为对 gpt-oss-120b 的一次调用，以减少大语言模型推理开销。

标注效率的对照见下表。表中同时列出规则系统、三次调用的 RAPS、合并调用的 RAPS 以及 Panta 的每句平均标注时间，单位为秒；规则系统与其余系统使用不同硬件，解读数值时需同时看硬件条件，并将跨硬件差异与算法差异分开解释。

| Version | Time (s) |
| --- | --- |
| Rule based | 0.40 |
| RAPS | 2.52 |
| RAPS merge | 1.47 |
| Panta | 0.10 |

表中 Panta 的 0.10 s 为所列最短，但规则系统的 0.40 s 运行在 2 颗 Intel Xeon E5-2640 v3、共 16 核的 CPU 上，其余系统在 H100 GPU 上运行，因此该数值包含硬件条件差异，应与纯算法加速比区分。可比的 RAPS 三次调用与合并调用都在 H100 上，数值从 2.52 s 降到 1.47 s，支持合并调用减少推理时间的说法；Panta 的 0.10 s 也需连同其模型与流程一并理解。

文本—语音部分先收集原始录音，再用语音活动检测切块、说话人分离标注谁在何时说话，并据此保证每段只含一位说话人；这里的说话人分离用于确定每段说话人归属。随后限制段长，低于 0.3 s 丢弃，高于 20 s 在 15–20 s 间能量最低处切分并重复。每个片段由 Whisper-large-v3-turbo 与 Canary-1B-v2 两套系统转写，以 Canary 为参考、Whisper 为假设，只保留词错误率（WER）< 5% 的片段。

按任务过滤时，语音转写保留 0.3–20 s、语速 5–25 字符/s、无检测幻觉的片段，并允许含音乐以增加对背景噪声的鲁棒性；语音合成要求 1–20 s、WER < 5%、语速 8–20 字符/s、无音乐且无检测幻觉，另要求 Audiobox-Aesthetics 评分至少 6.5，最低语速仅用于至少 2 s 的片段。原始分段音频共 25,900 小时，过滤后语音转写保留 12,200 小时（47.1%），语音合成保留约 6,200 小时（23.8%）；WER 一致性是删去数据的主要原因。

指令数据全部合成：先在文本中构造问题—答案对，再用 RAPS 转成图示、用 Voxtral 转成语音。问题一类来自 4 个主题、29 个子主题和 3 种年龄人设的分类体系，且 5% 的样本让助手把用户转介给医生、家长或教师，作为直接作答的替代；另一类从语料中挖掘约 260,000 个候选问题，经 Qwen3-32B 过滤、改写并用三个大语言模型评审，至少 2 个接受才保留，最终留下 9,891 对。测试集来自 French-Instruct，要求三个评审模型全部接受，得到 711 对。

下表按训练与测试划分汇总指令数据对数量，并区分分类体系生成与从语料挖掘两个训练来源。阅读时要把行数看作问答对数量；每个问答对都以文本、图示和语音 3 种版本提供，总数按问答对计，3 种表示属于同一对的三个版本，测试集只有 French-Instruct 一项。

| Split / source | # Pairs |
| --- | --- |
| Train |  |
| Taxonomy-driven generation | 17 003 |
| Questions mined from the corpus | 9 891 |
| Total | 26 894 |
| Test (French-Instruct) | 711 |

从表中可见，训练集 26,894 对中，分类体系生成 17,003 对，语料挖掘保留 9,891 对，后者占 36.8%；测试集为 711 对。保留率低来自严格评审：挖掘问题需三个模型 Qwen3-32B、Mistral-Small-3.2-24B 与 Gemma-3-27B 中至少两个接受，测试问题则要求三个全部接受，因此候选挖掘量与最终可用训练规模之间需分别看待。

### 三阶段训练在冻结边界间切换并加入回译奖励

#### 模态对齐与多任务指令微调

第一阶段做模态对齐，骨干冻结，四个单任务分别训练：语音到文本、图示到文本、文本到图示、文本到语音。所有目标都是词元级交叉熵；文本目标直接由骨干生成，图示解码器条件于文本答案的 \(H^{(-4)}\)，语音解码器条件于 \(H^{(-6)}\) 和全局词元 \(s\)。两个输入编码器分两步训练：先只训练随机初始化的适配器或重采样器，再解冻 Pixtral 或 Whisper 最后 12 层，与适配器一起更新；两个输出任务只训练各自解码器。

下表列出第一阶段各任务的选定训练模块、初始化、学习率、步数、批次和 GPU 数。表中（a）与（b）表示同一任务的两步，（b）从（a）的检查点继续，所有运行都保持骨干冻结；阅读时把模块列与初始化列对应起来，两步属于同一任务的连续阶段。

| Task | Trained modules | Init. | lr (→min) | β2 | Steps (warmup) | Batch | GPUs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| text→picto | pictogram decoder | backbone | 5e-5 (→5e-7) | 0.999 | 50k (5k) | 256 | 4 |
| picto→text (a) | projector + resampler | backbone | 2e-5 (→5e-7) | 0.999 | 20k (2k) | 256 | 4 |
| picto→text (b) | + vision tower | (a) | 1e-6 (→1e-7) | 0.999 | 10k (1k) | 256 | 4 |
| speech→text (a) | speech adapter | backbone | 3e-4 (→1e-6) | 0.999 | 30k (1.5k) | 256 | 8 |
| speech→text (b) | + last 12 Whisper layers | (a) | 5e-6 (→1e-7) | 0.999 | 13.5k (1k) | 256 | 8 |
| text→speech (a) | speech decoder | backbone | 1e-4 (→1e-6) | 0.95 | 50k (5k) | 128 | 8 |
| text→speech (b) | speech decoder (single voice) | (a) | 5e-5 (→1e-6) | 0.95 | 1,180 (100) | 32 | 4 |

表中配置显示，不同任务的批次为 32、128 或 256（其中语音解码器单音色微调为 32），GPU 数为 4 或 8，学习率与衰减终点按任务而异；各运行按表中括号内步数预热（约 5%–10%，并非全部 10%），再余弦衰减，梯度裁剪为 1.0。输入任务先训适配器，再以更低学习率解冻编码器；输出任务则从骨干初始化解码器。语音解码器先做多说话人训练，再用批次 32 在单一目标音色上微调 1,180 步。

第二阶段把四个转写任务与三个问答任务合在一起，共七个任务；问答问题可来自文本、图示或语音，答案在文本、图示、语音 3 路计算损失。编码器冻结，骨干、两个输出解码器和输入适配器训练；原文明确说本阶段训练输入适配器对语音输入至关重要。问答内 3 种损失权重均取 1，原文把问答损失相对四个转写任务加权为 1.5；批次为 224，训练 850 步，使用 FSDP2、bf16 混合精度与 fp32 主权重，不同模块用各自学习率。

原文比较了 3 种组合策略：单任务批次、混合批次，以及只训练倒数第 4 层以上骨干的冻结低层混合批次。冻结低层方案在转写任务上验证损失最低，问答任务表现不足，说明更新骨干低层对问答任务必要；单任务批次与混合批次在各任务上的验证损失接近，最终选混合批次。这一对照隔离了低层骨干更新对问答能力的作用，也表明转写验证损失只能作为筛选问答模型的部分依据。

#### 组相对策略优化与两类奖励

第三阶段分别对图示解码器和语音解码器运行 GRPO，骨干冻结，每次只更新对应解码器，并同时使用转写与问答样本。每个提示先自回归采样 \(G=8\) 个输出，每个输出由若干奖励评分；不同奖励尺度不同，先在组内按均值和标准差做归一化，再以权重合成优势，并加向第二阶段解码器的 KL 惩罚；采样温度 1.0、裁剪参数 0.2。前向采样用于生成候选，奖励评分随后按回译似然计算，下一段结合图示奖励说明。

下图给出图示解码器的奖励计算路径：采样得到的图示序列先映射为图像或文字释义表示，再交给冻结模型回译评分，同时按图示数量计算长度正则，最后在右侧做组内归一化与加权求和。图中的示例图示和释义仅作说明。

![原论文 Figure 2：Rewards used to train the pictogram decoder with GRPO.The pictograms and glosses shown are…](/audio-research-portal/images/papers/2612.32197/figure-2-b365b0de42d80ad4.png)

*论文图 2：图示解码器的强化学习奖励：采样序列经图像或释义表示回译评分，再与长度正则合成优势（原论文 Figure 2）。*

从流程图看，图示奖励有图像、释义和最小 3 种变体：图像变体用图示图像序列，释义变体把名词、动词和形容词换成 RAPS 视觉描述，其他词换词元还原词，最小变体分别求两种表示的归一化优势后取较小值，再在组内归一化。重构奖励由第二阶段后的冻结 Panta 对文本答案 \(X\) 做教师强制，即按真实前缀 \(x_{\lt j}\) 计算给定表示 \(\rho(P)\) 的对数似然均值；该步骤用于评分，计算方向为教师强制，流程中的采样发生在候选生成阶段。长度项为 \(-\max(|P|,0.4|X|_w)\)，低于词数下限时惩罚保持不变，从而维持有意义图示，并抑制靠堆叠图示提高重构分；最小变体要求图像与释义两路都改善。

为防止奖励投机，图示序列至少含 1 个图示，并排除“问题” 图示，长度统计排除结束词元；问答提示中的 \(X\) 取冻结骨干生成的答案，参考答句不参与该奖励计算。训练每个提示生成至多 50 个图示，64 个提示一步，学习率 \(10^{-5}\) 余弦降到峰值的 10%，共 2,000 步，选定最小变体配 \(\beta=0.07\)、长度权重 \(L=0.75\)；骨干用于生成 \(X\) 时温度为 0.7、累计概率阈值 0.9，这些值限定于该奖励流程，最终部署默认另行确定。

语音解码器单独运行 GRPO 时，奖励为负的生成语音词错误率（由 Whisper-large-v3 转写）、ECAPA-TDNN 说话人相似度与 UTMOS-v2 预测平均意见分，权重依次为 1.0、0.1、0.25；负 WER 权重最大。每个提示生成至多 900 个语音词元，16 个提示一步，在 8 张 GPU 上混合 50% 问答、25% 图示到文本与 25% 文本到语音样本；学习率经 50 步预热到峰值 \(2.5\times10^{-6}\)，再余弦降到 \(2.5\times10^{-7}\)，计划 2,000 步，\(\beta=0.02\)。最终取第 750 步检查点，因为其生成语音验证 WER 最低，为 2.04%。

### 开放许可语料与语音能力带来收益，也保留明显权衡

结果按任务分别报告，不同语料、不同输入条件下的数字需分开解读。图示生成采用人工排序、自动指标和神经相似度，语音识别采用词错误率（WER）、字符错误率（CER）以及由 WER > 100% 的句段占比定义的幻觉率，语音合成采用预测平均意见分（MOS）、说话人相似度与转写 WER，指令问答采用三个大语言模型评审。除特别说明外，BLEU、METEOR、BERTScore 与胜率越高越好，平均名次、WER、CER 越低越好；预测 MOS 与人工听测属于不同证据类型。

#### 图示生成与图示到文本

人工评价在 Medical 医学语料的 40 句上做盲排序，六套系统包括人工参考、Panta-v1、Panta-v3 指令微调版以及图像、释义、最小 3 种 GRPO 变体。人工参考由受过训练的标注者制作，作者群体与标注者分离；排序由一名具有作者身份的评审者以盲法完成，多个输出可共享名次。平均名次越低越好，胜率是排第一的项目占比；下表定位为内部指示性证据，AAC 使用者的临床评价需另行研究。

| System | Mean rank↓ | Win rate↑ |
| --- | --- | --- |
| Human (reference) | 1.80 | 60.0% |
| Panta-v3 GRPO-min | 2.13 | 25.0% |
| Panta-v3 GRPO-gloss | 2.17 | 27.5% |
| Panta-v3 GRPO-vis | 2.42 | 17.5% |
| Panta-v3 SFT | 2.55 | 25.0% |
| Panta-v1 | 2.55 | 22.5% |

表中人工参考的平均名次 1.80 为最低、胜率 60.0% 为最高；在模型系统中，最小变体平均名次 2.13 最好，释义变体与视觉变体的平均名次分别为 2.17 与 2.42，指令微调版和前代 Panta-v1 都为 2.55。胜率呈现另一排序：释义变体为 27.5%，高于最小变体与指令微调版的 25.0%，视觉变体为 17.5%；并列名次与 40 句小样本使平均名次和胜率各自承担不同信息，需要并列解读。

在 121 句人工图示参考上，自动指标主要受序列长度影响。Panta-v3 指令微调版平均 7.06 个图示，高于参考的 6.73，得到较高 METEOR，因为该指标更重召回；3 种 GRPO 变体按长度奖励缩短序列，视觉变体为 6.66，释义与最小变体分别为 6.41 和 6.36。原文报告视觉变体取得最佳 BLEU，释义变体在多数指标最低，最小变体取得最佳 WER 且 BLEU 次优，并因其长度更易读而选为最终模型；这里的最佳与次优限于原文比较的四套 Panta-v3 系统。

图示到文本在 Medical 的 240 句与 Email 的 103 句上评测，提示中含 \(k\in\{0,2,4,8\}\) 个同语料少样本例子，分数取 5 个随机种子平均，标准差信息在原文中缺省。Panta-v3 在两个语料的每个 \(k\) 都取得最高 BERTScore，并在 \(k=8\) 取得最低 WER；Email 上的 BLEU 仍由 Ministral-3-8B 使用词元还原词表示时更高。与 Panta-v2 相比的增益被作者归因于新训练数据，因为两者架构相同；零样本条件下模型语义接近而措辞有别，加入 2 个例子后 BLEU 明显改善。

#### 语音转写、语音合成与问答结果

语音转写覆盖 ESTER、ETAPE、ESLO、REPERE 四个法语语料，并在大小写与标点归一化后报告 WER、CER 与幻觉率。Panta-v3 的宏平均 WER 为 19.36%，Whisper-large-v3 为 19.17%，Panta 略高，差距很小；Panta 的宏平均 CER 为 13.11%，原文报告为所列最佳，且在 ESLO 自发口语上取得最低 WER 与 CER。它的宏平均幻觉率为 4.91%，低于 Whisper-large-v3 的 5.69% 与 Voxtral-Mini-3B 的 5.93%，原文还称四个语料均最低。这里的宏平均按四个语料各自算分后等权平均，区别于将全部句子或全部词合并重算。

语音合成比较 Voxtral TTS、Panta-v3 指令微调版与 GRPO 版；这里的 MOS 均由 UTMOS-v2 预测，原文报告范围为预测指标，听众数、置信区间与人工 MOS 均缺省。文本到语音设置下，Voxtral TTS 的 WER 为 2.01%，低于 Panta 指令微调版的 2.70%；说话人相似度 0.174 远低于 0.596，两者预测 MOS 接近 3.34 与 3.36。GRPO 在 4 种设置中把预测 MOS 提高约 0.22、相似度提高约 0.02，同时使 WER 略升：文本到语音增加 0.21 个百分点，口语回答最多增加 0.08 个百分点；作者认为第二阶段后 WER 已低于 3%，可改进空间小，而 MOS 空间较大。口语回答的 WER 低于朗读式文本到语音，所有设置最终保持在 3% 以下。

语音到图示在 Propicto-eval 的 3,005 段录音、860 句上评测，比较文本输入、端到端语音输入和先自动转写再翻译的级联。Propicto 参考由规则系统生成，语法约定与 RAPS 存在差异，因此即使文本输入，BLEU 也只有 6.3，远低于前述人工参考的 34.9，低分需结合标注约定解读。语音相对文本使 WER 在指令微调版增加 4.4 个百分点、GRPO 版增加 3.5 个百分点，而 BLEU 几乎不变。GRPO 还把语音输入与文本输入所得图示序列之间的分歧 WER 从 27.8% 降到 24.0%，完全相同的图示序列占比从 22.3% 升到 29.2%；级联分歧为 17.6%，约占端到端分歧的 70%，即使转写完美，端到端与级联输出仍有 WER 19.4% 的差异，说明端到端路径还包含转写之外的处理。

指令跟随在 711 对留出问答上评测，问题分别为文本、图示或语音，答案统一评文本。评审采用 Mistral-Small-3.2-24B、gpt-oss-120b 与 DeepSeek-R1-Distill-Qwen-32B 三个大语言模型，对相关性、正确性、简洁性按 5 点量表映射到 \([0,1]\) 后取三准则与三评审平均。文本输入时，Panta-v3 综合分 0.842，略低于 Panta-v2 的 0.851，相关性 0.847 高于 Panta-v2 的 0.839，两者均高于 Ministral 骨干；图示输入时 Panta-v3 综合分由 Panta-v2 的 0.731 升到 0.772，主要来自正确性 0.718 到 0.792；语音输入综合分 0.760，正确性 0.757，低于图示，也低于文本。

作者称语音输入得分低于图示出乎预期，因为语音携带的信息量至少与文本相当；他们提出两种可能解释：语音问题被编码成比文本或图示长得多的词元序列，骨干更难利用；语音输入的指令数据相对语音对齐数据仍少，模型对口头问题的回答能力仍弱于转写能力。文本与图示、语音之间保持明显差距。由于测试参考答案比旧工作更干净，这组大语言模型评审分数与 FRAAC 旧论文的直接比较需谨慎；这组评审来自大语言模型，与 AAC 使用者的人工听测分属不同证据。

### 适用边界、资源状态与实时部署的未验证项

#### 证据边界

证据支持的是：在本文的法语数据与提示设置下，开放许可语料训练的 Panta-v3 能在图示生成上与使用非公开语料的前代模型接近，并在若干图示理解、指令问答和说话人相似度指标上改善；对 AAC 使用者的实际沟通效果、临床可用性或长期使用收益，仍属于待验证范围。所有人工相关评价均来自实验室标注者，人工排序由单名作者完成且样本很小，语音合成采用神经预测分数，指令问答采用大语言模型评审；多数结果的置信区间或方差仍缺省，部分多随机种子平均的离散度也未报告。

任务边界也要保留。模型每个样本只接收单一模态输入，因此同时融合语音、文本和图示的说法超出本文设置；训练语音被强制为单说话人片段，以保持音色身份可预测，真实对话中多人交替、重叠说话或背景变化的表现尚未验证。语音问题得分低于图示和文本，作者给出长词元序列与语音指令样本少两种解释，都指向数据和编码长度限制。图示评价还受 RAPS 与 Propicto 规则约定差异影响，不同标注体系的 BLEU 需分别解释。

#### 资源与部署条件

部署条件仍属待验证范围。原文对输入采样率、声道数、帧长/步长、码率、流式分块方式、缓存大小、前瞻窗口、实时因子（RTF）、首词响应时间（TTFA）、显存占用或吞吐保持缺省，最终服务时各分支的采样温度与停止策略也未展开；三阶段离线训练的结果尚不足以推断实时运行或移动辅助沟通设备适用性。生成顺序还包含先生成文本答案、再由隐藏状态驱动图示和语音分支的依赖，这一链路的端到端延迟需要实测，具体数值应以实测为准。

复现资源要分开看。论文称训练语料来自开放许可来源，并介绍了模型、数据与权重的发布安排；目录列有模型代码、RAPS 与音频流程等条目，正文也给出数据与权重名称。这些模型、代码、权重和数据当前是否公开可用仍需逐项确认，能否直接组成可运行系统也需分别判断。即使文件可获得，复现还要逐项满足双自动语音识别一致性 WER < 5%、段长、说话人分离、音乐与幻觉过滤、同一随机种子和指定 GPU 训练配置。

工程选型取决于目标。最终模型选 GRPO 最小变体，是因为它在人工平均名次、自动 WER、序列可读性之间较平衡；视觉变体在长度和某些自动指标上更占优，释义变体在人工胜率上不低但自动指标常下降，语音 GRPO 则提高预测 MOS 与说话人相似度却牺牲少量转写 WER。若目标换成严格实时性、最高转写准确率或特定 AAC 使用者群体，就应重新测时延、失败案例和人工可用性，并据此调整选型。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露输入采样率、声道数、帧长/步长、码率、前瞻延迟、实时因子（RTF）与流式分块方式。已披露：Whisper 编码器后的门控线性单元适配器在时间维按因子 4 降采样；Pixtral 图示编码经 Perceiver 重采样器压为每个图示 4 个词元；语音数据段长依任务为 0.3–20 s 或 1–20 s；GRPO 采样时图示最多 50 个、语音最多 900 个词元；BiCodec 提供语义词元与全局词元。
- **训练与评测数据**：法语文本—图示语料共 1,931,370 对，来自 Gutenberg、Vikidia、Cosmopedia、Tatoeba、Wikipedia 导语、Wikilivres、合成句及单图示项；语音原始 25,900 小时，过滤后语音转写 12,200 小时、语音合成约 6,200 小时；指令数据训练 26,894 对、测试 711 对；评测另含 Propicto-eval、ESTER、ETAPE、REPERE、ESLO 与 Medical、Email 等。
- **算力与训练耗时**：数据标注的规则系统运行于 2 颗 Intel Xeon E5-2640 v3、共 16 核的 CPU，其余系统运行于 H100 GPU；第一阶段选定配置使用 4 或 8 张 GPU；第二阶段使用 FSDP2 与 bf16 混合精度及 fp32 主权重，所给正文未披露 GPU 数；第三阶段语音奖励运行使用 8 张 GPU；总训练耗时与总 GPU 小时未披露。
- **核心超参数与配置**：优化器为 AdamW 并做梯度裁剪。冻结边界：第一阶段与第三阶段冻结骨干，第二阶段全量微调骨干并训练两个解码器与输入适配器，第三阶段每次只更新对应的图示或语音解码器。第二阶段批次 224、850 步、问答损失相对权重 1.5、骨干学习率 0.0000005；第一阶段学习率按任务取 0.000001 至 0.0003；第三阶段每提示 8 个样本、采样温度 1.0、裁剪 0.2、图示 β=0.07、长度权重 0.75、语音 β=0.02，语音学习率峰值 0.0000025。最终部署温度未披露。
- **推理速度与部署开销**：骨干名称标称 8B，原文未给整体总参数量、可训练参数量合计、RTF、首词响应时间（TTFA）、延迟或显存开销；最终模型的部署硬件与批处理吞吐也未披露。已披露的推理约束是语音解码在 GRPO 中最多 900 个词元、图示最多 50 个、每图示压缩为 4 个词元，以及文本骨干先生成文本答案再由倒数计第 4 层与第 6 层隐藏状态驱动图示和语音分支。
- **开源产物与协议状态**：论文称训练语料来自开放许可来源，并介绍了模型、数据与权重的发布安排；目录列有模型代码、RAPS 与音频流程等条目，正文也给出数据与权重名称。不过，这些模型、代码、权重和数据当前是否公开可用尚无法确认，也不能据此确认整套系统可直接运行。
- **附录与补充材料要点**：附录给出三阶段超参搜索网格、数据清洗细则与组件说明：第一阶段逐任务两步训练，第二阶段比较单任务批次、混合批次与冻结低层骨干三种策略，第三阶段搜索图示重构变体、β 与长度权重及语音奖励权重；数据部分给出翻译、分句、去重、双自动语音识别一致性过滤、音乐检测和说话人分离规则。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.32197v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：从七类开放许可来源构建约 193 万文本—象形图对及 12.2k/6.2k 小时语音子集，并披露双 ASR 一致性等过滤规则，数据基础较扎实。

- 核心优势：在共享第 2 阶段模型上直接比较 GRPO-gloss、GRPO-vis、GRPO-min 与 SFT，GRPO-min 取得最低词形还原 WER 41.77，人工名次 2.13 也优于 SFT 的 2.55。

- 核心优势：覆盖文本、象形图、语音互转与指令问答，在公开法语 ASR 上 CER 13.11 和幻觉率 4.91% 为最低，并在两个象形图到文本语料的各个 k 下取得最高 BERTScore。

- 主要短板：语音生成仅用 UTMOS-v2 预测 MOS、ECAPA 相似度和 Whisper 回写 WER 而无真人听测；GRPO 虽把预测 MOS 由 3.36 升到 3.58，却使 WER 由 2.70 升到 2.91，不能据此宣称人类感知自然度更优。

- 主要短板：象形图人工排名仅 40 句且由一名作者完成，无 AAC 用户或治疗师参与，评测也没有置信区间或显著性检验；语音到象形图实验缺少外部端到端系统基线。

- 主要短板：主指标并非全部最优：ASR 宏平均 WER 19.36 略高于 Whisper-large-v3 的 19.17，GRPO-min 的 BLEU 35.25 低于 GRPO-vis 的 36.34，文本指令总体分 0.842 低于 Panta-v2 的 0.851，不宜宣称全面领先或无退化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
