---
title: "On the use of Pre-trained Audio Encoders for Audio-to-Score Music Transcription"
date: 2026-12-15
draft: false
description: "音频到总谱标注稀缺难训，本文用六种预训练编码器加三种适配在统一框架下转录复调弦乐，全量微调的音乐编码器把符号错误率从 9.6% 降到 2.7% ，低秩适配省两个数量级参数而小幅损失，但合成数据与尺寸混杂限制外推。"
tags: ["参数高效微调", "自监督学习", "迁移学习", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "预训练音频编码器如何改进音频到总谱转录"
paper_digest_original_title: "On the use of Pre-trained Audio Encoders for Audio-to-Score Music Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-164"
paper_digest_workbench_source_sha256: "c443d907a2ad8e86bc986290e8b94121a525d2d98731a5f051055d126ed3ba9d"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_164.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Y-VtcP8uQn5g0FEdI1ZmGqT-J_V_tnyn&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "音频到总谱标注稀缺难训，本文用六种预训练编码器加三种适配在统一框架下转录复调弦乐，全量微调的音乐编码器把符号错误率从 9.6% 降到 2.7% ，低秩适配省两个数量级参数而小幅损失，但合成数据与尺寸混杂限制外推。"
paper_digest_reader_sections: [{"heading":"从录音到总谱，一步直达的输入输出与标注瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"适配与转录两阶段如何分工与传参","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"全量微调、低秩适配与冻结如何约束编码器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Quartets 语料划分、训练配置与三层评价口径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果，全量微调领先与作曲家分组的稳定性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"参数效率，低秩适配何时接近全量微调","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提，合成弦乐之外的未验证项","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain"],"name":"Antonio Hidalgo-Centeno"},{"affiliations":["Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain"],"name":"Carlos Penarrubia"},{"affiliations":["Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain"],"name":"Jose J. Valero-Mas"}]
paper_digest_abstract_sha256: "cdf80e705f01f3c236b7e495ffb705b64fd11e4259c8b9ba8a9ffb063f35c760"
paper_digest_sidecars: {"citation.bib":{"sha256":"e0605983d9c67e1dfa9adbdf9a0c8d29a5b9969e483ba6f8d6a42762227cb1bb","url":"/audio-research-portal/client/papers/2026-12-15/conference-896185ef3c365015543285c9/citation.bib"},"citation.json":{"sha256":"0db8e90fdf9f1be6a28cd95199315ef4532ac5a85cd36e10cd5a3af176d33213","url":"/audio-research-portal/client/papers/2026-12-15/conference-896185ef3c365015543285c9/citation.json"},"citation.ris":{"sha256":"d6098cefd938ef89e0b6da84a3d474d59060fb57e0a0ff438880b2fb1ddff840","url":"/audio-research-portal/client/papers/2026-12-15/conference-896185ef3c365015543285c9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7979a284a1cba1ce49384555affb6a9b13c4ff98bd40bac7e05509b9bdad9419","url":"/audio-research-portal/client/papers/2026-12-15/conference-896185ef3c365015543285c9/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-164"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_164.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Y-VtcP8uQn5g0FEdI1ZmGqT-J_V_tnyn&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "af320fd1d36f2adce705451e269847437b51c61690aa90e43e076b397b10088a"
paper_digest_api_reader_plan_sha256: "f38078098a39495148407557214a3ef2fe25b3396525a50405245bc63ac3a684"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "af3d61b2d5e3e29d1b07c1d8d428712b10bf864377a515c2e2d2eee13c474f9e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "08e821461594ef3aa9f37e29fad1de65f7b8c3356c35951683db3646f12278fb"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fc549339c031fae4f70e81433f573d1ba3dbd6bc18b49374bcdddff45ffd2819"
paper_digest_api_reader_resource_count: 3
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "5287ce2aec9ee23fda27127ce8ad587711d21cf5a70878553cd7ba9feaaa6150"
paper_digest_publication_view_derivation_sha256: "f0e23515488aec0a8cbb62ed46a25138b6a3727b1f00205a586680999557467a"
paper_digest_publication_view_article_sha256: "18c3d6d2d08c2c772128b9e60f387f6875438631b7b23742c54984bb50be24de"
---

# 📄 预训练音频编码器如何改进音频到总谱转录

> 英文题目：*On the use of Pre-trained Audio Encoders for Audio-to-Score Music Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-164`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_164.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Y-VtcP8uQn5g0FEdI1ZmGqT-J_V_tnyn&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Antonio Hidalgo-Centeno：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain
- Carlos Penarrubia：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain
- Jose J. Valero-Mas：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain

## 📌 核心摘要

**问题与瓶颈：** 完整转录要求从声学录音直接生成包含调号拍号谱号声部结构等记谱要素的乐谱符号序列，与仅编码可听音高时值的 MIDI 类事件转录不同。传统多阶段完整转录管线分步估计节奏量化与声部分离，误差在阶段间传播。端到端音频到乐谱转录以单一编码器解码器映射声学输入到 \*\*kern 等高层符号序列，避免阶段传播并放宽严格时间对齐要求，但依赖大规模录音乐谱配对数据。此类配对标注需专家逐音校对，成本极高，现有研究被迫局限于受控曲目与合成音色，制约泛化。

**核心思路与方法架构：** 本文沿用 8 层 Transformer 解码器为参照的编码器解码器框架，解码器在所有情形下均从随机初始化全量优化，编码器按策略参与优化。声学录音按编码器要求以原始波形或对数梅尔频谱图输入，采样率原文未说明，经预训练编码器得到表示后按正文描述经聚合机制融合成统一特征序列，再送入解码器生成 \*\*kern 词表中的符号，含声部切换 `<COC>` 与乐谱步进 `<COR>` 等特殊符号。训练对应适配阶段，在标注集上优化转录损失，全量微调更新全部编码器与解码器参数，低秩适配冻结原始参数仅学习低秩增量与解码器，无适配冻结则仅优化解码器。推理对应转录阶段，对未见录音以前向计算输出预测符号序列，流式因果条件原文未说明，按离线整句处理理解。

**关键实验与核心代价：** 在弦乐四重奏合成语料 Quartets 的测试划分上，符号错误率（Symbol Error Rate, SER, 越低越好 ↓）上卷积基线 CNN 9.6% 高于音乐预训练 MERT 全量微调 2.7%。同一划分同一指标下 MIDI 维度的 MV2H（越高越好 ↑）上基线 85.2 低于 MERT 95.8。同一划分同一指标下记谱域 MUSTER（MUsic Score Transcription Error Rates, 越低越好 ↓）上语音预训练 Whisper 全量微调 42.0% 低于基线 43.6%，改进幅度保守且最优者并非 MERT。效率代价上低秩适配将可训练参数减少至多两个数量级，但 MERT 低秩适配 SER 5.8% 高于全量微调 2.7%，原文报告差距为 3.1 个百分点，音乐域编码器退化较小而非音乐域差距可达 6.3 个百分点。作曲家子组上贝多芬基线 SER 12.1% 高于 MERT 3.9%，仍约为海顿 2.1% 与莫扎特 2.1% 的两倍，说明风格窄化后增益保持但难度排序未变。全文仅用符号级指标，未设人工主观听测。

**适用边界与深读导览：** 结论成立前提为 FluidSynth 合成的两把小提琴中提琴大提琴四重奏片段、\*\*kern 词表 3,718 个、按乐曲划分的训练验证测试配比，未覆盖真实录音其他乐器编制与噪声混响场景。预训练目标影响的判断受编码器规模架构差异混杂，语音预训练 Whisper 仍具竞争力而 Qwen2-Audio 全策略劣于基线的反例表明目标与数据配比需受控消融分离，作者亦明确留待未来工作。值得深读的线索是音乐域表示何以在少量适配下保留转录相关结构，而记谱格式转换何以稀释符号级增益，以及低秩冻结在跨域表示上的代价差异。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ahidalgocenteno/a2s-pretrained> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://huggingface.co/docs/transformers> → <https://huggingface.co/docs/transformers/index> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/humdrum-tools/humdrum-data> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从录音到总谱，一步直达的输入输出与标注瓶颈

音频到总谱转录要求把一段复调弦乐录音一次性变成可演奏的总谱符号序列，输入为连续声学录音，输出为高层符号编码，常用 LilyPond 、 \*\*kern 或 ABC 词表。与只记录音高与时值的事件型转录不同，完整转录还要估计调号、拍号与谱号等结构记谱元素，且输入波形与输出词元序列不需要严格时间对齐，这为端到端建模留出空间，也带来跨时长依赖的建模难度。

主流方案采用编码器加解码器结构，卷积编码器先提取局部声学特征，循环或变换器解码器再建模长时依赖。相比多阶段完整转录流程，这种一步直达避免了阶段间误差累积。近期变换器以注意力机制做条件序列预测，能处理变长符号输出，在复调转录上成为当前最强框架，也被本文选作统一的识别框架，为比较不同编码器提供公平起点。

从任务形态看，单声部端到端转录先被表述为序列到序列映射，以卷积循环网络实现声学观察到总谱词元序列的转换，卷积部分负责特征提取，循环部分负责时序依赖。随后该思路扩展到复调音乐，区分固定声部与非约束声部两种设定。另一条路线把任务转为序列标注问题，以联结时间分类目标训练卷积循环模型，在单声部与复调上均有代表性工作。两条路线都把总谱写作高层符号序列，输入与输出无需严格对齐，这决定了编码器承担声学表征、解码器承担符号生成的分工，也为复用预训练声学表征留下接口。

这类模型的瓶颈不在结构，而在标注。总谱标注需要专家知识与大量手工劳动，可用配对数据严重稀缺，现有方法只能在受控场景下训练，例如合成器生成的弦乐四重奏片段。与语音和通用音频领域已能用数万到数十万小时数据做大规模预训练相比，音频到总谱的标注规模小得多，直接从零训练容易过拟合，难以覆盖真实演奏的多样性与复调复杂性。

受相关领域启发，本文探索用预训练音频编码器做迁移学习，以减少对大规模人工标注的依赖。思路是在音乐、语音与通用音频语言等不同领域与学习范式下，复用已在大规模数据上学到的表征，再适配到符号转录。相关范式包括完全监督、弱监督与自监督学习，均先在大规模数据上学习通用表征，再以迁移方式适配下游任务。这类策略在通用自动音乐转录中已有尝试，但在音频到总谱转录中仍基本空白，本文在统一框架下系统比较 6 种编码器与 3 种适配方式，检验预训练能否显著降低识别错误率。

### 适配与转录两阶段如何分工与传参

为看清训练与推理的走向，先看两阶段框架的上下两排。上排虚框为适配阶段，从标注数据经编码器与解码器算出转录损失，下排虚框为转录阶段，从未见录音经已适配参数得到预测序列，两排之间用虚线表示参数继承。注意箭头方向均为前向，虚线不代表数据流，只代表参数复用，这对理解何时更新、何时冻结至关重要。

[![原论文 Figure 1：Overview of the proposed transfer-learning framework for A2S transcription.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-1.png)

*论文图 1：两阶段迁移框架示意，上排适配训练下排转录推理，虚线表示参数继承（原论文 Figure 1）。*

该图直讲的机制是分工明确。上排在训练时同时调整编码器与解码器，目标是让预测序列逼近参考总谱，梯度经损失回传以更新参数。下排在推理时不再更新参数，只做前向映射，把新录音变成符号序列。这种画法把参数学习与实际使用分开，有助于区分训练时间的前向加反向更新与转录时间的纯前向映射，解码器在各种策略下始终从随机初始化开始充分优化。

形式上记声学空间为连续录音集合，时间与特征维度分别记为 \(T\) 与 \(F\) ，符号空间为词表 \(\Sigma\) 上的序列集合，待学函数为 \(g\) 。标注集记为 \(T\) ，其中每对 \(x\) 为录音样本， \(y\) 为对应总谱序列。预训练编码器记为 \(E_{\theta_{0}}(\cdot)\) ，其中 \(\theta_{0}\) 为大规模预训练得到的参数向量，随机初始化解码器记为 \(D_{\phi}(\cdot)\) 。对每种适配策略 \(s\) ，算子 \(A_{s}\) 决定编码器参数如何参与优化，得到 \(\tilde{\theta}_{s} = A_{s}(\theta_{0})\) ，解码器参数则全部优化为 \(\tilde{\phi}_{s}\) ，适配后模型为先编码后解码的复合，推理时对未见录音 \(x\) 输出 \(\hat{y}\) ，该输出随后送入符号错误率等评价。

需要区分的是，编码器经第三方 HuggingFace Transformers 库获取并只保留编码器部分，多层输出再经聚合机制融成统一特征序列，这两步在文字中有说明，但在图 1 中并未画出分支或融合模块。图 1 上排仅为圆柱形标注集指向编码器，再指向解码器，再指向转录损失，下排仅为方形录音指向编码器，再指向解码器，再指向预测符号。训练时为前向加反向更新，推理时仅为前向，本工作无反向采样过程，检索与融合分属获取起点与特征汇合，不可混为一谈。

### 全量微调、低秩适配与冻结如何约束编码器

解码器参数在所有策略下都从随机初始化开始充分优化，区别只在编码器参数如何参与优化。全量微调同时更新编码器全部参数，灵活性最高但可训练量最大。低秩适配冻结预训练参数，只学习低秩增量，适配后参数为原参数加增量，兼顾效率与适配能力。冻结策略完全不更新编码器，只训练解码器，既避免灾难性遗忘，也可检验预训练表征本身对符号转录的信息量。

6 种编码器覆盖语音、音乐与通用音频语言。Wav2Vec 2.0 为 94.6 M 参数，在 53,000 h 语音上以掩码语言建模做自监督学习，输入为原始波形，靠对比目标从干扰项中识别被掩码时步的正确量化表征。Whisper 编码器为 88.4 M 参数，在 680,000 h 弱标注语音上做多任务弱监督学习，输入为对数梅尔频谱图，目标含多语种识别、翻译与语种辨识。Music2Vec 为 94.0 M 参数，在 1,000 h 音乐上以自蒸馏做自监督学习，输入为原始波形，由指数滑动平均教师提供掩码段预测目标。

MERT 为 315 M 参数，在 160,000 h 音乐上以掩码语言建模做自监督学习，输入为原始波形，并以预训练 EnCodec 为声学教师、以恒 Q 变换频谱为音乐教师提供互补信号。Qwen2-Audio 编码器为 637 M 参数，在 520,000 h 语音、音乐与声音上以提示多任务做有监督预训练，输入为对数梅尔频谱图，编码器由 Whisper large-v3 初始化，可做 30 余种任务。AF-Whisper 为 637 M 参数，在 13.2 M 个音频文本对加 53,000 h 调优数据上以描述加多任务做有监督学习，输入为对数梅尔频谱图，同样由 Whisper large-v3 初始化，经五阶段课程训练，其中第二与第三阶段更新编码器权重。所有模型均经第三方 HuggingFace Transformers 库获取，且在所有情形下只保留编码器部分用作特征提取。

当采用预训练编码器时，多层编码器输出经聚合机制变成统一特征序列，以融合不同层的语义信息，该策略被证明对适配大规模音频模型有效。检索与融合是两件不同的事，检索指从外部库取出编码器并只保留编码器，融合指把多层输出聚合成一序列再送入解码器，前者决定起点，后者决定送入解码器的形状。卷积基线则不经过这两步，而是直接用 15 个标准卷积层加 12 个深度可分离卷积层提取特征，核为 3 × 3 并用线性整流激活。

AF-Whisper 与 Qwen2-Audio 共享 Whisper large-v3 结构，限制了尺寸与设计的混杂，为比较预训练策略提供了相对可控的对照，但六者整体在尺寸与结构上仍不一致，预训练目标无法完全解耦。原文明确指出，需固定尺寸与结构并只变目标的消融才能确认语义内容的驱动因素，该对照留待未来工作，不宜据现有差距直接断言目标决定一切。

### Quartets 语料划分、训练配置与三层评价口径

Quartets 集合专为音频到总谱转录整理，含 38,051 个符号总谱，取自 Humdrum 仓库，为海顿、莫扎特与贝多芬的弦乐四重奏片段，编制为两把小提琴、中提琴与大提琴，音频由 FluidSynth 合成器合成。乐谱采用 \*\*kern 编码，去除标题、作曲家归属与符干方向等非音乐元数据后，剩余元素按词元处理，词表为 3,718 个词元，另因变换器解码器引入 `<COC>` 与 `<COR>` 两个特殊词元，前者表示复调中声部切换，后者表示向总谱下一步推进。

集合按乐曲划分，保证同一乐曲的片段留在同一子集以防数据泄漏，训练集为 24,351 个样本，验证集为 6,089 个样本，测试集为 7,611 个样本，测试集再按作曲家细分为海顿 3,633 个样本，莫扎特 1,487 个样本，贝多芬 2,491 个样本。识别框架的解码器为 8 层变换器，每层 4 个注意力头并用线性整流激活。训练用 Adam 优化器，学习率为 0.0001 ，训练 500 个轮次，在验证集符号错误率上 25 个轮次早停并选取最低者，丢弃率为 10% ，教师强制时混入 20% 噪声词元。

原文未披露采样率、帧长、步长、码率、通道数与批大小等信号与优化细节，也未说明推理时解码搜索方式与前瞻延迟，因此无法按 1 秒样本复原逐模块张量形状，只能按文字追踪编码、聚合、解码的分支与汇合。评价用三层互补口径，分别对应词元保真、记谱可修正性与音乐有效性，在同一划分下逐项比较，每个数值紧跟对应模型名，换指标或换基线另起陈述。

符号错误率直接在 \*\*kern 词元序列上计算，为使预测与参考一致所需的插入、删除与替换等基本编辑操作数，按参考序列长度归一化后在测试集上平均，分母为参考长度而非预测长度。MUSTER 先把 kern 转为 MusicXML 再评价，含音高错误、漏音率、多余音符率、起始时间错误、结束时间错误与声部错误。MV2H 把转录视为 MIDI 文件评价，含多音高检测、声部分离、节拍对齐、音值检测与和声分析。原文未报告方差、置信区间与听测规模，也未说明因果流式与离线条件的差异，均为整段转录设定。

### 主结果，全量微调领先与作曲家分组的稳定性

评测在同一划分下逐项比较，每个数值紧跟对应模型名。卷积基线符号错误率为 9.6% ，多音高相关得分为 85.2% ，乐谱转录错误率为 43.6% ，其中符号错误率越低越好，多音高得分越高越好，乐谱错误率越低越好。全量微调下除 Qwen2-Audio 外所有编码器符号错误率均低于 7% ，多音高得分均高于 90% ，相对基线至少约 46% 的符号错误率下降，最高达约 70% 的相对下降，对应 9.6% 到 2.7% 的变化。MERT 以 2.7% 与 95.8% 取得符号错误率与多音高得分的最优，Music2Vec 以 2.9% 与 95.2% 紧随其后，Whisper 以 42.0% 取得乐谱错误率的最优。

乐谱错误率改进保守且不一致，原文推测与记谱格式转换中的修正有关，但明确表示需实验确认。低秩适配整体弱于全量微调，冻结在多数组合上未能超过基线，表明编码器适配对有效转录总体重要。Qwen2-Audio 在任何策略下均未能超过基线，全量微调符号错误率为 11.1% ，多音高得分为 84.7% ，乐谱错误率为 44.5% ，持续落后。Music2Vec 低秩适配的乐谱错误率为 43.6% ，与基线持平，记为 = 0.0 ，表示无变化，换指标或换基线时不再复述该组数值。

#### 实例层面一处与两处音高误差

为理解词元级误差的形态，先看同一录音在两种适配下的预测对照。左列为参考总谱的五线谱与 \*\*kern 序列，中列为全量微调预测，右列为低秩适配预测，粉底标记差异词元，样本编号为 op64n6-04.124 ，可对照音高、时值与声部标记逐行核对。该例的谱面结构基本一致，差异集中在个别音高词元，适合观察全量更新带来的细微修正。

[![原论文 Figure 2：Comparison of MERT predictions across the FT and LoRA adaptation strategies for the sample…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-2.png)

*论文图 2：同一录音的参考总谱与两种适配预测对照，粉底标记音高差异词元（原论文 Figure 2）。*

该例直讲的趋势是两者均接近参考，仅有个别音高词元不同。全量微调仅一处粉底，位于中列的 8c 附近，低秩适配有两处粉底，分别位于右列上部的 16g 与下部的 4F# 附近，原文总结为低秩适配产生两处音高错误而全量微调产生一处，总体词元准确率极高。该对照说明音乐预训练编码器在全量与低秩下均能保持谱面结构，仅在个别半音与八度细节上出现偏差，不影响对整体增益的判断。

#### 作曲家分组的误差分布与贝多芬难度

为检验增益是否依赖风格，再看完整集与分作曲家子集的柱状对比。横轴为完整集与贝多芬、海顿、莫扎特分组，纵轴为符号错误率，单位为 % ，每组三根柱分别为卷积基线、MERT 与 Music2Vec ，均经全量微调适配，可比较同一风格内的相对高度。该划分按作曲家切分测试集，能检验窄风格边界下的稳定性。

[![原论文 Figure 4：Symbol Error Rate (SER) across the complete dataset (All) and individual composer subsets…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0e941cc7f815/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0e941cc7f815/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页）。

*论文图 4：完整集与分作曲家子集的符号错误率柱状对比，三色代表不同方法（原论文 Figure 4）。*

该图直讲的结论是增益跨风格稳定，但贝多芬始终最难。贝多芬基线为 12.1% ，降至 MERT 的 3.9% 与 Music2Vec 的 4.4% 。海顿基线为 8.5% ，降至 2.1% 与 2.0% 。莫扎特基线为 8.2% ，两种编码器均降至 2.1% 。基线在贝多芬上最高，适配后贝多芬仍约为海顿与莫扎特的 2 倍，原文推测因贝多芬分区含更大且更稀疏的独特词元集，训练时低频符号多，推理时错误更高，但该解释仍需实验确认。

### 参数效率，低秩适配何时接近全量微调

全量微调最有效，但可训练参数多得多，低秩适配最多可少两个数量级，以中等精度损失换效率。问题是这种损失是否与预训练领域有关，音乐预训练的冻结参数是否保留了可直接复用的表征。本节聚焦可训练参数量与符号错误率的权衡，同一增量的联合差异只报一次，不重复归因，缺失的冻结对照在主结果中已说明最弱，不再复述具体数值。

为看清代价，先看符号错误率随可训练参数量的变化。横轴为可训练参数量，单位为 M ，采用对数刻度，纵轴为符号错误率，单位为 % ，三角为低秩适配，方块为全量微调，不同颜色代表不同编码器，蓝色方块为卷积基线，无连线，其余同色两点以细线连接表示同一编码器的两种策略。该画法把效率放在横轴，把精度放在纵轴，右下为优，左上为差。

[![原论文 Figure 3：SER versus the number of trainable parameters across encoder architectures and adaptation…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/7f0bcd299f9c/figure-3.png)

*论文图 3：符号错误率随可训练参数量的变化，三角为低秩适配方块为全量微调（原论文 Figure 3）。*

该图直讲的趋势是音乐预训练线最靠下，非音乐线退化更剧。MERT 绿色线最低，右端方块最低，Music2Vec 红色线次之。Qwen2-Audio 紫色线居顶部，左端三角与右端方块均高于基线，始终未能超过基线。AF-Whisper 橙色线中部下降明显，Whisper 粉色线与 Wav2Vec 2.0 棕色线从左上向右下走低。蓝色卷积基线数据点为方块，右侧编码器图例中的圆点仅为颜色示意符，并非数据标记，数据标记仅有三角与方块两种。音乐预训练在低秩下退化最小，与全量微调的差距分别为 3.3 与 3.1 个百分点，非音乐编码器退化更剧，Wav2Vec 2.0 的差距达 6.3 个百分点。

这一模式表明低秩适配对音乐预训练结构尤其有利，大幅减少可训练参数而精度代价最小。对非音乐编码器，冻结部分保留的通用表征不足以覆盖记谱细节，需全量更新才能逼近音乐编码器的水平，这也解释了冻结策略整体最弱的现象。原文将此归因于冻结参数缺乏音乐转录适配，但语义内容的确切驱动因素仍需进一步分析，不能据此断言目标决定一切。

### 边界、代价与复现前提，合成弦乐之外的未验证项

结论的前提是合成器生成的弦乐四重奏，受控音色与混响，曲目仅限海顿、莫扎特与贝多芬片段，未验证真实录音、其他乐器、人声与现代和声，也未做人工听测。符号、乐谱与 MIDI 三层指标均为客观编辑距离或成分得分，不能替代听感，缺人工听测的背离需在选型时留意。乐谱错误率改进保守，原文关于格式转换修正的推测未经实验证实，不宜视为定论。

代价与混杂在于编码器尺寸从 94.0 M 到 637 M 不等，结构分卷积加变换器与纯变换器等，预训练目标无法完全解耦。AF-Whisper 与 Qwen2-Audio 虽共享结构提供了相对可控对照，但整体比较仍需固定尺寸与结构的消融，原文已将该对照留待未来工作。实验未报告方差、置信区间与失效案例分布，除 Qwen2-Audio 全面落后与贝多芬分区最难外，未给出按样本合并与宏平均的差异细节，也未评测流式与实时条件。

工程选型上，全量微调为精度优先时的默认选择，低秩适配在音乐预训练下可大幅省参数而保持接近性能，适合资源受限时的折中。语音预训练的 Whisper 尽管领域错配仍具竞争力，说明大规模音频预训练的通用表征可跨域复用，但 Qwen2-Audio 的持续落后提示描述与多任务目标并非都利于转录，需按任务验证，不可一概而论。

复现前提是作者代码当前可用，已公开并完整覆盖安装、推理与微调，编码器经第三方库获取，数据经第三方仓库提及。所给材料未见附录，训练硬件、单条时延、实时率与显存均未披露，推理部署的前瞻、缓存与采样步数亦未说明，复现时只能按原文超参与划分重建，勿按惯例补温度等缺值。演示时建议对照卷积基线试听同一片段的谱面差异，不臆测听感优劣。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，仅说明部分编码器输入为原始波形，另一部分为对数梅尔频谱图，未给出帧率变化与特征维度，转录延迟与实时率亦未报告。
- **训练与评测数据**：Quartets 弦乐四重奏集合，含 38,051 个符号总谱，取自 Humdrum 仓库，为海顿、莫扎特与贝多芬的两把小提琴、中提琴与大提琴片段，音频由 FluidSynth 合成器合成，采用 \*\*kern 编码，去除标题与作曲家等非音乐元数据后词表为 3,718 个词元，另设 `<COC>` 与 `<COR>` 两个特殊词元，按乐曲划分训练集 24,351 个样本，验证集 6,089 个样本，测试集 7,611 个样本，测试集再细分为海顿 3,633 个样本，莫扎特 1,487 个样本，贝多芬 2,491 个样本。
- **算力与训练耗时**：原文未披露训练与推理所用处理器型号、数量、训练耗时与显存开销。
- **核心超参数与配置**：优化器为 Adam ，学习率为 0.0001 ，训练 500 个轮次，在验证集符号错误率上 25 个轮次早停并选取最低者，丢弃率为 10% ，教师强制时混入 20% 噪声词元，卷积基线含 15 个标准卷积层与 12 个深度可分离卷积层，核为 3 × 3 并用线性整流激活，解码器为 8 层变换器，每层 4 个注意力头并用线性整流激活，预训练编码器后接多层输出聚合机制。
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与单条时延，仅报告可训练参数量级与符号错误率的权衡。
- **开源产物与协议状态**：作者代码当前可用，已公开于 <https://github.com/ahidalgocenteno/a2s-pretrained> ，说明文档完整覆盖安装、推理与微调，六种编码器经第三方 HuggingFace Transformers 库获取并仅保留编码器部分，Humdrum 数据链接为第三方提及，不代表作者开源。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MERT 全量微调 SER 达 2.7% 较 CNN 基线 9.6% 降低 6.9 个百分点且 MV2H 达 95.8 超越基线 85.2，幅度可核对。

- 核心优势：FT/LoRA/Frozen 三策略直接消融覆盖音乐与非音乐编码器，量化 LoRA 至多两数量级参数减少对应的精度代价。

- 主要短板：MUSTER 列最优为语音 Whisper42.0% 而非 MERT42.3%，记谱域增益仅 1.3 个百分点且 Qwen2-Audio 三指标均劣于基线。

- 主要短板：结论仅限 FluidSynth 合成四重奏与三位古典作曲家，未验证真实录音跨编制噪声混响且无显著性检验与计算成本实测。

- 主要短板：聚合机制仅文字描述未说明权重结构维度与可训练性，采样率与解码器参数量等复现关键配置缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
