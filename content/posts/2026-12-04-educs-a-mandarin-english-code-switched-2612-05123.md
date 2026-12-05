---
title: "EduCS: A Mandarin-English Code-Switched Educational Corpus with IPA Annotations for Speech Generation"
date: 2026-12-04
draft: false
tags: [文本到语音, 数据集构建, 基准测试, 代码转换]
categories: [论文速递]
description: "针对双语教学中中英混读与音标示范难以合成的问题，论文以 1,456.65 小时上下文标注语料与 0.7 筛选流程微调离散与连续两种架构，在等时长对照下把混读词错误率降至 2.4% 左右并把音标句准确率从 13% 至 25% 提升至 87% 与 93%，代价是说话人相似度与单语可懂度回退。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05123"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双语课堂混读语音如何变成可训练的合成语料"
paper_digest_original_title: "EduCS: A Mandarin-English Code-Switched Educational Corpus with IPA Annotations for Speech Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05123v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05123v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05123v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.code-switching","label":"代码转换"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对双语教学中中英混读与音标示范难以合成的问题，论文以 1,456.65 小时上下文标注语料与 0.7 筛选流程微调离散与连续两种架构，在等时长对照下把混读词错误率降至 2.4% 左右并把音标句准确率从 13% 至 25% 提升至 87% 与 93%，代价是说话人相似度与单语可懂度回退。"
paper_digest_reader_sections: [{"heading":"课堂双语讲解为何难成可训练的合成语料","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EduCS-Pipe 用三阶段把长时教学录像变成单人长语句","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"上下文转写怎样保留口语形态与斜杠内音标并筛除幻觉","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语料规模与标点质量对照显示 EduCS 更长更干净","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"等时长对照下 EduCS 子集同时改善可懂度与自然度","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论成立的前提代价与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Chang Liu"},{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Yuan-Jie Dong"},{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Rui Song"},{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Ya-Jun Hu"},{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Lei Sun"},{"affiliations":["iFLYTEK Research, Hefei, China"],"name":"Jian-Qing Gao"}]
paper_digest_abstract_sha256: "3fe3159d21558cb9b1854e5c2252a66fbad9f6fa1a5d6fff35312317b6a00174"
paper_digest_sidecars: {"citation.bib":{"sha256":"f97d45c6cddd32ab95ae4caa41a05d66da7231d75cfd5439aaa9d232ef585c4d","url":"/audio-research-portal/client/papers/2026-12-04/2612-05123/citation.bib"},"citation.json":{"sha256":"2cc49a65ab59d24e81ff5b1ea43e7aad819c2bc0af523c653a88d9951eb79d3e","url":"/audio-research-portal/client/papers/2026-12-04/2612-05123/citation.json"},"citation.ris":{"sha256":"e56fb10d00a2f6f5b3ab4b513d6bc418ca5b1e6c425d3a027e7d1f5880af1096","url":"/audio-research-portal/client/papers/2026-12-04/2612-05123/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cd9da3cdd00e9996f4db56cbaca915f76923c9e50dfcbecd2fff7792a58eca12","url":"/audio-research-portal/client/papers/2026-12-04/2612-05123/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "95a9a545f91bbcc88755aaae9a2af2ebc49a3954177f0d1960c647a77447ca24"
paper_digest_api_reader_plan_sha256: "fd535e64e70a28017f21b7e6c16b1f8ac4cb3f8d40ebc97fa16365081f598a81"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0b3530f52297b5927bd7ff7d18c292941e57a54e6dc53c9d83caa1b61ee4d002"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "e15a8bdfdb8fba5d076e2e56fdc196ce94f8d35790c1d26669a8a005c3db96f9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "02dde43671c222c29dc0a6f34cd9989493a7ccb7b6bec521324f4c7561d76688"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e81dd7e6203280f54e27f0f36cb3e9fb57089aae590f93eba17f1eaa2f4fac1e"
paper_digest_api_reader_resource_count: 6
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 双语课堂混读语音如何变成可训练的合成语料

> 英文题目：*[EduCS: A Mandarin-English Code-Switched Educational Corpus with IPA Annotations for Speech Generation](https://arxiv.org/abs/2612.05123v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 6.5/10 | 清晰度 6.6/10 | 影响力 7.6/10 | 开源 8.0/10 | 可复现 5.3/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Chang Liu：iFLYTEK Research, Hefei, China
- Yuan-Jie Dong：iFLYTEK Research, Hefei, China
- Rui Song：iFLYTEK Research, Hefei, China
- Ya-Jun Hu：iFLYTEK Research, Hefei, China
- Lei Sun：iFLYTEK Research, Hefei, China
- Jian-Qing Gao：iFLYTEK Research, Hefei, China

## 📌 核心摘要

**问题与瓶颈：** 该工作面向中英混读教学场景的文本到语音 (text to speech, TTS)，输入是混有中文讲解、英文单词与例句、逐字母拼读及斜杠包裹的国际音标 (International Phonetic Alphabet, IPA) 展示的文本，输出是语言切换流畅、停顿重音自然且示范音发音准确的教学语音。这类话语常在一句话内交织中文解释、英文例词与 /s/ 这类孤立或重复音素演示，对协同发音与韵律连续性要求高。已有主流路线存在两处根本错位，一是用单语料拼接合成混读数据，无法复现自然切换时的协同发音与韵律衔接，二是面向识别构建的 TALCS 等语料标点稀疏且无 IPA 标注，引言称约 587.5 小时而实验所用训练 split 为 555.93 小时，而按独立片段转写的常规管线缺乏上文，难以区分英文单词、逐字母拼读与音标演示，也难以保留实际口语形式与语调标点。结果是可训练的混读教学语音数据稀缺，评测音标发音准确性的基准缺失。

**核心思路与方法架构：** 与最接近的 TALCS 微调基线相比，本文的实质增量不是更换合成骨干，而是新增大规模教学混读语料与上下文感知的转写标注管线，保留 CosyVoice3 的离散有限标量量化 (finite scalar quantization, FSQ) 词元路线与 dots.tts-soar 的连续变分自编码器 (variational autoencoder, VAE) 表征路线并做全参数微调。沿同一条长录音看，一路 24 kHz 单声道教学录音先经 Mel-Band RoFormer 做人声分离，再经 MOSS-Transcribe-Diarize 做说话人分离标注并保留累计时长最长者的片段，合并时段间停顿不超过 1 秒，形成目标 4 秒至 30 秒的中位 17.11 秒单人话语，原文未说明流式处理或严格因果约束。标注时当前片段音频与同一录音此前已完成的全部转写按时间顺序一并送入 Gemini 3.7 Flash，模型据上文语境保留丰富标点与数字实际读法，常规英文保留拼写大小写，单读字母以大写或空格区分，音标演示以 ASCII 斜杠包裹的 IPA 表示。独立的 FireRedASR2-AED 转写在去除 IPA、标点与空格并统一大小写后与上述转写做字符级比对，匹配分不低于 0.7 才保留原转写用于训练，从而抑制大模型幻觉。最终 EduCS 含 306055 条、1456.65 小时、21 位说话人，其中 83.55% 条含中英共现、9.48% 条含 119510 段 IPA，另建 1439 条 EduCS-eval 与 697 条含 1252 段 IPA 的 EduCS-eval-IPA，且测试文本与 EduCS 和 TALCS 两训练语料均无整句重复。

**关键实验与核心代价：** 在 EduCS-eval 上的可懂度对比中，相同 555 小时数据量与训练预算下，CosyVoice3 接 EduCS-sub 的词错率 (word error rate, WER, 越低越好 ↓) 为 2.604%，低于接 TALCS 的 3.333%，dots.tts-soar 接 EduCS-sub 为 2.431%，低于接 TALCS 的 2.842%，而完整 EduCS 微调后 CosyVoice3 进一步为 2.461%，dots.tts-soar 为 2.442%。人工自然度偏好而非神经代理分显示一致增益，在 50 句随机抽样、15 位听众每对比 750 次判断中，EduCS-sub 对 TALCS 的偏好率为 59.07% 对 17.20% (CosyVoice3) 与 55.73% 对 16.67% (dots.tts-soar)，且听众同时更偏好 EduCS-sub 胜过原始检查点、完整 EduCS 胜过 EduCS-sub，但原文未给出后两组具体数值与置信区间。在 100 条含 179 段 IPA 的子集上，句子级 IPA 发音准确率为微调后 CosyVoice3 的 87% 与 dots.tts-soar 的 93%，高于原始 CosyVoice3、OmniVoice 与 MOSS-TTS-Local-Transformer-v1.5 等 3 个支持音素输入模型的 13% 至 25% 范围，其中 CosyVoice3 相对自身原始检查点提升 74 个百分点，评分只计 IPA 内容是否全对而忽略周边词与整体自然度。主导代价是领域微调的泛化回退，3 个测试集上微调后说话人相似度 (speaker similarity, SIM, 越高越好 ↑) 均低于原始检查点，如 EduCS-eval 上 dots.tts-soar 从 0.821 降至 0.784，SeedTTS-en 上 WER 均上升，如 dots.tts-soar 从 1.850% 升至 2.257%，TALCS 微调的单语退化更大，本文未报告实时因子 (real-time factor, RTF, 越低越好 ↓) 或推理时延与显存成本。

**适用边界与深读导览：** 上述结论成立前提是发音清晰的双语教师朗读、24 kHz 单声道、4 秒至 30 秒短话语及中英混读教学域，未覆盖其他语种组合、强噪声课堂、歌唱或超 37.47 秒长时韵律，也未验证流式或端侧实时部署。论文提供演示页可对照试听混读流畅度与 IPA 示范发音的基线差异，本文未做听感断言。需深究匹配分公式、上下文标注与过滤阈值、语料质量分布及 TALCS 对照可查阅下方方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

- 模型相关资源：<https://ryuclc.github.io/EduCS-demo/> — 链接可访问（HTTP 200）

- 数据相关资源：<https://ryuclc.github.io/EduCS-demo/> — 链接可访问（HTTP 200）

- 演示资源：<https://ryuclc.github.io/EduCS-demo/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/becruily/mel-band-roformer-vocals> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/BytedanceSpeech/seed-tts-eval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://deepmind.google/models/model-cards/gemini-3-7-flash/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 课堂双语讲解为何难成可训练的合成语料

近年基于大语言模型的语音合成在自然度、可懂度与零样本声音克隆上进步明显，Fish Audio S2 与 Qwen3-TTS 等多语系统依赖大规模多样语料，WenetSpeech4TTS 与 Emilia 等流程从自然录音中挖掘可训练数据。但中英混读的高质量训练数据仍然稀缺，直接采集成本高且耗时长。双语教学是典型场景，同一语句内可能出现中文讲解、英文示例词与语音示范，要求流畅的语言切换、自然停顿重音与示范音的准确发音。

示例有助于理解难点，教师用中文讲解单词 see，先示范 /s/ 再领读英文单词，示范音可能孤立出现或重复多次，并与中文解释交织。这种情况下合成不仅要读对词，还要复现讲解与示例之间的停顿、重音与协同发音，否则听感会生硬或示范失真。该场景因此同时考验语言切换的韵律连续性与音标示范的发音准确性，是通用多语数据难以覆盖的。

已有扩充路线难以复现上述连续性。用单语料拼接单词的方式能增加混读形式，但拼接难以还原自然切换时的协同发音与韵律。部分系统在训练时把英文词替换为音素转写，使音素输入与单词发音建立关联，可在推理时接受音素输入。但课堂语音中孤立或重复的音素常与口头讲解交织，原文实验显示受测开源模型在生成这类示范时准确率有限，说明单词级关联不足以覆盖教学示范。

面向识别的语料也不直接适用。CS-Dialogue 与 TALCS 主要为语音识别设计，其中 TALCS 来自在线英语课程，与目标领域最接近，原文称总量约 587.5 小时，本次对比使用的训练切分为 555.93 小时，含 350,000 条语句。其公开转写标点覆盖稀疏，也无国际音标标注。Emilia 类常规识别流程主要恢复词面内容，且逐段独立处理，缺少上下文难以区分英文单词、逐字母拼读与语音示范，也难以保留标点与数字表达式的实际口语形态。

因此论文把任务定义为输入长时教学录像，输出干净单人语句与可训练文本。输入是发音清晰的双语教师长录像，输出是目标时长 4–30 s 的单人语句，文本保留丰富标点与实际口语形态，并用半角斜杠包裹国际音标标注语音示范。为检验效果，作者构建 1,439 条中英混读评测文本 EduCS-eval 与 697 条含 1,252 个音标片段的 EduCS-eval-IPA，并用离散与连续两种表征架构验证，分别为 CosyVoice3 的有限标量量化语音标识与 dots.tts-soar 的变分自编码器连续表征。

### EduCS-Pipe 用三阶段把长时教学录像变成单人长语句

下面的流程示意概括 EduCS-Pipe 的三阶段走向与筛选位置，虚线箭头表示同一录音内上文转写如何为当前语句提供上下文，筛选环节标注 0.7 分界。上半为音频预处理链，下半为标注与筛选链，最终汇成 1,456 小时音频文本对。信号上统一为 24 kHz 单声道，目标语句 4–30 s，合并停顿至多 1 s，为后文 1 秒示例提供基准。

[![原论文 Figure 1：Overview of EduCS-Pipe. Dashed arrows indicate transcript context for subsequent utterances from…](https://arxiv.org/html/2612.05123v1/educs_pipeline.svg)](https://arxiv.org/html/2612.05123v1/educs_pipeline.svg)

*论文图 1：三阶段教学语音处理走向，预处理、上下文标注与识别筛选汇成可训练语料（原论文 Figure 1）。*

左上预处理依次为教学录像、人声提取、说话人切分与语句构建。人声提取采用 Mel-Band RoFormer 公开检查点分离背景声，说话人切分采用 MOSS-Transcribe-Diarize 得到带时间戳与说话人标签的片段，取累计时长最长者为主讲人并按时间合并。左下标注筛选以当前音频、上文转写与标注提示为输入，经 Gemini 3.7 Flash 生成富标点、实际口语形态与显式国际音标，再经 FireRedASR2-AED 比对，保留匹配分至少 0.7 者，低于 0.7 者舍弃。

示例说明 1 秒样本的端到端走向，输入为 1 s 双语课堂录音，对应 24 kHz 单声道波形共 24,000 个采样点，内容为中文讲解夹英文示例，如教师说第三组是字母组合 U R E。人声提取去除配乐与噪声后仍为同采样率单通道波形，说话人切分按时间戳切出主讲人片段并合并至 4–30 s 语句，标注输出一行纯文本，筛选决定取舍后与音频一起用于微调。帧长步长、编码降采样率与码本维度等原文未披露，此处不虚构。

与最接近的既有资源相比，改动集中在标注环节，保留人声分离与说话人切分思路，但把独立逐段识别替换为携带上文的多模态大模型转写，显式保留标点、口语形态与国际音标。与拼接式扩充相比，保留了自然协同发音与韵律。与单词级音素替换训练相比，显式标注孤立音素与拼读，覆盖 29,029 条含音标语句、119,510 个音标片段、含周边语音共 148.31 小时。两种验证架构分别代表离散有限标量量化标识与连续变分自编码器表征，预训练均已见过多语自然语音。

推理与部署路径原文披露有限，仅说明零样本声音克隆与参考音频选取，未给出自回归步数、分块流式、前瞻窗口、缓存、采样步数、延迟与实时率，复现时只能按官方检查点默认推理流程执行，无法评估低延迟教学互动的可行性。训练阶段更新全部参数，一轮完成，损失函数与优化器细节原文未披露，梯度流向未做冻结区分。

### 上下文转写怎样保留口语形态与斜杠内音标并筛除幻觉

下面的标注提示与真实训练转写示例说明上下文如何使用与 3 类符号如何区分，左侧为 5 条标注规则与上文占位符，右侧为当前任务要求，下方为 26.83 s 真实语句，颜色区分英文词与字母、国际音标与标点。第一句使用无上下文标记，后续语句按时间顺序填入全部上文转写，避免重复或续写上文内容。

[![原论文 Figure 2：(a) Condensed annotation prompt. (b) A real EduCS training transcript.](https://arxiv.org/html/2612.05123v1/educs_annotation_prompt_trimmed.svg)](https://arxiv.org/html/2612.05123v1/educs_annotation_prompt_trimmed.svg)

*论文图 2：上下文标注提示规则与真实训练转写示例，颜色区分英文、音标与标点（原论文 Figure 2）。*

左下规则要求只转写当前音频，不重复或续写上文，输出一行纯文本不做润色。数字保留实际口语形态，英文词与人名保留常规拼写大小写，逐字母拼读用大写或空格区分，显式语音示范用半角斜杠包裹国际音标，不给普通词加音标，标点按语调停顿语义保留。示例中 U R E 字母组合、/ʌ/ 类示范、sure 与 May I ride your bike ? 等英文句、引号冒号等标点在同一行交织，体现讲解、示例与示范的混合。

筛选阶段要量化多模态大模型转写与独立识别转写的一致性，以剔除幻觉。记规范化后的两路字符序列为 u 与 v，|u| 与 |v| 为各自字符数，M 为 SequenceMatcher 分块匹配到的总匹配字符数，r(u,v) 为匹配分。比对前先去除音标片段、标点空格并统一字母大小写，u 来自 Gemini 原始转写规范化后，v 来自 FireRedASR2-AED 规范化后，阈值为 0.7，只保留高度一致者。

\[r(u,v)=\frac{2M}{|u|+|v|},\]

该式分子 2M 为双向匹配量，分母为两序列长度之和，使完全相同为 1，完全无匹配为 0，长度差异大时分母拉低分数，体现归一化相似度的统计直觉。阈值 0.7 意味着仅保留高度一致者，低于 0.7 舍弃。保留样本仍用含标点与音标的 Gemini 原始转写训练，而非识别结果，因此筛选只决定取舍，不改变文本形态。该设计用独立识别约束大模型幻觉，但也会舍弃口音或噪声下识别不稳的可用样本，是质量与召回之间的权衡。

### 语料规模与标点质量对照显示 EduCS 更长更干净

先看语料规模与质量对照，完整 EduCS 与 TALCS 训练切分的语句数、说话人数、时长、平均时长、DNSMOS P.808（客观语音质量代理指标）均值与标准差，以及汉字与拉丁字母共现率与含音标语句占比如下。对比使用完整 EduCS 与 TALCS 训练切分，后文简称 EduCS 与 TALCS，时长对齐子集 EduCS-sub 为 555 小时，用于后文等时长公平对照。

| Corpus | Utterances | Speakers | Hours | Mean dur. (s) | DNSMOS P.808 | CS (%) | IPA (%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EduCS | 306,055 | 21 | 1,456.65 | 17.13 | 3.701 ± 0.256 | 83.55 | 9.48 |
| TALCS | 350,000 | 265 | 555.93 | 5.72 | 3.238 ± 0.344 | 44.00 | 0.00 |

表中 EduCS 为 306,055 条、21 位说话人、1,456.65 小时，平均 17.13 s，TALCS 为 350,000 条、265 个按文件名划分的说话人、555.93 小时，平均 5.72 s。DNSMOS P.808 均值与标准差为 3.701±0.256 对 3.238 ± 0.344，低于 3.0 者占比 1.18% 对 24.68%。汉字与拉丁字母共现语句为 255,706 条（83.55%，1,267.59 小时）对 153,994 条（44.00%，293.56 小时），含音标语句 9.48% 对 0.00%，对应 29,029 条、119,510 个片段。

下面的质量分布与标点覆盖对比进一步展开上表质量差异，左图为 DNSMOS P.808 分数分布，组宽 0.1，按各自语料归一化，横轴为分数，纵轴为语句占比，蓝色为 EduCS，橙色为 TALCS。右图为 15 类标点及相关符号在去除音标片段后按每句计一次的覆盖率，横轴为语句占比，右侧标注百分比，中文英文变体已合并，词内撇号不计。

[![原论文 Figure 3：Comparison of EduCS and TALCS.](https://arxiv.org/html/2612.05123v1/educs_corpus_statistics_trimmed.svg)](https://arxiv.org/html/2612.05123v1/educs_corpus_statistics_trimmed.svg)

*论文图 3：两语料声学质量分布与 15 类标点覆盖率对比，蓝色为 EduCS（原论文 Figure 3）。*

左图 EduCS 峰更高更窄，集中在 3.7–3.9，TALCS 更宽更矮，峰在 3.2–3.4 且左侧拖尾至 2.0 附近，与均值差异一致。右图 EduCS 逗号 98.18%、句号 88.86%、问号 56.87%，引号 10.58%、冒号 4.22%、感叹号 2.20%、分号 1.01%，TALCS 逗号 0、句号 1.67%、问号 0.455%，其余多低于 0.1%，全部 15 类均为 EduCS 高于 TALCS。该对比说明 TALCS 几乎无可用韵律标点，而 EduCS 保留了讲解与示例的成句结构，为后文自然度差异提供前提。

公平性上等时长与等预算已对齐，但完整 EduCS 步数更多，TALCS 按文件名划分说话人可能混杂同一人，DNSMOS 为神经代理而非人工听测，词错误率无方差报告，缺失对标点与音标比例的单独消融，无法分离时长、标点与音标各自贡献。

### 等时长对照下 EduCS 子集同时改善可懂度与自然度

合成对照采用等时长与等预算公平前提，EduCS-sub 取 555 小时与 TALCS 的 555.93 小时对齐，完整 EduCS 需更多步数。每次微调更新全部参数，一轮，学习率 1×10−5，每批次 0.5 小时音频。评测用 SeedTTS 中文与英文集、1,439 条 EduCS-eval 与 EduCS-eval-IPA 子集，词错误率以中文字符与英文单词为单位，FireRedASR2-AED 作识别，说话人相似度为生成与参考语音的说话人嵌入余弦，嵌入来自基于 WavLM 微调的说话人确认模型，参考音频从 Seed-TTS-Eval 中文子集随机选取，测试文本与训练文本无整句精确或规范化匹配。下表为客观结果，词错误率越低越好，相似度越高越好，加粗为各模型族内最优。

| Model / fine-tuning data | SeedTTS-zh WER | SeedTTS-zh SIM | SeedTTS-en WER | SeedTTS-en SIM | EduCS-eval WER | EduCS-eval SIM |
| --- | --- | --- | --- | --- | --- | --- |
| CosyVoice3 (Official) | 1.222 | 0.779 | 2.385 | 0.696 | 3.632 | 0.788 |
| + TALCS | 1.435 | 0.771 | 3.715 | 0.642 | 3.333 | 0.780 |
| + EduCS-sub | 1.145 | 0.771 | 2.754 | 0.642 | 2.604 | 0.777 |
| + EduCS | 1.105 | 0.771 | 2.877 | 0.621 | 2.461 | 0.776 |
| dots.tts-soar (Official) | 0.922 | 0.810 | 1.850 | 0.765 | 2.579 | 0.821 |
| + TALCS | 1.865 | 0.768 | 4.313 | 0.656 | 2.842 | 0.782 |
| + EduCS-sub | 1.021 | 0.784 | 2.257 | 0.678 | 2.431 | 0.784 |
| + EduCS | 1.022 | 0.784 | 2.407 | 0.676 | 2.442 | 0.780 |

EduCS-eval 上微调 EduCS 或 EduCS-sub 后两架构词错误率均低于原始检查点，CosyVoice3 从 3.632% 降至 2.604% 与 2.461%，dots.tts-soar 从 2.579% 降至 2.431% 与 2.442%。等时长下 EduCS-sub 均优于 TALCS，TALCS 对 CosyVoice3 降至 3.333% 但对 dots 升至 2.842%。完整 EduCS 进一步改善 CosyVoice3，但 dots 上与子集相当。代价是相似度全面下降，微调后三集均低于原始检查点，SeedTTS 英文集词错误率全部上升，中文集仅 CosyVoice3 微调 EduCS 下降，说明领域微调损伤了通用零样本克隆能力。

下面的音标句子准确率对比检验语音示范的发音控制，测试为 EduCS-eval-IPA 中 100 篇含 179 个音标片段的子集，同句对比，原始 CosyVoice3 与 OmniVoice 的音标转为各自官方要求的 CMU 音素格式，其余系统直接接收国际音标，仅当句内全部音标内容发音正确才计正确，忽略周边词与整体自然度。听测为人工判断，区别于 DNSMOS 等神经代理指标，为后文自然度偏好提供对照。

[![原论文 Figure 4：IPA sentence accuracy on 100 texts from EduCS-eval-IPA.](https://arxiv.org/html/2612.05123v1/educs_ipa_accuracy.svg)](https://arxiv.org/html/2612.05123v1/educs_ipa_accuracy.svg)

*论文图 4：百句音标子集上三原始模型与两微调模型的句子准确率对比（原论文 Figure 4）。*

条形显示三原始模型为 13%、21% 与 25%，微调后 CosyVoice3 达 87%，dots.tts-soar 达 93%，CosyVoice3 提升 74 个百分点。结合主观自然度看，50 句 EduCS-eval 上每组 15 位听众三选一、每对比 750 次判断，总体自然度并重点关注语言切换流畅度，EduCS-sub 对 TALCS 为 59.07% 对 17.20% 与 55.73% 对 16.67%，EduCS-sub 优于原始检查点，完整 EduCS 又优于子集。需注意方差与置信区间原文未报告，听测规模有限，且单语与相似度代价并存，不能视为全面无损提升。

未胜出项集中在相似度与单语集，全部微调模型相似度低于原始检查点，TALCS 在 dots 混读上甚至劣于原始检查点，完整 EduCS 在 dots 上未超越子集，说明数据增益存在架构差异与上限。TALCS 微调在两架构英文集上词错误率升幅最大，分别为 3.715% 与 4.313%，均高于 EduCS-sub 的 2.754% 与 2.257%，进一步确认等时长下 EduCS 子集更好地保留了单语可懂度。

### 结论成立的前提代价与复现选型建议

结论成立依赖若干前提。时长对齐结论仅在 555 小时子集与相同一轮、1×10−5 学习率、每批 0.5 小时预算下成立，完整语料需更多步数，增益在 dots 上已趋平。评测文本与训练无整句重合，但说话人与领域仍集中于 21 位发音清晰的双语教师，泛化到口音、儿童、噪声课堂或流式低延迟场景未经验证，延迟、前瞻、实时率与显存原文未披露，推理仅验证离线零样本提示方式。

复现需区分三件事。语料、评测集、模型与试听演示在作者演示页当前可访问，模型含微调后的 CosyVoice3 与 dots.tts-soar。训练与标注流程代码是否公开、版本与运行说明是否完备，原文未明确给出独立代码库信息，第三方工具如人声分离、识别与评测脚本仅证明论文提及链接，不代表作者已开源。直接运行需自行准备 24 kHz 单声道输入与上文拼接逻辑，优化器与损失权重等原文未披露。

作者演示页提供试听，可对照原文现象与基线比较语言切换停顿与音标示范的差异，试听时建议先看文本中斜杠内音标与拼读位置，再比较 TALCS 微调与 EduCS 子集微调在同一句上的流畅度，不要仅凭单例推断整体。若任务是双语教学合成且需频繁示范孤立音素，优先选用 EduCS 微调的检查点并保留富标点输入。若任务是通用单语或需保持说话人相似度，则需权衡领域微调带来的单语词错误率上升与相似度下降，考虑混合单语数据或降低微调强度。

总体代价清晰。用 1,456.65 小时换来混读可懂度与自然度偏好提升，代价是通用相似度与英文单语可懂度回退，以及对 21 位说话人分布的依赖。工程上可先以 555 小时子集做等预算验证，再决定是否用全量继续微调。未评测范围包括长时连贯讲解、多说话人课堂互动与移动端实时合成，落地前需补测这些条件下的稳定性与延迟。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部录音转 24 kHz 单声道波形，目标语句 4–30 s，合并停顿至多 1 s，中位 17.11 s，最大 37.47 s，99.98% 落在目标区间，帧长步长与编码降采样等原文未披露
- **训练与评测数据**：训练用 EduCS 1,456.65 小时 306,055 条 21 位说话人与 TALCS 训练切分 555.93 小时 350,000 条，对照子集 EduCS-sub 取 555 小时，评测用 SeedTTS 中英文集、1,439 条 EduCS-eval 与 697 条含 1,252 个音标片段的 EduCS-eval-IPA，测试文本与训练无整句匹配
- **算力与训练耗时**：原文未披露训练硬件型号数量与耗时，仅说明每次微调更新全部参数一轮，每批次 0.5 小时音频，完整 EduCS 需更多步数
- **核心超参数与配置**：学习率 1×10−5，一轮，全参数更新，每批次 0.5 小时音频，等时长对照预算一致，优化器与损失权重等原文未披露
- **推理速度与部署开销**：原文未披露实时率延迟吞吐显存与流式分块前瞻等部署开销，仅验证离线零样本提示合成，参考音频取自中文子集
- **开源产物与协议状态**：语料评测集模型与试听演示在作者演示页当前可访问，训练标注流程代码是否公开原文未明确，第三方工具链接不代表作者开源
- **附录与补充材料要点**：原文未披露附录证明补充消融与许可限制，失效案例散见于相似度下降与单语词错误率上升等负结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.05123v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：306055条1456.65小时教学混读语料含83.55%中英共现与119510段IPA标注，标点覆盖与DNSMOS质量显著优于TALCS。

- 核心优势：等时长等预算下EduCS-sub在离散FSQ与连续VAE双架构上WER均低于TALCS且人工偏好显著领先，验证跨架构数据效率。

- 核心优势：新建1439条EduCS-eval与697条含1252段IPA的评测集且与两训练语料无整句重复，微调后IPA句子准确率达87%与93%远超13%-25%基线。

- 主要短板：自然度偏好缺置信区间与显著性检验且后两组未给具体数值，IPA评测仅100条179段且匹配阈值0.7未做消融。

- 主要短板：EduCS-sub抽样方式、丢弃率、完整提示模板、优化器调度、硬件时长与解码参数缺失较多，影响复现完整度。

- 主要短板：语料仅21位说话人且以累计时长选主讲人，微调后三测试集SIM均下降且SeedTTS-en上WER上升提示领域泛化权衡。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
