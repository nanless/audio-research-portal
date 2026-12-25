---
title: "One Free Knob: Sampling Temperature as an Untested Axis in Speech Deepfake Detection"
date: 2026-12-24
draft: false
tags: [语音伪造检测, 数据集构建, 评测协议, 数据集]
categories: [论文速递]
description: "GenVariSpoof 在固定提示、文本与随机种子时只改变十种零样本克隆系统的采样温度，显示低温会让流匹配系统长鸣并使四个检测器在 E2-TTS 上明显失效、较高或混合温度训练又有利于同一说话人的跨域迁移，但结论仅由两位说话人和有限温度网格支持，且没有人工听测或实时部署证据。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35993"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "采样温度如何改变零样本语音克隆与伪造检测"
paper_digest_original_title: "One Free Knob: Sampling Temperature as an Untested Axis in Speech Deepfake Detection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35993v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35993v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35993v1.pdf"
paper_digest_version_manifest_sha256: "3ef4c36eb90a79eff663433b57f6c518177eb04e6072d74749aef81c6b3ef0b5"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "GenVariSpoof 在固定提示、文本与随机种子时只改变十种零样本克隆系统的采样温度，显示低温会让流匹配系统长鸣并使四个检测器在 E2-TTS 上明显失效、较高或混合温度训练又有利于同一说话人的跨域迁移，但结论仅由两位说话人和有限温度网格支持，且没有人工听测或实时部署证据。"
paper_digest_reader_sections: [{"heading":"开放采样温度为何绕过伪造语料的默认覆盖","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"GenVariSpoof 如何用同种子配对固定其余变量","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"无说话人提示时低温把流匹配输出压成驻波长鸣","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"低温会移动克隆声音，也会移动检测器表征，两者不总同步","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"野外录音提示下，高温携带信道，低温损害流匹配克隆","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"四个已发表检测器在低温 E2-TTS 上出现系统性失效","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练伪造语音的温度决定同说话人跨域迁移","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、工程选择与可复现状态","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Electrical and Computer Engineering, University of Michigan"],"name":"Surya Subramani"},{"affiliations":["Department of Electrical and Computer Engineering, University of Michigan"],"name":"Jaskirat Singh Sudan"},{"affiliations":["Department of Electrical and Computer Engineering, University of Michigan"],"name":"Hafiz Malik"}]
paper_digest_abstract_sha256: "331bd9c58f90e091898f2be30401397ccc5b4645d8e5a375de33d4b09ffbf65a"
paper_digest_sidecars: {"citation.bib":{"sha256":"792487d2c3acfeb54b0b4450b6308031e0c4b2a78855d804cdf9124321b1c8b3","url":"/audio-research-portal/client/papers/2026-12-24/2612-35993/citation.bib"},"citation.json":{"sha256":"c776ac45a76c22ce23e09afff5dd2db9984596cf1f3fbcc57b65c41f070731fa","url":"/audio-research-portal/client/papers/2026-12-24/2612-35993/citation.json"},"citation.ris":{"sha256":"661e504f5f388ac292f2b7ba10ec2b55d5dcc25b20fee16a6428f137989ee98a","url":"/audio-research-portal/client/papers/2026-12-24/2612-35993/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c2813904dbd76d969c7cbdd69f67dc672cfbc3bd0d9956e4a6ee8e98b930528f","url":"/audio-research-portal/client/papers/2026-12-24/2612-35993/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e3caf9a5e8bcedf63d7318f8cf724a983fc249290feb5095fa775cb9e83821f6"
paper_digest_api_reader_plan_sha256: "5b7fc337c75d78d9f7e2cb0bf4ceee7da93bae8ffa2d22668591a9d78fa51b05"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e1c760fb84530dafd6bcb06892965150a5b56b91a393c330fbee5d0336e82099"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9d8966d35d67cf77368c1e24b8737f1f52c551f1d5a9712b4a88c1788a9f0aba"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a2ab2a8c2d38aa50f0c938e72486480d039389d31cda15c9b3180c31ef2724b2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 采样温度如何改变零样本语音克隆与伪造检测

> 英文题目：*[One Free Knob: Sampling Temperature as an Untested Axis in Speech Deepfake Detection](https://arxiv.org/abs/2612.35993v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.4/10 | 技术严谨 7.6/10 | 实验充分 7.3/10 | 清晰度 7.4/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Surya Subramani：Department of Electrical and Computer Engineering, University of Michigan
- Jaskirat Singh Sudan：Department of Electrical and Computer Engineering, University of Michigan
- Hafiz Malik：Department of Electrical and Computer Engineering, University of Michigan

## 📌 核心摘要

**问题与瓶颈：** 零样本文本到语音（zero-shot TTS）可用数秒参考语音克隆音色，开放权重及部分网页演示把采样温度（\(\tau\)，控制推理随机性）直接暴露给使用者。现有防伪语料通常只在各系统公布的默认配置上采集伪造语音，而温度会改变词元模型的抽样分布、流匹配模型的初始噪声尺度，或风格与离散词元采样；因此检测评估是否只适用于某一种采样配置，此前没有被系统测量。作者还指出，极低温可把声学输出变成平稳嗡鸣，较高的温度则可能把野外提示录音的信道噪声带入克隆语音。

**核心思路与方法架构：** 核心洞察是把 \(\tau\) 当作唯一可免费改动且此前未被隔离的生成变量：固定说话人提示、文本与种子，使不同温度的输出差异不再混入内容、音色或采样随机性。先由 LJSpeech、Obama-YouTube 和 Obama-Audiobook 三种来源各取 6–12 s 提示语音，配以 40–240 字符无数字句子，让 10 个分属 4 个生成家族的开源零样本系统在共享随机种子下各跑 8 个温度设置，形成 178,495 条伪语音与 34,502 条真实语音的 GenVariSpoof；随机种子取自不包含 \(\tau\) 的 BLAKE2b 哈希，词元模型在按 \(\tau\) 缩放的对数几率上抽样，F5-TTS 与 E2-TTS 则按 \(\tau\) 缩放同一初始噪声，各家族之间不强行校准 \(\tau\)。生成后保留全部尝试并按 silent、runaway、incomplete、可听的顺序标记，再以 pyannote 分割首尾语音、外扩 20 ms 得到移除起始静音的裁切视图，两类音频统一为 16 kHz FLAC。检测分两路衔接：四个在 ASVspoof 2019 LA 上训练、沿用官方代码与检查点且评测时不再更新权重的检测器，对可听伪样本和 5,178 条真实测试录音做端到端等错误率（EER）对照；另一路从冻结的 XLS-R 表示训练浅层真假头，用 4,800 条伪语音和 4,800 条真实录音检验训练温度对野外同说话人迁移的影响。该链路把受控生成、声学裁切与冻结表示评测连成一体，以排除起始静音、生成失败和训练温度混合的干扰。

**关键实验与核心代价：** 在相同裁切视图、可听伪样本和 5,178 条真实测试录音下，E2-TTS 在 \(\tau=0.01\) 时使四个检测器的 EER 从默认的 12.2–25.5% 变为 62.1–88.4%，升幅为 47.0–62.9 个百分点；276 个非默认单元中有 153 个相对默认值显著上升，其中 84 个位于 \(\tau\le0.3\)，另有 66 个单元的 EER 高于 50%。结果并非单一方向：StyleTTS 2 在 \(\alpha=\beta=0.01\) 时四个检测器都更易识别，EER 比发布设置低 4.2–8.7 个百分点。迁移头用同一说话人的 4,800 条伪语音与 4,800 条真实录音训练后，训练温度 0.3、0.5、0.7、0.9 及全温度与默认值混合所得 EER 依次为 13.5%、13.8%、12.6%、11.0%、9.6%；原文提示每个单头 EER 约 \(\pm1.5\) 个百分点但未说明该范围的统计定义，因此 11.0% 与 9.6% 尚未分辨。可用性代价集中在极低温：CosyVoice 2 在 \(\tau\le0.3\) 时不可听比例为 96.5%，Spark-TTS 为 43.0%，E2-TTS 在 YouTube 提示、\(\tau=0.01\) 时有 17% 输出不可听。

**适用边界与深读导览：** 证据直接覆盖 2 名英语说话人、3 种录音来源、10 个开源零样本系统与 4 个 ASVspoof 2019 LA 检测器，不能直接外推到其他系统、语言或未测的检测器。不同家族中的 \(\tau\) 分别作用于对数几率、初始噪声、风格权重或离散词元温度，原文明确不将各旋钮互为校准；NISQA 与 DNSMOS（均为非侵入式语音质量预测指标）只是神经预测质量指标，未见人工主观听测。代码、清单、标签与 LJSpeech 衍生音频目前仅承诺未来公开，Obama 部分拟以研究许可发布。深读时应分别核对温度对声学结构、说话人保真度、野外提示信道及检测器表示的作用，并注意这些效应随生成家族、提示来源和训练温度而变化。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 开放采样温度为何绕过伪造语料的默认覆盖

零样本语音克隆系统只需几秒参考音频和文本，就能合成听似同一说话人的新句子；不少系统公开检查点与推理代码，并以网页演示形式提供。伪造语音检测语料通常覆盖多种生成器、语言、说话人和录音信道，再以生成器发布时的默认配置批量制造伪造样本。这样得到的语料能考察跨生成器和跨信道泛化，同时把“生成时怎样随机采样” 留作未单独控制的变量。

采样温度 \( \tau \) 是许多开放式系统暴露的一个推理参数。攻击者或普通演示用户无需训练数据、微调或自写模型代码，只需改变这个参数，就可能把伪造语音移到检测器训练分布之外。需要回答三点：它改变的是微弱音色纹理，还是整段语音的时序结构、说话人相似度和信道表现；这些变化是否改变已发表检测器的判定；以及是否影响判定头在未见系统上的迁移。

不同生成家族的 \( \tau \) 含义不同。自回归标记模型在采样前把输出层对数几率除以 \( \tau \)，低温让概率分布更尖锐、随机性更小，高温让分布更平坦；流匹配和扩散模型则把初始高斯噪声按 \( \tau \) 缩放，低温减少初始扰动，高温增加扰动。部分系统还把温度用于风格权重或内部离散扩散。\( \tau \) 无量纲，跨家族数值未校准，比较应在同一系统或同一家族内部进行；若比较两个系统的 \( \tau=1 \)，需要先确认两者旋钮的实际作用。

从 \( \tau \) 到检测结果是一条端到端链：温度先改变生成器的推理采样或初始噪声，再改变输出波形及其可听性、说话人特征和背景噪声，最后经统一重采样与切分送入检测器。旧语料只覆盖默认点，相当于只看这条链上的一个截面；此外，开头静音等捷径足以让检测器在没有学习语音真伪时获得很低的错误率，因此要把捷径控制、失败样本处理和温度扫描分开观察。

### GenVariSpoof 如何用同种子配对固定其余变量

#### 语料规模与受控设计

GenVariSpoof 含 178,495 段伪造语音与 34,502 段真实语音，来自 10 种零样本语音克隆系统、3 个真实语音来源和每个系统 8 个温度设置，共形成 79 个互不重复的“系统—温度” 条件。10 种系统覆盖四类：自回归标记模型 XTTS-v2、Fish-Speech 1.4、Zonos v0.1、Chatterbox、Spark-TTS，混合自回归加流匹配的 CosyVoice 2，流匹配的 F5-TTS、E2-TTS，以及扩散模型 StyleTTS 2、OmniVoice。它们的原始输出率为 16、24 或 44.1 kHz，发布默认温度并不相同，StyleTTS 2 的默认风格权重为一对 \( \alpha \)、\( \beta \) 值。

三个来源只含 2 位说话人，却提供 3 种录音情景：LJSpeech 是一位女性的朗读语音，采样率 22.05 kHz；Obama-YouTube 是公开访谈和演讲中的奥巴马，采样率 16 kHz；Obama-Audiobook 是同一位说话人的录音室有声书，采样率 22.05 kHz。同一说话人跨两个来源，使说话人身份与信道差异部分分离。每源共 35 个 6–12 s 且通过电平门限的音色提示，其中 25 个核心提示在训练、验证、测试各划分都使用，10 个探测提示只在测试出现；核心提示在三个划分分别配 12、5、8 句文本，文本长 40–240 个字符且不含数字，真实片段按每源 60/25/15 划分，同一句子不跨划分。

受控设计依循五点。只有 \( \tau \) 变化，其余推理参数固定；同一来源、提示、句子和系统下的所有温度共享 1 个随机种子；每条伪造语音朗读同一划分内一条真实录音的转写文本；生成失败也保留并打上对应标签；两类音频经过相同的重采样和静音裁切。随机种子由来源、提示、句子、系统的 BLAKE2b 哈希产生且不含 \( \tau \)，所以流匹配模型在每个温度复用同一初始噪声张量并只改缩放，自回归模型则共享随机数流但按不同温度采样。

#### 失败标签、裁切与一秒钟数据流

失败样本按顺序记为三类：检测到的语音少于 0.5 s 为静音，达到 30 s 生成上限为失控，裁切后的片段短于对应真实录音时长的 0.4 倍为不完整；其余才属于可听片段，检测结果只在可听伪造语音上报告。真实与伪造音频统一重采样为 16 kHz 的 FLAC 无损音频。原论文注意到 10 种系统中有 8 种以 0.1–0.5 s 的中位静音开头，单靠前导静音就可在 LJSpeech 上让其中 5 种系统在各温度都得到不高于 0.1% 的等错误率（EER）；因此还发布裁切版本，用 pyannote 分割模型找出首尾语音，再把两类音频都在首尾外侧裁去 20 ms。

取裁切后可听的一段 1 s 波形作为贯穿示例：在 16 kHz 下，它含 16,000 个采样点，形成长度 16,000 的一维序列；位深、通道布局以及检测器内部的帧长和张量维度均未披露，因此只能追踪到波形和各模型入口。生成阶段先按系统原始采样率产出可变长音频，再重采样到 16 kHz，随后定位首尾语音并向外裁 20 ms，再做失败判定，可听片段送入保持原样的检测器或客观质量评估器。检测器前端、帧移和中间特征宽度在原文未披露。

生成器保持冻结，实验是推理式生成：10 种克隆系统使用各生成器作者提供的检查点与代码执行推理；四个已发表检测器也不在 GenVariSpoof 上更新。只有后文的迁移判定头经过训练，使用冻结的时间平均 XLS-R 表征。语料生成是离线批处理，有 30 s 时长上限，流式分块、前瞻窗口、采样步数、实时率（RTF）、首字音频时延（TTFA）或显存开销均未报告；这里的温度变化发生在推理采样阶段和扩散或流匹配从缩放噪声向波形求解的走向上，检测器训练在后续单独进行，语料上不反向更新生成器。

### 无说话人提示时低温把流匹配输出压成驻波长鸣

#### 白噪声输入与温度网格

为把采样器本身从说话人音色和文本内容中分离，实验只给非自回归系统 5 s 高斯白噪声，其声压级为 −20 dBFS（均方根，RMS），这段提示没有转写，系统仍需合成同一条目标测试句。F5-TTS 与 E2-TTS 的温度缩放初始噪声，OmniVoice 的温度位于掩码离散扩散内部；三者都在每个网格温度用同一个种子运行。在这种无提示转写条件下，三者都触及 30 s 上限。

结果按家族分叉。F5-TTS 与 E2-TTS 在 \( \tau \le 0.5 \) 时产生近似平稳的谐波长鸣，按频率平均后的功率标准差仅 2.1–3.7 dB 与 1.3–2.2 dB；E2-TTS 在 0.7–2 kHz 频带的功率低至 −84 至 −81 dB，语音应有的中频结构基本缺失。到 \( \tau=0.7 \) 后，同一种子开始出现语音式的开合包络；到 \( \tau=0.99 \)，两个系统的标准差分别为 19.8 dB 与 15.4 dB，E2-TTS 的 0.7–2 kHz 频带升至 −57.5 dB。OmniVoice 在每个温度都复现提示白噪声，标准差仅 1.1–2.0 dB。

#### 一百个种子与频带统计

为检验单一种子是否稳定，E2-TTS 又用 100 个种子观察完整 30 s。当 \( \tau \le 0.3 \) 时中位标准差为 1.5 dB，300 段中仅 5 段高于 3 dB；当 \( \tau=0.5 \) 时种子分裂为 1.0–21.2 dB，且 100 段中 78 段高于 3 dB；到 \( \tau=0.7 \) 时最低也有 3.9 dB，均值 15.4–19.1 dB。这些结果说明流匹配采样器在缺少真实说话人条件时如何改变时频结构；适用范围限于所测三个非自回归系统与该白噪声条件。

E2-TTS 从上述白噪声提示生成的一条种子，在 7 个温度下的 2–4 s 窗口与 100 种子边际统计，呈现从平稳长鸣到有开合的语音样结构的转折；图中上方是单种子频谱，下方与侧边是多种子均值带，二者的样本数不同。

![原论文 Figure 2：One sentence cloned from 5 s of white noise with no transcript by E2-TTS (flow matching) at every…](/audio-research-portal/images/papers/2612.35993/figure-1-5e3a9a05607ed0ea.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 1：E2-TTS 从白噪声提示在 7 个温度下的线性频谱、频率边际与时间功率（原论文 Figure 2）。*

7 个温度面板的上半部分是线性频率时频谱，右侧窄图为按时间平均后的频率功率；下方曲线为 100 个种子先按频率平均再随时间变化的功率均值及 10–90% 带，黑虚线标出该面板的单个种子，灰线是其他温度。低温面板的横向条带平直且下方功率接近常数，高温面板出现明显时间起伏与宽带成分；这与正文给出的频带能量和标准差相符。图色条以满刻度分贝表示功率，颜色与响度或可懂度分属不同感知层面。

### 低温会移动克隆声音，也会移动检测器表征，两者不总同步

#### 三类余弦统计量

说话人身份实验固定一段 10.1 s 的 LJSpeech 提示和一条测试句，每个系统在每个温度用 100 个种子合成，且第 \(k\) 个种子跨温度共享。StyleTTS 2 在这里扫描风格权重 \( \alpha=\beta=\tau \)，默认值是 \( \alpha=0.3 \)、\( \beta=0.7 \)，因为它在语料中使用的另一温度旋钮不改变说话人身份。可听片段按语料规则裁切后送入 3 种表征：WeSpeaker ResNet34 的说话人嵌入，以及已发表检测器 Conformer-TCM 和 Nes2Net-X 内部 XLS-R 300M 最后一层的时间平均。

三项统计量分别刻画分布宽度、与提示的接近度和中心漂移：扩散度是同温度 100 个片段之间的平均两两余弦距离，越大表示同温度下声音越分散；相似度是片段与提示之间的平均余弦相似度，越高表示越接近提示；漂移是某温度平均嵌入与默认温度平均嵌入之间的余弦距离，越大表示越远，并用交换标签的零分布作对照。八个系统在 \( \tau=0.99 \) 的扩散度大于 \( \tau=0.01 \)，例如 XTTS-v2 从 0.015 到 0.093、Fish-Speech 1.4 从 0.095 到 0.170，仍低于 100 段真实录音的 0.193；Zonos v0.1 只在 0.094–0.116 间变化。自回归系统在 \( \tau=0.01 \) 的漂移不超过 XTTS-v2 的 0.030，说明低温主要改变抽样分散程度，说话人中心整体位移较小。

流匹配系统则连中心也移动：F5-TTS 与 E2-TTS 在 \( \tau=0.01 \) 的平均嵌入距默认点分别为 0.113 和 0.237，而交换标签零分布的第 95 百分位只有 0.005 和 0.012；E2-TTS 到提示的相似度从 0.857 降到 0.636。在 0.01 处，低温抑制初始噪声后，片段进入偏离目标的嵌入区域，与“越冷越像说话人” 的直觉相反。

#### 默认区域之外的片段

接着把“离开默认区域” 定义为比 95% 的默认片段更远离默认中心，并分别在 3 种表征里统计。\( \tau=0.01 \) 时，E2-TTS 在 Conformer-TCM 表征中 100%、在 Nes2Net-X 中 90%、在说话人嵌入中 100% 的片段离开默认区域；F5-TTS 在说话人嵌入中 100% 离开，但在两个检测器表征中均为 0%；Fish-Speech 1.4 在说话人嵌入中为 0%，在两个检测器表征中却分别有 23% 和 43% 离开。

3 种表征给出不同的越界比例，说明声音偏离目标与检测器内部表示改变是两个不同层面。F5-TTS 的低温片段在说话人嵌入中全部移出默认区域，在两种检测器表征中却仍处在默认区域内；Fish-Speech 1.4 的说话人中心基本不动，却有一部分片段在检测器表征中移出。E2-TTS 则在说话人嵌入和检测器表征中都大量越界。后续端到端检测实验将检验这些分布外变化是否转化为可测的识别性能损失。

### 野外录音提示下，高温携带信道，低温损害流匹配克隆

#### 配对评分与客观代理

用奥巴马测试划分把信道效应放大：35 段 YouTube 提示与 35 段有声书提示各配 8 句、只用 1 个种子，跨 10 个系统和各温度共得到 39,799 段可听输出。每段输出和对应提示都在 16 kHz 下用 NISQA 与 DNSMOS 评分，二者量程为 1–5 且分数越高越好，其中 NISQA 的噪声维度分数越高表示越干净，DNSMOS 这里看背景声学噪声分 BAK。分析以“输出减自己的提示” 为单位，并在同提示同句子的配对内比较 \( \tau=0.99 \) 减 \( \tau=0.01 \) 的变化；区间是跨提示的 95% 自助法区间。这些分数均为神经客观预测指标，人工听测证据另行考察。

#### 默认输出与升温方向

YouTube 提示的 NISQA 噪声分数为 2.68，有声书提示为 4.62，前者明显更脏。默认温度下，从 YouTube 提示出发，8 种系统的输出比其提示干净 0.41–1.37 个 NISQA 分数点，10 个系统的 DNSMOS BAK 都提高；从有声书提示出发，每种系统与自身提示的差都在 0.25 以内。至少在这个同说话人跨信道设计里，默认克隆会把野外录音洗得更干净，使伪造片段可能比同信道真实录音更干净，检测器可从背景本身学到捷径。

把 \( \tau \) 从 0.01 升到 0.99 时，XTTS-v2、Fish-Speech 1.4、Zonos v0.1、Chatterbox 在 YouTube 条件下的 NISQA 噪声分数下降 0.10–0.19，即更脏；在有声书条件下变化不超过 0.02，两来源差异的 95% 区间对四者都不包含 0。同时，输出对提示自身噪声的回归斜率在高 \( \tau \) 提高 0.05–0.17，说明较热的采样把更多原始信道带进自回归克隆。相反，F5-TTS 与 E2-TTS 在 \( \tau \) 从 0.01 升至 0.99 时噪声分数提高：F5-TTS 为 0.51（YouTube）和 0.14（有声书），E2-TTS 为 1.04 和 0.70；正值表示离开低温时更干净，与前一节的驻波长鸣区一致。E2-TTS 在 \( \tau=0.01 \) 的 YouTube 输出有 17% 不可听；OmniVoice 与 StyleTTS 2 在任何 NISQA 维度上的变化都不超过 0.10。

在固定提示与句子的配对中，NISQA 噪声分数可清楚分开默认输出的“洗得更干净” 和升高温后的两类方向；蓝色是野外 YouTube 提示，橙色是有声书提示，误差条为跨提示的 95% 自助法区间。

![原论文 Figure 4：Noise each system adds or removes, from Obama-YouTube (blue) and Obama-Audiobook (orange) prompts…](/audio-research-portal/images/papers/2612.35993/figure-3-3d6b51978a4a2439.png)

*论文图 3：NISQA 噪声分数：默认输出相对自身提示的差值与温度升高后的输出变化（原论文 Figure 4）。*

左图为默认温度下“输出减自身提示”，纵轴按系统排列，横轴为 NISQA 噪声分数，零线右侧表示输出比提示更干净；右图为 \( \tau \) 从 0.01 升到 0.99 时的输出变化，同一横轴正向仍表示更干净。左图蓝色 YouTube 点多数落在零线右侧，橙色有声书点靠近零线；右图自回归系统的蓝色区间多落在零线左侧，F5-TTS 与 E2-TTS 则明显落在右侧，OmniVoice 与 StyleTTS 2 接近零。右图 Spark-TTS 的 audiobook 提示组与 CosyVoice 2 的两个提示组带“too few audible”缺失标注、无对应变化估计；Spark-TTS 的 YouTube 提示组仍有明确的蓝色点及短水平区间可读，不能把 Spark-TTS 整行视为无估计。

### 四个已发表检测器在低温 E2-TTS 上出现系统性失效

#### 评测分母、方向与显著性

端到端检测使用 Conformer-TCM、Nes2Net-X、QAMO 与 w2v-AASIST 四个已发表系统，官方代码和检查点保持不变。四者都只在 ASVspoof 2019 LA 上训练，未见 GenVariSpoof 中的 10 种生成器。测试输入是裁切版本中的可听片段，并在 16 kHz 下与全部 5,178 段真实测试录音比较；每个格子的 EER 在可听伪造片段与这 5,178 段真实音频上计算，EER 越高表示检测越差，高于 50% 意味着检测器把这些伪造片段判得比真实录音还更像真实。显著性看相对默认温度的上升，其 95% 配对自助法区间在真实录音以及提示与句子配对上不包含 0。

这里的检测器均值是先对每个系统计算 EER、再做等权宏平均；把所有系统的伪造片段汇成一个池重算会得到不同分母。可听伪造片段少于 40 段时该格显示横线，该位置没有估计值；CosyVoice 2 在 0.01 和 0.1 两格正因样本不足而缺值。Fish-Speech 1.4 的发布默认 \( \tau=0.7 \)，所以它的默认列与 0.7 列指向同一设置、同一结果。

在进入端到端检测分数前，先看检测器内部表征如何随温度移动。三幅主投影把每个种子作为一点，分别给出 Conformer-TCM 与 Nes2Net-X 内部 XLS-R 最后一层以及说话人嵌入中的分布；底部放大图比较四个系统在两种检测器表征中的越界情况，图中默认点、95% 默认椭圆与其他温度点的位置关系用于判断哪些变化会被检测器表示出来。

![原论文 Figure 3：All ten systems in one t-SNE map \[50\] per representation (cosine distance): the last layer of the…](/audio-research-portal/images/papers/2612.35993/figure-2-58e57a903c426632.png)

*论文图 2：10 种系统在三种表征中的 t-SNE 投影及 4 个系统离开默认椭圆的放大比较（原论文 Figure 3）。*

图中绿色点为真实录音，星号为提示，饱和色与浅色区分默认温度和其他温度；底部上排对应 Conformer-TCM，下排对应 Nes2Net-X，标题列出所有非默认温度片段落在默认椭圆外的比例。F5-TTS 的声音在说话人嵌入中大量移出，但在两种检测器表征中基本留在默认椭圆内；E2-TTS 则在两个检测器表征中也有大量移出。克隆声音偏离目标与检测器所见分布改变可以分离，下面的端到端 EER 用于检验这种表征变化是否真的削弱检测。

#### E2-TTS 的低温失效与整体趋势

最突出的是 E2-TTS。其默认 EER 在 QAMO 为 12.2%、Nes2Net-X 为 15.2%、Conformer-TCM 为 17.4%、w2v-AASIST 为 25.5%；到 \( \tau=0.01 \) 分别升至 64.1%、62.1%、66.7% 和 88.4%，均显著高于默认，原文报告上升 47.0–62.9 个百分点。这些高值来自可听但处于长鸣区的片段，且这些片段在此前两个检测器表征中大量离开默认区域。

把 10 个系统按上述宏平均看，四个检测器都在 \( \tau=0.01 \) 最差、在 \( \tau=0.99 \) 略好于默认：Conformer-TCM 在 0.01、默认、0.99 分别为 44.2%、36.4%、34.9%，Nes2Net-X 为 40.1%、33.0%、32.3%，QAMO 为 37.0%、29.3%、28.5%，w2v-AASIST 为 53.8%、44.9%、44.4%。默认宏均值本身从 QAMO 的 29.3% 到 w2v-AASIST 的 44.9%，显示未见生成器上的漏检与误判仍较严重；276 个非默认格中 153 格显著上升，其中 84 格位于 \( \tau \le 0.3 \)。

例外和范围同样重要。StyleTTS 2 在 \( \alpha=\beta=0.01 \) 时四个检测器反而都比其默认设置更容易识别，原文报告 EER 降 4.2–8.7 个百分点，说明低温对不同系统的作用方向可以不同。高 \( \tau \) 下宏均值下降，但逐系统结果仍有差异，单调改善并不普遍。仅用 10 个从未出现的探测提示重算时，每个检测器均值在各温度下与全提示均值的偏离不超过 2.9 个百分点，表明宏趋势在未见提示上基本保持；缺格、默认点不一致以及各家族差异仍限制逐行外推。

### 训练伪造语音的温度决定同说话人跨域迁移

迁移实验只训练一个轻量判定头，以检验训练伪造语音的温度如何影响同说话人跨域识别。输入是冻结的 Conformer-TCM 内部 XLS-R 最后一层经时间平均后的表征；判定头结构写为 1024–256–1，使用 GenVariSpoof 训练划分中 Barack Obama 两个信道来源的 4,800 段可听伪造语音，以及等量 4,800 段真实奥巴马录音，训练 50 轮并报告最后轮次。伪造语音分别在 \( \tau=0.3 \)、0.5、0.7、0.9 固定温度，或由所有温度与默认点等比例混合；真实数据在各列相同。测试集是 In-the-Wild 中奥巴马的全部 3,302 段真实音频与 334 段伪造音频，按原始未裁切形式输入，其系统和信道均未在训练中出现。

结果以 EER 和阈值下识别率一起报告。训练温度为 0.3、0.5、0.7、0.9 及混合时，EER 依次为 13.5%、13.8%、12.6%、11.0% 和 9.6%；在真实概率阈值 0.5 下，正确判为伪造的比例依次为 97.9%、97.6%、94.3%、98.2% 和 98.5%，真实片段被正确判为真实的比例依次为 73.6%、58.1%、78.0%、70.0% 和 70.4%。概率恰好等于 0.5 时的归类规则未披露。

排序上，0.3 与 0.5 两列处于较低温端，EER 分别为 13.5% 与 13.8%（0.5 的点估计反而更高），在原文所述约 \( \pm1.5 \) 个百分点的波动下二者不可分辨，不能把最冷 0.3 列说成已证实“迁移最差”；点估计上 0.7、0.9 与混合温度列更低（分别为 12.6%、11.0%、9.6%），原文只明确 11.0% 与 9.6% 这两个最好列的先后未被统计分辨。原文仍推测，在流匹配系统偏离目标声音的低温区，低温伪造语音训练出的判定头对别处伪造语音的迁移帮助较少，而较热或覆盖多温度的伪造分布更有用。高识别率要和低真实接受比例一起看：只依赖阈值 0.5 会显得几乎抓到所有伪造，却把不少真实录音拒掉，因此 EER 更能概括取舍。

不确定性也需保留。测试集只有 334 段伪造录音，同一说话人且每列只有一个头，原文估计每个 EER 约有 \( \pm1.5 \) 个百分点的波动，因此 11.0% 和 9.6% 这两个最好列的先后未被统计分辨，混合温度的优势应视为未定。此外，0.01 与 0.1 的单温度训练列未展示，最冷端趋势尚无估计；固定温度列之间保持伪造与真实总量，混合列同时增加温度覆盖，其优势来源需与覆盖度一并考虑。

### 证据边界、工程选择与可复现状态

#### 结论覆盖到哪里

这组证据说明采样温度是需要按系统、按家族分析的生成变量，同时限定结论范围。语料只有 2 位说话人，奥巴马的跨信道设计也只有一人，因此结论限于这些说话人、录音条件和语言环境，外推到所有性别、口音、语言和录音环境缺少依据。每个“系统—温度” 语料单元只用一个共享种子，100 种子的稳定性实验又只针对一段 10.1 s 的 LJSpeech 提示和一条句子；温度网格由 7 个额外点加各系统默认点构成，覆盖有限。

各家族对 \( \tau \) 的定义不同，流匹配缩放初始噪声、自回归除以对数几率、扩散温度或风格权重各异，数值比较限于同家族或同系统。StyleTTS 2 还因实验问题改用风格权重或噪声尺度，且其默认点不在 \( \alpha=\beta \) 轴上。四个检测器是仅在 ASVspoof 2019 LA 上训练的一组已发表模型，未在 GenVariSpoof 上微调，结论限于这组检测器；裁切版本消除了前导静音捷径，也可能删去真实部署中存在的背景线索。

客观质量与身份结论依赖余弦距离、NISQA 和 DNSMOS，均为客观预测指标。论文未报告听众人数、平均意见分（MOS）、对比平均意见分（CMOS）、ABX 听辨或人工置信区间，神经预测分数提高与听感自然度或人工确认的说话人相似度分属不同证据。迁移评测只有 334 段伪造录音，且测试未裁切、训练为裁切，样本规模和前后处理差异会限制精细排序；听感证据缺失也限制对“更干净” 是否可被听者察觉的判断。

#### 复现与部署前提

工程上，若要建立新语料，应像该工作一样联动保存同一随机种子、同文本和同裁切规则，至少覆盖局部温度网格与默认点，并把失败样本标签与可听检测分母分开；这样可减少低温大量不可听输出或静音捷径带来的混杂。若要部署检测器，原文证据不支持给出实时系统指标：GPU、CPU、TPU 型号与数量，训练总耗时、单条时延、RTF、TTFA 或显存均未报告，流式分块和缓存方案也未说明。

公开状态要分开看。论文正文称代码、清单、标签与 LJSpeech 派生音频“将公开”，奥巴马部分适用研究许可；这只是作者计划。论文只承诺将公开，没有给出已可下载的作者资源，因此当前证据只支持这一计划性表述。生成器使用其作者提供的检查点是论文实验条件，四个检测器使用官方代码和检查点也是评测条件，均不同于 GenVariSpoof 本身开放；复现者需要先处理数据许可和资源可得性，生成检查点不能替代原语料。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：生成器原始输出为 16、24 或 44.1 kHz；语料两类音频统一重采样为 16 kHz 的 FLAC，裁切版在首尾语音外侧各裁 20 ms。失败阈值：检测语音少于 0.5 s、达到 30 s 上限、裁后时长短于真实时长 0.4 倍。白噪声实验用 5 s、−20 dBFS 均方根输入，E2-TTS 频谱分析窗 32 ms、步长 2 ms。原文未披露通道布局、位深、通用帧移、前瞻、码率或 RTF。
- **训练与评测数据**：GenVariSpoof：10 种生成器、3 个来源、2 位说话人、178,495 段伪造与 34,502 段真实语音，79 个系统—温度条件；25 个核心提示在各划分重复使用，10 个仅测试探测提示。迁移头用 4,800 段伪造与 4,800 段真实奥巴马录音训练 50 轮；四个检测器仅用既有 ASVspoof 2019 LA 权重，不在本语料训练。
- **算力与训练耗时**：原文未披露语料生成、四个检测器评测和迁移判定头训练所用 GPU、CPU、TPU 型号、数量、内存或耗时；仅报告判定头训练 50 轮。
- **核心超参数与配置**：温度网格为 0.01、0.1、0.3、0.5、0.7、0.9、0.99 加各系统发布默认点，OmniVoice 含贪心 0；同一单元随机种子共享且不含温度。迁移头为 1024–256–1、真实概率阈值 0.5、固定温度 0.3/0.5/0.7/0.9 或全温度等比例混合。优化器、学习率、批大小、权重衰减与选择准则未披露。
- **推理速度与部署开销**：原文未披露 RTF、单条时延、首字音频时延、吞吐、显存和总参数量；生成端仅给出 30 s 上限及静音、失控、不完整标签。没有实时流式、前瞻窗口或缓存配置。
- **开源产物与协议状态**：论文称代码、清单、标签与 LJSpeech 派生音频将公开，奥巴马部分按研究许可；目前不能据此视为已经公开或可下载。论文实验依赖十种生成器作者检查点及四个检测器的官方代码检查点，但这不代表 GenVariSpoof 语料本身已开放。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.35993v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以固定来源、提示、句子和种子的单变量配对设计覆盖 10 个系统、79 个（系统, τ）条件，保留全部失败尝试并给出有序的不可听标签。

- 核心优势：在统一 trimmed 视图和 5,178 条真实测试录音上系统比较四个冻结官方检测器，报告 276 个非默认单元中 153 个显著上升及 E2-TTS 低温 EER 的大幅变化。

- 核心优势：使用每来源 10 个未进入其他划分的探测提示及外部 In-the-Wild Obama 数据检验稳定性与同说话人迁移，提供了可核对的防泄漏和外部对照。

- 主要短板：质量变化仅由 NISQA 与 DNSMOS 神经预测指标衡量，未提供真人盲听人数、样本量或置信区间等听测协议，不能直接支撑人类感知结论。

- 主要短板：外部迁移仅有 334 条野外伪造样本且约±1.5 个百分点的范围未定义统计含义，最佳两列未被分辨；证据同时只覆盖两名英语说话人、10 个开放系统和四个旧检查点。

- 主要短板：论文仅承诺未来公开代码、清单、标签和部分音频，当前没有可核验的官方仓库或数据集链接，Obama 部分还拟受研究许可限制。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
