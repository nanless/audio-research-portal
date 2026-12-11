---
title: "Enhancing Multimodal Emotion Recognition with Swin Transformers and Dynamic Weighted Gating for Federated Learning on Edge Devices"
date: 2026-12-11
draft: false
tags: [多模态情感极性分析, 注意力机制, Transformer, 联邦学习]
categories: [论文速递]
description: "针对脑电、音频与视频三模态情绪识别精度不足与边缘联邦部署中非独立同分布和缺失模态难题，论文提出 Swin 编码器加动态加权门控流程，在 EAV 数据集上达到 79.24% 的平均准确率并在四种联邦场景下以 FedSAP 超过 NVFlare，代价是更重的编码器与调优开销及有限的设备验证范围。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14667"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Swin 变换器与动态加权门控支撑边缘联邦多模态情绪识别"
paper_digest_original_title: "Enhancing Multimodal Emotion Recognition with Swin Transformers and Dynamic Weighted Gating for Federated Learning on Edge Devices"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14667v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14667v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14667v1.pdf"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.federated","label":"联邦学习"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对脑电、音频与视频三模态情绪识别精度不足与边缘联邦部署中非独立同分布和缺失模态难题，论文提出 Swin 编码器加动态加权门控流程，在 EAV 数据集上达到 79.24% 的平均准确率并在四种联邦场景下以 FedSAP 超过 NVFlare，代价是更重的编码器与调优开销及有限的设备验证范围。"
paper_digest_reader_sections: [{"heading":"三模态情绪识别与边缘联邦学习的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"总体流程：从三模态输入到集中与联邦两条训练路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Swin 编码器与动态加权门控的双路径融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四步非独立同分布划分与四种联邦部署组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"集中精度、联邦仿真与边缘部署的定量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编码器与注意力消融指向的两大增益来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与边缘选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuan-Phuc Phan-Nguyen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Khoi Tran-Minh"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Nga Ly-Tu"}]
paper_digest_abstract_sha256: "1ca34e62fef0906bb67eb3d76dcae1f994ca6ca6c2c5269dd0251de8de3812b0"
paper_digest_sidecars: {"citation.bib":{"sha256":"723561c8990f54a2072ed8bcb474fd8bc14c393ecb2ac72a06e427dc770b2165","url":"/audio-research-portal/client/papers/2026-12-11/2612-14667/citation.bib"},"citation.json":{"sha256":"b906d2abbbe665c420f9fb4da6a2f3acf99428c833e067e5fc07e7f24e5cf31c","url":"/audio-research-portal/client/papers/2026-12-11/2612-14667/citation.json"},"citation.ris":{"sha256":"9f921c60df7c048a9eeadd91cbdf0a89fe78c26950106e1d532d31bebfa7ad04","url":"/audio-research-portal/client/papers/2026-12-11/2612-14667/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"26e01892d662daa7b9ff6ed9dfdaff4228ab10698d37047c181396934b65f3a5","url":"/audio-research-portal/client/papers/2026-12-11/2612-14667/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "642fc197ed5930c30a1c742c31343313347c533a39bd240ff2e51f28bee56a9b"
paper_digest_api_reader_plan_sha256: "046d7572250ab541947c96a580087fbee0da1f0bb6fd2493b08cbfb7adae460a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "257c1546162343058304731aa175303a3c041a768423a39453fd41a7619244a7"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "dfbcd81f6a8bbe271476241642e25ee706a46a3bfbd2344dcfba9de8575b4cce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b6eadab83ea7f364fab62190c836ece00266ba55e911afaa2702ad462d543294"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "329fdcafb9ce5405c25cfa9b26add13b3673777b63c61a5a95a7353879f77241"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Swin 变换器与动态加权门控支撑边缘联邦多模态情绪识别

> 英文题目：*[Enhancing Multimodal Emotion Recognition with Swin Transformers and Dynamic Weighted Gating for Federated Learning on Edge Devices](https://arxiv.org/abs/2612.14667v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[联邦学习](/audio-research-portal/papers/?concept=method.federated)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.2/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10
>
> DOI：`10.1109/CoDIT70676.2026.11630900`


## 👥 作者与机构

- Xuan-Phuc Phan-Nguyen：机构信息未能在本次解析中与作者逐人可靠绑定
- Khoi Tran-Minh：机构信息未能在本次解析中与作者逐人可靠绑定
- Nga Ly-Tu：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 多模态情绪识别需从脑电 (EEG)、音频与视频三路信号联合判断 neutral、sadness、anger、happiness 与 calmness 共 5 类情绪，输入为 EAV 数据集 42 名被试的同步三模态片段，输出为离散情绪标签。已有管线 EEG-based multimodal representation learning (EMRL) 用 Vision Transformer (ViT)、Audio Spectrogram Transformer (AST) 与 EEGFormer 抽取特征后拼接再经自注意力融合，在 EAV 上平均准确率为 70.86%，实现简单但对模态可靠性差异与噪声抑制不足。主流联邦学习框架 NVFlare 与 Flower AI 多面向单模态学习，对非独立同分布 (non-IID)、缺失模态、被试分布不均与边缘设备算力异构缺乏系统验证，隐私保护、个性化与边缘部署的真实约束尚未被多模态情绪任务充分覆盖。

**核心思路与方法架构：** 与最接近的 EMRL 相比，本文保留三模态输入与多层感知机 (MLP) 分类器思路，实质增量是将编码器整体替换为 Swin 体系并将拼接融合替换为交叉注意力压缩加自注意力推理加动态加权门控的两路结构。单条样本先经预训练微型 Swin Transformer (Swin-T) 编码视觉、Hierarchical Token Semantic Audio Transformer (HTS-AT) 编码音频、自研一维 Swin 网络编码 EEG，EEG 支路经卷积嵌入、两级窗口多头自注意力与移位窗口多头自注意力、补丁合并降采样、全局平均池化与两层分类器训练并采用先训分类头再全网小学习率微调。第一路以可学习查询对三模态键值做交叉注意力压缩为紧凑表示，再与可学习上下文 token 拼接做自注意力得到全局上下文并经两层全连接与 Softmax 产生三模态可靠性权重，第二路对投影特征做逐元素加权，两路拼接为最终嵌入后送入分类器，直接抑制不可靠模态。同时提出 4 步 non-IID 划分准则模拟被试数不均、情绪缺失、整客户端模态缺失与 0% 到 10% 标签稀缺，并在 FedSAP 上适配 FedAvg、FedBN 与 FedPer 做联邦训练。

**关键实验与核心代价：** 在 EAV 数据集 42 名被试、70:30 划分上，SWIN-DWG 平均准确率为 79.24%，高于 EMRL 报告的 70.86%，原文报告提升为 8.38%，实为百分点差。消融显示受显存限制将批量从 32/32/64 降为 8/32/32 后复现 EMRL 为 68.82%，SWIN-DWG 默认配置为 70.59%，采用最优批量 32/64/256 后为 79.24%，而 SWIN-DWG 换用 EMRL 编码器降至 67.40%，EMRL 换用 Swin-T、HTS-AT 与自研 Swin-EEG 升至 78.47%，说明编码器是主因而门控保留了大部分增益。在 42 被试独立同分布仿真 Case 1 与 6 客户端全模态非独立同分布仿真 Case 2 中，按仿真准确率计 FedSAP 在 FedAvg、FedPer 与 FedBN 上均高于 NVFlare，原文汇总差距为 1.31% 到 8.61%，其中 Case 2 中 EMRL 管线下 FedPer 从 61.93% 升至 63.24%，Case 1 中 EMRL 管线下 FedBN 从 64.60% 升至 73.21%。边缘缺失模态 Case 4 中 FedAvg 准确率从 61.58% 升至 67.27%，F1 从 61.48% 升至 67.27%，代价是 Jetson Orin Nano 仅 8 GB 共享内存只能承担 vision-EEG 或 audio-EEG 等轻量组合，原文未报告时延、吞吐或 RTF。本文为分类任务，未涉及人工主观 MOS 与 UTMOS、DNSMOS 等神经代理指标对比。

**适用边界与深读导览：** 结论成立前提是 EAV 采集分布、70:30 划分与 5 类情绪定义，作者在图形用户界面 (GUI) 讨论中承认存在表情不一致、非母语英语与 EEG 设备遮挡人脸等问题，未覆盖跨数据集、跨语言与更大规模边缘集群。GUI 仅以图示展示正确与错误预测对照，未提供可访问演示链接。值得深读的线索是编码器替换带来的大幅增益与门控机制保留增益之间的分工，以及 FedSAP 额外优化策略在多大程度上放大了与 NVFlare 的差距，另需注意 Case 2 保留三模态与划分准则中丢弃 1 种模态的字面矛盾，这决定了联邦增益能否归因于框架本身。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 三模态情绪识别与边缘联邦学习的核心矛盾

多模态情绪识别希望同时利用人脸、声音与脑电信号，以分辨细微或表演性表情。仅用视觉与音频的双模态流程在复杂场景下容易失效，因为姿态与表情线索可能被遮挡或表达不一致，而脑电能够提供与大脑活动相关的补充信息。论文使用的 EAV 数据集包含视觉、音频与脑电三部分，共 42 个被试合计 16,800 个样本，每被试 400 个样本，输出为平静、悲伤、愤怒、开心与中性 5 类情绪。

已有流程 EMRL 曾在该数据集上报告 70.86% 的平均准确率，做法是分别用视觉变换器、音频频谱变换器与脑电变换器提取特征，再拼接后用自注意力融合。这一做法实现简单但仍有改进空间，同时联邦学习在多模态情绪任务中研究较少。经典的 FedAvg、FedBN 与 FedPer 主要面向单模态或同构数据，难以直接处理模态缺失、被试差异与标签偏斜，而 NVFlare 与 Flower 等框架在真实边缘设备上的多模态个性化验证也不充分。

论文因此同时解决两个问题，一是集中式精度的提升，二是联邦部署的可行性。集中式方面需要更强的编码器与更合理的融合机制，以判断每个模态在当前样本中是否可靠。联邦方面需要在保护隐私的前提下处理非独立同分布划分、客户端个性化与缺失模态，并在异构算力上完成训练。输入被明确定义为 3 模态原始观测，输出为 5 类情绪标签，评测以准确率为主并在边缘场景下补充 F1 分数。

教学例子须标出：例如某被试的面部被脑电设备部分遮挡，视觉分支可能给出模糊判断，此时若音频语调平稳而脑电模式更接近平静，理想的融合应自动降低视觉权重。这一例子只用于说明动机，原文并未给出该样本的逐模态数值。理解这一矛盾后，才能进入新流程为何要保留全局上下文又要做加权门控的设计。

### 总体流程：从三模态输入到集中与联邦两条训练路径

论文把整个系统组织为上下两层，上层是嵌入生成与分类器训练，下层是联邦仿真与边缘部署。左侧 EAV 数据集同时送入两条嵌入流程进行对照，上方紫色分支为已有 EMRL 流程，下方绿色分支为新建 SWIN-DWG 流程。两者得到的最终嵌入既可以直接送入多层感知机分类器做集中训练，也可以在联邦流程中作为各客户端的本地表示参与多轮聚合。

下面导读原图有助于一次看清分支与维度标注，原图上方为紫色已有分支与维度 1,596 的自注意力路径，中部为绿色新分支的双路径门控结构，下方为基线仿真与边缘部署的四个情形选择与服务器客户端关系，右侧为最终嵌入到 5 类情绪的分类输出。

[![原论文 Fig. 1：A comprehensive workflow for EMRL/SWIN-DWG and federated learning pipelines](https://arxiv.org/html/2612.14667v1/images/CoDIT2026_workflow_v4.png)](https://arxiv.org/html/2612.14667v1/images/CoDIT2026_workflow_v4.png)

*论文图 1：总体工作流程：上方已有流程与中部新流程并行生成嵌入，下方联邦仿真与边缘部署分四种情形组织（原论文 Fig. 1）。*

原图结构可分为四个区域，左侧灰色框为 EAV 数据集的视觉人脸、音频波形与脑电多通道示意。上方紫色路径把 3 模态特征记为 768 × 768 × 60 后拼接，再经过维度为 1,596 的查询、键与值自注意力与维度投影。中部绿色路径先用 Swin-T、HTS-AT 与自研 Swin-1D 编码，再分为 512 维的全局上下文路径与 256 维的加权门控路径，最后拼接为 1,280 维并投影为 512 维。下方虚线框区分基线仿真与边缘部署，服务器为 RTX 3090 Ti 台式机，客户端为 RTX 4060、RTX 4070 与 Jetson Orin Nano。

与最近已有流程相比，新流程保留了三编码器加融合加分类的基本骨架，替换了两处核心设计。第一处是编码器，视觉改用预训练的微型 Swin 变换器，音频改用分层令牌语义音频变换器，脑电改用自研一维 Swin 网络。第二处是融合方式，不再直接拼接，而是先用交叉注意力压缩，再用自注意力推理全局上下文，最后用动态权重对各模态做哈达玛乘积门控。原文未披露音频采样率、帧长步长与码率等信号规格，因此无法给出 1 秒样本的逐帧张量变化，只能依据原图维度讨论分支汇合关系。

### Swin 编码器与动态加权门控的双路径融合

新流程的实质增量在于编码器与融合机制的协同，视觉与音频直接复用已预训练的 Swin 体系，脑电则需要为一维时序信号专门设计。视觉分支利用 Swin 的层次化窗口注意力处理高分辨率人脸，音频分支利用分层语义结构处理频谱，脑电分支通过卷积嵌入与两阶段 Swin 块捕捉时间依赖。这种分工使各模态在进入融合前已具备较强的局部表示，融合模块只需解决可靠性加权与跨模态推理问题。

下面导读自研脑电编码器原图有助于理解一维 Swin 的层次结构，原图上方为脑电输入到块嵌入再到第一阶段注意力，下方为块合并到第二阶段注意力再到归一化池化与分类头，图中明确标出两阶段的维度与头数。

[![原论文 Fig. 2：Our Swin-EEG’s model architecture](https://arxiv.org/html/2612.14667v1/images/Swin_EEG_Block_Diagram_v2.png)](https://arxiv.org/html/2612.14667v1/images/Swin_EEG_Block_Diagram_v2.png)

*论文图 2：自研一维 Swin 脑电编码器：两阶段窗口注意力加块合并与池化分类头（原论文 Fig. 2）。*

原图显示流程从左向右再折返向下，脑电输入先经块嵌入进入第一阶段，该阶段维度为 64，注意力头数为 4，包含窗口多头自注意力块 1 与移位窗口多头自注意力块 2。随后块合并层做时间下采样并增大特征维度，进入第二阶段维度为 128，头数为 8 的块 3 与块 4。最后经层归一化加平均池化与两层分类头输出 5 类预测，训练分为先只优化分类头再以较小学习率微调整网两个阶段。

#### 跨模态压缩与全局上下文推理

第一条路径的目标是先压缩各模态再推理全局上下文，关键符号为各模态特征 \(h_v\)、\(h_a\)、\(h_e\)，它们分别作为键 \(K_m\) 与值 \(V_m\)，另有可学习查询 \(Q_m\)，输出为压缩表示 \(z_m\)，下标 \(m\) 取自视觉、音频与脑电三者。维度投影把编码器输出统一到 512 维，以便交叉注意力在同一尺度下比较。

\[z_{m}=\operatorname{CrossAttn}(Q_{m},K_{m},V_{m}),\quad m\in\{v,a,e\}\]

该式的统计直觉是把可学习查询当作信息探针，用注意力从高维原始特征中抽取紧凑表示并抑制噪声。若某模态噪声很大，其键与查询的匹配分数会分散，压缩结果趋于平滑平均。若某模态信号清晰，注意力会尖锐地指向少数关键位置。输出 \(z_m\) 不直接分类，而是与可学习上下文令牌一起送入自注意力做下一步推理，因此梯度会同时回传到编码器投影与查询参数。

自注意力阶段的目标是让三个压缩令牌与上下文令牌充分交互，符号 \(z_v\)、\(z_a\)、\(z_e\) 为上一步输出，\(t_{cls}\) 为可学习上下文令牌，输出 \(t_{cls}'\) 为精炼后的全局向量。该向量维度仍为 512，将同时用于计算可靠性权重与参与最终拼接。

\[[t^{\prime}_{cls}]=\operatorname{SelfAttn}([z_{v},z_{a},z_{e},t_{cls}])\]

该式的物理直觉是把全局令牌当作多模态会商的主持者，通过自注意力吸收各模态的异构信息。若 3 模态一致，主持者会得到清晰的情绪方向。若某一模态冲突，自注意力可以通过低权重将其边缘化。极端情形下若所有模态都不可靠，全局向量会趋于中性， downstream 的权重计算将接近均匀分布。输出 \(t_{cls}'\) 直接驱动动态权重分支并保留一份进入最终嵌入，因此兼具控制信号与表示成分双重角色。

#### 可靠性加权与最终嵌入生成

动态权重计算的目标是把全局上下文映射为 3 模态可靠性，符号 \(W_1\)、\(W_2\) 为可学习矩阵，\(b_1\)、\(b_2\) 为偏置，中间经 GELU 非线性，最终经 Softmax 得到 \(w_v\)、\(w_a\)、\(w_e\)，每个取值在 0 到 1 之间且三者之和为 1。

\[[w_{v},w_{a},w_{e}]=\operatorname{Softmax}(W_{2}\cdot\operatorname{GELU}(W_{1}\cdot t^{\prime}_{cls}+b_{1})+b_{2})\]

该式的统计直觉是把模态选择建模为基于全局证据的软分类，GELU 提供平滑非线性以刻画复杂的跨模态依赖，Softmax 则强制竞争。若全局上下文强烈指向视觉可靠，则 \(w_v\) 接近 1 而其余接近 0。若证据模糊，三者接近均分。输出权重不直接参与分类，而是作为门控系数逐元素缩放另一条路径的投影特征，因此梯度会通过加权乘积同时调整权重网络与编码器。

第二条路径的目标是用上述权重调制原始编码特征，符号 \(h_m\) 为编码器输出，\(Proj(h_m)\) 为投影到 256 维的表示，\(w_m\) 为对应可靠性，输出 \(\tilde{h}_m\) 为加权后的模态表示。该设计把可靠性判断与细节保留解耦，判断来自全局路径，细节来自本地投影。

\[\tilde{h}_{m}=w_{m}\cdot\text{Proj}(h_{m})\]

该式的机制直觉是哈达玛乘积形式的软开关，可靠模态被完整保留，不可靠模态被大幅衰减。极端取值为权重为 0 时该模态几乎不进入最终表示，权重为 1 时则主导表示。由于是逐元素相乘，网络可以保留同一模态内不同通道的差异，而非整模态一刀切。输出 \(\tilde{h}_m\) 与全局向量共同决定最终嵌入，因此缺失或噪声模态的影响被显式削弱。

最终嵌入的目标是同时保留局部细节与全局上下文，符号 \(\tilde{h}_v\)、\(\tilde{h}_a\)、\(\tilde{h}_e\) 为加权特征，\(t_{cls}'\) 为全局向量，拼接后维度为 1,280，再投影到 512 维。分类阶段再经多层感知机输出 5 类情绪的预测 \(\hat{y}\)，原文另有两个公式分别对应拼接与分类映射，此处不再重复展开。

\[E_{final}=\operatorname{Concat}(\tilde{h}_{v},\tilde{h}_{a},\tilde{h}_{e},t^{\prime}_{cls})\]

该拼接的直觉是防止门控过度压缩导致上下文丢失，即使某一模态被置零，全局向量仍能提供兜底信息。若所有模态都可靠，拼接将同时包含细粒度证据与高层推理。若进入联邦训练，该 512 维嵌入即为各客户端本地优化与服务器聚合的对象，推理时则直接送入分类器完成一次前向预测。

### 四步非独立同分布划分与四种联邦部署组织

论文指出狄利克雷分布只控制标签偏斜，无法刻画多模态固有的结构异构，例如模态缺失与被试级差异。为此提出四步准则，第一步为每客户端随机分配不同数量的被试，自然引入样本量与被试数不平衡。第二步为每被试随机移除 1 到 2 种情绪，第三步为每客户端丢弃 1 种模态，模拟隐私授权或采集困难。第四步对剩余情绪施加 0% 到 10% 的标签稀缺，进一步拉开客户端间的标签分布。

下面导读情形 2 原图有助于核对非独立同分布的构造效果，左侧为 6 个客户端的被试归属条带与训练样本占比，右侧为每个客户端在 3 种模态下五类情绪的强度百分比，颜色由浅到深表示强度由小到大。

[![原论文 Fig. 3：Training sample and subject proportion (left) and Emotion Intensity (right) of training sample…](https://arxiv.org/html/2612.14667v1/images/heatmap_3_modalities_6_clients_ver3.png)](https://arxiv.org/html/2612.14667v1/images/heatmap_3_modalities_6_clients_ver3.png)

*论文图 3：情形 2 非独立同分布划分：6 个客户端的被试归属与五类情绪强度分布（原论文 Fig. 3）。*

原图左侧纵轴为训练样本占比，6 个客户端分别占 24.83%、17.45%、10.07%、12.75%、12.75% 与 22.15%，横轴为 1 到 42 号被试，深蓝色块表示该被试归属该客户端，每客户端拥有 5 到 10 个被试。右侧热图显示每个客户端的视觉、音频与脑电三行在同一情绪下数值相同，情绪占比范围为 6.67% 到 33.33%，例如客户端 3 的悲伤仅 6.67% 而中性达 33.33%，证实标签偏斜与被试隔离同时存在。

下面导读情形 4 原图有助于理解缺失模态如何与设备能力匹配，左侧仍为被试归属与样本占比，右侧为每个客户端仅保留两种模态组合下的情绪强度，组合包括视觉加音频、视觉加脑电与音频加脑电。

[![原论文 Fig. 4：Training sample and subject proportion (left) and Emotion Intensity (right) of training sample…](https://arxiv.org/html/2612.14667v1/images/heatmap_2_modalities_4_clients_ver3.png)](https://arxiv.org/html/2612.14667v1/images/heatmap_2_modalities_4_clients_ver3.png)

*论文图 4：情形 4 缺失模态划分：4 个客户端的被试归属与双模态组合下情绪强度分布（原论文 Fig. 4）。*

原图左侧 4 个客户端的训练样本占比分别为 19.16%、23.35%、24.55% 与 32.94%，被试集中度高于 6 客户端情形。右侧显示客户端 1 与客户端 2 仅保留视觉与音频，客户端 3 保留音频与脑电，客户端 4 保留视觉与脑电，情绪强度范围为 14.55% 到 25.00%。论文按算力分配组合，显存较大的 RTX 4060 与 RTX 4070 笔记本处理较重的视觉加音频，仅有 8 GB 共享内存的 Jetson Orin Nano 优先处理计算量较小的含脑电组合。

#### 联邦优化与边缘通信配置

联邦算法沿用 FedAvg、FedBN 与 FedPer 并做多模态适配，FedAvg 在服务器平均参数，FedBN 把批归一化层保留在本地以应对特征偏移，FedPer 共享底层而保留个性化顶层。FedSAP 在已有双余弦衰减、类别加权、梯度裁剪与预热轮次基础上新增标签平滑与混合精度，对照框架为 NVFlare。超参统一为学习率 0.0003，批大小 128，50 轮每轮 5 个周期，权重衰减系数 0.0001，边缘通信采用 gRPC 远程过程调用。个性化情形包括在 RTX 3090 Ti 台式机上的仿真与在边缘设备上按精度取最低 4 个与最高 4 个被试的子集，完整与缺失模态情形则使用上述非独立同分布划分。

下面说明边缘设备配置原表有助于核对公平性前提，原表列出设备名称、内存、显存、架构、Python 版本、计算能力、CUDA、CuDNN 与驱动版本，服务器与客户端的软件栈基本对齐而内存与显存差异显著。

| Device | RAM | VRAM | Architecture | Python | CC | CUDA | CuDNN | Driver |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jetson Orin Nano | 8GB | 8GB | Ampere | 3.8 | 8.7 | 11.4 | 8.6 | Jet. 5.1.2 |
| RTX 4060 (Laptop) | 16GB | 8GB | Ada Lov. | 3.13 | 8.9 | 13.0 | 9.13 | 581.57 |
| RTX 4070 (Laptop) | 32GB | 8GB | Ada Lov. | 3.13 | 8.9 | 13.0 | 9.13 | 581.57 |
| RTX 3090Ti (PC) | 64GB | 24GB | Ampere | 3.13 | 8.6 | 13.0 | 9.13 | 581.57 |

原表显示 Jetson Orin Nano 为 8 GB 内存加 8 GB 显存的 Ampere 架构，Python 为 3.8，CUDA 为 11.4。RTX 4060 笔记本为 16 GB 内存加 8 GB 显存，RTX 4070 笔记本为 32 GB 内存加 8 GB 显存，两者均为 Ada Lovelace 架构，Python 为 3.13，CUDA 为 13.0。RTX 3090 Ti 台式机为 64 GB 内存加 24 GB 显存的 Ampere 架构，同样使用 CUDA 13.0。该配置解释了为何缺失模态实验要按设备能力分配双模态组合，也说明联邦比较是在相同轮次与超参下进行，但未报告通信时间与能耗。

### 集中精度、联邦仿真与边缘部署的定量对比

评测协议需要先说清公平性前提，原始数据按 70 比 30 划分为训练与测试集，42 个被试分布均衡。集中式比较复用 EMRL 的数据划分与特征处理，仅替换编码器与融合机制，联邦比较对 EMRL 与 SWIN-DWG 使用相同的学习率、批大小、轮次与周期。指标以准确率为主，边缘部署补充 F1 分数，原文未使用人工听测或主观平均意见分，也未报告方差、置信区间与多次随机种子的波动，因此结论成立依赖于单次划分下的均值比较。

下面说明集中式多模态准确率原表有助于定位整体增益与被试差异，原表按 3 列并排给出 1 到 42 号被试的逐被试准确率与平均值，单位为百分比，平均值为 79.24%。

| Subject | Acc. (%) | Subject | Acc. (%) | Subject | Acc. (%) |
| --- | --- | --- | --- | --- | --- |
| 1 | 79.23 | 15 | 82.03 | 29 | 71.03 |
| 2 | 87.30 | 16 | 70.40 | 30 | 83.77 |
| 3 | 78.47 | 17 | 95.97 | 31 | 76.30 |
| 4 | 89.70 | 18 | 87.80 | 32 | 77.63 |
| 5 | 71.20 | 19 | 81.57 | 33 | 77.80 |
| 6 | 89.20 | 20 | 91.17 | 34 | 60.77 |
| 7 | 88.07 | 21 | 83.30 | 35 | 67.40 |
| 8 | 77.40 | 22 | 86.40 | 36 | 81.97 |
| 9 | 78.60 | 23 | 84.53 | 37 | 60.93 |
| 10 | 69.50 | 24 | 90.97 | 38 | 85.13 |
| 11 | 75.63 | 25 | 72.87 | 39 | 82.90 |
| 12 | 72.43 | 26 | 80.00 | 40 | 70.17 |
| 13 | 86.93 | 27 | 82.73 | 41 | 66.80 |
| 14 | 69.83 | 28 | 77.33 | 42 | 85.07 |
|  |  |  |  | AVG | 79.24 |

原表显示平均准确率 79.24% 比 EMRL 报告的 70.86% 高 8.38 个百分点。逐被试波动很大，最高的 17 号被试为 95.97%，20 号为 91.17%，24 号为 90.97%，4 号为 89.70%，最低的 34 号为 60.77%，37 号为 60.93%，41 号为 66.80%，35 号为 67.40%。这种近 35 个百分点的极差说明被试异质性极强，也为后文按最低 4 个与最高 4 个被试组织个性化联邦子集提供了依据。单看均值会掩盖尾部被试仍接近偶然猜测 2 倍左右的脆弱性。

#### 联邦仿真中两框架与两流程的差距

下面说明仿真精度原表有助于比较框架与流程的双重增益，原表分情形 1 与情形 2，每种算法同时给出 EMRL 与 SWIN-DWG 在 NVFlare 与 FedSAP 下的准确率，单位为百分比。情形 1 为 42 个被试的独立同分布个性化仿真，情形 2 为 6 个客户端完整 3 模态的非独立同分布仿真。

| Case | Alg. | EMRL NVFLARE | EMRL FedSAP | SWIN-DWG NVFLARE | SWIN-DWG FedSAP |
| --- | --- | --- | --- | --- | --- |
| 1 | FedAvg | 63.95 | 68.88 | 65.03 | 71.13 |
| 1 | FedPer | 65.87 | 70.77 | 69.24 | 74.13 |
| 1 | FedBN | 64.60 | 73.21 | 67.39 | 73.52 |
| 2 | FedAvg | 63.33 | 66.49 | 63.79 | 67.66 |
| 2 | FedPer | 61.93 | 63.24 | 65.32 | 67.19 |
| 2 | FedBN | 61.76 | 63.42 | 64.12 | 67.65 |

原表显示在情形 1 中 FedSAP 对 NVFlare 的领先在 FedAvg 上约为 4.93 个百分点与 6.10 个百分点，在 FedPer 上约为 4.90 个百分点与 4.89 个百分点，在 FedBN 上达到 8.61 个百分点与 6.13 个百分点，其中 FedBN 的框架差距最大。在情形 2 中差距收窄，FedAvg 收窄到约 3.16 个百分点到 3.87 个百分点，FedPer 仅 1.31 个百分点到 1.87 个百分点，FedBN 为 1.66 个百分点到 3.53 个百分点。两情形下 FedSAP 在全部 12 格中均高于 NVFlare，且 SWIN-DWG 比 EMRL 高 0.46 个百分点到 4.23 个百分点，证实编码器与门控增益在联邦下依然保留，但非独立同分布明显压缩了框架差距。

#### 边缘部署中个性化与缺失模态的表现

下面说明边缘部署原表有助于核对真实设备上的准确率与 F1 分数，原表分最低 4 个被试、最高 4 个被试与缺失模态情形 4，每种算法同时给出 NVFlare 与 FedSAP 的准确率与 F1 分数，单位为百分比。

| Case | Alg. | NVFLARE Acc. | NVFLARE F1 | FedSAP Acc. | FedSAP F1 |
| --- | --- | --- | --- | --- | --- |
| 3 (Mink=4) | FedAvg | 64.05 | 63.45 | 64.30 | 64.54 |
| 3 (Mink=4) | FedPer | 64.72 | 63.54 | 64.73 | 65.64 |
| 3 (Mink=4) | FedBN | 64.80 | 63.63 | 65.28 | 66.17 |
| 3 (Maxk=4) | FedAvg | 67.12 | 67.34 | 67.27 | 68.50 |
| 3 (Maxk=4) | FedPer | 67.75 | 67.13 | 67.55 | 69.69 |
| 3 (Maxk=4) | FedBN | 69.04 | 68.71 | 67.82 | 70.57 |
| 4 | FedAvg | 61.58 | 61.48 | 67.27 | 67.27 |
| 4 | FedPer | 67.27 | 67.14 | 67.67 | 67.95 |
| 4 | FedBN | 67.23 | 67.07 | 67.88 | 68.37 |

原表显示 FedSAP 的 F1 分数在全部 9 行中均高于 NVFlare，但在准确率上存在两处例外。在最低 4 个被试子集中 FedSAP 分别领先 0.25、0.01 与 0.48 个百分点，F1 分数领先 1.09、2.10 与 2.54 个百分点。在最高 4 个被试子集中 FedSAP 的 F1 分数从 67.34%、67.13% 与 68.71% 提升到 68.50%、69.69% 与 70.57%，但准确率上 FedPer 的 67.75% 对 67.55% 与 FedBN 的 69.04% 对 67.82% 均为 NVFlare 略高。缺失模态的情形 4 改善最大，FedAvg 从 61.58% 提升到 67.27%，F1 分数从 61.48% 提升到 67.27%，FedSAP 加 FedBN 在情形 4 取得 67.88% 的准确率与 68.37% 的 F1 分数，在情形 3 的 Maxk=4 组取得 67.82% 的准确率与 70.57% 的 F1 分数；其中 67.88% 为 FedSAP 在各情形下的最高准确率，70.57% 为全表最高 F1 分数（全表最高准确率为 NVFLARE 在情形 3 的 Maxk=4 组的 69.04%），两者分属不同数据划分，不能合并为同一配置的最优。该对比说明不能笼统宣称边缘准确率全面最优，优势主要体现在更均衡的 F1 分数与缺失模态鲁棒性上。

### 编码器与注意力消融指向的两大增益来源

下面说明消融研究原表有助于分离编码器与注意力各自的贡献，原表共 7 行对照，指标为准确率单位为百分比。复现 EMRL 因显存限制把音频、脑电与视觉的批大小从 32、32、64 降到 8、32、32，准确率从报告的 70.86% 降到 68.82%。SWIN-DWG 在默认配置下为 70.59%，采用最优批大小 32、64、256 后达到 79.24%。

| Experiments | Acc. (%) |
| --- | --- |
| EMRL (Reproduced) | 68.82 |
| SWIN-DWG (Default configuration [9]) | 70.59 |
| SWIN-DWG with EMRL’s encoders | 67.40 |
| EMRL with Swin-T, HTS-AT, EEGFormer | 77.16 |
| EMRL with Swin-T, HTS-AT, our Swin-EEG | 78.47 |
| EMRL with SWIN-DWG’s attention mechanisms | 70.00 |
| SWIN-DWG with EMRL’s self-attention | 78.37 |

原表显示编码器交换的影响最大，把 EMRL 编码器装入 SWIN-DWG 后准确率跌到 67.40%，而把 Swin-T、HTS-AT 与 EEGFormer 装入 EMRL 后升到 77.16%，再换成自研 Swin-EEG 后进一步升到 78.47%。注意力交换的影响较小，给 EMRL 装上新流程的交叉与自注意力后仅升到 70.00%，给 SWIN-DWG 换上 EMRL 自注意力后仍保持 78.37%，论文据此认为动态加权门控保留了大部分增益。综合判断 Swin 系编码器与动态加权门控是两大驱动因素，但两者并非完全正交，编码器增益明显大于注意力结构本身的增益。

消融仍有缺失环节值得注意，原文未报告多次运行的方差与置信区间，也未对 0% 到 10% 标签稀缺、移除情绪数与丢弃模态数做逐项剥离。最优批大小仅在 SWIN-DWG 上验证到 79.24%，未说明 EMRL 在同样大批大小下能否缩小差距，因此 8.38 个百分点的领先包含编码器、融合与批大小三重变化。缺失模态仅在边缘情形 4 中以固定组合验证，未系统比较随机缺失任一模态的影响，这些都限制了归因的严谨性。

### 假设边界、复现前提与边缘选型建议

论文结论成立依赖于 EAV 实验室数据的假设边界，42 个被试的表情可能不一致，英语为非母语发音，面部存在脑电设备遮挡，论文用图形界面展示了第 1 个被试的正确与错误预测并归因于上述数据局限。这意味着在自然对话、强噪声或大角度遮挡下，79.24% 的均值与边缘 67% 左右的准确率未必可以直接迁移。作者也在结论中承认存在过拟合、仅 4 台设备、基础图形界面与仅验证 3 种联邦算法等不足，未来需要扩展可扩展性与鲁棒性验证。

复现需要区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文未披露任何公开链接，本次也未发现可验证的作者资源，因此不能声称已公开。可复现的部分是数据规模与划分比例、四步非独立同分布准则、超参与 FedSAP 优化组合，以及消融中关键的批大小变化。特别要注意复现 EMRL 时若显存不足而缩小批大小，准确率会从 70.86% 掉到 68.82%，比较时应固定批大小与轮次，否则会夸大新流程的增益。

工程选型上若设备内存充裕，可优先保留 3 模态并选用 FedSAP 加 FedBN 以获得更稳定的收敛。若部署在 8 GB 共享内存的 Jetson Orin Nano 上，建议按论文策略选用视觉加脑电或音频加脑电等较轻组合，把较重的视觉加音频留给笔记本。个性化需求强时可考虑 FedPer 的共享底层加私有顶层结构，非独立同分布严重时 FedBN 的本地批归一化更具优势。选择时应同时跟踪准确率与 F1 分数，因为边缘实验显示准确率可能被少数被试拉动，而 F1 分数更能反映五类情绪的均衡性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长与码率等信号规格，仅披露编码器选型与投影维度为 512 与 256 及融合后 1,280 与 512 等维度，分类目标为 5 类情绪。
- **训练与评测数据**：EAV 数据集共 42 个被试合计 16,800 个样本，每被试 400 个样本，按 70 比 30 划分为训练与测试集，情绪含平静等 5 类，非独立同分布划分见正文四步准则。
- **算力与训练耗时**：服务器为 64 GB 配 24 GB 显存的 RTX 3090 Ti 台式机，客户端为 16 GB 与 32 GB 的 RTX 4060 与 RTX 4070 笔记本及 2 台 8 GB 共享内存的 Jetson Orin Nano。
- **核心超参数与配置**：联邦训练学习率 0.0003，批大小 128，50 轮每轮 5 个本地周期，权重衰减系数 0.0001，FedSAP 沿用双余弦衰减与类别加权与梯度裁剪与预热并新增标签平滑与混合精度。
- **推理速度与部署开销**：原文未披露延迟与吞吐与显存占用的定量开销，仅披露四种设备的内存与计算能力差异及边缘通信采用 gRPC 远程过程调用以降低传输负担。
- **开源产物与协议状态**：原文未给出代码与权重与数据的公开下载链接，本次也未发现可验证的作者公开资源，因此不能视为已公开，复现需按论文超参与划分准则自行实现。
- **附录与补充材料要点**：原文无独立附录证明，正文末尾给出过拟合与仅 4 台设备与基础图形界面与仅 3 种联邦算法等局限，以及数据集表情不一致与非母语英语与设备遮挡等人为误差来源。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14667v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SWIN-DWG 最优批量达 79.24% 高于 EMRL 原始报告 70.86% 与复现 68.82%，EMRL 换用 Swin 体系编码器升至 78.47% 验证了编码器增益。

- 核心优势：FedSAP 在 Case1 与 Case2 共 12 格仿真准确率均高于 NVFlare，缺失模态 Case4 下 FedAvg 从 61.58% 升至 67.27% 提升显著。

- 主要短板：最高组 FedBN 准确率 NVFlare 以 69.04% 高于 FedSAP 的 67.82%，最高准确率 67.88% 与最高 F1 的 70.57% 分属不同 Case 不可合并为同一配置。

- 主要短板：FedSAP 独有双余弦衰减等优化而 NVFlare 侧未同等配置，复现 EMRL 因显存批量缩小降至 68.82% 使框架差距归因不公平。

- 主要短板：4 步准则称每客户端丢弃 1 种模态而 Case2 实际为 6 客户端全模态保留三模态，存在字面矛盾使联邦增益能否归因于框架本身存疑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
