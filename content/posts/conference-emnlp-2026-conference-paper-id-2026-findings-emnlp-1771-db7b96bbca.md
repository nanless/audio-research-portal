---
title: "UltraVoice: Scaling Fine-Grained Style-Controlled Speech Conversations for Spoken Dialogue Models"
date: 2026-12-03
draft: false
description: "针对口语对话重内容轻表达的问题，UltraVoice 以四步合成构造 100,770 组六维风格对话数据，使微调后模型的指令遵循率与平均意见分显著提升且通用对话能力未受损，但语种与多轮推理仍存边界。"
tags: ["数据集构建", "SFT", "韵律与风格控制", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "UltraVoice 如何让对话模型按指令控制语气语速与口音"
paper_digest_original_title: "UltraVoice: Scaling Fine-Grained Style-Controlled Speech Conversations for Spoken Dialogue Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1771"
paper_digest_workbench_source_sha256: "d666ec2992140619318130f0fafba03a8e94d19970482c7849c17cc1f1b4b71c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1771/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1771.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对口语对话重内容轻表达的问题，UltraVoice 以四步合成构造 100,770 组六维风格对话数据，使微调后模型的指令遵循率与平均意见分显著提升且通用对话能力未受损，但语种与多轮推理仍存边界。"
paper_digest_reader_sections: [{"heading":"口语对话为何说了正确内容却缺少可控表达","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"UltraVoice 如何把文本问答扩展为六维风格对话数据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四步合成流程与语音质量控制如何保证风格可分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"有监督微调如何适配不同骨干的对话与合成模型","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"风格控制与通用对话能力是否同步提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"控制可分性检验与合成验证揭示何种代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering","State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China"],"name":"Wenming Tu"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering","Shanghai Innovation Institute, Shanghai, China"],"name":"Guanrou Yang"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering"],"name":"Ruiqi Yan"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering","Shanghai Innovation Institute, Shanghai, China"],"name":"Wenxi Chen"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering","Shanghai Innovation Institute, Shanghai, China"],"name":"Ziyang Ma"},{"affiliations":["State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China"],"name":"Yipeng Kang"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering"],"name":"Kai Yu"},{"affiliations":["X-LANCE Lab, Department of Computer Science and Engineering","Shanghai Innovation Institute, Shanghai, China"],"name":"Xie Chen"},{"affiliations":["State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China"],"name":"Zilong Zheng"}]
paper_digest_abstract_sha256: "84a6edc0d4b0bb24039419ed8951967e9c3dffeffba0dcf2cceeb431d36c0852"
paper_digest_sidecars: {"citation.bib":{"sha256":"31c94b0236f3cd72cdb7638c78ac27a20c50ce8b882762c627e492f411da42a3","url":"/audio-research-portal/client/papers/2026-12-03/conference-db7b96bbca806cd48e9875ef/citation.bib"},"citation.json":{"sha256":"9b715f18379bd6c7269f06c9359a820c527dea2c6e1d67caa7f5b6f22e30777c","url":"/audio-research-portal/client/papers/2026-12-03/conference-db7b96bbca806cd48e9875ef/citation.json"},"citation.ris":{"sha256":"a676b5a06af64e46263caf49deb261fe0f6bf90d63a3b9101c5d76e388045d35","url":"/audio-research-portal/client/papers/2026-12-03/conference-db7b96bbca806cd48e9875ef/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4fcce412c8eedfe03ec4c0d1f5728d9f53f078b72ae920a2374d8eb4dd684e9f","url":"/audio-research-portal/client/papers/2026-12-03/conference-db7b96bbca806cd48e9875ef/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1771"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1771"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1771"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1771/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1771.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "dba020048cef812d1f0184782a09756637dc50b2a8f79e54a030e09695f1386b"
paper_digest_api_reader_plan_sha256: "10297244572c15b85d2bdadeccb960723906d3453d207228ebc90fe55101ae2e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f9516d1e4bc5064b485caee6beecf93cd515ee2deb26a6a8691d88c6d32fcee4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7fc09eb896b6ca948da9a6e359fe2bbe4065fcb4095324516457b45e6af4fc56"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0b2eb4e92db724916fd89fc1c1caa506275db047a29d58011816584cff879919"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "391f13649df457253f040477578ac07f65e2ad875bf9e6d41a6daf8ada687354"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 UltraVoice 如何让对话模型按指令控制语气语速与口音

> 英文题目：*UltraVoice: Scaling Fine-Grained Style-Controlled Speech Conversations for Spoken Dialogue Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1771`
> DOI：`10.18653/v1/2026.findings-emnlp.1771`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1771/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1771.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[SFT](/audio-research-portal/papers/?concept=method.sft)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.3/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Wenming Tu：X-LANCE Lab, Department of Computer Science and Engineering；State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China
- Guanrou Yang：X-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Ruiqi Yan：X-LANCE Lab, Department of Computer Science and Engineering
- Wenxi Chen：X-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Ziyang Ma：X-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Yipeng Kang：State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China
- Kai Yu：X-LANCE Lab, Department of Computer Science and Engineering
- Xie Chen：X-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Zilong Zheng：State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 口语对话模型需要同时决定说什么与怎么说，输入为用户语音指令，输出为内容贴切且交付风格符合要求的应答语音。现有主流路线存在根本失效：把文本对话直接经语音合成转写为语音，只能得到语言正确但韵律平均化的语音，统计上缺乏真实副语言线索与显式风格标注。另一类可控语音合成语料虽能控制情绪或语速，但缺少双向轮次与对话上下文，把对话任务退化为朗读任务。因此模型能生成流利文本对应语音，却难以按指令实现细粒度情绪、语速、音量、口音与语言切换。

**核心思路与方法架构：** 与最接近的 InstructS2S 与 VoiceAssistant 类基线相比，增量在于保留问答对话结构的同时注入多样化风格指令，并按维度选型合成与统一音色，再以识别误差过滤保证可用性。沿单条样本追踪，先从 UltraChat 筛选约 200,000 个干净问答并改写为口语问句，再由 GPT-4o 生成风格化指令与贴合语气的答复文本。指令语音随机采样多说话人音色以模拟真实用户条件，应答语音用固定音色合成，其中口音维先用 Edge TTS 再经 CosyVoice-300M 做声音转换对齐，通用问答另从 VoiceAssistant400k 采样 40,000 条并重合成。全部样本经 Whisper-large-v3 识别，仅保留字符错误率 (Character Error Rate, CER，越低越好 ↓) 低于 20 % 且时长短于 30 秒者，最终形成 100,770 个样本与 832.92 小时语音，平均对话时长为 29.35 秒，平均 CER 为 5.93 %，平均 UTMOS 为 4.00。四个模型在此数据上做监督微调 (Supervised Fine-Tuning, SFT)，论文未说明编码器与语言模型的冻结与更新边界，未说明流式与实时约束。

**关键实验与核心代价：** 在 2,300 个样本的内部测试上，以 Gemini-2.5-Flash 作为音频语言模型评测者计算 MOS 与指令遵循率 (Instruction Following Rate, IFR，越高越好 ↑)，微调后 MOS 相对增益为 29.12 % 至 42.33 %，IFR 绝对增益为 14.61 至 40.09 个百分点。例如 SLAM-Omni-0.5B 的总体 IFR 从 28.30 % 变为 68.39 %，平均 MOS 从 2.15 变为 3.06，VocalNet-8B 的平均 MOS 从 2.85 变为 3.68。URO-Bench 英文评测显示基本设置平均提升为 10.84 %，高阶设置平均提升为 7.87 %，其中 VocalNet-7B 微调后基本设置平均分为 81.56，高于 Qwen2.5-Omni-7B 的 70.69。可控语音合成复用显示域内词错误率 (Word Error Rate, WER，越低越好 ↓) 从 19.82 变为 3.97，同时情绪相似度与自然度保持高位。代价同样明确：语言控制在 LLaMA 骨干上出现 MOS 下降与 IFR 停滞，SLAM-Omni-0.5B 在 Pro 推理上从 24.72 变为 20.07，人类复核仅覆盖 SLAM-Omni-0.5B 的 115 个样本与 15 名专家，且语言维人类与自动评测增益方向存在分歧。

**适用边界与深读导览：** 结论成立前提是单轮问答、六类英语口音与中日韩三语切换及自动评测者在大样本上未经充分校准，未覆盖多轮复杂推理、更广多语言与真实部署噪声。误用可生成逼真冒充语音，研究仅限科研用途，需配合水印与溯源。欲深究四步合成选型、过滤阈值与 MOS 和 IFR 提示词，可查阅下方方法概述、细节详述与实验结果中的对照表。

## 🔗 开源与复现资源

- 模型相关资源：<https://github.com/bigai-nlco/UltraVoice> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/bigai-nlco/UltraVoice> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口语对话为何说了正确内容却缺少可控表达

当前口语对话模型已能实时产生流畅语音，但在表达层面仍显单调。多数研究把推理与问答正确性放在首位，关注说什么，却较少处理怎么说。同样一句那是个很棒的想法，若缺少兴奋庆祝或调侃叙事等语气控制，实际听感就会流于平淡。这种单调并非解码器能力不足，而是训练数据缺少真实韵律与情感变化，模型只学会内容正确，学不会有意义的表达。

从任务定义看，输入是用户语音，其中包含待回答的内容问题与显式风格要求，例如用愤怒语气说明剧场意义，或用较低音量解释会议软件差异。输出应是内容正确且风格吻合的回答语音，覆盖情感、语速、音量、口音、语种与复合风格 6 个维度。评价既看内容是否准确，也看声音是否执行全部声学要求，这正是平均意见分（MOS）与指令遵循率（IFR）要共同回答的问题。

已有两条路线各有短板。直接把文本对话转成语音的数据，例如指令语音与语音助手类语料，虽有几十万对问答，却没有细粒度风格标注，合成语音趋于同质。另一条可控合成数据，例如描述合成与情感库，虽能控制情感或语速，但缺少双向对话结构与轮次上下文，若硬套请用兴奋语气朗读，会把交互任务退化为朗读任务。大规模采集真实对话成本又过高，难以覆盖多维组合。

因此核心问题是如何低成本构造规模大、多样且指令清晰的对话数据，让模型同时学到内容关联与表达方式。难点在于合成器本身需足够富有表现力，指令措辞需多样而不重复，内容与语气需相互匹配，音质与说话人一致性也需可控。UltraVoice 提出自底向上合成流程，试图用文本提纯、风格注入、分区合成与自动过滤来系统解决这一构造难题。

合成侧分工进一步决定音质与一致性。指令语音从带真实背景噪声的多种说话人中随机取样，以模拟用户侧条件，答复语音则固定为同一音色，以免音色漂移干扰风格对比。多数维度由高表现力合成模型承担，口音先合成再经语音转换对齐到固定音色，语种与通用问答由另一合成模型承担，并补入 40,000 组通用问答以平衡分布。过滤侧统一用转写模型计算字错率，只保留字错率低于 20% 且时长短于 30 秒的样本，从而去掉识别不可靠或长度异常的对话。

### UltraVoice 如何把文本问答扩展为六维风格对话数据

#### 增量定位

UltraVoice 的实质增量在于首次把多维细粒度风格控制带入可直接训练对话模型的数据形态。全文报告共 100,770 组对话，累计 832.92 小时，其中 84,832 组带有显式风格指令，15,938 组为无风格通用问答，用于平衡泛化。此前语音助手与指令语音数据可控类型为 0，可控合成数据多为 1，而 UltraVoice 同时覆盖情感、语速、音量、口音、语种与复合风格 6 类，并保留完整问答上下文与指令回答结构。

为理解数据从何而来，可先看构造总览图的版式。上方左侧 4 个方框按顺序标出文本提纯、风格注入与回答生成、风格语音合成、质量控制与过滤，中间以时间线圆点连接。右侧圆环内圈为 6 维控制加通用问答，外圈为更细子类型。下方 6 张彩色卡片各给一个维度实例，红色标出风格要求，黑色为问答内容，可沿箭头追踪文本如何变为语音。

[![原论文 Figure 1：Overview of the UltraVoice Dataset Construction and Stylistic Coverage.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-1.png)

*论文图 1：四步构造流程、六维控制圆环与六个维度实例卡片的总览（原论文 Figure 1）。*

该图说明文本与语音两路既分离又汇合。文本侧先提纯再注入风格并生成回答，语音侧对指令与回答分别合成，再统一过滤。圆环显示口音占比最大，情感次之，复合风格最少，与后文数量统计一致。下方示例直观呈现控制粒度，例如愤怒对应激烈措辞与高能量表达，语速卡对应快速要求并以红色标出迅速与快速措辞，低音量对应克制陈述，中文与英式口音展示跨语种与口音形态，而复合卡以缓慢且响亮的悲伤语气展示多属性叠加形态。

#### 对比表的含义

下表对比已有语音数据的控制能力，可看出此前工作的空白。行是不同数据集，列是通用问答与 6 个风格维度，勾叉表示是否支持，末列为可控类型数。该对比把通用对话与可控合成两类工作的局限放在同一标尺下衡量，是理解增量的关键，也是后文选择基线时的重要依据。

| Dataset | General Domain QA | Emotion | Speed | Fine-Grained Control Types Volume | Language | Accent | Composite | #Control Types |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpeechCraft (2024) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | 1 |
| EmoVoice-DB (2025) | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | 1 |
| LAION’s Got Talent1 | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | 1 |
| InstructS2S (2024) | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | 0 |
| VoiceAssistant (2024a) | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | 0 |
| UltraVoice (Ours) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 6 |

精简子表保留代表性行，可见语音对话类数据虽支持通用问答但风格列全为叉，可控合成类数据仅在单一维度打勾。UltraVoice 是唯一在通用问答与 6 个维度全打勾且可控类型数为 6 的一行。这一定位解释了后文为何能在对话能力不下降的前提下提升风格控制，而非仅在朗读任务上优化合成自然度。

### 四步合成流程与语音质量控制如何保证风格可分

#### 合成选型

构造流程分四步。第一步从 UltraChat 的世界知识与创作类别抽取问答，去除含网址、引用与大段引用的样本，得到约 200,000 组干净文本，并把数字展开为口语单词，把代码类提问改写为适合口述的说法。第二步用大语言模型为 6 个维度生成多样风格提示，例如用同义表达描述快乐，再生成语义与语气对齐的回答。第三步分区合成语音，第四步用自动语音识别统一过滤。

语音合成并非单一模型包办，不同维度的可懂度与表现力需求不同，因此按维度选用合成器。下表列出各维度指令语音与回答语音的选用方案，是复现时必须对照的清单，反映了在音质、口音覆盖与说话人一致性之间的具体取舍。

| Control | Instruction | Response |
| --- | --- | --- |
| Dimension | TTS Model | TTS Model |
| Accent |  | Edge TTS + VC |
| Composite |  | GPT-4o-audio-preview |
| Emotion |  | GPT-4o-audio-preview |
| Language | CosyVoice 300M | CosyVoice 300M |
| Speed |  | GPT-4o-audio-preview |
| Volume |  | GPT-4o-audio-preview |
| General QA |  | CosyVoice 300M |

表中可见多数回答语音采用富有表现力的音频模型合成，以保证情感与韵律。口音回答先用边缘合成器产生多口音，再经语音转换统一为固定音色，避免说话人频繁变化。语种与通用问答采用另一合成器，指令语音则从带真实噪声的多种说话人语料随机抽取音色，以模拟真实用户条件。另补 40,000 组通用问答并去除模板化短语后重合成，用于平衡数据分布。

#### 时长分布的含义

为判断时长与复杂度是否均衡，可观察时长与词数分布图。左右两幅分别以秒与词数为横轴，以数量为纵轴，蓝色为指令，红色为回答，绿色为完整对话。3 条曲线主峰均呈偏态，指令最靠左，回答居中，完整对话最靠右，其中指令在极短区间另有一次峰，可直观比较三者在长度上的分工与重叠程度。

[![原论文 Figure 2：Duration and Word Count Distributions](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-2.png)

*论文图 2：指令、回答与完整对话在时长和词数上的分布对比（原论文 Figure 2）。*

像素显示指令主峰约在 10 秒与 25 词附近，分布窄而高，说明提问简短集中，同时在约 2 秒至 3 秒与约 10 词处另有清晰次峰凸起。回答峰值约在 19 秒与 40 词附近，宽度更大，承载主要信息，截断约在 31 秒附近。完整对话峰值约在 29 秒与 65 词附近，绿色曲线在 30 秒右侧仍保持高计数并延续至约 55 秒至 60 秒，表明过滤针对指令与回答单段短于 30 秒，而非完整对话短于 30 秒。这种长短搭配使模型既能听到短指令，也能学习生成中等长度的风格化回答，同时保留较长完整对话的组合形态。

### 有监督微调如何适配不同骨干的对话与合成模型

微调覆盖四款对话模型，分别为 SLAM-Omni-0.5B 与 VocalNet-1B、7B、8B，骨干覆盖 Qwen 与 LLaMA 系列，规模从 0.5B 至 8B。内部测试集从 23 个细分子维度各抽 100 例，共 2,300 例，与训练无重叠。通用能力用 URO-Bench 考核，含口语对话、理解与推理三方面，区分基础与高难度两档。原文未明确说明冻结了哪些模块，仅给出全量有监督微调的超参数与硬件条件。

下表为四款模型的编码器、骨干与解码器配置，是理解参数规模与公平性的前提。编码器决定对输入语音的理解起点，骨干决定推理与多语能力，解码器决定输出语音质量，三者组合不同会直接影响风格控制的起点高低，复现时须严格对应。

| Model Name | Speech Encoder | LLM Backbone | Size | Decoder |
| --- | --- | --- | --- | --- |
| SLAM-Omni-0.5B | Whisper-small-v3 | Qwen2 | 0.5B | CosyVoice1 |
| VocalNet-1B | Whisper-large-v3 | LLaMA3.2 | 1B | CosyVoice2 |
| VocalNet-7B | Whisper-large-v3 | Qwen2.5 | 7B | CosyVoice2 |
| VocalNet-8B | Whisper-large-v3 | LLaMA3.1 | 8B | CosyVoice2 |

表中可见 SLAM-Omni-0.5B 采用较小编码器与 Qwen2 骨干，解码器为第一代合成器，其余三款均采用大编码器与第二代合成器，骨干分别为 LLaMA3.2、Qwen2.5 与 LLaMA3.1。这种搭配使对比既含规模差异，也含骨干差异，后文语种维度的分化与此有关。若解码器版本错配，自然度与速度对比将失去可比性，因此该表是公平性核查的核心。

训练在 4 张 NVIDIA A100-80G 上进行，SLAM-Omni 批大小 1 训练 5 轮，学习率 1 × 10-5 线性调度，VocalNet 系列批大小 4 累积 4 步训练 3 轮，学习率 5 × 10-5 余弦调度，上下文长度均为 4,096，优化器均为 AdamW。评价采用 Gemini-2.5-Flash 自动打分给出平均意见分与指令遵循率，内容一致性用 Whisper-large-v3 转写算词错误率（WER），情感用专门向量算相似度与召回率，自然度用 UTMOS，并以 115 例 15 位专家听测做一致性校验。

### 风格控制与通用对话能力是否同步提升

#### 公平性与雷达导读

评价公平性建立在三点之上。测试集与训练无重叠且覆盖全部 6 维，自动评价对所有模型使用同一提示词与同一裁判模型，通用能力在同一 URO-Bench 英文集上比较。需区分自动代理分数与人工听测，前者可大规模覆盖，后者仅在代表性子集上验证趋势，神经代理分数不能等同于真实听感，词错误率与相似度等客观指标只反映内容与情感的一侧。

雷达图直观展示指令遵循率的提升。每张子图对应一款模型，6 个顶点分别为语速、语种、音量、情感、口音与复合风格，蓝色为微调前，红色为微调后，灰色虚线为参考上限。红色数字标出每维度的百分点增量，可先看红色面积相对蓝色的扩张程度，再对比 4 张子图扩张是否一致，切忌把个别维度的突出当作全面领先。

[![原论文 Figure 3：IFR (%) results across six fine-grained speech style control dimensions for each model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-3.png)

*论文图 3：四款模型在六维上微调前后指令遵循率的雷达对比（原论文 Figure 3）。*

像素显示四款模型的红色面积均明显大于蓝色，但扩张并不均匀。据正文表格，SLAM-Omni-0.5B 从 28.30% 升至 68.39%，增量达 40.09 个百分点，VocalNet-1B 从 36.28% 升至 55.91%，7B 与 8B 也分别提升 14.65 与 14.61 个百分点。据原文平均意见分表，平均意见分相对提升 29.12% 至 42.33%，例如 7B 从 2.73 升至 3.59，8B 从 2.85 升至 3.68，情感与音量改善最突出。语种是例外，LLaMA 骨干的两款出现下降或停滞，而 Qwen 骨干则明显上升，人工听测在 115 例上显示相同方向。

#### 通用能力的得失

下表为 URO-Bench 上的通用对话能力，左侧为基础档，右侧为高难度档，各含理解、推理、对话与平均分。上半为四款模型的微调前后对比及相对变化，下半为 3 个外部强基线。该表是判断风格训练是否损伤通用能力的关键，不能只看风格分数，须逐列核对方向与幅度。

| Models | Und. ↑ | Basic Reasoning ↑ | Conv. ↑ | Avg. ↑ | Und. ↑ | Pro Reasoning ↑ | Conv. ↑ | Avg. ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLAM-Omni-0.5B Base | 26.60 | 23.36 | 47.54 | 32.50 | 25.79 | 24.72 | 29.93 | 26.81 |
| SLAM-Omni-0.5B SFT | 31.51 | 24.58 | 50.14 | 35.41 | 26.30 | 20.07 | 35.57 | 27.31 |
| ∆(%) | +18.46 | +5.22 | +5.47 | +8.95 | +1.98 | -18.81 | +18.84 | +1.87 |
| VocalNet-1B Base | 58.34 | 41.69 | 66.84 | 55.62 | 34.88 | 46.86 | 38.96 | 40.23 |
| VocalNet-1B SFT | 70.41 | 45.19 | 70.81 | 62.14 | 36.06 | 51.42 | 41.08 | 42.85 |
| ∆(%) | +20.69 | +8.40 | +5.94 | +11.73 | +3.38 | +9.73 | +5.44 | +6.51 |
| VocalNet-7B Base | 81.50 | 64.08 | 78.41 | 74.66 | 37.90 | 58.87 | 45.24 | 47.34 |
| VocalNet-7B SFT | 88.71 | 71.85 | 84.12 | 81.56 | 46.39 | 64.52 | 47.20 | 52.70 |
| ∆(%) | +8.85 | +12.13 | +7.28 | +9.24 | +22.40 | +9.60 | +4.33 | +11.32 |
| VocalNet-8B Base | 65.52 | 53.56 | 75.57 | 64.88 | 37.96 | 53.32 | 42.43 | 44.57 |
| VocalNet-8B SFT | 72.37 | 61.52 | 80.87 | 71.59 | 40.57 | 62.07 | 48.50 | 50.38 |
| ∆(%) | +10.45 | +14.86 | +7.01 | +10.34 | +6.88 | +16.41 | +14.31 | +13.04 |
| Qwen2.5-Omni-7B | 66.29 | 69.62 | 76.16 | 70.69 | 44.51 | 63.88 | 49.41 | 52.60 |
| LLaMA-Omni-8B | 47.45 | 36.03 | 64.98 | 49.49 | 28.85 | 47.62 | 34.47 | 36.98 |
| GLM4-Voice-9B | 82.16 | 55.46 | 74.20 | 70.61 | 45.14 | 61.28 | 57.83 | 54.75 |

本表完整呈现 16 行，可见平均增益在基础档约 10.84%，高难度档约 7.87%。7B 微调后基础平均 81.56 分，高难度 52.70 分，超过同规模外部基线，具有实用价值。唯一明显回退是最小模型的高难度推理从 24.72 分降至 20.07 分，降幅 18.81%，原文归因于单轮数据难以支撑多轮推理。该负例说明增益并非在所有格子全面成立，阅读时须逐列核对方向与离散度，不可作笼统最优断言。

### 控制可分性检验与合成验证揭示何种代价

#### 可分性检验

综合看，平均意见分与指令遵循率趋势基本一致，指令执行越好，听感自然度越高。但语种维度的背离提醒不能把自动分数简单等同于能力全面提升。LLaMA 骨干在该维停滞，Qwen 骨干则改善，可能源于预训练多语暴露不同，加之微调数据多语多样性不足。原文完整 Table 4（本精简表未列出）的分维度平均意见分亦显示同样分化，需针对性补充多语指令增强，而非一味增加同分布数据。

六宫格可视化用于检验风格是否真正可分。第一行分别为情感散点、语速箱线与语种词云，第二行分别为口音散点、音量箱线与复合词云。分类属性用降维散点看聚类，物理属性用分布看均值分离，文本属性用词云看词汇多样性，可按此预期逐格核对是否存在例外混叠。

[![原论文 Figure 4：Statistical visualizations of the six fine-grained speech style control dimensions in UltraVoice.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8c5fea43f3de/figure-4.png)

*论文图 4：六维风格可分性的散点、箱线与词云组合检验（原论文 Figure 4）。*

像素显示口音六簇分离清晰，各颜色团块独立，说明口音控制明确。情感散点虽大体成团但边界互有交叠，符合情感连续性的直觉，不能说全部类别完全分离。语速三箱均值分别为 89.6、125.0 与 155.9 词每分钟，音量三箱均值分别为 -31.7、-24.9 与 -24.2 分贝，慢与快、低与高之间间隔明显，正常与高之间较接近。词云中中文、日语、韩语与情感词交织，复合风格则布满描述语气与节奏的词汇，表明文本侧多样性充足。

#### 合成验证与未覆盖项

将 5 个维度的回答重组为可控合成数据并微调同一预训练合成器后，原文完整 Table 6 与 Table 7（本精简表未列出）显示域内词错误率从 19.82% 降至 3.97%，情感相似度与自然度保持可比，5 个维度的平均意见分与指令遵循率均超越微调前，例如复合风格指令遵循率从 76.00% 升至 86.00%。原文未纳入已完全微调的另一基线，因其域内词错误率过高而稳健性不足。该结果佐证数据质量，但合成验证仍限于情感等 5 维，未覆盖通用问答的长尾情况与真实噪声条件。

### 结论成立的边界与工程选型建议

#### 评价口径与适用边界

自动评价建立在可扩展但近似的假设之上。平均意见分与指令遵循率由自动裁判给出，前者按 1 分至 5 分衡量内容与全部声学要求的贴合度，后者只判断声学控制是否全部成立，二者分工不同，不可相互替代。内容一致性由转写字错率衡量，情感表达由向量相似度与分类召回率衡量，整体自然度由客观分数佐证，各指标回答不同问题。人工核对仅覆盖 SLAM-Omni-0.5B 的 115 例样本，每类子维度各取 5 例，由 15 位专家按同一标准打分，指令遵循一致性系数为 0.730，自然度一致性系数为 0.761，自然度与指令遵循的样本级相关系数分别为 0.61 与 0.65，说明趋势可参考，但不能视为全部模型的听感等价。

四步构建流程分工明确，文本提纯负责去除链接与引用并保留约 200,000 组问答，风格注入负责生成多样化指令与贴合语义的答复，语音合成负责区分指令与答复音色并保持答复侧说话人一致，质量过滤负责剔除高字错与超长样本。富有表现力的语音仍需更专门的韵律与情感刻画，现有客观指标只能侧面印证，语速由每分钟词数分布验证，音量由均方根分布验证，口音与情感可分性由降维散点验证，语种与复合风格由词云展示词汇多样性，这些证据说明维度独立可解释，但不能替代多场景听测。测试集共 2,300 例且与训练无重叠，评价模板已公开，可据此复核口径。

#### 数据构成与单轮局限

数据边界同样明确。多语切换仅含中文、日语与韩语 3 个语种，口音仅覆盖澳大利亚、加拿大、英国、印度、新加坡与南非 6 种英语变体，复合风格仅 4,143 组，远少于情感的 21,209 组与口音的 26,839 组。其中语种切换共 11,153 组，口音样本合计 253.31 小时，情感样本合计 182.53 小时，体量差异决定各维度学习充分程度不同。总量 100,770 组对话累计 832.92 小时，平均时长 29.35 秒，平均字错率为 5.93%，自然度为 4.00 分，过滤标准为字错率低于 20% 且时长短于 30 秒，分布集中但尾部覆盖不足，难以支撑稀有组合的稳定学习。

对话以单轮问答为主，缺乏多轮追问与复杂推理链，这与最小模型在高难度推理上的回退相互印证。通用对话评测中基础档与高难度档平均提升分别为 10.84% 与 7.87%，7B 量级模型在通用对话上达到同期最优，但 0.5B 量级模型在高难度推理上由 24.72 分降至 20.07 分。未评测噪声、远场、打断等真实交互条件，也未检验长时一致性与说话人保持能力，部署前需补测多轮与干扰场景。

#### 复现要点与选型建议

复现需区分三件事。文本底本为提纯后的约 200,000 组英文问答，其中 84,832 组带 6 维风格指令，15,938 组为通用问答，测试集 2,300 例与训练无重叠。微调覆盖 0.5B、1B、7B 与 8B 4 个量级，分别搭配不同语音编码器与解码器，训练轮数与优化器设置已在附录披露，可据此对照复现。训练侧已披露批量、学习率、轮数与 4 张 A100 硬件，评价侧已披露测试抽样与提示模板，附录还给出细分统计与超参数表，可据此核对时长与质量口径。数据集与模型检查点在作者仓库当前可用，原文未披露采样率、帧长与码率等信号规格，能否一键运行需看仓库说明。

选型上，若产品需要愤怒、语速与音量等可感知控制且不愿牺牲通用对话，可优先考虑此类数据微调，7B 量级收益最稳。可控合成验证显示域内字错率由 19.82 降至 3.97，多维度自然度与遵循率同步提升，说明响应语音质量可靠。若主打多语切换或多轮推理，则需额外补充多语指令与多轮样本，否则可能复现语种停滞与推理回退。数据可被滥用于仿冒与欺诈，仅供研究使用，部署时应配合水印、来源追踪与伪造检测，不可直接用于身份相关场景。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长等信号规格，仅披露时长与质量统计，平均对话时长 29.35 秒，过滤保留 30 秒以下样本，延迟与实时系数未披露
- **训练与评测数据**：底本为 UltraChat 提纯约 200,000 组英文问答，UltraVoice 共 100,770 组对话累计 832.92 小时，其中 84,832 组带六维风格指令，15,938 组为通用问答，测试集 2,300 例与训练无重叠
- **算力与训练耗时**：4 张 NVIDIA A100-80G 完成有监督微调，SLAM-Omni 训练 5 轮，VocalNet 系列训练 3 轮，可控合成模型训练 400 轮
- **核心超参数与配置**：SLAM-Omni 批大小 1 学习率 1 × 10-5 线性调度，VocalNet 批大小 4 累积 4 步学习率 5 × 10-5 余弦调度，上下文长度 4,096，优化器 AdamW，合成模型学习率 1 × 10-5
- **推理速度与部署开销**：原文未披露延迟吞吐与显存开销，仅可知模型规模覆盖 0.5B 至 8B，解码器沿用 CosyVoice 第一代与第二代
- **开源产物与协议状态**：作者仓库中数据集与模型检查点当前可用，具体运行说明见仓库页面
- **附录与补充材料要点**：附录含人工听测协议与一致性系数，超参数与模型配置表，各子维度数量时长与质量细分统计，以及全部风格注入与评价提示模板

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.3/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1771`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1771/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1771.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1771`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：100770样本832.92小时六维风格对话，2300样本内部测试无重叠，四模型SFT后MOS相对提升29.12%-42.33%且IFR提升14.61-40.09个百分点，证据扎实。

- 核心优势：URO-Bench公开基准基本设置平均提升10.84%高阶提升7.87%，VocalNet-7B达81.56分超Qwen2.5-Omni-7B，且TTS复用域内WER从19.82降至3.97，泛化链条完整。

- 主要短板：主观MOS实为Gemini-2.5-Flash自动代理分而非真人MOS，人类复核仅SLAM-Omni-0.5B的115样本15名专家，且语言维自动与人类增益方向分歧，无大规模置信区间。

- 主要短板：LLaMA骨干语言维MOS下降IFR停滞且SLAM-Omni-0.5B的Pro推理从24.72降至20.07，结合单轮为主与有限多语言覆盖，暴露跨语言与复杂推理泛化短板。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
