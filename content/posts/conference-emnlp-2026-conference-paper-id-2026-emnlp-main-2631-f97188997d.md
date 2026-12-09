---
title: "HarmoLoRA: Commit-Stage Update Admission in Low-Rank Adaptation for Continual Speech Recognition"
date: 2026-11-30
draft: false
description: "论文把持续语音识别的难题界定为训练后提交阶段应接纳多少新残差，提出 HarmoLoRA 以历史张成投影加秩闭合残差路径和字典序近优规则在单一合并模型上实现接纳，并在多组语音领域顺序上取得更低词错误率与更少遗忘，代价是仅用当前任务合并验证做守卫而不保证旧任务单调不退化。"
tags: ["持续学习", "LoRA", "模型融合", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "提交阶段接纳系数：面向持续语音识别的低秩更新持久化抉择"
paper_digest_original_title: "HarmoLoRA: Commit-Stage Update Admission in Low-Rank Adaptation for Continual Speech Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2631"
paper_digest_workbench_source_sha256: "eb080b0e16b595ca1bdc14e6393e3cb959bc56233f4659714ab40f8ba3f94676"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2631/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2631.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把持续语音识别的难题界定为训练后提交阶段应接纳多少新残差，提出 HarmoLoRA 以历史张成投影加秩闭合残差路径和字典序近优规则在单一合并模型上实现接纳，并在多组语音领域顺序上取得更低词错误率与更少遗忘，代价是仅用当前任务合并验证做守卫而不保证旧任务单调不退化。"
paper_digest_reader_sections: [{"heading":"无回放单模型约束下持续语音识别为何需要提交接纳决策","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"HarmoLoRA 五环流水线：投影分解、秩闭合路径与近优最小接纳","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"历史投影实现、秩约束实现与合并验证选择边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果与长序列结果：最终状态、轨迹平均与保持指标如何同时改善","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"接纳系数、实现误差与候选损失如何证明增益不止于缩小更新","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证部署条件与复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hanyang University, Seoul, Republic of Korea"],"name":"Ye-Eun Ko"},{"affiliations":["Hanyang University, Seoul, Republic of Korea"],"name":"Ji-Eun Choi"},{"affiliations":["Hanyang University, Seoul, Republic of Korea"],"name":"Dong-Hyun Kim"},{"affiliations":["Hanyang University, Seoul, Republic of Korea"],"name":"Joon-Hyuk Chang"}]
paper_digest_abstract_sha256: "cfe53b2e35965605500b9fb325011e7a1a40d0725b440e0c4ab553244dd0e18c"
paper_digest_sidecars: {"citation.bib":{"sha256":"7bbfe19e6afe19d5cd87658cc4861a3e9518725b18fd6a555b32f0c4af1781c2","url":"/audio-research-portal/client/papers/2026-11-30/conference-f97188997df7af40556a8f56/citation.bib"},"citation.json":{"sha256":"ef336e1cc9c5e9c74a5b4e472d219a874be47b732ccb56ff7d286201ecef1504","url":"/audio-research-portal/client/papers/2026-11-30/conference-f97188997df7af40556a8f56/citation.json"},"citation.ris":{"sha256":"f062a0d8528b4b1c35cb7cd57f8e573cc26920b679b25a4f82ca57d0b21d7c4e","url":"/audio-research-portal/client/papers/2026-11-30/conference-f97188997df7af40556a8f56/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fc6994b371d595868532a5dc65f72816fa0e2ccd7cde7905b5f2b030171cad24","url":"/audio-research-portal/client/papers/2026-11-30/conference-f97188997df7af40556a8f56/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2631"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2631"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2631"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2631/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2631.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e39273a00141d43157b2f989eeabad9493a62cd63f0ff628c5a0e39b41db9de3"
paper_digest_api_reader_plan_sha256: "295f99fecd047730356ae5c799258df84d731c4e6115ef1b97d597d0fe4e9dcb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6fb642a1576ba101fff025b30ee2c533e32d2ac252b16a08aadf916471d9131f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1a5532aaea3f42f70fb357c71dcdaa407c3003da52c9a3ca2c7737ecb6ff8c1a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5869f2b2beb8f0fc39ae22e1eec1ea25b28d52ad08a9b7c6cdb6af83ee5280b5"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5a6d3fc492d1dcd42264e247f3ae6ae3a475c18db55b114c5431d8b51a0e17e8"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "LoRA"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 提交阶段接纳系数：面向持续语音识别的低秩更新持久化抉择

> 英文题目：*HarmoLoRA: Commit-Stage Update Admission in Low-Rank Adaptation for Continual Speech Recognition*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2631`
> DOI：`10.18653/v1/2026.emnlp-main.2631`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2631/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2631.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 8.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ye-Eun Ko：Hanyang University, Seoul, Republic of Korea
- Ji-Eun Choi：Hanyang University, Seoul, Republic of Korea
- Dong-Hyun Kim：Hanyang University, Seoul, Republic of Korea
- Joon-Hyuk Chang：Hanyang University, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 本文研究无回放持续自动语音识别，输入为按领域依次到达的语音与转写对，输出为服务全部已见领域的单一合并识别模型，且适配时只能使用当前领域数据，推理时不提供任务标识也不做分支路由。各领域共享音素结构、转写目标与解码侧子词空间，却在说话人、通道、噪声、说话风格与词汇覆盖上存在差异。直接把每轮低秩适应（Low-Rank Adaptation, LoRA）更新全部累加，默认所有更新相互兼容，容易覆盖此前有用的识别行为而产生灾难性遗忘。已有持续低秩适应多在训练阶段加正交或抗干扰约束，缺少对训练完成后应将多少残差信息写入持久模型的提交阶段决策。

**核心思路与方法架构：** 与直接累加原始更新的最接近基线相比，本文增量在于训练后把已训更新分解为历史跨度分量与残差分量，并只在秩约束实现后的候选上做最小残差准入选择，其余训练流程保持不变。单条样本先经冻结的 Whisper small 主干前向，当前任务在注意力投影上挂接秩为 4 的新鲜 LoRA 分支并仅用当前领域数据训练，得到原始有效更新。系统把该更新与已提交更新向量化并拼接，用格拉姆矩阵伪逆求历史跨度投影，构造候选向量与层级矩阵，再对每层做截断奇异值分解回到原始秩类，经临时合并后用当前任务合并验证损失做字典序约束选择，把最小残差且损失接近最优的候选写入单一持久检查点，全程无需回放、标识、路由或门控。

**关键实验与核心代价：** 在 LibriSpeech-other、CHiME3 与 TED2 构成的 3 个三领域顺序上，以词错率 WER（词错率，越低越好 ↓）为指标，HarmoLoRA 的终态 Last WER 分别为 12.50%、12.77% 与 12.97%，低于各顺序下最强非本文基线的 13.60%、13.57% 与 13.20%，轨迹平均 Avg WER 也同时最低，分别为 15.56%、14.60% 与 17.39%。其中顺序 2 最强的 13.57% 来自 L2P，顺序 3 最强的 13.20% 来自 EWC，但原文明确 L2P 为任务无关提示选择的参考，不与单模型约束直接可比。三顺序平均的 WER 空间后向迁移 BWT 为 0.08，遗忘为 0.65，均为同期最好，6 领域长流顺序 4 的 Last WER 为 13.68%，Avg WER 为 15.63%，同样领先并列最优保持。本研究以可核对的 WER 为主，未涉及人工主观平均意见分听测，也未使用神经代理指标替代。关键诊断显示残差范数封顶对照终态更差，秩约束实现相对误差仅为 10-2 量级，而候选损失表证实 CHiME3 在最小损失 0.75 处选择了更小的 0.50，训练代价为单张 NVIDIA RTX A6000 GPU 上每任务约 0.5 小时，原文未报告实时率或推理时延实测。

**适用边界与深读导览：** 结论仅在无回放单模型部署约束、Whisper small 注意力投影秩为 4、残差网格为 6 点与容差为 0.1 的条件下成立，附录 A.7 至 A.12 的容差、网格、阶段、循环与近年方法比较均切换为秩为 8，不可与主秩为 4 结果直接混比。长流顺序 4 在原文中定位为诊断而非主证据，且 Whisper 预训练语料构成不公开而无法排除对公开评测语料的先验接触。部署时仍需考虑敏感语音留存与转写错误下游影响，方法本身不提供对历史任务单调不遗忘的保证。欲深究投影伪逆构造、秩闭残差路径与字典序选择公式，可查阅下文方法概述和架构与实验结果中的候选损失与系数分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无回放单模型约束下持续语音识别为何需要提交接纳决策

论文研究的是部署中常见的持续语音识别设定。系统依次遇到多个语音领域，只能使用当前领域数据做适配，不能存储或回放旧领域语音，也不能在测试时使用任务或领域标识，更不能为每个领域保留分支并做路由选择。最终要求始终只维护一个合并后的识别模型。这一约束把记忆与计算负担都压到单一参数集合上。

语音领域之间并非互不相干的分类任务。演讲、有声读物、噪声实录、播客与网络视频在说话人、信道、噪声、风格和词汇覆盖上差异明显，但共享发音结构、转写目标与解码侧子词空间。此前已提交的更新方向可能对新领域仍有帮助，完全隔离每个更新反而浪费表达能力。问题于是从如何隔离转向应向持久模型接纳多少新增信息。

已有持续低秩适配工作多在训练阶段做文章，例如鼓励正交子空间、设计干扰感知适配或引入小任务模块。这些做法控制的是当前任务如何学出更新，没有回答学完之后应把哪一部分变为持久知识。若把每个原始低秩更新直接相加，相当于默认所有更新彼此兼容。在无回放条件下，当前领域特有的信道或风格修正可能干扰已有识别行为，导致灾难性遗忘。

论文据此提出提交阶段更新接纳这一独立问题。提交指把选定更新写入持久模型，合并指把候选更新临时加回骨干权重以便验证与推理。训练仍只用当前任务识别目标，不加蒸馏、正交或持续学习损失。决策发生在训练之后，依据是已实现为秩约束候选的合并验证损失，而非理想化全秩向量之间的几何距离。旧任务无数据可用，因此该验证只充当当前任务可塑性守卫，不对旧任务给出全局低损失保证。

具体执行上，该算子先把当前已训好的更新分解为历史跨度分量与跨度外残差分量，前者是当前更新落在已提交方向张成空间中的投影，并非重复叠加旧知识，后者代表新领域带来的新增方向。随后沿残差接纳系数构造从纯历史分量到原始更新的候选路径，每个候选都经截断奇异值分解回到原始低秩类别，再临时合并回骨干权重做验证。选择时先保留验证损失接近最优候选的近优集合，再在其中取最小残差系数。首个任务因无历史跨度而直接提交原始更新，后续任务均在同一持久模型上重复训练、分解、实现与选择闭环，全程无需回放旧数据，也无需任务标识与多分支判断。

### HarmoLoRA 五环流水线：投影分解、秩闭合路径与近优最小接纳

整体流程可沿一个任务的更新走一遍。先冻结骨干并为当前任务训练一套全新的低秩分支，得到跨所有适配层的有效更新向量。随后把该向量分解为历史范围分量与正交残差分量，前者落在已提交方向张成的子空间内，后者位于其正交补空间。再用接纳系数对残差缩放，构造从纯历史分量到完整原始更新的连续路径。

下图左侧展示了冻结预训练权重与新旧分支的关系，右侧同时给出几何分解与验证选择逻辑，阅读时可先看主干箭头再看汇合点。图中用雪花标记冻结部分，用火焰标记当前可训练分支，旧任务分支已变为冻结的已提交更新。右侧向量图把历史分量画成平面，残差画成与之垂直的向量，候选更新则是两者按系数合成的结果。

[![原论文 Figure 1：Overview of HarmoLoRA. After the LoRA update for a task is trained, it is projected onto the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-1.png)

*论文图 1：提交流程总览：历史方向投影、秩约束候选实现、合并验证与单一模型提交的闭环（原论文 Figure 1）。*

像素层面可核对三处细节。左图底部旧任务的两个低秩因子均已冻结，右下当前任务的两个因子仍为可训练状态，3 组向量 d1、d2 与 dt 均指向上方的同一选择模块。中间损失曲线横轴为接纳系数，纵轴为合并验证损失，红色虚线为近优阈值，绿色圆圈标出满足阈值的最小系数。右图下方用浅蓝与橙色小条表示历史部分与残差部分随系数增大的占比变化。

选定过程采用字典序约束规则。先计算每个秩约束候选在当前任务合并验证集上的损失，找出最小损失与零残差损失，再按固定容差划出近优集合，最后在集合中取最小接纳系数。选中者不一定是损失最小者，也不按与原始更新的距离选择。选中更新被加进持久权重并保存为未来投影的历史方向，推理时仍是单一模型，无需额外分支。

### 历史投影实现、秩约束实现与合并验证选择边界

历史投影通过已提交更新矩阵实现。把此前每个任务的已提交更新向量化并按固定层序拼接为矩阵，其列向量张成历史子空间。当前更新与该矩阵的内积经跨层弗罗贝尼乌斯内积求和得到，格拉姆矩阵求伪逆后得到投影系数，系数与历史矩阵相乘即得历史分量，余量即为残差。实现时不显式构造标准正交基，第一个任务因无历史而直接提交原始更新。

残差路径的离散候选集合固定为 0、0.125、0.25、0.5、0.75 与 1.0。系数为 0 对应纯历史投影，系数为 1.0 对应原始更新。由于投影与混合可能破坏每层秩为 r 的结构，每个候选需按层做截断奇异值分解，投影回原始低秩类别后再做验证。原文强调该步不是选择标准，而是保持候选类别封闭，使决策面向真实可部署的更新，而非理想全秩向量。

#### 训练冻结与梯度边界

训练阶段冻结 Whisper small 骨干，只更新当前任务新初始化的低秩分支，适配注意力投影模块。主实验秩为 4，缩放为 8，丢弃率为 0.05。优化采用预热 1,500 步与峰值学习率 1.0×10-4。选择阶段不做反向传播，只是把候选临时合并进骨干并计算识别损失，因此梯度只存在于当前任务适配阶段，不存在于提交决策阶段。

#### 系数选择与存储一致性

合并验证损失记为候选临时合并后的识别损失，最小候选损失与零残差损失共同决定近优阈值，容差固定为 0.1 且不按顺序单独调参。选中系数对应的有效更新经秩约束实现后写入持久模型，其向量化形式存入历史矩阵，供后续任务投影使用。秩约束作用于任务更新层面，但部署系统始终是单一合并模型，从而保证存储的已提交更新与未来投影口径一致。

### 主结果与长序列结果：最终状态、轨迹平均与保持指标如何同时改善

评测协议把公平性放在前面。所有方法从同一预微调检查点出发，使用相同数据划分与解码设置，每个任务只见当前适配子集，候选方法用任务专属合并验证子集做选择。指标包含最终状态词错误率、轨迹平均词错误率、词错误率空间后向迁移与遗忘。前两者越低越好，后向迁移越高越好，遗忘越低越好。主实验 3 个三领域顺序各跑 3 个随机种子并报告均值与标准差，骨干为冻结的 Whisper small，低秩分支只作用于注意力投影，单模型约束下不使用回放与任务标识。

主结果文字报告显示，所提方法在 3 个顺序的最终词错误率分别为 12.50%、12.77% 与 12.97%，轨迹平均分别为 15.56%、14.60% 与 17.39%，均为同期最低。相对各顺序最强非本方法结果，最终状态分别低 1.10、0.80 与 0.23 个百分点。直接累加原始更新的方法出现明显的顺序敏感退化，提示无约束提交在领域变化时不稳定。正交与干扰感知两类低秩基线强于直接累加，但在最终与轨迹平均上仍落后，说明训练不变时提交阶段接纳决策仍有增益。

#### 六领域长序列诊断

6 领域长序列用于检验更长异构流中的保持能力，其领域组成与流长度均不同于主实验。比较时最终词错误率与轨迹平均越低越好，后向迁移越高越好，遗忘越低越好，所有行共享同一骨干、同一秩与同一单模型约束，任务无关提示方法仅作参考而不直接参与单模型比较。理解该表需要把最终状态与轨迹平均结合起来，前者只看终点，后者反映中间稳定性。

| Method | Last(↓) | Avg(↓) | BWT(↑) | Forgetting(↓) |
| --- | --- | --- | --- | --- |
| EWC | 18.85 | 17.76 | -3.08 | 3.38 |
| IncLoRA | 23.78 | 17.74 | -11.84 | 11.84 |
| L2P | 14.98 | 15.82 | -2.22 | 2.22 |
| O-LoRA | 14.68 | 16.63 | -1.04 | 1.36 |
| InfLoRA | 14.85 | 15.98 | -2.24 | 2.24 |
| HarmoLoRA | 13.68 | 15.63 | -1.04 | 1.18 |

表中所提方法最终为 13.68%，平均为 15.63%，均为最低。相对直接累加，最终低 10.10 个百分点，平均低 2.11 个百分点，遗忘低 10.66 个百分点。相对正交子空间方法，最终与平均各低 1.00 个百分点，后向迁移同为 -1.04，遗忘从 1.36 降至 1.18。负的后向迁移表明最终状态平均仍劣于各旧任务历史最优，但遗忘最低说明退化幅度最小，改善应理解为经验性保持而非单调保护。

#### 分阶段表现与轨迹曲线

下表进一步给出秩为 8 时每个适配阶段后三领域词错误率与算术平均，可观察中间状态而非仅终点。首任务后两种方法结果相同，是因为尚无历史范围可供接纳，差异从第二个任务开始出现，平均为三域等权平均。该表与轨迹图共同说明，早期提交决策会影响后续历史范围的构成，进而影响后续残差接纳的选择空间。

| Method | Adaptation Stage | CHiME3 | LibriSpeech-other | TED2 | Avg |
| --- | --- | --- | --- | --- | --- |
|  | After Task 1 (CHiME3) | 34.1 | 17.5 | 13.2 | 21.60 |
| IncLoRA | After Task 2 (LibriSpeech-other) | 32.9 | 9.9 | 10.7 | 17.83 |
|  | After Task 3 (TED2) | 31.5 | 13.4 | 4.7 | 16.53 |
|  | After Task 1 (CHiME3) | 34.1 | 17.5 | 13.2 | 21.60 |
| HarmoLoRA (τ = 0.1) | After Task 2 (LibriSpeech-other) | 29.5 | 9.1 | 10.3 | 16.30 |
|  | After Task 3 (TED2) | 28.3 | 10.7 | 4.5 | 14.50 |
|  | After Task 1 (CHiME3) | 34.1 | 17.5 | 13.2 | 21.60 |
| HarmoLoRA (τ = 0.01) | After Task 2 (LibriSpeech-other) | 28.2 | 9.2 | 9.2 | 15.53 |
|  | After Task 3 (TED2) | 26.2 | 10.3 | 4.2 | 13.57 |

下面 4 个子图横轴均为任务数，纵轴均为平均词错误率，数值越低越好。阅读时先看纵轴量程再比较同横坐标下 4 条曲线的上下关系，不宜跨子图直接比较绝对值，因为各顺序起点领域不同。红色实线代表所提方法，蓝色实线代表直接累加，其余两条分别对应正交与干扰感知低秩方法，终点高低直接对应表中最终词错误率排序。

[![原论文 Figure 2：WER trajectories by task for IncLoRA, O-LoRA, InfLoRA, and HarmoLoRA.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-2.png)

*论文图 2：四个领域顺序下平均词错误率随任务数变化的轨迹，比较直接累加与约束方法（原论文 Figure 2）。*

对照 4 个子图可以发现，顺序 1 中所提方法终点最低，直接累加在第二个任务后仍处高位。顺序 2 中直接累加在第三个任务后明显上扬至 22% 以上，而所提方法保持下降。顺序 3 中三方法起点接近 23%，终点所提方法最低。顺序 4 长序列中直接累加在第 6 个任务后跃升至 23% 附近，其余 3 条保持在 13% 至 14% 区间，所提方法终点仍最低。个别中间点曾出现基线接近的情况，但终点优势稳定，不存在某条曲线在全部中间点全面最优的夸大表述。

### 接纳系数、实现误差与候选损失如何证明增益不止于缩小更新

接纳系数诊断首先表明选择不是固定收缩。下表列出 4 个顺序的选中系数，首任务按约定记为 1.0，因为此时无历史范围可供投影，不应解读为首个数据集本身需要全量提交。从第二个任务起，系数随当前领域与已累积历史共同变化，覆盖 0 到 1.0 的全范围。行为顺序编号，列为任务位置，数值为选中接纳系数，短横表示该顺序无此任务，这为后文结合损失景观理解保守选择提供了位置索引。

| Order | Task1 | Task2 | Task3 | Task4 | Task5 | Task6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0 | 0.75 | 0.25 | – | – | – |
| 2 | 1.0 | 0.25 | 0.50 | – | – | – |
| 3 | 1.0 | 0.125 | 0.25 | – | – | – |
| 4 | 1.0 | 0.25 | 0.125 | 0.125 | 0.0 | 1.0 |

表中同一领域在不同历史下取值不同。噪声域在顺序 1 中为 0.75，在顺序 2 中为 0.50，在顺序 4 末尾为 1.0。有声读物域在演讲域之后为 0.25，在其他顺序中降至 0.125。播客域在长序列中选中 0，含义是只提交其历史投影的秩约束实现，而非丢弃该任务训练。末尾噪声域选中 1.0，说明此前已有的演讲、网络视频、读物、众包与播客方向仍不足以覆盖其噪声修正，验证支持全量接纳。

#### 合并验证损失景观

下图为顺序 2 中有声读物域的合并验证损失随系数变化，横轴为残差系数，纵轴为合并验证损失。阅读时先看横轴 6 个离散点，再看纵轴在 0.25 处形成谷底，最后看虚线阈值与星形标记是否重合。该景观直接对应字典序约束规则，前半段反映历史复用是否足够，后半段上升反映全量残差引入的偏离。

[![原论文 Figure 3：Candidate merge validation loss landscape for LibriSpeech-other in the Order 2 diagnostic stream.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-3.png)

*论文图 3：顺序 2 中有声读物域候选损失随残差系数变化曲线，最优点与选择点重合（原论文 Figure 3）。*

该曲线从系数 0 的约 7.06 下降至 0.25 的最低点，随后在 0.50 略升并在 0.75 与 1.0 快速上升至 7.14 与 7.28 附近。虚线近优阈值紧贴谷底，方形最低点标记与星形选择标记重合于 0.25，表明此时最小损失与最小近优系数一致，原始全量候选明显更差。结合提交机制看，历史投影已覆盖大部分可复用方向，只需少量残差即可保持当前任务合并后性能。

下图为同一顺序噪声域的景观，形状与结论不同。阅读时注意纵轴量程集中在 8.24 至 8.33 之间，曲线从 0 快速下降至 0.50 附近走平，0.75 略低于 0.50，1.0 回升，重点观察阈值同时覆盖哪两个点。该对比说明同一规则在不同领域会产生分离或重合两种结果，而非预设固定收缩比例。

[![原论文 Figure 4：Candidate merge validation loss landscape for CHiME3 in the Order 2 diagnostic stream.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cb685a571365/figure-4.png)

*论文图 4：顺序 2 中噪声域候选损失曲线，最优点在 0.75 而保守规则选择 0.50（原论文 Figure 4）。*

该景观的最低损失在 0.75，星形选择在 0.50，两者分离但均位于虚线阈值之下或附近。阈值计算为最小损失加 0.1 倍的零残差与最小损失之差，因此 0.50 虽非全局最小仍属近优，规则按字典序取更小系数。这直接证明方法既非固定收缩，也非简单取最小损失或取原始更新，而是在实现后验证损失约束下优先复用历史方向。

#### 秩约束误差与近期方法对照

秩约束实现误差与范数上限对照进一步分离效应。下表报告顺序 2 诊断流中选中更新经截断奇异值分解回到原始秩类别时的相对误差。首任务误差为零是因为原始更新本就满足秩约束，后续任务报告相对已提交更新范数的平均与最大误差，候选均在实现后参与验证，因此分解损伤会直接体现在合并验证损失中。

| Task | Domain | Selected η | Committed norm | Mean SVD rel. error | Max SVD rel. error |
| --- | --- | --- | --- | --- | --- |
| 1 | TED2 | 1.000 | 1.86541 | 0.0000 | 0.0000 |
| 2 | LibriSpeech-other | 0.250 | 0.84094 | 3.55 × 10−2 | 7.38 × 10−2 |
| 3 | CHiME3 | 0.500 | 0.23055 | 1.04 × 10−3 | 2.52 × 10−3 |

表中有声读物域平均相对误差为 3.55 × 10−2，最大为 7.38 × 10−2，噪声域平均为 1.04 × 10−3，最大为 2.52 × 10−3。结合实现后验证的设计，若分解严重损伤候选，损失会直接反映退化，因此小误差加验证后选择共同说明增益不由分解失配主导。文字报告的上限对照变体保留相同投影但显式限制新增残差范数，其最终状态在三顺序均劣于所提方法，平均仅在顺序 3 略低，表明单纯缩小残差不能稳定复现终点性能。

近期持续低秩方法的复现比较把结论置于更宽方法系中。下表为秩为 8 时同一噪声到演讲顺序下的复现结果，各行共享同一语音复现协议而非照抄原论文数字，方向为最终与平均越低越好，后向迁移越高越好，遗忘越低越好，默认容差 0.1 为主要参考，0.01 为敏感性设置。

| Method | Last (↓) | Avg (↓) | BWT (↑) | Forgetting (↓) |
| --- | --- | --- | --- | --- |
| LoRA P&M (Qiu et al., 2025) | 13.97 | 17.51 | 0.20 | 0.90 |
| C-LoRA (Zhang et al., 2025) | 14.60 | 18.18 | -0.85 | 1.15 |
| GainLoRA (Liang et al., 2025) | 14.73 | 17.74 | -0.45 | 0.85 |
| JANUS-LoRA (Chen et al., 2026) | 15.23 | 18.44 | -0.35 | 0.95 |
| HarmoLoRA (τ = 0.1) | 14.50 | 17.47 | -0.20 | 0.80 |
| HarmoLoRA (τ = 0.01) | 13.57 | 16.90 | 0.45 | 0.55 |

表中默认设置最终为 14.50%，平均为 17.47%，后向迁移为 -0.20，遗忘为 0.80。相对 3 类近期方法，最终与平均分别低 0.10 至 0.73 个百分点与 0.27 至 0.97 个百分点，后向迁移高 0.15 至 0.65 个百分点，遗忘低 0.05 至 0.35 个百分点。扰动后合并复现在最终上低 0.53 个百分点但平均高 0.04 个百分点，说明优势集中于轨迹稳定性而非所有单点。更严格容差在该表中四列均为最好，但因属敏感性设置，仍以默认设置为主要设计参考。

### 适用边界、未验证部署条件与复现核对清单

结论的适用范围首先受约束限定。所有保持性结论都是在无回放、单一合并模型、无任务标识与无推理路由条件下的经验结果。选择规则只用当前任务合并验证做可塑性守卫，不对旧任务施加显式约束，因此正的后向迁移与低遗忘不宜读作对每个旧任务的单调保护。长序列第 4 顺序在原文中明确为诊断而非主要比较证据，更长流仍需补充评估。

评测覆盖也存在边界。主实验固定为 Whisper small 并只适配注意力投影模块，秩为 4，候选网格与容差分别固定为六点集合与 0.1。更大骨干、不同适配位置、不同秩、多语种与流式识别可能改变更新几何与最优接纳，附录秩为 8 的敏感性显示容差收紧可进一步改善，但未改变默认设置为主要参考的定位。预训练语料组成不完全公开，无法排除对公开评测语料的既有接触。

复现核对需区分三件事。代码、权重与数据的公开状态在原文中均未披露，本次也未发现可验证的作者资源，因此不应声称可直接运行。训练与评测的数据划分、解码设置与随机种子协议已交代清楚，具备按描述重建流程的信息基础。附录对实现误差、候选损失、网格容差、循环重访与近期方法复现的补充，可作为核对中间现象的清单，但附录许可与失效案例的细节仍以原文为准。

工程选型上，若部署要求单模型、无旧数据留存且领域共享发音与解码结构，该提交算子提供了一种低成本的后训练守卫：先学出当前领域更新，再在秩约束候选上用合并验证选最小近优系数。若场景允许回放、任务标识或分支路由，或领域标签空间完全不相交，则正交隔离或记忆类方法的相对收益可能变化，应按自身延迟、存储与隐私约束重新比较。涉及敏感录音与转写错误 downstream 影响时，需另行评估合规与纠错流程，这部分已超出提交算子本身的设计目标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长与码率，评测统一采用词错误率，解码设置在各方法间保持一致
- **训练与评测数据**：TED 演讲、有声读物难例、噪声实录、众包语音、播客与网络视频六类语音领域，按 3 领域 3 种顺序与 6 领域长序列组织，当前任务划分为适配与合并验证子集
- **算力与训练耗时**：以 Whisper small 为骨干并用 ESPnet 实现，单张 NVIDIA RTX A6000，每任务训练约 0.5 小时，主实验低秩维度为 4，附加诊断采用维度 8
- **核心超参数与配置**：低秩维度 4 与 8 两档，主实验缩放 8、丢弃率 0.05、预热 1,500 步、峰值学习率 1.0×10-4，残差候选集合为 0、0.125、0.25、0.5、0.75、1.0，近优容差固定为 0.1
- **推理速度与部署开销**：推理为单一合并语音识别模型，无任务标识、无分支选择与多路径开销，原文未披露延迟、前瞻与吞吐数值
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态，本次未发现可验证的作者资源，不宜视为已公开
- **附录与补充材料要点**：附录给出残差范数上限对照、秩约束实现误差、候选损失明细、不同容差与网格敏感性、循环重访与 6 领域第 5 顺序及近期持续低秩方法的复现比较

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 8.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2631`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2631/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2631.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2631`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三顺序终态与轨迹平均WER均为最低并报告三种子的均值标准差，Cap对照证实收益非单纯缩小残差。

- 核心优势：训练后历史跨度投影与秩闭残差路径加字典序最小残差选择公式完整自洽，且面向实现后候选做合并验证选择。

- 主要短板：论文未提及代码链接与模型权重数据集演示且无可验证官方URL，核心产物闭源无承诺。

- 主要短板：Whisper预训练构成不公开无法排除先验接触且长流BWT仍为负，历史保持仅经验结果无单调保证。

- 主要短板：默认容差下终态落后LoRA P&M复现0.53个百分点且附录秩8不可与主秩4结果直接混比。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
