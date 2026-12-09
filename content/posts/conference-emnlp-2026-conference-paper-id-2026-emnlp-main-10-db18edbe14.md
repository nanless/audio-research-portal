---
title: "CALM: Class-Conditional Sparse Attention Vectors for Large Audio-Language Models"
date: 2026-11-30
draft: false
description: "针对冻结大音频语言模型用均匀投票复用注意力头做少样本分类在异质标签下易受弱头干扰的问题，CALM 为每个头与类别估计边距可靠性并做稀疏加权投票，在 Qwen2-Audio 的 AudioSet 上较均匀投票提升 14.52 个百分点并在完整标签与跨架构上保持领先，代价是在二分类少样本与伪标签先验差时易过拟合或传播误差。"
tags: ["注意力机制", "模型集成", "音频分类", "语音伪造检测"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结大音频语言模型中按类别加权的稀疏注意力分类器"
paper_digest_original_title: "CALM: Class-Conditional Sparse Attention Vectors for Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.10"
paper_digest_workbench_source_sha256: "f96a623822c118f78974230835ba4077631a1c9692f614b303e27d8a485c9cc8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.10/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.10.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频分类"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对冻结大音频语言模型用均匀投票复用注意力头做少样本分类在异质标签下易受弱头干扰的问题，CALM 为每个头与类别估计边距可靠性并做稀疏加权投票，在 Qwen2-Audio 的 AudioSet 上较均匀投票提升 14.52 个百分点并在完整标签与跨架构上保持领先，代价是在二分类少样本与伪标签先验差时易过拟合或传播误差。"
paper_digest_reader_sections: [{"heading":"冻结大音频语言模型做判别式分类为何落后于专用系统","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CALM 全流程：冻结注意力头到按类别加权投票的衔接方式","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"类别条件可靠性：边距置信度与稀疏专家权重的计算分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无标签自标注扩展与推理执行路径如何保持免微调","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主评测与完整标签空间评测：收益最大处与失效点","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融验证：全局权重、归一化与随机选择的对照结果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["MIT CSAIL"],"name":"Videet Mehta"},{"affiliations":["MIT CSAIL"],"name":"Liming Wang"},{"affiliations":["Tuebingen AI Center, MIT-IBM Watson AI Lab"],"name":"Hilde Kuehne"},{"affiliations":["MIT-IBM Watson AI Lab"],"name":"Rogerio Feris"},{"affiliations":["MIT CSAIL"],"name":"James R. Glass"},{"affiliations":["MIT CSAIL"],"name":"Muhammad Jehanzeb Mirza"}]
paper_digest_abstract_sha256: "a54385e4375a662f5b684667a71be9832537578f9057a77c698d51f45a8df1de"
paper_digest_sidecars: {"citation.bib":{"sha256":"a6b8b05690d43928f01d16809c165cbec3cceedb4f7a1eb9f47dd67723f7b428","url":"/audio-research-portal/client/papers/2026-11-30/conference-db18edbe14f65fd52cb37cac/citation.bib"},"citation.json":{"sha256":"78408f7ba1d53b12b72addd6a647f29c1b6cc193fcab31a471ecb6e096a3ed35","url":"/audio-research-portal/client/papers/2026-11-30/conference-db18edbe14f65fd52cb37cac/citation.json"},"citation.ris":{"sha256":"fefba868aa02101c2ec0550d0cdbd4a5d35937eda435d735bdfe3d4db40f8902","url":"/audio-research-portal/client/papers/2026-11-30/conference-db18edbe14f65fd52cb37cac/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f9ca061e6b7b676d19028f7d12bfbfa15e0176f62ef69ca982de86fa576b04a1","url":"/audio-research-portal/client/papers/2026-11-30/conference-db18edbe14f65fd52cb37cac/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.10"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.10"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.10"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.10/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.10.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9e2f384acd88556140e8e6fdd8441c18b238cce82ed66250aff142da189b431d"
paper_digest_api_reader_plan_sha256: "73c40334f86c6290ac18eb3abdda5a90664a6e0f54477490c8a8ab3b80d6a57f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "539beca5430ae93fa2f6f2088f164fdbba94f7caead73b583a48055c87c55b4e"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c230b79b3bd62b1e2daf956ae9a5e3cadafbff7c4ee8f257b51c1d895f2f3fda"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1be6e6871a2c7ae6cb1abcfbfa75bffebbd06ca2903dd1de0ea8ebd205605fbe"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7c37e3cc137da1a0ace6b7697423e7a7e4318155dc3eec5efd231f95c272f2af"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.model-ensemble","label":"模型集成"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"}]
paper_digest_primary_method: "模型集成"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 冻结大音频语言模型中按类别加权的稀疏注意力分类器

> 英文题目：*CALM: Class-Conditional Sparse Attention Vectors for Large Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.10`
> DOI：`10.18653/v1/2026.emnlp-main.10`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.10/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.10.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Videet Mehta：MIT CSAIL
- Liming Wang：MIT CSAIL
- Hilde Kuehne：Tuebingen AI Center, MIT-IBM Watson AI Lab
- Rogerio Feris：MIT-IBM Watson AI Lab
- James R. Glass：MIT CSAIL
- Muhammad Jehanzeb Mirza：MIT CSAIL

## 📌 核心摘要

**问题与瓶颈：** 大型音频语言模型在音频问答等生成式任务上零样本表现较强，但在音频分类等判别式任务上常落后于专用分类器。直接用提示词解码类别易受提示设计影响，而专用模型又需要大量标注与任务训练。近期稀疏注意力向量方法从冻结模型中抽取少量注意力头做最近质心分类，并以等权多数投票聚合，在少样本下缩小了与专用系统的差距。但音频存在多事件重叠、类内类间差异大与语义线索时间模糊，不同类别依赖的判别头并不一致，等权投票会让弱头或噪声头干扰其不擅长的类别。

**核心思路与方法架构：** 与最近基线稀疏注意力向量的实质增量是将等权投票改为按类别估计每个头的可靠性并做加权软投票，把注意力头视为类别条件专家，同时保留每头类质心与稀疏选择思想。给定一条音频与包含正确标签及 3 个干扰项的多项选择提示，冻结的 Qwen2-Audio 或 Qwen2.5-Omni 语言塔输出每个注意力头的末 token 表示，其中 Qwen2-Audio 为 32 层每层 32 个头共 1024 个头且单头维度为 128，全部语言模型参数冻结而不更新。每个头内先按类内平均求质心并计算与查询的余弦相似度，再经温度系数转化为类别后验。接着用截断间隔衡量该头对真实类的置信裕量并在类内平均得到头类别可靠性，每类保留前 k 个头并经另一温度归一化为权重，在推理时对各头后验加权求和取最大类别。该过程属离线整句推理而无流式因果约束，从而让不同类别依赖不同头子集并压制不可靠头。

**关键实验与核心代价：** 在 Qwen2-Audio 的 AudioSet 上，CALM 以 59.40% 的准确率高于稀疏注意力向量的 44.88% 与零样本的 46.59%，论文报告相对等权基线提升 14.52 个百分点且相对零样本提升 12.81 个百分点，表明大而异质标签空间下类别条件加权最有效。摘要宣称音频、音视频、欺骗检测上最高分别提升 14.52、1.53 和 8.35 个绝对百分点，对应 AudioSet、VGGVideo 上 91.02% 对 89.49% 和 Qwen2.5-Omni LA-Spoof 上 81.99% 对 73.64%。在 Qwen2-Audio 的 VGGSound 上准确率为 88.15% 高于基线的 85.64%，在 Qwen2.5-Omni 的 VGGSound 上为 87.85% 高于基线的 87.11%，在 Qwen2.5-Omni 的 VGGVideo 上为 91.02% 高于基线的 89.49%，在 Qwen2.5-Omni 的 LA-Spoof 上宏平均 F1 为 81.99% 高于基线的 73.64%，而在 Qwen2-Audio 的 LA-Spoof 上为 61.10% 低于基线的 72.00%，构成二分类少样本下过拟合的负结果。关键消融显示去掉 L2 归一化后两骨干的 VGGSound 准确率分别回落至 87.03% 与 87.00%，去掉间隔可靠性后分别回落至 87.33% 与 85.52%，全局单权重在 LA-Spoof 上反而更好，而随机头在 top-k 为 5 时仅 27.35% 远低于 CALM 的 78.10%，中间稀疏度与 5-shot 至 10-shot 增益最大，伪标签变体通常低于全监督且在 Qwen2-Audio 的 LA-Spoof 上跌至 22.73%。由于任务为分类而非语音生成，论文未做人工主观听测，也未报告实时率或推理时延，仅强调冻结模型带来的最小额外开销。

**适用边界与深读导览：** 结论成立依赖于每类有约 20 个少样本可同时用于构建质心与估计可靠性，且候选集为包含真值与 3 个随机干扰项的多项选择形式，全标签空间与 10 次随机划分下的稳定性已在正文验证但提示词与干扰项分布变化仍可能影响数值。二分类欺骗检测、零样本先验较差时的伪标签自训练以及温度与稀疏度需按数据集选择是明确不适用或需正则化的场景，部署侧无延迟吞吐实测而不宜直接视为实时系统。代码已在正文脚注给出仓库链接，可对照运行复现主表与消融，欲深究间隔定义与类别条件归一化可查阅下文方法概述中的后验与权重部分及算法流程，欲核对跨骨干与全标签泛化可查阅下文实验结果中的稳定性与迁移小节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/mvideet/CALM> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 冻结大音频语言模型做判别式分类为何落后于专用系统

大音频语言模型在音频问答等生成式任务上零样本表现很强，但在判别式音频分类上仍落后于专用分类器。专用系统往往需要大量标注与任务相关训练，而直接复用冻结模型做分类可以降低训练成本与少样本复杂度，并让同一模型同时支持生成与判别两种用途。论文以 Qwen2-Audio 与 Qwen2.5-Omni 为代表，讨论如何在不微调参数的前提下把生成式模型转成可靠的分类器。

任务定义为 C 路少样本分类。训练集为每类 \(n_c\) 个样本的集合，测试集为独立查询。给定输入音频与提示文本，冻结模型输出每个注意力头 j 的末位隐藏表示 \(h_j\) ，维度为 d 。目标是在不更新模型权重的情况下，利用这些头表示构建分类器。评价采用准确率，伪造检测采用 Macro-F1 ，方向均为越高越好，且全程不做人工听测。

已有稀疏注意力向量方法为每个头计算类中心，即同类样本头表示的平均，再用余弦相似度度量查询与各中心的接近程度。每个头按训练集上最近中心分类的准确率排序，保留前 k 个头构成集合，并用均匀多数投票得到最终预测。该策略假设所有选中头在所有类别上同样可靠，权重均为 k 分之一，在图中对应水平虚线参考。

音频与视觉或文本不同，常出现多事件重叠、类内与类间差异大、语义线索在时间上模糊。不同注意力头往往对不同语义模式有功能分化，若强制均匀投票，不具判别力的头仍会干扰其不擅长的类别。论文因此把头看作按类别分工的专家，提出按类别估计可靠性并做加权软投票，这就是 CALM 与均匀投票的实质差异。

### CALM 全流程：冻结注意力头到按类别加权投票的衔接方式

CALM 保留与已有方法相同的按头类中心，不改动冻结模型，而是把硬投票换成按头后验的加权求和。关键增量是为每个头与类别二元组估计可靠性，允许不同类别依赖不同头子集。为对照，论文还实现全局加权变体，即每个头只有一个跨类别共享权重。另有自标注扩展，用无标签数据的伪标签同时估计中心与权重，推理时仍为免微调分类。

实现上基于 PyTorch ，在 NVIDIA A6000 GPU 上运行。Qwen2-Audio 的语言模型含 32 层，每层 32 个头，共 1,024 个头，每头维度为 128 ，特征取自语言塔而非音频编码器，以保留跨模态交互。Qwen2.5-Omni 同样取语言塔。提示为四选一问答，例如询问音频属于哪一标题，或判断语音是真实还是伪造。原文未披露采样率、帧长与码率等信号规格。

以 VGGSound 的 309 个类别为例，每类用 20 个样本做支撑集。查询音频连同候选文本送入冻结模型，得到 1,024 个 128 维末位向量。每个头内计算查询与 309 个中心的余弦相似度，再经温度系数转为 309 维后验分布。类别条件权重矩阵为类别数乘头数，仅每类前 k 个位置非零，加权求和后取最大者为预测。Qwen2.5-Omni 的头维度原文未披露，帧率变化亦未给出。

下面的四面板总览把上述流程拆成可跟踪的步骤，适合对照张量形态与分支汇合点阅读。左侧为特征提取，中间为中心构建与可靠性估计，右侧为推理投票。阅读时先沿箭头看主路径，再看中心与权重在分类器处的汇合，有助于理解冻结与可估计部分的分界。

[![原论文 Figure 2：Overview of CALM: We extract attention-head vectors from a frozen LALM given an audio input and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-2.png)

*论文图 2：四阶段流程示意：冻结模型提取注意力向量、少样本构建类中心、估计可靠性矩阵与加权投票推理（原论文 Figure 2）。*

图中 A 板显示波形与文本提示分别送入标有雪花标记的冻结模型，层与头排成蓝色方块网格。B 板把每类 N 个样本的头表示堆叠后平均为绿色中心，示例含火车、蛇与鼓 3 类。C 板用无标签数据与中心算出按类别的顶部概率，再经边距与稀疏化得到橙色可靠性矩阵。D 板把查询、中心与矩阵送入加权投票分类器，输出对蛇类 0.7 的最高分数，完整呈现免微调执行路径。

### 类别条件可靠性：边距置信度与稀疏专家权重的计算分工

每个头的原始余弦分数先经温度系数 \(\tau_p\) 做归一化，转为该头上的类别后验分布。温度越小分布越尖锐，越大越平滑。对有标签样本，论文计算截断边距，即正确类后验减去最强干扰类后验，再与零取大。边距为正表示该头在此样本上能拉开差距，为零则视为不可靠而不贡献，避免错误低置信样本污染估计。

全局变体把所有训练样本的边距平均为每个头一个可靠性，保留最大 k 个构成共享集合，再用温度系数 \(\tau_w\) 做归一化得到权重。完整模型则按类别平均，即只用该类 \(n_c\) 个样本的边距得到头与类别二元可靠性，并为每个类别独立选前 k 个专家头。类外权重为零，类内权重经归一化和为一，从而实现不同类别复用不同头子集。

推理时把各头后验按对应类别的权重加权求和，再取最大类别为预测。实现中对头表示做 L2 归一化，消融显示去掉该步会稳定降低准确率，说明原始激活尺度差异会损害中心质量。稀疏度 k 的选择体现权衡，头太少会丢弃有用证据，头太多会稀释最具判别力专家的贡献，最优常出现在中间而非两端。温度在 0.001 到 2 的集合中搜索，多数数据集取 0.03 与 0.5 ，AudioSet 取 0.001 与 0.5 。

整个方法不更新任何模型参数，冻结边界清晰。需要估计的只是每头每类的中心向量与可靠性标量，均由少样本均值与边距均值闭式求得，无梯度回传。超参数可来自少量有标签验证集，也可完全来自伪标签数据选择。推理为单次冻结前向加余弦与加权求和，原文称额外开销极小，但未披露延迟与显存等量化成本。

### 无标签自标注扩展与推理执行路径如何保持免微调

为利用无标签数据，论文先对每个无标签样本做 M 次随机解码，解码温度在 1 到 2.5 之间均匀采样。用多数投票得到伪标签，仅保留至少半数解码一致的样本，构成伪标签支撑集。随后在其上同样计算中心与可靠性，流程与有标签情形一致。该设计把伪标签看作自训练的补充，而非主要收益来源。

推理执行路径保持免微调。查询与候选提示送入冻结语言塔，一次前向即得全部头的末位表示，无需逐步自回归生成类别名。相似度、后验与加权投票均为向量运算，可批量完成。原文在 A6000 上验证功能，但未给出吞吐、首词延迟或 RTF 等部署指标，也未说明分块流式与缓存策略，因此尚不能直接推断实时性。

同一支撑集既用于构建中心又用于估计可靠性，每个样本对中心贡献为 \(n_c\) 分之一。这种复用可能引入乐观偏差，论文用 10 次独立采样 20 个样本支撑集检验稳定性，并用完整标签空间评测检验对干扰项采样的依赖。伪标签质量依赖零样本先验，若先验很差则会传播误差，这是需要付出的代价。

温度与稀疏度的选择具有数据集相关性，验证相关的稀疏度选择不可避免。实验显示用伪标签数据选择的超参数可与有标签验证相当，在 VGGSound 上达到 88.15% ，较 72.94% 的零样本有明显提升。这说明在无标签条件下仍可调参，但前提是伪标签先验不能过差，否则选择也会失准。

### 主评测与完整标签空间评测：收益最大处与失效点

评测公平性先行说明。主结果采用四选一多选题，每题含真值与 3 个随机干扰项，且零样本、均匀投票与 CALM 在同一次运行中共用相同候选项与测试样本。CALM 用 20 个样本支撑集同时构建中心与可靠性矩阵。指标为准确率，伪造检测为 Macro-F1 ，方向均为越高越好。研究未做人工听测，均为自动指标，缺听感验证需要在解读时留意。

#### 主结果趋势与最大收益来源

ESC-50 上两种方法均接近饱和，差距很小。VGGSound 上 CALM 较均匀投票在 Qwen2-Audio 上提升 2.51 个百分点，在 Qwen2.5-Omni 上提升 0.74 个百分点。最强收益出现在 AudioSet 上，Qwen2-Audio 下 CALM 达 59.40% ，均匀投票为 44.88% ，零样本为 46.59% ，论文报告提升 14.52 个百分点与 12.81 个百分点。该集标签非互斥，均匀投票易受对特定类别校准差的头拖累，而按类别降权可缓解。视听与视觉上也有提升，伪造检测为例外，Qwen2.5-Omni 下 CALM 更好，Qwen2-Audio 下则不如均匀投票。

伪标签通常低于完全监督，但多数设置仍具竞争力。Qwen2-Audio 伪造检测是严重失效，CALM 加伪标签跌至 22.73% ，而零样本仅 16.19% ，符合伪标签传播较差先验的解释。与微调对比中，CALM 在 ESC-50 上与最优持平，在 VGGSound 上超过低秩适配与均匀投票并明显强于 CLAP 嵌入最近邻，但在伪造检测上判别式微调更有效。

#### 完整标签空间评测是否依赖干扰项采样

为检验收益是否依赖三干扰项采样，论文去掉多选题约束，在完整标签空间上直接分类。零样本改用自由生成加句向量相似度映射，两种头方法直接在全部中心上分类。下表展示 3 个数据集的对照，含零样本与两种头方法，指标为准确率，可据此判断干扰项移除后按类别加权是否仍然有效。

| Dataset | ZS | SAV | CALM |
| --- | --- | --- | --- |
| UrbanSound8K | 40.71 | 77.78 | 78.88 |
| EuroSAT | 22.80 | 64.23 | 69.17 |
| VGGSound | 12.94 | 48.40 | 50.68 |

该展示的三行中 CALM 均为同行最高。去掉干扰项后，零样本因需自由生成再映射而明显走低，在 VGGSound 上仅 12.94% ，而两种头方法仍保持稳定并由 CALM 领先。这表明按类别加权的好处不限于四选 1 采样，在完整标签空间依然成立，且代价仅为预先计算的权重矩阵。

#### 注意力头按类别特化的直接证据

为理解为何按类别加权有效，需要直接观察权重在不同类别上的分布形态。若所有类别共享同一组均匀权重，曲线应为阶跃，而按类别学习应呈现差异化长尾。下图给出 10 个示例类别的权重留存函数与 4 种均匀参考，阅读时先看坐标与刻度，再对比实线与虚线的衰减速度。

[![原论文 Figure 3：Per-class weight survival functions for VGGSound.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-3.png)

*论文图 3：不同类别权重留存函数对比：实线为 10 个示例类别，虚线为均匀投票参考（原论文 Figure 3）。*

图中横轴为权重值 0 到 0.06 ，纵轴为大于该值的概率，采用对数刻度从 10 的负三次方到 1 。10 条实线代表不同声音事件，4 条虚线为 k 为 100 、300 、500 与 1,024 时的均匀权重。实线衰减明显慢于虚线阶跃，且彼此分离，例如红色演奏邦戈鼓尾部延伸至 0.05 以上，而浅蓝冲厕所声早早跌落，证明少数头承载多数证据且分工随类别变化。

若特化结构真实存在，最强头应在层与头位置上呈现规律，而非均匀散布。下图统计 309 个类别各自权重最大头的落点热图，颜色表示被多少类别复用。阅读时先确认横纵轴为层序号与层内头序号，再看深色集中区域与大面积浅色背景的对比。

[![原论文 Figure 4：Most influential attention heads across classes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-4.png)

*论文图 4：309 个类别各自最强头的层与头位置分布热图，深色表示被多个类别复用（原论文 Figure 4）。*

图中横轴为层序号 0 到 30 ，纵轴为层内头序号 0 到 31 ，右侧色标为频次 0 到 14 。深色格集中在 18 层以后的右侧区域，少数格达 12 到 14 个类别复用，多数区域为接近零的浅黄。这说明判别力最强的专家头多位于后层，同时存在少量通用头，CALM 利用的正是这种结构化分工而非所有头的弥散贡献。

### 消融验证：全局权重、归一化与随机选择的对照结果

消融围绕两个设计展开，即是否按类别估计可靠性，以及稀疏聚合与归一化是否必要。同时检验样本数、稀疏度、随机对照、种子稳定性与跨架构迁移，以明确收益来源与适用边界。本节两张定量表与一组消融图分别对应随机选择对照与跨架构对照，指标均为准确率，方向越高越好。

#### 全局与局部加权的稀疏度行为

全局共享权重可视为正则更强的简化版，在类别少时可能更稳，而局部按类别权重在类别多时更灵活。下图左侧对比两种加权随保留头数的变化，右侧对比不同样本数下稀疏度的影响。阅读时先看左侧实虚线分离，再看右侧高低柱群随稀疏度的峰值移动。

[![原论文 Figure 5：CALM ablations. Left: class-conditional local weighting consistently outperforms global weighting,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4299de8de41d/figure-5.png)

*论文图 5：全局与局部加权随稀疏度变化曲线及不同样本数下稀疏度影响柱状对比（原论文 Figure 5）。*

左侧横轴为保留头数 5 到全部，纵轴为准确率 70.0% 到 90.0% ，蓝色为 Qwen2-Audio ，红色为 Qwen2.5-Omni ，实线为局部，虚线为全局。局部在头数较多时优势扩大，Qwen2.5-Omni 局部在 40 个头附近达峰后下降，全局虚线在多头时更快衰减。右侧显示 10 个以上样本柱群达 80% 以上，1 个到 5 个样本柱群明显偏低，且 5 个到 10 个样本间提升最大，峰值多在中间稀疏度。

#### 随机头对照是否证明结构化选择

为排除收益来自头数量而非选择的质疑，论文用随机头加随机权重做反事实对照，稀疏度从 5 到 100 全覆盖。下表基于 Qwen2.5-Omni 在 VGGSound 上的结果，可直接对比相同稀疏度下结构化选择与随机选择的差距，尤其关注极稀疏区的表现分化。

| top-k | Random | CALM |
| --- | --- | --- |
| 5 | 27.35 | 78.10 |
| 10 | 38.04 | 83.26 |
| 20 | 53.08 | 86.66 |
| 40 | 68.52 | 87.85 |
| 100 | 79.79 | 86.95 |

在该展示的 5 个稀疏度下 CALM 均明显高于随机选择。极稀疏时差距最为悬殊，随机仅二十余而 CALM 已达七十以上，随头数增加随机逐步爬升但仍未反超。该对照与前述中间稀疏度最优的结论一致，说明保留全部头并非最优，精选专家头才能避免稀释。

#### 跨架构迁移与归一化等细节

为检验头特化是否为 Qwen 系列特有，论文在 3 个额外多模态与音频语言模型上复测 VGGSound 。下表对比均匀投票与 CALM ，可观察不同基线水平下按类别加权是否仍一致带来提升，并结合归一化与边距消融理解必要组件。这些架构基线差异较大，恰好能检验方法对不同先验强度的适应性。

| Backbone | SAV | CALM |
| --- | --- | --- |
| Qwen2-VL-7B | 71.03 | 73.93 |
| Phi-4-Multimodal | 47.99 | 49.72 |
| Audio Flamingo 3 | 67.93 | 69.14 |

3 组架构中 CALM 均高于均匀投票，Qwen2-VL-7B 从 71.03% 到 73.93% ，其余两组也有约 1 到 2 个百分点的提升，表明特化具有跨架构普遍性。组件消融显示去掉 L2 归一化会稳定下降，去掉边距可靠性在 Qwen2.5-Omni 上下降更明显。种子稳定性上 10 次划分方差很小，超参数用伪标签选择可与有标签验证相当，但二分类伪造检测上全局权重反而更好，提示少类少样本时按类别估计方差偏高。

### 假设边界、复现前提与工程选型建议

CALM 对标签稀缺与标签噪声敏感，可靠性由小支撑集估计，样本少时方差大。同一批样本既算中心又算可靠性，每个样本对中心贡献为 \(n_c\) 分之一，存在乐观偏差。论文用 10 次随机划分显示方差较小，说明问题有所缓解，但未给出置信区间，主结果多为单次 20 个样本运行，复现时应多次采样取均值与波动。

二分类伪造检测是明确失效模式。类别少且样本少时，为每对头与类别单独估计可靠性容易过拟合，共享权重的全局变体反而更稳。论文提出未来可用插值在全局与类别可靠性之间正则，但未验证。自标注依赖零样本先验，当前仅保留半数以上解码一致样本的简单过滤，在先验很差时仍会传播误差，需要更强的过滤策略。

温度与稀疏度与数据集相关，稀疏度依赖验证选择，虽可用伪标签数据选择，但在先验差时也会失准。跨架构验证仅覆盖 3 个额外模型与有限任务，尚需更广评估。复现需注意代码链接在正文提及但属第三方收录，未确认官方维护与权重下载，信号采样率等规格与延迟、RTF 均未披露，也无试听页可对照。选型上标签空间大且异质时优先按类别加权，二分类少样本时可先试全局共享权重，样本争取 10 个以上并在中间稀疏度附近验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与延迟，仅说明从语言塔提取末位注意力头表示并做余弦相似度分类
- **训练与评测数据**：使用 ESC-50 的 2,000 个片段与 50 个类别、VGGSound 的超过 200,000 个视频与 309 个类别、AudioSet 的 527 个类别、ASVspoof 逻辑访问子集、EuroSAT 的 10 个类别、Oxford-IIIT Pets 的 37 个品种与 UrbanSound8K 的 8,732 个片段，主评测为每类 20 个样本支撑集与四选一多选题并做完整标签与多次划分检验
- **算力与训练耗时**：全部实验基于 PyTorch 在 NVIDIA A6000 GPU 上运行，使用冻结 Qwen 系列模型做特征提取，未更新模型参数
- **核心超参数与配置**：温度系数在 0.001、0.03、0.1、0.5、1 与 2 范围内搜索，多数数据集取 0.03 与 0.5 ，AudioSet 取 0.001 与 0.5 ，每类保留前 k 个专家头，伪标签用解码温度在 1 到 2.5 均匀采样并保留半数以上一致样本
- **推理速度与部署开销**：原文称额外开销极小，未披露延迟、吞吐、显存占用与 RTF ，推理为单次冻结前向加余弦相似度与加权投票
- **开源产物与协议状态**：论文正文提及代码链接并指向第三方收录地址，未能确认官方维护状态，原文未披露权重下载与完整运行说明
- **附录与补充材料要点**：原文未设独立附录，未披露证明与许可限制，失效案例在正文讨论二分类过拟合与伪标签误差传播

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.10`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.10/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.10.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.10`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AudioSet上59.40%较等权基线44.88%提升14.52个百分点，大异质标签空间下类别条件加权优势明确。

- 核心优势：去L2与去间隔均回落且随机头top-k为5时仅27.35%远低于CALM的78.10%，直接证明成分必要性与结构化选择价值。

- 核心优势：式5至式13给出后验、截断间隔与类内归一化的完整定义，1024头冻结边界与温度网格披露清晰可核对。

- 主要短板：Qwen2-Audio的LA-Spoof上61.10%低于基线72.00%，伪标签变体更跌至22.73%，二分类少样本方差问题未解决。

- 主要短板：同一支持集复用于质心构建与可靠性估计可能引入偏差，温度与稀疏度依赖数据集选择，需正则化与更广验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
