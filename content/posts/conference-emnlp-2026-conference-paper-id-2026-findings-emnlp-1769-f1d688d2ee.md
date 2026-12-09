---
title: "Long Listening Thoughts: Eliciting Open Auditory Reasoning with Deliberative Perception and Cognitive Refinement"
date: 2026-12-01
draft: false
description: "针对音频推理中感知错误主导而训练数据感知维度单一的问题，长时聆听思考以三路浓密描述、难题改写、错误合成与思维延续构建约 1,600,000 条轨迹并经监督微调加偏好优化，在三个通用基准上将准确率从 71.5 、 56.7 与 60.6 提升至 78.2 、 63.7 与 66.0 ，代价是回答明显变长、依赖自动验证且结论限于 30 秒内音频。"
tags: ["数据集构建", "偏好优化", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长时聆听思考：以审慎感知与认知修正提升音频推理"
paper_digest_original_title: "Long Listening Thoughts: Eliciting Open Auditory Reasoning with Deliberative Perception and Cognitive Refinement"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1769"
paper_digest_workbench_source_sha256: "b1a479a43f3a3da34e72f239fbfbfcb3e920d90668d3f497ba68dd85312694a6"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1769/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1769.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频推理中感知错误主导而训练数据感知维度单一的问题，长时聆听思考以三路浓密描述、难题改写、错误合成与思维延续构建约 1,600,000 条轨迹并经监督微调加偏好优化，在三个通用基准上将准确率从 71.5 、 56.7 与 60.6 提升至 78.2 、 63.7 与 66.0 ，代价是回答明显变长、依赖自动验证且结论限于 30 秒内音频。"
paper_digest_reader_sections: [{"heading":"感知粗糙是音频推理失败的主因而非单纯逻辑不足","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段扩充把短问答改写为可训练的长思考数据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语义声学时间三路描述让难例改写有据可依","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保留前缀的思维延续与两阶段偏好学习安装纠错","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"两阶段模型在通用基准与跨域评测中稳定提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"错误轨迹放错阶段会降分而放对阶段则显式纠错","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"三十秒上限与自动验证框定结论的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Carnegie Mellon University"],"name":"Jaeyeon Kim"},{"affiliations":["NVIDIA"],"name":"Chao-Han Huck Yang"},{"affiliations":["Carnegie Mellon University"],"name":"Luoyi Zhang"},{"affiliations":["Carnegie Mellon University"],"name":"Chan-Jan Hsu"},{"affiliations":["Carnegie Mellon University"],"name":"Fernando Ruiloba Portilla"},{"affiliations":["Carnegie Mellon University"],"name":"Jinchuan Tian"},{"affiliations":["Carnegie Mellon University"],"name":"Shinji Watanabe"},{"affiliations":["Carnegie Mellon University"],"name":"Carlos Busso"}]
paper_digest_abstract_sha256: "71bd84cf75a46265d84eb1975306735a64bfbb7d42516a6c47aaa91f4a796f88"
paper_digest_sidecars: {"citation.bib":{"sha256":"508fc8e8600966a12dde2b28c08587c8ada39743e952f3d6ba6fc7101b5fa0be","url":"/audio-research-portal/client/papers/2026-12-01/conference-f1d688d2eec1afbcdd676271/citation.bib"},"citation.json":{"sha256":"c9cf0a8bdb52cc9fa78e22fe7d9dd8cf8688f0991248b5fb6f0fc96107de2148","url":"/audio-research-portal/client/papers/2026-12-01/conference-f1d688d2eec1afbcdd676271/citation.json"},"citation.ris":{"sha256":"d0922e67992deef78caa43eb6fb54419d85313cf1fe0501cc1dee01c385668f9","url":"/audio-research-portal/client/papers/2026-12-01/conference-f1d688d2eec1afbcdd676271/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2076a4ee79dece9ba805686f0bcaa86b446cc6dea33ccfd98c300ca3b0a2136d","url":"/audio-research-portal/client/papers/2026-12-01/conference-f1d688d2eec1afbcdd676271/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1769"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1769"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1769"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1769/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1769.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b31b225c4c6d49a1f5b5e1d47a58cfd88ad3d5475b9e75f3f615562ea87b92ed"
paper_digest_api_reader_plan_sha256: "f084cbfe142a1512eebe47a225b38080f00fa648767be6e3a12426f8d261bce8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f3a564a9f8675babe357144370301ef7aeecf3ce72e2e2557e800b7feba3417e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d2937845215248620cfb5ed58432a1ed97c56e06fee2f3fb9b4b4102dc6c70c0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ee473782dd2ce459e1fc3a9a37f7f317a265563372a3f9bedfb7cc219072b198"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "46b8110ea0705d35e62f237ffda8372707c13c9eaf7a593558953c60b5c38d15"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 长时聆听思考：以审慎感知与认知修正提升音频推理

> 英文题目：*Long Listening Thoughts: Eliciting Open Auditory Reasoning with Deliberative Perception and Cognitive Refinement*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1769`
> DOI：`10.18653/v1/2026.findings-emnlp.1769`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1769/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1769.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jaeyeon Kim：Carnegie Mellon University
- Chao-Han Huck Yang：NVIDIA
- Luoyi Zhang：Carnegie Mellon University
- Chan-Jan Hsu：Carnegie Mellon University
- Fernando Ruiloba Portilla：Carnegie Mellon University
- Jinchuan Tian：Carnegie Mellon University
- Shinji Watanabe：Carnegie Mellon University
- Carlos Busso：Carnegie Mellon University

## 📌 核心摘要

**问题与瓶颈：** 本文处理音频问答推理，输入为最长 30 秒的语音、声音事件或音乐混合声学片段与自然语言问题，输出为短推理轨迹与最终答案。现有大音频语言模型在通用基准上以感知错误为主要失败来源，难以分辨低层声学属性与精细时间结构。已有后训练数据多依赖粗粒度事件标签或模型自生成描述，信息维度单一且受限于模型自身听觉上限，无法提供超越基座的审慎感知依据。同时音频领域缺乏显式利用验证与回溯等认知行为的长推理扩展策略，难以通过测试时扩展实现自我修正。

**核心思路与方法架构：** 与最接近的 AF-Think 短思维链及视觉域直接蒸馏长思考做法相比，本文增量在于保留源问答并外挂多方面稠密描述与思维续写，再以 SFT 与直接偏好优化分工解耦。阶段 1 并行构建稠密描述 d，语义分支用 Qwen3-Omni-Captioner，声学分支由 Qwen3-VL-32B 读取带网格与轴线信息的频谱图，时间分支拼接 Whisper-large-v3 转写时间戳、pyannote 说话人分离、基于 BEATs 的声音事件检测在 0.2 与 0.5 双阈值下的边界，以及对含音乐片段的 allin1 音乐结构与 autochord 和弦识别。阶段 2 由指令模型 Qwen3-Next-80B-Instruct 改写更难问题并以 d 为代理验证可解性，阶段 3 合成感知有误的短错轨迹，阶段 4 由推理模型 Qwen3-Next-80B-Thinking 在原轨迹后接 `Let me listen again`、`Wait` 等触发词续写长轨迹，保持前缀不变并将答案置于单个 `<answer>` 中。SFT 仅用正确短轨迹与正确转精炼轨迹全量更新语言模型、音频编码器与投影层，DPO 再用三类偏好对比安装纠错行为，未说明流式或严格因果约束。

**关键实验与核心代价：** 在 MMAU Test-mini 上，基座 Qwen2.5-Omni-7B 准确率为 71.5，经 LLT SFT 到 DPO 后为 78.2，高于同基座 AF-Think 全量 SFT 的 73.9。在同一设置下，MMAR 从 56.7 变为 63.7，MMSU 从 60.6 变为 66.0，均高于已列多数同规模基线，但在 MMAR 上仍低于 Audio-Thinker 的 65.3。原文未报告人工主观听感对比。主导收益来自正确转精炼轨迹，而将错转正轨迹直接加入 SFT 会使全量准确率从 76.3 回落至 75.8，从 62.2 回落至 61.4，从 65.0 回落至 64.1，构成明确负结果。加 AVQA GRPO 后为 78.7、65.3 与 64.9，MMSU 出现回落。代价方面，SFT 使用 1.16M 条轨迹，DPO 使用 60k 对偏好，另在 8k 条 AVQA 上做 GRPO，训练在单节点 8 张 NVIDIA H100 上完成且均为单次运行，原文未披露推理时延与显存实测。

**适用边界与深读导览：** 结论成立前提为最长 30 秒的公开研究音频与 AF-Think 分布内语音、声音与音乐问答，未验证更长录音、欠代表域与实时部署表现。项目页提供定性示例可对照试听现象与基线行为差异。需深究稠密描述构造、思维续写提示与验证规则可查方法概述和架构，需核对消融、跨基座泛化与音频消融细节可查实验结果与细节详述。

## 🔗 开源与复现资源

- 演示资源：<https://jaeyeonkim99.github.io/llt> → <https://jaeyeonkim99.github.io/llt/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 感知粗糙是音频推理失败的主因而非单纯逻辑不足

近两年大型音频语言模型在语音、声音事件、音乐与混合声景上取得明显进展，任务从自动语音识别延伸到需要多步推理的音频问答。为衡量这类能力，学界提出 MMAU Test-mini 、 MMAR 与 MMSU 等基准，覆盖语音、声音与音乐的理解与推理。已有分析指出，在这些基准上感知错误占比最高，其后才是推理错误，模型尤其难以捕捉低层声学属性与精确时间结构。输入为一段音频与一个问题，输出为推理轨迹与包在回答标签中的答案，评测多用字符串或字母匹配。

已有训练后数据多依赖模型自身生成的描述或粒度较粗的元数据，例如 AudioSet 中的事件标签，或由 Qwen2-Audio 生成的字幕，信息维度单一且与模型原有感知能力绑定。另一代表工作虽聚合多模型分析，仍以高层语义为主，缺少声学与时间细节。这种供给限制了模型利用更审慎、多视角感知线索的能力，即使延长思考也难以弥补听不清带来的偏差，亟需更审慎的感知支撑与显式认知习惯。

与此同时，数学与代码任务已证明测试时延长思考有助于复杂推理，其关键在于核查与回溯等认知行为，允许模型探索替代假设并修正路径。视觉推理中的相关工作尝试蒸馏这类行为，但在音频领域尚缺系统做法。长时聆听思考正是为填补这一空白而提出，目标是以审慎的多视角感知支撑与显式的认知修正习惯，共同生成可训练的长推理轨迹。

为便于后文追踪，记音频为 \(x\) ，问题为 \(q\) ，正确短推理为 \(r+\) ，正确答案为 \(a+\) ，浓密描述为 \(d\) ，错误短推理为 \(r-\) ，长推理为 \(r++\) ，其中箭头表示由短轨迹延续得到长轨迹。指令模型负责改写与合成，推理模型负责延续思考。整个流程不从零采集新音频，而是在已有问答上扩充，保持可扩展并与先前数据集兼容。

### 四阶段扩充把短问答改写为可训练的长思考数据

与最近的基线相比，长时聆听思考保留 AF-Think 的原始问答格式与技能覆盖，不另起炉灶从零生成。改动集中在三处，一是用语义、声学与时间 3 路浓密描述替换单一高层字幕，二是把原题改写为更难的版本，三是合成可信的错误轨迹并以思维延续生成长轨迹。为保证可复现，音频时长限制在 30 秒以内并剔除授权受限子集，最终保留 338,000 条音频与 338,000 对原始问答，扩充后得到 654,000 对问答与约 1,600,000 条轨迹。

下图概括了 4 个阶段的数据流向，建议沿箭头阅读。左侧为音频问答与短推理的起点，中间蓝色方块为专用模型输出的 3 路描述，绿色方块为指令模型分出的两个分支，右侧深色方块为推理模型的延续过程。注意各分支在何处汇合，以及短轨迹如何作为前缀被完整保留。图中文字虽小，但分区颜色与箭头走向清晰，足以支撑后文追踪。

[![原论文 Figure 1：Overview of the proposed Long Listening Thoughts pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-1.png)

*论文图 1：四阶段流程示意：专用模型输出三路描述，指令模型改写难题并合成错误轨迹，推理模型延续得到长思考（原论文 Figure 1）。*

像素显示，最左侧白框内含频谱图与四选项问题，正确答案标为实验室实验，推理提及机械声与液体或空气流动。箭头指向蓝色专用模型方块，其右侧 3 个浅蓝框分别对应语义、声学与时间描述，时间框内可见阈值为 0.2 的事件检测与 0.0 秒至 10.0 秒的时间戳。中间绿色指令模型同时指向右上黄色难题改写框与右下绿色错误轨迹框，前者列出通风、安防、校准与传送带 4 个选项，后者保留低频嗡鸣与远风的误听。最右侧深蓝推理模型框上方为短轨迹与继续指令，下方长轨迹以再仔细听起首并以实验室选项收尾，前缀文字未被改写。

原文未披露采样率、帧率、特征维度、码本结构与张量形状，因此无法给出逐帧维度变化，只能追踪文本级数据流。以实验室机械声样本贯穿后文，第一步得到 3 路描述文本，第二步得到更难的设备用途问题，第三步得到形似远风的错误推理，第四步在保留前缀的基础上追加核查与回溯并收敛到正确答案。这种保留前缀再延续的设计是与直接蒸馏长思考的关键区别，后者易产生冗长重复。

### 语义声学时间三路描述让难例改写有据可依

第一阶段为每条音频构建浓密描述。语义路采用 Qwen3-Omni-Captioner 生成事件级浓密文本，声学路把频谱图送入视觉语言模型 Qwen3-VL-32B ，并提供网格与坐标刻度及细致的解读指南，要求按频率、强度、音色、时长、起止、频谱、混响与周期等字段输出结构化文本。时间路聚合 Whisper-large-v3 的语音时间戳、pyannote 的说话人日志、基于 BEATs 的事件检测在 0.2 与 0.5 双阈值下的边界，以及音乐结构分析 allin1 与和弦识别 autochord 的结果，3 路拼接即为 \(d\) 。

下图为婴儿啼哭样本 ESC-50 中编号 3-151081-B-20 的线性频谱图，是理解声学路如何超越音频语言模型直觉的关键证据。阅读时先看横纵坐标与右侧颜色条，再对比 0.2 秒至 1.8 秒与 2.3 秒至 4.8 秒两段高能量区，以及中间 1.8 秒至 2.5 秒的低能量间隙，注意高频散点的分布位置。该图后文将与两种基线描述对比，说明为何频谱加视觉模型更可靠。

[![原论文 Figure 7：Spectrogram of ESC-50/3-151081-B-20 (Baby Crying)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-6.png)

*论文图 6：婴儿啼哭线性频谱图：横轴为时间，纵轴为频率，颜色表示强度（原论文 Figure 7）。*

像素显示，横轴为时间 0 秒至 5 秒，纵轴为频率 0 Hz 至 22,050 Hz ，右侧颜色条从底部 -80 dB 到顶部 +0 dB ，亮黄色表示高强度。0.2 秒至 1.8 秒在 2,205 Hz 至 6,615 Hz 出现密集水平谐波条纹，1.0 秒至 1.5 秒在 17,640 Hz 至 19,845 Hz 有零星高频点，1.8 秒至 2.5 秒频谱明显变暗表示停顿，2.3 秒至 4.8 秒再度出现持续谐波。相比之下，Qwen2-Audio-Instruct 误报为英语男声悲伤演唱并给出 Bb 小调与 150.0 bpm ，而频谱加视觉模型正确刻画了持续段、间隙与谐波结构。

第二阶段利用 3 路描述改写难题。指令模型 Qwen3-Next-80B-Instruct 被要求保留原题型与所需技能，同时让问题更贴近听觉或需要更多步推理，例如把内容复述改写为依据语调区分失败与成功，或把剧情评论改写为依据讽刺语气推断态度。随后用同一模型对照浓密描述核查可解性、答案正确性与逻辑有效性。在 10,000 个 AF-Think 样本上，Qwen2.5-Omni-7B 的准确率从 72.5% 降至 63.0% ，证明新题确实更难且仍可由音频作答。

### 保留前缀的思维延续与两阶段偏好学习安装纠错

第三阶段合成错误短轨迹。直接从待训模型采样虽直观，但不稳定且多样性不足，还会把单一模型的失败分布固化到数据中。为此，指令模型在仅见文本 \((- , q, r+, a+, d)\) 的条件下，被要求保持长度与结构相近，编造因细粒度误听或误解而看似合理但导向错误答案的推理。该错误轨迹同时为原始题与难题生成，后续作为思维延续的起点，目标是让错误像真实听众的混淆而非无端乱语。

第四阶段对正确轨迹与错误轨迹都做延续。给定前缀 \(r\) 与触发词 \(c\) 的拼接，推理模型 Qwen3-Next-80B-Thinking 先在思考标签内推演，再在回答标签内给出延续，最终长轨迹保留前缀并追加核查、回溯、子目标分解与反向链式等行为。通用触发词包括等待与再想想等，音频感知触发词强调再仔细听。生成后指令模型核查答案正确性、逻辑有效性与格式合法性，轻微格式问题直接修复，严重违规则丢弃，另对 96 对轨迹做人工抽查。

训练时两类轨迹分工明确。监督微调仅用正确短轨迹与正确到细化轨迹，以强化感知支撑与细化能力，全量更新语言模型、音频编码器与投影层，学习率 6×10−6 ，批大小 256 ，训练 5 轮。偏好优化阶段以监督后模型为参照，构造短对比、细化对比与纠错对比 3 组各 20,000 对共 60,000 对偏好，学习率 5×10−7 ，训练 3 轮，批大小 256 ，系数 0.2 并叠加权重 1.0 的监督损失。另在 AVQA 上抽取 8,000 题做分组相对策略优化，规则奖励答对为 1 答错为 0 ，每题采样 8 个回答，批大小 64 ，训练 1,000 步。

回到贯穿样本，数据流为音频 \(x\) 经 3 路模型得到文本 \(d\) ，\(d\) 与原问答经指令模型得到难题与错误轨迹，再经推理模型得到长轨迹，最后按 3 类轨迹划分监督与偏好阶段。原文未披露采样率、帧率、张量形状与特征维度，故无法列出每步形状变化。推理时模型输出思考与回答标签，答案从标签中抽取，原文未披露延迟、实时系数与显存，部署成本需实测。

### 两阶段模型在通用基准与跨域评测中稳定提升

#### 评测协议与主结果

评测覆盖 MMAU Test-mini 、 MMAR 与 MMSU ，前者与后两者分别采用字符串匹配与字母匹配，答案均从回答标签中抽取。版本固定为 MMAU 的 v05.15.25 发布与 MMAR 、 MMSU 在 2026 年 2 月 1 日之前的标注，以保证与已有报告可比。主干为 Qwen2.5-Omni-7B ，与同期多个 7B 量级音频推理模型共享，便于公平对比。报告结果来自单次运行，未给出方差或置信区间，也未采用人工听测的平均意见分，仅以准确率为指标，方向为越高越好。

下表汇总了基线与两阶段模型的准确率对比，量纲为 100 分制，数值越大表示听辨与推理越好。基线为原始 Qwen2.5-Omni-7B ，对比项为经长时聆听思考监督微调加偏好优化后的同一主干，训练使用约 1,160,000 条正确与细化轨迹做监督，再用 60,000 对偏好做优化。该表为理解后文增益幅度的起点，三列分别对应 3 个通用基准，行对应不同训练阶段，阅读时注意列内比较而非跨列相减。

| 方法 | MMAU Test-mini | MMAR | MMSU |
| --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 71.5 | 56.7 | 60.6 |
| + LLT (SFT → DPO) | 78.2 | 63.7 | 66.0 |

表中基线从 71.5 、 56.7 与 60.6 出发，两阶段模型达到 78.2 、 63.7 与 66.0 ，在 3 个基准上均有明显抬升。原文完整 Table 2（本精简表未列出）还报告了在 AVQA 上继续做分组相对策略优化的变体，在前两项上进一步抬升而在第三项上略有回落，表明长思考初始化为在线强化提供了更强的起点。需要强调的是，该表未报告人工听测，结论仅限于自动准确率，且单次运行无法评估波动。

#### 描述增益与跨模型跨域泛化

为验证浓密描述本身是否有用，作者用强文本模型 Qwen3-32B 仅读描述作答，对比语义、语义加声学、语义加声学加时间三档。下图为 6 组基准上的得分柱状图，橙色为仅语义，绿色为叠加声学，红色为再叠加时间。阅读时注意纵轴为得分 0 至 100 ，横轴 6 组分别为 MMAR 、 MMAU 、 MMSU 、 WoW 、 TREA 与平均，观察红色是否在每组都最高。

[![原论文 Figure 2：Accuracy of an LLM across different benchmarks using different types of audio descriptions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-2.png)

*论文图 2：仅读文本描述作答时叠加声学与时间信息后的得分变化（原论文 Figure 2）。*

像素显示，多数分组呈现单调上升，例如 MMAU 从约 69 升至约 73 再到约 74 ，MMSU 从约 68 升至约 69 再到约 72 ，平均从约 58 升至约 63 再到约 65 。声学在 WoW 上带来最大跃升，从约 43 跃至约 55 ，但时间未再提升，红色略低于绿色。TREA 同样在叠加声学后明显抬升，说明声学与时间分别对应其目标能力。唯一例外是 WoW 的时间柱未超过声学柱，因此不能说红色在全部组别最高，但总体趋势支持多视角描述提供有效线索。

下表检验同一份长思考数据能否迁移到不同主干，行覆盖较弱的 Qwen2-Audio-Instruct 与较强的 Qwen3-Omni-Instruct 及其各自加训版本，列为 3 个通用基准的准确率。该对比使用 50,000 对问答对应的正确与细化轨迹做监督微调，其中强模型因计算受限采用秩 64 与缩放 128 的低秩适配。阅读时关注加训前后同主干的纵向变化，同一流程在 AudioMCQ 抽样的 50,000 题上同样使加延续优于仅用短正确轨迹。

| Method | MMAU Test-mini | MMAR | MMSU |
| --- | --- | --- | --- |
| Qwen2-Audio-Instruct | 59.6 | 30.0 | 53.3 |
| + LLT SFT | 67.8 | 53.8 | 59.0 |
| Qwen3-Omni-Instruct | 77.5 | 66.9 | 69.0 |
| + LLT SFT | 79.6 | 67.9 | 71.6 |

纵向比较可见，弱主干的三项均明显抬升，强主干的三项也同步抬升，说明同一份长思考数据对不同起点均有帮助，且对较弱感知的补偿更大。该表未报告方差与人工听测，结论限于自动准确率。结合主表来看，收益不局限于单一主干，但强模型此处仅用低秩适配，全量更新可能进一步变化，实际选型需权衡计算成本。

### 错误轨迹放错阶段会降分而放对阶段则显式纠错

#### 监督中混入错误轨迹的代价与认知行为增益

在 50,000 对问答的小规模与全量两种监督设置下，仅用正确短轨迹已能提升，仅加正确到细化轨迹达到该阶段最优，再混入错误到正确轨迹反而使准确率回落，小规模时回落更明显。原文完整 Table 1（本精简表未列出）报告了这一排序。与此同时，回答长度与认知行为计数随错误轨迹的加入而增加，说明准确率与显式反思行为在此阶段存在张力，模型难以在标准监督下区分中间错误与正确前缀。

错误来源与偏好构成的消融进一步支撑设计。合成错误在小规模监督与两阶段偏好中均优于从待训模型采样所得的自然错误，后者可扩展性差，单次采样仅得 4,100 条延续而合成可得 31,400 条，且负对数似然分析显示合成错误与正例的分离更清晰。偏好构成中去掉纠错对比对在 MMAR 与 MMSU 上下降，额外加入紧凑偏好对无益。思维延续在监督设置下也优于直接蒸馏长思考的扩展方式，后者反复复述描述而前者更聚焦听觉线索。

下图对比了 4 种训练配置在 MMAR 回答中的认知行为与长度分布，上半为 4 类行为的平均次数，下半为回答长度的密度曲线。图例中蓝色为仅正确短轨迹，橙色为加正确到细化，绿色为再加错误到正确，红色为监督加偏好优化。阅读时先看验证与子目标两组的高柱，再看长度曲线由窄峰向宽分布的变化。

[![原论文 Figure 3：Cognitive analysis of model responses on MMAR.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e8f4f37cd2b9/figure-3.png)

*论文图 3：四种训练配置在回答中认知行为频次与长度分布对比（原论文 Figure 3）。*

像素显示，验证行为从蓝色 0.080 与橙色 0.089 跃至绿色 0.509 再到红色 0.851 ，子目标设定从 0.337 与 0.437 跃至 1.214 再到 1.479 ，反向链式同步抬升。回溯是例外，绿色 0.277 高于红色 0.187 ，因此不能说红色在全部 4 类最高。长度上蓝色峰值最高且集中在 50 词附近，橙色略展宽，绿色出现双峰并在 200 词附近再起，红色最平坦并延伸至 300 词以上，表明偏好阶段在保持纠错的同时进一步拉长思考。

下表统计了两阶段模型在 MMAR 与 MMAU 上含触发词回答的前后答案变化，触发词包括再仔细听与等待等，样本为 1,132 条可判定触发前答案的回答。列为变化类型、条数与占比，净纠正为真纠正减去过纠正。该表用于检验认知行为是否带来真实纠错而非表面反思。阅读时关注真纠正与过纠正的相对大小及显著性说明。

| Pre →Post | # Responses | % |
| --- | --- | --- |
| correct →correct | 668 | 59.0 |
| incorrect →incorrect | 309 | 27.3 |
| incorrect →correct (correction) | 99 | 8.7 |
| correct →incorrect (over-correction) | 56 | 4.9 |
| Net correction | +43 | +3.8 |

表中真纠正的条数与占比均高于过纠正，净增益对应 3.8 个百分点并通过 McNemar 检验，其余多数回答保持原判。该触发子集本身更难，监督模型在触发题上的准确率明显低于非触发题，说明模型倾向在难题上调用显式修正，且修正多于误改。该结论在两个基准上分别检验均显著，表明触发式修正并非偶然，而是可复现的行为模式。

#### 纠错是否真实发生与对音频的依赖

下表检验增益是否真正依赖音频，条件包括正常音频、高斯噪声替换与完全移除音频，指标为两个通用基准的准确率。行覆盖报告值、复现值与两阶段模型及其噪声变体，列为基准名称。该设计可区分文本侧推理提升与声学支撑增强。阅读时比较同一模型在正常与噪声下的落差，以及无音频时两阶段模型是否仍高于基线。

| Model | MMAU Test-mini | MMAR |
| --- | --- | --- |
| Qwen2.5-Omni-7B (reported) | 71.5 | 56.7 |
| Qwen2.5-Omni-7B (reproduced) | 74.6 | 57.9 |
| + Gaussian noise | 49.2 | 36.9 |
| + No audio | 48.4 | 34.6 |
| LLT (SFT →DPO) | 78.2 | 63.7 |
| + Gaussian noise | 48.9 | 31.4 |
| + No audio | 58.7 | 39.3 |

纵向看，无音频时两阶段模型仍高于基线无音频，说明文本侧推理本身增强。横向看，替换为高斯噪声后两阶段模型的降幅更大，甚至在 MMAU 上略低于基线噪声表现，在 MMAR 上明显更低，表明其更依赖声学证据，噪声误导时受损更重。这一正反证据共同说明增益来自推理与感知支撑两方面，而非单一因素，也点出了噪声条件下的未胜出项。

### 三十秒上限与自动验证框定结论的适用边界

结论成立的前提是音频不超过 30 秒且分布接近源数据，源音频来自 LibriSpeech 、 VGGSound 、 AudioSet 、 Clotho 、 DailyTalk 、 MELD 、 FMA 与 ESC-50 等公开集合。原文完整 Table 9（本精简表未列出）显示在平均约 2 分钟的 MMAU-Pro 上仍有保留，但长于 30 秒的子集与短子集表现不同，跨到数分钟录音或源外领域的迁移幅度未经充分验证。医疗与生物声学专用域虽有提升，但部分子项出现回落，提示专用词汇与信道差异仍是风险。

训练与评测均未涉及流式前瞻、实时系数与显存，单节点 8 张卡与单次运行的设置也未报告方差与置信区间，因此无法推断部署延迟与稳定性。数据侧主要依赖模型生成与自动核查，仅对 96 对轨迹做 12 人双人标注，原文完整 Table 13（本精简表未列出）报告问题有效率约 90% ，文本伪影低于 2% ，错误轨迹约 77% 被判为可信混淆，延续纠正成功率约 93% ，但幻觉仍有 13% 至 19% ，一致性系数仅约 0.22 ，整体偏好分歧较大，说明自动验证不能保证每条轨迹的质量。

复现需区分三件事。数据与模型方面，作者称将公开约 1,600,000 条轨迹、训练后模型与完整构建流程，提示词全文已在附录给出，底层依赖的语音、说话人、事件检测与音乐分析模块均为开源许可。代码方面，监督微调基于 LLaMAFactory ，偏好与强化阶段基于 Swift ，均为开源框架。演示页作者资源当前可用，可对照长短推理示例与基线差异，应避免依据示例虚构听感，实际链接以作者公开页面为准。

选型上，若任务需要细粒度听辨与可解释的修正过程，且能接受更长的输出与更高的解码成本，两阶段方案值得优先尝试。若追求简短回答或严格受限的时延，则需注意紧凑偏好对无益且长思考会增加开销。涉及健康或个人声音的场景应格外谨慎，细粒度感知在支撑推理的同时也可能推断敏感信息，务必仅在公开研究数据范围内使用并遵守许可。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，仅限定音频时长不超过 30 秒，频谱图示例横轴为 0 秒至 5 秒，纵轴为 0 Hz 至 22,050 Hz ，强度以分贝计，推理时未披露前瞻窗口、延迟与实时系数
- **训练与评测数据**：源数据为 AF-Think ，覆盖语音、声音事件与音乐，剔除授权受限子集后保留 338,000 条音频与 338,000 对原始问答，阶段 2 新增 316,000 对难题，总计 654,000 对问答与约 1,600,000 条轨迹，评测使用 MMAU Test-mini 、 MMAR 与 MMSU ，另涉 WoW-Bench 、 TREA 、 MMAU-Pro 与 MedMosaic 公开子集
- **算力与训练耗时**：单节点 8 张 NVIDIA H100 GPU 完成全部训练，监督微调、偏好优化与分组相对策略优化均基于该配置，报告结果来自单次运行，原文未披露总耗时与显存占用
- **核心超参数与配置**：监督微调全量更新语言模型、音频编码器与投影层，学习率 6×10−6 ，批大小 256 ，训练 5 轮，偏好优化学习率 5×10−7 ，训练 3 轮，批大小 256 ，系数 0.2 并附加权重 1.0 的监督损失，分组采样数 8 ，批大小 64 ，训练 1,000 步，采样温度 1.0 ，正则系数 0.005
- **推理速度与部署开销**：原文未披露延迟、吞吐、实时系数与显存开销，仅说明输出遵循思考标签与回答标签结构，答案从回答标签中抽取后做字符串或字母匹配，思维延续会增加回答长度，实际部署成本需自行实测
- **开源产物与协议状态**：作者称将公开约 1,600,000 条轨迹的数据集、训练后模型与完整数据构建流程，构建依赖的语音与音乐分析模块均为开源许可，监督微调基于 LLaMAFactory ，偏好与强化阶段基于 Swift ，演示页作者资源当前可用，可对照长短推理示例
- **附录与补充材料要点**：附录给出三阶段提示词全文、声学描述示例、思维扩展与延续对比、人类核查指南与界面、负对数似然与分离度分析、长音频与专用域扩展、音频消融与失效讨论及科学制品许可说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1769`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1769/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1769.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1769`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同基座下LLT两阶段在三基准一致超越AF-Think全量基线并附直接轨迹组合消融验证。

- 核心优势：四阶段稠密描述与思维续写分工明确，SFT仅用正确轨迹而DPO安装纠错并给出β与GRPO公式。

- 核心优势：跨Qwen2-Audio与Qwen3-Omni双基座及AudioMCQ跨数据集均实现一致正向增益。

- 主要短板：全部报告结果为单次运行未报告多种子方差，且基座复现值与报告值存在差异需固定版本。

- 主要短板：触发纠错分析依赖GPT-4.1-mini推断触发前答案，可能引入判定偏差且人工检查仅96对抽样。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
