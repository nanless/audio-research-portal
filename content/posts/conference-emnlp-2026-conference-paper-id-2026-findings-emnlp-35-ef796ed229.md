---
title: "When Vocal Tone and Literal Meaning Diverge: An Acoustic–Semantic Incongruity Study for Large Audio–Language Models"
date: 2026-12-01
draft: false
description: "论文针对语调与字面意义背离时大音频语言模型偏向语义的问题，构建 77,559 个样本的可控合成数据集并以双任务微调与层级探测验证，双条件准确率从 0.320 提升至 0.683 且转写保持在约 0.07 ，代价是域外语义标签存疑与部分模型泛化回退。"
tags: ["数据集", "人类参与评测", "表示探测", "SFT", "语音情感识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "声调与字面背离时大音频语言模型的语义偏向与合成微调"
paper_digest_original_title: "When Vocal Tone and Literal Meaning Diverge: An Acoustic–Semantic Incongruity Study for Large Audio–Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.35"
paper_digest_workbench_source_sha256: "365bfc30655e780a69172bc1f9a7e969aedd191781ea03bf3e62a9bb7c8e6433"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.35/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.35.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对语调与字面意义背离时大音频语言模型偏向语义的问题，构建 77,559 个样本的可控合成数据集并以双任务微调与层级探测验证，双条件准确率从 0.320 提升至 0.683 且转写保持在约 0.07 ，代价是域外语义标签存疑与部分模型泛化回退。"
paper_digest_reader_sections: [{"heading":"语调与字面意义背离时模型为何只读文字不听声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"可控合成与双任务评估构成的完整研究闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从表演参考到可控语音的数据构建与质量核验","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"同时预测两种标签的有监督微调与层级探测设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"不一致样本暴露的语义偏向与微调带来的双标签提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"深层表征差距的缩小主要来自声学可解码性提升","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"意图标签、表演语音与微调范围决定的结论边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Fu Foundation School of Engineering and Applied Science, Columbia University, USA"],"name":"Yu-Wen Chen"},{"affiliations":["The Fu Foundation School of Engineering and Applied Science, Columbia University, USA"],"name":"William Ho"},{"affiliations":["School of Nursing, Columbia University, USA"],"name":"Maxim Topaz"},{"affiliations":["The Fu Foundation School of Engineering and Applied Science, Columbia University, USA"],"name":"Zoran Kostic"},{"affiliations":["The Fu Foundation School of Engineering and Applied Science, Columbia University, USA"],"name":"Julia Hirschberg"}]
paper_digest_abstract_sha256: "c46cfa3edb466a3d04045e221ae8053ff6b2337daa075f1927d83adf396f915d"
paper_digest_sidecars: {"citation.bib":{"sha256":"f3e386ac9ff734c6d2a10a78b271432d8f9a4fbecdef59ae115ffb2a6158a793","url":"/audio-research-portal/client/papers/2026-12-01/conference-ef796ed2298f42fbdcd5f56e/citation.bib"},"citation.json":{"sha256":"493c02f13fde0089f99bbc211125bf58567b9310cfee301bca831b7c2040ec56","url":"/audio-research-portal/client/papers/2026-12-01/conference-ef796ed2298f42fbdcd5f56e/citation.json"},"citation.ris":{"sha256":"6caf87d5cf62c92fb8ea3cedec804b77829be7b8c7400f7f2beafa6d01e0d8f3","url":"/audio-research-portal/client/papers/2026-12-01/conference-ef796ed2298f42fbdcd5f56e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d11b128ef3eea17b4fe263c9c2ca3903243eaee4f3b3ede3e4517546e8230a06","url":"/audio-research-portal/client/papers/2026-12-01/conference-ef796ed2298f42fbdcd5f56e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.35"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.35"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.35"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.35/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.35.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1dfa9d07c41e756fa80fc27fdb82ca03ec98d20d4afd6b8c32fc75b38fb74422"
paper_digest_api_reader_plan_sha256: "1093f757823cb7cfbb32821c81a32cbff43924e696226162d219a426c3b401bf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4e83e45d0eb1aab0d9d5e4af596c9f3330b6dff240756069d6c2c8dde7bdda7e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "58aae96e1d4506d6166608421e24d1ed89bc2065cbc4144f24d01de904861392"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "616ed058566c8d7a218ac3dce5850b34b585a750b6e52ea62622e086b297f3c1"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fe0a6aa20fcfd8c484b0c7fe5e209ee49435aba6b86507214dee847b9a0e111e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "SFT"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "ef274f71c97502f2198bcb10b7d8b247c532c6bd0751e0595fef1d29d4ae75f6"
paper_digest_publication_view_derivation_sha256: "1ecca4c64f538417cfc82f4ebffc2987ab8923701bb2adbfe4f857e4ab44c547"
paper_digest_publication_view_article_sha256: "5427d5f7e1b65fab34935c6b050b7da039329e15abd43f824a522127048b398b"
---

# 📄 声调与字面背离时大音频语言模型的语义偏向与合成微调

> 英文题目：*When Vocal Tone and Literal Meaning Diverge: An Acoustic–Semantic Incongruity Study for Large Audio–Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.35`
> DOI：`10.18653/v1/2026.findings-emnlp.35`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.35/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.35.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.4/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yu-Wen Chen：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- William Ho：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- Maxim Topaz：School of Nursing, Columbia University, USA
- Zoran Kostic：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- Julia Hirschberg：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA

## 📌 核心摘要

**问题与瓶颈：** 人类情感同时由声音与文字承载，输入为连续语音，输出需区分为声学情绪与语义情感。当挖苦、伪装赞美或掩饰悲伤出现时，声学音色与字面意义走向相反，依赖单模态极易误读说话人意图。现有大音频语言模型多为跨模态统一情绪标签，并在提示与音频冲突时偏向文本，根因在于深层表示逐渐丢弃声学线索而强化语义线索，导致不一致样本几乎无法被正确拆分。

**核心思路与方法架构：** 与沿用统一标签的最接近基线相比，本文增量在于显式配对声学情绪类别与语义情感极性，并以多任务指令要求同时输出两者。文本取自 GoEmotions 的 Reddit 语句，参考音频取自 CREMA-D 的表演式录音，先经 SEMamba 增强参考音频，再以 IndexTTS2 做零样本声音克隆，期间将情绪向量置零并关闭文本情绪提示，之后经声学情绪识别过滤与 whisper-base.en 转写校验，最终合成音频同时携带受控声学情绪与目标语义。监督微调采用秩稳定 LoRA，仅更新低秩增量而保留主干，并在 32 层 Qwen2-Audio 与 28 层 Kimi-Audio、Audio-Flamingo3 上做逐层线性探测以诊断声学语义鸿沟。

**关键实验与核心代价：** 在包含 5879 个测试样本的 CREMA-ASIS 测试集上，声学准确率、语义准确率与双条件准确率被同时考核，基线 Audio-Flamingo3 的三项数值分别为 0.426、0.780 与 0.320，而微调后变为 0.751、0.902 与 0.678，Qwen2-Audio 的双条件准确率则从 0.207 变为 0.683，转写词错率（WER）稳定在约 0.07，未出现转写能力退化。层级探测显示基线深层语义准确率超过 85%，声学准确率从 Whisper 编码器约 75% 下降至末层约 59% 到 67%，微调在深层带来 5.3 个百分点到 17.4 个百分点的声学增益而语义变化多在正负 2.5 个百分点以内，Kimi-Audio 第 28 层语义下降 7.6 个百分点为例外。人工验证仅用 150 个样本做负 1 到 1 情感打分与情绪分类，多数投票准确率为 64.6%，Krippendorff α 为 0.54。方法代价在于三模型共用同一套 LoRA 超参数以求公平而未必各自最优，训练须混入 CREMA-D 原始中性对与 MELD 自然表达以防遗忘，合成全程 FP32 输出 WAV 文件，探测仅用无隐藏层线性分类器经序列均值池化，跨域代价为 Audio-Flamingo3 在 MELD 上情绪提升但语义回落，Kimi-Audio 在 LISTEN 上声学回落。

**适用边界与深读导览：** 结论成立依赖夸张的表演式情绪、5 类声学情绪与 3 类语义情感的有限组合，以及意图标签而非感知标签，150 个样本中有两位评测者为共同作者，合成伪影与自发对话中的真实反讽尚未覆盖，LISTEN 语义标签实际编码声音表演而非文本情感，因此跨域语义比较需谨慎。代码与数据已给出 GitHub 链接但未提供可试听演示页，欲深究配对保留规则、探测层选择与 Kimi-Audio 末层异常，可查阅下方方法概述、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/yuwchen/CREMA-ASIS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语调与字面意义背离时模型为何只读文字不听声音

人类情感同时依赖嗓音与文字，同一句话换一种语调可能表达相反意图。论文把输入定义为一段同时包含声学实现与字面文本的语音，输出要求同时给出两类标签，一类是仅依据嗓音判断的声学情感，覆盖开心、中性、生气、厌恶、悲伤 5 个类别，另一类是仅依据字面含义判断的语义情感，覆盖积极、中性、消极 3 种极性。既有工作多为整段语音指定统一情感标签，默认两种线索始终一致，无法处理讽刺、嘲讽式夸奖或隐藏悲伤等背离情形，也难以判断模型究竟依赖哪一侧信息。

近期大音频语言模型把多种音频文本任务统一到单个模型，情感识别是其中典型应用。已有观察指出模型更偏向提示词中的文字描述，当文字与声音冲突时往往跟随文字。另有工作比较只听、只读与两者结合的指令，或用语音合成系统生成不一致样本，均发现一致的词汇主导现象。这些探索多为单任务设置，数据规模有限，只能揭示偏向而未提供缓解手段，也未要求模型对两种线索分别给出可对比的预测，难以支撑对说话人意图的细粒度分析。

为更恰当地刻画背离，论文选择声学用情感类别、语义用情感极性配对。前者保留开心、生气等丰富状态，后者反映事件本身的社会共识。例如 He had a car accident. 字面共识为消极事件，但说话人可用平淡、悲伤甚至幸灾乐祸的语调表达。典型场景包括用愉快语调抱怨以掩饰不满，用厌恶或生气语调说出表扬以实现嘲讽，以及用悲伤语调说出积极内容以隐藏个人困扰。论文同时保留双中性与单侧中性样本，避免模型形成两者必定不一致的错误先验。

核心难点在于构造词法单独预测必然失败的条件，使模型必须保留声学特征才能同时答对两问。论文用表演数据集的情感参考语音控制声学标签，用社交评论句子控制语义标签，合成大量交叉配对样本，并以双条件准确率要求两次预测同时正确。配合层级线性探测定义的声学语义差距，评测既检验最终行为偏向，也诊断中间表征中两类信息的可解码性，为后续缓解提供可复用的基准与分析框架。

### 可控合成与双任务评估构成的完整研究闭环

要复述从参考语音与文本到可评测样本的端到端链路，可先看研究总览示意。该图把语音合成、声学过滤、标签配对与双任务提问连成闭环，直观呈现不一致样本如何产生以及评测希望模型回答什么问题。理解该闭环后再看具体模块选择与张量形态，会更容易把握数据规模、过滤标准与探测设计的对应关系，下文围绕该图展开全部方法细节。

[![原论文 Figure 1：Study overview. The data creation process illustrates generating audio with an angry voice and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/56dbdb8cb8d9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/56dbdb8cb8d9/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页）。

*论文图 1：合成过滤与双任务评测闭环示意，声学标签与语义标签配对后送入统一提问（原论文 Figure 1）。*

图中下半部分已包含关键判断逻辑。上方浅蓝条带内声学识别模块向右引出表格，表格首行目标生气而识别为生气予以保留，次行目标生气而识别为开心用红色虚线划除并标红叉。下方黑虚线框内音频波形与文字 I appreciate that 配对，右侧分别标注红色生气与积极标签。灰色箭头将该音频送入黑色大音频语言模型框，框内红字要求同时识别声学情感与语义情感，右侧红字点明研究问题为模型能否区分两类信息。

与最近基线相比，论文未改动编码器与语言模型结构，实质增量在于数据与任务定义。保留的包括 Whisper 编码器、多模态投影与自回归语言模型，替换的是评测目标与训练信号，从单一情感标签改为声学与语义双标签。以 1 秒音频为例，波形经编码器变为隐序列，经投影进入深层语言模型， Whisper 侧维度为 1,280 ， Qwen2-Audio 侧为 4,096 ， Kimi-Audio 与 Audio-Flamingo3 侧为 3,584 。原文未披露采样率、帧长、步长、码率与帧率变化， 1 秒对应的帧数与拆分汇合细节无法复原，平均池化后才接线性探针进行 5 分类与 3 分类。

训练侧采用双标签有监督微调，混入原始中性配对与电视对话数据以防遗忘可识别类别，推理侧为离线整句生成严格 JSON ，不涉及流式分块、前瞻缓存或采样步数，原文未披露延迟与吞吐。评估侧同时报告声学准确率、语义准确率与双条件准确率，并以层级探测差距衡量表征层面的语义主导程度。合成、微调与探测三者共用同一划分，保证行为提升与表征变化可在同一基准上对照。

### 从表演参考到可控语音的数据构建与质量核验

声学参考选用表演数据集 CREMA-D ，共 7,442 段语音， 91 名演员，每人用 12 句情感中性文本表达基本情感。选用表演而非自然对话的原因在于许可更清晰，标签反映声音本身，且夸张表达更易识别，若连夸张合成都失败，自然场景只会更难。语义文本取自社交评论 GoEmotions ，筛选出赞同、钦佩、感激对应积极，烦恼、不赞成、失望对应消极，另保留中性作对照，共 2,255 个消极、 1,944 个中性、 2,267 个积极句子，并用大语言模型按 3 条规则过滤冒犯与书面化表达。

合成语音能否保留参考音频的情感倾向，需要独立于合成目标的主观证据。下方小提琴图汇总 150 个样本的 3 人评测结果，横轴为意图情感，纵轴为感知情感分数，可在查看混淆细节前先建立整体印象。下面结合图中坐标与分布说明中位趋势、分布宽度与离散形态，以判断控制是否成立。该验证每类抽取 10 个样本，评测者对标签与参考均不知情，保证判断不受语义干扰。

[![原论文 Figure 2：Results of subjective acoustic sentiment task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/35a4fcf8945c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/35a4fcf8945c/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页）。

*论文图 2：意图情感分组下的感知情感分数分布，中位趋势反映合成控制效果（原论文 Figure 2）。*

图中横轴从左至右为生气、厌恶、悲伤、中性、开心，纵轴感知分数从 -1 到 1 。红色生气分布底部集中，白色中位线接近 -1 ，橙色开心顶部宽阔，中位略高于 0 ，绿色厌恶、蓝色悲伤与灰色中性居中且中位接近 -0.3 到 0 。多数投票的类别准确率为 64.6% ，3 人一致性 Krippendorff α 为 0.54 。中性与厌恶最难辨认，弱线索易被归为中性，厌恶本身线索微妙，该模式与原始表演数据的混淆趋势一致，说明合成与参考在听感上保持相似。

为剔除明显偏离目标的合成，论文用声学识别模型初筛，仅保留目标与预测相近的组合，例如悲伤可接受中性，厌恶可接受惊讶或中性，避免因识别误差误删有效样本。再用基础转写模型比对文本，整体词错率约为 0.1 ，测试集剔除词错率大于 0.5 的样本。最终训练集 65,534 个样本，验证集 6,146 个样本，测试集 5,879 个样本，共 77,559 个样本，覆盖不一致、一致与单侧中性 3 类，分布略不均但每类均有数千样本，未强求严格均衡。

### 同时预测两种标签的有监督微调与层级探测设计

提示词要求模型以严格 JSON 输出两个字段，声学情感从开心、悲伤、生气、恐惧、厌恶、惊讶、中性、平静中单选，语义情感从积极、消极、中性中单选。其中恐惧等类别未出现在合成数据中，但为兼容电视对话数据的标签体系仍保留在提示词内，保证与已有评测口径一致。微调数据除合成集外，还混入原始表演数据的中性配对与电视对话 MELD ，后者提供更自然的情感表达，并用其情感与语义标签作为双任务目标，防止模型遗忘原有类别或只聚焦合成覆盖的类别。

微调采用秩稳定低秩适配，秩为 4 ，缩放系数为 32 ，作用于全部线性层，学习率为 1×10−5 ，梯度累积步数为 4 ，丢弃率为 0.1 ，每 2,500 步保存一次并选择整体最优。硬件涉及 NVIDIA L40 、 RTX A5500 与 A100-40 GB GPU 。为检验是否损伤原有能力，论文同时报告转写任务，微调前后词错率稳定在约 0.07 ，未见明显退化，该数值与合成阶段约 0.1 的整体词错率口径不同，不可直接对比。

为理解微调如何改变信息分布，论文对 Whisper 编码器、多模态投影、 Qwen2-Audio 的 1 、 2 、 9 、 17 、 25 、 32 层等深浅位置取隐状态，对 Kimi-Audio 与 Audio-Flamingo3 取 1 、 2 、 7 、 14 、 21 、 28 层及前者的多模态模块，分别做序列平均池化与末尾状态池化，再训练单层线性分类器独立预测 5 类声学与 3 类语义。优化采用 Adam 结合余弦退火，在 4 档学习率中按验证集选优。差距定义为两类准确率差的绝对值，变化量为微调减去基线，负的差距变化表示两类更接近。

推理与部署侧论文披露有限。评测为离线整句输入并解析 JSON ，未说明自回归采样策略、束宽、分块流式、前瞻窗口、缓存机制与采样步数，也未披露延迟、实时系数、吞吐与显存占用。探测为离线提取隐状态后独立训练探针，不参与生成梯度。复现时需注意提示词措辞会改变分数，例如输出类别代码与直接输出标签名称的结果不可比，附录对该差异有专门说明。

### 不一致样本暴露的语义偏向与微调带来的双标签提升

#### 语义主导的行为表现

评测采用训练、验证、测试 3 分，测试集 5,879 个样本，说话人与训练不重叠，指标为声学准确率、语义准确率与双条件准确率，后者要求两次预测同时正确。基线包括 Qwen2-Audio 、 Kimi-Audio 、 Audio-Flamingo3 与 GPT-audio-mini ，后者 928 个样本处理失败直接计错。转写以词错率监控能力保持。要先看偏向全貌，可看下方按情感与语义配对展开的准确率、召回率与调和平均热力图，该图把不一致、一致与中性关联 3 类条件并置，最能暴露模型何时回避不一致预测。

[![原论文 Figure 4：LALM performance across acoustic emotions and semantic sentiment pairs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1e48181d500c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1e48181d500c/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 4（出版显示裁切）。

*论文图 4：按声学情感与语义极性配对展开的准确率召回率与调和平均热力图（原论文 Figure 4）。*

图中为 3 行 3 列共 9 个热力子块，行对应不一致、一致、中性关联，列对应准确率、召回率与调和平均。每块横轴为 4 个模型，纵轴为具体配对。不一致首行中厌恶配积极全为 0.00 ，生气配积极准确率高达 0.89 、 0.84 、 0.82 而召回仅 0.02 、 0.27 、 0.44 ，悲伤配积极与开心配消极同样低召回。一致中生气配消极召回达 0.88 ，中性关联中语义中性而声学有情绪时模型多预测双中性，声学中性而语义有极性时表现相对更好， GPT-audio-mini 在多数不一致格为 0.00 。

#### 双条件准确率与联合评估

下表为 CREMA-ASIS 测试集主结果，覆盖 4 个基线与 3 个微调模型，指标为声学准确率、语义准确率与双条件准确率，可直接对比微调增益与转写保持情况。表内数值为小数形式准确率，基线双条件普遍偏低而微调显著提升，语义始终高于声学，该对比为全文最强证据，下面先呈现完整 8 行 4 列数值。

|  | Accacou | Accsem | Accdual |
| --- | --- | --- | --- |
| GPT-audio-mini | 0.174 | 0.716 | 0.153 |
| Qwen2-Audio | 0.356 | 0.669 | 0.207 |
| Kimi-Audio | 0.421 | 0.722 | 0.285 |
| Audio-Flamingo3 | 0.426 | 0.780 | 0.320 |
| Qwen2-Audio-SFT | 0.783 | 0.876 | 0.683 |
| Kimi-Audio-SFT | 0.752 | 0.896 | 0.673 |
| Audio-Flamingo3-SFT | 0.751 | 0.902 | 0.678 |

基线中 Audio-Flamingo3 表现最好，声学为 0.426 、语义为 0.780 、双条件为 0.320 ，但仍远未解决不一致，其他基线双条件为 0.153 到 0.285 。微调后 3 模型双条件升至 0.673 到 0.683 ，声学升至 0.751 到 0.783 ，语义升至 0.876 到 0.902 ，转写词错率稳定在约 0.07 。下表转向 MELD 电视对话的联合评估，模型不再被要求区分线索，仅被问及情感或语义，检验提示词变化后的泛化与原有能力保持。

|  | Emotion | Sentiment |
| --- | --- | --- |
| Qwen2-Audio | 0.518 | 0.545 |
| Qwen2-Audio-SFT | 0.529 | 0.585 |
| Kimi-Audio | 0.3426 | 0.476 |
| Kimi-Audio-SFT | 0.536 | 0.542 |
| Audio-Flamingo3 | 0.517 | 0.629 |
| Audio-Flamingo3-SFT | 0.532 | 0.603 |

MELD 上 3 模型情感识别均提升， Qwen2-Audio 从 0.518 升至 0.529 ， Kimi-Audio 从 0.3426 升至 0.536 ， Audio-Flamingo3 从 0.517 升至 0.532 。语义侧 Qwen2-Audio 从 0.545 升至 0.585 ， Kimi-Audio 从 0.476 升至 0.542 ，而 Audio-Flamingo3 从 0.629 降至 0.603 ，论文推测合成文本多样性有限，制约了原本语义较强模型的泛化。该表说明微调改善情感的同时可能带来语义权衡，需结合域外数据进一步判断。

### 深层表征差距的缩小主要来自声学可解码性提升

#### 深层差距的定量变化

要判断差距缩小来自声学提升还是语义下降，需要看深浅层的可解码曲线。下方 6 面板图按模型与微调前后组织，横轴从编码器、投影到深层语言模型，纵轴为测试准确率，红色为声学，绿色为语义，灰色带为两者差距。该图使用序列平均池化，末尾状态池化趋势见附录，理解该图后再看定量变化表与域外标签争议，会更清楚微调的作用边界。

[![原论文 Figure 5：Layer-wise probing accuracy for acoustic emotion (red) and semantic sentiment (green) across…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed69ef360720/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed69ef360720/figure-5.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 5（出版显示裁切）。

*论文图 5：平均池化下声学与语义可解码性随深度的发散与微调后收敛曲线（原论文 Figure 5）。*

图中上面一行基线深层明显发散， Qwen2-Audio 声学从约 0.75 降至约 0.58 ，语义升至 0.85 以上， Kimi-Audio 声学从约 0.76 降至约 0.67 而语义升至约 0.85 ， Audio-Flamingo3 趋势类似。微调后下面一行声学曲线明显抬平，深层提升在 0.053 到 0.174 之间，即 5.3 到 17.4 个百分点，语义变化多在正负 0.025 以内，唯 Kimi-Audio 第 28 层语义下降 0.076 并在多模态模块回升，提示该处存在分布失配，附录以 5 个随机种子复核了该异常。

下表为层级探测变化的精简摘录，保留深层代表与异常点，指标为声学变化、语义变化与差距变化，负的差距变化表示缩小。原文完整 Table 3（本精简表未列出），另含浅层与中间层结果，阅读时不可将本表最优直接推广为全表最优。声学提升在基线最弱的深层最集中，浅层变化较小，语义基本持平，该模式支持差距缩小主要来自声学可解码性改善的判断。

| Layer | ∆Accacou ↑ | ∆Accsem ↑ | ∆G ↓ |
| --- | --- | --- | --- |
| L25 | 0.174 | 0.006 | -0.168 |
| L32 | 0.168 | 0.025 | -0.143 |
| L28 | -0.010 | -0.076 | -0.067 |
| MIMO | 0.023 | 0.007 | -0.016 |
| L28 | 0.067 | 0.023 | -0.043 |

精简表显示 Qwen2-Audio 第 25 层声学提升 0.174 而语义仅 0.006 ，差距缩小 0.168 ，第 32 层声学提升 0.168 而语义为 0.025 ， Kimi-Audio 第 28 层声学为 -0.010 、语义为 -0.076 、差距为 -0.067 ， Audio-Flamingo3 第 28 层声学为 0.067 、语义为 0.023 、差距为 -0.043 。除 Kimi-Audio 第 28 层外，声学增益均大于语义变化，说明差距缩小主要由声学驱动。下表转向域外 LISTEN 的 1,123 个声学样本与 651 个语义样本，检验合成微调能否走出表演语音。

|  | Accacou | Accsem |
| --- | --- | --- |
| Qwen2-Audio | 0.515 | 0.409 |
| Qwen2-Audio-SFT | 0.570 | 0.470 |
| Kimi-Audio | 0.516 | 0.565 |
| Kimi-Audio-SFT | 0.481 | 0.330 |
| Audio-Flamingo3 | 0.607 | 0.508 |
| Audio-Flamingo3-SFT | 0.620 | 0.479 |

从跨行对比看，域外迁移并未带来一致增益，仅 Qwen2-Audio 在声学与语义两列同时上升， Audio-Flamingo3 声学小幅上升而语义略有回落， Kimi-Audio 两列均出现回落且语义回落幅度更大。这种分化说明合成语音微调对表演语音之外的泛化能力仍与原始模型基础相关，未胜出项的回落不能简单视为能力退化，后续小节将结合标签构成说明语义列的参考限度。

#### 域外语义标签的谨慎解读

LISTEN 上 Qwen2-Audio 声学从 0.515 升至 0.570 ，语义从 0.409 升至 0.470 ， Audio-Flamingo3 声学从 0.607 升至 0.620 而语义从 0.508 降至 0.479 ， Kimi-Audio 声学从 0.516 降至 0.481 ，语义从 0.565 降至 0.330 。论文指出 Kimi-Audio 曾在域内部分数据上微调过，本轮未包含这些数据导致偏离。更关键的是语义标签多来自音频或视听标注，文本转写单独交由强文本分类器判断时一致率仅 36.9% ，呼救文本被标为开心等示例说明该语义列不宜视为金标准，探测反映的是信息可及性而非模型必然使用。

### 意图标签、表演语音与微调范围决定的结论边界

#### 微调配置与探测结论的边界

方法层面的边界首先来自统一超参数。为公平比较，3 模型共用同一套低秩适配与学习率，论文承认该设置未必对每个模型最优，其他适配策略可能进一步提升，但非本文重点。适配器秩为 \(r=4\)，缩放系数为 \(32\)，学习率为 \(1 \times 10^{-5}\)，梯度累积为 4 步，丢弃率为 0.1，每 2,500 步保存一次并挑选最优检查点。

层级线性探测只能说明隐状态中信息的可解码程度，不能证明推理时模型必然使用该信息，差距缩小是诊断性证据而非因果链条。探测覆盖音频编码器、多模态映射器与早中晚六层大模型隐状态，平均池化后用单层线性分类器分别预测 5 类声学情绪与 3 类语义极性，附录以末尾池化与多种子复核增强可信度。

#### 标签来源与合成语音的可控性

数据层面标签多为意图而非感知。除 150 个样本的 3 人听辨外，其余标签来自演员意图，感知可能受听者主观与语义干扰。听辨中 2 名评测者为作者，另一人未参与构建，虽三者一致，但独立评审组会更强。合成语音可能含人耳难察的伪影，过滤依赖的识别模型本身不完美，测试集词错率大于 0.5 的样本已剔除，但残留误差仍可能影响学习，论文对此如实说明。

主观验证随机抽取每类 10 个、共 150 个测试样本，由 3 人分别给出从 \(-1\) 到 \(1\) 的声学情感分并指认声学情绪类别，多数投票准确率为 64.6%，3 人一致性为 0.54。中性与厌恶最难辨认，弱线索常被听成中性，合成与参考在听感分歧时仍保持声学相似，说明合成能受控复现参考音色与情绪走向。

#### 泛化范围与复现核对要点

泛化层面参考均为夸张表演语音，易于识别，连合成夸张都困难的模型在自然自发表演上只会更弱。论文在电视对话与混合域外集上验证部分迁移，但合成训练不足一轮即过拟合，说明冗余样本收益递减。数据集仅覆盖 GoEmotions 子集与 5 类声学、3 类语义，未涉及恐惧等类别与更细粒度情绪，未来需扩展文本多样性与情绪谱系，才能支撑真实讽刺与隐瞒场景。

域外验证剔除了与训练重叠的来源，混合集经映射与剔除模糊映射后保留 1,123 个声学样本与 651 个语义样本。电视对话集提供更自然的情绪表达，微调时加入原有真实语音有助于防止遗忘原有可识别类别。混合集语义标签沿用来源库的音频或视听标注，并非纯文本情感，文本分类器与其一致率仅 36.9%，故语义侧下降需谨慎解读。

复现需核对划分与提示词细节。论文给出代码与数据链接，第三方存档显示可访问，但权重下载与一键运行状态原文未披露，转写与双任务提示词、标签映射与过滤阈值见附录。工程选型上，若目标是同时输出两种线索，可在合成不一致数据上做双标签微调并监控转写词错率，若目标是单任务情感，需注意语义强的模型可能在语义侧回退，应以域内双条件与域外行为共同验收，而非只看单一准确率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成输出为 WAV 文件并经语音增强后用于参考克隆，编码侧使用 Whisper 编码器，原文未披露采样率、帧长、步长、码率、前瞻延迟与实时系数数值
- **训练与评测数据**：训练集 65,534 个样本，验证集 6,146 个样本，测试集 5,879 个样本，共 77,559 个样本，91 名演员按 63 / 14 / 14 人划分，语义源为 2,255 个消极、1,944 个中性、2,267 个积极句子，另混入表演中性配对与电视对话 MELD ，域外验证用 1,123 个声学与 651 个语义样本
- **算力与训练耗时**：训练使用 NVIDIA L40 、RTX A5500 与 A100-40 GB GPU ，每 2,500 步保存一次并选优，探测训练用 Adam 结合余弦退火，原文未披露具体耗时与占用
- **核心超参数与配置**：秩稳定低秩适配秩为 4 ，缩放系数为 32 ，作用于全部线性层，学习率 1×10−5 ，梯度累积 4 步，丢弃率 0.1 ，探测在 5×10−2 到 1×10−3 共 4 档学习率中按验证集选优，训练 20 轮
- **推理速度与部署开销**：评测为离线整句生成严格 JSON ，转写词错率稳定在约 0.07 ，原文未披露延迟、吞吐、显存占用与参数量
- **开源产物与协议状态**：论文给出代码与数据链接，第三方存档显示可访问，但归属未确认为作者资源，权重下载与一键运行状态原文未披露，复现需按附录提示词与映射自行组织
- **附录与补充材料要点**：附录给出双任务提示词、句子过滤规则、合成与增强设置、声学过滤保留对、低秩适配与探测参数、域外划分与标签映射、补充探测曲线、多种子复核与失效案例讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.4/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.5/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.35`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.35/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.35.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.35`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：显式正交配对5类声学情绪与3类语义情感，构建77559样本可控不一致数据集并给出完整合成过滤链路。

- 核心优势：在5879样本测试集上三款开源模型双条件准确率从约0.2-0.32同步提升至约0.67-0.68且转写WER稳定约0.07。

- 主要短板：人工验证仅150个样本多数投票准确率64.6%且Krippendorff α仅0.54，其中两位评测者为共同作者外推受限。

- 主要短板：LISTEN语义标签实际编码声音表演而非文本情感，与纯文本代理标注一致率仅36.9%导致跨域语义不可比。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
