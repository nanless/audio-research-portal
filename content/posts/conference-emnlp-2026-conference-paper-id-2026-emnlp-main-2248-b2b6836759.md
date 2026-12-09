---
title: "DentalVoice: EMR Grounded Synthetic Dental Speech Dialogues for AI Scribes"
date: 2026-12-07
draft: false
description: "针对椅旁牙科语音缺少病历约束多轮对话与方言语音数据的问题，DentalVoice 以病历到对话再到语音流程合成 13,861 段对话与约 274 小时语音，Qwen3-1.7B 在合成集上达到 3.01% 的 CER 并以混合微调改善真实录音，但陕西方言与治疗归一化仍是主要代价。"
tags: ["数据集", "数据集构建", "语音识别", "语音摘要"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "病历约束合成如何支撑牙科语音书记员"
paper_digest_original_title: "DentalVoice: EMR Grounded Synthetic Dental Speech Dialogues for AI Scribes"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2248"
paper_digest_workbench_source_sha256: "747fb20f4faa6f71cb49ffc3e54ca0836d6a6495d8e34c219824a33184215407"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2248/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2248.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音摘要"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对椅旁牙科语音缺少病历约束多轮对话与方言语音数据的问题，DentalVoice 以病历到对话再到语音流程合成 13,861 段对话与约 274 小时语音，Qwen3-1.7B 在合成集上达到 3.01% 的 CER 并以混合微调改善真实录音，但陕西方言与治疗归一化仍是主要代价。"
paper_digest_reader_sections: [{"heading":"椅旁记录难与牙科语音数据缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"病历到对话再到语音的三段式总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"脚本撰写智能体如何兼顾口语真实与诊疗规范","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"表情合成与通道建模如何逼近诊室录音","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"方言与术语如何制约牙科语音识别","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"提示消融与病历抽取中的治疗归一化瓶颈","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成到真实的距离与可复现部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Zihan Wang"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Yi Zhou"},{"affiliations":["ISEE College, Zhejiang University, Hangzhou, China"],"name":"Xuliang Yu"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Hao WU"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Qianyi Cai"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Yi Cui"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Minghao Yang"},{"affiliations":["Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Hui Xiong"}]
paper_digest_abstract_sha256: "4a2b9706e17ef6a4b39857e81b12d98bef2483d451dedd2ec886adfd0c23c718"
paper_digest_sidecars: {"citation.bib":{"sha256":"c2e59b750a557681a0e00ca72b9c770264aad8d3ca46c9e072d0a35a1d51ad90","url":"/audio-research-portal/client/papers/2026-12-07/conference-b2b68367593a92881f99d346/citation.bib"},"citation.json":{"sha256":"cc67adb7155b47ee107dc08eccb2d6ce8c4eef62711ce28dd4a209c458db660c","url":"/audio-research-portal/client/papers/2026-12-07/conference-b2b68367593a92881f99d346/citation.json"},"citation.ris":{"sha256":"9dd2b2fe70eec1cbfb555c8f318e228b43f2ee6e986507b0b1fbac567359de16","url":"/audio-research-portal/client/papers/2026-12-07/conference-b2b68367593a92881f99d346/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"886e4da9bd681b9427aed87d0814b692a956593e97619ed76df90bd01cfa20cf","url":"/audio-research-portal/client/papers/2026-12-07/conference-b2b68367593a92881f99d346/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2248"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2248"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2248"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2248/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2248.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "94398d16e78dddceea64cf2c26fbcd794fb64ea6e7684c5b90ebef5f355c4ba2"
paper_digest_api_reader_plan_sha256: "d00c1802bb73f53f871e5d32df86001088c7c2b900195effef5ff19cd9ba964d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2f26f776b2deb7989025f4c51ead6f6cffcb1da734f787a66599f529f7e5988e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "73760fa9fd1779b9f93d85182413a944bb3a30e69fd12a5541d0c6a8bfa9001d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "745c9ee5c2eed4f409b6794879320f196011b7cf5109fea32a20fe2678b76fac"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e7cb6d8f391fd87f02a6cbc4805618a6eec0e85b41b86236c8f6b02777cfeef9"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-summarization","label":"语音摘要"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "00d23924cd67004853edd685375d92839d5f0dde016b10e0eeba6c0f717e25c0"
paper_digest_publication_view_derivation_sha256: "4f5418e2f01806f944a7e1150a3415333630a6af99025be712a4cf0b2fef1c9e"
paper_digest_publication_view_article_sha256: "fd433b65c9fc084abb6e9b07bad814445d5a0c11e5bafa2969332648f52c5fbf"
---

# 📄 病历约束合成如何支撑牙科语音书记员

> 英文题目：*DentalVoice: EMR Grounded Synthetic Dental Speech Dialogues for AI Scribes*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2248`
> DOI：`10.18653/v1/2026.emnlp-main.2248`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2248/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2248.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Zihan Wang：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Yi Zhou：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Xuliang Yu：ISEE College, Zhejiang University, Hangzhou, China
- Hao WU：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Qianyi Cai：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Yi Cui：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Minghao Yang：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Hui Xiong：Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 牙科智能书记员需把椅旁中文对话语音转写为结构化电子病历，输入为戴口罩与戴手套操作下的诊室多人语音，输出为覆盖主诉与检查诊断治疗处置的主客观评估计划记录。现实瓶颈在于隐私保护与方言差异使真实椅旁录音难以公开，通用合成文本缺少牙科术语约束，合成语音又缺少口罩遮挡与诊室混响等通道退化，因而语音识别与病历抽取长期缺少可比基准。既有中文在线问诊多无语音、英文书记员基准多无牙科专科、医疗语音语料多无对话与病历 grounded 关联，无法支撑牙科环境语音书记员研究。

**核心思路与方法架构：** 核心直觉是以真实病历与牙科知识图谱双向锚定生成，再以人物画像与声学渲染同时约束临床准确性与听觉真实感。单条样本从一份真实牙科电子病历出发，结合性别与年龄方言及累积病史的人物画像，由医生与患者及可选家属智能体生成多轮文本，再经表现力合成与数字信号处理得到 16 kHz 单声道音频。医生追问沿 8 种主诉与 36 种诊断的映射按期望熵减采样并以温度 0.7 保留临床随机性，患者侧以真实录音优化的提示抑制术语并保留迟疑表达，音频侧叠加口罩滤波与频带限制混响及背景噪声以逼近诊室通道。管线共生成 13,861 段多轮对话与 162,612 轮次及约 274 小时普通话与三种方言语音，平均每位患者 3.4 次就诊记录为纵向建模提供基础。

**关键实验与核心代价：** 在合成 DentalVoice 测试集上，以字符错误率 (Character Error Rate, CER) 衡量，Qwen3-ASR-1.7B 为 3.01%，低于同表同列最强可比基线 Whisper Large-v3 的 10.40%。同设置下以牙科术语字符错误率 (Dental Terminology Character Error Rate, DT-CER) 衡量，Qwen3-ASR-1.7B 为 3.88%，低于 Whisper Large-v3 的 13.93%，陕西话在三个系统中均为最高。在约 1.7 小时严格不相交椅旁录音上，合成主导微调后普通话 CER 从 4.0 变为 2.5，四川话 CER 从 18.6 变为 13.5。七人专家盲评显示检索增强组临床复合分 4.34 高于基线 3.86，而仅人物设定组降至 3.54，病历抽取瓶颈仍在治疗概念归一化与处置区分。工程代价是须生成上述大规模对话语音并做声学渲染，且合成主导微调仍需以 854 分钟合成语音搭配 64 分钟真实语音做声学对齐。

**适用边界与深读导览：** 结论仅适用于常规门诊牙体与种植维护及阻生齿等流程，不覆盖颌面外科等医院级复杂工作流，且有意省略闲聊与价格谈判，合成到真实的声学差距与方言覆盖不均仍需独立诊室录音复核。深读可对照正文第 3 节查阅采样与滤波机制，对照第 5 节与第 6 节及附录核对消融与语音识别及抽取分解。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 椅旁记录难与牙科语音数据缺口

牙科诊室的记录方式受到操作姿势的硬性约束。医生在口内操作时需要佩戴口罩与手套，双手持续持械，几乎无法同步书写病历。许多记录只能在诊疗结束后凭回忆补写，而牙位编号、检查所见与处置细节在多位患者轮转后很容易遗忘或混淆，直接影响病历完整性与复诊判断，也让行政负担持续累积。

数据稀缺进一步锁死了语音书记员的训练。椅旁语音包含隐私信息与方言表达，诊室设备噪声明显，而临床流程历史上很少存档音频。转写多轮医患家属对话并对齐到结构化病历需要大量人工，知情同意与脱敏流程同样繁重，真实录音难以对外发布，导致公开可用的牙科语音对话资源长期缺失。

已有资源只能覆盖任务片段。在线问诊语料支持文本问答但缺少椅旁语音与结构化病历，英文初级保健语料支持对话到病历转换但聚焦全科且多为演员录制，中文与多语医疗语音语料提供孤立片段但缺少多轮互动与牙科诊断标签，三者缺口恰好是本任务所需组合，也难以同时检验临床准确与听觉真实。

#### 纵向档案与三段式生成分工

本文把任务定义为从椅旁语音出发，经由语音识别转写，再抽取主诉、客观检查、评估与计划 4 段式病历。为此，作者构建 DentalVoice 资源，包含 13,861 段多轮对话、162,612 轮次与约 274 小时合成语音，每例对话都约束于真实牙科病历，并配对方言语音与诊室声学条件，用于支撑识别与抽取两阶段基准。

该资源依托十年期真实病历档案建立纵向患者档案，覆盖 3,861 名患者，年龄跨度为 3 岁至 98 岁，平均为 41.2 岁，平均每名患者对应 3.4 次记录，极端个体多达 28 次复诊，时间跨度超过六年。约 20% 对话引入家属参与，形成面向儿童与老年照护的多方互动。每条记录包含人物属性、说话人区分的对话文本、映射到标准字段的脱敏病历与 16 kHz 单声道音频，方言覆盖普通话、陕西话、四川话与东北话。

#### 问诊逻辑与语音渲染的衔接

生成流程分为三部分，各自承担不同约束。患者档案构建负责纵向一致性，固定语音、方言、文化程度与既往史，使对话风格与发音特征同源，并过滤风格化音色以保留自然交谈感。剧本撰写负责把病历转化为多轮问答，其中患者侧从 14 例真实知情同意录音中提炼口语风格，分为 12 例优化与 2 例校验，由高温度任务模型、多维评审模型与反思模型迭代抑制术语堆砌，强调迟疑语气与焦虑表达。

医生侧依托来自执业医师考试指南的知识库，在 8 类主诉与 36 种诊断之间建立双向锚定，以轻量模型分类主诉、以向量检索映射诊断，并按预期熵减采样追问路径，以温度系数 0.7 保留临床随机性，待候选诊断收窄至两个以内转入定向核实。语音合成负责在方言基音上叠加语速与情绪提示，再经口罩滤波、麦克风限幅、房间混响与背景噪声处理，还原椅旁录音条件。对话质量由 3 种大模型评审与 7 名执业牙医分别检验，为后文讨论方言退化与治疗归一化留下对照。

知识锚定还处理了向量检索易混淆的边界情形。原文指出通用向量模型容易混淆牙龈出血与常规洁牙诉求等语义相近但临床意图不同的表述，阈值难以设定，因此改用轻量模型先将输入归入 8 类主诉或未定义类别，再对抽取实体做标准化并经向量检索映射候选诊断，无可靠命中时启用通用兜底流程。每轮追问依据候选诊断分布的预期熵减排序，并以柔性采样保留偶发次优选择，兼顾主干逻辑与真实问诊的随机偏离。

语音渲染侧以富有表现力的合成基座生成方言语音，再叠加集成式数字信号处理。口罩遮挡以局部滤波模拟高频衰减并做宽带增益补偿，胸戴麦克风以带通限制频率响应，诊室混响以指数衰减高斯白噪声构造房间脉冲响应并按干湿比例混合，硬件过载以双曲正切软限幅平滑削峰，最后叠加经低通处理的持续背景噪声。剧本同步生成的语境提示会指引合成侧调整语速快慢、情绪极性、音量大小与整体态度，形成问诊逻辑与语音渲染之间的直接衔接。

### 病历到对话再到语音的三段式总体流程

总体流程分为三块。左侧临床来源提供真实牙科病历与牙科知识图谱，病历覆盖主诉病史检查与计划，图谱覆盖 8 类主诉与 36 种诊断的双向映射。中间合成数据先由大模型撰写多轮对话，再由语音合成生成波形并可回写转写。右侧记录生成把对话或语音重新整理为结构化病历，输出覆盖主观客观评估计划 4 个部分。

为了看清三块之间的数据走向，请先阅读总览图。它把临床依据、合成对话语音与结构化病历放在同一画面，用箭头标出生成与回写的闭环，有助于定位后文画像构建、脚本撰写与语音渲染 3 个模块的位置，并理解转写如何回流到病历。

[![原论文 Figure 1：Overview of the DentalVoice dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/22ec2d326cf5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/22ec2d326cf5/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：临床来源合成对话语音与结构化病历三段式框架及文本语音闭环（原论文 Figure 1）。*

总览图左侧紫色虚线框内上为真实病历卡片，下为牙科知识图谱的牙齿节点网络。中间蓝色框内上为医生与患者头像相间的灰色气泡对话，下为麦克风与波形表示的合成语音，框间以 LLM 、TTS 与 ASR 箭头连接，表明文本与语音可以相互生成与转写。右侧绿色框内纵向排列 S 、O 、A 、P 四字母，分别对应主诉病史、检查影像、诊断与治疗随访，形成完整的书记员输出目标。

### 脚本撰写智能体如何兼顾口语真实与诊疗规范

画像构建为对话与语音提供一致的人物底座。数据集包含 3,861 名独立患者，年龄跨度 3 岁到 98 岁，平均 41.2 岁，性别与教育构成均衡。每位患者拥有纵向档案，平均 3.4 例记录，最多 28 次就诊，时间跨度可达 6 年。患者口语风格经由 14 段真实录音优化，其中 12 段用于优化与 2 段用于验证，以抑制术语堆砌并加入犹豫与语气词。

合成流程图把画像、脚本、语音与交付拆成四列。建议沿从左到右的箭头阅读，重点观察患者视角与医生视角如何在中间汇入同一份多轮对话文本，再进入语音渲染。注意左侧人物属性如何同时影响用词深浅与口音选择，这正是后文消融中检索与人格正交分工的来源。

[![原论文 Figure 2：DentalVoice data synthesis pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c995a60d3788/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c995a60d3788/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 2（出版显示裁切）。

*论文图 2：画像构建脚本撰写表情合成通道建模到配对交付的四阶段流程（原论文 Figure 2）。*

流程图最左侧纵向堆叠真实病历、人物画像与声音方言 3 张卡片，分别承载病情、文化程度家庭结构与角色情绪方言音量。中间脚本撰写智能体顶部为大模型，大脑图标分出患者与医生两条支路，前者带 GEPA 循环标志，后者连接知识图谱网络，共同形成中间多轮对话记录。原图中间对话框实际印成“Muti-turn Dialogue Transcript”，表示多轮对话文本（Multi-turn Dialogue Transcript），右下通道建模格实际印成“Noice”，表示噪声（Noise），均为原图拼写，不视为新增信号或组件。右侧上为语调语速口音滑杆，下为口罩削波混响噪声四格，问诊按期望熵减采样，温度为 0.7 。

### 表情合成与通道建模如何逼近诊室录音

以 1 秒诊室语音为例理解信号链。输入为 16 kHz 单声道波形，1 秒对应 16,000 个采样点。表情合成模块先按方言与人物画像选择基音，再依据上下文提示调整语速、情绪与音量，生成干净对话波形。随后数字信号处理链依次施加口罩衰减、胸麦带通、房间混响、硬件削波与环境噪声，输出仍为 16 kHz 单声道。原文未披露帧长步长、声学特征维度、码本结构与码率，无法给出帧级张量形状。

数据集统计图用 4 组面板展示人群、方言、复杂度与纵向轨迹。阅读时先看左上年龄与性别，再看右上方言与教育构成，最后看下方复杂度与复诊跨度，有助于判断样本偏态与纵向建模价值，并为后文方言识别差异提供人群背景。

[![原论文 Figure 5：Dataset Statistics](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/485b33540f23/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/485b33540f23/figure-5.png)

> **图片来源：** 原论文 PDF 第 13 页 Figure 5（出版显示裁切）。

*论文图 5：年龄性别方言教育复杂度与纵向复诊跨度的四组数据分布（原论文 Figure 5）。*

统计图左上年龄直方图在 30 岁附近出现峰值，性别条形显示女性 53.1% 与男性 46.9% 。右上方言条形以普通话约 3.1K 为主，陕西四川东北为浅灰短条，教育三档分别约 1.4K 、1.4K 与 1.3K 。左下环形显示多方参与 20.4% 与单人 79.6% ，病例复杂度低 8.1K 中 4.3K 高 355 。右下每人病例数在 1 次处最高并拖尾至 20 次以上，时间跨度集中在 0 天附近并延伸至 1,000 天，体现纵向复诊特性。

### 方言与术语如何制约牙科语音识别

评测围绕 15 例分层锚定病例展开，覆盖牙髓牙周种植与外科，包含普通话四川东北 3 种人物条件。对话质量由 3 个大模型评委按 1 分到 5 分打分，维度为扮演真实性、临床安全性与临床专业性，另由 7 名执业牙医提供 1,110 组盲评对应 2,220 个维度分。语音识别对比 Qwen3-ASR 0.6B 与 1.7B 及 Whisper Large-v3 1.55B ，指标为 CER 与 DT-CER ，术语权重取 3.0 。病历抽取在 1,000 例分层样本上比较 5 种抽取器。

| Model | CER(%) | DT-CER(%) |
| --- | --- | --- |
| Whisper L-V3 | 10.40 | 13.93 |
| Qwen3-0.6B | 4.13 | 6.14 |
| Qwen3-1.7B | 3.01 | 3.88 |

总体识别结果显示中文优化模型的优势。Qwen3-1.7B 取得 3.01% 的 CER 与 3.88% 的 DT-CER ，在两列均为展示表的最低值。Qwen3-0.6B 为 4.13% 与 6.14% ，仍明显优于 Whisper Large-v3 的 10.40% 与 13.93% 。每行 DT-CER 均高于同行 CER ，说明术语比日常用语更难，增大模型规模对术语的改善更为明显。下表进一步按方言拆分同一趋势。

| Model | Mand. | Dong. | Sich. | Shaan. |
| --- | --- | --- | --- | --- |
| Whisper L-V3 | 9.13 | 10.34 | 15.43 | 18.14 |
| Qwen3-0.6B | 3.79 | 4.44 | 4.54 | 6.83 |
| Qwen3-1.7B | 2.75 | 3.46 | 3.35 | 4.90 |

方言拆分显示陕西话最难。Qwen3-1.7B 在普通话 2.75% 、东北话 3.46% 、四川话 3.35% 与陕西话 4.90% 上均为展示表的最低值。Qwen3-0.6B 对应为 3.79% 、4.44% 、4.54% 与 6.83% 。Whisper Large-v3 对应为 9.13% 、10.34% 、15.43% 与 18.14% ，在复杂口音上退化严重。3 组模型都在陕西话上误差最高，原文归因于音系差异与训练覆盖不足。下表检验合成数据能否帮助真实录音。

| Subset | CERbase | CERFT | ∆CER | ∆DT-CER |
| --- | --- | --- | --- | --- |
| Mandarin | 4.0 | 2.5 | 1.5 | 2.2 |
| Sichuan dialect | 18.6 | 13.5 | 5.1 | 8.0 |

混合微调证实合成语料的术语价值。微调采用 854 分钟合成加 64 分钟真实的混合数据，留存约 1.7 小时异地录音验证。普通话 CER 基线 4.0% 降至微调后 2.5% ，CER 变化 1.5% ，DT-CER 变化 2.2% 。四川话 CER 基线 18.6% 降至 13.5% ，CER 变化 5.1% ，DT-CER 变化 8.0% 。合成主导的混合仍能把术语知识迁移到真实人声，但方言绝对误差依然偏高。语音自然度缺少人工听测与神经代理分数，相关结论仅来自转写误差，原文也未报告方差与置信区间。

### 提示消融与病历抽取中的治疗归一化瓶颈

提示消融显示检索与人格分工正交。基线直接由病历生成对话，检索增强加入问诊路径，人物增强加入口语约束，完全体同时加入两者。默认脚本模式仅需约 900 提示词元，而双智能体模式需约 8,500 提示词元且三项评分反而更低。Doubao-Seed-2.0-Lite 完全体总分 13.71 ，超过 Pro 的 13.23 并接近 GPT-5.4 的 13.85 。人物增强虽提升真实性，却使 Lite 安全性从 2.17 分降至 1.73 分，而检索增强稳定提升安全与专业性。7 名牙医的排序为检索最优、完全体次之，与模型评委在安全性上相关 0.949 、专业性上相关 0.839 。

| ASR | LLM Extractor | TPA | SCR | TxCM | Obj | Atom | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | GPT-4 | 0.809 | 0.920 | 0.545 | 0.659 | 0.917 | 0.741 |
|  | Baichuan-M3-Plus | 0.797 | 0.920 | 0.645 | 0.726 | 0.889 | 0.779 |
| Whisper Large-v3 | Qwen-Max | 0.794 | 0.920 | 0.663 | 0.732 | 0.869 | 0.777 |
|  | DeepSeek-V4-Flash | 0.804 | 0.920 | 0.578 | 0.673 | 0.878 | 0.739 |
|  | DeepSeek-V4-Pro | 0.832 | 0.917 | 0.473 | 0.642 | 0.878 | 0.716 |
|  | GPT-4 | 0.831 | 0.960 | 0.532 | 0.655 | 0.924 | 0.741 |
|  | Baichuan-M3-Plus | 0.815 | 1.000 | 0.630 | 0.719 | 0.893 | 0.775 |
| Qwen3-ASR-0.6B | Qwen-Max | 0.752 | 0.960 | 0.643 | 0.700 | 0.879 | 0.758 |
|  | DeepSeek-V4-Flash | 0.822 | 1.000 | 0.582 | 0.681 | 0.883 | 0.746 |
|  | DeepSeek-V4-Pro | 0.825 | 1.000 | 0.627 | 0.718 | 0.881 | 0.770 |
|  | GPT-4 | 0.834 | 0.960 | 0.533 | 0.656 | 0.923 | 0.741 |
|  | Baichuan-M3-Plus | 0.822 | 1.000 | 0.633 | 0.724 | 0.898 | 0.781 |
| Qwen3-ASR-1.7B | Qwen-Max | 0.768 | 0.960 | 0.652 | 0.709 | 0.888 | 0.767 |
|  | DeepSeek-V4-Flash | 0.816 | 1.000 | 0.575 | 0.674 | 0.884 | 0.742 |
|  | DeepSeek-V4-Pro | 0.835 | 0.960 | 0.619 | 0.718 | 0.877 | 0.769 |

上表为原文完整 Table 11 的全部 15 行，ASR 标签在原表中以合并单元格呈现。前 5 行为 Whisper Large-v3 组，中间 5 行为 Qwen3-ASR-0.6B 组，最后 5 行为 Qwen3-ASR-1.7B 组。按组比较总体分，Whisper 组 Baichuan-M3-Plus 为 0.779 ，高于同组 Qwen-Max 的 0.777 与其余三行。0.6B 组 Baichuan-M3-Plus 为 0.775 ，高于同组 DeepSeek-V4-Pro 的 0.770 与其余三行。1.7B 组 Baichuan-M3-Plus 为 0.781 ，高于同组 Qwen-Max 的 0.767 与其余三行。3 组中安全概念召回均在 0.92 到 1.00 之间饱和，而治疗概念匹配仅 0.47 到 0.66 ，直接拉低客观均值。紧凑模型经秩 8 系数 16 学习率 1e-5 微调后，内容保真度从 0.42 升至 0.72 。

雷达图把客观指标与原子字段分成左右两幅。建议先看左侧三角形的凹陷位置，再看右侧七边形在随访处置维度的内缩，据此判断瓶颈是否集中在治疗与处置环节。注意不同颜色折线的相对位置，尤其在治疗计划与随访处置两个轴上的分叉。

[![原论文 Figure 3：Performance of SOAP note extraction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/665a72cebead/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/665a72cebead/figure-3.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 3（出版显示裁切）。

*论文图 3：五种抽取器在客观指标与原子字段雷达图上的性能轮廓（原论文 Figure 3）。*

左侧客观雷达顶部牙位准确率约 0.8 ，右侧安全召回贴近 0.9 以上，左侧治疗匹配凹陷至约 0.6 ，各折线形态接近。右侧原子雷达主诉现病史与检查贴近 0.9 外圈，过往史约 0.85 ，诊断约 0.88 到 0.92 ，治疗计划约 0.78 到 0.95 起伏，随访处置约 0.73 到 0.85 一致内缩为最低。粉色 GPT-4 在治疗与随访维度相对靠外，蓝色 Baichuan-M3-Plus 整体稳定，绿色 Qwen-Max 在随访维度偏内。结论是叙事抽取尚可，但治疗术语归一化与已计划未执行的区分仍是主要误差源。

### 合成到真实的距离与可复现部署边界

作者明确 3 类边界。合成到真实存在声学差距，现有合成难以复刻复杂诊室混响与器械噪声，方言覆盖不均可能放大欠代表人群的误差。临床范围聚焦前线常规诊疗如种植、正畸与修复，未覆盖颌面外科等医院级复杂流程。对话范围紧扣可映射到病历的诊疗计划，省略了寒暄与价格商议等真实互动，附录亦指出术语权重变化不改变模型排序。

#### 识别与抽取基准的权衡

语音识别基准在合成测试集上比较了 Qwen3 系列与多语通用模型。Qwen3-1.7B 取得 3.01% 通用字错率与 3.88% 牙科术语加权字错率，Qwen3-0.6B 为 4.13% 与 6.14%，Whisper Large-v3 为 10.40% 与 13.93%，术语误差普遍高于通用误差，说明专业实体更难转写。术语加权采用加权编辑距离，对核心牙科字符施加 3.0 倍惩罚，插入保持单位代价，最终以加权误差除以加权总长计分。

方言分条件结果显示陕西话最难，Qwen3-1.7B 在普通话、东北话、四川话与陕西话上分别为 2.75%、3.46%、3.35% 与 4.90%，Whisper Large-v3 对应为 9.13%、10.34%、15.43% 与 18.14%。原文将其归因于语音分化与训练覆盖不足，方言分化在通用模型上更为剧烈，轻量 Qwen3-0.6B 仍保持可用水平，而通用模型在复杂口音下退化明显。

为检验合成语料能否迁移到真实椅旁录音，作者采用 854 分钟合成语音搭配 64 分钟真实语音微调 Qwen3-1.7B，合成与真实比例约为 13 比 1，并在约 1.7 小时互不重叠的真实录音上评估，其中包含 3 段普通话与一段四川话录音。普通话字错率由 4.0% 降至 2.5%，牙科术语误差下降 2.2 个百分点，四川话字错率由 18.6% 降至 13.5%，术语误差下降 8.0 个百分点，表明大体量合成术语覆盖结合少量真实声学对齐可以弥补领域知识缺口。

病历抽取基准在 1,000 例转写文本上比较 5 种抽取器，客观层考核牙位准确率、安全概念召回与治疗概念匹配，原子层覆盖主诉、现病史、既往史、口腔检查、诊断、治疗计划与转归 7 个字段，每个字段取召回与保真度的加权组合，总分取客观层七成与原子层三成加权。Baichuan-M3-Plus 总体占优，GPT-4 紧随其后，但所有抽取器都在治疗概念匹配与转归字段上受限，安全概念召回接近饱和而治疗匹配长期偏低，反映治疗术语归一化与计划已完成区分仍是瓶颈。

用 10,535 对训练与 402 对测试微调紧凑模型后，内容保真度由 0.42 提升至 0.72。微调采用低秩适配，秩为 8，缩放系数为 16，学习率为 1 × 10-5，以完整转写为输入生成结构化病历，并在患者层面严格划分训练与测试。内容保真度对每个有效字段计算预测与参考之间的归一化字符编辑距离，再以一减该距离后跨 9 个规范字段平均，说明该资源可为院内轻量部署提供监督信号。

术语加权的具体执行区分了插入与缺失替换代价。参考文本中的核心牙科字符被赋予 3.0 倍惩罚，假设转写中多出的字符按单位代价计入，缺失或替换则按目标字符权重计入，最终以加权误差除以全部字符权重之和计分。附录在随机一成测试子集上比较了多档权重取值，绝对分值随权重增大而上升，但 Qwen3-1.7B 优于 Qwen3-0.6B 优于通用模型的排序保持不变，因此主实验取 3.0 作为兼顾临床显著性与稳定性的折中。

抽取评测的合成总分亦有明确加权口径。客观层平均牙位准确率、安全概念召回与治疗概念匹配，原子层平均 7 个病历字段各自召回与保真度的组合，总分取客观层七成与原子层三成加权。跨 3 路识别输出与 5 种抽取器的十五格矩阵显示，安全概念召回长期处于 0.92 至 1.00 的饱和区间，而治疗概念匹配长期偏低，转归字段在 7 个字段中持续垫底，客观层因此成为拉低总分的主因，也对应治疗术语归一化与计划已完成区分的瓶颈判断。

#### 边界条件与复现口径

对话验证解释了提示组合的取舍。在 15 例分层锚定病例上，集中式剧本模式仅需约 900 提示词元，而双智能体模式需约 8,500 提示词元，前者更省且在真实感、安全与专业三项均占优。Lite 完全体总分为 13.71 分，Pro 完全体为 13.23 分，GPT-5.4 完全体为 13.85 分，继续增大规模的边际收益有限。仅有人设约束时 Lite 安全分由基线 2.17 分降至 1.73 分，而加入检索知识后安全与专业同步回升，说明人设改善真实感而检索提升安全，两者正交互补。

7 名牙医的 1,110 组盲评与模型评审在安全与专业上的相关系数分别为 0.949 与 0.839，检索优先的排序在两类评价中一致，检索条件在临床综合分上居首而仅有人设条件居末。附录另以更多模型复核同一排序，检索优于完全体、完全体优于仅有人设、仅有人设优于基线的格局在各模型家族稳定出现。可复现性方面，原文称发布合成对话、合成语音、知识图谱、生成流程与评测脚本并采用仅限研究许可，真实录音保留在合作机构不发布。

工程选型上，中文方言识别优先考虑 Qwen3 系列而非多语通用模型，陕西话需额外采集真实语料。对话生成达到指令跟随阈值后，结构化提示的收益大于继续增大规模，完全体兼顾安全与真实。病历抽取可选用 Baichuan-M3-Plus 类抽取器并重点优化治疗词表与计划执行状态区分，紧凑模型可用低秩适配在院内部署以兼顾隐私，复现时应以原文字符与随机种子为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz 单声道普通话与陕西四川东北三种方言条件口罩滤波胸麦带通混响软削波与低频噪声叠加原文未披露帧长步长码率与实时系数
- **训练与评测数据**：13,861 段多轮对话 162,612 轮次约 274 小时合成语音 3,861 名患者年龄 3 岁到 98 岁平均 41.2 岁 10 年真实病历档案 15 例分层锚定案例 1,000 例分层抽样病历抽取 854 分钟合成加 64 分钟真实混合微调与 1.7 小时异地留存真实椅旁录音
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时合成与评测经由模型接口完成真实录音保留在合作机构不发布
- **核心超参数与配置**：GEPA 用 14 段真实录音划分 12 段优化 2 段验证问诊采样温度 0.7 收敛阈值 2 例以内进入核验牙科术语权重 3.0 病历抽取总分 0.7 客观加 0.3 原子原子分 0.6 召回加 0.4 保真紧凑模型微调秩 8 系数 16 学习率 1e-5
- **推理速度与部署开销**：原文未披露延迟吞吐显存与实时系数仅报告双智能体约 8,500 提示词元对默认约 900 提示词元的开销与各模型轮次字数差异
- **开源产物与协议状态**：原文称在数据集平台发布合成对话合成语音知识图谱生成流程与评测脚本并采用仅限研究许可真实录音保留在合作机构不发布本次未完成链接可达验证
- **附录与补充材料要点**：附录给出双向知识图谱可视化与词云 GEPA 优化后患者提示问诊熵减采样与数字信号处理公式意图图双智能体流程术语权重敏感性与完整病历抽取矩阵及盲评界面

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2248`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2248/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2248.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2248`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以真实病历与知识图谱双向锚定及期望熵减τ=0.7采样约束问诊路径，并以1024阶FIR与混响参数显式建模口罩诊室通道，机制可验证且参数完整。

- 核心优势：同一合成集逐格核对Qwen3-ASR-1.7B总体3.01%与术语3.88%低于Whisper的10.40%与13.93%，并以四条件盲评分离检索增益与人物风格退化且八个模型族复现排序。

- 主要短板：真实声学验证仅约1.7小时且四川话仅一段录音，陕西话与四川话误差明显更高提示人群公平性风险，合成到真实差距仍需独立诊室录音复核。

- 主要短板：本文无人工语音自然度听测而临床量表不能代替听感评估，且治疗概念匹配仅0.47至0.66、处置字段持续最低，术语抽取依赖大模型自动标注仅人工抽查。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
