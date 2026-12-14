---
title: "SoundingBoxes: What, When, and Where Sounds Occur in Videos"
date: 2026-12-14
draft: false
tags: [联合声音事件检测定位, 说话人分离标注, 知识蒸馏, 偏好优化]
categories: [论文速递]
description: "稠密视听定位要求对同一声音同时给出内容描述、起止时间与屏内外边框，SoundingBoxes 以单次前向蒸馏六模型级联，在 300 个片段的联合评测上接近两倍于 Gemini 3.1 Pro，而视觉修正与屏内外权衡决定了增益与代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17343"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "稠密视听定位如何一次回答内容时间与位置"
paper_digest_original_title: "SoundingBoxes: What, When, and Where Sounds Occur in Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17343v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17343v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17343v1.pdf"
paper_digest_version_manifest_sha256: "e8c518514f775d8714a8139bc8c3aefe2684017990e3b5b846b5f8ce23cd3645"
paper_digest_primary_task: "联合声音事件检测定位"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.seld","label":"联合声音事件检测定位"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "稠密视听定位要求对同一声音同时给出内容描述、起止时间与屏内外边框，SoundingBoxes 以单次前向蒸馏六模型级联，在 300 个片段的联合评测上接近两倍于 Gemini 3.1 Pro，而视觉修正与屏内外权衡决定了增益与代价。"
paper_digest_reader_sections: [{"heading":"声音三问为何需要联合回答：内容、时间与位置","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单模型如何一次给出三类答案：输入、输出与三种查询","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"级联标注如何从音频初稿走向视听对齐：四阶段与单元切分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"微调与偏好优化如何保留时间能力：冻结边界、数据量与解码","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"联合评测与单项评测说明了什么：协议、公平性与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉视觉修正与强化屏外拒绝会发生什么：增益来源与权衡","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论的边界与复现前提：假设、未验证条件与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Georgia Institute of Technology"],"name":"Mengyu Yang"},{"affiliations":["Adobe Research"],"name":"Oriol Nieto"},{"affiliations":["Adobe Research"],"name":"Johannes Imort"},{"affiliations":["Adobe Research"],"name":"Anqi Yang"},{"affiliations":["Adobe Research"],"name":"Zhiwen Cao"},{"affiliations":["Adobe Research"],"name":"Naji Khosravan"},{"affiliations":["Georgia Institute of Technology"],"name":"James Hays"},{"affiliations":["Adobe Research"],"name":"Justin Salamon"},{"affiliations":["Adobe Research"],"name":"Bryan Russell"},{"affiliations":["Adobe Research"],"name":"Prem Seetharaman"}]
paper_digest_abstract_sha256: "b45bb9d2192695953cd52464514736dc88352f5dbc3bac911d7cadcd2e3d2bed"
paper_digest_sidecars: {"citation.bib":{"sha256":"e35bab8062dc8cf866373e0ebfb0d23561013cbc3ac73c4558f58f51c6846f06","url":"/audio-research-portal/client/papers/2026-12-14/2612-17343/citation.bib"},"citation.json":{"sha256":"23720b95baac36c6d8d62ed21bedcab2e5a0e816c120e77fab1b5662e47eb016","url":"/audio-research-portal/client/papers/2026-12-14/2612-17343/citation.json"},"citation.ris":{"sha256":"599d78a56286667321ce8f6d8bdae154908439cfaefeb3f9b8712fb4e1419a75","url":"/audio-research-portal/client/papers/2026-12-14/2612-17343/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5ebff3d63cdb48bfeecf36ec60512f209ecdae461afcfd0e9d134d8e7668137d","url":"/audio-research-portal/client/papers/2026-12-14/2612-17343/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "366722bbb489ed063d4700b195d6604568b75372d5c7d9b0084c73b7d566aae6"
paper_digest_api_reader_plan_sha256: "cb466e59b6f9aa4ad75f04876564b4cb6d907d698135dc387bc4a8c7db36de07"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9712835694887b9e2478f35489ec24a8232cf549091c81ae27e23cd1a0abc109"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a7930c886eccc53b8609957af237aa350292809e4d7903f006eb4ceb619da2fd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cdfd22bef5d223b9a0e878d6141d869083529ab62e0b506a0aaf959e03f3bb42"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "af30307ca5f7d7355602fe727d597e230fe33c2de03b612e8ad02272485cbcbe"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 稠密视听定位如何一次回答内容时间与位置

> 英文题目：*[SoundingBoxes: What, When, and Where Sounds Occur in Videos](https://arxiv.org/abs/2612.17343v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[联合声音事件检测定位](/audio-research-portal/papers/?concept=task.seld)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Mengyu Yang：Georgia Institute of Technology
- Oriol Nieto：Adobe Research
- Johannes Imort：Adobe Research
- Anqi Yang：Adobe Research
- Zhiwen Cao：Adobe Research
- Naji Khosravan：Adobe Research
- James Hays：Georgia Institute of Technology
- Justin Salamon：Adobe Research
- Bryan Russell：Adobe Research
- Prem Seetharaman：Adobe Research

## 📌 核心摘要

**问题与瓶颈：** 密集音视频定位要求对视频中每个声音事件联合回答是什么、何时发生与声源在画面何处，其中是什么包含非语音开放词汇描述与语音转写加说话人归属，何时为多段起止时间，何处为逐单元在屏或离屏判断加在屏边界框。现有路线把声源定位、说话人分离标注、声音事件检测与字幕生成拆给各自专用模型，输出无法链接到同一声源，全模态模型在需同时满足时间、命名与位置时落后明显。根本原因在于纯音频描述对声源经常歧义，且镜头切换会使同一声音在在屏与离屏之间翻转，时间、命名与位置误差逐级放大。

**核心思路与方法架构：** 思路是用自动管线先生成带链接的 what、when 与 where 标签，再把管线蒸馏为单个全模态模型并保留单次前向联合预测。管线先由 TAC2 给出音频字幕与时间窗并由 TransNet V2 检测场景切换，再对语音用音视频说话人分离模型、对非语音引入视觉修正描述并可保留、改写、缩短、切分或删除事件。接着由 Qwen3.8-27B 按切点划分的不重叠单元判定在屏或离屏并给出源名词，再由 Qwen3.8 给出实例参考框与外观描述并由 LocateAnything-3B 在每单元多帧上落实边界框。模型端微调 Qwen3-Omni-30B-A3B-Captioner，只在语言主干注意力投影上加 LoRA，其余冻结，支持开放、时间查询与描述查询模式，输出总览、说话人注册表、镜头切换点与事件列表，再以说话人归属 F1 为偏好信号做直接偏好优化。

**关键实验与核心代价：** 在 AVATAR-300 的 Single-sound 子集上，以 Grounding F1 为指标，SoundingBoxes 为 80.2%，高于 Gemini 3.1 Pro 的 53.5%。在 AVATAR 的声音描述任务上，以 ACC 为指标，SoundingBoxes 为 80.4%，高于 TAC2 的 60.2%，但低于 Gemini 3.1 Pro 的 85.6%。在 OmniCapBench 的镜头切分任务上，以 Shot F1 为指标，SoundingBoxes 为 82.1%，高于 Gemini 3.1 Pro 的 76.2%，训练数据从 25k 增至 400k 时 AVATAR 上的 Grounding F1 从 53.2% 升至 57.2%。代价上标注管线共 6 个模型，总参数 1.1T，平均每片段 34.7 次模型调用，而 SoundingBoxes 总参数 32.1B，仅需 1.0 次调用。

**适用边界与深读导览：** 结论成立前提是约 10 s 的 AVATAR 片段、时间交并比阈值 0.5 与框交并比阈值 0.5、忽略区重叠至少 80% 不计入预测数、匈牙利算法逐级重匹配加细粒度合并，以及大语言模型法官只看类别与描述文本的设定。长视频、密集重叠语音、音乐细粒度区分与离屏阈值选择仍未覆盖，离屏抑制与在屏定位之间存在权衡。后文值得重点核查音视频精修去掉后的下降、数据规模与直接偏好优化各自贡献，以及阈值、场景与预填标注下的排序稳定性。

## 🔗 开源与复现资源

- 论文所列链接：<https://soundingboxes.github.io/> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/my-yang/AVATAR-300> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 声音三问为何需要联合回答：内容、时间与位置

#### 内容时间位置的绑定方式

稠密视听定位要求对同一声音事件同时回答三个问题：内容是什么，发生在何时，声源在何处。前者对非语音是开放词汇描述，对语音还包含文字转写与嗓音描述。中间是每段发声的起止时间，后者是判断声源是否可见并在可见时给出边框。既有做法用不同专用模型分别完成定位、描述与转写，输出之间没有关联，无法知道哪句话对应哪个框。

内容分支需要区分语音与非语音。非语音事件用一句话说明声源外观与发声动作，例如手部拨动扑克牌的脆响。语音事件归入说话人注册表，用编号区分身份，如 S1 为戴眼镜穿蓝色外套的成年男子，并记录每句转写与语言代码。类别标签只保留 4 种，分别为语音、音乐、音效与背景，用于后续按类型拆分统计。

时间与位置分支有明确的数值规则。时间分辨率要求 0.1 s，声音停顿超过 0.5 s 即切分为两个窗口。评测时预测窗口并集与真实窗口并集的时间交并比需满足 \(\tau_t \ge 0.5\)，等于 0.5 时算作通过。位置要求在真实窗口内每个已标注帧上屏内外判断正确，且可见帧上预测框并集与真实框并集的平均交并比满足 \(\tau_{box} \ge 0.5\)，等于同样通过。场景切换会使同一事件前后分属不同单元。

#### 基准集的场景配比与分母

为直接评测三问联合能力，原文从 AVATAR 中抽取 300 个约 10 s 的片段，均衡覆盖 4 种场景。下表列出各场景的片段数、声源数、语音声源数与已标注帧数，可据此理解分母构成与语音占比差异。该配比决定了后续联合分数的分母与语音拆分的基数，屏外场景语音占比更高，对说话人归属提出更高要求。

| Scenario | Clips | Sources | Speech sources | Annotated frames |
| --- | --- | --- | --- | --- |
| Single-sound | 75 | 80 | 10 | 362 |
| Mixed-sound | 75 | 129 | 20 | 368 |
| Multi-entity | 75 | 93 | 29 | 368 |
| Off-screen | 75 | 126 | 54 | 360 |
| Total | 300 | 428 | 113 | 1,458 |

全集共 300 个片段，428 个声源，113 个语音声源，1,458 个已标注帧。单声场景 75 个片段仅 10 个语音声源，屏外场景 75 个片段却有 54 个语音声源，说明屏外评测更依赖听觉与说话人归属。混合声场景声源最多，达到 129 个，多实体场景次之，时间与位置的联合难度随声源密度上升。

### 单模型如何一次给出三类答案：输入、输出与三种查询

#### 3 种输入模式的分工

SoundingBoxes 用同一个系统提示词处理所有任务，始终联合输出总览、说话人注册表、镜头切换时刻与事件列表。开放模式输入完整视频并描述全部声音，时间查询模式额外接收指定时刻列表并只在这些时刻给出可见声源的边框，描述查询模式额外接收声音描述、说话人描述或转写并只返回匹配事件的完整时间与位置。3 种模式共享输出格式，避免为单项任务维护分支。

下图左侧为厨房场景的多声视频与底部波形，包含男女对话与手持搅拌器轰鸣，中间为定位、时间定位、描述与转写四个分离模型的割裂输出，右侧为单模型给出的关联结果，颜色与时间条将说话人身份、转写文本与声源边框绑定，适合对照理解联合的含义。

![原论文 Figure 1：Left: Given an input video with associated audio, we seek to perform audio-visual understanding…](/audio-research-portal/images/papers/2612.17343/figure-1-4226301d343ecca4.png)

*论文图 1：多声视频输入下分离模型输出割裂与单模型内容时间位置关联输出的对比示意（原论文 Figure 1）。*

右侧用蓝色框标出穿红色短袖的男子，用橙色框标出穿灰色衬衫的女子，用绿色框标出搅拌器，时间条上蓝色、橙色与绿色分别对应 2 位说话人与搅拌器轰鸣。转写“我很好奇味道如何” 与“No， no， no” 直接落在各自说话人的时间段上，而中间的定位框与描述文本无法互指。这种一一对应正是联合输出要解决的断裂问题。

#### 一秒样本的端到端走向

以 1 s 输入为例，视频按 5 FPS 采样并缩放到 288×512，得到 5 帧画面，音频按 16 kHz 采样，得到 16,000 个采样点。画面与音频分别经过冻结的视觉编码器与音频编码器，再进入语言主干。语言主干的注意力查询、键、值与输出投影上带有 LoRA 权重，其余参数冻结。模型输出为单行文本，包含四个标签段，时间为 2 位小数并四舍五入到 0.1 s，边框为 0～1,000 网格上的整数四元组，未披露的编码器维度与词表细节原文没有给出。

### 级联标注如何从音频初稿走向视听对齐：四阶段与单元切分

#### 初稿生成与视觉修正

标注级联分为四个阶段。第一阶段只听音频生成初稿，TAC2 对整段音频做三次处理，先转写语音，再做纯音频说话人切分并将转写拆为带起止时间的语句，最后结合前两步上下文为每个声音事件写出描述与起止时间。时间分辨率为 0.1 s，每段事件结尾标注语音、音乐、音效或背景四类之一。第一次处理用 Qwen3-Omni-30B-A3B-Captioner 底座，后两次用 TAC2 适配权重。同时用 TransNet V2 对每帧计算切换概率，超过 0.5 即记一次切换，不设最小镜头长度，渐变过渡自成短段。

第二阶段引入视觉修正初稿。所有语音事件连同 2 FPS 视频与音频一起送入视听说话人分离模块，输出全片统一的说话人注册表，可见者同时描述外貌与嗓音，不可见者只描述嗓音，并将每句转写归属到 S1 、 S2 等编号，该模块只在含语音片段运行。非语音事件由 MiMo-V2.6-Pro 单次通读全片音频、带时间戳的 2 FPS 画面与初稿事件，逐个决定保留、改写、切分或删除，并剔除房间底噪等无效氛围音。语音事件仅作上下文，转写不被改动，笑声与叹息归入音效，新时间窗须落在原窗之内，若输出不是合法结构化文本则最多重试三次。

仅听音频时声源判断常有歧义，例如把纸堆敲击桌面误写为锤击硬面，画面可澄清真正动作与材质。修正阶段因此要求模型结合事件时段内的画面证据确认最可能的声源，必要时改写描述，并核验每段初稿是否在音频中真实可闻。噪声基底常被误作事件，房间嗡鸣等无效氛围音在此统一剔除，避免进入后续单元切分与定位。

#### 单元切分与实例定位

第三阶段按镜头切换将事件窗口切分为互不重叠的单元，例如 13.6 s 至 18.8 s 的窗口在 16.9 s 处有切换，即分为 13.6 s 至 16.9 s 与 16.9 s 至 18.8 s。Qwen3.8-27B 单次通读全片 2 FPS 画面、修正后描述与注册表，判断每个单元屏内外状态并给出声源名词，如男子、纸堆或小号，名词保持类别级以作为定位先验。这样切分是因为切换常转入不同画面，前一画面可见声源在后一画面可能已不在画面内，同一事件因此可含多个屏内外标签。若声源在单元内进出画面，可进一步拆为屏内与屏外子段，屏外子段不进入定位且不分配边框。

第四阶段先由 Qwen3.8 对每个窗口的每个屏内片段取中间帧预测参考框，并写出可唯一指代该实例的外貌描述，例如戴眼镜穿浅蓝衬衫的男子，同时参考前后 1 s 内同镜头的 2 FPS 上下文帧。随后在每个单元内选 4 帧，用 LocateAnything-3B 以该描述查询每帧的边框，输出 0～1,000 网格坐标。若同一帧出现多个同类实例，逐个查询并仅保留与参考框重叠的区域，屏外片段不进入本阶段。该分工利用推理模型确定实例身份，再用定位专用模型在多帧上落实边框，以降低单模型直接预测多帧边框的方差。

确定具体实例时侧重动作线索而非仅凭类别出现，例如手部接触、敲击动作或发声口型，只有正在产生声音的物体才被选中。模型先在中间帧给出参考框以固定身份，再生成可区分同类实例的外貌描述，后续定位严格以该描述为准逐帧查询。这种先定身份再落实多帧边框的分工，使身份判断与框位置解耦，也为屏内外标签与描述之间保留可追溯的对应关系。

### 微调与偏好优化如何保留时间能力：冻结边界、数据量与解码

#### 监督微调的冻结边界

训练底座为 Qwen3-Omni-30B-A3B-Captioner，仅在语言主干每层注意力查询、键、值与输出投影上附加 LoRA 权重，其余音频编码器、视觉编码器与语言主干参数全部冻结，适配权重由 TAC2 的适配器初始化。LoRA 秩为 512，缩放系数为 32，丢弃率为 0.05，优化器为 AdamW，一阶与二阶动量系数分别为 0.9 与 0.95，权重衰减为 0，梯度裁剪为 1.0，精度为 bfloat16，调度为余弦衰减至 1e-6。该初始化保留了仅音频描述与时间戳能力，便于后续接入视觉信息以完成三类联合判定，而冻结编码器可避免破坏已学到的听觉与视觉表征。

训练集包含 400,000 个最长 30 s 的视频，覆盖多镜头、多语言与多声混合，视频经过筛选以覆盖多样内容与复杂度，常见屏内外交叠与多语种对白。输入视频按 5 FPS 采样并缩至 288×512，音频按 16 kHz 采样。三个输入模式等概率采样，开放模式描述全片全部事件，时间查询模式在给定时刻补框，描述查询模式按声音描述、说话人描述或转写片段过滤。时间查询模式每次采样 5 至 8 帧，半数请求聚焦单一事件的连续多帧，并包含无可见声源的时刻以学会不输出边框。

#### 偏好优化与推理执行

监督微调后针对说话人归属做直接偏好优化，以说话人引用准确率为偏好信号。每段至少含 2 位说话人的片段采样八次生成，采样温度为 1.0，取最高分与最低分组成一对，要求两者分差至少 0.2，且高分者的转写准确率不低于低分者 0.05 以上，每段最多保留 2 对，共得到 8,161 对。该约束避免以牺牲转写换取归属，训练时偏好批次与监督批次交错进行。每步一半计算资源处理偏好对，另一半处理监督片段，损失为监督损失加偏好损失再加 0.2 倍选中样本交叉熵，参考模型即监督微调模型，偏好系数为 0.1。

监督微调共 20,000 步，峰值学习率为 5e-4，预热为 100 步，每步批量为 32 个片段。偏好优化共 1,500 步，峰值学习率为 5e-6，预热为 25 步，每步批量为 4 对偏好对加 4 个监督片段。输出为总览、说话人注册表、镜头切换时刻与事件列表 4 段，边框取 0～1,000 网格整数坐标，时间为 2 位小数并按 0.1 s 取整。推理时所有评测均用贪心解码，最多生成 5,000 个新词元，同一解析器截取完整事件，截断时保留已完成部分。教师级联平均每片段调用 34.7 次模型，总参数为 1.1T，激活参数为 82.6B，而 SoundingBoxes 以 4.9B 激活参数单次前向完成全部输出，延迟与显存占用原文未披露。

3 种输入模式共用同一 4 段输出，只是用户请求不同，开放模式描述全片，时间查询模式在指定时刻补框，描述查询模式按声音描述、说话人描述或转写过滤。开放数据版本同样标注 400,000 个公开视频并剔除评测重叠，标注级联与训练流程保持一致，仅做监督微调而不做偏好优化，用于检验公开数据能否复现相近效果。

### 联合评测与单项评测说明了什么：协议、公平性与代价

#### 累积准则与匹配口径

联合评测在 AVATAR-300 上以时间查询模式运行，请求时刻为 AVATAR 已标注帧的时刻除以帧率并四舍五入到 0.1 s。每个非语音事件为一个预测声源，每个预测说话人覆盖其全部话语。匹配分 3 级累积，时间级要求时间交并比 ≥0.5，内容级要求 GPT-5.4 法官判定描述命名了真实声源，位置级要求真实窗口内每帧屏内外正确且可见帧平均框交并比 ≥0.5。各级均用匈牙利算法一对一匹配并重算，全片汇总后按 2 倍真正例除以预测数加真实数计算 F1，而非先算每片再平均。

下表比较联合任务 3 级分数，数值均为百分比，方向均为越高越好，包含两家开放与闭源多模态模型、教师级联与两个 SoundingBoxes 变体，可直接读出随条件增加的衰减。三列为累积关系，同一事件须同时满足时间、内容与位置才能计入最右列，适合观察从时间到联合的保持能力与蒸馏后的超越幅度。

| Method | When↑ | +What↑ | +Where↑ (Grounding F1) |
| --- | --- | --- | --- |
| Gemini 3.1 Pro [16] | 65.5 | 58.4 | 31.2 |
| Qwen3-Omni-Instruct [49] | 31.1 | 12.1 | 2.7 |
| Annotation pipeline | 81.6 | 72.2 | 56.8 |
| SoundingBoxes | 84.4 | 79.6 | 60.8 |
| SoundingBoxes-OpenData | 84.7 | 81.8 | 62.9 |

按原文算一步，SoundingBoxes 最右列为 60.8%，Gemini 3.1 Pro 为 31.2%，相减得 29.6 个百分点，相除得 60.8 ÷ 31.2 ≈ 1.95 倍，接近 2 倍。教师级联三列为 81.6%、72.2% 与 56.8%，SoundingBoxes 三列为 84.4%、79.6% 与 60.8%，在每 1 级均超过教师。公开数据变体对应为 84.7%、81.8% 与 62.9%，为同表最高，但该变体未做偏好优化。Qwen3-Omni-Instruct 仅得 31.1%、12.1% 与 2.7%，说明未经训练的开放模型难以绑定三者。

#### 分场景与语音拆分

下表将最右列分数按 4 种场景与语音非语音拆分，同样为百分比且越高越好，可观察多声与多实体条件下的保持能力以及语音分支的优势来源。六列分母不同，单声与屏外各 75 个片段但声源数与语音占比差异显著，不可跨列相减比较绝对难度，仅能同列对比模型。

| Method | Single-sound | Mixed-sound | Multi-entity | Off-screen | Speech | Non-speech |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini 3.1 Pro [16] | 53.5 | 28.9 | 27.6 | 22.4 | 27.3 | 32.7 |
| Qwen3-Omni-Instruct [49] | 5.3 | 1.4 | 5.9 | 1.5 | 10.9 | 1.2 |
| Annotation pipeline | 79.3 | 48.5 | 53.4 | 52.0 | 74.5 | 50.5 |
| SoundingBoxes | 80.2 | 50.9 | 61.0 | 56.4 | 81.7 | 53.6 |

SoundingBoxes 在单声 80.2%、混合声 50.9%、多实体 61.0%、屏外 56.4%、语音 81.7% 与非语音 53.6% 六列均为同表最高，逐格核对成立。最大差距在语音，81.7% 对 27.3%，相差 54.4 个百分点。Gemini 在非语音 32.7% 略高于语音 27.3%，而 SoundingBoxes 语音明显高于非语音，说明说话人注册表与转写归属带来了主要增益。

### 去掉视觉修正与强化屏外拒绝会发生什么：增益来源与权衡

#### 视觉修正的隔离效果

为隔离视觉修正的作用，对比完整级联与去掉视听修正后直接使用仅音频描述的版本。下表上半为联合 3 级分数，下半为屏内定位与屏外拒绝，变化列为百分点差，方向均为越高越好，可读出内容命名对联合的贡献。其中定位交并比与真负率均在 AVATAR-500 上用 SAM 3 掩膜评测，与联合评测的片段集合不同。

| Metric | Full pipeline | w/o AV refinement | ∆ |
| --- | --- | --- | --- |
| Dense audio-visual grounding |  |  |  |
| When↑ | 81.6 | 68.4 | −13.2 |
| +What↑ | 72.2 | 50.9 | −21.3 |
| +Where (Grounding F1)↑ | 56.8 | 38.9 | −17.9 |
| Sound source localization |  |  |  |
| Single-sound CIoU↑ | 78.5 | 78.1 | −0.4 |
| Mixed-sound CIoU↑ | 70.5 | 68.3 | −2.2 |
| Multi-entity CIoU↑ | 64.4 | 60.8 | −3.6 |
| Off-screen TN↑ | 83.9 | 85.5 | +1.6 |

去掉修正后时间级从 81.6% 降至 68.4%，相差 -13.2 个百分点，内容级从 72.2% 降至 50.9%，相差 -21.3 个百分点，最终联合从 56.8% 降至 38.9%，相差 -17.9 个百分点。定位上单声仅降 -0.4 个百分点，混合声降 -2.2 个百分点，多实体降 -3.6 个百分点，屏外真负率反升 1.6 个百分点，说明视觉主要解决声源命名歧义，而非边框回归本身。

#### 屏外拒绝的代价曲线

下图横轴为屏外偏好优化步数 0 至 3,000，纵轴为 AVATAR-500 上的百分比分数，橙色曲线为屏外真负率，蓝色曲线为屏内定位交并比，掩膜由 SAM 3 从边框生成，可直观看出两条曲线的反向走势与最终模型的折中位置。起点为 400,000 片段监督模型，未经过屏外偏好优化。

![原论文 Figure 5：On-screen localization vs.](/audio-research-portal/images/papers/2612.17343/figure-2-e3b29857d3a3144f.png)

*论文图 2：屏外偏好优化步数增加时屏外真负率上升而屏内定位交并比下降的权衡曲线（原论文 Figure 5）。*

在该子图中，橙色屏外真负率从步骤 0 的 89.7% 升至 2,500 步的 97.1% 峰值，3,000 步回落至 96% 附近。蓝色屏内定位交并比从 70.8% 单调降至 3,000 步的 42.6%，降幅超过 28 个百分点。采用说话人归属偏好优化的最终模型达到 72.0% 定位交并比与 90.0% 真负率，略高于起点，说明针对屏外拒绝的直接优化以牺牲屏内定位为代价，未被最终模型采用。

### 结论的边界与复现前提：假设、未验证条件与选型建议

#### 假设边界与未验证条件

结论依赖若干假设。AVATAR 仅标注所属类别的声源，伴奏与背景闲聊等 34 个片段中的 47 处忽略区不计入分母，未匹配但 80% 落入忽略区的预测不计为误报。基准含 300 个约 10 s 片段，四类场景各 75 个，共 428 个声源与 1,458 个已标注帧，其中语音声源含歌唱共 113 个。法官仅见类别词与单句描述，不见时间信息，温度为 0，粒度合并将同一真实源的多个预测合并后仍需整体通过 3 级，避免碎片化刷分。镜头切换检测阈值为 0.5，窗口停顿切分阈值为 0.5 s，分辨率为 0.1 s，等于阈值时均算通过。

多项部署条件未经验证。时间戳评测将长视频切为 10 s 窗、步长为 8 s，最后一窗对齐尾部，短于 0.3 s 的片段丢弃，预测窗间隔小于 2 s 则合并，匈牙利算法按时间交并比匹配并以 0.5 为命中线，类别标签不参与匹配。预填充与人工重标的平均时间交并比为 0.92，两套标注下方法排序不变。匹配在每 1 级重新运行，按总时间交并比打破并列，避免仅凭时间配对后再因描述不同受罚。跨窗长时依赖与流式延迟、首词元时延与显存占用原文均未披露。音乐与音效命名难度不同，屏内定位与屏外拒绝存在此消彼长的权衡，单任务训练并未超越联合训练，但仅覆盖语音、时间戳与边框三个单任务。

#### 工程选型与复现前提

选型上，若追求单次前向的实用成本，应选 4.9B 激活参数的单模型而非平均 34.7 次调用的六模型级联，后者总参数为 1.1T，激活参数为 82.6B。公开变体 400,000 个视频中 Kinetics-700 占 36.1%，YFCC100M 占 31.5%，VGGSound 占 19.0%，其余来自五个公开集合。若训练数据受限，公开数据变体在未做偏好优化时已取得更高联合分数，但在说话人归属上仍弱于经过偏好优化的正式模型。论文给出项目页链接与 AVATAR-300 数据集链接，本轮所见可访问，代码权重与运行说明原文未明确给出是否公开，不宜视为已可直接运行。

复现需准备 400,000 个最长 30 s 的训练片段与同等规模公开变体，视频按 5 FPS 与 288×512 处理，音频按 16 kHz 处理。优化器为 AdamW，LoRA 相关超参与调度见规格卡，输出为总览、说话人注册表、镜头切换时刻与事件列表 4 段，边框为 0～1,000 网格坐标，时间为 2 位小数并按 0.1 s 取整。所有任务共用同一系统提示，推理用贪心解码并以同一解析器保留完整事件。补充材料覆盖单任务对比、屏内外权衡、镜头切分、AVATAR-500 对照、评测协议、训练推理细节、开放数据来源、级联细节与修正消融，可据此核对冻结范围与解析规则。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频按 5 FPS 采样并缩放到 288×512，音频按 16 kHz 采样，时间分辨率为 0.1 s，停顿超过 0.5 s 切分窗口，边框为 0～1,000 网格整数坐标，每单元标注 4 帧，实时率与前瞻延迟原文未披露
- **训练与评测数据**：监督训练用 400,000 个最长 30 s 的多镜头多语言混合视频，公开数据变体用 400,000 个公开视频并去除评测重叠，评测用 AVATAR-300 的 300 个约 10 s 片段与 AVATAR 的 5,000 个片段
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与整批耗时，推理硬件与显存占用亦未披露，仅说明贪心解码与单次前向执行
- **核心超参数与配置**：LoRA 秩为 512，缩放为 32，丢弃率为 0.05，优化器为 AdamW，参数为 0.9 与 0.95，余弦衰减至 1e-6，监督微调 20,000 步，偏好优化 1,500 步，采样温度为 1.0，法官温度为 0
- **推理速度与部署开销**：教师级联总参数 1.1T，激活参数 82.6B，平均每片段 34.7 次调用，单模型激活参数 4.9B 单次前向完成，最大生成 5,000 个新词元，延迟与吞吐原文未披露
- **开源产物与协议状态**：论文给出项目页链接与 AVATAR-300 数据集链接，本轮所见可访问，代码权重与运行说明原文未明确给出是否公开
- **附录与补充材料要点**：所给材料包含第 8 至 17 节补充，覆盖单任务对比，屏内外权衡，镜头切分，AVATAR-500 对照，联合指标与法官提示词，评测协议，训练推理细节，开放数据来源，级联细节与修正消融

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17343v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AVATAR-300 三级 F1 全面超越 Gemini，Grounding F1 达 60.8% 近双倍于 31.2% 且超越教师管线 56.8%。

- 核心优势：单声源 CIoU 达 81.2% 大幅领先 Gemini 的 55.1% 与 LAIP 的 27.6%，混合声源 71.8% 领先 38.0%，DiaDemBench REF 达 66.2% 居首。

- 主要短板：整体字幕准确率 80.4% 低于 Gemini 的 85.6%，音乐子组 76.7% 低于 88.2%，时间戳与平均时间交并比均落后于 TAC2。

- 主要短板：离屏 TN 为 89.8% 落后于 SLAVC 的 96.5% 与 Gemini 的 92.1%，附录离屏 DPO 使在屏 CIoU 从 70.8% 降至 42.6% 存在权衡。

- 主要短板：公开数据版与最终版同时相差数据源与 DPO 无法单独归因，400K 的 57.2% 略低于 100K 的 58.2% 且作者多处归因仅为推测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
