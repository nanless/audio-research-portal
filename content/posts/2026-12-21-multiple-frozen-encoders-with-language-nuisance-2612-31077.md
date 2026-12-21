---
title: "Multiple frozen encoders with language nuisance projection and supervised contrastive alignment for cross-lingual face-voice association"
date: 2026-12-21
draft: false
tags: [人脸与声音身份关联, 对比学习, 跨语言, 音视频]
categories: [论文速递]
description: "论文要解决英语训练下对孟加拉语及同性别冒名的人脸—声音核验，用冻结的 CLIP 与 6 路语音编码器、去除 8 个语言干扰方向和训练期监督对比约束，把进度集平均等错误率（EER）降至 21.92%、评测集最终提交取得 23.43%，代价是未见孟加拉语的同性别条件仍差、若干改动只在部分条件有收益且部署时延未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31077"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结多编码器、语言干扰投影与监督对比对齐的跨语言人脸—声音关联"
paper_digest_original_title: "Multiple frozen encoders with language nuisance projection and supervised contrastive alignment for cross-lingual face-voice association"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31077v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31077v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31077v1.pdf"
paper_digest_version_manifest_sha256: "371b08138183cb885eef36ba2e63ccdfcce30292f13fe9db0a1ba7838e3565ee"
paper_digest_primary_task: "人脸与声音身份关联"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.face-voice-association","label":"人脸与声音身份关联"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文要解决英语训练下对孟加拉语及同性别冒名的人脸—声音核验，用冻结的 CLIP 与 6 路语音编码器、去除 8 个语言干扰方向和训练期监督对比约束，把进度集平均等错误率（EER）降至 21.92%、评测集最终提交取得 23.43%，代价是未见孟加拉语的同性别条件仍差、若干改动只在部分条件有收益且部署时延未披露。"
paper_digest_reader_sections: [{"heading":"未见语言与同性别冒名如何打破跨模态身份边界","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结多编码器、语言干扰投影与双分支头的增量组合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从冻结特征到 128 维嵌入的端到端张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"轻量头的损失组合、冻结边界与模型保留规则","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"监督对比收益与孟加拉语同性别评测退化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"更换编码器、继续加身份和超参数优化的负结果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"双语言投影假设、复现材料与部署成本的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National University of Computer and Emerging Sciences, Karachi, Pakistan"],"name":"Mubashra Fayyaz"},{"affiliations":["Al-Ghazali University, Karachi, Pakistan"],"name":"Rauf Ahmed Shams Malick"}]
paper_digest_abstract_sha256: "4d3e36e254e1a00a52589c51439739aac66bd45f702e39e88450adc7e33afc5f"
paper_digest_sidecars: {"citation.bib":{"sha256":"76d1c3b7a2d88e747257ef8c99bfe2f3cf805a611556f25cd1c18a3bfab3624d","url":"/audio-research-portal/client/papers/2026-12-21/2612-31077/citation.bib"},"citation.json":{"sha256":"90187aa194a44fc5a9133d793548cea9b1db5e31be0ea58ee13f47fcf3869898","url":"/audio-research-portal/client/papers/2026-12-21/2612-31077/citation.json"},"citation.ris":{"sha256":"08dc1ebe64204e3ccf7e11d82e9b97500da635906418b4221e3446f11050316f","url":"/audio-research-portal/client/papers/2026-12-21/2612-31077/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4152c2edc4088680c220b8abf7c0e6ac38563bb527937e1a8e92d5c552df4e47","url":"/audio-research-portal/client/papers/2026-12-21/2612-31077/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "66ac38830fe2297ef55889e48afb9588d1e02bae2c7e0aa3b3d74910c4803ae6"
paper_digest_api_reader_plan_sha256: "29e30f3d2f5fa2d04ea0d8d6d78885fe61fc60cbd33b80bda5d641acfceb8d7c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7dd28747e1d17fa3044f8b382cecbee6d552da48c7466b601cf6b9fb0e20704f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0829952015ec95a86aee7381e0b9063ffd4571cf2597cbf03670a34b05a475da"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "004f2322be33f67106089fd677b22b156ec94e88533026f2709fa7262496a3bc"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结多编码器、语言干扰投影与监督对比对齐的跨语言人脸—声音关联

> 英文题目：*[Multiple frozen encoders with language nuisance projection and supervised contrastive alignment for cross-lingual face-voice association](https://arxiv.org/abs/2612.31077v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 6.4/10 | 清晰度 6.2/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Mubashra Fayyaz：National University of Computer and Emerging Sciences, Karachi, Pakistan
- Rauf Ahmed Shams Malick：Al-Ghazali University, Karachi, Pakistan

## 📌 核心摘要

**问题与瓶颈：** 这篇挑战系统论文面向 FLAG 2027 跨语言人脸—语音同人验证（摘要同时提到 2026 挑战）：输入一张人脸图像和一段语音，判断二者是否属于同一人；测试语音含训练中出现的英语和未出现的孟加拉语，并分别在随机冒充者和同性别冒充者条件下计算等错误率（EER，%，越低越好），四项均值为主指标。语言差异和同性别负样本构成评测难点，系统以语言干扰投影与跨模态对齐应对。

**核心思路与方法架构：** 相对 FOP 基线，FAST-Fair 使用冻结的 CLIP ViT-L/14 人脸编码器输出 768 维特征，并将六个冻结语音编码器的 L2 归一化结果拼接为 3,456 维，只训练后续两条映射分支、门控和分类头，同时增加对齐人脸嵌入 \(f\) 与语音嵌入 \(v\) 的监督对比损失。语言干扰投影对 204 名具有两种语言录音的 MAV-Celeb 说话人计算英语录音均值与另一语言录音均值之差，取差向量的 8 个主导奇异向量，并在训练和测试时从每个语音向量中投影去除；之后各数据集用自身训练部分统计量做 z 标准化，测试输入使用挑战训练统计量。两条分支经全连接层、批归一化、ReLU、随机失活（dropout）、L2 归一化和 tanh 得到 128 维 \(f\)、\(v\)；训练时以 \(a=\sigma(\mathrm{MLP}([f;v]))\) 形成 \(z=a\odot f+(1-a)\odot v\)，再投到固定类别原型，损失为 \(L=L_{\mathrm{CE}}+2L_{\mathrm{OPL}}+0.5L_{\mathrm{SC}}\)。监督对比项以 \(\tau=0.07\) 在 \(f\)、\(v\) 间按同身份全部样本为正样本计算，最终系统采用原文标为 Lout 的形式。推理不调用门控、原型和损失，只用 \(s=\lVert f-v\rVert_2\) 作为分数，越低越可能为同一人，且不做分数归一化或校准；每个系统平均 21 个不同种子预测头的分数，最终提交对系统 E 与 E2 的分数等权平均。

**关键实验与核心代价：** 进度集上，FOP 基线四项均值为 36.92%，完整配置 E2 为 21.92%；从 C 到 D 加入监督对比对齐使均值从 26.70% 降到 22.70%，四项条件均下降，是原文报告的最大单步收益。E 相对 D 改用原文标为 Lout 的形式，使同性别英语从 31.57% 降到 29.53%，但同性别孟加拉语等条件未同步改善；追加 1,116 个身份只把进度均值从 22.16% 降到 21.92%，同性别孟加拉语反由 26.43% 升到 27.11%。评估集上，E2 均值为 23.55%，E 与 E2 分数等权平均得到 23.43%，最佳提交在临时评估排行榜的 45 个系统中列第 31；E2 的同性别孟加拉语从进度集 27.11% 变为 32.68%，原文称上升 5.6 个百分点。CLIP 的 LoRA 变体 J 进度均值 22.17%，未优于 E 的 22.16%。并行保留六路语音编码器使预测头训练保持轻量，但论文未给参数、单条时延或整批耗时，无法量化推理代价。

**适用边界与深读导览：** 结果只在 FLAG 2027 的划分与四种条件下成立，未出现的孟加拉语同性别仍是明显短板；原文未给置信区间、判决阈值、分数相等时的处理或外部部署验证，不能据此判断统计显著性或真实部署阈值。下文宜核对语言干扰投影能否在不伤身份的前提下稳定去除语言变化、监督对比与 Lout 的收益为何没有覆盖最难条件，以及冻结多编码器方案的未测资源成本；代码与已训练模型有公开声明，但仓库内容、文档与许可证需另行核验。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 未见语言与同性别冒名如何打破跨模态身份边界

#### 任务口径与难点

FLAG 2027 挑战赛将任务定义为跨语言人脸—声音核验：输入一张人脸图像和一段语音片段，系统判断两者是否属于同一个人。测试语音覆盖训练中出现的英语与未出现的孟加拉语；每种语言分别在随机冒名和同性别冒名下评测，最终指标为这 4 个条件 EER 的等权平均，EER 越低越好。核验以逐个比对为单位，指标先按各条件分别计算 EER，再做等权平均。原文未报告各条件试验数；该指标属于核验 EER，排序检索属于另一类任务。

难点来自两类变化叠加。声音嵌入包含说话人身份，也随语言和录音条件漂移；训练集缺少孟加拉语，测试距离可能更多反映语言差异。同性别冒名去掉性别线索，身份边界更窄。训练集上的靠近可能拟合训练分布，跨语言干扰仍会留在距离中。评测把随机与同性别冒名、英语与孟加拉语交叉成 4 个组合，要求同时观察，任一格下降都需与其余条件合并判断。

论文涉及共享潜在空间、单分支训练、融合前对齐、重做融合、多模态基础模型、角度间隔共享嵌入与年龄性别特征，也把身份类中心放在规则单纯形上，或用固定原型争取最大类分离。FAST-Fair 冻结全部预训练编码器，只训练基于 FOP 的输出头，并加入监督对比损失补足人脸与声音对齐。测试阶段直接比较两路嵌入，与建立检索索引的流程区分；跨语言校正落在投影与输出头上。

输入路径分为两路。人脸由 CLIP ViT-L/14 提取为 768 维向量；声音由 ECAPA-TDNN、WavLM-base-plus-sv、WeSpeaker ResNet293、ReDimNet2、wav2vec2 年龄性别模型与 Whisper-large-v3 编码器分别抽取并做 L2 归一化，再串接为 3,456 维向量。语言干扰投影从 MAV-Celeb 的 204 位双语说话人估计 8 个方向，并在训练和测试时从声音向量中投影移除；随后两个独立分支经全连接层、批归一化、ReLU、随机失活、L2 归一化与双曲正切，各自映射到 128 维嵌入 \(f\) 和 \(v\)。该顺序把去语言方向与身份线索处理分开，也把跨语言校正主要放在投影和输出头。

训练阶段启用门控融合、固定原型分类器和损失。门控 \(a=\sigma(\mathrm{MLP}([f;v]))\) 根据两路嵌入生成权重，融合向量 \(z=a\odot f+(1-a)\odot v\) 被送入映射到固定原型的线性层；分类损失与正交投影损失在 \(z\) 上计算，监督对比损失在 \(f\) 与 \(v\) 之间计算。测试阶段去掉上述仅训练结构，直接以 \(f\) 与 \(v\) 的 L2 距离给每个试验打分，分数不做归一化或校准。每个系统聚合 21 个不同种子的输出头，最终提交对系统 E 与 E2 的分数做等权平均；训练期融合与测试期距离属于两个阶段。

冻结编码器使跨语言校正集中在投影与输出头上，可训练参数更少，风险也集中在这两处。语言方向估计范围有限时，距离仍会漂移；投影伤及身份线索时，辨识度随之损失。设计需要在保留身份信息与去掉语言差异之间做受控取舍，模型选择也需同时观察 4 个条件。原文使用 5 折身份互斥交叉验证、独立折与种子复查和进度集观察，以识别人脸—声音关联的整体变化。

### 冻结多编码器、语言干扰投影与双分支头的增量组合

系统增量集中在冻结表示之上的投影与训练头。人脸用冻结的 CLIP ViT-L/14 得到 768 维向量；声音用 6 个冻结语音模型分别归一化后拼接成 3,456 维向量，随后用去除 8 个主要方向的干扰属性投影（NAP-8），再做 \(z\) 归一化。两路各经 1 个 128 维输出分支，得到人脸嵌入 \(f\) 与声音嵌入 \(v\)。

相对 FOP 基线，方法保留双分支与训练期门控、原型分类框架，并加入监督对比约束。原文结果中的 A、C、D、E 依次展示 5 个语音模型、加入 Whisper 与 NAP、加入 \(L_{\mathrm{in}}\) 形式对比约束、改用 \(L_{\mathrm{out}}\) 形式后的变化。全部预训练编码器保持冻结，梯度更新输出分支、门控与原型映射等可训练参数；NAP 方向由双语言说话人的向量差通过奇异向量确定，属于固定投影。

训练与测试采用不同路径。训练时，\(f\) 与 \(v\) 拼接后经多层感知机和 S 型函数生成门控 \(a\)，再以 \(z=a\odot f+(1-a)\odot v\) 汇合；\(z\) 送入固定原型线性层计算交叉熵和正交投影损失，监督对比损失直接约束 \(f\) 与 \(v\)。测试时门控、原型映射和全部损失停用，保留两条输出分支，对每个比对按 \(f\) 与 \(v\) 的 L2 距离判断是否同一人，分数不做归一化或校准，各比对独立评分。

冻结策略把可学习自由度集中在投影与输出头，改动归因也就集中在这两层。干扰投影或对比损失覆盖范围之外的语言方向，只在小型输出头内被动补偿。推理阶段丢弃 \(z\) 所经过的门控与原型层，训练分类路径有效性与最终 \(f\)、\(v\) 的 L2 距离有效性需要分别检验；后面的条件分化正来自这一区别。

### 从冻结特征到 128 维嵌入的端到端张量流

#### 冻结编码与语言干扰投影

原文列出的音频前端参数范围有限：采样率、帧长、帧率或步长、码率和前瞻延迟均未披露；架构图中的张量流从提取后的向量开始。每段语音片段抽取 1 帧人脸送入 CLIP ViT-L/14，得到 768 维向量；语音片段分别送入 6 个冻结编码器，各输出先做 L2 归一化，再按固定顺序拼接。

6 路语音向量及其维数为：ECAPA-TDNN 192 维、WavLM-base-plus-sv 512 维、WeSpeaker ResNet293 256 维、ReDimNet2-B6 192 维、wav2vec2 年龄—性别模型 1,024 维、Whisper-large-v3 编码器第 20 至 28 层 1,280 维；Whisper 的帧池化不做填充。6 路维数相加正好得到 3,456 维拼接向量。

NAP-8 从 204 位具有 2 种语言录音的 MAV-Celeb 说话人构造差异：对每位说话人，从英语录音的平均声音向量中减去另一种语言录音的平均向量；取这些差异的前 8 个奇异向量，训练和测试时都从每个声音向量中投影掉。投影去除 8 个方向，3,456 维向量保持原长度；随后按各数据集自身训练部分的统计做 \(z\) 归一化，测试输入改用挑战赛训练部分的统计。

为把上述维数、语言投影和后续输出分支连成一条可读路径，下面的架构图按从左到右的顺序展示语音片段进入编码器堆、拼接归一化、NAP-8 语言投影、\(z\) 归一化以及可训练声音分支生成 128 维嵌入 \(v\) 的环节；图中内容限于架构与张量去向。

![原论文 Figure 1：Architecture of the FAST-Fair system.](/audio-research-portal/images/papers/2612.31077/figure-1-60f95b59505fa5ac.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：FAST-Fair 系统架构：冻结编码器输出高维向量，两路可训练分支映射到 128 维嵌入，门控融合与原型分类只在训练期使用（原论文 Figure 1）。*

从左到右，语音片段先进入 6 路编码器对应的彩色条块与维数列，标出的 192、512、256、192、1,024 与 1,280 维经 L2 归一化后拼接；箭头继续经过 NAP-8 语言投影与 \(z\) 归一化，跨过竖虚线进入 128 维全连接层、批归一化、ReLU 和丢弃层，再经 L2 与双曲正切得到绿色节点 \(v\)。绿色连线从 \(v\) 向右延伸，表示后续使用这个 128 维声音嵌入。

#### 双分支汇合与门控

人脸 768 维向量与投影后的声音 3,456 维向量分别进入结构相同的分支：先经全连接层压到 128 维，再做批归一化、ReLU 激活和丢弃操作，随后做 L2 归一化与双曲正切，得到 \(f\) 与 \(v\)。训练时把两者拼接，经多层感知机和 S 型函数生成逐元素门控 \(a\)，在 \(z=a\odot f+(1-a)\odot v\) 中汇合；推理阶段直接取 \(f\) 与 \(v\) 的 L2 距离，距离越低越可能属于同一人，每个比对独立评分。

### 轻量头的损失组合、冻结边界与模型保留规则

#### 训练数据与批次

训练使用 70 个挑战赛身份、经组织方批准的 MAV-Celeb v1 至 v3，以及 VoxCeleb2。MAV-Celeb 贡献 204 个身份，录音覆盖英语、乌尔都语、印地语和德语；VoxCeleb2 在系统 E 中有 1,236 个身份，使总身份数达到 1,510，系统 E2 再加 1,116 个身份，总计 2,626。

VoxCeleb2 中由 VoxLingua107 判为孟加拉语的片段被剔除；每段片段抽 1 帧人脸。进度集和评测集用于推理，参数更新集中于训练数据，进度排行榜用于在已经完成的系统之间做选择。每个训练批次含 64 个身份、每个身份 8 段片段，合起来是 512 个样本，挑战赛身份会过采样。

#### 损失、优化与保留规则

训练目标为 \(L=L_{\mathrm{CE}}+2L_{\mathrm{OPL}}+0.5L_{\mathrm{SC}}\)。交叉熵与正交投影损失都在门控融合后的 \(z\) 上计算；监督对比损失直接取 \(f\) 与 \(v\)，温度设为 0.07，采用 \(L_{\mathrm{out}}\) 形式，同一身份在批次内的全部样本都作为正样本。三项权重分别是 1、2 与 0.5。

从梯度去向看，交叉熵与正交投影项经 \(z\) 同时塑形门控融合后的分类空间；监督对比项直接作用于 \(f\) 与 \(v\)，使推理阶段去掉门控后仍保留跨模态身份约束。原文对 \(L_{\mathrm{in}}\) 与 \(L_{\mathrm{out}}\) 的说明限于形式名称，未展开表达式，正交投影损失的核函数与 0.07 温度的调参轨迹同样未展开，因此可确认的是作用对象与权重，具体梯度大小缺少计算依据。

优化器为 Adam，学习率 0.0001，权重衰减 0.01，使用余弦调度；原文未给出训练轮次或步数。结构改动用 5 折交叉验证比较，挑战赛身份在各折间互斥，并同时观察随机冒名和同性别试验。独立折和随机种子复评后，满足下列任一条件即保留：平均 EER 降低至少 0.4 个百分点；或在不使随机条件退化时，同性别 EER 降低至少 0.5 个百分点。等于阈值也达到条件，低于阈值则不保留。

最终每个系统平均 21 个不同随机种子训练出的输出头的比对分数，最佳提交再对系统 E 与 E2 做等权分数平均。平均对象是分数，嵌入保持各头输出；最终 EER 仍按 4 个条件分别计算后再等权平均。原文未披露每个头的随机种子编号或训练耗时，也缺少单头结果来量化集成收益。

### 监督对比收益与孟加拉语同性别评测退化

以下 EER 均为百分比，越低越好；每组 4 个数值依次为随机冒名的英语条件、随机冒名的孟加拉语条件、同性别的英语条件、同性别的孟加拉语条件，随后给出 4 条件等权均值。评测把英语保留在训练中，把孟加拉语留作未见语言；所有评测系统在评测数据发布前已固定，系统间平均 EER 相差不超过 0.22 个百分点。

#### 进度集上的逐步变化

进度集上，FOP 基线的 4 个数值为 32.54%、38.12%、32.99% 和 44.01%，均值 36.92%。把声音侧扩到 5 个模型的 A 得到 22.22%、21.05%、37.07% 与 32.02%，均值 28.09%；C 在 A 上加入 Whisper 与 NAP 后为 20.44%、20.34%、35.23% 和 30.79%，均值 26.70%。C 相对 A 同时改了两项，现有结果行呈现的是整组组合效果。

D 加入 \(L_{\mathrm{in}}\) 形式的对比约束后，4 项降到 16.87%、16.07%、31.57% 和 26.29%，均值 22.70%，相对 C 的 26.70% 降低 4.0 个百分点，且 4 个条件全部改善，对应原文所称最大单项收益。E 改用 \(L_{\mathrm{out}}\) 形式后为 16.47%、16.22%、29.53% 和 26.43%，均值 22.16%；它把同性别—英语从 31.57% 降到 29.53%，随机冒名—孟加拉语和同性别—孟加拉语分别从 16.07%、26.29% 升至 16.22%、26.43%，属于条件间取舍。

E2 再加入 1,116 个 VoxCeleb2 身份后，4 项为 16.07%、15.36%、29.12% 和 27.11%，均值 21.92%，比 E 再低 0.24 个百分点；前 3 个条件均改善，同性别—孟加拉语由 26.43% 升到 27.11%。从 4 项分布看，进度集的最佳均值伴随条件间差异：随机条件数值明显低于同性别条件，同性别—英语在 E 与 E2 中仍是最高项，增加身份改善前 3 项，代价落在同性别—孟加拉语。

#### 评测集上的泛化与最终提交

评测集列出 E2 和两系统等权提交的结果。E2 的 4 项为 18.88%、16.21%、26.44% 和 32.68%，均值 23.55%；等权平均系统分数后的最终提交为 18.88%、16.21%、25.96% 和 32.68%，均值 23.43%。两行相比，最终提交把同性别—英语由 26.44% 降到 25.96%，其余 3 项保留 2 位小数后相同，均值降低 0.12 个百分点。

与进度集相比，E2 在评测集的同性别—孟加拉语从 27.11% 升到 32.68%，增加 5.6 个百分点；其余 3 项的绝对变化都小于 3 个百分点。评测集里，同性别—孟加拉语是最难条件，随机冒名的孟加拉语反而最低；未见语言的影响在两类冒名条件下呈现不同幅度。

最佳提交在 45 个系统中的暂定评测排行榜上列第 31 位。第 31 名属于暂定榜单结果；最终排名与各语言、各冒名条件的相对优势需要榜单后续确认，均值 23.43% 描述的是 4 条件合并口径。

### 更换编码器、继续加身份和超参数优化的负结果

扩充身份带来的是有限收益。原文说 VoxCeleb2 的收益在约 2,600 个身份处停止，并且继续加入各批身份时，同性别—孟加拉语 EER 依次为 26.43%、27.11% 和 28.20%，方向转为变差。缺少孟加拉语数据时对 ECAPA 做跨模态微调，虽把 ECAPA 单独使用时的 EER 从 13.05% 降到 11.10%，放进多编码器声音栈后收益消失；单独编码器的改善与组合系统的改善之间需要分别判断。

对 CLIP 做 LoRA 适配的系统 J，其均值 22.17% 比系统 E 的 22.16% 高 0.01 个百分点。它在随机冒名—孟加拉语和同性别—孟加拉语上有所改善，却把随机冒名—英语与同性别—英语拉高，收益依赖条件，单项变化需要放回四项均值观察。

更换人脸编码器也呈现同样边界。原文测试了 7 种替代人脸编码器，其中包括 ArcFace、SigLIP 2 和 DINOv3；人脸识别本身更强的编码器给出更差的人脸—声音关联，替换 CLIP 使 EER 增加 1.1 至 2.8 个百分点。其他说话人编码器、中间层特征、韵律特征以及预训练跨模态模型的零样本 EER 在 31.6% 至 37.6% 之间，均未进入保留方案。

使用年龄和性别信息的多种做法——按性别内部计算损失、按性别分设输出头、同性别间隔、一致性项——以及 SigLIP、SDM、代理锚点、AUC、余弦评分和 24 方向 NAP 等目标或特征，也均未保留。超参数优化把交叉验证 EER 降低 1.09 个百分点，却把进度集 EER 提高 0.43 个百分点，显示验证折与进度分布之间存在选择冲突。

可隔离的对照包括两种对比形式 \(L_{\mathrm{in}}\) 与 \(L_{\mathrm{out}}\)、再增身份以及 LoRA 适配；只加 Whisper、只加 NAP、单个输出头和从头数 1 增到 21 的贡献均缺少展示。C 相对 A 又是两项同变，因此可判断整套组合有效，组件贡献的拆分缺少数据，失败也难以归因于单一因素。

这些负结果给出组合系统的经验边界：更强的人脸识别、更多身份或单独编码器的指标改善，都需要通过跨模态 EER 和冒名条件检验。最终指标依赖冒名条件，单项提升可能在其他条件上付出更大代价。单头与单组件对照的缺口，使这一现象只能保留在组合系统层面。

### 双语言投影假设、复现材料与部署成本的边界

#### 数据与评测分布边界

语言干扰投影依赖具有 2 种语言录音的 204 位 MAV-Celeb 说话人：对每位说话人，用另一语言录音的平均声音向量去减英语录音的平均向量，再取这些差值的前 8 个奇异方向，在训练和测试时从每个声音向量中投影移除。每个数据集用自身训练部分的统计做 z 标准化，测试输入采用挑战赛训练统计。迁移到缺少双语言配对录音、语言方向不稳定或训练与测试分布差异明显的数据集时，原文给出的构造条件有限；训练还剔除了 VoxLingua107 判为孟加拉语的片段，原文未报告该语言识别器的错误率，误删或漏删的影响缺少量化。

每段语音仅抽取 1 帧人脸，原文未报告多帧融合、人脸质量筛选或低质量样本剔除；训练时挑战身份在每批中做过采样，精确倍率未给出。评测中同性别—孟加拉语仍最难：系统 E2 在该条件由进度集的 27.11% 升至评测集的 32.68%，其他条件的变化较小，原文将这一条件留作未来工作。所有评测系统均在评测数据发布前固定，评测集用于最终比较，参数更新与阈值选择在训练和验证阶段完成。

模型选择以 5 折身份互斥交叉验证为基础，使用随机与同性别两类试验列表；一次改动还要在另一组独立折和种子上复查，只有平均 EER 至少降低 0.4 个百分点，或在随机条件保持稳定的前提下把同性别 EER 降低至少 0.5 个百分点，才会保留。进度排行榜用于在已完成系统之间做选择。原文还报告，超参数优化使交叉验证 EER 改善 1.09 个百分点，却令进度集 EER 变差 0.43 个百分点；折内选择口径与未见分布之间可能存在背离，交叉验证改善需要再经最终分布检验。

#### 复现与部署前提

复现资料包括挑战赛数据、获批的 MAV-Celeb v1 至 v3、使用的至多 2,352 位 VoxCeleb2 身份数据、兼容的 CLIP 与 6 个语音编码器权重、各数据集训练部分的标准化统计、用于模型选择的 5 折身份划分及各随机种子。原文给出优化器为 Adam、学习率 \(10^{-4}\)、权重衰减 0.01 和余弦调度，也给出每批 64 个身份、每个身份 8 个片段以及每个系统聚合 21 个不同种子的输出头；训练轮次或步数、挑战身份过采样的精确倍率、丢弃率、硬件、总参数量和单头结果属于原文未披露项，这些空缺限制逐项复现与训练成本估计。

资源状态按证据分级处理。原文只列出代码与训练模型地址，资源身份与 HTTPS 状态尚未获得来源绑定确认，因此该地址目前只能记为论文提及项，公开状态待核验；据此可确认的范围是论文提到了该地址。论文未给出独立的数据发布清单。取得代码与权重后，还需确认依赖版本、权重与最终系统的对应关系、预处理统计是否齐全，以及本地环境能否完成全部 6 个语音编码器与 CLIP 的抽取；这些环节各自独立，地址本身只说明论文给出了入口。

部署成本缺少现成数字：原文未给实时率（RTF）、端到端延迟、吞吐、显存或硬件配置。可确认的是，测试时每个试验先从人脸帧产生 768 维 CLIP 向量，再从语音片段串接 6 个冻结编码器并形成 3,456 维声音向量，经过语言干扰投影和两条 128 维映射分支得到 \(f\) 与 \(v\)，最后计算二者的 L2 距离；门控融合、原型分类器和训练损失在测试打分阶段停用，分数不做归一化或校准，每个试验独立评分。两个系统 E 与 E2 各聚合 21 个输出头，最终再对两系统取等权平均。冻结限定了反向更新范围，前向抽取成本与实时服务能力需要另行测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧率或步长、码率、前瞻延迟与 RTF；只说明 Whisper-large-v3 取第 20 至 28 层，并在不做填充的帧序列上池化，且每段语音片段抽取 1 帧人脸。
- **训练与评测数据**：使用 70 个挑战赛身份、MAV-Celeb v1 至 v3 的 204 位说话人（录音覆盖英语、乌尔都语、印地语和德语）以及 VoxCeleb2。系统 E 含 1,236 个 VoxCeleb2 身份，总计 1,510 个身份；系统 E2 再加入 1,116 个身份，总计 2,626 个身份。被 VoxLingua107 判为孟加拉语的片段被剔除，每段片段抽 1 帧人脸；进度集与评测集只用于推理。
- **算力与训练耗时**：原文未披露训练或推理所用 GPU、CPU、TPU 的型号、数量，也未给出训练步数、轮次或耗时。
- **核心超参数与配置**：两个分支均为 128 维全连接、批归一化、ReLU 与丢弃操作，后接 L2 归一化和双曲正切，丢弃率未披露；每批含 64 个身份、每身份 8 段片段，共 512 个样本；损失权重为 1、2 与 0.5，对比温度为 0.07；使用 Adam，学习率 0.0001、权重衰减 0.01，余弦调度；NAP 去除 8 个方向。
- **推理速度与部署开销**：原文未披露 RTF、端到端时延、吞吐、显存和总参数量。每个系统平均不同随机种子训练的 21 个输出头的比对分数，最终提交对系统 E 与 E2 的分数等权平均；每个比对独立按人脸与声音嵌入的 L2 距离评分，不做分数归一化或校准。
- **开源产物与协议状态**：原文摘要给出的代码与训练模型链接为 <https://github.com/mubashrafayyaz-cs/flag2027>，但未有证据确认该链接当前可访问或已公开，因此不能据此断言可直接获得代码与权重；论文也未给出独立的数据发布清单。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.31077v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：进度集 E2 四项均优于 FOP 基线且均值由 36.92% 降至 21.92%；但评估集无 FOP 基线，E2 的 sg-Bn 为 32.68%，不能据此宣称同集全面领先。

- 核心优势：C 到 D 仅加入监督对比对齐即使均值由 26.70% 降至 22.70%，四项条件全部改善，是本划分中可核对的直接组件收益。

- 核心优势：给出冻结 CLIP 与六路语音编码器、NAP-8、两条 128 维分支及 Adam、学习率 1e-4、批 64×8 和 21 种子平均等可核对设置。

- 主要短板：评估集缺 FOP 基线，E2 的 sg-Bn 由 27.11% 恶化到 32.68%，最终平均 23.43% 仅在 45 个系统中列第 31，且无置信区间或显著性检验。

- 主要短板：A 到 C 同时加入 Whisper 与 NAP-8，语言投影、门控和原型等关键组件缺少独立开关或分阶段消融，收益归因不完整。

- 主要短板：未给参数量、显存、单条时延、吞吐或功耗实测，六路大编码器的端到端推理成本与部署可行性无法核对。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
