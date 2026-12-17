---
title: "MANTA: Medical Answers, Natively from Text And images"
date: 2026-12-16
draft: false
tags: [通用多模态问答, 多模态学习, 医疗音频, 模型权重, 基准测试]
categories: [论文速递]
description: "医学闭集决策需要校准概率而非自由文本，MANTA 以冻结骨干加决策头单次前向输出概率，在域内大幅领先而考试题落后，接入智能体后以阈值分流节省大量语言模型工作量。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.23439"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "一次前向给出校准概率：MANTA 如何把医学问答做成决策"
paper_digest_original_title: "MANTA: Medical Answers, Natively from Text And images"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.23439v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.23439v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.23439v1.pdf"
paper_digest_version_manifest_sha256: "a6be5325913faaf88db8dea01cee36dfd4c7bc4ce15623a6989f229a7f5de23c"
paper_digest_primary_task: "通用多模态问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"application","id":"application.medical","label":"医疗音频"},{"facet":"artifact","id":"artifact.model-weights","label":"模型权重"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "医学闭集决策需要校准概率而非自由文本，MANTA 以冻结骨干加决策头单次前向输出概率，在域内大幅领先而考试题落后，接入智能体后以阈值分流节省大量语言模型工作量。"
paper_digest_reader_sections: [{"heading":"闭集医学决策为何需要校准概率而非自由文本","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结视觉语言骨干与三步决策头如何单次前向给概率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"442 个来源如何均衡为 8,505,758 个请求并转为三类问题","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"交叉熵加 Brier 与有序评分如何分两阶段训练并做增强","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内大幅领先而考试题落后：准确率校准与延迟放在同一标尺看","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"十个临床智能体中路由核验与终答选择带来何种增益与节省","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"校准何时变差与复现需要哪些前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Division of Computational Medicine, Department of Medicine, Stanford University","Department of Mathematical Modelling, Statistics & Bioinformatics, Ghent University"],"name":"Max Van Puyvelde"},{"affiliations":["Division of Computational Medicine, Department of Medicine, Stanford University"],"name":"Marija Pizurica"},{"affiliations":["Division of Computational Medicine, Department of Medicine, Stanford University"],"name":"Ibrahim Gulluk"},{"affiliations":["Department of Mathematical Modelling, Statistics & Bioinformatics, Ghent University"],"name":"Wim Van Criekinge"},{"affiliations":["Division of Computational Medicine, Department of Medicine, Stanford University"],"name":"Olivier Gevaert"}]
paper_digest_abstract_sha256: "2d0a291b65e30eb6a974b4e2fe60d6e2b76c7bf0c8558b1770cb66cb00d65280"
paper_digest_sidecars: {"citation.bib":{"sha256":"ec01f8365b85c16c04d59f310d89037f950c867e5e2b7f0ebf8d34dcadc8d47e","url":"/audio-research-portal/client/papers/2026-12-16/2612-23439/citation.bib"},"citation.json":{"sha256":"2f580f058e25fc6fac036483ee803863d6b425caaf02822bef7b7733f4e4e40c","url":"/audio-research-portal/client/papers/2026-12-16/2612-23439/citation.json"},"citation.ris":{"sha256":"7f71684c11356070c7c436cae03edabf5a63638ddf5f3f410ad6712abd08d798","url":"/audio-research-portal/client/papers/2026-12-16/2612-23439/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4400c30847fc005440d092e29a75969dbafcc247d097edaff81edc4b422fc134","url":"/audio-research-portal/client/papers/2026-12-16/2612-23439/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "40405252ef5daa75e11bfa55a3342bac3c25f42f3ae9ffb7f038abc9d3a3cbc1"
paper_digest_api_reader_plan_sha256: "3d813ad22c5f3f6888787bb67960ba3f2a983094128e72bc6616b85bda7fbf41"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a8d2b33c47db19ee0c88d0f27cf30300d5cbd56304530fe6193362a48df91740"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d5a1a3901f475523eb7d242c0eee48b0d2a602541748bc680cce9cac1ebdd126"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6770ce2dfcbd6bd350046aed8dbaba524bda94c705b24e269183178b43605e17"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "29270b94daf5c7414bb7f6ed238913a61a7ec5b8e245411e53b1a4eac21d2d44"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 一次前向给出校准概率：MANTA 如何把医学问答做成决策

> 英文题目：*[MANTA: Medical Answers, Natively from Text And images](https://arxiv.org/abs/2612.23439v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)
- **研究产物**：[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 6.5/10 | 技术严谨 7.2/10 | 实验充分 8.0/10 | 清晰度 5.5/10 | 影响力 3.8/10 | 开源 6.0/10 | 可复现 8.6/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Max Van Puyvelde：Division of Computational Medicine, Department of Medicine, Stanford University；Department of Mathematical Modelling, Statistics & Bioinformatics, Ghent University
- Marija Pizurica：Division of Computational Medicine, Department of Medicine, Stanford University
- Ibrahim Gulluk：Division of Computational Medicine, Department of Medicine, Stanford University
- Wim Van Criekinge：Department of Mathematical Modelling, Statistics & Bioinformatics, Ghent University
- Olivier Gevaert：Division of Computational Medicine, Department of Medicine, Stanford University

## 📌 核心摘要

**问题与瓶颈：** 医学工作多为封闭选项判定，输入为病例文本或 JSON 状态加可选图像，附 1 至 64 个结构化问题，每题含编号、类型、指令与候选项，类型为 choice、noul 与 score，输出需为每题每个选项的校准概率以支持阈值判定与转交。生成式视觉语言模型以自由文本作答，需解析且无可用概率，每生成词元都增加时延与费用。已有通用决策模型以单次前向输出概率，但训练于通用数据，在医学标签上存在位置偏好与校准不足，难以处理不确定病例与高吞吐质控需求。

**核心思路与方法架构：** 与同架构无医学训练的 Clef 相比，MANTA 保留骨干、提示序列化与决策头总体设计，增量是将训练换为医学决策请求并将选项按随机顺序呈现，训练时随机打乱，评估时按每请求固定随机顺序呈现，以消除按编号排序带来的位置偏好。视觉塔将图像切为 16 像素块并将每 2 × 2 组块特征合并为一个图像词元，语言模型以三层门控 DeltaNet 层加一层门控注意力为单元读取序列。骨干权重冻结，仅训练注意力与多层感知机投影上秩为 128 的低秩适配增量与宽度为 1,024 的决策头，发布时增量已合并。决策头先以选项文本均值、输出嵌入行均值与指令均值构建查询并经两层交叉注意力路由证据，再经四层解码器在请求内联合解码得到每题向量，最后以词法先验对数几率与门控联合分数之和经按题 Softmax 输出概率，全程无文本生成。

**关键实验与核心代价：** 在聊天模型比较子集 6,700 问医学行上，准确率指标下 MANTA-27B 为 86.1%，MANTA-4B 为 86.1%，高于 liquid-d1-ultra 的 71.2%，而在 1,005 问带图考试集上 MANTA-27B 为 63.1%，低于 Gemini 3.8 Flash 的 87.1%，属同题对照下的逆向组。在通用 5,792 问行上 MANTA-27B 为 90.7%，高于 pplx-decider-v1.2 的 86.8%。在 5,829 问域外问题上 MANTA-27B 为 70.6%，领先 liquid-d1-ultra 1.4 个百分点，配对差区间为 0.2 至 2.6。工程代价上两模型同配方训练，MANTA-27B 用 8 节点 × 8 个 H100 耗约 1,800 个 GPU 小时，MANTA-4B 用 4 节点 × 8 个 H100 耗约 600 个 GPU 小时，BF16 发布权重分别为 55.0 GB 与 10.6 GB，对应约 60 GB 与约 16 GB 显存，单 H100 批量为 1 时每请求中位数时延分别为 148 ms 与 68 ms。智能体侧 Meissa MedQA 200 问基线为 0.585，答前置加低置信才运行 panel 后 MANTA-27B 为 0.870，总计算降至 0.27 倍，胸片智能体 200 问基线为 0.525，答前置后为 0.765。

**适用边界与深读导览：** 结论成立于训练覆盖的任务与采集问题，域外未见标签与宽知识考试题明显更弱，作者明确模型为研究模型而非医疗器械。需重点核查随机选项顺序与联合解码对位置偏好的消除、词法先验与门控联合分数的校准贡献，以及最终答案选择带来精度增益而路由与把关带来调用节省的分工，这决定了 27B 答题与 4B 控制的选型。训练划分存在字面算术出入，训练行请求数多于问题数，原文未解释，深读时以原文数字为准而不另推定。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/gevaertlab/MANTA-27B> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 论文所列链接：<https://huggingface.co/gevaertlab/MANTA-4B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Cloudflare/clef> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3.8-27B> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 闭集医学决策为何需要校准概率而非自由文本

医学一线工作大量是闭集选择，例如判断图像属于哪种模态、骨折是否可见、病例符合哪种诊断或病变处于哪一级。任务专用分类器回答迅速准确，但每个模型只覆盖单一标签集，换一类问题就要换模型。生成式视觉语言模型则相反，任意问题都能用文字回答，却需要解析自由文本才能得分。

更关键的代价在置信与计算两处。生成式回答不提供可用概率，遇到不确定病例难以分流给人工或更大模型复核。同时每次回答都要逐词元生成，重新读取不断增长的上下文并写出推理痕迹，成本随轮数膨胀。通用决策模型试图兼顾两者，一次前向直接给出选项概率，但此前可用的模型只在通用数据上训练，医学术语与图像模态覆盖不足。

MANTA 把一次决策请求定义为状态加结构化问题。状态是描述病例的字符串或任意 JSON 值，可附带图像。每个请求含 1 - 64 个问题，每题有编号、类型、指令与选项，类型分为多选一、有无判断与有序等级三类。模型单次前向为每题每个选项返回概率，不生成任何文本。提示至多容纳 4,096 个词元，单图至多 1,024 个词元，每个词元对应 32 × 32 像素。状态过长时从尾部截断，问题与选项永不截断。选项在训练时随机排序，评估时按每请求固定随机顺序呈现，以消除频繁标签占据固定位置带来的偏置。

训练规模是 8,505,758 个决策请求，覆盖医学图像模态、生理信号与临床文本。在训练来源的留出测试上，MANTA-27B 答对 87.8%，MANTA-4B 答对 87.3%，最佳通用决策模型为 71.2%，且 MANTA-27B 的校准误差为 0.021。接入 10 个已发表临床智能体后，无需微调，9 个系统提升，语言模型工作量至多降低 82%，终答准确率提升 4 - 37 个百分点。强证据集中在域内与图像任务，代价集中在域外校准与知识密集型考试题，下文沿端到端数据流展开。

### 冻结视觉语言骨干与三步决策头如何单次前向给概率

以附录示例贯穿全程，输入为 67 岁男性发热 3 天、脓性痰、右侧胸膜痛、指氧 89 % 的文本状态，加 1 幅图像与 3 个问题，分别是诊断多选、有无低氧血症判断与病情严重程度分级。文本与图像词元拼接为单一序列，问题块按编号、类型、指令与逐行选项序列化，模型读取后直接给出每题的概率分布，严重程度等四选项的示意概率为 0.62、0.21、0.11 与 0.06。

要理解张量如何分叉再汇合，可先看决策头结构。下图把左侧全部词元记忆、中间四层变换与右侧每题独立归一化放在同一流程，箭头表示单次前向的数据方向，无任何自回归循环。图中右侧条形长度对应概率大小，颜色深浅对应置信高低，是后文阈值分流的直接依据。该图对应 MANTA-27B 配置，是建立形状直觉的关键。

![原论文 Figure 1：The MANTA model (MANTA-27B shown).](/audio-research-portal/images/papers/2612.23439/figure-1-1fb576600f2d789a.png)

*论文图 1：冻结骨干与决策头流程：词元记忆经路由与联合解码后每题独立归一化输出概率（原论文 Figure 1）。*

图后可见 3 条关键形状变化。左侧词元记忆把每个位置的最终隐状态投影到 1,024 宽，选项查询由文本均值 \(c_{io}\)、输出嵌入均值 \(\ell_{io}\) 与指令均值 \(q_{i}\) 相加形成，经两层到记忆的交叉注意力得到路由后选项 \(u_{io}\)。每题域结合投影后 \(q_{i}\)、选项加权汇总、尾词元 \(g\) 与类型嵌入，经四层解码器在请求内各域间自注意力联合决策，最后对数几率经每题独立归一化输出概率，最高者为答案，最高值即置信。

#### 冻结骨干与低秩适配

骨干采用 Qwen 视觉语言模型，视觉塔把图像切为 16 像素补丁，每 2 × 2 组补丁特征合并为一个图像词元，再与文本词元拼接。语言模型以三层门控增量网络线性注意力加一层门控注意力的单元重复堆叠，MANTA-27B 为 64 层 5,120 宽、视觉 27 块 1,152 宽，MANTA-4B 为 32 层 2,560 宽、视觉 24 块 1,024 宽。骨干权重冻结，仅在每层注意力与前馈投影及合并器上训练秩 128、系数 128 的低秩适配器，发布时已合并回骨干。

可训练量因此很小，MANTA-27B 为 1.06B，MANTA-4B 为 0.41B，半精度权重文件分别为 55.0 GB 与 10.6 GB，单卡显存约需 60 GB 与约 16 GB，中位延迟分别为 148 ms 与 68 ms。冻结意味着医学知识主要由决策头与适配器承载，骨干只提供通用视觉与语言表示，这也是两阶段训练先热头再联合微调的原因。

#### 分值直觉与单次前向

每选项对数几率由词汇先验与门控联合分相加，词汇先验比较选项输出嵌入均值与指令加尾词元的余弦，联合分比较题向量 \(f_{i}\) 与路由后选项 \(u_{io}\) 的余弦再加多层感知机对拼接特征的修正，门控经 S 形函数控制联合分权重。当门控接近零时模型退化为词汇匹配，门打开后才注入图像与跨问题上下文证据，极端遮挡或域外输入下门控与余弦都会压低最高概率，从而自然降低置信。

推理时无文本生成，概率直接驱动下游动作，例如 \(P \ge 0.5\) 时替换自由文本诊断，\(P < 0.7\) 时回退到智能体合议，\(P \ge 0.8\) 时接受阶段输出并跳过评审调用。这种阈值比较符保留对象与相等时动作，是 MANTA 把校准概率变为节省的核心，延迟与成本细节在训练与评测节量化。

### 442 个来源如何均衡为 8,505,758 个请求并转为三类问题

#### 分层均衡与病例去重

训练请求共 8,505,758 个，来自 442 个公开来源，每个请求对应一个病例，可能是单图、体数据切片或单帧视频，也可能是文本。分组上医学图像占 48.0%，医学文本占 20.3%，通用文本占 21.1%，通用图像占 10.5%。为避免大来源淹没小来源，采取任务族、模态、来源、任务与类别层级等份额抽样，分支不足时余额转给同级其他分支。每类至多 64 例来自同一患者或同一体数据，医学队列共 6,720,590 例与 15,154,094 个问题，训练部分来自 326 个数据集，平均每请求 820 个提示词元，中位为 510 个。

#### 规则转换器与语言模型转换器

规则转换器直接写结构化标签，覆盖 12,600,000 个医学问题。多分类标签提供候选菜单，超过 24 类时随机取 24 个含正确类，错误选项排除正确类的同义、上位与下位词，保证唯一正确。有无与真假标签写成判断题，框与掩膜列出全实例时再问每类是否存在。有序分级与计数映射为等级，计数分箱为 0、1、2、3 - 4、5 - 9、10 - 19、20 - 49 与 50 或以上。区域以 0 - 1000 坐标写入指令，图像上不叠加绘制。采集题另问模态、部位、平面、窗宽与序列等受控词表，难度远低于任务题。

语言模型转换器处理图注与自由文本，覆盖 2,600,000 个医学问题，由 Qwen3.8-27B、Gemma 4 31B 或 Claude Haiku 4.5 仅读文本出题，再由另一模型独立答题，两者一致才保留，并丢弃多图拼接、模糊表述与不可见发现。在 1,000 例含人工标签的 ROCOv2 与 MultiCaRe 上，保留问题与人工标签一致率为 82%，宽窄义也算正确时为 92%。每例问题合并为至多 64 题的请求，编号为中性任务名，不含数据集名。

下图左侧堆叠条与右侧对数轴条形共同说明规模不均衡与均衡策略的效果，是理解后续域内强、域外弱的前提。图中右侧为 33 种模态中最大的 22 种，横轴为对数刻度，文本与显微镜条最长，频谱类音频条最短但仍被保留，左侧百分比与右侧病例数需对照阅读。

![原论文 Figure 2：Training data. Left: the training requests by group.](/audio-research-portal/images/papers/2612.23439/figure-2-d6099f2d77c3e01d.png)

*论文图 2：训练请求分组占比与医学病例模态分布，右侧横轴为对数刻度（原论文 Figure 2）。*

图后可读出三个要点。左侧 8,505,758 个请求中医学图像 4,086,852 个占 48.0%，医学文本 1,730,917 个占 20.3%，通用文本 1,795,570 个占 21.1%，通用图像 892,419 个占 10.5%。右侧医学训练病例中文本 1,730,917 例居首，光学显微镜 1,231,140 例次之，计算机断层 440,475 例、磁共振 242,565 例、X 线 177,636 例依次递减，咳嗽音频谱图 23,472 例、肺部听诊谱图 12,790 例、心音谱图 6,358 例位于尾部，证实生理信号以图像形式输入。

划分按组进行，患者、体数据、切片或论文组不跨划分，并用感知哈希加像素相关不低于 0.95 搜全库近拷贝，22,199 个训练请求因近拷贝被移出训练。开发集为 43,895 个请求与 91,799 个问题，域内测试为 1,019,831 个请求与 2,650,862 个问题，域外测试为 185,388 个请求与 639,286 个问题，含 18 个医学图像集与 CIFAR-10、DynaSent。若一题泄露另一题答案，例如 CT 图像题旁出现模态题，该题在训练时移除。

### 交叉熵加 Brier 与有序评分如何分两阶段训练并做增强

#### 损失构成与问题等权

对含 \(K\) 个选项的问题，设 \(p\) 为对数几率的归一化概率，\(t\) 为目标分布，多数为独热，少数为投票分布。损失为交叉熵加 Brier 分再加有序题的排序概率分，有序题对累积分布 \(P_{k}\) 与 \(T_{k}\) 求平方差并除以 \(K-1\)。训练不用标签平滑，每问题等权，一批的损失为问题均值。该设计同时奖励命中正确选项与压低错误选项概率，有序题还奖励等级距离相近，梯度经决策头与适配器回传，冻结骨干不更新。

#### 两阶段推进与计算规模

A 阶段只训练随机初始化的决策头，用交叉熵，1,900 步。B 阶段加入两塔低秩适配器，与决策头联合训练全损失，9,200 步走完训练集一遍，发布为 B 阶段最后一个检查点。头学习率为 1 × 10-4，适配器为 7.5 × 10-5，200 步热身后余弦衰减，每阶段用新优化器。优化器为 AdamW，矩阵权重衰减 0.01，梯度裁剪范数为 1.0。每步批量为 1,048,576 个提示词元，约 920 个请求，按长度打包。权重与激活为 BF16，启用梯度检查点，8 卡节点内用分片数据并行，节点间每副本平均梯度。MANTA-27B 用 8 节点共 64 张 H100，约 1,800 GPU 小时，MANTA-4B 用 4 节点共 32 张 H100，约 600 GPU 小时。训练方向为 A 至 B 单向前进，非反向采样或扩散式去噪，开发集 91,799 题与域外 639,286 题每 1,000 步评估一次。

#### 增强与阈值部署

每批训练时按概率施加增强，问题顺序恒随机，选项顺序恒随机，选项编号以 0.5 概率换为 2 - 4 位随机字母码。正确项移除并以无此选项为正确答案的概率为 0.05，否则以 0.15 概率加入无此选项为错误项，以 0.15 概率加入无关选项，以 0.10 概率对不少于 4 选项的问题随机删去部分错误选项。这些操作迫使模型读选项文本而非记位置，并学会在无正确菜单时把概率给无此选项，支撑后文 \(P\) 阈值分流。

推理部署为单次前向，无生成词元。延迟样本中位为 598 个提示词元，70% 含图像。单张 H100 上 MANTA-27B 批量可达每秒 6 - 11 个请求，单决策墙钟为 27B 的 0.1 - 0.25 s 与 4B 的约 0.05 s。阈值在训练集条目上预先固定，有无判断用 \(P \ge 0.5\)，需不经语言模型直接作答用 0.7 - 0.9，TxAgent 完成用 \(P \ge 0.6\)，工具指定用 \(P \ge 0.5\)，候选保留用 \(P \ge 0.05\)，评审接受用 \(P \ge 0.8\)，低于阈值则回退原流程，相等时按大于等于分支执行。

### 域内大幅领先而考试题落后：准确率校准与延迟放在同一标尺看

#### 评测协议与公平性

MANTA-Bench 分域内与域外两部分，域内为训练来源的留出组与官方测试划分，其他模型零样本作答，域外为训练未用的整库数据集。开放权重跑全量，接口比较用每来源至多 200 个请求的子集，对话模型每来源至多 20 个医学或 50 个通用请求，比较子集含 9 个域外医学集。每表只纳入该表所有模型都作答的问题，区间为请求级自助法 95% 区间。校准用最高概率 15 等宽分箱的期望校准误差，似然用目标负对数似然，跨基准均值对每基准等权，不同于按题目合并，阅读时不可混用。

下表为对话比较子集上的汇总，行按医学与通用划分，列保留名义模型与样本量，是判断领先是否全面还是分场景的前提。原文完整 Table 5 还含域外子行与知识推理行，本精简表未列出。

| Benchmark | 𝑛 | MANTA -27B | MANTA -4B | Gemini 3.8 Flash |
| --- | --- | --- | --- | --- |
| MANTA-Bench medical | 6,700 | 86.1 | 86.1 | 76.0 |
| Medical QA (4 benchmarks) | 1,978 | 82.7 | 75.0 | 90.0 |
| Medical exam sets with images | 1,005 | 63.1 | 54.2 | 87.1 |
| MANTA-Bench general | 5,792 | 90.7 | 90.1 | 88.5 |

表中 MANTA-Bench 医学行样本量为 6,700，MANTA-27B 与 MANTA-4B 均为 86.1%，最佳其他决策模型 liquid-d1-ultra 为 71.2%，Gemini 3.8 Flash 为 76.0%，Claude Sonnet 5.5 为 74.6%，对话版 GPT-6 Luna 为 62.4%。同一行内分母相同，可直接比大小，MANTA 在该行领先约 10 个百分点以上。

医学问答 4 基准均值行样本量为 1,978，MANTA-27B 为 82.7%，mammoth-1 为 85.9%，Gemini 3.8 Flash 为 90.0%。含图考试行样本量为 1,005，MANTA-27B 为 63.1%，MANTA-4B 为 54.2%，最佳其他决策模型为 70.2%，Gemini 3.8 Flash 高达 87.1%。通用行样本量为 5,792，MANTA-27B 为 90.7%，MANTA-4B 为 90.1%，pplx-decider-v1.2 为 86.8%。该均值对每基准等权，不同于按题目合并的混合准确率。

下表按任务题与采集题拆分医学图像问题，括号内为校准误差，随机猜测列给出选项数倒数的均值，是区分真医学判断与易采集题的关键。

| Questions | 𝑛 | Chance | MANTA-27B | MANTA-4B | Clef (open weights) |
| --- | --- | --- | --- | --- | --- |
| In-domain test, task questions | 1,529,783 | 27.0 | 87.9 (0.031) | 87.6 (0.035) | 61.9 (0.052) |
| In-domain test, acquisition questions | 367,580 | 9.9 | 98.0 (0.014) | 97.8 (0.017) | 82.9 (0.036) |
| Out-of-domain, task questions | 471,771 | 34.3 | 62.2 (0.118) | 59.5 (0.141) | 59.4 (0.054) |
| Out-of-domain, acquisition questions | 144,996 | 9.4 | 86.7 (0.090) | 87.4 (0.096) | 87.2 (0.072) |

域内任务题 1,529,783 题，随机猜测为 27.0%，MANTA-27B 为 87.9%（0.031），MANTA-4B 为 87.6%（0.035），开放权重 Clef 为 61.9%（0.052），医学训练带来约 26 个百分点增益。域内采集题 367,580 题，随机猜测仅 9.9%，三者分别达 98.0%、97.8% 与 82.9%，证实采集题远易于任务题，混合报告会虚高。域外任务题 471,771 题，MANTA-27B 为 62.2%（0.118），仅领先 Clef 的 59.4%（0.054）约 2.8 个百分点，域外采集题三者均约 87%，说明未见标签与新采集条件下增益几乎消失，且域外校准明显变差。

#### 延迟与校准代价

把准确率对中位延迟画在对数横轴上，才能同时看到领先幅度与时间代价。下图分四子图对应汇总四行，横轴为每请求中位延迟对数刻度，纵轴为准确率，红实心为 MANTA-27B，红空心为 MANTA-4B，方块为对话模型，三角为 MedGemma 27B，灰点为其他决策模型。

![原论文 Figure 4：Accuracy against median latency per request.](/audio-research-portal/images/papers/2612.23439/figure-4-74ea8b3a8e9c4f02.png)

*论文图 4：四组基准上准确率对中位延迟，横轴为对数延迟，红点为两个 MANTA 版本（原论文 Figure 4）。*

左上医学子图中两红点位于左上最优象限，准确率约 86%，延迟分别约 68 ms 与 148 ms，而 Gemini 3.8 Flash 约 76.0% 却需约 3,080 ms，Claude Sonnet 5.5 约 74.6% 需约 1,011 ms。右上通用子图中红点约 90% 以上仍在 200 ms 内，对话模型需秒级。左下医学问答子图中 Gemini 3.8 Flash 升至约 90.0%，MANTA-27B 约 82.7%，MANTA-4B 约 75.0%。右下含图考试子图中 Gemini 达约 87.1%，MANTA-27B 仅约 63.1%，证实考试题上延迟优势换不来准确率优势，不存在全面高于。选择性预测上域内 70 - 90% 问题可在 95% 准确率下自动作答，域外该覆盖降至 31%。

### 十个临床智能体中路由核验与终答选择带来何种增益与节省

#### 5 类决策与计量口径

跨 10 个框架的语言模型调用可归为 5 类，分别是路由下步工具或停止、排序候选、判读图像或工具输出、核验草稿与选择终答。MANTA 可接管其中任意组合，工具执行与文本生成仍留给原框架。计量上所有调用经统一代理记录次数、词元、延迟与费用，本地模型另计含 MANTA 在内的浮点运算。骨干沿用原文，阈值预先固定或仅在训练划分上调优，训练见过的 58 个 PubMedQA 条目、94 个 OSCE 场景与 MedQA 衍生场景在评测前移除，每框架评估 100 - 400 条。

9 个系统的最佳配置增益与节省分布在同一张双面板图中，左为相对未改框架的指标增益，右为每条目语言模型工作量相对值，实心为 MANTA-27B，空心为 MANTA-4B，灰带为噪声正负 4 点。右缘标注每行计费单位，成本、调用数、词元与浮点运算不可跨行直接比较。SPARK 以决策重放形式评估，未进入此图，其结果在表 12 报告。

![原论文 Figure 7：Best MANTA configuration per framework.](/audio-research-portal/images/papers/2612.23439/figure-6-237d1f6144a6acc5.png)

*论文图 6：九个框架最佳配置的指标增益与每条目语言模型工作量相对值（原论文 Figure 7）。*

左面板中 MedRAX 实心点约 +31 点，Meissa 面板 MedQA 约 +29 点，MedAgent-Pro 约 +16 点，TxAgent 接近零线，ClinSeekAgent 约 +3 点落入噪声带。右面板浅绿区表示少于未改框架，MedRAX 降至 0.57 与 0.22，MedChain 降至 0.25，Meissa 合议降至 0.27 与 0.13，而 TxAgent 的 MANTA-27B 点升至约 1.76，说明大模型自身成本抵消节省，只有 MANTA-4B 的 0.86 落回绿区。

#### 三个案例与检索融合之分

MedRAX 用 GPT-4o 循环调用 6 个胸片工具并归纳为六选一，在 200 个 ChestAgentBench 问题上基线为 0.435。MANTA 选答案即达 0.730，工具路由加停止达 0.750 且成本降至 0.57，三者全加为 0.715 且成本 0.36。仅用 MANTA 读图更高达 0.805，说明该基准上智能体增加成本而非准确率。MedChain 五阶段每阶段三专家加管理者加评审，在 200 例上基线为 0.535，全插件达 0.590 且调用降至 0.25，评审门单独去 39% 调用并提分。Meissa 面板 MedQA 基线为 0.585，先答加不确定回退达 0.870 且计算降至 0.27，问诊停止加测试菜单把 0.217 提至 0.321。

检索与融合在此分开。TxAgent 的排序是检索后过滤，检索器返回 10 个工具，MANTA 以 \(P \ge 0.05\) 保留约 2.7 个，每工具每轮约 120 词元，词元降 25%。MedAgent-Pro 的融合是证据综合，MANTA 先读图与掩膜给出三指标异常概率，再在指标表加图像上回答是否青光眼，平衡准确率从 0.581 提至 0.744，调用降至 0。MARC 级联在 \(P \ge 0.7\) 时直接定 verdict 并跳过后两智能体，调用降至 0.38 - 0.46，费用约减半。SPARK 重放中重复评分与评审者相关 0.89 与 0.95，阈值须在 MANTA 自身尺度重设。

ClinSeekAgent 为负结果，在 150 个重症记录问题上 F1 从 0.319 变为 0.348 与 0.341，调用与词元几乎不变，150 题无法区分配置。止门因 \(P \ge 0.9\) 连续 2 次才触发而很少开火，开放词表列表使重排无处着力。TxAgent 2 次基线运行相差 17 题，4 点内差异视为噪声。MANTA-4B 保留全部节省与 50 - 100% 增益，门控与图像题与 27B 相当，知识密集文本题明显落后，选型时大模型做答题、小模型做控制器。

### 校准何时变差与复现需要哪些前提

域外是首要边界。域外任务题上 MANTA-27B 校准误差为 0.109，MANTA-4B 为 0.139，而 liquid-d1-ultra 为 0.035，域内 0.021 的良好校准不再成立。未见标签上准确率从已知标签的 64% 跌至 30%，FPUS23 上从 81% 跌至 38%，GastroVision 上从 72% 跌至 39%。模态层面荧光显微镜 62.7% 且负对数似然达 3.332，校准误差 0.315，肺音谱图平衡准确率仅 55.1%，说明平均数掩盖了长尾失效。

工程细节决定节省能否兑现。AgentClinic 长对话加图像在 4,096 词元截断，约 1,800 请求中 196 个被截。评审用 gpt-4o-mini 在各配置间相同，比较的是相对值而非绝对临床正确。样本量上 TxAgent 基线抖动 17 题，ClinSeekAgent 150 题无法区分 1 - 3 点变化。安全门有两条经验，决策须经框架自身指令路径下发，被阻断动作不可转为停止，否则节省变为错误提前结束。

复现分三件事说明。权重方面原文称以 Apache 2.0 许可发布，MANTA-27B 的作者资源当前可用，MANTA-4B 在本次材料中标为第三方来源可用，适配器已合并回骨干。数据方面 8,505,758 请求与 442 来源、近拷贝阈值 0.95、每类每患者至多 64 例均已披露，可按层级抽样复现分布。系统方面单次前向、无生成词元、阈值比较符与相等时动作均已固定，但对话 backbone 版本、费用单价与 37% 前缀缓存命中率随时间变化，复现时须记录代理计数。模型为研究模型，非医疗器械， confident 答案自动通过、其余送人工或大模型的级联才是原文推荐用法。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：生理信号渲染为图像输入：12 导联心电图为波形图，脑电图为描记，心音肺音与咳嗽为对数梅尔谱图，原文未披露采样率与帧移
- **训练与评测数据**：8,505,758 个请求来自 442 个公开来源，医学图像 48.0 %，医学文本 20.3 %，另含通用文本与图像，训练部分来自 326 个数据集，划分按病例分组并去除近拷贝
- **算力与训练耗时**：MANTA-27B 用 8 节点共 64 张 H100 约 1,800 GPU 小时，MANTA-4B 用 4 节点共 32 张 H100 约 600 GPU 小时，推理在单张 H100 上批量运行时每秒 6 - 11 个请求
- **核心超参数与配置**：A 阶段仅训练决策头 1,900 步交叉熵，B 阶段联合训练低秩适配器与决策头 9,200 步全损失，头学习率 1 × 10-4，适配器 7.5 × 10-5，200 步热身后余弦衰减，批为 1,048,576 词元
- **推理速度与部署开销**：本地中位每请求 MANTA-4B 为 68 ms，MANTA-27B 为 148 ms，医学问题集上分别为 46 ms 与 89 ms，对话模型需 776 ms 至 3,080 ms，智能体中成本至多降低 82 %
- **开源产物与协议状态**：原文称两个权重以 Apache 2.0 许可发布，MANTA-27B 的作者资源当前可用，MANTA-4B 在本次材料中标为第三方来源可用，训练与评测代码覆盖情况原文未披露
- **附录与补充材料要点**：所见附录覆盖提示示例、18 个域外数据集明细、全量测试拆分、对比模型版本、智能体运行配置与七个框架逐配置结果，未见超参数搜索细节

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.23439v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：同题对照下 51334 问域内 87.8% 超 Clef 开放权重 68.8% 约 19.0 点，6700 问医学行 86.1% 超 liquid-d1-ultra 的 71.2%。

- 核心优势：单次前向无文本生成，单 H100 批量 1 时中位时延 148 ms 与 68 ms，对应约 60 GB 与约 16 GB 显存可核对。

- 核心优势：十个智能体中九个免微调提升，语言模型用量最高降 82% 且终答精度提升 4 至 37 个百分点。

- 主要短板：带图考试 1005 问 63.1% 低于 Gemini 3.8 Flash 的 87.1%，医学问答与知识推理亦落后，域外等权平均 53.5% 对 53.6% 持平，严禁称全面领先。

- 主要短板：同域外集域外 ECE-15 为 0.109 差于 liquid-d1-ultra 的 0.035 与 Clef 的 0.030，域外 95% 准确率覆盖降至 31.0%。

- 主要短板：训练行 8505758 请求对应 8483559 问题少于每请求至少一题下限，原文未解释属表文算术矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
