---
title: "Structured-Noise Masked Modeling for Video, Audio and Beyond"
date: 2026-11-29
draft: false
description: "针对随机掩码忽视视频时序连续与音频时频结构的问题，论文以预计算的三维绿噪声 Green3D 与正则化蓝噪声 R-BN 替换随机掩码，在 ViT-B 上实现动作识别与音视频分类的一致提升，代价为需按模态选择颜色与预计算存储且未验证流式部署。"
tags: ["自监督学习", "音视频", "音频分类", "视频动作识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构化噪声掩码如何适配视频与音频的重建学习"
paper_digest_original_title: "Structured-Noise Masked Modeling for Video, Audio and Beyond"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6072"
paper_digest_workbench_source_sha256: "c6a7be45201e68909a080d8f37b27589173d3872fd60f9aeb8768d603106e7e4"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6072"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频动作识别"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对随机掩码忽视视频时序连续与音频时频结构的问题，论文以预计算的三维绿噪声 Green3D 与正则化蓝噪声 R-BN 替换随机掩码，在 ViT-B 上实现动作识别与音视频分类的一致提升，代价为需按模态选择颜色与预计算存储且未验证流式部署。"
paper_digest_reader_sections: [{"heading":"随机掩码为何难以兼顾视频时序连续与频谱时频结构","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"结构化噪声掩码的总体思路与双模态流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Green3D 视频掩码三维绿噪声如何随时间平滑演化","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"R-BN 音频掩码可见块均匀分布的优化过程","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"音视频联合预训练在 VGGSound 三种评测模式下的增益与视频单模态例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"视频动作识别与无监督分割中 Green3D 对随机管掩码的替代效果","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"颜色与维度消融视频偏好绿色三维而音频偏好分布蓝色","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Amsterdam, The Netherlands"],"name":"Aritra Bhowmik"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Carlos Hinojosa"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Fida Mohammad Thoker"},{"affiliations":["King Abdullah University of Science and Technology, Saudi Arabia"],"name":"Bernard Ghanem"},{"affiliations":["University of Amsterdam, The Netherlands"],"name":"Cees Snoek"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"c716b205d9ce3ad5dc2f3bb934840ed808f3136817c1f30f8380e5017ef0984e","url":"/audio-research-portal/client/papers/2026-11-29/conference-a9fb1f9c2f3ea1f544bd88d2/citation.bib"},"citation.json":{"sha256":"9106bca4076505f57bb34593a249943888f40299f2c73c40886217871cf23bf4","url":"/audio-research-portal/client/papers/2026-11-29/conference-a9fb1f9c2f3ea1f544bd88d2/citation.json"},"citation.ris":{"sha256":"67363f16ad94756d57fdf7d1f36d92392a5f64d5c0b88d020dfd279e6ad71a6b","url":"/audio-research-portal/client/papers/2026-11-29/conference-a9fb1f9c2f3ea1f544bd88d2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"06fd202f4b627ba66019e778250494bd73dbfe72743570f253130207612d74ad","url":"/audio-research-portal/client/papers/2026-11-29/conference-a9fb1f9c2f3ea1f544bd88d2/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6072"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6072"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2ed4477c589ac1136fc63e86e7ace9a459ac133588882de84bf7044d5518c7ba"
paper_digest_api_reader_plan_sha256: "ede9e6cb64ae0ba846ca310477297b39da228a38d228800e55bf510bd7ed74c4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "17959055f1ee27c68e29fefcc6ea6099b7b85303b57439089af175fd80c974b4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "eaf9bd9e54da10a40f2acd56aa4f0a05b1a39d0375be4b511885b94ac740da5e"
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
paper_digest_publication_view_raw_page_sha256: "f7a6d7ab9d701cdbbc7a7112449d9f7ea37132cd7c57f4fc6165e94e156a634e"
paper_digest_publication_view_derivation_sha256: "66e4c548eead7d5fc3e5fb441d45ee8cf1f8a77b8de229915ebc271700c6b340"
paper_digest_publication_view_article_sha256: "e2ec2c90e83027a345c0bf46b3c35c7c8bc09b59206b462878931d3f31bf0811"
---

# 📄 结构化噪声掩码如何适配视频与音频的重建学习

> 英文题目：*Structured-Noise Masked Modeling for Video, Audio and Beyond*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6072`
> Track：Spotlight




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6072) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Aritra Bhowmik：University of Amsterdam, The Netherlands
- Carlos Hinojosa：King Abdullah University of Science and Technology, Saudi Arabia
- Fida Mohammad Thoker：King Abdullah University of Science and Technology, Saudi Arabia
- Bernard Ghanem：King Abdullah University of Science and Technology, Saudi Arabia
- Cees Snoek：University of Amsterdam, The Netherlands

## 📌 核心摘要

**问题与瓶颈：** 掩码建模把视频片段或音频语谱图切分为块并遮挡部分后训练重建，以学习无标签表示。主流做法采用随机掩码，对视频沿时间复制同一管状掩码，对音频随机丢弃语谱块。随机掩码忽视模态结构，视频具有空间聚集与时间连续，语谱图具有时频能量分布，随机打散会破坏有意义的连续区域或造成可见块扎堆。数据自适应的掩码虽能利用运动或注意力线索，但依赖光流、预训练语义或额外训练，增加开销且难以跨模态复用。

**核心思路与方法架构：** 与最接近的随机管状掩码基线相比，本文保留编码器解码器与重建目标不变，仅把掩码来源替换为与数据无关的结构化噪声，并为视频与音频分别设计滤波器。对视频样本，方法先采样 3D 白噪声并与两个 3D 高斯核卷积相减得到中频为主的 Green3D 噪声，每条序列在 [0.5, 2] 范围内随机采样尺度参数以增加多样性，再按掩码比阈值生成随帧平滑演变的二值掩码，仅编码可见块并由解码器重建全部像素。对语谱图，方法先由白噪声高通滤波得到蓝噪声初版掩码，再在局部窗口内统计水平、垂直与两条对角方向可见块数量并加权求和得到聚集分数，逐位置保留分数最低的候选以强制可见块均匀分散，得到正则化蓝噪声掩码。音视频联合训练时视频分支用 Green 系掩码而音频分支用正则化蓝噪声掩码，所有掩码预计算为如 N × 64 × 64 × 64 张量并经翻转与缩放匹配如 14 × 14 × 8 输入体，训练与推理流程不变。

**关键实验与核心代价：** 在 Something-Something V2 上，以随机管状掩码的 VideoMAE 为最强可比基线，ViT-B 预训练 800 轮后微调的 top-1 准确率域内从 69.6 变为 70.8，高于基线，跨域 K400 预训练下从 68.5 变为 69.7，同样高于基线，Kinetics-400 域内从 80.0 变为 80.5，高于基线。在同一基准上，以随机掩码的 SIGMA 为比较对象，SSv2 域内从 71.2 变为 72.0，高于基线，跨域从 71.1 变为 71.8，高于基线，Kinetics-400 从 81.5 变为 82.1，高于基线，作者称其达到或超过依赖运动先验的 MGMAE 与 MGM 而无需光流。无监督视频目标分割以同一 K400 预训练 ViT-B 为设置，聚类 mIoU 在 DAVIS 上从 29.5 变为 38.2，高于 VideoMAE 基线，SEVERE 基准平均分从 58.3 变为 59.6，高于 VideoMAE 基线，SIGMA 平均分从 64.2 变为 67.3，高于 SIGMA 基线。音频消融同一表中正则化蓝噪声高于普通蓝噪声，AS-20K 上从 36.5 变为 36.8，ESC-50 上从 94.2 变为 94.6。代价方面掩码均为离线预计算，作者称无额外训练开销，并称 MGMAE 约慢 1.5 倍，但论文未提供可核对的推理时延或显存数据，仅以分类准确率与 mIoU 评价表示质量。

**适用边界与深读导览：** 结论成立前提是 ViT-B 编码器、固定掩码比与所用划分下的重建式预训练与微调流程，视频约 90% 附近最优而音频约 80% 最优，音视频联合为 75%，未覆盖高压缩语音、强混响或实时流式部署等失效场景。AudioSet 评测因 YouTube 下架导致测试划分变化，基线与本文方法在同一当前划分下比较，跨文可比性受限。附录中的频域分析、掩码比消融与完整伪代码在正文仅简述，欲深究高斯尺度采样、聚集分数权重与三维相干性来源可查阅下方方法与实验章节对应表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://carloshinojosa.me/project/structured-noise-masking> → <https://carloshinojosa.me/project/structured-noise-masking/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 随机掩码为何难以兼顾视频时序连续与频谱时频结构

自监督掩码建模希望在无标签条件下学到可迁移表示。输入无论是图像、视频还是音频频谱图，都会先被切分为多个补丁并映射为记号序列。训练时遮挡其中一部分，仅用可见补丁驱动编码器，再由解码器重建完整输入。这种遮挡重建目标迫使网络利用上下文信息，但随机丢弃本身并不理解不同模态的结构差异。以 VideoMAE 、 AudioMAE 与 CAV-MAE 为代表的方法均沿用随机掩码，虽简单有效却为后续改进留下空间。已有改进多沿数据驱动路线展开，例如依据注意力图、语义部件、光流或运动向量选择遮挡位置，这类方法往往需要额外网络、预训练语义或运动估计，带来明显计算开销，原文指出 MGMAE 的耗时约为 VideoMAE 的 1.5 倍，且难以在视频、音频与多模态之间统一复用。

#### 遮挡重建与随机掩码的局限

从执行过程看，输入 \(X\) 经映射 \(\phi\) 得到 \(X_p\) ，再由掩码函数 \(\eta\) 结合白噪声 \(n_w\) 与掩码比例 \(\gamma\) 生成二值掩码 \(M\) 。可见部分为 \(X_p\) 与 \(M\) 的逐元相乘，遮挡部分为 \(X_p\) 与 \(1-M\) 的逐元相乘。编码器只处理可见记号，解码器结合两类记号重建完整输入，训练最小化均方误差 \(L_{recon}\) 。当 \(\gamma\) 过高时可见上下文过少，重建趋于猜测；当 \(\gamma\) 过低时任务过易，网络可依赖局部复制完成重建。随机掩码取中间比例仍忽视归纳偏置，原因在于自然信号在频域常呈现近似 1/f 谱特性，而掩码本身的空间排布也具有频谱特性，两者相互作用会影响重建难度。纯随机可能打碎信息密集区，导致监督信号次优并限制表示质量。

#### 三种颜色噪声的频率分工

白噪声在所有频率上功率分布均匀，经高斯核滤波后可形成结构化噪声。给定白噪声 \(n_w\) 与尺度 \(\sigma\) 控制的高斯核 \(G_{\sigma}\) ，红噪声保留低频，形态平滑且尺度较大；蓝噪声增强高频细节，形态细碎且分布离散；绿噪声取两个尺度 \(\sigma_1\) 与 \(\sigma_2\) 之差，其中 \(\sigma_1\) 小于 \(\sigma_2\) ，兼顾两者而形成中等尺度的聚类形态。阈值化后即得对应二值掩码，编码器被迫学习与空间频率对齐的特征。ColorMAE 已在静态图像上验证二维颜色噪声的有效性，但直接推广并不平滑。视频需要掩码随时间连续演化，音频需要在时间与频率两轴均衡覆盖，同一颜色难以兼顾两者，这正是模态专用滤波器的动机。

#### 面向视频音频的模态适配

视频具有强时间连续性与空间聚类性，传统管状掩码跨帧保持静止，虽维持时间一致却缺乏对运动的适应。论文以三维白噪声张量与两个三维高斯核生成三维绿噪声 Green3D ，每次序列在 0.5 至 2 之间随机采样 \(\sigma_1\) 与 \(\sigma_2\) ，形成多样而仍居中频的空时模式，避免固定参数导致的过静或过碎。掩码张量预计算为较大尺寸，训练时经随机翻转、归一化与尺寸调整匹配输入体量，因而未引入额外计算开销。音频频谱图的时频能量分布结构化，成团的可见补丁无法对应有意义的时频事件。正则化蓝噪声 R-BN 先阈值化得到多个候选掩码，再在局部窗口内沿水平、垂直与两条对角统计可见补丁聚集程度，保留得分最低的候选并迭代至可见数量满足 \(1-\gamma\) 比例，从而获得分离更均匀的可见分布。多模态时视频沿用绿掩码保持帧间一致，音频沿用分布化蓝掩码保证谱覆盖，两者在统一遮挡预测框架下协同预训练。

### 结构化噪声掩码的总体思路与双模态流程

总体流程保留非对称编码解码结构仅替换掩码生成器。输入 X 经映射 φ 得到 Xp 其中 N 为补丁数 d 为嵌入维度。二值掩码 M 由函数 η 根据掩码率 γ 与噪声生成可见集与遮蔽集经哈达玛积划分。编码器只处理可见记号解码器融合两类记号重建 X̂ 训练最小化均方误差。预训练后丢弃解码器仅微调编码器用于下游分类与分割。

为建立颜色与掩码形态的直觉先观察二维示例。左侧 4 个方格分别展示随机掩码蓝掩码绿掩码与红掩码深灰表示遮蔽浅色表示可见。注意比较可见块是分散细碎还是成簇成片这决定重建时可利用的上下文形状。右侧并排的连续帧可对照时间维度但本节先聚焦左侧四格的空间差异。理解这种差异有助于后续理解视频偏好中频聚类而音频偏好均匀细粒的原因。

[![原论文 Figure 1：Generated masks from 2D random, blue, green, and red noise.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/900285fa7c6b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/900285fa7c6b/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 1（完整原页）。

*论文图 2：随机蓝绿红四种二维噪声生成的掩码形态对比（原论文 Figure 1）。*

画面左侧四格中随机掩码的白色可见块分散且大小不一蓝掩码的浅蓝可见块更加细碎均匀绿掩码的浅绿可见块呈中小簇状分布红掩码的浅粉可见块在左下形成大片连续区。深灰底均为遮蔽。这种由细到粗的变化对应高通带通与低通滤波的直觉绿色的中等尺度聚类更贴近视频空域统计而蓝色的均匀细粒度更贴近音频时频覆盖需求。

与最近基线的实质差异仅在掩码来源。VideoMAE 的随机管掩码 AudioMAE 的随机掩码与 CAV-MAE 的双路随机掩码均被替换 ViT-B 主干与重建目标保持不变。所有掩码预计算为 N × 64 × 64 × 64 张量训练时经随机翻转归一化并缩至 14 × 14 × 8 体积不参与梯度因此不增加计算开销。原文未披露音频采样率与帧移故以补丁数 N 与掩码率 γ 追踪若可见比例为 1 - γ 则可见数为 (1 - γ) N 其余遮蔽用于计算重建损失。

### Green3D 视频掩码三维绿噪声如何随时间平滑演化

Green3D 针对视频的空时连续性设计。输入为三维白噪声张量分别与两个三维高斯核卷积后相减核尺度满足 σ1 < σ2 。较小的 σ1 保留细节较大的 σ2 去除高频两者之差保留中频。每个序列的 (σ1 , σ2) 在 [0.5 , 2] 范围内随机采样形成多样但仍偏中频的系综避免固定参数导致的过静或过噪。这种随机化使掩码演化更平滑防止对单一频率过拟合。

生成掩码时将三维绿噪声经 η 按目标掩码率阈值化得到随时间演化的结构化随机掩码。相比 VideoMAE 与 SIGMA 的静态随机管掩码 Green3D 保留空间成簇的同时允许形状逐帧形变。训练目标不变 VideoMAE 重建原始像素 SIGMA 预测 DINO 特征并以 Sinkhorn 匹配损失约束编码器更新而预计算掩码冻结。这种即插即用替换不改变架构与预训练超参为后续增益提供公平前提。

为对比静态管掩码与平滑演化掩码观察连续 5 帧示例。上排为 t 至 t + 4 的原视频帧下排为对应可见内容蓝色描边标出可见簇黑色箭头指示时间对应关系。注意下排同一簇的位置与形状是否逐帧微调而非跳变这直接关系到模型能否学到自然时序动态。上排婴儿动作连续可作为判断遮挡是否破坏连续性的参照。

[![原论文 Figure 2：Unlike traditional random tube masking, which enforces strict temporal consistency, our proposed…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0b72347d2a69/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0b72347d2a69/figure-1.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：连续 5 帧中 Green3D 可见簇平滑漂移与随机管掩码的对比示意（原论文 Figure 2）。*

画面上排 5 帧婴儿动作连续下排灰底上的可见簇沿箭头平滑漂移。上方簇从顶部逐渐右移变形中部与下部簇亦保持连续形变未出现整块消失或突现。这种中尺度聚类加时间平滑的形态既提供足够难度的重建任务又保留物体连续性有助于学习时序动态。原文未披露具体帧率与推理延迟评测采用离线微调而非流式自回归。

### R-BN 音频掩码可见块均匀分布的优化过程

R-BN 针对频谱图的时频结构设计。随机绿与红掩码易形成可见簇或大片遮蔽与有意义的时频事件不对齐。蓝噪声抑制低频天然更均匀但简单高斯滤波仍残留小簇。为此先阈值化白噪声或蓝噪声得到 K 个候选掩码再迭代优化分离度。每个空间位置 P 按随机顺序处理考察以 P 为中心的 Δ × Δ 窗口 U^i_P 。

聚集度沿水平垂直与两条对角 4 个方向统计记为 d1 至 d4 加权求和得分数 S^i_P 权重默认均为 1 。每次选择分数最低的候选将其当前位置置为可见其余置为遮蔽直至每个掩码可见数达到 (1 - γ) N 。最终掩码相比普通蓝掩码可见块分离更充分。音视频联合时视频沿用绿掩码保持帧间一致音频采用该分布蓝掩码两路掩码率均为 75% 。

为理解均匀化如何消除成簇观察三栏示意。a 栏显示窗口度量 b 栏为优化前初始掩码 c 栏为优化后掩码每栏均配有局部放大与频谱能量热力图。注意比较红蓝框内可见块是扎堆还是分散以及热力图覆盖是否更均衡这决定时频覆盖的充分程度。这种对比直接支撑正则化带来更好表示的假设。

[![原论文 Figure 3：a Illustration of the metric used to determine the concentration of visible patches in a window U…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2878b22a119/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2878b22a119/figure-3.png)

*论文图 3：正则化蓝噪声聚集度量与初始簇到均匀分布的优化对比（原论文 Figure 3）。*

画面左侧 a 栏标出跨度 Δ 与 4 个方向红蓝绿紫曲线分别示意不同朝向。中部 b 栏灰白方格中红框与蓝框内白色可见块相邻成簇右侧热力图能量集中于少数亮斑。右侧 c 栏对应框内白色块彼此分离热力图亮斑分散更均匀。右侧文字明确标注由成簇到均匀分布的转变说明正则化改善了时频覆盖。音频预训练掩码率为 80% 微调为 30% 掩码同样预计算冻结。

### 音视频联合预训练在 VGGSound 三种评测模式下的增益与视频单模态例外

VGGSound 联合评测沿用作者公开的 VGGSound 流程约 200,000 段音视频覆盖 309 类 ViT-B 主干双路掩码率均为 75% 预训练 25 个周期后分别在音频单模态视频单模态与音视频融合下评测。基线与改进在相同划分与相同掩码率下对比 AudioSet 原划分因链接失效已变化故双方均在当前可得划分上重测以保证公平。以下为三列对照数值越高越好。

| Method Audio | Video | Audio-Video |
| --- | --- | --- |
| MBT 52.3 | 51.2 | 64.1 |
| CAV-MAE∗ 58.5 | 45.6 | 64.3 |
| CAV-MAE + Ours 59.1(+0.6%) | 46.4(+0.8%) | 64.9(+0.6%) |

表中音频列由 58.5% 升至 59.1% 提升 0.6 个百分点视频列由 45.6% 升至 46.4% 提升 0.8 个百分点融合列由 64.3% 升至 64.9% 提升 0.6 个百分点均相对 CAV-MAE 基线改善。但视频单模态列中 MBT 的 51.2% 仍高于 CAV-MAE 系列的 45.6% 与 46.4% 说明结构化掩码并未在该列全面领先。本节指标均为分类准确率无人工听测与神经代理质量分不涉及听感比较。

代价方面掩码预计算不增加训练开销单模态增益说明各自表示增强融合增益说明跨模态对齐改善。原文未报告方差置信区间与 RTF 结论成立依赖相同 ViT-B 相同周期与相同划分换主干或换数据规模时需重测。缺失的采样率与频谱参数也限制了对音频前端的复现精度后续选型应结合存储与调参成本权衡。

### 视频动作识别与无监督分割中 Green3D 对随机管掩码的替代效果

标准动作识别在 K400 与 SSv2 上评测 K400 含 240,000 段训练与 20,000 段验证覆盖 400 类 SSv2 含 169,000 段训练与 25,000 段验证覆盖 174 类均报告 top-1 准确率。所有方法用 ViT-B 主干预训练 800 个周期 SSv2 评测含域内 SSv2 预训练与跨域 K400 预训练两种。以下完整呈现原文 10 行 5 列主表数值越高越好。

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

表中 VideoMAE 叠加 Green3D 后由 69.6% 升至 70.8% 域内与跨域均提升 1.2 个百分点 K400 由 80.0% 升至 80.5% 提升 0.5 个百分点。SIGMA 叠加后由 71.2% 升至 72.0% 提升 0.8 个百分点跨域由 71.1% 升至 71.8% 提升 0.7 个百分点 K400 由 81.5% 升至 82.1% 提升 0.6 个百分点。该结果达到或超过需运动先验的 MGMAE 与 MGM 而后者耗时约为前者的 1.5 倍本方法无额外开销。在该展示表的 3 个数值列中 SIGMA 叠加行均为最高需注意跨表比较时量纲与划分一致。

为检验表示是否具有物体与时间一致性观察 DAVIS 定性示例。左侧两列为第一帧与第七帧真值中间两列为 VideoMAE 预测右侧两列为叠加 Green3D 的预测红色为前景绿色为背景。注意比较骆驼轮廓是否贴合及 2 帧是否稳定这对应无监督分割中成簇与过成簇的交并比含义。

[![原论文 Figure 4：Qualitative results on DAVIS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2878b22a119/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2878b22a119/figure-4.png)

*论文图 4：骆驼序列上真值与两种方法在第一帧和第七帧的分割对比（原论文 Figure 4）。*

画面中真值 2 帧骆驼红色区域紧贴身体中间 VideoMAE 2 帧红色大面积溢出至围栏与地面且第一帧与第七帧溢出形状不一致。右侧改进方法 2 帧红色均收敛于骆驼主体边缘更锐利 2 帧稳定性明显更好。这与定量上 DAVIS 成簇由 29.5% 升至 38.2% 提升 8.7 个百分点并超越 MGMAE 的趋势一致说明结构化掩码保留了空时物体连续性。

### 颜色与维度消融视频偏好绿色三维而音频偏好分布蓝色

消融在更小子集上进行视频用 25% K400 的 mini-Kinetics 与 50% SSv2 的 mini-SSv2 音频用 AS-20k 与 ESC-50 报告重建损失与下游准确率。损失越低表示重建越易但过易或过难均不利于表示。以下完整呈现蓝噪声与 R-BN 管掩码与二维绿 Green3D 的 7 行 4 列对照准确率越高越好。

| Masking type Lrecon |  | AS-20k | ESC-50 |
| --- | --- | --- | --- |
| Blue | 0.45 | 36.5 | 94.2 |
| R-BN | 0.49 | 36.8 | 94.6 |
| Masking type Lrecon mini-Kinetics mini-SSv2 |  |  |  |
| Tube | 0.67 | 51.6 | 52.8 |
| Green2D | 0.73 | 51.9 | 52.9 |
| Green3D | 0.60 | 52.7 | 54.5 |

视频侧 Green3D 损失为 0.60 低于管掩码的 0.67 与二维绿的 0.73 准确率在 mini-Kinetics 为 52.7% 在 mini-SSv2 为 54.5% 均高于前两者。蓝噪声损失仅 0.41 任务过易红噪声损失达 0.85 任务过难准确率均不及绿色。音频侧蓝噪声在 AS-20k 为 36.5% 在 ESC-50 为 94.2% 优于绿与红 R-BN 进一步升至 36.8% 与 94.6% 损失为 0.49 略高于蓝噪声的 0.45 说明分离约束增加了适度难度。逐帧独立二维绿仅得 51.7% 与 53.1% 不及 Green3D 证明三维相干不可替代。掩码率趋势为视频在 80% 至 90% 提升并在 90% 附近最优音频在 80% 附近最优详见附录表格。

为检验三维颜色选择的泛化性进一步在 SEVERE 细粒度与无监督分割子项上比较随机红三维蓝三维与 Green3D 。以下完整呈现 5 行 9 列对照准确率与交并比越高越好覆盖 Gym99 、 FX-S1 、 UB-S1 、 Charades 与两组分割的成簇与过成簇。

| Method | Gym99 FX-S1 UB-S1 Charades YTVOS DAVIS YTVOS |  | SEVERE |  | Clustering |  | Overclustering | DAVIS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Random | 72.0 | 35.7 | 71.3 | 14.2 | 29.7 | 25.3 | 56.2 | 43.9 |
| Red3D | 72.5 | 37.5 | 73.0 | 15.4 | 31.2 | 25.9 | 54.7 | 48.6 |
| Blue3D | 73.4 | 34.7 | 69.3 | 15.8 | 31.3 | 25.5 | 55.6 | 44.1 |
| Green3D | 75.4 | 38.5 | 72.6 | 16.0 | 32.9 | 27.3 | 60.0 | 50.9 |

表中 Green3D 在 Gym99 为 75.4% 在 FX-S1 为 38.5% 在 Charades 为 16.0% 在分割四列为 32.9% 、 27.3% 、 60.0% 与 50.9% 均高于随机红三维与蓝 3 维。但 UB-S1 列中红三维为 73.0% 高于 Green3D 的 72.6% 构成唯一例外因此不能断言全面高于。该例外说明颜色偏好并非在所有细粒度上单调模态对齐仍需按任务校验。原文未报告方差与置信区间结论依赖相同 ViT-B 与 K400 预训练前提。

### 假设边界复现前提与工程选型建议

结构化掩码的核心在于让遮挡形态贴合模态统计。视频空时统计偏中频，三维绿噪声的带通聚类与平滑演化与之匹配。音频时频能量集中且需要均衡覆盖，正则化蓝噪声的均匀细粒度与之匹配。附录频域分析为这种分工提供依据，也说明颜色选择并非随意，而是与重建难度和可解性平衡相关。当重建损失过低时任务过易，表征质量受限；当损失过高时任务过难，准确率同样下降。理解这一平衡是解释后续消融与泛化结果的关键。

#### 消融揭示的颜色分工

视频消融使用 mini-Kinetics 与 mini-SSv2 ，分别取常用动作识别数据的部分子集，音频消融使用 AS-20k 与 ESC-50 。视频侧绿掩码在两子集上准确率最高，重建损失为 0.60 ，蓝噪声将损失压至 0.41 而任务过易，红噪声将损失抬至 0.85 而任务过难，两者准确率均回落。音频侧趋势相反，蓝噪声在 2 基准上最优且损失为 0.45 ，绿掩码未带来增益，红噪声损失达 0.61 并导致退化。正则化蓝噪声在 AS-20k 与 ESC-50 上均超越普通蓝噪声，验证了可见补丁间分离约束的价值。视频侧三维绿噪声同时优于管状随机掩码与二维绿噪声，后者仅略高于管状掩码，逐帧独立采样的二维绿掩码同样未能接近三维结构，说明单纯增加帧间多样性不足，显式空时相干才是关键。掩码比例延续已有峰值附近，视频在 90% 附近较好，音频在 80% 附近较好。

#### 跨任务泛化的证据

动作识别中三维绿噪声在相同 ViT-B 主干与 800 个周期预训练下稳定带来增益，VideoMAE 在域内与跨域 Something-Something V2 上均提升 1.2 个百分点，在 Kinetics-400 上提升 0.5 个百分点，SIGMA 在三处分别提升 0.8 个百分点、0.7 个百分点与 0.6 个百分点，且未增加计算开销，而运动引导方法需依赖光流或运动向量并显著更慢。无监督视频目标分割更考验空时一致性，VideoMAE 结合三维绿噪声在 DAVIS 聚类上从 29.5% 升至 38.2% ，增幅达 8.7 个百分点并超越运动引导对照，YTVOS 与过聚类设置下亦有提升。SEVERE 基准覆盖域偏移、少样本、细粒度与任务迁移，三维绿噪声使平均分在 VideoMAE 上提升 1.3 个百分点，在 SIGMA 上提升 3 个百分点，其中计数误差越低越好，其余越高越好。音频侧正则化蓝噪声使 AudioMAE 在 4 个基准上分别提升 0.7 个百分点、0.9 个百分点、0.5 个百分点与 0.4 个百分点，对 MaskSpec 提升更大。音视频联合在 VGGSound 上音频单模态提升 0.6 个百分点，视频单模态提升 0.8 个百分点，联合提升 0.6 个百分点，DAVIS 定性示例亦显示更锐利且跨帧更连贯的目标轮廓。

#### 适用边界与选型建议

从工程看，预计算掩码经翻转与尺寸调整后直接使用，不改变编码器解码器结构，因而可作为即插即用替换，尤其适合无运动先验可用的场景。若追求视频单模态改进可优先尝试三维绿噪声，音频可优先尝试正则化蓝噪声，多模态可按模态组合使用，预期带来零点几个百分点到数个百分点的稳定增益。换数据与主干时仍需重做消融，展示中个别细粒度划分与视频单列存在例外，提示颜色与采样范围需随数据特性调整，不宜视为普适最优。结合项目页中的掩码形态与分割示例理解现象，有助于把握结构化遮挡的作用边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率帧长步长通道与码率披露掩码率为音频预训练 80% 微调 30% 音视频均为 75% 视频约 90% 最优掩码预计算为 N × 64 × 64 × 64 并缩至 14 × 14 × 8 推理为离线微调无流式前瞻与 RTF 数据
- **训练与评测数据**：视频用 K400 的 240,000 段训练与 20,000 段验证及 SSv2 的 169,000 段训练与 25,000 段验证音频预训练用 AudioSet-2M 超过 2,000,000 段并在 AS-20k 与 ESC-50 的 2,000 段上微调音视频用 VGGSound 约 200,000 段覆盖 309 类另用 DAVIS YTVOS 与 SEVERE 评测泛化
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量及训练耗时仅说明计算使用 KAUST Ibex 超算中心资源掩码预计算不增加训练开销 MGMAE 耗时约为 VideoMAE 的 1.5 倍
- **核心超参数与配置**：ViT-B 主干预训练 800 个周期 Green3D 的 σ1 与 σ2 在 [0.5 , 2] 内每序列随机采样 R-BN 窗口为 Δ × Δ 四方向权重默认 1 可见数目标为 (1 - γ) N 优化器学习率批大小等原文未披露
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐显存与参数量说明结构化掩码预计算故无额外计算开销评测为离线微调分类准确率与聚类分割交并比无自回归采样步数与流式缓存数据
- **开源产物与协议状态**：论文首页给出项目页链接原文未说明代码权重数据与可运行系统是否公开需自行核对链接内容与许可不视为已开源
- **附录与补充材料要点**：附录 A.14 给出掩码频域分析 A.10 给出掩码函数算法 A.9 给出 R-BN 伪代码 A.11 至 A.13 给出视频音频音视频实现细节 A.1 至 A.8 给出颜色维度与掩码率等补充消融

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6072`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6072) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)
- Track：Spotlight

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Green3D在VideoMAE与SIGMA两框架三个设置下一致高于随机基线且SIGMA变体三列最高，DAVIS聚类mIoU从29.5大幅提升至38.2。

- 核心优势：R-BN在两音频框架四基准及VGGSound三模态均高于基线，并有颜色噪声、R-BN对Blue、Green3D对2D直接消融支撑因果解释。

- 主要短板：多数增益仅0.4至0.9个百分点且未报告置信区间与显著性检验，难以判断统计显著性且AudioSet划分变化限制跨文可比。

- 主要短板：原文Table2括号内部分增量与表内数值相减存在字面算术出入且原文未解释，影响结果可核对性。

- 主要短板：作者称掩码预计算无额外训练开销并称MGMAE约慢1.5倍，但未提供可核对的推理时延、吞吐或显存实测数据。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
