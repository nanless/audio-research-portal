---
title: "AVSCap: Orchestrating Audio-Visual Synergy for Omni-modal Video Captioning"
date: 2026-12-04
draft: false
description: "针对全模态视频描述中模态割裂与重语音轻非语音的问题，AVSCap 用解耦再融合构造 130,000 条监督并以混合奖励强化 7B 模型，在 AVSCapBench 上以 60.44 召回与 56.42 调整分接近商用系统并领先开源基线，代价是仅限英语短视频且长视频与稠密采样下仍衰减。"
tags: ["基准测试", "数据集", "可验证奖励强化学习", "音频字幕生成", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "协同绑定如何让视频描述听见音乐与音效"
paper_digest_original_title: "AVSCap: Orchestrating Audio-Visual Synergy for Omni-modal Video Captioning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1433"
paper_digest_workbench_source_sha256: "9883f080cd169ec4903a5595eaf1ede759721002ca5810e524483b86b2f889c6"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1433/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1433.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对全模态视频描述中模态割裂与重语音轻非语音的问题，AVSCap 用解耦再融合构造 130,000 条监督并以混合奖励强化 7B 模型，在 AVSCapBench 上以 60.44 召回与 56.42 调整分接近商用系统并领先开源基线，代价是仅限英语短视频且长视频与稠密采样下仍衰减。"
paper_digest_reader_sections: [{"heading":"只列画面与只转写语音为何形不成可用视频描述","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先分开锚定再融合编排的总流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三步校验如何拦住标签丢失与虚假绑定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"有监督微调铺底与混合奖励强化的分工","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主基准与跨基准评测显示的增益与适用前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"加音频数据与换提示词时增益是否稳定","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"英文与短时长之外的部署仍需验证","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanjing University, Nanjing, China"],"name":"Yanghai Wang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Jiahao Wang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Jiafu Tang"},{"affiliations":["Kling, Beijing, China"],"name":"Yuanxing Zhang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zhe Cao"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Hanyan Bian"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zijie Zhang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Weiliang Luo"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zhiyu Pan"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zixuan Dong"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Jiaheng Liu"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Zhaoxiang Zhang"}]
paper_digest_abstract_sha256: "51ce84e049ba1f1752703f0f9d6778bf0739ba011d0a7590bf15488212a69d9f"
paper_digest_sidecars: {"citation.bib":{"sha256":"b456774d003ed8fd149b28fc527726e0ccc39781db9d0c5f881a77b3033425a1","url":"/audio-research-portal/client/papers/2026-12-04/conference-fc4cac62452ec7eb27fe1c81/citation.bib"},"citation.json":{"sha256":"b74903ca14496e3f7810ea72015bbca2a6f1f38078f1db96f3228f2cd2e9c633","url":"/audio-research-portal/client/papers/2026-12-04/conference-fc4cac62452ec7eb27fe1c81/citation.json"},"citation.ris":{"sha256":"7f84d4a92367546ac0f00b442206cd0e62c47719cbafb79c8da89ea7a8ab1cba","url":"/audio-research-portal/client/papers/2026-12-04/conference-fc4cac62452ec7eb27fe1c81/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1d4c7ca36215dcdd996c85aaac35e1297812470021b10991e13b584efca12cf9","url":"/audio-research-portal/client/papers/2026-12-04/conference-fc4cac62452ec7eb27fe1c81/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1433"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1433"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1433"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1433/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1433.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5add3cfc3fea460f0694d2fa012a8ff2dff4f55e4c744fa6933bffc360c4ed32"
paper_digest_api_reader_plan_sha256: "48a52af525649155268035cb3e0adaa641ac9d192887fefaac3d1fe21c494c40"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4d98080279726ae6b29fadfa17e2c48a1e372e85a0d1d708693f852e8b825d29"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "de1e843992d6991e6667af7b3cf5f518e33ac3067c68e5c611dd1860e195085a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1e76c3fca2c62d97f735889f559df9468aff241a09e196ace681542e7a64576d"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c4e1f0b6b327bd0b5bd10ad11e92b742fc63e92472a9bc69dae63ad34a4d3ceb"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 协同绑定如何让视频描述听见音乐与音效

> 英文题目：*AVSCap: Orchestrating Audio-Visual Synergy for Omni-modal Video Captioning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1433`
> DOI：`10.18653/v1/2026.emnlp-main.1433`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1433/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1433.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yanghai Wang：Nanjing University, Nanjing, China
- Jiahao Wang：Nanjing University, Nanjing, China
- Jiafu Tang：Nanjing University, Nanjing, China
- Yuanxing Zhang：Kling, Beijing, China
- Zhe Cao：Nanjing University, Nanjing, China
- Hanyan Bian：Nanjing University, Nanjing, China
- Zijie Zhang：Nanjing University, Nanjing, China
- Weiliang Luo：Nanjing University, Nanjing, China
- Zhiyu Pan：Nanjing University, Nanjing, China
- Zixuan Dong：Nanjing University, Nanjing, China
- Jiaheng Liu：Nanjing University, Nanjing, China
- Zhaoxiang Zhang：Institute of Automation, Chinese Academy of Sciences, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 全模态视频字幕生成的输入是包含画面的视频流与包含人声话语、音效和音乐的音频流，输出是描述视觉动作、声音事件及其随时间共同演化的稠密段落。现有大模型存在两种失效，一是模态隔离，把音频与视频当作弱耦合通道并列提及，缺少 while、as 等时间关联表达，形成信息丰富但关系贫乏的字幕，二是语音中心偏置，声学表示被自动语音识别主导，对碰撞声、环境声和音乐欠描述。现有评测也多奖励独立识别，缺少对音频子类型与跨模态绑定的考核。

**核心思路与方法架构：** 与最接近的基线 Qwen2.5-Omni-7B 相比，实质增量是保留基座而新增显式绑定的数据监督与奖励优化，再以事件级基准度量协同。沿一条 60 秒视频追踪，输入以 1 FPS 采样得到约 60 帧画面与完整音轨，视觉分支仅描述环境、人物、动作、交互、运镜和 OCR 并在声音相关位置插入 [AUDIO] 占位，音频分支分别输出带编号的人声话语、音效和音乐事件，融合模块把每个编号事件对齐到对应占位并插入原文标签，保留人声逐字内容。随后在 AVSCap-130K 上做监督微调建立基线，再在 2,000 个不重叠视频上做组相对策略优化，以长度、语音召回和协同召回联合奖励直接优化声学完整性与绑定，论文未说明冻结层、优化器与调度细节。

**关键实验与核心代价：** 在包含 1,226 个视频的 AVSCapBench 上，采用视觉、音频和协同三类事件召回率 Recall，以事件数加权得到总分，AVSCap-7B 总分 60.44% 高于 Qwen2.5-Omni-7B 的 21.53%，高于开源专用模型 AVoCaDO-7B 的 49.31%，接近 Gemini-3-Pro 的 60.97% 与 Gemini-3-Flash 的 60.54%，其中协同召回 57.70% 高于 Qwen2.5-Omni-7B 的 7.00% 和 AVoCaDO-7B 的 29.13%，音频总体 64.30% 高于 AVoCaDO-7B 的 61.07%，但人声话语 69.45% 略低于 AVoCaDO-7B 的 70.42%，音乐 40.36% 低于 TimeChat-Captioner-7B 的 44.46%。跨基准上 Daily-Omni 问答准确率 83.2% 高于 ASID-Captioner-7B 的 61.2%，UGC-VideoCap 音频 82.4% 与细节 82.9% 为开源最高，但平均 81.1% 略低于 ASID-Captioner-7B 的 81.2%。主导收益来自 GRPO，将监督数据从 65K 扩至 130K 在 AVSCapBench 上仅从 56.38% 变为 57.49%，而加 GRPO 后达到 60.44%，10K 音频中心数据使音乐从 35.98% 变为 39.50%，音效从 26.35% 变为 29.80%。方法代价具体可查，监督微调以批量 128 训练 2 轮、GRPO 以批量 64 训练 1 轮且每次采样 8 个回答，训练在 16 张 NVIDIA H200 GPU 上完成，推理与训练均以 1 FPS 采样且单帧至多 512×28×28 像素，总像素受 32K 上下文限制为 25600×28×28，评测依赖 Gemini-3.1-Pro 判定，幻觉校正后 AVSCap-7B 为 56.42% 仍保持排序。

**适用边界与深读导览：** 结论成立前提是英文短视频且同时包含话语、音效和音乐，不覆盖无语音、无音乐、非英文对话与超长视频，随时长增长三类开源模型总分一致下滑，4 FPS 密集采样反而使开源模型退化。欲深究解耦标注与融合规则、三种奖励公式与事件分解判定标准，可查阅下文方法概述和架构与细节详述及附录 D 的完整提示词。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只列画面与只转写语音为何形不成可用视频描述

全模态视频描述的输入是一段同时带有画面与声音的短视频，输出是一段连贯的稠密段落，既要写清环境人物动作交互镜头运动与可见文字，也要逐条记录人类语音音效与背景音乐，并在时间对齐处用而同时伴随等关联词把视听事件绑在一起。原文用 3 条标准定义高质量描述，分别是覆盖语音音效音乐的声音完整性，覆盖场景人物动作交互的画面完整性，以及把锤落与撞击声等对应起来的视听协同。已有大模型常把 2 流当作松散耦合的观察，只并列动作与声音却不写时间关系，也常被语音转写主导而漏写碰撞摩擦与音乐变化。已有评测多奖励独立识别，只要分别写对画面与声音就能得高分，对背景音效与音乐的考核不足。为看清新旧评测的覆盖差异，先对比 4 套基准的功能与规模。

| Benchmark | #Videos | Avg. D | AVS | Sub-T |
| --- | --- | --- | --- | --- |
| UGC-VidCap | 1,000 | 23.9s | ✗ | ✗ |
| Omni-Cloze | 2,340 | 34.2s | ✓ | ✗ |
| v-SALMONN2 | 483 | 50.8s | ✗ | ✗ |
| AVSCapBench (Ours) | 1,226 | 60.1s | ✓ | ✓ |

精简子表保留了视频数平均时长与协同及亚类两列。仅有 AVSCapBench 的 1,226 个视频平均 60.1 s 在音频画面协同与音频亚类四项全部支持，其余 3 套均有缺失。UGC-VidCap 的 1,000 个视频平均 23.9 s 不考核协同与亚类，Omni-Cloze 的 2,340 个视频平均 34.2 s 支持协同但不支持亚类，视频 SALMONN-2 测试集的 483 个视频平均 50.8 s 同样缺失协同与亚类。更长平均时长加上全覆盖意味着模型不能靠分别罗列画面与语音拿高分，必须写出跨模态的时间对应，这正是后文训练要补的短板。

如果只看功能打钩还不够直观，可以看 5 组条形对比的像素。该图分为总词元音频词元音频占比音乐占比音效占比 5 组，每组 4 条分别代表本基准与 3 套旧基准，颜色区分来源且数值直接标在条上。紫色代表本基准的条在 5 组中都是最长，提示其声音描述更密且非语音占比更高，也为后文专补音效音乐的数据设计提供了动机。

[![原论文 Figure 3：Comparison of caption characteristics across benchmarks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-2.png)

*论文图 2：四套基准的描述长度与音频占比对比，紫色本基准在总词元音频词元与音乐音效占比上均明显更高（原论文 Figure 3）。*

像素读数进一步确认了密度差异。总词元本基准为 1,258.3，旧基准分别为 223.5 与 563.1 及 773.4。音频词元本基准为 505.1，旧基准仅为 45.0 与 189.2 及 245.5。音频占比本基准为 40.14%，旧基准为 20.15% 与 33.60% 及 31.74%。音乐占比本基准为 22.81%，旧基准为 14.92% 与 7.19% 及 1.74%。音效占比本基准为 34.22%，旧基准仅为 2.41% 与 6.52% 及 2.57%。这种对音乐与音效的系统性放量说明旧基准的声音监督稀疏，后文 10,000 条音频增强与协同奖励正是针对这一结构缺口。

### 先分开锚定再融合编排的总流程

为得到上述稠密监督，原文用解耦再融合的流程从 40,000 个短于 2.5 min 的视频起步，每个视频先各配一条视觉描述与一条音频描述，再融合成一条全模态描述，另加 10,000 条纯音频描述专补音效与音乐。视频来源包括 AVoCaDO-107K 与 ASID-1M 及 FineVideo 与 TimeChatCap-40K 及 Movie101。模型以 Qwen2.5-Omni-7B 为起点，先做有监督微调打底，再用 2,000 个不重叠视频做分组相对策略优化，评测则把真值拆成视觉音频协同 3 类原子事件算召回。从左到右看构造流水线最能看清分支如何分合。

[![原论文 Figure 2：Overview of the AVSCap-130K data construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-1.png)

*论文图 1：从 40,000 个短视频到三类标注再到三重校验的解耦再融合流水线，输出 130,000 条监督（原论文 Figure 2）。*

像素从左到右分为五栏。最左输入栏显示 40,000 个短视频示例。第一步上支输出带 [AUDIO] 占位符的视觉段落，下支输出按语音音效音乐分类的音频标签。第二步把占位符与波形及 3 类标签对齐，用 As 与 At the same time 等关联词把产品包装摩擦声与低音量电子乐等写进同一句，并保留原始标签编号。第三步做三重校验，第一格查标签编号是否各出现一次且计数匹配，第二格用 Qwen3-32B 查融合句是否与源音频语义一致，第三格查是否同时含音频事件与对应画面语境，不合格标 Fail 丢弃，合格标 Pass 进入最右输出栏的 40,000 条视觉与 40,000 条音频及 40,000 条融合加 10,000 条音效音乐。

训练与评测的信号规格需要如实交代。视频统一以 1 fps 采样，单帧上限为 512 × 28 × 28 像素，总像素上限为 25,600 × 28 × 28，基座上下文窗口为 32,000 词元。音频采样率帧率步长码率与声学特征维度原文未披露，无法给出逐模块张量形状，只能说明分支在占位符与标签编号处汇合。推理时本地模型统一用 1.0 fps 与温度 0.0 及重复惩罚 1.05 及最大 2,048 词元，商用系统走接口调用，评测裁判用 Gemini-3.1-Pro，延迟与吞吐及显存原文未披露。

### 三步校验如何拦住标签丢失与虚假绑定

#### 任务界定与数据来源

优质全模态描述按 3 条标准界定。声音完整要求覆盖人类语音、音效与音乐 3 类听觉信息。视觉完整要求描述环境、人物、动作、物体交互、镜头运动与屏显文字。协同绑定要求把声音事件与画面事件用时间关系连起来，例如锤子落下与撞击声对应。视频从 AVoCaDO-107K、ASID-1M、FineVideo、TimeChatCap-40K 与 Movie101 收集，共 40,000 个短视频并过滤到 2.5 分钟以内，每个视频配视觉描述、音频描述与融合后全模态描述，再加 10,000 条纯音频详述，共同构成 130,000 条规模的训练语料。

#### 解耦锚定与跨模态编排

第一步解耦单模态锚定的关键是互不干扰。两路解析均使用 Gemini-3-Flash 完成。视觉解析器只看画面，抽取环境人物动作交互镜头运动与屏显文字，发现应配音频的片段只插入空占位符而不写任何声音内容，以此保留时间锚点。音频解析器只听声音，分别抽取人类语音、音效与音乐，语音要求逐句转写含重复与语气词，音效按既有音效标注风格写质地强度节奏，音乐按既有音乐标注风格写风格配器情绪变化。每条音频事件按类型编号，避免后续融合时错位。

第二步跨模态融合负责把锚点填实。融合模块仍使用 Gemini-3-Flash，把每条音频事件对齐到最合适的空占位符或邻近视觉语境，在匹配的时序位置插入内容，不省略不重复不改写原意。所有原始标签编号必须原样保留一次，语音内容必须逐字保留并自然融入叙事。关联必须显式，使用当……时、在……同时、伴随等时间连接表达把画面与声音连起来，而不是把两类描述简单并列。段落保持 1 至 4 段，只在重大场景切换时分段，维持高信息密度。

#### 自动校验与质量抽检

第三步自动校验负责拦住 3 类错误。第一重音频标签保全检查源标签编号是否在融合后各出现一次，且 3 类计数与源一致，缺失重复错位直接丢弃。第二重标签事件一致性使用 Qwen3-32B 校验每个带标签句子是否与源音频语义一致，过滤幻觉重复与时序错放。第三重局部协同校验检查带标签句子是否同时包含音频事件与对应视觉语境，并含时间或伴随提示，只保留双模态又形成绑定的句子。

教学例子是车门关闭配金属撞击声，合格写法把关闭动作与撞击声写在同一时间连接之中，不合格写法把两者写成先后分离的两句。流水线的可靠性有抽检支撑。对 200 个视频比较原始输入与静音版本的视觉原子事件，事件级 F1 为 97.46%。对 200 条训练描述检查占位符，96.42% 的占位符对应真实声音事件与正确局部画面。对 200 条被过滤的融合案例复查，仅 1 例存在音频插入错位。

初始音效与音乐标注对比中 Gemini-3-Pro 事件错误率为 4.21%，Gemini-3-Flash 为 4.61%，两者接近，说明单模态听觉标注已相对稳定，两者差距很小，为后续统一使用轻量解析器提供了依据。训练与评测视频采样均为每秒 1 帧，单帧上限与总量上限遵循基座上下文约束，音频分支的采样与特征维度原文未披露，因此无法列出逐模块形状，只能确认分合点在占位符与标签编号处。

### 有监督微调铺底与混合奖励强化的分工

#### 微调铺底与音频补强

有监督微调为全模态描述铺底。基座为 Qwen2.5-Omni-7B，每个视频对应视觉描述、音频描述与协同全模态描述 3 组提示回应，使单模态感知与跨模态编排在同一轮训练中联合学习。为补非语音短板，另从 AudioCaps 与 MusicCaps 取原始音频，用同套音频流流程生成 10,000 条音效与音乐详述，与视频三元组联合打乱训练。训练做 2 轮，批大小为 128，学习率为 \(2\times 10^{-5}\)，先建立格式与基础覆盖。

数据配比决定监督密度。40,000 个短视频各带 3 类标注，合计 120,000 条图文对，再加 10,000 条纯音频详述，构成 130,000 条规模的 AVSCap-130K。视觉流锚定场景人物动作交互运镜与屏显文字，音频流分开标注语音、音效与音乐，融合时再对齐占位符并保留标签编号。只用视频三元组时语音已较完整，音乐与音效仍弱，加入纯音频后才抬升，具体增量留待消融小节统一说明。

音频补强的作用在于先听清再连对。基座本身语音转写较强，但环境声与音乐属性容易漏记，缺失的听觉细节会直接导致协同事件无法形成。针对性纯音频详述补充了质地强度节奏与风格配器情绪等描写，使模型在融合前具备更完整的听觉证据，从而把跨模态绑定从简单并列推向时间对齐，该链条与后文音乐音效召回抬升及协同分数上扬的趋势一致。

#### 策略优化与混合奖励分工

分组相对策略优化专治重复与弱绑定。优化用 2,000 个与微调不重叠的视频，参考描述仍用同套流程构造。每次查询采样 8 条候选，温度为 1.0，训练 1 轮，批大小为 64，学习率为 \(1\times 10^{-5}\)。奖励为三项求和，长度约束只做粗门限，声音完整性与事件绑定靠后两项驱动。另一基座上复现同样流程，提升幅度接近，说明增益主要来自监督与奖励设计，具体数值留待消融结合图示统一说明。

三项奖励各司其职。长度奖励在生成长度处于 200 至 2,048 时给满分，否则为零，用于拦住过短与重复崩溃。下限 200 是有效全模态描述的保守门限，低于此多为欠生成，上限 2,048 是在每秒 1 帧与 32,000 词元上下文下留足余量的安全预算，超出则易重复冗长。语音奖励用正则抽取括号内语音段，去标点后算最长公共子序列召回，惩罚省略调序与大幅改写，且全程基于规则无需昂贵评判调用。协同奖励把参考拆成协同事件，用 GPT-5 判断覆盖并算事件召回，直接鼓励保留双模态及其时间对应。三者相加构成最终奖励，使格式有效性与内容绑定同时优化。

执行边界需要明确。训练与评测视频采样均为每秒 1 帧，单帧上限为 512×28×28 像素，总量上限为 25600×28×28 像素，上下文为 32,000 词元，该采样在覆盖长视频时序的同时控制输入总量，为密集描述留出生成余量。训练使用 16 张 NVIDIA H200 GPU。推理时本地开源模型统一为每秒 1.0 帧与温度 0.0 及重复惩罚 1.05，AVSCap-7B 最大为 2,048 词元，其余多为 2,048 或 4,096 词元。原文没有报告延迟吞吐等开销，复现时应按上述采样与解码设置对齐。

### 主基准与跨基准评测显示的增益与适用前提

评测把每条真值用 GPT-5 拆成视觉音频协同 3 类原子事件，裁判用 Gemini-3.1-Pro 逐事件判覆盖，再按类型算召回，总分按事件数加权平均。事件召回只衡量覆盖，不罚多写，因此另做人工事实核查，把无视听支撑的预测记为额外幻觉，用召回减额外幻觉得调整分。3 位裁判与人工的一致性均较高，以 Gemini-3.1-Pro 最高，且三裁判给出的排序一致。为看清调整前后排序是否稳定，先看幻觉调整表。

| Model | Recall | Extra Hall. ↓ | Adjusted ↑ |
| --- | --- | --- | --- |
| AVSCap-7B | 60.44 | 4.02 | 56.42 |
| Gemini-3-Pro | 60.97 | 5.76 | 55.21 |
| Gemini-3-Flash | 60.54 | 5.80 | 54.74 |
| AVoCaDO-7B | 49.31 | 4.41 | 44.90 |
| Qwen2.5-Omni-7B | 21.53 | 2.68 | 18.85 |

在所展示的五行中，AVSCap-7B 召回为 60.44，额外幻觉为 4.02，调整分为 56.42。Gemini-3-Pro 召回为 60.97，额外幻觉为 5.76，调整分为 55.21。Gemini-3-Flash 召回为 60.54，额外幻觉为 5.80，调整分为 54.74。AVoCaDO-7B 与 Qwen2.5-Omni-7B 调整分分别为 44.90 与 18.85。因此在该子集中调整分最高为 AVSCap-7B，召回最高仍为 Gemini-3-Pro，调整后仍与商用系统相当并领先其他开源基线。为检验泛化，原文还在 2,340 个片段的完形填空基准上对比音频视觉与音视 3 类。

| Model | Audio | Visual | Audio-Visual | Overall |
| --- | --- | --- | --- | --- |
| ASID-Captioner-7B | 46.3 | 42.3 | 47.7 | 44.4 |
| AVoCaDO-7B | 49.7 | 41.5 | 48.6 | 45.3 |
| Qwen2.5-Omni-7B | 10.4 | 12.9 | 18.9 | 12.9 |
| AVSCap-7B (Ours) | 45.6 | 52.1 | 57.8 | 50.8 |

在所展示的四行中，AVSCap-7B 音频为 45.6，视觉为 52.1，Omni-Cloze 音视分项 57.8%（总体 50.8%）。ASID-Captioner-7B 四项为 46.3 与 42.3 及 47.7 及 44.4，AVoCaDO-7B 为 49.7 与 41.5 及 48.6 及 45.3，Qwen2.5-Omni-7B 为 10.4 与 12.9 及 18.9 及 12.9。因此在该子集中视觉音视与总分最高为 AVSCap-7B，音频最高为 AVoCaDO-7B，不能笼统说各列最高。跨基准的 UGC-VidCap 与 Daily-Omni 上原文报告同样领先开源并接近商用。为理解残余误差来自遗漏还是错绑，可以看 200 例的人工误差分布。

[![原论文 Figure 8：Error distribution over unmatched events. Ratios are normalized within each event type.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-7.png)

*论文图 7：四模型在视觉音频协同三类错误中的分布对比，强模型多为错写错绑而弱模型多为遗漏（原论文 Figure 8）。*

3 组堆叠条按类型内归一。视觉错误中 Gemini-3-Flash 遗漏为 32%，描述错误为 68%，AVSCap-7B 为 37% 与 63%，Qwen2.5-Omni-7B 为 72% 与 28%，MiniCPM 为 43% 与 57%。音频错误中前两者描述错误为 81% 与 88%，遗漏仅 19% 与 12%，后两者遗漏为 68% 与 79%。协同错误中前两者错误绑定为 52% 与 59%，完全遗漏为 30% 与 29%，后两者完全遗漏为 73% 与 68%。这说明弱模型多为漏写声音与协同，强模型多为细粒度错写与错绑，训练把主失败从缺失推向更细的绑定偏差。

### 加音频数据与换提示词时增益是否稳定

为验证增益来自强化还是单纯加数据，原文对比了减半微调全量微调与加强化三档。减半做法是从 AVSCap-130K 每类随机抽 50%，得 65,000 条子集。另为验证非语音短板是否需专补音频，还对比了只用 40,000 条视频与加 10,000 条音频的微调。先看音频增强消融，该对比能分离语音本已够强而音效音乐不足的假设。

| SFT Data | Visual | Speech | Music | Audio SFX | Overall | Synergy | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 40K | 59.65 | 70.08 | 35.98 | 26.35 | 62.05 | 53.10 | 58.27 |
| 40K + 10K | 59.80 | 70.15 | 39.50 | 29.80 | 64.20 | 54.26 | 59.42 |
| ∆ | +0.15 | +0.07 | +3.52 | +3.45 | +2.15 | +1.16 | +1.15 |

在所展示的三行中，只用 40,000 条时视觉为 59.65，语音为 70.08，音乐为 35.98，音效为 26.35，音频总体为 62.05，协同为 53.10，总分为 58.27。加入 10,000 条后视觉为 59.80，语音为 70.15，音乐为 39.50，音效为 29.80，音频总体为 64.20，协同为 54.26，总分为 59.42。增量行显示音乐加 3.52，音效加 3.45，音频总体加 2.15，协同加 1.16，总分加 1.15，而视觉与语音几乎不动，说明基座本已擅长语音，短板确在非语音，补足后连带改善绑定。为检验模型是否真分开单模态证据，原文在 100 个无字幕视频上测模态泄露。

| Model | Audio Leakage ↓ | Visual Leakage ↓ |
| --- | --- | --- |
| Gemini-3.1-Pro | 38.0% | 48.0% |
| ASID-Captioner-7B | 49.0% | 29.0% |
| Qwen2.5-Omni-7B | 72.0% | 25.0% |
| AVoCaDO-7B | 99.0% | 89.0% |
| AVSCap-7B (Ours) | 4.0% | 7.0% |

在所展示的五行中，AVSCap-7B 音频泄露为 4.0%，视觉泄露为 7.0%。Gemini-3.1-Pro 为 38.0% 与 48.0%，ASID-Captioner-7B 为 49.0% 与 29.0%，Qwen2.5-Omni-7B 为 72.0% 与 25.0%，AVoCaDO-7B 为 99.0% 与 89.0%。因此在该子集中两项泄露最低均为 AVSCap-7B。但附录显示改用显式抑制提示后，通用指令模型泄露大降而专用描述模型几乎不动，说明该诊断对措辞敏感，不能当作与提示无关的绝对标尺。回到数据放量与强化的主对比，重点对比两条折线从 65,000 到全量再到加强化 3 段的斜率差异。

[![原论文 Figure 5：Ablation on SFT data scaling and GRPO optimization.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cf039798a793/figure-4.png)

*论文图 4：减半与全量微调及加强化三档下两基准分数变化，强化增量明显大于翻倍数据增量（原论文 Figure 5）。*

横轴为 3 种训练设置，纵轴分数中间截断，上方粉线为 UGC-VidCap，下方蓝线为 AVSCapBench。65,000 条无强化时两分分别为 56.38 与 80.34。130,000 条无强化时为 57.49 与 81.17，增量分别标注为加 1.11 与加 0.83。全量加强化后为 60.44 与 82.35，增量分别标注为加 2.95 与加 1.18。仅用 2,000 条优化视频的强化增益明显大于翻倍微调数据，支持直接策略优化更有效的判断，但前提是已具备全量微调底座与混合奖励。

### 英文与短时长之外的部署仍需验证

#### 时长与采样率的适用边界

时长诊断划定长视频边界。3 个开源模型在 30 秒至 50 秒、50 秒至 70 秒、70 秒至 90 秒与 90 秒以上四档上总体召回都随变长而走低，90 秒以上跌幅最大。视频越长，时空依赖与音画对齐越难维持，现有开源架构难以在扩展时间窗内保持稳定感知。部署长视频时不能默认直接全量输入，应先分段或限帧，否则协同事件最先丢失。

采样率诊断揭示稠密并非越密越好。开源模型在每秒 0.5 帧、1 帧、2 帧与 4 帧四档上呈非单调变化，在 2 帧达峰后 4 帧回落，说明适度加密有助于感知，过密则引入冗余与分布偏移。Gemini-3-Flash 随密度单调上升至 4 帧，显示更强的长上下文过滤能力。复现与部署应以每秒 1 帧或 2 帧为起点，按需权衡细节与上下文开销。

#### 语言幻觉与评价口径的边界

语言与幻觉边界同样明确。数据集与基准当前限于英语，非英语对话与文化语境表现未经验证。幻觉调整后排序不变，AVSCap-7B 以 56.42 居首，Gemini-3-Pro 与 Gemini-3-Flash 以 55.21 与 54.74 紧随，商用系统额外幻觉更高。覆盖提升仍伴随多写风险，评价时需同时看召回与额外幻觉，不能只看单侧分数。

评价口径的选择影响结论可信度。传统重叠指标得分极低且区分度弱，Gemini-3.1-Pro 的 BLEU-1 为 0.1881 而 Qwen2.5-Omni-3B 仅为 0.0671，CIDEr 与 METEOR 同样贴近零线，无法反映背景音乐与音效及时间对齐的细错，因此原文转向事件召回。连接词无关复核显示 AVSCap-7B 从 57.70 变为 55.83，Gemini-3-Flash 从 48.94 变为 48.91，改写去连接词后仅变为 57.24，排序不变，说明协同评价稳健。

#### 复现核对与选型建议

复现核对需要区分三件事。训练数据为 40,000 个视频三元组加 10,000 条纯音频再加 2,000 个强化视频的组合，评测为 1,226 个视频的人工基准，时长 30 秒至 120 秒，标注与合并及交叉校验流程在正文与附录中给出模板。算力为 16 张 NVIDIA H200 GPU，超参与推理设置如前，代码权重数据是否公开原文未披露，应视为未公开，系统不可直接运行。附录还含提示词敏感性构造抽检与跨骨干泛化及长视频对比，许可限学术研究，引用时需遵守原视频平台版权。

选型建议由此而定。若任务重在非语音覆盖与显式绑定，优先采用解耦锚定加混合奖励的配方，并保留标签编号校验。若视频常超 90 秒或需高帧率，应先做分段与限帧，因开源架构的长上下文与冗余过滤仍弱。若需可控单模态生成，应配显式抑制措辞并实测泄露，因默认短提示会高估泄露。总体看，推进全模态描述不仅需更强单模态感知，更需对语义关系做显式监督与优化，这正是把协同事件作为一等对象的价值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练与评测视频以 1 fps 采样，单帧上限 512 × 28 × 28 像素，总像素上限 25,600 × 28 × 28，上下文窗口 32,000 词元，音频采样率与声学特征维度原文未披露
- **训练与评测数据**：AVSCap-130K 含 40,000 个短视频各配视觉音频融合三标注加 10,000 条音频中心标注，来源为 AVoCaDO-107K 与 ASID-1M 及 FineVideo 与 TimeChatCap-40K 及 Movie101 并过滤短于 2.5 min，另用 2,000 个不重叠视频做强化，评测 AVSCapBench 为 1,226 个视频时长 30 s 至 120 s 平均 60.1 s
- **算力与训练耗时**：训练用 16 张 NVIDIA H200 GPU，有监督微调做 2 轮，强化做 1 轮，评测本地模型统一 1.0 fps 采样，商用系统走接口调用
- **核心超参数与配置**：有监督微调批大小 128 学习率 2×10-5 做 2 轮，强化批大小 64 学习率 1×10-5 做 1 轮每查询采样 8 条温度 1.0，长度奖励区间 200 至 2,048，语音召回用正则加最长公共子序列，协同召回用 GPT-5 判覆盖，三项求和
- **推理速度与部署开销**：本地评测温度 0.0 重复惩罚 1.05，AVSCap-7B 最大 2,048 词元，其余多为 2,048 或 4,096 词元，延迟吞吐显存与实时因子原文未披露
- **开源产物与协议状态**：原文未披露代码权重数据公开链接，本次资源清单未发现可用作者资源，应视为未公开且系统不可直接运行
- **附录与补充材料要点**：附录含音频增强消融与提示词敏感性及传统指标对比与幻觉调整及构造抽检与跨骨干泛化与时长采样影响，基准限学术研究且原视频需遵守平台版权

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1433`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1433/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1433.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1433`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AVSCap-7B协同召回57.70%远超基座7.00%且总分60.44%接近闭源并经幻觉校正保持排序。

- 核心优势：解耦后融合三步校验与长度语音协同联合GRPO奖励设计完整且可核对验证。

- 核心优势：设65K与130K及加RL直接对照并跨骨干跨三外部基准验证迁移性。

- 主要短板：数据构建与评测依赖闭源模型存在标注偏置与自评循环风险且限英文短视频。

- 主要短板：Omni-Cloze总体57.8%与音频视觉协同分项间存在字面算术出入。

- 主要短板：未说明参数冻结层与优化器调度等关键训练边界致复现链条不完整。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
