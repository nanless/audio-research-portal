---
title: "From Zero-Shot to Fine-Tuned: Speech-in-Noise Intelligibility Benefits Across Open-Source Voice-Cloning Systems"
date: 2026-12-26
draft: false
tags: [语音可懂度评估, 评测协议, 语音克隆, 模型比较, 统计分析]
categories: [论文速递]
description: "在 10 位英国英语说话人与 4 档信噪比上，四套开源克隆系统的语音通常比匹配人类原声更易识别，但说话人特定微调只在 XTTS-v2 的 −6 dB 得到显著增益，在 Fun-CosyVoice3 与 Fish Audio 的若干低信噪比反而下降，且结论受 Whisper 代理与跨系统混杂限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40385"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "噪声中克隆语音的可懂度：四套开源系统的零样本与说话人微调"
paper_digest_original_title: "From Zero-Shot to Fine-Tuned: Speech-in-Noise Intelligibility Benefits Across Open-Source Voice-Cloning Systems"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40385v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40385v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40385v1.pdf"
paper_digest_version_manifest_sha256: "742afc4d794bfe03a482c75aab6e6b6021f4b6d4d671670d622a2b50e4e7f27d"
paper_digest_primary_task: "语音可懂度评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.intelligibility","label":"语音可懂度评估"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "在 10 位英国英语说话人与 4 档信噪比上，四套开源克隆系统的语音通常比匹配人类原声更易识别，但说话人特定微调只在 XTTS-v2 的 −6 dB 得到显著增益，在 Fun-CosyVoice3 与 Fish Audio 的若干低信噪比反而下降，且结论受 Whisper 代理与跨系统混杂限制。"
paper_digest_reader_sections: [{"heading":"噪声中的克隆语音为何既可能更易懂，又受微调和系统差异制约","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"十种语音条件、统一噪声混合与三条计算评测路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四套开源系统的生成路径、模型规模与参考条件差异","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"逐说话人微调更新什么、冻结什么，以及损失曲线能说明多少","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多数开源克隆在 −3 至 +3 dB 更易识别，−6 dB 差距最大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"说话人特定微调在少数低信噪比呈现增益与下降并存","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与工程复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yang Chao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Han Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Patti Adank"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Josef Schlittenlacher"}]
paper_digest_abstract_sha256: "c98ea4c49690b6401ea2649caf310c1ed2bb3e789883cba5499b8cac2a91ae50"
paper_digest_sidecars: {"citation.bib":{"sha256":"ec0986ee8b2ec38ec341e71d92ee418aa21207c70505612d55fd41b5dc827520","url":"/audio-research-portal/client/papers/2026-12-26/2612-40385/citation.bib"},"citation.json":{"sha256":"754148c81f242319de1b8947a8116737efc3f30d7b1cda7bebb8e22261eec74c","url":"/audio-research-portal/client/papers/2026-12-26/2612-40385/citation.json"},"citation.ris":{"sha256":"ab6972b3821cda944b35c4c52afd16b2b2ca14951cd8010e3bfd80ce5c83b939","url":"/audio-research-portal/client/papers/2026-12-26/2612-40385/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f9d464f060b7aeaf423ec68f2815d686d5e66c890017b77c24b9181ebc1802be","url":"/audio-research-portal/client/papers/2026-12-26/2612-40385/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "72ab9937f8199b3211763fff3dde68c6a781d5d1e7bb2a5a2e74b7347be099a0"
paper_digest_api_reader_plan_sha256: "021b068f996a584062ece5b04925d90f4bb6f7f0bcfb37b04c5f208b15b73b96"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8f85475fd98cba19e1dbcd5bde6d26d77ee035302acda2ca87b0b780c469bdb3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b9fdc6d86577210e372cef23652dc53fc01f014c6fef0eb87d72c3670e137c0b"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5e3df4875ac23a9299e240dc76b7caecbb1da3e28391f1281f692f61544fd3ae"
paper_digest_api_reader_resource_count: 10
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 噪声中克隆语音的可懂度：四套开源系统的零样本与说话人微调

> 英文题目：*[From Zero-Shot to Fine-Tuned: Speech-in-Noise Intelligibility Benefits Across Open-Source Voice-Cloning Systems](https://arxiv.org/abs/2612.40385v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音可懂度评估](/audio-research-portal/papers/?concept=task.intelligibility)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.5/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 7.2/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 7.8/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Yang Chao：机构信息未能从 arXiv PDF 文本可靠映射
- Han Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Patti Adank：机构信息未能从 arXiv PDF 文本可靠映射
- Josef Schlittenlacher：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 文本到语音（TTS）可依据少量目标说话人参考录音实现语音克隆，但克隆声在噪声中是否比匹配的人声原声更易听懂，即噪声下语音可懂度，已有行为证据主要来自单一商业平台 ElevenLabs，且其模型架构、训练流程与版本不透明，难以复现和追踪。先前开源系统比较覆盖有限，尚不清楚该收益能否跨系统、跨说话人成立，也不清楚零样本克隆与说话人特定微调会怎样改变收益。

**核心思路与方法架构：** 本文在同一批 80 句 IEEE 测试材料、10 名英国英语说话人和 -6、-3、0、+3 dB 四个信噪比（SNR）上，对 XTTS-v2、F5-TTS、Fun-CosyVoice3 和 Fish Audio S2 Pro 四套开源系统分别生成零样本与说话人特定微调克隆，并保留人声原版和 ElevenLabs 商业参照。零样本只以目标说话人参考语音为条件，不更新参数；微调先按说话人用目标说话人的文本—语音对继续训练，再沿用相同参考与推理设置。干净语音与 6 秒语音形噪声混合形成 32,000 条刺激；主指标由 Whisper large-v3 计算目标关键词识别准确率，另以 WavLM 说话人嵌入余弦相似度和 NISQA-TTS 预测自然度补充。三类评估器均为冻结推理的代理评分，本文未报告 GPU、实时率（RTF）或显存开销，实际计算量体现为 32,000 条刺激的批量评分而非听者行为实验。

**关键实验与核心代价：** 在 10 名说话人、每名 80 句的干净测试语音上，以各系统零样本克隆作为微调的最强可比配对基线，XTTS-v2 的 NISQA-TTS 预测自然度（五点 MOS）从 3.638 变为 4.036，方向为升高；同一系统在 -6 dB 混合刺激上的 Whisper 关键词识别准确率较零样本提高 8.3%（微调减零样本）。Whisper 关键词识别准确率对既有听者关键词识别准确率的解释方差，在人声原版和 ElevenLabs 条件下分别为 81.4% 和 94.2%，但两者并非同一指标口径，且只在 10 名说话人的跨信噪比平均值上验证。克隆相对匹配人声总体更易听懂，低可懂度说话人获益更大；Fun-CosyVoice3 在零样本和微调下收益最大，分别最高达 16.2% 和 11.9%。微调并非普遍增益：Fun-CosyVoice3 在 -6 dB 与 -3 dB 分别降低 4.6% 和 4.1%，Fish Audio 在 -3 dB 降低 3.3%，F5-TTS 无显著变化；这构成主要代价，即自然度改善并不保证可懂度同步提升。

**适用边界与深读导览：** 证据限于 10 名英国英语说话人、IEEE 句子、6 秒平稳语音形噪声、四个 SNR 和冻结计算代理，没有让听者对开源或微调克隆直接评价；既有行为验证来自正常听力听者。ElevenLabs 在 -6 dB 的 Whisper 结果与既有行为收益方向相反，说明低信噪比下代理仍有差异。四套系统在架构、预训练数据量、语言覆盖和可更新组件上同时不同，作者关于“预训练规律利于可懂度、贴近个体特征削弱收益”的解释只能视为假说，不能当作单因素因果结论。下文值得重点核查低信噪比与听障、老年等目标听者的差异，不同系统预训练数据与架构的混淆，以及自然度、说话人相似度变化与可懂度脱钩的机制。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/YangCHAO-src/tts-voice-cloning-intelligibility> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）；许可证：MIT

- 第三方资源：<https://huggingface.co/yang-chao/voice-cloning-tts-fine-tuned-checkpoints> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/datasets/yang-chao/voice-cloning-tts-intelligibility-stimuli> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/coqui-ai/TTS> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/fishaudio/fish-speech> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/fishaudio/fish-speech/discussions/1234> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/QwenAudio/CosyVoice> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/instavar/cosyvoice3-lora-finetuning> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/SWivid/F5-TTS> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/YangCHAO-src/tts-voice-cloning-> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 噪声中的克隆语音为何既可能更易懂，又受微调和系统差异制约

文本到语音（TTS）系统已能用数秒到数十秒参考语音克隆目标说话人。对辅助沟通与听力学材料而言，评价重点既包括克隆语音的听感相似性，也包括其在背景噪声中相对对应人类原声的可懂度。先前使用 ElevenLabs 商业系统的听测在四个信噪比上平均得到 13.4% 的克隆优势，10 位说话人的范围为 4.9% 至 22.3%。这些证据集中于同一商业平台，其模型结构、训练过程和版本历史公开程度有限，跨多种开源系统与多位说话人的系统比较仍少。

本文把问题拆成两个研究问题：RQ1 比较 4 套开源系统的克隆语音与匹配人类原声在噪声中的可懂度；RQ2 在同一预训练模型内比较零样本合成与说话人特定微调。评测覆盖 XTTS-v2、F5-TTS、Fun-CosyVoice3 和 Fish Audio S2 Pro，10 位英国英语说话人各取 80 句 IEEE 测试句，在 −6 dB、−3 dB、0 dB 与 +3 dB 四档信噪比下，以每句 5 个预定关键词的识别率为主结果；再加上人类原声与 ElevenLabs 商业参照，共 10 种语音条件。

这一比较的物理与统计难点在于，说话人身份和该说话人是否易懂只部分重叠。大规模预训练模型从经过筛选的语料中习得共享的声学—语音规律，这些规律可能有利于噪声下识别；参考语音则把目标说话人的身份和部分个体特征注入生成过程。说话人特定微调可能让合成更接近个体特征，提升说话人相似度和自然度，其对噪声中关键词识别的影响取决于个体特征与共享规律的相对作用，并可能朝降低可懂度的方向变化。既有工作常用干净语音的词错误率（WER）或字符错误率（CER）检查合成是否念对；噪声中识别考察另一类统计问题，因此需要匹配原声、分信噪比，并以关键词识别为结果来检验。

### 十种语音条件、统一噪声混合与三条计算评测路径

#### 语料划分、克隆条件与噪声混合

材料取自公开的 ARU 语料。原文从 12 位成年英国英语说话人中选取 10 位来自英格兰者，其中 6 位女性、4 位男性，年龄 21–47 岁，口音经筛查不过强且未报告听觉或言语障碍；每位说话人有 720 句 IEEE 句子。沿用前人行为实验的分法，80 句留作测试，40 句留作参考条件，其余分为 540 句训练与 60 句验证。克隆前所有录音转为 22.05 kHz 单声道 16-bit PCM WAV，并归一化到约 −24 dBFS 的均方根水平。

相较以往单一商业平台或单一说话人的开源比较，本文的实质增量是把同一批 10 位说话人、同一组 80 句测试和同一噪声材料扩展到 4 套开源系统，并在每套系统内配对零样本与说话人特定微调两种策略；人类原声和既有 ElevenLabs 克隆作为参照保留。4 套系统的 8 种开源克隆条件，加上人类原声和 ElevenLabs 克隆，共构成 10 种条件，即每位说话人的 80 句在 10 种条件下生成 8,000 条干净测试语音。

混合噪声时，所有干净测试句先转为 22.05 kHz 单声道 WAV，并归一化到约 −29 dBFS。原始材料使用一段 6 s 的语音谱形噪声；每句从噪声录音的随机位置截取与语音等长的片段，同一片段在四个信噪比间复用，而噪声强度的均方根按每个信噪比单独调整。混合后统一再归一化到约 −29 dBFS，保存为 22.05 kHz 单声道 16-bit PCM WAV。这样 8,000 条干净语音各配四档噪声，形成 32,000 条含噪刺激。

为把材料、条件和评测分支放在同一流程里核对，下面依照原文给出的研究总览查看从语料划分到三类指标的走向。

![原论文 Figure 2：Study Overview](/audio-research-portal/images/papers/2612.40385/figure-2-7585925f19310877.png)

*论文图 2：研究流程：语料划分、十种语音条件、噪声混合与三路并行评测（原论文 Figure 2）。*

流程从 ARU 原声及预克隆处理出发，先形成 8 条开源克隆条件，再与人类原声、ElevenLabs 参照汇成 10 种条件，共 8,000 条干净测试语音。随后流程分成两路：一路按四档信噪比混入语音谱形噪声，得到 32,000 条含噪语音并送入 Whisper large-v3 计算关键词识别率；另一路保留干净语音，分别送入 WavLM Base+ 计算说话人相似度、送入 NISQA-TTS 计算自然度。

#### 关键词计分与干净语音上的两项代理指标

主结果使用 Whisper large-v3（openai-whisper 版本 20250625）转写全部含噪语音，目标语言设为英语，同时关闭 no_speech_threshold，使低信噪比语音仍进入转写。转写文本与每句预先规定的 5 个关键词比较；双方先转小写并统一标点与空白。精确匹配以及规则的 -s、-ed、-ing 词形变化算正确，词项替换、同义词、同音词和只匹配部分复合词算错误；相邻关键词被合成一个词时，只要两个关键词都完整保留也接受。人工复查 800 份转写、4,000 个关键词槽位，发现 5 例相邻关键词合并，其余 3,995 个槽位的自动与人工判定一致。因此每个观测单位的分母固定为每句 5 个关键词槽位，对应每句的关键词总数。

说话人相似度与自然度只在干净语音上计算。WavLM Base+ 说话人验证模型把每条语音映射为定长说话人嵌入，原文报告了定长嵌入与具体模型名，维度数值未列出；每位说话人的 80 条人类测试语音先平均成参考质心，再计算每条克隆语音嵌入与该质心的余弦相似度，并在 80 句上平均为每位说话人一个分数。为给出自然的同说话人波动基准，还把每位说话人训练池中的 120 条额外人类语音与该测试质心比较。自然度由 NISQA-TTS v1.0 预测 5 分制 MOS 分数，在每位说话人的 80 条干净测试语音上平均，并另给 800 条人类原声评分。这两项均为神经代理评分；本轮引用的人类听测数据限于前文共享条件。

### 四套开源系统的生成路径、模型规模与参考条件差异

#### 四类生成架构与报告参数

XTTS-v2 使用 2023 年 12 月发布的 Coqui/XTTS-v2 预训练检查点，把 GPT-2 式自回归语音单元生成器与 HiFi-GAN 波形解码器组合起来；原文报告其主要组件合计约 480,000,000 个参数，预训练约 27,000 h、覆盖 16 种语言的语音，其中英语约 15,000 h。F5-TTS 使用 2025 年 3 月的 F5TTS_v1_Base/model_1250000.safetensors 检查点，是完全非自回归的流匹配架构，以扩散 Transformer 为骨干并接预训练 Vocos 波形解码器；模型约 340,000,000 个参数，预训练约 95,000 h 经过筛选的英语和中文语音，材料来自 Emilia 语料。

Fun-CosyVoice3 使用 2025 年 12 月的 Fun-CosyVoice3-0.5B-2512 检查点，采用混合路径：Qwen2 式自回归分支生成语音单元，扩散 Transformer 流匹配分支生成声学表示，再由因果 HiFTNet 波形解码器输出波形；其主要生成组件合计约 800,000,000 个参数，预训练约 1,000,000 h、覆盖 9 种语言，并强调中文口音、方言与表达风格。Fish Audio S2 Pro 使用 2026 年 3 月的 fishaudio/s2-pro 检查点，采用双自回归结构，慢速分支预测语义单元，快速分支预测更细的残差声学单元，随后由 EVA-GAN 波形解码器生成；模型含约 5,000,000,000 个参数，预训练音频超过 10,000,000 h，覆盖约 80 种语言和方言。

零样本参考条件按各系统的格式与推荐时长分别设置。四套系统最终用到同一有序 40 句参考池开头的 2 至 10 句：XTTS-v2 用前 10 句，10 位说话人的平均时长为 30.29 s；F5-TTS 用前 2 句，平均 6.27 s；Fun-CosyVoice3 用前 7 句，平均 20.73 s；Fish Audio S2 Pro 用前 4 句，平均 12.59 s。选择时先在 Speaker 01 的前 10 条训练句上试听发音准确度、韵律自然度与异常长停顿，选定后在该系统内统一用于全部 10 位说话人。已报告的温度项为 XTTS-v2 0.7 与 Fish Audio S2 Pro 0.8；F5-TTS 与 Fun-CosyVoice3 的温度项在原文中未列出，本段按已给信息保留。

#### 生成方向、采样设置与 1 s 信号追迹

零样本生成保持模型参数固定，文本和参考语音作为条件输入。自回归分支按已生成前缀逐个预测下一个语音单元；流匹配分支则在生成端从随机噪声出发，逐步变换为声学表示，再交给波形解码器。F5-TTS 的零样本采样步数为 nfe_step=32，XTTS-v2 的命令与生成设置包括 gpt_cond_len=15 和 gpt_cond_chunk_len=5，Fun-CosyVoice3 设 speed=1，Fish Audio S2 Pro 设 chunk_length=300 与 max_new_tokens=1,024；原文将整项评测定位为离线逐句生成，所列参数属于生成设置。原文列出的是离线生成设置，未报告各模型的 RTF、TTFA、显存和实际延迟。该流程按每套系统独立生成一条语音，未包含检索、候选重排或模型融合；ElevenLabs 作为外部参照。

作为格式换算的教学例子，取 1 s 的 22.05 kHz 单声道 16-bit PCM 波形。它含 22,050 个采样点；按每点 16 bit 计，未含 WAV 文件头的裸负载为 44,100 字节。这一定长例子用于说明格式换算；论文实际零样本参考取前 2 至 10 句，平均 6.27–30.29 s，测试句时长未在原文报告。

把一段这样的波形和一句文本送入单个系统时，文本先由各系统前端离散化为文本词元；参考波形经说话人条件分支，形成条件向量或语音词元。XTTS-v2 与 Fun-CosyVoice3 在自回归分支利用文本与前缀条件预测语音单元；F5-TTS 在流匹配分支结合文本和参考条件生成声学表示；Fish Audio S2 Pro 分成慢速语义单元与快速残差声学单元两路，最终都在波形解码前汇合为声学表示。原文报告的信息止于上述分支与条件关系，词元数、码本规模、嵌入维度、码本维度、内部帧率和隐藏维度在原文中未列出；更细的张量形状按原文信息无法展开。

生成整句后，信号进入前述统一重采样、归一化和混噪流程，再送入 Whisper 得到长度不定的转写文本，并映射为每句 0 至 5 个正确关键词，最终进入二项广义线性混合模型。干净分支平行地产生两类结果：WavLM 把每条波形压成定长说话人嵌入，维度数值未列出，再与质心算余弦并归约为每位说话人的标量；NISQA-TTS 把每条干净语音压成单个预测 MOS 分数，再在 80 句上平均。两条干净语音分支以说话人层面的标量进入后续配对统计；混噪分支的统计对象是每句关键词槽位，由二项模型处理每句计数，并通过随机截距处理说话人与句子差异。

### 逐说话人微调更新什么、冻结什么，以及损失曲线能说明多少

#### 更新范围、数据与超参数

微调对 10 位说话人和 4 套系统独立进行，共得到 40 个说话人特定模型。参考条件固定后，各系统未使用的参考句回补训练池，因此 XTTS-v2、F5-TTS、Fun-CosyVoice3、Fish Audio S2 Pro 每位说话人分别有 570、578、573、576 条训练句，60 条验证句与 80 条测试句保持不变。微调模型生成测试句时沿用与零样本相同的目标说话人参考录音和配置，使同一系统内两种策略的推理条件尽量固定。

四套系统都只更新波形解码之前的说话人条件生成部分，其余参数保持固定，更新方式各有差异。XTTS-v2 按官方 Coqui 流程全参数更新自回归 GPT 部分；F5-TTS 全参数微调条件流匹配模型；Fun-CosyVoice3 初始自回归全参数路径在 Speaker 01 上验证表现较不稳定，最终选用适配自回归组件的 LoRA（低秩适配），作用于注意力和多层感知机，秩为 4；Fish Audio S2 Pro 初始慢速自回归 LoRA 路径验证后，最终采用只对快速自回归分支施加 LoRA，秩为 32。因此“微调” 在 4 套系统中意味着不同的可训练参数量和参数化方式。

由于为全部 10 位说话人逐一搜索超参数成本较高，超参数只在 Speaker 01 上选择，再原样用于其余 9 位说话人，并取验证损失最低的检查点。XTTS-v2 用批大小 3、梯度累积 38、学习率 2×10⁻⁶、最多 80 轮；F5-TTS 用每 GPU 帧批 2,600、学习率 1×10⁻⁵、最多 80 轮，线性预热与衰减含 50 次预热更新；Fun-CosyVoice3 的 LoRA 丢弃率为 0.10、学习率 5×10⁻⁶、梯度累积 4、最多 80 轮且恒定学习率；Fish Audio S2 Pro 的丢弃率为 0.01、学习率 1×10⁻⁴、批大小 1、梯度累积 9，使用含 100 步预热的余弦调度，最多 1,000 步安全上限。

#### 损失轨迹与训练、采样之别

在 Speaker 01 上，XTTS-v2、F5-TTS 与 Fun-CosyVoice3 的验证损失在 80 轮内总体下降，末端改进趋小；Fun-CosyVoice3 还保留明显的训练—验证差距，显示对训练句的贴合高于对同说话人验证句的贴合。Fish Audio S2 Pro 的验证损失通常在 4 至 5 轮后达到最低。各系统的损失数值定义不同，跨系统数值只作各自曲线内的收敛参考；训练损失下降与噪声下可懂度或听感改善之间仍需由下游评测分别检验。

训练与生成是两个过程。训练阶段利用目标数据计算各系统自己的损失并反向更新可训练参数；生成阶段保持参数固定，自回归模型按前缀逐元素向前预测，流匹配模型从随机噪声逐步采样到声学表示。检查点依据验证损失选择，测试集关键词识别率由后续 Whisper 评测给出。轨迹趋于平稳表明在该损失定义下优化接近收敛，下游变化由 Whisper、WavLM 与 NISQA-TTS 三项评测呈现。

### 多数开源克隆在 −3 至 +3 dB 更易识别，−6 dB 差距最大

#### 评测模型与代理指标校准

主比较对全部 10 种语音条件拟合二项广义线性混合模型，以对数几率链接。每条语音的 5 个关键词中，正确数与错误数作为二项响应，信噪比按四分类变量进入模型，并设说话人和句子随机截距；固定效应采用 II 型 Wald \(\chi^2\) 检验，分档比较用估计边际均值（EMM）和 Holm 校正。所有报告差值是百分比尺度上的绝对差。模型保留每句分母 5，并通过随机截距处理说话人与句子差异。

Whisper 作为代理的校准限于与前人共享的人类原声和 ElevenLabs 两种条件。先把每位说话人在四个信噪比上的结果平均，再在 10 位说话人上比较 Whisper 与人类听测关键词识别率：人类原声得到 \(r=.902\)、\(R^2=81.4\%\)，ElevenLabs 得到 \(r=.970\)、\(R^2=94.2\%\)，两者均 \(p<.001\)。这些结果表明跨说话人的总体排序有较强对应；样本含 10 对说话人、两种共享条件，且比较先取四档信噪比平均，该校准的范围由这些条件界定。

#### 全条件差异及信噪比分层

主结果先看 10 种条件在不同信噪比下的关键词识别曲线，再回到混合模型的分层对照；曲线中的高低用于把握整体走势，显著性以模型对照为准。

![原论文 Figure 3：Whisper Keyword Recognition Accuracy by Speech Condition and SNR](/audio-research-portal/images/papers/2612.40385/figure-3-f696ab2237f0e288.png)

*论文图 3：十种语音条件在四个信噪比下的 Whisper 关键词识别率变化（原论文 Figure 3）。*

所有语音条件的 Whisper 关键词识别率都随信噪比升高而单调上升，克隆与人类的差距在 −6 dB 最大，到 +3 dB 时靠近识别上限而收窄。−6 dB 时，Fun-CosyVoice3 零样本紫色虚线位于所有条件最高处，其微调紫色实线低于零样本；ElevenLabs 与两套 Fish Audio 条件则落在人类原声黑线下方。到 −3 dB，Fun-CosyVoice3 零样本仍居首；在 0 dB 与 +3 dB，各曲线整体上移并相互靠拢，人类原声仍位于克隆曲线下侧。

含全部 10 种条件的混合模型报告语音条件 \(\chi^2(9)=984.43\)、信噪比 \(\chi^2(3)=33,460.97\)、二者交互 \(\chi^2(27)=362.56\)，均 \(p<.001\)。因此按信噪比分别作 Holm 校正对照。在 −6 dB，5 种克隆条件显著高于匹配人类原声，优势为 +3.6% 至 +16.2%，均 \(p_{\mathrm{Holm}}\le .01\)；Fun-CosyVoice3 零样本的 +16.2% 最大。ElevenLabs 与两套 Fish Audio 条件显著更低，差值为 −5.6% 至 −3.3%，均 \(p_{\mathrm{Holm}}\le .01\)；XTTS-v2 零样本仅高 +0.6%，\(p_{\mathrm{Holm}}=.579\)，在统计检验中不显著。在 −3 dB，8 种克隆条件显著高于人类，优势 +4.3% 至 +16.0%，均 \(p_{\mathrm{Holm}}\le .001\)；Fish Audio 微调只高 +1.2%，\(p_{\mathrm{Holm}}=.315\)，在统计检验中不显著。

在 0 dB 与 +3 dB，全部 9 种克隆条件都显著高于匹配人类原声，且均 \(p_{\mathrm{Holm}}\le .001\)。0 dB 的优势范围为 +3.5% 至 +6.3%，+3 dB 收窄为 +1.3% 至 +2.2%；这反映高分档接近上限以及克隆相对优势缩小，低信噪比的差异仍见前述分层结果。按原文报告，Fun-CosyVoice3 零样本在 −6 dB 的 +16.2% 与 −3 dB 的 +16.0% 处于领先，其微调后的最高优势为 −3 dB 的 +11.9%。这些头名来自预先设定的四档信噪比分层；ElevenLabs 在 −6 dB 的负差表明克隆优势随条件和信噪比变化。

### 说话人特定微调在少数低信噪比呈现增益与下降并存

#### 同系统内微调对比与图形口径

同一系统内微调与零样本的差异先由四套系统的分面分布呈现。这里的点和箱体以每位说话人在 80 句上的均值为单位，再由 10 位说话人的 10 个均值形成分布；模型推断保留每句 5 个关键词槽位的二项计数。

![原论文 Figure 4：Whisper Keyword Recognition Accuracy by Open-Source Voice-Cloning System, Cloning Strategy, and SNR](/audio-research-portal/images/papers/2612.40385/figure-4-89a3bae00ff6e711.png)

*论文图 4：四套开源系统零样本与微调的说话人级识别率分布及人类原声参考（原论文 Figure 4）。*

分面图显示，−6 dB 的 XTTS-v2 子图中微调方框均值高于零样本圆圈，而 Fun-CosyVoice3 子图中微调方框低于零样本圆圈；−3 dB 的 Fish Audio 子图也呈下调，F5-TTS 在四档信噪比下两类分布接近。人类原声在各面板作为共同参考。箱体反映 10 位说话人之间的差异；微调效应是否显著由混合模型的分层对照检验。

只取 8 种开源克隆条件的一模型给出系统、策略、信噪比三阶交互 \(\chi^2(9)=24.23\)、\(p=.004\)，表明微调效应随系统与信噪比变化。随后对全部 16 个系统乘信噪比组合作 Holm 校正：Fun-CosyVoice3 在 −6 dB 的微调减零样本为 −4.6%，\(p_{\mathrm{Holm}}=.002\)，在 −3 dB 为 −4.1%，\(p_{\mathrm{Holm}}<.001\)；Fish Audio S2 Pro 在 −3 dB 为 −3.3%，\(p_{\mathrm{Holm}}=.040\)，这两套系统在相应档位显著下降。XTTS-v2 只在 −6 dB 显著增加 +8.3%，\(p_{\mathrm{Holm}}<.001\)；F5-TTS 在四档信噪比均无显著变化，其余系统与信噪比组合在统计检验中不显著。

这些负结果与增益并存：Fish Audio 在 −3 dB 微调后接近人类原声，Fun-CosyVoice3 在 −6 dB 与 −3 dB 的优势被削减后仍保留一定优势；XTTS-v2 的改善集中在最低信噪比，其他档位差异较小。

#### 谈话者层面、神经质量指标与反常组合

混合模型回答的是条件间总体水平差异，另一个问题是微调是否改变 10 位说话人的相对排序。为此先把每位说话人在四档信噪比上的识别率平均，再把每位说话人的克隆识别率对匹配人类原声识别率回归；每个条件只有 10 个点，\(r\) 表示对应强度，斜率 \(\beta\) 表示说话人差异被压缩还是展开，这些变化以描述性比较呈现。

![原论文 Figure 5：Talker-Level Human–Clone Intelligibility Correspondence Across Voice-Cloning Conditions](/audio-research-portal/images/papers/2612.40385/figure-5-0844075b02ee9435.png)

*论文图 5：十位说话人的人类原声与克隆识别率对应关系及分组回归线（原论文 Figure 5）。*

九个克隆条件与人类原声的相关系数均为正，原文报告 \(r\) 在 0.74–0.93 之间，所有回归斜率都小于 1，\(\beta\) 为 0.28–0.73，说明克隆保留了相当多的说话人排序信息，同时压缩了人类原声之间的可懂度差异。ElevenLabs 参照的 \(r=.83\)、\(\beta=0.41\)，落在开源条件的范围内。微调使 4 套系统中的 3 套同时提高 \(r\) 与斜率，F5-TTS 变化较小；变化最明显的是 XTTS-v2，其 \(r\) 由 0.74 升至 0.93、\(\beta\) 由 0.28 升至 0.73，原文称其在这两项上由九个克隆条件的最低值转到最高值。样本为 10 位说话人，相关变化未作显著性检验，因此以描述性趋势报告。

两项干净语音的神经质量指标呈另一幅图景。WavLM 相似度方面，除 XTTS-v2 零样本为 0.911 外，其余 8 种克隆条件集中在 0.965–0.971，接近人类同说话人参照的 0.975；微调只在 XTTS-v2 产生显著提高，从 0.911 升至 0.969，\(p_{\mathrm{Holm}}<.001\)。NISQA-TTS 预测的自然度方面，除 XTTS-v2 零样本为 3.64 外，其余开源条件都高于 ElevenLabs 参照的 3.90；Fun-CosyVoice3 在零样本 4.16 与微调 4.26 下均为最高，数值上超过人类原声的 4.075，原文将这一数值差异解释为高合成质量。微调使 XTTS-v2 提高 +0.40、Fun-CosyVoice3 提高 +0.10、Fish Audio S2 Pro 提高 +0.06，分别对应 \(p_{\mathrm{Holm}}<.001\)、\(p_{\mathrm{Holm}}<.001\) 与 \(p_{\mathrm{Holm}}=.004\)；F5-TTS 为 −0.01，\(p_{\mathrm{Holm}}=.199\)，在统计检验中不显著。

于是出现关键组合：Fun-CosyVoice3 与 Fish Audio S2 Pro 在若干低信噪比的可懂度显著下降，同时说话人相似度维持高位、自然度还显著上升；F5-TTS 的验证损失下降，其四个信噪比下的可懂度以及说话人相似度和自然度变化都较小。常规质量代理与噪声下功能性识别的走向因此不同；验证损失、说话人相似度和自然度提供各自维度的信息，实际关键词识别由含噪评测单独给出。原文据此提出一种机制解释：微调可能增强个体说话人特征的影响，从而削弱预训练所学的、有利于可懂度的共享规律。该机制在本研究中作为解释性假设，尚待控制预训练数据的直接检验。

### 适用边界、未验证条件与工程复现前提

#### 代理指标、混杂因素与外推范围

最重要边界是主结果全部来自 Whisper 计算评测，本轮没有为四套开源系统重新招募人类听众。Whisper 与人类听测的对应只在前人共享的人类原声和 ElevenLabs 两种条件上建立，而且先把四个信噪比平均；在 ElevenLabs 条件上，前人人类听测报告了四个信噪比均有优势，而本次计算评测在 −6 dB 得到 −5.6% 的显著劣势。原文认为这与低信噪比下机器与人类依赖的声学线索差异相符，也提示不能把计算代理在所有 SNR 上视为等价替代。面向真实听众、尤其听损听众的结论，仍需针对候选系统和策略作行为验证。

跨系统比较也无法分离预训练数据量、组成、语言与口音覆盖、架构和模型年代等因素：四套系统从约 27,000 h 到超过 10,000,000 h，架构又分别属于自回归、流匹配、混合和双自回归。原文关于“预训练规模越大，微调提升空间越小” 以及“更贴近个体特征会削弱可懂度增益” 的说法都是解释性假设，而不是通过同一架构操纵预训练数据得到的因果证据。说话人层面只有 10 位英国英语说话人，\(r\) 与斜率变化只作描述；噪声是单一 6 s 语音谱形片段，未覆盖多人噪声、混响、非英语口音或听力损失人群，四档信噪比之外的连续阈值也没有测量。

#### 应用选型与公开资源的可复现程度

就应用选择而言，强零样本能力的大规模预训练系统可能更适合强调噪声下可懂度、又希望避免逐说话人训练的个人化或辅助沟通场景；说话人特定微调则更适合语音感知研究或听力学材料制作中优先复现某位说话人特征的任务。这个区分不是普适排序，因为 XTTS-v2 在微调后确有最低信噪比收益，而较新的大模型在部分档位反而损失。原文讨论提到“约 10 s 参考语音”，但本研究的实际平均参考时长为 6.27–30.29 s，各系统并不统一，不能把约 10 s 写成每套模型的输入要求；此外，Fun-CosyVoice3 与 Fish Audio S2 Pro 采用的 LoRA 路径和另外两套全参数微调也不等量，不能仅凭系统间差异判断微调效率。

工程部署仍未得到验证。原文报告的是离线逐句生成和批量计算，没有 RTF、TTFA、CPU/GPU 内存、吞吐或流式缓存指标，也没有在实时通信或助听设备中测试。因而这些结果支持的是研究和方法论选择，不足以证明任一系统可直接满足实时部署约束。

复现材料需要把三件事分开。第一，论文声明的作者代码仓库当前可访问，但 README 只部分覆盖推理能力；第二，论文还列出刺激集与 40 个说话人特定微调检查点的链接，其公开与许可范围应以对应页面为准，不能从论文文字自动推出完整无阻下载；第三，即使有代码和检查点，系统仍依赖基础预训练模型、第三方开源实现以及模型专属环境，不能把链接存在等同于端到端直接运行。原文的 GPU 型号、数量和训练总时均未披露，故精确复现计算预算也缺少依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：克隆前 ARU 录音转为 22.05 kHz 单声道 16-bit PCM WAV，并归一化到约 −24 dBFS 均方根；测试句混合前约 −29 dBFS，6 s 语音谱形噪声按 −6 dB、−3 dB、0 dB、+3 dB 信噪比混入，混合后再归一化到约 −29 dBFS 并保存为 22.05 kHz 单声道 16-bit PCM WAV；帧长、帧移、码率、原生输出采样率、前瞻窗口、RTF 与 TTFA 原文未披露。
- **训练与评测数据**：主材料为 ARU 中 10 位英格兰母语英语说话人（6 位女性、4 位男性，年龄 21–47 岁）各 720 句 IEEE 句子，划为 80 句测试、40 句参考、60 句验证和 540 句训练；按系统所需参考句数回补后，每位说话人训练句数为 XTTS-v2 570、F5-TTS 578、Fun-CosyVoice3 573、Fish Audio S2 Pro 576。四套模型的报告预训练规模分别约为 27,000 h、95,000 h、1,000,000 h 和超过 10,000,000 h。
- **算力与训练耗时**：说话人微调在 UCL Myriad 高性能计算设施完成；原文未披露 GPU 型号、数量、显存、训练总时长或推理硬件，也未报告单条生成时延。
- **核心超参数与配置**：仅用 Speaker 01 选择超参后固定到其余说话人。XTTS-v2：批大小 3、梯度累积 38、学习率 2×10⁻⁶、最多 80 轮；F5-TTS：每 GPU 帧批 2,600、学习率 1×10⁻⁵、最多 80 轮、线性预热与衰减 50 次更新；Fun-CosyVoice3：注意力与 MLP 的 LoRA 秩 4、α=8、丢弃率 0.10、学习率 5×10⁻⁶、梯度累积 4、最多 80 轮；Fish Audio S2 Pro：Fast-AR LoRA 秩 32、α=16、丢弃率 0.01、学习率 1×10⁻⁴、批大小 1、梯度累积 9、余弦调度 100 步预热、最多 1,000 步安全上限。
- **推理速度与部署开销**：原文未披露 RTF、TTFA、显存、吞吐或单条时延；报告的主要生成组件或模型规模约为 XTTS-v2 480,000,000 个参数、F5-TTS 340,000,000 个参数、Fun-CosyVoice3 800,000,000 个参数，Fish Audio S2 Pro 约 5,000,000,000 个参数。F5-TTS 零样本设 nfe_step=32；其余采样步数未完整披露。
- **开源产物与协议状态**：论文提供代码仓库、刺激集和 40 个说话人特定微调检查点的链接；作者代码仓库当前可访问，README 仅部分覆盖推理能力。刺激集与检查点的 Hugging Face 链接按论文声明列出，公开与许可范围以对应页面为准；复现还依赖基础模型及第三方系统，不能仅凭链接视为系统已可直接运行。
- **附录与补充材料要点**：补充材料含表 S1–S10 与图 S1–S4，报告逐系统零样本参考时长和推理设置、微调配置与 Speaker 01 搜索空间、10 位说话人行为与 Whisper 对照、全部信噪比对比、说话人相似度和自然度均值及 95% 置信区间，以及 10 位说话人的微调损失轨迹；未给出 GPU 型号与数量。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.40385v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在 10 名说话人×80 句×4 个信噪比的 32,000 条噪声刺激上完成全条件对照，Fun-CosyVoice3 零样本在 -6 dB 相对人声为 +16.2%，0 与 +3 dB 下全部 9 个克隆条件均为正向。

- 核心优势：系统内配对比较显示 XTTS-v2 微调在 -6 dB 较零样本提高 8.3%（Holm<.001），WavLM 说话人相似度和 NISQA-TTS 自然度分别增加 0.0581 与 0.40，提供了可核对的关键策略差异。

- 核心优势：公开完整刺激制备、克隆与微调、客观评测和统计代码以及 32,000 条刺激和 40 个微调检查点，主仓库 419 个文件可访问并采用 MIT 许可。

- 主要短板：结果并非全指标领先：-6 dB 下 Fish Audio 零样本和微调相对人声分别为 -3.3% 和 -4.5%，ElevenLabs 为 -5.6%；微调还使 Fun-CosyVoice3 在 -6 与 -3 dB 分别下降 4.6% 和 4.1%、Fish Audio 在 -3 dB 下降 3.3%，F5-TTS 无显著变化。

- 主要短板：人类听者验证仅覆盖共享的人声与 ElevenLabs 两条件，R²为 81.4% 和 94.2% 且在 10 名说话人跨 4 个信噪比平均后计算；-6 dB 下 ElevenLabs 方向与既有行为结果相反，不能据此证明其余 8 个开源条件或 40 个微调模型的人类可懂度排序。

- 主要短板：四套系统在架构、预训练规模、参考格式与更新组件上同时不同，参考配置又由第一作者在 Speaker 01 上试听确定；10 名正常听力英国英语成人和单一平稳语音形噪声限制了因果归因与跨听者外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
