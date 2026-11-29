---
title: "Phonetic-based Ranking for Improved Pseudo-Labeling in Low-Resource ASR"
date: 2026-11-28
draft: false
description: "针对低资源语言伪标签错误率高难以直接训练的问题，论文用独立语音到国际音标与词转写音素化的编辑距离排序筛选弱标签，在马耳他语跨域测试上以约 64 小时新增数据将词错误率从 45.2% 降至 33.0%，代价是最优阈值随语言变化且放宽阈值会引入噪声导致性能回升。"
tags: ["弱监督学习", "多语言", "语音", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音排序筛选弱标签提升低资源语音识别"
paper_digest_original_title: "Phonetic-based Ranking for Improved Pseudo-Labeling in Low-Resource ASR"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.795"
paper_digest_workbench_source_sha256: "4f59c8ae2a1c2ca47a06b9ba6146bf81b2553858540cff79b7bceace873947f2"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.795/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.795.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对低资源语言伪标签错误率高难以直接训练的问题，论文用独立语音到国际音标与词转写音素化的编辑距离排序筛选弱标签，在马耳他语跨域测试上以约 64 小时新增数据将词错误率从 45.2% 降至 33.0%，代价是最优阈值随语言变化且放宽阈值会引入噪声导致性能回升。"
paper_digest_reader_sections: [{"heading":"低资源伪标签为何在高错误率下难以直接用于微调","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支语音转写与语音到国际音标比较的筛选流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"国际音标编辑距离作为转写质量估计的依据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两轮微调与弱监督数据增强的执行步骤","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三语基准上的错误率下降与数量质量权衡证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"欧洲议会语音的局限与复现选型的实际边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Marco Matassoni"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Roberto Gretter"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Falavigna Daniele"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mohamed Nabih Ali Mohamed Nawar"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Alessio Brutti"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Matteo Negri"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mauro Cettolo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Marco Gaido"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Sara Papi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Luisa Bentivogli"}]
paper_digest_abstract_sha256: "a00423fb68e3b923bde3478f7f4aad6c17d552f0c758ac6ece7c6c1044b1f4c0"
paper_digest_sidecars: {"citation.bib":{"sha256":"c8019c28df62ab964b31bcb2d5a5d6b952c8f3076dd5ea58c03db1c8e13e86df","url":"/audio-research-portal/client/papers/2026-11-28/conference-aa474674d32f8f25484879e6/citation.bib"},"citation.json":{"sha256":"6562ec57d829ac8341ec37ed39ee042f129d2326b8291dd2d83a25152afaaabe","url":"/audio-research-portal/client/papers/2026-11-28/conference-aa474674d32f8f25484879e6/citation.json"},"citation.ris":{"sha256":"dc28a4c236eb26bbec7778357d64bfe696d43426b5217ea833b3a334291c80ff","url":"/audio-research-portal/client/papers/2026-11-28/conference-aa474674d32f8f25484879e6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1a44256d3e346fa49304b889fa7e8d43bcdec7d1a533b968096430814c841a92","url":"/audio-research-portal/client/papers/2026-11-28/conference-aa474674d32f8f25484879e6/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.795"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.795"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.795"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.795/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.795.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "04460f936bb255b46ab5007f9b996cf2ff0228ab2b794df687c2f43a4c8a921e"
paper_digest_api_reader_plan_sha256: "3da0a2dbb3116e89476bbb2c0ebbe5877688e4c6f2a0dd5058ce1fc3bc254f97"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "610da0ae03b546d870c37da19b52c9d111923ffae9bc1158c49b98de68aa4e90"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "57cc17bde3ace1f19598f715afb98687b3928c636ece4e18ed8bdb6339c6be6d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eabfc7277894660c015e08ac3da114d6d2d756d1abd041c47de1a0069abdc28d"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "41e6620006d1c4e53863a427d2f46101ad51642b2b068e6eebbbe6868b88e798"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.weak-supervised","label":"弱监督学习"},{"facet":"setting","id":"setting.multilingual","label":"多语言"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "弱监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音排序筛选弱标签提升低资源语音识别

> 英文题目：*Phonetic-based Ranking for Improved Pseudo-Labeling in Low-Resource ASR*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.795`
> DOI：`10.18653/v1/2026.lrec-1.795`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.795/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.795.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[弱监督学习](/audio-research-portal/papers/?concept=method.weak-supervised)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Marco Matassoni：机构信息未能从会议 PDF 纯文本可靠映射
- Roberto Gretter：机构信息未能从会议 PDF 纯文本可靠映射
- Falavigna Daniele：机构信息未能从会议 PDF 纯文本可靠映射
- Mohamed Nabih Ali Mohamed Nawar：机构信息未能从会议 PDF 纯文本可靠映射
- Alessio Brutti：机构信息未能从会议 PDF 纯文本可靠映射
- Matteo Negri：机构信息未能从会议 PDF 纯文本可靠映射
- Mauro Cettolo：机构信息未能从会议 PDF 纯文本可靠映射
- Marco Gaido：机构信息未能从会议 PDF 纯文本可靠映射
- Sara Papi：机构信息未能从会议 PDF 纯文本可靠映射
- Luisa Bentivogli：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 低资源语言语音识别以连续语音波形为输入，以正字法文本为输出，当标注语音仅有 1 h 至 10 h 而无标注语音达数千小时时，多语言大模型直接应用词错率居高不下。常用弱监督策略是用预训练语音识别模型自动转写无标注音频生成伪标签再扩充训练，但在马耳他语等语言上基线词错率（WER，越低越好 ↓）超过 80%，噪声伪标签会使训练失效。已有按置信度或双系统输出一致性过滤的方法多假设伪标签词错率在 20% 至 25% 左右，且需获取系统内部信息或对海量音频运行两个以上大型语音识别引擎，计算开销大，在初始模型很差时比对也失去意义。

**核心思路与方法架构：** 与最接近的双语音识别引擎互相比对基线相比，本文实质增量是仅保留一路词级语音识别输出，另引入一路与语言无关的语音到国际音标序列，并在音标空间比较两者以估计质量，语音识别可视为黑盒且仅需轻量音标识别器。单条音频序列 s 先经微调后的 whisper-large-v3 解码得到伪标签转写，再经 wav2vec2-lv-60-espeak-cv-ft 直接得到音标假设，同时用开源音素化器将伪标签转写映射为音标序列。两路音标序列经编辑距离归一化为音位错误率作为该句质量分，按阈值或取前 K 名选出低分句，与原有 Common Voice 和 FLEURS 标注集联合二次微调基础模型。全过程为离线批量转写与全量微调，音标模型参数冻结仅用于打分，该设计利用音标表示更贴近声学层面且可利用跨语言表示的性质，在初始转写很差时仍能反映相对优劣。

**关键实验与核心代价：** 在 Common Voice 测试集、FLEURS 测试集和域外 MASRI 测试集或 VoxPopuli 已转写子集上，以词错率（WER，越低越好 ↓）为指标比较联合微调基线与加入筛选后弱监督数据的二次微调模型。马耳他语上 Common Voice 与 FLEURS 联合微调基线在三组测试集上分别为 14.7%、16.6% 和 45.2%，加入按音位错误率 35% 阈值筛选的 64 h VoxPopuli 数据后变为 13.6%、15.1% 和 33.0%，均低于基线。同一语言取 100 h 时按音位错误率筛选相比随机选取在三组测试集上为 13.3% 对 15.5%、14.5% 对 15.6% 和 33.5% 对 51.6%，筛选结果低于随机。立陶宛语基线 15.3%、22.6% 和 35.2% 在加入 43 h 筛选数据后变为 15.5%、19.5% 和 33.1%，斯洛文尼亚语基线 15.9%、23.8% 和 34.6% 在加入 87 h 筛选数据后变为 13.4%、20.4% 和 27.7%，放宽阈值至 50% 时马耳他语 MASRI 回升至 43.5% 出现退化。音标估计质量与真实字符错误率的皮尔逊相关系数在三语上为 0.97、0.90 和 0.86，作者称音标模型计算更轻量，原文未披露实测延迟或吞吐。

**适用边界与深读导览：** 结论成立前提是欧洲议会正式朗读语音主导的无标注数据与朗读类评测域相对接近，且取得较低词错率的阈值随语言和生成伪标签的模型而变化，未覆盖自发对话、多口音或低信噪部署场景。本文不涉及语音合成类听感评价，识别效果以词错率和字符错误率（CER，越低越好 ↓）为客观依据。欲深究双通道音标比对公式与阈值权衡细节可查阅下方长文对应章节对照流程图与数据量分布表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 低资源伪标签为何在高错误率下难以直接用于微调

低资源语音识别的核心矛盾是标注语音极少而无标注语音很多。论文指出，在常见语言上流行的词识别模型词错误率可以低于 20%，此时自动转写平均质量尚可，直接用于弱监督训练仍有收益。但在立陶宛语 lt、马耳他语 mt 与斯洛文尼亚语 sl 等资源稀缺的欧洲语言上，原始多语言模型的词错误率可能超过 50%，马耳他语甚至超过 80%，此时整批伪标签中混入大量错误，若不加筛选就用于微调，模型会被错误转写带偏。

#### 高错误率下伪标签的失效模式

已有路线主要包括迁移学习、数据增强与伪标签自训练。迁移学习利用大规模语料的跨语言相似性，数据增强通过人工扩充提升泛化，而伪标签方法用预训练识别模型转写无标注音频再送回训练。迭代伪标签与针对含噪标签的训练策略在标签质量尚可时有效，过滤式弱监督则试图只保留较准的句子。常见过滤依赖双系统互相比对、置信度分数、词比率与困惑度等启发规则，它们通常要求初始词错误率在 20% 至 25% 左右，一旦初始模型很差，双系统比较既耗时又不可靠，置信度也失去指示意义。

#### 三语数据量的悬殊与任务定义

要理解数量与质量的悬殊，需要先看三语在 3 套公开语料上的时长分布。下表完整呈现了有标注的朗读与新闻类语音与无标注的议会语音之间的量级差异，这直接决定了后续为何只能用极小比例的弱标签参与训练。表中时长以时分格式记录，无标注部分达到数千小时，而有标注训练部分仅有数小时。这种分布是判断筛选必要性的直接依据。

| lt mt sl | Train 10:11 02:23 01:20 | CommonVoice (CV) Dev 06:33 02:05 01:22 | Test 07:08 02:19 01:25 |
| --- | --- | --- | --- |
| FLEURS (FL) |  |  |  |
|  | Train | Dev | Test |
| lt | 09:45 | 01:10 | 02:58 |
| mt | 09:54 | 01:29 | 03:32 |
| sl | 07:45 | 00:53 | 02:16 |
| VoxPopuli (VP) |  |  |  |
|  | Transcribed | Unlabelled |  |
| lt | 01:28 | 14404:00 |  |
| mt | - | 9083:00 |  |
| sl | 09:39 | 11331:00 |  |

下表呈现的数字表明，有标注材料非常有限。Common Voice 19 (CV) 训练时长立陶宛语为 10:11，马耳他语为 02:23，斯洛文尼亚语仅为 01:20。FLEURS (FL) 训练时长三语分别为 09:45、09:54 与 07:45。相比之下，无标注 VoxPopuli (VP) 分别高达 14404:00、9083:00 与 11331:00，转写部分仅有 01:28、缺失与 09:39。马耳他语还补充了约 1 小时的 MASRI 测试集，用于检验跨领域泛化。这种悬殊解释了伪标签的必要性，也预示了筛选必须严格。

由此，论文将问题定义为如何在不依赖识别模型内部置信度、不做额外训练的前提下，对每条自动转写估计质量并排序。输入为无标注音频序列 s，输出为词转写伪标签及其质量分，目标是从海量候选中选出少量高质量子集用于二次微调。关键难点在于初始转写很差时，基于字形的比较会放大语言与领域失配，而基于语音的国际音标表示更贴近声学层面，有望跨语言复用。这一判断引出后文的双分支语音比较设计。

### 双分支语音转写与语音到国际音标比较的筛选流程

与最近的双识别模型互相比对路线相比，本文的实质改动是用一条轻量语音到国际音标分支替代第二台词识别模型。保留的是作为黑盒的词识别模型 whisper-large-v3，用于产生词级伪标签，不读取其置信度。替换的是质量估计器，不再解码两次词序列，而是用多语言音素识别得到声学层面的国际音标序列，再用开源音素化器将词转写映射为国际音标序列，两者在音素空间直接比较。这种设计语言无关且计算量小，特别适合初始词错误率很高的低资源情形。

下图展示了每条音频如何同时走上下两条通路并在中间汇合排序。建议沿左侧音频波形向右追踪，先区分上方声学分支与下方词分支，再看中间菱形编辑距离如何输出语音错误率并驱动右侧筛选入库。图中颜色区分了 4 个功能块与两类国际音标符号流向，理解汇合点是关键，因为排序分数完全来自音素序列的一致性而非词字面相同。

[![原论文 Figure 1：Pipeline for training data selection.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-1.png)

*论文图 1：双分支筛选流程上方声学分支与下方词分支在编辑距离处汇合输出语音错误率排序（原论文 Figure 1）。*

图中显示，左侧音频序列 s 向上进入绿色框的 wav2vec2-lv-60-espeak-cv-ft 得到直接音素序列，向下进入红色框的 whisper-large-v3 得到词转写。词转写再经青色框的多语言音素化器转为音素符号。两路国际音标序列在橙色菱形编辑距离处计算语音错误率，右侧黄色选择框据此排序并将高质量子集存入蓝色训练数据库。该结构避免了对大模型二次解码，单条音频只需一次词解码加一次轻量音素解码。

教学例子，假设有一段 1 秒的立陶宛语议会发言作为贯穿样本，原文未披露采样率、帧长与张量维度，因此不虚构采样点数与特征维度。逻辑上，第一步音频进入词识别得到词串，第二步词串经音素化得到音素串，第三步同一音频进入音素识别得到独立音素串，第四步编辑距离计算两串差异并归一为语音错误率，第五步按该分值全局排序并按阈值或前 K 条截断。全文后续的阈值扫描都是对第五步截断位置的移动。

原文未披露采样率、帧移、前瞻窗口、分块流式缓存与实时率等部署细节，也未给出张量形状与解码步数。贪心搜索被明确为词识别的解码策略，但未说明流式或离线划分。筛选本身是离线全局排序，可按语音错误率阈值或固定时长截取，这种可控计算量的设计使研究者能在有限资源下决定转写与筛选的数据量，而无需准备额外训练数据或读取模型内部状态。

### 国际音标编辑距离作为转写质量估计的依据

质量估计的计算目标是为每条弱转写赋予一个与真实错误率同向变化的分数。记音频为 s，词识别为 W，音素识别为 E，音素化器为 P，则有词转写 \(l_W\)、音素化结果 \(p_W\) 与直接声学音素 \(p_E\)。编辑距离 \(D\) 度量两串国际音标符号的插入、删除与替换代价，归一后得到语音错误率。该分数越低表示词转写经音素化后与独立声学听到的音素越一致，间接反映词转写更可信。

直觉在于多语言音素模型在声学层面工作，对具体语言与领域的依赖较弱，能跨语言复用。当词转写正确时，音素化结果与声学音素高度重合，编辑距离接近零，排序靠前并被选中参与训练，下游微调获得相对干净的监督。当词转写完全错误时，两串音素几乎无关，距离接近高位，排序靠后被丢弃，避免污染训练。若音素识别本身在某语言上系统性偏差，则分数整体偏移，此时阈值需要按语言重调，这解释了后文三语最优阈值并不相同。

在有标注测试上的预分析支持了上述直觉。立陶宛语、马耳他语与斯洛文尼亚语有标注集上，估计的语音错误率与真实字符错误率之间的皮尔逊相关系数 (Pearson Correlation Coefficient， PCC) 分别为 0.97、0.90 与 0.86。作为对照，用 whisper-large-v3 与 mms-1b-fl102 双识别模型转写差异估计的相关系数分别为 0.98、0.86 与 0.89，平均略低于语音方法且解码大模型耗时极高。语音分支更快速且计算高效，因此正文选定语音比较作为过滤机制，并提供阈值与排序两种使用方式。

不同语音阈值选出的数据量差异很大，体现了数量与质量的权衡。语音阈值取 25% 时，立陶宛语选出 43 小时，马耳他语仅选出 7 分钟，斯洛文尼亚语选出 87 小时。阈值放宽到 30% 时，三语分别增至 640 小时、200 分钟与 1191 小时，到 35% 时分别达到 3168 小时、64 小时与 3906 小时。马耳他语子集明显偏小，原因是微调后模型在议会语音上仍较差，导致同样阈值下通过的句子更少，这也说明阈值不能跨语言直接复用。

### 两轮微调与弱监督数据增强的执行步骤

第一轮先用有标注的 Common Voice 19 与 FLEURS 训练集微调原始 whisper-large-v3，解码采用贪心搜索。原文比较了仅用 Common Voice 微调、加 LoRA 自适应与两套联合微调。立陶宛语原始词错误率在两测试上为 31.1% 与 25.3%，联合微调后为 15.5% 与 22.6%。马耳他语原始高达 82.9% 与 74.3%，联合微调后为 14.7% 与 16.6%。斯洛文尼亚语原始为 18.8% 与 20.6%，联合微调后为 15.9% 与 23.8%，在第二测试上甚至略差于原始，LoRA 在部分测试上也出现退化，因此后文统一采用全量微调并以两套联合微调为起点。

下图下半部分概括了两轮微调的执行路径，上半部分则以表格形式给出三语数据量背景。阅读时先看上半三块时长分布，确认有标注极少而无标注极大，再沿下半箭头从左侧绿色原始模型经中间蓝色模型到右侧橙色最终模型，注意转写与筛选发生在中间模型之后。

[![原论文 Figure 2：Whisper is fine-tuned on CV and FL training sets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-2.png)

*论文图 2：数据时长分布与两轮微调执行路径先在有标注上微调再用筛选弱标签二次微调（原论文 Figure 2）。*

图中显示，上半为三块时长表，依次列出 Common Voice 19、FLEURS 与 VoxPopuli 的训练、验证与测试时长，无标注议会语音均在 9083:00 至 14404:00 量级。下半左侧绿色网络为 whisper-large-v3，经有标注训练数据微调得到中间蓝色网络。中间网络对无标注议会语音执行转写与筛选，得到弱转写议会语音库，再与原有标注合并微调得到右侧橙色最终模型。箭头上的转写筛选与微调字样标明了离线两阶段顺序。

实现上采用 transformers 程序库在 NVIDIA H100 GPU 上实验，学习率设为 0.00005，批大小设为 32，优化器为带权重衰减的 Adam，最优检查点按 FLEURS 验证集的字符错误率挑选。原文未披露训练步数、总耗时、显存占用与实时率，也未说明采样率与特征维度。冻结边界清晰，音素识别与音素化器全程冻结，仅词识别模型参与两轮微调，这种设置使筛选不引入额外可训练参数。

### 三语基准上的错误率下降与数量质量权衡证据

评测统一采用词错误率，阈值选择依据字符错误率，测试覆盖 Common Voice 19 测试集、FLEURS 测试集与议会转写测试集及马耳他语 MASRI 测试集。公平性前提是所有对比共享同一原始模型与同一第一轮微调起点，随机选择与语音排序选择在相同时长下对比，不同阈值仅改变弱标签数量与质量。原文未报告方差、置信区间与人工听测，全部结论基于自动指标单次微调结果，且未使用神经代理评分，因此结论成立依赖于自动转写与测试集分布的一致性。

#### 随机抽样与语音排序的直接对比

先看固定 100 小时弱标签下随机抽样与语音排序的差异。该对比控制了数据量，唯一变量是选择依据，能直接检验排序分是否选到了更干净的句子。表中同时给出域内两测试与完全未参与训练的 MASRI 跨域测试，便于观察域内小幅改进与域外大幅改进的区别。

| selection method | CV test | FL test | MASRI test |
| --- | --- | --- | --- |
| random | 15.5 | 15.6 | 51.6 |
| PER-based |  |  |  |
|  | 13.3 | 14.5 | 33.5 |
| (proposed) |  |  |  |

精简表显示，随机选择在三测试上分别为 15.5%、15.6% 与 51.6%，语音排序选择分别为 13.3%、14.5% 与 33.5%。域内两测试分别从 15.5% 变为 13.3% 与从 15.6% 变为 14.5%，跨域 MASRI 则从 51.6% 变为 33.5%。随机选择的域内结果甚至差于不加弱标签的 14.7% 起点，说明不加筛选的弱标签可能有害，而语音排序在相同时长下一致更优，验证了分数与转写可用性的正相关。

#### 马耳他语阈值扫描与数量质量权衡

在确认排序有效后，马耳他语上扫描语音阈值以寻找数量与质量的最佳平衡。阈值越低要求越严，数据越少但越干净，阈值越高数据越多但噪声越大。下表以在两套有标注上微调的模型为起点，逐行增加不同阈值下的弱标签，MASRI 列最能反映增益，因为其数据从未参与第一轮训练。

| PER (%) th | CV test | FL test | MASRI test |
| --- | --- | --- | --- |
| Maltese |  |  |  |
| whisper-large-v3 |  |  |  |
|  | 14.7 | 16.6 | 45.2 |
| + FT on CV-FL |  |  |  |
| 30 | 14.5 | 14.3 | 34.0 |
| 35 | 13.6 | 15.1 | 33.0 |
| 40 | 14.2 | 16.3 | 38.4 |
| 45 | 14.3 | 16.6 | 39.9 |
| 50 | 14.8 | 16.6 | 43.5 |

起点三测试为 14.7%、16.6% 与 45.2%。阈值 30% 时为 14.5%、14.3% 与 34.0%，阈值 35% 时为 13.6%、15.1% 与 33.0%，对应新增约 64 小时训练语音。阈值放宽到 40% 后为 14.2%、16.3% 与 38.4%，45% 与 50% 进一步变为 39.9% 与 43.5% 的 MASRI 错误率。MASRI 与首测试在 35% 处最低，第二测试在 30% 处最低为 14.3%，因此最优阈值因测试集而异，原文以跨域与转写域为依据取 35% 为平衡点，全部放入并非最优。

为检验结论是否依赖初始转写质量，论文用马耳他语专用模型重新转写同一批议会语音并重复阈值扫描。下图对比了两种转写来源下最终模型在 MASRI 上的错误率随阈值变化，横轴为语音阈值，纵轴为词错误率，数值越低越好。观察时先区分红色与黄色两条曲线的整体高低，再看各自最低点对应的阈值位置。

[![原论文 Figure 3：WER results on MASRI test set with whisper-large-v3 fine-tuned on a training set which includes…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-3.png)

*论文图 3：马耳他语跨域错误率随语音阈值变化黄色专用模型曲线全程低于红色基线曲线（原论文 Figure 3）。*

图中显示，横轴 30% 至 50%，纵轴词错误率 20% 至 60%。红色曲线为有标注微调模型的转写，从约 34% 微降至约 33% 后升至约 43%。黄色曲线为马耳他语专用模型的转写，全程低于红色，起点约 30%，35% 处约 24%，40% 处最低约 22%，之后缓升至约 26%。两条曲线均呈先降后升且最低点不重合，说明更高质量的转写允许在同一阈值下选出更多数据，例如 35% 对应 295 小时而非 64 小时，但全部放入仍非最优，数量与质量的权衡依然存在。

#### 立陶宛语与斯洛文尼亚语的跨语言一致性

最后在立陶宛语与斯洛文尼亚语上重复阈值实验，测试集包括两套有标注测试与议会转写测试。下表起点为两套有标注上微调的模型，阈值仅取 25%、30% 与 35%，因为这两语在 25% 已选出数十小时，若继续放宽噪声增长更快。重点看 25% 是否在三测试上同时带来收益。

| PER % th | CV test | FL test | VP transcribed |
| --- | --- | --- | --- |
| Lithuanian |  |  |  |
| whisper-large-v3 |  |  |  |
|  | 15.3 | 22.6 | 35.2 |
| + FT on CV-FL |  |  |  |
| 25 | 15.5 | 19.5 | 33.1 |
| 30 | 16.1 | 20.8 | 33.4 |
| 35 | 17.4 | 22.8 | 35.0 |
| Slovenian |  |  |  |
| whisper-large-v3 |  |  |  |
|  | 15.9 | 23.8 | 34.6 |
| + FT on CV-FL |  |  |  |
| 25 | 13.4 | 20.4 | 27.7 |
| 30 | 14.9 | 23.4 | 30.3 |
| 35 | 17.9 | 24.4 | 30.8 |

立陶宛语起点为 15.3%、22.6% 与 35.2%，25% 阈值后为 15.5%、19.5% 与 33.1%，其中首测试从 15.3% 微升至 15.5%，属于未胜出项，其余两测试分别变为 19.5% 与 33.1%。斯洛文尼亚语起点为 15.9%、23.8% 与 34.6%，25% 后为 13.4%、20.4% 与 27.7%，三测试均有所下降。30% 与 35% 阈值下两语结果均回升，印证了小比例高质量子集最有效的判断，所需新增时长分别为 43 小时与 87 小时，与马耳他语 64 小时量级相近。

下图用三排柱状汇总了三语在 3 类测试上的递进改进。每排横轴为语言，纵轴为词错误率，组内三柱从左至右依次为原始模型、在有标注上微调、再加入筛选弱标签微调。阅读时先按颜色区分三阶段，再逐语比较高度变化，特别留意斯洛文尼亚语在中间测试上的非单调现象。

[![原论文 Figure 4：WERs on Common Voice test and FLEURS test using whisper-large-v3 and the corresponding fine-tuned…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1283b15068b3/figure-4.png)

*论文图 4：三语三测试柱状对比原始模型与两阶段微调模型的词错误率递进与例外（原论文 Figure 4）。*

图中显示，上排语音测试中马耳他语左柱高达约 83%，中柱与右柱均降至约 15%。中排新闻测试中立陶宛语三柱依次约为 25%、22% 与 19%，马耳他语约为 74%、16% 与 15%，斯洛文尼亚语中柱约为 24% 高于左右约 20%，是唯一的中间阶段差于原始的例外。下排议会转写仅有两语，立陶宛语约为 39%、35% 与 33%，斯洛文尼亚语约为 38%、34% 与 27%，均单调下降。因此不能宣称每柱在各自目标上均为最低，需逐组核对方向与例外。

### 欧洲议会语音的局限与复现选型的实际边界

方法的隐含假设是音素识别与音素化器在目标语言上足够可靠。若音素模型本身系统性误听，或音素化器对马耳他语等混合词源的映射不准，语音错误率整体偏移，阈值必须重调。论文仅在 3 种欧洲语言上验证，未覆盖声调语言或口语化严重的语种，跨语言复用的上限仍未知。筛选分数只反映两路音素的一致性，不直接保证词序与语义正确，极端一致但同错的情况虽少却无法完全排除。

数据来源引入明显偏置。无标注议会语音来自欧洲议会正式发言，讲话流利、声学干净、风格正式，与自发对话、多口音与可变录音质量差异很大。作者在伦理声明中承认人口与风格多样性有限，结论不宜直接推广到非正式场景。原文也未验证流式识别、前瞻延迟与噪声下的稳定性，最优阈值随语言与转写模型变化，实际部署需在小验证集上重扫阈值而非照搬 25% 或 35%。

复现层面需要区分三件事。代码是否开源、权重是否提供下载与系统是否可直接运行在原文中均未披露，本次也未发现经验证的作者资源，因此不能声称已公开。训练数据为公开的 Common Voice 19、FLEURS、VoxPopuli 与 MASRI 测试集，划分与时长见正文表格。计算硬件仅披露为 NVIDIA H100 GPU，未披露数量与耗时。超参披露了学习率 0.00005、批大小 32、带权重衰减的 Adam 与按验证集字符错误率选优，随机种子、方差与显著性检验均未报告。

选型上建议优先用小量高质量弱标签起步，例如先按 25% 至 35% 语音阈值截取数十小时，观察域内外错误率后再放宽。需要保留随机选择对照，因为随机 100 小时在域内甚至差于不加弱标签，说明筛选不可省略。若计算允许，双识别模型比对可作为对照，但其相关性并未超越语音方法且耗时更高。原文未设独立附录，关键消融已在正文呈现，失效案例包括高阈值恶化与立陶宛语首测试微升，提示弱标签并非越多越好。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移、码率、通道数与实时率等信号规格，解码仅说明采用贪心搜索，筛选为离线全局排序。
- **训练与评测数据**：训练与评测采用 Common Voice 19、FLEURS、VoxPopuli 与 MASRI 测试集，覆盖立陶宛语 lt、马耳他语 mt 与斯洛文尼亚语 sl，有标注训练仅数小时，无标注议会语音达 9083:00 至 14404:00 量级。
- **算力与训练耗时**：实验在 NVIDIA H100 GPU 上基于 transformers 程序库完成，未披露 GPU 数量、训练步数与总耗时，最优检查点按 FLEURS 验证集字符错误率挑选。
- **核心超参数与配置**：学习率 0.00005，批大小 32，优化器为带权重衰减的 Adam，全量微调为主，对照含默认 LoRA 自适应作用于自注意力查询与值投影层，解码为贪心搜索。
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐、显存占用与参数量，筛选成本可控但未量化，转写大批量无标注语音仍耗时。
- **开源产物与协议状态**：原文未披露代码、权重与数据的公开状态，本次未发现经验证的作者资源，不能声称已公开，数据本身来自公开语料。
- **附录与补充材料要点**：原文未设独立附录，补充信息见伦理声明与参考文献，局限包括议会语音偏置与阈值语言相关，失效案例为高阈值恶化与个别测试微升。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.795`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.795/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.795.pdf)
- DOI：`10.18653/v1/2026.lrec-1.795`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：马耳他语按音位错误率筛选100h在CV、FL和MASRI三组测试集上均低于随机选取与联合微调基线，域外MASRI从45.2%降至33.5%差距显著。

- 核心优势：音标PER估计与真实字符错误率的皮尔逊相关系数在三语上达0.97、0.90和0.86，与双语音识别引擎估计相当支撑排序有效性。

- 核心优势：立陶宛语43h与斯洛文尼亚语87h筛选数据在多集上低于基线并随阈值放宽回升，呈现跨语言可重复的质量与数量权衡曲线。

- 主要短板：全文未报告显著性检验或置信区间，单点词错率差异无法判断统计稳定性。

- 主要短板：立陶宛语联合微调基线在表3中报告为15.5%而在第4节正文与表7中报告为15.3%，存在未解释的字面出入。

- 主要短板：同一音位错误率阈值选中量差异达数十倍且最优阈值随语言和源模型变化，无自动定阈方法，VoxPopuli又限于欧洲议会正式受控朗读。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
