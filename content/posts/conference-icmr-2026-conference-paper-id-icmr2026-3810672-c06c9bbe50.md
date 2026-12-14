---
title: "A Decomposed Retrieval-Edit-Rerank Framework for Chord Generation"
date: 2026-12-14
draft: false
description: "针对和弦多样性与乐理可行性难以兼顾的问题，检索圈定风格候选、编辑投影到可行集、重排解决软偏好，客观指标与听测显示拆分后更平衡但依赖人工调参与检索质量。"
tags: ["检索增强", "主观评测", "音乐检索", "符号音乐生成"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "检索定风格、编辑保可行、重排定偏好：和弦生成的三阶段拆分"
paper_digest_original_title: "A Decomposed Retrieval-Edit-Rerank Framework for Chord Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810672"
paper_digest_workbench_source_sha256: "0ad846429cb51812ecb70213b920d4ee6795d3bd019473996441a46f1308dce7"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810672"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2605.07489v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对和弦多样性与乐理可行性难以兼顾的问题，检索圈定风格候选、编辑投影到可行集、重排解决软偏好，客观指标与听测显示拆分后更平衡但依赖人工调参与检索质量。"
paper_digest_reader_sections: [{"heading":"和弦生成的多样性与可行性为何难以兼顾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"检索、编辑与重排如何构成可控流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比学习记忆库如何圈定风格候选","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"约束投影与软偏好打分如何各管一摊","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"客观指标与听测如何验证互补分工","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、失效回退与复现需要哪些前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NetEase Cloud Music, Shanghai, China"],"name":"Qiqi He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dichucheng Li"},{"affiliations":["NetEase Cloud Music, Shanghai, China"],"name":"Xiaoheng Sun"},{"affiliations":["NetEase Cloud Music, Shanghai, China"],"name":"Anqi Huang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"cb555cb140a69ed6fd3c0682eaa737d041b5b459e231d81105e9b36a4e7409a1","url":"/audio-research-portal/client/papers/2026-12-14/conference-c06c9bbe50a8ab25f851a14f/citation.bib"},"citation.json":{"sha256":"9a8136dc5b9162e102116b1f67680fcb928b59990c00d181cd27785c68f0d5f3","url":"/audio-research-portal/client/papers/2026-12-14/conference-c06c9bbe50a8ab25f851a14f/citation.json"},"citation.ris":{"sha256":"7c9f7303a6f61d336b2ede50d0d72d53f96fd6b0c344f5a8aa52f30f772dad4f","url":"/audio-research-portal/client/papers/2026-12-14/conference-c06c9bbe50a8ab25f851a14f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5705fcff1e3fa89d3e3894acea431d7134554d47e9b06092ee86b4a9f8233113","url":"/audio-research-portal/client/papers/2026-12-14/conference-c06c9bbe50a8ab25f851a14f/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810672"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810672"
paper_digest_conference_doi: "10.1145/3805622.3810672"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810672"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2605.07489v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b1eab2afa7bae783fc41d9792af93dc004b72142ae375984e261efa768da34e1"
paper_digest_api_reader_plan_sha256: "70d2c45db4c3f7d6ac826548c6149e0b025643b5cd83800e4e4bd13270db1032"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4d68e2ca38484a3928a7bdf77cbcf3ddc1dc689bdec3128d43c4fbfabb16125f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3785dd558a459d224f063c06fdbd8c599a7cac344971ac4025e0b1cffecd7a01"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c660e0e0f1802cf9ba397b2b11078ad91fc05439eec73c3fb6a4617a1145bdb8"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "4282423f6e4805acf184b9a02d4c99d7abcc76445a4f472eaf186eb79a6e1f15"
paper_digest_publication_view_derivation_sha256: "206169fa0b6352fdbf1970fa5e8b6db762d8237daa395ac84cb311eeea455b78"
paper_digest_publication_view_article_sha256: "27448add3401e27b99bd9f4d5b5b27b4ca9b6676d88afac01cfa807e2d9c46cc"
---

# 📄 检索定风格、编辑保可行、重排定偏好：和弦生成的三阶段拆分

> 英文题目：*A Decomposed Retrieval-Edit-Rerank Framework for Chord Generation*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810672`
> DOI：`10.1145/3805622.3810672`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810672) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.07489v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Qiqi He：NetEase Cloud Music, Shanghai, China
- Dichucheng Li：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoheng Sun：NetEase Cloud Music, Shanghai, China
- Anqi Huang：NetEase Cloud Music, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 和弦生成指为给定旋律生成符号域和弦序列，要求输出可编辑并兼容编曲流程，输入是按乐曲结构切分的旋律片段，输出是与之对齐的和弦进行。现有主流路线把候选生成与约束执行纠缠在单一模型内，概率与规则模型能保证和声有效但表达力有限，深度模型能捕捉风格多样性却常违反纵向音调对齐与横向终止式等乐理约束，导致多样性与可行性权衡难以控制和解释。

**核心思路与方法架构：** 与最接近的端到端 Transformer 基线相比，实质增量是保留风格探索但将其移出生成器，改为用显式记忆、投影优化与加权评分三阶段分工。对单条查询旋律，训练好的旋律编码器将其映射为形状为 (1, 256) 的嵌入向量，推理时用余弦相似度经 FAISS 检索 Top K = 100 个旋律与和弦候选，不施加硬约束；编辑阶段把每个原始候选 Cr 向满足调性对齐、终止式解决与全局正则的可行集 F 投影，在 48 类和弦词表上用 Viterbi 求解 Ce = argmin d(C, Cr)；重排阶段用 S(C) = λ · Sret(m, m') + (1 - λ) · Sedit(d) 选优，其中 Sedit(d) = 2 / (1 + exp(γ · d))，改动代价为零时取值为 1，λ ∈ [0, 1] 经验证集网格搜索确定，训练正样本定义为和弦余弦相似度 > 0.8，恰好等于 0.8 时的处理原文未说明。本文为符号任务，未披露音频采样率，声称无需额外 GPU 开销但未给出实测延迟。

**关键实验与核心代价：** 在 RWC-Pop 划分上以 ΔCHE 指标下，RER Frame 为 -0.2048，HMM 为 -0.5041，前者绝对偏差更小。在同一任务、划分和 ΔCC 指标下，RER Frame 为 -4.9081，TransformerLM 为 -7.3678，前者更接近零。在同一任务、划分和 ΔCC 指标下，消融完整 RER 为 -0.2418，去除检索后为 -13.0000，多样性明显坍缩。在 Wikitest 划分上以 PCS 指标下，RER Frame 为 0.7601，Ground Truth 为 0.9307，随机基线为 0.7122。主观听测为 15 个 8-16 小节片段的 5 分制人工 Harmonicity、Creativity 与 Overall 评价，30 位听众含 7 位专业、15 位受训业余与 8 位非音乐人，仅给箱线图，论文未给出具体数值与置信区间，未使用 UTMOS 等神经代理指标。最显著代价是当检索候选远离约束集 F 时编辑大幅改写，输出趋于保守，该坏例在评测中占比为 2‰。

**适用边界与深读导览：** 结论成立依赖于记忆覆盖目标风格、F 正确编码纵横向约束以及 λ、候选集大小经人工调节，未覆盖记忆外风格、爵士等有意不协和的边界判定与部署时延实测。深读应紧扣检索使进行不过于保守而编辑防止过渡不稳定这一对 CTD 的相反作用，核查重排作为软偏好是否仅微调已可行候选。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 和弦生成的多样性与可行性为何难以兼顾

#### 符号域定位与早期探索

和弦被定义为多个音高构成的和声集合，和弦生成是在符号域产生和弦序列。与面向波形的端到端音频生成不同，符号域优先保证可编辑性与工作站互操作，典型用途是为给定旋律配和声，直接服务音乐人的制作流程，对交互效率要求很高。原文以 Suno 为例说明当代端到端音频模型侧重波形直接合成，而和弦任务停留在符号层面以便后期修改与编曲软件协同。

在深度学习之前，隐马尔可夫模型是代表性路线，从字典树结构发展到融入显式乐理规则与交互系统，另有遗传算法与概率上下文无关文法等统计范式。符号与概率模型用显式结构保证和声有效，但表达力与多样性受限，难以兼顾风格变化与长程依赖。早期工作还探索了数据驱动的伴奏风格适配，强调结构表示对和声有效性的支撑作用。

#### 深度路线与拆分动机

进入深度学习后，双向长短期记忆网络被证明能更好捕捉长程依赖并超越传统方法，后续又加入旋律与和声条件依赖、掩码序列修复，以及面向全局和声上下文的变换器序列到序列模型。其中条件依赖建模旋律与和声的对应，掩码学习面向修补任务，全局上下文建模面向进行级连贯。深度模型能捕捉风格多样，但常需额外机制才能满足乐理约束，可靠遵循约束仍是难点。

两类范式各有短长，原文指出已有做法把候选产生与约束执行缠绕在同一建模流程中，创造性进行与可靠遵循约束难以同时实现，多样性与可行性之间的权衡既难控制也难解释。大语言模型与扩散模型在音乐生成中占主导，但在规则密集的和弦任务中应用仍然有限。概率方法保有效而缺变化，神经方法有变化而缺保证，单模型内同时优化两者容易互相牵制。

为此原文采用检索、编辑与重排拆分，检索只负责给出风格上合理的候选空间而不强制正确，编辑通过最小修改把候选投影到满足乐理的可行集，重排在可行候选之间解决软偏好。三个部件分别对应表达多样、执行硬约束与精调偏好，系统对外暴露候选集大小、约束集与偏好权重等接口，从而提升可解释性与可调节性。

原文归纳三点贡献，一是把和弦生成放在检索、编辑与重排拆分下研究，明确区分候选选择与符号可行性执行，二是把该框架用于和弦生成并在保持轻量部署的同时超越基于变换器的模型，三是通过实证与消融分析拆分如何影响多样性与可行性之间的权衡。其中轻量体现在无需额外 GPU 开销，实证部分覆盖客观指标与主观听测，共同支撑可控性与平衡性的判断。未来工作设想用全局控制器减少人工调节，但原文未给出形态与训练方式，不宜外推。

可控性通过系统级接口实现，候选集大小决定探索广度，约束集 \(F\) 决定可行边界，偏好权重决定检索指引与编辑保真之间的取舍。放宽约束或增大候选有助于多样，收紧约束或偏向保真有助于稳定，不同和声惯例可通过更换约束与权重适配，而无需把两类目标重新缠绕进单一模型。

从系统视角看，拆分把表达多样与执行约束分开建模，检索提供多样起点而允许尝试风格冒险，编辑以投影保证可行，重排以加权分兼顾风格相关与修改保真。这种分工使多样性与可行性权衡可通过候选数量、约束集与偏好权重调节，而不必改动单一模型内部，因而更稳定可控。

### 检索、编辑与重排如何构成可控流程

给定输入旋律，流程先经旋律编码器得到旋律嵌入，再在旋律与和弦记忆库中做相似度检索，得到候选集合 \(C^{\prime} = \{C_{r1}, C_{r2}, \cdots\}\)。每个候选被独立送入编辑器，在约束集 \(F\) 下投影为可行候选 \(C = \{C_{e1}, C_{e2}, \cdots\}\)，最后由重排打分 \(S(C)\) 选出 \(\hat{y} = \arg\max S(C)\) 作为最终输出和弦。

为了看清三阶段的数据走向与汇合点，下面先看总体框图，注意三块虚线框的划分与实虚箭头的不同含义，理解候选集合在哪里分叉又在哪里收敛。

[![原论文 Figure 1：Overview of the proposed Retrieval-Edit-Rerank framework for controllable chord generation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/8f9eb394be83/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/8f9eb394be83/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 1（完整原页）。

*论文图 1：三阶段可控和弦生成总览：旋律编码检索候选，约束编辑投影，重排打分输出最终进行（原论文 Figure 1）。*

框图自左向右依次为检索、编辑与重排三块区域，最左侧五线谱输入进入红色检索框。记忆库由训练与构建虚线得到，检索时由旋律嵌入实线驱动并经相似度检索输出候选。中部编辑器同时接收候选实线与来自键、调性与转移约束的虚线，右侧重排器对已编辑候选打分后输出最终和弦，拆分点与汇合点都显式画出。

这种分离让训练时对比学习的方向与推理时检索的方向各司其职，编辑用维特比动态规划求解投影而非扩散式反向采样。实际可控性通过调节检索候选数量、约束集 \(F\) 与重排偏好权重实现，以适配不同和声惯例与多样性可行性权衡， feasibility 的执行与偏好的选择不再混在一起。

### 对比学习记忆库如何圈定风格候选

记忆构建先把训练旋律按音乐结构切成乐段，再训练旋律编码器把乐段映射到共享嵌入空间。正样本对 \(M = \{m_{a}, m_{b}\}\) 来自和弦进行相似的乐段，负样本来自进行不相似的乐段，编码器以对比损失训练。训练完成后数据集中每个旋律片段都被编码为形状 \((1, 256)\) 的向量，连同对应和弦进行一起存入记忆库。

要理解风格空间如何学到，下面的编码器训练示意给出了正样本判定标准与张量形状，阅读时抓住阈值标注与嵌入维度 2 处关键信息。

[![原论文 Figure 2：Pipeline of training Melody Encoder.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/f5bbcec6886d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/f5bbcec6886d/figure-2.png)

*论文图 2：旋律编码器对比学习训练示意：和弦相似旋律拉近，输出 256 维嵌入（原论文 Figure 2）。*

示意顶部以和弦余弦相似度大于 0.8 的双向虚线连接旋律 \(m_{a}\) 与 \(m_{b}\)，分别记为锚点输入 \(x_{i}\) 与正例输入 \(x_{i}^{+}\)。两者进入隐层维度为 256 的变换器编码器并堆叠 6 层，底部输出嵌入 \(e_{i}\) 与 \(e_{i}^{+}\) 均为 \((1, 256)\)，中间以对比损失双向约束。推理时查询旋律嵌入用余弦相似度经 FAISS 检索前 \(K\) 个候选，\(K = 100\)，送往编辑阶段。

端到端看，一个 16 小节符号乐段进入编码器后变为 1 行 256 列向量，检索返回 100 组旋律与和弦捆绑候选。原文用于该阶段的规模为 2,465 首，来自 POP-909 与 Nk1k3，按 80% 与 20% 划分训练与验证。原文未披露采样率与帧率等声学规格，该阶段只要求风格合理而不保证正确，为后继投影保留有风险但有意义的起点。

### 约束投影与软偏好打分如何各管一摊

编辑被写成投影优化问题，把检索候选 \(C_{r}\) 投影到满足乐理的可行集 \(F\)，\(F \subset V\)，词汇 \(V\) 取 48 类。先验包括纵向调性对齐保证和弦与输入旋律兼容，横向终止式约束乐句边界的起始与终止， 全局正则过滤不合理和弦但按既有研究容忍爵士等风格的有意不协和。距离 \(d(\cdot, \cdot)\) 为三类约束对应惩罚的加权和，另设风格参数容忍流派复杂度，约束可表为转移与发射概率故用维特比算法高效求解。

下面的三面板示意把抽象投影画成了几何关系，重点看虚线圆圈代表的可行集与两类连线的区别，区分检索相似与编辑修改各自的作用。

[![原论文 Figure 3：Results of each stage. Each retrieved candidate Cris projected onto a music-theoretic constraint…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/df2f4bb6712a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/df2f4bb6712a/figure-3.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 3（完整原页）。

*论文图 3：三阶段几何示意：检索散布候选，编辑投影入可行集，重排选定绿色输出（原论文 Figure 3）。*

子图（a）为检索结果，输入旋律深红点与相似旋律浅粉点之间以红色虚线表示检索相似，蓝色点为对应和弦，散布在可行集 \(F\) 虚线圆内外。子图（b）为编辑结果，浅色候选经蓝色虚线修改代价箭头指向深蓝色可行点，落入圆内或边界。子图（c）为重排结果，在可行点中选出绿色输出点。原文图注写按 \(S(C)\) 最小化选择，而 2.3 节正文写按 \(\arg\max S(C)\) 选择，动词方向表述不一致，含义应以最大化得分为准。

重排得分显式平衡两路信息，\(S(C) = \lambda \cdot S_{ret}(m, m^{\prime}) + (1 - \lambda) \cdot S_{edit}(d)\)，其中 \(\lambda \in [0, 1]\) 经验证集网格搜索确定。检索分 \(S_{ret}\) 度量查询旋律 \(m\) 与被检旋律 \(m^{\prime}\) 的相似度，编辑分 \(S_{edit}(d) = 2 ／ (1 + \exp(\gamma \cdot d))\) 随代价 \(d\) 单调递减，\(\gamma\) 为缩放因子。当 \(d = 0\) 时编辑分取 1 而非 0.5，随 \(d\) 增大趋近于 0，最终在可行候选中取最大分，偏向低修改代价但不压制多样性。

### 客观指标与听测如何验证互补分工

#### 数据划分与指标含义

评测协议上，检索训练用 2,465 首并按 80% 与 20% 划分，来源为 POP-909 与内部 Nk1k3，切分固定为 16 小节乐段，编码器把每段映射为 1 行 256 列的向量并存入旋律与和弦记忆。客观评测用 RWC-Pop 与 Wikitest 共 543 首得到 4,834 个旋律片段且与训练无重叠，主观侧随机抽 15 个 8 至 16 小节片段，招募 30 位参与者含 7 位专业人士、15 位受过训练的业余爱好者与 8 位非音乐人。

客观侧采用既有研究的六项指标，其中 CHE、CC 与 CTD 侧重多样性与转移结构，PCS、MCTD 与 CTnCTR 侧重和声兼容与调性贴合。前者考察和弦词汇覆盖与进行变化是否丰富连贯，后者考察生成和弦与输入旋律在纵向音高与横向终止式上是否贴合。主观侧采用 5 分制的和谐性、创造性与总体偏好，分别考察听感正确性、新颖性与综合接受度，取样覆盖流行片段但未报告方差与置信区间。

执行顺序上，查询旋律先编码为向量并以余弦相似度检索前 100 个候选，其中候选数 \(K\) 为 100，可行集记为 \(F\)，每个候选独立经过编辑投影再进入重排，检索阶段只管风格合理而不管正确。正样本按和弦余弦相似度大于 0.8 构成，编码器隐层 256 维堆叠 6 层，词汇限于 48 类并以维特比算法求解最小修改代价。编辑代价是三类约束对应罚项的加权和，风格参数容忍爵士等有意不协和，重排以偏好权重在 0 至 1 区间权衡两路分数。

#### 消融对照与基线比较

消融对照显示三阶段分工互补，去掉检索后多样性与覆盖明显塌缩，和声转移偏保守，去掉编辑后旋律与和弦兼容性退化，转移不稳且过大，去掉重排对可行性影响很小只在偏好分上轻微下降。检索限定为风格合理而非正确，提供多样且结构有意义的起点，编辑把候选投影到满足调性对齐、终止式与全局正则的可行集，重排在可行点中按检索分与编辑代价加权选择。

转移结构指标 CTD 上的相反变化最能说明互补性，去掉检索使进行过于保守而取值偏低，去掉编辑使进行过于跳跃而取值偏高，两者方向相反而非同向退化。所有变体均明显优于随机对照，说明指标能捕捉非平凡的和声结构，而非被音符密度或偶然重合主导。重排增益本身较小，其作用是软偏好精修而非硬约束执行，解读时不宜作单项归因。

排序分显式平衡风格指引与理论合规，检索分衡量查询旋律与被检旋律的风格关联，编辑分随修改代价 \(d\) 增大而减小并经缩放因子控制陡峭程度。偏好权重 \(\lambda\) 在 0 至 1 区间经验证集网格搜索确定，最终在可行候选中取分最高者。极端取值下权重取 0 则只看编辑保真，取 1 则只看检索关联，实际取中间值以兼顾多样与可行，可控接口还包括候选集大小与约束集。

基线侧呈现不平衡取舍，隐马尔可夫模型和声稳定但进行保守，双向长短期记忆网络能捕捉局部上下文但缺乏全局约束而转移松散，变换器语言模型局部关系较强但偏向高频进行而多样性不足。所提框架在多样性上最接近真实值同时保持结构稳定与局部兼容，且未增加额外 GPU 开销。两张结果表的真实值因不满足基线生成条件的片段被排除而口径不同，不可直接混比，更换基线须重核差值。

#### 主观听测的图前导读与图后解释

下面的箱线图汇总了听测三维度分布，横向对比五个图例的箱体位置与须线长度，先看纵轴分数范围与中位数均值线型再判断平衡性与稳定性，纵轴为 0 至 5 分，三个子图分别为和谐性、创造性与总体偏好。箱体越居中且须线越短则表现越稳，比较时需在同一子图同一指标下对照双方模型名与分布形态。

[![原论文 Figure 5：Visualization of boxplots for subjective evaluation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/f5bbcec6886d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/f5bbcec6886d/figure-4.png)

*论文图 4：三维度主观听测箱线图：和谐性、创造性与总体偏好的分布与稳定性对比（原论文 Figure 5）。*

子图（a）和谐性、（b）创造性与（c）总体共用纵轴分数 0 至 5，图例对应箱体从左到右为真实值、所提框架、变换器语言模型、隐马尔可夫模型与双向长短期记忆网络，实线为中位数虚线为均值。所提框架在三子图中箱体位置居上，中位数与均值高于三个基线并接近真实值，但按图注帽间距越短越稳定的口径，所提框架须线并非最短。子图（a）中第五箱体双向长短期记忆网络帽间距最短，子图（b）中双向长短期记忆网络与隐马尔可夫模型帽间距较短，所提框架在子图（a）与子图（b）中帽间距为全图最长之一，在子图（c）中亦不短于对照组。基线或偏刚性正确或偏随机，客观上接近真实与主观上连贯一致，但听测仅 15 个片段且未报告方差与置信区间，重排增益本身较小，解读时需留有余地。

### 边界、失效回退与复现需要哪些前提

#### 失效模式与鲁棒性边界

原文报告的失效占比约为千分之二，当检索到的和弦序列远离约束集 \(F\) 时，编辑阶段需做大幅修改才能满足可行性要求，最终输出更依赖编辑而偏保守，优先保证和声正确而牺牲探索性。被检索到的旋律与输入旋律距离较远时，投影会抹去部分风格细节，重排只能在已被拉回的可行点中做选择，无法恢复已被改写的进行特征。

检索越偏离可行域，投影损失的信息就越多，此时修改代价 \(d\) 较大而编辑分较低，排序分更偏向保真而非新颖。编辑把检索候选 \(C_r\) 投影为可行进行 \(C_e\)，词汇限定为 48 类并用维特比算法求解最小修改，风格参数容忍特定流派的有意复杂，乐句边界处以 \(V \to I\) 为例偏好正格终止形态。这一链条解释了检索与编辑缺一不可，前者提供多样起点，后者保证理论可行，重排只做软偏好精修。

#### 人工设定与未验证范围

可行集由三类先验界定，调性对齐管纵向兼容，终止式管横向起承，全局正则过滤不合理和弦并容忍特定风格的有意不协和，三者缺一则可行域定义不完整。记忆构建把每首歌切为 16 小节片段，2465 首流行歌曲按 80% 与 20% 划分训练与验证，旋律编码器把片段映射为形状为 \((1,256)\) 的嵌入，正样本取自和弦进行相似的片段，示意阈值大于 0.8。

记忆训练把按音乐结构切分的片段送入共享嵌入空间，正对取自和弦进行相似的片段，负对取自进行相异的片段，编码器以对比损失拉近正对。训练完成后全库片段存为嵌入向量并附对应进行，推理时查询嵌入按余弦相似度取前 100 个最近邻，编码器结构为 6 层变换器编码器，隐层维度为 256。

训练目标是用对比损失拉近相似进行对应的旋律嵌入，推理方向则是用查询旋律的嵌入按余弦相似度检索相似度最高的前 100 个候选并借助 FAISS 加速，并不直接生成新序列。检索只管风格合理而不管正确，重排在可行候选间解决软偏好。排序分 \(S(C)\) 综合检索分与编辑分，权重 \(\lambda\) 取值于 \(0\) 至 \(1\) 之间并经验证集网格搜索确定，编辑分形式为 \(2\) 除以 \(1\) 加指数项，指数内含缩放因子 \(\gamma\) 与 \(d\) 的乘积，最终取分值最大者为输出。

数据与指标上，RWC-Pop 为带标注的付费流行曲库，Wikitest 取自 Wikifonia 测试划分，POP-909 含 909 首专业制作流行歌曲，内部 Nk1k3 含 1558 首已标注流行歌曲。检索训练用 POP-909 与 Nk1k3 共 2465 首，评测用 RWC-Pop 与 Wikitest 共 543 首切出的 4834 个片段且与训练无重叠。客观指标分两组，多样性与过渡结构一组，和声兼容与调性贴合一组，主观听测沿用 5 分制的和声性、创造性与总体偏好。

#### 代价与复现前提

部署与评测代价上，轻量与无额外 GPU 开销的结论缺少型号数量、训练步数耗时、实时率与延迟显存等可核算数字。原文仅说明采用 FAISS 做相似度检索并声称相对变换器模型部署友好，未披露 GPU 配置与单条时延，无法据此核算吞吐与成本，比较时应按模型名核对参数量与耗时而非笼统归因。主观听测仅覆盖 8 至 16 小节流行片段与 30 位听众，其中专业人士 7 位、受过训练的业余者 15 位与非音乐人 8 位，采用 5 分制评价和声性、创造性与总体偏好。

客观评测用 543 首歌曲切出的 4834 个旋律片段且与训练无重叠，听测取样较少且未报告置信区间半宽，创造性子图离散较大时更需谨慎，任何关于稳定性的断言都应在同一划分同一指标下写明双方分布形态。复现前提上，所给材料未见附录，未发现经可用性校验的作者资源，不可声称代码权重数据已公开。复现需自备 POP-909、RWC-Pop 与 Wikifonia 划分及内部曲库的替代方案，并固定前 100 个候选、相似度大于 0.8 与 48 类词汇等关键规格，同表内比较时注意消融表与对照表的真实值因排除条件不同而不可直接混比。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长，符号域按 16 小节乐段处理，词汇为 48 类和弦，检索取前 100 个候选，嵌入形状为 1 行 256 列。
- **训练与评测数据**：检索训练用 POP-909 与内部 Nk1k3 共 2,465 首，按 80% 与 20% 划分训练与验证并按 16 小节切分，评测用 RWC-Pop 与 Wikitest 共 543 首得到 4,834 个片段且与训练无重叠，主观听测随机抽 15 个 8 至 16 小节片段。
- **算力与训练耗时**：原文未披露训练所用处理器型号数量与训练步数耗时，仅说明采用 FAISS 做相似度检索并声称无额外 GPU 开销。
- **核心超参数与配置**：编码器隐层 256 维堆叠 6 层，正样本阈值为和弦余弦相似度大于 0.8，检索数 \(K\) 为 100，词汇 48 类，偏好权重在 0 至 1 区间经验证集网格搜索确定，另有风格参数与缩放因子控制复杂度容忍。
- **推理速度与部署开销**：原文未披露实时率延迟吞吐与显存占用，仅定性称相对变换器模型轻量且部署友好，无法据此核算单条时延。
- **开源产物与协议状态**：所给材料未见代码权重数据与演示的公开说明，不可视为已公开，复现需自备数据集划分与检索环境。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：RER Frame 在 RWC-Pop 上 ΔCHE-0.2048、ΔCC-4.9081、ΔCTD-0.2160 三项绝对偏差均最小并优于 TransformerLM 等三基线。

- 核心优势：直接消融显示去检索后 ΔCC 从 -0.2418 退化至 -13.0000，去编辑退化至 -10.0330，检索与编辑对 CTD 作用方向相反互补明确。

- 主要短板：主观听测 15 个片段 30 人评价仅给箱线图，未报告具体数值与置信区间，无法验证各子组方向一致性。

- 主要短板：声称无需额外 GPU 开销却未给出实测延迟吞吐与硬件规格，轻量部署主张缺乏验证支撑。

- 主要短板：重排选择目标正文写 argmax S(C)而图 3 说明写最小化 S(C)，存在字面不一致需以 2.3 节公式为准。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
