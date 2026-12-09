---
title: "EntangleCodec: A Unified Discrete Audio Tokenizer via Semantic-Acoustic Entanglement"
date: 2026-12-08
draft: false
description: "针对双流分离与转写监督窄化导致的冗余错位问题，EntangleCodec 以单路统一编码器在量化前融合语义与声学并用丰富题注做对比学习加流匹配解码器实现统一口令化，在相同 Qwen3-0.6B 受控对比中以 34.3% 在 MMAR 上领先次优基线 7.4 个百分点并以 3.96 的 UTMOS 接近专用编码器最优的 4.02，而代价是第二阶段精修依赖与细粒度语义受题注质量限制与扩展仅验证至 8B 且论文给出的代码与权重共用地址本次核验不可访问未确认可直接复现。"
tags: ["神经编解码与离散单元", "音频理解", "语音离散词元化", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语义与声学纠缠的统一音频口令化"
paper_digest_original_title: "EntangleCodec: A Unified Discrete Audio Tokenizer via Semantic-Acoustic Entanglement"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.851"
paper_digest_workbench_source_sha256: "0220903589ead64c13226227377815a2b06d1fdd4a6eb34dbc085d7717a703a1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.851/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.851.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音离散词元化"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双流分离与转写监督窄化导致的冗余错位问题，EntangleCodec 以单路统一编码器在量化前融合语义与声学并用丰富题注做对比学习加流匹配解码器实现统一口令化，在相同 Qwen3-0.6B 受控对比中以 34.3% 在 MMAR 上领先次优基线 7.4 个百分点并以 3.96 的 UTMOS 接近专用编码器最优的 4.02，而代价是第二阶段精修依赖与细粒度语义受题注质量限制与扩展仅验证至 8B 且论文给出的代码与权重共用地址本次核验不可访问未确认可直接复现。"
paper_digest_reader_sections: [{"heading":"离散口令为何难以同时兼顾理解与重建","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单流统一编码与两阶段训练的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"统一编码器与题注对齐及量化如何实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段损失与解码精修及推理采样路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"受控对比下重建理解与生成的增益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"对比损失题注丰富度与第二阶段的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Fudan University"],"name":"Hui Li"},{"affiliations":["Fudan University"],"name":"Yangfan Gao"},{"affiliations":["Fudan University"],"name":"Junlin Shang"},{"affiliations":["Fudan University"],"name":"Changhao Jiang"},{"affiliations":["Fudan University"],"name":"Tao Gui"},{"affiliations":["Fudan University"],"name":"Qi Zhang"},{"affiliations":["Fudan University"],"name":"Xuanjing Huang"}]
paper_digest_abstract_sha256: "7649c3c3b9390fb4a0a15fece6ec16a1fee6be0238e77f5ec13349a4bad06afe"
paper_digest_sidecars: {"citation.bib":{"sha256":"1d448c8385334176f7db1fb2ddeb42219d943fab50d747de96ba539a6ba5bb17","url":"/audio-research-portal/client/papers/2026-12-08/conference-590bbde858e2acb36b77f3f9/citation.bib"},"citation.json":{"sha256":"f97358a4dc4f73d47abe91fde4ee469269dafd47eef5b0f2bd2d509d787bb675","url":"/audio-research-portal/client/papers/2026-12-08/conference-590bbde858e2acb36b77f3f9/citation.json"},"citation.ris":{"sha256":"e84ab08e10104c956e86320c380e61a1a1895a86ba39d79f49fc4dad4d95ab1e","url":"/audio-research-portal/client/papers/2026-12-08/conference-590bbde858e2acb36b77f3f9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0cdfe75862dfe448120c4ea1b64330bec48f58f90e4b60f240d18a23c4289d0c","url":"/audio-research-portal/client/papers/2026-12-08/conference-590bbde858e2acb36b77f3f9/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.851"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.851"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.851"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.851/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.851.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4387fa2be892c71641fa85d2dc68c648c53d59de3a79a40dabbe6f1c2ddda4ed"
paper_digest_api_reader_plan_sha256: "2c4819608e8a6f737581daa03526fd3c021c831b7364fb5e05a6a8ab55cb114e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cee94e938b3a466a986de6088762ad3cc13630867ea112da37c027529807da1f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "514e66819b694341cca16f4c7d1878516982c4e8885cf225ccd2efea71391a36"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e05c6b091aae1b9985e93eaf0c8a2956ad8bf2cb7feb6eca1629167eef3e4fbc"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "62a9ad5f0321c5ef74f52a49cbd3908194efc1280b220157114831dbff66a37c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语义与声学纠缠的统一音频口令化

> 英文题目：*EntangleCodec: A Unified Discrete Audio Tokenizer via Semantic-Acoustic Entanglement*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.851`
> DOI：`10.18653/v1/2026.findings-emnlp.851`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.851/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.851.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hui Li：Fudan University
- Yangfan Gao：Fudan University
- Junlin Shang：Fudan University
- Changhao Jiang：Fudan University
- Tao Gui：Fudan University
- Qi Zhang：Fudan University
- Xuanjing Huang：Fudan University

## 📌 核心摘要

**问题与瓶颈：** 输入为 24 kHz 连续音频，覆盖朗读语音、音乐与环境声，输出为可直接送入音频大模型的离散词元，要求同一词元同时支撑高保真重建与语义推理。现有重建导向编解码器保留声学细节但语义不足，语义感知词元器多用语义与声学双编码器加晚期融合，存在冗余与对齐负担，且语义监督多限于自动语音识别转写，忽略说话人、情感、韵律、场景与音乐结构等非文本线索。

**核心思路与方法架构：** 与最接近的双流基线的实质增量是在量化前以单一共享编码器纠缠语义与声学，并以大模型生成的丰富描述替代纯转写做对比对齐，保留单码本量化与流匹配扩散解码。以 1 秒语音为例，24 kHz 波形先变为 128 维对数梅尔谱，帧率为 50 Hz，线性映射到 768 维并拼接可学习类别 token 后送入 Transformer 编码器，帧级输出为统一语义声学表示，类别输出经 512 维投影与 12 层文本编码器对齐，帧级表示再经多层感知机映射到 14 维并做 L2 归一化后进入单码本向量量化得到 Zq，Llama 式流预测器以 Zq 为条件前缀预测速度场并经 Vocos 声码器合成波形。训练分两阶段，第一阶段联合优化流匹配、对比与向量量化承诺损失 500k 步，第二阶段冻结编码器与量化器并丢弃文本编码器，仅以流匹配加对抗损失精修解码器 200k 步，推理以单步 Euler 采样并默认用 1.0 的无分类器引导系数。

**关键实验与核心代价：** 在重建上，EntangleCodec 在语音上取得 UTMOS 3.96 分，低于 Xcodec2 的 4.02 分，浊音/清音分类分数（F1，↑）为 0.98 与最优持平，声音平均 4.11 分与音乐平均 5.42 分均列第二，显示统一设计未明显牺牲重建。在理解上，同一 Qwen3-0.6B 主干下 EntangleCodec 在 MMAU-mini、MMAU 与 MMAR 上分别为 34.2%、35.1% 与 34.3%，分别高于次优离散基线 1.5、2.5 与 7.4 个百分点，0.6B 模型以少 22 倍的参数量超过 SALMONN-13B 0.3%、0.6% 与 1.1%，超过 GAMA-7B 3.1%、1.6% 与 7.9%，扩展到 8B 后达到 56.2%、52.6% 与 42.6%，在 MMAU-mini 与 MMAR 上报告为最优。在生成上，文本到语音词错率（WER，↓）为 9.8%，低于次优的 12.1%，UTMOS 为 3.89 高于次优的 2.95，文本到音频文本音频对齐分数（CLAP Score，↑）为 0.17 高于次优的 0.04，但美学质量平均低于 Xcodec。论文未提供人工 MOS 听测，仅用 UTMOS 等神经代理指标评估自然度。关键消融显示完整模型语音 UTMOS 为 3.96，去掉对比损失后为 3.04，去掉丰富描述后为 3.24，去掉第二阶段后为 3.40，对应退化分别为 0.92、0.72 与 0.56。

**适用边界与深读导览：** 结论成立前提是丰富描述质量可靠、Qwen3 系列主干与匹配压缩设置下的编解码器控制比较，以及以英语朗读与 AudioSet 类场景为主的评测覆盖，未验证 30B 或 70B 更大规模、细粒度情感变化与复杂和声，以及强混响与长时对话下的失效行为。论文给出代码与权重共用地址 <https://github.com/luckyerr/EntangleCodec>，该地址本次核验不可访问，未确认可直接复现。深究编码器公式与两阶段损失权重可查下方方法概述，定量对比与消融细节可查实验结果表格与相邻说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/luckyerr/EntangleCodec> — 链接不可用（HTTP 404）

- 模型相关资源：<https://github.com/luckyerr/EntangleCodec> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离散口令为何难以同时兼顾理解与重建

音频语言模型需要把连续音频变为离散口令，既要保留可重建的声学细节，又要提供可推理的语义线索。现有路线常偏向一侧，重建导向的编码器保留精细声学但语义稀薄，语义感知路线另开语义与声学双流，独立学习后再做融合，容易带来冗余与错位。更关键的是语义监督多限于自动语音识别转写，忽略了说话人、情感、韵律、场景与音乐结构等非文本线索。

#### 输入输出与已有路线的分歧

从输入输出看，系统输入为覆盖语音与音乐与通用声音的连续波形，输出为同一套离散口令序列，既要能重建为梅尔频谱与波形，又要能支撑音频问答与文本转语音与文本转音频。单编码器声学路线在重建上占优但推理依据不足，双编码器路线虽补充语义流，却要求在量化后或语言模型前完成融合，增加了结构复杂度与对齐负担。转写监督只能覆盖语言内容，无法描述音色年龄口音与混响噪声与速度调式配器与事件起止等维度。

#### 量化前纠缠与两阶段执行

EntangleCodec 的核心判断是把语义与声学纠缠放在量化之前，用一套统一编码器直接映射为共享特征，再用丰富题注做对比学习。题注由大语言模型按 4 个维度自动生成，涵盖说话人属性与声学环境与音乐属性与声音事件，对朗读数据还附加原始转写作为语义锚点。相比转写，这种监督同时编码语言内容与副语言及环境线索，为后续单码本量化提供更具结构性的表示。编码器对梅尔频谱做线性映射并引入类别口令，经变换器得到帧级表示，再经两层感知机映射与归一化后送入单码本量化；第一阶段联合训练编码器与量化器与扩散解码器，第二阶段冻结编码器与量化器只精炼解码器，两阶段分别训练 500,000 步与 200,000 步并保留 10% 条件丢弃以支持无分类器引导，解码时由波形声码器合成波形。

要验证统一口令是否成立，需要在相同压缩与相同语言模型条件下做受控对比，并兼顾重建保真与理解准确与生成匹配 3 类目标。重建需跨语音与音乐与环境声检验感知质量与可懂度，理解需在 MMAR 与 MMAU-mini 与 MMAU 上检验推理，生成需在文本转语音与文本转音频上检验可懂度与自然度与文本音频一致性。只有隔离口令质量本身，才能判断增益来自表示而非更大的语言模型或任务专用结构。

### 单流统一编码与两阶段训练的整体流程

要看清改动位置，可先对照 3 种编码范式与右侧训练策略面板，重点看编码器数量与融合位置与文本分支的去留。下图左侧为单编码器与双编码器基线，中间为统一编码器与丰富题注分支，右侧区分第一阶段联合学习与第二阶段解码器精修，有助于理解冻结边界。

[![原论文 Figure 2：Overview of EntangleCodec.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-2.png)

*论文图 2：单双编码器与统一编码器及两阶段冻结边界对照（原论文 Figure 2）。*

图中 (a) 为单编码器流程，语音经编码器与向量量化与解码器重建，(b) 为双编码器流程，分设声学编码器与语义编码器，经融合模块后再量化解码，(c) 为统一编码器流程，一路编码器处理语音与音乐与通用声音，文本编码器仅在训练时与音频表示做对齐后丢弃，解码器为流匹配解码器。右侧第一阶段统一编码器与文本编码器与向量量化与流匹配解码器均为可训练，第二阶段统一编码器与向量量化与判别器冻结，仅精修流匹配解码器并接受判别器监督。

与最近基线相比，实质增量有三处。第一，用单路统一编码器替代双路声学加语义编码器与后期融合模块，保留单流简洁性的同时在量化前完成纠缠。第二，用丰富题注替代自动语音识别转写做对比监督，覆盖说话人与情感与韵律与场景与音乐结构。第三，用流匹配扩散解码器替代常规解码器，由含噪梅尔频谱与时间步嵌入与离散表示共同预测速度场，再经 Vocos 声码器成波。压缩保持在每秒 50 个口令与单层码本，与多数基线持平。

以 1 秒 24 kHz 输入为例，波形共 24,000 个采样点，经 128 个梅尔频带与窗长 1,024 个采样点 42.7 ms 与跳长 480 个采样点 20 ms 与傅里叶变换点数 1,024 提取对数梅尔频谱，得到 50 Hz 帧率即 50 帧 128 维特征。转置后线性映射到 768 维，前置可学习类别口令后形成 51 行 768 列序列，经变换器编码器输出同形序列，丢弃类别行保留 50 行 768 列统一表示。经两层感知机映射到 14 维并做归一化后送入单码本向量量化，每秒输出 50 个索引，码本大小原文未披露。

### 统一编码器与题注对齐及量化如何实现

#### 统一编码的输入组织与双路分工

统一编码器先把 128 维对数梅尔频谱转置后线性映射到 768 维，在序列前端拼接一个可学习类别标记，形成长度随音频时长变化的编码器输入。音频预处理采用 1024 点窗长约 42.7 ms 与 480 点跳长约 20 ms，对应每秒 50 帧的时序密度。基于变换器的编码器输出同形序列，其中帧级部分保留时序细节，类别标记汇聚全局语义，使语义与声学在量化前即处于共享表示空间。

同一编码输出分两路使用。类别标记经音频投影映射到 512 维对齐空间，作为全局音频嵌入参与题注对比学习，可记为 \(a\) 的向量与题注嵌入 \(t\) 相互靠近。帧级特征经两层感知机映射到 14 维并做归一化，以满足单码本向量量化的球面约束，随后离散为紧凑口令序列。全局路负责跨模态语义，帧级路负责可重建声学，两者在量化前分工又同源，这是纠缠设计的关键。

#### 丰富题注监督与量化稳定

丰富题注由 MIMO-Audio 按结构化提示自动生成，覆盖说话人属性、声学环境、音乐属性与声音事件 4 个维度。纯音乐片段省略说话人属性，纯语音片段省略音乐属性。对 LibriSpeech 与 LibriTTS 还附加原始转写作为语义锚点。示例题注会写明中年男性深沉缓慢嗓音与朗读内容及录音室低混响，或慢速小调独奏钢琴约每分钟 72 拍与沉思情绪，或室外街道交通噪声与两次鸣笛与脚步声等细节，远超转写文本的信息量。

对齐分支使用 12 层变换器文本编码器，把题注编码到同一 512 维空间，再以对比学习风格的双向交叉熵拉近配对音频与文本。该目标鼓励编码器在保留重建所需声学信息的同时，编码说话人、情感、韵律与场景等超越转写内容的语义。量化前对齐避免了显式后期融合，为重建与理解提供共享基础，也为每秒 50 个口令的单层码本提供语义密度。

量化前处理与承诺损失共同稳定离散化。归一化表示送入单码本向量量化得到最终口令序列，承诺损失用停止梯度约束编码输出与码本向量，防止码本坍缩。两阶段训练先联合学习语义与重建，再冻结编码器与量化器只精修解码器。由于语义与声学已在量化前纠缠，系统无需双流分离表示，也无需在语言模型侧再做融合，从而以紧凑码流同时服务重建与下游任务。

### 两阶段损失与解码精修及推理采样路径

编码器训练覆盖语音与音乐与通用声音，时长与条数分布决定了多域泛化的前提。下表列出各域数据集与小时数与条数与平均时长，可对照后续重建与理解评测的覆盖范围，判断结论适用的数据边界与潜在不均衡，并为复现时的数据准备提供清单。

| Domain | Dataset | Hours | Clips | Avg. Dur. (s) |
| --- | --- | --- | --- | --- |
|  | LibriSpeech (Panayotov et al., 2015) | 960.0 | 281,241 | 12.3 |
| Speech |  |  |  |  |
|  | LibriTTS (Zen et al., 2019) | 585.0 | 147,616 | 14.3 |
| Music | MusicBench (Melechovský et al., 2024) | 327.0 | 52,768 | 22.3 |
|  | AudioSet (Gemmeke et al., 2017) | 1,154.0 | 415,440 | 10.0 |
| Sound | AudioCaps (Kim et al., 2019) | 105.8 | 38,118 | 10.0 |
|  | WavCaps (Mei et al., 2023) | 127.0 | 45,720 | 10.0 |
| Total |  | 3258.8 | 980,903 |  |

全集共 3,258.8 小时 980,903 条，其中 AudioSet 占 1,154.0 小时 415,440 条占比最大，LibriSpeech 占 960.0 小时 281,241 条与 LibriTTS 占 585.0 小时 147,616 条构成语音主体，MusicBench 占 327.0 小时 52,768 条覆盖音乐，AudioCaps 占 105.8 小时与 WavCaps 占 127.0 小时补充通用声音。平均时长多为 10.0 秒，音乐达 22.3 秒，朗读为 12.3 秒与 14.3 秒。训练随机裁 10 秒片段，不足补静音，推理任意长度不分块。

第一阶段联合学习编码器与文本编码器与量化器与扩散解码器，损失为流损失加对比损失加向量量化承诺损失。流损失基于线性插值样本预测速度场，对比损失为双向交叉熵，承诺损失含双向停止梯度项。优化用 AdamW，学习率 2 × 10-4，调度为 ReduceLROnPlateau，耐心 5 轮，衰减系数 0.5，全局批大小 1,024，训练 500k 步，全程 10% 条件丢弃以支持无分类器引导。

第二阶段冻结编码器与量化器并丢弃文本编码器，仅更新流匹配解码器，目标为流损失加对抗损失且权重均为 1.0，判别器作为固定感知价值评估模型比较重建与真实梅尔频谱，训练 200k 步学习率 1 × 10-4。推理时重建分支由编码量化得到码本嵌入，生成分支由自回归语言模型按文本预测索引后查表得到嵌入，两路共享同一解码器。采样用单步欧拉，引导尺度 1.0，梅尔频谱经 Vocos 声码器成波。

### 受控对比下重建理解与生成的增益与代价

#### 评测协议与公平性核查

评测覆盖重建与理解与生成 3 类。重建用 UTMOS (语音自然度神经预测) 与浊音清音 F1 与 STOI (可懂度) 与 SIM (说话人相似度) 与 AudioBox 分数，理解在 1,000 题 MMAR 与 1,000 题 MMAU-mini 与 9,000 题 MMAU 上报准确率，文本转语音在 3,000 条 SEED-TTS 上报 WER (词错率) 与 UTMOS，文本转音频在 979 条 AudioCaps 与 1,045 条 Clotho 上报 CLAP (文本音频一致性) 分数。离散路线统一用 Qwen3-0.6B 主干与相同数据与优化设置，仅更换口令来源以隔离口令质量，另与连续表示大模型对比。客观与神经代理分数越高越好，词错率越低越好，全文无人工听测与置信区间。

为一次看清 7 个维度的相对位置，可先看归一化雷达图的外凸方向。导读时沿七轴比较红色实线与各虚线基线的包络面积，重点看左侧生成轴与下方理解轴，右侧重建轴作为参照。下图把词错率做了反转使越大越好，7 维均为归一化 0 至 100 分，注意音乐轴上绿色虚线是否外凸。

[![原论文 Figure 1：Comprehensive tokenizer comparison across seven dimensions (normalized 0–100; TTS WER inverted so…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-1.png)

*论文图 1：七维归一化雷达对比重建理解与生成表现（原论文 Figure 1）。*

像素显示红色实线包络在文本转音频一致性与文本转语音词错率与 MMAR 与 MMAU-mini 上明显外凸，在 UTMOS 上与最外圈持平。但在上方音乐美学与右上环境声美学轴上，绿色虚线 Xcodec 略外凸于红色实线，说明统一模型并非七轴全面最高。虚线簇在理解与生成轴上普遍内收，反映重建导向口令在语义任务上的局限，红色面积优势主要来自语义纠缠而非单纯重建保真。

#### 理解准确率与参数效率

理解对比固定为相同 Qwen3-0.6B 主干，比较不同口令的推理能力。下表列出各模型每秒口令数与码本层数及 3 基准准确率与平均值，可直接读出增益幅度与压缩代价，判断表示质量本身的作用，并保留实际可运行的单层每秒 50 个口令配置。

| Model | TPS/VQ Layers | MMAU-mini↑ | MMAU↑ | MMAR↑ | Average↑ |
| --- | --- | --- | --- | --- | --- |
| WavTokenizer | 75/1 | 32.7 | 32.3 | 26.9 | 30.6 |
| SpeechTokenizer | 400/8 | 31.9 | 31.6 | 25.9 | 29.8 |
| Xcodec | 50/1 | 32.0 | 32.6 | 24.2 | 29.6 |
| Xcodec2 | 50/1 | 26.8 | 25.7 | 24.6 | 25.7 |
| XY-Tokenizer | 100/8 | 31.6 | 30.1 | 24.9 | 28.9 |
| EntangleCodec (Ours) | 50/1 | 34.2 | 35.1 | 34.3 | 34.5 |
| ∆vs. 2nd best |  | +1.5 | +2.5 | +7.4 | +3.9 |

统一模型在 MMAU-mini 上为 34.2% ，在 MMAU 上为 35.1% ，在 MMAR 上为 34.3% ，平均为 34.5% ，分别高于同表次优基线 1.5 个百分点与 2.5 个百分点与 7.4 个百分点与 3.9 个百分点。次优在前两项为 32.7% 与 32.6% ，在 MMAR 上为 26.9% ，均为单层或多层重建导向口令。压缩保持在每秒 50 个口令与单层，低于每秒 400 个口令 8 层与每秒 100 个口令 8 层的基线，说明增益并非来自更高码率。评测均为准确率客观分数，无人工听测参与。

为判断增益能否随语言模型放大而保持，可看参数量散点图的纵向爬升。导读时横看 0 至 14B 参数轴，纵看三图各自准确率轴，追踪红色星形 0.6B 经紫色菱形 4B 到青色五边形 8B 的轨迹，并对照橙色方形与粉色三角等大参数连续模型的位置。下图分设三面板分别对应 3 基准。

[![原论文 Figure 3：Parameter efficiency across audio understanding benchmarks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-3.png)

*论文图 3：三基准上参数效率与规模扩展趋势散点（原论文 Figure 3）。*

像素显示三面板中统一模型轨迹单调上行。0.6B 起点在三图上分别约为 34.2% 与 35.1% 与 34.3% ，已高于 13B 的 SALMONN 与 7B 的 GAMA，原文报告分别高 0.3 个百分点与 0.6 个百分点与 1.1 个百分点，以及高 3.1 个百分点与 1.6 个百分点与 7.9 个百分点，用约 22 倍少的参数实现超越。4B 达 52.3% 与 50.6% 与 41.8% ，8B 达 56.2% 与 52.6% 与 42.6% ，在 MMAU-mini 上取得最优，在 MMAU 上与 8.4B 的 Qwen2-Audio 持平，在 MMAR 上领先全部基线，表明表示质量与模型规模同样关键。

#### 生成质量与重建保真

生成对比同样固定 Qwen3-0.6B 主干，文本转语音看可懂度与自然度，文本转音频看语义一致性与美学质量。下表列出词错率与 UTMOS 与斜线分隔的四子分美学分数与 CLAP 分数，可读出统一口令在两类生成上的不同表现。

| Model | TPS/VQ Layers | WER↓ | TTS (Speech) UTMOS↑ | TTA (Sound) AudioBox Score↑ | CLAP↑ |
| --- | --- | --- | --- | --- | --- |
| WavTokenizer | 75/1 | 17.2 | 1.29 | 2.85/3.39/2.48/5.20 | 0.01 |
| Xcodec | 50/1 | 25.6 | 2.95 | 3.58/5.06/4.72/6.01 | 0.03 |
| Xcodec2 | 50/1 | 23.2 | 1.53 | 3.07/5.11/2.51/4.37 | 0.02 |
| XY-Tokenizer | 100/8 | 12.1 | 2.95 | 3.17/4.81/3.02/6.01 | 0.04 |
| EntangleCodec | 50/1 | 9.8 | 3.89 | 3.29/4.85/3.19/5.75 | 0.17 |
| ∆vs. 2nd best |  |  | +0.94 |  | +0.13 |
|  |  | −2.3 |  | −0.57 |  |

统一模型词错率为 9.8% ，低于次优 12.1% 达 2.3 个百分点，UTMOS 为 3.89 高于次优 2.95 达 0.94 ，CLAP 为 0.17 高于次优 0.04 达 0.13 ，约为后者 4 倍以上。美学分数 3.29 / 4.85 / 3.19 / 5.75 略低于 Xcodec 的 3.58 / 5.06 / 4.72 / 6.01 ，平均低 0.57 ，但后者词错率达 25.6% ，说明其声学保真以语义对齐为代价。重建方面语音 UTMOS 为 3.96 接近最优 4.02 ，浊音清音 F1 为 0.98 持平最优，声音与音乐美学均列第二，LibriTTS 上 3.94 与最优 4.00 相差 0.06 ，证实纠缠未明显损害重建。

### 对比损失题注丰富度与第二阶段的消融归因

为分离三处设计的贡献，原文保持结构不变做三次消融，观察语音感知质量与音乐与环境声美学分数的变化。下表给出完整模型与去掉对比损失与去掉丰富题注改用转写与去掉第二阶段的 3 组退化幅度，可定位关键增益来源。

| Configuration T./L. | UTMOS↑ | Speech AudioBox Score F1↑ STOI↑ SIM↑ Sound Music |
| --- | --- | --- |
| EntangleCodec 50/1 | 3.96 | 0.98 0.87 0.66 3.12/4.50/3.36/5.45 4.98/5.70/5.10/5.88 |
| w/o Contrastive Loss 50/1 | 3.04↓0.92 | 0.97↓0.01 0.82↓0.05 0.50↓0.16 2.89/4.21/2.77/5.34 4.10/5.29/4.31/5.63 |
| w/o Rich Caption 50/1 | 3.24↓0.72 | 0.97↓0.01 0.83↓0.04 0.51↓0.15 2.64/3.92/2.69/5.13 3.65/4.71/3.45/5.34 |
| w/o Stage 2 50/1 | 3.40↓0.56 | 0.98= 0.85↓0.02 0.54↓0.12 2.84/4.22/2.76/5.34 4.35/5.53/4.35/5.79 |

去掉对比损失退化最大，UTMOS 由 3.96 降至 3.04 下降 0.92 ，说话人相似度由 0.66 降至 0.50 下降 0.16 ，声音与音乐美学同步下滑，说明对比对齐塑造了可重建的结构化表示。改用转写监督 UTMOS 降至 3.24 下降 0.72 ，相似度降至 0.51 下降 0.15 ，差距小于去掉对比损失，说明转写仍有语义价值但题注提供额外说话人与情感与场景信息。去掉第二阶段 UTMOS 为 3.40 下降 0.56 ，浊音清音 F1 保持 0.98 不变，表明精修主要改善感知质量而不改动口令表示。

为检验口令是否同时具声学可分性与语义对齐，可看每片段平均口令嵌入与音频文本联合空间的二维投影。导读时左图看三色中心连线长度与标注数值，右图看蓝圆与黄三角与绿方的成团位置，下图左右两面板分别对应中心距离与分域聚类，有助于理解对比学习的结构化作用。

[![原论文 Figure 10：UMAP visualization of EntangleCodec representations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b189e920c50b/figure-6.png)

*论文图 6：音频文本对齐距离与分域口令嵌入投影（原论文 Figure 10）。*

像素左图横轴为 UMAP-1 纵轴为 UMAP-2 ，蓝色语音音频点与深蓝中心与橙色音乐音频点与橙色中心与绿色声音音频点与绿色中心各自连线，标注距离为语音 6.61 与音乐 5.93 与声音 9.39 ，数值越小表示音频与文本越接近。右图蓝色圆形语音聚于左侧，橙色三角音乐聚于右上，绿色方形声音聚于右下，分域清晰且域内有连续延展，边界仅少量交叉，支持离散表示既声学接地又语义结构化的判断。

### 假设边界复现核对与工程选型建议

#### 语义粒度与规模验证的边界

细粒度语义仍受题注质量限制。原文指出微妙情感变化与复杂和声与具体场景细节可能未被当前题注充分捕捉，更细致的建模需要更详尽的标注或自监督补充。该边界意味着在强推理与音乐理论与因果推理任务上的增益，依赖于题注生成模型的覆盖能力，而非口令结构本身的上限。消融中去掉对比学习后自然度评分下降 0.92，改用转写监督下降 0.72，也说明监督信号的完整度直接决定表示质量。

规模与部署验证仍有限。扩展实验止于 8B 参数与约 3258.8 小时训练数据，0.6B 至 4B 至 8B 的单调提升提示更大规模可能继续受益，但 30B 或 70B 量级未验证。重建与理解对容量的需求可能随规模分化，最优分配尚不明确。流式因果与低延迟与含噪鲁棒性原文未评测，单步欧拉采样与 Vocos 声码器的实时系数与显存亦未披露，选型时不能默认低延迟可用。

#### 复现条件与选型取舍

复现核对需区分论文陈述与可达性。论文给出代码与权重共用地址 <https://github.com/luckyerr/EntangleCodec> ，该地址本次核验不可用，未确认可直接复现。训练需 8 张 NVIDIA A100 80 GB 与两阶段 500k 步加 200k 步，数据清单与超参数已披露，下游用 Qwen3 系列与固定解码设置。评测均为客观分数与神经代理分数，无人工平均意见分与成对比较与听众数及置信区间，方差未报告，引用结论时应说明该前提。

工程上若需一套口令同时支撑问答与文本转语音与文本转音频，且压缩限定在每秒 50 个口令与单层码本，统一纠缠路线更合适，代价是需承担丰富题注生成与两阶段训练。若仅做纯重建且看重音乐与环境声美学峰值，专用重建编码器在个别轴上仍略高，可按任务权重取舍。如有试听页可对照现象与基线差异，不虚构听感，优先在目标域复测后再定夺。

结合主结果看，统一设计并未以重建大幅换语义。语音自然度评分 3.96 接近专用编码器的 4.02，理解任务上较同码率离散基线提升约 1.5 至 7.4 个百分点，语音合成可懂度与自然度亦居前。这种跨域均衡正是选型的依据：当问答推理与生成需共用同一词表时，纠缠口令减少了双流对齐成本；当任务仅为单域高保真存档时，再评估专用路线的峰值差异更为稳妥。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz，128 个梅尔频带，汉宁窗 1,024 个采样点 42.7 ms，跳长 480 个采样点 20 ms，傅里叶变换点数 1,024，帧率 50 Hz，对数梅尔按条目零均值单位方差归一化，训练随机裁 10 秒不足补静音，推理任意长度不分块，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：编码器训练共 3,258.8 小时 980,903 条，含 LibriSpeech 960.0 小时 281,241 条，LibriTTS 585.0 小时 147,616 条，MusicBench 327.0 小时 52,768 条，AudioSet 1,154.0 小时 415,440 条，AudioCaps 105.8 小时 38,118 条，WavCaps 127.0 小时 45,720 条，下游理解用 MusicQA 70,011 条等，生成用文语对与题注音频对
- **算力与训练耗时**：8 张 NVIDIA A100 80 GB，优化器 AdamW，阶段一 500k 步学习率 2 × 10-4，阶段二 200k 步学习率 1 × 10-4，全局批大小 1,024，下游 Qwen3-0.6B 预训练 50k 步与微调 10k 步
- **核心超参数与配置**：编码维度 768，对齐维度 512，量化维度 14，文本编码器 12 层，优化器 AdamW 参数 0.9 与 0.999，权重衰减 10-2，梯度裁剪 1.0，调度 ReduceLROnPlateau 耐心 5 轮衰减 0.5，条件丢弃 10%，引导尺度 1.0，声码器 Vocos
- **推理速度与部署开销**：单步欧拉采样，引导尺度 1.0，声码器 Vocos，语言模型 0.6B 至 8B，延迟吞吐显存与 RTF 原文未披露
- **开源产物与协议状态**：论文给出代码与权重共用地址 <https://github.com/luckyerr/EntangleCodec>，该地址本次核验不可访问，未确认可直接复现，训练与评测细节见原文附录
- **附录与补充材料要点**：附录给出预处理与超参数，两阶段对抗精修目标权重均为 1.0，丰富题注四维度提示与示例，评测基准题量与协议，LibriTTS 重建补充，标记空间可视化与问答示例，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.851`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.851/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.851.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.851`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一Qwen3-0.6B控制协议下在MMAU-mini、MMAU、MMAR上分别为34.2%、35.1%与34.3%，对次优领先1.5、2.5与7.4个百分点且三域重建保持前二。

- 核心优势：三组直接消融量化因果贡献，去掉对比损失、丰富描述与第二阶段后语音UTMOS分别退化0.92、0.72与0.56，定位语义对齐与精修作用。

- 核心优势：量化前以单一共享Transformer编码器纠缠语义与声学，并以大模型四维丰富描述替代纯转写做CLIP式对比对齐，配合流匹配扩散解码的两阶段设计完整自洽。

- 主要短板：全部听感与自然度结论依赖UTMOS与AudioBoxScore等神经代理指标评估，未提供人工MOS盲测人数、样本量与置信区间对照。

- 主要短板：码本大小与编码器层数等关键量化配置在论文中未说明，且训练时长与解码温度束宽等复现要素缺失，影响完整复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
