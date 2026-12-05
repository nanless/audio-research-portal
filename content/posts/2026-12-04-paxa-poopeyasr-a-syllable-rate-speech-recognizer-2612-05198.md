---
title: "Paxa PoopeyASR: A Syllable-Rate Speech Recognizer for Thai and English"
date: 2026-12-04
draft: false
tags: [语音识别, 知识蒸馏, 流式处理, 语音]
categories: [论文速递]
description: "针对泰语大模型微调更慢且更不准的问题，论文提出浅帧编码器放音节边界加深音节编码器每音节跑一次并跨速率蒸馏教师表示，以 50.5M 参数在公开基准取得加权 CER 13.33 与 CPU 161 倍实时，代价是指数多来自见过语料且流式与远场仍有差距。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05198"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "按音节花算力的小识别器如何同时更准更快"
paper_digest_original_title: "Paxa PoopeyASR: A Syllable-Rate Speech Recognizer for Thai and English"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05198v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05198v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05198v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对泰语大模型微调更慢且更不准的问题，论文提出浅帧编码器放音节边界加深音节编码器每音节跑一次并跨速率蒸馏教师表示，以 50.5M 参数在公开基准取得加权 CER 13.33 与 CPU 161 倍实时，代价是指数多来自见过语料且流式与远场仍有差距。"
paper_digest_reader_sections: [{"heading":"大模型更慢且更不准：泰语识别要回答的两个问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"按音节花算力：浅帧编码器加深音节编码器的完整流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边界从哪里来：音素头训练放边界与分类器推理复刻","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨速率蒸馏与三阶段优化：只对齐表示不对齐文本","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"六组泰语与速度实测：13.33 加权 CER 与 161 倍实时","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"速率与蒸馏的各自贡献：固定 12.5 Hz 与无蒸馏对照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、代价与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Pakorn Nathong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Phatrasek Jirabovonvisut"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chompakorn Chaksangchaichot"}]
paper_digest_abstract_sha256: "f410bcde87258fb81c2dd20a51016a1a1d41a2b3f37347a7893b0a71811d53c5"
paper_digest_sidecars: {"citation.bib":{"sha256":"8cbc54f68634aef486fbdfd36112d5c326a5a7ba3fa47d02cc10a1f13973a8a1","url":"/audio-research-portal/client/papers/2026-12-04/2612-05198/citation.bib"},"citation.json":{"sha256":"37f4e423fff10cfb490520c54556626e938235c4251babf5ffce9e50da5ff92f","url":"/audio-research-portal/client/papers/2026-12-04/2612-05198/citation.json"},"citation.ris":{"sha256":"9d31279125e44ff096c509b31b019bf8ce2456c0e9cc0db6b0229887cc7361ed","url":"/audio-research-portal/client/papers/2026-12-04/2612-05198/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a787bb0b74abf177ea0a6da1984e2afda6a2e5889ad4a3fe02c4eb3b9a6caebd","url":"/audio-research-portal/client/papers/2026-12-04/2612-05198/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2aaee68b0ba934b1c9aad3a338e2136914abe036b83339ab8bc43314fb522e6d"
paper_digest_api_reader_plan_sha256: "6d64260ddf909283ce06597108555875377e549d1045917cd034de8eb1daf721"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "83e801df2fd52f4727a09170693f16ccec13da702fb1ee3f2fc880335ac413f7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "6eca233b8bc89347061c17498e8719985a8890e7b04aadd37b5b9f94f3a2e225"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f8afa4849c58bcde49a4f964a2099ec9853936a80cc620dfaf11cb15dd5e5d1e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e68b75c0568397e59feed036b86a9a2b5c92a0caef7a5b61e104b7efb8fc95ec"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 按音节花算力的小识别器如何同时更准更快

> 英文题目：*[Paxa PoopeyASR: A Syllable-Rate Speech Recognizer for Thai and English](https://arxiv.org/abs/2612.05198v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Pakorn Nathong：机构信息未能在本次解析中与作者逐人可靠绑定
- Phatrasek Jirabovonvisut：机构信息未能在本次解析中与作者逐人可靠绑定
- Chompakorn Chaksangchaichot：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 泰语语音识别需要在只有几个 CPU 线程的条件下完成转写，输入为连续语音波形，输出为泰文与拉丁字符序列。公开泰语基准显示，0.6B 至 1.7B 参数的多语言微调模型并不比在泰语上训练的 114M 与 337M 参数 FastConformer 模型更准确，在 8 个 CPU 线程上转写 1 小时音频分别需要 1,075 至 6,266 秒与 48 秒。常规 Transformer 编码器成本由宽度、深度与运行速率决定，帧速率编码器每秒运行全深度 12.5 至 50 次。泰语音节约为 200 ms，由声母、元音、可选韵尾与声调组成且对应书写单元，英语音节可由音素序列规则标出，因而存在比帧更慢的自然处理单元。大型多语言编码器在约 4,000 万小时伪标注语音上预训练，约为本文 41,753 小时泰英语料的千倍，但在泰语上仍落后，提出如何省算力与如何向大模型学习的问题。

**核心思路与方法架构：** 与同尺寸 25 Hz 帧速率 CTC 识别器相比，本文增量是保留浅层帧编码器做音素识别与边界定位，将深层大编码器改为每音节运行一次并为每音节设置目标。1 秒音频对应 100 帧 × 128 维 100 Hz 对数梅尔特征，经 2 层步长卷积与 8 × 384 宽帧编码器得到 50 Hz 帧状态，音素 CTC 头在训练时按闭音节 token 划分边界，推理时由相邻帧状态上的小分类器复现边界。每个音节段内帧经注意力池化为 1 个向量并加入时长嵌入，10 × 512 宽音节编码器以约每秒 4.4 个向量的速率对序列建模，该编码器占 63% 参数但仅占 14% 计算量。字符解码器将每个音节向量扩展为多个位置并经 2 × 256 块以 CTC 写出泰文、拉丁字母、空格与撇号，同时给出每音节时间跨度。蒸馏阶段冻结 24 层 1,024 宽 Qwen3-ASR 音频编码器，学生从随机初始化出发，以线性头将帧状态映射至教师第 8 层与第 16 层、将音节向量映射至第 24 层在同段音频上的平均，前 20,000 小时训练音频使用蒸馏损失而全部文本均来自转写，半数步骤采用分块注意力使同一套权重支持整段与流式。

**关键实验与核心代价：** 在 6 组泰语公开测试的加权字符错误率（character error rate，CER）↓ 上，基准评分为整段模型 13.33，低于 337M 参数 VISAI OpenSpeech 的 13.48，而教师系统 Qwen3-ASR 1.7B 为 22.86 且其泰语微调为 19.32。模型每秒音频需 2.0 GFLOP，基准以发布 PyTorch 代码在 8 个 CPU 线程上测得 161 倍实时，高于同表次快的 33M 参数 Typhoon ASR Edge 的 151，自研 CPU 引擎在同等折算下 fp32 为 181 倍实时而 int8 权重为 394 倍实时且自评为 13.38。流式 640 ms 分块时基准评分为 13.84，低于开源流式模型中 VISAI OpenSpeech Streaming 的 14.74。消融显示，去掉蒸馏后指数相对上升 1.2%（95% 区间 0.8 至 1.5%），将音节编码器改为固定 12.5 Hz 后计算量从 2.0 增至 2.6 GFLOP 且指数相对上升 0.9%（95% 区间 0.6 至 1.3%），而同尺寸 25 Hz 帧速率 CTC 基线指数高出 13.0% 相对（95% 区间 12.5 至 13.4%）且本文少 39% 计算。直接优化错误率的 GRPO 使作者自评指数从 15.30 经 13.85 降至 13.38，但消融均为 20,000 小时单轮短程运行。

**适用边界与深读导览：** 结论依赖训练语料包含 6 组背后 5 个语料中 4 个语料的训练划分，覆盖 6 组中 5 组，仅 TVSpeech 为训练未见语料，且训练与测试片段最长为 30 s，部分数据专有而无法精确复现，作者同时维护基准且其中一位为最强基线作者。英语与语码混合在同一套权重下一次解码，整段英语词错误率（word error rate，WER）↓ 在 FLEURS English 上为 18.6，在 LibriSpeech test-clean 与 test-other 上为 10.4 与 19.8，含英文词的泰语行在各测试集上均差于全量行。欲深究边界划分公式、跨速率蒸馏损失与分块流式代价，可查阅下文方法概述和架构中公式含义与数据流，以及实验结果中主表、消融表与边界失效分析。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/paxalabs/paxa-poopeyasr-50m> — 链接可访问（HTTP 200）；含权重文件（.safetensors），受控访问（gated），许可证：cc-by-sa-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 大模型更慢且更不准：泰语识别要回答的两个问题

公开泰语基准把一个反常识现象摆在桌面上：把 0.6B 至 1.7B 参数的多语大模型微调到泰语，加权 CER （字符错误率）仍在 19.32 至 27.16 之间，反而落后于专门训练的 114M 参数换能器 16.61 与 337M 参数注意力模型 13.48 。速度差距更大，在 8 个 CPU 线程上转写 1 小时音频，前者需要 1,075 秒至 6,266 秒，后者只需 48 秒。论文要做的就是在这种背景下追问，小模型如何同时做到更准与更快。

输入是一段最长 30 秒的语音，输出是泰文与拉丁字符序列，外加每个音节的时间区间。泰语按基准的口语归一化后计算 CER ，6 个测试组按权重合成一个指数，会议近场一组独占 25.0% 权重。英语用 WER （词错误率）衡量，泰英混排用含英文词的 4,298 行计算 CER 。解码一律采用贪心搜索，不依赖波束或外部语言模型重新打分。

已有路线的瓶颈首先在速率上。Transformer 编码器开销由宽度、深度与运行速率共同决定，帧率编码器要把全部深度以每秒 12.5 次至 50 次跑满。Zipformer 把中间层降到固定低速率，连续积分发放与 CTC 压缩把速率降到输出记号速率，但深层网络仍然跟着帧走。只要深层跟着每帧走，增大宽度与深度就会直接推高每秒音频的计算量。

论文把速率锚定在语音自身的慢单元上。泰语音节由声母或复辅音、元音、可选韵尾与声调组成，时长约 200 ms ，书写上也是一个单位，英语则用音素序列上的规则标出音节边界。于是浅编码器在 50 Hz 上识别音素并放边界，深编码器每音节只跑一次，泰语中约每秒 4.4 次。第二个问题是知识来源：教师音频编码器见过约 40,000,000 小时伪标注语音，约为本工作 41,753 小时的上千倍，学生要只对齐其中间表示，全部文字都从转写文本学习。

### 按音节花算力：浅帧编码器加深音节编码器的完整流水线

与同尺寸帧率 CTC 相比，改动集中在深层跑在哪里。帧编码器保留 8 层 384 宽，以 50 Hz 运行以便逐帧放边界，深层 10 层 512 宽不再跟帧走，而是每个音节只跑一次。输入是 100 Hz 的 128 维对数梅尔特征，前端经两次步长卷积降到 50 Hz ，整机 50.5M 参数中深层独占 31.8M ，占比约 63% ，但只承担约 14% 计算。首次出现的 GFLOP （每秒音频 1000000000 次浮点运算）即按整段音频归一化的计算量，注意力分数未计入。

#### 1 秒音频的张量流

取 1 秒泰语音频为例，输入为 100 帧 128 维特征，经前端后变为 50 个帧状态。帧编码器输出 \(h_{1:T}\) ，其中 \(T = 50\) ，音素头在训练时逐帧给出最可能音素，边界分类器在推理时看相邻 2 帧状态决定是否截断。泰语平均每秒切出约 4.4 个音节段 \(S_{k} = (b_{k-1}, b_{k}]\) ，每段长度可变，长段含更多帧，短段可能只有几帧。

池化对段内帧做带可学习查询的注意力加权，再加一段时长嵌入，得到每段一个向量 \(u_{k}\) 。音节编码器在 \(u_{1:K}\) 上做全序列自注意力，输出 \(z_{k}\) ，其中 \(K \approx 4\) 。字符解码器把每个 \(z_{k}\) 展开为 \(n_{k} = 6 + 2 \lfloor |S_{k}| / 12 \rfloor\) 个位置，跑 2 层 256 宽变换器后用 CTC 写出泰文、拉丁字母、空格与撇号。长段展开更多位置以容纳字符，边界只决定算力花在哪里与字符挂在哪段，不限制词表。

\[\mathcal{L}=\mathcal{L}_{\text{chr}}+\mathcal{L}_{\text{ph}}+\mathcal{L}_{\text{syl}}+\mathbb{1}[\,h<20{,}000\,]\,\mathcal{L}_{\text{dist}},\]

这个总损失把 4 类监督加在一起，目标是让不同速率的表示同时可学。字符 CTC 学整句文字，音素 CTC 学帧级发音，音节级目标给每个音节计数、拼写与声韵调，蒸馏项把学生拉向教师表示。指示函数在已训练音频 \(h < 20,000\) 小时取 1 ，否则取 0 ，相当于前 20,000 小时开蒸馏、之后关闭。若 \(h\) 很大，蒸馏梯度直接为零，模型只靠转写损失继续优化；若把权重一直开着，学生会被教师持续牵引，难以完全适配目标语料。

#### 参数与计算如何分离

下表拆解各部件的运行速率、形状、参数量与每秒音频计算量，可以看到参数与计算的分离。

| Part | Runs at | Params | GFLOP |
| --- | --- | --- | --- |
| Frame encoder | 50 Hz | 14.2M | 1.42 |
| Syllable encoder | per syllable | 31.8M | 0.28 |
| Total |  | 50.5M | 2.0 |

深层虽占 63% 参数，整段推理仅需 0.28 GFLOP ，帧编码器则需 1.42 GFLOP ，占整机 2.0 GFLOP 的约 70% 。同样深层若以 12.5 Hz 跑需 0.79 GFLOP ，以 50 Hz 跑需 3.17 GFLOP ，按音节跑直接省去大部分开销。整机开销于是由必须跟帧走的浅层决定，加深音节编码器几乎不增加推理负担，这是音节速率的核心权衡。

### 边界从哪里来：音素头训练放边界与分类器推理复刻

音素头是架在帧状态上的 CTC 层，泰语与英语各用一套音素记号。每个音节都结束在一个闭合记号上，泰语为声调，英语为音节切分规则在音素序列上放置的记号。供训练用的发音词典前端只在训练出现，把文本转成音素目标。推理时不再跑音素头，改用一个看相邻 2 帧状态的小分类器复刻边界，音素头因此不计入推理参数表。

\[\mathcal{B}=\{\,t:\hat{\pi}_{t}\in\mathcal{C},\ \hat{\pi}_{t}\neq\hat{\pi}_{t+1}\,\}.\]

该式在降过空白对数几率偏置后的最可能序列上找切点，直觉是音节闭合且下一帧换音素才算结束。集合 \(\mathcal{C}\) 为全部闭合记号，\(\hat{\pi}_{t}\) 为第 \(t\) 帧预测。若某帧预测为闭合且与下一帧不同，就切一刀。若把偏置调得过大，空白被过度抑制，边界会偏多；若闭合集定义过窄，边界会漏检。漏检把两音节并入一段，解码只写出其中一个，代价高于多切，多切只产生写得很少的空段。训练每步都用当前音素头切段，再把转写中每个音节按最佳 CTC 路径首音素所在段对齐，一段可含零个、一个或两个音节，与推理条件一致。

池化之后每个音节都有自有目标：段内音节数、8,000 个常见泰语音节拼写中的第一与第二音节拼写，以及每音节的声母、元音、韵尾与声调，混排行的泰语音节保留这些目标，英文词靠音素与字符学习。流式时模型按 640 ms 分块读入，帧编码器看当前块加下一块并回看之前 12 块的存档状态，等状态稳定才定边界，音节文本在音频结束后 640 ms 至 1,280 ms 定稿。流式因音节编码器每步重读近期音节，每秒音频需 5.1 GFLOP ，高于整段的 2.0 GFLOP ，一半训练步骤用分块注意力，一套权重兼顾两种模式。

### 跨速率蒸馏与三阶段优化：只对齐表示不对齐文本

教师是 Qwen3-ASR-1.7B 音频编码器，24 层 1,024 宽，每 80 ms 输出一个向量，即 12.5 Hz ，训练时冻结。学生从随机初始化起步，不含教师权重。训练专用的线性蒸馏头把学生映射到教师：帧级两头把末层帧状态映射到教师第 8 层与第 16 层，每 4 个 50 Hz 帧平均成一个 12.5 Hz 向量；音节级一头把每个音节向量映射到教师第 24 层在同一音频区间上的平均。帧对帧、段对段，速率不同但区间对齐。

\[\mathcal{L}_{\text{dist}}=\sum_{\ell\in\{8,16\}}\sum_{j}d\big(W_{\ell}\bar{\mathbf{h}}_{j},\ \mathbf{t}^{(\ell)}_{j}\big)+\sum_{k}d\big(W_{24}\mathbf{z}_{k},\ \bar{\mathbf{t}}^{(24)}_{S_{k}}\big),\]

距离 \(d\) 为平均绝对差加余弦距离，\(D\) 为教师宽度 1,024 ，教师向量按维度归一化。绝对差约束幅度接近，余弦距离约束方向一致，两者相加避免只对准范数或只对准角度。若学生与教师完全同向同幅，损失为零；若方向相反，余弦项接近 2 ，梯度把学生往教师流形拉。蒸馏只在前 20,000 小时提供梯度，之后关闭，转写损失全程训练，教师文本从未使用，这与先学表示再学文字的自监督思路一致。

主阶段之后用更低学习率在精选子集上收尾，再用 GRPO 直接优化错误率：从模型自身 CTC 输出每段抽 8 个转写，以 1 减错误率为奖励，在段内归一化优势后更新。该阶段帧编码器固定，边界与时间区间保持不变。三阶段自测指数分别为 15.30 、13.85 与 13.38 ，与基准 13.33 趋势一致。发布时边界来自复刻音素头的小分类器。int8 模型对线性层做逐通道权重与逐行激活量化，激活尺度即时计算，边界分类器、卷积、注意力分数与归一化仍用 fp32 ，以保住边界精度。

### 六组泰语与速度实测：13.33 加权 CER 与 161 倍实时

评测用公开泰语基准的 6 个测试组：朗读、伊桑方言、电视访谈、网络视频、会议近场与远场，CER 经口语归一化后按权重合成指数，会议近场权重 25.0% ，远场 10.0% ，其余 4 组各 15.0% 或 17.5% 。训练数据含其中 4 个语料的训练划分，基准会对受影响集合打标，仅电视访谈语料完全未见，约 82.5% 指数来自见过语料的组。所有系统由维护方同一流程打分，解码为贪心。速度用每秒处理音频秒数衡量，在 NVIDIA V100 与 8 线程 Intel Core i9-12900K 上测吞吐，在 8 核 Intel Xeon Gold 5318Y 上测单段延迟，自测引擎按 Pathumma 速度换算到基准尺度。

#### 加权指数与分组表现

下表为精简后的主结果，保留发布模型、相邻规模与教师系统，完整 6 组与指数方向均为越低越好，原文完整 Table 2 的其余行本精简表未列出。

| System | Params | CER by test group ↓ FLEURS | CER by test group ↓ Isan | CER by test group ↓ TV | CER by test group ↓ GS2 | CER by test group ↓ Close | CER by test group ↓ Far | Index ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Paxa PoopeyASR | 50.5M | 7.3 | 5.5 | 5.3 | 10.3 | 16.6 | 45.5 | 13.33 |
| VISAI OpenSpeech | 337M | 6.6 | 4.8 | 4.7 | 9.5 | 19.9 | 43.1 | 13.48 |
| Pathumma FastConformer-RNNT L | 114M | 6.1 | 8.0 | 7.7 | 13.0 | 22.0 | 53.6 | 16.61 |
| Typhoon Qwen-ASR 1.7B-ctx | 1.7B | 6.3 | 20.5 | 6.0 | 11.4 | 24.3 | 61.9 | 19.32 |
| Typhoon ASR Edge | 33M | 8.6 | 17.4 | 8.3 | 13.4 | 30.2 | 73.8 | 22.60 |
| Qwen3-ASR 1.7B† | 1.7B | 6.5 | 27.4 | 10.1 | 12.0 | 26.3 | 73.2 | 22.86 |

整段模型以 50.5M 参数取得指数 13.33 ，低于 337M 参数 VISAI OpenSpeech 的 13.48 ，约为其参数的 15% 。分组上仅会议近场领先 16.6 对 19.9 ，其余 5 组均落后，远场 45.5 对 43.1 ，电视访谈 5.3 对 4.7 。流式为 13.84 ，仍低于所有开源流式。0.6B 至 1.55B 微调多在 19.32 以上，教师自身系统为 22.86 。三家托管中最优为 13.00 ，原文完整 Table 2 的托管行本精简表未列出。本表未报告人工听测，均为 CER 自动指标。

#### 吞吐、算力与延迟

下表对比每秒音频计算量与 V100 及 CPU 吞吐，箭头方向与主表一致，原文完整 Table 3 的其余大模型行本精简表未列出。

| Model | Params | GFLOP ↓ | V100 ↑ | CPU ↑ | Index ↓ |
| --- | --- | --- | --- | --- | --- |
| Paxa PoopeyASR | 50.5M | 2.0 | – | 161 | 13.33 |
| Paxa PoopeyASR, fp32 | 50.5M | 2.0 | 945 | 181 | 13.38 |
| Paxa PoopeyASR, int8 | 50.5M | 2.0 | – | 394 | 13.38 |
| Pathumma FastConformer-RNNT L | 114M | 3.0 | 404 | 75 | 16.61 |
| VISAI OpenSpeech (own server) | 337M | 8.0 | 240 | 27 | 13.48 |
| Typhoon ASR Edge | 33M | 0.8 | – | 151 | 22.60 |

发布代码在基准 8 线程 CPU 上以 161 倍实时居开源首位，接近的 33M 参数模型为 151 倍但指数 22.60 。自测引擎 fp32 为 181 倍，int8 为 394 倍，V100 批量 fp32 为 945 倍，fp16 达 1,667 倍。单段 10 秒延迟为 57 ms ，对 124 ms 与 433 ms 。算力上整段 2.0 GFLOP ，流式 5.1 GFLOP ，计入注意力后 2.8 对 3.3 。英语整段 WER 依次为 18.6 、10.4 、19.8 与 15.9 ，每分块中位 24 ms ，混排含英文行在 4 组上均差于全部行。

### 速率与蒸馏的各自贡献：固定 12.5 Hz 与无蒸馏对照

消融均只训蒸馏阶段的 20,000 小时，其余与全量一致，各为单次运行，区间为在测试段上成对自助的 95% 置信区间。GigaSpeech 2 按每段响亮与安静帧差的中位数切为干净与噪声两半，会议分近场与远场，以检验教师见过的多样音频是否在噪声下增益更大。下表为四行对照，方向越低越好。

| Model | Cleaner | Noisier | Close | Far | Index ↓ | GFLOP ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Paxa PoopeyASR | 10.8 | 18.7 | 25.6 | 57.8 | 19.7 | 2.0 |
| without distillation (RQ2) | 11.2 | 19.0 | 25.8 | 58.2 | 19.9 | 2.0 |
| syllable encoder at 12.5 Hz (RQ1) | 10.9 | 18.5 | 25.1 | 57.9 | 19.9 | 2.6 |
| Frame-rate CTC encoder, same size | 12.2 | 20.6 | 27.8 | 60.6 | 22.6 | 3.3 |

按音节跑相对固定 12.5 Hz 为 2.0 对 2.6 GFLOP ，指数相对低 0.9% ，区间为 0.6% 至 1.3% ，训练后三分之一每次评估开发集 CER 均更低。分组上朗读与广播、较干净一半与伊桑好 1.2% 至 8.9% ，远场与较噪声一半持平，仅近场差 1.6% 。相对同尺寸 25 Hz 帧率 CTC ，指数相对低 13.0% ，区间 12.5% 至 13.4% ，计算少 39% ，每组均好 4.7% 至 38% 。蒸馏单独贡献 1.2% ，区间 0.8% 至 1.5% ，故大部分增益来自音节结构与音素目标。

边界误差集中在会议上：除会议外泰语漏 0.8% 至 2.1% ，多切 2.1% 至 5.0% ，空段 2.1% 至 4.9% ，双音节段 0.7% 至 1.7% ；会议漏 4.3% ，多切 15.3% ，英语为 2.0% 与 4.1% ，含英文行与纯泰行基本相当。无边界误差段 CER 约为有误差段一半，但前者本身更易，该差距高估边界代价。未见词仅占词 0.12% ，多为 Nyiragongo 等外国名，CER 为 52.3 对 8.5 ，占字符 0.2% ，仅加 0.1 个点。发布分类器漏教师边界 0.13% 至 0.83% ，多切 0.59% 至 2.70% ，CER 相差 0.08 以内，偏置取 +1 。

### 结论成立的前提、代价与复现边界

加权指数中约 82.5% 来自训练语料覆盖的分组，仅电视访谈所用语料未进入训练，该分组上模型位居第二，落后于 VISAI OpenSpeech 。6 个分组权重并不平均，其中近场会议占 25.0% ，电视访谈与在线视频各占 17.5% ，朗读与伊桑方言各占 15.0% ，远场会议占 10.0% ，因此近场会议 16.6 对 19.9 的差距对总指数影响最大。远场会议字符错误率高达 45.5 ，虽权重仅为 10.0% ，仍是拉高总指数的重要来源，电视访谈作为唯一未见语料是检验泛化的关键窗口。

#### 训练收尾与边界落盘

主训练之后先以较低学习率在精选子集上收尾，再进入直接优化错误率的策略优化阶段。该阶段从模型自身连时分类输出中为每段抽取 8 个转写，以 1 减误差作为奖励，并在段内归一化优势，训练期间固定帧编码器以保持音节边界与时间跨度不变。推理时不再使用音素头，而是以相邻帧状态上的小型边界分类器复现其边界，线性层采用按通道权重缩放与按行实时计算激活缩放的 8 位量化，卷积与注意力分数及归一化保持单精度，蒸馏仅在前 20,000 小时开启，转写损失则贯穿全程。

评测执行上基准以同一流程为所有开源模型与领先托管系统打分，解码采用贪心搜索，模型间差异以测试段配对自举给出 95% 置信区间。速度以每秒处理音频秒数衡量，基准在 GPU 与 8 线程 CPU 上测吞吐，在 8 核服务器 CPU 上测单段延迟，自测按并排对比的 Pathumma 模型在基准与自测中的速度比换算到基准尺度。流式以 640 ms 分块读入，帧编码器结合前 12 块历史状态重读，文本在音频结束后 640 ms 至 1,280 ms 内定稿，同一套权重兼顾整段与流式。

#### 局限与选型权衡

部分训练数据来自专有来源，完整训练过程无法逐字重复，但已发布权重可复现基准分数。训练转写质量参差不齐，较差转写带来多少损失尚未测量。消融仅为 20,000 小时的缩短单次运行，区间只覆盖测试段重抽样，不覆盖训练随机性，原文指出后者可能与蒸馏增益相当。蒸馏按同等训练音频小时对比，同等耗时下无蒸馏可多处理近 1 倍音频。速度对比同时反映推理实现优劣，跨系统不能只读架构。作者参与维护基准，其中一位是 VISAI OpenSpeech 作者，存在利益关联，需结合原文所述评测脚本独立复核。训练与测试均为最长 30 秒片段，长录音尚未验证。

权重以单精度、半精度与 8 位量化 3 种精度在模型仓库提供，模型权重链接本次核验可达，原文将权重许可记为 CC BY-SA 4.0 ，原文另称提供推理实现但本次未验证该实现链接状态。原文描述该设计支持同时处理多段离线转写或多路实时流。若部署在少核 CPU 且以泰语为主，该按音节方案在每秒音频 2.0 GFLOP 计算量下给出最低开源指数。若远场会议占比极高或追求最强托管精度，仍需权衡远场 43.1 对 45.5 的分组差距与托管 13.00 的差异，流式需接受 13.84 与每秒音频 5.1 GFLOP 的代价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 100 Hz 的 128 维对数梅尔特征，前端两次步长卷积降至 50 Hz ，帧编码器 50 Hz ，教师 12.5 Hz ，音节约每秒 4.4 次，流式 640 ms 分块，文本定稿延迟 640 ms 至 1,280 ms ，整段 2.0 GFLOP ，流式 5.1 GFLOP ，计入注意力后 2.8 GFLOP
- **训练与评测数据**：41,753 小时泰英转写语音，含 GigaSpeech 2 、YODAS 、LOTUSDIS 、Typhoon Isan 与 FLEURS 泰语及 SPGISpeech 、GigaSpeech 与 People Speech 等英语，跨三阶段共 164,609 小时音频，评测为基准 6 组泰语加 FLEURS 英语与 LibriSpeech 与 VoxPopuli ，基准测试与开发段已剔除
- **算力与训练耗时**：单张 NVIDIA RTX 5090 训练，蒸馏使训练耗时为 1.9 倍，基准在 NVIDIA V100 与 8 线程 Intel Core i9-12900K 测吞吐，8 核 Intel Xeon Gold 5318Y 测单段延迟，自测在 8 核 Intel Core Ultra 9 285K 与 V100 对比
- **核心超参数与配置**：帧编码器 8 层 384 宽，音节编码器 10 层 512 宽，解码器 2 层 256 宽，蒸馏前 20,000 小时开后关，GRPO 每段抽 8 个转写，优化器与学习率等原文未披露
- **推理速度与部署开销**：整段 2.0 GFLOP ，基准 CPU 161 倍实时，自测引擎 fp32 为 181 倍 int8 为 394 倍，V100 批量 945 倍 fp16 达 1,667 倍，流式 5.1 GFLOP 约 50 倍实时，10 秒单段延迟 57 ms ，每分块中位 24 ms
- **开源产物与协议状态**：模型权重在模型仓库提供单精度、半精度与 8 位量化版本，模型权重链接本次核验可达，原文将权重许可记为 CC BY-SA 4.0，原文另称提供推理实现但本次未验证该实现链接状态
- **附录与补充材料要点**：附录说明名称源自工作室猫咪，给出 6 组测试集划分与权重，局限性详述数据重叠与单次消融与等小时对比及维护者关联，长录音与噪声转写代价未验证

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.05198v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：50.5M整段加权CER13.33低于337M VISAI OpenSpeech的13.48且发布代码161倍实时为开源最快。

- 核心优势：深音节编码器占63%参数仅占14%计算，以约每秒4.4向量运行实现尺寸与成本解耦。

- 核心优势：同尺寸25Hz CTC对照相对降低13.0%且少39%计算，蒸馏仅解释1.2%指向结构增益。

- 主要短板：6组中5组来自训练所用语料仅TVSpeech未见，且作者维护基准并为最强基线作者存在利益冲突。

- 主要短板：消融为20000小时单轮短程运行区间仅覆盖测试抽样，蒸馏按等音频小时而非等时间比较。

- 主要短板：部分训练数据专有无法精确重复，训练测试最长30s而长录音未测限制复现与泛化判断。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
