---
title: "Mamba-Enhanced Implicit Motion Learning for Audio-Driven Portrait Animation"
date: 2026-12-14
draft: false
description: "用两阶段解耦把运动预测与图像解码分开，第一阶段学深度分层偏差变形，第二阶段用曼巴全局局部音频条件扩散生成运动特征，在讲话头与手势任务上提升质量与同步并保持秒级推理耗时。"
tags: ["扩散模型", "状态空间模型", "语音驱动手势生成", "语音驱动人像视频生成"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "曼巴增强隐式运动学习如何实现音频驱动肖像动画"
paper_digest_original_title: "Mamba-Enhanced Implicit Motion Learning for Audio-Driven Portrait Animation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790736"
paper_digest_workbench_source_sha256: "6efa9c7f21913c9c8e389b7a373fc567db7ffd5aff9d86df23970fe08bdc1813"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11790736"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.03402v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "用两阶段解耦把运动预测与图像解码分开，第一阶段学深度分层偏差变形，第二阶段用曼巴全局局部音频条件扩散生成运动特征，在讲话头与手势任务上提升质量与同步并保持秒级推理耗时。"
paper_digest_reader_sections: [{"heading":"单张肖像加音频生成连贯视频为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段解耦与第一阶段基准模型学习流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"深度感知偏差与注意力掩码如何分工控制变形","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"曼巴全局局部音频编码与扩散运动特征生成","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"讲话头保真同步与手势多样性的主对比与耗时实测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"全局局部曼巴缺失与外观注意力缺失的退化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署条件与复现清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China"],"name":"Xuan Wei"},{"affiliations":["Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China"],"name":"Jiahui Chen"},{"affiliations":["Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China"],"name":"Kaiheng Li"},{"affiliations":["Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China"],"name":"Mingyu Shao"},{"affiliations":["Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China","National Institute for Data Science in Health and Medicine, Xiamen University, Xiamen, China","Institute of Artificial Intelligence, Xiamen University, Xiamen, China"],"name":"Qingqi Hong"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"c081fc27474e8817b4499b1e15eeb68f8df622edc1fbff9bcbf3f70290e9f3a1","url":"/audio-research-portal/client/papers/2026-12-14/conference-e5a3713c61dfc577a5effad1/citation.bib"},"citation.json":{"sha256":"d057d1cbbfa3d9e194bf2406a535bba8fd79f01426750e08546e6f13bf50840d","url":"/audio-research-portal/client/papers/2026-12-14/conference-e5a3713c61dfc577a5effad1/citation.json"},"citation.ris":{"sha256":"e9403a654f716e1b24eb45cdf5b505c35c789e4f587cf3e26baf20c3c665c4fd","url":"/audio-research-portal/client/papers/2026-12-14/conference-e5a3713c61dfc577a5effad1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"958c3939d15cbdcd36f84e835ef10454b2d50c71aa03291c02963150a222f64e","url":"/audio-research-portal/client/papers/2026-12-14/conference-e5a3713c61dfc577a5effad1/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790736"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11790736"
paper_digest_conference_doi: "10.1109/icme66108.2026.11790736"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11790736"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.03402v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b17b11eb8b5b2de7e27144b6421a4038d232b1a7d55a8600d19d7cd257b54491"
paper_digest_api_reader_plan_sha256: "ff112742df60a2a7d1e74c9c6bcc9883cffbd2d7a0f47c77b4572556735ccfcc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5beeeddf6806e7a6064dd00de932349b5359638b30a86b6b204b0ae00af5a487"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0de1089df40b3e6c602f876deda96f060fe7ec4216588c9beddf5a3a9560233c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a63f5736bd8d4a7f73e68773546046a5e4d4dfbadac90b48143b98ea291eabd9"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a56eb8d8dbc1ae9b63b71bf0aaa1f7ab785b28c85729ef0d191e3be6da758c9e"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 曼巴增强隐式运动学习如何实现音频驱动肖像动画

> 英文题目：*Mamba-Enhanced Implicit Motion Learning for Audio-Driven Portrait Animation*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11790736`
> DOI：`10.1109/icme66108.2026.11790736`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790736) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.03402v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.0/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xuan Wei：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Jiahui Chen：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Kaiheng Li：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Mingyu Shao：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Qingqi Hong：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China；National Institute for Data Science in Health and Medicine, Xiamen University, Xiamen, China；Institute of Artificial Intelligence, Xiamen University, Xiamen, China

## 📌 核心摘要

**问题与瓶颈：** 音频驱动肖像动画以单张静态源图像与语音音频为输入，输出时间连贯的人像运动视频，需要同时保持身份一致、唇动同步、头部姿态与手势自然。显式关键点与薄板样条等线性运动建模对大姿态与遮挡敏感，易产生抖动、鬼影与身份特征误迁移。现有路线把运动预测与渲染耦合或仅用单一音频条件，难以兼顾细粒度时序连续与长时风格一致。

**核心思路与方法架构：** 与最接近的运动解耦扩散基线相比，本文保留运动预测与渲染解耦的两阶段管线，但把显式关键点改为隐式偏差场，并以深度分层注意力与 Mamba 全局/局部音频条件增强时序建模。沿单条样本看，256×256 源图像与对应音频段先经图像编码器与运动编码器得到运动特征，再经偏差图像 Transformer (Deviation Image Transformer， DIT) 生成空间偏移偏差图，经潜运动偏差解码器 (Latent Motion Deviation Decoder， LMDD) 融合深度与外观后变形渲染为视频帧。隐式深度特征估计把特征沿深度轴展开为 Sd 层并以 Sigmoid 权重加权以区分位移尺度，外观提取器编码身份向量以减少误迁移，运动特征维度为 768×(N+1) 并重排为 8×8×12，每帧生成 λ 张偏差图，变形特征维度为 H×W×Sd×N。第一阶段从零训练基座，第二阶段用 Mamba 全局分支维持跨段风格一致、局部分支刻画段内动态，并以前 4 帧运动特征作弱监督条件，推理时由扩散模型直接从音频与源图像预测运动特征再交由预训练基座解码，是否流式与因果约束论文中未说明，音频采样率未提及。

**关键实验与核心代价：** 在 MEAD 谈话头任务同一划分下比较图像质量，Ours 的 FID (Fréchet Inception Distance，越低越好) 为 30.501，MCNet 为 33.141，前者低于后者。在同一划分下比较视频质量，Ours 的 FVD (Fréchet Video Distance，越低越好) 为 92.179，LivePortrait 为 102.980，前者低于后者。在同一划分下比较 PSNR (Peak Signal-to-Noise Ratio，越高越好)，Ours 为 34.661，MCNet 为 32.804，前者高于后者。在同一划分下比较 LSE-C (Lip Sync Error Confidence，越高越好)，Ours 为 2.672，MCNet 为 1.812，前者高于后者。作为例外，在同一划分下比较 Headpose (越低越好)，LivePortrait 为 1.348，Ours 为 1.465，前者低于后者。在 PATS 共语手势测试集同一设置下，Ours 的 FID 为 19.246，S2G-MDDiffusion 为 25.325，前者低于后者。同一设置下 Ours 的 FVD 为 54.456，S2G-MDDiffusion 为 109.424，TANGO 为 168.313，前者低于后两者。同一设置下 Ours 的 DIV (Diversity，越高越好) 为 7.159，S2G-MDDiffusion 为 6.280，前者高于后者。同一设置下前四列 Ours 的 Headpose 为 1.115，S2G-MDDiffusion 为 1.333，前者低于后者；PSNR 为 28.835 对 28.500，SSIM (Structural Similarity，越高越好) 为 0.905 对 0.894，LPIPS (越低越好) 为 0.027 对 0.040，均以前者更优。代价方面，去掉 DIT 中 Transformer 后 PATS 的 FVD 从 54.456 变为 153.641，明显回升。生成 1 秒 25 fps 视频的音频到视频耗时 Ours 为 1.515 s，AniPortrait 为 11.816 s，Hallo2 为 22.088 s，前者低于后两者，但图像到图像耗时 FOMM 在摘录中显示为 0.828 s，LivePortrait 为 1.127 s，均低于 Ours 的 1.322 s，且硬件型号、批量与测量协议论文中未提及，不作实测高效断言。全文仅用 LSE-C/LSE-D 等同步指标与图像视频客观指标，未提供人工主观 MOS (Mean Opinion Score，越高越好) 或用户研究。

**适用边界与深读导览：** 结论成立前提为 256×256 25 fps 的驱动视频加源肖像输入与所测 MEAD、自采 DiverseHeads 及 PATS 四人子集划分，未覆盖大幅姿态外推、长时漂移与实时部署的系统验证。在 DiverseHeads 上 Ours 的 FID 为 23.718，FVD 为 77.267，PSNR 为 29.213，SSIM 为 0.908，LSE-D 为 9.248，LSE-C 为 2.777，均优于所列基线，仅 Headpose 上 LivePortrait 更优，与 MEAD 趋势一致。论文未提及代码、权重与 380 小时数据的获取方式，也未给出在线演示。建议深读时沿同一音频样本核对第一阶段重建目标与第二阶段推理预测的运动特征是否一致，并对照全局与局部 Mamba 条件及阈值掩码对遮挡与抖动的实际约束。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 单张肖像加音频生成连贯视频为何困难

音频驱动肖像动画要求仅用 1 张静态源图像与 1 段语音合成连续视频，既要保留人物身份，又要让唇形、头部姿态与手势随语音自然变化。原文将应用指向讲话头合成、协同语音手势生成与动态展示，强调长时间序列下的视觉连贯性。输入对象明确为源图像 \(I_S\) 与音频 \(a\) ，输出为多帧重建序列 \(\{I_R\}\) 。这一设定把外观保持与运动预测耦合在一起，任何一侧失衡都会导致身份漂移或动作僵硬。

传统显式关键点路线用稀疏点或薄板样条描述变形，控制点影响范围有限，大姿态下容易出现非自然拉伸、重影与抖动。相关工作如一阶运动模型与薄板样条运动模型在线性建模与边缘控制上存在局限，跨身份复现时肩部大幅运动还会引入抖动。另一类方法在隐空间处理姿态与唇形同步，但生成结果常显模糊且身份信息难以稳定保持。这些瓶颈说明稀疏几何中间表示难以刻画手指等近端部位的大位移与躯干等远端区域的平滑轨迹差异。

本文提出隐式运动表示，把运动建模为稠密偏差场而非离散点位移，并沿深度轴设置 \(S_d\) 个切分平面做分层。图像编码器先提取初始特征 \(F_0\) ，再沿深度扩展为 \(F_m\) 并经全局池化与全连接加 Sigmoid 得到深度权重 \(\omega_m\) ，经三维残差网络得到深度感知特征 \(F_{id}\) 。外观提取器另行编码身份向量 \(F_A\) ，避免痣与皱纹等细节被位移场错误搬运。这种运动与外观解耦思路为后续按区域加权变形与遮挡处理奠定基础。

评测需要同时考察图像质量、视频连贯、运动自然度与音画同步，原文采用 FID 衡量单帧质量，FVD 与 TGD 衡量视频质量与时间连贯，Headpose 误差衡量姿态，DIV 衡量手势多样性，LSE-D 与 LSE-C 衡量同步，其中 LSE-D 越低代表一致性越高。公平性前提要求统一分辨率与帧率，讲话头对比统一为 256 × 256 与 25 fps ，手势任务在 PATS 子集上遵循相同预处理。训练规模与因果流式或离线设置不同会直接改变难度，因此跨方法比较须先对齐数据划分与驱动条件是视频驱动还是纯音频驱动。

### 两阶段解耦与第一阶段基准模型学习流程

两阶段框架把运动预测与图像解码解耦，第一阶段在视频帧序列上学习从运动特征到像素的映射，第二阶段只预测紧凑运动特征而不直接生成像素。第一阶段输入为源图像 \(I_S\) 与驱动序列 \(\{I_D\}\) ，输出为重建序列 \(\{I_R\}\) 。可学习部件为图像编码器 \(E\) 、偏差图像变换器、变形计算器 \(W\) 与图像解码器 \(D\) ，该阶段从零开始训练。解耦带来灵活性与效率，第二阶段可复用已训练的解码能力以降低计算开销。

#### 上行外观深度分支与下行运动分支的分工

下图展示第一阶段基准模型学习的数据走向，左侧为外观与深度两条上行支路，下方为运动偏差支路，右侧为变形与掩码汇合后的解码输出，建议按箭头顺序追踪 3 路特征在潜在运动偏差解码器处的交汇。

[![原论文 Figure 1：Training stage 1: base model learning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-1.png)

*论文图 1：第一阶段基准模型学习流程三路特征汇合与变形解码示意（原论文 Figure 1）。*

该图上路把 \(I_S\) 经 \(E\) 得到 \(F_0\) ，再经隐式深度特征估计得到 \(F_{id}\) ，通道数记为 \(C_0\) 而深度层数记为 \(S_d\) 。中路把 \(I_S\) 经外观提取器压缩为 \(F_A\) 以保留身份。下路把 \(I_S\) 与 \(\{I_D\}\) 拼接后送入运动编码器得到 \(\{M_D\}\) ，再经运动解码器得到偏差图像序列 \(\{\Delta\}\) ，其规模标注为 \(\lambda \times N\) 。三者在潜在运动偏差解码器融合后分出变形与掩码，经 \(W\) 与逐元素融合送入 \(D\) 得到 \(\{I_R\}\) 。

#### 1 秒 25 帧输入的张量形状追踪

以 1 秒、25 fps 为例，\(N\) 取 25 ，源图像为 1 帧，驱动序列为 25 帧。运动编码器对每帧输出维度为 768 的向量 \(\{M_D\}\) ，其中 \(M_D^0\) 对应源图像。每个向量重塑为 8 × 8 × 12 张量并标准化，再经多层三维卷积与自适应归一化得到每帧 \(\lambda\) 张偏差图。深度分支把同一身份特征扩展为 \(S_d\) 层，变形与掩码均按层展开，最终解码器逐帧输出 25 张 256 × 256 图像。原文未披露 \(S_d\) 、\(\lambda\) 、\(C_0\) 的具体取值与各中间张量的完整通道数，此处仅保留已披露的形状关系。

#### 第二阶段复用前提与输入切换

第一阶段全部可学习模块参与梯度更新，损失包含多分辨率感知重建损失、块判别器对抗损失与阈值掩码加权感知几何损失。第二阶段将复用本阶段解码器，训练时见驱动视频帧，推理时不再需要驱动视频，仅需源图像与音频，这是理解前后两阶段输入差异的关键。训练时间的前向加噪与推理时的反向去噪属于相反方向，不可混为一谈，后续小节将专门说明扩散训练与采样的条件构成。

### 深度感知偏差与注意力掩码如何分工控制变形

潜在运动偏差解码器承担三源融合，把深度特征 \(F_{id}\) 、外观向量 \(F_A\) 与偏差序列 \(\{\Delta\}\) 转换为分层变形参数。先由运动外观解码器把偏差解码为与 \(S_d\) 层对齐的深度感知偏差 \(\{\Delta_{id}\}\) ，其结构为 \(H \times W \times S_d\) 逐层展开。注意力机制在 \(\lambda\) 个运动兴趣区上做 softmax 得到概率分布，动态突出当前帧优先级最高的区域，掩码分支并行生成每层空间约束以缓解遮挡。

#### 解码器内部三输入两输出的对应关系

下图放大显示潜在运动偏差解码器内部，左侧为三个输入箭头，中间为运动外观解码器与深度感知偏差，右侧分叉为注意力图与掩码图，建议对照第一阶段总图定位该模块的上下游。

[![原论文 Figure 2：The structure of Latent Motion Deviation Decoder.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-2.png)

*论文图 2：潜在运动偏差解码器内注意力与掩码双分支结构示意（原论文 Figure 2）。*

图中 \(F_{id}\) 从上方进入，\(F_A\) 从左侧进入，\(\{\Delta\}\) 从下方进入，三者在运动外观解码器汇合后输出标注为 \(S_d \times \lambda \times N\) 的 \(\{\Delta_{id}\}\) 。上行经注意力模块得到注意力图，再经概率加权与原始偏差融合为变形 \(\phi\) ，下行经掩码模块得到掩码图。热力可视化显示注意力集中于人像躯干与手部等运动显著区，而掩码提供范围限制，两路分别对应变形数值与变形可用区域，避免单一路同时承担幅值与范围。

#### 偏差归一化与阈值掩码的直觉

偏差图像变换器对每个运动向量先重塑标准化，再用分解得到的缩放与平移参数做自适应归一化，分母中标准差与小量 \(\epsilon\) 相加开方，小量取 10 的负 5 次方以防止除零。阈值掩码损失先计算真值特征与源偏差特征的平均绝对差，再与阈值 \(\tau\) 比较生成二值掩码，大于 \(\tau\) 置 1 ，小于或等于 \(\tau\) 置 0 ，仅超阈差异参与平方误差加权。这一设计让微小抖动不进入梯度，而显著运动区域获得更强约束。原文未披露 \(\tau\) 取值与三项损失权重 \(\alpha\) 取值，因此复现时不能按惯例补数。

#### 变形融合与负值调制的去向

变形信息先与深度特征扭曲得到中间特征，再用掩码做加权融合以处理遮挡，公式直觉为可见区信任扭曲特征，被遮挡区回退到原始深度特征。随后用分段线性激活调节负值，系数 \(\beta\) 控制关节活动强度，最终送入解码器生成输出帧 \(I_R\) 。该过程逐帧独立但共享同一套深度与外观先验，因此身份在多帧间保持稳定，而每帧变形仍能反映唇形与手势差异。

### 曼巴全局局部音频编码与扩散运动特征生成

第二阶段目标是从音频与源图像直接预测运动特征序列，不再依赖驱动视频。训练对象是对驱动序列编码得到的 \(\{M_D\}\) ，前向过程在扩散步 \(t\) 加入噪声 \(\epsilon_t\) ，模型学习在复合条件 \(c\) 下预测所加噪声。条件包括外观特征 \(F_A\) 、全局音频特征 \(F_{ag}\) 、局部音频特征 \(F_{al}\) 与前 4 帧运动特征 \(M_{D[i-4,i-1]}\) ，当目标帧序号小于 0 时前序条件初始化为零向量。本阶段无检索库，全部条件以特征融合方式进入扩散主干，而非从外部检索最邻近动作片段。

#### 双路音频特征的时间尺度分工

下图展示第二阶段潜在运动外观扩散训练，左侧为两路音频编码，中间为扩散主干，底部为归一化与变换细节，建议先区分整段输入与切片输入再看条件如何从顶部进入主干。

[![原论文 Figure 3：Training stage 2: latent motion appearance diffusion training.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-3.png)

*论文图 3：第二阶段曼巴全局局部音频条件驱动的运动特征扩散训练示意（原论文 Figure 3）。*

图中整段音频 \(a\) 经 WavLM 与全局曼巴提取器得到跨段风格一致性特征，音频切片 \(a_{1:T}\) 经另一 WavLM 与局部曼巴提取器得到段内动态特征，两路局部特征经相加后送入主干。顶部另有扩散步 \(t\) 、外观特征 \(F_A\) 与前序运动特征作为条件，主干由多个 MA 模块串联后接线性层，底部展开显示层归一化、自适应归一化、变换器与多层感知机的残差连接，最终输出生成特征序列 \(\{\bar M_D\}\) 。

#### 前向加噪训练与反向采样推理的区分

训练时间方向是从干净运动特征出发逐步加噪，模型输入为带噪特征与步数及条件，目标是预测噪声，损失包含均方误差与隐式速度及加速度约束，速度约束比较相邻帧差分，加速度约束比较差分的差分以保证物理合理性。反向采样推理时则从纯噪声出发逐步去噪，每一步用已训练的噪声预测网络去除一部分噪声，并以前 4 帧已生成特征作为弱监督条件抑制跳帧与抖动。两者方向相反，条件构成相同但数据来源不同，训练见真值运动序列，推理只见已生成历史与音频外观。

#### 参数冻结边界与梯度去向

第二阶段复用第一阶段已训练的图像解码相关能力，扩散模型只更新运动特征生成部分，像素解码器不再承担主要梯度。音频编码采用 WavLM 加曼巴结构，分别建模长时风格与短时变化，这种模糊推理策略避免显式分类标签，让生成序列逼近真实编码动态。原文未披露扩散步数、采样步数、缓存策略与延迟实测中的硬件配置，因此不能推断实时率与显存占用，复现须以原文披露的 1 秒 25 帧耗时为准。

### 讲话头保真同步与手势多样性的主对比与耗时实测

评测协议把图像质量、视频连贯与音画同步分开考察，讲话头在 MEAD 与自采 Diverse-Heads 上对比 7 种已有方法，手势在 PATS 测试集上对比运动解耦扩散与分层音频运动嵌入方法。公平性前提是统一生成 256 × 256 分辨率与 25 fps，讲话头用驱动视频加源肖像生成，手势区分纯音频驱动与依赖驱动视频帧加唇形合成的路线。数据集侧原文还列出 CREMA-D 、 RAVDESS 、 HDTF 、 MEAD 、 CMLR 与 380 小时自采数据，手势侧为 84k 片段共 250 小时的 PATS，并沿用运动解耦扩散对 Chemistry 、 Oliver 、 Jon 与 Seth 4 人的标准预处理。指标方向为 Headpose ↓ 越低越好，PSNR ↑ 与 SSIM ↑ 越高越好，FID ↓ 与 FVD ↓ 越低越好，DIV ↑ 越高越好，LSE-D ↓ 越低越好，LSE-C ↑ 越高越好，其中视频质量与时间连贯另用 FVD 与手势距离衡量，结果按数据集划分直接报告。

#### 定性对比网格的阅读方法

下图为讲话头定性对比网格，包含 8 行不同人物与表情，每行左侧两列为源肖像与驱动帧，右侧各列为不同方法在同一驱动下的输出。阅读时建议先固定同一行比较唇形开合、眼神注视与头部角度，再跨行观察大姿态、微笑与侧头条件下的身份保持，这样能把单行对照与多行稳定性分开判断。

[![原论文 Figure 4：Qualitative comparisons of talking head task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9562c0a9b5cc/figure-4.png)

*论文图 4：多组源肖像与驱动表情下七种对比方法与本文方法的讲话头定性对比网格（原论文 Figure 4）。*

该网格底部标注从左至右为源、驱动、 AniPortrait 、 DaGAN 、 FOMM 、 LivePortrait 、 MCNet 、 TPSMM 与本文方法，共 9 列 8 行。原文文字指出本文方法更好地保留唇部运动与眼神注视，大姿态下更稳定且身份保持更好。对照网格中各行驱动表情差异较大，涉及张口、侧头与微笑等条件，本文最右列在多行中与驱动的口形开合更接近，而部分对比列出现口形偏小或头部角度偏移。缺少逐像素标注时不猜测具体误差数值，定性结论以原文描述与网格布局为准。

#### 手势任务数值行的逐组阅读

下面一张结果表按原文矩阵原样保留 5 行 11 列，表头字符在本轮材料中缺损，因此不据列头缩写判定单列最优，仅逐行报告可见数值并结合原文文字结论理解，行列数与原文矩阵保持一致。

|  | p ↓ | ↑ | ↑ | ↓ | ↓ | ↓ | ↑ | ↓ | ↓ | ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2G-MDDiffusion [10] | 1.333 | 28.500 | 0.894 | 0.040 | 25.325 | 109.424 | 6.280 | 6.610 | 11.010 | 0.971 |
| TANGO [12] | - | - | - | - | 42.863 | 168.313 | 5.217 | 1.883 | 10.365 | 1.736 |
| Ours | 1.115 | 28.835 | 0.905 | 0.027 | 19.246 | 54.456 | 7.159 | 5.027 | 10.257 | 1.531 |
| / A | 1 694 | 26 299 | 0 869 | 0 043 | 28 194 | 90 955 | 6 511 | 6 887 | 11 260 | 0 721 |

该表可见行中本文行给出 1.115 与 28.835 与 0.905 与 0.027 与 19.246 与 54.456 与 7.159 与 5.027 与 10.257 与 1.531，运动解耦扩散行给出 1.333 与 28.500 与 0.894 与 0.040 与 25.325 与 109.424 与 6.280 与 6.610 与 11.010 与 0.971，分层嵌入方法行在前 4 格记为 -，后 6 格为 42.863 与 168.313 与 5.217 与 1.883 与 10.365 与 1.736。原文文字结论为本文方法在手势任务上全面优于运动解耦扩散，并在 TGD 与 LSE-C 上与分层嵌入方法相当，但后者依赖驱动视频帧与唇形合成且部分指标不可公平比较。最后一行字符存在空格缺损，原文如此报告，本轮不做清理与配平，同一划分同一指标下的双方数值以本段逐行所列为准。

#### 推理耗时的场景区分

下面一张结果表按原文矩阵原样保留 10 行 3 列，标题指明为生成 1 秒 25 fps 视频在图像到图像与音频到视频两种场景下的耗时，单位为秒，横线 - 表示该方法在该场景下未报告，原文未解释具体原因，行列数与原文矩阵保持一致。

|  | g g |  |
| --- | --- | --- |
| X-Portrait [23] | 36.973 | - |
| Hallo2 [24] | - | 22.088 |
| FOMM [21] | 0.828 | - |
| LivePortrait [17] | 1.127 | - |
| AniPortrait [19] | 11.498 | 11.816 |
| DaGAN [20] | 2.126 | - |
| MCNet [22] | 2.663 | - |
| TPSMM [11] | 2.752 | - |
| Ours | 1.322 | 1.515 |

该表可见本文行在两种场景下分别为 1.322 s 与 1.515 s，AniPortrait 行为 11.498 s 与 11.816 s，Hallo2 行仅在第二种场景报告 22.088 s，X-Portrait 行仅在第一种场景报告 36.973 s，其余多行仅在第一种场景报告 0.828 s 至 2.752 s。由于表头字符在本轮材料中未能清晰还原，不据缩写倒置场景，仅按标题顺序称第一种场景与第二种场景。代价含义是纯音频驱动仍需扩散生成运动特征，但本文耗时接近图像到图像的单步变形路线，远低于部分高分辨率长时方法的 20 秒量级。此处耗时越低越好，未定义的正负号不猜含义，效率与质量的权衡以同场景数值对照为准。

### 全局局部曼巴缺失与外观注意力缺失的退化

消融设计隔离三个因素，一是外观特征是否参与融合，二是偏差变换器中变换结构与注意力图是否保留，三是第二阶段全局与局部曼巴分支是否保留。原文文字指出去除外观导致动作僵硬与手部细节丢失，去除变换结构导致运动细节丢失并降低峰值信噪比与结构相似性及视频距离，去除注意力图导致唇形与手势细节退化并影响同步指标。以下精简表只展示曼巴双分支部分，完整原文包含更多消融行，本精简表未列出其余行，不据此称全表最优。

#### 曼巴双分支精简表的逐格核对

下面精简表来源表头清晰，包含方法名与 FID ↓ 与 FVD ↓ 与 DIV ↑ 与 TGD ↓ 与 LSE-D ↓ 与 LSE-C ↑ 共 7 列 4 行，表前说明交代方向与行数，表后解释逐项核对极值与代价。

| Method | FID ↓ | FVD ↓ | DIV ↑ | TGD ↓ | LSE-D ↓ | LSE-C ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| w/o mamba-g | 31.136 | 70.773 | 6.139 | 6.697 | 11.038 | 1.230 |
| w/o mamba-l | 30.587 | 71.032 | 4.706 | 5.593 | 11.000 | 1.090 |
| Ours | 19.246 | 54.456 | 7.159 | 5.027 | 10.257 | 1.531 |

逐格核对展示的 3 行 6 列数值，FID ↓ 列中本文 19.246 低于 30.587 与 31.136 ，FVD ↓ 列中 54.456 低于 70.773 与 71.032 ，DIV ↑ 列中 7.159 高于 6.139 与 4.706 ，TGD ↓ 列中 5.027 低于 6.697 与 5.593 ，LSE-D ↓ 列中 10.257 低于 11.038 与 11.000 ，LSE-C ↑ 列中 1.531 高于 1.230 与 1.090 。因此在该展示范围内本文行在 6 列中均为最优，去除全局分支后多样性与同步下降更明显，去除局部分支后多样性降至 4.706 。多因素同变时只报联合差异，同一增量不重复归因，此处双分支同时存在构成联合条件。

#### 缺失对照与未胜出项的提醒

该精简表未包含外观缺失与注意力缺失行的数字，仅有文字描述，不能量化其幅度。讲话头主表文字指出本文在多数指标最优，仅在 Headpose 上略逊于显式优化该指标的 LivePortrait ，这属于未胜出项，说明隐式表示未针对姿态误差做任务特定监督。方差、置信区间与人工听测规模原文未披露，现有指标多为客观图像视频距离与同步分数，缺少 MOS 类人工评价，神经代理分数不能等同于人耳人眼感受。次数增加时占比仍可能下降，分母不同时不可跨表比较，Table 间指标不能互相判优。

### 假设边界未验证部署条件与复现清单

方法假设单张源图像已提供足够身份与深度先验，音频经预训练语音模型编码后足以驱动唇形与手势，时间连续性可由前 4 帧历史约束。未验证条件包括跨语言与强噪声语音、极大侧脸与遮挡手势、长于 1 秒的长时间累积误差，以及不同采样率与码率下的稳定性。原文未来方向提到生理信号解耦面部控制、神经辐射场实时渲染与多模态情感认知，均属于未实现设想，不作为当前证据。

工程选型上两阶段解耦以一次训练换多次高效推理，推理耗时实测已给出秒级结果，但训练硬件、优化器、学习率、批大小、扩散步数与采样步数原文未披露，阈值与损失权重亦未给具体取值。复现前提须区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，所给材料未见其中任何一项，本轮资源核验亦无可用作者资源，因此只能按文字与矩阵复现流程，不能假定可一键运行。

教学例子须标出，例如以 1 秒 25 帧为例追踪张量形状属于为理解补设的算例，并非原文实验配置。结果解读的代价是客观指标提升伴随对显式姿态指标的轻微让步，以及双分支带来的额外编码开销，但精简表显示双分支同时保留时质量与多样性同步最优。后续工作若补齐人工评价、方差报告与失效案例，将更完整地界定该框架的适用边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与帧长步长码率与前瞻延迟，视频统一为 256 × 256 分辨率与 25 fps，1 秒视频对应 25 帧，推理耗时以秒为单位，RTF 与显存原文未披露。
- **训练与评测数据**：讲话头评测用 CREMA-D 与 RAVDESS 与 HDTF 与 MEAD 与 CMLR 与自采 380 小时 Diverse-Heads，手势用 PATS 数据集 84k 片段 250 小时并取其中 4 人子集，预处理遵循 S2G-MDDiffusion 标准，划分细节原文未完整披露。
- **算力与训练耗时**：原文未披露 GPU 与 CPU 与 TPU 型号数量与训练步数耗时，仅说明第一阶段从零训练，第二阶段在运动特征序列上训练扩散模型。
- **核心超参数与配置**：优化器学习率批大小层数维度等原文未披露，仅披露归一化小量为 10 的负 5 次方，阈值记为 τ 但未给取值，损失权重记为 α 但未给取值，前序条件取 4 帧，运动向量维度为 768。
- **推理速度与部署开销**：生成 1 秒 25 fps 视频耗时以秒计，本文方法两场景为 1.322 s 与 1.515 s，对比方法耗时见正文表格，参数量吞吐与显存原文未披露。
- **开源产物与协议状态**：所给材料未见代码权重数据与演示链接，本轮资源核验无可用作者资源，不视为已公开，不视为可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MEAD 上 Ours 的 FID 为 30.501 优于 MCNet 的 33.141，FVD 为 92.179 优于 LivePortrait 的 102.980，PSNR 与 LSE-C 亦领先。

- 核心优势：PATS 上 Ours 的 FID 为 19.246 与 FVD 为 54.456 大幅优于 S2G-MDDiffusion 的 25.325 与 109.424，DIV 为 7.159 亦更高。

- 核心优势：去掉 DIT 中 Transformer 后 PATS 的 FVD 从 54.456 升至 153.641，去掉外观后升至 90.955，证明核心模块必要性。

- 主要短板：MEAD 的 Headpose 上 Ours 为 1.465 落后于 LivePortrait 的 1.348，且全文无人工主观 MOS/ABX，自然度仅由客观距离代理支撑。

- 主要短板：第二阶段 MSE 与速度加速度约束公式中预测与真值符号相同存在笔误，构成推导层面的严谨性缺陷。

- 主要短板：论文未提及代码、权重与 380 小时数据的获取方式，也未给出在线演示，且无可验证的官方 HTTPS 资源 URL。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
