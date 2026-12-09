---
title: "Diffusion Large Language Models for Visual Speech Recognition"
date: 2026-11-30
draft: false
description: "针对唇动视觉模糊下从左到右解码容易过早锁定错误的问题，DLLM-VSR 以置信度优先的掩码去噪、两阶段训练与长度引导候选重排实现灵活顺序解码，在仅用 433 小时 LRS3 标注时以 19.4% 的 WER（词错误率）达到同条件最优，代价是多候选并行使 RTF（实时率）升至 0.87 左右。"
tags: ["LoRA", "掩码生成建模", "大语言模型", "唇读"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "扩散大语言模型如何实现先易后难的唇读解码"
paper_digest_original_title: "Diffusion Large Language Models for Visual Speech Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1826"
paper_digest_workbench_source_sha256: "7b8c5b0711f80d0c5e38a86debd112a257ef19941d0a5e39bc29fad1b029087e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1826/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1826.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "唇读"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对唇动视觉模糊下从左到右解码容易过早锁定错误的问题，DLLM-VSR 以置信度优先的掩码去噪、两阶段训练与长度引导候选重排实现灵活顺序解码，在仅用 433 小时 LRS3 标注时以 19.4% 的 WER（词错误率）达到同条件最优，代价是多候选并行使 RTF（实时率）升至 0.87 左右。"
paper_digest_reader_sections: [{"heading":"唇动模糊与从左到右承诺为何容易锁死早期错误","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从唇动视频到文本画布的整体数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"置信度优先提交如何实现先易后难的双向精修","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段去噪训练与长度引导重排的分工","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"LRS3 与 LRS2 上的词错误率与解码代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"块大小与长度建模消融揭示了哪些增益来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"剩余长度差距与复现部署的前提条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Integrated Vision Language Lab, KAIST, South Korea"],"name":"Jeong Hun Yeo"},{"affiliations":["Integrated Vision Language Lab, KAIST, South Korea"],"name":"Chae Won Kim"},{"affiliations":["Integrated Vision Language Lab, KAIST, South Korea"],"name":"Hyeongseop Rha"},{"affiliations":["Integrated Vision Language Lab, KAIST, South Korea"],"name":"Yong Man Ro"}]
paper_digest_abstract_sha256: "851da8b3dab2fa5644cd9df5c3cca5ec8fe2c65a598e75fd089ce815cc1fc22b"
paper_digest_sidecars: {"citation.bib":{"sha256":"87bfd08adec0102b7c6deb312ee3d2c8ef0ae32ff28ba24f32d87041be16de83","url":"/audio-research-portal/client/papers/2026-11-30/conference-78c53765b1e27d07f2913bf1/citation.bib"},"citation.json":{"sha256":"618f42627ff3fd642156f0cca2950e84a5ad9b6b076fab92b2b030c9b13ac2a1","url":"/audio-research-portal/client/papers/2026-11-30/conference-78c53765b1e27d07f2913bf1/citation.json"},"citation.ris":{"sha256":"b8a8974b4e104b07cb857a81c1fbc0192eb4b2f41c89758440725f6d994e2147","url":"/audio-research-portal/client/papers/2026-11-30/conference-78c53765b1e27d07f2913bf1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c70388c876e02ea3e8fc5bdbe182d4e33e957021b654a1d1a0e301d45bd865d5","url":"/audio-research-portal/client/papers/2026-11-30/conference-78c53765b1e27d07f2913bf1/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1826"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1826"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1826"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1826/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1826.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "caed727fbb43c46f565143e8c740456d2df7b2001994bebd699c6c07c7c106f3"
paper_digest_api_reader_plan_sha256: "578bdd5821079fd399177579ff0eb5f636ab16eb80aba2879ad1c993aa349cb2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "366bbfc7d9a9bdb59bf7c0af9fece758597c9b22a1567c378027a22cfe9c2090"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e9e1670c4ecbb9542b5205a2db3b58a2eee34659d219b460f0bd79364e27567a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d49abb30a4e36f8da49b7daf3b05f3eb8828d0ca814df05514ea7a112bc6ad30"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f98d6ed294449bbfeb6af3652f7fecf9cb16bf4faa53ab7dcc58a386077da10b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.masked-generative-modeling","label":"掩码生成建模"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"task","id":"task.lip-reading","label":"唇读"}]
paper_digest_primary_method: "掩码生成建模"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 扩散大语言模型如何实现先易后难的唇读解码

> 英文题目：*Diffusion Large Language Models for Visual Speech Recognition*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1826`
> DOI：`10.18653/v1/2026.emnlp-main.1826`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1826/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1826.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 8.0/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 8.7/10 | 工程/实践 6.4/10

排名：前25% | 文档类型：方法研究

## 👥 作者与机构

- Jeong Hun Yeo：Integrated Vision Language Lab, KAIST, South Korea
- Chae Won Kim：Integrated Vision Language Lab, KAIST, South Korea
- Hyeongseop Rha：Integrated Vision Language Lab, KAIST, South Korea
- Yong Man Ro：Integrated Vision Language Lab, KAIST, South Korea

## 📌 核心摘要

**问题与瓶颈：** 视觉语音识别以无声唇动视频为输入，以文本转写为输出，需仅从嘴部运动推断话语内容。英语约 40 个音素在视觉上坍缩为约 10 至 13 个视素，同属一组视素的音素几乎无法仅凭视觉区分，导致不同输出位置的视觉证据强度极不均匀。主流自回归解码按固定从左到右顺序逐词元生成，一旦在早期模糊位置提交错误，后续更可靠的词元无法回头修正，示意中把 PACK 误作 BACK 后即便出现 bags 与 trip 也难以纠正。

**核心思路与方法架构：** 与最接近的 LLM 基线相比，本文保留自监督视觉编码器与视觉到语言的映射接口，仅把从左到右解码器替换为扩散大语言模型解码器 Dream-7B，并以掩码去噪与灵活顺序提交实现双向精修。沿单条样本看，N 帧唇动视频经冻结的视觉编码器抽取特征，再经核大小为 2 步长为 2 的一维卷积长度适配器将 25 fps 降采样至 12.5 fps，并经两层投影映射为 3584 维视觉语音词元，与长度为 T 的全掩码画布拼接后送入解码器。解码器对全部掩码位置并行预测分布，仅提交置信度超过 0.9 的位置或最确信的一个位置，已提交词元被固定并作为双向文本上下文参与下一轮去噪。训练分为两阶段，第一阶段仅掩码重建转写词元与紧随其后的结束符以学习内容对齐，第二阶段扩展至全画布补齐填充符以学习长度建模，Dream-7B 本体冻结而全部线性层附加秩为 16 的 LoRA 可训练。推理时轻量长度预测器由视频时长估计转写长度 Kpred，在 Kpred 正负 3 范围内并行解码多个固定结束符位置的候选并按序列置信度、长度似然与迭代惩罚联合重排。

**关键实验与核心代价：** 在 LRS3 主基准上，以词错率 WER 越低越好为指标，使用 AV-HuBERT 编码器时本文方法 WER 为 21.9%，低于同编码器加 Qwen2.5-7B 自回归基线的 24.9%。换用 USR 2.0 编码器时本文 WER 为 19.4%，低于复现的自回归基线 25.8%，并接近使用 3 448 小时标注数据的 Auto-AVSR 的 19.1%，而本文仅使用 433 小时 LRS3 标注数据。该 19.4% 为仅用 LRS3 作标注训练范围内的最优，带有附加视频元数据的 Yuan 等为 22.0%，而使用 100 000 小时标注的全监督系统可达 12.8%，故不构成无限定整体最优。在 LRS2 上 USR 2.0 条件下长度引导候选解码 WER 为 16.8%，低于 Qwen2.5-7B 波束搜索基线的 20.5%，oracle 上界为 14.7%。跨域 WildVSR 上 AV-HuBERT 条件下从 VSP-LLM 基线 51.6% 降至 46.1%，USR 2.0 条件下为 39.9%。关键消融显示，仅第一阶段训练时隐式长度解码 WER 高达 188.0% 与 275.0%，第二阶段后回落至 23.1% 与 20.5%，加入序列置信度加长度分数与迭代惩罚后进一步降至 21.9% 与 19.4%。主要代价是推理开销，LRS3 上隐式解码实时因子 RTF 越低越好为 0.14，候选半径 R 为 3 时升至约 0.87 至 0.91，R 增至 5 时 WER 不再下降而 RTF 升至 1.51 以上。本文为识别任务，仅报告 WER 与 RTF，未涉及语音质量主观评测与神经代理指标。

**适用边界与深读导览：** 结论成立前提为英语句子级唇读基准与固定画布长度假设，LRS3 训练的长度预测器在 LRS3 上约 99% 样本真值落在预测正负 3 以内，在 WildVSR 上约 85% 落在该范围内，剩余长度外推与短句低置信情形仍误差较高。人口统计学与说话人亚组差异、更异构视觉条件以及端侧部署约束未做分组评测，推理多候选并行带来的显存与时延代价在实时场景需另行权衡。欲深究掩码扩散目标与联合重排权重的推导及消融细节，可查阅下文方法概述中公式 1 至公式 3 的变量说明与实验结果中主表和消融表的条件对照。

## 🔗 开源与复现资源

- 代码相关资源：<https://bit.ly/DLLM-VSR> → <https://github.com/JeongHun0716/dllm-vsr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 唇动模糊与从左到右承诺为何容易锁死早期错误

视觉语音识别的输入是一段无声唇动视频，输出是对应的英文转录文本，可为听障人群提供视觉语言通道，也能在不便发声的场景下实现静默交流。难点在于视觉本身高度欠定，英语口语约有 40 个音素，却只坍缩为 10 个至 13 个可区分的视位单元，同一视位内的 /p/、/b/ 与 /m/ 等音素几乎无法仅凭唇形区分。这种一对多的映射使早期位置常常处于高度模糊状态，而后续看似无关的清晰词反而可能成为关键锚点。

#### 编码器与解码器的分工演进

现代系统多采用编码器加解码器范式，视觉编码器提取唇动表征，文本解码器生成记号序列。编码器侧通过视觉前端、基于注意力的时间建模与自监督预训练改善表征，借助大规模无标注视听数据学习唇动规律。解码器侧早期联结时序分类解码高效，但依赖输出条件独立假设，难以刻画记号间的依赖，自回归解码按从左到右顺序逐个预测并引入语言建模，近年又引入大语言模型先验增强语言约束。两条路线都改善了精度，但解码侧的生成顺序仍被固定为从左到右，没有回应视觉证据在位置间极不均匀这一物理现实。

在本文架构中，冻结的视觉编码器负责提供唇动特征，长度适配器以卷积步长 2 将 25 帧每秒降至 12.5 帧每秒，双层投影将特征映射至 3584 维语言空间，扩散大语言模型解码器负责在固定长度画布上迭代去噪。训练时仅更新投影、适配器与低秩适配参数，解码器基座保持冻结，长度预测器独立训练。这种分工使视觉对齐与内容生成解耦，编码器专注时长与唇形线索，解码器专注双向文本约束，为后文的两阶段训练与多假设解码留下接口。

#### 固定顺序的代价与本文思路

当视觉证据不均匀时，固定顺序会迫使模型在没有锚点的情况下先承诺模糊的早期位置。原文以 BACK 与 PACK 的对立为例，若左侧过早写下 BACK，后续即使出现 BAGS 与 TRIP 等清晰语义约束，也无法回头修正，只能将错误延续到最终转录。从左到右解码把 science fiction 误写为 sage vision，正是因为可靠的后文尚未出现，模型已被迫在模糊前缀上做出选择，错误一旦提交就成为后续生成的条件。

DLLM-VSR 的核心主张是改变承诺顺序，而不只是增强语言先验。方法从全掩码画布出发，按置信度先提交高置信位置，再以已提交记号作双向上下文精修模糊位置，使 BAGS 与 TRIP 这类可靠词先落地，再回头消解 PACK 一类的视位歧义。与此同时，扩散模型必须预先固定画布长度，转录长度 \(K\) 决定了内容与非内容位置的划分，长度估计偏大引入虚假内容位，偏小则截断转录，这成为除内容歧义之外的第二个关键不确定性来源。为此原文把内容学习与长度建模分开，并用视频时长构造多长度假设再重排，形成训练与解码两处配合。

解码时所有掩码位置并行预测分布，置信度高于 0.9 的位置予以提交，若无位置达标则提交最确信的一处，已提交记号固定并作为双向上下文参与下一轮精修。长度引导进一步将视频时长转化为长度假设，在预测长度 \(K_{pred}\) 附近取 \(K_{pred} \pm R\) 构造候选，固定对应结尾符与填充符后并行去噪，再以序列置信、长度合理性与迭代代价联合重排选优。内容先行与长度假设共同决定最终转录，而非单一从左到右链条。

### 从唇动视频到文本画布的整体数据流

下面这张总览图是理解全文的关键，建议沿箭头先看左侧整体架构，再看右上置信度提交过程，然后对照左下两阶段训练与右下长度引导候选的画布变化。图中用颜色区分了已提交令牌、掩码令牌与特殊符号，黄色块标示了参与重构损失的位置，虚线箭头表示迭代精修的循环关系。带着 1 秒样本会经过哪些形状变化的问题阅读，能一次看清视觉分支与文本画布在解码器处的汇合方式。

[![原论文 Figure 2：Overview of DLLM-VSR. (a) Overall architecture with a frozen visual encoder, a length adapter, FC…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/80e5a4ed1b1f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/80e5a4ed1b1f/figure-1.png)

*论文图 1：总览架构与解码流程：冻结视觉编码器经适配与投影汇入掩码去噪解码器，两阶段训练与长度引导候选处理长度不确定性（原论文 Figure 2）。*

该图 4 个面板分工明确，左上面板显示唇动视频经视觉编码器、长度适配器与全连接投影变为视觉语音令牌，再与掩码画布一同进入 DLLM 解码器循环精修，最终输出 I PACK MY BAGS FOR THE TRIP 加 EOS（句尾符）。右上面板显示全掩码起步后 BAGS 以 0.95 与 TRIP 以 0.91 先提交，随后 I MY FOR THE 等以 0.93 至 0.96 等置信度逐步显现，最终 PACK 得以消歧。左下面板对比了第一阶段无填充与第二阶段带 PAD（填充符）的掩码范围，右下面板显示长度预测窗口内多个 k 假设并行解码再选优。

以一个 1 秒样本贯穿流程，输入为 25 帧 88 × 88 灰度嘴部区域，按均值 0.421 与标准差 0.165 归一化，经冻结的 USR 2.0 Huge 或 AV-HuBERT Large 编码器提取特征，前者 32 层 1,280 维，后者 24 层 1,024 维。一维卷积长度适配器以核 2 步长 2 将 25 fps 降至 12.5 fps，1 秒约得到 12 至 13 个特征帧，再经两层投影映射到 3,584 维语言空间。文本侧采用长度 T = 32 的固定画布，前 K 位为转录，第 K + 1 位固定 EOS，其余固定 PAD，视觉令牌与画布共同作为解码条件。

推理时模型对全部掩码位置并行预测分布，置信度超过 0.9 的位置被提交并固定，若无位置达标则提交最确信的一位，已提交记号在后续迭代中作为双向上下文。默认块大小为 32，即全画布并行，LRS3 用 T = 32，WildVSR 长句用 T = 96。长度引导下多个长度假设被批量并行去噪，每个候选记录提交时的记号置信度与所需迭代数，供联合分数重排，这是精度提升与耗时增加的直接来源。

### 置信度优先提交如何实现先易后难的双向精修

扩散语言模型把转录放在长度为 T 的固定画布上建模，T 按训练最长转录加 EOS 来选取，足以容纳可变长度输出。解码从全掩码画布开始，每一步都基于视觉语音令牌 v 与当前已揭盲记号，对所有掩码位置并行预测分布。与自回归一次只看左侧已生成记号不同，这里的每个预测都能同时看到左右两侧已提交的可靠记号，因此后出现的清晰词可以约束先前模糊位置的解释。视觉语音令牌来自冻结视觉编码器，经长度适配与投影映射到语言嵌入空间，主解码器只微调轻量适配参数，视觉表征本身保持不变。

#### 置信度优先的提交过程

提交规则采用置信度阈值机制，超过 0.9 的位置直接承诺，若全都不达标则承诺最确信的一位，避免迭代停滞。一旦承诺，该位置的预测记号被固定，不再反复修改，并作为文本上下文参与剩余掩码位的下一轮预测。教学例子如先以 0.95 提交 BAGS，再以 0.91 提交 TRIP，随后 I MY FOR THE 等高分位置逐步显现，最后利用 bags 与 trip 的语义约束把首词确定为 PACK，而不是视觉相近的 BACK。这种先易后难的顺序使可靠上下文先落地，再回头处理视位歧义。

#### 块大小与掩码训练的含义

块大小控制了一次能灵活排序的范围，块内按置信度提交，当前块全部提交后才进入下一块。块为 1 时退化为严格从左到右，块为 32 时覆盖整个 LRS3 画布，实现全并行灵活排序。更大的块允许更广范围内的先易后难选择，但每步并行计算量也更大。原文通过从小到大的扫描说明，灵活度与双向注意各自独立贡献，即使块为 1 时双向注意仍优于单向自回归。

训练目标是对掩码位置的重构负对数似然，只在被遮蔽位上计算损失与梯度。每次采样掩码比 \(t\)，\(t\) 服从 0 至 1 均匀分布，再按该比例随机遮蔽目标序列。当 \(t\) 接近 0 时监督稀疏，任务接近恒等映射，当 \(t\) 接近 1 时几乎全盲，模型只能依靠视觉证据与语言先验重构。这种随机覆盖迫使模型学会在不同缺失率下补全内容，第一阶段聚焦转录与 EOS，第二阶段再扩展到 PAD，从而把内容对齐与长度补齐解耦。长度适配将 25 帧每秒特征降采样至 12.5 帧每秒，再经两层投影映射到 3584 维隐空间，保证视觉序列与语言解码器维度一致。

### 两阶段去噪训练与长度引导重排的分工

若直接在全画布上训练，短转录会在画布尾部留下大量 PAD 位置，监督中填充预测占据多数，内容预测的梯度被稀释。近期观察指出过量填充损失会降低样本效率并引起生成不稳，对唇读这种长度变化大的任务尤其不利。虽然 EOS 紧贴转录出现，第一阶段仍能学到终止概念，但若从未见过长 PAD 后缀，模型在隐式解码时就无法正确划分内容与非内容区域。

#### 两阶段去噪训练的分工

为此训练分为两个阶段，第一阶段目标序列仅为转录加 EOS，掩码集只覆盖转录记号与紧随其后的 EOS，损失集中于视觉到文本的内容对齐与终止建模。第二阶段把每条序列扩展到画布长度 T，在 EOS 之后补 PAD，掩码集扩展到转录、EOS 与 PAD 全画布，模型在保留内容能力的同时学会用 PAD 补齐后缀。两阶段共用同一去噪目标，只是目标画布与参与损失的位置集合不同，阶段二是从阶段一继续微调，而非从头训练。阶段一建立内容能力，阶段二只用少量步数补齐长度建模，避免 PAD 监督冲淡已学到的内容分布。

#### 长度预测与多假设解码

长度预测器独立于主解码器训练，附在冻结视觉编码器之上。由于视觉特征以固定帧率产生，特征序列长度直接反映视频时长，为转录长度提供了任务特有的强线索。预测器为轻量 2 层 Transformer，隐藏 384 维，6 个注意力头，前馈 1536 维，约有 4000000 个可训练参数，以可学习查询记号汇聚特征序列，再分类预测 \(P(K | v)\)，用交叉熵对真实转录长度训练，与主模型梯度互不干扰。预测器输出的分布同时给出最可能长度 \(K_{pred}\) 与邻近长度的可信度，为后续候选池提供依据。

解码时不只依赖单点预测，而是以 \(K_{pred}\) 为中心构造 \(K_{pred} \pm R\) 的假设池，对每个 k 将前 k 位初始化为掩码，第 k + 1 位固定 EOS，其余固定 PAD，去噪只作用于前 k 位，所有候选批量并行。每个候选得到记号置信度 \(c_{i}\)、长度概率 \(p_{k}\) 与所需迭代数 \(n_{k}\)，联合分数为三项之和，分别对应序列置信求和、长度似然加权与迭代惩罚，权重 \(\lambda\) 与 \(\beta\) 在验证集上以 0.1 步长网格搜索确定，最终取最高分候选的转录输出。固定 EOS 与 PAD 的做法把长度假设显式化，避免模型在去噪中同时猜内容与边界，批量并行则把多假设的额外开销控制在一次前向可容纳的范围内。

### LRS3 与 LRS2 上的词错误率与解码代价

评测围绕 3 个英语句子级基准展开，LRS3 训练为 433 小时 164,916 条，998 条作验证，1,321 条作测试，LRS2 训练为 223 小时 148,287 条，验证 1,082 条，测试 1,243 条，WildVSR 2,854 条仅作跨域评测。指标为 WER（词错误率），越低越好，效率为 RTF（实时率），定义为解码耗时除以视频时长，在 50 段测试视频上以批量 1 单卡测得，另有 5 段热身不计入。编码器冻结且标注数据量一致，使解码器替换的效果可比，因果流式与离线条件在对比中保持一致。

为核查精度与效率的实际权衡，先看 LRS2 上的完整对比，该表同时给出自回归基线与所提 3 种解码策略的词错误率与实时率，便于在同一编码器下判断增益来自更强语言模型还是更灵活的提交顺序，也能直接读出多候选带来的耗时变化。

| Model / Decoding | WER (%)↓ | RTF↓ |
| --- | --- | --- |
| Autoregressive baselines |  |  |
| Transformer decoder (greedy) | 24.7 | 0.09 |
| Qwen2.5-7B AR (greedy) | 21.9 | 0.27 |
| Qwen2.5-7B AR (beam=5) | 20.5 | 0.34 |
| Proposed method |  |  |
| Oracle-length decoding (upper bound) | 14.7 | 0.12 |
| Implicit-length decoding (no length guidance) | 17.7 | 0.14 |
| Length-guided candidate decoding | 16.8 | 0.86 |

该表显示 Transformer 解码器为 24.7% 与 0.09，Qwen2.5-7B 自回归贪心为 21.9% 与 0.27，束搜索为 20.5% 与 0.34，所提方法 oracle 为 14.7% 与 0.12，隐式为 17.7% 与 0.14，长度引导为 16.8% 与 0.86。精度上长度引导超越束搜索约 3.7 个百分点，但实时率从 0.34 升至 0.86，约为隐式解码的 6 倍，这是多候选并行的明确代价。LRS3 上 AV-HuBERT 从 24.9% 降至 21.9%，USR 2.0 自复现从 25.8% 降至 19.4%，接近 3,448 小时标注的 19.1%，而本方法仅用 433 小时标注。

再看搜索半径 R 的精度与耗时变化，该表在 LRS3 上固定候选池后只改变重排时的选择半径，候选数从 1 增至 11，实时率同步记录，能直接读出默认 R = 3 是否为拐点，也能判断继续扩大窗口是否还有收益。

| R | # Cand. | WER (%)↓ AV-HuBERT | WER (%)↓ USR 2.0 | RTF↓ AV-HuBERT | USR 2.0 |
| --- | --- | --- | --- | --- | --- |
| Implicit-length decoding (no length guidance) |  |  |  |  |  |
| – | 1 | 23.1 | 20.5 | 0.14 | 0.14 |
| Length-guided candidate decoding |  |  |  |  |  |
| 1 | 3 | 22.6 | 20.3 | 0.31 | 0.29 |
| 2 | 5 | 22.1 | 19.7 | 0.60 | 0.55 |
| 3 | 7 | 21.9 | 19.4 | 0.91 | 0.87 |
| 5 | 11 | 21.9 | 19.5 | 1.59 | 1.51 |

该表显示 R 从 1 增至 3 时，AV-HuBERT 从 22.6% 降至 21.9%，USR 2.0 从 20.3% 降至 19.4%，实时率分别从 0.31 与 0.29 升至 0.91 与 0.87。R 增至 5 时分别为 21.9% 与 19.5%，实时率升至 1.59 与 1.51，不再带来增益。相比隐式解码的 23.1% 与 20.5%，默认 R = 3 用 7 个候选换取约 1.2 与 1.1 个百分点的改进，同时将实时率控制在 1.0 以内，因此被选为默认设置。

### 块大小与长度建模消融揭示了哪些增益来源

#### 两阶段与重排项的贡献

为分离内容学习与长度建模的各自作用，下表对比了仅第一阶段训练与完整两阶段训练在 oracle 与隐式解码下的表现，并逐步加入序列置信、长度似然与迭代惩罚三项重排分数，便于定位隐式解码崩溃的根因。

| Configuration | WER (%)↓ AV-HuBERT | WER (%)↓ USR 2.0 |
| --- | --- | --- |
| Stage-1-only training |  |  |
| Oracle-length decoding | 21.9 | 17.8 |
| Implicit-length decoding | 188.0 | 275.0 |
| After Stage 2 training |  |  |
| Oracle-length decoding (upper bound) | 20.2 | 17.7 |
| Implicit-length decoding (no length guidance) | 23.1 | 20.5 |
| Length-guided candidate decoding: reranking terms |  |  |
| Sequence confidence (P log ci) + length prediction (λ log pk) | 22.6 | 20.2 |
| + Iteration penalty (−βnk) | 21.9 | 19.4 |

该表显示仅第一阶段时 oracle 可达 21.9% 与 17.8%，隐式却崩溃至 188.0% 与 275.0%，说明无 PAD 建模时无法推断长度，大量插入错误推高词错误率至 100% 以上。第二阶段后隐式恢复至 23.1% 与 20.5%，oracle 为 20.2% 与 17.7%，两者差距即长度不确定性代价。加入前两项重排降至 22.6% 与 20.2%，再加迭代惩罚降至 21.9% 与 19.4%，三项均有正向贡献，其中迭代惩罚的额外下降表明难解长度假设往往需要更多轮精修。

#### 提交顺序与跨域表现

为验证灵活顺序本身的价值，下表固定隐式解码，比较自回归基线、双向注意力的从左到右提交与不同块大小的置信度提交，块 32 即全并行，能读出注意力方向与排序灵活度各自的增益，避免把全部改进归于更大的语言模型。

| Method | Decoding | Bi-dir. Attn. | Block Size | WER (%)↓ AV-HuBERT | USR 2.0 |
| --- | --- | --- | --- | --- | --- |
| Cappellazzo et al. (2026) | AR | ✗ | 1 | 24.9 | – |
| Implicit-length decoding without length guidance |  |  |  |  |  |
|  | AR | ✓ | 1 | 24.3 | 22.2 |
|  |  | ✓ | 2 | 23.8 | 21.6 |
|  |  | ✓ | 4 | 23.5 | 21.1 |
| Ours | Block |  |  |  |  |
|  |  | ✓ | 8 | 23.3 | 20.7 |
|  |  | ✓ | 16 | 23.2 | 20.6 |
|  | Parallel | ✓ | 32 | 23.1 | 20.5 |

该表显示同为从左到右，双向注意力将 AV-HuBERT 从 24.9% 降至 24.3%，块从 2 增至 32 时从 23.8% 降至 23.1%，USR 2.0 从 21.6% 降至 20.5%，全并行最优。增益既来自双向上下文，也来自更大范围内的先易后难选择，且在两种编码器上趋势一致，表明框架效果不依赖特定视觉表征。

跨域上 LRS3 训练模型直接以 T = 96 测 WildVSR，AV-HuBERT 对应关系为 LRS3 的 28.6% 与 WildVSR 的 51.7%，VSP-LLM 为 25.4% 与 51.6%，所提 AV-HuBERT 变体为 21.9% 与 46.1%，USR 2.0 变体进一步至 19.4% 与 39.9%。长度预测在 LRS3 上正负 3 容差内约 99.39% 与 99.32%，在 WildVSR 上约 84.58% 与 84.90%，正负 5 容差内约 95.09% 与 95.97%，默认 R = 3 恰能覆盖约 85% 样本的真实长度，这是跨域仍有效的重要前提。重排权重跨数据集直接复用仍有效，WildVSR 持留调参仅得 40.0% 左右，与复用权重相当。

### 剩余长度差距与复现部署的前提条件

#### 长度不确定性仍是主要差距

即使加入长度引导，真值长度解码与实际解码之间仍有可见差距。在 LRS3 上采用 USR 2.0 编码器时，两者 WER (词错误率) 分别为 17.7% 与 19.4%，在 LRS2 上分别为 14.7% 与 16.8%，说明长度建模仍有改进空间。第二阶段训练已使隐式长度解码从 275.0% 回落至 20.5%，而长度引导重排进一步收窄差距，但未能完全消除对转录长度 \(K\) 的不确定性，结尾符与填充符位置的误判仍会传导为内容错误。

搜索半径 \(R\) 的权衡同样清晰。在 LRS3 上采用 USR 2.0 编码器时，将 \(R\) 从 1 扩大至 3，WER 从 20.3% 降至 19.4%，RTF (实时因子) 从 0.29 升至 0.87；继续扩大至 5，WER 停留在 19.5% 左右，RTF 则升至 1.51。AV-HuBERT 编码器呈现相同趋势，\(R = 3\) 时为 21.9% 与 0.91，\(R = 5\) 时仍为 21.9% 与 1.59。这表明单纯增加假设数量已触及收益上限，\(R = 3\) 对应 7 个候选的批量并行是精度与开销的折中点。

#### 开销权衡与适用边界

评估边界目前限于英语 3 套基准，涵盖 TED 与 BBC 及野外采集，但未做人口统计与说话人分组评估，对视觉条件更异质人群的稳健性仍是开放问题。低置信话语占比不高，在 LRS3 上超过 80% 记号置信度低于 0.5 的话语仅占 0.5%，但短话语中更常见，4 词及以下话语中占比为 16.1%，长话语中为 7.4%。失败例多为流畅且视觉相近的形态变化，如 harvest 与 harvested、remember 与 remembered，成功例 science fiction 则依赖后文锚点，说明语言先验在模糊时仍可能选择合理但与真值不同的答案。

低置信下的行为差异值得注意。全文以提交时刻置信度的话语均值衡量把握程度，该均值与 WER 呈负相关，在 LRS3 上相关系数为 -0.73，在 WildVSR 上为 -0.81。长度预测器在 LRS3 上真值落在预测长度正负 3 以内占比超过 99%，在 WildVSR 上仍有约 85%，这解释了为何沿用 LRS3 训练的长度预测器仍能在野外数据上支撑 \(R = 3\) 的候选覆盖。固定长度画布限制了过长重复输出，基线 38% 的输出超过 100%，而本文方法仅 3% 至 9%，在低置信段更显稳健。

#### 复现成本与使用约束

复现层面作者代码当前可用，已公开，但原文只报告单次训练结果，未报告方差与置信区间。完整 USR 2.0 流程在 8 张 RTX 3090 上约 31 小时，约 245 个 GPU 小时，第一阶段 42,000 步，第二阶段 4,000 步，长度预测器 18,000 步。推理默认 \(R = 3\) 在单卡峰值显存约 20.2 GB，可训练参数在 USR 2.0 下为 61.1M，含低秩适配 40.4M，投影 17.4M，适配器 3.3M。上述步数与显存均对应原文附录的 8 卡并行与半精度配置，单次运行结论外推时需留有余量。

工程选型上若追求低延迟，可选隐式长度解码，在 LRS3 上 USR 2.0 的 RTF 约 0.14，但需接受 20.5% 左右的 WER；若追求精度可选默认长度引导，以约 0.87 的 RTF 换取约 1.1 个百分点的改进。伦理部分明确提示无声视频推断语音涉及隐私，需经同意与人工核查，不建议未经分组验证就用于高风险场景。长度建模与推理开销的矛盾仍是未来工作的重点，需在不批量解码 7 个候选的前提下更准地估计长度，或降低每个候选的迭代开销。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 25 fps 输入，嘴部区域 88 × 88 灰度，均值 0.421 方差 0.165 归一化，长度适配器步长 2 降至 12.5 fps，画布 T = 32，WildVSR 长句用 T = 96，提交阈值 0.9，块大小 32，候选池 Kpred ± 5，默认选择半径 R = 3，LRS3 上 RTF 约 0.87
- **训练与评测数据**：LRS3 训练 433 小时 164,916 条，998 条作验证，1,321 条作测试，LRS2 训练 223 小时 148,287 条，验证 1,082 条，测试 1,243 条，WildVSR 2,854 条仅作跨域评测，均为英语句子级基准
- **算力与训练耗时**：训练用 8 张 RTX 3090，DeepSpeed ZeRO-2 与 bf16 混合精度，第一阶段 42,000 步约 24.2 小时，第二阶段 4,000 步约 2.4 小时，长度预测器 18,000 步约 4.2 小时，推理用单张 RTX 3090，训练峰值约 22.6 GB，推理约 20.2 GB
- **核心超参数与配置**：AdamW，权重衰减 0.01，梯度裁剪 1.0，第一阶段学习率 1e-4，第二阶段 5e-5，余弦调度，LoRA 秩 16 系数 32 丢弃 0.05，投影至 3,584 维，长度预测器 2 层 384 维 6 头，重排权重 LRS3 取 0.9 与 0.6 等
- **推理速度与部署开销**：LRS2 上隐式解码 RTF 为 0.14，长度引导为 0.86，LRS3 默认 R = 3 时 RTF 为 0.87 至 0.91，R = 5 时为 1.51 至 1.59，默认 7 个候选批量并行，USR 2.0 下可训练参数为 61,100,000
- **开源产物与协议状态**：作者代码地址当前可用，已公开，视觉编码器与解码器沿用公开预训练模型，原文未说明训练后权重直接下载与一键运行方式，需按说明自行训练与配置
- **附录与补充材料要点**：附录给出重排权重跨数据集稳健性，低置信子集与重复幻觉分析，验证集网格搜索表，数据划分与预处理细节，分词模板与计算开销表，以及英文基准局限与隐私伦理说明，原文未提供试听页

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.8/10** | 创新 8.0/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 8.7/10 | 工程/实践 6.4/10
- 排名：前25% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1826`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1826/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1826.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1826`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：首次将掩码扩散大语言模型解码器用于唇读，以置信度灵活顺序提交实现双向精修并给出完整损失与重排公式。

- 核心优势：同编码器同数据下双编码器均超越强自回归基线，433小时达19.4%接近3448小时系统的19.1%并在LRS2与WildVSR复现域外增益。

- 主要短板：除WildVSR持出调参给出40.0%加减0.1%外全部主WER均为单次训练单次报告，无方差与显著性检验依据。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
