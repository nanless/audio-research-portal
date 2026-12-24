---
title: "DINOv3.AVS: Aligning then Adapting DINOv3 with Modality-Customized Experts for Audio-Visual Segmentation"
date: 2026-12-23
draft: false
tags: [音视频发声对象分割, 混合专家模型, Adapter, 对比学习]
categories: [论文速递]
description: "冻结的 DINOv3 视觉先验需先经模态定制专家注入音频条件、再用发声前景对齐与像素分割解耦，才能在 AVSBench 与 VPO 的所报指标上取得提升，但信号规格、实时成本和统计稳健性仍未给出。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33359"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "DINOv3.AVS：先对齐发声前景，再适配密集掩膜分割"
paper_digest_original_title: "DINOv3.AVS: Aligning then Adapting DINOv3 with Modality-Customized Experts for Audio-Visual Segmentation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33359v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33359v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33359v1.pdf"
paper_digest_version_manifest_sha256: "115d81ef6298294d85326e157b51ff157c067779be205b77b4fb407bee129fc5"
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.contrastive","label":"对比学习"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "冻结的 DINOv3 视觉先验需先经模态定制专家注入音频条件、再用发声前景对齐与像素分割解耦，才能在 AVSBench 与 VPO 的所报指标上取得提升，但信号规格、实时成本和统计稳健性仍未给出。"
paper_digest_reader_sections: [{"heading":"密集视觉先验很强，但共享适配路径难以让音频决定发声区域","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"在冻结骨干上插入模态定制专家，并先对齐前景再适配掩膜","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MCMoE 以视觉查询音频，并让三组专家分别保留、条件化与交互","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段目标先把前景对应学清楚，再用像素监督约束分类与边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一口径下报告主结果，并区分视觉骨干、指标实现与定性样本","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融表明模态分工和两阶段解耦有效，但小差值不能当作统计显著","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据支持方法方向，但信号规格、计算代价与统计稳健性仍未闭合","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hefei University of Technology"],"name":"Miao Zhang"},{"affiliations":["Hefei University of Technology"],"name":"Tianrui Hui"},{"affiliations":["Hefei University of Technology"],"name":"Shaofei Huang"},{"affiliations":["Hefei University of Technology"],"name":"Yaxiong Wang"},{"affiliations":["Hefei University of Technology"],"name":"Shengeng Tang"},{"affiliations":["Hefei University of Technology"],"name":"Lechao Cheng"},{"affiliations":["Hefei University of Technology"],"name":"Nan Pu"},{"affiliations":["Hefei University of Technology"],"name":"Zhun Zhong"}]
paper_digest_abstract_sha256: "14bd2075052e6c0619795e401b6edf48bbc0b9883085a08b3bd6cabbf456159d"
paper_digest_sidecars: {"citation.bib":{"sha256":"89d9d2e4085dc9da811b3fbef0f75667024355628f98d1de0b1bf6b50012b434","url":"/audio-research-portal/client/papers/2026-12-23/2612-33359/citation.bib"},"citation.json":{"sha256":"8f6d15a92843b53e9d5f8bc7ee9fb086eb1bbe34be5ae67c08b6bec2a44020ea","url":"/audio-research-portal/client/papers/2026-12-23/2612-33359/citation.json"},"citation.ris":{"sha256":"35bf57de9d29930ead91e485b70a4cc9ff470090ee720fc6d48754c141b226c9","url":"/audio-research-portal/client/papers/2026-12-23/2612-33359/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"99851e3cc8b74efb28cb529efb6694d8c067d54dd68c13bb117d5df410270fb9","url":"/audio-research-portal/client/papers/2026-12-23/2612-33359/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "774df13bc0e7a05f27190936fde3b0eb6b6f4b6d02f5b84a0b084af8dec8c707"
paper_digest_api_reader_plan_sha256: "eaacfd2c8851a4a73181bc2b5e0e8daf6ba666f88accf1bd614ad0cd05c55339"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "88476fb7037b875a6656551974abf3b80a9b3b954e30aa996f46c68842f78fde"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e366c907e970a92d21ae383959b269168dd3aa85fabbf23cd9048d5191dbb613"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a7b7547d94b5526b38771240651af300e2a84414451f2d4c7d3beafb2f9ac6e7"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d473028fd0a232c550046c585ffb8fab64ac330805369eda1d6e675f47917176"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 DINOv3.AVS：先对齐发声前景，再适配密集掩膜分割

> 英文题目：*[DINOv3.AVS: Aligning then Adapting DINOv3 with Modality-Customized Experts for Audio-Visual Segmentation](https://arxiv.org/abs/2612.33359v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 7.2/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Miao Zhang：Hefei University of Technology
- Tianrui Hui：Hefei University of Technology
- Shaofei Huang：Hefei University of Technology
- Yaxiong Wang：Hefei University of Technology
- Shengeng Tang：Hefei University of Technology
- Lechao Cheng：Hefei University of Technology
- Nan Pu：Hefei University of Technology
- Zhun Zhong：Hefei University of Technology

## 📌 核心摘要

**问题与瓶颈：** 音视频发声对象分割（audio-visual segmentation, AVS）以视频帧和对应音频为输入，输出每帧中正在发声对象的像素掩膜；S4、MS3 只要求类别无关前景，AVSS 还需给出语义类别。DINOv3 虽能提供细粒度空间结构、边界和对象对应，但其视觉特征本身音频无关，直接以像素级分割损失做端到端适配容易让强视觉先验主导，使“哪个对象正在响”的音频—视觉对应成为间接副产物，进而削弱声源定位与后续掩膜边界。该设计因此把问题拆为视觉先验保持、音频条件注入和跨模态交互三类异质需求，避免它们被同一共享变换强行耦合。

**核心思路与方法架构：** DINOv3.AVS 保持 DINOv3 与 HTS-AT 编码器冻结，在四个视觉层级用模态定制混合专家（Modality-Customized Mixture-of-Experts, MCMoE）适配器将视觉先验保持、音频条件注入和跨模态协同分别交给视觉、音频、协同三组低秩专家：视觉 token 以交叉注意力查询音频形成视觉索引音频特征，共享路由器读取协同表示并为全部专家分配权重，专家输出再与该音频特征作为残差写回冻结视觉流，使音频无关特征变为音频条件多模态表示。训练采用 Align-then-Adapt（ATA）：先只用发声前景对比损失和音频条件间隔损失优化 MCMoE，显式对齐音频与发声前景；再在像素级监督下联合适配 MCMoE 与查询式分割解码器。推理只需匹配的视频—音频对，不输入前景提示。

**关键实验与核心代价：** Avg. 是各子集内 Jaccard 指数（MJ）与 F 值（MF）的均值，以下均分别报告各子集而非跨数据集宏平均。在 AVSBench 官方口径下，ViT-L/16 在 AVSS、S4、MS3 的 Avg. 分别为 60.0、90.8、76.5，分别高于最强先行 VCT、ICF、VCT 的 53.4、90.1、74.5；AVSS 的 MJ/MF 为 57.8/62.2，亦高于 VCT 的 51.2/55.5。在 CAVP 实现的替代度量下，AVSS 的 Avg. 为 77.1，高于 BYOAVP 的 69.6，M*J/M*F 分别为 72.4/81.7 与 64.7/74.5；VPO 上 ViT-L/16 在 VPO-MSMI 的 Avg. 为 79.5，高于 BYOAVP（Swin-B 视觉骨干、CLAP 音频骨干）的 71.5，VPO-SS 的 Avg. 为 84.0，高于其 75.5。ViT-B/16 与 ViT-L/16 在 VPO-SS 的 Avg. 同为 84.0，ViT-S/16 在 AVSS 的 Avg. 为 53.0，低于 VCT 的 53.4。消融在 ViT-S/16 的 AVSS 上按同一口径进行：DINOv3 分割基线、仅适配 MCMoE、完整 ATA 的 Avg. 依次为 48.2、51.9、53.0；MLP 适配器、Plain MoE 与联合训练变体的 Avg. 分别为 50.3、50.1、51.0，均低于 53.0。每个 MCMoE 含 24 个 64 维低秩专家，视觉、音频和协同三组各 8 个；原文未给总参数量、训练硬件、显存、吞吐或时延。

**适用边界与深读导览：** 结论限定于 AVSBench 的 S4、MS3、AVSS 与合成 VPO 基准，训练输入为 384 × 384，且依赖匹配的视频—音频对及冻结的 DINOv3、HTS-AT 权重；前景对齐阶段还使用 VGG-SS 和 AVATAR 的框标注，两套 AVSBench 度量不能混读，真实场景、未匹配音频、未见语义类别和流式长视频仍未验证。深读时应重点核查 MCMoE 三组专家分工如何改变音频条件响应、ATA 两阶段损失对声源定位与边界的贡献，以及两套 AVSBench 度量与 VPO 口径下的性能权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 密集视觉先验很强，但共享适配路径难以让音频决定发声区域

音频视觉分割（AVS）的输入是一条视频及其配对音频，输出是每一帧中发声对象的掩膜；有语义标注时还要给出类别。若记输入为 \(T\) 帧视频及其音频片段，则输出 \(Y\) 的形状为 \(T\times H\times W\times K\)，其中 S4 与 MS3 采用类别无关设置，故 \(K=1\)，AVSS 还要在掩膜上区分发声对象类别。任务同时要求精细的空间边界和可靠的音频—视觉对应，二者需要配套成立。

难点在于两种能力来源不同。DINOv3 等视觉基础模型已有很强的密集视觉表征，能保留物体结构与边界；其预训练特征本身与输入音频无关。若只在共享跨模态路径末端用像素级分割损失一并训练，对应关系只是分割目标的隐式副产物，模型容易依赖强视觉先验，预测看起来合理却对当前声音不敏感；而识别哪个物体正在发声属于物体级对应，掩膜是否贴边属于像素级任务，两者被同一损失耦合后更难分别纠偏。

因此，一个可检验的改进方向是把两件事拆开：先用匹配与错配音频直接约束发声前景的对应，再在像素级监督下适配分割解码器；同时由视觉、音频与协同专家组分别承担视觉先验保留、音频条件注入和跨模态交互。下文的方法正是围绕这两个矛盾展开。评测时要用 MJ、MF 及其算术平均值判断分割结果，并把模块作用与视觉骨干自身变强的影响分开。

### 在冻结骨干上插入模态定制专家，并先对齐前景再适配掩膜

#### 输入、4 级特征与掩膜去向

为把一条数据流讲清，取一条贯穿本节的样本：\(T\) 帧、每帧 \(384\times384\) 的视频及其配对音频。音频采样率、视频帧率以及这 \(T\) 帧对应的时长在原文中留空，下面保留 \(T\) 与原文的音频维度，计算只使用显式给出的量。DINOv3 的图像块边长 \(P=16\)，于是每帧有 \(24\times24\) 个空间块；原文把视觉特征记为 \(F_v^\ell\)，其形状是 \(T\times H_p\times W_p\times C_v\)，这里 \(H_p=W_p=24\)，通道数 \(C_v\) 未说明。

音频经冻结的 HTS-AT 编码为四个层次的 \(F_a^\ell\)，形状只写作 \(T\times H_a^\ell\times W_a^\ell\times C_a^\ell\)，具体高宽与通道由原文保留为符号。视觉骨干同样冻结，MCMoE 插在四个 DINOv3 阶段，把当前视觉特征与其对应音频特征转换为音频条件化更新，再送回后续冻结的 Transformer 块。适配后的 4 级视觉特征与最深一层音频特征进入查询式分割解码器，最终输出 \(T\) 帧、每帧 \(H\times W\) 像素、\(K\) 类的掩膜；上面的 \(384\times384\) 输入因此对应每帧 \(384\times384\) 的最终掩膜，而 \(C_v\)、音频特征维度和解码器内部通道均作为原文未披露项保留。

这条主干的模块关系可先按总体框架定位：左侧视频进入冻结的 DINOv3 视觉主干，顶部音频进入冻结的 HTS-AT，4 级 MCMoE 改造后的视觉特征在右侧分成前景对齐与分割适配两段，底部再把两阶段的损失分支展开。下图给出从输入波形和视频帧到最终掩膜的整体连接，以及 2 级优化各自监督什么。

![原论文 Figure 2：Overview of our proposed DINOv3.AVS framework.](/audio-research-portal/images/papers/2612.33359/figure-2-10dae134c0f5edbb.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：总体框架：冻结 DINOv3 与 HTS-AT 的四级特征经 MCMoE 改造，再按前景对齐与分割适配两阶段训练（原论文 Figure 2）。*

总体框架的上半区把视频帧送入含四个编号阶段和 MCMoE 的 DINOv3 主干，把音频波形送入 HTS-AT，并得到分层音频表示；更新后的 4 级视觉特征在右侧分别进入第一阶段的对齐框和第二阶段的分割解码器。右上用不同颜色箭头区分两个阶段的数据流，分割解码器包含查询生成、若干解码块与预测盒。下半区左、中两块分别是第一阶段的发声前景对比损失和音频条件间隔损失，右块是第二阶段的分类、掩膜与 Dice 目标；这一布局对应两个阶段各自的监督位置。

#### 两阶段优化与推理路径

第一阶段只使用适配后最深层的视觉特征与最深音频特征，在有发声前景掩膜或边界框标注的帧上学习音频—视觉对应，并且只更新 MCMoE 适配器；只有框标注的数据会先转成粗糙前景掩膜。第二阶段从第一阶段权重初始化，联合更新 MCMoE 与分割解码器，使用像素级 AVS 监督完成类别分类和掩膜细化；DINOv3 与 HTS-AT 在两阶段都保持冻结。这样，第一阶段的梯度直接落在音频条件与对应关系上，第二阶段才学习完整对象区域和边界。

推理与训练方向不同：已训练模型只需一条配对视频与音频，沿冻结骨干和已学适配器向前得到掩膜，推理路径只处理这条匹配输入；批内负样本与从数据集音频池采样错配音频都只出现在训练阶段。第二阶段的像素损失只在训练时反向传播，推理输出就是每帧、每个类别的掩膜结果。论文的推理描述限于这一配对前向路径；流式分块、缓存或前瞻窗口留待另行验证。

### MCMoE 以视觉查询音频，并让三组专家分别保留、条件化与交互

#### 源特征、交叉注意力与低秩专家

在某一阶段，先把视觉特征 \(F_v^\ell\) 与音频特征 \(F_a^\ell\) 投影到同一维度，投影后的维度由原文保留为符号。以视觉标记为查询、音频标记为键和值做交叉注意力，得到视觉索引的音频特征 \(\tilde F_a^\ell\)。这里的检索范围限于当前样本的音频标记；检索之后才进入特征融合。原文据此构造 3 路源特征：视觉路 \(S_V=\mathrm{LN}(F_v^\ell)\)，音频路 \(S_A=\mathrm{LN}(\tilde F_a^\ell)\)，协同路 \(S_S=\mathrm{LN}(F_v^\ell+\tilde F_a^\ell)\)，其中 LN 表示层归一化。

每个专家组内的专家实现为低秩残差变换 \(E_e^g(S_g)=W_{\mathrm{up},g}^{e}W_{\mathrm{down}}S_g\)，其中 \(g\in\{V,A,S\}\)，下行投影在全部专家间共享，上行投影依专家而异；投影矩阵的秩和输入通道由原文保留为符号。实现中每个适配器共有 24 个专家，三个模态组各 8 个，即 \(m=8\)，专家维度为 64。视觉专家处理 \(S_V\)，音频专家处理 \(S_A\)，协同专家处理 \(S_S\)；三者分别承担保留视觉结构、形成音频条件提示和建模跨模态交互。

3 路源特征如何进入专家与路由，可由下面的细节架构配合理解：左侧视觉块作为交叉注意力查询，左下音频表示提供键和值；视觉源特征进入视觉专家，索引音频进入音频专家，二者协同进入协同专家；路由再给各专家分配权重。这里先看连接关系，归一化后的实际权重在下一小节说明。

![原论文 Figure 3：Detailed architecture of MCMoE.](/audio-research-portal/images/papers/2612.33359/figure-3-bbf9e74ce6268ff5.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：MCMoE 细节：视觉块查询音频，三组专家经共享路由加权后与音频条件特征共同形成残差（原论文 Figure 3）。*

细节图左上是蓝色视觉块，左下是橙色音频圆柱；交叉注意力收到视觉查询以及音频键、值后，在右下生成圆柱状 \(S_A\)。视觉块本身形成上方 \(S_V\)，二者相加后再归一化得到中间紫色 \(S_S\)，三者分别送入右侧视觉、协同、音频专家框，每个框内列出 1 到 \(m\) 个专家。路由框读取 \(S_S\)，在 3 条小型柱状分布图中给出视觉、协同、音频的专家对数几率；柱高表示路由对数几率的相对高低，横轴只标专家序号与省略号，纵轴服务于相对展示；概率极值应以归一化权重为准。

#### 路由归一化与残差注入

共享路由模块接收 \(S_S\)，为三组各输出 \(m\) 个对数几率 \(Z_V,Z_A,Z_S\)。每个对数几率除以路由温度 \(\tau_r\) 后经过 \(\operatorname{sp}\) 正激活，再在三组共 \(3m\) 个专家上归一化，得到非负且总和为 1 的权重 \(\pi_e^g\)；\(\tau_r\) 的数值在原文中留空，计算时保留符号。适配残差由视觉索引音频特征的直通项与全部加权专家输出相加得到，即 \(\Delta F_v^\ell=\tilde F_a^\ell+\sum_{g\in\{V,A,S\}}\sum_{e=1}^{m}\pi_e^gE_e^g(S_g)\)，再用 \(F_v^\ell+\gamma_m\Delta F_v^\ell\) 更新当前视觉特征；缩放因子 \(\gamma_m\) 同样保留为符号。

这一残差结构保留预训练视觉特征的原值通路，音频条件特征又通过直通项进入残差，专家在其上补充可学习修正。若某专家权重接近 0，其贡献很小，视觉原值仍由残差通路保留。更新后的特征才送入后续冻结的 DINOv3 块，因此训练时反向传播更新适配器及第二阶段解码器，冻结骨干保持原值。路由权重是样本相关的软加权，连续覆盖多个专家；有限项选择只用于消融中的普通混合专家。

### 两阶段目标先把前景对应学清楚，再用像素监督约束分类与边界

#### 第一阶段：发声前景对齐

第一阶段的监督来自发声对象的前景掩膜；只有边界框的数据集如 VGG-SS、AVATAR 先转为粗糙前景掩膜。记第 \(i\) 条视频第 \(t\) 帧的二元前景掩膜为 \(M_{i,t}\)，在适配后的最深层视觉特征上只对掩膜所指的视觉块取平均并投影，得到 \(v_{i,t}\)；音频则取最深特征做全局平均池化并投影，得到片段级嵌入 \(a_i\)。对每个 \(v_{i,t}\)，同视频音频 \(a_i\) 是正样本，小批中其他视频的音频是负样本，形成视觉到音频的对比项；反过来，每个 \(a_i\) 以同视频 \(T\) 帧的前景视觉嵌入为正样本，得到音频到视觉项，两项各除以批大小与帧数后取二分之一之和。

第二个目标使用训练时从数据集音频池采样的错配音频 \(A_i^-\)。同一 MCMoE 适配器分别处理视频配匹配音频和视频配错配音频，得到两套最深层更新视觉特征；以匹配音频的片段嵌入 \(a_i^+\) 为共同参照，在各自前景掩膜内逐视觉块计算余弦相似度并平均，得到响应 \(r_{i,t}^+\) 与 \(r_{i,t}^-\)。损失为 \(\max(0,\delta-(r_{i,t}^+-r_{i,t}^-))\)：匹配音频响应高于错配音频至少 \(\delta\) 时该项归零，恰好相差 \(\delta\) 也归零；低于 \(\delta\) 时产生非零梯度。原文将对比损失与音频条件间隔损失分别加权 1.0 和 0.25，间隔 \(\delta\)、对比温度 \(\tau_c\) 和路由温度 \(\tau_r\) 的数值在原文中留空。

第一阶段总目标是对比损失加 0.25 倍的间隔损失，只优化 MCMoE 适配器；DINOv3 与 HTS-AT 保持冻结。原文报告此阶段训练 4.5K 次迭代，批大小为 8，使用 AdamW。这里的错配音频仅作为训练阶段的监督来源，用于改变所给音频条件；推理输入为成对的视频与音频，模型输出掩膜，声音内容由输入提供。

#### 第二阶段：分割适配与损失约束

第二阶段用第一阶段权重初始化 MCMoE，并把四个层次的更新视觉特征投影、缩放到多尺度特征金字塔，与最深音频特征一起送入查询式分割解码器。原文采用与 VCT 相关的查询式结构，在预测与真值掩膜间做二分匹配，并最小化分类损失、掩膜二元交叉熵和 Dice 损失之和；三项权重分别为 2.0、5.0、5.0。此时适配器与解码器共同更新，冻结的 DINOv3 和 HTS-AT 保持原值。

实现细节方面，两阶段输入均为 \(384\times384\)，初始学习率为 \(1\times10^{-4}\)，权重衰减为 0.05，优化器为 AdamW；S4、MS3、AVSS 的第二阶段批大小分别为 2、2、8，迭代次数分别为 45K、40K、50K。由于第一阶段要用到前景掩膜或边界框、第二阶段只看像素级掩膜，二者的样本监督与可训练参数边界不同；后续消融把三套数据同时放进一个联合训练阶段，用来区分额外数据的贡献与两阶段拆分的贡献。

### 统一口径下报告主结果，并区分视觉骨干、指标实现与定性样本

#### 评测口径与可比性

评测在 AVSBench 的 AVSS、S4、MS3 与 VPO 的 VPO-SS、VPO-MS、VPO-MSMI 上进行。S4 与 MS3 分别做类别无关的单源与多源发声对象分割，AVSS 还要求对发声对象做语义分类；VPO 为合成基准，并按 CAVP 的实现使用立体声音频训练。MJ 是预测掩膜与真值掩膜的交并比；MF 先取精确率 \(P\) 与召回率 \(R\)，再按 \(\frac{(1+\beta^2)PR}{\beta^2P+R}\) 计算，原文取 \(\beta^2=0.3\)，两项指标都越高越好。原表所称平均分是 MJ 与 MF 两个已报告指标的算术平均；其计算基于两个指标值，全部样本合并或按类别宏平均属于另一种统计口径。

原文明确说明，AVSBench 的官方实现与 CAVP 的替代实现会给出显著不同的数值结果，所以采用两种实现的方法分别在各自口径内比较。跨方法表的视觉骨干和音频编码器也各有差异，表中领先模型的总体优势由骨干、编码器与模块共同构成；固定 ViT-S/16 的消融实验用于隔离适配器与训练策略的作用。VPO 训练采用立体声音频，其输入条件与对应比较方法一并核对。

表 1 按 AVSBench 官方指标实现列出三个子集的比较行，保留方法、参考文献、视觉骨干、子集名称以及平均分、MJ、MF 三列，所有数值与空项沿用原表。下面的说明按同一列内的指标方向核对高低，并把平均分、MJ、MF 分别看待；不同指标分别比较，不同实现的数值差分别计算。

| Method | Reference | Backbone | AVS-Semantic (AVSS) Avg. | MJ | MF | Avg. | Single-Source (S4) MJ | MF | Avg. | Multi-Source (MS3) MJ | MF |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TPAVI [41] | ECCV’22 | PVT-v2 | 32.5 | 29.8 | 35.2 | 83.3 | 78.7 | 87.9 | 59.3 | 54.0 | 64.5 |
| AQFormer [15] | IJCAI’23 | PVT-v2 | – | – | – | 85.5 | 81.6 | 89.4 | 66.6 | 61.1 | 72.1 |
| ECMVAE [28] | ICCV’23 | PVT-v2 | – | – | – | 85.9 | 81.7 | 90.1 | 64.3 | 57.8 | 70.8 |
| CATR [20] | ACM MM’23 | PVT-v2 | 35.7 | 32.8 | 38.5 | 85.5 | 81.4 | 89.6 | 64.5 | 59.0 | 70.0 |
| AVSC [22] | ACM MM’23 | PVT-v2 | – | – | – | 84.4 | 80.6 | 88.2 | 61.7 | 58.2 | 65.1 |
| BAVS [23] | TMM’24 | Swin-B | 35.6 | 33.6 | 37.5 | 86.3 | 82.7 | 89.8 | 62.8 | 59.6 | 65.9 |
| AVSBG [12] | AAAI’24 | PVT-v2 | – | – | – | 86.1 | 81.7 | 90.4 | 61.0 | 55.1 | 66.8 |
| GAVS [35] | AAAI’24 | ViT-B | – | – | – | 85.2 | 80.1 | 90.2 | 70.6 | 63.7 | 77.4 |
| AVSegFormer [9] | AAAI’24 | PVT-v2 | 39.4 | 36.7 | 42.0 | 86.0 | 82.1 | 89.9 | 63.9 | 58.4 | 69.3 |
| UFE [26] | CVPR’24 | PVT-v2 | – | – | – | 86.8 | 83.2 | 90.4 | 66.5 | 62.0 | 70.9 |
| COMBO [37] | CVPR’24 | PVT-v2 | 44.1 | 42.1 | 46.1 | 88.3 | 84.7 | 91.9 | 65.2 | 59.2 | 71.2 |
| TeSO [36] | ECCV’24 | Swin-B | 42.1 | 39.0 | 45.1 | 88.3 | 83.3 | 93.3 | 73.1 | 66.0 | 80.1 |
| SelM [18] | ACM MM’24 | PVT-v2 | 44.1 | 41.3 | 46.9 | 87.4 | 83.5 | 91.2 | 65.8 | 60.3 | 71.3 |
| AVSBias [33] | ACM MM’24 | Swin-B | 47.2 | 44.4 | 49.9 | 88.2 | 83.3 | 93.0 | 74.0 | 67.2 | 80.8 |
| AAVS [27] | ECCV’24 | Swin-B | 50.9 | 48.5 | 53.2 | 87.3 | 83.2 | 91.3 | 72.5 | 67.3 | 77.6 |
| ICF [39] | ICCV’25 | PVT-v2 | 48.2 | 45.0 | 51.3 | 90.1 | 86.6 | 93.5 | 69.9 | 64.4 | 75.4 |
| VCT [16] | CVPR’25 | Swin-B | 53.4 | 51.2 | 55.5 | 89.8 | 86.2 | 93.4 | 74.5 | 67.6 | 81.4 |
| DGCM-AVS [8] | TMM’26 | PVT-v2 | 48.7 | 46.4 | 51.0 | 88.8 | 85.2 | 92.4 | 69.4 | 63.2 | 75.5 |
| DINOv3.AVS (Ours) | – | ViT-S/16 | 53.0 | 50.7 | 55.3 | 88.3 | 84.2 | 92.3 | 70.8 | 65.9 | 75.6 |
| DINOv3.AVS (Ours) | – | ViT-B/16 | 57.1 | 54.7 | 59.4 | 89.9 | 86.3 | 93.5 | 71.8 | 66.6 | 77.0 |
| DINOv3.AVS (Ours) | – | ViT-L/16 | 60.0 | 57.8 | 62.2 | 90.8 | 87.4 | 94.1 | 76.5 | 71.0 | 82.0 |

由表 1 中 ViT-L/16 这一行与其余全部可比行逐格核对，60.0%、57.8% 与 62.2% 分别是 AVSS 的平均分、MJ 和 MF 列最高值，90.8%、87.4% 与 94.1% 对应 S4，76.5%、71.0% 与 82.0% 对应 MS3；因此该变体在三个子集的三类数值上均处于表内最高位置。原文还报告 AVSS 平均分比此前最佳方法 VCT 高 6.6%，MS3 的 MJ 相应提高 3.4%。这里的差距均指同一指标、同一官方实现下的数值差，各指标独立比较；由于骨干、音频编码器和训练设置各有差异，这些总体增益包含模块之外的来源。

从 ViT-S/16、ViT-B/16 到 ViT-L/16，原表在 AVSBench 三个子集上的平均分与单项指标总体呈连续上升，作者据此认为更强的预训练稠密视觉表征有利于适配；三个变体的容量不同，原文未给参数量，这一趋势同时包含骨干容量变化，纯算法收益需以同尺寸或固定骨干对照衡量。在 CAVP 替代指标实现下，ViT-L/16 的平均分为 77.1%，相对此前最佳的 BYOAVP 报告值高 7.5%；在 VPO 三个子集上相对 BYOAVP 的平均分提升分别为 8.5%、8.3% 与 8.0%。这些数值属于另一实现或其他基准，应与表 1 的百分数分别比较。

#### 定性对照与结论边界

定量结果之外，原文用 AVSS 中的两段视频展示模型如何响应发声变化。两段序列各按四列排列，图中从上到下依次是音频波形与当前发声类别、原视频帧、真值掩膜、VCT 预测和本文预测；颜色编码语义类别，分类置信度另由模型概率表示。观察时先看左侧婴儿序列从第一列的发声转为后三列无声，再看右侧女孩与吉他序列四列持续发声，并逐列比较真值、VCT 与本文预测的掩膜是否保留或撤销。

![原论文 Figure 4：Qualitative comparison on the AVSS subset.](/audio-research-portal/images/papers/2612.33359/figure-4-8a8b64779a5de193.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 4）

*论文图 4：AVSS 定性对照：静默后抑制婴儿误报，并在持续有声的四帧中覆盖女孩与吉他（原论文 Figure 4）。*

左侧序列的音频标注只在第一列标为婴儿发声，后三列为无发声类别，真值掩膜也只覆盖第一列；图中 VCT 在后三列仍保留婴儿掩膜，而本文预测在静默后撤销该覆盖。右侧四列均标注女孩与吉他，真值在四列中都覆盖两类目标，本文预测也逐列保留二者；VCT 则在部分列给出不完整的两类目标覆盖，出现漏检。该对照说明模型能在视觉内容相近时利用音频变化抑制已静默对象并保留持续发声区域；图中样本限于两个序列，作用在于机制展示，定量结论由前述表格承担。

### 消融表明模态分工和两阶段解耦有效，但小差值不能当作统计显著

#### 组件与训练顺序

固定 DINOv3 ViT-S/16 的消融以移除两套设计的冻结视觉基线为起点：AVSS 平均分 48.2%，VPO-MSMI 平均分 69.1%。只插入 MCMoE 适配器后，两处升至 51.9% 与 74.2%；完整 ATA 训练进一步达到 53.0% 与 75.8%。联合训练变体保留 VGG-SS、AVATAR 与 AVSS 数据，但仍在单阶段共同优化对齐和分割，只达 51.0% 与 73.9%，低于两阶段的 53.0% 与 75.8%。这说明两阶段差值除数据可见范围外，还对应目标拆分方式的影响。

适配器设计对照更直接：普通多层感知机（MLP）适配器在 AVSS 和 VPO-MSMI 分别得 50.3% 与 72.6%，无模态分工、只保留相同专家数与 64 维的普通混合专家在 AVSS 为 50.1%，略低于 MLP，在 VPO-MSMI 为 73.2%，原文称比 MLP 高 0.6%；模态定制 MCMoE 则为 51.9% 与 74.2%。因此原文据此判断收益来自把视觉保真、音频条件和协同交互分组，专家组的设计贡献由这一对照体现；普通混合专家在 AVSS 上的小幅落后也显示专家数量本身难以稳定带来提升。

#### 对齐目标与分量

再看专家组本身：只用视觉专家组时，AVSS 的 MJ 与 MF 为 49.1% 与 53.6%；加入音频专家组后为 49.5% 与 54.3%；再加入协同专家组后为 50.7% 与 55.3%，对应三组齐备的最终值。对齐目标消融的基础取平均分 51.9%，对应只保留 MCMoE 适配器的设置；只加入发声前景对比损失为 52.1%，只加入音频条件间隔损失为 52.3%，两者同时加入为 53.0%，MJ 与 MF 相比基础分别提高 1.1% 与 1.2%。原文明说音频条件间隔损失的单项增益略大，两者组合最好。

这些结果支持各条路径确有作用，同时原文报告的是单次数值，随机种子重复、置信区间和显著性检验留待补充；固定 ViT-S/16 的结果适用于该视觉骨干，换骨干或换数据集后的提升幅度需另行验证。因而这些消融适合提供方向性判断，微小排序宜作为待复核信号，尤其是普通混合专家与 MLP 在 AVSS 上的接近结果。

### 证据支持方法方向，但信号规格、计算代价与统计稳健性仍未闭合

#### 复现证据的缺口

复现所需的若干量在原文中留空：音频采样率、视频帧率、片段秒数、音频四层特征高宽与通道、适配投影维度、路由温度、对比温度、间隔阈值、残差缩放值，以及 GPU（图形处理器）或 TPU（张量处理器）型号和训练总耗时。原文明确给出优化器、初始学习率、权重衰减、批大小、迭代数、专家数、专家维度、输入尺寸和各损失权重；训练参数量与推理资源则属于待补信息。复现时应保持这些量的未知状态，以维持与原文一致的条件。

资源状态也需按证据范围处理：现有证据仅确认 AVSBench、VPO、VGG-SS、AVATAR、DINOv3、HTS-AT 等名称及文献引用；作者代码、适配器权重与演示的可获得性需另行核查。第一阶段还需要发声前景掩膜或边界框，其中 VGG-SS、AVATAR 的边界框会被转成粗糙掩膜，这带来额外标注数据和预处理要求；完整复现需要同时准备这些数据与相应流程。

#### 比较与部署边界

比较层面有三重边界。第一，AVSBench 主结果与 CAVP 替代指标数值不同，应在各自口径内比较；第二，不同方法的视觉骨干、音频编码器各有差异，最强 ViT-L/16 的跨方法优势包含骨干容量因素，固定 ViT-S/16 的消融用于隔离适配器与训练策略；第三，VPO 使用立体声音频，原文报告点估计，置信区间、重复实验与显著性检验留待补充。因此，表格所报表现对应给定设置与指标口径，输入采样、骨干或统计重复变化后的结论需逐项确认。

部署层面，原文说明推理使用当前配对的视频与音频，错配音频采样属于训练阶段；参数规模、浮点运算量、显存、单帧时延、吞吐或实时因子（RTF）均属于待测指标，流式分块、缓存、长视频漂移与实时场景也需专门验证。输入统一为 \(384\times384\) 并使用 ViT-L/16 视觉骨干，系统是否轻量或可实时运行由实测决定；采样率与帧率留空，也使每秒块数、帧数和时延的计算依据留空，需另行测量。定性样本仅说明某两个序列上的响应，工程验收由上述测量承担。

综合来看，原文较扎实的证据是：在固定 ViT-S/16 的消融中，模态分工、前景对齐与两阶段顺序各自带来可测提升，并与 AVSBench、VPO 的所报主结果方向一致；最需要保留的限定是统计波动与部署成本数据尚待补齐。把机制证据、主结果证据和工程待测项分开，读者既能理解其工作方式，也能把局部样本与跨骨干领先保持在各自适用范围内。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、视频帧率、音频码率、流式分块、前瞻延迟与实时因子（RTF）；只说明视频输入统一为 384 × 384，DINOv3 图像块边长 P = 16，即每帧 24 × 24 个空间块，VPO 训练使用立体声音频，HTS-AT 输出四级分层音频特征。音频片段长度对应的秒数、各层音频特征的高宽与通道数亦未给出，不能由 1 秒推定采样点数或帧数。
- **训练与评测数据**：视觉骨干为在 LVD-1689M 预训练的 DINOv3，音频骨干为在 AudioSet 预训练的 HTS-AT；下游在 AVSBench 的 S4、MS3、AVSS 与 VPO 的 VPO-SS、VPO-MS、VPO-MSMI 上评测。第一阶段还使用 VGG-SS 与 AVATAR 的训练集边界框，并转成粗糙前景掩膜。原文未报告各数据集样本数、视频时长、语种及划分规模。
- **算力与训练耗时**：DINOv3 与 HTS-AT 在两阶段均冻结；原文未披露 GPU 或 TPU 型号、数量、训练总时长与能耗，只给出第一阶段 4.5K 次迭代，以及第二阶段在 S4、MS3、AVSS 上分别 45K、40K、50K 次迭代。
- **核心超参数与配置**：AdamW 优化器；输入 384 × 384；初始学习率 0.0001，权重衰减 0.05；每个适配器共 24 个低秩专家，视觉、音频、协同组各 8 个，专家维度 64。第一阶段批大小 8、迭代 4.5K，对比损失与音频条件间隔损失权重为 1.0 与 0.25；第二阶段 S4、MS3、AVSS 批大小依次为 2、2、8，迭代 45K、40K、50K，分类、掩膜二元交叉熵、Dice 损失权重依次为 2.0、5.0、5.0。路由温度、对比温度、间隔阈值、残差缩放因子与投影秩未披露。
- **推理速度与部署开销**：原文未报告模型参数量、可训练参数量、MACs、显存占用、单帧时延、吞吐或实时因子；推理只需当前配对的视频与音频，不执行训练时的批内负样本对比或数据集级错配音频采样。是否支持流式分块、长视频或实时场景未验证。
- **开源产物与协议状态**：所给材料未确认作者代码、适配器权重、完整训练权重或演示可用，也未见明确下载地址。论文提到 AVSBench、VPO、VGG-SS、AVATAR 以及 DINOv3、HTS-AT，但不能据此认定这些作者资源已经公开。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33359v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将视觉先验保持、音频条件注入与跨模态协同分为三组低秩专家，并以交叉注意力、共享路由和残差写回构成可核对的完整架构。

- 核心优势：在公开 AVSBench 官方口径下，ViT-L/16 的 AVSS、S4、MS3 平均分 60.0、90.8、76.5 分别高于所列 VCT53.4、ICF90.1、VCT74.5，并在 VPO 多子集及 CAVP 替代口径取得增益。

- 核心优势：正文无编号消融段落给出直接比较：ViT-S/16 的 AVSS 上仅适配 MCMoE 为 51.9，高于 MLP 的 50.3 和 Plain MoE 的 50.1，完整 ATA 为 53.0 并高于联合训练 51.0 及单一 L_con/L_margin 设置。

- 主要短板：完整 ATA 对齐阶段额外使用 VGG-SS 与 AVATAR 框标注，但未说明竞争方法是否同等使用数据，也缺少只增加数据而不改变训练阶段与目标的对照，增益和阶段顺序归因未完全分离。

- 主要短板：结果并非全规模领先：ViT-S/16 的 AVSS 平均分 53.0 低于 VCT53.4、S4 的 88.3 低于 VCT89.8 与 ICF90.1；且未报告多种子方差或置信区间，小差值稳定性未知。

- 主要短板：对比温度、路由温度、间隔阈值、残差缩放、具体适配块及 VPO 训练配置缺失，同时无总参数、训练硬件、显存、吞吐及时延数据，复现与部署代价无法核定。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
