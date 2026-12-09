---
title: "Fork-Merge Decoding: Enhancing Multimodal Understanding in Audio-Visual Large Language Models"
date: 2026-12-03
draft: false
description: "针对音频视觉大模型过度依赖视频的模态偏置，本文提出免训练的分叉合并解码，在三个基座与五套基准上一致提升并以约 1.26 倍延迟实现注意力均衡，但固定全局权重无法适应问题相关的模态重要性变化。"
tags: ["注意力机制", "多模态学习", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "分叉合并解码缓解音频视觉大模型的视频偏置"
paper_digest_original_title: "Fork-Merge Decoding: Enhancing Multimodal Understanding in Audio-Visual Large Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1392"
paper_digest_workbench_source_sha256: "82d7812552fcc79e6f81ab9b702870cab67ebdad05807d97b1b20cb46f176f56"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1392/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1392.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频视觉大模型过度依赖视频的模态偏置，本文提出免训练的分叉合并解码，在三个基座与五套基准上一致提升并以约 1.26 倍延迟实现注意力均衡，但固定全局权重无法适应问题相关的模态重要性变化。"
paper_digest_reader_sections: [{"heading":"音频视觉大模型为何过度依赖视频线索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分叉合并解码的两阶段总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两种拼接下的掩蔽分支与合并权重","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五套基准上的一致提升与注意力均衡证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"掩蔽方式、融合权重与分叉深度的取舍","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"全局权重的边界、失效案例与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Chaeyoung Jung"},{"affiliations":["University of Oxford, United Kingdom"],"name":"Youngjoon Jang"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Jongmin Choi"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Joon Son Chung"}]
paper_digest_abstract_sha256: "7bdf78664f8d7b00ec3ed536634a4bc151f95973d3f4c1ec6dfeeecb2604498e"
paper_digest_sidecars: {"citation.bib":{"sha256":"12a0777ef76379898a3ad8a91c89e812d4a46cf6926f3cf40f67c0387a8eb24a","url":"/audio-research-portal/client/papers/2026-12-03/conference-adb09b995526588e43f0ed77/citation.bib"},"citation.json":{"sha256":"5e1536eaecb0fb430b1a602496fd6b246ea577598781d03a193fb76c72cb3dc6","url":"/audio-research-portal/client/papers/2026-12-03/conference-adb09b995526588e43f0ed77/citation.json"},"citation.ris":{"sha256":"226494d1f324bed47320c6617019550e0af3d6c1303ccf3b883de5eaf6d7636b","url":"/audio-research-portal/client/papers/2026-12-03/conference-adb09b995526588e43f0ed77/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a50de3fd001b23ac5ec6e17fd1652938703fb704db0167f26eda2125b605d1c3","url":"/audio-research-portal/client/papers/2026-12-03/conference-adb09b995526588e43f0ed77/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1392"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1392"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1392"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1392/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1392.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "465e52e1d23aefabca9f11fecb68372539be6ab927bd41a8ea2b6e5bd06ffd5b"
paper_digest_api_reader_plan_sha256: "df5cce5e384eac71a5243a5415cff8707ec68e8eade75829efca6bf79f03ed7c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7657d2d38d3f16ec1e5b9c45155abe28215e9ef929dd97443078636a291688d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1f78a63a044d8b58e47b3643b1f576d26d1fb97675599edc9bd058aad0fc24cf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "42196b7a5f1c463edb7c2abb874708400cb244a1793ef046a1864375ad3dfd20"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7741536c0873fa4d28bd8998b8f33f84f47c29be7386e1d1b2279741b7e487b0"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 分叉合并解码缓解音频视觉大模型的视频偏置

> 英文题目：*Fork-Merge Decoding: Enhancing Multimodal Understanding in Audio-Visual Large Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1392`
> DOI：`10.18653/v1/2026.findings-emnlp.1392`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1392/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1392.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Chaeyoung Jung：Korea Advanced Institute of Science and Technology, South Korea
- Youngjoon Jang：University of Oxford, United Kingdom
- Jongmin Choi：Korea Advanced Institute of Science and Technology, South Korea
- Joon Son Chung：Korea Advanced Institute of Science and Technology, South Korea

## 📌 核心摘要

**问题与瓶颈：** 音视频大模型在解码器中把音频特征与视频特征联合输入并自回归生成回答，文本预训练带来的对齐差异使模型更易利用视频线索。作者在 AVHBench 数据集上抽取 100 个样本，统计 VideoLLaMA2 最后一层解码器中末尾词元对音频段与视频段的注意力权重，发现注意力明显偏向视频，音频贡献被压缩，这种失衡与幻觉和跨模态推理失误相关。原文报告所提方法使视频注意力降低 14%，音频注意力提升 7%，从而缩小模态差距。

**核心思路与方法架构：** 与最接近的常规解码相比，本文增量是把一次完整前向改为前层分叉、后层合并，且不更新任何参数。沿单条样本看，视频帧、音频波形与文本问题先分别经各自编码器变为词元序列，对逐词元拼接模型形成视频、音频、文本三段序列，对通道拼接模型形成音视频联合段加文本段；分叉阶段把视频清零与音频清零各做一路，仅保留问题文本，两路分别独立通过前 Lfork 层解码器得到模态专属隐状态；合并阶段按注意力导出的固定权重 α 加权求和对应位置并拼接，再送入剩余解码器层生成答案。VideoLLaMA2 与 Qwen2.5-Omni 取 28 层中第 4 层分叉，α 分别为 0.8 和 0.9，video-SALMONN 取 40 层中第 6 层分叉，音视频段相加、文本段取均值且不使用注意力引导权重，从而先强化单模态表征再做跨模态交互。

**关键实验与核心代价：** 在同一可比设置下，VideoLLaMA2 的 AVHBench 音视频匹配准确率从 57.75 变为 59.01，高于常规解码，音视频描述评分从 2.84 变为 2.95，高于常规解码；video-SALMONN 的 AVQA 准确率从 28.20 变为 40.46，高于常规解码，MUSIC-AVQA 准确率从 44.48 变为 50.60，高于常规解码；Qwen2.5-Omni 的 AVHBench 音视频匹配准确率从 77.45 变为 78.22，高于常规解码。开放回答采用官方 GPT 辅助评估协议，二值任务用分类准确率，描述任务用 5 分制评分，论文未提供人工主观听测对照。关键消融显示高斯噪声隔离弱于清零，完全排除被遮蔽模态与简单平均均差于注意力引导融合。代价是分叉前层需两次前向，VideoLLaMA2 单词元时延从 0.34 秒变为 0.43 秒，高于常规解码但明显低于对比解码方法的约两倍开销。

**适用边界与深读导览：** 结论成立前提是固定 α 能代表目标分布、短视频信息密度足够以及所测三模型与五基准覆盖的问答与幻觉任务；对强烈依赖单模态的问题、长视频稀疏采样、显存受限模型与实时流式部署未充分验证。深究分叉层选择依据可查下方方法概述和架构中层间相似度聚类分析，深究融合权重与速度权衡可查实验结果中消融与时延对照。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频视觉大模型为何过度依赖视频线索

#### 输入组织与联合解码

音频视觉大语言模型通常先用独立编码器分别处理视频帧与音频波形，再把两路特征与问题文本一起送入解码器进行自回归生成。令牌拼接把视频的 \(M\) 个嵌入与音频的 \(N\) 个嵌入沿序列维度首尾相接，再接上长度为 \(L\) 的文本嵌入形成长度为 \(M\) 加 \(N\) 加 \(L\) 的连续输入序列。通道拼接则先把两路特征投影到固定长度 \(U\) 的联合表示再与文本嵌入拼接视觉按帧编码空间信息音频映射为声学与韵律语义文本经分词器嵌入后共同构成解码条件两种路线都服务于统一理解。

两种拼接都让解码器在同一时刻看到完整的音画文本上下文每一步按 \(p(y_{t}\mid x, y_{\lt t})\) 预测下一个词元并通过因果掩码关注已生成内容。原文为简洁起见略去指令词元但不影响整体条件分布的解释。这种同时可见有助于统一理解但也让模型在早期就偏向更易解释的一路信号。若预训练目标与视觉对接更充分解码器会把更多注意力放在视频段音频线索在深层竞争中被弱化联合推理因此失衡偏置风险随之显现。

#### 偏置证据与诊断设计

这种失衡在注意力统计中清晰可见。研究在 AVHBench 的 100 个样本上考察 VideoLLaMA2 最后解码层取问题最后一个词元的注意力向量汇总其落在视频段与音频段的权重。由于该词元直接决定下一词元预测其分布可作为模态贡献的近似度量。原始解码把明显更多权重分配给视频输入音频贡献被系统性压低新方法让视频权重下降 14% 音频权重上升 7% 差距明显收窄。多项面向多模态大模型的研究也报告类似偏向说明偏置并非偶然而是联合处理下容易出现的系统性倾向。

当模型过度依赖视频就容易在音频关键的题目上产生幻觉。例如音频出现铃声或羊叫而画面并无对应物体时模型可能顺着视觉猜测作答反之亦可能忽略画面细节。AVHBench 为此设计四项诊断包含音频驱动的视频幻觉、视频驱动的音频幻觉、音画匹配与音画描述前三项按是否作答统计分类准确率描述任务则按 5 分制考察长文本的跨模态一致性共同检验单模态忠实度与联合理解能力偏置若不纠正优势就无法兑现。

直接搬运为语言模型或视觉语言模型设计的推理期策略并不能纠正这种偏置。对比中间层与最终层输出的 DoLa 方法以及向输入加高斯噪声再对比对数几率的 VCD 方法与 SID 方法在音频视觉模型上反而导致 AVHBench 成绩下降。高斯噪声难以同等隔离视频与音频信号视频扰动后隐状态仍与原输入高度相似而置零能可靠屏蔽两路信号。逐样本变化的权重还会引入额外全量前向与不稳定因此需要不改结构与训练的方案。

#### 屏蔽分叉与加权合并分工

为落实早期独立推理新方法把原始多模态输入拆成两条屏蔽分支一条置零视频而保留音频与问题另一条置零音频而保留视频与问题两条分支分别通过前 \(L_{\mathrm{fork}}\) 层解码器得到中间表示。置零在输入端抹除内容信息但保留嵌入形状与位置使后续层仍能对齐处理。合并时按注意力导出的 \(\alpha\) 加权未屏蔽段文本位置取均值通道拼接则对联合表示直接相加。这种先分后合让单模态线索在隔离中增强再交由深层完成跨模态交互兼顾预训练结构与均衡贡献同时兼容两种拼接路线。

权重取值与层位选择共同决定均衡程度。注意力权重取自末层最后词元对未屏蔽段的归一化质量 VideoLLaMA2 取 0.8 Qwen2.5-Omni 取 0.9 均由 AVHBench 验证集的 100 个样本估计并固定使用避免逐例计算带来 2.89 倍延迟。若取 1 则完全丢弃被屏蔽模态会切断自回归因果链中的信息流若取 0.5 则把有效信号与噪声等同加权均导致成绩回落。分叉点取总层数约七分之一 VideoLLaMA2 在 28 层中取第四层 video-SALMONN 在 40 层中取第六层使前期强化模态内编码中后期再做深度融合。

### 分叉合并解码的两阶段总体流程

分叉合并解码的核心增量在于只改推理期的数据流不改模型结构也不引入任何训练。原始流程把音画文本拼接后一次性送入全部解码层新方法则在前 \(L_{\mathrm{fork}}\) 层把输入拆成两条分支一条屏蔽视频保留音频与问题另一条屏蔽音频保留视频与问题。每条分支独立经过相同的浅层变换得到模态专属表征再在深层合并后走完剩余层。这种设计保留了预训练模型的深层能力只在浅层强制单模态推理。

下面总览图从左到右展示了输入、双分支分叉与注意力引导合并的完整走向建议先沿橙色箭头看清视频、音频与问题如何进入两条分支再关注中间紫色层柱表示的前部解码与后部解码分界以及合并处不同颜色小方块的加权方式。右侧同时给出正确答案与原始误答便于对照均衡理解的实际收益。

[![原论文 Figure 2：Overview of the Fork-Merge Decoding pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-1.png)

*论文图 1：分叉合并流程总览：双分支掩蔽推理后经注意力权重合并再深层解码（原论文 Figure 2）。*

总览图左侧把视频帧、音频波形与问题文本并列为输入中间分叉框用灰色掩蔽块表示被置零的一路蓝色、绿色与黄色小方块分别对应视频、音频与文本词元。两条分支输出 \(h^{\neg v}_{\mathrm{fork}}\) 与 \(h^{\neg a}_{\mathrm{fork}}\) 后在合并框内按位置加权求和文本段取平均重新拼成与原始长度一致的序列送入深层。图中右侧以乐器种类计数为例原始解码误答两种新方法综合两路线索给出正确答案 3 种直观体现均衡理解的价值。

具体实现中掩蔽通过在输入端把对应帧或波形置零完成保持嵌入形状与位置不变。分叉深度取总层数约七分之一 VideoLLaMA2 与 Qwen2.5-Omni 为 28 层中的第 4 层 video-SALMONN 为 40 层中的第 6 层。融合权重 \(\alpha\) 用 100 个样本估计分别为 0.8 与 0.9 并在后续评测中固定使用。整个过程冻结全部参数每步自回归生成仍遵循因果掩蔽只是浅层需要两次分支前向。

### 两种拼接下的掩蔽分支与合并权重

在令牌拼接模型中输入可写成视觉段、音频段与语言段的拼接长度为 \(M + N + L\)。分叉时构造两个变体一个把视觉段置零而保留音频与文本另一个把音频段置零而保留视觉与文本。两路分别经过前 \(L_{\mathrm{fork}}\) 层得到隐状态再按视觉位置、音频位置与文本位置分段融合。视觉段与音频段均以 \(1 - \alpha\) 与 \(\alpha\) 加权互补文本段取两路平均最后沿词元维度重新拼接保证结构对齐且突出信息量更大的一路。

在通道拼接模型中音画特征已沿通道拼成长度为 \(U\) 的联合嵌入再与长度为 \(L\) 的文本嵌入拼接。此时无法沿时间轴拆开两路模态因此分叉同样在输入端置零一路再让两条分支各自经过浅层。合并时对前 \(U\) 个位置做逐元素相加认为两路互补相加可得更完整表示对文本位置仍取平均。由于隐状态不再分离音画段这里不再使用注意力引导权重而是直接相加平均后送入剩余层实现与令牌拼接统一的先分后合思想。

下图为层间隐状态余弦相似度热图横纵轴均为层序号从 1 至 28 黄色表示相似度高而深蓝表示低红色方框标出早期、中期与晚期 3 个簇建议先看对角线附近的亮块分布与跨簇颜色变化再思考分叉点应放在哪一簇之前才能保留预训练对齐。

[![原论文 Figure 4：Figure A.3: Layer-wise hidden state similarity in VideoLLaMA2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-4.png)

*论文图 4：层间相似度热图：早期中期晚期三簇支持早期分叉选择（原论文 Figure 4）。*

像素显示早期层内部高度相似中期形成大面积亮块晚期又收拢为独立小簇说明浅层主要做模态内编码与对齐中层才做深度融合晚层面向任务输出。若把合并点放在深层模型已完成跨模态交互强行拆分会破坏预训练对齐。因此把 \(L_{\mathrm{fork}}\) 选在早期簇内第 4 层与第 6 层的选择恰好落在早期与中期的交界之前既让单模态表征充分增强又把跨模态推理留给后续层。通道拼接模型在原文报告中也有类似早中晚分段支持同一原则。

### 五套基准上的一致提升与注意力均衡证据

#### 评测口径与公平性

评测覆盖 AVHBench、AVQA、MUSIC-AVQA、AVUT 与 WorldSense 共 5 套基准。AVHBench 包含音频到视频、视频到音频、音画匹配与音画描述四项前三项为二选一判断报告分类准确率描述题采用 5 分制并沿用官方实现中的模型辅助评测。AVQA 有 57,000 个真实视频 MUSIC-AVQA 有 45,867 个问答对与 9,288 个演奏视频 AVUT 与 WorldSense 为保留信息密度只取 60 秒以内视频。所有对比固定基座模型与原始解码不做任何训练 Qwen2.5-Omni 在后 3 套基准因显存不足记为缺测保证公平。

#### 注意力均衡效果

下面左右两组柱图分别比较原始解码与新方法在视频段与音频段的注意力权重纵轴为权重值且起点非零灰色为原始解码蓝色与绿色为新方法红色箭头标出下降与上升方向建议先对比同一子图内两根柱高再结合纵轴范围判断差距收窄程度。

[![原论文 Figure 2：Figure A.1: Attention weight analysis in VideoLLaMA2 on the AVHBench dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-2.png)

*论文图 2：合并点后注意力对比：视频权重下降音频权重上升差距收窄（原论文 Figure 2）。*

像素显示左侧视频权重从约 0.118 降至约 0.107 降幅明显右侧音频权重从约 0.065 升至接近 0.069 呈上升趋势。两路差距收窄但并未强行拉平说明方法在保留预训练偏好的同时提升了音频贡献。原文还报告在合并点之后的各层平均上同样呈现均衡化与最终层趋势一致为后续问答与描述任务的提升提供了机理支撑。

#### 与已有解码策略对比

下表在 VideoLLaMA2 与 AVHBench 上对比原始解码、DoLa、VCD、SID 与两种分叉变体三列分别为音频到视频、视频到音频与音画匹配的准确率设计来源列标明方法原本面向语言或视觉最后两行为音频视觉专用变体可重点看最后一行置零掩蔽在三列的表现。

| Decoding | Designed for | A→V | AVHBench V→A | AV Mat. |
| --- | --- | --- | --- | --- |
| Vanilla | - | 80.02 | 77.03 | 57.75 |
| DoLa | LLM | 69.34 | 63.44 | 48.33 |
| VCD | VLM | 75.96 | 69.67 | 52.52 |
| SID | VLM | 78.53 | 72.82 | 53.52 |
| FMD w/ noise | AV-LLM | 79.17 | 78.03 | 57.76 |
| FMD w/ zero-out | AV-LLM | 80.45 | 77.52 | 59.01 |

表中置零掩蔽在三列取得 80.45%、77.52% 与 59.01% 高于原始解码的 80.02%、77.03% 与 57.75% 而 DoLa、VCD 与 SID 均低于原始解码说明为语言或视觉设计的对比策略不适合音频视觉场景。加高斯噪声的变体仅在视频到音频上略高于原始解码在音频到视频上下降在音画匹配上基本持平。原文完整 Table 1（本精简表未列出）进一步报告三基座在 5 基准上均有提升 video-SALMONN 在 AVQA 上增幅最显著字幕类长回答相对提升约 3.4% 至 9.8%。

### 掩蔽方式、融合权重与分叉深度的取舍

#### 掩蔽彻底性与融合权重

下面两条折线对比高斯噪声注入与置零掩蔽的隔离效果横轴为样本序号纵轴为扰动后与完整输入最终层隐状态的余弦相似度蓝色为高斯噪声橙色图例标为 FMD 正文明确该分支即采用置零掩蔽两者指同一方法。左右子图纵轴范围不同需分别解读建议先看左侧视频掩蔽子图两条曲线的上下位置关系。原文图注称使用 100 个样本但像素两子图横轴均仅显示 0 至 50 约 50 个序号点存在字面出入原文未解释是否为展示子集。

[![原论文 Figure 3：Figure A.2: Cosine similarity comparison on VideoLLaMA2 using 100 samples from the AVHBench dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1985f41ff404/figure-3.png)

*论文图 3：扰动隔离效果对比：置零掩蔽比高斯噪声更彻底分离模态信号（原论文 Figure 3）。*

像素显示左侧视频掩蔽子图中蓝色曲线长期贴近 1.0 附近橙色 FMD 即置零掩蔽曲线多在 0.45 至 0.65 间波动说明加噪几乎未改变视频表征而置零彻底阻断了视觉信号。右侧音频掩蔽子图中蓝色在 0.67 至 0.78 间起伏橙色整体更低表明置零对音频的抑制也更稳定。此处仅依据像素可见约 50 个序号点判断上下关系不按图注 100 个样本计数。下表进一步比较固定注意力权重、排除掩蔽、平均融合与逐样本自适应 4 种合并方式可重点看固定权重行是否同时兼顾三列。

| Methods | A→V | AVHBench V→A | AV Mat. |
| --- | --- | --- | --- |
| Vanilla | 80.02 | 77.03 | 57.75 |
| Exclusion | 79.38 | 76.79 | 54.83 |
| Average | 75.11 | 55.31 | 57.16 |
| Attention (Adaptive) | 79.49 | 72.78 | 59.19 |
| Attntion (Fixed) | 80.45 | 77.52 | 59.01 |

表中排除掩蔽与平均融合均低于原始解码逐样本自适应虽在音画匹配上达到 59.19% 却在前两列跌至 79.49% 与 72.78% 且需两次完整前向导致延迟增至 2.89 倍。固定权重取得 80.45%、77.52% 与 59.01% 在三列均衡且无需额外全量前向验证了注意力引导与固定取值的合理性。

#### 推理开销与分叉深度

下表对比不同解码策略生成单个词元的延迟与相对倍率包含原始解码、SID、VCD、DoLa 与新方法延迟以秒每词元计相对值以原始解码为 1 测量基于 AVHBench 的 100 个样本可重点看新方法相对倍率是否明显低于另 3 种对比策略。

| Decoding | Latency (sec/token)↓ | Relative↓ |
| --- | --- | --- |
| Vanilla | 0.34 | 1 |
| SID | 0.71 | 2.09 |
| VCD | 0.69 | 2.03 |
| DoLa | 0.54 | 1.59 |
| FMD (Ours) | 0.43 | 1.26 |

表中原始解码为 0.34 秒每词元 SID 与 VCD 因需两次完整前向分别达到 0.71 与 0.69 秒每词元约为 2.09 倍与 2.03 倍 DoLa 为 0.54 秒每词元约 1.59 倍。新方法仅在浅层做双分支前向量最小以 0.43 秒每词元约 1.26 倍低于另 3 种对比策略。原文还报告分叉越深延迟越高且准确率明显下滑第 4 层仅增加约 26% 时间验证了早期分叉在效果与开销上的双重合理性。

### 全局权重的边界、失效案例与复现前提

#### 权重取值与实例差异

当前融合权重是对小样本估计的全局固定值 VideoLLaMA2 取 \(\alpha\) 为 0.8 Qwen2.5-Omni 取 \(\alpha\) 为 0.9 估计所用 100 个样本取自 AVHBench 验证集。权重本意是衡量未遮蔽片段的相对贡献计算时汇总两条分支末词元在视频段与音频段的注意力质量取未遮蔽部分占总量的比例再按该比例在合并时加权求和文本段则取均值以保持一致。为检验稳定性研究把 AVHBench、AVUT 与 WorldSense 合并成池分别随机抽取 10 个样本、50 个样本与 100 个样本并重复 100 次。均值稳定在 0.829 附近标准差分别为 0.024、0.010 与 0.007 样本越少波动越大但即使仅用 10 个样本仍能得到可用估计部署代价很低跨域稳定性得到验证。

这种稳定带来便利也意味着同一权重被用于所有问题。当问题本身偏向一侧例如询问画面中人物穿着更依赖视频或询问画面外物体声音更依赖音频时固定权重无法按需倾斜。原文在局限中明确指出全局平均权重不能反映随问题变化的模态重要性把实例自适应融合作为自然的下一步即让 \(\alpha\) 随输入问题或样本条件变化实现更灵活的跨模态推理而非沿用单一平均值。自适应取值虽直观但在验证中对连续变化不够稳健且需为计算末层注意力多做完整前向推理负担明显上升因此当前仍以固定值兼顾效率与泛化。

#### 失败细节与复现边界

定性分析显示新方法偶发细粒度幻觉。一例中女性先说话后吹头发模型虽同时捕捉橙色头发与谈话声却写成边吹边笑谈时间顺序有误。另一例中人物在水槽洗涤模型捕捉到谈话声却把玻璃器皿误写成杯子物体细节出错而画面中并无杯子。2 例的原始解码只描述画面而遗漏声音新方法信息更丰富但仍需在时序与物体层面进一步约束总体定量提升不能掩盖这类局部失误未来需细化约束。这些失误多出现在需要同时交代动作先后与器物名称的长描述中视听两路都已纳入只是细部衔接出现偏差说明均衡利用并不自动保证时序与指称完全准确。

复现时需注意三项边界。验证集从每项任务取 200 个样本剩余数据用于评测层位置与权重选择依赖该划分。长视频评测只保留 60 秒以内片段稀疏采样如 8 帧的设置会直接影响信息密度。Qwen2.5-Omni 在 3 套基准上因显存不足缺测相关结论仅适用于已测基准。附录还用 500 个样本与 1,000 个样本重复层位置趋势并给出高斯噪声与置零的余弦相似度对比可作为核对依据避免误读缺测为性能缺陷。通道拼接模型不做注意力加权融合而对音画段逐元相加并对问题段取均值复现时需按融合方式分别实现不可混用同一合并公式。

#### 层簇依据与推理代价

层位置选择另有表征依据。研究沿层计算隐状态余弦相似度发现早期形成一至两个簇中期收拢为单个大簇后期再分化为一至两个簇分别对应特征对接与模态内编码、深度融合与任务输出准备。令牌拼接与通道拼接呈现一致的早中晚分段因此分叉点选在早期 VideoLLaMA2 共 28 层中取第四层 video-SALMONN 共 40 层中取第六层既提炼单模态表示又避免过晚融合破坏对接附录对两种模型重复验证。分叉阶段将原输入拆为遮蔽视频与遮蔽音频两路均保留文本问题各自独立通过前段解码层再在合并点加权拼接后交由后段层统一解读从而先增强单路线索再做跨路整合。

选型上若追求训练零成本与即插即用早期分叉加固定权重是稳妥起点分叉过深既增加延迟又降低准确率。实测原始解码每词元延迟为 0.34 秒新方法为 0.43 秒相对值为 1.26 SID 为 2.09 VCD 为 2.03 DoLa 为 1.59 新方法仅需前段双路前向故最快。原文未披露采样率与码率等信号规格也未提供可验证的代码与权重下载附录侧重分析而非完整复现包使用时应结合音画不一致案例观察是否兼顾两路线索。随分叉点后移对视频的注意力下降而对音频的注意力上升过度压低视频依赖会损伤看图作答与音画匹配因此早期分叉更能保留预训练特性并取得均衡。

#### 正例对照与均衡含义

正例更直观显示均衡的作用。一例中男子在溪流垂钓伴随水流与脚步水花声原始解码只写男子在溪中钓鱼新方法补出钓竿与水声细节视听描述更完整。另一例中列车起步离站易与缆车混淆音频给出加速声新方法结合两路线索正确选出列车而原始解码误选缆车。合并点之后的注意力统计也显示两路差距收窄余弦相似度对照显示高斯噪声不能有效隔离视频信号只有置零能同时压住两路这些机制分工共同解释了已测基准上的一致提升。置零通过在输入端清零对应帧或波形来去除内容信息同时保留形状与位置高斯噪声则仍与原隐状态高度相似无法同等隔离这也是噪声变体在部分任务上不及原始解码的原因。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率与前瞻延迟，视频采用稀疏采样并对长视频过滤，文本与音画以词元序列送入解码器。
- **训练与评测数据**：训练与评测使用 AVHBench、AVQA、MUSIC-AVQA、AVUT 与 WorldSense，AVQA 含 57,000 个视频，MUSIC-AVQA 含 45,867 个问答对与 9,288 个视频，AVHBench 设四项诊断并取每项 200 个样本做验证，融合权重用 100 个样本估计。
- **算力与训练耗时**：全部实验在 AMD EPYC 7513 32 核 CPU 与单块 NVIDIA RTX A6000 GPU 上完成，测速时关闭其余非实验进程以保证公平。
- **核心超参数与配置**：无模型训练阶段，冻结全部参数分叉深度为 VideoLLaMA2 与 Qwen2.5-Omni 的第 4 层与 video-SALMONN 的第 6 层，约占总层数七分之一，融合权重固定为 0.8 与 0.9 自回归生成遵循因果掩蔽。
- **推理速度与部署开销**：VideoLLaMA2 上原始解码约 0.34 秒每词元新方法约 0.43 秒每词元约 1.26 倍，逐样本自适应约 2.89 倍分叉加深会进一步增加延迟并降低准确率。
- **开源产物与协议状态**：原文未说明代码权重与数据的公开与下载方式未确认可直接运行的版本，复现需依据文中超参与评测协议自行实现。
- **附录与补充材料要点**：附录给出合并点后注意力均衡、层间相似度分簇、500 与 1,000 样本层位置趋势、权重样本量稳定性、不同分叉深度延迟表以及音画匹配与描述的正例与失效案例分析。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1392`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1392/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1392.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1392`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：免训练分叉合并在三模型全部有数值任务上一致超越常规解码，video-SALMONN在AVQA零样本从28.20提升至40.46。

- 核心优势：注意力导出固定权重α在10、50、100样本下均值均为0.829且标准差递减，分叉层依据相似度聚类选为总层数约七分之一。

- 核心优势：仅前Lfork层双路使单词元时延从0.34秒增至0.43秒为1.26倍，明显快于SID与VCD约两倍开销并有层位与速度权衡分析。

- 主要短板：开放回答遵循GPT辅助评估而无人工主观听测或人工判断对照，且Qwen2.5-Omni因显存不足缺失三列限制跨模型全面对比。

- 主要短板：融合权重α为全局固定值无法随问题模态需求动态调整，层位与α稳定性分析依赖小验证集跨域代表性有限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
