---
title: "Rubric-Guided Fine-tuning of SpeechLLMs for Multi-Aspect, Multi-Rater L2 Reading-Speech Assessment"
date: 2026-11-28
draft: false
description: "针对二语朗读多维度多人评分变异难题，本文以量表指令微调 Qwen2-Audio-7B-Instruct 并比较五种策略，多评分者高斯共形版本在严格匹配下取得最强人类对齐，代价是预测聚集于 6 到 8 分而极端敏感性不足。"
tags: ["LoRA", "不确定性估计与校准", "语音", "发音评估"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "量表引导与不确定性校准的二语朗读多维度评估"
paper_digest_original_title: "Rubric-Guided Fine-tuning of SpeechLLMs for Multi-Aspect, Multi-Rater L2 Reading-Speech Assessment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.805"
paper_digest_workbench_source_sha256: "6676d6f16597496ea3d1edb857fe29f1494bbf654794bd165026e21ba22c50be"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.805/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.805.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "发音评估"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对二语朗读多维度多人评分变异难题，本文以量表指令微调 Qwen2-Audio-7B-Instruct 并比较五种策略，多评分者高斯共形版本在严格匹配下取得最强人类对齐，代价是预测聚集于 6 到 8 分而极端敏感性不足。"
paper_digest_reader_sections: [{"heading":"朗读评估为何难以兼顾准确度流利度韵律与评分者差异","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Qwen2-Audio 微调流水线与五种评分策略总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从五分类到多评分者高斯校准的损失设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"离散分类基线呈现中等判别力与 Good 主导偏好","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"严格精确匹配下多维度回归随复杂度逐步提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"宽松容差与共形区间如何改变得分与覆盖","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"中间分数偏好与未验证泛化边界及复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Centre for Language Studies, Radboud University, The Netherlands"],"name":"Aditya Kamlesh Parikh"},{"affiliations":["Centre for Language Studies, Radboud University, The Netherlands"],"name":"Cristian Tejedor-García"},{"affiliations":["Centre for Language Studies, Radboud University, The Netherlands"],"name":"Catia Cucchiarini"},{"affiliations":["Centre for Language Studies, Radboud University, The Netherlands"],"name":"Helmer Strik"}]
paper_digest_abstract_sha256: "44152a14ade75db5d62661e39f5cc9eb0504432154be0112a72e074352cc6f99"
paper_digest_sidecars: {"citation.bib":{"sha256":"1730446e13cfb2a0b2ca1ba821c113eb9928011209e9a4d3846b2b41e976194b","url":"/audio-research-portal/client/papers/2026-11-28/conference-a6acb42ae92e18f5d5c341b9/citation.bib"},"citation.json":{"sha256":"71c2f6b1e6f2db8bd231b3a568d0f889ec1ae66459ab0dc8cb515144b74231ac","url":"/audio-research-portal/client/papers/2026-11-28/conference-a6acb42ae92e18f5d5c341b9/citation.json"},"citation.ris":{"sha256":"9e9acdcee432711882a30381006fa59d2e73a2f7eaa85dcb970184ad5b0118cc","url":"/audio-research-portal/client/papers/2026-11-28/conference-a6acb42ae92e18f5d5c341b9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"79bd107dc01a82899a5a3b81e02a7fbc1a4fccbc0419a39ac29202addfba23a4","url":"/audio-research-portal/client/papers/2026-11-28/conference-a6acb42ae92e18f5d5c341b9/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.805"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.805"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.805"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.805/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.805.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b9b5e9a2187fc3615ba574ceaa0d649b558aceb5a74d0798f0205c61b0c70099"
paper_digest_api_reader_plan_sha256: "c80856d67f1918bc9579f3aa0b455414de8204cee9f235abdd85be56ef282745"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f2b2092ffefac93b3a9d995dd447151a588fb454877d7eaeceb42b64efc0efa0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "33f6518dd15b545805ab2a395eb2f00ec3fa4d706803389bf6bfc24df36ce189"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "11ce03fd3358f2c839b098c223cf9b9ccd2bec4054c3373b9cf68ca320497917"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f51f568137ed82d7c583e4a8bd26b8a4b921d1789d9162d4a155e937481a59be"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.pronunciation-assessment","label":"发音评估"}]
paper_digest_primary_method: "LoRA"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 量表引导与不确定性校准的二语朗读多维度评估

> 英文题目：*Rubric-Guided Fine-tuning of SpeechLLMs for Multi-Aspect, Multi-Rater L2 Reading-Speech Assessment*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.805`
> DOI：`10.18653/v1/2026.lrec-1.805`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.805/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.805.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Aditya Kamlesh Parikh：Centre for Language Studies, Radboud University, The Netherlands
- Cristian Tejedor-García：Centre for Language Studies, Radboud University, The Netherlands
- Catia Cucchiarini：Centre for Language Studies, Radboud University, The Netherlands
- Helmer Strik：Centre for Language Studies, Radboud University, The Netherlands

## 📌 核心摘要

**问题与瓶颈：** 研究对象是二语朗读语音的自动评分，输入为 16 kHz 单声道朗读录音，输出为准确度、流利度和韵律三方面在 1–10 分量表上的分数。现有指令微调语音大模型在零样本下存在讨好偏向，给分偏高，且多为单分回归或离散分类，无法刻画 5 位评分者之间的自然分歧与预测不确定性。评分者自身在宽容度、集中趋势和随时间漂移上存在差异，儿童与 L2 口音进一步降低一致性，使可靠且可解释的评分难以实现。

**核心思路与方法架构：** 与最接近的单方面均方误差回归相比，本文增量在于多方面共享编码加高斯不确定性建模加多评分者监督加共形校准。以 1 秒 16 kHz 音频为例，16000 个采样点的单声道波形与仅含评分标准描述的文本提示按对话模板交错输入冻结的 Qwen2-Audio-7B-Instruct 模型，文本中不含目标转写文本，迫使模型直接从声音判断。低秩适配仅更新约 1000 万参数，基座权重冻结，秩为 32 ，缩放因子为 32 ，丢弃率为 0.1 ，输出经轻量评分头得到各方面均值与方差，离线训练与推理，不涉及流式约束，直接针对评分分歧与校准不足的根因。

**关键实验与核心代价：** 在 SpeechOcean762 数据集 2500 条测试语音上，严格精确匹配下多评分者高斯加共形校准模型在流利度上 Pearson 相关系数为 0.8521，高于单方面回归的 0.7956，均方根误差从 0.9326 降为 0.7768，二次加权 Kappa 从 0.445 ± 0.081 变为 0.521 ± 0.022。准确度仍最难，上述模型 Pearson 相关系数为 0.7649，均方根误差为 1.0159，弱于流利度和韵律，±1 分宽容或高低区间校准后各项指标大幅走高，但其中部分增益来自评价放宽而非能力跃升。本任务为评分一致性评价，未使用人工主观 MOS，也未报告 UTMOS 等神经代理指标，代价是预测集中在 5–8 分，两端极少预测，对低分与满分段敏感性不足。

**适用边界与深读导览：** 结论仅在普通话为母语的英语朗读、儿童与成人混合、评分偏中高分布、句级三方面成立，未覆盖自发对话、完整度维度与跨母语泛化，部署时低分段可能漏检。深究损失定义与校准区间构造可查阅下方方法概述和架构，跨方法与宽容条件的完整对照可查阅实验结果表格与覆盖度分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 朗读评估为何难以兼顾准确度流利度韵律与评分者差异

第二语言朗读评估需要同时判断 3 个相互牵连的方面。准确度指句子发音正确程度，满分对应无可察觉误读，低分对应不可懂或无声。流利度关注时间平滑与连贯，停顿重复与卡顿都会拉低分数。韵律考察语调节奏与重音的自然表现。三者并非独立，韵律分句可能掩盖或放大词级错误，儿童、二语学习者与遇到生词的成人往往难以同时做到准确连贯自然，早期高质量反馈对教学调整十分关键。

人工评估成本高且一致性有限。不同评分者在宽严与尺度使用上存在差异，趋中、光环、疲劳漂移与锚定都会引入变异，儿童与二语口音及非典型韵律进一步降低一致。已有工作显示，评分者在发音准确度上的一致性往往高于流利度与韵律。下表完整呈现本文人类评分者之间的二次加权 Kappa 均值与标准差，为后续模型对齐设定现实上限。

|  | Accuracy | Fluency | Prosody |
| --- | --- | --- | --- |
| QWK (R–R) | 0.5585 ± 0.0671 | 0.5019 ± 0.1353 | 0.5021 ± 0.1153 |

表中准确度 QWK (R–R) 为 0.5585 ± 0.0671 ，流利度为 0.5019 ± 0.1353 ，韵律为 0.5021 ± 0.1153 ，整体处于中等一致水平。准确度略高于另 2 维，流利度标准差最大而准确度标准差最小，说明时间与韵律判断分歧更大。这一基线意味着模型不可能在严格精确匹配下无限逼近单一真值，允许正负 1 分容差具有现实依据，原文引用托福与 SpeechRater 报告的人际标准差约 0.5–1.0 即指向同一变异范围。

已有技术路线各有具体瓶颈。早期隐马尔可夫与混合高斯及发音优度分数主要评估朗读发音，后续加入时基与音高特征才触及流利与韵律。基于转写的 BERT 类模型缺乏声学感知，难以捕捉节奏停顿。wav2vec 2.0 类预训练声学模型改善了误发音检测。指令微调语音大模型虽能直接由原始语音生成结构化回答，但在零样本下倾向给出宽容高分，单分回归与分类设置亦未建模评分者分歧与预测不确定性。本文研究问题即为语音大模型在多大程度上能逼近人类多维度朗读评分。

### Qwen2-Audio 微调流水线与五种评分策略总览

#### 基座结构与高效微调

基座沿用 Qwen2-Audio-7B-Instruct，属于 7B 参数多模态变换器，在大规模音频文本对上预训练并经指令微调，可处理交错出现的音频与文本指令。原文保留音频编码器与文本解码器结构，新增轻量评分头，将末层变换器隐状态映射为预测输出。分类变体输出五档离散分布，回归变体输出连续分数，前者对应可解释的等级判定，后者保留人评细微差异。

高效微调采用低秩自适应 (LoRA)，作用范围覆盖全部线性层。秩为 32，缩放系数为 32，丢弃率为 0.1，并启用秩稳定策略。约 10,000,000 个可训练参数约占总量 1.2%，原始权重保持冻结，优化集中于低秩更新矩阵。该做法在保留预训练声学语言能力的同时，让主干与新增评分头协同适应朗读评估任务，该配置使可训练量保持在较低水平。

#### 输入组织与量表含义

每条语音重采样至 16 kHz 并转为单声道，搭配仅含详细量表描述的文本指令，不提供目标转写文本，迫使模型直接依据音频判断。输入按对话模板组织为包含音频段的用户消息，声学表示与文本指令交错送入解码器推理，最终隐状态经评分头输出。由于目标同时包含回归与分类，原文不附加生成提示，直接产生标量或类别，避免生成文本带来额外变异。

数据采用公开基准 SpeechOcean762，共 5,000 条英语朗读语音，训练与测试各 2,500 条，朗读者为母语中文的儿童与成人。每条由 5 名专家在句子级独立打分，量表为 1 到 10 分，本研究聚焦准确度流利度韵律 3 维。准确度指整句发音正确性，10 分接近母语清晰度，1 分不可懂或无声。流利度指停顿重复口吃影响下的时间平滑连贯，韵律指语调节奏语速的自然表现力，完整性因定义不清被排除。

#### 5 种策略与训练执行

复杂度逐级递增的 5 种策略分工明确。离散分类将 1 到 10 分按每两分一段划为五档，用交叉熵训练，但同等惩罚所有误判。单量表回归为每维度设独立回归头，用均方误差预测 1 到 10 分连续值，误差随数值偏离增大而加重，保留等级顺序。多量表回归共享编码器并设 3 个并行回归头，一次输出三维向量并取三维均方误差均值，兼顾效率与跨维度共享。

高斯版本让每个回归头同时预测均值与方差，用高斯负对数似然联合建模预测与信心，大误差在高方差下得到缓解，方差随样本难度自适应变化。多评分者高斯共形版本进一步将 5 人评分者间方差纳入损失，反映人际分歧，并在测试集五折上校准 90% 覆盖区间，输出 \(\mu_{i} \pm q \sigma_{i}\) 形式区间。训练基于 Hugging Face Transformers 自定义整理器与训练器，采用 AdamW，学习率为 \(2 \times 10^{-5}\)，权重衰减为 0.01，在单张 NVIDIA A5000 上启用 TF32 训练，评估分严格精确匹配与宽松容差两种条件。

### 从五分类到多评分者高斯校准的损失设计

#### 类别判定与连续评分分工

离散分类把句子评分看作类别判定。每条语音按 1–2 为极差、3–4 为较差、5–6 为中等、7–8 为良好、9–10 为优秀映射为五档，类别数 \(C\) 取五，输出经归一化指数函数得到 5 类概率，用交叉熵惩罚错误。该损失平等对待所有误分类，将极差误为优秀与将良好误为中等视为同等错误，丢失了量表固有的序关系，粒度也受限于档位宽度，但输出类别与量表文字直接对应，可解释性较强。

单量表与多量表回归恢复序关系。单量表回归为准确度、流利度或韵律各设独立回归头，预测 1 到 10 分连续值 \(\hat{y}_{i}\)，金标准为同一维度 5 位评分者均值，均方误差按数值偏差平方惩罚，7.5 分对 8 分的惩罚远小于 5 分对 8 分，避免离散化伪影。多量表回归共享同一编码器并设 3 个并行头，一次输出向量 \([\hat{y}_{acc}, \hat{y}_{flu}, \hat{y}_{pro}]\)，损失为 3 个维度均方误差均值。共享表示使模型同时学习跨维度关联，单次前向即得结构化评估，计算效率高于为每维度单独微调。

#### 高斯方差与多人分歧建模

高斯回归在均值之外学习方差。每个输出头同时预测均值 \(\mu_{i}\) 与方差 \(\sigma^{2}_{i}\)，金标准取 5 位评分者均值 \(\bar{y}_{i}\)，反映人类共识中心。高斯负对数似然在大误差时结合方差调节惩罚，难样本可通过增大 \(\sigma^{2}_{i}\) 表达低信心，简单样本则收紧方差。若方差趋近于零，行为接近均方误差，若方差过大，对数项会施加代价，防止无限制膨胀。输出方差直接驱动下游区间宽度，并参与梯度更新以校准不确定性。

多评分者高斯共形版本显式吸收人际分歧。损失在分子中加入评分者间方差 \(s^{2}_{i}\)，该项为同一条语音 5 位评分围绕均值的离散程度，使模型同时反映预测不确定与观察到的人类变异。微调后在测试集五折上计算归一化残差 \(|y_{i} - \mu_{i}| / \sigma_{i}\)，取对应 90% 覆盖的分位数 \(q\)，区间构造为 \([\mu_{i} - q \sigma_{i}, \mu_{i} + q \sigma_{i}]\)。区间宽度随局部变异自适应，不同于固定正负 1 分容差带，具备经验覆盖保证，可解释落入区间的人数比例。

#### 数据与参数高效微调执行过程

数据采用公开语料 SpeechOcean762，共 5000 条英语朗读语音，训练与测试各 2500 条，朗读者为母语为汉语的儿童与成人，学习英语为第二语言。每条语音由 5 位专家在句子层面对准确度、流利度与韵律按 1 到 10 分打分，完整度因量表定义不清未纳入本研究。评分偏向中高段，易使预测向中间集中。输入语音重采样至 16 kHz 单声道，仅配量表说明文字提示，不给目标文本转写，模型直接从音频评估，提示遵循对话模板组织音频与文字指令。

基座为 7B 参数多模态变换器 Qwen2-Audio-7B-Instruct，由音频编码器与文本解码器组成，末层隐表示接轻量评分头输出分类或连续预测。微调采用低秩适配作用于全部线性层，秩为 32，缩放系数为 32，丢弃率为 0.1，并启用秩稳定变体，可训练参数约 1000 万，约占总量 1.2%，原始权重保持冻结。优化采用 AdamW，学习率为 2 × 10−5，权重衰减为 0.01，采用恒定调度且无预热，单设备批量为 1，单卡 NVIDIA A5000 上开启 TF32 加速，基于 Transformers 库定制数据整理与训练器处理音频文本配对与量表标签。

### 离散分类基线呈现中等判别力与 Good 主导偏好

#### 评测协议与离散基线数值

评测基于公开基准 SpeechOcean762 ，共 5,000 条英语朗读，录制自母语为中文的儿童与成人，训练划分 2,500 条测试划分 2,500 条。每条由 5 位专家按 1 到 10 分量表做句级准确度流利度韵律标注，完整性因量表不清被排除，分数偏中高段易致中间偏好。分类报告加权 F1 (F1-score) 与 MCC (Matthews Correlation Coefficient) ，回归另加 PCC (Pearson Correlation Coefficient) 、RMSE (Root Mean Squared Error) 与 QWK (Quadratic Weighted Kappa) ，连续预测四舍五入至整数后算 F1 与 MCC ，QWK (M–R) 为模型与 5 位评分者分别计算后取均值加减标准差，仅在严格设置下计算。未采用 MOS 类人工听测与 UTMOS 等神经代理指标。

为建立参照，先看离散分类在三维度上的表现。下表完整呈现原文 Table 2 ，行为准确度流利度韵律，列为越高越好的 F1 与 MCC ，数值保留 3 位小数。该基线将 1 到 10 分按每两分一段映射为五档，用交叉熵训练，平等惩罚所有误分类。下文将结合混淆矩阵解释 Good 主导现象，宽松容差与覆盖分析留待后节讨论。

| Rubrics | ↑F1 | ↑MCC |
| --- | --- | --- |
| Accuracy | 0.558 | 0.341 |
| Fluency | 0.642 | 0.452 |
| Prosody | 0.670 | 0.468 |

表中准确度 F1 为 0.558 ，MCC 为 0.341 ，流利度 F1 为 0.642 ，MCC 为 0.452 ，韵律 F1 为 0.670 ，MCC 为 0.468 ，方向均为越高越好。韵律判别力最好，准确度最低，与人类在准确度上一致性更高的现象形成反差，提示模型难点与人类难点并不相同。该基线整体处于中等判别水平，为后续回归捕捉细粒度差异提供参照，回归严格精确匹配的 F1 普遍低于此处离散值，反映粒度放细后精确命中更难。

#### 聚合混淆矩阵的细节

为看清误分结构，先理解矩阵布局。横轴为模型预测从 Very Poor 到 Excellent 五档，纵轴为人类金标准同序五档，每格自上而下显示计数、类内占比与全局占比，右侧颜色条为对数计数从 10 的 0 次方到 10 的 3 次方。前 3 类预测与金标准的对应关系值得逐行核对，极端档的空列与主导列尤其关键。

[![原论文 Figure 1：Aggregated confusion matrix across all rubrics for DiCl.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/4e9f1acd2a36/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/4e9f1acd2a36/figure-1.png)

*论文图 1：离散分类聚合混淆矩阵，行金标准列预测，Good 列主导且误分集中相邻级别（原论文 Figure 1）。*

矩阵显示 Good 列全面主导。Very Poor 列全空无预测，Very Poor 行 20 条全部落入 Good 列，占类内 100.00% 与全局 0.27% 。Poor 行 106 条落 Poor 、115 条落 Fair 、80 条落 Good 、2 条落 Excellent ，Fair 行 122 条落 Poor 、358 条落 Fair 、449 条落 Good 、1 条落 Excellent ，Good 行 72 条落 Poor 、113 条落 Fair 、3,597 条落 Good 、216 条落 Excellent ，Excellent 行 3 条落 Fair 、1,340 条落 Good 、905 条落 Excellent 。误分主要发生在相邻级别，极端敏感性不足与数据偏斜共同导致中间偏好。

### 严格精确匹配下多维度回归随复杂度逐步提升

#### 严格匹配的跨配置趋势

4 种回归配置在严格精确匹配下随复杂度递增总体向好。共享编码器的多量表回归优于每维度独立的单量表回归，显示跨量表表示共享的收益。引入高斯负对数似然后鲁棒性进一步改善，完整多评分者高斯共形版本取得最强人类对齐。下文先以完整大表呈现全部严格与宽松数值，再结合混淆矩阵解释中间聚集，宽松抬升的虚增成分留待消融节剖析。

下表完整呈现原文 Table 3 ，行为 4 种配置各三维度严格行与宽松行，列为越高越好的 F1 、MCC 、PCC 、越低越好的 RMSE 与越高越好的 QWK (M–R) ，QWK 列以均值加减标准差报告且仅对应严格设置。严格行要求精确命中整数分，宽松行允许正负 1 分或高低区间命中。完整大表保留全部基线与实际可运行策略，不做精简裁剪以免极值误判。

| Rubrics | ↑F1 | ↑MCC | ↑PCC | ↓RMSE | ↑QWK (M–R) |
| --- | --- | --- | --- | --- | --- |
| Accuracy | 0.2479 | 0.0843 | 0.7390 | 1.1854 |  |
| ±1 | 0.7966 | 0.7543 | 0.9417 | 0.5456 | 0.432 ± 0.046 |
| SRR.M Fluency | 0.3717 | 0.2416 | 0.7956 | 0.9326 |  |
| ±1 | 0.9137 | 0.9000 | 0.9571 | 0.4218 | 0.445 ± 0.081 |
| Prosody | 0.4073 | 0.2838 | 0.7728 | 0.9163 |  |
| ±1 | 0.9216 | 0.9117 | 0.9558 | 0.4357 | 0.468 ± 0.093 |
| Accuracy | 0.2424 | 0.0710 | 0.6969 | 1.2894 |  |
| ±1 | 0.7561 | 0.6830 | 0.7454 | 0.6221 | 0.497 ± 0.051 |
| MRR.M Fluency | 0.4571 | 0.3161 | 0.7522 | 0.8910 |  |
| ±1 | 0.9378 | 0.9286 | 0.8890 | 0.4462 | 0.501 ± 0.078 |
| Prosody | 0.3435 | 0.1918 | 0.7463 | 1.0342 |  |
| ±1 | 0.8809 | 0.8536 | 0.8457 | 0.4553 | 0.527 ± 0.052 |
| Accuracy | 0.2285 | 0.0705 | 0.7352 | 1.1762 |  |
| ±1 | 0.7785 | 0.7428 | 0.8444 | 0.5402 | 0.464 ± 0.049 |
| MRR.G Fluency | 0.3931 | 0.2657 | 0.8003 | 0.9237 |  |
| ±1 | 0.9179 | 0.9078 | 0.8489 | 0.4308 | 0.463 ± 0.054 |
| Prosody | 0.4095 | 0.2821 | 0.7933 | 0.9082 |  |
| ±1 | 0.9226 | 0.9133 | 0.8526 | 0.4185 | 0.494 ± 0.079 |
| Accuracy | 0.4014 | 0.2654 | 0.7649 | 1.0159 |  |
| High–Low Cal | 0.8707 | 0.8539 | 0.8716 | 0.5467 | 0.505 ± 0.039 |
| MRR.GC Fluency | 0.4589 | 0.3397 | 0.8521 | 0.7768 |  |
| High–Low Cal | 0.9276 | 0.9176 | 0.9164 | 0.4212 | 0.521 ± 0.022 |
| Prosody | 0.4767 | 0.3458 | 0.8361 | 0.7903 |  |
| High–Low Cal | 0.9319 | 0.9222 | 0.9119 | 0.3952 | 0.496 ± 0.085 |

严格行中多评分者高斯共形版本在 F1 、MCC 、PCC 与 RMSE 上均为三维度最好。准确度严格 F1 为 0.4014 ，MCC 为 0.2654 ，PCC 为 0.7649 ，RMSE 为 1.0159 。流利度严格 F1 为 0.4589 ，MCC 为 0.3397 ，PCC 为 0.8521 ，RMSE 为 0.7768 。韵律严格 F1 为 0.4767 ，MCC 为 0.3458 ，PCC 为 0.8361 ，RMSE 为 0.7903 。结论聚合为 PCC 约 0.81 、RMSE 约 0.83 、QWK 约 0.50 ，流利度与韵律优于准确度，与人类准确度一致更高的顺序相反，可能源于量表定义混淆与时序特征更易操作化。

#### 回归混淆矩阵的中间聚集

为验证中间偏好是否贯穿回归，先理解四面板布局。左上为 SRR.M ，右上为 MRR.M ，左下为 MRR.G ，右下为 MRR.GC ，横轴均为模型预测 1 到 10 分，纵轴均为人类金标准 1 到 10 分，每格显示计数、类内占比与全局占比，颜色为对数计数。前三面板红框标出正负 1 分容差带，右下面板红线为共形中位高低区间。

[![原论文 Figure 2：Aggregated confusion matrices across regression methods (SRR.M, MRR.M, MRR.G, MRR.GC).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/4e9f1acd2a36/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/4e9f1acd2a36/figure-2.png)

*论文图 2：四种回归配置聚合混淆矩阵，前三红框为正负 1 分带右下红线为共形中位区间（原论文 Figure 2）。*

四面板均紧密聚集于 5 到 8 分，两端分离不足。低分 1 到 3 分样本稀少且红框空框居多，高分 10 分亦罕见预测。例如 SRR.M 中 9 分行 1,579 条落 8 分，MRR.G 中 9 分行 1,642 条落 8 分，MRR.GC 中 8 分行 2,255 条落 8 分，显示中段强吸引。右下面板红线轮廓随分箱自适应而非固定宽度，反映区间宽度学习局部变异。中间聚集会膨胀全局相关指标并削弱对极端熟练度差异的敏感性，构成后续覆盖分析的前提。

### 宽松容差与共形区间如何改变得分与覆盖

允许正负 1 分后 F1 、MCC 与 PCC 大幅抬升，反映多数偏差落于相邻一分内，符合人际标准差约 0.5–1.0 的现实。但该裕量占 10 分量程 20% ，部分增益来自评价放宽而非能力跃升，共形区间则以自适应宽度实现可比提升并具统计有效性。宽松下并非均为多评分者高斯共形版本最好，准确度宽松 PCC 以 SRR.M 的 0.9417 为最高，流利度宽松 F1 以 MRR.M 的 0.9378 为最高，韵律 QWK (M–R) 以 MRR.M 的 0.527 ± 0.052 为最高，准确度宽松 RMSE 以 MRR.G 的 0.5402 为最低，这些未胜出项说明最优具有指标与维度条件性。

为检验区间是否捕捉人类变异，看共形校准覆盖分析。下表完整呈现原文 Table 4 ，行为至多 N 位评分者落入预测高低区间，N 从 5 到 1 ，列为准确度流利度韵律累积百分比，单调随 N 减小而上升，目标覆盖为 90% 。该表直接反映区间宽度与人际离散的匹配程度，准确度与另 2 维的差异值得对照人类一致性理解。

| ≤N raters | Accuracy (%) | Fluency (%) | Prosody (%) |
| --- | --- | --- | --- |
| 5 | 6.68 | 0.96 | 1.92 |
| 4 | 25.92 | 8.60 | 12.72 |
| 3 | 60.04 | 34.24 | 44.16 |
| 2 | 83.92 | 67.20 | 77.56 |
| 1 | 93.84 | 91.52 | 94.68 |

表中 N 为 5 时准确度为 6.68% ，流利度为 0.96% ，韵律为 1.92% ，N 为 3 时分别为 60.04% 、34.24% 与 44.16% ，N 为 2 时分别为 83.92% 、67.20% 与 77.56% ，N 为 1 时分别为 93.84% 、91.52% 与 94.68% 。准确度在各 N 下覆盖均高于另 2 维，原文解读为人类与模型一致更接近，而流利度与韵律区间更窄且围绕共识更紧，反映评分者行为更一致。结合 QWK (R–R) 中等一致，区间有效反映人际离散，但极端仍保守。

消融归因尚不完整。原文比较了单头与多头、均方误差与高斯、均值监督与多评分者方差加共形的递进，但未单独剥离共享编码器宽度、低秩秩数与共形折数的影响，也未报告除 QWK 标准差外的重复方差与置信区间，听测规模限于 5 位专家而无更大众听。失效集中于低分 1 到 4 分与满分 10 分罕见预测，中间 6 到 8 分聚集使全局指标虚高，泛化至自发语音与其他母语背景尚未验证。

### 中间分数偏好与未验证泛化边界及复现前提

#### 中值聚集与定义差异

人类分数偏向中高段，模型预测聚集于 6 到 8 分，对 1 到 2 分与 10 分极端覆盖不足，全局指标易被中间段抬高，外推至低水平与高水平能力受限。混淆矩阵显示中间分数 5 到 8 分高度集中，极端分数很少被选中，这种偏斜反映训练分布影响，也制约对罕见水平的敏感性。人类自身一致性中等，准确度人际一致性高于流利度与韵律，但模型在流利度与韵律上相对更强，形成反差。

定义与操作化差异可部分解释上述反差。准确度定义相对直接，即整句发音正确性，而流利度与韵律混合多项特征。语速既可归于流利度的时间平滑，也可归于韵律的节奏语速，边界本就模糊。时间特征更易自动计算，音段质量涉及多维度细粒度判断，过往非母语评估亦显示自动系统更擅长时间相关方面而弱于音段质量方面，指令可操作性差异影响三维表现。

#### 容差增益与校准边界

评估条件直接影响数值解读。严格精确匹配要求预测与人均值完全一致，宽松条件允许正负 1 分容差或高低区间覆盖，容差带占 10 分量程 20%，增益部分来自评价放宽，需审慎看待。共形校准在测试集五折上估计各维度分位数，对应 90% 目标覆盖，区间宽度随局部变异自适应变化，给出具有统计含义的置信界，而非固定宽度的容忍带。

数据范围界定结论外延。语料为母语中文的儿童与成人英语朗读，聚焦句子级三维评分，未覆盖自发对话与其他母语背景。人类评分变异约为 0.5 到 1.0 分量级，正负 1 分容差与该变异量级相当。准确度覆盖率更高而流利度与韵律区间更窄，反映前者人机分歧较大需更宽区间，后者评分者行为更一致而校准更紧致。

#### 复现基础与方法取舍

复现基础来自论文披露的语料、基座与训练设置。语料采用公开基准 SpeechOcean762，训练与测试各 2,500 条，句子级三维定义沿用原基准第三页量表。基座为公开可获的 Qwen2-Audio-7B-Instruct，微调采用秩为 32、缩放系数为 32、丢弃率为 0.1 的低秩自适应，优化器为 AdamW，学习率为 \(2 \times 10^{-5}\)，权重衰减为 0.01，在单张 NVIDIA A5000 上训练。论文称代码库将在接受后分享。

工程取舍可按目标权衡。若需可靠可解释评分并给出置信区间，优先多评分者高斯共形版本，其在严格匹配下与人类均值及变异最接近。若需一次输出三维且保持轻量，共享编码器的多量表回归已具跨维度收益。若需严格可比，坚持精确匹配并以模型与每位评分者的二次加权卡帕 (QWK) 均值加标准差对照人类上限。若需容忍正常抖动，优先自适应区间而非固定正负 1 分带，并在目标人群重测极端分数表现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每条朗读重采样至 16 kHz 单声道，仅配量表指令文本而不配目标转写文本，按对话模板组成含音频段的用户消息，帧长与步长编码器输出维度与帧率原文未披露，推理延迟与 RTF 原文未披露
- **训练与评测数据**：论文所用 SpeechOcean762 共 5,000 条英语朗读，录制自母语为中文的儿童与成人，训练划分 2,500 条测试划分 2,500 条，每条由五位专家在 1 到 10 分量表上做句级准确度流利度韵律标注，完整性因量表不清被排除，分数偏中高段
- **算力与训练耗时**：单张 NVIDIA A5000 上训练，启用 TF32 加速 CUDA 计算，使用 Hugging Face Transformers 库自定义数据整理器与训练器，训练步数与耗时原文未披露
- **核心超参数与配置**：基座为 Qwen2-Audio-7B-Instruct 约 7B 参数，LoRA 作用全部线性层秩为 32 缩放为 32 丢弃率为 0.1 并启用秩稳定，约 10,000,000 个可训练参数约占总量 1.2% 原始权重冻结，AdamW 优化器学习率为 2 × 10-5 权重衰减为 0.01 常数调度无预热，单设备批量为 1 梯度累积为 1 ，共形校准目标覆盖为 90% 测试集五折划分
- **推理速度与部署开销**：参数量为 7B 基座加约 10,000,000 个低秩更新，RTF 延迟吞吐显存与采样步数原文未披露，评估采用严格精确匹配与正负 1 分宽松或高低区间两种条件
- **开源产物与协议状态**：论文称接受后分享代码库，微调后权重提供方式与系统可运行状态原文未披露，基座模型 Qwen2-Audio-7B-Instruct 与数据集 SpeechOcean762 链接可达状态本次未确认
- **附录与补充材料要点**：原文未设独立附录，关键细节已在正文披露，许可限制原文未披露，失效案例体现为极端分数 1 到 2 分与 10 分罕见预测与中间 6 到 8 分聚集

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.805`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.805/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.805.pdf)
- DOI：`10.18653/v1/2026.lrec-1.805`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结7B基座仅更新约1000万LoRA参数，给出五种复杂度递增损失与高斯加多评分者方差显式公式。

- 核心优势：在2500条公开测试严格匹配下流利度PCC从0.7956升至0.8521、RMSE从0.9326降至0.7768且附QWK均值方差。

- 核心优势：诚实报告预测集中5–8分、两端极少预测及±1分占量表20%宽度的评价放宽效应。

- 主要短板：覆盖度表标注至多N位单调递增但数值随表中N增大而减小，原文未解释属表文出入。

- 主要短板：预测聚在6–8分对极端水平敏感性低，且结论仅限普通话母语朗读无跨母语泛化验证。

- 主要短板：韵律QWK最高为MRR.M的0.527±0.052而非MRR.GC的0.496±0.085，总体最强表述需限定范围。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
