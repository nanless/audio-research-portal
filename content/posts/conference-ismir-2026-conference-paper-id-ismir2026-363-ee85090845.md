---
title: "Learning Music Style for Piano Arrangement Through Cross-Modal Bootstrapping"
date: 2026-12-14
draft: false
description: "以冻结双语言模型加查询变换器瓶颈实现风格与内容解耦，封面与迁移评测显示风格连贯提升而分布内内容保持付出代价。"
tags: ["对比学习", "LoRA", "多模态学习", "音乐检索", "符号音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从音频实例学隐式风格再按主歌单编配钢琴"
paper_digest_original_title: "Learning Music Style for Piano Arrangement Through Cross-Modal Bootstrapping"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-363"
paper_digest_workbench_source_sha256: "970aa0216c2d77945704ad4f1408dfd40466d7d23b22dc9cecb61d70fba37832"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_363.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1bdzeYv9paHB4lAZHOvQKCWOGHTXXPCnz&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以冻结双语言模型加查询变换器瓶颈实现风格与内容解耦，封面与迁移评测显示风格连贯提升而分布内内容保持付出代价。"
paper_digest_reader_sections: [{"heading":"隐式风格为何难以用标签描述与分离","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结双语言模型之间的跨模态桥接全貌","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"查询嵌入如何从音频隐状态提炼风格表示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"松对齐数据配对与两阶段训练冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"封面生成、听测与错配迁移的量化结论","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"预训练目标对检索对齐的增量贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Songscription","School of Computing, National University of Singapore"],"name":"Jingwei Zhao"},{"affiliations":["Mohamed bin Zayed University of Artiﬁcial Intelligence (MBZUAI)"],"name":"Gus Xia"},{"affiliations":["Mohamed bin Zayed University of Artiﬁcial Intelligence (MBZUAI)","Courant Institute, New York University"],"name":"Ziyu Wang"},{"affiliations":["School of Computing, National University of Singapore"],"name":"Ye Wang"}]
paper_digest_abstract_sha256: "806f150301c1e14e8d12b3ccd670dc5ffcbc61ba5d49df785032d05fab941b20"
paper_digest_sidecars: {"citation.bib":{"sha256":"55bf91a826683e5109041e4be51b6898fdb4ea922623f2da53212748742f6bd2","url":"/audio-research-portal/client/papers/2026-12-14/conference-ee8509084564956743f0580c/citation.bib"},"citation.json":{"sha256":"5c27f45011d20219ea3b4fb56d37f63045d8f7ddd0e298fad22e85c66a2de163","url":"/audio-research-portal/client/papers/2026-12-14/conference-ee8509084564956743f0580c/citation.json"},"citation.ris":{"sha256":"cf05c7fa413435b180b959065089e89944071debd03797d7ee8d910343164a1c","url":"/audio-research-portal/client/papers/2026-12-14/conference-ee8509084564956743f0580c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"43e25493450c829b1aef44d8ab3089875bda0db6adbc917b206d6551fcab4b1b","url":"/audio-research-portal/client/papers/2026-12-14/conference-ee8509084564956743f0580c/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-363"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_363.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1bdzeYv9paHB4lAZHOvQKCWOGHTXXPCnz&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "37f839cf1797496c9cf03b4148568450f97543a0c1aeb90be8f5b2a1f339b6a6"
paper_digest_api_reader_plan_sha256: "e15030c13c11ede21e86e48ae1b6279481eaaf3c582fad42ec1dc9ab550c6d94"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "da773c1a1e3d21d03ac6b0be218568bbbb11cbbd21b5feabee582a91d2262d1c"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6939661de064b8a05b1b8941a335fe9daa92bfee44011ba2355b37cdb3de5ed9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6172c672e30219a962f10c7a6b068fe1d4d47b1f0e8112b8094bed41d4162657"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "79e5e89edcce49ff44e86864beb9233bb8038946da2f78f476f3f5ec7e7925c2"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从音频实例学隐式风格再按主歌单编配钢琴

> 英文题目：*Learning Music Style for Piano Arrangement Through Cross-Modal Bootstrapping*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-363`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_363.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1bdzeYv9paHB4lAZHOvQKCWOGHTXXPCnz&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jingwei Zhao：Songscription；School of Computing, National University of Singapore
- Gus Xia：Mohamed bin Zayed University of Artiﬁcial Intelligence (MBZUAI)
- Ziyu Wang：Mohamed bin Zayed University of Artiﬁcial Intelligence (MBZUAI)；Courant Institute, New York University
- Ye Wang：School of Computing, National University of Singapore

## 📌 核心摘要

**问题与瓶颈：** 钢琴封面生成要求把音频录音 reinterpret 为符号钢琴演奏，既要弹对内容又要弹对感觉，输入是提供风格的音频范例与提供内容的领谱 MIDI，输出是富有表现力的钢琴 MIDI 演奏。现有转录路线能提取旋律与和弦，却难以捕捉伴奏织体、律动型与力度速度等演奏动态，文本标签如浪漫或爵士又过度简化了可感知的细腻差异。单模态音乐大模型分别擅长音频或符号内容建模，但缺乏跨模态隐式风格控制，且风格与内容在音频中天然耦合，难以直接迁移。

**核心思路与方法架构：** 本文沿用冻结两侧大模型而只经中间瓶颈与适配增量传递条件的思路，保留 MusicGen 音频表示与 MuseCoco 符号生成能力，新增查询变换器与低秩适配条件接口。查询变换器（Querying Transformer，Q-Former）是一种轻量跨模态对齐变换器，作用是从音频隐藏表示中抽取可被符号实现的风格表示。沿单条样本看，10 秒 32 kHz 波形进入冻结的 MusicGen 得到音频隐藏状态，K 个随机初始化查询向量经交叉注意力抽取风格，输出 \(Z \in \mathbb{R}^{K \times 768}\)，再与领谱音符拼接后送入冻结的 MuseCoco 经低秩适配生成包含拍号、速度曲线、音高、时值与力度的编曲序列。第一阶段用松对齐配对抑制逐音符记忆，第二阶段用窗口滑动支持长曲，两侧主干明确冻结，第一阶段训练 Q-Former，第二阶段引入 LoRA，第二阶段 Q-Former 是否继续更新原文未明确说明，推理时仅保留音频流抽取风格。

**关键实验与核心代价：** 在 POP909 分布内封面任务上，内容指标 Melody Chroma Accuracy 以 Ours 的 32.0 ± 0.5% 低于 PCG2 的 39.3 ± 0.6%，构成明确反例，风格指标 Grooving Pattern Coherence 以 Ours 的 79.2 ± 0.5% 数值上高于 PCG2 的 78.4 ± 0.6% 但原文显著性分组字母同为 a，不宜表述为统计显著领先。在 Ballroom 与 GTZAN 分布外 100 首测试上，Tempo Accuracy 以 Ours 的 79.4 ± 1.1% 高于 PCG2 的 57.6 ± 1.5%，MCA 以 17.8 ± 0.3% 对 17.2 ± 0.3% 数值相近且显著性分组同为 a。在 128 候选的音频到 MIDI 检索中，无转调设置下 Ours 的 Acc@1 为 71.4 ± 1.5% 高于 CLaMP 的 3.4 ± 0.4%，平均排序为 2.1 ± 0.1 低于 CLaMP 的 42.5 ± 0.2。风格迁移消融中 Ours 的 MCA 为 28.9 ± 0.5% 高于无第一阶段预训练变体的 25.1 ± 0.5%，主观听测 21 人评价显示相干性与整体音乐性显著占优而自然度与 PCG2 相当，本文未使用 UTMOS 或 DNSMOS 等神经代理指标。主导代价是去掉第一阶段后内容与速度保持明显回落，原文未披露训练与推理的耗时显存或 RTF。

**适用边界与深读导览：** 结论成立依赖于可获得旋律与和弦领谱、目标为钢琴符号编曲且训练集中于流行与钢琴录音，未覆盖无领谱端到端转录、非钢琴声部生成与实时交互部署，有音频演示页可对照试听编曲质感与基线差异。值得深读的线索是松对齐与三目标瓶颈是否真正剥离了音高内容而保留律动力度，以及检索排序与生成条件各自依赖的相似度是否一致。

## 🔗 开源与复现资源

- 论文所列链接：<https://zhaojw1998.github.io/bossa/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

预印本/扩展版链接未在会议页展示；会议版来源见页首官方记录与 PDF。

## 🧭 深度解读

### 隐式风格为何难以用标签描述与分离

#### 隐式风格与双条件任务

音乐风格常被摆动、古典或情绪等文字标签概括，但真实风格藏在具体演奏实例之中，尤其钢琴演奏中的律动形态与力度起伏具有可感知的丰富性，抽象词语往往将其过度简化。乐手学习风格也不是背诵形容词，而是从共享气质的大量实例中吸收共性，这种隐式共性无法被词表穷举，只能通过音乐本身理解。论文聚焦伴奏织体、律动形态与力度速度轮廓，强调其在音频中可直接感知却难以用词穷尽。

本文任务是以双条件生成富有表现力的钢琴 MIDI 编配，内容由主歌单提供旋律与和弦进行，风格由一段参考音频提供。当主歌单与音频相互对齐时对应钢琴封面生成，当两者随机错配时对应跨模态风格迁移，输出均需保留内容正确性并体现参考音频的伴奏织体、律动与速度力度特征。评测因此分为内容保持与风格连贯两面，前者看旋律与和声是否维持，后者看律动、力度轮廓与速度是否贴合参考。

#### 自举瓶颈与松对齐配对

主流路线难以兼顾两者，基于转谱的封面方法先从音频提取旋律和弦再拼成钢琴织体，能保证音高大致正确却丢失如何演奏的细节。纯文字控制的音乐语言模型虽可扩展到数十亿参数，但文字难以表达摇摆感与触键细腻度，直接重训大模型又成本高昂，且风格与内容在波形中高度纠缠，逐音符死记只会学到转谱而非风格。已有工作多止于旋律与和弦抽取，对节奏感与表现细节关注不足，难以实现内容与风格解耦。

为此作者提出跨模态自举思路，冻结大规模音频语言模型 MusicGen 与符号语言模型 MuseCoco，仅训练中间轻量查询变换器作为瓶颈传递风格信息。查询变换器以 \(K\) 个随机初始化查询嵌入经交叉注意力从音频隐状态抽取风格，并经共享自注意力与符号流对齐，测试时仅保留音频流。第一阶段以对比学习对齐听觉风格与符号表达并剥离具体内容，第二阶段以风格嵌入 \(Z\) 与主歌单共同作为条件生成，同一查询器还可独立充当音频到符号的检索器。

为支撑风格抽象而非逐音符转写，训练采用 10 秒音频与 4 小节 MIDI 松对齐配对，在中心附近做正负 1 秒随机偏移并将 MIDI 移调至 12 调，假设风格局部一致。音频为 32 kHz 波形，MIDI 按 12 分音符分辨率量化为事件序列并保留拍号、速度曲线、音高、时值与力度。该设计鼓励模型抽取伴奏织体、律动形态与力度速度轮廓等可符号化表达的共性，而非记忆具体音高对应关系。

两阶段分工进一步落实解耦，第一阶段以对比、匹配与生成三目标协同训练查询器，对比拉近配对而推远非配对，匹配细化对应判断，生成要求从音频线索还原符号编配并以前置主歌单迫使查询器抽取风格而非转写内容。第二阶段将查询器输出与主歌单拼接后输入符号语言模型，并以低秩适配重加权注意力以容纳新增条件，主干保持冻结。公平比较时以 Sheetsage 从音频转写主歌单，使音频成为各方法的唯一输入，长段则以 2 小节步长滑窗延续。

### 冻结双语言模型之间的跨模态桥接全貌

整体流程把风格提取与编配生成解耦为两个阶段，第一阶段完成跨模态表示学习，第二阶段完成条件生成。音频语言模型采用 MusicGen 的隐状态，符号语言模型采用 MuseCoco 的生成能力，两者参数全程冻结，只有查询变换器与少量适配参数参与更新，从而在不重训任一主干的前提下实现音频到符号的编配。

下面示意以一段拉格泰姆歌曲为例的端到端走向，左侧为冻结音频编码，中间为风格瓶颈，右侧为带主歌单条件的符号生成，虚线区分两个阶段的覆盖范围，请对照颜色方块与箭头方向理解信息流向。

[![原论文 Figure 1：A Q-Former module bridges the modality gap between a frozen audio LM and a symbolic music LM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-1.png)

*论文图 1：冻结音频与符号语言模型间以查询变换器传递风格表示的双阶段流程示意（原论文 Figure 1）。*

图中左侧浅蓝波形输入蓝色音频语言模型，右上雪花标记表示冻结，中间米色查询变换器输出一列黄蓝绿红方块即风格表示，上方红色标题点明其作用。右侧蓝色符号语言模型同样冻结，下方粉色主歌单提供内容，上方紫色谱例为拉格泰姆风格的输出编配，底部双向虚线把左半归为跨模态表示学习，右半归为生成建模。

这种设计的实质增量在于把视觉语言领域查询变换器的内容对齐角色扩展为风格对齐角色，保留两个单模态大模型的已有知识，只替换跨模态桥接方式。信号规格上音频为 32 kHz 原始波形，符号包含四分与三分拍号、速度曲线、音高、时值与力度，目标是让风格嵌入携带可被符号实现的伴奏纹理与演奏动态，而非逐音转写。

### 查询嵌入如何从音频隐状态提炼风格表示

查询变换器本体是 24 层变换器编码器，包含音频与符号两条并行模态流。底部左侧为随机初始化的查询嵌入，底部右侧为符号音符记号，左侧流经交叉注意力读取冻结音频语言模型的隐状态，右侧流编码符号序列，2 流经共享自注意力交互，顶部输出属于多行 768 列，行数为查询个数，768 为每条查询的维度。

下图左半展示第一阶段三类目标共用同一变换器但掩码不同，右半展示第二阶段如何拼接风格嵌入与主歌单，请注意自注意力之间的掩码控制虚线与线性映射的位置关系。

[![原论文 Figure 2：Overview of the two-stage framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-2.png)

*论文图 2：第一阶段双流查询变换器与第二阶段条件生成拼接方式的细节展开（原论文 Figure 2）。*

左子图顶部三个色块分别标注对比、匹配与生成目标，风格嵌入经前馈后向上参与对比与匹配，符号流经另一前馈向上参与生成。中间灰色交叉注意力只出现在音频侧，底部虚线连接左右自注意力表示掩码控制，右子图蓝色长条为带低秩适配的符号音乐语言模型，左下风格嵌入经线性层映射后与中部主歌单记号、右下右移后的编配记号共同作为条件，顶部输出新的编配记号。

三目标各配一种自注意力掩码，对比学习用单模态掩码使查询与符号互不可见，相似度取多条查询与起始符嵌入余弦相似度的最大值。匹配任务取消掩码并把每条查询的二分类对数几率平均为最终分数且采用难负例挖掘，生成任务用跨模态因果掩码允许符号侧看见查询但反向不可见，并以特殊解码符替代起始符且在前拼接主歌单，迫使查询抽取风格而非抄写内容，测试时仅保留音频流直接从音频揭示风格。

### 松对齐数据配对与两阶段训练冻结边界

#### 数据配对与符号表示

数据配对为松对齐以抑制死记，每段 10 秒音频与其中心附近 4 小节 MIDI 配对，MIDI 中心允许正负 1 秒随机偏移并随机移调到 12 个调。假设风格在局部保持一致而音符级对应被打散，POP909 提供 909 首华语流行封面及其乐队伴奏音频，PIAST 提供 8,000 首多风格纯钢琴录音与转谱，均按歌曲划分 90% 训练、5% 验证与 5% 测试，符号切分为 4 小节段、2 小节跳步并与 10 秒音频中心对齐。

音频侧为 32 kHz 采样的原始波形，符号侧为按 1/12 拍分辨率化的音符事件序列，涵盖拍号四拍与三拍、速度曲线、音高、时值与力度。冻结的 MusicGen 提供听觉隐状态而不更新，查询变换器只从中汇聚可被符号实现的风格线索，帧率与通道等未披露细节不做推断，主歌单侧提供旋律与和弦记号，两者在符号语言模型输入端拼接。

#### 查询变换器与两阶段分工

查询变换器为处理双并行输入流的变换器编码器，左侧经交叉注意力连接音频语言模型，右侧经共享自注意力编码钢琴编配记号，\(K\) 条随机初始化查询送入左侧以抽取风格并与符号侧对齐。训练时双流共同参与跨模态对齐，测试时仅保留音频流以直接从音频揭示风格，输出为 \(Z\) 风格嵌入，其行数为查询条数、列数为 768 列。

第一阶段以三项互补目标训练查询变换器，对比学习拉近原始配对而推远随机配对，匹配损失在对比之上以二分类捕捉更细的是否对应关系，生成损失要求符号流据风格线索自回归重建编配。三者分别配单模态掩码、无掩码与跨模态因果掩码，解码时以特殊记号替换起始记号并在前拼接主歌单记号，促使查询抽取风格而非转写内容，难负例挖掘用于构造有信息量的负对。

#### 条件生成与推理展开

第二阶段冻结 MuseCoco 本体，仅在每层自注意力插入低秩适配以重加权注意力并接纳新条件格式。条件由两部分拼接而成，一是第一阶段预训练好的查询器从参考音频抽取的风格嵌入经线性层映射，二是定义主题旋律与和弦进行的主歌单，模型据此重建钢琴编配记号，为公平对比所有方法的主歌单均由 Sheetsage 从音频转写得到，使音频成为唯一输入。

推理沿时间正向自回归展开，长曲以滑窗推进，每次前进 2 小节并以此前 2 小节为条件保持连贯。训练时符号记号右移一位作为输入以学习下一记号预测，检索时则不做生成融合，而是以余弦相似度比较音频查询与符号候选的学习表示，均值与标准误在 10 轮独立重复上统计，而非按样本简单合并一次看清，原文未披露延迟、前瞻窗口与实时率。

### 封面生成、听测与错配迁移的量化结论

客观评测分内容保持与风格连贯两类，内容用旋律色度准确率与和弦准确率衡量旋律和声是否维持，风格用律动形态连贯性、力度轮廓连贯性与速度准确率衡量伴奏律动与演奏动态是否贴合参考。其中后两者在 POP909 上对照人工编配，不足时以节拍估计器从音频推断，所有指标均为越高越好，数值以百分比形式报告为均值正负标准误，显著性以 Wilcoxon 符号秩检验加 Bonferroni 校正判定，阈值为 p < 0.05/6，同列上标字母不同表示差异显著，相同则判为无显著差异。

#### 内容与风格的客观口径

下表为封面生成在分布内 POP909 测试集与分布外 Ballroom 与 GTZAN 随机 100 首上的完整结果，覆盖本方法、无预训练变体与 PiCoGen2、Audio-to-MIDI 两类可运行对照，每首测 10 轮独立重复，POP909 得 450 组样本，分布外得 1,000 组样本，请逐列对照上标字母与箭头方向理解优劣。

|  | MCA ↑ | POP909 (In-Distribution) Test Set CA ↑ | POP909 (In-Distribution) Test Set GPC ↑ | POP909 (In-Distribution) Test Set VCC ↑ | TA ↑ | Ballroom/GTZAN MCA ↑ | Ballroom/GTZAN CA ↑ | Ballroom/GTZAN TA ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ours | 32.0±0.5b | 33.3±1.1b | 79.2±0.5a | 76.6±0.5a | 83.6±1.5a | 17.8±0.3a | 16.3±0.4a | 79.4±1.1a |
| PCG2 | 39.3±0.6a | 40.0±0.9a | 78.4±0.6a | 73.2±0.5b | 74.4±2.0c | 17.2±0.3a | 15.5±0.5b | 57.6±1.5c |
| A2M | 15.0±0.3c | 22.4±0.9d | 69.0±0.7b | 68.6±0.8c | 77.8±1.4b | 10.9±0.2b | 14.8±0.5b | - |
| w/o PT | 30.0±0.6b | 28.8±1.0c | 78.6±0.5a | 76.3±0.5a | 68.6±1.9d | 17.2±0.3a | 15.0±0.4b | 74.5±1.3b |

在 POP909 上本方法内容保持为 32.0 正负 0.5 与 33.3 正负 1.1，均带上标 b，低于 PiCoGen2 的 39.3 正负 0.6 与 40.0 正负 0.9，作者归因于依赖 Sheetsage 转写主歌单的误差传播。但在分布外 Ballroom 与 GTZAN 上本方法以 17.8 正负 0.3 与 16.3 正负 0.4 反超，风格侧本方法在 POP909 以 79.2 正负 0.5 与 76.6 正负 0.5 数值居首，其中律动项与 PiCoGen2 同为上标 a，判为无显著差异，并在两测试集均以 83.6 正负 1.5 与 79.4 正负 1.1 在速度准确率上居首，Audio-to-MIDI 多列垫底且分布外速度格以横线表示缺测。

#### 听测设计与主观趋势

下面条形图汇总 21 位不同音乐背景参与者对 6 首 Ballroom 与 GTZAN 多风格曲目的双盲听测，横轴为连贯性、自然度、创造力与音乐性四项 5 分制标准，纵轴 1.0 至 4.0 为平均分，每组四色分别对应本方法与三个对照并带误差线，请关注绿色条在各组的相对高度与误差线是否重叠。

[![原论文 Figure 3：Subjective evaluation on music quality.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/72a6d2632641/figure-3.png)

*论文图 3：四组音乐质量标准的双盲听测平均分与误差线对比（原论文 Figure 3）。*

图中绿色代表本方法的条在连贯性、创造力与音乐性三组高于米色 PiCoGen2、蓝色无预训练变体与红色 Audio-to-MIDI，且在连贯性与音乐性上经 Bonferroni 事后检验确认显著优于全部对照。自然度一组绿色与米色接近且误差线重叠，表现为与当前最优相当，所有四项经重复测量方差分析均存在显著主效应，阈值为 p < 0.05，样本经 Cakewalk TTS-1 音色库渲染为约 40 秒、16 小节音频，每种方法取 3 次生成中最佳者，曲目与样本顺序均随机化。

#### 错配条件下的风格迁移

下表为跨模态风格迁移的客观消融，内容主歌单取自 POP909 测试集，风格音频随机取自 PIAST 测试集，10 轮独立试验共构成 450 个错配对，两行对比完整模型与无第一阶段预训练变体，星号表示经 Friedman 检验差异显著，阈值为 p < 0.05。内容侧对照主歌单，风格侧对照风格参考音频的转谱，五项指标与主表同名，均以百分比形式报告为均值正负标准误，请逐列比较均值与标准误。

|  | MCA | CA | GPC | VCC | TA |
| --- | --- | --- | --- | --- | --- |
| Ours | 28.9 ± 0.5* | 40.0 ± 1.0* | 64.0 ± 1.1 | 62.8 ± 1.1 | 73.8 ± 2.0* |
| w/o PT | 25.1 ± 0.5 | 33.2 ± 1.0 | 62.9 ± 1.3 | 62.0 ± 1.3 | 69.2 ± 2.1 |

完整模型在五列数值均高于无预训练变体，旋律色度准确率为 28.9% 正负 0.5% 带星号对 25.1% 正负 0.5%，和弦准确率为 40.0% 正负 1.0% 带星号对 33.2% 正负 1.0%，速度准确率为 73.8% 正负 2.0% 带星号对 69.2% 正负 2.1%，三者差异显著。律动形态连贯性 64.0% 正负 1.1% 对 62.9% 正负 1.3% 与力度轮廓连贯性 62.8% 正负 1.1% 对 62.0% 正负 1.3% 虽高但未标星号，说明两阶段范式同时改善内容保持与风格贴合，而非仅靠生成多样性取胜。

### 预训练目标对检索对齐的增量贡献

除生成外查询器可独立充当音频到符号检索器，以学习表示间的风格连贯度为音频查询在 128 个符号候选中找对应 MIDI。每轮从 PIAST 与 POP909 各抽 64 对共 128 对并重复 10 轮独立重采样，以首位准确率、Top-5 准确率与平均排序为指标，其中两项准确率均以百分比计，平均排序以名次计，前两者越高越好，后者越低越好，另设随机猜测做合理性校验，并以是否随机移调到 12 个调检验对绝对音高与调性的鲁棒性。

下表为三类预训练目标组合在 PIAST 纯钢琴与 POP909 多乐器伴奏两类库上的检索消融，行分别为仅对比、对比加匹配、对比加匹配加生成，列为两库各自的首位准确率与平均排序，其中首位准确率以百分比计，平均排序以名次计，请对照箭头方向理解增益来源。该对比能隔离匹配与生成损失相对纯对比的增量，避免多因素同变混淆归因。

|  | PIAST Acc@1 ↑ | PIAST Rank ↓ | POP909 Acc@1 ↑ | POP909 Rank ↓ |
| --- | --- | --- | --- | --- |
| C | 96.7 ± 0.3 | 1.8 ± 0.2 | 36.2 ± 1.3 | 5.2 ± 0.3 |
| C+M | 97.2 ± 0.4 | 1.6 ± 0.2 | 40.8 ± 0.9 | 5.0 ± 0.4 |
| C+M+G | 97.1 ± 0.3 | 1.7 ± 0.2 | 44.7 ± 1.4 | 4.7 ± 0.4 |

在 PIAST 上三行首位准确率分别为 96.7% 正负 0.3%、97.2% 正负 0.4% 与 97.1% 正负 0.3%，平均排序为 1.8 正负 0.2、1.6 正负 0.2 与 1.7 正负 0.2，差异微小说明纯对比已足以处理简单钢琴对齐。在更难的 POP909 上首位准确率从 36.2% 正负 1.3% 升至 40.8% 正负 0.9% 再升至 44.7% 正负 1.4%，平均排序从 5.2 正负 0.3 降至 5.0 正负 0.4 再降至 4.7 正负 0.4，匹配与生成损失均带来实质提升，证明三目标对可泛化对齐均重要，且未出现单行包揽全表最优的误读，PIAST 最优在第二行而 POP909 最优在第三行。

正文另述与 CLaMP3 的对照经由文字间接对齐音频与 MIDI，虽显著优于随机猜测但首位准确率仍低，且随机移调使 Top-5 准确率下降约 4 个百分点、平均排序上升约 6 位，推测其对文字常提及的调号敏感而难捕细腻风格。相比之下本方法在移调与非移调设置间差异可忽略，体现对表面属性之外的风格连贯更鲁棒，但该对照数值未在本轮结构化矩阵中完整展示，此处仅转述趋势而不复述具体格值。

### 假设边界、部署代价与复现前提

#### 假设、指标与听测边界

假设边界在于风格局部一致与松对齐有效，若参考音频内风格剧变或跨段跳变，该假设不再成立。对伴奏织体与力度速度轮廓的抽象依赖中心附近配对与正负 1 秒偏移及 12 调移调，意在避免逐音符死记，但在多乐器混杂与织体突变时稳定性仍需另行验证。封面生成依赖 Sheetsage 转写的主歌单，若和弦或旋律音估计错误，误差会传播至最终编配，分布内内容保持落后即为例证，不宜外推为逐段最优。

速度与律动指标部分依赖节拍估计器而非人工标注，听测仅覆盖 6 首分布外曲目与 21 位听众、每人评 3 首，样本以通用音色库渲染为约 40 秒的 16 小节片段，顺序随机，每首配 4 种封面，按 4 项标准以 5 级量表评分，平均用时 12 分钟。风格迁移仅做客观评测而无听测，检索池每次仅 128 首，其中 PIAST 与 POP909 各 64 对，远小于真实曲库规模，取 3 次生成中最佳者参评也与一次生成部署存在差距。

#### 代价与复现前提

工程选型上冻结双主干显著降低训练代价，但推理仍需同时装载音频与符号大模型并做滑窗自回归，原文未披露延迟、实时率与显存。长段以 2 小节步长推进并以前 2 小节为条件延续，虽有助于保持连贯，却带来窗口边界衔接与误差累积风险。16 小节约 40 秒的渲染样本与随机顺序听测也难以覆盖交互式前瞻、流式分块与多乐器参考下的稳定性，选用时应以分布外风格与自有主歌单转写质量为首要复现前提。

客观评测在每一测试曲目上做 10 轮独立生成，分布内取 450 组封面样本，分布外取 1000 组，风格迁移则以 450 对错配组合比较完整模型与无预训练变体。该协议能反映均值与标准误差及显著性判断，却不能替代大曲库检索与长时间聆听，检索每次仅在 128 候选内排序，前 1 与前 5 命中及平均名次的结论不宜直接外推至开放曲库。

复现前提方面训练与评测划分按歌曲分为 90%、5% 与 5%，10 秒与 4 小节配对、12 调移调与正负 1 秒偏移、2 小节步长滑窗等均已交代，但优化器、学习率、批量大小与查询个数等关键超参未披露，代码、权重与数据是否公开亦未说明。论文提及的演示页链接本次检查显示第三方可达但不证明作者已开源，预印本链接亦仅作扩展阅读，需对照演示页试听不同音频参考下的风格差异，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频为 32 kHz 采样的原始波形，每段取 10 秒与 4 小节符号片段中心对齐，符号以 \(1/12\) 拍量化并含拍号速度曲线音高时值与力度，训练附加中心附近正负 1 秒随机偏移与 12 个调随机移调，推理以 2 小节为步长滑窗并以前 2 小节为条件，原文未披露帧率前瞻延迟与实时率。
- **训练与评测数据**：训练使用 POP909 的 909 首流行钢琴改编与其乐队伴奏音频与 PIAST 的 8,000 首多风格钢琴录音与转谱，均按歌曲划分 90% 训练 5% 验证与 5% 测试，符号切分为 4 小节段 2 小节跳步，评测另用无配对符号的 Ballroom 与 GTZAN 共 100 首做分布外测试，风格迁移用 POP909 测试集主歌单搭配 PIAST 测试集音频构成 450 对，检索每次抽 128 对。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号与数量训练步数与耗时，也未说明推理硬件，两个语言模型主干在两阶段均保持冻结，仅训练查询变换器与适配结构。
- **核心超参数与配置**：查询变换器输出为多行 768 列的风格嵌入，堆叠 24 层并以随机初始化查询嵌入经交叉注意力读取音频隐状态，符号流以共享自注意力连接，第二阶段在符号语言模型每层自注意力插入低秩适配，原文未披露优化器学习率批量大小与查询个数的具体取值。
- **推理速度与部署开销**：推理以主歌单与风格嵌入为条件自回归生成钢琴编配记号，长曲以 2 小节推进并以前 2 小节为条件做滑窗采样，主观评测每种方法取 3 次生成中最佳者，原文未披露延迟吞吐显存与参数量。
- **开源产物与协议状态**：原文给出演示页链接与预印本链接，其中演示页链接本次可达，但该链接为第三方提及，不证明作者代码已开源，原文未说明代码权重与数据是否公开与可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：分布外 Tempo Accuracy 以 79.4±1.1% 大幅高于 PCG2 的 57.6±1.5%，VCC 以 76.6±0.5% 高于 73.2±0.5% 且分组字母不同，风格保持优势扎实。

- 核心优势：无转调检索 Acc@1 以 71.4±1.5% 远高于 CLaMP 的 3.4±0.4%，平均排序 2.1±0.1 优于 42.5±0.2，转调前后几乎不变而基线明显退化。

- 核心优势：风格迁移 MCA 以 28.9±0.5% 高于无预训练变体 25.1±0.5% 且达 Friedman 显著，双盲听测相干性与音乐性显著占优。

- 主要短板：POP909 上 MCA 以 32.0±0.5% 低于 PCG2 的 39.3±0.6%，CA 以 33.3±1.1% 低于 40.0±0.9%，构成内容保持明确反例。

- 主要短板：GPC 以 79.2±0.5% 对 78.4±0.6% 数值领先但显著性分组同为 a，不宜表述为显著领先，且两侧主干与数据均不同只能视为联合差异。

- 主要短板：查询个数 K、图注×24 含义、三目标权重、全部训练超参与硬件解码及检索排序用分均未说明，复现信息缺口较大。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
