---
title: "ReplayBench: Can Audio Large Language Models Detect Speech Deepfakes and Replay Attacks?"
date: 2026-12-16
draft: false
tags: [语音伪造检测, 基准设计, 音频大模型, 语音]
categories: [论文速递]
description: "ReplayBench 用三层问答检验音频大语言模型对来源与呈现的独立与联合判断，任务专用监督微调大幅提升封闭与开放条件下的联合识别，但重播检测的跨语料代价更大且一致不代表正确。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20888"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "重播语音与合成语音如何被同一模型分别识破"
paper_digest_original_title: "ReplayBench: Can Audio Large Language Models Detect Speech Deepfakes and Replay Attacks?"
paper_digest_arxiv_version: 2
paper_digest_arxiv_versioned_id: "2612.20888v2"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20888v2"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20888v2.pdf"
paper_digest_version_manifest_sha256: "79fff53e0fd1f6028876ea48f66c7bf810ebbf2a9933712f9fa0a21dd899d505"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "ReplayBench 用三层问答检验音频大语言模型对来源与呈现的独立与联合判断，任务专用监督微调大幅提升封闭与开放条件下的联合识别，但重播检测的跨语料代价更大且一致不代表正确。"
paper_digest_reader_sections: [{"heading":"语音支付场景为何要求同时识破合成与重播","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一段音频、四组提问与三层评测如何组织","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"来源与呈现如何组合成四个联合类别","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结基座、专用适配器与打分口径如何配合","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"监督微调带来多大增益、跨语料代价是什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪些条件尚未验证、复现需要哪些前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Yuankun Xie"},{"affiliations":["Communication University of China, Beijing, China"],"name":"Xiaoxuan Guo"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Shaole Li"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Siqing Qin"},{"affiliations":["Beijing Institute of Technology, Beijing, China"],"name":"Xiaopeng Wang"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Kong Aik Lee"}]
paper_digest_abstract_sha256: "c3f43c8422626633b2a43c8f12b4e8d5828275fc5a873a0039d72f9d9842c302"
paper_digest_sidecars: {"citation.bib":{"sha256":"abe3c8ec5de59bd2dd73262c42d1b40ed2a8481e1d9a2c921b4ab38021087f58","url":"/audio-research-portal/client/papers/2026-12-16/2612-20888/citation.bib"},"citation.json":{"sha256":"b016ee2b5339495c8d285187a32f46c790c93b9d1e31e7c80328def1be3dfbe1","url":"/audio-research-portal/client/papers/2026-12-16/2612-20888/citation.json"},"citation.ris":{"sha256":"11e41d17097a147e5eacb28163ec652d17e46a44d90b8e636ddbe11dac07b58c","url":"/audio-research-portal/client/papers/2026-12-16/2612-20888/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"18132d38b047b113478d3470a907239a8f24dff6f705e491ef0c2461e5478bc4","url":"/audio-research-portal/client/papers/2026-12-16/2612-20888/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0edd027b99254c38aab3135e71143ec6bbda6d633ba9fe099baf085d40c52516"
paper_digest_api_reader_plan_sha256: "4291a500c9aa6a534fd6cbb5e8dbcb4eac79d83acecac68abee81c265ac767a1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5216c1658e9ecf974aa4d7909e6c545001fe6e247df4eaea1599893d76132d24"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "97d66c53bd22c3da7e775f6ce7697cb75c45ee1ab7c02f91e9916e700a69ec11"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "21cdb001e3183d9aaab27ffcc9f510a3e6dddc1394fd21d9370119cfc060393a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1a6f2dcb3962a43fc61b19680b39598f5aa6add295c15f80f06ed30ceb938dae"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 重播语音与合成语音如何被同一模型分别识破

> 英文题目：*[ReplayBench: Can Audio Large Language Models Detect Speech Deepfakes and Replay Attacks?](https://arxiv.org/abs/2612.20888v2)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yuankun Xie：The Hong Kong Polytechnic University, Hong Kong SAR, China
- Xiaoxuan Guo：Communication University of China, Beijing, China
- Shaole Li：The Hong Kong Polytechnic University, Hong Kong SAR, China
- Siqing Qin：The Hong Kong Polytechnic University, Hong Kong SAR, China
- Xiaopeng Wang：Beijing Institute of Technology, Beijing, China
- Kong Aik Lee：The Hong Kong Polytechnic University, Hong Kong SAR, China

## 📌 核心摘要

**问题与瓶颈：** 音频大语言模型（audio large language model, ALLM）指可同时理解语音内容与声学线索的大模型，本文考查其能否在对话中直接完成音频深度伪造检测（audio deepfake detection, ADD）与重放攻击检测（replay attack detection, RAD）。输入为 16 kHz 单声道波形加系统说明与任务提示，输出为单个大写字母，需区分的两个属性是来源是否为合成与呈现是否经过扬声器播放再录制。现有二元伪造判定存在根本盲区，重放深伪同时具有合成与重放两个判伪理由，模型仅凭合成线索即可判对而漏掉重放。物理重放会引入播放设备、录音话筒与房间混响的细微声学线索，还会掩盖合成痕迹，先前基于自监督学习（self-supervised learning, SSL）的检测器在重放后等错误率（equal error rate, EER, 越低越好 ↓）从 4.7% 升至 18.2%。

**核心思路与方法架构：** 与最接近的四类联合建模基线相比，本文的增量是保留直接真人、重放真人、直接深伪与重放深伪四类划分，改为三层多项选择式音频问答（question answering, QA）并固定选项以避免泄露各语料的类别先验。波形经平均声道与重采样后送入冻结基座，评测采用可使用完整音频的离线整段推理，任务专用低秩适配（low-rank adaptation, LoRA）仅更新少量参数，推理时在首个答案位置取对数几率最高的合法字母，无阈值比较，恰好相等时的处理原文未说明。L1 对来源、呈现与真实性分别做二元判断，L2 以单题四选一同时判定来源与呈现，L3 比较同一音频的 L1 答案与 L2 蕴含标签是否一致，从而暴露分离正确而联合错误或双双漏检重放的情形。

**关键实验与核心代价：** 在 EchoFake Open 的 L2 联合识别任务上，以参考类别平均的宏平均 F1（macro-F1, 越高越好 ↑）计，5 个 ALLM 零样本平均为 13.52%，任务专用监督微调（supervised fine-tuning, SFT）后平均为 69.33%，后者高于前者。在同一任务、划分与指标下，微调后 Step-Audio-2-mini 为 81.03%，高于 ReplayFactor 报告的 76.44%。在仅含重放深伪的 ReplayFake-CN 测试集上，同一 L2 指标下微调后 SALMONN-2 为 46.50%，高于 ReplayFactor 的 33.68%。代价同样明确，在 ReplayDF 的 L2 联合任务上 Kimi-Audio-7B 从零样本 43.34% 变为微调后 13.89%，后者低于前者，且微调后所有模型从 EchoFake Closed 到 Open 的呈现检测下降幅度大于来源检测。

**适用边界与深读导览：** 结论成立前提是固定四选项离线评测与 EchoFake 训练的任务专用适配器，未覆盖实时全双工对话的延迟约束与未见设备、房间与语距的全部组合，且二元伪造正确不代表重放识别正确。值得深读的线索是重放人类语音上分离判断与联合判断为何同步把重放判为直接呈现，以及合成痕迹如何在重放深伪中掩盖重放线索，一致性高而性能低的分离现象提示了评测需显式考核重放。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/google/gemma-4-12B-it> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/EchoFake/> → <https://huggingface.co/EchoFake/datasets> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音支付场景为何要求同时识破合成与重播

当用户通过语音发起支付等敏感请求时，语音助手需要在不打断对话的情况下确认是否是机主本人在现场说话。仅比对声纹是否匹配并不足够，因为合成语音与经过扬声器播放再录制的重播语音同样可能通过声纹比对。从轮流问答转向实时全双工对话后，系统需要在边说边听中完成核验，对时延更为敏感。如果负责对话的音频大语言模型能够直接承担伪造检测与重播检测，就可以省去部署与维护专用检测器的额外负担，同时保持对话的流畅性。实时全双工意味着系统可在说话的同时继续聆听，因此核验必须在对话流动中快速完成。

来源检测与呈现检测分别回答两个不同问题。来源检测判断语音是真人所说还是合成系统生成，呈现检测判断语音是直接呈现还是经过播放与重录。直接呈现指未经附加重播环节的呈现，重播指经扬声器播放再用录制设备录制，来源标签在重播前后保持不变。物理重播会引入播放设备、录制麦克风与房间混响带来的细微声学线索，也可能掩盖合成痕迹。原文引用已有工作指出，播放与重录曾使基于自监督学习的 W2V2-Dec AASIST 的 EER（等错误率）从 4.7% 到 18.2%，说明重播明显改变了检测难度，也说明合成线索与重播线索并不等价。

一段重播合成语音同时具有两个应判为欺骗的理由，识别出合成或识别出重播其中之一，都足以给出正确的欺骗判定。这种二分类正确会掩盖模型是否真正理解重播，因此需要把来源、呈现与真实性拆开独立提问，检验正确的欺骗判定是否同时伴随正确的来源判断与呈现判断。只有当模型在呈现提问上同样答对，才能认为它听出了重播，而不是仅凭合成线索蒙对重播片段。独立提问还能暴露模型在同一片段上理解分歧的位置，为后续联合判断与一致性比较提供对照。

此前针对音频大语言模型的伪造检测研究较多，而重播检测受到的关注较少。EchoFake 把英语人声录音与合成语音配对为直接与重播呈现，覆盖封闭与开放两种评测条件，ReplayFactor 则联合学习来源与呈现用于四分类检测，并引入中文重播合成语料。在未见过的录制条件下，模型是否对合成与重播具有同等泛化能力，仍是开放问题。ReplayBench 为此设计三层音频问答评测，分别检验独立二分类、联合四分类以及跨任务一致性，每个问题使用相同波形但提示不同且选项固定，为语音助手是否可以直接承担核验功能提供依据。

### 同一段音频、四组提问与三层评测如何组织

ReplayBench 对每个片段提出四个问题。L1 包含三个独立二分类，分别询问来源是真人还是合成、呈现是直接还是重播、整体是真实还是欺骗。L2 要求在单个四选一答案中同时给出来源与呈现。L3 把每个 L1 答案与由 L2 答案推导出的对应标签做比较，衡量分离判断与联合判断是否一致，即使两者同时错误也能暴露分歧。每个问题使用相同波形与系统指令但提示不同，独立作答且不提供历史答案与采集元数据，选项在各语料间保持固定。

为帮助入门读者一次看清流程，下图展示同一段音频如何对应四个问题框。顶部横条标明同一段音频与波形示意，中部四个问题框分别列出选项与正确字母，每框左侧为人物侧脸图标右侧为机器人图标并附字母气泡，下方长条说明一致性比较的三个维度，再下方列出受测模型，最底部从训练开发经两种评测方式指向四组测试集。阅读时可先对照问题框理解选项含义，再看底部走向理解零样本与任务专用监督微调共用哪些测试集，注意每个问题使用相同波形但提示不同。

![原论文 Figure 1：ReplayBench illustrated on a replayed human utterance.](/audio-research-portal/images/papers/2612.20888/figure-1-82d6f8d9fb10ed1e.png)

*论文图 1：同一段重播人声对应四个独立问题与三层比较，底部列出五款受测模型与两种训练设置共用的四组测试集（原论文 Figure 1）。*

该示例取一段重播人声，其正确联合标签为真人与重播组合，对应来源选真人、呈现选重播、真实性选欺骗、联合选第二项。L3 把三个独立答案分别与联合答案推导出的来源标签、呈现标签与真实性标签逐一核对。若联合误选为直接呈现的合成语音，则呈现维度会出现独立答案与推导标签不一致，从而揭示模型在同一片段上的理解分歧。零样本与任务专用监督微调共用四组测试集，其中中文测试集仅含重播合成语音，选项固定使缺失类别不会缩小选择空间，因此模型不能靠猜测类别分布取巧。

评测覆盖 Qwen2.5-Omni-3B、Step-Audio-2-mini、Kimi-Audio-7B、Gemma-4-12B-it 与 SALMONN-2 共 5 款模型。每款模型分别在零样本条件下直接作答，并在 EchoFake 上做任务专用监督微调后再次作答。所有测试保持选项固定，即使某些测试集缺失部分类别也不缩小选项范围，以避免向模型泄露该测试集会出现哪些类别。对于联合识别，还比较 6 个专用检测器，包括多组自监督编码器与分类器组合以及此前在开放集上表现领先的联合建模方法，比较时使用相同测试片段。

### 来源与呈现如何组合成四个联合类别

L1 的三组提问各有两个选项。来源提问在真人与合成之间二选一，呈现提问在直接与重播之间二选一，真实性提问在真实与欺骗之间二选一。只有直接呈现的真人语音属于真实，重播真人语音与两种呈现方式下的合成语音都属于欺骗。这种映射使模型不能仅凭合成线索就声称理解重播，必须在呈现提问上同样答对，真实标签仅占 4 种组合中的一种，欺骗判定因此需要来源与呈现共同支撑，单独答对真实性不足以证明听出重播。

L2 把来源与呈现合并为一个四选一问题。四个选项分别对应真人与直接组合、真人与重播组合、合成与直接组合、合成与重播组合。在重播合成语音上选择合成与直接组合意味着漏掉重播，选择真人与重播组合意味着漏掉合成。每段音频的四个问题使用相同波形与系统指令但提示不同，独立作答且不提供历史答案与采集元数据。固定选项的设计使缺失类别的测试集也不会缩小选择空间，避免泄露类别分布，模型始终要在完整选项中选择。

要理解四个联合类别在各划分中的覆盖情况，需要先看各语料的片段计数。下表列出训练、开发与各测试划分中四个联合类别的数量，每个片段在每个任务中出现一次，且仅 EchoFake 提供训练与开发数据，其余语料仅用于测试，有助于判断哪些测试条件属于未见过的说话人与设备组合。

| Corpus | Split | RD | RR | DD | DR | Total |
| --- | --- | --- | --- | --- | --- | --- |
| EchoFake | Train | 10,000 | 9,955 | 10,004 | 9,967 | 39,926 |
| EchoFake | Development | 1,000 | 987 | 996 | 990 | 3,973 |
| EchoFake | Closed | 1,500 | 1,498 | 1,500 | 1,493 | 5,991 |
| EchoFake | Open | 6,400 | 6,400 | 6,400 | 6,400 | 25,600 |
| ReplayDF | Test | 0 | 26,400 | 0 | 26,400 | 52,800 |
| ReplayFake-CN | Test | 0 | 0 | 0 | 104,959 | 104,959 |

EchoFake 封闭测试集与开放测试集覆盖全部 4 个类别，封闭测试集与训练共享 11 种文本转语音系统中的 6 种与 16 种重播配置中的部分配置，开放测试集引入未见过的说话人与其余 5 种系统及 4 种新重播配置。ReplayDF 测试集仅含重播人声与重播合成语音且数量均衡，ReplayFake-CN 测试集仅含重播合成语音。这种分布决定开放集与跨语料测试更侧重考验重播检测的泛化能力，也决定单类别任务的宏平均含义，缺失类别的测试仍保留全部选项。

中文测试集覆盖 21 种合成系统与 44 对播放录制设备组合，记录设备包括手机与智能眼镜。ReplayDF 覆盖 6 种语言与 109 对扬声器与麦克风组合，每种语言各提供 4,400 段重播人声与 4,400 段重播合成语音。开放测试集的新配置涉及不同设备、房间声学与新的录制距离，训练与开发划分不提供外部语料的适配样本，因此跨语料表现更能反映未见过录制条件的泛化水平，也更能检验来源与呈现是否同等泛化。

### 冻结基座、专用适配器与打分口径如何配合

以 1 秒音频为例说明端到端张量流。输入先平均双通道并重采样为 16 kHz 单声道，因此 1 秒对应 16,000 个采样点。Step-Audio-2-mini 与 Kimi-Audio-7B 的连续编码器分别按 25 s 与 30 s 分块处理并保留末尾不足一块的部分，不足 321 个采样点与不足 1,360 个采样点的短片段在右侧补齐。Gemma-4-12B-it 使用原生处理器，其余模型经音频与语言接口投影进入语言模型，帧率与中间维度等细节原文未披露，接口包含音频编码器内部投影，每层只计数一次。

训练时冻结基座权重，为每个问题单独训练一个低秩适配器。每个模型共训练 4 个适配器，对应来源、呈现、真实性与联合四个问题，5 个模型共 20 次独立运行。适配器同时作用于音频编码器、音频与语言接口及语言模型的线性层，Kimi-Audio-7B 的离散音频分词器保持冻结而连续语音编码器接受更新，Gemma-4-12B-it 因无独立音频编码器而适配音频嵌入与语言模型，注意力与前馈层均在适配范围内，全部 4 次运行使用相同冻结基座与相同 EchoFake 片段。

训练使用 AdamW，权重衰减为 0.1，峰值学习率为 \(10^{-5}\)，最大梯度范数为 1.0，线性预热与衰减且预热占 1% 即 16 步，有效批大小为 128，训练 5 个轮次，精度为 bfloat16，随机种子为 42，保留开发集准确率最高的轮次且取最早达到者。同一基座在零样本下直接作答，微调后按任务使用各自适配器作答，比较时使用相同波形与相同提示词。每轮后在完整开发集上评测该任务适配器，再把所选适配器复用于全部 4 组测试集。

评测计分口径决定宏平均的含义。下表列出每个测试集在来源、呈现、真实性与联合任务上计入宏平均的参考类别，所有答案选项在每个测试集上始终全部开放，即使缺失类别也不缩小选项，有助于判断单类别测试的得分含义。

| Test set | L1 Source | L1 Presentation | L1 Authenticity | L2 Joint |
| --- | --- | --- | --- | --- |
| EchoFake Closed and Open | Real, Deepfake | Direct, Replay | Bona fide, Spoof | RD, RR, DD, DR |
| ReplayDF | Real, Deepfake | Replay | Spoof | RR, DR |
| ReplayFake-CN | Deepfake | Replay | Spoof | DR |

在 EchoFake 封闭与开放测试集上，宏平均在全部参考类别上平均 F1，而在仅含单一类别的列上宏平均即等于该类别的 F1。ReplayDF 的呈现任务仅报告重播类别的 F1，ReplayFake-CN 的来源、呈现与真实性分别仅报告合成、重播与欺骗类别的 F1，跨测试集的平均值对封闭、开放与 ReplayDF 做等权平均，避免样本量大的测试集主导结论，联合任务还同时报告逐类 F1。

训练沿前向计算损失再反向更新适配器，只更新适配器参数，损失仅计算答案字母与轮次结束标记。推理时单次前向得到首个答案位置的对数几率并选择分值最高的合法字母，不做采样或解析自由文本，开发与测试采用相同选项集合，原文未披露温度取值。同一片段的分离答案与联合答案按音频编号配对后计算一致率，零样本比较同一基座的答案，微调后比较各任务专用适配器的答案。

### 监督微调带来多大增益、跨语料代价是什么

评测公平性首先取决于划分与指标口径。EchoFake 封闭测试集与训练共享部分合成系统与重播配置，开放测试集引入未见过的说话人与其余合成系统及新的设备、房间声学与录制距离。ReplayDF 覆盖 6 种语言与 109 对扬声器与麦克风组合，ReplayFake-CN 覆盖中文 21 种合成系统与 44 对播放录制设备组合。Qwen2.5-Omni-3B 按块处理音频以支持流式输入，评测统一使用转换为 16 kHz 单声道的完整片段。评测未安排人工听测，仅用分类指标衡量，也未报告方差与置信区间，解读时应注意离线指标与在线表现的距离。

#### 联合识别的平均增益与呈现检测的短板

为量化任务专用监督微调的整体效果，下表汇总五个模型在封闭与开放测试集上的平均联合宏平均 F1。零样本行对应直接作答，微调后行对应在 EchoFake 上训练适配器后的作答，同一数值紧跟对应设置，有助于一次看清封闭与开放条件下的增益幅度差异。表中数值均带百分号且与原文精度一致。

| 评估设置 | EchoFake Closed 平均联合宏平均 F1 | EchoFake Open 平均联合宏平均 F1 |
| --- | --- | --- |
| 零样本 | 13.92% | 13.52% |
| 任务专用监督微调后 | 94.75% | 69.33% |

微调后封闭测试集的平均联合宏平均 F1 从 13.92% 到 94.75%，开放测试集从 13.52% 到 69.33%。在开放测试集上，来源任务的平均宏平均 F1 从 35.05% 到 89.37%，呈现任务从 37.31% 到 77.85%，真实性任务从 39.89% 到 91.42%。从封闭到开放的平均下降在呈现任务上为 21.14 个百分点，在来源任务上为 6.05 个百分点，说明重播检测受未见过条件的影响更大，合成判断相对更稳定，每个微调模型都呈现同一方向的变化。

零样本时开放集来源最高未超 41%，呈现多在 33.33% 附近，对应平衡二分类常数预测的水平。四分类训练标签奖励二分类欺骗标签未明示的区分，例如区分合成与直接组合和合成与重播组合要求在合成已明显时仍识别重播。在仅含重播合成语音的中文测试集上，来源平均宏平均 F1 从 25.94% 到 87.43%，呈现平均宏平均 F1 从 40.72% 到 29.50%，呈现维度的回落值得单独审视，说明欺骗判定正确不等于听出重播。

微调后的 Step-Audio-2-mini 在来源上取得 99.18% 且在真实性上取得 100.00%，但在呈现上仅为 26.75%，表明仅凭合成线索即可支撑欺骗判定。SALMONN-2 在开放集与两个外部测试上取得最高的呈现宏平均 F1，原文认为其结合浅层声学特征与深层表示可能保留更多频谱变化与混响线索，有助于区分直接语音与重播语音的细微差异，而深层语义表示可能平滑掉这类通道痕迹。

#### 一致性高不等于判断正确与跨语料得失

跨任务一致性需要与正确率一起解读。在 EchoFake 开放测试集上，零样本 Step-Audio-2-mini 在每个维度上与其联合答案的一致率均超过 99%，但联合宏平均 F1 仅为 10.13%，其对直接呈现真人语音的 F1 为 39.81% 而其余类别至多为 0.65%，表现为偏好首个选项。由于首个选项在三个独立任务上分别对应真人、直接与真实，持续选择首项可保证一致率虚高。微调后该模型在每类上至少达到 68.37%，但呈现一致率从 99.30% 到 92.29%，正确率提升伴随虚假一致下降，说明一致性须结合正确率解读。

跨语料迁移并不均匀。Qwen2.5-Omni-3B、Step-Audio-2-mini 与 Gemma-4-12B-it 在 ReplayDF 上的联合宏平均 F1 有所提升，而 Kimi-Audio-7B 与 SALMONN-2 出现回落。在平衡的重播测试上始终预测重播人声可得 33.33% 宏平均，高于全部 5 个微调模型，该参照利用无直接语音的特点，而模型仍在四个选项中选择，因此数值高低不能直接等同于重播理解能力。Kimi 来源上升而呈现回落的反向变化，正好解释其跨语料联合得分的逆转。

在开放测试集上，Step-Audio-2-mini 从 10.13% 到 81.03%，超出 ReplayFactor 报告分值 4.59 个百分点，其中对重播人声的领先为 18.39 个百分点，几乎解释全部宏平均优势。在中文测试集上，SALMONN-2 的联合宏平均 F1 为 46.50%，超出 ReplayFactor 12.82 个百分点。在 ReplayDF 上，Qwen2.5-Omni-3B 在重播合成语音上为 46.20% 对比 40.32%，在重播人声上为 14.57% 对比 38.31%，ReplayFactor 仍保持更高的 ReplayDF 宏平均，跨语料第一名并未易主，微调模型仅在部分类别上实现超越。

### 哪些条件尚未验证、复现需要哪些前提

当前结论依赖特定假设。开放测试集虽引入未见过的说话人与合成系统及新的重播配置，但仍局限于已知语料的采集流程与文本分布。ReplayDF 仅含重播语音而缺失直接呈现语音，ReplayFake-CN 仅含重播合成语音，无法检验模型在缺失类别上是否会过度猜测。中文、英语与另 4 种语言的覆盖并不均衡，设备类型虽提及手机与智能眼镜，但距离、噪声与混响的组合仍未穷举。文本转语音系统的种类与回放配置的数量仍然有限，未见过组合的难度可能被低估，跨语料结论不宜外推到任意房间与任意设备。

部署条件尚未验证。原文未披露 RTF（实时率）、首包时延、显存占用与流式分块的前瞻窗口，单次前向选择最高对数几率字母的延迟在全双工对话中是否满足支付核验的时间要求，仍需实测。评测采用离线整段音频，平均通道与重采样等预处理与在线采集是否一致，以及连续编码器按 25 s 与 30 s 分块在短句上的行为，均未在真实通话链路中验证。在线噪声与混响条件的变化也未系统覆盖，实验室得分不能直接折算为线上误报与漏报，短句与长句的差异也需单独测量。

复现需要区分三件事。作者代码是否开源、权重是否提供下载、系统是否可直接运行，在所给材料中均未明确说明，仅提及第三方 Gemma-4-12B-it 模型页面与 EchoFake 数据集页面链接可达，第三方可达不代表作者已开源。复现训练需要 EchoFake 训练集 39,926 个片段与开发集 3,973 个片段，按秩 64 与缩放系数 16 等设置训练 20 个专用适配器，并按开发集准确率选择轮次，硬件型号与耗时原文未披露。附录给出的适配层数与所选轮次需要逐模型核对，随机种子与批大小也应保持一致，缺失的硬件信息使耗时难以预估。

工程选型上，不应仅看欺骗判定。合成线索可单独支撑欺骗判定，重播检测需要单独考核真人与合成两种来源。建议对照封闭与开放测试集的呈现任务变化，检查从封闭到开放的下降是否集中在重播维度，并用一致性分析暴露同错情况，例如分离与联合答案同时把重播判为直接。若要在语音助手中复用对话模型做核验，仍需补做人工听测、方差报告与在线延迟实测，再决定是否省去专用检测器。直接复用对话模型做安全核验仍需谨慎，需要在目标设备与真实房间中重新测量误报与漏报，不宜仅凭离线宏平均做上线决策。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部片段统一转换为 16 kHz 单声道，平均双通道后重采样。Step-Audio-2-mini 与 Kimi-Audio-7B 的连续编码器分别按 25 s 与 30 s 分块并保留末尾不足一块的部分，不足 321 个采样点与不足 1,360 个采样点的短片段分别按对应模型做右侧补齐，Gemma-4-12B-it 使用原生处理器，帧长与步长等细节原文未披露。
- **训练与评测数据**：仅 EchoFake 提供训练与开发数据，训练集 39,926 个片段，开发集 3,973 个片段，封闭测试集 5,991 个片段，开放测试集 25,600 个片段且每类 6,400 个。ReplayDF 测试集 52,800 个片段且每种语言各含 4,400 个重播人声与 4,400 个重播合成语音。ReplayFake-CN 测试集含 104,959 个重播合成语音，覆盖中文 21 种合成系统与 44 对播放录制设备组合。
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号与数量，也未披露整批训练耗时对应的硬件环境，仅说明 5 个模型各训练 4 个专用适配器共 20 次运行。
- **核心超参数与配置**：低秩适配秩为 64，缩放系数为 16，舍弃率为 0.05，优化器为 AdamW 且权重衰减为 0.1，峰值学习率为 \(10^{-5}\)，最大梯度范数为 1.0，线性预热与衰减且预热占 1% 即 16 步，有效批大小为 128，训练 5 个轮次，精度为 bfloat16，随机种子为 42，每个任务独立选择开发集准确率最高的轮次。
- **推理速度与部署开销**：原文未披露 RTF、时延、吞吐与显存等实测开销，仅说明评测时单次前向得到首个答案位置的对数几率并选择分值最高的合法字母，不做采样或自由文本解析。
- **开源产物与协议状态**：原文未说明作者代码是否开源与权重是否提供下载与系统是否可直接运行，仅在正文中提及第三方 Gemma-4-12B-it 模型页面与 EchoFake 数据集页面链接可达，第三方可达不代表作者已开源。
- **附录与补充材料要点**：所给材料包含附录要点，附录 A 给出系统提示与四个任务提示及按音频条件的标准答案映射，附录 B 给出 20 次运行的共享训练设置与各模型适配层数与可训练参数量及各任务所选轮次，附录 C 给出各划分的联合标签计数与各任务计入宏平均的参考类别。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.20888v2)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：三层问答将二元伪造拆为来源呈现与联合判定并固定选项避免泄露各语料类别先验，协议完整可核对。

- 核心优势：微调后 Step-Audio-2-mini 在 EchoFake Open 上 L2 为 81.03% 高于 ReplayFactor 的 76.44%，SALMONN-2 在 ReplayFake-CN 上 46.50% 高于 33.68%，但 ReplayDF 上 ReplayFactor 的 39.32% 仍高于任一微调 ALLM，未全面领先。

- 主要短板：ReplayDF 上 Kimi-Audio-7B 微调后由零样本 43.34% 降至 13.89%，且所有模型从 Closed 到 Open 呈现下降大于来源检测，跨语料迁移不均匀。

- 主要短板：动机强调实时全双工对话却无延迟吞吐与硬件实测，且每问题独立适配器与单模型兼顾对话目标存在差距，主张与验证脱节。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
