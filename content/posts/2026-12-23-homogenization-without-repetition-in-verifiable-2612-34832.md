---
title: "Homogenization Without Repetition in Verifiable LLM Post-Training"
date: 2026-12-23
draft: false
tags: [符号音乐生成, 可验证奖励强化学习, 基准测试, 模型评估]
categories: [论文速递]
description: "论文说明二值可验证奖励和 KL 约束即使让输出彼此不同也会保留模式收窄，提出用无标注人类参考对通过与历史作非平衡最优传输并在合法通过内中心化信用，在符号民歌和中等规模 Python 题上恢复部分人类结构覆盖，但代价是人工听感中的填充争议、表示选择依赖与有限的可部署边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34832"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可验证后训练为何同质化：GroupOT 与人类支持覆盖"
paper_digest_original_title: "Homogenization Without Repetition in Verifiable LLM Post-Training"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34832v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34832v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34832v1.pdf"
paper_digest_version_manifest_sha256: "046d151351fc760caa6c50dffdf4ad77827aaa3ff1e75cf573db0b2d1376e58a"
paper_digest_primary_task: "符号音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文说明二值可验证奖励和 KL 约束即使让输出彼此不同也会保留模式收窄，提出用无标注人类参考对通过与历史作非平衡最优传输并在合法通过内中心化信用，在符号民歌和中等规模 Python 题上恢复部分人类结构覆盖，但代价是人工听感中的填充争议、表示选择依赖与有限的可部署边界。"
paper_digest_reader_sections: [{"heading":"有效且互不重复，为何集体输出仍会收窄","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"GroupOT 把通过与历史匹配到无标注人类参考并中心化信用","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一次更新中的特征、运输计划、奖励与梯度去向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"去重不等于覆盖：Folk-Scale 上的匹配音高与结构收益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"Python 结构迁移、跨模型差异与通用能力保留","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"信用尺度、历史、参考池与表示视角的消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"盲听与代码盲评：多样性胜出，填充代价与代码结论有限","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"人类参考并非普适质量，部署前还要跨过数据与验证边界","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China","Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China"],"name":"Ziyue Kang"},{"affiliations":["Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China","Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China","MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China"],"name":"Nan Nan"},{"affiliations":["MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China"],"name":"Tianle Song"},{"affiliations":["Central Conservatory of Music, Beijing, China"],"name":"Xuzheng He"},{"affiliations":["Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China","Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China","MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China","Center for Intelligent and Networked Systems, Tsinghua University, Beijing, China"],"name":"Xiaohong Guan"},{"affiliations":["Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China","Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China","MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China"],"name":"Chenhao Lin"}]
paper_digest_abstract_sha256: "bcc5bac92051d335f60d87c9f788ba54afc4bae66dcefdbf73c8bde491b46111"
paper_digest_sidecars: {"citation.bib":{"sha256":"9c170ce09abb2c925624cf3e1d95a59bc2a4cd72ac0cb3e2c654f39c746340b4","url":"/audio-research-portal/client/papers/2026-12-23/2612-34832/citation.bib"},"citation.json":{"sha256":"f315774845c426dd4e8bc6ddd840e1d0a7b7b4b4c3363b32988b4bf4f430a198","url":"/audio-research-portal/client/papers/2026-12-23/2612-34832/citation.json"},"citation.ris":{"sha256":"1f6b94d9dc8a11569594fcd65616cf1ffce6473f7623f83c89d92d51aa0d5086","url":"/audio-research-portal/client/papers/2026-12-23/2612-34832/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"353417b55585f0a434789caca99ff0744ab9c6a23c3503c18c8ad54a42c7ac76","url":"/audio-research-portal/client/papers/2026-12-23/2612-34832/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ddacc1cf3b0496906af836792c1dfbcbadb3a51b74c95f7fc23395bca0af971e"
paper_digest_api_reader_plan_sha256: "f9be22213fd745b6c0d03f443a103f994d50a7c2d8195c865f8ace2c6d78e94e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "783403cc2c7c622ceb0ea09cd8deb33611ac3b1dd58b111635f85ea0bceda575"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0530f9ad2dd0d29bdfd650eb79dbba74e5870c91ace6915d67401f15f8ff3f03"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2f41f993fed73cad7ca04f1445a0ec97889c0120e6b9c9fe04ce65f7da90e480"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "73756a155ed73087faf6cc9161cda544c8b2b75c12e0b1823869ebd18d83d750"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 可验证后训练为何同质化：GroupOT 与人类支持覆盖

> 英文题目：*[Homogenization Without Repetition in Verifiable LLM Post-Training](https://arxiv.org/abs/2612.34832v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.8/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Ziyue Kang：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Nan Nan：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China
- Tianle Song：MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China
- Xuzheng He：Central Conservatory of Music, Beijing, China
- Xiaohong Guan：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China；Center for Intelligent and Networked Systems, Tsinghua University, Beijing, China
- Chenhao Lin：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China

## 📌 核心摘要

**问题与瓶颈：** 论文研究可验证奖励后训练中的集体同质化：给定提示生成需通过规则或单元测试的旋律或程序，输出虽逐条合法且彼此可区分，却仍集中在少数默认模式，未覆盖人类在合法解之间的分布。二元验证器把所有通过解都记为 1，当一组抽样全部通过时组内优势失去区分；KL 正则则保留初始策略在通过集合内的条件分布。作者发现 KL-Binary 可把逐题唯一率从 49.0% 提高到 98.2%，但六种民谣传统上的匹配音高覆盖只增加 0.47 个百分点，说明表面新颖性不等于人类支持广度。

**核心思路与方法架构：** GroupOT（Group Unbalanced Optimal Transport，分组不平衡最优传输）保留二元验证器和冻结的初始策略 KL 锚点，只对通过样本增加由无标签人类参考特征与抽样历史决定的拥挤度校正。当前通过样本与先进先出历史合并为源点，人类旋律或程序特征为参考点，经 300 步 log-Sinkhorn 求解带广义 KL 边际罚金的不平衡传输。行质量比 \(q_i/a_i\) 经截断并在当前通过样本内中心化后形成奖励：拥挤默认模式获得低于 1 的奖励，较少出现的人类支持模式获得高于 1 的奖励。历史只参与竞争，不获得奖励；训练只更新 LoRA 参数并施加相对冻结初始策略的 KL 惩罚。APPS 使用 AST 与独立代码结构特征，至少两个候选通过时才计算传输信用，并额外限制中心化信用以保持通过奖励为正。推理时不运行传输，也不访问参考池，只把提示交给更新后的策略直接解码。

**关键实验与核心代价：** Qwen3-8B 的 Folk-Scale 三种子实验中，固定 \(\beta=0.005\) 时，GroupOT 相对 KL-Binary 把匹配音高覆盖从 77.1% 提高到 83.4%，原文报告提高 6.30 个百分点；但无条件 Pass@1 为 42.4%，低于 Binary 的 53.4%，也低于 Human SFT 的 54.2%，其 83.4% 的匹配覆盖仍低于 Human SFT 的 95.1%。在 120 道留出 APPS 题上，GroupOT 相对匹配 KL-Binary 把 L2 覆盖从 19.1% 提高到 27.1%，单次通过率报告提高 4.86 个百分点；全部 180 题相对 Binary 的 L2 覆盖差为 +6.83 个百分点。41 名听者、328 次音乐盲评中，GroupOT 的旋律多样性净胜率总体为 +31.4 个百分点，对 Binary 为 +41.5、对 Verbalized 为 +51.2；相对匹配 KL-Binary 的 +8.1 个百分点被原文判为不确定。总体填充音代价为 -14.3 个百分点，相对 KL-Binary 为 -8.1（\(p=0.172\)）。22 人、176 对 APPS 的代码盲评净差为 -2.8 个百分点，区间跨 0，未显示感知优势。按正文聚合口径，三种子四项准确率基准最多下降 0.37 个百分点。在通用基准保留评测的附录 seed 17 单种子表中，同一 β=.005 的 Folk GroupOT 相对最强匹配对照 KL-Binary 的四项准确率（ACC）分别为 MusicTheory（367）47.41% 对 47.14%、HumanEval（164）84.76% 对 85.37%、IFEval strict（541）79.48% 对 80.22%、GSM8K（1,319）91.28% 对 91.43%，各组均按 GroupOT 对 KL-Binary 的顺序，即三项略低、一项略高。

**适用边界与深读导览：** GroupOT 需要每条提示至少两个通过候选及足够的人类参考；单通过组会被跳过，荷兰、洛林等小型参考池以及 768 维神经特征的距离集中现象限制其使用。论文只在开放权重模型的 LoRA 直接解码下验证，没有覆盖全参数训练、思维链抽取、闭源接口或专门音乐模型。民谣验证器只接受 80.3% 的全量人类旋律和 69.3% 的测试旋律，因此覆盖结论以规则通过子集为边界；APPS 仍只检查给定单元测试。深读应重点核查不平衡传输质量比到奖励的推导、等通过预算与额外抽样分解、\(H=0\) 及 25%/50% 参考池消融，以及音乐和代码盲听的样本量、区间与失败案例。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 有效且互不重复，为何集体输出仍会收窄

在可验证任务上，模型可以把每一道题都答对，并在同一提示下写出互不相同的答案，却仍集中在一小片人类不常走的模式上。本文把这种“单个答案有效、输出彼此不同，但集体支持变窄” 的现象与单纯重复区分：前者可以拥有很高的唯一率，后者只统计是否抄同一串文本。这里的人类支持指留出的人类多解语料在选定特征空间中覆盖的邻域；音高覆盖、程序结构覆盖和多样性指标都在问模型输出能否碰到这些邻域。

二值可验证奖励会放大这种收窄。带可验证奖励的强化学习（RLVR）通常给通过与失败分别记 1 和负值，再用 Kullback–Leibler（KL）散度把策略锚在初始模型附近。原文的 Gibbs 最优关系表明，在 β > 0 时，KL 项只会整体缩放“通过集合” 的质量，集合内部的条件分布在最优处仍等于初始策略的条件分布；因此它难以判断哪个通过模式拥挤、哪个模式被人类语料遗漏。若一批抽样全通过，所有奖励相同，组内标准差为 0，即便使用标准差缩放，优势也归零，剩下的只有 KL 回拉。提高温度容易把有效输出推出可行集，参考无关的分散化则可能把人带离人类支持；这两类做法仍需回答该向哪些被遗漏的人类模式分配信用。

本文挑选两类可验证且没有策略模式标签的试验台。Folk-Scale 给定节奏，要求模型输出符合调式、音域、跳进与终止音等确定性规则的符号旋律；验证器检查终止音、音级数、跳进上限与恢复方向。Python APPS 给完整题面，用单元测试判定通过，并以抽象语法树（AST）和不含包装的独立特征衡量结构。两者分别提供共享传统参考池和按题隔离的参考池，能检验跨提示历史与无历史两种情形。

补充语料分别用于筛选、外推和稳定性检查，其数量级与划分如下。

| Collection | All prompts | Train | Dev | Test |
| --- | --- | --- | --- | --- |
| Folk-Free | 720 | 432 | 72 | 216 |
| Lead-sheet accompaniment | 643 | 445 | 67 | 131 |
| Bach harmonization | 483 | 357 | 42 | 84 |
| Total | 1,846 | 1,234 | 181 | 431 |

该表显示三类补充集合（Folk-Free、Lead-sheet accompaniment、Bach harmonization）合计 1,846 条提示，其中 1,234 条用于训练、181 条用于开发、431 条用于测试；主文的 Folk-Scale 另有 137 条测试提示，APPS 则有 60 条开发题和 120 条留出题。表中 Folk-Free 用于跨传统筛选，Lead-sheet 伴奏与 Bach 和声承担外推与稳定性检查；所有训练人类参考都与测试提示及目标分离。因此后面报告的音乐覆盖可排除测试旋律记忆解释，不同试验台的参考数和历史设置也应按各自条件解释。

### GroupOT 把通过与历史匹配到无标注人类参考并中心化信用

GroupOT 保持验证器不变，仅调整奖励构造；它以人类参考池替代判别器或模仿目标。它把当前通过样本和最近历史一起当作源点：每一个通过样本贡献一行特征，历史参与竞争并影响邻域拥挤度，本轮信用仅分配给当前通过；源点质量先取等权，人类参考端也取等权。匹配代价是两者特征之间的平方欧氏距离，再除以按传统或任务冻结的中位尺度。通常的平衡最优传输会强制每行质量等于等权质量，拥挤与不拥挤的通过会被抹平；作者改用带熵正则和两侧广义 KL 软约束的非平衡最优传输（UOT），让行质量随邻近参考多少而增减。

设行边质量与均匀源质量之比为 \(q_i/a_i\)，该比值减去 1 并截断到 [-1,1] 就是单个通过的原始信用 \(c_i\)。当前通过与历史共用一张运输计划，只有当前通过拿到信用；拥挤模式附近的参考被多个通过分摊，比值小于 1，较空区域若吸收更多参考质量，比值就大于 1。随后对当前通过减去其均值，得到中心化项 \(c_i-\bar c\)，再写成 \(r_i=1+w(c_i-\bar c)\)。这一投影保证合法通过的平均奖励仍为 1，同时保留彼此信用差；中心化可避免整体平移改变全部通过的优势。

下图把这一流水线和一个外部诊断并置：左半是拥挤与较空通过的奖励方向，右半检验信用排序是否跟随人类密度相对模型密度的缺口感。

![原论文 Figure 2：Schematic of GroupOT matching passing draws and history against human references to reward…](/audio-research-portal/images/papers/2612.34832/figure-2-b86dbd6ddd26495b.png)

*论文图 2：GroupOT 把通过与历史匹配到人类参考并压低拥挤通过的信用（原论文 Figure 2）。*

左半中 A、B 两个通过竞争同一人类参考邻域，因而都低于均值；C 处在较少竞争区域，获得高于均值的信用，中心和值为 1，保持合法奖励平均不漂移。右半对 785 个 Llama 通过用 CLaMP 3 核密度估计作离线诊断：二值奖励是一条常数线，距离基线的秩相关为 +0.18，GAIL 式判别器为 +0.47，GroupOT 达到 +0.88。右图数值属于表示空间中的离线相关，用于说明信用排序；下游覆盖与不同表示视角的结果由后续实验检验。

### 一次更新中的特征、运输计划、奖励与梯度去向

下面以一条提示的一次训练组为对象；相关音频波形或固定秒级窗没有出现在原文，采样张量不在可核对范围。以音乐为例，模型读取给定节奏与规则提示，直接解码 G=16 条符号旋律；在 Python 上 G=8。验证器把输出分成通过集合 V 与失败输出，音乐失败记 −1、APPS 失败记 0，通过先记 1。通过数不少于 2 时才构造运输问题；少于 2 时运输奖励被跳过，只保留二值奖励，这也解释了稀疏通过时的回退。

#### 从提示到策略梯度

对每个通过样本计算特征行，堆成 \(|V|\times d\) 的矩阵 F，再与最多 64 条音乐历史或 APPS 的 0 条历史拼接，得到 n 行源特征 U；人类参考 R 提供 m 行目标特征。音乐主训练特征以音高/旋律结构为主，CLaMP 3 的 768 维嵌入主要用于评测和一次表示消融；APPS 采用最多 26 个 AST 计数特征。代价矩阵 C 为 n×m，运输计划 P 同样为 n×m 且非负，行质量 q 与列质量 s 分别由求行和、列和得到；训练用 ε=0.05、τ=1 和 300 步 log-Sinkhorn 求近似解。特征维度 d、参考数 m 和通过数随任务而变，这些维度按任务分别设定。

求解后，按 \(q_i/a_i-1\) 计算并通过截断得到信用，再在当前通过内部减去均值并按 w 加权；APPS 在失败奖励为 0 时还把中心化信用截到 [−0.95,0.95]，使通过奖励保持为正。更新后的当前通过特征压入历史队列，最旧的被丢弃；历史通过影响下一组竞争环境进入训练，当前组信用均值仅由当前通过计算。随后遍历整组 G 个样本（含失败）计算组均值，形成优势 \(A_i=r_i-\bar r\)，驱动策略更新。主 GroupOT 采用中心化并关闭标准差缩放；β=0 的未中心版本采用组内标准差缩放。

#### 冻结边界与推理路径

训练更新限于在初始策略上添加的低秩适配（LoRA）参数；初始策略作为 KL 锚；验证器、人类参考、特征提取器和除一次消融外的 CLaMP 3 保持固定。Folk-Scale 主运行训练 1,000 步、每组 16 次、学习率 2×10^-5、β=0.005，并使用容量 64 的历史；APPS 训练 500 步、每组 8 次、β=0.0005，历史容量为 0。推理测试阶段每次仅输入提示并直接生成 8 个答案；人类参考、UOT 和历史均用于训练奖励构造，测试路径仅执行提示生成。因此这里的“检索/匹配” 和“融合当前与历史” 属于后训练奖励构造，测试阶段仍仅执行提示生成。

### 去重不等于覆盖：Folk-Scale 上的匹配音高与结构收益

Folk-Scale 评测每条提示取 8 个样本而非训练时的 16 个，单策略共 1,096 次抽样；137 条用于 Pass@1，124 条可计算六传统音高与旋律覆盖，宏平均让六个传统等权。覆盖半径取到第 ℓ 近邻，ℓ=min(5,nref−1)，距离严格小于该半径才计为命中。主比较使用 Qwen3-8B、随机种子 17/42/103，并保持提示与验证器一致；KL-Binary 用 β 控制回拉，GroupOT 使用同 β 或固定 β 对照，CLaMP 3 神经覆盖另在 47 个匹配通过的子样本上计算。唯一率、通过率与覆盖采用不同分母，需要分别报告。

先看“去重” 和“碰到人类邻域” 是否同向。下列三个面板分别给出 Folk-Scale 中 Binary 与 KL-Binary .002 的唯一率及合并音高覆盖、Folk-Free 一次运行中的覆盖—多样性位置，以及 KL-Binary 相对二值奖励在四个等权通过预算上的拆分。

![原论文 Figure 3：Folk-Scale: KL-Binary cuts repeats with little pooled gain (a).](/audio-research-portal/images/papers/2612.34832/figure-3-8d84a5d6e3470ac6.png)

*论文图 3：KL 正则化压低重复但合并音高覆盖几乎不动，额外通过承担主要增益（原论文 Figure 3）。*

左栏显示 KL-Binary 把唯一率从 49.0% 推到 98.2%，合并音高覆盖却只从 75.7% 到 76.2%，仅 +0.47 个百分点（pp）；7 条互异旋律可以一起避开人类重复使用的音区。中栏的 Folk-Free 中，距离基线位于高 Vendi、低匹配覆盖处，显示提高分散度与贴近人类支持是两类不同目标；未中心的 GroupOT（β=0）则位于较高覆盖区域。右栏在三个种子、124 条提示上把 KL 带来的增益拆开：单次通过项为 −0.49 pp，额外通过为 +7.39 pp，表明大量收益来自抽到更多合法样本，默认分布本身的扩展贡献有限；合并到全部传统后只增加 0.47 pp。

#### 匹配样本与近匹配复核

合并指标仍可能受谁的合法样本更多影响，故原表先在 41 条各检查点都有至少 2 个通过的提示上匹配 179 个通过，再按六个传统等权计算；同时记录训练输出与参考是否构成近匹配，并在过滤后重新匹配。下表把三个种子的匹配覆盖与近匹配比例并列。

| Seed | Matched, original KL-Binary | Matched, original GroupOT | ∆ | Training near matches / passes KL-Binary | Training near matches / passes GroupOT | Matched after filtering KL-Binary | Matched after filtering GroupOT | Matched after filtering ∆ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | 80.24 | 84.13 | +3.88 | 110/433 (25.40%) | 90/453 (19.87%) | 82.73 | 85.51 | +2.79 |
| 42 | 73.09 | 83.11 | +10.02 | 177/427 (41.45%) | 62/476 (13.03%) | 73.16 | 81.99 | +8.83 |
| 103 | 77.87 | 82.86 | +4.98 | 109/484 (22.52%) | 70/466 (15.02%) | 78.89 | 81.72 | +2.83 |
| Mean | 77.07 | 83.37 | +6.30 | — | — | 78.26 | 83.07 | +4.82 |

匹配后 GroupOT 均值由 77.07% 到 83.37%，差 +6.30 pp；逐种子分别 +3.88、+10.02 和 +4.98 pp，方向一致但幅度差别很大。近匹配占全部通过的比例在 GroupOT 三行均低于 KL-Binary，过滤近匹配再复核后仍有 78.26% 到 83.07% 的 +4.82 pp 差。因此收益主要来自非近匹配结构，过滤后效应仍然存在但幅度变化。原始匹配差与过滤口径之差为 1.48 pp，属于匹配与筛选口径变化带来的差异。

固定 β=0.005 时，GroupOT 还把新奇音高匹配覆盖提高 4.82 pp、CLaMP 3 覆盖提高 2.20 pp，并把 Fréchet 距离（FD）降低 0.015；这些指标与音高覆盖同向；CLaMP 3 维度较高，各类音乐属性的表现仍需分项查看。

#### 等通过预算与固定节奏例子

同一提示内按较小通过数 m 匹配后，音高覆盖的等通过数增量为 +3.98 pp（95% 区间 [1.43,6.75]），其中单次随机通过贡献 +1.41 pp，额外通过贡献 +2.57 pp，后者约占 65%。上表按传统匹配后的 +6.30 pp、过滤近匹配后的 +4.82 pp 均来自先在 41 条各有至少 2 个通过的提示上匹配 179 个通过、再按六个传统类别等权的匹配样本口径，分别是传统匹配与过滤近匹配复核的结果；前者并非保留所有提示，二者应按各自匹配复核口径解释。三个种子对额外通过的贡献存在差异，频率估计也有波动。

固定的一条瑞士节奏能把这种差异落到具体音高。下方示例比较同一提示下 KL-Binary 与 GroupOT 的八个通过，以及人类原曲重复的低音 D4；两者都产生七个不同通过，差别在于是否真正到达被遗漏的低音邻域。

![原论文 Figure 1：Seven distinct Qwen3-8B passes on one Swiss rhythm yield twice the pitch coverage under GroupOT…](/audio-research-portal/images/papers/2612.34832/figure-1-d4da911c67e2e5e3.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：同一瑞士节奏上 KL 正则化未触及低音 D4，而 GroupOT 三组通过到达该音（原论文 Figure 1）。*

上部短谱只列前七个音，虚线与橙色标记给出低音 D4 和高音区边界；下部逐音轨迹显示 KL-Binary 的七个不同通过覆盖 MIDI 67–79，却 0/7 碰到该低 D4，Cov@8 为 41.67%；GroupOT 覆盖 MIDI 55–76，有 3/7 先到达 D4，Cov@8 升到 83.33%。该示例在种子 42 的增益为 41.67 pp，在种子 103 为 0，说明单例效应随随机种子和参考覆盖变化。该例用于说明机制，平均收益以多种子统计为准。

### Python 结构迁移、跨模型差异与通用能力保留

APPS 有 60 道开发题和 120 道留出题，合 180 题；评测每提示取 8 个样本，单策略 1,440 次尝试。单元测试决定通过与否，指标除 Pass@1、Pass@8 外，还有原始独立特征 L0、先剥包装再标准化输入读取的 L1，以及去除纯输入读取的 L2；这些指标统计命中了多少人类程序邻域，区别于只看输出与某条程序的相似度。题目按题隔离，参考池限制在单题内，因此 GroupOT 在这里取历史容量 0；留出阶段冻结策略并只做推理。KL-Binary .0005 为匹配配置对照。

在 120 道留出题上，GroupOT .0005 相对匹配 KL-Binary 的 L2 覆盖为 +8.06 pp，Pass@1 为 +4.86 pp；在 180 题上相对 Binary 的 L2 覆盖为 +6.83 pp（95% 区间 [+0.85,+12.46]）。等通过数时，120 题的 L2 增益仍有 +5.44 pp，其中单次随机通过贡献 +4.41 pp、额外通过约 +1.04 pp，说明代码收益主要来自把第一份合法解的默认模板从拥挤处挪开，单纯增加抽样次数的贡献较小。Ministral-3-8B 在 180 题上复现，相对 Binary 的 L2 为 +11.21 pp（[+7.51,+15.04]）；跨模型方向存在差异。

下图把音乐匹配覆盖、单个代码题的邻域命中与通过数拆分放在一起。左侧比较相同 KL 权重下的音乐指标，中间是八个通过都有效的 CF 509/A，右侧把 APPS 120 题和 Folk 的通过数贡献拆开。

![原论文 Figure 5：GroupOT lifts matched folk pitch, novel-pitch, and CLaMP 3 coverage (a; mean ± SD), raises CF…](/audio-research-portal/images/papers/2612.34832/figure-5-f89d9790f277e9e6.png)

*论文图 5：音乐匹配覆盖、代码 CF 509/A 结构命中以及 APPS 等通过数增益（原论文 Figure 5）。*

左栏显示在 Folk 上音高、新奇音高与 CLaMP 3 匹配覆盖分别增加 6.30、4.82 和 2.20 pp；右栏则显示 APPS 120 题的总增益主要来自单次随机通过。中栏关键在所有样本都通过时仍能增加结构覆盖：Binary 的 8 个通过都落在同一递推表模板，只碰 2/15 个 L2 邻域；GroupOT 给出 6 个该模板、1 个替代动态规划通过和 1 个闭式组合数通过，把覆盖推到 6/15（13.3% 到 40.0%），同时 AST 独立覆盖由 0 升到 8。这里变化发生在解法邻域，全部样本仍通过验证。

#### 跨模型复现与能力回退

跨模型上，β=0 的未中心版本在 Qwen3-8B、Qwen3-4B、Gemma-3-12B 和 Ministral-3-8B 的 180 题原始 L0 覆盖分别报告 +3.04、+2.56、+5.96 和 +12.56 pp，但 Llama-3.1-8B 为 −0.37 pp 且区间跨零；Llama 的 Binary 还在第 600 步发生塌缩，其失败与缺少多样性奖励之间的关系需要单独判断。匹配 KL .0005 的 Qwen 与 Ministral 也分别得到 +8.30 与 +11.68 pp L0，L2 方向同向但幅度较小。

通用能力方面，3 个随机种子在 HumanEval、IFEval strict、GSM8K 与 MusicTheory 四项准确率上相对初始模型最多下降 0.37 pp，并保留 Folk 的 NoveltyBench Vendi；这些结果来自 Qwen3-8B 的开放权重实验和部分单种子对照，适用范围限于所测模型。多任务监督微调虽在 MusicTheory 更高，却把 HumanEval 和 GSM8K 分别拉低 21.34 与 23.58 pp；只在音乐上拟合人类解的监督微调又让 APPS 通过率降至 23.96%，并明显伤害 Bach 和声有效性。通过率或单一基准的提高需要与结构覆盖和通用能力分开检验。

### 信用尺度、历史、参考池与表示视角的消融

历史对覆盖有明显作用。把 Folk 的 H 从 64 改为 0，会把 CLaMP 3 神经覆盖从 92.87% 降到 81.97%，并把音高 Cov@8 从 26.81% 降到 24.51%；只保留 25% 参考池使音高 Cov@8 少 4.51 pp，把中心化后的信用截到 [−0.2,1] 的紧版本少 8 道已解题并少 4.58 pp 音高覆盖。增加 w、调整 β 或把未中心版本改为尺度缩放，会改变组内信号尺度，同时仍受至少两条通过的要求约束；APPS 每题重访稀疏、历史容量固定为 0，因此其收益更依赖单次默认分布转移，跨题历史的贡献有限。上述消融多由单个种子或有限任务支持，方向可供参考，幅度需按具体池子重新测量。

#### 全局距离与分布偏移

覆盖增加也可能只反映同一表示的局部变化；作者在冻结的 768 维 CLaMP 3 空间，对 95 条人类旋律比较最大均值差异平方（MMD2）与 FD。下表按种子列出 KL-Binary 与音高训练 GroupOT 的有效样本距离，负差值表示更接近人类参考；只有逐种子区间整体低于零时，才可称该种子改善。

| Distance ↓ | Seed | KL-Binary | GroupOT | Difference [95% CI] |
| --- | --- | --- | --- | --- |
| MMD2 | 17 | 0.03618 | 0.03168 | −0.00450 [−0.01027, −0.00031] |
| MMD2 | 42 | 0.05795 | 0.03411 | −0.02384 [−0.03324, −0.01595] |
| MMD2 | 103 | 0.05151 | 0.05243 | +0.00093 [−0.00546, 0.00742] |
| MMD2 | Mean | 0.04855 | 0.03941 | −0.00914 [−0.02353, 0.00250] |
| FD | 17 | 0.22623 | 0.21642 | −0.00981 [−0.02296, −0.00141] |
| FD | 42 | 0.26425 | 0.22624 | −0.03800 [−0.05794, −0.02509] |
| FD | 103 | 0.26350 | 0.26747 | +0.00397 [−0.00704, 0.01665] |
| FD | Mean | 0.25133 | 0.23671 | −0.01461 [−0.04108, 0.00605] |

种子 17 和 42 的 MMD2 差值分别为 −0.00450 和 −0.02384，FD 也低于零；种子 103 却分别为 +0.00093 和 +0.00397 且区间跨零，方向转为不利。三个种子等权后，MMD2 均差 −0.00914、FD 均差 −0.01461，区间都跨零。故匹配覆盖提高在训练表示的音高空间更稳定，换到高维神经表示后，整体分布距离的全种子改善证据仍不充分。

#### 信用表示是否可互换

同一批旋律上音高信用与 CLaMP 3 神经信用是否选中同一通过，可以由相同池内比较检验。下表分别给出 GroupOT 与 KL-Binary 池的秩相关和 Top-1 同选概率。

| Pool | Neural credit | Pooled ρ | Group ρ | n | Top-1 (%) |
| --- | --- | --- | --- | --- | --- |
| GroupOT | CLaMP 3 (.05) | 0.073 [−0.021, 0.164] | 0.040 [−0.071, 0.148] | 209 | 26.3 [18.3, 34.9] |
| GroupOT | CLaMP 3 (.10) | 0.080 [−0.012, 0.167] | 0.052 [−0.063, 0.165] | 209 | 26.8 [17.5, 36.3] |
| KL-Binary | CLaMP 3 (.05) | 0.038 [−0.079, 0.155] | 0.033 [−0.087, 0.156] | 190 | 27.1 [18.0, 37.4] |
| KL-Binary | CLaMP 3 (.10) | 0.044 [−0.074, 0.167] | 0.026 [−0.084, 0.138] | 190 | 27.1 [18.2, 36.7] |

4 种情形的合并秩相关都在零附近，区间跨零；Top-1 同选概率约 26%–27%，两种信用的排序一致性较弱。结合正文的离线结果，音高信用更能预测被删去后的音高损失，神经信用更能预测神经空间损失，二者对哪一个通过最有贡献的判断存在差异。因此选择训练特征就等于选择要保护的人类属性；Vendi 或距离需要与这种归因检查结合。

温度与提示控制提供的是另一类调节，奖励结构仍需单独评估。原文在 KL-Binary .002 或熵正则上加入多样性提示、把熵系数设为 0.005 或 0.020，CLaMP 3 覆盖仍低于 KL-Binary .005 控制；升高温度在部分模型和任务直接增加规则违规或截断。温度扫描会软化集中指数，对传统层面覆盖恢复的作用有限；这里报告原文实际扫描的温度与系数。

### 盲听与代码盲评：多样性胜出，填充代价与代码结论有限

人工证据用于检验听者或评审能否看出差异，并与模型覆盖率互补。音乐盲听纳入 41 名完成且通过质控的听众，比较成对的 3 条旋律组；每组来自两个策略各抽 3 个合法通过，允许重复，共 328 次判断、24 个条目，涉及 23 条节奏。评分者不知道策略身份，只看哪组包含更多不同想法（Q1）以及哪组更像堆叠跳跃或冗余（Q2）；该设计评价感知多样性，平均意见分（MOS）音质分和总体审美评分属于其他评价维度。约 89.0% 的评分有音频播放记录，去掉未播放记录后仍有 292 次，方向相近。

在主要结局 Q1 上，GroupOT 总体净偏好为 +31.4 pp（胜/平/负 56.7%/18.0%/25.3%），对 Binary 为 +41.5 pp，对 Verbalized-style 为 +51.2 pp，两者的区间都高于零；对 KL-Binary 为 +8.1 pp 且区间跨零，匹配 KL 条件下的优势尚未确证。Q2 总体净值为 −14.3 pp，即更多听者觉得 GroupOT 更依赖明显填充；对 Binary 是 −22.0 pp，对 KL-Binary 缩到 −8.1 pp（p=0.172），事先规定的边际门槛仍未通过。对表面去重和只加提示，听感多样性收益最清楚；对同样带 KL 的强基线，覆盖收益尚未转为确证的主观优势，还伴随填充代价。

代码侧另做 22 名有效参与者的盲评，共 176 次判断。多数判断是平局：Q1 总体为 18.2% 胜、60.8% 平、21.0% 负，净 −2.8 pp，置信区间跨零；Q2 净 +1.1 pp，区间跨零。展示组要求双方都有至少 3 个合法通过，因此这项盲评检验同样已经通过后解法的变化；GroupOT 把更多问题变为通过的效果由通过率指标反映。代码主观算法多样性的正向人工证据有限。

后验分层去掉精确重复条目后，音乐 Q1 仍有 +27.0 pp 且区间 [2.0,49.4] 高于零，说明收益在剔除组内重复比较后仍存在；这是探索性分析，主要结论仍以预先声明的全部条目结果为准。可选音频和自报背景都属于自我选择变量，专业与非专业听众的差异属于相关性观察；代码分层样本更小且区间宽，主要终点仍以全样本预设分析为准。

### 人类参考并非普适质量，部署前还要跨过数据与验证边界

覆盖更广适用于特定任务条件。在答案单一且一个可靠模板已经够用的生产任务，标准二值 RLVR 更简单、更稳定；人类支持覆盖主要值得用于多解传统、需要多轮搜索，或要反对集体同质化的场景。即便在民歌上，语料偏差也会塑造奖励：原文提到德国旋律 2,676 首远多于荷兰 34 首，传统标签来自档案分类；把模型长期拉向静态池可能让不同模型互相靠拢、增加模式固化与许可证风险，需要持续策展。

算法边界也需写清。至少两条合法通过才能产生非零中心信用，稀疏通过或只抽到一条时退回二值奖励；APPS 按题隔离使历史容量为 0，稀疏重访下以单题奖励为准。参考池过小会使邻域估计不稳定，768 维神经信用存在高维距离集中；离线可用 ε=0.10 校准恢复标准差，主训练仍用 0.05，离线校准与在线训练分开评估。特征决定奖励保护哪类结构，音高信用和神经信用的交叉一致性弱，因此高 Vendi 需要与目标属性覆盖一起判断。

验证器保障写出的规则或测试，质量评估还需覆盖审美、文化语境与弱填充。民歌 11 条规则接受约 80.3% 的完整人类语料和 69.3% 的测试旋律，也拒绝原文构造的 1,106 个合成违规，审美、文化语境与弱填充仍需另评；代码单元测试覆盖给定输入，静态检查虽能找到二次复杂度和边界风险，隐藏规模仍需更多测试。盲听样本 41 人，对 KL 基线的优势尚未确证，代码盲评区间跨零；全参数训练、启用长思维链的 RLVR、专用音乐模型或封闭接口的权重级验证尚未覆盖，多项对照仍是单种子。

本文证据支持 GroupOT 在符号音乐和中等规模 Python 题上恢复部分被遗漏结构，并把多数普通能力保持在初始模型附近；把覆盖当作普适质量，或在缺乏可靠人类参考池、稳定验证器和人工评测时直接部署，都超出当前证据范围。所给材料未列出可核验的作者代码、权重或数据下载地址；这里确认的是方法、统计结果和复现前提，软件包公开状态仍需另行核验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：研究对象是符号旋律与 Python 文本，不是音频波形：音乐输入以音名、音符起始和时长等记号表示，原文未披露波形采样率、位深、码率、帧长或帧移、前瞻延迟与实时率（RTF）。盲听环节仅可选播放钢琴音频，未报告对应音频文件参数。
- **训练与评测数据**：主音乐测试为 Folk-Scale 的 137 条提示，Python 为 APPS 的 60 道开发题与 120 道留出题（总计 180）；补充集合含 Folk-Free 720 条、Lead-sheet 伴奏 643 条、Bach 和声 483 条。音乐训练参考池有 3,787 条旋律，训练参考与所有测试提示及目标分离。
- **算力与训练耗时**：主要训练与评测使用 NVIDIA L40 GPU；79 次训练运行、59,714 步和 76 次全量评测合计约 624 L40 GPU 小时，其中训练 474.5、评测 149.7，统计排除重试、部分评测和独立诊断扫描。
- **核心超参数与配置**：Qwen3-8B 上采用 LoRA，秩 64、缩放 32、丢弃率 0.1；TRL GRPOTrainer 的词元级 DAPO 损失、AdamW 融合优化器与 bf16。Folk-Scale 用 1,000 步、每组 16 次抽样、学习率 2×10^-5、β=0.005；APPS 用 500 步、每组 8 次、学习率 2×10^-5、β=0.0005、w=1 及训练后段截断。温度为 0.6，直接解码、核采样阈值 0.95；UOT 取 ε=0.05、τ=1、300 步 log-Sinkhorn，先进先出历史容量为 Folk 的 64 与 APPS 的 0。
- **推理速度与部署开销**：评测时只给提示直接生成，不检索人类参考，也不运行 UOT；每个测试提示抽 8 次。原文未披露推理延迟、实时率或显存。训练种子 17 的 Folk-Scale 日志平均每步墙钟 17.231 秒，验证约 0.0064 秒、奖励阶段约 0.1625 秒；单线程 CPU 求 UOT 的微基准约 22.694 毫秒（APPS AST）至 797.721 毫秒（German 民歌池）。
- **开源产物与协议状态**：所给材料未见可核验的作者代码、模型权重或数据下载地址；论文使用开放权重底座模型，不等于作者产物已经公开，也不能据此认定可直接运行复现。
- **附录与补充材料要点**：所给附录 A–J 包含 KL 条件分布与边际信用推导、参考池和历史消融、验证器规则失败与人类语料校准、逐种子结果、代码题定性例子、CLaMP 3 表示诊断、跨模型距离、训练不稳定性记录，以及 41 名听众的音乐盲听和 22 人的代码盲评协议；还报告温度扫描、抽样预算曲线和后验分层分析。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.34832v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将不平衡传输的行质量比转化为通过样本组内中心化信用，保留二元验证器和 KL 锚点，并规定历史仅参与竞争而不获得奖励。

- 核心优势：在 Folk-Scale 与 APPS 上采用匹配预算对照、等通过次数分解、三种子和多模型评测，同时报告绝对通过率与覆盖率的收益及代价。

- 核心优势：直接做了历史容量、25%/50% 参考池、信用截断等消融，并用留一删除相关、跨模型和跨传统结果定位适用边界。

- 主要短板：GroupOT 的匹配音高覆盖虽高于 KL-Binary，但无条件 Pass@1 仅 42.4%，低于 Binary 的 53.4% 和 Human SFT 的 54.2%，覆盖率也低于 Human SFT 的 95.1%。

- 主要短板：外部适用性受每条提示多通过、充足同传统参考池及开放权重 LoRA 直接解码约束，小型参考池、单通过组和部分单种子对照会限制结论，代码盲评亦未显示感知优势。

- 主要短板：可见材料未给出第一方可执行代码、训练后权重、数据集下载地址、许可证、Demo 或未来开源承诺。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
