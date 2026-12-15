---
title: "Analyzing and Reducing the Synthetic-to-Real Transfer Gap in Music Information Retrieval: The Task of Automatic Drum Transcription"
date: 2026-12-14
draft: false
description: "本文以自动鼓转录为对象，用分布对比与缩放定律量化合成到真实迁移落差，证明人类演奏、伴奏声部与预设多样性可缩小落差但受多样性上限约束。"
tags: ["数据集", "数据集构建", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "合成鼓数据为何难用到真实录音与三处改进的效果"
paper_digest_original_title: "Analyzing and Reducing the Synthetic-to-Real Transfer Gap in Music Information Retrieval: The Task of Automatic Drum Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-112"
paper_digest_workbench_source_sha256: "f26e4ac4b4927252e358a0edd42907874f1e7ee6c44fc9575769cd18820db480"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_112.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1EnTxF4JTB_vi--y2vXAPIcMW2aGl0Koc&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文以自动鼓转录为对象，用分布对比与缩放定律量化合成到真实迁移落差，证明人类演奏、伴奏声部与预设多样性可缩小落差但受多样性上限约束。"
paper_digest_reader_sections: [{"heading":"鼓转录的遮蔽难题与合成到真实迁移落差","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"ADTOS 三步生成与力度和起音间隔分布比较","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"缩放定律实验如何控制变量并分离两类误差","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"三种训练数据的验证损失与测试损失缩放对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"三组消融各自如何改变验证损失与测试损失","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证部署与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Umeå University"],"name":"Mickaël Zehren"},{"affiliations":["Universidad EAFIT"],"name":"Marco Alunno"},{"affiliations":["Umeå University"],"name":"Paolo Bientinesi"}]
paper_digest_abstract_sha256: "e0d863b49e1f3a5959f1aa44b84c00d9f50ca261bba679db35e8402a4f363766"
paper_digest_sidecars: {"citation.bib":{"sha256":"078c6ffd5f3bcf66ab316845f9ff9d620a7f8bf3f09db7efd0e446099fa8a27f","url":"/audio-research-portal/client/papers/2026-12-14/conference-2270180172ad365b6b5a7a17/citation.bib"},"citation.json":{"sha256":"ec77455e968db4f62b6f15ee07b92c6038be998ae82e770803689e29d28976ee","url":"/audio-research-portal/client/papers/2026-12-14/conference-2270180172ad365b6b5a7a17/citation.json"},"citation.ris":{"sha256":"7413650459cd69cd471f01376a09c9459360d6aafd35d3a3b91d51a52cba297b","url":"/audio-research-portal/client/papers/2026-12-14/conference-2270180172ad365b6b5a7a17/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"111d10d1c3911ff7dfe504bdd9516c1902ecfeea7836be67d0158f52ab436a5a","url":"/audio-research-portal/client/papers/2026-12-14/conference-2270180172ad365b6b5a7a17/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-112"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_112.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1EnTxF4JTB_vi--y2vXAPIcMW2aGl0Koc&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "108a1fa3c2b4fd53e2177f23747a197297710bbbc0c63a0c804a0843d27ebfc9"
paper_digest_api_reader_plan_sha256: "49a9c080988d551c1ab6d135ec414f4337166774e22c6ea93272c617cb42f978"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fdef4accfd4f77b8026420117eb6f9e9c3a3895add04d45e4400b95fde3cb668"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "63598968225546d28bed4cbb0b0c7d9360969da515f942026f8f45ab18be7670"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "800e016d541c1133b9098ccc96e2f6cfa76c1b987b39b7ce1a76efcd81640d87"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 合成鼓数据为何难用到真实录音与三处改进的效果

> 英文题目：*Analyzing and Reducing the Synthetic-to-Real Transfer Gap in Music Information Retrieval: The Task of Automatic Drum Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-112`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_112.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1EnTxF4JTB_vi--y2vXAPIcMW2aGl0Koc&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Mickaël Zehren：Umeå University
- Marco Alunno：Universidad EAFIT
- Paolo Bientinesi：Umeå University

## 📌 核心摘要

**问题与瓶颈：** 自动鼓转录指从音乐音频中判断鼓乐器种类与击打时刻，含鼓与旋律乐器的混合因旋律遮蔽而更难。监督深度学习能分离混合音频，但受限于真实标注数据量小、含错且难共享。合成数据经虚拟乐器渲染可大量生成，却出现合成到真实迁移差距，即合成训练模型在真实曲目上泛化差。分布对比显示离线手写标注的速度与击打间隔被量化到固定值，缺失快速细分并缺乏人演散布，这是可疑根因之一。

**核心思路与方法架构：** 本文保留 MIDI 到音频的合成链路，增量是人演 MIDI 环、伴奏声部与数百种预设三处。以含鼓、钢琴、贝斯与吉他的曲目为例，职业乐手在电子乐器上演奏的短 MIDI 环按风格、速度、长度、流派、拍号与调性拼成段落，新段落以同风格领头环起头再叠加。接着为每件乐器分配一个合成器默认预设，ADTOS 共用 512 个鼓预设与 458 个非鼓预设生成 10,250 条 MIDI，总时长为 500 h，独立乐器文件经 Essentia 库中 EBU R128 算法响度归一化后混成单文件。训练时随机截取 4 s 片段转为对数幅度、对数频率频谱图，分辨率为 100 Hz、每八度 12 个频带、范围 20 Hz 至 20 kHz，送入卷积编码器加循环或自注意力解码器。训练目标为二元交叉熵损失越低越好，推理经峰值拾取离散为击打点再以距真值 50 ms 内判对的 F 值评价。

**关键实验与核心代价：** 在表 1 同一统计口径下以合成基线 SLAKH 为最强可比基线，原文指标 Drum presets 上 ADTOS 为 512 个，高于 SLAKH 的 8 个，原文指标 Other presets 上 ADTOS 为 458 个，高于 SLAKH 的 179 个，方向均为数量越多音色多样性越高。在同一鼓转录任务、同一真实混合测试集、同一 5 类词汇与同一二元交叉熵损失下，训练于 SLAKH 的测试损失下界最高，训练于 ADTOS 的居中，训练于真实 ADTOF-YT 的最低，方向为损失越低越好。同一消融内，人演 MIDI 比量化模拟离线标注的验证损失更高但测试损失更低。鼓加钢琴比纯鼓降低测试损失而验证损失上升，加至 3 声部与 4 声部时测试曲线重叠无增益。代价是数据复杂度越高验证损失越高，且测试损失均提前平稳，追加同分布数据难再转化。

**适用边界与深读导览：** 结论成立前提是 ADTOF-YT 的 5 类词汇、ADTOF-RGW、ENST、MDB 与 RBMA 组成的真实混合测试集与 0.2M 至 16M 参数范围内的 5 种模型，未覆盖含人声与效果器的复杂真实曲目、多于四声部的真实配器及合成加真实混合训练。作者推测经改进的合成数据几乎与真实音频等效，原文明确为推测而非实测，因 ADTOS 仍介于 SLAKH 与真实数据之间。值得深读的是复杂度提升推高验证损失却压低测试下界的背离，以及多样性不足导致提前平稳的机制，可对照验证与测试曲线的走向核查。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 鼓转录的遮蔽难题与合成到真实迁移落差

#### 转录困难与数据瓶颈

给定一段音乐音频，自动鼓转录要回答哪一种鼓在何时发声，输出是按时间排列的鼓起音事件序列。当鼓与钢琴、贝斯、吉他等旋律乐器同时发声时，能量叠加会遮蔽鼓的瞬态，模型需要从混合频谱中解开重叠的谐波与噪声，这是鼓与旋律乐器共存情形特别困难的物理原因。当前主流路线用深度学习直接从频谱预测每一帧每类鼓的激活概率，再经峰值拾取离散为起音时刻，表达能力足够，但监督训练受标注规模限制。

为扩大完美标注的训练量，常见做法是用乐谱经虚拟乐器渲染合成音轨，生成流程一旦搭好即可低成本产出大量数据。原文梳理的合成数据集包括 TMIDT、SLAKH、EGMD 与 AAM，规模各为 4,228 条、1,710 条、1,059 条与 3,000 条，鼓预设从 1 种到 57 种不等，标注多为离线手写或乐理生成，节奏型偏规整，动态层次常被量化。经验表明，仅用这类合成数据训练的模型在真实录音上表现明显下降，这种训练域与测试域不一致导致的泛化损失即合成到真实迁移落差，也是本文要缩小的主矛盾。

#### 合成现状与生成改进

半自动标注是另一条补数据路线，做法是先用算法得到中间标注再由人工校对。ENST 与 MDB 先对独立乐器录音做起音检测再人工核验并标注，A2MD 把散落的 MIDI 与对应录音对齐，ADTOF 系列把节奏游戏谱经节拍跟踪算法重新对齐到音频线索。上述方法仍需人工或真实录音，而合成路线希望全自动放大规模。EGMD 用一台电子鼓采集的 1,058 次人类演奏合成，保留了时值与力度起伏，但未配伴奏且只用 43 种鼓预设渲染。AAM 用乐理自动生成 3,000 首乐谱后按类似 SLAKH 的方式合成，作者自认鼓节奏型非常简单，快速生成优先于真实性。

本文提出 ADTOS 生成流程，坚持三处增量，分别是采用职业乐手在电子乐器上演奏并收录的 MIDI 循环，保留细微时值与力度起伏，逐段拼装鼓、钢琴、贝斯与吉他，最多 4 个声部，用 512 种鼓预设与 458 种非鼓预设渲染。拼装时先按风格选定领头循环开启新段落，再叠加速度、长度、流派、拍号与调性相近的循环，使段内特征一致而段间保持变化。单条预设多次复用时搭配不同伴奏音色以增加多样性，合并前按 EBU R128 算法在 Essentia 中做响度归一化，该算法的用途是统一各独立乐器文件的响度，一步运算是将各分轨按测得响度调至一致后再合并为单条混音，共生成 10,250 条 MIDI 音轨，总时长 500 h。

#### 分布差异与验证思路

力度反映敲击强度，在 MIDI 中取值范围为 0 至 127，数值越大越响，起音间隔指相邻两次鼓起音之间相对节拍间隔的距离，计算时把 50 ms 窗内的音符合并为同时发声并舍去大于四分音符的数值。合成分布整体偏向高力度并向低值拖尾，离线标注在特定取值如 100 处出现尖峰，人类演奏则更为分散。常见节拍划分处均有尖峰，但较密划分如 16 分音符三连音或 32 分音符在 TMIDT 与 SLAKH 中缺失，人类演奏在划分附近呈现弥散而离线标注则严格落在标准划分上。

从输入输出看，输入是包含鼓与伴奏的混合波形，输出是 5 类词汇下的起音时刻，中间要克服遮蔽与音色差异两类瓶颈。离线标注把时值与力度固定在标准划分上，预设种类少则音色覆盖窄，缺少伴奏则混合复杂度低，三者都会让训练分布变窄。作者用三步验证思路，先对比合成与真实分布寻找泛化误差来源，再用缩放定律估计加数据后的最小泛化误差，最后做消融确认三处增量的各自贡献，最终猜想高质量合成数据训练几乎可与真实录音媲美。

### ADTOS 三步生成与力度和起音间隔分布比较

ADTOS 先收集可作创作素材的职业 MIDI 循环，这些循环按风格分组，覆盖不同段落、流派、拍号与速度，鼓、钢琴与贝斯吉他均由乐手在电子乐器上演奏，保留时值与力度的连续变化。组装时逐段进行，每段先从与上一段同风格中选一条领头循环，再叠加速度、长度、流派、拍号与调性相近的循环，直至达到目标时长与声部数，使段与段是同风格的变体，段内各声部特征一致。渲染时为每件乐器分配合成器并取其默认预设，做法与 SLAKH 一致，最终生成 10,250 条 MIDI 音轨，总时长 500 h ，此后不再受数量限制。

以 1 秒待转录音频为例做教学示例，原文未披露采样率与通道数，此处不补算波形点数。按原文信号规格，训练从随机音轨截取 4 秒片段，经 Madmom 计算对数幅度对数频率谱，帧率 100 Hz 意味着 1 秒对应 100 帧，频率轴覆盖 20 Hz 至 20 kHz ，每倍频程 12 个频带，频带总数原文未给出，此处不推算。谱帧经卷积编码器与循环或自注意力解码器输出 5 类鼓的激活概率，变量类型为每帧每类的二值概率，经峰值拾取变为起音时刻，结果去向是在 50 ms 容差内与标注比对计分并计算二值交叉熵损失。

为理解离线标注与人类演奏的差异，可先看力度与起音间隔的小提琴图，左列为合成数据，右列为真实数据，宽度表示该取值附近样本密度，横轴为数据集名，纵轴分别为力度与相对拍的间隔，下面这张原图按数据集并列展示，有助于在读曲线前建立分布直觉。

[![原论文 Figure 1：Violin plots representing velocity and onset interval, for the synthetic datasets (left column)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-1.png)

*论文图 1：力度与起音间隔在合成与真实数据集上的小提琴图分布对比（原论文 Figure 1）。*

左上力度面板中，TMIDT 与 SLAKH 在 100 附近出现尖锐凸起，向下拖出长尾，EGMD 与 ADTOS 则更分散，ADTOS 在顶部最宽而向低力度连续收窄，说明离线标注把力度量化到固定档位，而电子鼓收录保留了连续动态。左下起音间隔面板以拍为相对单位，常见划分如 8 分音符与 16 分音符处均有峰，但 TMIDT 与 SLAKH 缺少 16 分三连音与 32 分音符等更快细分，且峰形尖锐无展宽，EGMD 与 ADTOS 在 16 分音符附近明显展宽，与右列 RBMA 与 MDB 在 16 分音符附近的展宽形态更接近，ADTOF-YT 在 16 分音符处最集中而在 32 分音符以下仍有零星密度，整体表明人类演奏的时间偏差是合成数据需要补齐的关键差异。

### 缩放定律实验如何控制变量并分离两类误差

#### 缩放形式与下界含义

缩放定律把训练音轨数 \(n\) 作为自变量，把收敛后损失 \(L\) 作为因变量，形式为随 \(n\) 增大而下降并趋向 \(\gamma\) 的曲线，\(\alpha\) 为与问题有关的常数，\(\beta\) 控制下降陡峭程度，\(\gamma\) 为加再多数据也降不下去的下界。当 \(n\) 很小时，\(\alpha n^{-\beta}\) 主导，损失随数据快速下降。当 \(n\) 很大时，该项趋近于零，曲线贴向下界，此时再加数据也难有改善。下界决定了生成流程的天花板，斜率决定了达到天花板的速度，两者共同说明质量与规模的分工。原文把参数量与计算预算先调至非限制因素，再在对数空间中拟合该曲线读出下界，使不同生成流程的极限可比。

\(\gamma\) 包含两部分，一是测试集自身的不可约误差，如标注噪声或贝叶斯误差，二是训练集与测试集之间的迁移落差。固定测试集而只换训练数据，就能让不可约部分保持不变，使 \(\gamma\) 的差异只反映迁移落差，这是本文实验设计的核心。学习曲线指训练至收敛后的损失随数据量的变化，不同于训练过程中的训练曲线与验证曲线。固定测试集的做法缓和了不可约误差的影响，而域内验证损失的变化另行观察，不直接度量跨域落差。

#### 自变量与因变量设置

自变量是训练集大小与生成方式，模型只用单一合成数据训练，音轨数从 1 条扫到 8,192 条，不混入真实录音。这种做法不同于用合成补真实的常见混合训练，它直接估计生成流程本身缩小落差的能力。该选择借鉴图像域只用合成训练以直接估计流程能力的做法，混合收益的推断则引用迁移学习文献。作者假设生成流程的改进同样有助于混合训练，但本文未在混合条件下验证，这是解释结论时不可忽略的前提。

因变量同时看验证损失与测试损失，验证集与训练同流程生成但用未见 MIDI 与预设，反映域内拟合，测试集由 ADTOF-RGW、ENST、MDB 与 RBMA 混合成单一测试集，全部用 ADTOF-YT 的 5 类词汇评估，反映跨域泛化。验证损失还有助于判断训练集复杂度与域内改善是否向测试传递，测试侧只用真实录音以覆盖更广音乐范围。鼓转录常用 F 值，即在 50 ms 窗口内判定估计是否命中标注的精确率与召回率的调和平均，但它受峰值拾取影响且看不到激活噪声，本文同时用二值交叉熵损失度量激活与标注的逐点差异，相对下降即代表进步。

#### 控制变量与训练执行

控制变量包括模型容量、计算预算与训练策略，模型用 5 种结构覆盖 200,000 至 16,000,000 参数，均由卷积编码器加循环或自注意力解码器构成，每个数据量取最优结构得分，避免容量成为瓶颈。事先并不清楚参数量应以何种比例随数据放大，该比例与任务有关且未必与音轨数线性相关，因此用多种结构取最优相当于让模型选择适应数据复杂度，从而把剩余的下界差异归于数据本身。

计算预算用早停保证收敛而非固定步数，每 128 步评估一次验证损失，若连续 25 次无改进则终止，每步批量为 32 个 4 秒片段。不同模型与数据量所需步数不同，固定预算会成为限制，收敛训练虽低效却能找到各组合下的最小损失。按步数而非轮数评估早停，是为了让大小数据量下的收敛判断处于同一尺度，避免小数据因轮数过少而误停。

片段经 Madmom 库转为对数幅度、对数频率频谱，分辨率为 100 Hz，每倍频程 12 个频带，频率范围为 20 Hz 至 20 kHz。优化用 Adam 并带预热调度，学习率在 128 步内从 0 线性增至 \(5 \times 10^{-4}\)，随后在 8,192 步内衰减 10 倍。该频谱与优化设置在全部数据量下保持一致，使曲线差异可归于数据而非执行变化。

### 三种训练数据的验证损失与测试损失缩放对比

评测协议的公平性建立在三点上，训练只用单一来源，模型容量与收敛均不设限，测试集固定为真实混合集。验证损失看同域拟合难度，测试损失看跨域泛化，两者对照才能判断验证集上的进步是否迁移到真实录音。横轴为对数刻度的音轨数，纵轴为损失，实线为对数空间拟合的学习曲线，虚线为估计的下界 \(\gamma\) ，注意双对数下直线斜率对应幂律指数，平台高度对应迁移落差而非绝对好坏。

下面这张原图左为验证损失右为测试损失，横轴均为音轨数，纵轴均为损失，紫色为 ADTOF-YT ，红色为 ADTOS ，浅绿为 SLAKH ，实线为拟合曲线，虚线为下界，可先对照左右位置关系再读结论。

[![原论文 Figure 2：Validation and test loss in function of the number of tracks when training on different datasets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-2.png)

*论文图 2：不同训练来源下验证损失与测试损失随音轨数变化的缩放曲线与下界（原论文 Figure 2）。*

左子图验证损失中，SLAKH 浅绿实线最早贴近自身虚线下界，ADTOS 红色实线在 32 条至 8,192 条区间持续下行仍高于自身红色虚线下界，ADTOF-YT 紫色实线全程最高且远高于自身紫色虚线下界，说明合成域内拟合更容易而真实域标注噪声或贝叶斯误差更大。右子图测试损失中，ADTOF-YT 紫色虚线下界最低，ADTOS 红色虚线居中，SLAKH 浅绿虚线最高，3 条实线在约 256 条后均趋平，表明继续加量难再降低跨域误差，限制因素是内容多样性而非总量，ADTOS 质量居于 SLAKH 与真实录音之间。

综合看，内容多样性而非总量是当前瓶颈，ADTOS 的数据质量超过 SLAKH 但未及真实录音。代价是 ADTOS 与 ADTOF-YT 的验证曲线在最大音轨数处仍未触及自身下界，说明域内仍有可学信息，但测试曲线已趋平，继续加同流程数据难再改善真实表现。若把验证进步直接当作真实进步会误判方向，必须同时报告两条曲线的高度与斜率，这是本文对照阅读两类损失的原因。

### 三组消融各自如何改变验证损失与测试损失

消融固定其他条件，只改一处生成因素，重新合成 ADTOS 的变体并扫音轨数拟合曲线。第一组改 MIDI 来源，对比人类收录原版与按 TMIDT 与 SLAKH 分布量化时值和力度后重渲染的模拟离线版。第二组改声部数，用同一批 MIDI 分别生成仅鼓、加钢琴、再加贝斯、再加吉他的四个版本。第三组改鼓预设数，固定预设总数而改变每个预设复用次数，得到从 1 种到 409 种的多条曲线。每组同时报告验证与测试，验证变难而测试变好即视为落差缩小。

下面这张原图分三行两列，左列验证损失右列测试损失，上行对比人类收录与量化模拟离线标注，中行对比鼓独奏到加钢琴贝斯吉他，下行按鼓预设数分色，可对照图例读每条曲线的平台位置。

[![原论文 Figure 3：Learning curves for different versions of ADTOS by modifying: the MIDI source (top), the number…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a9761e09fca4/figure-3.png)

*论文图 3：改变 MIDI 来源、声部数与鼓预设数时验证与测试损失的缩放曲线（原论文 Figure 3）。*

上行左子图中量化版浅绿实线全程低于人类收录红色实线，上行右子图中关系反转，红色在约 32 条后持续低于浅绿，说明更复杂的时值力度分布增加域内难度却缩小迁移落差。中行左子图中仅鼓紫色实线最低，加声部后损失依次抬高，中行右子图中仅鼓紫色最高，加钢琴青色大幅下降，加贝斯与加吉他进一步小幅下降，其中三声部与四声部绿红曲线在右子图大音轨数端基本重合，表明超过两个声部后收益递减，叠加方式仍比真实多乐器混合简单。

下行左右子图中，固定预设数的每条曲线先降后平且平台高于下一预设数曲线，同一音轨数下预设越多损失越低，同一预设复用超过 2 至 4 次后趋平，说明多样性来自预设种类而非重复渲染次数。代价是验证损失随复杂度上升，训练需要更大容量与更长收敛，测试增益在声部超过两个后收窄，未验证真实人声与效果器等更复杂条件。

### 假设边界、未验证部署与复现前提

#### 结论成立的前提与评估口径

结论依赖三个前提，一是只用合成数据训练得到的排序可外推到混合训练，二是固定测试集使不可约误差对齐而让下界差异只解释迁移落差，三是拟合下界可代表继续加同分布数据的极限。该外推假设引用迁移学习先验，本文未在混合条件下验证，解释时不可忽略。评估以二元交叉熵损失为主要依据，起音是否算对以后续峰值拾取与 50 ms 容差下的 F 值为辅助，正文聚焦损失变化，F 值结果置于伴随代码仓库。测试侧把 ADTOF-RGW、ENST、MDB 与 RBMA 汇成同一真实测试集，并统一用 ADTOF-YT 的 5 类词汇评分，使训练侧变化成为唯一变量。

下界差异的解释是，真实数据验证下界最高，合成数据验证下界较低，前者含有更多标注噪声与贝叶斯误差，后者因人工生成而标注干净且缺少效果器与人声等遮蔽因素。学习曲线是否贴近下界也很关键，ADTOF-YT 与 ADTOS 的验证曲线尚未触及下界，意味着加数据仍可能改善域内拟合，而 SLAKH 因冗余音轨多样性不足很早平坦。测试曲线三者均进入平台，说明单纯加同分布合成数据已难再降低真实测试损失，瓶颈在内容多样性而非条数。

规模规律用训练条数刻画损失下降并外推极限，其形式为 \(L(n) \simeq \alpha n^{-\beta} + \gamma\)，其中 \(\alpha\) 刻画问题常数，\(\beta\) 决定曲线陡峭程度，\(\gamma\) 为继续加同分布数据也难以突破的下界。下界同时包含测试集不可约误差与训练测试分布落差，固定测试集后下界差异即可对应迁移落差。训练时只用单一合成数据而不混入真实录音，使排序直接反映生成程序本身的能力，训练条数覆盖 1 至 8192 条并在每个规模取最优架构得分，避免参数量与计算预算成为瓶颈。

#### 未验证边界与复现前提

未验证范围包括人声、效果器等真实复杂性，ADTOS 最多 4 个声部且叠加规则仍按风格、速度、长度、流派、拍号与调性相近拼合，三声部与四声部测试曲线重合即提示天花板。量化模拟版并非真实离线文件，只是按 TMIDT 与 SLAKH 的分布改造人类演奏的时值与力度后重渲染，预设复用超过 2 至 4 次即收益递减，说明种类比重复更重要。声部实验用同一 MIDI 迭代加入钢琴、贝斯与吉他，预设实验固定预设数而增加复用次数，每条曲线代表固定预设数下的规模变化。

分布对比也只展示了力度与起音间隔两类特征，力度范围为 0 至 127 且整体偏向高值，离线标注在 100 等特定值成峰而人类演奏更分散。起音间隔按相对节拍间隔计算，50 ms 窗内合并同奏并舍去大于四分音符的值，更快细分在 TMIDT 与 SLAKH 缺失，而人类演奏在常见细分周围有散布。真实多乐器录音通常声部更多，本文未证明继续加声部或预设能线性改善。

复现前提上，训练侧为 ADTOS 的 10,250 条与 500 h，对照为 SLAKH 与 ADTOF-YT，消融分别改动 MIDI 来源、声部数量与鼓预设数量且训练只用单一合成数据，计算在瑞典 HPC2N 完成。原文脚注给出生成脚本的仓库地址，数据集、输入 MIDI 与合成器因保密协议未公开。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练用 4 秒随机片段，对数幅度对数频率谱，帧率 100 Hz ，频率范围 20 Hz 至 20 kHz ，每倍频程 12 个频带，采样率、通道数与频带总数原文未披露
- **训练与评测数据**：ADTOS 为 10,250 条与 500 h ，含鼓、钢琴、贝斯与吉他，最多 4 个声部，512 种鼓预设与 458 种非鼓预设，对照为 SLAKH 与 ADTOF-YT ，测试为 ADTOF-RGW 、ENST 、MDB 与 RBMA 混合的单一测试集，评估用 ADTOF-YT 的 5 类词汇
- **算力与训练耗时**：原文称使用瑞典 HPC2N 高性能计算资源，部分受 eSSENCE 计划支持，具体设备型号、数量、训练步数与耗时原文未披露
- **核心超参数与配置**：批量 32 ，每 128 步评估验证损失，连续 25 次无改进终止，5 种结构覆盖 0.2 百万至 16 百万参数，Adam 优化器，学习率在 128 步内从 0 线性增至 \(5 \times 10^{-4}\) ，随后在 8,192 步内衰减 10 倍
- **推理速度与部署开销**：原文未披露 RTF 、延迟、吞吐与显存，模型容量按数据量在 0.2 百万至 16 百万参数中取最优，推理分块与采样步数原文未披露
- **开源产物与协议状态**：原文脚注称生成脚本位于伴随代码仓库，但本轮未验证可达，数据集、输入 MIDI 与合成器因保密协议未公开，模型权重与可直接运行的系统原文未披露，不视为已公开
- **附录与补充材料要点**：所给材料未见附录，正文已给出数据规模、频谱参数、优化调度与早停阈值，F 值细节称见伴随仓库

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：ADTOS 以 512 个鼓预设与 458 个非鼓预设在音色多样性上大幅超越 SLAKH 的 8 个与 179 个，但同一真实混合测试下其测试损失下界仍居中落后于真实 ADTOF-YT，仅优于 SLAKH。

- 核心优势：固定真实测试集并仅用单一合成集训练拟合 L(n)≃αn-β+γ 分离不可约误差与迁移差距，控制 0.2M 至 16M 五种模型与早停预算，设计严谨可归因。

- 核心优势：三组同一 MIDI 或同一预设池单因素消融显示人演 MIDI、加伴奏与增预设均降低测试损失，其中 3 声部与 4 声部曲线重叠无增益的负结果亦如实保留。

- 主要短板：ADTOS 数据集、输入 MIDI 与合成器因保密协议明确不公开且无可验证官方链接，作为数据集与基准核心产物缺失严重限制复用与治理核查。

- 主要短板：主文仅报告测试与验证损失相对排序而无具体下界数值与置信区间且 F 值仅在仓库，混合四库测试未报告分库与分类别结果可能掩盖域差异。

- 主要短板：作者承认 ADTOS 仅至 4 声部且叠加仍偏简单，追加同分布数据测试损失已平稳，几乎与真实等效仅为推测因仍介于 SLAKH 与真实之间。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
