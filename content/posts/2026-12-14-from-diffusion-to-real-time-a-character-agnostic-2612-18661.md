---
title: "From Diffusion to Real Time: A Character-Agnostic Recipe for Distilling Audio-Driven Talking-Head Video into Small Autoregressive Avatars"
date: 2026-12-14
draft: false
tags: [语音驱动人像视频生成, 知识蒸馏, 自回归模型, 实时处理]
categories: [论文速递]
description: "用头部稳定化、自由展开的步进模型、只画嘴的专家与看静止图像的参考解码器，把数小时教师渲染蒸馏为 6.6 M 参数、约 13 倍实时的自回归化身，细节与同步接近或超过教师，代价是分人物训练与固定前瞻延迟。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18661"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从扩散教师到实时化身：同一套配方蒸馏六位说话人"
paper_digest_original_title: "From Diffusion to Real Time: A Character-Agnostic Recipe for Distilling Audio-Driven Talking-Head Video into Small Autoregressive Avatars"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18661v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18661v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18661v1.pdf"
paper_digest_version_manifest_sha256: "2d1248c09458da4ef6345056add7ca66afb11827fb2ea806e2d59e8fbca8a0f5"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "用头部稳定化、自由展开的步进模型、只画嘴的专家与看静止图像的参考解码器，把数小时教师渲染蒸馏为 6.6 M 参数、约 13 倍实时的自回归化身，细节与同步接近或超过教师，代价是分人物训练与固定前瞻延迟。"
paper_digest_reader_sections: [{"heading":"语音定口型不定头位，扩散教师的采样代价为何难以直接实时","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五环配方与每 0.2 秒一拍的潜变量节拍","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"头部稳定化、兰佐斯往返与自动区域定位","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"窗口编码器、步进模型、嘴部专家与参考解码器的分工和冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自由展开下的细节、同步、分布与速度：收益、代价与例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证的部署条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia","Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia"],"name":"Andrija Petrović"},{"affiliations":["University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia","Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia"],"name":"Miloš Milićević"},{"affiliations":["University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia","Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia"],"name":"Emilija Stevanović"},{"affiliations":["University of Belgrade, Faculty of Mathematics, Studentski trg 16, 11000 Belgrade, Serbia","Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia"],"name":"Vasilije Todorović"},{"affiliations":["University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia","Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia"],"name":"Andreja Andrejić"}]
paper_digest_abstract_sha256: "5480da380ec60cfc253eaf8f52b4d8fc4cc2777942d9fd6b7cd1741143a93555"
paper_digest_sidecars: {"citation.bib":{"sha256":"c387639c9485add14d8c6743d08620592d39974d6d5948ee59ee65349d86294a","url":"/audio-research-portal/client/papers/2026-12-14/2612-18661/citation.bib"},"citation.json":{"sha256":"11793c2b444b8245bb1ff7778027397ea91d93f1fb72fed34665ae948360f4ca","url":"/audio-research-portal/client/papers/2026-12-14/2612-18661/citation.json"},"citation.ris":{"sha256":"5e9673be3e00d612327a06c39f7ddc220bd7358f6bbc443b9e8c7d63fcecf9b5","url":"/audio-research-portal/client/papers/2026-12-14/2612-18661/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"761a405bb7571b155b4865058da3f83212d0d2073d8ac5284641c786063c1cce","url":"/audio-research-portal/client/papers/2026-12-14/2612-18661/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7b9e8937b6168e973e24ed82a09dde7318a0e854ab5292e93c11684abe15f450"
paper_digest_api_reader_plan_sha256: "45e2abbea5b483a7728854be17ed4ca1332d5248ad06bb1af778909bb013c69a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "25d14711da42f22d7aadebafd31f9d223a3563456af9632334b89cb4afc6fbef"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3a3b94ae8fd3a936f6cb4cb8b58d2633e2559f570e0fb1992db3fb73a29d02ce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "be06794d99bb77ba3b4599917fdc841d9d16da28e839fda2e0c208802321d545"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "38af52ba56632d6fdf0c4e4388199c2cf2b5a4499f3bb646a3a05d49ba127b13"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从扩散教师到实时化身：同一套配方蒸馏六位说话人

> 英文题目：*[From Diffusion to Real Time: A Character-Agnostic Recipe for Distilling Audio-Driven Talking-Head Video into Small Autoregressive Avatars](https://arxiv.org/abs/2612.18661v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 6.9/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.0/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Andrija Petrović：University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia；Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia
- Miloš Milićević：University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia；Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia
- Emilija Stevanović：University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia；Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia
- Vasilije Todorović：University of Belgrade, Faculty of Mathematics, Studentski trg 16, 11000 Belgrade, Serbia；Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia
- Andreja Andrejić：University of Belgrade, Faculty of Organizational Sciences, Jove Ilića 154, 11000 Belgrade, Serbia；Factory Group, Bulevar Mihajla Pupina 115a, 11070 Belgrade, Serbia

## 📌 核心摘要

**问题与瓶颈：** 任务是由语音音频与一张人物静帧生成 416 × 720、25 fps 的说话人视频，输出须包含头发、耳朵与肩部。主流路线是音频条件视频扩散模型，以数十亿参数采样生成，每秒视频耗费数个 GPU 秒，无法做单角色多并发实时交互。若直接用小回归模型学习原始帧，它必须预测语音不能决定的头部位移与表情，眼与嘴的平均化在特写下形成模糊脸，模糊再经自回归历史回灌而累积漂移。

**核心思路与方法架构：** 与最接近的逐人 L1 回归基线相比，增量是把不确定性从预测目标中移除并把嘴部表现力隔离在历史之外，其余管线保留。沿一个 5 Hz 隐变量时刻看，2 秒 16 kHz 音频经 Whisper-tiny 编码器取末尾 40 帧共 384 通道特征，条件为当前时刻后 0.6 秒前视；8 个已归一化隐变量共 1.6 秒历史与角色嵌入进入 6.6 M 参数 U 形网络，预测最新隐变量的变化量；解码器以相邻两个隐变量与相位 p 加静帧特征渲染该区间 5 帧。训练时人脸经欧氏变换对齐到静帧，推理时再沿一条真实头轨移回；嘴部专家由同一结构复制并单独训练，只替换待绘制隐变量的羽化嘴区，从不写回历史；参考解码器以冻结 DINOv3 特征上的投影判别器与时序一致损失微调。

**关键实验与核心代价：** 在 Man、Woman、CGI 与 Anime 四个新角色全部验证片段上自由生成并沿教师自有头轨对齐评价时，以 S1 为最强可比基线，加入嘴部专家后平均 Sync 从 0.622 上升至 0.744，全流程四角色 Sync 为 0.788、0.796、0.774 与 0.564，高于教师自身的 0.746、0.764、0.704 与 0.446；同一设置下参考解码器相对混合前阶段使平均面部细节 Sharpf 从 0.60 上升至 0.87，嘴部 Sharpm 从 0.72 上升至 0.88，FID 从 16.0 下降至 7.6，FDDINO 从 1.82 下降至 0.40。运动均匀性上，真隐变量解码时关键帧编码五步占比为 0.56、1.08、1.42、1.06、0.89 而速度仅为教师的 0.58，窗口编码恢复为 0.97、0.99、1.09、0.90、1.03 且速度升至 0.93；自由生成时关键帧全流程速度为 0.70，窗口全流程在 Man 上升至 0.82。代价侧完整配方评估平均 RTF 为 0.073，表 10 批量 1 PyTorch 在 H200 上测速 RTF 为 0.074，TensorRT 编译后每隐变量 3.5 - 3.9 ms，RTX A6000 与 H200 分别支撑 44 路与 56 路并发实时流，教师渲染约需 7.5 H200-s 每秒视频；全文未做人工主观听测或看测，仅用自训练 SyncNet 与公共 SyncNet 两套代理指标，两者在附录中结论不一致。

**适用边界与深读导览：** 结论成立前提是逐角色用数小时教师渲染从头训练、推理有可用头轨且评价沿教师自有头轨对齐，跨角色联合训练仍显著劣化，Anime 大头动下关键帧步仍达 1.39 且速度为 0.80。未覆盖无头轨直播驱动、非教师音色泛化与端侧部署实测。建议对照细读混合 rollout 为何稳定、DINOv3 判别器为何能学而 PatchGAN 停在 chance，以及窗口编码如何把缺失的帧间运动补回隐变量。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 语音定口型不定头位，扩散教师的采样代价为何难以直接实时

音频驱动的说话头生成已从补嘴重绘与三维系数动画走向音频条件视频扩散， InfiniteTalk 这类教师能生成自然头动、表情与长稳序列，但每秒视频需数秒 GPU 时间的反向去噪采样，原文教师在 H200 上 RTF 约 7.5。会话智能体与直播配音需要相反的权衡：固定一位人物，多路并发，延迟只是零点几秒。教师是迭代去噪的反向采样，学生是因果前向的逐潜变量生成，两者时间方向不同，直接照搬教师无法实时。

固定人物改变了蒸馏的可行性：教师用同一张静止图像与多段语音渲染数小时完全配对且风格一致的视频，学生只学这一位人物，不必跨身份泛化，因而能做得很小。难点在于预测目标中大量内容不受语音决定，头在何处、眼何时动、表情的细小变化都与声音弱相关，回归学生对可能位置取平均。在小半身像上平均尚可接受，在大特写上对头位置取平均就是一张模糊脸，模糊还会经自回归历史反馈放大。

#### 头部不定为何先变模糊再漂移

在 2 名演播室主持人上调好的配方移到新人物时失效了，新人物脸约大 1.8 倍，头动幅度是主持人的 1.5–3 倍，学生从第一秒就模糊，1 分钟内漂移。本文的通用配方即为修复而来，并在 6 位人物上验证：2 名演播室主持人、2 名写实合成人物、一名风格化三维人物与一名动画人物，超参数与设置对每位人物完全相同，不用人脸关键点、三维模型与逐人物调参。

头部稳定把刚性头动从学习目标中拿掉：用欧氏变换把每帧头部区域对齐到人物静止图像，步进模型只在对齐帧上预测外观与嘴形，推理时再沿一条真实头轨移回显示。两端插值很关键，双线性往返只保留约一半拉普拉斯能量， Lanczos 往返保留 93%，往返峰值信噪比分别为 42.8 dB 与 53.4 dB，因此前后两次变形都用 Lanczos，避免对齐本身吃掉面部细节。

#### 五个模块如何分工与如何对齐评测

自编码器按每秒 5 个潜变量组织时间，编码器看关键帧前后共 5 帧，解码器在两个潜变量之间按教师原生 25 帧每秒渲染 5 帧，使潜变量同时携带帧间运动。步进模型是 6.6 M 参数的 U 形网络，看最近 8 个潜变量与音频条件，透过 4 步自有预测的 L1 训练保持长稳，嘴行加权为 4 倍。嘴专家是同形复制，专做生动口型，只替换绘制用的嘴区，从不写回历史，因而抖动不会累积。

参考解码器以人物静止图像为条件，用零初始化层注入外观，可复制皮肤与头发细节，并在冻结 DINOv3 特征上的判别器与时序一致损失下微调，把面部细节从教师的 0.60 提升到 0.87，同时 FID 减半。评测坚持自由展开：每条验证片段都从规范潜变量出发，仅凭音频连续生成，再沿该片段自身的头轨移回，使学生与教师在头位上对齐，而嘴、眼与表情完全是学生自有。每位人物每种语言每 25 个片段留 1 个作验证，不足 2.4 s 的片段不用，在全部验证片段上报告全参考、分布、口型同步与时序指标，避免只挑好看帧。

### 五环配方与每 0.2 秒一拍的潜变量节拍

配方分五环且对每位人物相同。第一环是每秒 5 个潜变量的自编码器，编码器看关键帧前后共 5 帧窗口，解码器以后两个潜变量 \(z_j\)、\(z_{j+1}\) 与相位 \(p\) ∈ {0，1，2，3，4} 渲染两者之间的 5 帧，在教师的 25 fps 下输出。第二环是头部稳定化，把刚性头动从训练目标中拿掉。第三环是 L1 步进模型，在潜变量格上自由展开训练。第四环是嘴部专家混合，只画嘴且永不进历史。第五环是参考解码器，看人物静止图像并接受冻结 DINOv3 特征上判别器的对抗判断，外加时序一致损失。在一颗 H200 上自编码器 6 h、步进模型 6 h、嘴部专家 12 GPU-h、解码器 3 h，共享的 SyncNet 3 h。

（教学例子：取 1 秒输入跟完全程）1 秒 16 kHz 音频共 16,000 个采样，按每 0.2 秒一拍产生 5 个潜变量。每个潜变量 \(z_j\) 形状为 16 × 90 × 52，步长 8 对应 416 × 720 全帧，编码输入是关键帧 \(x_{5j}\) 前后各 2 帧共 5 帧沿通道堆叠。音频条件 \(f_j\) 来自以 0.2j s 为锚点、止于 0.2j ＋ 0.6 s 的 2 s 窗，取最后 40 帧共 384 通道，覆盖相对锚点 −0.2 s 至 ＋0.6 s。步进模型看最近 8 个潜变量共 1.6 s 与人物嵌入，预测最新潜变量的变化量，解码器每潜变量区间渲染 5 帧，1 秒共 25 帧，最后沿头轨 \(W_t\) 搬回显示。

下面这组四列两行对比直观定下跨风格目标，上行是教师 InfiniteTalk 在留出片段同一时刻的帧，下行是实时学生在同一时刻仅凭音频生成的帧，学生头部沿教师头轨回放以便逐帧对比，配方与超参 4 位人物完全相同。

![原论文 Figure 1：The four new characters.](/audio-research-portal/images/papers/2612.18661/figure-1-05a9f9d812a58b6a.png)

*论文图 1：四位新人物教师与实时学生同时刻对比，上行为教师帧下行为仅凭音频生成的学生帧（原论文 Figure 1）。*

从左至右写实男、写实女、风格化三维与动画四列中，上下两行头位与嘴形大体一致，说明对齐后差异主要在外观细节与口型开合，而非头位错位。动画列紫瞳白发与前三列写实皮肤同用一套设置，正是后文人脸检测器方法在动画上找不到脸而配方无须改动的视觉前提，嘴、眼与表情均为学生自有而非拷贝教师。

### 头部稳定化、兰佐斯往返与自动区域定位

回归模型在原始帧上必须预测头下一刻去哪，而语音不决定头位，L1 最优就是对可能位置取平均，即模糊脸。为此每帧用欧氏变换把头区对齐到人物静止图像，静止图像取该人物 24 个训练片段首帧的平均。ECC 在半分辨率上以头盒为掩膜迭代 40 次、收敛阈值 \(\epsilon\) ＝ 10−4，并以前一帧初始化。若平移幅度 ＜ 60 px 且旋转幅度 ＜ 0.25 rad 则接受，否则沿用上一帧，相等时归入拒绝一侧。平移与旋转参数再经高斯 σ ＝ 1.5 帧平滑得轨迹 \(W_t\)，训练用对齐后帧，推理把生成帧沿某条同人物轨迹搬回，评测用片段自身轨迹以便与教师逐帧对齐，直播可用该人物任意轨迹。

#### 插值往返吃掉多少细节

训练帧被搬一次，输出帧又被搬一次，两次插值共吃掉多少细节决定了稳定化是否值得，下表在 4 位人物的 324 个教师帧与其真实头轨上实测了 3 种插值。

| Interpolation | Aligned | Round trip | PSNR (dB) |
| --- | --- | --- | --- |
| bilinear | 0.63 | 0.48 | 42.8 |
| bicubic | 0.89 | 0.86 | 50.3 |
| Lanczos | 0.95 | 0.93 | 53.4 |

双线性对齐后保留 0.63，往返仅 0.48，往返 PSNR 为 42.8 dB，约一半细节丢失。双三次升至 0.89 与 0.86，PSNR 为 50.3 dB。兰佐斯对齐保留 0.95，往返保留 0.93，PSNR 为 53.4 dB。配方因此双向均用兰佐斯，另一组 20 fps 对照中由双线性改兰佐斯后 4 位人物的面部细节均有提升，分布指标在部分人物上起伏，说明插值主要保细节而不包治分布漂移。

#### 不靠关键点如何找到嘴与眼

损失加权、混合掩膜与稳定化都需眼、嘴与头盒，配方不用关键点而看时间差能量。在至多 400 帧、24 个训练片段上求灰度帧差绝对值的平均并以 σ ＝ 6 px 平滑，嘴中心取中央区域行 25–80 ％、列 25–75 ％内能量最大处，眼行取嘴上方 60–230 px 带内按列取半高以上中心的能量最大行，盒尺寸固定为潜变量格，嘴 10 × 19 与 8 × 15、眼 12 × 28、头 38 × 44，一格为 8 px，混合掩膜为嘴盒外扩 2 格再以 5 格盒滤波羽化，下表报告自动框与手工框的交并比。

| Character | Mouth | Eyes | Head |
| --- | --- | --- | --- |
| Man | 0.67 | 0.74 | 0.83 |
| Woman | 0.81 | 0.67 | 0.83 |
| CGI | 0.74 | 0.67 | 0.96 |
| Anime | 0.37 | 0.57 | 0.91 |
| Mean | 0.65 | 0.66 | 0.88 |

头盒平均交并比为 0.88，其中 CGI 为 0.96，动画为 0.91，定位最稳。嘴平均为 0.65，眼平均为 0.66，写实女嘴达 0.81 而动画嘴仅 0.37，因动画嘴小且能量集中但风格差异大。本文数字用手工框报告，自动框已在端到端流程中演练，替换手工框的代价主要在嘴部加权与混合掩膜的对齐精度，而非头盒与判别器视野。

下面四组灰度平均帧说明稳定化是否把头定住，每组左半为对齐前、右半为对齐后，平均帧越清晰说明头越在原地，涵盖写实男、写实女、风格化三维与动画。

![原论文 Figure 15：Mean frame of a held-out clip before (left half of each panel) and after (right half) head…](/audio-research-portal/images/papers/2612.18661/figure-13-e86ceb3d5ae9fd59.png)

*论文图 13：四位人物对齐前后灰度平均帧对比，右侧更清晰说明头部已被固定（原论文 Figure 15）。*

对齐前四组平均脸均模糊，写实男胡茬、写实女发丝、风格化三维卷发与动画瞳孔都拖出重影。对齐后右半轮廓收紧，写实男眉眼、写实女脸颊、风格化三维鼻唇与动画发梢均更清晰，动画因线条平坦相对最锐。平均帧变清晰意味着训练目标中刚性头动已被移除，步进模型只需预测外观与嘴形，而头位由外部轨迹给出，评测与直播的区别仅在于搬回时用自身轨迹还是任意同人物轨迹。

### 窗口编码器、步进模型、嘴部专家与参考解码器的分工和冻结边界

#### 窗口如何把顿挫变均匀

旧配方两处选择让学生一步一顿，一是把教师 25 fps 降采样到 20 fps，每 5 帧丢一帧，使四步中一步跨双倍时长，在写实男上该步在训练目标中就携带 1.42 倍平均嘴动，解码器放大到约 1.9。二是潜变量只看关键帧单帧，帧间运动不在潜变量里，解码器只能在关键帧间混合，快于潜变量速率的嘴动直接丢失，把时序损失权重加大也无用，单步占比在 1.6 处饱和。

新配方保留教师帧率，编码器看 \(x_{5j-2}\) 至 \(x_{5j+2}\) 共 5 帧，解码器每潜变量区间仍渲染 5 帧，步进模型仍是每秒 5 个潜变量，代价只是每潜变量多解一帧。在真实潜变量上关键帧编码首步仅 0.56、第三步 1.42、速度 0.58，窗口编码五步为 0.97、0.99、1.09、0.90、1.03，速度 0.93，重建 PSNR 从 34.5 dB 升至 42.4 dB。自由展开时窗口 S1 已均匀 0.91–1.10 但偏慢 0.64，加嘴部专家升至 0.84，加参考解码器后五步在 0.96–1.04，与教师自身的 0.96–1.06 相当。

#### 稳定展开与生动嘴形如何分工

步进模型在潜变量格上做 U-Net，90 × 52 至 45 × 26 至 23 × 13 再返回，在两层粗尺度上对音频 \(f_j\) 做交叉注意力，在最粗尺度做自注意力，共 6.6 M 参数。它看最近 8 个归一化潜变量与人物嵌入，预测最新潜变量的变化量，嘴行 L1 加权 ×4，经 4 步自身预测展开训练并在历史加 0.05 高斯噪声，每 20 分钟以 30 s 留出片段自由展开误差选最优，直播从规范潜变量即各片段首潜变量的均值出发。同一接口的 Transformer 变体 6.5 M，切 4 × 4 块得 23 × 13 标记，两块时序块在每位置跨 8 历史注意，八块空域块宽 192、4 头对音频交叉注意，从零训练 8 h 验证误差 0.445 对 0.449，全配方同步 0.769 对 0.788，嘴部细节 0.83 对 0.96，FID 为 20.7 对 9.5，单步 4.4 ms 对 3.6 ms，故默认仍用 U-Net。

嘴部专家是步进模型的拷贝，多一路 64 维 AR(1) 噪声输入 ρ ＝ 0.9，经 3 步自身展开并穿过冻结的自编码器解码器训练，损失为潜变量 L1 加 0.5 像素 L1（眼 ×3、嘴 ×6）加帧与 2 倍嘴裁剪的 LPIPS 加 0.1 同步损失加 0.05 半分辨率帧、眼、嘴判别器，判别器预热 1,000 步，3 卡 × 4 h、每卡批量 8、学习率 4 × 10−5 余弦至 10 ％。混合时 S1 独自展开并独自填历史，专家由同一历史预测下一潜变量，仅羽化嘴区替换 S1 被画出的潜变量，专家输出永不进历史故误差不累积。训练是前向穿过自身预测，与扩散反向去噪采样方向不同，也试过流匹配但嘴动不足，故保留 L1 加稳定化。

#### 参考外观如何融合而不检索

参考解码器在冻结的 S1 与专家展开的混合潜变量上微调，只更新解码器与判别器头，冻结 DINOv3 只提特征。静止图像特征经零初始化层在 1／4、1／2 与全分辨率注入，不是检索贴片而是与潜变量融合后重建，重建为 L1（眼 ×3、嘴 ×4）加 LPIPS 加 2 倍嘴 LPIPS，对抗为头盒 304 × 352 权重 0.3、2 倍嘴盒 0.15、2 倍眼盒 0.15，判别器学习率 2 × 10−4 自 200 步起，生成器对抗自 1,000 步起，DiffAugment 亮度 ±0.1、饱和度与对比度 ×[0.75，1.25]、平移 ±1／8，时序损失权重 30 比较相邻帧差，同区域加权，3 h、批量 8、学习率 5 × 10−5 余弦至 10 ％，25 ％ 批量用真实潜变量。

下面是写实男同一时刻面部与放大嘴部的四列对比，从左至右为教师、稳定化 L1、加嘴部专家与全配方，上行为面部下行为放大嘴部，可看清三者分工。

![原论文 Figure 3：Recipe stages on the Man (held-out clip, same moment; top: face, bottom: mouth, upscaled).](/audio-research-portal/images/papers/2612.18661/figure-2-2c32bf19e73c8c4c.png)

*论文图 2：写实男同一时刻面部与放大嘴部随配方阶段逐步变清晰（原论文 Figure 3）。*

教师列牙齿与唇缘清晰，S1 列面部偏软、嘴部闭合模糊，加专家列嘴张开、牙齿出现但皮肤仍平滑，全配方列皮肤、牙齿与唇缘最锐，上下两行一致。说明稳定展开保时序不漂移，专家定嘴形开合，解码器定渲染细节，冻结边界保证专家生动但不污染历史，解码器只修被画出的潜变量。

### 自由展开下的细节、同步、分布与速度：收益、代价与例外

#### 评测口径与合并方式

每条验证片段都从规范潜变量出发，仅凭音频自由展开，再沿自身头轨搬回，使头位对齐而嘴、眼与表情自有。PSNR、SSIM 与 LPIPS 每 4 帧对教师计，FID 在全帧、FDDINO 在头盒上每 5 帧跨该人物全部片段汇集计，属按样本汇集而非先按片段平均再平均。Sharpf 与 Sharpm 为拉普拉斯方差相对教师，中位计，Keep 为后三分之一相对前三分之一，Sync 用教师数据训练的 SyncNet 置信度，Lip-r 为嘴开合与教师的相关，Dyn 为嘴动能量相对教师，Flick 为眼盒二阶时序差相对教师，ID 为 DINOv3 余弦。4 人物平均为人物分数的无加权平均，与汇集帧的 FID 口径不同，不可互减，另有按片段无加权均值与标准差表考察离散。

#### 解码器与速度的收益与代价

下表在写实男上固定同一 S1，RR3 起用同一嘴部专家，分阶段延续训练，权重为头与嘴判别器，可看清基线、参考图像与对抗各自的增量。

| Decoder | Sharpf↑ | Sharpm↑ | FID↓ | Sync↑ |
| --- | --- | --- | --- | --- |
| S1 (AE decoder) | 0.44 | 0.40 | 32.2 | 0.593 |
| + mouth expert (AE decoder) | 0.47 | 0.61 | 30.3 | 0.715 |
| RR: + reference image | 0.50 | 0.42 | 16.5 | 0.619 |
| RRG: + PatchGAN 0.1 | 0.66 | 0.45 | 13.2 | 0.629 |

S1 用自编码器解码器时面部细节 0.44、嘴部细节 0.40，FID 为 32.2，FDDINO 为 3.26，LPIPS 为 0.116，同步为 0.593，眼部闪烁为 0.39。加嘴部专家后 0.47、0.61、30.3、2.49、0.113、0.715、0.39，嘴部与同步大涨而闪烁不变。加参考图像后 0.50、0.42、16.5、2.52、0.084、0.619、0.45，FID 减半。加 0.1 PatchGAN 后 0.66、0.45、13.2、1.69、0.073、0.629、0.60，脸涨嘴少涨且闪烁渐起。原文后续报告 DINOv3 自 G3U 起 DB3 将 FID 从 12.3 降至 6.9，FDDINO 至 0.46，嘴部细节至 0.77，单阶段 4 h 接近四阶段约 11.5 h 的 DB3，时序损失将闪烁从 0.71 降至 0.64 而细节与同步基本不变。判别器铰链损失中机会为 4，谱归一化 PatchGAN 全程 3.9–4.0 几乎不分离，DINOv3 头数百步内降至 0.5 以下并保持更低。

下表为参数量与速度口径，RTF 为生成耗时除以音频时长，越小越快，TensorRT 处原表标注每潜变量 4 帧，保留原字面。

| Component | Parameters |
| --- | --- |
| Whisper-tiny encoder (audio) | 7.7 M |
| Step model (S1) | 6.6 M |
| Mouth expert | 6.6 M |
| Decoder (+ reference branch) | 0.62 M + 0.02 M |
| PyTorch, H200, batch 1, RTF | 0.074 |
| TensorRT, H200, per latent (4 frames) | 3.5–3.9 ms |
| Real-time streams, RTX A6000 / H200 | 44 / 56 |
| Teacher (InfiniteTalk), H200, RTF | ≈7.5 |

音频编码器 7.7 M，步进模型 6.6 M，嘴部专家 6.6 M，解码器 0.62 M 加 0.02 M 参考分支。PyTorch H200 批量 1 时 RTF 为 0.074，约 13 倍实时。TensorRT H200 每潜变量 3.5–3.9 ms，RTX A6000 支持 44 路，H200 支持 56 路并发，教师 InfiniteTalk 在 H200 上 RTF ≈7.5。学生快约两个数量级，代价是每人物需数小时教师渲染与分阶段训练，以及 0.6 s 音频前瞻带来的固定延迟。

#### 长时稳定与开源语境

下面四子图为留出长片段上头部细节相对教师随时间的变化，横轴为时间 s，纵轴为细节相对教师，蓝为 S1，橙为加专家，绿为全配方，10 s 滑动平均，子图分别为写实男、写实女、风格化三维与动画。

![原论文 Figure 10：Detail of the head box relative to the teacher over a held-out clip (moving average over 10 s).](/audio-research-portal/images/papers/2612.18661/figure-8-ada6d7ec04c512d5.png)

*论文图 8：四位人物头部细节相对教师随时间的变化，三条曲线分别对应三阶段（原论文 Figure 10）。*

写实男全配方约 0.9 平直，S1 与加专家约 0.4–0.5。写实女全配方约 0.9–1.0。风格化三维全配方约 0.8，中段小幅下探。动画全配方在 0.6–1.0 间波动最大，且 S1 与加专家几乎重合，说明长达 3 分钟自由展开下细节不衰减，专家不进历史故不引入漂移。例外是动画嘴盒自动定位交并比仅 0.37，头动最大，波动高于写实人物。像素对齐的 PSNR 与 SSIM 跨阶段仅变 0.2 dB 与 0.012，因嘴、眼与表情自由生成，像素错位即掩盖细节收益。开源对比只作语境：配音方法需真实视频仅重绘嘴部并拷贝其余，在面部细节与 FID 上占优，动画上三者因人脸检测器找不到脸而停止，Wav2Lip 需手工给框，配方无须改动直接生成。自有 SyncNet 偏向自家而公共 SyncNet 顺序反转，蒸馏学生受限于教师本身的同步上限。

### 假设边界、未验证的部署条件与复现前提

配方假设一位人物训练一套步进模型、嘴部专家与解码器，自编码器、音频特征与同步网络跨人物共享，超参 4 人物完全相同。步进模型每次读取过去 8 个潜变量约 1.6 s 历史与音频条件，预测最新潜变量的变化量，直播从该人物首帧潜变量均值对应的规范潜变量起步。训练需数小时教师渲染，主持人各约 7.5 h，新人物各约 3.8 h，均为塞尔维亚语加英语 25 帧每秒 416 × 720 全帧。推理需该人物静止图像与某条头轨用于显示，评测用自身轨迹对齐比较，直播可用任意同人物轨迹回放。生成过程因果，每 200 ms 产生一个潜变量，需等到 \(0.2j + 0.6\) s 处音频到达，0.6 s 前瞻不可省，教师口型超前声音约 100 ms 已在 2 s 音频窗中对齐。

分人物训练必要。联合训练一个模型在写实男上 FID 为 71.4，在动画人物上为 119.5，分人物后降至 22.6 与 22.1。主持人旧配方在原始帧上已保留细节，但解码器微调降低 FID 的同时降低细节，新配方参考解码器才同时提升细节并降低 FID。单阶段耗时方面，自编码器需 6 h，同步网络需 3 h，每人物步进模型需 6 h，嘴部专家需 12 GPU-h，参考解码器需 3 h，均在单块 H200 量级硬件上测得。动画人物嘴部自动框交并比仅 0.37，眼部为 0.57，头部为 0.91，替换手工框的代价未完全量化。

速度按原文口径统计。PyTorch 在 H200 上单批 RTF 为 0.074，经 TensorRT 编译后每潜变量需 3.5–3.9 ms，RTX A6000 可支撑 44 路实时流，H200 可支撑 56 路实时流，教师模型在 H200 上 RTF 约为 7.5。RTF 统计未含模型加载，INT8 与 FP16 编译精度损失未量化。未验证条件包括多人同帧、遮挡、大转头、噪声音频与跨语种零样本，头部稳定所用双向兰佐斯插值与高斯平滑参数均与训练一致，改变插值会直接改变细节保持。

复现前提是教师渲染、H200 级硬件、表中超参与双向兰佐斯、手工框与自动框差异三件事分开看。原文称代码与端到端训练流程随文，但本次未发现来源绑定且完成验证的资源，不得称为已公开，权重下载与可直接运行状态原文未披露。有演示时应对照基线试听口型开合与细节保持，不编听感或网址，按相同音频与自身头轨逐帧对比才能复现报告中的对齐口径。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 音频，416 × 720 全帧，25 fps，潜变量格 16 × 90 × 52 步长 8，每秒 5 个潜变量，编码器窗口 5 帧，解码器每潜变量区间渲染 5 帧，相位 0 至 4，音频窗 2 s，前瞻 0.6 s，音频条件 40 × 384，历史 8 个潜变量共 1.6 s，每 200 ms 生成一潜变量，H200 上 PyTorch RTF 为 0.074，TensorRT 每潜变量 3.5–3.9 ms，RTX A6000 支持 44 路，H200 支持 56 路，教师 RTF ≈7.5。
- **训练与评测数据**：InfiniteTalk 教师渲染，六位人物，塞尔维亚语加英语，主持人男训练 7.57 h 验证 0.36 h，主持人女训练 7.24 h 验证 0.34 h，写实男、写实女、风格化三维与动画各训练约 3.8 h 验证 0.15–0.18 h，片段长 20 s 至 3 min，每位人物每种语言每 25 个片段留 1 个作验证，不足 2.4 s 的片段不用，保留头发、耳朵与肩膀全帧。
- **算力与训练耗时**：除注明外每阶段用一颗 NVIDIA H200，自编码器 6 h，SyncNet 3 h 共享，步进模型 6 h，嘴部专家 3 卡 × 4 h，参考解码器 3 h，Transformer 变体从零训练 8 h，推理在 H200 与 RTX A6000 上计时。
- **核心超参数与配置**：自编码器批量 16 学习率 3 × 10−4，损失为 L1 加 0.5 LPIPS 加 10−4 KL，音频为 Whisper-tiny，同步网络视频窗 5 帧对音频窗 450 ms，批量 64 学习率 3 × 10−4，步进模型宽 96、144、192，批量 32 学习率 3 × 10−4 预热 1k 步余弦至 5 ％，展开 4 步历史噪声 0.05 嘴行 ×4，专家批量 8 学习率 4 × 10−5 余弦至 10 ％，解码器批量 8 学习率 5 × 10−5 余弦至 10 ％，判别器为冻结 DINOv3 ViT-B／16 第 3、6、9、12 层，权重头 0.3 嘴 0.15 眼 0.15，时序权重 30，稳定化为 ECC 欧氏半分辨率 40 次，阈值 10−4，拒绝为 60 px 与 0.25 rad，平滑高斯 1.5 帧，双向兰佐斯。
- **推理速度与部署开销**：PyTorch H200 批量 1 时 RTF 为 0.074，TensorRT H200 每潜变量 3.5–3.9 ms，RTX A6000 支持 44 路实时流，H200 支持 56 路，固定音频前瞻 0.6 s，每 200 ms 生成一潜变量，教师在 H200 上 RTF ≈7.5。
- **开源产物与协议状态**：原文称代码与端到端训练流程随文，但在本次材料中未发现来源绑定且完成验证的资源，不得称为已公开，权重下载与可直接运行状态原文未披露。
- **附录与补充材料要点**：所给材料含完整训练配方算法、稳定化与自动区域算法、解码器单步与直播算法、全部超参表、按语言拆分结果、按片段合并的均值与标准差、开源方法对比与多组阶段图，未见独立附录章节。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18661v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：窗口编码使真隐变量解码五步占比恢复至 0.97、0.99、1.09、0.90、1.03 且速度从 0.58 升至 0.93，自由生成速度达 0.82，运动均匀性证据扎实。

- 核心优势：参考解码器使平均 Sharpf 从 0.60 升至 0.87、FID 从 16.0 降至 7.6，同一 Man 上 DB3 的 FID6.9 明显优于 PatchGAN 的 12.3 且 Sharpm 更高。

- 核心优势：完整配方平均 RTF 为 0.073，TensorRT 每隐变量 3.5-3.9 ms，RTX A6000 与 H200 分别支撑 44 与 56 路并发，相对教师每秒视频约 7.5H200 秒。

- 主要短板：自有 SyncNet 同时监督嘴专家又用于评价，公共 SyncNet 下全流程 LSE-C5.88 仅为教师 7.77 的 76% 而方向反转，全文无真人主观听测仅用代理指标。

- 主要短板：结论依赖逐角色数小时教师渲染从头训练与可用头轨且沿教师自有头轨对齐评价，跨角色联合训练显著劣化，Anime 自动嘴框 IoU 仅 0.37。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
