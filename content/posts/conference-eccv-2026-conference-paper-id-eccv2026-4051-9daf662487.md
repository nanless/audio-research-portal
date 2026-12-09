---
title: "Audio-Visual Continual Test-Time Adaptation without Forgetting"
date: 2026-11-29
draft: false
description: "本文针对无源数据的声画连续测试时适应问题，利用融合层参数的跨任务可迁移性提出带共享缓冲的选择性检索方法，在单模态与双模态破坏下提升准确率并把源域遗忘控制在 2.9% 以内，代价是需要维护统计量与缓冲合并开销。"
tags: ["注意力机制", "测试时自适应", "音视频", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "连续变化的声画环境中如何适应而不遗忘源知识"
paper_digest_original_title: "Audio-Visual Continual Test-Time Adaptation without Forgetting"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4051"
paper_digest_workbench_source_sha256: "5e28ef0c0780e60be6e0863f1735609e42aabcd5412bade4b2864bb6625df32f"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4051"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4294.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对无源数据的声画连续测试时适应问题，利用融合层参数的跨任务可迁移性提出带共享缓冲的选择性检索方法，在单模态与双模态破坏下提升准确率并把源域遗忘控制在 2.9% 以内，代价是需要维护统计量与缓冲合并开销。"
paper_digest_reader_sections: [{"heading":"声画连续适应为何在双模态偏移下容易遗忘","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"融合层可迁移性发现与总体解决思路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"基于输入统计的选择性检索与受限扩张机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"单模态与双模态破坏下的准确率对比与公平性核查","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"阈值与容量取舍及遗忘与批大小的稳定性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与可复现核查及部署选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Dallas, Richardson, TX 75080, USA"],"name":"Sarthak Kumar Maharana"},{"affiliations":["Dolby Laboratories, Inc., San Francisco, CA 94103, USA"],"name":"Akshay Mehra"},{"affiliations":["Dolby Laboratories, Inc., San Francisco, CA 94103, USA"],"name":"Bhavya Ramakrishna"},{"affiliations":["The University of Texas at Dallas, Richardson, TX 75080, USA"],"name":"Yunhui Guo"},{"affiliations":["Dolby Laboratories, Inc., San Francisco, CA 94103, USA"],"name":"Guan-Ming Su"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"cc7c6a3369d6b6058dc44eb14531046e64d1582aa32af670df2011dbdafc32a5","url":"/audio-research-portal/client/papers/2026-11-29/conference-9daf66248716de0c8afd4f15/citation.bib"},"citation.json":{"sha256":"a5c281eadf631f849e5f214de6d534b954bc6ac53716e2dd111abfc6e7a83704","url":"/audio-research-portal/client/papers/2026-11-29/conference-9daf66248716de0c8afd4f15/citation.json"},"citation.ris":{"sha256":"97cd84c9da6dc4ae26bd7bdfe5777c773cabe3c99d94e5ee1a99e250b8948978","url":"/audio-research-portal/client/papers/2026-11-29/conference-9daf66248716de0c8afd4f15/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0ceeec6a2a28696ae1fb9a82b1e704f6b6d1ab15b0a177b848b4555eafe878a2","url":"/audio-research-portal/client/papers/2026-11-29/conference-9daf66248716de0c8afd4f15/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4051"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4051"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4294.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "adcc1e2b80262245faf1dc80a4f329e9804a49602db89ecd568a4eef90855479"
paper_digest_api_reader_plan_sha256: "403dc999fe25d38ce7c2ec794605e888404fd43be0667e912633eed6c32c9063"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c6d18821c7f464148e1d0db2e385dfc8754b8a9400607777c2e82b185ab290a3"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c05f61fee7bcaf0c7e2d33fb81ccd295d5b77cd9a857f71cb871b2bcab6c01e7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "79c8e4a4e570938d747cf54f81ce362a14cb97ed83492f8905c8199bdeab997e"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "879f52d881de891085faa512dda8d329e29c75dd020df06ee717893a5af5b0ef"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "测试时自适应"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 连续变化的声画环境中如何适应而不遗忘源知识

> 英文题目：*Audio-Visual Continual Test-Time Adaptation without Forgetting*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4051`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4051) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4294.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Sarthak Kumar Maharana：The University of Texas at Dallas, Richardson, TX 75080, USA
- Akshay Mehra：Dolby Laboratories, Inc., San Francisco, CA 94103, USA
- Bhavya Ramakrishna：Dolby Laboratories, Inc., San Francisco, CA 94103, USA
- Yunhui Guo：The University of Texas at Dallas, Richardson, TX 75080, USA
- Guan-Ming Su：Dolby Laboratories, Inc., San Francisco, CA 94103, USA

## 📌 核心摘要

**问题与瓶颈：** 论文研究无源音频视觉持续测试时自适应，输入为未标注音频谱图与视频帧组成的批量，输出为场景或动作类别，部署中按顺序遭遇单模态或双模态分布偏移且无任务边界与源数据。源模型以 CAV-MAE 为代表，先经音频编码器与视觉编码器得到词元，再拼接送入联合编码器融合后分类，跨模态关联在训练域成立。现有单域方法与视觉持续自适应思路在双模态强腐蚀下出现注意力在模态词元间失衡，伪标签误差随持续更新累积。持续覆写共享融合参数使模型逐渐过拟合，在 VGGSound-2C 这类长序列上性能甚至跌破源模型，形成灾难性遗忘。

**核心思路与方法架构：** 与持续微调并覆写同一套融合权重的做法不同，AVReCAP 保留 READ 的损失与仅更新融合层策略，新增基于输入统计的共享缓冲检索与合并，用历史快照的可迁移性替代漂移状态的继续更新。沿单批样本看，批量谱图与视频帧分别经冻结的音频编码器与视觉编码器得到音频词元与视觉词元，维度为 \(T_a \times D\) 与 \(T_v \times D\)，论文中 \(D\) 为 768，拼接为 \((T_a+T_v) \times D\) 后送入仅含 1 个注意力块的联合编码器。联合编码器中仅查询、键、值投影矩阵 \(W_Q\)、\(W_K\)、\(W_V\) 可更新，其余编码器与分类头冻结，当前批量先计算模态通道或频率维均值与对角协方差并建模为高斯分布。方法以双模态 KL 散度之和衡量当前统计与缓冲各元素距离，小于阈值 \(\tau\) 时检索最近元素并装入融合层再做一步梯度更新，同时以系数 \(\beta\) 为 0.99 的指数滑动平均回写统计与参数，否则直接更新当前参数并新增缓冲元素，满预算 \(\eta\) 时合并最相似对以控制内存。该设计直击根因，相似偏移复用已验证融合状态而非从漂移点继续漂移，冻结编码器保留表征，合并约束缓冲增长，严格在线单遍、无源数据、无任务边界。

**关键实验与核心代价：** 在 VGGSound-2C 的 15 个双模态腐蚀持续设置下，平均准确率越高越好，AVReCAP 为 43.51 %，SOURCE 为 37.23 %，原文报告前者高于后者 6.28 %。回测源测试集的遗忘评估中，VGGSound-2C 持续适应后准确率下降越小越好，AVReCAP 下降 2.9 %，READ 下降 27.9 %，前者明显低于后者。在 Kinetics50-C 音频腐蚀持续设置下，平均准确率越高越好，AVReCAP 在 \(\eta\) 为 50 时为 70.87 %，READ 为 71.01 %，两者相当且均高于源模型的 69.04 %，说明任务主导模态干净时收益有限。在 Kinetics50-2C 上 AVReCAP 比次优 READ 高 1.25 %。消融显示阈值 \(\tau\) 增大导致性能下降，双模态更敏感，距离需同时包含音频与视觉 KL 项，批量从 32 降至 8 时性能仍稳定，缓冲在 VGGSound-2C 上 \(\eta\) 为 200 时为 43.90 %，与无界 43.51 % 相当。代价方面，论文仅给出批量鲁棒性与缓冲规模分析，给出 NVIDIA RTX A5000 GPU 与批量 32 条件，未提供延迟、吞吐或显存实测，任务为分类准确率故无语音质量主观评测。

**适用边界与深读导览：** 结论成立依赖标签空间不变、各任务域互不相交、输入统计可用对角高斯近似及阈值与预算事先设定，未覆盖开放标签、强时序相关流或端侧实时部署验证。论文提供项目页地址但为占位符且正文未给出代码与权重链接，表 1 全部 AVReCAP 行与表 2 部分 AVReCAP 行均值列顺序与基线行不一致且存在字面算术出入，原文如此报告，存在字面算术出入，原文未解释，深读可查下方方法与实验章节对检索、合并与遗忘评估的展开。

## 🔗 开源与复现资源

- 演示资源：<https://sarthaxxxxx.github.io/AVReCAP/index.html> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 声画连续适应为何在双模态偏移下容易遗忘

在配有声音与图像传感器的机器人或车辆中，模型会在音乐会、降雨、人群、浓雾等不断变化的环境里工作。当视觉出现高斯噪声、脉冲噪声、雪或霜冻，或音频出现交通、风、雷声等干扰时，训练阶段学到的跨模态关联可能失效。若两种模态同时被破坏，融合判断会更加困难，而标签空间本身保持不变。

连续测试时适应的设定是严格在线的。源模型先在干净的 Kinetics50 或 VGGSound 上训练，随后遇到由 \(U\) 个目标任务组成的序列，每个任务对应一种破坏并覆盖整个测试集。每个包含 32 个样本的批只出现一次且只做一次前向更新，全程不重置参数，也不提供任务边界与源数据。源与目标的输入分布不同但标签分布一致，各任务之间互不相交且概念空间相同，任务边界未知。

已有路线的物理与统计瓶颈十分具体。熵最小化类方法直接更新全部归一化层的仿射参数，与模态交互无关，在强破坏下容易过拟合。单域声画方法中，READ 只调融合注意力，SuMi 强调模态间互信息，PTA 按预测偏置分组再加权，去掉源数据后的 BriMPR* 则因随机初始化的提示难以保持语义对齐。原文指出 BriMPR 原本依赖少量源样本，在严格无源条件下性能明显下滑，而 READ 在强双模态破坏下会出现注意力失衡。

把这些方法直接搬到连续序列时，共享参数被反复覆盖，错误伪标签不断累积，视觉与音频标记之间的注意力失衡会被放大。结果是后期任务准确率持续走低，甚至跌破不再适应的源模型。本文的核心矛盾正是在不触碰源数据的前提下，既要跟上不断变化的输入分布，又要保住已学到的源知识。

单域泛化的证据来自每类首个破坏上的独立适应。做法是在高斯噪声、离焦模糊、雪与对比度等每类首个破坏上只调 3 组投影矩阵，随后冻结并在同类其余破坏与跨类破坏上直接推断。与源模型相比，噪声类学到的参数在脉冲与散粒噪声上保持提升，模糊与数字类也呈现类内优于源模型、跨类接近或略优的趋势。双模态序列上同样成立，高斯噪声上学到的参数在整个数字类上持续优于源模型。这说明融合层捕捉了与域无关的关联，为连续阶段复用过去快照提供了依据。

#### 融合参数与输入统计的分工

为把适应范围收窄到可迁移的部分，原文把模型拆成音频编码器、视觉编码器、联合编码器与分类头 4 段。音频标记与视觉标记沿标记维拼接后送入联合编码器，嵌入维通常为 768 维，CAV-MAE 在两个单模态编码器中各有 11 个注意力块，在联合编码器中只有 1 个注意力块。需要调整的只是联合编码器中查询、键、值 3 组投影矩阵 \(W_Q, W_K, W_V\)，两个编码器全程冻结。Kinetics50 以视觉线索为主，VGGSound 以音频线索为主，单模态破坏含 15 种视觉破坏与 6 种音频破坏，双模态破坏采用 15 种同时作用于两个模态的破坏，破坏强度均为 5 级。

刻画当前批的依据不是伪标签，而是原始输入的通道均值与对角方差。视觉按高、宽与批求平均得到 \(\mu_v^t, \Sigma_v^t\)，音频按时间与批求平均得到 \(\mu_a^t, \Sigma_a^t\)，分别看成两个高斯分布。对角结构假设各维独立，形式紧凑且只反映底层分布，不参与语义判断。这种做法把语义判断与分布描述分开，前者负责分类，后者负责判断当前破坏与过去哪一次更接近，为跨任务复用提供可比的输入侧证据。单域预实验显示，在每类首个破坏上适应的融合参数冻结后在同类其余破坏上仍优于源模型，跨类也能保持相当水平，这为缓冲复用提供了直接动机。

#### 检索扩张与损失的衔接

缓冲区的读写围绕距离与预算展开。设缓冲为 \(K\)，其中每个元素保存一组输入统计与一组融合参数，当前批与每个元素的距离记为音频距离与视觉距离之和 \(g^*(t, n)\)，距离采用 KL 散度。单模态下未被破坏的一侧距离很小，检索主要由被破坏的一侧驱动，双模态下两侧共同起作用。在阈值 \(\tau\) 之内选最小者取出并装回联合编码器再做一次梯度更新，单模态取 0.005，双模态取 0.01。缓冲在起始时为空，第一个批按 READ 方式直接适应，此后才进入检索分支。

取出的元素还要经过平滑与增长控制。用平滑系数 \(\beta\) 对取出的统计与参数做滑动平均，常用取值为 0.99，使已存状态向当前分布小步靠近，保持任务内与跨任务的平稳过渡。若所有距离都不小于阈值，则按 READ 损失直接更新当前参数并把新统计与新参数作为新元素加入。当元素数达到上限 \(\eta\) 时，对所有元素两两比较并把距离最小的一对取平均合并，使总数回到预算之内。每步损失由置信损失与负熵损失相加得到，只更新 3 组投影矩阵。优化采用批量为 32 的 Adam 优化器，学习率为 \(1 \times 10^{-4}\)，每批只见一次，全程不重置。合并操作只针对统计最接近的一对，避免无约束增长，长期连续适应仍能维持在预算之内。

连续复用的关键在于不再沿用漂移后的共享状态。当输入漂移被判定为与缓冲中某一元素接近时，取出其 3 组投影矩阵装回联合编码器再做一次梯度更新，并对存入的均值、方差与参数做滑动平均，使旧状态向当前小步靠近。若与所有元素都不接近，则保留当前参数直接更新并新增元素。原文把最终适应后的参数放回源测试集检验，经历双模态连续适应后仍只出现小幅下降，显著小于直接连续覆盖的做法，这把检索与抗遗忘直接联系起来。

### 融合层可迁移性发现与总体解决思路

作者先做了一个单域泛化实验来寻找突破口。以预训练的 CAV-MAE 为起点，只适应联合编码器中融合层的 3 个投影矩阵 \(W_Q\)、\(W_K\)、\(W_V\)，其余编码器保持冻结。做法是在每个破坏类别的第一个域上按 READ 的损失做单域适应，然后冻结该状态并在其余未见域上直接推理，观察相对源模型的准确率变化。

下图左为带有纯视觉破坏的 Kinetics50-C，右为带有双模态破坏的 Kinetics50-2C。横轴为按噪声、模糊、天气、数字等类别排列的破坏名称，纵轴为相对源模型的准确率变化，颜色区分在高斯、散焦、雪、对比度或音乐会上学到的不同参数状态，竖线划分大类。

[![原论文 Figure 3：Attention fusion layer adapted on a single domain successfully transfers, achieving performance…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-2.png)

*论文图 2：单域学习的融合层参数向同类与跨类域迁移的准确率增量，左为纯视觉破坏右为双模态破坏（原论文 Figure 3）。*

从像素看，多数柱体位于零线上方，说明单域学到的融合参数确有迁移能力。在左图中，高斯学到的参数向散粒与脉冲噪声迁移增益明显，雾上增益超过 10 个百分点。在右图中，高斯学到的参数在数字类内多个域保持正增益，雪学到的参数向霜冻迁移也很强，但亮度、人群等个别柱出现负向例外，因此不能说所有情形全面高于源模型。

总体思路由此形成。不再让一套共享参数被每个新域直接覆盖，而是维护一个跨任务共享的缓冲区，保存历史上成功的融合参数快照与对应的输入层统计量。当新批到达时，先比较当前统计量与库内元素的距离，接近则取出最匹配的参数继续适应，远离则把当前状态作为新元素入库，并在超预算时合并最相似的两个元素。

### 基于输入统计的选择性检索与受限扩张机制

端到端的数据流是清晰的。设一批视频帧为 \(B \times H \times W \times C\)，一批频谱图为 \(B \times T \times F\)，批大小取 32。冻结的视觉与音频编码器分别输出 \(T_a \times D\) 与 \(T_v \times D\) 的标记，嵌入维度 \(D\) 取 768，拼接为 \((T_a+T_v) \times D\) 后送入只有一个注意力块的联合编码器，再经分类头得到对数几率。整个流程只更新联合编码器中的 3 个投影矩阵。

下图左侧展示该前向通路，右侧上方为检索分支，右侧下方为扩张分支，中央圆形为共享缓冲区。左侧绿色与灰色编码器标为冻结，联合编码器中 3 个矩阵标为可调，箭头从当前统计量指向库内匹配元素，再指回融合层，另一箭头从当前状态指向新增元素。

[![原论文 Figure 4：Illustration of AVReCAP.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-3.png)

*论文图 3：方法流程左侧为冻结编码器与可调融合层，右侧为基于统计距离的检索与扩张分支（原论文 Figure 4）。*

在每个时刻，先按通道计算视觉的均值与对角方差，按时间轴计算音频频谱的均值与方差，分别建模为两个对角高斯分布。定义视觉与音频各自的散度距离 \(g_v\) 与 \(g_a\)，相加得到完整的声画距离 \(g^*\)。若库内存在满足 \(g^* \lt  \tau\) 的元素，则取距离最小者，将其保存的参数装回模型并做一次梯度更新，同时对统计量与参数做平滑系数为 0.99 的指数移动平均。

若所有库内元素都满足 \(g^* \ge \tau\)，则直接在当前参数上更新，并把当前统计量与更新后参数作为新元素入库。当库规模达到上限 \(\eta\) 时，计算库内两两之间的统计距离，找出最相似的一对取平均合并，使规模回到 \(\eta-1\)。训练目标沿用置信度加权熵与批平均负熵之和，梯度只流向 3 个融合矩阵，严格不保存原始历史数据以满足隐私约束。

### 单模态与双模态破坏下的准确率对比与公平性核查

评测协议强调公平的连续设定。所有方法共享 CAV-MAE 源模型，破坏强度均为 5 级，任务按固定顺序依次到来且不重置，批大小统一为 32，优化器统一为 Adam 且学习率为 0.0001，单模态阈值取 0.005 而双模态取 0.01。数据集覆盖视觉主导的 Kinetics50 系列与音频主导的 VGGSound 系列，指标为任务平均分类准确率，单位为 %，未使用人工听测。

下表为音频破坏下的完整结果，上半为 Kinetics50-C，下半为 VGGSound-C，列为高斯、交通、人群、雨、雷、风等破坏及平均值。数值保留 2 位小数，最后一列每个格内同时包含风列与平均值，阅读时需拆开看。该表头在源文件中存在合并与空缺，本文如实保留原单元格写法。

| Method |  | Noise |  |  | Weather | Mean |
| --- | --- | --- | --- | --- | --- | --- |
|  | Gaussian Traffic Crowd Rain Thunder Wind |  |  |  |  |  |
| SOURCE | 73.48 | 65.30 | 67.59 | 70.11 | 67.67 | 70.11 69.04 |
| TENT | 73.84 | 68.55 | 70.51 | 69.59 | 73.12 | 70.15 70.96 |
| EATA | 73.56 | 65.30 | 67.71 | 70.11 | 68.07 | 70.15 69.15 |
| SAR | 73.36 | 65.95 | 68.11 | 69.71 | 69.15 | 69.71 69.33 |
| Kinetics50-C READ | 74.28 | 69.63 | 70.63 | 70.35 | 71.76 | 69.39 71.01 |
| SuMi | 73.76 | 68.19 | 70.59 | 69.27 | 73.24 | 69.43 70.75 |
| PTA | 72.68 | 69.03 | 69.79 | 68.83 | 71.79 | 69.75 70.31 |
| BriMPR* | 72.84 | 67.67 | 67.43 | 65.95 | 69.07 | 63.70 67.78 |
| AVReCAP (η = 50) | 73.72 | 68.35 | 70.27 | 70.11 | 72.88 | 69.91 70.87 |
| AVReCAP (η = 100) | 73.72 | 68.47 | 69.79 | 70.27 | 72.56 | 70.39 70.87 |
| AVReCAP (η = ∞) | 74.15 | 68.90 | 70.30 | 70.62 | 72.06 | 70.57 71.10 |
| SOURCE | 37.36 | 21.12 | 16.80 | 21.64 | 27.29 | 25.54 24.96 |
| TENT | 6.20 | 0.46 | 0.29 | 0.28 | 0.28 | 0.28 1.30 |
| EATA | 37.51 | 21.64 | 17.58 | 22.82 | 27.98 | 25.34 25.48 |
| SAR | 36.53 | 8.01 | 4.12 | 4.49 | 13.43 | 3.34 11.65 |
| VGGSound-C READ | 28.01 | 15.10 | 17.35 | 13.69 | 20.24 | 14.37 18.13 |
| SuMi | 37.66 | 19.28 | 14.79 | 20.73 | 28.82 | 28.05 24.89 |
| PTA | 36.30 | 28.79 | 28.42 | 25.35 | 30.60 | 26.09 29.26 |
| BriMPR* | 23.12 | 14.95 | 15.15 | 13.85 | 20.08 | 15.24 17.07 |
| AVReCAP (η = 300) | 39.52 | 28.43 | 24.36 | 29.81 | 33.58 | 20.85 29.42 |
| AVReCAP (η = 400) | 39.52 | 28.43 | 24.32 | 29.37 | 35.65 | 26.38 30.61 |
| AVReCAP (η = ∞) | 39.52 | 28.43 | 24.31 | 29.44 | 35.52 | 27.05 30.71 |

从该表看，趋势与代价都很清楚。在音频主导的 VGGSound-C 上，本方法平均值达 30.71%，高于 PTA 的 29.26%，而 TENT 跌至 1.30%，SAR 跌至 11.65%，说明连续归一化更新在该序列上崩溃。但在 Kinetics50-C 音频破坏上，本方法无上限时为 71.10%，略高于 READ 的 71.01%，受限容量时为 70.87%，反而略低于 READ，这是一个未胜出项，说明任务相关信息干净时优势会缩小。

下图为更具挑战的双模态平均结果。左图 Kinetics50-2C 有九根柱，右图 VGGSound-2C 同样九根，纵轴为平均准确率，横轴下方标注 15 个破坏的固定到来顺序。本方法在无上限缓冲下取得最优，需要结合纵轴数值逐柱核对，不宜跨表混用单模态数值。

[![原论文 Figure 5：AVReCAP achieves SOTA results on Kinetics50-2C (left) and VGGSound- 2C (right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-4.png)

*论文图 4：双模态连续适应下各方法的平均准确率，左为视觉主导集右为音频主导集（原论文 Figure 5）。*

像素显示左图中本方法为 50.29%，源模型为 48.20%，次优的 READ 为 48.81%，领先约 1.48 个百分点内。右图中本方法为 43.51%，源模型为 37.23%，领先约 6.28 个百分点，而 TENT 分别跌至 3.85% 与 0.54%。多数基线在双模态连续更新下低于不再适应的源模型，证实跨模态学习受阻。本文未报告方差区间与重复次数，因此最优判断仅在单次运行的平均值意义下成立。

### 阈值与容量取舍及遗忘与批大小的稳定性

阈值 \(\tau\) 控制检索与扩张的边界。原文在 0.001 至 2.0 范围内扫描，发现取值增大时性能逐渐下降，在双模态下下降更明显。较大的阈值会让轻微波动也被视为匹配或让过多元素入库，削弱跨域迁移能力。较小的 0.005 与 0.01 在两类破坏上取得平衡，但该结论依赖固定的批大小与源模型，未验证其他主干下的最优区间。

下图展示缓冲上限对规模增长的影响。左图为带有音频破坏的 VGGSound-C，右图为带有双模态破坏的 VGGSound-2C，横轴为按顺序到来的任务，纵轴为缓冲区规模，虚线为无上限曲线，实线为 100 至 400 的受限曲线，图例同时给出各自平均准确率。

[![原论文 Figure 8：Effect of buffer size η. Mean accuracy (%) on VGGSound-C (left) and VGGSound-2C (right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/dd7d9bdf5d3f/figure-6.png)

*论文图 6：不同容量上限下缓冲区规模随任务推进的阶梯增长与对应平均准确率（原论文 Figure 8）。*

像素显示无上限时规模随任务单调爬升，左图接近 1,000，右图超过 2,000。受限时曲线在触顶后保持水平，说明合并机制确实封顶了内存。在左图音频破坏上，容量 300 与 400 分别达 29.42% 与 30.61%，接近无上限的 30.71%。在右图双模态上，容量 200 反而达 43.90%，略高于无上限的 43.51%，说明合并平均有时能整合任务知识而非单纯损失精度。

遗忘与鲁棒性方面，把连续适应后的参数放回干净源测试集衡量，Kinetics50 上本方法仅下降 1.8%，VGGSound 上仅下降 2.9%，而 READ 分别下降 12.8% 与 27.9%，PTA 与 BriMPR* 也下降超过 13 个百分点。距离度量消融表明只用音频或只用视觉距离都会在对应破坏上退化，需同时捕捉双模态距离。批大小从 32 降至 8 时，本方法仍保持稳定，而 READ 与 PTA 在小批下明显下滑，但小批统计噪声与额外计算开销仍是实际部署必须承担的代价。

### 假设边界与可复现核查及部署选型建议

结论成立依赖若干明确前提。标签空间在源与目标之间保持一致，任务序列互不相交且破坏强度固定为 5 级，批大小固定为 32 且每批只见一次。若标签发生偏移、任务边界快速抖动或批大小过小导致均值方差估计不准，基于高斯假设的距离与合并平均可能失效。原文也未评测开放集与混合并发破坏。

可复现性方面，训练与评测数据划分、破坏构造与对照超参数均有交代，硬件明确为单个 NVIDIA RTX A5000 GPU。作者演示页当前可用，可对照现象与对照趋势查看示例，但代码与权重是否公开在正文未明确说明，附录亦未提供证明细节，复现时应以演示页实际资源与本文超参数为准。阈值单模态取 0.005、双模态取 0.01，平滑系数常用取值为 0.99，优化采用批量为 32 的 Adam 优化器，这些取值在正文均有明确记录。

数据集与对照的搭建方式决定了比较的公平性。Kinetics50-C 与 VGGSound-C 分别覆盖视觉与音频单模态破坏，Kinetics50-2C 与 VGGSound-2C 各含 15 种双模态破坏，破坏强度均为 5 级。源模型统一采用 CAV-MAE，对照方法包含熵最小化类与声画适应类，并统一延伸到连续设定且不重置参数。BriMPR 去掉源数据后记为 BriMPR*，以检验严格无源条件下的真实表现。每个任务覆盖整个测试集并按固定顺序到达，任务边界未知。Kinetics50 以视觉为主而 VGGSound 以音频为主，同一破坏对两套数据的影响并不对称。

工程选型上，若部署环境以单模态轻微漂移为主且内存紧张，可取较小的缓冲上限与较小的阈值，优先保证稳定。若面临 15 个双模态强破坏的长序列且对源知识保留要求高，应保留较大容量或暂不设上限，并监控缓冲区增长与每次的距离分布，避免阈值过大引入过多冗余元素。阈值扫描显示取值越大越容易把轻微波动也存入缓冲，反而削弱迁移，双模态下退化更为明显。

总体看，本文把可迁移的融合参数与轻量输入统计解耦，用检索代替覆盖，用合并代替无限增长，在两个基准上同时获得适应增益与遗忘抑制。后续工作可在更小的流式批、更强的实时约束与更完整的方差报告下进一步验证其稳定性。遗忘评估把连续适应后的最终参数放回源测试集，直接衡量源知识保留，这种做法比只看目标平均更能暴露长期覆盖的代价。

#### 双模态长序列的比较条件

双模态比较把难度推到最高。Kinetics50-2C 与 VGGSound-2C 各含 15 种双模态破坏，破坏强度均为 5 级，任务按高斯噪声、脉冲噪声、散粒噪声、散斑噪声、压缩、雪、霜冻、飞溅、风、雨、水下、音乐会、烟雾、人群、干扰的顺序连续到达，中途不重置参数。VGGSound-2C 每个任务含 14,046 个样本并覆盖 309 个类别，Kinetics50 在视觉占优而 VGGSound 在音频占优，因此同一方法在两套数据上的涨落并不对称。按原文统计，连续适应相当于在 Kinetics50-2C 上做 \(15 \times 2466\) 次更新，在 VGGSound-2C 上做 \(15 \times 14046\) 次更新。平均准确率在缓冲不设上限时统计，更能反映长期行为。

此时 AVReCAP 在 Kinetics50-2C 上比 READ 高 1.25%，在 VGGSound-2C 上比源模型高 6.28%，而多数对照方法反而低于源模型。回到源测试集衡量遗忘，本文方法只下降 2.9%，READ 则下降 27.9%，说明检索复用明显抑制了长期覆盖带来的源知识丢失。单域适应的融合参数在同类破坏内迁移最强，跨类也能保持不低于源模型的水平，这正是连续检索能够反复利用旧快照而不必从漂移状态继续优化的原因。双模态下两侧距离共同驱动检索，单侧失准时另一侧仍能提供约束。

#### 缓冲批量与阈值的权衡

单模态与容量实验进一步说明阈值与批量的含义。视觉破坏下 Kinetics50-C 任务信息受损最重，熵最小化更新全部归一化仿射参数容易过拟合，而本文在缓冲上限为 50 时平均比 SuMi 高 2.7%。音频破坏下 VGGSound-C 测试集更大，本文比 PTA 高 4.95%。每个任务约含 439 个批次，批量取自 8、16、32、64 四档时，本文在 8 的小批量下仍保持稳定，因为均值与方差沿批量轴估计，批量过小会引入噪声，而检索与滑动平均缓解了这种波动。对照方法在小批量下波动更大，本文的稳定性在双模态长序列中同样成立。

阈值在 0.001 至 2 之间扫描时，取值越大缓冲越大，轻微波动也会被加入并削弱跨域迁移，双模态下退化更明显，因此单模态取 0.005、双模态取 0.01 更为均衡。容量从 100、200、300、400 放宽至不设上限时，VGGSound-C 在 300 以上保持领先，VGGSound-2C 在 200 的紧预算下已能通过合并冗余元素保持稳定。距离度量需同时计入音频与视觉两侧，只用一侧会在另一侧被破坏时检索失准，这也解释了双侧求和的必要性。双侧 KL 在视觉单模态与双模态上分别达到 62.37% 与 50.29%，高于仅用单侧或范数距离的取值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧步长等信号规格，仅说明视频帧按通道统计、频谱图按时间轴统计，未给出千赫兹与毫秒数值。
- **训练与评测数据**：源模型在 Kinetics50 与 VGGSound 上预训练，评测用其测试集构造的破坏版本，含视觉破坏 15 种与音频破坏 6 种及双模态 15 种，破坏强度均为 5 级。
- **算力与训练耗时**：全部适应实验在单个 NVIDIA RTX A5000 GPU 上进行，批大小取 32，在线单次前向更新，无源数据参与。
- **核心超参数与配置**：优化器为 Adam，学习率为 0.0001，单模态阈值为 0.005，双模态阈值为 0.01，平滑系数取 0.99，缓冲上限按数据集取 50 至 400 或无上限。
- **推理速度与部署开销**：原文未披露延迟与吞吐等开销数值，仅说明每次只更新融合层三个投影矩阵并需计算输入均值方差与距离比较。
- **开源产物与协议状态**：作者演示页当前可用，代码与权重是否公开及许可条件在正文未明确说明，需以演示页实际资源为准。
- **附录与补充材料要点**：正文未设独立附录，补充的阈值与容量等消融均在实验节给出，未报告方差区间与人工听测规模。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4051`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4051) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4294.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VGGSound-2C平均准确率43.51%高于源模型37.23%，源集回测下降2.9%远低于READ的27.9%。

- 核心优势：双模态KL之和在视觉腐蚀62.37%与双模态50.29%均最优，缓冲200时43.90%与无界相当。

- 主要短板：表1全部AVReCAP行与表2部分行均值列顺序倒置且分项合计与均值存在字面算术出入原文未解释。

- 主要短板：仅NVIDIA RTX A5000与批量条件，未提供RTF延迟吞吐显存实测却涉及实时部署表述。

- 主要短板：正文未给代码与权重链接，项目页为占位符地址且无许可说明，仅演示页可访问。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
