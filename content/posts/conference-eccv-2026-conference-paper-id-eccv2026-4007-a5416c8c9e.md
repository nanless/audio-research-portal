---
title: "ChronusOmni: Improving Time Awareness of Omni-Modal Large Language Models"
date: 2026-11-29
draft: false
description: "论文把视听时间感知形式化为视频音频时间三元之间的六向定位与描述任务，提出以文本时间戳交错建模加两阶段微调与强化学习实现的 ChronusOmni ，在 ChronusAV 与 LongVALE 上以平均 17.3% 与 28.8% 的相对增益领先次优结果，代价是依赖自建大规模标注与仅用自动指标评价描述质量。"
tags: ["数据集", "多模态学习", "可验证奖励强化学习", "音视频理解", "音频时间定位"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视听时间对齐的三元任务与交错建模 ChronusOmni 解读"
paper_digest_original_title: "ChronusOmni: Improving Time Awareness of Omni-Modal Large Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4007"
paper_digest_workbench_source_sha256: "985991ea77100f7dcbf8c27a7e85d34ee1dd7691dcbc750971e7191be9a84935"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4007"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4065.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频时间定位"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把视听时间感知形式化为视频音频时间三元之间的六向定位与描述任务，提出以文本时间戳交错建模加两阶段微调与强化学习实现的 ChronusOmni ，在 ChronusAV 与 LongVALE 上以平均 17.3% 与 28.8% 的相对增益领先次优结果，代价是依赖自建大规模标注与仅用自动指标评价描述质量。"
paper_digest_reader_sections: [{"heading":"长视频中显式定位与隐式跨模态对齐为何必须一起解决","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"文本时间戳交错如何让视频音频与绝对时间同轴","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两阶段渐进优化如何把连续时间变成可学习的奖励","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"ChronusAV 与 LongVALE 上的定位精度与描述质量","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"交错表示与两阶段训练各自带来多大增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与尚未验证的部署边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Renmin University of China, Beijing, China"],"name":"Yijing Chen"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Yihan Wu"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Kaisi Guan"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Wenhui Tan"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Yuchen Ren"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Yuyue Wang"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Ruihua Song"},{"affiliations":["Baichuan Inc., Beijing, China"],"name":"Liyun Ru"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"31c0649db546bde338f130ad4882f324b8c7cd6dd1b9aec7d3fda400668d8338","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5416c8c9e0ed6d2060eb80b/citation.bib"},"citation.json":{"sha256":"22a51184f6097505d076bbd4236be8eef85be76bb1027a15fe79a14b774610a6","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5416c8c9e0ed6d2060eb80b/citation.json"},"citation.ris":{"sha256":"39a2861d9f7aaf66e69e7c66593a02c3e2455a08468f656d27860aa4e06883fa","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5416c8c9e0ed6d2060eb80b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"49481cde837661027e2f4c1d4dd8f6f9deb91ed6ac2dd3c0aaeadec824b7c288","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5416c8c9e0ed6d2060eb80b/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4007"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4007"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4065.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5c3629b41e883438073de28d22e1eea17afde25cf21cfe4209dee1446d7b6ed0"
paper_digest_api_reader_plan_sha256: "5da1f9c606e74ea19692960375301bc271dd70b7253346299d597ac3479a2824"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "963aeadc98d2c919ccb38a87ab3f0d8f0b35adb4824abed5f2874d3a8d14fb81"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "61f05202148444936d0b69ecbc0a867a8bfcc52dcb9623ed8263e030c147826f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "773704009dda0afb4a9308030c22f9e09a5cb95968b5f40a7b9e622df21b7b1c"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d81316c34962ecd6da00abd6f7e8cb1c26784ff3365e79a2b79393c605c89d42"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b6c839f590ddaa647d362b1c80f52ba45727461c63b0b5df5d4b037132bcb25b"
paper_digest_publication_view_derivation_sha256: "e08d91251b44c6c71a00e9736936d50a461c009da26262668fcc85d3ff4f6c20"
paper_digest_publication_view_article_sha256: "53637256c4c081a5f6c854b353d67d0adb9557140cd0a10f6e1cc4473cc7267b"
---

# 📄 视听时间对齐的三元任务与交错建模 ChronusOmni 解读

> 英文题目：*ChronusOmni: Improving Time Awareness of Omni-Modal Large Language Models*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4007`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4007) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4065.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yijing Chen：Renmin University of China, Beijing, China
- Yihan Wu：Renmin University of China, Beijing, China
- Kaisi Guan：Renmin University of China, Beijing, China
- Wenhui Tan：Renmin University of China, Beijing, China
- Yuchen Ren：Renmin University of China, Beijing, China
- Yuyue Wang：Renmin University of China, Beijing, China
- Ruihua Song：Renmin University of China, Beijing, China
- Liyun Ru：Baichuan Inc., Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型需在长视频中联合理解视觉、音频与绝对时间，输入为持续数十至数百秒的视频流与其同步音轨，输出为事件边界或跨模态描述。既有工作多聚焦视觉显式定位，或仅用可学习时间嵌入与帧水印编码时间，前者丢弃对话、环境声与音乐等互补线索，后者需海量时间数据从零学习细粒度敏感性或依赖类似光学字符识别的操作恢复时间。有监督微调更把连续时间当作离散类别，忽略时间点之间的距离结构，并因训练期恒见标准前缀而偏向模式记忆，难以在音画交错的真实场景中建立稳健的边界映射。

**核心思路与方法架构：** 与最接近的音视频大模型基线相比，ChronusOmni 保留 Ola 与 Qwen-2.5-7B 骨干以及双音频编码器，增量在于把时间写成可读文本并与双模态逐单元交错，再以两阶段渐进优化强化时序。以 1 条 126 s 视频为例，模型按固定间隔均匀采样 64 帧，对每帧取 second{0.0} 至 second{126.0} 形式的时间戳文本词元，视觉分支经 OryxViT 编码，音频分支经 Whisper-Large-V3 与 BEATs 编码后在通道维拼接并降采样至 1/10，再经两层多层感知机适配器映射为统一词元。序列按时间词元、视觉词元与音频段词元在每个时间单元交错，拼接文本提示后送入大语言模型解码器，仅微调解码器而冻结全部编码器与适配器，推理使用完整视频且原文未声称流式或严格因果。该设计使绝对时间、画面与声音在同一时间轴上显式对齐，直接针对跨模态同步丢失与离散化偏差。

**关键实验与核心代价：** 在 ChronusAV 测试集的 2000 条视频与 12000 组问答上，ChronusOmni 在 6 个子任务全部领先，视频到时间召回 R@0.7 为 45.95，高于微调后次优基线的 38.05，音频到时间召回 R@0.7 为 79.85，高于次优的 56.55，时间到音频描述的 METEOR 为 4.50，高于次优的 3.90，论文报告相对次优平均增益为 17.3%。在 LongVALE 零样本评测中，全模态时间定位平均交并比 mIoU 为 34.5，高于次优零样本模型的 26.9，论文报告平均增益为 28.8%，但在有监督上限对比中其 BLEU-4 为 5.5，略低于 LongVALE-LLM 的 5.6。消融显示去掉交错词元后视频到时间与音频到时间召回分别大幅回落，缺少分组相对策略优化阶段同样导致全任务严重退化，代价是原文未披露训练耗时、显存占用与推理时延，描述质量仅用自动指标评价而无人工主观听测对照。

**适用边界与深读导览：** 结论成立前提是 60 s 至 600 s 的英文开放域长视频且带有完整音轨与精确三元组标注，平均时长 226 s，测试相关片段集中在 3 s 至 6 s，对小时级视频、实时交互与缺失音频场景未验证。由于训练混入含 Charades-STA 画面的对话数据，该基准仅报告单轮分组相对策略优化微调结果而非零样本。欲深究交错表示公式、奖励设计与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频中显式定位与隐式跨模态对齐为何必须一起解决

全模态大语言模型的时间感知是理解长视频与回答复杂问题的基础。早期视频时间定位只用视觉信息把文本描述与片段对应，在野外视频里对话环境声与背景音乐常常被忽略。当视觉与听觉互补时，只看画面或只听声音都难以还原事件含义，跨模态的时间对应成为推理的前提。

论文把任务形式化为视频音频时间三元之间的查询。设视频为 \(v\) 音频为 \(a\) 时长为 \(t\) ，绝对时间点 \(t_0, t_1, ..., t_n\) 切出区间 \((t_i, t_{i+1})\) ，对应视频片段 \(v_i\) 与音频片段 \(a_i\) ，组成三元组 \(D_i\) 。6 个子任务由此导出，视频到时间与音频到时间要求输出区间，时间到视频与时间到音频要求输出描述，视频到音频与音频到视频要求由一侧模态描述同时刻另一侧内容。前四者为显式定位，后两者为隐式跨模态对齐。

下面示意图用同一厨房示例贯穿 6 个方向，顶部时间轴标出 120.0 s 到 131.9 s ，胶片条中红框对应人物双手试图打开塑料袋，下方蓝色波形为同步音频。左下三角形把视频音频时间连成双向边，右侧 3 个问答框分别演示由视觉查时间由时间查音频由音频查视频，答案在原文中给出油多笑声等细节，便于初学者建立输入输出对应。

[![原论文 Figure 1：Illustration of the audiovisual temporal grounding task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c30c1388d5ac/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c30c1388d5ac/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：视听时间定位任务示意三元关系与三类问答示例定位描述跨模态对应（原论文 Figure 1）。*

像素中顶部橙色箭头从左向右标出 120.0 s 与 131.9 s ，五格胶片下方紧贴连续波形，红框恰好框住第四格挣扎打开塑料袋的特写。左下 3 个圆圈分别标注时间视频音频，箭头均为双向。右上问答框提问该视觉对应的起止时间并回答 120.0 s 到 131.9 s ，中间问答框由该区间查询音频并回答人物说话与轻笑，下方问答框反向由音频查询视觉并回答同一开袋动作，三色文字区分时间视觉音频线索。

已有主流路线存在具体瓶颈。纯视觉大语言模型或只推理帧序号或加入绝对时间编码，难以利用音频。可听可见模型多用可学习时间位置嵌入或专用时间编码器，需要大量时间标注才能从零学到细粒度敏感。加水印再做字符识别的方案增加了额外识别负担。数据集方面，多数基准只有视觉标注，含音频的事件标签粗糙或缺少分离的音频与视频描述，无法独立考核模态内与跨模态能力，也未评测听到什么对应看到什么这类隐式感知。

### 文本时间戳交错如何让视频音频与绝对时间同轴

#### 主干与改动点信号规格

ChronusOmni 以 Ola 为起点，主干为 Qwen-2.5-7B 量级，视觉编码器为 OryxViT ，每段输入视频均匀采样 64 帧。音频侧同时使用 Whisper-Large-V3 负责语音与 BEATs 负责声音音乐，两路嵌入在通道维拼接后再降采样 10 倍以缩短长度。视觉与音频特征各经两层感知机适配器映射为统一编码，再与文本提示一起送入大语言模型解码器。与最近基线相比，核心增量不是更换编码器，而是在三者之间显式插入可读时间戳并按时间步交错排列。

时间戳采用文本形式 second{t} ，例如 126 s 视频按 2 s 间隔采样得到 64 个标记，从 second{0.0} 到 second{126.0} ，直接编码为文本编码参与注意力。这种做法保留绝对数值含义，避免从零学习位置嵌入，也避免在画面上叠加水印再识别。原文未披露每帧视觉编码数每段音频编码数与通道维度，因此无法给出精确张量形状，只能描述相对顺序与降采样倍数。

#### 1 秒样本的端到端张量流

设想一段平均 226 s 长视频中的 1 秒切片，其绝对起点为 \(t_i\) ，终点为 \(t_{i+1}\) 。第一步取出该时刻附近采样帧经视觉编码器得到一组视觉编码，记为 \(V_i\) 。第二步取出同一秒音频波形分别经语音编码器与声音音乐编码器得到两组特征，在通道维拼接后按 10 倍降采样得到音频编码 \(A_i\) 。第三步把该秒起点文本时间戳编码为 \(T_i\) 。第四步按 \(I = [T_1, V_1, A_1, T_2, V_2, A_2, ...]\) 交错拼接，末尾再拼接任务文本提示。第五步由大语言模型自回归输出区间或描述，区间要求形如 second{起点}-second{终点} 。原文未披露每组编码长度与隐藏维度，复现时需自行设定。

下图左侧展示时间轴同时向上引出视觉分支与向下引出音频分支，紫色块为视觉编码，绿色块为音频编码，橙色块为时间编码。右侧虚线框把 3 类编码按时间编码 1 加视觉编码加音频编码加时间编码 2 的顺序展开，末尾为文本提示，下方为音频查视频的提问示例，上方为输出视频描述示例，中间为大语言模型与强化学习标注，便于对照数据流向。

[![原论文 Figure 3：The architecture of ChronusOmni.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91b89bf09524/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91b89bf09524/figure-3.png)

*论文图 3：交错编码架构示意时间视觉音频三类编码按时间步交替送入大语言模型（原论文 Figure 3）。*

像素右侧图例明确区分四色，橙斜线为时间编码，紫竖条为视觉编码，绿横条为音频编码，浅蓝为文本编码。虚线框内可见 3 个时间编码各后跟四块紫色与两块绿色，省略号后接两块浅蓝提示。黑色箭头从时间编码 1 时间编码 2 时间编码 3 向上指向对应色块，文本提示箭头指向上方序列。大语言模型为白色圆角矩形，右侧黄色底标注强化学习，上下箭头分别连接输入序列与输出答案框，左侧采样帧上蓝色圆点与时间轴蓝色圆点对齐表示取帧时刻。

### 两阶段渐进优化如何把连续时间变成可学习的奖励

#### 监督微调的任务与数据分工

第一阶段为时间感知监督微调。模型在视频与音频密集描述任务上训练，对每对视频音频输入定位事件并输出时间边界视觉描述与音频描述，使交错的时间文本标记与视觉听觉表征在同一时间轴上建立对应。该阶段以预训练视听模型为起点，只更新大语言模型主体，所有视觉与音频编码器及适配器保持冻结，使时间感知能力的提升集中在语义整合层面。数据混合为 How2 取 10,000 片段做视听语音识别任务，AVSD 按对话轮次拆分为问答取 30,000 对做视听问答，ChronusAV 取 30,000 视频做密集视频与音频描述，共 70,000 样本训练一轮。密集描述同时要求边界与两种模态文字，促使模型兼顾定位与内容理解。

论文指出仅用监督微调存在两点局限。时间本是连续变量，分类式似然把它当作离散标签，忽略数值大小与距离结构，预测偏 0.5 s 与偏 50 s 受到的惩罚难以区分。训练时长期暴露标准前缀，模型容易依赖模式记忆而非精确对齐边界，推理时遇到未见表述即出现边界漂移。这种局限说明需要直接面向任务结果的奖励信号，以弥补离散标签与记忆依赖带来的定位不稳，为引入强化学习提供依据。

#### 强化学习的奖励与精修分工

第二阶段采用分组相对策略优化的强化学习，直接在视听时间定位任务上训练。对每段未剪辑视频随机选一个片段，按 6 个子任务之一构造问答，共用 4,000 对问答训练 1,000 步。定位类子任务视频到时间与音频到时间采用预测区间与真值区间的交并比作为奖励，区间重叠越大奖励越高，完全不交则为零，边界越准得分越高。格式奖励要求输出严格符合 second{起点}-second{终点}，正确得 1 错误得 0，与交错表示中的文本时间设计保持一致，保证时间写法可被解析。

描述类子任务时间到音频视频到音频时间到视频音频到视频采用 METEOR 文本指标作为奖励，比较预测描述与真值描述的一致性。该指标最初为机器翻译评价，兼顾准确率与召回并对词序与同义有一定容忍，常用于视频描述评价。此处它把离散的文字质量转化为可优化的标量信号，引导模型在正确时间范围内生成更完整的跨模态细节，避免漏写关键声音或画面要素，使文字内容与时间范围相互约束。

综合两阶段安排，监督微调负责建立视频音频与时间的三元对应，强化学习负责以任务奖励打磨边界精度与描述质量。交并比奖励约束时间数值的重合程度，格式奖励保证时间写法规范，文本奖励约束跨模态内容的完整程度，三者共同克服离散化与暴露偏置。该策略有效缓解监督微调的边界模糊，使定位更准且视听对应更紧密，为复杂长视频中的细粒度时间感知奠定基础。

### ChronusAV 与 LongVALE 上的定位精度与描述质量

#### 评测协议与公平性前提

ChronusAV 测试集包含 2,000 个视频，每个视频随机选一个片段构造 6 个子任务问答，共 12,000 对并经人工核验。定位类用召回率 R@0.5 与 R@0.7 ，即交并比超过阈值的召回比例，阈值越高越严格。描述类用 BLEU-4 ROUGE-L 与 METEOR ，数值越大表示与真值描述越接近，其中后两者对召回更敏感。LongVALE 包含全模态定位密集描述与片段描述 3 类任务，指标含 R@0.3 R@0.5 R@0.7 平均交并比 SODA_c CIDEr METEOR BLEU-4 与 ROUGE-L 。公平性上 Qwen3-Omni 对比为 30B-A3B 其余多为 7B 量级，部分基线另有在自建训练数据上的微调版，视觉单独评测时只用视频输入，Charades-STA 因训练数据混入同源视频而采用一轮强化微调后比较。

下表为原文 Table 2 的精简摘录，仅列出 4 个可运行模型与 6 个代表性指标，完整 Table 2 包含更多基线与 BLEU-4 ROUGE-L 等列，本精简表未列出。定位类取 R@0.7 ，描述类取 METEOR ，便于在同一量纲下比较高精度定位与跨模态描述能力。表中微调版指在自建训练数据上进一步微调的基线。

| 模型 | V2T R@0.7 | A2T R@0.7 | T2V METEOR | T2A METEOR | V2A METEOR | A2V METEOR |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3-Omni | 21.80 | 33.10 | 1.62 | 1.20 | 1.25 | 1.49 |
| Qwen2.5-Omni 微调版 | 34.20 | 35.30 | 1.78 | 3.90 | 2.91 | 1.87 |
| ARC-Hunyuan-Video 微调版 | 38.05 | 56.55 | 1.60 | 1.69 | 1.11 | 1.48 |
| ChronusOmni | 45.95 | 79.85 | 2.12 | 4.50 | 3.27 | 2.12 |

精简表显示 ChronusOmni 在 6 个代表列上均高于所列 3 个对照。音频到时间 R@0.7 达到 79.85 ，明显高于微调版 ARC 的 56.55 与微调版 Qwen2.5-Omni 的 35.30 。视频到时间 R@0.7 为 45.95 ，高于 38.05 的次优值。4 个描述列中时间到音频与视频到音频优势较明显，时间到视频与音频到视频仍保持领先但绝对数值较小，说明跨模态描述整体仍是难点。原文报告相对次优平均增益 17.3% ，该平均覆盖全部指标而非仅本表六列。

下表为原文 Table 3 的结构化呈现，当前可用结构化证据仅包含表头与 LongVALE-LLM 一行，原文完整 Table 3 包含 TriSense ARC-Hunyuan-Video Qwen3-Omni 与 ChronusOmni 等多行，本精简表未列出。阅读时应以该完整表的零样本对比为准，此处仅用于确认指标体系包含全模态定位密集描述与片段描述 3 组任务。星号表示该模型在 LongVALE 训练集上训练过，其余为零样本结果。

| Model | R@0.3 | Omni-TVG R@0.5 | Omni-TVG R@0.7 | mIoU | SODA_c | Omni-DVC CIDEr | Omni-DVC METEOR | BLEU-4 | Omni-SC ROUGE-L | Omni-SC CIDEr | METEOR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LongVALE-LLM* [16] | 15.7 | 8.6 | 3.9 | 11.0 | 2.8 | 7.9 | 4.7 | 5.6 | 22.4 | 20.3 | 10.9 |

该表的教学价值在于指标方向。Omni-TVG 用 R@0.3 R@0.5 R@0.7 与平均交并比，数值越大定位越准。Omni-DVC 用 SODA_c CIDEr 与 METEOR ，Omni-SC 用 BLEU-4 ROUGE-L CIDEr 与 METEOR ，均为越大越好。原文称 ChronusOmni 在零样本下平均相对次优零样本增益 28.8% ，在 Omni-TVG 平均交并比上达到 34.5% ，并在多数指标上超过在该训练集上训练过的 LongVALE-LLM ，表明自建数据带来的跨数据集泛化，而非仅拟合本域分布。

下表为通用视频与音频理解对照，比较起点 Ola 与 ChronusOmni 在 6 个基准上的准确率与词错误率。Video-MME 为准确率越高越好，LibriSpeech 与 VisSpeech 为词错误率越低越好，其余三项为准确率越高越好。该表保留可运行的起点与改进后模型，可直接反映时间建模是否损害通用能力。

| Model | Video-MME LibriSpeech VisSpeech MUSIC-AVQA WorldSense Daily-Omni (ACC ↑) | (WER ↓) | (WER ↓) | (ACC ↑) | (ACC ↑) | (ACC ↑) |
| --- | --- | --- | --- | --- | --- | --- |
| Base (Ola) | 62.7 | 3.2 | 12.3 | 62.2 | 46.7 | 60.1 |
| ChronusOmni | 62.4 | 3.5 | 9.1 | 66.0 | 47.8 | 72.3 |

数据显示通用能力基本保持并在视听联合任务上提升。Video-MME 从 62.7 到 62.4 略降，LibriSpeech 词错误率从 3.2 到 3.5 略升，幅度均小。VisSpeech 词错误率从 12.3 降到 9.1 ，MUSIC-AVQA 准确率从 62.2 升到 66.0 ，WorldSense 从 46.7 升到 47.8 ，Daily-Omni 从 60.1 升到 72.3 。论文据此认为交错表示与时间优化未损害单模态能力，反而增强了视听联合推理，但缺少人工听测与方差区间，自动指标与真实听感的差距仍需注意。

下组雷达图把 ChronusAV 6 个子任务与 LongVALE 多指标放在同一画面，上为 ChronusAV 下为 LongVALE ，外圈越大表示越好。导读时先看图例区分 6 条折线，再沿径向比较同一轴上的相对位置，注意上下两图的轴量纲不同，定位召回为 100 分制而描述指标多为个位数，不能跨轴比较绝对大小。

[![原论文 Figure 2：Performance Comparison on ChronusAV and LongVALE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91ca313bdf3b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91ca313bdf3b/figure-2.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 2（完整原页）。

*论文图 2：两组雷达图对比多模型在六个子任务与长视频基准上的得分轮廓（原论文 Figure 2）。*

像素上图六轴分别为 V2T R@0.7 A2T R@0.7 T2V METEOR T2A METEOR V2A METEOR 与 A2V METEOR ，深紫色 ChronusOmni 折线在 6 个方向均包在最外，数值标注 45.95 79.85 2.12 4.50 3.27 与 2.12 与主表一致。下图多轴包含 Omni-TVG R@0.3 R@0.5 R@0.7 平均交并比与密集描述片段描述指标，ChronusOmni 同样在最外，TriSense 粉线在部分描述轴接近但定位轴差距大。微调版折线比未微调版明显外扩，说明自建数据本身有效，但仍未达到 ChronusOmni 轮廓。

下组定性案例取自 ChronusAV 基准，左侧为音频到时间，右侧为视频到音频。导读时先看左侧 218 s 时间线与 4 条区间，再看右侧 120.0 s 到 131.9 s 片段的真值描述与两条基线描述，红色标注缺失与多余信息，绿色为 ChronusOmni 输出，便于把数值增益对应到具体错误类型。

[![原论文 Figure 4：Qualitative results. The sample is from the ChronusAV benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91b89bf09524/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/91b89bf09524/figure-4.png)

*论文图 4：两组定性案例对比边界定位与跨模态描述的缺失与多余问题（原论文 Figure 4）。*

像素左侧真值为 201.7 到 217.9 ，ARC 预测为 32 到 208 区间过大，Qwen3-Omni 预测为 302 到 317 已超出 218 s 视频长度并用虚线表示越界，ChronusOmni 预测为 201.6 到 217.9 几乎重合。右侧真值包含说话塑料包装摩擦声铃声与轻笑，ARC 只写出巨大嘶嘶摩擦声遗漏后半段，Qwen3-Omni 写出开袋摩擦与说话但添加盘外搅拌声，ChronusOmni 写出说话塑料摩擦巨响与笑声，与真值最接近。2 例共同说明显式文本时间有助于抑制越界幻觉，交错对齐有助于限定在查询区间内生成完整序列。

### 交错表示与两阶段训练各自带来多大增益

消融围绕时间交错编码、监督微调与强化学习三者展开。时间交错编码按每一时间步并置时间戳文本、视觉标记与音频标记，序列形如时间、视觉、音频交替出现。视觉侧从每段输入均匀采样 64 帧，音频侧将语音编码与声音音乐编码沿通道拼接后再降采样，时间侧以 second{t} 文本形式给出绝对时刻，三者在送入大语言模型前按时间对齐。去掉该模块后视频到时间 R@0.5 从 63.15 降到 16.05，下降 47.10，音频到时间 R@0.5 从 90.50 降到 26.05，下降 64.45，其余描述指标同样大幅回落。说明若不按时间步并置，绝对时间信息在注意力中被稀释，模型难以建立细粒度对应。

两阶段优化分工不同。第一阶段监督微调在视频音频密集描述任务上训练，要求模型同时输出事件边界、视觉描述与音频描述，使时间、视觉、音频三者的对齐结构初步成形。第二阶段强化学习直接面向 6 个子任务，对定位类输出采用预测区间与真实区间的交并比作为奖励，并以 second{start}-second{end} 格式奖励约束输出形式，对描述类输出采用 METEOR 作为奖励。去掉监督微调后模型仍保留基本跨模态定位，但在时间描述类任务上下降明显。去掉强化学习后所有子任务严重退化，定位召回与描述指标均远低于完整模型，说明分类式微调难以学到连续边界的距离结构，而奖励直接优化了任务目标。

完整模型在 6 个子任务上均为最高，验证三者缺一不可。原文未报告多次随机种子的方差与置信区间，描述类指标绝对值较小，0.2 到 0.5 的差距是否稳定无法判断。未做编码器解冻与否、适配器层数、采样帧数、降采样倍数的敏感性分析，也未消融语音与声音音乐两路音频各自的贡献。所有描述评价依赖 BLEU-4、ROUGE-L、METEOR、CIDEr 等自动指标，没有人工听测 MOS（平均意见分）或成对比较，无法确认文本得分提升是否对应人耳可感知的对齐改善。

### 结论成立的前提代价与尚未验证的部署边界

结论成立依赖若干具体前提。ChronusAV 来自 Panda-70M 英文视频，时长 60 s 到 600 s，平均 226 s，共 47,000 个视频、677,000 个片段、2,922 小时，覆盖 15 个领域。构建时先切分基础视觉场景再合并语义相近片段，音频按相同时间戳切分，仅保留含 5 到 30 个片段的样本。测试集取 2,000 个视频，每个视频抽取一个片段生成 6 个子任务问答，共 12,000 对问答并经人工核验保证答案唯一。

训练标注主要由模型生成，仅 1,000 个片段经人工抽查，视频准确 96.1%、音频准确 93.5%，无或轻微跨模态泄露占比分别为 99.3% 与 97.5%。大规模自建数据的质量增益已被微调版基线验证，但换到其他语种与更长视频时是否保持仍未验证。模型以 Ola 为骨干，视觉编码采用 OryxViT，音频编码同时采用语音编码与声音音乐编码并沿通道拼接，视觉与音频特征经两层感知器适配器映射后送入大语言模型。

训练时只更新大语言模型主体，编码器与适配器冻结。监督微调混合 How2 的 10,000 个片段、AVSD 的 30,000 对问答与 ChronusAV 的 30,000 个视频，共 70,000 个样本训练一轮。强化学习在训练集内每个视频抽取一个片段构成 6 个子任务之一，共 4,000 对问答训练 1,000 步。推理时需同时运行视觉音频双编码器与大语言模型，原文未披露延迟、首次响应时间、实时系数与显存占用。

评测多为离线整段输入，未说明分块流式前瞻窗口与缓存策略，小时级视频与实时交互场景不在结论范围内。复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，本次未发现经可用性验证的作者资源，不得视为已公开。视觉单独评测沿用视频输入，音频单独评测仍依赖原流水线，缺失模态下的鲁棒性未系统测试。若任务以高精度跨模态定位为主，交错时间戳与交并比奖励值得优先引入。若任务以通用问答为主，需权衡双音频编码与 64 帧输入的计算开销，并补做人工听测与多次运行方差后再做上线决策。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧移仅说明每视频均匀采样 64 帧音频经拼接后降采样 10 倍其余帧率码率与延迟 RTF 均未披露
- **训练与评测数据**：训练混合 How2 取 10,000 片段 AVSR AVSD 取 30,000 问答 AVQA ChronusAV 取 30,000 视频密集描述共 70,000 样本一轮强化阶段用 4,000 问答训练 1,000 步评测用 ChronusAV 2,000 视频 12,000 问答 LongVALE 零样本等
- **算力与训练耗时**：原文未披露 GPU TPU 型号数量与训练耗时仅说明以 Ola 为起点只微调大语言模型主体编码器与适配器冻结
- **核心超参数与配置**：原文未披露优化器学习率批量大小仅披露视觉 64 帧音频降采样 10 倍两层感知机适配器奖励用 IoU 格式约束与 METEOR 文本指标
- **推理速度与部署开销**：原文未披露 RTF 延迟显存与参数量仅说明 Qwen3-Omni 对比为 30B-A3B 其余多为 7B 量级视觉单独评测时只用视频输入
- **开源产物与协议状态**：本次未发现经可用性验证的作者代码权重数据或演示链接不得视为已公开复现需按论文描述自行实现
- **附录与补充材料要点**：原文称更多数据集构造统计与案例见附录但本次输入未包含附录细节测试集经人工核验精修其余未披露许可限制

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4007`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4007) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4065.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ChronusAV六子任务全面领先，A2T R@0.7达79.85大幅超越次优56.55，V2T亦明显领先。

- 核心优势：LongVALE零样本mIoU34.5超越次优26.9且密集描述全面领先，验证跨数据集泛化能力。

- 核心优势：直接消融显示去掉交错词元与GRPO后定位与描述严重退化，证明组件因果必要性。

- 主要短板：描述质量仅用BLEU/ROUGE/METEOR自动指标评价，无人工主观听测对照支撑感知主张。

- 主要短板：未提供代码、权重与数据集获取链接及许可证，无可验证官方URL致核心产物不可达。

- 主要短板：未披露学习率、优化器、批量、硬件时长与解码配置，训练代价与复现步骤缺失较多。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
