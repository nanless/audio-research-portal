---
title: "TokenMapper: A Step Toward Interoperable Speech Token Translation"
date: 2026-11-28
draft: false
description: "针对不同神经音频编解码器词表互不相通的问题， TokenMapper 用共享编码器加方向条件与分向输出头实现单多码本记号直译，在 LibriSpeech 与 VCTK 上把跨模型词错误率控制在接近原生重建 2.56 至 6.83 个百分点内并带来 4.8% 至 94.5% 的离线延迟下降但多码本细粒度音质仍有明显损失。"
tags: ["Transformer", "语音", "语音离散词元化"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不同语音记号器之间直接翻译记号而不经过波形"
paper_digest_original_title: "TokenMapper: A Step Toward Interoperable Speech Token Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.100"
paper_digest_workbench_source_sha256: "4a2c63bf96cd9955036204e423df17ce283092b609af4721fbd18519da4bbe93"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.100/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.100.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音离散词元化"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对不同神经音频编解码器词表互不相通的问题， TokenMapper 用共享编码器加方向条件与分向输出头实现单多码本记号直译，在 LibriSpeech 与 VCTK 上把跨模型词错误率控制在接近原生重建 2.56 至 6.83 个百分点内并带来 4.8% 至 94.5% 的离线延迟下降但多码本细粒度音质仍有明显损失。"
paper_digest_reader_sections: [{"heading":"词表碎片化迫使跨模型通信绕行波形桥","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享编码器加方向条件实现单多码本互译","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四项相加嵌入与三类路由决定结构对齐方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语义保持接近原生重建多码本间最难","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"人工听测跟随自动预测延迟收益高度依赖方向","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"方向条件与序列建模缺一不可简单映射近乎失效","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"同速率配对假设限定适用边界与复现要点","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tal Kozakov"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tal Rosenwein"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Eliya Nachmani"}]
paper_digest_abstract_sha256: "d3c62a24846d12442576ffe37d83e0e37aff965839d7cb3456f001ad49446ca1"
paper_digest_sidecars: {"citation.bib":{"sha256":"853b38aeed3f845838b439a98720c690f97756aac8498c68a417ded2718e20af","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a15385c965f8d4cd6f79ccd/citation.bib"},"citation.json":{"sha256":"19eb0bec24bafea5eec35dbef20a2b1e13afc217173ab6507a459248969cd3d7","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a15385c965f8d4cd6f79ccd/citation.json"},"citation.ris":{"sha256":"3ca83fe75ed3b05a68346c5257e04667c1c2d2ab67763c349793aa2ac6c2a245","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a15385c965f8d4cd6f79ccd/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1e74ec06c222df5e7d1e7a49733411c8902f5c12edfb500394c7c0d084d78047","url":"/audio-research-portal/client/papers/2026-11-28/conference-7a15385c965f8d4cd6f79ccd/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.100"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.100"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.100"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.100/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.100.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a557be285cc96c0b10fb5b1dc177095c2e00369e28720cab28c181950acd9e95"
paper_digest_api_reader_plan_sha256: "3673dbdaffed2774f539a5462c68ec828bfa23234aaabe9f7523f5a369c9280e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4f5fb1b6b24ba9befc69a9c51a6c8a28ee47f08efc4d9e2b49f7f7f2003f0c48"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e3355af4074f4fafa34a982533035bd23d964ca1e81d5b71966d1b77f271a8ce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1f36edb809d84e962cb77cb65d614344c96b7c5fcede4f6bd9d1f4803073e40b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ad723b1b12f37d8498867da8bd7e4f73145d308917c24728f75b3d365c01d374"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 不同语音记号器之间直接翻译记号而不经过波形

> 英文题目：*TokenMapper: A Step Toward Interoperable Speech Token Translation*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.100`
> DOI：`10.18653/v1/2026.findings-aacl.100`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.100/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.100.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Tal Kozakov：机构信息未能从会议 PDF 纯文本可靠映射
- Tal Rosenwein：机构信息未能从会议 PDF 纯文本可靠映射
- Eliya Nachmani：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 神经音频编解码器将语音波形压缩为离散词元序列，但不同编解码器的词表大小与码本结构互不兼容，同一段语音经 GLM-4-Voice 单码本与 Moshi（MiMi）或 DualCodec 的 8 码本残差向量量化编码后无法直接互读。常规跨模型传递须经源端解码为波形再由目标端重编码，该波形桥接链路引入额外合成与编码开销并可能累积信息损失，难以支撑会话语音代理等多模型协作场景。论文聚焦同等有效词元速率下的可行性，源与目标序列共享时间长度 T 而码本数 CA 与 CB 及词表可以不同，目标是在离散域内直接完成结构失配映射。

**核心思路与方法架构：** 与波形桥接保留源编码器与目标解码器而中间经波形中转的最接近基线相比，TokenMapper 的实质增量是用可学习的方向感知离散映射替代中间波形合成与重编码，源与目标分词器本身不再训练。单条语音经源分词器得到 CA × T 个离散词元，逐词元映射为词元嵌入并叠加位置嵌入、码本嵌入与方向嵌入 ωA→B，其中 D 为编码器隐维度，T 为共享时间长度，CA 与 CB 分别为源与目标码本数。叠加表示送入 4 层共享 Transformer 编码器，仅在时间轴做自注意力而保持码本通道独立，输出经方向相关路由函数送入目标专用输出头，再经单层 Transformer 头与线性层产生目标词表上的对数几率分布，取最大值对应词元 ID 后由目标解码器合成波形，训练以全部目标码本与时间步的交叉熵为目标，推理为离线整句处理。路由按结构分四种，单到单取恒等，多到单在码本维做注意力池化，多到多将第 1 码本共享基流与对应通道拼接后送各目标头，单到多将单流广播复制到全部目标码本，从而在不引入时间对齐模块的前提下处理单码本与多码本失配。

**关键实验与核心代价：** 在 LibriSpeech test-clean 上以词错率（Word Error Rate, WER ↓，越低越好）衡量可懂度，原生重建为 3.29% 至 4.75%，6 个跨模型翻译为 5.85% 至 9.98%，其中 GLM→DualCodec 为 5.85%，高于原生 DualCodec 的 3.29%，DualCodec→Moshi 为 9.98%，高于原生 Moshi 的 4.02%，VCTK 上呈现同向趋势。感知质量以人工平均意见分（Mean Opinion Score, MOS ↑，越高越好）与神经代理指标 UTMOS（自动平均意见分预测 ↑，越高越好）共同衡量，LibriSpeech 原生 UTMOS 为 2.93 至 3.32，跨模型为 1.98 至 3.24，译入 GLM 的两方向为 3.24 与 3.16，接近原生 GLM 的 3.27，32 名参与者的人工 MOS 中译入 GLM 为 4.39 与 4.36，接近原生 GLM 的 4.50，而 DualCodec→Moshi 为 2.29，低于原生 Moshi 的 3.08，与 UTMOS 同向变化且具备人工听测而非仅依赖代理指标。离线整句时延在 NVIDIA RTX 6000 GPU 上测量，波形桥接全链路与 TokenMapper 链路相比降低 4.8% 至 94.5%，最大单句节省达 972.3 ms，对应 GLM→DualCodec 从 1029.2 ms 降至 56.9 ms，方向依赖明显。主导收益的消融显示方向条件与专用输出头不可或缺，如 GLM→Moshi 去除方向嵌入后 WER 从 9.31% 升至 57.62%，Moshi→GLM 改用共享单头后从 8.55% 升至 83.01%，替换为 4 层多层感知机头或跨码本注意力同样大幅退化，证实序列建模与结构对齐的代价集中于声学细节而非语义完全丢失。

**适用边界与深读导览：** 结论仅在 3 种同速率英语朗读语音分词器、6 个有序方向、配对同语句监督与离线整句解码条件下成立，未覆盖不同帧率、可变速率、音乐到语音强域偏移与流式实时部署，新增分词器适配与残差声学细节恢复仍待验证。在线附录提供原生重建与跨模型翻译音频示例，可对照试听同一语句在不同目标解码器下的质量差异，本文不代述听感。需深究目标函数与路由公式可查阅方法章节的式 1 至式 9 与图 2 至图 3，需核对消融与频谱残差行为可查阅消融表格与附录 G 的 Mel 频谱示例。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 词表碎片化迫使跨模型通信绕行波形桥

神经音频编解码器把连续语音压缩为离散记号序列，方便与语言模型衔接。从残差向量量化到单码本统一记号器不同路线在词汇量与码本数量上持续分化。同一段语音在不同模型中对应完全不同的整数序列，彼此无法直接解读。这种碎片化在会话语音智能体与语音到语音翻译中尤为突出，跨模型传递被迫绕行波形。

要理解绕行带来的代价可以先看两种跨模型通信路径的对比示意。上排展示传统波形桥接，下排展示直接记号翻译。图中用苹果与橙子区分两种词表，箭头标出编码解码与映射位置。沿箭头观察即可抓住本文要解决的核心矛盾，这种可视化把延迟与信息损失的来源落在是否经过中间波形上。

[![原论文 Figure 1：Comparison between conventional waveform bridging and the proposed TokenMapper framework for…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-1.png)

*论文图 1：传统波形桥接与直接记号翻译两种跨模型通信路径对比（原论文 Figure 1）。*

像素显示上排从左侧输入波形出发，经模型 A 音频编码器得到红色苹果记号，经语音模型后再经音频解码器回到中间波形。中间波形再送入模型 B 音频编码器变为橙色记号经语音模型与解码器得到输出波形。下排在模型 A 输出苹果记号后直接经 TokenMapper 变为橙色记号，跳过了中间波形合成与重编码。两排左右两端波形图标相同，差异集中在中段是否出现波形重建。

本文把任务定义为有监督的记号到记号翻译。源记号张量记为 \(C_A\) 个码本在 \(T\) 个时刻上的整数矩阵，目标记号为 \(C_B\) 个码本在相同时刻上的矩阵。当前设定要求共享有效时间速率因此每个源时刻对应一个目标时刻监督。实验覆盖单码本的 GLM 与 8 个码本的 Moshi 及 DualCodec 共 6 个有序方向。词汇量与码本结构可以不同但时间速率必须一致这是可行性验证的前提。

### 共享编码器加方向条件实现单多码本互译

与最近的残差量化路线相比本文保留原始记号器与解码器不变，新增一个可学习的翻译模块。核心增量包括共享的 Transformer 编码器方向嵌入向量与按方向区分的输出头。编码器为 4 层隐藏维度为 256 的结构输出头为单层 Transformer 加线性投影。训练冻结原始编解码器只更新翻译模块。原文未披露采样率帧率与码率等信号规格因此 1 秒样本的具体帧数只能以符号 \(T\) 表示。

要跟踪 1 秒音频的端到端张量流可以先看整体流程示意。左端为输入波形与源记号器中段为编码器与输出头右端为目标解符号器与输出波形。记号用 \(t_i^j\) 表示其中 \(j\) 为码本序号 \(i\) 为时刻序号。沿从左到右的箭头即可看清形状变化与汇合位置此导读为理解分支维度打下基础。

[![原论文 Figure 2：Overview of the TokenMapper pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-2.png)

*论文图 2：源记号经共享编码器与分码本输出头变为目标记号的流程（原论文 Figure 2）。*

像素显示左侧源记号为单行 4 个蓝色方块经 Transformer 编码器后进入多行输出头再经箭头汇入右侧 4 行橙色目标记号。以 GLM 到 DualCodec 为例源形状为 \(1 \times T\) 经嵌入得到 \(1 \times T \times 256\) 编码后仍为 \(1 \times T \times 256\)。广播到 8 个目标码本后每个分支经输出头预测各自词表上的对数几率。目标侧形状为 \(8 \times T\) 再经目标解码器回到波形。多到单方向则反向汇聚为单流。

训练在全部目标码本与全部时刻上求交叉熵之和填充位置经掩码排除不参与损失与选型。同一语句用不同记号器分别编码并按语句标识配对得到监督对。推理时源波形经源编码器得到整数记号经翻译模块取最大对数几率得到目标记号再经目标解码器合成。整个过程为离线整句非自回归逐码本并行预测原文未报告流式部署与实时系数。

### 四项相加嵌入与三类路由决定结构对齐方式

每个离散记号先查表得到 256 维记号嵌入再与位置嵌入码本嵌入和方向嵌入相加。位置区分时刻码本区分通道方向区分翻译方向。四者维度相同可直接相加得到 \(C_A \times T \times 256\) 的输入张量。编码阶段对每个码本通道独立做时间自注意力不跨码本交互。这种保持码本结构的设计是后续路由的基础也为消融留下对照。

3 类结构失配需要 3 种不同的路由策略。左图为单到多广播中图为多到单汇聚右图为多到多拼接。灰色竖条标出广播汇聚与上下文拼接操作橙色方块表示编码后特征。先看箭头分支数量再看汇合公式即可理解维度变化此导读有助于抓住维度对齐要点。

[![原论文 Figure 3：Direction conditioned encoder to codebook routing schemes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-3.png)

*论文图 3：单到多广播多到单汇聚与多到多拼接三种路由策略（原论文 Figure 3）。*

像素显示左路单个橙色块经广播变为上下两个相同块对应复制到全部目标码本。中路多个橙色块经竖条加权求和变为单个块竖条上标注跨码本求和式权重经学习得到且和为 1。右路多个输入块经竖条变为多组双块每组由共享首码本流与对应通道拼接而成。首码本通常承载高层语义因此被选为共享上下文。这种设计把层级先验显式注入路由而非让模型自行发现。

路由结果送入按方向区分的输出头每个目标码本对应一个单层 Transformer 加线性投影。不同方向使用不同输出头参数编码器则共享并受方向嵌入调制。损失对每个目标码本的预测分布求交叉熵并在时间与码本上求和。后续消融显示去掉方向条件或共用输出头会导致词错误率急剧上升说明结构对齐不可省略序列建模同样关键。

### 语义保持接近原生重建多码本间最难

评测在 LibriSpeech 测试集与 VCTK 上进行前者录音条件一致后者含 110 位说话人与多种口音。源音频经源记号器编码翻译后再经目标解码器合成。对角线为同记号器原生重建非对角线为跨模型翻译。词错误率经 Whisper large-v3 转写并去除标点与多余空白后计算。感知质量以 UTMOS-v2 预测为主并辅以人工听测。延迟在 NVIDIA RTX 6000 GPU 上测得为离线整句路径耗时。

先看 LibriSpeech 上的词错误率主表对角线为原生重建非对角线为 6 个翻译方向。数值越低表示语义保持越好。该表保留全部原生基线与全部可运行方向可直接比较差距。为公平起见所有方向使用同一翻译模块与同一解码流程仅源与目标记号器不同。

| WER (%) (↓) | GLM | Moshi | DualCodec |
| --- | --- | --- | --- |
| GLM | 4.75 | 9.31 | 5.85 |
| Moshi | 8.55 | 4.02 | 7.91 |
| DualCodec | 8.34 | 9.98 | 3.29 |

LibriSpeech 上原生重建为 3.29% 至 4.75% 跨模型翻译为 5.85% 至 9.98% 绝对差距为 2.56 至 5.96 个百分点。最强为 GLM 到 DualCodec 的 5.85% 仅高于原生 DualCodec 重建 2.56 个百分点。最弱为 DualCodec 到 Moshi 的 9.98% 提示多码本残差层级间更难对齐。原文 Table 2 另报告 VCTK 上跨模型为 7.95% 至 9.92% 差距为 2.96 至 6.83 个百分点趋势一致。

再看 LibriSpeech 上的 UTMOS 预测分值越高表示预测自然度越好。该表同样保留原生重建与 6 个翻译方向可与词错误率对照。进入单码本目标与进入多码本目标的差异在此更为明显下段将量化方向差异。

| UTMOS (↑) | GLM | Moshi | DualCodec |
| --- | --- | --- | --- |
| GLM | 3.27 | 2.10 | 2.70 |
| Moshi | 3.24 | 2.93 | 2.85 |
| DualCodec | 3.16 | 1.98 | 3.32 |

LibriSpeech 上原生 UTMOS 为 2.93 至 3.32 跨模型为 1.98 至 3.24 退化为 0.03 至 0.95。进入 GLM 的 2 个方向达 3.24 与 3.16 接近原生 3.27 说明单码本目标更易恢复。进入 Moshi 的方向偏低 DualCodec 到 Moshi 仅 1.98 为最低。原文 Table 4 另报告 VCTK 上进入 GLM 达 3.38 与 3.33 接近原生 3.39 而 DualCodec 到 Moshi 仅 1.95 仍为最低。语义转移比细粒度声学细节更稳健这是本节的核心判断。

### 人工听测跟随自动预测延迟收益高度依赖方向

人工听测用 15 个样本覆盖 6 个方向各 2 条加 3 条原生目标重建。32 位参与者在安静环境用耳机按 1 至 5 分评价仅判断听感质量。对角线仍为原生目标重建可作为该目标可达上限。延迟对比波形桥接全路径与翻译路径前者含源侧波形合成与目标侧重编码后者跳过这两步。这种口径度量的是离线传输耗时而非流式部署延迟。

先看人工平均意见分主表分值越高表示听感越好。该表保留全部原生基线与全部翻译方向可与 UTMOS 趋势对照。所有样本对应同一句话的不同系统输出参与者不知系统标识只评价听到的质量。这种设计把比较锚定在目标记号器自身上限而非原始干净录音。

| MOS (↑) | GLM | Moshi | DualCodec |
| --- | --- | --- | --- |
| GLM | 4.50 | 2.93 | 3.03 |
| Moshi | 4.39 | 3.08 | 3.01 |
| DualCodec | 4.36 | 2.29 | 3.76 |

人工结果与自动预测趋势一致进入 GLM 的翻译达 4.39 与 4.36 接近原生 4.50。进入 Moshi 更难 DualCodec 到 Moshi 从原生 3.08 降至 2.29 为最低。进入 DualCodec 居中为 3.03 与 3.01 低于原生 3.76。人工听测样本量有限但方向排序与 UTMOS 相同增强了结论可信度。

再看离线端到端延迟对比波形桥接含四步翻译路径含三步单位均为 ms。该表列出 6 个方向的基线耗时翻译耗时节省毫秒数与相对降幅。最大收益与最小收益相差超过一个数量级下段将解释方向依赖。

| Direction | Base | TM | ∆ms | ∆% |
| --- | --- | --- | --- | --- |
| Moshi→GLM | 800.9 | 755.3 | 45.6 | 5.7 |
| GLM→Moshi | 802.4 | 52.0 | 750.4 | 93.5 |
| Moshi→DualCodec | 280.6 | 35.3 | 245.3 | 87.4 |
| GLM→DualCodec | 1029.2 | 56.9 | 972.3 | 94.5 |
| DualCodec→Moshi | 283.4 | 253.9 | 29.5 | 10.4 |
| DualCodec→GLM | 1027.6 | 978.8 | 48.8 | 4.8 |

6 个方向上翻译路径均快于波形桥接相对降幅为 4.8% 至 94.5% 节省时间为 29.5 ms 至 972.3 ms。最大收益在 GLM 到 DualCodec 从 1,029.2 ms 降至 56.9 ms 节省 972.3 ms。当基线被神经解码主导时收益巨大当两侧记号器耗时均衡时收益收窄至 4.8% 与 5.7%。这说明收益来自跳过源侧波形合成与目标侧重编码而非翻译模块本身极快使用时需按方向分别评估。

### 方向条件与序列建模缺一不可简单映射近乎失效

消融覆盖 3 个代表性方向单到多用 GLM 到 Moshi 多到单用 Moshi 到 GLM 多到多用 Moshi 到 DualCodec。对比项包括去掉方向嵌入共用单一输出头改用 4 层全连接投影头跨码本注意力与全上下文拼接。评价仍用词错误率与 UTMOS 前者越低越好后者越高越好。另有仅用局部映射的监督记号域基线与冻结编码器适配新目标的初步实验可检验必要性。

在看具体退化数值前可以先看方向嵌入的二维投影。该图横轴为第一主成分纵轴为第二主成分 6 个方向各为一个点。右上聚集 GLM 为源的 2 个方向底部聚集进入 GLM 的 2 个方向左上为多码本间方向。若嵌入坍缩为一点则方向条件无用分离则说明学到方向相关结构此导读明确了观察重点。

[![原论文 Figure 4：PCA projection of the learned direction embeddings for the six main TokenMapper directions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3963a470b704/figure-4.png)

*论文图 4：六个翻译方向嵌入经主成分降维后的二维分布（原论文 Figure 4）。*

像素显示 6 个点分布在紧凑但非重合的区域中 GLM 到 DualCodec 与 GLM 到 Moshi 位于右侧正半轴 Moshi 到 GLM 与 DualCodec 到 GLM 位于底部负半轴 Moshi 到 DualCodec 与 DualCodec 到 Moshi 位于左侧。进入 GLM 的两点在第二主成分上分离以 GLM 为源的两点在第一主成分上偏正。这种组织与单多码本不对称有关但原文强调仅为诊断性证据。

原文 Table 7 显示去掉方向条件后 GLM 到 Moshi 从 9.31% 升至 57.62% 共用输出头更升至 88.82% 改用全连接头达 74.23%。多到单方向去掉方向条件从 8.55% 升至 33.52% 共用输出头升至 83.01% 引入跨码本注意力升至 18.86%。多到多方向去掉方向条件从 7.91% 升至 77.21% 全上下文拼接升至 26.79%。简单局部映射基线在 6 个方向上词错误率达 97.6% 至 100% 且 UTMOS 低至 0.71 至 1.68 表明序列与码本结构建模不可少。

冻结编码器仅训练新 XY 输出头 30 个轮次的初步实验也显示可接近原生目标。GLM 到 XY 从原生 3.03% 升至 6.23% Moshi 到 XY 为 8.21% DualCodec 到 XY 为 8.95% UTMOS 分别为 2.82 与 2.97 与 3.01 接近原生 3.31。这支持编码器与输出头分离的架构选择但尚非普适证明。综合来看方向条件与序列建模缺一不可。

### 同速率配对假设限定适用边界与复现要点

当前结论成立的前提是共享有效时间速率与成对监督。源与目标序列长度均为 \(T\)，可在相同时刻做一对一监督，记号器之间仅在词表大小与码本数量结构上存在差异，记作 \(C_A \times T\) 到 \(C_B \times T\) 的映射。若帧率不同或为可变速率，则需额外时间对齐模块，原文仅在附录讨论重采样插值、单调注意力、基于连接时序分类的语音识别对齐、源目标交叉注意力以及类似快速语音合成的时长方差适配等思路，并未在本轮实验中实现。

方法依赖同一语句经不同记号器分别编码并按语句或文件标识配对，不需重训原始模型，但需获取记号器检查点。版本变更或新增目标需适配输出头，这是部署前必须确认的依赖。附录还指出这种配对需求在记号器版本变化时可能需要重新适配，弱配对或半监督目标被列为后续降低依赖的方向，但同样未在本轮验证。

实验仅覆盖 3 种记号器与 6 个方向，含 1 种单码本与 2 种 8 码本残差结构。未覆盖音乐到语音等强域偏移，也未验证流式部署。细粒度声学恢复仍是短板，DualCodec 到 Moshi 在客观感知分与人工平均意见分（MOS）上均明显低于原生。定性频谱分析显示主体时序与谐波结构保留，但在高频区域与谐波锐度上差异更明显，VCTK 上的稳健性不等于完全域外泛化，不能外推到未测条件。

路由按源与目标码本数量区分 4 种情形，分别对应单到单、单到多、多到单与多到多。单到单为恒等传递，单到多为复制广播，多到单为注意力池化，多到多为基底拼接。这种划分使共享编码器只需在时间轴建模，而结构差异交由方向相关输出头承担，避免跨码本注意力打乱残差层级，也为新增目标时仅训练新头留下接口。

训练目标为全部目标码本与全部时刻上的记号级交叉熵，填充位置由时间掩码排除，不参与损失与验证选型。所有方向共享受方向向量调制的编码器，各方向拥有各自输出头。方向向量标明源到目标的变换身份，与记号嵌入、位置嵌入与码本嵌入相加后送入编码器，使同一主干能区分 6 个有序方向而不混淆词表与码本深度差异。

#### 配对构建与训练选型

配对构建上，同一波形分别送入 GLM、Moshi 与 DualCodec 的记号器，GLM 输出 \(N^{1 \times T}\) 的单码本序列，Moshi 与 DualCodec 输出 \(N^{8 \times T}\) 的 8 码本残差序列，按语句标识对齐为监督对 \(X, Y\)。填充掩码沿时间轴构建，在记号级交叉熵与验证选型中均排除填充位置，避免长短不一的语句引入偏差。输入表示为记号嵌入、位置嵌入、码本嵌入与方向嵌入之和，方向嵌入标明源到目标的变换身份，编码器仅在时间轴做自注意力，保持码本通道独立。

训练沿用统一配置，共享编码器为 4 层 Transformer 结构，隐藏维度 \(D = 256\)，注意力头数为 8，输出头为单层 Transformer 加线性映射，优化器为 Adam，批大小为 32，学习率为 \(5 \times 10^{-4}\)，训练 600 个轮次。留出 LibriSpeech 训练集的 10% 作固定验证集，按最低验证交叉熵选择检查点，再在 LibriSpeech 测试集与 VCTK 上评测。目标侧码本数决定损失求和范围，方向相关输出头分别承担单到单、单到多、多到单与多到多的路由分工，广播、注意力池化与拼接基底流各有对应。

新增目标的轻量适配沿用同一思路，冻结已训编码器，仅训练新目标输出头。原文以 XY 记号器为例仅训练新头 30 个轮次，词错误率与感知分接近原生上限的程度与主实验趋势一致。这种解耦说明共享编码承担跨记号器的可迁移结构，目标相关头承担词表与残差层级的细节，二者分工使扩展不必重训全模型，但仍需成对数据与检查点支持。

#### 评测执行与延迟度量

可懂度转写用 Whisper large-v3，假设与参考均去除标点并统一空白后计算 WER，使其贴近 LibriSpeech 转写格式。感知质量以 UTMOS-v2 为主，人工试听以 32 名参与者在安静环境下用耳机按 1 分到 5 分打分，共用 15 段音频，其中 12 段覆盖 6 个方向各 2 段，另 3 段为对应目标记号器的原生重建。转写与感知相互补充，分别考察语义保持与听感自然度，比较基准是目标记号器自身可达上限，而非原始干净录音，从而分离目标上限与映射引入的差异。

延迟比较的是离线整句传输路径，波形桥接路径含源编码、源解码、目标编码与目标解码，TokenMapper 路径含源编码、映射与目标解码，省去中间源侧波形合成与目标侧重编码。全部测量在 NVIDIA RTX 6000 GPU 上完成，另有仅测映射模块的统计，预先载入源记号张量，计时含搬运、掩码与方向张量构建、前向与取最大索引，经预热与同步后在 128 段语句上重复 3 次取均值，码率按离散码本元素计数，多码本自然包含更多元素。

模块级计时进一步剥离记号器编解码与磁盘读写，仅计量源记号上屏、掩码与方向张量构建、前向与取最大索引的耗时。每个方向在 128 段语句上重复 3 次取均值，并报告均值、标准差、中位数与分位数及按离散码本元素计数的每秒记号数。多码本每时刻元素更多，计数自然偏高，比较时需结合整句传输路径理解，不宜直接跨单多码本对比绝对数值。

#### 工程取舍与扩展边界

工程选型上，若目标为单码本且以可懂度为先，直接翻译已接近原生上限且延迟收益稳定。若目标为多码本残差层级且对音质敏感，需预留声学细节损失并以人工试听复核。新增目标可以先冻结编码器仅训练新输出头做轻量适配，原文以 XY 记号器为例仅训练新头 30 个轮次，展示了区分共享编码与目标相关头的意义，但并未证明可无条件推广到任意新记号器。

方向嵌入的主成分投影显示 6 个方向向量占据紧凑但未坍缩的区域，同源或同目标方向呈现可见结构，单码本源映射与多码本映射有所分离。原文将其定性为诊断性观察，说明方向标识参与了变换区分，而非证明存在通用共享空间。试听时建议对照原生目标重建而非原始干净录音，以合理设定预期，强域偏移、不同速率与流式部署仍需后续工作。

频谱定性部分在 0 Hz 到 8000 Hz 范围内对 6 个方向各展示 3 段语句，每行并列映射重建、原生目标重建与真实录音，并在末列给出随频率平均的对数梅尔谱平均绝对差。3 条曲线分别比较原生与真实、映射与真实、映射与原生，最后一组有助于剥离目标自身重建特性。映射到 GLM 的两组谱图贴合更紧，映射到多码本目标时宽带结构仍在，但细纹理差异更易察觉。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率与通道数等信号规格仅说明三者共享有效时间速率可做一对一时刻监督离线延迟以 ms 计模块级另有每秒记号数
- **训练与评测数据**：训练用 LibriSpeech 训练集其中 10% 作固定验证集评测用 LibriSpeech 测试集与 VCTK 组成 VCTK 含 110 位说话人每人约 400 条录音同一语句经不同记号器编码后按标识配对
- **算力与训练耗时**：训练所用硬件原文未披露延迟评测在 NVIDIA RTX 6000 GPU 上进行含整句端到端路径与仅翻译模块两种口径模块级经预热与同步后重复测量
- **核心超参数与配置**：共享编码器为 4 层 Transformer 隐藏 256 维 8 头输出头为单层 Transformer 加线性投影优化器为 Adam 批大小为 32 学习率为 5 × 10-4 训练 600 个轮次按验证交叉熵选型
- **推理速度与部署开销**：端到端相对波形桥接节省 29.5 ms 至 972.3 ms 相对降幅 4.8% 至 94.5% 翻译模块单步约 2.65 ms 至 4.50 ms 原文未报告流式实时系数与显存占用
- **开源产物与协议状态**：原文提及演示页链接但本次未收到可验证的作者资源绑定不作代码权重数据已公开的断言训练与评测配置在正文与附录中交代较为完整
- **附录与补充材料要点**：附录给出配对构造训练选型与评测细节人工听测方案延迟测量口径冻结编码器适配 XY 目标的初步实验简单局部映射基线时频谱定性分析与速率失配扩展思路

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.100`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.100/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.100.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.100`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出方向嵌入加共享编码器与四分支结构路由及专用输出头的可验证离散域映射架构。

- 核心优势：在LibriSpeech与VCTK完整3×3矩阵中保留全部6个跨模型方向并呈现跨数据集同向趋势。

- 核心优势：32名参与者人工MOS与UTMOS同向且译入GLM接近原生，并附RTX 6000离线端到端时延实测。

- 主要短板：人工MOS仅15个样本每方向2句且未报告置信区间，统计检验与小样本不确定性披露不足。

- 主要短板：仅覆盖3种同速率英语朗读分词器，不处理不同帧率可变速率与流式实时部署，适用边界狭窄。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
