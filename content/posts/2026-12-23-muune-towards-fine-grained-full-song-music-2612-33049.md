---
title: "MUUNE: Towards Fine-Grained Full-Song Music Retrieval with Multimodal Large Language Models"
date: 2026-12-23
draft: false
tags: [音乐文本检索, 对比学习, 多模态学习, 音频大模型, SFT]
categories: [论文速递]
description: "论文面向细粒度全曲音乐检索，用结构化 MusicMeta 监督把音频语言模型适配为音乐推理器，再以 EOS-LoRA 或独立嵌入头学习最长 300 秒音频与文本的共享向量；主实验把七任务检索均值推到 44.48%、反事实均值推到 93.93%，但显式音乐分析对独立嵌入头的增益很小，且覆盖截断、标注噪声与部署测量仍有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33049"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MUUNE：用多模态大语言模型实现细粒度全曲音乐检索"
paper_digest_original_title: "MUUNE: Towards Fine-Grained Full-Song Music Retrieval with Multimodal Large Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33049v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33049v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33049v1.pdf"
paper_digest_version_manifest_sha256: "be80a9dd763c1bf57e34a180645e8d7ce356acca95667abbd1b740868453d112"
paper_digest_primary_task: "音乐文本检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-text-retrieval","label":"音乐文本检索"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"method","id":"method.sft","label":"SFT"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文面向细粒度全曲音乐检索，用结构化 MusicMeta 监督把音频语言模型适配为音乐推理器，再以 EOS-LoRA 或独立嵌入头学习最长 300 秒音频与文本的共享向量；主实验把七任务检索均值推到 44.48%、反事实均值推到 93.93%，但显式音乐分析对独立嵌入头的增益很小，且覆盖截断、标注噪声与部署测量仍有限。"
paper_digest_reader_sections: [{"heading":"全曲检索为何受短窗聚合和多条件查询牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从音频属性到共享向量的三段路线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MusicMeta、十种检索视图与原子反事实","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音乐推理器、EOS-LoRA 与独立嵌入头","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练、对比目标与冻结边界","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"七类检索与原子反事实的主结果","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"表示容量、显式分析与输入时长的收益边界","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"标注噪声、覆盖范围与复现前提","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhancheng Guo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Congren Dai"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shangda Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jianhuai Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiafeng Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Danni Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaobing Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Feng Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maosong Sun"}]
paper_digest_abstract_sha256: "08774efeba087d5b38030a821532fc9215bc467f75fbb9c21b6a23a9347141b7"
paper_digest_sidecars: {"citation.bib":{"sha256":"ce6608ac782e0cbda1b5736d49b1cdbeca2ce2737415cbca9805ebf79c8085d0","url":"/audio-research-portal/client/papers/2026-12-23/2612-33049/citation.bib"},"citation.json":{"sha256":"fdc2cb2a6d2597c3a5d3127253f1d2e13b3fee688259bc64591037abe8a20b17","url":"/audio-research-portal/client/papers/2026-12-23/2612-33049/citation.json"},"citation.ris":{"sha256":"1c02fc873bdc910b3a8cb62338ead6ad130639e95938fbe20c76414224f145e1","url":"/audio-research-portal/client/papers/2026-12-23/2612-33049/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1a9fd593f5621c628b5861df913dac8d10475996e0b9a5b604cbc42a9352a2d4","url":"/audio-research-portal/client/papers/2026-12-23/2612-33049/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e49b58620119d990d3928f10be114db2873e590999d116490d89a1bdfb796c7a"
paper_digest_api_reader_plan_sha256: "bd01ae2aad056c841b93e17c3cf5b666cf81ae1c31ecd1c4375dec7edf0e4bd7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c038acf46ca7c48ed94e9da16e89759a7078b31738647134fbc3e5160e942b2d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "13f6f7874d7f0f4e13d581f5c8c5cf10f0d3d2bb5bef01605578b7eaab4d2142"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "95ab71a41f902657fa4321deb3523e62f86a964d162a0f8db2769ba06629fab4"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c3d55bb3207f060e7e7eb0e704c9e1e93afee7ddc02ad61efab1dc90a7eb4f03"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MUUNE：用多模态大语言模型实现细粒度全曲音乐检索

> 英文题目：*[MUUNE: Towards Fine-Grained Full-Song Music Retrieval with Multimodal Large Language Models](https://arxiv.org/abs/2612.33049v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 5.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Zhancheng Guo：机构信息未能从 arXiv PDF 文本可靠映射
- Congren Dai：机构信息未能从 arXiv PDF 文本可靠映射
- Shangda Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Jianhuai Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Jiafeng Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Danni Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaobing Li：机构信息未能从 arXiv PDF 文本可靠映射
- Feng Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Maosong Sun：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音乐检索需要把完整歌曲与关键词、自然描述或制作人式条件查询映射到共同空间，查询还可能同时限定曲风、演唱、配器、速度、调性、拍号和情绪。既有 CLAP、MuLan 类模型常先编码约 10 秒窗口再聚合，限制了对跨窗口关系的显式建模，也不易充分利用长查询中的多个条件。与此同时，高质量歌曲—文本监督受版权、专业标注成本和自动元数据误差制约。

**核心思路与架构：** MUUNE 以音频语言模型为统一序列骨干，先从 Qwen3-ASR-1.7B 初始化，并以结构化音乐元数据监督把完整模型适配成 Music Reasoner。随后比较两条表示路径：一是冻结原权重，在全部 28 层语言解码器中注入低秩适配（LoRA），读取末端 EOS 状态；二是冻结 Music Reasoner，复制其最后 8 层及最终归一化层，形成独立嵌入头（EH）。音频最长取 300 秒；模型可直接编码，也可先生成至多 2048 词元的结构化音乐分析，即 Music-Meta-of-Thought（MMOT），再把音频、分析与检索指令共同编码成 2048 维 L2 归一化向量。音频与文本共享相应表示路径，检索以归一化向量点积为相似度。

**关键证据与核心代价：** 按论文报告，EH 加 MMOT 的平均前十召回率（R@10 ↑）为 44.48%，平均反事实准确率为 93.93%，分别比 CLaMP3 高 23.30 和 15.37 个百分点，比用相同对比数据适配的 MuQ-MuLan 高 16.09 和 7.70 个百分点；该结论针对文中所列比较基线，不代表 MUUNE 的每一变体在每一任务都最优。固定 CL-Subset 对照时，Music SFT 使七任务检索均值从 33.63% 依次升至 37.92% 和 42.42%。固定模型、查询和候选集后，将音频上限由 30 秒延长到 300 秒可把检索均值从 33.38% 提至 44.33%，论文报告该差值为 10.95 个百分点，且 120 秒后收益已明显收窄。MMOT 的检索收益依赖表示方案：论文报告 EOS-LoRA 加 MMOT 提高 1.87 个百分点，而 EH 只提高 0.14 个百分点，未呈现清晰总体增益。

**适用边界与深读导览：** 评测只覆盖最多 300 秒预算内的歌曲级检索，自动元数据、节拍、调性、拍号和和弦估计仍含残余错误；算法生成的风格年代、编曲等叙述也不等于人工核实事实。EH 直接编码适合不生成逐首分析的检索建库，MMOT 更适合需要可读分析或显式检查模型识别的场景；固定权重的输入实验证明 MMOT 训练后的模型依赖匹配分析，但不能解释为相对独立直接编码器的净收益。论文还在 MARBLE 迁移和人工审计中保留不利或有限结果，阅读时应结合反事实严格“大于”判定、多视图宏平均和 Table 1 与 Table 3 的舍入差异。本次可核对的原文未显示 MUUNE 自有代码、模型权重或新增评估子集的下载入口，相关开放状态仍为未说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 全曲检索为何受短窗聚合和多条件查询牵制

音乐检索把自然语言描述与整首音乐映射到可比较的空间。查询既可写“轻柔女声、原声吉他与忧伤流行”，也可指定“C 小调、约 110 BPM、4/4 拍的钢琴主导器乐”，因此系统需要同时覆盖全曲风格、声部、配器、速度、调式、节奏与情绪等多层音乐属性。

CLAP 与 MuLan 类模型通常先把整曲切成约 10 秒窗口，再聚合窗口表示。该做法擅长局部声学纹理，跨段关系主要留给聚合后的全局向量；长描述中的多项条件在全局池化后容易互相稀释。分段编码配合注意力可保留更多局部信息，而音乐知识与长文本条件仍分散在主干之外。

监督数据是另一瓶颈。版权与发布条件限制公开全曲，精确的配器、调式与和弦标注需要专业知识；人工说明、网页文字和标签转写说明在粒度、可重复性与覆盖面上各有差异。共享事实层提供可核查的统一属性，使不同文本视图之间的一致性检查和单属性测试成为可能。

因此，本文同时处理三件事：用结构化事实生成多视图监督与原子反事实，把预训练音频语言模型适配为具备音乐知识的推理器，再设计音频与文本共享的检索表示。检索环节对两个向量取点积并排序；反事实测试比较正负文本条件下音频与文本的相似度。这两类指标分别衡量歌曲定位与属性判别，生成质量和听觉体验属于另一类评价。

### 从音频属性到共享向量的三段路线

MUUNE 先从语义模型和音乐信息检索（MIR）工具抽出音乐属性，经清洗合并成结构化音乐元数据层 MusicMeta；该记录随后生成 10 种英文文本视图和四类原子反事实。Qwen3-ASR-1.7B 在元数据监督下适配为音乐推理器；最后冻结或轻量更新该推理器，比较序列结束符低秩适配（EOS-LoRA）与独立嵌入头（EH）两种取向量方案。

相对 CLAP、MuQ-MuLan、CLaMP3 等基线，实质变化有三点：把最多 300 秒音频放进同一个经音乐数据适配的序列主干，替代主要依赖约 10 秒窗口平均的做法；让音乐元数据先进入模型参数，再学习检索空间；在相同主干上比较低秩更新与独立嵌入头，并控制是否把模型自己的结构化音乐分析（MMOT）送回表示路径。

训练先做元数据自回归监督，再做双向音频—文本对比学习；评分只使用当前检索器对归一化向量做点积排序。MMOT 由音频与已有前缀逐词元向前生成，属于自回归结构化分析；这里的“双向” 指音频到文本和文本到音频两个归一化分母方向，序列顺序仍按正常时间方向。

推理时可直接编码音频，也可先由音乐推理器生成 MMOT，再把音频、分析和检索指令一起送入第二遍前向计算。直接 EH 在建库时省去逐首生成分析；带 MMOT 的路径包含一次生成和一次再编码，显式分析可提前缓存。后面的固定模型输入消融专门区分音频证据与显式分析各自的作用。

### MusicMeta、十种检索视图与原子反事实

#### 从音频事实到 10 种视图

语义支路以 Gemini 2.5 Pro 为主标注，Qwen3-Omni-30B-A3B-Captioner、Qwen3-Omni-30B-A3B-Instruct、MiMo-Audio 与 MOSS-Music 做交叉核验；同一检查模型运行两次时先收敛成一份有效意见，同模型两次输出只计一份证据。MIR 支路用 BeatNet、Chordino 与 Essentia 估计速度、拍号、调性与和弦。合并以主标注为锚点，只在两个有效检查模型一致时覆盖或补缺；速度允许半拍、倍拍折叠，折叠后容差为 5 BPM，并在同一速度簇内使用 6% 的相对容差；调性归一化等音异名，MIR 调性强度达到 0.5 或以上时可覆盖冲突的模型估计。

清洗后的 MusicMeta 覆盖流派、演唱身份与音色、主导乐器与编配、BPM 与拍号、调性与和弦、情绪场景、歌词语言与内容。Qwen3.6-27B 将其改写为 10 种英文视图，包括核心标签、单属性理论、单属性音色、理论加音色、跨维度组合、两种短说明、一长说明、自然查询与制作人查询。训练时每首歌只从七类强正文本中固定选一条，其余视图用于诊断与评测；歌名、艺人名和逐字歌词不作检索线索，歌词只用于推理器的音乐分析监督。

为看清事实如何进入这些视图，可看 SDD-MV 中歌曲 347879 的结构化记录；下表节选可核对的流派、速度、调性、演唱和情绪字段。

| Attribute | Metadata |
| --- | --- |
| Genre | Alternative Rock; Indie Rock; Blues Rock |
| Tempo and time signature | 99 BPM; 4/4 |
| Key | E minor |
| Vocals | Male; Raspy; Energetic Delivery; Strained Chest Voice |
| Mood and scene | Driving; Energetic; Raw; Live Bar Performance |

这些事实由音频和元数据直接支撑，无需模型从说明文字反推：99 BPM 是数值事实，速度形容词需结合上下文；E 小调描述调性，情绪判断依赖独立证据。原文完整 Table 8 的配器行位于完整表，本精简表仅保留与视图和反事实直接相关的选中字段。

#### 原子反事实与公开扩展

反事实只改速度、调性或调式、演唱身份、主导乐器中的一个属性，同时保留句子结构与其他事实。速度替换至少相差 18 BPM，并避开半拍、倍拍值；有明确调与调式时优先只换调式而保持调不变，若换调则保持调式；演唱身份只在明确可辨时替换，替换目标限于人声身份；主导乐器要换成音色明显不同但音乐上可信的基础乐器。例如同一句只把 E 小调换成 E 大调。此类成对文本只用于判别属性偏好，标准批内负样本来自批内其他歌曲。

公开扩展中，SDD-MV 有 705 首歌各 10 条视图，合计 7,050 条文本，并含 2,488 对反事实；MTG-Test-MV 有 1,000 首歌各 10 条视图，合计 10,000 条文本和 3,327 对反事实。Music4All-US10K 使用 10,000 首短音频、唯一标签签名及 4 种文本形式；JMC-30s 与 JMC-fullsong 固定同一 10,000 首歌，但前者使用官方约 30 秒说明，后者从更长音频重新生成说明。原文称计划发布评测资源与构建协议；当前可确认的是计划，代码、权重或数据的下载状态另行核实。

### 音乐推理器、EOS-LoRA 与独立嵌入头

#### 输入长度与 1 秒追踪

主干取自 Qwen3-ASR-1.7B，包含 24 层音频 Transformer 编码器与 28 层语言解码器，隐藏维度为 2,048。音频先转为 16 kHz 单声道，再提取 128 维滤波器组特征，经卷积降采样和音频编码后投影到语言词元空间；音频最长读取 300 秒，查询最多 256 个词元，MMOT 最多 2,048 个词元，总序列上限为 8,192。

作一个教学化的 1 秒追踪：16 kHz 乘以 1 秒得到 16,000 个采样点，随后变为 128 维滤波器组特征；现有材料给出采样率与特征维度，帧移和卷积降采样倍数属于待补充项，因此 1 秒对应的词元数需由后续规格确定。现有流程可继续追踪到编码后词元进入 28 层解码器，并最终归一化成 2,048 维向量。整曲输入把同一数据流延长到最多 300 秒，建库单位是整首歌曲。

#### 音乐推理器与两种取向量方案

第一阶段以固定分析指令和音频为输入，让解码器逐词元预测流派、演唱、乐器、速度、调性、情绪与歌词，形成音乐推理器。推理时，模型可先输出同七组字段构成的 MMOT；若生成超过长度预算，先缩短歌词，尽量保留其他字段与闭合结构，另有格式修复记录；格式修复只处理结构，新增音乐属性由生成阶段决定。MMOT 可以提前缓存，既可作为可检查的分析结果，也可在第二遍编码时与原始音频共同作为条件。

第二阶段比较两条路径。EOS-LoRA 冻结主干原权重，在全部 28 层解码器的注意力查询、键、值、输出投影以及前馈门、上、下投影加入低秩矩阵，并在有效序列结束符处读取末层隐藏状态；EH 冻结整个音乐推理器，复制最后 8 层解码器与末级归一化层形成可训练嵌入头，前 20 层以停止梯度方式做前向计算，在追加结束符之前的最后一个助手前缀词元处池化。两条路径都输出 L2 归一化的 2,048 维向量，音频与文本分别共享各自的表示参数。带 MMOT 时，EH 先让冻结推理器生成分析，再把音频、分析和检索指令共同编码；EOS-LoRA 则在同一次自回归序列中联合生成与取结束符表示。

下图把元数据监督、两条表示路径与双向对比学习放在一起，可用于核对哪部分冻结、哪部分更新以及 MMOT 在何处进入。

![原论文 Figure 2：MUUNE training and representation framework.](/audio-research-portal/images/papers/2612.33049/figure-2-910f49ecda9aed25.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 2）

*论文图 2：音乐推理器先接收元数据监督，再由 EOS-LoRA 或独立嵌入头学习统一的音频与文本向量（原论文 Figure 2）。*

图中左部先更新音频编码器与语言解码器；进入表示学习后，上路只训练 LoRA 并在有效结束符处池化，下路冻结低层而只训练复制的嵌入头，最后用对称 InfoNCE 与方差正则拉近同一歌曲的音频和文本。虚线表示初始化或可选上下文，每次前向的更新范围以实线路径为准；只有带 MMOT 的 EOS 路线额外接收生成交叉熵。

两条方案的可训练参数规模接近，因此可作为更新范围与取向量位置不同的受控比较；下表只列名称和可训练参数量。

| Scheme | Trainable parameters |
| --- | --- |
| EOS-LoRA | 403,128,320 |
| EH, 8 layers | 402,690,048 |

EOS-LoRA 有 403,128,320 个可训练参数，8 层 EH 有 402,690,048 个，二者相差约 0.11%。参数接近，更新对象仍有差异：前者把更新分散在 28 层低秩增量中，后者更新独立复制的末段解码层。原文完整 Table 16 另列前向路径与池化位置，本精简表聚焦名称和参数量。

### 两阶段训练、对比目标与冻结边界

#### 冻结边界与目标函数

元数据阶段用自回归交叉熵，对固定元数据目标逐个词元预测，此时更新整个音乐推理器；配对检索文本在下一阶段使用。表示阶段若用 EOS-LoRA，原权重冻结，只更新 LoRA；带 MMOT 时，同一条序列还按生成交叉熵监督音频侧元数据和结束词元。若用 EH，推理器完全冻结，停止梯度后只更新嵌入头；带 MMOT 时生成部分以冻结方式运行，EH 阶段只更新嵌入头，生成交叉熵只用于 EOS-LoRA 带 MMOT 的情况。

检索目标是对称 InfoNCE：批内音频向量对文本向量、文本对音频 2 个方向都取归一化指数分母；同一首歌若有多个正文本，就按歌曲编号并入正例集合，同曲文本保持正例身份；跨设备汇总形成全局候选集，温度为 0.02。温度越低，相似度差距对分布锐化的影响越强。另加逐维标准差正则，当某维批内标准差低于阈值 0.01 时施加惩罚，数值稳定项为 0.000001，权重为 25，用来抑制维度塌缩；总损失只对 EOS-LoRA 且带 MMOT 的情况再加权重为 1 的生成交叉熵。

#### 已披露配置与缺口

下表汇总原文披露的输入、序列、LoRA、嵌入头、温度与损失权重，可直接用于核对公开配置部分。

| Configuration | Value or setting |
| --- | --- |
| Audio sample rate / channels | 16 kHz / mono |
| Audio features | 128-bin fbank |
| Maximum audio duration | 300 seconds |
| Query / MMOT / total sequence limits | 256 / 2048 / 8192 tokens |
| Output dimension / normalisation | 2048 / L2 |
| LoRA rank / alpha / dropout | 370 / 740 / 0.05 |
| Principal EH depth | 8 layers |
| Contrastive temperature τ | 0.02 |
| Standard-deviation threshold γ | 0.01 |
| Numerical stability term ϵ | 10−6 |
| Variance regularisation weight λvar | 25 |
| EOS + MMOT generation weight λCE | 1 |

表中能看到输入上限、LoRA 秩 370、缩放系数 740、丢弃率 0.05、8 层嵌入头与温度 0.02 等关键量，优化器、学习率、批大小、训练步数、训练随机种子和 GPU/TPU 资源属于现有材料之外的复现参数。序列上限是模型预算，实际长度随输入变化。

### 七类检索与原子反事实的主结果

#### 评测口径与公平边界

主评测含七个检索任务：SDD 人工自然描述、JMC-30s、JMC-fullsong、Music4All-US10K、域内留出、SDD-MV 与 MTG-Test-MV；各任务采用自己的 R@10、双向 R@10 或视图内先算再等权的孤立宏平均，七任务均值对七项任务等权。多正例时，用最高正例相似度计秩：严格秩等于 1 加上相似度高于该正例的候选数，并列候选计入同秩，排序目标为正例之前的候选数。

反事实准确率在音频对正文本的相似度严格大于负文本时记为正确，相等按错误；SDD-MV 的 2,488 对与 MTG-Test-MV 的 3,327 对构成两任务等权均值。各模型在同一任务内共享候选、查询和评分规则，同时保留各自的音频编码方式；MUUNE 可读最长 300 秒，其他模型沿用全曲聚合或各自协议，训练数据分布也不同，因此比较属于系统层面的对照，包含结构、数据与编码差异。多视图宏平均先在每个视图内部按样本行计算，再对各视图等权；相同文本对应多首歌时全部列为正例，并取最佳正例的秩。这些指标衡量排序与属性判别，人工听测或生成质量评分属于其他评价范围。

#### 主结果与任务差异

下表只摘录原文明确给出的主结果与比较，数值和单位保留原报告口径，百分点差与百分比值分别呈现。

| 模型或设置 | 原文报告的结果与比较 |
| --- | --- |
| MUUNE-EH 带 MMOT | 七项检索均值 44.48%，平均反事实准确率 93.93%，较 CLaMP3 分别高 23.30 与 15.37 个百分点 |
| MUUNE-EH 带 MMOT 相对 MuQ-MuLan / CL-Full | 检索均值高 16.09 个百分点，反事实均值高 7.70 个百分点 |
| WAVE-7B 与 AuroLA-7B | 检索均值分别为 19.45% 与 22.25%，反事实均值分别为 65.09% 与 67.72% |

最强证据是 MUUNE-EH 带 MMOT 的七任务检索均值 44.48% 与平均反事实准确率 93.93%；相对 CLaMP3 的 23.30 与 15.37 个百分点差，以及相对同流程数据适配的 MuQ-MuLan / CL-Full 的 16.09 与 7.70 个百分点差，同时覆盖候选定位和单属性判别。WAVE-7B、AuroLA-7B 的检索均值分别为 19.45% 与 22.25%，反事实均值为 65.09% 与 67.72%，说明音乐知识适配与统一序列建模带来明显增量。

各任务领先者存在差异：EOS 带 MMOT 在 SDD 人工描述上最高，为 54.42%；EH 无 MMOT 在两个 JMC 设置上领先；EH 带 MMOT 则在 Music4All、域内留出和两个多视图任务领先，并在两个反事实任务都超过 93%。公开基线内部也有例外：AuroLA-7B 在 SDD 原描述上达到 49.60%，并在公开权重基线中的 JMC-fullsong 上领先。自然短说明、30 秒或全曲的 JMC 与多条件查询依赖不同平衡，七任务均值描述整体平衡，各子集需结合对应列判断。

#### 短片段外推

在短片段检索补充中，MUUNE-EH / CL-Full 的 MusicCaps-test 为 22.20%、FGMCaps 为 29.21%、MusicBench A 为 60.63%、MusicBench B 为 83.88%；它在 MusicBench B 与 FIGMA 同为 83.88%，在 MusicCaps-test 比 FIGMA 高 8.30 个百分点，而 FIGMA 在 FGMCaps 上达到 63.90%，在这一项领先。原文还指出 MusicCaps、SDD 与某些训练数据可能重叠，数据分布也有差异，因此这些公开迁移比较用于参考，确定排名需控制数据重叠与分布差异。

### 表示容量、显式分析与输入时长的收益边界

#### 表示头与显式分析

在可训练参数接近的条件下，EH 不论有无 MMOT 都优于 EOS-LoRA。无 MMOT 时，七任务均值由 39.10% 升到 44.34%，相差 5.24 个百分点；反事实均值由 89.69% 升到 93.58%，相差 3.89 个百分点。带 MMOT 时，检索差缩小到 3.51 个百分点，反事实差仅 0.91 个百分点。MMOT 对 EOS 的均值提升较明显：检索增加 1.87 个百分点，反事实增加 3.33 个百分点；对 EH 则只从 44.34% 到 44.48%，即增加 0.14 个百分点，反事实从 93.58% 到 93.93%，增加 0.35 个百分点。这一差异幅度小、任务间方向混合，原文只报告点估计并称整体收益不清晰；显式分析的价值随表示设计变化，直接 EH 编码在建库时还能省去逐首生成。

#### 数据、知识与输入时长

音乐元数据适配本身也有效。未适配初始化的七任务均值为 33.63%，SFT-Subset 为 37.92%，SFT-Full 为 42.42%，分别比未适配高 4.29 与 8.79 个百分点；相对未适配模型，SFT-Full 在七个任务全部上升，JMC-fullsong 从 8.08% 升到 24.99%。对比数据从 CL-Subset 扩到 CL-Full 后，CLAP、MuQ-MuLan 与 MUUNE-EH 分别提高 1.87、3.67 与 1.92 个百分点；只用 CL-Subset 的 EH 也达到 42.42%，高于使用 CL-Full 的 MuQ-MuLan 的 28.39%。训练规模、结构与音频编码方式同时不同，这些差异由多个因素共同构成。

把模型、查询和候选集固定，只改变读取时长，七任务检索均值从 30 秒的 33.38% 升到 60 秒的 39.98%、120 秒的 43.45%、300 秒的 44.33%；按原文数值作差，44.33% 减 33.38% 等于 10.95 个百分点。120 秒只比 300 秒低 0.88 个百分点，说明增益递减；五个任务改善，两个源片段约为 30 秒的任务持平。反事实均值相应从 89.35% 升到 92.16%、93.19%、93.58%，表明更长音频确有额外属性信息，收益随长度递减。

#### 固定模型的输入扰动

另一组控制固定一个在 CL-Subset 上带 MMOT 训练好的 EH 与全部权重，只改变第二遍表示编码的输入，因此这些差异衡量模型对当前输入配对的依赖，独立直接编码器的对照需另行训练。完整“音频加匹配 MMOT” 的检索均值为 42.17%；只给音频降至 37.91%，相比少 4.26 个百分点；把 MMOT 在每个本地逻辑批次内确定性打乱并排除自身配对后为 34.81%，相比匹配输入少 7.36 个百分点；只给匹配 MMOT 为 32.95%，只给打乱 MMOT 仅 2.76%。打乱保留了同一批分析文本，只切断其与当前音频的对应关系。

下图给出同一固定模型的 5 种输入在两类原子反事实上的准确率及两任务等权均值，便于核对对匹配音乐分析的依赖。

![原论文 Figure 3：Counterfactual accuracy for the inference-input ablation (%).](/audio-research-portal/images/papers/2612.33049/figure-3-b13db7c3df8af478.png)

*论文图 3：固定模型的五种输入在两个反事实任务及均值上的准确率对比（原论文 Figure 3）。*

在 SDD-MV、MTG-Test-MV 和均值三个分组中，音频加匹配 MMOT 的柱都最高，只给打乱 MMOT 的柱都最低；只给匹配 MMOT 的柱高于只给音频与音频加打乱分析，却仍低于完整输入。原文报告完整输入的平均反事实准确率为 92.55%，只给音频低 14.74 个百分点，打乱分析低 11.77 个百分点；只给匹配分析保留 88.42%，只给打乱分析为 45.74%。图中展示点估计，误差条与统计显著性判断需要额外的不确定度信息；比较限于这些点估计。

### 标注噪声、覆盖范围与复现前提

#### 标注与覆盖边界

自动标注存在残余错误。下表对照管线生成的多视图查询与公开数据原有查询或标签的人工抽检结果，用于限定结论范围；各来源的清洁度需结合审计对象判断。

| Audited content | Source | Count | Hallucination rate |
| --- | --- | --- | --- |
| SDD-MV multi-view queries | Pipeline-generated | 2,000 | 2.80% |
| SDD Official Query | Original dataset | 347 | 3.75% |
| MTG-Test-MV multi-view queries | Pipeline-generated | 2,000 | 2.55% |
| MTG original tags | Original dataset | 1,311 | 4.35% |

表中 SDD-MV 与 MTG-Test-MV 管线查询的幻觉率为 2.80% 与 2.55%，公开原查询或标签为 3.75% 与 4.35%。各来源审计对象、计数单位和样本量不同，原文将这些数视为描述性审计结果，统计显著性判断需另行设计；标签、MIR 估计与生成文本的残留错误都会进入训练和反事实评测，模型均值较高时这些残留错误仍会存在。

300 秒预算对长曲目有截断。原文统计全源评测的完整覆盖率为 74.14% 到 90.41%，时间保留率为 81.89% 到 98.01%；JMC-fullsong 最长录音为 6,790.6 秒，MTG-Test-MV 最长为 3,931.3 秒，超过预算会被截断。JMC-fullsong 的完整覆盖率为 74.14%、时间保留率为 81.89%，域内留出则分别为 90.41% 与 98.01%。因此“全曲” 应理解为最多 300 秒的输入预算，每段原始录音按最多 300 秒进入模型；截断的尾段仍可能包含查询条件。

#### 复现与结论

还有两类外推限制。训练音频来自自有商业音乐流媒体平台，与 SDD、MTG-Jamendo 分布不同；虽然对 CLAP、MuQ-MuLan 做了同数据流程适配对照，但不同编码器、参数规模和评测协议仍在。JMC-30s 与 JMC-fullsong 同时更换音频和说明来源，属于端到端条件变化；真正控制时长的是固定模型、查询与候选集的那一组。短片段补充还受 MusicCaps、SDD 与某些训练数据可能重叠的影响，原文因此只把公开迁移比较视作参考。多数主结果以点估计报告，置信区间或显著性检验属于待补充信息；EH 上 MMOT 的小均值差按原文只作为观察值，应保留这一不确定性。

在部署与复现方面，RTF、端到端时延、吞吐、显存、流式前瞻、帧移、码率、优化器、学习率、批大小、训练步数、训练随机种子或 GPU/TPU 数量属于现有材料之外的部署参数，需另行测量或补充。原文只说明 MMOT 采用贪心解码、最多生成 2,048 个词元、遇结束符停止，且可在建库前缓存；直接 EH 编码避免生成开销，带显式分析的路线需要先生成再第二遍编码。作者称计划发布评测资源与构建协议；作者代码、权重或数据的实际公开状态以发布记录为准，第三方工具与数据分别遵循各自许可和可得条件。

因此，这组证据支撑的是：最多 300 秒的音频序列、结构化音乐知识适配以及独立表示头共同改善七类候选检索和原子属性判别；结论覆盖已评测风格范围与检索/判别指标，无限长音频、全部音乐风格与生成聆听体验属于范围之外。论文最后也把局部与全曲对齐结合、继续扩展 MARBLE 属性迁移列为后续方向，当前结论的适用范围受标注噪声、截断覆盖与部署时延测量缺口约束。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz、单声道，输入先转为 128 维滤波器组特征，最长读取 300 秒；查询最多 256 个词元，显式分析最多 2,048 个词元，序列总长上限 8,192。原文未披露帧长、帧移、码率、前瞻窗口、流式分块方式和 RTF。
- **训练与评测数据**：第一阶段以结构化音乐元数据监督 Qwen3-ASR-1.7B 变成音乐推理器；第二阶段在约 500,000 首歌的 CL-Subset 或约 2,300,000 首歌、约 140,000 小时的 CL-Full 上做对比表示学习。训练音频来自自有商业音乐流媒体平台，分布与 SDD、MTG-Jamendo 等公开学术数据不同；评测扩展覆盖 SDD、MTG-Jamendo、Music4All 与 JamendoMaxCaps，原文未披露训练集具体语种比例和逐类时长分布。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量、训练步数、总耗时、显存占用与推理硬件；不能从正文反推算力规模。
- **核心超参数与配置**：主干 Qwen3-ASR-1.7B 含 24 层音频编码器与 28 层解码器，隐藏维度 2,048；LoRA 秩 370、缩放 740、丢弃率 0.05，EOS-LoRA 可训练参数 403,128,320；独立嵌入头取末 8 层复制件，可训练参数 402,690,048。对比温度 0.02，逐维标准差阈值 0.01，数值稳定项 0.000001，方差正则权重 25，仅 EOS-LoRA 带显式分析时加权重 1 的生成交叉熵。
- **推理速度与部署开销**：原文未披露 RTF、首次可听延迟、端到端时延、吞吐与显存。直接 EH 编码不需逐首生成分析；带显式分析的路径要先生成最多 2,048 个词元的结构化分析，再做第二遍编码，分析可提前缓存；EOS-LoRA 带分析时在同一序列联合生成和取表示。
- **开源产物与协议状态**：原文称计划发布评测资源与构建协议；作者代码、模型权重与数据目前没有可确认的公开下载地址，不能把计划发布视为已公开。第三方数据集和工具仍需分别核对各自获取条件。
- **附录与补充材料要点**：给定附录包括数据抽取与合并指令、字段约束、多视图和反事实示例、MIR 工具清单、人工抽检、模型结构与损失配置，以及 MARBLE 六任务探针、嵌入头深度消融和固定模型输入扰动结果；MARBLE 结果仅补充属性迁移，不替代全曲检索主评测。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33049v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定模型、查询和候选项后，将音频上限由 30 秒延至 300 秒报告检索均值提升 10.95 个百分点，且 120 秒后收益收窄，为长歌曲编码提供直接受控证据。

- 核心优势：在七任务检索和两项严格反事实判别上相对 CLaMP3 及同数据适配 MuQ-MuLan 报告显著增益，并披露 EH 加 MMOT 分任务有升有降，证据口径较克制。

- 核心优势：公开集、内部曲库、多视图宏平均与人工标注审计共同限定了 300 秒歌曲级检索的适用边界，避免把结果外推到复杂结构或多属性联合检索。

- 主要短板：MMOT 使 EH 七任务均值仅从 44.34% 升至 44.48%，且无显著性检验或置信区间，不能支持清晰总体增益。

- 主要短板：MARBLE 迁移中 MERT-v2-30s 在 MTT 和 GTZAN 相应指标高于 MUUNE-EH，说明跨任务迁移并非全面领先。

- 主要短板：未提供延迟、吞吐、显存和索引耗时实测，真实曲库部署效率仍停留在方法层推断。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
