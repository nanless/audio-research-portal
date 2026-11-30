---
title: "Preserving Pretrained Expert Routing for Paralinguistic-Aware ASR: A System Description for Track 1 of the NVVSpeech Challenge 2026"
date: 2026-11-30
draft: false
tags: [语音识别, 混合专家模型, 数据集构建, 多语言]
categories: [论文速递]
description: "针对中英丰富转写中稀有非言语事件召回不足，本文以统一公开语料加按标签双语合成与爬取自训练构建双语标签库，并冻结混合专家预训练路由辅以恒等初始化的先验干预路由与关闭均衡损失，在同源留存集上达 78.48 对 36.41、官方隐藏集 49.82 对 33.32，代价是同源乐观估计下落差更大且依赖 30B 量级全量微调。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.35670"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "保留预训练专家分工的副语言感知丰富转写系统"
paper_digest_original_title: "Preserving Pretrained Expert Routing for Paralinguistic-Aware ASR: A System Description for Track 1 of the NVVSpeech Challenge 2026"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.35670v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.35670v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.35670v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对中英丰富转写中稀有非言语事件召回不足，本文以统一公开语料加按标签双语合成与爬取自训练构建双语标签库，并冻结混合专家预训练路由辅以恒等初始化的先验干预路由与关闭均衡损失，在同源留存集上达 78.48 对 36.41、官方隐藏集 49.82 对 33.32，代价是同源乐观估计下落差更大且依赖 30B 量级全量微调。"
paper_digest_reader_sections: [{"heading":"中英双语丰富转写为何卡在非言语事件而非文字错误","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双语标签语料与冻结编码器的整体流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"先验干预路由如何在冻结门控上做轻量修正","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"关闭均衡损失、类别重平衡与贪心解码执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同集对比与官方隐藏集上的得分落差","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"路由与重平衡的增益拆分及两类负结果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"域内乐观估计、标签歧义与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanyang Technological University, Singapore"],"name":"Guoqiang Hu"},{"affiliations":["Beijing University of Civil Engineering and Architecture, China"],"name":"Chen Geng"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Eng Siong Chng"}]
paper_digest_abstract_sha256: "4b4f8f8911b1852d534fe7fd3d862c2760c423d10c7762c753087b41bf76c2a2"
paper_digest_sidecars: {"citation.bib":{"sha256":"47f919be72771246c9c6f63d8d686b6a052761bde664f37227a31add84904126","url":"/audio-research-portal/client/papers/2026-11-30/2611-35670/citation.bib"},"citation.json":{"sha256":"885c4dd076671c1767685a80db134ded128b087e85cd0a988c84cc0caafdb6e1","url":"/audio-research-portal/client/papers/2026-11-30/2611-35670/citation.json"},"citation.ris":{"sha256":"e61c4ed4af2576617bf05f99c561009b850761d28fedd1e6b396e08bce71bb71","url":"/audio-research-portal/client/papers/2026-11-30/2611-35670/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"59426ef9152ae5ddf6951ce702f85e0050d2c0f39846ae7992795156784b7ef6","url":"/audio-research-portal/client/papers/2026-11-30/2611-35670/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6f1b40566021b1710f4e46468f9e87e1045258be6cd41fb3563840fa603f83bf"
paper_digest_api_reader_plan_sha256: "5829e26050cbaeef3d05e15d9671ceb447eed17928f70e01db202d6a65daec1d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "dc8640d029fe9e56b3f3b59dafda345d09f1fbeaed7a8f532dc824e76957dc21"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "604ac81e7a57825d7c6897ed17f1e104693057968802e871e10a95d3dc82e7a5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "394b5c79a9c7d69568fb504d6e9c3e0bbcdbf4f5ede72219118fccc9d7d9592d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d34fe6b7f4ddd167eb8eb858773402347b83233bb1d43d3035ab8515dcebc3b8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 保留预训练专家分工的副语言感知丰富转写系统

> 英文题目：*[Preserving Pretrained Expert Routing for Paralinguistic-Aware ASR: A System Description for Track 1 of the NVVSpeech Challenge 2026](https://arxiv.org/abs/2611.35670v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Guoqiang Hu：Nanyang Technological University, Singapore
- Chen Geng：Beijing University of Civil Engineering and Architecture, China
- Eng Siong Chng：Nanyang Technological University, Singapore

## 📌 核心摘要

**问题与瓶颈：** Track 1 理解任务要求对中文或英文录音输出带标签转写文本，即逐字内容与 16 种非言语发声事件以行内标签形式按转写相对位置交织，一次解码同时给出词汇与副语言事件。已有两条路线各有缺口，音频事件检测只判声学事件而忽略词上下文且无法落位到转写中，早期副语言感知识别虽用行内可解码词元但受长尾稀有类与转写和标签相互干扰制约。对基线自报分项的分解显示瓶颈不在转写精度，Whisper-medium 中文距满分差 29.95 分，其中 F1 一项独占 21.97 分，而把 16.29% 的字符错误率降为零至多挽回 1.63 分，稀有类召回与分类才是主矛盾。对 30B 参数混合专家音频语言模型做有监督微调还会引发路由问题，负载均衡辅助损失把路由推向均匀并冲刷稀有词元依赖的预训练专家分化，转写与标签生成又共享同一路由器。统一后公开池长尾严重，[breath] 事件约 85k 而 [snore] 不足 100，且仅约 5% 为英文，与中英各占一半的评分结构直接冲突。

**核心思路与方法架构：** 与最接近基线的实质增量是保留 Qwen3-Omni-30B-A3B 的 48 层混合专家文本解码器并冻结音频编码器与音频文本对齐器与预训练路由门，全量微调其余解码器并以无均衡损失加身份初始化的模式感知干预代替常规均匀化约束，同时用统一公开数据加按标签均衡合成与质检后爬取数据修复长尾与语言偏斜。音频先经冻结编码器与对齐器变为语音表征，再与中文系统指令拼接进入解码器逐词元生成含 [laugh] 等标签的富转写文本，标签以普通文本经字节对编码分词，无需嵌入层手术并保留预训练文本语义。每一专家层中冻结门由隐状态给出先验 \(p_{base}\)，并行事件路由器预测 LEX 词汇、PARA 标签跨度内与 TRANS 转写上下文共 3 种模式、干预强度 \(\alpha_t\) 与按模式查表得到的专家对数几率偏移 \(\delta_t\)，在概率空间插值得到 \(p_{final}\) 后做 top-k 为 8 的选择与重归一化。身份初始化设 \(U=0\) 且偏置使 \(\alpha_t\) 约为 0.018 因而起步为严格恒等映射，损失为识别损失加系数 0.01 的逐层加权模式交叉熵且从不更新冻结门，贪婪解码加确定性规则清理完成推理。

**关键实验与核心代价：** 在 20,589 条分层自留集上用位置不敏感多重集标签 F1、带标签转写的字符错误率与词错误率及精确位置匹配下的 Track1Score 比较，本文系统全部 F1 为 0.903，高于基线的 0.632，中文 F1 为 0.911，高于基线的 0.651，中文字符错误率 4.43%，低于基线的 18.1%。英文 F1 为 0.794，高于基线的 0.240，英文词错误率 8.21%，低于基线的 28.0%，Track1Score 为 78.48，高于基线的 36.41，隐藏官方评测上本文系统 Track1Score 为 49.82，高于基线的 33.32，其中中文 53.02 高于基线的 34.05，英文 46.63 高于基线的 32.59。全文无人工主观听测，未使用平均意见分与 UTMOS、DNSMOS 等神经代理指标，均为转写与事件客观指标。关键消融在 2,190 条覆盖全部稀有类的子集上关闭均衡损失使 F1 从 0.652 升至 0.822，再加数据重均衡升至 0.860，英文 F1 从 0.509 升至 0.708 再至 0.720。代价方面新增参数每层约 8.6k、共约 0.4M，相对 30B 可忽略，自留集在 8 卡上约 40 分钟完成推理，拼接 ESC-50 在 150 条时增加 1.5 分而在 478 条时降低 1.2 分，窄 7 标签专家全局失准降低 3 分。

**适用边界与深读导览：** 结论成立前提是训练与自留集同源于公开语料因而为域内乐观估计，官方未见音频存在域与标注惯例差异且本文系统回落更大，基线从 36.41 降至 33.32 而本文从 78.48 降至 49.82。原始统一语料约 95% 为中文且英文位置偏差约 2 倍于中文，长尾仍是主要误差源，[burp] 为 0.997、[lipsmack] 为 0.965、[moan] 为 0.755 而 [yawn] 仅 0.261，[hum] 与 [lipsmack] 的定义分歧会封顶可达分数。输出全自动生成并经同一规则清理，无人工改动，论文中未提及可试听演示页，也未使用官方评测音频与标注做训练或模型选择。欲深究路由插值公式、模式监督权重与消融对照可查阅下方方法概述和架构、实验结果与细节详述对应段落。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 中英双语丰富转写为何卡在非言语事件而非文字错误

本论文处理 NVVSpeech 挑战 2026 第一赛道理解任务，要求对中文或英文录音一次输出丰富转写，即逐字文字序列中按发声相对位置内嵌 16 种非言语发声标签，例如 [laugh]，同时完成转写、检测、分类与定位。无标签的逐字稿与语料称为朴素转写，带标签的称为丰富转写，输出即带方括号标记的文本串，标签视为原子词元参与后续对齐与计分。

#### 丰富转写与 100 分制计分

评价采用双语平均的 Track1Score，加权结合事件级微平均 F1、多事件归一化标签距离 D 与带标签文本的字符错误率或词错误率 E，权重分别为 0.7、0.2 与 0.1，总分乘 100。事件正确要求类别与转写相对位置经归一化对齐后同时正确，D 衡量位置偏移，E 把标签视作原子词元计算，开放资源条件下不提供官方训练集。下段给出原文公式以便对照符号方向。

\[\begin{split}\mathrm{Track1Score}={}&100\,\big[\,0.7F_{1}+0.2\,(1{-}D)\\ &{}+0.1\,(1{-}\min(E,1))\,\big],\end{split}\]

该式计算目标是把内容准确性与事件准确性折成单一 100 分制分数，符号中 \(F_{1}\) 为事件级微平均值，\(D\) 为位置偏移距离，\(E\) 为字符错误率或词错误率并经 \(\min(E,1)\) 截断。直觉是 F1 主导 70% 权重，位置与文字各占 20% 与 10%，三项均越大越好转化为 \(1-D\) 与 \(1-\min(E,1)\) 参与加权。极端下全对得 100 分，全错或偏移极大则趋近 0 分，E 超过 100% 仍按 1 截断不再继续扣分。输出分数直接决定双语排名，并在后文用于比较同一留存集上的系统差异与官方隐藏集落差。

#### 瓶颈在事件而不在文字

基线分解显示瓶颈不在文字，微调版 Whisper-medium 在中文上距离满分差 29.95 分，其中 F1 一项独占 21.97 分，而把 16.29% 的字符错误率清零至多追回 1.63 分。语料同时呈现严重长尾与语种偏斜，统一后 [breath] 有 85,000 个事件而 [snore] 不足 100 个，英文仅占约 5%，稀有类别召回与分类成为资源投放重点。这一判断直接导出后文以合成与爬取补长尾、以路由保持保稀有词元专家分工的设计。

既有工作分为两路，一路把非言语事件当声学事件检测，不管词汇上下文与转写内位置，另一路把事件写成可解码行内词元，与本赛道输出格式直接对应，本文沿后一路放大至 30B 参数量级的音频语言模型 Qwen3-Omni-30B-A3B。难点在于长尾双目标微调会冲击混合专家路由，负载均衡辅助损失把路由推向均匀，稀有标签依赖的预训练专家分工被抹平，转写与标签生成经共享路由互相干扰。下文系统即围绕冻结预训练路由并做轻量模式感知干预来缓解这两重效应。

### 双语标签语料与冻结编码器的整体流水线

与微调版 Whisper-medium 基线相比，实质增量是用 Qwen3-Omni-30B-A3B 的 48 层混合专家文本解码器承接丰富转写，每层设 128 个专家并选 8 个，每词元约 3B 个激活参数，标签经普通 BPE 分词器切分而不做词表手术。原文未披露采样率、帧长与步长、码率、通道数、特征维度与隐维度 \(d\)，无法列出逐模块张量形状与帧率变化，只能追踪 1 秒样本的模块顺序。1 秒音频先经冻结音频编码器与音频文本对齐模块进入解码器，再自回归输出带方括号标签的文本串，音频编码器、对齐模块与预训练路由门控全程冻结。

#### 3 路数据与两道质量门

数据侧由 3 路构成，公开语料统一至 16 标签，合成侧以两家商用语音合成接口加两种开源合成模型按每标签每语种 10,000 条补齐，爬取侧经伪标签进入自训练循环，另混入约 20% 无标签朴素语音防幻觉。下图以三色顶框与中间灰框展示两道质量门与仅用于爬取的第三道核验门，以及底部绿色语料库与蓝色模型框之间的汇合与虚线回路，阅读时请先沿箭头看主路径再看淘汰支路。

![原论文 Figure 1：Data pipeline. Synthesized and crawled streams pass VAD and duration gates; captioner…](/audio-research-portal/images/papers/2611.35670/figure-1-15e9244e805cb050.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：三路数据经两道质量门汇入双语标签库再全量微调的流水线（原论文 Figure 1）。*

像素中顶部青色框为公开语料统一至 16 标签，紫色框为语音合成，橙色框为网络爬取伪标签，中间灰色大框标注门 1 至门 2 的语音活性检测与强制对齐时长检查，最大静音超过 1 秒即丢弃。灰框向下分出合成直达与爬取经橙色门 3 两路，门 3 要求描述器事件序列与伪标签一致，红色叉号表示淘汰，左侧灰框为 LibriSpeech 与 AISHELL 朴素语音经防幻觉箭头汇入。底部绿色圆柱为双语标签语料库，蓝色框为丰富转写模型全量微调，右侧棕色虚线标出自训练回路，合成与爬取支路旁各有对应英文小字注记。

#### 公开池总量与偏斜起点

公开池经标签统一与一成按标签分层留存后形成训练与验证划分，下表完整呈现原文公开池表的全部行列，列出各来源数量与备注及总计 185,439 条约 513 小时。Emilia-NV 占比近半而英文来源极少，这一偏斜直接引出后文按标签按语种各 10,000 条合成与英文上采样的必要性，阅读时请先看总量再看语种备注。

| Corpus | #Utts | Notes |
| --- | --- | --- |
| Emilia-NV [8] | 90,350 | zh, auto-labeled |
| SynParaSpeech [17] | 36,237 | zh, synthetic |
| NonVerbalSpeech-38K [18] | 34,916 | mostly zh |
| SMIIP-NV [19] | 16,429 | zh, acted |
| NonverbalTTS [20] | 4,300 | en |
| MNV-17 [21] | 1,857 | zh, acted |
| Baseline burp set [4] | 1,350 | synthetic |
| Total | 185,439 | ≈513 h (train) |

该池训练部分为 183,585 条加验证 1,854 条，Emilia-NV 以 90,350 条居首，SynParaSpeech 为 36,237 条，NonVerbalSpeech-38K 为 34,916 条，SMIIP-NV 为 16,429 条，NonverbalTTS 为 4,300 条，MNV-17 为 1,857 条，基线 burp 集为 1,350 条，总计 185,439 条约 513 小时。8 源中 WESR-Bench 因无法可靠统一至点级 16 标签转写而被舍弃，剩余 7 源经同义词合并与越界事件剔除后保留 206,028 条。分层留出 20,589 条后仍呈严重长尾与约 5% 英文占比，构成合成与重平衡的直接对象。

### 先验干预路由如何在冻结门控上做轻量修正

只关均衡损失仍不够，转写与标签生成共享同一路由，全量微调的任务梯度会覆盖预训练先验，稀有词元依赖的专家分工最先被冲散。先验干预路由把预训练门控冻结并停止梯度，另学一条轻量事件分支做模式感知修正，新增参数每层约 8,600 个共约 0.4M 个，相对 30B 参数量级可忽略。推理沿用同一路由计算并用预测模式，保证训练与推理路由完全一致。

#### 冻结门控与轻量事件分支

记进入混合专家层的隐状态为 \(h_{t}\)，冻结门控 \(W_{g}\) 给出对数几率 \(\ell_{t}\) 与先验 \(p_{\mathrm{base},t}\)，事件分支另给模式 \(m_{t}\)、强度 \(\alpha_{t}\) 与按模式加权的专家偏移 \(\delta_{t}\)。模式分 3 类，词汇转写为 LEX，方括号标签区间内为 PARA，其余声学与提示结构词元为 TRANS。下图展示单层内冻结先验与事件分支在概率空间插值后再做 top-k 选择的完整链路，阅读时请先看左侧三色词元条再沿中间箭头看概率条形汇合处。

![原论文 Figure 2：Prior Intervention Routing (PIR) in one MoE layer.](/audio-research-portal/images/papers/2611.35670/figure-2-8a5747ddfde519e1.png)

*论文图 2：冻结门控先验与事件分支概率插值后再选专家的单层路由（原论文 Figure 2）。*

像素左侧灰色小块为 TRANS 声学词元，浅紫块 that was funny 为 LEX，橙色块方括号 laugh 为 PARA，箭头指向隐状态 \(h_{t}\)。上紫框为冻结门控经 softmax 得到蓝色先验条形，下橙框为模式、强度与偏移三头经加和再 softmax 得到橙色事件条形，两者在圆圈处按强度插值成紫色最终分布。右侧灰框标注 top-k 等于 8 并重归一化，深色条为示意选中集，选中组成可被干预改变，最终经 E2 与 E7 等专家汇合输出，初始化时干预为精确无操作。

#### 概率插值与恒等初始化

记 \(\ell_{t}\) 为冻结对数几率，\(\delta_{t}\) 为模式加权偏移，\(\alpha_{t}\) 为 0 至 1 之间强度，最终分布在概率空间混合先验与干预分布后再选专家。下式给出事件分布与最终分布的插值形式，是理解选中集可变与恒等初始化的关键，符号方向与图中圆圈汇合处一致，强度由下虚线回路送入汇合点。

\[\begin{split}p_{\text{event},t}&=\mathrm{softmax}(\ell_{t}+\delta_{t}),\\ p_{\text{final},t}&=(1-\alpha_{t})\,p_{\text{base},t}+\alpha_{t}\,p_{\text{event},t},\end{split}\]

该式计算目标是得到可做 top-k 选择的最终路由分布，其中 \(p_{\mathrm{event},t}\) 为加偏后 softmax，\(p_{\mathrm{final},t}\) 为 \((1-\alpha_{t})\) 倍先验加 \(\alpha_{t}\) 倍事件分布。直觉是在概率空间插值而非对数几率相加，因而可改变排序并换掉选中专家，这正是表达力来源。极端下 \(\alpha_{t}\) 趋 0 退回冻结先验，趋 1 则完全听从干预，\(U\) 为零时偏移为零而强度约 0.02 近似无操作。输出分布经 top-k 等于 8 选择与重归一化驱动专家加权求和，梯度只更新事件分支而不触冻结门控。模式标签零成本取自目标序列，方括号内为 PARA，其余回答为 LEX，其他为 TRANS，加权交叉熵权重为 1 比 2 比 0.5，初始化设 \(U\) 为零与偏置负 4 使强度约 0.018。

### 关闭均衡损失、类别重平衡与贪心解码执行路径

混合专家预训练用负载均衡辅助损失把词元均匀摊给专家，下游长尾微调中该损失持续把路由推向均匀，抹平稀有非言语词元依赖的预训练分工。本文把该系数全程置零，这是消融中最大单项增益，在 2,190 条稀有子集上标签 F1 从 0.652 升至 0.822。零系数不触主转写损失，只撤掉均匀性压力，让预训练路由先验得以保留。

#### 关闭均衡与类别重平衡

为对抗长尾，呼吸独占语句降采样一半，7 个最稀有标签上采样 5 倍，英文数据上采样 2 倍，公开池训练部分变为 161,978 条。该重平衡与关闭均衡损失叠加，在同一稀有子集上再升至 0.860，英文 F1 同步改善，说明两者分别缓解均匀压力与先验频率偏置。载体文本由 GPT-4o 按话题与长度多样性生成，标签经改编自公开音频标签插入提示的二次步骤插入，每标签每语种合成 10,000 条。

总损失为主转写损失加每层模式损失之和，系数 \(\lambda\) 取 0.01，模式头在每层受监督而冻结门控不受该信号影响。模式类别权重为 LEX 比 PARA 比 TRANS 等于 1 比 2 比 0.5，PARA 加权更高以补偿稀有，TRANS 权重最低因其多为结构词元。下式给出加权求和形式，理解时请注意模式损失只教何时以多大强度干预，不直接教转写内容。

\[\mathcal{L}=\mathcal{L}_{\text{ASR}}+\lambda\sum_{\text{layers}}\mathcal{L}_{\text{mode}},\hskip 18.49988pt\lambda=0.01.\]

该式计算目标是联合优化内容与干预时机，\(\mathcal{L}_{\mathrm{ASR}}\) 负责逐词元转写与标签生成，\(\mathcal{L}_{\mathrm{mode}}\) 在每层监督三分类模式。直觉是小系数让模式信号只做辅助校准而不淹没主任务，且该信号从不进入冻结门控。极端下 \(\lambda\) 过大使模型过分关注模式分类而损害转写，过小则学不会何时增强干预。输出梯度流向主干与事件分支的模式、强度与偏移矩阵，冻结的音频编码器、对齐模块与预训练门控不接收梯度，推理用预测模式因而与训练一致。

#### 优化配置与贪心执行

优化用 Megatron-SWIFT 在 8 张 A100 80 GB GPU 上以张量并行 2 与专家并行 8 加序列并行、bf16 精度训练，Adam 参数 \(\beta_{1}\) 为 0.9、\(\beta_{2}\) 为 0.95，学习率从 \(10^{-5}\) 余弦衰减至 \(10^{-6}\)，预热 2%，权重衰减 0.1，梯度裁剪 1.0，全局批 64，最大序列长 4,096，相应混合上训练一轮。推理用贪心解码温度 0、重复惩罚 1.1、至多 512 个新词元，后处理删除 16 标签外方括号、截断 12 重复长游程并对空输出回退 [breath]，20,589 条留存推理约 40 分钟。

### 同集对比与官方隐藏集上的得分落差

评测在 20,589 条分层留存集上进行，其中中文 19,619 条与英文 970 条，Track1Score 用原文公式的精确位置匹配重实现，表内标签 F1 为位置不敏感多重集 F1，字符错误率与词错误率在带标签文本上把标签视作原子词元。本任务无人工听测与神经代理质量分，均为基于对齐的客观计分。原文未披露码率与因果流式属性，无法按该维度对齐，只能按同一数据与同一解码条件比较。公平前提是同一留存集、同一确定性后处理与同一全自动输出，提交模型即留存最优模型，未做人工修正。

#### 同集协议与主表对照

下表完整呈现原文主结果表的全部行列，对比微调版 Whisper-medium 基线与先验干预路由系统在中文 F1、中文字符错误率、英文 F1、英文词错误率、总体 F1、留存 Track1 与官方隐藏分上的表现。阅读时请先看总体 F1 与留存 Track1 的跨行落差，再看双语分项是否同向，以判断增益是否集中于事件而非文字。

| System | zh F1 | zh CER | en F1 | en WER | All F1 | Track1 | Official |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline | 0.651 | 18.1% | 0.240 | 28.0% | 0.632 | 36.41 | 33.32 |
| Ours (PIR) | 0.911 | 4.43% | 0.794 | 8.21% | 0.903 | 78.48 | 49.82 |

本系统标签 F1 达 0.903，较基线 0.632 高 0.27，中文 F1 为 0.911 对 0.651，中文字符错误率 4.43% 对 18.1% 约为 1/4，英文 F1 为 0.794 对 0.240，英文词错误率 8.21% 对 28.0% 约为三分之一。留存 Track1 为 78.48 对 36.41，官方隐藏分为 49.82 对 33.32，其中官方中文 53.02 对 34.05，英文 46.63 对 32.59。提升主要来自稀有事件召回与分类，而非单纯文字错误下降。

#### 跨行落差与官方差距

留存集取自与训练相同的公开语料，域、标注惯例与长尾分布一致，因而分数为乐观域内估计，官方采用未见音频故双系统均下跌，基线由 36.41 至 33.32，本系统由 78.48 至 49.82，下跌更大恰因训练与留存同源。语言差距仍在，公开统一语料约 95% 为中文而双语计分各半，英文位置精度弱，英文多事件归一化标签距离约 2 倍于中文。重平衡把英文 F1 推高，1 比 1 双语合成在源头补足覆盖，但官方英文仍低于中文。

### 路由与重平衡的增益拆分及两类负结果

消融在公开池上做无先验干预路由的全量微调并控制训练预算一致，评价用留存集中覆盖全部稀有类的 2,190 条子集，标签 F1 同样为位置不敏感多重集口径。原文未报告方差与置信区间，只能比较单点均值，稀有子集刻意放大长尾因而绝对值低于全量总体。下表完整呈现原文训练配方消融表的全部行列，便于拆分关闭均衡损失与重平衡各自贡献。

| Configuration | F1 (rare subset) | en F1 |
| --- | --- | --- |
| natural dist., balancing loss on | 0.652 | 0.509 |
| natural dist., balancing loss off | 0.822 | 0.708 |
| rebalanced, balancing loss off | 0.860 | 0.720 |

自然分布加均衡损失时稀有子集 F1 仅 0.652，英文 F1 为 0.509，关闭均衡损失后升至 0.822 与 0.708，单项提升 0.17 为系统最大单项增益。再加降呼吸升稀有与英文的重平衡后达 0.860 与 0.720，说明两者可叠加。前者撤掉均匀压力保住专家分工，后者在先验频率层面纠偏，作用均集中于稀有标签召回与精度而非普通转写。

#### 负结果与长尾余量

两类不奏效的尝试同样重要，把 ESC-50 音效拼接入载体语音在 150 条时增益 1.5 个 Track1Score 点，增至 478 条反而下降 1.2 点，说明拼接声学不迁移。在 7 标签窄库存上训练的专家模型破坏全局标签校准，下降 3 点，窄化库存不能换来稀有精度。两者表明脱离真实语境的声学拼贴与缩小任务范围均非正途。

即使最强系统类别间仍悬殊，留存集上 [burp] 达 0.997，[lipsmack] 为 0.965，[moan] 仅 0.755，[yawn] 低至 0.261，长尾仍是主要误差源。原文未做先验干预路由各头与模式权重、强度偏置与系数的系统消融，也未报告多次种子的方差，缺失部分限制了对干预强度与模式监督各自贡献的细粒度归因。未评测范围包括噪声、远场与重叠语音下的事件鲁棒性。

### 域内乐观估计、标签歧义与复现边界

留存与官方的落差揭示核心假设边界，留存与训练同源同域同标注惯例，分数只能视作受控对比而非官方预测。官方未见音频在域与惯例上可能不同，本系统下跌更大正源于同源红利消失。语种偏斜亦然，统一语料约 95% 为中文而评分中英各半，英文位置误差更大，合成与上采样只能部分闭合差距，部署至均衡双语场景仍需预期英文弱于中文。

两类标签定义欠明确，不同资源处理不同，[hum] 可指短促类咕哝的发声，为公开语料主流用法，也是本训练数据继承的惯例，也可指持续旋律性哼唱接近唱歌。[lipsmack] 的咂嘴在声学上接近亲吻声，部分资源归入同一标签。若评估采用的惯例与训练继承的不同，失配将封顶可达分数，本文明确建议澄清这两处定义后再比较跨系统稀有类高低。

未验证条件包括流式与离线属性、延迟与 RTF (实时因子)、显存占用与长音频稳定性，原文仅披露 20,589 条留存推理约 40 分钟在 8 张 GPU 上，未给首包延迟、实时率与峰值显存。噪声、远场、电话带宽与重叠语音下的事件召回未经检验，也无人工听测对照。工程选型若面向实时助手，需先补测分块流式与噪声鲁棒性，不宜直接把域内分数当线上预期。

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，原文均未披露可运行包与下载链接，只能按披露超参重训。训练数据侧 8 源、合成接口与爬取过滤均有清单，优化侧超参与冻结边界完整，信号侧采样率与帧移缺失需自行对齐。无试听页可对照现象与基线，选型时应先复现留存对比再评估官方落差下的稀有类收益是否值得 30B 量级成本。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、码率、通道数与特征维度，仅披露任务为中文与英文录音的丰富转写，输出为带 16 种方括号标签的文本串，推理最大生成 512 个新词元，后处理截断 12 重复长游程。
- **训练与评测数据**：统一 7 源公开语料共 206,028 条，留存 20,589 条后训练 183,585 条加验证 1,854 条约 513 小时，另按每标签每语种 10,000 条合成约 320,000 条，网络爬取经质量门过滤后自训练加入，LibriSpeech 与 AISHELL 无标签朴素语音约占总量 20%，英文统一后仅约 5%。
- **算力与训练耗时**：Megatron-SWIFT 在 8 张 A100 80 GB GPU 上训练，张量并行 2、专家并行 8 加序列并行，bf16 精度，全局批 64，最大序列长 4,096，相应混合训练一轮，20,589 条留存推理约 40 分钟在 8 张 GPU 上。
- **核心超参数与配置**：Adam 参数 0.9 与 0.95，学习率 1e-5 余弦衰减至 1e-6，预热 2%，权重衰减 0.1，梯度裁剪 1.0，48 层混合专家每层 128 个专家选 8 个，模式三分类权重 1 比 2 比 0.5，模式损失系数 0.01，干预偏置负 4，贪心解码温度 0、重复惩罚 1.1。
- **推理速度与部署开销**：贪心解码至多 512 个新词元，20,589 条留存推理约 40 分钟在 8 张 GPU 上，原文未披露首包延迟、实时率、吞吐与峰值显存，参数量级为 30B、每词元约 3B 个激活参数，新增干预参数共约 0.4M 个。
- **开源产物与协议状态**：原文未给出代码仓库、权重下载与可直接运行系统的公开信息，复现需按论文清单与超参自行准备数据与训练。
- **附录与补充材料要点**：原文未设独立附录，关键细节均在正文，外部资源披露列出 8 源语料、合成接口、描述器、对齐器与语音活性检测工具，失效案例为拼接音效与窄库存专家模型的负结果，标签歧义讨论指出 [hum] 与 [lipsmack] 定义待澄清。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2611.35670v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：自留集全部F1达0.903与Track1Score达78.48，并在隐藏官方评测以49.82大幅超越基线的33.32。

- 核心优势：冻结预训练路由门并以身份初始化三头干预实现概率空间插值，给出完整公式与约0.4M参数代价。

- 核心优势：统一七源公开语料并按每标签每语言10k条合成约320k条，辅以爬取伪标注与三门质检修复长尾偏斜。

- 主要短板：训练与自留集同源致域内乐观估计，官方从78.48大幅回落至49.82而跨域校准尚未解决。

- 主要短板：英文自留仅970条致对比不确定性较高，合成留存率与爬取量及对齐时长阈值未披露且负结果无方差。

- 主要短板：主系统含先验干预路由但消融仅隔离均衡损失与重均衡，缺PIR独立对照且仅对比单个较弱Whisper基线。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
