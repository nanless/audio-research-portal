---
title: "Where Does the Sound Go? Tracing Acoustic Information Loss in Audio-Conditioned LLMs"
date: 2026-12-01
draft: false
description: "本文针对音频语言模型只转写不细听的问题，在共享 Qwen3.5-4B 结构下对照五种编码器并逐阶段追踪可恢复性发现末层仍保留判别结构而多选题差距最高达 83 个百分点且仅微调输出投影字母行即可平均恢复 30 至 42 个百分点代价是结论限于小规模指令模型与多选题诊断且编码器座次非受控归因。"
tags: ["表示探测", "语音识别", "音频字幕生成", "语音情感识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "声音去哪了：音频语言模型声学信息丢失的阶段定位"
paper_digest_original_title: "Where Does the Sound Go? Tracing Acoustic Information Loss in Audio-Conditioned LLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.183"
paper_digest_workbench_source_sha256: "bc2dd503cd8eb05c8d184544c2803fa51c4400acc28a3037274eaa53846eb9aa"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.183/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.183.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对音频语言模型只转写不细听的问题，在共享 Qwen3.5-4B 结构下对照五种编码器并逐阶段追踪可恢复性发现末层仍保留判别结构而多选题差距最高达 83 个百分点且仅微调输出投影字母行即可平均恢复 30 至 42 个百分点代价是结论限于小规模指令模型与多选题诊断且编码器座次非受控归因。"
paper_digest_reader_sections: [{"heading":"只会转写不会细听：声学线索在音频语言模型中丢失","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五编码器共享语言模型对照与四阶段可恢复性追踪","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"探针与几何距离显示声学结构走完全程而未被抹除","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"换编码器仍排同一座次：重建类表示未改善情感与描述","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"只改输出投影字母行恢复数十点：读出失配的因果证据","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可复现边界与选型含义：小模型多选题诊断不能直接当部署配方","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Seoul National University"],"name":"Song-ha Jo"},{"affiliations":["KAIST"],"name":"Sehyun Lee"},{"affiliations":["NAVER Cloud"],"name":"Soyoon Kim"},{"affiliations":["KAIST"],"name":"Jaesik Choi"},{"affiliations":["NAVER Cloud"],"name":"Sanghyuk Choi"}]
paper_digest_abstract_sha256: "4106c64cf9392ee7d263fc0a41788db25f212e65a06dc07c102b8465826d826b"
paper_digest_sidecars: {"citation.bib":{"sha256":"e9f5a28eb2e6080ae34b759b03196d130bf4a425ba1c3945f7f6e6239d7b6b93","url":"/audio-research-portal/client/papers/2026-12-01/conference-3f5016d3e59797e96a3411ec/citation.bib"},"citation.json":{"sha256":"9a4efaa88eb0f588546a6d844cef0fde13071e864255868504c6858c29fbaba8","url":"/audio-research-portal/client/papers/2026-12-01/conference-3f5016d3e59797e96a3411ec/citation.json"},"citation.ris":{"sha256":"12762f7ab85507d581b4353393d02e34c412ddc6c22314b9a561d6baddbdad10","url":"/audio-research-portal/client/papers/2026-12-01/conference-3f5016d3e59797e96a3411ec/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"66c2458628ccebf75ceff5d68018bca738201383314d3338ce9bb805ba168a58","url":"/audio-research-portal/client/papers/2026-12-01/conference-3f5016d3e59797e96a3411ec/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.183"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.183"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.183"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.183/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.183.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "eda6b3640401c3cecfbc1f5345a431e2f1d3b4830ad4eacb416a50c6ae60faec"
paper_digest_api_reader_plan_sha256: "ce8e9ffeae68138a7d7cf77f84f56be0e5c9d45d8225d18a958ab383954b011b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c5105a229e27677956271f150f05b18f9d78e8a301851d1c90557ff6f4cb12c9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a2e15e3cfa739bf27cd66174f3c1cd4618decb07fc04b3608ff6dcf721aa6d72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0a286f3df0a2c1708c34b9a373c7970ae45ca9e25e6cbe13f1379f9f84a07451"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "493d82bdb7931193c7529535bd25c88929e8e3915a9635ea0fecaef3b86a4095"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 声音去哪了：音频语言模型声学信息丢失的阶段定位

> 英文题目：*Where Does the Sound Go? Tracing Acoustic Information Loss in Audio-Conditioned LLMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.183`
> DOI：`10.18653/v1/2026.findings-emnlp.183`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.183/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.183.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Song-ha Jo：Seoul National University
- Sehyun Lee：KAIST
- Soyoon Kim：NAVER Cloud
- Jaesik Choi：KAIST
- Sanghyuk Choi：NAVER Cloud

## 📌 核心摘要

**问题与瓶颈：** 音频条件语言模型把 16 kHz 至 48 kHz 采样的语音、环境声与音乐波形经音频编码器与对齐投影器送入大语言模型，再生成转写文本、情绪标签或声音描述。现有系统常被指只转写不倾听，即依赖词序列内容而低估韵律、情绪、说话人风格与非语音线索，主流怀疑指向语音识别监督的 Whisper 前端会在到达语言模型前丢弃副语言信息。该归因未经系统验证，重建类神经编解码器能否保留波形细节并改善下游行为，仍需在同一语言模型与训练流程下对照检验。

**核心思路与方法架构：** 本文增量不是提出新编码器，而是把编码器替换当作诊断性反事实，在共享 Qwen3.5-4B 链路下逐阶段追踪信息去向。以 1 秒语音为例，波形先经冻结编码器变为连续隐序列，再经 4 层因果 Transformer 投影器映射到 2560 维语言嵌入空间，拼接到音频占位处输入大语言模型，最后由输出投影矩阵经对数几率映射为选项字母。分析沿编码器、投影器与语言模型层 L0 至 L31 用相同目标做线性探针与说话人与文本几何比，并在冻结编码器、投影器与语言模型全栈条件下只更新对应选项字母的约 10k 至 26k 个标量，全程采用贪婪解码与统一分词及文本归一化以直击读出根因。

**关键实验与核心代价：** 在共享链路、贪婪解码且统一评测代码与文本归一化下，以 LibriSpeech 与 GigaSpeech 为评测设置的 WER（词错率，↓）对比中，最强可比基线 Whisper-Small 为 7.05，低于 Whisper-Tiny 的 8.84；在以 MELD 与无泄漏 IEMOCAP Session 5 为评测设置的 macro-F1（宏平均 F1，↑）对比中，Whisper-Small 为 0.462，高于 Whisper-Tiny 的 0.444，重建前端 EnCodec 则分别仅为 20.80 与 0.393，说明替换编码器并未缓解低估。在 15 个分类任务上，Whisper-Small 在 NSynth 的探针准确率（ACC（准确率），↑）为 97%，而多项选择问答仅为 14%，差距达 83 个百分点，最终层仍保持高探针精度。仅更新输出投影字母行平均恢复 30 至 42 个百分点，词汇限制基线平均仅变化 0.23 个百分点且字母发射率平均为 98.5%，低秩适配微调语言模型内部增益有限，诊断代价仅为 200 步全批量 Adam 对少量标量的冻结推理式更新，无需重训编码器与语言模型主体。

**适用边界与深读导览：** 结论仅在 4B 级指令模型、多项选择问答分类格式与受控说话人与文本配对几何条件下成立，未覆盖生成式转写与自由描述的读出行为，也未控制编码器容量与数据差异并纳入自监督编码器。深读可对照正文逐层探针与几何分析、音频效应与输出投影干预及附录对数几率透镜与跨语言模型验证，逐段核对探针上限与因果证据的分工。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只会转写不会细听：声学线索在音频语言模型中丢失

#### 背景与落差定位

音频条件语言模型采用编码器加投影器加语言模型的 3 段结构，冻结的音频编码器把波形映射为连续隐序列，可训练的投影器将其送入语言模型的词嵌入空间，预训练语言模型再自回归生成文本回答。本文主干统一采用 Qwen3.5-4B ，投影器为四层因果变换器解码器，隐层宽度为 512 ，注意力头数为 8 ，前馈宽度为 2048 ，输出映射到 2560 维，共享部分约 18M 参数，仅输入投影随编码器隐维度变化，各解码层采用前置归一化、门控激活与旋转位置编码，编码器全程冻结。

近期以 LISTEN 为代表的评测发现，这类模型更像转写而非细听，常常依赖词内容而忽视韵律、情感、说话风格与非语音属性。评测覆盖语音识别用 WER (词错率) 与 CER (字错率)、情感用准确率与宏平均 F1 值、声音描述用 BLEU (词重叠分数) 与 CIDEr (描述共识分数)，诊断另用 MCQA (多项选择问答) 统计候选字母排序首位准确率，解码全程采用贪心策略并共享评测代码、分词与归一化，统一模板与相同字母集有助于公平比较不同编码器。

评测套件横跨语音、情感与环境声 3 类，语音识别取 LibriSpeech 测试集干净子集与困难子集及 GigaSpeech 测试集，情感取 MELD 官方测试划分与无泄漏的 IEMOCAP 会话 5 ，后者按愤怒、开心、悲伤与中性 4 类过滤并把兴奋并入开心，最终剩余 1241 条。声音描述统一用同一英文提示要求描述所听内容，对 FSD50K 、 Clotho 、 AudioCaps 与 AudioSet 采用相同流程，以本体描述为多参考计算词重叠与描述共识分数，保证 4 组描述结果可比。

#### 编码器对照与逐阶段追踪

自然怀疑指向前端，此前有报道称转写监督表示在说话人与情感探针上弱于自监督替代。为检验该假设，本文把 Whisper-Tiny 与 Whisper-Small 同 EnCodec 、 DAC-VAE 与 WavTokenizer 置于同一语言模型结构下对比，前两者为转写监督变换器，后三者为重建类卷积或变分结构，重建类以波形重建为目标，理论上保留更多声学细节，但其训练数据、容量与帧率各不相同，座次仅作描述性比较而不直接等同于受控的能力排序。

5 种编码器覆盖两类训练目标，转写监督侧为变换器结构的 Whisper-Tiny 与 Whisper-Small ，重建侧为卷积或变分结构的 EnCodec 、 DAC-VAE 与 WavTokenizer 。前者仅保留编码器堆叠并丢弃文本解码器，后者仅取前向编码通路并略去解码器、残差量化、水印与输出投影。参数量与每秒词元数各不相同，采样率、跳长与隐维度亦有差异，训练时统一冻结并在线重采样到各自原生采样率，单条音频截断为 30 秒。

训练采用英语语音识别、环境声描述与情感识别的多任务混合，行级采样权重分别为 0.65 、 0.25 与 0.10 ，单条音频截断为 30 秒并重采样到各编码器原生采样率，样本以对话模板组织，投影输出替换占位符嵌入，目标仅对回答与结束符计算因果交叉熵，其余位置以忽略索引标记。训练分两个阶段，先只更新投影器实现音频与语言对接，再以低秩适配微调语言模型并继续更新投影器，峰值学习率分别为 0.0002 与 0.00002 ，其余优化设置保持一致。

投影器输入先经线性映射进入 512 维，再过四层解码器并映射到 2560 维，共享部分约 18M 参数，约占语言模型的 0.45% ，仅输入投影随编码器隐维度变化。语言模型仅扩展词表以加入音频起止与占位标记，变换器结构与预训练权重保持不变，音频条件经输入嵌入层拼接注入。训练目标为仅对回答与结束符计算的因果交叉熵，其余位置以忽略索引标记，分为只更新投影器的对接阶段与继续更新投影器并以低秩适配微调语言模型的微调阶段，峰值学习率分别为 0.0002 与 0.00002 。

逐阶段诊断在编码器、投影器、语言模型内部与输出投影 WU (输出投影矩阵) 四处设点，抽头覆盖编码器五处、投影器四处加输出以及 32 层语言模型的浅中深层，同一探针目标在各处独立拟合。线性探针刻画可恢复性，几何比值刻画判别结构保持情况，其中 \(r_{spk/txt}\) 为同文本异说话人距离与同说话人异文本距离之比，等于 1 时声学轴与语义轴平分秋色，低于 1 则为文本主导，全部观测值位于文本主导区间但远离坍缩，说明说话人身份在各阶段仍有保留。

若仅换编码器不能弥合差距，则需区分内容相关读出失效与一般格式偏置。音频效应比较有音频与纯文本两种条件下的排序首位准确率，纯文本条件不插入任何音频占位符而其余提示文字完全相同，任务间差距从接近 0 到 83 个百分点不等，且在同一模板、字母集与解码流程下高度依赖任务内容。关键在于即使末层隐状态仍含可分结构，输出投影也可能无法将其映射为正确字母，这种表示与读出的分离是本文的核心诊断线索。

### 五编码器共享语言模型对照与四阶段可恢复性追踪

为建立全局直觉建议先沿信息流方向阅读下图，从顶部语音、环境声与音乐输入经编码器、投影器、语言模型内部到输出投影再到下游任务，每个交界都标出可恢复还是丢失的探针问题，该视角把编码器替换与逐阶段追踪统一起来，有助于后文定位瓶颈究竟在前端还是读出环节。

[![原论文 Figure 1：Overview of our analysis. An audioconditioned LLM (ALM) processes the audio input through an…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-1.png)

*论文图 1：音频条件模型四阶段追踪示意：输入经编码器投影器语言模型内部与输出投影到达下游每处交界设可恢复性探针（原论文 Figure 1）。*

图中顶部输入栏并列语音、环境声与音乐图标，中部自上而下为音频编码器、投影器、语言模型内部与语言模型输出投影，每个黑色箭头旁以红色标注探针提问，底部下游性能并列语音识别上行与情感识别下行，图例区分组件块与信息流向该版式把四次抽取位置显式化使后文探针与几何分析都有明确落点。

五编码器分属两族转写监督为 Whisper-Small 88.15M 与 Whisper-Tiny 8.21M 均为 Transformer 每秒 50 帧，重建类为 EnCodec 7.43M 每秒 75 帧、 WavTokenizer 8.30M 每秒 40 帧、 DAC-VAE 27.55M 每秒 25 帧投影器为四层因果解码器隐维度 512 8 头前馈 2,048 输出 2,560 维总量约 18M 参数语言模型为 32 层 Qwen3.5-4B 另以 Ministral3-3B 验证泛化。

以 1 秒 Whisper-Tiny 16 kHz 输入为例 16,000 个采样点经步长 320 得到 50 帧 384 维序列经投影器变为等长 2,560 维拼入语言模型输入重建类帧率与维度相应变化训练样本经 ChatML 模板包裹音频占位符长度等于投影器输出长度下表列出 3 模态混合的行级采样权重与轮数范围是理解覆盖不均的前提。

| Modality | Hours | Rows | Prob. | Epochs @ 100k |
| --- | --- | --- | --- | --- |
| ASR (English) | 50.8k | 15.47M | 0.65 | 0.51–1.17 |
| Environmental sound | 4.31k | 691.8k | 0.25 | 4.41–10.1 |
| Emotion | 51 | 50.28k | 0.10 | 24.3–55.5 |
| Total | 55.1k | 16.22M | 1.00 | — |

对齐阶段只更新投影器并冻结编码器与语言模型微调阶段加入低秩适配并继续更新投影器训练共 100,000 步因果交叉熵只算回答与结束符系统与音频占位均标忽略推理为贪心解码束宽 1 不采样不接外部语言模型延迟与实时系数原文未披露后续干预均在此冻结边界下进行。

### 探针与几何距离显示声学结构走完全程而未被抹除

要判断信息是否被抹除需要在同一目标下比较各深度可恢复性本文在编码器取 E0 至 E4 、投影器取 P0 至 P3 与输出、语言模型取 L0 、 L8 、 L15 、 L23 与 L31 共十余处抽取表示分别拟合线性探针并辅以同文本异说话人与同说话人异文本的距离比与教师强制下的对数几率透镜下图展示六任务探针轨迹是定位丢失的核心证据。

[![原论文 Figure 2：Layer-wise probe accuracy across encoder (E0–E4), projector (P0–P3, Po), and LM (L0, L8, L15, L23…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-2.png)

*论文图 2：六任务逐阶段线性探针轨迹：编码器投影器与语言模型深层保持高可恢复性虚线为同编码器多选题准确率（原论文 Figure 2）。*

图中六宫格横轴均为编码器、投影器与语言模型阶段纵轴均为探针准确率 0 至 100% 五色分别对应五编码器同色虚线为同编码器多选题准确率除情感任务差距较小外其余五任务实线明显高于虚线重建类在编码器中段常从低位跃升经投影器后保持平稳并延续至 L31 其中口令数字任务 Whisper 系列全程接近 100% 而音乐任务探针高但虚线低。

探针诊断共用十五项任务下表摘出其中五项的样本量、类别数、平衡性、是否含语音、中位时长与随机猜测水平以便理解探针与多选题数值的难度背景情感与口令任务含语音环境声不含语音音乐任务时长从 0.7 秒到 30.1 秒不等随机基线从 10.0% 到 25.0% 不等。

| Task | N | Cls | Bal | Spch | Dur (s) | Chance |
| --- | --- | --- | --- | --- | --- | --- |
| CREMA-D | 264 | 6 | no | yes | 2.5 | 16.7% |
| IEMOCAP | 2,000 | 4 | yes | yes | 4.5 | 25.0% |
| SpeechCmds | 2,000 | 10 | yes | yes | 1.0 | 10.0% |
| AudioMNIST | 2,000 | 10 | yes | yes | 0.7 | 10.0% |
| VocalSound | 1,200 | 6 | yes | no | 4.2 | 16.7% |

几何分析在 IEMOCAP 会话 5 上控制文本与说话人重建类 DAC-VAE 在编码器输出处相对比值 0.978 经投影器与语言模型压缩至输出处 0.882 转写类 Whisper-Small 从 0.841 升至投影器后稳定在 0.897 附近全部取值低于 1 但远离坍缩区间对数几率透镜显示 LibriSpeech 上 Whisper-Tiny 顶层匹配从对齐阶段 0.873 到微调后 0.882 EnCodec 从 0.331 到 0.520 而 AudioCaps 各编码器均平坦原文完整 Table 3 本精简表未列出显示探针到多选题差距从 CREMA-D 接近零到 NSynth 达 83 个百分点且有个别任务多选题反超探针。

### 换编码器仍排同一座次：重建类表示未改善情感与描述

所有编码器共享同一 Qwen3.5-4B 、同一投影器结构与同一多任务混合与同一评测代码、分词与文本归一化，解码均为贪心束宽 1 不采样不接外部语言模型语音识别以 WER 越低越好情感以 macro-F1 越高越好描述以 CIDEr 越高越好下表为三任务族内平均的编码器对照未做人工听测方差区间原文未报告该公平性是解读座次的前提。

| Encoder | ASR WER ↓ | Emotion macro-F1 ↑ | Captioning CIDEr ↑ |
| --- | --- | --- | --- |
| Whisper-Small | 7.05 | 0.462 | 0.847 |
| Whisper-Tiny | 8.84 | 0.444 | 0.685 |
| EnCodec | 20.80 | 0.393 | 0.259 |
| WavTokenizer | 33.61 | 0.356 | 0.325 |
| DAC-VAE | 20.46 | 0.400 | 0.235 |

Whisper-Small 以 7.05 的 WER 、 0.462 的 macro-F1 与 0.847 的 CIDEr 在三族均为最好 Whisper-Tiny 以 8.84 、 0.444 与 0.685 居次三重建类语音识别在 20.46 至 33.61 之间情感在 0.356 至 0.400 之间描述在 0.235 至 0.325 之间即使最好编码器在情感与描述仍留大空间且编码器训练数据与结构不同故座次为描述性而非受控归因重建类并未带来预期的声学优势。

为看声学证据在预测时是否被使用本文比较有无音频的候选字母排序首位准确率差值下图热图按任务分行按编码器分列颜色越绿表示加音频提升越大越黄表示接近零或为负该设计控制提示模板字母集与解码流程使任务间差距可归于内容相关读出而非格式偏置。

[![原论文 Figure 5：Rank-delta heatmap of the audio effect: the increase in rank-1 letter accuracy (%) when audio is…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-6.png)

*论文图 6：有无音频的排序增益热图：语音任务普遍提升音乐任务接近零或为负且模式跨编码器一致（原论文 Figure 5）。*

图中情感行普遍深绿 IEMOCAP 多格提升 55 个百分点达 80 对 25 数字行 Whisper-Tiny 达 84 对 10 提升 74 个百分点而音乐行 NSynth 与 GTZAN 多为个位数零或负值如 9 对 11 减 2 个百分点该语音音乐分裂跨五编码器一致重建类并无优势且 DAC-VAE 在 UrbanSound8K 出现 7 对 10 减 3 个百分点表明失败不在前端一侧同时全表无人工听测仅以准确率与自动指标报告。

### 只改输出投影字母行恢复数十点：读出失配的因果证据

为检验内部改造能否弥合差距本文在冻结编码器并联训投影器基础上对语言模型加低秩适配秩 32 缩放 64 丢弃 0.05 作用于每块 7 个线性投影只清零低秩分支重测九项下游以分离低秩贡献下表为三编码器对齐与微调的族平均对照该对照把表示改进与读出对齐区分开来是判断瓶颈位置的关键。

| Encoder | ASR (WER ↓) align | ASR (WER ↓) FT | ASR (WER ↓) ∆ | Emotion (macro-F1 ↑) align | Emotion (macro-F1 ↑) FT | Emotion (macro-F1 ↑) ∆ | Captioning (CIDEr ↑) align | Captioning (CIDEr ↑) FT | Captioning (CIDEr ↑) ∆ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Whisper-Tiny | 8.84 | 6.06 | −2.78 | 0.444 | 0.431 | −0.013 | 0.685 | 0.476 | −0.209 |
| EnCodec | 20.80 | 10.65 | −10.15 | 0.393 | 0.402 | +0.009 | 0.259 | 0.408 | +0.149 |
| DAC-VAE | 20.46 | 16.60 | −3.86 | 0.400 | 0.382 | −0.018 | 0.235 | 0.344 | +0.109 |

Whisper-Tiny 对齐已强微调后语音识别从 8.84 到 6.06 改善 2.78 个百分点情感从 0.444 到 0.431 微降描述从 0.685 到 0.476 回落 0.209 EnCodec 从 20.80 到 10.65 大幅改善 10.15 个百分点描述从 0.259 到 0.408 提升 0.149 DAC-VAE 语音识别改善 3.86 个百分点描述提升 0.109 但情感微降且三者在 AudioCaps 与 Clotho 均无提升 FSD50K 为最清晰的潜力信号其变化方向随对齐起点高低翻转。

若信息已在末层而字母排序仍错则怀疑输出投影 WU 的字母行映射本文冻结全部参数只训练候选字母对应行以保存的末层换行隐状态为输入交叉熵训练下图为六任务平均前后对比该手术不学习新表示只修正从隐状态到字母的映射是读出假设的直接因果检验。

[![原论文 Figure 6：WU letter-row surgical recovery, averaged over the six analysis tasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d524a46b9c62/figure-5.png)

*论文图 5：仅微调输出投影字母行前后对比：六任务平均提升 30 至 42 个百分点参数量约 10 k 至 26 k（原论文 Figure 6）。*

图中每编码器左侧斜线柱为微调前右侧实心柱为微调后纵轴为多选题准确率 Whisper-Small 平均提升 40 个百分点、 EnCodec 提升 41 个百分点、 WavTokenizer 提升 42 个百分点、 DAC-VAE 与 Whisper-Tiny 各提升 30 个百分点参数仅每任务约 10 k 至 26 k 其中情感因读出已对齐恢复接近零其余五任务恢复 25 至 54 个百分点词汇限制对照仅平均提升 0.23 个百分点且候选字母发射率已达 98.5% 第二基座 Ministral3-3B 与提示模板扰动呈现同样规律。

### 可复现边界与选型含义：小模型多选题诊断不能直接当部署配方

#### 适用边界与未覆盖任务

结论依赖两个小规模指令调优基座，即 Qwen3.5-4B 与 Ministral3-3B，更大参数量与不同指令调优范式尚未验证。读出分析只覆盖 MCQA (多项选择问答) 格式分类，几何分析只覆盖无泄漏的 IEMOCAP 会话 5，生成式转写与自由描述尚未做同等定位，若要得到更完整的图景，仍需把同样的分阶段定位框架推广到语音识别与自由声音描述等生成任务。

跨编码器座次为端到端比较，未隔离容量与预训练差异，且未纳入自监督编码器与语义混合编解码器，因此不能把座次解读为编码器能力的受控排序，未来工作需补充 HuBERT、WavLM、wav2vec 2.0 以及 Mimi 与 SpeechTokenizer 等对照。探针只说明声学信息可恢复而不说明模型必然使用，故将其视为上界并以输出投影干预衔接证据与行为，字母行更新属于事后诊断而非部署方案，转化为训练方法仍需探索回答格式感知约束或标签方向正则。

多任务混合的行级采样权重为 0.65、0.25 与 0.10，3 路清单按行交错并以耗尽为停止策略，情感分支会循环多轮而语音分支尚未走完。以批量最小的配置计，约 12.2M 行对应语音约 0.51 轮、环境声约 4.41 轮、情感约 24.3 轮，其余配置消费量约翻倍。投影器为四层因果变换器解码器，隐层 512 维、8 头、馈送 2048 维并映射到 2560 维，共享部分约 18M 参数，仅输入线性层随编码器隐维变化。训练分两阶段，先只更新投影器做对齐，再以低秩适配微调语言模型并继续更新投影器，除峰值学习率外优化设置保持一致。

#### 读出干预的稳健性与设计启示

读出假设以手术式恢复直接验证，冻结编码器、投影器与语言模型内部，仅微调 WU 中对应候选字母的若干行，每任务仅触动约 10–26k 个标量，5 个编码器平均各恢复 30 到 42 个百分点。分任务看，情感任务因原本已大致对齐而恢复接近零，其余五项任务从低于 20% 的起点大幅回升，最大单项增益达 78 个百分点，且增益模式与分层解码透视曲线一一对应，说明损失不在表征内部而在字母映射。

词汇限制本身不足以解释恢复，原始解码、加词汇掩码与字母行微调 3 条件对比显示，仅加词汇掩码平均只改变 0.23 个百分点，模型向候选字母的发射率平均为 98.5% 且最低不低于 94%，掩码几乎冗余。仅更新字母行才能关闭差距，偏置校准恢复极少，全词表扩展亦无额外增益，说明失败是候选集内部的字母间排序错误，而非发出非字母词元。

分层解码透视在 5 个深度缓存助理换行处隐状态，经最终归一化与输出投影后限于候选字母读取排序首位准确率，编码器端探针区间作为灰带对照。语音任务曲线随深度爬升并在末层贴近有音频问答准确率，音乐与含噪环境任务则全程贴近随机猜测，即使编码器探针区间高出许多。音频效应呈现同样分裂，语音增益为 27 到 74 个百分点，音乐接近零或为负，且分裂在 5 个编码器间一致，指向字母映射而非前端。

第二基座复核更换为 Ministral3-3B 指令版，编码器、投影器与训练流程保持不变。以转写强弱差异明显的两款编码器为例，直接问答远低于末层探针，而仅更新字母行即可恢复到与探针约 1 个百分点以内。两款编码器均呈现同一缺口，说明瓶颈不随特定语言模型家族或下游强弱而消失，也为更大参数量与不同调优范式留下待验问题。

测量口径上，音频效应比较有音频与无音频占位两种条件，其余问题与选项文本完全相同，每任务取 200 个样本且 5 个编码器共用同一套提示，只在候选字母范围内取排序首位。字母行恢复以保存的 L31 助理换行处末位隐状态为输入，按 80/20 分层划分训练 200 步并以留出测试为准，其余词表行与解码接口保持原样，因而恢复值仍由模型自身输出通路产生，探针与行为得以在同一隐状态上衔接。

该干预对提示模板、选项顺序、字母映射与标签词替换保持稳健，恢复后准确率在各类变体下浮动约 1 个百分点内，即使把候选字母换成无碰撞的语义标签词，结论依然成立。拼写数字的任务属于预期例外，拼出后原本准确率已接近饱和，与转写预训练优势一致。低秩适配的增益则有限且随编码器而异，描述任务中基线最强的编码器甚至出现回退，而基线较弱的编码器在 FSD50K 上回收幅度最大，增益大小跟随各自起点之上的剩余空间而非统一的内部回路。

总体上该工作把声学低利用从编码器丢失重述为可定位的读出失配，在受控条件下证据已在表示中而限制在下游映射。有效设计源于诊断，先定位瓶颈阶段再直接靶向该阶段，区分未能编码与未能使用，有助于按阶段靶向设计而非一概归因于前端，对需要在语音情感、环境声与音乐上兼顾的研究具有直接的排查价值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Whisper 系列 16 kHz 步长 320 每秒 50 帧隐维度 384 或 768 EnCodec 24 kHz 每秒 75 帧隐维度 128 WavTokenizer 24 kHz 每秒 40 帧隐维度 512 DAC-VAE 48 kHz 每秒 25 帧隐维度 128 单条最长 30 秒在线重采样贪心解码原文未披露延迟与实时系数
- **训练与评测数据**：多任务混合含英语语音 50.8k 小时 15.47M 行权重 0.65 环境声音 4.31k 小时 691.8k 行权重 0.25 情感 51 小时 50.28k 行权重 0.10 共 55.1k 小时 16.22M 行评测用 LibriSpeech GigaSpeech MELD IEMOCAP 会话 5 FSD50K AudioSet AudioCaps Clotho 及十五项探针任务仅以官方划分评测
- **算力与训练耗时**：训练用 8 张 GPU 并行全局批量 16 或 32 共 100,000 步精度 bfloat16 显卡型号与耗时原文未披露推理硬件原文未披露
- **核心超参数与配置**：优化器 AdamW 峰值学习率对齐阶段 2×10−4 微调阶段 2×10−5 权重衰减 0.01 梯度裁剪 1.0 预热 1,000 步投影器隐维度 512 8 头前馈 2,048 输出 2,560 维约 18M 参数低秩适配秩 32 缩放 64 丢弃 0.05 作用于每块七个线性投影
- **推理速度与部署开销**：编码器参数 7.43M 至 88.15M 投影器约 18M 语言模型约 4B 输出投影手术每任务约 10 k 至 26 k 参数贪心解码束宽 1 不采样延迟吞吐显存与实时系数原文未披露
- **开源产物与协议状态**：原文未给出代码仓库链接未给出权重下载链接未给出可直接运行系统说明数据仅列出公开基准名称与混合比例本次未能确认公开状态不视为已开源需按附录自行复现
- **附录与补充材料要点**：附录给出每编码器采样率步长维度与检查点每基准详细结果低秩微调分编码器细节全任务对数几率透镜输出投影分任务恢复词汇限制对照第二基座模型验证与提示模板鲁棒性许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.183`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.183/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.183.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.183`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在共享链路与统一评测下对比5个编码器，Whisper仍全面领先，重建前端未带来补偿，阴性结果扎实。

- 核心优势：逐层探针与几何比显示最终层仍高可恢复而问答低达83个百分点差距，确立表征存在但未被使用的分离格局。

- 核心优势：冻结全栈仅更新字母行平均恢复30至42个百分点而词汇掩码仅0.23个百分点，因果对照严密。

- 主要短板：原文未报告置信区间与显著性检验，200样本音频效应子集与约160条WU拟合存在小样本过拟合风险。

- 主要短板：跨编码器排序为端到端比较而未控制容量与预训练差异，且未纳入自监督编码器，归因强度受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
