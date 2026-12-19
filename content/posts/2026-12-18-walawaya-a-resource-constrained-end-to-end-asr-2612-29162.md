---
title: "WalawAya: A Resource-Constrained End-to-End ASR Framework for On-Device Detection of Quranic Recitation and Tajweed Errors"
date: 2026-12-18
draft: false
tags: [发音评估, 语音识别, 端到端学习, 数据集, 端侧运行]
categories: [论文速递]
description: "针对手机上难以定位《古兰经》细微诵读偏差的问题，两阶段微调 Whisper-tiny 并把诵读规则标签扩进词表，在专业验证集取得 0.294% 的基础模型字符错误率与约 98.7% 的灵活规则 F1，在 21 人用户研究中为 3.35% 与 86.37%，但可标签规则范围、正确朗读偏置、非流式分块与样本失衡限制外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.29162"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "把诵读规则写进词表：手机端的《古兰经》朗读检测"
paper_digest_original_title: "WalawAya: A Resource-Constrained End-to-End ASR Framework for On-Device Detection of Quranic Recitation and Tajweed Errors"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.29162v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.29162v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.29162v1.pdf"
paper_digest_version_manifest_sha256: "5f951b137b32476404a884dded0592a78aa23adfbefa6b24a7470509bec7a5a8"
paper_digest_primary_task: "发音评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.pronunciation-assessment","label":"发音评估"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"setting","id":"setting.on-device","label":"端侧运行"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对手机上难以定位《古兰经》细微诵读偏差的问题，两阶段微调 Whisper-tiny 并把诵读规则标签扩进词表，在专业验证集取得 0.294% 的基础模型字符错误率与约 98.7% 的灵活规则 F1，在 21 人用户研究中为 3.35% 与 86.37%，但可标签规则范围、正确朗读偏置、非流式分块与样本失衡限制外推。"
paper_digest_reader_sections: [{"heading":"哈夫斯式诵读的细小偏差为何难以在手机上自动定位","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 Tarteel 检查点到两阶段 Whisper-tiny 微调","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"16 kHz 单声道输入、词表内标签与片上匹配","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"教师强制序列训练、说话人划分增广与两阶段目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"专业验证集与真实用户研究中的准确率代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"正确朗读偏置与规则级失效：分层证据能说明什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"规则可标签化、训练分布与端侧运行时给出的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE"],"name":"Eyad Nasr"},{"affiliations":["Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE"],"name":"Muhammad Zaid Dar"},{"affiliations":["Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE"],"name":"Furqan Sajjad"},{"affiliations":["Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE"],"name":"Reham Mohamed Aburas"}]
paper_digest_abstract_sha256: "1b50ef6e6da9eb611938b2cf079a8181b628759554310a86aaba659a8448cb36"
paper_digest_sidecars: {"citation.bib":{"sha256":"32c1a0a41f7b62900cc18c35b5a15c5e38e767d26170c0647b705dfd98a7fd36","url":"/audio-research-portal/client/papers/2026-12-18/2612-29162/citation.bib"},"citation.json":{"sha256":"1a4e7fd1d7b810309ad5a86c7e6a0bab31787fbe9f105243dc83427d5387a56d","url":"/audio-research-portal/client/papers/2026-12-18/2612-29162/citation.json"},"citation.ris":{"sha256":"ddc2ab35b87e23287a6839e3a537de346ea4eba65e539776d6296a3d48f8df06","url":"/audio-research-portal/client/papers/2026-12-18/2612-29162/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"533c9111f7038d218ae895746a687f1aa0bfd70c306d53f1ba88eea3707fca16","url":"/audio-research-portal/client/papers/2026-12-18/2612-29162/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "211435bc214bedbdbd0b21e8047cf613517711309efa795ea116e1f3736149b3"
paper_digest_api_reader_plan_sha256: "070534400bb04d36a771fc158398fb5f3fb8c676da7ea1b5d9cbd1a4cd41952b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cfde8ed0442c3904dc8e09691259718177f3bad1198fcafaafd3c1cd13320a5f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dbb273aa2e750c248a28d80a3739ab77d8982179d61a036b0a724b4f998307a5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ac5cfd36d0a2402e22c03a0382864dc0d7619ce357c909b8ec7a754dedef9c9d"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "386e3a6c5984f7e021ead3d3cac5efdf620bae7bb87571663fd55fcec3a396e9"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 把诵读规则写进词表：手机端的《古兰经》朗读检测

> 英文题目：*[WalawAya: A Resource-Constrained End-to-End ASR Framework for On-Device Detection of Quranic Recitation and Tajweed Errors](https://arxiv.org/abs/2612.29162v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)；[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.0/10 | 实验充分 6.4/10 | 清晰度 5.6/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.9/10


## 👥 作者与机构

- Eyad Nasr：Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE
- Muhammad Zaid Dar：Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE
- Furqan Sajjad：Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE
- Reham Mohamed Aburas：Department of Computer Science and Engineering, American University of Sharjah, Sharjah 26666, UAE

## 📌 核心摘要

**问题与瓶颈：** 目标是在哈夫斯·阿辛（Hafs An Asim）范围内，把 16 kHz 单声道古兰经诵读转成带读音符号（diacritics）的 Imlaei 正字法文本，并定位字母、读音符号与 Tajweed 规则错误。现有系统多停留在字符级转写，未给出 Tajweed 级反馈；古兰经识别又受严格读音符号、固定经文、细微规则与错误样本稀缺制约，训练数据几乎全部来自正确专业诵读，模型可能依赖文本—标签关联而非足够敏感地听出规则偏差。

**核心思路与方法架构：** WALAWAYA 从 Tarteel AI 的 whisper-tiny-ar-quran 检查点出发，先以 477.68 小时诵读音数据微调基座模型，再以 Juz 30 的 24.4 小时 Tajweed 标注数据继续微调。第二阶段扩展分词器词表，把 Mad、Ikhfa、Idgham 等规则标签作为内联输出词元，推理时只输入音频并自回归生成普通 Imlaei 文本或带 Tajweed 标签的文本。手机端依次执行 16 kHz 单声道采集、语音活动检测（VAD）、PCM16/WAV 转换、whisper.cpp 本地推理、转写与参考经文词位匹配，再依据保留的读音符号和标签位置报告错误；连续模式采用 5 s 窗、3 s 重叠的滚动分块，并非完全流式解码。

**关键实验与核心代价：** 在表 VIII 的基线对比设置下，WALAWAYA 基座模型的字符错误率（CER）为 3.28%，低于 Tarteel 检查点的 4.26%；Tajweed 模型的 CER 为 3.35%，也低于该基线。用户研究数据集的平均结果中，基座模型 CER 为 3.28%，Tajweed 模型为 3.35%，前者低 0.07%；Tajweed 模型词错误率（WER）为 12.30%，低于基座模型的 13.47%。同一数据集上 Tajweed 模型平均精确 Tajweed F1（ETFS）为 84.4%、灵活 Tajweed F1（FTFS）为 86.37%；专业诵读者验证集上基座模型 CER 为 0.294%、WER 为 1.389%，Tajweed 模型分别为 0.347% 和 2.007%，两项均高于基座模型，其 ETFS/FTFS 约 98.7%。代价方面，每个 Whisper 模型变体约需 75 MiB 存储和约 273 MB 推理 RAM；在所选线程配置下，Galaxy S25 Ultra 平均推理时间为 1.03 s、实时因子（RTF）为 0.275，Galaxy Tab S7 Lite 为 2.99 s、RTF 为 0.792。

**适用边界与深读导览：** 该结论只覆盖 Hafs An Asim；Tajweed 模型仅在 Juz 30 上训练，且只覆盖能表示为离散输出词元的规则，Tafkhim（强化重读）与 Waqf（停顿）等不能充分编码。用户研究的“错误”并非自然初学者错误分布，而是其他合法诵读流派变体或标签删除/替换；样本为 21 人、17 男 4 女，性别与自评熟练度混杂，原文未报告置信区间或显著性检验。连续诵读依赖 5 s 窗、3 s 重叠的滚动分块，Whisper 架构本身不支持完全流式推理；故意错误诵读的中位 FTFS 为 83.33%，低于正确诵读的 100%，其中 Mad Wajib 与 Qalqala 更易漏检。深读时可围绕 Tajweed 标注与词表扩展、FTFS 等价类、错误匹配策略及端侧线程选择如何共同支撑上述性能与差距展开核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/wasimlhr/whisper-quran-v1> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 哈夫斯式诵读的细小偏差为何难以在手机上自动定位

《古兰经》口传传统依靠合格诵经师（Qari）逐句听辨和纠错，但在非阿拉伯语地区师资有限。WALAWAYA 的目标聚焦哈夫斯·阿绥姆（Hafs An Asim）这一诵读风格，把学习者的录音与标准文本和诵读规则（Tajweed）比对，指出漏词、多词、错字、元音符号和规则执行偏差。其他学派真实有效的读法在该应用范围内也会被标为“错误”，这是明确限定的任务口径；那些读法本身仍属真实有效的口传变体。

核心任务是端到端自动语音识别（ASR）：输入连续的阿拉伯语诵读音频，输出带或不带诵读规则标签的 Imlaei 拼写文本，随后由规则匹配器与选定经文的参考文本对齐。难点有三。其一，《古兰经》文本严格标元音和变音符号，单个符号会改变意义或触发某条规则，而通用阿拉伯语 ASR 常忽略这些符号。其二，词汇封闭且标准文本固定，任何字母或符号替换都算偏差，定位偏差需要字符层面的指标。其三，奥斯曼体（Uthmani）含 Imlaei 没有的字形和规则符号，必须做文本归一化与标签位置迁移。

公开训练语料几乎都是专业诵经师的正确诵读，错误样本稀缺；既有规则识别研究多依赖已切好且规则已知的短片段分类，或从文本侧抽取规则，连续朗读中的具体错误位置仍待解决。此外，规则可观察性不同：延长（Mad）、鼻化（Ghunnah）、同化（Idgham）、隐鼻（Ikhfa）、换鼻（Iqlab）以及回弹音（Qalqala）等可以编码成插入文本相应位置的离散标签；强调音（Tafkhim）和停读（Waqf）取决于细微发音或停顿选择，本文的标签方案聚焦可编码规则。

这就形成一对矛盾：模型既要忠实识别声音中的字符与符号，又要预测在正确诵读语境下常出现的规则标签；若训练只见过正确朗读，它可能靠文本先验“补出” 应有标签，从而漏报真实偏差。手机离线运行又要求模型小、内存低、响应接近实时。论文据此构造基础模型和规则模型 2 级微调，并用专业验证集与普通穆斯林用户研究分别检验高上限和真实分布下的代价。

### 从 Tarteel 检查点到两阶段 Whisper-tiny 微调

#### 两阶段增量

最近基线是文中引用的 Tarteel Whisper-tiny-ar-quran 检查点，它已经把 Whisper-tiny 适配到《古兰经》阿拉伯语。WALAWAYA 保留 Whisper 的序列到序列结构：输入对数梅尔谱，编码器提取声学表示，解码器通过交叉注意力自回归输出词元，由 Whisper 自身完成声学建模与解码。基础模型沿用原词表，在覆盖全文的 477.68 小时基础数据上按划分微调；规则模型再从基础模型出发，只取第 30 卷（Juz 30）的 24.40 小时标注数据，扩充诵读规则专用词元并调整嵌入表，使规则标签直接出现在转写序列中。

先把数据构造和两次微调的顺序连起来看：原始奥斯曼体文本与规则标注要变成 Imlaei 文本和可训练词元，音频则先按诵经师、诵读风格和 30 秒时长限制筛选，再由同一 Whisper 主干得到两个输出模型。流程中的文本映射与词表扩充决定了规则标签能否落在正确位置，也决定了后续比较使用哪一份参考文本。

![原论文 Figure 1：Dataset construction and model training pipeline for WALAWAYA Base and Tajweed models.](/audio-research-portal/images/papers/2612.29162/figure-1-bba0bef3d9527a0e.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 1）

*论文图 1：两阶段数据构造与 Whisper-tiny 微调流程，先得基础模型再扩词表训练规则模型（原论文 Figure 1）。*

流程从多诵经师音频、Uthmani 到 Imlaei 的规则迁移、词表扩充，到两次先后微调，最终得到基础模型和规则模型两个检查点；Whisper 部分仍是编码器、解码器与交叉注意力的组合。这里的实质增量落在自定义文本归一化、规则标签词表以及先全文再第 30 卷的两阶段监督上，主干网络沿用 Whisper。

#### 端侧部署形态

两个微调模型经原文所称的 GGML 格式转换后随 Android 应用打包，音频预处理与推理都在本机完成，通过原生 whisper.cpp 调用；应用同时打包 Silero VAD 模型、经文参考表格资产和第 30 卷参考音频。基础模型输出普通 Imlaei 转写，规则模型输出带内联标签的转写；标签位置由模型直接生成，随后才与参考文本和参考标签比较。整个流程采用本地生成式转写，参考文本在识别后用于匹配与报错。

### 16 kHz 单声道输入、词表内标签与片上匹配

#### 文本归一化与规则标签

文本侧使用两种 Imlaei 表示：一种保留全部元音符号但含 dagger alif，另一种去掉元音符号和 dagger alif。归一化算法先从带符号文本删除 dagger alif，再用脚本和人工替换修正；随后去掉两种文本的全部元音符号做比较，若仍不相等就定位不一致词并逐次修正，直到校验一致，最终保留完整元音符号但不含 dagger alif。现成的 Uthmani 到 Imlaei 规则标签对齐尚未公开，作者因此对第 30 卷人工迁移标签位置，使标签能挂在 Whisper 词表可处理的文本位置。

规则标签直接作为普通转写序列的词元；补上词表后，模型在预测下一个词元时既可以给出字母或元音，也可以给出 Mad、Ghunnah、Idgham 等规则标签。规则模型微调时使用带标签的目标文本，但计算字符错误率和词错误率时会先移除全部规则词元，只看干净文本，从而把转写准确率和标签准确率分开报告。哪些规则有标签、哪些没有标签，是后文所有“检测成功” 的边界。

#### 一秒音频的张量去向

取一段恰好 1 秒的 16 kHz 单声道手机录音作为贯穿例子：采集端先得到 16,000 个采样点，语音活动检测（VAD）会拒绝无语音片段，并裁掉开头静音而保留结尾；通过后转换为单声道 PCM16、做峰值归一化并写成临时 WAV。若静音被裁掉，实际采样数会少于 16,000。Whisper 再把波形变成对数梅尔谱，编码器逐层处理，解码器在交叉注意力条件下一次预测一个词元，直到输出普通文本或带规则标签的文本；词表长度以外的层数、隐藏维度和 1 秒输入的填充长度，原文未披露。

原文只给出算力测量时 30 秒音频对应 80 个频带、3,000 帧的梅尔谱，以及编码器 N 层、解码器 N 层的示意；1 秒样本的帧数、步长或窗口在原文中未披露。部署时，逐节模式对超过 10 秒的经文录音按 10 秒分块、重叠 1 秒，再拼接转写；连续模式默认按 5 秒分块、重叠 3 秒，并在整次录音中保持 Whisper 原生会话常驻，减少反复加载。转写结果随后进入 Flutter 的文本匹配与界面层，输入侧声学推理保持单向流程。

#### 片上匹配与分块边界

移动端执行链把录音、检测静音、PCM 与 WAV 准备、本地推理、文本对齐和界面反馈串在一起。这里的重点是区分本地声学推理与推理后的规则比较：前者由 whisper.cpp 完成，后者在 Flutter 侧依据参考经文做字符、词和标签匹配；连续模式与逐节模式复用相同组件，只在模型加载和分块方式上不同。

![原论文 Figure 2：WALAWAYA mobile application inference pipeline.](/audio-research-portal/images/papers/2612.29162/figure-2-f6bb71b2af3de91d.png)

*论文图 2：手机端录音、语音活动检测、本地 Whisper 推理、文本对齐与界面反馈流程（原论文 Figure 2）。*

执行时，Flutter 录音器取得 16 kHz 单声道音频，Silero VAD 拒绝无语音并裁前静音，音频准备层完成 PCM16 转换、峰值归一化和临时 WAV 写入，再由 Dart 外部函数接口（FFI）调用本机 whisper.cpp；转写结果回到 Flutter 后，匹配器按选定经文或连续模式中的当前位置对齐，最后更新词高亮、自动滚动和错误面板。

匹配器先按统一阿拉伯字符表示比较基词，同时保留原文本的符号标记，因此仍能区分 Shaddah、Sukun、Tanween 或一般元音符号错误。它报告漏词、多词、错词、近似字母替换和符号不匹配；对一节经文的最后一个词，刻意忽略末字母的最后一个元音符号，以容纳停读时的自然变化。重叠分块只在至少一个分块以正确位置识别时保留正确词，避免边界重复或过早报错。规则模式下还会比较规则标签位置与类型，对部分可互换的延长规则做等价处理，并对 Mad Jaiz、Mad Tabeei、Mad Wajib 等选定规则的漏标予以接受，其他漏标或错标才记入不匹配。

### 教师强制序列训练、说话人划分增广与两阶段目标

两个模型都使用 Whisper 的序列到序列目标，以预测词元分布和真实目标词元之间的交叉熵作为损失。训练时采用教师强制，解码器每一步接收真实的前序词元；推理时前缀来自模型自身预测，并将上一步预测作为下一步输入。整个训练与解码都沿文本从左到右推进，差别在解码器前缀来自真实标签还是模型自身。原文对是否冻结某些层、梯度裁剪、标签平滑或总训练步数未作说明，复现时应以已报告配置为准。

#### 数据筛选与说话人隔离

音频源自 Quran-MD 的 30 位诵经师整本诵读，预处理跳过损坏文件，排除不同诵读风格、教学跟读式录音，并删除超过 30 秒的样本，筛后基础与规则数据集都剩 25 位诵经师。基础集覆盖全本，规则集限定第 30 卷；二者都按诵经师以 80% 训练、20% 验证划分，使验证集声音不在训练集中出现。下面保留原始划分的样本数和小时数列。

| Split | Base Samples | Base Hrs | Tajweed Samples | Tajweed Hrs |
| --- | --- | --- | --- | --- |
| Train | 108,979 | 382.51 | 11,664 | 19.11 |
| Valid | 26,285 | 95.17 | 2,912 | 5.29 |
| Total | 135,264 | 477.68 | 14,576 | 24.40 |

基础集总共 135,264 条、477.68 小时，训练段 108,979 条、382.51 小时，验证段 26,285 条、95.17 小时；规则集总共 14,576 条、24.40 小时，训练段 11,664 条、19.11 小时，验证段 2,912 条、5.29 小时。规则集音频时长约为基础集的二十分之一，验证按未见诵经师衡量泛化；验证数据全部来自专业者的哈夫斯式正确诵读，普通学习者或有错样本的检验由后文用户研究承担。

#### 优化参数与监督目标

两阶段都使用相同优化框架；基础模型先以普通 Imlaei 文本为目标，规则模型再在扩大词表后的基础检查点上，以带内联标签的 Imlaei 文本为目标。下面列出原文报告的优化超参，批大小按每设备每步计；设备数量与训练耗时原文未给出，全局批大小需结合设备数确定。

| Hyperparameter | Value |
| --- | --- |
| Train batch size | 32/device/step |
| Eval batch size | 16/device/step |
| Learning rate | 3 × 10−5 |
| Optimizer | AdamW (β1=0.9, β2=0.999, ϵ=10−8) |
| LR scheduler | Cosine (warmup ratio: 0.05) |
| Training epochs | 10 |
| Weight decay | 0.01 |
| Mixed precision | bfloat16 |

表列学习率为 \(3 \times 10^{-5}\)，优化器 AdamW，余弦调度含 0.05 预热比例，训练 10 轮，权重衰减 0.01，混合精度 bfloat16；训练批大小每个设备每步 32，评估每个设备每步 16。原文报告了优化器与调度设置；完整复现还涉及总步数、实际设备数量、随机种子和解码温度，这些条目原文未披露。

#### 波形增广与特征掩蔽

增广分两层：波形层以不同概率加入噪声、增益、音高、速度和削波扰动，特征层再做 SpecAugment 时间与频率遮蔽。随机概率只出现在前五项，SpecAugment 两行未给概率，表中横线表示该项参数未报告。各项增广的单独消融效果仍有待补充。下面保留原表和区间写法。

| Augmentation | Parameters | Prob. |
| --- | --- | --- |
| Additive Gaussian noise | Amplitude [0.0005, 0.005] | 0.4 |
| Gain adjustment | [−6, +6] dB | 0.3 |
| Pitch shifting | [−1.0, +1.0] semitones | 0.2 |
| Time stretching | Speed factor [0.95, 1.05] | 0.2 |
| Clipping distortion | Percentile threshold [5%, 10%] | 0.1 |
| SpecAugment |  |  |
| Time masking | Max width 30 steps | — |
| Frequency masking | Max width 15 bins | — |

加性高斯噪声幅度为 0.0005 至 0.005，增益调整为 −6 至 +6 dB，音高为 −1.0 至 +1.0 个半音，变速倍率为 0.95 至 1.05，削波失真百分位阈值为 5% 至 10%，对应概率依次为 0.4、0.3、0.2、0.2、0.1。SpecAugment 只给出时间遮蔽最大宽度 30 步、频率遮蔽最大宽度 15 个频带，概率为横线。这些扰动用于训练阶段；推理阶段执行静音检测、归一化与分块，二者分属不同阶段。

### 专业验证集与真实用户研究中的准确率代价

#### 指标口径与验证集上限

词错误率（WER）以词为单位的插入、删除、替换数除以参考词数；字符错误率（CER）在字符层面计算，阿拉伯语元音符号是附着基字的独立 Unicode 组合字符，因此符号错误也进入 CER。精确诵读规则 F1 分数（ETFS）和灵活诵读规则 F1 分数（FTFS）先把规则标签从文本剥离，再按词级位置比较预测标签与参考标签；ETFS 要求类型完全相同，FTFS 则把允许的延长时长归入等价类，只要预测落在参考标签的等价类内就计为正确。FTFS 是论文主指标，这些指标由自动字符串统计得到，可与人工听测或主观 MOS 区分。

在来自未见专业诵经师的验证集上，基础模型收敛到 CER 0.294%、WER 1.389%，规则模型为 CER 0.347%、WER 2.007%，后者的 ETFS 与 FTFS 都约为 98.7%。两个模型在干净文本转写上只差很小，规则模型略差；它的标签分数很高，但第 30 卷的规则分布高度偏斜，多数经文只有 0 至 2 个标签，Mad Tabeei 占 23.3%，最多与最少标签频数相差约 82 倍，因此这一高分适用于当前第 30 卷分布，外推到标签密集或分布不同的章节时需重新评估。

#### 用户研究比较与聚合口径

为检验普通使用者，作者开展经机构审查委员会批准的在线研究，共 21 位参与者；每人完成 17 个正确版本和 17 个错误版本，共 34 条录音，合计 714 条。17 个子类包括两个字母错误等级、三个元音符号错误等级和 12 类规则错误。字母与元音符号类“错误” 采用其他合法诵读学派的真实读法，但在哈夫斯范围内按错误计；规则类错误版本对应移除或替换相应标签。参与者的环境与麦克风差异更接近实际，错误仍由专家参与挑选和说明，整体测试分布经过专门构造。

下面的比较在同一套用户研究数据上并列基线检查点、基础模型和规则模型；CER 越低越好，ETFS、FTFS 越高越好，横线表示原文未报告该项。比较可以看两件事：相对于 Tarteel 检查点的转写收益，以及增加规则输出后转写准确率要付出多少代价；三个模型中只有规则模型生成规则标签，其他模型对应格为未报告项，需与数值 0 区分。

| Model | CER (%) | ETFS (%) | FTFS (%) |
| --- | --- | --- | --- |
| Baseline (Tarteel Checkpoint) | 4.26 | — | — |
| WALAWAYA Base Model | 3.28 | — | — |
| WALAWAYA Tajweed Model | 3.35 | 84.4 | 86.4 |

Tarteel 检查点 CER 为 4.26%，基础模型为 3.28%，低 0.98 个百分点；规则模型 CER 为 3.35%，比基础模型高 0.07 个百分点，比基线低 0.91 个百分点。规则模型 ETFS 为 84.4%、FTFS 为 86.4%，是表内唯一给出规则标签指标的模型；基线和检查点的对应格为横线，表示该项原文未报告。

汇总用户研究时，两模型 CER 中位数都是 0%，规则模型平均 CER 3.35%、平均 FTFS 86.37%，FTFS 中位数 100%，说明多数录音无错而少数难例拉高或拉低均值；原文还报告规则模型平均 WER 比基础模型低 1.17 个百分点。论文按测试样本展示均值、中位数和散点，CER/WER 的平均口径原文未说明，置信区间与显著性检验也未报告。这里的“平均” 按原文的均值描述理解；逐条等权、按参与者宏平均和按字符合并会因长度与错误量不同而得到不同结果。

### 正确朗读偏置与规则级失效：分层证据能说明什么

#### 正确与错误类别交互

基础与规则模型之间同时变化了词表、第 30 卷再训练与标签监督三项因素，因此二者差异反映组合效果；单独隔离各因素的贡献有待控制变量消融实验。由于训练数据全是专业诵经师的正确诵读，用户研究中的故意错误是分布外条件。正确与错误样本比较显示：CER 中位数都是 0%，规则模型 FTFS 中位数从正确样本的 100% 降到错误样本的 83.33%；这说明模型更适应接近正确的读音，将每种声学偏差归因到具体规则仍需更直接的证据。

把正确与错误样本再按元音、字母和规则三类错误拆开，可以看到总体平均值遮住了哪些反向变化；两个子图分别对应基础模型和规则模型，颜色越深表示 CER 越高。同一列内先读正确行，再读错误行，并同时核对两个模型，可看清总体均值遮蔽的差异。

![原论文 Figure 10：CER interaction heatmap by test case type (correct/incorrect) and mistake category.](/audio-research-portal/images/papers/2612.29162/figure-10-de9d5f20a9ba852c.png)

*论文图 10：正确与错误条件下元音、字母和规则错误的字符错误率热图，分基础模型与规则模型两个子图（原论文 Figure 10）。*

按基础模型子图（a）与规则模型子图（b）逐项看，故意错误样本的 Letters 列中，基础模型 CER 为 8.01%、规则模型为 8.03%；规则类错误样本的基础与规则模型分别为 3.48% 和 3.75%，元音类错误样本为 4.87% 和 4.68%，只有元音类错误中规则模型略低。正确样本中，Letters 列从基础模型 3.73% 降到规则模型 2.89%，但元音列从 2.23% 升到 2.61%、规则列从 2.07% 升到 2.11%。因此各类表现有升有降；Letters 正确样本的改善只是原假设中的孤立现象，仍需控制实验验证。

#### 标签级检测与人群分层

标签级图进一步分开两种问题：在正确诵读上能否认对标签，以及在故意错误诵读上会不会仍按原语境保留已被移除或替换的标签。前者是标准识别率，后者是交叉检测率；后者所谓“正确丢弃” 指模型在对应位置省去了原标签，替代规则的具体诊断需要另看。两种评估条件应分开理解。

![原论文 Figure 12：Normalized stacked bar charts showing Tajweed tag prediction performance by the Tajweed model.](/audio-research-portal/images/papers/2612.29162/figure-12-e081e6da724a2be2.png)

*论文图 12：诵读规则标签在正确与错误诵读中的归一化识别与丢弃比例（原论文 Figure 12）。*

在子图（a）的正确诵读条件，Mad Tabeei、Mad Lazem 和 Qalqala 等少数标签显示 100% 正确识别，但 Idgham Mutqaribain 与 Iqlab 约为 80%，其余也并非全满。子图（b）的错误诵读条件中，Ikhfa Shafawi 的“正确丢弃” 为 95%、Idgham Mutjanisain 为 75%、Ikhfa 为 85%，而 Qalqala 只有 10%；原文还指出 Mad Wajib 与 Qalqala 常继续预测原标签。即便在“正确丢弃” 较高的规则上，图的定义对应省去原标签的结果，模型是否识别具体替代规则另有条件。

按参与者性别分层时，男性均值和分数优于女性，但女性样本为 4 人、男性 17 人，女性自评规则熟练度也更低；样本量、熟练度与录音条件混在一起，性别泛化结论需要更均衡样本。第 30 卷标签不平衡同样会影响各规则估计的稳定性：Qalqala 等虽然正确样本识别高，错误样本中正确丢弃为 10%，可见“在正确语境认出标签” 和“对声学偏差敏感” 是两种能力。

### 规则可标签化、训练分布与端侧运行时给出的边界

#### 范围与数据边界

最根本的边界是规则表示法：只有能写成离散输出标签且能从文本组合确定的规则才进入模型，Tafkhim 与 Waqf 等依赖细微发音或停读选择的规则不在覆盖范围；因此应用的“未报错” 不等于所有诵读规则都正确。训练上，规则模型只覆盖人工迁移标签的第 30 卷，且所有训练音频都是正确诵读；删除超过 30 秒样本还会系统性少收较长经文。模型只针对哈夫斯式，其他学派被按错误处理，验证集也由专业诵经师组成，用户研究虽补足普通声音但规模有限且性别失衡。

#### 端侧成本与复现前提

运行时的关键代价是 Whisper 不能做完全流式解码。连续模式靠 5 秒分块、3 秒重叠滚动产出结果，逐节长录音靠 10 秒分块、1 秒重叠，故反馈是在块完成后出现，而非随着每个音素即时更新。论文在 5 台 Android 设备上只报告 10 秒以内片段的基准；Galaxy S25 Ultra 达到平均推理时间 1.03 秒、实时因子（RTF）0.275，RTF 定义为推理时间除以音频时长，小于 1 表示快于实时。较旧的 A52s 5G 与 Tab S7 Lite 明显更慢，且多数设备的最佳线程数落在 5 至 8 之间，不能固定一个线程数替代校准。

成本还包括基础模型 37,760,000 个参数、规则模型 37,190,000 个参数，每个模型约 75 MiB 存储和 273 MB 推理内存；原文在批大小 1、30 秒输入、固定 60 词元解码下的算力测量为 30.03 GFLOPs 与 29.96 GFLOPs。原文没有披露训练 GPU/TPU 型号与耗时，也没有给出解码温度、束宽、置信阈值或量化位宽；连续模式中“相似位置过多时等待更多证据” 只有定性描述，没有可复现的阈值。引言称模型量化为 GGML 格式，讨论部分又说未应用模型压缩，二者口径和具体压缩方案需原文进一步澄清，不能自行补出量化收益。

复现还要区分三件事：代码是否公开、权重是否可下载、系统是否能直接运行。材料没有说明 WALAWAYA 的源码、微调权重或用户研究数据开放下载；Tarteel 检查点和 Quran-MD 是论文引用的外部资源，参考文献中的第三方 Whisper-Quran-V1 链接暂不可达。即使拿到应用安装包，也仍需重做 Uthmani 到 Imlaei 的第 30 卷标签迁移、按诵经师切分、按设备校准线程与验证块边界。应用定位应是辅助学习者备课与练习的工具，最终纠错仍需合格诵经师；要推进到可推广评估，需要控制变量消融规则词表与声学训练、加入更多真实错误和均衡参与者，并报告不确定度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：移动端采集 16 kHz 单声道 WAV/PCM16；VAD 拒绝无语音、裁掉开头静音并保留结尾；逐节长录音按 10 秒分块且重叠 1 秒，连续模式默认按 5 秒分块且重叠 3 秒；原文以 30 秒音频的 80 个频带乘 3,000 帧对数梅尔谱测量算力，未披露帧长、帧移与 1 秒输入填充长度，也未披露解码温度或置信阈值。
- **训练与评测数据**：Quran-MD 经清洗后保留 25 位诵经师；基础集共 135,264 条、477.68 小时，训练 108,979 条、382.51 小时，验证 26,285 条、95.17 小时；第 30 卷规则集共 14,576 条、24.40 小时，训练 11,664 条、19.11 小时，验证 2,912 条、5.29 小时，均按诵经师 80%/20% 划分。另有 21 人、每人 34 条的用户研究录音，供用户研究评测。
- **算力与训练耗时**：原文未披露训练 GPU/TPU 型号、数量、总步数和训练耗时。推理基准使用 5 台 Android 设备：Galaxy S23 Ultra、S25 Edge、S25 Ultra、A52s 5G 与 Galaxy Tab S7 Lite，按其 CPU 线程数 1 至 8 测量；应用输入与推理在设备本机完成。
- **核心超参数与配置**：学习率 0.00003，优化器 AdamW，余弦调度且预热比例 0.05，训练 10 轮，权重衰减 0.01，混合精度 bfloat16；训练批大小每设备每步 32，评估每设备每步 16。增广概率为波形扰动 0.4、0.3、0.2、0.2、0.1，SpecAugment 两项概率未给。原文未披露解码温度、束宽、冻结层范围、随机种子和总步数。
- **推理速度与部署开销**：原文报告基础模型 37,760,000 个参数、规则模型 37,190,000 个参数；每个模型约需 75 MiB 存储和 273 MB 推理内存。批大小 1、30 秒音频的 80 个频带乘 3,000 帧输入、解码器固定 60 个词元且不缓存的前向计算为 30.03 GFLOPs 与 29.96 GFLOPs。Galaxy S25 Ultra 平均推理 1.03 秒、RTF 0.275；实时因子小于 1 表示快于实时，较旧设备明显更慢，最佳线程数需逐机校准。
- **开源产物与协议状态**：原文未说明 WALAWAYA 代码、微调权重、用户研究数据或 Android 安装包可公开下载；Tarteel 检查点与 Quran-MD 为文中引用的外部资源，参考文献中的第三方 Whisper-Quran-V1 链接暂不可达。
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.29162v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将 Tajweed 规则作为 Whisper 内联输出词元并采用两阶段微调，专业诵读者验证集 ETFS/FTFS 约 98.7%，用户研究平均 FTFS 为 86.37%，形成规则级端到端转写方案。

- 核心优势：在 21 人用户研究与专业诵读者验证集上分别报告 CER、WER、ETFS 和 FTFS，并保留 Tajweed 相对 Base 的转录退化负结果，未把不同评测条件混为全面领先。

- 核心优势：在五款 Android 设备上实测短片段双模型平均推理时间 1.03–2.99 秒、RTF 0.275–0.792，并扫描 1–8 线程，提供了可核查的端侧推理预算与硬件配置。

- 主要短板：Tajweed 模型在专业验证集 CER/WER 为 0.347%/2.007%，均逊于 Base 的 0.294%/1.389%；用户研究 CER 3.35% 也高于 Base 的 3.28%，仅在已报告的 WER 对比中占优。

- 主要短板：用户研究的错误来自其他合法诵读流派变体或 Tajweed 标签删除、替换而非自然初学者错误，且仅 21 人、17 男 4 女、熟练度混杂，缺置信区间与显著性检验。

- 主要短板：端侧 1.03 秒是选定线程后的两模型平均纯推理时间，未覆盖 VAD、词位对齐与界面更新，也只测短于 10 秒片段，缺长经文连续体验、功耗热耗和运行方差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
