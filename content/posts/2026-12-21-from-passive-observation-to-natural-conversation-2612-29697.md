---
title: "From Passive Observation to Natural Conversation with a Multimodal fMRI Foundation Model"
date: 2026-12-21
draft: false
tags: [刺激到脑响应预测, 迁移学习, 多模态学习, 脑信号, 音视频]
categories: [论文速递]
description: "为检验被动感知预训练能否迁移到自然对话，本文将 TRIBE v2 改为双说话人音频合并的全脑编码器，在留出运行、跨语料与留参与者设置下超过线性及说话人状态基线，但超越状态的刺激增量通常只有 \\(\\Delta z\\approx0.01\\)，并受小样本、头动去噪与离线双向窗口限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.29697"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自然对话中的全脑预测：被动感知预训练如何迁移"
paper_digest_original_title: "From Passive Observation to Natural Conversation with a Multimodal fMRI Foundation Model"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.29697v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.29697v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.29697v1.pdf"
paper_digest_version_manifest_sha256: "61e39e96f98b806566f13cffbb5b7d9131791328172a2b78a4fff56908712832"
paper_digest_primary_task: "刺激到脑响应预测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.brain-response-encoding","label":"刺激到脑响应预测"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.neural","label":"脑信号"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "为检验被动感知预训练能否迁移到自然对话，本文将 TRIBE v2 改为双说话人音频合并的全脑编码器，在留出运行、跨语料与留参与者设置下超过线性及说话人状态基线，但超越状态的刺激增量通常只有 \\(\\Delta z\\approx0.01\\)，并受小样本、头动去噪与离线双向窗口限制。"
paper_digest_reader_sections: [{"heading":"自然对话中的全脑编码为何不能只靠被动观看","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把单人感知模型改造成双说话人对话编码器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 s 窗口如何经过三条冻结支路与共享主干","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、掩码损失与评估协议","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主比较、去噪目标与跨语料迁移给出多少增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"剥离说话人状态、头动与时序后还剩哪些增量","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论适用边界、头动歧义与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KTH Royal Institute of Technology"],"name":"Ricardo Santana"},{"affiliations":["KTH Royal Institute of Technology"],"name":"Ekaterina Torubarova"},{"affiliations":["Stockholm University"],"name":"Julia Udden"},{"affiliations":["KTH Royal Institute of Technology"],"name":"Andre Pereira"}]
paper_digest_abstract_sha256: "82d49d11297084e389c814da35086a5a04bf50b4b4bbbf3dc242704e9f883ed6"
paper_digest_sidecars: {"citation.bib":{"sha256":"afa41aeb2565e742bdbc80ff8fd76b3df7d357c69879693749a64ac5a87fedc6","url":"/audio-research-portal/client/papers/2026-12-21/2612-29697/citation.bib"},"citation.json":{"sha256":"c339da8d7ffd7c9eb83b59041d7fb204e1360505711f1a5d727d43c02088e569","url":"/audio-research-portal/client/papers/2026-12-21/2612-29697/citation.json"},"citation.ris":{"sha256":"d39de7826e0fb30feaeb4b47a63686b043568c8a79f29cbec7424e77cefafcb5","url":"/audio-research-portal/client/papers/2026-12-21/2612-29697/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bb67ac6a3ba593eb86e885703f80149dcca6afde001337f8b7b3eac72341be9d","url":"/audio-research-portal/client/papers/2026-12-21/2612-29697/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3536b7494636eb1e9fe19ec8c15dcbfaa6f4722f5a66f52ff94ef795abfcad9a"
paper_digest_api_reader_plan_sha256: "8c68319953918f07eaa016c04e7fe92e49aa7e2c10e4f5ec1b11b6b43c9b85a3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fb0ac2953e72fb7796feb752436e724a2524014694fd2d9d2a92b4c308b17324"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f80de62302f12167a471d93d67fde2b41e8e4e50aae6efd1b6c90c3503aa7e31"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e748c2ce87ea8fc9aaea703c966fe668a5abee0b1259b8778600ea09f68e550c"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d1127bb4170ce7c5cb8fac50444a49e8e997475fd594aaef3dcf1e690b6dbcab"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 自然对话中的全脑预测：被动感知预训练如何迁移

> 英文题目：*[From Passive Observation to Natural Conversation with a Multimodal fMRI Foundation Model](https://arxiv.org/abs/2612.29697v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[刺激到脑响应预测](/audio-research-portal/papers/?concept=task.brain-response-encoding)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)；[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.8/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Ricardo Santana：KTH Royal Institute of Technology
- Ekaterina Torubarova：KTH Royal Institute of Technology
- Julia Udden：Stockholm University
- Andre Pereira：KTH Royal Institute of Technology

## 📌 核心摘要

**问题与瓶颈：** 自然对话中的功能磁共振成像（fMRI）编码模型需要把对话双方的语音、文本和对方视频映射到全脑血氧水平依赖（BOLD）信号，而现有 TRIBE v2 等全脑基础模型几乎只在被动观看影片或听取叙事时预训练。自然对话还同时受说话状态、说话引发的头动和固定任务时序影响，因此较高的预测相关可能只反映轮次结构，而非具体说了、听到了或看到了什么。论文检验被动感知预训练能否迁移到自然对话，并检查刺激特征能否在非线性说话状态基线之外增加预测力。

**核心思路与方法架构：** 实质增量是在 TRIBE v2 中为被试和对话伙伴各设一条音频投影支路，再用新初始化的线性层合并回原单音频位置；投影器、8 层 Transformer 主干和被试条件读出层从被动预训练检查点微调，Llama-3.2-3B 文本、Wav2Vec-BERT 2.0 双路语音和 V-JEPA 2 视频提取器保持冻结。提取器在 2 Hz 网格上给出特征，随后重采样到 1 s 的 BOLD 网格；预测目标带 5 s 血流动力学偏移。任一 1 s 时刻的输入窗口覆盖 100 个重复时间（TR），经投影、拼接、主干和“每名被试一行加通用一行”的读出层预测全部 20,484 个皮层顶点；训练按 run 做十折交叉验证，并在通过逐帧位移（FD）筛选的时间点上最小化预测与实测 BOLD 的均方误差。

**关键实验与核心对照：** 评估另设仅输入“产出、理解、重叠、静默”4 类状态的同架构非线性模型、嵌套输入模型、岭回归、两种去噪目标、静默时段及任务时序对照，没有检索或相似度匹配环节。在瑞典语 NeuroEngage 的 26 名被试、留出新对话评估中，适配模型的全时点顶点相关 r 为 0.187 ± 0.012，高于四流特征岭回归的 0.160 ± 0.009，原文报告高 17%；最强双音频岭回归为 0.162 ± 0.009。但仅凭说话状态的同架构模型已达 0.178 ± 0.013，因此刺激特征相对独立拟合状态模型的被试级 Fisher-z 配对差值为 Δz +0.009，嵌套设计为 +0.011，两种去噪目标下为 +0.012 与 +0.014。随机初始化双路模型为 0.170 ± 0.014；相对微调主干，冻结全部预训练权重、仅训练读出层和音频合并层为 0.170 ± 0.012，造成每名被试、每个目标 Δz = 0.018 的代价，并低于状态模型，显示预训练初始化和主干微调都必要；GPU/CPU 型号、显存、训练时长或推理实时率（RTF）等资源开销原文未报告。

**适用边界与深读导览：** 去噪使绝对相关降至 6P 目标的 0.123 ± 0.008 和 24P+CC 目标的 0.092 ± 0.005，却扩大了相对状态模型的 Fisher-z 差值。跨语料时，NeuroEngage 适配模型在法语 Rauchbauer 上零样本 r 为 0.100 ± 0.009，高于原始 TRIBE v2 的 0.018 ± 0.005；在 Rauchbauer 微调后，本文初始化达到 0.283 ± 0.015，高于 TRIBE v2 初始化的 0.250 ± 0.014，但后者仍低于该语料的说话状态模型 0.258 ± 0.015。结论限于每段双人、单向伙伴视频、约 30 分钟或 12 分钟被试数据的小样本语料；从被试未说话的静默时段看，全脑刺激增益不显著，只在部分听觉和语言网络上成立，单靠文本不带来可靠嵌套增量。作者也说明缺少噪声上限、部分迁移比较只用 1 个种子，且拟合模型差值不等于对语言、声音或视觉成分的方差分解。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ricardocsantana/dialog2brain> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自然对话中的全脑编码为何不能只靠被动观看

功能磁共振成像（fMRI）编码模型处理的是一个有时间对齐的预测问题：给定某一时刻附近及窗口内的文本、声音与画面刺激特征，预测全脑数万个顶点的血氧水平依赖（BOLD）响应。TRIBE v2 这类基础模型已在电影、叙事等被动观看或聆听材料上表明，多模态特征经过时间主干可以拟合全脑响应；真实对话中的人会轮流说、听并随时重叠，对方的话也会改变自己下一句要说什么。因此工作重点落在检验：被动感知学到的表示能否迁入这种互动场景。

对话带来三个需要单独处理的混淆。第一是说话人状态：说话、倾听、双方重叠与沉默对应不同且分布广泛的脑活动，状态之间何时切换也带结构；仅追踪谁在何时说话就可能取得不低预测。第二是头动：说话会带动头部运动，这类伪影与语言刺激同时发生，容易把动作伪影算成神经响应。第三是任务时序：若扫描由固定长度区块组成，距区块开始的时间本身就能预测响应。线性回归可以减掉线性成分，非线性模型仍可能利用这些量，因此需要同一个非线性架构下的状态基线，并同时对照线性基线。

论文把迁移与刺激增量分开处理：预训练迁移通过在 NeuroEngage 上微调并用独立的 Rauchbauer 语料检验；刺激增量比较同一架构只给 4 种说话人状态与同时给状态、文本、双路音频和视频的模型。头动若直接作为输入，会拿被预测的 BOLD 来估计参数并泄漏目标信息；作者另拟合两套线性去噪目标 6P 与 24P+CC，同时保留实测目标。任务时序在固定 1 min 区块的 Rauchbauer 上另用不含刺激输入的日程模型测量。

与只把语言特征放到残差上的线性研究相比，本文关注多模态刺激内容在非线性状态模型之上是否还有可重复的增益。评价对象取 20,484 个顶点的连续 BOLD 响应；指标先在每位参与者内算逐顶点 Pearson 相关，再汇总，最后让参与者等权进入组均值。该口径要求先在参与者内部计算逐顶点相关；若把时间点或顶点合成一个相关系数，长会话或活动更强的区域会改变权重。

### 把单人感知模型改造成双说话人对话编码器

#### 两套对话语料与冻结特征

NeuroEngage 提供瑞典语人类—人类对话，26 名参与者各完成 3 段 10 min，约 30 min/人，共 78 次可用扫描运行；Rauchbauer 提供法语对话，25 名参与者各完成 12 段 1 min，平均每人 11.9 ± 0.6 min，共 297 次运行或区块。两套语料均为参与者与对话方通过双向音频和单向对话方到参与者的视频互动，本文使用人类—人类条件。NeuroEngage 平均每分钟 6.8 ± 1.0 个话轮、每个话轮持续 7.0 ± 1.4 s，Rauchbauer 为 12.6 ± 1.5 个话轮、3.4 ± 0.5 s，沉默占比也更高；两语料的对话节奏因此不同。

预处理用 fMRIPrep v21.0.1，并用 Neuralset 投影到 fsaverage5 表面，按每次运行去趋势并标准化，再把约 1.2 s 的重复时间（TR）重采样到 1 s。冻结嵌入位于 2 Hz 网格，随后特征降采样到同一 1 s BOLD 网格；原文对具体重采样关系留白。目标携带 5 s 血流动力学偏移。3 种特征提取器分别为 Llama-3.2-3B（滚动 1,024 词上下文）、Wav2Vec-BERT 2.0（每位说话人的音频每 60 s 分块）和 V-JEPA 2（4 s 视频块）。音频在扫描仪内用 Adobe Enhance Speech 增强，并由 Montreal Forced Aligner 生成词时间戳；文本仅含词语内容，说话人标签未加入。

#### 相对 TRIBE v2 的改写与汇合路径

相对原 TRIBE v2 的实质增量有两点。其一是把原来单一路音频拆成参与者与对话方两条独立声道，各走一份预训练音频投影层，再用新初始化的线性合并层压回单个音频槽位；消融替代方案是在提取特征前先混合两路波形。其二是在相同时间窗上联合文本、合并音频和视频，并保留参与者条件读出。冻结范围为 3 种特征提取器；投影层、8 层时间主干和参与者读出均从 TRIBE v2 检查点加载并微调，音频合并层从新初始化开始训练。原模型在 720 名参与者、超过 1,000 小时的被动感知 fMRI 上预训练，随机初始化对照用于衡量预训练的贡献。

下面的架构图把数据采集与模型路径放在一起：左侧说明参与者与对话方如何通过音频和单向视频互动，右侧说明文本、双路音频与视频 3 条特征支路如何经过投影、合并、共享时间主干和参与者条件读出得到全脑响应。读图时可先看声道的颜色对应，再看哪些模块冻结、哪些模块加载自 TRIBE v2 并继续训练。

![原论文 Figure 1：Overview of the experimental setup and the adapted TRIBE v2 architecture.](/audio-research-portal/images/papers/2612.29697/figure-1-fa7c08135aaed357.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：对话采集与改编架构：双向音频、单向视频，以及文本、双路音频和视频在 TRIBE v2 主干中的汇合路径（原论文 Figure 1）。*

图左侧显示参与者为蓝色、对话方为橙色，双方各有独立语音，而视频只从对话方流向参与者；右侧中，圆角框颜色与火焰、雪花标记区分可训练权重、冻结提取器和新模块。文本经 Llama 3.2、两路音频经 Wav2Vec-BERT 2.0、视频经 V-JEPA 2 提取后各自进入投影层；两路音频在进入 8 层 TRIBE v2 编码器前由新线性层合并，最终由参与者条件读出层输出 20,484 个顶点的 BOLD 预测。

### 1 s 窗口如何经过三条冻结支路与共享主干

#### 一个 1 s 样本的输入

取 NeuroEngage 某次扫描运行中的一个目标时点，并围绕它的 1 s 刺激作为具体样本。该 1 s 内参与者与对话方的录音位于两个独立声道；原文对采样率、量化位数与编码格式留白，因此原始波形点数只能记作每个声道的 \(f_s\) 个样本。两条音频各自放入 60 s 带上下文的块，送入冻结的 Wav2Vec-BERT 2.0；同一时点的文本取滚动 1,024 词上下文送入 Llama-3.2-3B，视频取包含该时点的对话方 4 s 视频块送入 V-JEPA 2。

原文将冻结嵌入描述为位于 2 Hz 网格，随后说明特征降到 1 s BOLD 网格，具体采样核或插值方式留白；按 2 Hz 中间表示理解，这段 1 s 对应 2 个特征位置，下面统一以 BOLD 的 1 个 TR 为单位标槽位。原文对 Llama-3.2-3B、Wav2Vec-BERT 2.0 与 V-JEPA 2 的原始输出维度也留白。可以确定的是，各模态经各自投影层进入同一宽度；状态基线的 4 维输入投影到 1,152 维，结合全模型共享宽度描述，可把每个模态槽位追到 1,152 维，这由结构关系推得，原文逐项报告的投影层形状以这些信息为限。

#### 合并、时间窗口与读出

在一个 TR 的采样位置，参与者音频与对话方音频各得到一个 1,152 维向量：两条音频分支共用图中所画的同一个冻结 Wav2Vec-BERT 2.0 提取器框，但输入来自各自声道，并各走一份音频投影层。新初始化的线性合并层把两个向量合成一个 1,152 维音频槽位；文本投影给一个 1,152 维槽位，视频投影给一个 1,152 维槽位。于是每个 TR 有文本、合并音频、视频三个模态槽位，再与所在共 100 个 TR 的窗口 1 起送入 8 层时间主干。整个路径依次为特征提取、投影、音频合并、时间编码和读出，属于连续脑编码器；原文对三槽位拼接后是否再展平、注意力头数与码本均留白。

时间主干在 100 TR 窗口上双向处理，当前 TR 的预测直接由编码器读出，并利用窗口内前后两侧上下文。输出经参与者条件线性读出层映射到全部 20,484 个顶点；每个参与者有一行专属权重，另有由参与者丢弃概率 0.1 训练出的通用权重，用于零样本或未见参与者。除各模态投影到 1,152 维和最终顶点数外，原文对模型总参数量、层内宽度细节、缓存方式或采样步数留白。

窗口划分也决定时序：NeuroEngage 取 100 TR 窗口、步长 100，窗口彼此互斥；Rauchbauer 的区块只有 60 TR，被零填充到一个 100 TR 窗口，填充时点不计分。以 1 s 样本为标记时，实际预测依赖整个 100 TR 上下文；对 Rauchbauer 还会看到补零后的窗口。原文对在线流式、前瞻窗口、缓存大小、实时因子、首字延迟（TTFA）与显存留白；该模型按双向窗口计算，服务形态仍待补充。

### 冻结边界、掩码损失与评估协议

训练目标是在有效 TR 上求和的掩码均方误差：对参与计分的时点集合 \(T_m\)，先算每个顶点预测与目标的平方误差，再对时点数和顶点数 20,484 取平均。未掩码时点与全部 20,484 个顶点共同进入同一个标量损失，全脑顶点均保留。两种去噪目标的重新拟合中，逐帧位移（FD）> 0.5 mm 的时点从损失和所有指标中剔除；6P 是平移与旋转共 6 个刚体参数再加 0.008 Hz 余弦高通，24P+CC 是 6 参数及其导数与平方组成的 24 个运动回归量，再加 5 个解剖 CompCor 成分和同一高通。说话人状态掩码训练只改变计入损失的 TR，输入仍保留完整上下文。

优化沿用 TRIBE v2 的主要设置：Adam、学习率 0.0001、单周期调度并预热 10%、批大小 8、模态丢弃概率 0.3，最多训练 30 轮，较原来的 15 轮延长，并保留验证损失最低的检查点。验证损失对全部 TR 计算，即使训练只用某一说话状态，也保证模型选择口径可比。模态丢弃会把整条输入流置零，因此单输入状态模型关闭该操作，以保持输入有效。

NeuroEngage 的全部条件包含状态掩码训练都使用 3 个随机种子 33–35；Rauchbauer 的迁移和单独拟合状态模型因算力只用一个种子，嵌套模型用 3 个种子复核。评价按扫描运行做 10 折交叉验证并在参与者间平衡：每次运行恰好测试一次，每位参与者每一折都有训练运行，所以标题结果衡量的是已见参与者对新对话的泛化。未见参与者另做五折留参与者交叉验证，只用通用读出层。

更新边界上，3 种提取器始终冻结；微调路径更新各模态投影层、音频合并层、8 层主干和参与者读出。冻结对照只训练参与者读出与音频合并。线性对照为每位参与者在其非测试运行上单独拟合岭回归，使用有限冲激响应（FIR）延迟；标准 9 s 窗加上 5 s 偏移覆盖 0–8 s 血流动力学滞后，另有 ±50 s 的 100 s 窗以与 TRIBE 上下文等长。岭回归可以使用 TRIBE 本来留作验证的运行，且惩罚系数按顶点优化；还比较了按特征带分别设惩罚的版本，后者在主拟合中略差。

### 主比较、去噪目标与跨语料迁移给出多少增益

#### 指标口径与统计检验

评价先把每个顶点的预测—实测 Pearson 相关 \(r\) 做 Fisher \(z\) 变换，再在顶点、运行、折和种子上平均，得到每位参与者的一个分数；随后报告参与者间均值与均值标准误（SEM）。这一口径先让每位参与者等权，再算组均值，时间样本与顶点均不合并为单一相关。方向是 \(r\) 与 \(z\) 越高越好；组间比较用参与者级双侧配对符号翻转置换检验，重采样 499,999 次，并在相关比较族内做 Holm 校正；高于随机水平的判断用单侧单样本 \(t\) 检验。逐顶点图用 Benjamini–Hochberg 错误发现率（FDR）校正。

#### NeuroEngage 主比较与内部消融

在展开各去噪目标和迁移结果前，先把全时点实测目标上最关键的参与者级均值列在一起。下表摘取模型与线性和状态基线的主要对照，数值是留出扫描运行上的全脑平均 \(r\)；去噪目标的对应值、随机初始化对照和训练掩码消融另在随后说明。

| 模型或条件 | 留出运行全时点实测 \(r\) |
| --- | --- |
| 双路音频、TRIBE v2 初始化微调 | 0.187 |
| 说话人状态 TRIBE | 0.178 |
| 两路音频岭回归（最强线性） | 0.162 |
| 文本、双路音频与视频岭回归 | 0.160 |
| 说话人状态岭回归 | 0.156 |

表中 0.187 与使用文本、双路音频和视频的岭回归值 0.160 相比高出约 17%，与最强两路音频岭回归值 0.162 相比高出约 15%；仅输入说话人状态时序的 TRIBE 模型已达 0.178，说明非线性状态结构本身是很强的对照。表内各行按出现顺序的参与者间均值标准误分别为 0.012、0.013、0.009、0.009 与 0.007。相对线性模型的表面优势中有相当一部分来自说话人状态；刺激内容是否还有增量，要看后面对状态模型的直接比较。

在两种去噪目标上，双路模型在 6P 为 \(0.123\pm0.008\)、在 24P+CC 为 \(0.092\pm0.005\)，使用全部四类输入的岭回归相应为 \(0.091\pm0.005\) 与 \(0.065\pm0.003\)，相对领先扩大为 35% 与 42%，作者报告全部 26 名参与者改善且 \(p<0.001\)。绝对准确率同时明显下降，说明“相对优势更大” 与“去噪后预测更准” 是两回事。各去噪差值均在同一 6P 或 24P+CC 目标内重拟合得到。

初始化与冻结边界显示收益来源。双路音频从预训练初始化改为随机初始化时数值差为 0.017，合并音频相应差为 0.032，作者对两者均报告 \(p<0.001\)；分离两路说话人音频相对预先混合波形的增益在随机初始化下为 0.020，在预训练主干上全时点仅为 0.005（\(p=0.13\)）。后者在言语理解时点可靠（+0.010，\(p<0.05\)），并在两种去噪目标上分别报告全时点 \(\Delta z\) 差值为 +0.007 与 +0.006（\(p<0.01\)）。冻结全部预训练权重、只训练参与者读出与音频合并后，全时点从表中的完整微调值降到 0.170，并低于仅状态模型；作者报告冻结在每个目标、每位参与者都损失 \(\Delta z=0.018\)。仅用理解时点训练在理解时点得 0.160，低于全时点训练的 0.172（\(p<0.001\)）；仅用说话时点训练得 0.125，也低于全时点训练的 0.132（\(p=0.02\)）。

#### 跨语料和参与者泛化

跨语料结果需要看各自语料的状态基线：Rauchbauer 的状态基线本身是 0.258，而 NeuroEngage 前表所列的状态基线更低。作者因此用各自语料基线或同语料初始化条件比较：在 Rauchbauer 零样本时，原始 TRIBE v2 为 \(0.018\pm0.005\)，改编模型为 \(0.100\pm0.009\)；继续在该语料训练后，原始初始化到 0.250，改编初始化到 0.283（\(p<0.001\)）。反向迁移弱得多：在 Rauchbauer 上训练后的模型零样本预测 NeuroEngage 只有 0.053；继续用 NeuroEngage 原始读出评价时保留 0.166，约为原值的 89%（\(p<0.001\)）。

参与者泛化也需与零样本分开。原始 TRIBE v2 在 NeuroEngage 零样本为 \(0.021\pm0.003\)，改编模型对未见参与者达到 \(0.076\pm0.006\)；若把已见参与者通过通用读出评分，会得到 \(0.092\pm0.007\)，比真正未见参与者高 0.016（\(p=0.001\)），因为主干在训练时已经见过这些人。因此新参与者准确率以 0.076 报告；0.092 对应已见参与者经通用读出层的评分。

### 剥离说话人状态、头动与时序后还剩哪些增量

#### 说话人状态与刺激增量

4 种说话人状态由说话人分离标注得到：标注说明每一时刻是参与者发言、对话方发言、双方重叠还是沉默；这里关注谁在何时说话。模型在 100 TR 窗内看到每个 TR 的状态序列，因此能学习持续时长、先后次序和切换前后的非线性影响。仅给状态时，线性岭回归与同一 TRIBE 主干的数值都在前表；非线性状态模型超过所有岭回归，属于强对照。

上下文延长到 100 s 后，线性模型仍低于状态网络。状态岭回归相对 9 s 只有作者报告未达可靠的提高（\(p=0.19\)，值为 0.169），并低于 TRIBE 状态模型。线性模型在状态上加入音频相对状态只有 \(\Delta z=+0.006\)，两种窗口下刺激均未给岭回归带来可靠改善。非线性主干则不同：完整模型相对单独拟合状态模型在实测目标为 +0.009、6P 为 +0.012、24P+CC 为 +0.014，嵌套状态+ 刺激相对状态为 +0.011，未见参与者嵌套增量为 +0.015。这些差值来自两套已拟合模型之间的比较，属于预测差；刺激项会吸收低层声音和画面方差。

文本在残差上的解释力与留出预测增益需要分开看。若先从 BOLD 回归说话、倾听与重叠，文本仍能在每名参与者的残差中给出正的平均 Fisher \(z\)（\(\bar z=0.042\)）；若先拟合说话人状态模型，文本残差在 100 s 状态模型后仍保留平均 \(\bar z=0.031\)。把文本与 100 s 状态模型做嵌套拟合时，加入文本反而使留出准确率下降 \(\Delta z=-0.019\)，26 名参与者中没有一名改善（\(p<0.001\)）。原文据此把“能解释残差” 与“能改善预测” 分开报告。

#### 任务日程、运动去噪与静默时点

任务时序对照在 Rauchbauer 最突出：每段对话是固定 1 min 区块，而每个区块又被当作从起点开始的 100 TR 窗口，位置嵌入因而能间接读出区块开始后过了多久。把所有输入都撤掉的日程模型仍达到 0.143，接近嵌套状态模型 0.249 的一半；在此基础上，状态比日程再增加 \(\Delta z=0.111\)，刺激又在状态上增加 +0.023（6P +0.019，24P+CC +0.012）。NeuroEngage 的 10 min 对话没有同样重复区块结构，空输入模型仅 0.007，日程岭回归和跨运行 BOLD 可预测性都在零附近 ±0.02 内。

头动去噪的方向可以反过来检验刺激增量与运动的关系。若增益主要来自头动，去掉运动后应变小；在 NeuroEngage 上，更强去噪使绝对准确率下降，却把相对状态模型的差距从实测目标扩大到 6P 与 24P+CC 的更大值。到静默时点——即目标 TR 前后各 2 s 内参与者都没有开口（±2 s）的 TR——全皮层增益缩小，可靠性随目标变化；听觉网络在 6P 与 24P+CC 上分别有 +0.017 与 +0.016 的可靠增量，语言网络在部分目标上也可靠。在 Rauchbauer，全皮层增益只在实测目标可靠，听觉网络在实测与 6P 上分别达到 +0.073 与 +0.059 的更大值。只给对话方词、音频和视频的静默听觉增量在 Holm 校正后 \(p_{\mathrm{Holm}}\ge0.08\)，静默增益与对话方语言之间的独立归因仍待确认。

#### 全脑增量分布与网络汇总

为了看刺激增量在皮层上的位置，下图把 NeuroEngage 在 6P 去噪目标上、3 个随机种子合并后的每位参与者 Fisher \(z\) 差值投到每个表面顶点，并对通过双侧检验和错误发现率校正的顶点着色。着色对象为顶点；四个视图展示左右半球的外侧面和内侧面。

![原论文 Figure 2：Vertexwise gain of our model over its speaker-state model on the 6P target (participant-level…](/audio-research-portal/images/papers/2612.29697/figure-2-1bb141e3490bb441.png)

*论文图 2：6P 去噪目标上完整模型相对说话人状态模型的逐顶点 Fisher z 差值，着色顶点满足 FDR q<0.05（原论文 Figure 2）。*

图中有左外侧面、左内侧面、右外侧面和右内侧面四个视图，颜色标尺从 −0.04 的蓝色到 +0.04 的红色。满足 FDR 条件 \(q<0.05\) 的着色顶点以红色正向为主；图注报告 29.2% 的受检皮层偏向完整模型，0.02% 偏向状态模型。这个显著范围在单个种子上从 9% 变到 30%，网络层面的分布较稳定，作者报告与实测目标的网络分布相关为 \(r=0.94\)；因此解读侧重网络归属，皮层边界随种子变化。

图 2 给出显著皮层顶点的空间范围，接下来从功能网络层面汇总。下表按 17 个 Yeo 功能网络列出完整模型相对说话人状态模型的网络平均增益；其中 \(\Delta z\) 是准确率经 Fisher 变换后的差值，相对增益的分母是状态模型自身准确率，所以百分比表示相对量，与百分点不同。表中同时给出实测目标与 6P 去噪目标，二者各自使用相应分母。

| Network | Measured ∆z | Measured rel. | 6P ∆z | 6P rel. |
| --- | --- | --- | --- | --- |
| DefaultA | .023 | 10.8% | .026 | 17.4% |
| VisCent | .013 | 5.7% | .022 | 14.1% |
| ContA | .017 | 8.6% | .018 | 15.2% |
| VisPeri | .014 | 5.6% | .018 | 10.0% |
| TempPar | .011 | 6.3% | .015 | 14.1% |
| DorsAttnA | .009 | 5.1% | .015 | 13.5% |
| ContC | .010 | 6.1% | .014 | 14.4% |
| ContB | .010 | 6.1% | .014 | 15.1% |
| DefaultC | .011 | 5.7% | .014 | 13.0% |
| DefaultB | .008 | 4.8% | .012 | 13.1% |
| SalVentAttnB | .009 | 4.7% | .010 | 9.5% |
| SalVentAttnA | .008 | 4.1% | .010 | 8.9% |
| SomMotB | .011 | 4.5% | .010 | 6.3% |
| LimbicA | .004 | 3.2% | .007 | 10.9% |
| DorsAttnB | .004 | 2.6% | .007 | 7.9% |
| SomMotA | .006 | 2.9% | .007 | 5.8% |
| LimbicB | .002 | 1.3% | .003 | 4.1% |

在全部 17 个网络中，实测目标与 6P 的 \(\Delta z\) 都是正值；DefaultA 的实测 \(\Delta z\) 为 0.023、6P 为 0.026，且对应相对增益 10.8% 与 17.4%，四项都在完整 17 行中最高。LimbicB 较小，实测为 0.002（1.3%）、6P 为 0.003（4.1%）。绝对 \(\Delta z\) 与相对增益的排序会随指标变化，例如 SomMotB 的实测 \(\Delta z\) 为 0.011，其相对增益只有 4.5%；两列因此分别解读。

### 结论适用边界、头动歧义与复现前提

#### 证据能外推到多大范围

证据边界首先来自两套小样本语料。每名参与者约 30 min 或 11.9 min 对话，只有单向的对话方视频，且 NeuroEngage 与 Rauchbauer 在区块长度、话轮密度和语言上同时不同，所以二者状态基线的差异需要在这些设计因素共同变化下理解。标题结果还采用已见参与者对新对话的泛化；真正留参与者时，通用读出对已见参与者的评分会明显高于对未见参与者的评分，说明个体读出贡献很大。两语料没有重复刺激，噪声上限仍待估计，因此这些相关系数尚不足以判断还有多少可解释方差未被模型捕获。

头动处理仍有不确定性。FD > 0.5 mm 的删失只抓取逐帧位移阈值以外的异常，线性回归可能连同与说话锁时的神经响应一起减去，非线性自旋历史等运动效应又可能留在目标里；心搏或呼吸噪声的直接去除、基于独立成分分析的运动去除与全局信号回归在此均未采用。静默时点相对最严，仍可能受邻近语音的血流动力学和运动余波影响；实测、6P、24P+CC 3 种目标并列报告，用于显示结论对去噪方式的敏感程度。作者提出用独立于影像的光学追踪测量头动并作为输入，以减少泄漏；这一方向尚待实现。

单独拟合的状态模型使用随机初始化的从 4 维到 1,152 维投影层，而刺激模态走预训练投影层；这一不平衡可能改变状态与刺激的相对差距。作者用共享同一初始化和架构的嵌套状态、状态+ 文本、状态+ 刺激模型来隔离输入集合。嵌套结果支持刺激有增量；这些结果属于已拟合模型之间的差值。文本单独未带来可靠增益，静默时只给对话方输入的检验也未通过多重比较，因此全脑增量的独立归因仍有限。

#### 推理与复现还需要什么

执行路径是离线窗口式的判别预测，任务形态为连续脑响应编码；原文未列生成式反向采样步数。主干对 100 TR 窗口双向编码，目标时点的预测使用窗口内未来时点；原文对在线流式化所需的前瞻窗口、缓存、实时因子、延迟与显存留白，也未说明 1 s 网格上的在线窗口更新方式。原文对改编后模型的总参数量与硬件型号或数量留白，仅致谢 NAISS 的 Arrhenius 与 Berzelius 计算资源；部署成本因此只能从结构理解，尚缺量化。

复现材料需区分三类信息。论文把代码、配置、逐次运行分数、制表制图脚本和补充材料列在一个 GitHub 地址；该地址指向可访问的第三方代码仓库，可以确认论文作了这一说明且链接当前可达。据此只能确认论文提到的代码与材料入口；改编权重是否提供、作者是否公开全部资源，仍需单独核对。原文未说明改编后的权重是否可下载，也未给出可直接运行的端到端环境。两套 fMRI 数据需分别向原始论文获取，并需 fMRIPrep、Neuralset 与相应计算资源；完整复现仍需这些条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频采样率、位深与码率原文未披露；参与者与对话方音频分轨，Wav2Vec-BERT 2.0 每 60 s 分块提取冻结特征。原文称冻结嵌入位于 2 Hz 网格，并称特征降采样到 1 s BOLD 网格，具体重采样关系未说明；BOLD 约 1.2 s 的 TR 重采样到 1 s，目标带 5 s 偏移，时间窗为 100 TR。前瞻、缓存、延迟、首字延迟（TTFA）与实时因子均未披露。
- **训练与评测数据**：NeuroEngage 为瑞典语，26 名参与者每人完成 3 段 10 min，共 30 min/人、78 次可用运行；Rauchbauer 为法语，25 名参与者每人完成 12 段 1 min，平均 11.9 ± 0.6 min、297 次运行或区块。仅用人类—人类条件，按运行十折交叉验证，并另做五折留参与者与跨语料零样本、再训练评价；改编模型从 TRIBE v2 被动感知预训练检查点开始。
- **算力与训练耗时**：原文未披露 GPU、CPU 或 TPU 型号、数量及训练时长，只致谢 NAISS 的 Arrhenius 与 Berzelius 计算资源。NeuroEngage 全部条件使用随机种子 33–35；Rauchbauer 的迁移和单独拟合状态模型使用一个种子，嵌套模型使用 3 个种子。
- **核心超参数与配置**：Adam 优化器，学习率 0.0001，单周期调度并预热 10%，批大小 8，模态丢弃概率 0.3，最多训练 30 轮并在验证损失最低处取检查点；参与者丢弃概率 0.1。状态掩码训练只改变计损的 TR，输入保留完整上下文；单输入状态模型关闭模态丢弃。音频合并层新初始化，投影层、8 层主干和读出层从 TRIBE v2 加载后微调。
- **推理速度与部署开销**：原文未披露参数量、实时因子、延迟、吞吐、首字延迟或显存。推理按 1 s BOLD 网格和 100 TR 双向窗口，窗口输出 20,484 个顶点；Rauchbauer 的 60 TR 区块零填充到 100 TR 且填充不计分。未见参与者使用通用读出，模型不做自回归生成或反向采样。
- **开源产物与协议状态**：论文将代码、配置、逐次运行分数、制表制图脚本和补充材料列在 <https://github.com/ricardocsantana/dialog2brain>；该地址指向可访问的第三方代码仓库，不能据此确认改编权重已提供或全部作者资源已公开。NeuroEngage 与 Rauchbauer 需从各自原始论文获取；原文未说明改编后的模型权重是否可下载。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.29697v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将 TRIBE v2 的单音频槽拆为被试与伙伴两路预训练音频投影并由新线性层合并，适配机制清楚且可与波形预混方案直接对照。

- 核心优势：NeuroEngage 留出新对话上达到 r=0.187，高于四流岭回归 0.160 和最佳双音频岭回归 0.162，并报告 24/26 名被试配对优势与置换检验结果。

- 核心优势：设置同架构非线性说话状态、嵌套输入、随机初始化、冻结主干、两种去噪、静默时段及纯时序对照，为增量来源提供了较强的证伪条件。

- 主要短板：超出说话状态的刺激增量仅约 Δz +0.009 至 +0.014，被试静默时全脑增益不显著，Rauchbauer 零样本 0.100 仍低于状态模型 0.258，且单靠文本不增加嵌套预测。

- 主要短板：两个语料每名被试仅约 30 或 12 分钟、只含一名伙伴与单向视频，run 长度和轮次密度混杂且自发言语没有噪声上限，不能把刺激增益分解到语言、声学或视觉成分。

- 主要短板：适配后模型权重及许可未提供，自动探测又因 API 限流未完成文件核验；论文报告代码库含配置与复现脚本，但核心产物只部分公开。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
