---
title: "Supplementary Resources and Analysis for Automatic Speech Recognition Systems Trained on the Loquacious Dataset"
date: 2026-11-28
draft: false
description: "针对英语识别基准陈旧与许可受限问题，本文构建 216,000 词词汇表、发音词典与计数语言模型并在 250 小时与 2,500 小时子集上验证多种结构，显示词典约束搜索与 4 元语法明显降低 WER，代价是未覆盖 25,000 小时且高度依赖数据增强与尺度调优。"
tags: ["数据集", "数据集构建", "语音识别", "字素到音素转换"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Loquacious 数据集的补充资源与多结构识别基线"
paper_digest_original_title: "Supplementary Resources and Analysis for Automatic Speech Recognition Systems Trained on the Loquacious Dataset"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.462"
paper_digest_workbench_source_sha256: "7650dc46d45f02d281e8c568f54f1681158c062b904e3ceb609a1d20f895032d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.462/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.462.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对英语识别基准陈旧与许可受限问题，本文构建 216,000 词词汇表、发音词典与计数语言模型并在 250 小时与 2,500 小时子集上验证多种结构，显示词典约束搜索与 4 元语法明显降低 WER，代价是未覆盖 25,000 小时且高度依赖数据增强与尺度调优。"
paper_digest_reader_sections: [{"heading":"英语识别基准陈旧与许可受限为何需要新的划分","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"216,000 词词汇表、发音词典与计数语言模型如何构建","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五种识别结构与约束解码在训练推理中如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"封闭词汇搜索与 4 元语法在小数据上带来多大增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"发音变体、标签单元与误差模式暴露了哪些数据噪声","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"25,000 小时缺席、未核验开放状态与选型代价","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["RWTH Aachen University"],"name":"Nick Rossenbach"},{"affiliations":["RWTH Aachen University"],"name":"Robin Schmitt"},{"affiliations":["RWTH Aachen University"],"name":"Tina Raissi"},{"affiliations":["RWTH Aachen University"],"name":"Simon Berger"},{"affiliations":["RWTH Aachen University"],"name":"Larissa Kleppel"},{"affiliations":["RWTH Aachen University"],"name":"Ralf Schlüter"}]
paper_digest_abstract_sha256: "a02a869ddbe98eb42bc713098da53d3406ded144da00d3f4da6055615fe5cfc0"
paper_digest_sidecars: {"citation.bib":{"sha256":"ec38edf9841639795b5ae0060de00b3c4c63e32a50e3f899b8726083ed65c297","url":"/audio-research-portal/client/papers/2026-11-28/conference-c284e1e0f990151c5bfa5c3c/citation.bib"},"citation.json":{"sha256":"52494fcb72a4719d3be01875221eee2f53bc09dcc58a01021d6903163f9abe8a","url":"/audio-research-portal/client/papers/2026-11-28/conference-c284e1e0f990151c5bfa5c3c/citation.json"},"citation.ris":{"sha256":"6aacf0e1136e906841854d7d517635910dbcde49f39257b4b8283d73fea7ce34","url":"/audio-research-portal/client/papers/2026-11-28/conference-c284e1e0f990151c5bfa5c3c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f9da4f7da68092e80a80de2097fb969caa291730ad2996baa5a0964aeb62c673","url":"/audio-research-portal/client/papers/2026-11-28/conference-c284e1e0f990151c5bfa5c3c/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.462"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.462"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.462"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.462/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.462.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cf336d6bb04373860590aa21f3f6eb35b39e952544f203445b27a495790f215e"
paper_digest_api_reader_plan_sha256: "dd4b5040f87232b4b3e060a955b98bcca2674c8bf1c511400cd5859aacf063ab"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7dacd964f0099886477c5f2f5fa5cd5cb9ba4b4f48012cff3faa017f218220fe"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2dea5a87d5b7a3b92ad8ce1d30a8f35d52697b3a737ebfa78c6f437f1d5ab1e5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6554ad8e9f03017129e2110b9aac01f1398ac706e1ea51a33be4292847469d6c"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9e4693b71132c8a0ee435f83a8881251481c0986a2dba64f8176cf6546ab0fb6"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.grapheme-to-phoneme","label":"字素到音素转换"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 Loquacious 数据集的补充资源与多结构识别基线

> 英文题目：*Supplementary Resources and Analysis for Automatic Speech Recognition Systems Trained on the Loquacious Dataset*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.462`
> DOI：`10.18653/v1/2026.lrec-1.462`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.462/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.462.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 5.5/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Nick Rossenbach：RWTH Aachen University
- Robin Schmitt：RWTH Aachen University
- Tina Raissi：RWTH Aachen University
- Simon Berger：RWTH Aachen University
- Larissa Kleppel：RWTH Aachen University
- Ralf Schlüter：RWTH Aachen University

## 📌 核心摘要

**问题与瓶颈：** Loquacious 数据集希望替代 LibriSpeech 与 TED-Lium 等英语自动语音识别（automatic speech recognition，ASR）基准，提供 250 小时、2.5k 小时与 25k 小时三档训练划分与按数据源划分的开发集和测试集，覆盖朗读与自发语音并统一文本规范与开放许可。但原发布仅提供训练与测试音频文本，缺少固定词表、发音词典、字素到音素转换（grapheme-to-phoneme，G2P）模型与计数语言模型（language model，LM），使需要词典约束解码与词级 LM 融合的连接主义时间分类（connectionist temporal classification，CTC）、循环神经网络换能器（recurrent neural network transducer，RNN-T）与混合系统无法直接比较，也难以研究音素对齐与领域失配下的约束作用。

**核心思路与方法架构：** 与原 Loquacious 仅报告无增强注意力编码器解码器（attention encoder-decoder，AED）与 CTC 联合结果相比，本文增量在于补齐可复用的词汇与解码资源并横向比较多种架构与标签拓扑。沿单条样本看，输入为 80 维对数梅尔频谱，窗长 25 ms 与帧移 10 ms，经 SpecAugment 与变速扰动增强后由两层卷积下采样 4 倍或 6 倍送入 12 层 Conformer 编码器，隐层 512 维，再按分支输出字节对编码（byte-pair encoding，BPE）或音素序列并附加词尾标记，解码经前缀树词典约束并融合剪枝 4 元 LM，LM 与标签先验权重在开发集固定随机子集上调优。词表取 CMU 发音词典与全量大训练集 4 次以上高频词并集共 216k 词，发音词典保留去重音的 CMU 发音并用 5 阶 Sequitur G2P 为词表外词生成两种候选，按 60% 或 80% 后验阈值保留第二发音，形成 223k 条无变体与 280k 条含变体两版词典与 KenLM 3 元和 4 元剪枝、未剪枝及混入 LibriSpeech 文本的 ARPA 模型。所有系统均在子集上训练，因子混合模型明确从零训练而无需高斯混合隐马尔可夫模型对齐与决策树聚类，原文未说明流式因果约束。

**关键实验与核心代价：** 在 train.small 的 Loquacious 开发集上，BPE CTC 开放词表贪心解码词错误率（word error rate，WER）为 17.2%，改为闭合词表无 LM 搜索降至 16.2%，再加剪枝 4 元 LM 进一步降至 12.6%，均低于开放基线。在 train.medium 上对应三者为 10.6%、10.0% 与 8.4%，同样低于开放基线。音素与 BPE 对比中，train.small 上 CTC 音素为 12.3%，低于 BPE 的 12.6%，而 train.medium 上音素为 8.8%，高于 BPE 的 8.4%，差距有限。增强消融显示 train.small 上 CTC 加 LM 无增强为 19.1% 开发集与 20.6% 测试集，同时使用两种增强后为 12.6% 与 13.8%，AED 也从原发布的 22.3% 与 23.8% 降至 14.7% 与 16.0%，代价是混入 LibriSpeech 文本的 6 GB 大 LM 相对 300 MB 3 元模型在除 LibriSpeech 外无实质增益，且 RNN-T 在 Yodas 上加 LM 后从 12.6% 升至 14.0%，出现退化。

**适用边界与深读导览：** 结论仅在 250 小时与 2.5k 小时英语子集、75M 至 101M 参数 Conformer 系统与 WER 指标下成立，未覆盖 25k 小时大子集、更大模型与字符标签，训练配方亦未完整公开。数据中存在转写与音频错配、句首人名残留与 Yodas 重复幻觉，限制了错误分析的外推，本文为 ASR 研究仅以 WER 评估，不涉及语音质量主观听测。欲深究词表构建、发音变体阈值与分测试集删除插入模式，可查阅下方方法概述、实验结果与细节详述对应表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 英语识别基准陈旧与许可受限为何需要新的划分

在英语语音识别研究中，LibriSpeech 长期占据主导地位，论文提到其在 2024 年单年被引超过 1,700 次。Switchboard 与 TED-LIUM 等基准各有覆盖局限，旧数据集数据量较小、声学与文本条件单一，部分资源获取困难或许可受限，其中基于 TED 的数据因使用条款已下线。计算能力增长后，越来越多工作不再约束训练数据，虽然指标更好，但科学可比性下降，学界仍需要划分明确、许可开放的新基准。

Loquacious 数据集为此提出替代方案，强调朗读与自发语音兼顾的多源多样性。训练侧提供 250 小时、2,500 小时与 25,000 小时三档子集，其中 250 小时与 2,500 小时对各数据源均匀平衡，每个数据源均定义开发集与测试集。文本归一化强且一致，许可面向学术与工业开放。2,500 小时量级接近 LibriSpeech 的 960 小时，且归一化相似，便于沿用已有流程。

原版发布仅包含训练与测试音频文本，缺少计数语言模型、发音词典与字形音素转换模型。本文指出，这类资源对需要词典约束的流程仍有价值。借助词汇前缀树或有限状态机，解码器可以显式引入词级与词汇信息，并与不同标签拓扑结合，在领域失配下可能带来增益。无空白标签的音素拓扑加静音建模还能明确给出词与音素边界，时间对齐精度常优于 BPE。

#### 词汇与发音资源的构建分工

词汇表以 CMU 发音词典 0.7b 版为起点，该词典约含 124k 词与 134k 条发音。先取在全量大训练文本中出现至少一次的词，得到 95k 词，再取出现至少 4 次的词，得到 197k 词，两者合并为 216k 词。这种做法避免随意截断，既保留已有发音覆盖，又纳入高频新词，为计数语言模型提供固定词表。

发音词典对 CMU 已有词保留原发音并去除重音标记，对未登录词用 Sequitur 训练 5 阶字形音素转换模型生成两种候选，并按首候选重归一化后验是否低于 60% 或 80% 决定是否保留第二发音。语言模型用 KenLM 工具训练 3 种计数模型，分别为剪枝的三元模型、剪枝的四元模型与未剪枝四元模型，用于衡量训练文本与各测试集的匹配程度。

#### 识别系统与任务界定

从任务定义看，输入为连续语音经特征提取后的声学序列，输出为词序列，以 WER 为主要评价，数值越低越好。本文在 250 小时与 2,500 小时子集上对比 CTC、RNN-T、单调 RNN-T、注意力编码器解码器与因子混合模型，覆盖 BPE 与音素两种标签、开放与封闭词汇解码以及是否使用语言模型，并补充正则化与词典消融，但未涉及 25,000 小时全量。

所有神经模型采用 12 层 Conformer 编码器，隐层尺寸为 512，输入为 80 维对数梅尔谱，窗长 25 ms 移位 10 ms，配合 SpecAugment 与速度扰动训练，因子混合模型仅用前一种增强。特征经两层卷积下采样后接入不同解码器，CTC 仅用编码器独立输出，换能器模型增加显式语言上下文，混合模型保留无空白符的双音素建模以支持发音变体。小子集训练 100 轮，中子集训练 40 轮，解码权重在固定随机开发子集上调优。

### 216,000 词词汇表、发音词典与计数语言模型如何构建

词汇表规模对标 LibriSpeech 官方约 200,000 词，避免任意截断。构建以 CMUdict 0.7b 为起点，该词典约含 124,000 词与 134,000 条发音。先保留在 Loquacious train-large 全文出现至少 1 次的 CMUdict 词，得到 95,000 词。再选取在该训练文本出现至少 4 次的全部词，得到 197,000 词。两者取并集形成 216,000 词目标词汇表，兼顾已有发音覆盖与高频新词。

发音词典在上述词汇表上生成。对 CMUdict 内词直接沿用已有发音并去除重音标记。对全量 CMUdict 训练 5 阶 Sequitur 转换模型，更高阶在交叉验证集上无进一步提升。对非 CMUdict 词各生成两个候选发音，取最优单发音，或按重归一化后验低于 60% 与 80% 阈值保留第二发音。最终无变体约 223,000 条发音，含变体约 280,000 条。

语言模型采用 KenLM 工具生成 ARPA 格式计数模型，共 3 种设置。第一为 3 阶并剪除单例 3 元组，第二为 4 阶并剪除单例 3 元组与 4 元组，第三为 4 阶不剪枝。实验另加入混入 LibriSpeech 文本的 4 阶剪枝变体。规模从 36,000,000 到 246,000,000 条 n 元组不等，困惑度与未登录词率显示各测试集难度不同，其中 Commonvoice 未登录词率 1.25% 明显偏高。

以 1 秒音频为例追踪张量流，原文未披露采样率。经 25 ms 窗长与 10 ms 步移提取 80 维对数梅尔谱，约得到 100 帧。训练时叠加 SpecAugment 与速度扰动。两层卷积下采样后，RNN-T 与注意力编码器解码器因子为 6，约剩 16 帧，其余系统因子为 4，约剩 25 帧。再进入 12 层 Conformer 编码器，隐藏维度 512。CTC 直接输出标签后验，RNN-T 经预测网络与联合网络，注意力编码器解码器经 6 层解码器，解码时在前缀树处汇合词典与语言模型。

### 五种识别结构与约束解码在训练推理中如何分工

全部神经模型基于 RETURNN 及其变体，其中因子混合模型用 TensorFlow 后端，其余用 PyTorch，流程由 Sisyphus 管理。CTC 用 Flashlight 经 torchaudio 接口做前缀树解码，RNN-T 与因子混合模型用 RASR。编码器均为 12 层 Conformer，隐藏维度 512。250 小时子集训练 100 轮，2,500 小时子集训练 40 轮，采用不同 Adam 变体与单周期调度。语言模型尺度与标签先验校正尺度在开发集固定随机子集上调优，音素另加词尾增强。模型均从零训练，未冻结任何模块。

CTC 约 77,000,000 参数，BPE 支持贪心取最大、时间同步束搜索以及词典前缀树加可选 4 元语法，音素仅支持前缀树。标准 RNN-T 约 80,000,000 参数，预测网络为单层 LSTM，隐藏维度 512，联合网络为单层线性加 ReLU，输出维度 640。BPE 支持时间同步束搜索与词典前缀树加可选 4 元语法，并含零编码器内部语言模型校正。单调 RNN-T 约 79,000,000 参数，历史限为 1，嵌入维度 256，前馈两层 640 维，联合单层 1,024 维，支持 BPE 与音素。

注意力编码器解码器约 101,000,000 参数，与原文 100,000,000 量级对应。编码器与 CTC 相同，解码器为 6 层 Transformer，维度 512。训练用交叉熵加标签平滑，并在第 4 与第 8 编码器层加两路 CTC 辅助损失。解码为自研标签同步束搜索，不用外部语言模型，与原文联合解码不同。双音子因子混合模型约 75,000,000 参数，训练类似 CTC，但为无空白音素双音子上下文，基于动态规划与前缀树做时间同步束搜索，变体使用在无空白时才良定义。

标签单元经过调优，CTC 与 RNN-T 在 128、256、512 与 1,000 中以 128 略优，注意力编码器解码器在 1,000、2,000 与 10,000 中小数据以 1,000 最优、中数据以 10,000 最优。除因子混合模型仅用 SpecAugment 外，其余均同时用速度扰动。推理侧原文未披露延迟、RTF 与显存，均为离线整句解码。注意力编码器解码器不支持词级计数语言模型解码，其余词典约束系统需调语言模型尺度。

### 封闭词汇搜索与 4 元语法在小数据上带来多大增益

评测覆盖完整开发集与测试集，含 Commonvoice、LibriSpeech、VoxPopuli 与 Yodas 4 组，以 WER 为唯一客观指标，数值越低越好。本文仅报告 WER，未包含 MOS 等人工听测，也未使用 UTMOS 等神经代理指标。对比涉及 250 小时与 2,500 小时两种训练规模，参数量在 75,000,000 至 101,000,000 之间，均为离线非因果解码。公平性上，原文多数结果无数据增强，与本文不可直接对比，本文默认开启增强并在开发集子集调尺度，还报告按子集单独调尺度的事后优化。

| Test-Set | OOV[%] | CMUdict WER[%] | Lexicon OOV[%] | Full WER[%] |
| --- | --- | --- | --- | --- |
| Loq. | 1.85 | 14.5 | 0.47 | 13.8 |
| CV | 2.53 | 22.9 | 0.99 | 21.8 |
| LS | 2.00 | 12.4 | 0.50 | 11.6 |
| VP | 1.33 | 10.6 | 0.11 | 10.2 |
| YD | 1.46 | 17.3 | 0.29 | 17.2 |

上表对比 CMUdict 受限词典与完整 216,000 词词典，均用 BPE CTC 在 250 小时上解码。未登录词率从受限下的 1.33% 至 2.53% 降至完整的 0.11% 至 0.99%，其中 Loquacious 从 1.85% 降至 0.47%。对应 WER 从 14.5% 降至 13.8%，Commonvoice 从 22.9% 降至 21.8%，LibriSpeech 从 12.4% 降至 11.6%，VoxPopuli 从 10.6% 降至 10.2%，Yodas 从 17.3% 降至 17.2%。展示的 5 行均为完整词典更低，证明经转换模型扩展的必要性，但 Yodas 降幅最小。

正则化是另一关键公平前提，SpecAugment 与速度扰动是 LibriSpeech 等任务的常用手段。原表以合并单元格区分不同增强组合，完整增强与无增强的对比最能说明代价。下表列出 250 小时子集上开发集与测试集 WER，原始论文系统作为无增强参照，本文注意力系统与带语言模型 CTC 分别给出过渡取值。

| Architecture | Spec- Aug. | Speed Pert. | dev | Loquacious test |
| --- | --- | --- | --- | --- |
| Original |  |  | 22.3 | 23.8 |
| no |  |  |  |  |
|  |  | no | 21.4 | 23.1 |
| AED |  |  | 15.1 | 16.6 |
| yes |  |  |  |  |
|  |  | yes | 14.7 | 16.0 |
|  | no |  | 19.1 | 20.6 |
| no |  |  |  |  |
| CTC + LM |  |  | 12.9 | 13.9 |
| yes |  |  |  |  |
|  |  | yes | 12.6 | 13.8 |

上表显示，无增强的原始论文系统开发集 22.3% 测试集 23.8%，本文注意力系统无增强为 21.4% 与 23.1%，完整增强后为 14.7% 与 16.0%。原表中间还给出 15.1% 与 16.6% 一组过渡取值，对应仅保留部分增强的情形。带语言模型 CTC 无增强为 19.1% 与 20.6%，过渡取值为 12.9% 与 13.9%，完整增强为 12.6% 与 13.8%。即使在 2,500 小时上，增强仍有可观提升。原表未报告方差与置信区间，失效分布见误差分析。

### 发音变体、标签单元与误差模式暴露了哪些数据噪声

发音变体实验采用因子混合模型，因其无空白拓扑适合一致使用变体。训练侧区分未见变体与基于 CMUdict 的基准，识别侧对比无变体与按 60% 与 80% 质量阈值扩展的词典。评价为 4 组测试集上的绝对错误数，而非百分比。论文指出开发集中含转换模型生成发音的词仅 0.6%，且约半数获得第二发音，因此可提升空间有限。下表列出全部计数，行列含义需结合训练与识别词典理解。

| Train | Pronunciation Variant Recog | CV | LS | VP | YD |
| --- | --- | --- | --- | --- | --- |
|  | None | 5257 | 5449 | 4340 | 867 |
| None | 60% mass | 5234 | 5439 | 4347 | 868 |
|  | 80% mass | 5190 | 5426 | 4336 | 898 |
|  | CMUdict | 5325 | 5567 | 4403 | 882 |
| CMUdict | 60% mass | 5324 | 5557 | 4403 | 875 |
|  | 80% mass | 5305 | 5551 | 4391 | 871 |

上表显示，解码加入变体总体帮助有限且无大幅退化。训练未见变体的模型在 Commonvoice 从 5,257 条降至 5,190 条，LibriSpeech 从 5,449 条降至 5,426 条，VoxPopuli 从 4,340 条降至 4,336 条，但 Yodas 从 867 条升至 898 条出现退化。训练基于 CMUdict 的模型从 5,325 条降至 5,305 条，LibriSpeech 从 5,567 条降至 5,551 条，VoxPopuli 从 4,403 条降至 4,391 条，Yodas 从 882 条降至 871 条。单发音训练总体更优，推测变体增加对齐路径影响从零训练的收敛。

细粒度 WER 显示 LibriSpeech 与 Yodas 误差结构不同，原文完整 Table 9 与 Table 10 本精简表未列出。LibriSpeech 上替换、删除与插入跨模型相近，Yodas 上小数据全模型删除多于插入，中数据注意力与 RNN-T 转为插入多于删除而 CTC 仍删除居多。插入多为单字拆多字、同段重复与句首多余人名，例如把 would involve 前加入 Matheus Aaron。删除多为整段省略，CTC 最极端且与注意力模型错句较少重叠，逐字母拼读时注意力模型更优。中数据下 BPE CTC 在 Yodas 甚至轻微退化，原因未明。

语言模型与标签单元对比同样呈现收益与代价。不同剪枝 3 元与 4 元模型总 WER 差异小，仅 Yodas 敏感，4 元剪枝开发集 8.4% 测试集 9.2%，LibriSpeech 6.8% Yodas 12.4%，未剪枝 Yodas 12.0% 略好。加入 LibriSpeech 文本仅 LibriSpeech 从 6.8% 到 6.5% 改善，Yodas 从 12.4% 到 12.9% 退化，而模型大 20 倍。音素对比中小数据 CTC 音素 12.3% 与 13.4% 略优于 BPE 12.6% 与 13.8%，但 VoxPopuli 音素 10.3% 差于 BPE 10.2%，中数据音素 8.8% 与 9.8% 差于 BPE 8.4% 与 9.2%，差距小可用于定制词典与对齐场景。

### 25,000 小时缺席、未核验开放状态与选型代价

#### 覆盖边界与随附材料

研究边界明确排除 25,000 小时大训练子集，仅覆盖 250 小时与 2,500 小时。论文指出大子集需要更多技术准备、更大模型与更长训练，已超出本文范围，目标是检验替代 LibriSpeech 等小规模任务的可行性而非追求单一最优。所有模型参数量在 75M 至 101M 之间，未系统探索尺寸影响，BPE 尺寸经近似调优，字符级表示等边缘情形尚未涉及。

论文列出的随附材料包括 216k 词的词汇表、无转换变体的 223k 条发音词典、含转换变体的 280k 条发音词典、Sequitur 转换模型以及剪枝三元、剪枝四元与未剪枝四元 3 套计数语言模型。文中说明了数据集仓库与构建脚本的存放位置，训练流程尚未一致公开，后续计划另文发表，文中提及的流程仓库可反映持续进展。

#### 数据特性与工程取舍

数据噪声使 Loquacious 比 LibriSpeech 更具现实挑战。训练转写存在与音频内容或语种不符，Commonvoice 测试集中 5 句无语音却配有非空转写。对 30 个被 CTC 解码为空的训练样本人工核查，全部含有语音，但 27 个与所给转写完全不符，3 个为英语语音配印尼语译文。句首多余人名亦属此类，Matheus Aaron 在小子集 10 句与中子集 74 句句首出现而音频中并不存在。

误差分布进一步揭示任务差异。在 LibriSpeech 开发集上，各模型的替换、删除与插入数量级相近且跨模型稳定。在 Yodas 开发集上，小子集训练时所有模型删除多于插入，中子集训练后注意力模型与换能器模型转为插入多于删除，而 CTC 仍以删除为主。注意力模型在小子集上以 1k BPE 为优而 10k BPE 明显退化，中子集则以 10k BPE 为优，CTC 与换能器模型在两种数据量下均以 128 BPE 略优。人工比对发现插入常表现为单字拆分为多字、同段重复或句首人名振荡，删除则为整段省略且不同架构遗漏位置互不重合。

工程取舍上，小数据条件下增强与词汇约束均不可或缺。关闭 SpecAugment 与速度扰动会导致 WER 明显回退，即使不加语言模型，仅做封闭词汇约束搜索亦能带来增益，而计数语言模型以较小代价实现大幅改善。跨域补充大文本的作用有限，6 GB 规模模型相对 300 MB 规模模型仅在 LibriSpeech 测试集小幅改善，在 Yodas 上甚至略有退化。音素与因子混合模型适合定制发音与需要明确边界的场景。

面向未来，论文指出需将研究扩展至 25,000 小时全量，并配套更大规模且归一化一致的文本以支撑语言模型融合。当前系统尚未针对该任务充分调优，模型尺寸、解码权重与先验校正仍有优化空间，更大文本需统一归一化以适配任务，系统调优亦需面向多源条件展开。结合替换、删除与插入的细分布复核选型，有助于在多源测试条件下权衡精度与代价，而非仅看单一总误差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：80 维对数梅尔谱，窗长 25 ms 步移 10 ms，训练含 SpecAugment 与速度扰动且因子混合模型仅用前者，经两层卷积下采样因子 6 用于 RNN-T 与注意力编码器解码器其余为 4，采样率通道数前瞻延迟 RTF 与显存原文未披露
- **训练与评测数据**：Loquacious 英语语音 train.small 250 小时与 train.medium 2,500 小时，train.large 25,000 小时未用，每个数据源设开发集与测试集，评测覆盖 Loquacious 全集及 Commonvoice LibriSpeech VoxPopuli Yodas 四组，文本经强归一化，划分明确
- **算力与训练耗时**：原文未披露 GPU 型号与数量及总耗时，训练轮数为 250 小时子集 100 轮与 2,500 小时子集 40 轮，致谢提及 NHR4CES 算力项目 p0023999，优化器为 Adam 变体加单周期调度
- **核心超参数与配置**：12 层 Conformer 编码器隐藏维度 512，CTC 约 77,000,000 参数 RNN-T 约 80,000,000 参数单调 RNN-T 约 79,000,000 参数注意力编码器解码器约 101,000,000 参数因子混合模型约 75,000,000 参数，CTC 与 RNN-T 以 128 个 BPE 最优，语言模型与先验尺度在开发集子集调优
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存，参数量见上，解码为时间同步束搜索加词汇前缀树可选 4 元语法，注意力编码器解码器用标签同步束搜索且不支持词级计数语言模型
- **开源产物与协议状态**：论文称词汇表发音词典 Sequitur 转换模型与 KenLM 语言模型已放入官方 HuggingFace 数据集并在 GitHub 提供构建脚本，但本次未形成可展示的已核验资源记录，开放状态尚未核实，训练流程未完全公开，是否可直接运行尚待确认
- **附录与补充材料要点**：原文未披露附录，补充信息见正文限制与未来工作，失效案例包括转写与音频不符及句首多余人名，许可与持续进展以原文描述为准

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 5.5/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.462`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.462/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.462.pdf)
- DOI：`10.18653/v1/2026.lrec-1.462`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：216k词表、223k无变体与280k含变体词典及Sequitur G2P与多规模KenLM已作为官方发布开放并提供构建脚本。

- 核心优势：在两档数据六个公开测试集上完成CTC与换能器开放闭合加LM直接对比并保留Yodas退化负结果。

- 主要短板：明确排除25k小时大子集且模型仅80M至100M，BPE CTC在Yodas上随数据增加退化暂无解释。

- 主要短板：未能完整公开所有训练配方与硬件时长及优化器超参细节，限制独立复现。

- 主要短板：训练文本存在音文错配与句首人名残留及空语音非空转写，数据治理仅人工抽查。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
