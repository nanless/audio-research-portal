---
title: "HCG-MoE: A Harsanyi Coalition Game Framework for Multimodal Sentiment Analysis"
date: 2026-12-18
draft: false
tags: [多模态情感极性分析, 混合专家模型, 多模态学习, 可解释性]
categories: [论文速递]
description: "这篇论文把语言、声学、视觉三模态视为合作博弈参与者，用按阶专家估计联盟值，经 Möbius 分解和符号保持校准保留各类贡献；三个基准显示出细粒度预测收益，同时暴露出分类口径、统计稳健性与部署成本的边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.29280"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以合作博弈拆解多模态情感证据：HCG-MoE 的联盟值、Harsanyi 红利与符号保持校准"
paper_digest_original_title: "HCG-MoE: A Harsanyi Coalition Game Framework for Multimodal Sentiment Analysis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.29280v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.29280v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.29280v1.pdf"
paper_digest_version_manifest_sha256: "6e9444bcccd1de932569e8578b386d4c8bb314e46669f1a802a25b9d9080c0ff"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "这篇论文把语言、声学、视觉三模态视为合作博弈参与者，用按阶专家估计联盟值，经 Möbius 分解和符号保持校准保留各类贡献；三个基准显示出细粒度预测收益，同时暴露出分类口径、统计稳健性与部署成本的边界。"
paper_digest_reader_sections: [{"heading":"多模态融合分数为何需要拆成可比较的证据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从三模态输入到七个联盟值与校准分数的端到端流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一阶到三阶表示、联盟值与符号保持校准的计算含义","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"联合监督、微调边界与一次前向的推理路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主基准收益、细粒度错误与贡献份额的边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"可识别的联盟残差、复现条件与部署边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Information and Artificial Intelligence, Yangzhou University"],"name":"Zhe Li"},{"affiliations":["College of Information and Artificial Intelligence, Yangzhou University"],"name":"Wei Liu"},{"affiliations":["College of Information and Artificial Intelligence, Yangzhou University"],"name":"Yongyi Wan"},{"affiliations":["College of Information and Artificial Intelligence, Yangzhou University"],"name":"Hao Yan"},{"affiliations":["IMPL, Singapore University of Technology and Design (SUTD)"],"name":"Yanpeng Sun"},{"affiliations":["College of Information and Artificial Intelligence, Yangzhou University"],"name":"Wei Tang"}]
paper_digest_abstract_sha256: "30cca2204ede55abb45bf82c27549d67ba8551e25d3c2ae19ff7c8fd14460d7b"
paper_digest_sidecars: {"citation.bib":{"sha256":"e1db6c806a25c38eb3a8aae01902f0b64b7eafa46827f34399b0a5eeea77dc25","url":"/audio-research-portal/client/papers/2026-12-18/2612-29280/citation.bib"},"citation.json":{"sha256":"944783bd570d72043d4bbd1bbcf18bc29a5160acc68d15b763079f1f56825be1","url":"/audio-research-portal/client/papers/2026-12-18/2612-29280/citation.json"},"citation.ris":{"sha256":"314513afb0174119140476f367272c9457d9482532a3048a0424b9725cb2d815","url":"/audio-research-portal/client/papers/2026-12-18/2612-29280/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e36556755039a4781b9976d15a1224514c934b42c540db5ebb84654e72adaec4","url":"/audio-research-portal/client/papers/2026-12-18/2612-29280/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bd97e9a996dc32144ba5afca7ac22828ca3a672d7a5fb31e1b9d4dd892e0c055"
paper_digest_api_reader_plan_sha256: "f95a42c60aade6b0564ebacff184b17eea06ba934143d0dde41fb076c0aba77b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a557e62ed882a16c4846adb5ac5c4f140e57911aedd2a007832c43ba42919dae"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "048911627d62745334d76f89e9e46d75115507c60b46e8900f8d0f1c3cd3453f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "73b090a438b08521c0bb018451a9b1bac18d7e843a2a111cecb59c8ef589d4ea"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "546f4618e65057803766b10f7afab5cd8acd3e7015383bd6c85904977c1749bb"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 以合作博弈拆解多模态情感证据：HCG-MoE 的联盟值、Harsanyi 红利与符号保持校准

> 英文题目：*[HCG-MoE: A Harsanyi Coalition Game Framework for Multimodal Sentiment Analysis](https://arxiv.org/abs/2612.29280v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Zhe Li：College of Information and Artificial Intelligence, Yangzhou University
- Wei Liu：College of Information and Artificial Intelligence, Yangzhou University
- Yongyi Wan：College of Information and Artificial Intelligence, Yangzhou University
- Hao Yan：College of Information and Artificial Intelligence, Yangzhou University
- Yanpeng Sun：IMPL, Singapore University of Technology and Design (SUTD)
- Wei Tang：College of Information and Artificial Intelligence, Yangzhou University

## 📌 核心摘要

**问题与瓶颈：** 多模态情感分析从语言、声学与视觉线索估计情感强度或极性；同一话语的字面含义、语气和表情可以相互加强，也可彼此抵消。常见的张量融合、跨模态注意力或瓶颈融合把证据压成单一表示或分数，难以检查最终预测由哪些单模态、成对交互和三模态残差支持，而把高阶交互平均摊回单模态的 Shapley 值归因也会掩盖方向相反的项。

**核心思路与方法架构：** HCG-MoE 把语言、声学、视觉视为合作博弈参与者，为七个非空联盟分别估计情感值 \(v(S)\)，空联盟仅使用与样本无关的可学习偏置 \(b_0\)。交互感知联盟表示（interaction-aware coalition representation, ICR）对单模态做层归一化，对模态对加入拼接、差值、逐元素乘积和可学习成对映射，三模态表示再汇总单模态与三个成对表示。随后按联盟阶数使用独立路由器和专家库；原文配置一、二、三阶专家数为 \(2/3/2\)，同阶共享参数并计算全部专家。Möbius 反演从七个联盟值导出单模态、两两和三模态 Harsanyi 红利 \(d(S)\)，将其保留而不重新分摊；保号红利校准（sign-aware dividend calibration, SDC）读取联盟表示、完整三模态上下文、红利值及联盟与阶数嵌入，在 \(\delta=0.3\) 的范围内为每个红利预测正、负两个缩放因子，并只启用与红利符号对应的分支。训练联合优化校准后的最终预测、完整联盟值与一、二阶联盟值；推理时不再使用标签。

**关键实验与核心代价：** 在 CMU-MOSI，HCG-MoE 的平均绝对误差（MAE）为 0.687、低于 FUSE-Net 的 0.688，Pearson 相关为 0.805、略高于 SMCIR 的 0.804，五分类准确率（Acc-5）为 56.85、高于其余表内最高的 53.47；在 CMU-MOSEI，MAE 为 0.520、低于 SMCIR 的 0.523，Acc-5 为 55.91、七分类准确率（Acc-7）为 54.54，Non0 口径的二分类准确率（Acc-2）与 F1 分别为 86.42 和 86.50。在 CH-SIMS 表 2 所列方法中，六项指标均列第一，例如 Acc-2 为 80.67、高于 DEVA 的 79.64，F1 为 80.78、高于 DEVA 的 80.32。关键消融中，去掉 ICR 使 CMU-MOSI 的 MAE 从 0.687 升至 0.698、Acc-5 从 56.85 降至 54.96，直接求和的 Sum 为 MAE 0.700；但消融只在这一数据集报告，且原文未给参数量、显存、实时因子（RTF）或时延，额外计算代价不能定量。反向证据是：CMU-MOSI 与 CMU-MOSEI 在 Has0 口径下的 Acc-2 和 F1 均有基线超过正式模型，CMU-MOSEI 的 Pearson 相关 0.776 也低于 DIB 的 0.790。

**适用边界与深读导览：** 原文明确把红利限定为所学联盟值函数内部的代数分解，不保证唯一因果性或真实交互，并提醒绝对份额只能刻画贡献幅度，不能说明支持还是反对；评测也限于离线的英文与中文话语级基准，没有噪声鲁棒性、流式时延或部署验证。深读时应围绕逐阶监督是否必要、保号校准相对未校准与无约束聚合是否真正改善解释忠实度，以及这些通常较小的强度收益是否值得七联盟计算，结合表 3 消融、论文图 1 与图 2、原文附录图 A3 的案例及附录 C（含论文图 5）的敏感性核对。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/lz0513/HCG-MoE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多模态融合分数为何需要拆成可比较的证据

多模态情感分析要从语言、声学、视觉 3 路信号预测一条话语的情感强度与极性。单靠词语常难定调，同一句“This is great.” 在冷淡语调、皱眉或反讽表情下会翻转含义；论文用这一例子说明，融合分数相同仍可能对应不同的证据结构。张量融合、跨模态注意力和信息瓶颈等路线把多路信息压进统一表示，便于得到最终分数，也让观察者仍难判断分数来自语言单模态、某一对模态的互补或冲突，还是三模态共同形成的剩余。

把三模态视为合作博弈参与者 \(M\)，其成员为语言、声学与视觉；每个非空子集 \(S\) 都有一个联盟值 \(v(S)\)，即只使用该子集预测的分数。三模态共有 7 个非空联盟：3 个单模态、3 个成对联盟和一个三模态联盟。只要这些估计在同一情感尺度上，就能比较加入一种模态前后分数怎样变化，并用 Möbius 反演把变化拆成各联盟自己的红利。这个视角在常规融合头之外，要求不同子集的估计可比较、可分解，并处理不同联盟内部结构不一致；其用途超出拟合一个额外融合头。

困难主要有两点。第一，单模态输入只有单一视角，成对输入要同时表达两个视角、它们的差异与逐元素一致性，三模态还要汇总 3 个成对关系，因此七个子集需要针对输入结构分派估计器。第二，红利有正有负，同一句话里语言可能支持正面，声学或视觉可能提供反向证据；训练时若只约束最终和，网络容易用相互抵消的项拟合标签，使贡献虽存在却难解释。论文因此让每个联盟先预测同一目标 \(y\)，再让校准网络依据上下文调整每个红利的幅度，同时保持符号不变。

评估采用 CMU-MOSI、CMU-MOSEI 和 CH-SIMS 3 个未对齐多模态数据集；前两个为英语，情感标度 \([-3,3]\)，后者为中文，标度为 \([-1,1]\)。指标包括平均绝对误差（MAE↓）、皮尔逊相关（Corr↑）、不同类别数准确率（Acc-2↑、Acc-5↑、Acc-7↑ 或 Acc-3↑）与 F1↑。Acc-2 在 MOSI/MOSEI 上分 Has0 与 Non0 两种口径，零标签是否并入正类会改变榜单。论文的分解属于对已学值函数的内部诊断，与真实因果交互识别相区分；这一界定应贯穿整篇解读。

### 从三模态输入到七个联盟值与校准分数的端到端流程

#### 输入、投影与七个联盟表示

输入是一条话语的未对齐文本、音频和视频特征。文本由 BERT-base-uncased 或 BERT-base-Chinese 编码，音频由 librosa 提取，视觉由 OpenFace 提取。按语言/视觉/声学顺序，3 个数据集的原始特征维度分别为 768/20/5、768/35/74、768/709/33；语言序列长度上限分别为 50、50、39。总体图显示 3 路序列先经模态投影 \(P_l,P_a,P_v\) 进入共同空间并池化，再做层归一化得到 \(h_l,h_a,h_v\)。原文以 \(d_0\) 记该共同空间维度，并另给隐藏维度 128；符号说明中 \(d_0\) 的具体数值属于待明确信息。模型采用连续向量投影，与离散码本路线相区分；音频采样率、帧长、步长与码率在原文中属待披露项。

对一个输入样本，3 路编码向量先得到 \(h_l,h_a,h_v\)；系统再把 3 个单模态向量分别送入成对构造，形成 \(h_{la},h_{lv},h_{av}\)，并把 3 个单模态与 3 个成对表示一起送入三模态构造，得到 \(h_{lav}\)。于是共有 7 个联盟表示：3 个一阶、3 个二阶、一个三阶。每个联盟表示都落在同一连续向量空间，后续按阶路由器和专家只在这些表示上做标量估计。

![原论文 Figure 2：Overview of HCG-MoE. The model constructs interaction-aware coalition representations, estimates…](/audio-research-portal/images/papers/2612.29280/figure-1-ef36ee3e00bdaae1.png)

*论文图 1：HCG-MoE 总体流程：三模态编码、七个联盟表示、按阶专家、Möbius 红利与符号保持校准（原论文 Figure 2）。*

总体架构图从左到右分成 4 段：多模态编码、模态联盟博弈与表示、按阶联盟推理、符号保持红利校准。图中 3 个编码器分别输出语言、声学、视觉特征；中央联盟构造画出成对的一致性与差异两类线索，并把 3 个单模态和 3 个成对表示汇入三模态表示；随后按一阶、二阶、三阶分派到不同路由器和专家库，得到联盟值并进入 Möbius 分解；最右侧把红利拆成正、负分支，经校准网络后求和并输出情感分数。专家在图中承担联盟值的估计器角色，博弈玩家仍限于 3 个模态。

#### 估计、分解与推理路径

从 7 个联盟表示到最终分数，模型先按联盟阶数调用三套估计器：一阶使用 \(K_1\) 个专家，二阶使用 \(K_2\) 个，三阶使用 \(K_3\) 个；路由器对同阶专家给出归一化权重，加权标量输出得到 \(v(S)\)。Möbius 变换把七个 \(v(S)\) 与基准 \(b_0\) 转成七个红利 \(d(S)\)，SDC 再读取联盟表示、三模态上下文、红利和身份/阶嵌入，给出两个保持符号的幅度因子，最终由 \(b_0\) 加上七个校准贡献得到 \(\hat y\)。拆开看，模型同时产生原始博弈重构分数和校准后的最终分数；前者供辅助监督，后者是推理输出。

推理是整段输入的离线一次前向：编码三模态序列、构造 7 个联盟表示、计算 7 个联盟值、做一次 Möbius 变换、预测两个尺度并求和，流程限于编码、构造、计算、分解、校准与求和。训练阶段利用联合损失做梯度反向传播；时间轴上按顺序构造联盟，流程中无反向采样。在线执行形态为整段前向，无在线前瞻窗口或缓存机制。实时因子（RTF）、首包延迟、显存与部署硬件在原文中属于待披露项；训练使用 NVIDIA RTX 3090，推理时延仍需独立测量。

### 一阶到三阶表示、联盟值与符号保持校准的计算含义

#### 联盟表示与按阶估计

交互感知联盟表示（ICR）在简单拼接之外引入差异与一致性线索。对单模态 \(m\)，有 \(h_m=\mathrm{LN}(z_m)\)；对成对联盟 \(i,j\)，先构造 \([h_i;h_j;h_i-h_j;h_i\odot h_j]\)，再经 \(g_{pair}\) 映射为 \(h_{ij}\)；三模态联盟把 3 个单模态向量与 3 个成对表示一起送入 \(g_{tri}\)。这里 \(h_i-h_j\) 捕捉两路表征的差异，\(h_i\odot h_j\) 的逐元素乘积捕捉两路是否在对应维度上同向，两者都保留在拼接中。对可能表达反讽的“语言–视觉” 联盟，差异线索和一致线索可同时存在；这两类线索随拼接向量完整进入后续映射。

按阶专家把不同联盟阶数分开建模。对阶数 \(r=|S|\) 的联盟，路由器 \(q_r\) 对 \(K_r\) 个标量专家打分，权重为 \(\pi_{S,k}=\exp(q_{r,k}(h_S))/\sum_{j=1}^{K_r}\exp(q_{r,j}(h_S))\)，联盟值 \(v(S)=\sum_{k=1}^{K_r}\pi_{S,k}f_{r,k}(h_S)\)。同阶联盟共享一套路由器和专家库，不同阶使用不同参数；专家输出是标量情感值。路由器 softmax 温度参数在原文中属待披露项，复现时保留为待确认配置。这个设计把单模态预测、成对互补或冲突预测、全联盟预测分开估计，再用它们之间的残差定义交互项；若所有联盟共用一个回归器，不同输入范围的统计结构会混在一起。

#### Möbius 红利与符号保持校准

设 \(b_0=v(\varnothing)\)，对任意非空 \(S\)，红利由 \(d(S)=\sum_{T\subseteq S}(-1)^{|S|-|T|}v(T)\) 给出。三模态时有 \(d_m=v_m-b_0\)，\(d_{ij}=v_{ij}-v_i-v_j+b_0\)，以及 \(d_{lav}=v_{lav}-v_{la}-v_{lv}-v_{av}+v_l+v_a+v_v-b_0\)。这些式子把共同基准和低阶项消掉，留下只属于该联盟的代数残差。若把每个红利按参与模态数平均并分给参与模态，就得到 Shapley 归因；本文选择保留每个红利，因为三阶或成对残差本身可能就是分析对象。需要强调，红利对学到的联盟值函数是唯一可算的，其解释范围限于该值函数；真实数据生成中的因果因子需要独立识别。低阶估计器共享同一标签与特征，红利之间可以相互抵消。

符号保持红利校准（SDC）回答的是同一红利在其他模态出现时应放大还是缩小。对每个联盟 \(S\)，校准网络输入 \(q_S=[h_S;h_{lav};d(S);e_S;e_{|S|}]\)，同阶共享网络 \(G_{|S|}\)，输出正、负两个尺度 \(\mu_S^+=1+\delta\tanh(G^+)\) 与 \(\mu_S^-=1+\delta\tanh(G^-)\)。初始时校准网络输出层置零，两个尺度均为 1，校准后的预测等于原始 Möbius 重构；训练后在验证集选定的 \(\delta\in(0,1)\) 限制偏离幅度。

把红利拆成 \(d_S^+=\mathrm{ReLU}(d(S))\) 与 \(d_S^-=\mathrm{ReLU}(-d(S))\)，校准贡献为 \(c(S)=\mu_S^+d_S^+-\mu_S^-d_S^-\)，最终 \(\hat y=b_0+\sum_{S\ne\varnothing}c(S)\)。非零红利保持原符号，零红利贡献零；并且 \(|c(S)-d(S)|\le\delta|d(S)|\)、\(|\hat y-v(M)|\le\delta\sum_{S\ne\varnothing}|d(S)|\)。后一界依赖绝对红利之和，因此在正负大项互相抵消的样本里，最终分数可以变化不大，而单项仍被明显调整。该界限刻画的是符号与幅度范围；因果解释需要额外证据。

### 联合监督、微调边界与一次前向的推理路径

#### 损失如何同时约束完整联盟与低阶联盟

训练目标把最终校准预测、原始完整联盟重构和低阶联盟预测绑在一起：\(\mathcal{L}=\ell(\hat y,y)+\lambda_{game}\ell(\hat y^{game},y)+\lambda_{coal}\mathcal{L}_{coal}\)。其中 \(\hat y^{game}=b_0+\sum_{S\ne\varnothing}d(S)\) 是未校准重构；\(\mathcal{L}_{coal}\) 按联盟阶数加权，论文给出 \(\alpha_1=0.5\)、\(\alpha_2=1\)，每个阶内先按该阶联盟数平均再乘权重。也就是说，单模态和成对联盟都用同一标签 \(y\) 监督，完整联盟有独立监督，最终校准分数再有预测损失。这个设计允许不同联盟值共享信息或相互抵消，并让网络先学会可比较的联盟值，再学习上下文校准。

原文给出三组超参：\(\lambda_{game}\) 在 CMU-MOSI、CMU-MOSEI、CH-SIMS 分别为 0.3、0.5、0.5，\(\lambda_{coal}\) 为 0.2、0.6、0.5；SDC 上限 \(\delta\) 均为 0.3；各阶专家数 \(K_1/K_2/K_3=2/3/2\)。优化器为 AdamW，最多训练 100 个轮次，批大小 64，权重衰减 \(1\times10^{-4}\)，BERT 学习率 \(2\times10^{-5}\)，其他参数学习率 \(1\times10^{-4}\)；隐藏维度 128，随机失活率为 0.3。训练使用 NVIDIA RTX 3090；显卡数量、总训练时长与参数量属于待披露信息。训练流程仅包含前向估计与梯度更新。

#### 参数边界、优化与部署成本

论文明确对 BERT-base-uncased 或 BERT-base-Chinese 做微调；联盟表示网络、按阶路由器与专家、SDC 都由联合损失训练。声学与视觉特征分别由 librosa 与 OpenFace 提取，librosa 与 OpenFace 特征提取器的冻结或更新规则、总参数量与可训练参数量在原文中均属待披露项，复现时需单独登记这些设置。

推理阶段以特征为输入，直接生成单条情感分数，流程止于单次前向。部署角度应把它视为整段、离线、样本级模型：输入 3 路序列，输出一个分数，结构与静态整段输入对应。首包延迟、实时因子（RTF）、吞吐、显存及在线算力需求在原文中属待披露项；训练中的最多 100 个轮次、批大小 64 和 RTX 3090 对应模型优化阶段，实时部署成本需以推理实测为准。若要接入实际系统，需要重新测推理延迟和资源占用，并核对输入长度、特征提取与训练设置是否一致。

### 主基准收益、细粒度错误与贡献份额的边界

#### 主基准表现与评价口径

评测使用 3 个未对齐基准，训练、验证、测试划分分别为 CMU-MOSI 2,199（1,284/229/686）、CMU-MOSEI 22,856（16,326/1,871/4,659）和 CH-SIMS 2,281（1,368/456/457）。CMU-MOSI 与 CMU-MOSEI 报告 MAE↓、Corr↑、Acc-2↑、Acc-5↑、Acc-7↑ 与 F1↑；CH-SIMS 报告 MAE↓、Corr↑、Acc-2↑、Acc-3↑、Acc-5↑ 与 F1↑。F1 按类别频率加权，口径与宏平均 F1 相区分。MOSI/MOSEI 的 Acc-2 与 F1 以 Has0/Non0 两种口径报告：Has0 把零分并入正类，Non0 去掉零标签并把严格大于 0 的预测计为正。

细粒度准确率按以下切点执行。CH-SIMS 先把分数裁到 \([-1,1]\)，Acc-2 的切点为 0，Acc-3 的切点为 −0.1 与 0.1，Acc-5 的切点为 −0.7、−0.1、0.1 与 0.7，命中切点时归入较低区间。CMU-MOSI 与 CMU-MOSEI 的 Acc-5 先把预测与标签都裁到 \([-2,2]\)、Acc-7 都裁到 \([-3,3]\)，再四舍五入到最近整数。评价采用上述分类与回归指标；人耳听测、MOS、CMOS、ABX 与听众统计属于听感质量评价的另行工作。主表以点估计呈现，重复运行方差或置信区间未随表报告，3 个随机种子用于敏感性与消融部分。

主结果点估计上，HCG-MoE 在 CMU-MOSI 取得 MAE 0.687、Corr 0.805、Acc-2 83.67/86.08、Acc-5 56.85、Acc-7 49.91、F1 83.49/85.81；在 CMU-MOSEI 为 MAE 0.520、Corr 0.776、Acc-2 83.95/86.42、Acc-5 55.91、Acc-7 54.54、F1 84.04/86.50；在 CH-SIMS 为 MAE 0.406、Corr 0.614、Acc-2 80.67、Acc-3 68.05、Acc-5 45.15、F1 80.78。对照论文所列基线，它在两个英文数据集的 MAE 最低、Acc-5 与 Acc-7 最高，CMU-MOSI 的 Corr 也最高；CH-SIMS 的六个报告指标均排第一。

这些结论有明确前提。按 Non0 口径，HCG-MoE 在两个英文数据集上 Acc-2 领先，F1 只在 CMU-MOSEI 排第一；按 Has0 口径，其他方法在两个英文数据集上的 Acc-2 与 F1 更高。因此“主表最优” 只在若干指标和特定零标签口径下成立，覆盖全部分类指标的结论需要逐项核对。表中比较为单次点估计，0.001 级差值宜结合重复运行方差判断统计显著性。

#### 细粒度混淆与错误方向

定量主表给出总体误差，混淆计数可进一步展示模型把哪些相邻情感等级混在一起。下面的四面板图从左到右、从上到下依次为 (a) DLF-MOSI、(b) HCG-MoE-MOSI、(c) DLF-MOSEI、(d) HCG-MoE-MOSEI 的七分类原始计数；同一数据集所在的一行两个面板共享颜色尺度，跨行颜色深浅仅作各自行内参考。四面板的行列标签均为 −3 到 3，主对角是正确分类计数。

![原论文 Figure 3：Raw seven-class confusion counts of DLF and HCG-MoE on CMU-MOSI and CMU-MOSEI.](/audio-research-portal/images/papers/2612.29280/figure-2-055d36f5ab5e1754.png)

*论文图 2：CMU-MOSI 与 CMU-MOSEI 七分类混淆计数：DLF 与 HCG-MoE 四面板对照（原论文 Figure 3）。*

> **来源文字校注：** 封存 source.txt 的双栏抽取把相邻 Figure 4（t-SNE）图注片段“Colors encode ground-truth sentiment”并排到 Figure 3 图注行；该句属于 Figure 4，不是 Figure 3 的说明。Figure 3 每一行是真实情感类别，颜色深浅表示该格混淆计数值（0 为近白、计数越大越深），同一行内颜色随计数改变，并非按真实情感类别编码颜色。

从计数看，面板 (a) 与 (b) 对应的 CMU-MOSI 测试集共 686 个样本，HCG-MoE 的主对角合计 339（339/686≈49.42%，与主表原文报告 Acc-7 49.91% 相差约 0.5 个百分点，原文未解释这两处数值口径差异，本文保留两个来源值而不互相替代），DLF 为 323；最大的单类改善出现在真实 −2 类，HCG-MoE 正确 98 个而 DLF 正确 82 个，同时该真实 −2 类被判为 −1 的计数从 49 降到 37。面板 (c) 与 (d) 对应的 CMU-MOSEI 测试集共 4,659 个样本，HCG-MoE 主对角合计 2,542，DLF 为 2,511；HCG-MoE 正确识别中性类 1,347 个、+2 类 173 个，比 DLF 分别多 24 个和 21 个，但把真实 −1 类判为中性的计数为 255，高于 DLF 的 221。两个模型在 CMU-MOSEI 的混淆图中，最左和最右预测列的计数均为 0，预测类别均落在 −2 到 +2。

#### 按阶贡献份额、消融与参数敏感性

份额分析的口径包含两个关键步骤：它先对每个样本内同一阶的 \(|c(S)|\) 取平均，再把 3 个阶的均值归一化到总和 1，最后跨运行报告均值 ± 标准差；这一口径与合并全部样本归一化、类别宏平均以及由绝对值判断符号的做法相区分。

| Dataset | 1st-order | 2nd-order | 3rd-order |
| --- | --- | --- | --- |
| CMU-MOSI | 56.2 ± 1.4 | 23.5 ± 0.8 | 20.3 ± 1.4 |
| CMU-MOSEI | 46.3 ± 0.2 | 27.3 ± 0.2 | 26.4 ± 0.1 |
| CH-SIMS | 55.8 ± 6.2 | 22.6 ± 3.5 | 21.6 ± 3.1 |

表中三行各自的一阶、二阶、三阶份额相加均为 100.0：CMU-MOSI 为 56.2 ± 1.4、23.5 ± 0.8、20.3 ± 1.4；CMU-MOSEI 为 46.3 ± 0.2、27.3 ± 0.2、26.4 ± 0.1；CH-SIMS 为 55.8 ± 6.2、22.6 ± 3.5、21.6 ± 3.1（单位 %，± 表示运行间标准差）。因此高阶项在 3 个数据集的合计份额分别为 43.8、53.7、44.2，只有 CMU-MOSEI 的高阶合计超过一阶；同时 CMU-MOSEI 的运行间波动最小，CH-SIMS 最大。这些数字描述校准贡献的绝对幅度；正负支持、因果强度或“越大的阶越重要” 的排序需要相应符号与验证证据。

消融在 CMU-MOSI 上以点估计报告，方差与置信区间未附。相对完整模型 MAE 0.687、Corr 0.805，去掉 ICR 为 0.698/0.795，用成对均值替换成对构造为 0.699/0.796，共享一套专家为 0.695/0.801，去掉专家路由的共享回归器为 0.696/0.800，直接对原始红利求和为 0.700/0.796，用无约束多层感知器（MLP）取代 SDC 为 0.704/0.796；去除 \(L_{game}\)、\(L_{coal}\) 或两者都去除时 MAE 分别为 0.697、0.696、0.697，Corr 为 0.800、0.799、0.795。所有展示变体的 MAE 都高于完整模型、Corr 都更低；无约束 MLP 的 MAE 最大，且 Acc-5 在 SDC 变体中最低。

参数敏感性使用 3 个随机种子。下面的六面板图给出 CMU-MOSI 上 \(\lambda_{game}\)、\(\lambda_{coal}\)、\(\delta\) 与 \(K_1\)、\(K_2\)、\(K_3\) 3 个专家数扫描的 MAE 和 F1；左轴 MAE↓，右轴 F1↑，蓝圆为 MAE，橙方为 F1，误差棒是标准差。

![原论文 Figure A1：Figure A1 CMU-MOSI sensitivity of MAE and F1 to loss and calibration settings (top) and expert…](/audio-research-portal/images/papers/2612.29280/figure-5-b85b493ee0b20821.png)

> **图片来源：** 原论文 PDF 第 14 页（含图 A1）

*论文图 5：CMU-MOSI 上损失权重、校准上限与各阶专家数的 MAE/F1 敏感性（原论文 Figure A1）。*

图中面板 (a)、(b)、(c) 分别显示 CMU-MOSI 上 \(\lambda_{game}=0.3\)、\(\lambda_{coal}=0.2\)、\(\delta=0.3\) 时 MAE 均值最低，面板 (d)、(e)、(f) 分别在 \(K_1=2\)、\(K_2=3\)、\(K_3=2\) 取得最低 MAE；相邻设置的误差棒多有重叠，一次扫描的点估计适合作为趋势参考。CH-SIMS 的 \(K_3\) 扫描中，单个三模态专家 MAE 最低、两个三模态专家 F1 最高，论文采用 \(K_3=2\)。CMU-MOSEI 上，\(\lambda_{game}\) 从 0.1 增至 0.9 时平均 MAE 从 0.5280 升到 0.5301，\(K_2\) 从 2 到 5 的 MAE 跨度约 0.0005，且 5 个专家 MAE 最低而论文采用 3。这些细节展示了敏感性分析中的非胜出项与工程取舍，解读时应同时报告指标分歧。

### 可识别的联盟残差、复现条件与部署边界

#### 模型解释与时间定位的边界

首先，Harsanyi 红利属于对已学联盟值函数的代数残差；句子情感成因的因果识别需要独立设计。论文允许不同联盟共享情感信息或提供相反证据，训练约束保持开放；某个成对红利很大，只说明在该网络的值函数中，这对模态承担了超出单模态的剩余，其现实交互含义需要外部干预验证。学习目标和特征提取都会影响红利分配，若要作科学结论，需要外部分析或干预验证。

其次，时间证据的定性展示与时间归因相区分。样例分析把高亮区间与特征强度并列，但附录明确指出橙色区间由情感词典和特征幅度选取，该高亮对应情感词典与特征幅度，逐时刻模型归因需要单独证据。模型整体输出一个句子级分数，监督和责任颗粒度为句子级。论文也把“为短语估计联盟值、判断语调或表情何时强化或缓和词义” 列为未来工作。因此，当前方法面向一个样本内各阶模态证据的相对贡献；语音事件定位、说话人分离或时序定位需要另行建模与标注，这里的输出结构围绕模态联盟，说话人分离标注也属独立任务。

从执行顺序看，模型先为七个非空联盟构造表示，再按联盟阶数分别送入对应路由器与专家库，得到各联盟值；随后按联盟大小递增做 Möbius 递归，逐项减去所有真子集的红利。得到原始红利后，SDC 用正、负两个 ReLU 分支区分符号，并让同一阶联盟共享校准网络，依据当前联盟表示、全模态上下文、原始红利及联盟和阶数嵌入产生正负比例因子。比例因子在 \(1+\delta\tanh(\cdot)\) 形式下保持正值，故只缩放幅度、保持符号；零红利仍贡献零。最终预测由基线加各联盟校准项组成。由于各联盟项可能相互抵消，较大的绝对幅度与对最终分数的净支持属于不同信息。

#### 复现与部署前提

复现条件方面，作者代码仓库当前可用且已公开，项目说明列出了安装、推理和微调能力与入口。预训练权重下载、数据再分发许可与完整复现脚本属于原文待明确信息。项目说明可读、权重文件可取得与系统可端到端运行分属 3 个验证层次，需要分别核对。训练依赖 BERT 微调、librosa 与 OpenFace 特征、固定数据划分和作者给出的超参网格；音频采样率、帧长、步长、码率、路由器 softmax 温度与池化细节在原文中属待披露项，复现时应逐项登记。若要迁移到其它语言或音频任务，需要重新核对标签尺度、切点规则、零类处理和特征前端。

部署验证需补充新的测量：模型按整段输入执行单次前向，在线流式缓存与前瞻窗口属于另一类系统能力；实时因子（RTF）、显存和延迟在原文中属待披露项。统计层面，主结果以点估计呈现，消融覆盖 CMU-MOSI，敏感性使用 3 个随机种子。对入门研究者，这篇论文最值得借鉴的是先定义可比较的联盟值、保留阶别残差，再让上下文只调节幅度而不改写符号；代价是 7 个联盟的估计、三套专家和校准网络带来额外计算与监督设计，而这些成本在该文中尚未用参数量、时延或跨任务实验量化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率/步长、码率、前瞻延迟或实时因子（RTF）；声学特征由 librosa 提取为未对齐序列，CMU-MOSI、CMU-MOSEI、CH-SIMS 的声学特征维度为 5、74、33。
- **训练与评测数据**：CMU-MOSI 2,199 个样本（训练/验证/测试 1,284/229/686）；CMU-MOSEI 22,856 个样本（16,326/1,871/4,659）；CH-SIMS 2,281 个样本（1,368/456/457）；均为未对齐多模态输入，语言依次为英语、英语、中文。
- **算力与训练耗时**：训练使用 NVIDIA RTX 3090；原文未报告显卡数量与总训练时长；优化器为 AdamW，最多 100 个训练轮次，批大小 64。
- **核心超参数与配置**：AdamW；最多 100 个训练轮次，批大小 64，权重衰减 1×10⁻⁴；BERT 学习率 2×10⁻⁵，其他参数 1×10⁻⁴；隐藏维度 128，随机失活率 0.3；α1=0.5、α2=1；δ=0.3；K1/K2/K3=2/3/2；λgame/λcoal 在 CMU-MOSI、CMU-MOSEI、CH-SIMS 分别为 0.3/0.2、0.5/0.6、0.5/0.5。
- **推理速度与部署开销**：原文未报告参数量、实时因子（RTF）、显存或流式时延；推理一次前向完成三模态编码、7 个联盟表示、按阶专家估计、Möbius 分解与 SDC 求和，输出样本级分数。
- **开源产物与协议状态**：作者代码仓库 <https://github.com/lz0513/HCG-MoE> 当前可访问，README 覆盖安装、推理与微调；原文未明确是否提供预训练权重、数据再分发许可、在线演示或完整复现脚本。
- **附录与补充材料要点**：所给材料可见附录 A 至 D：附录 A 给样本数、划分、特征维度和超参网格；附录 B 证明 SDC 符号保持与偏差上界；附录 C 报告 3 个随机种子（1111、1112、1113）的敏感性；附录 D 给两例 CMU-MOSI 定性案例。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.29280v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：为七个非空联盟分别估计值并用 Möbius 反演保留逐联盟红利，公式定义与重建关系完整。

- 核心优势：在三个公开基准上对照强基线，CH-SIMS 六项指标列第一，并给出 CMU-MOSI 与 CMU-MOSEI 的多项小幅领先及明确落后项。

- 核心优势：提供 w/o ICR、MeanPair、Shared-MoE、Sum 等直接消融，显示各替换在当前设置下均使报告指标退化。

- 主要短板：在 CMU-MOSI 和 CMU-MOSEI 的 Has0 Acc-2/F1 以及 MOSEI Pearson 相关上有基线超过正式模型，且多数领先幅度很小、主表无重复方差或显著性检验。

- 主要短板：组件消融仅在 CMU-MOSI 报告，敏感性扫描的 K2=5 或 λcoal=0.7 与发布配置不同，不能证明全部数据集采用唯一最优配置。

- 主要短板：解释性仅依赖 t-SNE 和评测后挑选的案例，没有人工判断、扰动干预或量化忠实度验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
