---
title: "DOA: Training-Free Decoder-Only Attention Policy for Long-Form Simultaneous Translation with SpeechLLMs"
date: 2026-11-30
draft: false
description: "针对解码器语音大模型缺少显式跨注意力而难以做长时流式读写决策的问题，DOA 以免训练方式从自注意力切出代理对齐并配合标点历史与音频剪枝，在 MCIF 上以接近离线的 COMET 实现低延迟流式翻译，代价是仅验证英语源与德语意大利语且仅报告理想延迟。"
tags: ["注意力机制", "流式处理", "语音", "语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "解码器自注意力如何支撑长语音流式翻译的读写决策"
paper_digest_original_title: "DOA: Training-Free Decoder-Only Attention Policy for Long-Form Simultaneous Translation with SpeechLLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.323"
paper_digest_workbench_source_sha256: "ebac8483ab9534e1d07d5c84597923732834b1b1cc4d518947f06752b31759cb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.323/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.323.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对解码器语音大模型缺少显式跨注意力而难以做长时流式读写决策的问题，DOA 以免训练方式从自注意力切出代理对齐并配合标点历史与音频剪枝，在 MCIF 上以接近离线的 COMET 实现低延迟流式翻译，代价是仅验证英语源与德语意大利语且仅报告理想延迟。"
paper_digest_reader_sections: [{"heading":"长语音流式翻译为何在解码器架构下缺少可用的读写决策信号","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DOA 如何把自注意力切出代理跨注意力并驱动长时流式循环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"代理跨注意力切片与截断阈值的稳定发射规则","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标点历史保留与注意力引导的音频剪枝如何避免上下文无限增长","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"MCIF 长时评测下双语音大模型的延迟质量曲线与可运行对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"文本历史策略对比揭示标点保留在解码器模型中的稳定性优势","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"层与头单选相对平均值的差异热图为何支持默认平均","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的语言范围与延迟口径边界及复现核对清单","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Sara Papi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Luisa Bentivogli"}]
paper_digest_abstract_sha256: "f28e67874ffbc4286160c6e213dd152997096f2e0a8f5093335ecf19c3d66d91"
paper_digest_sidecars: {"citation.bib":{"sha256":"f62a0bac0535c742b127759cfcda3eddc2cb4a2b6d406b321e891f2d3567ea7f","url":"/audio-research-portal/client/papers/2026-11-30/conference-a1815706ac031eef9a1b5b4e/citation.bib"},"citation.json":{"sha256":"13f5a2dd20f270e6958a68b783cfe86bca545c0c266c3b24ba7090010e4eab26","url":"/audio-research-portal/client/papers/2026-11-30/conference-a1815706ac031eef9a1b5b4e/citation.json"},"citation.ris":{"sha256":"23d1e52319a6eb02203e4e56b4aefa32e9052a1daeb9e57e0220e85eac41045a","url":"/audio-research-portal/client/papers/2026-11-30/conference-a1815706ac031eef9a1b5b4e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1669faf60a7eb560f76b3ce5777a2042a7290ab6bb4d640665950ecaf8a32558","url":"/audio-research-portal/client/papers/2026-11-30/conference-a1815706ac031eef9a1b5b4e/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.323"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.323"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.323"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.323/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.323.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "405a5ec48d465ebdeb50318e2d590c718633281e76151edb8ffdcd21a4051440"
paper_digest_api_reader_plan_sha256: "b822d3a303294fa00d8fa9c68d2b7b55323e568593cfbeb23677e7e237bd1eaa"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "126fa10d05221b37ab2219862a5613501fd7b6bdc7d5fa07969f6132f8abf581"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6abfbb14acd7a9b2ea4950707e5ae1ebc8e1006ec50382b516538c84369c82d8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "aa8ff4cbd45a6431eeb28f694842dcbb4de964581a6648e0c8407a2199c57b79"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "593dfac85053aa702c62cec7132e54e706fae044cf6d48df80fc394005c2c276"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b2ecfa85e7788daea40f39b62e7deac97336596aba4f75d869eaa5e5e2631980"
paper_digest_publication_view_derivation_sha256: "c88705bba78121ac825a0ca469f49ff626981f56249e80f8b34d0bd6b1d7bb76"
paper_digest_publication_view_article_sha256: "d07edf9d51159d804bb0a6e1129739f698f75222b0934686a7a8fdf5208b3250"
---

# 📄 解码器自注意力如何支撑长语音流式翻译的读写决策

> 英文题目：*DOA: Training-Free Decoder-Only Attention Policy for Long-Form Simultaneous Translation with SpeechLLMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.323`
> DOI：`10.18653/v1/2026.emnlp-main.323`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.323/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.323.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Sara Papi：机构信息未能从会议 PDF 纯文本可靠映射
- Luisa Bentivogli：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 同时语音到文本翻译 (Simultaneous speech-to-text translation，缩写为 SimulST) 要求在源语音尚未播完时增量生成译文，系统必须在读取更多语音与写出译词之间持续决策。注意力编码器解码器 (Attention-based encoder-decoder，缩写为 AED) 路线可用交叉注意力提供相对稳定的源目标对齐以驱动免训练流式策略，而语音大模型 (Speech Large Language Model，缩写为 SpeechLLM) 为解码器单序列结构，仅有自注意力而无显式交叉注意力，其自注意力是否包含足够稳定的对齐信号尚不明确。同时已有 SpeechLLM 流式工作多依赖特定训练微调或固定 wait-k 启发式，且多在预切分短句上评测，未覆盖需持续累积声学与文本上下文的长音频流式条件。

**核心思路与方法架构：** 与最接近的 AED 流式基线相比，DOA 保留用注意力对齐指导提交决策的思想，将改动集中在从解码器自注意力切片出代理交叉注意力并配合长时历史剪枝，模型参数全程冻结且无需任务重训。沿单条流式样本看，每次新增 1 秒语音块被追加到音频历史并与保留文本前缀共同送入离线 SpeechLLM，模型在自回归解码中产生自注意力张量，方法取文本位置对音频前缀的右下块作为代理交叉注意力，对层与头平均后按每译词取注意力最大音频位置得到对齐，再用截止帧数 f 将落入最近 f 帧的译词暂扣，仅当对齐位置早于当前音频帧数减 f 时才提交输出，同时按标点或固定词数保留文本历史并丢弃仅与已删文本对齐的音频帧以维持长时有界上下文。

**关键实验与核心代价：** 在 MCIF 长音频测试集与 ACL 60/60 验证集上以翻译质量指标 BLEU (↑) 与 COMET (↑) 以及长时理想延迟指标 LongYAAL (↓) 与 LongLAAL (↓) 对比，DOA 在相近延迟下质量高于 SeamlessM4T 上的 StreamAtt 基线。英语到德语上 Phi4-Multimodal 在 f 值为 25 时 COMET 为 0.7682，LongYAAL 为 3044，而同表基线在 f 值为 12 时 COMET 为 0.7124，LongYAAL 为 3157，前者质量高于后者；英语到意大利语上 Phi4-Multimodal 在 f 值为 25 时 COMET 为 0.7985，LongYAAL 为 3024，基线在 f 值为 12 时 COMET 为 0.7725，LongYAAL 为 3064；Qwen3-Omni 在英语到德语 f 值为 25 时 COMET 为 0.7911，LongYAAL 为 3749，在英语到意大利语 f 值为 25 时 COMET 为 0.8282，LongYAAL 为 3806，接近原文引用的同基准离线最优 COMET 0.78 与 0.81。主导收益来自标点历史在各延迟段更稳定以及层头平均优于单层单头选择，最显著代价是 Qwen3-Omni 推理耗时远高于基线，在 2 小时测试集上单次运行 SeamlessM4T 约 1 小时到 2 小时，Phi4-Multimodal 约 4 小时到 5 小时，Qwen3-Omni 约 25 小时到 26 小时，且增大 f 会推高延迟。

**适用边界与深读导览：** 结论成立前提为英语源长语音、德语与意大利语目标、理想延迟口径与 1 秒块增量推理，未覆盖多源语言、非拉丁文字与形态丰富语言，也未提供可比的计算感知延迟与端侧部署证据，跨架构绝对耗时比较需谨慎。欲深究代理矩阵切片与提交阈值公式可查阅下方方法概述和架构，欲核对历史策略消融与双模型延迟质量曲线可查阅下方实验结果，欲复现分块与提示词配置可查阅下方细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/hlt-mt/simulstream> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音流式翻译为何在解码器架构下缺少可用的读写决策信号

同时语音到文本翻译要求在源语音仍在展开时即生成译文，输入为连续的英语语音流，输出为逐步追加的德语或意大利语文本，系统每一步都需决定读取更多语音还是写出译文词元，质量与延迟之间存在权衡，预切分短句评测会低估真实场景难度，而数分钟连续讲座要求在声学上下文与文本上下文不断增长下持续解码，延迟以秒级衡量，质量以 BLEU 与 COMET 衡量，空段率则反映漏译风险。

编码器解码器结构提供显式跨注意力，其稳定性已支撑 StreamAtt 等免训练注意力策略，解码器语音大模型则将语音与文本放在单一自回归序列中统一处理，仅依赖自注意力，语音词元占据连续前缀，文本词元在其后逐个生成，对齐关系不再显式暴露，源目标对应只能从自注意力权重中间接推断，这是本文方法设计的起点。

此前语音大模型的流式尝试多依赖专门训练或微调来诱导流式行为，或沿用固定节奏的等待 k 启发式，且大多未在长时条件下验证，若将音频历史与文本历史全部保留，上下文与显存将无界增长，必须动态剪枝已译声学片段与冗余文本前缀，否则无法处理极长音频序列。

由此引出本文核心问题，即解码器自注意力是否包含足够稳定的对齐信息以支撑流式决策，DOA 正为回答该问题而提出，需在 MCIF 长时基准与 ACL 60/60 开发集上验证，以 LongYAAL 与 LongLAAL 理想延迟衡量延迟，以 BLEU 与 COMET 衡量质量，目标是在无需重新训练下达到接近离线解码的质量并保持低延迟。

### DOA 如何把自注意力切出代理跨注意力并驱动长时流式循环

与最近语音大模型流式路线相比，DOA 的实质增量在于保留现成离线模型参数不变，将训练诱导与固定等待 k 替换为注意力驱动的逐词元动态决策，沿用编码器解码器时代的注意力历史选择思想并新增标点文本保留与注意力引导的音频剪枝，唯一需要的是读取解码器自注意力权重，因而宣称模型无关，可用于 Phi4-Multimodal 与 Qwen3-Omni 等不同结构。

以 1 秒样本贯穿为例，第一步将新到的 1 秒语音块拼接到音频历史，第二步将音频历史与保留文本历史及翻译提示词拼接为前缀，第三步前向生成至多 32 个新词元，第四步从自注意力切出代理矩阵并做跨层跨头平均与逐词元取最大对齐，第五步按截断阈值 f 判断稳定性并提交稳定词元，第六步按对齐剪除已译音频并进入下 1 秒循环，最大音频历史限制为 120 s 或 90 s ，文本历史上限为 128 个词元。

下图为原文从 Phi4-Multimodal 自注意力抽取的代理跨注意力示例，横轴为音频时间，纵轴为德语与意大利语词片，颜色深浅表示注意力强度，建议先看对角线附近的亮带走向，再对比两种目标语言的差异，然后再读后一段的图像细节解释。

[![原论文 Figure 4：Example of proxy cross-attention extracted from Phi4-Multimodal’s self attention for an English…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a450ed48f98/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a450ed48f98/figure-4.png)

> **图片来源：** 原论文 PDF 第 10 页 Figure 4（出版显示裁切）。

*论文图 4：代理跨注意力示例：德语与意大利语词片在 2 秒音频上的注意力分布与单调亮带（原论文 Figure 4）。*

上方面板对应德语，下方面板对应意大利语，横轴均为 Audio time (s) 从 0.0 到 2.1 ，纵轴分别为 In 、 Bezug 、 auf 等德语词片与 In 、 termini 、 di 等意大利语词片，右侧色条德语约 -1.5 到 3 、意大利语约 -1.4 到 2.7 ，亮黄色集中在对角线附近，例如德语 diese 对应 1.2 附近，politischen 对应 1.4 到 1.7 ，意大利语 politici 对应 1.5 到 1.7 ，尾部 2.1 附近因最新帧不稳定也出现亮斑，整体呈现单调推进但存在弥散，说明平均后的自注意力仍保留可用的单调趋势。

### 代理跨注意力切片与截断阈值的稳定发射规则

自回归生成时抽取第 l 层第 h 头的自注意力权重，其形状为 S 加 T 行乘 S 加 T 列，其中 S 为音频词元数，T 为已生成文本词元数，音频占据连续前缀，取最后 T 行与前 S 列得到文本到音频块，记为 T 行乘 S 列的代理跨注意力，可取单层单头或跨层跨头平均得到平均矩阵，原文最终采用跨层跨头平均。

对平均矩阵每行取注意力最大处的音频位置作为该词元的对齐下标，引入截断超参 f 表示尾部视为声学不稳定的最近音频帧数，仅当对齐下标小于 S 减 f 才提交该词元，否则暂不输出，f 越大越保守延迟越高，f 越小延迟越低但误出不稳定假设的风险上升，实际在 5 到 25 之间调节以覆盖低中高延迟区。

该规则的直觉是新到语音会改变尾部证据，已对齐到尾部的词元需要等待更多声学上下文，而对齐到早先位置的词元已有充分支撑，逐词元动态判断比固定等待 k 更灵活，极端下 f 取 0 几乎全部提交，f 接近 S 则几乎停滞，中间取值实现质量与延迟之间的权衡，且输出直接驱动下一轮前缀与剪枝。

整个过程不更新任何模型参数，无损失函数与梯度更新，仅在推理时读取注意力权重并执行规则判断，训练目标与参数冻结边界清晰，即全部语音大模型保持冻结，流式能力完全来自外部策略，原文未披露采样率与音频词元帧率等底层维度因而张量流只能讲到词元级。

### 标点历史保留与注意力引导的音频剪枝如何避免上下文无限增长

#### 文本历史的两种保留方式

长时推理在滚动音频序列上增量进行，每步将新语音块拼接到波形历史并与保留文本历史共同送入模型作为下一解码前缀，若两者无限制增长将迅速耗尽上下文与显存，因而需要同时选择音频与文本历史，这是长时适应的核心约束。

文本侧对比固定词数与标点两种策略，前者保留最近 N 个词或字符，后者仅保留最近强标点之后的片段，标点策略保留句子级连续性，更契合解码器自回归解码对连贯前缀的依赖，开发集对比覆盖 N 为 10 、 20 、 30 的情形，终测统一采用标点策略。

#### 音频历史的注意力剪枝与兜底截断

音频侧利用代理对齐决定丢弃范围，仅丢弃与已丢弃文本历史独占对齐的连续音频帧，保留与现存前缀及新假设对齐的帧，从而渐进移除已译且不再需要的声学片段，若注意力未能丢弃任何帧且历史超过预设时长，则直接截断最旧帧以保证内存有界，该兜底在 Qwen3-Omni 上限为 90 s 的设定中更为关键。

#### 模型与推理配置一览

下表列出终测涉及的 3 个模型的参数量与权重路径及 HuggingFace 版本，有助于核对复现时的模型一致性，表后一段将结合分块与提示词说明可比性前提。

| Model | Param. | Weights | HFv |
| --- | --- | --- | --- |
| Phi4-Multimodal (Microsoft et al., 2025) | 5.6B | microsoft/Phi-4-multimodal-instruct | 4.48.2 |
| Qwen3-Omni (Xu et al., 2025) | 30B | Qwen/Qwen3-Omni-30B-A3B-Instruct | 5.0.0 |
| SeamlessM4T (Seamless Communication et al., 2023) | 1B | facebook/hf-seamless-m4t-medium | 4.48.2 |

Phi4-Multimodal 为 5.6B 参数，Qwen3-Omni 为 30B 参数，SeamlessM4T 为 1B 参数，权重分别为 microsoft/Phi-4-multimodal-instruct 、 Qwen/Qwen3-Omni-30B-A3B-Instruct 与 facebook/hf-seamless-m4t-medium ，HuggingFace 版本分别为 4.48.2 、 5.0.0 与 4.48.2 ，语音大模型每步接收 1 秒语音块以与对照系统可比，提示词对 Phi4 采用简单句式而对 Qwen3-Omni 采用包含语种与学术语气的复杂指令。

### MCIF 长时评测下双语音大模型的延迟质量曲线与可运行对照

#### 评测协议与公平性前提

测试集为 MCIF 英语到德语与英语到意大利语，开发集为 ACL 60/60 英语到德语，推理框架为 SimulStream ，延迟以 OmniST-Eval 计算的 LongYAAL 与 LongLAAL 理想延迟衡量，质量以 BLEU 与 COMET 衡量并记录空段率，对照系统为应用于 SeamlessM4T 的 StreamAtt ，语音块统一为 1 秒，截断阈值语音大模型取 5 、 15 、 25 覆盖低中高延迟，对照系统取 4 、 8 、 12 ，仅有自动指标而无人工听测，计算敏感延迟因异构 GPU 环境而未报告。

#### 主结果表的延迟质量读法

下表为 MCIF 上的完整数值，包含两个语向三档延迟下的 BLEU 、 COMET 、 LongYAAL 、 LongLAAL 与空段率，可直接核对曲线峰值与异常延迟点，表后一段将提炼跨行趋势与代价。

| Model | f | BLEU↑ | COMET↑ | LongYAAL↓ | LongLAAL↓ | empty%↓ |
| --- | --- | --- | --- | --- | --- | --- |
| en-de |  |  |  |  |  |  |
|  | 4 | 21.95 | 0.6857 | 1682 | 1825 | 1.09 |
| SeamlessM4T | 8 | 23.77 | 0.7026 | 2265 | 2379 | 1.20 |
|  | 12 | 24.58 | 0.7124 | 3157 | 3292 | 0.98 |
|  | 5 | 15.45 | 0.7091 | 1338 | 7739 | 0.44 |
| Phi4Multimodal | 15 | 29.40 | 0.7602 | 2240 | 2334 | 0.33 |
|  | 25 | 30.88 | 0.7682 | 3044 | 3161 | 0.22 |
|  | 5 | 24.59 | 0.7392 | 725 | 896 | 9.25 |
| Qwen3-Omni | 15 | 26.49 | 0.7884 | 2744 | 3959 | 3.70 |
|  | 25 | 28.18 | 0.7911 | 3749 | 4889 | 0.44 |
| en-it |  |  |  |  |  |  |
|  | 4 | 33.37 | 0.7592 | 1631 | 1735 | 0.76 |
| SeamlessM4T | 8 | 34.58 | 0.7663 | 2238 | 2319 | 0.65 |
|  | 12 | 36.48 | 0.7725 | 3064 | 3209 | 0.65 |
|  | 5 | 29.73 | 0.7707 | 1327 | 2950 | 1.20 |
| Phi4Multimodal | 15 | 32.26 | 0.787 | 2174 | 4051 | 1.20 |
|  | 25 | 33.68 | 0.7985 | 3024 | 4891 | 0.11 |
|  | 5 | 34.78 | 0.801 | 72 | 998 | 3.81 |
| Qwen3-Omni | 15 | 37.26 | 0.8086 | 620 | 1926 | 3.70 |
|  | 25 | 38.14 | 0.8282 | 3806 | 5466 | 0.33 |

英语到德语上 Qwen3-Omni 的 COMET 从 0.7392 升至 0.7911 ，Phi4-Multimodal 从 0.7091 升至 0.7682 ，对照系统仅从 0.6857 升至 0.7124 ，英语到意大利语上三者分别达到 0.8282 、 0.7985 与 0.7725 ，均明显分层，Qwen3-Omni 平均高约 0.02 但低延迟档空段率高达 9.25% 与 3.81% 且 LongLAAL 远高于 LongYAAL ，例如 Phi4 在意大利语低延迟档 LongYAAL 为 1,327 而 LongLAAL 达 2,950 ，离线最优在同基准上为德语 0.78 与意大利语 0.81 ，流式高延迟档已接近该水平。

#### 延迟质量曲线的图像核对

下图为 MCIF 上的延迟质量曲线，左为英语到德语，右为英语到意大利语，横轴均为 LongYAAL (s) ，纵轴均为 COMET ，3 条曲线分别为 Phi4-Multimodal 、 Qwen3-Omni 与 SeamlessM4T ，建议先看纵向分层再看横向覆盖范围，然后对照后一段的画面描述。

[![原论文 Figure 3：Latency (LongYAAL↓) - Quality (COMET↑) curves on MCIF of DOA policy on Phi4-Multimodal and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05f3bba3c34e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/05f3bba3c34e/figure-3.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 3（出版显示裁切）。

*论文图 3：MCIF 长时延迟质量曲线：双语音大模型与对照系统在德语与意大利语上的分层（原论文 Figure 3）。*

左图横轴 0 到 4 ，纵轴 0.68 到 0.8 ，右图横轴 0 到 4 ，纵轴 0.76 到 0.84 ，品红方块的 Qwen3-Omni 始终居上，蓝色圆点的 Phi4-Multimodal 居中，绿色三角的对照系统居下，Qwen3-Omni 在德语上从约 0.7 s 的 0.74 升至 3.7 s 的 0.79 ，在意大利语上甚至在 0.07 s 附近即达 0.80 但该点 LongLAAL 高达 998 且空段率偏高，Phi4 在德语上从 1.3 s 的 0.71 升至 3.0 s 的 0.77 ，整体未出现交叉，证实双语音大模型在权衡上均优于对照系统，但绝对耗时因模型规模与环境差异需谨慎解读。

### 文本历史策略对比揭示标点保留在解码器模型中的稳定性优势

#### 参数选择的覆盖范围

参数选择仅在 Phi4-Multimodal 上进行，代理矩阵默认跨层跨头平均，截断阈值取 5 、 10 、 15 、 20 、 25 ，固定词数取 10 、 20 、 30 ，标点策略作为另一分支，开发集为 ACL 60/60 英语到德语，曲线横轴为 LongYAAL 纵轴为 COMET ，延迟跨度约 1.5 s 到 3.5 s 。

#### 开发集数值的整体读法

下表为开发集上的完整数值，覆盖 4 种历史策略乘五档阈值的 BLEU 、 COMET 、 LongYAAL 、 LongLAAL 与空段率，可核对标点策略的单调性与固定词数策略的异常点。

| Method | f | BLEU↑ | COMET↑ | LongYAAL↓ | LongLAAL↓ | empty%↓ |
| --- | --- | --- | --- | --- | --- | --- |
|  | 5 | 30.12 | 0.7317 | 1511 | 1599 | 0.43% |
|  | 10 | 32.23 | 0.7476 | 1976 | 2150 | 0.21% |
| punctuation | 15 | 32.80 | 0.7552 | 2389 | 2487 | 0.43% |
|  | 20 | 33.98 | 0.7593 | 2835 | 2947 | 0.43% |
|  | 25 | 34.70 | 0.7673 | 3219 | 3460 | 0.21% |
|  | 5 | 29.02 | 0.7193 | 1476 | 1560 | 0.00% |
|  | 10 | 31.29 | 0.7362 | 1957 | 2050 | 0.00% |
| fixed words (N = 10) | 15 | 32.95 | 0.7525 | 2374 | 2471 | 0.00% |
|  | 20 | 33.74 | 0.7537 | 2790 | 2891 | 0.00% |
|  | 25 | 33.97 | 0.755 | 3178 | 3305 | 0.43% |
|  | 5 | 29.37 | 0.7339 | 1476 | 1619 | 0.21% |
|  | 10 | 27.01 | 0.7274 | 1980 | 3825 | 0.21% |
| fixed words (N = 20) | 15 | 31.13 | 0.7519 | 2383 | 2927 | 0.00% |
|  | 20 | 30.30 | 0.7375 | 2748 | 3511 | 0.21% |
|  | 25 | 34.36 | 0.7708 | 3175 | 3317 | 0.43% |
|  | 5 | 16.74 | 0.7119 | 1516 | 7791 | 0.21% |
|  | 10 | 32.95 | 0.7487 | 1966 | 2049 | 0.43% |
| fixed words (N = 30) | 15 | 33.74 | 0.759 | 2379 | 2476 | 0.43% |
|  | 20 | 34.08 | 0.764 | 2797 | 2897 | 0.43% |
|  | 25 | 34.57 | 0.7691 | 3200 | 3312 | 0.21% |

标点策略的 COMET 从 0.7317 单调升至 0.7673 ，LongYAAL 从 1,511 升至 3,219 ，LongLAAL 与之接近，固定词数策略多处失稳，例如 N 为 20 在 f 为 10 时 LongYAAL 为 1,980 而 LongLAAL 高达 3,825 ，N 为 30 在 f 为 5 时 BLEU 仅 16.74 且 LongLAAL 高达 7,791 ，N 为 20 在 f 为 20 时 COMET 回落至 0.7375 ，该现象与编码器解码器上固定词数更优的结论相反，支持正文采用标点策略。

#### 延迟质量曲线的图像核对

下图为 4 条策略的延迟质量曲线，蓝色方块为标点策略，品红实线虚线点线分别为固定词数不同 N ，横轴为 LongYAAL (s) ，纵轴为 COMET ，建议先看蓝色线的单调性再看品红线的波动与交叉。

[![原论文 Figure 1：Latency (LongLAAL↓) - Quality (COMET↑) curves of Punctuation and Fixed Words methods applied to…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6b03cc6f2910/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6b03cc6f2910/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：开发集历史策略对比曲线：标点保留与三种固定词数在不同延迟下的稳定性差异（原论文 Figure 1）。*

横轴约 1.5 到 3.2 ，纵轴 0.71 到 0.77 ，蓝色标点线从 1.5 附近的 0.73 平滑升至 3.2 附近的 0.767 ，品红 N 为 10 线在高延迟段趋平于 0.755 ，N 为 20 线在中段明显下凹至 0.737 附近再跃升，N 为 30 线从 1.5 附近的 0.71 陡升后在 2.4 附近达 0.759 ，整体仅标点线保持稳定，固定词数在低延迟与中延迟各有一处例外，因而不能说任一固定词数全面占优。

### 层与头单选相对平均值的差异热图为何支持默认平均

单层与单头选择曾在编码器解码器上带来增益，本文在 Phi4-Multimodal 上复检该假设，比较对象为跨层跨头平均，其他条件固定，差异以 COMET 乘 100 与 LongYAAL 以 ms 显示，绿色表示改善红色表示退化，数值绝对值越大颜色越深。

下图为单层与单头相对平均值的差异热图，上为 32 层下为 24 头各有两行指标，建议先看红色集中区域再找绿色极小值，然后对照后一段的数值解释。

[![原论文 Figure 2：Layer- and Head-wise performance difference compared to the average.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/07c9d6065523/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/07c9d6065523/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：层与头单选相对平均值的差异热图：绿色改善红色退化揭示平均策略的稳健性（原论文 Figure 2）。*

上图 32 层中第 1 、 2 、 3 、 5 、 13 、 15 、 32 等多层出现深红，第 13 层 LongYAAL 增加 990 ，第 1 到第 3 层与第 5 层及第 32 层延迟退化均接近或超过 1 s ，COMET 退化最大达 18.7 与 30.4 ，仅第 21 层等个别层略有改善但无一层同时在质量与延迟上超越平均，下图 24 头中第 8 头 COMET 退化 3.0 ，第 3 头延迟变化达 -746 ，第 13 头与第 19 头 COMET 改善 0.5 但延迟变化不一，增益微小，因而跨层跨头平均成为最简且最优的默认选择。

### 结论成立的语言范围与延迟口径边界及复现核对清单

评测仅用英语源语音，主因是缺乏数分钟连续音频的翻译基准，开发集为 ACL 60/60 英语到德语，测试集为 MCIF 英语到德语与英语到意大利语，该设定虽贴近多数长时工作但未覆盖多语源与跨领域变异，目标语仅为德语与意大利语拉丁文字，论文明确提出表意文字与形态丰富语言的切分特性仍是开放问题，这是结论成立的语言边界。

论文未报告计算敏感延迟，执行环境为混合 GPU 环境，包括 NVIDIA A40 40 GB 与 NVIDIA L40S 48 GB 单卡运行，不同模型仓库版本及代码优化差异亦会影响实测耗时，Qwen3-Omni 与 Phi4-Multimodal 及 SeamlessM4T 的硬件需求差异显著，跨架构绝对耗时对比需谨慎，标准做法下仅比较理想延迟，计算开销分析超出本文范围，解读时不应把理想延迟直接等同于实际部署耗时。

复现需区分推理框架、延迟计算、提示词与超参四件事，论文给出流式推理框架与长时延迟计算工具名称，提示词按模型卡分别披露，增量语音块为 1 秒，每步最多生成 32 个词元，文本历史上限为 128 个词元，最大音频历史按模型分别设为 120 s 与 90 s，单卡推理下 2 小时测试集耗时因模型而异，论文脚注另列出代码链接与权重名称，部署前须自行核对版本与运行环境，原文未提供试听页。

若追求最高质量且能承担 30B 量级开销可考虑 Qwen3-Omni，其覆盖约 400 ms 到 3.8 s 宽延迟区但低延迟档空段率偏高，若追求延迟可控与轻量可考虑 Phi4-Multimodal，其截断阈值每增加 10 约增加 800 ms，默认采用标点历史与跨层跨头平均，截断阈值按低中高三档调节，部署时应重点对照低延迟档的漏空与长时延迟膨胀现象，优先在开发集上固定阈值后再转入测试集。

从执行过程看，代理跨注意力取自解码器自注意力中文本对音频块，即取后 T 行前 S 列并跨层跨头平均，每一生成词元取注意力最高音频位置为对齐，仅当对齐位置早于当前帧数减去截断阈值时才提交输出，文本历史采用标点策略保留最近强标点之后片段，音频历史仅保留与保留文本及新假设对齐的帧并丢弃已译片段，若长期未丢弃且超长则截断最老帧以维持内存有界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每次增量接收 1 秒语音并拼接到音频历史，最大音频历史 Phi4-Multimodal 与 SeamlessM4T 为 120 s 、 Qwen3-Omni 为 90 s ，每步最多生成 32 个词元，文本历史上限 128 个词元，截断阈值 Phi4 参数选择为 5 、 10 、 15 、 20 、 25 ，终测为 5 、 15 、 25 ，对照系统为 4 、 8 、 12 ，原文未披露采样率与帧移等底层信号参数
- **训练与评测数据**：开发集为 ACL 60/60 英语到德语，测试集为 MCIF 英语到德语与英语到意大利语，均为分钟级连续长语音，评测沿用 IWSLT 系列设定，本工作为免训练策略因而无模型训练阶段
- **算力与训练耗时**：混合使用 NVIDIA A40 40 GB 与 NVIDIA L40S 48 GB ，单卡推理，2 小时测试集单次运行 SeamlessM4T 约 1 小时到 2 小时，Phi4-Multimodal 约 4 小时到 5 小时，Qwen3-Omni 约 25 小时到 26 小时，原文未报告统一的计算敏感延迟
- **核心超参数与配置**：截断阈值 f 为主要延迟控制参数，文本历史对比固定词数 N 为 10 、 20 、 30 与标点策略，代理跨注意力默认跨层跨头平均，提示词按模型卡分别设置，最大新词元 32 ，文本历史 128 ，音频上限如上
- **推理速度与部署开销**：仅报告理想延迟 LongYAAL 与 LongLAAL ，未报告计算敏感延迟，Qwen3-Omni 覆盖约 400 ms 到 3.8 s ，Phi4-Multimodal 随 f 每增加 10 约增加 800 ms ，参数量分别为 5.6B 、 30B 与 1B ，显存与 RTF 原文未披露
- **开源产物与协议状态**：论文脚注列出代码链接并声明许可为 Apache 2.0 ，正文列出三个模型的权重名称与变换器版本，推理框架与延迟计算工具在正文给出名称，复现需自行核对版本与运行环境是否匹配原文设定
- **附录与补充材料要点**：附录 A 给出代理跨注意力示例，附录 B 给出模型版本、 HuggingFace 版本、分块与提示词细节，附录 C 给出开发集与终测对应的 BLEU 与 StreamLAAL 补充数值，局限部分说明仅英语源语音与拉丁文字目标语言及异构硬件问题

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.323`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.323/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.323.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.323`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：从解码器自注意力切片构造代理交叉注意力并跨层头平均，提交门限与长时双历史剪枝公式完整且全程冻结免训练。

- 核心优势：在MCIF长音频上Phi4与Qwen双模型英德英意相近延迟下COMET超越SeamlessM4T上StreamAtt基线并附直接历史消融。

- 主要短板：宣称低延迟流式却未报告计算感知延迟与RTF实测，仅用理想延迟口径且跨架构绝对耗时比较需谨慎。

- 主要短板：原文表2首组缺方法名且N=30标签无数据行，层头分析缺逐层数值且单位毫秒与秒轴换算未说明。

- 主要短板：评测限于英语源与德意拉丁目标，未覆盖多源语言与中日表意及土芬形态丰富语言，泛化边界明确受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
