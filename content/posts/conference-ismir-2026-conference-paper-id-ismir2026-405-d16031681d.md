---
title: "RNGen: A Large Language Model Approach to Roman Numeral Analysis Toward Explainable Harmonic Analysis"
date: 2026-12-14
draft: false
description: "针对和声分析可解释性不足的问题，RNGen 用符号音乐编码器加轻量投影器桥接大语言模型，以拼写音高与分阶段微调实现可竞争的生成式罗马数字分析，但解释能力尚未验证且仍落后于专用分类器。"
tags: ["LoRA", "多模态学习", "大语言模型", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "RNGen 把罗马数字分析改写为生成任务的第一步"
paper_digest_original_title: "RNGen: A Large Language Model Approach to Roman Numeral Analysis Toward Explainable Harmonic Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-405"
paper_digest_workbench_source_sha256: "6f781a0deeb745c8043416e482ac88f5399c1f2e80146b3984dd875dbaa16805"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_405.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1RloqKU2G2Plk4PM5OB4-ZR2h0KG7yCKv&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对和声分析可解释性不足的问题，RNGen 用符号音乐编码器加轻量投影器桥接大语言模型，以拼写音高与分阶段微调实现可竞争的生成式罗马数字分析，但解释能力尚未验证且仍落后于专用分类器。"
paper_digest_reader_sections: [{"heading":"罗马数字分析为何不只是选标签","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"编码器到大语言模型的桥接流程与三组件分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Octuple+ 拼写保留与乐句切分的数据增量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段微调如何分解调性与和声技能","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"生成式框架的竞争力与分阶段收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"拼写信息、编码器适配与切分策略的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computation, Information and Technology, TU Munich, Germany","Department of Applied Mathematics and Computer Science, TU Denmark, Denmark"],"name":"Hewei Gao"},{"affiliations":["School of Computation, Information and Technology, TU Munich, Germany"],"name":"Tim Beyer"},{"affiliations":["College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland"],"name":"Xiaoxuan Wang"},{"affiliations":["College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland"],"name":"Martin Rohrmeier"}]
paper_digest_abstract_sha256: "f902736ca1993c7b39f022026fd68a1751c343a667f1cbb228833d3ec5abc6fc"
paper_digest_sidecars: {"citation.bib":{"sha256":"a51294d880ee2c5b2cbb7a5dcc562646953ceea7f37825f0fe8a840336a297a5","url":"/audio-research-portal/client/papers/2026-12-14/conference-d16031681d0684eb3ba2862f/citation.bib"},"citation.json":{"sha256":"792ff4a236531393c971e0200a4bed4708cd40a8c4f09742bf53337516a4b2ea","url":"/audio-research-portal/client/papers/2026-12-14/conference-d16031681d0684eb3ba2862f/citation.json"},"citation.ris":{"sha256":"7ddb13186bd984c46d8e6a015324ae7798274baf64c0b39225ee7fdb8d853d8d","url":"/audio-research-portal/client/papers/2026-12-14/conference-d16031681d0684eb3ba2862f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3bdb9021386ae5063897f897431df3859f691bcd21c414cfcde2643296269096","url":"/audio-research-portal/client/papers/2026-12-14/conference-d16031681d0684eb3ba2862f/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-405"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_405.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1RloqKU2G2Plk4PM5OB4-ZR2h0KG7yCKv&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "24a0fbd5ed1f43e1417bfdeb4764dda4d852666d371178dfbf17cbe561bfa8d8"
paper_digest_api_reader_plan_sha256: "b999e6d81b180198db4c8e665798d58db8d99333ba675ce55c2497c78ec11c72"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5a83e621f7537bf617c2faa8431cd97cb6b2ffafc31c0d2b282ca5fb02b7f993"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "582bdf1531cfb4298101f0049342953269e8df41a1c8565ef290c486e582da73"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c71255c031de46077c6ad7c795e6361320d24dd086a951641ad9b1c3a890e150"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "942dd0754a403179fd3d47b56d9f6a9f252ecfd33dfc1fc29ca75cc5af688f4f"
paper_digest_api_reader_resource_count: 3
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 RNGen 把罗马数字分析改写为生成任务的第一步

> 英文题目：*RNGen: A Large Language Model Approach to Roman Numeral Analysis Toward Explainable Harmonic Analysis*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-405`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_405.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1RloqKU2G2Plk4PM5OB4-ZR2h0KG7yCKv&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Hewei Gao：School of Computation, Information and Technology, TU Munich, Germany；Department of Applied Mathematics and Computer Science, TU Denmark, Denmark
- Tim Beyer：School of Computation, Information and Technology, TU Munich, Germany
- Xiaoxuan Wang：College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland
- Martin Rohrmeier：College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland

## 📌 核心摘要

**问题与瓶颈：** 罗马数字分析用于从符号乐谱推断和弦的调性功能，其输入是携带拼写音高与节拍位置的音符序列，输出是依附于局部调的罗马数字标记与和弦属性，同一片段常允许多种音乐上合理的解读。以往主流路线把该任务压缩为按音符起始点逐点分类，多采用丢失异名拼写差异的钢琴卷帘表示，并对经过音等非和弦音强行贴上和声标签，这与人类按乐句跨度评估功能并排除非和弦音的工作流不一致。分类式系统只输出封闭标签集合中的离散标签，没有自然机制说明选择该标记的调性依据与和声证据，因而难以支撑需要理由的可解释和声分析。

**核心思路与方法架构：** 与最接近的 RNBert 分类基线相比，RNGen 保留符号编码器提供的领域理解，把输出从封闭词汇分类改为开放式生成，并用轻量投影桥接大模型以获得自然语言生成能力。沿一条乐句切片样本追踪，输入音符先经新增临时记号属性的九元组切分方案切分，即原文的 Octuple+，其中新增属性与原有 MIDI 音高共同恢复拼写音高，编码器输出上下文嵌入后经两层 MLP 投影映射到 Qwen-2.5 Instruct 系列大模型的隐空间，大模型再结合任务提示自回归生成按局部调分组的 JSON 分析，内容包含时序位置、罗马数字、拼写和弦音及其音级功能角色。训练统一采用交叉熵目标，仅更新音乐编码器、投影器与大模型中的 LoRA 适配器，合计约占总参数的 2%，其余大模型参数冻结，新增拼写通道以下采样层零初始化起步以保留预训练状态。拼写保留直接回应异名信息丢失，乐句级建模与分阶段监督则回应逐起始点分类与缺乏理由链条的问题。

**关键实验与核心代价：** 在 P.DCML 测试集上，RNA 准确率方面 RNGen 7B 为 52.85%，高于复现的 ChordGNN+Post 的 48.38%，但低于 RNBert 分类器的 64.49%，表明生成式框架具竞争力但尚未取代专用分类器。同系列比较中 RNGen 14B 的 RNA 准确率为 54.60%，高于 7B 的 52.85%，作者指出音级分量未单调提升，7B 到 14B 增益收窄。分阶段消融显示直接 SFT-RNA 仅为 29.44%，加入局部调预测微调后升至 50.18%，再加入混合中间任务的完整流程达到 52.85%，原文报告相对两阶段在 K、Q、D、I 上分别高 1.13、2.33、3.01 和 1.80 个百分点。音乐适配方面，7B 上 Octuple+ 把拼写敏感的和弦音 F1 从 71.34% 变为 73.90%，音级功能对 F1 从 61.08% 变为 64.05%，乐句切片在局部调任务上为 79.46%，高于小节切片的 73.90%。投影器玩具任务上位置、分组与联合准确率分别为 99.51%、99.74% 和 99.35%。本任务为符号分析，无人工主观听测，原文亦未披露训练时长、显存占用与推理时延等部署代价。

**适用边界与深读导览：** 结论成立依赖于有乐句标注的 P.DCML 划分与统一的起始点对齐口径，作者明确表示模型尚未产生经验证的解释，仅是朝向可解释分析的基础框架，跨曲库泛化与专家理由监督仍缺失。后续设计可在更紧凑的起始点级表示、更大规模多样的标注与理由配对数据上继续验证。值得深读的线索是分阶段监督如何把调性 grounding 与和声证据解耦，以及拼写信息与编码器领域适配各自在音级与质量误差中的分工与天花板。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Hurwitzzz/RNGen> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 数据相关资源：<https://github.com/Hurwitzzz/RNGen> — 链接可访问（HTTP 200）；许可证：MIT

- 论文所列链接：<https://doi.org/10.5281/zenodo.10171721> → <https://zenodo.org/records/10171721> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 罗马数字分析为何不只是选标签

罗马数字分析是在调性语境中标注和弦功能的工作，完整答案不仅包括罗马数字本身，还包括当前起作用的局部调性、和弦性质、级数与转位及其在乐句中的时间位置。人类分析重视推理视角与音乐结构理解，同一段落可能存在多种在音乐上有道理的解读，标签本身不能替代支撑结论的证据链条，解释是和声分析的核心目的之一。

早期研究沿两条路线展开。一条从多任务双向长短时记忆网络起步，发展到和声 Transformer 模型，但其钢琴卷帘表示丢失异名同音信息，难以支撑细致的功能判断。另一条路线强调拼写音高的价值，先后尝试多任务卷积循环网络、强制标签一致的自回归模型、在音符图上传递消息的 ChordGNN 模型，以及微调 MusicBERT 得到的 RNBert 模型。原文指出 RNBert 模型在准确率上处于专用分类器的前列，但其同样无法直接利用拼写音高输入。

分类框架带来两个层面的错位。其一是输出空间封闭，模型只能从预设标签集合中挑选，天然缺少陈述分析依据的通道，难以处理和声解释的多值性与含混性。其二是评测粒度停留在音符起始点级别，要求每个音符起始点都给出标签，会把非和弦音也强制赋予和声功能。这与人类按音乐意义跨度评估功能并把非和弦音排除在标签之外的做法不一致，造成工作流程上的失真。

RNGen 的问题重构是把封闭分类改写为开放生成。符号音乐先由专用编码器理解，经轻量双层映射模块对齐到大语言模型的隐空间，再由指令微调后的大语言模型生成结构化文本，保留拼写音高并为未来附带理由的分析保留接口。设计思想借鉴视觉语言架构中以简洁映射衔接专用编码器与大语言模型的做法，分阶段多任务微调先学习局部调性与中间分析技能，再学习完整生成。本文实验统一采用来自 Qwen-2.5 Instruct 系列的主干，默认使用 7B 变体，并在对照中考察 14B 变体。原文明确限定这只是第一步，当前模型尚未产生经过验证的解释，只是验证桥接架构是否可行，并为后续监督解释生成提供基础。

### 编码器到大语言模型的桥接流程与三组件分工

#### 左右分支一览与阅读顺序

阅读原图时可先看左侧整体流程再看右侧编码细节。左侧自下而上是乐谱输入、音乐编码器、投影器与大语言模型，右侧自下而上是九属性拼接、下采样层、变换器编码器与投影器。理解该对应关系后，再追踪一次乐句切片如何变成结构化文本，就能看清冻结与可训练的分界。

[![原论文 Figure 1：The overall architecture of RNGen, showing the music encoder, projector, and LLM components.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e97a2028b006/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e97a2028b006/figure-1.png)

*论文图 1：RNGen 总体架构与 Octuple+ 细节：左侧为乐谱到大语言模型的生成流程，右侧为九属性编码与投影桥接（原论文 Figure 1）。*

原图左侧用雪花表示冻结模块，用火焰表示可训练模块。提示词经过嵌入层与切分器后保持冻结，乐谱经过 MusicBERT 编码后经过可训练的 MLP 投影器，两路向量与对话模板中的音乐标记拼接后进入大语言模型，大语言模型主体冻结而 PEFT 分支可训练。右侧把每个音符的拍号、速度、拍、小节内位置、乐器、MIDI 音高、时值、力度与新增变音记号拼接，经下采样层压缩并叠加位置编码后送入变换器编码器，再经投影器输出。

#### 从乐句切片到结构化文本的走向

原文未披露采样率、帧率与各点张量形状，因此不能编造维度数字，只能定性追踪一次贯穿样本。取一个带乐句边界的 P.DCML 切片为例，同一乐句内全部音符先按 Octuple+ 切分为九属性序列，经下采样得到每个音符一个向量，再由音乐编码器得到语境向量。语境向量经两层 MLP 投影到大语言模型的隐空间，与任务提示拼接后自回归生成按局部调性分组的 JSON 文本，每个和声条目包含时间位置、罗马数字、拼写和弦音及其音级功能角色。

全阶段训练目标均为标准交叉熵，只更新音乐编码器、投影器与大语言模型中的 LoRA 适配器，三者合计约占总参数的 2%。推理阶段不做逐起始点分类，而是一次生成完整分析文本。原文未披露延迟、首次输出时间、RTF 与显存开销，也未给出投影维度与序列长度压缩比，复现时只能沿用原文三阶段流程而不能补算缺失的开销数字。

下面先用同时发声判定的玩具任务检验投影器是否真正连通两个隐空间。该任务只训练投影器而冻结其余组件，若位置、分组与联合三项准确率接近 100%，则说明音乐特征已被映射到大语言模型可用的表示上，为后续复杂和声生成提供前提。

| Model | Position | Group | Both |
| --- | --- | --- | --- |
| RNGen | 99.51 | 99.74 | 99.35 |

该表报告同时发声判定任务的三列准确率，单位均为 %。RNGen 在位置项取得 99.51%，在分组项取得 99.74%，在联合项取得 99.35%。三项均接近全对，表明即使只调投影器，模型也能区分同时发声的音符位置与分组，桥接本身不是瓶颈，后续误差更可能来自调性理解与结构化生成的整合难度。

### Octuple+ 拼写保留与乐句切分的数据增量

#### 第九个属性解决什么异名同音问题

MusicBERT 模型与 RNBert 模型原来只用 MIDI 音高，无法区分异名同音，例如同一键盘位置的两种记谱在功能上可能完全不同。Octuple+ 在原有八元组基础上增加第九个变音记号属性，把 MIDI 音高与变音记号结合后即可恢复乐谱原意的拼写音高。其中变音记号指升降号与还原号等记谱信息，MIDI 音高指不区分拼写的键盘位置，两者互补后编码器才能获得功能和声所需的拼写线索。

实现上每个音符事件原来由八个词嵌入组成 \(E\)，现在扩展为包含变音记号嵌入 \(E_{acc}\) 的序列 \(E'\)，再经下采样层压缩为单个音符向量。为不破坏预训练知识，只把下采样层中新通道对应的切片零初始化，使训练起点仍复现原来的 \(E\)，变音记号在起点贡献为零，随微调逐渐学会利用拼写信息，该设计起到稳定训练的作用。拼写敏感的和弦音识别与音级功能对预测将直接受益，而与拼写无关的维度受益可能较小。

#### 乐句切分与标注完备性的实质增量

数据侧相对 RNBert 模型有三处增量。第一是乐句切分，沿乐句边界切分而非任意小节窗口，以获得调性完整的上下文并降低计算开销。所用 P.DCML 数据集来自 DCML 语料中具有乐句标注的子集，切分后每个样本保持乐句完整性，为调性分析提供连贯语境。第二是增补增六和弦标注，原文指出 RNBert 模型省略了该类型。第三是把次级和弦的标注从仅有级数扩展到同时包含性质，因为完整罗马数字标签需要该信息。

上述处理均未引入外部新标注，中间任务目标均由已有完整分析记录确定性构造或复用逐音符局部调性标签。混合中间任务以均衡混合数据集组织，每个原始乐段按子任务展开为多个问答示例并拼接打乱，使每个示例目标短小而任务专一，降低后学子任务覆盖先学技能的风险。除和声跨度本身外，其余组件任务以参考跨度为条件，首要与次要功能任务还额外获得参考局部调性，从而使损失聚焦于目标音乐属性而不被边界或调性误差混淆。

### 三阶段微调如何分解调性与和声技能

#### 局部调性打底与中间任务分解

第一阶段 SFT-Key 预测局部调性区段，输出为多行紧凑序列，每行给出起始位置、结束位置与对应局部调性。选择该任务打底的原因是罗马数字相对当前起作用的调中心定义，调性错误会系统性影响级数与功能判断。该阶段同时让音乐编码器与大语言模型对齐到有音乐意义的切分任务，为后续阶段提供调性上下文初始化。

第二阶段 SFT-Mixed 把完整分析分解为六类中间生成任务，分别为和声跨度预测、和弦音集合预测、音级功能对预测、性质预测、转位记号预测以及主功能与次功能预测。和声跨度教模型何处变换和声，和弦音与音级功能对教模型识别支撑和声的证据，性质与转位刻画和弦内部结构，主次功能训练和弦根音与局部调性的关系。除和声跨度本身外，其余组件任务均以参考和声跨度为条件，主次功能还额外获得每个跨度的参考局部调性，使损失聚焦于目标属性而不被边界或调性误差混淆。

三阶段共用同一批乐句摘录而不引入外部标注，中间目标是对已有完整标注的重组利用。其中 SFT-Key 复用同一来源数据中的逐音符局部调性标注，SFT-Mixed 由已有完整罗马数字标注记录确定性构造各子任务问答对。这种重组把较粗的监督切分为更细的分析构件，使模型在完整生成前显式学到调性区段、跨度边界与功能关系，为后续整合奠定基础。

#### 混合组批与完整生成目标

SFT-Mixed 不按长串行阶段逐个训练，而是把每个原始乐句样本扩展为每个子任务各一个问答样本，拼接并打乱后在同一训练块内混合训练。每个样本目标短而专一，模型在同一块内见到全部中间技能，降低后学子任务覆盖先学技能的风险。中间任务输出为精简 JSON 列表，已知跨度的任务用标识符引用跨度，和声跨度任务直接输出跨度，保持可解析性而无须复述完整参考上下文。

第三阶段 SFT-RNA 微调完整任务，输入符号音乐与任务提示，输出按局部调性分组的完整 JSON 分析。每个和声条目包含时间位置、罗马数字标记、拼写和弦音与其音级功能角色，要求模型把调性、跨度边界、和弦证据、性质、转位与和声功能整合为可评测的表面记谱。评测除精确起始点级别准确率外，还设局部调性、性质、级数与转位，以及主功能、次功能、次功能存在性、和弦音识别与音级功能对等组件指标，并在适用处区分拼写敏感与音级集合两种变体。这些细粒度指标用于判断分阶段与 Octuple+ 的收益来源，是理解后续表格的关键。

### 生成式框架的竞争力与分阶段收益

#### 评测口径与公平性前提

主评测在 P.DCML 测试集上进行，训练集与测试集均为 P.DCML 划分，指标方向均为越高越好，单位均为 %。为统一口径，AugN11 取 RNconv 而非 RNalt 且不加合成谱以匹配数据增强，Mi20 原来报告固定帧准确率，这里转换为统一的精确起始点准确率。所有大语言模型主干均来自 Qwen-2.5 Instruct 系列，默认使用 7B 变体。符号音乐任务无人工听测与神经代理之分，均为基于标注的准确率，不存在听众数与置信区间问题。

正文报告的主对比趋势是 RNGen 超过复现的 AugN11、Mi20 与 ChordGNN 系列，但仍落后于 RNBert 分类器。原文给出 AugN11 完整准确率为 39.03%，Mi20 为 39.42%，ChordGNN 为 45.04%，ChordGNN 加后处理为 48.38%，RNBert 为 64.49%，RNGen 7B 为 52.85%，RNGen 14B 为 54.60%。差距分布在局部调性、性质、级数与转位多个维度，表明剩余误差不是单一标签类型所致。14B 相对 7B 整体提升，但级数项提升幅度小，原文提示主干增大并非单调解决全部组件。

下面展示分阶段协议在相同 7B 主干下的对照，该表是判断训练设计的直接证据。表中训练流程、模型、完整准确率、局部调性、性质、级数与转位共七列，行分别为直接微调、经局部调性再微调完整任务、以及完整三阶段流程。

| Training Procedure | Model | RNA | K | Q | D | I |
| --- | --- | --- | --- | --- | --- | --- |
| SFT-RNA only | 7B | 29.44 | 73.53 | 59.45 | 46.08 | 64.48 |
| SFT-Key →SFT-RNA | 7B | 50.18 | 77.78 | 76.79 | 64.57 | 79.00 |
| SFT-Key →SFT-Mixed →SFT-RNA | 7B | 52.85 | 78.91 | 79.12 | 67.58 | 80.80 |

该表数值显示直接 SFT-RNA 仅取得 29.44%，局部调性准确率为 73.53%，性质为 59.45%，级数为 46.08%，转位为 64.48%。加入 SFT-Key 后完整准确率升至 50.18%，再插入 SFT-Mixed 后进一步升至 52.85%。相对两阶段流程，三阶段在局部调性、性质、级数与转位上分别高出 1.13、2.33、3.01 与 1.80 个百分点，其中性质与级数差值更大，与中间任务提供的性质与功能监督一致。

主干规模探测沿用 SFT-Key 到 SFT-RNA 路径而非完整三阶段，以控制计算量并保证各主干训练流程相同。正文描述从 1.5B 到 14B 完整准确率大幅上升，从 1.5B 到 7B 增益尤其大，从 7B 到 14B 增益变小，呈现可能的收益递减。同一范围内局部调性预测曲线处于窄带，提示局部调性瓶颈更多受音乐编码器、监督或调性含混本身限制，而非仅靠增大语言模型就能解决。

### 拼写信息、编码器适配与切分策略的消融证据

#### 变音记号带来何处提升

Octuple+ 消融固定 SFT-Key 到 SFT-RNA 协议，仅改变符号音乐切分方式，分别在 7B 与 14B 主干下对比原始 Octuple 与 Octuple+。若拼写信息有效，则拼写敏感的和弦音 F1 与音级功能对 F1 应先改善，再带动完整准确率。下表为该对照的直接证据，列分别为模型、切分方式、完整准确率、和弦音 F1 与音级功能对 F1。

| Model | Tokenization | RNA | CT-F1 | TF-F1 |
| --- | --- | --- | --- | --- |
| 7B | Octuple | 48.64 | 71.34 | 61.08 |
| 7B | Octuple+ | 50.18 | 73.90 | 64.05 |
| 14B | Octuple | 53.13 | 76.90 | 68.03 |
| 14B | Octuple+ | 54.68 | 77.92 | 69.94 |

该表显示 7B 下完整准确率从 48.64% 升至 50.18%，和弦音 F1 从 71.34% 升至 73.90%，音级功能对 F1 从 61.08% 升至 64.05%。14B 下完整准确率从 53.13% 升至 54.68%，和弦音 F1 从 76.90% 升至 77.92%，音级功能对 F1 从 68.03% 升至 69.94%。两档主干模式一致，但 14B 增益更小，表明更大语言模型可部分补偿缺失的拼写线索，但显式拼写输入仍然有用。

#### 领域编码器与乐句上下文的作用

编码器对照固定训练流程，仅改变音乐编码器是通用预训练的 MusicBERT 还是经和声微调的 RNBert。正文指出无 SFT-Mixed 时 RNBert 优势尤其明显，因为模型更依赖编码器已有的音乐结构。加入 SFT-Mixed 后差距缩小，因为中间任务显式训练了和声子技能，部分补偿了通用编码器的不足，但完整准确率与级数准确率仍可见 RNBert 的剩余优势，说明领域适配提供的功能和声知识未被完全替代。

切分策略对照只在 SFT-Key 阶段进行，以节省计算量，逻辑是若在基础调性任务上已有实质优势，后续可直接采用乐句数据集而无须对每个下游任务重复比较。下表为使用 RNBert 编码器时两种切分的局部调性准确率对照，单位均为 %。

| Slicing Strategy | Key Accuracy |
| --- | --- |
| Measure-based | 73.90 |
| Phrase-based | 79.46 |

该表显示按小节切分取得 73.90%，按乐句切分取得 79.46%，后者高出约 5.56 个百分点。结果支持音乐连贯片段比任意小节窗口更适合调性分析的假设，但原文未报告该切分在完整生成任务上的重复对照，因此不能把该单点增益直接外推为完整任务的同等提升，这是未验证的范围。

### 边界、代价与复现前提

RNGen 的首要边界是可解释性尚未实现。模型输出包含拼写和弦音与音级功能角色等可分解字段，但原文明确表示尚未产生经过验证的解释，未来需要配对专家撰写的分析理由数据，并对链式推理式的和声论证做谨慎验证。把当前结构化标签直接当作理由是不成立的，复现时应只评估标签与组件准确率，不应虚构解释得分。

工程代价集中在序列长度与数据依赖。模型目前近似按音符级别表示音乐，靠注意力推断同时发声的内部结构，导致输入序列长而计算开销大。原文提出未来可用按起始点压缩的表示，把同一时刻发声的全部音符编码为单个音乐词元，以更好暴露和弦内部结构并大幅缩短序列。乐句切分依赖乐句标注，研究所用乐句子集均具备该标注，缺失该上下文时难以直接复用同一策略，增六和弦与次级和弦性质的完备标注也影响标签完整性。

主干增大已现收益递减，更可能的改进来自更广更多样的分析数据。从较小主干增至 7B 量级时完整生成提升明显，由 7B 增至 14B 量级时增益收窄，原文判断应以更大主干与更完整的训练安排重新检验。局部调性预测在同一区间内始终处于较窄波动带，更多受制于音乐编码器、可用监督或调性本身的歧义，而非仅靠增大语言模型容量即可解决。

复现前提方面，作者代码与数据仓库当前可用，自述文件覆盖安装与微调但完整性为部分，需要自行补齐提示词模板与超参细节。权重是否提供下载与系统是否可直接运行在所给材料中未明确，第三方存档链接只证明论文提及该地址。计算硬件、训练耗时、推理延迟与显存均未披露，所给材料未见附录，复现时应以论文正文与可用仓库为准，不猜补未展示的参数与表格行。

分阶段监督的隔离设定与完整推理的整合要求构成主要边界。中间阶段除和声跨度预测外均以参考跨度为条件，主要功能与次级功能预测还额外获得参考局部调性，使损失聚焦于目标属性而不被边界或调性误差干扰。完整生成阶段则需在无参考条件下同时整合调性、边界、和弦证据、性质、转位与功能，并按局部调性分组输出包含时间位置、罗马数字标签、拼写和弦音及其音级功能角色的结构化结果。评估除精确起始点准确率外还分解为调性、性质、音级、转位、主要功能与次级功能及其存在性、和弦音识别与音级功能对等组件，并在适用处区分拼写敏感与音高类别两种变体。复现时应在同一划分与同一指标下逐项核对，不把平均改善误读为逐组皆优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号音乐输入，无采样率与帧率披露，采用 Octuple+ 九属性音符表示与乐句切片，输出为按局部调性分组的结构化文本，原文未披露前瞻延迟与 RTF
- **训练与评测数据**：训练与评测均使用 P.DCML 划分，该子集源自带乐句标注的 DCML 语料库，预处理沿用 RNBert 并增补增六和弦与次级和弦性质标注，具体时长与样本数原文未披露
- **算力与训练耗时**：原文仅说明获得慕尼黑工业大学数据分析与机器学习课题组计算资源支持，未披露 GPU 型号数量与各阶段训练步数耗时
- **核心超参数与配置**：大语言模型为 Qwen-2.5 Instruct 系列默认 7B 另含 1.5B 3B 14B 对比，音乐编码器为 MusicBERT 或 RNBert，双层 MLP 投影器加 LoRA 适配器共约 2% 参数，标准交叉熵目标配三阶段微调
- **推理速度与部署开销**：推理为自回归生成完整罗马数字分析文本，原文未披露 RTF 延迟吞吐显存占用与各变体参数总量
- **开源产物与协议状态**：作者代码与数据仓库当前可用，地址为 https colon 双斜线 github 点 com 斜线 Hurwitzzz 斜线 RNGen，自述文件覆盖安装与微调但完整性为部分，第三方存档链接仅证明论文提及该地址
- **附录与补充材料要点**：所给材料未见附录，提示词模板输出格式模板与 P.DCML 构成细节原文称见补充材料

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完整三阶段 RNA 52.85% 显著高于直接 SFT-RNA 的 29.44% 与两阶段的 50.18%，且五列均为最高。

- 核心优势：Octuple+使 7B 拼写敏感 CT-F1 由 71.34% 升至 73.90%、TF-F1 由 61.08% 升至 64.05%，14B 亦一致提升。

- 核心优势：乐句切片 SFT-Key 达 79.46% 高于小节切片 73.90%，投影器玩具任务三项准确率均超 99.3%。

- 主要短板：RNGen 14B 的 RNA 54.60% 显著低于 RNBert 的 64.49%，且 K 与 D 存在反例，未实现全面领先。

- 主要短板：输入文本表 4 列序错位需以表 3 锚定，MusicBERT 分量列不宜强引，存在表格呈现缺陷。

- 主要短板：原文未披露训练时长、显存占用与推理时延及解码温度束宽等关键复现配置。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
