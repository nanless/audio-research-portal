---
title: "MultiSoundGen: Video-to-Audio Generation for Multi-Event Scenarios via SlowFast Contrastive Audio-Visual Pretraining and Direct Preference Optimization"
date: 2026-12-14
draft: false
description: "针对多声源密集转场视频配音的语义丢失与失同步，MultiSoundGen 以统一慢快对比预训练做奖励再做偏好迭代，在多事件子集上全面超越基线并保持单事件与跨域稳健，但增益依赖首轮迭代与小规模偏好数据。"
tags: ["对比学习", "流匹配", "偏好优化", "视频到声音生成"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多事件视频配音为何需要慢快对齐与偏好打磨"
paper_digest_original_title: "MultiSoundGen: Video-to-Audio Generation for Multi-Event Scenarios via SlowFast Contrastive Audio-Visual Pretraining and Direct Preference Optimization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810680"
paper_digest_workbench_source_sha256: "af597140bec7e40e9f19578897d85913c4433b4a94f80f94efb103111d57b9b5"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810680"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2509.19999v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频到声音生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多声源密集转场视频配音的语义丢失与失同步，MultiSoundGen 以统一慢快对比预训练做奖励再做偏好迭代，在多事件子集上全面超越基线并保持单事件与跨域稳健，但增益依赖首轮迭代与小规模偏好数据。"
paper_digest_reader_sections: [{"heading":"多事件配音的双重瓶颈：细语义快动态与缺偏好量化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以多模态扩散为骨干，经冻结奖励排序做多轮偏好迭代","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"慢快双流如何分段编码，再做段级对比预训练","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"以真实音频为胜者，经四分位排序与归一化损失微调顶层","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多事件全面超越基线，单事件与跨域保持前二但语义有例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"奖励模型与损失及冻结策略的隔离检验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"池化对比与小规模偏好数据的边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["MiLM Plus, Xiaomi Inc., China"],"name":"Jianxuan Yang"},{"affiliations":["MiLM Plus, Xiaomi Inc., China","School of Electronic Information, Wuhan University, Wuhan, China"],"name":"Xiaoran Yang"},{"affiliations":["MiLM Plus, Xiaomi Inc., China"],"name":"Lipan Zhang"},{"affiliations":["MiLM Plus, Xiaomi Inc., China"],"name":"Xinyue Guo"},{"affiliations":["MiLM Plus, Xiaomi Inc., China"],"name":"Zhao Wang"},{"affiliations":["School of Electronic Information, Wuhan University, Wuhan, China"],"name":"Gongping Huang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d6c61b079877cd21eaf4e16c4c68fe4f4dba3861039106f723d5e08b80dbc359","url":"/audio-research-portal/client/papers/2026-12-14/conference-cea73bfd747635b12f864f87/citation.bib"},"citation.json":{"sha256":"c780955c10eb162769d607cc3ccdb1ac1a7f31501f89dfb312a7a421dacedf40","url":"/audio-research-portal/client/papers/2026-12-14/conference-cea73bfd747635b12f864f87/citation.json"},"citation.ris":{"sha256":"0f5d0912ee587278b86b992ae6ff890283b653bede49847c9dcf1583a1d9dfc9","url":"/audio-research-portal/client/papers/2026-12-14/conference-cea73bfd747635b12f864f87/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2b227a9fc5c9fc30fe65287c1e79fce03d2982be2b650432a2e9554f88c6d68b","url":"/audio-research-portal/client/papers/2026-12-14/conference-cea73bfd747635b12f864f87/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810680"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810680"
paper_digest_conference_doi: "10.1145/3805622.3810680"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810680"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2509.19999v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "eee84e9a78357dc54df5aa5f44416aa52b34160831893519340fc1e46f8bc10e"
paper_digest_api_reader_plan_sha256: "d8fcdd214cc4763ac7dcc7e6390542c2cb6ffe8d1c6e7aeed43d0d4dc01ca0bb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f48b772d23cf58b139f80174926411e70ca8fb523ea45e34cc97af6350138610"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d914a36dff4e22f9e6657e282b435f075c4e3a8fc8e4b719ae698f493e062025"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0aa6702f258c753bd42926189ba9a98c7d429d40c34008bf5e565c267ca4ebce"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "偏好优化"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 多事件视频配音为何需要慢快对齐与偏好打磨

> 英文题目：*MultiSoundGen: Video-to-Audio Generation for Multi-Event Scenarios via SlowFast Contrastive Audio-Visual Pretraining and Direct Preference Optimization*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810680`
> DOI：`10.1145/3805622.3810680`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810680) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.19999v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jianxuan Yang：MiLM Plus, Xiaomi Inc., China
- Xiaoran Yang：MiLM Plus, Xiaomi Inc., China；School of Electronic Information, Wuhan University, Wuhan, China
- Lipan Zhang：MiLM Plus, Xiaomi Inc., China
- Xinyue Guo：MiLM Plus, Xiaomi Inc., China
- Zhao Wang：MiLM Plus, Xiaomi Inc., China
- Gongping Huang：School of Electronic Information, Wuhan University, Wuhan, China

## 📌 核心摘要

**问题与瓶颈：** 视频到声音生成（video-to-audio，V2A）指由无声视频生成语义对齐且时间同步的音频波形，多事件场景指同一片段含多个声源、多次事件切换与频繁镜头转换。现有主流路线依赖文本中介的表示，如 CLIP 类视觉特征与 CLAP 类音频文本空间映射，缺乏帧级高精度时间线索，难以同时对齐细粒度语义与快速动态变化。论文指出这导致语义丢失、语义错配、同步不良与音质下降，且基础训练缺少对语义时间对齐与音频质量的定量偏好优化。

**核心思路与方法架构：** 与最接近基线 MMAudio 的实质增量是保留多模态扩散 Transformer（MM-DiT）与条件流匹配训练目标不变，新增统一双流慢快对比音视频预训练（SlowFast Contrastive AVP，SF-CAVP）作奖励模型，并以基于预训练排序的偏好优化（AVP-Ranked Preference Optimization，AVP-RPO）做迭代对齐。沿单条样本看，视频被切分为 S 个等长片段，视频慢路以时间步长 4 稀疏采样 8 帧、快路以步长 1 采样 32 帧，音频对数梅尔谱同样经慢快双路编码，两路经多级侧向连接由快向慢融合后全局池化拼接为 2304 维表示。主干中音频潜变量帧率为 31.25 fps，视觉分支含 8 fps 的 1024 维 CLIP 特征与 24 fps 的 768 维同步特征，帧对齐条件经上采样注入音频流的自适应层归一化层。排序时对 S 个余弦相似度取最小四分之一的均值而非全局平均，真值音频为胜者、生成中得分最低者为败者，损失为归一化偏好损失与胜者流匹配损失之和，仅微调最后一个单模态层与其后自适应层归一化层和一维卷积层，冻结底层多模态与早期单模态块。

**关键实验与核心代价：** 在同一 VGG-SS-M 多事件子集 144 个样本上，Fréchet 距离（FD，越低越好 ↓，VGGish 嵌入）由 MMAudio 的 4.100 变为 MultiSoundGen 的 3.716，低于基线。在同一子集与同一指标下去同步误差（DeSync，越低越好 ↓，单位为秒）由 MMAudio 的 0.379 变为 MultiSoundGen 的 0.343，低于基线。在同一子集上语义对齐的 ImageBind 分数（IB-score，越高越好 ↑，视频与音频特征余弦相似度均值）由 MMAudio 的 0.342 变为 MultiSoundGen 的 0.360，高于基线。在同一子集上音频质量的 Inception 分数（IS，越高越好 ↑，PANNs 计算）由 MMAudio 的 6.295 变为 MultiSoundGen 的 6.354，高于基线。论文正文同时声称分布匹配最高改善 10.3% 与时间同步改善 5.3%，原文如此报告，存在字面算术出入，原文未解释，其中后者与上段 IB-score 一对数值的字面变化更为接近，而与 DeSync 一对数值的口径对应不明。单事件与 Kling-Audio-Eval 外分布评测论文报告多为前二，但输入材料对应两块数字存在缺列与串行，逐格核对不可靠，故仅保留定性结论。代价侧随 5 轮迭代 IS 持续上升而 DeSync 在第 1 轮后波动、IB-score 在第 2 轮后波动，呈现不同指标饱和时点不一致。

**适用边界与深读导览：** 结论成立前提是 VGGSound 域内训练的 SF-CAVP 奖励、4.4K 对偏好数据的一轮优化结果与自动指标体系，未覆盖大模型尺度、更大更高质量偏好数据与真实部署中的强噪声、长时叙事与版权音乐场景，有演示页 <https://v2aresearch.github.io/MultiSoundGen/> 可对照试听多事件对齐现象。值得深读的线索是统一慢快编码带来的多维对齐增益如何在奖励偏好下转化为不同指标的非同步饱和，以及排序统计量与胜者选择对保真度与对齐度权衡的实际约束，附录 A 至附录 D 分别给出主干条件、编码器结构表、迭代超参与胜者对照。

## 🔗 开源与复现资源

- 演示资源：<https://v2aresearch.github.io/MultiSoundGen/> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多事件配音的双重瓶颈：细语义快动态与缺偏好量化

视频到音频生成的输入是无声视频，输出是与画面在语义上对应、在时间上同步的声波。多事件指同一视频中出现多个声源、多种声音事件或频繁镜头切换，例如追逐中同时出现爆炸、引擎轰鸣、车辆经过与刹车变道。模型既要听懂每一时刻谁在发声，又要让声音起止与画面切换严丝合缝，任何一段漏检或错位都会被听出不自然。

现有方法的第一个瓶颈是难以同时对齐细粒度语义与快速动态。依赖文本中介的 CLIP 类视觉编码与 CLAP 类音频表示把图像或声音先与文字对齐，再间接用于视频到音频生成。文字本身缺乏高精度时间线索，无法提供帧级同步约束，在单事件简单视频中尚可应付，在密集事件与快速转场中就会出现语义丢失、语义错配与同步不良。

第二个瓶颈是基础训练缺少对语义时间对齐与音频质量的定量偏好优化。常规生成训练只拟合数据分布，没有显式区分何为更好的对齐与更好的音质，也没有用奖励信号把多指标权衡直接写入梯度。原文指出这导致杂乱多事件场景的综合生成质量无法提升，分布拟合、音质、语义、同步四者难以兼得，需要引入直接偏好优化来表达何为高质量生成。

评测因此分为 4 个方向并强调公平前提。分布匹配用 PANNs 与 VGGish 嵌入的弗雷歇距离与 PANNs 的库尔贝克散度，数值越小越好，其中 VGGish 处理 0.96 秒短窗而 PANNs 给出全局特征。音频质量用基于 PANNs 的起始分数，数值越大越好。语义对齐用 ImageBind 提取视频与生成音频特征的余弦相似度均值，时间同步用 Synchformer 给出的失同步秒数，越小越好。主对比固定基线为 MMAudio，除权重外参数设置相同，并把 500 条测试分为 356 条单事件与 144 条多事件，另用 21K 条跨域数据检验泛化。上述均为神经代理分数，原文未报告人工听测与置信区间。

### 以多模态扩散为骨干，经冻结奖励排序做多轮偏好迭代

MultiSoundGen 的骨干是多模态扩散变换器 MM-DiT，并以条件流匹配为训练目标。系统另有两个关键创新，一是统一双流结构的慢快对比音频视频预训练 SF-CAVP，二是基于该预训练的排序偏好优化 AVP-RPO。整体思路是先训好一个能生成的基模型，再用一个更懂音视频对应关系的冻结奖励模型给生成结果打分，构造胜负样本对去微调基模型，使对齐与音质同时提升。

下图左侧为基模型生成通路，右侧为偏好迭代闭环，雪花表示冻结参数而火焰表示可训练参数，箭头标明了从初始模型到多轮模型的演进，适合对照阅读各模块冻结边界与数据去向。

[![原论文 Figure 2：Overview of MultiSoundGen network.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-2.png)

*论文图 2：基模型与偏好迭代总览：左侧多模态扩散生成初始模型，右侧冻结奖励网络打分排序后更新模型（原论文 Figure 2）。*

左侧基模型把视频、文本、音频 3 路输入分别编码后送入视频到音频生成网络。视频侧有 Synchformer 视觉编码器与 CLIP 视觉编码器，文本侧有 CLIP 文本编码器，音频侧把梅尔频谱经变分自编码器编码并加噪。生成网络输出经流匹配损失得到初始模型 \(M_{0}\)。右侧 AVP-RPO 把 VGG-SS 的视频与真实音频 \(Audio^{w}\) 作为参照，让当前模型 \(M_{k}\) 生成多个候选 \(Audio\)，再与视频一起送入冻结的慢快对比预训练网络打分排序，经偏好损失 \(L_{AVP-RPO}\) 得到下一轮模型 \(M_{k+1}\) 并回送继续迭代。

训练时间方向与反向采样的区别在此必须分清。训练时条件流匹配学习从噪声到数据的速度场，沿线性插值路径拟合目标速度。推理时则用常微分方程求解器从 \(t=0\) 的标准正态噪声出发，沿学到的速度场积分至 \(t=1\) 得到音频潜变量，再解码为波形。原文推理仅用 25 步即生成 8 秒音频，这与训练时 1000 步每轮的梯度更新是 2 个方向的过程。检索与融合的区别也需分清，音频视频预训练分为特征融合与对比学习两类，本文选择对比学习显式拉近同段时间对、推远异时与异视频对，而非把 2 模态特征直接融合，排序打分也只是为偏好优化提供胜负关系，并非从库中检索现成音频。

### 慢快双流如何分段编码，再做段级对比预训练

SF-CAVP 的动机是让音频与视频编码器拥有同样的慢快结构，从而同时抓住核心语义与快速动态。慢流采样率低但通道容量高，适合刻画空间语义或频率语义，快流时间分辨率高且时间卷积多，适合跟踪快速运动或声音突变。2 流在残差各阶段后经侧向连接把快流特征变换尺寸后融入慢流，最后各自全局池化并拼接为相同维度的长向量，再做跨模态对比。

下图展示了从切段到编码再到对比的完整链路，上方为视频分支而下方为音频分支，右侧矩阵示意了同段拉近、异段推远的目标，适合理解正负样本的定义。

[![原论文 Figure 3：SF-CAVP framework. Features are extracted from temporal segments of the video by SlowFast video…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-3.png)

*论文图 3：分段慢快编码与对比预训练：视频与音频按相同时间切段后分别编码再做段级对比（原论文 Figure 3）。*

图中先把 VGGSound 视频与其配对音频切为 \(S\) 个等长时段，视频段输入尺寸记为 \(T_{V} \times H \times W\)，其中 \(T_{V}\) 为段内时间长度而 \(H\) 与 \(W\) 为高与宽，音频段输入为对数梅尔频谱的 \(T_{A} \times F\)，其中 \(T_{A}\) 与 \(F\) 为时间与频率长度。两分支分别经慢快视频编码器与慢快音频编码器得到输出视觉特征与输出音频特征，再做段级对比预训练。右侧 \(a_{1}v_{1}\) 等表示第几个音频段与第几个视频段的配对，对角为正样本而非对角为负样本。

按原文算一步能看清术语作用。设某视频切为 \(S\) 段，则每个音频段特征 \(a_{i}\) 与每个视频段特征 \(v_{j}\) 均为向量，\(i\) 与 \(j\) 取 \(1\) 至 \(S\) 的整数下标。来自同一视频同一时间的 \(a_{i}\) 与 \(v_{i}\) 为正样本对，来自同一视频不同时间或同批次其他视频的组合为负样本对。损失采用双向信息噪声对比估计损失的平均，记为 \(L_{av}\) 与 \(L_{va}\) 再平均为 \(L\)，其中分母含批量 \(B\) 与段数 \(S\) 的求和，\(\tau\) 为可训练温度标量，原文未披露其具体数值。最终音频与视频表示均为 2304 维，由 2048 维慢流与 256 维快流拼接得到，慢流采样率为快流的 \(1/\alpha\) 而通道为 \(\beta\) 倍，原文取 \(\alpha\) 为 4 与 \(\beta\) 为 8。该设计只在池化后向量上做对比，局限一节将说明其代价。

1 秒音频信号的端到端张量流可据附录披露拼出大意。若取 1 秒输入，视频原始片段经慢路每 4 帧取 1 帧而快路密集采样，音频则为对应 1 秒的对数梅尔频谱块，两路经残差多阶段与侧向融合后池化拼接为 2304 维段特征。生成侧 1 秒音频对应约 31.25 个潜变量帧，同步特征从 24 fps 上采样至 31.25 fps 后经自适应层归一化逐帧调制，CLIP 的 8 fps 语义特征与文本池化特征则作为全局条件广播。原文未披露梅尔采样率与跳长等底层信号规格，因此此处只能给出帧率与维度级追踪，不能补出采样点数。

### 以真实音频为胜者，经四分位排序与归一化损失微调顶层

AVP-RPO 每一轮分为批量生成、排序建偏好、偏好微调三步。记第 \(k\) 轮模型为 \(M_{k}\)，总轮数为 \(N_{it}\) 且 \(k\) 取 \(0\) 至 \(N_{it}-1\) 的整数。先对训练集中每个视频用 \(M_{k}\) 生成 \(N_{a}\) 个不同音频片段，原文取 \(N_{a}\) 为 5。再用冻结的 SF-CAVP 对每个候选与输入视频求 \(S\) 个段级余弦相似度，得到 \(S\) 个标量分数。最后用偏好对更新得到 \(M_{k+1}\)，共迭代 5 轮，每轮 1000 步。

排序环节有两个关键改进。最终分数 \(s_{fs}\) 不用全局平均，而用顺序统计量，即把 \(S\) 个余弦相似度从小到大记为 \(s_{sim(1)}\) 至 \(s_{sim(S)}\)，取最小的 \(\lfloor S/4 \rfloor\) 个求均值。该做法放大了最难对齐片段的惩罚，使打分更具区分度。胜者选择不用最高分生成音频，而直接用输入视频的真实音频，因音视频具有严格一对一对应，真实音频比任何生成音频更适合做胜者，败者仍为最低分生成音频。按样本合并与宏平均的区别在此体现，分数先在段内取四分位均值得到样本级分数，再在样本间比较胜负，而非把所有段直接混在一起平均。

偏好微调把直接偏好优化推广到条件流匹配。扩散偏好损失中的噪声匹配项被替换为流匹配项，目标是拉大胜样本与败样本的损失差距。原文指出只拉差距会导致胜败损失同时上升的退化，因此把胜样本的流匹配损失 \(L_{FM win}\) 也加入目标，得到 \(L_{AVP-RPO}\) 为归一化后的偏好项与胜样本项之和。归一化指把两项分别映射至 \(\left[0,1\right]\) 后再相加，避免某一项主导梯度。式中 \(x^{w}_{t}\) 与 \(u^{w}_{t}\) 为胜音频样本及其在时刻 \(t\) 的流速度，\(x^{l}_{t}\) 与 \(u^{l}_{t}\) 为败音频对应量，\(t\) 取 \(\left[0,1\right]\) 的连续时间，\(\theta\) 为生成网络参数而 \(\theta_{ref}\) 为参考模型参数。

参数冻结边界是为防止破坏扩散去噪机制。原文冻结底层多模态变换器块与早期单模态块，只微调最后一个单模态变换器层与其后的自适应层归一化层和一维卷积层。最后一层提炼音频潜变量的细节，自适应层归一化通过词元调制实现帧级时间对齐，一维卷积捕捉局部时间结构，底层冻结则保留跨模态表示与全局去噪动力学。全量微调作为对照在消融中显著退化，说明该边界不是随意选择，而是维持生成稳定性的必要约束。

### 多事件全面超越基线，单事件与跨域保持前二但语义有例外

评测公平性首先来自数据划分与对照设置。偏好训练仅用 4.4K 对，验证 120 对，测试 500 对，测试再人工分为 356 条单事件与 144 条多事件，跨域用 21K 条人工标注。主对比固定基线 MMAudio 与 MultiSoundGen 参数设置相同，仅模型权重经偏好优化不同，并取第 1 轮结果比较以观察饱和现象。指标方向为分布距离与失同步越小越好，起始分数与语义分数越大越好。原文报告多事件上仅用 4.4K 偏好数据即在所有指标上超越基线，分布匹配提升最高达 10.3%，时间同步提升达 5.3%，并在分布、质量、语义、同步四方面达到最优。单事件与跨域基准上多为前二，跨域语义对齐为例外。

需要点明的例外是 Seeing-and-Hearing 的语义分数最高。原文解释该方法在去噪过程中直接优化语义分数，因此其最高分并不代表生成分布与同步同样最优，这与已有观察一致。换言之，单项最高不能直接判为综合最优，分布、质量、语义、同步必须分开看。原文也未提供人工听测，起始分数、语义分数、失同步分数均为神经代理模型给出，分布距离同样依赖预训练嵌入，因此结论限于客观代理指标，不能外推为听感偏好。

下图为典型的多事件摩托追逐片段，底部 4 张缩略图标明了爆炸、引擎声、车辆经过、刹车加变道四个事件，适合对照频谱中的漏检与错位标注。

[![原论文 Figure 4：V2A result for a typical multi-event scenario.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-4.png)

*论文图 4：摩托追逐多事件片段的频谱对照：各模型在爆炸与引擎等四段事件上的漏检与错位差异（原论文 Figure 4）。*

该频谱图共六行，自上而下依次为 Seeing&Hearing、FoleyCrafter、V-AURA、MMAudio、本文方法与真实值，横轴为时间而纵轴为频率能量，红色虚线按事件切分时间，红色椭圆标出关键低频能量。第一至二行在 4 段事件上多处标注漏检，第三行在引擎段部分命中但在首段与中段漏检且尾段出现在错误时间，第四行基线在首段与中段命中但在引擎段漏检且尾段出现错误语音声。最下一行为真实值，本文方法行在 4 段均标对号，其低频能量分布与真实值最为接近，说明同时抓住了爆炸冲击、持续引擎、经过声与刹车变道，而对照方法或漏掉整段或把声音放在错误时刻。

下图为 5 轮迭代的四项指标走势，横轴均为迭代轮数而纵轴分别为分布距离、起始分数、语义分数与失同步，适合判断何时饱和与何时应停止。

[![原论文 Figure 5：Model performance over five optimization iterations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/a65a81cd19df/figure-5.png)

*论文图 5：五轮偏好迭代的四项指标走势：分布与质量持续优化而语义与同步先优后波动（原论文 Figure 5）。*

左上子图分布距离随迭代先大幅下降后趋平，在第 4 轮最低而第 5 轮回升。右上子图起始分数随迭代单调上升，第 5 轮最高。左下子图语义分数在第 2 轮达到峰值后下降，第 4 轮跌至低于起点而第 5 轮略回升。右下子图失同步在第 1 轮最低，此后在第 2 至第 5 轮间波动回升。极值条件因此不同，分布最优在第 4 轮蓝色圆圈曲线，质量最优在第 5 轮，语义最优在第 2 轮，同步最优在第 1 轮。这解释了原文取第 1 轮作主对比的原因，早期各指标均有优化，后期不同指标饱和时机不一，继续迭代会顾此失彼。

### 奖励模型与损失及冻结策略的隔离检验

所有消融统一在多事件测试子集上比较，指标覆盖分布匹配、音频质量、语义对齐与时间同步，并对比全部 5 轮迭代以观察性能饱和。奖励模型对照把统一慢快双流结构换成片段级对比模型，后者音频端与视频端分属两套独立编码器，未考虑多模态协同编码。原文报告替换后总体性能退化且随迭代越来越差。这说明偏好信号质量取决于奖励模型能否同时刻画核心语义与快速动态，否则胜负排序不可靠，迭代只会放大错误方向。

优化目标对照比较仅用偏好流匹配损失与加入胜样本流匹配损失的完整目标。原文报告仅用前者仍有优化效果，但不如完整目标，仅时间同步一项持平。这验证了两项先分别归一化再相加的设计意图，偏好项负责拉开胜负差距，胜样本项负责把模型锚定在高质量数据属性上，避免为拉差距而同时推高胜败损失导致的对齐与保真扭曲，也防止某一项主导梯度更新。

微调范围对照比较全量微调与冻结底层加优化顶层的策略。原文报告全量微调导致严重退化，生成音频出现明显噪声，原因是破坏了多模态扩散变换器的扩散过程与去噪机制。冻结底层多模态块与早期单模态块可以保留基础跨模态表示与生成流，只优化最后单模态层、自适应层归一化层与一维卷积层。其中归一化层通过词元调制实现帧级时间对齐，卷积层捕捉局部时间结构，足以改善细节而不伤及全局去噪。

胜者构造对照比较最高分生成音频作胜者与真实音频作胜者。执行过程是每轮为每个训练视频生成 5 个候选音频，以最低分生成音频作负例，以输入视频的真实音频作正例，每轮更新 1000 步，共迭代 5 轮。原文报告前者不能显著提升性能，甚至使语义对齐随迭代恶化，而后者各指标更优，仅时间同步持平。这与音视频严格一对一对应的论断一致，松散的文本到音频可用最高分生成音频作胜者，视频到音频则须以真实配对音频为上限，否则上限本身就是有偏样本。

### 池化对比与小规模偏好数据的边界与复现前提

方法的第一处边界来自慢快框架下的池化对比。SF-CAVP 把视频与配对音频切成等长分段，分段内由慢快视频编码器与慢快音频编码器分别提取特征，再做分段级对比预训练。慢流采样率为快流的 \(\alpha\) 分之一，通道容量为快流的 \(\beta\) 倍，原文取 \(\alpha\) 为 4，\(\beta\) 为 8，两路经由多级侧向连接由快向慢融合，最终拼接为 2304 维向量。对比只在这组池化向量上进行，正样本取自同一视频同一时段，负样本取自同视频不同时段与同批其他视频分段。

受此设计限制，当前模型未做更细粒度的逐帧或逐区域对比，对快速切换边界的定位仍受池化平滑影响。原文指出参考分层掩码自编码对比、细粗粒度韵律对齐对比与序列对比等思路，可进一步提升音视频对齐精度。这意味着在更密集的事件堆叠中可能残留轻微错位，需要更细的时频对齐机制来收紧边界，而非仅靠增加池化向量维度解决。

第二处边界是偏好数据的规模与测试覆盖。AVP-RPO 训练仅用 4.4K 对数据，验证仅 120 对，测试为 500 对，相对 173K 个视频的预训练数据非常小。其中多事件测试子集仅含 144 个样本，单事件子集含 356 个样本。原文明确未来将用更大更高质量的数据优化，尤其对大模型可能带来更好结果。结合 5 轮迭代趋势看，音频质量持续上升，分布匹配总体向好，但时间同步在第一次迭代后开始波动，语义对齐在第二次迭代后开始波动。

因此当前 10.3% 与 5.3% 的提升应理解为小数据偏好迭代的首轮增益，不能直接外推为增多轮数后仍单调提升。为保证比较公平，原文除优化后的权重参数外保持与基线相同的参数设置，并以首轮结果参与主比较，后续轮次用于观察不同指标饱和时点差异，这与奖励模型偏好等因素有关。工程与复现前提需如实说明，模型参数量为 157M，推理时以 25 步生成 8 秒音频平均耗时 1.43 秒，实验使用两块 H800 加速卡。随文给出的演示页面目前无法打开，读者暂时无法试听验证，附录虽给出网络结构与消融细节，但未给出采样率与随机种子等底层信号规格，复现时缺值不应按惯例补充。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：变分自编码器潜变量帧率为 31.25 fps，视觉分支含 1024 维 8 fps 的 CLIP 特征与 768 维 24 fps 的同步特征并上采样至 31.25 fps，文本为 77 个 1024 维词元，慢快编码最终拼接为 2304 维，推理以 25 步生成 8 秒音频
- **训练与评测数据**：慢快对比预训练用 VGGSound 约 200k 条 10 秒视频经清洗后 173K 训练与 2K 验证，偏好训练用 VGG-SS 的 4.4K 训练与 120 验证与 500 测试，测试再分为 356 条单事件与 144 条多事件，跨域评测用含 21K 人工标注的 Kling-Audio-Eval
- **算力与训练耗时**：单台服务器配两块 NVIDIA H800 GPU，基于 PyTorch 与 CUDA 与 cuDNN 在 Linux 上训练与推理
- **核心超参数与配置**：偏好迭代共 5 轮，每轮每视频生成 5 个候选并训练 1000 步，学习率 5.0×10−6，权重衰减 1.0×10−4，前 100 步线性预热后余弦退火，梯度累积为 2，梯度范数裁剪为 1.0，慢快参数为 α 为 4 与 β 为 8
- **推理速度与部署开销**：参数量为 157M，与基线 MMAudio 参数设置相同仅权重不同，平均 1.43 秒生成 8 秒音频并用 25 个采样步，原文报告快于 V-AURA 的 33.63 秒与 Seeing&Hearing 的 30.18 秒及 FoleyCrafter 的 3.71 秒与 Frieren 的 2.68 秒
- **开源产物与协议状态**：原文给出演示链接但本次检查返回 404 当前不可用，代码与权重与数据划分脚本原文未披露是否公开，系统尚不能直接运行复现
- **附录与补充材料要点**：所给材料见附录，附录 A 说明 MM-DiT 的三路输入与全局条件和帧对齐条件及条件流匹配目标，附录 B 给出视频与音频慢快残差结构与侧向连接及 2304 维拼接，附录 C 给出 5 轮偏好构造与优化细节，附录 D 对比真实音频与最高分生成音频作胜者

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一 VGG-SS-M 144 样本上相对 MMAudio 四指标同时改善：FD VGGish 4.100 变为 3.716、DeSync 0.379 秒变为 0.343 秒、IB-score 0.342 变为 0.360、IS 6.295 变为 6.354，有可核对基准数字支撑。

- 核心优势：统一 SlowFast 双流音视频编码与片段级双向 InfoNCE 对比学习，视频慢路 8 帧快路 32 帧经多级侧向融合为 2304 维表示，参数取 α=4、β=8，主干均为 ResNet-50，结构完整可核对。

- 主要短板：全文无人工 MOS、CMOS、SMOS 或 ABX 听测人数、样本量、置信区间与盲测协议，仅用 IS、IB-score 与 DeSync 等自动代理指标主张对齐与质量领先，主客观一致性无法核对。

- 主要短板：正文 SOTA 表述与 Seeing-and-Hearing 因直接优化 IB-score 而取得该列最高的说明矛盾，MultiSoundGen 并非同表 IB-score 全列最优，且 10.3% 与 5.3% 改善口径与表格数值的字面算术对应不明。

- 主要短板：论文未提及代码链接、模型权重与新增数据集发布，训练用 VGGSound 与 VGG-SS 为既有公开数据，唯一演示页 <https://v2aresearch.github.io/MultiSoundGen/>验证为 HTTP 404 不可用。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
