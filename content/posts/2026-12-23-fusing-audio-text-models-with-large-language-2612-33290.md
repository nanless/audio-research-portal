---
title: "Fusing Audio-Text Models with Large Language Models for Multimodal Depression Screening"
date: 2026-12-23
draft: false
tags: [会话抑郁风险筛查, 模型融合, 语音, 大语言模型, 精神健康筛查]
categories: [论文速递]
description: "论文在 425 名留出参与者上表明，融合音频与文本 Mental-Perceiver 和仅读转录的 Qwen 监督微调严重程度分，可把平均精确率从两个分量的 0.57 和 0.63 提到 0.69，但最高 AP 是 0.70 的文本分支融合，且收益受召回要求、并列分数、转介代价和外部验证不足限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33290"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音与文本模型融合用于青少年抑郁筛查的参与者级证据"
paper_digest_original_title: "Fusing Audio-Text Models with Large Language Models for Multimodal Depression Screening"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33290v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33290v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33290v1.pdf"
paper_digest_version_manifest_sha256: "c8e390c6f9789c6f8d09c63bd052147644ec5f6d84da7f754a5ca40f0892b9f8"
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"application","id":"application.mental-health","label":"精神健康筛查"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 5.6
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "论文在 425 名留出参与者上表明，融合音频与文本 Mental-Perceiver 和仅读转录的 Qwen 监督微调严重程度分，可把平均精确率从两个分量的 0.57 和 0.63 提到 0.69，但最高 AP 是 0.70 的文本分支融合，且收益受召回要求、并列分数、转介代价和外部验证不足限制。"
paper_digest_reader_sections: [{"heading":"把 60 秒片段判断提升为参与者级筛查","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从一名参与者的访谈分数到融合输入","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"训练标签、低秩适配与验证集上的阈值冻结","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"测试集 AP 指向融合，但最高 AP 来自文本分支融合","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"配对检验只覆盖指定的多模态融合配置","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"固定召回率下的赢家切换与并列分数平台","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"二值判断与严重程度分的消融：收益可见而统计检验缺位","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论能走多远，以及表达词云不能承担什么","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Guangdong Shuye Intelligent Technology Co., Ltd."],"name":"Yuan Zhou"},{"affiliations":["University of Toronto"],"name":"Changsong Liu"},{"affiliations":["International Department, Affiliated High School of South China Normal University"],"name":"Jinhan Zou"},{"affiliations":["Guangdong Shuye Intelligent Technology Co., Ltd."],"name":"Minggui Huang"},{"affiliations":["Guangdong University of Technology"],"name":"Jinghui Qin"},{"affiliations":["Ningbo Institute of Digital Twin, Eastern Institute of Technology, Ningbo, China"],"name":"Rumin Zhang"}]
paper_digest_abstract_sha256: "1b1f829dcde9d4c7c880bf9492aa56b3419d7fa6212013abd2eec06c2ffb8785"
paper_digest_sidecars: {"citation.bib":{"sha256":"b453d76a1e1d9b272251620aed28591db83ca80324486446b797487a2ca22033","url":"/audio-research-portal/client/papers/2026-12-23/2612-33290/citation.bib"},"citation.json":{"sha256":"6caf7c84b97a1265b39874d9bd46d4a91fd229730c91927fdcfbdae8e9f8f79e","url":"/audio-research-portal/client/papers/2026-12-23/2612-33290/citation.json"},"citation.ris":{"sha256":"a69bb5d1410c3ea95d136d5cbafde86b98bfcd9de9de9bd4deb713d4448cb791","url":"/audio-research-portal/client/papers/2026-12-23/2612-33290/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aeb73dafb5e5c5a97944404caf5fd2a2731cb778097caab583f1b6173045d888","url":"/audio-research-portal/client/papers/2026-12-23/2612-33290/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c061166e534a04ece90f532c9b55d9d8e84b94e96a684cd9505e6062745b486f"
paper_digest_api_reader_plan_sha256: "bdb21e30a6fe2308e2838f7187f3715dc6b316d2177ad794f521c9ccc762d943"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d61cd6badcf7faab5d66b3d75963da097a335e42b6f407984086fa2cbf60c88c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3da283a696b148b63df7cb196aaa606d841a67e57c05f65a4174513596d97189"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a3e8afe5665b81d2c3fe5cc5cfdbbdcbb4da709b4c1cf98021bc8905657ff1b"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6f1e32edf661ac58c59c7f44bf1892e9d63760d25963abfd8ae7561512f15809"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语音与文本模型融合用于青少年抑郁筛查的参与者级证据

> 英文题目：*[Fusing Audio-Text Models with Large Language Models for Multimodal Depression Screening](https://arxiv.org/abs/2612.33290v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical) → [精神健康筛查](/audio-research-portal/papers/?concept=application.mental-health)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.6/10** | 创新 5.8/10 | 技术严谨 6.3/10 | 实验充分 6.0/10 | 清晰度 5.6/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yuan Zhou：Guangdong Shuye Intelligent Technology Co., Ltd.
- Changsong Liu：University of Toronto
- Jinhan Zou：International Department, Affiliated High School of South China Normal University
- Minggui Huang：Guangdong Shuye Intelligent Technology Co., Ltd.
- Jinghui Qin：Guangdong University of Technology
- Rumin Zhang：Ningbo Institute of Digital Twin, Eastern Institute of Technology, Ningbo, China

## 📌 核心摘要

**问题与瓶颈：** 任务是在一次自动口语访谈中，依据语音、自动语音识别（ASR）转录和问答结构，判断参与者是否达到 PHQ-9（患者健康问卷 9 项）总分 ≥ 10 的自报筛查标准，并输出可用于排序与复核的分数。已有 Mental-Perceiver（MP）按 60 秒片段报告结果，而学校筛查面对的是参与者整体，片段平均未必等同于参与者级评价。纯转录大语言模型能处理较完整对话，却听不到原始声音；高召回筛查还必须同时观察精确率与复核负担，不能只看总体准确率。

**核心思路与方法架构：** 论文在同一参与者级口径下复现 MP 的音频、文本、音频+文本三支，将 60 秒重叠窗口的分数先按 3 个独立训练成员平均，再按每名参与者的窗口数平均。Qwen3.6-35B-A3B 只接收访谈问题与 ASR 答案，不接收音频；原文比较固定 40 个示例的 few-shot 基线与采用 LoRA 的监督微调版（SFT），后者输出直接二元判断和估计 PHQ-9 总分的 0–1 `degree` 严重度。`degree` 是严重度估计，不是校准概率或模型置信度；对每一种 MP 配置，论文用 425 名验证参与者在 `[1, s, d, sd]` 上拟合逻辑回归，保存系数和最大化阳性 F1 的阈值，再用于 425 名测试参与者。

**关键实验与核心代价：** 在同一 425 名测试参与者上，MP 文本+音频的 AP 为 .57，Qwen SFT 为 .63，而 MP 文本+音频与 Qwen SFT 的分数融合为 .69；同表 MP 文本+SFT 的 AP 更高，为 .70，因此不能说该多模态融合是全表最高。原文只对 MP 文本+音频+SFT 这一冻结配置报告配对检验：相对 MP 的 AP 增量为 .12（95% CI [.05,.18]），相对 Qwen SFT 为 .06（[.01,.11]），不能外推到其他配对。固定最低召回率下，该融合在 R ≥ .5 时最高观察精确率为 .667，在 R ≥ .9 时为 .347，说明减少漏筛伴随精确率代价；这些曲线来自与主表略不同的存档分数冻结，只作描述性比较。

**适用边界与深读导览：** 结果限于一套中文青少年 MMPsy 抑郁子集、425 名留出参与者及 PHQ-9 ≥ 10 的自报标签，不能表述为临床诊断，也没有外部人群、前瞻性转介或临床结局验证；测试集仅 86 名阳性。Qwen SFT 的 `degree` 只有 13 个不同取值，189 名参与者同为 .15，使阈值跨过该分块时出现召回率跳变与精确率平台。阅读时应重点核对验证集同时承担集成规模选择、融合拟合和阈值选择、附录 C 的 `degree`/二元输入消融是否仅为描述，以及固定召回率曲线与显著性检验所用分数冻结的差异。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 把 60 秒片段判断提升为参与者级筛查

本文面向需要人工复核的筛查阳性青少年，目标停在问卷初筛环节。参与者完成自动口语访谈后填写 9 项患者健康问卷（PHQ-9），原文将 PHQ-9 总分 ≥10 记为筛查阳性；该标签表示问卷达到界值，后续转介、专业评估、诊断和随访仍由人工体系承担。筛查入口若能减少达到界值者的遗漏，及时转介的作用会更直接；总体准确率容易掩盖这类遗漏，因此评价需要关注阳性类识别。

原始 Mental-Perceiver 按 60 秒访谈片段建模，而一名参与者可能对应多个片段。若评估停留在片段级，同一人的更多片段会重复出现并改变样本权重。本文改为每名测试参与者对应一个判断，并把较长访谈的多窗次预测平均，使每名参与者只占一份权重。测试集共有 425 人，其中 86 名达到筛查界值（20.2%）、339 名为筛查阴性（79.8%）；阳性类占比较低，总体准确率或总体错误数容易掩盖漏筛问题，因此还需同时观察阳性类召回与精确率。

另一个关键点是语音与文本各自可见的信息。Mental-Perceiver 的 3 种输入配置分别只读音频、只读转录或二者同用；Qwen 只读取访谈问题与自动识别回答，信息范围限于文本。比较重点在于声学分数与文本分数能否在参与者判断上互补，以及这种互补在不同最低召回要求下如何影响转介数量。单一阈值或单项总体指标容易掩盖不同工作点之间的交换关系，因此需要并列观察。

评价因此同时采用排序指标和阈值指标。平均精确率（AP）关注阳性样本是否排在阴性样本之前，未加权平均召回率（UAR）把阳性、阴性两类召回率等权平均，敏感度对应找到多少筛查阳性者，阳性精确率说明被标记者中有多少达到界值。原文还报告固定最低召回率下的最高观测精确率，用来回答筛查方案更看重阳性检出，还是更看重减少转介；这些指标方向不同，需要各司其职。

### 从一名参与者的访谈分数到融合输入

对每名参与者，访谈音频进入 Mental-Perceiver 的纯音频、纯文本或音频加文本配置。原文把访谈切成 60 秒窗口，相邻窗口重叠 10 秒，训练时每个窗口继承该参与者由 PHQ-9 界值得到的标签。推理时同一参与者先得到各个窗口的正类分数，再跨窗口和独立训练成员平均。原文披露范围限于窗口化与汇总流程；音频采样率、帧长、帧移、声学特征维度、码本和单个窗口内张量形状缺少记录，可追踪的路径为“访谈到窗口再到参与者分数”，逐秒或逐帧张量需另找依据。

令 \(i\) 表示参与者，\(j\) 表示该参与者第 \(j\) 个窗口，\(r\) 表示第 \(r\) 个独立训练的集成成员。\(m_i\) 是窗口数，取正整数；\(p_{ijr}\) 是成员 \(r\) 对窗口 \(j\) 给出的阳性类实数分数，原文将其作为分数使用，校准概率属于另一概念。参与者级分数定义为 \(s_i=\frac{1}{m_i}\sum_{j=1}^{m_i}\frac{1}{k}\sum_{r=1}^{k}p_{ijr}\)，其中原文在验证集选择 \(k=3\)。这个操作先让同一人的每个窗口等权，再让每个集成成员等权，结果 \(s_i\) 是一名为单位的实数，供后续逻辑回归和阈值分类使用；它区别于把两类召回率等权平均的宏平均 UAR。

文本支路把访谈问题与自动识别回答一次性送入 Qwen，输入范围限于文本。Qwen 输出二分类判断和一个严重程度分；严重程度分估计的是 PHQ-9 总分除以 27 后归一化到 \([0,1]\) 的程度，其定位是严重程度估计，阳性概率和置信度属于不同概念。主分析取监督微调 Qwen 的严重程度分 \(d_i\)，与 \(s_i\) 组成特征向量 \(x_i=[1,s_i,d_i,s_id_i]^{\mathsf T}\)，再由逻辑回归输出连续分数 \(\hat p_i=\sigma(\beta^{\mathsf T}x_i)\)。乘积项允许 Qwen 分数与对数几率的关系随声学分数改变；固定阈值后给出二分类，排序与 AP 使用该连续分数。

训练阶段只使用训练划分的标签，推理阶段由训练好的分支处理测试参与者，再汇总其窗口与集成成员分数。固定的 40 个示例作为少样本上下文；外部库动态检索以及测试数据反向进入训练属于另外的流程，原文流程限于训练标签、固定示例和分数级融合。融合发生在 Mental-Perceiver 与 Qwen 各自产生分数之后，属于分数级后期合并；Qwen 的输入范围为转录文本，原始音频留在 Mental-Perceiver 支路。

### 训练标签、低秩适配与验证集上的阈值冻结

MMPsy 抑郁子集共有 4,247 名参与者，原文划分为 3,397 名训练、425 名验证和 425 名测试；训练、验证、测试的每人均只对应一个参与者级结果。阳性标签由 PHQ-9 总分是否达到 ≥10 决定。Qwen 监督微调同时使用由该界值得到的二分类标签，以及把 PHQ-9 总分除以 27 后归一化的严重程度目标。Mental-Perceiver 的具体损失函数、优化器、批大小和训练轮数缺少记录，现有材料可确认的仍是已给出的架构与推理流程。

Qwen3.6-35B-A3B 的监督微调使用低秩适配（LoRA）：适配器覆盖所有线性层，秩为 8，缩放系数为 32，丢弃率为 0；训练 1 轮，学习率 \(10^{-4}\)，最大训练序列长度 1,024 个词元，有效批大小 8，数值精度为 bfloat16。训练后把适配器权重并入基座模型，再以 4 位 AWQ 量化本地部署，解码温度设为 0。基本模型和微调模型在推理时都接收同一组 40 个训练示例以及目标参与者的访谈；原文记录止于这些参数，随机种子、采样策略或其他解码参数尚缺。

提示把访谈问题与自动识别回答放在一起，每个问题的回答最多 300 个字符，每个少样本示例的转录最多 1,500 个字符，目标访谈总计最多 4,000 个字符；40 个示例中 20 个为阳性、20 个为阴性，而说明文字告知阳性先验约为 20.1%，形成“示例类别平衡、先验提示不平衡” 的组合。Qwen 的二分类字段按文字标准直接给出，严重程度字段给出 0 到 1 的估计；二分类判断有其独立文字依据，严重程度分按连续值使用。

模型选择与融合拟合都在 425 人验证集完成：Mental-Perceiver 集成规模选为 3，每个分支单独拟合逻辑回归，并选使阳性类 F1 最大的分类阈值；随后把系数和阈值冻结，再到 425 人测试集评估。原文列出的验证阈值为音频分支融合 0.1830、文本分支融合 0.3845、文本加音频分支融合 0.2261。逻辑回归的正则化与求解器缺少记录，现有材料确认特征与阈值，具体实现细节需另找依据。

### 测试集 AP 指向融合，但最高 AP 来自文本分支融合

先看排序指标。验证集选出的分类阈值用于报告二分类结果，而 AP 直接使用连续分数，覆盖所有阈值形成的排序。在约 5 名测试参与者中有一名筛查阳性的分布下，AP 反映阳性是否排在前面，与漏筛风险关系密切。下面先列原文结果段明确给出的若干系统 AP，建立主对比，再结合阈值指标判断代价；这些数都来自 425 人测试集，阈值与融合系数已在验证集冻结。

| 系统 | 平均精确率 AP |
| --- | --- |
| Mental-Perceiver 纯音频 | 0.34 |
| Mental-Perceiver 纯文本 | 0.56 |
| Mental-Perceiver 文本加音频 | 0.57 |
| Qwen 少样本版本 | 0.59 |
| Qwen 监督微调版本 | 0.63 |
| Mental-Perceiver 文本加音频与 Qwen 监督微调融合 | 0.69 |

这些数显示：Mental-Perceiver 纯文本的排序明显优于纯音频，把文本与音频合并只把其 AP 从 0.56 提到 0.57；Qwen 经监督微调后 AP 从 0.59 提到 0.63。对“文本加音频 Mental-Perceiver 与 Qwen 监督微调” 这一指定融合，AP 从两个分量的 0.57 和 0.63 提到 0.69，差值分别约为 0.12 和 0.06；这组对比仍需与所有系统的最高值区分。

同一测试主表还显示，Mental-Perceiver 文本与 Qwen 监督微调的融合 AP 为 0.70，略高于上述多模态融合的 0.69；最高 AP 属于文本分支融合。文本加音频融合的 UAR 为 0.81、敏感度 0.76、阳性 F1 为 0.65，均高于两个分量；其特异性 0.86 低于 Qwen 监督微调的 0.91，阳性精确率 0.57 也低于 0.65。Qwen 少样本版本的精确率 0.71、特异性 0.95 更高，敏感度只有 0.49，漏掉的阳性者更多。

因此，AP 提升与每个阈值指标同步改善属于两回事：融合把更多候选排到前面，同时可能在特异性或固定阈值下的精确率上付出代价。主表的二分类阈值由验证集 F1 选出并在测试集冻结，AP 与阈值指标对应不同目标；固定召回率的比较需要另看阈值曲线，单一阈值的精确率只能说明该工作点。

### 配对检验只覆盖指定的多模态融合配置

执行顺序上，Mental-Perceiver 先把每段访谈切成 60 秒窗口并保留 10 秒重叠，训练时每个窗口继承参与者标签；评估时先在 3 个独立集成成员上取平均，再对同一参与者的全部分段取平均，得到单一分数 \(s_i\)。Qwen 监督微调只读取访谈问题和自动转写答案，逐参与者输出严重度估计 \(d_i\)，输入范围限于文本。随后在每个 Mental-Perceiver 配置上分别以 425 名验证参与者的 \([1,s_i,d_i,s_i d_i]\) 拟合逻辑回归，选定使验证集阳性类 F1 最大的阈值，再把系数和阈值冻结到 425 名测试参与者上。测试集含 86 名阳性（20.2%）与 339 名阴性（79.8%），精确率对筛查有直接意义。

对“文本加音频 Mental-Perceiver 与 Qwen 监督微调” 这一先前已冻结的比较，原文报告 AP 相对 Mental-Perceiver 的提高为 0.12，95% 置信区间为 0.05 至 0.18，分层自助法 \(p=0.001\)，配对置换检验 \(p=0.0003\)；相对 Qwen 监督微调的提高为 0.06，95% 置信区间为 0.01 至 0.11，自助法 \(p=0.025\)，置换检验 \(p=0.016\)。每项检验用了 10,000 次按参与者配对的迭代，两个区间均位于 0 以上。

分类指标上的差异较有限。相对 Mental-Perceiver，阳性 F1 增加 0.05（\(p=0.011\)），敏感度变化不显著（\(p=0.55\)）；相对 Qwen 监督微调，敏感度增加 0.12（\(p<0.001\)），阳性 F1 变化不显著（\(p=0.82\)）。这些检验支持该指定融合配置相对于相应分量在排序或部分阈值指标上的收益；原文把结论限定在这个配对，其他模型组合的显著性仍待单独检验。原文报告的终点限于问卷筛查标签，人工听测和临床诊断终点属于该研究范围之外。

原文的 AP 按阶梯式增量对精确率加权求和，遇到并列分数时保持在同一阈值，使并列样本作为一个整体进入求和；UAR 是敏感度与特异性这两类召回率的等权平均，对应类别宏平均。参与者内窗口平均和同一阈值下的总体分类处在不同汇总层次，计算需要分别处理。这两类汇总与单阈值分类各有含义，混用会得到相近却来源不同的数字。

固定最低召回下的精确率 \(P_{\ge r}\) 取满足召回率达到 \(r\) 或更高的阈值中观察到的最高精确率；各系统达到的实际召回可以高于该最低要求，所以这些数值来自测试集的回顾性曲线，作为回顾性描述。分类结果与连续分数的用途各有分工：AP 汇总阈值移动过程中精确率随召回增量的变化，适合比较排序；敏感度、特异性、精确率和阳性 F1 依赖一个验证集选定并冻结的阈值。提高最低召回要求会带来更多需后续跟进的转介，精确率说明其中有多少符合问卷筛查标准。

### 固定召回率下的赢家切换与并列分数平台

#### 不同最低召回率对应不同分支

若筛查流程规定最低召回率，评价目标就变为 \(P_{\ge r}\)：在测试集所有达到 \(R\ge r\) 的阈值中取最高观测精确率。原文按存档曲线给出的结果依次为：最低召回率 \(r=0.5\) 时，Mental-Perceiver 文本加 Qwen 监督微调融合为 0.705；\(r=0.6\) 时，Mental-Perceiver 音频加 Qwen 监督微调融合为 0.659；\(r=0.7\) 和 \(0.8\) 时，Mental-Perceiver 文本加音频融合分别为 0.598 和 0.511；\(r=0.9\) 时，Mental-Perceiver 文本融合为 0.354。这里的“最高” 只按表中列出的系统和各列逐项比较。

这张按存档曲线计算的表与主表使用略有差异的分数冻结，原文把它们定位为描述性比较，阈值仍按验证集流程理解。每个系统在给定最低召回率下可能实际达到更高召回率，而且不同系统可以在不同阈值达到标准；不同阈值得到的两个精确率分别对应各自工作点。一个体现排序价值、区别于阈值分类的例子是 Mental-Perceiver 音频加 Qwen 监督微调：它的 UAR 0.78 与阳性 F1 0.64 和 Qwen 监督微调在两小数位相同，但 AP 从 0.63 提到 0.67，且最低召回率 0.8 时精确率从 0.269 提到 0.383。原文对交互项的描述是：低音频分数倾向于压低阳性预测，较高音频分数给 Qwen 严重程度分更大影响；原文把这种关系限定为拟合行为，声学因果机制仍待检验。

#### 并列分数与曲线上的可见平台

Qwen 监督微调的严重程度分只有 13 个不同取值，其中 189 名参与者同为 0.15，包含 23 名阳性者和 166 名阴性者。阈值跨过这一整块时，召回率从 0.686 跳到 0.953，中间缺少可选切点，于是最低召回率 0.7、0.8、0.9 对应的最高观测精确率都为约 0.269。并列分数保持在一起，阈值只能整块移动，曲线由此形成垂直落差；平台来自输出分辨率。

把排序写成分段阈值曲线，可以看到收益出现在哪些召回区间，也能看到并列导致的垂直落差。四个子图都画参与者级精确率–召回率关系；每个子图的阶梯形态对应阈值移动，曲线来自归档预测，与带显著性检验的主表可能存在轻微分数冻结差异，并列分数保持在同一阈值。

![原论文 Figure D1：Figure D1 Participant-Level Precision–Recall Curves](/audio-research-portal/images/papers/2612.33290/figure-1-b052e1fc7940b08c.png)

> **图片来源：** 原论文 PDF 第 22 页（含图 D1）

*论文图 1：Mental-Perceiver、Qwen 及二值与程度分融合的参与者级精确率–召回率曲线（原论文 Figure D1）。*

四组曲线各有用途。(a) 中纯音频的深蓝曲线在许多中等召回区段低于纯文本和文本加音频曲线，三者在接近全召回时都降到约 0.2；这支持文本证据更强，同时音频在某些区段仍有补充作用。(b) 中监督微调曲线在若干中等召回区段高于少样本曲线，随后出现大阶梯，圆点标出观测阈值。(c) 与 (d) 分别把 Qwen 的原生二值判断和严重程度分送入 3 种融合，曲线在低召回端接近 1.0 后阶梯下降并交叉，各分支的优势随召回区段变化。

### 二值判断与严重程度分的消融：收益可见而统计检验缺位

#### 直接二分类与程度分对应不同输出

Qwen 除了严重程度分还会按文字标准直接给出二分类判断；原文说明这个二分类判断由文字标准产生，并把严重程度分作为连续估计。直接二分类的输出单位是 0/1，程度分保留分级信息，两类输出在主分析与消融中分别记录。下表记录基本模型与监督微调模型的直接二分类结果，用来区分原生二值输出和主分析使用的程度分排序，两类输出各有含义，并分别对应不同的下游使用方式。

| Native LLM binary | UAR | Spec. | Sens. | P+ | F1,+ |
| --- | --- | --- | --- | --- | --- |
| Qwen base | .73 | .94 | .52 | .70 | .60 |
| Qwen SFT | .74 | .93 | .56 | .67 | .61 |

直接二分类下，Qwen 少样本版本与监督微调版本的 UAR 分别为 0.73 和 0.74，敏感度为 0.52 和 0.56，阳性精确率为 0.70 和 0.67。监督微调使敏感度和 UAR 略升，同时阳性精确率与特异性略降；这些四舍五入值说明直接判断本身表现有限，主分析的程度分增益需要按另一条输出路径理解。

#### 保留程度分提高三个分支的 AP

融合消融把 Qwen 输入从监督微调程度分替换为原生二分类判断，Mental-Perceiver 分支保持不变，并报告从导出的精确率–召回率曲线读取的 AP 与三个最低召回率精确率。这样可以在同一分支内观察保留分级严重程度对排序的影响，并与某个分类阈值区分。

| MP branch | LLM input | AP | P@.7 | P@.8 | P@.9 |
| --- | --- | --- | --- | --- | --- |
| Audio | degree | .664 | .592 | .383 | .310 |
| Audio | binary | .576 | .560 | .325 | .262 |
| Text | degree | .693 | .554 | .468 | .354 |
| Text | binary | .649 | .553 | .467 | .320 |
| Text+Audio | degree | .684 | .598 | .511 | .347 |
| Text+Audio | binary | .648 | .581 | .511 | .338 |

在三个分支上，输入程度分的 AP 分别为 0.664（音频）、0.693（文本）和 0.684（文本加音频），输入二值判断时降为 0.576、0.649 和 0.648；固定召回率处各格表现有升有降，例如文本加音频在最低召回率 0.8 时两者都为 0.511，说明分级输出的价值主要体现在整体排序与部分工作点。原文只把这些差异称为描述性证据，显著性检验仍待补充。

#### 二值输入的阈值分类仍可计算

二值输入经过逻辑回归后仍会输出连续分数，因此仍可选择验证集阈值并报告 UAR、敏感度、特异性、精确率与 F1。为聚焦阈值指标，下表只列到阳性 F1；AP 已在上一表按二值输入列出，两类摘要分别对应不同输出。

| Hard-binary LR fusion | UAR | Spec. | Sens. | P+ | F1,+ |
| --- | --- | --- | --- | --- | --- |
| Audio + SFT | .74 | .93 | .55 | .67 | .60 |
| Text + SFT | .75 | .89 | .60 | .58 | .59 |
| Text+Audio + SFT | .80 | .85 | .74 | .56 | .64 |

在直接二值输入下，音频、文本、文本加音频三分支的 UAR 分别为 0.74、0.75、0.80，敏感度为 0.55、0.60、0.74，阳性精确率为 0.67、0.58、0.56。相较程度分主表，这三个 UAR 均略低，但该表采用历史分类冻结，具体小数差需要结合不同冻结理解。原文也指出该消融尚缺统计检验，分支优势需按召回约束分别观察。

### 结论能走多远，以及表达词云不能承担什么

#### 主要结论的证据边界

最稳妥的结论是：在 MMPsy 的 425 名留出参与者上，音频–文本 Mental-Perceiver 与 Qwen 监督微调提供了互补的排序信息，特定多模态融合的 AP 高于两个分量；最高 AP 仍由文本分支融合取得，且最优分支随最低召回率变化。结果限定于 PHQ-9 总分界值形成的筛查标签，临床诊断、跨人群效果和前瞻性阈值评估都需要另行验证。

复现与部署还受多项缺口限制：音频采样率、帧长与帧移、特征维度、码本、Mental-Perceiver 的损失与训练优化器、逻辑回归正则化和求解器、GPU、TPU 或 CPU 规模、显存以及实时因子（RTF）均缺少记录。Qwen 只读自动转录，识别错误会进入提示；目标访谈上限为 4,000 个字符，长访谈可能受输入限制影响。现有来源材料对代码、模型权重或数据下载链接缺少可核验绑定；能够描述这套分数级流程，距离可直接运行的软件包仍有材料缺口。

统计上还需保留两点克制：验证集阈值与归档曲线来自略有差异的分数冻结，两组结果需要分别理解，部署时需要统一工作点；Qwen 严重程度分的离散取值又限制了排序分辨率。原文报告的证据限于当前测试集指标；人工听测、外部数据集和校准评估尚缺记录，逻辑回归乘积项的拟合门控需要与声学机制区分。上述边界决定该结果适合作为进一步复核和外部验证的对象，专业人员判断仍处在筛查流程的中心。

#### 词云只描述组内表达关联

最后给出的是探索性词汇图，属于描述性材料。它把筛查阳性组与阴性组的自动识别回答翻译成英文，并按源表达的相对词频–逆文档频率（TF-IDF）重要性调整字号；阅读时需要区分词在两组共同出现的现象与它在两组之间的统计贡献。

![原论文 Figure E1：Figure E1 Frequent Expressions in Interview Transcripts](/audio-research-portal/images/papers/2612.33290/figure-2-85a1aa1424f05c4c.png)

*论文图 2：筛查阳性与筛查阴性两组访谈转录的高频表达词云（英文译词）（原论文 Figure E1）。*

左侧为筛查阳性组，右侧为筛查阴性组；图中学习、朋友、感受等表达在两组都出现，只是相对重要性不同。字号反映源表达的相对 TF-IDF 重要性，与原始词频、单特征效应量或因果因素属于不同层面；某个词在阳性侧更大只能说明这组描述中的相对权重，抑郁病因仍需要独立证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、位深、帧长、帧移、码率、前瞻延迟或 RTF。Mental-Perceiver 将访谈音频切成 60 秒窗口，窗口间重叠 10 秒；训练时每窗继承参与者标签，推理时把一个参与者的各窗分数与 3 个集成成员分数平均成一个实数。
- **训练与评测数据**：MMPsy 抑郁子集共 4,247 名参与者，划分为 3,397 名训练、425 名验证和 425 名测试。测试集有 86 名 PHQ-9 总分 ≥10 的筛查阳性者（20.2%）和 339 名阴性者（79.8%）；阳性标签来自问卷界值，不是临床诊断。
- **算力与训练耗时**：原文未披露 GPU、TPU 或 CPU 的具体型号、数量及训练或推理耗时；只说明 Qwen3.6-35B-A3B 在本地部署，监督微调以 bfloat16 运行，随后采用 4 位 AWQ 量化。没有可据以估算显存或时延的硬件清单。
- **核心超参数与配置**：Qwen 监督微调采用低秩适配（LoRA），覆盖所有线性层，秩 8、缩放系数 32、丢弃率 0；训练 1 轮，学习率 0.0001，最大训练序列长度 1,024 个词元，有效批大小 8。训练后合并适配器，以 4 位 AWQ 量化，解码温度 0。逻辑回归使用偏置、声学分数、Qwen 分数及二者乘积四项，按音频、文本、文本加音频三个分支顺序，验证阈值依次为 0.1830、0.3845、0.2261；正则化与求解器未披露。Mental-Perceiver 集成规模为 3。
- **推理速度与部署开销**：原文未披露推理时延、吞吐、显存占用或 RTF。Qwen 少样本版本与监督微调版本在推理时都接收同样的 40 个带标签示例和目标参与者转录；输入长度上限为每问题回答 300 个字符、每示例 1,500 个字符、目标访谈 4,000 个字符。模型先输出二分类判断和 0 到 1 的严重程度分，再进入分数级融合。
- **开源产物与协议状态**：本轮未发现归属明确且完成可达性核验的作者代码仓库、模型权重下载或演示资源；论文使用既有 Mental-Perceiver 与 MMPsy，并称 Qwen 在本地部署。代码是否公开、权重是否提供、系统能否直接运行是三个不同问题，均不能由所给材料确认。
- **附录与补充材料要点**：附录 A 给出访谈筛查规则、输出字段和输入长度上限；附录 B 给出 LoRA、量化、逻辑回归阈值与评测口径；附录 C 报告直接二分类结果以及用原生二值判断替换严重程度分的融合消融；附录 D 展示参与者级精确率–召回率曲线，并说明 Qwen 监督微调严重程度分仅有 13 个不同取值、189 人并列导致阈值跨越时召回率跳升；附录 E 为两组访谈表达词云。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.33290v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在同一 425 名参与者测试集上，MP 文本+音频+SFT 融合 AP 为.69，并对该固定配对报告相对 MP 文本+音频的 ΔAP=.12 及相对 Qwen SFT 的 ΔAP=.06 与 95% CI；同时同表 MP 文本+SFT 的 AP 为.70，故仅支持该配对而非全表最优。

- 核心优势：将 60 秒重叠窗口先按 k=3 个集成成员平均、再按每名参与者窗口数等权平均，并在验证集冻结逻辑回归阈值，明确以参与者而非片段作为筛查评价单位。

- 核心优势：固定最低召回分析量化 R≥.5 至 R≥.9 时最高观察精确率由.705 降至.354，并显示不同召回要求下领先组合会改变，同时明示存档曲线仅作描述性比较。

- 主要短板：仅使用单一中文青少年 MMPsy 抑郁子集和 425 名测试参与者（86 名阳性），未提供外部中心、不同人群、前瞻性转介或临床结局验证，高召回时精确率仍低。

- 主要短板：425 名验证参与者同时用于选择集成规模、拟合融合和选择阈值，未报告嵌套验证或乐观偏差校正；统计检验仅覆盖一个固定融合配对，其余融合和消融未作显著性检验。

- 主要短板：主表、固定召回曲线与附录 C 采用不同分数冻结或显示精度，附录 C 的 AP 增益汇总与三位小数直接相减存在字面出入，且 Qwen SFT 的 degree 仅 13 个取值导致阈值跨块时召回率跳变。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
