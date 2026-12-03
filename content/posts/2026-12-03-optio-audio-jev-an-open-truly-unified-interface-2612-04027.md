---
title: "Optio-Audio-Jev: An Open, Truly Unified Interface for Audio Decisions"
date: 2026-12-03
draft: false
tags: [音频分类, 说话人验证, 语音质量评估, 注意力机制]
categories: [论文速递]
description: "论文以同一数据与训练比较固定槽位读出与统一选项读出，在域内保持相当的同时，以 50 个选项上 86% 至 90% 对 22% 至 24% 以及 219 个选项上 73% 至 81% 的准确率证明参数不依赖选项数的设计消除了数量上限，代价是仍受位置与措辞影响并需借助增强配方学会跟随问题。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04027"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "固定读出为何装不下更多选项而统一读出可以"
paper_digest_original_title: "Optio-Audio-Jev: An Open, Truly Unified Interface for Audio Decisions"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04027v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04027v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04027v1.pdf"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.speaker-verification","label":"说话人验证"},{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以同一数据与训练比较固定槽位读出与统一选项读出，在域内保持相当的同时，以 50 个选项上 86% 至 90% 对 22% 至 24% 以及 219 个选项上 73% 至 81% 的准确率证明参数不依赖选项数的设计消除了数量上限，代价是仍受位置与措辞影响并需借助增强配方学会跟随问题。"
paper_digest_reader_sections: [{"heading":"音频决策为何需要分布而固定槽位装不下更多选项","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共用同一主干的两种读出与一秒音频的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐选项标记如何把选择变成一次注意力读取","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三类损失与靠近初始权重的锚定如何共同训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内相当与选项增多时拉开差距的完整证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"量表泛化与跟随问题能力的代价与修复","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界条件与可复现性核对及选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Idiap Research Institute, Martigny, Switzerland"],"name":"Sergio Burdisso"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland","EPFL, Lausanne, Switzerland"],"name":"Hasindri Watawana"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland","Centro de Investigación en Matemáticas (CIMAT), Guanajuato, México"],"name":"Diego A. Moreno-Galván"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland","EPFL, Lausanne, Switzerland"],"name":"Shashi Kumar"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland"],"name":"Yanis Labrak"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland"],"name":"Dairazalia Sánchez-Cortés"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland"],"name":"Esaú Villatoro-Tello"},{"affiliations":["Idiap Research Institute, Martigny, Switzerland","Brno University of Technology, Brno, Czech Republic"],"name":"Petr Motlicek"}]
paper_digest_abstract_sha256: "9845f8da2398a7fd3076d34568588a8cfeab42cde87fdbb6ee5771103c0b5499"
paper_digest_sidecars: {"citation.bib":{"sha256":"b5773b7021f14eeeefc59344f4e21c2279235113c456df47861a1e641cd7c8e6","url":"/audio-research-portal/client/papers/2026-12-03/2612-04027/citation.bib"},"citation.json":{"sha256":"19498788b677db81a2cafe03562cfc4975d87f6120b6647918b27aee5c310d53","url":"/audio-research-portal/client/papers/2026-12-03/2612-04027/citation.json"},"citation.ris":{"sha256":"a42a0390f11e0735d01cfba5cfbe2fd2a7237f496113888640bfbb71d6b85054","url":"/audio-research-portal/client/papers/2026-12-03/2612-04027/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1912c5365053a798b7fcfd35175c4ea8b463be75901f51d625006d20d7e808e2","url":"/audio-research-portal/client/papers/2026-12-03/2612-04027/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5aac3c5fe1c6241d4bdfb0838a9b5a582fd4c1ea53a35bf3eba900a5cffeda9e"
paper_digest_api_reader_plan_sha256: "637c2c51d24852cff5986a1ffd2bd0177ffc15171ccce0e79db0687dc543a8d3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b39f16c3bf6f1aaa05cc7720252cb5628762de5eb4fb1b0c9367221bd4fb5ddd"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "0a09281b076b6ec9afcee81f2deaef24315b53e0023c9cd08ffbb5f3c9d98dd9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cd95eb2d3a38df651716fde663ac405a46ded5f4ada36302f85f8122d02cb932"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "56d84aed4bd451b817664ff3c7cb9911414fde1c0757f116dc34fbdeeba4ee19"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 固定读出为何装不下更多选项而统一读出可以

> 英文题目：*[Optio-Audio-Jev: An Open, Truly Unified Interface for Audio Decisions](https://arxiv.org/abs/2612.04027v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification)；[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.4/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Sergio Burdisso：Idiap Research Institute, Martigny, Switzerland
- Hasindri Watawana：Idiap Research Institute, Martigny, Switzerland；EPFL, Lausanne, Switzerland
- Diego A. Moreno-Galván：Idiap Research Institute, Martigny, Switzerland；Centro de Investigación en Matemáticas (CIMAT), Guanajuato, México
- Shashi Kumar：Idiap Research Institute, Martigny, Switzerland；EPFL, Lausanne, Switzerland
- Yanis Labrak：Idiap Research Institute, Martigny, Switzerland
- Dairazalia Sánchez-Cortés：Idiap Research Institute, Martigny, Switzerland
- Esaú Villatoro-Tello：Idiap Research Institute, Martigny, Switzerland
- Petr Motlicek：Idiap Research Institute, Martigny, Switzerland；Brno University of Technology, Brno, Czech Republic

## 📌 核心摘要

**问题与瓶颈：** 本文处理音频决策请求，输入为一段音频剪辑加文字问题与候选答案规格，输出为给定候选项上的校准概率分布，供阈值处理、排序或组合调用。已有 Qwen-Audio-Jev 的 Jev 读出为每种决策类型各设一个固定尺寸线性头，Choice 头为 \(W^{C} \in \mathbb{R}^{64 \times d}\)，另有面向二值问答的单向量头与面向评分的 \(W^{S} \in \mathbb{R}^{10 \times d}\)，行与列表位置绑定而非与选项语义绑定。训练集中最大 Choice 问题仅含 13 个选项，因而第 14 行之后从未收到梯度，零初始化下对一切输入保持对数几率为 0，金标签落入未训练行的概率随选项增多而上升，精度向随机猜测滑落，且任何问题都无法超过 64 个选项上限，评分量表含义也被训练所见 5 级固定。

**核心思路与方法架构：** 与最接近基线的实质增量在于保留同一主干与同一训练流程，只把位置绑定的固定头换成与选项数量无关的按需词元读出。以 CochlScene 为例，提示中每个选项文本后紧跟一个新学的 `[OPT]` 词元，决策位置状态 \(q\) 与第 \(k\) 个 `[OPT]` 状态 \(o_{k}\) 经可学尺度缩放后点积打分再经 Softmax 归一化，二值问答化为 no 与 yes 两个选项，评分化为每级一个选项并以期望级别映射回原量表。该读出仅含 `[OPT]` 嵌入与一个尺度共 \(d+1\) 个参数，不含任何位置相关参数，在 Qwen2-Audio-7B 上不使用映射，在仅适配注意力的 Qwen3-Omni-30B-A3B 上取秩 \(r = 64\) 的共享低秩映射。语言模型头未被替换，同一前向既给出决策分布也可继续生成，辅以偏离初值的解耦 L2-SP 锚定与监督加 RLCD 两阶段训练。

**关键实验与核心代价：** 在与 Jev 头相同数据与训练下域内基本持平，Qwen2-Audio-7B 上 Choice 平均准确率为 Optio 81.9% 而 Jev 头 81.1%，其中 NSynth 为 76.5% 与 74.0%，Choice 平均期望校准误差（ECE，越低越好 ↓）分别为 6.1% 与 7.0%，经 RLCD 分别从 7.8% 与 9.1% 下降而来。优势随选项数拉开，混合训练标签重问下 ESC-50 全 50 标签为 90.4% 与 85.7% 而 Jev 头为 21.8% 与 23.9%，CochlScene 40 选项为 80.2% 与 71.9% 而 Jev 头为 27.4% 与 29.3%。评分跨量表上，以 NISQA 总体质量 \(K = 3\) 为例，Qwen2-Audio-7B 平均绝对误差（MAE，越低越好 ↓）Optio 为 0.58 而 Jev 头为 1.09，VoiceMOS 上为 0.64 与 1.17。生成保持方面，经增强配方后 Qwen2-Audio-7B 经原语言模型头在 LibriSpeech 测试集上词错误率（WER，越低越好 ↓）为 4.25% 而基线为 6.27%，在 Clotho 评测集上 CIDEr 为 27.4 而基线为 23.7，全篇未报告人工主观听测。代价集中在长列表尾部位置衰减与 Qwen2-Audio-7B 上评分 Pearson 相关均值 Optio 为 0.800 而 Jev 头为 0.831，主要来自更强锚定而非读出容量。

**适用边界与深读导览：** 结论成立前提是同一数据、损失、锚定与 RLCD 下的读出对比，覆盖两个同系列主干、英文提示与 15 个训练任务混合，未覆盖其他语系、开放域长音频或实时部署约束。长选项尾部衰减与 Qwen3-Omni-30B-A3B 上 MMAR 低于零样本等问题仍存在，离题选项探针与改写鲁棒性在增强配方下为开发集调优结果。发布仓库与模型集合可对照复现，无公开试听页可比对。要深究点积读出的注意力与联想记忆视角、锚定强度选择与映射秩数权衡，可查阅正文方法与附录锚定表及秩数消融。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/idiap/optio-audio-jev> — 链接不可用（HTTP 404）

- 论文所列链接：<https://huggingface.co/idiap/Optio-Qwen2-Audio-7B> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/idiap/Optio-Qwen3-Omni-30B-A3B> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/collections/Idiap/optio-audio-jev> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频决策为何需要分布而固定槽位装不下更多选项

音频应用常要的不是一段文字，而是对给定候选的判断。哪一个标签最符合这段录音，是否为同一说话人，录音质量如何，调用方需要每个候选的概率以便做阈值、排序与融合。直接生成文字再解析得不到这种分布，且答案会随措辞、选项顺序与采样设置漂移。原文把这类模型称为系统一模型，要求一次并行查询返回带校准概率的类型化输出，包含多选、是否与评分 3 种类型。

已有路线的瓶颈在于读出与选项数量绑定。复现的固定读出只读决策位置的一个隐状态，再按类型路由到不同矩阵。多选矩阵为 64 行，是非矩阵为 1 行，评分矩阵为 10 行。选项文字只能通过这一个状态间接影响分数，而多选矩阵的第 k 行与列表中第 k 个位置绑定，与该位置放什么文字无关。这种设计域内简单有效，但参数天然依赖选项数、等级数与类型数。

训练覆盖进一步锁死了上限。训练中最大的多选问题只有 13 个选项，来自场景数据集，因此 64 行中只有前 13 行真正收到梯度。原文采用零初始化，未训练行的对数几率恒为 0。当测试问题把正确答案放在更靠后的位置时，模型只能在未训练行与已训练行之间猜测，准确率随选项增多向随机猜测滑落，且 64 个选项的硬上限无法回答更长列表。评分同样把等级含义固定在训练见过的 5 个等级上。

论文要解决的核心矛盾因此是保持域内准确的同时，让读出参数不再依赖数量。作者提出统一读出，每个选项后跟随一个可学习标记，用决策状态与该标记状态的匹配度打分。是非题化为否与是两个选项，评分题化为每个等级一个选项，同一套参数服务 3 种类型。比较在两个公开主干上进行，数据、损失、锚定与强化流程保持一致，重点检验更多选项、未见标签、其他长度量表、改写与重复选项以及生成能力是否保留。

### 共用同一主干的两种读出与一秒音频的完整流程

实质增量只有读出一处，主干、损失与训练流程都刻意保持一致。保留的是音频大模型的整体编码能力与一次前向给出分布的接口，替换的是固定行数矩阵。新增的是每个选项后的标记嵌入与一个尺度，在需要时再加两组共享低秩映射。信号规格原文披露为 16 kHz 单声道，最长 30 秒，说话人验证取每段前 15 秒，采样率之外的帧长、步长与码率原文未披露，通道与特征维度原文未披露具体数值。

以 1 秒音频为例，输入为 16,000 个采样点的波形连同问题与选项文字一起序列化进聊天模板。音频在前文字在后，经过主干得到长度为 T 的终层状态序列。决策位置是提示最后一个位置之后本应生成首个答案词元的位置，并非输入词元，其状态同时被原语言模型头用于预测下一个词元。所有读出状态都经过固定均值方差的标准化。下图把两条路径并排画出，左侧为固定矩阵，右侧为逐选项标记，便于对照状态读取点与参数归属，阅读时可先看箭头所指的被读位置。

![原论文 Figure 1：The Jev head of Qwen-Audio-Jev scores one hidden state h with a fixed-size linear head per…](/audio-research-portal/images/papers/2612.04027/figure-1-3ddb2a846e09ad73.png)

*论文图 1：固定线性读出与统一选项读出的结构对比，突出决策状态与选项状态的读取位置（原论文 Figure 1）。*

上半部分显示固定读出只读一个隐状态 h，再按类型分到 3 个蓝色梯形。下半部分显示统一读出为每个选项建立一个记忆槽，读出 o1 至 o3 与决策状态 q，再经可选的红色虚线映射求点积。灰色长条为主干，虚线框为决策位置，圆圈为被读隐状态。关键差异在于选项文字能否拥有自己的被读状态，以及是否有参数与位置绑定。下半部分的同一套点积同时处理多选、是非与评分，选项数变化时无需增减参数。

固定读出的计算目标是把一个向量映射到固定长度的对数几率，其中 \(h\) 为决策位置终层状态，\(W_{C}\)、\(w_{N}\) 与 \(W_{S}\) 分别为 3 类读出矩阵，下标区分类型，上标区分维度，偏置保证仿射形式完备。

\[\ell^{C}=W_{C}h+b_{C}\in\mathbb{R}^{64},\qquad\ell^{N}=w_{N}^{\top}h+b_{N}\in\mathbb{R},\qquad\ell^{S}=W_{S}h+b_{S}\in\mathbb{R}^{10}.\]

该式的统计直觉是位置分类而非内容匹配，同一行在不同问题中代表不同文字。多选取前 n 个对数几率做归一化，是非经逻辑函数得到肯定概率，评分取前 K 个等级做归一化。当 n 超过训练见过的 13 时，正确答案常落入零初始化且从未更新的行，其分数不随输入变化，只能被已训练行的分数淹没。下游直接把该分布用于交叉熵与校准强化，梯度也只回传到已见行，这解释了为何增加数据量而不改变读出无法解除上限。

### 逐选项标记如何把选择变成一次注意力读取

统一读出的输入写法是每个选项独立成行并在行尾追加标记，例如第一项为咖啡馆加标记，第二项为公园加标记。决策状态\(q\) 与第\(k\) 个标记状态\(o_{k}\) 逐一配对打分，再在问题内归一化。是非题固定为否与是两个选项，肯定概率化为两者差值的逻辑函数。评分题把等级从低到高列为选项，预测值为期望等级再线性映射回量表。标记嵌入初始化自选项一词的词嵌入，词表其余部分冻结。决策位置处于提示末尾，即首个回答词元将要生成的位置，其状态同时被原语言模型头读取，所有状态均按训练数据估计的固定维度统计量做标准化。

计算目标是让决策状态指向正确选项的状态，并以匹配程度作为概率。公式中\(q\) 为决策状态，\(o_{k}\) 为第\(k\) 个标记状态，\(d\) 为隐维度，\(s\) 为可学习尺度，指数保证缩放为正。初始时尺度为零，分数退化为标准化状态的相似度。\(p_{k}\) 为归一化后的选项概率。同一读出服务全部 3 种判定类型，不为选项位置保留专属参数，因而选项数量与等级数量均不改变参数规模，训练时未见过的标签也能得到有意义的键。

\[z_{k}=e^{s}\,\frac{q^{\top}o_{k}}{\sqrt{d}},\qquad p_{k}=\operatorname{softmax}_{k}(z_{k}),\]

#### 读出机理与 3 种视角

该式的物理直觉有三重视角但指向同一操作。作为注意力读取，\(q\) 为查询，\(o_{k}\) 为键，输出的分布本身即答案，无需加权求和。作为联想记忆，提示为每个选项写入一个槽，决策状态是探针，取出的是选项身份而非存储值。作为按需词表，原语言模型头用固定词向量与决策状态点积，这里把固定词表换成随请求重建的选项状态。因果注意使\(o_{k}\) 只能看到音频、问题与前\(k\) 个选项，看不到后续选项，这是长列表尾部精度下降的来源。极端时若所有\(o_{k}\) 相同，分布退化为均匀分布，梯度推动决策状态拉开正确槽与错误槽的距离。

#### 可选映射与容量分工

可选映射给读出自身增加容量而不引入位置参数，公式中\(A\) 与\(B\) 为共享的低秩矩阵，\(r\) 为比较空间维度，所有选项共用同一个\(B\)。执行时决策状态与选项状态先经各自映射投影，再在投影空间内点积比较，相当于赋予读出独立可学的比较空间。该设计把容量放在读出侧，使主干状态只需保持可比性，不必为每个位置记忆专属权重。

\[z_{k}=\frac{(Aq)^{\top}(Bo_{k})}{\sqrt{r}},\qquad A,B\in\mathbb{R}^{r\times d},\]

该式的统计直觉是在投影后比较，相当于可学习的注意力头维度。随机初始化时取\(B\) 元素方差为一除以\(d\)，\(A\) 取为\(B\) 的 0.1 倍，使初始分数为无映射分数的缩小且带随机扰动的版本，保证两组映射首步即有梯度。若\(A\) 置零则首步分数全零且\(B\) 无梯度，说话人验证任务启动明显更慢。是否使用映射取决于主干可塑性，全量微调时无映射已足够，低秩适配且专家与路由冻结时 64 维带来明显增益，512 维不再进一步提升。推理时仍为单次前向，无需分段或多次查询，超长选项列表也在一次遍历内完成打分与归一化。

### 三类损失与靠近初始权重的锚定如何共同训练

每个样本只贡献其所属类型的损失，批量损失为平均。多选为硬标签交叉熵，是非为软目标二元交叉熵，肯定概率来自否与是两项的归一化。评分目标把连续金分映射到相邻两个等级的双热点，使期望等级恰等于金分位置，例如 5 级量表上 3.4 分对应等级 2 与 3 的权重为 0.6 与 0.4。预测分同样取期望等级再映射回量表，保证量表变换时仍可比较。

评分损失的计算目标是同时拟合分布形状与期望位置，公式中 \(t_{k}\) 为目标分布，\(p_{k}\) 为预测分布，\(P_{m}\) 与 \(T_{m}\) 为累积分布，\(\hat{\ell}\) 与 \(\ell^{\star}\) 为预测与目标期望等级，权重固定为 0.25 与 0.10。

\[\mathcal{L}_{S}=\underbrace{-\sum_{k}t_{k}\log p_{k}}_{\text{cross-entropy}}+w_{\text{cdf}}\,\underbrace{\frac{1}{K-1}\sum_{m=0}^{K-2}(P_{m}-T_{m})^{2}}_{D:\ \text{CDF distance}}+w_{\text{mean}}\,\operatorname{SmoothL1}(\hat{\ell}-\ell^{\star}),\]

该式的统计直觉是交叉熵管分类准确，累积分布距离管有序性，均值平滑距离管整体偏移。极端时若预测把全部质量放在相邻错误等级，交叉熵很大而均值误差可能不大，累积项仍会惩罚。下游梯度同时调整选项状态与决策状态的对齐，使等级选项的相对顺序符合量表语义。是否题中 41% 的训练答案仅有三分之一或三分之二标注者同意，硬目标强化会使模型在模糊问题上过度自信，这是后文校准退化的来源。

遗忘控制不改数据与损失，只把可训练主干权重拉回初始值。公式中 \(\theta\) 为当前权重，\(\theta_{0}\) 为初始权重，\(\eta\) 为当前学习率，\(\lambda\) 为锚定强度，读出参数不受锚定。

\[\theta\leftarrow\theta-\eta\,\lambda\,(\theta-\theta_{0}),\]

该式的优化直觉是与解耦权重衰减类似的拉回更新，强度不随自适应梯度缩放而改变。极端时强度过大则说话人验证最先学不会，等错误率升至约 30%，强度过小则域外基准大幅低于零样本。作者按说话人验证仍能学会的最大强度选取，在全量微调主干上固定读出取 100 而统一读出取 300，在混合专家主干上统一沿用固定读出的 30。强化阶段沿用同一锚定，采样 32 个决策并以重要性加权估计 proper 得分梯度。下表为训练与评测的数据构成，精简子表保留主要行以便核对任务覆盖。

| Type | Task | Dataset | Options / levels | Train |
| --- | --- | --- | --- | --- |
| Choice | acoustic scene | CochlScene | 13 scenes | 55,439 |
|  | speaker gender | Common Voice 11 (zh-CN) | 2 | 10,795 |
| Noul | free question about a sound | Clotho-AQA | 3,821 questions | 4,691 |
| Score | speech quality: overall, noise, coloration, | NISQA | 5 levels each | 5×11,020 |
| Choice | environmental sound (46 of 50 labels unseen) | ESC-50 | 50 | – |
|  | audio / speech / music questions | MMAU (test-mini), MMSU, MMAR | item-specific, 2–8 | – |

该精简子表来自原文完整 Table 1，保留场景、情感、是否问答、语音质量与纯评测集等行。训练共 15 个任务，选项数 2 至 13 不等，最大多选数为 13。评测侧环境声 50 类中有 46 类从未在训练出现，另有 3 套通用音频问答与生成任务用于检验保留能力。混合权重保证每数据集每轮约 5,000 至 11,000 条，选项在每次训练都随机打乱。

### 域内相当与选项增多时拉开差距的完整证据

#### 域内准确与校准

评测公平性先做说明。两读出共用主干、数据、损失、锚定与强化流程，检查点按域内验证平均分选取，主表为单一种子，3 种子均值标准差在附录另表。指标方向为准确率越高越好，等错误率与期望校准误差越低越好，评分为皮尔逊相关越高越好。域外基准对比同一主干零样本文字作答，报告准确率及其差值。原文完整 Table 2 与 Table 3 的精简子表如下，集中呈现均值与代表集。

| Set | SFT Jev head | SFT Optio | +RLCD Jev head | +RLCD Optio |
| --- | --- | --- | --- | --- |
| CochlScene | 79.4 / 9.7 | 79.7 / 8.4 | 79.8 / 8.7 | 79.9 / 7.6 |
| mean | 81.1 / 9.1 | 81.8 / 7.8 | 81.1 / 7.0 | 81.9 / 6.1 |
| ClothoAQA | 20.14 / 2.4 | 19.40 / 1.0 | 20.03 / 8.3 | 19.26 / 8.1 |
| mean | 16.74 / 4.9 | 16.12 / 3.6 | 16.55 / 6.6 | 15.96 / 5.0 |
| mean | 0.834 | 0.800 | 0.831 | 0.800 |
| MMAU | 62.2 (+0.0) | 66.5 (+4.3) | 61.9 (−0.3) | 66.5 (+4.3) |
| mean | 54.1 | 56.2 | 53.8 | 56.8 |

该精简子表来自原文完整 Table 2，只保留场景、均值、是否问答代表集与评分均值等行，完整行列见原文。在全量微调主干上，统一读出多选平均准确率为 81.9%，固定读出为 81.1%，期望校准误差分别为 6.1% 与 7.0%。是否平均等错误率分别为 15.96% 与 16.55%，评分离散任务上统一读出平均相关为 0.800，固定读出为 0.831，差距主要来自噪声之外的响度子项与更强的锚定。3 种子重复显示除该评分子项外其余域内差异均在波动范围内。混合专家主干上两读出多选均为 78.7%，是否与评分亦在噪声范围内，统一读出在真伪语音上等错误率低约 1.4 个百分点。强化阶段降低多选校准误差，但使标注分歧大的是否题校准变差， unanimous 子集反而变好。

#### 更多选项与更长量表

选项数压力测试把每道测试题重排为 n 个选项，正确答案混入本集与其他任务标签，顺序随机。训练最大数为 13 以虚线标出，超过后正确答案越来越常落入固定读出从未训练的行。下图横轴为对数刻度，三列为不同任务，两排为不同主干，灰色虚线为随机猜测。导读建议先看横轴刻度与图例颜色，再对比虚线两侧两条曲线的分叉位置。

[![原论文 Figure 2：Accuracy as more options are presented (Qwen-Audio-Jev recipe; log scale).](https://arxiv.org/html/2612.04027v1/optcount.svg)](https://arxiv.org/html/2612.04027v1/optcount.svg)

*论文图 2：选项数从 4 增至 219 时两种读出的准确率变化，虚线为随机猜测水平（原论文 Figure 2）。*

像素显示 13 以内两条曲线基本重合，超过后蓝色固定读出快速下坠，红色统一读出缓慢下降。在 40 个选项的场景任务上，统一读出保持 80.2% 与 71.9%，固定读出为 27.4% 与 29.3%。环境声 50 类全量时统一读出为 90.6% 与 84.2%，固定读出为 23.1% 与 23.4%。阴影区后每题保留全部 50 个环境声标签并加入声音集干扰项至 219 个，固定读出因 64 行上限无法作答。下表为该长尾测试的准确率，随机猜测在 219 个选项时仅为 0.5%。

| Backbone | Readout | options n 50 | options n 64 | options n 100 | options n 150 | options n 200 | options n 219 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2-Audio | Jev head | 23.1 | 17.3 | – | – | – | – |
| Qwen2-Audio | Optio | 90.6 | 90.1 | 88.5 | 85.6 | 82.4 | 80.6 |
| Qwen3-Omni | Jev head | 23.4 | 19.9 | – | – | – | – |
| Qwen3-Omni | Optio | 84.2 | 83.3 | 80.9 | 76.5 | 74.5 | 72.7 |
|  | chance | 2.0 | 1.6 | 1.0 | 0.7 | 0.5 | 0.5 |

该表对应原文完整 Table 4，未裁减行列。在 100 个选项时统一读出为 88.5% 与 80.9%，在 219 个选项时为 80.6% 与 72.7%，损失主要来自正确答案在列表中的位置而非上下文长度。金标在前三分之一时准确率为 91.6%，在后三分之一时为 66.6%，因训练从未见过如此深的标记位置。评分量表测试把 5 级训练量表改为 3 级、7 级与 10 级，固定读出在 3 级时平均绝对误差近乎 3 倍，统一读出上升远小于前者，但在 10 级时仍低估，说明适配显著但不完全。

### 量表泛化与跟随问题能力的代价与修复

量表泛化的精简子表保留两个语音质量任务在 4 个等级数下的平均绝对误差，误差越低越好，完整行列与原文一致。固定读出沿用训练等级含义，3 级时预测整体上偏约 1 个量表点。统一读出从提示读取等级文字，3 级时误差远低于固定读出，5 级时两者相当，7 级与 10 级时在全量微调主干上仍更好，在混合专家主干上超过 5 级后两者接近。增强配方下统一读出的各等级误差与原配方相差在 0.06 以内，说明增强主要针对问题跟随而非量表。

| Backbone | Readout | NISQA overall, K= 3 | NISQA overall, K= 5 | NISQA overall, K= 7 | NISQA overall, K= 10 | VoiceMOS, K= 3 | VoiceMOS, K= 5 | VoiceMOS, K= 7 | VoiceMOS, K= 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2-Audio | Jev head | 1.09 | 0.41 | 0.55 | 0.72 | 1.17 | 0.36 | 0.66 | 0.91 |
| Qwen2-Audio | Optio | 0.58 | 0.44 | 0.53 | 0.64 | 0.64 | 0.37 | 0.54 | 0.75 |
| Qwen3-Omni | Jev head | 0.81 | 0.36 | 0.47 | 0.52 | 0.98 | 0.42 | 0.59 | 0.68 |
| Qwen3-Omni | Optio | 0.48 | 0.37 | 0.50 | 0.49 | 0.56 | 0.41 | 0.62 | 0.62 |

该表对应原文完整 Table 5，未裁减行列。在全量微调主干上，3 级时统一读出在 2 个任务上分别为 0.58 与 0.64，固定读出为 1.09 与 1.17。在混合专家主干上对应为 0.48 对 0.81 与 0.56 对 0.98。5 级时两者基本持平，10 级时统一读出仍低约 0.08 至 0.16。结论成立的前提是音频、目标与 1 至 5 分范围保持不变，仅改变等级切分与文字。若等级文字与数值映射在部署时变化，需要重新核对期望等级的线性映射是否仍然适用。

跟随问题的探针在每道情感题中加入 3 个描述说话人与声音但非情感的选项，至少一项在音频中为真。作为对照，加入同类但为假的选项或向性别题加入情感标签，准确率下降不超过 2.6 个百分点，说明下降确由真但离题引起。下表完整呈现离题探针、假选项对照、改写敏感度与重复选项 4 组诊断，变化以百分点计，挑选率为落在新增选项的比例。

| Backbone | Readout | Recipe | Off-question probe (MELD) Δ acc. | Off-question probe (MELD) picks (%) ↓ | Off-question probe (MELD) false options Δ | Option text reworded: changed (%) ↓ | Option text duplicate Δ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2-Audio | Jev head | original | −20.5 | 38.5 | −0.8 | 6.3 | −1.6 |
|  | Jev head | augmented | −4.1 | 6.8 | −0.6 | 4.3 | −0.2 |
|  | Optio | original | −16.9 | 32.5 | −0.7 | 8.8 | +0.1 |
|  | Optio | augmented | −3.0 | 8.1 | −0.2 | 4.7 | +0.1 |
| Qwen3-Omni | Jev head | original | −22.8 | 38.5 | −2.5 | 15.8 | −2.1 |
|  | Jev head | augmented | −13.5 | 23.5 | −1.0 | 12.8 | −0.7 |
|  | Optio | original | −16.6 | 27.5 | −2.6 | 21.1 | +0.0 |
|  | Optio | augmented | −2.9 | 6.2 | −1.3 | 18.8 | −0.1 |

该表对应原文完整 Table 9，未裁减行列。原配方下固定读出在情感探针上下降 20.5 与 22.8 个百分点，统一读出下降 16.9 与 16.6 个百分点，约三分之一答案落在新增选项。增强配方以一半概率加入跨任务离题选项并改写选项措辞，使统一读出下降收窄至 3.0 与 2.9 个百分点，挑选率降至 8.1% 与 6.2%。代价是统一读出对措辞更敏感，原配方下改写改变答案的比例为 8.8% 与 21.1%，高于固定读出的 6.3% 与 15.8%，增强后降至 4.7% 与 18.8%。重复列出同一错误选项对固定读出造成约 2 个百分点损失，对统一读出几乎无影响。生成能力方面，统一读出训练后的主干经原语言模型头转写与描述均不低于基线，而固定读出在全量微调下转写词错误率与描述分均变差。

### 边界条件与可复现性核对及选型建议

假设边界需要明确。结论只在两个同家族主干、英文提示、给定数据混合与锚定强度下成立。说话人验证是最先随锚定增强而失效的任务，选值规则依赖该任务，换用其他任务组合可能需要重调。位置偏置未被消除，长列表尾部仍明显低于头部。评分在 10 级时仍低估，标注分歧大的是否题在硬目标强化下校准变差。若部署任务为单一固定量表，原文建议在该任务验证集上拟合专用温度，而通用发布模型不携带温度。未验证的范围包括其他语种提示、流式分块与更长音频。

复现核对区分三件事。方法描述与超参数较完整，提示模板、双热点目标、混合权重、优化步数与选择规则均有交代。代码与权重方面，原文声称开放仓库、模型与兼容请求格式的服务，但本次收到的资源状态显示对应链接当前不可用，未能确认可直接下载运行。数据方面，训练集多为公开数据集但许可各异，性别任务已替换为中文普通话子集，部分划分按说话人与节目自定，环境声评测的干扰项经过两轮人工剔除，复现长尾测试需按附录规则重建 169 个干扰名。

工程选型可按需求取舍。若选项数固定且不超过训练覆盖，固定读出已足够且实现最简单。若需支持未见标签、几十至上百个选项或可变长度量表，应选统一读出，并在全量微调时不加映射、在低秩适配且专家冻结时取 64 维。若应用对跟随问题敏感，应采用增强配方中的离题选项，改写表需与评测措辞无重叠。若需保留自由文本生成，应保留锚定并用朗读与描述任务抽查，混合专家加低秩适配时生成差异较小，全量微调时差异更值得关注。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文披露 16 kHz 单声道，最长 30 秒，说话人验证取每段前 15 秒，训练提示约 100 个文本词元，219 个选项约 1,700 个文本词元，帧率与特征维度原文未披露
- **训练与评测数据**：15 个训练任务来自 12 个数据集，含场景 55,439 条与乐器 289,205 条等，评测另用 ESC-50 与 MMAU 与 MMSU 与 MMAR 以及朗读与描述生成集
- **算力与训练耗时**：Qwen2-Audio-7B 全量微调与 Qwen3-Omni-30B-A3B 低秩适配，监督微调 12,000 步与强化阶段 3,000 步，设备型号与数量原文未披露
- **核心超参数与配置**：监督微调批量为 8，主干学习率 3 乘 10 的负 6 次方或 10 的负 4 次方，读出为 10 的负 4 次方，锚定强度 100 与 300 与 30，强化采样 32 与探索率 0.05
- **推理速度与部署开销**：单次前向给出全部选项分布，无自回归生成，延迟与吞吐与显存原文未披露，219 个选项仍在 8k 上下文内一次完成
- **开源产物与协议状态**：原文给出代码仓库与模型集合链接并声称开放权重与请求格式服务，本次资源核查显示对应链接当前不可用，未能确认可直接下载运行
- **附录与补充材料要点**：附录给出全部指标与复现差异表与映射秩对比与提示模板与 185 条改写表，含三随机种子均值标准差与温度缩放不建议通用部署的说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.04027v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：训练至多13选项下ESC-50全50标签保持90.4%对比Jev头21.8%，219选项仍达80.6%远超随机与64上限。

- 核心优势：同一主干同一训练下仅替换读出为d+1参数缩放点积统一服务三类决策，附注意力与联想记忆双视角推导。

- 核心优势：同主干同配方公平复现基线附三种子重复与Welch检验及秩数与锚定强度等直接消融支撑结论。

- 主要短板：长列表金标签靠后精度明显回落且Qwen3-Omni上MMAR低于零样本约6.5个百分点，尾部位置衰减未解决。

- 主要短板：持有基准曾用于锚定强度与设计选择且增强配方两项探针为开发集调优结果，存在乐观偏差风险。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
