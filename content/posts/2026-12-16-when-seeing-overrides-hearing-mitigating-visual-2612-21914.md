---
title: "When Seeing Overrides Hearing: Mitigating Visual Dominance and Cross-Modal Hallucination in Audio-Visual LLMs"
date: 2026-12-16
draft: false
tags: [音视频问答, 注意力机制, 音视频, 幻觉与忠实度]
categories: [论文速递]
description: "针对错位输入下视觉注意力压制音频并在解码阶段引入跨模态干扰的问题，ABC 方法先以视觉键移位平衡注意力再以指令相关性与分支置信度加权恢复与抑制对数几率，并在两个基座上取得错位条件下最大增益，同时以多分支解码为代价保留通用问答能力。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21914"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "看见压倒听见：免训练两阶段校正如何缓解音视幻觉"
paper_digest_original_title: "When Seeing Overrides Hearing: Mitigating Visual Dominance and Cross-Modal Hallucination in Audio-Visual LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21914v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21914v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21914v1.pdf"
paper_digest_version_manifest_sha256: "92e9bbb1e860639bea5cc35eb14a0d32047b27449b4a45f7abe31f0e58a3e43d"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对错位输入下视觉注意力压制音频并在解码阶段引入跨模态干扰的问题，ABC 方法先以视觉键移位平衡注意力再以指令相关性与分支置信度加权恢复与抑制对数几率，并在两个基座上取得错位条件下最大增益，同时以多分支解码为代价保留通用问答能力。"
paper_digest_reader_sections: [{"heading":"视觉压制听觉：错位输入如何诱发跨模态幻觉","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段免训练框架总览：先平衡注意力再校正解码","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视觉键移位与分支置信加权如何分工协作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主表精度与描述分数：在公平子集上何处增益最大","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"强度、层位与通用问答：哪些设定真正隔离干扰","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"多分支代价、置信边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Inha University, Incheon, Republic of Korea"],"name":"Jung-Yeon Lee"},{"affiliations":["Korea University, Seoul, Republic of Korea"],"name":"Jae-Ho Lee"},{"affiliations":["Korea University, Seoul, Republic of Korea"],"name":"Gyeong-Moon Park"}]
paper_digest_abstract_sha256: "b1bed8585900a01a3958b778da9cf28a35b3aea354b107fa704a2a4220aca301"
paper_digest_sidecars: {"citation.bib":{"sha256":"14a8af4f92a072bf05096746983c8d38026a8c7de053a415ec10635fac3347a4","url":"/audio-research-portal/client/papers/2026-12-16/2612-21914/citation.bib"},"citation.json":{"sha256":"71c376e07534626fb1c700130ee918237609ce3f6768c6d8d4d559c96aa66359","url":"/audio-research-portal/client/papers/2026-12-16/2612-21914/citation.json"},"citation.ris":{"sha256":"a19ccafe4b1347cedac549e93e4d7cd5854e4bb1a2c06efb623ed02f43d888a7","url":"/audio-research-portal/client/papers/2026-12-16/2612-21914/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8d5e0d599bcbccd848f3b284e4c70693232d71514815397ac727917f3434aa9a","url":"/audio-research-portal/client/papers/2026-12-16/2612-21914/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e7d5fd030352199942a9b388ba193d76d4c278111e6b9c06fe1efc9dab9a753d"
paper_digest_api_reader_plan_sha256: "b737727d66afe62b1b425dac19f2313a3343638ed0662bf5773d28185ad832f7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "16619503955189c1499e8aae658236a95afbdf9a7ebcb1e80ac8a7d73bc95450"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "25762a1eca295b2f7900a9e9b6726225d61300d6a6c1c757bbee011d92bcb063"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "88c50bf57f197bef60c54df2eaaf43b068e90df178cf10af0236dbe6e267a959"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "dbde71bfd3aad2b8f830f50c20e52ff9814f9c32ee6e1416e80ae9c5edb1f868"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 看见压倒听见：免训练两阶段校正如何缓解音视幻觉

> 英文题目：*[When Seeing Overrides Hearing: Mitigating Visual Dominance and Cross-Modal Hallucination in Audio-Visual LLMs](https://arxiv.org/abs/2612.21914v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Jung-Yeon Lee：Inha University, Incheon, Republic of Korea
- Jae-Ho Lee：Korea University, Seoul, Republic of Korea
- Gyeong-Moon Park：Korea University, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 音视频大语言模型把视频词元序列、音频词元序列与文本指令映射到统一词元空间后联合推理，用于问答与描述等任务。在音视频语义错位时模型呈现明显视觉主导，即使指令明确要求依据音频作答，输出仍偏向视频相关答案。论文图 2 显示错位样本上视频相关回答多于音频相关回答，视觉词元平均注意力普遍高于音频词元，且差距随层数加深而扩大。以往 AVCD 与 MAD 等免训练对比解码仅对整条分支对数几率差整体加权，未区分目标模态证据与非目标模态干扰，也未直接校正注意力失衡。示例中基线既虚构狗戴闪亮金属项圈等视觉属性，又把视觉诱发的座椅吱吱声当作音频事实，而已有方法仅消除前者仍保留后者。

**核心思路与方法架构：** 与最接近的 MAD 相比，ABC 的增量是保留指令相关性估计，同时增加表示层视觉键偏移以平衡注意力，并在解码层把单模态差异拆分为恢复项与抑制项后按相关性与分支置信度加权，属于免训练两阶段解码框架。输入包含视频词元、音频词元与文本指令，骨干参数全程冻结。预填充阶段模态间注意力平衡在选定深层把全部视觉键沿均值音频键减均值视觉键方向平移相同向量，改变视觉注意力分数的公共偏置但保持视觉词元间相对排序。自回归解码每步由全模态、单模态与纯文本分支的对数几率差得到目标证据与非目标干扰，经取正保留后分别按恢复系数与抑制系数加权，并按指令相关性与预测间隔映射的置信度叠加到全模态对数几率上再贪心选词。该过程仅在预填充期干预键表示，解码期不再改键，视觉单分支复用音视频分支的偏移量。

**关键实验与核心代价：** 在 MMA-Bench 上以 VideoLLaMA2-AV 为骨干，视觉错位基线为 45.86，ABC 为 63.58，原文对应增量为 17.72 pp。同一基准音频错位基线为 22.15，ABC 为 35.76，原文对应增量为 13.61 pp。以 video-SALMONN2+ 为骨干时，视觉错位基线为 59.38，ABC 为 74.61，音频错位基线为 15.67，ABC 为 19.21。在 AVHBench 视觉驱动音频幻觉上，VideoLLaMA2-AV 基线为 79.00，ABC 为 82.14，video-SALMONN2+ 基线为 68.25，ABC 为 75.07。在描述 GAVIE-A 上，VideoLLaMA2-AV 基线为 4.05，ABC 为 4.43，该分由 GPT-4o-mini 给出且无人工主观评测对照。在通用推理 MUSIC-AVQA 上，VideoLLaMA2-AV 基线为 79.03，ABC 为 79.81。摘要另报告跨设置平均提升为 MMA-Bench 10.69 pp、AVHBench 问答准确率 3.37 pp 与 GAVIE-A 0.39，原文未说明平均权重。代价方面 ABC 无需额外训练，在单张 RTX 4090 上延迟与 MAD 相当，消融显示单用任一组件均优于基线而合用最优。

**适用边界与深读导览：** 上述结论成立于两款开源骨干与三个基准的已评测子集，MMA-Bench 为每种提示类型下 762 个对齐与 594 个错位中可用 692 个对齐与 453 个错位，AVHBench 为 1136 个音频驱动视频问答、2290 个视频驱动音频问答与 1106 条描述，MUSIC-AVQA 测试集为 9185 个问答。方法依赖指令相关性与分支置信度估计，对模糊指令或需紧耦合推理的问题估计可能不可靠，多分支解码延迟高于标准解码。深读应重点核查视觉键偏移层位与强度如何改变深层注意力比，以及恢复项与抑制项在错位冲突下如何分工，并注意摘要平均数与分项增量的适用范围不同。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/KU-VGI/ABC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视觉压制听觉：错位输入如何诱发跨模态幻觉

音频视觉大语言模型同时接收视频流、音频流与文字指令，能够完成视频问答、音视描述与场景理解等任务。本文聚焦一类棘手失败，即跨模态幻觉，指一个模态的信息不当干扰另一模态的判断。原文以车内腊肠犬为例区分两种幻觉，视频显示小狗趴在人腿上，音频仅含狗呜咽与男子说话，指令要求详细描述视频与声音，基础解码却虚构出闪亮金属项圈等视觉属性，并从红色皮座椅画面推断出并不存在的吱呀声。

为理解视觉为何压倒听觉，原文在 MMA-Bench 错位样本上统计答案倾向与内部注意力分配，错位指音频与视频语义冲突而指令只要求依据其中一个目标模态作答，其中目标模态指指令要求依据的模态，非目标模态指应被忽略的另一模态。下列两子图分别对比目标为视频与目标为音频时的回答分布，以及各层视觉注意力与音频注意力比值随深度的变化，可为后文注意力干预提供直接依据。

![原论文 Figure 2：Visual attention imbalance and answer bias in AVLLMs on misaligned MMA-Bench samples.](/audio-research-portal/images/papers/2612.21914/figure-2-6af39cb32362a9d3.png)

*论文图 2：错位样本下回答偏向视频与深层视觉注意力持续高于音频的对比（原论文 Figure 2）。*

子图（a）以准确率百分比为纵轴对比两种提示，在视觉提示下视频相关回答占 45.9，音频相关回答占 15.7，在音频提示下视频相关回答仍占 36.5，音频相关回答仅占 22.1，说明无论目标模态为何，模型均更倾向给出视频相关答案。子图（b）以视频注意力与音频注意力比值为纵轴，以层数为横轴，蓝色折线在浅层围绕红色虚线阈值 1.0 上下波动，进入深层后持续高于阈值且差距扩大，上方标注为更高视觉注意力，下方为更高音频注意力，表明视觉主导随深度增强。

从机制看，现有对比解码将模态扰动分支与完整分支的对数几率差整体加权，未能分离目标模态证据与非目标模态干扰。AVCD 方法通过注意力识别非主导模态并遮蔽信息词后对比预测，MAD 方法估计指令对音频、视频与联合信息的需要程度后加权多分支，两者均属输出层校正，未直接纠正注意力失衡。本文方法无需任何训练，不涉及反向采样与检索模块，仅在注意力融合与对数几率层面干预，平均口径为跨设置宏平均而非按样本合并，后文将据此展开两阶段设计。

### 两阶段免训练框架总览：先平衡注意力再校正解码

端到端数据流以手风琴示例贯穿全文，输入为男子演奏手风琴的视频、拍手声的音频与文字指令，哪一类最能描述本视频的音频内容。基座先将三者转换为视觉令牌序列 \(X_{v}\)、音频令牌序列 \(X_{a}\) 与文本令牌序列 \(X_{q}\)，其长度分别记为 \(n_{v}\)、\(n_{a}\) 与 \(n_{q}\)，词表记为 \(V\)，每个候选下一词对应一个预 Softmax 对数几率。原文未披露采样率、帧长、步长、码率与特征维度等信号规格，也未给出各分支张量形状的具体数值，因此本节仅追踪模态分支的拆分与汇合关系而不虚构维度。

为看清先平衡注意力再校正解码的完整流程，下列总览图从左至右展示输入、模态间注意力平衡与选择性跨模态校正三大块，中间放大多头注意力的键矩阵均值移位，右侧展开音视分支、模态特定分支与纯文本分支的对数几率组合与加权方式。图中以音频为目标的拍手声示例说明视觉干扰如何被抑制，阅读时可对照蓝色权重流、灰色分支对数几率流与绿色校正流的图例。

![原论文 Figure 3：Overview of ABC. Given visual, audio, and textual inputs, Inter-Modality Attention Balancing…](/audio-research-portal/images/papers/2612.21914/figure-3-6d9649cce1cab964.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：先平移视觉键平衡注意力再加权恢复与抑制项校正解码的双阶段流程（原论文 Figure 3）。*

总览左侧将视频、音频与用户指令并列输入，中间通过模态询问提示估计各模态权重，键矩阵中系统、视觉、音频与文本 4 段并置并取视觉与音频键均值求差。移位后视频注意力柱降低而音频注意力柱相对抬升，右侧同时给出音视对数几率、视频与音频各自的模态特定对数几率以及纯文本对数几率，并以抑制与恢复两项经最大值截断后分别乘以指令相关性与分支置信度，最终校正对数几率将原始预测的手风琴修正为与真实标签一致的拍手声。

两个阶段分工明确，第一阶段在预填充期对含视觉令牌的分支统一平移视觉键，不改变视觉令牌之间的相对顺序，第二阶段在每个解码步用恢复项补回目标证据并用抑制项削弱非目标干扰。整个框架为免训练解码，直接复用官方发布权重而不更新任何参数，相关性权重估计一次后丢弃键值状态，置信度则每步更新，生成时以贪心取最大值选择下一词并同步推进全部分支，不存在训练时间方向的梯度回传与扩散式反向采样，也未引入检索模块。

### 视觉键移位与分支置信加权如何分工协作

模态间注意力平衡针对视觉键进行表示层干预，对注意力查询向量而言，给视觉键加上模态间偏移会以点积形式改变其预 Softmax 分数，而音频与文本令牌分数保持不变。偏移方向取为音频键均值减去视觉键均值，记为 \(\Delta K\)，维度为 1 行乘以键维度，对所有视觉键施加同一强度 \(\gamma\) 的平移，因此视觉内部排序不变而整体向音频侧靠拢。该操作仅在分支预填充期通过键投影钩子实现，VideoLLaMA2-AV 作用于第 23 层至第 27 层且 \(\gamma\) 为 2.0，video-SALMONN2+ 作用于第 29 层至第 31 层且 \(\gamma\) 为 0.7，钩子在预填充后移除，解码期不再修改键。

#### 干预强度与层级选择的权衡

增大干预强度时，音频提问的准确度随视觉主导减弱而上升，视觉提问的准确度则因视觉证据被过度压制而下降，两者形成反向变化，取 2.0 时在 4 种提问与输入组合下取得较好折中。比值测量显示，所选深层在施加干预后视觉与音频注意力比值持续走低，深层原有的视觉领先幅度得到收敛，这与深层视觉表征易于压制音频表征的观察一致，也解释了为何将干预集中于靠后层级更易见效。

#### 偏移方向与信息泄漏的对照

仅对视觉键施加均匀平移本身不足以解释增益，方向对照表明，反向平移与同范数随机向量在相同层级与强度下均明显落后，证实由音频均值减去视觉均值所得差值所确定的方向具有实质作用。为排查复用偏移是否泄漏音频信息，对比输入特定参考与固定参考下视觉分支给出音频答案的平均概率，两者分别为 0.320% 与 0.328%，差异极小。在另一基座上以较小强度施加干预，比值仍从 7.63 降至 7.32，相对降幅为 4.1%，表明该方向约束具有跨模型一致性。

选择性跨模态校正将分支差分解为目标与非目标两部分，目标差为模态特定对数几率减去纯文本对数几率，非目标差为完整音视对数几率减去模态特定对数几率，前者反映加入目标模态带来的变化，后者反映在目标固定下加入互补模态带来的额外变化。两项分别经最大值截断得到非负信号，当差值大于 0 时保留原值，当等于 0 时取 0，当小于 0 时丢弃，以避免反转校正方向。校正强度由指令相关性与分支置信度相乘得到，其中置信度来自相邻最大两项对数几率之差经阈值与斜率映射，当间隔等于阈值 2.0 时取 0.5，大于则趋近于 1，小于则趋近于 0。

#### 相关性分布与置信度调节

指令相关性在模态特定任务中向被提问模态倾斜，而在音视描述任务中接近均衡，约为 0.453 与 0.547，说明校正权重能随任务需求在恢复与抑制之间切换。同一分支的置信度在目标为音频时高于目标为视觉时的对应取值，且预测正确样本高于预测错误样本，例如 2 个方向上的目标分支在正确与错误两组中分别呈现 0.537 对 0.492 与 0.529 对 0.376 的差异。系数扰动进一步显示，冲突输入下的准确度波动远大于一致输入，抑制项主要调节非目标占比，恢复项主要提升目标贡献，两者互补而非简单叠加。

以下为教学示意而非新增实测，用拍手声为目标的问答走一步符号运算。记候选词为拍手声与手风琴，音频目标差的正部对应音频证据，非目标差的正部对应视觉诱导的手风琴偏置，两者均为对数几率单位的实数。设音频恢复与抑制强度分别为 0.75 与 1.0，视觉对应强度分别为 0.2 与 1.0，加权系数为无量纲的相关性与置信度乘积，最终校正对数几率等于原始音视对数几率加上音频与视觉两路各自的恢复减抑制贡献，贪心取最大值后选择拍手声并同步推进全部分支进入下一步。

部署层面先用一条附加模态询问分支估计相关性，提示语询问为回答该问题需要音频还是视频，模型对音频与视频两词的对数几率经 Softmax 归一化得到 0 至 1 之间的权重，该次前向同样施加注意力平衡但状态随后丢弃。正式解码构建音视、仅视频、仅音频与纯文本四个分支，其中仅视频分支复用音视分支算得的偏移以避免引入额外音频偏置，其余不含视觉的分支保持不变，相关性估计一次而置信度每步更新，最大新词数在选择与二值问答中为 5，在开放生成中为 256。

### 主表精度与描述分数：在公平子集上何处增益最大

评测在同一可用子集上保证公平，MMA-Bench 每种提示类型提供 762 个对齐与 594 个错位样本，其中 692 个对齐与 453 个错位实际可用，所有方法使用同一子集并复用官方权重且无额外训练，生成均用贪心解码，问答最大新词数为 5 而开放生成为 256，准确率与 GAVIE-A 分数越高越好而人工听测缺席。主表同时对比两种基座在四个 MMA-Bench 条件与三个 AVHBench 任务上的表现，方法覆盖 Base、AVCD、MAD 与 ABC，阅读时需按同一划分逐组比较同一指标下的不同方法。

| Backbone | Method | Align | Visual Prompt Misalign | MMA-Bench Align | Audio Prompt Misalign | V→A | AVHBench A→V | A-V Cap. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Base | 67.63 | 45.86 | 40.75 | 22.15 | 79.00 | 79.23 | 4.05 |
| VideoLLaMA2-AV | AVCD | 69.36 | 44.97 | 41.76 | 21.03 | 78.30 | 80.19 | 3.84 |
|  | MAD | 72.83 | 61.97 | 47.25 | 29.08 | 80.26 | 79.23 | 4.26 |
|  | ABC (Ours) | 81.94 | 63.58 | 47.83 | 35.76 | 82.14 | 80.19 | 4.43 |
|  | Base | 69.08 | 59.38 | 53.47 | 15.67 | 68.25 | 75.70 | 5.09 |
| video-SALMONN2+ | AVCD | 69.08 | 61.15 | 53.58 | 15.89 | 68.08 | 71.13 | 4.89 |
|  | MAD | 81.83 | 72.84 | 52.60 | 18.76 | 74.98 | 75.53 | 5.00 |
|  | ABC (Ours) | 82.51 | 74.61 | 54.05 | 19.21 | 75.07 | 78.26 | 5.48 |

在 MMA-Bench 视觉提示对齐条件下，VideoLLaMA2-AV 组 Base 方法为 67.63，AVCD 方法为 69.36，MAD 方法为 72.83，ABC 方法为 81.94。在视觉提示错位条件下，Base 方法为 45.86，AVCD 方法为 44.97，MAD 方法为 61.97，ABC 方法为 63.58。在音频提示对齐条件下，Base 方法为 40.75，AVCD 方法为 41.76，MAD 方法为 47.25，ABC 方法为 47.83。在音频提示错位条件下，Base 方法为 22.15，AVCD 方法为 21.03，MAD 方法为 29.08，ABC 方法为 35.76。

在 MMA-Bench 视觉提示对齐条件下，video-SALMONN2+ 组 Base 方法为 69.08，AVCD 方法为 69.08，MAD 方法为 81.83，ABC 方法为 82.51。在视觉提示错位条件下，Base 方法为 59.38，AVCD 方法为 61.15，MAD 方法为 72.84，ABC 方法为 74.61。在音频提示对齐条件下，Base 方法为 53.47，AVCD 方法为 53.58，MAD 方法为 52.60，ABC 方法为 54.05。在音频提示错位条件下，Base 方法为 15.67，AVCD 方法为 15.89，MAD 方法为 18.76，ABC 方法为 19.21。

在 AVHBench 视频到音频任务中，VideoLLaMA2-AV 组 Base 方法为 79.00，AVCD 方法为 78.30，MAD 方法为 80.26，ABC 方法为 82.14。在音频到视频任务中，Base 方法为 79.23，AVCD 方法为 80.19，MAD 方法为 79.23，ABC 方法为 80.19。在描述任务中，Base 方法为 4.05，AVCD 方法为 3.84，MAD 方法为 4.26，ABC 方法为 4.43。

在 AVHBench 视频到音频任务中，video-SALMONN2+ 组 Base 方法为 68.25，AVCD 方法为 68.08，MAD 方法为 74.98，ABC 方法为 75.07。在音频到视频任务中，Base 方法为 75.70，AVCD 方法为 71.13，MAD 方法为 75.53，ABC 方法为 78.26。在描述任务中，Base 方法为 5.09，AVCD 方法为 4.89，MAD 方法为 5.00，ABC 方法为 5.48。原文报告平均增益为 10.69 个百分点与 3.37 个百分点及 0.39 分，所有平均为跨设置宏平均，描述分以 GPT-4o-mini 代理而非人工听测，个别单元 AVCD 低于 Base 方法构成未胜出项。

### 强度、层位与通用问答：哪些设定真正隔离干扰

为检验缓解幻觉是否损伤通用音视理解，原文在 MUSIC-AVQA 通用问答上对比 4 种解码，该基准测试集含 9,185 组音乐表演问答并覆盖音频、视频与联合问题。下表列出直接解码与 3 种免训练解码的准确率，可与错位条件下的增益对照阅读，以判断校正是否仅在冲突场景生效而在通用场景保持稳定。

| Base | AVCD | MAD | ABC (Ours) |
| --- | --- | --- | --- |
| 79.03 | 79.74 | 78.46 | 79.81 |

在该通用问答上，Base 方法为 79.03，AVCD 方法为 79.74，MAD 方法为 78.46，ABC 方法为 79.81。其中 ABC 方法数值最高，AVCD 方法次之，Base 方法居中，MAD 方法最低，说明 MAD 方法在通用场景低于直接解码构成未胜出项，而 ABC 方法在保持通用能力的同时取得错位增益，跨行比较显示通用问答未因抑制非目标模态而明显受损。

为理解注意力平衡的强度与层位选择，下列两子图分别展示干预强度对视觉与音频提示准确率的影响，以及有无干预时各选中层的视觉与音频注意力比值。左侧以干预强度为横轴并在 2.0 处画出所选工作点，右侧以层数为横轴对比无干预与有干预的柱高，可为后文取舍提供依据并衔接深层干预的讨论。

![原论文 Figure 4：Analysis of Inter-Modality Attention Balancing (IAB).](/audio-research-portal/images/papers/2612.21914/figure-4-f79786da189267bc.png)

*论文图 4：干预强度取舍与选中层视觉音频比值下降的消融对比（原论文 Figure 4）。*

子图（a）左侧纵轴为视觉准确率（%），右侧纵轴为音频准确率（%），深蓝实线所示视觉对齐准确率（%）随强度先升后降并在 2.0 处达到峰值，浅蓝虚线所示视觉错位准确率（%）在 1.0 后缓慢下降，红色实线与虚线所示音频对齐准确率（%）与音频错位准确率（%）随强度总体上扬，表明过大强度会压制视觉证据而有助于音频依据。子图（b）在第 23 层至第 27 层上，无干预柱分别为 5.13、4.50、4.25、7.34 与 1.73，有干预柱对应降为 0.69、1.13、0.82、0.58 与 0.54，其中第 26 层降幅最大，说明所选深层干预一致降低视觉主导。

系数敏感性显示抑制与恢复互补且在错位下作用更大，增大音频抑制相对提升音频贡献而增大视觉恢复相对提升视觉贡献，对齐条件下变化相对平缓。指令相关性在 MMA-Bench 音频提示下平均音频权重为 0.618 而视觉为 0.382，在视觉提示下为 0.185 与 0.815，在描述任务中为 0.453 与 0.547，表明目标模态获得更高权重。分支置信度在音频为目标时音频分支更高而视觉为目标时视觉分支更高，且预测正确时目标分支置信度高于预测错误时。

### 多分支代价、置信边界与复现前提

#### 多分支开销与执行顺序

在抑制跨模态幻觉的同时，多分支解码带来的额外开销需要与精度增益一并权衡。下表在 100 个随机抽取的 MMA-Bench 样本上对比直接解码、AVCD、MAD 与本文方法的单样本时延、端到端吞吐量与峰值显存，测量环境为单块加速卡，时延以均值加减标准差报告，阅读时应同时关注均值差异与波动范围。

| Method | Latency↓ (ms/sample) | Throughput↑GPU Mem.↓ (samples/s) | (GB) |
| --- | --- | --- | --- |
| Base | 551.9 ± 170.8 | 1.756 | 19.10 |
| AVCD | 2307.8 ± 936.2 | 0.419 | 17.83 |
| MAD | 1548.0 ± 224.5 | 0.638 | 22.01 |
| ABC (Ours) | 1553.2 ± 237.9 | 0.635 | 21.88 |

在时延上，直接解码为 551.9 ± 170.8 ms / 样本，AVCD 为 2307.8 ± 936.2 ms / 样本，MAD 为 1548.0 ± 224.5 ms / 样本，本文方法为 1553.2 ± 237.9 ms / 样本。直接解码只走单分支因而最快，AVCD 因反复掩膜对比而最慢，MAD 与本文方法均需维护四个分支并逐步加权，时延明显高于直接解码但显著低于 AVCD。

在吞吐量上，直接解码为 1.756 样本 / 秒，AVCD 为 0.419 样本 / 秒，MAD 为 0.638 样本 / 秒，本文方法为 0.635 样本 / 秒。在峰值显存上，直接解码为 19.10 GB，AVCD 为 17.83 GB，MAD 为 22.01 GB，本文方法为 21.88 GB。本文方法与 MAD 的三项指标基本相当，时延差异落在测量波动之内，说明在表示层增加视觉键偏移并未带来可观的额外负担，多分支预填充与逐步校正才是开销的主要来源。

从执行顺序看，该框架先在预填充阶段完成注意力平衡，再在自回归解码中逐词校正。平衡阶段利用音频键均值与视觉键均值的差构造层内偏移，并以统一强度叠加到全部视觉键上，只改变视觉整体偏置而不改变视觉词元之间的相对排序。校正阶段在每一步由完整音视频分支、单模态分支与纯文本分支构造恢复项与抑制项，并以指令相关度与分支置信度的乘积加权后叠加到音视频对数几率上，随后贪心选择词元并同步推进各分支。

#### 置信加权与复现边界

自适应校正的可靠性取决于分支置信度能否反映预测对错，下表按预测正确与错误分组，给出目标分支在音频驱动视频幻觉与视频驱动音频幻觉任务上的平均置信因子。该因子由单模态分支前 2 名对数几率之差经阈值映射得到，取值在 0 至 1 之间，阅读时需对比同一任务下正确与错误两列的差异，才能判断加权是否具有区分度。

| Task | Correct | Prediction Incorrect |
| --- | --- | --- |
| A →V | 0.537 | 0.492 |
| V →A | 0.529 | 0.376 |

在音频驱动视频幻觉任务中，正确预测时平均置信因子为 0.537，错误预测时为 0.492。在视频驱动音频幻觉任务中，正确预测时为 0.529，错误预测时为 0.376。两项任务均呈现正确高于错误的模式，且视频驱动音频任务的差距更大，说明目标分支在预测正确时更为确信，可为按步调整校正强度提供依据，但错误预测仍保留一定置信，提示不能仅凭该因子完全过滤干扰。

结合指令相关度与分支置信度的乘积加权，校正强度既考虑指令需要哪一模态，也考虑当前分支是否确信。消融显示去掉任一因子都会拉低平均精度，同时去掉两者在视觉错位下退化最为明显。整体上，该框架假设指令目标明确且分支间隔能反映可靠度，对模糊指令或需紧耦合推理的问题可能估计不准，且多分支带来额外推理成本，应用时需预留时延与显存预算。

复现时需沿用原文提到的两个基座权重名称，并按层位与强度设置视觉键干预与校正系数，硬件环境为单块 NVIDIA GeForce RTX 4090 GPU 与 AMD EPYC Genoa 9224 CPU。原文列出了代码链接，读者可自行尝试访问，至于本文模型权重是否已公开，尚无法确认。附录补充了算法伪代码、数据集划分、实现细节、超参网格与定性示例，未见人工听测与方差区间，部署前仍需结合应用侧评估与人工核查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数等信号规格，干预仅作用于已编码的视觉与音频令牌键表示，推理为自回归逐词生成，问答最大新词数为 5 而开放生成为 256
- **训练与评测数据**：无模型训练阶段，仅做免训练解码评估，评测用 MMA-Bench 的 692 个对齐与 453 个错位可用样本，AVHBench 的 1,136 组音频驱动视频问答、2,290 组视频驱动音频问答与 1,106 条音视描述，MUSIC-AVQA 的 9,185 组音乐表演问答，指令以英语为主并区分为对齐与错位条件
- **算力与训练耗时**：无模型训练阶段，仅使用官方发布权重进行推理，全部实验在单块 NVIDIA GeForce RTX 4090 GPU 与 AMD EPYC Genoa 9224 CPU 上完成，软件为 Ubuntu 22.04.5 LTS、Python 3.8.20、PyTorch 2.2.0 与 Transformers 4.42.3
- **核心超参数与配置**：贪心解码且无优化器更新，VideoLLaMA2-AV 干预层为第 23 层至第 27 层且强度为 2.0，video-SALMONN2+ 为第 29 层至第 31 层且强度为 0.7，置信度阈值为 2.0 且斜率为 1.0，当间隔等于阈值时因子为 0.5，大于则趋近于 1 而小于则趋近于 0，校正系数两基座分别为 1.0、0.75、1.0、0.2 与 0.3、1.2、1.0、1.2
- **推理速度与部署开销**：直接解码时延为 551.9 ± 170.8 ms / 样本而 ABC 为 1553.2 ± 237.9 ms / 样本，吞吐量分别为 1.756 与 0.635 样本 / 秒，峰值显存分别为 19.10 GB 与 21.88 GB，时延越低越好而吞吐量越高越好，ABC 开销与 MAD 相当且远高于直接解码
- **开源产物与协议状态**：原文给出代码链接与两个基座的公开权重名称，第三方存档显示该代码链接可达但归属为第三方故不能认定作者官方已公开，权重可通过 Hugging Face 名称获取，数据为公开基准，演示与说明文档覆盖范围原文未详细说明
- **附录与补充材料要点**：所给材料含附录，概述对比解码基线形式、ABC 算法伪代码、数据集划分与评测协议、超参网格与敏感性、移位方向与注意力比值分析、相关性与置信度分析、开销统计与定性示例，并讨论局限与更广泛影响

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21914v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VideoLLaMA2-AV 视觉错位 45.86 提升至 63.58、音频错位 22.15 提升至 35.76，错位增益大于对齐增益针对冲突有效。

- 核心优势：IAB 单独与 SCMC 单独均优于基线而合用四划分全部最优，深层 23 至 27 层平均 57.28 与深层主导一致。

- 主要短板：VideoLLaMA2-AV 音频驱动视频幻觉上 ABC 与 AVCD 同为 80.19 并列最高，并非该格唯一最优。

- 主要短板：描述质量仅用 GPT-4o-mini 的 GAVIE-A 衡量而无人工主观评测，主客观一致性未知。

- 主要短板：评测限于两骨干三基准可用子集且未做显著性检验，摘要平均提升未说明权重不宜推定无偏。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
