---
title: "Detection of AI-Generated Stems Within Hybrid Human-AI Music"
date: 2026-12-15
draft: false
description: "整轨检测器无法区分混合生成，朴素先分离再检测因伪影扩散失效，并行融合混合分数与能量比显著改善但低能量人声仍有代价。"
tags: ["时频分析", "音乐", "音频深度伪造检测", "音乐源分离"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合人声与伴奏中谁被生成：从整轨检测到分声部判别"
paper_digest_original_title: "Detection of AI-Generated Stems Within Hybrid Human-AI Music"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-327"
paper_digest_workbench_source_sha256: "e834b302e625a702b09e52b594dce1c2d0c9b72a130e8408712ff8fb84ef9099"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_327.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Fp0KdCev1EqpgewdlSzheYkPuSMhtIKj&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "整轨检测器无法区分混合生成，朴素先分离再检测因伪影扩散失效，并行融合混合分数与能量比显著改善但低能量人声仍有代价。"
paper_digest_reader_sections: [{"heading":"混合音乐为何需要分声部判别：整轨二分类的能量依赖与政策需求","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条技术路线总览：朴素串联分离检测与并行融合能量比","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"合成混合与局部检测打底：编解码仿生成、目标增益与切片长度代价","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果：目标增益与能量估计方式如何决定真阳性率与假阳性率","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"朴素串联为何失效：分离后伪影扩散的混淆细节","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提：两路均衡先验之外的风险","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Deezer Research, Paris, France"],"name":"François Rigaud"},{"affiliations":["Deezer Research, Paris, France"],"name":"Gabriel Meseguer Brocal"},{"affiliations":["Deezer Research, Paris, France"],"name":"Benjamin Martin"},{"affiliations":["Deezer Research, Paris, France"],"name":"Romain Hennequin"}]
paper_digest_abstract_sha256: "171642c73e8db53102076e58ff9dd4285688771c987ed174c4d7b2cc42252737"
paper_digest_sidecars: {"citation.bib":{"sha256":"cb45f5f5a4b0b6c5658c9989b22ca6c10c165b4e1ab37b5c84c8309b49d842fd","url":"/audio-research-portal/client/papers/2026-12-15/conference-4a4d8546d8f9a548809dcfbd/citation.bib"},"citation.json":{"sha256":"c4f86d0cb4e8dcfa74d910359e7d0283b2008ef9bc10c27fcaff9682f4cf5f00","url":"/audio-research-portal/client/papers/2026-12-15/conference-4a4d8546d8f9a548809dcfbd/citation.json"},"citation.ris":{"sha256":"003d0f06aa925f10299510ac9d90fc6e37bea6da36aee7b6fe40185bd79ab73e","url":"/audio-research-portal/client/papers/2026-12-15/conference-4a4d8546d8f9a548809dcfbd/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"97f45de82bc39c9bf600c03b3358f57bcf47a895cca11fd2914f30e264459e36","url":"/audio-research-portal/client/papers/2026-12-15/conference-4a4d8546d8f9a548809dcfbd/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-327"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_327.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Fp0KdCev1EqpgewdlSzheYkPuSMhtIKj&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "60f3d33852027769334eaa90a4b943bbd27cba69ce3dc0c4e98e508f7920c7aa"
paper_digest_api_reader_plan_sha256: "e5e81614579232dbc4d7582aff54c0cf015576f9be2fe9b15f1d66be52346631"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "054d9883a5b4a7fda6ab624dd7a330bc577b347ecf5d2660b557546821de0c67"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "571ca747a326719eb2257a0417db6e09a3a5c3ec6fff6be0dfcf9d13529f0f2d"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c22bd2157e55280065398b443a9f9c6303c556eba2d44b39151bf0a30e56ba08"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"}]
paper_digest_primary_method: "时频分析"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "531767ff6caaeebece8d86032e49690590fc82f301399ca1fbb0dbc57be16a4d"
paper_digest_publication_view_derivation_sha256: "77a2ae893666f8e4bdd3e8e781af86200786c88e8f3267e0b278cebaf1c06f6a"
paper_digest_publication_view_article_sha256: "56e4255c159dce240f3083ccd04cadae9957493d57edc0fcfe1c2d023f5eb62f"
---

# 📄 混合人声与伴奏中谁被生成：从整轨检测到分声部判别

> 英文题目：*Detection of AI-Generated Stems Within Hybrid Human-AI Music*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-327`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_327.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Fp0KdCev1EqpgewdlSzheYkPuSMhtIKj&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- François Rigaud：Deezer Research, Paris, France
- Gabriel Meseguer Brocal：Deezer Research, Paris, France
- Benjamin Martin：Deezer Research, Paris, France
- Romain Hennequin：Deezer Research, Paris, France

## 📌 核心摘要

**问题与瓶颈：** 本文研究混合音乐中分轨（stem）级生成检测，分轨指混音中可独立混合的人声与伴奏层，任务是对每条分轨独立二分类判断其为人工录制还是 AI 生成。现有全曲二分类检测器依赖神经解码器中转置卷积引入的棋盘格伪影，在全生成音乐上准确率高，但面对人工与生成分轨线性混合的混合曲目时失效。失效根因在于混合保留了伪影却改变了其相对能量，检测器只能给出整曲分数，无法将分数归因到具体分轨。按目标增益不同，检测器或漏检弱能量生成分轨，或将整曲误标为全生成，而朴素的先分离再检测也因伪影在分离中扩散而不可靠。

**核心思路与方法架构：** 与最接近的先分离再对分离音频做检测的串行基线相比，实质增量是保留混音级局部检测分数而仅用分离估计分轨相对能量，再由轻量分类器融合两者实现并行推断，分离音频本身不再用于检测。沿一条 2 秒混音切片看，系统用局部检测器直接对混音输出生成概率 ft，同时对短时傅里叶变换幅度平方按频带求和得到目标与互补分轨能量并取比值得到 SNR，单位为 dB，两者拼接为 B + 1 维向量后由独立多层感知机估计后验概率，平均全曲切片概率后以大于 0.5 判为生成、否则判为真实，从而将整曲分数按能量条件解耦到分轨。训练更新对象仅为分轨多层感知机，局部混音检测器与 ht-demucs 复用而不重训，推理为离线整曲平均。

**关键实验与核心代价：** 在 MUSDB18-HQ 构建的 3,000 首混合曲目上，全局参考检测器在 FMA 测试集真阳性率（TPR，越高越好 ↑）为 99.79% 且假阳性率（FPR，越低越好 ↓）为 0%，但直接用于 0 dB 混合时被判为全生成的比例在生成人声组为 55.33% 而在生成伴奏组为 98.67%，显示伴奏主导高频伪影的不对称。在 2 秒切片检测中 TPR 为 99.139%，低于 10 秒的 99.733%；FPR 为 0.516%，高于 10 秒的 0.025%，显示缩短带来可测代价。分轨层面在 0 dB 混合 vr + ag 中，朴素基线对真实人声的 FPR 高达 94.7%，而所提并行方法在基于分离估计 SNR 时降至 26.2%，在 Oracle SNR 时进一步降至 9.1%，改善明显但仍有残留。代价是目标增益降低时两项指标均退化，且人声弱能量与高频贡献少导致伴奏更易检，本文未做人工主观听测，仅以检测准确性评价。

**适用边界与深读导览：** 结论仅在双分轨人声加伴奏、线性增益混合加峰值归一化、单编解码器 encodec 以 24 kbps 合成的代理生成条件下成立，未覆盖多分轨、母带处理、真实商用生成器与强后期变换下的部署表现。所用 ht-demucs 曾在同源 MUSDB18-HQ 上训练，SNR 估计可能偏乐观，且低能量分轨在极端分数下后验趋于 0.5 而无法区分全生成与混合，误报仍明显，实际使用需谨慎调参与申诉机制。论文未提供音频试听页，此处不虚构听感。值得深读的是混音分数中等而目标能量偏低时反而最具信息量的反直觉区，以及高频主导如何造成人声与伴奏检测难易分化。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/deezer/ismir26-hybrid-human-ai-music-detection> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 混合音乐为何需要分声部判别：整轨二分类的能量依赖与政策需求

近几年文本提示生成整曲的服务快速普及，流媒体目录中全生成音乐占比持续上升。已有工作表明，神经解码器中转置卷积留下的棋盘伪影具有体系结构依赖性，在 5 kHz 至 16 kHz 高频带内稳定可测，能够支撑全真与全生成整轨的高精度二分类。论文复现的参考检测器以自由音乐档案馆中等规模数据集训练，以原始录音为负类、以神经编解码重编码版本为正类，采用 70 / 30 随机划分且同一曲目的真实与重编码版本划入同一子集，在测试集上达到 99.79% 真阳性率与 0% 假阳性率，并在未见过的两路混合对照上保持完美区分。这一基础说明伪影信号本身可靠，但其判别范围仍停留在整轨层面。

#### 混合场景的界定与合成条件

现代制作平台提供类似工作站的交互界面，允许分别生成编排中的单层声部并与真实录音混音。论文将人机混合音乐限定在音频录制层面，不涉及歌词文本真伪与演唱录音真伪交叉的情形，并聚焦人声加伴奏两路线性混合。记人声为 \(v\)、伴奏为 \(a\)，下标 \(r\) 表示真实录制，下标 \(g\) 表示编解码仿真生成，由此构成生成人声加真实伴奏 \(v_g + a_r\)、真实人声加生成伴奏 \(v_r + a_g\)，以及全生成 \(v_g + a_g\) 与全真 \(v_r + a_r\) 两类对照。该设定覆盖仿真人声叠加真实乐队与真实演唱搭配生成伴奏两类突出场景。

合成基于 MUSDB18-HQ 数据集的 150 首曲目下混得到的人声与伴奏，采用 48 kHz 下 24 kbps 配置的神经编解码器对单路声部重编码以仿真生成。混音时目标声部增益取 -12 dB、-6 dB、0 dB、+6 dB 与 +12 dB 五档，另一路固定为 0 dB，再对混合做峰值归一化至单位幅度，未引入母带与复杂效果。全部组合共 150 × 4 × 5 即 3,000 首混合，为后续按能量比分组评估提供受控条件。先前工作称该仿真框架可泛化至多种编解码器与商业模型，本文仍以单解码器为起点并假设结论可迁移。

在任务边界上，论文区分了提示词层混合与音频层混合。已有曲库多为提示词层混合或整曲生成归属，未将真实录制与生成声部在音频层面混音。最接近的歌声真伪工作只判人声是否为仿冒，而本文对两路中每一路分别做是否生成的二分类，目标更具一般性。为获得更细时间粒度，参考检测器由整轨推广至短切片，分别在 10 秒、5 秒、2 秒与 1 秒块上重训，条件与整轨一致。真阳性率依次为 99.733%、99.693%、99.139% 与 96.86%，假阳性率依次为 0.025%、0.081%、0.516% 与 2.015%，说明极短切片仅见片段音频时退化明显，但仍保留可用信号。

#### 整轨分数在混合上的表现与不对称

直接把参考检测器用于混合曲时，生成路的伪影在混音后依然可测，但检出比例强烈依赖目标能量与声部类型。对 \(v_g + a_r\)，目标增益从 -12 dB 升至 +12 dB，被判为全生成的曲目比例从 12.0% 经 31.33%、55.33%、78.67% 升至 88.67%。对 \(v_r + a_g\)，同样五档分别为 97.33%、98.67%、98.67%、99.33% 与 100.0%，始终处于高位。论文将不对称归因于伴奏中打击乐在高频检测带占优，以及人声时域稀疏导致平均统计被稀释。因此整轨分数既会漏掉弱能量生成路，也会把含强能量生成路的混合误标为全生成，无法区分混合与全生成。

#### 两条技术路线的分工与评估口径

论文给出三点结论。第一，现有整轨二分类器无法可靠处理混合。第二，朴素串联流程先用音乐源分离再对分离声部分别检测，因伪影扩散而失效。第三，并行融合流程仅用分离估计相对能量，再把混合局部分数与分频带能量比送入轻量分类器，按时间平均得到整轨判别，显著优于朴素串联。评估统一采用真阳性率与假阳性率分组统计，阈值与能量单位全程保留，目标增益相等时的动作以 0.5 为界，高于 0.5 判生成，其余判为真实。下文先拆解合成数据与局部检测打底，再对比两条路线。

### 两条技术路线总览：朴素串联分离检测与并行融合能量比

实质增量在于保留伪影检测信号，替换伪影归属方式。朴素串联把音乐源分离输出的波形直接送入检测器，期望伪影被隔离到生成路。并行融合则只用分离估计每一时频块目标与互补路的能量比，把混合本身的局部生成分数 \(f_t\) 与多频带能量比 \(SNR^b_t\) 堆叠后送入分声部多层感知机。最近基线即全生成混音检测器，增量不改伪影物理来源，只改归属逻辑。信号规格为 48 kHz 采样与 24 kbps 编解码仿生成，检测带集中在 5 kHz 至 16 kHz ，能量比单位为 dB ，整轨判别阈值为高于 0.5 判生成。

下面以一首目标增益为 0 dB 的生成人声加真实伴奏混合曲为例，观察 150 秒至 190 秒内的变化。上方面板为波形，中方面板为局部检测分数，下方面板为融合后验，蓝色对应混合，橙色对应伴奏分离估计，绿色对应人声分离估计，有助于看清串联扩散与并行纠正的差异。

[![原论文 Figure 5：Illustration of the AI-generated stem detection for a hybrid track with generated vocals (vg +…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-5.png)

*论文图 5：同一首生成人声混合曲的时间过程对比：波形、局部混合与分离分数及融合后分声部后验（原论文 Figure 5）。*

上方面板中蓝色混合波形持续起伏，橙色伴奏分离估计全程存在，绿色人声分离估计在 177 秒后归零为直线，说明该时刻后仅伴奏发声而无人声演唱。中方面板中蓝色混合分数、橙色伴奏分离分数与绿色人声分离分数高度同步，多处同时接近 1.0 ，而按真实标签橙色伴奏应接近 0 ，证实生成人声伪影已扩散到分离伴奏。下方面板中蓝色人声后验全程维持高位，橙色伴奏后验维持低位，仅在人声间歇略有抬升，177 秒后蓝色回到 0.5 附近而橙色降至 0 ，与无信息先验及高能量比下确信真实的预期一致。

教学例子。取 1 秒 48 kHz 采样共 48,000 个采样点，先按 2 秒切片以 90% 重叠滑窗得到局部块，去掉极低能量静音块。对每一块计算混合分数 \(f_t\) ，其类型为 0 至 1 的生成似然，另对短时傅里叶变换幅度平方按频带求和得到能量比 \(SNR^b_t\) ，单位为 dB 。两者堆叠成 \(B + 1\) 维向量送入多层感知机，输出后验 \(p(v_g | f_t)\) 或 \(p(a_g | f_t)\) ，再对同一首曲目内所有块做时间平均，高于 0.5 判为该路生成，等于或低于 0.5 判为真实。此处无反向采样或检索库，融合指特征堆叠，平均指轨内时间平均而非跨曲目宏平均，特征维度等未披露细节如实缺省。

### 合成混合与局部检测打底：编解码仿生成、目标增益与切片长度代价

混合数据由音乐源分离数据集 MUSDB18-HQ 的 150 首曲目合成，每首先下混为孤立人声 \(v\) 与伴奏 \(a\) 。用编解码器以 48 kHz 下 24 kbps 配置分别对声部做自动编码，以此仿真生成路的解码伪影。原文依据先前工作称该仿真在 3 种编解码器及商业模型上检测稳健，故以单一解码器搭建可扩展框架。4 种混合类型与五档目标增益交叉得到 3,000 首混合，混音为线性叠加加峰值归一化，未涉及母带处理。每首时长不等，首尾静音后续会被剔除，避免不可靠估计。

全生成检测器先在免费音乐档案库中等规模子集的 70% 训练与 30% 测试划分上从零训练，真类为原始音频，假类为同曲目自动编码版本，测试真阳性率为 99.79% 且假阳性率为 0% 。为获得时间粒度，又在 10 秒、 5 秒、 2 秒与 1 秒切片上重训局部检测器。在 2 秒切片检测中真阳性率为 99.139% ，低于 10 秒的 99.733% 。假阳性率为 0.516% ，高于 10 秒的 0.025% ，显示缩短带来可测代价。1 秒时进一步退化至真阳性率 96.860% 与假阳性率 2.015% ，真阳性率越高越好而假阳性率越低越好。

下面观察融合分类器在单频带 5 kHz 至 16 kHz 下学到的后验曲面。左方面板为人声生成后验，右方面板为伴奏生成后验，横轴为混合分数的对数几率 \(logit(f_t)\) ，纵轴为目标能量比 \(SNR_t\) 单位为 dB ，颜色由深蓝到深红对应 0.0 至 1.0 ，虚线框出四个可解释区域。

[![原论文 Figure 4：Trained posteriors for the generated vocals (left) and accompaniment (right) detection models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9657254a199c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9657254a199c/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 4：融合分类器学到的决策曲面：混合分数对数几率与目标能量比决定生成后验（原论文 Figure 4）。*

左方面板高能量比上方区域中，混合分数为负时后验接近 0 ，为正时接近 1 ，说明目标主导时混合判别直接转移。中间能量比为负而混合分数居中时出现深红高后验孤岛，对应第二区域，此时弱能量目标很可能生成。右方面板同样存在该孤岛但位置更低。当混合分数极高而能量比很低时两面板均回到 0.5 附近，对应第三区域，源于四类均衡的无信息先验。当混合分数极低而能量比很低时左方面板停留在 0.5 附近，右方面板则降至 0 ，对应第四区域，原文解释为鼓组高频伪影难以被人声掩盖。该不对称与人声难检伴奏易检一致，低能量加极端分数即为难样本。

### 主结果：目标增益与能量估计方式如何决定真阳性率与假阳性率

评测限定在上述合成混合上，划分在曲目层级执行，同一首曲目的全部混合变体进入同一集合，采用 70% 训练与 30% 测试的 10 次交叉验证。指标为真阳性率 TPR 越高越好与假阳性率 FPR 越低越好，按目标增益分组统计而非跨增益混池。局部块取 2 秒长与 90% 重叠，剔除平均约 5% 的极低能量静音块，整轨分数为块后验的时间平均，高于 0.5 判为生成，等于或低于 0.5 判为真实。公平性前提是分离模型曾在同数据集上训练，能量估计可能偏乐观，母带与多路场景均未覆盖。

下面对比 3 种能量使用方式随目标增益的变化。左列为人声预测，右列为伴奏预测，上行为真阳性率，下行为假阳性率，横轴均为目标增益从 -12 dB 至 +12 dB 。蓝色为朴素串联，橙色为分离估计能量比，绿色为 Oracle / 理论上限能量比，橙绿柱附带 10 次划分的误差线。

[![原论文 Figure 2：TPR (top) and FPR (bottom) metrics for vocals (left) and accompaniment (right) AI-generated stem…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-2.png)

*论文图 2：不同目标增益下人声与伴奏检测的真阳性率与假阳性率及三种能量使用方式对比（原论文 Figure 2）。*

左侧人声上方面板中，目标增益为 -12 dB 条件下蓝色柱真阳性率明显低于橙色与绿色柱，后者维持高位，增益升至 +12 dB 后三者差距缩小。左侧人声下方面板中蓝色柱假阳性率在各增益下均维持高位，橙色与绿色柱随增益升高逐步下降，且绿色柱在低增益下略低于橙色柱。右侧伴奏上方面板中三者在各增益下真阳性率均处于顶部附近，差异很小。右侧伴奏下方面板中目标增益为 -12 dB 条件下蓝色柱假阳性率显著高于橙绿两柱，后两者维持低位，增益升至 0 dB 以上后橙绿两柱趋近于零而蓝色柱仍明显高于零。该形态说明伴奏因高频能量占优而易检，人声在低能量时难检，融合大幅降低误报但未完全消除。

代价集中在低能量人声与能量估计误差。Oracle / 理论上限总体上优于分离估计，说明分离误差直接转化为误报，在人声低增益下差距较明显。伴奏在各增益下相对易检，而人声低增益假阳性率仍偏高，可视为未胜出项。原文未报告人工听测，仅用真阳性率与假阳性率，听感层面无从判断。方差由 10 次划分误差线给出，朴素串联无误差线。失效案例为低能量比加极端混合分数，此时低能量路后验无信息，无法区分全生成与单路高能量生成。

### 朴素串联为何失效：分离后伪影扩散的混淆细节

朴素串联先用混合变压器分离模型 ht-demucs 对混合做两路音乐源分离，再把全局参考检测器分别用于分离人声与分离伴奏，各自输出是否生成的分数。该流程假设伪影能被分离隔离到生成路，且分离本身不引入类似伪影。所用分离模型含编码解码与转置卷积，自身也可能引入类似伪影，需定性排查。训练侧检测器在全生成混音上训练，分离模型参数冻结不重训，推理侧对分离波形逐路打分，不使用能量比融合。

下面细看目标增益为 0 dB 时朴素串联在 4 种混合下的混淆情况。左方面板为人声预测，横轴为预测为真实人声 \(v_r\) 或生成人声 \(v_g\) 。右方面板为伴奏预测，横轴为预测为真实伴奏 \(a_r\) 或生成伴奏 \(a_g\) 。纵轴四行自上而下为全真、真实人声加生成伴奏、生成人声加真实伴奏与全生成，绿色为正确而红色为错误。

[![原论文 Figure 1：Confusion matrices for the naive stem detectors for all mixing cases with target gain 0dB.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e22efb9c7dda/figure-1.png)

*论文图 1：目标增益为 0 dB 时朴素先分离再检测在四种混合类型下的人声与伴奏混淆情况（原论文 Figure 1）。*

左方面板第二行真实人声加生成伴奏中，仅 5.3% 被正确判为真实人声，94.7% 被误判为生成人声，假阳性率极高，说明生成伴奏伪影已扩散到分离人声。左方面板第三行生成人声加真实伴奏中 76.0% 正确而 24.0% 漏判。右方面板第二行真实人声加生成伴奏中 98.7% 正确，第三行生成人声加真实伴奏中 62.0% 正确而 38.0% 误判为生成伴奏。全真首行两面板均为 100.0% 正确，全生成末行分别为 98.7% 与 100.0% 正确。该形态表明朴素串联无法区分真实人声加生成伴奏与全生成，也难区分生成人声加真实伴奏与全生成。

同一 0 dB 生成人声任务下，并行融合把真实人声加生成伴奏行的误报从 94.7% 降至分离估计时的 26.2% ，Oracle / 理论上限时进一步降至 9.1% ，同时保持对生成人声行的高检出。改进源于不再信任分离波形的伪影归属，仅信任其能量估计。原文未验证的对照包括更换分离架构、在混合上重训分离模型，或在分离声部上重训分声部检测器，故多因素同变时只报联合差异，不把全部增益归于单一模块。定性上分离模型自身转置卷积也可能引入伪影，但 177 秒后无人声时分离分数回零，说明本次未主导误差。

### 假设边界、部署代价与复现前提：两路均衡先验之外的风险

本研究限定在人声加伴奏两路线性混合，目标增益仅五档并做峰值归一化至单位幅度，未包含母带、均衡或动态处理。生成仿真仅用单一编解码器自动编码，虽先前工作称可泛化至多种编解码器与商业模型，但真实分层生成工具的音色衔接与编排连贯性仍未验证。四类混合在训练中均衡出现，低能量加极端分数时后验自然回到 0.5 附近，该无信息先验依赖类别平衡，实际目录分布不同时需重新校准阈值与先验。评估按曲目划分做 10 次 70 / 30 交叉验证，同一曲目的全部混合变体划入同一子集，避免同一录音泄漏至测试端。

任务范围限定在录音层面的混合，人声与伴奏各自独立判断是否生成，歌词文本是否生成与录音是否生成交叉搭配的情形不在本研究范围内。两种典型情形为生成人声叠加真实伴奏，以及真实人声搭配生成伴奏。检测依据为解码器转置卷积引入的棋盘格伪影，其在 5 kHz 至 16 kHz 高频段更易显现，伴奏中打击乐成分在该频段占优而人声随时间稀疏，因而相同目标增益下两路可检性不对称。

并行结构分工明确，混合端局部检测给出当前短块是否含生成伪影的分数，分离端仅估计目标路相对其余路的时频能量，不再把分离后波形直接送入检测器，从而避开伪影向各分离路扩散的问题。难样本集中在目标路能量持续偏低而混合分数取极值的情形，此时低能量路后验趋于无信息取值，难以区分全生成与仅高能量路生成，这也解释了人声路整体弱于伴奏路的原因。

#### 能量估计的乐观性与稳健性边界

相对能量的估计依赖音乐源分离，论文使用混合变压器分离模型完成两路分离。原文明确提醒，该分离模型曾在同数据集上训练，局部能量估计可能偏乐观，需异源数据重训或采集新库复核。分离估计计算代价较高，原文提出可用低分辨率能量估计替代，但未给出延迟、实时率或显存数据。常见脆弱变换如采样率转换、变调与变速均未评测，而短切片本身已显示退化，1 秒块真阳性率为 96.86% 与假阳性率为 2.015%，明显弱于 10 秒块的 99.733% 与 0.025%。

轻量分类器为 5 个隐层各 32 个线性单元加修正线性激活，输出层用 S 形函数，损失为二元交叉熵。输入为混合分数加 16 个 1 kHz 宽频带能量比共 17 维，定性分析另用 5 kHz 至 16 kHz 单频带。推理按 2 秒块 90% 重叠滑窗，去静音后逐块打分再时间平均，平均去除每轨约 5% 的首尾静音块，高于 0.5 判生成，等于或低于 0.5 判为真实。去静音因混合分数与能量比在静音块不可靠，训练与测试均执行该步骤。

论文正文提到代码仓库链接，读者可按页面说明查阅复现脚本。优化器、学习率、批大小与硬件耗时等细节在所给材料中未展开，附录方面所给材料未见附录。原文还提出后续可为每路学习专属检测模式，或在计算能量比的频带上分别学习局部分频带混合检测，以获得更极端的混合分数并改善低能量声部的可分性，这些方向在所给材料中仅为设想而未实测。

#### 使用定位与后续方向

检测器被定位为提升透明度与目录监测的辅助手段，而非唯一答案。原文提醒其易错、不鲁棒且基于简化场景，性能尚不算高且假阳性偏多，尤其低能量人声更难判别，使用时需谨慎调阈值并保留申诉通道，避免对真实艺人造成不利影响。实际部署应限定在已验证的人声加伴奏场景，结合能量比与混合分数解释整轨标签，而不只看单一分数。局部逐块后验可作为支撑统计，帮助解释整轨判别，例如仅伴奏活动时生成人声后验回到 0.5 附近而生成伴奏后验降至接近 0。在两路之外多路混合时能量比需相对其余所有路定义，组合复杂度上升，时序建模、分频带混合检测与分声部检测模式学习可能是后续方向。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 48 kHz ，编解码仿生成码率 24 kbps ，局部块长覆盖 10 秒、 5 秒、 2 秒与 1 秒，主实验用 2 秒块 90% 重叠，能量比用 0 kHz 至 16 kHz 内 16 个 1 kHz 宽频带，定性分析另用 5 kHz 至 16 kHz 单频带，混音峰值归一化至单位幅度，延迟与实时率原文未披露
- **训练与评测数据**：全生成检测器用免费音乐档案库中等规模子集原始与自动编码版本按 70% 训练与 30% 测试划分训练，混合实验用 MUSDB18-HQ 的 150 首曲目下混为人声与伴奏，四种混合类型与五档目标增益交叉共 3,000 首混合，融合分类器按曲目层级做 10 次 70% 训练与 30% 测试交叉验证并剔除约 5% 静音块
- **算力与训练耗时**：原文未披露训练与推理所用 GPU 与 CPU 型号数量、训练步数与耗时
- **核心超参数与配置**：融合分类器为 5 个隐层各 32 个线性单元加修正线性激活，输出层用 S 形函数，损失为二元交叉熵，输入为混合分数加能量比共 B 加 1 维，主实验 B 为 16 ，整轨时间平均高于 0.5 判为生成，等于或低于 0.5 判为真实，优化器学习率批大小等原文未披露
- **推理速度与部署开销**：原文未披露实时率延迟吞吐与显存数据，仅称基于分离的能量估计计算代价高，可能用低分辨率估计替代，推理按 2 秒块 90% 重叠滑窗加时间平均执行
- **开源产物与协议状态**：论文正文给出代码仓库链接并称可复现全部实验，本轮资源检查显示该链接可达但类型标为第三方，公开状态以仓库页面为准，权重与数据下载状态原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 0 dB 真实人声子组将朴素基线 94.7% 误报降至 MSS 的 26.2% 且 Oracle 达 9.1%，生成人声召回从 76.0% 提至 92.2%。

- 核心优势：提出保留混音级局部伪影分数并仅用分离估计多带能量比的并行融合，以 B+1 维向量与独立 MLP 实现分轨后验解耦。

- 核心优势：在五档目标增益与 10 秒至 1 秒切片对照中揭示伴奏主导不对称与时长缩短代价，趋势可核对但 2 秒相对 10 秒已退化。

- 主要短板：全部结论基于单种 encodec24 kbps 代理合成，对 Suno 与 Udio 等商用模型混合稳健性未实测而仅引文献推测。

- 主要短板：所用 ht-demucs 曾在同源 MUSDB18-HQ 上训练，局部 SNR 估计可能偏乐观，需换数据重训验证。

- 主要短板：10 次曲目级划分未报告均值方差与显著性检验，图 2 未给数值表，MSS 人声误报仍残留 26.2% 且低增益退化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
