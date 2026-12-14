---
title: "H-SAGE: Holistic Speaker-Aware Guided Experts for MoE-based Multi-Talker ASR"
date: 2026-12-14
draft: false
description: "针对高重叠下隐式路由与短视融合的不足，H-SAGE 以显式重叠状态监督与全局局部联合门控提升专家协作，在 LibriSpeechMix 上改善两人与零样本三人场景，代价是干净单人略有波动且需权衡辅助权重。"
tags: ["混合专家模型", "语音", "多说话人语音识别"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "整体说话人感知引导专家如何改进多人重叠语音识别"
paper_digest_original_title: "H-SAGE: Holistic Speaker-Aware Guided Experts for MoE-based Multi-Talker ASR"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790524"
paper_digest_workbench_source_sha256: "6b444104f8c07781d7801e0bd405c188da2a95ffcb98fddeec2f08d5f62b93be"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11790524"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.01566v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "多说话人语音识别"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对高重叠下隐式路由与短视融合的不足，H-SAGE 以显式重叠状态监督与全局局部联合门控提升专家协作，在 LibriSpeechMix 上改善两人与零样本三人场景，代价是干净单人略有波动且需权衡辅助权重。"
paper_digest_reader_sections: [{"heading":"多人重叠转写为何需要显式声学状态","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"H-SAGE 五环流程与编码器解码器分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"说话人感知全局编码器与重叠感知监督","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"整体门控联合全局与局部选择专家","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"训练构成评测口径与公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融组件贡献与辅助权重取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证条件与复现清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["TMCC, College of Computer Science, Nankai University, Tianjin, China"],"name":"Yujie Guo"},{"affiliations":["TMCC, College of Computer Science, Nankai University, Tianjin, China"],"name":"Jiaming Zhou"},{"affiliations":["TMCC, College of Computer Science, Nankai University, Tianjin, China"],"name":"Yuhang Jia"},{"affiliations":["TMCC, College of Computer Science, Nankai University, Tianjin, China"],"name":"Yang Chen"},{"affiliations":["TMCC, College of Computer Science, Nankai University, Tianjin, China"],"name":"Yong Qin"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"dc62a4cc4dd3d88e87276e14ce3247e7e044d56849b724129955cd182b72bfe1","url":"/audio-research-portal/client/papers/2026-12-14/conference-10d501f402f73a89bba9a639/citation.bib"},"citation.json":{"sha256":"3aad03df99fdcdb04220916a1f5295ea6e96f3f64073cbb8b3120117df3b56fd","url":"/audio-research-portal/client/papers/2026-12-14/conference-10d501f402f73a89bba9a639/citation.json"},"citation.ris":{"sha256":"7ecca2d86bed52a1fadb5c7eb2f584ae220e1e95259da4955c249194f414bac6","url":"/audio-research-portal/client/papers/2026-12-14/conference-10d501f402f73a89bba9a639/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e32f67440dc10de1cae4a31e5f0208b2e74b4de57f9b3b59fb840958527e9f07","url":"/audio-research-portal/client/papers/2026-12-14/conference-10d501f402f73a89bba9a639/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790524"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11790524"
paper_digest_conference_doi: "10.1109/icme66108.2026.11790524"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11790524"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.01566v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f54b1a53bb63ae39f1d223d635cd1bb2db54eb8ab63a4a2b230551061ee9d1f9"
paper_digest_api_reader_plan_sha256: "7860fc4cab30e6aff4de6c17b81ef90b689706db8eb11f00cc952066af1d17ff"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c304bdff355dd203042b3bbca34b6a2666818d9eb6826c9a3c18e346a5e060c8"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0a742ae85f62a63a1f57c1c06cacdd5f0ec87aea30959b1841e4aabf026c7d63"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "286c3c2fb6e37bb742f00872a9ddaab1f43619b7922af582cc33bb181dd7fb73"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "09d396413812f8cf888f9491937c591cf70de3f1eb27c67a8757ce998bab61d8"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 整体说话人感知引导专家如何改进多人重叠语音识别

> 英文题目：*H-SAGE: Holistic Speaker-Aware Guided Experts for MoE-based Multi-Talker ASR*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11790524`
> DOI：`10.1109/icme66108.2026.11790524`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790524) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.01566v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 5.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yujie Guo：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Jiaming Zhou：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yuhang Jia：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yang Chen：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yong Qin：TMCC, College of Computer Science, Nankai University, Tianjin, China

## 📌 核心摘要

**问题与瓶颈：** 多说话人语音识别 (MTASR) 需从单通道混合波形中同时分离并转写多位说话人的重叠语音，输出为含说话人切换标记的序列化文本。单输入单输出的序列化输出训练 (SOT) 依赖注意力隐式解耦，在高重叠段易混淆说话人身份与内容。已有混合专家方案如 GLAD 采用帧独立投影做全局路由，存在时间近视，无法建模说话人活动的长时演化，且仅靠识别损失隐式学习声学状态。专家选择又偏重当前层局部表示，缺乏整体视角，难以应对复杂纠缠下的身份与内容耦合。

**核心思路与方法架构：** 与最接近的 GLAD 相比，H-SAGE 保留 Conformer 编码器内线性层替换为低秩专家混合的做法，新增显式声学监督与整体门控以直击上述根因。单条混合语音经卷积前端得到语音表示 Xspeech，形状为 T × D，送入说话人感知全局编码器，经多头自注意力与前馈网络建模长时依赖，得到全局上下文 Xglobal 与经线性加 Softmax 的全局路由概率 Pglobal。同一帧的局部表示经局部路由得到 Plocal，二者按整体视角融合，经线性加 Softmax 得到 2 维权重 β，再按 Pi = β0 ⊙ Plocal,i + β1 ⊙ Pglobal,i 加权得到 3 个专家的激活概率，并按低秩混合输出，其中秩 r 为 8，缩放 α 为 8。识别损失与重叠感知损失按 L = LASR + λ LOA 联合训练，λ 取 3，冻结范围与流式约束未说明。

**关键实验与核心代价：** 在 LibriSpeechMix 上以词错率 (WER) 为指标，域内 2 说话人测试集上 H-SAGE 为 5.7%，低于去监督变体 S6 的 5.8%。零样本 3 说话人测试集上 H-SAGE 为 19.5%，低于 S6 的 20.1%，也低于退化为帧独立投影的 S7 的 21.5%，显示显式监督与长时建模对泛化的作用。代价侧单人 LibriSpeech 测试集上 H-SAGE 为 3.8%，略高于 S6 的 3.7%，开发集上 H-SAGE 为 3.6%，略高于 S6 的 3.5%，作者解释为辅助任务在干净语音上引入优化噪声。辅助权重 λ 在 0、1、3、5、7、10 中取 3 时域内与零样本重叠感知词错率均最好，超过 3 后两类场景均回落，3 说话人侧呈 U 形，论文未给出曲线具体数值。所有模型均控制参数量 parity 并训练 35 个轮次，H-SAGE 在 8 张 NVIDIA GeForce RTX 3090 GPU 上训练，峰值学习率为 5e-4。

**适用边界与深读导览：** 结论成立前提为合成的 LibriSpeechMix 数据，训练仅含单人与 2 说话人混合，重叠率按重叠时长除以总时长定义并划为 Low (0, 0.2]、Mid (0.2, 0.5]、High (0.5, 1.0] 三档，3 说话人为未见说话人数的零样本考验。未覆盖真实会议、噪声与未知语种，也未实测延迟与吞吐，单人干净场景的轻微回落提示辅助监督并非全场景增益。值得深读的是显式重叠状态分类如何转化为更稳的专家分工，以及整体门控在高重叠下对全局与局部线索的权衡逻辑。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/NKU-HLT/H-SAGE> — 链接可访问（HTTP 200）；含权重文件（.onnx）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人重叠转写为何需要显式声学状态

多人同时说话时的识别目标，是把一路混合波形同时拆解并转写为多位说话人的文字。干净单人场景下，声学流与文本之间近似单调对应，现代架构已表现很好。一旦进入自然对话，轮流抢话与大面积重叠会让频谱与音素线索相互掩盖，模型既要判断何时只有一位说话人在说话，又要判断何时有多位说话人同时出现，还要把文字按说话人归属正确输出。

#### 从单人映射到多人序列

现有端到端路线分为单输入多输出与单输入单输出两类。前者为每位说话人设固定分支，并用排列不变训练解决分支与说话人的对应问题，缺点是分支数固定，难以应对人数未知或可变的情况。后者用序列化输出训练，只用一个解码器输出拼接序列，格式为第一位说话人文本、说话人切换符、第二位说话人文本，依此类推。原文采用先进先出的组织方式，按说话人起始时间先后排序，这决定了训练时目标序列的时间方向。推理时解码器按从左到右的生成顺序输出，不做反向重排或事后置换搜索。

序列化路线灵活性更好，但把分离压力交给了注意力机制的隐式解耦。低重叠时尚可应付，高重叠段的特征高度纠缠，模型缺少直接的说话人活动依据，容易把 2 位说话人的音素混在一起，导致删除、插入与说话人归属错误同时增加。这正是后续工作引入说话人感知约束的动机。

#### 为何隐式路由在重叠段失效

混合专家路线希望让不同专家分工处理不同声学模式，但早期全局局部感知动态混合专家存在三处短板。第一，全局信息来自卷积前端输出的逐帧独立投影，没有跨帧建模，难以区分瞬时噪声与持续重叠，可称为时间近视。第二，说话人感知行为只靠识别损失隐式学到，路由容易走捷径，学到与重叠状态无关的表面特征。第三，专家选择的融合系数只看当前层局部特征，属于非整体视角，无法根据全局拥挤程度自适应调整。

为细化评估，原文按重叠率划分难度，重叠率定义为重叠段时长除以混合语音总时长。低重叠为大于 0 且小于或等于 0.2，中重叠为大于 0.2 且小于或等于 0.5，高重叠为大于 0.5 且小于或等于 1.0。评测采用词错率、排列不变词错率与重叠感知词错率，其中重叠感知词错率是对三个重叠等级词错率取平均，属于宏平均口径，而不是把全部样本混在一起按词数加权合并，因此某一等级样本多少不会直接淹没另一等级的表现。

### H-SAGE 五环流程与编码器解码器分工

H-SAGE 仍是编码器解码器结构，编码器为 Conformer，解码器为 6 块 Transformer。编码器内部全部线性变换被混合低秩专家块替换，另有一路说话人感知全局编码器常驻卷积前端之后。全局编码器输出两路结果，一路是全局上下文特征，另一路是全局路由概率，两路一起送入每一层的整体门控。门控再结合本层局部特征算出每个专家的激活权重，驱动低秩专家与共享线性层共同计算输出。解码器根据编码器表示自回归生成含说话人切换符的序列化文本。

#### 以 1 秒输入跟踪张量去向

教学例子须标出，此处设一个贯穿全文的示意输入为 1 秒混合语音。原文未披露采样率与帧率，因此不假设具体帧数，只记卷积前端输出为 \(X_{speech}\)，形状为 \(T \times D\)，其中 \(T\) 为总帧数，\(D\) 为特征维度，取值为实数。全局编码器对该矩阵做多头自注意力与前馈变换，得到同形状的全局上下文 \(X_{global}\)，再经线性投影与 Softmax 得到全局路由概率 \(P_{global}\)，形状为 \(T \times N\)，其中 \(N\) 为专家数，原文取 3。每一 Conformer 层的局部输入记为 \(X_{local}\)，形状为 \(T \times D_{1}\)，与全局上下文拼接为 \(T \times (D_{1}+D_{2})\) 的整体表示，用于计算两个融合权重。最终专家权重为 \(T \times N\) 的概率矩阵，逐帧逐专家参与加权求和，结果去向为本层输出，再进入下一层编码器。原文未披露各层具体的 \(D_{1}\) 与 \(D_{2}\) 数值。

训练目标为多任务加权和，识别损失计算在序列化文本目标上，重叠感知损失计算在逐帧三分类目标上，权重记为 \(\lambda\)，原文取 3。原文未说明冻结范围，从描述看编码器、全局编码器、门控与解码器均为联合优化，没有单独冻结的阶段划分。参数量对齐方面，为排除模型大小的影响，单输入单输出基线用 14 层编码器，说话人感知连接主义时间分类基线用 13 层，局部专家基线、全局局部基线与 H-SAGE 均用 12 层编码器。

需要区分检索与融合。本工作没有外部检索模块，不是从库中取回向量，而是融合指把全局路由分布与局部路由分布按学到的权重相加。训练时间方向指目标文本按说话人出现先后组织，推理执行路径指解码器按已生成前缀逐词预测，不做双向或反向采样。原文未披露分块流式方式、前瞻窗口、缓存策略、采样步数、首音延迟、实时率与显存开销，因此部署层面的时延讨论只能如实说明缺失。

### 说话人感知全局编码器与重叠感知监督

全局编码器直接吃卷积前端的输出，而不是深层已被稀释的表示，目的是保留丰富的声学细节。它内部先做多头自注意力，再做前馈网络，从而捕捉长程时间依赖。直觉是，判断当前帧是否处于重叠，不能只看当前帧的瞬时能量，还要看前后一段时间内是否有 2 位基频与音节节律交替出现。自注意力让每一帧都能参考较长上下文，有助于把短暂突发噪声与持续多人说话区分开。

下面原图给出监督信号的构造方式，阅读时先看混合波形如何被切段，再看目标序列如何与切段对齐。图中上方为 2 位说话人的示意波形，下方为切段与标签，右侧为符号说明，图后一段解释标签含义与损失去向。

[![原论文 Figure 2：The detail of Overlap-Aware Loss](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/8dbf537d3864/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/8dbf537d3864/figure-1.png)

*论文图 1：重叠感知监督示意：混合波形按单人段、重叠段与填充段划分并生成目标序列（原论文 Figure 2）。*

该图把谁在何时说话讲得很具体。蓝色为先出现的 Speaker1，绿色为后出现的 Speaker2，中间为混合波形的时间轴。T1 段只有蓝色能量，对应仅第一位说话人活跃。T2 段蓝色与绿色交叠，对应 2 位说话人同时说话。T3 段只有绿色能量，对应仅第二位说话人活跃。T4 段为训练补齐用的填充帧。目标重叠感知序列按段写成 1 与 2 与 0 的分段排布，T1 全为 1，T2 全为 2，T3 全为 1，T4 全为 0。T 表示总帧数，标签集合为 0 与 1 与 2，其中 0 表示填充，1 表示单人，2 表示重叠。

变量类型与结果去向如下。输入 \(X_{speech}\) 为实数矩阵，目标 \(Y_{overlap aware}\) 为逐帧离散标签，取值为 0 或 1 或 2，由每段源语音的延迟与时长自动生成，延迟指混入混合语音的偏移时间，时长指原始干净片段的长度，两者共同决定每位说话人在混合信号中的活跃区间。全局上下文 \(X_{global}\) 经分类头得到对数几率，再经 Softmax 得到预测分布，与目标分布计算交叉熵，即为重叠感知损失。该损失的梯度直接监督全局编码器，迫使路由概率具备可解释的声学状态含义，下游则作为整体门控的全局分支输入，参与专家选择。

### 整体门控联合全局与局部选择专家

有了全局声学状态，仍需解决信息不对称问题。若融合比例只看当前层隐状态，门控在拥挤段容易过度相信当前帧的音素细节，而忽略整句的重叠程度。整体门控把局部特征与全局上下文拼接为整体表示，正是为同时看见说什么与几人混叠。其中局部特征承载当前帧细节，全局上下文来自说话人感知全局编码器，承载整句声学拥挤度，两者分工互补，搭配原因在于单一视角无法兼顾细节与全局，新增作用在于让路由同时参考拥挤度与细节。

具体的一步运算是拼接后经一次线性变换与归一化指数函数得到每一帧两个融合权重，分别对应局部与全局。记整体表示为 \(X_{holistic}\)，权重矩阵为 \(W_{HG}\)，偏置为 \(B_{HG}\)，融合权重为 \(\beta\)，分解后的局部权重与全局权重形状均为 \(T \times 1\)。其中整体表示维度为两者维度之和，线性层输出 2 维，分别控制局部与全局的相对重要性。最终第 \(i\) 个专家的概率为两者对局部路由与全局路由的逐元素加权和，实现逐帧自适应平衡。此处是加权融合而非检索，训练目标中的加权系数与推理时的路由方向不可混淆。

直觉可用极端取值理解。当全局分支判断当前处于高重叠，门控调高全局权重，让更懂分离的专家接管。当处于干净单人段，门控调高局部权重，让更懂音素细节的专家主导。这种逐帧自适应加权使专家使用同时看见整段声学拥挤度与当前帧细节，而不是只看其一。输出一旦按此权重算出，即按混合低秩专家公式与共享线性层相加，送往下一层继续编码，从而增强说话人解耦与转写能力。

具体配置方面，每层专家数为 3，秩与缩放因子均取 8，总目标为识别损失加 \(\lambda\) 倍重叠感知损失，\(\lambda\) 取 3。增大 \(\lambda\) 会强化声学状态建模，但过度主导会挤占转写任务的优化空间，因此需要在两者之间做权衡。原文未披露温度等额外超参，此处不按惯例补充。训练阶段划分、参数冻结边界与推理时延均未披露，复现时只能按联合训练与离线整句解码理解，不虚构流式细节。

### 训练构成评测口径与公平性前提

理解实验结论前，先看训练与评测是否可比。所有模型只在单人与 2 人混合数据上训练，评测则扩展到单人、2 人混合与零样本 3 人混合。单人用词错率，2 人及以上用排列不变词错率解决说话人顺序歧义，再按低、中、高三个重叠等级分别报告，并对三者取平均得到重叠感知词错率。该平均为宏平均，每一等级权重相同，不同于把全部词混在一起按样本合并，因此高重叠等级的表现不会被样本量大的低重叠淹没。

下表为原文训练集构成，表前说明训练混合比例与时长分布是判断难度覆盖的前提。

|  | single-speaker | Low | 2-speaker Mid | High | Total |
| --- | --- | --- | --- | --- | --- |
| Utt. | 202493 | 81808 | 75245 | 45423 | 404985 |
| Dur.(hrs) | 692.2 | 491.8 | 383.0 | 203.2 | 1770.2 |

上表共 3 行 6 列，第一行为表头，第二行为条数，第三行为时长，单位为小时。单人条数为 202493 条，对应 692.2 小时。2 人混合按重叠率分为低 81808 条对应 491.8 小时，中 75245 条对应 383.0 小时，高 45423 条对应 203.2 小时，总计 404985 条对应 1770.2 小时。重叠率分档保留阈值比较符，低为大于 0 且小于或等于 0.2，中为大于 0.2 且小于或等于 0.5，高为大于 0.5 且小于或等于 1.0，对象均为重叠段时长除以混合总时长。

公平性方面，原文通过编码器层数控制参数量相近，基线超参采用各自原文最优设置，H-SAGE 专家数为 3，秩与缩放因子均为 8，辅助权重为 3，训练 35 个轮次。主性能对比的完整数值表未在本轮结构化证据中完整展示，本节不引用其具体数值，仅依据正文文字趋势说明。正文称局部专家已能带来改进，说话人感知连接主义时间分类在低重叠有效，全局局部路由进一步有效，而 H-SAGE 在 2 人混合的中高重叠与零样本 3 人混合的中高重叠占优，在 3 人低重叠则不及显式分离约束。涉及删去项时注明原文完整主表本精简解读未列出，不据此称同组最优。

### 消融组件贡献与辅助权重取舍

本节只用本轮完整展示的消融表行做定量判断。下表为原文表 3 的完整选择，覆盖全部 7 行 8 列，表前说明该表用于隔离显式监督、长程建模、整体门控与专家位置四个因素。

| System | Method | Dev | Librispeech Test | Dev | LSM-2mix Test | Dev | LSM-3mix (zero-shot) Test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S5 | H-SAGE | 3.6 | 3.8 | 6.0 | 5.7 | 19.7 | 19.5 |
| S6 | w/o OA-Loss | 3.5 | 3.7 | 6.1 | 5.8 | 20.2 | 20.1 |
| S7 | w/o SA-Encoder + OA-Loss | 3.6 | 4.0 | 6.2 | 6.4 | 20.8 | 21.5 |
| S8 | w/o holistic gating | 3.4 | 3.9 | 6.0 | 6.2 | 20.4 | 20.9 |
| S9 | w MoLE only in FFN | 3.9 | 4.2 | 6.8 | 6.4 | 21.2 | 21.3 |
| S10 | w MoLE only in Att. | 3.3 | 3.7 | 6.3 | 6.0 | 20.2 | 20.3 |

上表表头为系统、方法、LibriSpeech 开发集、LibriSpeech 测试集、LSM-2mix 开发集、LSM-2mix 测试集、LSM-3mix 开发集、LSM-3mix 测试集，数值为词错率，越低越好。完整 H-SAGE 记为 S5，LibriSpeech 开发集 3.6，测试集 3.8，LSM-2mix 开发集 6.0，测试集 5.7，LSM-3mix 开发集 19.7，测试集 19.5。去掉重叠感知损失的 S6 为开发集 3.5，测试集 3.7，LSM-2mix 开发集 6.1，测试集 5.8，LSM-3mix 开发集 20.2，测试集 20.1。去掉全局编码器与损失的 S7 为 3.6 与 4.0 与 6.2 与 6.4 与 20.8 与 21.5。去掉整体门控的 S8 为 3.4 与 3.9 与 6.0 与 6.2 与 20.4 与 20.9。专家只放前馈的 S9 为 3.9 与 4.2 与 6.8 与 6.4 与 21.2 与 21.3。专家只放注意力的 S10 为 3.3 与 3.7 与 6.3 与 6.0 与 20.2 与 20.3。

#### 显式监督长程建模与门控各自隔离了什么

显式监督方面，对比 S5 与 S6。在干净单人上，S5 测试集 3.8 略差于 S6 测试集 3.7，差距为 0.1 个百分点，开发集则为 3.6 差于 3.5。原文解释为干净语音不需要重叠检测，辅助任务带来优化噪声。在领域内 2 人混合上，S5 开发集 6.0 优于 S6 开发集 6.1，测试集 5.7 优于 5.8。在零样本 3 人上，S5 开发集 19.7 明显优于 S6 开发集 20.2，测试集 19.5 优于 20.1，说明显式重叠状态有助于泛化到未见过的 3 人模式，而不是只记住 2 人模式。

长程建模方面，对比保留自注意力但去掉监督的 S6 与退化为逐帧独立线性投影的 S7。S6 在多数列上优于 S7，2 人测试集 5.8 优于 6.4，3 人测试集 20.1 优于 21.5，单人测试集 3.7 优于 4.0，表明即使没有显式监督，自注意力带来的跨帧聚合本身就有收益。整体门控方面，对比 S5 与退化为只看当前层特征的 S8。单人开发集 S8 的 3.4 反而优于 S5 的 3.6，说明干净场景局部线索已够用。但在 2 人与 3 人上，S5 测试集 5.7 优于 S8 测试集 6.2，3 人测试集 19.5 优于 20.9，表明复杂纠缠下整体视角不可少。专家位置方面，S5 全放最优，S10 注意力优于 S9 前馈，2 人测试集 6.0 优于 6.4，3 人测试集 20.3 优于 21.3，原文认为全局特征稳固后注意力专家更关键。

下图为辅助权重灵敏度曲线，导读说明横轴为权重取值集合，纵轴为重叠感知词错率，左右子图分别对应 2 人与 3 人场景，阅读时注意最低点与两端回升。

[![原论文 Figure 3：Impact of the auxiliary loss weight λ on OA-WER performance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/8dbf537d3864/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/8dbf537d3864/figure-2.png)

*论文图 2：辅助损失权重对两人与三人混合场景重叠感知词错率的影响曲线（原论文 Figure 3）。*

左子图为 LSM-2mix 黄色曲线，横轴权重取值为 0 与 1 与 3 与 5 与 7 与 10，纵轴为重叠感知词错率。极值须指明子图、曲线与条件，该子图黄色曲线最低为权重等于 3 时的 6.2，最高为权重等于 10 时的 6.61，权重等于 0 时为 6.38，权重等于 1 时为 6.45，权重等于 5 时为 6.51，权重等于 7 时为 6.45。右子图为 LSM-3mix 绿色曲线，最低同样为权重等于 3 时的 19.78，最高为权重等于 10 时的 20.78，权重等于 0 时为 20.24，权重等于 1 时为 20.02，权重等于 5 时为 20.02，权重等于 7 时为 20.56。右子图呈现更清晰的先降后升形态，左子图在 1 与 5 之间略有起伏。结论是权重等于 3 时两者同时最优，过大则辅助目标压过转写目标，两者同时变差，因此原文取 3 以平衡重叠感知与识别准确率。

### 假设边界未验证条件与复现清单

假设边界首先是说话人数与数据分布。训练只见过单人与 2 人混合，3 人完全零样本，更大人数、真实会议远场混响、强噪声与口音多样性均未验证。重叠率定义为重叠段时长除以混合语音总时长，分为低、中、高三档，阈值区间分别为 \((0, 0.2]\)、\((0.2, 0.5]\) 与\((0.5, 1.0]\)。目标序列按说话人起始先后组织，统一序列中包含说话人切换标记，按先进先出策略按起始时间排序，隐式解耦绕开排列组合复杂度，但其自动生成依赖已知延迟与时长，真实场景下起始边界未知时不再直接可用。

评估只用词错率类指标，没有人工听测的 MOS（平均意见分），也没有神经代理指标的对照，无法判断可懂度与听感是否同步改善。其中单人用 WER（词错率），多人用 PI-WER（排列不变词错率）解决排列歧义，OA-WER（重叠感知词错率）为各重叠档词错率的平均，不可以平均值代替逐组结论。未验证的部署条件包括流式与延迟，原文未披露采样率、帧长、步长、码率、前瞻延迟、RTF（实时率）与显存占用，也未说明分块缓存或自回归步数优化，因此不能推断其在低延迟在线会议或端侧设备的表现。

方差、置信区间与失效案例分析缺失，单人开发集上多个变体反而优于完整模型，提示辅助监督存在代价，实际选型需在干净与重叠之间做权衡。分清次数、构成占比与按参考量计算的率，分母变化可能使方向相反。更换基线须重核差值，多因素同变不作单项归因，逐组核对时不以合并平均代替每一档结论。工程选型上，若目标以高重叠 2 人与零样本 3 人为主，完整 H-SAGE 更稳健。若以干净单人为主，去掉辅助损失或只用局部融合可能更轻量，但会牺牲复杂场景的泛化。

专家位置上，注意力与前馈同时部署最优，资源受限时可优先保留注意力专家。复现前提方面，作者代码仓库当前可用，但文档覆盖为部分完整，权重是否提供下载与系统是否可直接运行在所给材料中未明确，训练数据需按原文协议自行合成，超参与硬件按复现规格卡设置，缺失的信号规格与推理开销不按惯例补充。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，编码器输入记为卷积前端输出的实数特征，解码为单路序列化文本
- **训练与评测数据**：LibriSpeechMix 衍生训练集含单人与两人混合，共 404985 条约 1770.2 小时，评测覆盖单人、LSM-2mix 与零样本 LSM-3mix
- **算力与训练耗时**：8 张 NVIDIA GeForce RTX 3090 GPU 训练 35 个轮次，优化器为 Adam，峰值学习率与 25,000 步预热按原文设置
- **核心超参数与配置**：混合低秩专家数为 3，秩与缩放因子均为 8，辅助损失权重为 3，编码器解码器注意力为 4 头 256 维隐单元
- **推理速度与部署开销**：原文未披露解码步数、延迟、前瞻窗口、RTF 与显存占用，仅说明采用单解码器序列化输出
- **开源产物与协议状态**：作者代码仓库当前可用，文档覆盖为部分完整，权重与演示状态在所给材料中未进一步说明
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全量 S5 在 LSM-2mix 测试集 5.7% 低于 S6 的 5.8% 与 S8 的 6.2%，在零样本 LSM-3mix 测试集 19.5% 低于 S6 的 20.1% 与 S8 的 20.9%，显式监督与整体视角增益可逐格核对。

- 核心优势：SA-Encoder 以多头自注意力建模长时依赖替代帧独立投影，无监督 S6 在 3 混合测试集 20.1% 优于退化投影 S7 的 21.5%，结构增益有对照支撑。

- 主要短板：单人 LibriSpeech 测试集 S5 为 3.8% 高于 S6 与 S10 的 3.7%，开发集 S5 为 3.6% 高于 S6 的 3.5%，LSM-2mix 开发集 S5 与 S8 均为 6.0% 持平，并列胜出项与未胜出项不称全面领先。

- 主要短板：训练仅含单人与 2 混合且 3 混合仍为同源合成，未覆盖真实会议噪声语种偏移，未报告统计显著性与推理代价，OA 标签依赖合成延迟时长边界真实数据不可直接获得。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
