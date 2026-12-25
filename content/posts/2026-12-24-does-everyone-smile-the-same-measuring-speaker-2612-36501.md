---
title: "Does Everyone Smile the Same? Measuring Speaker-Emotion Interactions in Talking Face Generation"
date: 2026-12-24
draft: false
tags: [语音驱动人像视频生成, 评测协议, 统计分析, 模型比较, 基准测试]
categories: [论文速递]
description: "SEPA 把说话人乘情绪轮廓拆成方向对应与相对能量，主基准显示现有生成器在表情类别和外观改善的同时仍普遍抹平或错配个人模式，而匹配参考、统一增强与更强个人化都只在特定口径下带来有限收益。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36501"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "说话人—情绪交互如何被测量：说话人脸生成的 SEPA 诊断"
paper_digest_original_title: "Does Everyone Smile the Same? Measuring Speaker-Emotion Interactions in Talking Face Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36501v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36501v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36501v1.pdf"
paper_digest_version_manifest_sha256: "bc070d77739f3a7ca99c1f7793c803b8ff2824a01e720aec6858f23bcd02efd2"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SEPA 把说话人乘情绪轮廓拆成方向对应与相对能量，主基准显示现有生成器在表情类别和外观改善的同时仍普遍抹平或错配个人模式，而匹配参考、统一增强与更强个人化都只在特定口径下带来有限收益。"
paper_digest_reader_sections: [{"heading":"说话人脸会做表情，为何仍可能抹平每个人的笑法","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从面部动作单元轨迹到 SEPA 的评价主路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双中心化、交叉矩与三个标量各自回答什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨模型面板的主结果与共用情绪复现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"匹配对象、强度校准及测量控制能解释多少差距","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"人工判断、统计不确定性与应用边界","index":6,"kind":"limitation","roleLabel":"适用边界"},{"heading":"把 SEPA 用于诊断而非单一排行榜","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hao Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wei Zheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kailei Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qun Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dianhui Chu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhiying Tu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yanyan Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bing Qin"}]
paper_digest_abstract_sha256: "4ca5aeea4ff74ac53c21173c751ac3f49fd0caee12fe632750cdf4178b10452f"
paper_digest_sidecars: {"citation.bib":{"sha256":"6053d06fa0953e0a752008302795b5e72cfd50b5bb970e58ef35badd5f8e1cf5","url":"/audio-research-portal/client/papers/2026-12-24/2612-36501/citation.bib"},"citation.json":{"sha256":"0bad432fef040a94241815176c0653c7ca9c8aa4cb5a582d4f1067d7fc434cbb","url":"/audio-research-portal/client/papers/2026-12-24/2612-36501/citation.json"},"citation.ris":{"sha256":"c0e5ada51853b1974ef8d8bd748cdfbf40d5d207f42525ac6108e30c694d1379","url":"/audio-research-portal/client/papers/2026-12-24/2612-36501/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"03d78a1ca104fe32b5343faaac679831e768691f9530a0d3e6b480ce1608a19f","url":"/audio-research-portal/client/papers/2026-12-24/2612-36501/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3ddfdb5f1e6aed10a90ad7255e7a416e58ec9d925567c8517d077a4740163f77"
paper_digest_api_reader_plan_sha256: "b3a25ccf348ef328b6209c49709e244676ed22b1c1c9eb31066ebc8967314f86"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "20a17f8f87a311011a6fd7ca583d3083f595ecc8cac5679bcea27481be062c2d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1a0bd1c23c6b97eb388b5a020cd5d2536dfd03d1380948212e5a1655e90b5bbe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bc7835f159966d81cbee55cb00c0377360319632e54d1b180e3a704af1c61ba4"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4cddf1d796eaa7d96c46b3850d5a9a8c548426796208597aa7b7b246a6defa45"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 说话人—情绪交互如何被测量：说话人脸生成的 SEPA 诊断

> 英文题目：*[Does Everyone Smile the Same? Measuring Speaker-Emotion Interactions in Talking Face Generation](https://arxiv.org/abs/2612.36501v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.4/10 | 技术严谨 7.7/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Hao Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Wei Zheng：机构信息未能从 arXiv PDF 文本可靠映射
- Kailei Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Qun Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Dianhui Chu：机构信息未能从 arXiv PDF 文本可靠映射
- Zhiying Tu：机构信息未能从 arXiv PDF 文本可靠映射
- Yanyan Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Bing Qin：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 说话人脸生成器接收静态人像，并可由语音、情绪标签、表情预设或风格参考驱动，输出口型与表情视频。常规评测多检查图像质量、身份保持、唇形同步和情绪分类，但这些指标可能允许生成器保住每种情绪下的笑容幅度分布，却把最明显的笑容分配给错误的说话人。未中心化的相关会混入说话人总体动作量和情绪共同反应；单次查询均值自身平方又会把测量噪声算入可复现变化。

**核心思路与方法架构：** 核心洞察是不同人对同一情绪的稳定动作偏差构成可按说话人复核的“表情指纹”，评测应问这些偏差能否在新语句中重现，而非只看共享的平均表情幅度。处理时对既有视频或生成结果冻结运行同一面部动作检测，得到 6 个面部动作单元（Facial Action Unit，AU：AU1、2、4、6、12、15）轨迹，插值到 25 Hz 并做三点中值滤波；每段以第 95 与第 5 百分位之差表示动作摆幅，组成说话人×情绪×AU 轮廓。统计模块先做双中心化以剥离说话人总体动作量、情绪共同反应和总均值，再用两个互不相交的历史语句块与 4 个查询句的跨语句内积估计可复现能量；记记录与生成轮廓为 R、G，能量为 S、T，内积为 U，则 SEPA（Speaker–Emotion Profile Alignment）斜率 b=U/S、相对能量 q=T/S、归一化误差 L=∥G−R∥²/S，且 T>0 时 b=√qρ，以分离幅度与方向 ρ。若记录能量不稳定或生成能量非正，按规则弃权或保留有符号矩；整套流程为闭式统计与冻结推理，不改生成器权重。

**关键实验与核心代价：** 下列比较统一采用原文报告的 SEPA 斜率 b 作为指标。MEAD 的 8 位说话人、4 情绪面板上，完整 6 个 AU 的原文幅度斜率（Full 条件，即 SEPA 斜率 b）显示录音为 0.810，并在 576 个组内受限置换中排第 1；生成条件里最高的 TalkLikeYou Swap 为 0.193，低于录音。CREMA-D 的 40 人、愤怒、快乐和悲伤三情绪面板上，原文 SEPA 列（斜率 b）显示录音为 1.072，生成组最高的 Xemo-Talker 为 0.076，低于录音；在两数据集均可对照的三情绪设置下，6 个共享配置的 12 个“生成减录音”配对 95% 区间全部低于 0。在 CREMA-D 40 人强度干预中，固定同一情绪的指令分布后循环错配个体强度，全量个体化的 Full 相对错配的 Reassigned 的 b 高 0.0279（95% 配对区间 [0.0036, 0.0580]），q 只高 0.0017（[-0.0194, 0.0210]）；但把每条指令统一设为 0.75 的 Strong 相对默认 0.5 的 Base 也把 b 提高 0.0448（[0.0175, 0.0750]），Full 与 Strong 的差区间跨 0，说明个体化匹配并不稳定优于更强的统一增强。整套评测覆盖七个模型家族、4,416 个基准视频，成本来自冻结 AU 提取与多轮配对重采样，SEPA 本身不训练新生成器；人工侧 59 个有方向多数的判断中，轮廓贡献与多数选择的一致率为 58.6%，按说话人加权 95% 区间 42.0%–75.2% 包含随机水平。

**适用边界与深读导览：** SEPA 依赖同一说话人在独立语句上的历史记录，测量的是片段内 AU 摆幅，不能恢复持续静态表情、笑容时序或主观情绪。两套脚本化语料均未分离不同录制日，检测器对特定人脸的偏差也不会因交叉内积自动消失；EDTalk 的公开划分还把本评测的 MEAD 说话人放入可达训练池，实际检查点是否暴露未获核实。深读时应重点考察分母 S 的稳定性、q 与 ρ 的分解、保持指令分布不变的再分配，以及负的有限样本 q 或 L 为何不能解释为总体负能量。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 说话人脸会做表情，为何仍可能抹平每个人的笑法

说话人脸生成把一张静态肖像和一段驱动音频转换为连续说话视频。这里的“情绪” 指被指令的表情类别，与说话人的主观感受分属不同层面。即使生成结果准确呈现“快乐”，不同人的笑法仍可能不同：有人嘴角幅度很大而眉部少动，有人相反；这种相对模式还可能在新句子上重复出现。

常规指标分别考察画面结构、身份外观、唇形同步和情绪类别，用来回答生成视频是否清楚、是否像本人、口型是否合拍、分类器是否认出表情。另有一类问题聚焦指令分派：当同一组命令发给多位说话人时，较宽的嘴角动作是否落在本应较宽的人身上。一个生成器可以完全复现每种情绪内部的幅度分布，同时把 2 位说话人的特征性反应对调。

问题因此落在“说话人乘情绪” 的交互项上：先去掉某人一贯动作较多或较少的主效应，再去掉所有人对某情绪的共同反应，剩下的才是此人在该情绪下相对自己与群体的偏离。测量需要覆盖这种偏离在新句子上是否可重复，以及其方向与录音是否一致。说话人—情绪轮廓对齐（Speaker–Emotion Profile Alignment，SEPA）把前者量化为相对能量 \(q\)，把后者量化为斜率 \(b\)，再用归一化轮廓误差 \(L\) 合并两者。

### 从面部动作单元轨迹到 SEPA 的评价主路

#### 评价对象与信号规格

与只比较逐帧或逐片的指标相比，SEPA 的实质增量是保留“同一人跨情绪” 的符号结构，并用独立历史录音作参照；画面质量、身份与同步仍由原有指标评估。评价对象是生成视频，打分依据由六个面部动作单元（AU）构成的轮廓，单个时刻的峰值另有相应指标。评测器观察同一说话人的其他语句，参照由这些其他语句构造，待评分句子走查询路径。

每个片段的信号路径如下。首先用 LibreFace 的 DISFA 检查点估计 AU1、AU2、AU4、AU6、AU12 与 AU15 6 路轨迹；有效测量插值到 25 Hz，并做 3 点中值滤波。随后对每路取 \(Q_{95}-Q_{05}\) 作为片段内位移范围，得到一个 6 维描述符 \(f(v)\)。原文要求至少 90% 有效采样、约 1 秒覆盖，且内部空隙上限为采样间隔再加 120 ms。

取一段假设的 1 秒片段作教学追踪：按 25 Hz 会得到约 25 个时间点、每点 6 路 AU，形成 \(25 \times 6\) 的轨迹；规则过滤后压缩为 \(1 \times 6\) 的描述符。该片段若是音频，16 kHz 的 SyncNet 分支会有 16,000 个采样点，该分支专用于视听同步，AU 轮廓只取自视频侧。生成器内部张量维度、码率与模型参数在原文中属于未披露项。

在 MEAD 上，4 个查询片段在同一说话人和情绪格内取平均，形成 \(8 \times 4 \times 6\) 的查询矩阵；CREMA-D 对应 \(40 \times 3 \times 6\)。每位说话人另有不相交的两段历史录音块 \(A\) 与 \(B\)，每个查询位置对应一个中心化后的矩阵 \(D_k\)，原文取 \(K=4\)。本文评测流程加载现有生成器与评分网络，按各自条件各渲染一次，随后执行确定性测量、交叉矩和统计重采样，生成器与评分网络参数保持冻结。推理采用离线评测流程；流式前瞻、RTF、TTFA、显存与延迟属于原文未报告的运行指标。

下文选取的样本把 M007 与 W036 的快乐语音并排展示，并给出 Xemo-Talker 经双中心化后的一个 AU12 计算和整套矩估计。

![原论文 Figure 1：A selected example of amplitude compression.](/audio-research-portal/images/papers/2612.36501/figure-1-4707df3bac517287.png)

*论文图 1：说话人脸幅度压缩示例：一位说话人的双中心化计算与独立历史交叉矩得分（原论文 Figure 1）。*

在子图 (a) 中，录音里 M007 与 W036 的 AU12 范围分别为 0.74 与 2.10，差 1.36；Xemo-Talker 输出为 0.98 与 1.05，差缩到 0.07。子图 (b) 对 ID 007 的快乐格子给出双中心化计算：Xemo M007 的 \(0.976-0.382-1.239+0.567=-0.078\)，其中四项依次是片段值、说话人均值、情绪均值与面板均值；录音中 M007 与 W036 的偏离分别为 −0.388 与 +0.551，生成后为 −0.078 与 −0.057。

子图 (c) 用 6 路 AU 与四个查询位置给出交叉矩：\(\hat S=0.029764\)、\(\hat U=0.004597\)、\(\hat T=0.017616\)。按定义可算 \(b=\hat U/\hat S\approx 0.154\)、\(q=\hat T/\hat S\approx 0.592\)，用未舍入中间量代入 \(L=1+q-2b\) 得 1.283；若直接使用显示后的 0.154 与 0.592 会得到约 1.284，这是舍入差。该例用于展示幅度压缩，正式评分沿用独立历史录音构造的矩估计。

### 双中心化、交叉矩与三个标量各自回答什么

#### 双中心化与三个标量

对每路 AU 的说话人乘情绪均值做均衡双因素中心化：\(C(X)_{pe}=X_{pe}-X_{p\bullet}-X_{\bullet e}+X_{\bullet\bullet}\)，并与生成矩阵 \(Y\) 一样记 \(R=C(X)\)、\(G=C(Y)\)。把两个中心化张量的内积写成 \(\langle A,B\rangle=(PEd)^{-1}\sum_{p,e,j}A_{pej}B_{pej}\)，再定义 \(S=\langle R,R\rangle\)、\(T=\langle G,G\rangle\)、\(U=\langle R,G\rangle\)。

当 \(S>0\) 时，\(b=U/S\)、\(q=T/S\)、\(L=\lVert G-R\rVert^2/S\)，目标分别是 \(b=1\)、\(q=1\)、\(L=0\)。这里 \(b\) 是过原点最小二乘斜率的总体版本，其符号可正可负；负值表示投影方向与录音相反。沿录音方向之外还可能存在任意正交变化，因此整体判断还需同时看 \(q\) 与 \(L\)。

在 \(T>0\) 时还可写 \(q=b^2+(\lVert H\rVert^2/S)\)，其中 \(H=G-bR\) 与 \(R\) 正交，并得到 \(L=(1-b)^2+(q-b^2)=(1-\sqrt{q})^2+2\sqrt{q}(1-\rho)\)，其中 \(\rho=U/\sqrt{ST}\) 为使用交叉历史矩的方向对应。若 \(T=0\)，原文规定 \(L=1\)，\(\rho\) 未定义。由这组量可见，低 \(b\) 的两类来源分别是可重复能量不足与方向错配；要区分总体抹平与错配，还需结合 \(q\) 和交换实验。

#### 交叉矩、负估计与弃权规则

直接平方一个带噪声的 \(\hat R\) 会高估 \(S\)，因此原文用两块不相交历史录音 \(A,B\) 与 \(K=4\) 个单独中心化的查询矩阵 \(D_k\)：\(\hat S=\langle A,B\rangle\)、\(\hat U=\langle(A+B)/2,\bar D\rangle\)、\(\hat T\) 为所有 \(i<j\) 的 \(\langle D_i,D_j\rangle\) 平均，再代入 \(L=1+q-2b\)。在块误差无偏且跨块误差内积期望为零时，三个矩估计无偏；比值仍可能有偏，小信号时分母不稳定。

有限样本中出现负的 \(\hat q\) 或 \(\hat L\) 不推翻总体定义；原文直接保留有限样本估计并报告区间。若 \(S\) 的说话人自助区间下端点 \(\le 0\)，就只报告矩并把该层标为不确定；若 \(\hat T\le 0\)，同样只报告矩并省略平方根诊断。置换检验把整位说话人的全部情绪一起移动：这会保持每个情绪内的轮廓分布与总体 \(q\)，同时改变 \(b\) 与 \(L\)。

下面的假设条形图把两种常见失配并排显示：一种消除所有说话人乘情绪偏离，另一种保留偏离但把 2 位说话人的轮廓互换。

![原论文 Figure 5：Two ways to lose personalization. Bars show hypothetical movement amplitudes.](/audio-research-portal/images/papers/2612.36501/figure-5-abce9d0f684a3a24.png)

*论文图 5：假设条形图：扁平化消除交互，交换说话人保留能量却反转方向对应（原论文 Figure 5）。*

参考面板中 2 位说话人在微笑与皱眉上的相对高度不同，对应 \((b,q,L)=(1,1,0)\)。抹平面板把每人的轮廓压平到只余主效应，得到 \((0,0,1)\)；交换面板保持偏离能量 \(q=1\)，同时使方向反转为 \(b=-1\)，于是 \(L=1+1-2(-1)=4\)。3 种面板的说话人总体均值可以相同，因此仅检查均值和分布会漏掉身份错配。

### 跨模型面板的主结果与共用情绪复现

#### 评测面板、指标方向与主结果

主结果来自 7 个模型家族：Wav2Lip、SadTalker、Hallo、EDTalk、PC-Talk、TalkLikeYou 与 Xemo-Talker。MEAD 取 8 位说话人的 4 种情绪和 2 级强度，每格 4 个查询，共 128 段；每条件生成 12 个配置，共 1,536 段生成视频。CREMA-D 采样 40 位说话人的 3 种共同情绪，每格 4 句，共 480 段查询；6 个共用配置产生 2,880 段视频。两组共 4,416 段生成视频。

条件输入随模型而异：Wav2Lip、SadTalker、Hallo 用音频；EDTalk 用表情视频或预设；Xemo-Talker 接收情绪类别；PC-Talk 接收情绪命令与可选风格视频；TalkLikeYou 接收习惯参考。表中 EmoAcc 是 FER+ 分类器按片段给出的准确率（%），IDcos 为身份嵌入余弦，SSIM 为结构相似性，PSNR 以 dB 计，lipNME 为归一化唇部关键点误差，LSE-D 与 LSE-C 为 SyncNet 的视听距离与置信度。四项配对视觉指标中，PC-Talk 与 TalkLikeYou 的 CREMA-D 数值使用 477 段，其余用完整面板。主表汇总自动指标；人工平均意见分由独立评分实验承担。

下面保留原始六列抽取矩阵。第一列同时承载模型或变体以及 EmoAcc、IDcos、SSIM、PSNR、lipNME 五个量，第二、三列是 LSE-D 与 LSE-C，后三列依次是 SEPA、q 与 L；↑ 表示越大越好，↓ 表示越小越好，录制行的配对视觉项用破折号占位。

| Generation setting Emotion and identity Visual fidelity Model Variant EmoAcc↑ IDcos↑SSIM↑PSNR↑lipNME↓LSE-D↓LSE-C↑ | Lip sync |  | Expression profiles SEPA | Expression profiles q | Expression profiles L ↓ |
| --- | --- | --- | --- | --- | --- |
| A. MEAD 8 speakers, 4 emotions, 128 queries per condition |  |  |  |  |  |
| Recordings 38.3 — — — — | 7.933 | 6.838 | 0.810 | 0.800 | 0.179 |
| Wav2Lip 0.0 0.7868 0.587 20.98 0.0784 | 6.618 | 8.548 | 0.026 | 0.008 | 0.956 |
| SadTalker 0.0 0.7722 0.576 20.65 0.0731 | 7.591 | 6.880 | −0.016 | 0.009 | 1.041 |
| Hallo 0.0 0.7769 0.577 20.81 0.0663 | 8.430 | 6.000 | 0.029 | −0.091 | 0.850 |
| EDTalk Label 20.3 0.5921 0.522 18.75 0.0700 | 8.045 | 6.262 | 0.095 | 1.727 | 2.538 |
| Self 0.0 0.6850 0.497 18.27 0.0858 | 8.096 | 6.073 | −0.072 | 0.631 | 1.776 |
| Swap 0.0 0.6664 0.496 18.20 0.0836 | 8.006 | 6.233 | 0.071 | 0.351 | 1.210 |
| PC-Talk Base 27.3 0.8084 0.596 21.04 0.0578 | 7.357 | 7.222 | 0.105 | 0.351 | 1.141 |
| Self 31.2 0.8091 0.594 21.01 0.0591 | 7.578 | 6.909 | 0.105 | 0.341 | 1.132 |
| Swap 30.5 0.8090 0.595 21.01 0.0591 | 7.573 | 6.923 | 0.098 | 0.340 | 1.144 |
| TalkLikeYou Self 6.2 0.7903 0.599 21.17 0.0666 | 8.134 | 6.150 | −0.077 | 0.701 | 1.855 |
| Swap 4.7 0.7839 0.595 21.07 0.0727 | 8.429 | 5.968 | 0.193 | 0.430 | 1.044 |
| Xemo-Talker 71.9 0.7844 0.581 21.00 0.0648 | 8.063 | 6.393 | 0.154 | 0.592 | 1.283 |
| B. CREMA-D 40 speakers, 3 emotions, 480 queries per condition |  |  |  |  |  |
| Recordings 24.0 — — — — | 7.164 | 6.408 | 1.072 | 1.061 | −0.083 |
| PC-Talk Base 0.2 0.8608 0.668 21.82 0.0519 | 7.227 | 6.860 | 0.039 | 0.076 | 0.998 |
| Self 0.4 0.8616 0.670 21.88 0.0501 | 7.511 | 6.499 | 0.049 | 0.082 | 0.983 |
| Swap 0.4 0.8618 0.670 21.87 0.0501 | 7.508 | 6.499 | 0.051 | 0.077 | 0.976 |
| TalkLikeYou Self 1.7 0.8377 0.673 21.80 0.0479 | 7.798 | 5.606 | 0.025 | 0.063 | 1.014 |
| Swap 0.6 0.8266 0.658 21.57 0.0533 | 8.149 | 5.349 | −0.009 | 0.084 | 1.101 |
| Xemo-Talker 50.6 0.7861 0.568 19.76 0.0664 | 8.417 | 4.689 | 0.076 | 0.252 | 1.101 |

两个面板的录音基线分别为 \(b=0.810\) 与 \(b=1.072\)，而所有展示的生成行都低于同面板录音。这一共同差距超出外观或同步单项的范围：Xemo-Talker 的 EmoAcc 在 MEAD 为 71.9%、在 CREMA-D 为 50.6%，但 \(b\) 只有 0.154 与 0.076；EDTalk Label 在 MEAD 的相对能量 \(q=1.727\) 很大，方向 \(b=0.095\) 仍小；PC-Talk 多项身份、结构与唇形指标较高，\(b\) 也只在 0.039 至 0.105 之间。

表内负值需结合有限样本交叉积的定义解读。Hallo 在 MEAD 的 \(q=-0.091\) 是有限样本估计，总体参数保持非负含义；去掉查询 007 后该值变为 0.052；录音与生成条目的 \(L\) 也可为负。TalkLikeYou 的 Swap 在 MEAD 给出 \(b=0.193\)，高于同模型 Self，显示换用他人参考的效果随模型与情绪面板变化。EmoAcc 只反映分类器判读；表情自然度与相似度由另设的人工判断补充。

#### 共用情绪复现与身份检索

去掉 MEAD 的惊讶后，两个面板只保留愤怒、快乐与悲伤 3 种共同情绪，并重算所有均值与交叉积。六个共用配置在两个面板的 12 个“生成减录音” 区间全部位于 0 以下；CREMA-D 上 PC-Talk 三个变体的 \(b\) 区间虽高于 0，但仍远小于留出录音。

![原论文 Figure 2：Replication across shared emotions. (a) SEPA on anger, happiness and sadness, with pointwise…](/audio-research-portal/images/papers/2612.36501/figure-2-b353307ca4075124.png)

*论文图 2：三种共同情绪下的 SEPA 复现与 CREMA-D 说话人身份检索（原论文 Figure 2）。*

子图 (a) 的录音斜率为 MEAD 0.801、CREMA-D 1.072，六个共用配置的点估计在 MEAD 约 −0.162 至 0.265、在 CREMA-D 约 −0.009 至 0.076；其区间多跨 0 或较宽，与录音的成对差区间均低于 0。子图 (b) 把 3 种情绪的 6 路中心化范围展平成 18 维向量，仅用表情轮廓做身份检索；外观嵌入由身份指标单独承担：录音在独立最近邻与一对一匹配中命中 30 与 34，共 40 位；生成配置分别不超过 1 与 4。虚线表示均匀猜测的 1 个期望命中。两种检索作为旁证；SEPA 的矩定义仅使用轮廓交叉积。

### 匹配对象、强度校准及测量控制能解释多少差距

#### 原生自参考与交换参考

最直接的检验是比较同一模型的自参考（Self）与交换参考（Swap）。下表给的是 Self 减 Swap 的 \(b\) 差值；M4、M3 指 MEAD 的 4 种或 3 种情绪，C3 指 CREMA-D 的 3 种情绪，区间均为逐点 95%。

| Family | Panel | ∆b | Interval |
| --- | --- | --- | --- |
| EDTalk | M4 | −0.143 | [−0.354, −0.013] |
| PC-Talk | M4 | 0.007 | [−0.019, 0.023] |
|  | M3 | 0.008 | [−0.015, 0.023] |
|  | C3 | −0.001 | [−0.005, 0.003] |
| TalkLikeYou | M4 | −0.271 | [−0.669, 0.095] |
|  | M3 | −0.427 | [−0.983, 0.066] |
|  | C3 | 0.033 | [0.004, 0.065] |

EDTalk 在 MEAD 四情绪上的差值为 −0.143，区间为 \([-0.354, -0.013]\)，表示改用他人参考反而较高；TalkLikeYou 在 CREMA-D 三情绪上为 +0.033，区间为 \([0.004, 0.065]\)，方向相反。PC-Talk 三行区间都含 0，TalkLikeYou 在 MEAD 的两行也跨 0。可见“给本人参考更好” 的结论随模型与数据集变化。

#### 从参考推导强度并保持分配分布

为把参考的信息变成一个可操作命令，原文先对 CREMA-D 的 TAI 参考句按说话人和情绪取 6 路范围均值，再做双中心化；按总体标准差缩放并截到 \([-2, 2]\) 后形成调整 \(\delta_{pe}\)。写成 \(c_{pe}(\lambda)=0.5+\lambda\delta_{pe}\)，其中 \(\lambda\) 取 0、0.5 或 1。PC-Talk 的默认强度 0.5 为 Base，半量或全量加入调整为 Half 与 Full；Reassigned 把同情绪的完整调整循环换给别人；Strong 则对所有格子固定为 0.75。所有条件共用肖像与音频，输入中省略风格视频。

| Condition | b [95% interval] | q | ˆ︁ρ |
| --- | --- | --- | --- |
| Recordings | 1.072 [0.959, 1.232] | 1.061 | 1.041 |
| TAI, own | 1.093 [0.952, 1.251] | — | — |
| TAI, reassigned | 0.113 [−0.167, 0.372] | — | — |
| PC-Talk |  |  |  |
| Base | .039 [.010, .071] | .076 | .141 |
| Half | .050 [.019, .082] | .079 | .177 |
| Full | .067 [.028, .106] | .092 | .221 |
| Reassigned | .039 [.001, .079] | .090 | .130 |
| Strong | .084 [.036, .136] | .155 | .213 |

TAI 自有参考直接评分时 \(b=1.093\)，把完整轮廓循环换人后降到 0.113，说明参照矩阵本身确实携带身份对应。PC-Talk 的 Base、Half、Full 点估计依次为 0.039、0.050、0.067，而把相同强度重新分配后的 Reassigned 回到 0.039。Strong 的点估计为 0.084，且 \(q=0.155\) 明显大于 Full 的 0.092。TAI 每格只有 1 段参考，原文因此仅据它估 \(b\)；\(q\) 与 \(\rho\) 的可重复估计需要重复参考片段。

成对差值及其 95% 区间更能说明这些点估计的顺序，尤其是全量分配、统一增强和默认设置之间的差异。

![原论文 Figure 4：PC-Talk on 40 CREMA-D speakers. Bars show pointwise 95% paired bootstrap intervals.](/audio-research-portal/images/papers/2612.36501/figure-4-62d975578338f705.png)

*论文图 4：CREMA-D 上 PC-Talk 强度分配与统一增强的成对 SEPA 差值（原论文 Figure 4）。*

在配对区间中，Half 减 Base、Full 减 Half、Full 减 Base 与 Full 减 Reassigned 的下界都大于 0；Strong 减 Base 也大于 0，而 Full 减 Strong 为 −0.017，区间为 \([-0.045, 0.007]\)，跨 0。固定命令分布时，Full 相对 Reassigned 把 \(b\) 提高约 0.028，主要来自方向对应 \(\hat\rho\) 提高 0.091，\(q\) 只增 0.002 且区间跨 0；\(L\) 则降低 0.0541。

统一增强提供另一条路径。Strong 与 Full 的总体 \(\hat\rho\) 相近（0.213 与 0.221），但 Strong 的 \(\sqrt q\) 为 0.393、Full 为 0.303，所以 Strong 较高的点估计 \(b=\sqrt q\,\rho\) 主要来自更大的可重复幅度；其轮廓误差也更高，但成对区间含 0。原文因此把个人化与更强统一设置的高下留待更强证据。

#### 历史可预测性与测量稳健性

另一个前提是同一人的历史动作能否预测新句子的动作。下表比较用说话人历史及群体情绪反差构造的加性、单增益、逐 AU 增益与完整预测器，指标为留出录音的均方误差（MSE），越小越好；\(\Delta\) 是逐 AU 增益模型减完整模型的 MSE，正值表示完整模型误差更低。

| Three emotions | Additive | Single gain | Per-AU gain | Full | ∆[95% interval] |
| --- | --- | --- | --- | --- | --- |
| MEAD (8) | .0811 | .0725 | .0649 | .0646 | .0003 [−.0026, .0041] |
| CREMA-D (40) | .2243 | .2073 | .1814 | .1627 | .0187 [.0087, .0311] |
| CREMA-D (75) | .2261 | .2087 | .1836 | .1660 | .0175 [.0097, .0251] |

MEAD 只有 8 位说话人，\(\Delta=0.0003\) 的区间 \([-0.0026, 0.0041]\) 含 0；CREMA-D 40 位与 75 位面板的 \(\Delta\) 分别为 0.0187 与 0.0175，区间都大于 0。历史对不同情绪和 AU 的非加性反应具有可用信息，小面板上的预测器差异则伴随跨 0 区间。

测量选择也会改变斜率大小，同时各选择均保留主差距。只用眉部 AU 时录音斜率为 MEAD 0.971、CREMA-D 1.137，而生成值最高只到 0.309 与 0.075；省略任一侧嘴角或其他单个 AU 仍留差距。加入独立零均值噪声至查询特征标准差的 2 倍，使余弦从 0.826 降到 0.571、一致性相关系数从 0.825 降到 0.521，而平均 \(b\) 仍在 1.077 附近，只是各次抽样标准差增到 0.067。这提醒平均稳定与个体不确定度需要分开看；共有的检测偏差会随系统误差保留。

### 人工判断、统计不确定性与应用边界

#### 三位评分者看到的选择

作者另请 3 位非作者的计算机科学评分者，全部知情同意并通过伦理审查。评分者看同一说话人与情绪的参考录音，以及两段静音生成输出，系统名被隐藏；4 名驱动者编号在不同对比间轮换，每位评分者观看 128 个主试次中的 64 个，每对中的首位系统显示在左侧。每一对要在问题 Q1“哪种运动范围更接近参考” 和 Q2“哪种运动更自然” 中选边，允许平局或弃权；主试次来自 8 位说话人、4 种情绪与 4 个对比，另排除每个评分者的 4 个练习与 8 个反向重复。比较评分者或核对反向重复之前，先解码随机显示顺序；多数要求至少 2 人选择同一候选或共同选择平局。

128 个主试次中，有 59 个在 Q1 形成多数选择。轮廓贡献方向与多数选择的一致率为 58.6%，按说话人加权的 95% 区间为 42.0%–75.2%，包含随机水平。轮廓贡献取平均历史交互与中心化查询交互的内积，再除以 \(6\hat{S}\)；对全部 128 个查询取平均即还原该系统的估计斜率。下表把轮廓贡献对 Q1 多数判断的一致率与其他分数比较；\(\Delta\) 是轮廓贡献减该分数，单位为百分点，分数名称保留原文。

| Score | Match (%) | ∆[95% interval] |
| --- | --- | --- |
| ID cosine | 65.9 | −7.4 [−31.3, 13.5] |
| SSIM | 64.3 | −5.7 [−29.3, 16.5] |
| Emotion probability | 58.8 | −0.2 [−25.7, 23.6] |
| AU amplitude | 58.6 | 0.0 [−16.7, 22.2] |
| Negative AU MSE | 57.3 | +1.3 [−17.4, 20.2] |
| Contribution to b | 58.6 | — |

各比较的 \(\Delta\) 区间全部跨 0，因此点估计高低仍需结合区间判断，轮廓贡献与身份余弦等分数的优势尚缺明确证据。IDcos 的点一致率为 65.9%，差值区间为 \([-31.3, 13.5]\)，含 0；直接与参考比较的负均方误差也只有 57.3%。轮廓贡献使用历史侧与中心化查询侧的信息，直接 AU 误差则把候选的六个运动范围与画面中显示的参考相比较，两者参照信息不同。在 50 个 Q1 与 Q2 都形成方向多数的试次中，45 个两题选同一候选；5 个分歧全都出现在 Xemo-Talker 对 PC-Talk Self 的对比，并偏向 Xemo-Talker 的运动幅度与 PC-Talk Self 的自然度。

多数之外的歧义不小：Q1 三评分者两两一致率为 58.55%（Fleiss \(\kappa=0.373\)），Q2 为 50.0%（\(\kappa=0.233\)）；3 人在无弃权 Q1、Q2 完整试次上完全一致者分别为 50/115 与 36/118。Q1 有 50 个平局多数、19 个无多数。轮廓贡献与 AU 幅度两种规则按说话人等权都为 58.6%，但直接合并 59 个试次时分别为 57.6% 与 59.3%；相同的一位小数可能来自不同聚合口径，两种聚合口径需要分开报告。仅 3 个 Q1 方向多数与 Q2 平局同时出现，幅度匹配与自然度的分离仍受这 3 个试次限制；这些判断的适用范围限于本组评分者、片段与对比设计。

#### 统计与场景边界

AU 范围本身有口径限制：\(Q_{95}-Q_{05}\) 表示片段内的幅度偏移，能描述持续大微笑与短暂露齿的区别，静态表情、微笑时序或某一情绪的心理偏好需要另设测量。双中心化又主动去掉整体动作水平，所以 SEPA 低值对应相对自身与群体的偏离；整体动作是否明显由其他指标判断。眉毛、嘴角、脸颊在检测器上的响应不同，脚本化语音中的构音动作也会与习惯表情混在一起。

统计上，两个面板都未按录音场次分开；同一天、同一检测器的偏差可同时进入历史与查询。双中心化能去掉每人的常数场次偏移，随情绪变化的场次效应仍会保留。矩估计假设跨块误差独立且零内积，固定脚本下不放回抽样还会产生有限总体依赖；置换检验还要求相应集合可交换。MEAD 的组内受限排列均值为 0.236；无限制置换的零期望对应 0，两者差别来自全局中心化保留了组均值。区间是逐点且未作多重比较校正，应作为探索性证据阅读。

评测公平性也有缺口。EDTalk 已发表的 MEAD 划分把测试保留给另外 4 位说话人，而本研究 8 位中凡出现在公开人员名单者都被划入训练侧；相关模型、代码或权重的可用状态见资源核验，确切训练名单仍有待核实。其他配置的对象暴露同样未知，所以评分片段与历史块的不重合范围限于评测协议；生成器训练阶段的说话人暴露情况仍需另行核实。

工程上，改参考身份造成的像素差异很小：CREMA-D 上 PC-Talk Self 与 Swap 的平均绝对红绿蓝通道差为 0.00136，而 Base 重复渲染两次为 0.00143；对应非同通道值比例分别为 23.87% 与 24.98%。这些差值只说明数值变化，稳定传递参考者个人模式需要进一步证据。论文也把风格依赖、跨日复测、第二检测器和观看者识别列为尚未验证的条件。

### 把 SEPA 用于诊断而非单一排行榜

对语音、音乐或音频方向的入门读者，先要定位研究对象的边界：音频在这里是驱动说话人脸的条件，另有 16 kHz 音频进入 SyncNet 检查唇音同步；评价范围集中于视频侧，合成语音的自然度、音质、说话人相似度或音乐性属于其他研究问题，语音或视频生成主干的训练也位于本文范围之外。本文贡献的是一套面向说话人乘情绪交互的诊断量，以及跨生成器的经验结论。

读 \(b,q,L\) 时要一起看，并先看分母信号 \(S\) 及其区间。\(b\) 高可能来自方向接近，也可能来自更大的相对能量；\(q\) 高只说明可重复偏离多，身份归属还需由 \(b\) 与历史参照判断；\(L\) 把两者合成误差，但仍会继承检测器的系统偏差。负的有限样本估计应保留，避免裁剪成 0 后制造更漂亮的结果；当信号区间下端点不大于 0 时，斜率比值本身就不稳定。

复现时最易被忽略的是协议而非公式：必须固定两段互不相交历史句、四个查询句、情绪与强度层、Swap 的循环配对、25 Hz 插值与三点中值、有效采样门槛、FaceMesh 与 SyncNet 裁剪协议，以及说话人级自助重采样。论文的人工智能使用声明和影响声明提到已用发布实现对照保存结果，并计划公开汇总结果与代码、扣留可识别模板和个体判断；本次作者资源核验结果为空，可直接下载或运行的资源清单也为空，因此“拟公开” 按论文计划描述处理，当前可用性仍需依作者资源核验结果判断。

工程选择上，若目标是减少不同说话人在情绪上的方向错配，在固定命令分布下把强度分给合适的人可获得小而可区分的收益；若目标只是增加整体可重复动作，统一提高强度也能改善点估计，且两种路径的高下仍有待更强证据。若目标是唇音同步、身份保持或画面质量，仍由原有指标评估；SEPA 针对说话人跨情绪模式的诊断。更稳妥的结论是：现有说话人脸基准在呈现笑之外，对每个人跨情绪的细微模式复现仍显不足；这种差距适合作为诊断报告，其信息范围超出单一排行榜名次。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：面部动作单元按 25 Hz 插值并做 3 点中值滤波，取 Q95 减 Q05；常规视觉指标以 5 Hz 对齐到 112 × 112，SyncNet 使用 25 Hz FaceMesh、224 × 224 裁剪、16 kHz 音频和 15 帧搜索半径。原文未披露码率、前瞻延迟与 RTF。
- **训练与评测数据**：无生成器训练阶段；评测使用 MEAD 2 级强度的 8 位说话人、4 种情绪、128 段查询，以及 CREMA-D 的 75 位重复性面板和 40 位生成面板、3 种情绪、每条件 480 段查询。共评测 7 个模型家族、4,416 段生成视频，历史与查询句分离。
- **算力与训练耗时**：原文未披露 GPU、CPU 或 TPU 型号与数量，也未报告训练或推理耗时；本文没有模型训练，只有既有生成器推理、统计重采样及 3 位评分者实验。
- **核心超参数与配置**：无优化器、学习率或批大小。评价取 AU1、AU2、AU4、AU6、AU12、AU15；MEAD 取 4 个查询位置，两块历史录音与查询分开；PC-Talk 默认强度 0.5，Half 与 Full 分别加入 0.5 倍和 1 倍调整，Strong 固定 0.75；说话人自助重采样 2,000 次，评分者区间 5,000 次。
- **推理速度与部署开销**：原文未披露参数量、RTF、TTFA、峰值显存或单条时延；评测对每个查询与条件只渲染一次，总基准为 4,416 段生成视频。
- **开源产物与协议状态**：所给作者资源状态未确认可用，不能确认代码、权重、数据或演示当前已公开。论文提到发布实现，并在影响声明中拟公开汇总结果与代码、扣留可识别模板和个体判断，这些表述不足以说明当前可直接下载或运行。
- **附录与补充材料要点**：附录 A 至 L 交代矩估计无偏条件、MEAD 与 CREMA-D 的划分和排除规则、置换检验、历史预测、合成扰动、单句与区域检查、人工评分细节、强度校准、像素重复控制和二维运动转移；同时报告负的有限样本估计、训练名单未知及跨日复测缺口。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36501v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双中心化交互轮廓、互不相交历史块的跨语句矩估计及 b、q、ρ 分解给出闭式定义和明确无偏条件，避免单次均值平方放大噪声。

- 核心优势：记录轮廓在 MEAD 与 CREMA-D 的斜率分别为 0.810 和 1.072，MEAD 真实身份在 576 个受限置换中排第 1，而生成组最高点估计仅 0.193 和 0.076。

- 核心优势：保持相同强度分布时，Full 相对 Reassigned 的 b 高 0.0279，95% 区间为 [0.0036, 0.0580] 且 q 差区间跨 0，提供了身份对应而非单纯增强幅度的配对证据。

- 主要短板：Strong 相对 Base 也把 b 提高 0.0448 [0.0175, 0.0750]，而 Full 与 Strong 的 b、ρ 和 Cosine 差区间均跨 0，故个体化分配并未稳定优于统一增强。

- 主要短板：人工实验只有 3 名 AI 研究者，关键一致率 58.6% 的说话人加权 95% 区间 42.0%–75.2% 包含随机水平，尚不能证明指标对应人类感知的身份相似性。

- 主要短板：两套脚本化语料均未分离录制会话且共用同类 AU 检测链路，EDTalk 还存在训练池重叠风险，检测器与会话偏差未被跨语句乘积自动消除。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
