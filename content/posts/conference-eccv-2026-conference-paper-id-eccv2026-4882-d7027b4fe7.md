---
title: "Beyond Time Shifts: Adapting Omni-LLM as a Reference-Free Evaluator for Generative Audio-Visual Models"
date: 2026-12-09
draft: false
description: "论文针对生成式音视频同步评估中结构正确性假设失效与相对标注和绝对分值之间的矛盾，提出以真实生成失败构建的 SynthSync 数据集、连续投影的评分型全模态大模型与实值组相对策略优化，并以人类偏好对齐与跨模型榜单验证其有效性与代价。"
tags: ["基准测试", "数据集", "可验证奖励强化学习", "音画同步"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从相对偏好到绝对分值：面向生成式音视频同步的无参考评估"
paper_digest_original_title: "Beyond Time Shifts: Adapting Omni-LLM as a Reference-Free Evaluator for Generative Audio-Visual Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4882"
paper_digest_workbench_source_sha256: "69e46631e16e67e684ae34b8d4e14559de6466cfc4f3e86233bd15175ed29859"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4882"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7843.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音画同步"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对生成式音视频同步评估中结构正确性假设失效与相对标注和绝对分值之间的矛盾，提出以真实生成失败构建的 SynthSync 数据集、连续投影的评分型全模态大模型与实值组相对策略优化，并以人类偏好对齐与跨模型榜单验证其有效性与代价。"
paper_digest_reader_sections: [{"heading":"生成式音视频同步为何不能只看时间偏移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从相对偏好到绝对分值的三阶段框架总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"连续评分头与两阶段拓扑对齐如何工作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"人类偏好对齐与新榜单上的模型分层","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"评分表示与奖励设计消融揭示的取舍","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Zhejiang University, Hangzhou, China","IROOTECH TECHNOLOGY, China"],"name":"Yijie Qian"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong, China"],"name":"Juncheng Wang"},{"affiliations":["IROOTECH TECHNOLOGY, China","Wolf 1069 b Lab, Sany Group, China"],"name":"Chao Xu"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong, China"],"name":"Huihan Wang"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yuxiang Feng"},{"affiliations":["IROOTECH TECHNOLOGY, China","Wolf 1069 b Lab, Sany Group, China"],"name":"Yang Liu"},{"affiliations":["IROOTECH TECHNOLOGY, China","Wolf 1069 b Lab, Sany Group, China"],"name":"Baigui Sun"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yong Liu"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong, China"],"name":"Shujun Wang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b55e8f6aadc7570b1495e5a794c2269cf3d01d3c4a551a7c4eb1a8f4f62c41df","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7027b4fe7c871211f20fc1d/citation.bib"},"citation.json":{"sha256":"2c2bdc070fb759383169bfee218837acf1ed99ea242c78aa96102f6bcda2374e","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7027b4fe7c871211f20fc1d/citation.json"},"citation.ris":{"sha256":"8ef3fddbab524cc3c2917b89152cc37a73028f067b6c4b676b81f0b1bfbae3b4","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7027b4fe7c871211f20fc1d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e3c9e7d6f168def0d339a7609c9a0fae569e2300ec3100cc356e68e3db700ece","url":"/audio-research-portal/client/papers/2026-12-09/conference-d7027b4fe7c871211f20fc1d/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4882"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4882"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7843.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4164394f2303ea4b9972a0dafc7df807fc18673487febf862a2afdd5b5c90fa7"
paper_digest_api_reader_plan_sha256: "7361564d0097ffc2d3446f351511e502652d3a78fe0571ca1dea73c7c2fc979b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9e25a07b1950a95ecf1aeb2553b15ea936d7087737ef7690c212eeafa77d7635"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6ce6c04e5ff3155e1b9b3c614fb84e82e612da4662d47f4ea6c79739dc56d815"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0a74c2d77e417e97e3e10bff0ea1069a96b5d820a9342aacc43f7b96b00987f0"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "04227af513a83e32a314d588a0aa4d402d6bb962437fe6c0160be57e1bc69870"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-synchronization","label":"音画同步"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "0ba89e22669e2f8e35cfae050eb521cd5e1f66ba7783b7766ed11aa90abed64c"
paper_digest_publication_view_derivation_sha256: "2ea745da87732cbc33c8dd26064b64ce0675e39b7bb40e47a0d27421351a6cb4"
paper_digest_publication_view_article_sha256: "8e5a4eaec5030ac89c04591ee6dc182f4eafc7cff306630fe348294c6ca8dcf3"
---

# 📄 从相对偏好到绝对分值：面向生成式音视频同步的无参考评估

> 英文题目：*Beyond Time Shifts: Adapting Omni-LLM as a Reference-Free Evaluator for Generative Audio-Visual Models*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4882`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4882) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7843.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation) → [音画同步](/audio-research-portal/papers/?concept=task.av-synchronization)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yijie Qian：Zhejiang University, Hangzhou, China；IROOTECH TECHNOLOGY, China
- Juncheng Wang：The Hong Kong Polytechnic University, Hong Kong, China
- Chao Xu：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Huihan Wang：The Hong Kong Polytechnic University, Hong Kong, China
- Yuxiang Feng：Zhejiang University, Hangzhou, China
- Yang Liu：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Baigui Sun：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Yong Liu：Zhejiang University, Hangzhou, China
- Shujun Wang：The Hong Kong Polytechnic University, Hong Kong, China

## 📌 核心摘要

**问题与瓶颈：** 输入为一段真实视觉流 v 与一段生成音频 a，输出为刻画两者因果语义同步程度的连续标量。现有 SyncNet、PEAVS、AlignNet、AV-Align 与对比相似度路线隐含结构正确假设，只把同步归结为整体时间偏移或稀疏瞬态事件匹配。当生成输出出现语义幻觉、非对称缺失与时间弥散事件时，例如塑料杯落地配玻璃碎裂声、可视狗吠缺失对应音频、流水声调未随液面变化，这类方法仍做低层信号相关，无法判断视觉事件是否应产生物理一致的声音。

**核心思路与方法架构：** 与最接近的离散文本打分 LLM-as-Judge 基线的实质增量是彻底绕开词表解码，从隐变量流形直接回归标量，并以成对偏好蒸馏出跨锚点可比的绝对尺度，再以强化学习约束全局列表拓扑。沿单条样本看，5 s 时长、140×140 分辨率、12 FPS 帧率的视频与候选音频一同送入 Qwen2.5-Omni-3B 骨干，模型在多模态上下文中输出持久推理标记 [SCORE]，其末层隐表示 hscore 经专用 MLP 投影为标量 s，推理时无需参考音频即可独立打分。训练分两阶段，先以 Bradley-Terry-Luce 目标优化相对 margins 并按胜率聚合的全局排序距离组织课程，再把确定性输出重参数化为高斯策略均值做列表探索，直接优化整个候选分布的结构一致性。

**关键实验与核心代价：** 在 SynthSync 基准上，本文完整方法 NDCG 为 0.9435，高于最强可比基线 JavisScore 的 0.9284；Pair Acc 为 72.38，高于 JavisScore 的 69.36；Top-1 Acc 为 61.40，高于 VQ-Insight 的 52.80；Kendall τ 为 0.4899，高于去强化版本的 0.4515。同一表内 Bottom-1 Acc 为 55.00，低于 VQ-Insight 的 62.80，是唯一未领先的列，原文亦承认该点。真值来自专家成对比较，未采用 MOS 或 UTMOS、DNSMOS、NISQA 等代理指标，也未报告人工 MOS 听测。关键消融显示连续排序明显优于回归与文本解码，对偶奖励兼顾局部与全局，而纯列表奖励使 Kendall τ 下降 5.5% 并拖累成对精度，中间探索方差取得探索与稳定的平衡，但强化后训练带来额外采样与优化开销。

**适用边界与深读导览：** 结论成立前提是固定视觉锚点下的 V2A 生成失败分布、专家相对判断可传递为全局序，以及 5 s 短片段评估设置，未覆盖长时叙事、实时流式部署与端侧成本，也未验证训练域外物理场景的稳定性。欲深究连续头设计、课程采样与 R-GRPO 目标推导可查阅下文方法概述与架构对应公式说明，欲核对主榜单、分数表示消融与奖励消融可查阅下文实验结果两张精选表格及对图 3 与图 5 的辨析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 生成式音视频同步为何不能只看时间偏移

新一代音视频生成模型正从视觉合成器转向世界模拟器，代表系统包括 Sora-2、 Veo-3 与 Seedance-2 等。单模态逼真度不断提升，但跨模态事件能否合拍依然脆弱。论文把跨模态同步看作世界动态与因果是否自洽的可观测代理，不仅关乎感知真实感，更能反映模型是否学到了动作与声音在现实中的对应关系。只有理解动作如何引发声音，才能判断生成内容是否真正掌握物理因果。跨模态事件的错位往往比单模态瑕疵更能暴露模型对世界规律的误解。

#### 结构正确性假设的局限

已有评估多建立在结构正确性假设之上，即默认音视频内容取自现实、语义已经匹配，只需估计整体偏移或稀疏瞬态的对齐。起始点同步准确率、跨模态对比相似度与偏移检测分数都属于这一思路，依赖唇动闭合或打击类起始点等清晰事件。这种假设把同步简化为时间平移，忽略了生成内容可能在语义层面已经出错，因而难以应对真实生成失败。这使得模型看似对齐良好，实则未理解物理因果。

具体而言，同步网络主要通过语音与唇动的全局偏移判断对齐，知觉同步分数虽加强感知建模，实际仍常被单模态保真度量主导，未显式刻画跨模态时间依赖。对齐网络面向人体动作与音频设计，难以迁移到开放域场景。基于图像绑定的跨模态编码器强调全局压缩对应，更关注粗粒度语义相近，而非细粒度因果时序。以起始点或事件匹配形式化同步的方法，则不适合流水、火焰等渐进连续现象，因为这类同步是逐渐展开而非集中于孤立时刻。这解释了为何传统分数常与人类感知相悖。

这种失配在开放域长尾场景中尤为突出，背景混响、遮挡声源与剪辑破坏都会干扰低层匹配，却不改变人类对因果是否成立的判断。因此，论文主张评估应转向视觉锚定的因果感知，而非停留于信号相关。只有捕捉动作与声音之间的生成关系，才能区分真正的同步与偶然的数值接近。这为引入人类偏好作为真值奠定了基础。

#### 非线性失败的具体形态

与人工前后平移不同，现代生成输出的失败常呈非线性拓扑。第一类是结构幻觉，例如塑料杯落在柔软地毯上却配以玻璃碎裂般尖锐声响，高尔夫挥杆的击球声在语义与物理质感上与视觉不符。第二类是非对称因果缺失，例如视觉动作暗示应有声音却完全缺席，犬吠动作清晰而后半段没有对应音频。第三类是时间弥散事件，例如连续倒水没有明确起始点，声学音高本应随液面动态上升，实际却保持不变。流水与爆炸等连续过程更难用孤立事件刻画，传统检测容易失效。

为保证标注一致，论文以同一视觉流为固定因果锚点，要求标注人比较不同候选音频与该锚点的匹配程度，而非孤立打分。多模型生成天然呈现复杂失败谱系，覆盖语义幻觉、时间弥散与因果缺失。由此统计每路候选的胜率并聚合排序，可导出全局序关系，为连续建模提供可运算的拓扑依据，避免无参照打分带来的极大方差。

为帮助理解这类失败，下图上半部分并置视频帧与二维频谱，下半部分给出本文的三步解决思路。阅读时可先关注上排左右两个案例的虚框标注与文字说明，再沿下排从左到右查看数据集示意、评分结构与强化后训练三块之间的数据流向与衔接关系，以便把握从真实失败采样到连续分数输出的完整链条。

[![原论文 Figure 1：Upper row: Two Veo-3.1 \[18\]-generated audio-video samples with evident mismatches between visual…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2407e1d086b5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2407e1d086b5/figure-1.png)

*论文图 1：生成失败示例与三阶段评估流水线：高尔夫击球与犬吠案例揭示结构幻觉与非对称缺失（原论文 Figure 1）。*

图中左上高尔夫条带多处标注不同步，仅一处标注同步，右上犬吠条带前段有声而后段视觉吠叫无声，两个案例均由 Veo-3.1 生成。下排左侧为真实视频拼贴构成的数据集示意，中间为视频、音频与问题 3 路输入经全模态大模型到达评分头，右侧为预训练模型经高斯策略多次采样做强化后训练。该图说明评估必须从信号偏移转向以视觉为依据的因果语义，而这需要人类认知作为真值来源。

#### 相对判断与绝对度量的矛盾

由于生成失真高度逼真，普通规则难以区分细微结构违反与整体质量差异，专家人类偏好成为必要判据。这带来方法上的矛盾：面对复杂生成错误，标注人更易做出相对比较，判断同一视觉锚点下哪一路音频更合拍，而可部署的评估度量必须面向单个视频音频对，给出无参照的连续绝对分数。若直接标注绝对分数，则缺乏参照而方差极大，难以形成稳定真值。

若沿用语言模型输出好坏等离散类别，细粒度时间与语义差异难以映射到宽泛词汇，必然引入量化伪影与词汇偏置。论文因此绕开词元解码，在多模态上下文中引入持续推理标记，以其最终隐表示经多层感知机投影为标量，使评估器成为完全可微的连续映射，专用于相对连续尺度优化。这种设计剥离语言生成的随机性，只保留与同步相关的尺度信息。

论文据此提出三步递进：先以同一视觉锚点组织多路生成并收集两两偏好，形成可运算的偏序结构；再把全模态大模型的离散语言头替换为连续投影头，直接从隐状态输出标量，避免离散分桶带来的量化偏差；最后用面向整组分布的强化策略优化全局拓扑，使绝对分数在不同锚点间保持可比。这一思路把评估从低层信号相关推进到物理因果层面，为后续基准建设与奖励建模提供基础，并推动评估从相关性走向因果性。

### 从相对偏好到绝对分值的三阶段框架总览

论文的核心矛盾在于标注与部署的需求相反。人类面对严重幻觉的生成结果，直接打绝对分极不稳定，更习惯在同一视频锚定下比较两个音频哪一个更合拍。而实际部署的评估器必须是无参考的，看到单个视频音频对就能输出连续绝对分。方法设计围绕如何把相对判断蒸馏为全局一致的连续度量。

整体流程分为 3 段。第一段构建 SynthSync 数据引擎，对同一真实视频调用多个视频转音频模型生成候选池，再收集人类两两偏好，形成严格可操作的偏序。第二段把全模态大模型改造为无参考连续评分器，绕开离散词表。第三段用强化学习把局部成对边界扩展为全局列表分布一致性。

下图把四块内容放在同一版面，阅读时建议按顺时针理解数据如何变成分数。左上为数据引擎，右上为评分结构，左下为偏好对齐目标，右下为强化拓扑保持。箭头方向表示从视频输入到音频候选，再到人类判断，最后到模型优化的因果链。

[![原论文 Figure 2：Overview of our framework for audio-video synchronization evaluation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2407e1d086b5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2407e1d086b5/figure-2.png)

*论文图 2：四分块框架总览：数据引擎、评分结构、成对偏好对齐与列表分布强化的衔接关系（原论文 Figure 2）。*

像素中左上显示真实视频库抽出视频输入，同时送入多个预训练视频转音频模型得到多个音频，再经两两组合形成待比较问题。右上显示视频音频问题 3 路进入全模态大模型，隐状态经评分头输出标量，语言解码支路被旁置。左下显示同一视频下两个音频分别打分后求差，右下显示同一视频下全部候选经多轨扰动后与人类偏序计算奖励。该版面把相对标注与绝对输出的鸿沟可视化。

为固定同一视频锚定下的候选多样性，论文选用 10 个前沿视频转音频基础模型，覆盖不同架构与训练路线。下表列出全部 10 个模型的名称与文献编号，阅读时可将其视为候选池的来源集合，而非待评的生成模型榜单。

| AudioX [57] | FoleyCrafter [80] |
| --- | --- |
| CAFA [1] | FoleyControl [52] |
| HunYuanFoley [6] | LoVA [9] |
| MelQCD [66] | MMAudio [8] |
| Selva [33] | VTA-LDM [26] |

该候选集合的意义在于用多模型生成自然涌现结构混乱，而非人工前后平移真值音频。不同模型对同一视觉会产生语义幻觉、时间弥散与因果遗漏等互补失败，从而支撑后续按胜率排序与课程学习。源视频仅取自已有数据集的测试划分，并经人工过滤遮挡与混杂背景，以保证视觉锚定本身符合物理因果。

### 连续评分头与两阶段拓扑对齐如何工作

#### 绕开词表的标量投影与参考无关推理

推理时模型只见一个视频音频对。论文不让模型生成好或差等离散词，而是强制在多模态上下文中插入一个持久的评分标记，取其对应的最终隐表示，经多层感知机投影为实数。记视频为 \(v\)，候选音频为 \(a\)，隐表示为 \(h\)，则分数为该投影的输出。这一设计剥离了语言采样的随机性，使评估器成为完全可微的连续映射。

离散词表会带来量化伪影与词汇偏置，细微的时间与音色差异难以映射到几个固定档位。连续隐流形保留了全模态大模型已有的结构知识，又只优化相对排序所需的尺度。部署时无需任何参考音频或第二候选，直接输出绝对标量即可跨视频比较。

#### 成对排序预热与课程退火

训练目标与监督信号存在优化间隙，模型输出绝对标量，真值只有相对边界。论文放弃均方回归，改用 Bradley-Terry-Luce 形式，只优化同一视频下胜者与败者分差经对数几率函数后的似然。所有视频共享同一个评分函数，因此在各自锚定内拟合全部边距后，会涌现全局一致的隐式价值空间。

为稳定优化，论文按经验胜率先为同一视频的候选排出全局顺序，再按顺序距离组织课程。初期只采样差距大的组合，例如第一名对比第 9 名，保证梯度方向明确。随着阈值退火，逐步加入第 5 名对比第 6 名等细粒度比较，持续打磨知觉边界。这种由粗到细的展开避免了方差巨大的生成误差一次性冲击优化。

#### 高斯策略与组内相对优势

成对学习只能保证局部边距，无法保证全局传递性。论文把确定性标量重参数化为高斯策略的均值，方差提供探索所需的随机性。对同一视频，先由当前评估器给出全部候选的基础分，再并行扰动出多条执行轨迹，直接在连续域展开状态空间，绕开自回归解码约束。

奖励面向整个列表的分布，而非单个边。论文称其包含结构衰减、单调拓扑顺序与极端目标界定三重视角，取值在 0 到 1 之间，用于衡量预测序列与真值全局排序的结构一致性。优势通过组内相对归一计算，无需独立的价值评估模型，再经截断替代损失与散度惩罚约束更新步长，使宏观结构与微观顺序相互支撑。

### 人类偏好对齐与新榜单上的模型分层

评测协议与公平性需要先说清。训练与评测都在 SynthSync 上进行，指标同时考察累积增益与秩相关。累积增益用 NDCG 与 MRR，相关性用 Kendall 与 Spearman，判别能力用 Top-1 准确率、Bottom-1 准确率与两两准确率。方向均为越高越好。标注来自 20 位专家分 3 组独立完成的两两比较，按胜率汇总为全局排序，总标注量约为 306,000 条。输入统一为 5 s 时长与固定分辨率，底座为 3B 规模。

下表展示抽取矩阵可呈现的主结果前段，包含现成全模态大模型在零样本下的表现。表头在抽取中存在合并，首列实际混入方法名与首个指标值，阅读时应按七列对应 NDCG、MRR、Kendall、Spearman、Top-1、Bottom-1 与两两准确率。数值越大表示排序与人类越一致，相关系数接近零则表示几乎无判别力。

| Cumulative Gain Method NDCG | MRR | Kendall Spearman Top-1 Acc. Bottom-1 Acc. | Correlation |  | Confusion | Pair-wise Pair Acc. |
| --- | --- | --- | --- | --- | --- | --- |
| Off-the-shelf Omni-LLM |  |  |  |  |  |  |
| QWen-2.5 3B [74] (baseline) 0.8531 | 0.5314 | -0.0059 | -0.0135 | 28.20 | 10.00 | 51.02 |
| QWen-2.5 7B [74] 0.8718 | 0.4911 | 0.0716 | 0.0921 | 24.60 | 21.80 | 57.09 |
| QWen-3 30BA3B [75] 0.8831 | 0.5359 | 0.1667 | 0.1991 | 28.80 | 32.20 | 61.39 |
| Gemini-2.5 flash [19] 0.8693 | 0.3264 | 0.0884 | 0.1229 | 6.60 | 22.60 | 61.43 |
| Gemini-3 flash [20] 0.9225 | 0.7235 | 0.3536 | 0.4001 | 53.20 | 47.80 | 63.20 |
| non-LLM Methods |  |  |  |  |  |  |
| [ ] |  |  |  |  |  |  |

上表仅为原文完整 Table 2 的前段，抽取矩阵在非语言模型方法处截断。原文完整 Table 2（本精简表未列出）还包含传统同步指标、显式训练的评估器与完整方法行。其中去强化版本与完整方法的 NDCG 分别为 0.9353 和 0.9435，两两准确率分别为 71.07% 和 72.38%，Top-1 准确率分别为 55.80% 和 61.40%。原文指出直接列表优化使 Top-1 准确率提升 5.6 个百分点，完整方法在累积增益与秩相关上占优，而 VQ-Insight 仅在 Bottom-1 上略领先。

为观察强化阶段是否稳定，下图给出验证集上六项指标随轮次的变化。导读时可先看横轴均为 0 至 100 轮，纵轴为各指标取值，再比较 6 个子图的上升幅度与波动大小。需注意该图顶部像素中另有两行表格数值，它们属于同页独立的 Table 2，而非该图曲线的数据行。

[![原论文 Figure 3：Learning curves on the validation set during the reinforcement learning phase.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/08b33538b7f4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/08b33538b7f4/figure-3.png)

> **图片来源：** 原论文 PDF 第 11 页，本文讨论 Figure 3（完整原页）。

*论文图 3：强化阶段验证集上六项指标随训练轮次的变化曲线（原论文 Figure 3）。*

像素显示 6 个子图从左到右依次为 NDCG、MRR、Kendall、Spearman、Top-1 与两两准确率，浅色细线为原始轨迹，深色粗线为平滑趋势。NDCG 从约 0.935 缓升至 0.941，MRR 在 0.74 至 0.76 区间波动上行，Kendall 从约 0.45 升至 0.48，Spearman 从约 0.535 升至 0.573，Top-1 与两两准确率亦呈先升后稳，整体呈上升后趋平的稳定优化形态。

为检验评估器能否区分前沿生成模型，论文另建含 185 条提示的 SyncBench，覆盖人类活动、自然声、车辆、音乐与其他声音 5 类。下图左侧为本方法给出的 6 模型条形，右侧为传统评估器的对照。导读时可先看顶部图例的模型顺序，再对比左侧条形长度排序与右侧 4 个小图柱高排序是否一致。

[![原论文 Figure 5：Evaluation leaderboard of state-of-the-art AV-Gen models on SyncBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/56ca096813e1/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/56ca096813e1/figure-5.png)

> **图片来源：** 原论文 PDF 第 12 页，本文讨论 Figure 5（完整原页；图注未完整抽取，以原页为准）。

*论文图 5：六个前沿音视频生成模型在新榜单上的分层与传统指标的波动对照（原论文 Figure 5）。*

像素显示左侧本方法条形从上到下依次约为 7.89、7.31、6.10、5.26、4.88 与 0.8，闭源领先系统居前，开源模型居后，分层清晰。右侧传统指标小图中，AV-Align、JavisScore 与 DeSync 的柱高顺序多次反转，部分把领先模型排低、把落后模型排高，与人类共识相悖。该对照说明只看低层信号匹配会惩罚真正理解物理的模型，而连续对齐后的度量更贴近因果语义。

### 评分表示与奖励设计消融揭示的取舍

#### 为何标量排序优于文本解码与回归

第一组消融比较 4 种分数参数化。下表列出标量回归、自回归生成分数字符串、最小化数字概率分布散度与本文标量排序在 4 个指标上的结果。阅读时注意前三者都试图把判断装入刚性界或离散词表，只有最后一种直接优化相对拓扑顺序。表头五列依次为方法、NDCG、Kendall、Pair-ACC 与 Top-1 ACC，数值越大表示与人类排序越一致。

| Score-Representation | NDCG | Kendall | Pair-ACC | Top-1 ACC |
| --- | --- | --- | --- | --- |
| Scalar Regression | 0.8843 | 0.1628 | 58.84 | 19.41 |
| Score as Text-CE | 0.8817 | 0.1141 | 56.19 | 27.03 |
| Score as Text-KL | 0.8787 | 0.1324 | 56.94 | 22.44 |
| Scalar Ranking | 0.9353 | 0.4515 | 71.07 | 55.80 |

数据显示文本解码与标量回归的 Kendall 均不高于 0.1628，Top-1 准确率低于 28%。标量排序的 NDCG 为 0.9353，Kendall 为 0.4515，两两准确率为 71.07%，Top-1 准确率为 55.80%。该结果说明量化与分档会引入严重损失，而保留连续相对顺序才能分辨细微同步差异。

#### 双重奖励与探索方差的平衡

第二组消融考察强化后训练的奖励构成。下表以偏好对齐后的模型为起点，比较只用成对奖励、只用列表奖励与两者结合的双重奖励。阅读时可把成对奖励理解为维护局部顺序，列表奖励理解为维护整体分布，双重奖励则要求两者同时成立。表头五列依次为奖励类型、NDCG、MRR、Kendall 与 Pair ACC (%)，括号内为相对起点的变化幅度。

| Reward | NDCG | MRR | Kendall | Pair ACC (%) |
| --- | --- | --- | --- | --- |
| PFT-baseline | 0.9353 | 0.7316 | 0.4515 | 71.16 |
| Pair Reward | 0.9396 (+0.5%) | 0.7584 (+3.7%) | 0.4700 (+4.1%) | 71.70 (+0.8%) |
| List Reward | 0.9339 (-0.2%) | 0.7371 (+0.8%) | 0.4267 (-5.5%) | 70.34 (-1.2%) |
| Dual Rewards | 0.9435 (+0.9%) | 0.7674 (+4.9%) | 0.4899 (+8.5%) | 72.38 (+1.7%) |

数据显示只用成对奖励有小幅全面提升，只用列表奖励反而使 Kendall 下降 5.5%，两两准确率下降 1.2%。双重奖励取得最优，MRR 相对提升 4.9%，Kendall 相对提升 8.5%，两两准确率达 72.38%。该对照说明仅做宏观分布优化难以维持细粒度顺序，只有与局部成对约束结合才能实现全局一致与局部准确的统一。

原文还报告高斯探索方差的敏感性。方差过小会限制探索范围，方差取 10.0 会引入过大噪声并破坏近端信任域。中间值在 NDCG 与两两准确率上同时达到峰值，说明探索广度与策略稳定性之间存在明确权衡。测试时最优候选选择实验进一步显示，本方法作为奖励时跨指标泛化最好，而传统指标常不如随机选择。

### 假设边界复现核对与工程选型建议

该方法的有效性建立在若干未被放宽的假设上。视觉锚定必须本身符合物理因果，源视频经过滤去除遮挡与混杂背景。若视觉本身含剪辑跳切或声源不可见，偏序真值会失去意义。评估只针对视频转音频与联合生成中的音频合拍，不直接覆盖纯视觉质量、美学或文本一致性。指标方向均为越高越好，但方差与置信区间未报告，也未做人工平均意见分对照，神经代理与人类听感的差距仍需谨慎看待。

复现核对需要区分三件事。代码权重数据是否公开方面，原文未给出可验证的下载说明，不能写成已公开。训练配置方面，底座、时长分辨率、批量、学习率、截断系数与散度系数已披露，但硬件型号与耗时未披露。运行方面，推理只需单个视频音频对输出一个标量，无需参考，但延迟吞吐与显存未披露，附录称含更多硬件与奖励细节，可作为复现起点。

若要在工程中选用该思路，可按 3 条经验推进。已有视频转音频失败样本时，优先复用多模型生成加两两偏好的数据引擎，而非人工时移。需要连续分值时，优先保留连续投影头与排序损失，避免让模型输出文字分数。需要全局一致性时，再引入列表分布强化，并把探索方差设在中间区域，同时监控成对精度是否被宏观优化破坏。试听页若公开，可对照木块敲击、风铃、摩托引擎与轻放等案例，听辨延迟、音色错误与事件缺失是否与分数排序一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入统一为 5 s 时长、140x140 分辨率、12 FPS 视频加对应音频；原文未披露音频采样率与声谱帧移
- **训练与评测数据**：训练与评测均在 SynthSync 上进行；源视频取自 VGGSound 与 FoleyBench 测试划分；185 条 SyncBench 提示覆盖五类物理场景
- **算力与训练耗时**：以 Qwen2.5-Omni-3B 为底座训练 100 轮；附录之外原文未披露 GPU 型号数量与总耗时
- **核心超参数与配置**：AdamW 学习率 1e-6；列表批量 K 为 6；每输出采样 12 个高斯变体，方差 2.5；截断系数 0.2；KL 系数 0.001
- **推理速度与部署开销**：单视频音频对输出一个连续标量；原文未披露延迟与吞吐等可部署开销
- **开源产物与协议状态**：原文未给出可验证的代码权重数据下载说明，未说明是否公开运行方法
- **附录与补充材料要点**：原文称复合排序奖励含三重视角与详细公式见附录；附录还含硬件与训练细节补充

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4882`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4882) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7843.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以[SCORE]隐表示经MLP直接回归标量绕开离散词表量化，经课程化BTL诱导跨锚点绝对尺度再以R-GRPO优化列表拓扑，设计完整可验证。

- 核心优势：在SynthSync上NDCG达0.9435与Pair Acc达72.38，六列领先JavisScore等强基线，且分数表示与对偶奖励消融因果链条明确。

- 核心优势：以10个V2A模型真实失败构建约306K条专家成对偏好真值，并以Best-of-N跨指标非对角领先与SyncBench六模型榜单支撑因果同步主张。

- 主要短板：复合排序奖励完整公式与硬件训练细节置于未随文附录，20人三组标注未报告组间一致性与传递性检验，复现链条存在断裂。

- 主要短板：Bottom-1 Acc仅55.00低于VQ-Insight的62.80，且SyncBench仅185条提示覆盖6个模型，极端识别与开放域代表性明显不足。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
