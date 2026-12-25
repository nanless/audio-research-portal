---
title: "XGC-AVQA: A Mixed-Source Benchmark and Semantic-Prior-Based Modeling for No-Reference Audio-Visual Quality Assessment"
date: 2026-12-24
draft: false
tags: [视听联合质量评估, 多模态学习, 基准测试, 数据集, 音视频]
categories: [论文速递]
description: "论文用覆盖 PGC、UGC 与 AIGC 的 XGC-AVQA 和冻结 CLIP/CLAP 加 PRCM 的 XGCAVNet，报告了三个数据库上的领先相关性；其收益依赖以压缩失真为主的 6 s 片段、内容级划分和有限跨库条件，实时性、同步失真与统计显著性仍未被证明。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38220"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合来源视听质量评估如何融合语义先验与失真残差"
paper_digest_original_title: "XGC-AVQA: A Mixed-Source Benchmark and Semantic-Prior-Based Modeling for No-Reference Audio-Visual Quality Assessment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38220v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38220v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38220v1.pdf"
paper_digest_version_manifest_sha256: "2a1961b3eaa66e295b066dab5c555b4c0488ad88ad456a5117c6c5522552ce38"
paper_digest_primary_task: "视听联合质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-quality-assessment","label":"视听联合质量评估"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文用覆盖 PGC、UGC 与 AIGC 的 XGC-AVQA 和冻结 CLIP/CLAP 加 PRCM 的 XGCAVNet，报告了三个数据库上的领先相关性；其收益依赖以压缩失真为主的 6 s 片段、内容级划分和有限跨库条件，实时性、同步失真与统计显著性仍未被证明。"
paper_digest_reader_sections: [{"heading":"混合来源与语义畸变为何让无参考视听质量评估失真","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结语义编码器如何接上双模态残差校准与后期融合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"PRCM 怎样在保留语义的同时补充失真线索","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段目标如何先稳住排序再细化局部感知","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数据集分布、主基准与跨库泛化给出什么证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与参数效率说明哪些增益来自哪里","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与部署代价","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China"],"name":"Chenyang Zhang"},{"affiliations":["Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China"],"name":"Kaixuan Tian"},{"affiliations":["Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China"],"name":"Yiping Duan"},{"affiliations":["Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China","School of Computer Science and Technology, Xinjiang University, Xinjiang, 830046, China"],"name":"Xiaoming Tao"},{"affiliations":["Department of Computing, The Hong Kong Polytechnic University, Hong Kong, China"],"name":"Chang Wen Chen"}]
paper_digest_abstract_sha256: "8c0b7891ca398e2394717b2dbf4524775c8d9ff25d43e454063a94378a616afc"
paper_digest_sidecars: {"citation.bib":{"sha256":"01b3eef6370269790babb21f9510a2bf33080db1be50488cce33546e7b7e3afd","url":"/audio-research-portal/client/papers/2026-12-24/2612-38220/citation.bib"},"citation.json":{"sha256":"5f5532b1e8456fe3b17313d1a5e5dab61bda64564a3977a481e62e71557e4b2f","url":"/audio-research-portal/client/papers/2026-12-24/2612-38220/citation.json"},"citation.ris":{"sha256":"0ed46b75ba7ef92782a3de535fac77962c852291c0c664b4530d6e5239b0d720","url":"/audio-research-portal/client/papers/2026-12-24/2612-38220/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"dec32d14c73ade3a859b5d0c8a278ea92a15622009a6ff7c47509c237a712732","url":"/audio-research-portal/client/papers/2026-12-24/2612-38220/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "56ba2b340bcaf89233ba8d5455af3bab070adf6c9a0558e048495b2760b1ec6f"
paper_digest_api_reader_plan_sha256: "88dee44d276d6916fcbd6d8f641867288a0159e0cabb06a5b94685145d51dc87"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c205a0379b886509254144e9043daaf129731d9777091dad6f30c89f6e94b794"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "451107a4216f302665d80169ac64b86f670da197c9ed85ee48bb9a71b1c3adba"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c3a5f926d740f5e97e88590bea5976e730e6b211d8afdf114b83f9a704443e67"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aefb14df02021c2fdfe75d908027ea1f5a18f4cd6900091b9f6266cd0aed0382"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 混合来源视听质量评估如何融合语义先验与失真残差

> 英文题目：*[XGC-AVQA: A Mixed-Source Benchmark and Semantic-Prior-Based Modeling for No-Reference Audio-Visual Quality Assessment](https://arxiv.org/abs/2612.38220v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视听联合质量评估](/audio-research-portal/papers/?concept=task.av-quality-assessment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Chenyang Zhang：Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China
- Kaixuan Tian：Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China
- Yiping Duan：Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China
- Xiaoming Tao：Department of Electronic Engineering, Tsinghua University, and Beijing National Research Center for Information Science and Technology (BNRist), and the State Key Laboratory of Space Network and Communications, Beijing, 100084, China；School of Computer Science and Technology, Xinjiang University, Xinjiang, 830046, China
- Chang Wen Chen：Department of Computing, The Hong Kong Polytechnic University, Hong Kong, China

## 📌 核心摘要

**问题与瓶颈：** 无参考视听联合质量评估（no-reference audio-visual quality assessment, NR AVQA）要在没有干净参考音视频时，从带失真的片段直接预测与主观平均意见分（Mean Opinion Score, MOS）一致的质量。现有数据来源较单一，常集中在压缩视频或用户内容；预测器又多依赖像素或低层声学特征，难以同时利用高层语义、压缩噪声与不自然运动等跨模态失真。真实场景还混合专业、用户与生成内容，且问卷显示视频质量对整体判断的贡献约为 75.5%、音频约为 24.5%，若只做视觉或简单拼接，容易漏掉这种不对称的跨模态质量结构。

**核心思路与方法架构：** 论文构建 XGC-AVQA：85 条源片含 25 条专业生成内容（Professionally Generated Content, PGC）、35 条用户生成内容（User-Generated Content, UGC）和 25 条 AI 生成内容（AI-Generated Content, AIGC），统一为 6 s，并以高效视频编码（High Efficiency Video Coding, HEVC）的四档恒定码率因子（Constant Rate Factor, CRF）与高级音频编码（Advanced Audio Coding, AAC）的三档码率交叉得到 1020 条样本，由 20 名受试者分别标注音频、视频与总体 MOS。XGCAVNet 冻结视觉-语言模型 CLIP 与音频-语言模型 CLAP 的语义编码器，用感知残差校准模块（Perceptual Residual Calibration Module, PRCM）向视觉和音频表示加入失真敏感残差；视觉序列经位置编码与 Transformer 时序建模，音频表示经投影，两路拼接后回归总体分数。训练先学习不含 PRCM 的映射，再载入参数并加入 PRCM，编码器始终不更新，以抑制微调预训练表示带来的灾难性遗忘与训练开销。

**关键实验与核心代价：** 在 XGC-AVQA 上，XGCAVNet 的 Spearman 秩相关系数（SRCC）、Pearson 线性相关系数（PLCC）和 Kendall 秩相关系数（KRCC）为 0.9495、0.9527、0.8084，高于手工特征组的最好值；但原文把 PLCC 提升写作 +15.07%，该百分比与同表最高 PLCC 0.8247 及较低行 0.8020 的对应关系并不直接清楚，需按完整表头复核。训练 XGC-AVQA 后跨库测试，XGCAVNet 在 LIVE-SJTU 的 SRCC 为 0.8633，高于同表最强竞争项 0.8505；在 UnB-AVQ 为 0.7950，高于 0.7512。消融支持视觉、音频、非线性融合和 PRCM，但在 UnB-AVQ 上 ImageNet 预训练 ResNet-50 视觉变体的 SRCC、PLCC、KRCC 三项指标均高于所提 CLIP 分支；模型总参数为 70.264M、可训练参数为 4.398M（占 6.26%），却未报告时延、吞吐或显存。

**适用边界与深读导览：** 基准使用 80%/20% 内容级划分，但对标方法运行 100 次随机划分，XGCAVNet 只运行前 10 次，且没有显著性检验，也未单独消融两阶段优化。数据仅含 85 条源片，AIGC 的 25 条来自既有集合，主观结论基于 20 名受试者与 6 s 样本；代码与数据的公开仍只是未来承诺。因而这些结果首先说明该混合来源基准与所提框架在给定协议下的有效性，尚不能外推到更长片段、实时流式或未覆盖失真。深读应重点核对增益百分比所对应的基线行、跨库指标中的例外，以及参数量优势能否转化为可部署的时延与吞吐收益。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/Handvery/XGC-AVQA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 混合来源与语义畸变为何让无参考视听质量评估失真

在线视频、直播与沉浸式媒体同时包含画面和声音，用户的体验质量（QoE）会受到画面伪影、音频失真、背景噪声以及跨模态不一致的共同影响，总体判断需要把声音与画面一起纳入。无参考视听质量评估（AVQA）面向原始参考信号缺席的场景，从一段待测视听序列直接预测与主观平均意见分（MOS）一致的总体质量分数；该任务贴近编码监控、平台分发热点与终端播放等部署条件。

来源差异会把这一需求放大。专业生成内容（PGC）、用户生成内容（UGC）与人工智能生成内容（AIGC）在语义结构、运动自然度和失真成因上各有差异，真实平台需要多种来源共同覆盖。论文据此构建 XGC-AVQA，收录 25 条 PGC、35 条 UGC 和 25 条 AIGC 参考片段，共 85 条，并以 4 档高效视频编码（HEVC）压缩与 3 档高级音频编码（AAC）码率交叉生成 1,020 条待评样本；每条片段截为 6 s，同时采集画面、声音和总体三个主观分数。

现有方法通常分为两条路线：手工质量特征加浅层回归，或深度视觉与音频特征加多层感知机。手工路线对复杂跨模态交互的刻画能力有限；深度路线使用卷积网络等深层表示，同时仍可借助 CLIP、CLAP 一类多模态预训练补充高层语义先验，以应对 AIGC 中运动不自然、内容不合理等语义型退化。全量微调这些基础模型会带来较高算力成本，并有遗忘预训练语义的风险；完全冻结时，编码器对模糊、噪声和压缩伪影等细粒度失真的响应偏弱。论文的核心问题由此落在冻结语义先验与细粒度失真校准的兼顾上。

### 冻结语义编码器如何接上双模态残差校准与后期融合

#### 与已有深度基线相比改动了什么

论文第二类基线先用 VSFA、FAST-VQA、FasterVQA、SimpleVQA、DOVER 之一提取视频质量特征，再用 VGGish、SoundNet、Cao 等人的音频模型之一提取音频特征，拼接后经 3 层多层感知机回归。XGCAVNet 沿用“视频与音频各自取特征、最后拼接回归” 的总体骨架，把视觉与音频的通用质量编码器换为冻结的 CLIP 图像编码器 ResNet50 和 HTSAT-CLAP 音频编码器，并在两侧加入感知残差校准模块（PRCM），在视频侧插入时间 Transformer 与位置编码，再用两阶段优化稳定映射。

下面的结构示意图给出音频、视频与失真校准 3 条执行路径：上方音频分支把对数梅尔谱送入冻结 CLAP，再与 PRCM 残差相加；中间视频分支把采样帧送入冻结 CLIP 并与 PRCM 残差相加，同时保留时间序列；右侧展开 PRCM 的倒残差块；两路最终在回归头前汇合。图中雪花标识标出两个基础编码器，二者在训练全程保持冻结。

![原论文 Figure 7：The framework of the proposed XGCAVNet.(a) The audio branch combines semantic features from the…](/audio-research-portal/images/papers/2612.38220/figure-7-1d5d55343201c92c.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 7）

*论文图 7：XGCAVNet 双分支架构：冻结的 CLIP 与 CLAP 语义特征同 PRCM 残差相加，再拼接回归（原论文 Figure 7）。*

该图把“冻结语义编码” 与“可学习失真校正” 画成并行加法，在保留 CLIP 或 CLAP 语义特征的基础上叠加残差项；雪花符号标出的预训练编码器承担语义表示，PRCM、时间建模和融合回归部分承担适配。视频分支保留逐帧序列，音频分支最终保留一个校准后的特征向量，二者在后期拼接时汇合，功能定位于特征融合与分数回归。

#### 一条 6 s 片段怎样变成标量分数

论文的真实输入是 6 s 视听片段，源画面分辨率为 1280×720 至 1920×1080、源帧率为 24 fps 至 30 fps，输入窗口按原文固定为 6 s。论文对均匀抽样的视频帧数 \(T\)、音频采样率、对数梅尔谱的窗长与步长以及 PRCM 的下采样倍数均未作说明，因此完整的张量形状在原文中只披露到帧级编码与已知维度。若只截取 1 s，源视频大致包含 24 至 30 帧，均匀抽样后的保留帧数仍取决于 \(T\)；音频采样点数同样需要原文补充的采样率才能确定。

视频侧先从 6 s 片段均匀取 \(T\) 帧，记第 \(t\) 帧为 \(x_t^v\)，归一化后送入冻结 CLIP 编码器，得到 \(T\) 个 1024 维语义向量 \(f_t^{clip}\in R^{1024}\)。同一帧另降采样到 224×224，经 PRCM 的视觉分支得到同维残差 \(r_t^v\in R^{1024}\)，逐元素相加为 \(\hat{f}_t^v=f_t^{clip}+r_t^v\)，再堆成 \(T\times 1024\) 的序列。该序列经一次全连接投影到原文未披露数值的隐藏维度，加上正弦位置编码，进入 1 个含 8 个注意力头的 Transformer 编码器块，沿时间维做平均池化，最后经全连接层、ReLU 与 Dropout 得到视频特征 \(F_v\)；\(F_v\) 的维度在原文中未给出。

音频侧先把波形变成对数梅尔谱 \(s_a\)，送入冻结 CLAP 音频编码器得到 \(f^{clap}\in R^{D_a}\)，其中 \(D_a\) 的数值在原文中未披露；谱图另经降采样后送入 PRCM 音频分支，得到同维残差 \(r_a\in R^{D_a}\)，相加为 \(\hat{f}_a=f^{clap}+r_a\)。校准后的向量经全连接层、ReLU 与 Dropout 投影成音频特征 \(F_a\)，其维度同样在原文中未给出，音频侧采用一次投影汇合，未另设时间 Transformer。推理时把 \(F_v\) 与 \(F_a\) 直接拼接，送入两层全连接、ReLU 与 Dropout 组成的回归头，输出一个归一化预测分 \(\hat{q}'\)。整个网络以一次前向计算输出标量分数。

### PRCM 怎样在保留语义的同时补充失真线索

PRCM 在冻结编码器旁学习一个同维校正量，语义表示仍由预训练编码器提供。视觉与音频共用的结构先以 1×1 卷积扩展通道，再经过 3 个带压缩—激励通道重校准的倒残差块，块内组合分组归一化、ReLU6、3×3 深度卷积与逐点卷积；随后用自适应平均池化汇总响应，再由全连接层输出残差。通道扩展倍数和每个块的下采样步幅在原文中未披露；可以确认的是，视觉侧在 224×224 输入后做多尺度逐级精化，最终投影回视觉的 1024 维，音频侧则投影回 \(D_a\) 维。

残差相加可写成 \(\hat{f}=f+r\)。当 \(r\) 为 0 时，分支退化为纯冻结语义特征；\(r\) 负责补入模糊、噪声、压缩块等编码器响应偏弱的线索，同时保持相加前后的向量维度一致，因而可直接接入原有投影和融合模块。原文对 \(r\) 未设范数约束，训练分布失衡时，较大的残差会覆盖部分语义方向；端到端质量损失和第二阶段微调承担约束这一权衡的作用。

两条分支共享结构思想，输入各自独立。视频 PRCM 在每帧的 224×224 空间图上提取伪影和纹理退化，因此输出仍是逐帧残差；音频 PRCM 作用于降采样后的时频谱，输出一个与 CLAP 对齐的整体残差。整个模块采用前向卷积、通道重校准、池化与线性投影。相加后的视频序列继续做时间建模，音频向量直接进入投影层，二者的交互发生在后端的拼接与多层感知机中。

跨模态融合部分把视频特征与音频特征按通道拼接，再由两层全连接学习总体分数，功能属于后期特征融合与回归。它采用轻量结构，便于接入投影层；口型错位、声音先于画面或事件与声音矛盾等同步型失真需要帧级对应建模，当前结构以通道拼接回归为主。论文数据集提供画面、声音和总体分数，同步一致性标签属于额外的评测信息。

### 两阶段目标如何先稳住排序再细化局部感知

#### 冻结边界与两阶段优化

CLIP 图像编码器与 HTSAT-CLAP 音频编码器在训练和评测中保持冻结，更新集中在视觉投影、视频 Transformer、音频投影、回归头以及第二阶段插入的 PRCM 等下游模块。第一阶段不插 PRCM，只用离线 CLIP 与 CLAP 特征训练基础网络，使随机初始化的回归头先学到稳定的语义到质量映射；第二阶段载入第一阶段权重并随机初始化 PRCM，再在加入残差校准的特征上优化。第二阶段是否冻结第一阶段已学部分，原文尚未逐模块说明；复现时宜按原文给出的网络范围执行，并保持参数分组的描述边界。

训练统一使用 Adam 优化器，初始学习率为 \(1\times 10^{-4}\)，批大小为 16；XGCAVNet 两阶段沿用同一初始学习率。训练轮数、学习率调度、权重衰减、早停策略以及每阶段耗时属于原文未披露的信息，完整训练日程需要这些参数补齐。现有设置与两阶段流程共同限定了可复现范围。

#### 损失如何同时约束数值与排序

总损失由均方误差与成对排序损失相加，权重 \(\lambda=0.5\)。均方误差逐样本拉近预测分与 MOS，负责绝对数值；排序项只使用满足 \(|q_i-q_j|>\tau\) 的样本对，其中 \(\tau=0.01\)，差值恰好等于 0.01 的样本对排除在集合外。对每个入选对，若预测在 MOS 高低方向上的间隔达到 \(m=0.01\)，惩罚项取 0；间隔不足时产生线性惩罚。两类顺序误差共用同一线性形状，损失采用成对铰链形式。

梯度训练方向是让较高 MOS 的样本获得较高预测分，同时保持绝对回归误差小；推理阶段执行一次前向计算，输出总体分数。输入整个 6 s 片段后，冻结编码器、PRCM、时间建模和回归头一次性给出结果，流程属于离线整段评估。论文报告了模型参数与训练设置，RTF、首字时延、前瞻窗口、缓存占用和推理显存等运行指标在原文中未披露，部署量需要另行测量。

### 数据集分布、主基准与跨库泛化给出什么证据

#### 主观标注与比较口径

XGC-AVQA 的参考片段要求带音轨、长于 6 s，并截为 6 s；源分辨率限定在 1280×720 至 1920×1080、帧率限定在 24 fps 至 30 fps。主观实验由 20 名参与者完成，其中 11 名男性、9 名女性，年龄 19 至 35 岁；正式测试分为 3 场、每场 340 条，播放顺序逐人随机化，场间至少间隔 24 小时，评分条以 0.1 为步长并给出五个文字质量锚点。每条片段分别给声音、画面和总体评分，主基准回归采用总体分数。

原始分数先按每名参与者减均值、除标准差得到标准分，再映射到 0 至 100 分并对参与者求平均，形成每条片段的 MOS；论文报告所有片段的平均 95% 置信区间为 3.2622，最大置信区间低于 8.5651，两项都位于 0–100 分尺度上。这里的高一致性反映 20 名参与者的评分在归一化后较为集中；模型预测置信区间与更广人群的代表性属于另外两类统计问题。

评测在 XGC-AVQA、LIVE-SJTU 和 UnB-AVQ 三个库上进行，按 80%/20% 划分训练与测试，并把同一参考来源产生的失真样本放在同一侧以避免内容泄漏。基线在 100 个随机内容划分上分别评估，XGCAVNet 因计算成本较高只评前 10 个，仍按相同协议；结果以均值与标准差报告。指标为 Spearman 秩相关系数（SRCC）、Pearson 线性相关系数（PLCC）和 Kendall 秩相关系数（KRCC），均以越高越好；在计算这些指标前对预测分做五参数逻辑函数非线性映射。三项数据库汇总的 W.A. 按数据库规模加权，汇总基础是各数据库结果。

#### 主观质量梯度与音视频贡献

在讨论模型相关性之前，先确认编码参数确实形成受试者可分辨的主观质量梯度，并查看总体分数的形状是否过度集中。下面的双子图分别给出 XGC-AVQA 的总体 MOS 分布（原图纵轴标为“Probability Density”，原文文字称“probability density distribution”；按柱高乘箱宽估算曲线积分约为 4.5，大于 1，原文未说明归一化口径，因此这里只按原图与原文的标注转述，不把它当作严格概率密度），以及不同视频 CRF 档位与不同音频码率组合下的 MOS 均值变化，为后续基准的分数范围提供参照。

![原论文 Figure 5：Overall MOS analysis of XGC-AVQA: (a) MOS distribution and (b) MOS variation under different audio…](/audio-research-portal/images/papers/2612.38220/figure-3-8bea88a09f399ec9.png)

*论文图 3：数据集 MOS 分布及其随音频码率与视频 CRF 档位的变化（原论文 Figure 5）。*

子图 (a) 的直方图和按原图轴标称为密度的橙色曲线表明，总体 MOS 大致覆盖 10 至 80，主要分布在 30 至 70，形态近似单峰，分布覆盖了较宽的分数区间。子图 (b) 中，在 CRF = 20、32、37、47 4 条曲线各自内部，音频码率从 16 kbps 升到 32 kbps 再到 128 kbps 时 MOS 都上行；同一音频码率下，4 条曲线由高到低的次序为 CRF = 20、32、37、47，其中 CRF = 20 的蓝圆曲线始终在最高处，CRF = 47 的紫菱形曲线始终在最低处。横轴标的是 16 kbps、32 kbps、128 kbps 三个离散档位，读图时按档位标签理解曲线连接。

接下来考察总体分数与画面、声音分量之间的关系，以及线性模型能在多大程度上解释总体评分。下面的左侧热图给出视频、音频与总体 MOS 两两相关系数，右侧三维坐标展示每个样本的三分量位置、散点和最小二乘拟合平面；散点越贴近拟合平面，线性组合对总体分数的解释程度越高。

![原论文 Figure 6：Audio-visual component analysis of XGC-AVQA: (a) Correlation heat map among the audio, video and…](/audio-research-portal/images/papers/2612.38220/figure-5-69881224919c7eaf.png)

*论文图 5：音频、视频与总体 MOS 的相关热图及三维线性拟合关系（原论文 Figure 6）。*

相关热图按行从上到下为总体、音频、视频 MOS，按列从左到右为视频、音频、总体 MOS；总体与视频的相关系数为 0.9141，总体与音频为 0.6563，音频与视频仅 0.3075，对角线为 1.0000。三维子图给出的最小二乘拟合把总体分数写成 0.758 倍视频 MOS 加 0.454 倍音频 MOS 再减 10.61，原文报告 \(R^2=0.9910\)。问卷中 Q4 的估计也把总体判断的 75.5% 归给视频、24.5% 归给音频，按该权重建模报告 \(R^2=0.9542\)；这些结果共同支持受试者更受画面质量影响，相关与拟合反映同一批评分上的关联，因果效应需要另行实验验证。

问卷还报告 55.0% 的参与者采用先分别评视听再合成的分析式策略，25.0% 采用整体判断，20.0% 在两种策略间切换；内容偏好为 UGC 45.0%、PGC 35.0%、AIGC 20.0%，最难接受压缩失真的比例为 70.0%，高于不真实 AIGC 伪影的 20.0% 和自然拍摄失真的 10.0%。这些比例来自这个 20 人样本，用作描述性统计，外推到其他用户群时需要更大样本。

#### 主基准、子集与跨库表现

第一类基准把多种手工视频与图像质量特征和音频 RASTA-PLP、梅尔频率倒谱系数或线性预测倒谱系数拼接，再用支持向量回归；同时设“去掉音频特征” 对照。第二类基准用 5 种深度视频质量模型与 4 种音频特征提取器组合，再经 3 层多层感知机。整体上第二类强于第一类；第一类中，UnB-AVQ 上部分图像级特征配合某些音频特征时低于去掉音频的对照，说明失真分布会改变特征组合的作用。

深度组内，选择哪个视觉或音频编码器影响明显：DOVER 与 FAST-VQA 通常强于 VSFA、SimpleVQA 和 FasterVQA，Cao 等人的音频特征在多数组合中较稳，SoundNet 在 XGC-AVQA 与 LIVE-SJTU 偏弱、在 UnB-AVQ 的个别组合回升。按原文表 III 逐列核对，XGC-AVQA 上深度基线三项最高值都来自 DOVER 与 VGGish 的组合；下表列出 XGCAVNet 相对该库最强深度基线以及按数据库规模加权后的原文报告提升。

| 评测范围 | SRCC↑ 相对最强深度基线的提升 | PLCC↑ 相对最强深度基线的提升 | KRCC↑ 相对最强深度基线的提升 |
| --- | --- | --- | --- |
| XGC-AVQA | 3.74% | 3.58% | 6.22% |
| 按数据库规模加权的 W.A. | 4.10% | 3.66% | 6.66% |

在 XGC-AVQA 上，DOVER 与 VGGish 组合的 SRCC、PLCC、KRCC 分别为 0.9121、0.9169、0.7462，XGCAVNet 为 0.9495、0.9527、0.8084；该表三格 3.74%、3.58%、6.22% 对应相关系数在 0–1 尺度上的绝对差乘以 100，论文用百分号写出，展示的是绝对点差。W.A. 口径下，按同表逐列核对最强组合为 DOVER 与 Cao 等人的音频特征，XGCAVNet 的 0.9501、0.9540、0.8160 相对其 0.9091、0.9174、0.7494 也对应表中 4.10%、3.66%、6.66% 的绝对点差；W.A. 按数据库规模加权汇总各库指标。

LIVE-SJTU 上，深度基线逐列最高的是 FAST-VQA 与 Cao 等人音频特征的组合，三项为 0.9444、0.9513、0.8061，XGCAVNet 达到 0.9641、0.9684、0.8459。UnB-AVQ 上，DOVER 与 Cao 等人音频特征组合为 0.8450、0.8768、0.7112，XGCAVNet 为 0.8923、0.9048、0.7849；提升幅度更大，同时 UnB-AVQ 的样本量只有 72 条，基线标准差也明显较大，因此均值差需要与划分波动一起看。

在 XGC-AVQA 的 3 种来源子集中，XGCAVNet 的 SRCC、PLCC、KRCC 在 PGC 为 0.9030、0.9120、0.7405，在 UGC 为 0.9576、0.9600、0.8285，在 AIGC 为 0.9432、0.9448、0.8058。三个指标在展示的三个子集中均以 UGC 最高、PGC 最低，说明同一个模型面对专业制作的压缩内容时相关性落后于用户内容和 AIGC；原文报告它在每个子集都优于对应深度基线，子集内的显著性检验属于原文未报告的信息。

跨库测试先在 XGC-AVQA 训练，再到 LIVE-SJTU 与 UnB-AVQ 测试。XGCAVNet 在 LIVE-SJTU 上得到 0.8633、0.8714、0.6830，在 UnB-AVQ 上得到 0.7950、0.8055、0.6077，均为原文表 V 所列方法最优；相比同库训练的 0.9641、0.9684、0.8459 与 0.8923、0.9048、0.7849，跨库结果有明显回落，说明跨来源迁移有效，同时保留可量化的性能损失。

### 消融与参数效率说明哪些增益来自哪里

#### 视觉、音频与融合消融

消融结果在 XGC-AVQA、LIVE-SJTU、UnB-AVQ 与加权汇总上报告，原文称取 10 次重复实验平均。先看去掉或替换视觉分支：去掉视觉分支后，XGC-AVQA 的 SRCC 降到 0.3891，W.A. 降到 0.4228，远低于完整模型的 0.9495 与 0.9501；把 CLIP ResNet50 换成 ImageNet 预训练的 ResNet50 后，W.A. 的 SRCC 为 0.9413，换成 4 个图像质量库预训练的 ResNet50 后为 0.9296，均低于 CLIP。

这一总体优势有清楚例外：在 UnB-AVQ 上，ImageNet 预训练的 ResNet50 版本取得 0.9245、0.9346、0.8212，高于完整模型在该消融组的 0.8923、0.9048、0.7849，显示预训练语义的优势随失真分布变化。LIVE-SJTU 上两者差距很小；W.A. 的优势主要来自 XGC-AVQA 与 LIVE-SJTU。该例外在加权均值之外单独可见，也为跨库选型提示了条件。

音频分支的消融方向较一致。去掉音频分支后，XGC-AVQA 的 SRCC 从 0.9495 降到 0.8577，W.A. 从 0.9501 降到 0.8323；用梅尔频率倒谱系数或线性预测倒谱系数替代 CLAP 后，XGC-AVQA 的 SRCC 分别为 0.9340 与 0.9392，仍低于完整模型。这个结果支持 CLAP 语义表示在该任务中的增益；替代特征本身也携带失真信息，只是组合后较弱。

融合头由两层全连接换成单层全连接并单独回归时，LIVE-SJTU 的 SRCC 从 0.9641 降到 0.9033，UnB-AVQ 从 0.8923 降到 0.6853，降幅最大；这说明非线性融合对跨库差异很敏感。去掉 PRCM 后，XGC-AVQA 的 SRCC 从 0.9495 降到 0.9416，UnB-AVQ 从 0.8923 降到 0.8622，加权汇总从 0.9501 降到 0.9399，方向一致；原文报告整体去除结果，两侧 PRCM 各自的定量贡献需要进一步消融。

#### 参数规模能说明什么

效率方面，原文报告 XGCAVNet 总参数为 70.264M，其中仅 4.398M 参与微调，占总量 6.26%；相对 DOVER 与 SoundNet 组合的 73.722M、DOVER 与 VGGish 组合的 130.592M、SimpleVQA 与 VGGish 组合的 107.222M、FAST-VQA 与 VGGish 组合的 101.716M，参数量分别减少 4.69%、46.20%、34.47% 与 30.92%。这些数字比较模型规模与可训练参数；运行快慢需要吞吐、单样本时延、显存与能耗等测量，原文对这些部署指标的披露有限。

### 适用边界、复现前提与部署代价

证据首先受数据覆盖约束。XGC-AVQA 的失真由 HEVC 4 档 CRF 与 AAC 3 档码率交叉产生，源片段统一截成 6 s，分辨率与帧率范围有限；AIGC 只有 25 条源片段且来自既有公开数据集。它没有覆盖丢包、缓冲、回声、响度战争、长时间运动、4K/8K、全景或实时交互等平台因素，也没有把自然拍摄中的过曝与抖动、生成内容中的不合理运动等作为独立失真注入。因而模型在真实线上平台的泛化仍需新增数据验证。

主观分数由 20 名年龄 19 至 35 岁的参与者给出，原文只说明性别构成，未报告听力或视力筛查、专业背景和更大人群的重复实验；问卷中的 75.5% 比 24.5% 以及线性拟合描述的是这套片段、观看距离和评分程序下的视听权重。评分相关与 \(R^2\) 高不等于因果结论，换成长视频、不同设备或更强调声音的任务，权重可能改变。

模型层面，冻结语义编码器加残差校准能兼顾高层语义与低层伪影，却不能自动解决预训练偏差或所有失真。当前视频侧有时间建模，音频侧没有同样显式的时序 Transformer，最终只在拼接后经多层感知机融合，也没有专门的帧级音画对齐或同步损失；因此它没有显式处理声画错位、延迟和事件不一致，数据集也缺少一致性标签。PRCM 无范数约束，其残差幅度、对极端失真的稳健性仍需额外诊断。

推理是整段 6 s 输入的一次前向，不是生成式解码；论文在 NVIDIA GeForce RTX 3090 GPU、PyTorch 2.5.1 与 CUDA 12.1 上完成实验，但没有给出推理吞吐、显存、端到端时延或流式前瞻，因此不能据此宣称可实时部署。论文称数据集与代码将公开并给出 GitHub 链接；该链接只能确认论文提到它，不能确认代码、权重和数据集已经实际发布，更不能推断可直接运行。复现还需补齐原文遗漏的抽样帧数、音频采样率、梅尔谱参数、隐藏维度与训练轮数。

选型时，如果目标是混合来源、以压缩失真为主、可离线整段评估且重视高层语义，现有证据支持优先考虑该设计；如果要求实时流式、强同步判别、未见过失真或严格统计显著性，则当前证据不足。跨库结果虽为最优但显著低于同库训练，XGCAVNet 只在 10 个划分上评测，基线在 100 个划分上评测，且没有报告显著性检验，这些限制在比较精心调过的替代方案时尤其重要。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：数据集片段长 6 s，源帧率 24 fps 至 30 fps；音频由 AAC 以 128 kbps、32 kbps、16 kbps 压缩，模型输入采用对数梅尔谱。音频采样率、窗长、步长、梅尔带数和音频特征维度原文未披露；PRCM 有 3 个倒残差块，未给出下采样倍数。
- **训练与评测数据**：XGC-AVQA：85 条参考序列（25 条 PGC、35 条 UGC、25 条 AIGC）及 1,020 条 6 s 失真样本，主观分数含音频、视频、总体；在 XGC-AVQA、LIVE-SJTU、UnB-AVQ 上按 80%/20% 内容级划分，同源失真不跨侧；基线用 100 个随机划分，XGCAVNet 用前 10 个。另以 XGC-AVQA 训练后跨库测试 LIVE-SJTU 与 UnB-AVQ。
- **算力与训练耗时**：全部实验使用 NVIDIA GeForce RTX 3090 GPU、PyTorch 2.5.1 和 CUDA 12.1；原文未披露 GPU 数量、训练步数、训练时长和能耗。
- **核心超参数与配置**：优化器 Adam，初始学习率 0.0001，批大小 16；CLIP ResNet50 与 HTSAT-CLAP 冻结；视频 CLIP 特征 1024 维，1 个 Transformer 编码器块、8 个注意力头；PRCM 含 1×1 卷积、3 个倒残差块与自适应平均池化；损失为均方误差加 0.5 倍排序损失，排序对要求 MOS 差值严格大于 0.01，等于时不入选，排序边际为 0.01；音频特征维度与训练轮数原文未披露。
- **推理速度与部署开销**：总参数 70.264M，其中可训练 4.398M，占 6.26%；相对 DOVER 与 SoundNet、DOVER 与 VGGish、SimpleVQA 与 VGGish、FAST-VQA 与 VGGish 四个组合，总参数分别减少 4.69%、46.20%、34.47%、30.92%。原文未披露推理时延、吞吐、显存、能耗、RTF 或 TTFA；推理为 6 s 整段一次前向，未见流式配置。
- **开源产物与协议状态**：论文称数据集和代码将公开，并给出 <https://github.com/Handvery/XGC-AVQA>。该链接当前可访问只能证明论文提到它，不能确认代码、预训练权重或数据已由作者实际发布；权重与可直接运行环境状态原文未说明。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.38220v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建含 PGC、UGC、AIGC 共 85 条源片和 1020 条失真样本，并同时标注音频、视频与总体 MOS 的混合源 AVQA 基准。

- 核心优势：在同一内容级划分下系统比较手工与深度基线，并提供视觉、音频、融合方式和 PRCM 的直接组件消融。

- 核心优势：在 XGC-AVQA 及 LIVE-SJTU、UnB-AVQ 保留的跨库对照中多数指标点估计胜出，同时如实报告 UnB-AVQ 上 ImageNet 视觉变体三项均反超。

- 主要短板：基准方法运行 100 次随机划分而 XGCAVNet 仅运行前 10 次，且无配对显著性检验，比较稳定性与统计口径不对等。

- 主要短板：数据仅覆盖 85 条源片和压缩失真轴，AIGC 全部来自单一既有集合，主观实验亦未说明受试者筛选、离群剔除与来源盲化。

- 主要短板：表 II 的 PLCC 提升 +15.07% 与同表更高 PLCC 对照行的数值关系不匹配，削弱该增益声明的可复核性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
