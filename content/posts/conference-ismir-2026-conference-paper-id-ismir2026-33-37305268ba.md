---
title: "MuScriptor: An Open Model for Multi-Instrument Music Transcription"
date: 2026-12-15
draft: false
description: "多乐器真实混音难以直接转录为音符，MuScriptor 以仅含解码器的变换器结合合成预训练、真实微调与强化学习对齐，在测试集多项分数大幅领先对照，代价是依赖大规模对齐数据与五秒切分及标记表达边界。"
tags: ["Transformer", "可验证奖励强化学习", "音乐", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "合成预训练加真实微调的多乐器转录开放模型"
paper_digest_original_title: "MuScriptor: An Open Model for Multi-Instrument Music Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-33"
paper_digest_workbench_source_sha256: "bfe966bbf6b5eb9d2293092ce9b9feb2c23e5398b6d4e71d0bbed34d904b64f5"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_33.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1IsvYGrhW30oEfAK1mLQSM7PoqsVkSuRQ&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "多乐器真实混音难以直接转录为音符，MuScriptor 以仅含解码器的变换器结合合成预训练、真实微调与强化学习对齐，在测试集多项分数大幅领先对照，代价是依赖大规模对齐数据与五秒切分及标记表达边界。"
paper_digest_reader_sections: [{"heading":"多乐器混音为何难以直接转录为音符","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五秒片段的张量走向与四类数据集构成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三十六类乐器标记与存在条件的跨段一致机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成预训练、真实微调与组内归一化的强化学习后训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实录音上的分数跃升与合成预训练的收益边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模型规模、音频表示与重叠音符的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署缺口与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Kyutai","UMR STMS, IRCAM-CNRS Sorbonne Univ."],"name":"Simon Rouard"},{"affiliations":["Mirelo AI"],"name":"Michael Krause"},{"affiliations":["UMR STMS, IRCAM-CNRS Sorbonne Univ."],"name":"Axel Roebel"},{"affiliations":["Mirelo AI"],"name":"Carl-Johann Simon-Gabriel"},{"affiliations":["Kyutai"],"name":"Alexandre Défossez"}]
paper_digest_abstract_sha256: "2198a0e2b225d2b366f8fada9c9fd93f08bd5d0b1f573c494ea9d24f743e063d"
paper_digest_sidecars: {"citation.bib":{"sha256":"420513472637d12d7c6905ce36ceb7a812a07cd4ecf12f85c4e89c788802753e","url":"/audio-research-portal/client/papers/2026-12-15/conference-37305268bac3afdc25d82bf2/citation.bib"},"citation.json":{"sha256":"901fef86012c9ce2878150f781c74b5818fc246c48d6ac9f378c584924a28261","url":"/audio-research-portal/client/papers/2026-12-15/conference-37305268bac3afdc25d82bf2/citation.json"},"citation.ris":{"sha256":"9fa38a0eca79b3efd61f93c17ef06755824f97b4fc9256d6c079f862c731954f","url":"/audio-research-portal/client/papers/2026-12-15/conference-37305268bac3afdc25d82bf2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8b05556557f986259ac61fb78089593d6b26d528c74865b774f13c4b839675ab","url":"/audio-research-portal/client/papers/2026-12-15/conference-37305268bac3afdc25d82bf2/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-33"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_33.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1IsvYGrhW30oEfAK1mLQSM7PoqsVkSuRQ&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "996b6989c43bc21f64da9163c8d5335484e9ec2ad9d9c1392d0595607073e380"
paper_digest_api_reader_plan_sha256: "70012ac4a9982c0728120fb0384d383fa64eb1bbe82ea52407a8f58661809e13"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1562ab9634676ff8c05af4925f6a878c8029e182cd543bb2f4b4f3450372229c"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f17f2156d46bb18efb5ed185dffa467dd0213af833f7aaaa306fe60ba44906fb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "959cf53dca5a7a5fae9490575daf1270b2646c4d098c61d8e9da10848282e0de"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1d9437b5a1bf043b3623fb123f5293936d6f477cb6610d4ac2e0bfedcea5dc8c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "75ffc2dcd31a82ecc8f5601389150f413712702755c7e8552c8f651fabed5eb4"
paper_digest_publication_view_derivation_sha256: "fcbce15ef60f42ece05af23867259d3961e552be5a24bb0473feee33736b3bfd"
paper_digest_publication_view_article_sha256: "25264e44ffd29df417eb69eb82462f2f2230b6e8427cea429af7f73401095ec2"
---

# 📄 合成预训练加真实微调的多乐器转录开放模型

> 英文题目：*MuScriptor: An Open Model for Multi-Instrument Music Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-33`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_33.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IsvYGrhW30oEfAK1mLQSM7PoqsVkSuRQ&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：模型报告

## 👥 作者与机构

- Simon Rouard：Kyutai；UMR STMS, IRCAM-CNRS Sorbonne Univ.
- Michael Krause：Mirelo AI
- Axel Roebel：UMR STMS, IRCAM-CNRS Sorbonne Univ.
- Carl-Johann Simon-Gabriel：Mirelo AI
- Alexandre Défossez：Kyutai

## 📌 核心摘要

**问题与瓶颈：** 自动音乐转写需把混音音频转为音符级符号表示，本文输出为类 MIDI 事件序列。多乐器真实录音包含宽广音色、频率重叠与失真等效果器音色，单乐器路线难以直接迁移。既有 MT3 类工作用约 1500 小时合成数据加约 250 小时真实录音训练，在合成测试集上尚可，在真实制作音频上退化，作者将其归因于合成 MIDI 与专业制作之间的域偏移。

**核心思路与方法架构：** 本文保留自回归预测离散音符事件的思路，改用简单的解码器专用 Transformer，不做复杂结构改进，把重心放在数据类型与训练阶段上。沿 5 秒样本看，16 kHz 单声道波形经 nFFT 为 2048、跳长为 160 采样的短时傅里叶变换与 512 通道梅尔滤波得到 100 Hz 谱图，投影到隐维度后与全曲乐器集合查表嵌入拼接为前缀条件，解码器输出映射到 36 组的 MT3 标记。训练用教师强制下标准交叉熵，乐器条件以 0.2 概率独立丢弃以兼容有无条件推理，推理用 argmax 解码并可加无分类器引导。强化学习阶段对同一片段采样多条转写并以三项 F 分数组合打分，做组内标准化优势加权更新。

**关键实验与核心代价：** 在内部 DTest 上，1.3B 模型经 DSynth 加 DReal 训练后相对仅 DSynth 训练作者称提升约 20 个百分点，再经 DRL 强化学习后在 αCFG 为 1 时取得 Onset F1 为 60.4、Frame F1 为 73.3、Offset F1 为 49.0、Drums F1 为 50.2、Multi F1 为 48.2，高于 YourMT3+ 的 32.52、45.54、17.79、41.4、21.9。合成预训练在真实数据极少时作用大，在仅用 1% DReal 时 Offset F1 从 9.9 变为 33.4，在用 100% DReal 时从 41.0 变为 42.3。代价方面，无分类器引导使仅合成模型的 Onset F1 从 26.1 变为 34.5，但强化后模型用 αCFG 为 2 相对 αCFG 为 1 未再提升，可省去第二次前向，60M 小模型仍取得 Frame F1 为 65.7。

**适用边界与深读导览：** 结论成立前提是 5 秒分段、36 组乐器划分与评测前去除同乐器同音高重叠短音的口径，现有标记不支持同音同时并发，合唱类精确起止时间仍困难。深读应核查合成仅作预训练而真实微调不可替代的证据、F 分数奖励强化学习对漏检与误检的各自影响，以及全曲乐器条件对跨段稳定性的约束，外部集部分表格抽取存在列错位，本文仅引用正文明确给出的 Dagstuhl ChoirSet 的 Frame F1 对比。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/muscriptor/muscriptor> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多乐器混音为何难以直接转录为音符

#### 转录对象与多乐器难点

自动音乐转录要把混音波形变为 MIDI 等符号表示，输入是连续的单声道波形，输出是音高、起音时刻、结束时刻与乐器类别组成的离散事件序列。单乐器在受控录音上已有较好效果，例如独奏钢琴的起止检测相对稳定。多乐器则需在同一时频区域分离多声部，并应对音色多样、频率重叠与失真等效果器，横跨宽广频谱并保持长时连贯，难度显著上升。

#### 数据稀缺与域偏移

主要瓶颈是带对齐音符标注的真实录音稀缺。以往 MT3 用约 1500 小时合成数据加仅 250 小时真实录音，合成测试集表现尚可，真实录音显著退化。这一落差说明合成 MIDI 与专业制作之间存在域偏移，混音、母带与演奏细节无法被音色库穷举。现有输出往往过于零碎，难以支撑和弦识别、调式分析与生成建模等下游任务。

#### 总体路线与数据构成

本文选择不做复杂结构改动，采用仅含解码器的变换器，把重点放在数据类型与规模上。作者收集 170,000 条真实录音共 11,000 小时以上，另有约 1,450,000 个 MIDI 用于即时合成预训练，再以 300 首人工核验的高质量转录做强化学习后训练。模型支持按乐器存在条件定制输出，推理时可给定全曲乐器集合以稳定跨段预测，也可在无条件下直接解码。

合成侧 MIDI 兼顾公开的拉克 MIDI 与商业渠道，侧重流行与西方古典。即时合成时随机截取片段，在符号层做移调、变速、力度调整与乐器随机化，再从 250 余个音色库中随机选取音色合成，最后对音频做随机失谐。于是同一片段可生成无数种音频实现，显著扩大音色覆盖。

真实侧多经由音频与符号同步获得，对有小节线标注者做小节位置间线性插值，无小节标注者用色度与起音特征做动态时间规整，起音激活函数对规整精度至关重要。作者以规整距离阈值与最大时间拉伸因子过滤劣质配对，即一序列走 8 秒而另一序列至少推进 1 秒，以此剔除错位。乐器分布呈长尾，但 17 个乐器组在至少 5% 曲目中出现。

测试集取自真实数据中 372 首经人工确认的高质量标注，事先从训练中剔除，并按标题相似剔除近似曲目以保证切分干净。合成数据含较多单乐器曲目，但因训练时做乐器随机化而被合成为不同乐器演奏。测试集则聚焦多乐器并存的真实应用场景，活跃乐器数分布更贴近实际混音。

#### 评价尺度与后续线索

评价需区分严格程度。起音 F1 只看音高相同且起音误差在正负 50 ms 内，偏移 F1 另要求结束时间取 50 ms 与 0.2 倍参考时长中较大者作为容差，帧 F1 以 62.5 ms 分辨率比较钢琴卷帘重叠而对时刻更宽容。鼓只看起音，多乐器 F1 另要求乐器正确。后续将看到合成预训练在小数据时增益最大，但仅用合成仍不足，真实微调与后训练不可或缺。

### 五秒片段的张量走向与四类数据集构成

整体流程可概括为分段、谱投影、乐器嵌入拼接、自回归预测与跨段拼接五个环节。模型每次接受 5 秒音频与全曲乐器列表，输出 MT3 风格的离散标记序列。训练分合成预训练、真实微调与强化学习后训练三阶段，推理可选择是否给定乐器条件。谱与乐器的融合是向量拼接，不是检索外部样本，解码是前向自回归，不是反向去噪采样。

以 1 秒为例算一步。原始波形为 16 kHz 单声道，1 秒共 16,000 个采样点。短时傅里叶变换取点数为 2,048，跳长为 160 个采样点，对应帧率为 100 Hz，1 秒得到 100 帧。梅尔滤波器组取 512 个通道，得到 100 行 512 列的谱图。5 秒片段则为 500 行 512 列，投影至变换器隐维度后与乐器嵌入拼接作为前缀条件。隐维度、头数与层数原文未披露，仅给出 60M、100M、300M 与 1.3B 四档参数量。

四类集合分工不同。\(D_{Synth}\) 源自约 1,450,000 个 MIDI，训练时即时合成，每次随机选片段并做移调、变速、力度与乐器随机化，再从 250 余个音色库随机选音色合成并随机失谐，同一片段可生成无限种实现。\(D_{Real}\) 为内部 170,000 条真实录音，超 11,000 小时，经小节线插值与色度加起音特征动态时间规整对齐，并以规整距离与最大伸缩过滤，8 秒内一侧前进 8 秒而另一侧至少前进 1 秒，否则丢弃。\(D_{RL}\) 为 300 首人工核验子集，\(D_{Test}\) 为 372 首高精度曲目并剔除标题近似训练曲。

为理解测试为何强调多乐器场景，需先看每轨活跃乐器数的分布形态。下图按标注统计四个集合的箱线形态，箱体为四分位距，中线为中位数，须线至第 5 与第 95 百分位，菱形为均值，横轴为活跃乐器数。请对照 \(D_{Synth}\)、\(D_{Real}\)、\(D_{RL}\) 与 \(D_{Test}\) 的箱体高低与须线伸展，重点观察测试集是否偏向多乐器密集混音。

[![原论文 Figure 3：Distribution of active instruments per track according to note annotations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5ef90b53a646/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5ef90b53a646/figure-2.png)

*论文图 2：四类数据集每轨活跃乐器数的箱线分布，箱体为四分位距，须线至第 5 与第 95 百分位（原论文 Figure 3）。*

该分布表明训练与测试的乐器密度并不相同。\(D_{Synth}\) 与 \(D_{Real}\) 的箱体位置较低，中位数位于 4 附近，\(D_{RL}\) 与 \(D_{Test}\) 的箱体整体右移，中位数与均值均位于 7 附近，箱体大致覆盖 5 至 9。\(D_{Synth}\) 的右须延伸最远，反映合成可组合出极多乐器的曲目，而 \(D_{Test}\) 须线左右伸展但重心偏向多乐器，说明测试覆盖单乐器至密集混音，但聚焦真实应用中的多乐器场景。

### 三十六类乐器标记与存在条件的跨段一致机制

#### 标记映射与训练目标

标记方案沿用 MT3 做法，将 128 种 MIDI 乐器映射为 36 个子组，遵循 MT3_FULL_PLUS 分类。词汇表包含音高、时间与乐器类别标记，训练目标是对标记序列做教师强制下的交叉熵。同一音高与乐器在同一时刻不允许重叠发音，测试前会删去较短的重叠音符，使理想转录可达 F1 为 1.0，为后续上限分析留下前提。

音频侧以 16 kHz 单声道波形为起点，经短时傅里叶变换转为梅尔谱，变换点数为 2048，跳步为 160 个采样点，对应 100 Hz 帧率，梅尔滤波器组为 512 通道。模型每次读入 5 秒片段，谱投影至隐维度后与乐器嵌入拼接。架构覆盖 60M、100M、300M 与 1.3B 四档，差异在于自注意力头数、堆叠层数与隐维度。

#### 全曲条件与丢弃训练

乐器条件是稳定跨段预测的关键。输入给模型的不是局部 5 秒内发声的乐器，而是整轨存在的集合，经可学习查找表转为嵌入后与谱投影拼接。因此某段条件列表可能包含本段静默的乐器，模型需学会在该段不输出对应音符。训练时每种条件以 0.2 的概率独立丢弃，使模型同时适应给定与不给定两种推理方式。

教师强制的用途是在训练中喂入真实历史以稳定优化，一步运算是给定谱前缀与真实前缀分布预测下一标记并计算交叉熵。训练共进行 1,000,000 步，批量为 64，采用一阶动量系数 0.9 与二阶动量系数 0.95 的自适应优化器，学习率为 \(1e-4\) 并含 2000 步线性预热与余弦衰减。条件丢弃使同一模型兼顾两种推理入口。

#### 前向解码与条件融合

推理执行路径是前向自回归，不是反向采样。训练时按时间顺序输入真实历史标记，推理时以前缀谱加乐器嵌入为条件，逐步做贪心取最大解码。乐器条件在此是向量拼接融合，不是检索外部样本。无分类器引导同时作用于谱与乐器 2 个条件，强度 \(α_{CFG}\) 取 2 时需做两次前向，取 1 即关闭引导。强化学习后模型不再受益于引导，可省去第二次前向。

其用途是放大条件对输出的影响，一步运算是在同一谱前缀下分别计算有条件与无条件分布再按强度外推。训练目标是拟合教师标记的交叉熵，推理方向是沿时间前向逐个生成，两者不可混淆。拼接融合直接改变前缀向量，区别于从外部库中检索样本再混合的做法。

#### 定制作用与数量证据

条件的作用有二，一是定制，例如只转录吉他或弦乐组，二是抑制段间乐器归属抖动。在仅用真实数据训练的模型上，关闭条件与开启条件相比，起音 F1 由 51.6 升至 53.2，帧 F1 由 66.5 升至 68.7，偏移 F1 由 40.1 升至 41.0，鼓 F1 由 40.6 升至 42.5，多乐器 F1 由 38.7 升至 40.5，证明给定全曲乐器集合能提升数量化分数。

### 合成预训练、真实微调与组内归一化的强化学习后训练

优化配置统一而阶段分明。监督阶段用 1,000,000 步，批大小为 64，优化器为 AdamW，一阶系数为 0.9，二阶系数为 0.95，学习率为 0.0001，经 2,000 步线性预热后按余弦衰减。先在 \(D_{Synth}\) 上预训练，再在 \(D_{Real}\) 上微调。参数冻结边界原文未披露各阶段冻结范围，默认全参数更新，未提及冻结编码器或嵌入层。

强化学习后训练在 \(D_{RL}\) 上进行，采用类 GRPO 的策略梯度。每步将模型置为评估模式，对批中每段 5 秒音频以固定温度 \(τ\) 为 0.75 独立采样 \(G\) 为 8 条转录，\(α_{CFG}\) 取 1。奖励为三项音符级 F 分数之和，即起音、帧与偏移之和。随后在同组 8 条输出内标准化得优势，再切回训练模式，以优势加权的平均交叉熵更新。组内均值记为 \(μ_{i}\)，标准差记为 \(σ_{i}\)，常数为 0.00000001，分母为标准差加该常数。

该目标的直觉是组内比较而非绝对分数。同一音频的 8 条采样互为基线，高于均值者优势为正，低于均值者为负，梯度推动高优势序列的对数几率上升。对数几率即模型输出词汇表上的未归一化分数，经温度缩放后做归一化。与完整 GRPO 不同，此处不做重要性比率裁剪，也不加相对冻结参考策略的散度惩罚。批大小为 8，均为 5 秒段，温度等数值原文已给，不按惯例补充。

评价口径需先讲清公平性。所有 F1 均在测试集整体音符或帧计数上计算，不是先按乐器求平均再宏平均，也不是按曲目平均后合并。起音正确要求音高相同且起音误差在 ±50 ms 内，偏移正确另要求预测结束时间落在 max(50 ms，0.2 倍参考时长) 内，其中参考时长记为 \(d_{ref}\)。举例，若参考时长为 500 ms，则容限为 max(50 ms，100 ms)，即 100 ms。帧 F1 以 62.5 ms 分辨率比较钢琴卷帘重叠，对起止时刻更宽容。

### 真实录音上的分数跃升与合成预训练的收益边界

评测默认在 \(D_{Test}\) 上进行，以 1.3B 参数带乐器条件为基准，除非另述条件。五项指标方向均为越高越好，含起音、帧、偏移、鼓与多乐器。外部对照为 YourMT3+ 的多任务多轨版本，其训练集不含本文测试曲，跨域可比。重叠音符已按规则剔除短音，使上限为 1.0，保留时分数显著下滑，后文将量化这一代价。

#### 主阶段递进与引导强度的取舍

主阶段数值递进清晰。YourMT3+ 起音为 32.52，帧为 45.54，偏移为 17.79，鼓为 41.4，多乐器为 21.9。仅用 \(D_{Synth}\) 的 MuScriptor 在引导强度为 2 时起音为 34.5，帧为 48.9，偏移为 16.1，鼓为 21.0，多乐器为 16.2，与对照相当但鼓偏低。加入 \(D_{Real}\) 微调后同强度下起音为 54.4，帧为 69.3，偏移为 42.3，鼓为 43.3，多乐器为 41.6，较合成提升约 20 个百分点。

再经 \(D_{RL}\) 后训练后引导强度为 1 时起音为 60.4，帧为 73.3，偏移为 49.0，鼓为 50.2，多乐器为 48.2，为最佳整体模型。引导强度由 1 切至 2 在合成阶段起音由 26.1 跃至 34.5，在真实阶段亦有提升。强化学习后则无进一步增益，可省去第二次前向而保持分数，节省推理开销并简化部署。

为直观理解三阶段如何减少漏检与误检，需观察同一首测试曲中吉他声部的钢琴卷帘。下图自上而下为 YourMT3+、仅合成、合成加真实、三阶段全量 4 种转录，蓝色为正确检出，绿色为漏检，红色为误检，黑色竖线为评估分段边界，横轴为 5 秒至 30 秒，纵轴为 C2 至 C5。请重点对比 10 秒至 15 秒与 20 秒至 25 秒两段的蓝色密度与红绿残留。

[![原论文 Figure 1：Piano roll for the guitar notes in a song from our test set DTest.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb39069b80c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb39069b80c/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页）。

*论文图 1：同一测试曲吉他声部的钢琴卷帘对比，自上而下由对照逐步过渡至三阶段全量模型的正确与错误分布（原论文 Figure 1）。*

该曲例显示由上至下蓝色正确段渐长，红绿错误渐少。顶部对照在全时段布满红色误检与绿色漏检，中低音区尤为杂乱。仅合成模型在 10 秒至 15 秒出现长条红色误检，高音区绿色漏检成片。加入真实数据后 10 秒至 15 秒转为短促蓝色点状，误检长度明显缩短。底部三阶段全量模型在 10 秒至 25 秒形成连续蓝色线条，仅余零星红绿，与正文所述强化学习减少漏检并提升起音精度一致。

#### 合成预训练随真实数据量的变化

合成预训练的价值随真实数据量变化。横轴为所用 \(D_{Real}\) 比例，含 0%、1%、10%、50% 与 100% 五档，纵轴为 F1 分数，蓝色为带合成预训练，红色为从零训练。正文点名，在仅用 1% 真实数据时，偏移 F1 由 9.9 升至 33.4，增益巨大。在 100% 真实数据时，偏移 F1 由 41 升至 42.3，仍有提升但幅度收窄，说明合成可做起点但不能替代真实。

下图将上述规律拆为五个子图，依次为起音、帧、偏移、鼓与多乐器 F1，图例区分是否带合成预训练。请先看偏移 F1 子图在 1% 处蓝红两点的垂直差距，再看帧 F1 子图在 0% 处蓝色起点 48.9 的位置，最后观察各子图在 50% 至 100% 区间两线收敛的形态，注意鼓 F1 子图在 10% 处的局部接近。

[![原论文 Figure 4：Impact of pre-training on DSynth across different sizes of the fine-tuning set DReal (αCFG = 2).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5ef90b53a646/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5ef90b53a646/figure-3.png)

*论文图 3：五项分数随真实数据比例的变化曲线，蓝色为带合成预训练，红色为从零训练（原论文 Figure 4）。*

五个子图共同表明小数据区蓝色显著在上，大数据区两线靠拢。在偏移 F1 子图中，1% 条件下蓝色为 33.4，红色为 9.9，差距约 23.5 个百分点。在帧 F1 子图中，0% 条件下蓝色起点为 48.9，已接近可用水平。在 100% 条件下，偏移 F1 子图蓝色为 42.3，红色为 41，多乐器 F1 子图蓝色为 41.6，红色为 40.5，蓝色仍保持微弱领先。鼓 F1 子图在 10% 后两线几乎重合，说明鼓点对合成依赖较弱。

#### 跨风格泛化与合唱难点

跨域对照选用未见于双方训练集的公开集。Dagstuhl ChoirSet 上帧 F1 由对照的 51.0 升至 MuScriptor 的 80.7，提升显著，但起音与偏移仍偏低，正文指出合唱类标注的起止时刻本身难以精确。在 RWC 系列流行与爵士等子集上多项领先，例如爵士子集起音由 52.9 升至 59.4，帧由 57.2 升至 62.7。Bach10 上对照起音 66.0 高于 MuScriptor 的 43.1，构成未胜出项，说明特定重奏编制仍具挑战。全程以客观分数为准，未用人工听测或神经代理替代。

### 模型规模、音频表示与重叠音符的代价

消融在统一条件下隔离单一因素。规模对比均仅用 \(D_{Real}\) 训练且引导强度为 2，覆盖 60M 至 1.3B 四档。表示对比均用 300M 规模与相同训练推理配置，仅替换输入表示。重叠音符对比固定为三阶段全量 1.3B 与引导强度为 1，仅切换测试是否保留重叠短音。多因素同变时只报联合差异，不重复归因。

#### 规模扩展的单调性与边际递减

下表呈现四档规模在五项 F1 上的同步变化，均为 F1 分数，方向为越高越好，列为起音、帧、偏移、鼓与多乐器。训练条件统一为仅用真实数据且引导强度为 2，规模覆盖 60M 至 1.3B。请对照参数量增大时各项是否单调上升，并注意最小模型的帧分数是否已具实用性。

| Model | y Onset | Real Frame | CFG F1 Score (↑) Offset | Drums | Multi |
| --- | --- | --- | --- | --- | --- |
| MuScriptor (60M) | 47.7 | 65.7 | 35.3 | 39.8 | 35.2 |
| MuScriptor (100M) | 51.2 | 67.2 | 38.7 | 41.5 | 38.2 |
| MuScriptor (300M) | 52.4 | 68.0 | 40.3 | 42.0 | 39.7 |
| MuScriptor (1.3B) | 53.2 | 68.7 | 41.0 | 42.5 | 40.5 |

表中可见随规模增大五项同步提升。60M 起音为 47.7，帧为 65.7，偏移为 35.3，鼓为 39.8，多乐器为 35.2。1.3B 起音为 53.2，帧为 68.7，偏移为 41.0，鼓为 42.5，多乐器为 40.5。经逐格核对同列四行，1.3B 在五列均为最高，但 60M 至 300M 增益大于 300M 至 1.3B，呈现边际递减。即使最小模型帧达 65.7，仍具低资源部署价值。

#### 表示选择与重叠表达的边界

音频表示对比显示贴近信号特性的梅尔谱最优。梅尔谱默认起音为 52.4，帧为 68.0，偏移为 40.3，鼓为 42.0，多乐器为 39.7。幅度常数 Q 变换在相同 100 Hz 帧率与每倍频程 3 个 bins 共 252 bins 时起音为 51.7，帧为 67.5，偏移为 39.8，鼓为 37.2，多乐器为 38.2，略低。Encodec 以 50 Hz 输入时起音仅 39.7，MERT 以 75 Hz 输入时鼓达 43.1 反超梅尔，但整体仍低。

重叠音符代价显著。若保留同音高同乐器重叠短音，三阶段全量 1.3B 在引导强度为 1 时起音由 60.4 降至 51.8，偏移由 49.0 降至 41.9，多乐器由 48.2 降至 42.0，降幅约 7 至 9 个百分点，证明此类重叠在实践中频发，现有标记无法表达，需设计新方案。

### 假设边界、部署缺口与复现前提

标记与切分假设构成硬边界。同一音高乐器不允许同时重叠，测试已删短音以保上限为 1.0，但真实演奏中此类重叠频发，保留时分数显著下滑，说明词汇表是瓶颈。推理以 5 秒为单位切分，全曲乐器列表虽缓解段间抖动，但长时结构与快速推理仍受段长限制，未来需更大窗口与并发表达。

数据与评价边界同样明确。\(D_{Real}\) 经自动对齐加过滤，阈值含规整距离与最大伸缩，8 秒对应 1 秒的硬性条件可能筛掉极端变速曲目。\(D_{RL}\) 仅 300 首，\(D_{Test}\) 仅 372 首，相对 11,000 小时总量占比极小，方差与置信区间原文未报告。跨域合唱集起止精度低，Bach10 起音未胜出，表明特定编制与唱法仍是失效案例，未评测范围含实时流式延迟与噪声环境。

工程选型与开销缺口较大。监督训练用 1,000,000 步与批大小 64，强化学习批大小为 8，每段采样 8 条，温度为 0.75。推理默认贪心取最大解码，引导强度为 2 时需两次前向，强化学习后取 1 可省去一次。原文未披露训练硬件型号数量、总耗时、单条延迟、实时系数与显存，复现时无法预估成本。音频规格已给 16 kHz 单声道、跳长 160、帧率 100 Hz 与梅尔 512 通道，缺失的前瞻与缓存策略不按惯例补充。

开放状态与试听建议需分别核对。原文称公开权重与推理代码并给出链接，所给材料将其标注为第三方提及，不等同于作者资源已确认可用。权重是否提供直接下载、代码是否包含完整环境与脚本、系统是否可直接运行三件事需分别确认，原文未给出完整说明。有演示时建议对照基线试听吉他与鼓的漏误变化，不编造听感或网址。复现应先跑通 60M 小模型验证流程，再扩展至 1.3B。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始波形 16 kHz 单声道，短时傅里叶变换点数 2048，跳长 160 个采样点，帧率 100 Hz，梅尔滤波器组 512 通道，5 秒片段对应 500 帧，帧分数分辨率 62.5 ms，起音容限正负 50 ms，偏移容限取 50 ms 与 0.2 倍参考时长中的较大值
- **训练与评测数据**：合成集约 1,450,000 个 MIDI 即时合成，真实集 170,000 条超 11,000 小时经对齐过滤，强化学习集 300 首人工核验，测试集 372 首已剔除训练重叠，涵盖古典至重金属多风格，17 个乐器组在至少 5% 曲目出现
- **算力与训练耗时**：原文未披露训练所用计算硬件型号数量与训练耗时，仅给出监督 1,000,000 步与强化学习批配置，推理硬件与显存开销未披露
- **核心超参数与配置**：优化器为 AdamW，一阶系数为 0.9，二阶系数为 0.95，学习率为 0.0001，经 2000 步线性预热后余弦衰减，监督批大小为 64，条件丢弃概率为 0.2，引导强度取 2 或 1，强化学习每段采样 8 条，温度为 0.75，批大小为 8，分母常数为 0.00000001
- **推理速度与部署开销**：推理以 5 秒为单位做贪心取最大解码，可选乐器条件，引导强度为 2 时需两次前向，强化学习后取 1 可省去一次，原文未披露延迟、实时系数、吞吐与显存
- **开源产物与协议状态**：原文称公开权重与推理代码并给出链接，所给材料将其标注为第三方提及，未给出权重文件与运行脚本的完整说明，是否可直接运行原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：DTest 上 1.3B 三阶段模型 Onset60.4、Frame73.3、Offset49.0、Drums50.2、Multi48.2 全面高于 YourMT3+的 32.52、45.54、17.79、41.4、21.9。

- 核心优势：合成预训练在 1%DReal 时 Offset 从 9.9 提升至 33.4，乐器条件与 60M 至 1.3B 规模及梅尔对 CQT 神经表示均有隔离对照支撑。

- 核心优势：宣称释放覆盖 60M 至 1.3B 多档权重与推理代码，Dagstuhl ChoirSet Frame80.7 高于 YourMT3+的 51.0 构成跨域证据。

- 主要短板：DTest 与训练同管道同分布仅标题去重，强化仅 300 首有过拟合风险，无统计显著性检验且外部仅单项可核对。

- 主要短板：四档具体层数头数隐维度、总参数划分冻结范围未说明，同步阈值细节与硬件时长缺失影响复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
