---
title: "Typhoon ASR Edge: A 33M-Parameter Thai Speech Recognition Model with Decode-Time Keyword Boosting"
date: 2026-12-01
draft: false
tags: [语音识别, 工具增强与约束解码, Conformer, 流式处理]
categories: [论文速递]
description: "针对泰语无空格与多拼写下小模型难兼顾通用准确率与领域实体的问题，33M 双头 FastConformer 以 CTC 后验搜索验证替换实现解码时关键词增强，在 thai-contextasr-bench 上将实体召回由 32.7% 提至 87.8% 并在 500 干扰下保持 80.2%，代价是会议近场仍落后大模型且阈值需域内重校准与远场未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39339"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "33M 参数泰语识别如何用解码时关键词增强兼顾通用准确率与实体召回"
paper_digest_original_title: "Typhoon ASR Edge: A 33M-Parameter Thai Speech Recognition Model with Decode-Time Keyword Boosting"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39339v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39339v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39339v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.conformer","label":"Conformer"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对泰语无空格与多拼写下小模型难兼顾通用准确率与领域实体的问题，33M 双头 FastConformer 以 CTC 后验搜索验证替换实现解码时关键词增强，在 thai-contextasr-bench 上将实体召回由 32.7% 提至 87.8% 并在 500 干扰下保持 80.2%，代价是会议近场仍落后大模型且阈值需域内重校准与远场未验证。"
paper_digest_reader_sections: [{"heading":"泰语无空格书写与命名实体为何让小模型难兼顾通用与领域准确率","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"33M 双头 FastConformer 与解码时关键词增强的完整流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"在 CTC 后验上搜索、双头验证与字符对齐替换如何改写转写","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据清洗、双模式流式训练与 Rust 推理引擎的部署路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"通用转写接近大模型与关键词召回大幅提升的成立前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"阈值迁移、远场缺失与复现核对边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Typhoon, SCB DataX"],"name":"Warit Sirichotedumrong"},{"affiliations":["Typhoon, SCB DataX"],"name":"Adisai Na-Thalang"},{"affiliations":["Typhoon, SCB DataX"],"name":"Shah Faisal Wani"},{"affiliations":["Typhoon, SCB DataX"],"name":"Tanawin Samutsin"},{"affiliations":["Typhoon, SCB DataX"],"name":"Sittipong Sripaisarnmongkol"}]
paper_digest_abstract_sha256: "d4e3da35e35a3da4754b71572fddfefd3414fca8229499e7181aa17aa51d54d6"
paper_digest_sidecars: {"citation.bib":{"sha256":"02eba69193d4a6689f719c80756ce65009f397773c0f8a5e10f87f7ad642d06a","url":"/audio-research-portal/client/papers/2026-12-01/2611-39339/citation.bib"},"citation.json":{"sha256":"a721c5cd4299f86025d87591d247471550d0ffc3667c7107d38d6e9a36add703","url":"/audio-research-portal/client/papers/2026-12-01/2611-39339/citation.json"},"citation.ris":{"sha256":"f95401ad1ef88b4713f8892086b35f166cf7907bae66e0993523d53aae83adaf","url":"/audio-research-portal/client/papers/2026-12-01/2611-39339/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"674de45ebaf2695ac7030d0e2ef261e9bbb1b5c60af0ad0a42ede8ec2a733311","url":"/audio-research-portal/client/papers/2026-12-01/2611-39339/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fef1da34032d35a7f674a5c2774c31923910c70a7efc77d6c1e7bcb1bc413dc6"
paper_digest_api_reader_plan_sha256: "91e728f5f94634fd90db623e5587c9649b9d575647461b704d4ef5bce370bf3b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b9acde378ae675260b0cd15b4cff1738343485761b7e956b5e1a7d85349e9014"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1e644e008ddbf048238b06f2b8d729d1caa8f5395a1c8181d853dc05a9602f50"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a0fd63f96908571bb8a46d76333c186d7dd934170cc7d4d938f057b192394108"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c4343f9ac62153f889916756db371efdd02da6d4363d019d07843d3be89ac7f4"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 33M 参数泰语识别如何用解码时关键词增强兼顾通用准确率与实体召回

> 英文题目：*[Typhoon ASR Edge: A 33M-Parameter Thai Speech Recognition Model with Decode-Time Keyword Boosting](https://arxiv.org/abs/2611.39339v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[Conformer](/audio-research-portal/papers/?concept=method.conformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.1/10 | 实验充分 6.0/10 | 清晰度 6.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Warit Sirichotedumrong：Typhoon, SCB DataX
- Adisai Na-Thalang：Typhoon, SCB DataX
- Shah Faisal Wani：Typhoon, SCB DataX
- Tanawin Samutsin：Typhoon, SCB DataX
- Sittipong Sripaisarnmongkol：Typhoon, SCB DataX

## 📌 核心摘要

**问题与瓶颈：** 面向泰语语音识别，输入为连续语音，输出为无词间空格的泰语文本，且外来词在泰文与拉丁文之间存在多种可接受拼写。现有高精度离线与流式模型多为 1.5B 参数 Whisper 微调或 0.6B 参数换能器与大语言模型方案，需 GPU 才能实时或高并发运行。更关键的是，波束搜索会剪除低概率词序列，使人名、产品名与生僻词被改写为常见词，而仅凭声学无法推断应取哪种拼写。已有浅融合与基于 CTC 的词发现假设以空格分词，未在无切分泰文上验证，大语言模型提示偏置在数百干扰词下易退化，而换能器单解码器的流式大模型仍过大而无法部署于高并发 CPU。

**核心思路与方法架构：** 本文保留 FastConformer 编码器并联换能器头与辅助 CTC 头，以同一次编码的 CTC 后验做解码时关键词增强与重写。单条语音先经 16 层编码器得到每 80 ms 一帧的表示，并行送入换能器头与 CTC 头，换能器经 8 束搜索加 CTC 重打分得到基线文本，CTC 输出对数后验矩阵 \(L \in \mathbb{R}^{T \times 2049}\)，其中 \(T\) 为帧数。搜索把关键词切分为 BPE 片段并在后验上滑动，输出帧跨度、平均每字得分与最低单片段得分以剔除部分匹配。验证把候选代入基线文本并比较原文与改写文本在双头下的序列对数概率差，结合音形相似、语种指示与跨度竞争共 55 维特征，以梯度提升决策树按 Edge 泰语 0.6 与拉丁语 0.3 阈值接受，流式拉丁语阈值为 0.2，再经贪心 CTC 串到基线文本的字符对齐与至多 3 字边界吸附后写入所列拼写。离线版与流式版为两个 33M 参数检查点，其中流式检查点以双模式训练同时支持全上下文、[130, 12] 对应 0.96 s 前视与 [70, 6] 对应 0.48 s 前视，Rust 引擎复用同次编码后验完成增强，验证器与阈值在内部银行领域基准上拟合而未在 thai-contextasr-bench 上调参。

**关键实验与核心代价：** 在 gigaspeech2-typhoon 与 TVSpeech 通用集上，Typhoon ASR Edge 以 33M 参数取得字符错误率 (character error rate, CER) 6.63% 与 7.38%，接近 115M 参数 Typhoon ASR Real-time 的 5.50% 与 7.23%，并低于 0.5B 参数 Rumble-2-Flash 的 7.29% 与 9.75%，而同列最低值来自 1.55B 参数 Typhoon Whisper Large V3 的 4.51% 与 4.74%。在 thai-contextasr-bench 的 bias@50 条件下，增强将实体召回从 32.7% 变为 87.8%，归一化 CER 从 6.65% 变为 4.85%，每干扰词误报 0.03%，论文报告 CER 降低 1.80 个百分点，召回与 Gemini 3.5 Transcribe 加自定义词表的 90.6% 相差 2.8 个百分点但 CER 高于后者的 2.76%。在 bias@500 条件下，本文召回 80.2% 且误报 0.01%，而零样本提示模型显著退化，Rumble-2-Flash 出现 26.8% 语句重复循环，Nemotron-3.5-Transcribe 误报达 19.4%。流式 0.96 s 前视在 TVSpeech 取得 8.72%，为所比流式中最低，且与离线差距在 1.4 个百分点以内。Rust 引擎在 FP32 下与 NeMo 逐字完全一致，BF16 下一致率为 99.3% 与 92.8%，补丁解码进一步将微观 CER 降至 6.29% 与 8.08%，8 线程单请求时延 6.5 ms，服务端达 17019 请求每分钟，流式容量达 651 音频秒每壁钟秒。代价是未做三阶段与特征消融，验证器训练仅含 496 个正例且需域内重调阈值，本文无人工主观平均意见分 (mean opinion score, MOS) 听测，仅以 CER 与召回等自动指标评价。

**适用边界与深读导览：** 结论成立于近场麦克风泰语、提供关键词表且阈值经域内校准、x86-64 CPU 配合 Intel AMX 实测的条件下，未覆盖远场混响与 3 m 及 10 m 蓝牙麦克风、语码切换与方言等场景，流式加增强仅在句尾或端点段应用而不改写已输出，Apple Silicon 与通用 FP32 CPU 仅声明支持而未实测。深读可查方法概述和架构中的搜索、验证与替换公式及 Rust 四层实现，实验结果中的通用与增强对照表，以及细节详述中的训练超参、解码设置与复现条件和局限与问题中的失效范围。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/warit-s/typhoon-asr-edge> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pongib/typhoon-asr-inference> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/typhoon-ai/typhoon-asr-edge> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/typhoon-ai/typhoon-asr-edge-streaming> — 链接可访问（HTTP 200）

- 论文所列链接：<https://opentyphoon.ai> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 泰语无空格书写与命名实体为何让小模型难兼顾通用与领域准确率

开放权重泰语识别近年借助 Whisper 微调、FastConformer 模型与大语言模型方案在通用字符错误率上明显进步，但最准确的离线与流式模型往往需要 GPU 才能满足实时或高并发，33M 量级的小模型若直接部署在 CPU 上，通用转写尚可维持，遇到产品名、人名与生僻词等领域实体时仍频繁出错，而这类实体恰好决定转写在生产中的可用性。

泰语书写在词与词之间不留空格，外来词还允许泰文与拉丁文多种拼写并存，语音相同但目标拼写无法仅从音频推断，标准基于空格的词边界切分与词发现方法难以直接套用，词典增强若只看解码文本，容易把生僻实体剪枝为常见词，例如基线把目标人名误写为发音相近的常用词，而完整后验中仍保留正确词块的概率。

已有语境偏置路线各有约束，浅融合在解码中加入外部语言模型分数，基于 CTC 的词发现直接在后验上找词再并入贪心结果，提示词偏置把关键词表放入大模型输入，但前者假设以空格分隔的词边界且未在无分隔文字上验证，后者在干扰词增至数百时易出现重复循环或照抄词表，且大模型仍依赖 GPU，流式侧 0.6B 量级缓存感知模型只保留传感器解码器而无辅助 CTC 头，也难以支撑高并发 CPU 部署。

本文任务可定义为输入连续语音与可选关键词表，输出规范化后的泰语转写，通用场景用宏平均字符错误率衡量并对每句封顶 100%，关键词场景额外衡量已说目标实体按表中拼写出现的召回率与每干扰词误触发率，理想方法应在无表时保持通用准确率，有表时仅改写被验证的片段而不重训模型，并在 CPU 上保持低延迟与高吞吐。

### 33M 双头 FastConformer 与解码时关键词增强的完整流水线

#### 实质增量与信号规格

与最近泰语基线相比，Typhoon ASR Edge 保留 FastConformer 编码器与 8 倍下采样效率，但把仅传感器解码改为传感器加 CTC 双头，编码器 16 层、维度 256、4 注意力头、CTC 损失权重 0.3，输出词表为平均约 3 字符每块的 2,048 块 BPE，使 CTC 可在 80 ms 帧率下每帧至多输出一块而不必提高帧率，新增的完整词表后验正是关键词增强可检索的基础，流式变体则在同一检查点内支持离线与两种前瞻。

下图为全文主干流程，建议沿左侧音频进入编码器再分叉到双头的箭头阅读，重点看无词表时直接输出转写、有词表时进入虚线框内三阶段的位置，以及 CTC 后验被搜索复用的连线，这能一次看清声学推理与文本改写的分工，并理解为何无需重训即可加入新词，阅读时先确认传感器头给出基线文本再看词表输入点。

[![原论文 Figure 3：Overview of Typhoon Keyword Boosting.](https://arxiv.org/html/2611.39339v1/fig_overview.svg)](https://arxiv.org/html/2611.39339v1/fig_overview.svg)

*论文图 3：编码器双头与三阶段关键词增强的总体数据流，无表时直出转写，有表时经搜索验证替换改写（原论文 Figure 3）。*

图中显示左侧波形进入 FastConformer 编码器后分为两路，上路传感器头经束搜索给出基线文本，下路 CTC 头输出每帧后验，当提供包含目标加 50 个未说干扰词的词表时，候选经搜索与验证后仅接受者进入替换并写回转写，无词表则直接输出，这种复用同次编码结果的设计避免了二次声学计算，也为 CPU 部署保留了效率。

#### 一秒样本的张量流与执行分支

取 1 秒待识别语音为例，输入先变为 80 维对数梅尔特征，经 8 倍下采样后帧率为每 80 ms 一帧，1 秒约对应 12 至 13 帧，每帧经 16 层编码器仍为 256 维向量，CTC 头将其映射为 2,049 维对数后验矩阵 \(L\)，其中 2,048 维对应 BPE 词块加一维空白符，传感器头则基于同一编码给出基线文本，搜索直接在该矩阵上滑动关键词词块，验证再比较原文本与改写文本在双头下的序列对数概率差。

推理时离线与流式共用同一检查点，离线用全语境注意，流式将注意限制为 130 帧历史加 12 帧未来以形成 0.96 s 前瞻，也支持 70 帧历史加 6 帧未来的 0.48 s 前瞻，主表用贪心解码而增强流程用 8 束经 CTC 重打分的基线文本，流式跨块保留各层缓存与解码器状态且已吐出文本不再改写，关键词替换统一在话语或端点段尾执行，Rust 引擎复用同次编码的后验以省去重复计算。

### 在 CTC 后验上搜索、双头验证与字符对齐替换如何改写转写

#### 搜索候选帧跨度

下图展示搜索阶段在第二句示例上的示意分数，建议先看左侧词表与词块切分，再沿横轴起始帧阅读下方平均每字符得分曲线，重点对比上行已说关键词在 12 至 15 帧形成高峰与下行干扰词仅前半匹配的差异，并注意右侧候选框给出的帧跨度与两类分数的输出位置，理解平均分召回与最低单块分拦截的分工。

[![原论文 Figure 4：Search stage on the second utterance of Figure 1 (illustrative scores).](https://arxiv.org/html/2611.39339v1/fig_search.svg)](https://arxiv.org/html/2611.39339v1/fig_search.svg)

*论文图 4：在 CTC 帧后验上滑动关键词词块并用平均分与最低单块分区分完整命中与部分匹配（原论文 Figure 4）。*

图中上半部分目标词在基线误写的对应帧上取得每字符约负 0.8 分且最低单块约负 1.4 分而被送验，下图干扰词前音节尚可但尾块低至负 7.8 分且平均约负 2.6 分，说明平均分可召回而最低单块分可拦截部分匹配，搜索允许块间短停顿并至多跳过一个非首字符，每帧相对该帧最优块打分，拉丁词先经字符级音译与两套规则展开为泰语音拼写再匹配但保留原拼写用于回写。

#### 双头打分与分类器验证

下图为验证阶段四步闭环，建议按编辑替换、双头对比、特征收集与树模型判决的从左到右顺序阅读，重点看原文本与改写文本的对数概率差大于零的含义，以及 55 维特征如何补充语音相似与跨度竞争信息，阈值框中泰文 0.6 与拉丁文 0.3 的分工也值得对照，理解高召回搜索后为何需要严格过滤。

[![原论文 Figure 5：Verification stage. The candidate keyword is substituted into the base text, the original and…](https://arxiv.org/html/2611.39339v1/fig_verify.svg)](https://arxiv.org/html/2611.39339v1/fig_verify.svg)

*论文图 5：编辑替换后双头打分并汇总 55 维特征再由梯度提升树决定是否接受候选（原论文 Figure 5）。*

验证把候选词代入基线文本形成改写文本，分别在传感器与 CTC 头下计算给定音频的序列对数概率差，已说时改写更高而干扰时更低，针对拉丁词以泰文书写更受偏好的偏差，额外加入去声调与静音字母并合并同音辅音的语音键相似、是否拉丁文的脚本指示、跨度内 CTC 置信与重叠竞争等 3 组特征，共 55 维，梯度提升决策树以 300 棵树输出有效概率，泰文高于 0.6 与拉丁文高于 0.3 者按概率降序接受并丢弃重叠低分者，分类器仅在内部银行合成数据上拟合而未在评测集上调参。

#### 从帧跨度到字符跨度的替换

替换需把帧跨度转为字符跨度，第一步借贪心 CTC 字符串每字符所附帧号把 12 至 15 帧映射为子串，第二步以字符级编辑距离对齐把该子串对应到基线文本跨度，若基线完全缺失该词则在最近对齐字符旁插入，第三步为避免把边界卡在词内或泰文从属元音与声调符号前，边界可向语音更匹配处移动至多 3 字符并避开拉丁词内切分，最后以表中原拼写回写调整后跨度。

### 数据清洗、双模式流式训练与 Rust 推理引擎的部署路径

#### 语料构成与两阶段训练

训练语料共 4,219.4 小时，来源以 YODAS 系列 3,203.2 小时为主并含 Porjai 716.9 小时等开放许可数据，为统一多源转写习惯，研究用 3 位教师模型按统一规范重标注，不一致话语直接丢弃约 24.5% 源时长，保留时长已在下表中列出，该清洗使小模型能专注一致的泰文数字与外来词写法而不被格式差异牵引。

下表列出过滤与共识重标注后各来源保留时长与许可，可据此核对 4,219.4 小时总量与主导来源占比，阅读时先看 YODAS 与 Porjai 两大来源的小时数，再看 Common Voice 与会议及情感等小规模补充的分布，这有助于理解模型在通用口语上的覆盖与在会议远场上的不足，以及开放许可对复现的意义。

| Source | Hours | License |
| --- | --- | --- |
| YODAS3 and YODAS2 (Li et al., 2023; Chen et al., 2026) | 3,203.2 | CC-BY-3.0 |
| Porjai (Central and Korat) (Suwanbandit et al., 2023) | 716.9 | CC-BY-SA-4.0 |
| Common Voice 17, Thai (Ardila et al., 2020) | 195.0 | CC0 |
| LOTUSDIS, train (mostly close microphones) (Tipaksorn et al., 2026) | 45.9 | CC-BY-SA-4.0 |
| THAI-SER (Wongpithayadisai et al., 2026) | 30.3 | CC-BY-SA-4.0 |
| Isan conversational speech corpus (Na-Thalang et al., 2025) | 19.7 | Apache-2.0 |
| FLEURS, Thai train (Conneau et al., 2023) | 8.4 | CC-BY-4.0 |
| Total | 4,219.4 |  |

表中 7 组来源合计 4,219.4 小时，其中 YODAS 系列占约四分之三，Porjai 中央与呵叻话占 716.9 小时，其余 5 组各不足 200 小时，许可覆盖 CC-BY-3.0、CC-BY-SA-4.0、CC0 与 Apache-2.0，训练用全量时长而流式微调沿用同一语料并拼接至最长 40 s 以防长音频崩溃，该构成说明通用场景有较充分覆盖而远场与方言仍显单薄。

离线模型从随机初始化用全话语注意与非因果卷积训练 10 轮共 379,747 步，峰值学习率 3×10−4 经 5,000 步预热后余弦衰减至 10−6，流式模型由离线权重初始化并改用因果卷积与受限感受野，以双模式对每批同时做全语境与流式编码并以权重 1.0 的 CTC 后验 KL 蒸馏对齐，支持 130 加 12 与 70 加 6 两种窗口及全语境推理，批按 200 s 音频组织并累积 2 步，混合精度 bfloat16 与 SpecAugment 等正则如附录所列。

#### 推理引擎的四层实现

下图为 Rust 推理引擎架构，建议自上而下按服务、执行、内核与硬件四层阅读，重点看每请求如何在工作线程上运行、请求批处理如何共享编码器，以及关键词增强如何复用同次编码的 CTC 后验，阅读时对照白色与紫色及暖色块的图例以区分与 NeMo 一致、重实现同输出与引擎独有 3 类部件，理解 CPU 高效的来源。

[![原论文 Figure 7：Architecture of the Rust inference engine.](https://arxiv.org/html/2611.39339v1/fig_engine.svg)](https://arxiv.org/html/2611.39339v1/fig_engine.svg)

*论文图 7：Rust 推理引擎的服务执行内核与硬件四层结构及关键词增强对 CTC 后验的复用（原论文 Figure 7）。*

图中显示服务层提供兼容 OpenAI 的 HTTP 与 1.04 s 分块的 WebSocket 流式入口，执行层含 80 维对数梅尔、下采样 8 倍、16 层 AMX 线性层、TDT 贪心解码与搜索验证替换，内核层按 CPU 选择 AMX 上 BF16 矩乘、苹果加速与 NEON 或可移植 FP32，并以缓存行对齐打包与无中间矩阵复用缓解内存带宽瓶颈，工作线程在转写中自旋而非休眠，单进程可载双检查点并仅用 0.4 GB 内存承载模型。

### 通用转写接近大模型与关键词召回大幅提升的成立前提

#### 通用转写的公平对比

评测覆盖通用、关键词与会议 3 类，通用用 gigaspeech2-typhoon 1,000 段 2 至 10 s 与 TVSpeech 570 段最长 30 s，会议用 LOTUSDIS 测试集 5,516 轮乘 3 个近场麦克风共 16,548 段，字符错误率均经去除空格并统一数字与借词拼写及语气词的归一化后宏平均且单句封顶 100%，解码上主表对 Edge 用贪心而增强流程用 8 束经 CTC 重打分的基线文本，本文无人工听测均为自动指标，解读时需以归一化口径与因果流式对照离线的公平性为前提。

下表为离线无词表结果，列出参数量与 3 组基准的归一化宏平均字符错误率，阅读时先看 1.55B 级 Whisper 系与 1.7B 级模型的领先位置，再看 115M、33M 与 0.5B 开放小模型的相对排序，特别注意流式全语境模式与离线同属 33M 的对照关系。

| Model | Params | gigaspeech2-typhoon | TVSpeech | LOTUSDIS (close mics) |
| --- | --- | --- | --- | --- |
| Gemini 3.5 Transcribe | – | 4.95 | 5.06 | 23.24 |
| Azure AI Speech | – | 5.48 | 7.10 | 25.15 |
| Typhoon Whisper Large V3 | 1.55B | 4.51 | 4.74 | 26.41 |
| Qwen3-ASR-1.7B | 1.7B | 5.35 | 7.70 | 24.09 |
| Rumble-2-Flash | 0.5B | 7.29 | 9.75 | 48.79 |
| Typhoon ASR Real-time | 115M | 5.50 | 7.23 | 29.32 |
| Typhoon ASR Edge | 33M | 6.63 | 7.38 | 31.58 |
| Typhoon ASR Edge Streaming, full-context mode | 33M | 6.44 | 7.51 | 29.31 |

精简子表显示 Typhoon Whisper Large V3 在两组通用集上最低，分别为 4.51% 与 4.74%，而 33M 的 Edge 与其流式全语境模式在 TVSpeech 上为 7.38% 与 7.51% 与 115M 的 Real-time 的 7.23% 接近并优于 0.5B 的 Rumble-2-Flash 的 9.75%，但在 gigaspeech2-typhoon 上以 6.63% 与 6.44% 落后 Real-time 的 5.50% 约 1 个百分点，LOTUSDIS 近场上三者均落后于云服务与 Qwen3 系，说明小模型在通用口语上可接近大模型但在会议近场上仍有差距。

#### 关键词增强的召回提升与大规模干扰下的稳定性

下表为关键词增强前后在完整 thai-contextasr-bench 上的对照，含无表与 bias@50 下的字符错误率、实体召回与每干扰词误触发率，阅读时先看无表时三系统相近的起点，再看有表时召回跃升与字符错误率下降的幅度，并注意官方打分器的置信区间约为正负 0.35 个百分点字符错误率与正负 1.3 个百分点召回率。

| System | none CER↓ | none Recall↑ | bias@50 CER↓ | bias@50 Recall↑ | bias@50 P(FA)↓ |
| --- | --- | --- | --- | --- | --- |
| Typhoon ASR Edge | 6.65 | 32.7 | 4.85 | 87.8 | 0.03 |
| Typhoon ASR Edge Streaming, 0.96 s | 7.07 | 31.6 | 5.29 | 87.8 | 0.05 |
| Typhoon ASR Real-time + CTC head | 6.59 | 32.0 | 4.85 | 86.4 | 0.07 |

表中 Edge 无表召回 32.7% 而有表达 87.8%，字符错误率由 6.65% 降至 4.85% 下降 1.80 个百分点，每干扰词误触发仅 0.03% 相当于每句 0.015 次，流式在 0.96 s 前瞻下同样达 87.8%，Real-time 加冻结编码器上 4 层 CTC 头后达 86.4%，三者起点相近而提升幅度一致，提示该流程可跨 FastConformer 迁移，但阈值仍需域内校准。

下表对比解码时增强、提示词偏置与云服务的 3 条路线，覆盖无表召回、bias@50 字符错误率与召回误触发及 bias@500 召回误触发，阅读时先区分提示词把词表作上下文、云服务用原生词表输入与解码时在后验上搜索验证的分工，再看干扰增至 500 时各路线的召回保持与误触发变化。

| Route | Model | Params | Recall↑ | CER↓ | Recall↑ | P(FA)↓ | Recall↑ | P(FA)↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| prompt | Rumble-2-Flash | 0.5B | 31.3 | 8.23 | 32.4 | 0.02 | 16.6 | 0.02 |
| prompt | Qwen3-ASR-1.7B | 1.7B | 39.1 | 6.18 | 52.3 | 0.43 | 41.1 | 0.01 |
| prompt | Qwen3-ASR-1.7B, fine-tuned with keyword lists | 1.7B | 44.1 | 4.32 | 64.0 | 0.01 | 48.3 | 0.00 |
| prompt | Nemotron-3.5-Transcribe | 34B | 43.6 | 5.86 | 75.4 | 0.15 | 37.0∗ | 19.4 |
| service | Azure AI Speech + phrase list | – | 45.3 | 4.65 | 56.4 | 0.01 | 55.4 | 0.01 |
| service | Gemini 3.5 Transcribe + custom vocab. | – | 65.7 | 2.76 | 90.6 | 0.01 | 82.1 | 0.01 |
| decode-time | Typhoon ASR Edge + Typhoon Keyword Boosting | 33M | 32.7 | 4.85 | 87.8 | 0.03 | 80.2 | 0.01 |

完整表显示零样本提示词在 bias@500 下明显退化，Rumble 由 32.4% 跌至 16.6% 并伴 26.8% 重复循环，Nemotron 由 75.4% 跌至标星 37.0% 且误触发达 19.4%，因照抄词表致 34% 假设超 3 倍参考长，微调 Qwen 在 bias@50 达 64.0% 但 500 下回落至 48.3%，开源权重中仅 Edge 增强在两档保持 87.8% 与 80.2% 高召回且误触发仅 0.03% 与 0.01%，与 Gemini 的 90.6% 相差 2.8 个百分点但字符错误率 4.85% 高于 2.76%。

#### 推理引擎的延迟与吞吐

下表为 4 核 Intel Xeon Platinum 8481C 共 8 硬件线程并启用 Intel AMX 的延迟与吞吐，单请求延迟取 gigaspeech2-typhoon 均值并括号给出 p99，服务吞吐按每分钟请求计，流式容量按每墙秒音频秒计，阅读时先看单请求与长语音的线程扩展，再看服务批处理与流式容量的高并发意义，并注意补丁解码已启用而苹果与通用 FP32 未在此评测。

|  | Typhoon ASR Edge | Typhoon ASR Real-time |
| --- | --- | --- |
| single request, 1 thread | 15.8 ms (34) | 33.6 ms (66) |
| single request, 8 threads | 6.5 ms (13) | 12.9 ms (25) |
| long form, 23.7 s utterance, 8 threads | 40.4 ms | 80.1 ms |
| NeMo (PyTorch FP32), 8 threads | 56.7 ms | 102.2 ms |
| server, 8 workers, 8 clients | 17,019 req/min | 7,389 req/min |
| server, 4 workers, saturated (batch 8) | 18,671 req/min | 10,106 req/min |
| streaming, compute per chunk | 6.9 ms | N/A |
| real-time capacity (audio-s / wall-s) | 651 | N/A |

表中 Edge 在可比行均快于 Real-time，单线程 15.8 ms 对 33.6 ms，8 线程 6.5 ms 对 12.9 ms，23.7 s 长语音 40.4 ms 对 80.1 ms，PyTorch FP32 NeMo 基线 56.7 ms 对 102.2 ms，服务 8 工人 8 客户端达 17,019 请求每分钟，饱和批 8 时达 18,671 请求每分钟，流式每块 6.9 ms 而实时系数达 651，说明 CPU 高并发可行，但该成绩依赖 AMX 上 BF16 与自旋线程池等优化且未单独拆分关键词增强耗时。

### 阈值迁移、远场缺失与复现核对边界

验证器仅在内部银行合成语音的 496 个正候选中拟合，阈值泰文 0.6 与拉丁文 0.3 未在 thai-contextasr-bench 上调参，直接迁移到新领域会降低召回而需域内重校准，论文亦未给出三阶段与 55 维特征的逐项消融，未直接对比空格假设的 CTC 词发现、浅融合或同语种传感器基线，也未单独测量关键词增强相对声学推理的耗时，代码切换与地方方言同样不在评测内。

评估聚焦近场，LOTUSDIS 仅用领夹、桌面会议与免提 3 通道而排除远场，蓝牙 3 m 与 10 m 处字符错误率达 73% 至 84% 被排除在主结果外，重度混响与远距离拾音仍超出本文范围，thai-contextasr-bench 约 33% 真实语音其余为克隆合成且偶数半曾参与训练标注而奇数半未触碰，全集报告需结合该重叠理解，泰文数字与借词及语气词的多写法也使归一化成为公平比较的前提。

复现需区分三件事，论文列出离线与流式权重、代码与 Rust 推理引擎及网站链接，第三方存档当前可达但未确认为作者归属资源，是否由作者直接维护需以原文链接为准，权重可下载与代码可运行及系统可直接部署是不同事项，流式阈值对拉丁词为 0.2 而离线为 0.3，换域需重扫 0.4 至 0.6 与 0.2 至 0.4 区间，硬件结论仅在 4 核 Xeon 上验证而苹果与通用 FP32 未测，单进程 0.4 GB 内存的前提也需结合实际并发核对。

工程选型上，若目标为 CPU 高并发通用转写，33M 双头模型在 TVSpeech 上接近 115M 模型且吞吐显著更高，可优先考虑，若业务依赖人名与产品名且可提供数十至数百词表，解码时增强在 bias@50 与 bias@500 下保持高召回与低误触发，优于提示词路线，但需准备域内候选重校阈值并接受拉丁词字符错误率仍高于云服务的代价，远场或方言场景则不在本文保证内，需另做采集与评测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：80 维对数梅尔输入，8 倍下采样对应每帧 80 ms，编码器输出 256 维，CTC 输出 2,049 维，采样率与窗长原文未披露，前瞻 0.96 s 与 0.48 s，流式块 1.04 s，内存 0.4 GB
- **训练与评测数据**：4,219.4 小时泰语语料含 YODAS 3,203.2 小时与 Porjai 716.9 小时等 7 组，经三教师共识重标注并剔除 24.5%，评测用 gigaspeech2-typhoon 1,000 段与 TVSpeech 570 段及 thai-contextasr-bench 2,062 句与 LOTUSDIS 16,548 段
- **算力与训练耗时**：1 张 H100 训练离线 15.9 小时与流式微调 25.3 小时，推理评测用 4 核 Intel Xeon Platinum 8481C 共 8 硬件线程并启用 Intel AMX，苹果与通用 CPU 未做性能评测
- **核心超参数与配置**：16 层 FastConformer 维度 256 注意力头 4，BPE 2,048 块，TDT 持续 0 至 4，CTC 权重 0.3，AdamW 峰值 3×10−4 预热 5,000 步，验证器为 300 棵树梯度提升决策树阈值泰文 0.6 拉丁文 0.3
- **推理速度与部署开销**：单请求 8 线程 6.5 ms 长语音 23.7 s 仅 40.4 ms，服务饱和 18,671 请求每分钟，流式每块 6.9 ms 实时系数 651，PyTorch FP32 基线 56.7 ms，关键词增强耗时未单独拆分
- **开源产物与协议状态**：论文列出离线与流式权重代码与 Rust 推理引擎及网站链接，第三方存档当前可达但未确认为作者归属资源，是否可直接运行需以原文说明与实际拉取为准
- **附录与补充材料要点**：附录列出 55 维验证器特征分组与搜索阈值及双模式训练超参，并说明远场 73% 至 84% 失效与无消融及方言未测等边界

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.39339v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：33M参数在两通用集上接近115M同族并优于0.5B竞品，关键词增强将实体召回从32.7%提升至87.8%且在bias@500保持80.2%与0.01%误报。

- 核心优势：Rust引擎FP32与NeMo逐字完全一致，在4核Xeon Platinum AMX BF16上实测单请求6.5ms与17019请求每分钟及651音频秒每壁钟秒流式容量。

- 核心优势：对比零样本提示、微调提示与Gemini等商用服务并保留Rumble重复循环与Nemotron高误报等负结果，打分器给出95%置信区间。

- 主要短板：未做搜索验证替换三阶段与55维特征的组件消融，无法建立各模块对召回提升的因果贡献，组件声明缺乏直接证据。

- 主要短板：验证器仅以银行域合成语音496个正例训练且需域内重调阈值，thai-contextasr-bench偶数半曾参与训练标注却报告全集结果，存在泄漏高估与过拟合风险。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
