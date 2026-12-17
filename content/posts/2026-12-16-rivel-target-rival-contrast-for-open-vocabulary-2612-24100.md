---
title: "RIVEL: Target-Rival Contrast for Open-Vocabulary Audio-Visual Event Localization"
date: 2026-12-16
draft: false
tags: [音频事件检测, 音视频理解, 多模态学习, 注意力机制]
categories: [论文速递]
description: "RIVEL 先检索视频级目标再比较目标与前 3 竞争者的时序证据，用单标量对比分调整目标与背景对数几率，在 OV-AVEBench 总体 Avg 达到 64.1%，检索正确时已见与未见的前景检出在 ±2 个百分点内等价，而词表膨胀与检索失败构成主要代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24100"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "目标与竞争者的相对证据如何决定每秒前景"
paper_digest_original_title: "RIVEL: Target-Rival Contrast for Open-Vocabulary Audio-Visual Event Localization"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24100v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24100v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24100v1.pdf"
paper_digest_version_manifest_sha256: "61dc2a54432c78fb1221a747aedf166b2a2bc47f33d14a71d7e6a98bd2a67695"
paper_digest_primary_task: "音频事件检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "RIVEL 先检索视频级目标再比较目标与前 3 竞争者的时序证据，用单标量对比分调整目标与背景对数几率，在 OV-AVEBench 总体 Avg 达到 64.1%，检索正确时已见与未见的前景检出在 ±2 个百分点内等价，而词表膨胀与检索失败构成主要代价。"
paper_digest_reader_sections: [{"heading":"同听同看才算前景，未见类别与词表膨胀是难点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段流程总览：相似度、验证、检索与目标竞争定位","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"解码器输入分组与单标量读出：目标、竞争与上下文分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界与训练目标：Oracle 目标训练、检索目标推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果、检索瓶颈与跨数据集迁移：公平性与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"阶段增益、角色敏感与词表鲁棒性：对照与反例","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Seoul National University of Science and Technology, Seoul, Republic of Korea","Medisensing, Seoul, Republic of Korea"],"name":"Seunggyu Jeong"},{"affiliations":["Seoul National University of Science and Technology, Seoul, Republic of Korea","Medisensing, Seoul, Republic of Korea"],"name":"Seong-Eun Kim"}]
paper_digest_abstract_sha256: "09f83fa85ec9a979b803f85b997fbcaba57a077ae8b6ba7ed0adb215bc9ab2c4"
paper_digest_sidecars: {"citation.bib":{"sha256":"155b0561fe8abaef8cf482efc4db2fde799a489efe72d496b3bd5a91d9710fc4","url":"/audio-research-portal/client/papers/2026-12-16/2612-24100/citation.bib"},"citation.json":{"sha256":"147023f8db9be79af074cf148592ee434cc5b0602765ffb95a26b5047dc9774b","url":"/audio-research-portal/client/papers/2026-12-16/2612-24100/citation.json"},"citation.ris":{"sha256":"301dc5b76a5b576441631af348fceaf4657bb4f6f5a811380db08657e38beffd","url":"/audio-research-portal/client/papers/2026-12-16/2612-24100/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"44bd8dfb150e963a15962dbaba00c65c0c6588329d08454bde7a8911c25cdedc","url":"/audio-research-portal/client/papers/2026-12-16/2612-24100/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1d16a9392283720391567b92286bb378af255878cf02d6753724dfdd77de2e9d"
paper_digest_api_reader_plan_sha256: "0f62354b9d50e097fad1afed1d21c174bec713856eaca72380c16e7dfeec0f01"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "34608988f1ece87e9e3c228d0a97c70aa55d38afa06a65d977202beed9d08a0d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fa3f18413d3e016c0e02ba94bfed155b2cace7c3cdef7d23bbf8489c2cfe69ef"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dbb3b2ca3a6655a2ed5774c872f4667cc5a334f43713393cadd66681bae6110e"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9bab96c5a05a037dcb3abeaed6e2fbdc6452d0fd499a635d416f2f7c09344ced"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 目标与竞争者的相对证据如何决定每秒前景

> 英文题目：*[RIVEL: Target-Rival Contrast for Open-Vocabulary Audio-Visual Event Localization](https://arxiv.org/abs/2612.24100v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Seunggyu Jeong：Seoul National University of Science and Technology, Seoul, Republic of Korea；Medisensing, Seoul, Republic of Korea
- Seong-Eun Kim：Seoul National University of Science and Technology, Seoul, Republic of Korea；Medisensing, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 开放词汇音频视觉事件定位（open-vocabulary audio-visual event localization，OV-AVEL）输入为 10 s 视频切分的 10 个 1 s 片段，输出为每个片段在 67 个事件类加背景上的标签，仅当同一事件同时可听且可见时判为前景。主流路线在共享音频视觉文本空间中用片段特征匹配文本原型，再对全候选归一化的目标概率做固定阈值判定，其分母随候选池扩大而稀释分数，使阈值对训练类到全量可见与不可见类的池扩张敏感。诊断显示在 M = 8 处固定阈值后，池增至 M = 68 时目标 softmax 概率的平衡准确率从 74.5% 变为 50.0%，而目标与最强非目标分差仅从 75.1% 变为 74.6%，说明瓶颈是阈值失效而非鉴别力丢失。

**核心思路与方法架构：** RIVEL 的直觉是用检索目标与高分对手之间随时间学习的相对比较替代绝对阈值。每段经冻结 ImageBind 编码得到音频与视觉特征，经单头自注意力适配与余弦相似度及融合得到片段分数，再由提议验证门控细化为提议验证（proposal-verification，PV）对数几率。注意力加权检索综合片段分与池化统计选出视频级目标 c*，并汇总高分非目标为对手证据，与上下文拼成目标 7 维、对手 6 维与上下文 10 维共 23 维解码器输入，经卷积残差与自注意力时序解码器由学习尺度输出每段一个目标对手对比分（target-rival contrast score，τ）。读出仅以 τ(t) (1c* - 1bg) 反向调节目标与背景对数几率，其余类不变后取最大值对应标签，若 c* 为背景则两项相消而不更新；除冻结主干外可训练量为 4.52M 参数。

**关键实验与核心代价：** 在 OV-AVEBench 总体平均值（Avg，越高越好 ↑）上，RIVEL 为 64.1 ± 0.5%，原文微调 ImageBind 基线为 57.8%，原文报告提升 6.3 个百分点；同一划分事件级 F1（event-level F1，Eve-F1，越高越好 ↑）从 49.5% 变为 59.5%，原文报告提升 10.0 个百分点。累积消融中 Avg 从 57.0% 变为提议验证后的 58.4 ± 0.2%，再经注意力加权检索变为 61.4 ± 0.8%，经目标对手时间定位变为 64.1 ± 0.5%，原文明确后两步 3.0 与 2.7 个百分点为重训含级间交互的联合差异而非孤立效应。零样本迁移到 AVE 的准确率上，RIVEL 为 64.4 ± 0.5%，高于同一 ImageBind 特征上微调基线的 61.9%，且在 OV-AVEBench 未出现的 13 类上为 67.0%。代价集中在检索，仅 70.9% 测试视频检索正确，其上 Avg 为 84.7 而其余为 13.9，误检为背景的事件视频得 17.1，而给予 Oracle / 理论上限目标则为 56.5；角色组互换使 76.7 ± 4.4% 前景段 τ 由正翻负，证实其依赖角色分配而非仅跟踪原目标。

**适用边界与深读导览：** 结论成立要求候选词汇覆盖真实事件且视频级检索正确，一旦检索为背景则第 4 阶段更新相消而无法自恢复；RIVEL 在纯背景视频与 6 s 及以下短事件上更强，而在贯穿整段的不可见类事件视频上弱于音频视觉大语言模型。在 AVE 上因无纯背景视频却对 24.9% 视频检出背景，去背景检索可升至 72.2 ± 0.9% 但会使 OV-AVEBench 降至 59.8%，大词汇与密集多标签退化主要来自检索而非定位本身。尚未覆盖的范围包括候选池继续扩大后的阈值重调策略、密集多标签长视频上的同口径端到端开放词汇对照，以及与在评测域直接优化调参方法的公平部署比较。如需复核检索正确下可见与不可见类等价性、检索误差分解与前景存在判定的瓶颈证据，可按需查阅下方长文中按主题展开的机制推导、消融对照与跨数据集迁移细节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/wa976/RIVEL> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同听同看才算前景，未见类别与词表膨胀是难点

开放词汇音频视觉事件定位要求对每条 10 秒视频的 10 个 1 秒片段逐段判定标签。只有当同一事件在该段既可听又可见时才判为前景，否则判为背景。输入是分段后的音频流与视觉流加候选文本原型，输出是每段在 67 事件类加背景共 68 标签上的预测。直升机在后段离开画面但声音延续，巴松管在前段可见但初始静音，两类片段虽单模态有信号但因不同时满足可听与可见而属背景。

传统闭集方法假设训练与测试类别固定，通过音频视觉融合提升已见类片段分类。开放词汇设定在测试时引入未见类，模型需用共享音频视觉文本空间匹配未见文本原型。OV-AVEBench 基于 VGGSound 构建，共 24,800 条视频与 67 类，其中 46 为已见类与 21 为未见类。训练划分 13,182 条仅含已见类，验证 5,798 条与测试 5,820 条中约 30% 属已见而约 70% 属未见，测试事件视频为 1,246 已见与 3,168 未见另加 1,406 纯背景视频。纯背景视频的归属沿用其来源类的已见未见划分，事件视频分析则把纯背景单列以避免口径混淆。

核心统计瓶颈是候选池膨胀改变归一化置信。目标概率经全池柔性最大归一化，分母包含全部候选，因此池增大即使原始目标分数不变，概率也会被稀释。原文固定诊断阈值在 \(M = 8\) 处选定并保持不变，当诊断池增至完整 \(M = 68\) 标签空间时，目标柔性最大概率的平衡准确率从 74.5% 跌至 50.0%，而目标竞争差值仅从 75.1% 变至 74.6%。柔性最大曲线下面积仅从 0.806 变至 0.801，说明准确率暴跌主要来自固定阈值而非判别力丧失。诊断池包含目标加背景再加随机非目标，阈值按前景背景平衡准确率选定。

RIVEL 的直觉是不直接阈值化单池归一化概率，而是比较检索目标与高分非目标的相对证据。系统先检索视频级目标 \(c^{*}\)，再为每段构建加权竞争证据并随时间比较，输出单标量对比分 \(\tau\left(t\right)\)。\(\tau\left(t\right) > 0\) 表示检索目标在段 \(t\) 活跃，\(\tau\left(t\right) < 0\) 表示背景，符号直接驱动目标与背景对数几率的反向调整。候选通过目标与竞争角色而非固定类别身份参与解码，因此同一比较规则可用于已见与未见类，新增强竞争者进入前 3 即改变竞争证据而不改变规则形式。

### 四阶段流程总览：相似度、验证、检索与目标竞争定位

RIVEL 分四个阶段组织。阶段 1 计算段级跨模态相似度，阶段 2 生成提案验证对数几率，阶段 3 做注意力加权视频级检索，阶段 4 做目标竞争时间定位并读出。冻结 ImageBind 主干提供音频、视觉与文本特征，阶段 1 至阶段 4 的可训练部分共 4.52M 参数。检索到的目标 \(c^{*}\) 只调整目标与背景的对数几率，不限制最终标签仍可在全部标签上经取最大值得到。

以 1 秒信号为例贯穿张量流更易看清分工。取 10 秒巴松管示例共 \(T = 10\) 段，每段冻结音频特征 \(a_{t}\) 与视觉特征 \(v_{t}\) 均为 1,024 维。各自经单头自注意力适配器跨 10 段精炼为 \(\tilde{a}_{t}\) 与 \(\tilde{v}_{t}\)，音频与视觉流在此阶段互不注意力。随后与 68 文本原型求余弦得音频文本分 \(S^{a}_{t,c}\) 与视觉文本分 \(S^{v}_{t,c}\)，经平方根乘积融合得融合分，形状为段数乘标签数。融合在每段内经最小最大归一化，分母加 \(10^{-8}\)，得到 \(S^{fused}_{t}\)。该分支保留音频、视觉与融合 3 路分数供后续提案与检索复用。

阶段 2 把每段融合分经音频与视觉提案头与验证门精炼为提案验证对数几率 \(S^{PV}_{t}\)。提案头给出标量 \(p^{a}_{t,c}\) 与 \(p^{v}_{t,c}\)，验证头读配对音频视觉证据输出 0 至 1 的门控 \(q^{a}_{t,c}\) 与 \(q^{v}_{t,c}\)，交叉项以一半权重相加。阶段 3 把每段 4 种分数加音频视觉绝对差做注意力输入，按段加权汇聚为视频级分数 \(g\left(c\right)\)，经取最大值得到 \(c^{*}\)，可为事件类也可为背景。注意力权重按段归一化，汇聚同时利用检索先验与跨模态一致信息。

阶段 4 按视频级检索分数取前 \(K = 3\) 非目标组成竞争集。当 \(c^{*}\) 为事件类时高排名背景可入选为竞争者，当 \(c^{*} = bg\) 时竞争者全为事件类。解码器输入 \(x_{t}\) 为 23 维，含目标 7 维与竞争 6 维及上下文 10 维，经线性投影加核大小为 3 的双层一维卷积残差与 4 头自注意力后输出每段一实数 \(\tau\left(t\right)\)，再经学习尺度 \(\gamma\) 缩放。读出仅改目标与背景，\(c^{*} = bg\) 时两指示向量相消而阶段 4 不改变对数几率，其余事件类对数几率原样保留。

### 解码器输入分组与单标量读出：目标、竞争与上下文分工

#### 输入分组与维度构成

解码器每段输入按语义角色组织，目标组 7 维刻画检索目标自身的分数与概率，竞争组 6 维刻画加权竞争者与差值，上下文组 10 维刻画一致性与检索置信。竞争组包含竞争减目标的提案验证差值，因此目标组与竞争组按构造重叠，消融不能视为独立信息源的分离。下段展示原文解码器输入的分组构成，维度单位为维，目标加竞争加上下文共 23 维。

| Group | Feature | Dim. |
| --- | --- | --- |
|  | audio, visual, and fused target scores; PV | 4 |
| Target |  |  |
| target logit |  |  |
|  | audio, visual, and fused target probabilities | 3 |
|  | attention-weighted audio, visual, and fused | 4 |
| Rival | scores; PV logit |  |
|  | attention-weighted fused probability | 1 |
|  | rival-minus-target PV difference | 1 |
|  | cross-modal agreement and fused margin | 2 |
|  | target and rival membership indicators | 4 |
| Context |  |  |
|  | retrieval confidence and margin | 2 |
|  | rival confidence and selection entropy | 2 |

该表保留原文分组与维度，目标侧含音频、视觉、融合目标分数与提案验证对数几率及概率，竞争侧含注意力加权音频、视觉、融合分数与融合概率及竞争减目标差值，上下文侧含跨模态一致与融合间隔及隶属指示与检索间隔及竞争置信与选择熵。单组输入明显弱于全输入，目标加竞争达 63.36，目标加上下文达 63.86，竞争加上下文达 63.97，与全输入 64.10 相差 0.74 与 0.24 及 0.13 个百分点，说明重叠子集已恢复全输入大部分信息而非互补来源。上下文中的隶属指示标记当前目标与竞争身份，检索间隔与选择熵则反映视频级决策的不确定程度。

#### 单标量读出与符号语义

读出公式只用一个标量同时推拉两端。记 \(S^{PV}_{t}\) 为未归一化提案验证对数几率向量，\(1_{c^{*}}\) 与 \(1_{bg}\) 为目标与背景指示向量，则段 \(t\) 最终对数几率向量为提案验证向量加 \(\tau\left(t\right)\) 乘两指示之差。\(\tau\left(t\right) > 0\) 时目标对数几率增加等量而背景对数几率减少等量，\(\tau\left(t\right) < 0\) 时更新方向反转，\(\tau\left(t\right) = 0\) 时退化为提案验证读出。其余事件类对数几率保持不变，最终标签经全标签取最大值得到。

按原文算一步可看清变量类型与去向，此处为教学假设而非实测。设某段提案验证目标与背景对数几率分别为 0.8 与 1.0，解码器输出 \(\tau\left(t\right) = 0.5\) 为实数标量，则最终目标为 1.3 而背景为 0.5，取最大值由背景翻为目标。若 \(\tau\left(t\right) = -0.5\) 则目标为 0.3 而背景为 1.5，仍判背景。这里 \(t\) 为 1 至 10 的整数索引，\(c^{*}\) 为离散类别标签，\(\tau\) 为实数，门控与概率为 0 至 1 实数，结果去向是每段最终标签与事件级区间拼接。符号为零的相等动作对应不调整，直接沿用提案验证结果。

### 冻结边界与训练目标：Oracle 目标训练、检索目标推理

参数冻结边界清晰。ImageBind-Huge 主干全程冻结，只训练适配器、提案验证头、检索头与目标竞争解码器。适配器约 4.21M 参数用单头自注意力隐藏 256 维与前馈 512 维，解码器约 0.20M 参数用宽度 128 与舍弃率 0.1 及核大小为 3 的残差时间卷积与 4 头自注意力，全模型可训练 4.52M 参数。训练与推理的检索条件不同，训练时间方向用真值视频类作为 Oracle 目标决定竞争选择、解码器输入与最终读出，反向在测试时改用检索预测目标 \(c^{*}\)，因此主结果均含检索误差而诊断可用 Oracle 目标隔离定位误差。

训练目标由五项加权组成。最终输出交叉熵权重为 1.0，提案验证交叉熵权重为 0.5，检索交叉熵权重为 1.0，三态 KL 权重为 0.5，目标竞争二元交叉熵权重为 0.5。其中最终项与目标竞争项监督 \(\tau\) 使前景段为正而背景段为负，检索项直接监督视频级分数，三态辅助头预测目标活跃与竞争活跃及背景但不进入最终预测。梯度经最终读出回传至解码器与竞争加权，再经提案验证与适配器更新表示，冻结主干不接收梯度。训练用 Adam 与常数学习率 5 × 10-5 及批大小 32，共 10 轮，验证 Avg 选检查点并在测试集报告 3 个种子 123 与 456 及 789 的均值加减标准差。

推理与部署按分段全序列执行，不做自回归逐段采样。输入 10 段一次性组装为序列，时间卷积看前后各 1 段的局部上下文，自注意力再看全 10 段长程依赖，每段输出一个 \(\tau\) 后做单步读出。原文未披露采样率、帧率、码率与前瞻延迟，复现只能按 10 个 1 秒片段与 1,024 维冻结特征及 68 标签实现。单视频批量为 1 时含特征提取约 0.40 秒，同条件语言模型约 2.08 秒与约 4.4 秒，解码器本身开销远小于特征提取与大模型推理。

训练与推理的不一致在附录有代价验证。用检索目标、按视频概率 0.5 混合、概率从 0 至 1 线性增加的课程及按 0.2 概率随机错目标再训练阶段 4，端到端 Avg 为 60.8 至 63.6，均低于 Oracle 目标训练的 64.1。把错误训练目标的相关片段按非活跃监督仍未超过正确配对训练，说明阶段 4 依赖正确目标竞争对，无法靠训练期扰动恢复背景检索失败。验证集上 Oracle 目标为 73.6 加减 0.8 而检索目标为 63.7 加减 0.7，差距同样指向检索环节。

### 主结果、检索瓶颈与跨数据集迁移：公平性与代价

#### 评测协议与公平性

评测在 OV-AVEBench 测试集进行，指标为片段准确率与片段级 F1 及事件级 F1，三者算术平均为 Avg。已见与未见划分遵循基线并含纯背景视频，另有事件视频子分析只比较 1,246 已见事件与 3,168 未见事件而把 1,406 纯背景视频单列。结果平均 3 个种子并报告标准差，基线值取自原基线，已标注运行为同代码重跑，AV2A 分官方权重与 ImageBind 特征验证调阈两版。自动指标无人工听测，神经代理听感分数亦未使用，方差以种子标准差与视频级检验区间呈现。调优均在验证集完成，测试视频与新增干扰类不参与阈值选择。

下表为定量主结果的逐字依据整理，数值写法保留原文百分号与英文单位原样，基线指微调后 ImageBind 基线。

| 项目 | 数值 |
| --- | --- |
| 总体 Avg | 64.1% |
| 相对基线提升 | 6.3 percentage points |
| 基线到 RIVEL | from 57.8 to 64.1 |
| 事件级 F1 提升 | 10.0 points |
| 事件级 F1 | from 49.5 to 59.5 |
| 已见与未见 Avg | 73.0 on seen classes and 60.5 on unseen classes |

表后一步验算可看清宏平均与按样本合并的区别。Avg 定义为准确率加片段级 F1 加事件级 F1 除以 3，属于指标间宏平均而非按片段加权。原文报告基线总体 Avg 为 57.8，RIVEL 为 64.1，提升为 6.3 个百分点，即 57.8 加 6.3 等于 64.1。事件级 F1 从 49.5 升至 59.5，提升 10.0，说明增益在事件级仍成立。RIVEL 已见 Avg 为 73.0 而未见为 60.5，差距 12.5 个百分点，术语中已见指训练出现类而未见指训练未出现类，变量均为百分比，结果去向是验证 Avg 选检查点与测试 Avg 排名。

下段展示检索准确率的完整对照，单位均为 %，背景指纯背景视频，Oracle 行用真值前景存在为理论上限而非可实现策略。

| Setting | Total | Seen | Unseen | BG |
| --- | --- | --- | --- | --- |
| Raw | 70.9 ± 1.4 | 82.9 ± 1.0 | 73.5 ± 4.4 | 54.6 ± 5.4 |
| Calibration only | 70.7 ± 0.7 | 86.8 ± 0.4 | 81.1 ± 2.7 | 33.0 ± 3.4 |
| Oracle FG/BG only | 88.9 ± 1.2 | 89.1 ± 0.2 | 83.9 ± 2.1 | 100.0 |
| Oracle FG/BG + cal. | 89.1 ± 1.0 | 89.0 ± 0.3 | 84.3 ± 1.8 | 100.0 |

该表把前景存在检测与类别选择分离。原始检索总体为 70.9% 加减 1.4%，已见事件 82.9% 而未见 73.5% 及纯背景 54.6%。仅做验证集类分数校准总体为 70.7%，已见升至 86.8% 而未见升至 81.1%，但纯背景跌至 33.0%，说明校准以背景误报换事件类别准确。Oracle 前景存在指示把总体推至 88.9% 再加校准至 89.1% 上限，纯背景达 100.0%，因此主要瓶颈是前景存在检测而非已知前景后的类别选择。无 Oracle 时校准使未见事件视频 Avg 从 62.0 升至 66.0，但纯背景误报使总体 Avg 从 64.1 降至 62.7。

#### 前景对比分的跨类别一致性

下图导读覆盖正确检索视频的前景片段对比分分布，横轴为目标竞争对比分，纵轴为密度，蓝色为已见类而棕色为未见类，灰色虚线为零阈值，左侧浅色为判定背景区。分布在 3 种子上汇合，均值 2.68 与 2.35，差异效应量 0.29，约 98% 前景片段大于零。

![原论文 Figure 4：Target-rival contrast scores on foreground segments of correctly retrieved videos, pooled over…](/audio-research-portal/images/papers/2612.24100/figure-3-fa13117890cd4ab8.png)

*论文图 3：正确检索视频中前景片段对比分的已见与未见分布，虚线为零阈值与背景判定区（原论文 Figure 4）。*

该图表明条件正确检索时符号准确率跨类别一致。视频为分析单位，每条正确检索前景视频贡献其前景片段中大于零的比例，已见与未见均值在 ±2 个百分点内容忍区间内等价，每种子双单侧检验均通过，±1 个百分点时仅 456 种子未通过。等价是有条件的，全体事件视频的最终预测前景真阳性率为已见 78.0% 对比未见 67.8%，差距约 10.2 个百分点，主因未见检索失败率 26.6% 高于已见 17.1%，失败后真阳性率近零。背景段误报率在两类视频中分别为 36.3% 与 37.2%，同样接近。

#### 选择性预测与跨数据集迁移

下图导读为按段级最大柔性最大概率均值排序视频后的保留性能，横轴为覆盖率从 100% 至 50%，纵轴为保留视频 Avg，单位均为 %，含 Oracle 按实现 Avg 排序的上界与随机保留下参考及同分数排序的重训微调基线。

![原论文 Figure 5：Selective performance on retained videos.](/audio-research-portal/images/papers/2612.24100/figure-4-a63a0831d79a6075.png)

*论文图 4：按置信度保留视频的选择性预测曲线，横轴为保留覆盖率与保留视频 Avg 的关系（原论文 Figure 5）。*

该图表明覆盖率换性能的代价非 RIVEL 独有。RIVEL 从全覆盖 64.1 升至 70% 覆盖 71.1 加减 0.4 与 50% 覆盖 74.9，均高于随机保留而低于 Oracle 上界。同排序使重训微调基线在 70% 覆盖提升 5.1，但各覆盖率 RIVEL 仍最高。下段展示零样本迁移到 AVE 的准确率对照，单位为 %，调优数据与主干在表头注明，AVE 共 28 类 402 测试视频。

| Method Backbone Tuned on | Acc (%) |
| --- | --- |
| ImageBind (TF) ImageBind – | 54.8 |
| ImageBind (FT) ImageBind OV-AVEBench | 61.9 |
| RIVEL ImageBind OV-AVEBench | 64.4 ± 0.5 |
| no BG retrieval ImageBind OV-AVEBench | 72.2 ± 0.9 |
| AV2A† ImageBind OV-AVEBench | 57.7 |
| AV2A CLIP&CLAP LLP | 68.5 |
| AV2A LanguageBind LLP | 72.8 |
| AV2A† ImageBind LLP | 72.4 |

该表点出至少一个未胜出项与调优依赖。RIVEL 在 OV-AVEBench 调优时 AVE 为 64.4% 加减 0.5%，高于同特征微调基线 61.9%，但低于在 LLP 调优的 AV2A 的 68.5% 与 72.8% 及 72.4%。按重叠分组，在 OV-AVEBench 缺席的 13 类 177 视频上为 67.0%，高于重叠已见 9 类 61.9% 与重叠未见 6 类 63.4%，说明迁移不依赖类别重叠。AVE 无纯背景视频而 RIVEL 在 24.9% 测试视频检索为背景，排除背景检索升至 72.2% 但 OV-AVEBench 降至 59.8，证实背景先验是跨数据集代价来源。

### 阶段增益、角色敏感与词表鲁棒性：对照与反例

#### 阶段累加与证据重叠

下段展示累积阶段消融，单位为 %，每行重训所列阶段，阶段 3 只在检索目标与背景间预测，阶段 4 为整体保留因单独竞争选择无定位输出。

| Configuration | Avg |
| --- | --- |
| Cross-modal similarity (Stage 1) | 57.0 ± 1.0 |
| + Proposal-verification (Stage 2) | 58.4 ± 0.2 |
| + Attention-weighted retrieval (Stage 3) | 61.4 ± 0.8 |
| + Target-rival temporal localization (Stage 4) | 64.1 ± 0.5 |

该表量化检索与定位的联合增益而非孤立效应。跨模态相似度 57.0% 加减 1.0%，加提案验证至 58.4% 加减 0.2%，加注意力检索至 61.4% 加减 0.8%，加目标竞争时间定位至 64.1% 加减 0.5%。阶段 2 提升 1.4，阶段 3 提升 3.0，阶段 4 提升 2.7，重训使增益含阶段间交互。阶段 3 全标签预测为 57.6，低于只比目标与背景的 61.4，说明检索聚焦二选一时更强。用缩放目标减竞争提案验证差值作对比分为 57.7，加段级线性头为 58.7，非线性无跨段交互对照为 62.8，RIVEL 以 64.1 超出 1.3 加减 0.4，多数增益来自非线性容量而时间交互为小而一致的额外提升。

下图导读为两段未见类非连续事件的逐段演进，上段婴儿笑声与下段电动剃须刀各 10 段，行依次为音频波形、视觉缩略图、真值、提案验证、检索读出与最终预测，右侧为正确段数。

![原论文 Figure 6：Per-segment predictions from the full RIVEL model for two unseen-class OV-AVEBench test clips with…](/audio-research-portal/images/papers/2612.24100/figure-5-f836d62204812ad4.png)

*论文图 5：两段未见类非连续事件的逐段预测演进，上段婴儿笑声下段电动剃须刀（原论文 Figure 6）。*

该图把阶段贡献落到具体段。上段真值在第 4 与第 8 至第 10 为背景，提案验证 7 对 10，检索纠正第 3 段儿童误报至 8 对 10，最终纠正第 1 段背景误报至 9 对 10，剩余第 8 段背景误报为儿童。下段真值在第 5 与第 8 至第 10 为背景，提案验证 8 对 10，检索纠正第 6 段人物误报至 9 对 10，最终纠正第 4 段背景漏检至 10 对 10。2 例均为未见类，证明检索与时间比较能恢复被打断的前景而不只依赖整段持续事件。短事件与背景交替是主要难点，长持续事件更易被整段判对。

#### 角色敏感与词表膨胀

角色交换干预检验对比分是否使用分配的角色。交换目标与竞争证据组及隶属特征，保持检索置信、检索间隔、竞争置信、选择熵与竞争权重不变，若对比分依赖角色则前景段符号应由正翻负。完整交换使 76.7% 加减 4.4% 前景段符号从正翻负，最终标签改变 64.3% 加减 7.7%。仅保留差值而交换其余使 45.2% 加减 16.8% 翻转，仅取反差值使 1.6% 加减 1.2% 翻转，说明对比分依赖证据如何分配到两角色而不只依赖差值特征，但固定上下文仍影响输出。对照排除了只跟踪原始目标证据的解释。

下图导读为诊断词表膨胀对照，横轴为诊断池大小从 2 至 68，纵轴为信号减各自阈值，红色圆点为池化柔性最大而蓝色方块为目标竞争差值，阈值在 8 处选定后固定，五次随机池平均。

![原论文 Figure 2：Controlled candidate-pool sweep, where M includes event labels and background.](/audio-research-portal/images/papers/2612.24100/figure-1-e92f32a452fa2d2a.png)

*论文图 1：诊断词表从 2 增至 68 时池化柔性最大值与目标竞争差值的阈值稳定性对照（原论文 Figure 2）。*

该图表明相对信号更抗池膨胀。池化柔性最大随池增大持续下降并在 8 后跌破零进入漏检背景区，蓝色差值基本水平。端到端词表从 68 增至 311 时，RIVEL 从 64.1 降至 54.3，重训微调基线从 57.0 降至 45.0，RIVEL 在各大小保持最高且差距从 7.1 扩至 9.3。检索准确率从 70.9% 降至 58.9%，正确检索视频 Avg 仅从 84.7 变至 83.4 而错误检索从 13.9 变至 12.7，约 8.5 个百分点的 9.8 下降来自检索。各词表重调前景阈值仅挽回基线 12.0 下降中的 2.2，RIVEL 不重调仍高于重调基线，证实优势非阈值校准可解释。

### 边界、未验证条件与复现前提

主要局限是对视频级检索的依赖。阶段 4 在 \(c^{*} = bg\) 时按构造不改变对数几率，事件视频中 9.9% 被检索为背景时 Avg 为 17.1，而 Oracle 目标下为 56.5。错误检索为其他事件的 8.2% 视频 Avg 为 7.6，低于提案验证读出的 13.9，因为对比分会支撑错误目标。训练用 Oracle 目标而推理用检索目标的不一致未被扰动训练解决，混合、课程与随机错目标重训均低于 64.1。阶段 4 无法从背景检索中恢复，这是端到端差距的重要来源。

假设边界与未验证部署条件需明确。模型假设测试事件属候选词表，未测试词表外事件的拒绝能力。背景先验从 OV-AVEBench 学到并带到无背景的 AVE，导致约 1/4 AVE 视频被检索为背景。UnAV-100 稠密多标签与 75 对 25 及 50 对 50 十次随机划分下定位与检索均有已见未见差距，端到端平均精度未见与已见比为 76%，但划分与指标不同于 OV-DAVEL 而不构成直接比较。语言模型在 10 秒全长未见事件识别更强而在纯背景与至多 6 秒事件弱于 RIVEL，工程选型需按事件长度与误报容忍权衡。选择性预测的排序分数未经额外训练，低置信舍弃可换性能但减少覆盖。

复现前提分三件事说明。代码方面论文给出链接，第三方检查显示当前可达，但归属与分支完整性未确认，需自行核对脚本与环境。权重方面冻结 ImageBind-Huge 与可训练 4.52M 参数的提供状态原文未披露，不能视为可直接下载。系统方面需按 10 个 1 秒片段、68 标签、前 3 竞争、验证 Avg 选点与 3 种子平均复现，采样率与前瞻延迟缺值不按惯例补充。有演示时建议对照基线试听背景打断与短事件，避免仅看全长事件的识别分数。温度等缺值不补，阈值比较符与单位按原文保留。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每条视频 10 秒切分为 10 个 1 秒片段，冻结 ImageBind-Huge 音频视觉文本特征均为 1,024 维，候选为 67 事件类加 1 背景共 68 标签，竞争集取前 3 非目标，采样率帧长码率原文未披露
- **训练与评测数据**：OV-AVEBench 共 24,800 条 10 秒视频，67 类含 46 已见类与 21 未见类，划分为 13,182 训练与 5,798 验证及 5,820 测试，训练仅含已见类，测试含 1,246 已见事件与 3,168 未见事件及 1,406 纯背景视频，AVE 含 28 类共 3,339 训练与 402 验证及 402 测试视频
- **算力与训练耗时**：单张 48 GB NVIDIA RTX A6000，Ubuntu 22.04，Python 3.11，PyTorch 2.0.1，CUDA 11.7，全局梯度范数裁剪至 0.8，共训练 10 轮
- **核心超参数与配置**：Adam 常数学习率 5 × 10-5，批大小 32，可训练参数 4.52M，适配器单头隐藏 256 前馈 512，解码器宽度 128 舍弃率 0.1，双层核大小 3 卷积加 4 头注意力，损失权重依次为 1.0 与 0.5 及 1.0 与 0.5 及 0.5
- **推理速度与部署开销**：批量为 1 时含特征提取约 0.40 秒每视频，同条件 Qwen2.5-Omni 约 2.08 秒与 Qwen3-Omni 约 4.4 秒，选择性预测在 70% 覆盖为 71.1 与 50% 覆盖为 74.9
- **开源产物与协议状态**：论文正文给出代码链接，第三方检查显示该链接当前可达，仓库归属权重数据与说明完整性未在本轮材料中确认，复现需按原文流程自行核对环境与脚本
- **附录与补充材料要点**：所给材料可见附录要点，含损失权重与优化环境，解码器分组消融与角色交换对照，候选池诊断与词表扩张，视频级等价检验按种子统计，AVE 按重叠分组与 UnAV-100 十次随机划分及语言模型对照协议

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24100v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：OV-AVEBench 总体 Avg 达 64.1±0.5% 较微调 ImageBind 基线 57.8% 提升 6.3 个百分点，事件级 F1 从 49.5% 提升至 59.5%。

- 核心优势：角色组互换使 76.7±4.4% 前景段 τ 由正翻负，仅否定差值特征仅 1.6±1.2% 翻转，证实依赖角色分配而非仅跟踪原目标。

- 核心优势：零样本迁移 AVE 准确率 64.4±0.5% 高于同特征微调基线 61.9%，在 OV-AVEBench 未出现 13 类上达 67.0% 显示跨集泛化。

- 主要短板：Unseen 子组 Avg60.5±0.8% 落后于 Gemini 3 Flash 的 61.5% 构成反例，严禁宣称全面领先，胜出项仅为 Total 与 Seen 及事件级 F1。

- 主要短板：视频级检索正确率仅 70.9%，正确时 Avg 为 84.7 而其余仅 13.9，误检为背景的事件视频仅 17.1 而 Oracle 可达 56.5，瓶颈集中在检索。

- 主要短板：Stage3 至 Stage4 的 3.0 与 2.7 个百分点原文明确为重训含级间交互的联合差异而非孤立效应，纯跨段时间增益仅 1.3 个百分点。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
