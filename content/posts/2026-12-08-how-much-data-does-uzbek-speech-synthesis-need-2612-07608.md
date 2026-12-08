---
title: "How Much Data Does Uzbek Speech Synthesis Need? Fine-Tuning F5-TTS Versus Training VITS"
date: 2026-12-08
draft: false
tags: [文本到语音, 语音可懂度评估, 迁移学习, 流匹配, 低资源]
categories: [论文速递]
description: "论文以嵌套 1 到 30 小时单人语料与固定更新预算对照微调 F5-TTS 与从零训练 VITS，发现 1 小时微调平均 CER 1.96% 与 WER 8.24% 已接近 30 小时且各尺寸显著更可懂，但合成慢 19 倍而听感 MOS 3.62 到 3.78 无显著差异。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07608"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "乌兹别克语合成需要多少小时：微调 F5-TTS 与从零训练 VITS 的对照"
paper_digest_original_title: "How Much Data Does Uzbek Speech Synthesis Need? Fine-Tuning F5-TTS Versus Training VITS"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07608v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07608v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07608v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.intelligibility","label":"语音可懂度评估"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"setting","id":"setting.low-resource","label":"低资源"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "论文以嵌套 1 到 30 小时单人语料与固定更新预算对照微调 F5-TTS 与从零训练 VITS，发现 1 小时微调平均 CER 1.96% 与 WER 8.24% 已接近 30 小时且各尺寸显著更可懂，但合成慢 19 倍而听感 MOS 3.62 到 3.78 无显著差异。"
paper_digest_reader_sections: [{"heading":"为乌兹别克语录新声音：小时数如何决定成本与路线","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"嵌套子集与固定更新预算下的双路线对照设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"字符输入的两系统规格、训练冻结边界与推理路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"30 小时终点可懂度与 1 到 30 小时曲线的公平对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"子集波动、训练步数与静音截断伪影的归因","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"听感无差异、字母改革与复现选型的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Dept. of Robotics and Intelligent Systems, Tashkent University of Information, Technologies named after, Muhammad al-Khwarizmi, Tashkent, Uzbekistan"],"name":"Ilyos Khujayarov"},{"affiliations":["Dept. of Robotics and Intelligent Systems, Tashkent University of Information, Technologies named after, Muhammad al-Khwarizmi, Tashkent, Uzbekistan"],"name":"Mannon Ochilov"}]
paper_digest_abstract_sha256: "cf0b15dea213625dd513fbe79a4a7a58349111448a6f4a3f6099123fa26e0c00"
paper_digest_sidecars: {"citation.bib":{"sha256":"501699eee658e160ecc8e5479a4202fb47566d98106f6b734510a392d408b1ac","url":"/audio-research-portal/client/papers/2026-12-08/2612-07608/citation.bib"},"citation.json":{"sha256":"b03da560d3b3f02d88aefeb99cae9577106a0e1f5b2b583baf8dd06e0f5d0c3b","url":"/audio-research-portal/client/papers/2026-12-08/2612-07608/citation.json"},"citation.ris":{"sha256":"d3d877054086ddc41ddf04b68599b5c93a8b8108f7febaf5c2c687769a04f10d","url":"/audio-research-portal/client/papers/2026-12-08/2612-07608/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e43201a79bd96a4bbc96ba1c1da87d36c78708a8a4750117e9f37f9713531b2f","url":"/audio-research-portal/client/papers/2026-12-08/2612-07608/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "774822b8b7ff288bb543a5e9255b1f1a4be3b7eac0538c4f89e48df95293a38a"
paper_digest_api_reader_plan_sha256: "438787f7afc1bd7c25987906937134913f2e4c2c582e0895aa10927cbbff0a3d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8f0108c35190fc9009e4d9675a214eb1a4920abc87e9940912132df40e02fc1a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e192fa09b7d54f044630519f285212bbe0581b25c6802ca0e7834ec8f0414ccd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b357a1fd2feb8f8645abc83d91d85687422db86772cbb0082bd7561801224b29"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4cf94b442d7f4d4acc86d24b7f0ee5cdf58ead0f01480ab8f5694657992987c7"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 乌兹别克语合成需要多少小时：微调 F5-TTS 与从零训练 VITS 的对照

> 英文题目：*[How Much Data Does Uzbek Speech Synthesis Need? Fine-Tuning F5-TTS Versus Training VITS](https://arxiv.org/abs/2612.07608v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音可懂度评估](/audio-research-portal/papers/?concept=task.intelligibility)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 5.4/10 | 技术严谨 7.4/10 | 实验充分 6.2/10 | 清晰度 6.5/10 | 影响力 4.9/10 | 开源 6.0/10 | 可复现 8.6/10 | 工程/实践 7.9/10


## 👥 作者与机构

- Ilyos Khujayarov：Dept. of Robotics and Intelligent Systems, Tashkent University of Information, Technologies named after, Muhammad al-Khwarizmi, Tashkent, Uzbekistan
- Mannon Ochilov：Dept. of Robotics and Intelligent Systems, Tashkent University of Information, Technologies named after, Muhammad al-Khwarizmi, Tashkent, Uzbekistan

## 📌 核心摘要

**问题与瓶颈：** 乌兹别克语有超过 3000 万使用者，电话服务、无障碍朗读与导航教育都需要本族语语音，但公开语料多为识别而建，唯一公开的 MMS-TTS 模型训练于宗教录音并期待西里尔输入且只生成 16 kHz 音频。新建自有声音的主导成本是单说话人朗读与逐句校对，究竟需要 1 小时还是 20 小时尚无定论。从零训练的 VITS 需仅从目标说话人学习对齐、发音与波形生成，而大规模预训练的 F5-TTS 在适配前对乌兹别克语文本基本不可懂。2026 年修订拉丁字母法与缺乏本地听测基建，使跨语言迁移能省多少数据与评测管线是否可靠成为现实瓶颈。

**核心思路与方法架构：** 本文增量是在相同更新预算下对嵌套 1 小时至 30 小时 FeruzaSpeech 子集同时微调 F5-TTS 与从零训练 VITS，保留各自输入输出与优化目标不变。F5-TTS 由字符词表生成 100 维对数梅尔谱，再经 Vocos 声码器得到 24 kHz 波形，全模型约 336 M 参数，推理需 32 步求解与 6 s 至 9 s 同说话人提示音，全程离线合成。VITS 在小写字符集上读入 513 点线性谱并以 80 维梅尔谱计算重建损失，经时长预测器与 HiFi-GAN 生成器直接输出 22.05 kHz 波形，生成器约 36.3 M 参数而推理使用 29.1 M 参数，无需提示音。乌兹别克语拉丁正字法接近音位且多数字母已见于英文预训练，使微调只需重学字符到声音映射而韵律声学沿用预训练，直击小数据适配根因。

**关键实验与核心代价：** 在同一 200 句保留测试集与乌兹别克语识别器转写下，以词错误率 (word error rate, WER, 越低越好 ↓) 为主指标对比最强可比基线，30 小时最终系统微调 F5-TTS 为 7.22%，确定性时长 VITS 为 8.70%，VITS 比 F5-TTS 高 1.48 个百分点，零样本 MMS-TTS 为 11.05%，比 F5-TTS 高 3.84 个百分点且区间不含零。统一以 200k 次更新比较数据量时，字符错误率 (character error rate, CER, 越低越好 ↓) 与 WER 上 F5-TTS 在 1 小时三子集平均 1.96% 与 8.24% 已接近 30 小时 1.44% 与 7.16%，而 VITS 从 1 小时 3.57% 与 14.48% 降至 30 小时 1.91% 与 9.42%，两者配对 WER 差从 7.11 个百分点收窄至 2.25 个百分点但各尺寸区间均不含零。19 位母语者听测中平均意见分 (mean opinion score, MOS, 越高越好 ↑) 为录音 4.08，F5-TTS 3.62、VITS 3.65 与 MMS-TTS 3.78 三者间无显著差异。代价上 VITS 以实时率 0.0027 比 F5-TTS 的 0.051 快约 19 倍，中位单句合成 26 ms 对 539 ms，关键消融显示确定性时长比原始随机时长在 800k 步降低 WER 2.05 个百分点，而工具默认静音裁剪曾把 20 小时模型 CER 从 2.40% 膨胀至 28.62%。

**适用边界与深读导览：** 结论仅在单女性朗读、同一语料内抽取的测试句、固定更新预算与乌兹别克语识别器计分下成立，未覆盖多说话人、自发语音、长文本韵律与端侧部署，听测仅 19 人且转写句集不重叠而不宜跨条件比较。由于两系统均为字符级，2026 年字母改革可由确定性前端转换器映射旧拉丁文、新拉丁文与西里尔文到新字母表示而无需重训。欲深究训练配置可查方法与配置章节，数据量曲线与区间可查数据量实验图表，截断诊断可查静音裁剪小节，字母误差与听测细节可查语言分析与听测小节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ilyoskaist/uzbek-tts-data-requirements> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为乌兹别克语录新声音：小时数如何决定成本与路线

乌兹别克语有超过 30,000,000 名使用者，是乌兹别克斯坦的国语，银行与运营商电话服务、读屏软件、导航与教育都需要本族语语音。现有开放语料多为识别而建，包括众包录音、105 小时乌兹别克语音语料与 60 小时单人朗读 FeruzaSpeech，唯一公开合成模型 MMS-TTS 训练于宗教录音，期待西里尔输入且输出 16 kHz 音频，同样仅限非商业使用。需要自有声音的机构必须自行录制与训练，而录音室录制与逐句校对是主导成本，常用单人库 LJSpeech 约 24 小时，乌兹别克语究竟需要 1 小时还是 20 小时以上，此前没有公开发表的研究回答，答案直接决定录音时长与项目预算。

#### 需求背景与录制代价

乌兹别克语属于突厥语族葛逻禄分支，为黏着语，语法关系依靠后缀串表达，同一词干呈现大量表层形态，数字日期与缩写必须连同格与领属后缀一起读出，例如 5-martda 读作 beshinchi martda。该语言已经失去多数突厥语言的元音和谐，拉丁拼写接近音位，字符级建模无需音素转换器即属合理选择。语料转写遵循 1995 年拉丁正字法，但混入旧拼写与零散西里尔字母，撇号写法多达 6 种以上，训练前需要统一为 o‘ 与 g‘ 及喉塞音，评测用参考文本则保持原样，旧式 erda 与 etishi 与现行 yerda 与 yetishi 之差也会抬高绝对错误率。

训练使用 FeruzaSpeech 训练划分共 11444 句约 52.09 小时，音频统一转为 24 kHz 单声道并裁剪边缘静音与峰值归一，转写按乌兹别克语规则统一杂散西里尔字母与多种撇号写法，并把数字日期百分比与金额连同后缀读出。超过 20 秒的长句先行搁置，再按信噪比不低于 20 dB、语音占比、语速、文本长度与削波条件筛选，取信噪比最高者组成 30 小时集合。扣除 20 句验证与提示音频后，训练集为 7787 句共 29.95 小时，平均每句 13.8 秒，为后继嵌套抽样提供同一母集。

为分离数据量效应，在同一母集内构造嵌套随机子集，包含 1 小时、2.5 小时、5 小时、10 小时、20 小时与 30 小时共 6 档，对应 261 句至 7787 句，较小子集完全包含于较大子集并固定更新预算，抽样随机种子为 0。测试集为 200 句时长 3 秒至 12 秒的保留语句，不与任何训练子集重叠，其中 1 小时条件对微调路线重复 3 个随机子集并报告均值与离散程度。可懂度由约 1600 小时乌兹别克语数据微调的识别模型转写合成语音并在语料级统计，以 2000 次自助重抽样给出 95% 置信区间与成对差异区间。

#### 路线分工与当年文字环境

第一条路线是从零训练紧凑端到端模型 VITS，不依赖外部数据，合成很快，也是 MMS-TTS 的技术基础。该模型在小写字符上训练，词表仅 34 个符号并交错空白符，编码器读取 513 维线性频谱并以 80 维梅尔谱计算重构损失，配合随机时长预测与波形生成器对抗训练，一次学会对齐、发音与声学。生成器约 36.3 M 参数，推理使用 29.1 M 参数，判别器约 46.7 M 参数，批量为 32 句，主模型训练 804189 步约 74.9 小时，子集统一训练 200000 步，推理时无需提示音频，时长噪声系数取 0 即确定性时长可懂度最高。

第二条路线是微调大规模预训练模型 F5-TTS，该模型为 22 层扩散变换器，约 336 M 参数，模型维度为 1024，具有 16 个注意力头，生成 100 维对数梅尔谱再经声码器成波，预训练语料仅含中文与英文，缺少 q 与 g‘ 与 x 等小舌辅音。预训练已经带来流畅韵律与模仿提示音色的能力，微调主要补足乌兹别克语字符到声音的映射，而多数拉丁字母已见于英文预训练，因而少量数据即可学会。微调采用小学习率与千步热身后线性衰减，每批约 102 秒音频，在单卡上以半精度训练 227200 步，推理需要 32 步求解，合成耗时约为 VITS 的 19 倍，且需要 6 秒至 9 秒提示音频。

两条路线合成同一 200 句测试语句，参考与假设经同样归一化后统计 CER (字错误率) 与 WER (词错误率)，归一化包括转写为拉丁字母、数字读出、小写化并去除标点与撇号。说话人相似度以 SIM (余弦相似度) 衡量，预测自然度以 UTMOS (预测平均意见分) 为参照，速度以 RTF (实时系数) 在同一显卡上衡量，输出重采样至 16 kHz 后评分。除特别说明外均比较最终检查点而不按测试集挑选，所有 VITS 输出均按模型直接产生波形评分，不做任何后处理。

#### 受控比较与待答问题

这一问题因两件事而紧迫。其一是 2026 年 10 月 21 日签署的 O‘RQ-1184 号法律引入 28 个字母修订拉丁字母，以 ö 与 ğ 与 ş 与 ç 改写原来双字母与修饰符，2027 年 4 月生效后旧拉丁、新拉丁与西里尔将在多年内混用。由于两条路线都面向字符，前端确定性转换即可统一为新字母内部表示，无需重新训练，语料也可整体转写。新字母为每个受影响音位各设一个字符并消除 sh 歧义，除借词中个别西里尔字母需按上下文规则处理外转换精确，转换器与测试已随代码公开。

其二是乌兹别克语缺少成熟听测小组与验证过的 MOS (平均意见分) 预测器，可懂度常用乌兹别克语识别器自动衡量，若合成后处理存在缺陷，胜负可能由流程决定。常用工具默认静音裁剪以 0.8 秒窗口与 0.2 秒步长扫描波形并在阈值下截断后补零，原为去除尾部静音，却会在句内长停顿时丢弃后续语音，使单句贡献数百个字符错误。听测采用拉丁方设计，19 名母语人对 30 句的 4 种条件评分并转写部分语句，以受试者内比较检验自然度差异，转写仅作参考而不用于条件比较。

论文因此提出 4 个研究问题：达到 30 小时可懂度各需多少小时，在给定小时下谁更可懂并与公开模型相比如何，可懂度差异是否转化为母语人感知的自然度差异，训练与运行各花费多少并残留哪些本族语错误。早期工作只在 30 小时单点比较两者，本文扩展为受控研究，固定更新预算并给出成对自助区间与 95% 置信区间。1 小时微调平均达到 CER 1.96% 与 WER 8.24%，与 30 小时相差约 1 个百分点，VITS 在每一档落后 2.3 至 7.1 个百分点，20 小时档曾因截断虚高至 28.62%，关闭后处理后回落至 2.40%，19 名母语人听测给出三系统 MOS 3.62 至 3.78，录音为 4.08，自然度并无显著差异，单次微调约 12.6 小时而 VITS 子集约 18.7 小时。

### 嵌套子集与固定更新预算下的双路线对照设计

数据起点是 FeruzaSpeech 训练划分 11,444 句 52.09 小时单女性文学与新闻朗读，音频转 24 kHz 单声道并去边缘静音与峰值归一化，转写经乌兹别克专用规则归一化，把杂散西里尔与非本族字符转写，统一至少 6 种写法的 o‘ 与 g‘ 省略符，并把数字日期百分比金额按后缀发音展开。长于 20 秒的句子搁置，再按信噪比不低于 20 dB、语音占比、语速、文本长度与削顶标准过滤，按信噪比取高者到 30 小时，去除 20 句验证与提示句后剩 7,787 句 29.95 小时，平均时长 13.8 秒。嵌套子集以种子 0 随机抽取 1 小时 261 句、2.5 小时 655 句、5 小时 1,295 句、10 小时 2,595 句、20 小时 5,209 句，全集为 30 小时点，测试集另取通过筛选但未入训练的 200 句 3 到 12 秒，种子 0 且与各子集无重合。

要一次看清公平性从何而来，可沿箭头读下图左侧语料如何变为嵌套包含子集，中部 2 分支如何共享更新预算而非轮数，右侧如何用同一 200 句与同一识别器与成对统计与听测同时检验可懂度、自然度、速度与公开基线。

[![原论文 Figure 1：Experimental design. Both systems are trained on the same nested subsets with a fixed update…](https://arxiv.org/html/2612.07608v1/figures/fig1_design.png)](https://arxiv.org/html/2612.07608v1/figures/fig1_design.png)

*论文图 1：从语料筛选到双路线训练再到同一 200 句评测的对照流程（原论文 Figure 1）。*

像素显示 5 个方框自左向右连接。最左 FeruzaSpeech 标明单女性 52 小时朗读加归一化与质量筛选，次左 TTS 语料标明 29.95 小时 7,787 句与嵌套包含 1 包含于 2.5 包含于 5 包含于 10 包含于 20 包含于 30 小时。中上蓝色为 F5-TTS v1 Base 微调 227.2k 更新且各尺寸同学习率计划，中下黄色为 VITS 从零训练 200k 步主运行 800k 步。最右绿色为同一评测，含 200 句保留测试、乌兹别克语识别得到 CER (字错误率) 与 WER (词错误率)、SIM (说话人相似度) 与 UTMOS 预测分与 RTF (实时系数)、成对自助法、4 系统 MOS 听测加 MMS-TTS 零样本基线。固定更新意味着小子集经历更多轮次，从而分离数据量与训练量。

### 字符输入的两系统规格、训练冻结边界与推理路径

两系统都用字符而不用音素器，因为乌兹别克拉丁正字法接近音位。F5-TTS v1 Base 为 22 层扩散 Transformer，维度 1,024，16 头，约 336,000,000 参数，生成 100 维对数梅尔谱再经 Vocos 声码器成波，保留 2,545 符号字符词表并把两种省略符映射到 ASCII 省略符，覆盖归一化文本。VITS 用 Coqui TTS 按小写字符训练，词表仅 34 符号并交错空白符，后验编码器读 513 维线性谱，重建损失用 80 维梅尔谱，生成器 36,300,000 参数而推理用 29,100,000 参数，另有多周期与多尺度判别器 46,700,000 参数。微调只更新 F5-TTS 而复用 Emilia 检查点，VITS 则随机初始化并同时更新生成器与判别器。

下表并排给出初始化、参数量、输入输出、批量、学习率、更新数与推理提示的完整清单，可直接看出大模型微调与小模型从零训练在相同更新预算下真正改变了什么。

|  | F5-TTS (fine-tuned) | VITS (from scratch) |
| --- | --- | --- |
| Initialization | Emilia checkpoint | random |
| Parameters | ≈336 M | 36.3 M + 46.7 M disc. |
| Input | characters (2,545 vocab.) | characters (34 vocab.) |
| Output | 24 kHz, 100 mel + Vocos | 22.05 kHz waveform |
| Updates (subsets) | 227,200 | 200,000 |
| Updates (30 h model) | 227,200 | 804,189 |

表中 F5-TTS 以 Emilia 检查点初始化而 VITS 随机初始化，参数为约 336,000,000 对 36,300,000 加 46,700,000 判别器，输入为 2,545 词表字符对 34 词表字符，输出为 24 kHz 100 维梅尔加 Vocos 对 22.05 kHz 波形，批量为 9,600 梅尔帧约 102 秒音频对 32 句，学习率为 10 的负 5 次方热身加线性衰减对 2 乘 10 的负 4 次方指数衰减，子集更新为 227,200 对 200,000，30 小时终点为 227,200 对 804,189，推理时前者需 6 到 9 秒本说话人提示而后者无需提示。训练同在单张 RTX 5090 以 bf16 精度完成，数据尺寸比较用 200k 检查点而 30 小时终点比较用末检查点。

以 1 秒 24 kHz 单声道为例，输入为 24,000 个采样点与对应归一化文本。F5-TTS 把文本字符与 6 到 9 秒提示音频一起送入扩散 Transformer，用指数滑动平均权重、欧拉求解器 32 次函数评估、无分类器引导 2.0、摆动系数负 1 与固定种子生成对数梅尔谱，再经 Vocos 得到 24 kHz 波形。VITS 把 34 符号序列经对齐与时长预测与 HiFi-GAN 生成器直接得到 22.05 kHz 波形即 22,050 个采样点，时长噪声 σdp 取 0 为确定性时长而 0.8 为原始随机设置。原文未披露梅尔帧移与每秒帧数，因此无法从 1 秒算出确切梅尔帧数与各中间张量形状，只能给出采样点、谱维数与分支汇合关系，未披露维度不作编造。

### 30 小时终点可懂度与 1 到 30 小时曲线的公平对比

评测公平性先于数值。所有系统合成同一 200 句，可懂度以 Kotib 识别器 uzbek_stt_v1 转写合成语音再与输入比对，该识别器为 Whisper medium 在约 1,600 小时乌兹别克语上微调。参考与假设经同一归一化，转写为拉丁、数字展开、小写、去标点与省略符，在语料级计算 CER 与 WER，并以 2,000 次 utterance 自助得 95% 区间与成对差值区间。SIM 为 WavLM 向量的余弦相似度，UTMOS 为预测自然度，RTF 在 RTX 5090 上测得，评分前重采样到 16 kHz。除注明外比较末检查点且不用测试集选检查点，尺寸比较统一用 200k 更新，VITS 默认用确定性时长。下表为 30 小时终点与录音和公开基线的对照。

| System | CER (%) | WER (%) | UTMOS | RTF |
| --- | --- | --- | --- | --- |
| Recordings | 1.05 [0.77, 1.38] | 6.76 [5.33, 8.28] | 2.67 | – |
| F5-TTS, fine-tuned (227.2k updates) | 1.44 [1.03, 1.93] | 7.22 [5.79, 8.89] | 1.93 | 0.051 |
| VITS, from scratch (800k steps), σdp=0 | 1.83 [1.45, 2.25] | 8.70 [7.17, 10.34] | 2.51 | 0.0027 |
| VITS, from scratch (800k steps), σdp=0.8 | 2.14 [1.75, 2.55] | 10.75 [9.07, 12.52] | 2.48 | 0.0027 |
| MMS-TTS (zero-shot, other speaker) | 2.12 [1.72, 2.56] | 11.05 [9.19, 13.12] | 3.37 | 0.004 |

终点上微调 F5-TTS 最可懂，CER 1.44% 与 WER 7.22%，与录音 1.05% 与 6.76% 相差 0.39 与 0.46 个百分点，其中 WER 差区间包含零而不显著。确定性 VITS 为 1.83% 与 8.70%，比 F5-TTS 高 0.39 与 1.48 个百分点，WER 差区间为正 0.36 到正 2.56 而显著，CER 差不显著。MMS-TTS 未适配时为 2.12% 与 11.05%，比 F5-TTS 高 0.68 与 3.84 个百分点且均显著，比 VITS 高 0.29 与 2.35 个百分点其中 WER 显著。UTMOS 几乎反序，MMS-TTS 3.37 高于录音 2.67，F5-TTS 1.93 最低，论文明确不用它排序。速度上 VITS 的 RTF 0.0027 对 F5-TTS 0.051，快约 19 倍。目标说话人 SIM 为 0.975 与 0.974，而 MMS-TTS 因换声仅 0.584。

要判断数据效率是否随小时数单调变化，可看下图左右两板 CER 与 WER 随训练小时的变化，重点比较蓝色微调线与黄色从零训练线的相对高度、误差棒重叠程度、录音虚线位置与 1 小时处空心点的偏离。

[![原论文 Figure 2：Error rates versus training data at 200k updates: (a) CER, (b) WER.](https://arxiv.org/html/2612.07608v1/figures/fig2_datasize.png)](https://arxiv.org/html/2612.07608v1/figures/fig2_datasize.png)

*论文图 2：不同训练小时下两系统 CER 与 WER 均值及区间与录音参照线（原论文 Figure 2）。*

像素中横轴为训练小时 1 到 30，纵轴为 CER 百分比与 WER 百分比，两轴按说明为对数刻度但横轴仍标 1、2.5、5、10、20、30。左侧 CER 板中蓝色 F5-TTS 实心点在 1.06% 到 1.47% 间贴近灰色录音虚线 1.05%，黄色 VITS 方块在 1 小时高达 3.57%，2.5 到 20 小时处在 2.20% 到 2.40% 平台，30 小时回落到 1.91%。右侧 WER 板中蓝色在 6.76% 到 7.37% 间贴近录音虚线 6.76%，黄色在 1 小时高达 14.48%，之后处在 10.49% 到 11.67% 间，30 小时为 9.42%。蓝色始终低于黄色，1 小时处误差棒分离最明显。1 小时处两个空心蓝圈为另两随机子集，高于实心点，显示子集选择本身带来与 2.5 到 30 小时差异同量级的波动。

### 子集波动、训练步数与静音截断伪影的归因

单随机子集可能高估 1 小时，因此论文对 F5-TTS 的 1 小时复测种子 1 与种子 2 并报告三子集均值与标准差，同时给出同量 VITS 与 30 小时参照，提醒 2.5 到 30 小时之间的排序不应过度解读。下表列出各小时在 200k 更新下的完整 CER 与 WER 及 VITS 减 F5-TTS 的成对 WER 差，VITS 统一用确定性时长，SIM 在 0.968 到 0.976 间几乎相同故略去细节。

| Hours | F5-TTS CER | F5-TTS WER | VITS CER | VITS WER | ΔWER |
| --- | --- | --- | --- | --- | --- |
| 1 | 1.47 [1.12, 1.86] | 7.37 [5.89, 8.92] | 3.57 [3.02, 4.16] | 14.48 [12.56, 16.48] | +7.11 [+5.61, +8.69] |
| 2.5 | 1.25 [0.93, 1.63] | 6.81 [5.37, 8.34] | 2.40 [1.92, 2.89] | 11.31 [9.43, 13.25] | +4.50 [+3.26, +5.82] |
| 5 | 1.28 [0.87, 1.78] | 7.06 [5.55, 8.65] | 2.43 [2.02, 2.88] | 11.67 [9.92, 13.56] | +4.61 [+3.32, +5.90] |
| 10 | 1.17 [0.84, 1.50] | 6.91 [5.33, 8.51] | 2.20 [1.82, 2.64] | 10.49 [8.79, 12.17] | +3.58 [+2.57, +4.74] |
| 20 | 1.06 [0.78, 1.38] | 6.76 [5.33, 8.28] | 2.40 [1.95, 2.86] | 11.21 [9.49, 13.05] | +4.45 [+3.25, +5.74] |
| 30 | 1.44 [1.06, 1.87] | 7.16 [5.79, 8.68] | 1.91 [1.50, 2.35] | 9.42 [7.71, 11.25] | +2.25 [+1.11, +3.41] |

三子集中种子 0 的 1 小时最优为 1.47% 与 7.37%，种子 1 为 2.42% 与 8.75%，种子 2 为 1.98% 与 8.60%，均值为 1.96% 正负 0.48% 与 8.24% 正负 0.76%，对比 30 小时 1.44% 与 7.16% 约在 1 个 WER 百分点内。即使最差的 1 小时仍远优于同量 VITS 的 3.57% 与 14.48% 以及 MMS-TTS 的 11.05%。VITS 在 1 小时最差，2.5 小时降到 2.40% 与 11.31% 进入可用区间，5 到 20 小时徘徊在 2.20% 到 2.40% 与 10.49% 到 11.21%，30 小时最好为 1.91% 与 9.42%。成对 ΔWER 从 1 小时的正 7.11 到 30 小时的正 2.25，每行区间均不含零，说明每个尺寸下微调都显著更可懂。UTMOS 在 F5-TTS 约 2.0 而 VITS 约 2.6，同样不能用于排序。

要区分更新次数与数据量的作用，可看下图左右两板 CER 随训练步数的轨迹，重点看左侧各小时线是否重合、右侧是否按小时分层，以及 1 小时线与录音虚线的距离。

[![原论文 Figure 3：CER versus training steps for each data size.](https://arxiv.org/html/2612.07608v1/figures/fig3_steps.png)](https://arxiv.org/html/2612.07608v1/figures/fig3_steps.png)

*论文图 3：两系统 CER 随训练步数变化的轨迹与录音参照线（原论文 Figure 3）。*

像素左侧微调板中各小时线在 50k 步约 4.5% 到 6.5%，到 100k 步约 1.7% 几乎重合，仅 1 小时在 100k 与 150k 略高为 2.1% 与 1.8%，到 200k 收敛到 1.1% 到 1.5%，30 小时只评 200k 点，说明此区间更新数而非小时数决定结果。右侧从零训练板按小时分层，1 小时从 4.5% 到 3.5% 始终最高，2.5 小时约 2.9% 持平，5 到 20 小时从约 3% 到 4% 降到 2.2% 到 2.6%，30 小时最低到约 1.9%，横轴为 50 到 200k 步，纵轴为 CER 百分比，灰色录音虚线在底部约 1.05%。时长噪声对比中确定性时长在 200k、400k、650k、800k 均最低，800k 时比 0.8 降低 2.05 个 WER 百分点，400k 后变化很小。工具默认静音裁剪用 0.8 秒窗与 0.2 秒跳变在阈值负 45 dB 下截断句内长停顿，20 小时模型 25 句被截断时 CER 从 28.62% 回落到 2.40%，全量重评后 7,200 个新输出无截断长度，曲线变平滑，论文建议禁用合成后处理并检查音频长度。

### 听感无差异、字母改革与复现选型的边界

听测采用拉丁方设计，30 句 3 到 9 秒每句由 F5-TTS、VITS 确定性 800k 与 MMS-TTS 加原录音 4 条件之一合成，共 120 段响度归一到负 23 LUFS 并转 24 kHz 单声道，每组听众每句只听一次而每条件听 7 到 8 次。20 人参加，排除一处重复评分差超 2 分者后剩 19 人共 570 个评分，12 人用耳机，先转写 8 段再对 33 段按 1 到 5 分评自然度，须播完全片才能评分，MOS 区间经听众自助得到，成对检验用听众均值的 Wilcoxon 符号秩加 Bonferroni 校正。下表为 MOS 与录音差及 200 句 UTMOS 的并置。

| System | MOS [95% CI] | Δ to rec. | UTMOS |
| --- | --- | --- | --- |
| Recordings | 4.08 [3.82, 4.35] | – | 2.67 |
| F5-TTS | 3.62 [3.34, 3.91] | −0.44∗ | 1.93 |
| VITS (σdp=0) | 3.65 [3.35, 3.94] | −0.45∗ | 2.51 |
| MMS-TTS | 3.78 [3.55, 4.03] | −0.29 | 3.37 |

录音 MOS 4.08，F5-TTS 3.62，VITS 3.65，MMS-TTS 3.78，三系统均低于录音但系统间两两差的校正 p 值均为 1.0 而不显著，只有录音对 F5-TTS 与 VITS 显著，对 MMS-TTS 校正后不显著。识别可懂度优势没有转化为自然度优势。UTMOS 虽然排序同为 MMS-TTS、VITS、F5-TTS，却把三者拉开到 1.4 分而听众只拉开 0.16 分，还把 MMS-TTS 排到录音之上，未用耳机的 7 人给 MMS-TTS 4.05 分而戴耳机 12 人给三系统几乎相同，说明 16 kHz 伪影在扬声器下更不易察觉，但子组太小不能定论。听众转写因每条件句集不同且多为外国人名拼写而不用于比条件。

语言细节上主评测在评分前去省略符，转新字母后按含 ö 或 ğ、含 ş 或 ç、专有名词与其他词分组。专有名词最难，各系统与录音都只有约 71% 词准确率对其他词约 95%，多为识别器对外国人名拼写而非合成错误。7 个特征字母中 F5-TTS 错误率都低于 1.5%，VITS 在 ö 与 h 略高，MMS-TTS 在 ğ 为 7.7% 且 h 为 3.0% 与 x 为 2.3%，对应俄语缺失的小舌与喉擦音。最高频混淆为 y 插入与 i 删除，来自参考旧拼写 erda 与 etishi 对识别器现拼写 yerda 与 yetishi，只抬高绝对值而不改变系统差。因两系统都操作字符，2026 年字母改革可用确定性前端转换器把旧拉丁、新拉丁与西里尔映射到以新字母为内部表示的单形式，无需重训，ş 与 s 加 h 的歧义也随之消除。

代价上同更新数不等于同计算量。F5-TTS 每更新 0.20 秒而 VITS 每步 0.32 到 0.36 秒，因后者同时更新生成器与判别器且小子集每轮开销更大，尺寸实验中微调约 12.6 小时而 VITS 约 18.7 小时，主 VITS 74.9 小时约为微调 6 倍。按浮点运算则微调 3.5 乘 10 的 18 次方为 VITS 子集 1.9 乘 10 的 18 次方的 1.8 倍，因大矩阵乘法每秒约 77,000,000,000,000 次对 28,000,000,000,000 次而更快。一次性预训练约 6.6 乘 10 的 20 次方，约为微调 190 倍与主 VITS 86 倍，复用公开检查点时为沉没成本。边界有八点：单女性朗读、测试与训练同库、识别器训练数据未完全公开、除 1 小时外未估计子集与种子方差、固定预算下大子集更长训练可能更优、VITS 超参未为乌兹别克调优、听测小且无监督而耳机不一、F5-TTS 权重非商业许可。复现时代码、测试编号、逐句指标与匿名评分已公开，录音需授权副本重建，未发布合成语音与模型。选型上要 30 小时内 1 个百分点用 1 小时微调并精选语料，要 19 倍速度与无提示则用 2.5 小时以上确定性 VITS，并保持更新预算与乌兹别克识别器与无后处理输出。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：F5-TTS 输出 24 kHz 100 维对数梅尔谱经 Vocos 声码器成波形，VITS 以 22.05 kHz 波形为目标并读入 513 维线性谱与 80 维梅尔损失，公开基线 MMS-TTS 为 16 kHz，评分前重采样到 16 kHz，听测响度归一到负 23 LUFS，原文未披露梅尔帧移与每秒帧数。
- **训练与评测数据**：FeruzaSpeech 训练划分 11,444 句 52.09 小时单女性朗读，经 24 kHz 单声道转换与归一化筛选取高信噪比到 30 小时，去除验证与提示后为 7,787 句 29.95 小时，嵌套随机子集为 1 小时 261 句与 2.5 小时 655 句与 5 小时 1,295 句与 10 小时 2,595 句与 20 小时 5,209 句加全集 30 小时点，测试为 200 句 3 到 12 秒且与训练句不重合。
- **算力与训练耗时**：单张 NVIDIA RTX 5090 32 GB 以 bf16 精度训练，F5-TTS 微调每子集约 12.6 小时范围 12.5 到 12.8 小时，VITS 子集到 200k 步约 18.7 小时范围 17.8 到 19.8 小时，主 VITS 到 804,189 步为 74.9 小时，全研究约 274 GPU 小时，峰值分配显存为 16.6 GB 对 11.6 GB。
- **核心超参数与配置**：F5-TTS 用 AdamW 峰值学习率 10 的负 5 次方经 1,000 步热身后线性衰减，帧批量 9,600 梅尔帧约 102 秒音频，子集训练 227,200 步，推理用指数滑动平均权重与 32 次欧拉求解与无分类器引导 2.0 与摆动采样负 1，VITS 用 AdamW 参数 0.8 与 0.99 与权重衰减 0.01 与学习率 2 乘 10 的负 4 次方指数衰减与批量 32 句，子集 200,000 步主模型 804,189 步，时长噪声取 0 与 0.8 对比。
- **推理速度与部署开销**：单句批量为 1 时 F5-TTS 每秒音频需 50.9 ms 中位每句 539 ms，VITS 每秒音频需 2.7 ms 中位每句 26 ms，VITS 快约 19 倍，公开 MMS-TTS 为每秒 4.0 ms 每句 24 ms，训练浮点运算为微调 3.5 乘 10 的 18 次方对 VITS 子集 1.9 乘 10 的 18 次方，预训练约 6.6 乘 10 的 20 次方约为微调 190 倍。
- **开源产物与协议状态**：作者代码当前可用并提供安装与推理说明但文档为部分完整，公开内容含测试句编号与逐句指标与匿名听测评分，录音与转写因 FeruzaSpeech 使用条款不二次分发但可用授权副本与编号重建测试集，未发布合成语音与训练模型，F5-TTS 权重仅限非商业使用。
- **附录与补充材料要点**：原文未设独立附录，关键补充为新旧拉丁与西里尔字母间确定性转换器及其测试并随代码发布，另含时长噪声多检查点对比与截断长度指纹检验与听测分组耳机差异说明，研究模型均为研究产物。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.07608v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：嵌套1至30小时子集统一200k更新预算隔离数据量效应，并以2000次自助给出95%配对差异区间。

- 核心优势：以长度指纹检出123例截断并证明关闭裁剪使20小时模型CER从28.62%回落至2.40%的因果诊断。

- 核心优势：19人拉丁方听测经Wilcoxon符号秩加Bonferroni校正，揭示UTMOS排名与真人MOS不一致而纠偏代理指标。

- 主要短板：仅单女性朗读且测试句与训练同语料，除1小时F5-TTS外单子集单种子，听测仅19人中位20岁无监督。

- 主要短板：明确未发布任何合成语音或训练模型权重，仓库130文件无权重且无许可证声明，仅代码与评测ID可复用。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
