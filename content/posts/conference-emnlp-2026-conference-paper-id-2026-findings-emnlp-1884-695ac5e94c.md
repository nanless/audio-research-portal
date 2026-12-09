---
title: "Can Audio LLMs Understand Prosodic Focus? An Alternative-Semantics Inference Test with \"Only\""
date: 2026-12-01
draft: false
description: "本文以 only 焦点重音决定蕴涵标签的 128 条合成录音检验原生音频模型，发现 gemini-3.1-pro-preview 以 87.5% 显著高于 50% 纯文本上限而 GPT 系未超基线，代价是结论仅在受控合成英语与单一主说话人上成立且对说话人与思考预算敏感。"
tags: ["基准测试", "基准设计", "表示探测", "语音属性识别", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "重音落点如何翻转 only 的真值与音频大模型能否听懂"
paper_digest_original_title: "Can Audio LLMs Understand Prosodic Focus? An Alternative-Semantics Inference Test with \"Only\""
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1884"
paper_digest_workbench_source_sha256: "19ca58e338f8a9849b67f7f98eeb9228b4dc3b288ac02fd5ff0094babf378ad1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1884/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1884.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文以 only 焦点重音决定蕴涵标签的 128 条合成录音检验原生音频模型，发现 gemini-3.1-pro-preview 以 87.5% 显著高于 50% 纯文本上限而 GPT 系未超基线，代价是结论仅在受控合成英语与单一主说话人上成立且对说话人与思考预算敏感。"
paper_digest_reader_sections: [{"heading":"转写抹掉的重音为何能翻转真值","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从波形到三分类的检验总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"八种句对与两种记分任务的构造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"封闭模型推理分化与人类对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"探针、说话人与思考预算的诊断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成数据的边界与可复现清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Copenhagen Business School"],"name":"Daniel Hardt"}]
paper_digest_abstract_sha256: "4096b051039bab69b208cb770deee5ce3df279d1763eb492341d28435a8337e9"
paper_digest_sidecars: {"citation.bib":{"sha256":"d6b7805388795f319af7180d14819e94ab0b7f11b91888bcd5ab83b58a8950e3","url":"/audio-research-portal/client/papers/2026-12-01/conference-695ac5e94ce5fa366d5c4e8e/citation.bib"},"citation.json":{"sha256":"433c18aa445673bae7613f4d7d994346be7ee75307c4ea5122e6372ee9435da8","url":"/audio-research-portal/client/papers/2026-12-01/conference-695ac5e94ce5fa366d5c4e8e/citation.json"},"citation.ris":{"sha256":"0ad0e1ecc35daa71f4b2df520bdc20dc571defa395c9591a277d59932d053e62","url":"/audio-research-portal/client/papers/2026-12-01/conference-695ac5e94ce5fa366d5c4e8e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4c6dcca631d88b667a706eacf7747e5e9e4d4ae13d6765422f2922f1b23dac46","url":"/audio-research-portal/client/papers/2026-12-01/conference-695ac5e94ce5fa366d5c4e8e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1884"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1884"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1884"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1884/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1884.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f871cfe0bb70029a20bf7c5c64c495aa4a09c78a2114123627ced11d8393147e"
paper_digest_api_reader_plan_sha256: "3b53d7c07cb614a4c54b40a0d21df275ab3f782be30f0896dc1d6b8c68d1912b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2cc7bf4fa434b1c9fc12f313436fcf02743a53200750a1487670cc28a4b189b0"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9106f4c33fdd717c8c4c526e42d83650c464cf3a3018c3965ee503c60a5784ac"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c5e1ed3574a52d2be18e25a5e81f45d00812010b62586ef18a6db31a504a6612"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d50a23603c76039f6ffe8bbb12dc14049232ee6489771e9418b3b2461e382d28"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 重音落点如何翻转 only 的真值与音频大模型能否听懂

> 英文题目：*Can Audio LLMs Understand Prosodic Focus? An Alternative-Semantics Inference Test with "Only"*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1884`
> DOI：`10.18653/v1/2026.findings-emnlp.1884`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1884/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1884.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.1/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Daniel Hardt：Copenhagen Business School

## 📌 核心摘要

**问题与瓶颈：** 研究对象是由韵律焦点决定真值条件的英语口语推理，输入为包含 only 的首句音频与第二句组成的句子对，输出为蕴含、独立与矛盾 3 路自然语言推理标签。焦点落在人名还是水果名上会系统改变排他域，例如首句为 Sam only gave SUE oranges 时第二句 Sam didn’t give Mary oranges 为蕴含，而焦点后移至 ORANGES 时同一对句子变为独立。主流级联路线先将语音转写为文字再推理，转写丢失重音位置，纯文本模型在该 2×2×2 设计下理论上限仅为 50%，实测 GPT-5 文本输入为 49.3%，根本无法区分上述最小对立。

**核心思路与方法架构：** 与仅做情感或性别识别的通用音频评测不同，本文增量在于用替代语义学将焦点位置与真值条件直接绑定，构造可判定标签的最小对立集。沿一条样本追踪，双句录音进入原生音频大语言模型，模型需先听辨首句中哪一个论元被重读，再结合第二句的替换位置与肯定或否定极性输出标签并给出解释，采样率与帧率原文未说明，故以波形与词元序列描述处理链而不补具体维度。数据集包含 128 条人工合成文本及美国英语母语者录音，其中 24 条另由 2 名北美英语母语者重录，推理与焦点识别分两次调用测评，温度均设为 0.0，闭源模型仅做推理调用而未做微调，仅在 3 个开放权重模型上于冻结编码器表示上训练逻辑回归探针。

**关键实验与核心代价：** 在说话人 0 数据集 N 为 128 条、零样本 FS=0 设置下，原文指标 Inference accuracy 方面 gemini-3.1-pro-preview 为 87.5% 高于最强可比基线 gemini-2.5-flash 的 68.8%，也高于同表 gpt-4o-audio-preview 的 46.1% 与 gpt-audio 的 39.1%。该模型在 5 样本提示时为 90.0%，但在 120 条公共子集上与零样本无统计差异，少样本并未带来可靠提升。焦点识别方面该模型为 81.2% 高于 50% 文本基线，但在说话人 2 的 24 条子集上推理从 95.8% 跌至 54.2%，声学分析显示其强度范围仅为 25.3 dB，明显低于另外 2 名说话人的 57.2 dB 与 46.0 dB。代价上开放模型探针在焦点识别上可达 99.2% 但推理探针仅 57.0% 左右，人类平均推理准确率为 67.7% 而焦点识别为 100%，且本文无 MOS 类听感评分，仅以分类准确率衡量。

**适用边界与深读导览：** 结论仅在英语人工合成短句、单一主说话人与受控重音条件下成立，未覆盖自然对话、长语篇、多语言与嘈杂采集，也未验证部署延迟与成本，闭源模型版本漂移与基于 Claude 的解释评判可能引入额外误差。深读可对照下方方法概述查 8 种逻辑组合与双任务提示设计，用实验结果表格核对分焦点、分极性与分说话人的细分，以及开放模型逐层探针在中间层达峰后下降的规律。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/DanHardtDK/audio-focus-inference-research> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 数据相关资源：<https://github.com/DanHardtDK/audio-focus-inference-research> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 转写抹掉的重音为何能翻转真值

#### 口语优先与焦点语义

人类语言首先是口语，文字只是晚近的记录手段，多数语言至今没有文字，儿童在入学前已掌握口语。当前语音大模型仍常用先转写后推理的做法，转写保留词序却丢掉重音、语调与强度等韵律线索。替代语义理论指出这类线索可直接进入真值条件，以 Sam only gave SUE oranges 为例，大写 SUE 承载焦点重音，only 断言除 SUE 之外的替换都不成立。若把重音移到 ORANGES，断言范围变为除 oranges 之外的水果都不成立，第二句的真假随之翻转，转写文本无法区分这两种情形。

#### 可判定任务与公平起点

检验把上述直觉变为可判定任务。输入为两句英语语音，第一句含 only 且在两个宾语之一上带焦点重音，第二句替换其中一个人名或水果名，并取否定或肯定极性。模型需输出三选一，第二句相对第一句是必然为真、必然为假还是无法确定，同时在另一任务中用大写标出焦点词。由于文字完全相同而重音不同，仅看文字的模型至多猜中一半，原文用 GPT-5 纯文本输入实测 49.3%，与 50% 理论上限吻合。这一上限为音频增益提供公平起点，任何高于该线的部分必须来自声音。

已有音频评测多停留在非真值层面，例如情感、口音与性别识别，或把语音变为离散词元后做对话，但未检验韵律如何改变蕴涵。近期与重音相关的工作或只评测翻译中重音是否保留，或用引号提示模型生成意图描述，再由另一模型打分，没有给出焦点决定真值的系统规则。StressTest 同时考察重音检测与开放解释，却依赖裁判模型的主观判定。本文差异在于直接引用 Rooth 的焦点语义值概念，焦点词的全部替换构成替代集，only 负责排除该集合，从而把听辨与逻辑绑定在同一标签上。

#### 听辨与推理的分离

因此核心问题是原生音频模型能否同时做到两件事，先从声音中定位焦点，再按替代语义完成推理。定位相对容易，推理需要把声学线索映射为谁被排除、什么被排除。若模型只会转写而忽略重音，推理正确率应回落到纯文本水平。若模型能听出重音却不会用规则，焦点识别与推理之间会出现分离。本文用 128 条合成录音与 24 条多说话人子集，加上人类对照与内部探针，把这种分离暴露出来，并为后续焦点敏感词与问答连贯等现象提供可复用的检验框架。

机制包含两个环节。焦点先决定替代集的形状，人名受重音时替代集在人物维度展开，水果受重音时在物品维度展开。only 再对该集合施加排除，否定句与肯定句分别对应必然为真与必然为假的不同判定。以首两行设计为例，同样是否定第二句，人名焦点时构成必然蕴涵，水果焦点时退为无法确定，仅因重音位置不同标签即翻转，这正是听辨必须进入语义的直接证据。

数据集按焦点位置、替换位置与极性构成 2×2×2 组合，共 8 种句对结构，每种结构各写 16 条，共 128 条文本，再由美国英语说话人录制全部音频，另由 2 位北美英语说话人在 24 条子集上复录以考察说话人差异。焦点识别要求转写全部例句，但计分只看动词后两个宾语是否唯一大写，三选推理沿用自然语言推理的三分法，从而保证听辨误差会直接传导为标签翻转。

### 从波形到三分类的检验总览

为建立直觉，先看任务的四格结构。下图把同一文字在不同焦点与不同第二句下的标签并置，箭头标出重音落点，左右两侧红色文字给出判定。阅读时可先对比上下两行同一第二句如何因重音改变标签，再看左右两列同一焦点如何因第二句极性改变标签，从而把握替代集的作用。

[![原论文 Figure 1：Focus-based Inference Task. The Location of Focus Determines the Correct Classification](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-1.png)

*论文图 1：焦点落在人名或水果上时蕴涵标签翻转的四格任务示意（原论文 Figure 1）。*

该图顶部为深蓝色 Inference Task 标题，下方 4 个圆角框各含两行黑字。上排两框均标注 Focus on 1st arg 并以箭头指向大写的 SUE，下排两框标注 Focus on 2nd arg 并指向大写的 ORANGES。左侧红色标签自上而下为 CONTRADICTION 与 INDEPENDENT，右侧为 ENTAILMENT 与 INDEPENDENT。同一第二句 Sam also gave Mary oranges 在焦点为 SUE 时判矛盾，在焦点为 ORANGES 时判独立，直观呈现重音翻转标签的逻辑，右下框句末还带有英文句号。

端到端流程完全基于录音而非文本提示。研究者先写 128 条文本模板，在人名与水果位置随机替换，每种结构各 16 条，再请美国英语母语者录制全部内容记为说话人 0，另请 2 位北美英语母语者各录 24 条子集，每结构 3 条。音频以 WAV 格式经 Base64 内联送入闭源模型，温度设为 0.0，其余参数保持默认。模型需先转写并用大写标焦点，再输出 A 蕴涵、B 独立、C 矛盾及解释。原文未披露采样率、帧长、步长、码率与编码器维度，因此无法给出 1 秒信号的张量形状与帧率变化，只能确认音频整体进入模型且文字不能作为捷径。

与最接近的既有做法相比，本文保留原生音频输入的做法，替换以往只做情感或翻译保留的评测目标，新增由理论推导的真值标签。没有训练新模型，也没有微调任何参数，所有闭源模型均为冻结推理，开源模型仅训练逻辑回归探针而不更新主干。推理采用整句离线方式，并非流式分块，原文未说明前瞻窗口、缓存、采样步数、延迟与显存开销。少样本条件通过在测试前拼接 2 条或 5 条带正确转写与标签的音频示例实现，并按折划分保证每条既做示例又做测试，避免大写标记泄漏焦点信息。

### 八种句对与两种记分任务的构造

8 种结构由 3 个二值因子正交构成，焦点位置区分人名与水果，替换位置区分第二句改动哪一个宾语，极性区分否定与肯定。类别记为 ENT 蕴涵、NEU 中立、CON 矛盾。下表按每次只变焦点的方式成对排列，便于看出同一文字如何因重音改变标签。阅读时可关注 Foc 列 1 与 2 的对照，以及 Alt 与 Log 列如何固定而标签翻转。

| Sentence Pair | Foc | Alt | Log | Class |
| --- | --- | --- | --- | --- |
| S1: Sam only gave SUE oranges. |  |  |  |  |
| S2: Sam didn’t give Mary oranges. | 1 | 1 | NEG | ENT |
| S1: Sam only gave Sue ORANGES. |  |  |  |  |
| S2: Sam didn’t give Mary oranges. | 2 | 1 | NEG | NEU |
| S1: Sam only gave SUE oranges. |  |  |  |  |
| S2: Sam didn’t give Sue apples. | 1 | 2 | NEG | NEU |
| S1: Sam only gave Sue ORANGES. |  |  |  |  |
| S2: Sam didn’t give Sue apples. | 2 | 2 | NEG | ENT |
| S1: Sam only gave SUE oranges. |  |  |  |  |
| S2: Sam also gave Mary oranges. | 1 | 1 | POS | CON |
| S1: Sam only gave Sue ORANGES. |  |  |  |  |
| S2: Sam also gave Mary oranges. | 2 | 1 | POS | NEU |
| S1: Sam only gave SUE oranges. |  |  |  |  |
| S2: Sam also gave Sue apples. | 1 | 2 | POS | NEU |
| S1: Sam only gave Sue ORANGES. |  |  |  |  |
| S2: Sam also gave Sue apples. | 2 | 2 | POS | CON |

该设计的关键是相邻两行文字完全相同，仅焦点不同，标签即从 ENT 翻为 NEU 或从 CON 翻为 NEU。例如首两组中 Sam didn’t give Mary oranges 在焦点为 SUE 时必然为真，在焦点为 ORANGES 时可能真可能假。128 条中每种结构各 16 条，另 2 位说话人各录 3 条每结构共 24 条。焦点识别只看动词后两个词，要求焦点词大写且其余词正常，推理按三分类计分，两任务分两次调用，避免一次调用的标记污染另一次判断。

为理解记分标准，再看人类焦点问卷的实际界面。该截图与模型焦点任务对应，只要求听出哪一词更重，选项仅限最后两个人名与水果。可据此体会录音中重音的可辨程度，以及模型大写记分与人类二选一在难度上的对应关系，阅读时先看指导语再看示例条目。

[![原论文 Figure 4：Survey Materials: Focus ID](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-3.png)

*论文图 3：人类焦点识别问卷界面示例要求听辨第一句中重音更强的词（原论文 Figure 4）。*

图中上部为英文指导语，说明每段音频含两句但本问卷只考第一句，可反复收听。下部展开 Speaker 0 条目 speaker0_ns2_item7，内嵌 0:00 / 0:04 播放条，文字给出 Sentence 1：Sam only gave Ellen grapes.，下方仅设 Ellen 与 grapes 两个单选项。这种二选一对应原文计分假设，即焦点恒落在最后两词，远比五词随机猜测严格。人类在该条件下达到 100%，证明说话人 0 的录音重音清晰可辨，也为模型未达满分提供参照。

### 封闭模型推理分化与人类对照

评测在说话人 0 的 128 条上比较零样本与少样本，另在 2 位说话人的 24 条上检验泛化，温度均为 0.0。公平性锚点有两个，随机猜测三分类为 33.3%，纯文本上限为 50%，后者由 GPT-5 在无音频时 49.3% 实证。下图为说话人 0 的柱状结果，横轴为 4 个模型，纵轴为正确率，虚线标出上述两条基线。阅读时先看蓝色零样本柱与虚线的相对位置，再看同组内绿色与橙色少样本柱是否单调上升。

[![原论文 Figure 2：Inference Task, Speaker 0. N=128. FewShot (FS) of 0,2 and 5](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-2.png)

*论文图 2：说话人 0 上四模型在零样本与少样本下的推理正确率柱状对比（原论文 Figure 2）。*

图中左侧 gemini-3.1-pro-preview 组三柱均接近顶部，分别约 87.5%、82.5% 与 90.0%，明显高于 50% 虚线。次组 gemini-2.5-flash 约 68.8%、53.6% 与 60.0%，起伏较大。右侧两组 gpt-4o-audio 与 gpt-audio 均在 50% 虚线附近或下方，最高不足 50%。少样本未带来一致提升，甚至出现下降。本研究未采用 UTMOS、DNSMOS 等声音质量代理指标，正确率均为任务直接正确率。下表用精确检验量化这种分化，逐行给出样本量、对照正确率与 p 值，可重点看首行与基线的差距及后续三行与其它模型的配对比较。

| Comparison | N | Acc. (%) | p |
| --- | --- | --- | --- |
| G3.1 vs. baseline | 128 | 87.5 vs. 50.0 | 6.4×10−19 |
| G3.1 vs. G2.5 | 128 | 87.5 vs. 68.8 | 7.0×10−5 |
| G3.1 vs. GPT-4o | 128 | 87.5 vs. 46.1 | 5.0×10−12 |
| G3.1 vs. GPT-audio | 128 | 87.5 vs. 39.1 | 1.7×10−15 |
| G3.1 FS0 vs. FS5 | 120 | 90.0 vs. 90.0 | 1.00 (n.s.) |

该表基于说话人 0 的 128 条，gemini-3.1-pro-preview 以 87.5% 对 50.0% 显著高于纯文本基线，双侧精确二项检验 p 为 6.4×10−19。与同批 3 模型的配对检验 p 分别为 7.0×10−5、5.0×10−12 与 1.7×10−15，均显著。120 条公共子集上零样本与 5 样本均为 90.0%，p 为 1.00，说明数值提升不可靠。为对照人类如何理解同一逻辑，再看推理问卷界面，该界面同时给出两句文字并要求判断第二句必真、可能真或必假，可与模型标签直接对应。

[![原论文 Figure 5：Survey Materials: Inference](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/292570c1b150/figure-4.png)

*论文图 4：人类蕴涵判断问卷界面示例要求依据第一句判断第二句真假（原论文 Figure 5）。*

图中指导语要求根据第一句判断第二句是必真、必假还是无法确定，示例仍为 speaker0_ns2_item7，文字为 Sentence 1：Sam only gave Ellen grapes. 与 Sentence 2：Sam didn’t give Rob grapes.，下方 3 个选项分别对应蕴涵、中立与矛盾。这种措辞避免使用术语，却与模型 A、B、C 标签一一对应。下表汇总人类在 3 位说话人上的焦点与推理表现，焦点列为人数与正确率，推理列为人数、平均与最高，可先看总体行再看分说话人差异。

| Speaker | Focus ID n | Focus ID Acc. | n | Inference Mean | Inference Max |
| --- | --- | --- | --- | --- | --- |
| Speaker 0 | 3 | 100% | 3 | 86.1% | 91.7% |
| Speaker 1 | 3 | 100% | 4 | 63.5% | 87.5% |
| Speaker 2 | — | — | 5 | 60.0% | 100% |
| Overall | 6 | 100% | 12 | 67.7% | 100% |

该表显示焦点识别在 6 人次上均为 100%，证明录音本身无歧义。推理平均为 67.7%，12 人次总体最高达 100%，说话人 0 平均 86.1% 最高 91.7%，说话人 1 平均 63.5% 最高 87.5%，说话人 2 平均 60.0% 最高 100%。人类均值低于最佳模型的 87.5%，但人类最高可达满分且每人仅 24 条，个体差异大。值得注意的负结果是 2 位 GPT 模型在零样本下分别为 46.1% 与 39.1%，未超过纯文本基线，说明它们在此任务上基本没有利用音频重音。本节所有数值集中于此，后续不再重复罗列。

### 探针、说话人与思考预算的诊断

为区分听得出与用得上，作者对三款开源权重模型在编码器每层训练逻辑回归探针，输入为均值池化后降至 50 维的主成分特征，焦点为二选一，推理为三分类，采用留一法在说话人 0 上评估并在另 2 位说话人上做保持测试。输出端同时测零样本直接作答。下表为各模型最优层的探针与输出正确率，含随机猜测行。阅读时先对比焦点探针列与推理探针列的数量级，再看输出列是否跟上探针。

| Model | Focus Probe | Focus Out | Inf. Probe | Inf. Out |
| --- | --- | --- | --- | --- |
| Qwen2-Audio | 93.0 | 0.0 | 52.3 | 28.1 |
| Qwen2.5-Omni | 97.7 | 43.0 | 53.1 | 53.9 |
| Qwen3-Omni-30B | 99.2 | 75.0 | 57.0 | 50.0 |
| Chance | 50 | 50 | 33 | 33 |

该表显示焦点探针分别为 93.0%、97.7% 与 99.2%，均远高于 50% 的偶然水平，说明中间层已编码重音位置。推理探针分别为 52.3%、53.1% 与 57.0%，围绕纯文本 50% 波动，无显著高于基线者。输出端仅 Qwen3-Omni-30B-A3B 在焦点上达 75.0%，其余更低，推理输出最高 53.9% 仍接近基线。例外是推理输出列最高者为 Qwen2.5-Omni 的 53.9% 而非参数更大的 Qwen3 的 50.0%，不可笼统称后者全面最优。下表按焦点位置拆分封闭模型的推理与识别，可检验重音落点是否带来系统偏差。

| Model | Foc1 Inf | Foc1 FocID | Foc2 Inf | Foc2 FocID |
| --- | --- | --- | --- | --- |
| Gemini-3.1 | 95 | 83 | 80 | 80 |
| Gemini-2.5 | 72 | 81 | 66 | 64 |
| GPT-4o | 39 | 72 | 53 | 55 |
| GPT-audio | 33 | 78 | 45 | 28 |

该表每格为 64 条，Gemini 两款在焦点为人名时推理更高，分别为 95% 对 80% 与 72% 对 66%，焦点识别也倾向于人名更高。两款 GPT 则相反，推理在水果焦点时更高，识别却在人名时更高，呈现听辨与推理分离。说话人效应显著，配对检验显示 gemini-3.1-pro-preview 从说话人 0 的 95.8% 跌至说话人 2 的 54.2%，p 为 2.0×10−3，另一款从 79.2% 跌至 41.7%，p 为 2.3×10−2。声学分析发现说话人 2 强度范围仅 25.3 dB，远低于另两者的 57.2 dB 与 46.0 dB。思考预算方面，关闭思考使 gemini-2.5-flash 从 68.8% 跌至 35.2%，p 为 4.1×10−7，而将 gemini-3.1 从高降至低仍为 87.5% 对 92.2%，p 为 0.109 不显著。

解释审计进一步用另一模型判定每条解释是否用对焦点语义与是否支撑正确标签。gemini-3.1-pro-preview 的解释焦点正确率 88.3% 高于其推理 87.5% 与识别 81.2%，且不存在推理正确而解释焦点错误者，说明其推理依赖正确定位。GPT 则出现大量定位正确但推理错误，表明瓶颈在规则应用而非听辨。分条件看，否定极性下 Gemini 推理更高而 GPT 在肯定下更高，替换类型与八格细分亦无单一模型全胜。例如原文完整 Table 12（本精简表未列出）中多格出现 6% 与 12% 的极低值，证明合成模板的某些组合对特定模型极难。所有探针层曲线均在中间层达峰后向末层回落，跨说话人保持测试多回落至偶然水平，说明表征未稳健泛化。

### 合成数据的边界与可复现清单

本工作把替代语义中焦点决定真值条件的机制转为可计分的音频推理检验。第一句含焦点敏感词的陈述由重音位置决定替代集，第二句的极性与替换位置共同决定蕴涵、中立或矛盾 3 类标签。文本转写丢失重音信息，纯文本模型至多达到 50% 左右，论文用文本对照确认 49.3% 的上限。受控模板因此能分离听辨与推理，只有正确定位重音并排除全部替代项才能得分。

#### 受控数据与任务分工

数据采用 3 组二值因素的合成设计，焦点位置、替换位置与极性各取两种取值，共形成 8 种句对结构。每种结构各写 16 条，全集为 128 条，主要发音人录制全部内容，另 2 位发音人各录 24 条子集，每结构占 3 条。推理任务要求听取两句并给出 3 类判断，焦点识别任务要求转写并仅以大写标出受重音的宾语，二者分开调用接口完成。少样本条件提供 2 条或 5 条带正确标签与说明的音频示例，并按多折平均使每条既做示例又做测试。

所有调用均将温度设为 0.0，其余参数保持默认，音频以 WAV 格式经编码内联送入接口。少样本示例仅展示标签与说明，不直接给出转写文本，以防大写标记泄露焦点位置。5 条示例条件先在 120 条上运行，其余条件在全部 128 条上运行，测试结果按折平均，保证每条既做示例又做测试。提示模板要求先听取两句再分类，焦点任务要求转写并仅大写受重音词，推理任务要求给出 3 类判断并附简要说明。

#### 模型行为与对比条件

四款闭源音频大模型在主要发音人上的零样本推理正确率呈现明显分层，最佳者为 87.5%，对应 128 条中 112 条正确，其余依次为 68.8%、46.1% 与 39.1%。少样本未带来可靠提升，唯一显著变化是第二款模型在 2 条示例下由 68.8% 降至 53.6%，差异 P 值为 0.021。最佳模型由零样本到 5 条示例由 87.5% 升至 90.0%，但限定在共有 120 条上比较时差异并不显著。最佳者高于 50% 上限与另三款模型的差异均达到极显著水平，5 条示例与零样本在 120 条共有子集上比较 P 值为 1.0。

跨发音人比较限定在 3 人共有的 24 条上，前两款模型的正确率分别由 95.8% 降至 54.2% 与由 79.2% 降至 41.7%，均达到显著水平。声学分析同样基于该 24 条，第三位发音人的强度范围为 25.3 dB，明显低于前 2 位的 57.2 dB 和 46.0 dB，这可能是性能波动的成因之一。思考预算试验显示，关闭第二款模型的思考后正确率由 68.8% 降至 35.2%，差异达到极显著水平，而降低最佳模型的思考预算后为 92.2%，变化未达显著水平。

#### 内部表示与解释审计

论文另对三款 Qwen 结构做逐层逻辑回归探针，输入为均值池化后的编码器隐状态并经 50 维主成分与 L2 正则处理。三款模型焦点探针最优层分别为 93.0%、97.7% 与 99.2%，推理探针最优层仅为 52.3%、53.1% 与 57.0%，输出端焦点识别分别为 0.0%、43.0% 与 75.0%。探针在主要发音人上做留一评估，并在另 2 位发音人各 24 条上做保持测试，跨发音人得分明显回落，中层最优而末层回落。

解释审计进一步区分说明中是否用对焦点语义与是否推出正确标签，最佳模型的说明焦点正确率为 88.3%，高于其推理与识别得分，而另两款模型说明得分更低，反映其难以由定位推进到推理。最佳模型说明推理正确率为 85.9%，另两款模型的说明推理得分更低，定位与推理之间的分离在说明层面依然可见。

#### 局限与适用边界

结论成立依赖 3 个前提。其一，数据为合成模板，仅 128 条且自然口语的语速、口音与环境干扰未覆盖。其二，语言限于英语，人名与水果的替换集有限，问答连贯与比较级等现象未测。其三，焦点恒落在最后两词，模型只需二选一，真实语篇中焦点位置更自由，难度只会更高。因此 90% 左右的正确率不应理解为已解决韵律语义，仅表示在受控条件下最佳模型能稳定利用重音。

统计上样本较小，128 条的 87.5% 对应 112 条正确，置信区间仍宽，24 条子集的跨发音人比较更易波动。作者用精确二项与配对检验并报告 P 值，但未报告多次比较校正，思考预算与声学强度分析均为事后观察，不能视为因果。部署层面未披露延迟、吞吐、显存与实时因子，流式分块与缓存策略均未说明，闭源模型版本与温度之外的默认参数也可能随时间变化，直接上线前需重测。

可复现性方面，作者仓库提供代码与数据集，文档完整度为部分，覆盖安装与推理，未说明全部超参数与时间戳细节。附录给出四款闭源模型的调用时间、提示模板、人类问卷截图、解释审计提示、每层探针正确率与置信区间及跨发音人保持测试，可按留一法复算。问卷于 2026 年 4 月至 5 月间进行，受试者均为英语母语者，每人完成 24 条。人类在焦点识别上达到 100%，推理平均为 67.7%，最高可达 100%，表明任务可解但需细致语义推导。后续可扩展自然语料、多语言与更多焦点触发词，检验结论是否保持。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、前瞻延迟与 RTF，仅说明音频以 WAV 格式经 Base64 内联送入接口
- **训练与评测数据**：128 条合成文本模板，每结构 16 条，三位北美英语母语者录音，说话人 0 录全部 128 条，另两位各录 24 条子集，人类每人完成 24 条
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，无模型训练阶段，闭源模型经接口调用，温度为 0.0，调用期为 2026 年 4 月 28 日至 5 月 19 日及 7 月 13 日
- **核心超参数与配置**：温度为 0.0，其余参数保持默认，少样本为 2 条与 5 条多折平均，探针为逻辑回归加主成分 50 维与 L2，留一法评估最优层
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存、参数量与实时因子，仅知整句离线推理，思考预算开关会影响正确率
- **开源产物与协议状态**：代码与数据集在作者仓库当前可用，文档完整度为部分，覆盖安装与推理
- **附录与补充材料要点**：附录含模型版本与时间戳、两任务提示模板、人类问卷截图、解释审计提示、每层探针正确率与置信区间及跨发音人保持测试

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.1/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1884`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1884/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1884.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1884`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：2×2×2焦点替换极性最小对立设计使音频成为分类必要条件并经文本上限验证。

- 核心优势：最佳模型推理87.5%显著超越50%文本基线并附配对McNemar与二项精确检验。

- 核心优势：推理与焦点识别分开调用并隐藏大小写标记，具备防泄漏与可核对评分规则。

- 主要短板：结论仅限英语人工合成短句单一主说话人受控条件，缺乏跨场景泛化验证。

- 主要短板：以强度范围差异解释说话人泛化落差但不足以证明因果，存在假设跳跃。

- 主要短板：少样本条件与主条件测试口径不一致，且解释审计依赖单一自动评判缺乏人工核验。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
