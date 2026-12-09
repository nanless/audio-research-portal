---
title: "Video-HolmesV2: Can MLLMs Reason with Spatio-Temporal Audio-Visual Evidence in Long Videos?"
date: 2026-11-29
draft: false
description: "针对长视频评测重视觉轻听觉与密集采样带来词元爆炸的问题，论文构建 784 个视频与 4,000 道题的视听耦合基准并提出音频文本双路分层压缩， Gemini-2.5-Pro 仅获 73.2 分而本方法以 44.5 分超越同级开源模型并达 101.5% 的相对性能，代价是需额外训练选择器且证据判断仍依赖模型而非人工听测。"
tags: ["基准测试", "基准设计", "长音频处理", "音视频问答"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频为何听不见：视听证据推理与固定预算压缩解读"
paper_digest_original_title: "Video-HolmesV2: Can MLLMs Reason with Spatio-Temporal Audio-Visual Evidence in Long Videos?"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4938"
paper_digest_workbench_source_sha256: "1a4bff47ee29ab76f199df1c5ea11212791c8a0ab7f125b31045814fb82e1d29"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4938"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8113.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频问答"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对长视频评测重视觉轻听觉与密集采样带来词元爆炸的问题，论文构建 784 个视频与 4,000 道题的视听耦合基准并提出音频文本双路分层压缩， Gemini-2.5-Pro 仅获 73.2 分而本方法以 44.5 分超越同级开源模型并达 101.5% 的相对性能，代价是需额外训练选择器且证据判断仍依赖模型而非人工听测。"
paper_digest_reader_sections: [{"heading":"只看画面为什么会变成沉默的观察者：长视频推理的双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"784 个视频与 4,000 道题如何逼出深度视听耦合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 3,704 个候选到可用样本：单模态陷阱如何筛掉伪多模态","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双路打分加分层压缩如何在固定预算里留住证据","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"选项答对不等于真懂：证据分数如何揭开准确率幻觉","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"压缩去掉哪一路会掉分：跨基准与预算的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论能用在哪里：前提、代价与未验证的部署边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Chinese Academy of Sciences, China","Tencent, China"],"name":"Zhaoyang Wei"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Zipeng Wang"},{"affiliations":["Tsinghua University, China"],"name":"Yushe Cao"},{"affiliations":["Tencent, China"],"name":"Chenhui Qiang"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Shuaibing Cheng"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Xuesong Yang"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Sen Nie"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Bowen Jiang"},{"affiliations":["Tencent, China"],"name":"Wenchao Ding"},{"affiliations":["Tencent, China"],"name":"Yanchao Hao"},{"affiliations":["Tencent, China"],"name":"Zheng Wei"},{"affiliations":["Tencent, China"],"name":"Xuehui Yu"},{"affiliations":["University of Chinese Academy of Sciences, China"],"name":"Zhenjun Han"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"28e7ecded862a6a32be35cf301f7feedf1c766fdcc1c757a57682354b47f7b55","url":"/audio-research-portal/client/papers/2026-11-29/conference-f394de7bc3b0e0bbb2cd6dd2/citation.bib"},"citation.json":{"sha256":"3cf899418594a6952ee9b7c697c3387483cdecda559a13dc81b63a84dbe250c6","url":"/audio-research-portal/client/papers/2026-11-29/conference-f394de7bc3b0e0bbb2cd6dd2/citation.json"},"citation.ris":{"sha256":"0899ddc057f12e1dafb62fb69f0abca89fc68dd88c9817a9594c44128205a6ff","url":"/audio-research-portal/client/papers/2026-11-29/conference-f394de7bc3b0e0bbb2cd6dd2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"605f8bbf48a44943743c32ea9b720405dbe61088e92c15067153a8bbe7360d69","url":"/audio-research-portal/client/papers/2026-11-29/conference-f394de7bc3b0e0bbb2cd6dd2/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4938"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4938"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8113.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c11e430e53d6e713cb9f015d650a167bdfd8940af13b3315b6ff1dea084dfec7"
paper_digest_api_reader_plan_sha256: "bfbe49cf283ae05fc09908a71223754ccfccab11bc40f7d7ee70c322c374e74b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "092fe8503fa855759a7e004a1be34e1b15bb544ac1b21d4d646b8c1e1c36bf78"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dc69a4b34492474330be04988fedd62d39bf414647b4345e331445b92088442f"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "caaf432de9316b9c5893298d09c31280dac8a9027c69da5cdcefa2f836f1d37a"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 长视频为何听不见：视听证据推理与固定预算压缩解读

> 英文题目：*Video-HolmesV2: Can MLLMs Reason with Spatio-Temporal Audio-Visual Evidence in Long Videos?*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4938`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4938) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8113.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Zhaoyang Wei：University of Chinese Academy of Sciences, China；Tencent, China
- Zipeng Wang：University of Chinese Academy of Sciences, China
- Yushe Cao：Tsinghua University, China
- Chenhui Qiang：Tencent, China
- Shuaibing Cheng：University of Chinese Academy of Sciences, China
- Xuesong Yang：University of Chinese Academy of Sciences, China
- Sen Nie：University of Chinese Academy of Sciences, China
- Bowen Jiang：University of Chinese Academy of Sciences, China
- Wenchao Ding：Tencent, China
- Yanchao Hao：Tencent, China
- Zheng Wei：Tencent, China
- Xuehui Yu：Tencent, China
- Zhenjun Han：University of Chinese Academy of Sciences, China

## 📌 核心摘要

**问题与瓶颈：** 多模态大语言模型（Multimodal Large Language Models, MLLMs）在短片段感知上表现突出，但长叙事理解仍困难。输入为 600 秒至 7500 秒长视频的图像帧与音频流，输出要求给出多选答案并附视觉与听觉时空证据。现有评测以视觉为中心，把听觉降为次要信号，使模型沦为静默观察者，仅靠视觉模式推测而忽视声学语义。为捕捉短暂易逝证据而增加采样帧数会引发证据与上下文权衡，词元爆炸导致注意力分散，仅看答案准确率无法区分真推理与视觉偏置幻觉。

**核心思路与方法架构：** 与最接近的视觉主导基准及本系列上一代相比，增量在于强制深度音视频耦合与基于证据的评测，并以双流压缩保留证据。构建从 3704 个 10 分钟至 150 分钟的 2024 年后影视叙事出发，经五维可分析性打分、Z 分数去偏、模态一票否决与分歧度分层，生成带时空证据的问答，再经单模态陷阱过滤与交并比大于 0.75 的多数一致校验，最后由专家复核难例。评测以高斯软对齐与 F0.5 语义分合成证据分，仅在答案正确时计入总分。压缩侧以 0.5B 轻量选择器蒸馏 72B 教师的文本相关分，以音频自注意力显著性选出 2048 个音频锚点并经最大余弦映射为视觉分，两路以 0.7 权重融合，在 8192 个视觉词元预算内区分核心集与背景集做细粒度去重与激进池化回补。

**关键实验与核心代价：** 在 Video-HolmesV2 上，Gemini-2.5-Pro 总体 73.2 高于 Gemini-2.5-Flash 65.3 与 GPT-4o 46.9，开源前沿 Qwen3-VL-235B-A22B 为 55.3，本文方法以 Qwen2.5-Omni-7B 为基座达到 44.5，原文标注高于 Qwen2.5-Omni-7B 的 40.7 与 Qwen2.5-VL-32B 的 43.6。证据联合评分显示 Qwen3-VL-235B-A22B 多选 55.1 但证据仅 8.5，总分 34.9，低于 Gemini-2.5-Pro 的多选 73.1、证据 35.2 与总分 54.2。在压缩泛化上，AVUTBench 平均从 64.5 变为 65.5，VideoMME 从 66.0 变为 67.8，ShortVid-Bench 从 70.5 变为 70.8，相对完整词元基线为 101.5%，WorldScene 从 46.8 变为 47.2。代价侧单独音频引导使 VideoMME 从基线 66.0 降至 63.3，扩大至 12288 个视觉与 4096 个音频词元反而降至 66.0，语义打分依赖大模型而无人工听测对照。

**适用边界与深读导览：** 结论成立于影视类富叙事长视频并排除新闻与体育等单模态稀疏类型，要求视觉与听觉缺一不可，未覆盖单模态主导、极端超长与实时部署场景，未提供在线演示与开源产物。摘要称强专有模型不足 60% 准确率，但表 2 总体最高 73.2，仅表 3 联合总分 54.2 不足 60，口径存在字面出入。欲深究构建流水线可查第 3 节，证据度量公式可查第 4 节，双流压缩与消融可查第 5 节表 6 与第 6 节表 4、表 5、表 7。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只看画面为什么会变成沉默的观察者：长视频推理的双重瓶颈

近年来多模态大语言模型在短片段感知上进展迅速， GPT-4o 、 Gemini 2.5 Pro 与 Qwen2.5-Omni 等全模态结构已能同时接入画面与声音。然而主流评测仍以视觉线索为主，听觉常被当作次要信号。模型因此容易变成沉默的观察者，只认蓝色蛇形角色等视觉表象，却忽略其社会含义必须依赖对白与旁白才能成立。论文以动物城中蛇形角色盖瑞为例说明，单看外形无法推出社会结构断裂，只有结合百年前的爬行动物历史叙述，威胁判断才完整。

第二个矛盾是证据与上下文之间的权衡。要抓住一闪而过的关键证据，必须提高采样密度，但帧数增加会带来词元爆炸，直接压垮有限的上下文窗口并稀释注意力。现有压缩多采用简单的取前若干个截断，或只用文本单一路线索打分，前者容易保留重复的天空等冗余块，后者会丢掉无声却关键的画面或文本未提及的突发声响。如何在 600 秒到 7,500 秒的超长叙事里同时保住微观证据与宏观氛围，成为效率与准确率共同的难题。

第三个矛盾是只看选项准确率无法区分真推理与猜测。传统指标只要选对就算对，模型可以靠参数记忆蒙中答案，却说不出证据出自何时何处。 Video-HolmesV2 因此要求基于证据的评测，模型除给出四选一答案，还必须给出视觉与听觉两路的起止时间戳、事件描述与因果链条。只有答案正确且证据经得起时间对齐与语义核验，才算真正从视频事实中推导出来，从而抑制幻觉证据与事后凑答案的行为。

从任务定义看，输入是包含连续画面与波形的长视频加一道四选一问题，输出是选项、两路证据区间与推理链。基准把能力分为内圈的基础感知与外圈的高阶推理，感知覆盖物体、场景、空间与时间 4 个层面，推理则包含事件内、事件间、反事实与主题 4 个支柱。这种分层不是为了堆名词，而是要检验模型能否把分散在数十分钟里的视听线索连成多跳因果，例如把哺乳动物主导的街道画面、沼泽隔离的旁白与百年断裂的历史解说拼成完整的社会排斥论证。

#### 候选视频的筛选分工

基准从 3,704 个 10 分钟到 150 分钟的近年影视叙事起步，平均时长 43 分钟的 784 个视频与 4,000 道题构成正式集合。筛选由多个原生大模型按 1 到 10 分打分，维度覆盖视听互补、跨模态因果复杂度、角色弧光、叙事连贯与观众讨论深度。为消除打分宽严差异，先对原始分做标准化，再对视听互补与因果复杂度赋予更高权重合成可分析分，任一视频若在视听互补上低于负半个标准差即直接否决。分歧度取各维度标准差的均值，超过均值加一个标准差的约前 16% 样本送专家复核，其余按阈值划入核心集或剔除。

#### 证据标注与压缩框架的配合

标注要求模型同时输出答案与视听证据区间，随后用静音画面与纯字幕两路单模态陷阱剔除可单路猜中的伪多模态题，再对证据段做多模型交叉验证，要求答案多数一致且时间交叠大于 0.75 ，分歧样本进入双盲专家裁决并形成困难子集。评测端以时长相似比乘高斯衰减做时间软对齐，以 0.5 为宽度的高斯吸收漂移，以 F0.5 兼顾语义精确与召回，最终以 0.5 平衡时间与语义，以 0.6 与 0.4 加权答案与证据条件项。压缩端则由 0.5B 参数选择器学习文本意图分，与 2,048 个音频锚点的最大余弦相似分按 0.7 融合，在 8,192 个视觉预算内划分核心集与背景集，分别做细粒度去重与激进池化，从而保留证据细节与全局氛围。

### 784 个视频与 4,000 道题如何逼出深度视听耦合

基准共收录 784 个长视频与 4,000 道问答，时长覆盖 600 秒到 7,500 秒，平均约 43 分钟。与 ActivityNet-QA 的 5,800 个视频 180 秒 58,000 道题、 Video-MME 的 900 个视频 1,018 秒 2,700 道题相比，它不追求题量最大，而是追求时长与耦合深度。与 WorldSense 的 1,662 个视频 141 秒 3,172 道题、 OmniVideoBench 的 628 个视频 384 秒 1,000 道题以及上一代的 270 个视频不足 300 秒 1,837 道题相比，只有本基准同时具备视听耦合标注、时空证据与证据链三项设计。

要理解这种设计，先看任务分类与数据分布的关系。下图左侧为层级分类圆环，中心向外依次是感知与推理两大内圈与几十个细分子类，右侧上方为各子类在全量数据中的占比，下方 4 个小图为每个推理支柱内部的细分占比。沿颜色分组观察，可判断 4 个推理支柱是否真正均衡，避免某一类逻辑主导评测。

[![原论文 Figure 2：The Taxonomy and Data Distribution of Video-HolmesV2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-1.png)

*论文图 1：层级任务分类圆环与四类推理占比分布，显示感知与推理内外圈及约四等分的均衡设计（原论文 Figure 2）。*

图中左侧圆环中心标有 Video-Holmes V2 ，向外第一圈分为感知与推理两大半区，感知侧含物体层、时间层、空间层与场景层，推理侧含事件内推理、事件间推理、主题推理与反事实推理。第二圈向外展开约 30 个细格，例如物体存在、时间顺序、空间布局、动作与音频一致性、因果依赖推断与模态冲突逻辑。右侧上图用蓝橙绿紫四色显示 16 个子类的全量占比，均在 5.5% 到 7.4% 之间，下方 4 个小图分别显示各支柱内部占比，其中事件内推理占全量 25.7% ，反事实推理占 25.4% ，主题推理占 24.5% ，事件间推理占 24.4% ，整体接近四等分。

这种均衡不是偶然，而是为了同时考查 4 种高阶认知，避免评测被某一类题型带偏。感知层保证模型能认出物体、场景与时间先后，推理层则要求跨事件建立因果、设想反事实分支或提炼主题。例如盖瑞案例同时需要事件内的一致性判断与事件间的历史因果，若数据只偏向物体识别，模型的跨模态短板就会被掩盖。4 个支柱各占约 1/4，意味着任何只擅长单类逻辑的模型都难以拿到高总分。

### 从 3,704 个候选到可用样本：单模态陷阱如何筛掉伪多模态

构建起点是收集 3,704 个 2024 年之后的高质量影视视频，时长 10 分钟到 150 分钟，优先选择视听丰富、叙事完整的获奖短片、剧集与电影，系统排除以单一模态为主或因果稀疏的新闻与体育等类型。随后由 Gemini 3 Pro 、 GPT-5.2 与 Qwen3-VL-235B-A22B-thinking 等多个原生大模型，从视听互补性、跨模态因果复杂度、角色弧光、叙事连贯性与观众批评反响 5 个维度按 1 分到 10 分打分，全面衡量其多模态推理潜力。

下图把这套可扩展标注与质量控制流程画成左右两大块，左侧为数据标注流程的收集、过滤与题目设计三步，右侧为质量控制的交叉视听检验、跨模型检验与专家检验三步。按从左到右、从上到下的箭头观察，重点看第四步如何把单模态可解的题目扔进垃圾桶，以及第五步如何用多模型共识保留时间戳。

[![原论文 Figure 3：The Scalable Annotation and Quality Control Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-2.png)

*论文图 2：可扩展标注与三阶段质量控制流程，突出单模态陷阱过滤与多模型交叉验证环节（原论文 Figure 3）。*

图中左侧上方显示数据收集汇聚 YouTube 、 Netflix 、 Bilibili 与 Google 4 个来源，经抽样饼图进入候选视频池。中部过滤同时检查主题、发布时间、时长、 1080p 分辨率与质量，再由视听对齐、视频深度、角色状态、逻辑结构与观众评论五项打分筛选。下方题目设计按 10 分钟到 30 分钟的中视频、 30 分钟到 60 分钟的剧集与 60 分钟以上的电影分别采用直接约束提示、背景知识注入与评论逆向推理 3 种策略。右侧第四步把同一题目分别只给画面与只给音频测试，任一路能高置信答对即丢弃，只有双路都无法单独通过的才进入视频池。第五步把含证据的片段切出后交由多个推理模型独立验证，第六步把机器分歧样本交专家双盲复核，形成困难子集。

为消除不同评测模型的打分偏好，原始分先按模型均值与方差转成标准分，再对视听互补与跨模态因果赋予更高权重加权得到可分析性总分。即使总分再高，只要视听互补维度的标准分低于负 0.5 即直接否决，防止混入高质量但单模态的视频。分歧度取各维度标准差的平均，自适应阈值取均值加 1 倍标准差，约筛出 16% 最具争议的样本送专家复核。题目生成后还需满足多数模型在答案与时间戳交并比大于 0.75 上达成一致，否则同样进入人工复核队列。

### 双路打分加分层压缩如何在固定预算里留住证据

压缩的第一路是轻量文本引导打分。教师模型选用 Qwen2.5-VL 72B ，研究者取其中语义对齐最好的中间层的跨模态注意力，将文本问题对每个视觉词元的注意力在全部注意力头上平均，得到教师相关度。学生模型仅用 Qwen2.5 0.5B 参数的小模型预测该分数，优化目标不是均方误差而是排序一致性，采用可微排序近似的斯皮尔曼等级相关损失。训练完成后，小模型可独立输出文本相关分 \(S_{text}\) ，作为自上而下的主观意图先验，避免推理时调用大模型带来的巨大开销。

下图展示了完整的音频文本引导压缩框架，左侧为视频帧与音频波形双编码器，中部为双流打分模块与动态加权融合，右侧为分层压缩与拼接解码。顺着查询男人在警报响起时在做什么的示例观察，可看清文本分与音频分如何汇成最终重要性，以及核心集与背景集如何走不同的压缩路径。

[![原论文 Figure 4：The Audio-Text Guided Token Compression Framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ff2fc5f2ea1a/figure-3.png)

*论文图 3：音频文本双流打分与分层压缩框架，核心集去重与背景集激进池化共享固定预算（原论文 Figure 4）。*

图中左侧 6 帧视频经视频编码器变成视频词元，底部波形经音频编码器变成音频词元。上方文本嵌入与视频词元在词元选择器内做跨模态注意力，输出文本相关分 \(S_{text}\) 柱状图，下方音频词元经自注意力选出高显著音频词元，再与视频词元算余弦相似并取最大池化得到音频显著分 \(S_{audio}\) 。中部动态加权融合将两路归一化分数按 0.7 与 0.3 加权为最终重要性 \(S_{final}\) 。按该分数取前列构成核心集，用密度合并去重得到高浓度核心词元，剩余背景集则经重度池化压成宏观背景词元，最后与前 2,048 个音频词元拼接送入投影与解码器输出答案。

在执行层面，两路分数先归一化再融合，阈值取前 8,192 个视觉词元生成二值掩码，掩码为 1 的进入核心集，为 0 的进入背景集。核心集内相邻且特征余弦相似超过阈值的词元做平均池化合并，分数取最大值继承，从而把核心集从 8,192 压到 n 个并腾出 R 个名额。背景集按分数取前 4 倍 R 个词元再做 4 比 1 的激进池化，恰好填满预算。选择器在 4 卡 H20 上以批大小 8 与学习率 0.00001 训练，数据为 LLaVA-Video-178k 中最长的 50,000 条样本，音频支路免训练。原文未披露采样率、帧率与编码维度，推理采用固定预算而非按比例保留，因此帧数再大也不会出现显存爆炸。

### 选项答对不等于真懂：证据分数如何揭开准确率幻觉

评测在 2 卡 H20 上用 MS-SWIFT 框架部署开源模型，生成温度设为 0.01 以保证确定性推理，最大生成长度扩到 8,192 个词元，确保模型有足够空间输出视觉与听觉证据描述。总分按各模块样本量加权，而非简单平均，避免小模块主导结论。对比覆盖 GPT-4o 、 Gemini-2.5-Flash 、 Gemini-2.5-Pro 等闭源前沿模型与 Qwen 系列、 MiniCPM-V-4.5 、 InternVL3-8B 等开源模型，压缩方法则严格对齐 OmniZip 的评测协议，保证保留比例与帧数可比。

主结果显示闭源仍领先，开源差距明显。 Gemini-2.5-Pro 以 73.2 分居首， Gemini-2.5-Flash 为 65.3 分， GPT-4o 仅 46.9 分，原文将其归因于最多采样 50 帧，在需要密集多时间戳整合的长叙事中必然漏掉转瞬证据。开源最强的 Qwen3-VL-235B-A22B 为 55.3 分，仍落后闭源首位约 18 分。本文方法以 44.5 分超过参数更大的 Qwen2.5-VL-32B 的 43.6 分与 Qwen2.5-Omni 的 40.7 分，提升约 3.8 个百分点。小模型存在认知断崖， Qwen3-VL-4B 感知达 47.3 分而推理仅 27.0 分，说明认出物体不等于连成因果链。

证据维度的对比更具警示性。 Qwen3-VL-235B-A22B 的选项准确率为 55.1 分，证据分却跌到 8.5 分，按 0.6 与 0.4 加权后的总分仅 34.9 分。 Gemini-2.5-Flash 的选项准确率为 65.2 分，证据分为 28.6 分，总分 46.6 分， Gemini-2.5-Pro 的选项准确率为 73.1 分，证据分为 35.2 分，总分 54.2 分。最终分把证据质量与答案正确相乘后再加权，答错则证据分毫不计分，答对但证据幻觉也会被大幅扣分，从而惩罚靠参数记忆猜中答案的行为。

这一结论成立的前提必须讲清。证据语义打分依赖 Qwen3-235B-A22B-Thinking 模型判断，而非人工听测，缺少平均意见分与置信区间，也未报告多次运行的方差。小模型因证据分接近零被排除在细粒度对比之外，超长电影上所有模型都会从短视频的约 70 分跌到 45 分以下，甚至出现小模型反超大模型的现象。本文方法虽在固定预算下有效，但与闭源首位的差距依然巨大，且长上下文的注意力稀释并未彻底解决。

### 压缩去掉哪一路会掉分：跨基准与预算的消融证据

在 AVUTBench 、 VideoMME 与 ShortVid-Bench 上的压缩对比显示，本文方法在 Qwen2.5-Omni-7B 上达到 101.5% 的相对性能，超过未压缩的全部词元基线。随机丢弃 40% 与 55% 、 FastV 在 35% 与 50% 保留下、 DyCoke 视听双路在 35% 与 50% 下以及 OmniZip 在 35% 与 45% 下的分数均低于本文方法。关键差异在于按比例保留的方法在帧数暴涨时仍会爆炸，而本文固定预算设计在标准 128 帧下约等价于 40% 保留，却能扩展到上千帧而不增加显存，从而起到噪声过滤而非单纯加速的作用。

WorldScene 的 8 个类别进一步验证泛化性，涵盖表演、游戏、体育、音乐、科技文化、日常、政治科学与影视等场景。本文方法平均 47.2 分，超过全部词元基线的 46.8 分，并在全部 8 类上取得同期最优，例如表演类 51.5 分、游戏类 50.5 分与影视类 47.6 分。这种跨题材稳定领先说明双流打分能适应不同叙事节奏，而非只在某一类视频上过拟合，极端压缩下仍保留了全局氛围理解所需的背景信息。

组件消融厘清了每一路的贡献。以 VideoMME 为例，仅用文本引导压缩为 67.0 分，高于 66.0 分的全部词元基线，仅用音频引导压缩则跌到 63.3 分，说明丢掉安静却关键的画面会伤及推理。双路融合回升到 67.4 分，再加入双流融合与差异化压缩后达到最优 67.8 分。 WorldScene 上同样从 46.8 分经 46.5 分与 45.1 分的波动，最终以 47.2 分收敛，证明去重核心词元并抢救背景的策略远胜生硬截断。

词元预算消融揭示了注意力稀释的边界。视觉与音频预算从 4,096 与 1,024 逐步扩大到 8,192 与 2,048 时， VideoMME 与 WorldScene 分数稳步上升，默认的 8,192 视觉加 2,048 音频达到最佳平衡。若继续扩大到 12,288 视觉加 4,096 音频，分数反而小幅回落。这一先升后降的曲线说明过多词元会重新引入背景噪声，分散解码注意力，因此固定预算不仅是省显存，更是为推理保留信噪比的必要选择。

### 结论能用在哪里：前提、代价与未验证的部署边界

综合来看， Video-HolmesV2 的结论只在特定前提下成立。它要求视频时长在 600 秒到 7,500 秒之间且视听缺一不可，题目经过单模态陷阱过滤与交并比大于 0.75 的多数共识，证据分采用时长相似比乘以高斯衰减并以 0.5 平衡时间与语义，最终分以 0.6 与 0.4 加权答案与证据。改变高斯宽度、融合权重或否决阈值，排名可能变化，因此引用最优数字时必须同时说明权重与单模态不可解这一筛选条件。

代价与边界同样清晰。压缩需要额外训练一个 0.5B 参数的选择器，并在推理时计算音频自注意力与跨模态余弦相似，虽然避免了大模型的逐帧解码，但仍带来双编码器与融合排序的开销。原文未披露采样率、帧步长、码率、前瞻延迟、实时率与显存占用，也未做人工听测与流式分块验证，超长电影上所有模型仍大幅退化，说明参数规模无法替代有效的证据筛选，实际部署前还需补足延迟与鲁棒性测试。

复现层面需要区分三件事。训练数据方面，选择器用了 LLaVA-Video-178k 中最长的 50,000 条样本，评测数据为 784 个视频与 4,000 道题，计算方面开源评测用 2 卡 H20 ，选择器训练用 4 卡 H20 ，批大小 8 ，学习率 0.00001 。代码、权重、数据与演示均未提供可验证的公开链接，均不能视为已公开，因此第三方尚无法直接运行。附录提及的时长分层、超长序列分层处理与更多跨基准细节是复现前必须查阅的部分。

对语音与音频方向的研究者而言，选型建议是明确的。若任务依赖突发声响定位关键画面，例如警报、旁白历史解说或环境切换声，应保留音频引导支路并维持约 2,048 个高显著音频锚点，但不可单独使用音频分，否则会丢掉安静证据。若设备显存有限且视频长达数十分钟，固定 8,192 视觉预算的分层压缩比按比例截断更稳妥，核心集做细粒度去重，背景集做激进池化。教学示例可对照盖瑞案例体会，蓝色蛇形画面加百年断裂旁白缺一不可，任何单路打分都无法还原完整的社会结构推断。

#### 主基准上的准确率与证据落差

在 4,000 道题的比较中， Gemini 2.5 Pro 总分 73.2 分保持领先， Qwen3-VL-235B-A22B 以 55.3 分为开源前列， GPT-4o 受限于 50 帧采样仅得 46.9 分，本方法以 44.5 分超过同基座的全模态对照。更关键的落差在证据分上， Qwen3-VL-235B-A22B 选项准确率 55.1 分而证据分仅 8.5 分，总分被拉低到 34.9 分， Gemini 2.5 Pro 证据分 35.2 分而总分 54.2 分，说明只看选项会高估模型的证据诚实度，必须以条件项惩罚无证据猜测。

#### 压缩预算与跨基准表现

跨基准上，本方法在固定预算下相对全词元基线达到 101.5% ，在 8 类场景平均 47.2 分超过全词元的 46.8 分，消融中文本引导单用 67.0 分，音频引导单用反而降到 63.3 分，两者融合升至 67.4 分，再加差异化压缩达到 67.8 分。词元组合以 8,192 个视觉加 2,048 个音频为拐点，继续增至 12,288 个视觉加 4,096 个音频反而回落，证实过多词元会重新引入噪声并稀释注意力，固定预算的去重与回捞比单纯放大窗口更稳健。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率与步长、码率、通道数与前瞻延迟，推理采用固定视觉 8,192 个词元与音频 2,048 个锚点预算，未报告实时率与延迟
- **训练与评测数据**：选择器训练使用 LLaVA-Video-178k 中最长的 50,000 条样本，评测使用 784 个长视频与 4,000 道问答，时长 600 秒到 7,500 秒，平均约 43 分钟，另有 3,704 个候选视频用于筛选
- **算力与训练耗时**：开源评测部署使用 2 卡 H20 ，选择器训练使用 4 卡 H20 ，教师模型为 Qwen2.5-VL 72B ，学生模型为 Qwen2.5 0.5B ，原文未披露训练步数与总耗时
- **核心超参数与配置**：生成温度 0.01 ，最大生成长度 8,192 个词元，批大小 8 ，学习率 0.00001 ，融合权重 0.7 ，视觉预算 8,192 ，音频锚点 2,048 ，激进压缩比 4 ，高斯宽度系数 0.5 ，证据权重 0.5 ，总分权重 0.6 与 0.4 ，否决阈值负 0.5 ，交并比阈值大于 0.75
- **推理速度与部署开销**：固定预算推理避免词元爆炸，标准 128 帧下约等价于 40% 保留并可扩展到上千帧，相对性能达 101.5% ，原文未披露实时率、前瞻延迟与显存占用
- **开源产物与协议状态**：原文未提供可验证的公开链接，代码、权重、数据与演示均不能视为已公开，第三方尚无法直接运行
- **附录与补充材料要点**：附录提及持续时长分层、超长序列分层处理策略、不同长度影片的提示设计细节与更多跨基准分析，另有极端时长退化与注意力稀释的补充实验

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4938`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4938) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8113.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从3704个2024年后影视叙事经五维打分、Z分数去偏与一票否决筛选784长视频，奠定深度耦合基础。

- 核心优势：以证据条件总分揭露Qwen3-VL多选55.1但证据仅8.5的幻觉红利，凸显评测诊断价值。

- 核心优势：表6全消融保留单音频引导降至63.3的负结果，双流融合以101.5%相对性能超越完整词元基线。

- 主要短板：摘要称不足60%准确率与表2总体73.2存在字面口径出入，仅表3联合54.2不足60。

- 主要短板：语义打分依赖Qwen3大模型代理而无人工主观听测对照，难排除模型偏好。

- 主要短板：全文无真实延迟、吞吐或功耗实测，固定预算泛化与成本未经验证，工程证据仅为口头声称。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
