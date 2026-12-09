---
title: "EmoTra-TTS: Smooth Intra-Utterance Emotion Transitions for Speech Synthesis"
date: 2026-11-30
draft: false
description: "针对单标签合成无法表达句内情感渐变的问题论文以多遍流混合合成帧对齐过渡数据结合双阶段连续 VAD 调节与方向幅度解耦注入在过渡平滑度上取得 30% 至 87% 相对提升与 64.4% 至 79.5% 偏好胜率代价是每种音色单独训练且参数增加 0.43% 。"
tags: ["Adapter", "数据增强", "流匹配", "韵律与风格控制", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "句内平滑情感过渡语音合成的双阶段连续控制"
paper_digest_original_title: "EmoTra-TTS: Smooth Intra-Utterance Emotion Transitions for Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.736"
paper_digest_workbench_source_sha256: "9a8e1deacd648f6a3e7a313b90cb82b9d9e117687a9de14167714b93c7ce4d69"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.736/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.736.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单标签合成无法表达句内情感渐变的问题论文以多遍流混合合成帧对齐过渡数据结合双阶段连续 VAD 调节与方向幅度解耦注入在过渡平滑度上取得 30% 至 87% 相对提升与 64.4% 至 79.5% 偏好胜率代价是每种音色单独训练且参数增加 0.43% 。"
paper_digest_reader_sections: [{"heading":"单标签合成为何难以表达句内情感起伏","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EmoTra-TTS 双阶段连续控制总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多遍流混合合成帧对齐过渡数据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"时间 VAD 词元与方向幅度解耦注入","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"平滑过渡优势的评测证据与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"注入结构与固定尺度消融揭示失效边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现要点与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianchi Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zeyang Song"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianrui Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhipeng Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chenglin Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Steven Y. Guo"}]
paper_digest_abstract_sha256: "7eaf677768bf5052264dedcfea18bbfe62964852af1a0ec14ab10bfa41fc9145"
paper_digest_sidecars: {"citation.bib":{"sha256":"bf42ee68d950201d46862e291a527b61666585f04d3e5b4daed036a9416af119","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd1d4f80d341f3fa81ee1d40/citation.bib"},"citation.json":{"sha256":"12f7b66a00c4ba4043b63692efef08ce7e11b89498a09660f190cf9fc775c20e","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd1d4f80d341f3fa81ee1d40/citation.json"},"citation.ris":{"sha256":"c74065dd1b3ee9ee62759c77d74715864b3663eea4cf2455515311c728eaa8c6","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd1d4f80d341f3fa81ee1d40/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b9240e1022e19ebf9752e35361a16b6e6651cac692c3a630e3f2e6529ad38a92","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd1d4f80d341f3fa81ee1d40/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.736"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.736"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.736"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.736/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.736.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cf5d2fd7f42ce94b97d46e87e4f7d90798eedc5da313be28a96188cf16a81350"
paper_digest_api_reader_plan_sha256: "ab9600aa6db2d1eb26a20ef8776152dfe7344730fe8ea39705ea741050169be7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7a9fae247337e037b77c1b1faf1a1a33f18ff2a2547d893fecf833f8ecb9620"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8cba4de37e6433bd647cc84a3fe783616b7e4bd573fa358f41396d22b13b7f63"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6a9a55733ab8f14dfa0bf0a8a5018f23e5a522fce0554e6cb09bc92ed4a57ee9"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6304c44d344a20388b5e38a2c8ec1d1f80e37c51010b3d826d8f7c5a1aed391e"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "Adapter"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 句内平滑情感过渡语音合成的双阶段连续控制

> 英文题目：*EmoTra-TTS: Smooth Intra-Utterance Emotion Transitions for Speech Synthesis*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.736`
> DOI：`10.18653/v1/2026.emnlp-main.736`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.736/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.736.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Tianchi Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Zeyang Song：机构信息未能从会议 PDF 纯文本可靠映射
- Tianrui Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhipeng Li：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglin Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Steven Y. Guo：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 输入为文本 T 与取值于 [0, 1] 3 的起始情感向量 vinit 及结果情感向量 vres，输出为同一句内情感从起始平滑过渡到结果的语音。现有情感文本到语音系统多沿用单句单离散标签或静态嵌入，与情感动力学揭示的数秒内兴起、衰减与平滑过渡相冲突。球面 VAD 向量、解耦风格旋钮与词级离散控制仍停留于句级或词级，未建模连续时间轨迹，而大语言模型文本理解带来的隐式韵律变化既不可由用户显式控制，也不具备目标轨迹精度。根因有三：自然句内过渡语料稀缺且演员难以按指定起止与强度稳定演绎；现代大语言模型文本到语音分为韵律规划与声学实现两级，各需时间对齐的情感信号；向冻结解码器注入条件易超出预训练工作区间，而可学习软约束会被共适应绕过。

**核心思路与方法架构：** 与最接近的词级离散基线相比，增量在于保留 CosyVoice2 0.5B 主干并冻结解码器，新增帧对齐合成监督、时序 VAD 词元与帧级解耦注入。沿一条样本追踪：文本与起始词元 qinit、3 个均匀插值中间词元 qtra 及结果词元 qres 共 5 个 VAD 词元前置于文本，语言模型生成共享语音词元序列 sinit 以保证帧对齐。随后三次独立流解码分别以初始说话人嵌入与初始上下文、初始上下文加结果嵌入、结果嵌入与结果上下文得到 melinit、meltra 与 melres，经陡度 κ 为 12 的 Sigmoid 交叉淡化拼接，并在尾部追加纯结果段，Whisper large-v3 以字符错率阈值 τCER 为 0.10 过滤，词错率阈值 τWER 数值原文未说明，wav2vec2 情感识别模型标注 VAD。语言模型阶段投影网络将 3 维映射至 896 维并以重构至 1024 维语音情感表征的辅助损失约束，损失权重 λ 为 0.1。声码器阶段帧级 VAD 按 0.4 / 0.3 / 0.3 分段线性插值，复用冻结投影与重构模块，经可训练下投影与层归一化及固定尺度 ϵ 为 0.07 注入说话人通道，仅训练约 280K 参数加 160 个仿射参数，条件流匹配损失训练，分类器无关引导丢弃概率为 0.2，单遍解码合成。

**关键实验与核心代价：** 在 200 句独立测试集与总计 21 人部分重叠专业盲测中，以自然度平均意见分 MOS-Qua、情感充分度 MOS-Emo、过渡平滑度 MOS-Tra、说话人相似度 SIM、词错率 WER 与基音急动比 JR-F0 评测，EmoTra-TTS 以 MOS-Tra 3.63 ± 0.17 高于最强可比基线 Qwen3-TTS 提示拼接的 2.80 ± 0.18 与合成数据的 3.55 ± 0.15，情感充分度 MOS-Emo 3.52 ± 0.15 高于无流微调的 2.70 ± 0.17，自然度 MOS-Qua 3.54 ± 0.13 与 SIM 0.701 及 WER 1.77 保持可用，客观 JR-F0 0.025 ± 0.009 低于合成数据的 0.030 ± 0.014 与各基线的 0.036 ± 0.016 至 0.039 ± 0.018。消融显示仅语言模型微调将 MOS-Tra 从 2.32 ± 0.17 提升至 2.58 ± 0.18，再加流阶段至 3.63 ± 0.17，固定尺度 ϵ 为 0.10 时 MOS-Qua 跌至 2.59 ± 0.18 且 WER 升至 5.30，证实幅值边界。配对偏好中开源总体胜率为 67.5 % 至 79.5 %，对 GPT-4o mini TTS 总体 72.0 % 与 ElevenLabs v3 总体 64.4 %，原文报告过渡质量相对提升 30 %-87 %。代价为参数从 639M 增至 642M，增幅为原文报告的 0.43 %，实时因子 RTF 从 0.270 ± 0.022 变为 0.244 ± 0.010，时延从 1.75 ± 0.39 s 变为 1.74 ± 0.42 s，显存从 3.04 GB 变为 3.05 GB，RTF 降低源于生成音频变长而非合成加速，多遍合成管线仅用于离线数据生成。

**适用边界与深读导览：** 结论仅在 EmoVoice-DB 5 说话人 7 情感、每声线独立建模、英语事件驱动叙事测试集及上述盲测协议下成立，未验证任意未见说话人零样本泛化、多语种、细微 VAD 差异稳定性与非线性真实情感轨迹，离线四遍合成效率与流式部署差异另需实测。演示页可对照试听过渡连续性与基线边界拼接差异，不作听感臆断。欲深究投影与重构公式、方向与幅值解耦推导与七种注入结构失败分析，可查阅长文方法第 3.3 至 3.4 节、附录 E 表 8 与客观平滑度附录 D。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Liu-Tianchi/EmoTra-TTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单标签合成为何难以表达句内情感起伏

#### 情感动态与任务定义

情感动力学研究认为人类情感不是静态标签而是随时间连续展开的过程，包含强度上升、衰减与类别间过渡。环形模型与愉悦度唤醒度支配度框架把情感表示为连续空间，声学关联研究表明空间移动对应可感知的声学变化。同一句话内从愤怒转向高兴或从悲伤转向恐惧，需要韵律与音色的渐进变化，有声书叙事与影视配音对此类平滑过渡高度敏感，生硬拼接会显著损害自然度。

论文把任务定义为给定文本 \(T\)、起始向量 \(v_{init}\) 与结果向量 \(v_{res}\)，三维取值均在 0 到 1 区间内，合成整句时长内从起始向结果连续过渡的语音。采用三维连续表示而非离散标签有三点理由，一是离散类别可视为连续点，二是线段插值自然对应渐变，三是三轴各有声学关联，保证空间移动对应可听变化。测试句由大语言模型生成，覆盖至少 25 种情感对并标注饱和度较高的三维取值，源语料含 5 个说话人与 7 类情感，测试集与训练集相互独立。

测试句强调事件驱动而非直接点名情绪，如用街景与远处音乐暗示孤独消散，要求朗读者能以韵律与语气实现转变。生成提示限定每句 12 到 30 词，允许逗号与连词形成自然停顿，覆盖日常生活与社交互动等多类情境，并避免重复结构。来源语料本身完全由人工智能生成，不含真人录音，筛选时仅保留类别标签与预测分值相互一致的样本，接受区间有意放宽以容纳类内自然变异与估计不确定性。

#### 瓶颈与评测分解

现有路线存在 3 类瓶颈，一是数据稀缺，自然句内过渡在情感语料中极少，演员也难以精确控制起止时机与强度，二是双层控制需求，基于大语言模型的合成把韵律规划与声学实现分开，两者都需要帧级情感信号，三是幅度控制风险，向冻结解码器注入辅助信号易将其推离预训练工作区间，可学习的软约束易被共适应绕过。近期系统可借助文本理解隐式改变韵律，但这种变化既不受用户直接控制，也不具备实现指定起止情感所需的精度，中性提示、指令提示、分段拼接与词级控制均未解决连续轨迹建模问题。

评测同样需要分解，传统平均意见分难以区分音质与情感正确性，论文把听测拆为 MOS-Qua 只评自然度与音质、MOS-Emo 评起止情感是否正确、MOS-Tra 评过渡是否渐进，另设说话人相似度 SIM 与词错误率 WER，以及基频急动比 JR-F0 作为信号级客观补充。所有主观对比均采用盲测，隐藏系统身份并随机打乱顺序，盲测团队共 21 名评分者，涵盖研究者与非技术听众，主观评测每系统约 250 次打分，成对偏好每对约 6 倍重复覆盖，商业系统对比为补充研究，评分者部分重叠但不完全相同，故不宜与开源对比直接换算。

相似度基准取覆盖全部情感的 200 个样本平均嵌入，词错误率由公开语音识别系统转写后统计，基频急动比直接从基频曲线的二阶差分计算突变帧占比，三者与主观三分共同约束内容、音色与平滑度。盲测采用 1 到 5 分量表，分别给出自然度与音质、情感准确度与过渡自然度的评分标准与界面示例，系统身份隐藏且顺序随机打乱，以兼顾专家与普通听众的感知差异。

### EmoTra-TTS 双阶段连续控制总览

基座为 CosyVoice2-0.5B 模型包含文本语音语言模型与条件流匹配解码器两部分前者负责韵律规划后者负责声学实现论文冻结基座全部参数只新增 VAD 投影重建与注入模块参数增量约 0.43% 推理延迟几乎不变训练分为两阶段第一阶段微调语言模型侧 VAD 模块第二阶段只训练流解码器侧注入多层感知机与层归一化参数。

下图展示下部语言模型时间 VAD 词元与上部流解码器帧级注入的完整连接建议先沿箭头看主路径从文本与 VAD 输入到语音词元再到梅尔频谱再注意火焰与雪花标记区分可训练与冻结模块以及推理时不用的交叉影线分支。

[![原论文 Figure 2：Overview of the EmoTra-TTS. Lower part: LLM stage with temporal VAD tokens (§3.3).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-2.png)

*论文图 2：双阶段总览下部语言模型时间词元与上部流解码器帧级注入汇合（原论文 Figure 2）。*

下部输入以起始符开头依次接入起始过渡与结果 VAD 词元文本词元任务符与语音词元语音分词器与文本嵌入均冻结重建损失把 VAD 嵌入锚定到可感知的韵律表征上部把每帧 VAD 经冻结投影重建与下采样变为 80 维情感嵌入与说话人嵌入相加后送入流匹配模块经 HiFiGAN 声码器输出可控过渡语音右侧损失同时监督语音词元交叉熵与流匹配速度场。

推理时只需一次解码按初始保持线性过渡与结果保持 3 段比例插值帧级 VAD 无需多遍合成有效范数经固定尺度控制在与说话人范数相当水平实测延迟 1.74 s 与基座 1.75 s 接近实时因子 0.244 反而略低原因是生成音频更长而非速度提升多遍混合只用于离线构造训练数据。

### 多遍流混合合成帧对齐过渡数据

自然语料几乎不含同一句内情感过渡标注演员也难以在保持内容与韵律自然的同时精确控制过渡方向与强度论文的关键洞察是基于流的解码器对说话人与情感嵌入的调节与语言内容相对独立同一组语音词元可在不同情感条件下解码出时间对齐但情感不同的梅尔频谱这为梅尔域平滑混合提供了可能。

下图自上而下展示梅尔级交叉淡化选项中间 4 段波形与下部三行条件配置建议先看顶部 5 种淡化曲线形状再对照中部颜色渐变确认过渡位置最后看下部说话人嵌入提示条件与语音词元在各段是否共享。

[![原论文 Figure 1：Synthetic emotion transition data generation pipeline. Samples are available on the demo page.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-1.png)

*论文图 1：四段式合成过渡数据的梅尔混合与条件配置（原论文 Figure 1）。*

中间长条为合成的过渡波形第 1 段用初始情感嵌入与初始提示第 2 段保持初始提示与语音词元但换用结果说话人嵌入作为过渡桥第 3 段换用结果提示第 4 段在波形级直接拼接一段纯结果情感话语顶部 5 种候选曲线中对称 S 形在中心约 34 帧完成混合两端接近二值既保留纯情感区又避免线性混合的可闻拼接与过陡切换的硬跳变。

流程共享同一组由初始情感生成的语音词元保证帧级对齐质量过滤用 Whisper large-v3 识别当字符错误率超过 0.10 即丢弃并要求起止 VAD 切比雪夫距离不小于 0.35 最终覆盖全部情感对组合约 100,000 条按 90 / 10 划分训练与验证 VAD 标注来自预训练语音情感识别模型对参考语音的估计并经文献区间交叉过滤。

### 时间 VAD 词元与方向幅度解耦注入

#### 语言模型侧时序词元与训练目标

语言模型侧把三维连续向量经两层投影映射到 896 维嵌入空间，中间经层归一化稳定从 3 维到高维的跨模态扩展，隐层宽度为 256 维，目标嵌入宽度为 896 维。除起止端点外，在两者线段上均匀采样 3 个中间点，共 5 个情感词元前置于文本之前，以兼顾过渡分辨率与避免过度条件稀释对文本的注意力。输入序列按情感词元、文本、任务、语音词元依次排列并以起始与结束符界定，使过渡轨迹显式进入自回归规划。训练损失为语音词元交叉熵加权重 0.10 的隐藏重建损失，后者为起止两端各一项绝对值误差之和，把端点嵌入映射回 1,024 维情感表征，防止投影落入数值可分但听感无意义的区域，重建映射把高维嵌入锚定到可感知的韵律与情感表征。

帧级条件沿时间分段线性插值构造，前 40% 保持起始取值，中间 30% 线性过渡，后 30% 保持结果取值，与合成训练数据的 3 段时序结构一致，保证训练监督与推理条件同形。每一帧三维向量经冻结的投影与重建得到 1,024 维表征，再经可训练下采样变为 80 维，与 80 维说话人嵌入相加，沿时间堆叠为 \(B × 80 × T\) 张量送入流解码器。第一阶段学习率取 1.0 乘 10 的负 5 次方并设梯度截断为 5.0，中间词元数量取 3 个，重建权重取 0.10，均为附录披露的固定取值，冻结复用保证同一三维取值在两阶段产生一致中间表示。

#### 流解码器侧帧级注入与幅度解耦

流解码器输入为噪声梅尔、语言均值、说话人通道与提示条件 4 路，论文选择经说话人通道注入，因说话人与情感同属如何说而不改变说什么，简单相加无需改动解码器结构。注入形式为固定尺度乘以层归一化输出，方向由多层感知机学习，幅度被重归一化锁定，有效范数 0.626 与说话人范数 0.622 相当，实测 0.667 约为 1.07 倍，远低于导致内容崩溃的 2 倍至 5 倍区间。下采样结构为 1,024 维到 256 维经非线性到 80 维，输出层零初始化保证起始注入为零，层归一化仿射参数共 160 个且恒等初始化，不会抬升注入幅度。零起始与恒等初始化使训练初刻不改变基座输出，随后逐步建立情感调制。

两阶段训练完全解耦，第一阶段预计算语音词元后，第二阶段冻结解码器全部参数，只更新下采样分支与层归一化仿射参数，总量约 280K，梯度只经注入分支回传，不扰动基座韵律与内容能力。流匹配目标为预测从噪声到目标梅尔的插值速度场，分类器无关引导以 0.20 概率随机丢弃条件，以增强条件依赖的稳健性。该设计把韵律规划留给语言模型，把声学实现留给帧级调制，两者在同一三维取值下产生一致的中间表示，形成互补控制，结构约束使幅度可控而方向自由学习。

### 平滑过渡优势的评测证据与代价

评测用 200 条独立测试句与训练集无重叠 10 位评分者每系统约 250 次打分完成率约 94% 偏好测试 11 位评分者 160 对约 6 倍覆盖商业补充测试 12 位评分者 80 对约 8 倍覆盖说话人相似度以 200 个样本均值嵌入为参考词错误率由 Whisper large-v3 计算所有试听隐藏身份并随机排序。

#### 开源拼接路线为何断裂明显

中性提示在 MOS-Qua 上最高达 4.02 但情感与过渡分最低指令提示 MOS-Emo 在 2.48 至 3.33 之间过渡仍弱分段拼接中 MOSS-TTS 情感达 3.89 但过渡仅 1.94 生动情感反而放大边界不连续 WeSCon 词级控制过渡为 2.39 所有离散方案过渡均不超过 2.80 合成数据达情感 4.05 与过渡 3.55 完整模型以单遍连续插值取得过渡 3.63 为全部最佳。

下图为与 4 组拼接与词级对照的一对一偏好条形图建议先看横轴胜率与右侧 95% 置信区间再看一致性统计注意 4 条下限均超过 60% 远高于 50% 随机水平。

[![原论文 Figure 3：Paired preference of EmoTra-TTS over four baselines in Categories (d) and (e) of Table 2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8fc5b85b6052/figure-3.png)

*论文图 3：与四组拼接词级对照的一对一整体偏好胜率（原论文 Figure 3）。*

像素显示 EmoTra-TTS 对 Qwen3-TTS 胜率 67.5% 区间为 61.2% 至 73.2% 对 MOSS-TTS 胜率 79.5% 区间为 73.7% 至 84.2% 对 CosyVoice2 胜率 76.8% 对 WeSCon 胜率 75.2% 一致性在 63.5% 至 71.6% 之间 4 组均无例外说明整体偏好稳定并非单条突出。

#### 商业系统偏好与推理开销

商业补充测试把自然语言指令的 GPT-4o mini TTS 与离散标签的 ElevenLabs v3 分开比较两者采用部分重叠但不相同的评分者与样本对因此只构成各自与 EmoTra-TTS 的有效对比不可与开源偏好直接横向比较。

| EmoTra-TTS vs. | Win | Emo. & Tra. 95% CI | Agr. | Win | Overall 95% CI | Agr. |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-4o mini TTS | 74.5% | [69.5, 78.9] | 67.7% | 72.0% | [66.9, 76.6] | 63.8% |
| ElevenLabs v3 | 70.5% | [65.2, 75.3] | 63.5% | 64.4% | [59.0, 69.5] | 60.7% |

数据显示情感与过渡维度胜率分别为 74.5% 与 70.5% 整体偏好为 72.0% 与 64.4% 全部 95% 区间下限高于 50% 一致性在 60.7% 至 67.7% 之间商业系统在细粒度连续过渡上仍落后标签式切换需人工或大语言模型辅助布放标签进一步限制了连续性。

效率测试用 100 句加 5 句热身平均句长 13.9 词下表对比基座多遍合成数据与完整模型的实时因子延迟参数与显存。

| System | RTF↓ | Latency (s)↓ | Params | ∆Params | Mem. |
| --- | --- | --- | --- | --- | --- |
| CosyVoice2 | 0.270 ± .022 | 1.75 ± .39 | 639M | – | 3.04 GB |
| Synth. Data | 0.397 ± .045 | 2.92 ± .47 | 639M | +0.00% | 5.09 GB |
| EmoTra-TTS | 0.244 ± .010 | 1.74 ± .42 | 642M | +0.43% | 3.05 GB |

完整模型参数 642M 增量 0.43% 延迟 1.74 s 与基座 1.75 s 基本持平显存 3.05 GB 与 3.04 GB 相当实时因子 0.244 低于基座 0.270 主因是生成音频更长合成数据需 4 倍流推理延迟达 2.92 s 显存 5.09 GB 只适合离线构造训练集。

#### 基频急动比客观印证

为摆脱纯听感争议论文引入基频二阶差分突变帧占比 JR-F0 自适应阈值逐句计算越低表示韵律演化越平滑下表对比完整模型合成数据与 4 组拼接词级对照。

| System | JR-F0 ↓ |
| --- | --- |
| EmoTra-TTS (Ours) | 0.025 ± 0.009 |
| Synthetic data (Ours) | 0.030 ± 0.014 |
| Qwen3-TTS (Hu et al., 2026) | 0.036 ± 0.016 |
| WeSCon (Wang et al., 2025a) | 0.038 ± 0.017 |
| MOSS-TTS (MOSS-TTS Team, 2026) | 0.038 ± 0.017 |
| CosyVoice2 (Du et al., 2024) | 0.039 ± 0.018 |

完整模型 JR-F0 为 0.025 低于合成数据 0.030 与其余对照 0.036 至 0.039 差异均在 p 小于 0.001 水平显著有趣的是连续帧级 VAD 调节甚至平滑于自身训练数据因后者仍残留 4 段混合的拼接痕迹而推理侧为全局连续插值。

### 注入结构与固定尺度消融揭示失效边界

附录共比较 7 种注入结构，本文精简展示关键两行，另设固定尺度与双阶段消融以定位幅度与阶段贡献。

#### 注入结构对比

下表对比最简线性相加与方向幅度解耦方案，两者均冻结解码器，后者以层归一化锁定幅度。

| Variant | Quality Evaluation MOS-Qua | SIM | WER | Emotion Evaluation MOS-Emo | MOS-Tra |
| --- | --- | --- | --- | --- | --- |
| Linear | 3.60 ± 0.12 | 0.707 | 1.65 | 3.39 ± 0.15 | 3.33 ± 0.16 |
| Dir–Mag (ours) | 3.54 ± 0.13 | 0.701 | 1.77 | 3.52 ± 0.15 | 3.63 ± 0.17 |

线性方案音质评分为 3.60，相似度为 0.707，词错误率（WER）为 1.65，情感仅为 3.39，过渡仅为 3.33。解耦方案音质评分为 3.54，相似度为 0.701，词错误率（WER）为 1.77，情感为 3.52，过渡为 3.63。原文另报告无约束多层感知机范数达说话人 2 倍，特征调制达 3 至 5 倍，均导致内容崩溃，硬截断则抑制梯度。

#### 固定尺度与双阶段贡献

下表固定其他结构，只变固定尺度，3 个取值分别为 0.04、0.07 与 0.10，对应有效范数分别为 0.358、0.626 与 0.894，说话人范数约 0.622。

| ϵ | Eff. norm | Quality Evaluation MOS-Qua | SIM | WER | Emotion Evaluation MOS-Emo | MOS-Tra |
| --- | --- | --- | --- | --- | --- | --- |
| 0.04 | 0.358 | 3.60 ± 0.12 | 0.706 | 1.69 | 3.46 ± 0.15 | 3.31 ± 0.16 |
| 0.07 | 0.626 | 3.54 ± 0.13 | 0.701 | 1.77 | 3.52 ± 0.15 | 3.63 ± 0.17 |
| 0.10 | 0.894 | 2.59 ± 0.18 | 0.491 | 5.30 | 2.34 ± 0.17 | 1.85 ± 0.17 |

固定尺度为 0.04 时音质评分为 3.60，过渡评分为 3.31。固定尺度为 0.10 时音质评分为 2.59，相似度为 0.491，词错误率（WER）为 5.30。固定尺度为 0.07 时过渡评分为 3.63，为最优。实测注入范数为 0.667，约为说话人 1.07 倍。双阶段消融中仅语言模型微调过渡评分由 2.32 升至 2.58，加入流微调后跃升至 3.63。

### 适用边界复现要点与选型建议

#### 说话人与动态建模的局限

当前验证限于 EmoVoice-DB 的 5 个说话人与 7 类情感，每种声音单独训练模型，尚未展示对任意未见说话人的零样本泛化。该局限主要涉及说话人与语种泛化而非过渡机制本身，若需多语种多说话人部署，需在更大语料上引入提示语音条件并重新校准三维接受区间。源语料经预训练情感识别模型估计连续分值，仅保留标签与预测相互一致的样本，以剔除误标或声学模糊样本，过滤区间有意放宽以容纳类内自然变异与估计不确定性。

控制稳定性对细微三维差异仍不一致，更丰富过渡数据可能改善。当前分段线性插值只是情感动力学一阶近似，更复杂的非线性轨迹如先保持后加速或多段起伏尚未建模，对叙事高潮与转折的拟合能力有待检验。冻结生成模型中辅助条件容忍边界的正式刻画仍是开放问题，论文以范数相当给出经验安全区，但阈值是否随基座规模、内容长度与音色变化未知，实际选型应先在目标音色上复测 0.04 至 0.10 扫描并监控词错误率与相似度突变，而非直接沿用 0.07。

效率测试集共 100 句并另设 5 句预热不计入统计，平均句长 13.9 词，中位句长 13 词，句长分布在 9 到 21 词之间，共计 1,391 词。多遍合成需 4 倍流解码且显存升至 5.09 GB，远高于单遍解码的 3.05 GB。两套商业系统的成对比较共花费 11 美元，维度区分情感与过渡偏好和总体偏好，协议见附录而不与开源成对结果直接换算。

#### 复现与责任使用

复现需注意训练分两阶段且第二阶段预计算第一阶段语音词元，超参数与附录一致，固定尺度取 0.07 使有效范数与说话人范数相当。第一阶段优化器步长取 1.0 乘 10 的负 5 次方并设梯度截断为 5.0，第二阶段设 2 倍梯度累积，合成时交叉衰减陡度取 12，3 段占比取 60%、15% 与 25%，质量过滤阈值取 0.10，最小三维变化阈值取 0.35。论文给出合成与训练流程链接与试听页地址，是否长期维护原文未进一步说明，建议先试听起止情感正确性与过渡自然度，再对比拼接对照的边界断裂，以建立听感锚点。

数据与伦理方面，所有训练数据均由公开情感语料经多遍流混合合成，不含真实人声录音与私人上传数据，发布的数据与模型检查点不含可识别个人信息。完整代码限于非商业学术研究，情感合成存在生成误导性音频的风险，应限于学术研究并加强人工审核。测试句与情感标注由大语言模型按结构化提示生成，语言润色亦借助模型完成，实验设计、模型开发与结论均由作者作出，效率评测显示附加参数仅 0.43% 且时延接近基座，多次流推理的合成流程仅用于离线生成。

第一阶段设 3 个中间过渡词元连同起止词元共 5 个，投影隐层取 256 维，语言模型嵌入取 896 维，情感特征取 1024 维，辅助权重取 0.1。第二阶段冻结解码器，仅训练下采样多层感知与层归一化仿射参数，映射为 1024 到 256 再到 80 维且末层零初始化，固定尺度有效范数约 0.626，与说话人范数约 0.622 相当，实测注入范数约 0.667 为其 1.07 倍，远低于直接相加膨胀至约 2 倍的失效区间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：梅尔维度 80 帧率步长与采样率原文未披露固定尺度 0.07 有效范数 0.626 与说话人范数 0.622 相当过渡分段 40% 30% 30% 合成混合比 60% 15% 25% 推理实时因子 0.244 延迟 1.74 s
- **训练与评测数据**：源语料 EmoVoice-DB 含 5 个说话人与 7 类情感经文献区间交叉过滤合成约 100,000 条全情感对过渡语音按 90 / 10 划分训练与验证评测用 200 条独立叙事句覆盖至少 25 种情感对
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时仅说明多卡并行每小时可合成数千条过渡样本第二阶段仅训练约 280,000 参数与 160 个仿射参数
- **核心超参数与配置**：第一阶段 Adam 学习率 1.0 × 10 的负 5 次方梯度截断 5.0 中间 3 个过渡词元共 5 个隐藏权重 0.1 维度 256 896 与 1,024 第二阶段 Adam 累积 2 步分段 0.4 0.3 0.3 固定尺度 0.07 丢弃概率 0.2
- **推理速度与部署开销**：完整模型 642M 参数增量 0.43% 延迟 1.74 s 实时因子 0.244 显存 3.05 GB 与基座基本持平合成数据需 4 倍流推理延迟 2.92 s 显存 5.09 GB 仅适合离线使用
- **开源产物与协议状态**：论文正文给出代码仓库链接与试听页链接是否由作者持续维护与公开许可原文未进一步说明第三方镜像本次可达仅证明链接被提及不证明作者已开源
- **附录与补充材料要点**：附录含训练细节交叉淡化五曲线听感比较客观平滑度定义七种注入结构失效分析许可限于非商业学术研究失效案例含解码器漂移内容崩溃幅度失配等

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 7.3/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.736`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.736/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.736.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.736`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：EmoTra-TTS以MOS-Tra 3.63±0.17高于最强可比基线2.80±0.18与合成数据3.55±0.15，并附95%置信区间与JR-F0显著性检验。

- 核心优势：七种注入结构直接对比与双阶段消融及固定尺度ϵ边界验证，明确情感说话人范数比约1.0为安全工作区。

- 核心优势：冻结CosyVoice2-0.5B下复用投影重构的方向幅值解耦帧级注入设计完整，给出投影重构与流匹配公式及训练配置。

- 主要短板：200句测试集由ChatGPT-5.2内部生成，商用对比采用部分重叠评分者池与不同样本对不可直接比较，且交叉淡化仅作者非正式试听选定。

- 主要短板：代码仓库HTTP200但未确认开放资源，模型权重与约100K合成数据均无独立下载链接，承诺验收后发布。

- 主要短板：附录虽披露合成与两阶段超参及评测协议，但批量大小训练步数硬件与解码搜索细节均未说明。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
