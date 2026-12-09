---
title: "Sound-based Multi-Person 3D Pose Estimation"
date: 2026-11-29
draft: false
description: "针对多人声学信号叠加与相互反射导致难以归因的问题，SoundMHPE 以多尺度编码器分离时频特征并以逐帧查询解码器建模个体与交互，在 6 小时 AMP 数据集上以 106.5 mm 平均误差优于两基线，代价是结论仅在单一房间一至三人及无方差报告前提下成立。"
tags: ["数据集", "注意力机制", "时频分析", "音频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "仅用声音估计多人三维姿态的多尺度编码与逐帧查询"
paper_digest_original_title: "Sound-based Multi-Person 3D Pose Estimation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3961"
paper_digest_workbench_source_sha256: "beee1fafed8d8ae8a05fbb0944949544f39eef6a598edc44532350ff4ec66e69"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3961"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3848.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频理解"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多人声学信号叠加与相互反射导致难以归因的问题，SoundMHPE 以多尺度编码器分离时频特征并以逐帧查询解码器建模个体与交互，在 6 小时 AMP 数据集上以 106.5 mm 平均误差优于两基线，代价是结论仅在单一房间一至三人及无方差报告前提下成立。"
paper_digest_reader_sections: [{"heading":"只用声音估计多人三维姿态为何比单人难得多","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SoundMHPE 的主动声感知链路与编码解码总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多尺度频谱与逐帧查询如何拆分时间与人物维度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"AMP 数据集上的主结果与人数增加带来的误差变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融验证多尺度窗口与注意力拆分的有效性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Keio University, Yokohama, Kanagawa 223-8522, Japan"],"name":"Yusuke Oumi"},{"affiliations":["Keio University, Yokohama, Kanagawa 223-8522, Japan"],"name":"Yuto Shibata"},{"affiliations":["Keio University, Yokohama, Kanagawa 223-8522, Japan","Tokyo University of Science, Katsushika, Tokyo 125-8585, Japan"],"name":"Go Irie"},{"affiliations":["NTT, Inc., Keihanna Science City, Kyoto 619-0237, Japan"],"name":"Akisato Kimura"},{"affiliations":["Keio University, Yokohama, Kanagawa 223-8522, Japan"],"name":"Yoshimitsu Aoki"},{"affiliations":["Keio University, Yokohama, Kanagawa 223-8522, Japan"],"name":"Mariko Isogawa"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"76413949189a07e8292d87bfcdcbe264348d9ddb4d70ec5cadb4e8758533c275","url":"/audio-research-portal/client/papers/2026-11-29/conference-d2fcfbdd76ec4a62b8ae6420/citation.bib"},"citation.json":{"sha256":"0d20cc76e418f417ef249f8b558facbb3bf9bfa2b34e8a221636bd6d479ee3c8","url":"/audio-research-portal/client/papers/2026-11-29/conference-d2fcfbdd76ec4a62b8ae6420/citation.json"},"citation.ris":{"sha256":"88c941bcef92617976ac6f703ed8ab3b923f6168de2594dfc5305150c65b2bf1","url":"/audio-research-portal/client/papers/2026-11-29/conference-d2fcfbdd76ec4a62b8ae6420/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9fa2f443cab1be0cdf9d85509188b4a26e8e076d3246a9dca904239cd8bfd12e","url":"/audio-research-portal/client/papers/2026-11-29/conference-d2fcfbdd76ec4a62b8ae6420/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3961"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3961"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3848.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5e369cdb9df0cc613cb54e190c11ad40d72896278503a6495f0897eee90ee94e"
paper_digest_api_reader_plan_sha256: "7c438be77dab51bd168a55d65cefdade870a45100a3a6dbf226450647c9e74d4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6dbb27a554e40cb9a93c6044a7180a038c09dded8ff94a50d58d2ca4c9d6a348"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "892c66bd119226a7d91c29c17a7000b83848312de85c56582e1bdfb6eb89ab2e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2016fc468d06393b02e322b90b2504e5cbb2d536ce2d82b3803610e6fdd34f5a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b967adababbf664cc5aa7b28143d8eb49f5b2cc08292ec733ad6e7fecca0bd9a"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "d238aa267c18fc87d668efbb36c4b5673259911dc0edbef34d6a63fde75939df"
paper_digest_publication_view_derivation_sha256: "59b914ab6aa78bb042d58528c5f0074a24afc710b724e7970bed334329fa9e15"
paper_digest_publication_view_article_sha256: "56f349c008ac720d845662112bf2e75631e86c84477c198ec5c6b1fed3dab972"
---

# 📄 仅用声音估计多人三维姿态的多尺度编码与逐帧查询

> 英文题目：*Sound-based Multi-Person 3D Pose Estimation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3961`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3961) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3848.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yusuke Oumi：Keio University, Yokohama, Kanagawa 223-8522, Japan
- Yuto Shibata：Keio University, Yokohama, Kanagawa 223-8522, Japan
- Go Irie：Keio University, Yokohama, Kanagawa 223-8522, Japan；Tokyo University of Science, Katsushika, Tokyo 125-8585, Japan
- Akisato Kimura：NTT, Inc., Keihanna Science City, Kyoto 619-0237, Japan
- Yoshimitsu Aoki：Keio University, Yokohama, Kanagawa 223-8522, Japan
- Mariko Isogawa：Keio University, Yokohama, Kanagawa 223-8522, Japan

## 📌 核心摘要

**问题与瓶颈：** 本文处理主动声感知下的多人 3D 姿态估计，输入是一对扬声器发射时间拉伸脉冲（Time Stretched Pulse, TSP）后由 4 通道 Ambisonics 麦克风接收的声信号，输出是连续多帧中多人的 21 关节点三维坐标序列。单人时声变化可归因于个体运动，多人时多个运动相关变化在接收信号中叠加，加之人与人之间反射引入复杂传播延迟，直接的运动声学对应关系被遮蔽。RGB 方法怕遮挡、暗光与隐私问题，无线信号怕水与金属遮挡并在医疗与机舱等受限场景受限，既有声学方法仅支持单人，因而需要从重叠信号中解耦个体运动与帧间时序。

**核心思路与方法架构：** 本文保留 TSP 声源、对数梅尔谱表示与 DETR 式匈牙利匹配损失，增量在于多分辨率声谱编码与每人多查询时序解码。沿一条样本看，连续姿态帧对应的声信号按固定间隔 L 分段并经短时傅里叶变换与 Mel 滤波取对数得到谱，采样率与 L 绝对时长原文未披露，姿态真值为 20 fps。模型用窗口 L、2L 与 4L 配 Mel 组数 128、256 与 512 得到高时间、中间与高频率三种谱，再沿时间拼接并经线性层统一为 256 维嵌入，展平后送入 3 个编码器块。解码器为最多 15 个实例中的每一个分配 8 个姿态查询加 1 个实例查询，共 135 个查询，经 2 个解码器块的交叉注意力从声特征图中提取各帧姿态并经前馈网络回归坐标与置信度。编码器以时间自注意力与频率自注意力分别建模同分辨率时序与同段多分辨率关系，解码器以运动自注意力建模同一人跨帧动态，以交互自注意力建模不同人之间影响。模型用对应 24 帧的声信号同步估计后 8 帧，原文未声明因果、流式或实时约束，亦未说明冻结或预训练边界。

**关键实验与核心代价：** 主评测在自建 Acoustic Multi-person Pose 数据集上做跨组评测，训练用 2 组共 10 名受试者，测试用剩余 1 组共 5 名未见受试者，三折平均，指标为平均关节位置误差（Mean Per Joint Position Error, MPJPE，越低越好 ↓）、Procrustes 对齐后误差（Procrustes-Aligned MPJPE, PA-MPJPE，越低越好 ↓）与以头颈距离一半为阈值的正确关键点比例（Percentage of Correct Keypoints, PCKh@0.5，越高越好 ↑）。本文方法 MPJPE 为 106.5 mm，低于 Shibata 等的 121.7 mm 与 Yan 等的 119.9 mm，PA-MPJPE 为 65.0 mm，低于 71.5 mm 与 69.7 mm，PCKh@0.5 为 0.43，高于两基线的 0.36。关键消融显示去掉多尺度编码器后三项指标回退到 115.2 mm、67.5 mm 与 0.38，去掉时序姿态解码器后回退到 116.5 mm、69.0 mm 与 0.38，作者据此认为按帧分配查询的贡献最大。窗口选择中 L、2L 与 4L 组合优于更偏重时间的组合，高频分辨率被作者假设为对多人细微运动关键。跨模态 WiFi 验证用 0.27 s 序列即 T = 4，本文方法同样优于单帧与直接多帧扩展，后者出现明显退化。本任务为姿态回归，无人工主观听感对比，原文亦未披露训练、推理或部署成本实测。

**适用边界与深读导览：** 结论成立前提是固定房间、固定扬声器与麦克风布局、TSP 声源、1 至 3 人近距离活动与 20 fps 采集，未覆盖更大人数、强噪声与实时部署。反射特性改变的未见环境实验仅给出定性粗姿态图而无可核对数字，项目页 <https://oumi03.github.io/sound-mhpe/> 可对照可视化与基线差异。欲深究多尺度谱构造与四种自注意力划分可查下方方法概述和架构，欲核对基线、消融与窗口选择可查实验结果表格与相邻说明。

## 🔗 开源与复现资源

- 演示资源：<https://oumi03.github.io/sound-mhpe/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只用声音估计多人三维姿态为何比单人难得多

#### 感知路径与任务界定

在拥挤街道、工作间或救灾现场等多人群体共存场景中，以非接触方式获取多人三维姿态具有明确应用价值。基于 RGB 图像的方法易受遮挡与弱光影响，还存在隐私顾虑。基于无线信号的方法可穿透部分遮挡，却难以应对水体或金属遮挡，且在限制无线通信的医疗或机载环境中难以部署。声学信号不受光照影响，波长较长而具备绕射潜力，因而成为一种补充感知路径，但此前仅能处理单人情形。

本文任务是从主动声感知接收信号直接估计多人三维姿态序列。记第 j 个人的姿态序列为随时间变化的关节坐标集合，输入为对应姿态帧的声学波形，输出为每一帧每个人的 21 个关节点位置。与单人情形不同，多人观测是多个身体运动特征的叠加，声波在多个人体之间多次反射带来复杂传播延迟，难以将某段信号变化归因于某个人某时刻的动作，直接对应关系被掩蔽。

#### 重叠挑战与实现分工

已有声学姿态方法采用啁啾声或时间拉伸脉冲作为发射源，结合时序卷积或 Transformer 建模时间依赖，在单人受控条件下取得进展。但这些设计把一段时间内的运动压缩为单一表达，无法拆分重叠频谱中的细微个体差异，也未显式建模人物之间相互反射与人物内部随时间演化的耦合。当人数从 1 人增至 2 人或 3 人时，信号模糊与延迟混叠显著加剧，需要同时兼顾多分辨率时频表征与跨帧跨人物依赖的新结构。

由于此前不存在多人声学姿态数据，验证必须自建同步采集体系，用动捕系统提供真值，并设计跨受试者划分以检验泛化。评价采用平均关节位置误差及其经普氏对齐后的版本，以及以头颈距离一半为阈值的正确关键点比例。本文提出的 SoundMHPE 以声学多尺度编码器分离重叠特征，以时序姿态解码器联合建模个体演化与人物间交互，并在 6 小时同步数据集上对比两类基线，结论成立依赖于特定房间混响与受试者划分等前提。

执行过程从一对扬声器发出时间拉伸脉冲开始，4 通道环境麦克风同步接收，全指向与 3 个方向分量共同保留空间信息。波形按帧切分后并行经过窗口长度为 L、2L 与 4L 的短时傅里叶变换与对数梅尔映射，窄窗口对齐帧率以保留快速动态，宽窗口分辨多人运动引起的细微频谱起伏，滤波器组数量随窗口加倍形成互补。编码器用时间注意力处理同一分辨率内的连续性，用频率注意力融合同一段声音的不同分辨率；解码器为每个人准备 8 个逐帧查询加 1 个实例查询，共 135 个查询分别对应 15 个候选实例，前者以交叉注意力逐帧对齐特征，后者输出存在分数，运动注意力守住个人内部一致，交互注意力吸收人物间反射。

### SoundMHPE 的主动声感知链路与编码解码总览

SoundMHPE 采用主动声感知链路，一对扬声器持续发射时间拉伸脉冲信号，4 通道环绕声麦克风同步接收经人体反射与环境混响调制后的波形。接收信号按固定间隔 L 切分并经短时傅里叶变换与梅尔滤波组转为对数梅尔频谱，作为模型输入。模型一次估计连续 Nout = 8 帧姿态，为利用上下文而实际输入 Nin = 24 帧对应的声学长度，其中前 Nprev = 16 帧提供历史依赖，后 8 帧为待估计区间。

为建立直觉，先看主动感知与单人旧模型到多人新模型的对比示意。左侧为房间三维示意，墙面一对扬声器发出弧形声波，地面话筒装置负责接收，中部上方为随时间频率变化的发射波形，下方为 4 通道接收波形，右侧上下两路分别对应旧模型与 SoundMHPE 的输出差异，黄色箭头指示了估计失败位置。

[![原论文 Figure 1：We propose SoundMHPE, a sound-based multi-person 3D pose estimation method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/75cf2fc04d00/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/75cf2fc04d00/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：主动声感知链路示意，扬声器发射与麦克风接收分别驱动单人旧模型与多人 SoundMHPE 输出（原论文 Figure 1）。*

该示意左侧呈现 4 个白色人体模型与室内反射关系，墙上两个黑色扬声器向空间辐射多条淡紫色弧线，右下黑色话筒装置接收叠加信号。中部发射波形显示振幅随时间变化的啁啾形态，接收波形则为多通道交织的不规则振荡。右侧灰色方框内旧模型仅输出单个骨架并伴随黄色箭头所示偏差，下方编码器到解码器链路则同时输出 3 个蓝色骨架，直观表明多人拆分是本文实质增量。

在理解链路后，需要把握整体框架中编码器与解码器的分工。下图左侧为声学多尺度编码器分支，展示 3 种分辨率频谱与注意力堆叠，中部底部为 4 种自注意力划分策略，右侧为时序姿态解码器中的可学习查询与姿态序列输出，箭头标明了特征图到查询的交叉注意力方向。

[![原论文 Figure 2：Proposed framework for sound-based multi-person pose estimation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a945db7920f6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a945db7920f6/figure-2.png)

*论文图 2：SoundMHPE 总体框架，左侧多尺度编码器生成声学特征图，右侧解码器输出多人姿态序列（原论文 Figure 2）。*

总框架自左向右流动，声学信号经多尺度短时傅里叶变换得到高时间、高频率与中间分辨率 3 组频谱，统一嵌入维度后送入 Nenc = 3 层编码块，每块包含时间自注意力、频率自注意力与前馈网络，输出声学特征图。右侧解码器为 M = 15 个潜在人物各准备 Nout + 1 个可学习查询，经 Ndec = 2 层运动自注意力、交互自注意力、交叉注意力与前馈网络后，一路回归多帧姿态序列，另一路经线性层预测存在置信度，并以匈牙利匹配计算姿态与置信度损失。

### 多尺度频谱与逐帧查询如何拆分时间与人物维度

#### 多尺度频谱的构造与编码

声学多尺度编码器的关键是互补时间与频率分辨率。同一段 Nin × L 长度波形分别以窗口 L、2L 与 4L 做短时傅里叶变换，并配以 B = 128、2B 与 4B 组梅尔滤波，得到高时间分辨率谱、中间谱与高频率分辨率谱 3 组表示，其时间步数分别为 Nin、Nin / 2 与 Nin / 4，通道数均为 C = 4。沿时间轴拼接后经逐时刻线性层统一频率维至嵌入维度 E = 256，形成长度为 42 的时间通道序列，再展平为编码器查询，兼顾精细运动动态与微弱频谱扰动。

解码器为何需要为每个人准备多个查询，可从单查询与多查询的交叉注意力对比中理解。左侧单查询把多帧信息压缩为一个向量，右侧多查询为每一帧保留独立查询，矩阵中红色框强调对角时间对齐，右侧输出均为多帧骨架序列，差异在于中间注意力能否保留时序细节。

[![原论文 Figure 4：Cross-attention between queries and acoustic feature maps in TPD.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a945db7920f6/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a945db7920f6/figure-4.png)

*论文图 4：单查询压缩多帧与多查询逐帧聚焦的交叉注意力对比，红色框强调时间对齐（原论文 Figure 4）。*

该对比上方的特征图沿时间轴展开为 Nout 个时刻表示，左侧单个绿色查询需同时关注全部时刻的灰色注意力格，时序被折叠而难以定位反射到达时刻。右侧 Nout 个绿色查询沿纵轴展开，每个查询主要关注对角线附近对应时刻的特征，红色框标示的强关联使早期查询聚焦早期声学特征、晚期查询聚焦晚期特征。这种逐帧对齐保留了人物运动与声学延迟之间的细粒度对应，是处理扭转等微弱扰动动作的基础。

#### 逐帧查询与双轴注意力

时序姿态解码器进一步把自注意力拆为两轴。运动自注意力仅在同一人物的 Nout + 1 个查询内计算，提取个体内连续运动一致性。交互自注意力则在第 i 个人与剩余人物查询之间计算，显式捕捉多人反射与遮挡带来的相互影响。每人除 8 个姿态查询外另设 1 个实例查询，经线性层输出存在置信度，总查询数为 M × (Nout + 1) = 135。损失为姿态均方误差与置信度二元交叉熵之和，权重 λ = 0.5，并以匈牙利匹配对齐预测与真值。

编码器由 Nenc = 3 层堆叠，解码器由 Ndec = 2 层堆叠，全部参数在 AMP 数据集上从零训练，无冻结主干。优化采用 AdamW 优化器，权重衰减为 1 × 10-4，学习率为 5 × 10-5，共训练 500 个轮次。推理时模型一次前向输出 8 帧多人姿态，再按置信度阈值过滤多余候选，无自回归循环。由于输入包含历史声学上下文，连续滑动窗口即可保证相邻输出之间的平滑过渡。

### AMP 数据集上的主结果与人数增加带来的误差变化

#### 采集环境与评测口径

AMP 数据集共 6 小时同步数据，约 432,000 帧，包含 15 名受试者，其中男性 12 名、女性 3 名，身高覆盖 150 cm 至 181 cm。受试者分为 3 组，每组采集 72 分钟单人、24 分钟双人与 24 分钟 3 人数据，动捕以 20 fps 记录 21 个关节点。评价采用平均关节位置误差、经普氏对齐后的误差与以头颈距离一半为阈值的正确率，训练用两组共 10 人，剩余一组 5 人做跨受试者测试，三折平均。两类基线均在相同数据上从零复训以保证公平。

为理解数据来源，先看采集环境与受试者分布示意。左侧为房间实拍与话筒特写，可见桌上扬声器组合与身着动捕服的受试者，中部为扬声器与房间尺寸俯视，标注了 2.65 m 与 3.1 m 等距离，右侧为身高直方图与 3 组划分说明，橙色块与标注标明了设备与分组关系。

[![原论文 Figure 6：Experimental setup. (a,b) Our measurement environment consists of a set of speakers and a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/cfc74b89da45/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/cfc74b89da45/figure-6.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 6（出版显示裁切）。

*论文图 6：AMP 采集环境与受试者分布，房间布置尺寸与三组数据时长构成跨组泛化前提（原论文 Figure 6）。*

该环境为带地毯的室内空间，背景存在噪声与混响，左侧实拍中白色箭头指向桌上扬声器组合，红色框内为环绕声麦克风特写。中部俯视图标出扬声器距墙 1 m、房间进深 3.8 m 等几何，右侧直方图横轴为身高，纵轴为人数，150 cm 附近与 160 cm 至 182 cm 区间均有分布，注明的 3 组划分与每组 72 分钟加 24 分钟加 24 分钟的构成共同决定了跨组泛化的难度。

#### 主结果与人数及跨模态表现

下表对比了本文方法与两类基线的总体误差与正确率，数值越小表示位置误差越低，正确率越高越好，可直接读出多尺度与时序建模的综合收益。两基线分别为单人声学模型的扩展与 WiFi 模型的声学适配，均在相同数据上复训，公平性前提一致。

| Method | MPJPE PA-MPJPE PCKh [mm] (↓) | [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- |
| Shibata et al. [24] | 121.7 | 71.5 | 0.36 |
| Yan et al. [30] | 119.9 | 69.7 | 0.36 |
| Ours | 106.5 | 65.0 | 0.43 |

该表显示 SoundMHPE 以 106.5 mm、65.0 mm 与 0.43 全面优于两基线，相对单人声学改编基线的 121.7 mm 与 0.36，以及 WiFi 改编基线的 119.9 mm 与 0.36，差距在三列中方向一致。原文未报告方差、置信区间与听测规模，三折平均的具体波动未知，但三列均保持领先，支持多尺度与逐帧查询的总体有效性。

为考察人数增加的影响，下表将单人与 3 人两种极端设置分开报告，左侧三列为单人，右侧三列为 3 人，可观察误差随遮挡与反射复杂度上升的幅度。该对比沿用相同跨受试者划分，单人与 3 人数据分别评估，因而能分离人数本身的难度增量。

| Method | [mm] (↓) | Single-person [mm] (↓) | @0.5 (↑) | MPJPE PA-MPJPE PCKh MPJPE PA-MPJPE PCKh [mm] (↓) | Triple-person [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- | --- | --- | --- |
| Shibata et al. [24] | 111.3 | 65.8 | 0.39 | 124.5 | 73.3 | 0.39 |
| Yan et al. [30] | 108.7 | 64.1 | 0.40 | 122.4 | 71.2 | 0.38 |
| Ours | 95.0 | 58.9 | 0.47 | 111.2 | 68.1 | 0.44 |

单人时 SoundMHPE 为 95.0 mm、58.9 mm 与 0.47，3 人时为 111.2 mm、68.1 mm 与 0.44，仍在展示的六列数值中优于两基线对应设置。3 人误差高于单人，说明叠加与相互反射确使任务变难，但本文方法在 3 人时仍保持领先，两基线在 3 人时分别为 124.5 mm 与 122.4 mm，正确率分别为 0.39 与 0.38。

为检验结构对声学之外模态的通用性，下表在 WiFi 三维人体数据集上对比了原始单帧模型、简单扩展为 0.27 秒序列的诊断变体与本文方法，输入不再使用多尺度短时傅里叶变换而直接作用于信道状态特征。该设置保留了编码器解码器的注意力划分思想，可观察时序建模是否跨模态有效。

| Method | MPJPE PA-MPJPE PCKh [mm] (↓) | [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- |
| PiW (Single) | 127.4 | 71.5 | 0.13 |
| PiW (Multi) | 161.0 | 82.7 | 0.06 |
| Ours | 122.6 | 69.1 | 0.31 |

该表显示本文方法以 122.6 mm、69.1 mm 与 0.31 优于单帧原模型的 127.4 mm、71.5 mm 与 0.13，而简单扩展为序列的变体反而恶化至 161.0 mm 与 0.06，表明仅延长输入而不建模帧级对应不足以利用时序。尽管相对最优，0.31 的正确率仍远低于声学域的 0.43，说明跨模态迁移存在明显域差距，且该验证仅覆盖单一 WiFi 数据集与相同训练测试协议。

### 消融验证多尺度窗口与注意力拆分的有效性

#### 组件移除与注意力替换

为分离贡献，原文设置了去除声学多尺度编码器与去除时序姿态解码器的两组变体。前者仅用高时间分辨率单窗口频谱作为输入，后者为每人仅保留一个查询并由其回归全部 8 帧姿态与置信度，两者自注意力均退化为跨全部查询的标准形式。其余训练划分、优化器与评价指标保持不变，因而性能差异可归因于结构本身。

下表报告了完整模型与两种移除变体的误差与正确率，可直接比较多尺度表征与逐帧查询各自的增益大小。完整模型在三列中均为展示最优，两种变体虽优于外部基线但差距明显，说明两组件缺一不可，其中时序解码器的退化幅度更大，提示逐帧对齐更为关键。

| Method | MPJPE PA-MPJPE PCKh [mm] (↓) | [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- |
| Ours w/o AME | 115.2 | 67.5 | 0.38 |
| Ours w/o TPD | 116.5 | 69.0 | 0.38 |
| Ours | 106.5 | 65.0 | 0.43 |

完整模型的 106.5 mm、65.0 mm 与 0.43 明显优于去除多尺度编码器的 115.2 mm、67.5 mm 与 0.38，以及去除时序解码器的 116.5 mm、69.0 mm 与 0.38。后者退化幅度更大，表明为每一帧分配独立查询并经交叉注意力聚焦对应时刻特征，比仅依赖多分辨率频谱更为关键。两种变体正确率同为 0.38，仍高于外部基线的 0.36，说明任一组件单独存在即有收益，但叠加才能达到最优。

进一步地，原文将编码器与解码器的专用注意力分别替换为标准自注意力，以验证时间与频率、个体内与个体间拆分是否必要。下表左侧两列标明编码器与解码器各自采用的注意力组合，右侧三列为对应误差与正确率，便于定位收益来源。

| Encoder Decoder | MPJPE PA-MPJPE PCKh [mm] (↓) | [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- |
| Standard MSA+ISA | 111.7 | 65.1 | 0.40 |
| TSA+FSA Standard | 114.4 | 67.9 | 0.39 |
| TSA+FSA MSA+ISA | 106.5 | 65.0 | 0.43 |

仅解码器保留专用注意力时为 111.7 mm、65.1 mm 与 0.40，仅编码器保留专用注意力时为 114.4 mm、67.9 mm 与 0.39，均不及同时保留的 106.5 mm、65.0 mm 与 0.43。编码器端的时间与频率拆分避免了跨分辨率混叠，解码器端的运动与交互拆分避免了时序与人物间线索混杂，两者正交互补。原文未报告方差，但三列排序一致，增强了结论可信度。

#### 窗口组合的选择

窗口组合消融检验了时间与频率分辨率的权衡。下表对比了偏重高时间分辨率、折中范围、减少尺度多样性与本文 L、2L、4L 4 种配置，时间步数与频率维随窗口增大而此消彼长，可观察高频分辨率对多人细微扰动的关键作用。

| Window | MPJPE PA-MPJPE PCKh [mm] (↓) | [mm] (↓) | @0.5 (↑) |
| --- | --- | --- | --- |
| (L/4), (L/2), L | 118.5 | 69.6 | 0.37 |
| (L/2), L, 2L | 117.0 | 68.9 | 0.37 |
| L, 2L | 114.5 | 67.9 | 0.38 |
| L, 2L, 4L | 106.5 | 65.0 | 0.43 |

本文配置以 106.5 mm、65.0 mm 与 0.43 在展示的四行中全面最优，仅用两尺度的 114.5 mm 与 0.38 次之，而偏重细时间窗口的两种配置分别退化至 118.5 mm 与 117.0 mm，正确率均为 0.37。结果表明牺牲频率分辨率会显著损害对扭转、举臂等小反射面积动作的分辨。此外，原文在加隔板的新混响环境中仅给出定性可视，未报告定量误差，且双人与 3 人可视化中仍存在黄色箭头所示失败骨架，提示遮挡严重时仍有失效。

### 假设边界、复现前提与工程选型建议

#### 采集边界与复现要点

结论成立依赖于特定采集前提。AMP 在同一室内房间录制，虽含背景噪声与混响，但扬声器、麦克风与活动范围固定，隔板新环境仅做定性展示而无定量误差。受试者身高集中于 150 cm 至 181 cm，动作为行走、扭转与举手等随机组合，未覆盖更多人数、儿童体型、宽敞厅堂或强噪声户外，人数上限为 3 人，更密集遮挡下的表现未知。

复现需区分三件事。演示页当前可用，可对照现象与基线差异，但代码、权重与完整数据集是否公开下载在原文中未明确说明。训练超参数完整，包括 Nout = 8、Nprev = 16、B = 128、E = 256、Nenc = 3、Ndec = 2、M = 15 与 λ = 0.5，优化器与轮次清晰，但计算硬件型号与耗时未披露，方差与置信区间缺失，三折划分的受试者构成需按原文 3 组复刻才能对齐。

#### 选型含义与未来验证

工程选型上，若场景存在遮挡或弱光且允许主动发声，声学方案可作为 RGB 的补充，尤其对举臂等小幅度动作仍有分辨潜力。若环境限制发声或对混响极敏感，或需 4 人以上实时跟踪，则现有证据不足，应优先考虑视觉或无线方案并做现场标定。部署时需布置一对扬声器与 4 通道麦克风，一次输出 8 帧并依赖历史上下文，原文未披露延迟、吞吐与显存开销，实际实时性需实测。

从现有证据看，本文首次证明仅用声音同时估计多人三维姿态可行，多尺度编码器保留频率细节，逐帧查询保留时间对齐，双轴注意力分离个体与交互，三者在主表、消融与窗口对比中一致获益。未来需在多房间、大规模数据与更严格定量泛化测试中验证鲁棒性，并补充方差、失效分析与实时开销，才能走向实际部署。

比较条件上，主实验在 3 组受试者间轮换，以两组共 10 人训练，以剩余 5 人测试并对三折取平均，两个对照模型均在同一声学数据上重新训练。评价同时考察原始误差、经普氏对齐消除整体平移旋转尺度后的误差，以及以头颈距离一半为阈值的正确比例。窗口对比显示兼顾时间与频率的三尺度组合优于偏向窄窗口或仅用两尺度的变体，注意力消融显示编码器与解码器的分离设计均优于全局注意力。单人到 3 人误差有所上升但仍优于对照，双人扭转与 3 人举臂等小反射面积动作得以保留，跨模态验证略去波形相关的多尺度变换后仍取得增益，隔板新环境仅做定性展示。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：发射为时间拉伸脉冲信号，四通道环绕声麦克风，姿态 20 fps，梅尔滤波 B = 128，窗口 L、2L、4L，嵌入 E = 256，输入 Nin = 24 帧，输出 Nout = 8 帧，采样率与量化细节原文未披露
- **训练与评测数据**：AMP 数据集 6 小时约 432,000 帧，15 名受试者男性 12 名女性 3 名身高 150 cm 至 181 cm，每组 72 分钟单人加 24 分钟双人加 24 分钟三人，21 个关节点，20 fps 动捕真值，两组训练一组测试三折平均
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，训练 500 个轮次，学习率 5 × 10-5，优化器 AdamW，推理硬件与耗时未披露
- **核心超参数与配置**：Nout = 8，Nprev = 16，Nin = 24，B = 128，E = 256，Nenc = 3，Ndec = 2，M = 15，总查询 135，损失权重 λ = 0.5，AdamW 权重衰减 1 × 10-4，学习率 5 × 10-5，500 个轮次
- **推理速度与部署开销**：一次前向输出 8 帧多人姿态并按置信度过滤，延迟吞吐显存与参数量原文未披露，实时性需实测
- **开源产物与协议状态**：演示页当前可用，可查看现象与基线对比，代码权重数据集是否公开下载原文未明确说明，需以原文项目页为准
- **附录与补充材料要点**：原文未设独立附录，补充实验含隔板新混响定性展示与 WiFi 跨模态验证，未报告方差与失效定量分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.7/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.7/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3961`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3961) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3848.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同协议重训的两条适配基线对比中三项指标同时领先，MPJPE由约120mm降至106.5mm且为三折跨组平均。

- 核心优势：直接移除多尺度编码器与时序解码器均显著回退，任一侧退回标准注意力亦有损失，因果对应明确。

- 核心优势：在公开WiFi基准PiW上同样领先并如实报告直接多帧扩展退化，显示跨模态复用潜力。

- 主要短板：表1将声学限制写作隔音室而正文称房间存在噪声与混响，存在表文口径自相矛盾问题。

- 主要短板：绝对采样率、L时长、批量、硬件与置信度阈值未披露，复现关键配置缺失较多。

- 主要短板：隔板改变反射的未见环境实验仅有定性粗姿态图而无定量数字，且缺少方差与显著性分析。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
