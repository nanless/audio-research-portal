---
title: "\\text{TSA}²: Trustworthy Speech AI for Traffic Stop Analysis"
date: 2026-12-11
draft: false
tags: [口语理解, 语音识别, 说话人分离标注, SFT, 参数高效微调]
categories: [论文速递]
description: "针对随身录像难以规模化审查的问题，本文构建前景背景区分加转写加大语言模型判定的级联流程，在 1,005 个洛杉矶截停视频上实现全自动宏平均 0.749 与人工 0.745 相当的事件判定，但视频级词错率 59.94% 表明逐字问责可靠性仍不足。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14149"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可信语音分析如何支撑大规模截停录像的事件初筛"
paper_digest_original_title: "\\(\\text{TSA}^2\\): Trustworthy Speech AI for Traffic Stop Analysis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14149v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14149v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14149v1.pdf"
paper_digest_primary_task: "口语理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.spoken-understanding","label":"口语理解"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.peft","label":"参数高效微调"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "针对随身录像难以规模化审查的问题，本文构建前景背景区分加转写加大语言模型判定的级联流程，在 1,005 个洛杉矶截停视频上实现全自动宏平均 0.749 与人工 0.745 相当的事件判定，但视频级词错率 59.94% 表明逐字问责可靠性仍不足。"
paper_digest_reader_sections: [{"heading":"警车截停录像为何难以规模化审查与语音切入点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三段级联如何从随身录像得到程序性事件判定","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"前景背景区分、转写与大语言模型判定的训练与运行细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分辨与转写误差有多大而事件判定为何仍可比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"误差从何而来、上下文补充与事件间差异","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可靠性边界、数据限制与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Shih-Heng Wang"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Tiantian Feng"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Aditya Kommineni"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Jackson Trager"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Sajjad Shahabi"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Hong Nguyen"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Chenhao Wu"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Ameya Godbole"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Parsa Hejabi"},{"affiliations":["University of California, Los Angeles, Los Angeles, CA, USA"],"name":"Kerby Bennett"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Georgios Chochlakis"},{"affiliations":["University of California, Riverside, Riverside, CA, USA"],"name":"Nick Weller"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Benjamin A. T. Graham"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Morteza Dehghani"},{"affiliations":["University of Southern California, Los Angeles, CA, USA"],"name":"Shrikanth Narayanan"}]
paper_digest_abstract_sha256: "8176bdbaa17b897ec2217d92a7e6ed51eea60014a9247b302b0e32f4b4dd0795"
paper_digest_sidecars: {"citation.bib":{"sha256":"42417586355b8e1987162e45cfc118a0023f4180b3e124e201b0397cb681fdd6","url":"/audio-research-portal/client/papers/2026-12-11/2612-14149/citation.bib"},"citation.json":{"sha256":"92799f31fb0517ea030ec31d54fe4a264adb53924215b918a3ee947853b4f535","url":"/audio-research-portal/client/papers/2026-12-11/2612-14149/citation.json"},"citation.ris":{"sha256":"bdf2dbf8e85e9bafa771b78cbb9314854047b2849cf15e4a1cb6ae376f199cea","url":"/audio-research-portal/client/papers/2026-12-11/2612-14149/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9b0f5fd0817cd1a888ea0ec8bc98f7d8c298fa48fa8ec97bef9962f9161d2e56","url":"/audio-research-portal/client/papers/2026-12-11/2612-14149/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "364f4404a8c5208e61869af316b17f1baece3ec993f566142b96db303f64da96"
paper_digest_api_reader_plan_sha256: "8a272147f5703062c8d133b9ca8d8d81c94fbb5a32b21a24bdd5ae8f0642cc8f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0091ded1c78a505f17c85a69397d030ce610c163cfbab108a58457eebc18ef2c"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "927e9b95c9caab92a6200643caa47a31e403f785c2c9640df3a8d1f3da7f2d4b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e257779d6be2a234d4b5bd75054a12f8bf53a55fee5d9e7b845fa73241750175"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "50647493e65a1d0cf2de89529dfd1d01bea91e720c74ab6776cf8e2e1a2870f1"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 可信语音分析如何支撑大规模截停录像的事件初筛

> 英文题目：*[\text{TSA}²: Trustworthy Speech AI for Traffic Stop Analysis](https://arxiv.org/abs/2612.14149v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)；[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.3/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Shih-Heng Wang：University of Southern California, Los Angeles, CA, USA
- Tiantian Feng：University of Southern California, Los Angeles, CA, USA
- Aditya Kommineni：University of Southern California, Los Angeles, CA, USA
- Jackson Trager：University of Southern California, Los Angeles, CA, USA
- Sajjad Shahabi：University of Southern California, Los Angeles, CA, USA
- Hong Nguyen：University of Southern California, Los Angeles, CA, USA
- Chenhao Wu：University of Southern California, Los Angeles, CA, USA
- Ameya Godbole：University of Southern California, Los Angeles, CA, USA
- Parsa Hejabi：University of Southern California, Los Angeles, CA, USA
- Kerby Bennett：University of California, Los Angeles, Los Angeles, CA, USA
- Georgios Chochlakis：机构信息未能在本次解析中与作者逐人可靠绑定
- Nick Weller：University of California, Riverside, Riverside, CA, USA
- Benjamin A. T. Graham：University of Southern California, Los Angeles, CA, USA
- Morteza Dehghani：University of Southern California, Los Angeles, CA, USA
- Shrikanth Narayanan：University of Southern California, Los Angeles, CA, USA

## 📌 核心摘要

**问题与瓶颈：** 警用佩戴式摄像机记录了 1,000 余条洛杉矶警局警民临检交互，输入为户外噪声下的第一视角完整执法录音，输出需给出佩戴者警员语音时段、文字转写以及 5 类程序性事件是否发生，测试集每类事件约有 181 至 185 个明确标注样本。瓶颈在于前景警员语音混入多名平民与其他警员的低音量重叠语音与非语音噪声，人力逐段审查难以扩展。既有路线多止于语音处理输出，未把转写与是否要求下车、是否上铐、是否询问假释缓刑、是否询问武器、是否询问酒驾毒驾等直接影响乘车人体验的具体事件相连，也未在该域内充分微调新一代基础模型，因而无法判断当前语音技术能否支撑可扩展的问责分析。

**核心思路与方法架构：** 与最接近的既有临检语音管线相比，本文保留以佩戴者为前景、其余语音为背景的前景背景划分，增量在于补齐转写微调与基于大语言模型的事件判定，并系统度量上游误差向下游的传导。沿一条录音看，声学特征被切为 10 秒不重叠窗，经参数高效微调的 Whisper-large-v3 抽取多层表示并加权平均，再由逐点卷积输出每帧前景、背景、重叠或静音噪声标签并转为前景背景时间区间以截取对应音频，截获片段由全量微调的同一 Whisper-large-v3 转写为分段文本并按时间拼接为面向警员的完整笔录，输入本地部署的 Qwen3.8-27B 思考模式依据统一事件定义输出每类是否发生并附简短解释。全程为离线视频级处理，背景通道内多说话人不做区分，转写阶段冻结位置嵌入与解码器输入嵌入以稳定训练，事件判定侧上下文放宽至 40,960 tokens 且最大生成长度为 256 tokens。

**关键实验与核心代价：** 在洛杉矶警局临检测试集上，前景背景划分以 Whisper-large-v3 最优，分离标注错误率（diarization error rate，DER，越低越好 ↓）为 44.9%，低于 Whisper-large-v2 的 46.3% 与 Whisper-small 的 53.4%，其中误报 21.2% 为最大分量，而 WavLM 表示完全失效，DER 高达 157.0%。警员语音的词错率（word error rate，WER，越低越好 ↓）方面，全量微调的 Whisper-large-v3 为 24.74%，参数高效微调以不足 0.2% 参数更新达到相当的 24.81%，零样本下 Qwen3-ASR-1.7B 为 28.63%，而同模型平民语音仍高达 43.74%。视频级评估将单次临检全部警员转写按时间拼接后与拼接后的人工笔录整体算 WER，使用 Oracle / 理论上限时间戳的 Oracle-ASR 为 23.87%，低于全自动 FG/BG-ASR 的 59.94%，插入率从 4.77% 升至 35.41%，说明切分误报是主要代价。同一 Qwen3.8-27B 下，5 类事件宏平均 F1（macro-F1，越高越好 ↑）按 3 个随机种子的均值与标准差报告并在 5 类上无加权平均，全自动输入为 0.749，高于人工笔录输入的 0.745，且高于全预测为是基线的 0.634，表明自动转写保留了足够的事件语义。

**适用边界与深读导览：** 上述事件可比性仅在以警员为中心的临检语音、仅语音模态与本地模型约束下成立，未覆盖平民语音精细归因、视觉动作证据与实时部署，插入与替换错误使其尚不能作为逐字归因的事实记录。后续细读可紧扣一个反直觉权衡，即更长且含噪的全自动转写为何在部分事件上反而超过干净的人工警员分段，这与遗漏他警关键问话、上铐缺乏言语证据以及模型对定义的窄化解读直接相关。

## 🔗 开源与复现资源

- 论文所列链接：<https://osf.io/py6md/files/osfstorage> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 警车截停录像为何难以规模化审查与语音切入点

执法记录仪记录了大量警民截停互动，但录像内容敏感且调阅受限，逐段人工审查成本极高，大量录像因此难以用于日常透明度建设。语音是截停现场警民沟通的主要载体，是否询问酒驾或毒品、是否要求下车等程序性事实往往体现在对话中。自动语音分析的价值在于快速定位相关片段，帮助审查者跨越冗长录像，支撑可扩展的合规性分析，而非直接作出问责结论。

已有工作探索了截停录像的语音处理，例如基于对齐过滤与警员语音检测加转写微调的流程，基于人工转写的电台通信语料微调评测，以及基于公开截停录像构建数据集并评测转写模型。这些工作奠定了领域基础，但与本文目标最接近的流程仍停留在语音输出层面，未连接到影响民众实际体验的真实事件。同时受计算限制，既有工作未能充分评测和微调更新更强的警员语音检测与转写模型，当前技术在真实随身噪声下的表现与对高层事件分析的支撑作用仍不清晰。

本文使用洛杉矶警局 2021 年 9 月 1 日至 2022 年 8 月 31 日分层随机抽样的近 2,000 个录像，经剔除非有效截停与未充分记录主警民互动的录像，并受人工校对资源限制，最终保留 1,005 个视频。数据划分为 675 个训练视频、143 个开发视频与 187 个测试视频，对应约 150 小时、20 小时与 56 小时完整录像时长。测试集经人工挑选以保证每个目标事件有足够样本，实验均在该测试集上报告。为统一判定口径，本文聚焦 5 类由警员行为主导的具体事件，并采用面向佩戴者警员的前景建模。

| Event | Yes | No | Total | Yes (%) |
| --- | --- | --- | --- | --- |
| Step Out | 103 | 78 | 181 | 56.9 |
| Handcuffed | 91 | 94 | 185 | 49.2 |
| Parole/Prob. | 92 | 90 | 182 | 50.5 |
| Weapon Inquiry | 86 | 95 | 181 | 47.5 |
| DUI Inquiry | 57 | 128 | 185 | 30.8 |

测试集标签分布显示要求下车 103 个是 78 个否共 181 个样本占比 56.9%，上手铐 91 个是 94 个否共 185 个样本占比 49.2%，假释缓刑询问 92 个是 90 个否共 182 个样本占比 50.5%，武器询问 86 个是 95 个否共 181 个样本占比 47.5%，酒驾毒品询问 57 个是 128 个否共 185 个样本占比 30.8%，仅酒驾类别明显不均衡。同一截停可能对应多名警员视角，但音频内容差异较大且按警员分别标注，不构成有意义的重复样本。标注由 44 名含曾任执法人员与曾被监禁人员的标注员完成，经 5 小时培训、WhisperX 预生成初稿、定制软件多阶段校对与金标准持续监控保障一致性。

### 三段级联如何从随身录像得到程序性事件判定

为连接语音信号与真实事件，本文构建 3 段级联流程。输入为随身录像音频流，首先预测前景与背景说话人活动并输出时间戳，其次对相应片段进行转写得到分段文本，最后由大语言模型综合全文判定 5 类程序性事件是否发生并给出依据。该设计保持警员中心视角，将转写作为可审查的中间表示，便于在保留语义信息的同时支撑大规模事件初筛。

[![原论文 Fig. 1：Overview of TSA^2: FG/BG speaker diarization identifies officer speech in BWCs recordings, ASR…](https://arxiv.org/html/2612.14149v1/figures/lapd_diagram-color_one_stan.png)](https://arxiv.org/html/2612.14149v1/figures/lapd_diagram-color_one_stan.png)

*论文图 1：三段级联示意，从随身录像经前景背景区分与转写汇入大语言模型判定五类事件（原论文 Fig. 1）。*

示意从左至右呈现四个环节。最左侧为截停场景与随身相机及音频波形，箭头指向前景背景说话人区分模块，其中绿色覆盖对应佩戴警员的前景语音，红色覆盖对应平民与其他警员的背景语音。中间转写模块示例显示前景说话人问候与背景说话人应答的文本化结果。最右侧以大语言模型为中心连接酒驾、武器、手铐、假释与要求下车 5 个图标，表示由文本到事件的判定汇合。

前景背景模块将特征切分为 10 秒无重叠窗口，逐帧预测前景、背景、重叠与静音噪声四类标签，再合并为包含起始与结束时间的区间序列，例如前景多个区间与背景区间交错排列。转写模块按区间切分音频并逐段解码，输出按时间排序的分段文本。事件判定模块接收完整文本与 5 类事件定义，要求输出每类是否发生的二值标签与简短引文或缺失理由，输入条件分为人工转写、Oracle 时间戳转写与全自动前景背景加转写 3 种对照。

采用警员中心视角源于物理与标注现实。佩戴者麦克风对本警员拾音更清晰，平民与远处说话人音量低、易重叠并受交通与环境噪声掩蔽，背景通道常混合多名说话人，连人工也难以可靠区分。因此流程以可形成较强共识的前景语音为分析主干，后续分析进一步表明全自动流程保留的额外片段有时反而包含 Oracle 区间之外的事件证据，这成为理解性能的关键。

### 前景背景区分、转写与大语言模型判定的训练与运行细节

#### 前景背景建模与特征约束

执法记录仪佩戴于警员胸前，话筒对佩戴者最清晰，远场平民与其他警员常音量偏低且相互重叠，又混有交通与环境声响。沿用警员中心设定，将佩戴者定为前景，其余一律归入背景，避免在背景通道内强行区分个体。帧级标签区分前景、背景、重叠与静音或噪声，为后续切分提供时间区间，区间序列直接决定送入转写模块的音频范围。

受数据使用限制，研究只能使用梅尔谱图等声学特征，无法接触原始波形，也禁止任何重构波形的尝试。比较对象覆盖 WavLM 与 Whisper 系列基础表示，均先加权平均聚合各隐藏层，再经逐点卷积映射为帧级判定。训练采用低秩适配，秩大小为 16 且丢弃率为 0.1 ，优化器为 AdamW 且学习率为 5×10−4 ，共训练 10 个周期。特征按 10 秒无重叠窗口切分，保持与评测一致的输入尺度。

#### 转写对照与事件判定顺序

转写评测基于人工时间戳切分的单说话人片段，同时覆盖警员与平民语音，以对照不同说话人条件下的识别难度。Whisper 覆盖 small 、medium 、large v2 、large v3 与 large v3 turbo 共 5 个尺寸，与零样本、完全微调、高效微调 3 种策略组合，共形成 15 组对照。完全微调冻结位置嵌入与解码器输入嵌入以稳定训练，训练 30 个周期，优化器为 AdamW 且学习率为 1×10−5 并预热 100 步。该设计兼顾尺寸效应与适配代价，便于比较零样本泛化与微调收益。

高效微调仅在注意力查询、键与值投影矩阵上加入秩为 4 的低秩适配，丢弃率为 0.1 且不设偏置项，学习率为 5×10−5 同样训练 30 个周期。解码均用贪心搜索且最大长度为 256 个词元，保持与完全微调一致的输出约束。Qwen3 ASR 0.6B 与 1.7B 仅做零样本对照，用于检验最新系统在户外嘈杂佩戴视角录音上的泛化能力。该安排避免了在受限数据上过度调参，又能锚定当前较强系统的参考表现。

WavLM Large 取末层表示，接 3 层编码器并以连接主义时间分类损失训练，隐藏维度为 512 维，注意力头数为 8 头，前馈维度为 2048 维，激活函数为 GELU 且丢弃率为 0.1 。训练共 50 个周期且批量大小为 16 ，优化器为 Adam 且学习率为 1×10−4 ，权重衰减为 1×10−5 。该分支代表自监督表示加轻量编码器的技术路线，与端到端 Whisper 及 Qwen3 ASR 形成方法互补，便于观察不同范式在佩戴视角噪声下的稳定性。

事件判定比较 Qwen3.8 27B 、Qwen3 14B 思考与非思考模式及 Gemma 4 12B 指令微调版本，以检验能力与家族差异。最大上下文与生成长度均为 40,960 个词元，采样温度与核采样阈值按各模型推荐设置，中等推理力度兼顾准确率与效率。系统提示给出 5 类事件定义与仅依据文本、引用支持肯定判定等 14 条判定规则，用户提示要求返回固定 JSON 结构。所有实验经由本地高效推理框架运行并重复 3 个随机种子取均值与标准差。由于隐私限制，无法调用需外传数据的闭源模型。

推理时先由前景背景模型预测区间，再按时间拼接警员转写文本并送入大语言模型，视频级词错率通过拼接文本对照人工拼接文本计算，平民不计算视频级指标因背景多说话人难以归属。人工转写、基于人工区间的转写与全自动切分转写三档输入逐级替换，用于分离切分误差与转写误差对事件判定的影响。原文未披露采样率、帧率、延迟与实时率等信号规格，也未披露训练硬件型号数量与耗时及显存占用，推理成本仅能从贪心解码与本地部署方式间接理解。

### 分辨与转写误差有多大而事件判定为何仍可比

评测统一在 187 个测试视频上进行，说话人区分以漏检、虚警、前景背景混淆三项之和为区分误差率，转写以词错率及其插入删除替换分解衡量，事件以 5 类 F1 均值即宏平均衡量并报告 3 个种子的均值与标准差。为锚定类别先验，引入全肯定判定作为参照，其宏平均为 0.634。同一转写与同一判定模型跨人工、Oracle 与全自动 3 种输入对照，直接分离切分与转写误差对下游的影响。

| Model | Missed Detection | False Alarm | FG/BG Speaker Confusion | Diarization Error |
| --- | --- | --- | --- | --- |
| WavLM | 80.7 | 69.2 | 7.0 | 157.0 |
| Whisper-base | 17.9 | 25.9 | 11.0 | 54.7 |
| Whisper-small | 14.2 | 30.1 | 9.1 | 53.4 |
| Whisper-large-v2 | 15.0 | 24.1 | 7.2 | 46.3 |
| Whisper-large-v3 | 16.9 | 21.2 | 6.8 | 44.9 |

前景背景结果显示 Whisper large v3 最优，区分误差率为 44.9%，其中漏检为 16.9%，虚警为 21.2%，前景背景混淆为 6.8%。Whisper large v2 为 46.3%，small 为 53.4%，base 为 54.7%，WavLM 高达 157.0%，其中漏检为 80.7%，虚警为 69.2%，混淆为 7.0%，表明其表示难以完成语音检测。所有 Whisper 模型的虚警均为最大分量且介于 21.2% 至 30.1% 之间，混淆均为最小分量并随模型增大从 11.0% 降至 6.8%，说明检出语音后区分佩戴者已相对可靠，瓶颈在噪声下把非语音判为语音。

| Model | WER | Insertion | Deletion | Substitution |
| --- | --- | --- | --- | --- |
| Qwen-1.7B | 28.63 | 3.99 | 12.55 | 12.09 |
| Whisper-large-v3 | 30.00 | 4.43 | 14.21 | 11.36 |
| Whisper-large-v2 | 26.51 | 7.32 | 6.82 | 12.37 |
| Whisper-large-v3 | 24.74 | 5.54 | 7.21 | 11.99 |
| WavLM | 58.49 | 4.72 | 28.49 | 25.28 |
| Whisper-large-v3 | 24.81 | 6.13 | 7.77 | 10.91 |
| Oracle-ASR | 23.87 | 4.77 | 6.44 | 12.66 |
| FG/BG-ASR | 59.94 | 35.41 | 9.91 | 14.62 |

分段转写中零样本下 Qwen3 ASR 1.7B 最优，警员为 28.63%，平民为 46.28%。完全微调下 Whisper large v3 警员最优为 24.74%，Whisper large v2 平民最优为 43.15%。高效微调下 Whisper large v3 警员为 24.81%，平民为 43.74%，更新不足 0.2% 参数即接近完全微调。视频级拼接后 Oracle 为 23.87%，其中插入为 4.77%，删除为 6.44%，替换为 12.66%，全自动为 59.94%，其中插入高达 35.41%，删除为 9.91%，替换为 14.62%，同一转写模型下的巨大差距指向切分边界错误引入大量非相关转写。

| Input | Step Out | Handcuffed | Parole/Prob. | Weapon Inq. | DUI Inq. | Macro F1. |
| --- | --- | --- | --- | --- | --- | --- |
| Human | 0.796 ± 0.002 | 0.630 ± 0.006 | 0.862 ± 0.003 | 0.762 ± 0.007 | 0.673 ± 0.010 | 0.745 ± 0.005 |
| Oracle-ASR | 0.770 ± 0.011 | 0.615 ± 0.009 | 0.824 ± 0.005 | 0.673 ± 0.019 | 0.604 ± 0.014 | 0.697 ± 0.004 |
| FG/BG-ASR | 0.812 ± 0.007 | 0.665 ± 0.010 | 0.863 ± 0.001 | 0.739 ± 0.016 | 0.667 ± 0.018 | 0.749 ± 0.009 |
| Human | 0.827 ± 0.009 | 0.422 ± 0.017 | 0.853 ± 0.007 | 0.767 ± 0.012 | 0.519 ± 0.019 | 0.678 ± 0.006 |
| Oracle-ASR | 0.781 ± 0.008 | 0.405 ± 0.007 | 0.840 ± 0.001 | 0.695 ± 0.015 | 0.485 ± 0.015 | 0.641 ± 0.004 |
| FG/BG-ASR | 0.825 ± 0.015 | 0.433 ± 0.003 | 0.865 ± 0.001 | 0.739 ± 0.010 | 0.627 ± 0.022 | 0.698 ± 0.002 |
| Human | 0.836 ± 0.003 | 0.342 ± 0.012 | 0.843 ± 0.003 | 0.761 ± 0.000 | 0.506 ± 0.000 | 0.658 ± 0.003 |
| Oracle-ASR | 0.825 ± 0.003 | 0.301 ± 0.015 | 0.828 ± 0.000 | 0.683 ± 0.005 | 0.429 ± 0.003 | 0.613 ± 0.003 |
| FG/BG-ASR | 0.818 ± 0.014 | 0.327 ± 0.012 | 0.848 ± 0.003 | 0.704 ± 0.004 | 0.536 ± 0.008 | 0.647 ± 0.007 |
| Human | 0.737 ± 0.013 | 0.576 ± 0.016 | 0.807 ± 0.009 | 0.761 ± 0.019 | 0.623 ± 0.014 | 0.701 ± 0.008 |
| Oracle-ASR | 0.671 ± 0.035 | 0.551 ± 0.026 | 0.736 ± 0.018 | 0.623 ± 0.031 | 0.556 ± 0.012 | 0.628 ± 0.017 |
| FG/BG-ASR | 0.709 ± 0.041 | 0.600 ± 0.013 | 0.773 ± 0.024 | 0.671 ± 0.033 | 0.616 ± 0.050 | 0.674 ± 0.028 |
| Always Yes | 0.725 | 0.659 | 0.672 | 0.644 | 0.471 | 0.634 |

事件判定最强组合为 Qwen3.8 27B，人工输入宏平均为 0.745，全自动为 0.749，Oracle 为 0.697，全自动未出现下降反而略高。Qwen3 14B 思考模式人工为 0.678，Oracle 为 0.641，全自动为 0.698。非思考模式对应为 0.658、0.613 与 0.647。Gemma 4 12B 人工为 0.701，Oracle 为 0.628，全自动为 0.674，略有回落但仍高于全肯定参照。绝对性能随模型能力增大而提升，且提升在自动文本上同样体现，表明转写并非当前瓶颈。

分事件看要求下车与假释缓刑 F1 较高，手铐与酒驾毒品较低且模型差异明显，例如全自动下 Qwen3 14B 手铐仅为 0.433 而 Gemma 可达 0.600。评测未包含人工听测的平均意见分或比较平均意见分等主观指标，也未使用神经代理质量分，结论仅在文本事件 F1 口径下成立。方差以 3 个种子标准差表示，酒驾样本仅 57 个是而 128 个否，类别不均衡与视觉缺失共同制约稳定估计。

### 误差从何而来、上下文补充与事件间差异

全自动在部分设置下反超 Oracle 的关键在于文本长度与来源差异。前景背景模型常保留超出人工前景区间的额外片段，其中虽含噪声，但也可能包含其他警员说出的事件证据。例如武器询问证据 “No weapons on you or anything，right” 出现在全自动文本而缺席于 Oracle 区间。截停常有多名警员在场，仅依赖佩戴者区间会遗漏重要信息，这解释了召回率的系统性回升。

| Input | Step Out | Handcuffed | Parole/Prob. | Weapon Inq. | DUI Inq. | Macro F1. |
| --- | --- | --- | --- | --- | --- | --- |
| Human | 0.827 ± 0.009 | 0.422 ± 0.017 | 0.853 ± 0.007 | 0.767 ± 0.012 | 0.519 ± 0.019 | 0.678 ± 0.006 |
| + Civilian | 0.819 ± 0.013 | 0.452 ± 0.018 | 0.866 ± 0.010 | 0.775 ± 0.011 | 0.605 ± 0.007 | 0.704 ± 0.003 |
| + Speaker Tags | 0.824 ± 0.018 | 0.423 ± 0.006 | 0.846 ± 0.004 | 0.774 ± 0.027 | 0.621 ± 0.009 | 0.697 ± 0.013 |
| Oracle-ASR | 0.781 ± 0.008 | 0.405 ± 0.007 | 0.840 ± 0.001 | 0.695 ± 0.015 | 0.485 ± 0.015 | 0.641 ± 0.004 |
| + Civilian | 0.779 ± 0.006 | 0.416 ± 0.008 | 0.843 ± 0.010 | 0.712 ± 0.013 | 0.489 ± 0.023 | 0.648 ± 0.006 |
| + Speaker Tags | 0.775 ± 0.006 | 0.385 ± 0.013 | 0.849 ± 0.014 | 0.717 ± 0.014 | 0.506 ± 0.010 | 0.646 ± 0.004 |
| FG/BG-ASR | 0.825 ± 0.015 | 0.433 ± 0.003 | 0.865 ± 0.001 | 0.739 ± 0.010 | 0.627 ± 0.022 | 0.698 ± 0.002 |
| Human | 0.737 ± 0.013 | 0.576 ± 0.016 | 0.807 ± 0.009 | 0.761 ± 0.019 | 0.623 ± 0.014 | 0.701 ± 0.008 |
| + Civilian | 0.728 ± 0.014 | 0.603 ± 0.009 | 0.772 ± 0.012 | 0.731 ± 0.008 | 0.698 ± 0.015 | 0.706 ± 0.010 |
| + Speaker Tags | 0.714 ± 0.025 | 0.592 ± 0.015 | 0.797 ± 0.002 | 0.732 ± 0.004 | 0.668 ± 0.031 | 0.700 ± 0.009 |
| Oracle-ASR | 0.671 ± 0.035 | 0.551 ± 0.026 | 0.736 ± 0.018 | 0.623 ± 0.031 | 0.556 ± 0.012 | 0.628 ± 0.017 |
| + Civilian | 0.683 ± 0.012 | 0.544 ± 0.027 | 0.764 ± 0.021 | 0.655 ± 0.017 | 0.579 ± 0.026 | 0.645 ± 0.004 |
| + Speaker Tags | 0.673 ± 0.020 | 0.524 ± 0.026 | 0.745 ± 0.017 | 0.647 ± 0.028 | 0.596 ± 0.029 | 0.637 ± 0.012 |
| FG/BG-ASR | 0.709 ± 0.041 | 0.600 ± 0.013 | 0.773 ± 0.024 | 0.671 ± 0.033 | 0.616 ± 0.050 | 0.674 ± 0.028 |

补充平民语音带来小幅稳定增益。Qwen3 14B 人工从 0.678 升至 0.704，Oracle 从 0.641 升至 0.648。Gemma 人工从 0.701 升至 0.706，Oracle 从 0.628 升至 0.645。叠加说话人标签后 Qwen 从 0.648 回落至 0.646，Gemma 从 0.645 回落至 0.637，未见一致增益。结果表明当前事件主要依赖关键词等词汇线索，而非显式身份标记，标签更多改善可读性而非预测力。

[![原论文 Fig. 2：Distribution of video-level DER (top) and WER (bottom) grouped by the occurrence of five…](https://arxiv.org/html/2612.14149v1/figures/video_der_wer_by_event_boxplot.png)](https://arxiv.org/html/2612.14149v1/figures/video_der_wer_by_event_boxplot.png)

*论文图 2：按事件有无分组的视频级区分误差与词错率箱线图，酒驾存在时中位误差明显升高（原论文 Fig. 2）。*

按事件有无分组的视频级误差分布显示转写难度与事件共现相关。Oracle 下事件存在时中位词错率在 5 类中均更高，要求下车从 21.2% 升至 24.4%，上手铐从 21.0% 升至 25.4%，假释缓刑从 21.0% 升至 25.3%，武器询问从 21.8% 升至 24.4%，酒驾毒品从 22.8% 升至 28.9% 增幅最大。区分误差率前 4 类持平或略降，仅酒驾从 0.207 升至 0.313。原文强调这并非事件本身导致误差，而是伴随的声学与互动条件更具挑战性。

[![原论文 Fig. 3：Row-normalized confusion matrices for Qwen3-14B across the five event categories and three input…](https://arxiv.org/html/2612.14149v1/figures/Qwen_Qwen3-14B_thinking_event_confusion_matrices.png)](https://arxiv.org/html/2612.14149v1/figures/Qwen_Qwen3-14B_thinking_event_confusion_matrices.png)

*论文图 3：Qwen3 14B 在三种输入下五类事件的行归一化混淆矩阵，特异度高而召回分化（原论文 Fig. 3）。*

行归一化混淆矩阵显示两模型特异度均很高，Qwen3 14B 为 90.4% 至 98.9%，Gemma 为 89.8% 至 99.6%，并非靠滥判肯定刷分。召回差异才是主因，要求下车与假释缓刑召回较高，手铐与酒驾毒品召回较低。全自动相对 Oracle 在 5 类中均提升召回，Qwen 酒驾毒品从 34.5% 升至 49.1% 幅度最大，同时假释缓刑等虚警小幅上升。Qwen 在要求下车与假释上更强，Gemma 在手铐与酒驾上更均衡，体现不同家族对线索的敏感性差异。

失效可分两类。手铐多因文本缺失证据，上铐动作主要靠视觉而非言语，文本召回天然受限。酒驾毒品则常因推理过窄，即使文本保留涉毒表述，模型仍以与驾驶无关为由判否，例如将持有表述与酒驾定义割裂。结合插入与替换率看，全自动文本适合信息保留型的事件初筛，但 35.41% 插入可能虚构未说内容，尚不具备作为逐字问责证据的可靠性。两类目标需分别评测与建模。

### 可靠性边界、数据限制与工程选型建议

#### 数据可得性与计算约束

数据层面语料因含可识别身份与私人对话无法公开，仅能在受控环境按协议使用。洛杉矶警局提供的近 2,000 段录像对应约 1,000 次拦截，按月份分层并以是否搜查各占一半抽样，剔除非有效拦截与未拍到主要互动的录像后保留 1,005 段。录像可能涉及平民与警员的敏感细节，全部处理须满足严格隐私与安全要求，只能在获批环境内使用声学特征，无法对外发布原始音频。

研究团队无法接触原始波形，仅能使用警局环境提取的梅尔频谱等声学特征，且被禁止重构或反推波形，限制了增强与建模手段。同时音频与转写仍含敏感信息，无法调用需外传数据的闭源模型，只能在本地部署评测，更大规模模型的表现有待未来在可公开基准上补充。这一约束决定了当前结论只能在特征受限与本地模型范围内成立。

为弥补受限语料的可比性不足，团队正在按相近标注协议，基于公开执法记录仪录像建设可公开基准。该基准将沿用本研究的五类事件定义与质量控制思路，便于在公开数据上复测本文模型，并纳入更多前沿系统对比。这一安排把严格受控的内部验证与开放可复现的外部比较分开，既守住隐私边界，又为社区提供可持续的评估起点。

执行层面标注先由自动转写生成初稿，再分阶段校对转写与切分、确认警员与平民身份，最后标注互动与五类程序事件。分阶段设计降低同时处理多项任务的认知负荷，定制标注软件统一操作流程。质检在长期流程中定期插入金标准样本比对，发现系统性偏差即给予针对性反馈或补充培训，从而抑制标注解释随时间漂移。

#### 模态缺失与视角局限

模态层面本文仅用语音，缺少视频互补证据。语音能记录指令、询问与回应等语言线索，但要求下车、戴手铐、站位变化与手势等非言语行为即使未被说出也可见于画面。纯语音流程在手铐等本质多模态事件上天然受限，相关文本证据常常缺失，导致该类事件召回率偏低。团队已在独立研究中探索视觉分析，长期目标是形成视听统一框架，本文结论只在语音范围内成立。

建模层面坚持警员中心视角，因佩戴者语音最清晰，背景混合多名远场低音量重叠说话人，归属与转写连人工也困难。前景背景设定把佩戴者定为前景，其余统一归入背景，保证了标注一致性，却也压缩了平民通道的信息。转写差距印证了这种不对称，最优转写在警员语音上词错率约为 24.74%，而在平民语音上仍超过 43%，说明远场与重叠条件下的背景建模仍是短板。平民回应对于理解恐惧、愤怒与尊重等互动感知至关重要，未来需加强背景检测与归属，并引入视觉约束改善可靠性。

#### 复现核查与选型建议

复现层面训练划分与超参已披露，训练集、开发集与测试集分别含 675、143 与 187 段录像，对应约 150、20 与 56 小时全片时长。标注共招募 44 名标注员，覆盖曾任执法人员与曾被监禁人员等不同经历，并经 5 小时统一培训与金标准比对校准。标注手册、标签库、培训材料与完整提示词存放于论文提及的开放仓库，附录补充了转写误差分解、平民与标签对照、混淆矩阵与提示词全文，可作为复现核对起点。

选型上若目标是海量录像初筛与信息保留，全自动转写加较强大语言模型的组合已具实用价值，高效微调以不足 0.2% 参数达到接近完全微调的转写精度，可优先考虑。若目标是生成可归因到具体说话人的可靠笔录，则当前 59.94% 视频级词错率与高插入不可接受，需优先改善切分虚警、引入视觉约束并采用更贴合问责的误差度量。后续公开基准计划将按相近协议标注公开录像，有望支持更广泛的模型对比。

机制层面级联流程分工明确，前端区分佩戴者与背景语音并给出起止时间，中段仅对前端保留的警员片段转写为文本，后端以同一事件定义对逐段拼接的笔录判别五类事件是否发生。比较层面同一语言模型在人工笔录与全自动笔录上的宏观平均 F1 分别为 0.745 与 0.749，基本相当，而视频级词错率从人工时间戳下的 23.87% 升至全自动切分下的 59.94%，插入误差同步走高，说明语义信息得以保留，但逐词可归因笔录仍不可靠。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率，仅说明切分 10 秒无重叠窗口与四类帧标签，转写贪心解码最大 256 个词元，大语言模型上下文与生成上限均为 40,960 个词元，延迟与实时率未披露。
- **训练与评测数据**：洛杉矶警局 2021 年 9 月 1 日至 2022 年 8 月 31 日分层随机抽样，50% 搜查与 50% 未搜查，最终 1,005 个视频，划分 675 个训练与 143 个开发及 187 个测试，对应约 150 小时与 20 小时及 56 小时完整录像，测试集保证五类事件充足，44 名多样背景标注员经培训多阶段校对。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明在受控环境使用声学特征训练且禁止波形重构，大语言模型经本地高效推理框架运行，无法调用需外传数据的闭源模型。
- **核心超参数与配置**：前景背景低秩适配秩为 16 且丢弃率为 0.1，优化器为 AdamW 且学习率为 0.0005，训练 10 个周期，转写完全微调学习率为 0.00001，高效微调秩为 4，解码贪心搜索，大语言模型温度与采样阈值按推荐设置，重复 3 个种子。
- **推理速度与部署开销**：原文未披露实时率与延迟及显存占用，推理采用贪心搜索按段转写后拼接，大语言模型本地运行 3 个种子，高效微调仅更新不足 0.2% 参数。
- **开源产物与协议状态**：论文正文提到开放仓库含标注手册标签库与培训材料及提示词全文，代码权重与数据能否直接下载运行原文未明确说明，原始音频因隐私仅限受控环境使用。
- **附录与补充材料要点**：附录给出转写误差插入删除替换分解，平民语音与说话人标签对照，行归一化混淆矩阵与系统用户提示词全文，并提出按相近协议在公开录像上建设可公开基准的计划。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.14149v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：全自动宏平均 F1 为 0.749 高于人工笔录 0.745 与全是基线 0.634，保留事件语义信息。

- 核心优势：Whisper-large-v3 以 DER44.9% 最优且 PEFT 以不足 0.2% 参数达 WER24.81% 接近全量 24.74%。

- 主要短板：视频级全自动 WER59.94% 远高于 Oracle 的 23.87%，插入率 35.41% 损害逐字归因可靠性。

- 主要短板：上铐在 Qwen3-14B 与 Gemma-4-12B-it 上未稳定超越全是基线，事件间差异显著。

- 主要短板：仅语音模态缺失视觉证据且以佩戴者为中心，平民语音精细归因困难。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
