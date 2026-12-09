---
title: "Structured-Noise Masked Modeling for Video, Audio and Beyond"
date: 2026-12-08
draft: false
description: "针对随机掩码忽视视频时空连续与声谱时频结构的问题 本文以预计算的三维绿噪声 Green3D 与正则化蓝噪声 R-BN 替换随机掩码 在保持结构与超参数不变下于 SSv2 上提升 1.2 个百分点并在 DAVIS 聚类提升约 8.7 个百分点 且不增加训练计算 但增益依赖同构对比与模态匹配并存在个别子项未胜出。"
tags: ["自监督学习", "音视频", "音频分类", "视频动作识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构化噪声掩码如何对齐视频与音频的模态结构"
paper_digest_original_title: "Structured-Noise Masked Modeling for Video, Audio and Beyond"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3560"
paper_digest_workbench_source_sha256: "c6a7be45201e68909a080d8f37b27589173d3872fd60f9aeb8768d603106e7e4"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3560"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频动作识别"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对随机掩码忽视视频时空连续与声谱时频结构的问题 本文以预计算的三维绿噪声 Green3D 与正则化蓝噪声 R-BN 替换随机掩码 在保持结构与超参数不变下于 SSv2 上提升 1.2 个百分点并在 DAVIS 聚类提升约 8.7 个百分点 且不增加训练计算 但增益依赖同构对比与模态匹配并存在个别子项未胜出。"
paper_digest_reader_sections: [{"heading":"随机掩码为何在视频时空与声谱时频结构上形成监督错位","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以预计算结构化噪声替换随机掩码的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三维绿噪声掩码如何在时间上平滑演化","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"正则化蓝噪声如何实现声谱可见块的均匀散布","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"动作识别与音视频联合增益在同构对比下是否成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"颜色与维度消融如何证明适度重建难度最有效","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"模态对齐掩码的适用边界、复现前提与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Amsterdam, The Netherlands"],"name":"Aritra Bhowmik"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Carlos Hinojosa"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Fida Mohammad Thoker"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Bernard Ghanem"},{"affiliations":["University of Amsterdam, The Netherlands"],"name":"Cees Snoek"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b73dd8b04941e837f28edb28c18f4e6a5c5da60856c5b33f1074df4eea1116e5","url":"/audio-research-portal/client/papers/2026-12-08/conference-b48b22b3de51e9341b08395e/citation.bib"},"citation.json":{"sha256":"0418249f4e08718bcb0ff000515cd5d9245b356cd35ed67ebd80f589ec21a16d","url":"/audio-research-portal/client/papers/2026-12-08/conference-b48b22b3de51e9341b08395e/citation.json"},"citation.ris":{"sha256":"67b2462157c9d4353982faca6711897363986acd7126eaed68f149c308db9bd0","url":"/audio-research-portal/client/papers/2026-12-08/conference-b48b22b3de51e9341b08395e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d341e6769641e7d99dfe1c112715f300127b4ad2b6b3360721ed35d42086d31f","url":"/audio-research-portal/client/papers/2026-12-08/conference-b48b22b3de51e9341b08395e/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3560"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3560"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "435cbdbbf43fbde13b778fa15d9c289756df1e5ff39f8ab83ad1f48184d60d80"
paper_digest_api_reader_plan_sha256: "409ae0be5301abd17a98f704c7002d5b9b7e69292961913e888f67d20a2c8a8d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4b58e7e4550292adbecd57baf76e18d0bd761fa0b23f938ab0029cc3e626a18f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b9dba7ba3a2e52ff0e4c8847203d450f50373dfaecc8affd345c66109a8aab96"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "77f5157cc60fbf557e0f7462d8ad46fef178dc609c83b0eff2ea8c3befbed1f8"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ece5ed870151ca75ca7e528f5476e87e6aac25bc5f4c3aa83d0d9a9e17bb8f73"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.video-action-recognition","label":"视频动作识别"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "36cd32ec977fd7ed3b1d99152bf9789d23742e15cd1815410a3ee3f533aa693a"
paper_digest_publication_view_derivation_sha256: "7576cb109c65565135c806586dc1a3c77ecd4eff06de6766ea013c027e8e6d74"
paper_digest_publication_view_article_sha256: "afc9f26db7d6c949ffa8adf830a593a27506b95079059d72388547beb38e2ca5"
---

# 📄 结构化噪声掩码如何对齐视频与音频的模态结构

> 英文题目：*Structured-Noise Masked Modeling for Video, Audio and Beyond*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3560`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3560) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 7.1/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Aritra Bhowmik：University of Amsterdam, The Netherlands
- Carlos Hinojosa：King Abdullah University of Science and Technology, Saudi Arabia
- Fida Mohammad Thoker：King Abdullah University of Science and Technology, Saudi Arabia
- Bernard Ghanem：King Abdullah University of Science and Technology, Saudi Arabia
- Cees Snoek：University of Amsterdam, The Netherlands

## 📌 核心摘要

**问题与瓶颈：** 自监督掩码建模把视频片段或音频语谱图切分为 token，遮蔽其中一部分后训练编码器解码器重建缺失内容，从而学习无需标签的表示。主流做法采用均匀随机丢弃 token，忽视了模态本身的结构特性。视频具有空间聚集与时间连续性，语谱图具有时间频率能量分布，随机管状或散点掩码会打断连贯结构，使重建监督偏离有效上下文。已有自适应掩码依赖语义、注意力、光流或运动向量，需要启发式规则、辅助网络或额外监督，带来计算开销并难以跨模态复用。

**核心思路与方法架构：** 与随机管状掩码相比，本文的增量是用与数据无关的有色噪声滤波生成模态对齐的结构化掩码，其余编码器解码器结构与重建目标保持不变。一条视频样本被切分为时空 token 后，三维白噪声经两个三维高斯核滤波相减得到中频 Green3D 噪声，阈值化生成随时间平滑演变的掩码，编码器仅处理可见 token，解码器重建全部输入并以均方误差训练，训练后解码器丢弃而编码器微调。一条语谱图样本对应二维时频 token，初始噪声阈值化得到候选掩码，再按四个方向可见块计数加权求和得到聚集分数，迭代保留分数最低的候选以均匀分散可见块，即正则化蓝噪声掩码。音视频联合训练时视频分支使用 Green3D 掩码而音频分支使用正则化蓝噪声掩码，所有掩码离线预计算为张量并经翻转、归一化和缩放匹配输入体，无需在线估计且训练流程不变，直接针对随机掩码与模态频谱失配的根因。

**关键实验与核心代价：** 在 SSv2 动作识别上，以 top-1 准确率为指标，VideoMAE 基线为 69.6，加入 Green3D 后为 70.8，高于基线，跨域 K400 预训练 SSv2 微调设置下基线为 68.5，本文方法为 69.7，同样高于基线，SIGMA 基线在 SSv2 上为 71.2，加入 Green3D 后为 72.0，高于基线，K400 上则从 81.5 变为 82.1。在音频分类上，AudioMAE 基线在 AS-20k 上为 36.1，加入正则化蓝噪声后为 36.8，高于基线，ESC-50 上从 94.1 变为 94.6，无监督视频对象分割 DAVIS 聚集评估中平均交并比从 29.5 变为 38.2，高于基线。关键消融显示视频端 Green 掩码在小规模 Kinetics 与 SSv2 上优于蓝噪声与红噪声，音频端蓝噪声优于绿噪声与红噪声，而正则化蓝噪声优于原始蓝噪声，三维 Green3D 优于逐帧二维 Green。代价方面掩码均为离线预计算，论文声称无额外计算开销，但未提供实测延迟、吞吐或显存数据，任务均为分类与分割准确率，未涉及人工主观听测。

**适用边界与深读导览：** 结论成立前提是 ViT-B 骨干、800 轮视频预训练及所列公开基准的离线预训练微调流程，未覆盖流式处理、端侧部署与强遮挡下的失效分析。音视频增益在 VGGSound 联合训练中一致但幅度较小，跨域泛化依赖 SEVERE 协议，其中 UCF-RC 为误差越低越好。深究三维高斯滤波公式、正则化优化伪代码与频域分析可查阅下方方法与消融章节及原文附录。

## 🔗 开源与复现资源

- 论文所列链接：<https://carloshinojosa.me/project/structured-noise-masking> → <https://carloshinojosa.me/project/structured-noise-masking/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 随机掩码为何在视频时空与声谱时频结构上形成监督错位

掩码建模把输入切分为互不重叠的块，随机遮挡其中一部分，仅用可见块经编码器编码，再由解码器重建完整输入，并以重建误差作为自监督信号。这一范式在图像、视频与音频上均有成功应用，典型实现按固定掩码率均匀丢弃块。做法简单且经验效果较强，但隐含了位置等价的假设，没有利用图像的空间相干、视频的时间连续以及声谱在时间与频率轴上的结构化能量分布，容易把语义完整区域整体遮挡或切碎。

从输入输出看，视频样本为时空体，音频样本为时频声谱，模型输入均为块嵌入序列 \(X_{p}\)，输出为重建信号 \(\hat{X}\)，掩码 \(M\) 决定可见与被遮挡集合。自然视觉与音频信号具有明显的频域结构，例如视觉信号近似服从 1 / f 谱统计，声谱能量集中于低中频并沿时间谐波延展。掩码自身的空间排布同样具有频谱特性，信号谱与掩码谱的相互作用会影响重建难度，进而影响表征质量，而纯随机掩码无法控制这一相互作用。

#### 从固定规则到滤波白噪声

已有改进分为两类。数据驱动掩码依据注意力、语义部件或光流选择遮挡位置，例如自适应时空选择与运动引导掩码，在动作识别上有效，但需要光流估计、预训练语义或额外网络，带来明显计算负担，原文提到 MGMAE 约为 VideoMAE 的 1.5 倍耗时。数据无关掩码采用固定规则，例如分块网格与频带遮挡，虽无额外监督，但难以兼顾视频的时空演化与音频的时频覆盖。ColorMAE 虽用滤波白噪声生成二维结构化掩码，却局限于静态图像，未解决时间相干与谱结构问题。

面向视频的三维绿噪声先对白噪声做高斯滤波再相减，得到中频为主的结构，即 \(n_{g} = G_{\sigma_{1}} * n_{w} - G_{\sigma_{2}} * n_{w}\)，其中 \(\sigma_{1} \lt  \sigma_{2}\) 分别保留细节与去除高频。每个序列在 0.5 至 2 范围内随机采样尺度组合，形成多样但仍居中的时空频带，避免固定参数导致的过静或过碎。掩码由掩码函数按目标比率阈值化生成，随时间平滑演化，既保留空间成团，又维持帧间连续，从而加大重建难度并引导模型学习时间动态。低频为主的红噪声生成大面积平滑遮挡，高频为主的蓝噪声生成细碎遮挡，中频绿噪声则在两者之间取得平衡，更贴合视频的中频时空统计。

#### 模态对齐的掩码生成分工

面向音频的正则化蓝噪声先按目标比率阈值化得到 K 个候选掩码，再逐位置优化均匀性。对每个随机遍历的空间位置，考察其邻域窗口内沿水平、垂直与两条对角共 4 个方向的可见块计数，以权重均为 1 的加权和作为聚集得分 \(S_{P}^{i}\)，保留得分最低的候选在该位置可见，其余置零。迭代直至每个掩码的可见块数达到 \((1 - \gamma) N\)，最终可见块在时间与频率轴上分散覆盖，减少成团与大面积空洞，更贴合声谱精细谐波结构。该过程不观察声谱内容，仅通过分离约束改善覆盖，因此仍属于数据无关策略。

本文的核心问题是，能否在不观察数据、不增加训练计算的前提下，仅通过过滤白噪声得到与模态归纳偏置对齐的掩码。作者提出面向视频的三维绿噪声掩码 Green3D 与面向音频的正则化蓝噪声掩码 R-BN ，并在音视频联合框架中组合使用。关键约束是即插即用，即保持 VideoMAE 、 SIGMA 、 AudioMAE 、 MaskSpec 与 CAV-MAE 的结构与超参数不变，仅替换掩码生成函数，并在相同划分与指标下与随机掩码公平对比。

### 以预计算结构化噪声替换随机掩码的总体流程

与最近基线相比，本文的实质增量不在编码器解码器结构，而在掩码生成函数 \(\eta\) 。原有基线对白噪声 \(n_{w}\) 阈值化得到随机掩码，本文先用高斯核 \(G_{\sigma}\) 对白噪声滤波，得到偏重低频的红噪声、偏重高频的蓝噪声与居中的绿噪声，再阈值化为结构化掩码。训练目标、主干与优化设置均保持不变，掩码作为张量预计算并在训练时复用，因此原文强调不引入额外计算开销，这是与运动引导与自适应掩码的根本区别。

信号规格方面，原文未披露采样率、帧长步长与通道细节，可复述的规格是掩码张量层面。视频 Green3D 掩码以 N × 64 × 64 × 64 形状预计算，经随机翻转、归一化与重采样匹配至 14 × 14 × 8 的输入体。每次序列在 0.5 至 2 范围内随机采样两个高斯尺度 \(\sigma_{1}\) 与 \(\sigma_{2}\) ，保证中频多样性。音频侧对声谱块操作，预训练掩码率为 80% ，微调时为 30% ，视频最优在 90% 附近，音视频联合均为 75% ，嵌入维度与块划分原文未披露。

要建立颜色与掩码形态的直觉，可先对照二维示例中 4 种噪声的可见块分布，再理解三维与优化版本的动机。下段原图并排展示了随机、蓝、绿、红 4 种掩码的空间聚集程度差异，灰色为遮挡块，浅色为可见块。

[![原论文 Figure 1：Generated masks from 2D random, blue, green, and red noise.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ac900d46c7c0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ac900d46c7c0/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 1（完整原页）。

*论文图 2：二维随机蓝绿红四种噪声掩码的空间形态对比，灰色遮挡浅色可见（原论文 Figure 1）。*

原图显示，随机掩码的可见块分散但仍有偶发成团，蓝掩码的可见块更细碎均匀，绿掩码形成中等尺度的团块，红掩码则形成大片连续可见区。这一排序对应频域直觉，即红保留低频导致大尺度平滑，蓝增强高频导致细粒度分散，绿居中形成团簇。视频需要兼顾空间成团与时间平滑，音频需要均匀覆盖时频，二者的最优颜色因此不同，后续消融将验证这一判断。

### 三维绿噪声掩码如何在时间上平滑演化

视频掩码需同时满足空间成团与时间连续。传统随机管掩码在时间轴上完全复制同一二维掩码，虽保证严格一致，却无法随运动演化。 Green3D 将二维绿噪声公式推广至 3 维，用三维白噪声张量 \(n_{w}\) 与两个三维高斯核卷积相减得到中频噪声 \(n_{g}\) 。较小 \(\sigma_{1}\) 保留细节，较大 \(\sigma_{2}\) 去除高频，二者差值保留中频。若固定尺度，掩码多样性不足，或过于静态或过于抖动，因此每次在 0.5 至 2 内随机采样尺度对，形成集成式的三维绿噪声，再经 \(\eta\) 按掩码率阈值化。

下段原图用 t 至 t + 4 的连续 5 帧展示了 Green3D 的实际效果，上排为原始婴儿视频帧，下排为仅保留可见块的重建视角，蓝色描边标出可见区域，黑色箭头表示时间演化。观察可见块轮廓如何逐帧形变而非突变，有助于理解平滑性的含义。

[![原论文 Figure 2：Unlike traditional random tube masking, which enforces strict temporal consistency, our proposed…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f1154917fb4d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f1154917fb4d/figure-1.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：三维绿噪声掩码在连续五帧上的平滑演化，上排原视频下排可见块分布（原论文 Figure 2）。*

原图显示，下排 3 个主要可见团块在 5 帧内位置与形状连续变化，没有出现整块突然消失或跳变，既保留了每帧内的空间聚集，又实现了帧间的渐进漂移。与严格复制的管掩码相比，这种结构化随机演化迫使模型追踪运动连续性，而非记忆静态位置。原文因此认为更难的重建模式能促进时空建模，并在 SSv2 这类强调细粒度时间交互的数据上带来更明显的增益。

训练与推理路径上， VideoMAE 重建原始像素， SIGMA 预测 DINO 特征并用 Sinkhorn 匹配损失约束，主干均为 ViT-B ，预训练 800 个周期后丢弃解码器，仅微调编码器做动作分类。掩码在训练前预计算，训练时仅做翻转与尺寸适配，不参与梯度更新，不增加前向计算。部署时同样查表取掩码即可，无需光流或辅助网络，这是其可直接替换随机管掩码而保持成本不变的关键。

### 正则化蓝噪声如何实现声谱可见块的均匀散布

音频声谱的团块遮挡并不对应有意义的时频事件，均匀散布的可见块更能覆盖谐波与瞬态。朴素蓝噪声由白噪声减去高斯平滑得到，虽偏重高频，但仍会残留小团簇。 R-BN 先按目标掩码率阈值化得到 K 个候选掩码，再在每个位置 P 的 \(\Delta \times \Delta\) 窗口 \(U_{P}^{i}\) 内统计 4 个方向的可见数 \(d_{1}^{i}\) 至 \(d_{4}^{i}\) ，加权求和得到聚集分数 \(S_{P}^{i}\) ，每次选择分数最小的候选保留该位置为可见，直至可见数达到 1 减 \(\gamma\) 与总数 \(N\) 的乘积。权重 \(w_{1}\) 至 \(w_{4}\) 默认均为 1 ，处理顺序随机化以避免方向偏置。

下段原图分三部分说明了该优化过程，左侧 a 为窗口与 4 个方向的示意，中部 b 为优化前的初始掩码与成团示例，右侧 c 为优化后的均匀掩码与覆盖示例，并配有声谱重建的可视化。重点观察红蓝方框内可见块的密度变化，即可把握正则化的作用。

[![原论文 Figure 3：a Illustration of the metric used to determine the concentration of visible patches in a window U…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c406f51adef4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c406f51adef4/figure-3.png)

*论文图 3：正则化蓝噪声的窗口度量与优化前后掩码均匀性对比及声谱覆盖（原论文 Figure 3）。*

原图显示， a 图中水平、垂直与两条对角线共同度量局部拥挤， b 图初始掩码中红框与蓝框内均出现 2 × 2 以上的可见聚集，对应声谱图上能量集中的亮斑扎堆，覆盖不均。 c 图最终掩码中同位置的可见块被打散为孤立单块，声谱亮斑分布更分散。原文指出这种均匀性减少了不期望的成团，改善了时间与频率双轴的覆盖，特别有利于需要精细时频覆盖的识别任务。

音视频联合时，视频分支沿用绿掩码保持帧内结构与帧间一致，音频分支采用 R-BN 保证均匀覆盖，二者在 CAV-MAE 框架内各自按 75% 掩码率独立生成。预训练数据为 VGGSound 约 200,000 个片段，共 309 类，训练 25 个周期，其余结构不变。参数冻结边界清晰，即掩码生成器无可学习参数，编码器解码器正常更新，评测时丢弃解码器，分别测试仅音频、仅视频与音视频融合 3 种输入，验证单模态与跨模态对齐是否同时改善。

### 动作识别与音视频联合增益在同构对比下是否成立

#### 同构训练下的视频动作对比

评测公平性建立在同构替换上，主干均为 ViT-B ，预训练均为 800 个周期，微调与评测协议与原文基线一致。视频在 Kinetics-400 与 Something-Something V2 上报告 Top-1 准确率，前者含 240,000 个训练与 20,000 个验证视频，后者含 169,000 个训练与 25,000 个验证片段，分割在 DAVIS 与 YouTube-VOS 上报告平均交并比，方向均为越高越好。音频与音视频同样保持结构与数据划分不变，仅替换掩码，并在当前可用的 AudioSet 切分上以星号标注重测。下表完整保留原文视频动作识别主结果，含随机与运动引导基线，用于核查 Green3D 相对各自基线的增量。

| Method | Masking Type | SSv2 Pretraining Data-independant Data-adaptive SSv2 Top-1 |  | K400 Pretraining SSv2 Top-1 K400 Top-1 |
| --- | --- | --- | --- | --- |
| VideoMAE Random | - | 69.6 | 68.5 | 80.0 |
| VideoMAE + Our masking Green3D | - | 70.8(+1.2%) | 69.7(+1.2%) | 80.5(+0.5%) |
| CMAE-V Random | - | 69.7 | - | 80.2 |
| OmniMAE Random | - | 69.5 | 69.0 | 80.8 |
| MME Random | - | 70.0 | 70.5 | 81.5 |
| MGM - | Motion | 70.6 | 71.1 | 80.8 |
| MGMAE - | Motion | 71.0 | 68.9 | 81.2 |
| SIGMA Random | - | 71.2 | 71.1 | 81.5 |
| SIGMA + Our masking Green3D | - | 72.0(+0.8%) | 71.8(+0.7%) | 82.1(+0.6%) |

数字显示， VideoMAE 加 Green3D 在 SSv2 同域与跨域上均由 69.6% 与 68.5% 提升至 70.8% 与 69.7% ，原文标注为 +1.2% ，实为 1.2 个百分点， K400 同域由 80.0% 升至 80.5% 。 SIGMA 加 Green3D 由 71.2% 、 71.1% 与 81.5% 升至 72.0% 、 71.8% 与 82.1% ，增量为 0.8 、 0.7 与 0.6 个百分点。在展示的三列中 SIGMA 加本文掩码均为最高，且 VideoMAE 加 Green3D 已接近运动引导方法，但未在所有列全面超越，例如 MGM 在跨域上仍达 71.1% ，说明增益成立的前提是同框架同数据对比，而非跨框架绝对最优。

#### 音视频联合与分割可视化

音视频部分在 VGGSound 上预训练 25 个周期，掩码率双模态均为 75% ，评测分为仅音频、仅视频与音视频融合 3 种。基线包含 MBT 与 CAV-MAE 重测版本，后者以星号标记为当前条件下复现。下段占位符对应原表精简子集，保留全部三列与四行，用于核查单模态与融合是否同时改善。

| Method Audio | Video | Audio-Video |
| --- | --- | --- |
| MBT 52.3 | 51.2 | 64.1 |
| CAV-MAE∗ 58.5 | 45.6 | 64.3 |
| CAV-MAE + Ours 59.1(+0.6%) | 46.4(+0.8%) | 64.9(+0.6%) |

展示的三行中， CAV-MAE 加本文掩码在音频列由 58.5% 升至 59.1% ，融合列由 64.3% 升至 64.9% ，视频列由 45.6% 升至 46.4% ，三处增量分别为 0.6 、 0.6 与 0.8 个百分点。但视频列最高仍是 MBT 的 51.2% ，说明结构化掩码改善了 CAV-MAE 自身，却未抹平跨架构差距，这是重要的未胜出项。无人工听测参与，均为分类准确率，不涉及神经代理指标的背离问题。要直观理解分割增益，可看下段 DAVIS 定性原图，重点对比同一骆驼在第一帧与第七帧的红色预测区与绿色背景的边界贴合度。

[![原论文 Figure 4：Qualitative results on DAVIS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c406f51adef4/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/c406f51adef4/figure-4.png)

*论文图 4：DAVIS 骆驼序列上真值与两种方法的分割对比，右侧本文方法边界更贴合（原论文 Figure 4）。*

原图显示，左侧真值中骆驼轮廓完整，中部 VideoMAE 的红色预测大面积溢出至围栏与地面，且第一帧与第七帧的溢出形态不一致，时间连续性较差。右侧标为“VideoMAE + Ours”，即在 VideoMAE 中使用论文的 Green3D 掩码。该组的红色区域紧贴骆驼身体，腿部与驼峰边界更锐利，2 帧形态基本一致，仅腿间留有小孔洞。这一现象与定量上 DAVIS 聚类约 8.7 个百分点的提升相互印证，表明掩码带来的物体连续性确能转化为可视的分割质量。

### 颜色与维度消融如何证明适度重建难度最有效

消融在更小的数据子集上进行，以降低计算成本，视频用 mini-Kinetics 取 K400 的 25% 与 mini-SSv2 取 SSv2 的 50% ，音频用 AS-20k 与 ESC-50 ，报告重建损失与下游准确率。颜色对比固定掩码率，仅改变噪声滤波类型，以分离频偏置的影响。下表完整保留原文颜色与维度对比，上半为音频蓝与正则蓝，下半为视频管掩码、二维绿与三维绿，含重建损失与准确率四列，用于判断难度与效果的关系。

| Masking type Lrecon |  | AS-20k | ESC-50 |
| --- | --- | --- | --- |
| Blue | 0.45 | 36.5 | 94.2 |
| R-BN | 0.49 | 36.8 | 94.6 |
| Masking type Lrecon mini-Kinetics mini-SSv2 |  |  |  |
| Tube | 0.67 | 51.6 | 52.8 |
| Green2D | 0.73 | 51.9 | 52.9 |
| Green3D | 0.60 | 52.7 | 54.5 |

上半显示，音频上朴素蓝噪声损失为 0.45 ， R-BN 略升至 0.49 ，但 AS-20k 由 36.5% 升至 36.8% ， ESC-50 由 94.2% 升至 94.6% ，说明适度增加难度并强制均匀散布有助于时频覆盖。下半显示，视频上管掩码损失 0.67 ，二维绿 0.73 ，三维绿降至 0.60 ，而 mini-Kinetics 与 mini-SSv2 上三维绿分别达 52.7% 与 54.5% ，均为最高，证明简单复制二维掩码忽略时间关系，显式三维相干才是关键。下表进一步在细粒度与分割上对比三维颜色，检验结论是否稳定。

| Method | Gym99 FX-S1 UB-S1 Charades YTVOS DAVIS YTVOS |  | SEVERE |  | Clustering |  | Overclustering | DAVIS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Random | 72.0 | 35.7 | 71.3 | 14.2 | 29.7 | 25.3 | 56.2 | 43.9 |
| Red3D | 72.5 | 37.5 | 73.0 | 15.4 | 31.2 | 25.9 | 54.7 | 48.6 |
| Blue3D | 73.4 | 34.7 | 69.3 | 15.8 | 31.3 | 25.5 | 55.6 | 44.1 |
| Green3D | 75.4 | 38.5 | 72.6 | 16.0 | 32.9 | 27.3 | 60.0 | 50.9 |

八列中 Green3D 在七列上最高，例如 Gym99 达 75.4% ， FX-S1 达 38.5% ， Charades 达 16.0% ，两组聚类与过聚类分割也以 32.9% 、 27.3% 、 60.0% 与 50.9% 领先。但 UB-S1 列上 Red3D 以 73.0% 高于 Green3D 的 72.6% ， Blue3D 在部分列亦有竞争力，说明 Green3D 并非在每一子项全面高于，这是必须保留的例外。总体上，中频三维结构在细粒度动作与物体连续性上最稳健，符合视频中频统计的动机。

掩码率消融显示，视频在 80% 至 90% 区间随比率上升而改善，峰值在 90% 附近，音频峰值在 80% 附近，与基线趋势一致，细节见附录表格。逐帧独立二维绿的对照在 mini-Kinetics 与 mini-SSv2 上仅得 51.7% 与 53.1% ，与管式二维绿的 51.9% 与 52.9% 相近，均低于三维绿，说明单纯增加帧间多样性不够，相干三维结构才是增益来源。原文未报告方差、置信区间与听测规模，分类准确率均为单点估计，失效案例仅以分割可视化呈现，这是解释结论时需保留的不确定性。

### 模态对齐掩码的适用边界、复现前提与选型建议

结论成立依赖 3 个前提。其一，同构替换，即结构、数据、周期与评测协议完全一致，仅换掩码，跨架构比较仅供参考。其二，模态匹配，即视频用中频三维绿噪声，音频用均匀蓝噪声，颜色不可互换，原文已证绿噪声用于音频无益，红噪声在视频与音频上均因过难而下降。其三，任务类型，增益在需要时空连续与时频覆盖的分类、细粒度与分割上稳定，在 K400 这类偏重空间语义的数据上增量较小，UB-S1 上甚至被红三维反超，说明不存在普适最优。机制上三维绿噪声负责帧间平滑演进以保留运动连续，蓝噪声正则化负责打散可见块聚集以保证时频覆盖，两者在联合训练中各守一端，共同提升单模态表征与跨模态对齐。

#### 复现核对与数据切分要点

复现需核对四件事。数据方面，需准备 K400、SSv2、AudioSet-2M、AS-20k、ESC-50 与 VGGSound，并注意 AudioSet 测试切分随时间变化，原文以星号标注当前切分重测，复现时应与同一划分基线对比。模型方面，主干为 ViT-B，视频预训练 800 个周期，音视频联合 25 个周期，掩码率按模态取 90%、80% 或 75%。掩码方面，需按 N×64×64×64 预计算并重采样至 14×14×8，尺度在 0.5 至 2 内随机采样。原文给出项目页面地址，但未明确代码、权重与数据的下载与运行状态，复现前应自行确认可用性。

训练执行上，编码器仅处理可见块，解码器融合可见与被遮挡标记重建完整输入，并以均方误差为目标，预训练后丢弃解码器，仅保留编码器微调。音频沿用 80% 预训练遮挡与 30% 微调遮挡，视频常取 90% 左右的高比率，音视频联合则双流均取 75%。掩码预先计算为 N×64×64×64 张量，经随机翻转、归一化与尺寸调整匹配 14×14×8 输入体，保持噪声特性且不增加训练计算。音频正则化蓝噪声先由白噪声或蓝噪声阈值生成候选，再在随机顺序下统计水平、垂直与两条对角共 4 个方向可见数并加权求和取最低者，直至可见数达到 \((1-\gamma)N\)，从而实现均匀分离。

数据规模方面，视频预训练沿用 K400 与 SSv2 的划分，音频预训练使用 AudioSet-2M 的超 2M 个片段，下游在 AS-20k 的 20k 个均衡子集、ESC-50 的 2000 个录音共 50 类以及 VGGSound 的约 200K 个片段共 309 类上微调。音视频联合时视频用绿噪声保持帧间一致，音频用正则化蓝噪声保证均匀覆盖，并在相同 VGGSound 流程下对比随机掩码，保证单模态与多模态评测条件一致。视频三维绿噪声由三维白噪声经两个三维高斯核相减得到，带宽随机采样以兼顾多样性与中频特性，避免固定参数导致的过静或过碎。

#### 选型建议与未覆盖的部署条件

工程选型上，若已使用 VideoMAE、SIGMA、AudioMAE、MaskSpec 或 CAV-MAE，且无法承担光流或自适应掩码的额外成本，可优先尝试本文掩码作为直接替换，预期在 SSv2、细粒度与分割上获得约 1 个百分点以内的提升，音频上亦有相近量级的改善。若任务偏重静态空间语义或已采用强运动先验，预期收益有限，应先在小规模子集上验证颜色与比率。若有试听或可视化页面，可对照随机掩码与本文掩码在同一片段上的可见块分布与分割边界，验证均匀性与时间连续性是否如原文所述改善，再决定全量训练。

未验证的部署条件包括流式分块、前瞻延迟、RTF（实时因子）与显存占用，原文未披露相关实测，预计算掩码虽不增加训练计算，但在线推理的查表与重采样开销仍需实测。附录提供频率域分析、算法伪代码与更多消融，可作为深入核查的入口，许可信息原文没有说明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长与通道细节视频 Green3D 掩码以 N × 64 × 64 × 64 预计算并重采样至 14 × 14 × 8 视频最优掩码率在 90% 附近音频最优在 80% 附近音视频联合均为 75% 原文未披露 RTF 延迟与显存实测
- **训练与评测数据**：K400 含 240,000 个训练与 20,000 个验证视频共 400 类 SSv2 含 169,000 个训练与 25,000 个验证片段共 174 类 AudioSet-2M 含逾 2,000,000 个片段 AS-20k 为 20,000 个子集 ESC-50 含 2,000 个录音共 50 类 VGGSound 含约 200,000 个片段共 309 类另用 DAVIS 与 YouTube-VOS 做分割评测
- **算力与训练耗时**：原文未披露 GPU 型号数量训练步数与耗时仅说明掩码预计算复用无额外开销 MGMAE 约为 VideoMAE 的 1.5 倍耗时其余计算资源细节原文未披露
- **核心超参数与配置**：主干均为 ViT-B 视频预训练 800 个周期音频预训练掩码率 80% 微调 30% 音视频联合 75% Green3D 尺度在 0.5 至 2 内随机采样 R-BN 四方向权重均为 1 优化器学习率与批大小原文未披露
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存实测掩码预计算经翻转归一化与重采样复用训练与推理均无额外计算开销在线查表开销仍需实测
- **开源产物与协议状态**：原文给出项目页面地址文中未说明代码权重数据的公开下载与运行状态复现前需自行确认可用性
- **附录与补充材料要点**：附录含频率域分析掩码生成算法与伪代码掩码率消融定性分割示例及更多消融许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 7.1/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3560`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3560) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VideoMAE+Green3D在SSv2上69.6%提升至70.8%，SIGMA上71.2%提升至72.0%，DAVIS聚集从29.5%提升至38.2%且跨框架一致。

- 核心优势：音频正则化蓝噪声使Audio-MAE在AS-20k上36.1%提升至36.8%、ESC-50上94.1%提升至94.6%，并优于原始蓝噪声与红绿变体。

- 核心优势：以与数据无关的高斯滤波白噪声预计算结构化掩码，给出三维绿噪声与四方向聚集分数完整公式，即插替换无需改架构。

- 主要短板：全部公开基准比较均未报告置信区间与显著性检验，音频0.4%至1.1%小增益的稳定性难以判断。

- 主要短板：声称掩码预计算无额外计算开销，却未提供任何延迟、吞吐或显存实测数据支撑该结论。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
