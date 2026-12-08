---
title: "D-CMEG: Learning Deformable Cross-Modal Emotion Graphs for Talking Head Emotion Editing"
date: 2026-12-08
draft: false
tags: [语音驱动人像视频生成, 多模态学习, Transformer]
categories: [论文速递]
description: "针对说话头情绪类别难区分与强度难分级的问题，D-CMEG 以可变形音频与视觉双图组织类别方向与有序强度并经跨模态映射修正音频条件，在 MEAD 与 CREMA-D 上将情绪准确率分别提升至 64.42% 与 63.00% ，代价是单段视频推理耗时增加与同步分数略有下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.08696"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以可变形跨模态情绪图实现说话头情绪编辑"
paper_digest_original_title: "D-CMEG: Learning Deformable Cross-Modal Emotion Graphs for Talking Head Emotion Editing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.08696v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.08696v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.08696v1.pdf"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.transformer","label":"Transformer"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对说话头情绪类别难区分与强度难分级的问题，D-CMEG 以可变形音频与视觉双图组织类别方向与有序强度并经跨模态映射修正音频条件，在 MEAD 与 CREMA-D 上将情绪准确率分别提升至 64.42% 与 63.00% ，代价是单段视频推理耗时增加与同步分数略有下降。"
paper_digest_reader_sections: [{"heading":"中性说话脸到指定情绪：类别可辨与强度可调为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"D-CMEG 全流程：双图组织情绪几何并以映射修正引导表情预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可变形双图与跨模态映射：方向、半径与位移如何编码情绪变化","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练与推理边界：冻结的编码器和从零学习的图与连接器","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在 MEAD 与 CREMA-D 上的情绪准确率与视觉质量表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉图、固定几何与打乱强度顺序会失去什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、失效类别与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haijie Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"indi Bao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongliang Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dongfang Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jian Bi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fuji Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yixuan Dong"}]
paper_digest_abstract_sha256: "1115195e0d3d6f0b81367350c8167cc2b963680a79e85fc0f2d402274c287387"
paper_digest_sidecars: {"citation.bib":{"sha256":"13f4074f59819c5c9214287a5bbc7b24dc2df866a1d1ff54b113ca9b72b032a2","url":"/audio-research-portal/client/papers/2026-12-08/2612-08696/citation.bib"},"citation.json":{"sha256":"2ffc8c2e30d0fee6278c26b0f438ea0ef47f609a13b2586e66335183fb72193c","url":"/audio-research-portal/client/papers/2026-12-08/2612-08696/citation.json"},"citation.ris":{"sha256":"bc6d459c0179ef38790824b75a8e39614bc33a27b9d2c413cd819d1e1666f299","url":"/audio-research-portal/client/papers/2026-12-08/2612-08696/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d01ab1e679de186083413e7aa346978de8e5ded86693dcd62d96a003bc443222","url":"/audio-research-portal/client/papers/2026-12-08/2612-08696/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "59f0481bfb93518ff2887d990a9a60087c7b14ec86ff6a5fb1625de1b5af8def"
paper_digest_api_reader_plan_sha256: "fa50dd0fb41a9daee9d9d20c5cce8196527d3080abf21ece61a8b03958163085"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "75e9951735635f75a86231c111c9aa38836df714fbf95c844ace5b348b3a5e76"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "280ab483b3ac6e3ad4140baff7249bf6b2b7edccfdb1ea61ccf82d39af454444"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ac73911e7e096be33556d89dafd2d0e8badb36ff0c68aa5cc1e4689b711513bf"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c7230b7bef065b26cbc8abdafeb98b870302ab514fb5f2a8a53241460388cbbf"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 以可变形跨模态情绪图实现说话头情绪编辑

> 英文题目：*[D-CMEG: Learning Deformable Cross-Modal Emotion Graphs for Talking Head Emotion Editing](https://arxiv.org/abs/2612.08696v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Haijie Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- indi Bao：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongliang Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yu Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Dongfang Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jian Bi：机构信息未能在本次解析中与作者逐人可靠绑定
- Fuji Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yixuan Dong：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 有声说话头情绪编辑以中性说话视频与驱动语音为输入，输出转向目标情绪的表情视频，同时保持说话人身份与语音驱动的口型动作。标签条件仅能区分 7 类离散类别而缺少连续强度刻度，纯音频推断易将语音内容与情绪线索纠缠，表情参考视频则依赖精心挑选的输入而灵活性受限。最接近的 C-MET 将音频情绪特征差映射为视觉表情特征差并支持强度控制，但类别方向与强度间隔隐含在迁移函数中。缺少显式几何组织时，模型难以形成可分离的类别方向与一致的强度间隔，造成相似情绪混淆与强度分级不稳定。

**核心思路与方法架构：** 与 C-MET 的隐式迁移相比，D-CMEG 保留音频特征差、Transformer 连接器与预训练 EDTalk 生成器，增量是引入可变形音频图与视觉图并以非线性映射建立跨模态对应，再以图位移修正音频条件。单条样本沿 16 kHz 音频与 256 × 256 人脸帧流动，每状态取 K = 10 段参考并平均，emotion2vec+large 编码得到 1024 维音频描述子，EDTalk 编码器提取 10 维表情系数并经帧平均得到状态向量。音频图经可学习投影压缩至 32 维而视觉图保持 10 维，两图各有 22 个节点并以中性中心加类别射线与累积正增量半径参数化，正则单形初始化后在各模态独立变形为非均匀间隔。两层 GELU 多层感知机将音频原型映射至视觉空间并同时对齐节点与全部状态对位移，拼接后的音频图位移与其映射结果经无偏置线性投影为 1024 维修正并与观测音频差相加。以 T = 5 帧窗口驱动连接器预测表情位移并叠加到源表情后，预训练生成器结合身份图、语音口型系数与姿态系数合成编辑视频，训练更新图与连接器而保留预训练编码器与生成器路径，训练用真实前一转移作参考并在不足时补零，推理先置零再用已预测更新。

**关键实验与核心代价：** 在 MEAD 上，Accemo 从 C-MET 的 55.91 变为本文方法的 64.42，高于对照，论文报告相对提升为 15.22%；在 CREMA-D 上，从 43.47 变为 63.00，高于对照，相对提升为 44.93%，两处均为同表可比行中最高。排除消融变体后，本文方法在两数据集上 FVD 分别为 289.400 与 263.943，低于同期已发表基线，在 MEAD 上 FID 为 76.014，低于同期已发表基线，在 CREMA-D 上则为 49.637，低于音频驱动基线但高于 EDTalk 的 42.376。30 名参与者的偏好选择中，本文方法在情绪表达力上获得 46.67%，在视觉质量上与 FLOAT 并列 26.67%，在口唇同步上为 16.67%，情绪准确率以在各基准上微调的 Emotion-FAN 计算而非人工 MOS，代理指标与偏好选择基本一致但缺少置信区间与显著性检验。主导收益来自图机制与有序半径，去除图后 MEAD 与 CREMA-D 分别回落至 56.37 与 52.31，固定几何与无序半径亦明显回落，代价是平均单视频推理时间升至 3.425 s 与 2.544 s 且同步置信略有下降。

**适用边界与深读导览：** 结论成立前提是在 MEAD 上训练并在 MEAD 与 CREMA-D 上由中性向目标情绪编辑，跨数据集时 angry 在 CREMA-D 上仍低于 18%，低强度易被高估且情绪、质量与同步之间存在权衡。未覆盖非中性起点、多语种口音、极端姿态与实时部署，论文未提供在线演示页与可试听对照。欲深究有序半径参数化、映射的反转一致性与强度相关性，可查阅下方方法概述和架构、实验结果与细节详述对应说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 中性说话脸到指定情绪：类别可辨与强度可调为何难以兼得

情绪编辑的输入是一段中性说话脸视频与驱动语音，输出是身份不变、唇动仍与语音同步、表情转向目标情绪的视频。原文把情绪状态写作类别与强度的组合，中性单独占 1 种状态，7 种非中性情绪每种再分 3 档强度，共 22 种状态。评价既看目标情绪是否可辨，也看强度是否可按档增强，这两点决定了虚拟人是否可信。

已有路线各有短板。基于离散标签的方法如 EAT 能给出可区分的类别，但离散条件难以表达连续强度。基于音频的方法如 FLOAT 直接从语音推断情绪，使用方便却容易把内容、口型动作与情绪线索缠在一起，解耦不彻底时合成不稳定。基于参考图像或视频的方法如 EAMM 与 EDTalk 能保留较强表情证据，但需要精心挑选参考输入并做额外预处理，灵活性受限。

最近的跨模态方法 C-MET 把音频情绪特征之差映射为视觉表情特征之差，并支持强度控制，但类别与强度的几何关系隐含在映射函数中，没有显式组织。缺少显式结构时，模型难以学到分离良好的类别方向与一致的强度间隔，对相似情绪的区分与分级表达都不稳定。

由此产生本文的核心设想，能否用图结构同时表示类别变化与强度顺序。不同类别对应不同射线方向，同一类别的 3 个强度节点按顺序落在同一射线上。从等角度、等间隔的规则形状出发，让方向与间隔随数据变形，既保留共享的状态对应，又允许音频与视觉两张图有各自的几何，从而把成对情绪变换纳入统一结构。

### D-CMEG 全流程：双图组织情绪几何并以映射修正引导表情预测

与最近的 C-MET 相比，D-CMEG 保留了音频差到视觉差的跨模态预测思路，新增的实质增量是两张可变形情绪图与显式的节点和位移映射。音频用预训练 emotion2vec+large 提取 1024 维 utterance 级特征，视觉用预训练 EDTalk 编码器提取 10 维表情系数。音频图把 1024 维经可学习投影压缩到 32 维原型空间，视觉图直接保留 10 维，每张图各有 22 个节点。信号规格上，音频重采样至 16 kHz ，梅尔频谱窗长为 800 采样点、跳长为 200 采样点，人脸裁剪为 256 × 256 ，表情预测窗含 5 帧。

要一次看清数据如何流动，可以跟随 1 秒样本走完全程，重点看张量形状、帧率变化与两条支路的汇合位置，下图把三大部分的输入输出与箭头关系集中展示，可对照阅读。

[![原论文 Figure 1：Overview of D-CMEG. Pretrained audio and visual encoders extract emotion-state representations to…](https://arxiv.org/html/2612.08696v1/pipeline.png)](https://arxiv.org/html/2612.08696v1/pipeline.png)

*论文图 1：方法总览：状态表示、双图变形与跨模态映射共同引导表情位移预测与视频合成（原论文 Figure 1）。*

上图左上为情绪状态表示，源与目标音频各取 10 条参考取平均得到 1024 维描述子并相减，视觉支路对 10 条参考视频逐帧取平均再做时间平均得到 10 维原型监督。右上为双图与映射，音频图位移与其经两层感知机映射后的视觉对应位移拼为 42 维，经无偏置线性投影回到 1024 维修正量。左下为图引导编辑，修正量加到观测音频差上形成条件，与 5 帧源表情窗及前序参考一起送入 Transformer 连接器，预测 5 × 10 的表情位移并相加，再由预训练生成器合成目标视频。

训练时冻结音频与视觉编码器以及视频生成器，只从零学习连接器、双图、跨模态映射与投影，优化器为 AdamW ，学习率为 0.0001 ，批大小为 128 ，在单张 RTX 3090 上训练。推理时前序参考从零初始化，此后用上一个窗口的预测位移滚动更新，各窗口预测拼接后送入生成器，唇动来自驱动语音，姿态来自指定的姿态驱动视频，图支路只改变表情预测条件。

### 可变形双图与跨模态映射：方向、半径与位移如何编码情绪变化

双图共享 22 种状态的语义对应，但几何各自学习。每个模态学一个中心、7 个类别方向与每类 3 个强度增量，中性节点落在中心，非中性节点落在各自类别射线上。这种设计把类别差异交给方向，把强度差异交给沿射线的半径，位移则定义为两节点原型之差，任意源到目标的变换都由共享原型派生。

#### 方向与半径的参数化

每个非中性状态的原型由中心加半径乘单位方向得到，半径为正增量的累加，方向与增量在两个模态独立优化，视觉原型直接落在 10 维表情空间，音频原型落在 32 维压缩空间。

\[g_{m}(e,\ell)=c_{m}+r_{m,e,\ell}\frac{u_{m,e}}{\|u_{m,e}\|_{2}},\]

该式计算目标是给出状态在图中的位置，符号中 c 为模态中心，r 为强度半径，u 为类别方向，e 为类别，l 为强度档，m 取音频或视觉。直觉上方向分离类别，半径刻画强度，同一类别三点共线保证了强度顺序。若半径为零则退回中性，若不同类别方向坍缩则类别不可分。输出的原型相减即得图位移，直接参与跨模态映射与条件修正，并通过原型监督接收梯度。

\[r_{m,e,\ell}=\sum_{q=1}^{\ell}\left(\operatorname{softplus}(\delta_{m,e,q})+\epsilon\right).\]

该式计算目标是保证半径随标注强度单调递增，符号中 delta 为可学习增量，softplus 保证为正，epsilon 为小的正常数，q 为强度档索引。直觉上非均匀间隔允许不同情绪的强度步长不同，又不破坏一档小于二档小于三档的顺序。若增量趋近于零则相邻强度几乎重合，若增量过大则半径外推过远。输出的半径决定节点位置，进而决定位移幅度，是分级控制的关键结构约束。

#### 跨模态位移的映射与修正

两张图方向与间隔可以不同，因此用非线性映射建立对应。映射实现为两层感知机加 GELU 激活，先映射端点原型再相减得到映射后的音频位移，以保持反向一致性。视觉原型在该映射目标中停止梯度，其几何由视觉状态监督学习，细节定义见补充材料。

\[c_{s\rightarrow t}=W\left[\Delta g^{A}_{s\rightarrow t}\,\|\,\widetilde{\Delta g}^{V}_{s\rightarrow t}\right],\]

该式计算目标是把结构信息压缩为 1024 维修正量，符号中 Delta g 为音频图位移，波浪线项为其映射后的视觉对应位移，竖线为拼接，W 为无偏置线性投影。直觉上音频位移提供模态内结构，映射项提供跨模态对应，两者互补。若图位移为零则修正为零而退化为观测差，若映射偏差大则修正引入噪声。输出的修正量加到观测音频差上，参与连接器的条件编码并接收来自表情预测的梯度。

\[d_{s\rightarrow t}=\Delta a_{s\rightarrow t}+c_{s\rightarrow t}.\]

该式计算目标是形成最终音频条件，符号中 Delta a 为观测音频差，c 为图结构修正，d 为送入连接器的条件。直觉上观测差捕捉所选 10 条参考的变化，修正编码状态对的共享组织，两者相加分离了参考提供变化、图提供组织的分工。若修正过大则掩盖参考细节，若修正过小则结构作用消失。输出的 d 与源表情窗及前序参考一起决定预测的表情位移。

### 训练与推理边界：冻结的编码器和从零学习的图与连接器

参数边界划分清晰。冻结部分包括 emotion2vec+large 音频编码器、EDTalk 表情编码器与视频生成器，它们只提供特征与图像合成，不更新。学习部分包括连接器、音频与视觉双图的中心、方向与增量、音频投影、跨模态映射与条件投影，均从零训练。连接器保留音频投影分词器、共享一维卷积视觉分词器、Transformer 编码器与视觉预测头，编码器为 4 层 4 头，令牌维度为 1024 ，前馈维度为 1024 ，丢弃率为 0.1 。

训练组织为多目标联合优化。图侧有基于距离的状态分类、描述子到原型的匹配与类别分离正则，映射侧有节点对应与全部状态对的位移对应，连接器侧有预测视觉位移与观测视觉位移之间的损失。具体定义与权重在正文未展开，原文指向补充材料。训练时连接器的前序参考使用真实位移，历史不足时补零，源表情窗与目标表情窗均取 T 为 5 帧，批大小为 128 。

推理执行路径为分窗自回归。首个窗口的前序参考初始化为零，此后用上一个窗口的预测位移更新参考，不再使用真实未来信息。各窗口预测的表情位移加到源表情窗上，拼接为完整表情序列后送入预训练 EDTalk 生成器。生成器每帧结合身份参考图像、来自驱动语音的唇动系数、来自姿态驱动视频的姿态系数与预测表情系数合成图像，图支路不直接改动唇动与姿态通路。

该划分意味着情绪几何完全由训练数据中的 22 种状态观测学到，而口型与身份保持能力主要继承自冻结模块。若更换说话人或录制条件，唇同步与画质更多取决于预训练生成器的泛化，情绪可辨性的跨数据集表现则取决于图变形与映射的泛化，这正是后文在 CREMA-D 上检验的重点。

### 在 MEAD 与 CREMA-D 上的情绪准确率与视觉质量表现

主结果表的公平性前提需要先交代。模型在 MEAD 训练集上训练，在 MEAD 测试集与 CREMA-D 上评测，其中 CREMA-D 仅用于测试，提供额外说话人与录制条件。对比覆盖图像、标签与音频 3 类情绪来源，图像方法含 EAMM 与 EDTalk ，标签方法为 EAT ，音频方法含 FLOAT 、C-MET 与本文方法。指标方向为 FID 越低越好，FVD 越低越好，Syncconf 越高越好，情绪准确率越高越好，平均每段视频耗时越低越好。情绪准确率由在各基准微调后的 Emotion-FAN 计算。

#### 评测协议与公平性前提

下表为原文 Table 1 的完整呈现，同时包含当前方法与消融变体，便于在同一量纲下比较情绪准确率、分布相似性、同步分数与耗时，不应把消融行误作独立基线，精简讨论见消融小节。

| Method | Emotion Source Type | MEAD AITV(s)↓ | MEAD FID↓ | MEAD FVD↓ | MEAD Syncconf↑ | MEAD Accemo↑ | CREMA-D AITV(s)↓ | CREMA-D FID↓ | CREMA-D FVD↓ | CREMA-D Syncconf↑ | CREMA-D Accemo↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EAMM [11] | Images | 3.745 | 161.602 | 474.446 | 6.0609 | 18.81 | 6.481 | 206.168 | 628.344 | 4.1134 | 19.15 |
| EAT [8] | Label | 12.575 | 90.974 | 330.722 | 8.0528 | 41.56 | 8.055 | 50.855 | 320.795 | 5.9862 | 39.97 |
| EDTalk [22] | Images | 2.827 | 76.423 | 293.904 | 8.0529 | 41.99 | 1.590 | 42.376 | 288.162 | 6.3569 | 29.69 |
| FLOAT [13] | Audio | 1.434 | 92.799 | 368.081 | 7.1632 | 13.21 | 0.846 | 52.933 | 365.770 | 4.9860 | 29.11 |
| C-MET [4] | Audio | 2.643 | 90.804 | 329.862 | 7.9996 | 55.91 | 1.561 | 50.028 | 309.828 | 6.2887 | 43.47 |
| w/o Graph | Audio | 2.766 | 82.201 | 291.281 | 7.9023 | 56.37 | 1.903 | 48.842 | 273.301 | 6.1840 | 52.31 |
| Fixed Geometry | Audio | 3.232 | 72.396 | 264.562 | 7.9143 | 56.55 | 2.319 | 40.182 | 236.145 | 6.2486 | 45.13 |
| w/o Ordered Radii | Audio | 3.364 | 77.305 | 282.525 | 7.9472 | 53.18 | 2.503 | 48.377 | 264.782 | 6.2102 | 51.06 |
| Ours | Audio | 3.425 | 76.014 | 289.400 | 7.7639 | 64.42 | 2.544 | 49.637 | 263.943 | 6.1637 | 63.00 |

在情绪准确率上，本文方法在两个数据集均为最高。MEAD 上为 64.42% ，高于 C-MET 的 55.91% ，相对提升为 15.22% 。CREMA-D 上为 63.00% ，高于 C-MET 的 43.47% ，相对提升为 44.93% 。该提升伴随的分布指标为 FVD 在两个数据集均为同期方法最低，分别为 289.400 与 263.943 。MEAD 的 FID 为 76.014 ，在同期方法中最低，CREMA-D 的 FID 为 49.637 ，在音频驱动方法中最低，但仍高于图像参考的 EDTalk 的 42.376 。

#### 主结果、视觉质量与用户偏好

代价同样清晰。同步分数上本文方法略低，MEAD 为 7.7639 ，CREMA-D 为 6.1637 ，均低于 C-MET 与 EDTalk 。平均每段视频耗时为 3.425 s 与 2.544 s ，慢于 FLOAT 的 1.434 s 与 0.846 s ，也慢于 C-MET 。固定几何变体在 FID 、FVD 与耗时上反而更优，说明情绪准确率的提升并非在所有指标上免费获得。原文未报告方差与置信区间，定量结论应理解为单次评测下的均值比较。

下表为 30 名参与者的偏好率精简呈现，只保留 EDTalk 、C-MET 与本文方法，完整表头含情绪表现力、视觉质量与唇同步三项，数值越高表示偏好占比越高。

| Method | Emotion ↑ | Quality ↑ | Lip Sync ↑ |
| --- | --- | --- | --- |
| EDTalk[22] | 16.67% | 13.33% | 23.33% |
| C-MET[4] | 20% | 13.33% | 16.67% |
| Ours | 46.67% | 26.67% | 16.67% |

用户偏好与客观指标大体一致但不完全相同。本文方法在情绪表现力上获 46.67% 偏好，明显高于 C-MET 的 20% 与 EDTalk 的 16.67% 。视觉质量上与 FLOAT 并列 26.67% ，高于多数对比方法。唇同步上为 16.67% ，低于 EDTalk 的 23.33% ，与 C-MET 持平，说明人类感知到的同步差距小于情绪表现力的差距。

[![原论文 Figure 2：Qualitative comparison of talking head emotion editing.](https://arxiv.org/html/2612.08696v1/compare1.png)](https://arxiv.org/html/2612.08696v1/compare1.png)

*论文图 2：愤怒与高兴编辑的定性对比：目标表情更鲜明且唇动保持与语音同步（原论文 Figure 2）。*

上图展示愤怒与高兴两组定性对比，左侧 4 列为愤怒，右侧 4 列为高兴，行覆盖输入、EAMM 、EAT 、EDTalk 、FLOAT 、C-MET 与本文方法。像素上本文方法在愤怒组呈现更明显的眉间皱起与眼部收窄，在高兴组呈现下眼睑上弯与嘴角上扬，同期部分方法表情较平淡或嘴型变化主导。该图为代表性示例，不能证明所有身份与语句下均有相同幅度，强度连续变化的证据见消融小节。

### 去掉图、固定几何与打乱强度顺序会失去什么

消融设计围绕 3 个问题，去掉双图后还剩多少，固定规则几何是否足够，以及有序半径是否必要。无图变体去掉图引导修正与图监督损失，只保留参考聚合与基础连接器。固定几何变体把中心固定在原点、方向固定为正则单纯形、半径固定为 0.5 、1.0 与 1.5 ，映射、投影与连接器仍可训练。无序半径变体把累加正增量换为独立可学习的正半径，初值相同但训练中不再保证顺序。

从情绪准确率看，3 种变体均低于完整模型。无图变体在 MEAD 为 56.37% ，在 CREMA-D 为 52.31% ，完整模型分别为 64.42% 与 63.00% 。固定几何在 MEAD 为 56.55% ，在 CREMA-D 为 45.13% ，在 CREMA-D 反而低于无图变体，说明固定规则结构限制了跨数据集迁移。无序半径在 MEAD 为 53.18% ，在 CREMA-D 为 51.06% ，下降幅度最大的一组，说明强度顺序是有用的归纳偏置。分布相似性与同步呈混合变化，固定几何的 FID 与 FVD 更低而同步略高。

#### 类别级表现与跨数据集差异

下图为分情绪准确率热图，左为 MEAD 的 7 类情绪，右为 CREMA-D 的 5 类情绪，颜色越深表示准确率越高，可逐格核对完整模型与 3 种变体的排序，不宜笼统断言每类均为最高。

[![原论文 Figure 7：Per-emotion classification accuracy (%) of full model and its ablated variants on (a) MEAD and…](https://arxiv.org/html/2612.08696v1/emotion_ablation_heatmap.svg)](https://arxiv.org/html/2612.08696v1/emotion_ablation_heatmap.svg)

*论文图 7：分情绪准确率热图：在 MEAD 与 CREMA-D 上完整模型与三种变体的类别级差异（原论文 Figure 7）。*

像素核对显示增益并非均匀分布。在 MEAD 上完整模型相对无图变体提升 5 类，其中轻蔑从 11.61% 升至 44.52% ，恐惧从 28.97% 升至 58.62% ，但愤怒从 100.00% 降至 69.87% ，惊讶从 78.43% 降至 53.59% 。在 CREMA-D 上完整模型提升 4 类，恐惧从 37.73% 升至 64.84% ，厌恶从 58.24% 微降至 56.41% 。相对固定几何，完整模型在 CREMA-D 上厌恶从 13.55% 升至 56.41% ，恐惧从 25.27% 升至 64.84% ，表明可变形几何主要帮助了跨数据集迁移。

#### 强度控制的定量与定性证据

下图左为请求强度为 1 、2 、3 时的平均预测强度，右为分情绪的 Spearman 相关性，蓝色实线为完整模型，橙色虚线为无序变体，横轴方向均为强度递增。

[![原论文 Figure 5：Effect of ordered radii on intensity control on MEAD.](https://arxiv.org/html/2612.08696v1/ordered_radii_intensity.svg)](https://arxiv.org/html/2612.08696v1/ordered_radii_intensity.svg)

*论文图 5：有序半径对强度控制的影响：请求强度与预测强度的均值响应及相关性（原论文 Figure 5）。*

像素数值为完整模型在三档上的均值分别为 2.40 、2.70 与 2.99 ，无序变体分别为 2.19 、2.26 与 2.35 ，三档与一档之差从 0.16 增至 0.59 。右图在恐惧、高兴与悲伤上的相关性增益最明显，完整模型总体呈中等正相关，优于无序变体但仍非完全单调。原文指出剩余不一致可能来自离散标注内部的强度差异与强度评估器本身的误差，评估器基于冻结 EDTalk 特征与真实 MEAD 视频训练，正则在留出身份子集上选择。

### 结论成立的前提、失效类别与复现核对清单

结论成立依赖若干前提。训练只见过 MEAD 的说话人与录制条件，CREMA-D 完全未参与训练，因此跨数据集结论仅针对该测试分布。每个状态用 10 条同说话人参考取平均做监督，推理从中性起始向目标编辑，姿态与唇动分别由外部视频与语音提供。若参考数量、说话人一致性或姿态来源改变，位移统计与合成质量可能变化，原文未验证这些部署条件。

失效案例集中在类别与强度两处。类别上 CREMA-D 的愤怒准确率在完整模型与各消融变体下均低于 18% ，说明该类别的跨数据集泛化仍未解决，不能把平均准确率的提升理解为每类均提升。强度上预测分数倾向于高估低目标强度，低档请求仍得到偏高的预测均值，相关性改善不等于校准准确，原文认为这可能混合了生成行为、标注内差异与评估器校准不足，需要进一步感知评测加以区分。

复现核对需要区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行是不同问题，本次未发现可确认的作者资源，应按原文未披露处理。可复现的依赖包括预训练 emotion2vec+large 、EDTalk 编码器与生成器、4 层 Transformer 连接器配置、AdamW 与批大小 128 、单张 RTX 3090 的训练环境，以及 16 kHz 音频与 256 × 256 人脸的预处理。图监督与映射损失的具体形式需查阅补充材料。

工程选型上，若首要目标是目标情绪可辨性与强度分档，可优先考虑可变形图与有序半径，其代价是每段视频耗时增加与同步分数小幅下降。若首要目标是分布相似性或推理速度，固定几何更快且 FID 与 FVD 更低，但跨数据集情绪准确率损失明显。实际部署前应在目标说话人和录制条件下补充分情绪评测与人类偏好试听，不宜仅凭平均准确率做决策。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样至 16 kHz ，梅尔频谱窗长为 800 采样点、跳长为 200 采样点，人脸裁剪为 256 × 256 ，表情窗含 5 帧，音频原型为 32 维、视觉原型为 10 维，平均每段视频耗时在 MEAD 为 3.425 s 、在 CREMA-D 为 2.544 s ，原文未披露码率与前瞻延迟
- **训练与评测数据**：在 MEAD 训练集上训练，在 MEAD 测试集与 CREMA-D 上评测，其中 CREMA-D 仅用于测试，MEAD 含 8 种情绪类别与非中性类别各 3 档强度共 22 种状态，原文未披露具体时长与划分数量
- **算力与训练耗时**：使用单张 NVIDIA GeForce RTX 3090 GPU ，以 AdamW 优化器、学习率 0.0001 、权重衰减 0.00001 、批大小 128 从零训练连接器与图模块，原文未披露总步数与耗时
- **核心超参数与配置**：Transformer 编码器为 4 层 4 头，令牌维度为 1024 ，前馈维度为 1024 ，丢弃率为 0.1 ，表情窗与前序参考均为 5 帧，音频原型为 32 维、视觉原型为 10 维，初始半径为 0.5 、1.0 与 1.5 ，正则单纯形内积为 -1/6 ，映射为两层感知机加 GELU 激活
- **推理速度与部署开销**：平均每段视频推理耗时在 MEAD 为 3.425 s 、在 CREMA-D 为 2.544 s ，慢于部分音频驱动方法，原文未披露 RTF 、吞吐、显存与参数量
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态，本次未发现可确认的作者资源，不可视为已公开
- **附录与补充材料要点**：距离分类、原型匹配与类别分离等图监督目标的定义与权重见补充材料，正文未给出，强度评估器的正则选择与失效讨论见正文实验与局限部分

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.08696v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MEAD与CREMA-D上情绪准确率分别达64.42与63.00，相对C-MET提升15.22%与44.93%且为同表最高。

- 核心优势：设置w/o Graph、固定几何与无序半径三组直接消融，分离图机制与有序约束对跨数据集泛化的因果贡献。

- 核心优势：提出22节点可变形双图与累积正增量有序半径及非线性跨模态位移映射，参数化与反转一致性完整可核对。

- 主要短板：30人偏好选择与情绪准确率均未报告置信区间与显著性检验，且情绪准确率依赖微调Emotion-FAN代理而非人工MOS。

- 主要短板：性能呈再分配而非均匀提升，MEAD上angry由100.00%降至69.87%，CREMA-D上angry仍低于18%且固定几何在FID与FVD上更优。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
