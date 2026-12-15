---
title: "Song Aesthetics Evaluation with Multi-Stem Attention and Hierarchical Uncertainty Modeling"
date: 2026-12-14
draft: false
description: "针对整首歌曲人声与伴奏交织且专家打分存在主观不确定性的问题，本文用混合、人声、伴奏三路融合与由粗到细先定区间再回归的策略，在 2,399 首与 1,569 首两个整曲数据集上取得平均最优，但自然度与编曲等维度仍有代价。"
tags: ["注意力机制", "音乐", "音频质量评估"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "整首歌的美学打分：多音轨注意力与分层不确定性建模"
paper_digest_original_title: "Song Aesthetics Evaluation with Multi-Stem Attention and Hierarchical Uncertainty Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-129"
paper_digest_workbench_source_sha256: "bde1a49caafb0b23da7c186d3516a0786ee93d7ee12a603c326f73527e5b56ff"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_129.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1aLjUkblrO-3gndKS3Zr0FvIqv9YSZiwu&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频质量评估"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对整首歌曲人声与伴奏交织且专家打分存在主观不确定性的问题，本文用混合、人声、伴奏三路融合与由粗到细先定区间再回归的策略，在 2,399 首与 1,569 首两个整曲数据集上取得平均最优，但自然度与编曲等维度仍有代价。"
paper_digest_reader_sections: [{"heading":"整曲美学评价为何不能照搬语音与演唱打分","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三路编码、融合与区间回归的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多音轨注意力融合如何以混合为中心交换信息","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分层粒度区间聚合如何先定共识区间再回归","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"两种分布上的评测协议、平均增益与未胜出维度","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China"],"name":"Yishan Lv"},{"affiliations":["School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China"],"name":"Jing Luo"},{"affiliations":["School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China"],"name":"Boyuan Ju"},{"affiliations":["Central Media Technology Institute, Huawei"],"name":"Yang Zhang"},{"affiliations":["Central Media Technology Institute, Huawei"],"name":"Xinda Wu"},{"affiliations":["Central Media Technology Institute, Huawei"],"name":"Bo Yuan"},{"affiliations":["School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China"],"name":"Xinyu Yang"}]
paper_digest_abstract_sha256: "9a375b9d6fa5661c2667deaa28433e553c3c08603570e6f699370a99cfe122e2"
paper_digest_sidecars: {"citation.bib":{"sha256":"131b2919b3a302d288d83838ca1bac7e489ee6a518f1efd31deb24c27361d262","url":"/audio-research-portal/client/papers/2026-12-14/conference-064a2059864dcc3c916aea13/citation.bib"},"citation.json":{"sha256":"9f7945158eba4a07d1e170e5a513488d412471ec0750187b5b7405c2cfa1015f","url":"/audio-research-portal/client/papers/2026-12-14/conference-064a2059864dcc3c916aea13/citation.json"},"citation.ris":{"sha256":"7d3e44816c239479ac180249bcf2d7129ee7c066a4e0948a9ec9e3f72b6f9d94","url":"/audio-research-portal/client/papers/2026-12-14/conference-064a2059864dcc3c916aea13/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bbcf3708cd7af59c41daacda6e1cff9577101e93ff657a25376c03e9b23b00ab","url":"/audio-research-portal/client/papers/2026-12-14/conference-064a2059864dcc3c916aea13/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-129"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_129.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1aLjUkblrO-3gndKS3Zr0FvIqv9YSZiwu&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f5fe6df005e61c2a503eb43fb300ad7ca1bd75d896afe07dd384409421acddd4"
paper_digest_api_reader_plan_sha256: "295114dc82feba042fb250af6459dfd1da18acd80c05f5b0a4347665ea304a8c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3ee051a32b965904554009f5facc15cd125791d94da2a11b396fa31bc38fa0fc"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "975b40a1fab0bbaed60a02b0c7183081402affb21d6c5dd3e2e3f4f9ead8bd00"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6c22467d062768bd647da4e19bf71062e0552c2e21bc14556698a24ea58c9fde"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3713b82840f2a7daa1ab0cbf385df8448377486b3f446f97145e4c3211015f0b"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 整首歌的美学打分：多音轨注意力与分层不确定性建模

> 英文题目：*Song Aesthetics Evaluation with Multi-Stem Attention and Hierarchical Uncertainty Modeling*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-129`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_129.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1aLjUkblrO-3gndKS3Zr0FvIqv9YSZiwu&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 8.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yishan Lv：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Jing Luo：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Boyuan Ju：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Yang Zhang：Central Media Technology Institute, Huawei
- Xinda Wu：Central Media Technology Institute, Huawei
- Bo Yuan：Central Media Technology Institute, Huawei
- Xinyu Yang：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China

## 📌 核心摘要

**问题与瓶颈：** 本文处理完整歌曲美学评价，输入为通常 3 到 5 分钟、包含人声与伴奏的完整录音，输出为多个美学维度分数，SongEval 用 5 分制、内部数据集用 100 分制。现有语音与歌唱质量评价路线直接迁移效果有限，一是歌曲由人声与伴奏交织构成，美学还取决于编曲、旋律结构与制作，而非仅人声表现，单分支特征难以刻画跨音轨相互作用。二是传统方法直接回归精确平均意见分（Mean Opinion Score，MOS），即多人打分均值，而人类专家先估计近似分数区间再确定精确分，直接精确回归与该由粗到细策略失配，影响稳定性与准确性。

**核心思路与方法架构：** 与替换特征的 SSL-based 基线和集成学习的 UTMOS-based 基线相比，本文增量在于保留预训练音乐表示 MuQ 主干的同时，新增跨音轨双向交叉注意力融合与多粒度区间聚合回归。单条样本以 24 kHz 处理，先经 MDX-Net 音乐源分离得到混合、纯人声与纯伴奏三路并行输入，每路经 MuQ 编码多层隐状态再经基于卷积块注意力模块（Convolutional Block Attention Module，CBAM）的注意力加权求和压缩为单嵌入，继而经 3 层 Transformer 编码器捕获时序依赖，得到 T 帧 × d 维的 Xmix、Xvoc 与 Xacc，原文未披露帧率与 d 取值。多音轨注意力融合（Multi-Stem Attention Fusion，MSAF）以混合为中心查询源同时计算与人声、伴奏的共享相似度矩阵 Smv 与 Sma 并经转置实现双向交叉注意力，再经残差相加得到 Outmix、Outvoc 与 Outacc。分层粒度感知区间聚合（Hierarchical Granularity-Aware Interval Aggregation，HiGIA）对每个维度设粗、中、细三档分类器 Cg1、Cg2 与 Cg3，先得后验分布再聚合成一致区间 [L, U]，最后由多层感知机预测插值系数 α ∈ [0, 1] 得到 (1 - α) · L + α · U。论文未说明 MuQ 是否冻结与各阶段可训练参数量，推理为离线分段聚合而非流式或严格因果，10 秒窗、5 秒跳的段级预测经 wi = 1 / (Ui - Li) 加权平均得到整曲分。

**关键实验与核心代价：** 在内部数据集平均结果上，Ours 的平均 MSE 为 23.7，低于 UTMOS-based 的 25.1。在同一划分平均 KTAU 上，Ours 为 0.705，高于 UTMOS-based 的 0.671。在 SongEval 数据集平均结果上，Ours 的平均 MSE 为 0.266，低于 UTMOS-based 的 0.273。在同一划分平均 KTAU 上，Ours 为 0.721，高于 UTMOS-based 的 0.713。消融显示内部数据集平均 MSE 上完整模型 23.7 优于 w/o HiGIA 的 30.3，SongEval 平均 MSE 上完整模型 0.266 优于 w/o HiGIA 的 0.293，分离 HiGIA 的单因素效应成立。本文未进行独立人工主观听测复核，所有相关性均针对专家标注真值计算，不涉及 UTMOS、DNSMOS 与 NISQA 等神经代理指标的一致性对比，原文亦未披露参数量、显存占用、RTF 或推理时延，无法核对计算代价。

**适用边界与深读导览：** 结论成立前提为完整歌曲已做源分离且评价维度与训练标注体系一致，覆盖 AI 生成与人类创作两类分布，但在源分离失败、非中英文歌曲或高度主观的编曲判断上仍出现弱于基线的维度，未覆盖实时部署与终端资源约束。原文仅提及推理代码与检查点链接，未提及可试听音频 Demo 页与训练代码。值得深读的是混合作为中心查询的双向相似度复用如何影响编曲类维度，以及多粒度高置信区间在分歧较大时向保守加权的切换是否真正提升排序一致性。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/yisan33/song-aesthetics-evaluation> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；含权重文件（.pt），许可证：MIT

- 模型相关资源：<https://github.com/yisan33/song-aesthetics-evaluation> — 链接可访问（HTTP 200）；含权重文件（.pt），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整曲美学评价为何不能照搬语音与演唱打分

本文要解决的是整首歌曲美学自动评价，用于生成式音乐快速增长后的检索与推荐筛选。输入是一首同时包含人声与伴奏的完整录音，通常持续 3 分钟至 5 分钟，输出是多个美学维度的分数。语音质量评价更关注清晰度与自然度，演唱评价更关注音准与技巧，而歌曲评价还要看编曲配合、旋律线完整流动与制作平衡，对象与影响因素明显更复杂。

下表对照两个评测集合的来源、语种、标注人数与量表，有助于理解后文为何要在两种分布上分别验证。两个集合在生成方式与评分粒度上差异明显，因此同一模型必须同时适应粗粒度与细粒度打分，这种对照也为后文讨论平均增益与分维度例外提供了公平性前提。

| g Feature | SongEval Dataset | Internal Dataset |
| --- | --- | --- |
| Volume | 2,399 Full-length Songs | 1,569 Full-length Songs |
| Origin | Mostly AI-generated | Mostly Human-created |
| Annotators | 16 experts | 4 experts |
| Scale | 5-point Scale | 100-point Scale |

该对照显示 SongEval 数据集为 2,399 首整曲，多为人工智能生成，英文与中文混合，由 16 位专家标注，内部数据集为 1,569 首整曲，多为人工创作，中文，由 4 位音乐专家标注，前者采用 5 分制，后者采用 100 分制。这种量表与来源差异意味着同一模型必须同时适应粗粒度与细粒度打分，不能只在单一分布上成立。

第二个矛盾是打分方式与人类习惯不一致。传统做法是直接回归一个精确的平均意见分（MOS），而人类专家往往先在主观不确定下估计一个大致区间，再在区间内确定精确分数。直接回归把不确定性压成一个点，遇到主观分歧大的维度容易不稳定。本文因此提出两处增量，一是用混合、人声、伴奏 3 路显式建模相互作用，二是用多粒度分类先形成共识区间再回归，分别对应音乐复杂性与评价不确定性。

### 三路编码、融合与区间回归的完整流程

整体流程可以按一首完整歌曲的走向一次看清。混合波形一路直传，另一路经音乐源分离模型得到人声音轨与伴奏音轨，三者构成并行的混合、人声、伴奏分支。每条分支送入预训练的 MuQ 编码器，取多层隐藏输出并经基于注意力加权的求和得到单条嵌入，再经 Transformer 编码器捕捉时间依赖，得到 \(X_{mix}\)、\(X_{voc}\)、\(X_{acc}\)。三者进入多音轨注意力融合，再进入分层粒度区间聚合，每个美学维度用独立聚合头输出各自分数。

下面导读有助于对照像素中的分支颜色与箭头走向，图中自上而下依次为分离、编码、融合与打分，左右三列分别对应人声、伴奏与混合，中间标注了 13 组特征与注意力模块位置。阅读时可先确认拆分点与汇合点再看分数输出，这种自上而下的布局把波形侧拆分与表示侧汇合分开。

[![原论文 Figure 1：Overall architecture of the proposed framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-1.png)

*论文图 1：整体框架：混合曲目经分离得到人声与伴奏，三路经同一编码器与融合打分模块输出多维度美学分数（原论文 Figure 1）。*

该架构的教学要点在于拆分与汇合的位置。拆分发生在波形侧，由 MDX-Net 完成人声与伴奏分离，汇合发生在表示侧，先由 MuQ 与 Transformer 分别得到 3 路时序表示，再由融合模块交换跨音轨信息，最后由聚合模块统一收敛为分数。多维度评价共享同一特征骨干，但每个维度拥有独立聚合头，因此不同维度可以学到不同的区间偏好与插值位置。

#### 1 秒信号的张量走向与未披露项

以 1 秒音频为例，在 24 kHz 下对应 24,000 个采样点，原文将其先纳入 10 秒片段并以 5 秒跳移重叠切分，因此 1 秒只是片段内部的一部分。MuQ 输出标为 13 组特征，含义是多层隐藏输出的堆叠，但每帧步长、每层维度与注意力加权后的嵌入维度原文未披露。Transformer 输出记为 \(T\) 帧乘 \(d\) 维，其中 \(T\) 为帧数，\(d\) 为特征维度，具体数值同样未披露，后续融合不改变对 \(T\) 与 \(d\) 的符号约定。

#### 训练与推理的方向区分

训练时间方向是从波形到分数的前向计算再反向更新分类器与回归器，推理时只做前向，不做反向采样或迭代去噪。推理还有第二层聚合，即先对每个 10 秒片段得到区间与系数，再按置信度权重在曲级加权平均，这属于按样本加权合并，不是跨维度宏平均。跨维度平均是后文按维度分别报告再取平均的做法，与片段级加权合并对象不同，不可混淆。

### 多音轨注意力融合如何以混合为中心交换信息

该模块的输入是三组时序表示 \(X_{mix}\)、\(X_{voc}\)、\(X_{acc}\)，类型均为实数矩阵，形状为帧数乘特征维度。设计上不为每条音轨都构造查询，而是把混合定为中心查询源，混合生成查询与值，人声与伴奏提供键与值。线性投影分别得到 \(Q_{mix}\)、\(V_{mix}\)、\(K_{voc}\)、\(V_{voc}\)、\(K_{acc}\)、\(V_{acc}\)，其中投影矩阵按分支独立学习，\(d_{k}\) 为投影维度。

下面导读帮助定位像素中的双路结构，左侧处理混合与伴奏的相似度矩阵，右侧处理混合与人声的相似度矩阵，中间汇出混合输出，两侧分别汇出伴奏输出与人声输出。阅读时可对照查询、键、值的颜色箭头理解双向走向，这种左右对称布局把两个交叉方向分开。

[![原论文 Figure 2：Illustration of the MSAF module.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-2.png)

*论文图 2：多音轨注意力融合：以混合为中心与人声、伴奏分别做双向交叉注意力并经残差输出三路表示（原论文 Figure 2）。*

该图的机制可以分两步理解。第一步计算共享相似度矩阵，即混合查询与人声键、混合查询与伴奏键的缩放点积，分别记为 \(S_{mv}\) 与 \(S_{ma}\)，其转置直接复用为反向相似度，不再引入新的查询投影。第二步做双向交叉注意力，正向用行归一化权重对人声值或伴奏值加权，反向用转置后权重对混合值加权，得到四个注意力输出，再经残差相加形成 \(Out_{mix}\)、\(Out_{voc}\)、\(Out_{acc}\)。

直觉上，混合分支携带整体听感，人声分支携带音色与演唱技巧，伴奏分支携带配器与织体层次。混合查询去检索人声与伴奏，相当于用整体上下文挑选值得借用的细节，反向则把整体信息回注到单音轨，使单音轨表示也带有全局配合关系。残差保留了原始分支信息，避免注意力完全覆盖本轨特征。原文消融显示该增量在强调整体配合的维度更有效，而在相对孤立的属性上增益有限，说明作用来自跨音轨建模而非单纯增加参数量。

### 分层粒度区间聚合如何先定共识区间再回归

该模块对应人类由粗到细的习惯。对每个美学维度设置粗、中、细三档分类器，分别把连续分数离散为不同数量的分箱，粗粒度分箱少而区间宽，细粒度分箱多而区间紧。每个分箱映射到一个分数区间 \([l(c), u(c)]\)，分类器输出对数几率经归一化得到后验概率分布。候选集合只保留概率大于均匀基准的分箱，即满足 \(p \gt  1 / K_{g}\) 的分箱，其中 \(K_{g}\) 为该粒度分箱总数，该阈值比较符保留大于号，等于时不入选。

下面导读点明该图的信息流向，左侧同一输入并行进入三个分类器并汇成区间，右侧同一输入进入回归器得到插值系数，两者在中间公式处相遇并输出分数。阅读时可先看区间如何形成再看系数如何定位区间内位置，这种左右汇合的设计把分类共识与区间内回归解耦。

[![原论文 Figure 3：Illustration of the HiGIA module. Following a coarse-to-fine process, it first aggregates…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b3d492546e7a/figure-3.png)

*论文图 3：分层粒度区间聚合：三档分类器先形成共识区间，再由回归器在区间内插值得到最终分数（原论文 Figure 3）。*

区间生成规则区分两种分歧状态。先在候选集合中找出存在区间重叠的分箱构成重叠集合 \(O\)，剩余为孤立集合 \(I\)。当满足 \(|O| \gt  |I|\) 时，直接对重叠集合的下界与上界分别取平均得到 \([L, U]\)，该条件保留大于号。当满足 \(|O| \le |I|\) 时，说明分类器分歧较大，采用保守加权，用 \(w_{O} = |O| / |S|\) 与 \(w_{I} = 1 - w_{O}\) 融合重叠集合均值与孤立集合极值，等号成立时走保守分支。给定区间后，多层感知回归器预测插值系数 \(\alpha\)，取值范围为 \([0, 1]\)，最终分数为 \((1 - \alpha) L + \alpha U\)，系数靠近 0 时偏向下界，靠近 1 时偏向上界。

#### 片段到整曲的置信度合并

推理时每个片段 \(i\) 都有自己的 \([L_{i}, U_{i}]\) 与 \(\alpha_{i}\)，置信度权重定义为 \(w_{i} = 1 / (U_{i} - L_{i})\)，区间越窄权重越大，直觉是分类器共识越强则不确定性越低。整曲分数为各片段区间内插值按权重加权平均。该合并属于按样本加权合并，区别于跨维度取平均的宏平均，前者解决同一首歌不同时间段可靠性不同，后者解决不同美学维度汇总报告的问题。

### 两种分布上的评测协议、平均增益与未胜出维度

评测协议需要先讲清公平性前提。两个数据集均按 8：1：1 划分为训练、验证与测试，实验保留原始量表，SongEval 按 5 分制，内部数据集按 100 分制，音频统一按 24 kHz 处理。基线为两个在 SongEval 上表现最强的模型，一是把输入特征换为 MuQ 的自监督模型，二是曾在语音挑战赛中优胜的集成学习系统。指标方向为均方误差越低越好，线性相关、斯皮尔曼等级相关与肯德尔等级相关越高越好，其中后两者更看重排序保持能力。真值为专家打分直接比较，不涉及神经代理指标替代人工听测的问题。

#### 评价设置与推理聚合方式

推理时先把每首整曲切成 10 秒片段且步移为 5 秒重叠，再把片段分数聚合成曲级分数。分层聚合对每个片段给出区间与插值系数，置信度权重 \(w_{i}\) 取为区间宽度的倒数，区间越窄表示分类器共识越强，对应片段在加权平均中占比越大。这种先定区间再回归的思路对应专家从粗到细的判断过程，训练目标是区间分类与区间内回归，推理方向是从片段到整曲的加权汇总，两者分工不同，不可混淆。

特征侧先用分离模型得到人声与伴奏音轨，再与原始混音组成 3 路并行输入，每路经 MuQ 编码与注意力加权汇总后送入 Transformer 编码器捕捉时序依赖，随后由多音轨注意力融合跨音轨互补线索。多维度共享同一特征骨干但各用独立分层聚合头，SongEval 分箱数为 2、4 与 8，内部数据集为 3、5 与 9，以适配不同量表与标注标准。优化批量大小为 32，均方误差看绝对误差大小，3 种相关系数看趋势与排序保持能力，排序指标对主观偏好相对顺序更敏感。

多音轨融合把混音作为中心查询源，混音生成查询与值，人声与伴奏提供键与值，通过缩放点积得到共享相似度矩阵，再经转置实现双向交互而不再增设查询投影。混音侧叠加两路注意力输出，人声与伴奏侧各叠加对应回传输出并保留残差连接，从而显式建模混音与单音轨之间的相互作用。这种搭配的原因在于歌曲美学不仅取决于演唱本身，还取决于编配与制作，融合后可捕捉互补的音乐线索，新增作用体现在连贯性与整体感等需要跨音轨配合的维度上。

分层聚合为每个美学维度设置粗、中、细三档分类器，把连续分数离散为不同数量的分数箱，箱越细则区间越紧。分类对数几率经归一化得到后验分布，只保留概率大于箱数倒数的候选箱，再按区间是否重叠划分为重叠集与孤立集。重叠占优时直接对重叠集上下界求平均，不占优时按集合占比加权并兼顾孤立集的最值以保守扩大区间，最后由回归器预测区间内插值系数 \(\alpha\) 以确定最终分数。区间宽度倒数同时作为推理聚合的置信度，窄区间对应低不确定性。

训练划分与优化设置同样影响可比性。数据按 8：1：1 分为训练、验证与测试，实验在原始量表上进行，不跨量表归一化后比较绝对误差。优化器为 Adam，批量大小为 32，3 层 Transformer 编码器负责时序建模，分离模型选用 MDX-Net。多维度共享特征骨干但各用独立聚合头，既保证音乐表征一致，又允许不同美学维度学习各自的区间划分与回归系数，参数量与冻结范围按模型名核对，不跨模型混用。

#### 平均排序一致性的总体差距

下表用原文逐字原句支撑的平均肯德尔等级相关呈现最强对照与本文框架的总体差距，表前说明已交代量表与指标方向，数值保留原文精度。表内仅含四个可核对数字以便对照提升幅度，这种精简呈现避免跨量纲相减，重点看排序一致性的平均变化。两种评测集合分别对应 5 分制与 100 分制，方向均为数值越高表示排序保持越好。

| 评测集合 | 最强对照平均肯德尔等级相关 ↑ | 本文框架平均肯德尔等级相关 ↑ |
| --- | --- | --- |
| SongEval 数据集 | 0.713 | 0.721 |
| 内部数据集 | 0.671 | 0.705 |

该表对应的原文报告指出，本文框架在 SongEval 上把平均肯德尔等级相关从 0.713 提升至 0.721，在内部数据集上从 0.671 提升至 0.705，同时在两个数据集上均取得平均均方误差、线性相关与斯皮尔曼相关的最优。该提升在人工创作占多数且量表更细的内部数据集上幅度更大，说明细粒度区间划分在更严格的评价标准下仍有效。需要区分的是，这是跨维度平均的最优，不是每个维度在每列都最优。

#### 分维度例外与模块分工

原文分维度结论存在明确例外，不能称为全面高于。在 SongEval 上，本文框架在音乐性、连贯性与清晰度三个维度 4 项指标均最优，在记忆度上线性相关最优且均方误差与肯德尔等级相关与最强对照持平，在自然度上四项指标略弱于语音导向的对照，原因是后者对呼吸、乐句与人声自然度更敏感。记忆度与自然度的相对弱势属于正常现象，比较时均在同一测试划分与同一指标下进行，不跨量表直接相减。

在内部数据集上，整体、演唱与旋律维度 4 项指标均最优，音质维度均方误差不是最低但三项相关系数最高，编曲维度均方误差与两项相关略弱但肯德尔等级相关最优，反映编曲判断主观不确定更大时排序一致性仍有优势。整体平均最优来自多个维度的共同贡献，其中整体与演唱维度的排序提升幅度相对更大，而编曲维度的均方误差弱势并未改变平均最优的总体格局。

指标含义需要与比较条件对应。均方误差衡量预测与真值的平均平方差异，越低表示绝对分数越准。线性相关衡量趋势一致程度，斯皮尔曼与肯德尔等级相关衡量排序保持能力，越高表示相对偏好还原越好。在音乐性与清晰度等主观判断更强的维度，排序指标的提升更能说明相对偏好被更好捕捉。自然度上语音导向对照更优，恰好说明不同对照的设计初衷不同，评价时须回到同一维度与同一指标下理解优劣，不把单项特长扩大为整体结论。

消融方面，移除任一模块都会降低两个数据集上的总体平均，完整模型在四项指标平均上最优。多音轨融合在强调整体配合的连贯性与整体维度增益明显，而在记忆度、自然度与旋律等相对孤立属性上有时持平或略好，说明增益来自跨音轨交互。分层聚合在音乐性与整体等主观不确定更强的维度提升更稳定，符合先定区间再回归的设计初衷。原文未报告方差与置信区间，也未提供失效案例试听，因此稳定性判断仅限于平均指标层面。

### 假设边界、部署缺口与复现前提

该框架隐含三个假设。其一，分离质量足够可靠，若人声与伴奏分离出现串扰，融合模块会把错误线索当作互补信息使用。其二，三档分箱数需要按量表手工设定，SongEval 用 2、4、8，内部数据集用 3、5、9，换用新量表时须重新调参。其三，片段级置信度假设窄区间等于高可靠，该假设在分类器系统性偏置时可能失效。

未验证的部署条件较多。原文只报告整曲离线打分，未披露流式分块、前瞻延迟、实时率与显存占用，也未验证噪声、电话带宽或现场录音等失配条件。10 秒切分与 5 秒跳移带来重叠计算，开销随曲长线性增长，但具体耗时未给出，因此不能直接推断线上可行性。

工程选型上，若目标是整体筛选与排序，该框架在两个分布上的平均排序指标更稳，适合做检索粗排。若目标是自然度单项优化，语音导向的基线在该维度仍有优势，不宜直接替换。复现前提是作者资源当前可用，推理代码与检查点已公开，说明文档部分完整并覆盖安装与推理，训练数据中内部数据集未公开，外部研究者只能复现 SongEval 分支。复现时应保持 24 kHz、8：1：1 划分、原始量表与阈值比较符不变，等号分支与大于分支不可合并。

区间聚合与推理加权的分工需要分开理解。训练阶段三档分类器分别学习由粗到细的分数分布并配合区间内回归系数确定落点，推理阶段则先由候选分箱的重叠关系确定区间，再按区间宽度倒数加权片段得到整曲得分，两者方向不可颠倒。当 \(|O|\) 大于 \(|I|\) 时直接平均重叠区间的上下界，当 \(|O|\) 不大于 \(|I|\) 时按占比融合孤立区间的极值，等号归入保守分支。宽度越窄置信权重 \(w_{i}\) 越大，插值系数 \(\alpha\) 始终将最终得分约束在区间内部，宽区间片段的影响随之减弱。该设计使主观分歧较大时区间自动放宽而不过度信任单一分箱，主观一致时区间收紧以提高整曲排序稳定性。融合解决跨茎表征互补，加权解决片段可靠性差异，两者不可互换。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频按 24 kHz 处理，每首整曲切分为 10 秒片段且步移为 5 秒重叠，片段分数经置信度加权平均得到曲级分数，原文未披露帧率与特征维度。
- **训练与评测数据**：SongEval 数据集 2,399 首整曲，多为人工智能生成，英文与中文，由 16 位专家按 5 分制标注 5 个维度，内部美学数据集 1,569 首整曲，多为人工创作，中文，由 4 位音乐专家按 100 分制标注 5 个维度，划分按 8：1：1 分为训练、验证与测试。
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练步数与耗时，仅说明批量大小为 32 与 3 层 Transformer 编码器等结构配置。
- **核心超参数与配置**：优化器为 Adam，学习率为 \(5 \times 10^{-4}\)，\(\epsilon\) 为 \(10^{-8}\)，\(\beta_{1}\) 为 0.9，\(\beta_{2}\) 为 0.999，SongEval 分箱数为 2、4、8，内部数据集分箱数为 3、5、9，多维度共享特征骨干但各用独立分层聚合头。
- **推理速度与部署开销**：推理对每个片段输出区间与插值系数并按区间宽度倒数加权聚合，原文未披露实时率、首包延迟与显存开销。
- **开源产物与协议状态**：作者资源当前可用，推理代码与检查点已在公开地址提供，说明文档为部分完整并覆盖安装与推理，训练脚本与完整复现细节未在所给材料中确认。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双数据集平均 MSE 与 KTAU 等四项平均指标均优于 UTMOS-based，如内部 23.7 对比 25.1 与 0.705 对比 0.671，SongEval0.266 对比 0.273 与 0.721 对比 0.713，但维度级非全面最优。

- 核心优势：直接消融分离单因素效应成立，完整模型内部 23.7 优于 w/o HiGIA 的 30.3 与 w/o MSAF 的 28.3，SongEval0.266 优于 0.293 与 0.280。

- 主要短板：维度级存在关键落后项，内部 Arrangement 平均 MSE18.9 高于 UTMOS-based 的 16.0，Audio Quality21.1 高于 20.3，SongEval Naturalness 四项略弱于 UTMOS。

- 主要短板：损失函数权重、MuQ 是否冻结、帧率 d 与 dk、总参数量硬件时长均未披露，且 wi 分母为零处理留空，复现链条存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
