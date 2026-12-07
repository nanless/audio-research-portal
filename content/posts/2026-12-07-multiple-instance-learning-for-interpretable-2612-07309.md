---
title: "Multiple Instance Learning for Interpretable Frame-Dependent Synthetic Speech Detection"
date: 2026-12-07
draft: false
tags: [语音伪造检测, 弱监督学习, 语音]
categories: [论文速递]
description: "针对整句打分无法指出依据位置的问题，该文把检测建模为帧是否携带可检测伪造证据的多示例学习并以无参数或门汇合帧概率，在 ASVspoof 系列上保持接近基线的判别力并在隐藏子集与自然阈值下更稳定，代价是域内误差小幅上升与域外仍有虚警。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07309"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "让合成语音检测的每一帧都可解释的多示例学习"
paper_digest_original_title: "Multiple Instance Learning for Interpretable Frame-Dependent Synthetic Speech Detection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07309v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07309v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07309v1.pdf"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.weak-supervised","label":"弱监督学习"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "弱监督学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对整句打分无法指出依据位置的问题，该文把检测建模为帧是否携带可检测伪造证据的多示例学习并以无参数或门汇合帧概率，在 ASVspoof 系列上保持接近基线的判别力并在隐藏子集与自然阈值下更稳定，代价是域内误差小幅上升与域外仍有虚警。"
paper_digest_reader_sections: [{"heading":"整句打分掩盖证据位置与事后归因为何不可靠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多示例学习如何把帧证据写成整句概率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结前端加逐帧头如何保持位置独立","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"拼接与重排如何惩罚非局部解","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"整句判别接近基线而自然阈值在域外更稳","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"帧分数是否稀疏并落在伪造区内","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界，复现前提与选型代价","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain"],"name":"Eros Roselló"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain"],"name":"Iván López-Espejo"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain"],"name":"Antonio M. Peinado"},{"affiliations":["Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain"],"name":"Angel M. Gomez"}]
paper_digest_abstract_sha256: "e34c05f5a662d23facc8fa33f1252c1990fdbffecf2363520d18a646ec62ed93"
paper_digest_sidecars: {"citation.bib":{"sha256":"242d05fe9ccf106874b82e625b9630f7660edc8c15350b4cd4606ba8f38f5e82","url":"/audio-research-portal/client/papers/2026-12-07/2612-07309/citation.bib"},"citation.json":{"sha256":"12cce064b444883f6bc4e769c1cfc6a04890ee668d0afa2d4a82f149d7225e23","url":"/audio-research-portal/client/papers/2026-12-07/2612-07309/citation.json"},"citation.ris":{"sha256":"dc030c06540dc9805639e28cadb6ecd24f36c5bbc4ddba778342253089abb697","url":"/audio-research-portal/client/papers/2026-12-07/2612-07309/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"dac1cd191edb483cc0216e239a0003ff4f2125a680e8dc4b8d05cbbf2c0649e7","url":"/audio-research-portal/client/papers/2026-12-07/2612-07309/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "eb889cd1a0204de72ce606a2ad64953f503efc1003533d4bda0cceba9d74f454"
paper_digest_api_reader_plan_sha256: "652aa492012921b6c3ad6bf4269acff3b1a6ddf058f1fc63218b2fec740e7204"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a3d82739fca04a26fa27b551e827abd99a5df90e246feed7c83f07c47bb40ca6"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "ea9abbb9f9a710ecd2cb71f11217b86b24204cb59dc9d05b47f9ba3c6aaee32e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8d7b3478cd2633bdc6deaace90c9ddde98f03bc9cb383f116d7f0b783460d236"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "533cbdddaf58096b931e46fdcb32ce39acd05ff65119ac70988c5a8198a7d82e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 让合成语音检测的每一帧都可解释的多示例学习

> 英文题目：*[Multiple Instance Learning for Interpretable Frame-Dependent Synthetic Speech Detection](https://arxiv.org/abs/2612.07309v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[弱监督学习](/audio-research-portal/papers/?concept=method.weak-supervised)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Eros Roselló：Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain
- Iván López-Espejo：Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain
- Antonio M. Peinado：Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain
- Angel M. Gomez：Department of Signal Theory, Telematics and Communications, University of Granada, 18071 Granada, Spain

## 📌 核心摘要

**问题与瓶颈：** 输入为整句待判语音波形，输出为该句是否为伪造的 utterance 级概率，法医复核还需要指出哪几帧支撑了判决。主流路线先用自监督前端编码全句，再经平均、统计池化或注意力池化坍缩为单一表示或分数，这种聚合隐藏了各帧贡献。事后归因虽能高亮区域，但被解释模型本就混合了全句信息，高亮区未必包含证据本身，不同方法常相互矛盾。另一困难是现有语料仅给 utterance 级标签，若让伪造句每一帧直接继承标签，最优帧分数将是全句重复的同一数值，无法指示证据位置，而 ASVspoof 2019 已知的静音时长捷径更说明判决可能依赖语音区之外的线索。

**核心思路与方法架构：** 与最接近基线 SSL-ASP 的实质增量是删去多头注意力池化、嵌入映射与余弦打分等 utterance 级模块，保留冻结 SSL 前端与帧级变换，改用固定无参数的或噪声组合帧概率做判决。8–12 s 构造句沿每 20 ms 一帧的 24 层 1024 维表示先经逐层层归一化与可学习加权求和得到每帧表示 Xt，再经逐帧独立的两层 256 单元全连接加 ReLU 与 Dropout 映射及线性单元得到每帧对数几率 ut 并经 Sigmoid 得到 at，前端冻结而适配权重与帧头更新，离线整句处理且填充帧被掩蔽。训练目标是从显式假设推出的同一似然，对真实句逐帧施加目标为 0 的交叉熵，对伪造区整体只要求至少一帧有证据且梯度正比于 at，证据足够后不再加压。为施加位置性，训练在同一说话人真实与伪造录音间即时拼接 8–12 s 长句、0.7–2.8 s 长块或 100–400 ms 短块，切点在 ±40 ms 内移至能量最低点并做短交叉淡化，拼接缝留 ±20 ms 或短块 ±10 ms 排除带，真实拼接缝标为干净以防模型学习拼接痕迹。

**关键实验与核心代价：** 在 ASVspoof 2019 评估集、ASVspoof 2021 LA 与深度伪造评估与隐藏子集及 ASVspoof 5 评估集上，以等错误率（Equal Error Rate, EER，越低越好 ↓）与自然阈值 0.5 处半总错误率（Half Total Error Rate, HTER，越低越好 ↓）衡量，最强可比基线 SSL-ASP 平均 EER 为 8.72%，本文 splicing E 配置为 9.04%，完整提案 shuffle E 为 9.20%，域内 ASV19 上从 2.97% 变为 4.81%，而在去除内部静音的隐藏子集上 shuffle E 以 12.31% 低于基线的 14.08%（LA）并以 8.95% 低于基线的 12.12%（DF）。自然阈值可靠性随位置性增强而改善，平均 HTER 从 original P 的 18.66% 降至 shuffle E 的 10.33%，在 DF 隐藏集上 HTER 9.04% 与 EER 8.95% 接近，而 original 在 LA 隐藏集上 HTER 高达 30.99%。在训练未见的 14,299 条 verified PartialSpoof 子集上，随机放置激活帧落入伪造区的期望约为 53.2%，而本文模型达 90.1%–90.5%，施加位置性后达 96.8%–97.9%，远处真实帧误激活率已与源录音相当。本任务为检测而非合成，无人工主观听测，代价是域内检测率与短伪造区漏检风险上升，部分伪造句检出率从 89.4% 变为 76.3%。

**适用边界与深读导览：** 结论成立依赖在 ASVspoof 2019 逻辑访问训练集上训练并以前后静音裁剪加 RawBoost 增强为准，阈值 0.5 的概率语义在强位置性协议下才跨域保持，跨域真实句虚假激活仍不可忽略。失效场景包括远离训练分布的 ASV5 真实句、紧贴伪造区 100 ms 内的真实帧泄漏以及仅靠 utterance 级线索可判的样本，论文未提供音频试听页与部署时延实测。欲深究或噪声组合推导与三类数据的统一损失可查下方方法概述和架构，欲核对消融与泄漏随距离变化可查实验结果表格与配对评测说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整句打分掩盖证据位置与事后归因为何不可靠

#### 整句压缩为何丢失依据

合成语音检测长期被处理为整句二分类，常见做法是用冻结的自监督前端提取帧表示，再经平均，统计汇合或注意力汇合压缩为一个向量或分数。该文使用的前端为 300M 参数的 XLS-R 模型，24 层变换器每 20 ms 给出一组 1024 维表示，适配器对各层输出做层归一化后加权求和。这种压缩保留了是否伪造的判断，却丢掉了哪一段支撑判断的信息。在取证场景中，仅给出整句分数难以核查，难以说明依据，也难以发现模型是否依赖了与合成无关的捷径。

ASVspoof 2019 的静音时长捷径是典型例子，模型可能依靠首尾静音长度而非合成痕迹做决定。一旦评测去掉静音或改变暂停结构，这类线索就会失效。原文在训练与评测中都用语音活动检测裁掉首尾静音，并保留 50 ms 裕量，隐藏子集进一步去掉内部暂停。训练还用 RawBoost 引入线性和非线性卷积噪声与脉冲型加性噪声，正是为了检验模型是否仍能抓住语音区内部的合成证据，而非停留在静音时长或拼接痕迹上。

#### 事后归因为何难以定位

事后归因方法试图补救这一缺失，例如 SHAP，Grad-CAM，变换器相关性与积分梯度。原文指出，这些方法解释的对象本身并非为局部决策而建，前端自注意力已把整句信息混入每一帧表示。被高亮的帧未必真正含有证据，不同归因方法在同一条语音上经常给出不一致的位置，因此不能作为可靠的定位依据。更关键的是，若帧分数本身依赖整句信息，标记位置与证据位置就会脱节，解释只能停留在相关性层面。

此前可解释检测器曾尝试把解释做进模型，例如基于注意力特征的时间类激活图，线性预测，以及按音素类分解伪造后验的交叉注意力。原文认为，这些图仍建立在整句特征或音素类别之上，并非逐帧概率估计。该文把整句决策写成帧概率的固定无参数组合，帧分数本身就是构成决策的量，因而标记与决策之间没有额外的解释层，分析人员看到的数值即为参与决策的数值。

#### 以证据存在定义帧正负

该文转向构造可解释的检测器，整句决策是帧概率的固定无参数组合，帧分数本身就是构成决策的量。形式上把每条语音看作包，把帧看作示例，真人包中全部示例为负，伪造包中至少一个示例为正，即 \(Y=\max_t A_t\)。帧为正的含义不是该帧属于伪造类别，而是该帧携带可检测的伪造证据，这一隐变量从不被直接标注。局部性是关键前提，只有帧分数主要依赖帧附近内容，标记的位置才有意义。

为让分数贴近帧附近证据，结构上采用逐帧独立的归约头，归约之后不再做汇合，循环或跨帧注意力，帧对数几率只经 \(u_t=\mathbf{v}^{\top}g(X_t)+b\) 与 \(\hat{a}_t=\sigma(u_t)\) 得到。动机则来自训练数据，同一说话人的真人录音与伪造录音被即时拼接为 8 s 至 12 s 的长语音，拼接处做短时交叉淡化，并在含伪造的拼接点两侧留出排除裕量。若模型依赖整句信息，部分伪造语音中的干净帧也会得分，逐帧施加的真人包惩罚就会使其付出代价，局部解因此更受青睐。

### 多示例学习如何把帧证据写成整句概率

#### 袋与示例的非对称定义

模型用 \(S\) 表示由 \(T_{p}\) 帧组成的待判语音，用 \(Y \in \{0,1\}\) 表示整句标签，用 \(A_{t} \in \{0,1\}\) 表示第 \(t\) 帧是否含有可检测伪造痕迹，用 \(X_{t}\) 表示该帧附近的局部表示。3 个显式假设为标准多示例假设即整句为真人当且仅当所有帧都不含痕迹，局部性即已知整句相对已知局部表示不再提供额外信息，以及给定整句后各帧痕迹相互独立。

\[\begin{aligned} \displaystyle P(Y=0|S) \displaystyle=P\big({\textstyle\bigcap_{t}}\{A_{t}=0\}\mid S\big)=\prod_{t=1}^{T_{p}}P(A_{t}=0\mid S) \\ \displaystyle=\prod_{t=1}^{T_{p}}\big(1-P(A_{t}=1\mid X_{t})\big). \end{aligned}\]

该式把真人为整句的概率写成各帧为干净概率的连乘，伪造概率则为一减该连乘，形式上就是噪声或门。直觉是每一帧都是一个独立成因，只要一帧出现痕迹就足以使整句为伪造。若某帧伪造概率趋近于 1，整句伪造概率也被推向 1，若所有帧概率趋近于 0，整句才趋近于真人。下游网络只需从 \(X_{t}\) 估计 \(a_{t}\)，整句分数完全由这些估计决定，没有可学习的汇合权重。

#### 整句似然如何区分真假语音

\[\mathcal{L}(S,y)=(1-y)\,H(\mathcal{T})\;-\;y\log\big(1-e^{-H(\mathcal{T})}\big).\]

其中 \(H(\mathcal{T})\) 为所有帧证据 \(h_{t} = -\log(1-a_{t})\) 之和，可看作每帧相对目标为干净的二元交叉熵。对于真人语音，损失就是全部帧交叉熵之和，每一帧都被单独推向零。对于伪造语音，损失只要求全部帧联合提供足够证据，不指定哪一帧必须激活。极端下，把整句决策平均摊到每一帧与把证据集中到少数帧可以得到相同的总证据与相同的损失，全伪造数据无法区分这两种放置方式。

#### 部分伪造如何给出已知干净帧

\[\mathcal{L}(S)=H(\mathcal{B})\;-\;\mathbbm{1}[\mathcal{P}\neq\emptyset]\cdot\log\big(1-e^{-H(\mathcal{P})}\big),\]

该式把帧集合划分为真人段 \(\mathcal{B}\)，伪造段 \(\mathcal{P}\) 与排除集 \(\mathcal{E}\)。真人段每帧仍受无上界的交叉熵惩罚，伪造段作为一个正包只要求整体至少含一帧证据，拼接缝附近与合成静音可放入排除集以避免学习拼接痕迹。伪造段内每帧都收到梯度但大小与自身分数成正比，证据足够后不再施压。真人侧无上界惩罚与伪造侧饱和收益形成非对称，只有明显不同于真人语音的内容才值得激活，这为稀疏标记提供了损失层面的动力。

### 冻结前端加逐帧头如何保持位置独立

#### 前端与适配器的帧表示

下面以 1 秒语音贯穿张量流。原文未披露采样率，只给出帧分辨率为每 20 ms 一帧，因此 1 秒对应约 50 帧。波形先经语音活动检测裁掉首尾静音并保留 50 ms 裕量，再整体送入冻结的 300M 参数 XLS-R 前端。该前端含 24 个变换器层，每层每帧输出 1024 维向量，小批量内按最长补零并屏蔽填充帧。

\[X_{t}=\sum_{l=1}^{L}\alpha_{l}\,\mathrm{LN}\big(\mathbf{z}_{t}^{(l)}\big),\qquad\bm{\alpha}=\mathrm{softmax}(\mathbf{w}),\]

适配器对每一层输出先做无参数层归一化，再以可学习的 24 维权重经柔性最大化加权求和，得到每帧 1024 维表示 \(X_{t}\)。低层更接近声学输入，高层更抽象，加权机制让模型自行选择层次。1 秒示例在此处为 50 帧乘 1024 维，没有跨帧汇合，帧数与帧率保持不变。

#### 逐帧约简与无参数汇合

下图是理解分支汇合的关键，建议沿从左下波形到右上分数的主路径阅读，注意中间适配器与右侧逐帧头的分工。

[![原论文 Fig. 1：Architecture of the proposed frame scoring system: frozen XLS-R (wav2vec 2.0) front-end; adapter,…](https://arxiv.org/html/2612.07309v1/FrameScoringSys.png)](https://arxiv.org/html/2612.07309v1/FrameScoringSys.png)

*论文图 1：帧级评分系统架构：冻结前端经适配器得到帧表示，逐帧头输出对数几率后由无参数或门汇合（原论文 Fig. 1）。*

像素显示左侧为卷积加 24 层变换器构成的冻结前端，中间灰色虚框为适配器，紫色归一化块经标量加权后相加得到 \(X_{t}\)，右侧黄色虚框为逐帧头，包含两次全连接加整流与随机丢弃。帧对数几率 \(u_{t}\) 直接向上引出，整句端没有注意力或循环结构。

\[u_{t}=\mathbf{v}^{\top}g(X_{t})+b,\quad\hat{a}_{t}=\sigma(u_{t}).\]

约简函数把 1024 维映射到 256 维嵌入，再经线性权重与偏置得到每帧对数几率并经 S 形函数得到 \(a_{t}\)。该头对每一帧独立作用，不做汇合，循环或跨帧注意力，因此除前端自注意力带来的整句上下文外，没有新增的跨帧混合。1 秒示例最终得到 50 个对数几率与 50 个概率，经噪声或门求和为总证据并转为整句伪造概率，任一帧超过 0.5 即足以使整句判为伪造。

### 拼接与重排如何惩罚非局部解

#### 3 种训练协议的局部压力

仅用全真人与全伪造训练时，局部解与非局部解在损失下难以区分。部分伪造把已知干净帧与伪造帧放在同一上下文中，若模型依赖整句信息，就会对干净帧也给出高分并受到逐帧惩罚，若依赖局部内容则不受影响。原文比较原始，拼接与重排 3 种协议，模型与损失相同，只有数据构造带来的局部压力不同。

[![原论文 Fig. 2：Excerpts (4.8 s) of constructed training utterances (ASVspoof 2019 training partition, 8–12 s, same…](https://arxiv.org/html/2612.07309v1/fig_splicing_side_crop.svg)](https://arxiv.org/html/2612.07309v1/fig_splicing_side_crop.svg)

*论文图 2：即时构造的部分伪造训练语音：长片段拼接与短片段重排的来源划分与排除裕量（原论文 Fig. 2）。*

像素左侧为拼接，片段为整句或按自然停顿切分的长块，来源切换次数少，右侧为重排，片段短小且真伪交替频繁。图例中绿色为真人来源并计入真人集，红色为伪造来源并计入伪造包，灰色为排除裕量。真伪交界与伪伪交界留出排除带，真真交界仍计入干净集。波形下方色带直接给出了每段样本的集合归属。

#### 小批量配比与静音处理

下表给出每 32 条组成的小批量配比，是理解局部压力强度与训练代价的直接依据，阅读时注意长片段与短片段的列分工不同。

| Protocol | Unmodified Bona. | Unmodified Spoof | Long pieces Bona. | Long pieces Spoof | Long pieces Part. | Short pieces Bona. | Short pieces Part. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original | 32 (random) | 32 (random) | – | – | – | – | – |
| Splicing | 2 | 3 | 5 | 2 | 20 | – | – |
| Shuffle | 2 | 3 | 3 | 2 | 14 | 2 | 6 |

原始协议每批为 32 条随机单句，真人帧进入真人集，全伪造整句进入正包。拼接协议每批含 2 条真人单句，3 条伪造单句，5 条真人拼接，2 条伪造拼接与 20 条部分伪造。重排协议进一步加入短片段，含 2 条真人单句，3 条伪造单句，3 条真人长拼接，2 条伪造长拼接，14 条长部分伪造，2 条真人短拼接与 6 条短部分伪造。每条构造语音长 8 秒至 12 秒且来自同一说话人，拼接块 10 分位至 90 分位为 0.7 秒至 2.8 秒，重排初始块长 100 ms 至 400 ms 并在正负 40 ms 内移到能量最低点。合成静音可保留在伪造包或移入排除集，分别记为后缀 P 与 E，构造后统一施加 RawBoost 增强。

### 整句判别接近基线而自然阈值在域外更稳

#### 评测公平性与主结果

所有模型都在 ASVspoof 2019 逻辑访问训练集上训练，开发集验证，评测覆盖 2019 评测集，2021 逻辑访问与深度伪造的评测集与隐藏子集，以及 ASVspoof 5 评测集。首尾静音已统一裁掉，隐藏子集进一步去掉内部静音，可直接检验对语音区外线索的依赖。主要指标为汇合等错误率，方向越低越好，结果为三次随机种子平均加减标准差。对照模型与本文模型共用冻结前端，前者多了注意力汇合与嵌入中心，可训练参数量为 428k，本文模型仅 328k。

| Model | ASV19 eval | ASV21 LA Eval | ASV21 LA Hidden | ASV21 DF Eval | ASV21 DF Hidden | ASV5 eval | Average |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SSL-ASP | 2.97 ± 0.06 | 8.05 ± 0.61 | 14.08 ± 0.97 | 4.44 ± 0.80 | 12.12 ± 1.01 | 10.66 ± 0.28 | 8.72 |
| original P | 3.81 ± 0.11 | 8.46 ± 0.36 | 13.30 ± 0.93 | 6.48 ± 0.49 | 10.62 ± 0.82 | 11.81 ± 0.11 | 9.08 |
| original E | 3.87 ± 0.16 | 10.42 ± 0.26 | 13.40 ± 0.77 | 4.86 ± 0.69 | 11.13 ± 1.16 | 12.07 ± 0.40 | 9.29 |
| splicing P | 4.35 ± 0.11 | 10.71 ± 0.18 | 13.97 ± 0.48 | 5.53 ± 0.07 | 10.96 ± 0.94 | 11.39 ± 0.14 | 9.49 |
| splicing E | 4.22 ± 0.23 | 10.83 ± 0.36 | 13.84 ± 0.33 | 4.64 ± 0.43 | 10.25 ± 0.41 | 10.48 ± 0.65 | 9.04 |
| shuffle P | 4.46 ± 0.09 | 9.57 ± 0.32 | 12.28 ± 0.57 | 8.05 ± 0.67 | 9.34 ± 0.53 | 14.86 ± 0.51 | 9.76 |
| shuffle E | 4.81 ± 0.24 | 10.70 ± 0.42 | 12.31 ± 0.10 | 5.12 ± 0.16 | 8.95 ± 0.07 | 13.29 ± 0.52 | 9.20 |

精简表保留了全部 6 个评测列与平均列。平均等错误率上拼接 E 为 9.04%，对照为 8.72%，重排 E 为 9.20%，差距在 0.5 个百分点左右。域内 2019 评测集上局部协议有小幅代价，从原始约 3.81% 升至重排约 4.81%。隐藏子集上全部本文配置都优于对照，重排在逻辑访问隐藏集为 12.28% 对 14.08%，在深度伪造隐藏集为 8.95% 对 12.12%。合成静音放入伪造包还是排除集对等错误率影响不一致，在逻辑访问评测集前者较好，在深度伪造评测集后者较好。

#### 自然阈值的概率含义

下表把阈值固定在整句伪造概率 0.5，报告半总错误率。若分数确为概率，该阈值应接近最优，半总错误率应接近等错误率，阅读时需把两表同行同列对照起来看。

| Model | ASV19 eval | ASV21 LA Eval | ASV21 LA Hidden | ASV21 DF Eval | ASV21 DF Hidden | ASV5 eval | Average |
| --- | --- | --- | --- | --- | --- | --- | --- |
| original P | 4.16 ± 0.18 | 12.00 ± 0.41 | 30.99 ± 0.78 | 12.12 ± 1.00 | 24.73 ± 2.05 | 27.96 ± 1.00 | 18.66 |
| original E | 5.19 ± 0.55 | 13.70 ± 0.12 | 28.66 ± 2.05 | 6.76 ± 0.66 | 19.41 ± 3.29 | 27.13 ± 1.56 | 16.81 |
| splicing P | 7.27 ± 0.44 | 11.32 ± 0.46 | 21.71 ± 0.03 | 5.65 ± 0.21 | 12.37 ± 0.56 | 17.70 ± 0.72 | 12.67 |
| splicing E | 8.07 ± 0.71 | 10.91 ± 0.25 | 18.98 ± 0.14 | 4.70 ± 0.32 | 10.21 ± 0.52 | 15.74 ± 0.70 | 11.44 |
| shuffle P | 6.52 ± 0.13 | 9.54 ± 0.34 | 13.11 ± 0.88 | 8.17 ± 0.79 | 9.15 ± 0.83 | 17.57 ± 0.37 | 10.68 |
| shuffle E | 8.42 ± 0.66 | 10.64 ± 0.64 | 13.36 ± 0.98 | 5.31 ± 0.32 | 9.04 ± 0.27 | 15.24 ± 1.08 | 10.33 |

原始协议域内两者接近，例如原始 P 在 2019 评测集为 4.16% 对 3.81%，但域外迅速拉开，在逻辑访问隐藏集达 30.99%，在 ASVspoof 5 达 27.96%，约为对应等错误率的 2 倍以上。随局部约束增强，平均半总错误率从原始 P 的 18.66% 降至重排 E 的 10.33%，重排 E 在深度伪造隐藏集为 9.04% 对 8.95%，自然阈值在域移下仍可用。域内半总错误率随等错误率上升，合成静音移入排除集使 3 种协议的平均半总错误率一致下降。对照模型按余弦相似度打分，本身不提供这类概率阈值。

### 帧分数是否稀疏并落在伪造区内

#### 激活帧的稀疏性

本节把帧概率大于 0.5 定义为激活帧。在噪声或门下，单帧激活即足以使整句判为伪造。可读的要求是检出伪造的激活帧少而集中，真人语音基本没有激活帧。下图为单次训练在 2019 评测集上的分布，阅读时先看真人与检出伪造两组箱体的高度差异。

[![原论文 Fig. 3：Percentage of active frames (a_t>0.5) per utterance on ASV19 eval, for utterances detected at the…](https://arxiv.org/html/2612.07309v1/fig_active_frames.svg)](https://arxiv.org/html/2612.07309v1/fig_active_frames.svg)

*论文图 3：评测集上每条 utterance 激活帧占比分布：真人几乎为零，检出伪造的激活比例随局部约束下降（原论文 Fig. 3）。*

像素横轴从原始 P 到重排 E 共 6 组，每组左侧浅色为真人，右侧深色为检出伪造，纵轴为每条激活帧百分比。箱体为四分位，须线延伸至 1.5 倍四分位距。真人箱体几乎贴零，上方数字为含激活帧的真人比例，均不足 0.4%。伪造箱体从原始的较高位置逐步下移，拼接与重排明显更矮，说明局部约束把证据压缩到更少帧上。

下面两条伪造与一条真人的曲线进一步展示这种变窄是否改变了位置，阅读时对照灰色波形与 3 条分数曲线的峰谷对应关系。

[![原论文 Fig. 4：Frame scores a_t of the original E, splicing E, and shuffle E models (one training run) for two…](https://arxiv.org/html/2612.07309v1/fig_examples_paper.svg)](https://arxiv.org/html/2612.07309v1/fig_examples_paper.svg)

*论文图 4：两条伪造与一条真人语音的帧分数曲线：局部约束使证据更集中而不改变大致位置（原论文 Fig. 4）。*

像素上两行为攻击 A13 与 A18 的伪造语音，下行为真人语音，横轴为秒。3 条曲线对应原始 E，拼接 E 与重排 E。原始曲线标记出较长的连续高分区，拼接与重排收缩为更短的孤立尖峰，但尖峰大致位置在 3 种配置间重合，真人行 3 条曲线几乎全程为零。这种跨配置与跨种子的稳定性与事后归因经常不一致形成对照，局部约束起的是锐化而非搬移作用。

| Database | original E | splicing E | shuffle E |
| --- | --- | --- | --- |
| ASV19 eval | 11.4 ± 0.6 | 5.8 ± 0.6 | 4.8 ± 0.3 |
| ASV21 LA eval | 18.2 ± 0.8 | 8.6 ± 0.7 | 6.9 ± 0.5 |
| ASV21 LA hidden | 24.8 ± 1.1 | 12.2 ± 0.8 | 7.9 ± 0.5 |
| ASV21 DF eval | 17.4 ± 0.5 | 8.0 ± 0.7 | 6.0 ± 0.3 |
| ASV21 DF hidden | 18.2 ± 0.7 | 9.3 ± 0.7 | 6.4 ± 0.3 |
| ASV5 eval | 28.0 ± 0.4 | 7.2 ± 1.1 | 3.4 ± 0.3 |
| ASV19 eval | 0.27 ± 0.11 | 0.09 ± 0.03 | 0.10 ± 0.02 |
| ASV21 LA eval | 18.0 ± 0.7 | 8.9 ± 0.4 | 8.0 ± 1.8 |
| ASV21 LA hidden | 50.8 ± 5.0 | 27.1 ± 0.5 | 13.5 ± 2.6 |
| ASV21 DF eval | 8.8 ± 1.5 | 2.8 ± 1.1 | 3.2 ± 0.6 |
| ASV21 DF hidden | 30.7 ± 7.6 | 8.7 ± 0.9 | 5.3 ± 1.3 |
| ASV5 eval | 48.6 ± 1.6 | 25.7 ± 1.5 | 23.8 ± 2.1 |

精简表上半为检出伪造每条激活帧中位百分比，下半为含激活帧的真人比例。在 2019 评测集上从原始 E 的 11.4% 降至重排 E 的 4.8%，在 ASVspoof 5 上从 28.0% 降至 3.4%，重排 E 在全部库上为 3.4% 至 7.9%。真人域内至多 0.27%，域外原始在逻辑访问隐藏集达 50.8%，重排降至 13.5%，在深度伪造隐藏集从 30.7% 降至 5.3%，但在 ASVspoof 5 仍有 23.8%。由于单帧激活即判伪造，这些虚假激活直接解释了原始协议域外半总错误率偏高的原因。

#### 证据是否在伪造区及泄漏范围

下表使用 14,299 条的 PartialSpoof 已验证子集，覆盖 48 位说话人与全部 13 种评测攻击。每段至少 100 ms 且能在 2019 评测集中找到完全相同的拷贝，只含静音的伪造区被剔除。真人段可在部分伪造句内与原始录音内分别打分，后者无伪造上下文，可作为泄漏的参照，该参照覆盖 65% 的真人段与 82% 的真人帧。

| Model | Detected (%) | Active frames in spoofed regions (𝒫) (%) | Bonafide regions Segments as spoof (%) PS | Bonafide regions Segments as spoof (%) Src. | Bonafide regions Active frames/10k, &lt;100 ms PS | Bonafide regions Active frames/10k, <100 ms Src. | Bonafide regions Active frames/10k, &gt;500 ms PS | Bonafide regions Active frames/10k, >500 ms Src. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| original P | 89.4 ± 0.8 | 90.1 ± 0.4 | 3.03 ± 0.31 | 0.08 ± 0.03 | 40.8 ± 5.8 | 0.2 ± 0.1 | 2.6 ± 0.1 | 0.5 ± 0.1 |
| original E | 86.6 ± 1.2 | 90.5 ± 1.6 | 4.29 ± 1.03 | 0.08 ± 0.02 | 58.0 ± 18.0 | 0.3 ± 0.5 | 3.4 ± 0.2 | 0.5 ± 0.2 |
| splicing P | 79.0 ± 2.0 | 96.9 ± 0.6 | 0.97 ± 0.38 | 0.07 ± 0.03 | 9.8 ± 4.1 | 0.2 ± 0.3 | 0.5 ± 0.6 | 0.0 ± 0.0 |
| splicing E | 76.7 ± 1.5 | 96.8 ± 0.2 | 0.92 ± 0.06 | 0.06 ± 0.02 | 8.5 ± 0.3 | 0.2 ± 0.2 | 0.1 ± 0.1 | 0.0 ± 0.0 |
| shuffle P | 81.5 ± 0.3 | 97.7 ± 0.3 | 0.46 ± 0.04 | 0.08 ± 0.03 | 3.5 ± 0.3 | 0.1 ± 0.1 | 0.2 ± 0.1 | 0.3 ± 0.0 |
| shuffle E | 76.3 ± 1.6 | 97.9 ± 0.5 | 0.63 ± 0.17 | 0.03 ± 0.01 | 5.0 ± 1.4 | 0.1 ± 0.2 | 0.3 ± 0.0 | 0.1 ± 0.1 |

检出率上原始为 86.6% 至 89.4%，拼接与重排为 76.3% 至 81.5%，除域内代价外，证据更稀疏也使短伪造区更易漏检。激活帧落在伪造区的比例远高于随机的约 53.2%，原始约 90.1% 至 90.5%，拼接与重排达 96.8% 至 97.9%。真人段在原始录音内判伪至多 0.08%，在部分伪造句内原始为 3.03% 至 4.29%，重排降至 0.46% 至 0.63%。距伪造区 100 ms 内每 10,000 帧激活数从原始的 40.8 至 58.0 降至重排的 3.5 至 5.0，500 ms 外原始仍为参照的 5 至 7 倍，而拼接与重排已与参照相当，说明泄漏被限制在紧邻区域。

### 假设边界，复现前提与选型代价

#### 3 个假设在实践中的偏离

标准多示例假设要求痕迹专属于合成或转换，真人录音中的其他声学异常若未出现在真人训练数据中，可能被误作证据。在伪造侧，该假设把部分伪造与完全伪造同等看待，只要包中存在一帧可检测证据即判为伪造。局部性假设主动丢弃了整句层面才可见的线索，这是可解释性的必要代价，也是域内性能小幅下降的来源之一。独立性假设对远距离弱相关帧近似成立，但对同音素内相邻帧并不成立，同一份证据会被重复计数。

结构上逐帧头之后确无跨帧混合，但前端自注意力横跨整句，因此局部性只能近似成立，训练数据才是施加动机的主体。损失只经总证据 \(H(\mathcal{T})\) 依赖帧概率，真人帧受无界惩罚推向零，伪造区收益在证据充足后饱和，更新集中于已可疑的帧。这种不对称使模型只激活与真人语音明显不同的帧，检出语音由少数清晰活跃帧解释，而非由大量小分数累加得到，也与后文稀疏性观察一致。

#### 未验证条件与复现核对

结果成立依赖统一的静音裁剪，语音活动检测加 50 ms 裕量，RawBoost 增强方式，以及三次训练取平均的统计口径。构造语音固定为 8 s 至 12 s 的同一说话人拼接，拼接处做短时交叉淡化，含伪造的拼接点两侧留出排除裕量，真人拼接点仍视为干净。长片段多取自整句或停顿间切块，短片段取 100 ms 至 400 ms 并在正负 40 ms 内移至能量最低点，合成静音按保留或排除两种方式处理，小批量配比随协议而变。

评测只有仪器分数与错误率，没有人工听测，帧标记的听感对应关系未经验证。代码，权重与数据在本次核查中没有可用资源，复现需重写上述构造与验证流程，并区分开发集整集验证与固定 200 个小批量验证。已验证子集含 14,299 条语音，48 名说话人，覆盖 13 种评测攻击，只保留至少 100 ms 且可精确回溯的片段，伪造区随机命中期望约为 53.2%。距离按距最近伪造区不足 100 ms 与超过 500 ms 划分，隐藏子集与该子集的划分细节均需严格对齐，否则跨域结论不可比。

#### 选型建议

若目标是在域内追求最低等错误率且不需要解释位置，保留整句后端的对照结构仍有优势，其平均等错误率为 8.72%，域内评测约为 2.97%。若需要向分析人员指出依据位置并在域外使用固定阈值，具有最强局部约束且排除合成静音的配置更合适。它的平均等错误率约为 9.20%，在 ASV21 LA 与 DF 隐藏子集上分别约为 12.31% 与 8.95%，优于对照结构的 14.08% 与 12.12%，平均半总错误率由 18.66% 降至 10.33%，自然阈值在域外仍接近最优。

其帧分数更稀疏，检出伪造语音中活跃帧中位数占比在各库为 3.4% 至 7.9%，不足原始协议的一半。伪造区命中比例由约 90% 升至 96.8% 至 97.9%，远处真人帧行为已接近原始录音，含伪造上下文的影响基本被限制在邻近区域。代价是域内检出率下降，对短伪造区更敏感，部分伪造语音可能因没有活跃帧而漏检，且在部分域外库上真人虚警仍不可忽略。后续可在保持逐帧独立的前提下增强帧打分器，扩充真人训练多样性，并把帧分数与音素或攻击线索对照，以分析每类攻击的证据来源。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：冻结 300M 参数 XLS-R 前端每 20 ms 输出一帧，每秒约 50 帧，24 层变换器输出经逐层归一化后加权求和得到 1024 维帧表示，帧级打分头为两层各 256 单元全连接加整流线性单元与随机失活再经单输出单元与对数几率函数得到帧概率，整句判定为无参数或门聚合，构造训练语音长 8 秒至 12 秒，拼接连接处做短交叉淡化并设正负 20 ms 排除裕量，短块重排设正负 10 ms 排除裕量，首尾静音裁剪后仅保留语音活动检测区加 50 ms 裕量，原文未披露输入采样率通道数前瞻延迟与 RTF
- **训练与评测数据**：训练使用 ASVspoof 2019 逻辑访问训练集并以其开发集做验证，评测覆盖 ASVspoof 2019 评测集与 ASVspoof 2021 逻辑访问和深度伪造评测集及去除内部停顿的隐藏子集还有 ASVspoof 5 评测集，另用 14,299 条共 48 位说话人覆盖 13 种评测攻击的 PartialSpoof 已验证子集做证据位置分析，该子集只保留至少 100 ms 且可在源录音中找到精确拷贝的片段并剔除伪造区仅含静音的语音，训练与评测均裁掉首尾静音仅保留语音活动检测区加 50 ms 裕量，拼接与重排均在同一说话人内拼接真伪录音，长块取自完整语音或自然停顿间片段按 10 分位至 90 分位长 0.7 秒至 2.8 秒，短块初长 100 ms 至 400 ms 且切点移至正负 40 ms 内能量最低点，真真连接归入已知干净集合，真伪与伪伪连接周围设排除裕量，真伪拼接另配纯真拼接与纯伪拼接及未改动单条语音
- **算力与训练耗时**：全部训练与评测在单块 NVIDIA RTX A5000 24 GB GPU 上完成，原文未披露 CPU 型号内存配置与训练总耗时，原始协议以完整一遍训练集为一轮，拼接与重排协议以 600 个构造小批量为一轮以接近原始协议更新次数，拼接与重排模型在开发集上以固定 200 个按拼接配方构造的小批量做验证，原始协议与对照模型在裁剪后的完整开发集上做验证，原文未披露多卡并行与功耗
- **核心超参数与配置**：采用 Adam 优化器，初始学习率为 3 × 10-4，权重衰减为 10-4，小批量为 32 条，验证等错误率连续 4 轮不改善则学习率减半，耐心为 10 轮提前停止，上限为 200 轮且实际未达到，保留验证等错误率最低轮次存档，输出权重按均值为 0 方差为 0.012 的正态分布初始化，偏置按典型长度 500 帧使整句伪造概率约 0.5 设置，前端层权重经归一化指数函数学习，训练数据经 RawBoost 增强并在拼接与重排协议中于单条构造语音完成后施加，包含线性和非线性卷积噪声与脉冲式信号相关加性噪声，小批量配比按原始拼接重排三种配方执行，合成静音按保留在伪造包或移入排除集合两种方式处理
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与解码显存占用，可训练参数量为 SSL-MIL 328k，对照模型 SSL-ASP 428k，差异来自 67k 注意力汇合与 33k 嵌入向量与中心向量，冻结的 300M 参数前端不计入可训练量，解码为逐帧前向经两层全连接与单输出单元得到对数几率再经对数几率函数与无参数或门得到整句伪造概率，无自回归采样步数，帧分辨率为每 20 ms 一帧，8 秒至 12 秒构造语音对应约 400 帧至 600 帧
- **开源产物与协议状态**：原文未给出经本次核查可达的代码权重与数据下载链接，未发现可绑定的作者资源，不可写为已公开或可直接运行，复现需按原文重写冻结前端加权求和与逐帧打分结构以及同一说话人内拼接与短块重排构造流程与排除裕量标注与 RawBoost 增强与验证与提前停止流程，所用评测集均为公开挑战数据但本次未验证其下载可达性
- **附录与补充材料要点**：原文未披露独立附录证明补充消融许可限制或失效案例清单，相关讨论分散在正文假设评述与结果分析中，包括真实语音中非合成不规则可能被误作证据的风险，仅在整句层面可见的线索会被局部打分舍弃的代价，相邻帧重复计入同一证据的近似误差，拼接伪影与合成静音不宜作为合成证据的处理，以及跨域真语音误激活增多与远离伪造区真帧表现接近源录音而近邻泄漏集中在 100 ms 内的结论与未来加强结构局部性与扩充真语音数据的方向

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07309v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：基于显式假设A1-A3推导出或噪声聚合与统一似然损失，使帧分数与句分数均为可解释概率且判决可回溯到具体帧。

- 核心优势：在去除内部静音的隐藏集上shuffle E以12.31%和8.95%超越基线14.08%和12.12%，自然阈值平均HTER降至10.33%。

- 核心优势：在训练未见的14299条verified PartialSpoof上激活帧落入伪造区达97.9%，远处真实帧误激活已与源录音相当。

- 主要短板：论文自认A1-A3均不精确成立，冻结前端自注意力仍混合全句信息且强相关邻帧会重复计数同一证据。

- 主要短板：EER与HTER仅报告三种子均值与标准差而无显著性检验，且未与时间类激活图等可解释基线同条件对比。

- 主要短板：位置性增强后部分伪造检出率从89.4%降至76.3%，ASV5真实句虚假激活仍达23.8%且短伪造区更易漏检。

---

[← 返回 2026-12-07 音频研究日报](/audio-research-portal/posts/2026-12-07/)
