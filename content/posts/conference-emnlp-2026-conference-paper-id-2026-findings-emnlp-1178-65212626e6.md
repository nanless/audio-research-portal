---
title: "Syn-Omni: Structured Specialization and Progressive Collaboration for Omnimodal Embeddings"
date: 2026-11-30
draft: false
description: "针对混合数据单一共享适配难以分离通用语义与模态特性的问题，Syn-Omni 以共享加四路正交专家与渐进协同路由实现结构化协作，在 81 个任务上 3B 总体 49.4% 与 7B 总体 51.6% 超越统一对照且音频视听增益最大，代价是专家分支不可合并带来约 17% 至 18% 的推理延迟增加。"
tags: ["对比学习", "LoRA", "音视频问答", "统一多模态检索"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构化专家分工与渐进协同的全模态嵌入"
paper_digest_original_title: "Syn-Omni: Structured Specialization and Progressive Collaboration for Omnimodal Embeddings"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1178"
paper_digest_workbench_source_sha256: "c67b3a33000dac4ab3c470f5fa1b71687c079941bab4f75dd9385f2da1402352"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1178/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1178.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "统一多模态检索"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对混合数据单一共享适配难以分离通用语义与模态特性的问题，Syn-Omni 以共享加四路正交专家与渐进协同路由实现结构化协作，在 81 个任务上 3B 总体 49.4% 与 7B 总体 51.6% 超越统一对照且音频视听增益最大，代价是专家分支不可合并带来约 17% 至 18% 的推理延迟增加。"
paper_digest_reader_sections: [{"heading":"共享语义与模态特性为何难以兼顾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Syn-Omni 总体框架与双路径协作总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"正交专家分解与协同边距如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"81 项任务评测协议与总体增益的统计前提","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"结构分解与路由策略的消融归因与超参敏感性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署代价假设边界与复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST","Sony Group Corporation"],"name":"Youngtaek Oh"},{"affiliations":["Sony Group Corporation"],"name":"Qiyu Wu"},{"affiliations":["Sony Group Corporation"],"name":"Hiromi Wakaki"},{"affiliations":["KAIST"],"name":"Junmo Kim"},{"affiliations":["Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "0b0fb8309fb4b0000c4d70f7472bdd0d8029af26b78035d5792986ac4ffc57ad"
paper_digest_sidecars: {"citation.bib":{"sha256":"935a5c139c2f2c85e499f4f92a2dd04b5fc27a94016f40ab642c9c12ecc59d7a","url":"/audio-research-portal/client/papers/2026-11-30/conference-65212626e6b31e7d95f9131e/citation.bib"},"citation.json":{"sha256":"5b574209cb7f9ba4876332d017f783d4ca7fb4e3d19d63faf2a811f83c80e69f","url":"/audio-research-portal/client/papers/2026-11-30/conference-65212626e6b31e7d95f9131e/citation.json"},"citation.ris":{"sha256":"01d3bcd97169ed576b15c768380f57c95cf0b2291380ed4760edb509eb203667","url":"/audio-research-portal/client/papers/2026-11-30/conference-65212626e6b31e7d95f9131e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b9d6fecd67e20e0ca203db5fd1998fc52d7e733dd6b0655798e64c9a6f21f192","url":"/audio-research-portal/client/papers/2026-11-30/conference-65212626e6b31e7d95f9131e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1178"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1178"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1178"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1178/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1178.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ab3ec93df38028f4f98928fc48193f44c0f0fc2c739ec14d933dd1b7e6ad44f6"
paper_digest_api_reader_plan_sha256: "52a26cf791d597272027857290efb8c085c1a556008c371bd407dace38261e5a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "32bf34a0f42a3b34b227cdb3bd3195ca17b0672d53239f1755b77e74cf2a5349"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ff7e1e5af7fcca3228078266434497f53d7940812afa4b0c0c3621809f8f96c4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "213ed9bd262378261fd8cae730031f93f3815f68ee4619d82e52402bbec1b9dd"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "78636170e4f5cbbd136222fd79358c5a93a4721c13a35af710312b8e9dd436f7"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"}]
paper_digest_primary_method: "LoRA"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 结构化专家分工与渐进协同的全模态嵌入

> 英文题目：*Syn-Omni: Structured Specialization and Progressive Collaboration for Omnimodal Embeddings*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1178`
> DOI：`10.18653/v1/2026.findings-emnlp.1178`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1178/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1178.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Youngtaek Oh：KAIST；Sony Group Corporation
- Qiyu Wu：Sony Group Corporation
- Hiromi Wakaki：Sony Group Corporation
- Junmo Kim：KAIST
- Yuki Mitsufuji：Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 全模态嵌入需要把文本、图像、视频、音频及其组合输入映射到同一向量空间，再以余弦相似度完成检索、分类与问答。现有主流路线在 Qwen-2.5-Omni 这类全模态大模型上只加一条共享低秩适配通路，并在混合数据上做对比学习，虽能学到统一空间，却缺少通用语义与模态特有特征在结构上的分离。若为每个模态独立训练模型，虽能保留模态特性，但会割裂跨模态交互，在组合型视听任务上泛化受限。根本困难在于异构模态既共享语义结构又有各自统计特性，单一参数空间难以同时维持统一基础与模态特化，激进融合还会压制弱模态的学习。

**核心思路与方法架构：** 与最接近的 Uni-Omni 基线只用秩为 16 的单一共享适配相比，Syn-Omni 保留秩为 8 的共享通路捕捉通用语义，另设文本、图像、视频、音频 4 路秩为 4 的模态专家通路，并以渐进式路由控制协作。以视频加音频输入为例，模态指示向量标示存在模态为 1 而缺席模态为 0，各编码器输出送入冻结主干，中间隐状态 h 同时经过共享增量与加权专家增量，输出为 \(y = W0 h + \Delta Wshr h + \sum wm \Delta Wm h\)。可学习路由器由 h 池化后经全连接层与 Sigmoid 函数生成软权重 \(vR\)，混合权重按 \(w(t) = (1 - \alpha t) vmod + \alpha t vR\) 随训练进度 t 经历隔离、余弦过渡与协同三阶段，预热比 \(twarm = 0.1\)，过渡比 \(tblend = 0.5\)。正交惩罚只约束输入侧矩阵 A 的方向余弦并对共享侧截断梯度，协同间隔损失要求现存模态权重高于缺席模态至少间隔 \(\gamma = 0.2\)，避免二元交叉熵把缺席专家压到零。联合目标 \(Ltotal = Lcon + \lambda ortho Lortho + \lambda SML LSML\) 以温度 \(\tau = 0.02\) 的 InfoNCE 为主，两项权重均为 0.2 并逐层平均，视觉与音频编码器冻结，仅适配大语言模型层。

**关键实验与核心代价：** 在 81 个任务组成的全模态基准上以命中率 Hit@1 为指标，3B 尺度总体 Uni-Omni 为 47.7 而 Syn-Omni 为 49.4，7B 尺度则从 50.7 变为 51.6，均高于对照基线。分模态看 3B 尺度图像从 66.8 变为 68.1，视频从 40.4 变为 40.5，音频从 43.1 变为 45.6，视听从 40.4 变为 43.4，增益集中在音频与视听组合任务，81 个任务配对 t 检验 p = 0.0044 与 p = 0.0189。消融显示共享加专家硬路由已达 48.7，加入渐进协同与间隔损失后达 49.0，再加正交惩罚达 49.4，证明收益来自结构分解与协同课程。代价方面 3B 在 VALOR-32k 视听输入上延迟从 300.3 ms 变为 354.6 ms，峰值显存从 9612 MB 变为 9676 MB，7B 延迟从 377.1 ms 变为 443.5 ms，峰值显存从 17672 MB 变为 17765 MB，专家通路无法合并是主因，评测均为自动排序指标，论文未提供可核对的人工听测或主观评分。

**适用边界与深读导览：** 结论成立前提是英文为主的多模态混合训练、Qwen-2.5-Omni 骨干、1 轮训练、视频均匀采样 8 帧与音频重采样 16 kHz，未覆盖实时查询编码与未见语言或强噪声部署，推理开销在延迟敏感场景最明显。若需复核正交解耦的余弦相似度热图可看第 4.3 节图 5，路由从隔离到协同的演化可看图 6 与图 8，完整 81 任务分数据集明细可查附录表 16 至表 19，训练混合分布可查附录图 7 与表 8 至表 11。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 共享语义与模态特性为何难以兼顾

全模态嵌入需要把文本、图像、视频与音频等异构输入映射到同一向量空间，既保留跨模态共享语义，又保留各模态自身特性。已有主流做法是在混合模态数据上训练单一共享低秩适配路径，依靠对比学习拉近配对样本，温度系数调节相似度分布锐度。这种完全共享的参数空间学习统一表示能力较强，但缺乏对共享与专用表征的结构性分离，难以同时兼顾通用基础与模态个性，尤其在组合查询与跨模态检索中矛盾突出。

为直观比较不同适配策略的互补优势，柱状对比汇总了 3 类 3B 对比嵌入设置在 4 个模态组与总体上的 Hit@1（%）。灰色为各模态独立训练的专用模型，蓝色为混合数据训练的单一共享适配对照，橙色为本文提出的共享加专家方案。横轴为图像、视频、音频、视听与总体，纵轴为 Hit@1，橙柱上方以绿色数字标注相对蓝色的百分点增益，适合先看总体再看分模态差异。

[![原论文 Figure 1：Omnimodal adaptation strategies.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-1.png)

*论文图 1：三类适配策略在四模态组与总体上的 Hit@1 对比与相对增益（原论文 Figure 1）。*

图中显示橙色方案在 4 组全面高于蓝色对照，总体达到 49.4%，相对提升 1.7 个百分点。分模态看，图像 68.1% 提升 1.3 个百分点，视频 40.5% 仅提升 0.1 个百分点，音频 45.6% 提升 2.5 个百分点，视听 43.4% 提升 3.0 个百分点。灰色专用模型在各自模态尚可，但总体因需平均未训练模态而明显偏低，说明孤立训练限制跨模态交互，完全共享则难以刻画模态特性，二者互补构成结构化动机。

原文把模态集合记为包含文本、图像、视频与音频的集合，输入为任意非空子集，并用存在指示向量标记各模态是否出现。嵌入提取时对指令提示后的大模型输出做末位池化，再做 L2 归一化。对批量配对样本采用余弦相似度与温度系数的对比目标优化，冻结预训练权重，仅更新低秩适配参数。这种设定下结构缺失表现为共享路径与专家路径纠缠，跨路径相似度偏高，冗余较大。

由此形成核心矛盾：专用模型保留模态个性但泛化受限，统一共享模型获得统一空间却削弱专用性，组合多模态场景尤其需要协同。本文提出的结构化方案正要在同一嵌入空间内同时支撑统一语义基础、模态感知专用化与受控协作，为后文的正交分解与渐进路由提供动机，并以音频与视听增益为主要检验方向。

### Syn-Omni 总体框架与双路径协作总览

Syn-Omni 建立在 Qwen-2.5-Omni 预训练主干上，包含正交模态专家低秩适配与渐进协同路由两大部件。文本、图像、视频与音频先经各自编码器，再进入含适配层的大模型堆叠，最终池化为统一嵌入。编码器与原始大模型权重保持冻结，仅共享路径、专家路径与路由器参与训练，兼顾效率与结构化能力，为对比基线提供公平的同数据同优化条件。

框架示意分为三栏，左侧为总体数据流，中间为共享与专家并联的适配层细节，右侧为路由从隔离到协同的三阶段示意。图中区分冻结与可训练模块，标注路由权重与求和汇合点，以及随训练进程变化的混合系数曲线，适合沿箭头追踪从多模态输入到统一嵌入的完整前向路径与分支汇合位置。

[![原论文 Figure 2：Illustration of the Syn-Omni framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-2.png)

*论文图 2：总体数据流与共享加专家并联层及三阶段路由混合示意（原论文 Figure 2）。*

左侧显示任意模态组合输入与存在指示向量进入编码器，再进入重复堆叠的大模型层。中间显示每层输出为冻结分支加共享分支加 4 路专家加权和，权重来自路由器，专家各自由上下投影矩阵构成。右侧显示硬路由直接取存在指示，软路由取可学习全连接加 S 形函数输出，两者按混合系数加权，系数经预热、过渡与协同 3 段从 0 单调增至 1，实现先隔离后协同。

以 1 秒音频为例，16 kHz 重采样得到 16,000 个采样点，经音频编码器转为 token 序列后与文本指令拼接进入大模型。若同时含视频，则 8 帧画面按分辨率上下界放缩后编码，图像亦按像素上下界放缩。同一隐状态分别送入共享与 4 个专家分支，专家输出按当前路由权重加权求和，再与共享输出相加。每层维持独立路由器，原文未披露隐状态维度与 token 数量，故仅定性追踪形状收缩与汇合，不虚构维度数值。

训练采用对比主目标叠加正交惩罚与协同边距损失，三项按权重相加并在各层平均，权重分别取 0.2，边距取 0.2。推理时共享路径可合并回主干，专家路径因依赖输入的动态路由而保留。评测沿用训练期相同的文本截断 512 个 token 与左侧填充策略，保证编码一致，温度系数取 0.02，优化器为 AdamW。

### 正交专家分解与协同边距如何分工

正交模态专家适配把每层增量分解为一路共享与 4 路专家，共享秩设为 8，每路专家秩设为 4，总有效秩为 24。低秩增量写成下投影与上投影矩阵乘积，正交惩罚仅作用于输入侧投影的向量化方向，计算共享与专家方向的余弦绝对值并在 4 路平均。共享侧施加停止梯度，使其作为固定参照，避免惩罚反向影响共享语义，从而降低冗余并促进分工。

路由权重决定专家如何参与。硬路由直接取存在指示，非 0 即 1，隔离性强但阻断跨专家交流。软路由由隐状态池化后经可学习全连接与 S 形函数生成，允许缺席专家保留非零贡献。渐进混合按训练进度比调度混合系数，预热比 0.1 内保持硬路由，过渡比 0.5 内按余弦曲线平滑过渡，之后完全采用软路由，形成由先隔离后协同的课程，兼顾专用先验与协同增益。

概念对比以视频与音频同时存在、文本与图像缺席为例，展示两种监督对路由激活的约束差异。左侧为二元交叉熵的绝对压制，右侧为协同边距的相对偏好，纵轴为路由激活，横轴为 4 个专家，箭头标出需保持的边距，适合对照左右柱高理解保留协同的含义与缺席专家的非零意义。

[![原论文 Figure 3：Conceptual comparison between BCE Loss and Synergy Margin Loss (SML).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-3.png)

*论文图 3：二元交叉熵绝对压制与协同边距相对偏好的路由约束对比（原论文 Figure 3）。*

左侧把存在模态推向约 1，缺席模态压向约 0，柱状呈现二值坍缩，跨层热图亦显示除首层外接近二值。右侧仅要求存在减缺席不小于边距 0.2，缺席专家仍保留有意义的高度，存在专家保持主导。这种相对约束既维持模态主导性，又为跨模态信息保留通道，与后文层级热图与训练曲线的非零缺席激活相互印证，体现协同边距的设计直觉。

两项正则与主目标联合优化，权重分别取 0.2，边距取 0.2。路由器在每层独立维护，参数增量不足总可训练量的 8%，3B 总可训练量为 48.3M，其中路由占 3.4M。正交项降低共享与专家冗余，边距项引导路由器兼顾专用与协同，二者在渐进调度下互补，后文消融显示缺一则增益受限，需联合启用。

### 81 项任务评测协议与总体增益的统计前提

评测覆盖 81 个任务，其中图像 36 个、视频 23 个、音频 12 个、视听 10 个，类型含分类、检索与问答。指标为 Hit@1，取目标排首位的准确率。总体分数先按模态组内平均各元任务，再平均 4 组得到，单次运行报告。查询与语料规模因任务而异，分类以类别数为语料，问答以选项数为语料，检索以库大小为语料，英语为主要语言。下表先列出音频评测的任务划分与查询语料规模。

| Task | Dataset | Composition | Query Size | Corpus Size |
| --- | --- | --- | --- | --- |
|  | ESC50 (Piczak, 2015) | A2T | 1237 | 50 |
| A-CLS | GTZAN (Tzanetakis and Cook, 2002) | A2T | 290 | 10 |
|  | NSynth (Engel et al., 2017) | A2T | 4096 | 10 |
|  | AudioCaps (Kim et al., 2019) | T2A | 4411 | 883 |
|  | Clotho (Drossos et al., 2020) | T2A | 5225 | 1045 |
| T2A RET |  |  |  |  |
|  | MusicCaps (Agostinelli et al., 2023) | T2A | 2772 | 2772 |
|  | SoundDescs (Koepke et al., 2023) | T2A | 1000 | 1000 |
|  | AudioCaps (Kim et al., 2019) | A2T | 883 | 4201 |
| A2T RET | Clotho (Drossos et al., 2020) | A2T | 1045 | 5225 |
|  | MusicCaps (Agostinelli et al., 2023) | A2T | 2772 | 2772 |
|  | MMAU (Sakshi et al., 2025) | TA2T | 1000 | 4 |
| A-QA |  |  |  |  |
|  | MMAR (Ma et al., 2025b) | TA2T | 995 | 4 |

音频表显示分类含 ESC50、GTZAN 与 NSynth，文本到音频与音频到文本检索含 AudioCaps、Clotho、MusicCaps 与 SoundDescs，问答含 MMAU 与 MMAR。查询量从 290 到 5,225 不等，语料从 4 个选项到 5,225 条不等，覆盖通用音频与音乐领域，查询到目标方向区分明确。下表继续列出视听评测的双向检索与问答设置。

| Task Dataset | Composition | Query Size | Corpus Size |
| --- | --- | --- | --- |
| AVE (Tian et al., 2018) | A2V | 402 | 402 |
| A2V RET |  |  |  |
| VALOR32k (Liu et al., 2025) | A2V | 3239 | 3239 |
| AVE (Tian et al., 2018) | V2A | 402 | 402 |
| V2A RET |  |  |  |
| VALOR32k (Liu et al., 2025) | V2A | 3239 | 3239 |
| AVHBench (Kim et al., 2025) | T2VA | 1105 | 1105 |
| T2VA RET |  |  |  |
| VALOR32k (Liu et al., 2025) | T2VA | 3239 | 3239 |
| AVHBench (Kim et al., 2025) | VA2T | 1105 | 1105 |
| VA2T RET |  |  |  |
| VALOR32k (Liu et al., 2025) | VA2T | 3239 | 3239 |
| AVHBenchQA (Kim et al., 2025) | TVA2T | 5293 | 2 |
| AV-QA |  |  |  |
| DailyOmni (Zhou et al., 2025) | TVA2T | 1196 | 4 |

视听表显示音频到视频、视频到音频、文本到视听与视听到文本检索均以 AVE 与 VALOR-32k 为主，查询与语料均为 402 或 3,239，问答含 AVHBenchQA 5,293 个查询与 DailyOmni 1,196 个查询。训练混合总量为 1.12M，4 组分别为 323,458、267,206、265,160 与 259,861。下表汇总本文总体分数，量纲均为 Hit@1 百分点。

| 模型规模 | 总体 Hit@1（%） |
| --- | --- |
| Syn-Omni-3B | 49.4% |
| Syn-Omni-7B | 51.6% |

总体上 3B 达到 49.4%，7B 达到 51.6%，均为同规模最优，音频与视听在 3B 分别提升 2.5 与 3.0 个百分点，视频仅提升 0.1 个百分点。配对检验在 81 个任务上显著，p 值分别为 0.0044 与 0.0189。7B 下图像与视频仍由 e5-omni 领先，本文在音频与视听更强而总体更高，说明增益集中于组合模态，但未在每项子任务全面胜出，且未报告方差与人工听测，神经代理与人工评价的差异未验证。

### 结构分解与路由策略的消融归因与超参敏感性

部件消融从统一对照出发，总体 47.7% 为起点，图像 66.8%、视频 40.4%、音频 43.1%、视听 40.4%。引入共享加专家硬路由后升至 48.7%，单独加正交惩罚或单独切软路由均无额外增益，总体停留 48.6%，说明无协同的解耦与无先验的协同均难生效。加入渐进混合与边距损失后升至 49.0%，再加正交惩罚达 49.4%，表明冗余削减需在多专家联合时才互补。下表完整列出各配置分模态分数。

| id | OME-LoRA S-Exp. | OME-LoRA Lortho | PSR Soft | PSR Prog. | I | V | A | AV | All |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (a) | - | - | - | - | 66.8 | 40.4 | 43.1 | 40.4 | 47.7 |
| (b) | ✓ | - | - | - | 67.6 | 39.6 | 44.9 | 42.6 | 48.7 |
| (c) | ✓ | ✓ | - | - | 67.4 | 39.9 | 45.2 | 41.7 | 48.6 |
| (d) | ✓ | ✓ | ✓ | - | 67.3 | 39.9 | 45.0 | 42.1 | 48.6 |
| (e) | ✓ | - | ✓ | ✓ | 68.2 | 40.1 | 45.2 | 42.6 | 49.0 |
| (f) | ✓ | ✓ | ✓ | ✓ | 68.1 | 40.5 | 45.6 | 43.4 | 49.4 |

分模态看完整模型图像 68.1%、视频 40.5%、音频 45.6%、视听 43.4%，相对对照更均衡。结构效率对比显示单共享路径从秩 16 增至 36 增益有限，同参数下共享加专家已更高，再加渐进路由以更少参数超越最大共享变体。去掉共享仅留专家则降至 47.0%，低于同参数共享对照，证明统一空间是专家发挥的基础。下表聚焦路由类型、渐进与损失函数的组合。

| id | Routing Strategy (PSR) Router | Routing Strategy (PSR) Progress | Routing Strategy (PSR) loss | I | V | A | AV | All |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (a) | Hard | - | - | 67.4 | 39.9 | 45.2 | 41.7 | 48.6 |
| (b) | Soft | - | BCE | 67.3 | 39.9 | 45.0 | 42.1 | 48.6 |
| (c) | Soft | - | SML | 67.6 | 40.4 | 45.1 | 41.9 | 48.8 |
| (d) | Soft | ✓ | BCE | 67.6 | 39.6 | 46.0 | 41.9 | 48.8 |
| (e) | Soft | ✓ | SML | 68.1 | 40.5 | 45.6 | 43.4 | 49.4 |

路由表显示硬路由总体 48.6%，软路由加二元交叉熵仍为 48.6%，换边距损失升至 48.8%，再加渐进达 49.4%，且音频单项在渐进加交叉熵时达 46.0% 的峰值后被协同配置超越。超参在 0.2 附近稳定，边距增至 0.3 以上明显下降至 48.8% 与 48.7%。下图追踪视频音频输入下路由随训练进度的演化，分为隔离、混合与协同 3 段，纵轴为渐进路由权重，横轴为训练进度。

[![原论文 Figure 6：Routing dynamics of PSR under video-audio inputs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/078923d5da83/figure-5.png)

*论文图 5：视频音频输入下存在与缺席专家路由权重随训练进度的演化（原论文 Figure 6）。*

图中显示存在专家从 1.0 缓降至约 0.8 并保持主导，缺席专家从 0 缓升至文本约 0.17、图像约 0.09，在混合段斜率最大，协同段趋稳。这种非零缺席激活正是边距损失保留的协同通道，与二元交叉熵的二值坍缩形成对照。层级热图进一步显示边距方案在各层均保留缺席激活，而交叉熵除首层外接近二值。相似度分析亦显示渐进使跨路径相似从 0.68 以上降至 0.14 以下，验证解耦效果。

### 部署代价假设边界与复现核对清单

#### 推理开销的来源与实测表现

推理代价来自动态路由不可合并。标准适配可合并回冻结主干，本文仅共享路径可合并，4 路专家与路由器需在线计算。在 VALOR-32k 视听样本、单卡批量为 1 的条件下，3B 延迟从 300.3 ms 增至 354.6 ms，7B 从 377.1 ms 增至 443.5 ms，增幅约 17% 至 18%。显存从 9,612 MB 增至 9,676 MB，7B 从 17,672 MB 增至 17,765 MB，增幅不足 1%。这种差异源于权重是否依赖输入，共享路径与输入无关故可折叠进主干，专家组合系数需由路由器根据每层隐状态实时生成，不同模态组合得到不同加权，因此无法事先折叠。离线编码影响较小，延迟敏感的实时查询需权衡。共享通路合并后不再保留额外分支，专家通路因输入依赖而须保留，这种不对称处理直接决定了在线计算图的宽度与访存增量。

结构化分解的增益并非来自容量堆叠。共享路径秩为 8，每路专家秩为 4，总有效秩为 24，与单一共享结构在 44.9M 处对齐参数量后仍取得更高总体分，而单纯把共享秩增至 36 并未带来持续增益，最大共享变体总体分为 48.2，仍低于 48.3M 结构化模型的 49.4。共享路径提供统一语义地基，专家路径在其上做模态特化。去掉共享路径后两种路由配置均明显下降，专家单独适配甚至低于同参数量共享基线，数值为 47.0 对 47.7。正交惩罚只约束输入侧投影矩阵，并用停梯将共享侧视为固定参照，避免共享侧被反向影响，从而降低两路方向冗余。只有当多路输出真正混合后，该互补约束才显现增益。

合并方式决定在线链路的构成。推理时标准适配参数已折叠进预训练权重，不再保留额外分支。本文把共享适配路径合并后移除，仅保留 4 路专家路径与路由器参数，软路由权重在推理时直接参与加权。每层路由器独立维护，对池化隐状态经全连接映射与对数几率函数生成权重，使不同模态组合得到不同专家配比。这种输入依赖是延迟增加的主因，显存增量则较小，因为路由器参数仅占总可训练量不足 8%，3B 总量为 48.3M，7B 总量为 65.1M。测试基于单卡批量为 1 的视听样本，共享路径可合并而专家路径不可合并的差异，解释了延迟上升约两成而显存几乎持平的现象。

#### 结论成立的前提与适用边界

渐进协同分 3 个阶段展开。预热期严格采用模态指示硬路由，专家先在自身模态上建立先验。过渡期按余弦曲线把硬权重与可学习软权重混合，过渡比例由 0.1 与 0.5 控制。协同期完全采用软权重，允许非输入模态专家参与输出。路由器为每层独立的全连接映射，对池化隐状态经对数几率函数生成权重。协同边距损失不把缺席模态压至零，只要求现存模态高于缺席模态至少 0.2，既保留主导性又为跨模态交互留出激活空间。敏感性分析显示两项权重在 0.2 附近最优，附近取值相对稳定，边距过大则总体分明显回落，层级路由也从二值坍缩恢复为协同分配。该调度可视为课程式路由，先暴露自身模态再接触其他模态，路由演化在训练进程中由隔离向协同平滑过渡，两项正则在全部含适配模块的层上计算并平均。

结论成立依赖特定训练前提。模型训练一个周期，全局批量为 768，未使用难负例，对比温度为 0.02，文本截断为 512 个词元。优化采用余弦调度，峰值学习率为 \(10^{-4}\)，预热比例为 0.04，权重衰减为 0.01，最大梯度范数为 1.0。图像与视频沿用原生分辨率调节策略，视频统一采样为 8 帧，每帧分辨率有上下界，音频重采样为 16 kHz。主干为 Qwen-2.5-Omni，视觉与音频编码器冻结，适配插入 36 层 7 类投影，共享秩为 8，专家秩为 4，路由器增量占比不足 8%，3B 总可训练量为 48.3M。3B 训练使用 8 张 40 GB 卡约 5 天，7B 使用 8 张 141 GB 卡约 40 小时。

执行过程还有多处配套设定。优化器采用 AdamW，一阶与二阶衰减系数分别为 0.9 与 0.999，稳定常数为 \(10^{-8}\)，配合 FlashAttention-2 与半精度混合训练。全局批量通过缓存机制维持，3B 分块尺寸为 1，7B 分块尺寸为 4。适配目标覆盖每层 7 类投影，缩放系数取秩的 2 倍，丢弃概率为 0.1。文本侧截断后采用左侧填充，嵌入取自末位词元池化并经归一化，图像最小与最大像素分别设为 50,176 与 784,000，视频每帧像素区间为 100,352 至 156,800，音频采样率为 16,000 Hz，文本上限为 512 个词元。

#### 复现核对与选型建议

评测前提同样决定结论外推范围。评测覆盖图像、视频、音频与视听 4 个分组共 81 项任务，指标为单次运行的 Hit@1 平均，先按元任务内平均再按模态平均得到总体分，未报告置信区间与多次方差，显著性仅由配对检验给出。训练混合总量约 1.12M 条，其中图像组为 323,458 条，视频组为 267,206 条，音频组为 265,160 条，视听组为 259,861 条。单模态对照显示各专家在其原生模态较强，图像专家在视频上仍有迁移，视频专家在图像与视听上亦有保留，视听专家是个例外，说明统一训练对组合模态确有帮助。评测以英语为主，兼顾通用音频与音乐，但未穷尽所有声学场景，跨语言与长视频泛化尚未验证。

复现需核对三件事：代码与权重是否公开、数据混合是否可得、评测流程是否可运行。原文详列训练混合 4 组总量与评测 81 项划分，附录给出超参、运行与许可信息，但本次未确认可用公开资源，不得视为已开源。统一嵌入可能继承大规模数据的系统偏差，导致跨模态检索偏斜，也可能被误用于监控或身份关联，需严格部署审查。选型上，若任务集中于音频与视听组合且能容忍延迟，结构化专家加渐进协同更均衡。若追求最低延迟，可保留单一共享适配。超参可从两项权重 0.2 与边距 0.2 起调，避免边距过大抑制协同，并对照层级路由是否坍缩为二值。

机理证据来自路由与表征两侧的观察。在视频音频输入下，现存模态专家保持主导权重，缺席模态专家在预热期被压至零，过渡期后逐渐获得非零激活，呈现协同交互与模态特化并存。层级观察显示，二值交叉熵使除首层外路由逼近 1 与 0 的硬分配，而协同边距损失在各层保留缺席专家的有效激活。表征侧按展平隐状态计算余弦相似度，仅用软路由时共享通路与各专家之间以及专家之间相似度偏高，加入渐进混合后相似度明显下降，表明冗余降低与分工形成。上述演化与最终总体分 49.4 的提升方向一致，也呼应了音频与视听分组增益更显著的总体趋势。现存模态保持主导的同时缺席模态获得协同激活，层级与进程两个维度的观察相互印证，共同支撑结构化解耦带来均衡增益的判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频 16 kHz 重采样，视频统一采样 8 帧，图像分辨率 50,176 至 784,000 像素，视频单帧 100,352 至 156,800 像素，文本截断 512 个 token，左侧填充，末位池化加 L2 归一化，原文未披露 RTF
- **训练与评测数据**：训练混合约 1.12M 样本，含图像 323,458、视频 267,206、音频 265,160、视听 259,861，覆盖检索分类问答与组合查询，评测 81 个任务含图像 36、视频 23、音频 12、视听 10，英语为主
- **算力与训练耗时**：3B 用 8 卡 A100 40 GB 训练约 5 天，7B 用 8 卡 H200 141 GB 训练约 40 小时，推理在单卡 RTX A6000 批量 1 上测 VALOR-32k 视听样本
- **核心超参数与配置**：AdamW 学习率 0.0001 余弦调度，预热比 0.04，全局批量 768，温度 0.02，共享秩 8 专家秩 4 总秩 24，对照秩 16，正交与边距权重 0.2，边距 0.2，预热比 0.1 过渡比 0.5，训练 1 轮
- **推理速度与部署开销**：3B 延迟 300.3 ms 增至 354.6 ms，7B 延迟 377.1 ms 增至 443.5 ms，增幅 17% 至 18%，3B 显存 9,612 MB 增至 9,676 MB，7B 显存 17,672 MB 增至 17,765 MB，增幅不足 1%，共享路径可合并专家路径保留
- **开源产物与协议状态**：原文未披露代码权重数据的公开链接，本次未确认可用资源，不视为已开源，附录列出数据模型与工具许可
- **附录与补充材料要点**：附录详列训练混合组成与评测 81 项划分，超参与运行配置，层级路由与相似度分析，逐数据集分数，运行开销与许可限制，非商业研究用途

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 5.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1178`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1178/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1178.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1178`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：沿模态轴拆分秩8共享通路与4路秩4模态专家并给出正交惩罚与渐进路由显式公式与超参。

- 核心优势：在81任务公开基准上设同数据同设置受控基线Uni-Omni并在3B与7B双尺度提升且附配对t检验与完整消融链。

- 核心优势：在单卡RTX A6000批量1下实测VALOR-32k视听输入延迟与峰值显存并报告均值与标准差。

- 主要短板：3B视频仅40.4%变为40.5%且7B图像视频仍落后外部最强，仅英文单骨干单轮训练未验证跨语言噪声泛化。

- 主要短板：全文未提及代码权重数据集演示链接且无可验证官方URL，核心产物均未公开可得。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
