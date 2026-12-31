---
title: "When CTC With Shallow N-Gram Fusion Outscores TDT: A Case Study in Vietnamese Speech Recognition"
date: 2026-12-30
draft: false
tags: [语音识别, 模型融合, 模型比较, 统计分析, 评测协议]
categories: [论文速递]
description: "论文用同一检查点比较共享编码器上的 CTC 与 TDT，发现经五元语言模型、束搜索和长度奖励调好的 CTC 浅层融合在越南语上超过贪心 TDT，但代价是英语退化、测试集调权、统计与对等融合检验不足。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45150"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "越南语识别中带浅层融合的 CTC 何时超过 TDT"
paper_digest_original_title: "When CTC With Shallow N-Gram Fusion Outscores TDT: A Case Study in Vietnamese Speech Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45150v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45150v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45150v1.pdf"
paper_digest_version_manifest_sha256: "cc386cb4df51c0e1961729cb483f67f3631c9964e914a6c693c38e93935c87d4"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文用同一检查点比较共享编码器上的 CTC 与 TDT，发现经五元语言模型、束搜索和长度奖励调好的 CTC 浅层融合在越南语上超过贪心 TDT，但代价是英语退化、测试集调权、统计与对等融合检验不足。"
paper_digest_reader_sections: [{"heading":"贪心解码选出的更优识别头为何会在融合语言模型后改变排序","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享 FastConformer 编码器如何分叉出 CTC 与 TDT 解码路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"融合打分、长度奖励与 TDT 空白决定的作用点","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先 LoRA 适配再全量微调：分词、数据与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同一检查点上融合 CTC 超过贪心 TDT 的主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长度奖励、TDT 空白限制与测试重叠的消融边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论只覆盖当前不等配置，部署还需补足哪些检验","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["OneByZero AI"],"name":"Anupam Purwar"},{"affiliations":["OneByZero Engineering"],"name":"Mohit Srivastava"},{"affiliations":["OneByZero AI"],"name":"Debrup Paul"},{"affiliations":["OneByZero Engineering"],"name":"Pranav Wadhwa"},{"affiliations":["OneByZero AI"],"name":"Alok Kumar"}]
paper_digest_abstract_sha256: "9c4ac7379ca08cd74cd8b627d7519d993d86a30fe4d0283fe16439dadb6589c0"
paper_digest_sidecars: {"citation.bib":{"sha256":"036c131efabd20a8ecd0f769122fa27d370bf2a4bfbf5811612934cc6e7a6aae","url":"/audio-research-portal/client/papers/2026-12-30/2612-45150/citation.bib"},"citation.json":{"sha256":"64992ea834914389b33d5786c1767d99eb62afd3f92ed795d7ccf692feabb853","url":"/audio-research-portal/client/papers/2026-12-30/2612-45150/citation.json"},"citation.ris":{"sha256":"77317897c9b12577e16e2135d58ad1c19fb038ca9ec4117916975ce395fe22a1","url":"/audio-research-portal/client/papers/2026-12-30/2612-45150/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4a48fd14c696aadb610315694640570eeb7e6a062faacba178c7d6d4ebfc17a4","url":"/audio-research-portal/client/papers/2026-12-30/2612-45150/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2264fdb440810925406aecb60f4a9df275a35025849df11e8a3f434ac31168e7"
paper_digest_api_reader_plan_sha256: "707e068e2dcca20c56eef253739d455aa3e464d78de1a8fbfaa3885ed852b5cc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cb0ee7fde31d8c4ddd2c1efc71bfe9288ca8733401160dfc97ca8d7c6229d53e"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fbff15171388c884e6d34ea1fe0cafb26948341ed113dbe471ccdeb8188d1bab"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8550773e42acc0b52e8ffb448eac8dda12d79ad38954e17f5884d069b007f1c8"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8dde49a3ff9a350b8d71ec5fde96ec7033257b80b70660123f20afbaa724a5cd"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 越南语识别中带浅层融合的 CTC 何时超过 TDT

> 英文题目：*[When CTC With Shallow N-Gram Fusion Outscores TDT: A Case Study in Vietnamese Speech Recognition](https://arxiv.org/abs/2612.45150v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 5.7/10 | 技术严谨 6.8/10 | 实验充分 5.8/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Anupam Purwar：OneByZero AI
- Mohit Srivastava：OneByZero Engineering
- Debrup Paul：OneByZero AI
- Pranav Wadhwa：OneByZero Engineering
- Alok Kumar：OneByZero AI

## 📌 核心摘要

**问题与瓶颈：** 研究面向越南语的自动语音识别（automatic speech recognition，ASR）：输入 16 kHz 音频并输出词元序列，以 WER（词错误率，↓）和 CER（字符错误率，↓）在共享文本正则化后评分。许多混合识别器在共享编码器上同时保留 TDT（令牌与时长转换器，token-and-duration transducer）和辅助 CTC（连接时序分类，connectionist temporal classification）头，并常按贪心结果选择 TDT。TDT 的预测网络以过去输出为条件，CTC 没有标签历史，因此外部语言模型（language model，LM）对两个头的增益可能不同。只看贪心结果会忽略融合后的排序变化，也会忽略单语 LM 在混合语言输入中的代价。

**核心思路与方法架构：** 模型从英语 Parakeet TDT-CTC 1.1B 出发，保留编码器，将 1,024 个英语 SentencePiece 词元扩展为 1,587 个，并把 TDT 预测网络、联合网络和 CTC 层重新随机初始化。训练分两阶段：第一阶段在编码器线性层上施加 LoRA（低秩适配，low-rank adaptation），并训练新头和编码器后 6 层；第二阶段合并适配器并全量更新 1.1B 参数；各解码路径在同一检查点、即第 17,349 步快照上比较。CTC 使用束宽 8 的束搜索，在 CTC 对数概率上叠加 α 倍的 5-gram LM 对数概率和 β 倍序列长度项来排序，其中 α 是 LM 权重、β 是长度奖励权重；主 LM 为 95,129 条越南语转写文本训练的无剪枝 5-gram，含 2.79M 词元且不含英语。TDT 路径采用贪心搜索，LM 只在 TDT 已决定发射非空词元后改选词元，不参与空白决策，不能直接增删词元，因此长度奖励在该路径没有作用入口。

**关键实验与核心代价：** 在 33,256 条越南语测试片段组成的完整测试集上、同一检查点下，贪心 CTC 的 WER 为 15.20%、CER 为 7.64%，均高于贪心 TDT 的 WER 12.45%、CER 6.84%。同一完整集上，加入主 5-gram LM 和长度奖励的 CTC 在束宽 8、α=0.5、β=2.5 时 WER 为 10.38%、CER 为 5.81%，分别低于贪心 TDT 的 12.45% 和 6.84%，其 WER 低 2.07 个百分点。在用于调参的 3,000 条越南语子集上，α=0.5、β=0.0 的融合 CTC 相比贪心 CTC 把 WER 从 15.44% 降至 12.08%，但 CER 从 7.75% 升至 7.83%；将 β 从 0.0 调至 2.5 后，同一子集上融合 CTC 的 WER 从 12.08% 降至 10.48%、CER 从 7.83% 降至 5.90%。同一 3,000 条子集上，贪心 TDT 的 WER 为 12.53%，TDT 贪心 LM 融合在 α=0.05 时最低为 12.46%，仅低 0.07 个百分点而论文认为该子集上的差异无法与零区分，α=0.50 时则升至 13.36%。在 5,220 条英语测试片段、同一检查点上，主越南语 LM 使束宽 8、α=0.5、β=1.0 的融合 CTC 相比贪心 CTC 把 WER 从 6.55% 推高到 16.15%、CER 从 3.27% 推高到 11.52%。

**适用边界与深读导览：** 两个头并未公平比较：CTC 使用束宽 8 并同时调 α、β，TDT 使用贪心搜索且只扫一个权重，论文也未测仅 CTC 束搜索而不加 LM，因此该排序不能推广为 CTC 头普遍优于 TDT，等束宽与空白感知融合仍待评测。报告 10.38% 的设置是在 3,000 条测试子集上选出的，论文称这可能偏乐观；虽然 11 组融合 CTC 设置中有 10 组在子集上 WER 低于贪心 TDT 的 12.53%，但仍需在验证集调参并在文本去重片段上复测。完整 33,256 条测试集中，忽略大小写和标点后有 1,296 条（3.9%）与主 LM 文本存在精确同句重叠；在假设这些重叠片段的词占比为 3.9% 且错误为零时，其余片段的推断 WER 为 10.80%，仍低于完整集贪心 TDT 的 12.45%，但剩余 31,960 条的实际 WER 尚未测量。无语言路由时，由 β=1.0 的越南语和英语 WER 计算出英语词占比超过约 14.7% 后融合 CTC 将不再优于贪心 TDT，这是计算值而非真实混合语音实测。内部 LM 扣除、替换、删除和插入错误计数、流式部署和电话通话场景仍未报告评测；后续值得重点核查等束宽空白感知融合下的头对比、验证集调参后的去重 WER，以及 CER 与删除、插入错误分解的关系。

## 🔗 开源与复现资源

- 第三方资源：<https://huggingface.co/nvidia/parakeet-tdt_ctc-1.1b> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 贪心解码选出的更优识别头为何会在融合语言模型后改变排序

混合式语音识别器常把词元与时长转换器（TDT）头作为主解码头，把连接主义时间分类（CTC）头当作辅助训练分支，两者共享一个编码器。贪心解码时 TDT 通常更准，部署时容易直接保留 TDT 而弃用 CTC。这个选择比较的是编码器与内建标签先验；加入外部语言模型（LM）后的排序属于另一层问题，需要单独检验。

两种头对语言先验的利用不同。TDT 的预测网络在解码每一步读取已经生成的过去词元，整条路径自带标签历史；CTC 的逐帧分类只依据当前声学状态与共享编码器表示完成输出。于是同一份外部语言模型对 CTC 补充了它原本缺少的先验，对 TDT 则可能与内部先验重复。若再叠加束搜索和长度奖励，三个因素会共同改变候选序列排序。

论文关心一套具体越南语适配系统中的排序：固定共享编码器和同一检查点，给 CTC 配小型越南语五元语言模型与长度奖励后，其结果与贪心 TDT 相差多少。输入是经切分的 16 kHz 语音片段，输出是词元序列再转为文本；评价指标是词错误率（WER）与字符错误率（CER），两者越低越好。

这一问法同时划定了结论范围。越南语专用 LM 的训练语料限于越南语，加入解码后会重新排序英语候选；CTC 调参使用束搜索和两个权重，TDT 使用贪心搜索和一个权重，排序结果因此绑定到当前系统配置。后面的实验给出同一检查点上的主比较，并检查测试子集调权、与 LM 训练文本的句子重叠、字符级退化和英语损失，把结论限定在这套系统内部。

### 共享 FastConformer 编码器如何分叉出 CTC 与 TDT 解码路径

#### 双头与词表重建

被适配的基座是 NVIDIA Parakeet TDT-CTC 1.1B，约 1,100,000,000 个参数。模型由一个 FastConformer 编码器同时驱动 TDT 头与 CTC 头。为从英语词表扩展到越南语，作者保留原 1,024 个英语 SentencePiece 词元编号，再追加 563 个越南语词元，共 1,587 个；TDT 的预测网络包含词元嵌入和长短时记忆（LSTM）网络，联合网络以及 CTC 层都从随机权重重建，只有编码器继承预训练权重。

#### 四路径如何共用编码器

4 条解码路径都从同一段共享编码器状态出发，区别在于选择 TDT 头还是 CTC 头，以及是否加入五元语言模型和长度奖励。

![原论文 Figure 1：The four decode paths and their Vietnamese test WER (%). †Measured on the 3,000-clip subset only.](/audio-research-portal/images/papers/2612.45150/figure-1-3042ccee94a61993.png)

*论文图 1：共享编码器同时通向带标签历史的 TDT 头与无标签历史的 CTC 头，并列出四条解码路径（原论文 Figure 1）。*

这一分叉把比较对象限定为同一编码器上的两条头路径：TDT 分支的“无增益” 脚注只适用于 3,000 个片段的子集；CTC 分支的融合结果同时包含束搜索、语言模型与长度奖励。共享编码器让两路看到相同声学表示，两路的搜索方式与可调权重数量则存在差异。

#### 一秒钟波形怎样变成两条头的候选

以一段 1 s、16 kHz 的输入作为说明维度的示意（该时长用于串起维度，属于教学化设定），原始波形含 16,000 个采样点，按单路输入记作 \(x\in\mathbb{R}^{16000}\)。共享编码器输出每帧的隐藏表示序列 \(H=[h_1,\ldots,h_T]\in\mathbb{R}^{T\times D}\)。原文披露的参数范围到上述结构为止；声道数、音频分帧长度与帧移、编码器下采样倍率、音频码率、\(T\) 及隐藏维度 \(D\) 的具体数值留待补充。

CTC 头对每一帧输出词表及空白类别的分数，贪心路径取每帧分数最大者，再合并连续重复符号并去掉空白，得到长度不固定的词元串。TDT 头先由预测网络根据过去词元给出状态，再与当前编码器帧一起送入联合网络，同时预测下一个词元和覆盖多少帧；因此它可以跳过若干帧，输出词元数由预测结果决定，与帧数无固定相等关系。联合网络输出维度、时长取值范围和预测网络隐藏维度同样留待披露。

外部五元模型只在解码阶段给候选词元序列追加对数概率分。CTC 分支在束搜索里把该分数、LM 权重与每个词元的长度奖励一起用于候选排序；TDT 分支先由自身分数决定当前帧发空白还是发词元，只有已经决定发词元时，LM 才参与选哪个词元。两条支路最终都输出词元编号，经共享词表还原为文本，再交给 jiwer 做词与字符对齐评分。

### 融合打分、长度奖励与 TDT 空白决定的作用点

#### CTC 束搜索如何排名候选

在 CTC 束搜索中，候选词元序列 \(W\) 的排序分数为 \(s(W)=\log P_{\mathrm{CTC}}(W\mid X)+\alpha\log P_{\mathrm{LM}}(W)+\beta\lvert W\rvert\)。这里 \(X\) 是声学输入，\(W\) 是词元序列，\(\lvert W\rvert\) 是其非负整数词元数，\(P_{\mathrm{CTC}}\) 与 \(P_{\mathrm{LM}}\) 分别是 CTC 路径和语言模型给出的序列概率，\(\alpha\) 与 \(\beta\) 是解码时设定的可调系数。LM 概率小于等于 1，其对数为负，所以只增大 \(\alpha\) 会惩罚较长序列；\(\beta\) 按词元补偿这种长度偏置。该分数只在解码排序阶段生效，编码器、各头与 LM 的参数保持固定。

#### TDT 的内在校准与空白限制

原文指出，若要让带标签历史的头也能公平接纳外部 LM，可在分数中减掉其内部先验：\(s_T(W)=\log P_{\mathrm{TDT}}(W\mid X)+\alpha\log P_{\mathrm{LM}}(W)-\gamma\log P_{\mathrm{ILM}}(W)+\beta\lvert W\rvert\)，其中 \(P_{\mathrm{ILM}}\) 是内部语言模型估计，\(\gamma\) 是修正权重。本文的 TDT 运行取 \(\gamma=0\) 且 \(\beta=0\)，并采用贪心搜索，作者称其为未校准融合。

TDT 解码分两步：先只凭模型自身分数决定当前帧发空白还是非空白；只有决定发词元后，外部 LM 乘 \(\alpha\) 的分数才进入“选哪个词元” 的比较。因此 LM 的作用范围限于替换当前候选词元；增加或删除词元涉及空白决定，超出这条路径。逐词元常数奖励在候选词元之间相同，对空白决定保持中性；要让长度奖励作用于 TDT 的发词元数量，需要让空白决定也参与搜索，本文实验范围止步于贪心融合。

#### 语言模型与错误率口径

所有语言模型都是基于 KenLM 的未剪枝五元模型，词表与声学模型的 1,587 个词元一致。主 LM 用 95,129 份越南语训练转写构建，含 2,790,000 个词元，二进制文件 40 MiB，训练语料只覆盖越南语，英语词汇落在其范围之外；这些转写也用于监督声学模型，因此主 LM 的文本来源限定在系统已见转写内，新增语料的文本留在该 LM 之外。原文称五元上下文大约覆盖两个越南语词。

WER 与 CER 使用 jiwer 在同一个文本归一化器之后计算，变音符号保留，二者均越低越好。评测脚本保存的是按样本合并的总分：先累计全部片段的编辑错误总数，再除以全部参考词数或字符数；逐片段错误率再取宏平均属于另一套口径。一个声调符号写错只影响一个字符，而漏掉一个词会影响该词的全部字符，所以词级指标与字符级指标可能给出不同方向。

### 先 LoRA 适配再全量微调：分词、数据与冻结边界

#### 数据清单与切分边界

第二阶段共使用 581.6 小时语音与 327,734 个片段，包含越南语多来源语料和 People’s Speech 英语，训练与测试清单都只收录有标注片段。数据按音频路径的带种子哈希划分为 85/5/10，同一音频文件只落入一个集合；切分以音频路径为准，句子层面允许在集合间重合。清单字段只到音频路径，说话人身份与起止轮次留待额外标注，按说话人的阻断统计需要这些标签。测试侧另有 33,256 个越南语片段与 5,220 个英语片段；调参用的 3,000 个片段从越南语联合测试集中按随机种子 42 抽取，占 4.32 小时。

第二阶段训练片段的来源构成如下表，第一列区分语言，第二列列出语料来源，第三列给出片段数。

| Language | Source | Clips |
| --- | --- | --- |
| Vietnamese | Added: InfoRe-2, LSVSC, VietMed, Common Voice | 187,816 |
|  | VLSP/VinAI | 47,082 |
|  | FOSD | 22,080 |
|  | InfoRe-1 | 12,682 |
|  | VIVOS | 9,910 |
|  | FLEURS | 2,520 |
|  | VAIS1000 | 855 |
| English | People’s Speech | 44,789 |

表内各行合计为 327,734 个片段：越南语各来源合计 282,945 个，英语 People’s Speech 为 44,789 个；其中新增组 InfoRe-2、LSVSC、VietMed 与 Common Voice 共 187,816 个。说话人与方言覆盖需另作标注；本清单支持的统计限于上述来源与片段数。

#### 两阶段参数更新与梯度范围

训练在 NeMo 工具包中分两阶段运行。第一阶段从预训练编码器和随机新头出发，对每个编码器块中的查询、键、值、输出四个线性层以及四个前馈层加低秩适配（LoRA），共覆盖 336 层。LoRA 秩为 32、缩放为 32、丢弃率为 0.05，适配矩阵从零开始，所以编码器起初与基座完全一致。该阶段训练适配器、TDT 解码头与 CTC 头，使用 318 小时数据，全局批大小 40、占用 5 张 GPU，共 28,000 步；学习率起初为 0.0003，10,500 步后改为 0.00005，并在 10,500 步后释放编码器顶部 6 层参与训练。

第二阶段把适配器合并回编码器并训练全部 1,100,000,000 个参数，数据扩大到 581.6 小时与 327,734 个片段，全局批大小 64、占用 4 张 GPU，共 20,484 步、4 轮。学习率为 0.00003，经余弦退火到 0.000001，预热 500 步；优化器采用 AdamW，权重衰减 0.001，一阶与二阶动量系数分别为 0.9 和 0.98，梯度裁剪阈值为 1.0，CTC 损失权重为 0.3。原文列出的损失权重为 CTC 0.3，另一项序列损失的具体权重留待披露。

所有解码结果来自第 17,349 步的同一个检查点，占 20,484 步中的约 3.4 轮，当时训练仍在继续。由于新词表重建了两头，头的内部先验只来自这套训练转写；外部 LM 在解码阶段以固定参数参与打分，训练阶段的梯度更新只作用于声学模型。训练阶段通过梯度反向传播更新参数；推理阶段从声学输入前向生成文本，外部 LM 全程保持固定参数。

### 同一检查点上融合 CTC 超过贪心 TDT 的主结果

#### 同一检查点与共同评分口径

主比较固定同一编码器和同一检查点，越南语使用全部 33,256 个片段，英语使用 5,220 个片段；贪心路径按单步取最高分，两个融合 CTC 行都采用束宽 8。WER 与 CER 为按样本合并的百分比，越低越好；调参网格使用了越南语测试集的 3,000 片段子集，所以主设置带有测试集调权成分，且 CTC 使用束搜索与两个权重，TDT 融合使用贪心与一个权重，二者在搜索方式和权重数量上存在差异。

下表保留原主结果的越南语两列：第一列合并给出解码设置与越南语 WER，第二列是 CER。

| Vietnamese Head and decoding WER | Vietnamese CER |
| --- | --- |
| TDT greedy 12.45 | 6.84 |
| CTC greedy 15.20 | 7.64 |
| CTC + LM, α = 0.5, β = 1.0 10.80 | 6.51 |
| CTC + LM, α = 0.5, β = 2.5 10.38 | 5.81 |

越南语上，贪心 TDT 的 WER 为 12.45%，贪心 CTC 为 15.20%，前者先领先 2.75 个百分点。加入 LM 与长度奖励后，CTC 在 \(\beta=1.0\) 时为 10.80%，在 \(\beta=2.5\) 时为 10.38%；相对贪心 CTC 的降幅为 \((15.20-10.38)/15.20=31.7\%\)，相对贪心 TDT 的差为 2.07 个百分点、约 16.6%。对应的 CER 从贪心 TDT 的 6.84% 降到融合 CTC 的 5.81%，而贪心 CTC 为 7.64%。融合 CTC 同时改变了搜索宽度、LM 分数与长度奖励；不带 LM 的 CTC 束搜索留待补测，当前收益由三项改动共同构成，单因素拆分需要该补充实验。

同一原表的英语观测列如下，保留有观测的设置；\(\beta=2.5\) 的英语行留待补测。

| Vietnamese Head and decoding WER | English WER | English CER |
| --- | --- | --- |
| TDT greedy 12.45 | 6.57 | 3.37 |
| CTC greedy 15.20 | 6.55 | 3.27 |
| CTC + LM, α = 0.5, β = 1.0 10.80 | 16.15 | 11.52 |

英语上，贪心 CTC 的 WER 为 6.55%，与贪心 TDT 的 6.57% 接近；同一 CTC 加越南语 LM、\(\alpha=0.5\)、\(\beta=1.0\) 后升到 16.15%，CER 从 3.27% 升到 11.52%。这个变化度量的是越南语专用 LM 对英语序列给出的先验错配，原文将其视为预期代价；判断 CTC 加 LM 的一般效果需要另设通用证据。英语在 \(\beta=2.5\) 下的结果以及使用含英语 LM 的结果均留待补测。

原文保存的是合并总分，配对自助区间需要逐片段分数，当前只给出粗最坏情况：假设每个片段有 17.6 个词且词间独立，两系统差异的标准误在全集约 0.06 个百分点、子集约 0.20 个百分点；若同一片段所有词同错同对，方差放大约 17.6 倍，95% 半宽分别约 0.5 与 1.6 个百分点。主差 2.07 约是全集半宽的 4 倍，共享说话人需再把方差放大约 18 倍才可能掩盖它；配对可缩小误差而共享说话人会扩大误差，两者都需相应的原始信息才能核实，清单字段中的说话人标签留待补充。

#### 单语种模型的混合流量代价

若按参考词数计英语占比 \(p\)，并假设每条话语只含一种语言，无语言路由时，融合 CTC 只有在 \(p<p^{*}=G_V/(G_V+L_E)\) 时优于贪心 TDT；\(p=p^{*}\) 时两者期望 WER 相等，\(p>p^{*}\) 时贪心 TDT 的单一路径更稳。在 \(\beta=1.0\) 的已测点上，越南语收益 \(G_V=12.45-10.80=1.65\) 个百分点，英语损失 \(L_E=16.15-6.57=9.58\) 个百分点，故 \(p^{*}=1.65/(1.65+9.58)=14.7\%\)。下图把 3 种策略随英语词占比的变化画成计算曲线。

![原论文 Figure 3：Expected WER by language mix, computed from Table III at β = 1.0.](/audio-research-portal/images/papers/2612.45150/figure-2-6505f0e1d953e962.png)

*论文图 2：按英语词占比外推的期望词错误率：整体融合 CTC、整体贪心 TDT 与理想语言路由（原论文 Figure 3）。*

橙色实线是整体使用融合 CTC，随英语占比上升；蓝色虚线是整体使用贪心 TDT，随英语占比上升而下降；黑灰色点线是理想路由，即越南语走融合 CTC、英语走贪心 TDT。橙线与蓝虚线在英语占比 14.7% 附近相交，交点期望 WER 约 11.6%；在英语占比 15% 附近，理想路由约 10.2%。这些曲线按词数占比与汇总错误率外推计算，适用范围限于每条话语只含一种语言的情形，混合语料实测留待后续。若把 \(\beta=2.5\) 的越南语收益 2.07 代入并假设英语损失仍为 9.58，阈值会升至 17.8%，该英语损失留待测量。

### 长度奖励、TDT 空白限制与测试重叠的消融边界

#### 长度奖励与两个权重的配合

以下网格都在 3,000 个片段的测试子集上运行，CTC 使用束宽 8，TDT 使用贪心；该子集贪心 CTC 为 15.44% WER、7.75% CER，贪心 TDT 为 12.53% WER、6.95% CER。该子集取自全集，差值用于隔离调参行为，其独立性弱于单独抽样。

固定 \(\alpha=0.5\) 时，把 \(\beta\) 从 0 提高到 2.5 使 WER 从 12.08% 降到 10.48%，即 1.60 个百分点，CER 从 7.83% 降到 5.90%；\(\beta=3.0\) 时 WER 回升 0.10 个百分点至 10.58%，说明奖励过大开始伤及词级精度。\(\beta=0\) 时两个指标方向相反：WER 12.08% 低于贪心 CTC 的 15.44%，CER 7.83% 却略高于贪心 CTC 的 7.75%；到 \(\alpha=0.8\)、\(\beta=0\) 时 WER 仍为 14.69%，低于贪心 CTC，但 CER 已升到 11.01%。权重还彼此耦合：\(\beta=0\) 时把 \(\alpha\) 从 0.3 调到 0.5，WER 从 11.71% 变差到 12.08%；\(\beta=1.0\) 时同一调整把 WER 从 11.10% 改善到 10.91%。\(\alpha=0.5\) 附近有四个设置落在 10.48% 到 10.58% 之间，子集分辨率尚难区分。

#### TDT 贪心融合可用的空间

同一子集上，TDT 头随 LM 权重的 WER 依次为 12.53%、12.46%、12.47%、12.49%、12.61% 与 13.36%，对应 \(\alpha=0,0.05,0.10,0.20,0.30,0.50\)；最低点 12.46% 比贪心低 0.07 个百分点，差异幅度落在子集分辨率内，与零差异尚难分开，\(\alpha=0.50\) 时 CER 也从 6.95% 升到 7.40%。在双方都取 \(\beta=0\) 且 \(\alpha=0.3\) 时，CTC 相对其贪心结果改善 3.73 个百分点（15.44% 到 11.71%），TDT 则变差 0.08 个百分点（12.53% 到 12.61%）。CTC 使用束宽 8，TDT 仍用贪心，且 TDT 路径的 LM 参与词元替换，发词元数量由空白决定控制；因此这组证据的结论限于未校准的贪心 TDT 融合，转换器头能否利用 LM 取决于后续空白感知束搜索实验。

#### 字符指标为何能暴露词指标掩盖的退化

作者计算 CER 除以 WER 的比值作为错误轮廓线索。CTC 贪心为 0.50，\(\alpha=0.5\)、\(\beta=0\) 时为 0.65，\(\alpha=0.8\)、\(\beta=0\) 时为 0.75，加入 \(\beta=2.5\) 后回落至 0.56；TDT 在各 LM 权重下约为 0.55，即使 WER 变差也基本不变；英语 CTC 从 0.50 升到 0.71。论文解释，CTC 束搜索在强 LM 下可能丢弃词元，而贪心 TDT 只能替换词元，这与平坦的 TDT 比值相符，但这是间接证据。比值也有盲点：若 LM 只修好轻微错误，比值同样会上升；日志只保留汇总指标，替换、删除、插入的直接计数留待专门统计。\(\alpha=0.8\) 时 CER 比贪心 CTC 高 3.26 个百分点，是字符退化的较强信号，确认删除机制仍需直接计数。

#### 调参依赖与句子重叠的边界

11 个融合 CTC 设置中，10 个在子集上的 WER 低于贪心 TDT 的 12.53%，9 个 CER 低于 6.95%；唯一 WER 失败的是 \(\alpha=0.8\)、\(\beta=0\)。仅凭网格内温和设置任选其一，排序大概率保持，只有收益幅度变化；在四个设置（两个贪心头与融合 CTC 的两个 \(\beta\)）同时于子集和全集运行时，子集 WER 高 0.08 到 0.24 个百分点而顺序不变，说明子集有代表性但独立性有限。

忽略大小写和标点后，1,296 个测试片段（33,256 个中的 3.9%）含有一句也出现在 LM 文本中的句子，全部来自较早语料；各语料比例为 FOSD 24.8%、VIVOS 24.2%、FLEURS 81.9%，新增测试来源的 22,189 个片段重合数为零。其余 31,960 个文本不重叠片段上的 WER 留待直接测量，当前通过设界评估：若融合 CTC 在重合片段上零错误且这些片段长度平均，令词数占比 \(f=3.9\%\)，则其余片段 WER 为 \(E_{\mathrm{rest}}=10.38\%/(1-0.039)=10.80\%\)，仍低于全集贪心 TDT 的 12.45%。要让全部 2.07 个百分点的差距都来自重合片段，贪心 TDT 在这些片段上的 WER 须约 53%；若这些片段长度为平均的 2 倍，也须约 28%。统计范围只覆盖精确匹配，近似匹配留待扩展；精确重叠解释排序的可能性很低，但可能贡献部分收益。

### 结论只覆盖当前不等配置，部署还需补足哪些检验

当前证据支持的是一个有条件的系统排序：在这套越南语适配、这一个检查点和当前配置差异下，带束搜索与调好 \(\alpha,\beta\) 的 CTC 浅层融合可以超过贪心 TDT。它证明的范围限于该系统；CTC 头在一般意义上是否优于 TDT，以及两种头在相同束搜索、相同空白感知融合与相同先验校准下的排序，仍待直接实验。两头还都因新词表随机重建，这一因素也留待分离。

#### 头间差异仍是待分离的机制问题

原文列出 3 种尚未分开的解释。其一，TDT 的预测网络已经建模标签历史，外部五元模型重复同一先验，密度比或内部语言模型减法中的 \(\gamma\) 项可能缓解重复计数；CTC 头仅依据声学状态，外部先验对它更新。其二，主 LM 的文本只是声学训练转写的子集，TDT 的预测网络与 LM 在训练文本上重合度高，新增信息有限；CTC 头依赖外部文本记忆。其三，TDT 的贪心解码中，LM 参与范围限于已有词元的替换，空白决定先以自身分数作出，找回漏词需要空白感知束搜索。现有数据尚难区分三者；原文引用其他工作中的增益幅度只作规模参照，本系统的直接测量仍需补充。

#### 部署范围与统计边界

离线批处理中，完整越南语测试集在 1 张 H200 GPU 上对贪心 CTC 与融合束搜索各约需 23 分钟，束宽从 8 提到 16 只改善 0.15 个百分点却约使解码时间翻倍。实时语音代理还需首字延迟、实时率、前瞻窗口、缓存与显存数据，原文均留待测量；真实系统还会有语音活动检测分段误差、背景噪声与电话带宽，而测试片段已经切好。越南语测试来自母语者，电话音频留待覆盖；一句中混合越南语和英语的评测留待扩展，语码转换仅检查 21 个片段并列举拼写样例，样本规模限于探索性观察。

统计上是一次训练与一个检查点，配对自助区间留待后续；清单中的说话人身份与起止轮次留待补充，按说话人分块需要这些标签。测试集调权使主点误差率可能偏乐观，精确句子重叠目前给出上界，31,960 个文本不重叠片段仍待直接复测。CTC 网格覆盖的是部分因子组合，不带 LM 的束搜索留待补测；英语的 \(\beta=2.5\) 与含英语 LM 设置留待补测，真实混合音频也留待。附录中的路由器误差上限同样是计算值：在判别错误与话语难度无关的假设下，只有判别错误词占比 \(e<e^{*}\) 时路由才优于贪心 TDT，\(e=e^{*}\) 时打平；英语占比 30% 时上限约 28.7%，真实语言判别器测试留待后续。

#### 复现状态与既有后续协议

论文引用的 NVIDIA Parakeet TDT-CTC 1.1B 基座模型页面是第三方资源且可访问；论文披露的资源范围限于该基座页面，作者是否公开本项目微调代码、适配后的检查点、主五元语言模型文件、逐片段解码结果或评测脚本留待确认，完整系统是否可直接运行取决于这些后续资源。

为防止后续复现再落入不同配置，附录固定了计划：在最终检查点上运行所有路径并保存每个片段的输出；在验证集 3,000 个片段上用束宽 8 为两个头调参；CTC 网格取 \(\alpha\) 0.2 到 0.8、步长 0.1，\(\beta\) 0 到 3.5、步长 0.5，并加入一次 \(\alpha=\beta=0\) 以隔离束搜索；TDT 在同样权重上用能作用于空白决定的融合束搜索，先取 \(\gamma=0\)，再试 0.1、0.2、0.3；随后在 31,960 个文本不重叠片段上报告 WER，并对贪心 CTC 及 \(\alpha=0.5\) 配 \(\beta=0\) 与 \(\beta=2.5\) 统计替换、删除、插入，用 10,000 次配对自助法给区间。只有融合 CTC 在该子集上仍低于贪心 TDT 且 95% 区间不含零时，题名中的排序才成立；删除错误的说法则要满足从贪心到 \(\beta=0\) 上升、再到 \(\beta=2.5\) 回落。

工程选择上，离线且主要处理越南语的系统可在验证集复测后考虑融合 CTC，并承担束搜索耗时与英语退化；英语占比值得关注时，可保留贪心 TDT 单路或加入先做语言判断的路由，把越南语主结果作为一项条件性依据，再决定 TDT 头的去留。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入采样率为 16 kHz；原文未披露声道数、音频分帧长度与帧移、编码器下采样倍率、码率、前瞻窗口、RTF 或显存。主结果使用离线批处理与束宽 8，未报告流式延迟。
- **训练与评测数据**：第二阶段训练 581.6 小时、327,734 个片段，越南语来源含 VLSP/VinAI、FOSD、InfoRe、VIVOS、FLEURS、VAIS1000、Common Voice、LSVSC、VietMed，英语为 People’s Speech；无伪标签。按音频路径的带种子哈希分为 85/5/10，训练与测试无同一音频，但未按句子或说话人隔离。评测 33,256 个越南语片段与 5,220 个英语片段。
- **算力与训练耗时**：第一阶段使用 5 张 GPU，第二阶段使用 4 张 GPU，型号未披露；训练步数分别为 28,000 与 20,484，未给总耗时。推理在一张 H200 GPU 上运行，完整越南语测试集约 23 分钟；未披露 RTF、时延或显存。
- **核心超参数与配置**：新词表 1,587 个 SentencePiece 词元；LoRA 秩 32、缩放 32、丢弃率 0.05，第一阶段学习率 0.0003，10,500 步后为 0.00005；第二阶段全部参数更新，学习率 0.00003 经余弦退火至 0.000001，预热 500 步；采用 AdamW，权重衰减 0.001，动量系数 0.9 与 0.98，梯度裁剪 1.0，CTC 损失权重 0.3；全局批大小 40 与 64；主融合 α 为 0.5、β 为 2.5，束宽 8。
- **推理速度与部署开销**：完整越南语测试集束宽 8 的融合 CTC 与贪心 CTC 在 1 张 H200 GPU 上各约需 23 分钟；CTC 束宽从 8 提到 16 只改善 0.15 个百分点，耗时约翻倍。未报告单条时延、吞吐、RTF 或显存。
- **开源产物与协议状态**：论文引用的 NVIDIA Parakeet TDT-CTC 1.1B 基座模型属于第三方资源且页面可访问；论文没有说明作者是否公开本项目微调代码、适配后的检查点、主五元语言模型二进制文件、逐片段解码结果、评测脚本或演示，不能据此判定完整系统已开源或可直接运行。
- **附录与补充材料要点**：可见附录给出 LoRA 阶段验证曲线、训练来源、未登录词比例、多个语言模型对比、路由误差上限、21 个语码转换例子与缺失测试协议。协议要求在文本不重叠的 31,960 个片段上复测，用验证集为两头以束宽 8 调参，加入 α 与 β 均为 0 的单独运行隔离束搜索，对 TDT 试能作用于空白决定的融合及内部语言模型修正权重 0、0.1、0.2、0.3，统计替换、删除、插入并用 10,000 次配对自助法给区间。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.45150v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一检查点、33,256 条越南语片段上，融合 CTC 在 α=0.5、β=2.5 时 WER 10.38%、CER 5.81%，低于贪心 TDT 的 12.45% 与 6.84%；但英语 β=2.5 未测，不能据此宣称全面领先。

- 核心优势：在 3,000 条子集的 11 个融合 CTC 设置中，10 个设置的 WER 低于贪心 TDT 的 12.53%，但 CER 仅 9 个胜出且 β=0 存在反例，说明主排序并非完全依赖单一网格点。

- 核心优势：论文给出精确同句重叠上界和语言混合阈值推导，并明确它们是条件计算而非真实混合流量或路由器实测。

- 主要短板：两个头未等预算比较：CTC 使用束宽 8 并调 α、β，TDT 为贪心且只调 α、LM 不能影响空白决策，未测纯 CTC 束搜索及等束宽空白感知 TDT 融合，无法支持 CTC 头普遍更优的结论。

- 主要短板：主设置由属于测试集的 3,000 条子集选出，且 1,296 条片段与 LM 文本存在精确同句重叠；31,960 条去重片段实际 WER 尚未测量，统计又仅基于一次训练和一个中间快照、无配对自助法。

- 主要短板：约 14.7% 英语占比阈值、路由容错率及删除增多解释均由已测 WER 或 CER/WER 比值推导，缺少真实混合音频、真实语言路由器和替换/删除/插入计数直接证据。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
