---
title: "CMA-OT: Hierarchical Expert Supervision for Dance-to-Music Generation"
date: 2026-12-14
draft: false
description: "针对稀疏舞蹈线索与稠密音乐语义之间的落差，CMA-OT 用冻结音乐专家的三层表示监督扩散变换器的浅中深层，并以由粗到细的课程与尺度感知最优传输实现稳定对齐，在两套数据集上取得节奏、美学与分布距离的全面收益。"
tags: ["知识蒸馏", "流匹配", "音乐生成", "视频到声音生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "稀疏舞蹈如何借助分层音乐专家写出连贯音乐"
paper_digest_original_title: "CMA-OT: Hierarchical Expert Supervision for Dance-to-Music Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835937"
paper_digest_workbench_source_sha256: "d86cb273f00abb49b5a689b2bc1b7b385ea5bed8dffe5a62b5176fd8cab1c69a"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835937"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2609.13118v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频到声音生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对稀疏舞蹈线索与稠密音乐语义之间的落差，CMA-OT 用冻结音乐专家的三层表示监督扩散变换器的浅中深层，并以由粗到细的课程与尺度感知最优传输实现稳定对齐，在两套数据集上取得节奏、美学与分布距离的全面收益。"
paper_digest_reader_sections: [{"heading":"稀疏舞蹈线索为何难以支撑稠密音乐写作","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CMA-OT 如何组织舞蹈条件与分层专家监督","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"课程权重、尺度感知传输与一秒张量的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两套数据集上的节奏、美学与分布距离表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"课程调度与对齐方式的增量从何而来","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["HKUST(GZ)","Tencent"],"name":"Jinting Wang"},{"affiliations":["Tencent"],"name":"Chenxing Li"},{"affiliations":["Tencent"],"name":"Dong Yu"},{"affiliations":["HKUST(GZ)"],"name":"Li Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"2a8450aaaca3a0548cc472cdf76b3ad1323d3c2a409cc78e36bf0bb6da1ebce1","url":"/audio-research-portal/client/papers/2026-12-14/conference-952f62213a705a123cda1973/citation.bib"},"citation.json":{"sha256":"09fc6fb14783d67ef50dc7fbd5e87c60277e5abe92c4e0e1adfdff0718713cb5","url":"/audio-research-portal/client/papers/2026-12-14/conference-952f62213a705a123cda1973/citation.json"},"citation.ris":{"sha256":"00c59f7069d75c647cf72280eec013c4a8da3a5aaf4fb2f990fd6358a5d41001","url":"/audio-research-portal/client/papers/2026-12-14/conference-952f62213a705a123cda1973/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cf6f6c55fbf9f3e361b5c545ea36e8500ed8fedc0b2c92c7d1a9ef3cb9628725","url":"/audio-research-portal/client/papers/2026-12-14/conference-952f62213a705a123cda1973/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835937"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835937"
paper_digest_conference_doi: "10.1145/3767308.3835937"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835937"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2609.13118v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "17ada564f5314b3c106dd64cded0f55d2fe4797208531cdccab8d76163630fca"
paper_digest_api_reader_plan_sha256: "490fbe7a02f2fa51cdc5ad8255d6c9cd74ff4a543ef2ebe0e6b2a712ae3c3791"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "17faacb774832f5f36e87962f3fa878f3afb8c7367eeba74f6739edc745ad11f"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dcd038f6b06168fdfcbb528a808f7f28ea5c712305193838ec6e7437cfba4584"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e42eb0195a1111bbd2ffe7eca01dd4ed8db86d7f8b6debbe2bfadd7e2021614d"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "39e67d1fe12c415a28c2c66c55e1f624f09fffe193bca294a018cb4495f92429"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "63465335e043df0c829a4c97f74f59150f9b8760eeec82dcd1f53d61d10b7f58"
paper_digest_publication_view_derivation_sha256: "5283bbd7304875d51d2637514675be3106965993cf7c25466b8e49d96dc5da19"
paper_digest_publication_view_article_sha256: "a61ab8538b5f2a622c3b1a4300fd14d894c5533b9910fdc2937947b025c8fe85"
---

# 📄 稀疏舞蹈如何借助分层音乐专家写出连贯音乐

> 英文题目：*CMA-OT: Hierarchical Expert Supervision for Dance-to-Music Generation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835937`
> DOI：`10.1145/3767308.3835937`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835937) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.13118v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 1.5/10 | 可复现 6.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jinting Wang：HKUST(GZ)；Tencent
- Chenxing Li：Tencent
- Dong Yu：Tencent
- Li Liu：HKUST(GZ)

## 📌 核心摘要

**问题与瓶颈：** 舞蹈到音乐生成以舞蹈视频为输入合成节奏与风格对齐的音乐音频，输入仅含稀疏节奏风格线索，输出却需稠密曲式配器与表情动态。现有主流路线依赖姿态或运动编码器提取稀疏线索且只监督最终音频输出，未对生成器隐特征施加音乐结构约束，因而难以弥合稀疏舞蹈线索与稠密作曲信息之间的语义鸿沟。由此导致表征学习不充分，常表现为音乐性不足与结构松散，尤其在时序对齐与风格一致性上退化明显。

**核心思路与方法架构：** 核心直觉是以外部多尺度音乐专家为生成器隐特征提供分层监督，再以课程由粗到细传授并以尺度感知最优传输处理时序错位。沿一条 5 秒 44.1 kHz 单声道音乐对应的舞蹈样本看，预训练 I3D 视觉编码器提取全局风格特征而节奏编码器从 DWpose 骨骼提取细粒度时序动态，二者共同条件化基于流匹配的 12 层 Diffusion Transformer 生成器。生成器输出经预训练变分自编码器压缩的 64 维音乐隐变量，同期冻结的 Jukebox VQ-VAE 编码器提供顶层全局风格、中层旋律和声与底层节奏细节三级连续表示。经投影头与 DiT 浅中深层对应对齐后，余弦距离衡量特征差异而均方误差约束成对结构，自适应因子按尺度动态权衡二者，课程权重经余弦退火先激活顶层再逐步过渡到中层与底层，推理时不再使用专家分支。

**关键实验与核心代价：** 在 AIST++ 数据集标准划分评测下，CMA-OT 在节奏对齐指标 F1 上为 99.12，高于最强可比基线 MotionComposer 的 96.45；同一 AIST++ 评测下音乐质量指标 FADp（Fréchet Audio Distance，越低越好 ↓）为 12.50，低于 MotionComposer 的 27.52。在 TikTok 数据集标准划分评测下，CMA-OT 的 F1 为 92.41，同样高于 MotionComposer 的 89.50，显示跨棚拍与短视频场景的一致优势。主导消融显示课程是关键，AIST++ 上 Base 模型的 FADp 为 21.12，加入课程引导多尺度对齐后降至 13.36，而无课程同时激活多尺度则因跨尺度梯度冲突退化并伴随训练不稳。代价方面训练为 200 轮批量 4，推理用 32 步 Euler 常微分方程求解器且分类器无关引导系数为 4，推理时不再加载专家分支，正文未披露延迟吞吐实测，美学分采用 Meta Audiobox-aesthetics 神经代理指标而非人工平均意见分。

**适用边界与深读导览：** 结论成立前提是 5 秒片段、44.1 kHz 单声道、依赖 I3D 与姿态提取质量的棚拍或短视频舞蹈，未覆盖长曲式编排、实时交互与跨舞种泛化等失效与部署场景。值得深读的是课程权重如何隔离尺度间梯度冲突，以及尺度感知因子如何在语义余弦距离与结构均方误差之间动态取舍从而在软对应下保持时序一致性。

## 🔗 开源与复现资源

- 演示资源：<https://beria-moon.github.io/CMA-OT/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 稀疏舞蹈线索为何难以支撑稠密音乐写作

#### 稀疏输入与稠密输出的信息落差

舞蹈到音乐生成要求从舞蹈视频合成节奏与风格一致的音乐，输入仅有稀疏舞蹈线索，例如节奏点与整体风格，输出却需要稠密音乐信息，包括宏观风格结构、中观旋律和声进行以及微观节奏音色细节。这一落差是全文的起点，模型既要跟随身体动作的时间起伏，又要写出结构完整、配器合理且富有表现力的音乐，难度远高于单纯的节拍检测。

#### 旧范式同时承担对齐与作曲的代价

为了看清旧范式与新范式的差异，可以先对照两条监督路径的示意图。上方常规路径只用最终音频重建损失，下方新路径额外引入分层专家监督。该示意图把稀疏线索、生成器与稠密音乐之间的关系画得很直观，断裂箭头与表情符号区分成败，虚实箭头区分损失类型，为理解语义鸿沟提供了入口。

[![原论文 Figure 1：Comparison of D2M paradigms. (a) Conventional D2M methods rely solely on sparse dance cues and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5af2f2b3ad27/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5af2f2b3ad27/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：常规最终音频监督与分层专家监督的范式对比，稀疏线索与稠密音乐之间的鸿沟与弥补路径（原论文 Figure 1）。*

上方面板展示常规舞蹈到音乐模型，舞蹈视频帧指向音乐生成器，生成器内三个粉色方块输出黑色音符序列，与下方五线谱稠密音乐之间用蓝色双向箭头比较。中间红色断裂双向箭头连接左侧稀疏线索条形图标与右侧稠密音乐，旁边配有红色不满表情与拇指向下手势，表示仅靠稀疏线索难以学到可用表示。下方面板展示本文方法，生成器方块呈橙色渐变并配绿色拇指向上手势，绿色实心双向箭头叠加手臂图案，底部黄色专家盒以一层一块、三块与五块的金字塔表示由粗到细的知识，粉色虚线箭头把表示损失送回生成器各层。

常规路线多依赖动作编码器提取全局运动语义，或依赖姿态节奏线索，再以重建目标优化生成器。这种做法迫使同一模型同时解决节奏对齐与音乐作曲两件难事，又受限于高质量舞蹈与音乐配对数据的稀缺。AIST++ 仅有 1,020 个视频，TikTok 仅有 445 个视频，在数据量有限时只监督最终波形，模型难以形成可泛化的音乐表示，生成结果常在和声、织体与长程结构上显得单薄。

### CMA-OT 如何组织舞蹈条件与分层专家监督

#### 舞蹈做指挥与专家做作曲顾问的分工

本文把舞蹈视频看作指挥，把预训练多尺度音乐专家看作作曲顾问。视觉语义编码器从视频帧提取全局风格特征 \(Z_{v}\) ，其形状为时间步 \(T_{v}\) 乘特征维 \(D_{v}\) ，节奏编码器从二维姿态骨架提取细粒度时间动态 \(Z_{r}\) ，其形状为时间步 \(T_{r}\) 乘特征维 \(D_{r}\) 。二者共同作为条件，引导基于流匹配的变换器生成器，使生成在节奏上跟随舞蹈，在内容上接受专家约束。

#### 总览示意图的阅读引导

下面的总览图把输入、生成器、专家与损失放在一张画布上，左侧为视频、姿态与训练用音乐，中部为生成器与专家，右侧为课程学习与对齐代价的求和。建议先沿黑色主干箭头看数据流向，再看黄色大箭头表示的知识蒸馏方向，最后看右侧灰色箭头如何把课程权重与对齐代价汇入总目标，这样能一次看清条件与监督的汇合点。

[![原论文 Figure 2：Overview of CMA-OT. It is a novel paradigm-driven hierarchical supervision framework for D2M.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1c2cf8f789af/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1c2cf8f789af/figure-2.png)

*论文图 2：舞蹈条件、音乐生成器与多尺度专家监督的总体流程，三阶段课程与融合距离共同约束表示（原论文 Figure 2）。*

该示意图左侧灰色列自上而下为视频帧、姿态骨架与音乐谱面，\(Z_{v}\) 与 \(Z_{r}\) 一路向上进入输入嵌入，一路向下进入多尺度音乐专家。中部粉色生成器包含输入嵌入与多个变换器块，浅层引出 \(h_{bot}\) ，中层引出 \(h_{mid}\) ，深层引出 \(h_{top}\) ，三者各经两层感知机投影为 \(\tilde{h}_{bot}\) 、\(\tilde{h}_{mid}\) 与 \(\tilde{h}_{top}\) 。底部黄色专家自左向右为底层、中间层与顶层，分别输出 \(Z_{bot}\) 、\(Z_{mid}\) 与 \(Z_{top}\) ，黄色大箭头表示由粗到细的知识流向。右侧上部为 \(L_{CFM}\) 与 \(L_{CMA}\) 相加并指向音符与舞者剪影，中部为三阶段课程加权，下部为语义相似与结构相似共同决定每一尺度的对齐损失。

训练时间的前向过程学习从高斯噪声到音乐隐变量的速度场，目标是让预测速度接近起点与终点之差，推理时间的反向采样则从噪声出发，用 32 步 Euler 常微分方程求解器沿已学速度场积分得到隐变量，再经变分自编码器解码为波形。训练时专家分支参与表示约束，推理时专家分支不再使用，生成器仅以舞蹈特征为条件，因此相对基线扩散模型不增加额外计算。融合在这里指特征级条件拼接与表示损失联合优化，并非从曲库中检索现成片段，检索式基线的做法与本文的蒸馏式做法需要严格区分。

### 课程权重、尺度感知传输与一秒张量的分工

#### 一秒音频信号的端到端张量流

取 1 秒输入为例，44.1 kHz 采样对应 44,100 个采样点，经 DiffRhythm 变分自编码器以 2,048 倍压缩，得到约 21 至 22 帧、每帧 64 维的隐序列，5 秒训练片段则对应约 107 帧。舞蹈侧的风格与节奏条件维度原文未披露，生成器侧为 12 层变换器，每层隐状态为 764 维。浅层第 2 层输出 \(h_{bot}\) 对齐底层节奏纹理，中层第 6 层输出 \(h_{mid}\) 对齐中间层旋律和声，深层第 10 层输出 \(h_{top}\) 对齐顶层风格类型，三者经各自两层带非线性激活的投影头映射到可比语义空间，再与专家连续嵌入计算对齐损失，最终在去噪末端最接近干净数据处施加约束。

#### 三阶段课程权重的阅读引导

下面的曲线图横轴为训练轮次，纵轴为课程权重，3 条曲线分别代表粗层级、中层级与细层级，背景三色区分三个阶段。建议先看蓝色粗层级如何长期占据主导，再看绿色中层级何时爬升并持平，最后看红色细层级何时从零启动并反超，这样能理解由粗到细、平滑过渡的设计意图。

[![原论文 Figure 3：Curriculum Weights Visualization.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a8985e8afba1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a8985e8afba1/figure-3.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：三阶段余弦课程权重随训练轮次的演化，粗层级先行、中层级跟进、细层级最后主导（原论文 Figure 3）。*

该曲线图中蓝色粗层级从 1.0 出发并保持至约 30 轮次，随后呈 S 形降至 0.4 并持平至 100 轮次，再降至 0.2 并保持至 200 轮次。绿色中层级在 30 轮次前为零，随后爬升至 0.6 并持平至 100 轮次，再降至 0.3 并保持。红色细层级在 100 轮次前为零，随后爬升至 0.5 并保持。附录进一步给出固定权重取 0.5、0.3 与 0.2 ，硬切换在 30 与 100 轮次处 abrupt 跳变，线性方案在过渡带内直线插值，而余弦方案在边界处导数连续，因此优化冲击最小。尺度感知融合距离在每一尺度内同时考虑特征相似与关系结构相似，自适应系数 \(\alpha_{k}\) 随当前传输计划下的语义代价与结构代价之比经对数与 S 形函数计算，语义误差大时偏向语义，结构失配大时偏向结构。

#### 层级对应热图的阅读引导

下面的热图横轴为变换器第 1 至第 12 层，纵轴为专家顶层、中间层与底层，格内数字为中心化近邻对齐数值，右侧色条由浅黄过渡到深红。建议先逐行找每行的最大值，再比较行间量级差异，最后核对所选对齐层是否落在各自峰值附近，这样能判断浅层对细节、深层对全局的映射是否成立。

[![原论文 Figure 8：Representation Similarity.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1c2cf8f789af/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1c2cf8f789af/figure-6.png)

*论文图 6：变换器各层与音乐专家三层之间的中心化近邻对齐热图，颜色越深表示语义越接近（原论文 Figure 8）。*

该热图中顶行数值从 0.022 渐增至第 10 层的 0.060 后回落至 0.049 ，整体量级最低。中间行从 0.082 增至第 7 层的 0.104 后缓慢回落，底层行从 0.090 增至第 3 层与第 4 层的 0.099 后递减至第 12 层的 0.074 。基于在 1,000 个干净样本上、于最终去噪步提取的分析，本文选择第 2 层对底层、第 6 层对中间层、第 10 层对顶层，使语义相近的表示在同一尺度相遇。冻结边界方面，音乐专家与变分自编码器为预训练组件，变换器主体与投影头参与更新，视觉语义编码器与节奏编码器是否冻结原文未披露，投影头为两层结构的作用是将含噪内部状态映射到干净音频语义空间，其输出直接决定对齐损失的去向与梯度回传路径。

### 两套数据集上的节奏、美学与分布距离表现

#### 评测协议与公平性前提

评测沿用前人标准划分与评测协议，在 AIST++ 的影棚干净背景与 TikTok 的短视频真实场景上分别检验。节奏侧用节拍覆盖率 BCS↑ 与节拍命中率 BHS↑ 及其调和 F1↑ ，分母不同，前者分母为生成音乐的总节拍数，后者分母为真实音乐的总节拍数，CSD↓ 与 HSD↓ 为跨样本标准差，反映稳定性而非单样本好坏。音乐质量用弗雷歇音频距离 FADp↓ 与 FADc↓ ，分别基于在大规模音频集上预训练的音频神经网络与语言音频对比模型提取特征，美学侧用元音频美学模型的四个维度，人工听测另设整体感知质量 OVL 与舞蹈相关性 REL ，二者为 1 分至 5 分的李克特量表。

#### 主表趋势与最强收益

在 AIST++ 上，CMA-OT 在 BCS↑ 取得 99.14 ，BHS↑ 取得 99.12 ，F1↑ 取得 99.12 ，CSD↓ 为 7.07 ，HSD↓ 为 7.56 ，内容欣赏 CE↑ 为 6.93 ，内容实用 CU↑ 为 7.49 ，制作复杂度 PC↑ 为 6.71 ，制作质量 PQ↑ 为 7.44 ，FADp↓ 为 12.50 ，FADc↓ 为 0.26 ，逐格核对同组同列全部可比行后均为最优。次优的动作作曲家方法在对应列为 95.84、95.09、96.45、7.89、16.09、6.87、7.46、6.49、7.33、27.52 与 0.49 ，差距在分布距离上最为显著。在更具挑战的 TikTok 上，CMA-OT 在 BCS↑ 取得 92.88 ，BHS↑ 取得 92.05 ，F1↑ 取得 92.41 ，FADp↓ 为 27.53 ，FADc↓ 为 0.38 ，同样逐格最优，但绝对分低于 AIST++ ，说明真实场景的节拍稳定性与音质仍更难。

#### 人工听测与神经代理的分工

人工听测邀请 40 名志愿者对 30 个 AIST++ 样本打分，CMA-OT 在 OVL 与 REL 上均高于舞蹈到音乐生成对抗网络、离散对比扩散、长时节奏视频配乐器、基于编码器的文本反演与动作作曲家方法，误差条显示其均值优势超出波动范围。神经代理方面，元音频美学分数与弗雷歇音频距离共同指向感知质量提升，但二者仍是模型预测而非人耳裁决，不能替代听测。原文未报告多次随机种子的方差与置信区间，也未给出听测的统计显著性检验，跨样本合并时按样本平均还是按听众平均原文未明确，解读均值时需保留这一不确定性。

#### 未胜出项与未评测范围

尽管全面占优，TikTok 上的 HSD↓ 仍为 16.27 ，CSD↓ 为 13.42 ，说明节拍偏差的离散程度依然明显，长尾失败样本并未消除。美学四维中制作复杂度与制作质量的绝对提升幅度小于分布距离的下降幅度，表明节奏对齐的改善快于音色与编曲丰富度的改善。未评测范围包括超过 5 秒的长曲结构连贯性、实时交互延迟、不同舞种与配器风格的泛化，以及显存与实时率等部署代价，这些缺失使最优结论仅限于所给划分与所列基线之内。

### 课程调度与对齐方式的增量从何而来

#### 消融设计与待隔离因素

消融围绕三件事展开，一是外部监督是否有用，二是多尺度是否需要课程引导，三是逐点余弦、标准传输与尺度感知融合距离孰优。基础模型为不带外部表示约束的条件流匹配模型，对照组分别接入语言音频对比模型、音乐理解模型与单尺度专家对齐，再比较无课程多尺度、余弦课程与融合距离课程的差异。这种设计能把知识来源、调度方式与距离形式的贡献分开，但多因素同变时只能报告联合差异，不能把同一增量重复归因。课程按前 30 轮次顶层主导、第三十至第一百轮次中层爬升、第一百轮次后底层主导的节奏推进，过渡带取 25 个训练轮次并用余弦插值，约束只在最终去噪步施加，此时内部表示最接近干净数据。

#### 课程调度对照与分布距离含义

课程调度对照在相同架构下比较 4 种权重方案的节奏命中与分布接近程度，方向为 BCS↑ 与 F1↑ 越高越好，CE↑ 越高越好，FADp↓ 越低越好。该对照固定专家来源与距离形式，只改变顶层、中间层与底层 3 路权重的演化方式，因此差异可归于调度本身。固定权重全程共存 3 路约束，硬切换分段独占且在第三十轮次与第一百轮次处突变，线性调度分段插值，余弦调度用余弦退火实现平滑过渡，逐步把监督重心从全局风格转向中层旋律再转向底层节奏。

| Method | BCS↑ | F1↑ | CE↑ | FADp↓ |
| --- | --- | --- | --- | --- |
| Fixed Weights | 99.05 | 99.02 | 6.78 | 13.01 |
| Hard Switch | 99.07 | 99.04 | 6.82 | 12.79 |
| Linear Schedule | 99.12 | 99.09 | 6.86 | 12.57 |
| Cosine Schedule (Ours) | 99.14 | 99.12 | 6.93 | 12.50 |

该表显示余弦调度在 BCS↑ 取得 99.14，在 F1↑ 取得 99.12，在 CE↑ 取得 6.93，在 FADp↓ 取得 12.50，四列均为最优。固定权重在对应列为 99.05、99.02、6.78 与 13.01，硬切换为 99.07、99.04、6.82 与 12.79，线性调度为 99.12、99.09、6.86 与 12.57。逐格核对可见余弦相对线性的增量虽小但方向一致，且在分布距离上优势更明显，说明平滑过渡主要改善生成分布而非仅改善节拍命中，硬切换的突然跳变与固定权重的全程共存都加剧了层级间梯度干扰。未报告方差与显著性是共同局限，百分点与相对百分比不可混用，跨量纲相减亦不可行。

#### 对齐方式对照与时间错位处理

对齐方式对照固定课程与专家来源，比较两种逐点余弦投影、标准最优传输与尺度感知融合距离，指标方向与上一对照一致。该对照考察距离形式在时间错位下的适应能力，逐点余弦要求严格时刻对应，标准最优传输允许分布级柔性对应但不保留内部拓扑，尺度感知融合距离同时约束语义对应与内部拓扑，并在不同尺度自适应加权。专家在干净音频域工作而生成器处理含噪隐状态，投影头把内部表示映射到可比语义空间后再计算距离。

| Method | BCS↑ | F1↑ | CE↑ | FADp↓ |
| --- | --- | --- | --- | --- |
| Linear+Cos | 98.83 | 98.79 | 6.68 | 13.69 |
| Time-Conv+Cos | 99.03 | 98.91 | 6.73 | 13.36 |
| Standard OT | 99.05 | 98.97 | 6.75 | 13.05 |
| Scale-FGW (Ours) | 99.14 | 99.12 | 6.93 | 12.50 |

该表显示尺度感知融合距离在 BCS↑ 取得 99.14，在 F1↑ 取得 99.12，在 CE↑ 取得 6.93，在 FADp↓ 取得 12.50，四列均为最优。线性加余弦在对应列为 98.83、98.79、6.68 与 13.69，时序卷积加余弦为 99.03、98.91、6.73 与 13.36，标准最优传输为 99.05、98.97、6.75 与 13.05。逐点匹配无法处理时间错位，标准传输建模分布级语义但不保留层级结构一致性，而融合距离同时约束语义对应与内部拓扑，并在不同尺度自适应加权，因此在细粒度节奏上收益最大。

### 假设边界、未验证条件与复现前提

#### 方法成立的隐含假设

方法假设舞蹈与音乐在训练集中严格配对，且专家三层能分别对应风格、旋律与节奏，变换器浅中深层天然具备由细节到全局的语义梯度，这一对应由 1,000 个音乐样本的相似性分析支撑，但是否跨舞种与跨配器成立原文未验证。专家为预训练音乐模型的量化编码器，输出 64 维连续嵌入并区分顶层全局风格、中间层旋律和声与底层节奏音色，训练只在最终去噪步施加表示约束，假设该时刻的内部状态最接近干净数据，若采样步数或噪声调度改变，最优约束时刻可能漂移。所有音频先重采样至 44.1 kHz 并转单声道，立体声空间感与高采样细节不在监督之内。

#### 未验证的部署与工程条件

原文未披露代码仓库与权重下载，仅演示页当前可用，因此无法确认是否可直接运行，复现需自行实现变换器、课程退火与融合距离求解。训练用 200 个训练轮次与批大小 4，优化器取自适应矩估计并固定一阶与二阶衰减，学习率取 \(1\times10^{-4}\)，但 GPU 型号、数量与整批耗时原文未披露，单条延迟、实时率与显存占用亦未披露。推理虽声称无额外专家开销，但 32 步欧拉求解器与引导尺度 4 本身即有固定成本，在移动端或直播场景的可行性仍属未知，长于 5 秒的结构连贯性同样未评测。解码依赖预训练变分自编码器，其压缩倍数与隐维度固定，更换解码器需重新标定。

#### 选型建议与试听指引

若追求节拍稳定与分布接近真实音乐，优先采用余弦课程加尺度感知融合距离的完整组合，并在第二层、第六层与第十层分别对齐底层、中间层与顶层，先建立全局组织再细化局部细节。若计算受限，可退化为单尺度底层对齐，其在单尺度对照中节奏收益最大，但需接受美学与分布距离的回落，不宜把多因素同变的联合增量归于单一改动。建议对照演示页试听基础模型与本文方法的同舞段生成，重点比较鼓点是否跟脚、乐句换气是否自然、音色是否发虚，不宜仅凭单一数值判定优劣。课程消融显示平滑退火优于固定权重与硬切换，距离消融显示融合距离优于逐点余弦与标准传输。

#### 可复现的规格卡与诚实边界

复现时应固定 5 秒片段长度、44.1 kHz 单声道输入、2,048 倍压缩与 64 维隐表示，变换器取 12 层解码器结构并固定隐维度与注意力头数，课程按前 30 轮次顶层主导、第三十至第一百轮次中层爬升、第一百轮次后底层主导的节奏推进，过渡带取 25 个训练轮次并用余弦插值。数值稳定常数取 \(1\times10^{-6}\)，引导尺度取 4，阈值比较符保留为 BCS↑ 与 FADp↓ 等形式，相等时的动作以原文为准，不按惯例补充缺失数值。所有结论仅在所给两套划分与所列对照内成立，超出部分需重新评测。

#### 训练约束与推理条件的对应关系

训练阶段同时优化流匹配生成损失与课程引导的多尺度对齐损失，前者学习从高斯噪声到音乐隐表示的条件速度场，后者只在最终去噪步对变换器内部表示施加约束，此时表示最接近干净数据并可与干净音频域的专家特征直接比较。投影头先把顶层、中间层与底层对应的深层、中间层与浅层表示映射到可比语义空间，再由尺度感知的融合距离建模语义与结构对应。推理阶段不再使用专家分支，仅以视觉风格特征与节奏特征为条件合成隐表示并经变分自编码器解码为波形，因此不增加专家侧计算开销。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练片段为 5 秒单声道音乐，重采样至 44.1 kHz ，生成器变分自编码器压缩倍数为 2,048 ，隐表示为 64 维、帧率约 21.5 Hz ，专家侧三层均为 64 维且码本为 2,048 条，推理采用 32 步求解器，实时率与前瞻延迟原文未披露
- **训练与评测数据**：AIST++ 包含 1,020 个舞蹈视频，覆盖 10 种舞蹈风格，均录制于专业影棚，TikTok 包含 445 个舞蹈视频，覆盖 85 首歌曲，均沿用前人标准划分与评测协议，每条训练样本含 5 秒音乐片段与对应二维骨架，骨架由 DWpose 按默认参数提取
- **算力与训练耗时**：原文未披露 GPU 型号与数量，训练共进行 200 个训练轮次，批大小为 4 ，整批耗时与单条耗时原文未披露，推理硬件原文未披露
- **核心超参数与配置**：优化器为 Adam ，其中一阶矩系数为 0.9 ，二阶矩系数为 0.95 ，学习率为 1×10^-4 ，课程分为三阶段并以余弦退火过渡，每段过渡为 25 个训练轮次，结构代价用均方误差，特征代价用余弦距离，数值稳定常数为 1×10^-6 ，变换器为 12 层、764 维、12 头，无分类器引导尺度为 4
- **推理速度与部署开销**：推理仅以舞蹈风格与节奏特征为条件，不使用专家分支，相对基线扩散模型无额外开销，采用 32 步 Euler 常微分方程求解器，单条延迟、吞吐、实时率与显存占用原文未披露
- **开源产物与协议状态**：原文给出演示页链接且当前可用，代码仓库、权重下载、数据划分脚本与运行说明原文未披露，无法确认是否可直接运行，方法实现基于 Hugging Face 变换器库与 DiffRhythm 变分自编码器的说法仅说明组件来源
- **附录与补充材料要点**：所给材料包含附录，说明 Jukebox 1B 歌词版编码器只用其变分自编码器部分，三层跳变分数为 0.125、0.5 与 0.5 ，给出固定权重、硬切换、线性与余弦四种课程公式与演化图，并以 1,000 个干净样本的中心化近邻对齐热图确定第 2 层对底层、第 6 层对中间层、第 10 层对顶层，另有 t-SNE 分布对比

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AIST++上 F1 达 99.12 超越 MotionComposer 的 96.45，FADp 降至 12.50 远低于 27.52，节奏与音乐质量提升显著且可核对。

- 核心优势：TikTok 上 F1 为 92.41 高于 89.50，FADp 为 27.53 低于 30.61，CE 与 PQ 亦居首，跨棚拍与短视频场景一致最优无落后列。

- 核心优势：直接消融中课程引导使 FADp 从 Base 的 21.12 降至 13.36，余弦课程 FADp12.50 优于线性 12.57，尺度 FGW 优于标准 OT 的 13.05，因果证据扎实。

- 主要短板：主观评测组织 40 名志愿者对 30 个 AIST++样本按 5 分制打分仅趋势图显示最高，未提供可核对均值方差与置信区间，美学依赖 Audiobox 神经代理而非真人盲测支撑感知主张。

- 主要短板：推理采用 32 步 Euler 求解器且不再加载专家分支，但正文未披露 RTF 延迟吞吐显存与硬件规格，实时部署价值仅属口头声称。

- 主要短板：正文称采用三种音频特征提取器但仅列出 PANNs 与 CLAP 两种对应 FADp 与 FADc，存在表文口径自相矛盾需以披露为准。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
