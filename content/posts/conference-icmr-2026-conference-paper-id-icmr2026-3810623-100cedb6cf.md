---
title: "Event-Based Token Sequences for Audio-Conditioned Music-Game Level Modeling"
date: 2026-12-14
draft: false
description: "针对帧网格难以表达拍空间事件关系的问题，本文提出交替拍偏移与玩法事件的词元序列到序列建模，在事件级 F1↑ 上超越帧级对照，而代价是词汇与物理约束覆盖不足及音频贡献需经严格归一化才能确认。"
tags: ["游戏音频", "自回归模型", "多模态学习", "音乐", "音乐生成"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "事件词元如何把音乐映射为可玩关卡序列"
paper_digest_original_title: "Event-Based Token Sequences for Audio-Conditioned Music-Game Level Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810623"
paper_digest_workbench_source_sha256: "4ac2435cba827421bca037529c5a68231bcfd4cfab2d3d1a83b05b9171b5c548"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810623"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.09095v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对帧网格难以表达拍空间事件关系的问题，本文提出交替拍偏移与玩法事件的词元序列到序列建模，在事件级 F1↑ 上超越帧级对照，而代价是词汇与物理约束覆盖不足及音频贡献需经严格归一化才能确认。"
paper_digest_reader_sections: [{"heading":"音乐游戏关卡为何需要事件级拍空间表达","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多模态序列到序列流程：从游戏素材到监督词元与训练前向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"拍偏移与玩法词元：词汇、相对时间与交替序列构造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"编码器、元数据融合与自回归解码：训练目标与推理终止","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"事件级评测与音频贡献：难度分层、编码器对照与生成实例","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、失效模式与复现前提：退化解剖与未验证条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan"],"name":"Ke Zhang"},{"affiliations":["Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan"],"name":"Chu-Hsuan Hsueh"},{"affiliations":["Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan"],"name":"Kokolo Ikeda"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"221a8a0010be76958980040535293edbdc2e3244e3214f0210df6c94c06626d6","url":"/audio-research-portal/client/papers/2026-12-14/conference-100cedb6cfb580ee16107344/citation.bib"},"citation.json":{"sha256":"bbd8c4f9a6f6202ebb7037ddebcc9a1d55c1faf730c6fa142c5a91a307f5b718","url":"/audio-research-portal/client/papers/2026-12-14/conference-100cedb6cfb580ee16107344/citation.json"},"citation.ris":{"sha256":"6c24b1741f7667be1f1f163113ae94c9e337614bfa94567f3c49de999b731d34","url":"/audio-research-portal/client/papers/2026-12-14/conference-100cedb6cfb580ee16107344/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c127e9f73d4a61d971cc44c4887eb8c2d26040d47e3303b596e4a24351487dd9","url":"/audio-research-portal/client/papers/2026-12-14/conference-100cedb6cfb580ee16107344/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810623"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810623"
paper_digest_conference_doi: "10.1145/3805622.3810623"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810623"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.09095v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "fae884e2c38c9d05f1b5b5522dd9c47237d1790e92fdd621e7727d13ecf0ca9f"
paper_digest_api_reader_plan_sha256: "2c6b46ff52ed86e76e6abad06348b761251690852bbfe405a69f8eda28cbc383"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5bec95a147808897ae82636486dcd2161098cd2dee93df37d71d16bc71565373"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e5aa42d7a806a6fe10e3afdc383d4cbb9d2ce2790539ba546cec3b6c705d455f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ee06cb763c405cb02df9ae159847be341e6ca26af7143594c273de65f99b16cb"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3779143a2ab5b72961ec41c20c8aeb6f86f892fbd9d7465d9297b35e5e15e03e"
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
paper_digest_tags_concepts: [{"facet":"application","id":"application.games","label":"游戏音频"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 事件词元如何把音乐映射为可玩关卡序列

> 英文题目：*Event-Based Token Sequences for Audio-Conditioned Music-Game Level Modeling*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810623`
> DOI：`10.1145/3805622.3810623`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810623) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.09095v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **应用**：[游戏音频](/audio-research-portal/papers/?concept=application.games)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.7/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Ke Zhang：Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan
- Chu-Hsuan Hsueh：Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan
- Kokolo Ikeda：Japan Advanced Institute of Science and Technology, Nomi, Ishikawa, Japan

## 📌 核心摘要

**问题与瓶颈：** 音乐游戏谱面建模的输入是音乐音频片段与 BPM、技能评分和难度档等元数据，输出是玩家可直接交互的定时游戏事件序列。主流帧级路线把时间切为均匀网格并逐帧分类或检测起点，使单个游戏事件隐含分布在多帧中，事件间相对时序与长程结构只能从稠密帧预测间接推断，难以显式表达拍相对偏移与乐句级规律。这种表示错位导致多分类动作词汇下起点检测尚可但事件重建困难，是拍空间创作实践与模型表示之间的根本矛盾。

**核心思路与方法架构：** 本文保留音频加元数据条件，改动是将目标从逐帧标签改为拍空间中交替出现的游戏事件词元与拍偏移词元序列，并用自回归 Transformer 直接建模该序列。拍偏移词元编码相邻事件间拍推进量的离散符号，游戏事件词元编码 tap、hold、slide、double 与 break 共 5 类动作语义，两者交替构成可确定性还原时刻与类型的线性表示。沿一条固定 80 beat 谱面片段看，原始拍对齐描述先被解析为有序事件及其拍位置，再在相邻事件间插入拍偏移词元，声学表示经预训练音频编码器得到并作为交叉注意力记忆，全局元数据向量广播拼接到每一帧。解码器为 12 层 Transformer，隐维度为 768，前馈维度为 2048，每层 8 个注意力头，最大序列长为 1 024 词元，音频编码器与解码器及元数据嵌入从首步起联合优化而不冻结，推理时自回归生成并累加拍偏移直至覆盖输入总拍长后强制终止。该设计把事件到事件的时序关系作为一等建模对象，直击帧级隐式表示的根因。

**关键实验与核心代价：** 在 maimai 摘录级评测与 1/8 beat 时间容差下，Beginner 子组事件级 F1 为 Ours 的 0.651，高于 GeneLive! 的 0.392，亦高于 DDC 的 0.337。同一 Beginner 子组诊断性帧级起点 F1 为 Ours 的 0.819，高于 GeneLive! 的 0.784，原文未说明恰好等于 1/8 beat 时是否计为命中。全难度平均事件级 F1 为 Ours 的 0.527，高于 zero-audio 的 0.266，音频贡献分数 ACS 为 0.58，换用 MERT 编码器时回落至 0.502，Whisper 以约 20–25 ms 帧分辨率优于 MERT 的约 40–50 ms。方法代价在于全量联合训练与自回归解码，训练采用教师强制交叉熵与 0.05 标签平滑，Adam 基学习率为 4 × 10−5 且预热 800 步，每批至多 4 096 个目标词元并训练 40–80 轮，推理用贪心或束宽为 5 的束搜索，退化诊断中 Whisper 全量模型的极端密度率为 2.1%，低于 zero-audio 的 5.9%，循环坍缩率为 0.4%，低于 zero-audio 的 4.3%。

**适用边界与深读导览：** 结论仅在 maimai 触屏游戏、剔除 lane 与空间坐标的第一阶段多分类设定及单 canonical BPM 假设下成立，高 BPM 下物理冲突与高难度复合交互欠表示等失效仍存在，原文未披露 GPU、显存或 RTF 实测口径。深读应聚焦音频提供局部对齐而元数据主导结构倾向的分工假设，核查 ACS 以教师强制为经验上界的归一化设计与拍偏移累加误差如何影响长间隔相位。该线索串联表示选择、编码器分辨率消融与退化率，共同界定词元级自回归在节奏游戏中的有效边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 音乐游戏关卡为何需要事件级拍空间表达

音乐游戏关卡建模要求把连续音频信号转换为离散可交互事件序列。输入为一段音频摘录 \(a\) 及其关卡元数据 \(m\)，其中 \(m\) 包含 BPM、技能评分与难度档，输出为对应乐段的事件序列 \(y\)。理想关卡既要实现局部精确对拍，又要保持乐句与难度设计下的长程组织。这一任务因此成为检验音乐线索如何映射为结构化事件的实用场景，核心在于时间表示与序列建模形式的选择。为使训练与推理计算可行，模型在音频摘录与对应关卡片段上操作，切分在拍空间执行且每段覆盖全局一致的拍数。BPM 给出拍空间的全局基准，技能评分刻画连续技术负荷，难度档区分同一首乐曲的不同版本风格，两者作为相互独立的条件信号。

主流帧级做法把时间切为均匀网格，在每一帧做分类或起始点检测，有时辅以拍同步引导。这种做法把玩法事件打散为跨越多帧的隐式模式，事件到事件的时值关系、相对拍偏移与长程规律无法直接建模，只能从稠密帧预测中间接推断。网格上还会出现大量空符号，乐句一致性与难度分档下的受控变化难以保持，时值稍有偏差就需要平滑与峰值检测等启发式后处理来补救。即使以拍信息做辅助引导，事件到事件的相对关系仍未被显式表达。

本文把条件分布写作 \(p(y|x,m)\)，其中 \(x\) 为声学表示，\(y\) 为事件序列，并按自回归分解为 \(p(y|x,m)=\prod_{i=1}^{N}p(y_{i}|y_{\lt i},x,m)\) 的连乘形式。每个 \(y_{i}\) 为离散词元，\(N\) 为序列长度，\(y_{\lt i}\) 表示此前全部词元。与帧级网格不同，序列交替使用拍偏移词元与玩法事件词元，直接在拍空间表达事件间隔。累加拍偏移即可确定事件拍位置，避免了把拍位置换算为帧序号带来的有损转换。其中声学表示经由音频特征抽取得到，可写作 \(x = f_{audio}(a)\) 的形式，目标是在给定声学与元数据下刻画事件序列的条件分布。

#### 事件词表与拍空间时值

事件表示在抽象层定义，实例化面向触控类玩法。词汇除填充、起始、结束与未知等特殊词元外，包含点按、长按、滑动、双押与重音共 5 类玩法事件。长按以开始与结束配对表达持续时间，重叠长按不设显式对象编号，重建时按最近未匹配开始与当前结束配对，数据集中未见无法配对的情形。位置通道如键位或坐标被有意略去，只建模事件是否出现及其符号类型，与两阶段做法中的第一阶段相对应。该集合粗而具表达力，足以支撑目标重建场景，又避免细粒度手势变体带来的词表膨胀。

时值推进完全在拍空间表达。设当前拍位置为 \(b\)，每个拍偏移词元 \(k\) 使指针前进 \(\Delta b=k/U\)，其中每拍划分为 \(U=8\) 个单位。拍偏移词元直接编码事件到事件的间隔，避免在稠密网格上用长串空符号填充间隙，也避免把拍位置换算为帧序号带来的有损转换。词元序列在原理上交替出现拍偏移与玩法事件，累加拍偏移即可确定事件拍位置，再按解码规则放置事件类型。相对帧级做法，该表示以事件为中心，经事件到事件关系表达推进，在拍空间保留音乐时值语义，并以规则映射直接得到事件，无需额外平滑或峰值检测。

表示构建按 3 步完成。先把拍对齐描述解读为拍空间中的有序事件及其相对位置，再以拍偏移词元编码相邻事件的时间推进并以事件词元编码语义，最后交错排列为适于自回归建模的线性序列。该过程只是从有序事件到监督词元的确定性映射，不定义新的文件格式或预处理规则。

#### 音频线索与序列先验的分工

另一难点在于区分音频与非音频线索的贡献。元数据与自回归先验本身已能解释密度与风格倾向，若只看原始分数差，很难把音频带来的局部对拍收益分离出来。为此本文在固定评测流程下做音频打乱与教师强制对照，并引入音频贡献分数做归一化。后续评测统一在事件级进行，以 \(1/8\) 拍容差判定时间命中，再比较类型是否正确，从而把时间对准与类型判定的要求同时纳入同一抽象。音频主要提供局部时间对准线索，元数据则主导高层结构倾向，两者在固定流程下的相对贡献需经对照分离。

### 多模态序列到序列流程：从游戏素材到监督词元与训练前向

整体流程分为确定性数据准备与训练阶段前向两大部分。前者从商用游戏关卡包出发，解析拍空间原始描述、抽取 BPM 与难度等全局条件并关联音频轨道，派生出监督用词元序列。后者用预训练音频编码器抽取声学特征，与元数据向量融合后送入自回归 Transformer 解码器，建模 \(p(y_{t}|y_{\lt t},x,m)\)。

下图左侧为数据准备分支如何得到监督目标与条件，右侧为训练前向中声学特征、元数据向量与词元序列如何汇合，箭头区分了确定性派生与模型前向两种走向，阅读时可先看左侧 3 路输出再看右侧如何被解码器使用。

[![原论文 Figure 2：Overview of the proposed pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-2.png)

*论文图 2：两阶段流程总览：左侧确定性准备派生监督序列，右侧训练前向融合音频与元数据并自回归解码（原论文 Figure 2）。*

图中左侧把游戏素材分为 3 路，原始关卡描述向上派生为关卡词元序列，元数据与音频分别向右输送。右侧预训练音频编码器把 \(a\) 映射为 \(x=f_{audio}(a)\)，再与元数据 \(m\) 融合为逐帧扩展特征，送入解码器做词元预测 \(y=(y_{1},y_{2},…,y_{n})\)。此处检索仅指从素材包中取回音频轨道，融合则指把全局元数据向量广播拼接到每一编码帧，两者发生在不同阶段。解码器不做显式拍与帧对齐，而是经由交叉注意力在约 50 Hz 的帧序列上自由选取声学证据。

训练阶段采用教师强制，即每一步都以真实历史词元为条件计算交叉熵，而推理阶段则必须用自身已生成词元逐步外推。这种训练时间方向与推理采样方向的不一致会带来暴露偏差，也是后文用教师强制参考分数做归一化的原因。词元类型在图中以颜色区分，包含特殊词元、玩法事件词元与拍偏移词元，元数据图例则对应 BPM、难度档与技能评分三部分。

### 拍偏移与玩法词元：词汇、相对时间与交替序列构造

词汇在触屏节奏游戏实例化下包含 5 类玩法事件，分别为点按、长按的开始与结束成对事件、滑动、同时双押与重音事件，另有填充、起始、结束与未知等特殊词元。长按不设对象编号，重建时按最近未匹配的开始与当前结束配对，数据集中未观察到无法配对的开始事件。车道或坐标等位置属性被有意排除，只做发生与符号类型的第一阶段多分类问题。

时间推进完全在拍空间定义。当前拍位置记为 \(b\)，每个拍偏移词元 \(k\) 使指针前进 \(Δb=k/U\)，其中 \(U=8\)，即 8 个拍偏移等于 1 拍。这种事件到事件的相对编码避免了稠密网格上的长串空符号，也保留了与社区谱面书写一致的音乐时值语义。原则上序列交替出现两类词元，但训练时不强制交替，以免给序列模型施加硬性结构约束。

下图用一个具体谱面片段演示 3 步转换，顶部的原始描述经拍网格展开为中间事件格，再经相对间隔编码为底部交替词元，可对照颜色与箭头理解时值如何被压缩表达。

[![原论文 Figure 1：Illustration of the proposed event-based representation construction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-1.png)

*论文图 1：事件表示构造示意：拍网格事件经相对拍偏移转换为交替的玩法与拍偏移词元（原论文 Figure 1）。*

图中顶部原始描述形如 4、6 与含长按标记的符号串，经拍网格展开后得到中间一行事件格，标注为点按、长按开始、长按结束与点按。相邻点按之间标注为 \(Beat\_shift\_1\)，下方注明 8 个拍偏移等于 1 拍。底部词元按顺序给出点按、拍偏移 1、点按、拍偏移 2、长按开始、拍偏移 3、长按结束、拍偏移 1 与点按，完整保留了事件语义与相对时值。解码时只需累加拍偏移并在对应拍位置放置事件，即可无损还原为事件级符号描述。

### 编码器、元数据融合与自回归解码：训练目标与推理终止

音频编码器在不同实验中分别采用 Whisper-base 或 MERT，按第 4.2 节的设定均输出约 50 Hz 的帧级声学表示，对应步长为 20 ms 至 25 ms，不再做池化、卷积预网络或时域下采样。记编码输出为 \(h=(h_{1},\ldots,h_{T})\)，其中每帧 \(h_{t}\) 属于 \(R^{d_{model}}\)，直接作为解码器交叉注意力的键与值。解码器通过交叉注意力访问上述帧表示，不强制显式对齐拍与帧，\(T\) 随 80 拍摘录的实际时长变化，BPM 越高则绝对时长越短。第 5.4 节在比较编码器时进一步指出，Whisper 的有效时间粒度约为 20 ms 至 25 ms 每帧，而 MERT 约为 40 ms 至 50 ms 每帧，两者为事件放置提供的时间线索精细程度不同。

元数据提供全局结构线索，并沿用社区创作中以全局拍速为时间基准的做法。BPM 给出拍空间的统一标尺，乐段内事件间隔均以拍偏移表达，局部变速仍折算到该标尺下的整数或简单分数偏移。技能评分是连续量，刻画整段技术负荷，难度档共设 5 个离散等级，区分同一首乐曲的不同版本风格，难度越高写法往往越繁复。两者含义互补，分别经独立通道进入模型，避免把负荷高低与风格繁简混为单一条件。数据准备阶段从整包关卡资产出发，解析拍对齐原始描述得到有序事件，再确定性转换为监督词元，同时抽取上述元数据并关联音频摘录，全部训练样本经同一确定性流程构造。

数据准备与模型前向分属两个阶段。前者从整包关卡资产解析拍对齐描述并确定性转换为监督词元，同时抽取元数据并关联音频摘录。后者以音频编码器抽取声学特征为 \(x = f_{audio}(a)\) 的形式，在给定元数据下经自回归解码器建模 \(p(y_{t}|y_{\lt t},x,m)\)，训练阶段使用教师强制，推理阶段沿时间正向逐词元生成。融合属于向每一帧拼接全局向量的操作，而非从外部取回内容，两者分工不同。

#### 融合方式与解码器训练

融合采用广播拼接而非前置词元。标量 BPM 与技能评分各经独立可学习线性映射得到 \(b_{emb}\) 与 \(d_{emb}\)，难度档经专用嵌入得到 \(t_{emb}\)，三者拼接为 \(m_{enc}=[b_{emb};d_{emb};t_{emb}]\)。该向量被复制到全部 \(T\) 个时刻，形成 \(h^{\prime}_{t}=[h_{t};m_{enc}]\)，其中 \(t=1,\ldots,T\)。这种做法把拍速、难度与风格等全局信息附加到每一声学帧，解码器输入端不再另加元数据词元，条件通路与训练阶段前向流程保持一致。

解码器为 12 层 Transformer，隐维度为 768，前馈维度为 2048，每层 8 头，使用可学习位置嵌入、因果自注意力与多头交叉注意力。训练以标准教师强制交叉熵为目标，标签平滑为 0.05，解码器相关丢弃率均为 0，仅以 0.2 的元数据与文本丢弃做正则。优化器为 Adam，参数为 0.9 与 0.98，三阶段学习率基值为 \(4\times10^{-5}\)，预热为 800 步，批量上限为 4096 个目标词元，共训练 40 至 80 轮，编码器、解码器与嵌入模块从首步联合优化而不冻结。

#### 推理终止与事件重建

推理沿时间正向逐词元生成，采用贪心或束宽为 5 的束搜索并做长度归一化，遇到结束符 \(\lt /s\gt \) 即停。另有基于时间覆盖的硬终止规则，解码中累计拍偏移并与输入摘录的 80 拍总长比较，一旦超出即强制终止。所得词元序列再经累加拍偏移确定拍位置并放置玩法事件，完成从声学帧经融合特征到离散事件的转换。训练时拍偏移与玩法事件的交替不作硬约束，避免对序列模型施加过强结构限制。长度归一化意在缓解局部最优但全局不一致的输出，硬终止所依据的总拍长由固定拍长切分决定，与训练目标中的教师强制不同，推理方向是自回归向前。

### 事件级评测与音频贡献：难度分层、编码器对照与生成实例

#### 评测协议与主对照

评测在歌曲级划分下进行，1,018 首歌曲对应 4,187 个关卡，按 70、15、15 划分为训练 3,350 个、验证 421 个、测试 416 个关卡，同一歌曲不跨划分，摘录级序列数为 21,595 条、2,808 条、2,669 条。主指标为事件级 F1↑，在 \(1/8\) 拍容差下同时考核事件时间与多分类类型。帧级起始点 F1 仅为诊断指标，帧级对照在平滑后峰值重建前计算二值起始点分数，所提模型则把生成事件光栅化为帧级起始点再比较，两者口径不同。帧级对照被改造为 6 分类并在同一训练划分重训。

下表为主对照结果，包含 5 档难度与平均行，事件列与起始点列需分开解读，换指标或换对照另起比较，不跨量纲相减。

| Difficulty | DDC Event | DDC Onset | GeneLive! Event | GeneLive! Onset | Ours Event | Ours Onset |
| --- | --- | --- | --- | --- | --- | --- |
| Beginner | 0.337 | 0.728 | 0.392 | 0.784 | 0.651 | 0.819 |
| Advanced | 0.274 | 0.692 | 0.324 | 0.722 | 0.575 | 0.728 |
| Expert | 0.231 | 0.664 | 0.275 | 0.696 | 0.526 | 0.774 |
| Master | 0.219 | 0.682 | 0.246 | 0.711 | 0.481 | 0.692 |
| Remaster | 0.187 | 0.652 | 0.215 | 0.687 | 0.457 | 0.580 |
| Average | 0.254 | 0.686 | 0.298 | 0.734 | 0.527 | 0.733 |

表中事件级 F1↑ 一列所提模型全面高于 2 帧级对照。Beginner 行所提模型为 0.651，高于 GeneLive! 的 0.392 与 DDC 的 0.337。Advanced 行为 0.575，高于 0.324 与 0.274。Expert 行为 0.526，高于 0.275 与 0.231。

Master 行为 0.481，高于 0.246 与 0.219。Remaster 行为 0.457，高于 0.215 与 0.187。平均行为 0.527，高于 0.298 与 0.254。起始点诊断列则有例外，Beginner 行所提模型为 0.819，高于 GeneLive! 的 0.784。

Master 行所提模型为 0.692，低于 GeneLive! 的 0.711。Remaster 行所提模型为 0.580，低于 0.687。平均起始点为 0.733，与 GeneLive! 的 0.734 基本持平，略低于对照，说明帧级起始点准确不等于事件级重建准确。

#### 音频贡献分数与编码器对照

为分离音频与元数据先验的贡献，本文定义音频贡献分数为 \(ACS=(S_{true}-S_{shuf})/(S_{forced}-S_{shuf})\)。其中 \(S_{true}\) 为正确音频下自回归解码分数，\(S_{shuf}\) 为评测时跨样本打乱音频后的分数，\(S_{forced}\) 为保留音频与元数据但改用真实历史词元的教师强制参考分数。该参考分数仅为当前模型与流程下的经验上界，用于消除自回归暴露误差，并非理论最大值，也不假设谱面存在唯一正确答案。\(ACS\) 越接近 0，越说明性能主要由非音频因素解释。下表报告序列模型内部变体的事件级分数与该归一化贡献。

| Model | Event F1↑ | ACS↑ |
| --- | --- | --- |
| Whisper (full) | 0.527 | 0.58 |
| Whisper (zero-meta) | 0.498 | 0.67 |
| zero-audio | 0.266 | - |
| MERT encoder | 0.502 | 0.54 |

表中 Whisper 完整模型事件级 F1↑ 为 0.527，\(ACS\)↑ 为 0.58。去除元数据后事件分数为 0.498，\(ACS\)↑ 升至 0.67，原因是可解释时值与密度的非音频线索减少，音频在剩余信号中占比相对上升。零音频条件事件分数降至 0.266，\(ACS\) 记为短横，表示无音频增益可归一化。MERT 编码器事件分数为 0.502，\(ACS\)↑ 为 0.54，低于 Whisper。原文把该差距部分归因于时间分辨率，Whisper 约为 20 ms 至 25 ms 每帧，MERT 约为 40 ms 至 50 ms，在固定 \(1/8\) 拍容差下更细的时值线索有利于事件落点。平均行的含义原文未明确是宏平均还是按样本合并，此处仅按展示的平均行引用，不做额外推断。

#### 生成实例直观对照

下图在相同音频与元数据条件下比较 3 条拍空间事件带，从上到下依次为未参与训练的人工设计片段、所提模型输出与帧级对照输出，横轴为拍空间，绿色为波形背景，符号疏密直接反映事件间隔结构。

[![原论文 Figure 3：Representative generation examples under identical audio and metadata conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/aa6e3d70adcf/figure-3.png)

*论文图 3：同一乐段三条拍空间对照：人工设计、所提模型与帧级对照的事件疏密与时值结构（原论文 Figure 3）。*

图中上条人工设计呈现稀疏点按、双押、短长按与一条较长长按交替出现的乐句感，中条所提模型保留了类似的疏密交替与长按位置，双押与点按的分布更接近上条。下条帧级对照左侧明显稀疏，中右侧出现一簇密集小圆点，长按位置与长度也与上条偏离较大。该直观对照与主表结论一致，事件级建模在保持拍空间事件间隔与类型多样性上更接近人工结构，而帧级起始点尚可的对照仍可能在事件重建后出现密度失配。

### 边界、失效模式与复现前提：退化解剖与未验证条件

退化程度用两项诊断量化，均为越低越好。极端密度以 8 拍为固定窗长统计窗内事件数，窗内事件数大于阈值 \(K = 40\) 的窗所占比例为极端密度率，该阈值取验证集窗事件计数的第 99 百分位，即参考分布下前 1% 最密窗。环塌缩指输出词元序列中出现长度至少 \(L = 16\) 且连续重复至少 \(R = 4\) 次的精确重复模式的片段占比。下表比较完整模型、去元数据模型与零音频模型的退化率。

| Model | Extreme-density (%)↓ | Loop-collapse (%)↓ |
| --- | --- | --- |
| Whisper (full) | 2.1 | 0.4 |
| Whisper (zero-meta) | 3.8 | 1.7 |
| zero-audio | 5.9 | 4.3 |

表中 Whisper (full) 的极端密度百分比↓为 2.1，环塌缩百分比↓为 0.4。Whisper (zero-meta) 的两项升至 3.8 与 1.7。zero-audio 进一步升至 5.9 与 4.3。同一增量不重复归因，此处联合差异表明音频与元数据共同约束了密度与重复结构，缺失音频时模型更易陷入高密度或循环重复。该表只覆盖展示的三行，不涉及未展示的完整表格项，对未列出的配置不做最优断言。

除量化退化外，原文还报告 4 类典型失效。长拍偏移间隔后的过渡段偶发相位漂移，推测与自回归累积误差有关。高难度下整体密度虽随难度上升，但复杂复合交互仍欠代表性，受限于当前 5 类粗词汇的表达上限。高 BPM 下可能出现违背街机人体工学与空间冲突的动作组合，说明纯符号序列未建模物理与空间约束。部分乐段事件与具体乐器瞬态的锚定较弱，难以判断跟随的是哪一音乐声部，这与编码器分辨率影响乐器瞬态跟踪的消融观察一致。

复现前提需区分三件事。数据层面，4,187 个关卡来自商用游戏，仅供学术研究，不再分发可还原原始关卡的数据。原文称提供非可逆示例序列、词汇与拍偏移规则说明及转换与训练代码，但本轮未收到经校验可达的地址。方法层面，位置信息被有意排除，当前只能复现发生与类型预测，无法直接得到完整可玩谱面。评测层面，未见人工听测或可玩性试玩与方差置信区间，延迟、RTF 与显存亦未披露，部署选型时应按 80 拍摘录、1,024 词元上限与束宽为 5 的解码配置重新实测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：编码器帧率约 50 Hz，对应步长 20 ms 至 25 ms，MERT 对照条件约 40 ms 至 50 ms，每段固定 80 拍，拍内单位数 U 为 8，最大序列长度为 1,024 个词元，采样率与声道数原文未披露。
- **训练与评测数据**：1,018 首歌曲共 4,187 个关卡，按歌曲划分为 70、15、15，得到训练 3,350 个、验证 421 个、测试 416 个关卡，进一步切为 80 拍摘录后得到 21,595 条、2,808 条、2,669 条序列，平均每序列 120 至 260 个词元。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，训练批量按目标词元上限 4,096 控制，共训练 40 至 80 轮，具体耗时与显存原文未披露。
- **核心超参数与配置**：解码器为 12 层 Transformer，隐维度 768，前馈维度 2,048，每层 8 头，Adam 参数为 0.9 与 0.98，三阶段学习率基值为 4×10−5，预热 800 步，标签平滑 0.05，解码器丢弃率为 0，元数据与文本丢弃率为 0.2，推理束宽为 5。
- **推理速度与部署开销**：推理采用贪心或束宽为 5 的束搜索并做长度归一化，以累计拍偏移超出输入总拍长强制终止，延迟、RTF 与显存开销原文未披露。
- **开源产物与协议状态**：原文称不再分发音频与原始关卡，仅提供非可逆示例序列、词汇与拍偏移规则说明及转换与训练代码，本轮未收到经校验可达的地址，不认定为当前可用。
- **附录与补充材料要点**：所给材料未见附录，仅见正文与参考文献，复现细节以正文第 5 章实现细节为准。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全难度平均事件级 F1 达 0.527，显著高于 GeneLive!的 0.298 与 DDC 的 0.254，且五个难度子组事件级均胜出。

- 核心优势：Whisper 全量事件 F1 为 0.527 明显高于 zero-audio 的 0.266，ACS 达 0.58，去元数据时升至 0.67，音频贡献可控可量化。

- 核心优势：拍偏移与事件交替线性词元以 U=8 显式编码事件到事件相对时序，支持无峰值检测的确定性还原时刻与类型。

- 主要短板：诊断性平均起点 F1 为 0.733 略低于 GeneLive!的 0.734，Master 的 0.692 与 Remaster 的 0.580 亦落后，故优势仅限事件级主指标。

- 主要短板：结论限于 maimai 单触屏游戏、剔除 lane 与空间坐标的第一阶段多分类设定及单 canonical BPM 假设，高 BPM 物理冲突欠表示。

- 主要短板：原文未披露 GPU、显存或 RTF 实测口径，MERT 落后归因于分辨率未经对照隔离，退化阈值依赖验证集 99 分位且无跨游戏验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
