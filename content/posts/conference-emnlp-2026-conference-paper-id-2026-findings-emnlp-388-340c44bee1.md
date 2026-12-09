---
title: "FSA-GRPO: Teaching Auditory LLMs to Use Few-Shot Demonstrations"
date: 2026-12-01
draft: false
description: "针对听觉大语言模型空有上下文示例却不会用的问题，FSA-GRPO 以 2,000 条英语成人语音的示教条件强化学习同时优化转录正确性与示例语义贴近，在儿童语音上实现 53.9% 相对词错率下降并泛化到多语种与翻译，代价是仅单次定点评测且奖励超参需居中谨慎设置。"
tags: ["可验证奖励强化学习", "语音识别", "音频理解", "语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只用英语成人数据教会听觉大模型用好少量示例"
paper_digest_original_title: "FSA-GRPO: Teaching Auditory LLMs to Use Few-Shot Demonstrations"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.388"
paper_digest_workbench_source_sha256: "1228c33518aca0a9479f4e7e69d81fc10386cf9223019064979d66e04db5806e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.388/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.388.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对听觉大语言模型空有上下文示例却不会用的问题，FSA-GRPO 以 2,000 条英语成人语音的示教条件强化学习同时优化转录正确性与示例语义贴近，在儿童语音上实现 53.9% 相对词错率下降并泛化到多语种与翻译，代价是仅单次定点评测且奖励超参需居中谨慎设置。"
paper_digest_reader_sections: [{"heading":"儿童语音与稀缺标注为何让成人模型难以直接套用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只用英语成人数据学会用示例的整体配方","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"转录分数与示例语义贴近如何共同塑造奖励","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"英语训练如何带来跨任务与跨语种的示例增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"目标域数据不可用时直接微调与示教学习谁更有效","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"有限预算下何种训练子集最能教会模型用示例","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"辅助奖励的权重与截断为何需要居中取值","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与复现选型需要注意什么","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Illinois Urbana-Champaign, Urbana, IL, USA"],"name":"Haolong Zheng"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Siyin Wang"},{"affiliations":["University of Illinois Urbana-Champaign, Urbana, IL, USA"],"name":"Xulin Fan"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Zengrui Jin"},{"affiliations":["University of Illinois Urbana-Champaign, Urbana, IL, USA"],"name":"Mark A. Hasegawa-Johnson"}]
paper_digest_abstract_sha256: "9185f61f60481e5efc4063726af058f82846938214dd427fe4b54ead217119e2"
paper_digest_sidecars: {"citation.bib":{"sha256":"b03869f94141e695552a5ec748788a49550afaf5b508d63bb7c4bc397de0c520","url":"/audio-research-portal/client/papers/2026-12-01/conference-340c44bee1350223fa04d80b/citation.bib"},"citation.json":{"sha256":"e219abcf6a5297e1015b9a858b2b0cf94a0014a121ba5793b2f3190e3182b160","url":"/audio-research-portal/client/papers/2026-12-01/conference-340c44bee1350223fa04d80b/citation.json"},"citation.ris":{"sha256":"6be09757a6d64fe5d4bb664357be05bb9f75741b2ee7db8b6e84706736a8d755","url":"/audio-research-portal/client/papers/2026-12-01/conference-340c44bee1350223fa04d80b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9cee528f2a7a5dad824e98e6afbc329ea182710aefdf95a496b90c867010f7cb","url":"/audio-research-portal/client/papers/2026-12-01/conference-340c44bee1350223fa04d80b/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.388"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.388"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.388"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.388/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.388.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ab50e827018b28819e5b29c21fde9f61b365e4de39489f8a8e44954138dee997"
paper_digest_api_reader_plan_sha256: "ce5b9360e2bd5762fd28d62cb8f678169731310aca74e338177b86dc21b9568b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f1dcf21e78d02fcbaaaa40d3c53daa44c8b179f7ace8dacb55f6e5e7009720aa"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5a05bb5b9c4efc0fe7735be452fb8348420797b597d8caeeca0cf054c1b09f15"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1e5f25155b8663ae15c42f486ee7d1dda661224453f6ced81ddc1b11ba8aa86f"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c1ba29a67282dbef6f1210663af230052b207f05b0d9969dd9ccc382a43a90d4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 只用英语成人数据教会听觉大模型用好少量示例

> 英文题目：*FSA-GRPO: Teaching Auditory LLMs to Use Few-Shot Demonstrations*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.388`
> DOI：`10.18653/v1/2026.findings-emnlp.388`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.388/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.388.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Haolong Zheng：University of Illinois Urbana-Champaign, Urbana, IL, USA
- Siyin Wang：Tsinghua University, Beijing, China
- Xulin Fan：University of Illinois Urbana-Champaign, Urbana, IL, USA
- Zengrui Jin：Tsinghua University, Beijing, China
- Mark A. Hasegawa-Johnson：University of Illinois Urbana-Champaign, Urbana, IL, USA

## 📌 核心摘要

**问题与瓶颈：** 任务输入为查询语音加少量已标注域内演示，输出为查询转写或翻译及音频理解答案，低资源儿童语音因声学与语言模式偏离成人而使成人模型直接应用困难。现有听觉大语言模型 (Auditory LLMs) 主要靠大规模高资源数据训练，少样本上下文学习 (In-Context Learning, ICL) 只在推理时更换演示，未在训练中显式学习演示条件格式，直觉上限制了适应上限。若用少样本格式做监督微调，则可能损伤零样本直接推理，或只记住格式结构而未学会用演示指导查询预测。

**核心思路与方法架构：** 与最接近的同数据监督微调基线相比，增量在于保留演示条件提示格式，把训练目标换为组相对策略优化 (Group Relative Policy Optimization, GRPO) 加演示感知辅助奖励，并只更新语言骨干的低秩适配器。对单条查询样本，方法从 Common Voice 训练池用文本嵌入检索 3 个语音文本演示，与查询音频组成提示，模型采样 8 个候选转写，分别计算基于词错率的准确奖励与基于演示标签语义相似的对齐奖励并加权合并，再做组内归一化优势后更新策略。音频编码器保持冻结，语言线性层插入秩 8 的适配器，英语 2k 查询预算训练出的行为可迁移到未见儿童语音、多语言与翻译理解任务。

**关键实验与核心代价：** 在 RSR 儿童语音识别上，论文摘要报告无域内训练条件下相对降低 53.9% 词错率 (WER，越低越好 ↓)，正文儿童语音评测实际用有界词错率，且三样本推理在儿童语音、多语言识别与翻译理解上几乎全面领先同类基线。在 1k 预算数据选择消融中，RSR 三样本有界词错率从基线 27.83 变为 20.56，低于随机子集 22.14 与好上下文好表现子集 23.59。在 OpenASR 多语言子集 mcv_en 三样本有界词错率中，FSA-GRPO 为 5.84，低于原始模型 9.36、MetaSICL 8.13 与同数据直接监督微调 9.45。代价是每提示采样 8 个响应，训练在 NVIDIA A100 40GB GPU 上进行，论文未披露推理时延与吞吐等部署成本，也未做人工主观听测，仅用自动指标评测。

**适用边界与深读导览：** 结论成立前提是固定 3 个检索演示、特定提示与文本规范化评分流程，单检查点结果对小差异不稳健，儿童语音结果不构成临床与教育安置等高风险部署依据。跨模型迁移到 Audio-Flamingo-Next 的增益较小且未做模型专属调参，应视为初步证据。欲深究奖励阈值与权重权衡及数据选择规则，可查阅下方方法概述和架构与实验结果对应小节及原表 1 与图 4。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 儿童语音与稀缺标注为何让成人模型难以直接套用

听觉大语言模型在高资源成人语音上进展迅速，覆盖识别、翻译与音频理解等任务，但性能高度依赖大规模标注。当目标域标注稀缺、采集昂贵或因隐私难以发布时，效果会明显下滑。儿童语音是典型例子，其声学与语言模式与成人差异显著，成人模型直接套用往往失效，而儿童数据又少且难以覆盖全部变异，传统领域自适应难以弥合缺口。

上下文学习为低资源适配提供另一条路径。推理时在提示中放入少量已标注目标域示例，模型无需梯度更新即可参考示例完成查询转录。与直接用少量低资源数据微调相比，这种方式更灵活，可通过更换示例动态适应新领域或新说话人。先前工作已在方言、口音、儿童语音、翻译与分类等场景验证其可行性，但多数只做推理时检索或挑选更有用示例，并未显式优化模型使用示例的能力。

#### 格式训练的两类隐忧

直接把模型在少量示例格式上再训练存在两类风险。第一，模型可能以牺牲直接推理为代价去迎合新格式，导致零样本能力下降。第二，模型可能只学会格式外壳，例如知道提示中会出现示例，却未学会让示例标签真正引导查询预测。已有的元学习式语音上下文学习方法虽在多任务上做示教格式训练，却较少检验是否在增强示例使用的同时保住直接推理，这正是本文要回答的关键矛盾。

#### 从英语数据学通用示例使用

为此，本文提出少量示例感知的分组相对策略优化。其输入是查询音频加上 \(k\) 个已检索的音频与文本示例，输出是查询转录。训练仅用英语 Common Voice 成人数据中的 2,000 条查询构造示教样本，评测则转向未见的儿童语音、多语种识别、语音翻译与音频理解。核心问题可概括为，能否在不遗忘零样本推理的前提下，把使用示例的能力本身优化出来。

训练执行上，模型冻结音频编码器，仅更新语言主干中全部线性层的 LoRA 低秩适配器，默认秩为 8，缩放系数为 32。每条示教提示采样 8 个候选回答，组内按奖励分布计算相对优势，并以冻结基座为参照施加散度约束。最终奖励由两项构成，转录正确性以词错率（WER）衡量，语义贴近项以句向量相似度衡量，仅取与最贴近示例的相似度，并经由组内 25 分位与 50 分位构成的斜坡限幅，既鼓励留意示例，又避免逐字照抄。

数据构造上，开发集充当查询集，训练集充当示例池，每步抽取一条查询并检索 3 个示例，拼接成示教提示后生成查询转录。这种构造使训练时见到的格式与测试时的示教推理一致。评测覆盖儿童语音、有界词错率、多语种识别、语音翻译与音频理解，既检验目标低资源任务，也检验未见任务与未见语言上的通用示例使用能力。

### 只用英语成人数据学会用示例的整体配方

下图概括了从检索构造样本到双重奖励优化的完整回路，阅读时可先把握 3 段走向，即上方如何拼接示例与查询，下方左右两路如何分别计算语义贴近与转录分数，中部如何用强化学习更新语言侧参数。该图对理解后续奖励设计与参数冻结边界至关重要，建议对照图中音频标记、文本标记与输出标记的颜色区分，以及中部奖励公式与下方编码器、天平、核对表图标的对应关系。

[![原论文 Figure 1：Overview of FSA-GRPO. We construct few-shot ASR training instances by pairing a query utterance…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-1.png)

*论文图 1：示教样本拼接与双重奖励回路概览，浅灰为音频标记，深蓝为文本标记（原论文 Figure 1）。*

图中上方用波形与方块展示提示拼接顺序，浅灰方块表示音频标记，深蓝方块表示文本标记，依次为示例一音频加标签、示例二音频加标签，最后是查询音频。中部粉色方块标注 LoRA，双向箭头标注 GRPO，右侧写出奖励求和公式，表明每次采样回复都同时接受两路评分。下方左侧语义编码器把预测与示例标签映射为向量，深蓝与浅灰箭头表示两个示例，粉色箭头表示预测，三者在语义空间比较远近。右侧核对表图标比较预测与参考计算 WER，两路分数分别汇入公式的对应项。

与最近基线相比，改动集中在训练目标而非数据规模。元学习式示教训练用多语音任务的有监督微调学习示教格式，直接 SFT 用同量示教数据做常规似然训练，而本文改用强化学习，直接优化序列级不可微目标。训练只取英语 Common Voice 子集，开发集作查询集，训练集作示例池，每步采样一条查询，按文本嵌入最近邻检索 \(k\) 个示例，\(k\) 在全文固定为 3，组成条件概率对查询转录建模。主实验预算为 2,000 条查询，消融用 1,000 条子集对比规则。原文未披露采样率、帧长、步长与码率等信号规格。

端到端数据流可理解为查询音频与示例音频先经音频编码器转为音频标记，示例文本则为文本标记，3 组示例加查询按顺序拼接后送入语言主干，模型自回归生成查询转录。训练时冻结音频编码器，只更新语言主干所有线性层上的低秩适配器，默认秩为 8，缩放系数为 32。推理分零样本与三样本两档，前者只给查询音频，后者附加 3 个检索示例，解码、检索与示例数在评测中固定。

### 转录分数与示例语义贴近如何共同塑造奖励

主要奖励衡量转录正确性。对采样回复与参考转录先做文本正则化，再算词错率 WER，奖励定义为 \(r_{ASR}\) 等于 1 减 WER 后与 0 取最大值。完全正确得 1 分，随错误增多线性下降，严重幻觉导致 WER 超过 1 时截断为 0。该奖励允许模型在示例有用时利用示例，在示例无用时忽略示例，因而有助于在不强制复制示例的前提下保住直接推理。

辅助奖励鼓励预测与已检索示例保持语义贴近。同一提示的 \(G\) 个采样回复记为预测，\(k\) 个示例标签记为参考，两者用同一句子编码器编码并做二范数归一化，得到单位向量。预测与每个示例计算余弦相似，取最大值记为 \(s_i\)，只看最贴近的那个示例，避免被不相关示例稀释。为防止直接复制，该相似度不直接作奖励，而是经线性斜坡映射到 0 到 1，低于组内下阈值得 0，高于上阈值得满分，中间线性过渡。默认阈值取组内相似度分布的第 25 与第 50 百分位，随任务自适应。

最终奖励为两项加权求和，即 \(R_i\) 等于 \(\lambda\) 乘 \(r_{SA}\) 加 \(r_{ASR}\)，其中 \(\lambda\) 默认取 0.04，控制贴近提示的强度。同一提示的 \(G\) 个回复组成一组，组内对奖励做均值方差归一化得到优势，高于组均值的回复得正优势，低于则得负优势。这种组内比较使模型不是孤立追求绝对高分，而是在同一查询下区分更好利用示例的生成路径，梯度经策略比率裁剪与散度惩罚回传到低秩参数。

优化沿用裁剪式分组目标，每提示采样 \(G\) 等于 8 个回复，采样温度为 1.0，核采样参数为 1.0，不做截断过滤。参考策略为关闭低秩适配的冻结基座模型，不另建独立模型。散度系数为 0.001，裁剪系数为 0.2，学习率为 \(5 \times 10^{-5}\)，优化器为融合版自适应矩估计，动量参数为 0.9 与 0.95，稳定常数为 0.00000001，权重衰减为 0.1，余弦调度无预热。最终选取训练奖励最高的检查点，全部训练在 NVIDIA A100 40 GB 上完成。

### 英语训练如何带来跨任务与跨语种的示例增益

评测围绕低资源泛化展开，主任务为儿童语音 MyST 与 RSR，保持任务为音频理解 MMAU 与 MMAR、多语种 Common Voice 与开放榜单多语种、57 种语言的 FLEURS 以及 CoVoST2 7 个翻译方向。指标方向明确，字母语言用 WER，中文与 FLEURS 用 CER，理解用准确率，翻译用 SacreBLEU 的最高四元精度，儿童语音用有界 WER，将单句编辑数截断在参考长度以抑制严重幻觉。对比基线为原始 Qwen2.5-Omni、元学习式示教训练与同数据直接 SFT，推理分零样本条纹柱与三样本实心柱，公平性前提在图注统一，方差与置信区间原文未报告。

下组柱状图是全文主结果，一览儿童语音、音频理解、多语种平均、按资源等级分组的 FLEURS 以及 7 个翻译方向。阅读时先确认纵轴方向，WER 与 CER 越低越好，准确率与 BLEU 越高越好，再对比同一任务簇内条纹与实心柱的高低，以及粉色方法柱是否在三样本组低于或高于其余三色。

[![原论文 Figure 2：Main results for Qwen2.5-Omni, MetaSICL, direct SFT on the same training data, and FSA-GRPO.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-2.png)

*论文图 2：跨任务主结果柱状图，条纹为零样本，实心为三样本，粉色为本文方法（原论文 Figure 2）。*

像素显示粉色柱在几乎所有三样本组取得最低 WER 或 CER，或最高准确率与 BLEU，例如 MyST 三样本为 11.2，RSR 三样本为 16.3，开放榜单平均与 FLEURS 各资源等级均领先，翻译七方向的三样本 BLEU 也居首。零样本侧粉色柱多数不弱于其余微调基线，表明未形成对示例的过度依赖。唯一例外是日语到英语零样本，基座略优，但原文指出换用 COMET 评分后反转为 78.5 对比 76.6，说明自动词面指标与神经评价存在背离。

总体看，英语训练带来的增益溢出到未见任务与未见语言，支持学会用示例而非记住任务的判断。但所有结论来自单次固定检查点与固定解码、检索、示例设置，未报告多种子均值与标准差，微小差距应谨慎解读。神经代理指标与人工听测的缺失也是代价，本文未含 MOS 或 ABX 听众评价，翻译仅靠 BLEU 与单点 COMET 补充。

### 目标域数据不可用时直接微调与示教学习谁更有效

为检验目标域数据不可用时的实用价值，作者以 RSR 儿童语音为目标域，设 3 类直接微调对照。相关域用 2,000 条 MyST 儿童数据做直接 SFT 与直接 GRPO，非相关域用通用 Common Voice 做 2,000 条与 20,000 条直接 SFT。所有直接基线均在零样本格式下训练，只有本文方法用 2,000 条 Common Voice 在示教格式下训练。推理时分别用 RSR 域内示例、MyST 域外示例与 RSR 随机采样示例，提示长度与示例数保持一致，预先固定同一套示例集合以隔离检索影响。

下组柱状图对比直接微调与示教式强化学习，左侧为 MyST，右侧为 RSR 的零样本、域内三样本、域外三样本与随机三样本。实心柱为 Qwen2.5-Omni，条纹柱为 Audio-Flamingo-Next，灰色为未微调基座，粉色为本文方法。阅读时先看同一分组内粉色是否最低，再看域外与随机组是否仍低于各自零样本，以判断对示例质量的稳健性。

[![原论文 Figure 3：Child ASR: direct fine-tuning versus SICL-style GRPO, bounded WER (lower is better).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-3.png)

*论文图 3：直接微调对比示教学习的儿童语音有界 WER，越低越好，粉色为本文方法（原论文 Figure 3）。*

像素显示直接微调呈现 3 条规律，相关域优于同预算通用域，直接 GRPO 优于直接 SFT，20,000 条通用数据部分弥补域失配。本文方法在 RSR 域内、域外与随机三样本均取得组内最低，例如域内三样本降至 16.3，域外为 25.3，随机为 21.7，均低于自身零样本。它是唯一在 3 种示例条件下从未被示例拉低的模型，其余基线至少在一组失配条件下差于自身零样本。原文据此报告相对基座 53.9% 的 RSR 相对词错率下降，且无需任何域内训练。

把同一配方搬到 Audio-Flamingo-Next 时，条纹粉色柱仍在 MyST 与 RSR 上优于条纹灰色基座，例如 MyST 三样本从 10.3 到 10.0，RSR 域内从 19.3 到 17.4，但幅度明显小于 Qwen。原文明确该超参未针对新主干重调，只作跨模型可迁移的初步证据，而非最优结果，解读时不应夸大为普适最优。

### 有限预算下何种训练子集最能教会模型用示例

分组强化学习每次需采样 8 个回复，训练成本高昂，因此用固定 1,000 条预算找高效子集。作者为每个候选样本计算 2 维诊断，上下文质量以参考转录与示例标签的最大相似度衡量，大于等于 0.6 记为好上下文，否则为差上下文。当前性能以基座三样本预测的原始 WER 衡量，大于等于 0.2 记为差性能，否则为好性能。由此得到好上下文好性能、差上下文差性能、好上下文差性能 3 组加随机基线，同等训练配置下比较，以分离选择规则与规模效应。

下表为 RSR 后续跟踪的固定预算消融，均为有界 WER，数值越低越好。首行为未训练的 Qwen2.5-Omni，其余四行为同等 1,000 条不同选择规则下的结果，可直接对比上下文质量与当前失败是否带来额外增益。

| Training subset (1k) | Bounded WER |
| --- | --- |
| Qwen2.5-Omni | 27.83 |
| + Random | 22.14 |
| + Good ctx, good perf | 23.59 |
| + Bad ctx, bad perf | 21.37 |
| + Good ctx, bad perf | 20.56 |

表中随机选择已从 27.83 降至 22.14，表明有限示教训练本身有效。好上下文好性能为 23.59，反而弱于随机，说明已学会样本信号平坦。两组失败样本均优于随机，其中差上下文差性能为 21.37，好上下文差性能进一步到 20.56，为全表最低。原文据此在主配方中优先好上下文差性能，即示例有用但基座尚未会用的样本。

该结论的前提是检索方式、提示格式与预算固定，阈值 0.6 与 0.2 为本任务经验取值，换语言、换主干或换预算时最优划分可能变化。缺失的消融是未对比不同检索器或不同示例数下选择规则是否稳定，因此只能视为本设置下的效率建议，而非通用数据定律。

### 辅助奖励的权重与截断为何需要居中取值

固定数据选择后，辅助奖励还有权重与截断两个超参。权重控制贴近示例的强度，取 0 对应纯 WER 训练，模型可不理会示例，小非零值起提示作用，过大则诱使复制示例而忽视查询音频。截断区间控制斜坡从 0 到满分的范围，默认取组内相似度的第 25 与第 50 百分位。区间过低则人人满分无区分度，区间过高则极少触发而退化为纯 WER。

下图为 RSR 三样本有界 WER 的双扫曲线，横轴下方为权重，横轴上方为截断区间，纵轴越低越好。粉色为权重扫描，固定截断在中间档，灰蓝为截断扫描，固定权重为 0.04。阅读时先找实心最低点，再看两侧上扬是否对称，以判断是否存在居中最优而非单调越大越好。

[![原论文 Figure 4：Ablation of the two semantic-alignment reward hyperparameters on RSR 3-shot evaluation with…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d6ed68e00e8/figure-4.png)

*论文图 4：权重与截断双扫曲线，纵轴为 RSR 三样本有界 WER，最低点为 16.56（原论文 Figure 4）。*

像素显示两条曲线均呈 U 形，最低点重合于同一运行，即权重为 0.04 且截断为中间档时的 16.56。权重从 0 的 21.58 经 0.01 的 19.78 与 0.02 的 18.52 逐步下降，到 0.08 回升至 17.31。截断偏低档为 18.84，偏高档为 17.50，均差于默认。两端退化机理不同，低区间因奖励饱和无区分，高区间因极少触发而接近纯 WER。

两次扫描坡度平缓，并非刀锋敏感，支持按分布百分位设置而非逐任务穷举。但该最优是在 Qwen、有界预算与 RSR 三样本下得出，未验证跨主干、跨语种或更大预算是否漂移，使用时仍需小范围复核，而不能直接视为全局常数。

### 结论成立的边界与复现选型需要注意什么

首要边界是统计不确定性。多数结果来自单次固定检查点与固定解码、检索、示例设置，未报告多种子均值与标准差。主图中部分语言或方向的差距较小，例如高资源语言的 CER 相差不到 1 个点，此类差异应视为趋势参考，而非确凿优劣。人工听测缺失进一步限制结论，评测依赖 WER、有界 WER、BLEU 与准确率等自动指标，未含 MOS 或 ABX，翻译的 COMET 只补充单格反转。

其次是配置覆盖有限。主实验集中在 Qwen2.5-Omni，另一主干沿用同套超参未重调，增益较小只能作初步迁移证据。示例数固定为 3，检索固定为文本嵌入最近邻，提示格式与上下文长度未系统变化，数据选择阈值与奖励百分位也系有界预算下的经验值。文本正则化虽统一评分，却会掩盖大小写、标点与格式差异，实际应用的体感可能与榜单不完全一致。

#### 评测口径与附录依据

复现与选型需区分三件事。代码、权重与数据是否公开，原文未披露可直接运行的仓库或下载链接，第三方链接只证明提及而非作者已开源。训练数据为已有数据集的英语子集与开发集划分，评测集在附录有完整说明，关键超参与硬件在方法节已列出，具备按文复刻的信息基础，但需自行承担采样成本与检索搭建。附录还含完整多语种与翻译分表，可用于核对资源等级分组与单语细节。

评测口径上，儿童语音以 MyST 自发对话与 RSR 复述句为代表，分别覆盖小学中段与 5 岁至 9 岁儿童，有界词错率将单句编辑数截断至参考长度，避免严重幻觉主导语料得分。多语种覆盖 57 种语言并按资源等级分组，翻译覆盖 7 个方向并以 4 元精度计算得分，音频理解以准确率为准。预测与参考在评分前统一文本正则，附录给出各评测集完整说明与分语言分方向细表。

#### 迁移证据与调参适用范围

迁移与调参依据同样有限。另一主干沿用基于首个模型的奖励权重与截断，未做模型专属重调，增益偏小只能视为初步迁移证据。数据选择比较 1,000 条预算下的随机与好坏上下文组合，奖励消融固定一端扫另一端，最优出现在适中权重与中间百分位，两端分别因饱和或稀疏而退化。这些结论基于有界预算与固定 3 个示例检索，换用示例数、检索方式或提示格式时最优行为可能变化。

工程上，若目标域数据完全不可用或不能用于训练，优先考虑示教式强化学习而非拿非相关域数据做直接微调，尤其当能提供少量高质量域内或域外示例时。若已有足量相关域标注，直接微调仍具竞争力。任何高风险落地，如儿童教育评估或临床相关场景，本文结果均不构成可部署证据，须另做跨人群、跨设备与安全评测，并配套知情同意、数据安全与误差监测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与前瞻延迟，推理成本未以 RTF 或延迟量化
- **训练与评测数据**：训练仅用英语 Common Voice 子集，开发集作查询集，训练集作示例池，主配方 2,000 条查询，消融 1,000 条，检索为 k 为 3 的文本嵌入最近邻，评测含 MyST 与 RSR 儿童语音、MMAU 与 MMAR 理解、多语种与 57 种 FLEURS 及 CoVoST2 七个翻译方向
- **算力与训练耗时**：全部 GRPO 训练在 NVIDIA A100 40 GB 上完成，推理硬件与训练步数耗时原文未披露
- **核心超参数与配置**：LoRA 秩为 8，缩放系数为 32，冻结音频编码器，只更新语言主干线性层，组大小 G 为 8，温度为 1.0，核采样为 1.0，KL 系数为 0.001，裁剪系数为 0.2，学习率为 0.00005，优化器动量为 0.9 与 0.95
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存或参数量，评测分零样本与三样本，解码与检索设置固定
- **开源产物与协议状态**：原文未披露代码、权重或数据是否公开可下载，本次未发现可验证的作者资源链接，不应视为已开源
- **附录与补充材料要点**：附录 C 说明各评测集构成，附录 D 给出多语种与 57 种语言完整分表，附录 A 与 B 给出算法与优化目标，局限节声明单次运行与非高风险部署定位

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.388`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.388/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.388.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.388`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：仅用2k英语成人数据训练后在儿童语音、多语言识别、翻译理解上几乎全面领先同类基线且多语言降幅显著可核对。

- 核心优势：在相同预算下完成数据选择诊断分组与奖励权重及截断双向扫描并保留随机基线与负结果对照。

- 核心优势：给出词错率准确奖励与组自适应百分位限幅语义对齐奖励及截断GRPO目标的完整可核对公式。

- 主要短板：全部主结果来自单次固定检查点与固定解码检索演示设置且未报告多种子均值标准差小差异不稳健。

- 主要短板：摘要以词错率口径报告53.9%相对降低而正文儿童语音评测实际采用有界词错率存在口径不一致。

- 主要短板：跨骨干迁移沿用同一超参未做模型专属调优且极低资源语言绝对误差仍高达74.16仅属初步证据。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
