---
title: "LiveHuman-Omni: Towards Unified Control of Human Appearance, Motion and Voice in Audiovisual Generation"
date: 2026-12-30
draft: false
tags: [音视频生成, 可验证奖励强化学习, 知识蒸馏, 多任务学习, 音视频]
categories: [论文速递]
description: "LiveHuman-Omni 以可解耦的多参考数据、逐角色奖励和自适应同策略蒸馏，针对人物音视频生成中面部身份与声线被错误分配的问题，在 HumanCtrl-Bench 生成任务上把联合控制的目标身份从 0.336 提到 0.636、生成平均名次从 4.750 改善到 3.000，并使端点姿态达到 59.864 的最高值，但脚本字符错误率、动作与身份之间的落差、编辑任务退化以及缺少人工听测、置信区间和部署时延数据构成代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.42025"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多参考人物音视频生成中的身份、动作与声线控制：LiveHuman-Omni 解读"
paper_digest_original_title: "LiveHuman-Omni: Towards Unified Control of Human Appearance, Motion and Voice in Audiovisual Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.42025v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.42025v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.42025v1.pdf"
paper_digest_version_manifest_sha256: "4869275061bbbb2c46123539b95c334f69cc2b452e44f570ee3f6fc771e1fd0a"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "LiveHuman-Omni 以可解耦的多参考数据、逐角色奖励和自适应同策略蒸馏，针对人物音视频生成中面部身份与声线被错误分配的问题，在 HumanCtrl-Bench 生成任务上把联合控制的目标身份从 0.336 提到 0.636、生成平均名次从 4.750 改善到 3.000，并使端点姿态达到 59.864 的最高值，但脚本字符错误率、动作与身份之间的落差、编辑任务退化以及缺少人工听测、置信区间和部署时延数据构成代价。"
paper_digest_reader_sections: [{"heading":"多参考人物生成中身份、动作与声线的归属冲突","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Omni 数据管线如何拆开身份、动作、音色和台词","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"条件编码、联合流匹配与逐角色奖励入口","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从多任务监督到自适应同策略蒸馏的训练路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"HumanCtrl-Bench 上的收益、落差与编辑代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示身份门槛和教师选择的作用边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用条件、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University","JD Technology"],"name":"Tengjie Li"},{"affiliations":["JD Technology"],"name":"Tao Liu"},{"affiliations":["JD Technology"],"name":"Xiyang Li"},{"affiliations":["JD Technology","Nankai University"],"name":"Rong Qin"},{"affiliations":["JD Technology"],"name":"Ke Lin"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Shikui Tu"},{"affiliations":["JD Technology"],"name":"Youzheng Wu"},{"affiliations":["JD Technology"],"name":"Xiaodong He"}]
paper_digest_abstract_sha256: "01d294172cf93bf72b2718f90a1716e81378e140f4955a1b69ca91ca809b3501"
paper_digest_sidecars: {"citation.bib":{"sha256":"67b7d916243ca79c1a3da3a26fc3eeef39ab8581cfb3f3253fe1f5e21bb68a08","url":"/audio-research-portal/client/papers/2026-12-30/2612-42025/citation.bib"},"citation.json":{"sha256":"9475d17542dc363b73963fde45374122f77085c9797069cc5c0f2f66dbd4eb0d","url":"/audio-research-portal/client/papers/2026-12-30/2612-42025/citation.json"},"citation.ris":{"sha256":"34c72f59034ef50f3e9b2ae99afec696aa55da2d1614679c33ddac8f7ac25d22","url":"/audio-research-portal/client/papers/2026-12-30/2612-42025/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f2c27ab0ad19fef67ae9d91001e55a89f29aad24c60859603706fe072f0ee933","url":"/audio-research-portal/client/papers/2026-12-30/2612-42025/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d448c9461cf1bab61432ad4ba95a19faaa1de5228326ef4390ca576c63f05181"
paper_digest_api_reader_plan_sha256: "a88ecc4a3bb61278cddb7da5eb63078066cf590be4f7c486a82799ca812e0238"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e936387b2afbd6ef5c9d04994142f17400b29a783d429fde8a9ed14dd83f5b23"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dab74a7afc86f3a5bfef51486f8f95af647ae62de48b54c027f9e9751d43262d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8976f9de43ccb1b7f225946ff4a2f21df493d27844f66a50ceca7f1358ccf950"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "316e3b39d548de8d182bc9454cb18436b1b698bdce5372d8ed422c3c123fcbb0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多参考人物音视频生成中的身份、动作与声线控制：LiveHuman-Omni 解读

> 英文题目：*[LiveHuman-Omni: Towards Unified Control of Human Appearance, Motion and Voice in Audiovisual Generation](https://arxiv.org/abs/2612.42025v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.3/10 | 清晰度 7.1/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Tengjie Li：Shanghai Jiao Tong University；JD Technology
- Tao Liu：JD Technology
- Xiyang Li：JD Technology
- Rong Qin：JD Technology；Nankai University
- Ke Lin：JD Technology
- Shikui Tu：Shanghai Jiao Tong University
- Youzheng Wu：JD Technology
- Xiaodong He：JD Technology

## 📌 核心摘要

**问题与瓶颈：** 多参考人体音视频生成需要把人物外观、动作、语音、音乐和环境声分配给同一角色或不同角色，并输出同步的视频与音频。真实片段中的身份、动作和声音天然绑定：动作视频会携带表演者面部，声音样本本身也不说明应由哪个可见角色使用。模型若照搬动作视频中的人脸，或把一段匹配音色分配给错误角色，即使整体画质、唇同步或平均音色相似度较高，也可能违背提示。多角色场景因此还需要判断每个参考控制什么，以及哪名角色在何时说哪句话。

**核心思路与方法架构：** LiveHuman-Omni 以 MiniMax H3 的单流音视频扩散 Transformer 为基座，用 Qwen3-VL 编码提示与视觉参考，由视觉和音频 VAE 编码目标，只有目标潜变量加噪并交给 Transformer 联合预测视频、音频速度场。Omni 数据流程把真实目标片段与解耦参考配对，在提示中按索引说明每个参考控制角色外观、动作、台词、音色还是场景，共形成 56 种配置和 7 类任务。模型先做多任务监督微调和质量训练，只更新低秩适配参数；再用逐角色奖励比较生成人脸相对指定肖像与动作表演者的间隔、生成语音相对指定音色与另一说话人的间隔，并检查说话轮次。若确认身份互换或说话人错误，相应奖励会被封顶，避免高画质掩盖错配。由于身份教师与质量教师各有优势，系统用相同提示、参考和初始噪声生成 10 步预览，为每条动作迁移轨迹选择教师，监督前 15 步视频去噪；后续视频和全部音频由质量教师监督，形成自适应在策略蒸馏（on-policy distillation，OPD），最终学生以 50 步推理生成。

**关键实验与核心代价：** 在 HumanCtrl-Bench 联合外观—动作—声音控制中，目标身份相似度由 H3-Base 的 0.336 升到 0.636，音色余弦相似度两者均为 0.577；端点姿态为 59.864，高于 H3-Base 的 44.327，也高于闭源模型中最好的 Kling 4.0 的 43.898。动作迁移端点姿态为 70.864，高于闭源最好的 Seedance 2.5 的 53.477，但目标身份 0.608 低于 Wan 3.0 的 0.823。四类生成任务的平均生成排名为 3.000，次于 Wan 3.0 的 1.250，H3-Base 为 4.750。消融小集中，自适应蒸馏的身份匹配率为 78.6%，高于分阶段 OPD 的 64.3%；DOVER++ 技术质量由分阶段 OPD 的 -0.310 提到 -0.065，但仍不及质量教师 Q 的 -0.016。代价包括纯声音控制的字符错误率（CER）为 8.925%，高于 H3-Base 的 4.618%；联合控制 CER 为 8.230%，高于 H3-Base 的 6.235%；在 8 块 NVIDIA H-series GPU 上，每条平均 7.8 s 的片段生成需 10.3 分钟（含解码与文件输出）。

**适用边界与深读导览：** 上述结论主要成立于提示能按参考索引明确指定控制对象、且评测集中于 HumanCtrl-Bench 生成任务的条件下；多角色共享动作视频或需把同一参考的属性拆分给不同角色时，现有奖励只能缓解、未见保证消除脸或声音错配。方法主要从多个属性同时变化的生成配对学习，因此独立编辑尤其人物替换和背景替换存在退化：人物替换目标身份仅 0.228，低于 H3-Base 的 0.432，背景编辑差值为 -0.163。可见评测主要依赖自动指标与 MiMo 复评，未展示人工 MOS 或 ABX 听辨结果；实时/流式部署，以及代码、模型权重与数据是否开放亦未见说明。深读时应重点核查逐角色错误封顶是否真正区分身份错配与音色错配，以及教师选择为何依赖初始噪声、为何只监督早期视频去噪，并同时对照脚本 CER 和独立编辑的负结果判断代价。

## 🔗 开源与复现资源

- 第三方资源：<https://tjielee.github.io/LiveHuman-Omni/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多参考人物生成中身份、动作与声线的归属冲突

#### 参考条件与目标输出

在人物音视频生成里，提示词决定要发生什么，参考材料决定哪些属性从哪里来。一个运动视频常把动作、镜头和表演者面部绑在一起，单独人像又指定目标长相；参考用途含糊时，模型可能学会动作，同时把表演者的脸带进结果。声音侧也有对称冲突：台词内容、说话时刻和声线可分别由脚本、录制语音和音色样本给出，两个说话人时，即便两段声线各自相近，也可能安到错误角色。本文把提示词与有序参考列表合称条件 \(C\)，目标是联合生成画面与声音，并覆盖 7 个任务族的 56 种输入配置。

#### 同步、归属与奖励盲区

音频方向首先要区分音画同步和“谁在说话”。唇形与语音在时间上贴合，说明嘴和声波同时存在；出声者是否是指定角色，需要另行判断。说话人分离标注在这里把每句话归到具体说话人，并标出开始、结束时间与停顿，也就是明确“谁在何时说话”；它包含逐句文字稿，并为每句提供说话人标签、起止时间与停顿，这些信息同时覆盖内容与逐句归属。对白轨保留原话、时机与停顿，音色样本提供声线，台词内容由提示指定。两种用法混在一起，会带来两类错误：复制原句却错放时间；音色相似却让听者或错误角色开口。

瓶颈来自真实素材天然耦合：同一条片段里，脸和动作共现，音色和内容同时出现，口型和说话人也同时出现。若奖励只看整体观感、音画质量或转录准确度，角色错配时这些分数仍可能很高；把人脸推近指定人像，可能牺牲动作和构图；提高音色余弦相似度之后，仍需确认声音是否分配给了正确角色。数据还必须同时包含单人、双人、画外音、共享运动视频、独立姿态及音乐与音效组合；有了这些反例，模型才能学会按提示选择属性。

MiniMax H3 基座已能接收文本、图像、视频和音频参考，但当不同参考对同一属性给出冲突线索时，它仍可能从运动视频复制表演者面部；前沿封闭系统在多人多参考下执行参考分配也有难度。论文采用组合路径：先构造能解耦身份与动作、音色与内容的监督，再用逐角色奖励处理复杂多人场景，最后把身份保持与画质上互补的策略蒸馏进一个模型。后续阅读要同时检查收益是否覆盖声音与对话，以及是否以脚本错误、编辑能力下降或复现困难为代价。

### Omni 数据管线如何拆开身份、动作、音色和台词

#### 数据构造怎样制造可控监督

相对 H3-Base，LiveHuman-Omni 保留其纯文本和单参考能力，同时加入按索引解释每个参考控制对象的任务提示，并把监督扩展到 7 个任务族、56 种配置；后期再叠加质量筛选、逐角色偏好优化与蒸馏。数据构造以真实视频及其原始完整音轨为监督目标，按任务从同片段或其它镜头准备人像、物体、场景、运动参考、姿态和音频轨；目标标签保持为真实片段及其完整音轨。初始段先切镜并排除过短、画面差或音画错位的镜头；下面只列初始筛查的三项，数值与等号都按原文保留。

| Scope | Measure | Requirement or scoring rule |
| --- | --- | --- |
| Initial screening | Duration and visual quality | ≥3 s, AP ≥3 on a 1–10 scale, Q-Align ≥0.5 |
|  | Audiovisual offset | Absolute offset ≤0.5 s |

表中要求镜头时长至少 3 s，画面美学分 AP 在 1–10 分制上至少 3，Q-Align 至少 0.5；这些条件都允许等于阈值。绝对音画偏移必须 ≤0.5 s，等于 0.5 s 仍在允许范围内。本表只列初始筛查三项；完整 Table 5 另规定精选子集时长 ≤15 s、长边 ≥1,920 像素、短边 ≥720 像素、单张可见脸时 SyncNet 的偏移在 3 帧内且距离 ≤8.5、置信度 ≥3，并给六项质量分累计阈值。精选子集还须满足这些完整条件。

#### 视觉参考的检索与运动解耦

人物和物体经视觉语言模型描述后用分割模型取掩码，候选裁剪按视觉质量与 GME 对描述相似度排序，时间允许时保留前景抠图、带周围上下文核验图与背景掩码。跨镜头人像先用 PE-Core 编码前景并计算余弦相似度，精选阶段保留相似度落在 \([0.78,0.95)\) 的候选，再用带上下文的画面由视觉语言模型核验同一人，并允许多个候选全部被拒。这里的余弦排序用于检索和去重；不同肖像的融合发生在提示装配后，由条件编码与联合去噪决定各行从谁取值。

运动参考把动作与目标身份拆开：同场景时只替换表演者并保留背景与镜头，跨场景时先按姿态重画首帧、保持人数与相对位置，再让 MiniMax-H3 的动作生成模型以 8 步生成新表演者动作，随后核验动作对应和异常。姿态用 DWPose 在人物扩展框内抽取，再加一个颈部关键点，形成每人每帧 134 个关键点；部分序列还改变肢体长度和身体比例，但变换跨帧固定。图下比较每人独立姿态视频和多人共享同一姿态视频两种参考。

![原论文 Figure 18：Individual and shared pose references.](/audio-research-portal/images/papers/2612.42025/figure-8-77ff339eae035c10.png)

*论文图 8：独立与共享姿态参考的对照：同一组人像在相同时间点完成递票和女子走近男子的动作（原论文 Figure 18）。*

在递票的片段里，独立姿态视频与合并骨架视频都呈现从 0.83 s 到 3.12 s 的伸手交接；在草地片段里，两种条件都显示粉衣女子从 0.00 s 到 3.50 s 向站立男子走近。独立条件按视频索引把人像与动作绑定，共享条件则依靠初始画面的左右位置区分骨架；对音频研究同样重要的一点是，每个角色的动作时间轴要与其声音轨、台词轮次一起绑定，形成角色级时间线。

#### 音频轨、说话轮次与提示装配

完整混音存为 32 kHz 立体声，拆分后的对白、音乐、音效单轨存为 32 kHz 单声道。音色控制使用目标说话人另一镜头的语音样本，精选时要求至少 1 s 属于该说话人的语音；对白复用则由分离模型从原混音拆出对白、音乐、音效，并保留每句的说话人编号、起止时间与停顿。音乐和音效可按需单独或同时给出，任一组合下完整原混音仍是声音监督目标。

共享基础描述由转写与说话人分离模型生成，再经语音识别复核；其它模型结合画面、转写、声音事件和音乐写成 3 段，分别描述交错动作与逐字对白、环境声、音乐。说话人编号与画面人物编号分开维护，因为先说话者与肖像顺序可以独立变化；例如 S1 可对应第二张人像。随后改写模型把基础描述改写成按参考索引分配属性的提示，且视频与音频潜变量缓存前还要核对引用编号、台词归属与时间，模糊者丢弃。

### 条件编码、联合流匹配与逐角色奖励入口

#### 一秒音频和视频张量的去向

取 1 s 音频作贯穿例子：32 kHz 单声道音色样本含 32,000 个采样；若是 32 kHz 立体声完整混音，则每声道 32,000 个采样，共 64,000 个标量。提示词与参考图像、采样视频帧先交给 Qwen3-VL，视觉和音频变分自编码器分别把各自参考及目标编码成潜变量。目标视频潜变量 \(z_v\) 与目标音频潜变量 \(z_a\) 才加噪声，干净参考潜变量和视觉语言上下文直接作为条件；姿态的 134 个关键点与掩码也以条件形式提供。单流扩散 Transformer 同时预测视频与音频速度，解码得到输出。音频潜变量的帧率、维度、码率、视觉帧率及文本嵌入维度原文均未披露。

训练时对模态 \(m∈{v,a}\) 采样噪声 \(ε_m\)，按共享时间步但不同噪声水平构造 \(x_{m,t}=(1−σ_{m,t})z_m+σ_{m,t}ε_m\)，回归目标为 \(u_m=ε_m−z_m\)。这一步是在干净目标上加噪；生成时方向相反，从高斯噪声按 50 个 Euler 步减少噪声并解码。H3 基座已被蒸馏成单次前向即可携带分类器无引导，直接让新增 LoRA 拟合无引导目标会与既有引导相抗。因此先冻结基座训练可移除适配器，再以完整条件预测和条件丢弃预测构造估计速度 \(g_m=[v_m^{full}+(s−1)sg(v_m^{drop})]/s\)，取 \(s=3\)，丢弃分支停止梯度；加权均方误差再按有效元素掩码和视频与音频权重归一化。

#### 逐角色身份、声音与台词的判定入口

视频侧先比较生成脸与目标人像、运动视频原表演者。对角色 \(i\) 的有效帧 \(f\)，\(d_{i,f}=cos(e_{i,f},e_i^{target})−cos(e_{i,f},e_{i,f}^{source})\)，再对帧取均值 \(d_i\)；确认发生身份互换时，改用竞争者人像作负参考。多人时论文用 \(d=−1/3·ln[(1/K)∑_{i=1}^{K}e^{−3d_i}]\) 强调较弱角色，但一个很强的匹配仍可能把负值托高。因此质量奖励设有门槛：当所有 \(d_i≥0\) 且身份检查确认一致时，保留质量分；任一 \(d_i<0\) 或出现互换时，质量分取原质量分与 0 的较小值。\(d_i=0\) 算通过。

声音侧把生成语音片段嵌入 \(h\) 同时与指定说话人样本 \(a_i\) 和另一说话人样本 \(a_{i'}\) 比较，定义 \(Δ_{voice}=cos(h,a_i)−cos(h,a_{i'})\)；正余量才表示更像被指定的人。余量先在每轮内平均，再在每说话人的各轮间平均，两个说话人等权，避免长台词或多数轮次淹没另一人。对白复用改用波形判别：在每个请求窗口比较生成波形 \(y\) 与指定录音 \(x\) 的归一化互相关 \(ρ(y,x)\)，并减去它对移位、倒放或其他人录音等替代项的最大相关，形成余量 \(Δ_{reuse}\)；这同时检查话、节奏和停顿，覆盖音色之外的内容。

### 从多任务监督到自适应同策略蒸馏的训练路径

#### 冻结边界与分阶段监督

首先冻结 H3 基座，在约 10,000 条由基座生成或取自 MiniMax-H3 自生成数据集的片段上只训练训练适配器，使预测匹配前面定义的速度。多任务监督微调（SFT）与质量训练（QT）阶段冻结适配器、编码器和主干，仅更新共享任务 LoRA 的 \(A\)、\(B\)，秩与缩放均为 128；推理移除适配器，只保留 \(W_0+BA\)。SFT 用 AdamW、全局批大小 64、学习率 \(10^{-5}\) 更新 5,300 次，并混入纯文本与单参考样本以保留基础能力；QT 重置优化器后更新 400 次，学习率从 \(6×10^{-6}\) 线性衰减，音频损失权重从 1 提到 1.5、视频仍为 1。

#### 视频与音频逐角色奖励

偏好优化阶段从 QT 权重出发，候选由指数滑动平均策略生成。视频奖励把组内标准化的画面质量、技术质量、美学质量和音画对齐去中心化并标准化，再按权重相加；说话轮次则用活跃说话人概率奖励指定说话人并惩罚听者与画外音。下表列出视频奖励的完整分项权重，运动迁移还额外受身份门槛约束。

| Term | Expression | Weight |
| --- | --- | --- |
| x −¯xG |  |  |
| Quality Rquality | zG(x) = |  |
|  | sdG(x) + 10−4 |  |
| Frame quality | zG(MUSIQ-SPAQ) | 0.50 |
| Technical quality | zG(100 × DOVER++ TQ) | 0.40 |
| Aesthetic quality | zG(DOVER++ AQ) | 0.10 |
| Audiovisual alignment | zG(ImageBind similarity) | 0.15 |
| Speech Rspeaker | πs = pspeak(i), πo = maxk̸=i pspeak(k) |  |
| Assigned speaker | πs −0.50 | 0.25 |
| Listener activity | πo | −0.125 |
| Inactive speaker | max(0, 0.50 −πs) | −0.25 |
| Excess listener activity | max(0, πo −πs) | −0.25 |
| Off-screen speech | maxk pspeak(k) | −0.25 |
| Motion transfer (RV) |  |  |
| Target identity | RRV id | 4.00 |
| Gated quality | RRV quality from Eq. (4) | 0.15 |
| Speaking activity | Rspeaker | 0.50 |
| Pose control |  |  |
| All identities match | 0.50 + 0.25Rpose + 0.20Rquality + Rspeaker | 1.00 |
| id |  |  |
| Identity mismatch | −0.92 + 0.06Rpose | 1.00 |
| id |  |  |
| No identity supervision |  |  |
| Video quality | Rquality | 1.00 |
| Speaking activity | Rspeaker | 1.00 |

表中 \(z_G\) 表示同一输入组内去均值后除以样本标准差并加 \(10^{-4}\) 的标准化值。运动迁移总视频奖励为 \(4R_{RV}^{id}+0.15R_{RV}^{quality}+0.5R_{speaker}\)，其中身份项在 \(d≤0.30\) 时等于 \(d\)，超过 0.30 后增长放缓；说话项按有效对白轮平均。姿态控制单列“全部身份匹配” 和“身份不匹配” 两条；各任务按对应行组合奖励。

音频奖励把生成声音与文本、生成声音质量、脚本转写、声线匹配和对白复用分开计分。CLAP 检查音频与提示描述是否相合，Audiobox 采用同输入可见候选的中位数校正并裁剪，脚本错误按语音识别转写与台词的发音感知编辑代价计算；声线样本奖励和对白复用奖励在每个样本中二选一。下表给出音频各项表达式与权重。

| Term | Expression | Weight |
| --- | --- | --- |
| Sound alignment (CLAP) | c = cos(eaudio, etext) | 0.35 |
| Audio quality (Audiobox) | B −medianaudible(B) | 0.05 |
| Script error (MOSS) | 1 −qtext | −0.35 |
| Single voice (WeSpeaker) | cos(h, ai) −0.50 | 0.30 |
| Two voices (WeSpeaker) | (∆voice,1 + ∆voice,2)/2 | 0.10 |
| Dialogue reuse | I[minj ρj ≥0.30, minj ∆reuse,j ≥0.10] | ≈0.032 |

表中脚本误差项为负权重，声音相似项为正；脚本与声线项合计被裁到 \([-0.35,0.35]\)，Audiobox 差值裁到 \([-0.15,0.15]\)，避免单项压倒。对白复用指示项只在每个窗口同时满足 0.30 s 有声参考、\(ρ_j≥0.30\) 与 \(Δ_{reuse,j}≥0.10\) 时取 1，任一项低于阈值就给 0；满足时只加一次约 0.032 的奖励。

音画偏移之外，还需要约束说话人归属。下面这组画面给出反例：提示把第一句派给蓝衣男子、第二句派给画外声，而黄衣听者在对应两轮都有明显口型动作。

![原论文 Figure 8：Speaker attribution error under DeSync supervision.](/audio-research-portal/images/papers/2612.42025/figure-1-528c52952c8b4f32.png)

*论文图 1：DeSync 监督下，提示把首句派给蓝衣男子、次句派给画外声，黄衣听者却在两轮都出现口型动作（原论文 Figure 8）。*

左侧群像用黄框标出黄衣听者，中间与右侧两排 3 帧分别对应第一句和第二句，仍都在展示该听者嘴部张合。若奖励只检查嘴唇与声音的时间重合，就可能把这种听者误动当成成功；因此论文采用活跃说话人检测分别估计指定者与听者的说话概率，并在奖励中惩罚听者开口，以补充只做同步估计的 DeSync 所缺的归属信号。

组内归一化给出 \(e_m=1/2+(1/10)·clip_{[-5,5]}[(R_m−\bar R_m)/(s_m+10^{-4})]\)，得到 \([0,1]\) 权重。运动迁移的 \(s_m\) 是下限为 0.1 的组标准差，其他任务是中心化奖励的批标准差。即使归一化得分高于组均值，确认身份或说话人错误时仍设上限：说话归属错或运动迁移出现互换、任一 \(d_i<-0.10\) 时，视频权重不超过 0.5；可见指定说话人若 \(π_s<0.20\) 或听众最大概率减指定人概率 \(>0.35\) 也触发同一上限。若一组所有确定视频身份检查都失败，上限还可按错误严重度降到 \(0.45−0.20·min(1,η/0.40)\)。这里保留严格不等号：\(d_i=-0.10\) 时仍保留原权重。

偏好损失对每个种子加入相同噪声，用指数滑动平均预测加或减 0.1 的当前策略差得到正、负重构误差，以归一化权重 \(r_m\) 和 \(1−r_m\) 加权；另有权重 0.02 的回归项约束当前策略靠近冻结 QT 速度。每次用 8 个输入集各生成 8 个候选，分两批更新，指数滑动平均按 0.9 与 0.1 更新。封顶后，确认错误候选的正分支权重至多与负分支相等，即使它在本组分数更高。

#### 互补教师与轨迹级蒸馏

强化学习会得到两个互补策略：身份教师 I 在更多角色上匹配目标，质量教师 Q 的视听技术质量更高。每个冻结教师用同一提示、参考和学生初始噪声做 10 步预览。若出现互换或任一角色平均身份余量为负，状态 \(s=−1\)；出现部分角色缺可测均值且所有可测项一致时，状态 \(s=0\)；若所有均值存在且非负，还检查每名角色最后一个可测帧，所有余量非负才判 \(s=1\)，其余情况判失败。选择顺序为：两状态不同取较大状态；两状态都为 1 且最小身份余量差严格大于 0.05 时取较大者；差 ≤0.05 时取 MUSIQ-SPAQ 更高的教师，相等取 I；两状态都为 0 取 I；都为 −1 时省略本次教师监督。等于 0.05 因而落入画质比较。

教师只决定运动迁移前 15 步的视频监督。学生用 50 个 Euler 步自己生成且不求梯度，在运动迁移的前 15 步与后 16–50 步各采一个状态，其它任务全轨迹采一个；从同一个学生状态比较学生和冻结教师的速度预测，教师目标停止梯度。早期视频用每轨迹选出的 I 或 Q，15 步之后视频、所有音频及其它任务均由 Q 监督；若两个预览都失败，早期视频项省略，音频监督继续保留。步骤权重为早期 0.3、后期 0.7、其它任务 1，学生只更新任务 LoRA，做 100 次蒸馏更新，推理只用学生。

### HumanCtrl-Bench 上的收益、落差与编辑代价

#### 评测口径与生成任务主表

HumanCtrl-Bench 含 606 个测试用例，本文的生成部分有 4 类任务，另有 4 类编辑任务放到后文。比较对象是 H3-Base、Seedance 2.0、Seedance 2.5、Kling 4.0、Wan 3.0 与 LiveHuman-Omni。目标身份用 ArcFace 人脸相似度，人物与服装用 DINO 相似度，端点姿态比较关键点位置，声线用 ECAPA-TDNN 余弦相似度，脚本用字符错误率（CER）或词错误率（WER），箭头给出优劣方向。每个任务满足度的平均分只统计 6 模型都有有效结果的用例；平均名次则先在每个任务的单人和多人子组内排序，再给四任务 8 个子组各八分之一权重，属于八子组等权的宏平均，与样本合并平均采用不同分母。下表给出生成主结果，按同组同列逐项比较。

| Task | Measure | H3-Base [61] | Seedance 2.0 [73] | Seedance 2.5 [7] | Kling 4.0 [46] | Wan 3.0 [2] | Ours |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | Target identity ↑ | 0.689 | 0.753 | 0.778 | 0.708 | 0.825 | 0.806 |
| Appearance control |  |  |  |  |  |  |  |
|  | Person DINO ↑ | 0.836 | 0.836 | 0.827 | 0.834 | 0.887 | 0.892 |
| Identity and clothing |  |  |  |  |  |  |  |
|  | Garment DINO ↑ | 0.747 | 0.748 | 0.719 | 0.720 | 0.803 | 0.828 |
| Performance transfer | Target identity ↑ | 0.338 | 0.780 | 0.774 | 0.740 | 0.823 | 0.608 |
| Motion from video | Endpoint pose ↑ | 53.253 | 40.904 | 53.477 | 46.035 | 48.155 | 70.864 |
| Voice control | Timbre cosine ↑ | 0.612 | 0.560 | 0.514 | 0.323 | 0.631 | 0.610 |
| Timbre from audio | CER (%) ↓ | 4.618 | 4.070 | 2.488 | 2.017 | 6.242 | 8.925 |
|  | Target identity ↑ | 0.336 | 0.787 | 0.813 | 0.762 | 0.834 | 0.636 |
| Joint control |  |  |  |  |  |  |  |
|  | Endpoint pose ↑ | 44.327 | 24.296 | 23.423 | 43.898 | 27.463 | 59.864 |
| Motion from video, |  |  |  |  |  |  |  |
| timbre from audio | Timbre cosine ↑ | 0.577 | 0.550 | 0.492 | 0.281 | 0.589 | 0.577 |
|  | CER (%) ↓ | 6.235 | 4.078 | 5.566 | 5.547 | 8.814 | 8.230 |
| Mean rank ↓ | Generation | 4.750 | 3.562 | 3.438 | 5.000 | 1.250 | 3.000 |

人物外观控制下，Wan 3.0 的目标身份 0.825 为六者最高，LiveHuman-Omni 0.806 排第二；人物 DINO 0.892 与服装 DINO 0.828 两项则是 LiveHuman-Omni 最高，分别高于 Wan 3.0 的 0.887 与 0.803。Performance transfer 的结果分化明显：LiveHuman-Omni 目标身份 0.608 只高于 H3-Base 的 0.338，低于其余四家基线；端点姿态 70.864 则为最高，第二是 Seedance 2.5 的 53.477。这说明动作位置改善与最高身份相似度出现在不同模型上。

Voice control 下，Wan 3.0 声线余弦 0.631 最高，H3-Base 0.612 略高于 LiveHuman-Omni 的 0.610；CER 越低越好，Kling 4.0 的 2.017% 最低，LiveHuman-Omni 的 8.925% 为六者最高，是明确代价。Joint control 中目标身份从 H3-Base 的 0.336 升到 0.636，端点姿态 59.864 为最高；Wan 3.0 目标身份 0.834 仍最高。声线余弦为 H3-Base 与 LiveHuman-Omni 并列 0.577；CER 8.230% 仍高于 H3-Base 的 6.235%，只低于 Wan 3.0 的 8.814%。生成平均名次 LiveHuman-Omni 3.000 仅次于 Wan 3.0 的 1.250，H3-Base 则为 4.750。

数值表之外，下图展示 6 种人像与声音条件如何按角色和输入顺序配合输出；该示例仅用于核对条件到输出波形的对应。

![原论文 Figure 10：Portrait and voice conditioning.](/audio-research-portal/images/papers/2612.42025/figure-2-79f94e4cec246a33.png)

*论文图 2：六组人像、声线样本与输出波形：单个或多个角色、单声线或双声线、轮流台词各有不同约束（原论文 Figure 10）。*

子图 (b) 的红衣男子人像只约束该角色，输出中另一个人由提示描述的络腮胡男子补足；子图 (d) 的输出语音还包含声线样本以外的称呼语，说明声线样本只提供声线，台词内容由提示另行指定；子图 (f) 中左侧男子先以 B 声线开口、女子随后用 A 声线回应，波形按对话轮次接续。它们支持“参考被按用途分配” 的定性解释；主表统计与人工听测承担定量评价。

#### 编辑任务暴露的目标不匹配

源视频编辑要求保留指定修改之外的全部内容，与生成任务可同时改变多个属性不同。论文承认其生成式训练对“只换脸不换衣” 或“只换背景” 的直接监督不足；下表仅列出本精简表中可核对的人员替换、外观声音与口型相关行。

| Task | Measure | H3-Base [61] | Seedance 2.0 [73] | Seedance 2.5 [7] | Kling 4.0 [46] | Wan 3.0 [2] | Ours |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | Target identity ↑ | 0.432 | 0.488 | 0.473 | 0.550 | 0.694 | 0.228 |
| Person replacement |  |  |  |  |  |  |  |
|  | Source garment ↑ | 0.877 | 0.917 | 0.920 | 0.728 | 0.805 | 0.897 |
| Text or image guidance |  |  |  |  |  |  |  |
|  | Appearance CLIP ↑ | 0.254 | 0.252 | 0.237 | 0.267 | 0.257 | 0.252 |
| Appearance + voice | Appearance CLIP ↑ | 0.234 | 0.237 | 0.232 | 0.248 | 0.241 | 0.230 |
| Appearance from text, | Timbre cosine ↑ | 0.602 | 0.465 | 0.285 | 0.234 | 0.528 | 0.515 |
| timbre from audio | CER (%) ↓ | 1.635 | 1.487 | 1.645 | 0.999 | 2.397 | 8.103 |
| Lip editing |  |  |  |  |  |  |  |
|  | WER (%) ↓ | 65.488 | 16.253 | 5.185 | 120.068 | 13.508 | 5.546 |
| Match recorded speech |  |  |  |  |  |  |  |

表内 Person replacement 的目标身份 ↑，数值越高越好；LiveHuman-Omni 0.228 为六者最低，H3-Base 为 0.432，Wan 3.0 为 0.694 最高；源服装相似度 0.897 高于 H3-Base 的 0.877，却低于 Seedance 2.0 的 0.917 与 Seedance 2.5 的 0.920。外观提示下 CLIP 0.252 与 Seedance 2.0 并列，低于 Kling 4.0 的 0.267；外观加声音时 CLIP 0.230 最低。

Appearance from text, timbre from audio 一行，LiveHuman-Omni 声线余弦 0.515 低于 H3-Base 的 0.602，CER 8.103% 远高于 H3-Base 的 1.635%，是声音条件编辑的负结果。口型编辑的 WER 5.546% 略高于最好者 Seedance 2.5 的 5.185%，但低于 H3-Base 的 65.488%。完整 Table 8 另含背景编辑与生成、编辑、总平均名次；本表覆盖上述行，这些项目以完整表为准，生成主表的名次只适用于生成任务，编辑名次单独统计。

### 消融揭示身份门槛和教师选择的作用边界

#### 身份与画质的拉扯

消融因生成成本高只取 17 个困难测试用例，身份在 11 个带运动参考的用例中按 14 个角色统计；这比主表 606 个用例小得多，原文在此处的置信区间仍为空白。H3-Base 的角色身份匹配率 28.6%，多任务 SFT 提到 64.3%，但 DOVER++ 技术质量乘 100 后从 0.174 降到 −0.847；QT 把技术质量升到 −0.411，却把身份匹配降到 57.1%。随后身份教师 I 把匹配率提到 85.7% 但技术质量降到 −1.096，质量教师 Q 把技术质量提到 −0.016 而匹配率仅 35.7%，直接显示两目标不同步。

比较 4 种学生监督：均匀平均两教师速度、按 DanceOPD 改配、固定早晚期阶段，以及逐轨迹选择的自适应方案。身份匹配率分别为 42.9%、50.0%、64.3% 与 78.6%；DOVER++ 技术质量分别为 −0.206、−0.588、−0.310 与 −0.065。自适应方案保留分阶段方案的 9 个角色匹配，又补中其中两个；技术质量比 −0.310 改善到 −0.065，接近 Q 的 −0.016；身份低于 I 的 85.7%。这是小样本上的折中。

#### 偏好封顶与教师互补

仅取均值会掩盖一个角色错配而另一个很像。示例 8 个输出中男子的高身份余量让均值始终为正，但女子在 5 个里更像运动视频表演者；软最小值在 5 个中 2 个压到负，逐角色门槛在全部 5 个都把质量奖励封为零。归一化仍可能偏袒失败候选：第 2 组某候选软最小值为 −0.045 却得到 0.515 的视频权重，封顶后降到 0.379；在 3 组全部身份失败的 24 个候选中，封顶前 13 个权重大于 0.5，封顶后 0 个。这里“大于 0.5” 按严格比较，0.500 与 0.5 持平，归入下侧。

教师互补在预览层面也可核对。200 对 2 位教师都给出确定判断的预览中，双方通过 161 对、只有身份教师通过 9 对、只有质量教师通过 6 对，因此至少一位通过 176/200，即 88.0%；身份教师单独通过 170/200，即 85.0%，质量教师通过 167/200，即 83.5%。另有 23 个输入在至少 2 个随机种子下满足 2 位教师最小身份余量差 ≤0.05，其中 10 个出现画质排序随初始噪声反转，支持逐轨迹选择；10/23 的反转比例提示固定选择会漏掉部分更高画质情况，多噪声显著性检验仍待补充。

### 适用条件、部署代价与复现前提

#### 证据边界与声音假设

主表与消融支持的是限定条件下的结论：数据参考由真实片段打包、运动视频可由其它表演者合成，身份奖励把运动视频原脸视为负参考；这适合肖像指导的动作迁移，却不能外推到“希望保留运动视频演员身份” 的任务。评测以 ArcFace、DINO、ECAPA-TDNN、端点姿态和字符与词错误率等自动指标为主，没有人工 MOS 或 CMOS 听测、听众数、置信区间或跨种子误差棒；声线指标也没有证明人对自然度、情感和录音质量的偏好。

音频细节仍有限：输入存为 32 kHz 混音与单轨，但生成音频采样率、帧率、码率、声道输出、分块因果性、前瞻窗口和实时率（RTF）未披露，不能按惯例把输入采样率当输出采样率。采样温度及其它缺失超参不能补默认值；参数量也未在材料中给出。长时对话、多人重叠说话、歌声或复杂音乐分离的独立结果缺失。

#### 部署与复现条件

工程上，模型以 50 步联合去噪生成整段，论文在 8 张 NVIDIA H-series GPU 上报告平均时长 7.8 s 的片段平均每段耗时 10.3 分钟，含解码和文件输出；这属于整段生成耗时，不是单次更新或单步时延，也没有首个输出到达时间（TTFA）。该开销不适合直接宣称实时流式会话。训练硬件、强化学习总耗时和能耗未报告。

复现需要区分三件事：H3-Base 是论文采用的开放基座；LiveHuman-Omni 的作者代码、权重或训练数据在现有材料中未确认提供下载；论文给出的项目页当前可访问，但未确认其中包含可直接运行演示。完整复现还依赖多个外部切分、姿态、说话人分离、解码与评分模型，以及 56 种配置的精确采样比例、阈值和随机噪声设置。若只复现主指标而忽略说话轮次、对白时机和逐角色分母，会把角色宏平均、样本合并与说话人分别计分混为一谈。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频参考中完整混音存为 32 kHz 立体声，拆出的单轨与音色样本存为 32 kHz 单声道；跨镜头音色样本至少含 1 s 属于目标说话人的语音。姿态为每人每帧 134 个关键点。全文未披露生成音频的回放采样率、帧率或步长、码率、前瞻或 RTF；评估视频帧短边为 768 像素，帧率未披露。
- **训练与评测数据**：监督与偏好训练使用真实音视频片段及 Omni 数据管线构造的多参考样本，覆盖 7 个任务族、56 种输入配置；多任务监督使用全任务混合，质量训练使用筛选子集；训练适配器约用 10,000 条 H3 基座片段或 MiniMax-H3 自生成数据集样本。评测为 HumanCtrl-Bench 606 个用例，含 4 个生成与 4 个编辑任务。总时长、语种分布与说话人数分布原文未披露。
- **算力与训练耗时**：原文未披露监督、偏好优化与蒸馏所用加速器型号和数量；消融生成在 8 张 NVIDIA H-series GPU 上运行。论文提到训练计算资源有限，但未给出训练总耗时。
- **核心超参数与配置**：任务 LoRA 秩与缩放均为 128；AdamW，全局批大小 64；多任务监督更新 5,300 次、学习率 0.00001，质量训练更新 400 次、学习率从 0.000006 线性衰减；流匹配视频与音频权重初始均为 1，质量训练音频改为 1.5；逆向分类器无引导的 s=3，条件丢弃为全部条件 40%、仅去掉提示词 40%、仅保留 Qwen3-VL 视觉上下文 20%；偏好优化用指数滑动平均 0.9、学习率 0.0001、梯度范数上限 1、正则权重 0.02；同策略蒸馏 100 次更新。采样温度等原文未披露。
- **推理速度与部署开销**：最终模型以 50 个 Euler 步联合生成视频与音频，视频帧短边 768 像素。消融评估时在 8 张 NVIDIA H-series GPU 上生成一段平均时长 7.8 s 的片段平均耗时 10.3 分钟，含解码与文件输出；这是整段生成耗时，不是单步时延。参数量、RTF、TTFA、流式分块与前瞻窗口均未披露。
- **开源产物与协议状态**：论文给出项目页链接，该页面当前可访问；现有材料未确认 LiveHuman-Omni 的代码、模型权重或训练数据是否提供下载，也未确认页面是否含可运行演示。H3-Base 在文中被称为开放基座，但这不等于本文微调产物已开源。
- **附录与补充材料要点**：所给附录 A–I 包含 56 种配置的任务分组与 SFT/QT 占比、镜头与参考阈值、训练适配器和任务 LoRA 细节、视频与音频奖励表、评测指标、MiMo 补充评测、教师身份核验配对表、更多定性示例及关键帧、姿态、音色与对白复用提示。附录未给出完整数据规模分布、输出流式时延或人工听测置信区间。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.42025v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：构建 56 种配置和 7 类任务的索引化多参考解耦流程，并用逐角色肖像—表演者间隔与音色边距奖励直接约束脸和声音错配。

- 核心优势：在 HumanCtrl-Bench 的 606 个案例及联合控制中，目标身份由 0.336 升至 0.636、端点姿态 59.864 高于 Kling 4.0 的 43.898，平均生成排名 3.000 优于 H3-Base 的 4.750。

- 核心优势：17 案例子集消融显示自适应 OPD 身份匹配率 78.6% 高于分阶段 OPD 的 64.3%，TQ 由 -0.310 改善至 -0.065，同时保留质量较基座退化的差值行。

- 主要短板：复杂多角色仍可能把脸或声音分给另一角色，独立人物替换目标身份仅 0.228 且低于 H3-Base 的 0.432，背景编辑差值为 -0.163。

- 主要短板：联合控制 CER 为 8.230% 高于 H3-Base 的 6.235%，纯声音控制 CER 为 8.925% 高于 4.618%，且 TQ、PQ 及主体和背景一致性仍低于基座。

- 主要短板：关键生成消融只覆盖 17 个案例和 14 个角色，未报告置信区间或显著性检验、人工 MOS/ABX 听测，也未验证跨画风、语言和人数泛化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
