---
title: "Utility-Aware Adaptive Expert Routing for Multimodal Sentiment Analysis"
date: 2026-12-16
draft: false
tags: [多模态情感极性分析, 混合专家模型, 不确定性估计与校准]
categories: [论文速递]
description: "多模态情感分析把自信误当有用，UAER 以折外相对效用学习偏好再保序校准，在三套数据上取得最优平均绝对误差，代价是数十次专家拟合与验证集校准依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20910"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自信不等于有用：效用感知路由拆开不确定性与融合权重"
paper_digest_original_title: "Utility-Aware Adaptive Expert Routing for Multimodal Sentiment Analysis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20910v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20910v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20910v1.pdf"
paper_digest_version_manifest_sha256: "cf4bdae31864b30738c14874b4a2427f0414627080c34148277efda391222ac8"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "多模态情感分析把自信误当有用，UAER 以折外相对效用学习偏好再保序校准，在三套数据上取得最优平均绝对误差，代价是数十次专家拟合与验证集校准依赖。"
paper_digest_reader_sections: [{"heading":"文本主导下的三量混淆与样本级贡献问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"效用感知自适应专家路由的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"模态分组概率专家与两类不确定性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相对效用监督与偏好到融合的校准","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议、路由可视化与任务损失对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"幅度感知目标与三量分离的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署缺口与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Computer Science, Sichuan University, Chengdu 610065, China"],"name":"Haiyang He"},{"affiliations":["College of Computer Science, Sichuan University, Chengdu 610065, China"],"name":"Jianwei Zhang"},{"affiliations":["College of Computer Science, Sichuan University, Chengdu 610065, China"],"name":"Junfeng Wang"},{"affiliations":["College of Computer Science, Sichuan University, Chengdu 610065, China"],"name":"Wenchao Du"}]
paper_digest_abstract_sha256: "64f214125d7b1d32f1ff16dc9ed6b1039d3f9bc53c6fd81a2b4180f941fb7e42"
paper_digest_sidecars: {"citation.bib":{"sha256":"1981413407b7f88cedaf35ccbf0844daf95ead17ae348b17b760e89e6968fbc9","url":"/audio-research-portal/client/papers/2026-12-16/2612-20910/citation.bib"},"citation.json":{"sha256":"18a0068e7c21aa7440df5c344bac37192eaf0c88477c38a6cb4e5b361be34aec","url":"/audio-research-portal/client/papers/2026-12-16/2612-20910/citation.json"},"citation.ris":{"sha256":"9e76354a2b432fc9217bca4e4540259952712535e6501c34a43f94aeb97fe72e","url":"/audio-research-portal/client/papers/2026-12-16/2612-20910/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c84af8586c0b4f48f3c43841d5507b79fa325f6502dfaaec1ccf779118872d57","url":"/audio-research-portal/client/papers/2026-12-16/2612-20910/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2b3304290fa91cbca29e3b939c06ba077e44fe461fe2903e74c85b1d8f05f8b2"
paper_digest_api_reader_plan_sha256: "36c56852bd4d845db49713c0987e322b0f94f9108405a166dfa77a1f7c7b69fe"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7e56689cbe4ee67c81ab2130a4c755d56c6e97fb311ad6fed3dfb0a5bb5918b2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7920ca22cb2f6a8c80249dd257330028c8fc4d9835c327e83a255d7e081c9a9e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6fa468ef684020446a92a32f5100f5d58a66932a1b7c2f0d181d561dff56aaa2"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a0a86545db521e172150c8501c9c182c24efb221f620a417b59687c10ce61d21"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 自信不等于有用：效用感知路由拆开不确定性与融合权重

> 英文题目：*[Utility-Aware Adaptive Expert Routing for Multimodal Sentiment Analysis](https://arxiv.org/abs/2612.20910v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 7.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Haiyang He：College of Computer Science, Sichuan University, Chengdu 610065, China
- Jianwei Zhang：College of Computer Science, Sichuan University, Chengdu 610065, China
- Junfeng Wang：College of Computer Science, Sichuan University, Chengdu 610065, China
- Wenchao Du：College of Computer Science, Sichuan University, Chengdu 610065, China

## 📌 核心摘要

**问题与瓶颈：** 多模态情感分析（Multimodal Sentiment Analysis, MSA）以文本 xt、音频 xa 与视觉 xv 为输入，预测连续情感强度 y，CMU-MOSI 与 CMU-MOSEI 标注范围为 -3 到 3，CH-SIMS 为 -1 到 1。现有自适应路线用单样本模态可靠性或预测不确定性直接指导融合，把预测不确定性（predictive uncertainty）、相对效用（relative utility）与融合权重（fusion weight）混为一谈。根本失效在于不确定性只刻画单个专家预测分布的离散程度，不度量相对真值的任务误差，自信的文本专家（Text-Expert）可能分布狭窄却偏置，而欠自信的非言语专家（Nonverbal-Expert）反而更接近目标，仅凭不确定性的路由因此系统性偏向文本并浪费可恢复的互补线索。

**核心思路与方法架构：** 与最接近的不确定性路由基线相比，效用感知自适应专家路由（Utility-aware Adaptive Expert Routing, UAER）保留概率专家与不确定性作辅助证据，把路由监督改为样本外相对效用并以保序单调映射校准为回归权重。对一条样本，文本经微调 BERT 取池化表示后分两头输出均值与对数方差，非言语侧把声学与视觉序列投影拼接后经两层预归一化 Transformer 建模时序并池化后输出同式高斯，形式为 \(N(\mu, \sigma^{2})\)，以 Huber 损失加高斯负对数似然联合训练，每组 5 个随机种子构成深度集成，给出集成均值、偶然不确定性（aleatoric uncertainty）均值方差与种子间分歧的认知不确定性（epistemic uncertainty）方差。效用感知路由器（Utility-Aware Router, UAR）把两专家预测、不确定性、绝对分歧与极性冲突指示拼接并按样本外统计标准化，送入两层含层归一化、GELU 与丢弃的感知器输出非言语偏好分 p，再经偏好到融合校准（Preference-to-Fusion Calibration, PFC）按 \(w = sigmoid(a \cdot logit(p)+b)\) 且 \(a > 0\) 单调保序映射为融合权重并乘输出尺度 s 得到最终预测，a、b、s 仅在验证集拟合，推理对完整训练的 10 个专家与 5 个路由器平均，是否流式或实时未说明，从而把谁更确定、谁更准与用多大力度三者解耦。原文披露文本维度为 768，声学为 74 或 25，视觉为 35 或 177，非言语 Transformer 隐层为 256，路由器隐层为 64，输入为已提取特征，原始波形采样细节未涉及。

**关键实验与核心代价：** 在官方划分与已有特征上，CH-SIMS 的平均绝对误差（Mean Absolute Error, MAE ↓）由 DecAlign 的 0.4030 降为 UAER 的 0.3503。在同一划分上，UAER 的皮尔逊相关（Pearson correlation, Corr ↑）0.7308 高于 DecAlign 的 0.6570。在 CMU-MOSEI 上，UAER 的 MAE 0.5079 低于 DashFusion 的 0.5240。在同一划分上，UAER 的 Corr 0.7943 高于 DashFusion 的 0.7840。在 CMU-MOSI 上，UAER 的 MAE 0.6817 低于 TSD 的 0.6910。主导消融显示，打乱样本级相对效用对应后 CH-SIMS 的 MAE 由 0.3503 升为 0.3643。移除整个校准分支后 CH-SIMS 的 MAE 升为 0.3634。代价是推理需 10 个专家与 5 个路由器，CH-SIMS 合计 521,313,085 个参数，CMU-MOSEI 合计 557,386,045 个参数，论文未披露延迟、吞吐或实时因子。斜杠前后分别为含零与去零口径时，CMU-MOSI 去零二分类精度由 TSD 的 86.50 降为 UAER 的 84.60，表明回归最优不自动带来分类最优。

**适用边界与深读导览：** 结论成立依赖文本主导而非言语为辅的模态结构、官方特征与离线回归设定，在声学视觉质量较高的 CH-SIMS 增益更大，未覆盖强噪声、缺失模态、跨语言迁移与端侧实时部署，论文提供代码仓库但未给出可核对的人工听测或部署实测。值得深读的线索是同一批测试样本上不确定性排序、已实现效用差与校准后权重的秩相关如何从混杂走向分离，这直接决定路由是真正学到谁更准还是停留于谁更确定。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/And-Ocean/UAER> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本主导下的三量混淆与样本级贡献问题

多模态情感分析要从语言、声音与画面共同推断情感极性与强度。本文把任务写成回归，给定文本 \(x_{t}\) 、音频 \(x_{a}\) 、视觉 \(x_{v}\) 与连续标签 \(y\) ，学习预测器 \(f\) 使 \(\hat{y} = f(x_{t}, x_{a}, x_{v})\) 接近 \(y\) 。CMU-MOSI 与 CMU-MOSEI 用 −3 到 3 的强度标注，CH-SIMS 用 −1 到 1 的中文标注。大量先验发现文本最直接，非言语线索互补但异质且常含冲突。

主流路线先学联合表征再融合，从高阶张量融合到跨模态注意力，再到以预训练语言模型为中心的结构。近期自适应路线用质量或不确定性调制融合或混合专家路由，能应对噪声与缺失，却把预测不确定性、相对效用与融合权重混为一谈。前者刻画单个专家对其预测分布的离散程度，中者比较 2 位专家谁的任务损失更低，后者控制组合强度，三者分工不同。

为看清自信与有用为何不同，先看一个具体样本的文本分布、非言语分布与真值位置，再对照下排三个量的符号差异。这个例子把窄而偏的文本峰与宽而准的非言语峰并置，直观呈现不确定性、效用与权重的分工，为后文拆开建模提供动机。注意上排数轴位置与下排不等号含义，不要把宽度直接当作权重。

![原论文 Figure 1：Uncertainty vs. Relative Utility.](/audio-research-portal/images/papers/2612.20910/figure-1-9f8eb8221f1c9e9c.png)

*论文图 1：自信但错误与准确但欠确定的两专家分布及三量不等关系示意（原论文 Figure 1）。*

上排左侧文本专家分布又窄又高，中心在 −1.0085 ，配文只看字面偏消极，被标为自信但错误。右侧非言语专家分布更宽更矮，中心在 0.8092 ，结合人脸序列与波形，真值 \(y = 0.80\) 就落在附近，被标为准确但欠确定。下排左框对比 \(\sigma_{t}\) 与 \(\sigma_{n}\) 的宽度，中框对比 \(|\hat{y}_{t} - y|\) 与 \(|\hat{y}_{n} - y|\) 到真值的距离，右框给出路由器输出的 \(w_{t}\) 与 \(w_{n}\) ，框间用不等于号隔开，说明三者不可互换。

### 效用感知自适应专家路由的总体流程

效用感知自适应专家路由把三量拆开建模，对应三个部件。模态分组概率专家输出情感预测与两类不确定性，只作路由的辅助输入。效用感知路由器以交叉拟合的相对效用为监督，学习非言语专家的偏好分 \(p\) 。偏好到融合校准在验证集上把 \(p\) 单调映射为融合权重 \(w\) 与整体尺度 \(s\) ，保持排序不变而适配回归幅度。

下面总览四个色块如何衔接，从左下概率专家经右上交叉拟合到下方路由与校准，跟踪预测与不确定性的去向。重点看折外预测如何汇总为相对效用，以及偏好分如何经验证集映射为可操作的权重与尺度，理清训练与推理的数据流向。图中箭头表示预测、监督与校准 3 条线的方向，不要混淆。

![原论文 Figure 2：The overview of UAER. Probabilistic text and nonverbal experts produce predictions and uncertainty…](/audio-research-portal/images/papers/2612.20910/figure-2-d0757f9186627cea.png)

*论文图 2：概率专家、折外交叉拟合、效用路由与融合校准的四块衔接流程（原论文 Figure 2）。*

左下灰色块为概率专家，文本一路经 BERT 与负对数似然输出 \(\mu_{t}\) 与 \(\sigma_{t}\) ，非言语一路把视觉与音频经 Transformer 与负对数似然输出 \(\mu_{n}\) 与 \(\sigma_{n}\) ，底部注明多种子深度集成。右上绿色块为折外交叉拟合，折 1 到折 3 加留出折经重训练与预测得到 \(\mu_{t,i}\) 、 \(\mu_{n,j}\) 与 \(y\) 的误差对比，再汇总为相对效用 \(r_{n}\) 。下方黄色块为路由器，把预测、不确定性与分歧经多层感知机得到偏好 \(p\) ，虚线表示以二元交叉熵为监督。右下紫色块在验证集上校准得到融合的 \(s\) 与 \(w\) ，最终输出 \(\hat{y} = s[(1 - w)\bar{\mu}_{t} + w\bar{\mu}_{n}]\) 。

相对最近的联合表征基线，保留的是文本与非言语分开建模，替换的是把不确定性直接当权重的做法，改为效用监督加保序校准。信号规格仅披露特征维度，未披露采样率、帧长、步长与码率。推理时冻结全部专家，只用其输出与派生特征驱动路由器，五个路由器分别校准后平均预测，全程无梯度更新。

### 模态分组概率专家与两类不确定性

结构异质与样本级可靠性是分组的直接动机。文本专家以输入 \(x_{t}\) 为条件，非言语专家以 \(x_{n} = (x_{a}, x_{v})\) 为条件，记组别 \(g \in \{t, n\}\) 与种子 \(s\) ，每位专家预测异方差高斯分布，均值为点预测 \(\hat{y}_{g,s} = \mu_{g,s}\) ，对数方差限制在 \([\rho_{min}, \rho_{max}]\) 内以保持条件良好。文本一路微调 BERT 池化表征非言语一路先投影再拼接并用两层预归一化 Transformer 建模时序池化后接同样的均值与方差头。偶然不确定性反映数据模糊导致的分布分散，认知不确定性反映多种子预测分歧导致的模型不确定，二者分工不同共同为路由提供样本级可靠性线索。

#### 特征维度与张量起点

先核对三套数据集的输入特征维度这是张量流的起点与分支依据。文本音频与视觉的维度差异决定了投影层与 Transformer 的输入形状也解释了为何把音频与视觉先合并为非言语分支。只有明确每路维度才能跟踪池化拼接与注意力后的形状变化并为复现时的对齐与掩蔽提供依据。

| Dataset | Text | Audio | Vision |
| --- | --- | --- | --- |
| CMU-MOSI | 768 | 74 | 35 |
| CMU-MOSEI | 768 | 74 | 35 |
| CH-SIMS | 768 | 25 | 177 |

该表显示 CMU-MOSI 与 CMU-MOSEI 的文本为 768 维音频为 74 维视觉为 35 维，CH-SIMS 的文本为 768 维音频为 25 维视觉为 177 维。音频与视觉帧在文本标记对应区间内平均池化空区间零填充并掩蔽归一化统计只用训练样本。每位专家用 Huber 损失学均值用高斯负对数似然学方差并以 \(\lambda_{nll}\) 加权。5 种子集成的点预测为均值 \(\bar{\mu}_{g}\) 认知不确定性为种子间方差偶然不确定性为方差均值二者与预测分歧共同进入路由。

举一个贯穿的样本为例文本一路始终是 768 维向量非言语一路是音频与视觉投影拼接后的序列经隐藏 256 维 4 注意力头丢弃率 0.1 的 Transformer 再注意力池化为向量。该设计把结构差异放在专家内部消化把可靠性差异放在路由阶段使用从而避免联合表征直接融合时的冲突与干扰。原文未披露每秒帧数与采样率故无法把 1 秒换算为具体帧数只能明确分支形状汇合点在池化后以及未披露的时序密度需复现时按官方对齐沿用。

### 相对效用监督与偏好到融合的校准

路由器输入为预测不确定性与分歧的拼接 \(g(x) = [\hat{y}_{t}, \hat{y}_{n}, vale_{t}, vepi_{t}, vale_{n}, vepi_{n}, |\hat{y}_{t} - \hat{y}_{n}|, 1(sgn(\hat{y}_{t}) \neq sgn(\hat{y}_{n}))]\) ，其中前两项为点预测中间四项为两类不确定性后两项为绝对分歧与极性冲突指示。用折外训练统计标准化后送入两层多层感知机经层归一化 GELU 与丢弃输出非言语偏好 \(p\) 。以相对效用为目标的二元交叉熵最优点满足 \(p^{\star}(g) = E[r_{n} | g]\) 只表征成对偏好不作回归混合系数。

#### 效用目标的构造

为缓解样本内乐观偏差训练集分成 \(K = 5\) 个不相交折每位种子在 \(K - 1\) 折上训练并预测留出折拼接全部留出输出得到折外预测集再在全量训练集上重训最终专家供验证与测试。对文本种子 \(i\) 非言语种子 \(j\) 与容差 \(\epsilon = 1 \times 10^{-4}\) 定义决定性指示 \(d_{ij} = 1(|\ell(\hat{y}_{t,i}, y) - \ell(\hat{y}_{n,j}, y)| > \epsilon)\) 与非言语胜指示 \(z_{ij} = 1(\ell(\hat{y}_{n,j}, y) + \epsilon &lt; \ell(\hat{y}_{t,i}, y))\) 。记 \(D = \sum_{i,j} d_{ij}\) 当 \(D &gt; 0\) 时 \(r_{n} = \sum_{i,j} z_{ij} / \sum_{i,j} d_{ij}\) 当 \(D = 0\) 时该样本不参与监督等于容差时不算决定性。折外统计量只用训练折估计均值与方差避免验证与测试信息泄漏推理时仅用专家输出及其派生特征计算偏好。

#### 校准映射与参数规模

偏好分不能直接作回归权重最优权重定义为在给定 \(p\) 下最小化融合误差的 \(w^{\star}(p)\) 。校准用单调映射 \(w = sigmoid(a logit(p) + b)\) 其中 \(logit(p)\) 为对数几率约束 \(a > 0\) 以保序等于零不允许参数 \(a\) 与 \(b\) 最小化验证集平均绝对误差。最终预测为 \(\hat{y} = s[(1 - w)\hat{y}_{t} + w\hat{y}_{n}]\) ，\(s\) 调整整体幅度。映射只在验证集上拟合不改变 \(p\) 的学习目标推理时五个种子 42 到 46 的路由器分别校准后平均。单调映射保持排序不变尺度因子只调整回归幅度二者都在验证集上拟合不改变路由目标。

再看推理时实际加载的参数规模区分每个专家路由器与校准标量的数量。总量差异主要来自文本专家的编码器而路由与校准只占极小部分这决定了训练侧多次拟合的开销与推理侧冻结复用的策略是理解代价的关键。

| Inference component | CH-SIMS | CMU-MOSEI |
| --- | --- | --- |
| Text expert (each) | 102,269,186 | 109,483,778 |
| Nonverbal expert (each) | 1,988,611 | 1,988,611 |
| Five routers | 24,085 | 24,085 |
| PFC fitted scalars | 15 | 15 |
| Total, including PFC | 521,313,085 | 557,386,045 |

该表显示 CH-SIMS 推理总量为 521,313,085 ，CMU-MOSEI 为 557,386,045 。其中每个文本专家分别为 102,269,186 与 109,483,778 ，每个非言语专家均为 1,988,611 ，五个路由器共 24,085 即每个 4,817 ，校准标量共 15 即每个 3 。训练侧每套数据需 5 × 2 × 5 共 50 次折专家拟合再加 10 次全量专家与 5 次路由拟合推理用 10 个最终专家与 5 个路由器原文未披露硬件型号与整批耗时。

### 评测协议、路由可视化与任务损失对照

评测沿用官方划分 CMU-MOSI 训练集验证集与测试集分别为 1,282 、229 与 686 个片段 CMU-MOSEI 分别为 16,304 、1,865 与 4,652 个片段 CH-SIMS 为 1,368 、456 与 457 个片段。英文两套采用 bert-base-uncased 文本 COVAREP 声学与 FACET 视觉特征中文集采用 bert-base-chinese 文本 openSMILE 声学与 OpenFace 视觉特征声学与视觉帧按文本词元对齐区间做均值池化空区间补零并掩蔽归一化统计仅取自训练样本。

#### 主实验回归与分类对比

下面先看三套基准上的主实验对比重点核对回归误差与相关系数同时兼顾分类准确率的配套变化。主表覆盖交互融合表征学习与自适应融合三类设计包含文本主导与非言语补充的不同思路。评价采用平均绝对误差越低越好与皮尔逊相关越高越好的方向便于判断效用路由在中文小规模与英文大规模数据上的稳定增益与代价权衡。

| 方法 | CH-SIMS 平均绝对误差↓ | CH-SIMS 皮尔逊相关↑ |
| --- | --- | --- |
| DecAlign | 0.4030 | 0.6570 |
| UAER | 0.3503 | 0.7308 |

该表聚焦中文集两行对比 DecAlign 的误差为 0.4030 而 UAER 降至 0.3503 相关系数由 0.6570 升至 0.7308 说明在声学与视觉质量较高时效用路由更充分地利用了非言语互补。该对比只涉及中文集回归两项其余英文两套与分类口径见下文段落。

在 CMU-MOSI 与 CMU-MOSEI 上 UAER 的平均绝对误差分别为 0.6817 与 0.5079 皮尔逊相关系数分别为 0.8147 与 0.7943 两套回归指标均为同表最低误差与最高相关。相邻强方法中 TSD 在 CMU-MOSI 上为 0.6910 ，KuDA 为 0.7050 ，DashFusion 在 CMU-MOSEI 上为 0.5240 ，TSD 为 0.5250 均高于 UAER。分类侧 UAER 在 CMU-MOSEI 上同步取得 55.76 的七分类准确率与 83.53/87.11 的二分类准确率整体保持回归与分类的协同提升。

在 CH-SIMS 上 UAER 的平均绝对误差为 0.3503 皮尔逊相关系数为 0.7308 二分类准确率为 83.37 三分类准确率为 71.99 五分类准确率为 44.86 ，F1 为 83.70 。对照 DecAlign 的 0.4030 与 0.6570 误差更低而相关更高除三分类准确率外其余回归与分类指标均占优。KuDA 的 0.4080 与 0.6130 、DashFusion 的 0.4160 与 0.6010 也明显弱于 UAER 说明当声学与视觉信号质量较高时非言语相对效用能够被更充分地利用。

从方法分组看表征学习类普遍优于早期交互融合说明显式区分模态异质表征比复杂融合结构更为关键。UAER 以文本专家与非言语专家分别建模再经效用路由与偏好校准完成融合既保留语言主导的语义优势又避免联合表征掩盖样本级贡献差异。自适应融合类中 KuDA 与 MRUF 处理样本级异质非言语互补在中文集上提升幅度更大完整模态组合由单文本的 0.4194 降至 0.3503 印证路由能够利用可恢复的互补证据。

基线组织方面交互融合以 TFN 、LMF 与 MulT 为代表强调跨模态时间对齐与高阶交互。表征学习以 MISA 、MAG-BERT 、Self-MM 、ALMT 、DLF 、DEVA 、TSD 与 DecAlign 为代表强调共享与私有子空间解耦或语言中心建模。自适应融合以 KuDA 与 MRUF 为代表强调样本级主导模态选择。UAER 遵循表征区分思路以模态组概率专家分别输出预测与两类不确定性再把不确定性仅作路由辅助输入避免把置信直接当作融合权重。

指标口径方面 CMU 两套的二分类准确率与 F1 均以含零与去零两种口径成对报告七分类准确率考察细粒度强度划分回归误差与相关系数仍为首要依据。本文无人工听测只有回归与分类分数摘要报告的最强平均绝对误差为 0.6817 、0.5079 与 0.3503 。在 CMU-MOSI 分类上 UAER 略低于 TSD 的 49.00 与 86.50 口径但在两套数据的回归指标上均为最优符合不确定性相对效用与融合权重分开建模的预期。

#### 路由是否跟随真实效用

为检验路由是否跟随真实效用将样本按实现效用裕量排序对比不确定性与两种路由器的颜色分布。左列为中文集右列为英文大集经下采样对齐至相同显示数量排序方向自左至右由文本占优过渡到非言语占优。蓝色表示文本专家实现效用更高橙色表示非言语更高黑色虚线为零分界便于观察整体偏置与跟随程度。

![原论文 Figure 3：Sample-wise routing performance on CH-SIMS (left) and CMU-MOSEI (right).](/audio-research-portal/images/papers/2612.20910/figure-4-509f9d39a31c3512.png)

*论文图 4：按实现效用排序的效用、不确定性与两种路由器偏好的颜色对比（原论文 Figure 3）。*

该图左右两列分别为 CH-SIMS 与 CMU-MOSEI 右列经下采样使显示样本数与左列一致。自上而下 4 条依次为实现效用裕量 \(\Delta u\) 不确定性 EUAR 式路由器偏好与 UAER 偏好蓝色表示文本专家实现效用更高橙色表示非言语更高黑色虚线为零分界。不确定性条纹与顶部效用渐变并不对齐说明置信高低并未指向误差大小。

在 CMU-MOSEI 上 EUAR 条几乎全蓝说明仅以低不确定性为监督时会持续偏向文本难以利用非言语互补信号。UAER 条则随效用由蓝转橙与真实裕量同向变化在两侧极端样本上颜色区分更为清晰。这表明不确定性可作辅助证据但只有相对效用监督才能学到样本级偏好后续还需校准为融合权重。

路由行为的样本级可解释性也是主实验的配套收获偏好分数经单调校准保持排序不变仅调整偏移锐度与输出尺度。验证集拟合的融合权重与尺度直接作用于测试预测无需重训专家与路由。这种分工使效用判断权重形成与尺度调整各有归属回归误差下降的同时保留了对每一片段偏向哪一专家的可追溯说明。

### 幅度感知目标与三量分离的消融证据

消融围绕三部件展开。去掉预测会同时削弱回归与分类说明点预测是估计相对效用的首要证据。去掉一类不确定性在 CH-SIMS 上退化大于在 CMU-MOSEI 上去掉两类则在中文集上最弱说明不确定性有用但依赖数据特性。去掉分歧影响较小只能细化路由。固定权重均值权重与直接令 \(w = p\) 均弱于完整校准去掉尺度或整个分支进一步下滑证明映射与尺度互补。幅度目标用中位数温度归一化误差差既保留大小信息又避免个别极端样本主导路由仍用二元交叉熵拟合其余流程保持一致。

#### 三维分离的定量含义

为区分三量关系看以百分位秩为轴的三维曲面与趋势线比较融合权重更跟随哪一个量。横轴为不确定性比率的秩纵轴为实现效用的秩竖轴为融合权重的秩越大越偏向非言语曲面用全部测试样本散点为固定子集便于比较斜率。

![原论文 Figure 4：Separation of uncertainty, realized utility, and calibrated fusion weight.](/audio-research-portal/images/papers/2612.20910/figure-3-23c2e06006e5ec30.png)

*论文图 3：不确定性秩、实现效用秩与融合权重秩的三维曲面与趋势对比（原论文 Figure 4）。*

该图含 (a) CH-SIMS 与 (b) CMU-MOSEI 两个子图横轴为 \(r(U)\) 纵轴为 \(r(\Delta u)\) 竖轴为 \(r(w)\) 数值越大越偏向非言语其中 \(U\) 为总不确定性对数比 \(\Delta u = |\hat{y}_{t} - y| - |\hat{y}_{n} - y|\) 。图例中粉色为 \(U-w\) 绿色为 \(\Delta u-w\) 灰色为 \(U-\Delta u\) 蓝色曲面与趋势用全部测试样本散点为固定的 100 样本子集。两个子图中绿色随实现效用上升更陡粉色较平灰色贴近底部说明融合权重与实现效用的关系为正但非线性不确定性只作路由线索校准后才成为可操作的权重。

#### 幅度感知目标的细微差异

最后看幅度感知目标与效用分数目标的直接对比判断软胜率是否足够。幅度目标把平均误差差经中位数温度映射为软目标其余流程固定差值虽小但方向在两套数据上并不一致需结合区间判断稳定性避免夸大单一数值。

| Dataset | UAER | Magnitude | ∆MAE |
| --- | --- | --- | --- |
| CH-SIMS | 0.3503 | 0.3484 | −0.0019 |
| CMU-MOSEI | 0.5079 | 0.5088 | 0.0009 |

该表报告 UAER 与幅度目标的 MAE 平均绝对误差。按原文算一步 CH-SIMS 上幅度为 0.3484 ，UAER 为 0.3503 相减得 0.3484 − 0.3503 = −0.0019 与表中 −0.0019 一致幅度略低但配对自助区间跨零。CMU-MOSEI 上 UAER 为 0.5079 幅度为 0.5088 差为 0.0009 区间位于零上。幅度目标用 \(\sigma(d / \tau)\) 其中 \(d\) 为种子平均文本误差减非言语误差 \(\tau\) 取折外训练 \(|d|\) 中位数在 CH-SIMS 为 0.230212 在 CMU-MOSEI 为 0.294057 其余流程固定优势并不稳定一致。

### 假设边界、部署缺口与复现前提

方法建立在文本主导假设上，把音频与视觉先合并为非言语专家，能减少跨模态冲突，但也会掩盖音频与视觉各自的互补。若某数据集非言语本身不含可恢复的情感线索，路由只能在已有证据内选择，无法创造互补。高斯异方差加深度集成能分解偶然与认知不确定性，却未覆盖全部标注噪声与域偏移，折外监督缓解了样本内乐观，但折专家与最终专家仍有偏移，测试分布更接近折外而非全量特征。

未验证的条件包括流式与部署开销，原文未披露采样率、帧长、步长、码率、前瞻延迟、 RTF（实时系数）、 TTFA（首次响应延迟）与显存占用，补充材料只给参数量与拟合次数。评测为离线回归与分类，无人工听测，CH-SIMS 上增益更大恰因声画质量更高，不可外推到噪声更大的采集。缺失对照包括直接任务损失的幅度细节与折划分变化下的端到端重训方差，自助区间只刻画固定预测集差异。

复现前提分三件事说清。代码已公开，作者资源当前可用，说明文档完整性为部分，覆盖安装与微调。权重是否提供下载与系统能否直接运行在所给材料中未明确，需按仓库说明核对。超参与数据划分须沿用官方，文本学习率为 \(2 \times 10^{-5}\) ，非言语为 \(1 \times 10^{-4}\) ，路由为 \(1 \times 10^{-3}\) ，折数 \(K = 5\) ，种子数 \(S_{g} = 5\) ，容差 \(\epsilon = 1 \times 10^{-4}\) ，路由器隐藏 64 维两层，耐心与批量按数据集设置。

无可听示例可对照，复现时建议先跑文本单模态、音频单模态、视觉单模态与文本加音频等组合，再看三模态完整路由。重点核对 \(a > 0\) 的保序、 \(p \ge 0.5\) 时判非言语胜而等于 0.5 归入非言语、 \(D = 0\) 时排除监督三处阈值动作，以及 Acc-2 双值含零与去零口径，避免把某类错误占比误读为占全部词数的比例。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数、前瞻延迟与 RTF ，仅披露文本 768 维、音频 74 或 25 维、视觉 35 或 177 维及区间平均池化与零填充掩蔽对齐方式
- **训练与评测数据**：CMU-MOSI 为 1,282、229、686 ，CMU-MOSEI 为 16,304、1,865、4,652 ，CH-SIMS 为 1,368、456、457 ，前两套英文强度为 −3 到 3 ，后一套中文为 −1 到 1 ，文本用 BERT ，音频用 COVAREP 或 openSMILE ，视觉用 FACET 或 OpenFace ，划分与维度同基线对齐
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量及整批耗时与单条时延，仅披露每套数据需 50 次折专家拟合加 10 次全量专家与 5 次路由拟合，推理用 10 个最终专家与 5 个路由器
- **核心超参数与配置**：文本学习率为 \(2 \times 10^{-5}\) ，非言语为 \(1 \times 10^{-4}\) ，路由为 \(1 \times 10^{-3}\) ，优化器为 AdamW ，线性调度热身比为 0.06 ，梯度裁剪为 1.0 ，路由隐藏 64 维 2 层，折数 \(K = 5\) ，种子数 \(S_{g} = 5\) ，容差 \(\epsilon = 1 \times 10^{-4}\) ，决定性要求 \(|差| &gt; \epsilon\) ，等于时不算，映射要求 \(a &gt; 0\) ，等于零不允许，选择要求 \(p \ge 0.5\) ，等于时判非言语
- **推理速度与部署开销**：CH-SIMS 推理总量为 521,313,085 ，CMU-MOSEI 总量为 557,386,045 ，每个文本专家为 102,269,186 或 109,483,778 ，每个非言语专家为 1,988,611 ，五个路由器为 24,085 ，校准标量为 15 ，原文未披露 RTF 、延迟与显存
- **开源产物与协议状态**：作者资源当前可用，地址为 <https://github.com/And-Ocean/UAER> ，说明文档完整性为部分，覆盖安装与微调，权重下载与能否直接运行在所给材料中未明确，需按仓库说明核对
- **附录与补充材料要点**：所给材料可见补充材料，含数据集划分与特征维度、模态分组概率专家与路由器训练配置、参数量与拟合次数、路由排序指标与折外偏移诊断、校准参数与模态组合完整结果

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20910v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在三数据集回归主指标 MAE 与 Corr 上同时领先已报告最强基线，CH-SIMS 的 MAE 由 DecAlign 的 0.4030 降至 0.3503 且 Corr 由 0.6570 升至 0.7308。

- 核心优势：直接消融支撑相对效用监督与保序校准必要性，打乱样本对应后 CH-SIMS 的 MAE 由 0.3503 升至 0.3643 且移除校准分支后升至 0.3634。

- 主要短板：回归最优与分类最优分离，CMU-MOSI 去零 Acc-2 由 TSD 的 86.50 降至 UAER 的 84.60 且 CH-SIMS 的 Acc-3 由 DecAlign 的 88.24 降至 71.99。

- 主要短板：推理需平均 10 个专家与 5 个路由器合计超 5.2 亿参数却未披露延迟吞吐或实时因子，部署可行性未经验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
