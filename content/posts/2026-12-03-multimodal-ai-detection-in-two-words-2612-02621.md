---
title: "Multimodal AI Detection In Two Words"
date: 2026-12-03
draft: false
tags: [语音伪造检测, 图像伪造检测, 视频伪造检测与溯源, 参数高效微调, 多模态学习]
categories: [论文速递]
description: "本文只训练冻结多模态大语言模型中 `<REAL>` 与 `<AIGEN>` 两行嵌入，以对数概率差实现四模态统一检测，在分布内可比专用方法、分布外与未见生成器上保持优势并能自我描述，代价是图像联合训练明显下降与强扰动下差距收窄。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02621"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "两个词元统一四模态伪造检测与自我解释"
paper_digest_original_title: "Multimodal AI Detection In Two Words"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02621v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02621v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02621v1.pdf"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"task","id":"task.image-forgery-detection","label":"图像伪造检测"},{"facet":"task","id":"task.video-forgery-detection-attribution","label":"视频伪造检测与溯源"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "参数高效微调"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文只训练冻结多模态大语言模型中 `<REAL>` 与 `<AIGEN>` 两行嵌入，以对数概率差实现四模态统一检测，在分布内可比专用方法、分布外与未见生成器上保持优势并能自我描述，代价是图像联合训练明显下降与强扰动下差距收窄。"
paper_digest_reader_sections: [{"heading":"分散的单模态检测与人工解释为何不可靠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结主干加两个词元构成共享判决表示","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比提示模板与延续词元如何锁定判决依据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"仅更新两行嵌入时的交叉熵与梯度遮蔽边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四模态分布内可比专用基线且分布外保持优势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"子集训练的跨模态迁移与字符扰动下的稳定性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Stanford University"],"name":"Daniel Fein"},{"affiliations":["Stanford University"],"name":"Arpita Singhal"},{"affiliations":["Stanford University"],"name":"Maneesh Agrawala"},{"affiliations":["Stanford University"],"name":"Maty Bohacek"}]
paper_digest_abstract_sha256: "d36ea33834a2142a8ca93bdacd24ed6492e1e7b2cdd0708b347845b72e413ad7"
paper_digest_sidecars: {"citation.bib":{"sha256":"996ab259ba672a4f457bd2b4668b88ba8dcebf873a489ea621cf68bdfcae7c13","url":"/audio-research-portal/client/papers/2026-12-03/2612-02621/citation.bib"},"citation.json":{"sha256":"b800bbd4375e3472c5ab2fc73fdb76d741329507b14f3b7d665e8ddb7942b2d7","url":"/audio-research-portal/client/papers/2026-12-03/2612-02621/citation.json"},"citation.ris":{"sha256":"84c691f460eba8e20f8b07e627bbb442dd16debbd11798c52602b1cb32375361","url":"/audio-research-portal/client/papers/2026-12-03/2612-02621/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"49091f57938aba1fb340255345eb77d510242d4dcb22185e92b0447c6da65ad8","url":"/audio-research-portal/client/papers/2026-12-03/2612-02621/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f3cf47a43124e1c7512bea512e4ceda4024a1330865e90f0d4180f3e3ea18593"
paper_digest_api_reader_plan_sha256: "c228bc2140a0bc318e63898b350365e7fe01aa9e37883f13ed82467cf9a7cfa0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "12433fb295caee04154ba9e664c8b4e6222e24f667834f0c54f168216766ef98"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "b52c76943db0e49d624973cb7c63efdcf7bf01620b46a1534c77c22166f53ca2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "da2f839a51e7deda5dae5e6b4b95be8043d1057d12191b3911f941f679263e0b"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "53f212f65d205947ef643b9d53ab9d4dce9a65435edc5931db7c5243eb33bbad"
paper_digest_api_reader_resource_count: 12
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 两个词元统一四模态伪造检测与自我解释

> 英文题目：*[Multimodal AI Detection In Two Words](https://arxiv.org/abs/2612.02621v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)；[图像伪造检测](/audio-research-portal/papers/?concept=task.image-forgery-detection)；[视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 8.0/10 | 可复现 7.3/10 | 工程/实践 6.1/10
>
> 发表/录用标记：NeurIPS 2026


## 👥 作者与机构

- Daniel Fein：Stanford University
- Arpita Singhal：Stanford University
- Maneesh Agrawala：Stanford University
- Maty Bohacek：Stanford University

## 📌 核心摘要

**问题与瓶颈：** 待判内容覆盖文本、图像、音频与视频四种模态，输入为人类产出或人工智能生成的样本，输出为二分类判定及可验证依据。现有检测器多按模态分割，各自使用独立数据集与管线，音视频方法也仅利用音画同步不一致，无法以同一决策表示跨模态工作。面向自然语言解释的检测器依赖人工标注理由训练，而人类本身已难以可靠区分真实与合成内容，监督信号既不可靠也未必反映检测器实际学到的特征。直接提示前沿多模态大语言模型 (multimodal LLM, MLLM) 的零样本性能又弱于任务专用检测器，因而需要既统一又忠实可解释的低成本方案。

**核心思路与方法架构：** 与微调整个主干或增设模态专用头的最接近基线相比，本文增量是只在冻结 MLLM 词表中新增 `<REAL>` 与 `<AIGEN>` 两个词元，仅更新其两行输入嵌入，约 2d 个参数且不足主干的 0.001%，其余参数与每层辅助嵌入表保持冻结。音频编码器、图像块与视频帧映射到与词嵌入相同的 d 维共享空间后，与提示模板中的词元拼接输入冻结主干。同一输入分别搭配 `<REAL>` 与 `<AIGEN>` 前向两次，在固定延续词元处取对数概率差构成分数，差值大于 0 判为人工智能生成，训练时将两个对数概率视为二类对数几率向量做交叉熵或 APO-up 目标优化。多模态联合训练按轮转累积各模态损失塑造同一决策边界，推理时替换模板与延续词即可换模态，训练好的词元还可经强制起始解码生成全局、按生成器与按样本三类自然语言自述，并用即插评估回填验证忠实度。

**关键实验与核心代价：** 在分布内评测中，GenImage 图像集上 Gemma-4-E4B-AI-Neo 的 AUROC 为 0.93，高于 AIDE 的 0.82 与 UnivFD 的 0.56，DFE-2024 视频集上为 0.83，高于 SBI 的 0.76 与 CDFA 的 0.75，RAID 文本集上 Llama-3.1-8B-AI-Neo 为 0.99，略低于 TMR-Detector 的 1.00，AUDETER 音频集上 Gemma-4-E4B-AI-Neo 为 0.99，略低于 AASIST 与 RawNet2 的 1.00。分布外评测中，Gemma 变体在 CIFAKE 上为 0.63，高于 FakeShield 的 0.61 与 SIDA 的 0.17，在 DeeptraceReward 视频上为 0.88，Llama 变体在 RAID 留一生成器平均为 0.98，高于 DivEye 与 Binoculars 的 0.87，最差情况为 0.94，高于对照的 0.80 与 0.59。即插评估将 `<AIGEN>` 自述回填给未见过该词元的评估器后，Gemini 3.1 Pro 成对准确率从 0.47 变为 0.72，Gemini 3 Flash 从 0.48 变为 0.75，均高于随机水平。主导代价是强扰动与联合训练的回落，JPEG 质量 25 时图像 AUROC 从 0.93 变为 0.73，双线性缩放到 25% 时从 0.93 变为 0.61，Gemma 变体在文本改写攻击下从 0.96 变为 0.86，四模态联合训练时图像从 0.92 变为 0.68，单次训练在 2 张 NVIDIA GH200 上耗时 2 小时至 10 小时。解释忠实度仅用模型评分与即插准确率验证，未提供人工主观评价。

**适用边界与深读导览：** 结论成立依赖主干已支持目标模态且存在合适单词元延续词，跨模态迁移并不保证成立，文本之外的模态互补增益有限，未来生成器与分布偏移仍可能使性能下降。作者明确不建议在无人工监督的高风险场景部署，项目页 <https://neologism-detection.github.io/> 称提供代码、权重与数据，可对照复现检测与自述现象。欲深究对数概率差公式、APO-up 目标与跨模态几何分析，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 代码相关资源：<https://neologism-detection.github.io/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://neologism-detection.github.io/> — 链接可访问（HTTP 200）

- 数据相关资源：<https://neologism-detection.github.io/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/IBM/diveye/tree/main> — 暂时无法访问

- 论文所列链接：<https://github.com/ahans30/Binoculars> — 暂时无法访问

- 论文所列链接：<https://github.com/clovaai/aasist> — 暂时无法访问

- 论文所列链接：<https://github.com/WisconsinAIVision/UniversalFakeDetect> — 暂时无法访问

- 论文所列链接：<https://github.com/shilinyan99/AIDE> — 暂时无法访问

- 论文所列链接：<https://github.com/mapooon/SelfBlendedImages> — 暂时无法访问

- 论文所列链接：<https://huggingface.co/saberzl/SIDA-13B> — 暂时无法访问

- 论文所列链接：<https://huggingface.co/zhipeixu/fakeshield-v1-22b> — 暂时无法访问

- 论文所列链接：<https://huggingface.co/datasets/liamdugan/raid> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 分散的单模态检测与人工解释为何不可靠

#### 输入输出与应用需求

生成式模型已能大规模产出文本、图像、音频与视频，普通人难以可靠分辨真伪，误导传播、身份冒用与学术不端随之增多。记者、教师与法庭需要自动检测提供可核查依据，单一标签往往不够，还需说明判定理由。本文任务可形式化为二分类：输入为某一模态样本 \(x\) ，输出为标签 \(y\) ，其中 0 表示人工创作，1 表示模型生成，检测器需同时给出可检验的自然语言解释。传统视觉解释只能高亮可疑区域，却说不清错在何处，自然语言解释成为方向，但需避免偏离真实依据。

现有检测大多按模态各自发展，图像、视频、音频与文本分别拥有独立数据集与训练流程，代表性方法包括图像领域的 UnivFD 与 AIDE ，音频领域的 AASIST 与 RawNet2 ，视频领域的 SBI 与 CDFA ，文本领域的 DivEye 与 Binoculars 。已有多模态工作几乎只覆盖音画同步，通过声音与面部视频不一致判断伪造，无法处理文本与图像的统一判决，也未提供可迁移到未见模态的共享表示。这种割裂意味着每新增一个模态就要重建数据与模型，无法复用已学线索，维护成本随生成器增多而上升。

#### 已有可解释路线的监督短板

近期工作尝试用多模态大语言模型直接提示判断，但零样本提示效果弱于专用检测器。为获得解释，SIDA 与 FakeShield 等方法在人工标注理由上微调整个模型，解释未必反映检测器真正学到的特征。随着人类辨别能力下降，人工标注本身也变得不可靠。最接近的跨模态编码器仍需为每个模态保留专用输出头，无法实现单一判决表示，也不能在无监督解释下验证因果忠实性。文本水印仅覆盖文本，图像与视频联合方法仅覆盖 2 模态，均未实现 4 模态统一。

因此核心矛盾在于：既要用一套参数极少的统一表示覆盖文本、图像、音频与视频，又要让表示能说出自身依据并接受因果检验，还要在未见模态与未见生成器上保持区分能力。本文提出只训练两个新词元嵌入的方法，试图同时解决模态割裂与监督不可信两个问题。评价需同时考察分布内准确性、分布外迁移与扰动稳定性，任何单一指标都不足以支撑部署结论，后续小节将追踪其完整数据流与评测前提。

### 冻结主干加两个词元构成共享判决表示

#### 两词元增量与共享空间假设

与最近已有方法相比，本文改动极小却关键：保留整个多模态大语言模型主干完全冻结，不新增任何模态专用输出头，只在词表中加入 `<REAL>` 与 `<AIGEN>` 两个新词元，并训练其对应的两行嵌入向量。全部可训练参数约为 \(2d\) ，不足主干的 0.001% ，其中 \(d\) 为输入嵌入维度。各模态编码器已将图像块、音频帧与视频帧映射到与词嵌入相同的 \(d\) 维共享空间，因此同一对向量原则上可用于文本、图像、音频与视频，无需修改方法结构。信号规格方面，音频重采样至 16 kHz 并截断至 25 s ，视频每段均匀采样 8 帧，图像使用 224×224 JPEG 镜像，其余张量形状与帧率细节原文未披露。

为看清训练与推理如何复用同一对向量，下图给出三段式总览，可沿箭头追踪数据走向与参数更新位置。

[![原论文 Figure 1：Method overview. (A) Training.](https://arxiv.org/html/2612.02621v1/img/method-overview-v3.png)](https://arxiv.org/html/2612.02621v1/img/method-overview-v3.png)

*论文图 1：三段式总览：左侧双提示训练仅更新两行嵌入，中间四模态共享推理以对数差判决，右侧自我描述经代入评估验证忠实性（原论文 Figure 1）。*

图中左侧为训练，上下两条虚线框分别送入含 `<AIGEN>` 与 `<REAL>` 的图像提示，中间蓝色块为冻结的主干，下方长条为词典 \(E\) ，其中绿色与红色小块标出两行可训练位置，并注明可训练参数为 \(2d\) 与损失为交叉熵。中间为跨模态推理，4 路虚线输入分别对应文本、图像、音频与视频，汇入同一主干后输出分数 \(s_{m}\) 与大于 0 判为生成的规则，并注明任意具备编码器的模态均可接入。右侧为自我描述与代入评估，上方要求描述 `<AIGEN>` 图像特征，下方将描述代回模板重新评分，灰色箭头表示流程回路。

#### 对数概率差作为判决分数

推理目标是为每个模态 \(m\) 给出连续分数 \(s_{m}\) ，关键符号包括输入 \(x\) 、提示模板 \(Π_{m}\) 、延续词元 \(w_{m}\) 与冻结参数 \(θ\) 下的下一词元分布 \(p_{θ}\) 。同一输入被分别配上 `<AIGEN>` 与 `<REAL>` 送入模型两次，得到延续词元的两个对数概率，其差即为判决依据，标量差大于 0 判为模型生成，等于 0 为不确定边界。该设计保证预测只依赖两行嵌入之差，而不依赖其他可训练头，为跨模态复用奠定基础。

\[s_{m}(\bm{x})\;\coloneqq\;\log p_{\theta}\!\bigl(w_{m}\mid\Pi_{m}(\texttt{`<AIGEN>`},\bm{x})\bigr)\;-\;\log p_{\theta}\!\bigl(w_{m}\mid\Pi_{m}(\texttt{`<REAL>`},\bm{x})\bigr),\]

该差值直觉在于比较同一后续在两种假设下的相对似然，若 `<AIGEN>` 假设下更可能出现模态词，则分数为正，反之为负，绝对值反映确信程度。当差值很大为正时判定为生成内容且确信度高，很大为负时判定为人工内容，接近 0 时两假设几乎无差别，需依赖阈值或人工复核。输出既可直接阈值化得到标签并支持 ROC 分析，也可在训练时作为两类对数几率送入交叉熵，使梯度只推动两行嵌入拉开正确方向的差距，而不触动主干其余参数。

### 对比提示模板与延续词元如何锁定判决依据

#### 双位置与单位置提示模板

提示模板决定词元与输入如何共同进入模型。图像与文本采用双位置形式，词元既出现在输入之前又出现在固定后缀中，音频与视频采用单位置形式，只在后缀中出现一次。具体而言，图像模板将图像占位符夹在前后两个相同词元之间，文本模板将原始字符序列夹在中间，音频模板为音频占位符加后缀，视频模板为多帧占位符加后缀。这种差异源于各模态处理器对占位符数量与位置的约束，原文未披露更深层的维度对齐细节。

计算目标是用固定后缀迫使模型在延续位置输出模态词，关键符号包括占位词元 \(τ\) 、输入 \(x\) 、图像映射 \(image(x)\) 与后缀中的第二个 \(τ\) 。图像与文本模板均可形式化为前后呼应的结构，前置词元提供全局条件，后置词元紧邻待预测位置，模型只需比较两种条件下延续词元的概率。

\[\begin{aligned} \displaystyle\Pi_{\text{image}}(\tau,\bm{x})\; \displaystyle=\;\tau\;\langle\text{image}(\bm{x})\rangle\;\text{``This is a }\tau\text{''}, \\ \displaystyle\Pi_{\text{text}}(\tau,\bm{x})\; \displaystyle=\;\tau\;\bm{x}\;\text{``This is a }\tau\text{''}, \end{aligned}\]

该形式直觉在于前后两次出现放大了词元对下一词分布的影响，后缀固定则排除了其他文字差异，使概率差只反映两行嵌入之别。若延续词元为多词元组合，则需跨位置聚合对数概率，会引入额外超参，因此方法限定为单个词元。当模板与延续词元成对替换时，同一对嵌入可直接支持新模态，推理时只需交换 \(Π_{m}\) 与 \(w_{m}\) ，无需改动主干或新增输出层。

#### 延续词元与初始化选择

延续词元从每模态候选表中选取首个可映射为单个词元编号的条目，图像候选包括 Image 与 photo 等，音频候选包括 Audio 与 recording 等，视频候选包括 video 与 footage 等，文本候选包括 text 与 writing 等。若首候选被切分为多词元，则顺延使用备选，以保证单点概率可比。两行嵌入分别用 photograph 、audio 、writing 与 video 等中性词初始化，视频初始化词与延续词重合在实验中未影响训练，也可用 footage 等非重合词替代。

为防止表示分裂，Gemma 系列新增的每层词元表保持冻结，只更新输入嵌入表中的两行，并对梯度做遮蔽使其他行更新为零。输入嵌入与输出头共享权重时，未遮蔽梯度会污染整个词表，因此遮蔽是冻结边界的关键。推理执行时，音频波形重采样至 16 kHz 并截断，视频均匀取 8 帧送入处理器，文本直接送入，所有模态均走两次前向得到一对对数概率后相减。教学例子：若输入为一段留言，模型分别计算其在 `<AIGEN>` 与 `<REAL>` 条件下落款词的概率，差为正即判为生成。

### 仅更新两行嵌入时的交叉熵与梯度遮蔽边界

#### 两类对数几率与冻结边界

训练数据按模态独立准备，文本用 RAID 的 20,000 个样本，其中 10,000 对人工与生成配对，音频用 2,400 个样本，其中 1,200 对配对，图像用 1,000 张，其中 500 对配对，视频用 1,000 段，其中 500 对配对。所有主干参数保持冻结，梯度被遮蔽为仅更新 \(E_{`<REAL>`}\) 与 \(E_{`<AIGEN>`}\) 两行，Gemma 的每层附加表初始化为词表均值后同样冻结，以避免表示分裂到两处并保持自我描述能力。

计算目标是将两次前向得到的对数概率组成两类对数几率向量，关键符号包括第 \(i\) 个样本 \(x_{i}\) 、标签 \(y_{i}\) 、样本总数 \(N\) 、向量 \(z_{i}\) 与损失 \(L\) 。向量第一维对应 `<REAL>` 条件下的对数概率，第二维对应 `<AIGEN>` 条件下的对数概率，标签 0 指向第一维，标签 1 指向第二维，交叉熵推动正确维度的概率趋向 1 。

\[\begin{aligned} \displaystyle\bm{z}_{i}\; \displaystyle=\;\bigl(\log p_{\theta}(w_{m}\mid\Pi_{m}(\texttt{`<REAL>`},\bm{x}_{i})),\;\log p_{\theta}(w_{m}\mid\Pi_{m}(\texttt{`<AIGEN>`},\bm{x}_{i}))\bigr), \\ \displaystyle\mathcal{L}(\bm{E}_{\texttt{`<REAL>`}},\bm{E}_{\texttt{`<AIGEN>`}})\; \displaystyle=\;-\frac{1}{N}\sum_{i=1}^{N}\log\mathrm{softmax}(\bm{z}_{i})_{y_{i}}. \end{aligned}\]

该损失直觉在于把生成与人工的相对似然转化为分类概率，若正确假设下的延续词更可能出现，则对应维度经归一化后接近 1 ，损失接近 0 。若 2 维相等则概率各为 0.5 ，损失约为 0.69 ，处于完全不确定状态，若错误维度远高于正确维度则损失很大，梯度将强烈拉开两行嵌入的距离。梯度经遮蔽后只流入两行，多模态联合时按轮换顺序累积各模态损失，共同塑造同一决策边界，附录实际采用带参考模型的 APO 目标，系数为 0.1 与 1.0 ，但主文以交叉熵呈现核心思想。

#### 优化配置与联合训练

超参在 RAID 预留的 1,000 个样本上选择，优化器为 AdamW ，批大小为 32 ，20 步预热后余弦衰减至 0.01 倍初始值。Llama 主干学习率为 0.0001 ，Gemma-4-E4B 主干学习率为 0.001 ，单次训练耗时 2 小时至 10 小时，总计约 4 个自然日，硬件为 2 张 GH200 。联合训练时在训练模态集合中轮换取批，将各模态损失累加到同一对嵌入，避免为新模态新增参数。

推理与部署执行路径为离线双前向：同一输入分别配上 `<REAL>` 与 `<AIGEN>` 各做一次前向，取延续词元对数概率相减得到 \(s_{m}\) ，大于 0 判为生成，否则判为人工，连续分数可调阈值绘制 ROC 。方法不涉及自回归采样步数、前瞻窗口或流式缓存，原文未披露延迟、吞吐与显存开销，实时性需在目标硬件上另行实测。

### 四模态分布内可比专用基线且分布外保持优势

#### 分布内与分布外的主结果

评测覆盖文本、图像、音频与视频 4 种模态，指标均为 AUROC ，数值越大表示区分能力越强。文本分布内用 RAID 评估划分的 2,000 个样本，分布外用 Beemo 的 2,000 个样本，音频分布内用 AUDETER 配对的 2,400 个样本中的评估部分，分布外用 In-the-Wild 的 300 个样本，图像分布内用 GenImage 的 100 张评估图，分布外用 CIFAKE 的 100 张图，视频分布内用 DFE-2024 的 100 段评估视频，分布外用 DeeptraceReward 的 100 段视频。各基线均披露训练混合且仅在基准训练划分上训练，主干默认用 Llama-3.1-8B-AI-Neo 做单模态，用 Gemma-4-E4B-AI-Neo 做多模态，评价为全自动分数，无人工听测参与。

| Method | ID AUROC | OOD AUROC |
| --- | --- | --- |
| Text — RAID → Beemo |  |  |
| DivEye | 0.91 | 0.57 |
| Binoculars | 0.85 | 0.84 |
| TMR-Detector | 1.00 | 0.77 |
| Llama-3.1-8B-Classifer | 0.99 | 0.72 |
| Gemma-4-E4B-Classifer | 0.97 | 0.71 |
| Llama-3.1-8B-AI-Neo | 0.99 | 0.79 |
| Gemma-4-E4B-AI-Neo | 0.96 | 0.78 |
| Audio — AUDETER → In-the-Wild |  |  |
| AASIST | 1.00 | 0.79 |
| RawNet2 | 1.00 | 0.77 |
| Gemma-4-E4B-AI-Neo | 0.99 | 0.72 |
| Image — GenImage → CIFAKE |  |  |
| UnivFD | 0.56 | 0.47 |
| AIDE | 0.82 | 0.54 |
| Gemma-4-E4B-AI-Neo | 0.93 | 0.63 |
| Video — DFE-2024 → DeeptraceReward |  |  |
| SBI | 0.76 | 0.58 |
| CDFA | 0.75 | 0.60 |
| Gemma-4-E4B-AI-Neo | 0.83 | 0.88 |

主表显示本方法在分布内文本与音频上与最强专用方法持平，在图像与视频上领先。文本分布内 TMR 达到 1.00 ，本方法 Llama 版本为 0.99 ，音频分布内基线为 1.00 ，本方法为 0.99 ，差距极小。图像分布内本方法为 0.93 ，视频分布内为 0.83 ，均高于同组基线。分布外文本上 Binoculars 为 0.84 ，本方法 Llama 版本为 0.79 ，音频分布外 AASIST 为 0.79 ，本方法为 0.72 ，存在未胜出项。图像与视频分布外本方法分别为 0.63 与 0.88 ，为同组最高。基线跨分布下降明显，DivEye 文本下降较多，AIDE 图像下降较多，而本方法保持相对稳定。原文未报告方差与置信区间，图像与视频评估仅各用 100 个样本，结论外推需谨慎。

#### 未见生成器与可解释大模型的对比

为检验对未见生成器的泛化，协议采用留一生成器：每次留出 11 个生成器中的一个，用人工样本加其余生成器训练，在人工加留出生成器上评估，指标仍为 AUROC 。基线为文本最强的 DivEye 与 Binoculars ，本方法为 Llama 版本，下表列出全部生成器与平均值及最差情况。

| g Held-out generator | p DivEye | Bino | Ll-AI-Neo |
| --- | --- | --- | --- |
| MPT | 0.90 | 0.59 | 0.94 |
| Cohere | 0.80 | 0.93 | 0.96 |
| Mistral | 0.85 | 0.71 | 0.96 |
| Cohere Chat | 0.84 | 0.95 | 0.98 |
| GPT-3 | 0.91 | 0.97 | 0.98 |
| GPT-2 | 0.96 | 0.82 | 0.99 |
| GPT-4 | 0.82 | 0.94 | 1.00 |
| Mistral Chat | 0.88 | 0.93 | 1.00 |
| MPT Chat | 0.87 | 0.77 | 1.00 |
| ChatGPT | 0.89 | 0.97 | 1.00 |
| Llama Chat | 0.87 | 0.97 | 1.00 |
| Mean | 0.87 | 0.87 | 0.98 |
| Worst-case | 0.80 | 0.59 | 0.94 |

本方法平均值为 0.98 ，最差为 0.94 ，两项基线平均值均为 0.87 ，最差分别为 0.80 与 0.59 。逐生成器看，本方法在每个留出项上均高于同行基线，最低项仍接近 0.94 ，而基线在部分生成器上波动较大。该结果表明所学嵌入捕捉了跨生成器族的共性，而非记忆特定措辞。评估仍限于 RAID 覆盖的 11 个生成器，未来新架构的迁移能力未经验证。

可解释大模型基线均用已发布检查点直接在分布外评估，不再适配。SIDA 与 FakeShield 仅支持图像，文本、音频与视频记为不支持，下表同时给出 4 模态均值以反映统一覆盖能力。

| Method | Txt | Aud | Img | Vid | Mean |
| --- | --- | --- | --- | --- | --- |
| SIDA | – | – | 0.17 | – | 0.17 |
| FakeShield | – | – | 0.61 | – | 0.61 |
| Ll-AI-Neo | 0.79 | – | – | – | 0.79 |
| Ge-AI-Neo | 0.78 | 0.72 | 0.63 | 0.88 | 0.75 |

图像分布外本方法为 0.63 ，FakeShield 为 0.61 ，SIDA 为 0.17 ，本方法为同组最高。同一对向量在文本、音频与视频上分别为 0.78 、0.72 与 0.88 ，4 模态均值为 0.75 ，Llama 文本版本为 0.79 。两基线在 3 模态上无可用结果，均值仅反映单模态。本方法训练参数量少数个量级且无需人工理由，仍实现跨模态覆盖。比较受限于基线仅支持图像，直接对比仅限 CIFAKE 一项。

### 子集训练的跨模态迁移与字符扰动下的稳定性

#### 子集训练能否迁移到未见模态

跨模态协议固定主干与训练流程，只改变训练模态集合，覆盖单模态、留一模态与 4 模态联合共 9 种组合，分别在 4 个模态上测 AUROC 。对角线为分布内单模态训练，非对角线为零样本迁移到未见模态，联合行检验共享边界是否均衡。

| Train | Train | Train | Train | Test | Test | Test | Test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Txt | Aud | Img | Vid | Txt | Aud | Img | Vid |
| ✓ |  |  |  | 0.96 | 0.71 | 0.57 | 0.58 |
|  | ✓ |  |  | 0.52 | 0.99 | 0.58 | 0.41 |
|  |  | ✓ |  | 0.61 | 0.77 | 0.92 | 0.46 |
|  |  |  | ✓ | 0.48 | 0.45 | 0.58 | 0.83 |
|  | ✓ | ✓ | ✓ | 0.73 | 0.99 | 0.79 | 0.78 |
| ✓ |  | ✓ | ✓ | 1.00 | 0.48 | 0.81 | 0.80 |
| ✓ | ✓ |  | ✓ | 1.00 | 1.00 | 0.60 | 0.80 |
| ✓ | ✓ | ✓ |  | 0.56 | 0.99 | 0.41 | 0.47 |
| ✓ | ✓ | ✓ | ✓ | 0.99 | 0.99 | 0.68 | 0.80 |

多数非对角线高于 0.50 ，表明单模态训练已能迁移到多个未见模态。留一训练在包含文本时明显改善未见文本，例如音频加图像加视频到文本达 0.73 ，高于任何单模态到文本的迁移。反例同样存在，文本加图像加视频到音频仅为 0.48 ，低于纯文本到音频的 0.71 ，说明增加非文本模态未必帮助音频。4 模态联合在文本、音频与视频上接近单模态训练，仅图像从 0.92 降至 0.68 ，表明图像伪影方向相对正交。附录几何分析也显示独立训练的各模态方向余弦接近随机基线，未收敛到同一方向。

#### 字符与图像扰动下的稳定性

文本扰动在预留 RAID 来源上评估 5 类攻击，包括改写、拼写错误、空白插入、大小写变换与形近字替换，检测词元方法仅在标准随机划分上训练。图像扰动原文另行报告 JPEG 压缩、缩放还原与高斯模糊，总体趋势为强缩放影响最大，轻度压缩与模糊下降较小。

| Method | Clean | Paraphrase | Misspelling | Whitespace | Casing | Homoglyph |
| --- | --- | --- | --- | --- | --- | --- |
| DivEye | 0.91 | 0.83 | 0.89 | 0.79 | 0.82 | 0.93 |
| Binoculars | 0.85 | 0.93 | 0.84 | 0.81 | 0.83 | 0.81 |
| Llama-3.1-8B-AI-Neo | 0.98 | 0.97 | 0.98 | 0.99 | 0.99 | 1.00 |
| Gemma-4-E4B-AI-Neo | 0.96 | 0.86 | 0.96 | 0.99 | 0.96 | 0.99 |

Llama 版本在干净条件下为 0.98 ，5 类攻击下保持在 0.97 至 1.00 ，几乎无波动。Gemma 版本干净为 0.96 ，改写下降至 0.86 ，其余字符级攻击保持在 0.96 以上。两文本基线在各攻击下均低于 Llama 版本，且差距在扰动下保持或扩大。图像侧本方法起点较高，差距仅在最强扰动下收窄。原文未报告方差，文本评估限于 RAID 来源，图像评估样本量较小，极端压缩与模糊下的稳定性仍需更大样本验证。缺失的消融包括延续词元候选顺序与初始化词选择对结果的影响，附录仅报告提示变体稳定，未覆盖这两项。

### 假设边界、复现前提与工程选型建议

#### 假设边界与未验证条件

方法假设主干已具备各模态编码器且共享嵌入空间，延续词元存在且为单个编号，判决边界可用自然语言描述。训练时主干参数保持冻结，仅更新两个新增词元对应的嵌入行，推理时对同一输入分别代入两个词元并比较延续词元的对数概率差，大于零判为机器生成。若未来生成器风格大幅偏移，检测性能可能下降，任何检测器都存在误报与漏报，尤其在分布偏移下更明显，不建议在无人复核的高风险场景直接部署。

误用可能损害可信来源的信任，或放过逃逸检测的伪造。自我描述虽经代入评估验证，但反事实检验在本文设定下难以实现，描述应视为机制线索而非完整因果解释。图像联合训练的下降与音频分布外差距表明共享方向并非万能，多模态联合训练采用轮流累积各模态损失的方式塑造同一决策边界，文本信号对跨模态迁移贡献更大，图像伪影则相对独立。

#### 复现核对与选型建议

复现需区分三件事：代码、权重与数据在项目页当前可用，基线链接为论文提及的第三方实现，本次仅确认作者资源可达，未逐一验证第三方仓库可运行。训练用 2 张 GH200，单次 2 小时至 10 小时，总计约 4 个自然日，优化器、学习率与批大小见规格卡，附录给出全部提示模板与每层表冻结细节。推理为离线双前向，无流式与实时指标，原文未披露延迟与显存，选型时需在目标硬件实测。

工程上，若需以极少参数统一覆盖多模态并附带可检验解释，且能接受离线两遍前向开销，本方法值得优先尝试。若场景要求单遍低延迟流式、强图像压缩与缩放下保持高区分，或需在法庭等高风险场景独立定案，则应配合人工复核与领域再测，并准备针对新生成器的持续更新。文本场景优先选用 Llama 版本以获得更稳的改写鲁棒性，图像场景需注意联合训练可能稀释专用伪影特征，部署前应在目标分布上复测阈值与误报表现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样至 16 kHz 并截断至 25 s ，视频每段均匀采样 8 帧作为图像占位输入，图像使用 224×224 JPEG 镜像，文本为原始字符输入，其余帧长步长与通道维度原文未披露
- **训练与评测数据**：文本用 RAID 的 20,000 个样本含 10,000 对配对并用 2,000 个样本评估，分布外用 Beemo 的 2,000 个样本，音频用 AUDETER 配对与 In-the-Wild 真实语音共 2,400 个样本训练并用 300 个样本评估，图像用 GenImage 的 1,000 张训练并用 100 张评估分布外用 CIFAKE 的 100 张图，视频用 DFE-2024 的 1,000 段训练并用 100 段评估分布外用 DeeptraceReward 的 100 段视频
- **算力与训练耗时**：训练使用 2 张 NVIDIA GH200 GPU ，单次训练耗时 2 小时至 10 小时，全部训练与迁移及扰动实验总计约 4 个自然日
- **核心超参数与配置**：优化器为 AdamW ，批大小为 32 ，20 步预热后余弦衰减至 0.01 倍初始值，Llama 主干学习率为 0.0001 ，Gemma-4-E4B 主干学习率为 0.001 ，附录 APO 系数为 0.1 与 1.0 ，超参在 RAID 预留的 1,000 个样本上选择
- **推理速度与部署开销**：推理为同一输入两次前向分别计算延续词元对数概率后相减，大于 0 判为生成，支持阈值调节与 ROC 分析，原文未披露 RTF 与延迟及显存开销
- **开源产物与协议状态**：代码与权重及数据在项目页 <https://neologism-detection.github.io/> 当前可用，论文提及的第三方基线链接仅证明原文引用，本次未确认其可运行状态
- **附录与补充材料要点**：附录给出学习率与梯度遮蔽及每层表冻结细节，全部提示模板与延续词元候选表，六种提示变体的稳定性和嵌入几何分析，词语级与实例级自我描述例子及失效模式讨论

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02621v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结主干仅训练两行嵌入约2d不足0.001%以对数概率差构成跨模态统一分数无需专用头。

- 核心优势：四模态分布内匹配或超越最强单模态基线且留一生成器平均0.98最差0.94显著领先对照。

- 核心优势：无人工理由监督下自述经480样本评分与即插评估验证从随机附近提升至0.72以上。

- 主要短板：图像视频训练仅1000评测仅100分布外仅50对统计效力有限且未报告置信区间。

- 主要短板：部分跨模态低于随机且四模态联合图像从0.92降至0.68独立嵌入余弦低于随机基线未解释。

- 主要短板：正文多处表格编号与表名错位检测表与泛化表均称Tab.2且Tab.6与Tab.7互相误引。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
