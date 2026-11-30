---
title: "Fingerprints Run in the Family: Open-World Lineage Attribution of Generative Models"
date: 2026-11-30
draft: false
tags: [图像伪造检测, 统计分析, 评测协议, 聚类与类别匹配]
categories: [论文速递]
description: "本文用冻结取证特征上的生成器子空间与集合均值指纹解决开放世界谱系归属，在 8 张图像集合上以 0.89 的 AUROC 分离 29 个未知模型并以 0.92 验证家族成员，代价是必须使用同处理流程的汇集与锚定集合且重风格微调多被判为新分支。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36977"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "集合指纹如何发现未知生成器并归属模型家族"
paper_digest_original_title: "Fingerprints Run in the Family: Open-World Lineage Attribution of Generative Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36977v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36977v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36977v1.pdf"
paper_digest_primary_task: "图像伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.image-forgery-detection","label":"图像伪造检测"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"}]
paper_digest_primary_method: "统计分析"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文用冻结取证特征上的生成器子空间与集合均值指纹解决开放世界谱系归属，在 8 张图像集合上以 0.89 的 AUROC 分离 29 个未知模型并以 0.92 验证家族成员，代价是必须使用同处理流程的汇集与锚定集合且重风格微调多被判为新分支。"
paper_digest_reader_sections: [{"heading":"开放世界谱系归属要回答的三个问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"LineagePrint 五环流水线与信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"生成器子空间距离判定与阈值如何落地","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"八图集合发现未知生成器的精度与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"指纹为何跟随家族又在重风格处止步","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可复现边界注册建议与选型取舍","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Boston University"],"name":"Tianle Chen"},{"affiliations":["Boston University"],"name":"Yuwen Tan"},{"affiliations":["Boston University"],"name":"Wenqi Wang"},{"affiliations":["Boston University"],"name":"Lingxiao Li"},{"affiliations":["University of Southern California"],"name":"Jike Zhong"},{"affiliations":["University of Toronto"],"name":"Jean Huang"},{"affiliations":["Google"],"name":"Pushkar Singh"}]
paper_digest_abstract_sha256: "4632a68a612ef8aabc7b2cbc9e51a602b82ff6a29cc1f4b30f6496e29535e8df"
paper_digest_sidecars: {"citation.bib":{"sha256":"a15223df6cda75d0faa86f952abc5536b6c215a0f8f7ce3ca378fb8fe91c4399","url":"/audio-research-portal/client/papers/2026-11-30/2611-36977/citation.bib"},"citation.json":{"sha256":"838728de790f745a43a21bcc070694de27ea34fa255af30503cebc10fea2a2f5","url":"/audio-research-portal/client/papers/2026-11-30/2611-36977/citation.json"},"citation.ris":{"sha256":"efc2b57c6fd00a8cac21f8f4ef1d79ee1cba14ad4cc54e396d1919aea67dcce0","url":"/audio-research-portal/client/papers/2026-11-30/2611-36977/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"13e7422aada48e520312c5340c9a45416d533d8c6f8790afef9e2b9f428c1fd1","url":"/audio-research-portal/client/papers/2026-11-30/2611-36977/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bdceedea8acdbb376cf8623dae85fd5d7d713c15ad13827a1fc7d9a7d0659f7c"
paper_digest_api_reader_plan_sha256: "30bd30ef4d50c0c3be3813576b950e7e487ae8f3855a0d0304f49d1b2b84138b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8e6216701916c96b59488ab1333887ce4277f97bd5d277c9140858e4ca0e34cb"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "04ae7af3f9732a907f0f71e3b095bdb0b38316735b935f4aeb48b204f38e1c47"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2a436bd0ee6528b40f1a777e5ae2badfff82d8b934514aadef39f7e6d6e1a727"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f2b866320dcde3625f1af4e2da361985b9e6692261e7a5105b9a66bf9022a68a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 集合指纹如何发现未知生成器并归属模型家族

> 英文题目：*[Fingerprints Run in the Family: Open-World Lineage Attribution of Generative Models](https://arxiv.org/abs/2611.36977v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[图像伪造检测](/audio-research-portal/papers/?concept=task.image-forgery-detection)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.3/10 | 技术严谨 7.2/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Tianle Chen：Boston University
- Yuwen Tan：Boston University
- Wenqi Wang：Boston University
- Lingxiao Li：Boston University
- Jike Zhong：University of Southern California
- Jean Huang：University of Toronto
- Pushkar Singh：Google

## 📌 核心摘要

**问题与瓶颈：** 输入为来自同一未知来源的 8 张生成图像集合，任务是在 12 个已注册生成器及其族系中判定来源，或标记为未见生成器并发现新分支。现有真假二分类只能回答是否生成而无法区分生成器，单图归因受内容、采样与后处理扰动而不稳定，阈值随管线漂移，既有血缘方法还需要权重、提示或逐模型指纹，无法直接处理平台流出的无标签图像集合。同一族内轻量微调与权重合并常保留基模型痕迹，而重风格微调与分辨率、解码器变化会搬移指纹，若无集合平均与管线对齐，跨数据集比较极易失效。

**核心思路与方法架构：** 与逐图打分再平均的分布外基线不同，LineagePrint 保持冻结取证编码器不变，仅增加一个用注册数据拟合的线性判别子空间来压制内容与处理方向。单条样本先经冻结 Community Forensics ViT-S/16 编码器映射为特征，再经子空间矩阵 W 投影至分离注册生成器的方向，集合内 k 个投影取均值并减去同管线无标签池均值得到集合指纹 f(S)，注册端同样均值建库，测试时以到最近库指纹的平方距离或概率线性判别分析 PLDA 似然比打分，锚集按分裂共形标定在目标误报率 α = 0.05 下的阈值 τ，环内归族而环外建新分支。子空间只保留区分注册均值的方向并丢弃内部方差大的内容方向，池中心化消除数据集与压缩、模糊等处理的公共偏移，集合平均保留生成器偏置而平均掉内容与采样噪声。

**关键实验与核心代价：** 在 COCO 拟合、400 个新标题与 10 种处理管线的 29 个未见模型测试中，集合 k = 8 时 LineagePrint PLDA 在全部管线上的发现 AUROC 为 0.89，高于同等集合平均与中心化的基线 MSP 的 0.82，而逐图平均的能量分数仅为 0.69。跨数据集的 12 生成器测试中新管线上的 AUROC 为 0.93，高于基线的 0.89，语音 ASVspoof 2021 LA 的 7 通道平均为 0.83，高于马氏距离的 0.78，族系验证中到基模型指纹距离的 AUROC 为 0.92，高于 CLIP ViT-L/14 的 0.82。阈值 α = 0.05 时误报率 FPR 为 0.02，检出率 TPR 为 0.66，高于最强基线的 0.52，轻量后代与合并 576 集中 551 集归基模型，而重风格微调 360 集中仅 1 集归基。主代价是集合与管线对齐缺一不可，单图、无中心化与原始特征均显著退化，池与锚集必须与查询同管线，本文均为 AUROC、FPR 与 TPR 等自动指标，未做人工主观听测。

**适用边界与深读导览：** 结论仅在集合纯净、同管线池与锚集可用、采样分辨率与解码器已登记、取证特征有效的条件下成立，重风格微调、跨分辨率、混合来源集合与语义特征下均会失效或反转，语音证据仅覆盖单个语料。欲深究判别子空间与收缩估计可查方法概述的式 1 与式 2，合并投影与家族树度量可查式 5 与细节详述，管线分解、二次验证与语音标定可查实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 开放世界谱系归属要回答的三个问题

每周都有基于少数基座微调的新图像生成器出现，社区已收集 4,803 个生成器的图像，其中大量共享稳定扩散等基座血缘。已有取证多回答图像是真实还是生成，在训练见过的生成器上表现较好，但平台与调查更需要知道这组输出来自哪一个已注册生成器，是否来自从未见过的新生成器，以及它属于哪一个模型家族。

输入被定义为来自同一生成器并经过同一后续处理的一组输出，记为包含 \(k\) 个样本的集合 \(S\)。已注册生成器组成画廊，任务有三层：把集合归属到最近的家族基座，判断它是注册内还是注册外，以及把被标记的未知集合聚类后注册为新分支。家族包含基座与微调、蒸馏、权重合并或版本更新得到的后代，注册表永远不完整。

已有路线存在具体瓶颈。单图归属一次只看一张图像，对标题与渲染变化敏感。谱系方法需要模型权重、向可疑模型发提示或为每个参考模型单独提取指纹，无法只用公开发布的输出完成判断。分布外分数多为逐图最大值或能量平均，对处理流程漂移缺乏显式中心化与校准。集合层面的最大均值差异等双样本检验在高维取证特征上区分度有限。

核心矛盾在于可迁移方向很少但干扰很多。不同生成器的均值图像差异集中在极少数方向，第一轴接近整体曝光，第二轴后能量迅速衰减，且 10 个共享生成器在两个数据集上的第一轴顺序高度一致。内容、数据集与压缩模糊等处理变化会淹没这些细微差异，重风格微调与分辨率变化还可能把指纹推到族外，因此需要只保留分离注册生成器的子空间，并用同流程数据做中心化与定阈。

### LineagePrint 五环流水线与信号规格

相对最近的对照，本文保留冻结编码器与集合平均的思路，替换的是表示空间与判定规则。编码器不再直接用于分类，而是先用线性判别拟合生成器子空间，只保留分离已注册生成器的方向。判定不再用逐图最大值平均，而是用集合指纹到最近注册指纹的距离与概率似然比，并用同流程锚定集合做分裂共形定阈。信号规格明确：图像统一缩放到 256 像素，取证特征为 384 维，语音取约 4 秒并得到 160 维特征。

下图把 3 段逻辑画成一条从左向右的主路径，左侧还有语音分支汇入，适合对照正文建立整体记忆。图中部用平面表示子空间，底部用分布表示阈值，右侧用圆环表示家族包络，需要看清箭头、虚线舍去项与圆环内外两种去向。

[![原论文 Figure 1：LineagePrint. (a) Sets of k outputs from a registered generator (SDXL) and from generators to…](https://arxiv.org/html/2611.36977v1/pipeline.png)](https://arxiv.org/html/2611.36977v1/pipeline.png)

*论文图 1：三段式谱系流程：冻结编码、生成器子空间指纹、同流程锚定定阈后归属、发现与注册新分支（原论文 Figure 1）。*

像素显示左侧 3 组图像集合与一段波形分别进入冻结编码器，中间平面标注舍去内容、数据集与处理变化，集合指纹为平面上 \(k\) 个投影点的均值。底部同流程锚定集合形成分数分布，目标查询落在尾部并超过阈值 \(\tau\)。右侧 3 个圆环分别对应 SDXL、SD3.5 与 FLUX.1，环内标注轻量后代与合并变体，环外未知指纹被发现后用虚线注册为新分支。

贯穿全文的输入样本可以取 8 张 256 像素图像组成的集合。8 张 RGB 图像进入冻结编码器得到 8 个 384 维向量，经子空间投影降到注册数减一的维度，求均值并减去汇集均值得到一个指纹向量。语音对应为 16 句话，每句 64,600 个采样经冻结网络得到 16 个 160 维向量，同样平均并做通道相关的平移。画廊中每个注册生成器也有一个平均指纹，查询时只比较指纹间距离。

集合指纹的计算目标是得到不受内容与处理均值漂移影响的稳定表示，关键符号为投影矩阵 \(W\)、特征映射 \(\phi\) 与汇集均值 \(m_{P}\)。

\[f(S)=\frac{1}{k}\sum_{x\in S}W^{\top}\phi(x)-m_{P}.\smash{\raise 12.0pt\hbox{\pdfdest name{ref.eq:fingerprint} xyz}}\]

该式先把每个样本映射并投影，再在集合内平均，最后减去同流程汇集的均值。平均把 \(k\) 个样本的随机内容抖动压低，减汇集均值把当前压缩或通道带来的整体偏移搬回拟合时的坐标原点。当 \(k\) 从 1 增到 16 时方差项下降，发现分数随之上升。若汇集来自干净图像而查询来自压缩流程，中心点错位会使虚警率远高于目标，因此汇集与锚定必须与查询同流程。

### 生成器子空间距离判定与阈值如何落地

子空间的计算目标是找到最能分开已注册生成器的投影方向，关键符号为类间散布 \(S_{B}\)、类内协方差 \(\Sigma_{W}\)、方向 \(w\) 与特征值 \(\lambda\)。拟合只用已注册生成器的拟合图像，可选择叠加 12 种增强版本以覆盖压缩与模糊。

\[S_{B}\,w=\lambda\,\Sigma_{W}\,w,\smash{\raise 12.0pt\hbox{\pdfdest name{ref.eq:lda} xyz}}\]

该式是广义特征值问题，分子衡量投影后类均值散开程度，分母衡量同类样本聚拢程度。比值最大时对应最具判别力的方向，较小特征值方向多为内容与处理噪声而被舍去。当类内协方差接近奇异或某类样本过少时，方向估计不稳，原文用收缩与标准化缓解。投影后的指纹直接驱动最近邻归属与未知发现，子空间越干净，跨数据集与跨流程的族内距离越小。

归属与发现的计算目标是把集合指纹变成一个可排序的分数，关键符号为查询指纹 \(f(S)\)、画廊指纹 \(c_{g}\)、逐类距离 \(d_{g}\)、预测标签 \(\hat{g}\) 与发现分数 \(s\)。概率版本把距离换成考虑类内协方差的似然比，对分布形状更敏感。

\[\hat{g}(S)=\arg\min_{g}d_{g},\;s(S)=\min_{g}d_{g},\;d_{g}=\lVert f(S)-c_{g}\rVert^{2}.\smash{\raise 12.0pt\hbox{\pdfdest name{ref.eq:attr} xyz}}\]

该式取查询到所有注册指纹的最小平方距离作为异常分数，距离越小越像注册内，越大越像未知。极端情况下，若查询恰好落在某个注册指纹上，分数为零并被正确归属。若查询远离所有注册指纹，分数很大并超过阈值。下游中，最小值的位置给出家族归属，数值的大小驱动是否标记为未知，概率版本在图像与语音上分别占优。

阈值的计算目标是在目标虚警率 \(\alpha\) 下给出有限样本保证，关键符号为锚定分数排序统计量 \(s_{(j)}\)、锚定数 \(N\) 与序号 \(j\)。锚定集合来自已注册生成器并经过与查询相同的处理。

\[\tau=s_{(j)},\qquad j=\lceil(N+1)(1-\alpha)\rceil,\smash{\raise 12.0pt\hbox{\pdfdest name{ref.eq:tau} xyz}}\]

该式取锚定分数的上分位数作为阈值，序号由 \((N+1)(1-\alpha)\) 向上取整决定。当锚定与测试注册内样本可交换时，虚警率的期望被控制在目标附近。当锚定来自干净图像而查询来自压缩流程，或汇集只用真实照片时，可交换性破坏，虚警率升至 0.35 附近或发现分数跌至 0.37。推理时无需梯度训练，只需缓存特征、投影、平均与查表，集合中混入异源样本会迅速推高虚警。

### 八图集合发现未知生成器的精度与代价

#### 评测协议与公平性前提

发现实验用集合大小 \(k\) 为 8，随机概率为 0.50。第一组在 400 句新标题上用 29 个未知模型对比 12 个已注册生成器，每模型 36 组集合。第二组在 COCO 拟合后到 Flickr 评测，12 个未知生成器每者 120 组集合。10 种处理流程中 6 种从未参与拟合，所有对照方法使用相同的集合平均与中心化，避免把预处理红利误记为方法增益。语音用 16 句为一组，7 种通道平均，未见人工听测分数，均为自动判定指标。

下表为主结果的完整原表，包含逐图平均与集合平均两类对照，适合一次看清跨流程平均后的排序。

| Method | Discovery AUROC ↑ 29 models Clean | Discovery AUROC ↑ 29 models New | Discovery AUROC ↑ 29 models All | Discovery AUROC ↑ 12 generators Clean | Discovery AUROC ↑ 12 generators New | Discovery AUROC ↑ 12 generators All |
| --- | --- | --- | --- | --- | --- | --- |
| Per-image scores, averaged over the set |  |  |  |  |  |  |
| MSP (Hendrycks and Gimpel 2017) | 0.77 | 0.61 | 0.66 | 0.84 | 0.68 | 0.72 |
| Energy (Liu et al. 2020) | 0.80 | 0.65 | 0.69 | 0.91 | 0.73 | 0.77 |
| Energy, centered | 0.73 | 0.70 | 0.71 | 0.82 | 0.76 | 0.77 |
| Mahalanobis (Lee et al. 2018) | 0.57 | 0.61 | 0.62 | 0.62 | 0.60 | 0.61 |
| kNN (Sun et al. 2022) | 0.57 | 0.54 | 0.55 | 0.58 | 0.58 | 0.58 |
| Set-mean baselines: the same scores on the centered set mean |  |  |  |  |  |  |
| MSP | 0.82 | 0.82 | 0.82 | 0.94 | 0.89 | 0.90 |
| Energy | 0.81 | 0.81 | 0.81 | 0.93 | 0.89 | 0.90 |
| Mahalanobis | 0.77 | 0.75 | 0.76 | 0.75 | 0.67 | 0.69 |
| Nearest centroid | 0.77 | 0.75 | 0.76 | 0.68 | 0.66 | 0.66 |
| LineagePrint (LDA) | 0.81 | 0.86 | 0.86 | 0.87 | 0.88 | 0.88 |
| LineagePrint (PLDA) | 0.90 | 0.88 | 0.89 | 0.97 | 0.93 | 0.94 |

表中 29 个模型列上概率版本在全部 10 个流程平均达到 0.89，线性判别版本为 0.86，最强的集合平均对照为 0.82，逐图能量平均仅 0.69。12 个生成器列上概率版本达到 0.94，线性版本为 0.88，集合平均对照为 0.90。集合平均与中心化把逐图对照由 0.69 抬到 0.82，子空间与似然比再带来约 0.07 的增量。在 10 个流程中有 9 个领先，一个锐化流程落后集合平均最大值 0.01，未出现处处领先的例外缺失。

下图左侧展示集合大小的作用，右侧展示锚定来源的作用，阅读时先看坐标轴与虚线目标再看趋势与柱高。

[![原论文 Figure 2：Discovery against set size and anchor source.](https://arxiv.org/html/2611.36977v1/discovery_main.svg)](https://arxiv.org/html/2611.36977v1/discovery_main.svg)

*论文图 2：集合大小与锚定来源的影响：左侧 AUROC 随集合增大而上升，右侧同流程锚定才守住 0.05 虚警目标（原论文 Figure 2）。*

像素显示左侧横轴为每集合图像数 1 至 16，纵轴为发现 AUROC，概率版本曲线始终在最上方，线性版本虚线居中，集合平均与逐图能量在下方。右侧纵轴为虚警率，目标虚线在 0.05，同流程柱接近 0.02，来自最近其他流程与无处理图像的柱分别升至 0.31 与 0.35。只有汇集与锚定与查询同流程时，虚警率才守住目标。

#### 语音跨编码与部件取舍

下表为语音在 7 种通道上的完整原表，拟合用 6 个训练系统，评测用 11 个未知与两个已知系统，集合为 16 句。

| Method | Discovery AUROC ↑ None | Discovery AUROC ↑ A-law | Discovery AUROC ↑ μ-law | Discovery AUROC ↑ G.722 | Discovery AUROC ↑ GSM | Discovery AUROC ↑ Opus | Discovery AUROC ↑ PSTN | Discovery AUROC ↑ Mean | Attr. ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MSP | 0.43 | 0.52 | 0.56 | 0.51 | 0.82 | 0.51 | 0.73 | 0.58 | 0.69 |
| Energy | 0.30 | 0.42 | 0.44 | 0.37 | 0.53 | 0.42 | 0.46 | 0.42 | 0.69 |
| Mahalanobis | 0.80 | 0.78 | 0.79 | 0.69 | 0.86 | 0.74 | 0.82 | 0.78 | 0.94 |
| kNN | 0.47 | 0.42 | 0.51 | 0.42 | 0.54 | 0.48 | 0.48 | 0.47 | 0.75 |
| LineagePrint (LDA) | 0.83 | 0.79 | 0.83 | 0.75 | 0.83 | 0.80 | 0.87 | 0.81 | 0.94 |
| LineagePrint (PLDA) | 0.88 | 0.78 | 0.82 | 0.84 | 0.78 | 0.87 | 0.81 | 0.83 | 1.00 |

像素对应的数值显示概率版本 7 通道平均为 0.83，最好的对照马氏距离为 0.78，能量仅 0.42。线性版本平均为 0.81，注册集闭集归属准确率分别为 1.00 与 0.94。逐通道看概率版本在 0.78 至 0.88 之间，马氏距离在个别通道接近但平均落后。用通用语义特征时所有分数升至 0.92 以上而差距消失，说明取证特征上的差距更能反映方法价值。

部件消融显示完整方法为 0.89，退为单图时跌至 0.63，去掉汇集中心化跌至 0.81，用原始特征代替子空间跌至 0.76，用距离代替似然比跌至 0.86。跨数据集时子空间作用更大，原始特征仅 0.66 而子空间达 0.88。混合集合中混入一张异源图像时 AUROC 下降约 0.01，混入两张时虚警率升至 0.26 附近，说明单生成器假设是明确边界。

### 指纹为何跟随家族又在重风格处止步

#### 轻量后代合并与重风格的分野

本小节围绕 3 个新家族的完整原表展开，集合规模为 16 张图像，每模型安排 72 组，画廊共含 17 个注册基座。表格中归属份额表示最近指纹为本族基座的集合占比，到基座距离与到最近他族基座距离共同刻画贴近程度。运行前固定以 0.80 作为判归属的门限，关系标签取自模型卡片。指纹为集合内投影特征的均值，子空间保留区分注册生成器的方向，池均值相减去除内容与处理偏移。子空间由线性判别分析在注册生成器上拟合得到，仅保留区分方向而压缩内容与数据差异，集合均值使单个图像的偶然波动被平均掉。

| (a) FLUX.1 family, base FLUX.1-dev | (a) FLUX.1 family, base FLUX.1-dev | (a) FLUX.1 family, base FLUX.1-dev | (a) FLUX.1 family, base FLUX.1-dev | (a) FLUX.1 family, base FLUX.1-dev | (b) SD3.5 family, base SD3.5-large | (b) SD3.5 family, base SD3.5-large | (b) SD3.5 family, base SD3.5-large | (b) SD3.5 family, base SD3.5-large | (b) SD3.5 family, base SD3.5-large |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Descendant | Relation | To base ↑ | dbase ↓ | dother | Descendant | Relation | To base ↑ | dbase ↓ | dother |
| FLUX.1-lite-8B† | distilled | 0.96 | 1.47 | 3.38 | SD3.5-large-TurboX† | few-step | 0.99 | 2.63 | 4.09 |
| FLUX.1-dev + Turbo-Alpha† | fused LoRA | 0.90 | 2.01 | 3.23 | SD3.5-medium | sibling | 0.96 | 2.62 | 4.25 |
| FLUX.1-schnell | sibling | 0.96 | 1.76 | 3.48 | SD3.5-medium-turbo | sibling, distilled | 0.43 | 4.94 | 4.82 |
| FLUX.1-dev × Krea-dev | merge | 0.99 | 1.91 | 3.97 | SD3.5-large-turbo | distilled | 0.01 | 5.19 | 4.02 |
| FLUX.1-Krea-dev | variant | 0.00 | 4.73 | 3.07 | (c) SDXL family, base SDXL | (c) SDXL family, base SDXL | (c) SDXL family, base SDXL | (c) SDXL family, base SDXL | (c) SDXL family, base SDXL |
| AWPortrait-FL | fine-tune | 0.04 | 4.11 | 3.28 | DreamShaper-XL | light fine-tune | 1.00 | 4.64 | 6.54 |
| Flex.1-alpha | from schnell | 0.00 | 5.27 | 2.78 | Animagine-XL-3.1 | heavy fine-tune | 0.00 | 6.89 | 4.56 |

表中蒸馏与少步变体多在 0.90 以上并紧贴基座，例如精简 8B 版本为 0.96，到基座仅 1.47 而到最近他族为 3.38。合并变体同样贴近基座，位置随混合权重单调移动，权重 0.25、0.50 与 0.75 对应位置 0.14、0.29 与 0.47。重风格与跨系变体多接近 0.00，跨系变体到他族更近，重风格动画模型到基座达 6.89。家族内平均距离在 3.61 至 4.60 之间，跨家族在 7.42 至 7.93 之间，界限清晰。这种贴近源于取证特征跟随基座训练痕迹，而语义特征更易被风格带偏，子空间放大前者差异因而轻量变化仍可归位，重风格训练则把指纹推远。

家族树对照更显分野，8 个轻量后代在 576 组中有 551 组归于本族基座，而 5 个重风格微调在 360 组中仅 1 组归于基座。同一结构从头训练的模型与原族距离为 6.85，与跨族相当，表明指纹记录训练来源而非结构复用。合并权重与实测位置的单调对应进一步支持指纹在双亲之间插值的几何直觉，轻微调与蒸馏保留家族信号。从头训练的模型即使共用结构与解码器，仍与原族保持跨族量级的距离，说明指纹捕捉的是训练过程留下的细微痕迹，而非结构本身。

为把上述数值落到几何直观上，家族树按到基座的指纹距离展开为横轴，纵向按家族分组呈现，合并以菱形标在双亲之间，未采样节点仅作示意放置。横轴直接对应指纹距离，纵向分组便于比较紧贴与远离，一次即可看清继承边界与合并规律，为表格数值提供几何对照。

[![原论文 Figure 4：Fingerprints of a model family tree. (a) Documented tree of the 18 Family-Tree models, each at its…](https://arxiv.org/html/2611.36977v1/family_tree.svg)](https://arxiv.org/html/2611.36977v1/family_tree.svg)

*论文图 4：家族树按到基座指纹距离展开，合并位置随混合权重移动，族内与族间距离分布分离（原论文 Figure 4）。*

左侧 4 个家族沿横轴展开，注册基座带圆环标记，合并以菱形落在双亲之间。轻量微调与蒸馏紧贴基座，重风格延伸很远，权重越大越靠近第二亲本，符合线性插值的预期。中间面板横轴为混合权重，纵轴为实测位置，两条曲线均单调上升并贴近对角虚线，取证特征与语义特征一致呈现居中趋势。

右侧面板为成对距离分布，族内峰值在 3.30 附近，族间在 6.62 附近，两者分离明显。从头训练的模型到原结构家族为 6.85，与跨族相当，说明共享结构与解码器不带来共享指纹。指纹跟随训练过程与数据而非结构本身，重风格训练可使后代远离基座而被发现为新分支。

#### 解码器分辨率与校准的边界

仅交换解码器就改变集合在第一代与第二代之间的归属，用第二代解码器重解第一代隐变量时，24 组中有 24 组转向第二代基座，反向仅 1 组保留原归属。开放社区微调模型换回原解码器后回到原族，另一重风格模型在 24 组中回到 11 组。结果说明解码器留下可被子空间捕捉的痕迹，注册时需记录模型所带解码器版本，查询时需考虑解码差异。解码器决定像素落点的细微纹理，子空间保留的方向恰好对这类痕迹敏感，因而交换解码器会系统性搬移指纹。

采样分辨率同样敏感，在 512 像素下三者均失去原归属，指纹向低分辨率基座漂移。在查询分辨率补注册基座后，192 组中有 182 组恢复到本族。经他族自编码器往返后，三大家族在 24 组中保留 19 至 24 组，而前两代仅保留 3 组与 1 组。受控低秩微调中取证特征方差的 0.61 由基座解释而风格仅 0.24，语义特征则相反，说明两类特征分工不同。分辨率改变采样网格与细节密度，指纹随之漂移，按分辨率分别建档可使查询与注册对齐。

集合纯度方面，8 张中混入 1 张他源图像时发现能力几乎不变，混入 2 张时虚警明显上升，说明查询集合应尽量保证单一来源。采样步数与引导系数的适度变化仍保留基座归属，指纹主要跟随权重与训练数据。上述边界共同决定注册库需按分辨率建档，并对解码器与处理条件留出校准余量。

为看清方法各部分的分工，消融一次去掉一个环节并在 10 条处理流程上平均比较，完整方法达到 0.89，单张图像降至 0.63，去掉池中心化降至 0.81，去掉子空间降至 0.76，改用距离分数为 0.86。右侧按每条流程展开本方法与集合平均对照及逐图能量分数，虚线右侧 6 条流程从未参与拟合，趋势保持可比。

[![原论文 Figure 3：What each part adds, and each pipeline.](https://arxiv.org/html/2611.36977v1/ablation.svg)](https://arxiv.org/html/2611.36977v1/ablation.svg)

*论文图 3：各部件消融与十条处理流程上的发现能力对比，右侧虚线右侧为六条未参与拟合的新流程（原论文 Figure 3）。*

左侧去掉任一环节均使平均发现能力下降，其中单张图像损失最大，说明集合平均是稳定指纹的关键，中心化去除处理偏移，子空间去除内容与数据干扰，概率分数在距离基础上进一步提升区分度。右侧本方法曲线在多数流程上居上，集合平均对照居中，逐图能量分数居下，新流程上的领先说明子空间保留的方向跨处理保持稳定。

虚线右侧 6 条未参与拟合的流程上趋势保持，表明增强拟合与同流程池中心化共同带来跨处理泛化。单张图像在所有分数上仅为 0.56 至 0.66，从 4 张起本方法领先并随集合增大而扩大，8 张时达到 0.89 并领先对照方法约 0.07。上述分工说明 4 个环节缺一不可，共同支撑开放世界发现。

下表汇总虚警校准的完整原表，阈值目标为 0.05，报告同流程锚定与干净图像定阈下的平均虚警、最差流程与检出率。对比两种定阈来源可看清处理一致性的价值，为部署时选择锚定集合与设定门限提供可操作的依据，也为跨信道语音校准提供参照。该对照直接决定部署时能否把虚警控制在目标附近，具有明确的操作含义。

| Threshold from | LineagePrint (LDA) FPR | LineagePrint (LDA) Worst | LineagePrint (LDA) TPR ↑ | LineagePrint (PLDA) FPR | LineagePrint (PLDA) Worst | LineagePrint (PLDA) TPR ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Images, new dataset, 10 pipelines |  |  |  |  |  |  |
| Clean images | 0.08 | 0.19 | 0.55 | 0.08 | 0.15 | 0.50 |
| Same pipeline | 0.04 | 0.08 | 0.56 | 0.05 | 0.09 | 0.44 |

表中同流程锚定使两种判分版本的平均虚警为 0.04 与 0.05，最差流程为 0.08 与 0.09，检出率为 0.56 与 0.44。干净图像定阈使平均虚警升至 0.08，最差达 0.19 与 0.15，说明池与锚定集合必须与查询经历相同处理。语音同通道锚定把平均虚警带到 0.07 与 0.03，而源域定阈在每通道都超标，跨信道部署同样需要同条件校准。

注册库应对每个基座与常用采样分辨率各存一个指纹，并记录解码器来源。查询集合需用经历相同上传处理的注册输出做中心化与校准。被标记为未见的集合若贴近某基座，可视为该族候选后代，若远离全部基座则聚类后注册为新分支。实测被标记集合聚类纯度为 0.77，后续集合回到本生成器簇的准确率为 0.76，支撑发现与注册闭环。该流程无需标签即可扩充画廊，使注册库随新生成器出现而生长，兼顾溯源与平台治理的需要。

### 可复现边界注册建议与选型取舍

发现结论成立依赖同流程汇集与锚定、每集合单一来源、基座与查询分辨率一致，以及取证编码器而非通用语义编码器。标题集合只做过一次运行与一次新标题复核，语音只覆盖一个语料，谱系只覆盖潜变量文本生成图像家族且关系来自模型卡。虚警保证只在注册生成器混合分布上边缘成立，类别偏斜时需按类校准。

工程上注册表应为每个基座与常用分辨率各存一个指纹，并记录所配解码器，因为两者都会平移指纹。未知集合先用同上传流程的注册输出做中心化与定阈，靠近某基座者视为候选后代，远离全部基座者聚类后注册为新分支。真实照片汇集不可用，野外无标注汇集需先过滤真实照片而本文未验证该步。

复现核对时需区分三件事：方法为缓存特征上的闭式计算无需梯度训练，附录给出划分与种子规则但本次未确认代码与权重可直接下载运行，表格中的增强拟合、集合不重叠与说话人无交叠划分需严格复刻。试听与试看应以附录演示为准，重点对比轻量后代贴近基座、重风格远离基座、合并居中以及换解码器切换归属的现象，不宜虚构听感。

选型上若只能用通用语义特征，增益会缩小甚至反转，此时集合平均对照已具竞争力。若追求跨处理稳健与家族可解释性，宜用取证特征加生成器子空间与概率评分，并保证每查询都有同流程锚定。若集合可能混合多源或分辨率混杂，应先做来源分离与分辨率对齐，否则虚警与误归属会显著上升。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像统一转为 256 像素 RGB 后由取证编码器处理，集合取 8 张或 16 张，10 种处理流程覆盖压缩模糊等，语音每段取前 64,600 个采样约 4 秒，集合取 16 句，7 种传输通道覆盖 5 种编码与电话线及无压缩
- **训练与评测数据**：图像拟合使用 COCO 验证集标题与 Flickr30k 标题渲染图像，涉及 12 个至 14 个生成器与 400 句家族树标题及 400 句新标题，语音拟合使用 2019 年训练部分 6 个系统，评测使用 2021 年 7 种通道中 11 个未知系统与 2 个已知系统
- **算力与训练耗时**：原文未披露 GPU 型号与数量，全部步骤为缓存特征上的闭式计算，随机划分种子由散列派生并在编码器与方法间共享
- **核心超参数与配置**：冻结社区取证 ViT-S 16 384 维与 AASIST 160 维特征，对照逻辑回归正则常数为 1，集合取 8 张或 16 张图像或 16 句语音，目标虚警率为 0.05，同流程锚定集合每流程 50 组或每通道 20 组
- **推理速度与部署开销**：原文未披露延迟与吞吐毫秒级实测，集合增大发现分数提升，单图下降明显，需同流程汇集与锚定参与中心化与定阈
- **开源产物与协议状态**：本次收到证据清单未确认作者代码模型或数据当前可用，不宜写为已公开，附录给出实现细节与数据集划分说明
- **附录与补充材料要点**：附录给出编码器见过哪些生成器，12 种增强拟合与 10 种评测流程，每流程与每编码器分解，新标题复核，语音通道分解，受控微调与解码器自编码器对照及注册建议

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.36977v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：表1中PLDA在29模型全管线达0.89超越同等集合平均基线0.82且跨数据集达0.93，增益可核对。

- 核心优势：表2直接消融量化集合约0.26、中心化约0.08、子空间约0.13与PLDA约0.03贡献，因果链完整。

- 核心优势：轻量后代与合并576集中551集归基而重风格仅1集归基，并以解码器互换与分辨率对照定位信号来源。

- 主要短板：池与锚集须与查询同管线且基指纹与分辨率解码器绑定，重风格微调与跨分辨率下系统性失效。

- 主要短板：大规模SD1与SD2注册时原始集合均值最近质心领先LDA且CLIP与DINOv2下增益缩小或反转，依赖取证特征。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
