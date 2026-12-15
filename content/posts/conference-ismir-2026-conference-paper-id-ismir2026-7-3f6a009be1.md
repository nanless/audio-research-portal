---
title: "Dual-Time Representation Framework for Interactive Music Transcription"
date: 2026-12-15
draft: false
description: "针对秒级精确性与拍谱可读性难以兼得的问题，本文以拍标注衔接物理与拍时间音符序列并用统一生成模型支撑量化、对齐与候选生成，在 108 首测试上将起始时间错误率降至 18.82% 但结束与音高仍需人工，候选与用户增益有限且差异无统计显著性"
tags: ["生成模型", "用户研究", "音乐", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双时间表示如何支撑交互式歌唱转录的校正"
paper_digest_original_title: "Dual-Time Representation Framework for Interactive Music Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-7"
paper_digest_workbench_source_sha256: "0b4b877b9c4df911db35ad19436dfce217714fabe4a59dc7daf21dc12c9ef391"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_7.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=15xFj8Ci_lieC_IFMyIrpIi70YFwqj1Xs&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对秒级精确性与拍谱可读性难以兼得的问题，本文以拍标注衔接物理与拍时间音符序列并用统一生成模型支撑量化、对齐与候选生成，在 108 首测试上将起始时间错误率降至 18.82% 但结束与音高仍需人工，候选与用户增益有限且差异无统计显著性"
paper_digest_reader_sections: [{"heading":"秒级精确性与拍谱可读性为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双时间表示框架与三类数据处理分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"拍标注、音符序列与编辑操作的一致性约束","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"生成方向、统计先验与参数冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"节奏量化精度与错误类型分布","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"候选命中率、界面操作与用户校正效率","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证部署条件与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Kyushu University, Japan"],"name":"Yu Sugimoto"},{"affiliations":["NTT, Inc., Japan"],"name":"Ryo Nishikimi"},{"affiliations":["Kyushu University, Japan"],"name":"Eita Nakamura"}]
paper_digest_abstract_sha256: "00d180511a105927f2dea0a20c2b365208054f8d7781b6c7dc932eb91ca33106"
paper_digest_sidecars: {"citation.bib":{"sha256":"8364ce30bfb4ea7032376e1390f2ef3eafb5827687d60e0c9f53ecf0db7e7903","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f6a009be134a8b469dce253/citation.bib"},"citation.json":{"sha256":"986667d31b218c6d5950b0956403e164a6ab20d190c1c6c5c4aa55f7b9bfeeca","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f6a009be134a8b469dce253/citation.json"},"citation.ris":{"sha256":"64f4e43e665b9b7627c5fa7a15891d22c41322b818ca4b14376f3e736e968455","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f6a009be134a8b469dce253/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d2f424dc21ca8fae2f597bc126471c4eedba57b828c2c221a4b984cce611a7d7","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f6a009be134a8b469dce253/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-7"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_7.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=15xFj8Ci_lieC_IFMyIrpIi70YFwqj1Xs&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9c309ab97297f49e32271d3a89f51446c986d8d58b0a43161422231c4f38b1dc"
paper_digest_api_reader_plan_sha256: "6ce5a0fea650167c5646b6147f2934a87fe6846368be86fc522fb9a170108874"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bc6b1e2a21948330a6583c36a3ab1de26933e5f88afd4b046dbd51abb8450ff8"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b64c21f18e7a64ae27b2b479f0e720dbf1868af8f8cee930a08c8bc99e54f6d9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "df0e7fab799db2faf7ca20b3c685ade1f3295802caba5140e9ef296c30440b28"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2d85fdf844ee627de42a4fdd063608b47b27b5263afddf5493357726b82c55b8"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"method","id":"method.user-study","label":"用户研究"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "生成模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "af183d6faef07df4e74e219619f293cd6bd5f5e715dbb992ae49d654634f95eb"
paper_digest_publication_view_derivation_sha256: "b4fcba923dee3323f044a3588fd756116a63be3019141e2f0cd7bea3536b193a"
paper_digest_publication_view_article_sha256: "bcfb9aa72bd12ae2f831fc0e9500345801630142d07fea3802e06f6a5d1033f3"
---

# 📄 双时间表示如何支撑交互式歌唱转录的校正

> 英文题目：*Dual-Time Representation Framework for Interactive Music Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-7`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_7.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=15xFj8Ci_lieC_IFMyIrpIi70YFwqj1Xs&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [用户研究](/audio-research-portal/papers/?concept=method.user-study)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yu Sugimoto：Kyushu University, Japan
- Ryo Nishikimi：NTT, Inc., Japan
- Eita Nakamura：Kyushu University, Japan

## 📌 核心摘要

**问题与瓶颈：** 自动歌声转谱以流行乐队音乐中主唱声部音频为输入，输出带音高与起止时间的音符序列，人工校正常为表演分析与音乐训练所必需。现有交互式音乐转谱多采用以秒计量的物理时间表示，能精确记录实际演奏偏差，却不利于乐谱排版并增加用户理解音乐结构的认知负担。以拍计量的节拍时间更贴近乐谱，以一拍内最小细分 tatum 为单位并显式表示拍与下拍，但其与物理时间序列相互依赖，理想的联合估计与校正尚未解决。根本困难在于乐谱中合理的节奏型需统计知识约束，而演奏表情与物理噪声又使实际物理时间偏离理想值，分离的节拍跟踪与节奏量化流程难以支撑跨域一致编辑。

**核心思路与方法架构：** 与最接近的先做音频到 MIDI 转谱再做简单最近邻量化的基线相比，本文增量在于引入双时间表示数据结构统一存放节拍标注、节拍时间音符序列与物理时间音符序列，并以同一生成模型驱动节奏量化、对齐与候选生成，保留音频到 MIDI 后验与节拍跟踪前端不变。沿一条歌曲样本看，音频频谱图先经音频到 MIDI 模型得到物理时间序列与帧级音高和 onset 后验图，同时经节拍跟踪得到节拍标注，再经节奏量化得到节拍时间序列。用户先校正节拍标注，再校正节拍时间序列得到乐谱数据，最后对齐物理时间序列，任一域的插入、删除、切分、合并、移动与起止移位均受无重叠与非零时值约束并同步更新其余域。理想物理时间由节拍标注线性插值得到，实际物理时间以高斯偏差建模，U 为 12 个 tatum 每拍，onset 与 offset 偏差标准差分别取 50 ms 与 100 ms，交互按离线编辑设计。

**关键实验与核心代价：** 在自采日语流行 551 首的 JBM 测试集上，以 ground-truth 节拍标注评价节拍域 F 值时，A2M [18] + QM 的 COnPOff 为 62.97%，高于同前端配简单量化 QS 的 47.43%。在估计节拍标注下评价编辑距离错误率 MUSTER 时，A2M [18] + QM 的 onset 时间错误率 Eon 为 18.82%，低于 QS 的 31.54%。原论文 Figure 3 的候选数准确率曲线对应文本报告音高、onset 与切分位置用 3 个至 4 个候选可覆盖 90% 正确值，offset 用 4 个候选覆盖约 70%，去掉节拍先验的对照准确率更低。用户研究中 9 名参与者每首 10 min 编辑，物理域 COnPOff 提升在 MTw/C 加对齐条件下为 2.90 ± 0.33 个百分点，略高于物理直接编辑的 2.69 ± 0.62 个百分点，但差异未达统计显著。评价均为转谱准确率与编辑次数，未涉及主观听感指标。代价方面论文仅强调统计模型计算成本低适合交互，未给出实测延迟、吞吐或显存数值。

**适用边界与深读导览：** 结论成立前提为日语流行主唱单声部、U 为 12 且节拍标注可靠或由 BeatThis [12] 估计，未覆盖复调与多声轨，插入与删除类错误仍难仅靠模型解决。作者推测的找错耗时大与候选联合属性扩展属尚未验证的方向，与实测的对齐与候选收益需区分看待。值得深读的线索是生成模型中的节拍先验为何大幅改善 onset 而对 offset 改善有限，以及节拍编辑加候选的 F 值增益为何未能转化为显著差异，可对照原论文 Figure 2 的错误构成与原论文 Figure 5 的操作频次分布核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://ice.inf.kyushu-u.ac.jp/demo/dtr-imt/index.html> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 秒级精确性与拍谱可读性为何难以兼得

自动音乐转录在多种音乐上已达到较高精度，但在演奏分析与音乐训练等对精度敏感的应用中，转录错误会直接影响分析结论，因此常需人工校正自动方法的输出。交互式音乐转录通过引入音符切分与合并等编辑操作，并为音高与起止时间生成候选项来提升校正效率，本研究聚焦流行乐队音乐中主人声的自动歌唱转录。时间表示是转录的基础问题，物理时间以秒为单位，拍时间以拍分数为单位，两者分工不同。

拍时间用于乐谱书写，其最小拍细分称为细拍，拍与强拍被显式表示，适合乐谱排版并能降低用户理解音乐结构的认知负担。物理时间能精确记录实际演出中的起始与结束时刻，这些时刻常因音乐表现与物理噪声而偏离拍时间下的理想位置。多数已有自动与交互式方法直接输出带秒级时刻的物理时间音符序列，而拍跟踪与节奏量化常作为独立任务研究，导致同一乐曲的两种序列相互依赖却难以联合估计与联合校正。

理想系统应支持跨两个时间域的耦合编辑，并在拍时间域生成合理候选，关键在于引入乐谱中常见的统计性节奏型知识以推断可信的谱面时刻。本文提出双时间表示框架，用拍标注、拍时间音符序列与物理时间音符序列三类数据实现一致存储与灵活编辑，并基于统一生成模型实现节奏量化、起止时间对齐与音符校正候选生成。框架以歌唱转录为具体实例实现系统，并通过实验检验其改善人工校正过程的潜力。

常用歌唱数据集如 RWC 音乐数据库、ISMIR2014 与 MIR-ST500 提供秒级音高与时间标注而不含拍时间标注，规模约为 10 小时量级，小于约 100 小时量级的 MAESTRO 钢琴数据集，更远小于语音识别所用数据的规模。为开展研究，作者收集了 551 首日本流行歌曲的自有数据并标注双时间序列与拍标注，另用 5,105 首声乐谱训练节奏先验，为后续量化与候选生成提供统计基础。

### 双时间表示框架与三类数据处理分工

为一次看清数据来源与处理分工，可先对照框架示意理解三类数据的衔接方式。配图上半部分展示音频经拍跟踪与 MIDI 转录进入双时间表示的三字段结构，以及节奏量化在两者之间建立映射的路径，下半部分以表格形式列出 3 种核心方法的输入与输出，为后文追踪张量流向提供路线图。

[![原论文 Figure 1：(a) Proposed framework for interactive music transcription. (b) Core data processing methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/4c063ac3b755/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/4c063ac3b755/figure-1.png)

*论文图 1：双时间表示三字段结构与三种核心方法输入输出分工示意（原论文 Figure 1）。*

蓝色外框标出双时间表示的范围，内部自上而下排列拍标注、拍时间音符序列与物理时间音符序列三个矩形框，右侧红色回路表示用户可在每个字段上直接校正。左侧灰色箭头表示音频经拍跟踪得到拍标注，经 MIDI 转录得到物理时间音符序列与后验概率图，拍标注与物理时间音符序列再经节奏量化得到拍时间音符序列。下表明确节奏量化输入为物理时间音符序列加拍标注并输出拍时间音符序列，起止时间对齐与候选生成均输入拍时间音符序列加拍标注加后验概率图，分别输出物理时间音符序列与针对拍时间音符序列的校正候选。

在预期的交互流程中，系统以音频频谱为起点调用音频到 MIDI 的歌唱转录模型得到物理时间音符序列，并调用拍跟踪方法得到拍标注，再经量化函数得到拍时间音符序列，记为 \(M = Q(P ; B)\)，其中 \(P\) 为物理时间音符序列，\(B\) 为拍标注，\(M\) 为拍时间音符序列。用户先校正拍标注，再校正拍时间音符序列以获得乐谱数据，最后校正物理时间音符序列以对齐实际演奏时刻，实际使用中允许在编辑拍时间音符序列时回修拍标注，或在编辑物理时间音符序列时回修前两类数据，编辑操作均带约束并向全字段传播以维持一致性。

3 种核心方法在统一生成模型下构造，生成方向遵循由乐谱到演奏再到音频的音乐制作过程，推理方向则相反地由音频经物理时间音符序列走向拍时间音符序列。节奏量化负责由秒级时刻推断拍网格位置，起止时间对齐负责由拍位置结合后验概率图找回秒级实际时刻，候选生成负责为拍时间域的音高与起止时间排序备选取值，三者共同支撑跨域一致编辑与高效点选校正。

### 拍标注、音符序列与编辑操作的一致性约束

#### 拍与音符的数据字段与理想时间映射

双时间表示包含拍数 \(B\) 与音符数 \(N\) 两个计数型变量，拍标注为每个拍记录秒级拍时刻与是否为强拍的二值标签，拍时间音符序列为每个音符记录起始拍时刻、结束拍时刻与音高，物理时间音符序列为每个音符记录理想起始、实际起始、理想结束、实际结束与音高。每拍细分数在全部实验中设为 12，拍的拍时间为拍序号乘以细拍数，任意拍时刻的拍内位置与拍序号可由取余运算得到，理想拍转秒映射为拍时刻间的线性插值，其结果送入物理时间音符序列的理想时间字段，实际时间围绕理想时间小幅波动。

按原文映射算一步可理解变量类型与结果去向，设第 \(b\) 拍与第 \(b+1\) 拍的拍时刻已知，则位于该拍内第 \(m\) 个细分的理想时刻等于第 \(b\) 拍时刻加上拍内比例乘以拍长，拍内比例为无量纲分数，拍长以秒为单位，相乘后仍以秒为单位。该理想时刻作为理想秒时刻写入对应音符的理想字段，实际起始与实际结束以高斯分布围绕理想值波动，波动幅度由后文的 50 ms 与 100 ms 描述，音高取 MIDI 音高 0 至 127 或休止并直接继承，量化输出的拍时刻则驱动下游的用户乐谱校正与对齐回写。

#### 跨域编辑的约束与传播

拍标注支持插入、删除、移动与强拍标签更改四类操作，以插入为例，用户在两拍之间的秒时刻插入新拍后，拍标注长度增加 1，原区间内的拍时刻经量化函数按新拍标注重算，其余音符整体平移一个拍的细拍数，物理时间音符序列的理想时间随之按新映射更新。拍时间音符序列支持插入、删除、切分、合并、移动与起止平移，其中移动需满足前一音符结束小于等于新起始、新起始小于新结束、新结束小于等于后一音符起始，以避免音符重叠与零时长音符，被改音符的实际秒时刻暂以理想时刻代替并等待后续对齐精化。

物理时间音符序列同样支持插入、删除、切分、合并、移动与起止平移，拍标注保持不变，拍时间音符序列一般不更新，仅在切分产生新音符起始时调用量化函数确定其拍位置。若用户大幅改动秒级起止时刻并希望同步更新拍位置，可主动调用量化函数实现跨域刷新。这种设计使三字段在灵活交互中始终保持一致，任何一域的改动都会按约束传播到相关理想时间或拍位置，避免出现悬空映射。

#### 1 秒片段的端到端张量流向

以下为教学例子，用于追踪张量形状而非报告实测，假设输入为 1 秒主人声片段，原文未披露采样率、帧长、步长与频谱维度，因此帧数与特征维保持符号形式。波形经短时分析得到频谱，其中帧序号为整数计数，输入长度为总帧数，单帧向量为频谱特征。音频到 MIDI 模型输出每帧的起始后验与音高后验，前者为 0 至 1 之间的起始概率，后者为每帧在 128 个 MIDI 音高与休止上的分布，两者统称后验概率图并与频谱同帧率，后处理将其转为每个音符带理想与实际起止时间的物理时间音符序列。

并行分支的拍跟踪由音频估计每拍的秒时刻与强弱标记得到拍标注，节奏量化结合物理时间音符序列与拍标注得到拍时间音符序列，完成由秒到拍的第一次跨域汇合。用户在拍时间域选定候选并改动音高或拍位置后，理想秒时刻经线性插值更新，再由对齐模块结合后验概率图找回实际秒时刻并写回物理时间音符序列，形成由拍回到秒的第二次跨域汇合。原文未披露各模块的特征维度、码本大小与显存占用，因此本段仅交代分支、帧率不变性与拆分汇合点，不补具体维度数值。

### 生成方向、统计先验与参数冻结边界

#### 由谱到演奏再到音频的生成方向

3 种数据处理方法基于条件生成模型构造，其中频谱为观测，物理与拍时间音符序列为隐含转录，拍标注为已知条件。生成方向遵循由乐谱到演奏再到音频的制作过程，拍时间音符序列先由节拍马尔可夫模型生成，实际秒时刻再围绕理想时刻生成，频谱最后由音符的帧级起始与音高变量生成。推理方向与之相反，系统先由音频估计物理时间音符序列，再量化为拍时间音符序列供用户校正，最后对齐回写实际秒时刻，候选生成则是融合先验与声学似然的排序而非单纯检索返回。

乐谱先验采用节拍马尔可夫模型描述起始拍位置的转移与初始分布，结束拍位置以约 0.9 的概率直接等于下一音符起始，否则按结束分布取值，且末音符的下一拍位置按 0 处理，音高分布因本研究未用而不指定。演奏偏差对起始与结束分别用高斯分布描述，方差对应 50 ms 与 100 ms 的波动幅度，音频似然经贝叶斯公式化为起始后验与音高后验在各帧上的乘积。对齐时起始估计为后验与高斯的乘积取极大，结束估计还乘以音符内音高似然与后续休止似然并以帧数倒数的幂归一化以平衡强度，起始量化可用维特比算法高效求解。

#### 数据划分、统计训练与冻结范围

训练与评测使用自有日本流行歌曲数据，共 551 首，其中 331 首用于训练，112 首用于验证，108 首用于测试，前者用于训练深度神经网络的音频到 MIDI 歌唱转录模型并产生后续实验所需的物理时间音符序列与后验概率图。生成模型的初始、转移、结束分布与等值概率用另 5,105 首日本流行歌曲声乐谱训练得到，与上述数据无重叠，拍标注分别采用真实标注与 BeatThis 估计，每拍细分数为 12 且起始与结束偏差为 50 ms 与 100 ms 的组合在全部实验中固定。

参数冻结边界清晰，节奏量化、对齐与候选阶段冻结音频到 MIDI 模型与拍跟踪模型，仅使用其输出的物理时间音符序列、拍标注与后验概率图进行动态规划与闭式极大化推理，不再更新网络权重。统计节奏参数在外部曲谱上离线学好后同样冻结，交互阶段无在线学习。原文未披露优化器、学习率、批大小、训练步数与硬件型号，因此复现时仅能依据上述数据划分与超参组合搭建流程，不补缺失的训练配置。

### 节奏量化精度与错误类型分布

评测协议需先明确公平性前提，自有数据按 331 首、112 首与 108 首划分训练、验证与测试，拍标注分真实与估计两种条件，指标随条件切换。真实拍条件下拍时间可直接对比，采用起始正确、起始加音高正确、起始加音高加结束正确的三类 F 值，方向为越高越好且正确时刻要求精确匹配。估计拍条件下采用编辑距离错误率 MUSTER，含音高错误率、删除错误率、插入错误率、起始时间错误率与结束时间错误率，方向为越低越好。对照的音频到乐谱方法训练数据与细拍分辨率均与本设定不同，原文已说明公平比较不可行，本设定全程取每拍细分数为 12。

#### 估计拍条件下的错误率对照

下表展示估计拍条件下的 5 种错误率，列为音高、删除、插入、起始与结束五类，行为音频到乐谱对照、音频到 MIDI 加简易量化与音频到 MIDI 加模型量化 3 种策略，数值以百分比表示且方向为越低越好。该表对应原文下半部分结果，用于检验模型量化在拍估计含噪时的稳健性，保留全部基线与实际可运行的量化策略，不单独展示数据集配置。

| Method | Ep | Em | Ee | Eon | Eoff |
| --- | --- | --- | --- | --- | --- |
| A2S [19] | 7.57 | 13.02 | 19.29 | 34.60 | 26.36 |
| A2M [18] + QS | 6.43 | 6.90 | 13.36 | 31.54 | 19.28 |
| A2M [18] + QM | 6.50 | 6.88 | 13.32 | 18.82 | 20.67 |

在音高错误率上，音频到乐谱方法为 7.57%，音频到 MIDI 加简易量化为 6.43%，音频到 MIDI 加模型量化为 6.50%。在删除错误率上，三者分别为 13.02%、6.90% 与 6.88%。在插入错误率上，三者分别为 19.29%、13.36% 与 13.32%。在起始时间错误率上，三者分别为 34.60%、31.54% 与 18.82%，模型量化的起始优势明显。在结束时间错误率上，三者分别为 26.36%、19.28% 与 20.67%，简易规则略优，未被模型量化胜出。

在真实拍条件的 F 值上，模型量化在三项均取得最高，分别为 87.87%、79.01% 与 62.97%。对照的音频到乐谱方法为 79.07%、68.84% 与 49.34%。简易量化为 68.26%、61.75% 与 47.43%。该对照因训练数据与分辨率不同仅供参考，不作公平最优断言。上述对比表明模型量化隔离了起始拍推断的收益，而结束拍仍可用简单规则达到相当或略高精度，本研究未设人工听测，仅为符号级客观指标。

#### 误差类型的堆叠分布

为理解剩余误差的构成，可对照误差类型占比的堆叠分布。本段仅解读配图上半部分对应原论文 Figure 2 的单柱堆叠条形，纵轴为 0% 至 100%，横向单柱自下而上切分为 9 段，每段旁标注百分比与错误名，涵盖插入、切分、删除、合并、音高、起始、大起始偏差、结束与大结束偏差，为后文候选生成的必要性提供依据。

[![原论文 Figure 2：Proportion of transcription error types. 100% 80%](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bc0ea92521ed/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/bc0ea92521ed/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：单柱堆叠条形呈现九类转录错误类型的占比分布（原论文 Figure 2）。*

在该单柱堆叠中，结束时间错误段占比 30.1% 为 9 段中最高，其次为起始时间错误段 14.7% 与插入错误段 12.7%，音高错误段为 10.4%，切分错误段为 9.1%，删除错误段为 7.1%，大起始偏差段为 5.8%，大结束偏差段为 5.9%，合并错误段为 4.2% 并列最低组。错误经估计与真实拍时间音符序列对齐后计数，大起始与大结束偏差多源于对齐错误，分类中缺失起始计为合并错误，虚假起始计为切分错误，大偏差分别以大于半拍与大于一拍为界。音高与起止调整型错误合计占主体，预示针对这些属性的候选生成有望较大幅度降低校正成本。

### 候选命中率、界面操作与用户校正效率

#### 候选命中率与先验的作用

候选生成的评测沿用前述误差集合，统计正确值含于前 \(K\) 个候选的比例，\(K\) 取 1 至 12。原论文 Figure 3 的候选数准确率曲线以候选数为横轴、准确率为纵轴，实线表示融合节拍先验的方法，虚线表示去掉该先验的对照，曲线按切分、音高、起始与结束区分。该设定下音高、起始与音符切分位置用 3 个或 4 个候选即可覆盖 90% 的正确值，结束时间预测更难但用 4 个候选可纠正 70% 的错误，去先验的虚线整体偏低，表明生成模型对排序的贡献，此处讨论的曲线区别于配图序号为 FIGURE_3 的交互界面。

为理解用户如何在双面板中完成跨域校正，可对照交互界面的布局与候选呈现方式。配图对应原论文 Figure 4 的系统界面，上下面板分别用于编辑拍时间音符序列与物理时间音符序列，左侧为音高轴，中间为钢琴卷帘式音符矩形，候选以横线或竖线叠加显示并支持鼠标点击选择，底部附波形与播放控制，为后文操作频次分析提供操作背景。

[![原论文 Figure 4：User interface of the IMT system. The upper/lower panel is for editing the MTNS/PTNS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/947e5ed2fa3e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/947e5ed2fa3e/figure-3.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：双面板交互界面展示拍时间与物理时间音符编辑与候选点选（原论文 Figure 4）。*

在上方面板中，黑色竖线表示拍线，白色矩形为估计音符块，蓝色与黄色横线为音高候选，绿色、红色与黄色竖线为起始或切分候选，红色边框标记当前需校正的音符。在下方面板中，同样的音符块按秒级时间展开，黄色框表示被选中的候选区间，底部蓝色波形显示演唱能量包络并叠加黄色播放线。顶部显示 00m32.31s 与 04m23.67s 的播放位置，播放速度为 1.00x，细分数为 12，音高候选已勾选而频谱、色度与后验概率图未勾选，拍时间与物理时间标签页可切换，上下联动使一次点选同时更新拍位置与理想秒时刻。

#### 界面操作与用户校正效率

用户研究招募 9 名有手动转录经验者，从测试集中选取拍域起始加音高 F 值在 60% 至 82% 之间的 61 首歌曲，每人随机完成 8 至 12 首，每首限时 10 min，共形成每条件 29 试次、总计 87 试次，拍标注采用真实标注，候选设置与前述评测一致。条件分无候选物理时间编辑、无候选拍时间编辑与有候选拍时间编辑，改进以每试次 F 值提升的均值加标准误表示，属于跨试次等权宏平均而非按音符合并。在拍域上，无候选为 0.81% ± 0.18%、2.21% ± 0.31% 与 2.64% ± 0.47%，有候选为 1.06% ± 0.18%、2.29% ± 0.19% 与 2.92% ± 0.29%，三项一致提升但差异无统计显著性，可能受样本量限制。

在秒域上，无候选物理时间编辑为 1.00% ± 0.25%、2.20% ± 0.42% 与 2.69% ± 0.62%，有候选拍时间编辑加对齐为 1.13% ± 0.17%、2.36% ± 0.19% 与 2.90% ± 0.33%，一致大于无候选与无对齐的组合，但同样无统计显著性。有候选但未对齐时结束项仅为 2.34% ± 0.29%，经对齐后升至 2.90% ± 0.33%，表明结束对齐有效且实际偏差在结束端大于起始端。平均每首操作数有候选为 48.6 次，对比无候选拍时间为 52.0 次与无候选物理时间为 53.0 次，移动最频其次为合并与结束平移，有候选中移动与结束平移频次下降，部分被候选点选替代，合并与音高加起始联合候选仍是扩展方向。本研究无人工听测，仅用符号级 F 值衡量，未设神经代理指标对照。

### 假设边界、未验证部署条件与复现前提

框架假设流行单旋律主人声与可靠拍标注，细拍固定为 12 且偏差方差固定，未验证复调与多轨情形。起始拍推断受益于统计先验而结束拍仍难，插入与删除错误需人工判断，大偏差多与对齐错误交织，找出错漏部位本身耗时显著，音符级置信度与需修部位可视化尚未引入。候选对音高、起始与切分有效而结束仍弱，联合属性候选与合并候选是明确的扩展方向。

未验证的部署条件较多，评测仅用符号级 F 值与编辑距离错误率，未设人工听测与神经代理指标对照，无法判断听感收益。用户研究每条件仅 29 试次，差异无统计显著性且歌曲限定在中等难度区间，未覆盖极易与极难样本。延迟、前瞻、实时系数与显存等推理代价原文未披露，流式分块与缓存策略亦未说明，因果与离线差异未做对比，补充材料提及的编辑细节与推导在所给材料中未见。

复现需区分三件事，论文正文提及演示页链接，但本次收到的资源归属为第三方提及，不能据此认定作者代码与权重已公开，也不能认定系统可直接运行。训练需准备 551 首双标注数据与 5,105 首曲谱先验数据，拍标注需真实与估计两套，超参取每拍细分数为 12 与偏差为 50 ms、100 ms 的组合。附录要点在所给材料中未见，复现时应以原文披露的划分、指标方向与冻结边界为准，不补温度等缺失超参，试听时对照基线逐首核对而不预设听感结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、通道数与码率，帧数保持符号形式，每拍细分数为 12，偏差为 50 ms 与 100 ms，前瞻延迟与实时系数原文未披露
- **训练与评测数据**：自有日本流行歌曲数据 551 首，按 331 首训练、112 首验证与 108 首测试划分，另用 5,105 首声乐谱训练节奏先验，拍标注分真实与 BeatThis 估计两种
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，节奏量化与对齐为动态规划推理，交互阶段无网络权重更新
- **核心超参数与配置**：每拍细分数为 12，起始与结束偏差为 50 ms 与 100 ms，结束等于下一起始的概率约为 0.9，候选数取 1 至 12，前 3 至 4 个覆盖 90%，温度等缺值原文未披露不补
- **推理速度与部署开销**：原文未披露实时系数、延迟、吞吐与显存占用，交互编辑限时为每首 10 min，平均每首操作数为 48.6 次至 53.0 次
- **开源产物与协议状态**：论文正文提及演示页链接，本次收到的资源归属为第三方提及，不能据此认定作者代码与权重已公开，也不能认定系统可直接运行，权重下载与运行说明原文未披露
- **附录与补充材料要点**：所给材料未见附录，原文提及补充材料含编辑操作细节与推导但未展示，复现以正文披露的划分为准

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同前端下 QM 节拍域 COnPOff 达 62.97% 大幅高于 QS 的 47.43%，估计节拍下 Eon 降至 18.82% 远低于 QS 的 31.54%，节拍先验改善 onset 证据扎实。

- 核心优势：候选生成用 3 至 4 个候选覆盖 90% 音高与 onset 及切分正确值，去先验 P(M)对照更低，同一生成模型统一量化对齐与候选排序机制可验证。

- 主要短板：估计节拍下 Eoff 为 20.67% 差于 QS 的 19.28% 且 Ep 略差于 QS，offset 候选 4 个仅覆盖约 70%，节拍先验对 offset 建模不足构成保留负结果。

- 主要短板：9 人 87 次用户试验物理域 MTw/C 加对齐提升 2.90±0.33 与 PTw/oC 的 2.69±0.62 差异未达统计显著，操作数降低未转化为显著 F 值增益。

- 主要短板：结论限于日语流行单声部 U 为 12 与可靠节拍标注，未覆盖复调多声轨，训练超参与硬件及补充推导缺失且仅内部 JBM 评测无公开泛化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
