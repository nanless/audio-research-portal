---
title: "Multimodal Keyword Spotting: The UZH-CL Submission to the MISP 2026 Challenge"
date: 2026-12-09
draft: false
tags: [关键词检测, 多模态学习, 音视频, 全模态模型, 参数高效微调]
categories: [论文速递]
description: "针对噪声下音频易失效的开放词表 3 模态示例关键词检出，论文保留匹配器而换用 Qwen3-Omni 双流前端加 WavLM 门控融合与 4 阶段噪声课程，在盲测集上以 0.8994 与 0.9365 的 AUC 取得首位，代价是依赖额外标注微调与离线冻结特征。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12641"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以冻结基础模型前端加门控融合应对噪声的 3 模态示例关键词检出"
paper_digest_original_title: "Multimodal Keyword Spotting: The UZH-CL Submission to the MISP 2026 Challenge"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12641v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12641v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12641v1.pdf"
paper_digest_primary_task: "关键词检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.keyword-detection","label":"关键词检测"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"model_family","id":"model_family.omni-multimodal","label":"全模态模型"},{"facet":"method","id":"method.peft","label":"参数高效微调"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对噪声下音频易失效的开放词表 3 模态示例关键词检出，论文保留匹配器而换用 Qwen3-Omni 双流前端加 WavLM 门控融合与 4 阶段噪声课程，在盲测集上以 0.8994 与 0.9365 的 AUC 取得首位，代价是依赖额外标注微调与离线冻结特征。"
paper_digest_reader_sections: [{"heading":"噪声下开放词表示例关键词检出的任务定义与已有路线瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结双流前端、门控融合与可训练匹配器的 4 段流水线总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"门控双流音频融合、唇形引导去噪与 6 头配对打分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"4 阶段噪声课程、小波提示调优与参数冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"盲测集阶段性增益、标注集与盲测集背离及未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"首位结论成立的前提、复现核对与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computational Linguistics, University of Zurich, Switzerland"],"name":"Lina Na"},{"affiliations":["Department of Computational Linguistics, University of Zurich, Switzerland"],"name":"Aref Farhadipour"},{"affiliations":["Department of Computational Linguistics, University of Zurich, Switzerland"],"name":"Teodora Vukovic"},{"affiliations":["Department of Computational Linguistics, University of Zurich, Switzerland"],"name":"Srikanth Madikeri"},{"affiliations":["Idiap Research Institute, Switzerland","Brno University of Technology, Czech Republic"],"name":"Petr Motlicek"},{"affiliations":["Department of Computational Linguistics, University of Zurich, Switzerland"],"name":"Volker Dellwo"}]
paper_digest_abstract_sha256: "e43ad263089d0c479c09f1a6413ad180c19782d3fe79bc8659368a5b159f5ec0"
paper_digest_sidecars: {"citation.bib":{"sha256":"3dd6568fd73181fbdc6e84b94ff855c55e08191e43d2862bbfb01707ae6c793f","url":"/audio-research-portal/client/papers/2026-12-09/2612-12641/citation.bib"},"citation.json":{"sha256":"e9135c0cdaed4e5f35d1cfd87e116884c686f9c886156f497bfcfa80f79a9477","url":"/audio-research-portal/client/papers/2026-12-09/2612-12641/citation.json"},"citation.ris":{"sha256":"e6a974b1f6f2333cf3b9c735eda3b595a17a0c96e437c4d19ca4f5c23a2fa9b6","url":"/audio-research-portal/client/papers/2026-12-09/2612-12641/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ca6c55a921561a375c04d48233a31c8de0eb20bfff17a67d9bc09e49ee8414c1","url":"/audio-research-portal/client/papers/2026-12-09/2612-12641/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "07da20698e8e86f58a6d914a0395919ee4b9b4aeb43d858528b628ee09ffbecb"
paper_digest_api_reader_plan_sha256: "c1c8ab99dbb81f30bbf39b9a306954176626eedc01ed9fb9cc3c7423a86eb6a3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4243964148f0d137c02136a1f415119dd19a0597ac624794b96798b060165bbf"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "c96d7a5cfc031d821574fef70b3766f1a7c6a1b1fe8ce58974ae0f585050917b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2d78e99d75fe22006c704134839052f6cd5dbd2cc0e430221d697d4534de7d4e"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "50cb5cd883ceb5d4ab4c02b81211e07388f4dfa3b138606f8a43d5c9455686dc"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 以冻结基础模型前端加门控融合应对噪声的 3 模态示例关键词检出

> 英文题目：*[Multimodal Keyword Spotting: The UZH-CL Submission to the MISP 2026 Challenge](https://arxiv.org/abs/2612.12641v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal) → [全模态模型](/audio-research-portal/papers/?concept=model_family.omni-multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.2/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.7/10 | 工程/实践 5.9/10


## 👥 作者与机构

- Lina Na：Department of Computational Linguistics, University of Zurich, Switzerland
- Aref Farhadipour：Department of Computational Linguistics, University of Zurich, Switzerland
- Teodora Vukovic：Department of Computational Linguistics, University of Zurich, Switzerland
- Srikanth Madikeri：Department of Computational Linguistics, University of Zurich, Switzerland
- Petr Motlicek：Idiap Research Institute, Switzerland；Brno University of Technology, Czech Republic
- Volker Dellwo：Department of Computational Linguistics, University of Zurich, Switzerland

## 📌 核心摘要

**问题与瓶颈：** 开放词汇按例关键词检测要求以注册词条为条件，在仅提供音频与唇部视频的查询片段中判定是否出现该关键词，输出二值是否包含判决。注册侧提供目标关键词的文本、音频与唇部视频三模态，查询侧仅提供音频与唇部视频待检索。现实噪声、混响与重叠语音使纯音频表示极易失效，而官方基线的 Whisper-Tiny 音频前端在含噪查询下区分力不足。同期开放词汇方案多对齐音频与文本嵌入，却丢弃了在音频不可靠时仍具信息量的唇动线索。更大容量的 Qwen3-Omni 虽提供语义对齐良好的音视频表示，但其 12.5 Hz 低令牌率会压缩短关键词所需的细粒度时间结构，直接沿用仍难以兼顾鲁棒性与分辨力。

**核心思路与方法架构：** 与保留匹配器拓扑和目标仅更换前端的最接近基线相比，本文增量在于冻结 Qwen3-Omni-30B-A3B-Instruct 音视频双塔并以可学习门控融合补充 WavLM-Large 高分辨率声学流，再以四阶段噪声课程与面向词表外的针对性微调训练同一三模态匹配器。沿查询样本看，128 维对数梅尔谱得到 1280 维 Qwen3-Omni 音频帧，同时 WavLM-Large 输出经插值对齐至同一帧数并投影，拼接后由 S 形门控加权两层感知机残差补偿，补充流无效时可退回原表示。唇部视频以至多 50 帧 256 维嵌入参与视觉门控去噪，文本以至多 40 个 256 维音素状态提供查询约束，三者在 128 维共享空间经音素级（phone-level）一致性与余弦相似矩阵变换，由变换器与门控循环单元汇总为 100 维嵌入，主头拼接 6 路为 600 维并经线性层得到对数几率与匹配概率。全部编码器离线冻结，仅投影、融合、门控、去噪与对齐及分类头参与更新，推理使用未额外混噪的原始查询特征。

**关键实验与核心代价：** 在 5 万对 inset 与 5 万对 outset 组成的盲测 Challenge Eval 上，最佳单模型 Stage D 的 AUC 从三检查点融合的 0.8770 变为 0.8994（inset）与从 0.8934 变为 0.9365（outset），均高于融合版本，其中 outset EER 为 15.10%。在有标签 Eval-unseen 数据集上，Stage B 的原文指标名 EER 从官方基线的 21.49% 变为 7.12%，低于基线，显示冻结基础模型对新词的迁移能力。在盲测 Challenge Eval 上 Stage B 的 AUC 从单音频流 Stage A 的 0.8377 变为 0.8611（inset）与从 0.8541 变为 0.8756（outset），均高于单流，作者将其归因于高分辨率流补回的时间细节。代价方面，Stage C 在有标签 Eval-seen 的 AUC 从 Stage B 的 0.9598 变为 0.9597，略低于 Stage B，却在盲测 inset 从 0.8611 变为 0.8753，高于 Stage B，说明全噪声课程以标签集轻微回退换取退化声学下的泛化。Stage D 额外使用了有标签 Eval-unseen 训练，作者已提示其标签集分数可能偏乐观，且全文仅报告单一种子单次运行，未提供人工听测与推理时延实测。

**适用边界与深读导览：** 结论成立于 LRS2 词级片段与实录背景噪声在 5 dB 至 -10 dB 混合的 193.6 h 条件下，输入限定为三模态注册加音视频查询的短关键词判定，离线抽取冻结特征，不覆盖 -10 dB 以下、强重叠语音或端侧实时部署。作者提供代码仓库可对照复现流程，但未提供在线演示与检查点下载，试听现象无从核对。深读时可紧盯门控残差在 WavLM 无效时退回原表示的假设与全噪声课程在标签集回退却在盲测反超的权衡，检验其在更重退化与真正未见词表下是否依然成立。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/NeoCitran-oss/UZH-CL-MISP-QEKS> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 噪声下开放词表示例关键词检出的任务定义与已有路线瓶颈

示例关键词检出要求系统判断一段查询音频视频中是否出现注册示例给定的任意关键词，注册侧提供文本、音频与唇部视频 3 种形态，查询侧仅提供音频与唇部视频并输出是否匹配的概率。MISP 2026 把这一任务组织为 3 模态开放词表评测，分为内集与外集 2 种盲测条件，内集侧重词表内与已见说话人，外集侧重词表外与未见说话人，统一以 AUC 与 EER 计分，AUC 越高或 EER 越低分别表示区分能力更强与错误更低。

数据集层面给任务增加了 2 处难度，约 25% 的负样本在发音上与注册词易混淆，查询音频则混入真实录制的背景噪声。MISP-QEKS 由 LRS2 词级片段在 5 dB、0 dB、负 5 dB 与负 10 dB 下混合而成，总计 193.6 h、9,830 个关键词与 610,000 对，其中训练集为 500,000 对、8,357 个关键词、正负比为 1 比 4，2 个标注评测集各 50,000 对，盲测内集与外集各 50,000 对且标签与查询转写均不公开。

已有主流路线把音频与文本嵌入对齐，但忽略了噪声下依然稳定的唇动线索，官方基线虽然配有跨模态注册查询匹配器、唇形引导去噪与音素级多模态一致模块，其 Whisper-Tiny 音频前端在噪声查询下仍显脆弱。论文的判断是匹配器拓扑与目标本身有效，瓶颈在表示前端与训练安排，因此保留匹配器与目标，只替换编码器、增加融合与重排噪声课程，使全部增益可归因于前端表示与训练策略。

对初学者而言，可把输入输出记成一对注册查询二元组，文本给出待查词的音素序列，音频与唇部视频给出待搜内容，输出为匹配概率。评价时既看标注集上的可控对比，也看盲测集上的最终排名，盲测集在任何训练阶段均不得使用，而标注的外集未见部分在最终提交的阶段 D 中被复用为额外训练数据，这一点直接影响外集标注分数的乐观程度。

### 冻结双流前端、门控融合与可训练匹配器的 4 段流水线总览

系统按离线特征提取、门控双流音频融合、3 模态匹配与决策 4 个阶段组织，刻意冻结基础模型编码器，只训练匹配器侧的投影、融合、去噪与打分部件。第一阶段把 Qwen3-Omni-30B-A3B-Instruct 的音频塔与视觉塔取出并冻结，音频编码器处理 128 维对数梅尔谱，输出 1,280 维、12.5 Hz、至多 100 帧的表示，视觉编码器输出 256 维、至多 50 帧的唇区表示，文本使用 256 维、至多 40 个词元的按音素解码状态，训练时以一定概率从干净或噪声特征库中采样，推理时使用干净特征。

下图把注册侧与查询侧的不对称输入、离线冻结分支、融合分支、匹配器内部与决策输出放在同一张全景中，阅读时可先对照左右两端的输入输出，再看中间 2 块可训练部件如何承接冻结特征。图中火焰标记表示可训练，雪花标记表示冻结，箭头区分文本、视频与 2 路音频的走向，右侧 600 维向量到单个对数几率的收缩是全文唯一的决策收缩点。

[![原论文 Fig. 1：End-to-end pipeline. Stage 1 extracts all features offline with frozen encoders, Stage 2 applies…](https://arxiv.org/html/2612.12641v1/diagram1.png)](https://arxiv.org/html/2612.12641v1/diagram1.png)

*论文图 1：端到端 3 模态检出流水线：离线冻结编码器提特征，经门控双流音频融合与匹配器输出匹配概率（原论文 Fig. 1）。*

承接上图，第二阶段把约 50 Hz 的 WavLM-Large 帧插值到长度为 \(T\) 并投影，再与 Qwen3-Omni 音频帧拼接融合，第三阶段把文本、视频与音频投影到共享 128 维空间，依次做唇形引导去噪、多模态适配与 6 路配对打分，第四阶段把 6 个 100 维嵌入拼成 600 维向量，经线性层得到对数几率 \(z\)，再经 S 形函数得到匹配概率。贯穿全文的张量主线是帧率由高向低压缩后再由融合补偿，维度由 1,280 维与 1,024 维向 128 维共享空间再向 100 维配对嵌入收缩。

#### 信号规格与分支分工

- 文本分支提供音素级注册约束，视频分支提供噪声下稳定的唇动约束，2 路音频分支分别提供高层语义对齐与高时间分辨率声学细节，前者来自 Qwen3-Omni 的 12.5 Hz 表示，后者来自 WavLM-Large 的约 50 Hz 表示，两者在长度 \(T\) 上对齐后拼接。

- 离线预计算包含按多种信噪比混合的噪声变体，训练动态采样干净或噪声库，推理固定使用干净特征，避免在线编码的大开销。与最近基线相比，改动集中在表示前端与训练安排，保留跨模态匹配器拓扑与目标，替换轻量前端为 Qwen3-Omni 音视频编码器并新增门控残差融合。原文未披露采样率、帧长与步长，1 秒样本的具体帧数无法还原。

### 门控双流音频融合、唇形引导去噪与 6 头配对打分

门控融合要解决的是低词元率压缩短关键词时间细节的问题，记 Qwen3-Omni 帧为 \(A_{q}\)，插值投影后的 WavLM 帧为 \(A_{w}\)，拼接为 \(u\) 后同时送入门控分支与变换分支。门控 \(g\) 由 S 形函数产生，2 层多层感知机给出补偿项 \(f(u)\)，最终输出为 \(A_{q}\) 加上逐元门控后的补偿，这种残差形式在 WavLM 无信息时可安全退回 Qwen3-Omni，仅投影层、2 层网络与门控矩阵参与训练。

匹配器侧先把 3 模态投影到共享 128 维空间，视觉门控模块在查询唇序列上做交叉注意力并预测掩码 \(m\)，以残差方式对音频做去噪并接受干净特征监督，多模态适配模块通过交叉替换时间对齐的音频视频帧，并把按音素池化后的向量拉向文本音素嵌入。打分时每个注册查询模态对先算余弦相似矩阵，再经平滑、变换器与门控循环单元汇总为 100 维嵌入，6 个子集头在训练中各自计分，主头把 6 个 100 维向量拼成 600 维向量并映射为对数几率。

\[\mathcal{L}=\!\!\sum_{m\in\mathcal{M}}\!\!\mathcal{L}_{\mathrm{BCE}}^{(m)}+0.1\!\sum_{c\in\mathcal{C}}\!\mathcal{L}_{\mathrm{con}}^{(c)}+0.5\,\mathcal{L}_{\mathrm{align}}+\lambda_{\mathrm{d}}\,\mathcal{L}_{\mathrm{denoise}},\]

上式是全文唯一的训练总目标，集合 \(M\) 含 6 个二元交叉熵头，集合 \(C\) 含 6 个音素级对比项，\(L_{align}\) 为多模态适配的均方误差，\(L_{denoise}\) 为去噪后与干净音频特征经归一化后的散度，\(\lambda_{d}\) 为去噪权重。直觉上 6 个二元头从不同模态子集约束同一匹配事件，对比项与均方误差从音素粒度约束跨模态一致，去噪项约束唇形引导后的音频不偏离干净表示。

从极端取值看，若门控全零则融合退化为单流，若掩码全一则去噪分支近似恒等映射，若对比与对齐权重过大则模型可能牺牲判别性而过度追求模态重合。梯度同时流向 6 个二元头、对比分支、对齐分支与去噪分支，其中阶段 D 把去噪权重由 0.01 提高到 0.03，使低信噪比下的干净特征监督更强。推理时仅主头参与决策，其余 5 个头只在训练中起辅助约束作用。

### 4 阶段噪声课程、小波提示调优与参数冻结边界

训练只更新匹配器侧部件，包括投影层、融合模块、视觉门控、多模态适配与打分头，编码器保持冻结并离线提取特征。优化采用带动量 0.9 的随机梯度下降并使用 Nesterov 加速，在 4 张 RTX 3090 上完成。检查点按 1,000 对开发子集上的干净等错误率选择，多检查点集成在标注评测预测上搜索融合权重，内集权重为 0.05、0.60、0.35，外集权重为 0.05、0.85、0.10，分别对应阶段 C、阶段 B 与阶段 A 的打分融合。

下表为四阶段噪声课程的完整安排，列给出初始化来源、轮数、噪声采样概率 \(P_{n}\)、信噪比集合、批量大小与训练数据，行按阶段 A 到阶段 D 递进。其中信噪比列头保留原表 SNRs (dB) 写法，数据格保持集合原样，批量大小按阶段调整，训练数据从训练集扩展至训练集加标注外集，盲测集始终排除在任何训练之外，可直接对照初始化链与噪声范围的扩展节奏。

各阶段信噪比（SNRs，单位 dB）逐阶段扩展：阶段 A 与阶段 B 均为 {3, 6, 9}，阶段 C 扩展至 {3, 6, 9, 0, 5, −5, −10}，阶段 D 为 {0, 5, −5, −10}。

| Stage | Init. | Ep. | Pn | Batch | Train data |
| --- | --- | --- | --- | --- | --- |
| A: Single stream | – | 8 | 0.5 | 16 | train |
| B: Dual-stream | A | 4 | 0.6 | 16 | train |
| C: Full noise | B | 3 | 0.5 | 20 | train |
| D: Outset FT | C | 1 | 0.5 | 20 | train+ eval_unseen |

下表汇总四阶段训练课程的阶段、初始化、轮次、噪声概率、批量与训练数据。阶段 A 从空初始化训练 8 轮，噪声采样概率为 0.5，信噪比范围为 {3, 6, 9} dB，批量大小为 16。阶段 B 以阶段 A 为初始化训练 4 轮，概率为 0.6 并开启双流融合。阶段 C 以阶段 B 为初始化训练 3 轮，概率为 0.5，信噪比扩展为 {3, 6, 9, 0, 5, −5, −10} dB 且批量增至 20。阶段 D 以阶段 C 为初始化仅训练 1 轮，概率为 0.5，学习率为 \(3 \times 10^{-4}\)，去噪权重由 0.01 提高至 0.03，训练数据为训练集加标注外集并重复难负样本。

作为并行探索，小波提示调优直接适配 Qwen3-Omni 的音频与视觉编码器，每层前置 10 个常规词元与 5 个小波词元并冻结主干，随后接 256 维瓶颈的验证头。每个模态独立按 8,357 个训练关键词做闭集关键词辨别，以 ArcFace 目标在约 1M 个片段上训练 10 轮，并按已见开发集选择各模态最优检查点，所得 256 维归一化嵌入替换现成特征后重新训练匹配器。瓶颈嵌入丢掉了匹配器依赖的帧级时间结构，因而整体表现落后于双流融合路线。

### 盲测集阶段性增益、标注集与盲测集背离及未胜出项

评测协议需先讲清公平性前提，标注开发集与标注评测集用于可控对比，盲测内集与外集各 50,000 对用于最终排名且标签不公开，官方基线在盲测集上无可用结果，阶段 D 复用标注外集做额外训练故其标注外集分数可能乐观。论文每个阶段仅报告单种子运行，不做多种子平均，也未报告方差或置信区间，评价指标为自动计算的 AUC 与 EER，未配人工听测，因此结论限于自动区分能力。

下表为原文主结果表的完整呈现，行覆盖官方基线、阶段 A 单流、小波适配编码器、阶段 B 双流融合、阶段 C 全噪声课程、3 检查点融合与阶段 D 外集微调，列覆盖开发集已见与未见、标注评测已见与未见、盲测已见与未见，每格为 AUC 与 EER 的配对值。表后紧贴关键对照展开，不逐行复述全部数字。

| System Official baseline (XEQ+VGM+MAM) [12] | Dev Seen – | Dev Unseen – | Eval (labeled) Seen 0.8594/21.60 | Eval (labeled) Unseen 0.8544/21.49 | Challenge Eval (blind) Seen – | Challenge Eval (blind) Unseen – |
| --- | --- | --- | --- | --- | --- | --- |
| Stage A: single audio stream | 0.9631/10.12 | 0.9791/6.92 | 0.9541/11.57 | 0.9734/7.80 | 0.8377/24.11 | 0.8541/22.60 |
| WPT-adapted encoders | 0.9678/8.90 | 0.9812/6.37 | 0.9592/10.56 | 0.9767/7.14 | 0.8513/23.03 | 0.8598/22.15 |
| Stage B: dual-stream fusion | 0.9643/10.79 | 0.9806/6.39 | 0.9598/11.31 | 0.9790/7.12 | 0.8611/22.49 | 0.8756/21.26 |
| Stage C: full noise curriculum | 0.9649/11.47 | 0.9786/7.70 | 0.9597/11.73 | 0.9785/8.12 | 0.8753/22.19 | 0.8917/20.66 |
| Three-checkpoint fusion | 0.9693/10.10 | 0.9811/6.59 | 0.9651/10.68 | 0.9811/6.93 | 0.8770/21.76 | 0.8934/20.36 |
| Stage D: outset fine-tuned† | 0.9761/9.21 | 0.9904/5.04 | 0.9707/9.79 | 0.9978/2.22 | 0.8994/19.49 | 0.9365/15.10 |

跨行趋势显示，每版系统在标注集上均优于官方基线，阶段 B 单独把标注未见 EER 从 21.49% 降至 7.12%。盲测集上阶段 B 相对阶段 A 提升约 2.3 与 2.2 个 AUC 点，阶段 C 进一步提升约 1.4 与 1.6 个点，多检查点集成带来小幅额外增益，阶段 D 相对集成在外集提升约 4.3 个点、在内集提升约 2.2 个点，最终以 0.8994 与 0.9365 的内集与外集 AUC 取得首位，小波变体在盲测 2 条件下优于阶段 A 但落后于双流融合阶段。

#### 背离、消融缺失与负结果

- 标注集上未见条件持续易于已见条件，与基线相反，说明基础模型表示向新词迁移的代价较小，而标注集上阶段 C 略逊于阶段 B 却在盲测集上反超，恰因其噪声课程针对退化声学条件。这一背离表明干净条件下的排序不能直接搬到退化条件下，阶段 C 在干净标注集上的小幅回落恰为全噪声课程在盲测集上反超埋下伏笔。

- 消融层面缺少单模块逐项剔除，仅能以阶段递进近似归因，未单独量化视觉门控与多模态适配的贡献，小波路线因瓶颈丢掉帧级结构而落后即为一处结构性负结果。原文未提供视觉门控与多模态适配各自关闭后的定量变化，也未报告方差与置信区间，因此阶段间小幅差距的归因仍停留在阶段递进层面。

- 未胜出项包括阶段 A 在盲测集上明显低于标注集、小波系统在中等查询噪声下退化并在负 10 dB 处大幅下降，以及官方基线盲测缺失使盲测首位无法与基线同场对比。此外，开发集已见 EER 上小波变体的 8.90% 优于阶段 D 的 9.21%，说明阶段 D 并非在全部 EER 列上最优，AUC 最优与 EER 最优并不完全重合。

### 首位结论成立的前提、复现核对与工程选型建议

首位结论成立依赖 3 个前提，盲测集严格未参与训练保证排名可信，阶段 D 的额外增益部分来自复用标注外集与难负样本因而其标注外集 0.9978 的 AUC 不可视为泛化证据，单种子与无方差报告意味着阶段间小幅差距可能受随机性影响。若把标注集上的排序直接搬到部署环境，还需注意标注与盲测之间存在明显落差，噪声课程在干净条件下并无优势，其价值只在退化声学下显现。

复现核对需区分 3 件事，作者代码仓库当前可用且说明文档覆盖安装与微调但完整性仅为部分，权重是否提供下载与系统能否直接运行在原文与本次可达证据中均未明确，盲测计分依赖 Codabench 且标签不公开。训练复现应锁定 4 阶段初始化链、噪声概率、信噪比集合、批量大小与去噪权重切换，并以 1,000 对开发子集的干净 EER 选择检查点，集成权重需按内集与外集分别取对应 3 元组。

工程选型上，若追求盲测鲁棒且可接受离线特征与额外微调代价，应选阶段 D 单模型，若只能使用标注训练数据则应选阶段 C 或 3 检查点融合，若编码器不可替换且算力受限可考虑小波提示路线，但须接受瓶颈嵌入丢失时间结构带来的上限损失。原文未披露延迟、实时率与显存开销，也未验证流式分块与前瞻缓存，实际部署前应在目标信噪比与说话人条件下补测 EER 与计算代价，不宜仅凭 AUC 首位直接上线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Qwen3-Omni 音频为 128 维对数梅尔谱输入、1,280 维、12.5 Hz、至多 100 帧，唇部视频 256 维、至多 50 帧，文本按音素 256 维、至多 40 个词元，WavLM-Large 约 50 Hz 插值对齐，共享空间 128 维，原文未披露采样率与帧移
- **训练与评测数据**：MISP-QEKS 总计 193.6 h、9,830 个关键词、610,000 对，训练集 500,000 对含 8,357 个关键词且正负比为 1 比 4，标注评测各 50,000 对，盲测内集与外集各 50,000 对且严格不参与训练
- **算力与训练耗时**：仅训练匹配器侧投影、融合、门控与打分部件，官方编码器离线冻结提取特征，使用 4 张 RTX 3090 与带动量的随机梯度下降
- **核心超参数与配置**：动量 0.9 的随机梯度下降，阶段 D 学习率 0.0003 单轮，去噪权重 0.01 在阶段 D 取 0.03，噪声采样概率与信噪比范围按 4 阶段课程推进，细节见训练课程表
- **推理速度与部署开销**：推理使用干净特征离线提取，多检查点分数融合权重在内集为 0.05 比 0.60 比 0.35，在外集为 0.05 比 0.85 比 0.10，原文未披露延迟与显存
- **开源产物与协议状态**：作者代码仓库当前可用，说明文档覆盖安装与微调但内容尚不完整，未说明权重与演示页的长期可用状态
- **附录与补充材料要点**：原文无附录证明，关键补充为官方基线结构说明、小波提示调优的闭集辨别设置与盲测由 Codabench 计分

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.12641v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：Stage B 在有标签 Eval-unseen 上 EER 从官方基线 21.49% 降至 7.12%，AUC 达 0.9790，显著优于基线并验证冻结基础模型向新词迁移能力。

- 核心优势：最佳单模型 Stage D 在盲测 Challenge Eval 上 inset AUC 0.8994 与 outset AUC 0.9365 均为表内最高，outset EER 为 15.10% 并获官方主排名第一。

- 核心优势：门控残差融合以 S 形门控加两层感知机补偿 12.5 Hz 压缩且无效时可退回原表示，盲测 Stage B 较单流 Stage A 提升 2.3/2.2 个 AUC 点。

- 主要短板：全文每阶段仅报告单一种子单次运行且检查点按 1k 对开发子集干净 EER 选择，未平均多种子且无方差与显著性检验。

- 主要短板：Stage D 复用有标签 Eval-unseen 补充训练故其 Eval-unseen 列 0.9978/2.22% 可能偏乐观，作者已明确提示且盲测外推需谨慎。

- 主要短板：推理使用未额外混噪特征且无推理时延吞吐功耗实测，不覆盖 -10 dB 以下、强重叠语音或端侧实时部署。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
