---
title: "Pitch Contour Tokenization using VQ-VAE and Its Application on Korean Traditional Music Analysis"
date: 2026-12-15
draft: false
description: "从无标注盘索里学出 256 个局部轮廓词元，时间对齐最稳而全变换探针最优，密轮廓假设限制端到端部署"
tags: ["CNN", "无监督学习", "向量量化", "音乐", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "连续音高轮廓的离散词汇学习与韩国传统音乐分析"
paper_digest_original_title: "Pitch Contour Tokenization using VQ-VAE and Its Application on Korean Traditional Music Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-490"
paper_digest_workbench_source_sha256: "b701db23166de7e3a0b65e31e924938d6e33f34cbbc0374fe4e1f6472a892917"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_490.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Cw1SZVgB23kycIusPboirFgujSJ93HqI&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "从无标注盘索里学出 256 个局部轮廓词元，时间对齐最稳而全变换探针最优，密轮廓假设限制端到端部署"
paper_digest_reader_sections: [{"heading":"连续装饰音为何难以切分为音符","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定窗口减中值与变换最小化重建的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"感受野隔离与四种变换候选的对齐重建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"盘索里 280 小时训练与自编码器对照的冻结与检索边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"位移一致性与装饰音探针的时间对齐最稳与全变换最具判别力","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"密轮廓假设与未验证的端到端部署边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music & Arts Learning (MALer) Lab, Sogang University, South Korea"],"name":"Seonguk Ju"},{"affiliations":["Music & Arts Learning (MALer) Lab, Sogang University, South Korea"],"name":"Seola Cho"},{"affiliations":["Music & Arts Learning (MALer) Lab, Sogang University, South Korea"],"name":"Suin Chung"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Danbinaerin Han"},{"affiliations":["Music & Arts Learning (MALer) Lab, Sogang University, South Korea"],"name":"Dasaem Jeong"}]
paper_digest_abstract_sha256: "ffca1aed7340aae29045e05841c661c661a26afd06439cc23b3dfeb985eb35a1"
paper_digest_sidecars: {"citation.bib":{"sha256":"204d12d7fc63dd2900c8eb8fd19ed2110629995e53d0fd2b847786f2c65c56bf","url":"/audio-research-portal/client/papers/2026-12-15/conference-d99f29d2908bc01236a2d0cf/citation.bib"},"citation.json":{"sha256":"c10934d0ef27df42f00c3dc947f2b47ae746e6097f9763343e3a1013fd051c6b","url":"/audio-research-portal/client/papers/2026-12-15/conference-d99f29d2908bc01236a2d0cf/citation.json"},"citation.ris":{"sha256":"4d28d445d096d69619fbb1f0126258722c5e51ab7dc1ec9bce9f491f6d2feed5","url":"/audio-research-portal/client/papers/2026-12-15/conference-d99f29d2908bc01236a2d0cf/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5019469bdda3093effc06de16b9c55a7d065a5d01b40782224e9a8108612acdf","url":"/audio-research-portal/client/papers/2026-12-15/conference-d99f29d2908bc01236a2d0cf/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-490"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_490.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Cw1SZVgB23kycIusPboirFgujSJ93HqI&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a74f2b6a2df64b936511dbf93f7691979c760c61c89beff1eb9401c6e4f3fff7"
paper_digest_api_reader_plan_sha256: "c30a3de04170f9449923db30bca476789c149e5ca8badd05af0044030274298c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a6d0266ec55d27d4d6b48d5d520fd6b89f5e6193d21e5ef142670af7db57bdd"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "29133713284818e7840c283ab03dc2e6d7f8e133971fda6c3ca71a7ad5b6c594"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4e60b72f4ea3a45a75fc3ea4c29b710a98a34c0e7c1e03ed063f4a67d5d8724f"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0d8130f0c91e4e8e4455b0c162c1682832cf53fbf9aa19d9710c3361a4b01546"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.unsupervised","label":"无监督学习"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "向量量化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 连续音高轮廓的离散词汇学习与韩国传统音乐分析

> 英文题目：*Pitch Contour Tokenization using VQ-VAE and Its Application on Korean Traditional Music Analysis*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-490`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_490.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Cw1SZVgB23kycIusPboirFgujSJ93HqI&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[无监督学习](/audio-research-portal/papers/?concept=method.unsupervised)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Seonguk Ju：Music & Arts Learning (MALer) Lab, Sogang University, South Korea
- Seola Cho：Music & Arts Learning (MALer) Lab, Sogang University, South Korea
- Suin Chung：Music & Arts Learning (MALer) Lab, Sogang University, South Korea
- Danbinaerin Han：Graduate School of Culture Technology, KAIST, South Korea
- Dasaem Jeong：Music & Arts Learning (MALer) Lab, Sogang University, South Korea

## 📌 核心摘要

**问题与瓶颈：** 把音乐写成离散符号序列是计算音乐学做统计的前提，和弦转移矩阵与旋律信息量估计都依赖离散事件。现有自动音乐转录默认音乐可切分为音高与时值相对明确的音符事件，主要在西方音乐上开发与评测。韩国传统音乐装饰体系 sigimsae 把表情实现为流畅连续的音高运动，音符边界常模糊或未定义，常规转录管线难以作为分析接口，而依赖专家标注或手工指定轮廓词表又难以扩展到未形式化编纂的传统。

**核心思路与方法架构：** 本文用 VQ-VAE 靠重建学习有限码本的机制，诱导出覆盖局部轮廓的离散词表供语料级分析。输入是每 10 ms 提取并转至 MIDI 音高尺度的单维音高轮廓，先切为互不重叠的 128 帧窗并减去窗内中值，使目标对绝对音高偏移不敏感。编码器与解码器各为 6 层一维卷积堆叠，码本为 256 项，解码器输出长于输入的候选轮廓，再在时间偏移、时间缩放、音高平移与音域缩放的候选变换下取最小均方误差回传，仅最小误差对应的变换参与反向传播。前端用预训练 CREPE 估计 F0 并做置信度过滤与至多 2 帧线性插值，训练用随机起点而验证与测试用固定切分。

**关键实验与核心代价：** 在盘索里轮廓分割偏移评测中，0–60 帧档 Token Matching Accuracy 在 Autoencoder 基线为 0.100，在加入时间偏移与时间缩放的模型为 0.519，同一档 Token Distribution KLD 在基线为 1.747，在该模型为 0.531。在 NIA AI-Hub 的 sigimsae 单 token 探针中，vocal 子集 F1macro 在基线为 0.324，在全变换模型为 0.331，同一子集全变换模型 0.331 低于全监督 ED-TCN 的 0.541，原文称单个 token 恢复约五分之三监督效果。关键代价是变换不变性与严格一致性的权衡：全变换在 0–60 帧档 KLD 为 0.652，差于仅时间对齐的 0.531，表明音高域不变性带来分类增益的同时损失逐 token 一致性。训练代价是 50K 次更新、批量 1024 与 AdamW 初始学习率 0.001，推理与训练均需对 128、139 与 154 帧重采样长度及全部有效偏移求最小重建，含大段非发声的窗被直接丢弃而未端到端处理，原文未开展人工主观听测。

**适用边界与深读导览：** 结论成立前提是输入为经置信度过滤与至多 2 帧插值后的稠密连续轮廓，含大段非发声的窗被丢弃而未端到端处理，调式案例限于 26.7 小时界面调 Gyemyeonjo 与 8.7 小时羽调 Ujo 的定性对照，跨印度艺术音乐与流行演唱的泛化仅为原理性展望。有代码库与音频示例页可对照试听原型轮廓与原轮廓的形状对应。深读值得核查同一码本为何在时间对齐下最稳定而在加入音高偏移与音域缩放后分类更准，以及单个 token 如何在音高序列相同时仅凭装饰振动宽度区分调式。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 连续装饰音为何难以切分为音符

#### 可数事件与分析接口

计算音乐学长期把音乐压成可数的离散事件，因为只有事件可数才能统计转移与信息量，和弦进行可建成和弦符号间的转移矩阵并考察分布，旋律可按上下文估计每个音符的概率与信息密度，演奏的 MIDI 以起音时刻、时长、音高与力度作事件属性，符号表征因此是让结构可被计算的接口，而非单纯编码。

这套抽象成立的前提是有现成的离散单元，自动转谱在西方音乐上进展显著却默认音乐可切分为音高与时长明确的类音符单元，韩国传统装饰体系装饰音 (sigimsae) 恰好反其道而行，表情多实现为流畅连续的音高轨迹，音符边界常模糊或无定义，常规转谱流程难以作为分析基础，短窗强行切分会把同一装饰的不同相位切成不同形状。

#### 网格量化与动机检索的缺口

已有工作多用人工作出让步，一路用专家标注事件直接分析，如卡纳蒂克音乐中邻音对 svara 形态的影响，一路先手定中间词汇再转录，如印度斯坦 IDTAP 平台的手定轮廓轨迹，另有把音高值压到预设网格的做法，如临界点量化与 10 音分细量化，以及大库相似检索，如 365 小时库的动态时间规整与单轨矩阵画像，这些方法或得少量变长复现实例，或不覆盖每一帧，尚无覆盖全曲的稠密可复用词汇。

预设网格把离散化放在数值轴上，每个音高值被映射到乐理网格，临界点量化只在轮廓转折处保留装饰特征，10 音分细量化则为层级生成提供中间表示，两者词汇仍是人事先给定的音高位置，而非从数据学出的形状类型，相似检索则在原始轮廓上寻找复现，大库动态时间规整与单轨矩阵画像能突出重复动机，却只给出少量变长实例，无法对每一帧给出归属。

稠密覆盖正是语料统计的前提，转移矩阵、分布特性与上下文概率都要求每个时间位置都有符号归属，若只有零星动机实例，就无法计数全部转移，也无法比较不同段落的用词偏好，向量量化变分自编码器 (VQ-VAE) 在此被用作归纳工具，输入是一维基频轮廓 \(x\)，输出是整条轮廓的连续词元流，学习目标是重建而非生成，紧凑词汇因此可直接用于计数与建模。

#### 从波形到词汇的研究问题

本文追问能否从无标注音频直接学出局部轮廓形状的离散词汇，做法是把固定长度轮廓段量化为有限码本，训练时在候选时间变换与音高域变换中取最优对齐下的重建误差，使词元对切分位置与音高范围小变稳定，贡献有三项，分别是无标签轮廓词元模型、变换最小化重建损失，以及位移一致性、装饰探针与盘索里调式案例三重验证。

盘索里由独唱者加桶鼓伴奏，以丰富的旋律装饰著称，连续运动是本体而非点缀，与西方五线谱的离散音符观差异显著，因而成为检验无音符假设发现的合适试验场，后续把同一码本用于装饰类别与调式范畴，考察无监督词元是否承载专家定义的装饰信息与调式装饰偏好，为轮廓中心传统的语料级分析提供可用单元。

### 固定窗口减中值与变换最小化重建的完整流程

相对最近对照，本文保留向量量化的最近邻查码与重建思想，替换的是两处关键设计，一是将绝对音高替换为每感受野减中值，只让码本学习振荡与滑音等局部运动，二是将逐帧均方误差替换为变换最小化重建，容忍小时间与音高域扰动，信号规格上编码器与解码器各 6 层一维卷积，感受野为 128 帧，码本为 256 个条目，基频由 CREPE 每 10 ms 给出一帧。

教学示例与导读放在一起，为看清长轮廓如何被虚线切成互不重叠窗口、减中值长条如何衔接编码器宽条、模式码本如何向右投射出四个波形各异的小框、解码器如何展开 4 种变换候选并最终加回中值拼接，请先浏览原架构图自上而下从输入轮廓到重建轮廓的三段式布局与箭头走向。

[![原论文 Figure 1：Overview of the proposed model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-1.png)

*论文图 1：自上而下展示减中值编码查码解码与四种变换候选的重建流程（原论文 Figure 1）。*

原图顶部为输入音高轮廓，4 段虚线标出互不重叠的感受野，第一段下方标双箭头，第二段虚线处有粗黑箭头下指减中值长条，其下浅蓝宽条为编码器，再下白框为离散词元序列，左侧书形图标为模式码本，右侧四个小框分别为词元 i、j、k 与 l，波形或振荡或陡降各不相同，其下浅蓝宽条为解码器，大框中央为词元解码轮廓，四箭头分别指向左上时间偏移的虚线截取、右上时间缩放的 3 条不同长度波形、左下音高平移的 3 条垂直错开波形与右下音域缩放的多条振幅渐变波形，底部长条为加中值并拼接，粗箭头下指重建轮廓。

教学示例取 1 秒音频，按每 10 ms 一帧折算为 100 帧，不足 128 帧时需借周围上下文补足窗口，先减去本窗中值得到零均值残差，编码器输出连续嵌入并最近邻替换为 256 个条目之一，解码器输出长于 128 帧的候选轮廓，经最佳时间缩放重采样、起点裁剪、音域缩放与偏置平移后算均方误差，仅最小一路反传更新码本与解码器，推理时加回中值并拼接各窗，原文未披露各卷积通道数与嵌入维度。

### 感受野隔离与四种变换候选的对齐重建

#### 感受野隔离与去中值

感受野隔离保证一对一对应，输入先切为互不重叠的固定窗口再编码，解码时不引入跨词元依赖，每个词元只表征一段局部形状，可视化全序列时可加回所减中值恢复绝对高度，这一设计把绝对音高剥离出去，迫使码本聚焦装饰性运动而非音区高低，振荡、滑音与转折因此成为划分依据。

编码器与解码器各由 6 层一维卷积层堆叠构成，感受野长度为 128 帧，码本含 256 个条目，输入为去中值后的一维向量，输出为解码轮廓，训练采用向量量化目标并以变换最小化重建损失替代标准重建项，承诺系数 \(\beta\) 为 2.0，梯度经直通估计越过量化步骤，训练进行 50,000 次更新，批量为 1,024，优化器为 AdamW，初始学习率为 0.001，取验证重建损失最低的检查点。

#### 4 种变换与最小误差

按原文算一步，设输入长度 \(L\) 为 128 帧，解码输出长度 \(L'\) 大于 \(L\)，原文先产生 2 倍长度再重采样至 128 帧、139 帧与 154 帧，对应 \(S\) 为 1、1.08 与 1.2，全部合法起点 \(T\) 为 0 至 \(Ls - L\) 逐帧裁剪，音域缩放 \(A\) 为 0.85、1.0 与 1.15，音高偏置 \(B\) 为负 0.1、0.0 与 0.1，逐组合计算 \(a\) 乘裁剪再加 \(b\) 与 \(x\) 的均方误差，取最小者记为重建损失。

其中 \(x\) 为去中值的一维输入向量，\(s\) 为无量纲时间缩放因子，\(\tau\) 为整数帧起点，\(a\) 为无量纲音域缩放，\(b\) 为与输入同量纲的音高偏置，\(\tau\) 与 \(s\) 分别对应任意切分位置与时长小差，\(a\) 与 \(b\) 分别对应残余垂直错位与幅度差异，四者组合给出候选对齐，最小均方误差决定本次反向传播所用变换，模型因此在最优对齐下拟合，而非惩罚全部帧级错位。

以颤音为例，相差几帧的同类周期结构在帧级均方误差下差异很大，但在最优时间起点与音域调整后重建误差很小，码本因此可把同类周期结构归为同一词元，容忍相位与幅度小变，时间变换主攻切分稳定，音高域变换主攻形状归一，两类变换在训练目标中协同，而在推理时只做最近码查询与解码，不再搜索变换，这种训练与推理方向的区分是后续探针分化的来源。

#### 对照模型的分工差异

自编码器对照改编自 Nuttall 等人的有监督门控循环单元嵌入加 UMAP 与 K-Means 做法，本文的无监督变体先在盘索里数据上训练自编码器，再经标准化、UMAP 降维与 K-Means 聚类得到词元，其嵌入纠缠相位、音高、音域与形状，聚类切分常跨越装饰类型，变换最小化则在训练时即去除这些干扰，只留形状作码本依据，两者在表示来源与不变性引入位置上分工不同。

### 盘索里 280 小时训练与自编码器对照的冻结与检索边界

#### 数据来源与轮廓预处理

盘索里数据为自有录音约 280 小时，由独唱者加桶鼓伴奏构成，因装饰变化丰富而适合挖掘局部轮廓形态。人声先经 HT-Demucs 分离以去除伴奏，再用预训练 CREPE 每 10 ms 估计基频并给出 0 至 1 之间的置信度，基频转至 MIDI 音阶后按中值归一。低于预设阈值的帧被滤除，每窗内至多连续 2 帧缺口用线性插值补齐，含大片无声区的段落直接舍去，避免以常数填充引入伪形态并被码本吸收，原文未披露置信阈值具体数值与相等时动作。

#### 划分方式与标注子集构成

划分在过滤前按 8 比 1 比 1 切出训练集、验证集与测试集，训练时每轮从每段随机选取起点以引入切分位置变化，验证与测试则用固定切分保证评测一致。NIA 标注集按磁道级分层划分以避免同磁道跨划分，全量含 34.0 小时音频与 42,300 个标注段共 9.3 小时六类，纯人声子集含 10.0 小时音频与 13,500 个标注段共 2.4 小时五类。调式子集同样经专家标注，含界面调 26.7 小时与羽调 8.7 小时，用于后续按词元统计调式倾向。

#### 模型规格与训练执行

编码器与解码器各由 6 层一维卷积堆叠构成，感受野为 128 帧，码本含 256 个条目。训练采用向量量化目标并以变换最小化重建损失替代标准重建项，承诺系数 \(\beta\) 为 2.0。优化使用 AdamW，初始学习率为 0.001，批量为 1,024，共进行 50,000 次更新，并保留验证重建损失最低的检查点。HT-Demucs 与 CREPE 仅作预处理而不参与梯度更新，实际参与更新的是编码器、码本与解码器。

变换候选经经验设定，解码器先输出 2 倍长度帧，再按约 1 倍、1.08 倍与 1.2 倍重采样至 128 帧、139 帧与 154 帧，并在各长度下取全部合法时间偏移裁出长度为 128 帧的候选。音域缩放取 0.85、1.0 与 1.15 三档，音高平移取 -0.1、0.0 与 0.1 三档。训练时仅以误差最小的一组变换回传梯度，推理时则按固定切分前向编码并查码本得到覆盖全曲的稠密词元序列，不作反向采样。

#### 探针查询与参照设置

词元到标签查询属于检索而非融合。对每段装饰标注取中心部分裁至感受野长度并编码为单个词元，不足长度者以周围上下文补齐。自编码器对照先在盘索里数据上训练自编码器，再经标准化与降维聚类得到词元，用于对照切分稳定性与探针效果。从训练集计数估计 \(P\)，温度 \(\tau\) 在 0 至 1 之间按验证集优选后再用于测试集，探针只检验单个词元携带的标签信息，不追求强监督分类性能。作为量级参照，监督式 ED-TCN 直接在中值归一化基频轮廓上训练并使用全部标签监督，因监督条件不同而不可直接对比，推理延迟与显存占用原文未披露。

### 位移一致性与装饰音探针的时间对齐最稳与全变换最具判别力

评测协议先讲公平性，位移一致性选无无声且至少 3 倍感受野长段，步 4 帧生成多版本，0 至 60 帧测半窗内小位移，0 至 124 帧测近整窗相位的严苛条件，指标为词元分布 KLD 越低越稳与匹配准确率越高越稳，装饰分类按磁道级分层约 8 比 1 比 1，指标为 F1macro 与 mAP 越高越好，本文无人工听测与神经代理对比，仅有分布与探针指标，码率与因果流式等条件原文未设对照。

#### 切分位移下的分布与局部一致性

为比较 4 种实际可运行策略在两种位移范围下的稳定性，请看精简复刻的定量主表，行分别为自编码器对照、普通 VQ-VAE、加时间对齐与加全部变换，列分别为 KLD 在 0 至 60 帧与 0 至 124 帧以及准确率在 0 至 60 帧与 0 至 124 帧，箭头标明越低或越高越好。

| Method | KLD ↓ 0–60 | 0–124 | Acc. ↑ 0–60 | 0–124 |
| --- | --- | --- | --- | --- |
| Autoencoder | 1.747 | 2.085 | 0.100 | 0.115 |
| VQ-VAE | 0.657 | 0.859 | 0.462 | 0.488 |
| + temporal align | 0.531 | 0.735 | 0.519 | 0.561 |
| + all transformations | 0.652 | 0.881 | 0.456 | 0.495 |

同划分下逐项比较，自编码器对照在四列为 1.747、2.085、0.100 与 0.115，普通 VQ-VAE 为 0.657、0.859、0.462 与 0.488，已大幅改善分布与局部一致性，加时间对齐为 0.531、0.735、0.519 与 0.561，在展示行中四列均为最优，加全部变换回落至 0.652、0.881、0.456 与 0.495，弱于仅时间对齐符合预期，因音高变换允许多词元经平移缩放拟合同目标而降低精确匹配，其收益需到下游分类中检验，未胜出项已如实列出。

要理解一致性吃亏却判别力占优的原因，需看每类最高 \(P\) 词元的解码形状，左侧一列为本方法，右侧一列为自编码器对照，上下六行依次为南方下行甩音、南方颤音、西方颤音、柔颤音、上重音与下滑音，横轴均为时间帧以 10 ms 为单位，请先对比左右两大列的波形分化程度。

[![原论文 Figure 2：Decoded contours of the most representative token per sigimsae category, selected by the highest…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-2.png)

*论文图 2：六类装饰每类最高概率词元的解码形状左右对照（原论文 Figure 2）。*

左侧本方法六类各得互异原型，词元 58 的 \(P\) 为 0.02 呈上跳下滑，词元 180 的 \(P\) 为 0.04 为大幅周期振荡，词元 135 的 \(P\) 为 0.07 为另一振荡轮廓，词元 4 的 \(P\) 为 0.13 为小幅起伏，词元 243 的 \(P\) 为 0.08 为尾部陡降，词元 178 的 \(P\) 为 0.07 为单调递减，右侧对照中词元 196 的 \(P\) 分别为 0.02、0.06、0.03 与 0.03，在四类中重复作原型，仅词元 16 的 \(P\) 为 0.04 与词元 190 的 \(P\) 为 0.07 例外，说明对照嵌入纠缠相位音高音域，聚类切分跨越装饰类型。

#### 单词元探针的宏平均判别力

为检验单个词元携带的专家标签信息，探针只取标注段中心裁剪至感受野大小编码为单个词元，不足者补周围上下文，请看全量与纯人声双设定下的 F1macro 与 mAP 对照，行含 4 种无监督策略与监督 ED-TCN 参照，列为全量与纯人声两档。

| Method | F1macro ↑ All | Vocal | mAP ↑ All | Vocal |
| --- | --- | --- | --- | --- |
| Autoencoder | 0.284 | 0.324 | 0.265 | 0.290 |
| VQ-VAE | 0.266 | 0.319 | 0.248 | 0.302 |
| + temporal align | 0.285 | 0.320 | 0.272 | 0.317 |
| + all transformations | 0.285 | 0.331 | 0.278 | 0.324 |
| ED-TCN [23] | 0.463 | 0.541 | 0.579 | 0.531 |

换指标另起一句，全量 F1macro 自编码器对照为 0.284，普通 VQ-VAE 为 0.266，加时间对齐与加全部变换均为 0.285，监督 ED-TCN 为 0.463，纯人声 F1macro 对应为 0.324、0.319、0.320、0.331 与 0.541，全量 mAP 对应为 0.265、0.248、0.272、0.278 与 0.579，纯人声 mAP 对应为 0.290、0.302、0.317、0.324 与 0.531，普通 VQ-VAE 两档 F1 均不胜对照，加全部变换为无监督中最优，F1macro 为先按类算再宏平均，mAP 为按类平均精度再平均，分母为类别而非样本池，不可与按样本合并混读，监督差距仍大但单轮廓约达其 60%。

#### 调式关联的定性证据

为考察去绝对音高后形状是否仍携带调式信息，方法是在调式标注段内计数并取最高 \(P\) 者作候选，调式子集含界面调 26.7 小时与羽调 8.7 小时，请看原图四行黑粗解码线与蓝红细归属轮廓及右侧五线谱框选，浅蓝底为界面调候选，浅红底为羽调候选。

[![原论文 Figure 3：Decoded contours(black) of representative tokens for Gyemyeonjo (top) and Ujo, selected by the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5c83eb0bcb95/figure-3.png)

*论文图 3：界面调与羽调最高调式概率词元的解码与归属轮廓及谱例（原论文 Figure 3）。*

上两行为界面调候选，词元 87 的 \(P\) 为 0.8376 呈上转折峰约 6 半音，词元 141 的 \(P\) 为 0.8292 为先高后下滑接振荡，下两行为羽调候选，词元 54 的 \(P\) 为 0.8126 为持续宽颤音，词元 171 的 \(P\) 为 0.8146 为先平后深谷回升，横轴为时间帧以 10 ms 为单位从 0 至 128，纵轴为去中值半音从负 6 至 6，黑粗线为词元解码，细线为归属实例，右侧谱例框出对应装饰，词元 54 捕捉的大二度下行两调共享却以宽颤音区分，音符转写会丢弃此维度。

### 密轮廓假设与未验证的端到端部署边界

#### 密轮廓假设与无声区

主要边界是密轮廓假设，一维卷积需密连续轮廓，不能直接建模无声区，训练与评测限于少无声片段，大片无声直接丢弃，每窗至多 2 帧缺口线性插值，端到端整轨转写未验证，若以常数填充填补大段缺失，填充引入的人工平坦段会被码本吸收，干扰装饰形状的可解释性，因此原文选择丢弃而非填充，显式处理无声区是未来工作，复现时须同样过滤。

基频以 CREPE 按 10 毫秒逐帧估计并给出 0 至 1 置信度，转为 MIDI 音高后按中值归一，低于阈值的帧被滤除，训练时每轮从过滤后段中随机采样起点以引入切分位置变化，验证与测试则用固定切分以保证评测一致，复现须复刻随机起点与固定评测的区分，否则一致性指标不可比。

#### 未验证的语料级与跨传统外推

未验证范围包括语料级转移统计、\(n\) 元分布与跨学校表演者条件模式，这些符号西方音乐中常规的分析尚未开展，印度艺术音乐与流行唱腔仅作原理适用断言未实测，调式案例限单案例定性，缺方差与置信区间及失效案例，本文无人工听测，仅有分布与探针指标，背离情况无从判断。

盘索里调式案例只考察两种主要调式，其中 Gyemyeonjo 标注为 26.7 小时，Ujo 标注为 8.7 小时，代表性词元按条件概率挑选并配以扩展窗五线谱转写，结论依赖专家转写与文献对应，单案例不能外推为全部流派与表演者的装饰规律，同一码本问其他标签集的设想仍是开放方向，未给出跨标签的定量验证。

#### 工程代价与可复现性

工程上变换候选需逐一计算均方误差并取最小，推理需重采样裁剪搜索，延迟与显存原文未披露，复现需 CREPE、HT-Demucs、NIA 标注与自有盘索里数据，后者获取门槛高，数据在过滤前按 8 比 1 比 1 划分训练、验证与测试，NIA 全集为 34.0 小时音频与 42.3k 段标注共 9.3 小时，声乐子集为 10.0 小时音频与 13.5k 段标注共 2.4 小时，复现前提是先复刻过滤与划分逻辑再比探针分数。

原文给出代码仓库与演示页链接，原文未披露权重与数据下载及可直接运行状态，区分代码是否开源、权重是否提供下载与系统是否可直接运行三件事，有演示时可对照自编码器对照试听同一装饰的解码形状差异，不编造听感或网址，所给材料未见附录，规格卡据正文填写。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露波形采样率，基频帧率为每 10 ms 一帧，感受野为 128 帧即 1.28 秒，解码候选经重采样为 128 帧与 139 帧与 154 帧，码本为 256 个条目，音高转为 MIDI 音阶并去中值，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：自有盘索里约 280 小时独唱加桶鼓伴奏，经人声分离后取基频，NIA 标注集全量为 34.0 小时音频含 42,300 个标注段共 9.3 小时六类，纯人声子集为 10.0 小时含 13,500 个标注段共 2.4 小时五类，调式子集含界面调 26.7 小时与羽调 8.7 小时，划分在过滤前按 8 比 1 比 1 切分并按磁道级分层
- **算力与训练耗时**：原文未披露 GPU 型号与数量，训练共 50,000 次更新，批量为 1,024，选验证重建损失最低检查点，推理硬件原文未披露
- **核心超参数与配置**：优化用 AdamW 初始学习率 0.001，批量为 1,024，编码器与解码器各 6 层一维卷积，感受野为 128 帧，码本为 256 个条目，承诺系数为 2.0，时间缩放为 1 与 1.08 与 1.2，音域缩放为 0.85 与 1.0 与 1.15，偏置为负 0.1 与 0.0 与 0.1，温度在 0 至 1 间按验证集优选
- **推理速度与部署开销**：原文未披露 RTF 与延迟与吞吐与显存，参数量仅给码本 256 个条目与各 6 层卷积，未给总参数量，变换候选需逐组合算误差取最小
- **开源产物与协议状态**：原文给出代码仓库与演示页网址，原文未披露权重与数据下载及可直接运行状态
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：时间对齐模型在 0–60 帧档准确率 0.519 远超基线 0.100 且 KLD 0.531 远低于基线 1.747，分割鲁棒性提升幅度扎实可核对。

- 核心优势：变换最小化重建损失给出完整最小均方误差公式与时间偏移缩放及音高平移缩放四因素候选网格，使同形振动共享同一 token。

- 主要短板：普通 VQ-VAE 在 All 集 F1macro 0.266 低于基线 0.284，且全变换一致性 KLD 0.652 差于仅时间对齐 0.531，存在不变性与一致性权衡短板。

- 主要短板：置信度阈值数值缺失、基线聚类数与 UMAP 参数未说明且变换网格无灵敏度分析，对比公平性受限而无法判断取值必要性。

- 主要短板：含大段非发声窗被直接丢弃而未端到端处理，调式结论仅限 26.7 小时界面调与 8.7 小时羽调单案例定性对照代表性有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
