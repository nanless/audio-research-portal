---
title: "STRAdi: Real-Time Violin Transcription for Score Following"
date: 2026-12-14
draft: false
description: "针对小提琴弱起音、连续音高与长休止带来的转录跟谱困难，本文用全因果转录器把音频变为音符事件再做符号跟踪，在接近离线精度的前提下提升跟谱鲁棒性，代价集中在富有表现力的乐段与装饰音失配上。"
tags: ["CNN", "RNN", "乐谱对齐", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "小提琴实时转录与跟谱：全因果转录器如何支撑符号级跟踪"
paper_digest_original_title: "STRAdi: Real-Time Violin Transcription for Score Following"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-509"
paper_digest_workbench_source_sha256: "ec0e38f40ac1a14fc1a5be456217fdcefd4af8e8a469adc747b77aa8a92fbe07"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_509.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1ZSZO8TyOabiDinPXkCOZIqkQD_XLEr7q&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对小提琴弱起音、连续音高与长休止带来的转录跟谱困难，本文用全因果转录器把音频变为音符事件再做符号跟踪，在接近离线精度的前提下提升跟谱鲁棒性，代价集中在富有表现力的乐段与装饰音失配上。"
paper_digest_reader_sections: [{"heading":"小提琴弱起音与连续音高为何难做实时转录跟谱","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"全因果转录前端与转录后跟踪流程全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒音频的张量流、训练目标与流式执行路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"转录接近离线水平与跟谱鲁棒性提升的证据与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"因果代价来源、基频辅助与静音休止诊断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证部署条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Sein Lee"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Jiyun Park"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "34c457e4181644e6b5cc8300f89f893f61c7b68f55d3931074cbc2365deeb6b7"
paper_digest_sidecars: {"citation.bib":{"sha256":"12b66197c16e907a69b072a4f65ca388a78bebab1b6025697ebbfef80f9fb82b","url":"/audio-research-portal/client/papers/2026-12-14/conference-0ba754c1480e0bff449bb203/citation.bib"},"citation.json":{"sha256":"896cdc811fdf63bf1cb5ac8a0efe05d960560f88bdc26e437afda8ccf18b917d","url":"/audio-research-portal/client/papers/2026-12-14/conference-0ba754c1480e0bff449bb203/citation.json"},"citation.ris":{"sha256":"8072787b99f76956bdcc249bcda34e6c8abd032b5aca373cd8756589e19d5ee9","url":"/audio-research-portal/client/papers/2026-12-14/conference-0ba754c1480e0bff449bb203/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"16095843349f93a431d284a4fb6fbef7a90f8567fc5522b12fb34ebabef4893b","url":"/audio-research-portal/client/papers/2026-12-14/conference-0ba754c1480e0bff449bb203/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-509"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_509.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1ZSZO8TyOabiDinPXkCOZIqkQD_XLEr7q&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "de765ad595db3e162492e3e01fc4c62a37085b5dc13c4236584d6e924ed567c7"
paper_digest_api_reader_plan_sha256: "85328acb1c6f15685d3b3ab7f6fc4a984015ed316c5b9245fa129079d8eb5d9a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5009f24e7ce6f35bad354284743c3d442bfa8c30cdb4168aa79042b061fc0d56"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6226daf872526a77c2bfbcda21016f6e7eff8f6a7a7e1f149a9feaf8c4524ce8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e75c1cdbcf44f62f28d034d00903130dbf5045c5b459921b842a30d166fb68bd"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4d08ad411c55c8ed1e847ba1eeaa97e3af08a6443e9f28034703c0c9e78eb132"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"task","id":"task.score-alignment","label":"乐谱对齐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "RNN"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "d131a543e1e503f7181b0d1f671c09eb148af9c82a9e88fb9c4bda8f48a8b015"
paper_digest_publication_view_derivation_sha256: "de022057c26dd8fb83640fd16a7c29568e2a133e1de3d169b1f136af40234193"
paper_digest_publication_view_article_sha256: "5047898c510c757b6447ed7e26729130bb647b9814a875a337838c785c0197cc"
---

# 📄 小提琴实时转录与跟谱：全因果转录器如何支撑符号级跟踪

> 英文题目：*STRAdi: Real-Time Violin Transcription for Score Following*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-509`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_509.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZSZO8TyOabiDinPXkCOZIqkQD_XLEr7q&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Sein Lee：Graduate School of Culture Technology, KAIST, South Korea
- Jiyun Park：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Graduate School of Culture Technology, KAIST, South Korea

## 📌 核心摘要

**问题与瓶颈：** 小提琴转录需将独奏波形转为离散音符的音高、起音与偏移，乐谱跟随需将演奏实时对齐到乐谱节拍位置。小提琴起音弱且非打击性，频谱包络随演奏技法变化大，揉弦与滑音造成连续音高漂移，使起音与偏移边界模糊。已标注小提琴语料远小于钢琴，既有小提琴模型多为离线处理，无法满足实时练习与自动伴奏需求。基于色度或频谱特征的音频跟随器依赖连续音高线索，在弱起音与小提琴长期休止时失去锚点，残余能量还可能触发错误推进。

**核心思路与方法架构：** 与最接近的 Kong 等人高分辨率钢琴 CRNN 基线相比，STRAdi 保留 4 卷积块加双层门控循环单元主干与起音、偏移、帧多头结构，将速度分支替换为基频显著性分支以刻画连续音高，并将短时傅里叶变换、卷积与循环单元全部改为因果形式。对数梅尔谱指将波形压缩为时频输入的表示，门控循环单元指建模时序依赖的循环结构，基频显著性指估计连续音高分布的辅助输出。输入对数梅尔谱经 4 个独立因果卷积循环网络分别输出 \(T \times 58\) 的起音、偏移、帧预测与 \(T \times 580\) 的 10 音分分辨率基频显著性，帧分支再由独立门控循环单元融合分离后的起音与偏移预测精炼。推理时以单窗音频缓冲与持续循环隐状态保持块间连续，卷积块内以组归一化代替批量相关归一化以稳定流式推理。模型内在延迟为 128 ms，不含分块等待，转录输出的离散音符事件实时送入符号跟随器，从而将对齐解耦为符号匹配而非音频特征匹配。

**关键实验与核心代价：** 在 104 个文件加权平均的总体转录上，在线 STRAdi 的 F1 为 67.3%，自家非因果离线对照为 68.5%，前者略低于后者。在同一总体上，在线 STRAdi 的 F1 为 67.3%，VioPTT 为 67.1%，前者与后者基本持平。在同一总体上，在线 STRAdi 的 F1 为 67.3%，MUSC 为 57.5%，前者高于后者。在 Bach10 子集上，在线 STRAdi 的 F1 为 77.4%，MUSC 为 64.8%，VioPTT 为 69.9%，前者高于后两者，论文同时报告在线模型 URMP 的 F1no 为 94.6%。在 URMP 上以在线动态时间规整跟随器评估时，STRAdi 输入的跟踪率为 85.3%（29/34），音频输入为 23.5%（8/34），前者高于后者。在 KRAISLER 上，STRAdi 输入为 95.0%（57/60），音频输入为 43.3%（26/60），前者高于后者。流式实时系数以处理时间除以演奏时长定义，STRAdi 单独在 GPU（RTX 2080 Ti）上为 0.0323，在 CPU（Apple M5）上为 0.3009，均低于 1，完整管线开销仅小幅增加。因果代价上，将中心短时傅里叶变换放回因果模型会使总体 F1 从 67.3% 变为 62.4%，去掉基频头会变为 66.7%，论文不涉及人工主观听测。

**适用边界与深读导览：** 结论在独奏小提琴隔离音轨与给定混音条件下成立，最具挑战的 KRAISLER 表现最低，颤音等装饰音会因转录出乐谱未显式记录的离散事件而误导符号跟随器。论文未覆盖现场演出实时跟随、其他旋律乐器迁移与 MusicXML 装饰标记融入管线的实测效果，相关讨论属于作者展望而非实测结论。深读可沿休止时无事件如何保持位置、因果上下文取舍与装饰音失配三条线索核查转录抽象何时帮助对齐、何时引入误导。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/seingreen/STRAdi> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pymatchmaker/matchmaker> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小提琴弱起音与连续音高为何难做实时转录跟谱

实时响应演奏的系统需要先听清拉了什么音，再把演奏位置对到乐谱上。前者是自动音乐转录，后者是跟谱。钢琴在这两件事上进展很快，已出现高效实时转录器与符号级跟踪器组合。小提琴同为独奏、室内乐与管弦乐的核心声部，声学上却 demanding 得多，现有小提琴转录模型多为离线处理，尚无可直接用于直播伴奏与跟谱的实时转录器。

为了看清难点，先看一个小提琴片段的三栏对照。上栏是五线谱，中栏是梅尔频谱，下栏是按 MIDI 音高排列的标注音符横条，横轴均为演奏时间且单位为 s，红色虚线标出每次标注起音时刻。这一对照把谱面离散音符与连续声学能量放在同一时间轴上，适合观察起音模糊、谐波拖尾与同音反复在频谱中的表现。

[![原论文 Figure 1：Violin example: score (top), mel-spectrogram (middle), and ground-truth note annotations (bottom).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1612a8a1ff23/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1612a8a1ff23/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：小提琴片段三栏对照：乐谱、梅尔频谱与标注音符按演奏时间对齐，红色虚线标出起音时刻（原论文 Figure 1）。*

中栏频谱里左侧上行音阶的谐波能量呈斜向连续爬升，没有钢琴式竖直起音边沿，右侧同音反复在高频几乎连成一条深色横带，仅靠下方低频能量的明暗起伏才能分辨。下栏标注显示右侧为同一高音的多次重复，起音线仍以红色虚线标出。谱面音符边界清晰而频谱边界模糊的反差，说明仅靠色度或频谱特征做音频跟谱容易在弱起音处失锚，这正是后文转向符号事件的动机。

小提琴还有数据与场景两重困难。已标注的小提琴语料远小于钢琴，训练监督规模受限，揉弦与滑音带来的连续音高变化连专家听辨都觉得起音与偏移模糊。在独奏分声部练习或重奏独立拾音时，还会出现小提琴长时间休止，无音高锚点的静音帧会让音频跟踪器漂移。钢琴侧已用转录后跟踪流程绕开部分失败，即由实时转录器把音频变为音符事件，再交给符号跟踪器做离散匹配。小提琴更需要这条路，但此前缺少完全因果的小提琴实时转录器。

### 全因果转录前端与转录后跟踪流程全景

本文提出 STRAdi，即面向实时对齐的流式转录模型，并在其上搭建转录后跟踪流程。转录侧在 Kong 等人的卷积循环网络基础上做三处因果化改造，跟踪侧把转录输出的音符事件直接送给符号跟踪器，使对齐精度不再直接依赖小提琴音色的连续变化。第一项贡献是严格因果下仍具竞争力的转录精度，第二项贡献是把转录后跟踪扩展到小提琴并在多个符号跟踪器上验证鲁棒性。

下图是理解端到端数据流的关键，建議按从下到上的顺序阅读。底部为波形与对数梅尔频谱，红色竖线标出当前帧，未来采样置灰表示不可见。中部四个虚线框为并行的因果卷积循环网络，右侧四个浅绿框为起音、帧、偏移与基频输出头，帧输出前还有一个精炼循环网络汇合 3 路预测。右下放大部分给出单个因果卷积循环网络的内部串联。

[![原论文 Figure 2：STRAdi architecture. Purple: components modified for causality; green: output heads.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/46c661bc8ab0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/46c661bc8ab0/figure-2.png)

*论文图 2：全因果转录器结构：单向频谱变换与因果卷积循环网络输出起音、帧、偏移与基频（原论文 Figure 2）。*

像素显示底部单向短时傅里叶变换只依赖过去与当前音频样本，每个频谱帧都不偷看未来。左侧对数梅尔频谱送入四个分支，每个分支内部依次经过 4 层卷积块、单向循环网络与全连接加激活。起音、帧与偏移 3 路在精炼循环网络处汇合，基频分支独立输出。这种多头并行加帧精炼的结构，既保留各任务的独立判别，又让帧级持续性判断能利用起音与偏移的分离信息。

跟踪流程比较 3 种输入条件。理论上限输入直接把标注演奏送给跟踪器，绕过转录以分离跟踪器自身性能。音频基线让跟踪器直接消费帧级音频特征，参考乐谱用小提琴音色库渲染。本文条件则把模型音符级输出实时送给跟踪器。跟踪器选两类代表，在线时间规整与外积隐马尔可夫模型，前者音频侧用色度特征，后者音频侧用常数 Q 变换与谱通量，符号侧均用 MIDI 变体并在 Matchmaker 框架中用默认参数运行。

### 一秒音频的张量流、训练目标与流式执行路径

该模型在孔等人提出的循环卷积结构上做因果化改造，只保留过去与当前信息。改造分三处，单向短时傅里叶变换使每帧频谱仅依赖过去与当前采样，因果卷积采用非对称时间填充，双向门控循环单元替换为等容量单向结构并保持 512 个隐单元。三者分别负责频谱输入、局部时序建模与长时递推，若只放开其中一处仍会引入未来信息，因此必须同时因果化才能实现严格流式。为稳定流式推理，卷积块中与批次相关的归一化替换为分组归一化，并用有状态封装在块间保留音频缓冲与全部循环隐状态，避免块边界截断破坏连续性。

#### 输出分支与形状对应

以 1 s 的 16 kHz 小提琴为例，逐模块追踪形状最直观。1 s 共 16000 个采样，跳长为 160 个采样对应每帧 10 ms，因此得到 \(T\) 为 100 帧的对数梅尔频谱，形状为 100 × 229。起音、偏移与帧三个输出形状均为 100 × 58，对应 58 个小提琴音高类别，基频显著性形状为 100 × 580，对应 10 音分分辨率的 580 个基频区间。该划分沿用 MUSC 做法，58 个类别覆盖小提琴音域，580 个区间刻画连续音高变化。

每个输出头拥有独立循环卷积路径，直接接收对数梅尔频谱并给出各自预测。路径内含 4 个卷积块，通道数依次为 48 个、64 个、96 个与 128 个且仅在频率维池化，时间维保持逐帧对应以便后续按帧建模，随后经含层归一化的全连接层、两层单向循环网络与全连接加激活输出。帧输出还经单独循环网络精修，该网络接收帧、起音与偏移拼接，其中起音与偏移均做截断梯度处理。原速度分支被基频显著性分支取代，因小提琴数据缺乏有效力度标注而连续音高变化更需刻画，有助于缓解揉弦与滑音带来的边界模糊。

#### 训练采样与流式阈值

训练只沿时间正向前进，不使用未来反向采样。每次迭代从训练集中随机起点采样 2 段 10 s 片段，变调增强至多 5 个半音后再转梅尔频谱。起音、偏移与帧目标来自音符级标注，基频目标用 CREPE 对全部训练与验证音频估计，共涉及 834 个 MUSC 文件与 465 个 MOSA 文件。损失为 3 路二值交叉熵之和，正样本权重分别为 10、5 与 3 以对抗类别不平衡，再加基频显著性分支。推理时起音、帧与偏移阈值均为 0.5，音符按音高独立提取，从起音开始，当帧活动低于阈值或检测到偏移时结束，允许同时发声，原文未单独说明恰等于阈值时的动作。

流式执行靠有状态封装保证跨块连续。模型内部保留一个短时傅里叶变换窗的音频缓冲，即 2048 个采样对应 128 ms，每个新块到来前先拼接该缓冲再变换，使跨块边界帧连续。所有循环网络隐状态在块间保留，因果卷积用非对称时间填充，归一化用与批无关的分组归一化。综合因果频谱变换与持久隐状态，模型固有延迟为 128 ms，该数字不含输入分块等待。离线对照变体则恢复居中变换、对称卷积与双向循环网络，其余结构相同。

此处需要区分三组易混口径。第一是时间方向，训练与推理均为因果前向，离线变体的双向结构才引入未来信息。第二是检索与融合，本流程先把连续信号抽象为离散音符事件再做符号匹配，而非把音频特征与乐谱特征融合打分。第三是平均口径，转录总分是按文件加权的 104 个文件平均，跟谱精度是把成功跟踪演奏的全部标注起音汇合后再统计，而非先按演奏平均再平均，跟踪成功率则是成功演奏数除以演奏总数。

### 转录接近离线水平与跟谱鲁棒性提升的证据与代价

#### 评测协议与公平性前提

转录用 mir_eval 的音符级准确率、召回率、F1 与忽略偏移的 F1no。判对要求音高在 50 音分以内，起音在 50 ms 以内，偏移在音符时长的 20 % 以内或 50 ms 以内取较大者。跟谱先评鲁棒性再评精度，从第一处标注小提琴起音开始按 10 s 非重叠窗口计算每窗中位绝对拍误差，无标注窗口跳过，若至少两窗中位超过 2.0 拍则判为跟丢，容忍一窗失败。对成功跟踪演奏再统计起音误差均值与标准差，以及 0.5 拍、1.0 拍与 2.0 拍以内的对齐率。数据集难度从易到难为 URMP、Bach10 与 KRAISLER，总分是 104 个文件的加权平均。

转录消融表把严格因果的在线基线与放宽某一处因果的变体放在同一 F1 标尺下，列为 URMP、Bach10、KRAISLER 与总分四列，便于定位因果代价来源。该表数字为百分比，阈值与容差与上段协议一致，适合先看总分再看最难的 KRAISLER 列。

| Model | URMP | Bach10 | F1 KRAISLER | Overall |
| --- | --- | --- | --- | --- |
| Offline | 82.4 | 78.5 | 59.0 | 68.5 |
| Online (baseline) | 82.8 | 77.4 | 56.8 | 67.3 |
| w/ center STFT | 78.9 | 69.2 | 51.9 | 62.4 |
| w/ symmetric conv | 81.4 | 77.5 | 58.3 | 67.7 |
| w/ BiGRU | 84.1 | 75.7 | 57.6 | 68.0 |
| w/o F0 head | 83.3 | 74.3 | 56.0 | 66.7 |

该表显示在线基线总分为 67.3 %，离线对照为 68.5 %，严格因果仅损失 1.2 个百分点。逐个放宽时，居中短时傅里叶变换跌至 62.4 % 且三列全面下降，对称卷积为 67.7 %，双向循环网络为 68.0 % 且距离线对照 0.5 个百分点以内，去掉基频头为 66.7 %。带读者算一步，离线减在线为 68.5 % 减 67.3 % 等于 1.2 个百分点，减法两侧分母同为文件加权总分口径，结果去向为因果约束的精度代价。

实时系数表给出同一流程在两种硬件上的处理耗时除以演奏时长，列为仅转录器、转录加在线时间规整与转录加隐马尔可夫模型三列。该表样本量为 94，即 URMP 的 34 条与 KRAISLER 的 60 条之和，输入分块为 200 ms，适合判断交互实时是否成立。

| Hardware | STRAdi | +OLTWArzt | +OPHMM |
| --- | --- | --- | --- |
| GPU (RTX 2080 Ti) | 0.0323 | 0.0334 | 0.0336 |
| CPU (Apple M5) | 0.3009 | 0.3090 | 0.3098 |

该表显示 GPU 上三列分别为 0.0323、0.0334 与 0.0336，CPU 上分别为 0.3009、0.3090 与 0.3098，均低于 1。带读者算一步，若演奏长 10 s，GPU 转录前端耗时为 0.0323 乘 10 s 等于 0.323 s，分子为处理时间，分母为演奏时长，结果去向为实时系数。跟踪器附加开销很小，耗时主要在转录前端，模型固有延迟另计为 128 ms 且不含分块等待。

#### 跟谱实例的得失

下图实例用于对照转录后跟踪的优势与局限，建議先看上方音高面板再看下方两条扭曲路径。上方中栏黑色曲线为音频基频，青色横条为转录音符，下方左子图为音频加隐马尔可夫模型，右子图为转录加在线时间规整，红色叉为参考位置，绿色圆点为估计扭曲路径，标题均标注该片段平均误差。

[![原论文 Figure 5：Score following examples: transcribe-and-track advantage (a) and limitation (b).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e8dd2d58eec2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e8dd2d58eec2/figure-3.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 5（完整原页）。

*论文图 3：装饰音片段的转录与对齐对比：上方为转录音符与音频基频，下方为两种流程的扭曲路径与参考位置（原论文 Figure 5）。*

在该肖邦夜曲装饰音片段条件下，左子图平均误差为 1.12 拍且绿色路径紧贴红色参考，右子图平均误差为 6.47 拍且绿色路径在 5 s 至 7 s 间明显上漂。极值须指明子图、曲线与条件，即右子图绿色估计点在含颤音记号的快速交替区偏高，左子图绿色估计线在同一区更贴近红色参考。上方音高面板显示转录把快速交替写成多个离散短音，而谱面仅以颤音记号紧凑书写，细节多于谱面的符号流反而误导符号跟踪器。

### 因果代价来源、基频辅助与静音休止诊断

因果代价并非平均分布。居中变换在固定窗长下用未来样本置换过去上下文，过去上下文在本任务中更有用，因此跌幅最大。在同一 MUSC 与 MOSA 合并训练与同一三集评测下，在线基线总分为 67.3%，仅放开居中变换后降至 62.4%，三列均下降，其中 KRAISLER 列从 56.8% 降至 51.9%。这一分层说明流式设计应优先保住过去上下文与循环记忆，而非急于引入对称感受野。

对称卷积主要在最难的 KRAISLER 列带来小幅回升，总分从 67.3% 升至 67.7%，KRAISLER 列从 56.8% 升至 58.3%。放开双向循环网络后总分升至 68.0%，距离线模型的 68.5% 仅差 0.5 个百分点，长程未来上下文解释了离线优势的大部分。不同数据集对非因果上下文的敏感度不同，URMP 列甚至出现 82.8% 升至 84.1% 的反超，说明单列回升不能直接推广为整体结论。

#### 辅助任务与数据互补

基频头是辅助任务而非主目标。去掉后总分从 67.3% 降至 66.7%，小幅下降 0.6 个百分点，在 Bach10 列从 77.4% 降至 74.3%，在 KRAISLER 列从 56.8% 降至 56.0%，而在 URMP 列从 82.8% 微升至 83.3%。直觉是基频感知特征能锐化音符级预测，尤其在颤音重、滑音多与快速经过句中帮助区分持续音与重起音，简单集上则作用有限。

训练数据组成同样关键。仅用 MUSC 训练的在线模型总分为 64.7%，仅用 MOSA 时为 55.4%，两者合并后达 67.3%。两库在音色与录音条件上互补，MUSC 提供 834 个音频文件共 29.2 小时的独奏练习曲，MOSA 提供 465 个音频文件共 19.1 小时的多乐器录音中小提琴声部，合并才能达到全量性能。多因素同变时不作单项归因，此处训练集相同而结构不同或结构相同而训练集不同的对照须分开解读。

#### 休止保持与噪声耐受

休止处理是转录后跟踪拉开差距的主因。即使评估用的是孤立小提琴声部，残留或非乐音能量仍可能在休止期触发音频跟踪器的错误推进。在线时间规整与隐马尔可夫模型虽可通过垂直步或自转移保持位置，但残留观测仍会使其前移。转录前端在无事件时不输出，跟踪器得以保持位置，原文按小提琴静音比例分组的统计与 9.4 s 休止实例均支持这一解释。

跟踪器对转录噪声的耐受也分化。在音频输入下，隐马尔可夫模型 OPHMM 跟踪成功率高于在线时间规整 OLTWArzt，在 URMP 上为 67.6% 对 23.5%，在 KRAISLER 上差距缩小，与 URMP 小提琴声部长休止更多一致。换用转录输入后，OPHMM 成功率仍高，但均值约 2 拍且标准差超过 12 拍，URMP 上为 1.880 拍与 12.852 拍，说明部分演奏满足窗口判准却含严重位置错误。虚假音符与漏检起音会扭曲观测似然并触发错误状态转移，在线时间规整对这类噪声更稳，与本文前端更匹配。

### 假设边界、未验证部署条件与复现前提

#### 适用边界与对照设定

结论成立依赖若干边界。评估用的是分离后的小提琴声部与采样乐器渲染的参考音频，未验证多声部混音、现场拾音与移动设备部署。音频对照用 All-Around Violin 音色库渲染乐谱，音色失配可能低估或高估音频跟踪器，比较结论只在该渲染条件下成立。分离声部仍含残余非乐音能量，静音帧并非完全无声，该细节影响对休止处理机制的理解。

最大差距出现在富有表现力的 KRAISLER 集，说明重颤音、滑音与快速吐音仍是因果模型的薄弱区。装饰音实例表明，当演奏细节多于谱面记法时，越详细的转录不一定越利于对齐，颤音中的快速音高交替被转写为离散事件反而误导符号跟踪。在持续颤音与重复起音处，符号表示滤除了连续音高起伏，音频特征则易锁至乐谱中后出现的相似片段。跨集平均值不能替代逐组结论，任何比较须限定在同一数据集与同一跟踪器下理解。

训练数据组合同样限定结论外推。仅用 MUSC 时总体为 64.7%，仅用 MOSA 时为 55.4%，合并训练后为 67.3%，说明两套语料在音色与录音条件下互补。放松居中短时傅里叶变换后总体降至 62.4%，对称卷积为 67.7%，双向循环结构为 68.0%，去掉基频显著性分支后为 66.7%，其中基频分支的增益集中在较难集上。多因素同变时不作单项归因，差值只在同一训练集与同一在线条件下可比。

#### 实时开销与统计口径

工程选型上，实时性结论基于 200 ms 分块、128 ms 模型固有延迟与特定 GPU 与 CPU 实测。GPU（RTX 2080 Ti）上转录前端实时率为 0.0323，加入两种跟踪器后分别为 0.0334 与 0.0336，CPU（Apple M5）上分别为 0.3009、0.3090 与 0.3098，均远低于 1。耗时主要来自转录前端，跟踪器附加开销较小。测量使用 200 ms 输入块，改变分块将改变等待与计算占比，因此延迟与实时率须同读，该排序只在所测硬件与分块下成立。

跟踪精度只在成功跟踪演奏上汇合统计，跟丢演奏不计入均值与对齐率，丢失判准为 10 s 窗中位绝对误差在至少两个窗口超过 2.0 拍，因此精度数字须与跟踪成功率同读。成功集更大的方法可能因纳入更难演奏而均值偏高，阅读均值时须同时核对成功数量与分布。人工听测缺席，精度完全依赖符号误差与阈值通过率，不能直接推断听感。在小提琴静音较多的乐段中，无事件输出有助于保持位置，该优势也限定了结论的适用乐段类型。

#### 复现要点与未覆盖范围

复现需区分三件事。论文正文给出转录器与 Matchmaker 框架链接，本次检查显示两个链接可以访问，但来源标注为第三方提及，不能据此认定作者已开源。权重是否提供下载、环境依赖与一键运行脚本在所给材料中未披露。建议按原文信号规格复现，即 16 kHz、跳长 160 采样、窗长 2048 采样与 229 个梅尔频带，阈值均为 0.5，变调至多 5 个半音，优化器与退火上下界如规格卡所列，缺值不按惯例补充。所给材料未见附录，未评测范围包括其他旋律乐器迁移、现场跟谱的纠错交互与乐谱装饰记号融入跟踪。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 音频，跳长为 160 采样，窗长为 2048 采样，梅尔频带数为 229，每帧对应 10 ms，模型固有延迟为 128 ms 且不含分块等待，推理分块为 200 ms，音高类别为 58 类，基频显著性为 580 区间且分辨率为 10 音分，起音、帧与偏移阈值均为 0.5。
- **训练与评测数据**：训练用 MUSC 独奏小提琴练习曲 834 个可访问音频文件共 29.2 h，以及 MOSA 多乐器录音中仅小提琴声部 465 个音频文件共 19.1 h。评测用 URMP 中 34 条小提琴声部、Bach10 中 10 首众赞歌小提琴声部、KRAISLER 中 20 首钢琴小提琴二重奏各 3 种混音共 60 个音频文件，跟谱评测仅用 URMP 与 KRAISLER。
- **算力与训练耗时**：训练硬件原文未披露。推理耗时在 GPU RTX 2080 Ti 与 CPU Apple M5 上测量，训练优化器为 AdamW 且至多训练 100 轮，每次迭代采样 2 段 10 s 片段。
- **核心超参数与配置**：优化器为 AdamW，其中一阶矩系数为 0.9，二阶矩系数为 0.999，权重衰减为 10−4，初始学习率为 10−4 并用余弦退火至最小 10−7，每批 2 段 10 s，独立变调至多 5 个半音，起音、偏移与帧分支二值交叉熵正样本权重分别为 10、5 与 3 并附加基频分支，推理阈值均为 0.5。
- **推理速度与部署开销**：文件级平均实时系数在 GPU 上约为 0.03，在 CPU 上约为 0.30，均低于 1，跟踪器附加开销较小，模型固有延迟为 128 ms 且不含输入分块等待。
- **开源产物与协议状态**：论文正文给出转录器代码链接与 Matchmaker 框架链接，本次资源检查显示两个链接可以访问，但来源标注为第三方提及，不能据此认定作者已开源，权重下载与一键运行说明原文未披露。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Bach10 上在线 77.4% 超越 MUSC64.8% 与 VioPTT69.9%，总体 67.3% 明显高于 MUSC57.5%，较难集提升扎实，但总体未超越自家离线 68.5%。

- 核心优势：OLTWArzt 跟踪率 URMP 从 23.5%(8/34)提至 85.3%(29/34)、KRAISLER 从 43.3%(26/60)提至 95.0%(57/60)，休止鲁棒性提升显著且 RTF 远低于 1。

- 核心优势：直接消融量化因果代价与 F0 头贡献，去 F0 头总体降至 66.7% 且 Bach10 降 3.1 点，对称卷积 67.7% 与双向循环 68.0% 对照完整，训练数据互补性明确。

- 主要短板：在线总体 F1 为 67.3% 略低于自家离线 68.5% 且与 VioPTT67.1% 基本持平，Bach10 在线 77.4% 亦低于离线 78.5%，未实现全面领先。

- 主要短板：OPHMM 在 STRAdi 输入下跟踪率提升但 MeanAE 与 SD 显著恶化且颤音实例 MeanAE6.47b 差于音频 1.12b，显示符号抽象存在离群与过细误导风险。

- 主要短板：训练硬件与验证划分未说明且 Bach10 仅 10 轨并含人工锐化起音，KRAISLER 真值按曲与音频按混音分母不一，复现与泛化评估存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
