---
title: "Beyond One-Sided Likelihoods: Multimodal Conditional Typicality Flows for Causal One-Class Audio-Visual Forensics"
date: 2026-12-09
draft: false
tags: [视频伪造检测与溯源, 音频伪造检测, 生成模型, 多模态学习]
categories: [论文速递]
description: "论文以仅用真实样本的前缀条件典型性检验统一离线与 t=0 流式音视频取证，用创新流与跨模态 Schur 残差流恢复弱引导与联合过耦合下的灵敏度，并在 5,196 个公开与 held-out 片段上以 75.4% 平均 AUROC 与 5.0% 以内误报实现校准，代价是 0.8 秒粒度和局部篡改上接近 chance 且依赖大规模真实数据与因果算子约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.09929"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单类前缀典型性检验如何同时应对弱引导收缩与联合视听过耦合"
paper_digest_original_title: "Beyond One-Sided Likelihoods: Multimodal Conditional Typicality Flows for Causal One-Class Audio-Visual Forensics"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.09929v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.09929v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.09929v1.pdf"
paper_digest_primary_task: "视频伪造检测与溯源"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-forgery-detection-attribution","label":"视频伪造检测与溯源"},{"facet":"task","id":"task.audio-forgery","label":"音频伪造检测"},{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "生成模型"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以仅用真实样本的前缀条件典型性检验统一离线与 t=0 流式音视频取证，用创新流与跨模态 Schur 残差流恢复弱引导与联合过耦合下的灵敏度，并在 5,196 个公开与 held-out 片段上以 75.4% 平均 AUROC 与 5.0% 以内误报实现校准，代价是 0.8 秒粒度和局部篡改上接近 chance 且依赖大规模真实数据与因果算子约束。"
paper_digest_reader_sections: [{"heading":"仅用真实样本检验一致性的单类取证为何在引导谱两端失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"前缀条件典型性检验的总流程与因果约束","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双流互补建模如何分离漂移与耦合异常","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无运动二维标定与有限时域随时停止如何控制误报","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主基准与流式检测在受控误报下取得何种收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"因子消融，数据规模与粒度边界揭示何种代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界，复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Beihang University, Beijing, China"],"name":"Chao Chen"},{"affiliations":["Beihang University, Beijing, China"],"name":"Yiqi Tong"},{"affiliations":["Beihang University, Beijing, China"],"name":"Fuzhen Zhuang"}]
paper_digest_abstract_sha256: "66a050bd4c089ed0094a2ab8f2954e7afde6ebaf200deb1a0084bdd4891bee70"
paper_digest_sidecars: {"citation.bib":{"sha256":"e8834e49ff04c358baae6d847ee09590512fbde0debb82bd5fdd0478f09df7ed","url":"/audio-research-portal/client/papers/2026-12-09/2612-09929/citation.bib"},"citation.json":{"sha256":"217e8cb761243d5faefc82cfb35170ceaa0f657c94e3b9e8394973c9b92fbae8","url":"/audio-research-portal/client/papers/2026-12-09/2612-09929/citation.json"},"citation.ris":{"sha256":"af40ff4e93831c632c278557cf8461dd3de2df28472d78b26eef223f24f988e8","url":"/audio-research-portal/client/papers/2026-12-09/2612-09929/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a1c6e861966d5703f2584fa22a4dbd8b43876025fd278ee95ff11df8df3718af","url":"/audio-research-portal/client/papers/2026-12-09/2612-09929/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "89988e08773458b5789a7f7731ddbe5d671297016801a993e5252152f7a41645"
paper_digest_api_reader_plan_sha256: "968b4473253871cba390804c291043a31d5b0e9f1779ce525bafc1c213af4b01"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1cfa261076ab62ffbc69742a64b3feaebcea330f96fb1f47d9089fbd984143a8"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "4f83e5421f911004daea960d5086b389468b64734932cac9aa0dadb7617de65e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e7197623733f11ed26934051c0116508a0765c5bc2c6f455566f7dbefa104acd"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "50fa4031c4c5168425c0790c58c7d0bd36d14a65b5e172b33f952f20bd214e56"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单类前缀典型性检验如何同时应对弱引导收缩与联合视听过耦合

> 英文题目：*[Beyond One-Sided Likelihoods: Multimodal Conditional Typicality Flows for Causal One-Class Audio-Visual Forensics](https://arxiv.org/abs/2612.09929v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 8.4/10 | 技术严谨 8.7/10 | 实验充分 8.1/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 7.4/10


## 👥 作者与机构

- Chao Chen：Beihang University, Beijing, China
- Yiqi Tong：Beihang University, Beijing, China
- Fuzhen Zhuang：Beihang University, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 待检对象为 4.0 s 音视频流，按 0.8 s 切分为 5 个块，每块含画面与语音，要求仅用真实录制分布判断整段或增长前缀是否偏离真实条件规律。现有单侧似然与同步分数在指导谱两端反转，弱分类器无关引导使种子方差收缩到真实单位方差之下，能量差为负时单侧分数反转至机遇线以下，静态残差又因收缩与漂移抵消而失效。联合音视频变换器以共享交叉注意力生成无混响与细微 timing 起伏的配对，使相似度检测把合成判为比自然语音更干净。直播还要求严格因果与有限样本虚警控制，整脸跟踪、双向平滑与片段归一化破坏 t=0 推理，逐块重复阈值抬高族虚警，棚拍肖像与手持野外人脸在相同面积比下离散差异大，单尺度定位混淆两组，光流条件引入运镜漂移。

**核心思路与方法架构：** 与最接近的单侧似然与静态同步基线相比，实质增量是把鉴伪改写为真实前缀条件典型集成员检验，并沿时间转移与瞬时跨模态两轴分解。单步样本经三路冻结编码得到表示，视觉场景与 Sim(2) 人脸裁剪用 DINOv2-B/14 在 12.5 Hz 采样，语音用 WavLM-Base+ 以 0.40 s 因果跳步加 1.60 s 历史缓存，声学用 LAION-CLAP 在因果窗内提取，再投影到真实 PCA 子空间。时间创新流以条件均值加下三角 Cholesky 因子加有理二次样条建立自回归映射，剥离静态基线后输出步间创新能量、自相关失配与预测增益。跨模态 Schur 流以岭回归求残差，用双侧折叠尾同时惩罚解耦与过耦合，以死区壳抑制静音暂停。前缀分数经开域与人脸双通道平滑最大聚合，再经无运动二维组帧核得到 p 值并由人脸几何门加权，离线以 S 大于 0 拒绝，流式以 Sm 超过基线加超量分位数即停，全程共享冻结编码并以 O(d2) 更新协方差，实测每块 367.2 ms，RTF 为 0.459×。

**关键实验与核心代价：** 在 5,196 个片段的 7 基准平均上，M-CTF 的 AUROC 为 75.4%，高于最强真实基线 ReStraV-TFCurv 的 60.7% 达 14.7 个百分点，也高于校准后监督 DeMamba 的 68.4%，开发集与持有集最差真实 FPR 分别为 5.0% 与 3.3%。在联合音视频 LTX-2 上 M-CTF 为 69.7%，其中开放声学为 72.6% 而说话语音为 69.9%，同步基线反转至 26.4% 至 33.2%。FakeAVCeleb 上 AVAD 的 80.6% 高于 M-CTF 的 74.7%，但其开发集 FPR 为 43.3%。Ditto 弱引导 w 为 0.5 时 M-CTF 为 96.9%，高于静态 Schur 流的 60.2% 达 36.7 个百分点。流式在 1.6 s 中位延迟下族 FPR 最大值为 3.75%，低于朴素重复阈值的 10.25%。主代价是等权融合在 4 个生成持有集上均值 75.9% 略低于单 Schur 流的 79.3%，但三 regime 最小值升至 73.3%。本文为检测研究，未提供人工主观听测。

**适用边界与深读导览：** 结论成立依赖真实可交换性与 0.8 s 轨迹粒度，在恒定引导 Hallo 与 Hallo2 上分别达 92.89% 与 82.72%，在晚期退火 Hallo3-100 上为 49.72%，在保留原语音与头动的局部换脸 DFDC-600 上为 51.93%，均近机遇线但保持低虚警，需 25 Hz 唇动流与空间边界模块扩展。高对比基准上二维定位因局部加宽分位数使合并 AUROC 略低于一维尺度归一。深读可沿单条前缀追踪方差收缩何时抵消漂移、创新流与死区壳如何分工、二维静态坐标与超量停止如何同时保住召回与虚警，核对各表同列数值方向与阈值条件。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/cchao-jlu/M-CTF> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 仅用真实样本检验一致性的单类取证为何在引导谱两端失效

单类音视频取证把输入定义为连续视听流按 0.8 秒切分的块序列，4.0 秒对应 M 为 5，输出是在未见任何合成样本时判断整段或前缀是否服从自然录制的条件分布。监督分类器拟合特定生成器的纹理与同步痕迹，在新扩散族与编解码匹配的真实网络语音上阈值漂移严重。原文把问题收紧为严格因果且从 t=0 可用的实时检验，还要在异构取景下保证有限样本误报控制。

已有单侧密度与对齐分数在无分类器引导谱上呈现双向反转，弱引导使种子方差收缩到真实单位方差之下，强联合建模又使视听耦合强于自然语音。为刻画这一现象，论文把白化残差按种子均值与种子离散分解，记能量差为边际高斯壳偏离，种子方差为收缩项，漂移平方为偏置项，具体计算目标如下式所示。

\[\Delta\mathcal{E}(w)\coloneqq\frac{1}{d}\mathbb{E}_{Q_{w}}\bigl[\|r_{m}^{(w)}\|^{2}\bigr]-1=\sigma_{w}^{2}+\frac{1}{d}\|\mu_{w}\|^{2}-1,\]

该式直觉是把径向能量拆成方差收缩与均值漂移之和，收缩为负而漂移为正，两者相消时边际壳看不出异常。当弱引导满足能量差小于零，任何随范数单调增的分数的 AUROC 会跌到 1/2 以下并带 O(d 负二分之一次方) 有限维修正，极端收缩到零时严格反转。输出的能量差直接决定单侧检验是否把合成样本判为更典型，而创新流正是要绕开这一相消去看转移残差。

另一端失效来自联合视听变换器经共享交叉注意力解码视频与音频，不含房间混响与细微时序抖动，对齐分数反而给合成对更高的相似度。同时多编码器常用整段人脸轨迹，双向平滑与片段级归一化破坏 t=0 因果性，重复单窗阈值使族误报膨胀，无限时域鞅则在短流上功率坍缩。演播室肖像与手持野外人脸在相同人脸面积比下离散差异显著，仅按尺度一维定位会混池并抬高野外误报。

### 前缀条件典型性检验的总流程与因果约束

全系统对同一特征同时服务 4.0 秒离线认证与 t=0 流式监控，核心约束是前缀不变性，即第 m 步的表示与得分只依赖前 m 块，流式前缀得分与离线重算完全一致。三个冻结编码器分别处理场景帧，Sim(2) 嘴部裁剪与音频流，维护运行状态与协方差并严格前向更新。每 0.8 秒输出一个前缀分数，离线看末端分数，流式看首达停止时刻，端到端 RTF 为 0.46 倍。

信号规格上视觉用 DINOv2 ViT-B/14 输出 768 维，帧率为 12.5 Hz，附带确定性稳定与在线嘴部跟踪，音频同时用 WavLM-Base+ 输出 768 维与 LAION-CLAP 输出 512 维，前者 0.40 秒因果跳步加 1.60 秒历史缓冲，后者取至当前时刻的 1.60 秒因果窗。真实 PCA 子空间在 22,480 个片段上拟合，开放视觉与面部运动用 48 维按 12 维粗头姿加 36 维细唇动划分，开放声学用 40 维，音到面用 36 维。附录用前缀截断测试验证每个 0.8 秒步的严格等价性。

下图把三段式架构放在一个版面中，建议先看左侧 3 路分词器如何汇入前缀状态，再看中部双流如何分工，最后看右侧二维核与门控如何产生可随时停止的分数。注意图中可训练仅限真实数据，合成用红色仅作示意，绿色同心环表示典型壳而非分类边界。

[![原论文 Figure 1：Prefix conditional typicality testing with M-CTF.](https://arxiv.org/html/2612.09929v1/fig1_overview.png)](https://arxiv.org/html/2612.09929v1/fig1_overview.png)

*论文图 1：前缀不变因果分词器，双互补流与典型壳一致性评分构成的离线与随时停止总览（原论文 Figure 1）。*

左侧前缀不变因果分词器输出场景标记 v，运动学标记 k 与声学标记 a，缓存复杂度为 O(d 平方)。中部互补流分别建模时间转移与瞬时跨模态残差，前者经条件均值与下三角 Cholesky 因子白化再过单调样条，后者经岭回归 Schur 补得分。右侧用无运动二维核得到人脸 p 值，用几何门控融合开放与人脸通道，再减去名义分位数得到可比分数，离线阈值为 0，流式阈值为基线加超额分位数。

### 双流互补建模如何分离漂移与耦合异常

时间创新流面向弱引导收缩，输入是真实 PCA 下的视觉，声学，面部运动与音到面增量，给定因果卷积与掩码交叉注意构成的历史上下文，学习条件均值与 Cholesky 因子，再用有理二次样条映射为创新量。输出除步创新能量与三步方差比失配外，还有相对自历史与瞬时预测器的对数似然增益，专门捕捉自回归系数失配与多步漂移。跨模态 Schur 残差流面向耦合异常，对前缀中心化特征做岭回归，取正交补的马氏范数并经排序高斯映射为标量坐标。

跨模态通道用双侧折叠尾同时惩罚解耦与过耦合，单峰面部运动通道用死区壳抑制安静停顿，具体创新能量在自回归假设下的分解如下式所示，其中 \(\rho\) 为滞后一阶自相关，\(\mu\) 为均值偏移，\(\sigma\) 为种子标准差。

\[\begin{aligned} \displaystyle\frac{1}{d}\mathbb{E}_{Q_{w}}\bigl[\|u_{m}\|^{2}\bigr] \displaystyle=\frac{1-\rho_{0}}{1+\rho_{0}}\frac{\|\mu_{w}\|^{2}}{d} \\ \displaystyle+\frac{\sigma_{w}^{2}\bigl(1+\rho_{0}^{2}-2\rho_{0}\rho_{w}\bigr)}{1-\rho_{0}^{2}}, \end{aligned}\]

该式直觉是把一步预测误差拆成均值项与方差加自相关失配项，即使边际能量匹配，只要 \(\rho_{w}\) 不等于 \(\rho_{0}\)，第二项仍偏离单位能量。当漂移被收缩抵消而边际接近于 1，创新能量仍因转移失配而异常，极端强引导下粗带恢复而细带仍过正则，输出直接驱动创新流的 AUROC。下表为 Ditto 与 5B 参数 Wan 2.2 的多种子引导扫描，可对照单侧与静态方法的塌陷位置。

| Model | w | Residual σw2 | Residual Δℰ(w) | Detection AUROC (%) (↑) 1-Sided | Detection AUROC (%) (↑) Static | Detection AUROC (%) (↑) M-CTF | Detection AUROC (%) (↑) ΔGain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ditto | 0.5 | 0.67 | −0.13 | 5.1 | 60.2 | 96.9 | +36.7∗ |
| Wan 2.2 | 4.0 | 0.96 | −0.01 | 58.3 | 47.2 | 84.7 | +37.5† |

表中弱引导 Ditto 在 w 为 0.5 时种子方差仅 0.67，能量差为负 0.13，单侧 AUROC 跌到 5.1%，静态 Schur 流为 60.2%，而 M-CTF 达 96.9%，增益为 36.7 个百分点。Wan 2.2 在 w 为 4.0 时能量差为负 0.01，单侧与静态分别只有 58.3% 与 47.2%，M-CTF 达 84.7%。下图按对数引导轴展示能量分解与 3 条曲线的分离趋势，阴影为整群自助标准误。

[![原论文 Figure 2：Multi-seed verification of Proposition 3.1.](https://arxiv.org/html/2612.09929v1/fig2_cfg_mechanism.svg)](https://arxiv.org/html/2612.09929v1/fig2_cfg_mechanism.svg)

*论文图 2：引导强度扫描下残差能量收缩与单侧似然反转及双流恢复效果的多种子验证（原论文 Figure 2）。*

图中子图 a 显示总能量随引导单调回升而方差先降后升，子图 b 显示单侧曲线贴近零线而 M-CTF 在全部对数间隔尺度上保持高位，子图 c 显示跨架构下静态 Schur 贴近随机水平而 M-CTF 稳定领先。细带在 w 为 4.0 时方差收缩到 0.48，而粗带漂移在 w 为 7.0 时把总能量拉回 1 附近，这解释了为何必须做粗细分离而不能只看全维能量。

### 无运动二维标定与有限时域随时停止如何控制误报

训练与校准严格分离以防泄漏，创新流与 Schur 流只在真实拟合池上做极大似然，通道标定用 Dval 做排序高斯映射，Dstd 做子组正态尾校准，Dconf 做源加权与二维定位。开放通道映射为源加权 p 值，人脸通道映射为自适应近邻高斯核下的局部 p 值，坐标为对数人脸面积比加静态场景分量，后者来自 DINOv2 全局标记的时均主成分，不用光流从而避免相机平移漂移。几何门控仅用检出率与面积比，不看分数本身。

流式检验把每步分数减去状态基线后的轨迹最大值定义为超额统计量，基线按门控在开放与人脸内层阈值间插值，外层分位数在 Nstr 为 596 的外部流上按 1 减 alpha 分位取得，停止时刻为首次超过基线加增量的步数，具体定义如下式所示。

\[E(X)\coloneqq\max_{1\leq m\leq M}\bigl(S_{m}(X_{1:m})-\tau_{\mathrm{base}}(g_{m})\bigr),\]

该式直觉是把多步比较折成单次轨迹级比较，基线先吸收肖像与开放的状态偏移，超额分位数再统一控制族误报。极端上若基线恒为零则退化为无调整全局排序，若 horizon 为 1 则退化为离线分裂检验，输出的停止时刻天然为前缀可测。定理保证在 scorers 与基线冻结且校准流可交换时，误报概率不超过 alpha，目标分布偏离时上界增加总变差距离。

\[\begin{aligned} \displaystyle S(x) \displaystyle\coloneqq\bigl(1-g_{\mathrm{face}}(x)\bigr)\psi(z_{\mathrm{open}}) \\ \displaystyle+g_{\mathrm{face}}(x)\psi(z_{\mathrm{face}})-\psi(z_{\alpha_{0}}), \end{aligned}\]

该式把开放与人脸尾分数按几何门控加权再减去名义分位数，负分位数经软截断归零以免一侧正常掩盖另一侧异常。在门控为 0 或 1 时退化为单侧 p 值比较，在双变量标准正态下保持水平不超过 5.0%。推理时三编码器共享，协方差 O(d 平方) 递推，5 块中位耗时为 1,835.8 ms，单块为 367.2 ms，远小于 0.8 秒采集间隔，可在单卡上实时跟进。

### 主基准与流式检测在受控误报下取得何种收益

评测分两层，第一层为 3,576 个公开片段含 FakeAVCeleb，MAVOS-DD 与 MVAD，第二层为 2,320 个 held-out 片段含新合成 LTX-2-120 与 Hallo3-100 及四个片段与说话人均不相交的 held-out 集。离线报告阈值无关 AUROC，名义 alpha 为 5.0% 下的真实 FPR 与召回，流式报告族误报，4.0 秒内召回，中位延迟与 RTF。所有指标均为统计口径，未做人工听测 MOS 或 CMOS，主观听感缺失，神经代理分数也未使用，因此结论只在自动分数层面成立。下表为七个多模态基准上的精简子集，原文完整 Table 1 还含 MAVOS-DD，MVAD，THB 与 NativeAV 等列，本精简表未列出。

| Method | Detection AUROC (%) (↑) FakeAVCeleb | Detection AUROC (%) (↑) LTX-2 | Detection AUROC (%) (↑) Avg. | FPR (%) (↓) Dev | FPR (%) (↓) Held |
| --- | --- | --- | --- | --- | --- |
| DeMamba* (Cal.) (Chen et al., 2026a) | 50.9 | 63.5 | 68.4 | 41.3 | 37.7 |
| AVAD (Feng et al., 2023) | 80.6 | 33.2 | 47.2 | 43.3 | 28.0 |
| AVH-Align (Smeu et al., 2025) | 71.8 | 26.4 | 50.6 | 12.0 | 9.3 |
| ReStraV-TFCurv (Internò et al., 2025) | 62.9 | 61.1 | 60.7 | 9.0 | 4.7 |
| M-CTF (Ours) | 74.7 | 69.7 | 75.4 | 5.0 | 3.3 |

表中 M-CTF 平均 AUROC 为 75.4%，比最强真实方法 ReStraV-TFCurv 的 60.7% 高 14.7 个百分点，比监督 DeMamba 校准版本的 68.4% 高 7.0 个百分点，同时开发集最大 FPR 为 5.0%，held-out 为 3.3%。FakeAVCeleb 上 AVAD 虽达 80.6% 但误报高达 43.3%，M-CTF 为 74.7% 且真实误报为 0.0%。联合视听 LTX-2 上 M-CTF 为 69.7%，而 AVAD 与 AVH-Align 反转到 33.2% 与 26.4%。下图展示随时 AUROC 随观察时长单调上升与朴素重复阈值的误报膨胀。

[![原论文 Figure 3：Anytime t=0 streaming and authentic data scaling.](https://arxiv.org/html/2612.09929v1/fig3_streaming_and_scaling.svg)](https://arxiv.org/html/2612.09929v1/fig3_streaming_and_scaling.svg)

*论文图 3：随时检测随 horizon 增长的性能，朴素重复阈值的误报膨胀与真实数据规模效应（原论文 Figure 3）。*

图中子图 a 3 条运行最大值曲线从 0.8 秒到 4.0 秒持续上行，子图 b 显示朴素重复在 VGGSound 上把误报推到 10.25%，而超额排序把全部 5 个源与 held-out LTX-2 控制在 5.0% 以内，子图 c 显示真实数据从 5,000 个扩到 22,500 个在开发集与 DiT 基准上一致增益。下表为 t=0 流式在肖像 EchoMimic 与全量 MAVOS-DD 上的精简对照，完整逐源分解见附录。

| Stopping Rule | TPR (↑) / Delay (s) (↓) EchoMimic | TPR (↑) / Delay (s) (↓) MAVOS-DD | FPR (α=5%) Max | FPR (α=5%) ≤5% |
| --- | --- | --- | --- | --- |
| Naive Repeated | 50.0 / 1.6 | 24.4 / 0.8 | 10.25 | × |
| Global Order | 40.7 / 2.4 | 16.1 / 1.6 | 5.50 | × |
| Ville e-Process | 10.0 / 4.0 | 4.7 / 4.0 | 2.25 | ✓ |
| Excess Order (Ours) | 45.0 / 1.6 | 19.1 / 1.6 | 3.75 | ✓ |

表中超额排序在 EchoMimic 上 4.0 秒内召回为 45.0%，中位延迟为 1.6 秒，在 MAVOS-DD 上为 19.1% 与 1.6 秒，最大误报为 3.75%，满足 5.0% 名义界。朴素重复虽召回略高但最大误报达 10.25%，全局排序达 5.50%，均越界，Ville 电子过程虽误报低但召回坍缩到 10.0% 与 4.7%。8.0 秒部分伪造外推上认证前误报仅 1.13%，中位事后延迟为 1.15 秒。

### 因子消融，数据规模与粒度边界揭示何种代价

同一分数下比较 4 种校准可分离定位的贡献，指标为 9 个开发集平均 AUROC，单种子 Wan 2.2 AUROC，以及 7 个源与 5 个取景组的最大 FPR。单侧 NLL 对应死区趋于无穷的特例，静态同步对应去掉前缀历史的特例，一维定位对应场景权重为零的特例。下表为三类状态最小值，均值与最大误报的精简子集，原文完整 Table 5 还含开发集与 Ditto 单列的数值，本精简表未列出。

| Variant (Nfit) | AUROC (%) (↑) Dev | AUROC (%) (↑) Ditto | AUROC (%) (↑) Wan 2.2 | Overall (%) Min. ↑ | Overall (%) Avg. ↑ | Overall (%) FPR ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| 1-Sided NLL (22.5k) | 38.4 | 24.8 | 61.4 | 24.8 | 41.5 | 100.0 |
| Innov. Flow (22.5k) | 55.6 | 87.1 | 83.9 | 55.6 | 75.5 | 10.40 |
| Schur Flow (22.5k) | 76.8 | 58.1 | 44.4 | 44.4 | 59.8 | 5.25 |
| M-CTF (5.0k) | 73.5 | 77.7 | 50.1 | 50.1 | 67.1 | 5.25 |
| M-CTF (22.5k, Ours) | 76.6 | 84.5 | 73.3 | 73.3 | 78.1 | 5.00 |

表中单侧 NLL 平均仅 41.5% 且最大误报达 100.0%，验证命题的反转预言。创新流在 Ditto 与 Wan 2.2 上分别达 87.1% 与 83.9% 但最大误报为 10.40%，Schur 流在开发集达 76.8% 但在 Wan 2.2 上跌到 44.4%。等权重融合把三类状态最小值抬到 73.3%，比单流分别高 17.7 与 28.9 个百分点，平均达 78.1% 且误报为 5.00%，代价是在四个生成 held-out 上比高引导最优点低约 3 个百分点。下图对应 Hallo 序列与局部分脸交换的粒度边界。

[![原论文 Figure 4：Operational scope and held-out false-alarm analysis.](https://arxiv.org/html/2612.09929v1/fig4_boundary_audit.svg)](https://arxiv.org/html/2612.09929v1/fig4_boundary_audit.svg)

*论文图 4：恒定引导与退火引导肖像序列及局部分脸交换上的适用边界与 held-out 误报审计（原论文 Figure 4）。*

图中子图 a 显示恒定引导 Hallo 与 Hallo2 分别达 92.89% 与 82.72%，而退火引导 Hallo3 跌到 49.72%，局部分脸 DFDC-600 为 51.93%，均接近随机水平。子图 b 显示 1,160 个 held-out 真实片段上每基准 FPR 不超过 3.3%，混合后仅 1.64%。这说明 0.8 秒轨迹对晚期退火到 1 的功率调度与保留原声头动的空间换脸无能为力，监督 DeMamba 校准后仍高达 37.67% 误报，AVAD 在 Hallo3 上 62.30% 的高值不能跨条件比较。

数据规模从 5,000 个扩到 22,500 个带来平均 11.0 个百分点增益，Wan 2.2 上达 23.2 个百分点，源于 36 维细带协方差更锐利。二维核把野外人脸误报从 11.82% 与 16.75% 压到 3.50% 以内，相机二维平移与三维透视下真实 FPR 保持 0.00%，协变量漂移为 0.0000。未被超越的反例是 Jimeng 3.5 上 M-CTF 比 ReStraV 低 14.1 个百分点，Sonic 扫描增益多为不显著，说明功率跟随创新偏离而非普适最优。

### 假设边界，复现核对与工程选型建议

方法依赖三个关键假设，一是校准流与测试真实流可交换，以使超额分位数有效，二是静态取景坐标足以吸收尺度与场景异质性，三是 0.8 秒粒度足以捕捉头动与唇动转移。任一假设破坏时，保证退化为总变差距离加权的上界，而非无条件有效。内层 893 条流估计基线，外层 596 条流估计超额分位数，训练、选择与标定严格分离。来源偏移或场景外推增大时，阈值仍有上偏风险，需以分组误报核验，而不能只看平均指标。

#### 互补流分工与因果执行顺序

时间创新流面向弱引导下的方差收缩，去除静态基线后比较相邻块的状态转移。它在真实主成分子空间中建模自回归条件，以创新能量、滞后失配与预测增益刻画漂移。粗带刻画头动主方向，细带刻画唇动细节，弱引导下细带先收缩而粗带漂移补偿收缩。三步方差比在真实创新下为 1.0，滞后失配时偏离 1.0。即使边际能量接近真实语音，自相关失配与多步漂移仍会在创新坐标中显现，从而恢复单侧似然在收缩区失效的灵敏度。

跨模态 Schur 残差流面向解耦与过耦合 2 个方向，岭回归提取跨模态残差后映射为标准坐标。双侧尾同时惩罚解耦与合成过耦合，开放场景与人脸通道采用折叠双侧形式，面部运动通道另设死区壳抑制静音暂停。死区参数取 1.5，静音段方差被大幅压缩，而异常运动与过度收缩仍会触发上尾或下尾，从而兼顾自然停顿与联合合成的干净假象，避免单侧分数在联合建模下反转。

离线与 t = 0 直播共用同一前缀不变特征，视觉、语音与声学编码器均严格前向更新，协方差以二次时间递推，避免未来信息泄漏。标准化通道经平滑最大值聚合为开放与人脸分数，再经源加权与二维核映射为一致 p 值，最后由人脸门控加权并扣除标称分位数得到统一分数。直播按轨迹超额与基线加容限在每 0.8 秒判定，中位延迟 1.6 秒，单块耗时 367 毫秒，实时率为 0.46 倍，远低于采集间隔。

#### 编码器维度与标定划分

编码器侧 3 路特征均满足前缀不变，视觉采用 768 维自监督骨干并配合因果人脸裁剪，语音采用 768 维因果缓冲编码，声学采用 512 维因果窗口编码，任一步只见当前及过去分块。真实主成分子空间按模态划分维度，开放视觉与面部运动取 48 维并拆为 12 维粗带与 36 维细带，开放声学取 40 维并拆为 16 维与 24 维，音画映射取 36 维并拆为 16 维与 20 维。时间创新流训练 4 条因果流，跨模态残差流拟合 20 条子空间流，开放域与人脸域分别形成 16 个与 22 个标量通道，再经排序映射转为标准坐标。

标定侧三划分严格隔离，验证集 1,461 个片段负责模型选择与排序映射，标准化集 1,472 个片段负责子组尾部分布标定，校准集 1,489 个片段负责源加权与二维核参考池。直播标定在校准集内再按 60 比 40 分层，内层 893 条流估计随门控变化的基线，外层 596 条流估计轨迹超额分位数。离线在标称 5% 下以零为界，直播以基线加容限为界，容限在 4.0 秒下取 0.238，内层基线开放与人脸分别取 0.140 与 -0.161，推理时逐块更新门控与取景坐标并与参考池比较。

真实数据规模直接影响细带协方差的锐度，从 5,000 个扩至 22,480 个时，平均指标与开放场景扩散指标同步提升。粗带与细带的子空间划分解释了增益来源，强引导恢复粗带方差而细带仍过度正则，创新流因此在两带失配中保持优势。若真实池偏重演播室肖像而缺少野外开放语音，二维核在高开放坐标处分位数放宽，阈值不确定性随之放大，应优先补充野外数据而非重复演播室肖像。

运动稳健性来自静态取景设计，仅用对数面积比与静态全局特征投影定位，不引入光流，因此相机平移不会抬高阈值。在二维平移与三维透视重采样下，真实误报保持为 0.0%，边框速度伪造下的门控与场景坐标漂移为零。强透视会衰减弱引导唇动线索，检测率有所回落，但阈值侧保持稳定，符合定位有效性的总变差上界预期。

#### 粒度边界、复现核验与部署取舍

0.8 秒边界决定了适用范围，恒定引导的肖像扩散保留清晰轨迹偏离，而后期退火将引导强度拉回至 1.0 附近，粗粒度能量与头动漂移同时趋近于零，分数回落至随机水平附近。局部分脸保留原说话人语音、头动与背景，跨模态动力学完整无损，轨迹检验同样难以响应。两类机制均非阈值选择问题，需以 25 Hz 唇动流与空间边界线索补足，不可单靠平均值选型掩盖边界失效。

在六个留出基准的 1,160 个真实片段上，方法保持每基准误报不超过 3.3%，汇总误报为 1.6%。七个开发真实来源与五个取景分组的核验表明，一维尺度池化会推高野外人脸误报至 11.8% 到 16.8%，而二维静态取景将各组控制在 3.5% 以内。评测未含人工听测，AUROC 与部署召回不能直接换算为主观可懂度，经验误报下的理论上限召回明显高于实际可达召回，需分别报告。

复现需区分三件事，算法描述与超参已较完整，第三方存档链接当前可达但不能等同作者官方已公开，权重与 22,480 个真实池是否提供下载原文未披露，系统能否一键运行亦无说明。建议先冻结验证、标准化与校准划分及其 60 比 40 内外分层，再复现弱引导与联合过耦合两个极端，最后核对开放场景误报是否越界，避免以单点最优掩盖分组风险。

工程上若场景为直播连麦与新闻核验，可采用 t = 0 超额停止，以 1.6 秒中位延迟换取族误报控制，余量充足。若目标含退火肖像或局部分脸，应并联空间伪造检测与人工复核，不可单独依赖轨迹分数。若真实数据不足 5,000 个，优先扩充野外开放场景而非重复演播室肖像，否则二维核的外推宽度会放大阈值不确定性，长时 8.0 秒以上监控更需重新标定容限。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：0.8 秒因果步长共 M=5 步对应 4.0 秒离线窗，视觉 DINOv2-B/14 为 768 维 12.5 Hz，音频 WavLM-Base+ 为 768 维 0.40 秒因果跳步加 1.60 秒历史缓冲，CLAP 为 512 维因果窗，每 0.8 秒块 367.2 ms，RTF 为 0.46 倍
- **训练与评测数据**：仅用真实视频训练与校准，拟合池 Nfit 为 22,480 个并设 5,000 个等预算对照，Dval 为 1,461 个，Dstd 为 1,472 个，Dconf 为 1,489 个，流式内层 Nin 为 893 个，外层 Nstr 为 596 个，评测为 3,576 个公开片段加 2,320 个 held-out 片段
- **算力与训练耗时**：单块 NVIDIA RTX PRO 6000 Blackwell GPU 上 5 块共 4.0 秒端到端中位耗时为 1,835.8 ms，原文未披露完整训练步数与多卡配置
- **核心超参数与配置**：四路因果 Cholesky 样条创新流用 8 个有理二次样条区间，AdamW 学习率为 5×10-4 加余弦衰减，Schur 流岭参数为 lambda，正则死区 kappa 为 1.5，名义水平 alpha 为 5.0%，流式增量为 delta 为 0.238
- **推理速度与部署开销**：每块 367.2 ms，RTF 为 0.459 倍，协方差按 O(d 平方) 递推更新，三路冻结编码器共享，前缀得分与离线前缀严格一致
- **开源产物与协议状态**：原文给出代码链接并指向第三方存档，当前第三方链接可达，但本次证据不能证明作者官方仓库已公开或可直接运行，权重与数据发布状态原文未披露
- **附录与补充材料要点**：附录给出命题 3.1 定理 3.2 命题 3.3 证明，六个 held-out 基准构造，8.0 秒部分伪造外推，相机平移与透视压力测试，以及 Ditto Wan 2.2 Sonic 的 16 个引导尺度完整分解

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.09929v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：7 基准平均 AUROC 达 75.4% 超最强真实基线 ReStraV-TFCurv 达 14.7 个百分点且持有集 FPR 仅 3.3% 保持低虚警。

- 核心优势：Ditto 弱引导 w=0.5 时达 96.9% 较静态 Schur 流高 36.7 个百分点，并在 LTX-2 上以 69.7% 避免同步基线反转至 26.4% 至 33.2%。

- 核心优势：流式 1.6s 中位延迟下族 FPR 最大值 3.75% 显著低于朴素重复阈值 10.25%，且实测每块 367.2 ms 与 RTF 为 0.459×。

- 主要短板：FakeAVCeleb 单列 74.7% 落后于 AVAD 的 80.6%，且 LTX-2-120 上完整 M-CTF 的 69.69% 低于单 Schur 流 75.19% 并非全优。

- 主要短板：Hallo3-100 仅 49.72% 与 DFDC-600 仅 51.93% 近机遇线，结论依赖 0.8s 粒度与真实可交换性需 25 Hz 唇动与空间模块扩展。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
