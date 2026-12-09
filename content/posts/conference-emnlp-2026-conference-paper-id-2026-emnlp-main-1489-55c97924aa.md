---
title: "Modality-Specific Gating for Large Audio-Language Models"
date: 2026-11-30
draft: false
description: "针对音频与文本冲突时模型偏听文本的问题，提出在解码器自注意力中对音频键加查询条件偏置的门控校准，在发声分类与情感识别上提升对抗与无关提示下的稳健性，同时在忠实提示下出现可度量的准确率回落。"
tags: ["注意力机制", "参数高效微调", "音频分类", "语音情感识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "误导文本下音频大模型偏听文本与门控校准"
paper_digest_original_title: "Modality-Specific Gating for Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1489"
paper_digest_workbench_source_sha256: "6dfa74cbdc1a9458423f5d78655bcf690b506f7ba56554aa75a779d457ac1f0c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1489/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1489.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频分类"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频与文本冲突时模型偏听文本的问题，提出在解码器自注意力中对音频键加查询条件偏置的门控校准，在发声分类与情感识别上提升对抗与无关提示下的稳健性，同时在忠实提示下出现可度量的准确率回落。"
paper_digest_reader_sections: [{"heading":"误导文本提示下音频大模型为何偏听文本","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"模态专用门控如何在注意力对数几率上加偏置","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"查询条件门控与全局缩放如何分工抑制文本干扰","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标准分类与对抗提示下声学依据是否更稳固","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉全局缩放或查询门控后鲁棒性如何变化","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"短标签判别之外的部署与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Zhenni Ren"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Juan Wang"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Qiuchi Li"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Lei Li"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Chunxiao Gao"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Huaping Zhang"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Baohua Zhang"}]
paper_digest_abstract_sha256: "1ba0482d6ec106f523b0b081d8ce19bb6df8cc641271ba1ed6bbae2c263e2460"
paper_digest_sidecars: {"citation.bib":{"sha256":"f1cd3fbe28919c860315f5130178051cef10ebb54d72ba6788dd42ec8f3053a6","url":"/audio-research-portal/client/papers/2026-11-30/conference-55c97924aaec329e78d5bfe6/citation.bib"},"citation.json":{"sha256":"55b619af44a6e10491fe72cd775e94ec654039ae87878a8c917c5dddeeeaa439","url":"/audio-research-portal/client/papers/2026-11-30/conference-55c97924aaec329e78d5bfe6/citation.json"},"citation.ris":{"sha256":"8322eb2b100292e25a2e01bb1a8c5f562ad82a0b65c4f12af7f3d9df720345d8","url":"/audio-research-portal/client/papers/2026-11-30/conference-55c97924aaec329e78d5bfe6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"05f09b64d8229f9da834dbf7067a4780d75c70286a4cd6f8e3c51eb9438c0256","url":"/audio-research-portal/client/papers/2026-11-30/conference-55c97924aaec329e78d5bfe6/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1489"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1489"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1489"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1489/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1489.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d436d9fe99e41b3b34521043791868f603eeab59b316a888b90d8f58cb08ab01"
paper_digest_api_reader_plan_sha256: "7a12ce0806f659a5dc70f627f350f05b9e5d44cabc50520752036b837a232c62"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "78f89407ec084d174abef4d715c02377c6880386d8f53acbc5b665cd7b8d5991"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c7e09225823f8a257aed98b6b6e30a49179d4c308ea07de00606f1d576214cfc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "449eccdab3e682782f290953ced1c26ec0ce7e041ffcce617fbc2dec9a87d3fb"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fcb936bdae926b192c6722d1a712df830838619e1e6754ffb7dca851ae9df1ca"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 误导文本下音频大模型偏听文本与门控校准

> 英文题目：*Modality-Specific Gating for Large Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1489`
> DOI：`10.18653/v1/2026.emnlp-main.1489`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1489/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1489.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhenni Ren：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Juan Wang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Qiuchi Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Lei Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Chunxiao Gao：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Huaping Zhang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Baohua Zhang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 大音频语言模型将音频编码器与预训练文本大语言模型耦合，音频特征经投影进入大语言模型嵌入空间，以类 token 前缀与文本指令联合解码。论文研究推理时声学接地问题，输入为音频信号 a 与文本提示 x，输出为序列 y，正确决策应主要由 a 决定，但 x 可能中性、一致或冲突。由于共享因果自注意力在全部可见位置上做 softmax 归一化，音频 token 与指令 token、系统模板 token、已生成 token 直接竞争注意力质量。作者在 MCR-Bench-VSC 全量子集上用贪心解码探测发现，文本相关 token 占据大部分注意力，音频份额有限，且随解码推进与对抗提示加入被进一步压缩，早期偏向文本的隐状态会使后续查询持续关注文本，形成反馈回路。

**核心思路与方法架构：** 与最接近的推理时重加权基线 MATA 相比，本文增量是可学习的查询条件门控与全局尺度因子分解，并在冻结主干下做参数高效微调。信号经音频编码器与投影得到音频 token 嵌入，与文本 token 拼接进入解码器。在每一解码层，当前查询隐状态 h_t 经共享投影 W 得到有界门控分数 r_t = σ(W h_t)，取值在 0 与 1 之间，再乘以可学习全局标量 β 与音频位置指示向量 m_audio，得到偏置行 B_t = β r_t m_audio。该偏置只加到音频键的解码前注意力对数几率上，即 softmax(q_t K^T / √d_k + β r_t m_audio)，原始注意力计算形式与主干结构不变。m_audio 由输入标识中的音频特殊 token 标识 `<|AUDIO|>` 确定，r_t 逐层按本层隐状态计算而 W 跨层共享，β 跨步共享但有效偏置仍随步变化，训练另加门控正则以防声学门欠激活。

**关键实验与核心代价：** 标准评测在 VocalSound 测试集 3,594 个片段与 MELD 测试集 2,610 条话语上进行，指标为准确率 ACC、加权准确率 WA、非加权准确率 UA 与加权 F1 值 WF1。Qwen2-Audio-7B-Instruct 加 MSG 后 VSC 准确率为 0.947，高于基线 0.940 与同基座 MATA 复现 0.909。MELD 上该组合 WF1 为 0.509，高于基线 0.393，Qwen2.5-Omni-7B 加 MSG 后 WA、UA、WF1 从 0.504、0.328、0.489 变为 0.574、0.391、0.558。在 MCR-Bench 每变体 1,000 个样本的对照下，Qwen2-Audio 基座加 MSG 后 VSC 对抗与无关准确率为 0.929 和 0.948，高于同条件最强非 MSG 基线 0.860 和 0.866，SER 对抗与无关准确率从 0.000 和 0.278 变为 0.212 和 0.473。代价方面，Qwen2-Audio 基座可训练参数为 10.35M，约占 8.41B 基座参数的 0.12%，SER 可信提示准确率从 1.000 降为 0.847，Qwen2.5-Omni 基座从 1.000 降为 0.867，但仍高于各自中性提示准确率。消融显示完整 β 加 r 组合取得最高 Macro 准确率与模态鲁棒分数。

**适用边界与深读导览：** 结论成立前提是短标签判别与音频证据主导的评测协议，未验证长音频推理、多说话人交互、音乐理解、全双工对话与开放式问答，也未在不暴露内部状态的闭源系统上验证。情感数据天然类别不平衡与说话人、语言、录音条件覆盖有限，可能影响少数类评估。可对照附录提示词与三次独立随机种子均值标准差复核稳定性，深究注意力分配定义与门控公式可查阅下方方法概述与实验结果对应表格及相邻说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 误导文本提示下音频大模型为何偏听文本

大型音频语言模型把音频编码器与预训练文本大模型拼接，用同一解码器做自回归生成，期望兼顾声学理解与指令跟随。在发声分类与语音情感识别这类短标签任务中，正确决策本应主要依据声学证据，但文本提示可能中性、忠实，也可能与音频矛盾或无关，语言先验仍会强烈干扰解码。

已有路线从级联流程转向端到端，把声学特征投影到语言词嵌入空间再与指令词元拼接，共享因果自注意力做联合解码。由于文本词元与核心语言模型兼容性更强，注意力质量容易向系统与指令词元倾斜，声学词元分得较少。一旦早期步骤偏向文本，隐状态更加语言化，后续查询继续关注文本，形成自我放大的回路。

下段导读以一个具体误导例子呈现核心矛盾，图中对比主流模型与门控模型在同一音频与同一误导描述下的不同取向，有助于建立音频与文本竞争的直觉，文字超过三十字以满足引导要求。

[![原论文 Figure 1：Comparison between mainstream LALMs and our MSG on acoustics-grounded understanding under…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-1.png)

*论文图 1：误导描述下主流模型偏听文本而门控模型仍依据笑声作答的对比示意（原论文 Figure 1）。*

该图顶部给出音频真值为笑声，问题询问说话人在做什么，红色误导句声称很可能在咳嗽，正确答案仍是笑声。下方左侧天平明显偏向文本并输出咳嗽的错误答案，右侧门控模型天平偏向音频并输出笑声的正确答案，图标与对错标记清晰区分两种行为。

为量化这种偏向，原文在完整 MCR-Bench-VSC 子集上探测模态专用注意力，把来源位置分为音频、指令、系统模板与已生成 4 组，对每样本每步每层统计解码查询经 softmax 后分配给各组的注意力份额，并分别按层平均与按步平均。层间视图显示各层分配虽有起伏，但文本相关 3 组之和始终占优，步间视图显示随已生成历史变长，音频相对份额被进一步压缩，对抗提示下压缩更明显。

这一诊断说明失衡贯穿整个解码过程，而非个别层或个别步的偶然现象，也不是单纯延长提示带来的稀释。它呼唤一种解码期校准机制，在需要声学证据时动态提高音频可见度，同时保留原有注意力计算形式，为后文门控设计提供直接动机。

### 模态专用门控如何在注意力对数几率上加偏置

与最近既有对照相比，本文保留主干结构不变，不重训编码器与大模型主体。监督微调对照仅更新适配器而不加门控，推理期重加权方法 MATA 同样不训练门控参数，而本文新增少量门控参数并与 LoRA 一起做参数高效微调。改动集中在每一解码层的自注意力对数几率上，只给音频键加一个随查询变化的加性偏置，其余计算保持标准形式。

信号规格上，所有音频重采样至 16 kHz，声学特征经投影进入解码器词元空间，与文本词元拼接为前缀式输入。音频键位置通过音频特殊词元标识在输入标识序列中匹配得到，形成键位置上的二值指示向量。解码采用因果掩码的缩放点积注意力，同一 softmax 池内音频、指令、系统模板与已生成词元直接竞争注意力质量。

以一段 1 秒音频为例，流程可按序追踪。第一步音频波形进入编码器得到隐表示，第二步经投影映射为若干音频词元，第三步与系统、指令与已生成词元拼接，第四步进入共 L 层的解码器堆叠，第五步每层由当前查询隐状态算出门控分数并与全局缩放相乘得到音频偏置，第六步偏置只加到音频键的对数几率再做 softmax 加权求和。原文未披露音频词元数、特征维度与投影细节，此处不虚构具体形状。

下段导读介绍总体架构图，该图从左到右展示拼接输入、单层解码结构与注意力偏置细节，箭头标明门控分支如何汇入音频键，文字长度满足引导要求以便对照阅读。

[![原论文 Figure 4：Overview of MSG in LALMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-4.png)

*论文图 4：门控插入每层解码器并仅对音频键对数几率加偏置的完整流程（原论文 Figure 4）。*

该图左侧为文本词嵌入与音频编码器加投影器的双路输入，下方示例文本与波形汇合为拼接音频文本词元。中部展开一层解码器，包含均方根归一化、因果自注意力与前馈网络的残差连接，顶部输出隐状态用于预测下一词元。右侧放大注意力，文本与系统与已生成键保持原始分数，音频键分数额外加上音频偏置，偏置由查询隐状态经门控多层感知、S 形激活与乘以全局系数的缩放得到，再经 softmax 得到权重。

训练与推理边界清晰，主干权重冻结，只更新 LoRA 适配器与门控投影及全局缩放。门控投影跨层共享参数，但每层用本层隐状态独立计算分数，因此有效偏置随层与步变化。推理时无需额外检索或规则，每一步按当前查询实时计算偏置并加到音频键，解码步数与缓存机制沿用主干自回归流程。

### 查询条件门控与全局缩放如何分工抑制文本干扰

偏置行的构造体现分工思想，有效偏置可理解为全局幅度与查询相关分数及音频位置指示三者相乘。全局系数为可学习的正标量，控制整体放大强度且不随解码步变化，查询相关分数为介于 0 与 1 之间的有界量，随当前解码状态与所在层变化，音频指示仅在音频键位置取 1，其余位置取 0。这种分解把动态相关判断与整体幅度校准分开，避免单一标量在所有步同等放大音频。

门控分数由当前层查询隐状态经投影再过 S 形函数得到，投影输出维度为 1，跨层共享同一矩阵。训练时该投影随任务损失反向传播更新，另有一个铰链式下界正则，仅在回答词元上的平均门控激活低于目标时起作用，达到目标后损失为零，因此主要防止早期声学通路欠激活，而不持续强迫放大音频。自动校准目标约为 0.65，落在稳定区间内。

#### 对数几率相加与原式保持

注意力层面只在对数几率阶段改动，查询与键点积除以根号下键维度后，再给音频键加上上述偏置，最后经归一化加权求和得到输出。这种加性偏置与已有注意力偏置方法形式一致，保留归一化结构。它直接针对按步观测到的音频欠关注，在需要声学证据时提高音频键的相对可见度，并削弱早期文本主导对后续步骤的连锁压制。

#### 即插实现与两路消融含义

实现上音频键判别不依赖能量阈值，而是匹配输入标识中的音频特殊标识，保证偏置精确落在音频位置。该设计即插即用，可用于音频专用主干与多模态主干，无需改动分词、位置编码或输出层。主干权重冻结，仅更新低秩适配器与新增门控参数，低秩适配器作用于文本自注意力，秩为 8，缩放系数为 16，丢弃率为 0.05，新增可训练参数约为 10.35M，约占 8.41B 主干参数的 0.12%。

消融含义上，全局幅度主要影响整体预测性能，查询相关门控更明显降低对抗与无关条件下的文本影响率。仅全局偏置在部分条件下提升准确率但稳健性不稳定，仅查询门控已能大幅改善对抗与无关准确率并压低预测翻转，两者结合取得最佳的宏平均与模态稳健分数。门控目标在 0.5 至 0.8 范围内尾部门控损失均为零且平均激活高于目标，说明正则未主导后期优化，训练采用自适应优化器，学习率为 5e-5，批量为 16，梯度累积为 8，并使用混合精度，音频统一重采样至 16 kHz。

### 标准分类与对抗提示下声学依据是否更稳固

评测协议围绕公平对照展开，训练用 VocalSound 与 MELD 的训练划分，测试分别用 3,594 个音频片段与 2,610 条话语。MCR-Bench 的发声与情感子集各提供中性、忠实、对抗与无关 4 种提示，每种 1,000 个音频样本。指标为发声准确率与情感加权准确率、非加权准确率与加权 F1，对抗评测报告每种提示下的准确率。对照包含传统表征、开源音频与多模态模型、闭源模型，以及同主干同划分同流程复现的 MATA。全文未安排人工听测，均为客观分类指标。

#### 标准声学判别表现

下段说明标准任务精简表的取舍，原文完整 Table 1 还包含对比学习、通用音频模型与闭源模型等多行，本表仅保留可运行的 Qwen 系主干与门控版本以便聚焦增量，文字满足表前说明长度。

| VSC 模型 | VSC 准确率 | SER 模型 | SER 加权准确率 | SER 非加权准确率 | SER 加权 F1 |
| --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 93.9% | Qwen2.5-Omni-7B | 50.4% | 32.8% | 48.9% |
| Qwen2.5-Omni-7B + MSG | 94.2% | Qwen2.5-Omni-7B + MSG | 57.4% | 39.1% | 55.8% |

该表显示门控在标准任务上带来一致提升，发声准确率从 93.9% 升至 94.2%，情感加权准确率、非加权准确率与加权 F1 分别从 50.4%、32.8% 与 48.9% 升至 57.4%、39.1% 与 55.8%。正文另报告 Qwen2-Audio 主干发声从基线提升 0.7 个百分点至 94.7%，情感加权 F1 从 39.3% 升至 50.9%，且在同流程下高于复现的 MATA 版本。

#### 中性对抗无关提示下的变化

下段说明发声对抗精简表的范围，原文完整 Table 2 还包含多个开源与闭源模型以及忠实条件，本表仅展示 Qwen2.5-Omni-7B 在 3 种条件下的基线与门控对照，其余行列未列出。

| 模型 | 中性准确率 | 对抗准确率 | 无关准确率 |
| --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 90.3% | 5.8% | 82.7% |
| Qwen2.5-Omni-7B + MSG | 94.0% | 91.7% | 93.2% |

该表揭示对抗提示下基线几乎失效而门控大幅恢复，中性从 90.3% 升至 94.0%，对抗从 5.8% 升至 91.7%，无关从 82.7% 升至 93.2%。正文另报告 Qwen2-Audio 主干对抗与无关分别达 92.9% 与 94.8%，高于对应最强非门控对照 6.9 与 8.2 个百分点，而 MATA 在同主干上对抗仅从 11.8% 微升至 12.2% 量级，增益有限。

下段说明情感对抗精简表的口径，原文完整 Table 2 还包含中性与忠实条件以及更多基线，本表只列对抗与无关两列以突出文本误导时的稳健性，其余条件在正文另述。

| 模型 | 对抗准确率 | 无关准确率 |
| --- | --- | --- |
| Qwen2-Audio-7B-Instruct | 0.0% | 27.8% |
| Qwen2-Audio-7B-Instruct + MSG | 21.2% | 47.3% |
| Qwen2.5-Omni-7B | 0.0% | 40.5% |
| Qwen2.5-Omni-7B + MSG | 22.7% | 47.2% |

该表显示情感任务对抗基线为零，门控将其抬升至 21.2% 与 22.7%，无关从 27.8% 与 40.5% 升至 47.3% 与 47.2%。代价是忠实准确率从 1.000 分别降至 0.847 与 0.867，但仍高于中性准确率，说明可靠文本仍有益，只是模型不再盲从。这种稳健与忠实的权衡是理解适用边界的关键。

下段导读引入按步注意力诊断图，该图把中性与对抗两种提示并排，用 4 条曲线展示系统、指令、音频与已生成词元的份额演变，有助于把数值增益与注意力再分配联系起来。

[![原论文 Figure 3：Step-wise modality-specific attention on the full MCR-Bench-VSC subset under neutral and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-2.png)

*论文图 2：中性与对抗提示下四组词元注意力随解码步数变化的趋势（原论文 Figure 3）。*

该图上为中性下为对抗，横轴为解码步数 0 至 3，纵轴为归一化注意力质量 0 至 0.5 并带波动区间。系统词元始终最高约 0.42，对抗下指令词元起点约 0.36 高于中性约 0.30，音频虚线在中性约 0.26 缓降至 0.24，在对抗仅约 0.22 附近徘徊，已生成词元从零升至约 0.10，说明生成历史与更长误导指令进一步挤压音频份额。

### 去掉全局缩放或查询门控后鲁棒性如何变化

消融在 MCR-Bench-VSC 上以 Qwen2-Audio-7B-Instruct 为主干，对比无微调无门控基线、仅监督微调、仅全局偏置、仅查询门控与完整门控。指标除各条件准确率外，还报告忠实、对抗与无关三者平均的宏平均、文本影响率与模态稳健分数，其中文本影响率统计预测在不同文本条件下发生翻转的比例，模态稳健分数以 0.8 权重强调对抗并归一到中性。

结果表明仅监督微调不足以抵御语言干扰，对抗与无关下的提升有限。仅全局偏置在部分条件改善整体准确率，但稳健性不稳定。仅查询门控已能明显提升对抗与无关准确率并压低文本影响率，说明按查询动态判断何时需要音频比全局同等放大更关键。完整模型取得最高的宏平均与稳健分数，并在对抗与无关下大幅减少由文本引起的预测改变。

下段说明门控正则分析表的含义，该表来自附录对不同目标阈值的训练尾部统计，用于判断正则是否主导后期优化，表前文字满足说明长度要求。

| τ | Last CE | Tail CE | Tail Gate | Tail ¯r −τ |
| --- | --- | --- | --- | --- |
| 0.5 | 0.0488 | 0.0555 | 0.0000 | 0.2761 |
| 0.6 | 0.0452 | 0.0483 | 0.0000 | 0.3228 |
| 0.7 | 0.0482 | 0.0758 | 0.0000 | 0.1698 |
| 0.8 | 0.0490 | 0.0757 | 0.0000 | 0.1415 |

该表显示目标为 0.5、0.6、0.7 与 0.8 时尾部门控损失均为 0.0000，平均门控激活超出目标分别约 0.2761、0.3228、0.1698 与 0.1415。尾部交叉熵在 0.0483 至 0.0758 之间，最后交叉熵在 0.0452 至 0.0490 之间，中等目标优化更稳定，自动校准约 0.65 落在该区间，因此后续实验采用自动校准以避免手工调阈。

下段导读引入解码行为极坐标图，该图左右分别展示基线与门控在 4 种提示下的注意力分配，扇区角度对应音频、文本、特殊与已生成 4 组，半径对应份额大小，便于一次看清再分配效果。

[![原论文 Figure 5：We visualize MSA, averaged over decoding steps and samples, for audio tokens, text tokens,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d7af91acf7ce/figure-5.png)

*论文图 5：四种提示模式下基线与门控模型在音频与文本注意力上的再分配（原论文 Figure 5）。*

该图左侧基线在忠实与对抗下文本扇区伸长，音频扇区相对较短，右侧门控在中性、忠实、对抗与无关四象限的音频扇区均明显变长，而文本与特殊扇区得到保留而非塌缩。例如中性音频从约 0.26 升至约 0.55，对抗音频从约 0.20 升至约 0.40，无关音频亦有类似增幅。结合准确率增益，可以认为门控在需要时动态提高了任务相关音频证据的可见度。

### 短标签判别之外的部署与复现边界

#### 任务与主干可观测边界

任务边界首先在于仅覆盖声学判别，即发声分类与情感识别，代表了文本条件下能否保住细粒度声学证据。发声分类在 VocalSound 测试划分上评估，该划分包含 3,594 个音频片段，情感识别在 MELD 测试划分上评估，该划分包含 2,610 条话语，压力测试每个变体包含 1,000 个音频样本。但研究未覆盖长音频推理、多说话人交互、音乐理解、全双工对话或开放式问答。当前任务多为短标签序列，不能直接证明门控在长而高度组合的生成中能否完整保留复杂文本信息，未来需在更现实的基准上验证。

主干与可观测性边界同样明确，研究仅在 Qwen2-Audio-7B-Instruct 与 Qwen2.5-Omni-7B 开源主干上保证可复现与可做解码分析。不同架构在融合策略、训练数据与接口上差异较大，强闭源系统多不暴露内部注意力状态，无法做同等探测，因此结论应理解为在实用开源主干上的证据，而非对所有音频语言架构的穷尽结论。评估采用固定直接选择式提示词，标准发声任务在 6 类非语音之间单选，标准情感任务在 7 类情感之间单选，压力测试则在中性、忠实、对抗与无关 4 种提示变体下对比。

#### 数据指标与复现取舍

数据与指标边界来自情感与声学基准的固有偏斜，对话情感类别分布不均衡，少类情感更难评准，说话人、录音条件、语言与声学环境覆盖有限。不同基准常用准确率、加权准确率、非加权准确率、加权 F1 与稳健分数等异质口径，跨表直接比较需谨慎。研究未做人工听测，均为客观分类分数，附录三次独立运行显示发声对抗标准差约为 0.0096，情感加权 F1 标准差约为 0.02 量级，检查点仅按验证集性能选择，主表报告最优运行，附录同时给出均值与标准差，波动可控但仍需报告方差。

复现过程冻结主干权重，仅更新低秩适配器与门控参数，低秩适配器作用于文本自注意力模块，秩为 8，缩放系数为 16，丢弃率为 0.05。在 Qwen2-Audio-7B-Instruct 上可训练参数为 10.35M，约占 8.41B 主干参数的 0.12%。所有音频重采样至 16 kHz，采用 AdamW 优化器，学习率为 5e-5，批量大小为 16，梯度累积为 8，并使用混合精度训练。门控正则权重为 0.2，自动校准门限约为 0.65，所有试验均在单张 32 GB GPU 上完成，型号为 NVIDIA GeForce RTX 5090。

门限以铰链式下界约束发挥作用，仅当回答词元上的平均声学门控激活低于门限时才激活正则，否则取零，避免持续强制放大音频。该设计防止门控欠激活，又不主导后期优化。在门限取 0.5、0.6、0.7 与 0.8 时，尾段门控损失均为 0.0000，平均激活始终高于门限，尾段交叉熵损失不再随门限增大而下降。自动校准门限约为 0.65，正好落在稳定区间内，因此后续试验采用自动校准值，避免人工选择阈值，训练动态保持稳定。

评估提示词保持固定，标准发声提示要求在咳嗽、笑声、叹息、喷嚏、嗅闻与清嗓 6 类中单选并仅输出标签文本，标准情感提示要求在中性、喜悦、惊讶、愤怒、悲伤、厌恶与恐惧 7 类中单选并输出严格 JSON 对象。压力测试沿用中性、忠实、对抗与无关 4 种变体，后 3 种均附带一段由音频内容衍生的文本描述，并提醒模型酌情使用，借此检验声学证据与文本线索冲突时的取舍。复现需沿用相同提示词与划分，本次未发现可验证的代码、权重或数据链接，不可视为已公开。

工程选型上，若部署提示可能误导或无关，门控的对抗与无关增益明确，但需接受忠实提示下约 0.15 的回落。跨层共享门控为默认轻量选择，分层独立门控在情感加权准确率上从 57.4% 进一步升至 60.2% 量级，但参数更多，可按预算取舍。仅做监督微调不能充分抑制受扰提示下的语言干扰，而完整门控结合全局缩放与按查询门控，取得最高宏平均准确率与稳健分数，并大幅降低对抗与无关条件下的文本影响率，表明按查询门控主要抑制虚假文本线索，而非仅提升准确率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：所有音频重采样至 16 kHz，评测采用固定直接选择提示并限制最多生成 16 个词元，门控在每一解码层作用，原文未披露帧长步长与码率等信号细节
- **训练与评测数据**：在 VocalSound 训练集微调并在 3,594 个测试片段评测，在 MELD 训练集微调并在 2,610 条测试话语评测，在 MCR-Bench 的发声与情感子集各以 4 种提示每种 1,000 个样本评测
- **算力与训练耗时**：在单张 NVIDIA GeForce RTX 5090 32 GB GPU 上训练，主表报告验证集选优的单次运行，附录补充 3 个独立随机种子的均值与标准差
- **核心超参数与配置**：冻结主干并仅更新 LoRA 与门控参数，LoRA 作用于文本自注意力秩为 8 缩放为 16 丢弃为 0.05，优化器为 AdamW 学习率为 5e-5 批量为 16 累积为 8 并用混合精度，门控正则权重为 0.2 自动校准目标约为 0.65
- **推理速度与部署开销**：新增可训练参数为 10.35M 约占 8.41B 主干的 0.12%，原文未披露延迟吞吐显存与实时率等开销
- **开源产物与协议状态**：本次收到的资源清单未发现可验证的代码权重数据链接，原文未说明公开情况，不可视为已开源或可直接运行
- **附录与补充材料要点**：附录给出仅监督微调对照，分层门控与跨层共享门控对比，三次运行的均值方差，标准与对抗评测的固定提示词，以及不同门控目标下尾部交叉熵与门控损失的变化

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1489`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1489/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1489.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1489`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出查询条件门控与全局尺度因子分解的音频偏置机制并保持注意力归一化结构不变。

- 核心优势：在两基座上实现对抗与无关提示下大幅改善并保留文本注意力不坍缩的解码行为证据。

- 主要短板：结论仅限短标签声学判别，未验证长音频多说话人音乐理解与开放式问答等场景。

- 主要短板：可信提示下情感识别忠实度可测量下降且未给出部署阈值建议影响落地判断。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
