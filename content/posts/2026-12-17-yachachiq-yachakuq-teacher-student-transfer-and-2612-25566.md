---
title: "Yachachiq-Yachakuq: Teacher-Student Transfer and Candidate Reranking for Puno Quechua ASR"
date: 2026-12-17
draft: false
tags: [语音识别, 知识蒸馏, LoRA, 模型融合, 低资源]
categories: [论文速递]
description: "针对 Puno Quechua 语音识别中硬件受限与训练提示被重复记忆的问题，论文用金标准适配的 7B 教师蒸馏总参数 1.63B 的学生，并按 S、M、L 显存档位用 Quechua 语言模型与方言特征重排候选，在独立官方测试把整体 WER 降到 11.93%、12.11% 与 13.73%，但换来 6.5 GB 至 ≤24 GB 的峰值显存和最长 5.4 h 的测试耗时，且每档仍余约 4–5 个 WER 点的选择空间。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.25566"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Puno Quechua 语音识别的教师蒸馏与分档候选重排"
paper_digest_original_title: "Yachachiq-Yachakuq: Teacher-Student Transfer and Candidate Reranking for Puno Quechua ASR"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.25566v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.25566v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.25566v1.pdf"
paper_digest_version_manifest_sha256: "5459677c8b96c92570910556d2effb245ec93ce5c40b3e056cdbf3362c1c7c7d"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.low-resource","label":"低资源"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对 Puno Quechua 语音识别中硬件受限与训练提示被重复记忆的问题，论文用金标准适配的 7B 教师蒸馏总参数 1.63B 的学生，并按 S、M、L 显存档位用 Quechua 语言模型与方言特征重排候选，在独立官方测试把整体 WER 降到 11.93%、12.11% 与 13.73%，但换来 6.5 GB 至 ≤24 GB 的峰值显存和最长 5.4 h 的测试耗时，且每档仍余约 4–5 个 WER 点的选择空间。"
paper_digest_reader_sections: [{"heading":"重复录音提示与有限显存为何使 Puno Quechua 自动语音识别更难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"教师标注、词元级蒸馏与分档候选选择组成的端到端流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 LoRA 教师到总参数 1.63B 的学生：音频、词元与训练信号","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段教师适配、离线词元蒸馏与按说话人隔离的重排训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开发集与官方测试：分档重排的收益、排序变化与显存代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"等数据蒸馏、语言模型特征与失败尝试能隔离哪些增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"剩余 WER 余量、参考转写偏差与真正部署前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Arturo Oncevay"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aaron Arana"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Flavio Corvetto"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jafeth Cuyo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Daniel Malca"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Pool Pocco"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Eliezer Villarreal"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Juan Zavala"}]
paper_digest_abstract_sha256: "aa178f6acaff63122f5f69caba42f06210e10f5d86a80b4ef9925da64bb9688a"
paper_digest_sidecars: {"citation.bib":{"sha256":"3da14cfb417d803e5ee231645893467a6e630691b676495c5a627140f924a0bb","url":"/audio-research-portal/client/papers/2026-12-17/2612-25566/citation.bib"},"citation.json":{"sha256":"a75114d9fbe58a294e16fc1f89be2cf477ade1ffde0e46cb39bd693bac79db6b","url":"/audio-research-portal/client/papers/2026-12-17/2612-25566/citation.json"},"citation.ris":{"sha256":"47e5ac9867d743b90c925d0ed99980bc57c5c431c6f485c3d79729f41496c0ab","url":"/audio-research-portal/client/papers/2026-12-17/2612-25566/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"93e5479023a880376e934e94f6c859e1f76def884833d75c02fc042989ad4010","url":"/audio-research-portal/client/papers/2026-12-17/2612-25566/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "52296596e4ff99bb64a3c7db44d3ee8f84c6e4d4814454391bef20b8c499d03b"
paper_digest_api_reader_plan_sha256: "1789a5b9966fb953c2b7414b426c3ce221c7dc691953c49f573bfdfe354cafc4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "259422fccec94eaff0a69e6f1575cfc6c23bbe9311031b9e749790bd0c651662"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "07f3b849fed230f74fb738af8efc75483f3b8f0ac2a3933531423a03b33fa732"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3d39a948f8f146e5148157a7c4a6abe222b6eee9779506595281d345038ab802"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b0725c78deeea9d47769fd7f33c8f590e7f3620029b4c788a99998e7dcdbde3e"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Puno Quechua 语音识别的教师蒸馏与分档候选重排

> 英文题目：*[Yachachiq-Yachakuq: Teacher-Student Transfer and Candidate Reranking for Puno Quechua ASR](https://arxiv.org/abs/2612.25566v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.0/10 | 技术严谨 7.5/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Arturo Oncevay：机构信息未能从 arXiv PDF 文本可靠映射
- Aaron Arana：机构信息未能从 arXiv PDF 文本可靠映射
- Flavio Corvetto：机构信息未能从 arXiv PDF 文本可靠映射
- Jafeth Cuyo：机构信息未能从 arXiv PDF 文本可靠映射
- Daniel Malca：机构信息未能从 arXiv PDF 文本可靠映射
- Pool Pocco：机构信息未能从 arXiv PDF 文本可靠映射
- Eliezer Villarreal：机构信息未能从 arXiv PDF 文本可靠映射
- Juan Zavala：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 普诺克丘亚语（Puno Quechua）约有 474,000 名使用者，公开语音资源较少。共享任务要求把念读和自发语音转写为经社区整理的正字法形式，并按 WER（数值越低越好 ↓）及字符错率（character error rate，CER，数值越低越好 ↓）评分。工作同时受两类约束：较强的开放 7B 大模型超出当地可用硬件条件；同一念读提示又被许多说话人反复录制，模型容易记住句子，在已见提示上的分数会高估识别能力。

**核心思路与方法架构：** 论文沿用 omniASR 模型族，以经 LoRA 适配的 7B LLM-ASR 为教师，教师转写额外音频、丢弃与独立 CTC 模型分歧最大的 10% 片段，并缓存每个时间步前 8 个词元的概率；带 300M 语音编码器、总参数 1.63B 的学生用交叉熵与教师到学生的词元级 KL 散度联合训练。推理时，同一内存档的模型各产生多条候选，去重后取投票数最高的 16 条送入 CPU 成对重排器。重排器使用得票与名次、最小贝叶斯风险一致性、长度和时长比、三个蒸馏学生以教师强制方式给出的对数概率、编辑类型，以及 Puno 加权词、字符和词干词尾语言模型与方言标记，输出候选的平均胜率。提交系统按峰值显存分为 Chana-S 的 6.5 GB、Chana-M 的 7.8 GB 和 Chana-L 的不超过 24 GB；单独贪心解码的 300M 编码器学生为 3.7 GB。

**关键实验与核心代价：** 官方 659 条、0.99 h 测试上，Chana-L、Chana-M 和 Chana-S 的 WER 分别为 11.93、12.11 和 13.73，排名第一、第二和第四，组织者最强零样本基线为 18.81。自建未见 scripted 测试上，3 个 KD 种子的平均 WER 为 13.79，同数据交叉熵对照的 2 个种子平均为 16.10，论文概括为 2.3 个 WER 点收益；相对同一候选池多数投票，完整重排器使开发均值分别改善 0.9、1.0 和 1.6 个点。代价主要是候选生成和重打分时间：在单张 A10G 上处理 0.99 h 官方音频，Chana-S、Chana-M 和 Chana-L 分别需 1.3 h、4.8 h 和 5.4 h，Chana-M 约为 Chana-S 的 3.7 倍，Chana-L 比 Chana-M 长 13%；各档候选 Oracle 仍留有 4 至 5 个 WER 点空间。

**适用边界与深读导览：** 结论限于 Puno Quechua、离线整段转写，以及原文的单张 A10G、批大小 1 和最长测试片段显存测量条件；系统未验证流式或实时运行。自建自发参考经 7B 输出后编辑，可能偏向 7B 家族；自建集较小，单划分中约 0.5 以下的差异很少显著。官方测试参考独立且三档排序与自建测试一致，但其自发片段全部来自训练未覆盖的六十余岁说话人，年龄、风格与领域因素同时变化。深读应核查说话人与提示句隔离、同数据 KD 对照、语言模型与重排特征的逐项消融、未提交的 final 7B 与 7B-start 的区别，以及 8 GB 级部署下精度与数倍解码时延的取舍。

## 🔗 开源与复现资源

- 论文所列链接：<https://aoncevay.github.io/yachachiq-yachakuq/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 重复录音提示与有限显存为何使 Puno Quechua 自动语音识别更难

Puno Quechua 是秘鲁普诺地区约 474,000 人使用的语言，公开语音资源较少。这里的自动语音识别（ASR）以一段音频为输入、输出转写文本，训练与评测来自社区收集的 Common Voice 脚本朗读和自发语音。官方评分先把参考与假设统一映射到小写 a–z、ñ 和挤喉音撇号组成的字符集，去掉重音与连字符，再计算词错误率（WER）和字符错误率（CER）；两者越低越好，因此转写是否贴近书面正字法会直接影响分数。

工作面临两个相互牵制的矛盾。一方面，能力强的由 7B 大语言模型（LLM）解码的语音识别模型需要约 24 GB 显存，超出当地常见消费级 GPU 的容量；另一方面，共享任务的训练提示由许多说话人反复朗读，模型容易记住提示文本，使“见过这些句子” 的验证成绩偏高。标准 Common Voice 的开发集和测试集与训练集共享大量朗读提示，既有基线检查点也可能见过这些录音，因此直接在其上比较会把记忆能力误当成对新音频的识别能力。

为切断这种捷径，作者将 30.8 h 人工校订的金标准语音与 20.0 h 模型生成的银标准语音重新划分：开发与测试说话人互不重合且都离开训练集，并把 150 个脚本句子从训练中整体移除。由训练说话人朗读这些保留句子的录音再组成“新句” 开发子集，用来单独观察句子记忆；未见说话人与未见句子的脚本子集和自发子集共同构成选择时使用的宏平均。官方测试的说话人嵌入与训练集无匹配，且 95% 的脚本句子是新的，说明按新句子、新说话人选择系统有实际针对性。

### 教师标注、词元级蒸馏与分档候选选择组成的端到端流程

与直接从头训练一个多语种识别模型，或只在单一显存档位组合输出不同，本文保留大规模多语种预训练模型作为起点，实质改动有三处：用金标准数据适配的 7B 教师给额外音频打标签并过滤，再通过词元分布把知识传给小模型；按推理峰值显存把学生与其他模型分成 S、M、L 三个候选池；训练一个成对重排器，从池中选出一条转写而不是做词级融合。蒸馏发生在训练阶段，重排发生在推理阶段，两者共享学生模型却不共享优化梯度。

#### 教师、学生与候选池的汇合

下图按从左到右的数据流概括金标准语音、LoRA（低秩适配）教师、蒸馏学生、其他学生、三个候选池与最终 Chana 系统之间的关系。金标准 30.8 h 先进入 7B 教师；未标注或银标准 20 h 音频经教师产生标签与过滤后的词元分布，其中一路训练其他学生，另一路为小型学生提供蒸馏信号。

![原论文 Figure 1：Our pipeline. A gold-only 7B teacher labels and filters extra audio and provides token…](/audio-research-portal/images/papers/2612.25566/figure-1-78e2ef7fa383c19e.png)

*论文图 1：教师标注与词元级蒸馏汇入三个候选池，再由成对重排器选出 Chana 输出（原论文 Figure 1）。*

流程的汇合点在于：小型学生进入 S 池，其他同标签训练的学生加入后形成 M 池，教师自身再加入则得到 L 池；三个池最后都由同一个成对重排器按各自显存档位挑选一条输出。这里并没有把多个模型的声学特征拼接，候选池只保存完整转写，重排器只决定选谁，因此 L 池中的 7B 教师仍只是约 50 条候选中的一员。

#### 分档推理、显存口径与一次运行路径

各提交系统实际运行哪些候选模型、使用哪些重排特征以及峰值显存是多少，见下表。表中的峰值是在最长测试音频、批大小为 1 时记录的最大显存分配；它按一次只驻留一个候选模型的方式测量，衡量单模型峰值显存，而非各模型参数量之和。Chana-S 的 6.5 GB 还包含提交时对候选重打分所需的串行模型切换，因此该数值反映串行切换成本，而非单模型常驻成本。

| System Candidates (GPU, one model at a time) | Reranker features | Peak GB |
| --- | --- | --- |
| Chana-S KD LLM-300M student (16 decodes) | 3 students’ rescores, LM | 6.5 |
| Chana-M S + 2 KD LLM-300M, KD LLM-1B, | as S | 7.8 |
| CTC-300M/1B, XLS-R-300M/1B, |  |  |
| Whisper-small/turbo |  |  |
| Chana-L M + 7B teacher, 7B-start (16 decodes) | as S | ≤24 |

表中 LM 指后文的 Quechua 语言模型与方言标记特征，KD 指知识蒸馏。按表运行时，候选模型串行占用显存：Chana-S 若只做贪心解码为 3.7 GB，提交版用三个蒸馏学生依次重打分后升至 6.5 GB；Chana-M 最大成员为 LLM-1B 的 8 路束搜索，峰值 7.8 GB；Chana-L 因含 7B 教师而为 ≤24 GB。由此可见档位由峰值显存而非名称中的模型规模决定，因为名义 300M 编码器的学生总参数实为 1.63B。

推理时，每个基于大语言模型的识别模型对一条音频给出 16 次解码，包括一个 8 路束搜索列表和温度 0.8 下的 8 次采样；CTC（连接时序分类）与 Whisper 成员给出各自 8 路列表。去重后 S 池约 8 条、M 与 L 池 41–56 条，重排器比较按票数排序的前 16 条成对候选；Chana-S 的重排器在 CPU 上执行，峰值显存仍由候选模型串行决定。原文未披露采样率、帧长、帧率、编解码码率或流式前瞻窗口，因此无法据此还原固定音频帧张量。

### 从 LoRA 教师到总参数 1.63B 的学生：音频、词元与训练信号

取一条持续 1 s 且贯穿各分支的音频波形作为例子。它先进入基于 7B 大语言模型的教师：语音编码器把波形切成若干帧并编码为向量，解码器在 Puno 语言代码 qxp_Latn 条件下产生词元序列；同一波形再送入独立的 CTC 模型，用于比较教师转写与 CTC 转写的差异。原文没有披露采样率、帧移、编码器层数与隐藏维度，所以只能追踪“波形→可变长度声学向量→离散词元” 这一路径，无法据原文给出固定样本点数、帧数或投影矩阵形状。

教师对额外音频的每条转写再与独立 CTC 结果比较，丢弃差异最大的 10% 片段；保留下来的转写作为银标准监督。与此同时，教师在每个解码位置输出前 8 个词元的概率分布，该分布离线缓存，后续不再让教师参与学生前向计算。这里的分布不是一段连续音频信号，也不参与候选池检索，而是训练时的软目标；过滤后的转写则同时作为硬目标和其他学生监督。

学生沿用同一 1 s 音频例子的输入路径，但语音编码器为 300M、总参数为 1.63B 的 omniASR-LLM-300M。它在每个位置同时接收金标准词元的交叉熵监督与教师前 8 个词元的 Kullback–Leibler（KL）散度监督，损失是两项按 α 加权之和；原文取 α=0.5、温度 τ=1。α=1 会退化为只看人工参考，α=0 会只看教师分布；τ=1 表示没有额外升温平滑。由于只缓存教师前 8 个词元，KL 散度项并非全词表计算。学生训练后的同一段音频在推理时生成 16 次解码，去重后形成 S 池约 8 条候选，再交给重排器。

训练信号的方向是从教师缓存分布和人工参考指向学生参数更新；推理时则从学生的束搜索与温度 0.8 采样向外产生候选，再由重排器选择，二者不能混为一次反向传播。其他 CTC、XLS-R 与 Whisper 学生只共享金标准与过滤标签，其中 CTC、XLS-R 与 Whisper 不接收这条词元蒸馏损失；蒸馏的 LLM-1B 学生则同样使用教师分布。原文未逐项列明所有学生的冻结层，只明确 LoRA 作用于教师语音编码器与 Puno 语言代码，因此不宜补写未披露的冻结方案。

### 两阶段教师适配、离线词元蒸馏与按说话人隔离的重排训练

#### 教师与学生如何更新

教师从 omniASR-LLM-7B 出发，LoRA 的秩为 16、缩放系数 α=32，作用于语音编码器与 Puno 语言代码 qxp_Latn，分两阶段训练。第一阶段使用金标准加教师标注音频；第二阶段只用金标准、金标准切段和保留录音，并把脚本提示权重降至 0.3，学习率 0.000025，每一步 180 s 音频，固定 500 步且不按检查点挑选。这个阶段也读了保留开发句子的录音，虽然说话人属于训练集，但提示文本对应未见句子，故最终 Chana-L 使用进入该阶段之前的检查点，避免利用测试提示。

学生直接使用缓存的教师前 8 个词元分布与人工参考，在加入过滤银标准的金标准数据上更新，共 4,000 步；每批输入 100 s 音频，学习率 0.00001，每 500 步按开发宏平均挑检查点。随机种子只在查看任何测试前按开发均值选取，候选成绩为 9.87、9.99 和 10.17，最终取 9.87 的种子。作者还报告，对教师加入银标准、继续训练、做数据增强或以最小 WER 为目标续训都未改善未见或自发开发集，最终配方之后的续训反而约差 0.3 个 WER 点；同一权重起点的重复训练在未见测试为 10.47→10.47、自发为 6.85→6.89，说明后一阶段结果大体可复现而非单次偶然。

#### 重排器、语言模型特征的训练边界

重排器不是重新生成转写，而是把按票数选出的前 16 条候选两两配对，用直方图梯度提升树分类器学习哪一条更可能获胜；输入特征包括各成员票数占比与名次、最小贝叶斯风险一致性、长度和时长比、三个蒸馏学生在教师强制条件下的对数概率，以及区分候选对的编辑类型，如撇号、阻塞音后的 h、q/k、u/o、i/e、词尾 n 与词边界。树模型训练 300 轮、学习率 0.05、最多 31 个叶、每叶至少 50 个样本、L2 惩罚 1.0，候选最终得分是其平均获胜概率。

Quechua 语言模型与方言特征作为额外打分接入同一重排器，而不会单独生成候选：包含按 Puno 加权的词 4 元语言模型、字符 6 元模型，以及用 83 个 Puno 后缀关闭表贪心剥离词干与后缀后计算的 4 元分数；方言项统计候选中的 -sha-、-chis 与 -chka-、-chik 等标记及平滑对数几率。语言模型只在训练文本上训练，并按重排器说话人折外拟合；三个蒸馏学生的教师强制打分也作为固定特征，不在这一阶段更新。重排器在开发集上以两折且说话人互斥的交叉验证训练，之后冻结等待官方测试；每个最终重排器再对 5 次装袋运行取平均，因为仅换训练种子结果就会变动约 0.2。

### 开发集与官方测试：分档重排的收益、排序变化与显存代价

评测协议关心的是同一候选池能否因选择器改善而获得更低错误率，而不是借不同数据量制造表面最优。开发宏平均是新句脚本、未见说话人与句子的脚本、自发三个开发子集 WER 的等权算术平均，并非把 3 段录音按时长合并成一个微平均；各子集的时长与说话人数不同，因此两种口径不会等价。系统选择在该宏平均上进行，每个系统只查看一次自建测试；重排器的开发分数采用折外结果，差异用配对自助重采样检验。官方测试按官方参考计算 WER 与 CER，二者均为越低越好。

#### 候选池投票、Oracle 与选择缺口

下表给出三个档位在同一开发集上的多数投票结果与候选池内事后最低 WER 的 Oracle（理论上限），表中数值均为 WER。每个开发子集分列投票与 Oracle 两列，依次给出新句脚本、未见脚本和自发子集的结果，均为 WER；投票列是同池多数表决的可运行基线，Oracle 列是同池候选中事后挑出最低错误候选的理论上限。三个候选池逐级包含：S 只有蒸馏 LLM-300M 学生，M 在 S 上加入其他学生，L 又在 M 上加入 7B 教师。多数投票是同池中可直接运行的基线；候选数来自去重后的完整列表，Oracle 不是可运行系统，只用于检查好答案是否已经进入候选池，并非可提交方法。

| 档位 | 每片段候选数 | 新句投票 WER | 新句 Oracle WER | 未见脚本投票 WER | 未见脚本 Oracle WER | 自发投票 WER | 自发 Oracle WER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S | ∼8 | 9.78 | 4.73 | 11.23 | 5.41 | 8.98 | 4.98 |
| M | 41–53 | 8.79 | 2.21 | 10.40 | 3.95 | 8.24 | 4.25 |
| L | 44–56 | 8.76 | 2.00 | 10.40 | 3.74 | 8.24 | 4.04 |

三档的投票结果与 Oracle 之间都存在明显差距：S 为 9.78→4.73、11.23→5.41、8.98→4.98，M 为 8.79→2.21、10.40→3.95、8.24→4.25，L 为 8.76→2.00、10.40→3.74、8.24→4.04。M 与 L 的投票结果几乎相同，而 L 的 Oracle WER 在三个子集均比 M 低约 0.21，说明单纯增加候选不会自动改善多数表决；它只表明更低错误率的候选已经出现在池中。接下来要解决的是，如何在不查看参考转写的前提下从池里找出这些候选，因而训练重排器并加入语言模型特征；最终可运行系统及其成绩见随后比较。

#### 分系统柱值、排序反转与同池增益

下图把提交档位的最终结果按五个子集展开，其中开发集数值采用重排器的折外预测，纵轴 WER 越低越好，三色柱分别代表 Chana-S、Chana-M 和 Chana-L。它补充了上表只展示投票与 Oracle 的信息，使重排后的实际可运行系统可以直接按不同数据条件比较。

![原论文 Figure 2：Submitted systems by split: scripted (scr.) new sentences and unseen sentences, and spontaneous…](/audio-research-portal/images/papers/2612.25566/figure-2-1a8e51bd102b5670.png)

*论文图 2：三种 Chana 系统在五个开发与留出子集上的分组 WER 对比（原论文 Figure 2）。*

五个子集的数值为：新句开发依次 8.16、7.08、6.9；未见脚本开发依次 10.4、8.94、7.69；自发开发依次 8.68、8.46、8.12；自建测试未见脚本依次 12.3、12.57、10.73；自建测试自发依次 9.24、8.09、6.85。Chana-L 的 WER 在五个子集都低于另外两档，但 Chana-S 与 Chana-M 的顺序并不固定，尤其自建测试未见脚本中 S 的 12.3 低于 M 的 12.57，说明细小差距未必代表稳定排序；原文也称这些测试集较小，单个子集约 0.5 以下的差异很少显著。

与同池多数投票相比，最终系统在自建测试的自发子集分别使 Chana-S、Chana-M、Chana-L 的 WER 降低 0.9、0.5、1.5 点；在未见脚本子集上，Chana-S 与 Chana-L 分别降低 1.1 和 1.8 点，Chana-M 持平。收益最大的是新句与自发条件，恰是官方测试着重的两类条件；这些差值以同池投票为基线，只适用于同池比较，与上一段各系统绝对 WER 的跨档比较属于不同口径。

#### 官方榜单的排序、语域与性别差异

官方 659 条、0.99 h 测试上，Chana-L 的总 WER 为 11.93%、CER 为 2.57%，Chana-M 为 12.11%、2.64%，Chana-S 为 13.73%、2.94%，论文报告三者分列第一、第二和第 4 名。最强主办方基线 omniASR-LLM-7B 零样本为 18.81% WER、3.50% CER，采用金标准加银标准继续预训练的 XLS-R 为 27.42%、5.42%。这些是在独立参考下得到的提交结论，和自建测试的绝对数值不可直接横比。

分条件看，Chana-L 的脚本与自发 WER 为 10.08% 和 13.14%，Chana-M 为 9.89% 和 13.57%，Chana-S 为 10.80% 和 15.66%；因此 Chana-M 取得三者中最好的脚本成绩，但总体排名仍低于 Chana-L。零样本 7B 基线恰相反，脚本为 20.56%、自发为 17.66%。性别列中 Chana-L 为女性 12.29%、男性 10.79%，Chana-M 为 12.84% 与 9.83%，Chana-S 为 14.47% 与 11.43%。原文用测试元数据指出，自发片段全部来自 60 多岁且不在训练集的说话人；自发语音占女性测试音频的 60%，占男性测试音频的一半。这为女性与部分自发差距提供了数据分布解释，但只凭这种相关性只是相关证据，不是单因素因果结论。

### 等数据蒸馏、语言模型特征与失败尝试能隔离哪些增益

#### 蒸馏收益与随机波动

在数据完全相同时，词元蒸馏对未见脚本测试的帮助可以直接与普通交叉熵训练对照：三个蒸馏随机种子平均 WER 为 13.79，范围 13.09–14.92，前两个种子的 CER 为 2.60 和 2.85；两个交叉熵种子平均为 16.10，分别为 15.97 和 16.23，CER 为 3.07 和 3.13。每个蒸馏种子都低于两个对照，平均差约 2.3 个 WER 点；自发测试的蒸馏平均为 9.28，对照为 9.67，收益只有 0.39 点，明显小于未见脚本。作者同时报告蒸馏学生在见过的测试句子为 10.19、在未见测试句子为 13.09，并强调这一记忆差距；蒸馏种子在未见测试上最多可相差 1.8，所以必须在开发集上选种子。

#### 语言模型特征、失败尝试与选择边界

语言模型与方言标记特征是加在既有重排器上的可控消融，而非与更大模型混在一起。加入它们使开发宏平均在三档分别下降 0.54、0.60、0.81 个 WER 点，前两项的检验结果为 p = 0.007 和 p < 0.001，原文未给 L 档 p 值；在自建测试上 S 降 0.37、L 降 0.24，M 持平。若从同一池的多数投票算起并把成对重排和这些特征合计，开发宏平均总改善为 S 0.9、M 1.0、L 1.6 个 WER 点。重排器种子单独可动约 0.2，因而最终取 5 次装袋平均；这也提醒 0.1–0.2 的局部差异不能脱离方差单独解读。

哪些尝试没有转化为增益同样重要。教师加入银标准或在最终配方后续训、增强、以最小 WER 为目标继续训练，都未改善未见或自发开发，续训约差 0.3 点；跨模型家族标签过滤虽更会排序坏标签，也未让学生更好。额外采集的 20.5 h 广播域银标准、修正编码问题后的 Siminchik 人工转写、质量估计筛选银标准与约 50,000 个 LLM 生成形态变体，均只在特定广播域有效或没有稳定帮助；形态变体只覆盖不足 2% 的缺失参考形式。加宽 7B 束到 16、词或字符级识别器输出投票（ROVER）与最小贝叶斯风险组合、把额外 712 条保留片段用于重排训练，也都未超过提交方案。

一个具有方向性的负结果是再用重排后的 7B 候选改制银标准并重训学生：27.6% 的标签发生变化，自发测试改善 0.42 个 WER 点，却在未见脚本句子变差 1.83 点；伸缩方向不同，不能据此声称普遍提升。音频头从真实混淆对学到 86% 的成对准确率，词级差异跨度打分也未通过选择规则；额外重排训练没有改善，成绩反而增加 0.04 至 0.15 个 WER 点。以上说明作者选择主要受未见句子和跨域代价约束，而不是只追单一子集。

### 剩余 WER 余量、参考转写偏差与真正部署前提

#### 选择上限、代价与未解决错误

成对重排确实把多数投票与 Oracle 之间的差距缩小了一部分，但原文报告在未见脚本开发集只恢复 14%（S）、23%（M）和 41%（L），重排后仍留下约 4–5 个 WER 点的池内余量；因此继续堆模型不是唯一方向，如何在上下文中识别单后缀错误或由母语者判断成对候选更值得尝试。显存收益也在递减：从 3.7 GB 到 7.8 GB 把开发宏平均由 10.4 拉到 8.2，再把显存提高约 3 倍换 7B 只再得 0.6。时间代价不轻，官方 0.99 h 音频在 1 张 A10G 上含打分共需 S 1.3 h、M 4.8 h、L 5.4 h，M 是 S 的 3.7 倍，L 只比 M 长 13%。

错误结构解释了 WER 与 CER 的分离。Puno Quechua 是黏着语，一个后缀写错会毁掉整个长词的词级匹配，却只多错一两个字符；官方榜单所有系统 WER 是 CER 的 4–5.5 倍，词错误中替换占 80%–84%。脚本错误约三分之一是正确词干后的单后缀滑落，-n 单独一项占 1/4，这正是自行训练形态变体仍不够或文字后处理空间大的原因。另一方面，1%–2% 的参考本身拼写不稳定，像 huk/huq、runa simi/runasimi 或连写分写差异会把并非识别失败的输出计成错误；系统按解码原样提交，未重写拼写。

#### 参考偏差、结论边界与复现条件

自建自发参考有一个必须明示的前提：它们是从 7B 输出后编辑的，因此零样本 7B 在该子集得到极低的 4.00% WER，可能偏向 7B 家族；这可以部分解释蒸馏在自发子集仅 0.4 点的提升以及教师的一部分领先，却不能解释未见脚本上 2.3 点的蒸馏收益，因为那些参考来自事先写好的提示文本。官方测试参考独立于作者模型且档次顺序与自建测试一致，增强了外部有效性，但仍未提供官方测试上的置信区间或多种子重复提交报告；自建子集很小，低于约 0.5 的差异应谨慎。论文还把最终 7B 单模型标为未提交的星号结果，它训练时见过未见提示（仅换说话人），该数字不能当作官方提交策略。

复现与部署要分开看代码、权重、数据和可运行系统。论文给出项目页链接，但正文未声明代码已经开源、权重可供下载或已有可直接执行的完整系统；论文也未披露采样率、帧长、码率、上下文窗口或训练用 GPU 型号和训练时长，因此无法凭正文完整复刻硬件与前端信号处理。已确认的是单机按一次一个候选模型的路径、S/M/L 峰值显存门槛、最终模型与随机种子选择流程，以及语言模型仅在训练文本上拟合、重排器在官方测试前冻结等边界；这些条件只适用于已评测的 Puno Quechua Common Voice 域，其他 Quechua 变体、更小设备和说话风格迁移尚属未来工作。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移、编解码码率、流式前瞻窗口或音频张量维度；仅报告 WER/CER 的字符映射口径，以及 Chana-S 单模型贪心解码的实时因子（RTF）为 0.05。官方 0.99 h 音频在 1 张 A10G 上含解码与教师强制重打分的耗时，按 S、M、L 为 1.3 h、4.8 h、5.4 h。
- **训练与评测数据**：数据来自 Common Voice Puno Quechua 的脚本集 27.0 版与自发集 5.0 版。训练含 30.8 h 金标准语音（25.9 h 脚本、4.9 h 自发）和 20.0 h 模型生成银标准自发语音；自建开发与测试按说话人和句子划分，并从训练移除 150 个脚本句子。官方测试共 659 条片段、0.99 h，其中 438 条脚本、221 条自发。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号、数量和训练时长；仅致谢说明获得 GPU 资源，并报告推理与耗时在 1 张 A10G 上测量。因此不能从文中给出总算力、训练能耗或单卡训练天数。
- **核心超参数与配置**：教师 LoRA 秩 16、缩放系数 α=32，作用于语音编码器与 Puno 语言代码；第二阶段脚本提示权重 0.3、学习率 0.000025、每步 180 s、固定 500 步且不选检查点。学生蒸馏取教师前 8 词元、α=0.5、温度 τ=1、交叉熵与 KL 散度各占一半，共 4,000 步、每批 100 s、学习率 0.00001。候选重排使用 300 轮、学习率 0.05、最多 31 叶、每叶至少 50 个样本、L2 为 1.0，并平均 5 次装袋；所有 16 次解码含温度 0.8 的 8 次采样。
- **推理速度与部署开销**：峰值显存按最长测试片段、批大小 1 测量：Chana-S 提交版 6.5 GB（单模型贪心为 3.7 GB），Chana-M 7.8 GB，Chana-L ≤24 GB；名义 300M 编码器的蒸馏学生总参数为 1.63B。官方 0.99 h 测试在 1 张 A10G 上含重打分耗时分别为 1.3 h、4.8 h、5.4 h，Chana-S 贪心 RTF 0.05；去重候选数约 8、41–53、44–56。
- **开源产物与协议状态**：论文只给出项目页链接 <https://aoncevay.github.io/yachachiq-yachakuq/> ，正文未声明代码已开源、权重可下载、数据集再分发许可或可直接运行的完整安装包，也未说明随附说明文档覆盖范围。论文提到该链接不能单独证明上述产物已由作者公开。
- **附录与补充材料要点**：所给材料未见附录；正文无采样率、帧长、码率、训练 GPU 数量或训练时长等补充规格。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.25566v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：官方 659 条、0.99 小时测试上三档 WER 为 11.93、12.11 和 13.73，分列第 1、第 2 和第 4，均明显优于组织者最强 18.81 零样本基线，并给出 scripted、spontaneous 及性别子组。

- 核心优势：说话人与提示句隔离、官方测试新说话人和 95% 新句核验、同数据多随机种子 KD/CE 对照，使约 2.3 WER 的蒸馏收益及重排分步增益可以核对。

- 核心优势：实测 3.7、6.5、7.8 及不超过 24 GB 的峰值显存和单张 A10G 上 1.3、4.8、5.4 小时整段耗时，同时报告 Oracle 尚余 4 至 5 点 WER 及大量负结果。

- 主要短板：官方自发片段全部来自训练未见六十余岁说话人且女性构成不同，自建自发参考由 7B 输出后编辑；小规模单划分中约 0.5 以下差异很少显著，外部效度与统计稳健性仍有缺口。

- 主要短板：M 档加入语言模型与方言特征后未见 scripted 由 12.30 变为 12.57，三档候选 Oracle 仍留 4 至 5 点 WER，候选选择仍是核心瓶颈。

- 主要短板：提交系统在单张 A10G 处理 0.99 小时音频需 1.3 至 5.4 小时且仅以批大小 1、最长片段测量显存，未提供并发、跨 GPU 或其他终端压力测试。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
