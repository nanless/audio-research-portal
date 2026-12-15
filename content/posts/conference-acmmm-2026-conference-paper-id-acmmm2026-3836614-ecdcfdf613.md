---
title: "Missing-Token Prompted Reliability-Aware Fusion for Robust Polyglot Speaker Identification"
date: 2026-12-14
draft: false
description: "针对多语缺脸说话人辨认，MRAF 用可学习缺失令牌统一建模与可靠度加权双向融合，在完整条件下达到 100% 并在缺脸保持竞争性，代价是采样平衡与小幅增量。"
tags: ["知识蒸馏", "多模态学习", "提示学习", "说话人识别"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "缺失令牌提示与可靠度加权融合支撑多语说话人辨认"
paper_digest_original_title: "Missing-Token Prompted Reliability-Aware Fusion for Robust Polyglot Speaker Identification"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836614"
paper_digest_workbench_source_sha256: "3c2d961cc1a0ed2ee59bf11de20b22b451c85f4715150f04dd8d08be4ad7bb10"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836614"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.12495v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "说话人识别"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多语缺脸说话人辨认，MRAF 用可学习缺失令牌统一建模与可靠度加权双向融合，在完整条件下达到 100% 并在缺脸保持竞争性，代价是采样平衡与小幅增量。"
paper_digest_reader_sections: [{"heading":"多语缺脸为何让固定融合失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"缺失令牌、可靠度加权与双向融合的全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"令牌嵌入与可靠度交叉注意的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多分支监督、单向蒸馏与采样平衡","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议、主结果与融合方式对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"缺失表示与采样比例的代价权衡","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、失效情形与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hefei University of Technology, Hefei, China"],"name":"Peng Jia"},{"affiliations":["Hefei University of Technology, Hefei, China"],"name":"Li Dai"},{"affiliations":["Hefei University of Technology, Hefei, China"],"name":"Jia Li"},{"affiliations":["Intelligent Interconnected Systems, Laboratory of Anhui Province, Hefei University of Technology, Hefei, China"],"name":"Zhenzhen Hu"},{"affiliations":["Hefei University of Technology, Hefei, China"],"name":"Ye Zhao"},{"affiliations":["Hefei University of Technology, Hefei, China"],"name":"Richang Hong"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"354dcb5a8f82ff1509a1f15d9845d5632315f2d87729fab3a1ab2901a46dc79d","url":"/audio-research-portal/client/papers/2026-12-14/conference-ecdcfdf613f5932505a2ee06/citation.bib"},"citation.json":{"sha256":"d2500fc42431bb239a023791e9190569982634d05f2d6fdac1214b759dcb92e0","url":"/audio-research-portal/client/papers/2026-12-14/conference-ecdcfdf613f5932505a2ee06/citation.json"},"citation.ris":{"sha256":"9fcdaf040f1096f464e3fb2456a3fa437084218ae1a658f1c978d41d69c1ac4c","url":"/audio-research-portal/client/papers/2026-12-14/conference-ecdcfdf613f5932505a2ee06/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ef34398692f4a3e96705f97bb6ec22972f00aaf91ddc5cb8fea58d75edcac3d0","url":"/audio-research-portal/client/papers/2026-12-14/conference-ecdcfdf613f5932505a2ee06/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836614"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836614"
paper_digest_conference_doi: "10.1145/3767308.3836614"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836614"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.12495v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "676cc4d46d2d9a9bf05fdd0ae3bb320c5ffcce99fe34dd9093fe388da6ac8b89"
paper_digest_api_reader_plan_sha256: "5f006e3b31559abd250ad2ccc4dbd4dc29a08019be306ce2c0e1ae5aa7eb20f9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7818de11c81abef9d43a8856e92836f1e404ffe780f3c4aaf209d305ed3c29d1"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "737ff3f169e5135d1560fa2b94b3d52521f7ac9338ea0207b4bf90d057401b08"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "032e2e8e1e4c1bf833fad8a1265a78fa2c7b1aa8275fc51724d9c88b1abc877a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8c25932c8f1f196f6f811fe8b53ff6d8b76db5b71eb063d20198c701d3b182dc"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.prompt-learning","label":"提示学习"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 缺失令牌提示与可靠度加权融合支撑多语说话人辨认

> 英文题目：*Missing-Token Prompted Reliability-Aware Fusion for Robust Polyglot Speaker Identification*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836614`
> DOI：`10.1145/3767308.3836614`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836614) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.12495v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Peng Jia：Hefei University of Technology, Hefei, China
- Li Dai：Hefei University of Technology, Hefei, China
- Jia Li：Hefei University of Technology, Hefei, China
- Zhenzhen Hu：Intelligent Interconnected Systems, Laboratory of Anhui Province, Hefei University of Technology, Hefei, China
- Ye Zhao：Hefei University of Technology, Hefei, China
- Richang Hong：Hefei University of Technology, Hefei, China

## 📌 核心摘要

**问题与瓶颈：** 多语种说话人辨识指在多种语言语音下判定封闭说话人集合中的身份，本文输入为预提取的人脸特征与语音特征，输出为说话人标签，须同时应对完整视听输入、缺脸单音频输入，以及语内与跨语言测试。现有固定融合假设双模态始终可靠，当人脸因遮挡或检测失败缺失时以全零向量填充，会引入与真实人脸分布不一致的人工模式。语音侧受噪声、信道与短语音影响，而跨语言时发音与语音学差异会与说话人判别线索纠缠，即使 ECAPA-TDNN 等强音频骨干也难以泛化，导致缺脸与跨语言条件下性能骤降。

**核心思路与方法架构：** 与最接近的固定加权或单向融合基线相比，MRAF 保留 FaceNet 与 ECAPA-TDNN 预提取特征与 Transformer 编码主干，增量在于以可学习缺失标记（learnable missing token，用于在同一标记空间内表征人脸缺失状态的可训练向量）替代零填充，并以可靠性加权双向交叉注意力调节融合。沿一条样本看，完整时人脸特征 \(x_f\) 与音频特征 \(x_a\) 各经线性投影变为 \(K\) 个隐标记并加入位置编码，再经 \(L\) 层 Transformer 编码后均值池化为 512 维人脸嵌入 \(e_f\) 与音频嵌入 \(e_a\)。缺脸时 \(x_f = 0\) 处改用 \(m_f\) 进入同一通路。轻量多层感知机以 Sigmoid 输出可靠性分数 \(r_f\) 与 \(r_a\) 并归一化为权重 \(w_f\) 与 \(w_a\)，缺脸时 \(r_f\) 置零。加权后的标记序列经双向交叉注意力交互并均值融合为 \(e_c\)，训练时人脸、音频与融合三头联合监督，推理时仅用融合头经 arg max 输出预测，以此在统一标记空间内压制不可靠线索。

**关键实验与核心代价：** 在官方 POLY-SIM 2026 测试集上以 Top-1 准确率衡量，越高越好。在 P3 语内完整模态上，MRAF 为 1.00000，高于官方基线 mmosc 的 0.98817。在 P4 语内缺脸设置上，MRAF 为 0.98948，高于 mmosc 的 0.52531。在 P5 跨语言完整模态上，MRAF 为 1.00000，高于 mmosc 的 0.98275，并与第一名 Ayoub ELKHOUZARI 的 1.00000 持平。在 P6 跨语言缺脸设置上，MRAF 表格值为 0.99322，高于 mmosc 的 0.43869，但低于第一名的 0.99938。四项平均值上，MRAF 为 0.99568，高于 mmosc 的 0.73373，但低于第一名的 0.99886。消融显示交叉注意力平均 0.9957，高于线性融合的 0.8693，可学习标记在 P6 为 0.9932，高于零填充的 0.9901。代价是缺脸仍低于完整模态，且音频单模态采样概率过大时完整模态性能回落，最优平衡在 \(p_a = 0.2\) 与 \(p_{av} = 0.8\) 处，原文未披露训练时长与推理时延。

**适用边界与深读导览：** 结论成立前提是仅用英语训练划分训练的封闭集辨识、使用官方预提取特征且评测限于 MAV-Celeb 的 YouTube 域英语与乌尔都语，未覆盖开放集、强噪声、低质人脸与其他语言，也未验证实时部署。值得细查的是缺失标记如何改变可靠性分数与双向注意的权重分配，以及蒸馏与采样比在多大程度上各自支撑了缺脸推理，原文正文 P6 为 0.99320 与表格 0.99322 不一致，原文如此报告，存在字面算术出入，原文未解释，此处以表格值为准。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/MSA-LMC/MRAF> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多语缺脸为何让固定融合失效

多语说话人辨认要回答的是给定一段语音和一张人脸，当前说话者究竟是闭集中 \(C\) 位说话人中的哪一位。每个样本用脸部向量 \(x_{f}\) 与音频向量 \(x_{a}\) 表示，同时带有语言域 \(l\) ，目标是输出说话人标签 \(y\) 。模型学习统一的预测函数，对完整脸部加音频输入与仅音频输入都用同一套参数给出 \(\hat{y}\) ，\(\hat{y}\) 取后验概率最大的一类。这里不是标注谁在何时说话的分离任务，而是一段判一个身份的分类任务，也不是跨模态检索排序，而是融合后直接分类。

现实中的困难来自两端。视觉端可能因遮挡、检测失败或对齐质量差而缺失，声学端可能受噪声、信道失真或语音过短影响，固定权重融合默认双模态都可靠，因而在质量起伏时失效。跨语言进一步加剧困难，说话人判别性声学模式会与发音和语言相关变化缠绕，即使 ECAPA-TDNN 这类较强音频骨干也难以完全泛化。POLY-SIM 2026 把上述困难收拢为四个评测条件，要求同一模型在有脸与无脸、语内与跨语言下都保持可靠。

为一次看清训练与四个推理条件如何组合语言与模态缺失，先看任务设置示意。它把训练放在顶部，把四个推理按语内与跨语言、完整与缺失分成四格，用不同颜色波形区分英语与乌尔都语，用虚线人像加禁止符号表示人脸缺失，箭头标明从输入到模型的流向。这种并置让语内与跨语言、完整与缺脸的正交划分一目了然，也为后文 P3 至 P6 的代号建立直观对应。

[![原论文 Figure 1：Task settings of the POLY-SIM 2026 Challenge, covering multimodal, missing-face, and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-1.png)

*论文图 1：任务设置示意：顶部英语训练对照四格推理，区分语内跨语言与完整缺脸条件（原论文 Figure 1）。*

顶部训练格为脸部照片加英语语音绿色波形送入模型输出说话人图标。下排左侧 P3 为语内完整，脸部照片加英语语音紫色波形。右侧 P4 为语内缺脸，虚线人像加禁止符号加英语语音。下排左侧 P5 为跨语言完整，脸部照片加乌尔都语粉色波形。右侧 P6 为跨语言缺脸，虚线人像加禁止符号加乌尔都语。训练只用英语，推理引入乌尔都语。缺脸在数值上对应 \(x_{f} = 0\) ，此时模型须用替代表示维持同一条令牌通路。最终得分是四个任务准确率的算术平均，属于宏平均，不是把全部样本混在一起算一次的按样本合并。

### 缺失令牌、可靠度加权与双向融合的全景

MRAF 由 3 段组成，分别是缺失令牌提示的模态嵌入、可靠度感知的交叉注意力融合与多分支分类。预提取的脸部特征 \(x_{f}\) 与音频特征 \(x_{a}\) 先被投影成各自的令牌序列，缺失时脸部侧用可学习缺失令牌 \(m_{f}\) 占位。两路序列各经变换编码得到 512 维的脸部嵌入 \(e_{f}\) 与音频嵌入 \(e_{a}\) ，再经可靠度加权与双向交叉注意得到融合嵌入 \(e_{c}\) 。三个分类头分别输出脸部、音频与融合的对数几率 \(z_{f}\) 、\(z_{a}\) 与 \(z_{c}\) ，推理时只用融合头给出最终预测。

为跟踪两个向量如何从分开投影走向加权融合与三个分类头，先看总体架构。它从左到右依次展示输入、特征提取、嵌入、融合、分类头，并在底部并列 3 种训练目标，箭头标明张量流向与蒸馏方向。这种左右分栏让起点是向量、终点是身份标签的完整流水线一次呈现，也标清了训练多头与推理单头的分工位置。

[![原论文 Figure 2：Overall architecture of MRAF.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-2.png)

*论文图 2：总体架构：缺失令牌嵌入、可靠度加权双向融合与三头监督汇合为最终预测（原论文 Figure 2）。*

左侧输入格为脸部照片与绿色语音波形，中部特征提取给出 \(x_{f}\) 与 \(x_{a}\) 。嵌入区顶部用是否缺脸的分支决定用 \(m_{f}\) 还是 \(x_{f}\) ，随后经线性投影、位置编码与 \(L\) 层变换编码。融合区用多层感知机估计可靠度分数 \(r_{f}\) 与 \(r_{a}\) 并归一化为权重 \(w_{f}\) 与 \(w_{a}\) ，加权后的嵌入经双向交叉注意汇合。右侧分类头区为脸部分类器、融合分类器与音频分类器，指向最终说话人预测。底部训练目标区并列交叉熵损失、从完整音视频预测向仅音频预测的蒸馏与施加于融合嵌入的中心损失。

这条通路的关键是统一令牌空间与按样本加权。完整与缺失输入走同一投影与编码流程，区别只在脸部侧起点是真实特征还是缺失令牌。可靠度按样本估计，不是全局固定系数。训练时三个分支都参与监督，推理时只保留融合分支，这种训练多头、推理单头的分工降低了部署时的分支开销，但原文未披露延迟、吞吐与显存等部署数字。

### 令牌嵌入与可靠度交叉注意的分工

嵌入阶段把每个模态的预提取向量转换为统一的令牌序列。输入特征 \(x_{m}\) 经矩阵 \(W_{m}\) 与偏置 \(b_{m}\) 投影并重排为 \(T_{m}\)，再叠加位置嵌入 \(P_{m}\) 得到形状为 \(K \times d\) 的序列。序列经过 \(L\) 层变换编码，每层包含多头自注意、残差连接加层归一化以及逐点前馈网络，其中自注意先分头计算缩放点积再拼接投影，前馈由两次线性变换加 ReLU 构成，层间令牌数 \(K\) 保持不变。最后对 \(K\) 个令牌做均值池化，再经层归一化与单位范数归一化得到 512 维嵌入 \(e_{m}\)。\(K\) 与 \(d\) 的具体取值原文未披露，只能确认起点是向量而终点是 512 维，且中间保持令牌数不变。该路径对脸部与音频对称设置，区别仅在于缺失时是否启用可学习令牌。

#### 令牌投影与缺失表示

缺脸处理发生在投影之前，规则以是否等于零向量为界。当 \(x_{f} = 0\) 时以可学习向量 \(m_{f}\) 代替，否则沿用原始 \(x_{f}\)。\(m_{f}\) 与真实脸部特征共享同一令牌空间并随训练更新，是对缺失视觉状态的可训练表示。相比固定补零，该设计不引入与真实脸部嵌入分布明显脱节的人工模式，也为后续可靠度估计与交叉注意提供更有信息量的占位输入。相等时的动作是明确的，等于零即判定缺失并切换分支，不存在阈值附近的模糊区间。这种统一令牌空间让完整与缺失输入走同一条编码路径。

#### 可靠度加权与双向交互

融合阶段先估计各模态的可靠程度。两个轻量多层感知机分别从 \(e_{f}\) 与 \(e_{a}\) 输出标量，再经 Sigmoid 函数压缩到 0 到 1 之间，得到 \(r_{f}\) 与 \(r_{a}\)。两者归一化为 \(w_{f}\) 与 \(w_{a}\)，分母加入极小常数 \(\epsilon\) 以保证数值稳定，归一化后两权重之和接近 1，便于直接比较相对可靠度。缺脸时脸部可靠度置零，促使权重偏向音频。权重直接乘到编码后的令牌序列 \(H_{f}\) 与 \(H_{a}\) 上，得到加权序列，先按可靠度缩放贡献，再做细粒度交互，可靠模态主导而不可靠模态被抑制。该一步运算只做标量加权，不改变序列长度与维度。

加权序列通过双向交叉注意完成融合，使每一模态都能以另一模态为键值做注意。两路注意输出经残差连接与层归一化后分别池化再取平均，得到融合嵌入 \(e_{c}\) 并送入融合分类器，该平均聚合保留双向互补信息而非单向映射。可靠度只解决权重分配，而令牌级注意解决细粒度对应，两者分工不同且先后衔接。推理时以融合头作为主要预测头输出最终说话人编号，训练时的脸部头与音频头仅起辅助监督作用，方向不可倒置。检索与融合在此分开，本文只做融合判别而不做跨库检索排序。

### 多分支监督、单向蒸馏与采样平衡

训练用三项互补目标协同优化判别性与稳健性。三个分类头对 \(e_{f}\)、\(e_{a}\) 与 \(e_{c}\) 输出对数几率，分别与真实说话人编号计算交叉熵，再按 \(\lambda_{f} = 1.0\)、\(\lambda_{a} = 1.0\) 与 \(\lambda_{c} = 1.0\) 加权求和。脸部与音频分支提供辅助监督，融合分支是主要预测分支。这种多分支监督让单模态嵌入本身保持判别性，避免融合层掩盖某一模态的退化，梯度同时流向投影、编码器、融合与分类头。该设计让推理方向保持单一，即始终经由融合头判定，而训练目标同时约束 3 条路径。三者分工不同，分类损失负责说话人可分性，仅音频知识蒸馏负责完整到缺失的一致性，中心损失负责类内紧致性，搭配原因在于单一分类损失难以兼顾缺脸鲁棒性，新增作用是让融合嵌入同时具有判别力与稳定性。

#### 蒸馏方向与平滑程度

为缩小多模态训练与缺脸推理的差距，完整音视频的融合对数几率做教师，仅音频的融合对数几率做学生，用温度 \(T = 2.0\) 软化后的分布计算散度，再乘 \(T\) 的平方并按权重 0.2 加权。温度的数值与权重原文明确给出，不按惯例补充其他取值。该蒸馏方向是从完整向缺失单向传递，不可倒置，也不是在训练时间方向上反向生成波形，而是让缺失输入的预测向完整输入的预测看齐。该一步运算只改变软目标的平滑程度，不改变类别数与推理时的硬判定规则。该一步先以温度软化教师与学生的分布，再求散度并放大，以保持梯度量级稳定。温度取 2.0 时分布比硬目标更平滑，既保留教师的类别相对关系，又避免过度平滑淹没主类别，下游作用是让缺脸推理继承完整输入的判别知识。蒸馏不检索外部样本，只约束同一说话人在两种输入下的融合表示一致，与融合步骤分工不同。

#### 中心约束与采样衔接

中心损失施加于融合嵌入 \(e_{c}\)，拉近同说话人样本与各自类中心的距离，权重为 0.1。三项相加为总目标，预提取的 FaceNet 脸部嵌入与 ECAPA-TDNN 音频嵌入视为固定特征来源，原文未披露其是否参与微调。中心约束只作用于融合嵌入，不直接约束单模态嵌入，与多分支分类损失形成互补。该损失鼓励同说话人融合表示向各自类中心靠拢，有助于在跨语言发音变化下保持类内紧致，权重过大可能压缩类间距离，因此原文取 0.1 以平衡判别与紧致。

训练时按概率混合两种前向模式，完整音视频概率 \(p_{av} = 0.8\)，仅音频概率 \(p_{a} = 0.2\)，且满足 \(p_{av} = 1 - p_{a}\)。优化器为 Adam，学习率 \(1 \times 10^{-4}\)，批大小 64，嵌入维度 512，丢弃率 0.1，在单张 NVIDIA RTX 4090 GPU 上训练。\(p_{a} = 0.2\) 是后续消融证实的平衡点，过大反而削弱对视觉线索的利用。推理时仍以融合头输出最终结果，与训练目标中的多头求和分工不同。该采样是训练阶段按比例混合两种前向，概率与权重均无量纲，不硬加百分号，比较符与单位在复现时保持一致。

### 评测协议、主结果与融合方式对照

评测基于 MAV-Celeb 在 POLY-SIM 2026 挑战下的划分，只用英语训练划分训练，乌尔都语划分留作跨语言评测。P3 与 P5 用完整音视频输入，P4 与 P6 用缺脸的仅音频输入。P3 与 P4 为语内，P5 与 P6 为跨语言。每个条件报告 Top-1 准确率，最终得分为四个任务的平均，属于宏平均，不是把 4 个条件的样本混在一起算一次。这一口径决定了缺脸条件的权重与完整条件相等，样本量差异不影响权重。

先看数据集规模与划分，它决定了训练只见英语、测试须泛化到乌尔都语的前提，也为理解跨语言难度的来源提供样本量背景。

| Language | Videos (Train / Val / Test) | Samples (Train / Val / Test) |
| --- | --- | --- |
| English | 262 / 70 / 70 | 4039 / 1290 / 1521 |
| Urdu | 415 / 70 / 70 | 9304 / 1779 / 1623 |

英语训练视频 262 个，验证 70 个，测试 70 个，对应样本 4,039 个、1,290 个与 1,521 个。乌尔都语训练视频 415 个，验证 70 个，测试 70 个，对应样本 9,304 个、1,779 个与 1,623 个。脚注明确只用英语训练划分训练，乌尔都语仅用于跨语言评测，因此 P5 与 P6 是真正的语言外推，不是语内划分。这一前提是后文把跨语言缺脸视为最难条件的依据。

#### 完整与缺脸的主结果

官方决赛中 MRAF 平均准确率 0.99568 ，排名第 2。完整条件下 P3 为 1.00000 ，P5 为 1.00000 ，其中 P3 为最佳，P5 为并列最佳。缺脸条件下 P4 为 0.98948 ，P6 为 0.99320 ，保持竞争性但低于完整条件。官方基线平均 0.73373 ，MRAF 将其提升至 0.99568 ，其中 P4 提升 0.46417 ，P6 提升 0.55451 。差距主要来自视觉身份线索缺失后仅靠音频易受发音、声学条件与跨语言偏移影响。这一节未报告人工听测与神经代理分数，也未给出方差与置信区间，跨语言缺脸仍是短板。

再看融合方式消融，它在同一划分下比较固定加权与注意力交互的差异，隔离的是融合机制本身的贡献。

| Fusion Method | P3 | P4 | P5 | P6 | Avg. |
| --- | --- | --- | --- | --- | --- |
| Linear | 0.8974 | 0.9020 | 0.8349 | 0.8429 | 0.8693 |
| Gated | 0.8679 | 0.8527 | 0.8681 | 0.8644 | 0.8633 |
| LSTM | 0.9987 | 0.9882 | 0.9975 | 0.9895 | 0.9935 |
| Cross-attention | 1.0000 | 0.9895 | 1.0000 | 0.9932 | 0.9957 |

线性融合平均 0.8693 ，门控融合平均 0.8633 ，长短期记忆网络融合平均 0.9935 ，交叉注意力平均 0.9957 。交叉注意力在 P3 为 1.0000 ，P4 为 0.9895 ，P5 为 1.0000 ，P6 为 0.9932 ，四项均高于线性与门控，比长短期记忆网络高 0.0022 。优势在缺脸的 P4 与 P6 更明显，说明令牌级双向交互比固定或单级权重更能抑制不可靠模态，但对长短期记忆网络的领先幅度很小。

### 缺失表示与采样比例的代价权衡

缺失处理消融比较 4 种占位策略，隔离的是缺脸起点表示的差异，其余融合与训练保持一致。补零是最简单的对照，音频补全与记忆库选择试图给出更有信息量的替代，可学习令牌则提供随训练更新的占位向量。这一组对照能说明分布差距与启发式误差各自带来多少损失。

| Method | P3 | P4 | P5 | P6 | Avg. |
| --- | --- | --- | --- | --- | --- |
| Zero filling | 0.9993 | 0.9882 | 0.9982 | 0.9901 | 0.9940 |
| Audio completion | 0.9993 | 0.9895 | 0.9975 | 0.9895 | 0.9940 |
| Memory bank | 0.9993 | 0.9895 | 0.9982 | 0.9914 | 0.9946 |
| Learnable token | 1.0000 | 0.9895 | 1.0000 | 0.9932 | 0.9957 |

补零平均 0.9940 ，其中 P3 为 0.9993 ，P4 为 0.9882 ，P5 为 0.9982 ，P6 为 0.9901 。音频补全平均 0.9940 ，记忆库选择平均 0.9946 ，可学习令牌平均 0.9957 ，其中 P3 为 1.0000 ，P4 为 0.9895 ，P5 为 1.0000 ，P6 为 0.9932 。可学习令牌在 P6 上比补零高 0.0031 ，说明可训练占位比启发式重建或检索更稳定，但 P4 上与音频补全和记忆库的差距较小，增量有限，未形成全面拉开。

#### 训练采样比例的峰值与两侧下降

为理解训练时混入多少仅音频样本最合适，先看采样比例曲线。它以仅音频采样概率 \(p_{a}\) 为横轴，纵轴为准确率，分三个子图展示完整、缺脸与平均的变化，灰色虚线标出 \(p_{a} = 0.2\) 。横轴从 0.0 到 0.9 覆盖从不模拟缺失到大幅模拟缺失，纵轴为准确率，子图 (a) 为完整，子图 (b) 为缺脸，子图 (c) 为平均。

[![原论文 Figure 3：Effect of the sampling ratio between full-modality and audio-only training samples.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e238333c5819/figure-3.png)

*论文图 3：采样比例影响：完整、缺脸与平均准确率随仅音频概率变化的三个子图（原论文 Figure 3）。*

子图 (a) 完整条件下绿色圆形 P3 曲线在 \(p_{a} = 0.0\) 到 0.3 保持 1.0000 ，随后随 \(p_{a}\) 增大下降，\(p_{a} = 0.9\) 端最低。红色方形 P5 曲线在 \(p_{a} = 0.2\) 处升至 1.0000 ，为该曲线极值。子图 (b) 缺脸条件下蓝色圆形 P4 与橙色方形 P6 曲线均在 \(p_{a} = 0.2\) 附近取得峰值，过大 \(p_{a}\) 反而下降，\(p_{a} = 0.9\) 端明显走低。子图 (c) 平均紫色曲线在 \(p_{a} = 0.2\) 处标红星取得最高，对应 \(p_{av} = 0.8\) ，两侧偏离均下降，说明 0.2 与 0.8 是利用视觉线索与适应缺失的平衡点。代价是双向的，仅用完整样本则缺脸鲁棒性不足，过多仅音频样本则削弱对视觉信息的利用。

### 假设边界、失效情形与复现前提

即使平均接近 1，方法仍可能在噪声语音、低质量人脸或脸部与音频不匹配时失效，可靠说话人线索被削弱后加权也难以挽回。更强的跨语言发音、音位模式或录制条件偏移可能超出当前英语训练加乌尔都语评测的验证范围，原文明确将其列为局限。当前验证未覆盖传感器完全失效以外的退化强度，也未给出失效样本的分布统计。按原文协议，仅英语训练划分用于训练，乌尔都语划分留作跨语言评测，该条件限定了结论的适用边界。评测覆盖 4 种设置，P3 为语内完整音视频，P4 为语内缺脸仅音频，P5 为跨语言完整音视频，P6 为跨语言缺脸仅音频，每种设置报告首位准确率，最终得分为四者平均，完整与缺失条件不可混用。失效多发生在可靠线索整体缺失时，此时加权也缺乏可强调的对象，跨语言偏移进一步放大音频敏感性，该边界与训练仅见英语的协议直接相关。

#### 选型差异与核对口径

工程选型上交叉注意力比线性与门控更强，但比长短期记忆网络仅高 0.0022，计算增量与收益需权衡。可学习令牌比补零在平均上高 0.0017，在 P6 上高 0.0031，属于小幅但稳定的改进。上述差值均在同一划分与同一指标下逐组核对，不把合并平均的趋势直接当作逐组结论。比较均在官方评测的 4 种设置下进行，完整与缺失条件不可混用。更换比较对象时差值须重算，多因素同变时不作单项归因。逐组看例外同样重要，平均最优不等于每组最优，须分清次数、构成占比与按参考量计算的率，分母变化可能使方向相反。按模型名核对参数量、冻结范围和耗时时，原文未披露除嵌入维度与训练硬件外的细节，不可猜补。

#### 复现配置与后续方向

复现须用挑战方提供的 FaceNet 脸部嵌入与 ECAPA-TDNN 音频嵌入，训练配置为 Adam、学习率 \(1 \times 10^{-4}\)、批大小 64、嵌入维度 512、丢弃率 0.1，采样概率 \(p_{av} = 0.8\) 与 \(p_{a} = 0.2\)，蒸馏温度 \(T = 2.0\)，分支权重均为 1.0，蒸馏权重为 0.2，中心损失权重为 0.1。原文未披露采样率、帧长与步长、码率与前瞻延迟，所给材料未见附录，延迟与显存无法复核。数据集为 MAV-Celeb，包含英语与乌尔都语说话人在无约束视频中的配对脸部图像与语音，每一样本标注说话人编号，涵盖视觉与音频的真实变化。按原表统计，英语视频为 262 / 70 / 70，样本为 4039 / 1290 / 1521，乌尔都语视频为 415 / 70 / 70，样本为 9304 / 1779 / 1623。

论文给出代码地址，当前可以访问，但所给材料未确认该仓库的维护归属与完整程度，是否齐备与可直接运行需以作者后续公布为准。计算在合肥工业大学高性能计算平台与单张 NVIDIA RTX 4090 GPU 上完成，资助信息见原文致谢。后续工作指向更一般的缺失模态设置与更强的语言无关说话人表示，部署前仍需在目标语言与采集条件下复测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、码率、通道数、前瞻延迟与 RTF ，输入为挑战方预提取的脸部嵌入与音频嵌入，融合后嵌入维度为 512 ，其余信号规格无法复核。
- **训练与评测数据**：训练与评测使用 MAV-Celeb 数据集，英语视频 262 个、70 个与 70 个对应样本 4,039 个、1,290 个与 1,521 个，乌尔都语视频 415 个、70 个与 70 个对应样本 9,304 个、1,779 个与 1,623 个，仅用英语训练划分训练，乌尔都语留作跨语言评测，评测条件为 P3 语内完整、P4 语内缺脸、P5 跨语言完整与 P6 跨语言缺脸。
- **算力与训练耗时**：全部实验在单张 NVIDIA RTX 4090 GPU 上训练与消融，原文致谢计算在合肥工业大学高性能计算平台完成，未披露多卡配置、训练步数与总耗时，推理硬件未单独说明。
- **核心超参数与配置**：优化器为 Adam ，学习率 1 × 10-4 ，批大小 64 ，嵌入维度 512 ，丢弃率 0.1 ，完整与仅音频采样概率分别为 0.8 与 0.2 ，分支权重均为 1.0 ，蒸馏温度 2.0 与权重 0.2 ，中心损失权重 0.1 。
- **推理速度与部署开销**：推理时仅用融合分类头给出最终预测，原文未披露 RTF 、延迟、吞吐与显存占用，参数量与计算量未单独列出，部署代价无法复核。
- **开源产物与协议状态**：论文正文给出代码地址，当前可以访问，但所给材料未确认该仓库的维护归属与完整程度，代码是否齐备、权重是否提供下载、系统是否可直接运行需以作者后续公布为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 P3 与 P5 完整模态均达 1.00000，超越官方基线 mmosc 并在 P3 列最高、P5 并列最高，交叉注意力平均 0.9957 明显高于线性融合 0.8693。

- 核心优势：以可学习缺失标记替代零填充并结合可靠性加权双向交叉注意力，在统一标记空间内先加权后交互以压制不可靠线索。

- 主要短板：平均 0.99568 与 P4 的 0.98948、P6 的 0.99322 均低于首名 0.99886、0.99803、0.99938，未实现全面最优须并列说明胜负。

- 主要短板：正文 P6 写作 0.99320 与表格 0.99322 不一致且 Table4 错位无法逐格核对，K、L、头数与训练步数缺失限制独立复现。

- 主要短板：蒸馏与中心损失缺独立消融只能报告含蒸馏整体与基线的联合差异，且失效分析无实测分解属推测未验证噪声泛化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
