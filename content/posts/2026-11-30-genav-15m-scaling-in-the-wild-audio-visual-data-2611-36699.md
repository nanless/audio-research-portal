---
title: "GenAV-1.5M: Scaling In-the-Wild Audio-Visual Data for Generation"
date: 2026-11-30
draft: false
tags: [音视频生成, 数据集构建, 数据集]
categories: [论文速递]
description: "针对野外视频中可听事件与可见声源对应稀疏且易被语音音乐遮蔽的问题，GenAV-1.5M 以 182 类检索加零样本初筛加选择性压制加联合核验的九步流程得到 1,541,720 段 10 秒片段与联合描述，在三类生成上把 FD 从 13.85 降至 7.88、FVD 从 251.08 降至 50.11，代价是依赖开源大模型能力、短片段与链接失效风险且生成听测仍缺席。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36699"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "野外音画对应如何支撑生成：GenAV-1.5M 解读"
paper_digest_original_title: "GenAV-1.5M: Scaling In-the-Wild Audio-Visual Data for Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36699v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36699v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36699v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对野外视频中可听事件与可见声源对应稀疏且易被语音音乐遮蔽的问题，GenAV-1.5M 以 182 类检索加零样本初筛加选择性压制加联合核验的九步流程得到 1,541,720 段 10 秒片段与联合描述，在三类生成上把 FD 从 13.85 降至 7.88、FVD 从 251.08 降至 50.11，代价是依赖开源大模型能力、短片段与链接失效风险且生成听测仍缺席。"
paper_digest_reader_sections: [{"heading":"野外实拍为何难以直接拿来训练音画生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"九步三阶段流程怎样把 26,120,000 候选压缩到 1,540,000","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"单模态初筛与语音音乐压制如何确立可听可见对应","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三类生成任务上分布质量与外部泛化有何提升","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"受控数据对比与规模变化是否带来稳定增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Dallas"],"name":"Saksham Singh Kushwaha"},{"affiliations":["The University of Texas at Dallas"],"name":"Preet Mukeshkumar Sojitra"},{"affiliations":["The University of Texas at Dallas"],"name":"Ahnaf Adib"},{"affiliations":["ELLIS Institute Finland","Aalto University"],"name":"Weiguo Pian"},{"affiliations":["Stony Brook University"],"name":"Harsh Singh"},{"affiliations":["The University of Texas at Dallas"],"name":"Zijun Cui"},{"affiliations":["The University of Texas at Dallas"],"name":"Jia Li"},{"affiliations":["The University of Texas at Dallas"],"name":"Sarthak Kumar Maharana"},{"affiliations":["The University of Texas at Dallas"],"name":"Lujing Xie"},{"affiliations":["The University of Texas at Dallas"],"name":"Shijian Deng"},{"affiliations":["University of Toronto"],"name":"Kai Wang"},{"affiliations":["The University of Texas at Dallas"],"name":"Latifur Khan"},{"affiliations":["NVIDIA"],"name":"Wei Xiong"},{"affiliations":["The University of Texas at Dallas"],"name":"Yapeng Tian"}]
paper_digest_abstract_sha256: "951a4011905061dc8c0538ec25af6bdfc0551a450d9ae6200607d2c05572c9f3"
paper_digest_sidecars: {"citation.bib":{"sha256":"1cca55e3966bd9e17c4c69d57b796b1dd3be4af5003b0991b2ded58ae2524573","url":"/audio-research-portal/client/papers/2026-11-30/2611-36699/citation.bib"},"citation.json":{"sha256":"ecfd654d6663519c830f209da706cfa04e1fb477c75fb8d27fc8640822b304a3","url":"/audio-research-portal/client/papers/2026-11-30/2611-36699/citation.json"},"citation.ris":{"sha256":"6d86520effe0a441e8019ac98eb24f2a35a932f6b4f52b8f48eb6baf047be047","url":"/audio-research-portal/client/papers/2026-11-30/2611-36699/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4304567a84fea255b4729de49b532a40911001206f4d9c7e3a2058aa5aac5b45","url":"/audio-research-portal/client/papers/2026-11-30/2611-36699/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "818bda532d28dd1a50f66d71d1d83f6939ae0ecfa0834c89c7c8068b199250f2"
paper_digest_api_reader_plan_sha256: "13f3ad78b74487332606286e266c5216de7d9342de7072db56b93caa16f1a973"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b626e2837be2482c65f6e22f08d4f940d6eb530216c5b60ac44b57af0b2405ba"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c5a7bb5df15a47e26afdc058f97bdc65dbe23c9aee9a2b1a98844c0bd15a98dd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a0852a14eb64588679b11523beb62fc22887a71ce92b1ed636f698e4f6071460"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4a07b17208513440028c447673faeb8489d3b83f5f8c6f67f457bb32fe90a832"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 野外音画对应如何支撑生成：GenAV-1.5M 解读

> 英文题目：*[GenAV-1.5M: Scaling In-the-Wild Audio-Visual Data for Generation](https://arxiv.org/abs/2611.36699v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 8.1/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Saksham Singh Kushwaha：The University of Texas at Dallas
- Preet Mukeshkumar Sojitra：The University of Texas at Dallas
- Ahnaf Adib：The University of Texas at Dallas
- Weiguo Pian：ELLIS Institute Finland；Aalto University
- Harsh Singh：Stony Brook University
- Zijun Cui：The University of Texas at Dallas
- Jia Li：The University of Texas at Dallas
- Sarthak Kumar Maharana：The University of Texas at Dallas
- Lujing Xie：The University of Texas at Dallas
- Shijian Deng：The University of Texas at Dallas
- Kai Wang：University of Toronto
- Latifur Khan：The University of Texas at Dallas
- Wei Xiong：NVIDIA
- Yapeng Tian：The University of Texas at Dallas

## 📌 核心摘要

**问题与瓶颈：** 音视频生成需要从文本、视频或音频输入合成语义一致且时间同步的另一模态或双模态输出，输入为自然场景视频与伴随音频，输出为对齐的声音波形、视频帧序列或二者组合。现有主流路线依赖识别导向的 AudioSet 与 VGGSound 数据，仅提供类别标签而缺乏对发声动作与声音对应关系的描述，且自然视频中对应关系稀疏，可见声源可能静默，可听事件可能来自画面外，语音、音乐与后期配乐还会掩盖真实对应。仅独立检测可听事件与可见声源无法确立跨模态对应，而对数百万候选片段直接施加多模态大模型验证则计算开销过大，导致开放域高质量可生成训练数据稀缺且难以获取。

**核心思路与方法架构：** 与直接在已有识别数据集上过滤加描述的路线不同，本文保留开源零样本理解能力而新增三阶段漏斗加选择性抑制与联合验证，从 YouTube 原始长视频重建对应关系后再生成联合描述。系统以 360p 下载并经 PySceneDetect 切分场景后，先用 PEAV 以音频模板与视频模板在组内约 200 个音频提示与约 278 个视频提示中做前 5 召回过滤，再对含语音或音乐的候选以 SAM Audio 依次去除语音与音乐残留而不动音乐组音乐与人类组语音。最后将处理后音频与原始视频送入 Qwen3-Omni 做可听、可视与对应三项判定并经对称扩展与去冗余固定为 10 s，再由 Qwen3-Omni-30B-A3B-Thinking 抽取结构化证据交 Qwen3-30B-A3B-Instruct-2507 合成 12–35 词联合描述，训练时冻结 Wan2.1-T2V-1.3B 主干只更新音频 ControlNet 或以秩 64 LoRA 微调 JavisDiT++，全程为离线整理与离线生成评测。

**关键实验与核心代价：** 在 4,000 个片段的 GenAV-Test 上，视频到音频生成中本文 1B 参数 MMAudio-L 以 Fréchet Audio Distance（FD，越低越好 ↓）从 13.85 变为 7.88 低于同结构基线并以 KL 散度（KL，越低越好 ↓）从 2.16 变为 1.58 与去同步误差（DeSync，越低越好 ↓）从 0.36 变为 0.34 保持同步占优，音频到视频生成中 2.2B 参数 Wan2.1-A2V-Ctrl 以 Fréchet Video Distance（FVD，越低越好 ↓）从 251.08 变为 50.11 低于 AVSD，联合生成中 2.1B 参数 JavisDiT++ 以 FVD 从 114.10 变为 70.52 低于已公开的 SFT 加 DPO 版本。外部泛化上 Kling-Audio-Eval 以 FD 从 9.13 变为 8.62 低于 5.1B 参数 Hunyuan-Foley，Javis-Bench-Mini 以 FVD 从 283.24 变为 129.43 低于 11B 参数 Ovi，17 名受试者的人类描述偏好中本文描述占 68.9% 高于 SoundAtlas 的 24.0% 与 Auto-ACD 的 7.1%，而去除音频 ControlNet 使 A2V 的 FVD 从 50.11 回升至 238.93 证实音频分支必要，作者称跳过单模态过滤将使多模态验证耗时增至约 4 倍，原文未提供生成音频视频的人工听测 MOS 与推理时延实测。

**适用边界与深读导览：** 结论成立依赖 YouTube 公开视频可获取、PEAV 与 Qwen3-Omni 对目标类零样本判别有效以及语音音乐抑制未损伤目标事件等前提，未覆盖强噪声、画面外主导声源、版权下线导致的部分片段失效与实时流式部署场景，随文项目页可对照样例与真值差异但本文不据此推断听感排序。欲深究三阶段阈值与提示设计可查方法概述和架构对应流程，欲核对分布质量、语义对齐与同步分数的完整对照可查实验结果两表及其前后说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://sakshamsingh1.github.io/genav_webpage/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 野外实拍为何难以直接拿来训练音画生成

开放域音画生成需要同时建模画面动态、声音质感与两者在语义和时间上的对应。论文把任务分为 3 类：视频到音频 (V2A) 以视频和文本生成时间对齐的音频，音频到视频 (A2V) 以音频和文本生成同步视频，联合音画 (JAV) 以文本同时生成语义一致的音频视频对。3 类任务都要求可听事件在画面中有可见声源支撑，否则模型易学到画外音、旁白或配乐等虚假关联。

已有数据难以同时满足规模、开放域与可靠对应。面向识别的 AudioSet 与 VGGSound 以类别标签为主，存在弱对应对。面向同步的 AVSync15 仅 1,350 个训练片段，类别限制在 15 类。面向生成的 TAVGBench 与 SoundAtlas 虽补充描述，但多在已有集合上过滤和改写，继承覆盖局限。更大规模的理解与表征预训练集合则缺少面向生成的显式对应核验，前沿模型的训练数据又不公开。

下表精简对比了已有集合在规模、开放域、对应核验、文本标注与 3 类生成任务支持上的差异。对比可见多数集合仅覆盖部分任务或缺少描述文本，显式对应核验与开放域往往难以兼得，这一定位有助于理解 GenAV-1.5M 为何强调野外实拍与联合描述。本精简表仅展示原文完整 Table 1 中的四行六列，完整对比见原文。

| Dataset | #Clips | AV-Corr. | Captions | V2A | JAV |
| --- | --- | --- | --- | --- | --- |
| VGGSound [5] | 200K | ✓ | ✗ | ✓ | ✓ |
| AudioSet [14] | 2.08M | ✗ | ✗ | ✓ | ✓ |
| SoundAtlas-AS [12] | 330K | ✓ | ✓ | ✓ | ✗ |
| GenAV-1.5M (Ours) | 1.54M | ✓ | ✓ | ✓ | ✓ |

在本精简表展示的行列范围内，GenAV-1.5M 以 1.54M 片段与 182 类实现开放域、对应核验、联合描述与转写的全面支持，并在 V2A 与 JAV 列标记支持，而 VGGSound 虽支持三任务但缺少描述，AudioSet 规模达 2.08M 却缺少对应核验。原文完整 Table 1（本精简表未列出）还包含 AVSync、VAS 等小规模集合。下图进一步展示该数据集的规模标识、实例形态与统一支撑的 3 类任务，有助于建立直观印象。

[![原论文 Figure 1：Overview of our GenAV-1.5M.](https://arxiv.org/html/2611.36699v1/teaser.png)](https://arxiv.org/html/2611.36699v1/teaser.png)

*论文图 1：数据集规模与实例总览：1.54M 片段、182 类与三类生成任务的统一支撑（原论文 Figure 1）。*

像素显示顶部标题旁标注 1.54M 音画片段、182 个声源类别与联合音画描述三项规模信息。中部 3 个实例分别呈现两只猫、岩石海岸与平底锅食物，每段下方配有蓝色波形与英文联合描述，描述同时提及可见动作与可听声音。底部以统一横条标明面向多生成任务，左侧视频到音频、中间音频到视频、右侧文本到视频加音频均以狗奔跑为例示意输入输出方向，表明同一批 10 秒片段可服务 3 类训练。

### 九步三阶段流程怎样把 26,120,000 候选压缩到 1,540,000

与直接复用识别集合加字幕的做法不同，该流程把类别当作非互斥检索目标而非分类标签，保留 182 个声源类别分属 8 组。增量集中在三处：先用轻量零样本图文检索做音频与视频单模态初筛，再对含语音或音乐的片段做选择性压制而非直接丢弃，最后用多模态模型做联合对应核验并生成结构化联合描述。下载取 360p 以兼顾速度与存储，片段统一为 10 秒以对齐 AudioSet 与 VGGSound 的时长习惯。

为理解检索覆盖，先看分组与声源举例。下表为原文完整 Table 4 的精简，仅展示自然、人类与动物 3 组以控制篇幅，原文完整 Table 4（本精简表未列出）还包含音乐、车辆、体育、家居与其他组的完整名单。每组内相似声源以加号合并，类别仅用于检索而非互斥标注，这一设计是后续多样性的来源。

| Group | Sound sources |
| --- | --- |
| NATURE | Fire, Rain, Thunderstorm, Volcanic Eruption, Water, Wind |
| HUMAN | Bite+Chew, Blowing_Nose, Breathing, Burp, Coughing, Crowd_Cheering, Crying, Dance, Fart, Female_Speech, Footsteps, Gargle, Hiccup, Hum, Jump, Laughter, Male_Speech, Shouting, Sigh, Singing, Snap+Clap+Slap, Sneezing, Throat_Clearing, Wheeze_Pant, Whisper, Whistle |
| ANIMALS | Amphibians_Frogs, Aquatic_Audible, Big_Cat, Birds_of_Prey, Canid, Caprine_Ovine, Cat, Cattle, Dinosaurs, Dog, Duck, Elephant, Equid, Forest_Birds, Goose, Horse, Insects, Monkey, Penguins, Pig, Poultry, Reptiles, Turkey, Urban_Birds |

精简表显示自然组仅含火、雨、雷暴等 6 类，人类组含咀嚼、呼吸、咳嗽与歌声等 26 类，动物组覆盖两栖、猛禽、犬科等 24 类，体现开放域的广度。对应地，全流程从每类约 50 条查询起步，限制高清 4 分钟至 20 分钟近 15 年视频，经元数据正则、场景切分与静态过滤得到约 26,120,000 候选。下图为三阶段九步示意与各阶段留存量，可直观看到漏斗形态与对应分数变化。

![原论文 Figure 2：Data curation pipeline of GenAV-1.5M.](/audio-research-portal/images/papers/2611.36699/figure-2-35a2ff0ede5cfab5.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：三阶段九步筛选流程与各阶段留存量及对应分数变化（原论文 Figure 2）。*

像素中 (A) 自左向右排列 9 个编号框：1 声源分类、2 查询过滤、3 下载切分、4 音频核验、5 视频核验、6 语音音乐压制与联合核验、7 10 秒合并、8 音画描述、9 最终数据，分别标注 PEAV、SAM Audio 与 Qwen3-Omni 等工具。(B) 桑基图显示视频从 676,000 经 623,000 到 618,000，片段从 26,120,000 经 8,070,000、6,410,000、3,060,000 到 1,550,000，最终为 1,500,000，其中音频筛除 18,050,000，视频筛除 1,660,000，联合核验筛除 3,350,000。(C) 折线显示过滤后各组 ImageBind 音画相似度均值上升，音乐组峰值最高。

### 单模态初筛与语音音乐压制如何确立可听可见对应

音频核验用 PEAV 做零样本音频文本检索，每组构建约 200 条名词加动词模板，如狗吠叫、马嘶鸣等，模板为 I hear 句式。若目标类提示出现在前 5 名即保留，容忍重叠事件与替代表述，并以每类约 100 个片段做人工核查与词表迭代。视频核验沿用 PEAV 但改用名词模板，如牛、公牛与野牛等，每组约 278 条，均匀采样 64 帧，同样取前 5 名。音频筛除约 69% 候选，视频仅筛除剩余中约 20% ，说明关键词检索已具视觉相关性。

模板措辞影响零样本命中率，附录在 ESC-50 上的消融对比了 11 种模板。下表精简为原文完整 Table 6 中的三行两列，仅保留并列最优的两条与裸标签对照，原文完整 Table 6（本精简表未列出）还包含其余 8 种措辞的 92.40% 至 93.35% 区间结果。该对比支撑正文选用 I hear 句式的决定。

| Prompt Template | Top-1 Acc. |
| --- | --- |
| “This audio contains {} sounds.” | 93.85% |
| “I hear {} in this audio.” | 93.85% |
| “{}” | 89.55% |

精简表显示 This audio contains 与 I hear 两条模板同为 93.85% ，高于裸标签的 89.55% ，相差 4.30 个百分点，说明自然句式更适配名词加动词描述。单模态通过并不等于对应成立，约 72% 候选含语音或音乐，直接丢弃将大幅损失覆盖。下图为两阶段描述流程示例，可看到如何把观察与成稿分离以减少无依据归因。

[![原论文 Figure 10：Example of our two-stage audio-visual captioning pipeline.](https://arxiv.org/html/2611.36699v1/imgs/supp/caption.png)](https://arxiv.org/html/2611.36699v1/imgs/supp/caption.png)

*论文图 10：两阶段描述流程：结构化观察分离来源后合成联合描述（原论文 Figure 10）。*

像素顶部左侧为 3 帧天鹅与鸭群视频，右侧为紫色波形音频。中部第一阶段标注 Qwen3-Omni-30B-A3B-Thinking，输出分为场景理解、按源事件与其他信息三栏，明确鸭群为音画共有且鸣叫显著，天鹅仅为可见而无独特声音，另记无语音音乐与转场。底部第二阶段用 Qwen3-30B-A3B-Instruct-2507 合成 12 词至 35 词的联合描述，并归一化为音画共有鸭、纯音频空、纯视频天鹅 3 类标签，示例图注声明为示意而非真实输出。

### 三类生成任务上分布质量与外部泛化有何提升

评测统一在 GenAV-Test 上组织，该测试集覆盖动物、居家、人物、音乐、自然、运动、车辆与其他共 8 个语义组，每组 500 段，共 4,000 段，另有约 41,610 段的完整大测试集供更广覆盖检验。全量共 1,541,720 段，来自 270,359 个独立视频，覆盖 182 个发声源类别。外部泛化检验另设约 21,000 段的 Kling-Audio-Eval、约 1,000 段的 Javis-Bench-Mini 与 AVSync15。视频转音频采用 8 秒片段，音频转视频与联合生成采用 2 秒片段，并对缩短片段重写描述，使文字与实际时长内容对应，避免长片段描述与短片段内容错位。

分布质量采用基于 PANNs 的音频距离 FD 与散度 KL，以及基于 I3D 的视频距离 FVD 与核距离 KVD，分别刻画音频与视频分布接近程度。对齐方面采用基于 ImageBind 的音画相似度与文视相似度，以及基于 LAION-CLAP 的音频文本相似度，分别刻画跨模态语义一致性。时间同步采用基于 Synchformer 预测的平均错位 DeSync，单位为秒，数值越低表示错位越小，以及同步分类器分数 AV-Sync，读取时以表头箭头方向为准，不与主观平均意见分等同。

#### 模型实现与训练分工

视频转音频沿用 MMAudio 的 large_44k 模型并从头训练，不额外引入音频文本数据平衡策略，使数据差异成为主要变量。原文对照显示，同为 1B 量级的 MMAudio-L 在 1.13M 训练量下 FD 为 13.85，而在 1.50M 的 GenAV-1.5M 训练量下 FD 降至 7.88，KL 由 2.16 降至 1.58，DeSync 由 0.36 降至 0.34。该对照保留参数量与训练量并列呈现，因而容量相同条件下的差距可归于数据来源与规模差异，说明高质量音画对应可直接转化为分布与同步增益。

音频转视频在冻结的 Wan2.1-T2V-1.3B 主干上训练音频条件分支，该分支融合 CLAP 语义特征与时间对齐的 Synchformer 音频特征，并保留文本条件，仅更新分支参数，学习目标为流匹配目标。联合生成则对预训练的 JavisDiT++ 做监督微调阶段的 64 秩低秩适配，不做后续直接偏好优化，采用 16 帧每秒与 240p 分辨率分桶视频。该分工使三任务共享同一数据底座，但更新范围与条件输入不同，便于比较数据在不同生成路径上的通用价值。

#### 主结果与外部泛化

在 GenAV-Test 上，用 GenAV-1.5M 训练的模型在三任务分布质量上均居首位。视频转音频的 FD 由 13.85 降至 7.88，联合生成的 FVD 由 114.10 降至 70.52 且 FD 由 16.46 降至 11.33，音频转视频的 FVD 由 251.08 降至 50.11 且核距离由 0.92 降至 0.11。同步与对齐方面，视频转音频的 DeSync 为 0.34，达到所列最优，音频转视频的音画相似度为 0.25 与文视相似度为 0.34，同样为所列最优，表明分布改善伴随时间对应增强，而非以牺牲对齐换取分布分数。

外部集合上，多样覆盖带来跨库泛化。在 Kling-Audio-Eval 上 FD 为 8.62 与 DeSync 为 0.46，均为所列最低，优于 5.13B 模型的 9.13 与 0.52。在 Javis-Bench-Mini 上 FVD 为 129.43，明显低于 11B 模型的 283.24。在 AVSync15 上 FVD 为 530.68 与核距离为 0.78，优于所列其余音频转视频模型。上述比较中，本数据集训练的 1.03B 与 2.1B 模型以更小容量达到更优分布分数，说明数据质量可弥补容量差距，也说明野外多样事件有助于跨库迁移。

为满足可核查性，下表展示 GenAV-Test-Large 上的视频转音频结果精简，保留四行六列，原文完整 Table 7 还包含 Frieren 与 Hunyuan-Foley 两行及音频文本相似度列。该表在相同大测试集上比较不同来源模型的分布距离与同步分数，同为 1B 量级的两版 MMAudio-L 分别对应 1.13M 与 1.50M 训练量，因而可分离数据效应与容量效应，表头箭头已标明越低越好与越高越好的读取方向。

| Model | #Train | GenAV-Test-Large FD↓ | GenAV-Test-Large KL↓ | GenAV-Test-Large AV-Sem.↑ | GenAV-Test-Large AV-Sync↓ |
| --- | --- | --- | --- | --- | --- |
| FoleyCrafter | 304K | 21.09 | 2.06 | 0.29 | 1.21 |
| MMAudio-L | 1.13M | 11.89 | 1.98 | 0.36 | 0.37 |
| Omni2Sound | 3M | 8.35 | 1.78 | 0.36 | 0.43 |
| MMAudio-L (Ours) | 1.5M | 5.35 | 1.41 | 0.37 | 0.34 |

在本精简表展示的行列范围内，Ours 以 FD 5.35、KL 1.41、音画相似度 0.37 与同步 0.34 全面优于所列三行，其中 FD 较 Omni2Sound 的 8.35 下降明显，较原版 MMAudio-L 的 11.89 降幅更大。但需指出未胜出项，音频文本相似度 Ours 为 0.29，低于原版 MMAudio-L 的 0.32，说明分布质量与同步增益并未在所有语义列同步登顶。人工听测缺席是另一前提，当前均为神经代理分数，同步分数需按表头方向读取，不可与主观平均意见分等同，也不可外推为听感偏好结论。

#### 受控对比与规模变化

受控训练数据对比固定其余条件，比较约 180,000 段的 VGGSound、约 232,000 段的 AudioSet-SA 子集与约 1,500,000 段的 GenAV-1.5M。视频转音频训练小型 MMAudio 共 100 轮，联合生成微调一轮，音频转视频从头训练控制分支一轮。在 GenAV-Test 上 GenAV-1.5M 在三任务分布质量上均居首，视频转音频 FD 为 8.60，联合生成 FVD 为 76.67 且 FD 为 11.95，音频转视频 FVD 为 50.78 且核距离为 0.12。该结果在任务结构与训练轮次相同条件下取得，因而可视为数据的通用训练价值，而非某一任务的偶然增益。

规模变化研究进一步验证信号非冗余。随机分层抽取 200,000 段、500,000 段、1,000,000 段与全量训练小型 16 千赫兹 MMAudio，全量在 GenAV-Test 上音画对应最高，小子集早饱和甚至随训练下降，大子集则维持更高分数。模型容量方面，小型 157M、中型 622M 与大型 1.03B 的对应分数随容量单调上升，最大模型全程居首。该双向单调关系说明数据增量提供有效训练信号，数据底座亦支撑更大容量模型的对应学习，而非简单重复样例。

数据筛选执行顺序亦支撑结果可信度。候选约 26,000,000 段经零样本音频文本检索剔除约 18,000,000 段，视频文本检索再剔除约 1,600,000 段，联合音画验证剔除约 3,350,000 段，最终保留约 1,500,110 段训练、4,000 段均衡测试与 41,610 段大测试。音频验证采用名词加动词描述与前 5 召回容忍重叠事件，视频验证采用名词描述并均匀采样 64 帧，联合验证对含语音与音乐的约 72% 候选做选择性压制，其中音乐组保留音乐，人物组保留语音，避免误伤目标事件。

描述生成分两阶段完成，先由 Qwen3-Omni 收集可见动作、可听事件及其对应关系，区分音画共有、仅音频与仅视频来源，并记录显著性、模糊性与按时间排序的语音转写，处理完整 10 秒片段且使用未修改音频，再由 Qwen3-30B-A3B-Instruct-2507 综合为 12 至 35 词的简洁事实描述，语音转写单独保留而不复述。描述质量上平均 28.5 词，长于 Auto-ACD 的 17.8 词与 SoundAtlas 的 21.2 词，17 位参与者偏好中 68.9% 选择本数据集描述，24.0% 选择 SoundAtlas，7.1% 选择 Auto-ACD，阈值与词表经每类约 100 段人工核查迭代确定。

测试集另做更严对应筛选，仅保留显著且可明确归因的音画事件，模糊归因予以剔除，每语义组抽 500 段构成均衡基准，体育片段另加音频核验与重试确认。局限在于仅发布链接与时间戳而非视频本身，部分视频可能随时间失效，野外来源亦可能继承平台分布偏置。尽管如此，三任务一致增益、外部基准泛化与人工描述偏好共同表明，显式对应验证与丰富联合描述是提升生成的关键条件，而非单纯堆积时长。

### 受控数据对比与规模变化是否带来稳定增益

受控对比固定模型与训练时长，仅更换训练数据：VGGSound 约 180,000 段、AudioSet-SA 约 232,000 段与 GenAV-1.5M 约 1,500,000 段。V2A 训练 MMAudio-S 共 100 轮，JAV 微调 JavisDiT++ 做一轮监督微调，A2V 在冻结 Wan2.1-T2V-1.3B 上从零训练音频 ControlNet 一轮。规模研究另设 200,000、500,000、1,000,000 与全量四档，模型研究对比 Small 157M、Medium 622M 与 Large 1.03B 三档，全程在 GenAV-Test 上跟踪音画相似度。

下表为 GenAV-Test-Large 上的训练数据效应精简，保留全部三行与 FD、KL、音画相似度与同步四列，原文完整 Table 8（本精简表未列出）另含音频文本相似度列。公平性在于三者均在同一测试集与同类指标下比较，但训练量差异本身即为待验因素，需结合规模曲线判断增益来自对应质量还是单纯量大。

| Train data | GenAV-Test-Large FD↓ | GenAV-Test-Large KL↓ | GenAV-Test-Large AV-Sem.↑ | GenAV-Test-Large AV-Sync↓ |
| --- | --- | --- | --- | --- |
| VGGSound | 9.63 | 1.90 | 0.30 | 0.39 |
| AudioSet-SA | 11.23 | 1.87 | 0.31 | 0.36 |
| GenAV-1.5M | 6.13 | 1.41 | 0.32 | 0.37 |

精简表显示 GenAV-1.5M 以 FD 6.13 与 KL 1.41 明显低于 VGGSound 的 9.63 与 1.90 及 AudioSet-SA 的 11.23 与 1.87，音画相似度 0.32 亦为最高，但音频文本相似度 0.25 低于 AudioSet-SA 的 0.26，形成未胜出项，说明优势集中在分布质量而非全部语义列。下图为规模与模型量变化曲线及 17 人描述偏好，可检验增益的持续性。

[![原论文 Figure 5：(A) and (B) Scaling dataset size and model parameters improves the audio-visual correspondence.](https://arxiv.org/html/2611.36699v1/add_exp.png)](https://arxiv.org/html/2611.36699v1/add_exp.png)

*论文图 5：数据量与模型量扩展曲线及人工对联合描述的偏好对比（原论文 Figure 5）。*

像素中 (A) 横轴为迭代数至 300,000，纵轴为 ImageBind 音画相似度乘 100，Large 始终在上，Medium 居中，Small 居下。(B) 4 条数据量曲线中 1.50M 与 1M 持续走高并维持，500K 中途持平，200K 在约 100,000 步后明显下滑，表明小数据易早饱和与过拟合。(C) 横条显示 Ours 占 68.9% ，SoundAtlas 占 24.0% ，Auto-ACD 占 7.1% ，三者之和为 100.0% ，基于 20 个 VGGSound 片段的人工判断，哪段描述更贴合音画。生成质量本身尚无大样本听测，偏好结论仅限描述环节。

### 结论成立的前提、未验证边界与复现核对

结论依赖若干前提。数据侧以 YouTube 链接与时间戳发布而不直接分发视频，部分链接会随时间失效，平台偏好与记忆风险依然存在。流程依赖 PEAV、SAM Audio 与 Qwen3-Omni 的能力，阈值与词表经每类约 100 段双人核查调优，但瞬时事件与延迟声如雷声仍需启发式容忍。评测用 8 秒与 2 秒短片段，下载为 360p，联合生成为 16 帧每秒 240p 分辨率桶，结论未覆盖长时程与高清部署。

#### 流程分工与执行顺序

数据组织先以 182 个声源类别为检索目标，归入动物、居家、人类、音乐、自然、体育、车辆与其他 8 个组，每类构造约 50 条检索式并限定高清 4 分钟至 20 分钟视频，下载取 360p 分辨率并用场景切分抽取至多 10 秒片段，由此形成约 26,000,000 段候选。每组词表约含 200 条音频提示与约 278 条视频提示，类内多表述覆盖不同事件以降低漏检，零样本音频文本与视频文本过滤按前 5 名命中保留目标事件。

联合验证前对语音与音乐做选择性抑制，依据音频检索前 20 名结果标记干扰成分，用 SAM Audio 先去语音再去音乐，音乐组保留音乐而人类组保留语音，避免直接丢弃约 72% 含干扰的候选。验证后将 2 秒至 10 秒区间规整为 10 秒，每源视频至多保留 10 段并按源视频划分 95% 训练与 5% 测试，再以 Qwen3-Omni 抽取结构化证据并由指令模型合成 12 字至 35 字联合说明，平均 28.5 字并附带转写文本。

#### 效果证据与复现边界

效果侧在 GenAV-Test 上分布质量提升明确，视频到音频距离由 13.85 降至 7.88，联合生成由 114.10 降至 70.52，音频到视频由 251.08 降至 50.11，同时在外部评测集上保持可比泛化。受控数据对比固定模型而只换训练数据，GenAV-1.5M 在 3 类任务上均取得更优分布质量，数据量与模型量增大时对应分数随之走高，17 名参与者的人类偏好中本数据说明占比 68.9%，高于另两类说明的 24.0% 与 7.1%。跨库对照沿用 Kling-Audio-Eval、Javis-Bench-Mini 与 AVSync15，2 秒片段经重写说明以保证文本与截短内容一致。

复现方面，训练用得克萨斯大学达拉斯分校高性能计算与亚马逊研究奖支持，具体 GPU 型号与步时原文未披露。视频到音频从零训练 MMAudio large_44k，音频到视频仅训练 ControlNet 而冻结主干，联合生成用 64 秩 LoRA 做监督微调而不做直接偏好优化，优化器与学习率原文未披露，延迟与吞吐等开销原文未披露。作者称将公开数据集与流程，展示页当前可访问但第三方链接不证明作者仓库已公开，复现应以原文的链接与时间戳为准。

工程选型上若需分布质量与同步优先，该数据更值得考虑，若需音频文本细粒度语义则需另做验证。试听与试看应回到展示页对照基线，重点听动作对齐的敲击、脚步与乐器起振，而非仅看画面清晰度。未评测范围包括长视频一致性、多声源混叠与强噪声下的鲁棒性，这些边界决定了结论不宜直接外推到全时长开放部署。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：下载取 360p，片段统一 10 秒，评测用 8 秒视频到音频与 2 秒音频到视频和联合生成，SAM Audio 解码为 48 kHz 单声道并跳过均方根低于 0.0001 的静音，规模实验用 16 kHz，联合生成用 16 帧每秒 240p 分辨率桶
- **训练与评测数据**：训练 1,500,110 段，均衡测试 4,000 段与完整 41,610 段，源自 270,359 个 YouTube 视频，覆盖 8 组 182 类，联合描述平均 28.5 词并附转写，对比用 VGGSound 约 180,000 段与 AudioSet-SA 约 232,000 段
- **算力与训练耗时**：原文提及得克萨斯大学达拉斯分校高性能计算与亚马逊研究奖支持，具体 GPU 型号数量与训练步时原文未披露
- **核心超参数与配置**：音频每组约 200 条名词加动词提示，视频每组约 278 条名词提示，前 5 名命中保留，视频采样 64 帧，联合生成用 64 秩 LoRA 监督微调，音频到视频冻结主干仅训练 ControlNet，优化器学习率与批量原文未披露
- **推理速度与部署开销**：延迟吞吐显存与实时率原文未披露，视频到音频用 1B 量级，音频到视频用 2.2B 含控制分支，联合生成用 2.1B，评测均为秒级短片段
- **开源产物与协议状态**：原文称将公开数据集与流程并给出展示页，第三方展示页当前可访问，代码权重数据的可下载状态与许可原文未明确，复现应以原文链接与时间戳为准
- **附录与补充材料要点**：附录给出 182 类名单、查询与元数据过滤示例、ESC-50 模板消融、下载与描述流程图、GenAV-Test-Large 补充结果及仅发布链接时间戳与平台偏好的局限说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.36699v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：固定模型下GenAV-1.5M在三任务分布距离上全面优于VGGSound与AudioSet-SA并在外部基准上泛化一致。

- 核心优势：三阶段零样本过滤串联选择性抑制与联合验证实现约18M候选到154万片段的可扩展整理并保证源视频无泄漏。

- 核心优势：音频模板经ESC-50消融达93.85%且阈值经每类约100片段两名标注者看板迭代校准，链条可核对。

- 主要短板：受控表V2A行VGGSound的AV-Sem.报为2.80与同列0.29量级严重不符且原文未解释。

- 主要短板：生成音频视频缺MOS/CMOS/ABX真人听测仅17人描述偏好且未报置信区间，代理分数不能等同听感。

- 主要短板：数据集与管线仅承诺未来发布而无下载链接与协议，模型权重亦无链接，当前不可复用。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
