---
title: "VioLM: A Neural Language Model for Violin Synthesis with Articulation"
date: 2026-12-14
draft: false
description: "小提琴多奏法缺少配对数据，VioLM 以 450 小时合成 Capriccio 中间训练加约 60 小时真实录音低秩微调实现显式奏法控制，微调模型听感落入良好档并降低约 41% 分布距离，但总体奏法增益未达显著且色度仍逊于弯音对照。"
tags: ["数据集", "LoRA", "迁移学习", "音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "带奏法标注的小提琴语言模型如何从合成数据走向真实录音"
paper_digest_original_title: "VioLM: A Neural Language Model for Violin Synthesis with Articulation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-230"
paper_digest_workbench_source_sha256: "0b91b9fecc0cbe47b89808b637632b865abbc6eda3115f23cea30ca41e904a7f"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_230.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1dP22GJ5NngQL-Et1cfm-Orn8VBW3A-A1&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "小提琴多奏法缺少配对数据，VioLM 以 450 小时合成 Capriccio 中间训练加约 60 小时真实录音低秩微调实现显式奏法控制，微调模型听感落入良好档并降低约 41% 分布距离，但总体奏法增益未达显著且色度仍逊于弯音对照。"
paper_digest_reader_sections: [{"heading":"运弓激发与数据稀缺为何卡住小提琴合成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双提示驱动的自回归与非自回归协同合成总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从通用乐谱到可演奏小提琴谱的标注与渲染","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合编解码与两阶段迁移的冻结与更新边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实录音微调为何带来最大可测增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"奏法条件与两阶段各自贡献了什么听感","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science, Peking University, Beijing, China"],"name":"Sunan Zou"},{"affiliations":["National Institute of Informatics, Tokyo, Japan"],"name":"Zhe Zhang"},{"affiliations":["National Institute of Informatics, Tokyo, Japan"],"name":"Yigitcan Özer"},{"affiliations":["School of Computer Science, Peking University, Beijing, China"],"name":"Guojie Luo"},{"affiliations":["National Institute of Informatics, Tokyo, Japan"],"name":"Junichi Yamagishi"}]
paper_digest_abstract_sha256: "c43b9fa79db86632a63a345aec655233b1bf9807f58319fddbcda29db78e6c00"
paper_digest_sidecars: {"citation.bib":{"sha256":"58ba1650cac1b2345b0d92bffa7364411d5bd139824756f42d0308750fdb2d41","url":"/audio-research-portal/client/papers/2026-12-14/conference-04c6f5fbc85d4ccad6caf5fa/citation.bib"},"citation.json":{"sha256":"82e42b0313d0b94e46c6b24b66b870cb83954e8ae76c17c9e86b753d3ad347f0","url":"/audio-research-portal/client/papers/2026-12-14/conference-04c6f5fbc85d4ccad6caf5fa/citation.json"},"citation.ris":{"sha256":"f52c8cfe0c1510c92a10f07ac0a8e491a48233746b84e6175aacf4afa8b1539f","url":"/audio-research-portal/client/papers/2026-12-14/conference-04c6f5fbc85d4ccad6caf5fa/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"38e2ac257ae850b1f71ea0a6cd5e365fb1a0417f6632f74a039ad0838abed10e","url":"/audio-research-portal/client/papers/2026-12-14/conference-04c6f5fbc85d4ccad6caf5fa/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-230"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_230.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1dP22GJ5NngQL-Et1cfm-Orn8VBW3A-A1&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e745159341cb84be3242744dfdc4b64d4c60d2197b6a99befc1bcec9559e7f19"
paper_digest_api_reader_plan_sha256: "36cef248f472998744ae1f3af389d792900082916e3fbf941e9b62862a9eb2c6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "eea8f76b6cc6fda3e9faf6b9d96689e9fea7dc4e9552cb8da92f19ee16c6f908"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6c4ea9c8eff0b4d1d42143cadabc2b7f4423070b0f06b79bdef634d17c930b11"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7faf56079dd4212be557203ebc978056e29f258af0c17757d71fcec8adf58bcb"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "19a86078c97bacc826358df74bb8cd88788263a168990a7dbb2a50040af9b461"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 带奏法标注的小提琴语言模型如何从合成数据走向真实录音

> 英文题目：*VioLM: A Neural Language Model for Violin Synthesis with Articulation*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-230`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_230.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1dP22GJ5NngQL-Et1cfm-Orn8VBW3A-A1&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 5.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Sunan Zou：School of Computer Science, Peking University, Beijing, China
- Zhe Zhang：National Institute of Informatics, Tokyo, Japan
- Yigitcan Özer：National Institute of Informatics, Tokyo, Japan
- Guojie Luo：School of Computer Science, Peking University, Beijing, China
- Junichi Yamagishi：National Institute of Informatics, Tokyo, Japan

## 📌 核心摘要

**问题与瓶颈：** 音乐演奏合成指从乐谱生成富有表现力的乐器音频，本文输入为带演奏法标注的 MIDI 乐谱，输出为小提琴波形。小提琴主要依靠运弓这一非线性物理过程发声，触弦点、弓压与弓速等连续参数交织出连奏、分离弓、跳弓、拨弦与泛音等音色差异很大的演奏法，拨弦更切换为完全不同的激励机制。现有神经网络演奏合成多面向钢琴与吉他等数据较充足的乐器，缺乏与真实演奏分布匹配的大规模成对乐谱音频数据，也未对小提琴多演奏法做显式建模。即使以弯音显式处理揉弦的 ViolinDiff 仍未解决音符级演奏法控制，而小提琴偏单声部的稀疏音符序列又使从零训练的自回归语言模型难以学到有效依赖，容易训练崩溃。

**核心思路与方法架构：** 与最接近的钢琴 MIDI-VALLE 基线相比，VioLM 保留基于 VALL-E 的自回归与非自回归双解码器结构，增量在于统一演奏法标记输入与合成数据加两阶段跨乐器迁移。沿一条样本追踪，单声道 32 kHz 波形以 50 Hz 帧率经微调后的 EnCodec 编码为每步 4 级码本索引序列，码本大小为 2048，解码器再将索引还原为波形。对应 MIDI 音符经 OctupleMIDI 扩展方法切分为单音符标记，每个标记拼接音高、力度、时长、音符间隔、位置、小节与演奏法 7 组特征，总维度 K 为 2497，其中演奏法字段采用多热编码以兼容跳弓加泛音等叠加情形，不同插件的键切换或控制变化信号被映射到同一编码且后继音符继承当前演奏法。自回归解码器以 MIDI 标记加短参考小提琴录音的音频提示为历史条件逐步预测第一级码本序列，非自回归解码器再结合音频提示与自回归输出并行生成其余 3 级序列，两解码器均为 12 层注意力层、16 个注意力头与 1024 维隐藏层。训练上先在 ATEPP 钢琴数据预训练钢琴模型，再在 450 小时 Capriccio 合成小提琴数据上全参数中间训练，混合 EnCodec 在约 60 小时平衡子集上微调后全程冻结，第二阶段仅在约 60 小时真实 MUSC 录音上以秩为 8、缩放系数为 16 的 LoRA 更新子集参数，钢琴另设专用演奏法标记以示区分。

**关键实验与核心代价：** 在 24 个短于 12 秒的乐句上评测，16 个取自 MUSC 测试划分，8 个取自 MusOpen 的两首巴赫作品域外选段，客观指标为弗雷歇音频距离（Fréchet Audio Distance, FAD ↓）、频谱失真与色度失真，主观为人工 MUSHRA 听测，未使用神经代理指标。在 FAD 上，完整两阶段演奏法模型 ATF 为 380.6，低于无演奏法对照 NATF 的 411.6。在 MUSHRA 平均分上，ATF 为 69.9，NATF 为 70.2，同处 60 - 80 的 Good 区间。在同一主观设置下，AT 为 58.3，低于 ATF 的 69.9。在同一主观设置下，外部基线 ViolinDiff 为 57.4，低于 NATF 的 70.2。论文报告微调使 FAD 较其中间训练对照降低约 41%，MUSHRA 平均提升约 12 分，免费虚拟乐器基线为 38.0，低锚点为 4.7。在突出使用拨弦的帕格尼尼随想曲第 24 号单题中，AT 为 79.8，高于 NAT 的 74.4（p = 0.027）。在同一单题中，ATF 为 76.8，高于 NATF 的 62.4（p = 0.093）。代价上中间训练为全参数训练，微调改用 LoRA 以避免在小规模真实数据上过拟合，全部实验在 2 块 80 GB 显存的 Tesla A100 GPU 上完成，原文未披露推理时延与实时因子。

**适用边界与深读导览：** 结论成立依赖速度拟合与规则标注近似合理、混合 EnCodec 冻结提供跨乐器一致映射，以及真实数据微调充分适配，未覆盖双音与和弦显式建模、长时结构连贯性与部署端延迟情形，启发式规则与随机指定拨弦泛音的偏差仍会传入模型。深读可围绕合成到真实的音色鸿沟如何被两阶段分工吸收，以及演奏法增益为何仅在充分适配真实录音后才稳定显现这一互补关系展开对照。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/nii-yamagishilab-visitors/VioLM> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://zenodo.org/records/21670078> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 运弓激发与数据稀缺为何卡住小提琴合成

#### 发声机制与奏法差异

音乐演奏合成的任务是从乐谱生成富有表现力的乐器音频，与语音合成不同，该任务缺乏大规模配对语料，小提琴的发声主要依靠运弓这一非线性物理过程，接触点、弓压与弓速连续变化并相互作用，衍生出连奏、分弓、跳弓等弓法，以及拨弦与泛音等完全不同的激发机制，同一音高在不同奏法下波形与频谱差异显著，若不显式区分奏法，模型难以兼顾音准、时值与音色。

数据与建模构成双重瓶颈，现有小提琴语料或缺乐谱，或缺音频，或规模过小，从真实演奏转录构建配对数据又受版权限制难以扩展，且合成与真实数据均缺逐音符奏法标注，神经演奏合成已有编码器到频谱图、可微信号参数与编解码语言模型三类路线，但进展多集中于钢琴与吉他，小提琴或缺奏法控制，或仅限单音，ViolinDiff 以弯音建模揉弦，仍未实现音符级奏法控制。

#### 数据构造与迁移路线

VioLM 采取反向构造的思路，从含数千小时乐谱的 GigaMIDI 中筛选可演奏片段，按八度移调至小提琴音域，剔除超过三个音符同时持续等不可演奏片段，再补齐表现力标注，力度分布取自含真实演奏力度数据的 MUSC 数据集并按该分布采样，三音符滑动窗内变化约束在 15 以内，奏法按演奏惯例以规则标注，高速短音判跳弓，重叠音判连奏，拨弦与泛音随机抽取并人工补充，其余归为分弓。

标注后的乐谱送入数字音频工作站中高质量虚拟乐器插件渲染对齐音频，奏法标签经按键切换或控制变化信号映射表写入乐谱，后续音符继承当前奏法直至新信号出现，全部波形按平均均方根电平归一以消除不同插件的电平定标差异，拨弦与泛音因整体偏弱单独归一后再统一增益，最终得到 450 小时 Capriccio 数据集，随后先在钢琴数据上学习乐谱到音频映射，再用合成小提琴数据做中间训练，最后用约 60 小时真实录音微调保真度，该路线同样适用于其他缺配对数据的乐器。

模型沿用 VALL-E 结构，音频经微调后的 EnCodec 编码为每步四层量化标记，自回归解码器在乐谱标记与短参考音频提示条件下预测第一层标记，非自回归解码器再生成其余三层标记，两类解码器均为 12 个注意力层、16 个注意力头与 1024 维隐层，混合编码器在 ATEPP、Capriccio 与 MUSC 平衡子集上微调后全程冻结，第一阶段在完整合成数据上全参数训练，第二阶段在真实数据上仅更新低秩分支，钢琴被赋予专用奏法标记以区别于小提琴 5 种奏法。

#### 评测设置与结论边界

评测前提限定结论边界，客观侧以真实录音为参照计算分布距离、频谱失真与色度失真，主观侧采用双盲多刺激隐藏参考方法，评分 0 到 100 分划为差到优秀五档，测试集含 24 个时长短于 12 秒的乐句，其中 16 个来自 MUSC 划分内测试，8 个来自外部巴赫曲目，另设经 3.5 kHz 低通并随机置零 40% 时频系数的低锚点检验有效性，显著性以 \(p \lt  0.01\) 为界，等于或大于该值时不判显著。

三项客观指标分工不同，分布距离衡量生成与参考嵌入分布的整体接近程度，频谱失真侧重音色与声学保真度，色度失真检验音高类别准确性，微调后两模型在分布距离上分别降至 380.6 与 411.6 并在频谱上占优，色度最优仍属显式弯音条件的 ViolinDiff，完整模型仅为接近，解读时须按指标分别陈述，不把合并趋势写成逐组结论。

### 双提示驱动的自回归与非自回归协同合成总览

下图概括了 VioLM 的完整信号走向，左侧为短参考音频与 MIDI 音符两路输入，中部为编码器量化与分词器映射，右侧为自回归与非自回归变换器分层预测与波形重建，阅读时可先定位提示标记的三处汇合点，再追踪 1 秒音频从采样点到标记再到波形的形状变化，理解条件拼接如何控制音色。

[![原论文 Figure 3：Overview of VioLM architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-4.png)

*论文图 4：双分支合成架构，提示编码与分层标记预测汇合为波形（原论文 Figure 3）。*

图中左上音频提示经 EnCodec 编码器加量化器变为提示标记，左中 MIDI 音符区分为蓝色提示段与棕色目标段，经分词器变为每列含音高、力度、时值、音程、位置、小节与奏法的七行结构，提示标记同时送入自回归变换器与三个非自回归变换器，自回归先预测首层量化序列，非自回归依次补齐剩余三层，拼接为预测标记后经 EnCodec 解码器还原为生成音频波形。

【教学例子】假设输入 1 秒单声道 32 kHz 波形，共含 32,000 个采样点，经 50 Hz 编码得到 50 个时间步，每步含 \(N_q = 4\) 层量化索引，每层码本大小为 2048，共 200 个标记，其中自回归负责 50 个首层标记的从左到右生成，非自回归并行补齐其余 150 个标记，两类变换器均为 12 层、16 头与隐维度 1024，MIDI 侧为 \(K\) × \(N\) 数组，若该秒含 5 个音符则形状为 2497 × 5。

方向与融合需要区分，训练时自回归可见真实历史，推理时只能依据已生成标记逐个采样，方向不可逆，非自回归训练与推理均为全序列可见，按层并行补齐，不存在逐时间步依赖，音色控制不依赖检索库，而是将短参考录音编码为提示标记后直接拼接至解码器输入，属于条件拼接融合，客观均值是对 24 个试次逐个计分再平均，而非将所有音频混池后一次计算。

### 从通用乐谱到可演奏小提琴谱的标注与渲染

下图展示了 Capriccio 数据集的生成范式，自上而下依次为音高合法化、力度拟合、奏法分配与电平归一化，棕色琴卷表示原始乐谱，绿到红渐变表示力度由 0 到 127 的变化，浅蓝底与粉色阴影标出不同奏法分段，底部蓝色波形为对齐音频，阅读时可对照右侧色条与中间箭头理解每步输入输出。

[![原论文 Figure 1：Capriccio dataset generation paradigm.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-1.png)

*论文图 1：合成数据生成范式，从音高合法化到电平归一化的四步闭环（原论文 Figure 1）。*

左上音域偏低的棕色琴卷经八度移调变为右上小提琴音域，纵轴由 G2 到 F2# 变为 G3 到 F3#，同时删去同时发声超过 3 个音符的片段，等于 3 个时保留，力度拟合引用真实分布曲线为缺省力度音符采样，并在 3 个音符滑动窗内限制变化低于 15，中部经奏法分配出现橙字断奏与蓝字连奏分区，底部经两个虚拟乐器图标与电平归一化模块得到蓝色对齐音频，保证跨插件响度一致，其中拨弦与泛音单独归一后再统一增益。

为统一不同插件的奏法表示，分词器将键切换与控制变化信号映射为公共编码，后续音符继承当前奏法直至新信号出现，下表给出单音符七个字段的取值规模，是理解序列长度与内存占用的关键，阅读时可先将七数相加验算总维，再看多热设计的动机与双音隐式表达。

| Pit | Vel | Dur | IOI | Pos | Bar | Arti |
| --- | --- | --- | --- | --- | --- | --- |
| 88 | 68 | 1156 | 772 | 388 | 20 | 5 |

表中音高为 88，力度为 68，时值为 1156，音程为 772，位置为 388，小节为 20，奏法为 5，相加恰为 2497，即 \(K = 2497\)，\(N\) 为音符个数，奏法字段采用多热编码以兼容叠加奏法，如跳弓加泛音可同时置位，双音与和弦不单独编码而由位置、小节与时值隐式表达，标注规则为高速短音判跳弓，前音未结束即起后音判连奏，随机抽取人工核对拨弦与泛音，其余归为分弓，规则近似但足以建立奏法到音色的映射。

### 混合编解码与两阶段迁移的冻结与更新边界

#### 混合编码适配与冻结边界

混合编解码适配先于两阶段迁移，ATEPP、Capriccio 与 MUSC 三部分数据按 8:1:1 划分训练、验证与测试，仅取 ATEPP 与 Capriccio 子集以平衡总量至约 60 小时，音频统一为单声道 32 kHz，编码帧率为 50 Hz，量化层数 \(N_q = 4\)，码本大小为 2048，微调 50 轮后该混合模型在后续两阶段全程冻结，保证跨乐器与跨数据源的标记映射一致。

通用预训练编码器对小提琴重建不佳，不同钢琴与小提琴音频若分开编码会引入标记偏移，混合训练覆盖钢琴与小提琴、合成与真实录音，使同一音高与力度在不同来源下对应相近标记，冻结后语言模型只需学习稳定的乐谱到标记映射，避免两阶段中编码器漂移带来对齐混乱，推理时编码器仅用于提示音频，解码器负责波形重建。

#### 合成数据中间训练

第一阶段为合成数据上的中间训练，先在 ATEPP 上预训练钢琴模型学习乐谱到音频的映射，再以全参数在完整 450 小时 Capriccio 上迁移至小提琴音色，钢琴被赋予专用奏法标记以区别于小提琴 5 种奏法，对齐的奏法感知标记帮助模型建立奏法类型与音色的对应，直接在小提琴数据上从零训练会因单音序列共现稀疏而崩溃，钢琴基础恰如器乐学习中的键盘基础。

分词沿用八元组思路，每个音符压缩为单个标记，拼接音高、力度、时值、音符间隔、位置、小节与奏法七类特征，总维数为 \(K = 2497\)，其中奏法采用多热编码以兼容跳弓叠加泛音等组合，复音与双音不设专用字段，依靠位置、小节与时值暗示多音同时发声，插件异构的按键切换信号经映射表统一为同一编码，后续音符继承当前奏法，保证不同虚拟乐器输入一致。

#### 真实数据低秩微调与训练配置

条件输入由乐谱标记与短参考音频提示拼接而成，音色与风格信息由提示音频提供，自回归解码器将提示视为历史标记的一部分并逐步预测首层标记，非自回归解码器以提示与首层输出为条件并行生成其余三层标记，每一标记可关注全部输入标记，该设计使同一乐谱在更换提示时呈现不同音色，但提示时长与选取标准原文未量化，复现时以仓库说明为准。

第二阶段为真实数据上的低秩微调，在约 60 小时 MUSC 上以 LoRA 更新子集参数，秩为 8，缩放系数为 16，训练 50 轮，MUSC 的弓法标签先由在合成数据上训练的随机森林从力度与时值等基础特征预测，拨弦与泛音因数量过少再人工校正，标签沿用与前阶段一致的分词与编码，全参数微调在此规模上迅速过拟合，故仅更新少量适配参数。

参数与梯度边界清晰，EnCodec 在两阶段均不更新，语言模型在第一阶段全部更新，在第二阶段仅低秩分支参与更新，优化器为 ScaledAdam，初始学习率为 0.05，配合 Eden 调度，钢琴预训练与中间训练各 30 轮，全部实验在 2 块 80 GB 显存的 Tesla A100 上完成，推理侧延迟与吞吐原文未披露，不按惯例补充温度等缺值。

### 真实录音微调为何带来最大可测增益

评测包含 6 种生成条件加真实参考与低锚点共 8 个系统，测试集为 24 个时长 \( \lt  12 \) 秒的乐句，其中 16 个来自 MUSC 划分内测试，8 个来自外部巴赫作品，低锚点经 3.5 kHz 低通并随机置零 40% 时频系数后保持总均方根不变，客观以真实录音为参照计算分布距离与均方误差，主观为双盲隐藏参考多刺激测试，不含神经代理分数，需区分人耳判断与仪器误差。

下表列出 8 个受试系统的缩写与配置，是后文所有对照的钥匙，其中 ATF 为完整带奏法双阶段模型，NATF 为无奏法双阶段，AT 与 NAT 为仅第一阶段，VD 与 MD 为外部对照，阅读时请记住 ATF 与 NATF 的唯一差别是奏法条件，AT 与 ATF 的唯一差别是是否经过真实数据微调。

| System | Configuration |
| --- | --- |
| REF | Real violin performance recording |
| ANC | Lower anchor |
| VD | External baseline ViolinDiff [9] |
| MD | Free virtual instrument software baseline |
| ATF | VioLM (articulation, two-stage) |
| NATF | VioLM (no articulation, two-stage) |
| AT | VioLM (articulation, stage-1 only) |
| NAT | VioLM (no articulation, stage-1 only) |

表中 REF 为真实小提琴录音，ANC 为低锚点，VD 为在相同 MUSC 划分上重训的 ViolinDiff，MD 为免费虚拟乐器，ATF 为带奏法双阶段完整模型，NATF 为无奏法双阶段，AT 为带奏法仅第一阶段，NAT 为无奏法仅第一阶段，四组 VioLM 变体恰好隔离奏法与第二阶段两因素，VD 与 MD 检验相对外部方法的相对位置，公平性建立在同一测试乐句与同一参照之上。

下图分三行展示逐试次客观分布，上为分布距离，中为频谱均方误差，下为色度均方误差，横轴均为 ATF 到 MD 六个系统，蓝色块为四分位距，红菱为均值，红须为正负 1 倍标准差，灰点为单试次，阅读时应逐行比较均值与离散度并留意例外行，不可跨量纲相减或自算未报告差值。

[![原论文 Figure 5：Objective evaluation results of VioLM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-6.png)

*论文图 6：三行客观分布，分布距离频谱误差与色度误差的逐试次比较（原论文 Figure 5）。*

上子图分布距离中 ATF 均值 380.6，NATF 均值 411.6，为全场最低两项，中子图频谱误差亦以两微调模型最低且试次间更窄，表明真实数据微调降低约 41% 分布距离并稳定生成，下子图色度误差为例外，VD 因显式弯音建模取得最好，ATF 仅为接近最优，MD 在三行均为最高且方差最大，奏法增益依赖阶段，微调后 ATF 在三项上均优于 NATF，未微调时优势不稳定，说明奏法信息需充分适配真实录音才能兑现。

### 奏法条件与两阶段各自贡献了什么听感

下图为听感小提琴分布，纵轴 0 到 100 分对应差到优秀五档，横轴为 REF 到 ANC 八个系统，白色块为四分位距，横线为中位数，菱形为均值，散点为单次打分，共有 18 人参试，其中 14 名有经验与 4 名无经验，筛除隐藏参考低于 90 分且超过 15% 试次者后剩 12 名有效，阅读时先看两端是否分离再比较中部生成系统。

[![原论文 Figure 6：Subjective evaluation results of VioLM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e1b22640093f/figure-5.png)

*论文图 5：八系统听感小提琴分布，中位数均值与四分位距的整体对比（原论文 Figure 6）。*

图中 REF 紧缩于 100 分附近，ANC 均值 4.7 近零，两端分离确认测试有效，ATF 均值 69.9，NATF 均值 70.2，同落 60 到 80 分良好档，中位数亦相近，经符号秩检验两微调模型显著优于其余非参考条件，阈值为 \(p \lt  0.01\)，小于该值判显著，ATF 与 NATF 间 \(p = 0.53\)，等于或大于阈值时不判差异，AT 均值 58.3，NAT 均值 56.8，VD 均值 57.4，同处一般档，MD 均值 38.0 落入差档，微调带来约 12 分提升。

奏法在总体均值上未分离，但在特征鲜明的帕格尼尼第 24 首随想曲拨弦片段中显现，AT 得 79.8 对 NAT 74.4，\(p = 0.027\)，ATF 得 76.8 对 NATF 62.4，\(p = 0.093\)，方向均指向带奏法更优，结合客观三项中微调后 ATF 全优，说明奏法与真实数据适配互补而非独立，缺微调时奏法难以兑现，总体听感仍需更大样本验证，未胜出项与例外已如实点出。

### 假设边界、未验证条件与复现前提

#### 标注近似与数据覆盖边界

规则标注的近似性构成首要边界，高速短音判为跳弓与前后重叠判为连奏难以还原真实演绎中的乐句意图与运弓衔接，其余音符默认判为分弓亦为兜底处理，拨弦与泛音依赖随机抽取候选再人工标注以补充数量，随机森林仅从力度与时值等基础特征推测 MUSC 中的弓法类型，音量归一先按平均均方根电平统一不同插件的响度并对偏安静的拨弦与泛音单独归一再统一增益，合成音色仍与真实录音存在差距，MUSC 仅约 60 小时且域外仅 8 个巴赫乐句，未覆盖更多厅堂与琴弓组合。

力度模拟仅采样真实分布并约束三音符滑动窗内变化幅度不超过 15，未结合局部乐句起伏与和声语境，原文亦说明结合上下文可进一步提升连贯性，揉弦未作 ViolinDiff 那样的显式弯音建模，双音与和弦无专用标记而仅靠音符位置与小节序号及持续时间暗示同时发音，跳弓叠加泛音等多热组合在真实数据中少见，随机森林难以区分连奏与分弓的运弓细节，人工校正仅覆盖数量稀少的拨弦与泛音，其余弓法标签仍为推测，单靠第一阶段难以消除合成到真实的音色差距。

#### 推理与复现前提

未验证的部署条件较多，推理延迟与实时率及显存占用原文均未披露，提示音频时长与采样策略对长句连贯性的影响未知，12 秒内乐句的自回归误差累积未量化，温度等采样超参缺值不按惯例补充，复现时不应自行假设默认值，长句表现仍需按仓库实际行为核对，音高与节奏映射在第一阶段已基本建立但自然度仍需第二阶段提升，不宜将中间检查点的试听直接视为最终能力。

复现前提以原文与可用资源为准，训练划分 8:1:1，混合编码约 60 小时，优化器为 ScaledAdam，初始学习率为 0.05，配合 Eden 调度，钢琴预训练与中间训练各 30 轮，低秩微调 50 轮，硬件为 2 块 80 GB 显存的 Tesla A100，代码仓库当前可用并覆盖安装、推理与微调，数据集论文给出 Zenodo 地址，所给材料未见附录，系统是否可直接运行需按仓库说明核对。

#### 听感与选型建议

听感结论同样受条件限制，主观试验共 18 人参试，按隐藏参考低于 90 分超过 15% 试次则剔除的规则筛后保留 12 人有效，ATF 与 NATF 均分分别为 69.9 分与 70.2 分，均处良好区间且显著优于其中间训练对照与外部对照，但两者之间差异以 \(p = 0.53\) 判为未显著，奏法优势在整体上未显著，仅在含突出拨弦的帕格尼尼随想曲片段中显现，客观侧色度最优为 ViolinDiff 而非 ATF，合并平均不能写成逐组皆优。

在同一帕格尼尼随想曲乐句的同一指标下成对比较，奏法条件差异清晰，AT 实现 79.8 分而 NAT 为 74.4 分且 \(p = 0.027\)，ATF 为 76.8 分而 NATF 为 62.4 分且 \(p = 0.093\)，说明可区分拨弦出现时奏法标记带来可感知增益，客观侧 ATF 以 380.6 的分布距离优于 NATF 的 411.6，微调后相对中间训练降低约 41%，但色度失真最优仍属显式弯音建模的 ViolinDiff，免费插件在三项客观与听感上均处末位，不宜作为高质量目标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 32 kHz 采样，编码帧率 50 Hz，量化层数 4 ，码本大小 2048 ，混合编码微调后全程冻结，1 秒对应 50 时间步共 200 标记
- **训练与评测数据**：ATEPP 钢琴、450 小时 Capriccio 合成小提琴与约 60 小时 MUSC 真实小提琴，混合编码用约 60 小时平衡子集，划分 8:1:1 ，评测 24 个短于 12 秒乐句，16 个域内加 8 个域外巴赫
- **算力与训练耗时**：2 块 80 GB 显存 Tesla A100 ，钢琴预训练与中间训练各 30 轮，混合编码微调 50 轮，低秩微调 50 轮
- **核心超参数与配置**：ScaledAdam 初始学习率 0.05 配合 Eden 调度，变换器 12 层 16 头隐维度 1024 ，低秩秩 8 缩放系数 16 ，力度窗 3 音符阈值低于 15 ，删去同时超过 3 音符片段
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐与显存开销，不按惯例补充温度等缺值，推理为自回归首层加非自回归补齐三层
- **开源产物与协议状态**：代码仓库当前可用并覆盖安装、推理与微调，论文给出 Zenodo 数据集地址，是否可直接运行以仓库说明为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：微调后 ATF 的 FAD 为 380.6 低于 NATF 的 411.6，且较中间训练对照降低约 41% 并伴随 MUSHRA 提升约 12 分。

- 核心优势：MUSHRA 中 ATF69.9 与 NATF70.2 同处 Good 区间且以 p<0.01 显著优于 ViolinDiff57.4 与免费音源 38.0。

- 核心优势：提出 450 小时 Capriccio 反向合成范式与 K 为 2497 的多热演奏法标记及混合 EnCodec 冻结的两阶段迁移，缓解稀疏单声部从零训练崩溃。

- 主要短板：总体 MUSHRA 中 ATF69.9 略低于 NATF70.2 且 p 为 0.53 差异不显著，演奏法全域增益不成立。

- 主要短板：色度失真上 ViolinDiff 为最优而 ATF 仅为有竞争力的次优，存在关键客观指标未胜出项。

- 主要短板：未披露具体虚拟乐器插件名称与映射表内容及随机森林细节，且 Spec 与 Chro 具体数值仅以分布图示。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
