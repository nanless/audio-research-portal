---
title: "Align-TAILOR: Aligning VLMs through Audio-Guided Test-Time Personalization for Fine-Grained Emotion Recognition"
date: 2026-12-15
draft: false
tags: [多模态情感极性分析, 测试时自适应, 提示学习, 多模态学习]
categories: [论文速递]
description: "细粒度视频情绪因被试差异难以仅靠视觉文本对齐解决，本文用固定声学簇字典与视听一致性窗口选择辅助 AU 提示个性化，在 StressID 数据集与 BAH 数据集上提升 WAR 与 F1，但依赖源域字典覆盖与完整音频上下文且未验证流式开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.19677"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "声学簇字典如何引导视觉语言模型的测试时情绪个性化"
paper_digest_original_title: "Align-TAILOR: Aligning VLMs through Audio-Guided Test-Time Personalization for Fine-Grained Emotion Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.19677v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.19677v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.19677v1.pdf"
paper_digest_version_manifest_sha256: "2ab98f4d29d65d7479fe8f55be43975afbfc86e770ff4d10deccc88a19ba1685"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"method","id":"method.prompt-learning","label":"提示学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "测试时自适应"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "细粒度视频情绪因被试差异难以仅靠视觉文本对齐解决，本文用固定声学簇字典与视听一致性窗口选择辅助 AU 提示个性化，在 StressID 数据集与 BAH 数据集上提升 WAR 与 F1，但依赖源域字典覆盖与完整音频上下文且未验证流式开销。"
paper_digest_reader_sections: [{"heading":"细粒度视频情绪识别为何需要兼顾脸部动作与声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段个性化总体思路与声学字典在流程中的位置","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"源域预训练如何实现视觉语义与声学证据的后融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"测试时如何选出可信窗口并调整融合权重","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果在两种数据集划分下说明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"窗口选择、融合权重与字典粒度各自贡献多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署前提与复现清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada"],"name":"Muhammad Osama Zeeshan"},{"affiliations":["LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada"],"name":"Masoumeh Sharafi"},{"affiliations":["LIVIA, Dept. of Software and IT Engineering, ETS Montreal, Canada"],"name":"Alessandro Lameiras Koerich"},{"affiliations":["Inria, Université Côte d’Azur, Sophia Antipolis, France"],"name":"Francois Bremond"},{"affiliations":["LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada"],"name":"Marco Pedersoli"},{"affiliations":["LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada"],"name":"Eric Granger"}]
paper_digest_abstract_sha256: "ec44c50e28a4c830f2927e0b98f75a15d1a8e4117301dbab70069fd438b27417"
paper_digest_sidecars: {"citation.bib":{"sha256":"4218c3870028029182ace017a5fc9918d5c7029dc38162008cd1ffd52dd5adcf","url":"/audio-research-portal/client/papers/2026-12-15/2612-19677/citation.bib"},"citation.json":{"sha256":"d3b33f50bcec7052180a17a39ffdb728e2bab6d85a8cba92e9523e414f33fde6","url":"/audio-research-portal/client/papers/2026-12-15/2612-19677/citation.json"},"citation.ris":{"sha256":"e5c95ce45e7ac9c76e7ec37d6f1655668538542b8dcafa2845a99184bacef9b9","url":"/audio-research-portal/client/papers/2026-12-15/2612-19677/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"62238c19e645598d6953845ae8b8f3edd6cd3ea2b02c4e907d0fa1677ee452a3","url":"/audio-research-portal/client/papers/2026-12-15/2612-19677/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "07ff7b55aca5a1d9eb9bcc2043644e541c8494c39223af127f1a85991926ddb8"
paper_digest_api_reader_plan_sha256: "347f4b2abfe97f2d7a4d71ba1cac38a481c4f57dce65941f370c149ccad0ccb5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c0eab1612184b8b4e3f7152d840f50719fe212a1a6a8840c25b44c6b51f124fb"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e9d94f70d4d8952eb00576eb114273bbbc038a7b072e1869a8fef7be509d7a40"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6e97de9c44d4a519c9f89ef60a06404f755892877ce7b0383b7b1173e268013a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5d90707cf6311d341eb5aec3682165aac0bcfb40ab9e42b91e187f649f0fa5b2"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 声学簇字典如何引导视觉语言模型的测试时情绪个性化

> 英文题目：*[Align-TAILOR: Aligning VLMs through Audio-Guided Test-Time Personalization for Fine-Grained Emotion Recognition](https://arxiv.org/abs/2612.19677v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)；[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 8.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Muhammad Osama Zeeshan：LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada
- Masoumeh Sharafi：LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada
- Alessandro Lameiras Koerich：LIVIA, Dept. of Software and IT Engineering, ETS Montreal, Canada
- Francois Bremond：Inria, Université Côte d’Azur, Sophia Antipolis, France
- Marco Pedersoli：LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada
- Eric Granger：LIVIA, ILLS, Dept. of Systems Engineering, ETS Montreal, Canada

## 📌 核心摘要

**问题与瓶颈：** 输入为一段人脸视频帧序列与同步采集的语音波形，输出为细粒度情感类别。现有视觉语言模型路线主要做视觉与文本对齐，把音频当通用向量直接拼接或用大音频编码器建模，在表情微弱、模糊或因人而异时不可靠。测试时个性化若只调视觉提示，则无法利用韵律、响度与嗓音质量等互补线索，也难以处理视觉与听觉可靠度随被试变化的问题。根本困难在于细粒度情感的面部与声音组合因人而异，全局融合与单一视觉自信度都难以定位真正可判读的短时片段，因而需要与被试自适应的选择与加权机制。

**核心思路与方法架构：** 相对最接近基线 CLIP-AUTT 的增量是增加模态专属声学字典与音频引导的选择加融合，保留冻结 CLIP 视觉与文本编码器。核心直觉是用源域可解释声学原型做检索与一致性校验，只在视听一致且视觉自信的窗口上做个性化，避免盲目融合噪声。沿单个目标视频看，波形由 OpenSMILE 提取 88 维 eGeMAPSv02 描述子并按源域均值方差标准化，再与已归一化簇原型算余弦相似度做检索，经按类平均聚合得到音频类概率。视觉侧把帧特征与动作单元（Action Unit, AU，指代眉眼口鼻局部肌肉动作的文本提示，用于细粒度视觉语义锚定）提示的文本嵌入比较并经轻量时序头得到视觉类概率，两路以 \(p=(1-\alpha)p_v+\alpha p_a\) 融合。推理时对滑窗算归一化熵与全视频音频预测的 Jensen-Shannon 散度并取最小分窗，StressID 上源域预训练用 40 帧时序窗而测试时选 16 帧窗口，只更新 AU 提示与被试专属修正 \(\delta_u\) 得到 \(\alpha_u=\sigma(\beta_s+\delta_u)\)，每个被试后重置。

**关键实验与核心代价：** 在 StressID 上，ALIGN-TAILOR-FT 的 WAR 为 76.0% 且 F1 为 70.4%，同设置视听 CLIP-AU 为 74.4% 且 69.0%。在 BAH 上，ALIGN-TAILOR-FT 的 WAR 为 70.0% 且 F1 为 59.4%，原文报告超过最强视听微调基线 1.4 个百分点 WAR 与 13.7 个百分点 F1。测试时个性化在 StressID 上达到 WAR 81.9% 且 F1 79.4%，同设置视听 CLIP-AUTT 为 80.9% 且 78.2%。在 BAH 上达到 WAR 72.7% 且 F1 70.2%，同设置视听 CLIP-AUTT 为 70.2% 且 42.0%。主导消融显示仅视觉熵选窗为 78.4% WAR 与 72.3% F1，加入视听一致性后变为 81.9% 与 79.4%。代价侧固定等权融合仅 72.7% 之外的 65.9% WAR 与 56.3% F1，同步局部音频选窗为 77.5% WAR 与 71.5% F1，均明显低于全视频音频引导的 81.9% 与 79.4%。

**适用边界与深读导览：** 结论成立于被试独立划分、源域统计标准化、CLIP 冻结与附录多种子复现条件下，其中 StressID 以 44 个被试为源域而以 10 个被试为目标，BAH 以 143 个被试为源域并保留 10 个未见被试。上述结论未覆盖短音频块丢失停顿与响度上下文时的退化，也未给出延迟与吞吐实测，因而不能外推到实时流式部署。深读应紧扣字典粒度为何优于单类原型、一致性选窗如何纠正视觉自信错误、被试自适应权重何时偏向音频三条线索对照消融与被试分表核对。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/osamazeeshan/Align-TAILOR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 细粒度视频情绪识别为何需要兼顾脸部动作与声音

视频情绪识别需要从脸部、声音与语言线索中捕捉低强度且模糊的细粒度状态，不同被试往往用不同面部肌肉组合与发声方式表达同一情绪。StressID 数据集包含 44 个源域被试与 10 个目标被试的同步视听记录，BAH 数据集包含 143 个源域被试与 10 个目标被试的野外记录，姿态、光照与录音条件变化更大。通用模型在未见被试上容易失效，因此需要在测试时利用无标注目标视频完成个性化。

近期视觉语言模型主要学习视觉与文本对齐，例如冻结 CLIP 视觉编码器与文本编码器，再用动作单元描述构成结构化文本提示，刻画面部肌肉激活。动作单元提供可解释的面部语义锚点，但当表情微弱或含糊时，仅靠视觉文本分支难以区分。韵律、响度、嗓音质量与停顿等声学线索能够补充唤醒度与紧张度信息，本文因此引入与动作单元并列的声学分支。

#### 从单模态对齐到声学结构先验

常见多模态做法是把声学向量与视觉表示拼接，或采用门控融合与跨注意力学习联合表示。这类做法容易让高维视觉向量主导分类器，或在小样本下学到不可靠的跨模态交互。直接把音频特征拼接到已有视觉文本模型的做法，在 BAH 数据集上甚至出现 F1 下滑，说明简单融合不能保证增益。声学簇字典把源域语音归纳为可复用原型，再经相似度到概率映射形成独立音频预测，为后融合提供结构化先验。

在源域预训练中，声学分支先用 OpenSMILE 提取 88 维韵律、频谱与嗓音质量描述子，并按源域统计量标准化，再用 HDBSCAN 发现自然声学簇并剔除低密度噪声样本。每簇内标准化向量平均并做归一化得到原型，按簇内多数标签赋予情绪类别，形成固定声学簇字典。输入音频与全部原型计算余弦相似，同类簇相似度平均得到类级音频得分，再转为音频概率，无需训练音频编码器或额外分类器。

#### 从通用预训练到被试个性化

视觉分支沿用冻结的 CLIP 视觉编码器与文本编码器，将视频帧与动作单元提示对比得到帧级相似，再经可学习时序头聚合并映射为视觉概率。视听概率经加权后融合训练，仅优化轻量视觉头与单个融合标量，源域融合权重经 S 形函数由该标量得到，并作为被试自适应融合的先验，声学字典与特征提取在全程保持固定。

测试时对目标视频划分重叠滑动窗口，每窗计算归一化预测熵衡量视觉不确定性，完整音频一次通过字典得到片段级预测，再以归一化詹森香农散度衡量视听一致，两者加权选出最低得分窗口。选中窗口及其同步音频片段用于更新动作单元提示与轻量被试修正量，每位被试结束后模型重置为源域初始状态，从而保留源域多模态先验。

执行上 StressID 数据集原始视频为 5 帧每秒，采样为 1 帧每秒，源域训练用 40 帧连续窗口，测试个性化用 16 帧窗口，BAH 数据集原始视频为 24 帧每秒且时长更长，源域与测试均用 100 帧窗口，窗口步长均为 1。训练时从每段视频随机抽取连续窗口并继承视频级标签，兼作时序增强，音频按 16 kHz 重采样，人脸按 224 × 224 归一化，所有运行固定种子 1999 并启用确定性执行。

评测采用加权平均召回 WAR 与 F1，方向均为越高越好，结果在每个数据集的 10 个未见目标被试上平均，而非把所有样本混池后一次计算。这种按被试平均的口径更能反映个性化是否对多数个体有效，但也会放大困难被试的影响。后续主表区分零样本、源域微调与测试时自适应三类策略，以及仅视觉与视听两种输入条件，以保证对照公平。

### 两阶段个性化总体思路与声学字典在流程中的位置

为理解音频分支如何嵌入整体流程，先看声学字典的四阶段构建过程，该图从左至右展示源域音频如何变为固定字典。该字典在后续源域预训练与测试时自适应中保持冻结，为视听后融合提供共享参照，读懂其输入输出有助于追踪后文张量形状变化。

![原论文 Figure 1：Modality-Specific Audio Dictionary.](/audio-research-portal/images/papers/2612.19677/figure-1-b1bfccd2dbd9c1e7.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：声学字典四阶段构建示意，源域音频经编码、聚类形成带类别标签的固定原型集合（原论文 Figure 1）。*

该示意左侧为源域被试音频 Sub-1 至 Sub-N 的波形，中间经加锁的 OpenSMILE 音频编码器输出特征表，示例行 A-1 至 A-N 与特征列 F-1 至 F-88 对应音高均值、能量、抖动与响度等可解释描述子。右侧经 HDBSCAN 聚类形成 \(K_1\) 至 \(K_k\) 簇，颜色区分不同簇，字典表记录每簇原型 \(d_k\) 与主导类别标签 \(l_k\)，箭头分别指向簇内源域样本汇总与原型计算及类别指派。

整体分为 ALIGN-TAILOR-FT 源域预训练与 ALIGN-TAILOR-TTA 测试时个性化两段。源域阶段用标注数据学习通用视听表示与融合权重先验，测试阶段对每个目标被试独立执行无监督自适应，仅更新 AU 提示与被试相关的融合修正量，其余编码器与字典保持冻结，并在该被试结束后重置为源域初始状态。

两分支预测经加权后融合得到 \(p^{av}_i = (1 - \alpha_s) p^v_i + \alpha_s p^a_i\)，其中 \(\alpha_s = \sigma(\beta_s)\) 为源域音频权重，\(\sigma\) 表示 S 形函数，\(\beta_s\) 为单个可学习标量。目标被试的权重改写为 \(\alpha_u = \sigma(\beta_s + \delta_u)\)，\(\delta_u\) 为轻量可学习修正量，使模型能够在保留源域先验的同时调整视觉与音频相对贡献。

### 源域预训练如何实现视觉语义与声学证据的后融合

源域预训练的视觉分支沿用冻结 CLIP 视觉与文本编码器，帧级视觉特征经轻量时序模块聚合后，与 AU 文本表示计算动作单元相似度，再经可学习视觉头 \(h_{\theta}\) 映射为 \(C\) 类视觉概率 \(p^v_i\)。音频分支不对原始波形训练大编码器，而是把标准化后的 88 维表示 \(z_i\) 与固定字典 \(D_a\) 计算余弦相似度 \(s^a_i = z_i D^{\top}_a\)，相似度按簇的主导类别分组平均得到类级得分 \(o^a_{i,c}\)，再经 SoftMax 得到音频概率 \(p^a_i\)。

下图给出源域预训练的双分支结构，上方为 AU 引导的视觉通路，下方为固定字典与相似度到概率映射构成的音频通路。该结构说明视觉概率与音频概率如何分别产生并在顶部加号处汇合，冻结与可训练边界也在图中用锁形标记区分，为理解损失梯度去向提供依据。

![原论文 Figure 2：Overview of ALIGN-TAILOR-FT. The AU-guided visual model uses frozen CLIP and a learnable temporal…](/audio-research-portal/images/papers/2612.19677/figure-2-0b7686fe6baf098a.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：源域预训练双分支结构，冻结视觉语义与固定声学字典经后融合接受监督损失约束（原论文 Figure 2）。*

该示意顶部 AU 提示表列出 \(AU_1\) 眉毛上扬与 \(AU_2\) 鼻部皱起等条目，经加锁文本编码器得到 AU 表示，中部源域被试视频人脸与音频波形分别进入加锁视觉与音频编码器。视觉侧经时序模块得到 \(s^v_i\) 与 \(p^v_i\)，音频侧经字典点积得到 \(s^a_{i,k}\)，再按类别分组、类内平均聚合与 SoftMax 得到 \(p^a_i\)，两概率在加号处按 \(\alpha_s\) 加权，损失记为 \(\mathcal{L}_{src}\)，仅视觉头与 \(\beta_s\) 参与梯度更新。

以 1 秒同步片段为例，音频经 16 kHz 重采样得到 16,000 个采样点，OpenSMILE 输出 1 个 88 维向量 \(x_i\)，经源域均值方差标准化为 \(z_i\) 并做 \(\ell_2\) 归一化。设字典含 \(K\) 个原型，\(D_a \in \mathbb{R}^{K \times 88}\)，一次矩阵乘法得到 \(K\) 维相似度，再按类平均与 SoftMax 得到 \(C\) 维音频概率。视觉侧在 StressID 数据集按 1 fps 采样抽取 40 帧窗口，经冻结编码器与时序聚合得到同维视觉概率，两者按 \(\alpha_s\) 融合后计算负对数似然，\(K\) 的具体取值由 HDBSCAN 在源域上发现，原文未给出固定数值。

### 测试时如何选出可信窗口并调整融合权重

目标被试的面部与发声习惯与源域存在差异，完整视频中并非每一秒都具判别性。方法先对无标注目标视频生成重叠滑动窗口 \(W_{i,m}\)，窗口长度在 StressID 数据集测试时取 16 帧，步长为 1，再用视觉预测熵与视听一致性挑选最具信息量的窗口及其同步音频段，仅用该区域完成个性化，避免噪声片段主导梯度。

下图展示测试时自适应的窗口排序与同步区域选择过程，中间灰框给出熵与散度数值的组合方式。该图同时标出被选中的人脸序列与对应音频段及其后续自适应路径，有助于区分完整音频指导排序与同步音频参与融合两种不同用途。

![原论文 Figure 3：Overview of ALIGN-TAILOR-TTA.](/audio-research-portal/images/papers/2612.19677/figure-3-92d54b36624013e4.png)

*论文图 3：测试时窗口排序与同步区域自适应示意，完整音频指导排序而同步段参与融合（原论文 Figure 3）。*

该示意左侧目标被试视频与完整波形分别进入加锁视觉与音频编码器，上方 AU 提示处于可更新状态。中间视觉滑动窗口时序模块输出各窗口视觉概率，灰框内左侧一列为归一化熵 \(H^v_{i,m}\)，示例含 0.75 与 0.55 等取值，右侧两列为视听一致性与合计得分，示例含 0.4 与 1.15 等取值，其中 0.83 为加权后选中窗口的得分。绿色框内同一时间区间的人脸与波形经时序模块与 \(h_{\theta}\) 得到 \(p^{v,\ast}_i\)，同步音频经相似度到概率映射得到 \(p^{a,\ast}_i\)，两者按 \(\alpha_u\) 融合后计算熵损失 \(\mathcal{L}_{tta}\)。

推理部署采用按被试分集的片段式执行方式，目标视频按顺序以批大小 1 逐个处理，允许单个视频即可完成自适应。完整音频仅经 OpenSMILE、固定字典与映射处理一次得到片段级音频预测，用于指导各候选视觉窗口排序，而同步音频块仅在选中后参与融合。每个被试结束后模型重置为源域初始状态，CLIP 编码器、时序模块之外的其余部件与字典在测试时保持冻结，仅 AU 提示与 \(\delta_u\) 更新。StressID 数据集源域预训练取 40 连续帧，BAH 数据集取 100 连续帧，人脸统一缩放到 224 × 224 并按 CLIP 统计量归一化。

### 主结果在两种数据集划分下说明了什么

评测在 StressID 数据集与 BAH 数据集各自的 10 个未见目标被试上进行，指标 WAR 与 F1 方向均为越高越好，数值以百分比报告并在被试间平均。为保证公平，已有测试时自适应基线在引入音频时采用与本文相同的 OpenSMILE 特征提取器，并把声学特征与视觉表示拼接后融合，避免编码器能力差异主导结论。

下面精简表仅复现原文表 1 中的零样本一行，用于校准指标方向与量纲，完整多行对照的数值差异见本节正文叙述。该表列出 StressID 数据集与 BAH 数据集的 WAR 与 F1，方向均为越高越好，原文完整 Table 1（本精简表未列出）包含其余视觉与视听基线。

| Setting | Method | StressID WAR ↑ | F1 ↑ | BAH WAR ↑ | F1 ↑ |
| --- | --- | --- | --- | --- | --- |
| ZS | CLIP-ViT-B/32 [28] | 60.4 | 34.8 | 39.5 | 28.1 |

该精简表显示零样本 CLIP-ViT-B/32 在 StressID 数据集取得 60.4% WAR 与 34.8% F1，在 BAH 数据集取得 39.5% WAR 与 28.1% F1，说明跨被试直接迁移难度较大。正文叙述的完整对照中，ALIGN-TAILOR-FT 在 StressID 数据集取得 76.0% WAR 与 70.4% F1，在 BAH 数据集取得 70.0% WAR 与 59.4% F1，较视听 CLIP-AU 分别高 1.6 与 1.4 个百分点及 1.4 与 13.7 个百分点。反例是直接把音频拼接到 CLIP-AU 在 BAH 数据集仅使 WAR 从 68.3% 变为 68.6%，而 F1 从 40.3% 降至 40.0%，表明简单拼接不能稳定提升类别均衡性。

测试时自适应阶段正文报告 ALIGN-TAILOR-TTA 在 StressID 数据集取得 81.9% WAR 与 79.4% F1，在 BAH 数据集取得 72.7% WAR 与 70.2% F1。同一叙述指出视听 CLIP-AUTT 在 BAH 数据集仅从仅视觉的 41.1% 变为 42.0% F1，而本文方法达到 70.2%，差异主要来自声学簇字典对信息窗口选择与被试相关权重调整的引导，而非单纯增加输入通道。5 随机种子复测显示源域预训练平均 74.6% WAR 与 69.1% F1，测试时自适应平均 81.1% WAR 与 78.9% F1，配对检验报告双侧 \(p < 0.001\)。

### 窗口选择、融合权重与字典粒度各自贡献多少

消融在 StressID 数据集的 10 个目标被试平均上进行，保持除待验因素外的其余部件与超参不变，分别检验信息窗口选择、融合权重设置与声学字典构造方式。指标仍为 WAR 与 F1，方向越高越好，差值以百分点报告，不跨量纲相减。其中窗口消融固定被试自适应融合以隔离选择效应，融合消融固定视听一致性窗口以隔离权重效应，字典消融同时在预训练与自适应两段复测。

#### 提示调优与窗口选择的相对贡献

下面精简表复现原文表 3 右上部分的三行组合，分别对应 77.0% 与 72.0%、80.2% 与 74.1%、81.9% 与 79.4% 两列 WAR 与 F1。该对照用于比较仅调 AU 提示、侧重窗口选择与两者结合的差异，音频单独结果的完整行未在此列出，相关数值见正文转述。

| AU Win. | WAR | F1 |
| --- | --- | --- |
| ✓ | 77.0 | 72.0 |
| ✓ | 80.2 | 74.1 |
| ✓ ✓ | 81.9 | 79.4 |

该精简表内三行 WAR 从 77.0% 经 80.2% 升至 81.9%，F1 从 72.0% 经 74.1% 升至 79.4%，结合正文叙述可知窗口选择单项已强于仅调 AU 提示，两者结合进一步提升类别均衡性。正文另报告纯音频字典单独可达 71.5% WAR 与 66.2% F1，高于频谱图基线的 42.2% WAR 与 35.9% F1 及 EMO-TTA 的 47.9% WAR 与 42.1% F1，但该音频单独对照的完整行在原文完整 Table 3（本精简表未列出）中，此处仅转述正文数值。

下面精简表复现原文表 5 的窗口选择与融合权重两组消融，数值均为 10 个被试平均。该设计固定一组因素以隔离另一组效应，分别检验仅用视觉熵、加入视听一致性以及固定等权重、固定音频主导与被试自适应 3 种融合设置的差异。

| Component | Configuration | WAR | F1 |
| --- | --- | --- | --- |
|  | Visual entropy only | 78.4 | 72.3 |
| Window selection |  |  |  |
|  | Entropy + AV JS (Ours) | 81.9 | 79.4 |
|  | Fixed equal weights | 65.9 | 56.3 |
| Fusion weighting | Fixed audio-dominant | 77.9 | 73.5 |
|  | Subject-adaptive (Ours) | 81.9 | 79.4 |

该表显示仅用视觉熵选择窗口取得 78.4% WAR 与 72.3% F1，加入视听 JS 散度后升至 81.9% WAR 与 79.4% F1，表明跨模态一致性能够纠正视觉自信但与音频证据冲突的窗口。融合侧固定等权重仅得 65.9% WAR 与 56.3% F1，固定音频主导权重取视觉 0.28 与音频 0.72 时取得 77.9% WAR 与 73.5% F1，而被试自适应权重同样达到 81.9% WAR 与 79.4% F1，说明视觉与音频相对重要性随被试变化，固定比例难以兼顾。

#### 字典粒度与聚类超参

下面精简表复现原文表 6 的字典粒度对照，比较每类单个原型与 HDBSCAN 多原型字典在预训练与自适应两段的表现。该对照保持其余部件与预处理不变，差值直接反映保留类内多种发声模式是否带来增益，数值为 10 个被试平均。

| Method | Audio dictionary | WAR | F1 |
| --- | --- | --- | --- |
|  | Class-level prototypes | 73.3 | 67.8 |
| ALIGN-TAILOR-FT | HDBSCAN dictionary (Ours) | 76.0 | 70.4 |
|  | Improvement | +2.7 | +2.6 |
|  | Class-level prototypes | 76.2 | 75.0 |
| ALIGN-TAILOR-TTA | HDBSCAN dictionary (Ours) | 81.9 | 79.4 |
|  | Improvement | +5.7 | +4.4 |

该表显示预训练段类原型取得 73.3% WAR 与 67.8% F1，HDBSCAN 字典取得 76.0% WAR 与 70.4% F1，提升为 2.7 与 2.6 个百分点。自适应段类原型取得 76.2% WAR 与 75.0% F1，HDBSCAN 字典取得 81.9% WAR 与 79.4% F1，提升扩大至 5.7 与 4.4 个百分点，表明保留同一情绪内多种发声模式对测试时个性化更为关键，而非用单一均值抹平音高与响度差异。

下图为 StressID 数据集上 HDBSCAN 最小簇大小与最小样本数的灵敏度热力图，左右两子图分别报告 WAR 与 F1 在 10 个被试上的平均。该分析用于判断字典覆盖度与噪声剔除之间的折中，超参选择仅依据源域验证集，目标标签不参与，读图时需注意横纵轴条件与色条量纲。

![原论文 Figure 5：HDBSCAN hyperparameter analysis for audio dictionary construction on StressID.](/audio-research-portal/images/papers/2612.19677/figure-5-96f6202afabc8416.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 5）

*论文图 5：声学字典聚类超参灵敏度热力图，左右分别报告 WAR 与 F1 在被试间的平均（原论文 Figure 5）。*

左侧 WAR 子图横轴为最小样本数 1、2、3、5，纵轴为最小簇大小 3、5、7、10，右端色条标示 WAR（%）。极值出现在最小簇大小 5 与最小样本数 1 格取得 76.57%，而同行最小样本数 5 格仅 61.23%，同列最小簇大小 3 与最小样本数 1 格为 68.08%。右侧 F1 子图色条标示 F1（%），对应三格分别取得 68.55% 与 52.24% 与 64.50%，表明过小或过于保守的配置会因噪声过多或字典覆盖不足导致下降，中等配置更稳定。正文另报告同步音频块取得 77.5% WAR 与 71.5% F1，而视觉块加完整音频指导取得 81.9% WAR 与 79.4% F1，说明短音频块易丢失停顿与响度变化等长时上下文。

### 适用边界、部署前提与复现清单

方法假设源域声学簇在目标被试上仍具代表性，并把字典固定以保留可解释性与低训练开销。每段视频仅带单个情绪标签，随机窗口采样兼作时序增强，默认同一标签适用于各子窗口。完整音频指导保留停顿与响度变化等长时上下文，而同步短块仅在选中后参与融合，这一不对称设计是取得增益的前提，而非通用音频融合结论。

#### 适用前提与未验证边界

未验证范围包括野外强噪声、远场混响与遮挡下的稳定性，以及流式因果执行所需的前瞻延迟、吞吐与显存开销。评测仅报告 WAR 与 F1，未包含人工听测或神经代理质量分数，也未报告逐被试方差置信区间之外的失效案例分布。BAH 数据集测试窗口长度与 StressID 数据集测试细节不完全对称，跨数据集超参直接复用时需重新在源域验证集上选择。

字典粒度与窗口指导的消融进一步限定结论边界。用单类单原型替代 HDBSCAN 多簇字典时，源域预训练与测试个性化均出现下降，测试阶段下降更为明显，说明保留同一情绪内多种发声模式更为关键。用同步短音频块替代完整音频指导窗口选择时，性能同样回落，原因是短块易丢失停顿、响度起伏与频谱变化等长时线索，而完整音频能为每扇视觉窗口提供稳定参照。同步短块取得 77.5% WAR 与 71.5% F1，完整音频指导取得 81.9% WAR 与 79.4% F1，两者差距说明长时声学上下文不可省略。

#### 消融限定的解释范围

融合权重与随机种子分析说明自适应并非无条件增益。固定等权重取得 65.9% WAR 与 56.3% F1，固定音频主导权重取得 77.9% WAR 与 73.5% F1，均弱于被试自适应融合的 81.9% WAR 与 79.4% F1，表明视听相对重要性随个体变化，固定比例难以兼顾。5 个随机种子的重复显示测试个性化均值与波动分别为 81.1 ± 0.5% WAR 与 78.9 ± 0.5% F1，高于源域预训练均值，且配对检验显著，但个别困难被试仍明显低于平均，逐被试分布不可只看均值。

工程选型上源域阶段冻结 CLIP 视觉与文本编码器、OpenSMILE 编码器与声学字典，仅优化轻量视觉头与融合标量，测试阶段仅更新 AU 提示与被试修正量。复现需固定种子 1999 并启用确定性执行，按 16 kHz 重采样音频，按 224 × 224 归一化人脸。论文正文给出代码链接，本轮第三方核验显示当前可达，但不等同于作者官方权重与数据已公开，权重下载与数据获取方式原文未披露。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：波形统一重采样至 16 kHz；OpenSMILE eGeMAPS 输出 88 维描述子并用源域均值方差标准化；StressID 数据集源域预训练随机取 40 连续帧，测试时取 16 帧窗口步长 1；BAH 数据集源域预训练取 100 连续帧；人脸统一缩放到 224 × 224 并按 CLIP 统计量归一化；延迟与 RTF 原文未披露
- **训练与评测数据**：StressID 数据集 44 个源域被试用于训练，10 个目标被试用于个性化；BAH 数据集 143 个源域被试用于训练，10 个目标被试用于个性化；每段视频单个情绪标签，随机窗口采样兼作时序增强；总时长与去重细节原文未披露
- **算力与训练耗时**：PyTorch 2.2.0 加 CUDA 12.8，在 NVIDIA A100-SXM4-40 GB 上运行，固定种子 1999 并启用确定性执行；源域预训练批大小 8，测试时按被试以批大小 1 顺序处理并在每被试后重置；整批耗时与单条时延原文未披露
- **核心超参数与配置**：AdamW 优化器，学习率为 \(1 \times 10^{-3}\)，权重衰减为 \(1 \times 10^{-4}\)；源域仅优化轻量视觉头与单个融合标量，测试时仅更新 AU 提示与被试修正量；HDBSCAN 超参在源域验证集上选择，目标标签不参与；温度等缺值原文未披露
- **推理速度与部署开销**：按被试分集执行，单视频即可自适应，完整音频处理一次指导各候选窗口排序，选中同步段再融合；延迟、吞吐、显存与参数量原文未披露
- **开源产物与协议状态**：论文正文给出 <https://github.com/osamazeeshan/Align-TAILOR> 链接，本轮第三方核验显示当前可达，但第三方可达不等同于作者官方开源确认；权重提供与数据下载方式原文未披露，复现需按论文描述自行准备视听数据与依赖
- **附录与补充材料要点**：所见附录概括 eGeMAPS 88 参数分组与统计泛函，声学字典构造算法与 HDBSCAN 超参灵敏度，StressID 数据集与 BAH 数据集被试编号及人脸与音频预处理细节，同步与完整音频指导对照及多随机种子稳定性

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.19677v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BAH 上本文 TTA 以 72.7% WAR 与 70.2% F1 超越同设置视听 CLIP-AUTT 的 70.2% 与 42.0%，F1 提升 28.2 个百分点且 FT 亦领先。

- 核心优势：直接消融显示熵加视听 JS 选窗达 81.9% WAR 与 79.4% F1，较仅视觉熵 78.4% 与 72.3% 明显提升，且 HDBSCAN 字典优于单类原型。

- 核心优势：音频分支单独达 71.5% WAR 与 66.2% F1，高于谱图基线 42.2% 与 35.9% 及 EMO-TTA 的 47.9% 与 42.1%，支撑字典有效性。

- 主要短板：表 1 视听 T3AL 的 BAH WAR 为 65.3% 而附录表 9 同方法平均为 69.3%，存在字面算术出入且原文未解释，被试编号不可跨表混用。

- 主要短板：选择分权重 λ_a 取值、归一化 epsilon、HDBSCAN 最终取值与名义总可训练参数量均未说明，关键复现配置缺失较多。

- 主要短板：全视频音频引导达 81.9% 与 79.4% 而同步局部块仅 77.5% 与 71.5%，依赖完整视频上下文且无延迟吞吐实测，不可外推流式部署。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
