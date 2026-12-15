---
title: "Local Multimodal Music Alignment from Global Supervision"
date: 2026-12-14
draft: false
description: "只有段级配对时标准对比学习难获帧级对应，融合辛克霍恩软对齐的先融合再汇聚相似度让局部对应从全局监督中涌现并保持检索能力，代价是训练耗时明显增加。"
tags: ["对比学习", "多模态学习", "音乐检索", "乐谱对齐"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "仅用整段配对学会谱面位置与演奏时刻的帧级对应"
paper_digest_original_title: "Local Multimodal Music Alignment from Global Supervision"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-444"
paper_digest_workbench_source_sha256: "25dbd811e6c52564389452a04e40dc6c53f1110302a6dca6e47332a1ea23ff08"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_444.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1th0R-3wdGgUZAZaeihUP4w16xhkgbniM&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "乐谱对齐"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "只有段级配对时标准对比学习难获帧级对应，融合辛克霍恩软对齐的先融合再汇聚相似度让局部对应从全局监督中涌现并保持检索能力，代价是训练耗时明显增加。"
paper_digest_reader_sections: [{"heading":"只有整段配对时谱面位置与演奏时刻为何难以对应","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先汇聚再比较与先融合再汇聚的两条流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"帧级余弦矩阵、双向归一与加权汇聚的局部相似度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨模态检索保持与帧级对齐跃升的评测证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"混合权重、批次难度与相似度形式的三组对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、额外开销与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Carnegie Mellon University"],"name":"Irmak Bukey"},{"affiliations":["University of California San Diego"],"name":"Zachary Novack"},{"affiliations":["Neutune"],"name":"Jongmin Jung"},{"affiliations":["Sogang University"],"name":"Dasaem Jeong"},{"affiliations":["Carnegie Mellon University"],"name":"Chris Donahue"}]
paper_digest_abstract_sha256: "1d8177d0e1fc3737bc88e16a24b76a3cc1e4c6b0ff1dcd4c97df4aa41a567fcb"
paper_digest_sidecars: {"citation.bib":{"sha256":"cac05c653bfd8f38381be8d58c993c6b2d022d125a556d29ad6c11ae90c75b00","url":"/audio-research-portal/client/papers/2026-12-14/conference-ffc85733a0c71e8530c3a728/citation.bib"},"citation.json":{"sha256":"243ff4206e11b12f8d8b416cd0ee03cef912d6a713e4ecf336ca110b9664afd7","url":"/audio-research-portal/client/papers/2026-12-14/conference-ffc85733a0c71e8530c3a728/citation.json"},"citation.ris":{"sha256":"8ebf18e157b9c26cdc54448d87ab2ed21e6d9152fdb29205e095ce0448d47327","url":"/audio-research-portal/client/papers/2026-12-14/conference-ffc85733a0c71e8530c3a728/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"92f3a3dc86fa9e6dbe5f21d4618b12b166d0d32859e195f8e327c3b0fb7e26a7","url":"/audio-research-portal/client/papers/2026-12-14/conference-ffc85733a0c71e8530c3a728/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-444"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_444.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1th0R-3wdGgUZAZaeihUP4w16xhkgbniM&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ef2da9e37c6bb9d4d39dffdbb6e8fd5c8ea1af34b95092f9d7ac8a27c170c293"
paper_digest_api_reader_plan_sha256: "bbeb1ecd3cb68b9c5f826506e272636c3a5af90f22061920ff9b127f9f30f53f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8ee6b3caf6abe700a828d3bea558fc434fca06afbb2fb8135ba2fd3ea9cabf5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "af6871b1c8e0131fb72d0cd88ef77cd1d6a99e907a22e4477eaf9cf39d1a566c"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1eec8c3795a4c3d7962d7d28ceda6e264782e404320ef439d8fad3c6fdfad40e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"},{"facet":"task","id":"task.score-alignment","label":"乐谱对齐"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 仅用整段配对学会谱面位置与演奏时刻的帧级对应

> 英文题目：*Local Multimodal Music Alignment from Global Supervision*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-444`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_444.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1th0R-3wdGgUZAZaeihUP4w16xhkgbniM&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Irmak Bukey：Carnegie Mellon University
- Zachary Novack：University of California San Diego
- Jongmin Jung：Neutune
- Dasaem Jeong：Sogang University
- Chris Donahue：Carnegie Mellon University

## 📌 核心摘要

**问题与瓶颈：** 本文处理演奏音频到乐谱图像的跨模态对齐，输入为约 20 秒的演奏音频片段与 224 × 224 像素的乐谱图像，输出包含片段级全局配对与帧级局部对应，即每个音频时间帧对应哪个图像块。全局监督易得，IMSLP 可提供乐曲级配对，YTSV 可提供数小节级配对，而局部监督需专家逐音符标注，难以规模化。主流对比学习采用先池化后融合，局部特征被压缩为单一全局向量后才算余弦相似，导致帧级结构丢失，在帧级对齐上仅得 16% 的 Top-1 准确率。序列到序列翻译虽能给出注意力对齐，但检索需 |Q| × |R| 次前向，失去对比学习 |Q| + |R| 次的效率。

**核心思路与方法架构：** 与最接近的全局对比基线相比，本文保留 InfoNCE 对比目标与预训练编码器，仅把相似度从池化后单点积改为先融合后池化的 Sinkhorn 加权和，并以混合损失兼顾全局与局部。以一条 20 秒片段为例，乐谱图像切分为 N 个图像块，方形像素组如 7 × 7，音频被切为 2 段 10 秒分别编码后拼接为 256 个音频帧，示例帧长如 78.1 ms，两种局部特征经各自线性层映射到共享 d 维空间后逐对算余弦相似得到 N × M 矩阵 Fij。训练时对 Fij 做 K 轮行列交替 Softmax 的 Sinkhorn 迭代得到双随机软对齐矩阵 Aij，再以对应位置加权求和得到局部相似 SLij，全局分支仍用池化向量余弦 SGij，两者以 L = αLL + (1 − α)LG 联合训练，其中 α ∈ [0, 1]，实验取 0、0.5、1 三档。编码器由预训练 CLIP ViT 与 LAION-CLAP HTSAT 初始化后微调，投影层细节与冻结范围原文未说明，推理为离线整段比对，直接用投影后帧特征余弦取最大做对齐，不再运行 Sinkhorn，从而保留 |Q| + |R| 次编码效率。

**关键实验与核心代价：** 在 MSMD 帧级对齐上，同为 Same Piece + Positive Mutations 批策略时，FuSiLi 混合模型 Top-1 准确率为 0.30，高于同批全局基线的 0.16，而引言报告的平均 MRR 为 FuSiLi 43.5%，略低于基线的 43.8%，原文未说明平均权重与覆盖数据集明细，此处仅转述。在全曲 Point-and-Retrieve 上，引言报告 I2A 为 13.91% 对 1.33%，A2I 为 14% 对 5%，表 1 同配置四舍五入为 0.14 对 0.01 与 0.14 对 0.05，属精度差异而非矛盾。消融显示同批同混合权重下把 FuSiLi 换为全和余弦相似后局部 Top-1 从 0.30 降为 0.02，同时 YTSV 检索崩溃，证明 Sinkhorn 加权不可或缺。代价方面，FuSiLi 每轮训练为 3.44 GPU 小时，高于基线的 0.91 GPU 小时，约 3.8 倍开销仅发生在训练，推理去 Sinkhorn 后由 37 ms 降为 5 ms，硬件型号原文未说明。

**适用边界与深读导览：** 结论依赖合成训练与评测，训练用 PDMX 约 40K 首的 8 小节重叠片段渲染，局部评测用 MSMD 的 423 首 5337 个乐谱体系映射，域外仅验 YTSV 弦乐四重奏 542 个片段，且超 20 秒片段被丢弃，A2I 判定允许垂直方向 ±1 块容差。未覆盖长曲整首直接训练、强表情自由速度真人录音的大规模检索、在线实时跟谱与符号 MIDI 输入场景，论文提供的示例页可对照 FuSiLi 与基线在谱面热点上的差异，但不宜据此推断听感优劣。值得深读的是同一批策略下 Sinkhorn 与求和余弦的反差、α = 0、0.5、1 三档对检索与对齐的权衡，以及同曲 hard 负例为何提升局部却在随机批下受数据多样性下降拖累。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/irmakbky/fusili> — 链接可访问（HTTP 200）

- 论文所列链接：<https://irmakbky.github.io/fusili/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只有整段配对时谱面位置与演奏时刻为何难以对应

音乐理解常常需要回答某一时刻的演奏对应谱面上哪一处，例如演奏音频中的时间如何映射到谱面图像中的像素位置。理想监督包含两层，一是全局监督，指明哪段音频与哪张谱面属于同一首作品，二是局部对齐，指明音频时间与图像像素之间的映射关系。全局配对易于规模化收集，公共谱库可提供整曲级配对，视频谱面数据集可提供数小节级配对。局部对齐则需专家逐音符标注，成本极高，难以规模化。核心问题因此是能否仅用全局监督学到跨模态的局部对应。

主流做法是用对比学习利用全局配对，图像与音频各自经单模态编码器提取局部特征，再汇聚为单一全局向量，两个全局向量做一次点积得到相似度。这种先汇聚再比较的做法把不同小节与声部的信息平均掉，丢失了帧级对应的显式能力。另一类序列到序列翻译做法可显现局部对应，但检索时需要对查询集与候选集的所有组合各做一次前向，计算量为 \(|Q| \times |R|\) 次，远高于对比模型的 \(|Q| + |R|\) 次，在真实检索中难以使用。

本文界定输入为谱面图像段与演奏音频段，输出分为两类，一是段级跨模态检索排序，二是帧级对应，即每个音频帧对应哪一个图像块。全文把图像块与音频帧统称为帧，块指方形像素组，例如 7 × 7，帧指短时音频段，例如 78.1 ms。目标是在只有段级配对标签时让帧级对应自然涌现，同时保留全局检索能力。训练时以双向目标同时考虑图像查音频与音频查图像 2 个方向，推理时检索也分 2 个方向分别排名，两者不可混为一谈。

#### 谱面结构与单调假设的冲突

统计瓶颈在于谱面结构不遵循时间单调，谱系换行与纵向多声部使图像块的空间顺序无法排成单一时间轴，单调序列对齐假设在此失效。全局向量把同时发声的不同声部与先后出现的不同乐句压缩为一点，难以区分细粒度差异。可微分单调对齐代价隐含时间单调，而辛克霍恩迭代不作该假设。双随机约束要求每行每列之和均为 1，使相似度在图像与音频两端同时分布，学到更灵活的帧级对应。

#### 先融合再汇聚与混合目标的分工

需要一种归纳偏置，在保持嵌入检索效率的同时，让相似度函数先在帧级比较再汇聚。方法先把局部图像与音频特征经各自线性层投影到共享的 \(d\) 维空间，保留空间与时间结构，再计算帧级余弦矩阵 \(Fij\)。以温度系数控制锐度并做多次行列归一化，得到软对齐矩阵 \(Aij\)，两者逐元相乘求和得到局部相似度 \(SLij\)。训练目标为 \(L = \alpha LL + (1 - \alpha) LG\)，兼顾局部涌现与全局检索，推理时局部对齐仍可用直接余弦，无需迭代。

### 先汇聚再比较与先融合再汇聚的两条流程总览

方法总体保留对比学习外壳并替换相似度内核，微调预训练的 CLIP ViT 图像编码器与 LAION-CLAP HTSAT 音频编码器，信号规格以合成渲染为准。每个训练段渲染为 224 × 224 图像并合成 20 秒音频，音频编码器原生接受 10 秒输入，因此每段拆为两个 10 秒段分别编码再拼接。实质增量不在编码器骨干，而在相似度计算从先汇聚再比较改为先融合再汇聚，使帧级信息在进入标量分数前已被软对齐加权。

为看清两种范式的差异，请对照下图左右两路的数据走向，重点观察逐帧嵌入在何处消失或保留，批次相似度矩阵由哪种嵌入算出，以及软对齐矩阵在右路中插入的位置与回指方向。

[![原论文 Figure 1：Pipeline of Standard contrastive learning vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92c3224a96ff/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92c3224a96ff/figure-1.png)

*论文图 1：标准先汇聚再比较与融合辛克霍恩先比较再汇聚的两条流程对照（原论文 Figure 1）。*

左路标准做法中，音频分支输出逐帧特征后经朴素汇聚得到单一向量，图像分支同样汇聚为单一向量，两者点积构成批次相似度矩阵，驱动全局损失。右路先保留两端逐帧嵌入，计算每对样本的帧级余弦矩阵，再经辛克霍恩迭代得到软对齐矩阵，两矩阵逐元相乘求和后才形成批次相似度矩阵，驱动局部损失。图中绿色虚线回指表示训练梯度穿过迭代过程，使对齐结构编码进初始局部嵌入。

推理与训练不对称是关键设计，训练时需要迭代归一化，推理时不需要。全局检索按全局余弦或逐帧余弦求和排名，局部对齐直接用投影后帧级嵌入算余弦并取最大索引。直接余弦推理使单次耗时从 37 ms 降至 5 ms，大幅降低开销。温度与共享维度等超参原文未披露具体数值，此处不补数值，仅说明其控制分布锐度的作用。

### 帧级余弦矩阵、双向归一与加权汇聚的局部相似度

取一个 20 秒训练段为贯穿例子，说明端到端张量流向。谱面 224 × 224 图像经图像编码器得到图像特征矩阵 \(X_{i}\)，其行数为图像块数 \(N\)，列数为图像特征维。20 秒音频拆为两个 10 秒段经音频编码器分别编码再拼接，得到音频特征矩阵 \(Y_{i}\)，其行数为音频帧数 \(M\)，原文给出每片段共 256 个音频帧。两路特征经各自线性投影到共享维度 \(d\)，保持空间与时间结构，得到可比的逐帧向量。共享维度与块总数原文未披露具体数值。

#### 先汇聚再融合、先融合再汇聚的分工

常规对照做法遵循先汇聚再融合。图像块经平均汇聚或类别标记汇聚为单一向量，音频帧经平均汇聚或标记语义映射汇聚为单一向量，再经各自投影进入共享空间。图像侧第 \(i\) 个样本与音频侧第 \(j\) 个样本的全局相似度为两全局向量的余弦，取值在负 1 到 1 之间。该分数只反映整段是否对应同一乐曲，帧与块之间的细粒度对应在汇聚时已被抹去。全局对比损失即以该全局分数矩阵代入双向对比目标。

按原文算一步，对第 \(i\) 个图像与第 \(j\) 个音频，先取第 \(n\) 个图像向量 \(x_{i,n}\) 与第 \(m\) 个音频向量 \(y_{j,m}\) 算余弦，得到帧级矩阵 \(F_{ij}\) 中的一个元。批量相似度矩阵描述样本之间关系，帧级矩阵描述块与帧之间关系，两者维度与含义不同，不可混用。该矩阵经指数除以锐度参数初始化，再交替做行方向与列方向归一化共 \(K\) 次，得到软对齐矩阵 \(A_{ij}\)。软对齐矩阵为非负双随机矩阵，每行每列之和均为 1。最后将对齐矩阵与相似度矩阵逐元相乘再全部求和，得到标量局部相似度，进入批量目标的分母归一化，梯度回传更新投影层与编码器。

直觉上，帧级余弦是观测到的语义相似度，取值在负 1 到 1 之间，软对齐是分配到的对应概率，取值为正。局部相似度高当且仅当高余弦处也获得高对齐概率，避免对所有帧对平均对待。交替双向归一与单向注意力不同，强制相似度同时在图像与音频两端分散，落实一对一对应的互约束。锐度参数控制对齐的集中程度，迭代次数控制约束强度，批量温度控制对比分布的锐度。

#### 训练目标、推理方向与单调假设的边界

训练目标为全局损失与局部损失的加权和，权重为 \(\alpha\)。当 \(\alpha = 0\) 时只用全局损失，当 \(\alpha = 1\) 时只用局部损失，当 \(0 \lt  \alpha \lt  1\) 时两者共同作用。训练时双向目标分别以图像为查询对所有音频归一化，再以音频为查询对所有图像归一化，最后平均两者。检索与融合不可混淆，检索指全局向量点积的段级排序，融合指帧级矩阵经软对齐加权后再汇聚为标量。单调对齐在此不适用，辛克霍恩不假设单调，更适合谱面换行与纵向结构。

推理方向与训练目标需要分开理解。全局检索在含全局目标时按全局余弦排序，只用局部目标时按帧级余弦全部求和排序。局部对应在推理时不需要迭代，直接用投影后帧级向量算余弦即可，原文给出耗时从 37 ms 降至 5 ms。作者把这种现象归因于训练时对迭代过程求导，使对应结构被编码进初始局部向量。谱面块不服从时间单调，换行与纵向排布打乱了从左到右的顺序，因此不采用假设单调的可微时间规整，而采用不假设顺序的辛克霍恩加权。

### 跨模态检索保持与帧级对齐跃升的评测证据

评测分三类任务与三组数据。训练用合成渲染的全局配对，无需人工标注，局部评测用合成数据集提供的音符级真实对齐，将每个音符起止区间映射到音频帧并将像素位置映射到图像块索引。全局检索在域内合成集与域外真实扫描集上分图像到音频与音频到图像 2 个方向报告召回率（R@1）与平均倒数排名（MRR）。局部对齐在匹配对上算帧级余弦矩阵，每音频帧取余弦最大块为预测并算首位准确率，同时报告困惑度（PPL）。点按检索面向整曲，对每个查询在全曲所有块或帧中找首位匹配，音频到图像方向在垂直方向容忍 \(\pm 1\) 个图像块。

#### 帧级相似度可视化的阅读顺序

下图用同一乐段对照真实对应与两种模型的帧级相似度，左侧为谱面块着色，右侧为相似度矩阵。阅读时先看顶部真实分布的稀疏位置，再比较中间与底部两行的集中程度，重点观察黄色高亮小节与绿框时段在矩阵中的落点差异。

[![原论文 Figure 2：Visualization of multimodal frame-level similarities derived from ground truth note-level labels,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92c3224a96ff/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/92c3224a96ff/figure-2.png)

*论文图 2：同一乐段真实对应与两种模型帧级相似度分布的可视化对照（原论文 Figure 2）。*

顶部真实子图在深色背景上呈稀疏绿色横段，对应谱面黄色高亮小节与音频绿框时段，橙色箭头标出三声部与时段的对应关系。中间 FuSiLi 子图呈稀疏点状分布，集中程度接近真实，左侧谱面黄色集中块与查询时段对应，其余块呈不同深浅的分散着色。底部基线子图呈大面积弥散分布，相似度在全矩阵铺开，左侧谱面着色同样分散，难以定位到查询时段。这一对照说明软对齐训练使初始嵌入已编码局部结构，推理时直接余弦即显现集中趋势。

#### 全局保持与局部跃升的权衡表现

段级检索上，混合训练的局部模型与纯全局基线保持相当，跨数据集平均倒数排名为 43.5% 对 43.8%，域外真实扫描集上两者同样接近，说明域偏移对两者影响相近。此处平均为先在每个数据集内按样本算排名倒数再平均，再跨数据集平均的宏平均，不可与按样本直接合并混为一谈。帧级对齐上，最佳局部变体首位准确率达到 30%，相对同批次基线的 16% 接近翻倍，困惑度下降 4 点，反映预测更集中。

整曲点按检索更接近真实使用，例如点击谱面小节跳转到录音时刻。图像到音频方向局部变体达到 13.91%，相对基线的 1.33% 超过 10 倍，音频到图像方向达到 14% 对 5% 接近 3 倍。序列到序列模型局部首位准确率为 20%，高于全局基线但低于最佳局部变体，且困惑度明显更高，点按检索在一个方向占优而在另一方向落后。所有指标均为自动计算，未见人工听测与置信区间，神经代理与人工判断的背离在此未被检验。

### 混合权重、批次难度与相似度形式的三组对照

固定同曲加正变异批次，对比混合权重取 0.0、0.5 与 1.0，分别对应只用全局损失、混合目标与只用局部损失。对含局部损失的配置，再对比融合辛克霍恩相似度与求和余弦相似度，后者为帧级余弦矩阵所有元直接求和，不做软对齐加权。求和余弦诱导的局部损失与全局损失共同训练时，局部对齐首位准确率跌至 2%，域外检索明显坍塌。

#### 混合权重与相似度形式的对照

这一反差说明辛克霍恩加权不可或缺，求和余弦要么与全局目标冲突，要么未能提供有效监督还稀释全局项的相对贡献。在同一同曲加正变异划分与同一合成集局部指标下，混合目标加融合相似度取得 30% 首位准确率与 34.24 困惑度，而混合目标加求和余弦仅为 2% 与 42.49。只用局部损失的融合相似度在同一划分下局部准确率为 16%，低于混合目标的 30%，但在点按检索图像到音频方向取得 16%，略高于混合目标的 14%，而全局检索大幅退化。加入全局损失后检索恢复且局部保持，权重取 0.5 时为总体最优的权衡点。

从机理看，融合相似度先计算帧级余弦矩阵，再以该矩阵除以温度系数后取指数为初值，经 K 次行列交替归一化得到软对齐矩阵，最后对两矩阵逐元相乘求和，只让高相似且高对齐概率的帧对贡献标量分数。温度系数控制对齐锐利程度，双向迭代施加跨图像与音频帧的互约束，与单向注意力只在一个方向归一化并不相同。训练目标用该分数驱动对比学习，而推理阶段局部对齐直接用投影后帧嵌入的余弦取最大索引，无需迭代。全局检索则按训练配置分别用池化后余弦或帧级余弦求和排序，与融合加权的训练前向并不相同。困惑度以音频帧为单位对真实图像块索引求交叉熵再取指数，数值越低表示分布越集中。推理耗时从 37 ms 降至 5 ms，说明对齐结构已编码进初始嵌入。

#### 批次构造与难负例的例外

批次构造对比 4 种策略，随机采样在全数据集均匀抽取，同曲采样限定同首作品内抽取，迫使模型区分共享和声旋律的困难负例。负变异把源谱中每个音符以概率 0.15 独立在 \([-4, 4]\) 半音内随机移调，生成变异对只作负例。正变异用同样变异对但作独立正例，保留难负信号同时增加正例。为固定总量，变异设置用一半原始对加一半变异对，超过 20 秒的系统与片段在评测中丢弃。

同曲批次在局部任务上持续优于随机批次，说明更难的负例迫使模型学习细粒度区分。同曲加正变异取得最佳局部首位准确率与音频到图像点按最优，而仅加融合相似度不加变异则在图像到音频点按上更强。变异策略因总量固定导致多样性减半，一半为近似重复对，这可能解释随机设置下变异反而不如简单策略。作者推测增补而非替换原始对可能进一步增益，但这一扩展未被验证。多因素同变时不作单项归因，变异引入的难负增益与多样性损失需分开看待。

### 假设边界、额外开销与复现前提

假设边界首先在于合成渲染可规模化提供全局配对，但所用工具实际不给出局部对齐，模型只能从段级标签涌现帧级对应。音符级真实对齐到帧块索引的映射依赖起止区间与像素位置的投影，整曲点按需跨系统合并。双随机假设要求每行每列之和均为 1，对含重复乐句与复现段落的乐曲可能过度分散，这一情形未被单独检验。跟谱系统因需符号表示且面向在线演奏，与本文离线图像条件不同而未作比较。

#### 适用边界与训练代价

额外开销集中在训练端，融合相似度需在每对样本的帧级矩阵上做多次迭代，带来约 3.8 倍的每轮耗时，原文给出 3.44 对 0.91 GPU 小时，推理开销则不受影响。序列到序列模型需要查询与候选两两前向，计算量随规模乘积增长，而本方法只需两端各一次嵌入后查表，效率优势明显。工程选型上若重段级检索则选混合目标，若重整曲定位则可考虑纯局部目标，但须接受检索损失。点按评测在音频到图像方向允许垂直方向 1 个图像块容差。

训练与推理方向需要分开理解，训练时融合加权参与对比损失以塑造帧嵌入，推理时全局检索只比池化余弦或帧级求和，局部定位只比帧间余弦。序列到序列方案对查询与候选集合需两两前向，而对比方案只需两端各一次嵌入即可查表比对，因此原文强调前者在检索场景并不实用。点按任务更贴近整曲使用，音频到图像方向以每一音频帧对全曲所有图像块求余弦并取首位，图像到音频方向对称进行，两方向均在完整作品范围内比对而非限定单段。

#### 复现要素与资源状态

复现需准备三组数据，训练用公共谱库子集的 8 小节 50% 重叠切分，局部评测用合成集的系统级切分，域外评测用弦乐四重奏子集。编码器为 CLIP ViT 图像编码器与 LAION-CLAP HTSAT 音频编码器的微调，音频长段需拆为两个 10 秒短段分别编码再拼接，每段经降采样后共得 256 个音频帧。图像渲染为 224 × 224，音频合成约 20 秒，共 345K 对中 324K 对用于训练。优化器、学习率、批大小、温度与迭代次数等关键超参原文未披露，参数量与冻结范围同样未披露。

切分细节决定可比性，训练片段对应约 20 秒音频，段级检索测试每首取 406 个片段，局部评测以谱表系统为段并丢弃超过 20 秒者，域外评测保留 542 个不同作品片段。合成集提供音符级真实对齐以投影为帧块对应，弦乐四重奏子集则为真实演奏对扫描谱面，表现更具挑战。论文内给出示例页面与代码仓库链接，本次第三方检查显示两个链接可达，但这仅说明链接被提到且本次可达，不等同于作者已公开代码或权重可直接运行。所给材料未见附录，权重是否提供下载与系统是否可直接运行均未披露。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：谱面图像统一渲染为 224 × 224 图像，音频为 20 秒片段，音频编码器原生接受 10 秒输入故拆为两个 10 秒段分别编码再拼接，每片段共 256 个音频帧，示例帧长为 78.1 ms，示例图像块为 7 × 7 像素组，采样率与码率原文未披露
- **训练与评测数据**：训练用 PDMX 约 40K 曲子集的 8 小节 50% 重叠切分，共 345K 对图像音频对，其中 324K 对用于训练，其余用于验证与测试，局部评测用 MSMD 的 423 首 5,337 段，域外评测用 YTSV 弦乐四重奏子集的 542 段
- **算力与训练耗时**：FuSiLi 训练每轮约 3.44 GPU 小时，常规全局对比训练每轮约 0.91 GPU 小时，约为 3.8 倍，GPU 型号与数量原文未披露，推理开销见推理字段
- **核心超参数与配置**：混合权重 alpha 在 [0, 1] 内取值，对比 alpha = 0.0、alpha = 0.5 与 alpha = 1.0，变异以概率 0.15 在 [-4, 4] 半音内独立移调，优化器、学习率、批大小、温度与迭代次数原文未披露
- **推理速度与部署开销**：训练时需辛克霍恩迭代，推理时直接余弦已足够，单次耗时从 37 ms 降至 5 ms，全局检索与局部对齐均用嵌入查表完成
- **开源产物与协议状态**：论文内给出示例页面与代码仓库链接，本次第三方检查显示两个链接可达，但这仅说明链接被提到且本次可达，不等同于作者已公开代码或权重可直接运行
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Same Piece+Pos.Mutations 下 FuSiLi 局部 Top-1 达 0.30 显著高于同批全局基线 0.16，P&R 全曲检索亦大幅提升。

- 核心优势：同批同 α=0.5 下 FuSiLi 局部 0.30 远高于求和余弦 0.02 且 YTSV 检索同步崩溃，直接证明 Sinkhorn 加权不可或缺。

- 主要短板：PDMX MRR 0.83 略低于同批基线 0.86，YTSV 0.10 低于 0.11，平均 MRR 43.5% 低于 43.8%，未实现全面领先须并列说明。

- 主要短板：未披露共享维度 d、温度 τ 与 ε、迭代轮数 K、冻结范围与硬件型号，训练优化器与批量等关键复现信息缺失较多。

- 主要短板：U-MusT 因算力未能在 PDMX 重训属跨数据比较，域外仅 YTSV 弦乐四重奏 542 段且超 20 秒丢弃，泛化覆盖有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
