---
title: "TS-Encoder: Target-Speaker-Aware Speech Encoding for Speech LLMs in Overlapping Speech"
date: 2026-12-23
draft: false
tags: [目标说话人提取, 语音识别, 音频问答, 注意力机制, 基准测试]
categories: [论文速递]
description: "针对重叠语音中语音大语言模型必须按独立参考只听一位说话人、而先提取波形可能带来伪影且与识别目标不一致的问题，TS-Encoder 在编码器多处用参考门控选择目标说话人，并把混合状态与干净目标教师状态对齐；它在 Libri2Mix 得到 10.67% 目标词错误率、在 REAL-T 得到 65.36% 平均词错误率，并把 TA-SQA Control 的直接问答精确匹配率提高到 70.08%，但依赖独立参考、英语配对数据与每次请求的额外编码计算。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33382"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "TS-Encoder：在重叠语音编码中按参考确定目标说话人"
paper_digest_original_title: "TS-Encoder: Target-Speaker-Aware Speech Encoding for Speech LLMs in Overlapping Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33382v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33382v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33382v1.pdf"
paper_digest_version_manifest_sha256: "071daabb9e554ebf289e5588bca4a2d5ba01d8090031676b66ce6b263d1db852"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对重叠语音中语音大语言模型必须按独立参考只听一位说话人、而先提取波形可能带来伪影且与识别目标不一致的问题，TS-Encoder 在编码器多处用参考门控选择目标说话人，并把混合状态与干净目标教师状态对齐；它在 Libri2Mix 得到 10.67% 目标词错误率、在 REAL-T 得到 65.36% 平均词错误率，并把 TA-SQA Control 的直接问答精确匹配率提高到 70.08%，但依赖独立参考、英语配对数据与每次请求的额外编码计算。"
paper_digest_reader_sections: [{"heading":"重叠语音为何需要在编码阶段选定说话人","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TS-Encoder 如何把参考说话人选择放进编码器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"门控交叉注意力与多深度对齐怎样约束中间表示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段目标、冻结模块与推理执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"TS-Encoder 在识别、真实会话与口语问答上的收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"对齐、门控、条件深度与单说话人保持的消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论边界、部署前提与复现所需条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electronic Science and Engineering, Xiamen University, Xiamen 361100, China","Shenzhen Loop Area Institute, Shenzhen 518048, China"],"name":"Duojia Li"},{"affiliations":["School of Intelligence Science and Technology, Nanjing University, Suzhou 215163, China","Shenzhen Loop Area Institute, Shenzhen 518048, China"],"name":"Shuai Wang"},{"affiliations":["School of Data Science, The Chinese University of Hong Kong, Shenzhen, Shenzhen 518172, China"],"name":"Ke Zhang"},{"affiliations":["School of Informatics, Xiamen University, Xiamen 361005, China"],"name":"Qingyang Hong"},{"affiliations":["School of Electronic Science and Engineering, Xiamen University, Xiamen 361100, China"],"name":"Lin Li"},{"affiliations":["School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, Shenzhen 518172, China","Shenzhen Loop Area Institute, Shenzhen 518048, China"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: "e91aafbcd1c497bbf794ba525a5307188027c9f3eca806ff4ff6f34237c2e093"
paper_digest_sidecars: {"citation.bib":{"sha256":"052b88cf939fdc98525e811e9eca90d812366e8311266a9f03a051c4c23be52e","url":"/audio-research-portal/client/papers/2026-12-23/2612-33382/citation.bib"},"citation.json":{"sha256":"0d0c377a92879c31088667371cb63da82de4950dbc30c008efd890eb882cc5a0","url":"/audio-research-portal/client/papers/2026-12-23/2612-33382/citation.json"},"citation.ris":{"sha256":"97c0002794e24834f68f2a0384f549b71dcc06a6ffbd645701ff96288e6d4320","url":"/audio-research-portal/client/papers/2026-12-23/2612-33382/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0942a43d7cb76c563be03ebf6c829bddb1e05d5a507c81b9c130b4f36fe6ac11","url":"/audio-research-portal/client/papers/2026-12-23/2612-33382/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2a20d97f175b6f3e97d9bea796868e201467d749b5ff6ffc33ff888916b6a6c0"
paper_digest_api_reader_plan_sha256: "e41bf34581f07c261f54a7ea141c50fed3802bf1fd0cb0ea3e1e445e8dd0881c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fcea7c0821467987eab1e4a48d7e264926da901e47da271fc9d0832b7bc248fe"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fef25094b1f72b0d4d92fc91055c2c9df3c4c8b4a695401c3e9a44fdc6fc6147"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2719a49c57188925894cf760d8d77c4e8a39bf6dce8d32a585404297dbbd60c7"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "377161ff3938b617c71871b843c4e7358e5cf91259961a043b5506d59c6b2304"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 TS-Encoder：在重叠语音编码中按参考确定目标说话人

> 英文题目：*[TS-Encoder: Target-Speaker-Aware Speech Encoding for Speech LLMs in Overlapping Speech](https://arxiv.org/abs/2612.33382v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)；[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.5/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 7.2/10 | 影响力 7.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Duojia Li：School of Electronic Science and Engineering, Xiamen University, Xiamen 361100, China；Shenzhen Loop Area Institute, Shenzhen 518048, China
- Shuai Wang：School of Intelligence Science and Technology, Nanjing University, Suzhou 215163, China；Shenzhen Loop Area Institute, Shenzhen 518048, China
- Ke Zhang：School of Data Science, The Chinese University of Hong Kong, Shenzhen, Shenzhen 518172, China
- Qingyang Hong：School of Informatics, Xiamen University, Xiamen 361005, China
- Lin Li：School of Electronic Science and Engineering, Xiamen University, Xiamen 361100, China
- Haizhou Li：School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, Shenzhen 518172, China；Shenzhen Loop Area Institute, Shenzhen 518048, China

## 📌 核心摘要

**问题与瓶颈：** 目标说话人语音识别要从多人同时说话的重叠语音中，转写参考语音指定者的文字；目标感知口语问答还需围绕该说话人的内容回答问题。现有路线一类把参考语音直接拼入提示，让 Speech LLM 隐式选择声部，参考身份与混合表征缺少显式对应；另一类先抽取目标波形再编码，重建伪影和有用信息损失会进入识别，并把前端重建误差带入后续判断。

**核心思路与方法架构：** TS-Encoder 把说话人选择放回语音编码过程：复制原编码器并加入独立参数的条件块，混合语音状态作为查询，对同深度参考语音的键值做多头注意力，经门控残差写回。条件注入位于编码器前端及零起始编号的 L6、L12、L18 处（对应第 7、13、19 个 Transformer 块），使目标身份先由局部声学线索引入，再在混合表征演化时被重访。训练时原编码器对干净目标语音产生教师状态，学生混合路径在冻结投影器与语言后端所用的归一化表示空间与之对齐，同时接受目标转写交叉熵与教师输出蒸馏；原编码器、投影/池化模块和语言后端保持冻结。第二阶段再加入由干净语音与独立同说话人参考构成的保持路径，继续更新复制编码器及条件块，以维持单说话人识别。

**关键实验与核心代价：** 在 Libri2Mix 上，TS-Encoder 的目标说话人词错率（WER ↓）为 10.67%，低于 WeSep-BSRNN 的 12.53% 及其编码器微调版的 12.00%；其单说话人 WER 为 2.72%，高于未修改 MiniCPM-o 4.5 的 2.30%。未针对 REAL-T 适配时，其 English PRIMARY 的 1270 个试次平均 WER 为 65.36%，低于 BSRNN-HR + Whisper-large-v2 的 66.46% 和 BSRNN 的 69.63%。在 TA-SQA 的 Control 条件（6000 个试次）上，TS-Encoder 的精确匹配（EM ↑）和词元级 F1（Token F1 ↑）为 70.08% 与 81.96%，高于 WeSep-BSRNN 的 60.60% 与 73.13%；Context 条件上则分别为 56.75%、72.24%，高于后者的 53.25%、69.51%。固定混合语音而只切换参考语音时，在 91.90% 的混合样本中，TS-Encoder 的两份输出各自更接近其参考语音所指定说话人的词；95.92% 的单个输出也更贴近参考所指定说话人的转写。直接语音问答的 Control EM 为 70.08%、每试次估计计算量 4.38 TFLOPs，低于先转写再文本问答的 77.05% 与 14.76 TFLOPs。十轮混合训练对照中，加入隐藏状态对齐使目标 WER 从 17.48% 降至 11.64%；两阶段模型加入门控后由 11.55% 降至 10.67%。单张 H100、批大小 1、贪心解码时，语音前端平均时延由 WeSep-BSRNN 的 178.24 ms、502.05 GMACs 变为 TS-Encoder 的 32.95 ms、198.34 GMACs；完整 ASR 时延由 837.40 ms 降至 620.79 ms，实时因子（RTF ↓）由 0.0986 降至 0.0731。

**适用边界与深读导览：** 上述结论依赖于英文任务、冻结的 MiniCPM-o 4.5 后端、参考语音与目标说话人匹配，以及参考与目标内容不共享词等条件；REAL-T 虽含噪声和混响，但平均 WER 仍达 65.36%，不能视为干净语音识别水平。论文尚未报告中文及其他语种、其他语言后端、流式条件或端侧部署结果，参考错配、更多说话人重叠或参考缺少可辨识声学信息时的退化程度也未量化。读者可按需查阅下文相应章节，重点核查多深度参考注入、干净目标表示对齐、门控残差与单说话人保持路径各自的作用，以及直接语音问答相对“先转写后文本问答”的精度—计算折中。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 重叠语音为何需要在编码阶段选定说话人

会议、车载语音和共享语音助手中，多个说话人常同时发声。与白噪声相比，重叠的每一路都带有有效语言内容，而转录或回答只由参考语音指定的那一位说话人驱动。参考语音在这里承担声学身份线索，下游任务要恢复该身份对应的词句或答案；系统因此需要在混合波形中把“是谁” 与“说了什么” 对应起来。

已有路线各有缺口。把参考语音直接拼到提示里，主要把身份暴露给既有接口，参考身份与混合内容的对应仍较隐含；先做目标说话人提取（TSE）再送入识别，会先生成波形，可能引入伪影，并使信号重建目标与识别目标出现偏差；参考条件识别能直接选人，但这种隐藏表示能否原样服务于已冻结的语言后端，以及能否迁移到直接语音问答，仍需检验。

评测也需分层。只测目标词恢复时，冻结后端能否理解选定内容仍缺少直接证据；只用固定混合测词错误率（WER）时，模型总跟着更响或更突出的声音的情形需要额外对照；只在合成混合上有效时，真实会议中的插话、停顿与混响需要另行验证。论文因此同时考察参考切换、单说话人保持、真实会话以及需要从重叠语音中取证据的口语问答，并把选择是否发生在编码表示中作为方法核心。

TS-Encoder 的命题是：保留原语音大语言模型的编码器、投影池化模块和语言后端，只给编码器副本加入多深度参考条件块；训练时让混合输入产生的目标说话人状态逼近原编码器对干净目标语音的状态，并保持目标词输出。目标选择因此发生在语言建模之前，同时沿用后端已习惯的表示空间，省去先生成目标波形的步骤。

### TS-Encoder 如何把参考说话人选择放进编码器

#### 整体冻结边界与训练/推理路径

原始语音大语言模型包含音频编码器 \(E_0\)、把编码状态映射到语言输入空间的投影与池化模块 \(P_0\) 以及语言后端 \(B_0\)。TS-Encoder 复制 \(E_0\) 并插入多深度参考条件块，记作 \(H_\theta\)；只更新复制后的编码器与条件参数，原始 \(E_0\)、\(P_0\)、\(B_0\) 全部冻结。训练时混合语音和参考语音走学生路径，干净目标语音走冻结教师路径；推理时只使用混合语音与参考语音。

先看整体数据流。训练图的上半部分显示，混合语音与目标说话人参考分别形成对数梅尔特征，进入共享卷积前端和 Transformer；学生编码器在多个深度根据参考状态更新，教师干净语音路径给出隐藏对齐目标和词分布。推理图的下半部分显示，混合语音与参考语音经编码后直接送入冻结的投影与语言后端，输出转录或答案；任务提示决定当前请求是转录还是回答。目标波形不再作为推理中间产物。

![原论文 Figure 1：Overview of TS-Encoder and its reference-conditioning mechanism.](/audio-research-portal/images/papers/2612.33382/figure-1-ae20735f8f851a41.png)

*论文图 1：TS-Encoder 的训练与推理路径及多深度门控参考条件块：干净目标语音只在训练时充当监督教师（原论文 Figure 1）。*

示意中的训练路径把两类监督分开标出：同一冻结前端与语言后端既处理学生的目标说话人表示，也处理干净目标教师表示，隐藏状态对齐约束中间与末端表示，语言感知监督则由交叉熵和分布散度约束输出词。下方条件块显示，混合状态先做层归一化并作为查询，参考状态作为键和值，经交叉注意力得到上下文，再由门控与投影回加到混合状态；参考身份只修改表示，输出仍为表示序列。

#### 1 秒钟音频的形状追踪

为追踪 1 秒钟的形状，以下仅作教学示例：令混合语音与参考语音各为 1.00 s、16 kHz 单声道，则每一路输入都含 16,000 个采样点。卷积前端的窗口、帧移和特征维度 \(D\) 的具体数值以原文披露为准；原文未给出这些数值，因此示例只记卷积后的混合状态为 \(h\in\mathbb{R}^{T_m\times D}\)，参考状态为 \(M_r\in\mathbb{R}^{T_r\times D}\)，其中 \(T_m\)、\(T_r\) 分别是两路的帧数。这个符号追踪仍能显示后续条件与对齐始终保持时间帧对应。

参考状态经过无条件的 Transformer 层，在卷积前端之后、第 7、13、19 个 Transformer 块之后提供当前深度的键和值；每个条件块对每一帧 \(t\) 以长度为 \(D\) 的混合向量查询长度为 \(D\) 的上下文向量，门控和投影仍给出 \(D\) 维增量，所以条件前后形状保持 \(T_m\times D\)。混合分支继续通过全部 24 个 Transformer 块；第 12、18 和最终输出的帧向量参与对齐，随后由冻结的 \(P_0\) 池化或投影到语言后端。语言输入序列的具体长度、后端层数和总体参数量在原文中未给出，1 秒钟示例只用于说明形状关系。

从结果去向看，\(H_\theta\) 输出的是目标说话人表示序列，词或答案由冻结后端据此生成；同一表示在转录任务中驱动词序列，在直接问答中与书面段落或问题一起驱动答案。参考分支与混合分支共享卷积前端和 Transformer 权重，但每个条件位置有独立参数；参考填充位置被排除在注意力之外，因此不同参考时长只改变键和值的有效长度，混合帧的输出形状保持不变。最终这些帧向量进入池化投影，变成后端可读的语音表示，后续输出才是词或答案。

### 门控交叉注意力与多深度对齐怎样约束中间表示

在每个条件点，当前混合状态为 \(h\)。原文先对每一帧的混合特征做层归一化得到 \(\bar h\)，再以归一化混合帧为查询、当前深度参考帧为键和值做多头交叉注意力，从而按当前混合内容读取参考中的说话人线索；得到上下文向量 \(c_t\) 后，用 \(\bar h_t\) 与 \(c_t\) 的拼接经线性映射和 sigmoid 函数产生逐维门 \(g_t\)，再把投影后的上下文 \(W_o c_t\) 按元素乘以门并残差加到 \(h_t\)。门控制每一维加入多少参考信息，上下文投影决定增量方向，原混合信息始终保留在残差主干上。

这里 \(h_t\)、\(\bar h_t\)、\(c_t\) 都是 \(D\) 维列向量，门矩阵、偏置和输出投影的大小分别为 \(D\times 2D\)、\(D\) 和 \(D\times D\)。原文把门矩阵与输出投影初始化为零，并把门偏置设为 \(-2\)；由于输出投影为零，刚初始化时即使门已有非零输出，残差增量仍为零，预训练混合表示保持原状。每个条件点有自己的参数，参考状态只用于键和值，混合查询继续保留，输出仍为表示序列。

条件点位于卷积前端之后及第 7、13、19 个 Transformer 块之后，分别对应原文的 \(L_6\)、\(L_{12}\)、\(L_{18}\)；混合分支还继续走到输出 \(L_{24}\)，而参考路径到最深的 \(L_{18}\) 条件点为止。前端先注入身份，后续深度再在混合表示演化时重新查询参考，这与只在开头拼一次参考提示不同；前者要求每一层在形成局部声学与更抽象语言线索时都能重访身份，使选择发生在编码过程内部。

对齐约束在 \(L_{12}\)、\(L_{18}\) 和最终层归一化输出 \(L_{24}\) 上进行。设学生和教师某帧的 \(D\) 维状态分别为 \(h^{\theta}_{t,l}\) 与 \(h^0_{t,l}\)，原文先对每帧在 \(D\) 个特征上减去均值并除以带 \(\epsilon=10^{-5}\) 的标准差，再只比较两路都有效的帧，以降低绝对状态尺度对损失的影响。三个位置的权重为 \(0.10\)、\(0.40\)、\(0.50\)，越靠近冻结后端权重越大；中间层提供早期约束，后两层更强调送入后端的最终表示形态。

由于相加混合保持目标语音在时间轴上的位置，同一帧的干净目标状态可以作为混合中目标成分的监督目标。对齐在冻结后端认识的表示空间里保留目标词的时间结构，交叉熵则要求这些状态足以让冻结后端预测目标词。若去掉对齐，词级监督仍能改变编码器，但逐帧指向教师中间状态的直接信号较少，对中间表示形态的控制较弱。

### 两阶段目标、冻结模块与推理执行

#### 训练目标与单说话人保持

训练时，混合分支的损失由三部分组成：在 \(L_{12}\)、\(L_{18}\)、\(L_{24}\) 上的隐藏状态对齐、目标转录的条件交叉熵（CE）以及输出分布的知识蒸馏（KD）。交叉熵和蒸馏都沿用转录指令与教师强制的前缀词，只在有监督输出词上计算；蒸馏温度取 \(T=2\)，学生和教师使用同一冻结的投影与语言后端。标量权重为 \(\lambda_{\mathrm{ce}}=0.05\)、\(\lambda_{\mathrm{kd}}=0.20\)，先形成混合分支目标。

为了保持非重叠语音识别，TS-Encoder 还让干净目标语音配合同一说话人的独立参考，再走一次编码器，对齐它和干净目标教师的隐藏状态与输出分布；这条辅助路径对干净单说话人输入只施加隐藏对齐与输出蒸馏，转录交叉熵仍留在混合路径以迫使模型选择目标词。单说话人蒸馏权重取 0.20，总目标再以标量 \(\alpha_{\mathrm{single}}\) 加上这一辅助项。原文第一阶段令该标量为 0，第二阶段再设为 0.20，从而先学会混合中的目标词恢复，再兼顾单人识别。

#### 优化配置与推理边界

训练分两段：先只优化混合分支目标 10 个轮次，再保留该目标并令 \(\alpha_{\mathrm{single}}=0.20\) 续训 3 个轮次。数据来自 Libri2Mix train-460，含 129,400 个目标说话人训练样本和 6,000 个开发样本；全局批大小为 24，使用 4 块 H100 GPU、BF16 计算与随机种子 1234。AdamW 对编码器和条件模块的学习率分别为 \(10^{-6}\) 与 \(10^{-4}\)，不做权重衰减，梯度裁剪阈值 1.0；原文未给出实际训练总时长。

可训练参数共 336,600,000 个：307,200,000 个在复制并改装的 Whisper 编码器中，29,400,000 个在条件模块中；原始编码器、投影与池化模块和语言后端冻结。训练目标产生的输出损失可以穿过冻结后端回传到学生编码器，而教师分支只提供监督，不接收梯度；推理时教师分支移除。因此部署时携带学生的参考条件编码器与冻结后端，上述数字反映可训练的学生侧参数。

推理只给混合语音、参考语音和任务提示。编码器施加 4 个条件块，输出目标说话人表示，再由冻结的投影与池化模块和语言后端生成转录或答案。直接语音问答直接使用编码表示，不做问答专用训练；标准自动语音识别（ASR）用同一路径生成词序列。原文说明真实会话片段最长 30 s，未说明流式缓存、前瞻窗口或分块状态，因此可确认的是片段级离线执行，实时流式能力仍待验证。

### TS-Encoder 在识别、真实会话与口语问答上的收益

#### 模拟混合、参考切换与真实会话

先看 Libri2Mix 的 16 kHz 两说话人测试集：3,000 个无额外噪声的混合样本，分别把每位说话人当目标得到 6,000 个试验。混合信干比（SIR）的第 5 与第 95 百分位为 \(-7.4\) 和 \(+7.4\) dB；参考是同一目标说话人的另一段独立话语，时长 1.29 至 5.00 s，均值 3.64 s、中位数 3.61 s。Libri2Mix 用按总参考词数归并的语料级 WER。比较中，WeSep-BSRNN 先提取目标波形再送入 MiniCPM，微调版只更新级联中的 Whisper 编码器，提取器仍冻结选人；TS-Encoder 则替换 MiniCPM 的音频编码器，教师、投影与池化模块及语言后端保持冻结。未加参考的 MiniCPM-o 4.5 也一并列出。

| System | Target-speaker WER (%) ↓ | Single-speaker WER (%) ↓ |
| --- | --- | --- |
| MiniCPM-o 4.5 | 70.55 | 2.30 |
| WeSep-BSRNN | 12.53 | 7.71 |
| WeSep-BSRNN + FT | 12.00 | 4.38 |
| TS-Encoder | 10.67 | 2.72 |

表中 TS-Encoder 的目标说话人 WER 为 10.67%，原文报告比 WeSep-BSRNN 的 12.53% 低 1.87 个百分点，95% 置信区间（CI）为 0.98 至 2.77 个百分点；按表中显示值直接相减为 1.86 个百分点，差异来自显示舍入，原文未报告未舍入值。即使把级联中 Whisper 编码器完整微调，其目标 WER 仍为 12.00%，比 TS-Encoder 高 1.33 个百分点；单说话人 WER 则从微调级联的 4.38% 降到 TS-Encoder 的 2.72%。未改装 MiniCPM 的单说话人为 2.30%，TS-Encoder 只高 0.42 个百分点。未加参考的 MiniCPM 在重叠混合上的 70.55% 说明冻结后端本身尚难按人取词。

固定同一个混合，只把参考换成另一说话人，可区分按参考选人还是总跟更响者。原文报告在 91.90% 的混合（95% CI 90.90% 至 92.87%）中，换参考后的两份输出分别更接近各自指定说话人的词；在单个试验层面，95.92% 的输出偏向参考指定者（95% CI 95.42% 至 96.40%）。即便在参考与目标转录归一化后没有任何共享词的重叠试验中，这一比例仍为 94.35%，共涉及 1,328 个试验；说明增益与参考文本内容泄漏无关。反之，把混合输入自身当参考时，单说话人 WER 为 2.24%，混合上却升至 65.03%，错误参考会破坏选择。

为检查合成重叠上的选择能否转到自然对话，REAL-T 英文主要集包含 320 段最长 30 s 的会议与晚餐录音，来源为 AMI、CHiME6 与 DiPCo，通常有 3 或 4 位说话人，语音重叠平均约 50%，目标定义为片段内说话时长占比最大的说话人。配上独立注册语音后共有 1,270 个试验，其中 AMI 592 个、CHiME6 545 个、DiPCo 133 个；指标是按试验平均的 WER，插入错误可使均值超过 100%。

| System | WER (%) ↓ |
| --- | --- |
| TSE + Whisper-large-v2 [13] |  |
| TSELM-L | 192.39 |
| USEF-TFGridNet | 87.27 |
| BSRNN | 69.63 |
| BSRNN-HR | 66.46 |
| Target-speaker ASR |  |
| SQ-Whisper | 105.90 |
| Whisper-Sidecar | 134.54 |
| Persona-ASR | 98.58 |
| Speech LLM |  |
| TS-Encoder | 65.36 |

这张表按系统类别列出了先用 Whisper-large-v2 做目标提取的四套系统、三套直接目标说话人识别系统以及语音大语言模型 TS-Encoder。TS-Encoder 在未针对 REAL-T 适配的情况下得到 65.36% 的平均 WER，为该表最低；它比最强波形提取级联 BSRNN-HR 的 66.46% 低 1.10 个百分点，也低于 TSELM-L 的 192.39%、USEF-TFGridNet 的 87.27%、BSRNN 的 69.63%，以及 SQ-Whisper 的 105.90%、Whisper-Sidecar 的 134.54%、Persona-ASR 的 98.58%。多数对比系统依赖各自训练数据与提取器配置，因此这张表支持真实会话上的迁移优势，严格同参数量、同训练数据的消融仍需另行设置。

#### 口语问答如何检验选定内容与证据

转录正确与冻结后端能否用选定内容回答是两个问题。目标感知口语问答（TA-SQA）基于 SQuAD v1.1 验证集构造，并用 Kokoro-82M v1.0 的 20 个固定美式英语音色合成语音；所有音频为 16 kHz 单声道，两路同时开始且保持时长，以 0 dB 的活跃语音 SIR 混合。每例还包含一个独立参考，使用中性、与 SQuAD 无关且避开标准答案的文本，同对中只改变声学身份。论文用控制设置（Control）与语境设置（Context）分别考察所问问题或所读段落的选择。

左侧 Control 让 2 位说话人读出都能在同一篇书面段落中得到答案的两个不同问题，混合和书面段落固定，只更换参考与对应标准答案；模型需要按参考决定回答哪一问。右侧 Context 则把 2 位说话人的段落混在一起，给一个书面问题，参考指定应使用谁的段落，因而要保留较长语音中的答案证据。两设置都用精确匹配（EM）和 Token F1 自动评分，输出先按固定 SQuAD 规则归一化。

Control 的测试集含 3,000 个混合与 6,000 个配对样本；Context 含 800 个混合与 1,600 个样本。Context 中两段段落和问题各自独立，任一段均避开对方标准答案，两个答案彼此不同、互不为子串且词重叠较低，并且至少 80% 的目标答案句时长与竞争说话人的活跃语音重叠；Control 的两问可由同一书面段落回答，固定混合只切换参考即可测试选择。两者都保留 SQuAD 原有标准答案别名，评分用归一化后的精确匹配与词级 Token F1。

先直接比较同一冻结 MiniCPM-o 4.5 在后端读取何种输入时的问答表现。下表既列标准答案文本和干净目标语音两个参照，也列两套提取级联与 TS-Encoder；混合输入一栏的 EM 与 Token F1 都按 Control 和 Context 分列。两套 WeSep 级联与 TS-Encoder 的输出都还需经过同一语言后端，比较的是最终文本答案，中间波形质量另当别论。

| System / input | EM | Control (%) ↑ Token F1 | Context (%) ↑ EM | Token F1 |
| --- | --- | --- | --- | --- |
| Clean inputs |  |  |  |  |
| Ground-truth text | 82.68 | 90.96 | 77.50 | 88.76 |
| Clean target speech | 74.55 | 86.08 | 59.00 | 74.19 |
| Mixture inputs |  |  |  |  |
| WeSep-BSRNN | 60.60 | 73.13 | 53.25 | 69.51 |
| WeSep-BSRNN + FT | 59.42 | 72.31 | 53.06 | 68.48 |
| TS-Encoder | 70.08 | 81.96 | 56.75 | 72.24 |

在 Control 的 6,000 个样本上，TS-Encoder 达到 EM 70.08% 与 Token F1 81.96%，高于 WeSep-BSRNN 的 60.60% 和 73.13%，也高于完整微调 Whisper 编码器的 59.42% 和 72.31%；原文报告相对后者的 EM 优势为 10.67 个百分点（95% CI 9.63 至 11.70）。在 Context 上 TS-Encoder 为 EM 56.75% 与 Token F1 72.24%，与干净目标语音的 59.00% 和 74.19% 相差不超过 2.25 个百分点，同时高于两套提取级联。标准答案文本仍达到 82.68% 和 90.96%（Control）与 77.50% 和 88.76%（Context），说明直接听答仍有提升空间；EM 与 Token F1 衡量提取式短答案字符串匹配，人工理解评分仍需另行考察。

成对考察比单个平均值更能看清是否随参考切换。Control 中 TS-Encoder 在 50.23% 的 3,000 对样本里两个问题都得到精确答案，而 WeSep-BSRNN 与微调版分别为 38.27% 和 37.17%；84.40% 的配对里，TS-Encoder 对各自目标答案的 Token F1 都高于对另一答案的分数。单个输出精确命中另一说话人答案的比例只有 0.88%，微调提取级联则为 3.40%。这些数字说明固定段落时，参考既改变转录对象，也改变最终回答的是哪一问。

再比较同一问题经由不同路由时的词错误率与答案得分。转录后再作文本问答的路线先识别出参考说话人所读问题，再由冻结文本后端结合书面段落回答；直接语音问答则把选定语音表示直接交给同一后端，省去中间问题输出。下表同时给出问答 WER、EM、Token F1，以及按 64 个 Control 试验估计的主要算子计算量。

| System | Question WER (%) ↓ | EM (%) ↑ | Token F1 (%) ↑ | Compute (TFLOPs) ↓ |
| --- | --- | --- | --- | --- |
| ASR →Text QA |  |  |  |  |
| SQ-Whisper | 18.84 | 72.80 | 82.45 | 11.14 |
| Whisper-Sidecar | 15.49 | 71.02 | 80.73 | 12.60 |
| Persona-ASR | 28.41 | 68.28 | 77.85 | 10.42 |
| TS-Encoder | 9.95 | 77.05 | 85.57 | 14.76 |
| Direct speech QA |  |  |  |  |
| TS-Encoder | – | 70.08 | 81.96 | 4.38 |

在转录再问答的路线中，TS-Encoder 的问题 WER 为 9.95%，低于 SQ-Whisper 的 18.84%、Whisper-Sidecar 的 15.49% 与 Persona-ASR 的 28.41%；其 EM 77.05% 与 Token F1 85.57% 也高于三套系统，相对最强的 SQ-Whisper 分别高 4.25 与 3.12 个百分点。Control 的问题 WER 由每套识别系统的一组问题转录对 62,419 个参考词统计；三套外部转录再问答基线取固定检查点、输入与评分的三次运行均值。直接语音问答省去中间问题转录，故问题 WER 以横线表示，横线表示该项不适用，不能视作 0%。与直接语音问答相比，先转录再作答把 EM 从 70.08% 提高到 77.05%，提高 6.97 个百分点（95% CI 5.87 至 8.07），但每试验计算量也从 4.38 TFLOPs 升到 14.76 TFLOPs；直接路线约省 70% 计算，代价是准确率降低。

#### 编码器聚焦带来的运行代价

最后看语音前端而非完整问答的计算。测量在单个 80 GB H100 上进行，批大小为 1，先做独立预热，再各计时 3 次；自动语音识别比较抽取 120 个跨四个时长层的 Libri2Mix 混合，TS-Encoder 与未微调编码器的 WeSep-BSRNN 都固定为贪心解码。前端耗时包括编码、参考处理，以及提取路线中的波形提取；完整识别再包括语言生成。计时与设备同步，包含特征准备和设备传输，模型加载、磁盘读取与日志不计入，报告多次重复的中位数。

| System | Latency (ms) ↓ | Speech front end Compute (GMACs) ↓ | Complete ASR Latency (ms) ↓ | RTF ↓ |
| --- | --- | --- | --- | --- |
| WeSep-BSRNN | 178.24 | 502.05 | 837.40 | 0.0986 |
| TS-Encoder | 32.95 | 198.34 | 620.79 | 0.0731 |

表中 TS-Encoder 的语音前端延迟为 32.95 ms，低于 WeSep-BSRNN 的 178.24 ms；对应的主要算子估计从 502.05 GMACs 降到 198.34 GMACs。完整识别的平均延迟从 837.40 ms 降到 620.79 ms，原文报告降幅 25.9%，实时因子（RTF）从 0.0986 降到 0.0731。前端节省明显大于完整识别，是因为两者还要运行同一语言后端生成词序列。这里的 GMACs 与问答表中的 TFLOPs 统计范围不同，两组数字各自比较；层归一化、softmax 与特征变换计入实测时间，主要算子估计中则未包含。

还需注意测量是单条、贪心解码、单块 H100 的离线片段计时，而主结果的部分识别与问答采用三束或其他解码配置；因此这张耗时表适合比较两套前端的相对开销，主结果端到端时延需按各自解码配置看待。RTF 为总处理时间除以混合语音总时长，小于 1 只说明在该硬件上的离线速度，响应等待仍有数百毫秒。

### 对齐、门控、条件深度与单说话人保持的消融

#### 隐藏状态对齐、门控与多深度条件

消融需要分清训练轮次与目标作用。隐藏状态对齐的两种配置都在原混合分支上训练 10 个轮次，保留转录交叉熵和输出蒸馏，只加减对齐损失；门控对比则都运行完整两阶段，把门控后的残差改为直接相加投影后的交叉注意力上下文。下表同时列目标说话人 WER 与单说话人 WER，二者都以越低越好，表中分组“隐藏状态对齐” 和“参考门” 用于区分对照，本身不作为额外交付系统。

| Configuration | Target-speaker WER (%) ↓ | Single-speaker WER (%) ↓ |
| --- | --- | --- |
| Hidden-state alignment |  |  |
| Without alignment | 17.48 | 9.21 |
| With alignment | 11.64 | 4.34 |
| Reference gate |  |  |
| Ungated | 11.55 | 2.74 |
| Gated | 10.67 | 2.72 |

不加隐藏状态对齐时，目标 WER 为 17.48%、单说话人为 9.21%；加入后在 10 轮混合训练结束时降为 11.64% 与 4.34%，分别低 5.84 和 4.87 个百分点。单说话人测试没有竞争声，原文认为这还说明对齐让学生状态更接近冻结后端熟悉的目标表示形态，同时改善混合下的目标选择。门控对比中，直接加交叉注意力上下文的未门控版得到 11.55% 目标 WER 与 2.74% 单说话人 WER；加门控后目标 WER 再低 0.88 个百分点到 10.67%，单说话人从 2.74% 变为 2.72%，故门控主要改善混合下的参考利用，同时维持单人识别。

下一步固定多深度与单点更新的比较条件。各单点变体只保留卷积前端之后、第 7 块之后或第 13 块之后的一次门控更新；若放在第 13 块，就在第一次对齐损失前施加。它们都用完整编码器和 10 个轮次训练，并以混合目标及在 \(L_{12}\)、\(L_{18}\) 和输出处的对齐为损失；全局批大小通常为 24，但前端单点变体与第 7 块变体的前 4 个轮次使用批大小 8。多深度结果取自刚才的对齐对比，因此下表列的是第一阶段目标 WER，单说话人保持阶段另见相关对照。

| Conditioning position | Target WER (%) ↓ |
| --- | --- |
| Front end only | 16.14 |
| L6 only | 15.96 |
| L12 only | 25.64 |
| Multi-depth (Table V) | 11.64 |

只在卷积前端后更新时目标 WER 为 16.14%，只在第 7 块后更新为 15.96%，两者接近；把唯一一次更新推迟到第 13 块后则升至 25.64%，原文说额外错误主要来自插入。多深度条件把 WER 降到 11.64%，优于任一单点，说明仅刷新一次参考身份不够，早注入与在表示演化中多次回查同时重要。这张表只给目标 WER，各深度对单说话人识别的贡献需由其他对照判断；原文也未细列替换、删除和插入错误的具体计数。

#### 单说话人目标与联合训练顺序

为分离单说话人保持目标和单纯延长训练，原文从同一个第一阶段模型出发，再训练 3 个轮次。只在混合语音上继续训练时，目标 WER 从第一阶段的基准降到 10.97%，单说话人 WER 为 4.74%；加上单说话人辅助目标后，目标 WER 为 10.67%、单说话人为 2.72%。因此单说话人 WER 的 2.02 个百分点改善来自辅助目标本身，两种续训时长相同；同时目标 WER 还小幅下降 0.30 个百分点。

训练顺序也有影响。若从初始化起就联合优化混合与单说话人两个目标，原文报告目标 WER 为 10.79%、单说话人 WER 为 2.85%；与先混合 10 轮再加辅助目标的 10.67% 和 2.72% 相比，两者接近，而分阶段略好。这个比较只覆盖报告的一小组配置，多种随机种子的方差或训练成本统计尚未给出，因此应表述为在该设置下分阶段略优，向其他数据规模的推广仍需验证。单说话人评估仍保留同一目标参考，未测试完全不给参考时的识别，因此它验证的是带参考条件下的单人保持。

### 结论边界、部署前提与复现所需条件

证据支持的核心结论是：在给定独立参考语音时，把说话人选择放到编码器表示中，并借助干净目标状态对齐，可在省去波形重建的条件下改善重叠语音目标识别，并把同一编码器直接用于冻结后端的短答案口语问答。收益覆盖 Libri2Mix 模拟混合、REAL-T 英文真实会话和 TA-SQA 两种设置；单说话人识别只比原始 MiniCPM 高 0.42 个百分点。所有语音任务均为英语，TA-SQA 使用合成音色与 SQuAD 提取式答案，向多语种、长生成式回答或其他语言后端的推广仍需验证。

方法成立依赖两项前提。第一，推理时必须有一段来自目标说话人的独立参考；Libri2Mix 的参考长 1.29 至 5.00 s，真实注册语音对极短、强噪或重叠参考的适用性尚未测试，而把混合自身当参考会得到 65.03% 的混合 WER。第二，训练需要混合语音与时间对齐的干净目标语音来提供教师状态和词分布，还需要同一说话人的单说话人样本做保持；缺少干净目标配对、只靠自然重叠录音直接训练的效果尚未证明。REAL-T 的迁移未做额外适配，这不等于在 REAL-T 上微调过。

部署代价也不能只看目标 WER。每次请求都重新处理参考并执行四处条件块；在单块 H100、批大小 1 的离线测量中，语音前端仍需 32.95 ms，完整识别平均 620.79 ms、RTF 为 0.0731。直接口语问答虽比先转录再文本问答少约 70% 的 TFLOPs，EM 却从 77.05% 降到 70.08%。此外，主结果使用一条随机种子训练，置信区间反映测试样本或配对样本的重采样不确定性，并非训练多次的方差；REAL-T 表也未给逐系统 CI。选择成功目前主要由自动 WER、EM 与 Token F1 支持，人工听感或人工答题质量评价尚未包含。

复现还受模型与材料公开状态限制。所给材料没有给出 TS-Encoder 可核实的作者代码、训练权重或演示链接，也没有可据以确认可直接运行作者系统的下载信息；原文虽引用 Libri2Mix、SQuAD、REAL-T、Kokoro-82M 与 MiniCPM-o 4.5 等外部资源，但这不等于 TS-Encoder 本身已公开。复现至少要取得冻结的 Whisper 编码器与 MiniCPM-o 4.5 语言后端、带配对干净目标的 Libri2Mix train-460、参考音频及两阶段训练配置；所给材料未见附录，训练总时长、卷积前端帧移、语言输入序列长度和具体运行脚本均未披露，需以作者后续公开材料或原文附录为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部语音为 16 kHz 单声道；TA-SQA 两路同时开始，不做裁剪或时长拉伸，并在 0 dB 活跃语音信干比下混合；Libri2Mix 测试混合的信干比第 5 与第 95 百分位为 -7.4 和 +7.4 dB，参考时长 1.29 至 5.00 s，均值 3.64 s，中位数 3.61 s；REAL-T 片段最长 30 s，平均约 50% 重叠。原文未披露卷积前端帧移、窗长、码率或流式前瞻；32.95 ms 是离线单条前端延迟。
- **训练与评测数据**：训练使用英文 Libri2Mix train-460，共 129,400 个目标说话人训练样本与 6,000 个开发样本；先进行 10 轮混合语音目标训练，再进行 3 轮加入单说话人保持目标的训练。评测包括 Libri2Mix 测试 3,000 个混合对应的 6,000 个目标试验、REAL-T 英文 1,270 个试验，以及 TA-SQA Control 的 3,000 个混合、6,000 个样本和 Context 的 800 个混合、1,600 个样本。
- **算力与训练耗时**：训练使用 4 块 H100 GPU、BF16 计算、全局批大小 24、随机种子 1234；原文未报告训练总时长或总耗电。推理与耗时测量使用单个 80 GB H100、批大小 1，独立预热后重复计时 3 次，包含设备同步、特征准备与设备传输，不含模型加载和磁盘读取。
- **核心超参数与配置**：AdamW，编码器学习率 0.000001，条件模块学习率 0.0001，权重衰减为 0，梯度裁剪阈值 1.0，全局批大小 24，BF16；知识蒸馏温度 2，三层对齐权重 0.10、0.40、0.50，交叉熵权重 0.05，蒸馏权重 0.20，单说话人蒸馏权重 0.20，第二阶段单说话人总权重 0.20，每帧归一化极小量 0.00001；编码器有 24 个 Transformer 块，条件点位于卷积前端后及第 7、13、19 块后。原文未给出隐藏维度 D 与前端帧移，方法使用连续隐藏表示而不设离散码本。
- **推理速度与部署开销**：单块 H100、批大小 1 的离线测量中，语音前端为 32.95 ms、198.34 GMACs，完整自动语音识别平均 620.79 ms、RTF 0.0731；对照级联分别为 178.24 ms、502.05 GMACs、837.40 ms、0.0986。TA-SQA Control 的直接语音问答约 4.38 TFLOPs/试验，先转录再文本问答为 14.76 TFLOPs/试验。原文未披露流式或前瞻延迟。
- **开源产物与协议状态**：所给材料未给出 TS-Encoder 可核实的作者代码、模型权重、专项数据发布或演示链接；原文引用的 Libri2Mix、REAL-T、SQuAD、Kokoro-82M、MiniCPM-o 4.5 等属于外部资料，不能据此认定作者已公开本系统。
- **附录与补充材料要点**：所给材料未见附录，因而未见额外实现细节、训练总时长、帧移与维度设置，也未见补充错误分析表。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33382v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Libri2Mix 目标 WER 为 10.67%，低于 WeSep-BSRNN 的 12.53% 及编码器微调版的 12.00%，且隐藏状态对齐与参考门控均设有同条件配对消融。

- 核心优势：固定混合并切换参考时，91.90% 的混合和 95.92% 的单试次输出偏向参考指定说话人；TA-SQA 的 Control 与 Context 均高于所列 WeSep 级联并报告置信区间。

- 核心优势：单张 H100、批大小 1 实测前端时延由 178.24 ms 降至 32.95 ms，完整 ASR 时延由 837.40 ms 降至 620.79 ms，RTF 由 0.0986 降至 0.0731。

- 主要短板：论文未提及本文代码仓库、TS-Encoder 训练权重或 TA-SQA 公开获取方式，且无未来发布承诺，独立复现缺少核心产物。

- 主要短板：单说话人 WER 2.72% 高于原 MiniCPM-o 4.5 的 2.30%，Context EM 56.75% 仍低于干净目标输入的 59.00%，REAL-T 平均 WER 也仍达 65.36%。

- 主要短板：训练与多数消融局限于英文 Libri2Mix 两说话人条件，REAL-T 未按会议来源、说话人数或重叠比例拆分，也未验证其他语言后端。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
