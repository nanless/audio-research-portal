---
title: "HiPAD: A Unified Gait, Audio-Visual, and Personality Fusion Network for Depression Detection, with a Hierarchical Personality Ablation and the Calibration Limits of Domain-Adapted LLMs"
date: 2026-12-15
draft: false
description: "同一套融合网络在六条赛道下显示人格描述带来约 0.5 赛道分增益而领域适配大模型破坏回归校准与小容量更稳"
tags: ["LoRA", "多模态学习", "RNN", "会话抑郁风险筛查"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "人格描述为何主导抑郁检测及小样本下的校准边界"
paper_digest_original_title: "HiPAD: A Unified Gait, Audio-Visual, and Personality Fusion Network for Depression Detection, with a Hierarchical Personality Ablation and the Calibration Limits of Domain-Adapted LLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836618"
paper_digest_workbench_source_sha256: "02aec64d2084848e45320979e48b4f45a2053ee68fe963a084da8a3c225acfa7"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836618"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2610.14961v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "同一套融合网络在六条赛道下显示人格描述带来约 0.5 赛道分增益而领域适配大模型破坏回归校准与小容量更稳"
paper_digest_reader_sections: [{"heading":"为何 150 词的人格描述比声像步态信号更能决定抑郁判断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一套双向长短时记忆网络如何覆盖六条人格增强赛道","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"人格四层剥离与双分支时序编码拼接融合的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨赛道综合分与音频特征在固定结构下的胜负格局","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"真剥离的增益构成领域适配大模型的校准失配与小样本容量边界","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"小样本单语种与可复现范围决定的使用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Kozminski University, Warsaw, Poland, WarsawIQ, Warsaw, Poland"],"name":"Karol Chlasta"},{"affiliations":["WarsawIQ, Warsaw, Poland"],"name":"Piotr Struzik"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"4d804ab154f77ec83ebbb0fc3f5955f106217e949662380202dc23dfcf0acae5","url":"/audio-research-portal/client/papers/2026-12-15/conference-6a59b02b1b1cfe9c334ff75f/citation.bib"},"citation.json":{"sha256":"7be13e5563533cbd484e141de7d3f97b274aebb585a02d86dfdc541dbe6ade1b","url":"/audio-research-portal/client/papers/2026-12-15/conference-6a59b02b1b1cfe9c334ff75f/citation.json"},"citation.ris":{"sha256":"a797788e63441a3fdd0c1bcc6f00eca56131840ad56a69584b6bf67bdd6ab5d3","url":"/audio-research-portal/client/papers/2026-12-15/conference-6a59b02b1b1cfe9c334ff75f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cc7fb5ab2770b085c699ce6f94cb390dff03e849ad635cd392622b153ff879ea","url":"/audio-research-portal/client/papers/2026-12-15/conference-6a59b02b1b1cfe9c334ff75f/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836618"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836618"
paper_digest_conference_doi: "10.1145/3767308.3836618"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836618"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2610.14961v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bf1df76e009f05177b22a123d47a50e5ad063e4b6bfc4f7090c2db26a4105445"
paper_digest_api_reader_plan_sha256: "4e5bbef488935acd0f440ad060b39cb3b109a992ab17b29301c46a7963a433db"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6452f8344721cb8c3df4b1c4a43e6abed45d091f15912aa3df73f6c50d367726"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3f9ca2a1b939d5780a76bdef9a6e217d0f4ffbae3cdac48b1cf15321f93a56a7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f21cafe55ea9bbaffca04deb1bf5d2eeb8dc89b2e2c71bb73f5fbb0601923e6d"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f22fe1e3579c2342b157a07291c07b4445038476ce73398d7f935e7e3842e86a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "da676c0fd1a968b316eddfbd5efc2afbfbf71aeec88aeef4da8aea5d6ae84d4d"
paper_digest_publication_view_derivation_sha256: "6593fbbadcec09e3035ba3134d232b134b75bd9e3314a733f28e0d2142b98ec4"
paper_digest_publication_view_article_sha256: "5489c97121dfa1d12646976c627503dc12940b89e2f37ba8b47f5cfee6752c69"
---

# 📄 人格描述为何主导抑郁检测及小样本下的校准边界

> 英文题目：*HiPAD: A Unified Gait, Audio-Visual, and Personality Fusion Network for Depression Detection, with a Hierarchical Personality Ablation and the Calibration Limits of Domain-Adapted LLMs*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836618`
> DOI：`10.1145/3767308.3836618`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836618) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2610.14961v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Karol Chlasta：Kozminski University, Warsaw, Poland, WarsawIQ, Warsaw, Poland
- Piotr Struzik：WarsawIQ, Warsaw, Poland

## 📌 核心摘要

**问题与瓶颈：** MPDD-AVG 2026 设 Elder（≥ 60 岁）与 Young 两个队列，各配 G+P（步态）、A-V+P（音视频）、A-V-G+P（两者）三种模态组合，均含人格描述，共六个子赛道。每名被试提供步态 IMU 序列、普通话访谈音视频（每人至多 4 个访谈段）与约 150 词元英文人格描述（含大五特质、人口学，Elder 另含疾病类别），另有中文转写访谈文本向量。既有参赛多按赛道定制，架构差异与数据差异混杂，且既有人格消融保留大五数值，属于软消融。在每队列仅 87 例至 88 例训练、22 例至 23 例测试的小样本下，表示规模与输出校准而非架构选型可能成为瓶颈。

**核心思路与方法架构：** HiPAD 以同一容量配置覆盖五赛道，仅以模态列表实例化，缺失模态补零，非人格模态不少于 2 个时才做交叉注意力，人格流恒旁路注意力仅做拼接。沿单被试追踪，步态、音频 eGeMAPS 65 维或 wav2vec2-base 768 维、视频 OpenFace 2.0 710 维经线性投影至模型宽度 h = 128（2 层双向长短时记忆网络每方向 64 维），时间注意力加权得各模态向量，音视频各段先由同一网络编码再经可学习 softmax 池化合并段间信息。人格侧将冻结 RoBERTa-large 1024 维描述向量、18 维结构向量投影与中文 RoBERTa 768 维访谈文本投影拼接，经 3 层带残差编码器得人格向量，再与非人格向量拼接送入 3 层分类头与可选 2 层 PHQ-9 回归头。标签为二分类 PHQ-9 ≥ 10、三分类 none < 5 / mild 5-10 / severe ≥ 10（原文如此报告，10 处与 mild 上界重叠，原文未解释排他）与 PHQ-9 预测值范围 0 至 27 分，Young 三分类用自身回归预测值在 5.0 / 7.0 处阈值化，Elder 用三分类头取最大。

**关键实验与核心代价：** 在官方 CodaBench 排行榜步态加人格赛道上，最终集成 Elder TLS 0.647 高于 L0 的 0.099，Young TLS 0.578 高于 L0 的 0.113，论文报告协议匹配 L2 平均增益 +0.499，最终集成平均 +0.507，L0 二元 Cohen’s κ 双队列均为 0.00 处于机遇水平。在同一 Elder 步态加人格排行榜上，LoRA 7B 二元 κ 0.776 高于冻结 RoBERTa-large 的 0.646，增量 +0.13，但 TLS 0.582 低于 L2 的 0.632 与最终集成的 0.647，CCC 从 0.549 变为 0.415 且三元 κ 从 0.677 变为 0.553，混合头 TLS 回升至 0.624，定位损伤在回归校准。在固定 HiPAD 架构的音视频赛道上，eGeMAPS 均高于 wav2vec2，如 Elder A-V-G+P 的 0.477 高于 0.459。统一五赛道 HiPAD 平均 G-Score 为 0.482，含非 HiPAD 条目的最优提交为 0.496，e5-mistral 4096 维验证二元 κ 达 0.91 但排行榜 TLS 仅 0.473，呈现容量代价，原文未报告延迟或吞吐实测。

**适用边界与深读导览：** 结论成立前提是中文普通话访谈加英文人格描述的小队列、冻结中等编码器加深集成、TLS 等权平均 F1、CCC 与 κ 的口径，超出该人群、语言与评分口径的泛化未经检验，Elder 分数为挑战关闭时 CodaBench 分数而非组织方复现前三。深读值得核查真消融如何把大五数值移出基线、混合头如何把分类增益与回归失准分离、以及为何加宽隐层、加大嵌入与增加模态在不足 100 例时一致失效而加深集成有效，同时注意附录验证表与正文在队列归属上的字面出入。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 为何 150 词的人格描述比声像步态信号更能决定抑郁判断

抑郁症影响超过 280,000,000 人，自动评估需要同时利用稳定的特质风险与 momentary 的精神运动症状。MPDD-AVG 2026 挑战组织 6 条赛道，覆盖老年组 Elder 与青年组 Young，并组合 3 种模态集合，分别为步态加人格 G+P 与音视频加人格 A-V+P 以及三者全有 A-V-G+P，每条赛道都附带人格描述。每名受试者提供步态惯性序列与普通话访谈音视频与约 150 词的人格英文描述，模型需同时给出二分类与严重度三分类与连续 PHQ-9 分数，二分类以 PHQ-9 ≥ 10 判为抑郁，三分类为无 ＜ 5 与轻度 5 至 10 与重度 ≥ 10，连续预测 \(\hat{r}\) 落在 \([0,27]\) 区间内，阈值比较符与相等时的归属均按原文保留。

#### 信号含义与三类预测目标

步态的步幅与步频与不对称反映迟滞与活力下降，音频的基频范围与响度方差与抖动闪烁反映唤起变化，视频的面部动作单元映射扁平情感与精神运动性迟滞，人格描述则捆绑大五特质与人口学与老年组疾病史，直接关联抑郁风险。本文转录仅把整段普通话访谈转成文字并平均为一名受试者一个向量，不做谁在何时说话的分离标注，访谈音频经 Whisper large-v3 转写再经中文 RoBERTa 编码为 768 维句向量，对一名受试者的 3 至 4 轮会话平均汇聚得到转录向量 \(t\)，该向量进入人格支路而非声学支路。

赛道分 TLS（赛道级综合分）定义为分类 F1 与一致性相关系数 CCC 与科恩 \(\kappa\) 三者均值，其中分类 F1 为二分类与三分类宏平均 F1 的均值，\(\kappa\) 为二分类与三分类科恩 \(\kappa\) 的均值，CCC 为 PHQ-9 一致性相关系数，三者权重相等。跨赛道综合分 G-Score 为 6 条赛道 TLS 的均值，这种先在任务内平均再跨指标平均的宏平均不同于把样本混在一起算一次，阈值附近的边界误差会被三分类 \(\kappa\) 放大，青年组压缩分布因此更吃亏。

#### 小样本带来的结构性限制

老年组训练 87 人、测试 23 人，青年组有 88 人用于训练、22 人用于测试，训练 PHQ-9 均值相近而青年组标准差更小且轻度带样本近 2 倍，集中在三分类阈值附近。以往人格增益沿用保留大五分值的软剥离基线，低估了人格模态贡献，领域适配大模型虽提升分类却破坏回归校准，容量稍增即过拟合，本文用同一套容量配置 \(h=128\) 覆盖多条赛道，正是为了让赛道间差异反映数据而非结构，这些是后文消融要隔离的因素。

### 同一套双向长短时记忆网络如何覆盖六条人格增强赛道

为避免结构差异混淆数据差异，HiPAD 对 6 条赛道使用同一套容量配置，所有可用非人格模态共享两层双向长短时记忆编码加时间注意力汇聚，缺失模态补零，人格支路始终不参与跨模态注意力而只做拼接。音频与视频各自把至多 4 段独立访谈片段先分段编码再经可学习柔性最大值汇聚，下段流程示意展示了这一下而上的汇合顺序，理解该顺序是读懂后文容量分析的前提。

[![原论文 Figure 1：HiPAD pipeline. Gait, audio, and video pass through cross-modal attention only when at least two…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a4efa8414960/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a4efa8414960/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 1（出版显示裁切）。

*论文图 1：分层人格感知抑郁检测流程示意步态音视频分支汇聚与人格支路拼接（原论文 Figure 1）。*

从本次收到的像素可见，底部灰色输入框分别为步态惯性与音频至多 4 对与视频至多 4 对以及人格嵌入加结构加转录向量，中部浅蓝色框为分段双向长短时记忆加注意力与可学习对汇聚，得到 \(z_{g}\) 与 \(z_{a}\) 与 \(z_{v}\)，右侧橙色框为深层人格编码器得到 \(z_{p}\)，顶部粉色虚线框标注残差式单头注意力更新，箭头一律自下而上，缺失模态对应分支以零向量占位而不参与计算。顶部为完整的三层多层感知机二分类与三分类头与两层多层感知机 PHQ-9 回归头，拼接层分别向它们输出，前者给出二分类与三分类预测，后者给出连续 PHQ-9 预测，回归头为可选配置。

#### 统一容量与缺失补零的执行规则

每个可用非人格模态 \(m\) 的原始帧序列 \(f_{m}\) 形状为时间步 \(T_{m}\) 行特征维 \(d_{m}\) 列，先线性映射到模型宽度 \(h=128\)，每方向隐状态 64 维拼接为 128 维，再经时间注意力矩阵 \(W_{a}\) 为 \(1 \times h\) 对每帧打一标量权重加权求和得到 \(z_{m}\)。当至少两个非人格模态同时存在时，每对有序模态按步态与音频与视频固定顺序依次做残差缩放点积更新，单个非人格模态的步态加人格组不做跨模态注意力，人格向量从不作为查询或键参与，只在最后拼接，融合维度为 \(h \times |M|\)。

#### 一秒信号的张量形状变化与方向说明

教学例子如下，取 1 秒音频为例，eGeMAPS 以 100 ms 帧移得到约 10 帧 65 维序列，形状为 \(T_{a}=10\) 行 \(d_{a}=65\) 列，经映射到宽度 \(h=128\) 后汇聚为 128 维向量 \(z_{a}\)，视频 OpenFace 710 维与步态惯性序列同理但帧率与原始采样率原文未披露，音频与视频若有多段则第二层可学习汇聚在段间再汇聚。人格侧把 1024 维冻结文本向量与 18 维结构向量与 768 维转录向量拼接后经三层多层感知机加残差映射到 \(z_{p}\)。双向长短时记忆的前向从过去到未来与后向从未来到过去在训练与推理时方向一致，都是对已观测完整序列的编码，不存在扩散模型式的反向采样去噪过程，本文也无检索步骤，只有拼接与注意力两种融合。

### 人格四层剥离与双分支时序编码拼接融合的分工

人格层次把挑战提供的人格描述模态拆为四层，L0 为真剥离，只保留步态编码器与转录向量，去掉文本嵌入与全部 18 维结构特征含大五分值与人口学与疾病标志，L1 仅保留 18 维结构向量，其中大五每项取值在 \([1,15]\) 区间，另含年龄与性别与经济压力 0 至 4 与家庭人数与老年组疾病独热编码，L2 在 L1 上加冻结 RoBERTa-large 的 1024 维句向量，L3 为领域适配大模型。转录向量 \(t\) 在 L0 两侧都存在，因此后文增益不能归因于转录，这是理解真剥离的关键。

#### 结构特征与文本嵌入的变量类型与去向

结构向量 \(s\) 为 18 维数值向量经小多层感知机投影，转录向量 \(t\) 为 768 维语义向量经另一小投影，人格文本嵌入 \(e_{p}\) 在 L2 为 1024 维冻结向量，在 L3 为 3584 维或 8192 维或 4096 维，三者拼接为 \(x\) 再经三层多层感知机加线性残差得到 \(z_{p}\)。L3 中 7B 模型经秩 64 缩放 128 的低秩适配分两阶段先在 DAIC-WOZ 做 PHQ-8 回归再在 MPDD 训练集做 PHQ-9 回归，72B 模型经 4 比特量化同流程，e5-mistral 为 4096 维冻结对照，维度类型均为连续嵌入，输出都去往最后的拼接层而非注意力层。

#### 分头训练损失与冻结边界及离线推理路径

每个任务头单独训练，二分类与三分类头用焦点损失伽马 \(\gamma=2.0\) 加标签平滑 0.1，三分类头另加序期望秩惩罚权重 \(\lambda_{ord}=0.5\)，辅助 PHQ-9 头在启用时加对数归一化分数上的均方误差权重 \(\lambda_{reg}=0.3\)，优化器 AdamW 批大小 8 至多 120 轮，在验证宏平均 F1 上耐心 30 轮早停，权重衰减步态组为 \(10^{-5}\) 量级而音视频组为 \(10^{-4}\) 量级，学习率分别为 \(8\times 10^{-5}\) 与 \(3\times 10^{-4}\)，并用混合增强。\(k\) 折交叉验证主实验取 \(k=4\) 而集成深度研究取 \(k=8\)，每折 6 种子，集成验证 \(\kappa\) 前 5 检查点，特征按训练划分统计量做标准化。三分类解码老年组取分类头最大值，青年组对自身回归输出 \(\hat{r}\) 在 5.0 与 7.0 处划分，阈值作用于预测而非标签。推理为离线受试者级预测，无分块流式前瞻窗口披露，延迟与吞吐与显存原文未披露，集成不增加参数只增加前向次数。

### 跨赛道综合分与音频特征在固定结构下的胜负格局

评测按官方 CodaBench 排行榜计分，每次提交只暴露聚合 TLS，无法做事后误差分解，公平性前提是除老年音视频加人格一条外其余 5 条均为同一 HiPAD 容量 \(h=128\) 与 1024 维以内嵌入，唯一的 0.484 老年音视频加人格最优提交来自另一套文本可靠性门控加人格条件注意力的非统一网络，仅发布预计算预测而无可重训权重，因此所有跨赛道比较与 headline 结论都排除该行，统一综合分 G-Score 取统一网络的 0.397 得到 0.482，含该行的最优提交综合分为 0.496，最终以主办方独立复现验证的排行榜为准，青年 3 条赛道均为第 2 名。

#### 人格增益的赛道分对比

下表为官方排行榜上的人格描述模态增益，L0 为步态加转录且去掉一切人格派生特征，L2 加 18 维结构与 RoBERTa-large 嵌入，最终行为任务专用集成，增量列为相对 L0 的提升，理解分母是关键，每一增量都是同赛道同协议下的赛道分之差而非占参考词数的比例。

| Level | Features | Elder | Young | ΔE | ΔY |
| --- | --- | --- | --- | --- | --- |
| L0 | Gait+transcript, no personality | 0.099 | 0.113 | — | — |
| L2 | +struct + RoBERTa-large (𝑘=4) | 0.632 | 0.578 | +0.533 | +0.465 |
| final | +task-specific ensemble | 0.647 | 0.578 | +0.548 | +0.465 |

表中老年组 L0 为 0.099 而青年组 L0 为 0.113，L2 升至 0.632 与 0.578，最终集成老年组达 0.647 而青年组保持 0.578，老年增量为加 0.533 与加 0.548，青年增量 2 次均为加 0.465。按原文复算一步，协议匹配的 L2 平均增益为 0.533 加 0.465 之和除以 2 得到 0.499，最终集成平均为 0.548 加 0.465 之和除以 2 得到约 0.507，与正文 headline 一致，且该增益远超表内任何音视频赛道分数，步态加人格平均 0.612 而音视频平均 0.417。

下图把上表真剥离的落差可视化，单面板纵轴为赛道分，横轴为老年步态加人格与青年步态加人格两种条件，灰色为无人格而深蓝为有人格，柱顶标注 0.099 对 0.647 与 0.113 对 0.578，柱间绿色标注加 0.548 与加 0.465，老年组绝对高度与增益均为两组极大，但两组 L0 都贴近随机水平，二分类 \(\kappa\) 均为 0.00，说明在此容量匹配结构下步态加转录几乎不携带 severity 信号。

[![原论文 Figure 4：Track-Level Score with and without personality (true ablation), Elder and Young G+P.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-4.png)

*论文图 4：老年与青年步态加人格赛道上有无真人格剥离的赛道分增益柱状图（原论文 Figure 4）。*

该图直接解释的观察是人格描述模态是步态赛道上几乎唯一的判别信息，而非步态本身强，软剥离因在基线保留大五分值而大幅低估贡献，且验证集上结构特征已能恢复较强分类，老年二分类 \(\kappa\) 达 0.67 量级，青年为 0.53 量级，文本嵌入对青年的提升远大于老年，这一不对称在后文验证拆分表中还会出现。

#### 音频特征在固定结构下的胜负

下表为固定 HiPAD 结构下的音频特征对比，胜者列只在同结构同赛道内有效，最下一行非统一网络的老年音视频加人格不参与同结构比较，换指标或换结构需另起一句，不把该行的 0.484 判给表示本身。

| Sub-track | Cohort | wav2vec2 | eGeMAPS | Winner |
| --- | --- | --- | --- | --- |
| A-V+P (16078) | Elder | — | 0.397 | — |
| A-V-G+P (16077) | Elder | 0.459 | 0.477 | eGeMAPS |
| A-V+P (16033) | Young | 0.336 | 0.396 | eGeMAPS |
| A-V-G+P (16034) | Young | 0.386 | 0.397 | eGeMAPS |
| A-V+P (16078), non-HiPAD§ | Elder | 0.484 | — | — |

表中老年全模态自监督表示 0.459 对手工集 0.477，青年音视频加人格 0.336 对 0.396，青年全模态 0.386 对 0.397，胜者均为 eGeMAPS，老年音视频加人格统一网络手工集为 0.397 而非统一网络自监督表示为 0.484，两数来自不同模型类，差距加 0.087 的解耦需要同协议重训双方，而发布物不支持该实验。视频侧开发期 DenseNet 同样弱于 OpenFace 动作单元而未提交，此为未胜出项。

下图为上表 4 组条件的柱状呈现，单面板纵轴为赛道分 0.0 至 0.6，横轴为老年音视频加人格与老年全模态与青年两组共 4 种条件，每组左侧深蓝为自监督表示右侧橙色为手工集，星标落在 3 个同结构对比的橙色柱上方，数值自左至右为 0.484 对 0.397 与 0.459 对 0.477 与 0.336 对 0.396 与 0.386 对 0.397，最左侧斜纹柱顶另有非统一网络标注，提醒读者该柱条件不同。

[![原论文 Figure 2：wav2vec2 vs. eGeMAPS Track-Level Score across the A-V sub-tracks (stars mark winners); the Elder…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-2.png)

*论文图 2：四组音视频赛道上两种音频表示的赛道分柱状对比与胜者星标（原论文 Figure 2）。*

该图直接解释的趋势是同结构下临床动机的手工特征在不足 100 名样本时更稳，自监督表示能否捕捉老年嗓音震颤与气息声等手工统计量遗漏的线索仍未被检验，需要受控的同结构老年音视频加人格重训，而该重训当前不被发布物支持，故不作推测。

### 真剥离的增益构成领域适配大模型的校准失配与小样本容量边界

消融的目的是隔离增益来源与容量因素，所有条件保持同一结构与 \(k=4\) 折与 6 种子，只有人工听测缺失是短板，全文无 MOS 与 CMOS 与 ABX，神经代理指标也未使用，判断完全依赖排行榜赛道分与验证 \(\kappa\)，验证在小样本下系统性高估 held-out，因此相对验证比较只报相对顺序而不报绝对可迁移数值。

#### 结构分量与文本分量的验证拆分

下表为 held-out 验证上的结构与文本拆分，取验证 \(\kappa\) 前 5 集成在折与种子上平均，L1 仅 18 维结构，L2 加 RoBERTa-large 描述嵌入，指标方向均为越高越好，上升未必在排行榜成立，需紧跟模型名与指标逐项比较。

| Level | Elder Bin 𝜅 | Elder Ter 𝜅 | Young Bin 𝜅 | Young Ter 𝜅 |
| --- | --- | --- | --- | --- |
| L1 (struct only) | 0.669 | 0.495 | 0.527 | 0.411 |
| L2 (+RoBERTa-large) | 0.554 | 0.559 | 0.814 | 0.751 |

表中老年二分类 \(\kappa\) 由 L1 的 0.669 降至 L2 的 0.554，而三分类由 0.495 升至 0.559，青年二分类由 0.527 大幅升至 0.814，三分类由 0.411 升至 0.751。例外是老年二分类在验证上加入文本反而下降，青年则全面大涨，说明文本对压缩在阈值附近的青年分布帮助更大，而老年验证与排行榜存在落差，验证最优不等于排行榜最优，e5-mistral 验证二分类 \(\kappa\) 达 0.91 却在排行榜仅 0.473 即是同类过拟合的极端。

下表对比既往人格增益设计，三行量纲与剥离定义均不同，不能直接比数值大小，只能对比设计，理解分母与基线构成是关键，次数增加时占比仍可能下降的道理在此同样适用，弱基线会机械放大相对增益。

| System | Encoder | Ablation | Metric | Gain |
| --- | --- | --- | --- | --- |
| P3HF [10] | GPT-4→BERT-768 | Soft | Acc. | +0.055 |
| Fosafer [30] | ChatGLM3→RoBERTa | Soft | F1 | +0.029–0.057 |
| WarsawIQ | RoBERTa-l. | True | TLS | +0.499 |

表中 P3HF 用软剥离在准确率上加 0.055，Fosafer 用软剥离在 F1 上加 0.029 至 0.057，本工作用真剥离在赛道分上加 0.499。增大的两个结构原因是真剥离去掉了基线中的大五分值，而步态单模态基线本身很弱，相对贡献被机械放大，因此 headline 增益不能直接解读为大模型能力差距。

#### 校准失配的散点证据与容量上限

下图为老年步态加人格 8 种人格编码器的二分类 \(\kappa\) 对赛道分散点，横轴为二分类科恩 \(\kappa\)，纵轴为赛道分，编号 1 为无编码，编号 2 为 RoBERTa-large，编号 3 为 LoRA 7B，编号 4 为 LoRA 二分类加 BERT 三分类混合，编号 5 为 72B 量化加 BERT 三分类混合，编号 6 为 72B 量化全量，编号 7 为 e5-mistral，编号 8 为最终集成，菱形 2 与 8 达到最高赛道分但横轴位置明显不同。

[![原论文 Figure 5：Binary κvs. TLS for all Elder G+P personality encoders (Table 4, main paper): 1 None (L0), 2…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a7b3831ee08a/figure-5.png)

*论文图 5：老年步态加人格八种人格编码器的二分类 κ 与赛道分散点 dissociation（原论文 Figure 5）。*

该散点直接解释的 dissociation 是 LoRA 7B 二分类 \(\kappa\) 达 0.776 比 RoBERTa-large 高约 0.13，但赛道分由 0.647 降至 0.582，机制是 PHQ-9 回归失准，验证预测区间 0.67 至 9.78 远宽于 RoBERTa-large 的 2.0 至 5.0，导致 CCC 由 0.549 跌至 0.415 并误触发固定在 5.0 与 7.0 的三分类阈值，三分类 \(\kappa\) 由 0.677 跌至 0.553，混合配置恢复三分类质量后赛道分由 0.582 回升至 0.624 而二分类不变，将损伤定位到回归输出。容量侧隐宽 256 在老年验证 \(\kappa\) 达 0.732 略超 128 的约 0.72，但 4 个提交变体在排行榜回退 0.004 至 0.038，青年同样回退，加模态反而降分，老年由 0.647 降至 0.477，青年由 0.578 降至 0.397，因为拼接两个弱噪声音视频流扩大了融合宽度却未匹配信号，稀释了决定性的人格模态。集成深度是唯一不增参数的杠杆，青年 \(k\) 由 4 增至 8 加 0.021，老年任务专用混合由 0.632 增至 0.647 加 0.015，但混合跨两轮 \(k\) 折按任务挑检查点，对复现方差敏感，这 plausibly 解释了其缺席独立复现排名的原因。

### 小样本单语种与可复现范围决定的使用边界

每队列仅 87 至 88 名训练与 22 至 23 名测试迫使宽度取 \(h=128\) 且 1024 维以内嵌入，交叉验证噪声大，少数样本错分即可拨动排名，因此全文不报告置信区间与显著性检验，受控的模块消融如跨模态注意力与可学习对汇聚与残差人格编码器与单模型对集成仍为未来工作。

#### 排名口径与人群泛化前提

中期 CodaBench 排名在挑战关闭时被主办方独立复现验证的最终排行榜取代，以后者为准，青年 3 条赛道确认均为第 2 名，老年条目未进入公布的前 3 名，正文老年分数为关闭时 CodaBench 分数。临床人群仅为中文普通话访谈加英文人格描述，其他语言与人群的泛化未经检验，每次提交仅暴露聚合 TLS，限制了事后误差分析。

两队列训练标签均值接近而离散程度不同，青年均值 4.8 与老年均值 4.5 相近，重度计数 10 名与 11 名相近，但青年标准差 3.5 小于老年 4.7，轻度区间人数 33 名约为老年 17 名的 2 倍，分数挤在三分类边界附近。同结构下青年三分类一致性明显低于老年，而二分类仍可保持，说明差距在严重度分级而非检出本身。该分布特征限定了结论外推，青年进展更可能依赖语言特征或更细的严重度标注，而非继续增大结构。

#### 解码阈值与转录嵌入的适用边界

三分类解码在两队列并不相同，老年步态加人格采用三分类头直接取最大类别，青年步态加人格对模型自身回归输出 \(\hat{r}\) 取 5.0 与 7.0 划分，阈值作用于预测值而非标签。转录嵌入在所有赛道均进入人格支路，步态加人格也包含转录，因此消融两侧均含有转录，无人格基线为步态加转录，其二分类一致性为 0.00 且处于机遇水平，主要增益不能归因于转录有无。

#### 工程选型与复现条件的如实说明

对不足 100 名的小临床队列，冻结的中型编码器加更深集成比领域适配大模型更稳，除非回归输出经等距回归或普拉特缩放重校准，不应拿不同模型类的结果推断特征优劣，有前景的方向是容忍缺失模态的可靠性加权融合与人格条件注意力与非中文人群适配。

复现上论文自述提供 5 组可重训检查点与配置与训练脚本与最终步态人格推理脚本，但本轮未收到可验证的下载链接，代码是否可运行与权重是否可下载与系统是否可直接运行三件事需分开看待，不宣称已公开。伦理上系统只检测人格与语音与面部与步态的统计相关性，仅作筛查支持以优先安排临床注意，绝非独立诊断，部署需知情同意与临床监督与跨组偏差审计与单队列外验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频 eGeMAPS v2 为 65 维帧移 100 ms 或自监督语音基座为 768 维视频 OpenFace 2.0 为 710 维人格 RoBERTa-large 为 1024 维加 18 维结构特征转录为 768 维模型宽度 128 融合宽度为宽度乘模态数采样率与码率与前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练与评测使用 MPDD-AVG 2026 老年组 87 名训练 23 名测试与青年组 88 名训练 22 名测试模态为步态惯性与普通话访谈音视频与约 150 词人格英文描述加 18 维结构特征与 768 维转录向量标签为 PHQ-9 二分类阈值 ≥ 10 与三分类阈值 5 与 10 及 0 至 27 连续分
- **算力与训练耗时**：论文称训练使用 AMD Radeon 890M 与 NVIDIA RTX 3090 及 A100 SXM4 80 GB 其中 72B 量化适配仅用 A100 具体数量与整批耗时原文未披露
- **核心超参数与配置**：优化器 AdamW 批大小 8 至多 120 轮验证宏平均 F1 早停耐心 30 轮权重衰减步态人格组为 10 的负 5 次方音视频组为 10 的负 4 次方学习率步态人格组为 8 乘 10 的负 5 次方音视频组为 3 乘 10 的负 4 次方焦点损失伽马 2.0 标签平滑 0.1 三分类序惩罚权重 0.5 回归均方权重 0.3 混合增强阿尔法 0.2 概率 0.5 折数 4 主实验与 8 深度研究每折 6 种子集成验证 κ 前 5 检查点
- **推理速度与部署开销**：原文未披露延迟 TTFA 与 RTF 及显存占用推理为离线受试者级集成预测老年组三分类取分类头最大值青年组对回归输出在 5.0 与 7.0 处划分集成不增加参数但增加前向次数
- **开源产物与协议状态**：论文自述为五条赛道提供可重训检查点与配置及训练脚本与最终步态人格配置一键推理脚本并随评测包发布编码器消融可从代码与嵌入重训本轮材料未提供可验证下载链接无法确认当前可达不作已公开断言
- **附录与补充材料要点**：所见附录含扩展相关工作步态音频视频人格编码器细节跨赛道雷达图结构与文本验证拆分与既往人格增益对比校准散点集成深度老年语音假设训练种子与损失与解码与硬件说明

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：L2 相对 L0 在 Elder G+P 上 TLS 0.632 对 0.099、Young 0.578 对 0.113，平均增益 +0.499 且 L0 二元 κ 均为 0.00，真消融量级扎实；但 e5-mistral 验证 κ0.91 而排行榜 TLS 仅 0.473，未做到全面领先。

- 核心优势：固定 HiPAD 架构下 eGeMAPS 在 Elder A-V-G+P 以 0.477 胜 wav2vec2 的 0.459 等全部同架构比较中取胜；但含非 HiPAD 条目的最优 G-Score 0.496 高于统一 HiPAD 的 0.482，非全配置最优。

- 核心优势：LoRA 7B 二元 κ0.776 较冻结 RoBERTa-large 的 0.646 提升 +0.13，混合头 TLS 回升至 0.624 定位回归校准损伤；但全量 TLS 0.582 低于 L2 的 0.632，存在主指标落后项。

- 主要短板：受控模块消融如跨模态注意力与池化残差编码器留待未来，且未报告置信区间与显著性检验，小样本下复现方差敏感。

- 主要短板：正文与附录验证表队列归属字面冲突及三元 10 处重叠阈值归属缺失，HiPAD Elder A-V+P 仅有聚合 TLS 却引用非 HiPAD 的 0.434 作同架构比较。

- 主要短板：声称发布训练脚本与五赛道检查点但摘录未给出仓库链接且未发现可验证官方 HTTPS 资源 URL，第六赛道仅发布预计算预测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
