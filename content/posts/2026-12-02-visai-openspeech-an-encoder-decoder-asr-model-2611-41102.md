---
title: "VISAI OpenSpeech: An Encoder-Decoder ASR Model with Adjustable Inference Cost"
date: 2026-12-02
draft: false
tags: [语音识别, 多任务学习, CTC, 流式处理]
categories: [论文速递]
description: "为解决泰语无空格混读与直播转写在同一模型内难以兼顾精度与速度的问题，论文用 337M 参数的 FastConformer 编码器加 CTC 与注意力双头实现三挡可调解码，并在泰语上以 13.48% 加权 CER 接近商用首名的同时，用 637 xRT 的贪心 CTC 与 1,040 ms 前瞻流式保持可部署的吞吐，代价是远场会议仍高达 43.14% 且中英朗读落后。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41102"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单检查点三挡解码的可调开销泰英中语音识别"
paper_digest_original_title: "VISAI OpenSpeech: An Encoder-Decoder ASR Model with Adjustable Inference Cost"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41102v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41102v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41102v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"method","id":"method.ctc","label":"CTC"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "多任务学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "为解决泰语无空格混读与直播转写在同一模型内难以兼顾精度与速度的问题，论文用 337M 参数的 FastConformer 编码器加 CTC 与注意力双头实现三挡可调解码，并在泰语上以 13.48% 加权 CER 接近商用首名的同时，用 637 xRT 的贪心 CTC 与 1,040 ms 前瞻流式保持可部署的吞吐，代价是远场会议仍高达 43.14% 且中英朗读落后。"
paper_digest_reader_sections: [{"heading":"泰语无空格书写与混读直播需求为何超出已有开放模型能力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一编码器输出如何同时支撑贪心 CTC 与自回归解码","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"提示词旗标与分块等待机制如何控制输出形态与延迟","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"71,500 小时三语数据与两阶段训练如何分工冻结参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"离线三语精度在泰语接近商用而在中英落后意味着什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"前瞻延迟、吞吐与重复循环的代价如何量化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现选型前必须确认的六项边界与未验证条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["VISAI AI, Thailand"],"name":"Chompakorn Chaksangchaichot"}]
paper_digest_abstract_sha256: "4888fb782407b26cfa10bcea165a43113764ddd252fdb314b67a7b7a504eb614"
paper_digest_sidecars: {"citation.bib":{"sha256":"da2d45834289c2d9d2caf40e6f5b7e3b3e655473bfe1c0a12e2815dbd86d4158","url":"/audio-research-portal/client/papers/2026-12-02/2611-41102/citation.bib"},"citation.json":{"sha256":"64af7c2b0e1c8fd3f7f1ee7f0b1e6f913b57541e53cb5af32a869812f8cca695","url":"/audio-research-portal/client/papers/2026-12-02/2611-41102/citation.json"},"citation.ris":{"sha256":"80f137d05cf1718212313d1e1567efe93c8fc6caa9c4094b07050e4ca39eb9b6","url":"/audio-research-portal/client/papers/2026-12-02/2611-41102/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8c19634696348f4b3a939bf29e8e73b0ea8b6cc684765dcb5e4857284bd89620","url":"/audio-research-portal/client/papers/2026-12-02/2611-41102/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c514ff7a2def0c3e01e1746e38af2864140014fadad1a14fedf5771a25774a5a"
paper_digest_api_reader_plan_sha256: "b93c3b358623abcae364509f20dd1dca34092631a84196dc4841f49ac685d826"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0e161fd2ac1147dc42321df5ca738a316ecf45e4412cb3b22ef53d9195507626"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "dc89649b221549bc5b93cb756f86534acea19a1d8c02e3c530895f3456090d29"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9b834e96a26aa7ee704ff7a628cbf0ecab79c48a3fd4885bf353bd8234cbd09f"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5586ab13da1a26893100101834230c2427dec0421ab397e9e9a027e46f8c2832"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单检查点三挡解码的可调开销泰英中语音识别

> 英文题目：*[VISAI OpenSpeech: An Encoder-Decoder ASR Model with Adjustable Inference Cost](https://arxiv.org/abs/2611.41102v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[CTC](/audio-research-portal/papers/?concept=method.ctc)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.4/10 | 技术严谨 6.9/10 | 实验充分 7.7/10 | 清晰度 5.6/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Chompakorn Chaksangchaichot：VISAI AI, Thailand

## 📌 核心摘要

**问题与瓶颈：** 本文处理泰语、英语与中文自动语音识别 (automatic speech recognition, ASR) ，输入为 80 维对数梅尔特征，输出为对应语言文本，其中泰语按字符错误率 (character error rate, CER, 越低越好 ↓) 评测，英语按词错误率 (word error rate, WER, 越低越好 ↓) 评测。泰语书写不用空格分词，句内常出现泰英混用，数字、日期与单位的口语形式与书面形式不同，给转写带来额外困难。现有开源泰语方案多为 Whisper 微调，依赖自回归解码逐词生成，推理缓慢且只能转写完整话语，在噪声或长录音上易陷入重复循环。大规模多语言注意力编解码器虽精度较高，但参数量大且解码缓慢，而商用服务模型与训练数据均不公开，难以复用与部署。因此需要在开放权重条件下同时兼顾录制文件与直播音频，并能在服务时调节速度与精度。

**核心思路与方法架构：** 与最接近的联合连接主义时间分类 (connectionist temporal classification, CTC) 与注意力基线相比，本文的实质增量是让 247M 参数 FastConformer 编码器同时喂给 CTC 头与 6 层注意力解码器，使同一检查点在服务时按请求选择 Flash 、 Normal 或 Performance 而无需加载第二个模型。以 1 秒语音为例， 80 维对数梅尔特征按 25 ms 窗与 10 ms 跳得到约 100 帧，经 3 个步长为 2 的深度可分离卷积下采样 8 倍后变为约 12 帧，每帧覆盖 80 ms 。这组帧经过 18 个 Conformer 块处理，每个块按半步前馈、自注意力、核长为 9 的卷积、半步前馈与层归一化的顺序组织，模型维度为 768 ，注意力头数为 12 ，前馈改用内部维度为 2048 的 SwiGLU ，自注意力改用旋转位置嵌入并在点积前对查询与键按头归一化。编码输出一路进入单层线性 CTC 头，在 21254 个标签上逐帧独立预测，另一路进入解码器按提示生成文本，提示固定起始符、可选语言标签、任务符与 4 个标志，分别控制逆文本规范化、标点与大小写、 80 ms 网格时间戳与说话人轮替标记的开关。训练以 \(\mathcal{L}=0.3(\mathcal{L}_{CTC}+\alpha\mathcal{L}_{CR})+0.7\mathcal{L}_{CE}\) 联合优化，其中 \(\mathcal{L}_{CTC}\) 为 CTC 损失， \(\mathcal{L}_{CE}\) 为带 0.1 标签平滑的交叉熵损失， \(\mathcal{L}_{CR}\) 为两种 SpecAugment 视图帧后验之间的对称 KL 散度， \(\alpha\) 在前 2000 步内从 0 线性增至 0.2 。流式变体将自注意力限制在块内并缓存 70 帧共 5.6 秒左上下文，按 1 、 5 与 14 帧块分别对应 0 、 320 与 1040 ms 前视，解码器每块输出文本直到预测专用等待符，直播时按 CTC 无语音 640 ms 或音频达 30 秒切分新段，从而用无自回归的 CTC 分支从根因上避免重复循环。

**关键实验与核心代价：** 在 6 组泰语基准上， Performance 波束搜索的加权 CER 为 13.48% ，低于最佳开源模型 Pathumma FastConformer 的 16.61% ，高于最佳商用服务 MAI-Transcribe-2 的 13.00% ，同一基准上 Flash 贪心 CTC 为 15.23% ， Normal 贪心解码为 13.79% 。其中 Isan 方言组 Performance 为 4.79% ，低于该列所有对比系统， TV 脱口秀组为 4.67% ，高于 Paxa STT lite 的 4.57% ，远场会议组为 43.14% ，仍是主要误差来源。在 7 个英语集的平均 WER 上， Normal 为 7.53% ，低于 Whisper large-v3 的 7.95% ，高于 Parakeet TDT 0.6B v2 的 6.44% 与商用 Qwen-Audio 3.1 ASR Flash 的 5.65% ， Flash 为 9.36% 。在中文 AISHELL-1 、 WenetSpeech test_net 与 test_meeting 上， Normal 的 CER 分别为 4.90% 、 11.33% 与 7.10% ，均高于 Qwen-Audio 3.1 ASR Flash 的 1.34% 、 4.05% 与 2.59% ，中文仅占训练混合的 16% 。流式贪心 CTC 在 1040 ms 前视下泰语加权 CER 为 15.21% ，与离线 CTC 的 15.23% 基本持平，在 320 ms 与 0 ms 下分别升至 16.26% 与 20.50% ， 320 ms 流式解码器在直播会话中为 14.74% ，高于离线贪心解码的 13.79% 。推理代价上， 1 块 V100 GPU 饱和吞吐下 Flash 为 637 倍实时， Performance 为 241 倍实时， Normal 不低于 358 倍实时， Flash 的泰语 CER 为 15.23% ， Performance 为 13.48% ，前者误差更高但吞吐约为后者的 2.6 倍，论文未提供人工主观听测， ASR 以 CER 与 WER 为准，未使用 UTMOS 与 DNSMOS 等神经代理指标。关键消融是仅微调解码器的最终词偏好优化，将泰语贪心解码加权 CER 从 15.66% 变为 13.79% ，远场组从 55.07% 变为 44.16% ，近场组从 23.45% 变为 20.52% ，达到输出上限的 capped 输出从 40 个变为 3 个，环路输出从 134 个变为 60 个。

**适用边界与深读导览：** 上述结论成立前提是文本经 Whisper 英语规范器、中文繁简与数字规范及泰语基准规范器归一化后比较，且训练包含 FLEURS 、 Isan 、 GigaSpeech 2 、 LOTUSDIS 等评测集的训练划分，属域内评测，而商用服务训练数据未披露。未覆盖场景包括 3 m 至 10 m 远场会议、短于约 2 秒片段的空输出或语言混淆、泰语整数按基数词拼写导致的逆文本规范化异常，以及词表增强的准确率与误触发、 0 ms 前视与 fp16 引擎速度等均未测量。需深究损失权重与一致性约束推导可查阅下文方法概述和架构中的目标函数说明，需核对分系统与消融数字可查阅下文实验结果中的泰语表与偏好优化表。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/visai-ai/visai-openspeech-inference-server> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/collections/VISAI-AI/visai-open-speech> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 泰语无空格书写与混读直播需求为何超出已有开放模型能力

泰语书写在词与词之间不留空格，因此识别误差只能在字符层面统计，常用的 CER（字错误率）对插入与混读更为敏感。与英语相比，泰语口语经常在句内切换到英语，数字、日期与单位的口语读法又与书面写法不同，系统需要在同一句话内处理混语与书面化转换。这三点使泰语的建模与评测都比以空格分词、以 WER（词错误率）为主的英语更加困难，也要求训练文本同时覆盖口语与书面两种形态。

已有的开放泰语模型多为 Whisper 的微调版本，解码必须逐词自回归展开，推理速度较慢，且只能转写完整话语，难以用于直播。对较长或有噪声的录音，这类注意力解码器还可能陷入重复循环，直到达到词元上限。商用服务的误差更低，但模型与训练数据均未公开，研究者无法复现或在其上继续改进，开放社区缺少一个兼顾速度与精度的可运行选择。

论文把输入定义为 80 维对数梅尔特征，输出为字节与文本片段组成的词表，评测沿用公开测试集。泰语采用 6 组加权 CER，权重按朗读、方言、电视访谈、网络视频、近场会议与远场会议依次为 0.15、0.15、0.175、0.175、0.25 与 0.10。英语采用 7 个集合的平均 WER，中文采用 4 个集合的平均 CER，均经过各自的文本归一后统计，保证同一流程内的系统可以直接比较。

核心问题是在一个检查点内同时支持录制文件与实时音频，并允许服务方按请求调节推理开销。作者希望同一编码器输出既能走无需自回归的 CTC 贪心路径，也能走注意力解码器的贪心与束搜索路径，同时再训练一个分块流式变体，使前瞻延迟与精度可以在 0 ms、320 ms 与 1,040 ms 等挡位之间选择，而不必为每种开销单独加载模型。

### 同一编码器输出如何同时支撑贪心 CTC 与自回归解码

与最近的 FastConformer 基线相比，改动集中在编码器细节与双头共存。编码器保留 18 个块、768 维与 12 头的骨架，仍用 3 次步长 2 的深度可分离卷积实现 8 倍下采样，但前馈改用内部 2,048 维的 SwiGLU，自注意力改用旋转位置编码，并在点积前对查询与键做逐头归一化。247M 参数的编码器同时送入线性 CTC 头与 6 层注意力解码器，总量为 337M 参数，信号规格为 25 ms 窗、10 ms 跳的 80 维特征，每帧编码器输出覆盖 80 ms。

下图是全文的主干，建议沿左侧编码器自下而上阅读，再看右侧解码器的交叉注意力如何复用同一编码器输出，重点观察 CTC 分支与注意力分支的汇合点与各自的输出层。

[![原论文 Figure 2：VISAI OpenSpeech. A FastConformer encoder (left) feeds a CTC head and an attention decoder (right).](https://arxiv.org/html/2611.41102v1/arch.svg)](https://arxiv.org/html/2611.41102v1/arch.svg)

*论文图 2：左编码器右解码器双头结构，CTC 与注意力分支共用同一编码器输出（原论文 Figure 2）。*

图中左侧为 18 叠块的编码器，底部是 8 倍卷积下采样与 80 维对数梅尔输入，顶部经层归一化后分出两路，一路经线性层与 Softmax 输出 CTC 帧标签，另一路作为交叉注意力的键值进入右侧 6 层解码器。右侧自下而上为词元嵌入、带掩码自注意力、交叉注意力、前馈与绑定嵌入的输出层，分别对应 Flash 与 Normal、Performance 3 种用法。下表给出各部件的层数、宽度、头数与参数量，可与图中的堆叠次数对照。

| Component | Layers | Width | Heads | Params |
| --- | --- | --- | --- | --- |
| Encoder | 18 | 768 | 12 | 247M |
| CTC head | 1 | 768 |  | 16M |
| Decoder | 6 | 768 | 12 | 74M |
| Total |  |  |  | 337M |

表中编码器为 18 层 768 维 12 头共 247M 参数，CTC 头为单层线性 16M 参数，解码器为 6 层 768 维 12 头共 74M 参数，合计 337M 参数。以 1 秒样本为例，输入约为 100 帧 80 维特征，经 8 倍下采样后变为约 12 帧 768 维编码器输出，CTC 对每一帧预测 21,254 类中的一类，解码器则在 30 s 窗内最多自回归 448 个词元，长录音先在静音处切分为不超过 30 s 的窗口再分别处理，原文未披露采样率，此处按 10 ms 跳推算帧数。

### 提示词旗标与分块等待机制如何控制输出形态与延迟

两个头共享同一 SentencePiece 词表，共 21,885 项，含单独训练的泰语 6,008 项、中文 4,800 项、拉丁 10,149 项，以及 40 个通用符号与 888 个特殊、字节与时间戳词元。CTC 头的 21,254 个标签由空白、256 个字节词元与 20,997 个文本片段组成。注意力解码器为 6 层预归一化结构，前馈 3,072 维，输入输出嵌入绑定，并仿 Whisper 接受由起始符、可选语言标签、任务符与 4 组旗标组成的提示词，分别控制书面或口语形式、标点大小写、时间戳与说话人切换标记。

[![原论文 Figure 3：Decoder prompt format. The request fixes every prompt token.](https://arxiv.org/html/2611.41102v1/prompt.svg)](https://arxiv.org/html/2611.41102v1/prompt.svg)

*论文图 3：解码器提示词链与时间戳交错形态，语言标签省略时按听感转写（原论文 Figure 3）。*

图中上半为提示词链，语言标签 th、en 或 zh 可省略，省略时按听到的语种转写，时间戳词元仅在请求时与文本交错出现，步长为 80 ms，范围 0 s 至 30 s。下半对比了带时间戳与不带时间戳的输出形态，前者用起始与结束时间词元包裹文本，后者直接以结束符收尾。联合损失由 CTC 损失、一致性损失与交叉熵组成，权重分别为 0.3 与 0.7，一致性权重记为 \( \alpha \)，计算目标与符号含义如下式所示。

\[\mathcal{L}=0.3\,\bigl(\mathcal{L}_{\mathrm{CTC}}+\alpha\,\mathcal{L}_{\mathrm{CR}}\bigr)+0.7\,\mathcal{L}_{\mathrm{CE}},\]

该式把 0.3 分给 CTC 分支、0.7 分给注意力分支，体现对单调对齐与隐式语言模型的不同倚重。一致性项计算两次 SpecAugment 掩码下同一批次帧后验的对称 KL 散度，\( \alpha \) 在前 2,000 步内从 0 线性升至 0.2，避免早期噪声主导。当 \( \alpha \) 为 0 时退化为普通联合训练，取值过大则迫使两视图过度一致而压制区分性。CTC 与交叉熵均在两视图上平均并带 0.1 标签平滑，梯度同时回传编码器，而解码器只收交叉熵与后续微调损失，从而保留单编码器双头的解耦冻结边界。

推理时三挡共用同一编码器输出，Flash 为 CTC 贪心单遍无自回归因而不会循环，Normal 为解码器贪心每 30 s 窗至多 448 词元，Performance 为宽 4 束搜索加长度归一化。流式变体把自注意力限制在块内加 70 帧约 5.6 s 左缓存，1、5 与 14 帧块分别对应 0 ms、320 ms 与 1,040 ms 前瞻，同一模型兼容三挡。流式解码器每块后输出直到等待词元，服务端在 CTC 无话 640 ms 或满 30 s 时切段，词表增强用字节级自动机对 CTC 前缀束与离线解码器前 k 候选加分，流式解码器暂不支持。

### 71,500 小时三语数据与两阶段训练如何分工冻结参数

训练共 71,500 小时，其中泰语 28,492 小时、英语 31,436 小时、中文 11,582 小时，公开语料占 54,300 小时约 76%，自有数据占 17,200 小时。采样权重为泰语 0.40、英语 0.44 与中文 0.16，约 5% 窗口不含语音。去重去除约 1,100 小时完全或近似重复录音，去污染去除与测试集重叠的 65 小时英语、1.4 小时中文与 0.2 小时泰语。下表按来源列出各语种小时数，可对照最大来源与自有比例。

| Source | Thai | English | Chinese |
| --- | --- | --- | --- |
| GigaSpeech 2 [47] | 10,004 |  |  |
| YODAS v2 and v3 [19] | 1,967 | 20,627 | 297 |
| Other public corpora | 116 | 22 | 459 |
| In-house data | 16,405 | 708 | 121 |
| Total | 28,492 | 31,436 | 11,582 |

精简表保留了泰语最大的 GigaSpeech 2 的 10,004 小时、YODAS 的三语分布，以及其他公开与自有数据的汇总，原文完整 Table 2（本精简表未列出）还细分了 GigaSpeech、People’s Speech、WenetSpeech 等 10 余行。泰语自有 16,405 小时占比过半，英语以 YODAS 的 20,627 小时为主，中文以 WenetSpeech 的 9,785 小时为主。由于训练包含 FLEURS、Isan、GigaSpeech 2 等测试集的训练划分，相关结果应视为域内，商用服务的训练数据则未披露。

预训练从随机初始化起跑 361,735 步，在 4 张 A100 40 GB 上用 3.8 天约 363 GPU 小时完成，每步每卡每视图处理 387 s 填充音频。优化器为 AdamW，参数为 \( \beta_{1}=0.9 \)、\( \beta_{2}=0.99 \)、权重衰减 0.068，7,859 步热身至 5.0×10−4 峰值后在最后 20% 步数内按平方根衰减至零，窗口由 15 s 增至 30 s，混合精度为 bf16，丢弃率为 0.1，梯度裁剪取近期中位数的 2 倍。FTPO 在 1,803 个挖掘循环点上只微调解码器 1,000 步，编码器与 CTC 头冻结，损失为识别损失加权重 0.1 的偏好损失。

流式模型分两阶段由离线模型得到，第一阶段全参数分块微调 195,763 步约一遍数据，峰值学习率 1.24×10−4，前瞻按 320 ms 占 0.30 等 7 挡随机抽取。第二阶段冻结编码器与 CTC 头，只在 320 ms 前瞻下训练解码器 195,763 步，峰值 6.2×10−5，目标来自同掩码下 CTC 强制对齐，另加权重 0.25 的全上下文蒸馏。2 模型均导出为 ONNX，由基于 ONNX Runtime 的服务承载，录制音频按静音切窗跨请求组微批，直播经 WebSocket 缓存键值与卷积状态逐块返回部分与最终转写。

### 离线三语精度在泰语接近商用而在中英落后意味着什么

评测只用公开测试集，泰语经基准归一化按加权 CER 汇总，英语经 Whisper 归一化按 7 集平均 WER 汇总，中文经繁简与数字归一按平均 CER 汇总。所有泰语系统与 Chinda、Qwen 在英中文的服务版跑在同一流程，其余英中文基线为已发表结果，文本归一并不完全一致。训练包含多个人声测试集的训练划分故为域内，商用训练未披露。全文无人工听测，均为 CER 与 WER 等错误率，不涉及 MOS 类主观分或神经代理分，Qwen 在部分短片段返回错误按空输出计分。

#### 离线总览与泰语加权误差

下图汇总了离线三挡与主要对手的平均误差，左侧为泰语加权 CER，右侧上为英语 7 集平均 WER，右侧下为中文 3 集平均 CER，数值越低越好，建议先看泰语深色柱与商用灰柱的相对位置，再对比英中文的排序变化。图中泰语与部分英中文系统跑在同一流程，其余英中文基线来自已发表结果，归一方式并不完全一致，阅读时需留意跨源可比性的限度。

[![原论文 Figure 1：Thai weighted CER, English average word error rate (WER) and Chinese average CER (%) of our…](https://arxiv.org/html/2611.41102v1/fig1_thai.svg)](https://arxiv.org/html/2611.41102v1/fig1_thai.svg)

*论文图 1：离线三挡与对手的泰语、英语与中文平均误差对比，越低越好（原论文 Figure 1）。*

图中泰语栏中 MAI 以 13.00% 居首，本工作 Performance 以 13.48% 紧随，Normal 为 13.79%，Flash 为 15.23%，仍低于最强的开放 Pathumma 的 16.61%。英语栏中 Qwen 以 5.65% 最低，本工作 Normal 为 7.53%，Flash 为 9.36%。中文栏中 Qwen 以 2.66% 最低，本工作两挡在 7% 至 8% 区间。下表为泰语对比的精简，需结合权重理解远场会议的主导作用，原文完整 Table 3（本精简表未列出）还包含 9 个商用与 6 个开放系统的全部分组。

|  | System | Params | Index | FLEURS | Isan | TV | GigaSpeech 2 | Close | Far |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| API | MAI-Transcribe-2 | n/r | 13.00 | 3.94 | 13.12 | 5.24 | 8.60 | 16.22 | 39.69 |
| API | Paxa STT lite (preview) | n/r | 13.50 | 4.12 | 13.52 | 4.57 | 8.67 | 16.97 | 42.97 |
| Open | Pathumma FastConformer | 114M | 16.61 | 6.13 | 7.97 | 7.73 | 13.04 | 21.97 | 53.63 |
| Ours | Flash (CTC) | 337M | 15.23 | 7.36 | 5.69 | 6.21 | 10.83 | 21.74 | 48.49 |
| Ours | Normal | 337M | 13.79 | 6.66 | 4.84 | 4.77 | 9.64 | 20.52 | 44.16 |
| Ours | Performance | 337M | 13.48 | 6.62 | 4.79 | 4.67 | 9.51 | 19.88 | 43.14 |

精简表保留了前 2 名商用、最佳开放与本工作三挡，Performance 仅落后 MAI 0.48 个百分点，领先 Paxa 的 13.50%，Flash 以 15.23% 低于全部 7 个开放离线模型。分项看 Isan 以 4.79% 为全场最低，电视访谈 4.67% 仅次于 Paxa 的 4.57%，远场会议 43.14% 仍是主要误差源，Normal 到 Performance 的相对降幅为 2.2%。英语方面 Normal 以 7.53% 低于 Whisper large-v3 的 7.95%，但落后于 Parakeet 与 Canary，下表保留关键基线，原文完整 Table 4（本精简表未列出）还含涡轮版与商用服务的全部 7 列。

| System | Params | Avg | LS clean | LS other | AMI | Earnings-22 | GigaSpeech | SPGI | VoxPopuli |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Parakeet TDT 0.6B v2 [23] | 0.6B | 6.44 | 1.69 | 3.19 | 11.16 | 11.15 | 9.74 | 2.17 | 5.95 |
| Whisper large-v3 [29] | 1.55B | 7.95 | 2.01 | 3.91 | 15.95 | 11.29 | 10.02 | 2.94 | 9.54 |
| Qwen-Audio 3.1 ASR Flash (API) | n/r | 5.65 | 1.14 | 2.25 | 9.11 | 10.40 | 8.36 | 1.69 | 6.63 |
| Ours, Flash (CTC) | 0.34B | 9.36 | 4.70 | 9.04 | 11.15 | 14.96 | 11.40 | 4.97 | 9.27 |
| Ours, Normal | 0.34B | 7.53 | 3.42 | 7.11 | 10.24 | 12.02 | 10.44 | 2.44 | 7.06 |
| Ours, Performance | 0.34B | 7.47 | 3.34 | 6.87 | 10.21 | 12.07 | 10.45 | 2.42 | 6.95 |

英语精简表呈现出一致的档位关系，贪心解码已明显优于贪心 CTC，波束搜索仅再带来小幅下降，说明同一编码器输出下自回归解码承担了主要的语言建模增益。本工作在会议与自发语音上相对占优，在朗读集上则明显落后，反映出训练配比与数据域更偏向会话场景。商用服务与更大参数基线在朗读集上仍保持领先，表明容量与朗读数据的补充仍是短板，下文中文部分延续了这一数据占比不足的影响。

#### 英语会议优势与中文落后

精简表显示本工作在 AMI 会议语音上以 10.24% 明显优于 Whisper 的 15.95%，但在朗读集上以 3.42% 与 7.11% 落后于 Parakeet 的 1.69% 与 3.19%，Flash 与 Normal 平均相差 1.83 个百分点，差距最大在 Earnings-22 与 SPGISpeech。中文训练占比仅 16% 为三语最小，Normal 在 AISHELL-1 为 4.90%，在 WenetSpeech net 为 11.33%，落后于 Qwen、Paraformer 与 SenseVoice，下表为精简，原文完整 Table 5（本精简表未列出）还含 FLEURS 列与全部基线行。

| System | Params | AS-1 | WS net | WS mtg | FLEURS |
| --- | --- | --- | --- | --- | --- |
| Paraformer-zh [10] | 0.22B | 1.95 | 6.74 | 6.97 |  |
| SenseVoice-S [2] | 0.23B | 2.96 | 7.84 | 7.44 |  |
| Chinda ASR Pro v2 (API) | n/r | 5.08 | 8.63 | 14.17 | 8.45 |
| Qwen-Audio 3.1 ASR Flash (API) | n/r | 1.34 | 4.05 | 2.59 | 4.80 |
| Ours, Flash (CTC) | 0.34B | 4.91 | 11.39 | 7.48 | 10.64 |
| Ours, Normal | 0.34B | 4.90 | 11.33 | 7.10 | 10.31 |
| Ours, Performance | 0.34B | 4.62 | 10.61 | 6.83 | 10.01 |

中文精简表显示 Performance 在会议集上为 6.83%，与 Paraformer 的 6.97% 和 SenseVoice 的 7.44% 相当，但仍远高于 Qwen 的 2.59%，FLEURS 列缺已发表基线故跨源比较需谨慎。三语共同表明同一检查点在泰语上接近商用首名，在英语会议场景有优势，在朗读与中文上因数据占比与模型容量限制而落后，且所有结论都建立在归一文本与域内测试的前提上，未覆盖数字书面化与标点等提示词功能。

### 前瞻延迟、吞吐与重复循环的代价如何量化

#### 流式前瞻的精度损失

流式评测区分整段解码与真实直播，泰语全部系统跑在同一流程，商用为真实直播，其他开放为整段解码，英中文除 Qwen 直播外多为已发表结果。下图对比了不同前瞻下的加权误差，左侧为泰语，右侧上为英语，右侧下为中文，建议先看本工作 1,040 ms 与 320 ms 深色柱的落差，再看 0 ms 柱的陡增与对手浅色柱的位置。

[![原论文 Figure 4：Streaming results. Thai weighted CER, English average WER and Chinese average CER (%) of our…](https://arxiv.org/html/2611.41102v1/fig4_stream.svg)](https://arxiv.org/html/2611.41102v1/fig4_stream.svg)

*论文图 4：不同前瞻下流式变体与对手的泰语、英语与中文平均误差对比（原论文 Figure 4）。*

图中泰语流式解码器 320 ms 以 14.74% 为本工作流式方案中最低，CTC 1,040 ms 以 15.21% 持平离线，320 ms 为 16.26%，三者均低于 Soniox v6 的 17.16%，0 ms 跃升至 20.50%，高于 Soniox v6 但仍低于 OpenThai2.0 的 23.38%。英语与中文的流式损失更大，1,040 ms CTC 比离线高 0.78 与 1.03 个百分点。精度需结合吞吐理解，下表为 fp32 服务在 200 个平均 9.45 s 开发片段上的实测，原文完整 Table 7（本精简表未列出）包含单并发与饱和两档的完整列定义。

| Setup | CER | xRT, 1 client | p50 (s) | xRT, saturated | p95 (s) | xRT, 1 client | xRT, saturated |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Flash (CTC) | 15.23 | 212 | 0.04 | 637 | 1.96 | 61 | 64 |
| Normal (greedy decoding) | 13.79 | 79 | 0.12 | ≥358 | 3.61 | 28 | 35 |
| Performance (beam search) | 13.48 | 73 | 0.13 | 241 | 5.16 | 23 | 27 |

该表把三档解码放在同一编码器与同一组开发片段上并置比较，精度自上而下逐步走低而吞吐与延迟反向拉开，Flash 以最高饱和吞吐换取精度损失，中间一档追回大部分损失而仍保持高吞吐，束搜索仅换来小幅精度增益却付出明显吞吐代价，CPU 上的相对排序保持一致，单并发与饱和两档共同表明负载升高后相对关系并未反转，说明解码开销是主要瓶颈，具体数值权衡在下段展开。

#### 吞吐与重复循环的权衡

表中 V100 GPU 上 Flash 以 637 xRT（音频时长与实际耗时之比）达到 2.6 倍于 Performance 的 241 xRT 的饱和吞吐，单并发中位延迟分别为 0.04 s 与 0.13 s，95 分位在满载时为 1.96 s 与 5.16 s，代价是泰语 CER 高 1.75 个百分点。Normal 以不低于 358 xRT 追回 1.44 个百分点，束搜索再降 0.31 个百分点但损失至少 32% 吞吐。CPU 上三档单并发与饱和分别为 61 与 64、28 与 35、23 与 27 xRT。直播按 2 分钟泰语会话加倍加压，Flash 在两种前瞻下分别支撑 32 与 16 路，流式解码器在 V100 GPU 与 CPU 上分别支撑 16 与 8 路。下表为 FTPO 前后的循环计数，原文完整 Table 8（本精简表未列出）按近场与远场细分。

| Group | Utterances | Pre | Post | Pre | Post | Pre | Post | Pre | Post |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Non-meeting | 10,913 | 6.60 | 6.53 | 3 | 1 | 9 | 8 | 16 | 13 |
| Near-field mic | 16,548 | 23.45 | 20.52 | 12 | 2 | 13 | 2 | 44 | 28 |
| Far-field mic | 11,032 | 55.07 | 44.16 | 25 | 0 | 28 | 2 | 74 | 19 |
| All | 38,493 | 15.66 | 13.79 | 40 | 3 | 50 | 12 | 134 | 60 |

精简表覆盖 38,493 条泰语测试话语，贪心加权 CER 由 15.66% 降至 13.79%，远场由 55.07% 降至 44.16%，近场由 23.45% 降至 20.52%，封顶由 40 降至 3，失控由 50 降至 12，循环由 134 降至 60。几乎全部增益来自会议语音，非会议仅由 6.60% 变为 6.53%，其中 Isan 上升 0.26 个百分点，对照微调显示该上升来自额外训练而非 FTPO 本身。编码器与 CTC 头冻结故 Flash 保持 15.23% 不变，远场贪心解码由差于 CTC 转为优于 CTC。

负结果同样重要，开发集上第二轮 FTPO 用 577 个新挖掘对再训 1,000 步，远场循环由 9 降至 6，但加权 CER 由 16.97% 升至 17.35%，无 FTPO 对照升至 18.07% 且剩 38 个循环，说明额外训练损伤精度而 FTPO 仅部分对冲。流式解码器 320 ms 直播比离线贪心高 0.95 个百分点，英中文解码器差距为 1.59 与 1.49 个百分点，Qwen 在两语仍更优。所有代价均在给定硬件与开发集上测得，测试集、fp16 引擎与 0 ms 直播吞吐均未测。

### 复现选型前必须确认的六项边界与未验证条件

首要边界是重复仍未根除，FTPO 后 38,493 条中仍有 60 条含循环，其中 3 条触及词元上限，且未测量束搜索、流式解码器与英中文的循环率，Flash 因无自回归而是噪声与长录音更稳妥的选择。远场会议在距话筒 3 m 至 10 m 条件下三挡 CER 为 43.14% 至 48.49%，仍是全场最高，近场为 19.88% 至 21.74%，说明距离主导误差，选型时应对远场单独留出余量。

词表增强尚未量化对人名与罕见短语的提升、误触发率与速度开销，且流式解码器暂不支持，依赖增强的场景只能用离线两挡。推理开销仅在单张 V100 32 GB 与 8 核 Xeon Gold 5318Y 的 fp32 服务上测得，用 200 个开发片段而非测试集，每次只加载一挡并给定语种，未测 fp16 引擎、0 ms 前瞻直播与其他模型同硬件对比，跨硬件外推需重新压测。

提示词功能均未验证，评测用归一文本故不考核数字的书面或口语形式、标点大小写与 80 ms 网格时间戳精度，省略语言标签时的自动语种识别精度也未报告。短于约 2 s 的片段上贪心 CTC 可能返回空文本或他语字符，泰语逐位读出的数字如年份会被拼成基数词，导致书面化旗标行为与预期不符，作者表示将在下版修复，短语音产品需先做长度兜底。

复现需区分三件事，论文正文给出权重合集与推理服务两个地址，本次收到的第三方检查显示链接可达，但这只证明可达性，不等同于作者归属确认，使用时应以仓库内说明与许可为准。权重为 337M 离线与流式检查点，服务支持 CPU 与 CUDA 的 ONNX 运行、跨请求组批与 WebSocket 直播，原文无独立附录，复现时应固定归一脚本、束宽 4 与前瞻挡位，否则加权误差会有系统性偏移。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：80 维对数梅尔特征，25 ms 窗与 10 ms 跳，3 次 2 倍下采样共 8 倍，编码器帧 80 ms，30 s 窗至多 448 词元，流式块 1、5 与 14 帧对应 0 ms、320 ms 与 1,040 ms 前瞻，左缓存 70 帧约 5.6 s，原文未披露采样率与量化细节
- **训练与评测数据**：71,500 小时，泰语 28,492 小时英语 31,436 小时中文 11,582 小时，公开 54,300 小时自有 17,200 小时，采样权重 0.40、0.44 与 0.16，去重约 1,100 小时，去污染 65 小时英语等，评测用公开集，训练含部分测试集训练划分
- **算力与训练耗时**：预训练 4 张 A100 40 GB 用 3.8 天约 363 GPU 小时，流式第一阶段约 215 GPU 小时，推理在单张 V100 32 GB 与 8 核 Xeon Gold 5318Y 实测，原文未披露内存与功耗
- **核心超参数与配置**：AdamW，峰值 5.0×10−4，热身 7,859 步，权重衰减 0.068，丢弃率 0.1，标签平滑 0.1，损失权重 0.3 与 0.7，一致性权重 0 至 0.2，FTPO 权重 0.1 微调 1,000 步，流式峰值 1.24×10−4 与 6.2×10−5
- **推理速度与部署开销**：V100 上 Flash 637 xRT，Normal 不低于 358 xRT，Performance 241 xRT，CPU 上分别为 64、35 与 27 xRT 饱和，直播 Flash 支撑 32 与 16 路，流式解码器支撑 16 与 8 路，中位尾延迟 V100 不超过 0.040 s
- **开源产物与协议状态**：论文正文给出权重合集与推理服务两个地址，第三方检查显示链接可达，仅证明可达性，实际可用性与许可应以仓库说明为准，服务基于 ONNX Runtime 支持 CPU 与 CUDA 组批及 WebSocket 直播
- **附录与补充材料要点**：原文无独立附录，局限小节列出重复、远场、词表增强、开销、提示词与短片段六项边界，第二轮 FTPO 在开发集上循环由 9 降至 6 但加权 CER 由 16.97% 升至 17.35%，原文未披露证明与许可细节

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2611.41102v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：Performance加权CER13.48%低于最佳开源16.61%并逼近最佳商用13.00%，Isan组4.79%为该列最优且经同一管线核对。

- 核心优势：单检查点三档解码饱和吞吐637倍至241倍实时约2.6倍权衡，且1040ms流式CTC15.21%与离线15.23%基本持平。

- 核心优势：仅微调解码器的FTPO将泰语贪心加权CER从15.66%降至13.79%，远场从55.07%降至44.16%，环路从134个降至60个。

- 主要短板：英语中文仅2系统同管线其余为已发表不同规范结果可比性打折，且训练含多集训练划分属域内而商用数据未披露。

- 主要短板：中文表编号与正文引用不一致构成表文指代矛盾，依红线清晰度不得超过5.8。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
