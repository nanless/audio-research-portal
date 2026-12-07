---
title: "DYNAMITE: An Audio-Driven Talking Head Dataset with Natural Head Pose and Gaze"
date: 2026-12-07
draft: false
tags: [语音驱动人像视频生成, 数据集构建, 数据集, 基准测试, 音视频]
categories: [论文速递]
description: "针对语音驱动说话人头部与视线自然度不足及标准关键点距离误罚合理姿态的问题，DYNAMITE 以 12 视角 4K 面对面交谈提供头部视线标注并用三分支高斯方法验证，确定性重建 6 项指标均优于 TalkingGaussian 而随机生成以分布距离 15.074 与姿态不变距离 6.222 获益但同步分数低于 EDTalk，且特定身份与受控访问限制泛化与复现。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07516"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自然头部姿态与视线驱动的说话人数据集与姿态不变评价"
paper_digest_original_title: "DYNAMITE: An Audio-Driven Talking Head Dataset with Natural Head Pose and Gaze"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07516v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07516v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07516v1.pdf"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对语音驱动说话人头部与视线自然度不足及标准关键点距离误罚合理姿态的问题，DYNAMITE 以 12 视角 4K 面对面交谈提供头部视线标注并用三分支高斯方法验证，确定性重建 6 项指标均优于 TalkingGaussian 而随机生成以分布距离 15.074 与姿态不变距离 6.222 获益但同步分数低于 EDTalk，且特定身份与受控访问限制泛化与复现。"
paper_digest_reader_sections: [{"heading":"自然对话中的头部与视线为何成为合成瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DYNAMITE 怎样同时保留自然行为与几何监督","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三分支高斯场与时序动力如何分工协作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"姿态不变距离如何剥离刚性误差而保留表情误差","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"确定性重建与随机生成各在何处获益、何处付出代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"标注增量与指标解耦是否成立","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Computer Vision Lab, Delft University of Technology, the Netherlands"],"name":"Xiangwei Shi"},{"affiliations":["Computer Vision Lab, Delft University of Technology, the Netherlands"],"name":"Jan van Gemert"}]
paper_digest_abstract_sha256: "32243d00affe4850592bdc25da3112f918cb181cc50c3304d979dc738f6a6668"
paper_digest_sidecars: {"citation.bib":{"sha256":"ceb6b015f75e790f3449ac491cdb6c3776c55d5c005b44ba5630896a7aba06fe","url":"/audio-research-portal/client/papers/2026-12-07/2612-07516/citation.bib"},"citation.json":{"sha256":"c8fa2ebb193cbb96be331b05ac26f9d0824c872126d1f8f8fc3ef649a4c6059b","url":"/audio-research-portal/client/papers/2026-12-07/2612-07516/citation.json"},"citation.ris":{"sha256":"a9e7055cb69dc286f78cdbecef329122c5ff5c8b27bdea522518d30b037cd2ca","url":"/audio-research-portal/client/papers/2026-12-07/2612-07516/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7b74abfa02bae15b912fd9ab4244a03a7ab6249216c1175a48725424eb963d34","url":"/audio-research-portal/client/papers/2026-12-07/2612-07516/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a5ca034983927a65e83a9dd0da2d49f148473f129cb61ae642cd5117c21e2365"
paper_digest_api_reader_plan_sha256: "c1a7b0381acc1ac0b8849c1aebcad66d29185ae42b25e380fe7acdf4421bb4f1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0e3fa38d2a3f947d7c6d34a752dbfda1341e75e63b02338ef5fa4c4e03565de0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "4c6d6218dc865d546cb01f97804232caad3202465f6d26fb9e4513a585d87063"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "035eebcc96a2231a9ed3a742caede9209b3cecb161cfeec790fbb0ee8228d0e1"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0428d3ed1e4f1c187a1756a0eb24396c8de3695019e83d9d2d82c89014a8a3cd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 自然头部姿态与视线驱动的说话人数据集与姿态不变评价

> 英文题目：*[DYNAMITE: An Audio-Driven Talking Head Dataset with Natural Head Pose and Gaze](https://arxiv.org/abs/2612.07516v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI


## 👥 作者与机构

- Xiangwei Shi：Computer Vision Lab, Delft University of Technology, the Netherlands
- Jan van Gemert：Computer Vision Lab, Delft University of Technology, the Netherlands

## 📌 核心摘要

**问题与瓶颈：** 音频驱动说话头生成以语音音频与参考身份为输入，输出时间同步的说话人视频。已有方法在唇同步与图像保真上较强，但头部姿态常被固定、迁移或外部控制，注视常被钉在屏幕上。主流工作室数据集多采用读稿协议，提供多视角标定与三维几何监督，却人为收窄头部运动并固化注视方向，而野外数据虽自然却只有单视角无标定。作者另做真人偏好试验，30 名评分者给出 60 次二选一，其中 71.7% 更愿意与面对面交谈的面孔交谈，眼动被最频繁引用为理由，说明自然头部与注视行为是感知真实感的关键缺口。

**核心思路与方法架构：** 与最接近的读稿式多视角基线相比，增量在于把无脚本面对面行为与标定同步多视角采集结合，并配套头部姿态、注视、眨眼与面部运动监督。1 秒样本对应 30 帧 4096×3008 同步多视角视频与可穿戴麦克风音频，音视频对齐误差小于 1/60 秒，经 MediaPipe 裁剪为 512×512 人脸，再由 OpenFace 2.0 提取 68 点二维地标与视线向量，经 EasyMocap 三角化为三维地标并做 Savitzky-Golay 平滑，头部姿态表为相对主相机的刚体变换，注视经多视角球面平均后转到头坐标系以解耦眼动与头动。基准沿用 TalkingGaussian 的口与面部分解并增设眼分支，口分支条件为音频与头姿，眼分支再加注视，面分支再加眨眼与上半脸表情，形变经三平面哈希编码与多层感知机预测高斯元位移后按面在前、口眼在后的顺序合成，头部姿态与注视增量另由自回归归一化流建模、眨眼由门控循环单元建模，训练时生成器只见真值标注而在推理时级联生成以支持一对多采样。为评测一对多，姿态不变地标距离 (Pose-Invariant Landmark Distance, PI-LMD) 先经透视 N 点 (Perspective-n-Point, PnP) 估计刚体对齐再算残差，从而剥离全局头动只留非刚性表情误差。

**关键实验与核心代价：** 在 DYNAMITE 的 70% / 10% / 20% 按时长划分的人物专属切分上，确定性条件下自适应基线相对 TalkingGaussian 在峰值信噪比 (Peak Signal-to-Noise Ratio, PSNR) ↑ 上从 33.667 变为 34.300，在结构相似性 (Structural Similarity Index Measure, SSIM) ↑ 上从 0.959 变为 0.963，在学习感知图像块相似度 (Learned Perceptual Image Patch Similarity, LPIPS) ↓ 上从 0.023 变为 0.021，在 Fréchet 起始距离 (Fréchet Inception Distance, FID) ↓ 上从 15.294 变为 12.670，唇同步置信度 (SyncNet confidence, Sync-C) ↑ 从 4.105 变为 4.592，地标距离 (Landmark Distance, LMD) ↓ 从 3.1763 变为 2.9950。随机生成条件下自适应基线相对 EDTalk 的 FID ↓ 从 17.808 变为 15.074，PI-LMD ↓ 从 6.536 变为 6.222，而 Sync-C ↑ 为 4.363 低于 4.873。消融显示完整模型 FID ↓ 为 15.074 与 PI-LMD ↓ 为 6.222，退化为双分支时分别劣化为 15.555 与 6.505，推理时关闭眨眼条件时为 15.294 与 6.304。受控扰动中偏航与俯仰取 -20° 到 20° 时 LMD 随偏移大幅上升而 PI-LMD 几乎不变，唇部按瞳距百分比施加张合变形时 PI-LMD 随变形量上升且跨偏航保持一致，但原文仅以曲线展示而未给出逐点数值。代价方面 3 个分支需 50k 次独立训练加 10k 次联合微调，随机结果平均自 3 次推理，原文未披露延迟、吞吐与显存成本。

**适用边界与深读导览：** 结论仅在人物专属、同一身份 disjoint 时间段评测下成立，未覆盖未见身份泛化，30 名参与者以本科、硕士与博士生为主且未采集确切年龄与族裔，注视聚合虽要求至少 3 个有效视角并剔除大于 20° 离群点，但在无独立眼动仪真值时仍可能存在系统性偏差，PI-LMD 只度量单帧空间残差而不评价时序与分布自然度。数据集因含可识别音视频而仅经 4TU.ResearchData 受控审批获取，不支持无限制下载。欲深究刚体对齐公式、眼口面 3 个分支条件与归一化流增量参数化，可查阅下方方法概述和架构与细节详述对应章节，PI-LMD 鲁棒性曲线与注视分布对照可查阅实验结果部分。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自然对话中的头部与视线为何成为合成瓶颈

给定一段语音与一张身份参考，语音驱动说话人生成的目标是合成时间同步、身份一致的说话视频。近年口唇同步与视觉保真提升明显，但真实感还取决于头部姿态、眨眼与视线转移等非言语行为。这些细微运动传达投入感，缺失会加重恐怖谷效应。已有方法多固定头部、迁移外部姿态或仅做受控操纵，未能从语音稳定生成多样且合理的头部与视线轨迹，成为自然度瓶颈。

已有路线呈现明显权衡。野外大规模单视角数据保留自然行为却缺乏标定与几何监督，近期棚拍多视角数据提供标定与三维信息却要求朗读脚本，导致头部受限且视线固定于屏幕。为验证行为差异是否被感知，作者组织面对面交谈与读屏两种真实录制对照，由 30 名评分者对两组身份配对完成 60 次二选一与多维度打分，下图展示强制选择比例与区间。

[![原论文 Figure 1：Human preference between face-to-face conversation and script reading.](https://arxiv.org/html/2612.07516v1/Figures/human_study_intro_analysis.png)](https://arxiv.org/html/2612.07516v1/Figures/human_study_intro_analysis.png)

*论文图 1：面对面交谈与读屏的强制选择比例及 95% 区间对照（原论文 Figure 1）。*

像素中纵轴为选择比例 0 至 1.00，横轴为面对面交谈与读屏两条件，蓝色柱高分别约 0.72 与 0.28，柱顶黑点与竖线标注 43/60 （0.717） 95% 区间 [0.592，0.815] 与 17/60 （0.283） [0.185，0.408]，黑色虚线标出 0.50 随机水平。交谈柱明显高于随机线且区间下限高于 0.50，读屏柱低于随机线，两者互补。附录进一步显示总体与眼动优势明确，头姿与表情中位数为正但区间触及 0，口唇同步差异接近 0，指向眼动为主要机制。

常用关键点距离直接比较生成帧与记录帧的二维关键点，隐含要求生成头部复刻唯一记录姿态。然而同一语音可对应多种合理头部轨迹，属于一对多映射。合理姿态偏移会被计为大误差，刚性头部变化与非刚性表情误差混杂。为此工作提出姿态不变关键点距离，先估计刚性变换再计量残差，并连同数据集建立首个特定身份基线，区分确定性重建与随机生成两种评测方式。

### DYNAMITE 怎样同时保留自然行为与几何监督

#### 同步多视角采集

采集系统由 12 台硬件同步机器视觉相机组成，10 台覆盖近正面加 2 台捕捉侧面，安装于 3.5 × 3.5 × 2 米支架 3 个高度，顶部 6 台、中部与眼平分置其余。相机均工作于 4,096 × 3,008 与 30 fps 全局快门，曝光 3,399 微秒，增益 20，镜头取 35 毫米焦段以保证上半身取景与关键点定位。同步采用精同步协议，最大偏差小于 6 微秒，音频经可穿戴麦克风与时间码同步，音视频误差小于 1/60 秒。数据收集经伦理审批并获知情同意，指定存储库为 4TU.ResearchData 并按通用数据保护条例受控访问。

为直观理解行为多样性与采集形态，下图左侧按行展示不同头部姿态、相似头姿下不同视线、眨眼过程与多视角同步观测，右侧展示绿幕房间、座椅、灯光与红色圆圈标出的相机位置。结合该图可把握自然交互与标定系统的对应关系，为后续标注与分布讨论提供视觉依据。

![原论文 Figure 3：Overview of DYNAMITE. (a) Representative frames illustrating variations in head pose, different…](/audio-research-portal/images/papers/2612.07516/figure-3-0fdc44bf05b4215d.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：多视角采集现场与头部视线眨眼多视角样本展示（原论文 Figure 3）。*

像素左侧为 4 行 4 列人像，第一行同一人头部朝向逐列变化，第二行头姿相似而视线逐列偏移，第三行闭眼过程连续，第四行同一时刻多视角成像视角差异明显。右侧房间全景可见三脚架与高处共 12 处红圈，绿色背景与正面座椅对应参与者朝向引导者视角，灯光布置保证正面覆盖。该图说明无脚本交谈能同时激发头动、眼动与眨眼，而多视角同步为三维重建提供几何约束。

#### 标注流程与数据规模

标注流程对每视角用 MediaPipe 裁剪至 512 × 512 后运行 OpenFace 估计 68 点二维关键点与双眼视线，结合标定参数用 EasyMocap 三角化为三维关键点并做平滑。头部姿态表示为主相机系下刚性变换，视线经多视角球面平均后转换至头部坐标系以分离眼动与头动，眨眼依据动作单元判定并对短缺口做插值标记。数据含 30 名参与者 18 名男性 12 名女性，16.5 小时 × 12 视角，每人 27–39 分钟约 47 个片段，片段 1.9–625.4 秒中位数 34.1 秒。下表比较主流说话人数据集的规模、分辨率、协议与标注，列方向与原文一致。

| Dataset | #Sub. | #Cam. | Resolution | Duration | Protocol | Annotations |
| --- | --- | --- | --- | --- | --- | --- |
| LRW | >1000 | 1 | 112×112 | – | Isolated words from television | – |
| VoxCeleb2 | 6112 | 1 | – | – | Unscripted interviews | – |
| MEAD | 60 | 7 | 1920×1080 | ∼38 min | Scripted sentence reading | Emotion |
| HDTF | >300 | 1 | 720p–1080p | ∼3 min | In-the-wild, camera-facing speech | – |
| NeRSemble | 222 | 16 | 3208×2200 | ∼1 min | Scripted sentence reading | Camera calibration |
| EmoTalk3D | 30 | 11 | 512×512 | ∼20 min | Scripted sentence reading | Calibration, 3D mesh, emotion |
| GaussianSpeech | 6 | 16 | 3208×2200 | 30–35 min | Scripted sentence reading | Camera calibration |
| TKED | 669 | 1 | Mixed | ∼1.3 min | In-the-wild, existing videos | FLAME (face, head, gaze) |
| DYNAMITE | 30 | 12 | 4096×3008 | 27–39 min | Unscripted face-to-face conversation | Calibration, 3D landmarks, head pose, gaze |

在该表 7 列中，DYNAMITE 是唯一同时具备无脚本面对面交谈、同步多视角 4K 采集与逐帧头部姿态加视线标注的数据集。野外单视角数据身份多但无几何监督，棚拍脚本数据多为正面受限分布，TKED 虽有面部头部视线但为单视角伪真值。偏航俯仰分布显示面对面数据明显宽于读屏数据，且视线在头部坐标系下的分散证明眼动本身多样，而非刚性头动假象。

### 三分支高斯场与时序动力如何分工协作

#### 条件变形与图像合成

与最近既有方法相比，实质增量在于保留口部与面部分解并新增专用眼部分支，分别处理眼、口与剩余面部，引入头部姿态、视线、眨眼与面部运动监督。以 1 秒输入为例，30 fps 对应 30 帧，语音经音素与韵律特征提取后驱动时序模块与渲染分支。变形场以三平面哈希编码与多层感知器实现，符号含义为：\(B\) 取眼口面三者之一，\(H\) 为哈希编码，\(θ\) 为正则高斯参数，\(C\) 为条件拼接，\(δ\) 为预测变形量，未披露特征维度如实说明。

\[\delta_{i}^{B}=\text{MLP}_{B}(\mathcal{H}^{B}(\theta_{i}^{can})\oplus C_{B}),\]

该式直觉是将正则空间位置映射为条件相关偏移，哈希编码提供空间连续性，多层感知器注入语音与运动条件。口分支仅预测平移并以语音加头部为条件，眼分支以语音加头部加视线为条件且眨眼帧不参与该分支训练，面分支额外预测尺度与旋转并加入眨眼与 7 维上半脸表情。若条件缺失或编码冲突，变形趋于零而退化为正则形状。变形结果经高斯溅射投影合成像素，3 分支融合目标与符号为：\(C\) 为颜色，\(A\) 为不透明度累积，\(α\) 与 \(G\) 为投影后参数，下标区分面口眼。

\[\begin{aligned} \displaystyle\mathcal{C}_{\text{head}}(\mathbf{p})={} \displaystyle\mathcal{C}_{\text{face}}(\mathbf{p})+\bigl(1-\mathcal{A}_{\text{face}}(\mathbf{p})\bigr)\mathcal{C}_{\text{mouth}}(\mathbf{p}) \\ \displaystyle+\bigl(1-\mathcal{A}_{\text{face}}(\mathbf{p})\bigr)\mathcal{C}_{\text{eyes}}(\mathbf{p}). \end{aligned}\]

融合直觉是假设眼口区域位于面部之后，用面部不透明度加权叠加，\(1 - A\) 面控制透出比例，保证遮挡顺序。若面部不透明度接近 1，口眼贡献被抑制，若接近 0 则完全透出。训练分三阶段：先优化正则图像与掩膜的重建与结构相似损失，引入变形后同样监督，最终联合微调颜色并加入感知损失。3 分支先独立训练 50,000 步再联合微调 10,000 步，时序模块以教师强制单独训练，头部与视线做训练集统计 \(z\) 分数归一化。

#### 时序生成与推理级联

下图左侧展示三平面哈希编码经多层感知器输出 3 组增量并经高斯溅射渲染汇合为整脸，右侧展示头部与视线增量的自回归归一化流与眨眼循环网络，箭头标出条件依赖与采样方向。结合该图可定位变形、渲染与时序采样的汇合点，理解确定性与随机两种驱动方式的切换位置。

[![原论文 Figure 11：Two components of our adapted baseline model.](https://arxiv.org/html/2612.07516v1/Figures/baseline.png)](https://arxiv.org/html/2612.07516v1/Figures/baseline.png)

*论文图 11：三分支高斯生成器与自回归头部视线眨眼时序模块结构（原论文 Figure 11）。*

像素左侧黄色块标注语音与头部姿态，紫色块为视线，3 路条块分别输出眼面口增量，中间橙色竖条为溅射渲染，虚线汇聚至完整人像。右侧上下紫色块为归一化流，分别以过去头部增量与过去视线增量加当前头部加眨眼掩膜为条件，从标准高斯采样生成增量并累积为绝对姿态，底部灰色块为循环网络由语音输出开闭概率。推理时先由语音生成眨眼掩膜与头部，再以二者为条件生成视线，三者连同语音共同驱动渲染，随机结果对三次独立采样取平均。原文未披露每模块参数量与延迟，前瞻窗口与缓存策略亦未说明。

### 姿态不变距离如何剥离刚性误差而保留表情误差

#### 刚性对齐目标

标准距离直接比较生成帧二维关键点与记录帧，隐含一对一假设。姿态不变距离目标是在图像空间评价一对多生成，先将记录三维关键点刚性对齐到生成观测再计量残差。符号含义为：\(t\) 为帧序号，\(n\) 为关键点数，\(m\) 为有效指示，\(d\) 为生成二维检测，\(X\) 为参考三维关键点，\(K\) 为生成相机内参，\(π\) 为透视投影，\(R\) 与 \(t\) 为待求旋转与平移。

\[\displaystyle(\mathbf{R}_{t}^{\mathrm{al}},\mathbf{t}_{t}^{\mathrm{al}})=\operatorname*{arg\,min}_{\mathbf{R}\in\mathrm{SO}(3),\,\mathbf{t}\in\mathbb{R}^{3}}\sum_{i=1}^{n}m_{i,t}\left\|d_{t,i}^{\mathrm{gen}}-\pi\!\left(K^{\mathrm{gen}},\mathbf{R}X_{t,i}+\mathbf{t}\right)\right\|_{2}^{2},\]

该式的物理直觉是通过透视 n 点问题寻找最优刚性位姿，使投影后的参考点集与生成检测整体最接近，仅允许旋转加平移 6 自由度，不允许缩放或形变。若姿态偏移达正负 20 度，最优化仍能找回对应刚性变换，残差不随偏移增大。若二维检测含噪或近共面导致求解不稳，原文以 15 像素重投影阈值与复用上一有效位姿做时间正则。对齐后逐点残差定义如下，其中帽子符号为对齐投影，\(Z\) 为有效点总数，单位为像素。

\[\mathrm{PI\text{-}LMD}_{t}=\frac{1}{Z_{t}}\sum_{i=1}^{n}m_{i,t}\left\|d_{t,i}^{\mathrm{gen}}-\hat{d}_{t,i}\right\|_{2},Z_{t}=\sum_{i=1}^{n}m_{i,t}.\]

#### 残差计量与鲁棒实现

该式为有效点平均欧氏距离，剥离全局头动后保留口唇与眼周等非刚性形变。若生成与记录仅差刚性转动，残差接近零，若存在张口或闭眼差异，残差随变形幅度增大。序列级指标对所有有效帧取平均，含复用姿态帧。与人体姿态的三维到三维普罗克鲁斯特对齐不同，此处采用三维到二维透视对齐，直接在图像空间评价，避免跨空间偏差。输出残差可直接比较不同随机采样的表情保真度，或作为监督信号回传以优化变形网络。

实现上需提升二维检测到三维参考，非 DYNAMITE 数据可用现成三维拟合获得参考点，但多视角聚合仍无法排除系统性视线估计偏差。极端情形下若有效点过少或求解失败，则复用上一帧位姿而非计入虚假大误差，首帧无有效位姿则跳过。若检测噪声增大，残差随之上升，证明该指标仅剥离刚性而不免疫检测噪声。附录合成实验以偏航俯仰偏移与嘴部按眼间距百分比形变验证了解耦，噪声标准差 0 至 5 像素范围内两者均上升。

### 确定性重建与随机生成各在何处获益、何处付出代价

#### 评测协议与公平性

评测采用特定身份协议，每人录制按时长 70%/10%/20% 划分为训练验证与测试，同一身份不同时段，固定划分供所有方法使用。人脸经 MediaPipe 检测裁剪至 512 × 512，眼口面掩膜由现成解析方法获得。TalkingGaussian 与 EDTalk 用官方实现在相同划分训练，其余保持原配置。标注适配方法 3 分支独立训练 50,000 步再联合微调 10,000 步，头部视线与眨眼生成器以教师强制单独训练并做 \(z\) 分数归一化。每个模型训练一次，随机结果对三次独立推理取平均。图像质量用峰值信噪比、结构相似性、感知距离与分布距离，口唇同步用同步网络置信分数，运动在确定性用记录姿态时报标准距离，随机时报姿态不变距离。

下表对比确定性设定，TalkingGaussian 保持原始语音驱动，适配方法额外以头部、视线、眨眼与面部运动标注驱动渲染，可视为重建上限对照。列方向已标箭头，数值精度保留原文，运动列在记录姿态下直接比较二维关键点。该对照检验额外监督是否改善保真度，而非检验随机生成能力。

| Method | Image Quality PSNR ↑ | Image Quality SSIM ↑ | Image Quality LPIPS ↓ | Image Quality FID ↓ | Lip Synchronization Sync-C ↑ | Motion LMD ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| TalkingGaussian (Li et al. 2024) | 33.667 | 0.959 | 0.023 | 15.294 | 4.105 | 3.1763 |
| Ours (deterministic) | 34.300 | 0.963 | 0.021 | 12.670 | 4.592 | 2.9950 |

在该表展示的 6 列中，适配方法数值均优于对照：峰值信噪比 34.300 相比 33.667，结构相似性 0.963 相比 0.959，感知距离 0.021 相比 0.023，分布距离 12.670 相比 15.294，同步分数 4.592 相比 4.105，关键点距离 2.9950 相比 3.1763。提升来自眼分支与额外监督，但此时头部与视线直接取记录真值，未考验由语音生成运动的一对多能力，代价是推理仍需真值条件，不能反映随机采样稳定性。

#### 随机生成对照

下表转入随机设定，头部、视线与眨眼均由语音生成，可能偏离记录轨迹，故运动改用姿态不变距离，避免惩罚合理姿态变化。EDTalk 以变分自编码器建模头部，适配方法以自回归归一化流与循环网络生成时序信号，分布距离与同步分数方向与前表一致。

| Method | FID ↓ | Sync-C ↑ | PI-LMD ↓ |
| --- | --- | --- | --- |
| EDTalk (Tan et al. 2024) | 17.808 | 4.873 | 6.536 |
| Ours (stochastic) | 15.074 | 4.363 | 6.222 |

在该表 3 列中出现分化：适配方法分布距离 15.074 相比 17.808 更低，姿态不变距离 6.222 相比 6.536 更低，但同步分数 4.363 相比 4.873 处于下风，未能同时最优。定性示例显示同一语音可采样出不同视线与头姿轨迹，生成视线覆盖宽广非退化范围并跟随记录分布。需注意生成结果缺乏人工平均意见分等主观评测，仅依赖图像与同步等客观代理，单次训练与三次采样平均也未报告方差与置信区间，跨身份泛化尚未验证。

### 标注增量与指标解耦是否成立

#### 标注增量与人类偏好机制

完整适配方法在随机设定分布距离 15.074 与姿态不变距离 6.222。正文记载的消融数值显示，取消专用眼分支退化为语音加头部双分支时，指标升至 15.555 与 6.505，推理时关闭眨眼条件则为 15.294 与 6.304，均差于完整模型。眼分支不仅编码视线方向，还建模眼周几何与关键点，缺失后残差增大。表明视线与眨眼标注在语音与头部之外提供有效监督，但消融未报告方差，且未单独分离头部与视线各自贡献。

为解释为何收集自然视线，人类偏好机制分析以标准化后的方面优势预测二选一选择，采用带 \(L2\) 正则的逻辑回归并以评分为聚类单位做 5,000 次自助估计比值比。下表展示多变量比值比与 95% 区间，预测变量均经 \(z\) 分数处理。

| Predictor | Multivariate OR [95% CI] |
| --- | --- |
| Eye movement | 59.26 [10.12, 105.15] |
| Head pose | 7.74 [ 2.67, 20.66] |
| Facial expression | 10.37 [ 3.10, 29.28] |
| Lip synchronization | 0.95 [ 0.30, 3.19] |

单列数值中眼动行 59.26 [10.12，105.15] 最高且下限远高于 1，头部 7.74 [2.67，20.66] 与表情 10.37 [3.10，29.28] 亦独立显著，口唇同步 0.95 [0.30，3.19] 区间包含 1 无关联，符合设计预期口唇按设计无差异。眼动每增加一个标准差，选择交谈片段的几率成倍提升，说明视线是偏好的主要机制。但样本仅 30 名评分者 60 次选择，区间较宽，眼动上限超 100 提示估计不确定性大，且刺激为真实录制而非生成结果，不能直接等同生成质量偏好。

#### 指标解耦的受控验证

为验证指标解耦，下图对比直接叠加记录关键点与刚性对齐后投影的差异。三行分别对应大姿态偏移示例，右侧标注每行姿态不变距离约 5 至 6 像素而标准距离高达 20 至 44 像素，底部汇总平均 15.5898 相比 6.9484。结合该图可判断残差来源是姿态还是表情。

[![原论文 Figure 8：Qualitative comparison of LMD and PI-LMD.](https://arxiv.org/html/2612.07516v1/pi-lmd.png)](https://arxiv.org/html/2612.07516v1/pi-lmd.png)

*论文图 8：直接叠加与刚性对齐投影下关键点误差的定性对照（原论文 Figure 8）。*

像素左侧为记录帧加蓝色二维检测，中间为生成头加记录二维点，蓝色点明显偏离面部轮廓，右侧为旋转对齐后品红投影点，贴合生成面部。第一行标准距离 37.34 而姿态不变距离 5.69，第二行 21.26 相比 6.41，第三行 44.37 相比 5.88，均显示刚性剥离后误差大幅下降。受控扰动进一步表明偏航俯仰正负 20 度范围内标准距离随偏移陡增而姿态不变距离几乎不变，嘴部按眼间距百分比施加形变时后者随幅度上升且跨偏航一致。噪声检查显示两者均随二维检测噪声标准差 0 至 5 像素上升，证明该指标仅剥离刚性而不免疫检测噪声。

### 假设边界、复现前提与选型建议

本篇采用特定身份建模假设，每个参与者独立训练一个模型，并在同一身份的保留语音段上评测，训练集、验证集与测试集按时长以 70%、10% 与 20% 划分且时间序列互不重叠，同一组固定划分供所有方法比较，暂不支持未见身份，未来工作拟向跨身份扩展。自然视线仅以头部坐标系下的连续三维方向向量表征多样性，将眼球朝向与刚性头部旋转分离，多视角估计聚合后再转换表达，未精细跟踪注视、扫视与微动的时间结构，时间层面与分布层面的自然度度量尚未补足。头部姿态与视线与语音仅弱相关，生成分布覆盖虽广但未量化分布距离，眨眼阈值与不应期仍为启发式规则。

部署层面原文未披露训练硬件、耗时、推理延迟、吞吐与显存占用，无实时系数与首帧延迟，流式分块、前瞻窗口与缓存策略未说明。执行过程方面，3 路高斯分支先独立训练 50,000 步再联合微调 10,000 步，头部姿态、视线与眨眼生成器用教师强制单独训练，头部姿态与视线按训练集统计量归一化，推理时先由音频得到眨眼与姿态，再结合音频与上述信号得到视线，最后连同音频一起驱动渲染，随机结果在三次独立推理运行上平均。评测将面部区域检测裁剪至 512 分辨率，对比方法 EDTalk 在原生 256 分辨率下评测图像质量与同步分数，重缩至 512 分辨率后评测姿态不变距离以匹配相机内参，跨分辨率处理可能引入公平性细节。单次训练、无方差与听众规模信息，失效案例仅提数值不稳而未系统展示伪影，跨身份与跨环境鲁棒性未评测。

复现前提方面，本次未确认代码权重数据可用，不得视为已公开。指定存储库为 4TU.ResearchData，受控免费申请，需签署许可并限于许可研究目的，不可无限制下载，因含可识别音视频与通用数据保护条例约束。序列划分标识与评测代码随发布提供，附录含标定、流程与合成噪声细节，面部标注经检测裁剪、多视角三角化与时域平滑得到，视线经多视角聚合、眨眼帧剔除与短间隙插值得到并附插值标记，可据 50,000 步加 10,000 步、教师强制与阈值复现训练逻辑，但优化器与学习率等超参原文未披露。

选型上若需确定性重建，可直接用记录姿态驱动渲染以获得上限保真度，眼、口与剩余面部分支分别承接视线眨眼、语音口动与面部其余运动，缺失眼分支或关闭眨眼条件会同时抬高图像质量距离与姿态不变距离。若需一对多随机生成，应采用姿态不变距离而非标准距离，先估计刚性变换再计量残差，避免惩罚合理头动，同时关注同步分数代价与眼分支必要性。研究者可对照眼动分布散点与定性示例，检查生成视线是否退化为均值或偏置，再决定是否引入额外时间与分布约束。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，帧率 30 fps，1 秒对应 30 帧，评测裁剪 512 × 512，EDTalk 原生 256 × 256 重缩放到 512 × 512 以匹配内参，音视频对齐误差小于 1/60 秒，相机同步偏差小于 6 微秒，曝光 3,399 微秒
- **训练与评测数据**：DYNAMITE 30 名参与者 18 名男性 12 名女性，16.5 小时 × 12 视角，4,096 × 3,008 30 fps，每人 27–39 分钟约 47 个片段，片段 1.9–625.4 秒中位数 34.1 秒，特定身份按时长 70%/10%/20% 划分，人类偏好 30 名评分者 60 次选择
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，三分支独立训练 50,000 步再联合微调 10,000 步，时序模块教师强制单独训练，单次训练随机结果三次采样平均
- **核心超参数与配置**：三分支独立 50,000 步联合 10,000 步，头部视线训练集统计 z 分数归一化，姿态不变距离重投影阈值 15 像素，刚性扰动正负 20 度，嘴部形变按眼间距百分比，眨眼类别加权二元交叉熵与阈值加不应期，优化器学习率批大小原文未披露
- **推理速度与部署开销**：原文未披露延迟吞吐显存与实时系数，推理按眨眼掩膜与头部先行再生成视线级联执行，随机采样自标准高斯累积增量，EDTalk 分辨率处理已说明
- **开源产物与协议状态**：本次未确认代码权重数据可用，不得视为已公开，指定存储库为 4TU.ResearchData 受控免费申请，需签署许可并限于许可研究目的，划分标识与评测代码随发布提供
- **附录与补充材料要点**：附录含采集标定三层高度立方支架与标定平均重投影 3–4 像素，标注三角化平滑与多视角球面平均，基座三阶段损失与归一化流眨眼细节，头部轴角与视线球面增量参数化，姿态不变距离复用伪代码与噪声检查，人类研究界面流程与逻辑回归机制分析

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.07516v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：12相机4K 30fps硬件同步多视角标定采集结合无脚本面对面问答，音视频误差小于1/60秒并提供3D地标头姿注视标注。

- 核心优势：DYNAMITE头姿与头坐标系注视偏航俯仰分布宽于读稿式MEAD与EmoTalk3D，约16.5小时×12视角30人规模支撑自然行为研究。

- 核心优势：PI-LMD经PnP刚体对齐剥离全局头动，受控正负20度旋转下几乎不变而随唇变形单调上升，且确定性FID由15.294降至12.670。

- 主要短板：基准仅人物专属同一身份时间切分未覆盖未见身份，且注视多视角聚合无独立眼动仪真值无法排除系统性偏差。

- 主要短板：未提及代码链接与模型权重，未给出数据集下载URL且无可验证HTTPS资源，仅承诺随数据集发布提供。

- 主要短板：随机基线EDTalk在256分辨率算FID而在512算PI-LMD口径不一致，Sync-C低于EDTalk未解释且仅平均3次推理无方差显著性。

---

[← 返回 2026-12-07 音频研究日报](/audio-research-portal/posts/2026-12-07/)
