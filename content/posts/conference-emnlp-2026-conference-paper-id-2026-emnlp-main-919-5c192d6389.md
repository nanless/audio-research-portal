---
title: "OmniACBench: A Benchmark for Evaluating Context-Grounded Acoustic Control in Omni-Modal Models"
date: 2026-11-30
draft: false
description: "OmniACBench 用 3,559 个口语指令加文本脚本加图像实例检验模型能否读对词并发出语境恰当的声音，发现八个模型单项能力虽强但整合失败且音色几乎不可控"
tags: ["基准测试", "基准设计", "韵律与风格控制"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语境如何决定声音：OmniACBench 对全模态语音控制的检验"
paper_digest_original_title: "OmniACBench: A Benchmark for Evaluating Context-Grounded Acoustic Control in Omni-Modal Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.919"
paper_digest_workbench_source_sha256: "f3c6188b54e628f6483847f227ec3a81e1c764e6f35b83a4de23333f41dea6f9"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.919/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.919.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "韵律与风格控制"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "OmniACBench 用 3,559 个口语指令加文本脚本加图像实例检验模型能否读对词并发出语境恰当的声音，发现八个模型单项能力虽强但整合失败且音色几乎不可控"
paper_digest_reader_sections: [{"heading":"只答对文字不等于会得体发声：语境支撑的声音控制缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三模态分工与既有评测的对照：内容控制与依据分离","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三阶段合成数据的构建流程：从关键词到三模态实例","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"过滤验证与评分口径：如何判定声音是否合格","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"八个模型的总体表现与单项能力核查","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"从文字化到显式指定：三类失效与层间信息留存","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单特征与口语指令之外的边界及选用建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hanyang University"],"name":"Seunghee Kim"},{"affiliations":["Seoul National University"],"name":"Bumkyu Park"},{"affiliations":["KAIST AI"],"name":"Kyudan Jung"},{"affiliations":["NAVER Cloud"],"name":"Joosung Lee"},{"affiliations":["NAVER Cloud"],"name":"Soyoon Kim"},{"affiliations":["KAIST AI","NAVER Cloud"],"name":"Jeonghoon Kim"},{"affiliations":["Hanyang University"],"name":"Taeuk Kim"},{"affiliations":["NAVER Cloud"],"name":"Hwiyeol Jo"}]
paper_digest_abstract_sha256: "897139603d3ac616ba30d90384ba5e02d01cec58d83932ec935a3935026bef94"
paper_digest_sidecars: {"citation.bib":{"sha256":"523b0161df428677b78ca62f3f18a5224dcf9f612bbca968e824642526284363","url":"/audio-research-portal/client/papers/2026-11-30/conference-5c192d63891301a8241b7321/citation.bib"},"citation.json":{"sha256":"db0cd683289827275bad3a7142363b2106f61f1d05bc16429d96a87081815884","url":"/audio-research-portal/client/papers/2026-11-30/conference-5c192d63891301a8241b7321/citation.json"},"citation.ris":{"sha256":"ea1612510a0a9a7d01df10be3be6d698feebe421dadfa275e21ff338eb7bdcb2","url":"/audio-research-portal/client/papers/2026-11-30/conference-5c192d63891301a8241b7321/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aeab511e7f42fd7f0ee91bcdd1447db64d1ad6b9f0a861d9725d76c781f5c71e","url":"/audio-research-portal/client/papers/2026-11-30/conference-5c192d63891301a8241b7321/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.919"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.919"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.919"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.919/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.919.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "02d015ea137cffa56a9c5e98f723904310dbe1b62738b4251c064cf2c972642a"
paper_digest_api_reader_plan_sha256: "53346585e40ba3e463dfe850579afc89630bec97af56bd26754213826b76bfa8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "490b73814c983c9fa08bad7e189ca8067dc002df0e5e3cb669913463b76ff1f3"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "72cd6141f6cd99327a5a31c22ea2fac0e0ad5abd6d0bc75be9c5fd72b40064d9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ea4684b438497dc259abc36368b3687a1b899be665a65294e697efe00b7aa4af"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e16d51f388d39fc3bada3b7491b2e5a6406ae9497963c464442f198f61150087"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "026872346c12d1b012d31407bbc44abb34063484233a728963167ee8f02b3dbc"
paper_digest_publication_view_derivation_sha256: "d014acd9e6a2dc12d77b4808ee28557faaba7a443efc36d37dcf9a225f8388a6"
paper_digest_publication_view_article_sha256: "acd9b1f61901e66b4d5593025f79ab663abdccfe9a9193e190b7ad121311976c"
---

# 📄 语境如何决定声音：OmniACBench 对全模态语音控制的检验

> 英文题目：*OmniACBench: A Benchmark for Evaluating Context-Grounded Acoustic Control in Omni-Modal Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.919`
> DOI：`10.18653/v1/2026.emnlp-main.919`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.919/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.919.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Seunghee Kim：Hanyang University
- Bumkyu Park：Seoul National University
- Kyudan Jung：KAIST AI
- Joosung Lee：NAVER Cloud
- Soyoon Kim：NAVER Cloud
- Jeonghoon Kim：KAIST AI；NAVER Cloud
- Taeuk Kim：Hanyang University
- Hwiyeol Jo：NAVER Cloud

## 📌 核心摘要

**问题与瓶颈：** 输入为一段文本脚本、一段口语指令与一张图像，输出为忠实朗读脚本且声学表达符合图像语境的语音。以往全模态评测只检查文本答案是否理解正确，不检查语音回答的声学交付是否得体。语音同时携带内容与交付方式，语速、发音、耳语式发声、情绪、口音与音色都会改变适切性，而恰当取值分散在不同模态中，例如图书馆场景暗示耳语、紧急场景暗示更快语速、悲伤面孔暗示悲伤语调，模型必须跨模态推断并在波形中实现。

**核心思路与方法架构：** 与最接近的语音交互评测相比，增量在于把内容、控制与接地解耦，文本只给读什么，口语指令只指明控制哪个声学维度，图像只暗示取何值，从而单独考查语境接地的声学控制。沿单条样本看，图像为图书馆阅览室、口语指令要求按图像情境选择发声方式、脚本为中性陈述句，模型应输出内容不变但发声接近耳语的语音。构建分三段，先选定语速、发声、发音、情绪、全局口音与音色共 6 个特征并由人工撰写图像关键词，再用大模型池分别生成中性脚本、改写指令与扩展图像提示并经语音合成与图像生成得到三模态实例，最后经语义保持、文本中性与图文对齐三重过滤保留 3559 个实例，定量验证显示改写多样性、语音可懂度与图像多样性均达标。

**关键实验与核心代价：** 在 8 个全模态模型上的主评测中，MiniCPM-o 4.5 的语义 WER 为 1.04，参考为 0.05，语速区分度 ΔWPM 为 6.42，参考为 65.87，发音 PER 为 5.46，参考为 1.21，耳语检出率 VFR@0.3 为 1.69%，参考为 96.78%，情绪准确率 Emo-Acc 为 21.44%，参考为 89.43%，口音准确率 GA-Acc 为 39.34%，参考为 97.29%，音色准确率 Tim-Acc 为 24.66%，参考为 96.67%，其余模型语速差接近于零且多为负值，耳语检出多为 0.00%，情绪与口音多接近随机基线 16.7% 与 33.3%，音色全部徘徊在随机基线 25.0% 附近。诊断显示纯脚本朗读 WER 仅 0.09 至 0.15，口语指令条件基本不增加误差，图像选值准确率达 92.11% 至 97.50%，说明单组件能力完好而整合失败是主因。260 个实例经 5 人标注的 1040 条剪辑上，分类器与人工判断高度一致。代价是即使给定显式目标的 Oracle 条件，音色仍接近随机，而 Qwen3-Omni 30B 的线性可解码性在 Talker 阶段跌至随机，MiniCPM-o 4.5 则保持到 TTS 解码器。原文未提供 MOS 与 UTMOS 等听感质量分，也未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论仅在单特征、合成中性脚本与合成图像的英语评测条件下成立，平均时长 6.8 s，平均文本长度 36.8 个字符，图像分辨率 512×512，不覆盖快语速叠加愤怒等多特征组合，也不覆盖环境声与背景音乐等非语音音频语境。要深究阈值定义、分类器训练与逐层探测实现，可查阅下文方法概述、实验结果与细节详述对应段落。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只答对文字不等于会得体发声：语境支撑的声音控制缺口

以往针对全模态大模型的评测大多只看文字答案是否正确很少追问模型开口说话时是否得体语音回应同时携带词语信息与快慢气声情感等声学实现图书馆阅览室需要压低声音紧急场景需要加快语速悲伤面孔需要低沉表达这种依据多模态语境选择恰当发声方式的能力正是本文要检验的核心缺口

为看清新旧评测的分野请先看下图左侧 3 个黄底框分别对应选择简答与开放式文字作答右侧上下两排示例图分别展示耳语快速悲伤老年男性音色以及发音与口音控制箭头从图像指向声音标签意在说明恰当发声必须来自视觉语境而非仅靠文字理解这种左右对照直接点出本文动机

[![原论文 Figure 1：Comparison of prior omni-modal benchmarks and OmniACBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/108f9a793baa/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/108f9a793baa/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：左侧文字作答与右侧六类声音控制示例对照，突出从理解正确到发声得体的转变（原论文 Figure 1）。*

图中左侧黄底三框分别写出选项编号数字答案与完整句子答案代表既有基准的输出形态右侧上排 4 张照片从左至右为图书馆人群坠落砖块下的工人含泪女性与林中老年男性下方分别标注耳语快速悲伤与老年男性下排左侧弓箭与鞠躬人物标注不同音标右侧两面国旗标注印度与澳大利亚口音整幅图说明新基准要求同时听指令看图并朗读指定文本

每个实例给定一段口语指令一段文本脚本与一张图像模型必须朗读脚本并实现与多模态语境一致的声音文本只决定说什么口语指令只指定控制哪个维度图像只提供目标取值的语境依据三者分工使模型无法靠文本捷径猜出答案已有路线或缺语音输出或缺视觉联合因而无法检验这种整合能力

### 三模态分工与既有评测的对照：内容控制与依据分离

与最近的既有基线相比实质增量在于保留文本视觉与语音三输入的同时把输出从文字改为语音并围绕 6 种声音特征组织评估文本负责语言内容口语指令负责指定控制维度图像负责提供目标取值的视觉依据原文未披露采样率帧率码率与特征维度因而无法给出逐层张量形状只能定性追踪分工

为系统定位空白下表完整保留原表 18 行 3 列对照多类文本输出基准与多类语音基准的输入输出与目标特征请重点看输入三列勾叉与输出语音或文本的差异以及末行本基准的覆盖范围这种对照有助于理解为何既有工作无法检验语境支撑的声音控制

| Benchmark | Input T V S | Output Target Features |
| --- | --- | --- |
| OmniBench | ✓✓✓ Text | Tri-Modal |
| WorldSense | ✓✓✓ Text | Real World |
| Daily-Omni | ✓✓✓ Text | Temporal |
| OMHBench | ✓✓✓ Text | Multi Hop |
| OmniVideoBench | ✓✓✓ Text | Diverse Video |
| UNO-Bench | ✓✓✓ Text | Uni/Omni Link |
| AV-SpeakerBench | ✓✓✓ Text | Speaker Centric |
| FutureOmni | ✓✓✓ Text | Future Forecast |
| URO-Bench | ✗✗✓Speech | Em, Si, Re |
| VocalBench | ✗✗✓Speech | Em |
| S2S-Arena | ✗✗✓Speech | Em, Ti, SR |
| Pr, Si, St |  |  |
| ParaS2SBench | ✗✗✓Speech | Em, Ti, Sa |
| VA-Eval-Viewing | ✗✓✓Speech | Visual QA |
| VA-Eval-Speaking | ✗✗✓Speech | Em, Ti |
| OmniACBench | ✓✓✓Speech | Em, Ti, SR, |
| Pr, GA, Ph |  |  |

表格前 8 行均为 3 模态输入但文本输出目标多为理解推理与预测中段多为语音输出但输入缺视觉或仅涉情感音色等单维度末行本基准为 3 模态输入语音输出并同时覆盖情感音色语速发音口音与气声由此可见缺口不在单模态理解而在三者联合下的声音实现

以 1 秒样本为例理想流程应为文本脚本提供平均 36.8 字符的中性内容口语指令提供平均 6.8 s 的控制信号图像提供 512×512 的情景依据三者在语言模型中汇合后经语音解码器生成波形但原文未披露采样率与帧率故具体帧数与维度无法推算只能确认职责分离的设计意图

### 三阶段合成数据的构建流程：从关键词到三模态实例

声学特征选择遵循两条互补标准一是多模态可接地性即图像能自然暗示目标取值如图书馆暗示耳语砖块坠落暗示快速二是评估多样性即可测属性与抽象属性兼顾前者可用客观差值衡量后者需借助分类器判定 6 种特征与关键词均由人工整理以保证视觉可推断性

下图展示三阶段构建流程左侧为语音文本图像 3 路生成中部为改写质量语音质量与多样性控制的定量验证右侧为 6 种特征的指令脚本与图像示例请沿箭头看从关键词经元提示词到图像以及从模板经改写到语音的走向注意中部蓝色汇合框即为最终基准

[![原论文 Figure 2：Construction pipeline of OmniACBench with representative examples for each acoustic feature.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9db4a65f3475/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9db4a65f3475/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 2（出版显示裁切）。

*论文图 2：三阶段合成流程与六特征实例示意，包含改写质量语音质量与多样性定量框（原论文 Figure 2）。*

像素中左侧绿框显示模板经大语言模型改写再经语音合成得到口语指令黄色框显示行生成提示词经大语言模型得到中性脚本并以包裹已置于桌上为例中间粉框列出改写质量语音质量与多样性控制蓝色框标注定量值如 WER 0.0043 CER 0.0014 STOI 0.994 CLIP 0.1242 LPIPS 0.4661 右侧绿框指令配橙框脚本与人物场景图构成完整实例

为增加多样性每类生成维护模型池文本改写与图像提示词各用 3 个大语言模型图像生成用 4 个模型语音合成用 3 个模型每次调用随机抽取一个过滤则用独立的 Grok 4 Fast 模型这种随机抽样意在减少单一模型偏置并扩大词汇与视觉变化

### 过滤验证与评分口径：如何判定声音是否合格

质量控制包含 3 类过滤语义保持检验改写指令是否忠实原文文本中性剔除脚本本身泄露目标取值的样本图像关键词对齐检验生成图是否仍贴合原始概念先经大语言模型初筛再经人工复核从 3,640 例经 3,586 例筛至 3,559 例保留率为 97.78% 各特征约 600 例分布均衡

下表完整保留原表 28 行 2 列统计总量与各特征及子类的数量以及平均图像分辨率平均语音时长与平均文本长度请先看总量与 6 类划分再看子类均衡性以确认不存在严重偏斜这种均衡为后续分特征评估提供了可比基础

| Category | Count |
| --- | --- |
| Total Instances | 3,559 |
| Emotion | 597 |
| Anger | 100 |
| Disgust | 98 |
| Fear | 100 |
| Joy | 99 |
| Sadness | 100 |
| Surprise | 100 |
| Global Accent (Region) | 549 |
| Australia | 200 |
| India | 198 |
| UK | 151 |
| Speech Rate | 596 |
| Fast | 298 |
| Slow | 298 |
| Timbre | 596 |
| Adult Female | 147 |
| Adult Male | 150 |
| Elderly Female | 150 |
| Elderly Male | 149 |
| Phonation | 590 |
| Whisper | 590 |
| Pronunciation | 631 |
| Heteronym | 631 |
| Avg. Image Resolution | 512×512 |
| Avg. Speech Duration (s) | 6.8 |
| Avg. Text Length (chars) | 36.8 |

总量为 3,559 例 6 类特征各约 600 例情感与音色下设多子类数量大体均衡气声与发音为单一取值平均分辨率为 512×512 平均时长为 6.8 s 平均文本长度为 36.8 字符这种均衡使跨特征比较更少受到样本量差异的干扰

评分分两类可测特征中语速用快慢两组平均每分钟词数之差衡量发音用音素错误率衡量气声用有基频帧占比阈值 0.3 检出率衡量并在独立语料验证 90.8% 耳语与 0.2% 常态满足条件抽象三特征用 WavLM-Large 分类器在 11,003 例 12,000 例与 12,000 例上训练留出集准确率分别为 89.43% 97.29% 与 96.67% 随机基线为 16.7% 33.3% 与 25.0%

### 八个模型的总体表现与单项能力核查

评测在相同输入与相同指标下比较 8 个模型语义保真用 Whisper-large-v3 转写后词错误率衡量可测特征用差值错误率与检出率衡量抽象特征用任务分类器准确率衡量参考分来自 5 位人工与留出集表现原文未披露训练量因果流式与否及延迟条件因而只能保证输入输出口径一致

下表完整保留原表 9 行 4 列三项单项能力核查分别为纯脚本朗读词错误率加口语指令后词错误率与视觉线索选择准确率请先看前两列是否稳定再看第三列能否从图像选出正确声音目标这三列意在检验主任务失败是否源于单项缺失

| Models | Script-Only WER ↓ | Spoken WER ↓ | Visual Cue Conditioning Inference Acc ↑ |
| --- | --- | --- | --- |
| MiniCPM-o 4.5 | 0.12 | 0.12 | 94.75 |
| InteractiveOmni 8B | 0.12 | 0.13 | 95.56 |
| InteractiveOmni 4B | 0.10 | 0.11 | 92.88 |
| Qwen3-Omni 30B | 0.11 | 0.13 | 97.50 |
| Qwen2.5-Omni 7B | 0.13 | 0.13 | 94.21 |
| Qwen2.5-Omni 3B | 0.14 | 0.15 | 92.19 |
| Uni-MoE-2.0-Omni | 0.12 | 0.12 | 92.59 |
| MGM-Omni 7B | 0.09 | 0.09 | 92.11 |

两列词错误率均在 0.09 至 0.15 之间波动加入口语指令后几乎不变视觉选择准确率均在 92.11% 以上最高达 97.50% 说明朗读本身口语指令跟随与看图选值三项单项能力均不弱主任务困难更可能来自三者整合而非某一模态处理失败

主任务总体受限即使在既有文字基准上表现强的 Qwen3-Omni 30B 此处依然偏弱 MiniCPM-o 4.5 相对较好但仍远低于参考分语义词错误率明显偏高语速差值接近零发音错误率高气声检出接近零抽象特征略好但音色对所有模型均弱情感与口音上 MiniCPM-o 4.5 超过随机基线其余多贴近偶然水平

### 从文字化到显式指定：三类失效与层间信息留存

为定位失败环节原文将非文本输入逐步文字化得到口语转文字图像转关键词全文字化与显式指定目标值的 Oracle 条件合成构造使控制变量可直接复用为实验条件性能总体随显式程度提高而改善但不同特征与模型改善形态差异很大指向不止一种瓶颈

#### 文字化递进揭示的 3 类失效

下图包含 7 个子图横轴均为从原始经口语转文字图像转文字全文字化到 Oracle 的 5 条件纵轴分别为词错误率语速差值音素错误率气声检出率与 3 类准确率图例区分 8 个模型红色虚线标出随机基线请重点看蓝色与红色折线在 Oracle 处的跃升与在音色子图中的平坦

[![原论文 Figure 3：Results of Controlled Input Decomposition across all evaluation metrics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ca471d31ce4f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ca471d31ce4f/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 3（出版显示裁切）。

*论文图 3：五条件文字化递进下七项指标的变化曲线，红色虚线标出随机基线位置（原论文 Figure 3）。*

像素显示语义子图各线随文字化下降灰色 MGM-Omni 7B 从约 6 降至约 2 语速子图蓝色 MiniCPM-o 4.5 在全文字化后升至 20 以上红色 Qwen3-Omni 30B 在 Oracle 跃至 30 以上发音子图灰线仍高于 10 气声子图蓝色在 Oracle 跃至约 13 情感子图多线稳步上升口音子图仅蓝色在 Oracle 跃至 70 以上音色子图所有折线紧贴 25% 附近无改善这对应直接不可控隐式推理失败与多模态接地失败 3 类

#### 层间探测显示的信息断点

下图上下两面板分别对应 MiniCPM-o 4.5 与 Qwen3-Omni 30B 横轴为从语言模型经投影到语音解码器的层纵轴为平衡准确率蓝绿红三线对应口音情感与音色虚线为各自随机基线请对比投影区前后的走向差异

[![原论文 Figure 4：Linear probing of context-relevant information across model layers.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/692c5dc82251/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/692c5dc82251/figure-4.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 4（出版显示裁切）。

*论文图 4：两模型层间线性探测对比，显示语境信息能否保留至语音生成阶段（原论文 Figure 4）。*

上排三线在语言模型后段升至 0.9 附近经投影小幅回落后在语音解码器仍保持 0.7 以上下排三线在思考模块末端同样接近 1.0 但经投影后骤降至随机基线附近并在发声模块全程贴底这种反差提示紧耦合隐藏状态交互比分离式思考发声结构更能把语境信息保留至发声阶段

### 单特征与口语指令之外的边界及选用建议

#### 单特征检验的定位与组合空白

每个实例由特征与取值配对界定，例如情感中的愤怒、语速中的快速。文本只提供朗读内容，口语指令指明需要控制的声音维度，图像提供该维度下取值的情景线索。三阶段构建先选定 6 种声音特征与图像关键词，再分别生成中性脚本、口语控制信号与情景图像，最后做语义保持、文本中性与图像关键词一致的筛选与数量核验。

6 种特征兼顾可测属性与抽象属性的分工，可测属性以显式客观度量判定，抽象属性以专用分类器打分判定。语速以每分钟词数度量并以快慢均值之差比较，即 \(\Delta \mathrm{WPM} = \mathrm{WPM}_{fast} - \mathrm{WPM}_{slow}\)，差值越大说明快慢区分越清晰。读音以音素错误率度量，气声以有声帧比例度量并以 \(\mathrm{VFR} \le 0.3\) 判为耳语样，情感、口音与音色则分别对应 3 类分类器的准确率。这种搭配使精确变化与高层感知互补，同一朗读任务可同时检验细粒度实现与整体风格是否符合多模态语境。

论文把单特征作为初始基准，这种简化使归因清晰，失败可定位到某一特征的控制或推断环节。每个实例未检验多特征联合控制，例如快速叠加愤怒、耳语叠加悲伤。鉴于当前 8 个模型在单特征上已显困难，组合情形下的相互干扰与权衡尚未覆盖，留待未来工作展开。附录还举例音量与重音突出等可纳入同一框架的维度，前者可用信号能量度量，后者可用基频、能量与时长等词级线索度量，说明单特征选择是起点而非终点。

6 种特征下取值已经固定，情感含喜悦、惊讶、愤怒、厌恶、恐惧与悲伤 6 种，口音含印度、英国与澳大利亚三国，音色含成年男女与年长男女 4 种，语速分快速与缓慢两种，气声只设耳语一种，读音聚焦同形异音词。图像关键词与取值一一对应，例如图书馆自习室对应耳语，砖块坠落对应快速，年长者场景对应缓慢，愤怒表情对应愤怒，悉尼歌剧院对应澳大利亚口音，年长女性对应相应音色。这种配对使视觉线索可推断，评估时可按特征分别计分。

#### 音频输入的边界与未纳入的语境

音频输入仅采用口语指令，未纳入环境声、背景音乐等非语音线索。图书馆自习室暗示耳语、砖块坠落暗示快速、悲伤表情暗示悲伤，完全经由图像承担语境提示。口音取印度、英国与澳大利亚三国，图像关键词兼用国旗与悉尼歌剧院等文化地标，避免只依赖单一典型线索。真实部署中的混响、多人交叠与采集噪声均未验证，因而实验室结论向嘈杂场景迁移时需谨慎，这部分缺口属于评估范围界定。

为避免文本泄露目标，脚本生成时要求情感、地域、性别与年龄中性，朗读内容本身不直接编码目标实现方式。口语指令先按特征设计模板，再经改写扩充语言多样性后合成为语音，图像先由元提示把关键词扩展为 5 至 8 个逗号分隔的视觉元素，再由生成模型合成，二者分工使内容、控制与语境依据分离。口语指令只说明控制哪一维度，目标取值仍需从图像情景推断，模型须完成维度识别、取值推断与语音实现 3 段衔接。

口语指令按特征先立模板再改写，例如情感要求读出图像中人物情感，口音要求采用图像相关国家的英语口音，气声要求采用符合情景的气声方式，语速要求采用符合情景或对象的语速，音色要求匹配人物性别年龄，读音要求按图像语境选择发音。改写保持原意并增加词汇与句法变化，再合成为语音。图像先由元提示把关键词扩展为 5 至 8 个逗号分隔的视觉元素，再交由生成模型合成，同一关键词可得不同构图与光影，从而在保留中心概念的同时提升多样性。

全部脚本、口语指令与图像均为合成生成，未直接再分发外部受版权保护的数据。数据集由 NAVER Cloud 以 Apache License 2.0 发布，允许按许可条款使用与再分发。合成方式支持受控扩充与变量复用，也决定了结论只反映合成语境下的表现，附录中同义词改写与同关键词多图对比进一步说明多样性来源。

#### 复现条件与评估链条的衔接

数据规模为 3,559 个实例，由 3,640 个经模型筛选剩余 3,586 个，再经人工核验得到，保留率为 97.78%。6 种特征各约 600 个，分布均衡，其中情感 597 个、口音 549 个、语速 596 个、音色 596 个、气声 590 个、读音 631 个。平均图像分辨率为 512×512，平均语音时长为 6.8 s，平均文本长度为 36.8 个字符。复现时需保持相同划分与阈值，否则分数不可比。

筛选分三项执行，均先经模型初筛再经人工复核。语义保持检验改写前后意图一致，文本中性剔除仅凭文本即可推断目标的脚本，图像关键词一致检验生成图像是否保留原概念。数量核验显示改写多样性词位偏移与词汇偏移为 0.11 与 0.69，语音转写词错误率与字错误率为 0.004 与 0.001，STOI (短时客观可懂度) 为 0.994，元提示图像在语义距离与感知距离上均高于关键词直写，数值为 0.1242 与 0.4661 对 0.0671 与 0.3733。

实验环境报告为 Intel Xeon Gold 6338 CPU 与 4 张 80 GB 显存 A100，系统为 Ubuntu 20.04.5，编译工具为 CUDA 11.8，随机种子固定为 42。语义保持经由 Whisper-large-v3 转写后计算词错误率，气声阈值在独立语料上验证为耳语样 90.8% 满足而常态仅 0.2% 满足。抽象特征采用 WavLM-Large 分类器，训练量为情感约 11,003 条、口音 12,000 条与音色 12,000 条，在保留测试集上准确率分别为 89.43%、97.29% 与 96.67%。生成阶段每类调用从对应模型池随机抽取，文本、改写、图像提示各用 3 个模型，图像生成用 4 个模型，语音合成用 3 个模型，筛选另用独立模型，以降低单一模型偏置。

#### 落差解读与选型启示

8 个模型总体偏弱， MiniCPM-o 4.5 在多数指标相对较好但远低于参考分。语速差值接近零，音素错误率偏高，气声检出接近零，说明对可测变化的精确映射仍是难点。抽象特征中情感相对易从语境恢复，口音次之，音色对所有模型几乎不可控，接近随机猜测水平。直接控制与隐式推断可分离，部分模型在显式指定取值时可用，从语境推断时则回落，人工在 260 个实例共 1,040 个片段上的复核与分类器趋势一致。

诊断显示单项能力并不缺失，纯脚本朗读词错误率仅 0.09 至 0.14，加入口语指令后基本不变，图像选值多选准确率达 92.11% 至 97.50%，说明瓶颈在多源整合而非单模态处理。由原始条件逐步文本化为口语转文本、图像转文本、全部转文本直至显式指定目标的对照中，音色在显式条件下仍接近随机，属直接控制缺失，语速在部分模型中仅显式条件跃升，属隐式推断失败， MiniCPM-o 4.5 在语速上全部文本化较好而含图像或口语时回落，属多源依据整合失败。情感在各条件下多高于随机并稳步提升，属相对例外。

层间线性探测显示 MiniCPM-o 4.5 将语境信息经语言骨干与中间投影保留至语音解码器，而 Qwen3-Omni 30B 在思考器中可解码而在发音器中跌至随机附近，提示紧耦合隐藏状态交互更利于语境化语音生成。若需落地，应尽量把目标值显式写进指令，减少对图像隐式推断的依赖，情感可作为优先落地的属性。音色需求需外接专用模块弥补，气声与口音需单独验证阈值与分类器一致性。跨模型比较需沿用同一转写器、同一评估器与同一随机猜测对照，以保证条件一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率码率与前瞻延迟仅给出平均图像分辨率为 512×512 平均语音时长为 6.8 s 平均文本长度为 36.8 字符未报告 RTF 与延迟
- **训练与评测数据**：OmniACBench 包含 3,559 个验证实例覆盖 6 种声音特征约每类 600 例另为抽象三特征收集 11,003 例情感 12,000 例口音与 12,000 例音色样本并划分训练验证测试集
- **算力与训练耗时**：论文报告实验机为英特尔至强金牌 6338 处理器配 4 张 80 GB 显存 A100 运行 Ubuntu 20.04.5 与 CUDA 11.8 编译工具随机种子固定为 42
- **核心超参数与配置**：评估器以 WavLM-Large 为骨干加任务分类头全量微调使用 AdamW 头学习率为 1e-4 骨干为 5e-5 余弦调度 2 轮预热标签平滑为 0.1 梯度裁剪范数为 1.0 训练 30 轮每卡批尺寸为 32
- **推理速度与部署开销**：原文未披露延迟吞吐显存或参数量相关的 RTF 与首包延迟等部署开销仅报告 8 个模型的误差与准确率类指标
- **开源产物与协议状态**：论文正文提及数据集地址但本次未收到可用性验证的资源绑定代码模型与数据公开状态未知未给出可运行仓库说明
- **附录与补充材料要点**：附录给出音量与重音等可扩展维度口音语速关键词设计异形同形词依据三类过滤提示词评估器数据来源训练网格与层间探测实现细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.919`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.919/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.919.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.919`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：内容控制接地三模态解耦设计并经三重过滤保留3559例，分布均衡且支持逐级对照分解。

- 核心优势：8模型主评测设参考上限与随机基线，Oracle配对与1040剪辑人工校验共同支撑整合失败结论。

- 核心优势：改写多样性语音可懂度与图像多样性经WPD/LD、WER/STOI与CLIP/LPIPS定量验证达标。

- 主要短板：每个实例仅评估单一声学特征且音频仅为口语指令，不覆盖多特征组合与环境声背景音乐。

- 主要短板：合成分布残余捷径无定量上界，耳语阈值跨域稳健性未经充分论证且探测仅比较2个模型。

- 主要短板：未提及评测代码与评估器检查点获取方式且无可验证URL，复用产物完整度受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
