---
title: "Motion Tubes: Spatiotemporal Control for Steering Speech-driven Human Video"
date: 2026-12-11
draft: false
tags: [语音驱动人像视频生成, 流匹配, LoRA, 基准测试]
categories: [论文速递]
description: "针对精确点轨迹与语音韵律细节不可调和的冲突，运动管以中心轨迹加半径的表示配合有界贝塞尔拟合与轻量上下文条件训练，在 Speak and Steer Bench 反事实任务上以 2.3 px 至 3.2 px 端点误差实现所展示行中的最优跟随并用增大半径换取自然度，代价是分布距离指标在平移任务中失真以及长视频遮挡与恒定半径带来的漂移与表达局限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.15258"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "运动管：以半径松绑点轨迹的语音驱动人物视频控制"
paper_digest_original_title: "Motion Tubes: Spatiotemporal Control for Steering Speech-driven Human Video"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.15258v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.15258v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.15258v1.pdf"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对精确点轨迹与语音韵律细节不可调和的冲突，运动管以中心轨迹加半径的表示配合有界贝塞尔拟合与轻量上下文条件训练，在 Speak and Steer Bench 反事实任务上以 2.3 px 至 3.2 px 端点误差实现所展示行中的最优跟随并用增大半径换取自然度，代价是分布距离指标在平移任务中失真以及长视频遮挡与恒定半径带来的漂移与表达局限。"
paper_digest_reader_sections: [{"heading":"语音驱动人物视频中粗略轨迹与语音细节的冲突","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"运动管表示与端到端生成框架的实质增量","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从真实轨迹到运动管标注的有界贝塞尔拟合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"上下文条件编码与轻量微调及推理执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"Speak and Steer Bench 上的跟随性与自然度评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"偏离训练与半径告知的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"应用覆盖、假设边界与复现核对","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Toronto","Max Planck Institute for Informatics"],"name":"Yifang Pan"},{"affiliations":["Max Planck Institute for Informatics"],"name":"Rishabh Dabral"},{"affiliations":["University of Toronto"],"name":"Karan Singh"},{"affiliations":["Max Planck Institute for Informatics"],"name":"Christian Theobalt"}]
paper_digest_abstract_sha256: "31d0624e9ed53f2ad9a273a9618112e42bb5727b4213fa92d7785991af054bd3"
paper_digest_sidecars: {"citation.bib":{"sha256":"0877a0f481ccfe0280d0d9722504bd521c16eafc2845435101e1667bcb5d768c","url":"/audio-research-portal/client/papers/2026-12-11/2612-15258/citation.bib"},"citation.json":{"sha256":"f6cbd93650e38bd1ad8b89686e87b6e8db7dcb21cf8c8d7e676c0f6d0e726a25","url":"/audio-research-portal/client/papers/2026-12-11/2612-15258/citation.json"},"citation.ris":{"sha256":"5b31248074ad7887a9626f10b332f960650199943e769f0ee2ab460b695ee02a","url":"/audio-research-portal/client/papers/2026-12-11/2612-15258/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"10a8e1289e13be4ffce73c510b368a86204037f7e7ee2b9f40f1f3ce3105657a","url":"/audio-research-portal/client/papers/2026-12-11/2612-15258/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a45ff2d01e9e856953d5f50eeaea5e348fe817e846b54ee7c1762404157860be"
paper_digest_api_reader_plan_sha256: "f481862f2eecae7e39a0f33438a20900db7ff4f2b78a9e56fb2a358ff3c14862"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4e8cb554a8a91cce266f4abc795314463bd0e3c506e0fb392824b74cab0b081b"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "ede4c9d3aba1af214ceb8287c7814d49ebafed9dc845906661cdf92ee8eb21fe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a4b17617564068f76496dfb53ba9f218cf1dff609080913f6b2c32c96e11e7ac"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "000d0c1f369953cbf890b1ae8e66d1b175275f819f9340eb408de71bc2dbbdb0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 运动管：以半径松绑点轨迹的语音驱动人物视频控制

> 英文题目：*[Motion Tubes: Spatiotemporal Control for Steering Speech-driven Human Video](https://arxiv.org/abs/2612.15258v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 1.5/10 | 可复现 7.7/10 | 工程/实践 5.1/10


## 👥 作者与机构

- Yifang Pan：University of Toronto；Max Planck Institute for Informatics
- Rishabh Dabral：Max Planck Institute for Informatics
- Karan Singh：University of Toronto
- Christian Theobalt：Max Planck Institute for Informatics

## 📌 核心摘要

**问题与瓶颈：** 输入为首帧参考图像与语音音频，目标是生成口型、表情、头部与手部动作同语音节奏对齐的人像视频。已有控制把点轨迹当作精确的逐帧约束，粗糙手绘或跨人复用的轨迹一旦在空间或时间上偏离真实语音动作，模型只能硬跟轨迹。语音关联动作快而细，面部、头部与手势常在数百毫秒尺度随音节重音变化，错位轨迹与语音运动先验直接冲突，导致动作僵硬或口唇失步，重建评测无法暴露该冲突。

**核心思路与方法架构：** 与精确点轨迹基线相比，实质增量是为每条轨迹增加半径容差，把点约束放宽为管约束，并用偏离量已知且有界的合成管数据训练模型保留该语义。以 24 fps、832 × 448 分辨率、113 帧约 4.7 s 窗口为例，半径为 r 的运动管在每帧渲染为叠加半径的彩色圆盘视频，经冻结的视频自编码器编码为控制 token，与噪声潜变量按共享三维旋转位置编码对齐拼接，音频流与控制流之间以注意力掩码双向阻断，低秩适配微调的音视频扩散 Transformer 以流匹配目标去噪生成目标潜变量。稀疏管用 64 px 误差预算、密集管用 16 px 预算经分段三次 Bézier 拟合合成，首尾帧固定为零半径以支持分块串接，音频模块冻结而视频自注意力与前馈加 LoRA 更新。

**关键实验与核心代价：** 在 SSB 重建聚合上，音频驱动下本文 LTX-2.3 模型在管半径 r = 0 px 时端点误差为 5.7 px，低于同基座 AVControl 的 8.7 px，ACC@0.01 为 0.836，高于 AVControl 的 0.728，FVD 为 126.1，低于 AVControl 的 140.4，但 Sync-C 为 4.764，低于 AVControl 的 4.853。在 8 个反事实任务聚合上，同条件下本文模型端点误差为 3.2 px，低于 AVControl 的 34.2 px，ACC@0.05 为 0.992，高于 AVControl 的 0.783。将半径从 0 px 放宽至 16 px 时，端点误差从 3.2 px 升至 8.2 px，而 FVD 从 283.0 降至 232.5，Sync-C 从 4.313 升至 4.814，呈现跟随精度换自然度与口唇同步的权衡。27 名评分者的 540 对感知比较中，与最紧跟随基线 GWTT 的跟随判断无显著差异，但自然度偏好本文模型达 95%，训练仅用 48000 个样本、6000 步、在 4 × H100 GPU 上约 20 小时完成，空 token 跳过带来最高 1.73 倍推理加速。

**适用边界与深读导览：** 结论依赖首帧可见像素与零半径首尾帧串接，长视频分块生成在遮挡结尾处可能漂移，遮挡管在训练中被排除，可变半径与密度交互尚未探索。项目页提供 252 个视频，可对照重分块、换视角、局部编辑与转配中的跟随与次级动作。深读时可沿半径放宽如何换取次级动作、Bézier 拟合相对高斯平滑为何保住跟随、以及 FID 与 FVD 在平移任务中奖励忽略控制的度量偏差这条线索核查证据。

## 🔗 开源与复现资源

- 演示资源：<https://vcai.mpi-inf.mpg.de/projects/MotionTube/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音驱动人物视频中粗略轨迹与语音细节的冲突

语音驱动的人物视频对时间精度要求极高。面部表情、头部摆动与手势起伏往往与音节重音在数百毫秒尺度上绑定，唇形更需与声学包络逐帧对应。点轨迹把首帧像素在后续各帧的位置写成精确路径，本可作为灵活的空间时间控制，但在语音场景下，粗略绘制或从另一段表演搬运而来的轨迹常常缺少这些细节。若生成器被迫逐点贴合，就会产生生硬或与语音冲突的动作，这是已有轨迹控制模型难以回避的物理与统计瓶颈。

本文任务可表述为图像加音频加运动管到视频的生成。输入包含首帧静止图像 \(C_I\)、语音波形编码后的音频条件 \(C_A\) 与任意数量的运动管 \(C_T\)，输出为与首帧身份一致且动作同时响应语音与运动管的视频。已有路线分为三类，纯语音模型擅长口型但无法指定空间走向，姿态或面部裁剪模型依赖完整骨架，点轨迹模型把轨迹当作精确约束，在重建自身动作时表现尚可，一旦轨迹与语音错位便顾此失彼。唯一同为音频加轨迹的 AVControl 在加入语音后跟随性明显下降，暴露了错位输入与语音先验的直接冲突。

#### 从精确路径到管内余量的表示转变

每个运动管把一条中心轨迹与每帧允许的偏离半径绑在一起，半径为零时即为传统点轨迹。生成位置只需落在以指令位置为圆心、以半径为界的圆盘之内，管内具体走向可由语音与视频先验补充。首尾 2 帧半径固定为零，前者锚定首帧像素归属，后者使相邻片段能够首尾衔接。半径越大，模型越能加入与语音节奏相合的次级运动，直线指令也能长出自然起伏。

训练所需的偏离已知输入来自对真实轨迹的近似。原文先用点跟踪器得到密集原始轨迹，再以分段三次贝塞尔曲线在误差上界内拟合粗趋势，段数越少则趋势越粗，拟合残差的最大值即为该管半径。稀疏分支误差上界为 64 像素，密集分支为 16 像素，部分样本保留零半径以维持精确含义。朴素高斯平滑会偏向首尾连线，而递归拟合与分裂能保持走向并给出多样半径分布。

#### 渲染注入与错位检验的配套安排

运动管被渲染为黑色背景上的彩色圆盘视频，圆盘大小随半径变化，颜色按就近身体部位混合以区分归属，轨迹后方还带有显示方向的拖尾。该控制视频经冻结编码器变为控制标记，与首帧标记及带噪目标标记沿序列拼接后进入变换器，两者共享旋转位置编码以对齐空间时间坐标。控制标记保持干净并排除在损失之外，音频与控制之间以注意力遮罩双向隔离，空标记跳过则在不损失质量的前提下显著提速。

评测依托说话与操控基准，该基准包含 100 个单人说话片段，半身与全身各半，每片段配有音频与首帧。11 项轨迹输入任务分为 5 个层级，零层重放自身运动以检验重建，其余层级以平移或头部转动施加说话人从未做过的反事实指令，转动由拟合头网格上 10 个分散可见顶点驱动。评价同时报告端点误差、两档阈值下的跟随比例、分布距离与唇音同步，半径增大时误差上升而视觉与同步指标改善，感知试验进一步比较跟随感与自然感。

同一套管表示同时适配有声与无声基座模型，均采用 32 秩低秩适配微调，仅更新自注意力、文本交叉注意力与前馈部分，音频模块保持冻结。训练共抽取 48000 个样本，批量为 8，在 4 张 H100 上以 6000 步完成，窗口为 832 像素宽的 113 帧片段。控制采样按密集、稀疏与无控制划分，其中三成保留零半径以维持精确含义，其余以有界残差提供多样半径。空标记跳过使稀疏控制提速至 1.73 倍，感知试验在 27 位评价者共 540 组对照中显示自然感提升。

半径为零时跟随最紧，随半径放宽至 8 像素与 16 像素，端点误差逐步上升而分布距离与唇音同步改善，宽松管内允许唇形与头部摆动重新与语音对齐。消融显示去掉曲线拟合会损失视觉质量，去掉半径会损失跟随性，高斯平滑替代贝塞尔拟合在宽半径下跟随下降明显，证实有界拟合与半径标注缺一不可。

### 运动管表示与端到端生成框架的实质增量

与最近的轨迹控制基线相比，本方法保留了预训练视频模型的空间时间理解，只替换了控制的表达与注入方式。信号规格为 832 × 448 分辨率、24 fps 采样、LTX-2.3 变体每次生成 113 帧约 4.7 s、Wan 5B 变体每次生成 121 帧约 5.0 s。控制侧把运动管渲染为与目标同尺寸的控制视频，经冻结的视频变分自编码器编码为控制令牌，与首帧令牌和加噪潜变量沿序列维度拼接后送入扩散变换器。音频与控制之间施加双向注意力掩码，避免语音污染轨迹表达。

运动管的形式化定义是理解后续设计的起点。记第 \(i\) 条管在第 \(f\) 帧的中心为 \((x_i^f , y_i^f)\) ，允许半径为 \(r_i^f\) ，总帧数为 \(F\) ，则单条管可写成中心与半径随时间变化的集合。该定义把稀疏到稠密的空间密度与从紧到松的半径放在同一表示中，稀疏单点可做视线或手势导演，稠密顶点可做重演与视角合成。

\[d_{i}=\{(x_{i}^{f},y_{i}^{f},r_{i}^{f})\}_{f=0}^{F-1}\]

上式把用户意图拆为两部分，中心轨迹表达期望走向，半径表达可偏离的预算。半径为零时约束最严，模型必须逐帧命中，半径增大时模型可在管内利用语音与视频先验补充抖动、韵律性摆动与唇部细节。首尾 2 帧半径固定为零，保证首帧像素身份明确且多段长视频首尾可衔接。控制视频把每条管画成随半径放大的圆盘并附带短拖尾，颜色按身体部位混合以区分归属，空令牌在推理时跳过以提速。下图展示了单点创作、控制视频渲染与变换器去噪的对应关系，可对照张量流向阅读。

[![原论文 Figure 3：Left: authoring a motion tube for a single point.](https://arxiv.org/html/2612.15258v1/architecture_relayout.png)](https://arxiv.org/html/2612.15258v1/architecture_relayout.png)

*论文图 3：单点运动管创作到控制视频编码与音频视频变换器去噪的完整链路示意（原论文 Figure 3）。*

图中左侧为三步创作，先选点再画轨迹最后定半径，右侧为模型侧的数据流。1 s 样本对应 24 帧画面，控制视频与目标视频同分辨率，经编码后每片段产生约 5,460 个目标令牌与等量控制令牌，其中稀疏控制仅保留约 3.1% 的非空控制令牌。首帧令牌与控制令牌均保持干净并免于损失计算，噪声潜变量 \(X_t\) 与时间步 \(t\) 及文本提示共同决定去噪方向，音频令牌 \(C_A\) 仅通过交叉注意力影响目标而不直连控制。这种渲染式注入让模型复用已有的空间时间对应能力，是仅用 48,000 个样本与 6,000 步训练即生效的原因之一。

### 从真实轨迹到运动管标注的有界贝塞尔拟合

训练需要偏离真值但偏离量已知的运动管，真实视频本身并不提供这种标注。方法从 CoTracker3 提取的原始点轨迹 \(p_i\) 出发，用分段三次贝塞尔曲线拟合出粗轨迹 \(\bar{p}_i\) 作为管中心，并以拟合残差的最大值作为半径 \(r_i\) 。粗轨迹只保留趋势而不复刻细节，残差恰好承载语音相关的快速抖动与韵律运动，模型在训练中被迫学会在管内恢复这些细节。

有界拟合的目标是在误差预算 \(\epsilon\) 内用最少的段数逼近原始轨迹。记可见帧集合为 \(\mathcal{V}_i\) ，候选曲线集合为分段贝塞尔曲线族，要求每段端点落在原始采样上且首尾精确重合，优化在满足最大偏差不超过预算的前提下最小化段数。稀疏人物点取 \(\epsilon = 64\) px，稠密轨迹取 \(\epsilon = 16\) px，背景锚点永不平滑以保留相机参考。

\[\lVert(\hat{x}_{i}^{f},\hat{y}_{i}^{f})-(x_{i}^{f},y_{i}^{f})\rVert_{2}\leq r_{i}^{f},\quad f=0,\dots,F-1.\]

该式说明在所有可见帧上，粗轨迹与真值的欧氏距离不得超过 \(\epsilon\) ，超出即需分段。若直接用高斯平滑加固定端点，宽核会偏向端点连线而偏离原趋势，大半径下跟随性明显受损。递归拟合分裂算法从整段开始，对每段用最小二乘求解中间控制点并在最差帧处分裂，直至满足预算，段数最小化的目标可写成带约束的优化问题。

\[\min_{\bar{p}_{i}\in\mathcal{B}}S_{i}\quad\text{s.t.}\quad\max_{f\in\mathcal{V}_{i}}\lVert p_{i}^{f}-\bar{p}_{i}^{f}\rVert_{2}\leq\epsilon.\]

该优化以段数 \(S_i\) 为目标，约束为最大偏差不超过 \(\epsilon\) ，构造上保证输出的粗轨迹满足有界性且保持粗糙。实际半径分布远小于预算，稀疏点中位 17.8 px，稠密轨迹中位 6.2 px，97.5% 分位分别低于 58.8 px 与 15.4 px，因此推理时 0 px 至 16 px 乃至应用中的 32 px 均落在训练覆盖内。下图对比了高斯平滑与本方法在相同半径下的包络，以及直线输入在不同半径下的生成自由度，可直观理解半径的作用。

[![原论文 Figure 2：(a) Coarse trajectories obtained with naive Gaussian smoothing (left) vs.](https://arxiv.org/html/2612.15258v1/figure2.png)](https://arxiv.org/html/2612.15258v1/figure2.png)

*论文图 2：高斯平滑与贝塞尔拟合的粗轨迹对比及不同半径下生成自由度示例（原论文 Figure 2）。*

左侧两组对比中，白色为跟踪真值，红色与绿色分别为两种方法的管中心与半径包络，高斯包络明显偏离走势而贝塞尔包络紧贴趋势。右侧三行显示同一条直线在 \(r = 0\) px、\(r = 8\) px 与 \(r = 16\) px 下的生成轨迹，半径为零时输出几乎重合直线，半径增大后白色生成轨迹出现语音相关的起伏但仍被限制在绿色管内。这种可视化印证了训练设计的意图，粗中心提供方向，半径提供发挥空间。

### 上下文条件编码与轻量微调及推理执行

架构侧把控制视频与首帧、噪声潜变量统一为令牌序列。控制视频经冻结的视频变分自编码器编码并切块，与首帧令牌 \(C_I\) 、噪声潜变量 \(X_t\) 沿序列维度拼接，共享三维旋转位置编码以保持空间时间对应。控制令牌在扩散步中保持干净并记时间步为 0，不计入损失，音频令牌 \(C_A\) 与控制令牌之间双向屏蔽注意力，防止语音污染轨迹表达。颜色按身体部位混合，离身轨迹画为灰色，拖尾亮度指示运动方向。

训练采用标准的流匹配目标，从干净潜变量 \(X_0\) 与高斯噪声 \(\varepsilon\) 插值得到 \(X_t\) ，模型预测速度场 \(\varepsilon - X_0\) 。每批中 70% 为稀疏控制，20% 为稠密控制，10% 无控制以支持对轨迹条件的无分类器引导，其中 30% 使用原始轨迹以保留零半径的精确含义，其余使用运动管。优化仅更新视频自注意力、文本交叉注意力与前馈层的秩 32 适配器，LTX-2.3 的音频模块全程冻结。

\[\mathcal{L}=\mathbb{E}_{X_{0},\varepsilon,t}\big[\lVert v_{\theta}(X_{t},t,C)-(\varepsilon-X_{0})\rVert_{2}^{2}\big].\]

该损失对所有时刻与噪声取期望，条件集合 \(C\) 包含首帧、音频与运动管。首帧以干净潜变量形式输入且不计损失，控制令牌同样不计损失，梯度只驱动目标潜变量的去噪方向。由于运动管以渲染视频而非新通道进入，模型复用已有的对应能力，仅用 48,000 个样本、批量 8、AdamW 学习率 0.0002、4 × H100 上 6,000 步即可完成，LTX-2.3 约 20 h，Wan 5B 约 36 h。

推理沿用官方音频到视频采样器，LTX-2.3 用 30 步，Wan 5B 用 50 步，控制引导权重均为 3 ，并对预测做逐潜帧重缩放以避免渐暗。空令牌跳过使稀疏控制仅保留约 3.1% 令牌，在 NVIDIA A40 上单片段中位耗时从 487 s 降至 282 s，加速约 1.73× ，姿态与稠密控制分别加速约 1.68× 与 1.24× ，且跟随性与质量基本不变。长视频以 113 帧窗口首尾衔接，每窗首尾 8 帧固定精确以保证连续。

### Speak and Steer Bench 上的跟随性与自然度评测

评测在 Speak and Steer Bench 的 100 个单人说话片段上进行，半身与全身各 50 个，片段选自 OpenHumanVid 与 OmniHuman 的未见样本并经唇音同步筛选。每片段在 24 fps 下评测 113 帧约 4.7 s，任务分 5 级共 11 项，0 级为稠密、稀疏与姿态重建，1 级至 4 级为编辑、振荡、匀速与移动后停留的平移与转头反事实指令。跟随性以端点误差与对角线 1% 及 5% 内的准确率为准，视觉质量以 FID 与 FVD 衡量，唇音同步以 Sync-C 与 Sync-D 衡量，所有基线接收相同轨迹，稠密重建中 ATI 因质量原因仅接收 40 条而其余接收 200 条。

| Method | EPE ↓ | ACC ↑ @0.01 | FVD ↓ | FID ↓ | Sync-C ↑ | Sync-D ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| ATI | 8.6 | 0.754 | 187.1 | 32.7 | – | – |
| FlexTraj | 7.0 | 0.796 | 156.5 | 34.2 | – | – |
| Wan-Move | 9.9 | 0.690 | 148.2 | 30.5 | – | – |
| GWTT | 6.4 | 0.838 | 167.4 | 27.1 | – | – |
| AVControl | 8.6 | 0.736 | 160.7 | 34.6 | – | – |
| Ours (LTX) | 5.8 | 0.837 | 138.8 | 29.0 | – | – |
| Ours (Wan) | 5.7 | 0.849 | 180.8 | 32.6 | – | – |
| AVControl | 8.7 | 0.728 | 140.4 | 32.3 | 4.853 | 9.075 |
| Ours (LTX) | 5.7 | 0.836 | 126.1 | 27.5 | 4.764 | 9.124 |

精简子表呈现了重建均值中的代表性行。在无音频与有音频两组中，本方法 LTX 变体与 Wan 变体在端点误差上均低于所展示的基线，例如无音频下 Ours (LTX) 为 5.8 px，GWTT 为 6.4 px，有音频下 Ours (LTX) 为 5.7 px 而 AVControl 为 8.7 px。视觉分布距离上 Ours (LTX) 有音频组 FVD 为 126.1 ，低于所展示的同组基线，但 FID 最优仍为 GWTT 的 27.1 ，唇音同步上 AVControl 的 Sync-C 略高，说明重建阶段各指标并非由单一模型包揽。下表进一步汇总 8 项反事实任务的均值，是检验错位下权衡的核心。

| Method | r | EPE ↓ | FVD ↓ | FID ↓ | Sync-C ↑ | Sync-D ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| ATI | – | 6.3 | 338.0 | 51.9 | – | – |
| FlexTraj | – | 10.7 | 256.4 | 46.0 | – | – |
| Wan-Move | – | 10.2 | 270.0 | 47.3 | – | – |
| GWTT | – | 4.9 | 374.0 | 48.1 | – | – |
| AVControl | – | 23.9 | 272.7 | 48.0 | – | – |
| Ours (LTX) | 0 | 2.5 | 350.1 | 49.2 | – | – |
|  | 8 | 4.1 | 285.8 | 47.6 | – | – |
|  | 16 | 6.8 | 279.2 | 47.2 | – | – |
| Ours (Wan) | 0 | 2.3 | 389.0 | 52.2 | – | – |
|  | 8 | 4.2 | 340.3 | 50.5 | – | – |
|  | 16 | 5.8 | 328.8 | 49.6 | – | – |
| AVControl | – | 34.2 | 210.3 | 42.0 | 4.819 | 9.125 |
| Ours (LTX) | 0 | 3.2 | 283.0 | 45.8 | 4.313 | 9.844 |
|  | 8 | 5.3 | 239.1 | 43.1 | 4.915 | 9.098 |
|  | 16 | 8.2 | 232.5 | 42.3 | 4.814 | 9.132 |

反事实均值显示了错位带来的分化。无音频下 Ours (Wan) 在 \(r = 0\) px 时端点误差为 2.3 px，Ours (LTX) 为 2.5 px，均低于所展示的 GWTT 的 4.9 px 与 AVControl 的 23.9 px，有音频下 Ours (LTX) 在 \(r = 0\) px 时为 3.2 px，远低于 AVControl 的 34.2 px，证实语音加入后基线的跟随性崩塌而本方法保持稳定。增大半径时端点误差上升而 FVD 与 FID 下降，例如有音频 Ours (LTX) 从 \(r = 0\) px 的 283.0 降至 \(r = 16\) px 的 232.5 ，ACC@0.05 仍保持在 0.986 附近，体现了用少量跟随换取自然度的设计意图。但 FVD 与 FID 在平移任务中会奖励忽略控制，附录以等量跟随与忽略帧的对照证实跟随帧的 FID 高出约 11.6 至 13.6 ，因此分布距离只能在跟随相近的模型间比较。下图先说明任务的时间曲线设计以便理解上述均值的来源。

[![原论文 Figure 5：SSB tasks. The 11 trajectory-input tasks (T1–T11), grouped into five levels: Reconstruction…](https://arxiv.org/html/2612.15258v1/benchmark_v4p1_levels.svg)](https://arxiv.org/html/2612.15258v1/benchmark_v4p1_levels.svg)

*论文图 5：说话与操控基准中重建与四类反事实平移旋转任务的时间曲线设计（原论文 Figure 5）。*

任务图左侧为重建用的稠密、稀疏与姿态输入，中部与右侧为 4 级反事实的时间模板，蓝色为平移的位置指令，红色为转头的偏航角指令，虚线为原始动作。上排平移按人体框高度归一化幅度，下排转头用拟合头网格的 10 个可见顶点驱动并处理遮挡，每项反事实还配 4 个背景锚点。这种设计使 8 项反事实任务覆盖渐变编辑到匀速再到保持的不同动态，便于观察半径的连续作用。人工评测进一步检验了半径放宽后补充的次级运动是否自然，下图为成对比较结果。

[![原论文 Figure 6：Top: which video follows the control better.](https://arxiv.org/html/2612.15258v1/user_study_raw_nosub.svg)](https://arxiv.org/html/2612.15258v1/user_study_raw_nosub.svg)

*论文图 6：人工评测中控制跟随与自然度偏好的成对比较统计与显著性标记（原论文 Figure 6）。*

评测共 27 位评分者完成 540 对比较，每对并排呈现本方法 \(r = 8\) px 与一个基线。与 GWTT 相比，评分者在控制跟随上未区分出显著差异，自然度上 95% 选择本方法，与 FlexTraj 相比两问均偏向本方法，自然度达 84% ，与 AVControl 相比跟随性偏向本方法而自然度总体持平。细查发现 AVControl 仅在 25% 的视频中真正跟随控制，在双方均跟随的 44 对中本方法自然度获 70% 偏好，95% 置信区间为 56% 至 82% 。未胜出项同样明确，重建 FID 与部分唇音同步指标仍由基线领先，公平 2 s 窗口复核结论不变，说明优势集中在错位下的跟随与自然兼得而非所有指标通吃。

### 偏离训练与半径告知的消融归因

消融在 8 项反事实任务均值上检验训练设计的必要性。比较包含去掉曲线拟合、去掉半径告知、把贝塞尔换成高斯平滑以及去掉令牌跳过四组，其中前两组因训练时无半径概念只评估一次。评价仍沿用端点误差、准确率、分布距离与唇音同步，重点看偏离训练带来的质量收益与半径告知带来的跟随保持。

下表分别列出 \(r = 0\) px 与 \(r = 16\) px 下的消融均值，可对照半径放宽前后的变化阅读，表中端点误差单位为 px，准确率为小数，分布距离与唇音同步量为无量纲数值。

| Method | r | EPE ↓ | FVD ↓ | FID ↓ | Sync-C ↑ | Sync-D ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Ours | 0 | 3.2 | 283.0 | 45.8 | 4.313 | 9.844 |
| w/o curve fitting | – | 2.9 | 333.2 | 47.1 | 3.078 | 11.266 |
| w/o radius | – | 9.5 | 248.2 | 44.0 | 4.609 | 9.367 |
| w/o Bézier (Gaussian) | 0 | 6.7 | 292.1 | 44.9 | 3.891 | 10.336 |
| w/o token skipping | 0 | 4.6 | 284.6 | 46.3 | 3.966 | 10.240 |
| Ours | 16 | 8.2 | 232.5 | 42.3 | 4.814 | 9.132 |
| w/o Bézier (Gaussian) | 16 | 14.6 | 237.1 | 41.8 | 4.824 | 9.181 |
| w/o token skipping | 16 | 8.0 | 242.2 | 43.5 | 4.690 | 9.250 |

结果显示偏离与半径分工明确。去掉曲线拟合后 \(r = 0\) px 端点误差为 2.9 px，与完整模型的 3.2 px 相近，但 FVD 从 283.0 升至 333.2 ，Sync-C 从 4.313 降至 3.078 ，说明未见过反事实输入时质量与同步受损。去掉半径后 FVD 为 248.2 ，FID 为 44.0 ，Sync-C 为 4.609 ，Sync-D 为 9.367 ，优于完整模型在 \(r = 0\) px 时的 283.0 、45.8 、4.313 、9.844 ，但端点误差升至 9.5 px，ACC@0.01 从 0.910 降至 0.761 ，ACC@0.05 从 0.992 降至 0.965 ，说明无半径的偏离训练以丢失跟随为代价。把贝塞尔换成高斯后 \(r = 0\) px 误差为 6.7 px，\(r = 16\) px 误差达 14.6 px，证实高斯的弦偏置在大半径下损害跟随。

令牌跳过的影响很小，\(r = 0\) px 时端点误差 4.6 px 对 3.2 px，\(r = 16\) px 时 8.0 px 对 8.2 px，分布距离与同步均接近，证实推理加速不损伤性能。原文完整 Table S3（本精简表未列出）显示颜色蒙皮在 \(r = 0\) px 时跟随不变而质量提升，在 \(r = 16\) px 时偏离略增但质量与同步更优，说明身体部位着色有助于模型区分归属而不改变半径的基本权衡。

### 应用覆盖、假设边界与复现核对

同一模型通过调节密度与半径覆盖六类应用。紧半径复现点轨迹的精确控制，用于场景重分块、新视角合成与局部编辑，松半径容忍粗略或错位输入，用于锚定重配音、手势风格与表演重定向。重分块以相似变换重排关节点并以 8 px 吸收跟踪噪声，新视角以 196 个网格顶点驱动虚拟相机环绕，局部编辑移动少数手柄顶点并清空周围 15 至 54 个邻点，模型在语音引导下补全过渡。

下表汇总各应用对输入条件的依赖，勾选表示支持，括号勾选表示有限支持，可对照紧松半径的分工阅读。

| Application | Speech | Pose + Face | Pose + Speech | Track | Ours |
| --- | --- | --- | --- | --- | --- |
| Scene re-blocking | – | (✓) | (✓) | ✓ | ✓ |
| Novel view synthesis | – | (✓) | (✓) | ✓ | ✓ |
| Localized editing | – | – | – | ✓ | ✓ |
| Anchored redubbing | (✓) | – | ✓ | – | ✓ |
| Gesture style control | – | – | – | – | ✓ |
| Performance retargeting | – | ✓ | (✓) | (✓) | ✓ |

表中仅本方法在六行均获支持，手势风格与锚定重配音是其独有优势，重配音以 16 px 重演上脸而空出下唇跟随新语音，手势以 32 px 约束手部区域而臂膀与面部跟随语音，重定向以 8 px 至 16 px 吸收脸型差异并驱动非人类角色。局限同样清晰，运动管只能驱动首帧可见像素，长视频以 4.7 s 分块衔接时若块尾被遮挡易漂移，遮挡管的运动因训练只跟踪可见点而无法学习，半径沿管恒定且密度与半径的交互仍待探索。非语音的站立与攀岩示例显示大半径能补充符合物理的细节，但仍属初步验证。

复现核对需区分三件事，训练数据为 OpenHumanVid 单人片段加 10% Kinetics-700 动态补充，计算为 4 × H100 上 20 h 至 36 h，优化器为无权重衰减的 AdamW，推理在单卡完成，附录详列过滤、增强与采样细节。作者资源中演示页当前可用，可对照重分块与重定向视频观察跟随与自然度的实际表现，代码与权重原文未披露公开状态，复现应以文中超参与基准设置为准。选型上，若需精确执行宜用 0 px 至 8 px，若需兼容错位或补充语音细节宜用 8 px 至 16 px，手势风格可放宽至 32 px，并始终以端点误差与人工试听共同验收。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：832 × 448 分辨率，24 fps 采样，LTX-2.3 变体 113 帧约 4.7 s，Wan 5B 变体 121 帧约 5.0 s，控制视频与目标同尺寸渲染，稀疏误差预算 64 px，稠密误差预算 16 px，评测常用半径 0 px 至 16 px，应用放宽至 32 px
- **训练与评测数据**：OpenHumanVid 单人说话窗口为主加 10% Kinetics-700 运动补充，训练抽样 48,000 个窗口，评测用 Speak and Steer Bench 的 100 个未见片段，半身与全身各 50 个
- **算力与训练耗时**：4 × H100 训练，LTX-2.3 约 20 h，Wan 5B 约 36 h，推理测速用单张 NVIDIA A40，批量 8，精度 bf16
- **核心超参数与配置**：AdamW 无权重衰减，学习率 0.0002，批量 8，共 6,000 步，LoRA 秩 32 ，缩放 32 ，控制引导权重 3 ，采样步数 30 与 50 ，稀疏 70% ，稠密 20% ，无控制 10%
- **推理速度与部署开销**：稀疏控制单片段约 282 s，加速约 1.73×，姿态约 290 s，加速约 1.68×，稠密约 396 s，加速约 1.24×，每片段目标令牌 5,460 个，稀疏仅保留约 3.1% 控制令牌
- **开源产物与协议状态**：演示页当前可用，可观看 252 个应用视频，代码与权重原文未披露公开状态，复现以文中设置与基准脚本为准
- **附录与补充材料要点**：附录给出半径分布直方图与令牌跳过测速，颜色蒙皮与数据过滤细节，控制采样与公平窗口对照，跟随与忽略帧的分布距离对照，应用实现与主观评测协议

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.15258v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：反事实聚合 r=0 时端点误差 3.2px 远低于同基座 AVControl 的 34.2px，ACC@0.05 达 0.992 显著领先且重建 EPE 亦占优。

- 核心优势：提出带半径管约束的形式化定义与有界误差分段三次 Bézier 合成策略，配合冻结音频模块的 LoRA 适配与双向注意力掩码设计完整。

- 核心优势：半径放宽呈现跟随换自然度的可控权衡，r=8px 时 Sync-C 达 4.915 超过 AVControl 的 4.819 且消融验证 Bézier 与半径因果作用。

- 主要短板：反事实 r=0 时 FVD 为 283.0 差于 AVControl 的 210.3，Sync-C 为 4.313 低于 4.819，重建 Sync-C4.764 亦低于 4.853，并非全指标最优。

- 主要短板：仅能驱动首帧可见像素，长视频分块串接在遮挡结尾可能漂移，遮挡管被排除且可变半径与密度交互尚未探索。

- 主要短板：FID 与 FVD 在平移任务中奖励忽略控制，跟随反而使 FID 高约 11 以上、FVD 高约 49 以上，跨跟随水平质量比较受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
