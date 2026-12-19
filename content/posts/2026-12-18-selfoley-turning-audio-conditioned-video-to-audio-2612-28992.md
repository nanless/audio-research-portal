---
title: "SelFoley: Turning Audio-Conditioned Video-to-Audio Models into Text-Guided Source Selectors"
date: 2026-12-18
draft: false
tags: [视频到声音生成, Adapter, 数据集, 音视频, 对比学习]
categories: [论文速递]
description: "在自然多源视频中，SelFoley 用 1,310,000 个参数的小型适配器把目标文本映射到冻结 ControlFoley 的语义参考通路，以 78.76% 的 M2D-CLAP TargetSel 超过官方 SelVA 的 51.33%，并用 3.54 个百分点选择率换取更低的 DeSync；代价是同步与自然度听感仍低于 SelVA、推理更昂贵且无法显式控制事件时序。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28992"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SelFoley：用文本预测源内容条件的多源视频音频生成"
paper_digest_original_title: "SelFoley: Turning Audio-Conditioned Video-to-Audio Models into Text-Guided Source Selectors"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28992v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28992v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28992v1.pdf"
paper_digest_version_manifest_sha256: "13eb71b9acc37464e88f2f806627cbe65fb2a59faa153e67abac6d224673d8ac"
paper_digest_primary_task: "视频到声音生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"method","id":"method.contrastive","label":"对比学习"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在自然多源视频中，SelFoley 用 1,310,000 个参数的小型适配器把目标文本映射到冻结 ControlFoley 的语义参考通路，以 78.76% 的 M2D-CLAP TargetSel 超过官方 SelVA 的 51.33%，并用 3.54 个百分点选择率换取更低的 DeSync；代价是同步与自然度听感仍低于 SelVA、推理更昂贵且无法显式控制事件时序。"
paper_digest_reader_sections: [{"heading":"自然多源场景中的文本选择性生成为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"用文本预测源内容条件并驱动冻结生成器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"人审多源分轨、适配器监督与冻结边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"TargetSel 提升、同步代价与跨骨干例外","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"源内容通路定位、参考特征与早期视觉同步","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"条件通路、时序定位、算力与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sogang University, Republic of Korea"],"name":"HaeJun Yoo"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Danni Shen"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Gwangwoong Park"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Doeun Jeong"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Insung Lee"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Taeyoung Jeong"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Myoung-Wan Koo"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Du-Seong Chang"}]
paper_digest_abstract_sha256: "07960a375a4b77b218f70b260f6985c15eb58069897f24928365a4641a28dce7"
paper_digest_sidecars: {"citation.bib":{"sha256":"9c861b4ce22e88e380cad5b7f46800186a93109992d0bf953094f1324ec1c01f","url":"/audio-research-portal/client/papers/2026-12-18/2612-28992/citation.bib"},"citation.json":{"sha256":"a8b8f11077ca7ea177f22a96495a4d5183056183c9751b0d403b6a36f920f74d","url":"/audio-research-portal/client/papers/2026-12-18/2612-28992/citation.json"},"citation.ris":{"sha256":"479cf235fa870d24f95c0d1308b4df8f4528fe7ff22bea375287acac7c1a9619","url":"/audio-research-portal/client/papers/2026-12-18/2612-28992/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cca5bb55ac7b0025caa10cba888672a948d53a266926f815395cae78cffce24f","url":"/audio-research-portal/client/papers/2026-12-18/2612-28992/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1b4ef01048aef86be2252e33a8e771f79dde161af1173ec683f93dc40b0cbdf4"
paper_digest_api_reader_plan_sha256: "7316cc74edb07e125de8c6f2b4e84e90c8e87cacb103d3acb5eab69f5ee993ea"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "561e656e05b007b54dce05ea255df6a1766bc783af74b8aa5141c6b4e74db669"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e0e0dfff9ae0f4bdedb1a8ac1ddb2ed9bf8e43dbf42182e39a4e9ebd674e42cc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6165a715892a73db7dcdaeb8c05ce92da6a83309a82034ff11b8351bac679e11"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3f0aad0afc22994e16d0ecfb5a287027c11c84e8b3b79fc327e8d6578369361b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SelFoley：用文本预测源内容条件的多源视频音频生成

> 英文题目：*[SelFoley: Turning Audio-Conditioned Video-to-Audio Models into Text-Guided Source Selectors](https://arxiv.org/abs/2612.28992v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.1/10 | 技术严谨 7.3/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.9/10 | 工程/实践 5.0/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- HaeJun Yoo：Sogang University, Republic of Korea
- Danni Shen：Sogang University, Republic of Korea
- Gwangwoong Park：Sogang University, Republic of Korea
- Doeun Jeong：Sogang University, Republic of Korea
- Insung Lee：Sogang University, Republic of Korea
- Taeyoung Jeong：Sogang University, Republic of Korea
- Myoung-Wan Koo：Sogang University, Republic of Korea
- Du-Seong Chang：Sogang University, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 文本引导选择性视频到声音生成要求系统在给定静音视频和目标字幕时，只合成被点名的可见声源，并压低同一场景中其他同样合理的声源。SelVA 等路线先并排放置两个各含一种主导声音的视频并混合音轨，再让生成器通过文本选择其中一个；这种成对构造与自然场景中目标声源和竞争声源共享同一镜头、同一视觉上下文的条件不同。SelFoley 关注如何在冻结已有音频条件生成器的情况下，以少量适配实现自然同场景源选择。

**核心思路与方法架构：** 论文发现 ControlFoley 的语义参考编码比音色编码更直接决定“生成哪个源”：把语义与音色输入独立替换时，目标 stem 语义条件将 TargetSel 提到 94.69%，而只换音色时为 61.95%，接近两者均为场景混合时的 60.18%。据此，清洁声源隔离算子 CSIO 用 1.31M 参数适配器从字幕预测生成器原生的源内容条件；字幕先经冻结的 M2D-CLAP 文本编码器，再经层归一化、1,024 维线性层、GELU、丢弃率 0.1 的随机失活、512 维输出层及 L2 归一化。推理时只给静音视频和字幕，默认文本与音色参考条件留空，2.82B 生成器保持冻结，不需要目标参考波形；CSIO 的训练使用人工核验目标 stem、同场景竞争 stem 和场景混合的缓存嵌入，除拟合目标外，还要求预测条件压过同视频另一源、远离场景混合并保持源对间的差分方向。单独使用 CSIO 时 M2D TargetSel 为 82.30%，但 DeSync 从默认 ControlFoley 的 0.630 恶化到 0.779。SelFoley 因此在推理采样前四分之一步把视觉同步项系数设为 10.5，并在全程以系数 2.20 保持预测源内容条件，以恢复时序。

**关键实验与核心代价：** 在 StemFoleyDB-3.3K 固定测试集 50 段视频、113 个请求上，TargetSel 以生成音频与目标 stem 的余弦相似度是否严格大于其与任一同场景非目标 stem 的最大相似度计成功。SelFoley 的 M2D TargetSel 为 78.76%，高于官方 SelVA 的 51.33% 和默认 ControlFoley 的 58.41%；独立 LAION-CLAP 复评为 79.65%，也高于官方 SelVA 的 47.79%。与单独 CSIO 相比，SelFoley 的 M2D TargetSel 为 78.76%，低于 CSIO 的 82.30%，但 DeSync 为 0.384，低于 CSIO 的 0.779。18 名听者在独立 20 段视频上的 1–5 分评测中，SelFoley 的非目标抑制得分为 3.30，高于 SelVA 的 1.98；音画同步为 2.94，低于 SelVA 的 3.40，自然度为 2.50，低于 SelVA 的 3.37。

**适用边界与深读导览：** 收益以能够访问并写入生成器原生参考内容接口为前提。机制定位主要针对可独立交换语义与音色输入的 ControlFoley；AC-Foley 与 Video-Foley 仅支持各自训练适配器后优于默认模式，附加隔离损失在这两根主干上未超过简单回归。TargetSel 不评价事件起止，也不能证明完整声源隔离；尝试的时序掩膜既未可靠重定位事件，也未可靠保持选择。每步采样需计算三个流分支，推理成本高于冻结主干，但论文没有计时；更换文本编码器、使用较长指令以及跨主干负结果均限制外推。数据与检查点仅有未来发布安排，首个计划公开的 v2 检查点不同于本文评测模型。深读应重点核对 TargetSel 的人工验证范围、选择与同步之间的取舍、参照目标 stem 的特权诊断以及跨主干未稳定复现的损失收益。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/JudeJiwoo/SelFoley> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自然多源场景中的文本选择性生成为何困难

视频到音频生成通常为整段画面合成一条完整音轨，而用户往往希望只保留一个可见声源：脚步声排除说话声，生物叫声排除动作声，火焰噼啪声排除周围海声。文本引导的选择性生成要求在无干净参考波形的条件下，从混合网络视频中分辨目标与非目标，因此文本点名目标之后，结果仍可能带有观众声、萨克斯管声等合理但多余的伴随声源。难点涉及条件接口、监督方式和多源共现场景：同一画面有多个可听源时，系统需要判断哪一个应当被保留并突出。

SelVA 曾把两个各含一个主声源的视频横向并排，混合两条音轨，再用文本点名其中一个声源，由此构造显式的二选一训练目标；该方法使用约 179,000 个自动构造视频和约 500 小时素材。该构造把目标与竞争者放到不同画面和上下文里，而自然多源场景中的目标与竞争事件共享同一机位和时空上下文。原文在 20 个自然场景上让 18 名听者评价时，SelVA 的非目标抑制均分为 1.98，人工审核目标分轨为 4.26。该差距反映合成配对训练与自然竞争结构之间仍有距离；具体结论以对应实验为限。

因此，解决路径需要同时处理条件接口和训练数据。音频条件视频到音频模型接受参考音频，其中语义编码器决定渲染什么内容，音色编码器决定声音听起来怎样；把孤立目标分轨送入语义编码器时，冻结的 ControlFoley 会抑制同场景的其他可见事件。这个观察把用户输入从参考音频转为目标文本，同时依赖干净目标分轨和同场景替代源来学习映射：小适配器需要知道目标条件应落在表示空间的哪个位置，并借助这些监督确定坐标。

### 用文本预测源内容条件并驱动冻结生成器

SelFoley 的核心做法是冻结整段生成器，把目标文本映射成冻结音频条件生成器原生理解的源内容条件。推理时用户输入无声视频和文本，系统直接沿文本条件生成；训练阶段使用人工审核的干净目标分轨提供监督，混合音和同场景非目标分轨提供对照。源选择由此发生在波形合成之前，与先生成整段再分离的路线形成区别。

方法总览把问题、发现和适配器放在同一条路径上：左侧输入是无声视频与目标文本，中央的语义槽位接收预测源内容条件，音色槽位保持为空，右侧输出被请求的源；图中带叉与带勾的支路表明，语义编码器先压低非目标事件，音色编码器负责声音质感和音色。

![原论文 Figure 1：SelFoley in one view. Direct text-guided V2A must learn source separation from imperfect mixtures.](/audio-research-portal/images/papers/2612.28992/figure-1-b3d45c8bb60b204b.png)

*论文图 1：方法总览：文本预测源内容条件，冻结音频条件生成器只渲染被选中的声源（原论文 Figure 1）。*

该总览的关键结论是：CSIO 能从文本预测 ControlFoley 原本由参考音频提供的源内容条件；生成器和文本编码器保持冻结，只更新含 1,310,000 个参数的适配器。图中的推理分支使用无声视频和文本，目标分轨则用于训练监督与评估参照。

#### 五环流水线

整条流水线可拆成五个相连环节。第一环用冻结 M2D-CLAP（一种音频–文本对比预训练编码器）的文本编码器，把目标文本映射为文本表示；第二环由 CSIO 适配器把文本表示变换为预测源内容条件 \(\hat z_{\mathrm{sem}}\)；第三环保留 ControlFoley 默认空音色条件 \(z_{\mathrm{tim}}^{\emptyset}\)，并屏蔽其原生文本分支；第四环把预测条件、无声视频和初始噪声送入冻结的 ControlFoley；第五环在 25 步欧拉反向采样中同时施加源内容引导和早期视觉同步引导，合成 8 s 输出。

适配器本身是一个小型多层变换：冻结的 M2D-CLAP 文本表示先经过层归一化、1,024 维线性层、GELU 激活、丢弃率 0.1，再由 512 维线性层输出并做 ℓ2 归一化；预测出的源内容条件为 512 维。适配器总计 1,310,000 个参数，ControlFoley 生成器的 2,820,000,000 个参数保持冻结。训练目标取人工审核干净分轨对应的源内容条件，推理输入是文本与视频。

#### 8 s 窗的端到端张量流

生成器的音频采样率、生成视频帧率与视觉特征维度属于原文未披露信息；原文只说明输出时长为 8 s，并在数据构建阶段使用 2 fps 缩略图，采样率和张量采样点数按未知处理。下面按原文实际使用的 8 s 输出窗说明：无声视频被裁剪到同一 8 s 窗口，进入冻结视频通路并提供帧级视觉条件，其通道数和帧数未知。

另一路文本进入冻结 M2D-CLAP 文本编码器和 CSIO，得到 512 维的 \(\hat z_{\mathrm{sem}}\)；音色槽位取默认空值，ControlFoley 原生文本输入保持空条件。随后生成器在 25 步反向采样中把带噪音频状态逐步写成最终 8 s 波形。需要区分训练与反向采样：训练阶段用缓存的目标、混合音和同场景源条件监督适配器，预测的是条件向量，去噪轨迹保持冻结；推理阶段才从噪声开始做 25 步欧拉去噪。

TargetSel 在生成之后独立计算：冻结音频编码器比较生成波形与目标、非目标分轨的余弦相似度，作为评估排序，与音频融合和生成器更新分离。CSIO 输出 \(\hat z_{\mathrm{sem}}\) 并写入 ControlFoley 的语义槽位；音色槽位和视频通路保持原样，因此适配器专注学习“选择哪个源” 的坐标，声学场景的其他部分由冻结骨干保持。

#### 推理时的同步修复

仅用 CSIO 时，源内容条件会压过视觉时序，使选择率升高而同步变差。原文发现源身份在采样较早阶段决定，视觉同步信号也在早期最有效；SelFoley 因此在全程保持源内容引导的同时，只在前 1/4 步长加强视觉同步：源内容系数取 2.20，同步系数取 10.5，前 1/4 之后同步系数改为 0；整个采样仍为 25 步欧拉，无分类器引导系数为 1.0。SelFoley 与 CSIO 的差异集中在推理时的采样规则，训练参数保持一致。

### 人审多源分轨、适配器监督与冻结边界

StemFoleyDB-3.3K 从 VGGSound、FoleyBench 和 UnAV 的多事件片段出发，自动流程负责提出候选，人工听审决定最终标签。多模态模型根据抽帧拼图、混合音频波形与频谱提出源名和活动区间，SAM-Audio 对每个候选分离出多条尝试；15 名本科生和研究生听原混合音与候选分轨，逐条执行保留、改标签、合并或丢弃，随后去除重复与残余干扰。分类标签以分轨中实际可听的内容为准，画面中可见而音频证据不足的其他属性在此省略。

自动流程负责高召回候选，人工审核负责最终标签，这使得标签来源独立于候选生成模型。多源片段尤其重要，因为目标源与非目标源共享同一视频上下文；训练时既用单源片段拟合目标条件，也用带同场景替代源的多源片段学习排序和差值对齐。

![原论文 Figure 4：Training and evaluation constructions.](/audio-research-portal/images/papers/2612.28992/figure-3-488431a70ecbcaf6.png)

*论文图 3：合成并排配对与自然多源场景两类训练和评测构造的对照（原论文 Figure 4）。*

对照构造显示，SelVA 与 VGG-MonoAudio 依赖两段单源视频并排后的混合音，而 StemFoleyDB-3.3K 从真实场景保留同场景的目标分轨和非目标分轨，并用无声视频加文本测试。VGG-MonoAudio 是 SelVA 的原生同构检查，其适用边界与自然多源场景不同；两套基准分别按各自分母统计，结果单独汇报。

最终发布集包含 1,620 个单源片段和 1,737 个多源片段，父视频在各划分之间保持隔离。训练、验证、测试的片段数分别为 3,287、20、50，目标分轨数分别为 5,226、44、113，训练片段合计约 9.0 小时；验证和测试只包含多源片段，因此每一测试视频都有同场景替代源可用于排序评估。

| Split | Clips | Stems | Parent videos | Single/Multi clips |
| --- | --- | --- | --- | --- |
| Train | 3,287 | 5,226 | 3,146 | 1,620 / 1,667 |
| Validation | 20 | 44 | 20 | 0 / 20 |
| Test | 50 | 113 | 50 | 0 / 50 |
| Total | 3,357 | 5,383 | 3,216 | 1,620 / 1,737 |

这些行与总数一致：训练集为 3,287 个片段和 5,226 条分轨，验证集为 20 个片段、44 条分轨，测试集为 50 个片段、113 条分轨；父视频合计 3,216 个，原始视频在各划分之间保持独立。训练时实际有 3,274 个片段、5,191 条分轨带齐所需缓存条件；13 个片段的 35 条分轨因缺少至少一个编码特征而省略，适配器更新的有效分母为 5,191 条分轨和 3,274 个片段。

#### 适配器目标与训练边界

适配器从冻结文本表示预测源内容条件，训练信号分为四类。第一类让预测条件贴近目标分轨的冻结源内容条件；第二类要求目标分轨相似度比同视频中最强非目标分轨相似度高出阈值 \(m=0.15\)；第三类要求预测条件相对混合音条件更靠近目标分轨条件；第四类要求两个不同声源的预测差向量对齐其在参考条件空间中的真实差向量。后三类权重均为 0.5，训练时只更新适配器，视频通路、文本编码器和生成器保持冻结。

优化器为 AdamW，学习率 \(2\times10^{-4}\)，权重衰减 0.01，梯度裁剪阈值 5.0；全部训练嵌入每轮组成一个批次，共 300 次全批量更新，随机种子为 20260920。在 1 块 A100-SXM4-80 GB 上从缓存特征优化约 13.0 s；该时间只覆盖优化步骤，数据审核、特征提取和主干预训练另计。相对 SelVA 的约 179,000 个训练视频和 41,000,000 个任务可训练参数，CSIO 的任务训练片段少 98.2%，可训练参数少 96.8%；比较对象是任务适配阶段，两个主干的原始预训练分别计。

### TargetSel 提升、同步代价与跨骨干例外

结果先在固定测试集的 50 个视频片段、113 个目标请求上比较；每个片段取一个 8 s 窗，37 个片段共 83 个目标用 0–8 s 窗，13 个片段共 30 个目标因保留事件在 8 s 后才开始而改用 2–10 s 窗。所有系统共享同一窗口、同一初始噪声和生成设置，置信区间按原视频重采样，视频内多个目标共享上下文。

TargetSel 的定义如下：冻结音频编码器分别编码生成波形、目标分轨和同场景非目标分轨，用生成波形与目标分轨的余弦相似度减去它与最强非目标分轨的余弦相似度，得到 \(m_i\)；\(m_i>0\) 计为选中，\(m_i=0\) 时按未选中处理，最终按目标请求等权求百分比。该量衡量相对源身份；音频中残留的非目标声音另由分布指标和听测解释。主评估器为 M2D-CLAP，另用 LAION-CLAP（另一套独立音频–文本编码器）重复排序，两个评估器均与 CSIO 更新过程分离，并通过音频与分轨的排名计算。

同步与分布指标各有含义：DeSync（整体音视频偏移指标）测量总体偏移，目标事件起始时刻误差另属时间定位问题；FD-VGGish（VGGish 特征空间的分布距离）、FD-PANN（PANN 特征空间的分布距离）与 KL-PANN（PANN 特征空间的 KL 散度）描述分布差异，听感质量由人工听测解释。人工听测另用 20 个排除在数据划分之外的片段，由 18 名听者按 1–5 分 MOS（平均意见分）评分；人工审核目标分轨作为参考条件单列。

#### 固定测试与主对比

为了把适配器学习与同步修复分开，原文固定 ControlFoley 骨架、同一测试划分和同一生成种子，比较默认文本引导、全参数微调、仅适配器 CSIO 和加入早期同步修复的 SelFoley；表内同时给出参数规模、两个评估器的 TargetSel、裕度、DeSync 与 FD-VGGish。

| Method | Params. | TargetSel M2D | TargetSel LAION | Margin | DeSync | FD-VGGish |
| --- | --- | --- | --- | --- | --- | --- |
| ControlFoley (default) | 0 | 58.41 | 60.18 | .033 | .630 | 13.52 |
| ControlFoley (full fine-tune) | 2.82B | 63.72 | 58.41 | .036 | .608 | 12.98 |
| CSIO adapter (no sync repair) | 1.31M | 82.30 | 79.65 | .116 | .779 | 5.30 |
| SelFoley | 1.31M | 78.76 | 79.65 | .111 | .384 | 4.71 |

适配器把 M2D-CLAP TargetSel 从默认 58.41% 提到 CSIO 的 82.30%，同时 DeSync 从 0.630 升到 0.779；SelFoley 的 TargetSel 为 78.76%，DeSync 回到 0.384，FD-VGGish 从 5.30 降到 4.71。全参数微调使用 2,820,000,000 个参数，M2D 到 63.72%，LAION 从 60.18% 降到 58.41%，容量规模与这一条件接口收益分属不同维度。另据正文，官方 SelVA 的 M2D-CLAP TargetSel 为 51.33%，SelFoley 比它高 27.43 个百分点，原文给出的 95% 置信区间为 20.18 至 34.91，比默认 ControlFoley 高 20.35 个百分点；在 StemFoleyDB-3.3K 上训练的低秩适配版本达 76.11%，其 DeSync 为 1.180。SelFoley 在 CSIO 基础上让出 3.54 个百分点选择率以换取同步，而 LAION 评估下 SelFoley 与 CSIO 同为 79.65%。

#### 人工听感与指标验证

源选择指标提高后，原文另查听感：20 个独立自然片段交给 18 名听者，隐藏系统和条件身份，比较官方 SelVA、SelFoley 与人工审核目标分轨在非目标抑制、字幕匹配、音视频同步和自然度上的 1–5 分 MOS 评分；目标分轨作为参考条件展示，独立于生成系统排名。

| System | Non-target suppression | Caption match | Audio–video sync | Naturalness |
| --- | --- | --- | --- | --- |
| SelVA | 1.98 | 3.37 | 3.40 | 3.37 |
| SelFoley | 3.30 | 3.20 | 2.94 | 2.50 |
| Human-audited target stem (reference) | 4.26 | 4.13 | 4.03 | 3.85 |

听者给 SelFoley 的非目标抑制 3.30 分，高于 SelVA 的 1.98 分，原文报告差值为 +1.32，95% 置信区间为 0.69 至 1.91；SelFoley 的同步 2.94 分低于 SelVA 的 3.40 分，自然度 2.50 分也低于 3.37 分，原文附录报告自然度差值 −0.87、95% 置信区间为 −1.30 至 −0.45；字幕匹配为 3.20 分对 3.37 分，差异区间包含零。人工审核目标分轨四项均更高，作为参考条件呈现。选择性与自然度、同步属于不同轴，需分别看分项。

同一批听测还检查 TargetSel 与听觉方向的一致性：30 组受控干预中，10 组替换为另一同场景源的源内容条件，10 组把语义输入换成混合音，10 组只换音色作为阴性对照；共 540 个回答，其中 266 个即 49.3% 选择“没有清晰差别”，在 274 个有方向的回答中，自动裕度与听者选择一致 238 个，即 86.9%，只改音色的 180 个对照回答中有 168 个选择“没有清晰差别”。项目层面 26 个有方向条目中 23 个一致，即 88.5%，签名裕度差与平均人类偏好的 Spearman ρ 为 0.908。该结果支持裕度方向在可听、可区分的干预上与听感相关；听者样本为 18 人，素材经过听敏与语义歧义筛选，适用范围限于这些受控干预。

#### 跨构造与参照物检验

VGG-MonoAudio 采用与 SelVA 训练相同的并排双视频混合构造，只是测试片段留出，因此它是 SelVA 的同构基准；自然多源场景另由 StemFoleyDB-3.3K 覆盖。这里用独立的 MS-CLAP 音频编码器计算目标源 Top-1，结果分为同大类内配对和跨大类配对；同步与分布列按原表方向解读。

| Split | Method | Source Top-1 ↑ | DeSync ↓ | FD-PANN ↓ | KL-PANN ↓ |
| --- | --- | --- | --- | --- | --- |
| Inter | SelVA | 78.04 | .801 | 79.45 | 2.81 |
|  | SelFoley | 85.00 | .856 | 82.60 | 3.28 |
| Intra | SelVA | 72.41 | .760 | 66.15 | 1.83 |
|  | SelFoley | 72.02 | .673 | 64.15 | 2.24 |

跨大类划分上，SelFoley 的目标源 Top-1 从 SelVA 的 78.04% 升到 85.00%；同大类划分为 72.02% 对 72.41%。代价也分列可见：跨大类时 SelFoley 的 DeSync、FD-PANN 和 KL-PANN 分别为 0.856、82.60、3.28，SelVA 为 0.801、79.45、2.81；同大类时 DeSync 从 0.760 降到 0.673、FD-PANN 从 66.15 降到 64.15，而 KL-PANN 从 1.83 升到 2.24。该基准的片段数在原文中未给出，因此按独立基准单列，与 113 个自然场景目标分别汇报。

分布指标取决于参照物选的是目标分轨还是原场景混合音：同一批生成波形可以分别与两种参照计算 FD。固定 113 个生成文件后，分别对人工审核目标分轨和原始场景混合音计算距离，数值越低越好；这里比较同一个文件的两种参照，系统之间的音质排名另由同参照列给出。

| Method | FD-VGGish ↓ Target | FD-VGGish ↓ Mix | FD-PANN ↓ Target | FD-PANN ↓ Mix |
| --- | --- | --- | --- | --- |
| SelVA | 25.65 | 11.47 | 67.28 | 43.97 |
| SelVA + StemFoleyDB-3.3K LoRA | 6.14 | 8.86 | 39.01 | 54.64 |
| ControlFoley (default) | 13.52 | 6.98 | 47.16 | 41.46 |
| SelFoley (ours) | 4.71 | 10.28 | 33.73 | 65.35 |
| ControlFoley + target-stem reference | 3.89 | 7.85 | 26.83 | 56.93 |

结果方向与源选择一致：SelFoley 在 VGGish 和 PANN 空间里都更接近目标分轨，VGGish 为 4.71 对 10.28，PANN 为 33.73 对 65.35；SelVA 更接近场景混合音，VGGish 为 25.65 对 11.47，PANN 为 67.28 对 43.97。经过自然多源训练的 SelVA 低秩版本也转向目标分轨，为 6.14 对 8.86；带目标分轨参考条件的诊断行在目标参照下为 3.89 与 26.83，在混合参照下为 7.85 与 56.93，属于诊断上界。由此可把“波形听起来自然” 和“只保留被请求声源” 分开；FD 数值依赖评估参照，跨参照比较时需改用同一参照列。

#### 跨骨干迁移

跨骨干比较以同一骨干内部的默认条件到 CSIO 配对变化为主，不同架构的绝对值分别列出；AC-Foley 和 Video-Foley 使用各自的参考内容接口、各自预处理与推理设置，并共享同一批 50 个片段、113 个目标测试和三个匹配种子。同一骨干在固定种子表中的 58.41% 与 3 随机种子表中的 58.70% 来自不同汇总口径，分别列出。

| Backbone | TargetSel via M2D (%) Default | TargetSel via M2D (%) CSIO | TargetSel via LAION (%) Default | TargetSel via LAION (%) CSIO | FD-PANN ↓ | DeSync ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| ControlFoley | 58.70 | 82.30 | 57.82 | 79.65 | 53.64→36.72 | .676→.776 |
| AC-Foley | 53.98 | 61.36 | 53.39 | 62.24 | 72.26→51.32 | .362→.464 |
| Video-Foley | 73.45 | 81.71 | 67.55 | 78.76 | 41.67→37.84 | 1.214→1.173 |

三个骨干都提高了源选择：ControlFoley 的 M2D 从 58.70% 到 82.30%，AC-Foley 从 53.98% 到 61.36%，Video-Foley 从 73.45% 到 81.71%，LAION 重复评估方向相同；FD-PANN 也都下降。同步变化因骨干而异：ControlFoley 的 DeSync 从 0.676 升到 0.776，AC-Foley 从 0.362 升到 0.464，Video-Foley 从 1.214 降到 1.173。原文附录的配对比较指出，完整 CSIO 相对只做目标回归的适配器在 ControlFoley 上有清晰增益，为 +10.03 个百分点，95% 置信区间为 3.58 至 16.20；AC-Foley 为 −1.47，区间为 −4.93 至 1.84，Video-Foley 为 −0.88，区间为 −3.42 至 1.40，后两者的区间包含零。

### 源内容通路定位、参考特征与早期视觉同步

主结果之外，原文进一步分离语义内容、音色、参考时长和采样时机的作用。ControlFoley 的语义编码器接收参考波形并输出源内容条件，音色编码器输出音色条件；两者可独立替换，因此两因素两水平替换可直接检验通路。该机制定位针对 ControlFoley；AC-Foley 与 Video-Foley 的对应结论限于各自适配器效果。

#### 语义与音色输入替换

先独立替换源内容和音色输入：语义输入用目标分轨或 2–4 s 同区间场景混合音，音色输入也用目标分轨或场景混合音，视频、初始噪声、采样器和引导固定。以下四行显示只有语义输入变干净时 TargetSel 才跃升，仅把音色变干净时选择变化很小。

| Semantic input | Timbre input | TargetSel (%) | Target sim. | Margin |
| --- | --- | --- | --- | --- |
| Scene mixture | Scene mixture | 60.18 | 0.703 | 0.037 |
| Scene mixture | Target stem | 61.95 | 0.703 | 0.037 |
| Target stem | Scene mixture | 94.69 | 0.819 | 0.209 |
| Target stem | Target stem | 94.69 | 0.820 | 0.211 |

场景混合音到干净目标分轨的语义替换把 TargetSel 从 60.18% 提到 94.69%，裕度从 0.037 提到 0.209；只把音色输入换成目标分轨时，TargetSel 从 60.18% 到 61.95%，裕度为 0.037。原文进一步报告，在三个匹配采样点，只改源内容带来的更新变化幅度是完整替换的 0.998 倍、方向余弦为 0.996，而只改音色的幅度比是 0.067；这些量描述干预幅度和方向，方差解释另属其他分析。

#### 编码器的参考性质

通路定位之后，原文分析冻结语义编码器依赖参考音的哪些性质：多长参考足够、连续插值是否改变输出、加入竞争源与只改目标音量有何区别，以及需要多少条源内容方向。原图四个子图分别回答这些问题，各子图的横轴、纵轴和曲线含义不同，需分别解读。

![原论文 Figure 3：How frozen ControlFoley’s semantic encoder represents a reference.](/audio-research-portal/images/papers/2612.28992/figure-2-8dbad642ff7370ac.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 3）

*论文图 2：参考时长、源条件插值、竞争源幅值与源内容方向数量对选择的影响（原论文 Figure 3）。*

子图(a) 的蓝色曲线随参考时长从 0.5 s 到 2 s 上升，原文的表示裕度从 0.237 到 0.482，4 s 为 0.475，随后进入平台；子图(b) 的绿色目标曲线与橙色替代源曲线随权重从 0 到 1 反向变化，约在中间权重交叉，说明连续插值会连续切换输出；子图(c) 中均方根匹配的竞争源幅值 \(\alpha\) 从 0 增至 2 时，绿色目标曲线下降而橙色竞争源曲线上升，原文的单独目标增益对照仍约 95%；子图(d) 的紫色曲线在源内容方向数从 16 增至 64 时，把恢复的 TargetSel 从 85.0% 提到 92.0%，接近直接参考的 94.7%。

#### 采样时间与网络深度

机制还受采样时间影响。原文用两种不同干预：一是在反向采样的不同时间段切换目标源内容条件，二是在单个采样步内对 Transformer 块做激活补丁，复制参考条件或复制生成器带噪音频状态。前者回答源身份在何时决定，后者回答条件写入哪一层状态；两项实验使用不同坐标。

![原论文 Figure 5：When the source-selection signal acts, and where it goes.](/audio-research-portal/images/papers/2612.28992/figure-4-1c4543b3854688e6.png)

*论文图 4：目标源条件在采样早期的支配作用，以及它沿网络深度写入音频状态的过程（原论文 Figure 5）。*

子图(a) 中，紫色曲线在前半程使用目标条件时于 0.5 处达到 93.8%，并在后半程维持高位；蓝色曲线在前半程保持混合条件、后半程切换到目标条件时，到 0.5 处为 6.2%，最终接近高位，说明源身份主要在采样早期写入。子图(b) 中，虚线是完整目标–混合更新差，复制参考条件的紫色曲线在第 0 块接近 1.2，到第 3 块降到约 0.1；复制生成器带噪音频状态的蓝色曲线从 0 升到第 3 块约 0.47、第 6 块约 0.86，之后接近 1，末块略高于 1。条件在早期 Transformer 块转入音频状态；网络深度与采样时间属于两种坐标，原文的补丁用于诊断。

#### 训练目标消融

训练目标的作用也已隔离。原文对比显示，单独做目标回归的源内容条件检索率为 74.34%，加入批内对比项后为 78.76%，再加入同场景排序后为 80.53%；直接回归音色条件时，目标余弦达到 0.800，条件检索率为 53.10%，裕度为 0.012。加入视频相关残差后，文本到源内容映射的表现弱于纯文本完整目标；只用多源片段训练比只用单源片段更有利于同场景区分。这些结果支持预测源相关的多维坐标，通用去混合向量的作用有限。

### 条件通路、时序定位、算力与复现边界

#### 条件通路与迁移边界

SelFoley 的成立前提是能访问生成器的原生参考内容接口。ControlFoley 的语义与音色条件可以独立替换，因此原文能把选择效应定位到语义通路；AC-Foley 只有一个全局参考向量，Video-Foley 把内容条件与 Video2RMS 计时模块分开，所以另两条骨干支持各自训练适配器可预测各自条件的较窄结论。统一内部机制和统一检查点属于后续验证项。该映射面向源选择：CLAP 空间之间的全局对齐与对未见声类的迁移，现有实验覆盖有限。

选择什么源与在何时发声是两个问题。较长的指令会降低选择准确性，原文把源短语保持不变、改为较长模板时，M2D 路径降低 7.52 个百分点，95% 置信区间为 −14.10 至 −0.46；该实验测试句式模板，自由改写、细粒度属性和未见声类另属后续问题。目标分轨由分离模型产生并经过人工筛选，重叠或混响严重的弱源可能缺席；缺少某个分轨时，原场景中该事件的存在性需要另行判断。

#### 同步、算力与数据边界

时序控制集中在整体同步，事件边界另属后续工作。SelFoley 通过早期视觉引导改善整体 DeSync；尝试用预测的活动掩码限制音量或只在区间内施加参考更新，能压低区间外能量，同时损害源选择并留下非目标内容，冻结生成器中的事件时刻仍保持原轨迹。DeSync 只测总体偏移，与目标起始时刻误差属于不同指标；在 20 个听测片段上，人工审核目标分轨的听者同步评分为最高的 4.03，而它的 DeSync 为最差的 0.82，SelVA 与 SelFoley 分别为 0.51 和 0.27。

推理成本与测试范围还限制部署判断。SelFoley 在每个去噪步检查 3 条流分支，推理贵于单独冻结主干；RTF（实时因子）、延迟、吞吐、峰值显存与实际端到端计时在原文中均属未报告项，13.0 s 仅是从缓存特征完成 300 次 CSIO 更新的优化时间，推理时延与数据构建时间另计。训练与评测依赖 15 名审核者和 18 名听者等有限人力；听测材料经过可听性和语义可区分筛选，540 个回答中有 266 个无清晰差别，因此 TargetSel 的验证范围限定在这类受控干预。

统计口径也需谨慎。113 个测试目标聚集在 50 个片段中，置信区间按视频聚类重采样；同一视频内多个源共享背景和上下文，独立同分布假设的适用性有限。人工审核目标分轨是经分离和筛选后的参照，与录音棚真值的来源不同，小差异可能同时反映分离器误差、筛选覆盖和片段级抽样波动；小数点后 2 位的解释需结合这些不确定性。

#### 复现状态

复现需要三样条件：能够取得 3 条音频条件生成器及其参考接口、经人工审核的目标与同场景分轨，以及按原划分缓存的编码特征。论文给出的项目仓库页面提到计划公开 StemFoleyDB-3.3K 与检查点；其中首个计划公开检查点为使用更新数据的 SelFoley v2，与本文评测模型不同。当前公开状态需分别查看仓库页面；项目页存在与复现已复现是两个不同环节，代码、权重和数据的公开状态以仓库页面为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出时长为 8 s；原文未披露音频采样率、帧率/步长、码率、前瞻延迟或 RTF（实时因子）。ControlFoley 采用 25 步欧拉反向采样；SelFoley 在前四分之一步长使用同步系数 10.5，之后改为 0。
- **训练与评测数据**：StemFoleyDB-3.3K 共 3,357 个片段、5,383 条人工审核分轨；训练、验证、测试分别为 3,287 个片段与 5,226 条分轨、20 个片段与 44 条分轨、50 个片段与 113 条分轨，训练片段合计约 9.0 小时。适配器实际使用 3,274 个片段、5,191 条具备完整缓存条件的分轨；另有 20 个独立听测片段不参与任何划分。
- **算力与训练耗时**：CSIO 使用 1 块 A100-SXM4-80 GB，从缓存特征完成 300 次全批量更新约耗时 13.0 s，不含预训练、数据审核和特征提取。SelVA 原文报告使用 1 块 RTX 4090 与 1 块 A6000，但未报告可比的端到端训练时间。
- **核心超参数与配置**：CSIO 仅训练 1,310,000 参数适配器；使用 AdamW，学习率 \(2\times10^{-4}\)，权重衰减 0.01，梯度裁剪 5.0，300 轮全批量，排序阈值 0.15，三个辅助损失权重均为 0.5，随机种子 20260920。推理用 25 步欧拉采样、无分类器引导系数 1.0、源内容系数 2.20，同步系数 10.5 仅用于前四分之一。
- **推理速度与部署开销**：推理输入为无声视频与文本；SelFoley 在每个去噪步评估三条流分支，成本高于冻结主干，原文未计时，也未报告 RTF（实时因子）、延迟、吞吐或峰值显存。ControlFoley 主干为 2,820,000,000 参数，CSIO 为 1,310,000 参数。
- **开源产物与协议状态**：论文给出的项目仓库链接为 <https://github.com/JudeJiwoo/SelFoley>，本次仅确认该链接可访问。论文称将公开 StemFoleyDB-3.3K 与模型检查点，并说明首个计划公开检查点是使用更新训练数据的 SelFoley v2，与本文评测模型不同；当前证据未确认代码、权重或数据已可直接下载。
- **附录与补充材料要点**：附录给出划分哈希、8 s 窗口规则、适配器结构与四项损失、训练配置、采样引导搜索、三条骨干的配对结果、听测筛选与文本模板实验，并记录 300 次 CSIO 更新、15 名审核者与 18 名听者、初始自动筛选及人工改标签统计。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.28992v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：通过独立交换语义与音色编码输入，将目标选择率从 60.18% 定位到 94.69%，为源内容条件机制提供直接受控证据。

- 核心优势：在 113 个固定请求上，SelFoley 的 M2D TargetSel 78.76% 高于默认 ControlFoley 58.41% 与官方 SelVA 51.33%，并报告差值视频自举区间。

- 核心优势：独立 LAION 复评 79.65% 与 18 名听者在 20 段视频上的非目标抑制 3.30 对 1.98，提供跨编码器和主观评价的交叉支持。

- 主要短板：完整 SelFoley 的 M2D TargetSel 78.76% 低于单独 CSIO 的 82.30%，且同步与自然度 2.94/2.50 低于 SelVA 的 3.40/3.37，存在选择收益与时序代价。

- 主要短板：每步采样需计算三个流分支且论文未报告端到端 RTF、时延和显存；附加隔离损失在 AC-Foley 与 Video-Foley 上也未超过简单回归。

- 主要短板：评测权重和数据集尚无公开下载，仓库自动探测疑似占位且无许可证，仅承诺未来发布与本文模型不同的 v2 检查点。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
