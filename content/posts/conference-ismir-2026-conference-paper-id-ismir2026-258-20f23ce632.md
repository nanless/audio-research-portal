---
title: "SymphonyGen: 3D Hierarchical Orchestral Generation with Controllable Harmony Skeleton"
date: 2026-12-14
draft: false
description: "以小节、声部、事件三轴分层解码降低显存，以可演奏的和声骨架做提纲控制，再用跨模态声学奖励与推理期避不协和采样提升清晰度，代价是训练打包复杂度与音轨密度波动。"
tags: ["强化学习", "Transformer", "符号音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "交响生成如何用和声骨架兼顾规模与可控"
paper_digest_original_title: "SymphonyGen: 3D Hierarchical Orchestral Generation with Controllable Harmony Skeleton"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-258"
paper_digest_workbench_source_sha256: "3e7b8d37726eb69242ee2cca3db323c0f87489c2410264cc3c5a2950fe8b6ffc"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_258.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1lia1pb7G8MeS_BgmpGSYcwUwHMNK2Ud2&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以小节、声部、事件三轴分层解码降低显存，以可演奏的和声骨架做提纲控制，再用跨模态声学奖励与推理期避不协和采样提升清晰度，代价是训练打包复杂度与音轨密度波动。"
paper_digest_reader_sections: [{"heading":"交响生成的两难：声部越多越难指挥","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"总览：骨架、总谱、奖励与采样的闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三维分层：小节、声部、事件如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"压缩编码、分组优化与推理期避不协和","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测说了什么：清晰度提升与密度的代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、未验证项与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of AI Music and Music Information Technology, Central Conservatory of Music"],"name":"Xuzheng He"},{"affiliations":["Frontier Institute of Science and Technology, and Interdisciplinary Research Center"],"name":"Nan Nan"},{"affiliations":["University of Science and Technology of China"],"name":"Zhilin Wang"},{"affiliations":["Frontier Institute of Science and Technology, and Interdisciplinary Research Center"],"name":"Ziyue Kang"},{"affiliations":["Shenzhen University"],"name":"Zhuoru Mo"},{"affiliations":["Frontier Institute of Science and Technology, and Interdisciplinary Research Center"],"name":"Ao Li"},{"affiliations":["Department of AI Music and Music Information Technology, Central Conservatory of Music"],"name":"Yu Pan"},{"affiliations":["Department of AI Music and Music Information Technology, Central Conservatory of Music"],"name":"Xiaobing Li"},{"affiliations":["Department of AI Music and Music Information Technology, Central Conservatory of Music"],"name":"Feng Yu"},{"affiliations":["Department of AI Music and Music Information Technology, Central Conservatory of Music","Frontier Institute of Science and Technology, and Interdisciplinary Research Center"],"name":"Xiaohong Guan"}]
paper_digest_abstract_sha256: "d60006d4d8a2aca486c0d45a49dfdf66e32d926e07edd8634106db4cc7caf157"
paper_digest_sidecars: {"citation.bib":{"sha256":"a058df902a7a1f9efa3822944d277086e38835ab60d036ca706f12c969d034eb","url":"/audio-research-portal/client/papers/2026-12-14/conference-20f23ce6323363b18eef9f51/citation.bib"},"citation.json":{"sha256":"0806b4a395769e80a760d85e61297ca2efec73a2efbc11aa71714b1fdbde63b3","url":"/audio-research-portal/client/papers/2026-12-14/conference-20f23ce6323363b18eef9f51/citation.json"},"citation.ris":{"sha256":"44ff1c71ca04ef6370b1c3a83b463025ba73da45424e82f896d40799e0d7234c","url":"/audio-research-portal/client/papers/2026-12-14/conference-20f23ce6323363b18eef9f51/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"36f0f4346e4832c13c3706e1eb242efca69923a31578150b0e9dccd72f911bdc","url":"/audio-research-portal/client/papers/2026-12-14/conference-20f23ce6323363b18eef9f51/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-258"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_258.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1lia1pb7G8MeS_BgmpGSYcwUwHMNK2Ud2&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c009fd937936ba57e056e0db58cb7c2506f2c06d1a7e68cfe90eeded4797afb4"
paper_digest_api_reader_plan_sha256: "a241a5c67710794a0b2437e06cd95c7909628cb312177ea840f452f86dedd030"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "19516abc5172ae70e905a30de4a49ca110bf23bffe7ef6feae4a1abfaabb0480"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8000753f750c4647f722def8f0778daf083272c2d2628a6f4130072806c80858"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a502d284e4036ad0595c0675906717284c10b19a4e6e3f35402e178525b2e723"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f2d3ca091c3416c261037eef07e687106c9b031f0d4f5795537ca79c9e452c94"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 交响生成如何用和声骨架兼顾规模与可控

> 英文题目：*SymphonyGen: 3D Hierarchical Orchestral Generation with Controllable Harmony Skeleton*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-258`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_258.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1lia1pb7G8MeS_BgmpGSYcwUwHMNK2Ud2&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xuzheng He：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Nan Nan：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Zhilin Wang：University of Science and Technology of China
- Ziyue Kang：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Zhuoru Mo：Shenzhen University
- Ao Li：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Yu Pan：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Xiaobing Li：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Feng Yu：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Xiaohong Guan：Department of AI Music and Music Information Technology, Central Conservatory of Music；Frontier Institute of Science and Technology, and Interdisciplinary Research Center

## 📌 核心摘要

**问题与瓶颈：** 管弦乐符号生成需同时维持长时段和声进行与密集多音轨配器，现有单阶段序列建模把整曲压成扁平词元流，解码状态随长度膨胀且缺少类似短谱草稿的中间可编辑层，难以兼顾可扩展性与可操控性。训练数据本身噪声较大，模型易产生与目标清晰音响相悖的无意失谐。本文架构本身定位为风格无关，但通过数据、奖励与超参数面向当代电影感配乐，输入为可由用户书写、解析或模型生成的节拍量化骨架，输出为多音轨符号乐谱。

**核心思路与方法架构：** 主干为级联 Transformer 编码器与解码器，分别处理小节 B、音轨 T 与事件 E 三个维度，和声骨架在小节特征拼接与事件上下文注意两处注入条件。骨架是每拍即四分音符处活跃音高的短谱式轮廓，用于刻画和声进行与详细声部布局，前向分四阶段完成分层编码、小节规划、音轨解码与事件局部解码，训练总损失为 L = 0.05Lmeta + 0.5Lharm + Lmusic，骨架生成另用独立一维解码器。记谱采用压缩 REMI，推理为离线整曲生成并固定 120 BPM。效率基准在 B = T = E = 32 下报告缓存状态约为扁平一维的约 17 分之一，但朴素补齐至每小节 32 轨时训练耗时约为匹配二维模型的约 2.5 倍，作者提出紧凑打包事件编解码再展开以保留二维效率。

**关键实验与核心代价：** 在每系统 200 个样本的客观评测中，本文失谐厌恶取样 (1, 10) 配置在失谐指标 Dnn 上为 .236±.161，低于最强可比基线 NotaGen 的 .381±.245。在同一 200 样本评测中，该配置在旋律进行指标 Mov 上为 .300±.132，高于 NotaGen 的 .225±.153，表明谐波清晰度提升未牺牲旋律活力。同一取样 (0, 0) 下强化学习将 Dnn 从 .777±.443 降至 .402±.309，而活跃轨数 Trk 从 15.35±6.89 大幅降至 6.04±1.66 构成主要代价，作者因此选定 (1, 10) 进入主观测试，(5, 20) 虽 Dnn 更低至 .159±.112 但被报告失真机械。作曲听测收集 237 次评价，本文方法在八列中七列平均最高，普通听众在质量、连贯、偏好上领先并报告显著性，音乐背景组均未达显著，编曲听测 102 次评价中四维度数值上高于 METEOR 但均未达显著，复合奖励后 Trk 回调至 7.78 ± 2.08。

**适用边界与深读导览：** 结论成立依赖 5 首游戏电影配乐参考集、MuseScore 3 合成后评价链路、32 小节窗口与骨架密度筛选，未覆盖多风格参考、声部进行约束、匹配二维主干对照、共享骨架下多样性度量与作曲辅助工具评估。失谐厌恶被作者明确为风格先验而非通用标准，其对数据集摘录的超越归因未分离各机制贡献。深读可围绕三维效率增益是否被信息瓶颈抵消、骨架分析精度与失谐权重人工设定之间的相互作用，以及单一风格奖励是否收窄配器多样性展开核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/symphonygen/symphonygen> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 交响生成的两难：声部越多越难指挥

交响写作同时要求长线曲式与密集多声部配器，模型既要记住跨声部的进行，又要维持不断演化的和声景观。现有符号模型常把整首乐曲压成一条扁平序列来建模，这种单级做法在管弦乐密度下扩展性差，也跳过了职业流程中的中间决策，例如先写短谱草稿再配器。原文把这一缺口称为复杂性与可控性失衡。

输入可以看作三类控制。第一类是高层属性，如风格、数值特征、和弦标记或文本描述，作用在乐句、小节或声部层级。第二类是逐音符照抄的内容，如主旋律引领的伴奏生成。第三类是中间草图，本文的和声骨架属于这一类。它不要求存在一条可唱的旋律，而是给出每拍活跃音高的短谱轮廓，用户在 MIDI 键盘上弹几个和弦即可勾勒。

另一瓶颈是数据质量。在宽泛 MIDI 数据上训练的模型会继承噪声，频繁产生不协和音，与目标的听觉清晰度相悖。原文指出数据集自身的不协和统计偏高，因此需要在训练后与推理期分别加入约束。面向当代影视配乐的风格取向也是通过数据、奖励与超参共同限定的，结构本身则与风格无关。

从执行顺序看，模型先以规则分析从总谱提取和声骨架用于训练，推理时骨架可由用户书写、从现存音乐分析或由独立解码器生成，再经小节、声部、事件 3 级级联解码展开为总谱。训练后以跨模态听觉奖励精炼风格取向，推理期再参照骨架压制意外不协和，两者分工不同，不可互换。

对入门读者而言，关键是区分 2 个方向。训练时间方向是从完整总谱反推骨架再学习重建，属于教师驱动的拟合。推理反向采样则是先有骨架再逐层生成总谱，属于条件驱动的展开。前者关心拟合精度，后者关心可编辑性与听感，评价时不能混为一谈。前者以重建误差为优化目标，后者以可控展开与听感清晰为取舍依据。

### 总览：骨架、总谱、奖励与采样的闭环

下图把全系统画成一个闭环，读懂箭头颜色即可抓住训练与推理的分工。绿色虚线表示推理，蓝色实线表示训练，深色实线表示两者共用。左上绿框给出骨架的 3 种来源，左下蓝框给出声学奖励的来源，中间是骨架到完整总谱的展开，右上是推理期的音高修正。

[![原论文 Figure 1：Overview of the SymphonyGen system.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-1.png)

*论文图 1：系统总览：和声骨架三种来源、完整总谱生成、避不协和采样与声学奖励优化的流向关系（原论文 Figure 1）。*

图中左上绿框并列 3 种骨架来源。用户手写指直接弹奏或填写的和弦轮廓，从已有音乐分析指用规则从 MIDI 提取的骨架，模型生成指由独立一维解码器采样的骨架。三者都汇入中央的和声骨架谱例，该谱例以钢琴式多行记谱展示每拍的纵向音高。中央深色箭头表示骨架向下展开为完整总谱，下方总谱示例包含 F 调圆号、小提琴、中提琴、大提琴与低音提琴等多个声部。

左下蓝框解释训练后优化。参考影视音乐先经 CLaMP 3 音频编码器得到嵌入，再与生成乐曲合成后嵌入求余弦相似度，作为声学奖励。该奖励通过分组相对策略优化回传给生成器，图中蓝色箭头从奖励指向完整总谱。右上虚线表示避不协和采样在推理期作用于总谱生成，根据骨架区分和弦音与非和弦音并压低易冲突音高的对数几率。

这一设计的代价与前提很直白。好处是在每一结构层级都留出干预点，用户改骨架即可改走向。代价是骨架质量决定上限，若骨架本身存在错误进行，后续配器再丰富也难以挽回。听测中有人评价和声奇怪或混乱，原文将其归因于骨架生成误差，这与闭环结构是一致的。

### 三维分层：小节、声部、事件如何分工

#### 编码与解码的四阶段分工

核心思想是把 \(B\) 个小节、\(T\) 个声部、\(E\) 个事件三轴分开处理，而不是拼成长度为 \(B \times T \times E\) 的长序列。第一阶段做编码，和声事件经事件编码器池化为和声小节特征，音乐事件叠加元数据嵌入后经同一事件编码器得到声部特征，再经声部编码器池化为音乐小节特征。第二阶段先把两类小节特征沿小节轴拼接后送入小节解码器，再拆回各自上下文，并向下传播至声部解码器。

下图展示四个阶段的张量形状与损失落点，是理解端到端数据流的关键，建议对照形状箭头阅读。图中右上还给出声部与上一小节对应关系的索引图，用于并行训练。

[![原论文 Figure 2：Model architecture. The four phases are trained jointly with the total loss L = 0.05Lmeta +…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-2.png)

*论文图 2：四阶段分层结构：编码、大小节与声部解码、和声与音乐事件解码及元数据与声部映射（原论文 Figure 2）。*

图中第一行标注形状变化。和声分支从 \([Batch, B, E_{harm}]\) 池化为 \([Batch, B, D]\)，音乐分支从 \([Batch, B, T, E]\) 先得到 \([Batch, B, T, D]\) 再池化为 \([Batch, B, D]\)。第二行小节解码器输出小节长度预测并计入元数据损失，声部解码器输出声部编号与乐器并计入元数据损失。第三、四行分别沿事件轴解码和声事件与音乐事件，对应和声损失与音乐损失，总损失为 \(L\) 等于 0.05 倍元数据损失加 0.5 倍和声损失加音乐损失。

#### 复杂度与内存的取舍

下表比较 4 种展平方式的渐近复杂度，教学价值在于看清分层省在哪里、贵在哪里。表头三列分别为结构、注意力开销与解码状态，行按 3 维、两种二维与一维排列。

| Architecture | Attention Cost | Decode State |
| --- | --- | --- |
| 3D [B, T, E] | O(BTE2 + BT 2 + B2) | O(B + T + E)† |
| 2D [BT, E] | O(BTE2 + B2T 2) | O(BT + E) |
| 2D [B, TE] | O(BT 2E2 + B2) | O(B + TE) |
| 1D [BTE] | O(B2T 2E2) | O(BTE) |

表中三维结构 \([B, T, E]\) 的注意力开销为 \(O(BTE^{2} + BT^{2} + B^{2})\)，解码状态为 \(O(B + T + E)\) 并附加 \(O(TE)\) 跨注意力缓存。一维扁平 \([BTE]\) 的注意力开销为 \(O(B^{2}T^{2}E^{2})\)，解码状态为 \(O(BTE)\)。在 \(B\)、\(T\)、\(E\) 均为 32 的受控基准中，三维解码缓存状态约为一维的十七分之一，且差距随乐曲变长继续拉大。但多数小节活跃声部少于 32，朴素补齐至 32 声部会使训练时间约为匹配二维模型的 2.5 倍，原文提出在事件编解码器紧凑打包小节与声部轴来缓解。

#### 双流跨注意力与检索融合之分

音乐事件解码器采用双流跨注意力。奇数层注意当前小节的和声事件上下文，偶数层通过辅助索引图取回同一乐器编号在上一小节的隐状态。受控对比中双流比任一单流验证损失降低约 30%，说明两者都缓解了分层瓶颈。这里要区分检索与融合。检索指按声部编号找到上一小节对应声部的动作，融合指把和声上下文与历史隐状态加权写入当前事件表示的动作。前者解决对齐，后者解决表达，两者缺一都会抬高损失。

### 压缩编码、分组优化与推理期避不协和

#### 从音符到标记的压缩规则

编码采用压缩版 REMI，含音高、位置、时值、序列结束与新连奏五类标记，网格为 32 分音符量化，并省略每小节默认的下拍位置标记。压缩有两招，左半为音符分组，右半为连奏融合。下图用具体音高展示压缩前后标记序列的变化，适合按原文算一步。

[![原论文 Figure 3：Tokenization compression scheme.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dd466b57c366/figure-3.png)

*论文图 3：压缩编码示意：同位置音符分组共享标记与首尾相接音符的连奏融合规则（原论文 Figure 3）。*

图左展示同位置同组合的共享。位置 0 同时出现 C4 与 D4 且时值均为 1，压缩前需为每个音符各写位置、音高与时值，压缩后只保留一个位置标记与一个时值标记，后接两个音高标记，位置 2 的 C4 与 D4 同理。图右展示首尾相接的合并。D4 从位置 4 持续至位置 5，C4 紧接其后，压缩前需写出位置 5 的新位置标记，压缩后用连奏标记替代时值加位置的组合，记为在位置 4 后接 D4、连奏 1、C4、连奏 1。原文报告在 \(B\)、\(T\)、\(E\) 为 32 且和声每小节 64 事件时，97% 的音乐小节声部对与 98% 的和声小节可装入限长，朴素编码则需将 \(E\) 翻倍才能覆盖连续十六分音符奔句。

#### 奖励学习与采样修正的分工

预训练后用分组相对策略优化精调。每轮采样 \(K\) 为 16 条骨架，每条骨架采样 \(G\) 为 32 首配器，在组内归一化奖励得到优势值，相当于比较同一提纲的不同配器版本。奖励是生成乐曲经 MuseScore 3 合成后，用 CLaMP 3 音频编码器按 5 秒窗口平均池化嵌入，再与参考音频集质心求余弦相似度。参考集目前仅为单一风格的少量曲目，这是风格单一化的前提。

推理期避不协和采样不更新参数，只调整音高对数几率。方法先用对称不协和矩阵 \(W\) 描述音程冲突程度，小二度权重为 1.0，三全音为 0.95，纯五度为 0.1，并可用低音区展宽约束调制。再按骨架把当前活跃音分为和弦音向量 \(H_{t}\) 与非和弦音向量 \(N_{t}\)，计算两类冲突得分，解码时减去每个候选音高将引入的不协和量并重归一化，保持总概率质量不变。实际取值为 \(\lambda_{hn}\) 为 1 与 \(\lambda_{nn}\) 为 10，top-p 为 0.99，温度为 1.0， tempo 为恒定 120 BPM。训练时间方向学习分布形状，反向采样则按规则压低冲突，两者分别对应参数更新与即时修正。

骨架分析本身分两步。先按每拍音级分布与任意三和弦或七和弦模板求余弦相似度选和弦，再用动态规划在不引入新的大二度或小二度约束下纳入尽可能多的扩展音，并拉伸至拍界形成骨架。在 DCML 和声标注语料上音级精确率为 84.9% 与召回率为 89.0%，说明骨架近似还原和声进行与密集 voicing。推理用骨架需经密度小于每拍 3 音、重复率大于 25% 或对数几率异常等过滤，保留比较符原意，通过者剪枝为纯模板和弦。

### 评测说了什么：清晰度提升与密度的代价

#### 评测协议与公平性前提

客观评测对每个系统生成 200 个样本，报告 CLaMP 相似度、两类不协和度、平均活跃声部数、骨架精确率与召回率、旋律进行与旋律装饰等指标。不协和度越低越好，CLaMP 越高表示越接近所选影视风格参考集，声部数反映配器密度。精确率与召回率度量输入骨架与从生成结果重新分析出的骨架之间的音高重合，旋律进行关注相邻小节主导时值的变化频率，旋律装饰统计同声部内长音之前的经过音，两者在目标风格范围内用于检验是否保留了足够的旋律活力。

主观试验分为作曲与改编两轮。第一轮针对 24 条模型生成的骨架各生成一首，骨架经过终止式筛选，要求在 32 小节内至少包含 4 次属到主方向的终止进行且首和弦为大三或小三和弦，以模拟用户挑选具有调性收束感的草稿。第二轮针对验证集随机抽取的 10 条骨架各生成一首。参与者至少评价 3 段匿名音频，按 5 分量表从整体质量、音乐连贯、配器丰富与偏好四个维度打分。

比较条件并非完全匹配。SymphonyNet 与 METEOR 因需要输入 MIDI 引子或隐编码而采用官方演示片段，NotaGen 选用最接近当代风格的浪漫派标签并搭配勃拉姆斯或德沃夏克管弦组合，再截取 32 小节且声部数多于 6 个的窗口，步长为 16 小节。因此结果属于指示性对照而非严格对齐试验。表中均值加减标准差反映样本间波动，并非按音符平均，声部更多不会自动推高得分。表中 \(p\) 值为最优与次优之间双侧学生 \(t\) 检验的结果，不能理解为全表联合显著。

#### 作曲轮：总体领先但非全胜

下表列出作曲轮主观结果，左侧 4 列为普通听众评分，右侧 4 列为有音乐背景听众评分。行分别为数据集选段、SymphonyNet、NotaGen 与本文模型，末行为最优与次优之间差异的 \(p\) 值。每格为该组听众在该维度上的均值加减标准差，分母为该组听众的评价次数，而非声部数或音符数。

|  | Quality | Coherence | Richness | Preference | Quality | Coherence | Richness | Preference |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dataset | 3.73 ± 0.91 | 3.63 ± 0.85 | 3.70 ± 0.99 | 3.30 ± 1.12 | 3.53 ± 1.12 | 3.82 ± 0.81 | 3.59 ± 1.00 | 3.24 ± 0.97 |
| SymphonyNet | 3.34 ± 0.97 | 3.09 ± 1.18 | 3.42 ± 1.09 | 2.82 ± 1.10 | 3.27 ± 1.03 | 3.13 ± 0.83 | 3.20 ± 0.94 | 3.00 ± 1.11 |
| NotaGen | 3.23 ± 1.06 | 3.43 ± 1.20 | 3.11 ± 1.11 | 2.80 ± 1.28 | 3.23 ± 1.01 | 3.46 ± 1.20 | 3.31 ± 1.03 | 2.85 ± 0.99 |
| Ours | 3.84 ± 0.91 | 3.95 ± 0.84 | 3.50 ± 0.94 | 3.55 ± 0.97 | 3.43 ± 0.86 | 3.43 ± 0.90 | 3.37 ± 0.72 | 3.10 ± 0.80 |
| p-value | 0.015 | 0.013 | 0.723 | 0.001 | 0.569 | 0.932 | 0.830 | 0.736 |

在普通听众组，本文模型在整体质量 3.84 ± 0.91、音乐连贯 3.95±0.84 与偏好 3.55±0.97 上高于数据集选段的 3.73 ± 0.91、3.63±0.85 与 3.30 ± 1.12，也高于 SymphonyNet 与 NotaGen 的对应得分，差异的 \(p\) 值分别为 0.015、0.013 与 0.001，达到显著。这一侧的例外是配器丰富度，数据集选段 3.70±0.99 高于本文模型 3.50 ± 0.94，\(p\) 值为 0.723，说明密度与质感仍有差距。

在有音乐背景听众组，需要区分数据集选段与模型之间的比较。与数据集选段对照，本文模型四项均略低，例如质量 3.43±0.86 对照 3.53 ± 1.12，连贯 3.43±0.90 对照 3.82 ± 0.81，丰富 3.37±0.72 对照 3.59 ± 1.00，偏好 3.10±0.80 对照 3.24 ± 0.97。在三个模型之间，本文模型在质量、丰富与偏好上为数值最高，例外是连贯维度 NotaGen 3.46±1.20 略高于本文模型 3.43 ± 0.90。四项 \(p\) 值分别为 0.569、0.932、0.830 与 0.736，均未达到显著，组间差距明显收窄。

本轮共收集 237 次评价，来自 32 位参与者，其中 10 位有音乐背景。原文将普通听众侧的提升归于骨架筛选、避不协和采样与奖励学习的组合，但未分离各自贡献，此处不作单项归因。有经验听众对和声张力更宽容且更关注结构意图，这可能是显著性消失的原因之一。

#### 改编轮与客观趋势的代价

下表列出改编轮结果，评价者均为有音乐背景听众。行分别为数据集选段、METEOR 与本文模型，列为整体质量、音乐连贯、配器丰富与偏好四个维度。每格同样为均值加减标准差，末行为最优与次优之间差异的 \(p\) 值。该轮用于检验在加入声部数奖励并启用低音区衰减后，模型配器是否接近专用改编模型。

|  | Quality | Coherence | Richness | Preference |
| --- | --- | --- | --- | --- |
| Dataset | 3.32 ± 1.01 | 3.56 ± 0.89 | 3.50 ± 1.08 | 3.06 ± 1.04 |
| METEOR | 2.67 ± 1.02 | 3.15 ± 1.16 | 2.62 ± 0.89 | 2.45 ± 1.12 |
| Ours | 3.09 ± 1.14 | 3.38 ± 1.16 | 3.00 ± 1.15 | 2.74 ± 1.19 |
| p-value | 0.116 | 0.405 | 0.131 | 0.324 |

在同一划分与同一指标下，本文模型质量 3.09±1.14 对照 METEOR 2.67 ± 1.02，连贯 3.38±1.16 对照 3.15 ± 1.16，丰富 3.00±1.15 对照 2.62 ± 0.89，偏好 2.74±1.19 对照 2.45 ± 1.12，四项均高于对照模型，但 \(p\) 值分别为 0.116、0.405、0.131 与 0.324，均未达到显著。本轮共收集 102 次评价，来自 17 位参与者，样本量有限是解释显著性时的重要前提。数据集选段在本轮四项上仍高于两个模型，说明真实管弦乐选段仍具优势。

客观侧原文报告奖励学习使不协和度接近减半，同时旋律进行略升而旋律装饰保持稳定，说明和声清晰度提升并未损害旋律活力，主要代价是平均活跃声部数明显下降。为此第二轮在奖励中加入声部数项并启用随音区变化的衰减以保持低音清晰，声部数回升至 7.78 ± 2.08。避不协和采样进一步压低不协和并保持 CLaMP 相似度，调节强度在 \(\lambda_{hn}\) 为 1 且 \(\lambda_{nn}\) 为 10 附近达到峰值，增至 5 与 20 时输出趋于呆板机械，因此主观试验采用 1 与 10 的组合。参与者仍偶有和声奇异或声部过满的反馈，原文认为可能源于骨架生成误差与手动奖励塑形的过满风险。

### 边界、未验证项与复现前提

方法的风格取向高度依赖单一参考集。目前仅用少量游戏影视音乐求质心做奖励，换风格需重建参考集并重新精调，否则声学奖励会把生成拉回影视质感。骨架生成器暂不产出扩展音，通过者剪枝为纯模板和弦，且未加入声部进行约束，错误进行会直接污染配器。避不协和的权重为手工设定，低音区衰减在第一轮未启用，跨调制效果未经系统消融。

#### 骨架筛选与奖励执行的边界

奖励执行过程进一步解释了风格锁定。每一首生成片段先合成音频，再按 5 秒窗口平均池化求嵌入，最后与参考集质心求余弦相似度作为奖励。参考集目前仅含 5 首游戏影视配乐，同一骨架的多个配器在组内归一化比较优劣，奖励只认贴近该质心的音响，换曲风必须另建参考集，否则难以摆脱原有影视质感。

骨架草稿的筛选同样具体。独立单维解码器先写出候选骨架，再剔除每拍少于 3 个音符的稀疏草稿与重复率高于 25% 的草稿，以及对数概率异常者。通过者会被剪枝为纯模板和弦，扩展音暂不由该解码器产出。这一安排把和声进行错误后移，若草稿进行不佳，后续配器难以纠正。

#### 压制强度与工程复现的权衡

不协和压制与内存代价各有明确分工。不协和矩阵以听感曲线手工定权，小二度取 1.0，三全音取 0.95，纯五度仅取 0.1，低音区衰减按宽音程要求调节矩阵以保低声部清晰，推理时按骨架区分和弦音与非和弦音并扣减相应音高对数几率，归一化后保持总概率不变。在 \(B\)、\(T\)、\(E\) 均为 32 的对照下，三维解码缓存远小于扁平序列，但若每小节朴素补齐至 32 声部，训练时间约为匹配二维方案的 2.5 倍，需以紧凑打包与解包来兼顾。

未验证的部署条件较多。原文明确列出未来工作，包括带声部进行约束的骨架生成、多风格参考集、与匹配二维主干的对比、跨注意力消融、共享骨架下的多样性度量，以及作为创作辅助工具的创造力支持指数评估。这意味着当前结论不支持即插即用的多风格生成，也不回答同一骨架能产出多少有效差异版本。演示片段多为 8 小节或 30 秒至 2 分钟，与 32 小节生成窗口不完全对齐，跨长度泛化仍待检验。

工程选型上需权衡内存与训练组织成本。三维解码状态小利于长曲推理，但朴素补齐声部轴会抬高训练时间，需要紧凑打包与解包逻辑。若声部数长期偏小，可考虑在奖励中加入声部数项，但会带来过满与低音浑浊，需配合音区相关衰减。采样系数超过 1 与 10 后听感机械，实际使用应从该点向下微调，而非继续增大压制强度。

复现前提以原文与仓库为准。训练与评测数据来自公开符号数据集与音频参考，模型意图是协助作曲而非替代作者，输出可能与已有作品相似需自行核验。论文中给出的仓库链接尚无法确认是否已公开维护，权重提供情况与运行方式尚无法确认，需以原文与仓库页面说明为准，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号序列为主，未披露音频采样率；事件网格为 32 分音符量化， tempo 为恒定 120 BPM，和声骨架按每拍量化， harmony 每小节上限 64 事件。
- **训练与评测数据**：SymphonyNet 数据集，含 728 首古典与 45,632 首当代 MIDI 文件，按 90% 训练与 10% 验证划分；奖励参考集为 5 首游戏影视音乐音轨。
- **算力与训练耗时**：预训练使用 4 张 NVIDIA H800 GPU 训练 1 天；GRPO 优化在单张 GPU 上进行至奖励平稳，骨架生成器为独立 12 层解码器。
- **核心超参数与配置**：主体 33 层 512 维 124M 参数，骨架解码器 12 层 768 维 87M 参数；AdamW 学习率 1×10-4 余弦退火，GRPO 学习率 4×10-5，K 为 16，G 为 32，总损失权重为 0.05、0.5、1.0。
- **推理速度与部署开销**：推理采用 top-p 为 0.99 与温度为 1.0，避不协和系数为 1 与 10，按数据集乐器音域屏蔽越界音高，未披露 RTF 与显存数值。
- **开源产物与协议状态**：论文给出第三方镜像的仓库链接，本次检查显示链接当前可用，但来源标注为第三方提及，未确认为作者官方资源，权重与演示页状态以原文链接为准。
- **附录与补充材料要点**：所给材料未见附录，参考文献与致谢之外未提供补充超参或证明细节，实现细节以正文与仓库说明为准。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：失谐厌恶取样(1,10)配置 Dnn 为 0.236±0.161 低于 NotaGen 的 0.381±0.245 且 Mov 为 0.300±0.132 高于其 0.225±0.153。

- 核心优势：和声骨架分析在 DCML 语料达音级精确率 84.9% 与召回率 89.0% 且 B=T=E=32 下缓存状态约为扁平一维约 17 分之一。

- 核心优势：作曲听测收集 237 次评价八列中七列平均最高且普通听众质量连贯偏好 p 值为 0.015、0.013、0.001 达显著。

- 主要短板：强化后 Dhn 从 0.589±0.065 升至 0.726±0.044 且 CLaMP 从 0.074±0.072 持续回落至 0.009±0.016 与保持相似度表述不一致。

- 主要短板：基线比较仅为指示性而非完全匹配且归因未分离各机制贡献并缺匹配二维主干对照与完整跨注意力消融。

- 主要短板：编曲听测四维度 p 值为 0.116、0.405、0.131、0.324 均未达显著且音乐背景组作曲四列 p 值均不显著限制外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
