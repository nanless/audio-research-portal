---
title: "FlexiSLM: A Spoken Language Model with Dynamic and Controllable Frame Rates"
date: 2026-12-03
draft: false
description: "FlexiSLM 针对固定帧率浪费算力且无法在推理时调节质量与速度的问题，用双侧帧合并加直接帧率条件实现 12.5 Hz 到 4.0 Hz 可控语音输入输出，并在问答与识别评测中于 6.25 Hz 保持接近全速率质量且推理时间约减半，代价是极低帧率下时长预测变难与主观保真度下降。"
tags: ["神经编解码与离散单元", "参数高效微调", "语音识别", "语音对话系统", "语音合成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "动态可控帧率如何让语音大模型省算力而不丢质量"
paper_digest_original_title: "FlexiSLM: A Spoken Language Model with Dynamic and Controllable Frame Rates"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.497"
paper_digest_workbench_source_sha256: "578a7c4ff13e7636b465b58b0d1e9177404fa876b1bd0d3b2d71c74892614b1d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.497/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.497.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "FlexiSLM 针对固定帧率浪费算力且无法在推理时调节质量与速度的问题，用双侧帧合并加直接帧率条件实现 12.5 Hz 到 4.0 Hz 可控语音输入输出，并在问答与识别评测中于 6.25 Hz 保持接近全速率质量且推理时间约减半，代价是极低帧率下时长预测变难与主观保真度下降。"
paper_digest_reader_sections: [{"heading":"固定帧率为何在信息密度变化前浪费算力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FlexiSLM 五环流水线与一秒信号的形态变化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双流预测与帧合并加直接帧率条件的控制逻辑","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"问答与识别主评测与帧率速度权衡的成立条件","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"动态合并与直接条件的消融及极低帧率的失效模式","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署边界复现核对与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Jiaqi Li"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Chaoren Wang"},{"affiliations":["ByteDance"],"name":"Xiaohai Tian"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Mingjie Chen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Xinyu Liang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Xu Li"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yufan Lin"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Junwen Qiu"},{"affiliations":["ByteDance"],"name":"Jun Zhang"},{"affiliations":["ByteDance"],"name":"Lu Lu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "d18aa4c8283e0d1621d67851c1a9a1dce5ce2bdffbf50c919f4e3d072b1c8612"
paper_digest_sidecars: {"citation.bib":{"sha256":"03df7871a0325feb25993fad83e7de9b1845a7fcc7a012da7a3962f9e9160334","url":"/audio-research-portal/client/papers/2026-12-03/conference-e023fe624b982e460e28e80e/citation.bib"},"citation.json":{"sha256":"d128a3c41d6ef8db5e8d7e8c6742c35465016f86c8eb12d991fd4444cf5c93b9","url":"/audio-research-portal/client/papers/2026-12-03/conference-e023fe624b982e460e28e80e/citation.json"},"citation.ris":{"sha256":"9a98f5d5e54e94b2cd7eaf569f52ba32363250a36225d05178f70ba76ddadb66","url":"/audio-research-portal/client/papers/2026-12-03/conference-e023fe624b982e460e28e80e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e9f16f25ac2e5903dda7f942c6b968765ca9e466d7bbf9b6718278d19cfc1ee0","url":"/audio-research-portal/client/papers/2026-12-03/conference-e023fe624b982e460e28e80e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.497"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.497"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.497"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.497/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.497.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "db068479332a88466302292a936ef2909e30447bca4986129bc92250204d6a71"
paper_digest_api_reader_plan_sha256: "573b8dbbae16bf62d64d021a767911b7e34ee8dcda706dc6be47df69088d7797"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b3eae607932a960d0eae26db175ce969088ee705b7c468bf40c94a8d2540795e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4dc02b42206fe439d29de7ddfa13806d921f4a4349dfddeeee9b51d493f763bc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ae6882d39b981b0cc2df7b67db9d73c9c25d1102e1ed61ada76b047a1bc3811a"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e3660882057a5ee211618d5f067932b001cf25886a61b9b545d555ee0781fa81"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 动态可控帧率如何让语音大模型省算力而不丢质量

> 英文题目：*FlexiSLM: A Spoken Language Model with Dynamic and Controllable Frame Rates*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.497`
> DOI：`10.18653/v1/2026.emnlp-main.497`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.497/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.497.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jiaqi Li：The Chinese University of Hong Kong, Shenzhen
- Chaoren Wang：The Chinese University of Hong Kong, Shenzhen
- Xiaohai Tian：ByteDance
- Mingjie Chen：The Chinese University of Hong Kong, Shenzhen
- Xinyu Liang：The Chinese University of Hong Kong, Shenzhen
- Xu Li：The Chinese University of Hong Kong, Shenzhen
- Yufan Lin：The Chinese University of Hong Kong, Shenzhen
- Junwen Qiu：The Chinese University of Hong Kong, Shenzhen
- Jun Zhang：ByteDance
- Lu Lu：ByteDance
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen

## 📌 核心摘要

**问题与瓶颈：** 口语语言模型以语音为输入并直接生成语音与文本回复，典型链路为波形经音频编码器转为连续特征，再由大语言模型骨干建模，最后由音频解码器重建波形。现有系统多采用固定帧率，如 25 Hz 或 12.5 Hz，对静音与信息稀疏段仍分配等量词元，造成计算浪费，且同一模型无法在推理时按部署预算调节质量与速度。动态编解码器 FlexiCodec 虽以帧合并在平均 6.25 Hz 下保持重建质量并支持推理时转向，却仅在 0.3B 参数文本到语音管线中验证，未进入多任务口语语言模型。

**核心思路与方法架构：** 与固定帧率思考者讲述者基线相比，实质增量为输出侧复用预训练 FlexiCodec 动态语义词元，输入侧新增同机制可训帧合并模块，并以目标帧率正弦编码直接条件替代阈值间接控制，使单个 7B 模型在不重训下覆盖小于等于 12.5 Hz 的任意平均帧率。以 1 秒语音为例，音频编码器先输出 25 Hz 连续特征共 25 帧，帧合并模块计算相邻帧余弦相似度并从左向右贪心合并高相似组，再经局部注意力 Transformer 对齐为动态序列送入思考者。思考者以 Qwen2.5-7B-Instruct 初始化，讲述者为 630M 参数 Transformer，以思考者隐状态、目标帧率编码及历史语音与帧长嵌入拼接为输入，并行预测有限标量量化码与每词元帧长，帧长预测相对语音词元延迟 1 步以获得前视。语音词元经冻结非自回归流匹配模型生成梅尔谱，再由 Vocos 声码器合成 24 kHz 波形，整体为非流式推理。

**关键实验与核心代价：** 在 Kimi-Audio-Evalkit 上，语音问答以 GPT-5.5 为评判，语音到文本与语音到语音总体分越高越好，词错率越低越好，实时率越低越好。FlexiSLM-7B-Stage3 在输入 12.5 Hz 与输出 12.5 Hz 下总体分为 72.4 / 67.2，高于同表其余 7B 行如 Qwen2.5-Omni-7B 的 66.7 / 63.3 与 Kimi-Audio-7B 的 69.7 / 57.2。输入输出同为 6.25 Hz 时为 70.2 / 64.3，仍高于上述基线语音到语音得分，而 LibriSpeech clean / other 为 2.55 / 6.37。输出帧率减半使全句实时率从 1.17 降至 0.59，首秒块延迟从 1.62 s 降至 1.21 s。代价是 4.0 Hz 时总体分回落至 67.2 / 56.5，LibriSpeech clean / other 恶化至 4.47 / 9.53。8 人人工平均意见分听测显示 12.5 Hz 为 4.22，6.25 Hz 为 4.21，4.0 Hz 为 3.85，低于 Qwen2.5-Omni-7B 的 4.79，论文未使用 UTMOS、DNSMOS、NISQA 或 ViSQOL 等神经代理指标，主客观在低帧率保真度下降上一致。

**适用边界与深读导览：** 结论成立前提为英语单轮对话与合成问答分布、整句非流式推理及单卡 A100 批量为 1 的测速条件，未覆盖多轮推理、工具调用、嘈杂远场与端侧实时部署，5.0 Hz 以下粗粒度时序与帧长预测误差会削弱韵律与保真度。论文提供音频示例页可对照试听不同帧率样例与基线差异。需深究合并公式、帧率编码与消融证据时，可查阅长文方法概述和架构、实验结果及附录低帧率可视化章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AmphionTeam/FlexiSLM> — 暂时无法访问

- 论文所列链接：<https://github.com/amphionteam/flexicodec> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定帧率为何在信息密度变化前浪费算力

#### 背景与任务范围

语音大模型通常把语音理解与生成统一在解码式大语言模型主干之下，输入先由音频编码器抽取连续特征，再由语言模型生成文本，同时由附加模块生成语音码。已有 7B 系统多采用固定帧率，例如 25 Hz 输入与 50 Hz 输出，或双侧 12.5 Hz。这种固定切分实现简单，但对静音与信息稀疏段仍分配同样多的码元，拉长了自回归序列并增加了计算量，也难以按设备与预算在推理时调节质量与速度。

本文对帧率的定义是每秒用于表示音频的离散或连续帧数，帧率越低则 1 秒音频所用码元越少。任务覆盖语音到语音对话、语音到文本问答、自动语音识别、文本到语音与音频理解。输入是用户语音波形，输出是文本回答与对应语音波形。评价同时看语义正确性与语音可懂度，因此既需要语言知识，也需要细粒度声学建模，序列长度直接决定推理步数与时延。

在模块分工上，音频编码器先从波形抽取 25 Hz 连续特征，输入侧合并模块将其压缩至不高于 12.5 Hz 的动态序列，再交由思考者大语言模型理解并生成文本。说话者变换器以思考者隐状态为基础，同步预测语义码与帧长两路输出，音频解码器再由该两路输出重建梅尔频谱图并经由声码器合成 24 kHz 波形。输入侧与输出侧合并模块实现机制相同但参数独立，输出侧沿用预训练编解码器内部已冻结的合并，输入侧则新建参数并随模型端到端训练。

#### 压缩路线与动态帧率分工

已有路线从两端压缩固定帧率。一端是语义码与神经编解码器，从 50 Hz 或 75 Hz 残差量化走向单码本与语义增强，帧率降至 12.5 Hz 到 50 Hz。另一端是分组拼块，把 25 Hz 语音按每 2 帧或每 4 帧拼为 5 Hz 或 6.25 Hz 序列送入模型。这类方法仍是固定压缩，无法按单句语音冗余自适应，也无法在部署时按预算连续调节质量与速度，信息密度随时间变化的语音仍被均匀切分。

FlexiSLM 要解决的核心矛盾是让同一模型在输入与输出两侧都使用动态帧率，并能按目标平均帧率准确控制。作者复用 FlexiCodec 的帧合并思想，在输出侧以预训练语义有限标量量化码为目标并复用其流匹配音频解码器，在输入侧重新训练一个同机制合并模块，并引入直接帧率条件。能力对比显示仅该 7B 系统同时支持帧率控制与动态帧率，其余代表系统均为固定帧率，单模型可工作在不高于 12.5 Hz 的任意档位而无须重训。

合并模块的执行过程是按相似度分组取平均。给定基帧序列，先计算相邻帧余弦相似度，若高于合并阈值则编组并求平均，过程从左向右贪心推进，连续高相似帧并为一个表示。每组同时记录帧长属性，表示由多少原始帧合并而来。随后把原始特征与平均特征交错拼接，送入轻量局部注意力变换器重新组织上下文，最后取出平均位置的表示作为压缩后序列。说话者模块同步预测语音码与每码帧长两路并行流，语音码相对文本流延迟 5 个位置以获得前视，帧长再延迟 1 个位置以先见对应语音码，说话者到思考者的回连在前两阶段关闭而在第三阶段启用。

在控制执行上，训练时对每句随机采样合并阈值，算出该句合并后的实际平均帧率，并将其作为条件信号送入说话者，推理时用户只需直接指定目标平均帧率。目标帧率标量经由正弦位置编码展开为向量，并拼入说话者每一个位置的输入表示。输入侧则按期望帧数反推每句所需阈值以匹配目标。与阈值控制相比，该做法避免了一个阈值对应宽分布帧率的一对多模糊，也减少了跨句跨数据集的速度波动，使计算开销更可预期。

音频解码器为 2 级非自回归结构，先由流匹配模型由语义码与帧长生成梅尔频谱图，再由声码器合成波形。解码时每枚语义码按其帧长重复以恢复 12.5 Hz 序列，再插值至 50 Hz 以匹配频谱速率，并以短参考音频提示确定说话人。流匹配学习从高斯先验到频谱分布的速度场，最终经由预训练声码器输出 24 kHz 波形。该解码器全程冻结，不参与三阶段更新，仅作为重建工具。

### FlexiSLM 五环流水线与一秒信号的形态变化

相对最近的固定帧率基线，实质增量有三处。第一是输出目标改为动态语义码加帧长，而非固定 25 Hz 或 50 Hz 声码。第二是输入侧新增可训练帧合并模块，把 25 Hz 连续特征压缩为不高于 12.5 Hz 的动态序列。第三是说话者与合并模块都接受目标平均帧率条件，可在不重新训练下于 12.5 Hz 到 4.0 Hz 运行。音频解码器与输出侧合并机制冻结复用，主干分阶段从适配器微调走向全参数微调。

下图为动态压缩的极简示意，适合先建立合并直觉。图中固定帧先按信息密度分组，再取平均得到更少但更长的动态帧，阈值控制合并强度。

[![原论文 Figure 1：A high-level illustration of the dynamic-framerate strategy we use, following FlexiCodec.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-1.png)

*论文图 1：动态帧率压缩示意，固定帧按信息密度合并为可变长度表示（原论文 Figure 1）。*

该示意中 4 个固定时刻 t1 到 t4 经模块后变为 3 个动态符号，其中 t2 与 t3 因相似度高而合并为 t2,3，高度更大的绿色块表示覆盖两拍基础帧。右侧标注动态速率不高于 12.5 Hz，说明压缩只减帧数而不改变语义分支的量化方式。下方可控合并阈值箭头提示阈值越高合并越少，阈值越低合并越多，这是后文直接帧率控制要替代的间接手段。

下图为完整架构，适合对照 1 秒信号追踪各模块分合。左侧语音经音频编码器得到 25 Hz 连续特征，1 秒对应 25 帧。输入侧合并模块按相似度分组平均并经局部注意力变换，输出动态特征送入思考者大语言模型。思考者隐状态与目标帧率嵌入及说话者前一步嵌入拼接后进入说话者，预测语义码与帧长，再由非自回归流匹配模型与声码器重建 24 kHz 波形。

[![原论文 Figure 2：Overall architecture of FlexiSLM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-2.png)

*论文图 2：整体架构，输入压缩与思考者说话者协作及冻结与训练边界（原论文 Figure 2）。*

该架构右上为 FlexiCodec 语义分支，12.5 Hz 特征合并为 t1 与 t2,3 与 t4 并经有限标量量化得到带长度的码。右下展开合并内部的收缩与交错与检索三步，底部示例相似度 0.33 与 0.95 与 0.60 说明仅高相似相邻帧被合并。左侧标注训练边界，音频编码器与解码器冻结，说话者与输入合并始终可训，主干第二阶段仅适配器可训而第三阶段全参数可训，红色虚线回传仅第三阶段启用。

### 双流预测与帧合并加直接帧率条件的控制逻辑

帧合并模块的计算目标是把固定速率语义特征按冗余自适应变长。给定序列 x1 到 xT，先算相邻余弦相似度，若超过阈值则分组并取平均，同时记录组内基础帧数作为帧长属性。随后把原始帧与平均帧交错拼接，送入轻量局部注意力变换器，再按平均位置检索得到合并后表示。未披露逐层维度时只能定性描述，原文给出每个合并变换器约 20M 参数，音频编码器约 640M 参数，说话者约 630M 参数。

下图展示说话者在每个位置的输入输出排布，适合理解双流与延迟设计。图中横轴为用户提问段与助手回答段，纵轴为两路输出与 3 路输入。输出同时预测语义码与每码帧长，输入则拼接思考者隐状态与目标帧率嵌入及前一步双流嵌入。

[![原论文 Figure 3：Talker Transformer input-output structure.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-3.png)

*论文图 3：说话者模块输入输出结构，双流预测与延迟前视及损失屏蔽（原论文 Figure 3）。*

该排布中语义码流延迟 5 拍于文本流，帧长流再延迟一拍于语义码流，使模型先见对应文本再定语音内容，先见语音码再定持续时长。用户段与文本生成延迟区的输出标为不计损失，避免对提示与未就绪位置求梯度。推理时每步同时取两个输出头的交叉熵，文本与语音与帧长按权重 2 与 1 与 1 加权，非语音序列的后两项置零。

直接帧率控制的目标是让用户指定平均帧率而非阈值。训练时随机采样合并阈值并算出该 utterance 的实际平均帧率，再把该标量经正弦位置编码送入说话者各位置。输入侧则按期望帧率算出目标合并帧数并逐句选择阈值以匹配。基线阈值控制是一对多映射，同一阈值在不同数据集上对应 3.91 Hz 到 10.74 Hz 的宽分布，难以预估算量。直接条件把可变分布折叠为明确目标，降低了说话者的建模歧义。

训练分 3 个阶段。第一阶段冻结主干，仅在合成语音数据上预训练随机初始化的说话者。第二阶段激活输入合并与思考者与说话者，主干加 LoRA，混合对话与问答与合成与识别与音频理解数据，其中自建对话经蒸馏与合成与三重过滤后保留 1.4M 条。第三阶段合并 LoRA 后全参数微调，并启用说话者到思考者的回传，把已说语音嵌入与文本嵌入拼接后投影回主干，使思考者能感知已发声内容。

### 问答与识别主评测与帧率速度权衡的成立条件

评测协议集中在 Kimi-Audio-Evalkit，含 OpenAudioBench 的知识问答与 VoiceBench 的开放指令与 LibriSpeech 的识别。文本质量由 GPT-5.5 担任评判，语音到文本与语音到语音两种模式分别计分，综合分为两大基准归一到 0 到 100 后的平均。对比如 Qwen2.5-Omni 与 Kimi-Audio 与 Mimo-Audio 等 7B 系统，以及更大规模与闭源系统。公平性上需注意训练与评测存在部分短事实问题重叠，附录去重后重算保留了排序，结论不由重叠驱动。

下表为根据原文逐字语句整理的主结果摘要，原完整大表因表头缺失未用程序化摘选，此处仅呈现语句中明确给出的综合分与识别错误率。

| 运行点 输入 / 输出 | 综合 s2t / s2s | 识别 clean / other 错误率 |
| --- | --- | --- |
| FlexiSLM-Stage3 12.5 / 12.5 Hz | 72.4 / 67.2 | 基线对比见正文 |
| FlexiSLM-Stage3 12.5 / 6.25 Hz | 72.3 / 66.2 | 输出减半仍接近全速率 |
| FlexiSLM-Stage3 6.25 / 6.25 Hz | 70.2 / 64.3 | 2.55 / 6.37 |
| FlexiSLM-Stage3 5.0 / 5.0 Hz | 69.0 / 60.4 | 3.34 / 7.85 |
| FlexiSLM-Stage3 4.0 / 4.0 Hz | 67.2 / 56.5 | 4.47 / 9.53 |
| Qwen2.5-Omni-7B | 66.7 / 63.3 | 对比基线 |
| Kimi-Audio-7B | 69.7 / 57.2 | 对比基线 |
| Mimo-Audio-7B | 70.6 / 59.0 | 对比基线 |

该摘要显示 12.5 Hz 双侧为最强点之一，超出 Qwen2.5-Omni-7B 5.7 分与 3.9 分，超出同表语音到文本最强的 Mimo-Audio-7B 约 1.8 分。仅输出降至 6.25 Hz 时综合分几乎不变，说明输出码减半的代价很小。双侧 6.25 Hz 仍在语音到语音上高于所列 7B 基线。继续降至 5.0 Hz 与 4.0 Hz 则综合分与识别错误率同步恶化，表明极低速率是可用但有损的压缩模式。听测为人工平均意见分而非神经代理，原文另有 8 人小规模听测，结论在后文收束。

下表为帧率控制精度的程序化摘选，比较阈值控制与直接控制在 4 个基准上的实际平均输出帧率。

| Method | Target | Llama Q | Web Q | TriviaQA | Alpaca |
| --- | --- | --- | --- | --- | --- |
|  |  | 8.34 | 7.91 | 8.18 | 8.08 |
| Threshold |  | σ=0.70 | σ=0.66 | σ=0.78 | σ=0.40 |
|  |  | 6.25 | 6.25 | 6.24 | 6.24 |
|  |  | 3.99 | 4.00 | 4.00 | 4.00 |

直接控制在 6.25 Hz 目标下四集均值分别为 6.25 Hz 与 6.25 Hz 与 6.24 Hz 与 6.24 Hz，逐句范围仅在 5.77 Hz 到 7.03 Hz 之间，标准差约 0.03 到 0.06。阈值控制在标称 8 Hz 附近均值跨 7.91 Hz 到 8.34 Hz，逐句范围宽至 3.91 Hz 到 10.74 Hz，标准差约 0.40 到 0.78。在 4.0 Hz 目标下直接控制均值 3.99 Hz 到 4.00 Hz，标准差约 0.03 到 0.05。效率上输出从 12.5 Hz 降至 6.25 Hz 时全回答实时系数约从 1.17 降至 0.59，首 1 秒块延迟约从 1.62 s 降至 1.21 s，输入侧单独降低收益远小于输出侧，说明自回归语音生成主导了耗时。

### 动态合并与直接条件的消融及极低帧率的失效模式

#### 动态与控制条件的归因

消融在较小预算下重训至第二阶段，并在 6.25 Hz 双侧评估，以分离动态机制与控制方式的影响。基线重训得综合 s2t 与 s2s 为 68.7 分与 63.0 分，识别 clean 与 other 为 2.92% 与 7.20%，合成错误率为 3.11%。所有变体仅改一处，其余数据与步数一致，因此差异可归因于被改模块。需注意该消融预算小于主结果，绝对值不宜与主表直接对比，趋势才是重点。

下表为核心 3 组消融的程序化摘选，分别去掉输出动态、去掉输入动态与改用阈值控制。

| Method | OpenAudioBench& VoiceBench AVG ↑ s2t / s2s | ASR WER ↓ clean / other | TTS WER ↓ |
| --- | --- | --- | --- |
| FlexiSLM-Stage 2 (retrained) | 68.7 / 63.0 | 2.92 / 7.20 | 3.11 |
|  | 67.7 / 61.0 | 3.14 / 7.67 | 4.95 |
|  | 67.5 / 62.9 | 2.97 / 7.97 | 3.12 |
|  | 68.2 / 61.7 | 2.96 / 7.24 | 3.53 |

去掉输出动态即用均匀每 2 帧合并代替相似度合并，语音到语音综合从 63.0 分降至 61.0 分，合成错误率从 3.11% 升至 4.95%，相对恶化约 59%。去掉输入动态则语音到文本综合从 68.7 分降至 67.5 分，识别 other 从 7.20% 升至 7.97%，而语音到语音与 clean 几乎不变，说明输入动态主要帮助需细粒度理解的指令与难识别样本。改用阈值条件则语音到语音从 63.0 分降至 61.7 分，合成从 3.11% 升至 3.53%，而理解与识别几乎不变，支持阈值目标更模糊因而说话者收敛更慢的解释。

#### 语音可懂度与可视化诊断

下表为语音生成可懂度的程序化摘选，以 LibriSpeech-PC 合成错误率与开放问答回答语音转写错误率衡量。

| Model | FR | TTS WER ↓ | Dialog WER ↓ |
| --- | --- | --- | --- |
| Qwen2.5-Omni | 25 | 3.18 | 6.33 |
|  | 12.5 | 2.14 | 4.52 |
| FlexiSLM |  |  |  |
|  | 6.25 | 2.87 | 5.83 |
|  | 5.0 | 4.16 | 9.03 |

该摘选显示 FlexiSLM 在 12.5 Hz 合成为 2.14%，对话为 4.52%，优于 Qwen2.5-Omni 的 3.18% 与 6.33%。在 6.25 Hz 为 2.87% 与 5.83%，仍可用。在 5.0 Hz 升至 4.16% 与 9.03%，与主表问答下降一致。Mimo-Audio 的高错误率经人工检查多源于未合成完整回答或中英混读等格式问题，而非单纯声学失真，因此跨系统比较需结合错误模式。

下图为同一回答在固定 12.5 Hz 与目标 8.0 Hz 与 6.25 Hz 与 4.0 Hz 下的码序列可视化，适合定位极低帧率的失效。顶部为梅尔谱，下方按时间对齐文本与各速率码块，颜色表示每码覆盖的基础帧数。

[![原论文 Figure 4：Visualization of FlexiSLM token outputs for the response “The Hubble Space Telescope was launched…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4cebea2173cd/figure-4.png)

*论文图 4：同一回答在不同目标帧率下的词与声码序列对齐及持续时长变化（原论文 Figure 4）。*

图中固定表示共 46 码，目标 8.0 Hz 实得 7.88 Hz 共 29 码，目标 6.25 Hz 实得 5.98 Hz 共 22 码，目标 4.0 Hz 实得 3.80 Hz 共 14 码。随着目标降低，单码覆盖从多为一帧变为 3 帧到 5 帧再到 8 帧。在 4.0 Hz 下 Space Teles 与 in nineteen 等片段被压入同一长码，子词对齐变粗。诊断损失显示音频码损失在 3.50 到 3.59 间几乎不变，而帧长损失从 6.25 Hz 的 0.68 升至 5.0 Hz 的 0.78 再到 4.0 Hz 的 0.93，准确率从 29% 降至 23% 再到 19%，说明退化主要来自时长分配而非码本选择。

### 部署边界复现核对与选型建议

#### 非流式边界与退化来源

假设边界首先是非流式。当前输入与输出均为离线整句处理，合并模块与解码器未适配因果或分块流式，实时对话与全双工仍需改造。其次训练数据以单轮事实与指令为主，多轮对话与推理与工具调用覆盖有限，附录指出多选与多轮泛化可能不足。合成对话数据以首轮提问为提示，缺乏长程上下文与链式推理，难以覆盖异构部署中的复杂交互。

再次未做偏好优化与强化学习，主观自然度与保真度仍落后于更大数据与带后训练的系统，附录听测与固定拼块对比均指向同一缺口。极低帧率退化主要与时间分辨率变粗与帧长预测变难有关，音频码损失在 3.50 到 3.59 之间基本稳定，而长度码损失从 6.25 Hz 时 0.68 升至 5.0 Hz 时 0.78 与 4.0 Hz 时 0.93，首选准确率从 29% 降至 23% 与 19%，12.5 Hz 时则无须合并而保持 0 损失与 100% 准确。

#### 复现核对与听测指引

复现核对需区分三件事。代码与数据方面论文给出试听页与两个仓库链接，本次资源清单仅标为第三方可达，未确认为作者资源直接可用，复现时应以论文附录的构造流程与超参数为准。权重方面 FlexiCodec 与流匹配解码器复用公开预训练权重，输入合并与说话者需按三阶段重训。训练使用 24 张 A100 显卡，说话者约 630M 参数，音频编码器约 640M 参数，每个合并变换器约 20M 参数，第一阶段 300K 步，第二阶段 240K 步，第三阶段 160K 步。

系统方面整句推理可在单卡运行，但流式与端侧部署未经验证，首块延迟中固定开销占比高于全回答，极低帧率的速度收益会被解码器与首块开销部分抵消。输出帧率是速度主因，从 12.5 Hz 降至 6.25 Hz 可近乎减半全回答实时系数并明显缩短首秒块时延，而仅降低输入帧率收益较小。训练与评测重叠集中在短事实问答，去除重叠后排序不变，比较结论不受重叠驱动。

训练混合覆盖语音到语音对话、文本到语音、自动语音识别、音频理解与文本对话。核心对话数据先从公开问答与指令与对话集合收集首轮提问，再由口语化问答模型生成短回答，并分别合成用户与助手语音。经过格式与正确性与语音识别三重过滤后保留 1.4M 条约 9.9K 小时，其中用户语音约 2.7K 小时而助手语音约 7.2K 小时。训练损失为文本与语音码与帧长 3 路加权交叉熵，权重依次为 2 与 1 与 1，非语音序列后两项置零。

三阶段执行各有分工。第一阶段冻结语言模型主干，仅训练随机初始化的说话者并使用文本到语音数据。第二阶段启用输入合并与思考者与说话者，并对思考者使用低秩适配，合并模块随机初始化并参与多任务训练。第三阶段将适配权重合并回主干后做全参数微调，并启用说话者到思考者回连。训练时输入目标帧率在 4 Hz 至 12.5 Hz 随机采样，合并阈值在 0.85 至 1.0 随机采样，以覆盖多档推理条件。

#### 工程选型与未来方向

试听导引方面论文提供音频示例页，建议对照 12.5 Hz 与 6.25 Hz 与 4.0 Hz 同一文本的输出，关注自然度与保真度先降而可懂度最后降的现象，不臆测未听到的音色与性别。人工听测由 8 位听音人对 10 组同提示输出按 5 分制以 0.5 为步长打分，维度为自然度与保真度与可懂度，12.5 Hz 与 6.25 Hz 总体相当，4.0 Hz 主要损失自然度与保真度。

工程选型上对话默认推荐输入 12.5 Hz，输出按预算选择 12.5 Hz 保正确性或 6.25 Hz 保效率，8.0 Hz 可作中间档。5.0 Hz 与 4.0 Hz 仅建议用于资源受限的压缩模式。音频理解为序列级分类，对压缩更鲁棒，可按任务单独降低输入帧率。未来工作包括多轮推理与工具调用数据、因果分块流式与全双工、面向韵律与自然度的对话奖励建模，以及向音乐与环境声的统一低码率扩展。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 25 Hz 连续特征经合并至不高于 12.5 Hz，输出为 FlexiCodec 语义码加帧长，音频解码经 50 Hz 梅尔谱由 Vocos 生成 24 kHz 波形，训练采样输入目标 U(4,12.5) Hz 与合并阈值 U(0.85,1.0)
- **训练与评测数据**：第一阶段约 100K 小时英文 Emilia 与 MLS，第二阶段含 1.4M 条 9.9K 小时自建对话加 TriviaQA 与 WebQuestions 对话与文本、Emilia 与 MLS 合成、LibriSpeech 与 MLS 识别、LLaSO 指令音频理解
- **算力与训练耗时**：24 张 A100 80G，第一阶段 300K 步，第二阶段 240K 步，第三阶段 160K 步，第一与第二阶段用数据并行，第三阶段用 DeepSpeed ZeRO-2
- **核心超参数与配置**：AdamW，第一与第二阶段说话者与合并模块与回传连接学习率 2e-4，主干第二阶段 2e-5 第三阶段 1e-6，LoRA 秩 32 缩放 64，损失权重文本 2 语音与帧长各 1
- **推理速度与部署开销**：单 A100 批量 1 上 12.5 Hz 输入下输出 12.5 Hz 到 6.25 Hz 实时系数约 1.17 到 0.59，首一秒块延迟约 1.62 s 到 1.21 s，音频编码器约 640M 与说话者约 630M 量级，思考者为 7B
- **开源产物与协议状态**：论文给出代码与数据链接 <https://github.com/AmphionTeam/FlexiSLM> 与编解码器仓库链接，本次收到资源清单标为 third_party 可达，未确认为作者资源直接可用，附录含数据去重与听测细节
- **附录与补充材料要点**：附录含 FlexiSLM-Data 构造与过滤、编码器与主干替换消融、8 人听测、训练与评测重叠去重、低帧率可视化与时长预测损失、语音与音频理解补充评测及解码器细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.497`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.497/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.497.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.497`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：12.5Hz总体72.4/67.2超越同表7B基线，6.25Hz保持70.2/64.3且输出减半RTF从1.17降至0.59。

- 核心优势：以目标帧率正弦编码直接条件替代阈值控制，使单7B模型免重训覆盖小于等于12.5Hz任意平均帧率。

- 核心优势：去合并Transformer致识别崩溃等直接消融证实输入重对齐与回连时机的必要性。

- 主要短板：人工听测仅8名听者10提示共80打分置信区间较宽，效率仅7.7s子集30次平均。

- 主要短板：输入输出均为非流式且限英语单轮合成问答，未覆盖多轮远场与端侧实时功耗部署。

- 主要短板：LibriSpeech-other为5.79弱于Kimi-Audio的2.45且4.0Hz回落至56.5/9.53，低帧率保真度下降。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
