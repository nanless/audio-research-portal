---
title: "MULTI-SCALE LATENT TRAJECTORY MODELLING FOR AUDIO TEXTURE SYNTHESIS"
date: 2026-11-28
draft: false
description: "针对音频纹理长期结构与局部随机难以兼顾的问题，论文以高斯低通慢快分解加变分自编码器与自回归高斯在冻结编码器潜在空间中建模，以分类型平均 FAD 0.939 接近隐扩散 0.918 并大幅优于单尺度 3.572 ，代价是仅验证三类环境纹理且无人工听测与长期漂移分析。"
tags: ["自回归模型", "变分自编码器", "环境声", "音频生成"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多尺度潜在轨迹建模如何实现高质量可延长的音频纹理合成"
paper_digest_original_title: "MULTI-SCALE LATENT TRAJECTORY MODELLING FOR AUDIO TEXTURE SYNTHESIS"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023913"
paper_digest_workbench_source_sha256: "b0878c88dae8a7083712b578430208e972c2927b76e1645bb6f56f1b78f5d145"
paper_digest_workbench_record_url: "https://zenodo.org/records/24023913"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24023913/files/Paper_155.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频生成"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频纹理长期结构与局部随机难以兼顾的问题，论文以高斯低通慢快分解加变分自编码器与自回归高斯在冻结编码器潜在空间中建模，以分类型平均 FAD 0.939 接近隐扩散 0.918 并大幅优于单尺度 3.572 ，代价是仅验证三类环境纹理且无人工听测与长期漂移分析。"
paper_digest_reader_sections: [{"heading":"音频纹理为何需要显式区分缓慢结构与快速随机细节","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多尺度潜在轨迹合成的全景流程与 1 秒信号张量追踪","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"高斯低通分解与慢快双模型如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练目标、冻结边界与实现配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"分布相似性与感知统计距离揭示的质量与身份保持","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现核对与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Technological University of Dublin, Dublin, Ireland"],"name":"DEES, Aaron"},{"affiliations":["Technological University of Dublin, Dublin, Ireland"],"name":"MCKEEVER, Susan"},{"affiliations":["Technological University of Dublin, Dublin, Ireland"],"name":"O'LEARY, Seán"}]
paper_digest_abstract_sha256: "8ee31ea07e6b60f0d57ca156d8c14df7d541d26cbdf478a652412b606d3ca25d"
paper_digest_sidecars: {"citation.bib":{"sha256":"6da66171a56e5777611e3d3e03234f6b0e3bab6b9167c660942c94d83c86205a","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a04985c039e2dcae97be0a0/citation.bib"},"citation.json":{"sha256":"16953ed1aef9734f7b53825cc8f82d6c4f1beb066c60501bdf83cfdb5d2bbd81","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a04985c039e2dcae97be0a0/citation.json"},"citation.ris":{"sha256":"ea65a3c001de70dd380ee6e93ff603156a75a4afa3d67e7da46bcf2335ddec89","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a04985c039e2dcae97be0a0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"93d034ffab6525e2d66e881b0e86556d5ddf882d4d3054cc145840d74bcbcd2b","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a04985c039e2dcae97be0a0/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023913"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24023913"
paper_digest_conference_doi: "10.5281/zenodo.24023913"
paper_digest_conference_record_url: "https://zenodo.org/records/24023913"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24023913/files/Paper_155.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "29752bbead6f964777ae05cf318ce26db1b01f10accbc7ddc1416518d6f63b9b"
paper_digest_api_reader_plan_sha256: "0a070624d82aa5f9981b6dfc0989610c8e2674cd4acc685d78e5a8c24d9d4813"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e2c60db01e3302e277706bf31ce1113996c29af92eb00f159900064941d23e35"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "95703471f547e6afb7a1a482c36875663840402b2fb34ac5acd1bc8a097f4991"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b84bce35f12522cda72a23e3f2f81ee3cd8ff78796751acc42623c55abdf905e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "92b40b0aebbfb8676baba960dd25131065fdc42547ab8abc2ea76ca542584f20"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.vae","label":"变分自编码器"},{"facet":"signal","id":"signal.environmental","label":"环境声"},{"facet":"task","id":"task.audio-generation","label":"音频生成"}]
paper_digest_primary_method: "变分自编码器"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "ac79a977940c8e16d3275ff1fdbec1a412d4c933980f42b010f1149c955a812a"
paper_digest_publication_view_raw_page_sha256: "5b9ea10444f099f83efaea78853f31e657d8d7f948cc5bee9177f70298020aa5"
paper_digest_publication_view_derivation_sha256: "e6964a7674171d618bc7e274e9e69e944370529a0281da998d1a953c55df3554"
paper_digest_publication_view_article_sha256: "342354ef7ec13a7353ceee556c642da31b05a67b4ab17bff43eae3f6b6d5755b"
---

# 📄 多尺度潜在轨迹建模如何实现高质量可延长的音频纹理合成

> 英文题目：*MULTI-SCALE LATENT TRAJECTORY MODELLING FOR AUDIO TEXTURE SYNTHESIS*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023913`
> DOI：`10.5281/zenodo.24023913`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24023913) · [官方 PDF](https://zenodo.org/api/records/24023913/files/Paper_155.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- DEES, Aaron：Technological University of Dublin, Dublin, Ireland
- MCKEEVER, Susan：Technological University of Dublin, Dublin, Ireland
- O'LEARY, Seán：Technological University of Dublin, Dublin, Ireland

## 📌 核心摘要

**问题与瓶颈：** 音频纹理合成要求由一段上下文声景生成听感连贯且可延长为任意时长的同类纹理，输入为 44.1 kHz 采样波形，输出为同采样率的延续波形。本文把建模放在预训练神经音频编解码器 Music2Latent 的隐轨迹上，其 4096 倍压缩把 30 秒音频变为 321 帧隐序列，帧率约 10.8 Hz，隐动态上限约 5.4 Hz。现有单尺度直接预测路线把秒级起伏与帧间随机混在一起建模，难以同时保持长期结构与局部细节，而隐扩散路线需多步迭代采样且难以直接操控演变过程。传统统计纹理合成又假设平稳，只复现时均特性而忽略动态纹理的长期演变，导致延续段纹理身份漂移。

**核心思路与方法架构：** 与直接预测完整隐轨迹的单尺度基线相比，本文唯一增量是用核宽 15 的高斯低通把隐轨迹近似拆为慢结构分量与快残差分量，并分别用变分自编码器和条件自回归高斯建模，其余编解码器保持冻结。编码上下文经 Music2Latent 得到隐序列后，低通滤波得到平滑慢轨迹，相减得到快残差，推理时慢模型先由 10 秒上下文生成 5 秒慢延续，快模型再逐帧结合慢帧、前一残差与时间嵌入经循环网络输出对角高斯均值与方差并采样，两者相加后经解码器重建波形。慢变分自编码器以双向门控循环单元编码上下文慢轨迹为高斯隐变量 e，经重参数化采样后结合学习的时间嵌入由循环网络解码慢延续，隐变量 e 构成可插值的连续控制接口，快自回归模型则在慢条件下建模局部随机性，实现结构与变化的解耦。两模型分阶段训练，先训慢模型再训快模型，编解码器全程冻结，任意长生成靠把已生成慢轨迹拼回上下文并滑动窗口递归延长，论文未分析递归误差累积。

**关键实验与核心代价：** 在自建 Freesound 环境纹理集的 10 秒上下文延续 5 秒任务上，以 VGGish 嵌入计算的 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）显示，联合训练的多尺度模型平均 1.430 低于单尺度模型的 3.572，其中海浪 1.396 对 2.825、雷声 1.5298 对 3.2678、雨声 1.364 对 4.623。分类型训练的多尺度模型进一步降至平均 0.939，与隐扩散基线 LDM 的 0.918 接近可比，其中海浪 0.882 对 0.754、雷声 0.852 对 1.271、雨声 1.080 对 0.728，即海浪与雨声列最低为 LDM，雷声列最低为分类型多尺度，平均列最低仍为 LDM。纹理身份保持以耳蜗包络矩、通道间相关、调制功率与调制相关四类概要统计的上下文距离衡量，多尺度延续在海浪与雷声上接近参考延续的归一化距离 1，雨声偏离较大，而 LDM 在雨声边际矩与跨带相关上偏离更显著，白噪声距离则远大于 1，但以上均为客观统计距离，原文未提供人工主观平均意见分（Mean Opinion Score，MOS，越高越好 ↑）听测。核宽 9 到 25 的分解分析支撑了核宽 15 的选择，联合训练劣于分类型训练则暴露了泛化代价，而慢模型单次前向加快速模型自回归的效率优势仅为定性描述，原文未实测延迟、吞吐或实时因子（Real-Time Factor，RTF，越低越好 ↓）。

**适用边界与深读导览：** 结论仅在 3 类环境纹理、海浪、雨声与雷声的人工精选高质录音及 5 秒短延续客观指标上成立，未覆盖长时递归漂移、含次级声源的野外录音、多样纹理泛化与真实听感验收。慢隐变量 e 的线性插值仅以补充网页试听展示频谱能量与时序的平滑过渡，未能量化可控性，试听时可对照该网页比较基线现象。欲深究加性拆分假设、低频能量比、谱平坦度与去相关滞后如何支撑核宽选择，以及慢快损失与在补实验细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://aaron-dees.github.io/multi-scale-latent-trajectory-model/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyCSLParis/music2latent> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/gudgud96/frechet-audio-distance> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/archinetai/audio-diffusion-pytorch> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频纹理为何需要显式区分缓慢结构与快速随机细节

音频纹理指海浪、雨声、雷声这类具有局部起伏但长期统计相对稳定的声音，常见于影视、游戏与装置艺术营造的沉浸环境。传统流程依赖实地录音或拟音采集的固定片段，剪辑循环难以实现长时间演变与灵活操控。神经音频合成近年能生成高质量短片段，但在纹理延续中如何保持长期连贯仍是难点，直接决定了连续声景是否可信。

本论文把任务定义为给定 10 秒上下文音频，生成随后 5 秒延续，并经滑动窗口递归延长至任意时长。已有路线各有瓶颈，基于时间平均统计的再合成假设平稳，忽略长期演变；短片段重合成只关注局部感知相似；语音与音乐中的分层循环模型虽捕捉长短依赖，但未与压缩潜在表示结合；隐扩散修复可在掩码区迭代生成，却需多次采样且难以直接操控时间演变。

从信号角度看，纹理潜在轨迹同时包含缓慢的结构起伏与快速的随机调制。若用单一尺度直接预测完整轨迹，两种动态会被混在同一动力学中学习，导致延续质量下降。实验所用编码器把 44.1 kHz 波形压缩 4,096 倍，潜在帧率约为 10.8 Hz，有效变化限制在约 5.4 Hz 以下，快速分量对应的是纹理层面的随机调制，而非音频率细节，后者由解码器负责重建。

为此，论文提出把编码器潜在轨迹经高斯低通分解为慢速结构与快速残差的近似加和，分别用变分自编码器建模长期演变，用条件自回归高斯模型生成局部随机细节，两者相加再解码。实验在海浪、雨声与雷声 3 类人工精选数据上，对比单尺度直接预测与隐扩散修复，以分布相似性与感知摘要统计距离检验质量与身份保持。

合成执行顺序为先由慢速模型依据编码后上下文生成慢速轨迹，再由快速模型以慢速轨迹为条件逐时刻生成对应残差，两者相加得到完整潜在轨迹后由解码器重建波形，并经滑动窗口递归延长至任意时长。慢速模型把上下文映射为高斯隐变量并结合时间嵌入解码延续，使隐变量收拢长期结构并支持插值探查；快速模型融合当前慢速样本与上一时刻残差输出对角高斯参数并采样推进，因而同一结构可对应多种随机实现。

训练分阶段进行，先以均方误差与速度损失加散度正则优化慢速模型，收敛后再以负对数似然优化快速模型并配合按计划的教师强制，使结构学习不受随机细节干扰。数据覆盖海浪、雨声与雷声 3 类纹理，每类 450 段 30 秒录音，共 1,350 段约 11.25 小时，切分为 14,850 条序列，上下文与生成长度分别对应 107 与 53 个潜在步。编码器采用公开实现与权重，分解内核取 15 以兼顾结构保留与随机分离，慢速隐变量形成紧凑连续表示，为后续操控长期演变留出接口，评估兼顾分布相似与身份保持。

### 多尺度潜在轨迹合成的全景流程与 1 秒信号张量追踪

与最近的单尺度基线相比，实质增量是保留冻结的预训练编码器与解码器，替换整体直接预测为慢快分离建模。信号规格为采样率 44.1 kHz ，压缩比 4,096 ，潜在帧率约为 10.8 Hz ， 30 秒录音对应 321 个潜在步，上下文 10 秒对应 107 步，生成 5 秒对应 53 步。潜在特征维度 D 原文未披露，目标是从上下文慢轨迹生成合理慢延续，再条件生成快速残差。

下图为论文提出的纵向流程示意，阅读时请沿箭头自上而下追踪主路径。顶部为上下文波形，中部依次为编码器、低通滤波器、慢速模型与快速模型，底部为求和与解码器及生成波形。注意慢速生成用实线、快速生成用虚线汇入求和，两路标注有助于看清结构与变化的分离位置，以便在进入张量追踪前建立整体印象。

[![原论文 Figure 2：Overview of our proposed modeling approach](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/798f95d13584/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/798f95d13584/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 2（完整原页）。

*论文图 2：从上下文波形经编码低通双速率生成求和解码到延续波形的纵向流程（原论文 Figure 2）。*

像素显示顶部波形经编码器输出序列 \(z_{1:T_{ctx}}\) ，再经低通滤波器得到慢序列 \(z^{slow}_{1:T_{ctx}}\) 。慢速模型生成 \(\hat{z}^{slow}_{1:T_{g}}\) ，快速模型生成 \(\hat{z}^{fast}_{1:T_{g}}\) ，两者在求和处相加为 \(\hat{z}_{1:T_{g}}\) 后送入解码器，底部输出延续波形。图中慢速路径为实线连接，快速路径为虚线连接，最终汇合点清晰，左右两侧包络提示了编码与生成的阶段划分。

以 1 秒海浪片段为例， 44,100 个采样点经冻结编码器压缩为约 11 个潜在帧，每帧为 D 维向量。高斯低通以核尺寸 15 提取慢分量，残差即快分量。推理时慢速模型一次前向由 107 步上下文慢轨迹生成 53 步慢延续，快模型逐帧结合当前慢帧、上一残差与学习时间嵌入，经循环网络输出对角高斯参数并采样 53 步。两路相加得完整潜在延续，经解码器重建 5 秒波形，滑动窗口追加后可递归延长。

执行路径上慢分量为单次前向，快分量为 53 步自回归，显著轻于隐扩散对掩码区的多步迭代去噪。原文未披露延迟、 RTF 与显存开销，也未量化递归延长时的误差累积，长期漂移特征留待未来工作。这一效率与可解释性差异是理解实验权衡的关键前提。

### 高斯低通分解与慢快双模型如何分工

分解起点是近似加和 \(z_{T} = z^{slow}_{T} + z^{fast}_{T}\) ，其中慢分量由高斯低通滤波得到，快分量定义为残差。论文明确指出编码器潜在空间非线性，因此该拆分是工作近似而非精确结构分解。慢快是相对潜在帧率约 10.8 Hz 而言，轨迹变化上限约 5.4 Hz ，快分量刻画纹理随机调制，音频率细节仍由解码器重建，不可误解为波形高频。

下图用 3 组柱状图检验不同核尺寸下的分离效果，横轴为核尺寸 3.0 、 9.0 、 15.0 、 25.0 与 51.0 ，纵轴为指标数值，图例区分原始、慢速与快速 3 组柱。左侧为低频能量比，中间为谱平坦度，右侧为去相关滞后。阅读时先看横轴核增大方向，再对比同组内三色柱的高低分化。

[![原论文 Figure 1：Analysis of trajectory decomposition across Gaussian filter kernel sizes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/6d52d4d02eeb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/6d52d4d02eeb/figure-1.png)

*论文图 1：高斯核尺寸对慢快分解统计特性影响的三组柱状对比，核尺寸 15 为所选平衡点（原论文 Figure 1）。*

像素显示左侧慢速柱随核增大从约 0.45 升至近 1.0 ，原始柱稳定在约 0.32 ，快速柱在 15.0 前几乎为零。中间慢速柱接近零，原始柱约为 0.44 ，快速柱从约 0.14 升至约 0.47 。右侧慢速柱从约 15 升至约 42 ，原始柱约为 12 ，快速柱始终在 3 以下。核尺寸 9 - 25 区间两分量弱相关且特性分明，论文选取 15 以兼顾长期结构保留与随机变化隔离。

慢速模型目标是由长度 \(T_{ctx}\) 为 107 步的上下文慢轨迹生成长度 \(T_{g}\) 为 53 步的慢延续。编码器为双向 GRU 加线性投影，输出高斯参数 \(\mu_{e}\) 与 \(\log \sigma^{2}_{e}\) ，经重参数化 \(e = \mu_{e} + \sigma_{e} \cdot \epsilon\) 采样，其中 \(\sigma_{e} = \exp(0.5 \log \sigma^{2}_{e})\) ， \(\epsilon\) 服从标准正态。解码器将潜在向量 \(e\) 与学习时间嵌入结合，经循环网络逐步输出，有望以紧凑连续表示支撑插值与操控。

快速模型目标是生成与已生成慢轨迹对应的残差序列，其条件分布分解为 \(T_{g}\) 步连乘，每步条件于此前残差与全部慢轨迹。每步输入当前慢帧、上一残差与时间嵌入，经循环网络输出对角高斯均值 \(\mu_{i}\) 与 \(\log \sigma^{2}_{i}\) ，再经 \(\hat{z}^{fast}_{i} = \mu_{i} + \sigma_{i} \cdot \epsilon\) 采样。该设计显式分离结构与变化，使同一纹理可有多样随机实现。

### 两阶段训练目标、冻结边界与实现配置

为稳定学习，慢速与快速模型分阶段训练，先独立训练慢速变分自编码器至收敛，再以慢分量为条件训练快速模型。潜在轨迹来自预训练神经音频编解码器 Music2Latent ，该编码器将 44.1 kHz 波形压缩 4096 倍，潜在帧率约 10.8 Hz。原文仅说明使用官方实现与权重，未说明微调编解码器。详细慢快结构图载于补充网页，正文只给出模块功能与损失形式。

慢速模型以长度为 107 步的上下文慢分量为输入，经双向 GRU 与线性投影输出高斯分布参数均值与对数方差，再经重参数采样得到潜在表示。解码时将该表示与学习时间嵌入结合，经循环神经网络生成长度为 53 步的慢速延续。该设计促使潜在变量捕捉长期结构，形成连续紧凑表示，为后续插值探查提供接口。

慢速目标由重建项与 KL 正则组成，重建项为位置均方误差与速度均方误差的加权和，速度项惩罚相邻帧差分 \(\Delta z_{t} = z_{t} - z_{t-1}\) 的预测偏差，并采用 KL 退火。正则项为近似后验与单位高斯先验的 KL 散度，总目标为重建加 \(\beta\) 倍 KL。原文未披露位置与速度权重、\(\beta\) 取值与退火表，也未披露优化器、学习率与批大小。

快速模型对高频残差做自回归分解，每步输入当前慢样本、前一步残差与学习时间嵌入，经拼接后由循环神经网络输出对角高斯参数，再经重参数采样逐帧生成，直至补足 53 步。训练采用高斯负对数似然，鼓励对观测残差赋予高概率并学习每维不确定度，同时采用计划教师强制提升稳定性。样本由滑动窗口以步长 15 个潜在步截取，共 14,850 条序列，按 80%、10%、10% 划分训练、验证与测试，共训练 8 个模型并在 NVIDIA RTX A5500 GPU 上完成 200,000 个优化步。

### 分布相似性与感知统计距离揭示的质量与身份保持

评测沿两个轴展开，音频质量用 FAD 衡量生成与目标在 VGGish 嵌入分布上的距离，越低越好。纹理身份用基于耳蜗滤波器组的摘要统计欧氏距离衡量，含包络边际矩、通道间相关、调制功率与两类调制相关共 8 类， 10 秒上下文对 15 秒比较段，并以上下文到真实延续归一化，约 1 为与真实延续相当。公平性上各方法共享同一潜在空间与长度，白噪声为无关参照，但缺少人工听测与方差区间。

#### 音频质量对比与训练范围影响

下表完整复刻原文 Table 1 的 5 行 5 列，行为单尺度、合并多尺度、分类型多尺度与隐扩散，列为海浪、雷声、雨声与平均的 FAD ，箭头向下表示越低越好。星号表示在单独类别上训练，其余在合并数据上训练。阅读时先看平均列的整体排序，再按列核对每类最低项，避免跨列混淆。

|  | Waves FAD↓ | Thunder FAD↓ | Rain FAD↓ | Avg FAD↓ |
| --- | --- | --- | --- | --- |
| Single-Scale | 2.825 | 3.2678 | 4.623 | 3.572 |
| Multi-Scale | 1.396 | 1.5298 | 1.364 | 1.430 |
| Multi-Scale* | 0.882 | 0.852 | 1.080 | 0.939 |
| LDM | 0.754 | 1.271 | 0.728 | 0.918 |

平均 FAD 显示单尺度为 3.572 ，合并多尺度降至 1.430 ，分类型多尺度进一步降至 0.939 ，隐扩散为 0.918 。按列看海浪为 0.882 对 0.754 ，雷声为 0.852 对 1.271 ，雨声为 1.080 对 0.728 ，前者为分类型多尺度，后者为隐扩散。由此可见海浪与雨声最低为隐扩散，雷声最低为分类型多尺度，单独训练一致优于合并训练，通用模型仍有差距。原文未报告显著性与计算开销的定量对比。

#### 纹理身份保持与归一化距离解读

下图为三行子图组成的纹理摘要统计距离对比，上起海浪、中为雨声、下为雷声，横轴为 8 类统计，纵轴为相对参照的归一化距离，虚线 1 为参照线。图例含参照、多尺度、单尺度、隐扩散与噪声，噪声超限部分截断显示。阅读时先看每组内橙色多尺度与虚线的贴近程度，再看红色隐扩散与紫色噪声的偏离幅度。

[![原论文 Figure 3：Texture summary statistics distance comparison (normalized).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/6d52d4d02eeb/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/6d52d4d02eeb/figure-3.png)

*论文图 3：三类纹理在 8 类听觉摘要统计上相对参照的归一化距离对比（原论文 Figure 3）。*

像素显示海浪与雷声中多尺度橙柱紧贴 1 ，单尺度绿色在调制功率等处波动更大，隐扩散红色在海浪均值与方差处升至约 1.4 与约 1.2 。雨声对所有模型最难，多尺度在偏度与跨带相关约 1.4 ，隐扩散在均值与方差约 2.6 与约 2.4 ，显著偏离参照。白噪声紫柱多在 1.2 以上，部分超过 3.0 被截断。未胜出项同样存在，如雨声偏度上单尺度与多尺度相当，雷声峰度上单尺度偏离更明显，不可断言全面占优。

### 假设边界、复现核对与工程选型建议

方法建立在若干明确假设上，加法分解是工作近似，编码器潜在空间非线性决定了慢快并非精确解耦。慢快划分相对潜在帧率定义，潜在帧率约 10.8 Hz，轨迹变化限制在约 5.4 Hz 以下，快分量刻画纹理随机调制而非波形高频，音频率细节由编解码器解码器重建。核尺寸在 9 至 25 范围内可得弱相关且统计特性分明的两分量，论文折中选取 15。

验证范围同样有限，仅覆盖海浪、雨声与雷声 3 类人工精选环境纹理，共 1,350 个 30 秒录音约 11.25 小时，语音、音乐或其他纹理的泛化未验证。质量证据仅为基于 VGGish 嵌入分布相似度的弗雷歇音频距离与统计距离，缺少人工听测，雨声在偏度与跨带相关上的偏离提示代理指标与听感之间仍有缺口。分类型训练优于合并训练，通用化代价尚未解决，插值仅定性展示平滑变化。

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文提到补充网页载有全部实验音频与附加材料，并引用第三方实现的编码器、距离计算与扩散代码，但未明确本方法训练推理代码是否公开。复现应锁定采样率、压缩比、核尺寸与上下文生成长度，特征维度、损失权重与优化细节缺失时只能按原文未披露处理，不可自行编造。

若有试听页，建议对照基线辨别延续的连贯性与身份保持，不虚构听感或网址。滑动窗口通过追加慢轨迹并递归外推支持任意时长延续，但论文明确说明未分析递归延续下的误差累积，长期漂移特征未知，不宜直接外推至数分钟声景。工程上需高质量延续且资源受限时优先考虑分类型多尺度，其单次前向加 53 步自回归远轻于迭代扩散。需跨类通用或追求平均最优时可评估隐扩散，但将失去显式结构表示与潜在操控接口。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率为 44.1 kHz ，压缩比为 4,096 ，潜在帧率约为 10.8 Hz ，变化上限约为 5.4 Hz ，30 秒对应 321 个潜在步，上下文 10 秒对应 107 步，生成 5 秒对应 53 步，高斯低通核尺寸为 15 ，滑动窗口步长为 15 个潜在步，特征维度 D 与通道细节原文未披露
- **训练与评测数据**：人工精选 Freesound 环境纹理，海浪雨声雷声各 450 个 30 秒录音，共 1,350 个录音约 11.25 小时，滑动窗口切分 14,850 条序列，按 80% 、10% 、10% 划分训练验证测试，另设三类合并训练以检验泛化
- **算力与训练耗时**：在 NVIDIA RTX A5500 GPU 上训练，各模型训练 200,000 个优化步，共 8 个模型即 4 个慢速与 4 个快速，推理硬件与耗时原文未披露
- **核心超参数与配置**：慢速变分自编码器采用双向 GRU 加线性投影与学习时间嵌入，重建权重与 KL 权重及退火表原文未披露，快速自回归高斯采用计划教师强制与负对数似然，优化器学习率批大小层数维度原文未披露
- **推理速度与部署开销**：慢分量单次前向生成慢轨迹后快分量自回归 53 步求和解码，相对隐扩散迭代去噪开销更低，原文未披露延迟 RTF 吞吐显存与参数量
- **开源产物与协议状态**：原文提到补充网页载有全部实验音频与附加结构图并引用第三方实现，原文未明确说明本方法代码权重数据是否公开下载与可直接运行
- **附录与补充材料要点**：原文未设附录，递归延续长期漂移未分析，人类听测缺失，潜在插值仅定性展示，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023913`
- 会议来源：[官方记录](https://zenodo.org/records/24023913) · [官方 PDF](https://zenodo.org/api/records/24023913/files/Paper_155.pdf/content)
- DOI：`10.5281/zenodo.24023913`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合多尺度平均FAD1.430大幅低于单尺度3.572，直接消融验证分解必要性。

- 核心优势：在核宽9到25范围以低频能量比谱平坦度与去相关滞后系统论证核宽15选择。

- 核心优势：海浪与雷声纹理概要统计距离接近参考延续1，分类型平均0.939接近LDM0.918。

- 主要短板：仅凭VGGish-FAD与概要统计代理感知质量而无真人MOS盲测支撑人类听感主张。

- 主要短板：慢快效率优势仅定性描述，未实测RTF延迟吞吐与硬件规格致部署价值无法核验。

- 主要短板：LDM仅联合训练却与分类型多尺度直接比较且未报告置信区间与显著性检验。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
