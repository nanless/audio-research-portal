---
title: "Multi-Task Instruction Tuning via Data Scheduling for Low-Resource Arabic SpeechLLMs"
date: 2026-11-28
draft: false
description: "论文针对阿拉伯英语方言变体与情感标签失衡下统一语音理解难以兼顾生成与判别的问题，比较均匀混合、任务渐进课程、对齐器多样采样与两段式四种调度并发布 AraMega-SSum，最强证据是两段式在两基座方言识别分别达 88.80% 与 79.99% 加权 F1 而独立多样采样在情感分别达 88.30% 与 75.62%，代价是生成任务小幅回退且结论限于固定预算与说话人相关评测。"
tags: ["课程学习", "多任务学习", "语音情感识别", "语言识别", "语音摘要"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "数据调度如何塑造低资源阿拉伯语音大模型的多任务表现"
paper_digest_original_title: "Multi-Task Instruction Tuning via Data Scheduling for Low-Resource Arabic SpeechLLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.157"
paper_digest_workbench_source_sha256: "f36d15fa2ade4f54b3796134f66a84c572d962317e7209f50e0aa2d8c6896ccf"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.157/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.157.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音摘要"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对阿拉伯英语方言变体与情感标签失衡下统一语音理解难以兼顾生成与判别的问题，比较均匀混合、任务渐进课程、对齐器多样采样与两段式四种调度并发布 AraMega-SSum，最强证据是两段式在两基座方言识别分别达 88.80% 与 79.99% 加权 F1 而独立多样采样在情感分别达 88.30% 与 75.62%，代价是生成任务小幅回退且结论限于固定预算与说话人相关评测。"
paper_digest_reader_sections: [{"heading":"方言与情感失衡为何让统一语音理解陷入负迁移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段适配与四种调度总览：对齐先行再比批次构造","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对齐器聚类如何实现三重约束的批次构造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段冻结边界与统一指令格式：谁更新谁冻结","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"生成偏爱均匀与课程调度，判别依赖多样采样的任务分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"方言细化与合成验证：增益来自何处且代价何在","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界复现与选型建议：调度结论何时成立","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Qatar Computing Research Institute, Qatar","Hamad Bin Khalifa University, Qatar"],"name":"Hunzalah Hassan Bhatti"},{"affiliations":["Qatar Computing Research Institute, Qatar"],"name":"Firoj Alam"},{"affiliations":["Qatar Computing Research Institute, Qatar"],"name":"Shammur Absar Chowdhury"}]
paper_digest_abstract_sha256: "8238ed3a397424e5ad0f87a7b69890274cc0bc1efc7c5c307738349740ab78ba"
paper_digest_sidecars: {"citation.bib":{"sha256":"cf05c627ad83a56e96ec6f7d330f82d4a7a9cb35c49efef03a5b20083b3dcb1a","url":"/audio-research-portal/client/papers/2026-11-28/conference-14a8d6449d9618aed04a8b1c/citation.bib"},"citation.json":{"sha256":"22e79a735cbd1e1755a07312ea8937468b01c68df44a3e0537580327b8ff92f5","url":"/audio-research-portal/client/papers/2026-11-28/conference-14a8d6449d9618aed04a8b1c/citation.json"},"citation.ris":{"sha256":"f4cb1c0480eab88f5e8c9a1ad8850c742c6def283e9c534e0c4ac67ee9aa73c5","url":"/audio-research-portal/client/papers/2026-11-28/conference-14a8d6449d9618aed04a8b1c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4f5df895d6eed4be76d8a4669cc1ec4c69fe0cfd30845b7ccac47e85bac03429","url":"/audio-research-portal/client/papers/2026-11-28/conference-14a8d6449d9618aed04a8b1c/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.157"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.157"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.157"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.157/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.157.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2b9050419b52dd7e947dc39e6800dfc2be67ae555badf6c8fe900cbb87e54a68"
paper_digest_api_reader_plan_sha256: "7c2c6ea6c10b437ce7049f6198a95bf2e1fb2e58421c9210cd8c31b22d13a488"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06ed3eac50a74271a9a282e3036b0d5925ee51990437c1bca8b5797eab87b893"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1f7ae71a773fc8cb5c23989b020cfad116302e984f51e3421efda044a9065567"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e0d57a9a193325b227b3fece14fd6dc5122a87c91a1e9c666c7f8af6ecf5209e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1610c72ec6e901d89b7ea352cc5b81262e5f57cc130d40f6f0febfe2d75e3aee"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.language-identification","label":"语言识别"},{"facet":"task","id":"task.speech-summarization","label":"语音摘要"}]
paper_digest_primary_method: "多任务学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 数据调度如何塑造低资源阿拉伯语音大模型的多任务表现

> 英文题目：*Multi-Task Instruction Tuning via Data Scheduling for Low-Resource Arabic SpeechLLMs*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.157`
> DOI：`10.18653/v1/2026.aacl-long.157`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.157/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.157.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)；[语言识别](/audio-research-portal/papers/?concept=task.language-identification)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hunzalah Hassan Bhatti：Qatar Computing Research Institute, Qatar；Hamad Bin Khalifa University, Qatar
- Firoj Alam：Qatar Computing Research Institute, Qatar
- Shammur Absar Chowdhury：Qatar Computing Research Institute, Qatar

## 📌 核心摘要

**问题与瓶颈：** 音频大模型需统一处理语音理解与生成，输入为阿拉伯语方言语音、英语语音、码转换语音或纯文本，输出为转写文本、简短摘要或方言与情感标签。阿拉伯语英语双语场景兼具方言变体、语内码转换与情感等副语言线索，通用音频骨干难以有效建模。现有指令微调常把大规模自动语音识别语料与小规模副语言数据直接混合，大语料主导优化而少数类别欠训练，引发负迁移与鲁棒性下降，在资源受限下如何安排任务采样时序与批内共现，直接决定生成质量与判别精度的取舍。

**核心思路与方法架构：** 与均匀混合保留自然任务比例随机采样不同，本文对照任务渐进课程与基于对齐器的多样采样及两阶段组合 TPC→ADS，保留相同模型、优化设置与计算预算而只改变采样策略。框架以 Qwen2.5-Omni-7B 为主要阿拉伯语适配对象，以 Gemma-4-E4B-it 为架构敏感性对照，前者组合 Whisper-v3 音频编码器与 7B 解码器并以线性对齐器映射到语言嵌入空间，后者采用 USM 风格编码器与 Gemma-4 解码器。训练分两阶段，第一阶段做语言中心对齐，仅用双语 ASR 微调编码器与对齐器并以低秩适配更新大模型，第二阶段冻结编码器与对齐器而仅更新 LoRA，并在约 10K 步预算下比较四种调度。TPC 按声学转写到副语言方言识别与语音情感识别再到语义文本摘要与语音摘要渐进引入并保留早期数据，ADS 则对对齐器隐状态做时间最大池化得向量并以 K = 500 聚类构建码本，按任务比例、平滑逆频率标签均衡与簇间轮询实现声学多样化，TPC→ADS 先用课程稳定共享表示再切换至多样采样。

**关键实验与核心代价：** 在平均 ASR 评测中，以词错率 (WER, ↓) 为指标，Qwen2.5-Omni-7B 从基座的 48.79 变为对齐后的 21.70，Gemma-4-E4B-it 从 22.91 变为 20.12，多任务后 Qwen 的均匀混合、TPC、ADS 与 TPC→ADS 分别为 19.01、18.97、19.60 与 19.04。在 ADI-17 方言识别基准上，以加权 F1 (w-F1) 为指标，Qwen2.5-Omni-7B 的 TPC→ADS 为 88.80，高于最强可比基线 TPC 的 87.78，Gemma-4-E4B-it 的 TPC→ADS 为 79.99，高于均匀混合的 78.83，双骨干均为同表同列最优且高于零样本 Gemini-2.5-Pro 的 63.37。情感识别上独立 ADS 最强，Qwen 达 88.30 而 TPC→ADS 回落至 86.45，摘要上均匀混合与 TPC 保持领先，呈现生成与判别随调度变化的任务相关权衡。代价上四种调度终值相近，约 Qwen 0.19 与 Gemma 0.23，ADS 终值更低但生成落后，TPC→ADS 在约 6356 步切换时损失短暂上升后稳定，真人重录 250 条合成与真人差异至多 0.50 点且多数不可区分。

**适用边界与深读导览：** 结论成立依赖阿拉伯语英语双语、低资源、LoRA 参数高效微调与固定预算设定，且情感评测训练测试共享说话人而仅反映说话人相关性能，摘要训练部分依赖半合成语音。未覆盖其他架构尺度、全参数训练、更大预算、未见说话人与真实部署噪声下的表现，副语言标签不可直接用于高风险决策。欲深究对齐器聚类采样流程、两阶段提示模板与分数据集明细，可查阅下方方法概述和架构、细节详述与实验结果章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 方言与情感失衡为何让统一语音理解陷入负迁移

阿拉伯语与英语双语场景集中了方言变体、语码切换与情感等超语言线索，通用音频基座往往难以同时建模。论文把任务统一为生成式与判别式两类，生成式含自动语音识别、文本摘要与语音摘要，判别式含方言识别与情感识别。实践中数据极不均衡，大规模识别语料主导优化小规模情感与方言样本易欠训练进而出现负迁移与鲁棒性下降。主要基座为 Qwen2.5-Omni-7B 另以 Gemma-4-E4B-it 做架构敏感性对照前者代表低资源阿拉伯适配后者带有更强阿拉伯先验。

每条样本由音频输入或纯文本转录、任务提示词与目标输出序列构成，判别任务同样以规范标签形式生成，损失均为目标词元交叉熵。评测覆盖标准阿拉伯语、埃及与沙特方言、阿拉伯英语与方言内部语码切换、母语英语与阿拉伯口音英语，意在检验跨语言与跨口音泛化。统一指令格式使声学、语言与超语言目标共享解码器也使大识别任务易压制小任务。

为理解情感失衡先看训练情感标签堆叠分布，该图横轴为 6 个阿拉伯情感数据集纵轴为记录条数图例区分愤怒、恐惧、喜悦、中性、质疑、悲伤与惊讶。该不均衡直接决定后续多样采样中标签均衡权重的设计也有助于判断少数类是否需要上采样补充。

[![原论文 Figure 3：Emotion label distribution across training datasets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-2.png)

*论文图 2：六个阿拉伯情感数据集标签堆叠分布：样本量与少数类稀缺对比（原论文 Figure 3）。*

像素显示 KEDAS 柱最高约 5,000 条底部红色愤怒约 1,000 条紫色恐惧约 1,000 条橙色喜悦约 1,000 条灰色中性约 1,000 条深蓝悲伤约 1,000 条。EAED 约 3,500 条 KSU 约 2,600 条且含蓝色质疑段 YSED、ERD-MA 与 ANAD 各约 1,200 条至 1,400 条。KEDAS 与 EAED 覆盖最广但恐惧、质疑与惊讶在多库缺失或稀少证实少数类易被淹没。

方言侧同样倾斜严重头部方言样本远超其余而标准阿拉伯语仅少量补充具体量级在多样采样小节结合横条图展开。此处关键是统一指令微调若按自然比例混合大识别语料将持续占据梯度判别任务难以充分学习因此需要课程排序与多样采样两类干预。

### 两阶段适配与四种调度总览：对齐先行再比批次构造

与最近音频大模型基线相比本文保留编码器加对齐器加解码器三段式仅改动适配与调度。Qwen 侧用 Whisper-v3 音频编码器加线性投影对齐器加 Qwen2.5-7B 解码器 Gemma 侧用 USM 风格编码器加 Gemma-4 解码器。信号规格方面原文未披露采样率、帧长与特征维度仅限定单条语音不超过 180 秒目标为转录文本或单行 JSON 标签与摘要。

比较的 4 种策略共享模型、优化与约 10,000 步预算。均匀混合从混合池均匀采样任务渐进课程按声学到超语言再到语义抽象分 5 段推进且每段保留固定比例早期数据多样采样保持任务比例并均衡标签且在对齐器嵌入聚类间轮询两段式先课程稳定再切换多样采样。该设计把调度与组批效应从算力差异中分离。

总览图有助于一次看清两阶段与四策略关系左上为模型架构左下为多任务指令形式右上为语言中心对齐右下为多任务训练。图中用颜色区分均匀随机采样、课程阶梯、对齐器聚类码本与三重约束以及先稳后多样两段流程请沿箭头先看主路径再看批次汇合位置。

[![原论文 Figure 1：Overview of the proposed methodology.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-1.png)

*论文图 1：两阶段适配总览：编码器对齐器解码器结构与四种调度批次构造流程（原论文 Figure 1）。*

像素中左上框显示音频编码器指向线性投影对齐器再指向大模型基座最后输出文本或标签右上框标注音频编码器与对齐器全量微调而大模型用 LoRA。左下框将生成式与方言情感分类统一为交叉熵联合优化右下均匀混合标随机采样课程标从识别经方言情感到文本语音摘要阶梯多样采样标对齐器隐状态经 K 均值 K 等于 500 得码本再经任务比例标签均衡声学多样得优化批次底部为先稳定再扩大多样性的分阶段策略。

以 1 秒方言语音为例信号经理想编码器得帧级声学特征经线性对齐器映射到大模型嵌入空间再由解码器按提示词生成转录、摘要或标签。由于原文未披露帧率、降采样倍数与嵌入维度此处仅保留模块顺序与冻结边界细节在下一小节按聚类与批次约束展开。

### 对齐器聚类如何实现三重约束的批次构造

多样采样先在对齐器输出建离散潜空间。对每条样本取线性对齐器隐状态并在时间维最大池化得固定向量向量维度原文未披露。在约 77,000 条约占训练集 3% 的随机子集上做 K 均值聚类 K 等于 500 得到全局声学生义码本每条样本按最近质心编号为后续轮询提供索引。该空间桥接声学编码器与大模型被认为兼顾语音与语义特征。

训练中每个有效批次同时满足三约束任务比例遵循原始分布以稳住大识别任务收敛判别任务按平滑逆频率加权上采样少数类使类内分布趋向均衡声学多样按任务标签对内在 K 个簇间轮询抽取迫使每次梯度见最多样说话人与声学环境。算法按任务乘先验比例定配额再按标签轮询簇并上采样少数类从而缓解标准语压制方言与多数情感压制少数情感。

方言横条图能量化不均衡对多样采样的必要性横轴为记录条数纵轴为方言标签颜色区分 ADI-17 与 ADI-5 补充的标准阿拉伯语。该差异解释为何仅靠自然比例会让头部主导梯度而尾部几乎不可见请注意顶部三者与尾部小方言的数量级差异。

[![原论文 Figure 4：Dialect distribution in the training set.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-3.png)

*论文图 3：方言训练分布横条图：伊拉克埃及主导与小方言长尾差距（原论文 Figure 4）。*

像素显示伊拉克条最长标注 291K 埃及 150K 毛里塔尼亚 138K 沙特 69K 阿联酋 49K 叙利亚 47K 巴勒斯坦 39K 黎巴嫩 38K 利比亚 35K 科威特与阿尔及利亚各 32K 阿曼 27K 卡塔尔 26K 也门 21K 苏丹与摩洛哥各 18K 约旦 5K 标准阿拉伯语 5K 红色。前三者占绝对多数尾部不足头部零头证实若无标签均衡小方言将被淹没。

回到 1 秒样本第一步音频编码器输出帧序列第二步线性对齐器映射到词嵌入空间第三步池化向量查码本得簇号第四步按任务与标签配额在簇间轮询组批第五步大模型按 JSON 提示词生成目标词元并以交叉熵回传仅更新 LoRA。该链路把声学多样性显式注入每一步梯度而非依赖随机混合的偶然覆盖。

### 两阶段冻结边界与统一指令格式：谁更新谁冻结

第一阶段为语言中心对齐用约 27,000 小时识别数据含约 12,000 小时精选与约 15,000 小时增强增强含 0.9 倍与 1.1 倍变速及 MUSAN 与 RIR 加性噪声与混响。训练 1 轮只做识别音频编码器与线性对齐器全量微调大模型侧仅训练 LoRA 目标是让音频表征与阿拉伯语英语音素词法结构对齐。该阶段大幅降低字错率但未解决高层理解。

第二阶段为多任务指令微调数据总量约 5,109 小时加 99,995 条文本摘要其中识别取第一阶段 6.44% 子集约 1,740 小时语音摘要 374 小时文本摘要 99,995 条方言识别约 2,983 小时情感仅 12.17 小时。下表列出两阶段来源与量级可对照失衡程度。

| Obj. | Task | Data | Total |
| --- | --- | --- | --- |
|  |  | Phase 1: Language-centric Alignment |  |
| ASR | ASR | QASR (Mubarak et al., 2021), | 12,000h |
|  |  | MASC (Al-Fetyani et al., 2023), |  |
|  |  | MGB-3/5 (Ali et al., 2017, 2019), GigaSpeech (Chen et al., 2021), GALE,1 |  |
|  |  | TED-LIUM 3 (Hernandez et al., 2018), |  |
|  |  | LibriSpeech (Panayotov et al., 2015), |  |
|  |  | CV (ar/en) (Ardila et al., 2020), SPGISpeech (O’Neill et al., 2021), + in-house |  |
| ASR | ASR | Augmentation | ≈15,000h |
| Total |  |  | ≈27,000h |
|  |  | Phase 2: Multi-task Training |  |
| Gen. | ASR | 6.44% subset of Phase 1 | ≈1,740h |
| Gen. | SSUM | MegaSSUM (Matsuura et al., 2024) + | 374h |
| AraMega-SSum (ours) |  |  |  |
| Gen. | TSUM | MegaSSUM (Matsuura et al., 2024) + | 99,995# |
| AraMega-SSum (ours) |  |  |  |
| Disc. | DID | ADI-17 (Shon et al., 2020) + ADI-5 | ≈2,983h |
|  |  | (MSA only) (Ali et al., 2017) |  |
| Disc. | Emo. | ANAD (Klaylat et al., 2018) + | 12.17h |
|  |  | EAED (Safwat et al., 2023) + |  |
|  |  | KEDAS (Belhadj et al., 2022) + |  |
|  |  | KSU (Meftah et al., 2021) + YSED (Derhem et al., 2025) + ERD-MA (Ouali and |  |
|  |  | El Garouani, 2025) |  |
| Total |  |  | 5,109h + 99,995# |

表后可见失衡量级识别与方言以 1000 小时计情感仅十余小时文本摘要以条数计。唯一新造半合成资源为 AraMega-SSum 其余识别情感方言均来自公开真实基准。所有语音限长不超过 180 秒以稳定显存与训练时长 4 种调度共享约 10,000 步预算差异仅来自采样顺序与组批方式。

提示词分两套第一阶段用多语转录专用系统提示词要求原语言转录仅输出纯文本。第二阶段用统一阿拉伯聚焦系统提示词要求紧扣输入保留数字人名与语码切换原样并以单行 JSON 输出转录方言情感摘要等每任务另有阿拉伯语变体约占该任务一半推理沿用同一系统提示词。

评测中识别报字错率并统一 Alef 与 Hamza 变体去变音符号摘要报 ROUGE-L、BERTScore 与 GPT-4.1 法官 1 分至 10 分 8 维取均值分类报加权 F1 并归一 KSA 等别名。文本摘要喂金转录作去除声学误差的预言上界以分离摘要能力与识别误差。

### 生成偏爱均匀与课程调度，判别依赖多样采样的任务分化

#### 评测公平性与指标口径

评测套件覆盖母语英语标准阿拉伯语方言阿拉伯语第二语言与语码切换摘要分语音与文本两种情感在 KSU 上报加权 F1 方言在 ADI-17 上报加权 F1。所有调度共享优化器与步数编码器与对齐器在第二阶段冻结仅 LoRA 更新因此差异可归因于调度。自动指标与神经代理不能等同人工听测本文无 MOS 与 ABX 需注意代理与人感可能背离。

| Task | Benchmarks | Metric |
| --- | --- | --- |
| ASR (Nat.) | LibriSpeech (Panayotov et al., 2015), | WER |
|  | MGB-2 (Ali et al., 2016) |  |
| ASR (Dial.) | MGB-3 (Ali et al., 2017), SADA (Alharbi | WER |
|  | et al., 2024) |  |
| ASR (L2/CS) | L2-ARCTIC (Zhao et al., 2018), ES- | WER |
|  | CWA (Chowdhury et al., 2021), |  |
|  | DACS (Chowdhury et al., 2020) |  |
| Summ. | MegaSUM-SSum (Matsuura et al., 2024), | RL, BSc., Lj |
| AraMega-SSum (ours) |  |  |
| Emotion | KSU (Meftah et al., 2021) | w-F1 |
| DID | ADI-17 (Shon et al., 2020) | w-F1 |

该表列出 3 类评测母语识别用 LibriSpeech 与 MGB-2 方言用 MGB-3 与 SADA 第二语言与切换用 L2-ARCTIC、ESCWA 与 DACS 指标均为字错率越低越好。摘要用 MegaSSUM 与 AraMega-SSum 指标为 ROUGE-L、BERTScore 与法官分越高越好情感与方言分别用 KSU 与 ADI-17 报加权 F1 越高越好明确了公平比较的口径与方向。

#### 主表呈现的任务分化

主表按阶段平均多测试集识别报字错率摘要报平均 BERTScore 方言与情感报加权 F1 阴影差值行分解课程相对均匀的增益与多样采样相对课程的附加效应。先看两基座从基座到语言对齐再到多任务的跃升再看四策略在生成与判别上的分化。

| Phase / Model | Generative | Discriminative ASR ↓Summ. ↑DID ↑ | Discriminative SER ↑ |
| --- | --- | --- | --- |
|  | Qwen2.5-Omni-7B |  |  |
| Base | 48.79 | 55.0 10.31 | 14.26 |
| LA | 21.70 | 54.3 9.79 | 16.19 |
| UM | 19.01 | 66.9 87.76 | 87.88 |
| TPC | 18.97 | 66.9 87.78 | 87.19 |
| ADS | 19.60 | 64.9 86.72 | 88.30 |
| TPC→ADS | 19.04 | 66.6 88.80 | 86.45 |
| ∆TPC vs. UM | −0.04 | 0.0 +0.02 | −0.69 |
| ∆TPC→ADS vs. TPC | +0.07 | −0.3 +1.02 | −0.74 |
|  | Gemma-4-E4B-it |  |  |
| Base | 22.91 | 54.3 21.17 | 14.94 |
| LA | 20.12 | 46.2 7.76 | 3.40 |
| UM | 18.94 | 67.1 78.83 | 75.04 |
| TPC | 19.27 | 67.2 78.55 | 74.76 |
| ADS | 19.75 | 66.0 75.93 | 75.62 |
| TPC→ADS | 19.14 | 66.9 79.99 | 71.01 |
| ∆TPC vs. UM | +0.33 | +0.1 −0.28 | −0.28 |
| ∆TPC→ADS vs. TPC | −0.13 | −0.3 +1.44 | −3.75 |
| Models |  |  |  |
| Qwen2.5-Omni-3B (Base) | 54.95 | 46.5 7.66 | 8.79 |
| GPT-audio | 22.66 | 43.5† 38.44 | 21.23 |
| Gemini-2.5-Pro | 19.85 | 58.4 63.37 | 25.96 |

像素核对 Qwen 侧识别以任务渐进课程 18.97% 最低均匀混合 19.01% 次之两段式 19.04% 多样采样 19.60% 摘要均匀与课程同为 66.9 分两段式 66.6 分多样采样 64.9 分方言以两段式 88.80% 最高课程 87.78% 次之情感以多样采样 88.30% 最高均匀 87.88% 次之。Gemma 侧识别均匀 18.94% 最低两段式 19.14% 次之摘要课程 67.2 分最高均匀 67.1 分方言两段式 79.99% 最高情感多样采样 75.62% 最高。开放适配在方言情感大幅超越零样本专有基线如 Gemini 方言 63.37% 情感 25.96% 但摘要法官分仍落后。

差值行显示课程相对均匀在 Qwen 识别降低 0.04 个百分点方言提升 0.02 个百分点情感下降 0.69 个百分点多样相对课程在方言提升 1.02 个百分点但摘要下降 0.3 分情感下降 0.74 个百分点。Gemma 侧两段式相对课程方言提升 1.44 个百分点情感下降 3.75 个百分点证实多样采样非普惠而是任务相关。语言对齐单步虽将 Qwen 字错率从 48.79% 降至 21.70% 但方言情感仍弱因模型多输出转录而非标签须第二阶段指令微调补足语义与超语言行为。

### 方言细化与合成验证：增益来自何处且代价何在

#### 方言细化与训练动态

方言细表报告 ADI-17 准确率宏平均 F1 与加权 F1 可检验两段式增益是否依赖单一口径。下表同时保留 Qwen2.5-Omni-3B、GPT 音频与 Gemini 专有基线便于判断开放适配相对零样本专有模型的实际位置与可运行策略差距。

| Model | Phase | Acc. ↑ | M-F1 ↑ | W-F1 ↑ |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | Base | 13.77 | 7.56 | 10.31 |
| Qwen2.5-Omni-7B | LA | 5.93 | 0.02 | 9.79 |
| Qwen2.5-Omni-7B | UM | 87.91 | 82.80 | 87.76 |
| Qwen2.5-Omni-7B | TPC | 87.93 | 87.71 | 87.78 |
| Qwen2.5-Omni-7B | ADS | 86.77 | 77.49 | 86.72 |
| Qwen2.5-Omni-7B | TPC→ADS | 88.85 | 88.80 | 88.80 |
| Gemma-4-E4B-it | Base | 26.62 | 17.76 | 21.17 |
| Gemma-4-E4B-it | LA | 4.27 | 0.01 | 7.76 |
| Gemma-4-E4B-it | UM | 79.28 | 78.89 | 78.83 |
| Gemma-4-E4B-it | TPC | 79.03 | 78.57 | 78.55 |
| Gemma-4-E4B-it | ADS | 76.03 | 71.79 | 75.93 |
| Gemma-4-E4B-it | TPC→ADS | 80.12 | 75.68 | 79.99 |
| Qwen2.5-Omni-3B | Base | 11.14 | 7.14 | 7.66 |
| GPT-audio | Base | 40.96 | 25.04 | 38.44 |
| Gemini-2.5-Pro | Base | 65.09 | 59.85 | 63.37 |

像素核对 Qwen 侧两段式以 88.85% 准确率 88.80% 宏平均与 88.80% 加权同时居本块首位课程以 87.93% 准确率居次。Gemma 侧两段式以 80.12% 准确率与 79.99% 加权居首但宏平均 75.68% 低于均匀 78.89% 说明对长尾小方言的宏平均仍需权衡。两基座基座与语言对齐阶段加权仅 7.76% 至 21.17% 经多任务跃升近 60 个百分点而 Gemini 零样本仅 63.37% 证实适配必要性。

训练损失曲线可验证四策略是否同预算收敛以及切换是否带来扰动。上为 Qwen 下为 Gemma 横轴为训练步纵轴为指数滑动平均损失图例区分均匀课程两段式与多样采样并以内嵌尾部放大显示约 6,356 步分支。请先看整体下降速度再看尾部放大中橙色分支的上跳与蓝色多样采样的终值位置。

[![原论文 Figure 6：Training loss across multi-task schedules for Qwen2.5-Omni-7B (top) and Gemma-4-E4B-IT (bottom).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/1a366328ef9c/figure-6.png)

*论文图 6：两基座四调度训练损失与尾部放大：分支切换扰动与终值差异（原论文 Figure 6）。*

像素显示 Qwen 侧多样采样初值最高约 2.2 但终值最低约 0.15 均匀与课程终值相近约 0.19 两段式在分支后损失上跳至约 0.25 后稳定在约 0.25 高于其余。Gemma 侧课程呈明显 U 形重启痕迹均匀终值约 0.23 多样采样约 0.25 两段式分支后升至约 0.40 后回落。终值相近说明计算量匹配但采样改变了判别任务的泛化而非单纯加速收敛。

#### 合成语音可靠性验证

为排除合成语音虚高用 250 条同文本真实重录对比合成与真实的摘要 BERTScore。下表列出两基座前后与 Gemini 在两种语音下的分数与差值可判断合成资源是否夸大结论并保留排序是否一致。

| Model | Synthetic | Real | ∆ |
| --- | --- | --- | --- |
| Qwen2.5-Omni-7B (base) | 54.85 | 55.31 | +0.46 |
| + TPC →ADS | 63.60 | 63.85 | +0.26 |
| Gemma-4-E4B-it (base) | 54.49 | 54.98 | +0.50 |
| + TPC →ADS | 63.16 | 62.84 | -0.32 |
| Gemini-2.5-Pro | 56.80 | 57.15 | +0.35 |

像素核对 5 组差值均不超过 0.50 分其中 4 组真实略高 Qwen 基座合成 54.85 分真实 55.31 分差 0.46 分两段式后 63.60 分对比 63.85 分差 0.26 分。Gemma 基座 54.49 分对比 54.98 分差 0.50 分两段式 63.16 分对比 62.84 分差负 0.32 分 Gemini 56.80 分对比 57.15 分。配对自助仅 Gemma 基座显著其余不显著且适配前后差距在合成 8.7 分至 8.8 分真实 7.9 分至 8.5 分保持一致说明合成未虚增排序。

### 边界复现与选型建议：调度结论何时成立

#### 适用边界与训练预算

结论成立依赖两基座与阿拉伯语英语设定，主适配对象 Qwen2.5-Omni-7B 承担低资源阿拉伯语适配检验， Gemma-4-E4B-it 承担架构敏感性对照。两者在生成任务与判别任务上的分化方向一致，但最优值位置不同， Gemma 对调度选择更敏感，因此不宜外推到其他规模架构或全参数训练。所有策略固定约 10,000 步与高效微调，更大预算或解冻编码器可能改写排序。

两阶段分工把模态对齐与调度效应分开，第一阶段以大规模双语语音识别做语言中心对齐，同步微调音频编码器与对齐器并以高效微调适配大语言模型，第二阶段冻结编码器与对齐器只更新大语言模型侧适配参数。4 种调度共用相同优化设置与总步数，差异只来自采样顺序与组批方式，因而生成与判别差异可归因于均匀混合、任务渐进课程、多样采样与两段组合本身，而非算力或参数量差异。

4 种调度的执行过程各有侧重，均匀混合从多任务池中均匀采样，任务渐进课程按声学、超语言到语义抽象分 5 段推进并保留早段数据以减轻遗忘。多样采样先对对齐器输出做时间维最大池化得到定长向量，在约 77,000 条的 3% 子集上以 \(K = 500\) 聚类建成全局码本，再按任务比例、分类标签均衡与跨簇轮询三约束组建有效批次并对少数类上采样。两段组合先用课程稳定共享表示再切换到多样采样，语音时长均限为 \(t \le 180\) 秒并统一用单行结构化指令输出。

两阶段数据配比与指令格式同样为分工提供条件，第一阶段汇集约 12,000 小时真实双语语音识别语料，再经变速与加噪扩增约 15,000 小时，合计约 27,000 小时完成语言中心对齐，第二阶段多任务总量为 5,109 小时语音加 99,995 条文本摘要，其中语音识别只取第一阶段 6.44% 子集约 1,740 小时，以防大语料主导优化并保持计算预算一致。第一阶段采用转写专用系统提示并只输出纯文本，第二阶段对 4 种调度采用同一统一系统提示并按任务输出单行结构化结果，每任务约半数实例采用阿拉伯语变体提示，因而性能差异可归因于采样顺序与组批方式。

#### 数据与评测条件及选型权衡

新增语料只解决阿拉伯语语音摘要缺位， AraMega-SSum 含 49,995 条训练样本与 4,000 条测试样本，对应 222 小时与 16.98 小时语音，源自英文摘要语料经 Gemini-2.5-flash 译为标准阿拉伯语并以 XTTS-v2 按 47 位说话人跨 10 国的参考语音做零样本克隆合成，每位至少保留 10 段参考并随机抽取以增加声学差异。人评自然度 3.98 分、音质 4.37 分、可懂度 3.69 分，自动指标词错率 15.5 、语音质量 3.95 分、说话人相似度 0.66 ， 250 条真人重录差异至多 0.5 个 BERTScore 分，因而合成偏差可控但仍属半合成基准。

评测按任务家族分开，语音识别报词错率并做字母与变音符号归一化，摘要报 ROUGE-L 与 BERTScore 并以大模型法官按清晰简洁连贯完整等 8 维打 1 分到 10 分，方言与情感报加权平均分数并统一标签变体。情感只在 KSU 上检验且与训练说话人重叠，方言在 17 类加标准语上检验，宏平均与加权分数分歧反映长尾不均。计算硬件型号数量与推理时延吞吐显存原文未披露，原文提及公开 AraMega-SSum 与实验资源，但本次未收到可验证可用链接，不作已公开断言，附录另有翻译质量、语音质量、细分识别与法官分细节可供核对。

评测套件覆盖多语多条件，标准阿拉伯语用 MGB-2 检验，埃及方言用 MGB-3 检验，沙特方言用 SADA 检验，阿拉伯语英语混合与方言标准语混合分别用 ESCWA 与 DACS 检验，原生英语用 LibriSpeech 测试集检验，第二语言英语用阿拉伯母语者过滤的 L2-ARCTIC 检验，摘要分英语 MegaSSum 与阿拉伯语 AraMega-SSum 检验，方言识别用 ADI-17 检验，情感用 KSU 检验，因而结论对应多口音与混合条件而非单一测试集。

多样采样三约束纠缠且未逐项消融，任务比例、标签均衡与声学多样各自贡献无法分离，应视为整体策略效应而非单因素增益。情感结果反映说话人相关表现而非未见说话人泛化，方言宏平均与加权分歧也提示长尾评估需更细，因而判别增益不宜直接归因于某一约束，选型需结合目标与数据特点综合判断。

选型上以识别或摘要为主优先均匀混合或任务渐进课程，以方言为主优先两段式课程加多样采样，以情感为主优先独立多样采样并接受生成小幅回退。例如 Qwen 两段式相对课程方言涨 1.02 个百分点但情感降 0.74 个百分点， Gemma 两段式方言涨 1.44 个百分点但情感降 3.75 个百分点。开放适配在判别大幅领先专有零样本，但摘要法官分仍以 Gemini 9.03 分与 9.01 分居首，需按目标权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与特征维度，仅披露单条语音限长不超过 180 秒推理时延与 RTF 原文未披露
- **训练与评测数据**：第一阶段约 27,000 小时识别语音含约 12,000 小时精选与约 15,000 小时增强第二阶段约 5,109 小时加 99,995 条其中识别约 1,740 小时语音摘要 374 小时文本摘要 99,995 条方言约 2,983 小时情感 12.17 小时评测覆盖 LibriSpeech、MGB-2、MGB-3、SADA、L2-ARCTIC、ESCWA、DACS、MegaSSUM、AraMega-SSum、KSU 与 ADI-17
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时仅披露第一阶段 1 轮与第二阶段约 10,000 步且四策略共享相同步数预算
- **核心超参数与配置**：大模型侧均用 LoRA 第一阶段编码器与对齐器全量微调第二阶段仅更新 LoRA 多样采样用 3% 子集约 77,000 条做 K 均值 K 等于 500 限长 180 秒课程按声学到超语言再到语义推进并保留早期数据
- **推理速度与部署开销**：原文未披露参数量显存占用时延吞吐 RTF 或 TTFA 仅说明第二阶段冻结编码器与对齐器只用 LoRA 推理
- **开源产物与协议状态**：原文提及公开 AraMega-SSum 与实验资源但本次未收到可验证可用链接无法确认代码权重数据是否可下载运行附录覆盖翻译与语音质量细分结果与提示词
- **附录与补充材料要点**：附录含情感与方言分布图摘要样例翻译法官分与人工分语音自然度与 NISQA 及说话人相似度 250 条真实重录对比细分识别细分摘要法官分方言细表训练损失曲线与两阶段提示词全文

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.7/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.157`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.157/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.157.pdf)
- DOI：`10.18653/v1/2026.aacl-long.157`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双骨干同预算下对照四种调度并在多公开基准验证，方言TPC→ADS双骨干同表最优且保留负结果。

- 核心优势：新建约50K半合成AraMega-SSum经人工音质评分与250条真人重录配对自助验证，差异至多0.50点。

- 核心优势：以TPC对比UM与TPC→ADS对比TPC两步分解课程与多样采样效应，归因边界清晰可核对。

- 主要短板：ADS内任务比例标签均衡与多样采样未分别消融，DID与SER增益只能归因于整体调度而非单成分。

- 主要短板：SER在KSU训练测试共享说话人，仅反映说话人相关性能，未验证未见说话人泛化能力。

- 主要短板：专有基线为零样本而适配模型经微调对比条件不对等，且系统摘要仅自动指标与GPT-4.1裁判而缺人工评分。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
