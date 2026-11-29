---
title: "Towards Fair Speech Recognition: Mitigating Demographic Bias in End-to-End ASR Systems"
date: 2026-11-28
draft: false
description: "针对端到端语音识别中的种族偏差，DARe 在特征提取器后插入解耦分类与对抗重加权模块并用聚类伪标签替代人口统计标签，在三款主干上将公平性 p 值推至组内最高，而平均 WER 仍以全量微调最低为代价。"
tags: ["对抗训练", "聚类与类别匹配", "公平性", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "去偏模块 DARe 如何在不依赖人口统计标签下改善语音识别公平性"
paper_digest_original_title: "Towards Fair Speech Recognition: Mitigating Demographic Bias in End-to-End ASR Systems"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.325"
paper_digest_workbench_source_sha256: "6b84894db213356e0e91a2da87686d21d8ce85fbbda3630f8153151c3ccc4f78"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.325/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.325.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对端到端语音识别中的种族偏差，DARe 在特征提取器后插入解耦分类与对抗重加权模块并用聚类伪标签替代人口统计标签，在三款主干上将公平性 p 值推至组内最高，而平均 WER 仍以全量微调最低为代价。"
paper_digest_reader_sections: [{"heading":"自然对话中种族差异为何让端到端识别难以兼顾精度与公平","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DARe 在特征提取器之后插入可插拔去偏模块","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"内容与群体嵌入经解耦、分类与重加权实现分离","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"伪标签聚类与三项损失的渐进联合训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三款主干上公平性提升与精度代价的完整对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"公平结论成立的前提、未验证条件与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA"],"name":"Maliha Jahan"},{"affiliations":["Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA"],"name":"Thomas Thebaud"},{"affiliations":["University of Illinois Urbana-Champaign, Champaign, IL, USA"],"name":"Zsuzsanna Fagyal"},{"affiliations":["Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA"],"name":"Jesus Villalba"},{"affiliations":["University of Illinois Urbana-Champaign, Champaign, IL, USA"],"name":"Mark Hasegawa-Johnson"},{"affiliations":["Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA"],"name":"Laureano Moro Velazquez"},{"affiliations":["Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA"],"name":"Najim Dehak"}]
paper_digest_abstract_sha256: "6c15f7c5253b02c3cc03234c216d62c84e200ee089e545109afcd8ee96b61fd5"
paper_digest_sidecars: {"citation.bib":{"sha256":"2eef466c19be8bed889ed7beb9bb0502758a0eb4d84bdfba56da92c015eb7574","url":"/audio-research-portal/client/papers/2026-11-28/conference-c892594b795ee1979d11cfa4/citation.bib"},"citation.json":{"sha256":"48087a859efb98687d769c1fa2ab7be615caa4dce9a91c5a0ab15ba3107fc1bd","url":"/audio-research-portal/client/papers/2026-11-28/conference-c892594b795ee1979d11cfa4/citation.json"},"citation.ris":{"sha256":"fd6c6ccdf8d66b93efaf4f427f84621d7c2dbd560d98cf57d7848e6b16a7b348","url":"/audio-research-portal/client/papers/2026-11-28/conference-c892594b795ee1979d11cfa4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"04196c43b7232d725c9177c921b040441cd26dbceb5a76f604639703572e0cb5","url":"/audio-research-portal/client/papers/2026-11-28/conference-c892594b795ee1979d11cfa4/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.325"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.325"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.325"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.325/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.325.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bd164a67948eb567ce2828fec4d6863ded0a13ca9d45cf01080892b18e53c62a"
paper_digest_api_reader_plan_sha256: "19ea052da73cece280e6ba60ac83b00c814dcca7b7f1614887bf754a3f36a34f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d607f869e4bf69d632d9b764f86a3ce7438606e1b89c9a970a73da2ad7a60aeb"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ffa68c26ec3f949c2961cc6e30cc01898ec55cb81c6f4e308a2df54f9155424b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7ceba0fd14cc9ca1b060ac7bff3c6453af4a7b58bfe4031b513e9c0e526643be"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "48076da25ada77f0e38dd5ee24b4601ccf69607fc16af68c7d97ad9fb13832b8"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-training","label":"对抗训练"},{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"research_focus","id":"research_focus.fairness","label":"公平性"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "对抗训练"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 去偏模块 DARe 如何在不依赖人口统计标签下改善语音识别公平性

> 英文题目：*Towards Fair Speech Recognition: Mitigating Demographic Bias in End-to-End ASR Systems*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.325`
> DOI：`10.18653/v1/2026.lrec-1.325`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.325/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.325.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[对抗训练](/audio-research-portal/papers/?concept=method.adversarial-training)；[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Maliha Jahan：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Thomas Thebaud：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Zsuzsanna Fagyal：University of Illinois Urbana-Champaign, Champaign, IL, USA
- Jesus Villalba：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Mark Hasegawa-Johnson：University of Illinois Urbana-Champaign, Champaign, IL, USA
- Laureano Moro Velazquez：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Najim Dehak：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA

## 📌 核心摘要

**问题与瓶颈：** 该工作研究端到端语音识别中的种族人口统计偏置，输入为自然对话语音，输出为转写文本，以词错率衡量转写性能，以种族是否显著影响词错数衡量公平性。已有缓解多依赖已知人口统计标签、针对特定模型或单一属性，且多只比较各组词错率而缺少统计显著性检验，难以处理多属性与交叉性，也难以用于无标签数据。作者强调模型结构本身会引入或放大偏置，无约束微调易偏向多数语音变体，在降低平均错误率的同时扩大组间差距。

**核心思路与方法架构：** 与最接近的已知标签对抗或重采样基线相比，实质增量在于模型无关且人口统计标签无关的即插去偏模块 DARe，保留原识别主干而在特征提取器与后续网络之间插入解耦与重加权。单条语音先经预训练说话人编码器提取说话人嵌入并做 K 均值聚类得到伪组标签，内容编码器复用原特征提取器输出内容嵌入，组编码器采用相同结构但非共享权重并加池化输出组嵌入，解耦器 G2C 与 C2G 互相预测对方嵌入，聚类分类器迫使组嵌入可分，权重预测器将伪标签与内容嵌入拼接为每样本加权识别损失。通过极小极大交替优化实现解耦与难样本加权，DARe-FT 仅训练复制的双提取器与去偏子模块并冻结下游，DARe-Full 则同时放开全部主干参数，均为离线推理，论文中未声称流式或严格因果。

**关键实验与核心代价：** 在 FAI 数据集测试集上，以 Poisson 降偏差检验 p 值越高越公平与总体词错率（Word Error Rate, WER, 越低越好 ↓）为指标，Wav2Vec2 base 的 Full 取得组内最低 WER 0.21，DARe-Full 为 0.28，高于 Full 但低于基线 BL 的 0.31，而 p 值从 BL 的 0.0073 升至 DARe-Full 的 0.057，为组内最高。SEW tiny 的 Full 同样最低为 0.35，DARe-Full 与 BL 均为 0.48，p 值从 BL 的 0.0007 升至 DARe-Full 的 0.0024。Whisper small 的 Full 最低为 0.10，DARe-Full 为 0.14，低于 BL 的 0.27，p 值从 BL 的 0.0457 升至 DARe-Full 的 0.8301。代价是全量微调平均错误率占优但公平性 p 值偏低，Whisper 上 DARe-FT 的 p 值为 0.071，反低于 FT 的 0.111，出现退化。图 2 显示 Wav2Vec2 与 SEW 在缓解后各组相对 Asian 的对数相对差异缩小且更接近，Whisper 的 Black 与 White 间距反而增大。

**适用边界与深读导览：** 结论仅在英语 FAI 自然对话、Asian、Black 与 White 三类及以性别对数几率、预测年龄与信噪比为混杂的 Poisson 设定下成立，未覆盖其他语言、口音交叉性与实时部署成本，也未提供在线演示试听。深究损失权重调度、交替优化与 Poisson 建模可查阅下方方法概述和架构与实验结果章节对应表格与公式。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Maliha-Jahan/DARe> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自然对话中种族差异为何让端到端识别难以兼顾精度与公平

近年来端到端语音识别在平均精度上持续进步，但在说话人人口统计维度上仍存在系统性偏差。人口统计维度包括性别认同、母语等共性属性，已有研究覆盖性别、种族、社会与文化多个方向，例如对亚马逊、苹果、谷歌、微软与 IBM 5 套系统的比较发现其在讲非洲裔美国人白话英语的黑人说话人上明显更差，且差异主要来自声学而非语言模型，荷兰语系统中的性别、年龄与口音偏差也被反复记录。

本文任务可表述为输入为自然对话语音，输出为对应文字转写，用 WER（词错误率）衡量识别精度，并追问种族对错误数的影响是否在控制混杂后依然显著。所用 FAI 数据集包含 526 位说话人共 145.2 小时音频，说话人在真实对话中自认或被他人认定为不同种族、族裔与国籍，标签还记录认定方式为本人自认还是他人认定以及认定出现的语句或片段，本研究聚焦其中亚洲裔、黑人与白人 3 类，并按 75% 训练、 12.5% 验证与 12.5% 测试划分且验证与测试说话人未出现在训练中。

已有缓解路线各有物理或统计瓶颈。反事实增强与音色转换依赖平均频谱或跨语言转换，难以保留真实多样性与语言细节，基于基频与共振峰的手工扰动可能强化刻板印象并忽略组内差异。以聚类编号作特征并在推理时统一归入未知类的做法虽兼顾隐私，却可能在整体优化中牺牲低频簇，单热组别向量仅能处理二元分组，数据均衡与按表现分组的重采样依赖已知分组标签，域对抗训练需调节对抗强度且同样依赖已知域标签，数据整理路线则需要大量采集与标注投入。

更关键的是多数工作只比较各组 WER 高低，忽略相对改善与统计显著性，且较少处理由模型结构本身引入的偏差。本文把公平性形式化为泊松回归中的种族效应是否显著，显式建模性别对数几率、预测年龄与 SNR（信噪比）等混杂以及说话人随机效应，其中性别对数几率与预测年龄来自预训练分类器，信噪比由语音活动检测分离噪声段后对比信号与噪声功率得到，随机效应假设为零均值正态且方差与组别无关，再用降偏差检验对比加入种族前后模型的对数似然并以 \(p\) 值指示公平程度， \(p\) 值越高表示加入种族后拟合无显著改善，即更公平。

### DARe 在特征提取器之后插入可插拔去偏模块

与针对特定模型的去偏做法不同，DARe 的实质增量是模型无关与标签无关的可插拔设计。模块位于识别器的特征提取器与识别主体之间，保留原主干结构，将原特征提取器复制为内容编码器与群体编码器两个分支，前者经解耦优化只保留内容，后者同结构不同权重并附加池化以汇聚群体信息。伪群体标签来自冻结说话人编码器与聚类，不聚焦某一特定属性，因而可同时面向多属性及其交叉性。

为一次看清输入、双分支、去偏子模块与 3 类损失的连接关系，可先浏览下方架构示意。图中粉色为输入与伪标签，蓝色为去偏相关子模块，橙色为识别部件，黄色为说话人编码器，绿色为损失，箭头标明前向与监督回路，阅读时可沿左侧输入向右侧损失追踪，重点观察双分支在何处分叉又在何处经损失汇合。

[![原论文 Figure 1：Overview of the proposed approach.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/9425eb444944/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/9425eb444944/figure-1.png)

*论文图 1：去偏模块插在特征提取器与识别主体之间的双分支架构与三类损失回路（原论文 Figure 1）。*

图中左侧原始波形或频谱图同时送入上方内容编码器与下方群体编码器，群体编码器在特征提取后增加池化层以得到话语级群体嵌入。中央大框为去偏模块，内含权重预测器、内容到群体与群体到内容两个解耦器以及聚类分类器，右侧绿色方框分别为识别损失、两路均方误差损失与交叉熵损失。底部黄色说话人编码器输出说话人嵌入并经聚类得到伪标签，伪标签同时送入分类器与权重预测器形成监督与加权闭环。

以 1 秒自然对话片段为例，原始波形或频谱图按所用识别器要求输入，内容分支输出帧级内容嵌入 \(Z_C\) ，群体分支经池化输出话语级群体嵌入 \(Z_G\) 。\(Z_C\) 一路送入识别主体以产生转写，一路与伪标签拼接送入权重预测器得到样本权重，一路送入内容到群体解耦器得到预测 \(Z'_G\) 。\(Z_G\) 对称地送入另一解耦器得到预测 \(Z'_C\) 并送入聚类分类器，两路预测分别与真实嵌入计算均方误差，原文未披露采样率、帧长与特征维度等信号规格。

### 内容与群体嵌入经解耦、分类与重加权实现分离

双编码器与 3 个辅助部件分工明确，目标是让内容嵌入可识别但不可预测群体，让群体嵌入可预测伪群体但不可还原内容，同时让训练更关注难识别样本。内容编码器复用识别特征提取器并接受识别损失与解耦目标联合优化，群体编码器结构相同但权重独立并后接池化，两者输出维度原文未披露具体数值。

#### 内容解耦与群体分类

解耦器 G2C 试图从 \(Z_G\) 预测内容嵌入 \(Z'_C\) ，解耦器 C2G 反向从 \(Z_C\) 预测群体嵌入 \(Z'_G\) ，预测与真实之间的均方误差构成解耦损失。优化为极小极大形式，解耦器参数更新以减小预测误差，编码器参数更新以增大预测误差，从而迫使两类嵌入互相不可预测。若内容嵌入仍携带明显群体线索，解耦器将轻易拟合，编码器则受到惩罚并被推向更纯净的内容表示。

内容编码器因识别损失自然保留语言内容，为确保群体嵌入真正捕获群体信息，聚类分类器从 \(Z_G\) 预测伪聚类标签并以交叉熵损失监督。只有当 \(Z_G\) 具有群体可分性时，解耦将其从 \(Z_C\) 剥离才有明确对象，否则解耦可能移除无关变化或保留残余偏差。分类损失权重同样从极小逐渐增大，以缓慢引入公平约束。

#### 对抗重加权聚焦难样本

对抗重加权将伪标签与 \(Z_C\) 拼接后送入权重预测器，为每个样本输出标量权重，再将该样本识别损失乘以权重后聚合。优化对识别参数最小化加权总损失，对权重预测器参数最大化同一损失，权重预测器因而给难识别样本更大权重，给易样本更小权重，识别器被迫将容量转向代表不足或声学特殊的样本。该机制不直接修改标签分布，而是通过损失尺度改变梯度贡献。

### 伪标签聚类与三项损失的渐进联合训练

#### 伪标签聚类与编码器比较

伪标签流程先冻结说话人编码器提取话语级说话人嵌入 \(Z_S\) ，再用 K 均值聚类得到离散标签，聚类数 K 用肘部法则确定。该标签替代人口统计标签，既避免对性别与种族标注的依赖，也为多属性与交叉性提供统一载体，后续分类与加权均以此为准，聚类在 FAI 训练划分上完成，标签质量直接决定后续去偏上限。

为选出最富人口统计信息的编码器，作者比较 7 种预训练方案并计算轮廓系数、组间组内距离比 \(\rho\) 与概率线性判别分析分类精度。下表完整呈现 8 行 4 列数值，方向均为越高越好，为伪标签质量提供依据。7 套方案覆盖不同规模与预训练数据，比较在 FAI 训练划分上进行，轮廓系数与距离比用种族标签计算，分类精度用 80% 与 20% 划分训练测试。

| Spk. Emb. | Silh- ouette ↑ | ρ ↑ | PLDA Classi. ↑ |
| --- | --- | --- | --- |
| 1 | -0.069 | 1.05 | 0.71 |
| 2 | -0.012 | 1.18 | 0.81 |
| 3 | 0.008 | 1.03 | 0.80 |
| 4 | 0.005 | 1.05 | 0.83 |
| 5 | 0.004 | 1.03 | 0.82 |
| 6 | -0.069 | 0.7 | 0.83 |
| 7 | -0.058 | 1.09 | 0.79 |

表中第 3 套轮廓系数 0.008 为最高，第 4 套 0.005 次之，第 2 套距离比 1.18 为最高，第 7 套 1.09 次之，分类精度以第 4 套与第 6 套 0.83 并列最高，第 5 套 0.82 紧随其后。作者综合三列后选择第 5 套 TitaNet 大模型，而非任一单列最高者，7 套方案分别对应 WavLM 基座、X 向量、ECAPA、ResNet、TitaNet、Wav2Vec2 多语言版与 HuBERT 大模型。

#### 损失调度与交替优化

总损失为识别项 \(L_{ASR}\) 、分类项 \(L_{Clf}\) 与解耦项 \(L_{Dis}\) 的加权和，识别项按主干取联结时序分类损失或序列到序列损失，分类项为交叉熵，解耦项为两路均方误差之和。分类与解耦权重按随轮数增长的 S 形调度，从极小值缓慢增至设定值，中点轮处取一半强度，以避免早期公平约束压制内容学习。

极小极大通过交替更新实现，先用两步梯度上升更新权重预测器以最大化加权识别损失，再用一步梯度下降更新识别器与双编码器及辅助参数。对比设 5 种配置，BL 全冻结，FT 只调特征提取器，Full 全微调，DARe-FT 只训复制双提取器与去偏子模块而冻结下游，DARe-Full 全放开。学习率取 Wav2Vec2 为 \(10^{-5}\) 、SEW 为 \(10^{-7}\) 、Whisper 为 \(10^{-5}\) ，分别训练 60 轮、50 轮与 40 轮并以验证集 WER 选轮，FAI 按 75% 、12.5% 与 12.5% 划分且说话人不重叠，混杂用性别对数几率、预测年龄与 SNR 控制。

### 三款主干上公平性提升与精度代价的完整对照

评测同时报告总体 WER 与泊松降偏差检验 p 值，p 值越高表示种族对错误数的解释越不显著即更公平。泊松模型以亚洲裔为参照，系数为其他种族相对亚洲裔的对数相对预期 WER 差异，混杂已控制性别对数几率、预测年龄与 SNR 以及说话人随机效应。本研究未安排人工听测，MOS（平均意见分）与 CMOS（比较平均意见分）等主观分以及 UTMOS、DNSMOS 等神经代理分均未报告，结论完全基于客观错误率与统计检验。

#### 主结果的公平与精度权衡

下面为三款主干在 5 种配置下的完整对照，行按 Wav2Vec2、SEW 与 Whisper 分组，列按 BL、FT、Full、DARe-FT 与 DARe-Full 排列，单元格为 WER 与 p 值，数值保留原文精度且不换算为百分比，可直接比较公平与精度的此消彼长。阅读时先看同组内 Full 与 DARe-Full 的位置，再看 p 值随去偏的变化。

|  | BL | FT | w2v2 Full | DARe-FT | DARe-Full |
| --- | --- | --- | --- | --- | --- |
| WER | 0.31 | 0.29 | 0.21 | 0.30 | 0.28 |
| P-val | 0.0073 | 0.0086 | 0.0075 | 0.0103 | 0.057 |
| sew |  |  |  |  |  |
|  | BL | FT | Full | DARe-FT | DARe-Full |
| WER | 0.48 | 0.49 | 0.35 | 0.48 | 0.48 |
| P-val | 0.0007 | 0.0005 | 0.0011 | 0.0021 | 0.0024 |
| whisper |  |  |  |  |  |
|  | BL | FT | Full | DARe-FT | DARe-Full |
| WER | 0.27 | 0.21 | 0.10 | 0.21 | 0.14 |
| P-val | 0.0457 | 0.111 | 0.4111 | 0.071 | 0.8301 |

3 组中 WER 最低均为 Full 全量微调，数值分别为 Wav2Vec2 的 0.21、SEW 的 0.35 与 Whisper 的 0.10 ，而 DARe-Full 对应为 0.28、0.48 与 0.14 ，并未在平均错误率上占优。公平性则相反，DARe-Full 的 p 值在 3 组均为最高，分别为 0.057、0.0024 与 0.8301 ，相对各自 BL 的 0.0073、0.0007 与 0.0457 均有提升。DARe-FT 的 p 值同样高于多数基线但幅度较小，表明无约束微调倾向过表征语音而放大差异，去偏以少量平均精度为代价换取统计公平。

#### 系数条形图的细节走向

为观察种族系数相对亚洲裔参照的变化，可先看下方三联条形图。每联纵轴为对数相对 WER 差异，横轴对比冻结预训练与缓解后，蓝色为黑人，橙色为白人，柱越短表示越接近亚洲裔，两柱越接近表示黑白之间越均衡，阅读时注意三联纵轴量程并不相同。

[![原论文 Figure 2：The log-relative difference in expected WER between other races and Asian race.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/9425eb444944/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/9425eb444944/figure-2.png)

*论文图 2：以亚洲裔为参照的三组黑人与白人对数相对错误率在缓解前后的变化（原论文 Figure 2）。*

像素显示顶部 Wav2Vec2 联中缓解后两柱均略缩短且间距缩小，中部 SEW 联中黑柱基本持平而白柱略缩短，整体仍向零线靠拢，符合差距缩小的判断。底部 Whisper 联例外明显，缓解后黑柱大幅缩短至接近零线而白柱仅略有缩短，黑白间距反而拉大。原文指出这可能与黑人与白人向未知与多种族类别靠拢有关，因而不能说 3 组全面改善，需单独说明 Whisper 的组间均衡未同步提升。

### 公平结论成立的前提、未验证条件与复现核对

公平改善的统计含义依赖泊松假设与混杂建模充分性，包括以亚洲裔为参照、以性别对数几率、预测年龄与 SNR 为混杂、以说话人随机效应吸收个体差异。若性别年龄预测本身有偏或 SNR 估计受语音活动检测误差影响，残余混杂仍可能污染种族效应。评测仅覆盖亚洲裔、黑人与白人 3 类，未涉及族裔、国籍、未知与多种族等更细划分，多属性与交叉性同时纠偏的声称在此仅以种族验证。

部署层面的未验证条件较多。实验为离线全量微调与冻结推理，未报告流式分块、前瞻窗口、实时系数与显存占用，也未给出方差、置信区间与失效案例剖析。SEW 组 p 值即使经 DARe-Full 提升后仍仅 0.0024 ，仍处于显著不公平区间，Whisper 组黑白间距拉大的例外表明平均 p 值提升不等于任意两组均衡。消融缺失使解耦、分类与重加权各自贡献无法定量归因。

复现核对需区分三件事。正文给出 GitHub 链接指向去偏模块实现，第三方检查显示该链接当前可达，但证据归为第三方提及未确认为作者资源已公开。三款主干均来自 Hugging Face 公开检查点，FAI 数据集划分与说话人不重叠条件已交代，但训练硬件型号数量、耗时与随机种子原文未披露。附录主要为参考文献而无补充证明或额外消融，许可限制原文未说明。

工程选型上若目标是降低尾部风险与跨地区人口变化时的波动，DARe-Full 在三款主干上均将 p 值推至组内最高且总体 WER 与冻结或特征微调基线接近，可优先考虑。若首要目标是压低平均 WER ，全量微调仍占优，但需承担种族差异放大的代价。实际落地前应在自身数据上复算分群 WER 与降偏差 p 值，并补测延迟与内存，避免将单数据集的统计公平直接等同于线上体验公平。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长通道与码率输入按主干取原始波形或频谱图群体分支含池化未报告前瞻延迟与 RTF 实时系数
- **训练与评测数据**：FAI 英语自然对话语料共 526 位说话人 145.2 小时音频聚焦亚洲裔黑人与白人按 75% 训练 12.5% 验证 12.5% 测试划分且验证测试说话人与训练不重叠混杂用预训练性别年龄分类器与 Silero 语音活动检测器估计
- **算力与训练耗时**：原文未披露 GPU 型号数量训练步数耗时与随机种子推理硬件亦未说明仅给出学习率轮数与验证集选轮规则
- **核心超参数与配置**：学习率按主干区分 Wav2Vec2 为 10 的负 5 次方 SEW 为 10 的负 7 次方 Whisper 为 10 的负 5 次方分别训练 60 轮 50 轮与 40 轮交替两步最大化权重预测器一步最小化其余参数分类与解耦权重按 S 形随轮数渐增
- **推理速度与部署开销**：原文未披露延迟吞吐显存与实时系数参数量约为 Wav2Vec2 基座 95,000,000 Whisper 小型 244,000,000 SEW 微型 6,000,000 仅报告测试集 WER 与 p 值
- **开源产物与协议状态**：论文正文给出 GitHub 链接指向去偏模块实现第三方检查显示该链接当前可达但证据归为第三方提及未确认为作者资源已公开三款主干检查点来自 Hugging Face 数据与脚本许可原文未说明
- **附录与补充材料要点**：原文无独立附录证明参考文献后无补充消融与失效案例许可限制未说明交叉性与多属性同时纠偏的额外验证缺失

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.325`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.325/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.325.pdf)
- DOI：`10.18653/v1/2026.lrec-1.325`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：模型无关且标签无关的即插DARe模块结合伪组聚类与双向解耦及对抗重加权，设计自洽完整。

- 核心优势：在三主干上DARe-Full均取得组内最高p值且保留负结果，并以带混杂控制的Poisson检验评价公平性。

- 主要短板：缺少解耦器、分类器与重加权的分项消融，无法判断公平增益的主导来源。

- 主要短板：正文称两种去偏变体在全部主干上均提升p值，但显示Whisper的DARe-FT为0.071低于FT的0.111，存在表文矛盾。

- 主要短板：K值、公平权重初值与mid_point及优化器批量硬件等关键配置缺失，影响复现完整性。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
