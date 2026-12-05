---
title: "Fusion-Conditioned Unimodal Learning Improves Multimodal Performance with Missing Modalities"
date: 2026-12-04
draft: false
tags: [音视频理解, 语音情感识别, 约束数值优化, 多模态学习]
categories: [论文速递]
description: "本文提出双层条件优化 BiCOM ，以下层估计当前融合头下单模态可改进间隙并以上层联合缩小间隙，在五个基准缺失一半样本一模态时平均宏平均 F1 达 62.55% 居首，完整输入时同样平均最优，但部分单列与显著性仍存在例外与额外训练代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05004"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "融合头引导的单模态学习如何改善缺失模态表现"
paper_digest_original_title: "Fusion-Conditioned Unimodal Learning Improves Multimodal Performance with Missing Modalities"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05004v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05004v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05004v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.constrained-numerical-optimization","label":"约束数值优化"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "约束数值优化"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出双层条件优化 BiCOM ，以下层估计当前融合头下单模态可改进间隙并以上层联合缩小间隙，在五个基准缺失一半样本一模态时平均宏平均 F1 达 62.55% 居首，完整输入时同样平均最优，但部分单列与显著性仍存在例外与额外训练代价。"
paper_digest_reader_sections: [{"heading":"缺失模态下联合训练为何留不住单模态线索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享融合头下的损失与可改进间隙","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双层交替如何估计目标并更新主模型","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"半数样本缺失一模态时的融合表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"完整输入与纯单模态输入下的表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"目标估计与惩罚形式的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Xiamen University"],"name":"Haotian Zheng"},{"affiliations":["Xiamen University"],"name":"Chendi Wang"},{"affiliations":["University of Texas at Arlington"],"name":"Peiran Yu"}]
paper_digest_abstract_sha256: "04f82787299dc2e7b862424821a32489dc3e8186b7574944c8a9cf1e3732b252"
paper_digest_sidecars: {"citation.bib":{"sha256":"c5c8d99beb0f2465297d025d21795925bf5e81d59cc6877de593cea4c8b2e509","url":"/audio-research-portal/client/papers/2026-12-04/2612-05004/citation.bib"},"citation.json":{"sha256":"8e736d3c45204397cb7b5360126e76820fbd11d1c5806b1e3a400776fc82e2f2","url":"/audio-research-portal/client/papers/2026-12-04/2612-05004/citation.json"},"citation.ris":{"sha256":"b7082977179ab58e7bd0ce88b1f5a2dd1396f266279d7164b6a33e008f1ff993","url":"/audio-research-portal/client/papers/2026-12-04/2612-05004/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"80849ad3878269510bdd18c9fe5c973cf79968fc35a332b35cf5e2aa45ff197a","url":"/audio-research-portal/client/papers/2026-12-04/2612-05004/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d0c480c41f930390483ab753725d568c71630faa227152b9b2370cd9be3d1926"
paper_digest_api_reader_plan_sha256: "8eb3f15f9e074fad71a8bf1a8c20a8e77e274649fa7744d7eb5dd1ded6972cdb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "522e1e6e6e4e53edc43f07e97438d1df65eb2f78011569131ba856a55a828ee9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "ba60812a2997ff8c7c6bc0e62366d8a47688d36e530b24de60acbfb8f02dd912"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "627d5f3462f230cce1687524aba6dda360d09ae4d2a554c8f16aabedd7025eb5"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "773c2c13404511841a068927ee6c5a02605500e3ad7e7e39c6dd0cb88cfe29d9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 融合头引导的单模态学习如何改善缺失模态表现

> 英文题目：*[Fusion-Conditioned Unimodal Learning Improves Multimodal Performance with Missing Modalities](https://arxiv.org/abs/2612.05004v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 8.1/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Haotian Zheng：Xiamen University
- Chendi Wang：Xiamen University
- Peiran Yu：University of Texas at Arlington

## 📌 核心摘要

**问题与瓶颈：** 多模态情感、动作与幽默识别需联合音频、视频与文本互补线索，测试时常有模态缺失或信息微弱。标准联合训练只用完整输入融合损失更新编码器与融合头，音频足够好时视觉编码器可忽略有用面部线索。更根本的失效是单模态独立最优不保证融合最优，论文以独立标准高斯 \(\xi_1\) 与 \(\xi_2\) 构造反例，第一模态观测 \(\xi_1\) 而第二模态观测 \((\xi_1, \xi_2)\)，两路线性单标量编码器各自配独立线性 Softmax 分类器时都只保留共享强信号 \(\xi_1\) 而丢弃第二模态独有的 \(\xi_2\)，即使重训任意可测融合头仍损失互信息 \(I(Y_2, \xi_2)\)。这说明比较单模态分数无法判断编码器可提升空间，也无法选出利于融合的表征。

**核心思路与方法架构：** 与以独立分类器损失为参照的 MIMO 的实质增量是改用当前融合头设定单模态目标并保留完整输入融合目标。沿单条样本追踪，模态输入 \(X_i\) 经主编码器 \(f_i(\cdot, \theta_i)\) 得 \(Z_i\)，缺失模态以可学习占位符 \(\zeta_i\) 补齐后送入共享融合头 \(h_{\theta_h}\)。下层固定 \(s = (\theta_h, \zeta_1, \dots, \zeta_m)\)，将辅助编码器 \(u_i\) 从 \(\theta_i\) 初始化并做 \(T\) 步更新以估计可达单模态损失 \(v_i(s)\) 与差距 \(G_i = L_i(\theta_i, s) - v_i(s)\)。上层以融合损失加平方惩罚 \(\Phi_{\rho,2} = L_{fuse} + \sum_i \rho_i G_i^2\) 更新主编码器与融合头，不对内层求导，\(G_i\) 越大梯度权重 \(2 \rho_i G_i\) 越大，接近目标时影响自然减小。随融合头演化，单模态目标同步变化，从而把单模态学习与融合角色耦合。

**关键实验与核心代价：** 在 CREMA-D、Kinetics-Sounds、MOSI、UR-Funny 与 AV-MNIST 共 5 个数据集上对比 9 种方法，指标为测试 macro-F1 百分比，报告 5 个种子 999 至 1003 的均值与样本标准差。半数测试样本随机缺失一个模态时 BiCOM 平均为 62.55%，高于 MIMO 的 61.01%，在 CREMA-D 以 71.24% 高于 MMPareto 的 68.79%，在 UR-Funny 以 62.84% 高于第二名的 61.22%，在 AV-MNIST 以 63.02% 高于模态丢弃的 62.86%，在 Kinetics-Sounds 以 53.07% 低于 MIMO 的 54.14%，在 MOSI 居第三。完整输入时 BiCOM 平均为 69.58%，高于 MIMO 的 68.77%，是唯一在 5 个任务均居前二的方法。单模态经训练融合头预测时 CREMA-D 音频为 60.31% 且视频为 65.85%，UR-Funny 音频为 52.95% 而 Joint 仅为 33.39%，AV-MNIST 音频为 42.19% 而 MIMO 仅为 31.46%，而两者的冻结音频线性探针仅为 42.30% 与 41.95%。消融显示双层目标相对固定目标在 CREMA-D 从 71.48% 变为 74.21%，平方惩罚以 78.41% 高于线性惩罚的 75.11%。主要代价是每轮需为每模态训练辅助编码器，原文未提供延迟或吞吐实测。

**适用边界与深读导览：** 结论成立依赖乘积 Softmax 头、固定占位符、一维线性表征容量与总体层面可达假设，不断言收敛到有利共享头，也不覆盖任意有限惩罚独立目标。缺失评测固定同一掩膜模式且基线多用训练集均值补齐而 BiCOM 与模态丢弃用学习特征，UR-Funny 领先校正后 \(p = 0.124\) 而 AV-MNIST 对模态丢弃 \(p = 0.093\)，均未达到显著。深读可对照方法概述和架构查公式含义与交替更新，对照实验结果查分数据集表现与消融，对照附录证明查分类与平方损失分离及惩罚可行性分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 缺失模态下联合训练为何留不住单模态线索

在情感识别动作识别等任务中，不同模态常提供互补信息。例如说话人语气可能透露情绪，而细微面部表情又能区分声音相似的情绪。标准联合训练只用完整输入的最终预测损失同时更新各模态编码器与融合头。当音频已能答对多数样本时，即使视觉编码器忽略有用面部线索，完整输入损失仍然很低。这种训练难以保证每个编码器充分挖掘自身模态信息，在测试遇到模态缺失或信息微弱时就会暴露短板。

已有改进沿两条路线展开。一类按各模态对预测的贡献调整梯度或学习率，另一类直接给每个模态加辅助监督，或以独立分类器下最优损失为参照。前者的问题在于单模态分数低可能源于学得不充分，也可能源于输入本身信息有限，只比较分数无法判断编码器还有多大提升空间。后者的问题在于独立预测好的特征未必对融合有用，可能只保留各模态共享的强信号，而丢弃仅自身可见的互补信息。

本文用一个受限容量反例把上述担忧形式化。设两个独立标准高斯信号，第一个模态只见第一个信号，第二个模态同时见到两个信号，每个编码器只能输出一维线性组合。标签由两个信号分别决定，形成四分类任务，第一个信号权重更大。独立训练时两个编码器都只保留共享强信号，第二个信号被丢弃。即使随后使用最优融合分类器，也无法恢复已丢失的信息，融合交叉熵严格偏高。

围绕这一矛盾，本文提出双层条件优化多模态学习方法，简称 BiCOM 。下层固定当前融合头，为每个模态训练辅助编码器副本，以估计当前单模态损失还能下降多少。上层同时更新主编码器与融合头，在降低完整输入损失的同时缩小各模态与估计目标的间隙。随着融合头演化，单模态目标也随之变化，从而把单模态学习与融合质量直接耦合。后文先形式化损失与间隙，再说明交替训练与实验结论成立的前提。

### 共享融合头下的损失与可改进间隙

记第 i 个模态输入为 Xi ，全部输入为 X ，标签为 Y 。每个模态编码器输出特征 Zi ，参数记为 θi ，全部编码器参数记为 Θ 。融合分类器参数与各缺失占位向量统一记为 s ，当只有模态 i 可用时，融合头接收该模态真实特征，其余槽位填占位向量。原文未披露音频采样率帧长与码率等信号规格，仅在冻结探针部分说明融合前每个输入特征为 512 维，因此无法按 1 秒波形逐层列出张量形状，这里以多模态片段为例追踪逻辑路径。

\[\begin{aligned} \displaystyle L_{\mathrm{fuse}}(s,\Theta) \displaystyle=\mathbb{E}\,\ell(h_{\theta_{h}}(Z_{\Theta}),Y), \\ \displaystyle L_{i}(u,s) \displaystyle=\mathbb{E}\,\ell(h_{s}^{(i)}(f_{i}(X_{i};u)),Y), \end{aligned}\]

上式分别定义完整输入损失与单模态损失。前者把全部编码器特征送入融合头并计算期望预测损失，后者固定融合头与占位向量，只把模态 i 的编码器输出放入对应槽位，其余槽位保持占位。u 表示待评估的候选编码器参数，fi 为第 i 个编码器映射，hs 上标表示单模态调用方式。这种写法把单模态预测能力放在同一融合头下度量，而不是各用私有分类器，从而为比较可改进空间提供共同尺度。

\[\displaystyle v_{i}(s) \displaystyle=\min_{u\in\mathcal{D}_{i}}L_{i}(u,s),G_{i}(s,\Theta) \displaystyle=L_{i}(\theta_{i},s)-v_{i}(s).\]

vi 是固定融合头时模态 i 能达到的最低单模态损失，Gi 是当前主编码器损失与该最低值的差，称为间隙。达到 vi 的编码器称为条件最优响应，它依赖当前融合头。独立最优则指编码器与私有分类器联合训练时的最优解，两者目标不同。条件间隙衡量在当前头下还有多少可压缩损失，而独立最优不保证保留融合所需的互补信息，这正是定理反例要区分的关键。

以 CREMA-D 的一个音视频片段为例，音频与视频编码器各输出一个高维向量，缺失时对应槽位填入学习到的占位特征而非训练均值，融合头输出情绪类别分布。在高斯反例中，独立最优的两个一维表示都正比于共享强信号，第二个信号系数为零。改用合适的共享头并令占位为零时，条件最优响应恰好恢复两个原始信号，融合交叉熵达到完整输入下限，两者之差等于被丢弃信号与标签分量的互信息，为严格正数。

### 双层交替如何估计目标并更新主模型

双层形式把两类要求写成嵌套优化。上层在参数域上最小化完整输入融合损失，下层要求每个主编码器参数在当前融合头下最小化自身单模态损失。下层每个模态独立求最小，辅助单模态编码器与主编码器结构相同但参数独立。这种耦合使单模态学习目标随融合头变化，而融合头又根据编码器在完整输入上的表现来选择，两者交替演化。

\[\begin{aligned} \displaystyle\min_{s\in\mathcal{S},\,\Theta\in\mathcal{D}} \displaystyle L_{\mathrm{fuse}}(s,\Theta) \\ \displaystyle\text{s.t.} \displaystyle\theta_{i}\in\operatorname*{arg\,min}_{u_{i}\in\mathcal{D}_{i}}L_{i}(u_{i},s),\quad i=1,\ldots,m. \end{aligned}\]

上式中约束要求主编码器处于下层最优集合，直接求解困难，因此方法将间隙的幂函数加入目标作为惩罚。权重控制各模态强度，指数控制对大幅偏离的敏感度。当指数为 1 且下层损失与融合头无关时，最小值退化为常数，惩罚退化为普通辅助监督。本文取平方惩罚，使梯度按间隙大小自适应缩放，间隙越大推动越强，接近目标时影响自然减小，从而更强调偏离大的模态。

\[\Phi_{\rho,p}(s,\Theta)=L_{\mathrm{fuse}}(s,\Theta)+\sum_{i}\rho_{i}G_{i}(s,\Theta)^{p},\]

平方惩罚的直觉在于梯度含有间隙本身作为乘子。间隙大的模态获得更大更新压力，间隙小的模态几乎不受额外干扰。下层实现上每个辅助编码器从主编码器复制初始化，在固定融合头下做 T 步更新，再在当前批量上计算估计间隙。上层固定辅助参数，对主编码器与融合头做一步优化，梯度需同时考虑融合损失与间隙项对共享头的依赖。

\[\begin{aligned} \displaystyle\nabla_{s}\Phi_{\rho,2} \displaystyle\approx\!\!\nabla_{s}L_{\mathrm{fuse}}\!+\!2\sum_{i=1}^{m}\rho_{i}G_{i}\left[\nabla_{s}L_{i}(\theta_{i},s)\!-\!\partial_{s}L_{i}(u_{i},s)\right] \\ \displaystyle\nabla_{\theta_{i}}\Phi_{\rho,2} \displaystyle\approx\!\!\nabla_{\theta_{i}}L_{\mathrm{fuse}}+2\rho_{i}G_{i}\nabla_{\theta_{i}}L_{i}(\theta_{i},s). \end{aligned}\]

上式为平方惩罚下近似梯度，方括号内为当前损失对共享头的梯度减去辅助损失对共享头的偏导，主编码器梯度则为融合梯度加上间隙加权的单模态梯度。算法在下层估计与上层更新之间循环，直至达到终止条件。推理时若某模态缺失，BiCOM 使用学习到的占位特征，其余基线使用训练集均值特征。CREMA-D 采用惩罚系数 1 与内层步数 5 ，Kinetics-Sounds 采用系数 3 与步数 1 ，其余 3 基准内层步数均为 1 。

### 半数样本缺失一模态时的融合表现

本节先说明缺失评测的公平性前提。5 个数据集权重相等计算平均宏平均 F1 ，单位为 % ，结果为 5 个随机种子 999 至 1003 的均值与样本标准差。每个数据集内所有方法使用相同数据与编码器结构，超参数经验证集网格搜索选择，检查点按验证分数确定。平均值对 5 个数据集等权，避免样本量大的数据集主导结论。

#### 缺失构造与填充对照

缺失模式为随机抽取半数测试样本并均匀去掉其中一个模态，同一数据集内所有方法与种子使用相同缺失图案。具体做法是从 \(N\) 个测试样本中无放回抽取半数，抽取时固定掩码种子为零，再为每个抽中样本均匀选择一个待移除模态，其余样本保持完整。BiCOM 与模态随机丢弃使用学习到的缺失特征，其余方法用训练集均值特征填充，融合头在缺失位置接收相应占位向量。

| Method | CREMA-D | Kinetics-Sounds | MOSI | UR-Funny | AV-MNIST | Average |
| --- | --- | --- | --- | --- | --- | --- |
| Joint | 64.19 ± 0.90 | 47.28 ± 1.41 | 62.56 ± 1.58 | 60.24 ± 1.78 | 61.85 ± 0.21 | 59.22 |
| Multi-Loss | 67.46 ± 2.02 | 51.14 ± 1.44 | 62.39 ± 2.65 | 60.73 ± 1.59 | 61.89 ± 0.34 | 60.72 |
| MIMO | 66.22 ± 1.35 | 54.14 ± 0.90 | 61.95 ± 1.16 | 61.22¯±1.15 | 61.53 ± 0.29 | 61.01 |
| MLA | 65.12 ± 1.66 | 51.35 ± 1.86 | 60.11 ± 3.65 | 59.63 ± 0.91 | 61.70 ± 0.24 | 59.58 |
| MMPareto | 68.79¯±1.28 | 50.99 ± 0.86 | 62.26 ± 2.52 | 59.99 ± 0.26 | 62.14 ± 0.22 | 60.83 |
| MLGM | 68.19 ± 2.41 | 49.73 ± 1.18 | 63.03¯±1.25 | 60.69 ± 1.18 | 61.91 ± 0.38 | 60.71 |
| OGM-GE | 62.39 ± 1.63 | 47.91 ± 1.52 | 62.49 ± 0.81 | 61.04 ± 1.00 | 61.85 ± 0.47 | 59.14 |
| Modality dropout | 66.07 ± 2.50 | 50.62 ± 1.33 | 63.36 ± 1.47 | 60.57 ± 1.43 | 62.86¯±0.11 | 60.70 |
| BiCOM | 71.24 ± 1.00 | 53.07¯±0.98 | 62.60 ± 0.88 | 62.84 ± 0.61 | 63.02 ± 0.21 | 62.55 |

表中 BiCOM 平均为 62.55% ，次优 MIMO 为 61.01% ，高出 1.54 个百分点。分列看 BiCOM 在 CREMA-D 、UR-Funny 和 AV-MNIST 列第一，在 Kinetics-Sounds 列第二，在 MOSI 列第三。CREMA-D 上 BiCOM 为 71.24% ，比最接近的 MMPareto 高 2.45 个百分点。Kinetics-Sounds 与 MOSI 是例外，分别由 MIMO 与模态随机丢弃领跑。UR-Funny 领先次优 1.62 个百分点但校正后未达显著阈值，AV-MNIST 与模态随机丢弃差距同样不显著，因此平均最优不能理解为每列显著最优。

#### 重叠集合的直观变化

下段用韦恩图直观展示单模态正确集合的变化。左列为联合训练，右列为 BiCOM ，实线圆表示音频正确集合，虚线圆表示另一模态正确集合，重叠为双模态各自单独均正确，下方标注双错数量。3 个数据集样本量分别为 744 、2,594 与 10,000 ，圆面积与交叠按统一尺度绘制，便于比较重叠扩大与双错缩小。缺失槽位在该图中按各自方法填充，BiCOM 用学习占位，其余用训练均值。

[![原论文 Figure 1：BiCOM improves prediction from individual modalities.](https://arxiv.org/html/2612.05004v1/intro_correctness_shaded.svg)](https://arxiv.org/html/2612.05004v1/intro_correctness_shaded.svg)

*论文图 1：三数据集单模态正确集合韦恩图，左为联合训练右为 BiCOM ，重叠为双侧各自正确（原论文 Figure 1）。*

像素显示 3 组重叠均明显扩大。CREMA-D 重叠从 150 增至 296 ，双错从 139 降至 95 。Kinetics IEMF31 重叠从 144 增至 329 ，双错从 1,276 降至 1,079 。AV-MNIST 重叠从 1,982 增至 2,738 ，双错从 2,093 降至 1,992 。同时可见例外，CREMA-D 音频单侧从 240 降至 146 ，说明增长主要来自双侧同时正确，而非每个单侧都增加，因此不能表述为所有区域全面高于。

跨种子均值与 Holm 校正结果进一步限定显著性，缺失结论依赖学习占位与均值填充的对照设定。在 AV-MNIST 上 BiCOM 显著优于 7 个常规基线，但与模态随机丢弃的差异校正后未达阈值。在 UR-Funny 上领先幅度同样未通过校正显著性检验。这些限定表明平均最优描述的是等权平均下的排序，而非每列都显著分离，解读时须同时报告例外列与校正结果。

### 完整输入与纯单模态输入下的表现

完整输入评测沿用相同 5 种子与验证选检查点流程，MOSI 先按视频分组做五折选择再按中位轮数在原始训练集重训，其余任务按验证分数选检查点。评测指标仍为测试宏平均 F1 ，单位为 % ，平均对 5 个数据集等权。完整输入评测均使用真实多模态特征，因此更直接反映融合头质量，缺失时填充方式差异在此不再起作用。MOSI 将原始训练与验证合并后按来源视频分组交叉验证，BiCOM 取 5 个选中轮数的中位值重训，其余方法同样按各自中位轮数执行。

#### 完整输入的平均表现

下表汇总完整输入条件下 9 种方法在 5 个数据集上的测试宏平均 F1 ，数值为 5 个种子的均值与样本标准差，平均列对 5 个数据集等权计算，表中粗体与下划线分别标示每列第一与第二。完整输入评测均使用真实观测特征，不涉及缺失填充方式差异，因此更直接反映融合头与编码器的联合质量，阅读时可先看平均列再回看各数据集列的排名分布，判断 BiCOM 是否在各列保持前二以及优势来源。

| Method | CREMA-D | Kinetics-Sounds | MOSI | UR-Funny | AV-MNIST | Average |
| --- | --- | --- | --- | --- | --- | --- |
| Joint | 75.73 ± 1.57 | 57.64 ± 1.46 | 69.59 ± 1.40 | 61.45 ± 1.23 | 71.68 ± 0.25 | 67.22 |
| Multi-Loss | 76.99 ± 1.65 | 60.79 ± 0.97 | 69.22 ± 2.59 | 62.02 ± 1.76 | 72.01 ± 0.30 | 68.21 |
| MIMO | 77.27 ± 1.55 | 63.10 ± 0.93 | 68.68 ± 1.41 | 62.71¯±1.86 | 72.07 ± 0.21 | 68.77 |
| MLA | 72.42 ± 1.23 | 58.89 ± 1.75 | 66.38 ± 4.82 | 60.77 ± 0.96 | 70.40 ± 0.17 | 65.77 |
| MMPareto | 76.72 ± 1.82 | 60.91 ± 0.96 | 69.07 ± 3.00 | 61.39 ± 0.94 | 72.01 ± 0.21 | 68.02 |
| MLGM | 79.16 ± 2.14 | 59.95 ± 0.32 | 70.86 ± 1.65 | 61.61 ± 1.06 | 71.87 ± 0.27 | 68.69 |
| OGM-GE | 73.37 ± 1.53 | 57.79 ± 1.42 | 69.60 ± 1.11 | 61.98 ± 1.26 | 72.11¯±0.32 | 66.97 |
| Modality dropout | 74.22 ± 1.40 | 59.93 ± 0.80 | 70.37 ± 1.79 | 61.31 ± 0.81 | 71.93 ± 0.18 | 67.55 |
| BiCOM | 78.41¯±1.37 | 62.42¯±1.03 | 70.68¯±1.01 | 64.26 ± 0.59 | 72.14 ± 0.36 | 69.58 |

表中 BiCOM 平均为 69.58% ，次优 MIMO 为 68.77% ，是唯一在 5 个数据集均进入前二的方法。分列看 BiCOM 在 UR-Funny 与 AV-MNIST 列第一，在其余三列列第二。CREMA-D 上 MLGM 以 79.16% 居首，BiCOM 以 78.41% 次之。Kinetics-Sounds 上 MIMO 以 63.10% 居首，BiCOM 以 62.42% 次之。MOSI 上 MLGM 以 70.86% 居首，BiCOM 以 70.68% 次之。UR-Funny 上 BiCOM 比 Joint 高约 2.82 个百分点，原文按未舍入分数计算，Holm 校正后差异显著。

3 数据集的训练记录进一步说明条件可比性。BiCOM 在 MOSI 、UR-Funny 与 AV-MNIST 上内层步数均为 1 ，惩罚权重分别为 3 、10 与 20 。内层学习率按模态分别设置，MOSI 音频与文本为 300 与 3 ，UR-Funny 音频、视频与文本为 10 、30 与 3 ，AV-MNIST 音频与视频为 10 与 10 ，单位均为 \(10^{-5}\) 。所有方法在同一固定测试划分上用 5 个种子重复，搜索轮数与最终模型分开计数，保证选择与重训流程一致。

#### 纯单侧输入与冻结探针的对照

下表转向纯单模态输入，先用训练好的融合头只给一个模态，缺失槽位按各自方法填充，再用冻结编码器另训线性探针以区分头利用与表示质量。CREMA-D 纯单模态结果行覆盖 9 种方法，列为音频单侧与视频单侧，数值为 5 种子均值与标准差。融合头评测时 BiCOM 用共享头与学习占位，MIMO 用训练好的辅助头，其余方法用训练均值填充缺失特征。

| Method | Audio only | Video only |
| --- | --- | --- |
| Joint | 51.43 ± 2.02 | 46.89 ± 2.55 |
| Multi-Loss | 53.81 ± 3.82 | 57.72 ± 3.49 |
| MIMO | 51.76 ± 1.72 | 54.56 ± 3.69 |
| MLA | 53.38 ± 3.37 | 55.93 ± 3.50 |
| MMPareto | 55.78 ± 2.01 | 60.02 ± 2.40 |
| MLGM | 49.71 ± 5.74 | 59.18 ± 3.84 |
| OGM-GE | 47.23 ± 3.61 | 45.66 ± 2.25 |
| Modality dropout | 54.44 ± 4.83 | 57.10 ± 1.10 |
| BiCOM | 60.31 ± 1.35 | 65.85 ± 1.47 |

表中 BiCOM 音频单侧为 60.31% ，视频单侧为 65.85% ，两列均为最高，分别比同列次优高 4.53 与 5.83 个百分点。Joint 两列仅为 51.43% 与 46.89% ，差距明显。UR-Funny 音频单侧 BiCOM 为 52.95% ，Joint 为 33.39% ，高出 19.56 个百分点，远大于完整输入时约 2.82 个百分点的增益。AV-MNIST 音频单侧 BiCOM 为 42.19% ，Joint 为 36.96% ，MIMO 为 31.46% ，而三者冻结音频探针接近，表明差异主要来自融合头对单模态的利用而非编码器线性可分性本身。

下图为冻结 CREMA-D 编码器的线性探针分布，圆点为音频均值，方块为视频均值，横线为样本标准差，方法按每种子取双模态较低分再平均后的弱侧分数排序，最右两列给出该弱侧均值与相比 Joint 的增益，单位均为百分点。该排序突出短板模态，避免被强模态掩盖。探针在未缩放的训练特征上另训分类器，候选集合为 0.01 、0.1 、1 与 10 ，验证宏平均 F1 选优，取值相同时取较小者，编码器参数冻结不变。

[![原论文 Figure 3：Linear probes on frozen CREMA-D encoders.](https://arxiv.org/html/2612.05004v1/CREMAD_probe.svg)](https://arxiv.org/html/2612.05004v1/CREMAD_probe.svg)

*论文图 3：冻结 CREMA-D 编码器线性探针均值与标准差，方法按弱侧分数排序（原论文 Figure 3）。*

像素显示 BiCOM 音频 60.38% 与视频 66.22% 均为两列最高，弱侧为 60.38% ，相比 Joint 的 55.17% 高 5.21 个百分点。次优 MLGM 弱侧为 59.33% ，Multi-Loss 视频达 65.42% 但音频仅 58.57% ，弱侧受限。Joint 视频仅 55.24% ，音频 57.37% ，弱侧最低。结合训练融合头结果看，BiCOM 不仅编码器探针占优，融合头单侧利用的增幅更大，支持双层目标同时改善表示与头利用的判断。但 MOSI 弱侧与 Kinetics 视频单侧仍存在 BiCOM 非最优的情况，须与平均结论并列理解。

### 目标估计与惩罚形式的消融证据

为验证双层估计的必要性，本文在相同训练程序与融合结构下比较固定目标与双层目标，两种变体均用对数求和指数聚合并经验证调参，固定目标来自单独训练的掩蔽单模态模型，双层目标由辅助编码器在当前共享头下估计并截断负间隙。下表为完整输入测试宏平均 F1 ，单位为 % ，附配对增益、配对 95% 置信区间与 5 种子中改善的种子数。双层变体在外层同时微分辅助损失对共享参数的影响，固定变体则在多模态训练全程保持目标不变。

| Method | CREMA-D | Kinetics-Sounds |
| --- | --- | --- |
| Fixed targets | 71.48 ± 2.57 | 60.05 ± 0.45 |
| Bilevel targets | 74.21 ± 1.51 | 62.17 ± 0.91 |
| Full BiCOM | 78.41 ± 1.37 | 62.42 ± 1.03 |
| Paired gain (pp) | +2.74 | +2.12 |
| Paired 95% CI | [0.66, 4.81] | [1.14, 3.10] |
| Seeds improved | 5/5 | 5/5 |

表中双层目标在 CREMA-D 从 71.48% 升至 74.21% ，配对增益按未舍入分数为 2.74 个百分点，区间为 0.66 至 4.81 ，5 种子全部改善。Kinetics-Sounds 从 60.05% 升至 62.17% ，增益为 2.12 个百分点，区间为 1.14 至 3.10 ，同样 5 种子全部改善。完整 BiCOM 进一步采用平方惩罚，达到 78.41% 与 62.42% ，表明目标估计与惩罚形式均有贡献，不能将全部增益归于其中一项。种子特异固定目标对照中 Kinetics 增益稳定，CREMA-D 增益降至 1.14 个百分点且区间跨零，说明固定目标构造方式会影响结论强度。

#### 惩罚形式与超参取值的依据

平方惩罚在 CREMA-D 完整输入上为 78.41% ，线性惩罚为 75.11% ，对数求和指数为 74.21% ，5 种子均以前者最高，支持平方项对大间隙加压而近目标时减压的直觉。平方项梯度按 2 倍权重与当前间隙的乘积缩放，间隙越大对外层编码器与共享头的修正越强，接近目标时影响自然衰减。超参扫描显示 T 为 5 时验证宏平均 F1 从系数 0.3 的 75.97% 升至系数 1 的 80.28% ，系数 3 时基本持平。固定系数 1 ，T 为 3 、5 、10 的验证分数分别为 79.22% 、80.28% 与 80.05% ，3 种子对照中 T 为 5 均优于 T 为 10 。

另一固定头重训诊断显示 BiCOM 在同预算下单编码器可再降损失最小，提示其编码器更接近当前头下的条件最优。该诊断固定融合头与缺失特征，复制单个编码器并用相同批量顺序做两轮随机梯度下降，候选包含起点、每 100 步与终点，以起点保持交叉熵减去最低保持交叉熵衡量可再降幅度。在 4 个数据集与模态组合上 BiCOM 的平均再降幅度均为最小，相对起点比例同样在 3 组中最小，表明剩余可改进空间较小。

#### 非最优与不确定性的边界

也存在不占优与不确定之处。Kinetics-Sounds 上 BiCOM 视频单侧与弱侧低于 MIMO 对照，MOSI 冻结探针上 BiCOM 弱侧为 34.29% ，低于 Multi-Loss 的 44.97% 。种子特异固定目标对照中 CREMA-D 仅 3 种子改善。UR-Funny 缺失下领先次优 1.62 个百分点但校正后未达显著阈值，AV-MNIST 与模态随机丢弃的差距校正后同样不显著。这些结果限定了平均最优的适用范围，表明双层方法并非在每个模态与每个数据集上都带来显著分离。

### 假设边界复现核对与选型建议

理论部分的分离结论依赖较强设定。反例限定一维线性表示与无偏置线性 Softmax 私有头，共享头族被假设包含特定零占位头，损失有限且最小可达。风险分解要求乘积头与有限类别，平方情形要求不同模态映射到正交输出子空间。惩罚可行性另需强凸与唯一响应假设，仅用于惩罚分析，不是对神经编码器的断言。定理说明独立最优可能丢弃互补信息，但不保证训练一定收敛到好的共享头，也不比较有限惩罚下偏离独立最优的各种目标。

部署代价与未验证范围同样明确。下层每轮需为每个模态复制编码器并做 T 步更新，训练成本随模态数与 T 线性增长，原文 CREMA-D 用 T 为 5 ，其余 3 基准用 T 为 1 。推理时 BiCOM 用学习到的缺失特征，其余基线用训练集均值填充，这一差异是缺失评测公平性的一部分，实际系统需配套保存占位向量。评测仅覆盖半数样本缺一模态与全缺单侧等模式，未涉及多模态同时严重噪声、采样率变化与流式延迟，原文也未披露延迟吞吐与显存占用。人工听测缺失，仅用宏平均 F1 与神经代理式探针评估，情绪与幽默标签也不应视为对个体状态的可靠度量。

复现核对需区分三件事。附录给出完整证明、超参记录、逐种子结果与显著性细节，可用于核对数值与选择流程。已验证的资源身份记录中没有处于可用状态的资源，因此不得声称代码、模型或数据已公开或当前可用，硬件型号与训练耗时原文也未披露。选型上若测试缺失比例高且需用同一融合头处理单侧输入，双层目标与平方惩罚值得优先尝试。若完整输入为主且计算预算紧张，可先试辅助监督或模态随机丢弃，并在验证集上比较弱侧分数而非仅看平均融合分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率步长码率前瞻延迟与 RTF ，仅说明融合前每个输入特征为 512 维，缺失时使用学习到的占位特征填充
- **训练与评测数据**：CREMA-D 6,028 训练 670 验证 744 测试，Kinetics-Sounds IEMF 31 类 13,295 训练 1,477 验证 2,594 测试，MOSI 文本加音频 1,283 训练加 214 验证合并做五折选择 686 测试，UR-Funny 音频加视频加文本，AV-MNIST 54,000 训练 6,000 验证 10,000 测试，种子为 999 至 1003
- **算力与训练耗时**：原文未披露 GPU CPU TPU 型号数量与训练耗时，仅披露优化器批量与轮数预算，CREMA-D 与 Kinetics-Sounds 外层批量为 32 且预算为 20 轮
- **核心超参数与配置**：AdamW 优化，批量 32 ，CREMA-D 外层编码器与头学习率为 3 乘 10 的负 4 次方与 3 乘 10 的负 5 次方，内层音频与视频学习率为 10 的负 4 次方与 3 乘 10 的负 4 次方，惩罚系数 1 且内层步数 5 ，其余基准学习率与惩罚经验证网格选择
- **推理速度与部署开销**：原文未披露延迟吞吐显存参数量与 RTF ，推理时 BiCOM 与模态随机丢弃使用学习到的缺失特征，其余方法使用训练集均值特征，MLA 保留熵加权融合
- **开源产物与协议状态**：原文未披露
- **附录与补充材料要点**：附录 A 给出平方损失与交叉熵分离证明风险分解与惩罚可行性分析，附录 B 给出对照实现与配对检验，附录 C 给出正确集合计数，附录 D 给出固定头重训与固定目标对照，附录 E 给出五数据集选择轮数逐种子分数与 Holm 校正结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.05004v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以当前融合头设定单模态可达目标并用平方惩罚耦合融合损失，给出交替更新与梯度近似的完整双层流程。

- 核心优势：以独立高斯反例形式化证明独立最优仅保留共享信号而丢弃互补信息，差距等于互信息I(Y2,ξ2)。

- 核心优势：在5个公开基准对比8种基线共9行并报告5种子均值标准差，缺失与完整平均均最高且含双层目标与惩罚选择的直接消融。

- 主要短板：缺失评测中BiCOM与模态丢弃用学习特征而其余基线用训练集均值补齐，且UR-Funny校正后p=0.124未达到显著。

- 主要短板：每轮需为每模态训练辅助编码器带来额外代价，但原文未提供任何延迟吞吐显存功耗实测故工程实测缺失。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
