---
title: "SAMOT: State-Aware Step Modulation and Optimal Transport Matching for Audio-Visual Instance Segmentation"
date: 2026-12-14
draft: false
description: "针对长视频中模态状态突变与音视频分布不一致，SAMOT 以自适应步长调制稳定长时建模，以最优传输匹配显式建立实例级对应，在 AVISeg 上取得最高 FSLA 、 HOTA 与 mAP 。"
tags: ["多模态学习", "状态空间模型", "音视频发声对象分割"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SAMOT：用状态感知步长与最优传输匹配做视听实例分割"
paper_digest_original_title: "SAMOT: State-Aware Step Modulation and Optimal Transport Matching for Audio-Visual Instance Segmentation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834906"
paper_digest_workbench_source_sha256: "8a1b75ba540036bdf42fb815d5dccd0650c8734f42e5d2bf9f5fd5dcb6ab4cf6"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834906"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.08147v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长视频中模态状态突变与音视频分布不一致，SAMOT 以自适应步长调制稳定长时建模，以最优传输匹配显式建立实例级对应，在 AVISeg 上取得最高 FSLA 、 HOTA 与 mAP 。"
paper_digest_reader_sections: [{"heading":"谁在何时发声：长视频实例分割的双重困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SAMOT 全景：双分支编码到匹配再到分层跟踪","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"ADSM：感知突变，再决定更相信当前还是历史","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"OT-MM 与分层跟踪：显式配对、收紧分布、再做长短结合","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果、消融与开销：增益来自何处，代价有多大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Kai Peng"},{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Yunzhe Shen"},{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Miao Zhang"},{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Leiye Liu"},{"affiliations":["Yale University, New Haven, United States"],"name":"Wei Ji"},{"affiliations":["Carnegie Mellon University, Pittsburgh, United States"],"name":"Jingjing Li"},{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Yongri Piao"},{"affiliations":["Dalian University of Technology, Dalian, China"],"name":"Huchuan Lu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"0bdfb979a613a13a2a4ac48e9cd790347c3762dd7d844e733b55ee9852d61349","url":"/audio-research-portal/client/papers/2026-12-14/conference-14d185ab144308993b4d0e4b/citation.bib"},"citation.json":{"sha256":"979481d83843fc4898174577864e15a5bae69a9767734479af4a5376d892d826","url":"/audio-research-portal/client/papers/2026-12-14/conference-14d185ab144308993b4d0e4b/citation.json"},"citation.ris":{"sha256":"c7edbf50617be80281727c27cf85f58461f260d115e3036cb50a1ee9b13cc82d","url":"/audio-research-portal/client/papers/2026-12-14/conference-14d185ab144308993b4d0e4b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2c4b1f3285ae791d2d237d6adad7c9024b78c4283d3ede1fb1302c00a15837f1","url":"/audio-research-portal/client/papers/2026-12-14/conference-14d185ab144308993b4d0e4b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834906"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3834906"
paper_digest_conference_doi: "10.1145/3767308.3834906"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834906"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.08147v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f7a19031ab36b9f522739296017a61a1d1f8dd401eaf03d13e0d7740636d33ff"
paper_digest_api_reader_plan_sha256: "7beb4ac76d8e25be8abff02b445a3f17b23b8865dc643642afd395a5cfcac511"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "bebd7dc1f835740756c45d5e8f5964901d901c06339a0ec092ecd72f8f4d3240"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3b5a196aaeb195a16334f9986d279bc2c03834c4f917c0f7cbcd8b4fcef1d6df"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "45218bd70480c94b7860e7853cb122c05ee6402d59f39426ad9c2fa4f7662cca"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "00ae7debb0e575c088b4c45da3fa3133e083a2b94c69dd31061a47f6175e45ba"
paper_digest_publication_view_derivation_sha256: "3fd94ca4bc229c5bbc4c08599124610b7c68429d6c6e94bfe7c7537b0a495888"
paper_digest_publication_view_article_sha256: "836995a8a2ae2857cc938f67f746de33e506f63141635b359573db85c34b5217"
---

# 📄 SAMOT：用状态感知步长与最优传输匹配做视听实例分割

> 英文题目：*SAMOT: State-Aware Step Modulation and Optimal Transport Matching for Audio-Visual Instance Segmentation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3834906`
> DOI：`10.1145/3767308.3834906`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834906) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.08147v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 10.0/10 | 可复现 6.2/10 | 工程/实践 6.5/10

固定评分档：7.5–8.4 | 文档类型：方法研究

## 👥 作者与机构

- Kai Peng：Dalian University of Technology, Dalian, China
- Yunzhe Shen：Dalian University of Technology, Dalian, China
- Miao Zhang：Dalian University of Technology, Dalian, China
- Leiye Liu：Dalian University of Technology, Dalian, China
- Wei Ji：Yale University, New Haven, United States
- Jingjing Li：Carnegie Mellon University, Pittsburgh, United States
- Yongri Piao：Dalian University of Technology, Dalian, China
- Huchuan Lu：Dalian University of Technology, Dalian, China

## 📌 核心摘要

**问题与瓶颈：** 音视频实例分割 (Audio-Visual Instance Segmentation, AVIS) 以视频序列与对应音频为输入，需同时完成发声对象的分类、像素级分割与跨帧身份跟踪，评测视频平均时长为 61.4 秒，序列更长且要求实例级建模。长序列中模态状态变化复杂，例如视觉内容稳定而发声者在不同人物间切换，或发声目标一致而可见目标大范围运动，固定步长的 Transformer 与递归 Mamba 难以兼顾稳定长程传播与快速状态响应。同时，空间信息丰富的视频查询与时频谱特性的音频查询存在结构与分布差异，隐式匹配未显式建模结构与时间对应，导致多实例场景对应模糊。

**核心思路与方法架构：** 本文保留 ResNet-50 视觉骨干、VGGish 音频编码器、Transformer 解码器与分层跟踪器的主流链路，实质增量是将固定步长改为状态感知的自适应动态步长调制 (Adaptive Dynamic Step Modulation, ADSM)，将隐式匹配改为基于最优传输的显式匹配调制 (Optimal Transport-based Matching Modulation, OT-MM)。沿单帧样本看，视频帧经 ResNet 提取多尺度特征并由像素解码器细化，音频经单声道梅尔频谱图与 VGGish 编码为特征序列，低三尺度视觉特征经交叉注意力注入音频线索得到音频条件视觉特征。ADSM 用相邻帧最大范数变化估计时间剧烈度，用余弦距离估计跨模态语义偏离，再由增量门控路由 (Delta Gating Router, DGR) 自适应加权当前视觉、当前音频与历史上下文三路偏移，所得偏移调节 Mamba 离散化步长，在稳定段保留历史，在突变段加速更新。OT-MM 以 1 减余弦相似度加相对位置先验 (Relative Positional Prior, RPP) 构建传输代价，以上一帧传输计划为时间一致先验 (Temporal Consistency Prior, TCP) 平滑对数核，经 10 次对数域 Sinkhorn 迭代求解熵正则最优传输并将音频查询投影到视频域，再以多尺度高斯核的最大均值差异 (Maximum Mean Discrepancy, MMD) 正则约束分布一致，最后由窗口为 3 的滑动局部 Mamba 精化与全序列 Mamba 建模完成跟踪。

**关键实验与核心代价：** 在 AVISeg 基准标准设置下，本文方法 FSLA 为 46.07，高于 AVISM 的 42.78。在 MS-COCO 预训练视觉骨干设置下，本文方法 FSLA 为 48.18，高于 AVISM* 的 44.42，原文报告增益为 +3.76 FSLA。在同一预训练设置下，本文方法 HOTA 为 67.27，高于 AVISM* 的 64.52，原文报告增益为 +2.75 HOTA。在同一预训练设置下，本文方法 mAP 为 47.62，高于 AVISM* 的 45.04，原文报告增益为 +2.58 mAP。复现基线消融中，完整模型 FSLA 为 48.18，高于无 ADSM 且无 OT-MM 基线的 45.56。代价方面，本文方法参数量为 64.99 M，计算量为 416.4 G FLOPs，低于 AVISM 的 66.07 M 与 425.14 G FLOPs。支撑证据为分割跟踪指标、可视化与 t-SNE 分布重叠。

**适用边界与深读导览：** 结论成立前提为离线全序列可用的长视频多实例 AVIS 场景，依赖音频与视觉共现线索，未覆盖流式因果、强噪声或单模态长期缺失下的失效模式，也未在 AVISeg 之外的基准验证泛化。在线因果变体 FSLA 为 44.97，低于离线版本的 48.18，固定局部窗口也可能随模态状态变化而非最优。深读时可重点核查 ADSM 有效步长随稳定段与突变段的高低变化是否与预测修正同步，以及 RPP 与 TCP 对实例级对应和时序一致的互补作用与计算开销的平衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/happylife-pk/SAMOT> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.pth），许可证：MIT

- 模型相关资源：<https://github.com/happylife-pk/SAMOT> — 链接可访问（HTTP 200）；含权重文件（.pth），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 谁在何时发声：长视频实例分割的双重困难

视听实例分割要求在一段视频中同时回答三个问题：每一帧中哪个目标正在发声，它属于哪一类，它的掩膜与身份标识在时间上如何延续。与只判断像素是否属于发声区域的视听语义分割不同，这里必须区分同类中的不同个体，例如同框的 2 位人中谁在说话，并在数十秒内保持身份标识不变。AVISeg 平均时长达到 61.4 秒，时间越长，发声者切换、目标进出画面与背景变化就越频繁。

要理解后文为何需要动态步长与显式匹配，可先看第一幅示意图的上下两排含义。上排展示发声状态随时间突变，下排展示音频与视频查询在分布上的错位，两者分别对应长时稳定性与跨模态对应两类困难，读图时注意红色与绿色箭头的不同含义。

[![原论文 Figure 1：Illustration of the two core challenges in AVIS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/9aa1cb50f52c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/9aa1cb50f52c/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：视听实例分割的两类核心困难示意：发声者切换与音视频分布错位（原论文 Figure 1）。*

该图上排 (a) 给出 0 秒至 3 秒的蓝色波形与 T1 、 T2 、 T3 三个时刻。画面中始终有一人与一狗，但右侧图标说明发声者在变化：T1 仅狗发声，T2 人与狗同时发声，T3 仅人发声。也就是说，视觉内容几乎稳定，听觉状态却发生了两次切换。下排 (b) 把视频分布与音频分布各画成一排方块，蓝色方块为视频查询，橙色方块为音频查询，红色双向箭头表示错位，绿色双向箭头表示命中，3 段中仅有个别位置为命中。

由此形成两个相互牵连的瓶颈。其一是固定步调难以兼顾稳定与敏感，若每一步都用同样力度的全局计算或固定更新去推进长序列，平稳段容易保持但突变段会反应迟缓，若一味放大更新则平稳段又容易漂移。其二是隐式融合难以弥合结构差异，视频查询富含空间细节，音频查询具有时频谱特性，仅靠交叉注意力或对比学习去学一个共享表示，往往把不同实例的声音混在一起，无法给出实例之间一对一的可靠对应。

### SAMOT 全景：双分支编码到匹配再到分层跟踪

SAMOT 的端到端数据流可以沿视频与音频两路来跟踪。视频路以 \(V\) 表示 \(T\) 帧输入，先经 ResNet 视觉编码器得到多尺度特征，再经像素解码器得到高分辨率特征 \(F_{v}\) 。音频路先转单声道梅尔频谱图，再经预训练 VGGish 得到序列特征 \(f_{a}\) ，其中 \(C_{a}\) 为音频特征维度。随后流程分为帧级定位与视频级跟踪，最终输出掩膜与类别。

#### 双分支输入与帧级定位

阅读整体架构图时建议按从左到右的顺序，先区分上下两条输入，再看中间何处汇合、何处分叉。特别注意图中橙色代表音频查询，蓝色代表视频查询，灰色代表可学习查询，红色与绿色箭头分别表示错位与命中，\(F_{v}\) 与 \(F_{av}\) 分别表示原始视觉特征与音频条件视觉特征。

[![原论文 Figure 2：(a) Overall architecture of the proposed framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d74d1c64ad7b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d74d1c64ad7b/figure-2.png)

*论文图 2：整体架构与三个关键部件：步长调制、传输匹配与分层时间跟踪（原论文 Figure 2）。*

该图子图 (a) 展示了完整链路。视频输入经视频编码器与像素解码器得到视频特征，音频输入经音频编码器得到音频特征。音频特征一方面向上注入视频特征形成音频条件特征，另一方面经切块嵌入与可学习查询相加后做线性扫描。音频条件特征再经 Mamba 融合与 ADSM 调制得到融合特征，与音频查询一起进入 Transformer 解码器，得到视频查询 \(q_{v}\) 与音频查询 \(q_{a}\) 。其中 \(N_{a}\) 为音频查询数，\(N_{v}\) 为帧查询数，两者均为整数计数。

#### 从匹配到跟踪的汇合点

子图 (b) 、 (c) 、 (d) 分别放大三个关键动作。(b) 用当前帧与上一帧历史比较得到时间变化分与跨模态差异分，再经门控合成步长偏移。(c) 用结构先验与时间先验约束传输代价，在对数域求解传输计划并用分布正则收紧残差。(d) 先做基于窗口的局部 Mamba 融合，再做基于窗口的全局 Mamba 融合，兼顾短时一致与长时依赖。未披露的是各尺度上的通道数与空间分辨率，原文仅给出符号形式 \(T \times C \times H_{i} \times W_{i}\) ，没有给出每层数值。

### ADSM：感知突变，再决定更相信当前还是历史

自适应动态步长调制的目标是在 Mamba 长序列建模中兼顾稳定保持与快速响应。平稳片段需要更多沿用历史状态以维持身份连续，突变片段则需要更快写入当前音视频证据以跟上发声切换。原文先把音频特征通过交叉注意力融入低三层视觉特征，视觉编码器输出的多尺度特征经像素解码器提炼后参与融合，融合强度由可学习标量 \(\alpha\) 控制且原文取值为 0.2，逐元素相乘记为 \(\odot\)。得到的音频条件视觉表示可视为听过声音后的画面特征，而原始视觉表示只保留画面信息，两者是否一致直接反映当前是否存在跨模态冲突。低三层参与调制而最高层保留用于构造音频查询的分工，使状态感知集中在空间细节丰富的尺度上。

#### 突变感知与差异度量的分工

时间变化分量 \(s_{modality}\) 负责回答时间上是否发生突变。它比较相邻两步音频条件特征与原始特征的变化幅度，分子取两类差的最大范数中的较大者，分母用当前幅值的最大范数归一化。最大范数只抓住最突出的一处变化，避免平均操作抹平局部但关键的切换。当发声对象更替或音视频组合突然改变时，该分量明显抬升并提示进入状态切换，平稳长片段中则维持低位并倾向于延续历史状态。原文用最大范数而不用平均型范数，正是为了让突发但局部的更替仍能触发步长上调。

跨模态差异分量 \(s_{diff}\) 负责回答当前证据内部是否矛盾。它用余弦距离衡量同一时刻音频条件表示与原始视觉表示的方向偏离，对整体幅度变化不敏感而对语义方向变化敏感。即使相邻帧时间差不大，只要音频提示与画面内容指向不同对象，该分量也会增大。前者刻画相邻时刻的突变程度，后者刻画同一时刻的语义一致程度，两者共同判断当前片段适合稳定延续还是需要快速调整。余弦形式使亮度或音量整体起伏不易误触冲突判断，只有指向性偏离才会推高该分量。

#### 门控融合与步长调制的执行过程

仅感知变化尚不足以决定更新方式，还需按状态分配对不同证据的信任。增量门控路由把调制影响拆为 3 路，\(\delta_{v}\) 来自当前音频条件视觉线索，\(\delta_{a}\) 来自当前音频线索，\(\delta_{h}\) 来自上一时刻两类线索之和。3 路均经双曲正切压缩以限制单路过大偏移，避免某一时刻的噪声主导状态更新。路由权重 \(\lambda_{v}\)、\(\lambda_{a}\) 与 \(\lambda_{h}\) 由两个状态指示量经多层感知机与归一化得到，三者之和为 1。变化剧烈或冲突较大时权重偏向当前两路，变化平滑且冲突较小时权重偏向历史路。

加权求和得到偏移 \(d\)，再与固定步长 \(\Delta_{0}\) 相加得到有效步长 \(\Delta\)，该步长直接进入选择性状态空间的离散化环节并控制历史记忆与当前输入的相对占比。有效步长升高意味着更快写入新输入，处于低位则意味着保留更多历史。这一过程的时间方向是因果的，每一步只用当前帧与前一帧历史而不依赖未来帧，因此与流式推理的约束相容。原文未披露 \(\Delta_{0}\) 的具体数值，故此处只讲清变量类型与结果去向而不按数值手算一步。调制后的音频条件特征与音频查询共同进入后续解码与匹配，突变感知越准则下游跟踪越不容易漂移。

当两个指示量同时处于高位时，路由更信任当前音视频证据并推高有效步长，使隐藏状态快速覆盖旧身份。当两者同时处于低位时，路由更信任历史上下文并压低有效步长，使长程传播保持平滑。这种分工把何时切换与信任哪路证据解耦，前者由感知分支回答，后者由门控路由回答，下游解码因此能在突变处及时跟进而在平稳处减少漂移。

### OT-MM 与分层跟踪：显式配对、收紧分布、再做长短结合

OT-MM 把实例级匹配看作最优传输问题。记 \(t\) 时刻音频嵌入为 \(q_{a}^{t}\) ，形状为 \(N_{a} \times C\) ，视频嵌入为 \(q_{v}^{t}\) ，形状为 \(N_{v} \times C\) ，目标是求软传输计划 \(M_{t}\) ，形状为 \(N_{a} \times N_{v}\) ，每一行表示一段声音被分配到各个视觉实例上的权重。代价矩阵由语义不相似度与相对位置先验组成，其中 \(\beta\) 取 0.1 ，该先验鼓励序列位置相近的查询相互匹配，避免显著声音被错配到无关背景上。

#### 传输代价与时间先验

为同时利用时间连续性，方法把上一时刻传输计划作为动量先验。记熵正则系数 \(\epsilon\) 为 0.01 ，动量 \(\gamma\) 为 0.1 ，极小常数 \(\eta\) 为 1e-8 ，对数核在 \(t \gt  1\) 时融合当前代价与上一时刻计划，在 \(t = 1\) 时只用当前代价。随后在对数域用对数求和指数算子做 Sinkhorn 迭代，共 \(L = 10\) 步，避免数值下溢并保持梯度连通。收敛后由对偶变量映射回概率单纯形得到 \(M_{t}\) ，再经转置相乘得到匹配后音频表示，即把声音投影到视频实例域。

理解分布正则的效果可对照匹配前后的散点变化。左子图蓝色点为视频、橙色点为匹配前音频，右子图蓝色点仍为视频、粉色点为匹配后音频，曲线为核密度估计轮廓。导读时注意左右两子图的颜色定义发生了变化，不能把橙色与粉色混为同一阶段。

[![原论文 Figure 5：Visualization of cross-modal feature distributions before and after OT-MM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d4c9f7bd096b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d4c9f7bd096b/figure-4.png)

> **图片来源：** 原论文 PDF 第 7 页，本文讨论 Figure 5（完整原页；图注未完整抽取，以原页为准）。

*论文图 4：匹配前后跨模态特征分布变化：从分离到重叠（原论文 Figure 5）。*

该图左子图显示匹配前两类点云明显分离，橙色音频点在左侧形成独立聚集，蓝色视频点在中下与右上聚集，橙色与蓝色轮廓线交叠较少，说明结构与分布差异较大。右子图显示匹配后粉色音频点大量落入蓝色视频点聚集区，上下两片点云均出现交织，粉色与蓝色轮廓线走向趋于一致，重叠明显增强。这支持原文的解释：传输匹配先建立软的实例级对应，分布正则再收紧残差，而不是简单把异构特征直接相加。

#### 分布正则与滑动窗口跟踪

训练时还附加最大均值差异损失 \(L_{MMD}\) ，用多尺度高斯核集合 \(S = \{0.1, 1.0, 10.0\}\) 在再生核空间中收紧整体分布残差。分层时间跟踪器负责把匹配结果变为稳定轨迹，先取窗口大小 \(w = 3\) 、步长为 1 的滑动窗口，对每段内的视频查询与匹配后音频查询做双向扫描，再经轻量融合与门控平均做局部精修。局部精修后，再用 Mamba 在全序列上建模，补充运动、声源连续性与长时依赖。训练目标遵循 AVISM 并附加该分布损失，所有损失权重均为 1.0 。

### 主结果、消融与开销：增益来自何处，代价有多大

评测协议需要先讲清公平性前提。所有方法统一输入分辨率与 ResNet-50 视觉主干，音频编码器为 AudioSet 预训练 VGGish ，训练步数为 50,000 、批大小为 1 。比较对象包括视频实例分割方法、视听分割方法与 AVIS 基线 AVISM ，指标方向均为越高越好。需要区分的是，表 1 中的官方 AVISM 结果与后文消融中的复现框架基线并非同一数值，后者已加入分层时间跟踪器但未加入 ADSM 与 OT-MM 。

#### 公平性前提与主表增益

标准设置下 Ours 的 FSLA 为 46.07 ，HOTA 为 62.58 ，mAP 为 42.85 ，超过 AVISM 的 42.78 、 61.73 、 40.57 ，也超过 ACVIS 的 42.87 、 62.09 、 42.14 。MS-COCO 预训练设置下 Ours 星号版本的 FSLA 为 48.18 ，HOTA 为 67.27 ，mAP 为 47.62 ，超过 ACVIS 星号版本的 46.48 、 65.12 、 46.68 。摘要中 3.76 、 2.75 与 2.58 的提升即指该预训练设置下相对次优结果的增量。细分子项上，Ours 星号版本的 FSLAn 为 36.73 ，FSLAs 为 32.87 ，FSLAm 为 60.68 ，但 FSLAs 低于 ACVIS 星号版本的 34.45 ，是一个未胜出的例外。

#### 消融隔离与窗口权衡

消融进一步隔离因素。复现基线为 FSLA 45.56 、 HOTA 65.53 、 mAP 46.49 ，仅加 ADSM 后为 47.29 、 65.99 、 47.05 ，仅加 OT-MM 后为 46.64 、 66.53 、 46.99 ，两者同加后为 48.18 、 67.27 、 47.62 。可见 ADSM 对 FSLA 提升更明显，OT-MM 对 HOTA 与 mAP 的改善更稳定，两者联合最好，说明时间调制与显式匹配互补。与标准 Mamba 、 SS2D 、 OT-LA 与普通 Sinkhorn 的组合相比，ADSM 与 OT-MM 组合仍为最高，其余组合最高仅为 46.75 、 66.52 、 45.33 。

讨论代价时需同时看精度与开销。原文报告 Ours 参数量为 64.99 M ，计算量为 416.4 GFLOPs ，去掉 OT-MM 后为 63.67 M 与 414.21 GFLOPs ，去掉 ADSM 后为 60.25 M 与 401.35 GFLOPs ，AVISM 为 66.07 M 与 425.14 GFLOPs ，ACVIS 为 138.21 M 与 410.75 GFLOPs 。可见两个模块带来的参数与计算增量有限，而 ACVIS 参数量远高但 FSLA 反而最低。下图进一步展示窗口大小的权衡，横轴为窗口大小 1 至 5 ，读数时注意 3 条折线与两组柱子量纲不同。

[![原论文 Figure 8：Effect of window size on performance and efficiency in the hierarchical temporal tracker.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d74d1c64ad7b/figure-8.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d74d1c64ad7b/figure-8.png)

*论文图 8：分层跟踪中窗口大小对精度与开销的影响，窗口 3 为折中选择（原论文 Figure 8）。*

该图 3 条折线在窗口 3 处同时达到峰值：HOTA 为 67.27 ，FSLA 为 48.18 ，mAP 为 47.62 。窗口为 1 时对应 66.35 、 46.2 、 46.8 ，窗口为 5 时对应 67.01 、 47.31 、 46.91 ，均低于窗口 3 。开销方面，GFLOPs 从窗口 1 的 399.2 经 407.8 升至窗口 3 的 416.4 ，再升至窗口 5 的 432.7 ，单调增加，FPS 从窗口 1 的 48.55 经 47.59 降至窗口 3 的 46.6 ，再降至窗口 5 的 44.81 ，单调下降。因此窗口 3 是精度最高且开销居中的折中选择，而非开销最小的选择。在线与离线对比中，离线 FSLA 为 48.18 、 HOTA 为 67.27 ，在线对应为 44.97 与 64.34 ，差距分别为 3.21 与 2.93 。

### 假设边界、未验证条件与复现前提

总体结论建立在离线假设之上。训练与主评测均可使用未来帧，分层跟踪中的全序列 Mamba 建模与跨时刻传输平滑都利用了完整上下文。这种设定有利于平均时长为 61.4 秒的长视频中的身份连续与全局一致，但与流式部署的因果约束并不相同，因此离线精度不能直接视为在线精度。理解后续差距与窗口选择时，需要先固定这一前提再讨论单因素变化。训练目标遵循已有音视频实例分割目标并附加分布差异正则项，且原文给出各项损失权重均为 1.0，这属于优化方向的设定，不等同于推理时能否看到未来帧，评价在线差距时不应把目标权重与因果约束混为一谈。

#### 在线变体的差距与因果边界

按原文在线与离线对照，在同一划分与同一指标下，本文方法离线版本在帧级发声定位精度上为 48.18，在线版本为 44.97，两者相差 3.21。在高阶跟踪精度上离线版本为 67.27，在线版本为 64.34，两者相差 2.93。在平均精度上离线版本为 47.62，在线版本为 45.64，两者相差 1.98。三项指标同步下降说明去掉未来依赖后定位、关联与分割均受影响，其中定位与关联下降更为明显。

差距主要来自两处未来信息的缺失。一是全序列建模被因果推理替代后，模型无法再用后文修正当前身份，二是跨时刻传输先验只能单向累积而无法双向平滑。在平稳片段中影响相对较小，在发声对象频繁切换的片段中影响会被放大。这也说明状态感知的步长控制与显式匹配在因果条件下仍有价值，但记忆传播与增量匹配需要重新设计才能收窄差距。

评测条件方面，数据集为首个音视频实例分割基准，报告的三个主指标分别反映定位、关联与分割能力。定位精度对发声切换敏感，关联精度对长程身份保持敏感，平均精度对掩膜质量敏感。在线缺失未来信息时三者同时受损，符合长视频多实例场景的预期，也提示单看合并均值会掩盖不同切换频率片段的差异，必要时应分段核对例外。

#### 固定窗口与多实例标注的适用范围

当前分层跟踪采用固定局部窗口，\(w = 3\) 在现有实验中取得定位精度、关联质量、分割精度与计算开销之间的较好平衡。局部阶段以步幅为 1 的滑动窗口保留短时一致性，窗口内先双向扫描再经轻量融合层做跨模态交互与局部精炼，全序列阶段再用 Mamba 建模长程依赖。快速切换片段可能更适合更短窗口以减少拖尾，平滑片段可能受益于更长窗口以增强连续性。原文未给出按模态状态自适应调整窗口的完整方案，因此不能把离线最优窗口直接视为流式最优，后续若走向可变窗口需要重新验证稳定性与开销。

还需区分匹配与融合的不同作用。基于最优传输的匹配负责在实例层面建立音频查询与视觉查询的软对应并用分布正则收紧残余差异，属于对应关系的检索过程。分层跟踪负责在滑动窗口与全序列上融合两类查询并输出掩膜与身份，属于特征层面的融合过程。在线化时前者需要改为增量式累积而后者需要改为因果式传播，两处改动的影响不应混为一谈。

定性对比需按类别加实例编号来读。图注中 person[1]、person[0]、airplane[0]、tuba[0,1,2]、piano[0] 与 violin[1] 的含义是类别加实例序号，方括号内数字为同一类别下的不同个体序号，标注的是当前时刻正在发声的实例。例如 person[1] 表示第二位人正在发声，tuba[0,1,2] 表示三支大号同时发声，piano[0] 与 violin[1] 的组合表示钢琴与小提琴的不同实例同时发声。解读时应说明谁在何时发声，而不把合并趋势误作逐组结论。

从复现条件看，作者代码当前可用，作者模型当前可用，说明文档覆盖安装、推理与微调，但能否直接运行仍取决于本地环境与权重下载是否完整，本轮未验证一键运行。视觉与音频主干、查询协议与 Mamba 变体均有明确来源，像素解码器细节与解码器层数等未披露内容不作猜补。所给材料未见附录，补充推导与消融细节只能以正文已披露部分为准。后续可探索因果记忆传播、增量匹配与按状态选择窗口，以兼顾精度与效率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入音频转为单声道梅尔频谱图后由 VGGish 编码为序列特征，原文未披露采样率、帧长、帧移、码率与通道细节
- **训练与评测数据**：评测在 AVISeg 上进行，视频平均时长为 61.4 秒，指标为 mAP 、 HOTA 与 FSLA 并含 FSLAn 、 FSLAs 与 FSLAm 子项，所有方法统一 ResNet-50 主干与相同输入分辨率，训练遵循 Mask2Former 与 VITA 查询协议
- **算力与训练耗时**：在 NVIDIA RTX 4090 GPU 上训练 50,000 步，批大小为 1，采用 AdamW 与阶梯学习率策略
- **核心超参数与配置**：超参为 α 为 0.2、β 为 0.1、ε 为 0.01、γ 为 0.1、Sinkhorn 迭代 L 为 10、η 为 1e-8，局部窗口 w 为 3、步长为 1，全部损失权重为 1.0，其余 Mamba 设置遵循 VMamba
- **推理速度与部署开销**：原文报告 Ours 参数量为 64.99 M，计算量为 416.4 GFLOPs，窗口为 3 时速度为 46.6 FPS，去掉 OT-MM 后为 63.67 M 与 414.21 GFLOPs，去掉 ADSM 后为 60.25 M 与 401.35 GFLOPs，ACVIS 为 138.21 M 与 410.75 GFLOPs
- **开源产物与协议状态**：作者给出代码链接 <https://github.com/happylife-pk/SAMOT> 与模型链接并当前可用，说明文档覆盖安装、推理与微调，复现仍需自备环境与权重下载
- **附录与补充材料要点**：所给材料未见完整附录正文，正文提及补充材料含对数域交替更新推导、固定带宽消融以及数据集与评价细节

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 AVISeg 标准与 MS-COCO 预训练设置下 Ours 的 FSLA46.07/48.18、HOTA62.58/67.27、mAP42.85/47.62 均超越同设置 AVISM 基线且参数量 FLOPs 更低。

- 核心优势：复现基线上的直接消融显示仅 ADSM 的 FSLA 由 45.56 升至 47.29、仅 OT-MM 的 HOTA 由 65.53 升至 66.53，双模块结合达 48.18/67.27/47.62 最优。

- 主要短板：MS-COCO 预训练 FSLAs 子组 Ours*为 32.87 低于 ACVIS*的 34.45，且全部验证仅限 AVISeg 单一基准，主文无统计不确定性与固定带宽对照。

- 主要短板：学习率初值、数据划分规模、骨干冻结范围、可训练参数口径与训练硬件时长等关键复现配置在正文均未披露。

- 主要短板：离线框架依赖未来帧而在线因果变体 FSLA 由 48.18 降至 44.97，固定窗口 w=3 非最优且无 RTF 延迟与硬件规格的部署实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
