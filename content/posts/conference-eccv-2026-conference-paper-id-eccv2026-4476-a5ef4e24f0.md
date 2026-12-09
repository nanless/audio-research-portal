---
title: "EmbodiedHead: Real-Time Listening and Speaking Avatar for Conversational Agents"
date: 2026-11-29
draft: false
description: "针对头部具身大语言模型需要同时做到实时生成、统一倾听说话行为与高渲染质量的问题，EmbodiedHead 以单流音频加显式状态调制耦合整流流 Transformer 与可微渲染器，在说话与交互测试中取得渲染与动作优势，代价是节奏同步指标略低于使用对方视觉线索的基线且依赖两阶段训练与统一渲染评估。"
tags: ["流匹配", "Transformer", "流式处理", "语音", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时倾听与说话化身如何兼顾因果交互与渲染保真"
paper_digest_original_title: "EmbodiedHead: Real-Time Listening and Speaking Avatar for Conversational Agents"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4476"
paper_digest_workbench_source_sha256: "f2bb40a48ba32135c516d367f04fdfa06b9d6ae0d30f4dc150e3b6e6d4308bf1"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4476"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6107.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对头部具身大语言模型需要同时做到实时生成、统一倾听说话行为与高渲染质量的问题，EmbodiedHead 以单流音频加显式状态调制耦合整流流 Transformer 与可微渲染器，在说话与交互测试中取得渲染与动作优势，代价是节奏同步指标略低于使用对方视觉线索的基线且依赖两阶段训练与统一渲染评估。"
paper_digest_reader_sections: [{"heading":"会听会说的头部化身为何难以同时做到实时自然与高保真","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"整流流 Transformer 耦合可微渲染的总体链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多条件注入与流式音频调度如何实现因果轮换","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练怎样弥合系数监督与图像质量的鸿沟","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"说话与交互两套测试如何证明渲染与动作优势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"状态调制幅度引导与采样步数各自带来什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提复现清单与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, East China Normal University"],"name":"Yu Zhang"},{"affiliations":["School of Computer Science and Technology, East China Normal University"],"name":"Kaiyuan Shen"},{"affiliations":["School of Computer Science and Technology, East China Normal University","Garabido Intelligence, Shanghai, China"],"name":"Yang Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"2de524752641072fd2e402e33e187314209519cc6b5d9c377f3e6a2a149709f0","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5ef4e24f0baba74932272a2/citation.bib"},"citation.json":{"sha256":"865717c50a8703e39abf22ed376311a2bfe506b169b9aeecead5e13dae614841","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5ef4e24f0baba74932272a2/citation.json"},"citation.ris":{"sha256":"e989fa1ddc2d05349c1251d8c04db89df6422cad82bb452f59df9eb1c02ecbb9","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5ef4e24f0baba74932272a2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d9fe7661ad76b8d28cbbd9fb2b65896e2eb1ee41956c36d03a9e29f752ae385b","url":"/audio-research-portal/client/papers/2026-11-29/conference-a5ef4e24f0baba74932272a2/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4476"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4476"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6107.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "819a6cf59b3709c85c3d83d3407149e4b7b5ea93ed9abbb21aff098c830a9503"
paper_digest_api_reader_plan_sha256: "31a596b17268821c90ba9ddc716a041f7650b3913ebd62d4cd97df18757d9ab0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bc7b357dffe2066e3ddc9068c4889ff189eb2aff145427a7da965c346370748b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "701260a422615af0ab2e44b20130ed7e6d71c2e813742fb8b902b08eceb9db12"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fead3cffa256650014a69fcee64491668631a3c76690fd1292075a6f2d830441"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "36000054d5bea14a6302a6fd8a2cb3e6dd0a95bfdd3ae2449a0e94d455f42b64"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 实时倾听与说话化身如何兼顾因果交互与渲染保真

> 英文题目：*EmbodiedHead: Real-Time Listening and Speaking Avatar for Conversational Agents*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4476`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4476) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6107.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.0/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.7/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yu Zhang：School of Computer Science and Technology, East China Normal University
- Kaiyuan Shen：School of Computer Science and Technology, East China Normal University
- Yang Li：School of Computer Science and Technology, East China Normal University；Garabido Intelligence, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 本文研究为大语言模型配备头部化身的实时会话交互，输入为麦克风采集的用户语音与模型生成的回复语音组成的单路音频流，输出为时序连贯的 3D 头部运动序列及其渲染图像，需同时满足实时生成、听与说统一行为与高渲染质量。现有听说一体化方法多采用双路音频条件，要求在同一窗口内获得对话对方的反应音频或视觉反馈，在用户与模型因果交互中形成对方前视依赖，实际退化为交替单音频驱动且听时模式推断不可靠。另一瓶颈是多数 3D 方法仅在系数空间训练与评测，单目跟踪噪声与偏差直接污染监督目标，报告的速度与精度不反映用户实际看到的渲染质量，而基于 DDPM 的扩散路线需多步采样，单步估计误差大使图像域损失难以落地。

**核心思路与方法架构：** 与最接近的双路音频加 DDPM 基线相比，本文改用单路音频加显式逐帧听说状态条件与整流流匹配，将多步扩散压缩至 4 步 Euler 积分并以可微渲染器做图像域联合精修，保留多样性的同时消除前视依赖。单条会话流经 Streaming Audio Scheduler 处理，该调度器维护麦克风滚动队列与模型语音单调消费队列，每拍优先消耗未消费的模型语音并以最近麦克风上下文补齐固定长度窗口，同时按来源逐帧标注听说状态。含状态通道的运动 token 与噪声窗口经 History Context Packing 将 75 帧历史压缩为 20 个 token，再与 100 帧当前窗口拼接送入 DiT，在每块中以状态调制的 FiLM 缩放帧级 mHuBERT 音频特征后做局部交叉注意力，并以含时间步、参考形状与运动、全局音频与运动幅度 2 维向量的 AdaLN 做全局条件，输出 FLAME 表情 100 维与位姿向量组成的运动增量，经单步端点估计送入解冻的 GAGAvatar 渲染器成像。mHuBERT 融合权重可学习但主体是否冻结论文中未说明，DiT 在第一阶段独立预训练，第二阶段与渲染器联合更新，从而以显式模式信号抑制听时张嘴幻觉，以直流路径使图像损失监督真实采样输出。

**关键实验与核心代价：** 在自建 EmbodiedHead 说话测试集的同一 GAGAvatar 渲染管线下，本文第二阶段 PSNR 为 18.28，高于 CodeTalker 的 17.68 与 ARTalk 的 16.81，SSIM 为 0.617，高于 CodeTalker 的 0.607 与 ARTalk 的 0.579，LPIPS 为 0.184，低于 CodeTalker 的 0.202 与 ARTalk 的 0.221，LVE 为 5.71，低于 ARTalk 的 6.86；第一阶段 LVE 为 5.70 与 BA 为 0.47，略优于第二阶段的 5.71 与 0.46，故第二阶段并非说话表全部 8 列唯一最优。在公开 DualTalk 测试集的听说交互模式下，本文 LVE 为 7.18，低于 DualTalk 的 7.94，MOD 为 2.57，低于 DualTalk 的 2.84，SID 为 2.67，高于 DualTalk 的 2.47，但 BA 为 0.39，略低于 DualTalk 的 0.42 与 TIMAR 的 0.41，原文亦承认该差距可能源于对方使用了对方视觉线索。22 名志愿者各完成 48 组跨听说场景的成对偏好比较，对 DualTalk、TIMAR 与 UniLS 的 4 项偏好率最低为 68.6%，最高达 91.8%，该评测为人工成对偏好而非 MOS 分值，未报告置信区间，也未使用 UTMOS、DNSMOS 等神经代理指标。主导收益来自听说状态注入与图像域精修，消融中 MOD 从 2.43 降至 2.10 再降至 1.99，代价是第二阶段需以 batch size 4 训练 150K 步，推理以 4 步达到与 1 步、25 步可比质量，端到端在单张 RTX 3090 GPU 上达 59 FPS，纯运动系数生成超 900 FPS。

**适用边界与深读导览：** 上述结论成立前提是统一单路音频加准确来源标注的调度器与 GAGAvatar 渲染管线，遮挡、运动模糊与极端位姿下的跟踪噪声虽经图像域校正但未量化极端失败率，也未覆盖真实大模型延迟抖动、远场噪声麦克风与多语言听感细分。项目页提供渲染示例，可对照查看听时抑制张嘴与说时口型细节，不宜据此推断未经评测的身份泛化或光照鲁棒性。欲深究整流流路径与单步端点估计依据可查阅下文方法概述中公式 2、公式 3 与公式 7 的变量说明，欲核对状态注入与步数权衡可查阅实验结果中主表与消融说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://vpx-ecnu.github.io/EmbodiedHead-Website/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 会听会说的头部化身为何难以同时做到实时自然与高保真

大语言模型已能通过文字与语音陪伴日常对话，但缺少可见面孔时，用户难以获得眼神接触、表情与头部动作所传递的注意、情绪与轮换信号。原文引用具身社会存在理论说明，具身再现是用户感知共同在场与解读社交意图的焦点，线索越丰富，感知到的社会存在与参与感越强。头部具身化身因此被定义为 3 个目标同时成立：实时生成以支撑自然轮换，全程统一的倾听与说话行为以提供角色一致的非语言信号，高渲染质量以避免伪影削弱可信度。

下段先导读官方示意：左侧展示两路音频如何经调度器合并为一路音频与一路状态，右侧并列 3 种音频使用方式在训练与真实部署下的差异，中间胶片显示生成结果随状态切换的连续变化，阅读时请先区分颜色与框线含义再判断因果可行性。

[![原论文 Figure 1：We present EmbodiedHead, which generates a real-time head-embodied avatar for LLMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-1.png)

*论文图 1：单流调度与双流训练部署错位的对比示意，左侧为调度器汇入统一音频与状态，右侧为三种音频使用方式（原论文 Figure 1）。*

该图左侧上方为智能体说话的蓝色波形，下方为用户倾听的橙色波形，两者同时进入蓝色调度器方框，随后输出为中间的状态条与音频条并送入黄色主体模型，顶部还有参考人像输入，下方有历史回路返回主体模型，右侧胶片自上而下 4 帧边框由蓝色渐变为橙色。右侧自上而下 3 组分别为训练期双音频、真实部署期双音频与真实部署期本方法，前两组用橙色实线框标出对齐窗口，中间一组在未来段标出红色虚线框与红色叉号并写有未来未知含义，最后一组标有绿色勾与自适应选择字样并用红框标历史段、橙框标当前段与浅黄框标未来 2 个分支。

已有主流路线存在两处具体瓶颈。其一是双流音频架构的结构性前视依赖：生成当前窗口需要同一时间跨度内对方的反应性音频或视觉反馈，而在用户与大语言模型真实对话中，未来用户音频尚不存在，模型在因果流式条件下无法可靠利用跨流线索，实际退化为交替式单音频驱动并在倾听段产生模式误判。其二是多数三维方法把网格生成与图像渲染分为两步，训练与测速只在系数空间完成，报告的速度与精度并不反映用户实际看到的渲染画面。

本文任务可表述为输入一段单流音频，输出一个流式窗口内时间连续的三维动作序列，每帧用表情向量与姿态向量拼接表示，共享身份形状参数，并附加逐帧倾听说话状态作为显式模式信号。评价围绕 3 类目标展开：图像保真用峰值信噪比与结构相似性与感知距离衡量，动作保真用唇同步误差与上半面动态与节奏同步与多样性衡量，效率用每秒帧数衡量。后续方法正是围绕如何用因果可用的单流输入替代双流，并把系数监督与图像监督统一起来。

### 整流流 Transformer 耦合可微渲染的总体链路

与最近既有基线相比，本质增量有三点。第一是首次将整流流扩散 Transformer 用于该任务并耦合可微渲染器，保留扩散模型多样性的同时把采样压缩到很少的步骤，替代了需要很多步的去噪扩散流程。第二是用单流接口加逐帧显式状态替代双流条件，并在模型输入与音频交叉注意力两处注入状态，配合流式音频调度器合并麦克风与大语言模型音频，从结构上消除前视依赖。第三是两阶段训练先在系数空间预训练稳定动力学，再联合优化动作模型与渲染器以纠正跟踪偏差，弥合系数指标与渲染观感的鸿沟。

下段导读总体结构图：请沿左侧历史与噪声分支向中间堆叠的箭头看主路径，再看顶部 5 路条件分别进入归一化与注意力模块的位置，最后看右侧渲染器与图像损失虚线回路所对应的第二阶段，右下小框为双队列调度器的合并逻辑。

[![原论文 Figure 2：EmbodiedHead employs a Rectified-Flow DiT to generate speech-driven talking-head animation in few…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-2.png)

*论文图 2：整流流 Transformer 耦合可微渲染的总体结构，包含历史压缩、双重音频注入与第二阶段图像损失回路（原论文 Figure 2）。*

该图左上角图例区分条件流、噪声流、历史流、梯度流与冻结参数，左侧历史图像经灰色条与状态拼接后经可学习压缩与线性投影，噪声分支同样拼接状态后直接投影，两路汇合进入中间重复 N 次的注意力堆叠。堆叠内自注意力作用于全部历史加当前标记，音频注意力仅作用于当前窗口标记，顶部参考人像、幅度向量、时钟图标、音频波形与状态条分别汇入，音频编码器上方标有锁形冻结标记并经状态调制后进入注意力，右侧线性投影后经渲染器生成图像并与参考图像计算图像损失，红色虚线标明第二阶段梯度返回主体模型，右下虚线框内左右双队列经调度合并为统一波形与状态。

贯穿全文的张量流可用窗口长度为 100 帧的设置为例追踪。历史 FLAME 参数为 75 帧乘动作维度，当前含噪窗口为 100 帧乘动作维度，两者各自拼接一维状态后分别变为 75 帧与 100 帧的历史与当前增强特征。历史分支按指数增长的时间跨度分为多组并压缩为固定 20 个标记，再与当前 100 帧拼接投影为 Transformer 维度，音频分支经多层融合后按帧与当前窗口对齐，注意力仅在局部半径为 2 帧内有效。最终线性层输出 100 帧动作位移，经渲染器变为图像序列，历史窗口滑动推进形成流式因果链。原文未披露采样率与帧率对应关系，因此无法把 100 帧换算为具体秒数，1 秒样本仅为教学假设。

推理与部署路径为分块流式自回归方式。每 tick 输出固定长度窗口，优先消耗大语言模型队列中未消费样本，不足部分用麦克风滚动缓存的最近上下文补齐，两源共存时按上一窗口尾部模式决定拼接顺序以减少边界跳变。默认采用 4 步欧拉积分，幅度引导设为 0.3，完整链路在单张卡上达到实时，动作系数模块速度更高。训练时状态来自说话人检测加平滑二值化，推理时状态按音频来源标注，来源即标签。

### 多条件注入与流式音频调度如何实现因果轮换

多条件注入采用 3 条互补通路以稳定可控地利用异构信号。模型输入通路把历史与当前动作标记各自拼接状态通道，使每一帧特征自带显式模式指示，形成模式一致的时间上下文。帧级音频注意力通路先用多语言语音编码器融合全部隐藏层，再在交叉注意力前按状态做特征调制，使同一音频在说话与倾听模式下被不同解读。全局调制通路把时间步嵌入、参考形状与参考动作嵌入、当前窗口音频均池嵌入与幅度引导拼接后经自适应归一化注入各层，幅度引导显式控制旋转与平移强度，避免弱音频相关导致的过度平均。

历史上下文打包是处理长程依赖的关键。75 帧历史若直接拼接会显著增加自注意力长度，方法按时间跨度指数增长分组，每组压缩为固定数量标记，最终仅用 20 个标记承载长程信息。这种设计保留远端倾听点头与近端口型准备等不同尺度线索，同时把计算集中在当前 100 帧的精细生成上。自注意力遍历全部历史加当前标记以维持身份与风格连续，音频注意力只看当前窗口以保证因果性，局部掩码进一步限制为前后 2 帧，使唇形严格跟随当前音素而不被远端音频拖拽。

状态定义与获取区分训练与推理。训练时对每段视频运行说话人检测得到逐帧说话置信度，经短时平滑抑制抖动后二值化为正负一，正一表示说话，负一表示倾听。推理时不再依赖视觉检测，而是按音频来源直接标注：来自大语言模型的帧标为说话，来自环境麦克风的帧标为倾听。注入时一处拼接到动作标记输入，另一处经零初始化小网络生成缩放与偏置并调制音频特征，各 Transformer 块拥有独立调制参数但在时间步内共享。

流式音频调度器维护两个队列：麦克风滚动缓存与大语言模型单调消费队列。每个时刻按 3 分支输出长度为窗口长度的波形与状态。若大语言模型未消费长度足以填满窗口，则全部取自该队列并全标为说话。若部分可用，则取全部剩余说话段并用倾听缓存尾部补齐缺口，两段顺序按上一窗口尾部模式决定以保持时间连续，状态按来源逐帧标注并更新尾部模式。若无待说话样本，则全部取倾听缓存尾部并全标为倾听。该逻辑只用历史与当前已到达样本，不需要未来对方反馈，从而支持快速打断与轮换。

### 两阶段训练怎样弥合系数监督与图像质量的鸿沟

单目视频估计的 FLAME 参数在遮挡、运动模糊与大姿态下置信度低，若只在系数空间监督，模型会被迫拟合与图像证据不一致的不可靠目标。第一阶段因此在系数空间预训练以获得稳定动力学，把每帧动作向量分为表情、下颌、眼部、旋转与平移 5 组并分别加权优化流匹配目标，仅对旋转与平移维度施加相邻帧平滑以抑制切割与跟踪抖动，表情与下颌不加平滑以免抹平唇部细节。该阶段语音编码器参数冻结，动作模型学习从含噪插值指向 καθαρό 目标的位移场，直线路径使目标速度为常向量，学习更稳定。

第二阶段引入图像域精修以纠正三维跟踪偏差。渲染器选用单图构建头部的通用高斯头化身方法，其显式建模口腔内牙齿与舌体等区域，对语音外观至关重要，且可在大规模二维视频数据上端到端微调。此时解冻渲染器并与动作模型联合优化，渲染器随生成动作分布共同适应。整流流的直线性质支持单步欧拉估计端点，使图像损失监督的正是推理时会采样的输出，避免了多步扩散中单步估计误差大而导致图像监督失准的问题。

训练目标与梯度边界清晰。第一阶段损失为分组流匹配加姿态平滑，梯度只更新动作主体。第二阶段损失为系数损失加图像损失，图像损失含像素绝对误差与基于冻结 AlexNet 感知特征的平方误差，梯度经可微渲染器同时更新动作主体与渲染器参数，语音编码器与感知特征网络保持冻结。推理时固定 4 步积分已能获得高质量结果，幅度引导在训练时从目标窗口真值计算旋转测地角与平移幅度并归一化到 0 到 1 区间，推理时由用户指定以连续控制头部运动强度。

该设计带来可解释的权衡。系数预训练保证时序稳定但上限受跟踪噪声约束，图像精修提升渲染保真并能反过来优化网格几何，但依赖渲染器质量与大规模视频多样性。原文训练数据强调多语言与多环境来源并专门补充倾听片段，正是为了让状态调制与幅度控制在真实对话分布上成立，而非仅在朗读式说话数据上成立。

### 说话与交互两套测试如何证明渲染与动作优势

#### 评测协议与公平性前提

评测围绕头部具身化身的 3 个目标组织。数据方面共 11,372 个样本、合计 27.2 小时，其中 14.7 小时来自过滤后 TFHP，7.8 小时来自 TalkVid 与 VFHQ 以增强语言与环境多样性，3.9 小时来自 RealTalk 以专门建模倾听行为，评测随机抽取 100 个说话片段与 50 个倾听片段。交互部分另在 DualTalk 划分上训练与测试。指标方向为唇误差、面部动态偏差、口部偏差越低越好，节奏同步与多样性越高越好，图像峰值信噪比与结构相似性越高越好、感知距离越低越好，速度用每秒帧数衡量。公平性上所有基线经同一渲染器可视化后再比较图像指标，交互基线涵盖近期统一倾听说话框架。

以下运行条件表把散落在正文语句中的可运行配置集中为五行，便于一次看清实时性与节奏代价，完整系数与图像主结果趋势见后段文字归纳。

| 运行环节与条件 | 实测数值 |
| --- | --- |
| 完整链路单卡渲染 | 59 FPS |
| 动作系数模块生成 | 超过 900 FPS |
| 推理默认步数 | 4 步 |
| 幅度引导取值 | 0.3 |
| 节奏同步对比 | 0.42 对 0.41 对 0.39 |

前三行说明实际可运行配置的速度与步数，最后一行点出唯一未胜出项的数量关系。59 FPS 明确标注单卡与渲染器条件，超过 900 FPS 明确限定为动作系数模块而非端到端，4 步与 0.3 明确为推理设置，节奏指标差异原文归因于基线额外使用了对方视觉流以捕捉对话节奏，而本方法为保证因果可用性未引入该线索。

#### 主表趋势与未胜出项

原文主结果表上半在自有说话测试集上比较标准说话能力，下半在公开 DualTalk 测试集上比较交互倾听说话能力，下半无图像指标因该测试集不提供真值 RGB 帧。趋势上本方法在图像三项与动作多项上取得最优，唇同步与上半面自然度的提升被解释为准确唇形与自然上半面动态共同支撑了渲染观感。在交互条件下即使只用单流音频加显式状态，仍在唇误差、面部偏差、口部偏差与多样性上超过双音频基线。代价是节奏同步指标略低，0.39 对比 0.42 与 0.41，面部表情回归基线不预测头部运动故该指标不适用，已在原表中以横线标示。

#### 定性对比所见的行为差异

下面交互定性图上半两行为说话并在左侧标出音素片段，下半两行为倾听并以虚线与上半分隔，五列分别为真值与 3 种交互基线加本方法，基线均经同一渲染器额外渲染，请重点对比倾听段口部开合。

[![原论文 Figure 5：Qualitative comparisons of 2D visual quality against interactive baseline methods on the DualTalk…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-5.png)

*论文图 5：交互测试中说话段与倾听段的可视对比，上两行为说话，下两行为倾听，虚线为状态分界（原论文 Figure 5）。*

该图说话段中基线口型幅度偏小或与音频错位，本方法开合更贴近真值对应音素。倾听段差异更明显：真值多为闭嘴微笑或中性注视，本方法同样保持闭嘴与轻微表情变化，而多个基线列出现明显张嘴或大笑式开合，与倾听语境不符。第二行男性倾听真值为中性闭嘴，本方法略带头部偏转但保持闭合，基线则出现张嘴微笑或视线漂移。这种口部幻觉正是双流在因果条件下模式误判的典型失效，而显式状态调制有效抑制了该现象。用户研究共 22 名自愿者，每人完成 48 组两两对比，覆盖说话与倾听场景与四项标准，结果为本方法偏好率最低 68.6% 起始终占优，但原文未报告方差与置信区间，也未提供神经代理指标对照，结论依赖小规模人工偏好而非大规模客观复核。

### 状态调制幅度引导与采样步数各自带来什么

#### 全局条件与倾听说话模块

以下第二张定量表为原文消融表的精简子集，仅展示上半全局条件与下半状态模块的基线与完整组合行，中间渐进组合详见原文完整消融表，列为唇误差、面部偏差、口部偏差与节奏同步，箭头方向已在表头标明。

| Method | LVE↓ | FDD↓ | MOD↓ | BA↑ |
| --- | --- | --- | --- | --- |
| Baseline | 5.97 | 1.70 | 2.89 | 0.41 |
| +mag+ref+audio | 5.76 | 1.55 | 2.63 | 0.43 |
| Baseline | 6.58 | 1.53 | 2.43 | 0.37 |
| +LS-state+FiLM | 6.13 | 1.46 | 1.99 | 0.38 |

该表上半基线只用时间步条件，逐步加入幅度、参考嵌入与音频嵌入后完整组合在四列上同时最优，唇误差由 5.97 降至 5.76，面部偏差由 1.70 降至 1.55，口部偏差由 2.89 降至 2.63，节奏同步由 0.41 升至 0.43，说明全局条件逐项累积有效。下半基线为无状态调制的对照，加入状态输入后口部偏差由 2.43 降至 2.10，再加入跨注意力调制后进一步降至 1.99，唇误差由 6.58 降至 6.13，节奏同步由 0.37 升至 0.38，面部偏差在后两行并列为 1.46，表明状态输入贡献主要降幅，特征调制带来额外抑制倾听期伪影的增益。

#### 推理步数与端到端监督

以下第三张定量表为原文步数消融的精简子集，仅展示 1 步、4 步与 25 步三档，省略的 10 步详见原文完整步数表，列覆盖动作四项与图像三项，便于判断少步采样的代价。

| Step | LVE↓ | FDD↓ | MOD↓ | BA↑ | PSNR↑ | SSIM↑ | LPIPS↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 5.80 | 1.76 | 2.73 | 0.48 | 17.08 | 0.571 | 0.204 |
| 4 | 5.76 | 1.55 | 2.63 | 0.43 | 17.29 | 0.578 | 0.202 |
| 25 | 6.18 | 1.44 | 2.73 | 0.41 | 17.10 | 0.572 | 0.208 |

该表显示 4 步在所展示三档中多数列上占优：唇误差 5.76 为最低，口部偏差 2.63 为最低，峰值信噪比 17.29 为最高，结构相似性 0.578 为最高，感知距离 0.202 为最低。但并非全列最优：面部偏差以 25 步的 1.44 最低，4 步为 1.55；节奏同步以 1 步的 0.48 最高，4 步为 0.43。1 步整体已接近 25 步，验证了直线路径支持少步生成，若追求面部细节最低偏差仍需更多步骤，代价是速度与潜在抖动之间的权衡。

下面消融可视图分 3 组，第一组六列对比真值与有无图像监督的图像与网格，第二组三列对比无状态与有状态在倾听时的口型，第 3 组两行对比同一音频下小幅度与大幅度引导的头部动作，请按组观察开合与转动差异。

[![原论文 Figure 6：Visual results of ablation studies.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2388f26ac0b5/figure-6.png)

*论文图 6：三组消融可视结果，分别对应端到端图像监督、状态调制与幅度控制的效果（原论文 Figure 6）。*

该图第一组上行女性与下行男性中，无图像监督列偏暗或模糊，有图像监督列更清晰且网格嘴部开合更贴近真值，下行甚至呈现出比跟踪伪真值网格更自然的开合，支撑了图像监督可纠正三维跟踪偏差的假设。第二组 2 名女性倾听真值均为闭嘴，无状态列出现明显张嘴大笑式开合，有状态列恢复闭嘴微笑，与定量口部偏差下降一致。第 3 组同一男性在 [0.1, 0.1] 行 4 帧头部几乎静止，在 [0.9, 0.9] 行 4 帧出现明显转动与表情放大，证明幅度引导将运动强度与语音内容解耦，可供用户连续调节。

### 结论成立的前提复现清单与选型建议

结论成立依赖若干明确前提。数据上依赖 11,372 个样本的多源混合与专门倾听片段补充，若仅用朗读式单说话人数据，状态调制与幅度解耦难以充分学习。评估上依赖统一渲染器对照与 DualTalk 划分，若更换渲染器或分辨率，图像三项的相对排序可能变化。方法上依赖因果单流假设与逐帧状态正确标注，若调度器来源标注错误或说话人检测平滑失效，倾听段抑制 mouth 幻觉的效果将打折。速度上 59 FPS 限定为单张 NVIDIA RTX 3090 GPU 加特定渲染器，动作模块超 900 FPS 不代表端到端，部署到其他显卡或加入大语言模型延迟后需重新测量。

未验证范围与复现核对应如实说明。原文未披露采样率、帧率、码率与前瞻延迟的具体数值，也未报告多次随机种子的方差与置信区间，用户研究仅 22 人且未公开个体一致性。代码与权重与数据是否公开在正文中未说明，仅首页脚注给出演示网站链接，资源清单将其标为第三方可访问而非作者资源可用，因此不能写为作者已开源或可直接运行，复现需自行实现历史打包、状态调制、调度 3 分支与两阶段联合优化，并按 80,000 次与 150,000 次的两档学习率与批大小组织训练。

演示试听导引建议对照基线观察两类现象。一是倾听段是否出现无声张嘴，若基线张嘴而本方法闭嘴，则状态调制生效。二是说话段高频音素处口型是否跟随，若幅度引导调大后头部转动增强而唇形仍稳定，则幅度与内容解耦成立。不建议仅凭静态截图判断节奏自然度，需结合连续视频观察点头、眨眼、注视与轮换平滑度。第三方演示页可作为对照起点，但不应虚构未听到的听感或未访问的网址内容。

工程选型上若目标是实时对话化身且不能使用未来对方信号，应优先采用单流加显式状态与调度器的因果设计，并保留幅度引导以适配不同活跃度需求，推理默认 4 步已能平衡质量与速度。若目标是离线影视级渲染或必须最大化节奏同步，可考虑引入对方视觉线索或增加采样步数，但需接受采集成本与延迟上升。若跟踪质量差或遮挡多，应启用第二阶段图像精修并解冻渲染器共同适应，否则系数最优不等于观感最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与码率与帧率数值，仅披露当前窗口为 100 帧、历史为 75 帧并压缩为 20 个标记、交叉注意力局部窗为左右 2 帧，推理采用 4 步积分且幅度引导设为 0.3。
- **训练与评测数据**：训练与评测共 11,372 个样本、合计 27.2 小时，其中过滤后 TFHP 占 14.7 小时，TalkVid 与 VFHQ 合计 7.8 小时，RealTalk 占 3.9 小时并侧重倾听行为，评测随机抽取 100 个说话片段与 50 个倾听片段，交互部分另在 DualTalk 划分上训练与测试。
- **算力与训练耗时**：在 2 张 NVIDIA RTX 3090 GPU 上分两阶段训练，第一阶段迭代 80,000 次、学习率 6e-4、批大小 64，第二阶段迭代 150,000 次、学习率 8e-5、批大小 4，推理在单张 NVIDIA RTX 3090 GPU 上测得完整链路速度。
- **核心超参数与配置**：语音编码采用 mHuBERT-147 并融合全部隐藏层，动作分支预测 100 帧 FLAME 参数并以历史上下文打包压缩，局部注意力半径为 2 帧，幅度引导为旋转与平移二元向量，第一阶段按五组参数加权并对姿态加平滑，第二阶段联合优化动作模型与渲染器。
- **推理速度与部署开销**：完整链路含 GAGAvatar 渲染达到 59 FPS，仅动作系数生成模块超过 900 FPS，默认采用 4 步欧拉积分，消融显示 1 步与 25 步在多数指标上接近但节奏与细节存在差异。
- **开源产物与协议状态**：原文正文未说明代码与权重与数据的公开下载方式，仅在首页脚注给出演示网站链接且资源清单将其标为第三方可访问，不代表作者已开源可运行系统，复现需自行实现调度与两阶段流程。
- **附录与补充材料要点**：原文未提供附录正文，仅在多处说明实现细节与补充消融见补充材料，本次未收到补充材料像素，失效案例主要体现为倾听段基线 mouth 幻觉与大姿态跟踪噪声的讨论。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 8.0/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.7/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4476`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4476) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6107.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一GAGAvatar渲染管线下第二阶段PSNR18.28、SSIM0.617、LPIPS0.184全面超越CodeTalker与ARTalk等强基线。

- 核心优势：单路音频加逐帧听说状态经输入拼接与每块FiLM持续调制并以双队列调度器因果输出，消除对方前视依赖。

- 核心优势：4步Euler端到端59FPS且纯运动生成超900FPS，1步与25步高度可比，效率与质量折中经实测验证。

- 主要短板：自建测试仅100个说话片段加50个聆听片段无显著性说明，且22人偏好无置信区间，交互BA0.39低于DualTalk的0.42。

- 主要短板：原表存在列序错位需按列定义与正文BA描述还原，明确需以原表为准核对影响表文可读性。

- 主要短板：DiT块数隐维度优化器损失权重音频采样率与训练时长等关键复现细节缺失较多，mHuBERT冻结状态亦未说明。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
