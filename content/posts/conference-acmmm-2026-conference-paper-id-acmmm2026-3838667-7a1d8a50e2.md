---
title: "SpeechSense: A Paralinguistic-Focused Dataset for Fine-Grained Speech Sentiment Analysis"
date: 2026-12-15
draft: false
description: "针对文本转写丢失韵律与标签过粗的问题，SpeechSense 以语义中性载体句加角色扮演合成构建 8 类姿态数据，证明有监督后有声模型大幅拉开纯文本模型，但全合成与单引擎仍限制部署外推。"
tags: ["数据标注", "数据集构建", "多模态学习", "语音情感识别"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只听语气就能分辨态度吗，语音情感分析的韵律主导证据"
paper_digest_original_title: "SpeechSense: A Paralinguistic-Focused Dataset for Fine-Grained Speech Sentiment Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3838667"
paper_digest_workbench_source_sha256: "e5b5d7e9afc2d1f89cfd47f73d3277589e2b3eda393a171ead60087fe393c4db"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3838667"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.17931v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对文本转写丢失韵律与标签过粗的问题，SpeechSense 以语义中性载体句加角色扮演合成构建 8 类姿态数据，证明有监督后有声模型大幅拉开纯文本模型，但全合成与单引擎仍限制部署外推。"
paper_digest_reader_sections: [{"heading":"说什么与怎么说的分离，级联转写为何丢失态度","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"八类姿态的声学定义与三阶段构建全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"载体文本解耦与角色扮演合成的变量控制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双阶段人工校验与冻结边界的训练设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"韵律主导的定量证据，失效模式与规模效应","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成冷启动的边界，未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong"],"name":"Shicheng Ma"},{"affiliations":["Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong"],"name":"Wenqian Cui"},{"affiliations":["Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong"],"name":"Irwin King"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"25884ec393cce1631b9627ca68342f5e95814674a76fb07e13a172a829dafd20","url":"/audio-research-portal/client/papers/2026-12-15/conference-7a1d8a50e2495e8bf6720bff/citation.bib"},"citation.json":{"sha256":"8382dc840384388c7e69a744019b8bfe790ac754bf8fd14b7f05fa95c5c491ac","url":"/audio-research-portal/client/papers/2026-12-15/conference-7a1d8a50e2495e8bf6720bff/citation.json"},"citation.ris":{"sha256":"7f30baf24af4dc75482d8dc44c0e42ed00387c80251ad6f9d176efc85ed7b302","url":"/audio-research-portal/client/papers/2026-12-15/conference-7a1d8a50e2495e8bf6720bff/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b2a38308bea769cda75a655a8237765886ed17294fd9dee8b9e10c97e7856268","url":"/audio-research-portal/client/papers/2026-12-15/conference-7a1d8a50e2495e8bf6720bff/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3838667"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3838667"
paper_digest_conference_doi: "10.1145/3767308.3838667"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3838667"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.17931v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "243e9c29752d4c216e4f16cfca62d3c0a899cbcf58dfb76393414d17ce8585f2"
paper_digest_api_reader_plan_sha256: "78b25fd240adb43102300671c79125766b041d88e1354b661239c4da0af5cf9f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "009adb56745c0fa92cff2983a5191e48c5f0a36e74c7299532422f355ebcce7e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c5335dee78ccbf36d85881823b43579a88756abc673e4466a9b303e5e9ec5a5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "799e55299b6c3651038666810afbd0c54e861b3cb2c466612e733aa711114485"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "695380e4fe067a74fe1df785a5f53f042589acdd42e9be8e1b31e518ec69b46e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.data-annotation","label":"数据标注"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 只听语气就能分辨态度吗，语音情感分析的韵律主导证据

> 英文题目：*SpeechSense: A Paralinguistic-Focused Dataset for Fine-Grained Speech Sentiment Analysis*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3838667`
> DOI：`10.1145/3767308.3838667`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3838667) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.17931v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Shicheng Ma：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong
- Wenqian Cui：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong
- Irwin King：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 语音情感分析的输入为连续语音波形，输出为说话人人际立场类别，关键在于分辨说什么之外的怎么说。主流级联路线先用自动语音识别转写为文本再做文本情感分类，这一过程不可逆地丢弃音高轮廓与节奏等副语言信息，且转写词错会向下游传播，导致声学相近但态度相反的 utterance 转写后不可区分。另一瓶颈是标签粒度失配，IEMOCAP 与 RAVDESS 等主流库聚焦高兴与悲伤等基础情绪，缺少招聘与客服所需的自信与不耐烦等社交敏感立场。

**核心思路与方法架构：** 本文定义自信与讽刺等 8 类韵律主导的人际立场，并以可跨标签复用的语义中性载体句隔离韵律，直击文本流水线丢失怎么说的根因。沿单条样本看，先由 Qwen3-Max 按无显式情感词与语义中性等约束生成时长 3 秒至 8 秒的载体文本，再用 Lovo.ai 的 30 个音色之一以角色扮演式导演指令合成目标韵律，最后经 Prolific 平台至少 3 名标注者独立听辨，以多数票与对齐生成目标两阶段过滤保留 669 个测试片段。训练统一用交叉熵损失，多模态大模型冻结主干并在注意力模块加低秩适配与线性头，语音编码器先训头再整体微调，按离线整句分类评测。

**关键实验与核心代价：** 合成保真方面，以词错率（Word Error Rate, WER, 越低越好 ↓）衡量，Whisper-large-v3 转写下测试集 Avg 列为 3.70%，训练集 Avg 列为 5.42%，其中测试行 Sarc 列为 7.98% 为该行最高而 Neut 列为 3.26%，训练行 Neut 列为 9.98% 为该行最高而 Sarc 列为 8.57%。在 669 个测试片段上，以准确率（ACC）与宏 F1 为指标，最佳声学模型 Qwen2.5-Omni-7B 音频模式监督结果为 56.95% 与 56.76%，高于最强可比纯文本基线同模型文本模式的 26.76% 与 22.27%。零样本时全部模型宏 F1 仅为 1.31% 至 6.63%，监督后多模态音频为 53.38% 至 56.76%，语音编码器为 42.45% 至 45.06%，而 Qwen2.5-Instruct-3B 文本模式监督宏 F1 为 4.60%，低于其零样本的 6.63%。代价方面，多模态音频从 3B 扩至 7B 时宏 F1 从 53.38% 变为 56.76%，增益集中于讽刺与自信等复杂类，标注一致性 Fleiss 系数为 0.4437。

**适用边界与深读导览：** 结论成立前提是合成韵律保真且载体文本确无先验，未覆盖真实录音与非英语及长时对话部署，30 个音色虽覆盖全部标签但仍来自单一引擎。数据集以 CC BY 4.0 在 GitHub 发布，可对照试听验证韵律现象。值得深读的线索是文本中立性是否真由跨架构文本失败共同证成，混淆对是否落在声学相邻而非标签含混，以及说话人与标签矩阵平衡是否真消除音色捷径。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Sher13cked/SpeechSense> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说什么与怎么说的分离，级联转写为何丢失态度

有效的语音理解需要同时回答说了什么与怎么说两件事，前者是词语内容，后者是韵律、音色、停顿、重音与语速等副语言信息。在招聘、客服与健康照护等场景中，自信与紧张、热情与不耐烦的差别往往不在字面，而在具体说话方式，单看转写文本无法区分，这正是语音情感分析要解决的核心矛盾。招聘面谈中自信与紧张的区分可影响用人判断，客服与照护对话同样依赖语气传递的投入与疏离感。

#### 级联转换的损失与标签错位

主流工业做法是级联流程，先用自动语音识别把音频转成文本，再用文本情感模型分类。这种做法把连续声学信号压缩为离散词序列，音高轮廓、节奏与能量起伏被不可逆地丢弃。论文以同一句载体文本为例，同一句话可以是热情倡导，也可以是不耐烦的催促，差别完全在声学实现，转写后两者相同，下游模型只能猜测，转写误差还会进一步传导并损害情感判断，词错误率上升会直接拉低下游准确率。

与之相对的端到端做法直接处理原始波形或连续语音表征，保留副语言保真度。语音编码器与多模态大语言模型分别从大规模音频数据中学习声学表征，或在统一架构内整合声学与语言信息。论文指出，韵律线索往往独立于词义甚至与之矛盾，讽刺即为典型，级联转写恰恰抹去这类关键证据，这是选择直接建模声音的根本原因，也为后文对比有无声学通路的受控评测提供依据。

第二个瓶颈是标签粒度错位。国际情感语料库约 12 小时视听数据、瑞尔森情感语料库、克雷马语料库与德语情感语料库等多围绕愤怒、高兴、悲伤与中性等基本情绪。它们适合刻画强烈的内部状态，却难以描述指向对话对象的社交姿态，例如是否让人感到温暖、可信、冷漠或讽刺，而招聘与客服恰恰需要后者。离散基本情绪框架与维度模型本为内部状态设计，并未给出可直接标注人际姿态的离散集合。

声学心理学研究为每类姿态给出可辨识的签名，例如自信表现为时长较短、强度较高与果断下降的音高轮廓，紧张表现为微颤、平均音高偏高与节奏不规则，热情表现为音域展宽与动态起伏，不耐烦则为咬字短促、戛然而止与僵硬断奏，温暖与冷漠、讽刺与中性亦各有音色与语速上的对照，这些差异共同构成后文合成与验证的依据。效价、唤醒度与支配度等维度原则被转用于组织对照关系，使每组差异可被韵律实现所隔离。

#### 姿态集合与评测含义

由此得到本文的任务定义，输入为 3–8 秒语义中性的载体句音频，输出为 8 类人际姿态之一，具体包括自信、紧张、温暖、冷漠、热情、不耐烦、讽刺与中性。为凸显韵律分工，标签按声学与交互属性组成 4 对对照，即内心确定性、高能量效价、社会联结与韵律偏离，分别隔离确定性、效价、投入度以及韵律与字面是否一致的差异，其中讽刺的复杂性正在于韵律与字面相互矛盾。

该集合并非直接照搬已有方案，而是借用效价、唤醒度与支配度等维度原则并将其转用于人际场景，每组对照只隔离一种差异，第四组另行刻画韵律与词义是否对齐。这种设计使同一载体文本可在不同姿态下复用，迫使模型依赖声学而非词汇先验，也使自信与中性这类缺少显著起伏的姿态天然更难区分。载体文本生成时排除显性情感词并要求结构多样，为声学可学性留下干净前提。

评测同时看准确率与宏平均 F1，前者按样本合并统计答对比例，后者先算每类 F1 再平均，避免大类淹没小类。语义中性设计要求文本本身不可解，真正可学的差异只留在音高、节奏与音色之中，这为后文对照有无声学通路的实验埋下前提。文本通路在监督后仍停留在低位，而音频通路显著走高，正好检验这一设计是否成立。

### 八类姿态的声学定义与三阶段构建全景

SpeechSense 定义了 4 组 8 类标签，每组是一对对照。内部确定性组包含自信与紧张，前者以较短时长、较高强度与果断的降调为标志，后者以基频微颤、平均音调偏高与不规则节奏为标志。高能量效价组包含热情与不耐烦，前者音域宽且轮廓起伏，后者咬字短促、停顿生硬而节奏断裂。

社会联结组包含温暖与冷漠，前者音色柔和、气息感与音高稳定，后者韵律变化小、停顿延长而语速偏慢。韵律偏离组包含讽刺与中性，前者平均基频偏低、语速偏慢并带鼻音，关键在韵律与字面矛盾，后者作为声学对照，没有显著的音高与能量偏离。四组分别对应确定性、效价、投入度与图文一致性等维度。

下段导读对应构建流程图，图中自上而下分为文本设计、语音合成与人工校验三个阶段，箭头标出 960 句到 960 条音频再到 669 条保留的收缩过程，有助于看清文本与韵律在何处解耦，又在何处汇合为最终标签。

[![原论文 Figure 1：The SpeechSense dataset construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e2d07694749/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e2d07694749/figure-1.png)

*论文图 1：三阶段构建流程，从解耦文本生成到角色扮演合成再到人工校验筛选（原论文 Figure 1）。*

该流程第一阶段用 Qwen3-Max 生成 120 句 × 8 类共 960 句载体文本，第二阶段用 Lovo.ai 的 30 个发音人轮廓加角色扮演指令合成 960 条富含韵律的音频，例如把讽刺设定为受捉弄后的冷淡道谢。第三阶段每条至少 3 人标注，多数投票保留占最终集 93.12%，参照对齐保留占 6.88%，最终保留 669 条。按原文一步计算，\(669 ÷ 960 = 0.696875\)，即 69.7% 保留率，分子为人工通过数，分母为合成总数，结果去向为评测用的金标准测试集。

为防止模型记住特定写法，训练与测试采用不同文本源，训练集用 Gemini 3 Pro 生成的 1,522 条弱监督数据，测试集用 Qwen3-Max 生成的 669 条人工校验数据。两者共享 30 个发音人，但 26 个发音人覆盖全部 8 类，另 4 个覆盖 7 类，因此发音人身份无法作为标签捷径，模型必须分离细粒度韵律而非记忆音色。

### 载体文本解耦与角色扮演合成的变量控制

第一阶段的关键是让文本不再泄漏答案，生成时遵守 5 条约束，不含显式情绪词，内容贴近日常对话，语义中性以便跨标签复用，句式覆盖陈述、祈使与条件以防句法过拟合，时长控制在 3–8 秒。Qwen3-Max 在此只负责载体文本，不负责态度实现，态度留待合成阶段的表演指令完成，选型依据是约束遵循与词汇多样性，而非推理能力。

以贯穿全文的例句 We can’t wait another decade 为例，端到端张量流可理解为文本与风格指令双输入，合成器输出连续波形，编码器输出隐状态序列，注意力池化压缩为定长向量，线性层输出 8 维对数几率，再经归一化得到类别概率。对数几率为连续型变量，经交叉熵驱动梯度更新，结果去向为 8 类姿态判决。原文未披露采样率、帧长与步长、码率与隐层维度，因此这里只能讲清分支与汇合点，无法给出每帧的具体形状。

下表概括训练与评测划分及发音人声学多样性，为判断是否存在身份泄漏与文本泄漏提供公平性前提，阅读时注意训练与测试的文本源与校验方式不同。

| Dataset Source | Val. Method Clips | Spkrs |
| --- | --- | --- |
| Training Set Gemini 3 Pro | Weakly-Sup. 1,522 | 30 |
| Test Set Qwen3-Max | Human-Val. 669 | 30 |
| Speaker Diversity (shared control utterance, 30 profiles) |  |  |
| Gender balance | 16 M / 14 F |  |
| Mean F0 range | 190.6–315.8 Hz (std = 41.7) |  |
| Formant F1 / F2 (std) | 58.3 / 94.2 Hz |  |

该表显示训练集与测试集分别为 1,522 条与 669 条，各用 30 个发音人，性别组成为 16 名男性与 14 名女性。在共享控制句上，平均基频范围为 190.6–315.8 Hz，标准差为 41.7 Hz，共振峰 F1 与 F2 的标准差分别为 58.3 Hz 与 94.2 Hz，说明音高与声道特征足够分散。结合 26／30 个发音人全覆盖 8 类的结构，可以认为音色不是可利用的捷径，剩余差异主要来自韵律实现。

### 双阶段人工校验与冻结边界的训练设计

人工校验通过 Qualtrics 发布任务，经 Prolific 招募母语为英语、具有学士及以上学历且历史通过率 ≥99% 的标注者，候选池为从 150,000 以上中筛出的 23,006 人。每条音频至少由 3 人独立判断，先看能否形成 3／3 或 2／3 的多数一致，能则直接保留，不能则进入参照对齐，若至少 1 人与合成目标一致仍保留，以挽回细微但准确的表达。

下表列出招募筛选与过滤统计，表前需明确阈值含义，表中 ≥3 指每条至少 3 人，≥99% 指历史通过率下限，相等即满足条件，动作均为保留或纳入，阅读时注意 623 与 46 均为占最终集比例而非占 960 的比例。

| Metric | Value |
| --- | --- |
| Annotator Recruitment |  |
| Platform | Prolific |
| Eligible candidate pool | 23,006 (from 150,000+) |
| Screening: Language | Native English |
| Screening: Education | Bachelor’s+ |
| Screening: Approval rate | ≥99% |
| Annotators per clip | ≥3 |

表后解释关键对照，过滤前为 960 条，多数投票保留 623 条，占最终集 93.12%，参照对齐保留 46 条，占 6.88%，合计 669 条，保留率为 69.7%。总体 Fleiss’ Kappa 为 0.4437，按 Landis 与 Koch 的 0.41–0.60 区间判为中等一致，与 CREMA-D 的 \(\kappa = 0.42\) 和 IEMOCAP 的 \(\kappa = 0.40\) 相近，明显高于 EmoNet-Voice 的 Krippendorff’s \(\alpha = 0.14\)，说明细粒度合成姿态仍可达到可比的人类共识。

训练采用统一的冻结主干加线性头加交叉熵协议，以隔离表征能力差异。多模态大语言模型取 Qwen2.5-Omni 的 3B 与 7B，冻结主干并在注意力模块使用 LoRA，末端加随机失活率为 \(p = 0.1\) 的线性头映射到 8 类。纯文本对照取同语言主干的 Qwen2.5-Instruct 3B 与 7B，无音频编码器。语音编码器取 Whisper-large-v3、HuBERT-large 与 Wav2Vec2-large，各加注意力池化与线性头，先只训头再解冻全网联合微调。超参数完整取值指向补充仓库，正文未列出。

推理与部署路径为整句前向分类，没有分块流式、前瞻窗口、缓存与多步采样，原文未披露延迟、实时率与显存开销。因此本文能回答哪种表征更适合细粒度姿态，不能回答哪种方案更适合实时对话，工程选型时需另测时延与资源占用，温度等采样参数原文缺值，写作中不按惯例补充。

### 韵律主导的定量证据，失效模式与规模效应

评测协议是跨源泛化，模型在 Gemini 3 Pro 文本源的 1,522 条上训练，在 Qwen3-Max 文本源的 669 条金标准上测试。指标方向为准确率越高越好，宏平均 F1 越高越好，词错误率越低越好，记为 ↓。所有模型共享冻结主干加线性头的训练方式，因此差异反映表征与模态，而非训练技巧，文本模型只见转写，音频模型可直接使用声学证据。

#### 类别均衡与合成可懂度

为说明评测不受类别先验主导，下图展示测试集八类占比的均衡结构，阅读时注意各扇区标签与百分比，极值需指明具体类别与条件，避免把个别扇区当作整体。

[![原论文 Figure 2：SpeechSense Dataset Label Distribution.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e2d07694749/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e2d07694749/figure-2.png)

*论文图 2：测试集八类姿态占比饼图，分布均衡且最低类别仍超一成（原论文 Figure 2）。*

该饼图无子图与曲线，八个扇区对应八类姿态。最高值为紧张与讽刺并列 13.15%，其次为温暖与不耐烦并列 13.00%，热情为 12.56%，自信与中性并列 11.96%，最低为冷漠 11.22%。八项相加为 100.0%，最低类仍超 10%，区间仅 11.22%–13.15%，说明类别先验接近均匀，准确率与宏平均 F1 的提升更可能来自韵律理解而非猜大类。

下表为词错误率分析，数据由 Whisper-large-v3 转写全集后与生成用载体文本比较得到，表头 ↓ 表示数值越低可懂度越好，列为 8 类加平均列，行为训练集与测试集两行。

| Dataset | Conf. | Nerv. | Warm | Apat. | Pass. | Impat. | Sarc. | Neut. | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Training Set (↓) | 5.00% | 2.32% | 0.18% | 9.31% | 1.15% | 6.18% | 8.57% | 9.98% | 5.42% |
| Test Set (↓) | 2.90% | 1.43% | 3.88% | 1.38% | 7.20% | 1.27% | 7.98% | 3.26% | 3.70% |

该表逐格核对后应为训练集平均 5.42%，测试集平均 3.70%，说明合成语音清晰且无严重伪影。讽刺类为训练集 8.57% 与测试集 7.98%，在测试行中为最高，中性类为训练集 9.98% 与测试集 3.26%，其中训练集中性 9.98% 为该行最高。原文将讽刺的高词错误率解释为合乎预期的声学复杂性，而非质量缺陷，因为讽刺本就挑战针对中性语音优化的识别模型。

#### 有监督后韵律主导与规模效应

下表为主分类结果，覆盖零样本与有监督两大条件，模态分为文本与音频，模型覆盖多模态大语言模型、纯文本大语言模型与纯语音编码器，阅读时同一划分内逐项比较，换指标或换条件另起判断。

| Model | Modality | Acc | Zero-shot Macro F1 | Acc | Supervised (Ours) Macro F1 |
| --- | --- | --- | --- | --- | --- |
| Multi-modal LLMs |  |  |  |  |  |
| Qwen2.5-Omni-3B | Text | 8.22% | 3.79% | 25.26% | 19.71% |
| Qwen2.5-Omni-3B | Audio | 3.74% | 1.31% | 54.86% | 53.38% |
| Qwen2.5-Omni-7B | Text | 11.36% | 6.20% | 26.76% | 22.27% |
| Qwen2.5-Omni-7B | Audio | 11.96% | 2.96% | 56.95% | 56.76% |
| Text-only LLMs |  |  |  |  |  |
| Qwen2.5-Instruct-3B | Text | 15.84% | 6.63% | 14.20% | 4.60% |
| Qwen2.5-Instruct-7B | Text | 11.36% | 4.33% | 25.26% | 15.97% |
| Speech Encoders |  |  |  |  |  |
| Whisper-large-v3 | Audio | 13.30% | 5.03% | 45.44% | 45.06% |
| HuBERT-large | Audio | 10.16% | 3.87% | 44.39% | 43.79% |
| Wav2Vec2-large | Audio | 12.56% | 3.17% | 44.54% | 42.45% |

零样本阶段所有模型接近随机，宏平均 F1 仅 1.31%–6.63%，其中 Qwen2.5-Omni-3B 音频为 3.74% 准确率与 1.31% 宏平均 F1，反而低于同规模文本的 8.22% 与 3.79%，说明预训练主干不自带细粒度姿态表征。有监督后音频模型全面拉开文本模型，Qwen2.5-Omni-3B 音频达 54.86% 准确率与 53.38% 宏平均 F1，7B 音频达 56.95% 与 56.76%，而同主干文本仅 25.26% 与 19.71% 及 26.76% 与 22.27%。纯文本 Qwen2.5-Instruct-3B 有监督后为 14.20% 与 4.60%，甚至低于自身零样本的 6.63%，呈现模式坍缩。语音编码器三者为 Whisper-large-v3 的 45.44% 与 45.06%，HuBERT-large 的 44.39% 与 43.79%，Wav2Vec2-large 的 44.54% 与 42.45%，收敛在约 2.6 个百分点带宽内。多模态音频领先编码器约 10–14 个百分点，3B 到 7B 音频宏平均 F1 从 53.38% 升至 56.76%，增益集中在讽刺与自信等需解耦矛盾韵律的类别。

#### 失效模式与未胜出项

音频模型的错误不是随机分散，而是有声学解释的邻近混淆。紧张最易检出，F1 为 68–80%，因基频微颤、平均音调偏高与不规则节奏稳定可学，中性与自信最难，多在 45% F1 以下，因两者都缺少显著韵律偏离而互混。需要效价区分的高能量对如不耐烦与热情，多模态模型明显优于纯编码器，推测是语言理解帮助结合声学证据做语义推理。文本模型则各自坍缩到不同大类，Omni-3B 近 70% 判为不耐烦，Instruct-3B 约 87% 判为温暖，中性在四个纯文本配置中从未被预测，若文本真有信号，不同结构应收敛到相似预测，分歧本身证明载体文本已成功中性化。未胜出项同样重要，文本 7B 最高仅 15.97% F1，远低于任一音频配置，说明单纯扩大规模无法弥补声学缺失。

### 合成冷启动的边界，未验证条件与复现前提

首要边界是全合成带来的域差距。清晰度验证以 Whisper-large-v3 转写结果对照载体文本计算词错误率，测试集平均为 3.70%，训练集平均为 5.42%，说明韵律夸张并未破坏基本可懂度。合成韵律仍可能与真实社交语音存在系统差异，作者将其定位为冷启动资源，鼓励后续做真实适配，而非直接等同于自然对话性能，原文未报告真实录制上的迁移结果。

分态度看，测试集讽刺类为 7.98%，训练集讽刺类为 8.57%，训练集中性类为 9.98%，测试集不耐烦类仅为 1.27%。起伏与含糊、急促及反语等韵律复杂度对应，恰好说明合成保留了态度所需的声学偏离，不代表合成失败。

其次是分类与说话人覆盖的局限。当前仅为英语 8 类姿态，未覆盖更多态度与语种，发音人仅来自单一引擎的 30 个轮廓，性别组成为 16 名男性与 14 名女性，共享控制句的平均基频跨度为 190.6–315.8 Hz。虽然 26 / 30 的发音人覆盖全部 8 类且声学分散统计削弱了身份捷径，但多引擎与更大说话人池仍是未来工作，跨语言与跨文化韵律是否可迁移也未验证。

人工验证采用双阶段过滤，初始 960 条音频每条至少经 3 名听者独立判断，听者经由 Qualtrics 任务与 Prolific 平台招募，候选池为 23,006 人，要求母语为英语且具备学士以上学历与不低于 99% 的历史通过率。多数一致直接保留，无共识时若有标注与合成目标一致则以参考对齐保留，最终保留 669 条，保留率为 69.7%，其中 93.12% 来自多数表决，6.88% 来自参考对齐。

一致性为中等水平，总体系数为 0.4437，与已有语料相当并高于近期细粒度合成基准，说明合成姿态多能被听者自发感知，而非仅靠生成偏置。每类载体文本初始各备 120 句并可在 8 类间复用，文本来源解耦与均衡分布共同保证评测反映韵律理解而非词汇先验。

#### 复现前提与训练说明

复现前提需区分三件事，论文给出链接并声明按 CC BY 4.0 许可公开音频、标签与合成指令，读者可按链接自行获取。权重是否随附下载、代码能否直接运行，原文未给出可一键复现的说明，超参数、逐类分数与混淆矩阵指向补充仓库，正文仅披露注意力模块低秩适配、冻结策略与 \(p = 0.1\) 丢弃率等关键设计。所给材料未见附录，细节以正文与补充仓库为准。

训练评测采用跨来源划分，训练集载体文本来自 Gemini 3 Pro 家族而测试集来自 Qwen3-Max，文本来源解耦可防止模型记住特定写作风格。训练集含 1,522 条弱监督合成音频，测试集为 669 条人工校验音频，两者共享 30 个发音人轮廓但标签矩阵均衡。多模态与纯文本模型均冻结主干并在注意力模块做低秩适配，纯语音编码器则先只训练分类头再整体联合微调，统一的冻结线性头与交叉熵设置使差异反映表征能力而非训练技巧不同。

#### 选型建议与易混对

工程选型上，若目标是细粒度人际姿态，必须保留音频通路，纯文本即使到 7B 规模也仅为 15.97%–22.27% 宏平均 F1。有条件时优先多模态音频模型，其语言部分可在韵律证据上叠加推理并达到 53.38%–56.76% 区间，若资源受限则纯语音编码器仍可达 42.45%–45.06% 区间。规模扩大主要改善讽刺与自信等需要精细辨析的类别，无法弥补缺失声学信号的根本缺陷，零样本下各架构宏平均 F1 仅为 1.31%–6.63%。

试听与复现时建议对照自信与中性、温暖与讽刺等易混对，重点听音高、节奏与音色差异，不臆测原文未报告的听感分数。紧张因抖动与高音高较易检出而自信与中性因缺少显著起伏最难区分，残余误差多落在声学相邻对之间，这恰好说明类别边界并非随意设定而是反映了真实的韵律邻近性。高能量下不耐烦与热情共享能量但效价不同，多模态模型的语言推理恰能补足纯声学编码器的短板。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、码率与通道数，仅给出每句时长 3–8 秒，测试集 669 个片段与训练集 1,522 个片段，共用 30 个发音人轮廓。
- **训练与评测数据**：训练集 1,522 个片段由 Gemini 3 Pro 生成载体文本并经 Lovo.ai 合成，属弱监督，测试集 669 个片段由 Qwen3-Max 生成载体文本并经至少 3 人校验，均为英语 8 类人际姿态，文本生成源跨源隔离。
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量及训练耗时，仅说明多模态模型冻结主干并加线性头，语音编码器分两阶段微调，完整硬件与步数指向补充仓库，正文未列出。
- **核心超参数与配置**：多模态与纯文本模型在注意力模块使用 LoRA，主干冻结并加线性分类头至 8 类，随机失活率 \(p = 0.1\)，交叉熵损失，语音编码器先训头后全量联合微调，学习率与批量等取值正文未披露。
- **推理速度与部署开销**：原文未披露实时率、首包延迟、吞吐与显存占用，推理为整句前向分类，无反向采样步数与检索融合开销，部署代价无法从正文量化。
- **开源产物与协议状态**：论文正文给出 <https://github.com/Sher13cked/SpeechSense> 并声明按 CC BY 4.0 公开音频、标签与合成指令，配套检查将其记为第三方提及且显示可访问，未确认为作者维护资源，能否直接运行需自行核对。
- **附录与补充材料要点**：所给材料未见独立附录，正文将超参数、逐类分数与混淆矩阵指向补充仓库，声学多样性以共享控制句的基频与共振峰统计呈现，未给出采样与分帧细节。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：监督下 Qwen2.5-Omni-7B 音频宏 F1 为 56.76% 显著高于同模型文本模式 22.27%，但语音编码器仅 42.45% 至 45.06% 明显落后于多模态音频，并非全架构最优。

- 核心优势：测试集平均 WER 为 3.70% 低于训练集 5.42% 保真良好，但测试行讽刺 7.98% 为该行最高而训练行中性 9.98% 为最高，存在类别级可懂度短板而非全指标无短板。

- 核心优势：双阶段验证保留 669 片段中 93.12% 来自多数票且 Fleiss 系数 0.4437 达中度一致，但 46 个占 6.88% 来自对齐保留且训练测试共享 30 个音色，防泄漏并不完整。

- 主要短板：全部为单一 Lovo.ai 引擎合成语音，未做人工主观自然度听测与真实语音对照，无法判断合成韵律的生态效度。

- 主要短板：测试集仅 669 个细粒度每类约 75 至 88 个统计效力有限，且训练测试共享 30 个音色仍非说话人无关划分。

- 主要短板：学习率批量优化器训练设备时长等关键复现配置原文未说明，仅称超参数见外部仓库且正文未验证可达性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
