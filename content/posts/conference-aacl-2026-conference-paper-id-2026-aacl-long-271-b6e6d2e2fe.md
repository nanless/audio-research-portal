---
title: "BrainMoE: A Brain-Inspired Modular Mixture-of-Experts Model for Multimodal Reasoning"
date: 2026-11-28
draft: false
description: "针对稠密共享参数纠缠感知与认知过程的问题，BrainMoE 以六个感觉与认知专家加逐层自适应路由组织推理，在文本与多模态基准上分别提升 1.59 与 2.2 个百分点并在行为基准上更贴近人类，代价是三阶段功能标注成本与全激活时的干扰稀释。"
tags: ["混合专家模型", "多模态学习", "音频推理"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "脑启发六专家与自适应路由如何组织可解释多模态推理"
paper_digest_original_title: "BrainMoE: A Brain-Inspired Modular Mixture-of-Experts Model for Multimodal Reasoning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.271"
paper_digest_workbench_source_sha256: "0ebc78a693a6c8b61d0be1870a24f254d040defd9b8e39e44d3eb731868e0da8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.271/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.271.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对稠密共享参数纠缠感知与认知过程的问题，BrainMoE 以六个感觉与认知专家加逐层自适应路由组织推理，在文本与多模态基准上分别提升 1.59 与 2.2 个百分点并在行为基准上更贴近人类，代价是三阶段功能标注成本与全激活时的干扰稀释。"
paper_digest_reader_sections: [{"heading":"纠缠式共享参数为何难以支撑可靠的多模态推理","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一令牌序列与六专家逐层路由的总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"六个专家的功能分工与自适应阈值路由","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段如何让专家先分化再让路由对齐","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多基准与行为评测显示的收益与未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"移除专家阶段或打乱监督会带来多大变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论边界复现核对与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China","School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China"],"name":"Siyao Song"},{"affiliations":["State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China","School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China"],"name":"Yunhao Zhang"},{"affiliations":["University of Manchester, Manchester, United Kingdom"],"name":"Jingyuan Sun"},{"affiliations":["State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China","School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China"],"name":"Yaping Zhang"},{"affiliations":["State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China","School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China"],"name":"Chengqing Zong"}]
paper_digest_abstract_sha256: "98a22e0c9b7994d1820824703fab5886bd7e6aec04380e803c26e1e2f13c23f8"
paper_digest_sidecars: {"citation.bib":{"sha256":"08bb587f1007b6329d67defdf3f415aa64e2478ab628868d46b578dd366c2088","url":"/audio-research-portal/client/papers/2026-11-28/conference-b6e6d2e2fe4d22920bdd6386/citation.bib"},"citation.json":{"sha256":"732f42bc6b11a3b4351a2915b6bec5297fc709f89354de72196616ac26c3cadf","url":"/audio-research-portal/client/papers/2026-11-28/conference-b6e6d2e2fe4d22920bdd6386/citation.json"},"citation.ris":{"sha256":"9fd4f5478f024c2aec3b5ef37cbccf787fff692b8bf87b799cbcb05b0a6daf67","url":"/audio-research-portal/client/papers/2026-11-28/conference-b6e6d2e2fe4d22920bdd6386/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5eb0262d67b6f37b0df2b2039f1cb71ca7f1dabb1ed3ebcf429e53a871974924","url":"/audio-research-portal/client/papers/2026-11-28/conference-b6e6d2e2fe4d22920bdd6386/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.271"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.271"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.271"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.271/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.271.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a6185a0487dab0163dc8007c9aa5014749d7c127cbc39964b9b7029b1c265bde"
paper_digest_api_reader_plan_sha256: "9e059f311d843bff5ea529e1f5e02b2106b9a8028503f9d876f91d435c6a7818"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3cd667b438bc776d3899db012b9b67dbcd10fdffc8a92de6a9686519e069b328"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2bd5fb2529dec35dbbe12de11ddf5ac97532e5fa7baba3cdf4ffbb68e9c111ec"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ad6fe2b1396f00b4c80790515cac036dbc6a9e560d8fd23c6c15b8bc9e20d21"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d568b20fcea5cb62403aded90fcd52230145f1d14e6775735e7a8f21fad486cd"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 脑启发六专家与自适应路由如何组织可解释多模态推理

> 英文题目：*BrainMoE: A Brain-Inspired Modular Mixture-of-Experts Model for Multimodal Reasoning*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.271`
> DOI：`10.18653/v1/2026.aacl-long.271`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.271/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.271.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.1/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Siyao Song：State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China；School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China
- Yunhao Zhang：State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China；School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China
- Jingyuan Sun：University of Manchester, Manchester, United Kingdom
- Yaping Zhang：State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China；School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China
- Chengqing Zong：State Key Laboratory of Multimodal Artificial Intelligence Systems (MAIS), Institute of Automation, Chinese Academy of Sciences, Beijing, China；School of Artificial Intelligence, University of Chinese Academy of Sciences, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 可靠跨模态推理要求模型具备可解释与可控的计算过程。现有多模态大语言模型 (Multimodal Large Language Model, MLLM) 多采用稠密共享参数的端到端学习，将视觉、听觉、语言与高层认知纠缠在一起，难以定位功能过程。通用混合专家模型 (Mixture-of-Experts, MoE) 虽划分计算，但专家常混合异质功能，可解释性有限。最接近的脑启发基线 MiCRo 仅覆盖文本且采用静态路由，无法建模随任务需求变化的感觉与认知动态协同，也缺乏专门感知模块。

**核心思路与方法架构：** 与 MiCRo 相比，BrainMoE 的实质增量是将专家扩展为 6 个感觉与认知模块并用逐层自适应阈值路由代替固定 top-k，在保留稀疏 MoE 效率的同时实现按需协同。单条样本层面，文本词元经主干嵌入层编码，图像经 CLIP 视觉编码器抽取特征，音频经 BEATs 音频编码器抽取特征，再经各自轻量多层感知机 (Multilayer Perceptron, MLP) 投影到语言隐空间并拼接为统一序列。随后在每层对每个词元计算专家对数几率并结合 16 个词元因果局部窗口统计、全局序列统计与长期专家利用先验，经温度为 1.0 的 Softmax 得到概率，仅激活超过自适应阈值的专家并作 top-1 兜底，各选中专家输出加权聚合后传入下一层，允许低层偏重模态处理而高层转向语义推理。训练分 3 个阶段，先冻结路由用标注硬分配专化专家，再冻结专家训练路由与投影，最后无路由标签地联合微调全参数，全程保留负载均衡与稳态正则。

**关键实验与核心代价：** 在 LLaMA 3.2-1B 主干的文本评测中，BrainMoE_Multimodal w/o sensory experts 在 GSM8K、MMLU、Minerva 和 PIQA 上的平均准确率为 37.49，论文报告相对稠密基线、通用混合块模型和 MiCRo 分别提升 1.52、4.54 和 1.59，其中 MMLU 单项仍以稠密基线的 36.67 居首。在多模态设置下，自适应路由在 LibriSpeech 上词错率 (Word Error Rate, WER ↓) 为 3.04，在 Common Voice 上为 6.19，在 VQAv2 准确率 (↑) 上为 51.39，在 TextVQA 上为 27.48，在 Minerva 上为 7.47，在 GSM8K 上为 37.55，在 MMLU 上为 37.06，在 PIQA 上为 76.02，在 OK-VQA 上为 34.01。论文强调自适应在 BrainMoE 内部固定设置之间仅于 Minerva、VQAv2、TextVQA、LibriSpeech 与 Common Voice 共 5 项居首，固定 2/6 在 GSM8K 的 38.07 与 PIQA 的 77.35 上居首，固定 4/6 在 MMLU 的 37.36 上居首，稠密基线在 OK-VQA 的 37.31 上居首，外部 Qwen3-ASR 在 LibriSpeech 与 Common Voice 上为 2.35 与 3.92，MiMo-ASR 为 5.23 与 7.51，论文仅称保持竞争而未称全面最优。CogBench 3 个种子均值上自适应为 0.653，高于稠密基线的 0.581。主要代价是激活全部 6 个专家会稀释分工，路由熵明显上升而平均准确率回落，Top-1 则因容量不足表现最差，消融显示移除任务相关专家导致最大退化。

**适用边界与深读导览：** 结论成立依赖于所评 9 个文本、视觉问答与语音识别基准及 1B 与 3B 主干范围，未覆盖更广多模态推理与部署场景，6 专家仅为高级功能抽象而非精确脑映射。路由按域与难度分工、单专家消融因果性及 CogBench 人类行为对齐的细节可查阅下方方法概述和架构、实验结果与局限与问题章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纠缠式共享参数为何难以支撑可靠的多模态推理

可靠的跨模态推理要求模型把感知与认知过程分开表达并能追踪每一步计算归属。现有大模型多采用端到端学习下的稠密共享参数，把视觉听觉语言与高层认知纠缠在同一组权重中。混合专家虽然把计算切分为多个模块，但常规门控按任务模态与认知因素混合优化，激活模式难以对应到明确功能，模块定位与路由检查都缺少直接依据。人类皮层则呈现专门化又动态协同的组织，语言多需求社交默认视觉听觉网络各司其职并随需求重组，这为功能归纳偏置提供了参照。

BrainMoE 的输入是文本图像音频 3 路信号，输出是文本答案。文本经词嵌入直接进入隐空间，图像经 CLIP 编码，音频经 BEATs 编码，再经各自轻量 MLP 投影到语言隐维度并拼接为统一令牌序列，序列中保留模态标识。评测覆盖文本推理视觉问答与语音识别共 9 项基准，以准确率与词错误率 (WER) 为指标，另用认知行为基准度量与人类行为的贴近程度。

#### 六专家分工与统一序列

6 个专家分为 4 个认知专家与 2 个感知专家。语言专家对应左侧额颞语言网络，负责句法组合与语义抽象。逻辑专家对应双侧额顶多需求系统，负责执行控制与多步推理。社交专家对应颞顶联合区与内侧前额叶的心理理论网络，负责意图情感与社会线索。世界知识专家对应默认模式网络，负责语义记忆与情景建模。视觉专家对应视觉皮层，负责方向空间频率对比度颜色等感知表征。听觉专家对应赫施尔回及周边早期听觉区，负责时序与结构模式。论文强调该对应为高层功能抽象，而非严格解剖映射。

各专家为独立参数化的全块分支，均从同一预训练主干初始化，包含自注意力前馈归一化与残差计算，而非仅前馈层不同。在每一层，路由器对每个令牌独立选择专家，选中块基于因果可用的上下文表征运算，加权聚合后传入下一层，令牌可在深度上切换专家。低层偏重模态专用处理，高层支撑语义推理，这种逐层重复选择使感觉与认知协同随表征演化而调整。

#### 自适应选择与基线格局

路由依据 3 类信息综合打分。基础门控依当前令牌表征为每个专家打分，上下文门控融合长度为 16 的因果局部窗口统计与全局序列统计，长期利用先验抑制对同一专家的持续过用。激活采用阈值策略而非固定个数，确信度高时阈值升高而精选少数专家，不确定时阈值降低而允许多专家协作，并保留至少激活 1 个的兜底。训练目标在任务损失外加两项弱正则，系数分别为 0.001 与 0.0005，先验修正强度为 0.1，温度为 1.0，既稳定负载又不压制语义选择。

最近的脑启发基线 MiCRo 把变换器切分为 4 个认知模块，文本推理上保持竞争力，但仅支持文本输入且缺少视觉听觉感知模块，并采用静态路由，无法模拟感觉与认知系统随需求变化的动态协同。通用混合块与共享主干等内部基线同样缺少功能分离，前者在文本平均上明显落后，后者虽共享多模态主干却未实现模块级可解释性。

核心矛盾在于容量专用性与灵活性的平衡。固定激活过少会欠用专用容量，固定激活过多会引入跨专家干扰并稀释专用性，而认知任务通常只需紧凑的认知专家组合。BrainMoE 因此提出六专家加逐层自适应路由，期望按令牌与层动态决定激活谁与激活几个，并用路由分布消融与行为相关三重证据检验分工是否因果成立。

### 统一令牌序列与六专家逐层路由的总览

与最近的脑启发文本基线相比，BrainMoE 保留了同一预训练主干的初始化思想，但把专家从 4 个认知模块扩展为 6 个感觉与认知模块，新增视觉专家与听觉专家，并把输入从纯文本扩展到文本图像音频。路由从静态固定选择改为逐层令牌级自适应阈值，允许每一层按任务需求决定激活子集。非文本特征先经 CLIP 或 BEATs 编码，再经独立轻量 MLP 投影到语言隐空间，这是与稠密共享参数的实质差别。

为一次看清完整数据流，请先看总览图左侧 3 路输入如何汇入纵向统一嵌入序列，中部三层动态路由器如何反复在 6 个专家中挑选，右侧脑成像如何标示每个专家的设计动机，最终如何聚合为文本答案。箭头方向表示从感知编码到路由选择再到答案生成的递进，有助于后续对照训练与评测中的路由行为。

[![原论文 Figure 1：Overview of BrainMoE. BrainMoE maps text, image, and audio inputs into a unified token sequence…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-1.png)

*论文图 1：统一嵌入序列逐层动态路由与六专家脑网络对应关系总览（原论文 Figure 1）。*

图中左侧文本图标直接汇入蓝色纵条，图像经粉色 CLIP 条，音频经粉色 BEATs 条，三者汇为统一嵌入序列。中部虚线框内 3 组动态路由器与六色专家块逐层重复，灰底为抽象认知皮层四专家，黄底为感觉皮层两专家，箭头显示逐层传递与右侧专家输出聚合。右侧六幅脑成像分别标注语言网络多需求网络默认模式心智理论视觉皮层与听觉皮层，与语言逻辑社交世界视觉听觉专家一一对应，表明生物类比仅作功能抽象而非精确映射。

原文未披露采样率帧长步长码率通道数与隐维度，每一秒音频对应的令牌数与帧率变化也未给出，因此无法列出精确张量形状。已知的是文本令牌由主干嵌入层编码，视觉与音频令牌由编码器加投影器映射后拼接，序列保留模态标识以支持模态感知路由。全部专家为深度跨层的变换器分支，含自注意力前馈归一化与残差，而非仅前馈层，路由在每层重复执行并允许令牌跨层切换专家。

### 六个专家的功能分工与自适应阈值路由

六专家记为 E 等于 6，分为认知组与感觉组。认知组含语言专家对应左侧外侧裂周语言网络，负责句法组合与语义抽象，逻辑专家对应双侧额顶多需求系统，负责受控多步推理，社交专家对应颞顶联合区与内侧前额的心智理论网络，负责情绪意图与语用线索，世界知识专家对应默认模式网络，负责语义记忆情景提取与情景建模。感觉组含视觉专家对应视觉皮层，提取方向空间频率对比色彩等感知表征，听觉专家对应听横回及早期听觉区，捕捉时域与结构模式。

路由决策综合 3 类信息。第一是基于当前令牌表征的基础打分，经温度 1.0 的归一化得到 6 路概率，既不额外锐化也不平滑。第二是上下文信息，含因果局部窗口统计与全局序列统计，局部窗口取当前及之前 16 个位置的表征做池化，避免看到未来，符合因果下一词预测。第三是长期专家利用先验，以 0.1 的缩放做弱修正，防止同一专家被持续过度使用，但不强制每例均匀。

激活数量不固定为单一 k，而是阈值自适应。当路由器置信度高时阈值较高，仅激活少数高概率专家，实现稀疏选择，当不确定时阈值降低，允许更多专家协同，并以首位回退保证至少激活一个。这种逐层令牌级选择使低层可偏重模态处理，高层偏重语义推理，选中专家的输出经加权聚合后传向下一层。训练目标在任务损失外加两项弱正则，辅助损失系数 0.001 与稳态系数 0.0005，仅起稳定与均衡作用而不主导监督目标。

为贯通理解，考虑一个教学例子而非实测数值。第一步文本问题经嵌入得到文本令牌，配图经 CLIP 得到视觉令牌，伴随片段经 BEATs 得到音频令牌。第二步两类感知令牌各自经 MLP 投影到语言隐维度。第三步 3 路令牌拼接为统一序列并附模态标识。第四步每一层路由器按上述 3 类信息打分并按阈值挑选子集，被选中的完整变换器块在因果上下文上运算后加权聚合。第五步多层重复后生成文本答案。原文未披露各步隐维度与序列长度，故此处只保留流程与汇合关系。

### 三阶段如何让专家先分化再让路由对齐

第一阶段用标签硬指派直接决定每个令牌由哪个专家处理，仅优化专家参数，不使用可学习门控，使同源主干的 6 个分支向不同功能分化。第二阶段冻结专家，训练路由器与多模态投影器学习复现令牌到专家的指派，并用负载均衡与稳态正则稳定分配。第三阶段在下游监督数据上联合微调路由器与专家，不再使用路由标签，但保留自适应激活与路由正则以维持稀疏均衡协同。标签与外部标注器仅在训练时使用，推理时不需要。

训练流程图把三阶段并排展示，请注意每阶段下方输入相同而中间火焰与雪花图标相反，火焰表示可训练，雪花表示冻结，顶部均为下一令牌预测，虚线框标注逐层重复，有助于区分谁在学习谁被固定。右侧图例的六色与专家名称对应，可对照第一阶段分化与第二阶段对齐的差异。

[![原论文 Figure 2：Training pipeline of BrainMoE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-2.png)

*论文图 2：三阶段交替冻结专家与路由器并最终联合微调的训练流程（原论文 Figure 2）。*

图中从左到右为专家模块预训练路由器训练与全模型微调。底部文本图像音频图标经上箭头汇入当前令牌条，经中间学习型路由器分发到 6 个色块专家，再汇聚到下一令牌条。第一阶段六专家均为火焰而路由器为雪花，第二阶段相反，第三阶段两者均为火焰。右侧图例把六色与语言网络逻辑网络心智理论网络默认模式视觉皮层听觉皮层对应，乘 L 标记表示该路由分发在深度上逐层重复。

前两阶段的监督语料含视觉 1,000 个样本与音频 1,000 个样本，视觉覆盖颜色识别物体识别定位计数图像描述与常识推理，音频覆盖描述与事件分类，每样本的短序列由 GPT-5 标注为 6 类之一，视觉编码器令牌标为视觉，音频编码器令牌标为听觉，缺推理链的样本先用 O1 补全，文本部分沿用 MiCRo 的标注语料。第三阶段在 Tulu-3-SFT-Mixture 上微调，超参为梯度累积 8，学习率 2×10−5，预热比例 0.03，最大长度 4,096，数据映射与预过滤并行数均为 8。

### 多基准与行为评测显示的收益与未胜出项

评测分文本与多模态两套以保证与纯文本基线的公平比较。文本推理含 GSM8K MMLU Minerva PIQA，视觉问答含 VQAv2 TextVQA OK-VQA，语音识别含 LibriSpeech 与 Common Voice，前者报准确率越高越好，后者报词错误率越低越好。主干为 LLaMA 3.2-1B，另在附录用 LLaMA 3.2-3B 复核趋势。内部基线含参数匹配的稠密模型通用混合块与共享主干，外部含 OpenFlamingo-3B Qwen3-ASR 1.7B 与 MiMo-ASR。认知行为评测用 CogBench 的 7 个实验 10 项指标，0 表随机行为，1 表人类平均，另报聚合 SBRE，越高越贴近人类。原文未采用人工听测，主观贴近度由行为分数代理。

下表用原文逐字句汇总最强文本与多模态收益及行为对齐增量，保留基线与自适应策略的对应关系，避免把消融表误作主结果。三行分别对应文本平均多模态总体与认知行为聚合，第四行补充距人类参考的距离变化，数字与单位均与原文逐字一致，可据此核对收益前提。

| 评价范围 | 对比对象与策略 | 原文逐字报告的关键数字 |
| --- | --- | --- |
| 文本单任务平均 | 稠密模型 混合块模型 脑启发文本基线 | The best text-only result is achieved by BrainMoE_Multimodal w/o sensory experts, which improves the average score over Dense Model, MoB Model, and MiCRo by 1.52, 4.54, and 1.59 points, respectively. |
| 多模态总体 | 强基线与外部视觉音频语言模型 | Experiments on text, image, and audio reasoning benchmarks demonstrate that BrainMoE outperforms strong baselines by 1.59 and 2.2 points on text-only and multimodal benchmarks, while matching competitive external multimodal models. |
| 认知行为聚合 | 稠密模型与固定路由变体 | Table 11 shows that adaptive BrainMoE achieves the highest mean SBRE among the evaluated variants, with an improvement of 0.072 over Dense (p < 0.001). |
| 距人类参考距离 | 稠密模型 | Its mean absolute distance decreases from 0.735 to 0.593 relative to Dense, a 19.3% reduction. |

精简表显示文本最优来自带多模态训练但评测屏蔽感觉专家的变体，多模态自适应在 Minerva VQAv2 TextVQA LibriSpeech Common Voice 五项上为模型内最强，固定过少欠用容量，固定全开引入干扰。外部语音基线在词错误率上仍更低，共享主干在个别视觉问答上也有竞争力，说明结论限于所列基准与主干规模。

为理解稀疏与专用的平衡，请看平均准确率与归一化路由熵随激活数的变化曲线，注意左轴准确率右轴熵的走向相反，自适应点的位置与背景色带的含义。横轴为激活专家数 1 2 自适应 4 6，纵轴左侧为准确率右侧为熵，虚实线分别表示两条趋势，标注点出容量受限与稀释区间。

[![原论文 Figure 5：Effect of routing sparsity on accuracy and routing entropy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-5.png)

*论文图 5：激活专家数与自适应策略在准确率与路由熵上的权衡曲线（原论文 Figure 5）。*

曲线中蓝色实线为平均准确率，红色虚线为归一化路由熵。激活数为 1 时准确率仅 30.62% 且熵最低，标注为容量受限，激活数为 2 与 4 时分别达 38.31% 与 38.29%，熵处于中等区间，背景为绿色，自适应达 38.71% 最高且熵中等，背景为粉色，激活数为 6 时准确率回落至 36.16% 而熵升至接近上限，标注为专用性稀释，表明适度协作优于两端极端。

### 移除专家阶段或打乱监督会带来多大变化

先看训练阶段消融，全部变体共享结构与固定 Top-2 评测，仅开关第一阶段专家分化与第二阶段路由监督，第三阶段微调始终开启。评价指标为文本视觉平均准确率越高越好与音频平均词错误率越低越好，下表列出 4 种组合的完整结果，可直接比较缺失任一阶段的损失。

| Expert specialization (Stage 1) | Router supervision (Stage 2) | End-to-end SFT (Stage 3) | Avg. Text&Vision Acc. ↑ | Avg. Audio WER ↓ |
| --- | --- | --- | --- | --- |
| No | No | Yes | 22.97 | 11.24 |
| Yes | No | Yes | 31.06 | 7.05 |
| No | Yes | Yes | 28.54 | 9.22 |
| Yes | Yes | Yes | 38.31 | 5.73 |

完整流程在文本视觉平均准确率 38.31 与音频平均词错误率 5.73 上均为展示表内最好，仅第三阶段时分别只有 22.97 与 11.24，任一阶段缺失都会明显回落，说明分化与路由监督互补。再看功能监督的容量计算量受控比较，下表把总参数与激活参数匹配，仅改变路由标签的有无与语义对应。

| Model | Total params. matched | Active params. matched | Routing labels | Avg. Text&Vision Acc. ↑ | Avg. Audio WER ↓ | Routing purity (%) ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Dense |  | — | None | 36.22 | 6.35 | — |
| MoB | Yes | Yes | None | 31.65 | 6.32 | — |
| Unsupervised router | Yes | Yes | None | 35.59 | 7.38 | 18.95 |
| Shuffled labels | Yes | Yes | Shuffled | 36.03 | 7.04 | 27.08 |
| BrainMoE (Top-2) | Yes | Yes | Functional | 38.31 | 5.73 | 59.40 |

功能监督以 38.31 准确率 5.73 词错误率与 59.40 路由纯度居展示表首，无监督路由仅 18.95 纯度，打乱标签仅 27.08 纯度，表明收益来自语义对齐而非参数量。为定位因果贡献，请看逐专家消融热图，注意行列含义与颜色方向及个别正值例外。

[![原论文 Figure 4：Single-expert ablation heatmap.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/c9fcbc3c0906/figure-4.png)

*论文图 4：逐个移除专家后各基准相对变化百分比的热图（原论文 Figure 4）。*

热图行表示移除的专家，列表示九项基准，单元格为相对变化百分比，蓝色为下降，红色为上升，右侧色条从负 60 到正 60。移除逻辑专家使 GSM8K 下降 62.56% 且 Minerva 下降 42.16%，移除世界专家使 PIQA 下降 46.48%，移除视觉专家使 VQAv2 下降 45.29%，移除听觉专家使音频下降 44.68%，均与其功能对应。例外是移除社交专家在多列出现正值，仅在社交评测下降 7.68%，移除视觉听觉对纯文本影响接近于零，可作该文本基准的阴性对照。

### 结论边界复现核对与选型建议

作者明确三点局限。第一，六专家仅为高层功能抽象而非精确脑模型，真实认知涉及更细更重叠更动态的交互过程。第二，实验限于所列文本视觉音频代表性基准，未穷举一切多模态推理形式，结论须理解在评测范围内。第三，可解释性证据基于路由分布单专家消融与行为对齐，未刻画每个专家内部全部机制，不能据此主张神经机制等价。

#### 训练与评测复现

复现核对需区分三件事。代码权重数据与演示均未发现可验证的来源绑定，资源状态为原文未披露，不可视为已公开。训练分 3 个阶段，第一阶段用标签硬指派决定每个令牌由哪个专家处理，仅优化专家参数而不学门控。第二阶段冻结专家，训练路由器与多模态投影以复现标签指派。第三阶段在 Tulu-3-SFT-Mixture 上联合微调路由器与专家，不再使用路由标签。

标注覆盖视觉 1,000 条与音频 1,000 条，视觉含 Visual Genome MS-COCO Flickr30k VCR，音频含 MACS Clotho WavCaps FSD50k，文本沿用 MiCRo 已发布语料，缺推理链先用 O1 补全，再由 GPT-5 按标签集给出令牌级指派，视觉令牌标为视觉，音频令牌标为听觉。超参与附录 B 的路由与微调配置一致，微调学习率为 2×10−5，预热比例为 0.03，最大长度为 4,096，梯度累积为 8。

评测需固定激活与自适应两种执行，CogBench 含 7 个认知心理学实验与 10 项人类归一化指标，0 表随机行为，1 表人类平均行为，并以 SBRE 汇总总体贴近度。原文用 3 个随机种子取均值与标准差，给出 95% t 区间与对稠密模型的 Welch 检验，单种子结果不足以支撑行为贴近断言。

#### 推理部署与选型

推理与部署按原文走自回归下一词预测与分块式 vLLM 服务，支持长上下文 32,768 与 8 卡张量并行，显存利用率为 0.8。原文未披露延迟 TTFA RTF 吞吐与显存开销，也未披露采样率帧率与每秒令牌数，工程选型时须实测。自适应路由在平均上优于固定 2 与 4，全开 6 则熵高且准确率回落，文本认知任务宜用紧凑激活，感知加重时可放宽协作。

选型建议上，若目标是可解释的多模态推理且能承担三阶段标注成本，可参考六专家加自适应阈值的设计，先用功能标签诱导分化再学路由。若仅做纯文本且无感知需求，屏蔽感觉专家但保留多模态训练仍可能提升认知专家专用性。试听与演示方面原文未提供可验证试听页，不虚构听感，行为对齐的贴近应以 SBRE 与距人距离的双指标核对，而非单看原始分数大小。自适应在 3B 主干上同样复现 1B 趋势，可作为跨规模参考。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率步长码率与隐维度图像经 CLIP 编码音频经 BEATs 编码后经轻量 MLP 投影到语言隐空间并拼接为统一序列保留模态标识前瞻延迟与 RTF 未披露
- **训练与评测数据**：第一阶段与第二阶段使用专家标注语料视觉 1,000 个样本音频 1,000 个样本文本沿用 MiCRo 释放语料并用 O1 补全推理链由 GPT-5 给出令牌级标签第三阶段在 AI2 Tulu-3-SFT-Mixture 上做端到端监督微调不再使用路由标签评测覆盖 GSM8K MMLU Minerva PIQA VQAv2 TextVQA OK-VQA LibriSpeech Common Voice 与 CogBench
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时评测部署采用 vLLM 服务最大模型长度 32,768 张量并行度 8 显存利用率 0.8
- **核心超参数与配置**：路由温度 1.0 上下文窗口 16 辅助损失系数 0.001 稳态系数 0.0005 负载先验缩放 0.1 逐层独立路由与因果上下文门控开启微调学习率 2×10−5 预热比例 0.03 最大长度 4,096 梯度累积 8
- **推理速度与部署开销**：原文未披露延迟 TTFA RTF 吞吐与显存开销固定 Top-k 与自适应路由均保持稀疏激活推理时无需外部标注部署支持长上下文与多卡并行
- **开源产物与协议状态**：原文未披露代码权重数据与演示的公开状态未发现可验证的来源绑定不可视为已公开附录仅说明超参与标注提示
- **附录与补充材料要点**：附录给出路由熵计算稳定正则与因果窗口说明标注提示词区分概念身份与低层感知属性三种子 CogBench 方差与 t 检验更大主干 LLaMA 3.2-3B 复核趋势失效分析指出全激活稀释与社交专家移除的非单调影响

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.1/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.271`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.271/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.271.pdf)
- DOI：`10.18653/v1/2026.aacl-long.271`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：逐层自适应阈值路由公式与因果16词元窗口、温度1.0与正则系数披露完整且可核对。

- 核心优势：在9个公开基准上对比参数匹配稠密、MoB、共享主干与MiCRo并含容量计算受控对照与3B重复。

- 核心优势：CogBench三种子均值0.653高于稠密0.581且95%置信区间与Welch检验p<0.001支撑行为对齐。

- 主要短板：主准确率仅报告单次结果，仅CogBench给出三种子的均值标准差与Welch检验，统计稳健性不足。

- 主要短板：专家标签依赖GPT-5弱监督，对人类多数投票一致率82.4%低于人类两两平均86.2%。

- 主要短板：论文未提及代码权重数据集与演示链接且无可验证官方URL，开源产物完全缺失。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
