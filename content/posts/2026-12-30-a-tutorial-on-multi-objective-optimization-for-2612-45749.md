---
title: "A Tutorial on Multi-Objective Optimization for Modern Machine Learning: Foundations, Recent Advances, and Emerging Applications"
date: 2026-12-30
draft: false
tags: [通用项目推荐, 语音识别, 语音翻译, 约束数值优化, 多任务学习]
categories: [论文速递]
description: "这篇教程用帕累托最优、共同下降方向与可扩展梯度聚合，说明如何在共享模型上处理相互冲突的目标，并以多语言语音和推荐系统展示收益、代价与适用边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45749"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多目标优化入门：从共享语音编码器的梯度冲突到任务权衡"
paper_digest_original_title: "A Tutorial on Multi-Objective Optimization for Modern Machine Learning: Foundations, Recent Advances, and Emerging Applications"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45749v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45749v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45749v1.pdf"
paper_digest_version_manifest_sha256: "6c252c949c50722f3da1788d770714ee8fd6f3add746f93a82ddca988b0c95ad"
paper_digest_primary_task: "通用项目推荐"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.general-recommendation","label":"通用项目推荐"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"method","id":"method.constrained-numerical-optimization","label":"约束数值优化"},{"facet":"method","id":"method.multitask","label":"多任务学习"}]
paper_digest_primary_method: "约束数值优化"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "综述"
paper_digest_one_sentence: "这篇教程用帕累托最优、共同下降方向与可扩展梯度聚合，说明如何在共享模型上处理相互冲突的目标，并以多语言语音和推荐系统展示收益、代价与适用边界。"
paper_digest_reader_sections: [{"heading":"多个预测目标为何不能压成一个固定加权损失","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从共同下降方向到五环更新流程与规模化路线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享表示层的梯度几何、目标采样与损失赋权","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"共享语音编码器中的约束、分组与偏好校准","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"平均识别、翻译质量与真实系统中的收益边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"惩罚日程、分组顺序与训练开销揭示的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设、未验证条件与可复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Liuyuan Jiang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhen Qin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Peiyao Xiao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhiyao Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lisha Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyi Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chaosheng Dong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kaiyi Ji"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jia Liu"}]
paper_digest_abstract_sha256: "75fd7d18385d9f3474816173c8b0dca91fff5893e0e7ab10d0c262786a9a9004"
paper_digest_sidecars: {"citation.bib":{"sha256":"c2bf625ca407136c2e7546650d1cef3866a86f675a59eddf0f52d35e90defb95","url":"/audio-research-portal/client/papers/2026-12-30/2612-45749/citation.bib"},"citation.json":{"sha256":"9ebf3d5567eb9962caa62e84061774fd48f6d91055d7305b4852c230c72df5cf","url":"/audio-research-portal/client/papers/2026-12-30/2612-45749/citation.json"},"citation.ris":{"sha256":"50f396c059d382a9334aa8f76a3da87fe7970f4ea991695a5b50533ec3d3f051","url":"/audio-research-portal/client/papers/2026-12-30/2612-45749/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"816cf5127d0f992ba7c3e05fa7ba89f6737de8b22d32089a60d9f1f69123f861","url":"/audio-research-portal/client/papers/2026-12-30/2612-45749/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "beb91a33540c518063642f3912d61b0b8663860567708c8bcd8877ce5adcc149"
paper_digest_api_reader_plan_sha256: "ce68866d7ad3242e1fd012c3b5431b83b740d5c4ec3ae023ee26be2135f5dd84"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a7d6f7ef36625f9548fab961d118818721d982da304954b23484928214936e77"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "08b0edc93c5f2ca9d06f3eee93be1d38ee6badfe67d069ea073c8ebc345c8479"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8e5014c2860e927c68d94122d2a6f0b954b3e0540a9d1845136e39b244d7b5c4"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7cda3e5ca5a84ee57f1a6de34e7c3ed2399bb21ffa4bbc0f64a2f92c303cd9a1"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多目标优化入门：从共享语音编码器的梯度冲突到任务权衡

> 英文题目：*[A Tutorial on Multi-Objective Optimization for Modern Machine Learning: Foundations, Recent Advances, and Emerging Applications](https://arxiv.org/abs/2612.45749v1)*

> ℹ️ 本文基于论文全文节选生成，超出分析上下文上限的内容未纳入。

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用项目推荐](/audio-research-portal/papers/?concept=task.general-recommendation)；[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.1/10** | 创新 6.8/10 | 技术严谨 5.8/10 | 实验充分 6.6/10 | 清晰度 8.0/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.4/10


## 👥 作者与机构

- Liuyuan Jiang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhen Qin：机构信息未能从 arXiv PDF 文本可靠映射
- Peiyao Xiao：机构信息未能从 arXiv PDF 文本可靠映射
- Zhiyao Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Lisha Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyi Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Chaosheng Dong：机构信息未能从 arXiv PDF 文本可靠映射
- Kaiyi Ji：机构信息未能从 arXiv PDF 文本可靠映射
- Jia Liu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现代机器学习常需同时平衡多个相互冲突的目标，包括大模型后训练的实用性、无害性与诚实性，机器遗忘中删除目标知识并保留通用能力，联邦客户端的异质需求，以及推荐系统中的点击、观看和长期满意度。将全部目标压成手调加权和，不仅把难审查的取舍藏进权重，也可能漏掉非凸前沿上的非支撑 Pareto 解。多目标优化（MOO）保留向量目标 \(F(x)=[f_1(x),\ldots,f_S(x)]^\top\)，关注 Pareto 最优解与前沿，并把偏好、解集覆盖和收敛证书分开处理。

**核心思路与方法架构：** 教程先建立 Pareto 支配、弱 Pareto 最优、Pareto 平稳性、加权和、加权 Tchebycheff、\(\varepsilon\) 约束与 NBI 等基础，并区分先验、后验、交互和无偏好设置，以及单解、有限解集和连续偏好族三类输出。对可微问题，多梯度下降（MGDA）用当前目标梯度的凸组合最小范数方向更新；教程反复强调，随机小批量下精确求解该子问题仍会因权重非线性而有偏，方向范数稳定界和增长批量假设才给出平方平稳残差率。随后把每步成本拆为逐目标反向传播、梯度存储、Gram 构造与权重子问题，并梳理共享表示近似、目标采样 SDMGrad-OS、周期更新 PSMGD，以及仅从相邻损失变化更新权重的 FAMO 与 MGDA-FA。教程还把 MOO 扩展到联邦或去中心化训练、双层优化、搜索推荐、多语言语音、无线多智能体、大模型遗忘和多目标强化学习（MORL）。

**关键证据与代价：** 教程没有统一重跑基准，数值只在各自原论文协议内可比。以原文复述的多语言语音为例，M2ASR 的 58.4-million-parameter 共享编码器在报道的语言子集上，预训练后微调、静态联合权重、动态权重的平均识别词错误率（WER，越低越好↓）为 30.0%、27.5%、26.4%，对应翻译输出 WER 为 34.9%、32.7%、31.9%；后者不是 BLEU。Objective Soups 固定 150-million-parameter Conformer 时，VM-MSP 的 UAS 达到 18.4% WER 与 28.7 BLEU，对照两阶段预训练再微调为 20.5% 与 26.5；高效变体为 18.4% 与 28.8。完整动态加权消耗 14.7 GB 显存、每轮 4.1 小时，高效变体为 12.8 GB、3.7 小时，两阶段基线为 12.5 GB、3.5 小时，说明改善伴随资源代价。搜索推荐的在线实验报告总体归一化折损累计增益（NDCG@16）提升 +0.29% 与 +0.49%（p < 0.05）且收入持平，但另一篇公开 AOL 实验出现平均倒数排名（MRR）下降，说明对混合权重的稳健性并不保证每个指标改善。

**适用边界与深读导览：** 教程的保证多针对 Pareto 平稳点而非全局或局部最优，并受光滑性、有界方差、批量、客户端抽样、下层强凸性等条件限制；Pareto 平稳率不衡量所得权衡好坏。不同论文的语音、排序、线上 A/B 与 GPU 测量不能拼成统一排行榜；可见语音案例以 WER、BLEU、时间戳误差和资源为主，未提供主观听感证据。深读应关注三类边界：共享表示权重近似与实际参数空间目标的差距，周期或损失驱动权重相对 MGDA 的保真度，以及声学约束、任务分组和偏好校准各自改变哪些指标与成本。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多个预测目标为何不能压成一个固定加权损失

#### 从多目标冲突到帕累托前沿

现代机器学习系统往往同时承担多个会互相牵制的目标。大语言模型后训练要兼顾有用性、无害性和诚实性，机器遗忘要在去掉指定知识的同时保留通用能力，联邦学习要协调全局模型与不同客户端，强化学习系统要同时看点击、观看时长、转化与长期满意度。多语言语音也处于同一结构：共享声学编码器既要服务自动语音识别和语音翻译，又要保留无标注语音中学到的声学结构。

把多个目标压成一个手工调权的损失，需要反复试权重，还会把隐含权衡固定下来。更根本的是，固定加权和只覆盖前沿的某些点，面对非凸前沿会漏掉不可支撑的帕累托解。多目标优化改为最小化向量值目标 \(F(x)=(f_1(x),\ldots,f_S(x))^\top\)，其中 \(x\in X\subseteq\mathbb{R}^d\)，\(d\) 是模型参数维度，\(S\) 是目标数；判断改进时逐个比较目标，而不预先压成一个数。

若可行决策 \(y\) 的每个目标都不差于 \(x\)，且至少有一个严格更好，就称 \(y\) 支配 \(x\)；不被任何可行点支配的决策是帕累托最优。所有最优决策组成帕累托集，它们的目标向量组成帕累托前沿，二者分别位于决策空间和目标空间。比较限定在 \(x\) 附近时得到局部帕累托最优，比较覆盖整个可行集时得到全局结论。弱帕累托最优只排除所有目标同时严格变好的点，因此比支配意义下的最优更弱。

#### 加权和漏掉什么与平稳条件

加权和的问题可以具体计算。取权重 \(w_s\ge0\) 且 \(\sum_s w_s=1\)，若它是标量目标的全局最小点，则该点弱帕累托最优；若每个 \(w_s>0\)，则它帕累托最优，这给出正权重与零权重的分界。设三个可行目标向量为 \(F(a)=(0,2)^\top\)、\(F(b)=(3/2,3/2)^\top\)、\(F(c)=(2,0)^\top\)，三者都帕累托最优；对任意权重，\(b\) 的加权值为 \(3/2\)，而 \(a\) 或 \(c\) 的较小加权值不超过 1，因此加权和选不到 \(b\)。这里的 \(b\) 是非凸前沿上的不可支撑点。

训练算法通常先追求一阶条件。若存在方向 \(v\) 使每个目标梯度都满足 \(\nabla f_s(x)^\top v<0\)，则 \(v\) 是共同下降方向；不存在这种方向等价于零向量属于所有目标梯度的凸包。由此计算残差 \(R(x)=\min_{\lambda\in\Delta_S}\|\sum_s\lambda_s\nabla f_s(x)\|_2^2\)，其中 \(\lambda\) 是目标权重，\(\Delta_S\) 是权重非负且和为 1 的单纯形；残差为零表示帕累托平稳。取 \(f_1(x)=-x^2\)、\(f_2(x)=-2x^2\)，\(x=0\) 处两个梯度都为零因而平稳，而任意足够小的非零 \(x\) 都同时改善两个目标，可见一阶平稳条件还需要与全局比较区分。

### 从共同下降方向到五环更新流程与规模化路线

#### 共同下降方向与五步流程

两目标梯度内积为负时，沿一个目标的负梯度走会提升另一个目标，直接平均可能相互抵消。多梯度下降算法（MGDA）把当前所有目标梯度排成矩阵 \(G(x)\in\mathbb{R}^{d\times S}\)，在单纯形上解最小范数问题 \(\min_{\lambda\in\Delta_S}\|G(x)\lambda\|_2\)，再沿 \(d_t=-G(x)\lambda_t\) 更新参数。这个方向是原点在梯度凸包上的投影反方向；只要最小范数不为零，它就让所有目标同时下降，范数为零则给出平稳证书。

教程把不同算法统一为五步训练流程。第一步采样数据批次、语种或目标子集；第二步经过共享网络前向得到各目标损失，例如语音中共享 Conformer 编码器接多个识别、翻译和声学输出头；第三步取得逐目标梯度，可来自全参数、共享表示层或损失变化；第四步求解权重、做投影或按损失值赋权；第五步把聚合梯度送回共享参数，各任务头按自身梯度更新。与固定权重的线性标量化相比，动态方法的关键差异在于权重是否随当前梯度或损失变化，以及每轮需要多少次反向传播。

就语音输入而言，所给材料没有给出采样率、帧长或步长、通道数、声学特征维度、码率、前瞻窗口或 RTF。给定一段 1 秒音频时，现有信息只能说明其进入共享声学编码器的层次流向：多语言语音进入共享声学编码器，编码输出分送识别、翻译与声学预测模块，损失产生编码器侧梯度，监督梯度加权后与声学惩罚汇合，最终更新同一个共享编码器。采样点数与张量形状需要上述输入规格才能确定。各任务头另有自己的更新；训练描述到共享编码器更新为止，推理期采用自回归、分块流式、缓存或固定采样步数时需另行规定部署图。

#### 降低逐目标梯度成本的 3 种路线

每次迭代都取全部 \(S\) 个目标梯度时，反向传播成本会随 \(S\) 增长；教程按“更便宜”“更少” 和“减少逐目标梯度” 3 条路线组织扩展方法。下面的方法版图给出每一支的代表算法，适合用作选择训练策略的目录；图中并列展示方法分支，实际比较需统一实验协议。

![原论文 Figure 1：Taxonomy of methods for improving MOO efficiency and scalability.](/audio-research-portal/images/papers/2612.45749/figure-5-b0ed77deefb99106.png)

*论文图 5：多目标优化提效方法版图：更便宜的梯度、更少的梯度与不再计算逐目标梯度三类路线（原论文 Figure 1）。*

3 条分支针对成本模型的不同项。蓝色分支保留每个目标的梯度，但只通过共享表示层计算，代表方法是 MGDA-UB；绿色分支减少每轮梯度次数或权重刷新频率，列有目标采样、周期性权重更新和方差缩减随机估计；橙色分支根据损失值确定权重，再对加权损失做一次反向传播，包含启发式或标量化赋权、损失差分近似和双层差异控制。它们都把单轮成本从 \(S\) 次反向传播量级降下来，同时保留不同层次的多目标保真度。

### 共享表示层的梯度几何、目标采样与损失赋权

#### 冲突梯度怎样变成共同下降方向

两目标情形最容易看清差异。设两个任务梯度为 \(g_1\) 与 \(g_2\)，且二者内积为负，则直接沿某一任务梯度更新会伤及另一任务。平均梯度、最小范数组合、成对投影和在平均梯度附近做保守权衡会产生不同的合成方向；下面的四面板对照使用同一对冲突梯度，便于看出每种规则改动的对象。

![原论文 Figure 1.4：4: Comparison of GD, MGDA, PCGrad, and CAGrad for two conflicting task gradients.](/audio-research-portal/images/papers/2612.45749/figure-4-3408f29906000a32.png)

*论文图 4：两个冲突任务梯度的四种聚合对照：平均梯度、MGDA、PCGrad 与 CAGrad（原论文 Figure 1.4）。*

四幅面板都画在梯度坐标平面中。平均梯度把 \(g_1\) 与 \(g_2\) 相加，可能落在凸包内部；MGDA 在连接两梯度的线段上取离原点最近的点，再沿相反方向更新，从而在两个目标间作最坏情形保护。PCGrad 按顺序把冲突梯度投影到对方法平面，再相加；CAGrad 围绕平均梯度 \(g_0\) 的球寻找使最坏局部改进最大的点。红色箭头标出的 \(-d\) 位于梯度组合一侧，参数实际沿其反方向更新。

把全参数梯度换成共享表示层梯度，是让 MGDA 便宜下来的关键。设共享编码器输出为 \(Z\)，各任务只用自己的轻量输出头算损失；先一次前向通过编码器和所有头，再分别对每个头反传得到表示梯度 \(\nabla_Z f_s\) 与头参数梯度，随后在表示空间求权重，并把加权损失的梯度只回传编码器一次。这样每轮约从 \(S\) 次完整网络反传变成一次编码器反传加 \(S\) 次轻量头反传。代价在权重几何：表示空间解出的组合定义了一个上界，编码器的雅可比矩阵条件不好时，它与全参数 MGDA 的权重可能不同。

#### 更便宜、更少与减少逐目标梯度

这一路线最适合“大共享骨干加轻量输出头” 的结构。共享表示前向只需一次，额外内存与格拉姆矩阵大小取决于表示维度和批次，与整个编码器参数量分开；若每个输出头都很重，或所有目标直接共享整个模型而缺少轻量头，节省会缩小。它需要任务确实只在共享表示之后分支；对多奖励语言模型对齐这类共享整个网络的设置，逐目标梯度成本仍会保留。

减少次数有两条具体做法。SDMGrad-OS 每步只抽 \(n<S\) 个目标并重标度以保持估计无偏，代价是目标抽样额外方差按 \(S/n\) 增大。周期随机多梯度下降（PSMGD）每隔 \(R\) 步计算全部 \(S\) 个随机梯度并更新一次权重，其余步只对固定加权损失做一次反向传播；一个长度为 \(R\) 的块需要 \(S+R-1\) 次反传，而逐步都解多梯度问题需要 \(RS\) 次。取 \(R=1\) 且权重动量为零可回到随机 MGDA，取很大的 \(R\) 则接近固定权重线性标量化，因此 \(R\) 的选择在权重新鲜度与平均反传次数之间取舍。

这些方法收敛到的仍是帕累托平稳残差；固定线性标量化在 \(R\) 很大时同样会收敛到某个平稳点，平稳速率描述是否接近帕累托平稳，最终权衡质量需另行比较。原文还提示，PSMGD 的保证依赖平滑、有界方差等条件，且更新频率过高会增加成本，过低则保留过期权重，因此实际 \(R\) 由验证结果决定。

只按损失值确定权重时，每轮成本可与单个加权损失相同。不确定性加权、动态权重平均、随机损失加权和平滑切比雪夫标量化都从损失值或固定偏好确定权重，其中平滑切比雪夫仍对全局最小点保留弱帕累托保证，并在全正偏好或解唯一等条件下给出更强保证；FAMO 与 MGDA-FA 利用一次参数更新前后的损失变化，近似多梯度法需要的梯度和内积；LDC-MTL 用双层损失差异控制。它们给出的多目标行为从启发式平衡到近似共同下降不等，因此“都只做一次反向传播” 对应不同层次的保证。

### 共享语音编码器中的约束、分组与偏好校准

#### 共享声学编码器上的约束更新

多语言语音是教程中最贴近音频的主案例。M2ASR 用共享 Conformer 编码器和分开的语言任务输出头，在 CoVoST 设置中有 22 个识别头和 21 个翻译头；两类监督头都用连接时序分类（CTC），并用对比预测编码（CPC）提供自监督声学损失。设共享编码器参数为 \(\theta\)，自监督损失为 \(u(\theta)\)、最小值为 \(u^\star\)，允许的退化量为 \(\varepsilon\ge0\)，原始想法是把监督目标向量 \(F(x)\) 最小化，同时要求 \(u(\theta)-u^\star\le\varepsilon\)。

用系数 \(\eta\ge0\) 加惩罚项后，第 \(i\) 个监督目标的惩罚损失为 \(f_i(x)+\eta[u(\theta)-u^\star]\)。若监督权重 \(\lambda_i\ge0\) 且和为 1，编码器收到的加权梯度为 \(\sum_i\lambda_i\nabla_\theta f_i+\eta\nabla_\theta u\)：常数 \(u^\star\) 在求导后消失，各输出头保留自己的监督梯度。有限 \(\eta\) 把训练拉向声学约束，约束可行性还需单独判断；这是一阶耦合更新，每步直接合成监督与声学梯度，精确求解下层问题需要额外内循环。自适应监督权重只在监督头之间重新分配，声学梯度系数仍由 \(\eta\) 单独控制。

后续 Objective Soups 把五个识别目标与四个翻译目标放在同一个共享编码器上，再加声学自监督；各做法沿用同一网络，通过改变损失分组和相加方式组织训练。下面的三面板示意比较 3 种组织方式，重点看每条虚线梯度怎样汇入同一次编码器更新。

![原论文 Figure 7：Three ways to organize multilingual speech objectives.](/audio-research-portal/images/papers/2612.45749/figure-11-74ba01e9abb07af6.png)

*论文图 11：共享声学编码器的三种多语言目标组织：全梯度平衡、仅平衡监督梯度与分组层级平衡（原论文 Figure 7）。*

左侧 VS-MSP 把识别、翻译和声学损失全部放进一个平衡问题；中间 VC-MSP 只平衡监督梯度，再单独加上带系数 \(\eta_t\) 的声学惩罚；右侧 VM-MSP 先在识别组和翻译组内部各自平衡，再用组间系数 \(\rho_t\ge0\) 与声学系数连接。识别在上的 UAS 与翻译在上的 USA 只改变组间先后，所有分支仍共同更新一个编码器。5 种识别语言为英语、法语、德语、西班牙语和加泰罗尼亚语，四个翻译方向把非英语译成英语，共九个监督目标。

VM-MSP 及其他变体在训练时用 MoDo 估计最小范数权重。若当前参与平衡的子问题有 \(r\) 个目标，则从参数矩阵的相应列取得梯度，取两份独立且条件无偏的随机估计 \(\hat G_{t,1}\) 与 \(\hat G_{t,2}\)，对权重做单纯形投影更新 \(\lambda_{t+1}=\Pi_{\Delta_r}(\lambda_t-\kappa_t\hat G_{t,1}^\top\hat G_{t,2}\lambda_t)\)。两份独立样本使交叉乘积对总体梯度内积无偏，并避开把同一噪声矩阵平方引入的协方差项；因此 VS-MSP 要采两次无标注数据，VC-MSP 与 VM-MSP 采一次。这个随机实现给出随机梯度下的权重更新，其共同下降保证对应原文所列分析条件。

#### 语音模型适配中的偏好校准

EA-SURF 处理另一类问题：固定声学编码器与大语言模型，只训练语音适配器和低秩适配（LoRA）模块，合计 81,000,000 个可训练参数，在识别、时间戳预测和翻译三个词元交叉熵目标间响应给定偏好。设请求偏好 \(v\in\Delta_3\) 且每一项大于零，训练损失权重 \(w\in\Delta_3\)；直接把 \(w\) 设为 \(v\) 时，所得折中仍取决于当前损失几何。算法先用三个专用模型锚点 \(e_j\) 定义当前损失向量到各锚点的欧氏距离 \(d_j\) 及其占比 \(q_j\)，再把请求偏好换成目标距离占比 \(q_j^\star=(1-v_j)/2\)。

优先级越高，离该任务专用锚点的目标距离占比越小；例如请求偏好 \((0.4,0.4,0.2)\) 对应目标距离占比 \((0.3,0.3,0.4)\)。这些是训练损失空间中的几何目标，与 WER 或 BLEU 的评估数值分属不同层面。每轮取当前占比与目标占比加稳定项 \(\epsilon_0>0\) 后的比值 \(r_{j,t}\)，按 \(w_{j,t+1}=w_{j,t}r_{j,t}^{\tau}/\sum_h w_{h,t}r_{h,t}^{\tau}\) 更新并归一化，其中 \(0<\tau\le1\)、初始 \(w_0=v\)。该回路只调损失权重，专用锚点保持固定，请求与任务采样也保持不变。

### 平均识别、翻译质量与真实系统中的收益边界

实验证据分为三组，协议各有口径：CoVoST-2 语音结果是在同一模型家族下比较训练方法，搜索排序是相对无约束基线的离线百分比增益，查询相关性是面对生产系统的在线相对收益。三组数据的任务、基线和分母不同，下面按各自比较前提解读，跨组时只讨论方向与权衡。

#### 多语言识别与翻译的平均表现

主语音比较固定为 150,000,000 个参数的 Conformer，改变训练方法：WER 在五个识别语种上取平均且越低越好，BLEU 在四个翻译方向上取平均且越高越好。原文只报告这些平均值，未说明按语种或方向宏平均还是按样本合并；表格也未列重复种子离散度或置信区间，因此以下比较按报告值读取，总体样本加权 WER 需原始语种或样本信息。

| Training method | Mean recognition WER | Mean translation BLEU |
| --- | --- | --- |
| Two-stage pre-training and fine-tuning | 20.5% | 26.5 |
| Two-stage static weighting | 20.4% | 26.6 |
| Joint training | 19.8% | 27.5 |
| VS-MSP | 19.7% | 27.4 |
| VC-MSP | 19.2% | 28.1 |
| VM-MSP, UAS | 18.4% | 28.7 |
| VM-MSP, USA | 18.7% | 28.9 |
| VM-MSP, efficient variant | 18.4% | 28.8 |

与两阶段预训练再微调相比，联合训练把识别 WER 从 20.5% 降到 19.8%，把翻译 BLEU 从 26.5 提到 27.5；VS-MSP 的 19.7% 与 27.4 仍接近这一水平。约束与层级组织的差异更明显：VC-MSP 为 19.2% 与 28.1，VM-MSP 的 UAS 为 18.4% 与 28.7，USA 为 18.7% 与 28.9，高效变体为 18.4% 与 28.8。UAS 的 WER 低于 USA，USA 的 BLEU 高于 UAS，二者各有优势；相对两阶段基线，UAS 的 WER 更低且 BLEU 更高，USA 的 BLEU 也更高。

更早的 M2ASR 使用 58,400,000 个参数的编码器，报告高资源语种平均识别 WER 为预训练再微调 30.0%、静态联合 27.5%、动态加权 26.4%；对应翻译输出的指标也是 WER，三项为 34.9%、32.7% 和 31.9%。这些数字来自不同模型规模与任务设置，而且翻译侧衡量的是 WER，与表内 BLEU 分属不同指标，适合分别比较。

#### 离线搜索排序中的约束与非对称收益

搜索排序的离线比较使用 MSLR-10K，所有数据格都表示相对无约束基线的百分比增益，模型行分别是对约束排序器 AL-LambdaMART 与线性加权；最后一列记录构造完整模型所需次数。表中保留负值，因为相关性在加入约束或其他目标收益时也可能下降。

| Model | Relevance | PageRank | QualityScore | QualityScore2 | UrlClick | UrlDwellTime | Full model builds |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AL-LambdaMART | −0.82 | +10.38 | +1.16 | +1.26 | +10.87 | +12.06 | 1 |
| Linear weighting | −0.89 | +4.83 | +1.00 | +1.34 | +13.60 | +15.30 | 200+ |

两行的相关性都下降，分别为 −0.82% 与 −0.89%。AL-LambdaMART 的 PageRank 增益 +10.38% 高于线性加权的 +4.83%，第一质量分数 +1.16% 也高于 +1.00%；线性加权的第二质量分数 +1.34% 高于 +1.26%，点击 +13.60% 与停留 +15.30% 也分别高于 +10.87% 与 +12.06%。代价端，AL-LambdaMART 需要 1 次完整模型构造，线性加权需要 200+ 次。因此 AL-LambdaMART 的优势集中在 PageRank、第一质量分数和构造次数，线性加权在第二质量分数、点击与停留上增益更高。

#### 在线查询相关性收益与统计前提

在线部分直接衡量约束排序器相对生产系统在两个对照实验中取得的 NDCG@16 相对改进，并按查询出现频率分成总体、头部与躯干、长尾 3 段。原表注明所展示的各条目均满足 \(p<0.05\)，同时未给置信区间或查询总量；报告支持方向与显著性的判断，效应分布需要更多统计量。

| Experiment | Overall | Head + torso | Tail |
| --- | --- | --- | --- |
| 1 | +0.29% | +0.19% | +0.44% |
| 2 | +0.49% | +0.52% | +0.42% |

实验 1 的总体、头部与躯干、长尾增益分别为 +0.29%、+0.19% 和 +0.44%，实验 2 为 +0.49%、+0.52% 和 +0.42%；六个保留格全部为正且 \(p<0.05\)，两实验里头部与躯干和长尾的相对强弱不同。原文同时报告收入持平，说明这里看到的是相关性质量提升伴随业务护栏保持；该在线证据来自特定市场与生产系统，跨场景部署需另行验证。

### 惩罚日程、分组顺序与训练开销揭示的代价

#### 声学惩罚日程改变同一层级的取舍

消融首先说明，层级选定后，惩罚强度仍会改变取舍。在 83,000,000 个参数的模型上，把每轮声学惩罚系数的增量从 0.02 降到 0.002 后，UAS 的识别 WER 从 23.6% 变为 25.5%、翻译 BLEU 从 24.6 变为 25.3；USA 的 WER 从 23.9% 变为 23.1%、BLEU 从 24.9 变为 23.3。两组变化方向相反：同一日程调整在一种层级下以识别换翻译，在另一种层级下以翻译换识别。平均结果需要结合层级读取，某一顺序的普遍优势仍取决于日程设置。

这组实验的模型是 83,000,000 个参数，而前面的平均结果来自 150,000,000 个参数 Conformer，两组绝对值宜分别比较。它考察惩罚日程与层级顺序的联合作用；进一步归因需要学习率、初始化、数据顺序或随机种子的方差分析，当前结果因此读作条件性取舍。

#### 高效权重计算的显存与时间代价

动态加权同时带来精度收益与资源开销。下面的资源比较固定到同一语音训练设置，分别记录两阶段基线、完整动态加权与只选取部分编码器层梯度来求权重的高效实现；这些数字是训练资源，单条语音推理延迟需另行测量。

| Training implementation | GPU memory | Time per epoch |
| --- | --- | --- |
| Two-stage baseline | 12.5 GB | 3.5 hours |
| Full dynamic weighting | 14.7 GB | 4.1 hours |
| Efficient weighting | 12.8 GB | 3.7 hours |

完整动态加权的 GPU 显存与每轮时间分别为 14.7 GB 和 4.1 小时，均高于两阶段基线的 12.5 GB 和 3.5 小时；高效加权为 12.8 GB 和 3.7 小时，低于完整动态加权，却仍略高于基线。原文在前 20 轮筛选编码器层的负余弦冲突，发现约 20%–30% 的骨干层持续冲突，于是只用选中层的梯度信息计算平衡权重；其他编码器层仍继续训练。因此它的显存和时间接近基线，同时保留大部分指标收益。

#### 偏好校准的收益伴随未胜出指标

EA-SURF 在六个偏好请求上把累计平均移位（AAS）这一时间戳误差指标从 46.6 ms 降到 39.2 ms，把含端点的归一化超体积从 0.519 提到 0.612；平均 BLEU 提高 0.45，平均识别 WER 变差 0.16 个百分点。总体表现是指标间取舍。该方案需要三次可复用的专用模型训练外加各请求的适配训练；报告中的六个请求各运行一次，未列重复种子不确定度。原文的偏好可实现性与不动点结论带有条件，有限预算反馈过程的收敛需相应条件。

### 假设、未验证条件与可复现边界

#### 理论保证能说明什么

这些方法大多把优化目标定为帕累托平稳残差；全局帕累托最优与特定用户偏好的实现需要额外条件或直接比较。随机多梯度法即使每步精确求解当前小批量上的最小范数问题，权重仍是非线性函数，条件无偏的梯度估计会导出有偏的更新方向；增加批次可控制这种误差，总样本梯度计算量随之上升。周期更新、表示层近似和只按损失值赋权分别放宽了逐步共同下降、全参数几何或精确梯度信息，收敛速率描述接近平稳点的速度，最终权衡质量需另行评估。

适用范围还受架构和问题结构限制。MGDA-UB 要求共享表示后接轻量输出头，表示空间权重与全参数权重之间存在几何差异；目标数量大时格拉姆矩阵仍有 \(O(S^2m)\) 成本。原文所引的多目标双层结果依赖下层强凸等条件，超出这些条件后加权和未必恢复全部帕累托解。联邦与去中心化方法分别受客户端采样、任务分配不均、局部漂移和邻居通信影响；这些保证多针对平稳残差，某一具体偏好的满足程度需单独测量。

#### 语音评测、部署与复现边界

语音平均结果只给五语种 WER 与四方向 BLEU 的平均，逐语种或逐方向明细及汇总权重需要原始材料，某些语言的变化可能被平均值掩盖。M2ASR 的翻译侧是 WER，后续 Objective Soups 用 BLEU，两者分属不同指标。EA-SURF 的六个请求各运行一次，且平均识别 WER 变差 0.16 个百分点；在线排序结果虽给 \(p<0.05\)，置信区间和绝对效应量仍需补充。

部署前提也需与工程延迟对齐。原文未给采样率、帧长或步长、特征维度、码率、前瞻、RTF、因果流式或离线执行方式，给定部署预算时仍需这些规格才能判断可行性；训练表中的 GPU 显存与每轮时间记录训练资源，服务端吞吐需单独测量。GPU 型号、数量、总训练时长、部分损失权重和学习率缺失，复现需从公开基准协议补起，形成可直接部署的系统还需额外工程验证。

按证据选择路线时，有大型共享骨干且输出头轻量时，共享表示近似能在接近单目标训练的成本下保留较多共同下降行为；目标多或全部目标共享整个网络时，可转向目标抽样、周期更新或只按损失值赋权，并同时记录单目标指标、反向传播次数、显存和实际耗时。本文代码与模型权重当前尚无法确认公开可用，演示亦无公开可用信息，是否提供可直接运行的统一实现也同样尚无法确认；文中介绍的若干库和环境只能说明相关工具存在，不能据此认定本文配套代码或权重已经公开。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露语音编码器所需的采样率、帧长或步长、通道数、声学特征维度、码率、前瞻窗口、延迟或 RTF；无法由 1 秒语音还原采样点数与帧张量形状。训练与评测是否采用因果流式也未说明。
- **训练与评测数据**：并非提出单一模型的论文；所给正文列出 NYUv2、Taskonomy、Cityscapes、QM9、Office-31、Office-Home、CelebA、CIFAR-100、Meta-World、XTREME、PKU-SafeRLHF、UltraFeedback、HelpSteer2 等基准，并涵盖在 CoVoST-2 上五语种识别与四方向翻译、MSLR-10K 搜索排序以及推荐和搜索在线实验。各任务划分、样本权重与是否宏平均未统一给出。
- **算力与训练耗时**：原文未给出统一 GPU 或 TPU 型号、数量和总训练耗时。所给资源表只报告每轮 GPU 显存与时间：两阶段基线 12.5 GB、3.5 小时，完整动态加权 14.7 GB、4.1 小时，高效加权 12.8 GB、3.7 小时；这些是训练成本而非单条推理时延。
- **核心超参数与配置**：没有跨全部应用的统一超参数。正文示例包括 150,000,000 个参数的 Conformer、83,000,000 个参数模型、M2ASR 的 58,400,000 个参数编码器，以及 EA-SURF 的 81,000,000 个可训练参数；语音惩罚系数增量、偏好调整增益、学习率、批大小和多数温度等具体数值未披露。
- **推理速度与部署开销**：原文未给统一推理吞吐、单条时延、RTF 或显存。语音和排序应用主要报告识别、翻译或在线指标，未给单条推理时延；不能把每轮训练时间当作服务延迟。模型参数量包括 150,000,000、83,000,000、58,400,000 以及 81,000,000 个可训练参数，但参数量不等于部署显存。
- **开源产物与协议状态**：所给材料未确认作者公开的代码、模型权重、数据下载或演示。论文提到 LibMOON、LibMTL、pymoo、PlatEMO、jMetal、DeepMTL2R、MO-Gymnasium 与 MO-LightGBM 等库或环境，但这些是第三方或领域资源介绍，不能推出教程方法的统一实现可直接运行，也未说明 README 覆盖范围。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：综述 | [arXiv 原文](https://arxiv.org/abs/2612.45749v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：严格区分 Pareto 最优、弱最优与平稳残差，并用随机 MGDA 有偏反例及增长批量假设说明保证边界，概念推导扎实。

- 核心优势：按反向传播、梯度存储与 Gram 成本建立成本—保真度分类，同时保留语音、排序与资源代价等正负取舍，未宣称单一方法全面占优。

- 核心优势：复述了 Objective Soups 的分层对照、显存时间和排序在线 A/B，并明确指出部分指标仍落后或下降，比较证据较具体。

- 主要短板：教程没有预先规定数据库、检索式和纳排标准，更接近教学性综述，检索和去重过程不可系统复核。

- 主要短板：可见部分线上结果未披露完整实验表，部分案例只有单次设置或缺少不确定度，跨应用证据的充分度并不均衡。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
