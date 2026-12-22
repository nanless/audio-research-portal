---
title: "jina-embeddings-v5.1-omni: Improving Embeddings Across Tasks and Modalities"
date: 2026-12-22
draft: false
tags: [统一多模态检索, 音频检索, 持续学习, LoRA, 知识蒸馏]
categories: [论文速递]
description: "在冻结共享文本、视觉与音频骨干的前提下，用四类任务适配器和三阶段继续训练提升全模态检索，同时以文档选择性蒸馏与代理门控抑制遗忘，代价是较高算力、代理评测偏差和若干未验证部署条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31221"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结共享骨干后的全模态嵌入分阶段适配"
paper_digest_original_title: "jina-embeddings-v5.1-omni: Improving Embeddings Across Tasks and Modalities"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31221v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31221v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31221v1.pdf"
paper_digest_version_manifest_sha256: "342933d278c14b51ac9d7cfd6aef29793a9a55b9cc33923710c9e22ee02fd210"
paper_digest_primary_task: "统一多模态检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "持续学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "在冻结共享文本、视觉与音频骨干的前提下，用四类任务适配器和三阶段继续训练提升全模态检索，同时以文档选择性蒸馏与代理门控抑制遗忘，代价是较高算力、代理评测偏差和若干未验证部署条件。"
paper_digest_reader_sections: [{"heading":"多模态嵌入为何难以在保住旧能力的同时补强音频与视频","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结共享骨干、四条任务适配器与 1 秒音频的向量生成路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"六档前缀、任务损失与选择性锚定如何约束向量空间","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段、20 个训练阶段与共享冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议、五基准结果与低比特量化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分阶段收益、选择性锚定与音频掩码消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"代理门控、随机种子与部署证据的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Florian Hönicke"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Saba Sturua"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Quentin Herreros"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Michael Günther"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Andreas Koukounas"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Georgios Mastrapas"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mohammad Kalim Akram"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maximilian Werk"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Han Xiao"}]
paper_digest_abstract_sha256: "453ae46fcf96c992e22cc9529f1314404ea453c0b0e85d21cafe83f22b236b83"
paper_digest_sidecars: {"citation.bib":{"sha256":"475e87f95c86ca48d5b77b68256bec6bbbd9eb2576f1c7c4556ecb36e65c8153","url":"/audio-research-portal/client/papers/2026-12-22/2612-31221/citation.bib"},"citation.json":{"sha256":"10bb23658339032b49a310a11998044a239d5a1e855d307c44e07950b9bf1b4d","url":"/audio-research-portal/client/papers/2026-12-22/2612-31221/citation.json"},"citation.ris":{"sha256":"9253482f57cea843f5f1a78a4da7846f8ac8d10cb77689f793e5e294a0a80fab","url":"/audio-research-portal/client/papers/2026-12-22/2612-31221/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e70974ac4b0a8b76e88ed18bea3cc4893ea999996c21c27bd3fdef5d6a721365","url":"/audio-research-portal/client/papers/2026-12-22/2612-31221/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1972a7747919fe93cfbdd7214c67e7cfbddf43288f9cf6a6605e755480c0cf2a"
paper_digest_api_reader_plan_sha256: "1159c62a1967685fc676abe32bb85c1901f8d3779f36740868b9de9ca5db4618"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "40faf69fafee724b3051715d0ed69912b882fb3393ab1c807c05c4dbd933ef01"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8a4e80e8037b98328ae5d5b26ef773b3048037e427e7057c28db3feb764a2a7d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a8134c64f70e2fc5497d39bb960e8e55ba6e66aef9c60f048eb91bb3493575be"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9ac28df8b15627d2cfef2de6bbb06471ca25373769f35f9d60662a70e73d718b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结共享骨干后的全模态嵌入分阶段适配

> 英文题目：*[jina-embeddings-v5.1-omni: Improving Embeddings Across Tasks and Modalities](https://arxiv.org/abs/2612.31221v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)；[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.7/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Florian Hönicke：机构信息未能从 arXiv PDF 文本可靠映射
- Saba Sturua：机构信息未能从 arXiv PDF 文本可靠映射
- Quentin Herreros：机构信息未能从 arXiv PDF 文本可靠映射
- Michael Günther：机构信息未能从 arXiv PDF 文本可靠映射
- Andreas Koukounas：机构信息未能从 arXiv PDF 文本可靠映射
- Georgios Mastrapas：机构信息未能从 arXiv PDF 文本可靠映射
- Mohammad Kalim Akram：机构信息未能从 arXiv PDF 文本可靠映射
- Maximilian Werk：机构信息未能从 arXiv PDF 文本可靠映射
- Han Xiao：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文面向文本、图像、视觉文档、视频和音频共享嵌入空间的全模态检索与理解，输出 L2 归一化向量，nano 为 768 维、small 为 1024 维，并支持 Matryoshka 截断到 32 维。前代 jina-embeddings-v5-omni 以冻结的多语言文本教师、冻结的视觉与音频编码器和四类任务低秩适配器（LoRA）为骨架，仅训练连接各模态的轻量投影器；这种低秩对齐虽保住了多语言文本和视觉文档检索，却难以让冻结编码器适配非文档图像、音频、视频及分类、聚类等非检索任务。若直接端到端联合微调，又可能扰动已有预训练表征并造成灾难性遗忘。

**核心思路与方法架构：** 论文以 v5-omni 的冻结底座和四类任务适配器为起点，沿检索、文本匹配、聚类和分类分别执行三阶段、共 20 个继续训练 stage：先训练投影器与模态分隔符，再向视觉或音频编码器注入 rank-32 LoRA，最后合并两条模态分支并更新任务文本 LoRA；训练中仅保留相对初始化至少提高 0.5 个代理分、且视觉文档检索相对 v5-omni 不回退的阶段。检索视觉阶段以文档选择性余弦锚定蒸馏守住视觉文档能力，分类阶段联合监督对比与标签锚定对比，聚类与文本匹配再配合正则化及文本自蒸馏。最终合并任务适配器，nano 与 small 的活跃参数分别为 948M 与 1,559M，推理架构与 v5-omni 一致，并继续支持 Matryoshka 截断和低比特量化。

**关键实验与核心代价：** 关键实验采用五个完整公开基准——MTEB Multilingual v2、MIEB、MAEB、MVEB 与 MMEB-V3——的等权五基准均值作为总指标，各基准内任务等权；先以同家族前代 jina-embeddings-v5-omni 为直接基线，再与外部模型对照。相对该基线，nano 的 MIEB 从 47.9 分升至 55.4 分、MVEB 从 37.5 分升至 49.5 分、MAEB 从 50.1 分升至 53.9 分、MMEB-V3 从 39.0 分升至 42.2 分，五基准均值由 48.0 分升至 53.3 分；small 的 MVEB 由 46.8 分升至 55.2 分，五基准均值由 52.9 分升至 56.2 分，MTEB 为 67.1 分，高于基线的 67.0 分，VisDoc 为 73.1 分，高于基线的 71.9 分。与 0.74B 的 EmbeddingGemma 2 相比，small 的 MIEB 为 60.2 分，高于其 60.0 分；MVEB 为 55.2 分，高于其 54.6 分；但 4.70B 的 Ovis-Omni-Embedding-3B 五基准均值为 61.2 分，高于 small 的 56.2 分。代价方面，两模型多标签分类分别较基线下降 3.4 和 2.9 分；满维 8-bit 与 4-bit 量化至多损失 0.2 与 0.4 分，1-bit BBQ（Better Binary Quantization）在非文本模态最多损失 3.4 分；继续训练分别消耗 497 与 1,721 A100-40GB 等效 GPU-hours。

**适用边界与深读导览：** 这些结论受评测协议约束：代理样本取自五个评测基准而非独立留出，代理与全量结果会双向背离，手工视觉更新又针对已观察到的弱项，因此不能直接外推为未见任务收益。论文只在同一模型家族的两个规模上验证，未与独立调优的单阶段联合训练对照，也未报告推理时延与吞吐。深读应重点核查阶段接受门槛对最终适配器的影响、文档选择性锚定如何在 VisDoc 与其他视觉任务间取舍，以及 Matryoshka 截断和低比特量化在视觉文档上的较大代价，例如 64 维时两模型视觉文档分别回落 24.7 与 27.2 分。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多模态嵌入为何难以在保住旧能力的同时补强音频与视频

企业检索与多模态搜索常把文本、图像、文档、视频和音频压入同一个向量空间。文本与任务型文本数据相对丰富，图像、音频和视频的配对数据更少、更窄，这是论文从一开始强调的不对称性。v5-omni 用冻结的文本教师、冻结的视觉与音频编码器，只训练轻量投影器，因此能用较少配对样本建立共同空间，并保住多语言文本与视觉文档检索。

瓶颈出现在继续扩展时。投影器足以做初始对齐，却难把非文档图像、视频、音频及分类、聚类、文本匹配全部补齐；若直接放开大骨干端到端微调，又会扭曲预训练特征，尤其损伤企业检索依赖的视觉文档表示。论文要解决的是在有限配对数据下，既增强多模态任务，又不让旧能力被覆盖。

不同任务需要的几何关系也不同：检索强调查询与文档的正负样本区分，文本匹配要求对称相似度，聚类依赖簇内与簇间成对排序，分类还要把同类样本聚拢并对齐类别名称。一个共享向量空间、一个损失或一个截断维度都难同时满足。四个任务适配器、六个 Matryoshka 前缀维度和选择性锚定正是围绕这些矛盾组织的。

### 冻结共享骨干、四条任务适配器与 1 秒音频的向量生成路径

两个规模都沿用 v5-omni 的推理架构。nano 的文本塔为 12 层双向 EuroBERT，宽度 768、212M 参数；视觉编码器 88M，配 11.8M 参数的两层多层感知机（MLP）投影器；音频编码器为 Qwen2.5-Omni，635M，配 1.0M 线性投影器。small 把文本塔换成 28 层、宽度 1024、596M，视觉编码器为 306M，视觉与音频投影器分别为 21.0M 和 1.3M；音频编码器仍为 635M。

模型提供检索、文本匹配、聚类、分类 4 条任务适配器。检索使用非对称查询前缀与文档前缀，其余三类使用对称前缀；视觉或音频序列外有可学习的模态分隔符词元。推理时只把当前任务激活的 LoRA（低秩适配）并入基础塔，因此结构不变，有效参数为 nano 948M、small 1,559M；nano 4 条适配器全不合并时为 986M，small 的对应未合并总数未披露。

以 1 秒、16 kHz 的音频输入为例，波形共 16,000 个采样点；原文未披露声道数，故不假设声道布局。音频经 Qwen2.5-Omni 编码器得到连续词元序列，编码器内部帧率、词元数和特征维度未披露，原文也未描述离散码本步骤。序列经线性投影器送入宽度 768 或 1024 的文本塔，再由模态分隔符词元包围；投影器输入维度未单列。若用检索适配器，还加查询或文档前缀。

双向文本塔处理拼接序列后，取末尾词元的隐藏状态并做 L2 归一化，得到 768 或 1024 维向量，再按 32、64、128、256、512 与满维六档做 Matryoshka 前缀。图像与视频共享视觉编码器，视频按 2 fps 采样且最多 32 帧；图像分辨率上限 1,300,000 像素，文本最长 4,096 词元。模型是双向编码而非自回归生成，原文未披露流式缓存、前瞻窗口、首包时延或 RTF，因此只能确认离线编码路径。

### 六档前缀、任务损失与选择性锚定如何约束向量空间

所有对比、排序和媒体蒸馏项都对 32、64、128、256、512 与满维六个 Matryoshka 前缀求和，并在满维处配合全局正交正则器。直觉是：同一对样本在短前缀上也应保持与满维相近的排序，而把批内向量摊开到单位球面，可减少低比特量化对排序的破坏。最终向量是 L2 归一化结果，短前缀可事后截取。

检索与文本匹配的成对批次采用对称 InfoNCE，默认对比温度 0.02，阶段 3 文本匹配取 0.04；候选池包含批内正样本，并为每个锚点最多挖 4 个困难负样本。聚类改用 CoSENT，温度 0.05，在簇内正对与簇间负对上做成对排序。分类阶段则同时处理媒体与描述对及带类别标签的批次。

分类目标有两支。监督对比损失 SupCon 温度 0.1，把批内同类样本作为正例；标签锚定对比损失温度 0.01，把样本向量与类别名称的文本向量对齐。前者主要提升线性探针分类，后者主要提升零样本及需要把图像与类别名称匹配的任务，两者在不同评测上互补。

为防表示漂移，模型对冻结的 v5-omni 参考编码器加批级余弦锚定。检索视觉适配只把锚定加在视觉文档批次，权重 128，自然图像与视频批次置零；阶段 1 检索视觉在全图像批次用权重 64。文本匹配还用权重 6 把冻结文本表示蒸馏到渲染句子图像，阶段 3 文本批次用权重 1、10 或 100 锚定旧文本表示。选择性锚定是文档能力不退化而其余任务仍能获益的关键。

### 三阶段、20 个训练阶段与共享冻结边界

#### 冻结边界与组件

继续训练从 v5-omni 检查点初始化；这些模型与检查点当前是否公开可用，尚无法确认。4 条任务各自独立经历三阶段、共 20 个训练阶段。第一阶段只训练本分支的投影器和模态分隔符词元；第二阶段给视觉或音频编码器加入 LoRA，并与投影器、分隔符词元一起训练；第三阶段用互不相交的参数并集合并视觉与音频分支，再联合训练两个投影器、两个编码器 LoRA、分隔符词元与任务文本 LoRA。文本塔、视觉编码器与音频编码器的基础权重在第一阶段至第三阶段始终保持冻结。

视觉与音频分支只修改各自投影器、编码器 LoRA 与分隔符词元，参数集合互不重叠；共享文本塔和编码器基础权重保持冻结，所以两个分支在第三阶段之前不需要做中间联合对齐，可以直接取参数并集作为联合阶段的起点。任务文本 LoRA 来自 v5-omni 已有配置，第三阶段再依据任务数据继续调整。每个分支的候选检查点只有在代理指标上超过其初始化检查点，才作为后续阶段起点；未通过时，后续阶段回退到前一个已接受的检查点。

下面的组件表保留原表所列训练对象变化，用来说明冻结边界。

| Component | v5-omni | v5.1-omni |
| --- | --- | --- |
| Text-tower LoRA | frozen (v5-text) | further trained∗ |
| Vision projector (2-layer MLP) | 2nd layer trained | both layers trained |
| Audio projector | trained | further trained |
| Modality-delimiter tokens | trained | further trained |
| Vision-encoder LoRA | – | trained |

表中列出视觉投影器从只训练第二层变为两层都训练，音频投影器与模态分隔符继续训练，视觉编码器 LoRA 新增。表末星号区分继续训练文本 LoRA 与音频编码器 LoRA 的适用任务：前者在 nano 的文本匹配与分类、small 的文本匹配、聚类与分类中继续训练；后者在 nano 的文本匹配与分类、small 的四个任务中训练。共享基础权重仍全部冻结，只有这些投影器、分隔符词元与 LoRA 适配器进入更新。

#### 数据配比与代理门控

保留阶段中，nano 处理 34.8B 个词元：图像 11.5B、音频 7.2B、视频 5.6B、文本 10.5B；small 为 29.6B。98% 的词元来自多模态批次。相较 v5-omni，继续训练重点增加合成密集描述、视觉文档、类别标签数据与渲染文本，并在第三阶段才加入纯文本批次。第一与第二阶段以合成密集描述和公开的对齐、检索及视觉问答对为主；检索分支加入视觉文档、图表、表格与幻灯片，分类分支加入带类别标签的视觉、音频、视频与文本语料，文本匹配分支加入跨拉丁与非拉丁文字的渲染图像。这样安排让不同分支先吸收与其任务最接近的数据，再在第三阶段汇合到任务目标下。

![原论文 Figure 3：Training tokens (34.8B total) across data categories and modalities in the retained stages of…](/audio-research-portal/images/papers/2612.31221/figure-3-f8b79fcce496fe4c.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：训练词元按数据类别和图像、音频、视频、文本四模态拆分的水平堆叠条形图（原论文 Figure 3）。*

横条显示合成密集描述与对齐检索对占主要部分；图例给出四模态为 11.5B、7.2B、5.6B 与 10.5B，比例分别为 33%、21%、16%、30%。6 个类别标签相加为 34.9B，与图注和图例的 34.8B 相差 0.1B，符合一位小数的显示舍入；图注另指出纯文本批次只在第三阶段使用，共 0.6B 个词元。阅读时要把类别条形与模态图例分开看：前者按训练数据来源划分，后者按输入模态汇总，两者覆盖同一批保留阶段数据，只是切分方式不同。

代理评测只保留检查点面板中解决率 > 0% 且 < 95% 的高方差样本，以及检索正例与面板顶层负例，总体低于全部基准条目的 1%。只有代理分相对初始检查点提高 ≥ +0.50 分且视觉文档检索相对 v5-omni 不退化时才保留；提高 < +0.50 分（按未四舍五入值判断）的阶段丢弃。这个门控并非独立留出验证，后文会看到它与完整基准方向不一致的情况。

研究框架先在 nano 上运行 1,920 个实验，其中阶段 0 用 300 个实验优化训练速度，其余 1,620 个调数据配比、目标和超参。阶段 0 把冻结 LoRA 更新折入基础权重，缓存并预取冻结编码器输出，对打包的变长音频序列使用 FlashAttention，并把媒体预处理成批放到 GPU 上，再合并被接受的代码改动。视觉和音频投影器因此分别获得 2.6 倍与 3.9 倍加速，投影器加编码器阶段分别获得 1.7 倍与 6.1 倍加速，完整模型阶段获得 2.0 倍加速。

最终发布轮次把批大小从研究预算的 256（视频 64）增至 512（视频 128），步数从 2,000 或 4,000 翻倍至 4,000 或 8,000；nano 用 8 个 GPU、折合 497 A100-40 GB GPU 小时，small 用 4 至 32 个 GPU、折合 1,721 GPU 小时。大多数阶段为 4,000 步，分类视觉投影器和第二阶段文本匹配音频阶段用 8,000 步。LoRA 秩为 32、α=32，默认 AdamW、梯度裁剪 1.0、bf16 混合精度并让投影器与分隔符保持 fp32；学习率、损失权重、批大小与步数预算原样迁移到 small，只调整 Matryoshka 上限（768 到 1024）、GPU 数量与梯度缓存分块大小。

#### 阶段后的两次人工更新

20 个阶段后，nano 的视觉聚类仍偏弱。作者在正式框架外手工训练聚类视觉投影器的最后一个权重矩阵，并另用细粒度图像细化分类投影器的对应矩阵；两次更新都加锚点约束表示漂移，且不改检索。具体做法是固定其他参数，只更新末端矩阵，以预更新嵌入为锚限制余弦距离，并用保留的源数据样本、最近邻准确率与锚稳定性挑选检查点。聚类更新从 ImageNet-Dog15、CIFAR-10、CIFAR-100 与 Tiny ImageNet 按相对权重 5、1、2、2 采样图像，并加入按乐器分组的 Music-AVQA 片段；分类更新从 FGVC Aircraft、Stanford Cars 与 DTD 按相对权重 3、4、4 采样，并惩罚跨类别相似度相对冻结检索适配器的偏移。学习率、保留比例与锚权重分别按规模写在原文附录表，原文明确说这些配置不在自动研究框架内选择。

### 评测协议、五基准结果与低比特量化

#### 评测协议与可比性

五个基准分别是 MTEB（多语言 v2，131 个任务）、MIEB（130 个任务）、MAEB（30 个任务）、MVEB（23 个任务）和 MMEB-V3（190 个任务，并单列 24 任务视觉文档检索 VisDoc）。每个基准分数是其组成任务的未加权算术平均，按 0 至 100 分计；五基准均值对每个基准等权，同一任务若被多个基准包含就分别计入。

MTEB、MIEB、MAEB 与 MVEB 在结果库覆盖全部任务时采用结果库分数，否则自行评测，数据集修订版本可能不同。模型缺少某基准所需模态时记为空缺。适配器选择也影响结果：MMEB-V3 用检索适配器，音视频零样本分类用文本匹配适配器，所有聚类任务用聚类适配器，GTZAN 音频重排因按音乐类型判相关也用聚类适配器。外部模型用各自配置，论文复现的分数与已发表值有 1.1 至 4.5 分差异，并修正了 AVE 与 Clotho 的评测口径。

#### 五基准主结果

下面只摘出原文对五基准均值变化给出明确单位的两项对比，作为主要基线与新版的汇总读数。

| 对比 | 五基准均值变化 |
| --- | --- |
| v5-omni → v5.1-omni-nano | 5.3 points |
| v5-omni → v5.1-omni-small | 3.3 points |

这两行对应 v5-omni 到 v5.1-omni 两个规模的总体变化；它不替代各基准的分项分数，也不把代理分数当最终结果。

四个面板按基准分别展示平均任务分数与有效参数量，蓝色为 v5.1-omni，灰色为 v5-omni，橙色为其他模型，绿色虚线连接支持四模态且位于帕累托前沿的模型。

![原论文 Figure 1：Mean task score by model size.](/audio-research-portal/images/papers/2612.31221/figure-1-1880625ad609ad8b.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：四种基准上平均任务分数随有效参数量变化的散点与帕累托前沿（原论文 Figure 1）。*

在 MTEB 文本面板，nano 为 65.47（相对变化 -0.05），small 为 67.13（+0.13）；MIEB 图像面板 nano 为 55.4（+7.5）、small 为 60.2（+2.0）；MAEB 音频面板 nano 为 53.9（+3.8）、small 为 55.1（+4.7）；MVEB 视频面板 nano 为 49.5（+12.0）、small 为 55.2（+8.4）。

完整基准上，nano 的 MTEB 保持 65.5，small 从 67.0 到 67.1；VisDoc 为 72.5 对 72.4、73.1 对 71.9。多模态基准改善以 MVEB 最大，但 MMEB-V3 的增益仅 +3.2 与 +1.2。五基准均值最终为 53.3 与 56.2。按原文汇总，nano 高于 EmbeddingGemma 2 的 MTEB 与 MAEB、低于其 MIEB 与 MVEB；不过原文另有文字称 nano 在文档、音频和视频任务均高于 EmbeddingGemma 2，这与 Figure 1 的 MVEB·Video 面板（nano 49.5，EmbeddingGemma 2 约 55）不一致，本文以可核对的图中数值为准；small 在四个模态基准均高于 EmbeddingGemma 2，MIEB 与 MVEB 分别领先 0.2 与 0.6 分。两个模型的多语言 MTEB 分数高于所评测外部模型，但五基准均值仍低于 Ovis-Omni-Embedding-3B 的 61.2 分等较大模型。

保持并非没有代价。MTEB 总体变化不到 0.2 分，但多标签分类在 nano 与 small 分别下降 3.4 与 2.9 分；阶段后两次人工更新对固定适配器分配下五基准均值的提升为 0.32 与 0.15 分，图像聚类在 nano 提升 16.1 分却在 small 下降 0.5 分。可见规模间并非同一改动都获益。

#### 维度截断与低比特量化

原文分别报告了 Elasticsearch Better Binary Quantization（BBQ）的 1 位量化对文本任务及图像、文档、音频、视频任务的检索分数下降范围。

| 条件 | 检索分数下降 |
| --- | --- |
| 1 位 BBQ 对文本任务 | 0.9 to 1.2 points |
| 1 位 BBQ 对图像、文档、音频和视频任务 | 0.9 to 3.4 points |

同一句还指出，用全精度向量重排前若干候选可把下降限制在至多 0.5 分；8 位与 4 位量化在满维时分别至多损失 0.2 与 0.4 分。

下图把两个规模、六个基准列和 5 种表示方式放在同一坐标中，横轴为对数尺度的每向量字节数，纵轴为 262 个检索任务的平均分。

![原论文 Figure 4：Mean retrieval score vs. bytes per vector (log scale) for jina-embeddings-v5.1-omni-nano (top) and…](/audio-research-portal/images/papers/2612.31221/figure-4-211a2f907013accf.png)

*论文图 4：六个检索子面板中平均检索分数随每向量字节数变化的量化与截断曲线（原论文 Figure 4）。*

六个子图列依次是 MTEB 18 任务、MIEB 图像 48 个任务、MIEB 文档 10 个任务、MAEB 9 任务、MVEB 10 任务、MMEB-V3 167 任务；上行 nano、下行 small。黑色实线为 32 位浮点，蓝线为 8 位整数，绿线为 4 位整数，红色虚线为 1 位 BBQ，紫色点线为 1 位符号；点大小表示 32、64、128、256、512、768 或 1024 维。各面板总体向右上升，但在低字节区不同方法次序不同，MIEB 文档列在较小字节数处出现红色虚线进入高分区，而 32 位浮点需到更右位置才接近相近高度。

维度截断对多模态检索的损伤大于文本。256 维时，nano 与 small 的文本分别降 1.4 与 2.3 分，图像、音频与视频降 2.0 至 5.7 分，视觉文档降 4.9 与 5.5 分；64 维时视觉文档分别损失 24.7 与 27.2 分。v5-omni 在同一文档任务上的损失更大：256 维为 7.0 与 9.9 分，64 维为 33.8 与 39.8 分。固定存储预算下，高维低比特优于低维浮点：nano 的 768 维 BBQ 向量占 96 字节，文本检索为 62.1 分，而 256 维 32 位浮点占 1,024 字节、为 61.9 分。

### 分阶段收益、选择性锚定与音频掩码消融

#### 分阶段收益与代理门控

逐阶段变化显示，阶段 1 投影器贡献最大，尤其是分类：nano 上视觉与音频投影器的代理增益分别为 +20.2 与 +14.9 分。阶段 2 视觉投影器加编码器在检索与文本匹配上分别加 +7.3 与 +10.3 分；音频阶段在 nano 的四个任务上全部未通过，代理变化为 -0.8 至 -5.3 分，但在 small 的检索与聚类仍被保留。阶段 3 联合训练在 nano 的文本匹配与分类仍引入音频编码器 LoRA，检索则两个规模都未通过。

两个规模各保留 20 个阶段中的 14 个，但有 6 个阶段的接受决定不同。代理分与完整基准多数同向，仍会双向背离：nano 阶段 2 文本匹配音频的代理为 -1.3 分被丢弃，完整基准却 +1.0 分；nano 聚类视觉投影器代理 +1.8 分被保留，四个匹配聚类任务的完整基准却 -7.8 分。单看代理门槛无法保证下游收益。

#### 文档选择性锚定与分类目标

阶段 2 检索视觉消融把 149 个代理任务分成 38 个视觉文档任务与 111 个其他任务。不加锚点时阶段总分从 54.3 升到 59.1，但视觉文档从 78.9 降到 73.9；均匀锚定保住文档 79.0，却把其余任务从无锚点的 54.0 压到 49.4。只在文档页批次加锚点时，文档为 78.8、其余任务 54.3、阶段分 60.5；完整 VisDoc 为 71.3（初始 71.4），MIEB-lite 47.6、MMEB-V3 37.6 为该组最高。

分类目标消融在 nano 视觉投影器、4,000 步开发预算下进行。只用描述对时阶段代理分从 30.0 升到 37.5；加入类别标签数据后，监督对比单用为 41.9，标签锚定单用为 44.5，两者合用为 45.2。合用比标签锚定多 0.7 分，落在 3 随机种子的 0.6 至 1.0 标准差内，但在 MIEB 的三个种子上都更高。完整基准上差异缩小：只用描述对已解释 MVEB 的多数提升，标签锚定把 MMEB-V3 从 35.9 抬到 36.6，两种标签锚定配置在该基准差不到 0.1 分。

两类损失的分工在子项上更清楚：监督对比把 MIEB-lite 八个线性探针任务从 64.4 提高到 68.3，标签锚定把 MMEB-V3 十个图像分类任务从 13.5 提高到 25.3；两者合用达到 66.5 与 24.9。由于分类目标只服务分类适配器，完整基准差异小于阶段代理；消融多数为单种子，3 随机种子处标准差 0.6 至 1.0，不能把小幅领先当稳定胜出。

#### 音频掩码与失败案例

下表保留阶段 2 音频投影器加编码器训练中 4 种 SpecAugment 掩码策略的三项代理分数，括号内为种子数；分数单位为分。

| Masking policy | Retrieval | Text matching | Classification |
| --- | --- | --- | --- |
| none | 68.2 (2) | 81.7 (3) | 39.7 (1) |
| light | 68.1 (2) | 82.3 (3) | 38.8 (2) |
| medium | 68.4 (2) | 81.3 (1) | 39.0 (1) |
| strong | 68.6 (3) | 80.5 (1) | 38.4 (1) |

在展示四行中，检索以强掩码的 68.6 分（3 个种子）略高于无掩码 68.2 分；文本匹配以轻掩码 82.3 分（3 个种子）高于无掩码 81.7 分；分类以无掩码 39.7 分（1 个种子）高于强掩码 38.4 分。种子数不一致，且分类多为单种子，因此只能支持按任务分设掩码强度的选择，不能推断跨任务统一最优。

### 代理门控、随机种子与部署证据的边界

实验证据的主要限制在统计与门控。多数消融只用 1 个随机种子，3 种子结果的合并标准差为 0.6 至 1.0 分，最终发布每个阶段也只训练一次；开发预算上的收益不总在更大发布预算复现，例如 nano 阶段 2 音频投影器加编码器在开发时四任务都改善，发布时四任务全部未过门槛。代理样本取自评测套件而非独立留出任务，基准结果又参与人工更新设计，因此对未见任务的外推有限。

迁移范围也窄。20 个阶段的配置从 nano 原样迁到 small，只调整 Matryoshka 上限、GPU 数量和梯度缓存分块；两规模只有 6 个阶段的接受决定不同。论文没有消融跨阶段相互作用，也没有对所有阶段逐一测试如聚类音频投影器所用 Muon 优化器。适用性只在 v5-omni 家族两个规模上验证，是否优于单独调好的单阶段联合训练仍未知。

部署信息缺口集中在音频前端和流式能力。原文没有披露音频编码器内部帧率、特征维度、声道、帧长、帧移、码率、缓存或前瞻窗口，也没有 RTF、首包时延、吞吐与显存；因此不能从论文确认实时语音检索、长音频分块或流式服务表现。图像、视频和文本有上限配置，但这不等同于时延保证。

复现资源需要分开看。论文声明以 CC BY-NC 4.0 发布两个开放权重模型及四个任务适配器，并提到 Hugging Face 检查点；所给材料没有可确认当前可下载状态的作者资源地址，代码与数据是否开源也未明确。因而可以确认论文给出模型声明与训练规格，不能据此声称代码、权重和可直接运行系统都已公开可用。

工程选型上，推理前合并当前任务 LoRA 可保持原架构与有效参数量，存储受限时优先保留较高维度再做低比特量化，比先截断维度更稳，但视觉文档任务对截断尤其敏感。后续需要在不伤视觉文档检索的前提下适配检索文本 LoRA，并让音频编码器适配在更大预算下仍能过门控；这些均属论文未解决范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频采样率 16 kHz、单段最长 30 s；视频按 2 fps 采样且最多 32 帧；图像分辨率上限 1,300,000 像素；文本最长 4,096 词元；训练中音频 SpecAugment 使用频率掩码宽度 40 或 13、时间掩码比例 20% 或 5%。帧长、帧移、码率、声道、流式前瞻、RTF 与延迟原文未披露。
- **训练与评测数据**：从 v5-omni 检查点继续训练；v5-text 基础骨干此前使用 300 多个多语文本数据集，nano 约 455M、small 约 231M 文本对或元组。保留阶段处理词元 nano 34.8B（图像 11.5B、音频 7.2B、视频 5.6B、文本 10.5B），small 29.6B；nano 类别为合成密集描述 15.6B、对齐与检索对 14.5B、视觉文档 2.3B、类别标签 1.9B、合成渲染文本 0.5B、多语文本与 STS 0.1B；训练语料筛查过五基准评测划分。
- **算力与训练耗时**：研究框架在 1 个 4-GPU NVIDIA A100-40 GB 节点上运行 1,920 个实验，其中阶段 0 为 300 个、其余 1,620 个。最终 nano 用 2 个 4-GPU A100-40 GB 节点共 8 个 GPU，折合 497 A100-40 GB GPU 小时；small 用 1 至 8 个节点、4 至 32 个 GPU，折合 1,721 GPU 小时。
- **核心超参数与配置**：LoRA 秩 32、α=32；默认 AdamW、梯度裁剪 1.0、bf16 混合精度且投影器与分隔符用 fp32，启用梯度缓存；研究阶段每阶段 2,000 步、批大小 256（视频 64），分类视觉投影器与文本匹配音频阶段加倍；最终发布加倍至 4,000 或 8,000 步、批大小 512（视频 128）；对比温度依阶段取 0.02、0.04 或 0.05，分类 SupCon 与标签锚定分别取 0.1 与 0.01；学习率逐阶段配置。
- **推理速度与部署开销**：合并当前任务 LoRA 后有效参数量 nano 948M、small 1,559M；nano 四适配器未合并总参数 986M，small 未合并数未披露。支持 32 至 768 或 1024 维 Matryoshka 截断及 8 位、4 位、1 位量化；RTF、首包时延、吞吐、显存和流式延迟原文未披露。
- **开源产物与协议状态**：论文声明以 CC BY-NC 4.0 发布 jina-embeddings-v5.1-omni-nano 与 small 两个开放权重模型及四个任务适配器，并提到 Hugging Face 检查点；所给材料没有可确认当前下载状态的作者资源地址，代码、数据与演示是否公开未明确。
- **附录与补充材料要点**：所给材料包含附录 A 至 D：A 列出 20 阶段学习率、目标与两次人工更新配置；B 给出研究框架增量、SpecAugment 与优化器比较；C 给出任务类型分解、AVE 与 Clotho 口径修正；D 给出逐任务分数。附录同时说明音频上限 30 s、图像 1,300,000 像素、视频 2 fps 且最多 32 帧。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.31221v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：五个公开基准上相对前代取得净提升，nano 五基准均值由 48.0 升至 53.3、small 由 52.9 升至 56.2，同时明确 nano 的 MIEB 与 MVEB 及五基准均值仍低于 EmbeddingGemma 2，small 均值仍低于 Ovis-Omni-Embedding-3B 与 LCO-Embedding-Omni-7B。

- 核心优势：采用冻结共享底座并按投影器、编码器 LoRA、文本任务 LoRA 三阶段训练，前两阶段视觉与音频参数隔离可并集合并，配合文档选择性锚定与分类双损失，构成可核对的继续训练配方。

- 核心优势：对全部 262 个检索任务报告 8-bit、4-bit、1-bit 量化及 256/64 维截断结果，明确 1-bit 非文本最高损失 3.4 分、64 维视觉文档损失 24.7 与 27.2 分，压缩代价披露较完整。

- 主要短板：代理门控不是独立留出验证，且代理与全量结果双向背离：被丢弃的文本匹配音频阶段全量仍提高 1.0 分，被保留的聚类视觉投影器阶段全量回退 7.8 分；两项手工更新又针对已观察弱项，最终每阶段只运行一次且未报告置信区间。

- 主要短板：未与独立调优的单阶段联合训练对照，未消融跨阶段交互，也未在所有阶段测试每项选择；部分代理增益同时改变数据、前缀、优化器或掩码，不能单独归因于某一组件。

- 主要短板：只报告训练提速与量化后检索分数，没有推理时延、吞吐或峰值内存实测，不能据此确认端到端部署效率。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
