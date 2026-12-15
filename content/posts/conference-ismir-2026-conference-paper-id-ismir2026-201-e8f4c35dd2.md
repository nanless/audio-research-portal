---
title: "Physiology-Driven Music Retrieval Using Contrastive Learning"
date: 2026-12-14
draft: false
description: "生理响应含弱而一致的刺激签名，双编码器对比学习在 9 选 1 任务取得 Recall@1 为 0.662 ，反向检索失效且音乐仅解释 14.1% 方差。"
tags: ["对比学习", "生理信号", "音乐", "音乐检索"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "生理信号直接检索音乐，对比学习跨越个体差异"
paper_digest_original_title: "Physiology-Driven Music Retrieval Using Contrastive Learning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-201"
paper_digest_workbench_source_sha256: "324d774d2cef0f008e86c91a60a89115caf7de48a15e77d73de71f2fa0686bdf"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_201.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1umLjtYZOaIS-uELVzvm70vzbMYnx13O3&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐检索"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "生理响应含弱而一致的刺激签名，双编码器对比学习在 9 选 1 任务取得 Recall@1 为 0.662 ，反向检索失效且音乐仅解释 14.1% 方差。"
paper_digest_reader_sections: [{"heading":"从显式哼唱到身体信号，为何绕开效价唤醒","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分布统计与双编码器构成的生理到音乐检索流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐特征编码、自注意力与 128 维归一化嵌入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"9 选 1 检索显著高于偶然水平且反向检索失效","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"呼吸幅度与心率变异性主导检索，速率指标贡献小","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"时间不可知表示的边界与可穿戴部署的未验证项","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["King’s College London"],"name":"Ananth Venkatesh"},{"affiliations":["King’s College London"],"name":"Elaine Chew"}]
paper_digest_abstract_sha256: "cc1286bf4a1f77b670299364351eb19a6e737dfc83d2c65382f074855c6754ca"
paper_digest_sidecars: {"citation.bib":{"sha256":"e83c05d3c69f7c1e79ae691ca02886db81e735485ddb7104d1c16aa4d6b4c417","url":"/audio-research-portal/client/papers/2026-12-14/conference-e8f4c35dd2b18049fa9f344f/citation.bib"},"citation.json":{"sha256":"77783fc653f9a5ebcc9271c447bc28a46985c2603d2da8dfa11c51f87829981c","url":"/audio-research-portal/client/papers/2026-12-14/conference-e8f4c35dd2b18049fa9f344f/citation.json"},"citation.ris":{"sha256":"c80a4b9b7d9c2eb9aec6e8edbd8309b64a1a2f75c43bd02cda5215c1da6a1e60","url":"/audio-research-portal/client/papers/2026-12-14/conference-e8f4c35dd2b18049fa9f344f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e2e99c636ca5896281f812935b1cab4b8d4c0ae5bfe7a1fc538d3cff06a0c3ed","url":"/audio-research-portal/client/papers/2026-12-14/conference-e8f4c35dd2b18049fa9f344f/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-201"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_201.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1umLjtYZOaIS-uELVzvm70vzbMYnx13O3&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "537b61807e60106bc65d5bc8457f38a1fa0d28a7f9df9c3cc8b77d18e4a9a6cb"
paper_digest_api_reader_plan_sha256: "10da56a4749866a55052b3d1190d7b62ffb99a1851de74ca76ca874da1615982"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5b084f4725b5b18d938cc685dcce9d4860fc364d1c633f589c1677a00ca67002"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "90a3c1f83f8c12447637bdc3c8f03a48ff4fa0cc54a96df2adeeab4cfa5dca78"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3e0becf49e8b5fffcef16d7caa5c6b97ff3eef2b7269140d4ffca0ffe99bd27b"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f13dd92776dc43ecd179156385111e1ba2b9fecfc64be1f8ac45739e6a2a58d4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"signal","id":"signal.biosignal","label":"生理信号"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 生理信号直接检索音乐，对比学习跨越个体差异

> 英文题目：*Physiology-Driven Music Retrieval Using Contrastive Learning*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-201`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_201.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1umLjtYZOaIS-uELVzvm70vzbMYnx13O3&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[生理信号](/audio-research-portal/papers/?concept=signal.biosignal)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Ananth Venkatesh：King’s College London
- Elaine Chew：King’s College London

## 📌 核心摘要

**问题与瓶颈：** 生理驱动的音乐检索以自主神经反应为查询，直接恢复诱发该反应的音乐刺激身份，输入为单导联心电衍生的心跳间期序列与呼吸带记录的呼吸信号，输出为同一参与者听过的 9 首候选中的曲目编号。现有主流路线把生理信号压缩到效价与唤醒度二维主观标签再做映射，形成表征瓶颈并丢失可区分刺激的结构，同时依赖时刻对齐的相关或事件比较，隐含刺激与反应延迟一致的假设。自主神经反应缓慢、滞后且个体差异大，该假设在生理上不成立，因而难以跨被试稳定恢复刺激身份。

**核心思路与方法架构：** 与最接近的效价 - 唤醒标签中介路线相比，本文增量是去掉情感标签与时刻对齐，保留分布统计描述子与跨被试共享嵌入学习。以一位参与者听一首曲目为例，44.1 kHz 录音提取的 9 种声学描述子与由 Polar H10 单导联按内部 1000 Hz 采集后输出为 128 Hz 的 RR 间期及 13 Hz 呼吸信号提取的 7 种自主标记，先重采样到 4 Hz 公共网格并做标准化与基线归一，再用标准差、10、25、50、75、90 分位数、线性趋势斜率与低频功率 8 种统计量把变长时序压缩为 72 维音乐向量与 56 维生理向量。两路向量经各自同构但参数独立的编码器处理，每个描述子经共享多层感知机独立编码，再经 4 头自注意力建模特征间交互，均值池化后投影到 128 维共享空间并经 L2 归一化，以对称 InfoNCE 损失拉近批量内配对的余弦相似度并推远非配对。编码器冻结范围与更新对象细节未说明；推理为同一参与者 9 首候选内按余弦距离最近邻排序，未说明流式或实时设置。而推土机距离仅用于刺激 - 反应耦合检验，不参与表征学习。

**关键实验与核心代价：** 在 110 位参与者共 990 个配对的被试内分布检验中，真配对的推土机距离低于 1000 个随机块均值的成功率为 88.7%，高于机会值 50%（p < 0.001）。在 22 位未见参与者的 198 个配对上 9 路检索中，本文对比模型首位召回率（Recall@1，越高越好 ↑）为 0.662，高于理论机会值 0.111；2 位召回率（Recall@2，越高越好 ↑）为 0.909，高于理论机会值 0.222；平均倒数排名（Mean Reciprocal Rank，MRR，越高越好 ↑）为 0.814，高于理论机会值 0.314，置换零分布均值分别为 0.109 ± 0.025、0.223 ± 0.034 与 0.313 ± 0.022，均 p < 0.005。关键消融显示去除呼吸幅度使首位召回率下降 0.085，去除低频功率下降 0.076，去除高频功率下降 0.061，摘要报告音乐特征解释生理反应方差 14.1%，正文 5.3 节报告曲目身份平均解释方差均值 η2 = 0.14，按原文分别保留，差值属舍入量级，原文未解释，且轨内余弦相似度高出轨间 0.13。最显著代价是反向音乐到生理检索坍缩至近机会，生理嵌入有效秩约为 2 且首主成分占比约为 51.7%，训练集与测试集首位召回率差为 0.035，原文未披露硬件型号、训练时长与检索时延。

**适用边界与深读导览：** 结论成立于西方古典钢琴在还原钢琴可控回放、同一参与者听过的 9 首候选内检索并泛化到未见参与者，刺激池仅 30 个表情变体且曲目在训练与测试间有重叠，未验证未见曲目、其他体裁、日常穿戴噪声与临床诊断效用，表征低维且与时间无关，无法解析细粒度时序动态。值得细查的是分布统计如何把微弱且个体差异大的自主神经波动放大为可跨人检索的曲目簇，以及紧凑聚类在提升检索的同时以何种方式限制跨任务泛化。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 从显式哼唱到身体信号，为何绕开效价唤醒

音乐检索长期依赖听众能够明确说出的查询，例如哼唱旋律、文本查询、情绪标签或流派标签。这些方式要求把音乐体验转写为适合检索的表示，但转写本身存在局限，音乐体验中重要方面难以言说。效价唤醒表示把情绪压缩为效价与唤醒两个连续维度，简单且便于回归学习，成为音乐情绪识别的主流表示，却把复杂响应压入低维空间，可能丢失区分不同刺激的信息。

#### 显式查询与低维情绪表示的瓶颈

效价刻画正负性，唤醒刻画激活程度，这一框架支撑了 DEAP 等把音乐与生理信号映射到情绪的数据集，也被用于把心率变异性与皮肤电导等自主神经指标关联到感知情绪。然而不同听众评分一致性有限，某些刺激与维度上分歧更大，作为真值的可靠性受限。把生理信号主要当作主观标签的代理并投影到低维空间，会把刺激相关结构掩盖，构成表示瓶颈，难以保留区分具体曲目的信息。

#### 自主神经延迟与跨个体泛化难题

自主神经系统经交感与迷走两条通路调节心血管与呼吸活动，心率变异性比平均心率更能反映这种调节。逐搏波动反映与呼吸相关的迷走活动，可用相邻间期差值均方根刻画，频域高频反映迷走影响，低频反映交感迷走混合，比值反映平衡。速度、响度与频谱结构等声学变化会调节这些动态，但效应缓慢、有延迟且个体差异大。依赖时刻对齐的相关或事件比较隐含一致延迟假设，难以捕捉刺激特异结构，跨听众是否共享仍无定论。

本文把生理驱动的音乐检索定义为跨模态对比学习任务，输入为聆听过程中的心电图与呼吸信号，输出为在同一参与者听过的 9 首候选中按余弦距离排序的曲目标识。数据来自 110 名参与者聆听 30 个古典钢琴演奏版本，每人随机听 9 首，共 990 个刺激响应对。目标是不依赖情绪标签与参与者身份，直接从自主神经响应恢复刺激身份，并在未见过的参与者上检验跨个体泛化。

### 分布统计与双编码器构成的生理到音乐检索流程

#### 曲目版本与同步采集的信号规格

刺激来自 8 首名家演奏，涵盖肖邦、舒伯特李斯特改编、德彪西与普罗科菲耶夫自奏钢琴卷等，经系统性速度或响度移调得到 30 个表现版本并保留作曲结构。每位参与者随机听 9 首组成的播放列表，时长约 30 分钟至 40 分钟，之前有 5 分钟静默用于基线测量。音乐在 Bösendorfer VC280 Enspire PRO 自动钢琴上渲染保证高保真回放，在听众位置用 Schoeps 立体声话筒以 44.1 kHz 录制，并与 MIDI 对齐以提取特征。声学侧用 9 个互补描述子刻画节奏、动态、音色与调性，包括速度、响度、和声张力、频谱通量、频谱熵、频谱质心、梅尔倒谱系数能量、MIDI 力度与起音强度。

生理数据与音乐聆听同步采集，心电用 Polar H10 单导联传感器，内部采样率为 1000 Hz ，输出 RR 间期后下采样至 128 Hz ，相关于 II 导联。呼吸用 BIOPAC 呼吸带，采样率为 13 Hz ，置于心电绑带稍下方。全部音乐与生理信号经线性插值重采样到公共 4 Hz 时间网格，每个参与者曲目对计算 7 个自主神经标记，包括心率、相邻间期差值均方根、低频功率、高频功率、低频高频比值、呼吸率与呼吸幅度。其中相邻间期差值均方根用 10 秒窗 50% 重叠，低频高频用 Welch 功率谱 30 秒窗 50% 重叠，对数变换后按参与者曲目对标准化并减去该参与者跨曲目均值。

下图把全文流程压缩为 5 列，从左至右依次为数据采集、特征表示、模型、嵌入表示与音乐检索，可对照后文的分布统计、双编码器与最近邻排序理解数据去向。左侧同时给出曲目版本数与参与者数，中间给出固定向量维度与编码器分支，右侧给出最终检索指标与选中曲目示意，适合先建立端到端心智图再进入细节。

[![原论文 Figure 1：Overview of the proposed physiology-driven music retrieval pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-1.png)

*论文图 1：从钢琴采集到分布统计、双编码器嵌入与最近邻选曲的完整检索流程（原论文 Figure 1）。*

该流程的核心是用分布统计代替时刻对齐，音频、心电与呼吸信号先被概括为固定长度表示，再经刺激编码器与生理编码器映射到共享嵌入空间。嵌入表示列中 InfoNCE 损失把真配对推得比无关配对更近，生理嵌入围绕刺激形成按曲目聚集的点群。最右列把可穿戴端的心电查询转化为在候选中识别曲目，以最近邻匹配报告 Recall@1 为 0.662 、Recall@2 为 0.909 与 MRR 为 0.814 ，体现生理查询直接驱动检索而非经情绪标签中转。

#### 分布对齐检验与固定长度表示

为检验响应是否含刺激特异信息，作者把刺激与响应特征时间序列堆叠为矩阵并视为经验分布，用推土机距离比较分布而非要求时间对齐。对每个刺激响应对，计算生理响应与其对应刺激的跨全部特征对平均 Wasserstein 距离作为真实配对距离，并与同一生理响应搭配从该参与者听过的另 8 首中随机截取的等长片段构成的 1,000 个替代配对比较。当真实配对距离低于替代均值记为一次成功，标签随机重排的置换检验给出零假设分布。真实成功率为 88.7% ，显著高于 50% 的偶然水平，\(p \lt  0.001\) ，表明响应内存在弱而一致的分布级刺激签名，但该检验限于等长配对与参与者内部比较，未解决跨个体泛化。

【教学例子】按原文规格推演 1 秒信号的形状变化，1 秒音频在 44.1 kHz 下为 44,100 个采样点，心电在 1000 Hz 下为 1,000 个采样点，重采样到公共 4 Hz 网格后两者均为 4 个时间步，\(T\) 随曲目时长变化而可变。对可变长序列计算 8 个分布描述子，包括标准差、10 、25 、50 、75 、90 分位数、线性趋势斜率与低频功率，得到音乐侧 \(9 \times 8 = 72\) 维与生理侧 \(7 \times 8 = 56\) 维固定向量。两类向量再用训练集统计量标准化后送入编码器，\(110 \times 9 = 990\) 、\(88 \times 9 = 792\) 与 \(22 \times 9 = 198\) 分别对应全部、训练与测试对数，算术可直接验算。

### 逐特征编码、自注意力与 128 维归一化嵌入

#### 逐特征编码与跨特征交互

编码器对两种模态采用相同结构但参数独立，先保留刺激特异结构再建模跨特征交互。输入为 \(n\_features \times 8\) 的固定向量，其中音乐侧 \(n\_features = 9\) ，生理侧 \(n\_features = 7\) ，\(8\) 为分布描述子数。输入被重塑为 \((n\_features,8)\) ，每个特征的 8 维描述子独立经过共享多层感知机，先经线性层 \(8 \to 64\) ，再经 GELU 非线性，再经线性层 \(64 \to 64\) ，输出形状为 \((B,n\_features,64)\) ，其中 \(B\) 为批大小。该设计使每个自主神经或声学特征先得到 64 维表达，再交由上层建模特征间关系。

下图自上而下展示单个编码器的数据流，依次标注重塑、共享多层感知机、自注意力、均值汇聚、投影头与归一化的形状变化，可对照音乐 72 维与生理 56 维两路输入理解汇合点。图中同时给出线性层维度与注意力头数，适合把前段分布向量与后段 128 维嵌入对应起来，阅读时先看顶部输入形状再逐层向下追踪输出形状变化。

[![原论文 Figure 2：Encoder architecture for cross-modal retrieval.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-2.png)

*论文图 2：单模态编码器内部结构，从逐特征多层感知机到注意力汇聚与归一化嵌入（原论文 Figure 2）。*

图中自注意力跨特征建模交互，采用 4 头多头注意力，输出仍为 \((B,n\_features,64)\) 。随后沿特征维取平均完成汇聚，得到 \((B,64)\) ，再经投影头先做层归一化再经线性层 \(64 \to 128\) ，得到 \((B,128)\) 最终嵌入并做 \(L_{2}\) 归一化，输出仍为 \((B,128)\) 。两路编码器输出进入同一 128 维共享空间，余弦距离直接决定检索排序，归一化保证相似度仅反映方向而非幅度，驱动下游最近邻匹配与梯度更新。

#### 共享嵌入、损失与训练配置

训练采用对称 InfoNCE 损失并以批内负样本为对照，批内全部音乐与生理嵌入计算余弦相似度，匹配对视为正样本，不匹配对视为负样本。可学习温度参数控制相似度缩放，但原文未披露具体数值，勿按惯例补充。目标是使匹配对在共享空间更近、不匹配对更远，梯度同时更新刺激编码器与生理编码器，原文未披露任何冻结模块，可视为两路编码器均参与训练，无预训练主干冻结边界。训练时对称优化 2 个方向，测试时正向生理到音乐显著高于偶然水平而反向音乐到生理跌至偶然水平，方向不可互换。

训练按参与者划分以评估泛化，88 名参与者的 792 对用于训练，22 名参与者的 198 对用于测试，建模前用训练集统计量标准化两种模态。优化器为 AdamW ，学习率为 0.0004 ，权重衰减为 0.003 ，余弦退火调度训练 100 个周期，批大小为 64 ，梯度裁剪至 1.0 ，生理输入辅以 10% 特征级丢弃与标准差为 0.01 的加性高斯噪声增强稳健性。推理时对每个生理查询在其同一参与者听过的 9 首候选中做最近邻匹配，非自回归、无分块流式、前瞻窗口或采样步数设计，原文未披露延迟、实时系数与显存开销。

### 9 选 1 检索显著高于偶然水平且反向检索失效

#### 评测协议与偶然水平

评测采用参与者内 9 选 1 曲目识别任务，对每个生理查询在其同一参与者听过的 9 首候选中按余弦距离排序，指标为 Recall@1 、Recall@2 与平均倒数排名。理论偶然值分别为 Recall@1 为 0.111 、Recall@2 为 0.222 与平均倒数排名为 0.314 ，对应 9 选 1 与 9 选 2 的随机命中期望与调和级数平均。为检验显著性，作者做参与者内置换检验，保持候选集合不变而随机重排刺激响应配对，得到零假设分布。经验偶然性能为 Recall@1 为 0.109 ± 0.025 、Recall@2 为 0.223 ± 0.034 与平均倒数排名为 0.313 ± 0.022 ，观察值远在零假设范围之外，全部 \(p \lt  0.005\) ，表明检索性能反映真实刺激响应耦合而非虚假对齐。划分在参与者层级完成，训练与测试无数据泄漏，公平性前提成立。

下表集中对比模型与置换零假设下的偶然水平，3 行分别对应 3 个指标，4 列分别为指标名、模型值、偶然均值与标准差及显著性，可作为判断检索是否成立的主要依据。阅读时先看模型列再看偶然均值列，注意标准差刻画零假设波动，显著性列统一报告小于 0.005 的阈值比较结果。

| Metric | Model | Chance (null) | p-value |
| --- | --- | --- | --- |
| R@1 | 0.662 | 0.109 ± 0.025 | < 0.005 |
| R@2 | 0.909 | 0.223 ± 0.034 | < 0.005 |
| MRR | 0.814 | 0.313 ± 0.022 | < 0.005 |

模型在 9 路检索中取得 Recall@1 为 0.662 、Recall@2 为 0.909 与平均倒数排名为 0.814 ，对应偶然水平分别为 0.109 ± 0.025 、0.223 ± 0.034 与 0.313 ± 0.022 ，全部满足 \(p \lt  0.005\) 。最强收益体现在前 2 名命中率接近 91% ，代价是仍有约三分之一查询首位未中，且音乐特征仅解释生理响应 14.1% 的方差，效应弱但跨个体一致。反向检索跌至偶然水平，说明学到的是共享的曲目级表示而非记忆个体响应，检索方向不可随意互换，融合假设亦不成立。

#### 嵌入空间与对照检验

下图用降维可视化并置刺激描述子空间与学到的跨模态嵌入空间，左为刺激侧，右为未见参与者的生理嵌入，可直观检验曲目聚类是否在生理侧复现。阅读时先看底部 8 组作曲家图例与 1 至 4 的明暗含义，再看星形音乐中心与圆点生理响应的连线长度，重点比较多数成束的短连线与少数离散的长连线。

[![原论文 Figure 3：t-SNE visualisation of (a) stimulus descriptor space and (b) learned cross-modal embedding on…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-3.png)

*论文图 3：刺激描述子空间与跨模态生理嵌入空间的降维可视化，星形为音乐中心圆点为生理响应（原论文 Figure 3）。*

在子图 a 刺激描述子空间中，不同曲目形成清晰分离的簇，同一曲目的速度响度变体在局部聚集，表明特征表示给出可分的真值目标。在子图 b 生理嵌入空间中，圆点生理响应围绕对应星形刺激中心组织，多数曲目响应成束并以短而一致的连线指向中心，表明模型把自主神经响应映射到正确刺激身份。整体簇拓扑复刻刺激空间，虽部分曲目离散反映个体差异与较弱耦合，但结构在训练未见的参与者上成立，支持跨个体泛化而非参与者记忆。底部明暗 1 至 4 分别表示原始、更响、更快、更快且更响，变体相邻印证声学连续性。

对照检验进一步排除平凡泄漏，随机打乱音乐身份标签后检索性能跌至偶然水平，训练集与测试集差距仅 \(\Delta\)Recall@1 为 0.035 ，表明对未见参与者泛化良好。关键不对称在于反向检索，即以音乐查询生理时接近偶然水平，若模型记忆个体响应则反向应同样可检索，实际失效说明收敛到共享的曲目级表示。嵌入诊断支持该解释，生理嵌入有效秩约 2 ，首主成分占比约 51.7% ，压缩带来紧凑的按曲目聚类并利于检索，但也可能限制检索之外任务的泛化。此处是检索排序而非特征融合，指标为按查询合并取平均，而非先按曲目宏平均再平均。

### 呼吸幅度与心率变异性主导检索，速率指标贡献小

#### 逐特征移除的贡献排序

消融逐个移除生理特征并观察 Recall@1 下降，以隔离各自主神经标记对检索的贡献。下降越大表明该特征越关键，图中显著结果以红色显示。心率变异性相关动态被预期主导，而单纯速率指标贡献较小，这一对比直接检验模型依赖的是调节模式而非绝对速率。缺失对照在于未报告联合移除多特征或移除音乐侧特征的影响，多因素同变时只能报联合差异，不可把单一增量重复归因，也不可跨指标判最优。

下图为单面板横向条形图，横轴为移除特征后 Recall@1 下降量，范围为 0.00 至 0.09 ，纵轴为 7 个生理特征，条形越长表示越重要，可重点比较前三与后二的落差。颜色区分显著性，阅读时同时注意横轴刻度与条形排序，并把条形长度与原文报告的下降数值对应起来，避免把排序当作跨指标的全表最优。

[![原论文 Figure 4：Feature ablation results showing the drop in Recall@1 when individual physiological features are…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/229411b5b3c6/figure-4.png)

*论文图 4：逐个移除生理特征后 Recall@1 下降量的重要性排序（原论文 Figure 4）。*

在该单面板横向条形图中，呼吸幅度条形最长，对应下降为 0.085 ，其次为低频功率约 0.076 与高频功率约 0.061 ，随后为低频高频比值与相邻间期差值均方根，心率与呼吸率条形明显更短。原文报告呼吸幅度为 −0.085 、低频功率为 −0.076 、高频功率为 −0.061 ，与像素排序一致。前 5 个深红色条形为显著项，心率浅红色与呼吸率蓝色贡献小，表明模型主要依赖自主神经动态与呼吸深度及夹带，而非简单速率。该排序仅针对 Recall@1 单指标成立，未涉及其他指标。

#### 音乐特征关联与刺激效应量

为检验文献报道关系在分布层面是否成立，作者在曲目层级做 8 组预先设定的特征生理关联，用 Spearman 相关，样本为 \(N = 30\) 首曲目，每首约 33 名参与者，经 Benjamini-Hochberg 错误发现率校正。速度与相邻间期差值均方根呈正相关，\(\rho = 0.43\) ，校正后 \(p_{adj} = 0.044\) ，速度与高频功率正相关更强，\(\rho = 0.54\) ，\(p_{adj} = 0.015\) ，符合迷走参与。起音强度与低频高频比值正相关，\(\rho = 0.42\) ，\(p_{adj} = 0.044\) ，MIDI 力度与该比值正相关，\(\rho = 0.44\) ，\(p_{adj} = 0.044\) ，符合事件密度与动态强度升高时自主神经唤醒增强，其余关系不显著。效应量温和但系统，表明分布表示可支撑刺激特异自主神经模式的系统检验。

曲目身份解释方差的效应量进一步量化刺激驱动结构的强度，以 \(\eta^{2}\) 度量刺激身份解释生理响应方差的比例，平均 \(\eta^{2} = 0.14\) ，即音乐特征施加适度影响，解释 14.1% 的生理响应方差。一致地，同曲目内响应余弦相似度高于跨曲目响应，差值为 \(\Delta\) 余弦 \(= +0.13\) ，95% 置信区间为 \([0.12, 0.14]\) 。参与者层级符号翻转置换检验确认效应跨个体高度一致，\(p \lt  0.001\) ，\(z \approx 10\) 。结果表明刺激驱动的生理结构弱但可靠，足以支撑直接用生理查询做跨模态检索，但低维时间不可知表示限制细粒度解释。

### 时间不可知表示的边界与可穿戴部署的未验证项

#### 表示假设与未验证范围

当前表示低维且时间不可知，这是方法成立的关键假设，也是解释边界。分布描述子舍弃精确时间对齐，虽对缓慢、有延迟且个体差异大的自主神经响应更稳健，却无法解析细粒度时间动态，也难以把嵌入与具体音乐事件关联，限制可解释性。生理嵌入有效秩约 2 的压缩利于按曲目聚类与检索，但可能限制检索之外任务的泛化。未来需引入时间结构并关联到乐句与强度变化，才能回答何种音乐细节驱动何种调节。

数据边界同样明确，采集在受控条件下完成，音乐经自动钢琴高保真回放并在听众位置录音，之前有 5 分钟静默测基线，听力受损者被排除。参与者为 110 人，女性 68 人与男性 42 人，年龄为 43.2 ± 15.7 岁，刺激限于西方古典钢琴的 8 首曲目经速度响度变换的 30 个版本。传感器为 Polar H10 单导联心电与 BIOPAC 呼吸带，与日常可穿戴连续监测仍有距离。自适应个性化音乐系统与以音乐为自主神经探针的诊断治疗应用仅为前景展望，未在本文验证，不可视为已证实的部署结论。

#### 复现前提与工程选型

复现须严格保持参与者层级划分，用训练集统计量标准化两种模态，避免跨参与者泄漏。关键超参为 100 个周期、批大小为 64 、优化器为 AdamW 、学习率为 0.0004 、权重衰减为 0.003 、余弦退火、梯度裁剪至 1.0 、10% 特征级丢弃与标准差为 0.01 的高斯噪声。可学习温度具体数值、计算硬件型号数量与训练耗时、推理延迟、实时系数与显存开销原文均未披露，缺值不按惯例补充。检索为参与者内 9 选 1 最近邻排序，无自回归采样步数与流式缓存设计，工程选型时勿当作流式系统直接部署。

公开状态方面，原文未披露代码、权重、数据或演示的公开信息，不可视为已公开。需区分三件事，代码是否开源未见说明，权重是否提供下载未见说明，系统是否可直接运行未见说明。原文未披露附录信息，复现前应先确认 HeartFM 数据获取权限与伦理许可，再按原文信号规格与划分重建分布表示与双编码器流程，对照时以置换零假设的偶然水平为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：渲染音频在听众位置以 44.1 kHz 录制并与 MIDI 对齐，心电内部采样率为 1000 Hz 并输出 RR 间期后下采样至 128 Hz ，呼吸带采样率为 13 Hz ，全部信号经线性插值重采样至公共 4 Hz 时间网格，RMSSD 用 10 秒窗 50% 重叠，低频高频用 Welch 功率谱 30 秒窗 50% 重叠，推理为参与者内 9 选 1 最近邻排序，原文未披露码率、前瞻延迟与实时系数。
- **训练与评测数据**：HeartFM 研究 110 名参与者聆听 30 个古典钢琴表现版本，每人随机 9 首共 990 个刺激响应对，按参与者划分 88 人 792 对训练与 22 人 198 对测试，声学 9 特征与生理 7 特征经 8 个分布描述子得 72 维与 56 维向量并用训练集统计量标准化。
- **算力与训练耗时**：原文未披露 GPU 或 CPU 型号数量与训练耗时，仅披露训练 100 个周期批大小为 64 的优化配置。
- **核心超参数与配置**：对称 InfoNCE 损失批内负样本余弦相似度，可学习温度数值原文未披露，AdamW 学习率为 0.0004 权重衰减为 0.003 余弦退火调度梯度裁剪至 1.0 ，生理输入 10% 特征级丢弃与标准差为 0.01 的加性高斯噪声。
- **推理速度与部署开销**：推理为每个生理查询在其同一参与者 9 首候选中按余弦距离最近邻排序，非自回归无流式分块，原文未披露延迟实时系数吞吐显存或参数量。
- **开源产物与协议状态**：原文未披露代码权重数据或演示的公开状态，不可视为已公开，复现需另行确认数据获取权限与伦理许可。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：22 位未见参与者 198 配对 9 路检索中 R@1 为 0.662、R@2 为 0.909、MRR 为 0.814，均远超理论机会值与置换零分布且 p<0.005。

- 核心优势：被试内 EMD 真配对成功率 88.7% 高于机会 50% 且 p<0.001，训练测试 R@1 差仅 0.035，显示跨人泛化较好。

- 核心优势：特征消融显示去除呼吸幅度、低频与高频功率分别使 R@1 下降 0.085、0.076 与 0.061，定位关键自主动力学贡献。

- 主要短板：反向音乐到生理检索坍缩至近机会且生理嵌入有效秩约 2 首成分占比约 51.7%，映射不对称不支持双向主张。

- 主要短板：结论仅成立于听过的 9 首候选内检索且刺激池仅 30 表情变体训练测试曲目重叠，未验证未见曲目与其他体裁及穿戴噪声。

- 主要短板：仅对比理论机会与置换零分布而无强方法基线，30 首水平 Spearman 相关样本有限且 t-SNE 仅为定性可视化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
