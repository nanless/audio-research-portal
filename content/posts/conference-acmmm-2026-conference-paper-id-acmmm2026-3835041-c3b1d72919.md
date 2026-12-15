---
title: "Tora3: Trajectory-Guided Audio-Video Generation with Physical Coherence"
date: 2026-12-14
draft: false
description: "Tora3 把物体轨迹当作视频与音频共享的运动学先验，用首帧隐特征搬运、位置速度加速度的音频注入与混合流匹配，在 460k 片段的运动中心数据集上改善运动真实感与声画同步。"
tags: ["数据集", "流匹配", "多模态学习", "音视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轨迹如何同时管住画面运动与声音起伏"
paper_digest_original_title: "Tora3: Trajectory-Guided Audio-Video Generation with Physical Coherence"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835041"
paper_digest_workbench_source_sha256: "0184b4c152ae72df713325dfeedd6d069a1a1bfbb070a38fa81fa493890fd472"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835041"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.09057v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Tora3 把物体轨迹当作视频与音频共享的运动学先验，用首帧隐特征搬运、位置速度加速度的音频注入与混合流匹配，在 460k 片段的运动中心数据集上改善运动真实感与声画同步。"
paper_digest_reader_sections: [{"heading":"语义提示管不住碰撞时刻与响度起伏","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双骨干扩散骨架与共享运动学先验的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"首帧隐特征搬运与二阶运动学向音频的交叉注入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合流匹配的区域速度目标与加权损失及冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主表协议、生成质量与运动声音一致性的最强证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"共享先验、注入方式与运动学分量的逐项隔离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Junchao Liao"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Zhenghao Zhang"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Xiangyu Meng"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Litao Li"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Ziying Zhang"},{"affiliations":["Fudan University, Shanghai, China"],"name":"Siyu Zhu"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Long Qin"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Weizhi Wang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"1681e7a224be25b9459f4b6d9df32c94d36435d0443b47118912e0bccd8fda89","url":"/audio-research-portal/client/papers/2026-12-14/conference-c3b1d72919e7a2db2e228bbd/citation.bib"},"citation.json":{"sha256":"46f4f084796024cb82d2f2ee7227607f2c5196de6ab3160f264a9f4c837df661","url":"/audio-research-portal/client/papers/2026-12-14/conference-c3b1d72919e7a2db2e228bbd/citation.json"},"citation.ris":{"sha256":"db903c16e2c92f3dbc469948ab06aa02a6ee53b2eb8d354588fb6148c05b21b6","url":"/audio-research-portal/client/papers/2026-12-14/conference-c3b1d72919e7a2db2e228bbd/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ccdc359244d2de5428d058881bf27a2539ab5093e3bb5f96fa97a187d27c3d82","url":"/audio-research-portal/client/papers/2026-12-14/conference-c3b1d72919e7a2db2e228bbd/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835041"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835041"
paper_digest_conference_doi: "10.1145/3767308.3835041"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835041"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.09057v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6f86fc92c3ef5dfb053d6e229bfe1622f0450db34256dbdfe37a65b76236a72a"
paper_digest_api_reader_plan_sha256: "7585ff610e87069d614d64d8f42800a34ea914ef26cc0f6cfdbf3613ea7bf61d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "acae9f34fd40f54971575cfa2c9b3e1a0c3f889d15777c921ce169612b1a5a77"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f9fb76afa076478f485d2ab42f1e2e84a42f973c3acc8d4345680a307c35dff1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "524d4b79f5ab49d465b0fbb0c7b8e4d6bb97ef2e5a42a2135229d8c8d3c98b01"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "830e2705390abf3c843aaf0ffe7428ee610059c52ade62d3a1e94f60621f3987"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-generation","label":"音视频生成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 轨迹如何同时管住画面运动与声音起伏

> 英文题目：*Tora3: Trajectory-Guided Audio-Video Generation with Physical Coherence*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835041`
> DOI：`10.1145/3767308.3835041`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835041) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09057v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Junchao Liao：Alibaba Group, Hangzhou, China
- Zhenghao Zhang：Alibaba Group, Hangzhou, China
- Xiangyu Meng：Alibaba Group, Hangzhou, China
- Litao Li：Alibaba Group, Hangzhou, China
- Ziying Zhang：Alibaba Group, Hangzhou, China
- Siyu Zhu：Fudan University, Shanghai, China
- Long Qin：Alibaba Group, Hangzhou, China
- Weizhi Wang：Alibaba Group, Hangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 文本到音视频（text-to-audio-video, T2AV）生成要求由单条文本提示同时合成视觉画面与伴随声音，输入为自然语言描述，输出为视频流与音频波形。现有主流路线以语义对齐驱动联合生成，双分支分别建模音视频再经交叉注意力或特征拼接融合，缺乏显式的运动感知中间结构。其失效表现为视觉上物体可能偏离合理路径或突变加速，听觉上撞击声错过接触时刻、响度不随交互强度变化、滑动等持续声不随运动演化。本文将物理一致性操作化为三点可核查关系，分别为运动是否遵循合理轨迹动力学、显著声音事件是否与运动或接触时刻对齐、音频强度是否随运动强度演化。

**核心思路与方法架构：** 与最接近基线 Ovi 的实质增量在于保留双分支扩散 Transformer（twin diffusion transformer, twin-DiT）主干，将物体轨迹由视频独有控制信号提升为双模态共享运动学先验，并配套无编码器注入与区域感知流匹配。沿单条样本追踪，文本经 T5 编码为语义嵌入，第一帧经预训练变分自编码器（variational autoencoder, VAE）编码为隐变量 \(z\)，像素空间全轨迹 \(Te\) 经时间平均池化得到 \(T\)，再按 VAE 下采样因子映射为隐网格坐标 \(T'\)。视频分支把首帧对应位置特征直接搬运到各帧轨迹位置形成 \(xtraj\)，非轨迹位置置零而首帧保留原貌，避免额外运动编码器带来的分布偏移与稀疏信号衰减。音频分支由 \(T\) 派生归一化位置 \(r\)、中心差分速度 \(v\) 与加速度 \(a\) 及其模长构成 8 维特征，经符号对数压缩与三层多层感知机编码为运动 tokens，再以交叉注意力注入音频分支并经可学习门控融合。混合流匹配（hybrid flow matching）为轨迹区与背景区设置不同概率流，训练按掩膜组合输入与速度场，推理在 \(t = 1\) 时以 \(xtraj\) 初始化轨迹区、以高斯噪声初始化背景区。原文未给出视频帧率 fps、音频采样率与隐维度 \(d\) 的具体数值，冻结范围亦未说明。

**关键实验与核心代价：** 在 50 个代表性视频构成的定量评测集上，表 1 同组可比显示 Tora3 的 Fréchet Video Distance（FVD，越低越好 ↓）为 784.1，音视频同步指标 FGAS（越高越好 ↑）为 0.234，事件级指标 Event Timing Error（ETE，越低越好 ↓）为 0.181，强度级指标 Motion-Audio Intensity Correlation（MAIC，越高越好 ↑）为 0.63，轨迹保真指标 Trajectory Error（TrajError，越低越好 ↓）为 12.13。听感方面仅报告 AudioBox-Aesthetics 等神经代理指标，其中 Production Quality（PQ，越高越好 ↑）为 7.09，未提供人工主观平均意见分（mean opinion score, MOS）或 AB 偏好测试。关键消融显示混合流匹配对照中美学分数（Aesthetic Score, AS，越高越好 ↑）从 4.47 变为 4.61，FVD 从 811.8 变为 784.1。代价与例外是 Tora3 的 AS 4.61 低于 MOVA 的 4.63，Production Complexity（PC，越低越好 ↓）1.81 不及 MOVA 的 1.77，CLAP 0.44 不及 MOVA 的 0.46。

**适用边界与深读导览：** 结论成立前提是轨迹条件给定的离线整段生成与运动相关分布，评测限于 50 个视频与自动轨迹估计，未覆盖材质属性、接触动力学与三维声传播等更丰富物理因素，作者亦将其列为未来工作。项目页提供示例视频可对照观察运动与声音对齐现象，但本文不据此虚构听感。值得深读的线索是共享轨迹如何在视频分支的无参数搬运与音频分支的二阶运动学交叉注意力之间分工，又以区域感知的流匹配在保真与一致之间权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://ali-videoai.github.io/tora3_page> → <https://ali-videoai.github.io/tora3_page/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语义提示管不住碰撞时刻与响度起伏

文本到音频视频生成已经能做出好看好听的片段，但运动与声音常常各说各话。画面里汽车可能忽快忽慢、海豹拍水可能水花与动作脱节、锤子敲击可能节奏错位。声音一侧更明显，撞击声对不上接触帧，响度不随靠近或用力而变化，滑动与驾驶这类持续声也不随速度演变。入门时要先接受一个判断，语义相似不等于物理一致。

#### 语义对齐的失效位置

当前主流做法是双骨干分别建模再做特征拼接或交叉注意力融合，文本同时约束两路。这种结构擅长保证出现什么物体、发出哪类声音，却缺少显式中间表示去约束何时发声、多大声、如何延续。视觉分支没有轨迹级动力学约束，音频分支只能从视觉特征间接猜测时机与强度，于是容易出现时间错位与强度失配。

下面一组三行示例把上述失效具体化，每行上方给出视频提示与音频提示，中间是 5 个视频帧与 0 秒至 5 秒的频谱，下方是分段轨迹示意，红色箭头标出物体位移，值得对照观看。

[![原论文 Figure 1：Examples generated by Tora3.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-1.png)

*论文图 1：三组生成示例的视频帧、梅尔频谱与轨迹分段，展示远近响度衰减、拍击瞬态与锤击节律（原论文 Figure 1）。*

上行银色汽车从左近开到右远，频谱自左向右由亮红渐暗，轨迹格中红色箭头逐步变短。中行海豹在湿岩上拍打水洼，频谱在多次拍击处出现竖向亮斑。下行木匠侧面锤钉，频谱呈现周期性锤击能量团。三者共同说明，事件时刻、运动强度与时间延续都应被同一组运动线索约束，而不是只靠文本描述。

#### 物理一致的操作定义

原文把物理一致收敛为三个可检验问题，物体运动是否遵循合理轨迹动力学，显著声音事件是否与运动或接触时刻对齐，音频强度是否随运动强度演变。轨迹因此被选为共享先验，它紧凑编码何时、何地、多快、多强，不求完整物理仿真，但提供轻量可解释的约束。后续视频分支用它锚定外观与位移，音频分支用它推导位置、速度与加速度，共同收紧声画关系。

### 双骨干扩散骨架与共享运动学先验的完整流程

Tora3 沿用 Ovi 的双扩散变换器骨架，视频与音频各一路大模型，文本嵌入与时间步嵌入同时送入。不同在于物体轨迹同时进入两路，一路做视频隐空间的运动注入，一路经运动学编码器得到运动学特征后进入音频分支，另有混合流匹配在轨迹区与背景区采用不同概率流。整个训练仍是去噪学习，推理则是从带轨迹锚定的噪声出发逐步去噪。

#### 五环结构与数据走向

下图左侧从上到下是视频片段、物体轨迹、文本与梅尔频谱 4 路输入，中间是重复 N 次的融合块，下方分出视频损失与音频损失，右侧展开融合块内部，适合按箭头走一遍数据流向。

[![原论文 Figure 3：The overall architecture of Tora3.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-3.png)

*论文图 3：双分支扩散骨架总览，左侧视频与音频编码注入轨迹与运动学特征，右侧融合块细节（原论文 Figure 3）。*

视频片段经视频变分自编码器加噪得到含噪隐变量，物体轨迹一方面参与运动注入形成轨迹条件隐变量，另一方面经运动学编码器得到运动学特征。文本经 T5 得到文本嵌入，时间步 t 得到时间步嵌入。上述隐变量、嵌入与运动学特征一起进入融合块，视频侧输出走混合流匹配视频损失，音频侧走标准流匹配音频损失。右侧融合块中视频隐变量与音频隐变量先各自归一化与自注意力，再做跨模态交叉注意力与文本交叉注意力，音频侧多一路指向运动学特征的交叉注意力，最后经相加归一化与前馈网络输出。

#### 1 秒片段的张量形态追踪

以一个含 1 秒运动的输入为教学例子，设隐视频帧数为 \(f\)，隐空间高为 \(h\)，宽为 \(w\)，通道为 \(d\)，物体数为 \(N\)。首帧隐变量为 \(z∈R^{h×w×d}\)，干净视频隐序列为 \(x_{0}∈R^{f×h×w×d}\)，像素轨迹经时间平均池化后为 \(T∈R^{f×N×2}\)，再按变分自编码器下采样倍数缩放到隐网格得到 \(T^{\prime}\)，其中每个 \((p_{i,n},q_{i,n})\) 为第 \(i\) 帧第 \(n\) 个物体在隐网格的行列索引。轨迹条件隐变量 \(x_{traj}∈R^{f×h×w×d}\) 在轨迹位置搬运首帧特征，非轨迹位置置零，首帧除外。音频侧每个物体每帧得到 8 维运动学向量 \(φ_{i,n}∈R^{8}\)，经 3 层感知机编码为与音频维度一致的隐标记 \(H_{kin}∈R^{f×N×d}\)，再在每个音频变换器块中作为键与值参与交叉注意力。原文未披露 \(h\)、\(w\)、\(d\)、\(f\) 与 \(N\) 的具体取值，复现时须以代码为准，不可按惯例补采样率或帧率。

#### 训练方向与反向采样的分工

训练时间沿加噪方向构造目标，背景区用高斯端点 \(ε\)，轨迹区用 \(x_{traj}\)，学习从中间状态 \(x_{t}\) 指向端点的速度场。反向采样则从 \(t=1\) 出发，用 \((1-M)⊙ε+M⊙x_{traj}\) 初始化，再逐步去噪到 \(t=0\)。检索与融合在此不混淆，系统没有外部检索库，跨模态交互完全由融合块内的交叉注意力完成。融合不是一次性拼接，而是每块重复进行，运动学线索因此能持续调制音频隐状态。

### 首帧隐特征搬运与二阶运动学向音频的交叉注入

视频分支的核心是不用独立运动编码器，直接在原生隐空间搬运首帧特征。对第 \(i\) 帧第 \(n\) 条轨迹，令 \(x_{traj}[i,p_{i,n},q_{i,n},:]=z[p_{0,n},q_{0,n},:]\)，其中 \(i∈{1,…,f-1}\)。若多条轨迹落到同一隐位置则随机选其一，非轨迹位置保持为零，首帧则用 \(z\) 覆盖。动机有两点，变分自编码器隐空间局部平滑，相邻位置外观统计相近。搬运后轨迹位置自带可辨认的外观锚点，稀疏控制信号不必经过额外变换而衰减，也避免再引入大编码器纠缠优化。

#### 位置速度加速度的含义与单位

音频分支把轨迹变成二阶运动学状态。归一化位置 \(r_{i,n}∈[0,1]^{2}\) 用图像较长边归一，无量纲，给出粗略场景上下文，例如贴近地面还是悬空。速度 \(v_{i,n}\) 与加速度 \(a_{i,n}\) 用中心差分估计，内部帧为二阶精度，边界用前向或后向差分，时间间隔 \(τ=1／fps\)，单位分别为每秒与每二次方秒。速度向量区分下落撞击的垂向主导与滑动滚动的横向主导，其模 \(‖v_{i,n}‖_{2}\) 反映运动强度。加速度对撞击、急停与制动等突变最敏感，方向指示加速或减速，模 \(‖a_{i,n}‖_{2}\) 提示事件强度。

8 维特征 \(φ_{i,n}\) 拼接上述位置、速度、加速度与两个模长，再对速度与加速度部分做符号对数压缩 \(\tilde{d}_{i,n}=sign(d_{i,n})⊙log_{10}(1+|d_{i,n}|)\)，以压住跨量级差异。压缩后与位置拼接并做归一化，再经 3 层感知机 \(E_{k}\) 得到维度为 \(d\) 的隐标记。术语上 \(logit\) 应理解为对数几率，本节不涉及该量。干扰或无关参数在此指与事件无关的外观细节，模型通过门控降低其对声音的误驱动。

#### 音频交叉注意力与门控的作用

编码后的 \(H_{kin}\) 在每个音频块中经投影得到键 \(K_{kin}\) 与值 \(V_{kin}\)，查询 \(Q_{a}\) 来自归一化后的音频隐状态 \(H_{a}\)，更新量为 \(ΔH_{a}=Softmax(Q_{a}K_{kin}^{T}／√d)V_{kin}\)。为保时间对齐，两侧均施加旋转位置编码，音频侧时间索引按 \(f／L_{a}\) 缩放，其中 \(L_{a}\) 为音频隐序列长度。最终隐状态为 \(H^{\prime}_{a}=H_{a}+σ(γ)·ΔH_{a}\)，其中 \(σ\) 为 S 形函数，\(γ\) 为可学习标量并初始化为 -10。初始化为负使训练早期运动学影响接近于零，先保住预训练模型的语义能力，再逐步放开运动调制，避免新条件压倒文本条件。\(γ\) 是标量，不是向量或矩阵，\(σ(γ)\) 是 0 至 1 之间的门控系数，结果去向是下一层音频块的输入。

### 混合流匹配的区域速度目标与加权损失及冻结边界

直接全图复用首帧搬运特征会限制背景的灵活精修，Tora3 因此区分轨迹区 \(\Omega_{traj}\) 与背景区。背景区沿用标准流匹配，\(x_{t} = (1 - t) x_{0} + t \epsilon\)，目标速度为 \(v = \epsilon - x_{0}\)，其中 \(t \in [0, 1]\)，\(\epsilon \sim N(0, I)\)。轨迹区把噪声端点换成 \(x_{traj}\)，\(x_{t} = (1 - t) x_{0} + t x_{traj}\)，目标速度为 \(v = x_{traj} - x_{0}\)。直觉是轨迹区在去噪早期获得更强的外观锚定，背景区保留标准去噪以维持局部外观一致。当 \(t = 0\) 时两区同回 \(x_{0}\)，当 \(t = 1\) 时分别到达噪声与运动先验，这种分工让运动保真与场景精修互不挤占。

#### 掩膜组合与推理初始化

二值指示掩膜 \(M \in \{0, 1\}^{f \times h \times w}\) 标记 \(\Omega_{traj}\)，满足 \(M[i, p, q] = 1[(i, p, q) \in \Omega_{traj}]\)。实际输入与目标均为掩膜加权融合，\(x_{t} = (1 - M) \odot ((1 - t) x_{0} + t \epsilon) + M \odot ((1 - t) x_{0} + t x_{traj})\)，\(v = (1 - M) \odot (\epsilon - x_{0}) + M \odot (x_{traj} - x_{0})\)，其中 \(M\) 沿通道广播到 \(R^{f \times h \times w \times d}\)。这里是按位置融合两套流，不是按相似度检索历史帧。推理时同样在 \(t = 1\) 处用 \(x_{1} = (1 - M) \odot \epsilon + M \odot x_{traj}\) 初始化，保证每个空间位置的初始分布与其监督速度目标一致。训练时间方向是从 \(x_{0}\) 加噪到端点，反向采样是从端点去噪回 \(x_{0}\)，两者共用同一套区域划分，不可颠倒。

#### 区域平衡损失与训练目标

视频损失用高斯核 \(\sigma = 0.5\) 平滑二值掩膜得到软掩膜 \(M_{soft}\)，再按区域平均计算 \(L_{out}\) 与 \(L_{traj}\)，分母各为 \((1 - M_{soft})\) 与 \(M_{soft}\) 的求和加 \(\delta = 10^{-8}\)，权重 \(\lambda_{out} = \lambda_{traj} = 0.5\) 等权相加为 \(L_{video}\)。等权取等号时的动作是拉平面积差异，防止稀疏轨迹区被大面积背景淹没，软掩膜则让边界过渡更平滑。最终目标为 \(L_{final} = 0.85 L_{video} + 0.15 L^{Ovi}_{audio}\)，音频损失沿用 Ovi 原式，训练只替换视频分支目标。模型从预训练 Ovi 检查点初始化，轨迹条件丢弃概率 \(p = 0.05\) 用于增强鲁棒性。所给材料未见可训练参数总量、冻结范围与整批耗时的逐项说明，复现时以 30k 步、32 张 A100、全局批大小 32 为准。

### 主表协议、生成质量与运动声音一致性的最强证据

评测强调公平性，训练集 PAV 强调平移、旋转、滑动、抛物线、振荡、尺度变化与形变等运动相关模式，评测集为 50 个覆盖多种运动与场景的代表性视频。视频质量用 Fréchet 视频距离 FVD ↓ 与美学分 AS ↑，其中 AS 为 MANIQA 与 MUSIQ 的平均。音频质量用 AudioBox 美学中的内容享受度 CE ↑、内容有用性 CU ↑、制作复杂度 PC ↓ 与制作质量 PQ ↑。文本一致性用 CLIP-T ↑ 与 CLAP ↑。声画同步用 PhyAVBench 中的 FGAS ↑，即 CAV-MAE Sync 隐空间中视频帧与同步音频特征的余弦相似度。运动声音一致性另设事件级 ETE ↓ 与强度级 MAIC ↑，前者度量轨迹事件与音频起始的时间差，仅在离散事件片段评测，后者计算轨迹强度信号与音频能量包络的皮尔逊相关，仅在持续运动片段评测。FVD 为分布级距离，AS、PQ、FGAS 多为片段级平均后汇总，ETE 关注离散时刻误差，MAIC 关注整段包络相关，口径不可混用。

下表为原文主表的完整版式保留，包含视频质量、音频质量、文本对齐、声画同步与运动控制 5 组上层分组，方向符 ↑ ↓ 保留原意，数值越大或越小为好依箭头判断。

|  |  |  | Video Quality | Audio Quality Text Alignment AV Synchronization | Motion Control |
| --- | --- | --- | --- | --- | --- |
| Method | # Params | AS ↑ | FVD ↓ | CE ↑CU ↑PC ↓PQ ↑CLAP ↑CLIP-T ↑FGAS ↑ETE ↓MAIC ↑ | TrajError ↓ |

原文主表同时对比 LTX-2、Ovi、MOVA、AVControl 与 Tora3，文字结论是 Tora3 取得最低 FVD、最高 FGAS、最低 ETE 与最高 MAIC，并在 CLIP-T 上与最优持平、CLAP 上保持强劲。由于本轮展示的表行仅保留表头分组，上述名次依据正文文字证据转述，具体数值未在本轮表行中完整展示，此处不补猜测数值。需要强调人工听测与神经代理的区别，原文未报告 MOS、CMOS、ABX 等人工听测及听众数与置信区间，所有音频质量判断来自 AudioBox 等神经代理，缺少人工听测背书。

下表研究共享运动学先验是否应同时用于视频分支与音频分支，四行分别为无先验、仅视频、仅音频与双分支全量，列覆盖 AS ↑、FVD ↓、PQ ↑、FGAS ↑、ETE ↓ 与 MAIC ↑，可直接读出互补效应。

| Setting | AS ↑ | FVD ↓ | PQ ↑ | FGAS ↑ | ETE ↓ | MAIC ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Neither | 4.39 | 854.7 | 6.75 | 0.173 | 0.296 | 0.39 |
| Video only | 4.51 | 823.6 | 6.81 | 0.198 | 0.247 | 0.46 |
| Audio only | 4.42 | 845.2 | 6.89 | 0.209 | 0.221 | 0.61 |
| Both (full) | 4.47 | 811.8 | 6.93 | 0.225 | 0.193 | 0.66 |

无先验行 AS 为 4.39，FVD 为 854.7，PQ 为 6.75，FGAS 为 0.173，ETE 为 0.296，MAIC 为 0.39。仅视频行 AS 为 4.51，FVD 为 823.6，PQ 为 6.81，FGAS 为 0.198，ETE 为 0.247，MAIC 为 0.46，主要改善视觉与 FVD。仅音频行 AS 为 4.42，FVD 为 845.2，PQ 为 6.89，FGAS 为 0.209，ETE 为 0.221，MAIC 为 0.61，主要改善音频质量与同步。双分支全量行 AS 为 4.47，FVD 为 811.8，PQ 为 6.93，FGAS 为 0.225，ETE 为 0.193，MAIC 为 0.66，六项中 FVD、PQ、FGAS、ETE 与 MAIC 均为四行最优，仅 AS 略低于仅视频行的 4.51。同一增量不重复归因，双分支的联合增益是两路互补叠加，不能把全部提升只算给其中一路。

下图左侧摩托车由远及近、右侧木球滚落撞击的对比适合检验上述指标的直觉，阅读时注意 MOVA 行的时间轴与其他行不同。

[![原论文 Figure 4：Qualitative comparison. Tora3 produces more stable visual motion and more coherent audio in both…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-4.png)

*论文图 4：摩托车由远及近与木球滚落撞击两组案例中四个系统的视频帧与频谱对比（原论文 Figure 4）。*

左侧摩托车组中 Ovi 第三帧出现车体畸变放大的视觉不稳定，LTX-2 与 MOVA 的频谱在全段持续明亮而缺少由远及近的渐强，Tora3 行叠加红色轨迹线且频谱在 3.5 秒后能量渐强，更符合靠近时响度增大的预期。右侧木球组中 Ovi 在约 1.6 秒与 1.8 秒出现零散亮斑而缺少持续滚动声，LTX-2 在约 1.3 秒与 2.5 秒出现滚动能量但撞击时刻偏离，MOVA 全段出现横向条带状底噪，Tora3 在约 1.3 秒起滚动能量连续并在约 3.9 秒出现撞击亮斑，与红色下滑轨迹的接触点对应。两组中 Tora3 的视觉运动更稳定，声音的事件时刻与强度演变更贴合轨迹。

### 共享先验、注入方式与运动学分量的逐项隔离

消融的目标是隔离每个设计的可归因增益，多因素同变时只报联合差异。本节 3 张表分别对应是否共享先验、视频注入方式与运动学分量，三者划分不同，不可把一张表的最优直接套到另一张表的指标上。所有比较均在同一划分内逐行进行，换指标或换基线另起陈述，分母是片段级平均后的汇总，不是参考词数。

下表研究运动学分量从无到全量的渐进效果，行分别为无信号、位置加速度、位置速度加速度与全量二阶状态，列为 PQ ↑、FGAS ↑、ETE ↓ 与 MAIC ↑。

| Kinematic Signal | PQ ↑ | FGAS ↑ | ETE ↓ | MAIC ↑ |
| --- | --- | --- | --- | --- |
| None | 6.75 | 0.173 | 0.296 | 0.39 |
| 𝒓+ 𝒗 | 6.79 | 0.191 | 0.254 | 0.48 |
| 𝒓+ 𝒗+ 𝒂 | 6.86 | 0.202 | 0.229 | 0.56 |
| 𝒓+ 𝒗+ 𝒂+ ∥𝒗∥2 + ∥𝒂∥2 | 6.89 | 0.209 | 0.221 | 0.61 |

无信号行 PQ 为 6.75，FGAS 为 0.173，ETE 为 0.296，MAIC 为 0.39。加入 \(r+v\) 后四项变为 6.79、0.191、0.254 与 0.48，已同步改善。进一步加入 \(a\) 后变为 6.86、0.202、0.229 与 0.56，ETE 与 MAIC 改善更明显，符合加速度对撞击类突变敏感的预期。全量 \(r+v+a+‖v‖_{2}+‖a‖_{2}\) 行达到 6.89、0.209、0.221 与 0.61，为四行中最优。单调递增说明位置提供场景上下文，速度指示运动方式，模长直接标定强度，缺一不可。上升未必更好在此不适用，因为四项指标方向明确且误差项未给出跨零区间。

下表为视频分支 3 种运动注入方式的完整版式保留，包含方法名、AS ↑、FGAS ↑、ETE ↓、TrajError ↓ 与参数量 # Params，数值越大或越小为好依箭头判断。

| Method |  | AS ↑FGAS ↑ETE ↓TrajError ↓ |  |  | # Params |
| --- | --- | --- | --- | --- | --- |
| Tora-style [63] | 4.49 | 0.179 | 0.271 | 17.06 | 12.65B (+0.99B) |
| WanMove-style [8] | 4.44 | 0.184 | 0.251 | 13.91 | 11.66B (+590K) |
| Ours | 4.51 | 0.198 | 0.247 | 13.03 | 11.66B (+0) |

自研表示行 AS 为 4.51，FGAS 为 0.198，ETE 为 0.247，TrajError 为 13.03，参数量为 11.66B（+0）。Tora 风格行 AS 为 4.49，FGAS 为 0.179，ETE 为 0.271，TrajError 为 17.06，参数量为 12.65B（+0.99B），需额外约 0.99B 参数。WanMove 风格行 AS 为 4.44，FGAS 为 0.184，ETE 为 0.251，TrajError 为 13.91，参数量为 11.66B（+590K）。自研行在四项指标上均为三行最优且无需新增参数，优势来自原生隐空间直接搬运，避免稀疏信号经独立编码器衰减。原文完整 Table 3（本精简表未列出）另有混合流匹配的 AS 由 4.47 升至 4.61、FVD 由 811.8 降至 784.1、TrajError 由 12.94 降至 12.13 的陈述，此处仅转述正文，不与本表混判。

下图用同一拉箱提示对比长短轨迹，检验速度对声音的单调影响，适合与上表模长的作用对照理解。

[![原论文 Figure 5：Effect of motion speed on generated audio.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/e5e5238b9101/figure-5.png)

*论文图 5：同一拉箱提示下长轨迹与短轨迹对应的视频位移与频谱能量差异（原论文 Figure 5）。*

上排长红色箭头对应较快拖动，频谱在 0.7 秒后整体更亮，低频摩擦能量持续饱满。下排短红色箭头对应较慢拖动，频谱整体较暗，能量较弱。两排标注 ① ② ③ 均位于约 2.1 秒、3.4 秒与 4.6 秒，时间对齐可比。上排更响且音色略有差异，下排更轻，说明轨迹速度变化能同时反映在视觉位移与生成声音的响度与演变中。这正是运动学模长标定音频包络的直观证据，也解释全量二阶状态在 MAIC 上达到 0.61 的原因。

### 假设边界、未验证条件与复现前提

Tora3 的有效性依赖 3 条假设，输入轨迹准确且与文本意图一致，PAV 的自动标注经 SAM2 与 CoTracker3 跟踪足够可靠，运动学到声音的映射在训练分布内成立。若轨迹错误、遮挡严重或物体材质与声传播特性超出分布，轨迹先验只能保证运动跟随，不能保证物理完全正确。PAV 共 460k 个片段，覆盖平移、旋转、滑动、抛物运动、振荡、尺度变化与形变等模式，首帧经分割取质心再跟踪得到轨迹，只提供可扩展的运动学监督而非完整物理量测。原文未来工作亦指出需扩展到材质属性、接触动力学与三维声传播等更丰富的物理因素。所给材料未见附录。

PAV 的原始片段取自 VGGSound 、 ACAV-100M 、 OpenVid-1M 、 Pexels 与自采数据的高质量过滤子集，先用 Qwen3-VL 自动筛出主体呈现上述运动模式的片段，再对保留片段首帧用 SAM2 分割全部物体，并以每一物体的质心为起点调用 CoTracker3 跟踪得到轨迹标注。配对的视频描述与音频描述由 Qwen3-VL-8B-Instruct 与 Qwen3-Omni-Captioner 生成。

#### 未验证的部署与评测缺口

现有证据未覆盖多项关键条件，定量评测仅用 50 个视频覆盖多类运动模式与场景类型，未报告方差、置信区间与人工听测，音频质量完全依赖神经代理，缺少 MOS 或 ABX 对照。视频质量看 FVD 与美学分，运动跟随看调节轨迹与生成轨迹的距离，同步看 FGAS，物理相干看事件时刻误差与强度相关性，但长时生成、实时流式、前瞻窗口、延迟与显存均未验证，也未披露 RTF、TTFA 与采样步数。说话人分离标注在此不适用，任务中无谁在何时说话的转写需求，不存在译为日志模型的误读。温度等采样超参数缺值，原文未披露即不补。

原文把物理相干限定为三项可检验的关系，物体运动是否遵循轨迹层面的合理动力学，显著声音事件是否与运动或接触时刻对齐，音频强度是否随运动强度演变。事件时刻误差只在含离散事件的片段上计算，强度相关性只在含持续运动与连续声音演变的片段上计算，分母不同不宜直接合并比较，更不宜把合并趋势读成逐组结论。

#### 工程选型与复现清单

复现须区分三件事，代码是否公开、权重是否提供下载、系统是否可直接运行。当前仅知项目页面可访问，原文未说明三者状态，不可视为已公开。建议从 Ovi 检查点出发，按 30k 步、32 张 A100、全局批大小 32、AdamW 参数与 0.85 与 0.15 的损失权重复现，优化器一阶矩系数取 0.9，二阶矩系数取 0.999，权重衰减取 0.01，学习率取 \(4 \times 10^{-5}\)，混合精度用 BF16，梯度裁剪取 1.0。运动学归一化用 5,000 个样本统计，软掩膜高斯核取 0.5，门控初值取 -10，轨迹丢弃概率取 0.05。有演示时应以相同轨迹对比试听远近响度、撞击时刻与持续摩擦的演变，不编造听感描述，不虚构网址。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与视频帧率，仅披露梅尔频谱经音频变分自编码器编码、轨迹按采样视频帧做时间平均池化、帧间隔为 τ ＝ 1 ／ fps，以及高斯平滑 σ ＝ 0.5 的软掩膜过渡
- **训练与评测数据**：训练集 PAV 共 460k 个片段，筛选自 VGGSound、ACAV-100M、OpenVid1M、Pexels 与自采数据，覆盖平移、旋转、滑动、抛物线、振荡、尺度变化与形变，首帧经 SAM2 分割质心再经 CoTracker3 跟踪，描述由 Qwen3-VL-8B-Instruct 与 Qwen3-Omni-Captioner 生成，评测用 50 个代表性视频
- **算力与训练耗时**：从预训练 Ovi 检查点初始化，在 32 张 NVIDIA A100 上训练 30k 步，全局批大小为 32，采用 AdamW 与 BF16 混合精度，梯度裁剪为 1.0
- **核心超参数与配置**：优化器为 AdamW，β1 ＝ 0.9，β2 ＝ 0.999，权重衰减为 0.01，学习率为 4 × 10-5，运动学归一化统计来自 5,000 个随机训练样本，轨迹条件丢弃概率 p ＝ 0.05，门控标量 γ 初始化为 -10，视频与音频损失权重分别为 0.85 与 0.15，区域损失权重 λout ＝ λtraj ＝ 0.5，稳定常数 δ ＝ 10-8
- **推理速度与部署开销**：推理在 t ＝ 1 处用轨迹隐变量与高斯噪声的掩膜组合初始化去噪，原文未披露延迟、实时系数与显存占用
- **开源产物与协议状态**：项目页面 https：／／ali-videoai.github.io／tora3_page 本次可访问，原文未说明代码、权重与数据集是否公开下载，也未给出可直接运行的说明
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Tora3 在同表 5 方法中 FVD 784.1、PQ 7.09、FGAS 0.234、ETE 0.181、MAIC 0.63 五列按方向最优且 TrajError 12.13 优于 AVControl 19.95。

- 核心优势：将轨迹由视频独有控制提升为双模态共享运动学先验，视频无参数隐搬运与音频二阶运动学门控交叉注意力分工明确且无需新增大参数。

- 主要短板：AS 4.61、CLAP 0.44、PC 1.81 均不及 MOVA 对应 4.63、0.46、1.77，未实现通盘最优且混合流匹配使 MAIC 由 0.66 回落至 0.63。

- 主要短板：定量评测仅 50 个视频且听感仅用 AudioBox 等自动代理指标，未提供 MOS、CMOS 或 AB 偏好测试及听众数与统计检验。

- 主要短板：原文未给出视频帧率 fps、音频采样率、隐维度 d 具体数值与冻结更新范围，推理采样步数与成本亦未测量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
