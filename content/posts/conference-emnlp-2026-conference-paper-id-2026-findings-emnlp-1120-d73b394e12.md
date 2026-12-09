---
title: "Improving Speech Generation via Multi-Neighbor Token Prediction for Neural Codec Language Models"
date: 2026-11-30
draft: false
description: "针对独热交叉熵对编解码码本中声学相近邻居与无关标识同等惩罚的失配，本文提出把真值与近邻同视为正集的多邻交叉熵损失，在 S3 标识器上把 LibriSpeech-PC 测试集 WER 从 3.85 降至 2.49 并在 20,000 小时规模保持增益，代价是引入近邻数、权重与起始位置等需调超参与离线近邻计算。"
tags: ["正则化", "语音", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "邻近标识可听相似性与多邻交叉熵对语音合成的改进"
paper_digest_original_title: "Improving Speech Generation via Multi-Neighbor Token Prediction for Neural Codec Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1120"
paper_digest_workbench_source_sha256: "259e5047db36125e3841674ccf0cf7e88d3008df01c40ba821d8fe0adc608761"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1120/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1120.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对独热交叉熵对编解码码本中声学相近邻居与无关标识同等惩罚的失配，本文提出把真值与近邻同视为正集的多邻交叉熵损失，在 S3 标识器上把 LibriSpeech-PC 测试集 WER 从 3.85 降至 2.49 并在 20,000 小时规模保持增益，代价是引入近邻数、权重与起始位置等需调超参与离线近邻计算。"
paper_digest_reader_sections: [{"heading":"独热交叉熵为何与编解码标识的几何结构失配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段语音合成流程与一秒信号的张量走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多邻交叉熵如何把近邻纳入正集","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多邻训练在域内与跨域评测中的增益与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"起始位置与近邻数量为何需要取中间值","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定近邻集合的边界与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University"],"name":"Wenrui Liu"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Qian Chen"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Wen Wang"},{"affiliations":["Zhejiang University"],"name":"Yuxuan Wang"},{"affiliations":["Zhejiang University"],"name":"Haoxiang Wu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Guanrou Yang"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Rui-Chen Zheng"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Weiqin Li"},{"affiliations":["Inspur Data Technology"],"name":"Guo Tao"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Xiangang Li"},{"affiliations":["Zhejiang University"],"name":"Zemin Liu"}]
paper_digest_abstract_sha256: "ef209df9b44e99a03ba747efed24c31e8e90175278a9de076f8ef27d9bd452d2"
paper_digest_sidecars: {"citation.bib":{"sha256":"3ba94ce9ea6a678cbf7410f3646cae3dc402cd066fe41f8a676d7ac8fac582f7","url":"/audio-research-portal/client/papers/2026-11-30/conference-d73b394e12725e69ae66b46f/citation.bib"},"citation.json":{"sha256":"8bee7e43f266442ef8afca7c03143584e8331383e8357822d0a2d5d23b607b1e","url":"/audio-research-portal/client/papers/2026-11-30/conference-d73b394e12725e69ae66b46f/citation.json"},"citation.ris":{"sha256":"00265b2c2329f9323ba23ee5aec9fa456fa1490ecc0601b9b20a0dcb3b0f05d2","url":"/audio-research-portal/client/papers/2026-11-30/conference-d73b394e12725e69ae66b46f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1ef6cf2125f1a012370e4b5b3f4706b002ecb0c33ab641943d7b9d9de0e050f0","url":"/audio-research-portal/client/papers/2026-11-30/conference-d73b394e12725e69ae66b46f/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1120"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1120"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1120"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1120/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1120.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "dd59e0ed8cfcda9c120040675ae1387ad876a0e6a9e2db99a56e1d3f4940c483"
paper_digest_api_reader_plan_sha256: "f34e0a55e78e6715f141b130996035e15d22bfb500c91a5d9a8e1cb5a8d1def8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b4402195c5930abed0ea1406cb3a3a842c254e4dbd878b7e01f599f79286185c"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e851e1a1436d3fdce058f47647b4ec6c3f7622ebc81b557f44b610288e486fe4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "24774a776e2ec01a833d752e0afc7c2c81114fbc9e929904dc09915b94c47bca"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87b9f0671b95ecb2a0c3c55d22a778a462fc16830e0aef4994db0ce038acef4e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.regularization","label":"正则化"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "正则化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 邻近标识可听相似性与多邻交叉熵对语音合成的改进

> 英文题目：*Improving Speech Generation via Multi-Neighbor Token Prediction for Neural Codec Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1120`
> DOI：`10.18653/v1/2026.findings-emnlp.1120`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1120/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1120.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[正则化](/audio-research-portal/papers/?concept=method.regularization)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Wenrui Liu：Zhejiang University
- Qian Chen：Alibaba Token Hub, Alibaba Group
- Wen Wang：Alibaba Token Hub, Alibaba Group
- Yuxuan Wang：Zhejiang University
- Haoxiang Wu：Zhejiang University
- Guanrou Yang：Shanghai Jiao Tong University
- Rui-Chen Zheng：Alibaba Token Hub, Alibaba Group
- Weiqin Li：Alibaba Token Hub, Alibaba Group
- Guo Tao：Inspur Data Technology
- Xiangang Li：Alibaba Token Hub, Alibaba Group
- Zemin Liu：Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 编解码器语音合成以文本为输入，以波形为输出，中间经神经音频编解码器离散化为语音词元序列，再由编解码语言模型自回归预测词元，最后由解码器重建波形。主流做法沿用文本大模型的标准交叉熵（Cross-Entropy，CE）目标，将正确词元视为唯一正例，对所有非目标词元施加同等惩罚。这一做法忽视了语音词元空间的几何结构，语音词元经向量量化得到，每个索引对应码本连续嵌入空间中的一个向量，欧氏距离相近的词元往往对应听感相近的语音实现，可互为可感知替代，而文本词表索引之间并无此类几何关联。由此造成学习目标与码本潜空间失配，即使预测落入近邻仍受到与完全无关词元相同的惩罚，不利于学到更鲁棒的语音表示。

**核心思路与方法架构：** 与最接近的纯单目标 CE 基线相比，本文的实质增量是保留 CE 的同时增加多近邻交叉熵（Multi-Neighbor Cross-Entropy，MNCE）正则项，将单点目标放宽为包含真值及其 K 个最近邻的正集合。沿一条样本追踪，输入文本经 ttsfrd 转写为音素，约 3 秒的语音提示被编码为 Nref 个提示词元，主干 Qwen2.5-0.5B 在文本与提示条件下自回归预测后续 L 个目标词元的对数几率（logit）分布。以 1 秒目标语音为例，S3 分词器每秒产生 25 帧，对应 25 个词元，WavTokenizer 对应 75 个，X-codec2 对应 50 个。近邻集合离线预计算得到，依据码本嵌入欧氏距离取前 K 小并排除自身，训练时仅从对应约 2 秒目标语音的 pstart 位置向后计算 MNCE，鼓励正集合中所有词元的对数几率高于负集合，从而在错过真值时更倾向生成近邻而非无关词元。权重 λ 控制正则强度，K = 0 且 pstart = 1 时退化为标准 CE，推理仍采用常规温度与 top-p 和 top-k 采样。

**关键实验与核心代价：** 在 LibriSpeech-PC test-clean 域内评测中，S3 分词器加 Qwen2.5-0.5B 在 960 小时训练下，引入 MNCE 后词错率（Word Error Rate，WER，越低越好 ↓）从 3.85 变为 2.49，说话人相似度（Speaker Similarity，SIM，越高越好 ↑）从 71.9 变为 72.8，自动平均意见分预测（UTMOS，越高越好 ↑）从 4.30 变为 4.32，论文报告绝对降幅为 1.36 % 与相对降幅为 35.32 %；同一系统在域外 SEED test-en 上 WER 从 4.57 变为 3.45，SIM 从 72.8 变为 73.3。数据放量至 20,000 小时后，LibriSpeech-PC test-clean 上 WER 从 2.38 变为 1.67，SEED test-en 上 WER 从 2.27 变为 1.69，SEED 上低于 F5-TTS 的 1.83 与官方 CosyVoice2 的 2.35。人工主观听测使用 50 个话语，平均意见分（Mean Opinion Score，MOS，越高越好 ↑）与相似度平均意见分（Similarity MOS，SMOS，越高越好 ↑）与客观趋势一致且均有小幅提升，而 UTMOS 仅轻微上浮。关键消融显示中等起点与中等邻域最优，X-codec2 上 pstart = 100 且 K = 3 时 WER 为 2.89，K 增至 5 时回升至 3.86，pstart 过早或过晚均收益减弱。额外代价很小，近邻集合离线预计算，训练开销可忽略，原文未报告实时率（Real-Time Factor，RTF，越低越好 ↓）或时延实测。

**适用边界与深读导览：** 结论在声学码本、语义码本与语义声学混合码本三类实现中均成立，但依赖全局预计算的固定近邻集合，未建模随音素位置、说话人与韵律变化的上下文相关可替代性，K 过大可能使发音清晰度轻微变钝并增加调参负担。论文提供音频演示页，可对照试听近邻替换与 MNCE 系统的听感差异，本文未独立验证该网页可访问性。欲深究成对比较视角下的 CE 改写、MNCE 的对数求和与 softplus 数值稳定实现及完整消融，可查阅下方方法概述与实验结果对应表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 独热交叉熵为何与编解码标识的几何结构失配

编解码语音合成把文本到波形的映射拆成 3 段。神经音频编解码器把波形 \(X\) 量化为离散标识序列 \(S\)，编解码语言模型根据输入文本 \(T\) 与一段提示语音标识预测后续标识序列，解码器再把预测序列合成为波形。训练沿用零样本语音合成的提示条件设置，取真值序列前部约 3 秒作为提示音色与韵律线索，对应标识数随帧率而异，提示显式拼接于文本之后，模型逐标识预测后续内容。这一设计把语音标识当作与文本标识同质的独立编号，直接套用独热监督。

文本词表把不同词映射为相互独立的编号，编号数值本身不编码几何关系。语音标识则来自矢量量化，每个编号对应码本中一个连续向量，向量之间存在欧氏距离远近。距离相近的向量特征相似，其编号可视为彼此的邻居。原文把某标识的邻居定义为码本嵌入空间中欧氏距离最小的前 \(K\) 个条目，且不包含自身。词汇量记为 \(V\)，维度记为 \(D\)，具体取值原文未披露。两种典型实现分别采用编码器量化解码结构与语音识别编码加流匹配解码结构，码本驻留连续嵌入空间，现象跨实现一致。

为验证邻居是否听感相近，原文设计受控替换实验。对真值序列或模型预测序列中每一标识，以概率 1 − \(r\) 保留原标识，以概率 \(r\) 从其邻居集合中按距离加权的多项分布采样替代，权重随距离增大而减小。重建任务替换编码自真实音频的序列，生成任务替换语言模型预测的序列，再经解码器合成后比较听感。评测以字错率（WER）衡量内容一致，以说话人相似度（SIM）衡量音色相似，以自动自然度预测（UTMOS）作为自然度代理，另以 50 条人工听测报告平均意见分与相似度平均意见分。将替换概率从 0.15 提高到 0.25 时退化稍增但仍有限，说明现象在采样强度范围内稳健。

独热目标把真值视为唯一正例，其余标识无论是声学相近的邻居还是完全无关的标识都受到同等压制，迫使邻居的对数几率同样被推低。这种目标与码本几何冲突，模型错过真值时更可能落入无关标识而非听感相近的邻居，从而产生可感知损伤。以 S3 标识为例，将 \(K\) 从 0 扩大到 10 时，重建字错率从 2.58% 到 3.20%，说话人相似度从 90.48% 到 89.87%，生成字错率从 1.69% 到 2.05%，说话人相似度从 73.81% 到 73.57%，退化有限且生成侧更小。生成侧容忍度更高，部分源于推理本就采用随机采样，对近邻扰动不敏感。邻居替换轻微退化说明近邻是合理替代，也为把近邻纳入正集提供动机。

### 三阶段语音合成流程与一秒信号的张量走向

与最近的编解码语言模型对照相比，本文保留自回归预测与编解码器编解码结构，改动集中在训练目标。独热交叉熵只奖励真值，本文增加多邻正则项，要求真值加近邻构成的正集整体高于其余负集，并以权重控制强度。当近邻数为零且起始位置为首位时该目标退化为独热交叉熵，权重取 0.1 时兼顾首要目标与次要目标。邻居集合离线预计算，训练时只查表不重新搜索，额外开销可忽略。采样率、码率与通道数原文未披露，帧率与超参按编解码器区分。

#### 提示语音与目标序列的划分

训练沿用零样本设定的提示条件。把真值标识序列前 Nref 个标识作为提示语音，携带音色与韵律信息，模型在给定文本与提示后预测提示之后的长度为 L 的延续序列。延续序列刻画给定文本与提示下的自回归条件分布，极小化交叉熵等价于极大化该条件概率。提示时长约为 3 秒，对应标识数随帧率变化。推理沿用同样划分，给定文本与提示音频后逐个生成后续标识，再经解码器合成。编码器与码本是否参与更新原文未明确说明，训练对象为基于 Qwen2.5 的语言模型。

#### 三种编解码器的帧率差异

教学例子：1 秒目标语音若经 S3 标识器编码，每秒 25 帧对应约 25 个标识，3 秒提示对应约 75 个标识，延续序列长度由目标时长决定。若经 X-codec2 编码，每秒 50 帧对应 1 秒约 50 个标识，若经 WavTokenizer 编码，每秒 75 帧对应 1 秒约 75 个标识。模型每步输出全词表上的对数几率，正集对数几率构成子张量，形状可记为批次乘序列长乘近邻数，具体词表与维度取值原文未披露。S3 标识器依赖语音识别辅助训练偏向语义，WavTokenizer 偏向声学重建，X-codec2 兼顾语义与声学，解码分别经流匹配或专用解码器合成波形。多邻损失从相当于 2 秒目标语音之后起算，不同帧率折算不同，WavTokenizer 起始位置取 150，S3 标识器取 50，X-codec2 取 100，近邻数分别取 6、3 与 3。

推理采用自回归采样而非一次性并行生成。不同系统解码配置不同，WavTokenizer 系统 Top-p 为 1.0，Top-k 为 40，温度为 0.9，X-codec2 系统 Top-p 为 1.0，Top-k 为 50，温度为 0.8，S3 系统 Top-p 为 0.8，Top-k 为 25，温度为 1.0。生成阶段已采用随机采样，对声学相似近邻更宽容，替换近邻只引起小幅波动。上述取值分别沿用公开实现的解码配置，实际复现需按编解码器逐项设置。前瞻窗口、缓存策略、分块流式方式、延迟与显存占用原文未披露，RTF（实时因子）原文未披露。

### 多邻交叉熵如何把近邻纳入正集

近邻识别完全基于码本几何。对标识 \(si\)，计算其嵌入向量与词表中其余向量欧氏距离，取最小的前 \(K\) 个作为邻居集合。替换采样按距离的负指数归一化，越近被采样概率越高。当 \(K\) 为 0 时保持原样，当替换概率 \(r\) 增大时被替换位置增多，当 \(K\) 增大时更远的邻居进入候选，退化总体渐增但幅度有限。行内记号 \(K\)、\(r\) 与距离 \(d\) 仅表示上述含义，采样分布显式偏向近端以保证听感相近。

从成对比较看，交叉熵要求正例对数几率超过每一个负例对数几率，这一视角借鉴圆损失思想，将目标重写为正负差的指数求和。独热下正例仅为真值，所有非真值均为负例，近邻与无关标识受到相同量级压制。模型因此没有动机为近邻保留较高分数，几何信息在梯度中丢失。该重写揭示独热对近邻的过度压制是几何失配的直接来源。极端下即使近邻与真值几乎不可区分，目标仍要求将其概率压低，错过真值时落入无关标识便造成更大损伤。

多邻交叉熵把每位置的集合拆为目标集、包含真值与近邻的正集、其余负集。期望真值分数最高，正集整体高于负集。推理时即使未命中真值，模型仍更可能落在正集而非无关标识，从而减轻可听损伤。损失仅从第 \(pstart\) 个位置起算，因为自回归早期误差会向后传播，且起始段承载说话人特征与韵律，对扰动更敏感。过早放松独热易引入传播误差，过晚则正则信号太弱。当 \(K\) 为 0 且 \(pstart\) 为 1 时退化为交叉熵。权重 \(λ\) 取 0.1，小邻集内距离差异可忽略，X-codec2 在 \(K\) 为 8 时第一近邻与第八近邻平均距离为 2.07 与 2.11，故等权处理。

实现上邻居离线计算，训练时取出真值与近邻的对数几率，分别计算正集与全词表的对数求和指数，再经稳定对数减指数得到负集项，最后经软正部变换得到每位置损失，并仅在提示之后的有效位置平均。交叉熵保障真值主导性，多邻项负责正负排序，梯度同时驱动两项目标。不同帧率下 2 秒对应不同起始偏移，分别取 150、50 与 100，邻集大小分别取 6、3 与 3，掩码平均保证只统计目标语音段，离线预计算使额外开销可忽略。

### 多邻训练在域内与跨域评测中的增益与代价

评测分为同域与跨域两部分。训练用 LibriTTS 960 小时，规模扩展用 Emilia 20,000 小时，同域评测用 LibriSpeech-PC test-clean，跨域评测用 SEED test-en。内容一致用 Whisper 转写后 WER 衡量，越低越好，音色相似用 ERes2Net 提取嵌入后余弦相似 SIM 衡量，越高越好，自然度用 UTMOS 神经代理预测，越高越好，另在 LibriSpeech-PC test-clean 随机抽 50 条做 MOS 与 SMOS 人工听测。组内对比固定骨干 Qwen2.5 与解码配置，只切换交叉熵与多邻目标，公开检查点数据量从 95,000 到 250,000 小时不等，公平性依赖同配置组内对比。

#### 公开系统对比与跨域泛化

下表对比 SEED test-en 上公开系统与本文复现的 CosyVoice2 多邻系统。表头单位已标明 WER 越低越好，SIM 越高越好。复现系统基于 S3 标识器与 Qwen2.5 语言模型，训练数据为 20,000 小时，其余为官方检查点或原文引用结果，需注意数据量与骨干并不一致。

| TTS model | Data Scale | WER (%)↓ | SIM(%)↑ |
| --- | --- | --- | --- |
| MaskGCT† | 100Kh | 2.62 | 73.0 |
| LLasa♢ | 250Kh | 3.34 | 60.6 |
| CosyVoice2♢ | 170Kh | 2.35 | 73.9 |
| CosyVoice3-0.5B† | - | 2.02 | 79.0 |
| F5-TTS† | 95Kh | 1.83 | 74.2 |
| VibeVoice-7B† | - | 4.42 | 59.4 |
| CosyVoice2♣ | 20Kh | 1.69 | 72.8 |

上表展示的子集中 WER 最低为复现多邻系统 1.69%，次低为 F5-TTS 1.83%，官方 CosyVoice2 检查点为 2.35%，说明多邻在该跨域集上取得内容准确性领先。但 SIM 最高为 CosyVoice3-0.5B 79.0%，次高为 F5-TTS 74.2%，复现多邻系统为 72.8% 并未在音色相似上领先，这是必须指出的未胜出项。人工听测缺失于该表，结论仅依赖客观指标。

下文手写表完整保留原文主结果表的全部行列与数值，空单元格为原文合并单元格展开后的留空，表头百分号为原表头单位，数据格不另加百分号。行中 WavTokenizer 与 S3 标识器等名称跨两行表示同一组，♣ 表示多邻训练，LS 表示标签平滑。

| Neural Audio Codec | Neural Codec Language Model | Data Scale |  | LibriSpeech-PC test-clean |  | WER (%)↓SIM(%)↑UTMOS↑WER (%)↓SIM(%)↑UTMOS↑ | SEED test-en |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ground Truth | / | / | 2.13 | 69.7 | 4.04 | 2.14 | 74.2 | 3.51 |
| X-codec2 | LLasa♢ | 250,000h | 2.97 | 55.4 | 4.27 | 3.34 | 60.6 | 3.95 |
| S3 tokenizer | CosyVoice2♢ | 170,000h | 1.69 | 73.7 | 4.34 | 2.35 | 73.9 | 4.16 |
|  | Qwen2.5 | 960h | 6.61 | 45.7 | 4.04 | 10.21 | 44.6 | 3.76 |
| WavTokenizer |  |  |  |  |  |  |  |  |
|  | Qwen2.5♣ | 960h | 4.81 | 46.9 | 4.07 | 7.39 | 45.1 | 3.80 |
|  | Qwen2.5 | 960h | 4.13 | 49.5 | 4.25 | 4.82 | 49.4 | 3.97 |
| X-codec2 | Qwen2.5♣ | 960h | 2.89 | 50.1 | 4.25 | 3.51 | 50.2 | 3.97 |
|  | Qwen2.5LS | 960h | 3.82 | 49.6 | 4.23 | 3.98 | 49.2 | 3.95 |
|  | Qwen2.5 | 960h | 3.85 | 71.9 | 4.30 | 4.57 | 72.8 | 4.13 |
| S3 tokenizer | Qwen2.5♣ | 960h | 2.49 | 72.8 | 4.32 | 3.45 | 73.3 | 4.13 |
|  | Qwen2.5LS | 960h | 3.38 | 72.7 | 4.31 | 4.08 | 72.8 | 4.12 |
|  | Qwen2.5 | 20,000h | 2.38 | 72.1 | 4.32 | 2.27 | 71.7 | 4.11 |
| S3 tokenizer |  |  |  |  |  |  |  |  |
|  | Qwen2.5♣ | 20,000h | 1.67 | 72.1 | 4.33 | 1.69 | 72.8 | 4.12 |

上表覆盖 3 类编解码器，声学、混合与语义标识均从多邻获益。960 小时下 S3 系统同域 WER 从 3.85% 降至 2.49%，对应原文报告 1.36% 绝对降低与 35.32% 相对降低，SIM 从 71.9% 升至 72.8%，对应 0.9% 绝对提升，跨域 WER 从 4.57% 降至 3.45%。X-codec2 同域从 4.13% 降至 2.89%，WavTokenizer 从 6.61% 降至 4.81%，UTMOS 均小幅上移。20,000 小时下 S3 同域从 2.38% 降至 1.67%，对应 0.71% 绝对与 29.83% 相对降低，与 170,000 小时官方 CosyVoice2 的 1.69% 相当。标签平滑一致弱于多邻，例如 S3 同域标签平滑为 3.38% 而多邻为 2.49%。需指出 20,000 小时同域 SIM 为 72.1% 持平未提升，且原文未报告方差与置信区间。

#### 三种编解码器下的人工听测

下表为 LibriSpeech-PC test-clean 上 50 条人工听测，MOS 衡量自然度，SMOS 衡量音色相似，均越高越好。下标表示训练数据量，♣ 表示多邻训练，♢ 表示官方检查点推理。人工听测与 UTMOS 神经代理需区分，前者反映听众感知，后者为自动预测。

| Neural Audio Codec | Neural Codec Language Model | Subjective MOS↑ | Subjective SMOS↑ |
| --- | --- | --- | --- |
| X-codec2 | LLasa♢ 250Kh | 4.16 | 4.07 |
| S3 tokenizer | CosyVoice2♢ 170Kh | 4.36 | 4.34 |
|  | Qwen2.5960h | 3.76 | 3.82 |
| X-codec2 |  |  |  |
|  | Qwen2.5♣ 960h | 3.84 | 3.89 |
|  | Qwen2.5960h | 4.13 | 4.22 |
| S3 tokenizer |  |  |  |
|  | Qwen2.5♣ 960h | 4.21 | 4.25 |
|  | Qwen2.520Kh | 4.23 | 4.26 |
| S3 tokenizer |  |  |  |
|  | Qwen2.5♣ 20Kh | 4.25 | 4.29 |

组内对比显示多邻提升人工感知。X-codec2 自训练从 MOS 3.76 升至 3.84，SMOS 从 3.82 升至 3.89，S3 自训练从 4.13 升至 4.21，SMOS 从 4.22 升至 4.25，20,000 小时进一步至 4.25 与 4.29。但全表最高仍为官方 CosyVoice2 检查点的 4.36 与 4.34，多邻 20,000 小时并未超越，这是另一处未胜出项。听测仅 50 条且未报告置信区间，代表性有限。

#### 替换实验对邻近现象的支撑

下图导读覆盖重建任务，横轴为近邻数 K，纵轴左侧为 WER，右侧为 SIM，蓝色实线为 WER，橙色虚线为 SIM，左右两面板分别为 X-codec2 与 S3 标识器，替换概率为 0.25，K 为 0 表示保持原标识不变。

[![原论文 Figure 1：Impact of Neighbor Substitution with Probability r = 0.25 on the Speech Reconstruction Task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-1.png)

*论文图 1：重建任务中以概率替换为近邻后两编解码器内容错误率与音色相似度的变化（原论文 Figure 1）。*

左面板 X-codec2 的 WER 从 K 为 0 时约 2.63% 跳升至 K 为 1 时约 2.83%，在 K 为 2 时约 2.91%，K 为 4 时回落至约 2.71%，K 为 5 时冲高至约 2.99%，之后在 2.81% 到 2.89% 间波动。SIM 从 K 为 0 时约 78.2% 跌至 K 为 1 时约 76.8%，随后回升至 77.0% 到 77.4% 窄带。右面板 S3 标识器 WER 从 2.58% 升至 K 为 7 时约 3.31%，K 为 10 时约 3.20%，SIM 从约 90.5% 跌至约 89.7% 后长期在 89.8% 附近波动。两面板共同说明纳入更远邻居总体退化但幅度有限，且存在局部回落而非严格单调。

下图导读覆盖生成任务，面板划分为 Llasa 与 CosyVoice2，前者基于 X-codec2 与 Llama3.2，后者基于 S3 标识器与 Qwen2，替换概率仍为 0.25，坐标与线型含义与上一图一致，纵轴范围明显更窄。

[![原论文 Figure 2：Impact of Neighbor Substitution with Probability r = 0.25 on the Speech Generation Task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-2.png)

*论文图 2：生成任务中替换概率为 0.25 时两语音合成系统随近邻数变化的趋势（原论文 Figure 2）。*

左面板 Llasa 的 WER 从 2.68% 缓升至 K 为 9 时约 2.80%，K 为 10 时约 2.77%，SIM 在 54.99% 到 55.15% 之间波动。右面板 CosyVoice2 的 WER 从 1.69% 升至 K 为 5 时约 2.04%，K 为 6 时回落至约 1.95%，K 为 10 时约 2.05%，SIM 在 73.53% 到 73.81% 之间波动。生成退化小于重建，例如 S3 重建 WER 增加约 0.62% 而生成仅增加约 0.36%，原文归因于生成阶段随机采样本身对小扰动更宽容。

### 起始位置与近邻数量为何需要取中间值

消融基于 X-codec2 加 Qwen2.5，训练为 LibriTTS 960 小时，评测为 LibriSpeech 测试集子集。一组固定近邻数 K 为 3 改变起始位置 pstart，另一组固定 pstart 为 100 改变 K，指标仍为 WER 越低越好，SIM 与 UTMOS 越高越好。该设计检验早期放松与近邻过多两种风险。

#### 起始位置与近邻数的权衡

下表展示消融结果，第一行为未加多邻的交叉熵基线，其余行为不同 pstart 与 K 组合。同一配置 pstart 为 100 且 K 为 3 在两组中重复出现，数值一致为 WER 2.89%，SIM 50.1%，UTMOS 4.25，需按重复配置理解而非两个独立最优。

| pstart | K | WER (%)↓ | SIM(%)↑ | UTMOS↑ |
| --- | --- | --- | --- | --- |
| 0 | 0 | 4.13 | 49.5 | 4.25 |
| 0 | 3 | 3.76 | 49.9 | 4.23 |
| 50 | 3 | 3.13 | 49.2 | 4.25 |
| 100 | 3 | 2.89 | 50.1 | 4.25 |
| 150 | 3 | 4.05 | 49.4 | 4.24 |
| 100 | 1 | 3.94 | 49.8 | 4.21 |
| 100 | 2 | 3.37 | 50.0 | 4.23 |
| 100 | 3 | 2.89 | 50.1 | 4.25 |
| 100 | 4 | 3.16 | 49.8 | 4.25 |
| 100 | 5 | 3.86 | 49.7 | 4.24 |
| 100 | 6 | 3.23 | 49.9 | 4.24 |

固定 K 为 3 时 pstart 为 100 最优，WER 为 2.89%，pstart 为 0 时为 3.76%，pstart 为 50 时为 3.13%，pstart 为 150 时回升至 4.05%，说明过早放松易让早期误差向后传播，过晚则正则信号太弱。固定 pstart 为 100 时 K 为 3 最优，K 为 1 时为 3.94%，K 为 2 时为 3.37%，K 为 4 时为 3.16%，K 为 5 时恶化至 3.86%，K 为 6 时为 3.23%，呈现非单调且过大邻集有害。SIM 与 UTMOS 全程窄幅波动，最大差异不足 1。原文指出多邻损失随 K 增大而增大，优化同时满足过多正例更困难。缺失的消融包括权重 λ 与等权相对距离加权的对比，无法判断其他权重是否更优。

下表为三系统推理采样配置，均基于 Qwen2.5 语言模型但编解码器与采样不同。X-codec2 沿用官方实现，S3 沿用官方实现，WavTokenizer 另有一组。该表只说明解码条件，不直接证明合成质量，公平性在于组内交叉熵与多邻共用同一解码。

| Codec | Top-p | Top-k | Temperature |
| --- | --- | --- | --- |
| WavTokenizer | 1.0 | 40 | 0.9 |
| X-codec2 | 1.0 | 50 | 0.8 |
| S3 tokenizer | 0.8 | 25 | 1.0 |

具体为 WavTokenizer 的 Top-p 为 1.0，Top-k 为 40，温度为 0.9，X-codec2 的 Top-p 为 1.0，Top-k 为 50，温度为 0.8，S3 标识器的 Top-p 为 0.8，Top-k 为 25，温度为 1.0。不同系统各自沿用官方配置而非统一搜索，跨系统绝对值不宜直接归因于损失，组内对比才有意义。原文未披露束搜索步数、缓存与延迟，无法评估采样本身的代价。

#### 不同替换概率下的敏感性

下图导读对应替换概率为 0.15 的生成任务，面板与线型与前文一致，左侧为 Llasa，右侧为 CosyVoice2，横轴仍为近邻数 K，纵轴为 WER 与 SIM，整体纵轴跨度小于高概率情形。

[![原论文 Figure 3：Impact of Neighbor Substitution with Probability r = 0.15 on the Speech Generation Task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-3.png)

*论文图 3：替换概率为 0.15 时生成任务中两系统随近邻数变化的趋势（原论文 Figure 3）。*

左面板 Llasa 的 WER 从 2.68% 升至 K 为 6 时约 2.75% 后趋平，SIM 从约 55.04% 升至 K 为 5 时约 55.12% 后缓降至约 55.01%。右面板 CosyVoice2 的 WER 从 1.69% 升至 K 为 4 时约 1.89%，随后在 1.79% 到 1.88% 间波动，SIM 在 73.65% 到 73.81% 间波动。低概率下退化更小，支持邻居多为可听合理替代的判断。

下图导读对应替换概率为 0.20 的生成任务，其余设定与上一图相同，可与 0.15 与 0.25 两档对比敏感性随概率的变化，两系统对邻域扩展的耐受并不完全相同。

[![原论文 Figure 4：Impact of Neighbor Substitution with Probability r = 0.20 on the Speech Generation Task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ab55ec427373/figure-4.png)

*论文图 4：替换概率为 0.20 时生成任务中两系统随近邻数变化的趋势（原论文 Figure 4）。*

左面板 Llasa 的 WER 从 2.68% 升至 K 为 6 时约 2.78%，K 为 7 时回落至约 2.70%，K 为 10 时约 2.78%，SIM 在 K 为 3 时约 55.13% 达到局部高点后缓降。右面板 CosyVoice2 的 WER 从 1.69% 升至 K 为 5 时约 1.97%，K 为 7 时回落至约 1.83%，K 为 10 时约 1.92%，SIM 在 73.59% 到 73.81% 间波动。随着 r 从 0.15 经 0.20 增至 0.25，退化总体变明显但仍有限，同一 K 下更大替换概率对应更大 WER 抬升，说明现象在一定概率范围内稳健。

### 固定近邻集合的边界与复现选型建议

邻居集合全局预计算且上下文无关，同一标识在不同音素位置、不同说话人与不同韵律下可替换性可能不同，固定集合在某些上下文会纳入次优正例。当 \(K\) 过大时多邻会过度放松独热监督，概率质量分散到多个邻居，可能导致发音稍钝或细粒度声学细节模糊。原文以小邻集保证声学相似，在 X-codec2 上近邻数为 8 时第一近邻与第八近邻平均欧氏距离为 2.07 与 2.11，分布差异可忽略，故小邻集内等权处理合理，但大邻集下远近差异不可忽略。附录指出 \(K\) 增至 5 时字错率回升，优化难度随正集扩大而增加。

未验证范围包括流式因果合成的延迟、RTF（实时因子）与显存占用，噪声、混响、长时、多语与音乐等非评测条件，以及不同温度与截断下的稳定性。附录在替换概率 0.15 至 0.25 范围内复核该现象，概率增大时退化稍大但仍有限，跨编解码器趋势一致但耐受程度不完全相同。客观评测未报告多次运行方差与置信区间，人工听测仅 50 条且未报告区间，标签平滑之外的一致性正则与对比学习等替代方案未对比，权重 \(λ\) 未消融，距离加权方案仅以均值论证而未实测。现有结论限于非流式零样本合成的两套测试集，跨域泛化仍需更多条件验证。

复现需区分三件事。训练数据 LibriTTS 960 小时与 Emilia 20,000 小时为公开数据集，骨干 Qwen2.5-0.5B、Adam 优化器、学习率与迭代数已明确，邻居计算与伪代码稳定技巧已给出。稳定技巧包括对数求和指数与对数减指数，避免线性域溢出，注意力掩码仅在提示之后位置取 1，只对有效位置平均，避免提示段干扰损失统计。采样率、码率、硬件型号与训练耗时原文未披露，代码与权重下载原文未给出可验证说明。原文给出试听页地址，可对照基线试听自然度与相似性差异，不宜虚构听感。部署应尊重说话人同意、数据隐私与合成媒体政策。

工程选型上若目标为提升可懂度与说话人一致，且能承担 \(K\) 与起始位置调参，优先在语义标识上取中等邻集并从相当于 2 秒目标语音之后起算。过早放松起始段易引入向后传播的误差，过晚则正则信号过弱，中等取值兼顾两者。声学标识绝对字错率仍高但相对降幅大，适合重建保真要求高的链路。应避免 \(K\) 取 5 以上过大邻集与起始位置过早，标签平滑不能替代邻域结构利用。若计算预算有限，可先固定权重为 0.1 只搜索 \(K\) 与起始位置，再视情况扩大数据量，推理温度与截断需按链路复核。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与码率原文未披露，WavTokenizer 每秒 75 帧，X-codec2 每秒 50 帧，S3 标识器每秒 25 帧，多邻损失从相当于 2 秒目标语音的位置起算，延迟与 RTF 原文未披露。
- **训练与评测数据**：语言模型训练用 LibriTTS 960 小时，域内评测用 LibriSpeech-PC test-clean，跨域评测用 SEED test-en，规模扩展用 Emilia 20,000 小时，对比检查点涉及 95,000 到 250,000 小时。
- **算力与训练耗时**：原文未披露 GPU 型号与数量，语言模型训练迭代 100,000 次，邻居集合离线预计算，推理硬件原文未披露。
- **核心超参数与配置**：骨干为 Qwen2.5-0.5B，优化器为 Adam，学习率 \(9.5 \times 10^{-4}\)，正则权重 0.1，WavTokenizer 起始 150 近邻 6，S3 起始 50 近邻 3，X-codec2 起始 100 近邻 3，解码温度与截断见原表。
- **推理速度与部署开销**：参数量为 0.5B 级语言模型加编解码器，解码采用 Top-p 与 Top-k 采样加温度控制，实时系数与显存占用原文未披露。
- **开源产物与协议状态**：原文给出试听页地址，代码权重与数据下载说明原文未披露，附录给出伪代码与补充曲线，可按文中超参自行实现。
- **附录与补充材料要点**：附录给出替换概率 0.15 到 0.25 的生成曲线，起始位置与近邻数消融，推理采样配置，多邻损失伪代码与对数求和指数等数值稳定说明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1120`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1120/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1120.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1120`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三类声学语义码本下MNCE一致大幅降低WER，20k小时以1.67超越170k小时官方1.69。

- 核心优势：含同骨干CE与标签平滑及官方强基线对照，并在SEED域外复现同向增益与放量保持优势。

- 主要短板：主观MOS与SMOS仅抽取50个话语且未说明听众人数、置信区间与盲测协议。

- 主要短板：等权近邻简化仅依据X-codec2在K=8时平均距离2.07与2.11的单点对比证据单薄。

- 主要短板：未提及代码与权重链接且无可验证官方资源URL，仅有未验证可访问性的演示页。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
