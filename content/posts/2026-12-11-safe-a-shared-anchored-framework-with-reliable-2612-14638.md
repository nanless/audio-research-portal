---
title: "SAFE: A Shared-Anchored Framework with Reliable Residual Correction for Incomplete Multimodal Learning"
date: 2026-12-11
draft: false
tags: [多模态情感极性分析, 多模态学习, 音视频, 模型融合]
categories: [论文速递]
description: "针对任意非空缺失组合下稳定预测与互补信息保留难以兼得的问题，SAFE 以共享表示构建预测锚定并将观测到的特异预测作为门控残差校正，在脑肿瘤分割与情感和数字分类基准上取得一致提升，代价是双分支编解码带来的中等参数与计算开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14638"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SAFE 以共享锚定与可靠残差校正应对任意缺失模态"
paper_digest_original_title: "SAFE: A Shared-Anchored Framework with Reliable Residual Correction for Incomplete Multimodal Learning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14638v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14638v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14638v1.pdf"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"method","id":"method.model-combination","label":"模型融合"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对任意非空缺失组合下稳定预测与互补信息保留难以兼得的问题，SAFE 以共享表示构建预测锚定并将观测到的特异预测作为门控残差校正，在脑肿瘤分割与情感和数字分类基准上取得一致提升，代价是双分支编解码带来的中等参数与计算开销。"
paper_digest_reader_sections: [{"heading":"任意缺失组合下稳定预测与互补保留难以兼得的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SAFE 以共享锚定加残差校正组织双分支预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享中心对齐与模态判别如何实现解耦与缺失估计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"共享引导门控与双重可靠性约束如何筛选残差","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"分割与分类基准上完整与缺失设置的一致提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分支消融、门控约束消融与开销敏感性验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University"],"name":"Jiange Wang"},{"affiliations":["National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University"],"name":"Xueqing Yu"},{"affiliations":["Yuan Pei college, Peking University"],"name":"Zihan Xu"},{"affiliations":["National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University"],"name":"Yinan Luo"},{"affiliations":["International Curriculum Center, The High School Affiliated to Renmin University of China"],"name":"Canran Cui"},{"affiliations":["National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University","National Biomedical Imaging Center, Peking University","Beijing Key Laboratory of Innovative & Transformable Warning and Intervention Technologies for Drug-Resistant Pathogens"],"name":"Tingting Jiang"}]
paper_digest_abstract_sha256: "c0471d9c172e3847c96a92646c14f3a511847477f3f152adec6629761033b5c1"
paper_digest_sidecars: {"citation.bib":{"sha256":"d5993a7a60d0a075bd72cbbba954fadfaf4750206b367c7eec42243e9e18875e","url":"/audio-research-portal/client/papers/2026-12-11/2612-14638/citation.bib"},"citation.json":{"sha256":"33abce3dcab34a18094dfce92992cf27559ad655a9f8b1e32b64453f3b6100e3","url":"/audio-research-portal/client/papers/2026-12-11/2612-14638/citation.json"},"citation.ris":{"sha256":"e21ca7a4186aaf76f2ec55e71912966e3dd9d2704f610baf143c8133c7944cc5","url":"/audio-research-portal/client/papers/2026-12-11/2612-14638/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f68ce926c39905c32c19aae7b88942319f759a3cb58a6494e6cf9f288202ffe0","url":"/audio-research-portal/client/papers/2026-12-11/2612-14638/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "05b276978eeede8c995082a301ca4065728f83d247443dffeb36b5adbe0aa3fa"
paper_digest_api_reader_plan_sha256: "b6a67366c5d537736a9bb8b8b93782808da9c24f5cec6bba86f028af52d9066d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c3f1022499d576953c4aec5711ccb30e63f302d86cf4d73701871dc2f16430be"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "5ef43bc8693def98b759425c400cb700a3375de6b6a7fd626c2e3b4aacda39da"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f8eb5c77065aea8f964795c3b7aa1048e83c9b9b957bdd5946acaad335a20abc"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "da323a68e44e5a3dd859760c96cf84b5fcaa45b63a21e193bc8dd6556f73b330"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SAFE 以共享锚定与可靠残差校正应对任意缺失模态

> 英文题目：*[SAFE: A Shared-Anchored Framework with Reliable Residual Correction for Incomplete Multimodal Learning](https://arxiv.org/abs/2612.14638v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Jiange Wang：National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University
- Xueqing Yu：National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University
- Zihan Xu：Yuan Pei college, Peking University
- Yinan Luo：National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University
- Canran Cui：International Curriculum Center, The High School Affiliated to Renmin University of China
- Tingting Jiang：National Engineering Research Center of Visual Technology, State Key Laboratory for Multimedia Information Processing, School of Computer Science, Peking University；National Biomedical Imaging Center, Peking University；Beijing Key Laboratory of Innovative & Transformable Warning and Intervention Technologies for Drug-Resistant Pathogens

## 📌 核心摘要

**问题与瓶颈：** 不完整多模态学习要求在任意非空缺失组合下保持稳健预测，输入为同一or样本的多路观测与二值观测掩码，输出为分类标签或逐体素分割图。基于填补的路线假设缺失模态可由观测模态完整推断，但特异信息未必可恢复，强行重建易引入看似合理却与样本不一致的证据。免填补路线则在跨缺失组合的表征稳健性与互补信息保留之间摇摆，过分强调一致会抑制特异线索，全部保留又会放大分布偏移。已有解耦共享与特异表征的方法多同等融合两类表征，未明确区分其预测角色。

**思路与架构：** SAFE 将共享与特异表征赋予不对称预测角色，共享表征做稳定预测锚，特异预测只做残差校正且缺失时直接省略。每路观测模态并行编码为共享表征与特异表征，样本内观测共享表征的均值构成共享中心，缺失模态的共享表征直接以该中心估计并与观测值拼接融合，经共享头得到预测锚。每个观测特异表征经各自预测头得到候选预测得分，融合共享表征投影为查询、特异表征投影为键并做逐元相乘后经轻量多层感知机与 Sigmoid 得到可靠性门控，缺失模态门控强制为零，加权求和形成残差并与预测锚相加。方向一致约束惩罚与共享误差同向的校正，下界约束惩罚使任务损失劣于共享锚的过度校正。训练分两阶段，先单模态预训练初始化两路编码器，再联合优化全部组件，推理要求每样本至少一路模态可用。

**实验与代价：** 在 BraTS2020 全部 15 种非空组合平均的 Dice 得分（%）上，SAFE 在全瘤区为 87.71%，瘤芯区为 79.90%，增强瘤区为 62.91%，原文报告分别高于最强基线 1.29、2.44 和 1.26 个百分点，45 组比较中 33 组第一且全部前二。在 CMU-MOSI 平均准确率（%）上为 67.28%，高于 SimMLM 的 65.67%，在 avMNIST 上为 95.82%，高于 94.97%，两处平均提升分别在双侧配对符号翻转置换检验下显著，p 值为 0.0078 和 0.016。组件消融显示 BraTS 三区平均 Dice 从仅骨干的 69.51% 经共享分支升至 71.78%，加入特异分支直接平均至 74.27%，再加入可靠融合至 76.84%。代价上 BraTS 配置参数量为 152.693 M 与 584.004 GFLOPs，高于 SimMLM 的 124.789 M 与 466.497 GFLOPs 但低于 ShaSpec 的 187.708 M 与 689.411 GFLOPs，原文仅报告参数量与计算量而未实测延迟与吞吐。

**边界与导览：** 结论成立前提是每样本至少一路模态可用，训练以随机丢弃模拟缺失并将不可见输入置零，评测限于 BraTS2020、CMU-MOSI 与 avMNIST 的固定划分与掩码协议，未覆盖全缺失、真实采集偏移或临床部署。定性可视化显示跨缺失组合肿瘤位置与结构总体稳定，严重缺失下局部边界有细微变化。值得深读的是共享中心均值估计在强缺失下何以避免分布偏移，以及门控与双重可靠性约束如何在保留互补证据的同时守住共享锚下限，相关超参数、门控统计与效率分析见正文与附录。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 任意缺失组合下稳定预测与互补保留难以兼得的矛盾

不完整多模态学习要求单个模型在任意非空观测子集下保持可靠预测。以脑肿瘤分割为例，同一受试者可能仅有 T2 单模态，也可能具有 4 种磁共振模态，模型不能为每种组合单独训练。情感分类与视听数字分类同样存在文本、音频或视觉缺失的情况，测试时缺失模式事先未知，训练时完整样本比例也有限。

基于补全的路线试图从观测模态恢复缺失模态的输入或表征。这类方法隐含假设缺失内容可被完全推断，但多模态信息包含可跨模态迁移的共享部分与各模态独有的特异部分。特异部分按定义难以从其他模态可靠恢复，强行补全可能生成看似合理却与当前样本不一致的证据，在医疗等高风险任务中会直接损害可靠性。

免除补全的路线通过随机丢弃、表示稳健化或自适应结构缓解性能下降，但常面临稳健性与信息保留之间的权衡。若过度强调跨缺失模式的一致性，模型会压制有用的特异互补线索。若保留全部观测信息，不同缺失组合带来的分布变化又会使学习与泛化更加困难，难以同时守住稳定性与互补性。

下图将上述矛盾提炼为三组示意，左侧补全特异信息被标记为不可靠，中部保留更多信息与追求稳健表示之间存在双向拉扯，右侧给出本文的非对称分工，值得在进入方法前对照理解。

[![原论文 Figure 1：Comparison of incomplete multimodal learning paradigms.](https://arxiv.org/html/2612.14638v1/Figures/comparison.png)](https://arxiv.org/html/2612.14638v1/Figures/comparison.png)

*论文图 1：缺失模态两类路线与 SAFE 非对称角色对比，左侧补全特异信息不可靠，中部保留与稳健存在权衡，右侧仅估计共享并省略缺失特异（原论文 Figure 1）。*

该示意用实线表示观测模态，用虚线表示缺失模态。图（a）中缺失模态二的共享部分可由模态一估计，但其特异部分被标记为不可靠并打叉。图（b）左侧保留两个模态的共享与特异，右侧压缩为稳健共享，中间以双向箭头标出权衡。图（c）中缺失模态二的特异被省略，仅估计其共享，已观测模态一的共享形成锚定，特异形成残差校正。这种只估计可迁移共享、绝不补全不可恢复特异的设计，正是后文需要追踪的主线。

### SAFE 以共享锚定加残差校正组织双分支预测

SAFE 与最近解耦方法的实质增量在于明确区分预测角色。共享分支承担主要预测通路，特异分支只承担候选残差校正。缺失时仅估计共享表示并省略特异预测，再以共享引导的门控决定是否采纳观测特异的修正。该设计保留了 ShaSpec 等方法的解耦思想，但替换了直接平均或对称融合的做法，新增了方向与下界两项可靠性约束。

以 BraTS2020 的一个受试者为例，输入为 T1、T1ce、T2 与 FLAIR 四个体素块，观测掩码标明哪些模态可用。每个观测模态并行经过共享编码器得到 \(\mathbf{r}^{k}\) 与特异编码器得到 \(\mathbf{u}^{k}\)。观测到的共享表示取均值形成中心并补足缺失位置，再拼接后经共享聚合模块得到 \(\mathbf{f}^{\mathrm{sh}}\)。融合后的共享表示经共享头得到锚定分数，每个观测特异表示经各自特异头得到候选分数，最后门控加权求和形成残差并叠加到锚定上。原文未披露各层通道数与拼接后维度，因此此处只追踪分支拆分与汇合关系而不虚构具体维度。

下图展示了模态一缺失时的完整数据流，左侧为解耦表示学习，右侧为共享引导的可靠融合，阅读时可按从左到右的箭头顺序对照上一段的样本路径。

[![原论文 Figure 2：Framework overview of SAFE under incomplete modalities, illustrated with Modality 1 missing.](https://arxiv.org/html/2612.14638v1/Figures/new_model.png)](https://arxiv.org/html/2612.14638v1/Figures/new_model.png)

*论文图 2：SAFE 整体流程，以模态一缺失为例展示共享估计聚合与特异残差门控汇合为最终预测（原论文 Figure 2）。*

该流程图左侧输入 \(x^{1}\) 至 \(x^{M}\) 分别进入共享编码器与特异编码器。缺失的 \(r^{1}\) 与 \(u^{1}\) 以虚线与叉号表示，其中共享缺失经估计模块得到 \(\tilde{r}^{1}\) 后参与拼接融合，特异缺失则直接标明省略。右侧共享头输出 \(z^{\mathrm{sh}}\)，特异头输出 \(z^{k}\)，门控网络结合融合共享表示与各特异表示计算可靠性分数 \(g^{k}\)，再经乘加形成 \(\Delta z\) 并与锚定相加后映射为最终预测。虚线回路标出特异学习的模态分类监督，整体呈现稳定主干加选择性修正的结构。

不同任务仅改变分数空间与映射方式，下表总结了三数据集的具体形式，表前先说明其作用是统一后续损失与门控的量纲理解。

| Dataset | 𝐳sh,𝐳k,Δ𝐳 | ρ | ℓtask |
| --- | --- | --- | --- |
| BraTS2020 | Voxel-wise logits | Sigmoid | Dice+BCE |
| CMU-MOSI | Scalar scores | Identity | MSE |
| avMNIST | 10-class logits | Softmax | CE |

该表列出各数据集共享锚定、候选残差与聚合残差的含义，以及概率映射与任务损失。BraTS2020 为体素对数几率经 Sigmoid 映射并用 Dice 加二元交叉熵监督，CMU-MOSI 为标量情感分数经恒等映射并用均方误差监督，avMNIST 为十类对数几率经 Softmax 映射并用交叉熵监督。方向约束统一以共享误差的反方向作为修正参考，下界约束则直接比较任务损失，从而在不同量纲下保持相同的可靠性逻辑。

### 共享中心对齐与模态判别如何实现解耦与缺失估计

共享分支的目标是提取跨模态一致的可迁移语义。SAFE 为同一样本构造观测共享表示的均值中心，并以该中心为基准拉近各观测共享表示。中心同时充当缺失模态共享表示的估计值，避免对特异内容做不可靠重建。特异分支则通过模态分类与任务监督保留各模态独有且与任务相关的线索，为后续残差提供候选。

共享中心对齐的计算目标是缩小同一受试者不同模态共享表示之间的差异。其中 \(\mathbf{r}^{k}\) 为模态 \(k\) 的共享表示，\(|\Omega|\) 为观测模态数量，\(\mathbf{c}\) 为观测均值，范数为一阶范数。该目标只在观测集合上平均，不涉及缺失模态的虚构特征。

\[\mathcal{L}_{\mathrm{SCA}}=\frac{1}{|\Omega|}\sum_{k\in\Omega}\left\|\mathbf{r}^{k}-\mathbf{c}\right\|_{1},\]

该式的物理直觉是以样本内均值作为语义公共参考，迫使各模态共享编码器输出相互靠近。若某一模态因采集差异偏离中心，一阶惩罚会将其拉回，从而减少跨模态语义冲突。当所有观测表示完全重合时损失为零，融合后的共享表示对缺失模式不再敏感。若权重过大则可能抹平应保留的模态差异，因此原文以 0.5 的中等权重平衡一致性与表达能力。梯度经由各观测共享编码器回传，推动它们学习可对齐的公共语义。

缺失估计直接复用上述中心而不引入额外生成器。其中 \(m^{k}\) 为二值观测掩码，取值为 1 表示观测，取值为 0 表示缺失，\(\tilde{\mathbf{r}}^{k}\) 为补足后的共享表示。该规则在观测时保持原值，在缺失时以中心填充。

\[\tilde{\mathbf{r}}^{k}=\begin{cases}\mathbf{r}^{k},&m^{k}=1,\\ \mathbf{c},&m^{k}=0.\end{cases}\]

该式的关键在于只估计可迁移的共享部分，从机制上杜绝了对特异细节的幻觉补全。当仅剩单个观测模态时，中心退化为该模态自身表示，估计虽粗但仍保持样本一致性。当观测模态增多时，中心综合多方证据，估计更加稳健。补足后的序列经拼接与共享聚合模块形成统一的融合表示，进而支撑稳定的锚定预测。这一设计使训练与测试的缺失处理方式完全一致。

特异学习以模态分类损失保持身份信息，以辅助任务损失保证预测相关性。分类器若能从 \(\mathbf{u}^{k}\) 准确判别其来源模态，则该表示必然保留了模态独有线索。辅助任务对每个观测特异预测单独施加与主任务相同的监督，防止特异分支保留采集伪影等无关变化。两项损失仅在观测模态上平均，缺失模态不产生梯度，从而在功能上实现共享与特异的分离。

### 共享引导门控与双重可靠性约束如何筛选残差

可靠融合将共享分数作为锚定，将各特异分数作为候选残差。门控网络在融合共享表示的引导下评估每个特异表示的可靠性，缺失模态的门控被掩码强制置零。独立的 Sigmoid 门允许多个可靠特异同时贡献，避免了互斥归一化带来的非此即彼。最终预测为锚定加门控残差，再经任务映射得到概率或分数。

门控先将融合共享表示投影为查询，将各特异表示投影为键，再做逐元素相乘得到交互向量并经轻量网络与 Sigmoid 输出分数。其中 \(\mathbf{Q}\) 与 \(\mathbf{K}^{k}\) 分别为查询与键，\(\mathbf{h}^{k}\) 为交互向量，\(g^{k}\) 为可靠性分数，\(m^{k}\) 为缺失掩码。该分数始终落在零到一之间，缺失时恒为零。

残差聚合将各候选分数按可靠性加权求和，并叠加到共享锚定上。其中 \(\Delta\mathbf{z}\) 为聚合残差，\(\mathbf{z}\) 为最终分数，\(\mathbf{z}^{\mathrm{sh}}\) 为共享锚定，\(\mathbf{z}^{k}\) 为各特异候选。该加法形式使特异只起修正作用，不直接决定主干预测。

\[\Delta\mathbf{z}=\sum_{k=1}^{M}g^{k}\mathbf{z}^{k},\qquad\mathbf{z}=\mathbf{z}^{\mathrm{sh}}+\Delta\mathbf{z}.\]

该式的直觉是把融合问题转化为残差选择问题。门控接近一表示对应特异证据与共享上下文一致且有益，接近零表示证据不可靠或缺失。当全部门控为零时模型退化为纯共享预测，保证了最坏情况下的稳定性。当多个模态均可靠时残差叠加可充分利用互补信息。梯度经由门控与特异头回传，但缺失支路因掩码而阻断，避免了无效更新。

任务监督本身无法指明残差是纠正还是放大了锚定误差。方向一致性约束以分离后的共享误差为参考，惩罚与误差同向的残差。其中 \(\mathbf{d}\) 为共享预测误差，\(\Delta\mathbf{z}\) 为聚合残差，内积为正表示残差沿着误差方向推动预测远离目标。

\[\mathcal{L}_{\mathrm{dir}}=\operatorname{ReLU}\left(\left\langle\mathbf{d},\Delta\mathbf{z}\right\rangle\right).\]

该式的物理含义是只允许与误差反向的修正通过。若残差恰好指向目标方向，内积为负，经修正线性整流单元后损失为零，不产生惩罚。若残差与误差同向，内积为正，损失随对齐程度增大而增大，迫使门控降低权重或调整特异头方向。分离操作阻止该约束削弱共享分支本身，使压力集中于残差的可靠性。当残差为零向量时约束自然满足，对应不修正的最保守选择。

方向正确但幅度过大仍可能使最终预测差于锚定。下界约束直接比较最终任务损失与分离后的锚定任务损失，仅当融合劣化锚定时激活。

\[\mathcal{L}_{\mathrm{lower}}=\operatorname{ReLU}\left(\ell_{\mathrm{task}}(\mathbf{z},\mathbf{y})-\operatorname{sg}\left[\ell_{\mathrm{task}}(\mathbf{z}^{\mathrm{sh}},\mathbf{y})\right]\right).\]

该式的统计口径是任务损失即预测质量，残差幅度必须控制在不劣化锚定的范围内。若最终损失不高于锚定损失，修正线性整流单元输出为零，模型可自由保留有益修正。若最终损失更高，差值部分形成正损失，推动门控收缩或修正特异预测。分离锚定损失防止模型以拉低锚定质量来轻松满足约束，从而守住稳定主干。两项约束相加构成完整的可靠性目标，与最终监督、锚定监督及解耦损失共同优化。

### 分割与分类基准上完整与缺失设置的一致提升

#### 评测协议与公平性前提

评测覆盖分割与分类两类任务。BraTS2020 包含 369 例 4 模态数据，按 219、50 与 100 划分为训练、验证与测试，报告全肿瘤、肿瘤核心与增强肿瘤三区域的 Dice 分数，数值越高越好。CMU-MOSI 包含 2,199 个视频片段，按 1,284、229 与 686 划分，以零为界将情感分数二分为正负类并报告准确率。avMNIST 包含 1,500 对视听样本，按 1,050、150 与 300 划分，报告各缺失子集精度及其平均。所有基线采用相同预处理、划分、掩码协议与主干，BraTS2020 结果在 3 个随机种子上平均，分类结果在 8 个随机种子上平均，显著性采用双侧配对符号翻转置换检验。

#### 分类主结果与缺失稳健性

下表为分类主结果表，表前说明其行列含义以便对照最强收益与代价。

| Dataset | Modality | ShaSpec | DMRNet | SimMLM | SAFE |
| --- | --- | --- | --- | --- | --- |
| CMU- MOSI | {t} | 73.59 | 74.57 | 74.77 | 75.55 |
| CMU- MOSI | {a} | 51.83 | 51.49 | 53.66 | 53.86 |
| CMU- MOSI | {v} | 52.40 | 53.90 | 51.34 | 54.93 |
| CMU- MOSI | {t,a} | 73.93 | 74.78 | 75.46 | 77.01 |
| CMU- MOSI | {t,v} | 73.67 | 74.25 | 74.85 | 76.52 |
| CMU- MOSI | {a,v} | 52.44 | 53.70 | 53.50 | 55.05 |
| CMU- MOSI | {t,a,v} | 74.12 | 75.76 | 76.10 | 78.07 |
| CMU- MOSI | Avg. | 64.57 | 65.49 | 65.67 | 67.28† |
| avMNIST | {a} | 90.04 | 91.08 | 92.75 | 93.75 |
| avMNIST | {v} | 93.25 | 92.38 | 93.42 | 94.58 |
| avMNIST | {a,v} | 98.50 | 98.79 | 98.75 | 99.13 |
| avMNIST | Avg. | 93.93 | 94.08 | 94.97 | 95.82† |

在该展示表的全部可比行中，SAFE 均为最高。CMU-MOSI 平均准确率为 67.28%，高于 SimMLM 的 65.67%，高出 1.61 个百分点。avMNIST 平均准确率为 95.82%，高于 SimMLM 的 94.97%，高出 0.85 个百分点。分行看，即使在缺少主导文本模态的音频加视觉组合上，SAFE 仍以 55.05% 领先，表明其在严重信息损失下保持稳健。平均提升在置换检验下均达到显著水平，对应概率值为 0.0078 与 0.016。该表未包含人工听测，主观评价缺失是解读时需注意的前提，结论仅限于自动准确率口径。

训练期缺失稳健性进一步以不同音频覆盖率验证，测试均采用完整视听输入，下图为分组柱状对比，阅读时先注意纵轴为测试准确率，横轴为训练期音频覆盖率。

[![原论文 Figure 3：Test accuracy on avMNIST under different audio coverage ratios during training.](https://arxiv.org/html/2612.14638v1/Figures/avmnist_audio_coverage.png)](https://arxiv.org/html/2612.14638v1/Figures/avmnist_audio_coverage.png)

*论文图 3：训练期音频覆盖率从百分之五到百分之五十变化时完整输入测试精度的分组柱状对比（原论文 Figure 3）。*

该柱状图横轴为 5%、10%、20%、30% 与 50% 档覆盖率，纵轴为测试准确率，蓝色为 SimMLM，橙红色为 SAFE。在全部五档上橙红色柱均高于蓝色柱，且差距在中等覆盖率下更为明显。当覆盖率极低时两者整体下降，但 SAFE 仍保持领先，说明其能更有效地利用有限的多模态观测。当覆盖率升至 50% 时两者均接近高位，SAFE 仍以微弱优势领先。该现象支持共享锚定在训练缺失下的稳定性，但该图仅覆盖完整测试输入，未评估测试缺失下的对应表现。

#### 分割主结果的要点与代价

分割部分原文完整 Table 1（本精简表未列出）报告全部 15 种非空组合的 Dice 分数。SAFE 在全肿瘤、肿瘤核心与增强肿瘤上的平均 Dice 分别为 87.71%、79.90% 与 62.91%，分别领先最强基线 1.29、2.44 与 1.26 个百分点。在全部 45 组对照中均位列前二，其中 33 组为第一。代表性缺失组合 T1ce 加 T2 上对三区域的领先分别达到 1.16、3.46 与 6.69 个百分点，完整模态下肿瘤核心仍领先 3.66 个百分点。这些数字来自原文正文与完整大表，本节展示的精简表未列出该大表的逐组合细节，引用时需以完整表为准。代价方面，SAFE 的参数与计算量高于轻量方法，后文开销表将给出定量对照。

### 分支消融、门控约束消融与开销敏感性验证

#### 主干分支的增量归因

下表为 BraTS2020 全缺失子集平均的组件消融，表前说明各变体的含义。

| ID | Shared Branch | Specific Branch | Reliable Fusion | WT | TC | ET | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A |  |  |  | 81.83 | 72.28 | 54.41 | 69.51 |
| B | ✓ |  |  | 84.77 | 74.32 | 56.26 | 71.78 |
| C | ✓ | ✓ |  | 86.53 | 77.35 | 58.94 | 74.27 |
| D | ✓ | ✓ | ✓ | 87.71 | 79.90 | 62.91 | 76.84 |

在该展示表的四列指标中，完整模型均为最高。仅保留主干的变体 A 平均为 69.51%，加入共享分支的变体 B 升至 71.78%，进一步加入特异分支并直接平均的变体 C 升至 74.27%，加入可靠融合的完整模型达到 76.84%。从 B 到 C 的提升表明特异互补信息具有独立价值，从 C 到完整模型的提升表明门控残差优于直接平均，验证了非对称角色的有效性。该消融未单独剥离模态分类与任务监督各自的贡献，对特异学习内部的归因仍不完整。

#### 门控与双重约束的分项贡献

下表从直接平均出发逐步加入门控与两项约束，表前说明其比较逻辑。

| Fusion strategy | WT | TC | ET | Avg. |
| --- | --- | --- | --- | --- |
| Direct averaging | 86.53 | 77.35 | 58.94 | 74.27 |
| Gate only | 86.94 | 77.87 | 60.33 | 75.05 |
| Gate + ℒdir | 87.21 | 79.14 | 62.28 | 76.21 |
| Gate + ℒlower | 87.01 | 78.49 | 60.75 | 75.42 |
| Full SAFE | 87.71 | 79.90 | 62.91 | 76.84 |

在该展示表的全部四列中，完整 SAFE 均为最高。仅加门控由 74.27% 升至 75.05%，再加方向约束升至 76.21%，再加下界约束的完整模型达到 76.84%，而仅加下界约束为 75.42%。方向约束的增量大于下界约束，说明纠正方向的显式监督更为关键，下界约束提供互补的幅度保护。两者结合时三区域同时达到最优，表明其作用互补而非重复。该结论限于 BraTS2020 平均口径，未按缺失组合细分约束效果。

#### 表征分布与超参数稳定性

下图为训练集的降维可视化，左图比较共享与特异的分布，右图比较完整与缺失下的融合共享分布，阅读时先对照图例中的形状与颜色。

[![原论文 Figure 5：t-SNE visualization on the BraTS2020 training set.](https://arxiv.org/html/2612.14638v1/Figures/tsne.png)](https://arxiv.org/html/2612.14638v1/Figures/tsne.png)

*论文图 5：训练集表征分布可视化，左图共享混叠而特异按模态分离，右图缺失下融合共享分布保持重叠（原论文 Figure 5）。*

左图中圆形表示共享，三角形表示特异，颜色区分 T1、T1ce、T2 与 FLAIR。4 种颜色的圆形在左侧大面积混叠，表明共享表示跨模态高度重叠。4 组三角形则各自聚集成独立条带，表明特异表示保留了明显的模态身份。右图中蓝色圆点为全模态融合表示，橙红色三角为缺失 T1 时的融合表示，两者在整体云团上相互穿插而无明显整体偏移，支持融合共享对缺失的稳定性。该图为定性分布观察，未给出数值化的分布距离，对极端单模态下的偏移程度仍需谨慎解读。

超参数扫描显示权重在过大或过小时间能下降，最优位于 0.5 与 0.2 附近，整体曲线相对平缓。可靠性分数均值为 0.5317，标准差为 0.3725，范围为从 0.0109 到 0.9929，呈宽分布而非坍缩到常数。与每模态修正收益的排序相关均值为 0.338 且均为正，支持门控分数可作为可靠性指示，但相关强度属于中等，不宜解读为完美预测。

下表为 BraTS2020 相同输入配置下的开销对比，表前说明其比较对象包含任务专用与任务通用方法。

| Metric | SAFE | Sim- MLM | Sha- Spec | UniMR- Seg | PASSION |
| --- | --- | --- | --- | --- | --- |
| Params. (M) | 152.693 | 124.789 | 187.708 | 91.444 | 34.894 |
| GFLOPs | 584.004 | 466.497 | 689.411 | 603.330 | 404.502 |

在该展示表中，SAFE 参数量为 152.693M，计算量为 584.004 GFLOPs。参数量少于 ShaSpec 的 187.708M，计算量少于 ShaSpec 的 689.411 与 UniMRSeg 的 603.330，但重于 SimMLM 的 124.789M 与 PASSION 的 34.894M。结果表明其角色分解带来中等额外开销，而非数量级跃升，性能提升以该开销为代价。该表仅报告单配置下的理论量，未报告延迟、吞吐或显存占用，部署选型时需补充实测。

### 适用边界、复现前提与工程选型建议

SAFE 的核心假设是共享信息可跨模态迁移而特异信息不可恢复。当所有模态高度相关时，共享锚定自然强大。当模态间几乎无共享语义时，中心估计的意义下降，模型退化为依赖单模态特异修正，此时门控的保守收缩虽能保底，但互补收益有限。方法还假设每个样本至少有一个观测模态，全缺失情况不在建模范围内。结论目前仅在三基准与给定划分上验证，缺少人工听测或临床阅片等主观评价，跨中心采集与未见缺失模式的泛化仍未验证。

复现时需区分三件事。数据方面，三数据集划分与掩码协议在原文与附录中交代清晰，完整样本比例分别为 25%、50% 与三分之一，其余均匀分布到各非空子集，缺失输入置零并以掩码指示。训练方面，两阶段流程为先单模态预训练再联合优化，编码器参数用于初始化共享与特异编码器，损失权重固定为 0.5 与 0.2，优化器与轮数按数据集分别设置。公开物方面，原文未提供可确认的代码与权重链接，本次核查也未发现可用资源，因此复现需自行实现，随机种子平均与显著性检验方式应与原文保持一致。

工程上，若任务以缺失稳健为首要目标且能承受中等参数增长，SAFE 的稳定主干加选择性修正是合适的选择。若部署资源极度受限，PASSION 或 SimMLM 等更轻量方法可能更具性价比，此时需接受分割疑难区域或弱模态组合上的精度损失。实际落地前建议在目标采集设备上补测缺失组合的分布偏移、门控分数的校准情况以及真实延迟与显存占用，再决定是否采用该框架。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：BraTS2020 脑肿瘤分割 369 例按 219、50、100 划分为训练验证测试，含 T1、T1ce、T2 与 FLAIR 四种磁共振模态。CMU-MOSI 情感分类 2,199 个视频片段按 1,284、229、686 划分。avMNIST 数字分类 1,500 对样本按 1,050、150、300 划分，图像为 28×28 灰度图，音频为 20×20 梅尔频率倒谱系数谱图。
- **算力与训练耗时**：全部实验在单块 Ascend 910B NPU 上完成，采用 AdamW 与余弦退火策略。BraTS2020 两阶段各训练 150 与 300 轮，CMU-MOSI 各训练 40 与 80 轮，avMNIST 各训练 40 与 80 轮。
- **核心超参数与配置**：共享对齐权重为 0.5， 特异学习权重为 0.2。BraTS2020 批大小为 2， 学习率为 10−4， 损失为 Dice 与二元交叉熵之和。CMU-MOSI 批大小为 32， 学习率为 10−4， 损失为均方误差。avMNIST 批大小为 128， 学习率为 10−3， 隐层维度为 128， 丢弃率为 0.3， 损失为交叉熵。
- **推理速度与部署开销**：BraTS2020 配置下参数量为 152.693M， 计算量为 584.004 GFLOPs， 重于 SimMLM 与 PASSION， 轻于 ShaSpec， 计算量低于 UniMRSeg。推理时单个模型覆盖全部非空缺失组合，无需按组合训练专用模型。
- **开源产物与协议状态**：原文未给出代码、权重、数据或演示页的可用下载链接，本次核查未发现可确认的公开资源，复现需按原文描述自行实现训练与评测流程。
- **附录与补充材料要点**：附录给出三数据集任务映射与损失形式、计算开销对比、可靠融合分项消融、可靠性分数分布与排序相关分析，以及跨全部缺失组合的分割可视化与增强肿瘤区域残差形成过程分析。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14638v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BraTS2020 全部 15 种组合平均 Dice 三区 87.71%、79.90%、62.91% 均为最高，分别超最强基线 1.29、2.44、1.26 个百分点。

- 核心优势：CMU-MOSI 平均 67.28% 超 SimMLM 的 65.67%，avMNIST 平均 95.82% 超 94.97%，双侧配对符号翻转检验 p 为 0.0078 和 0.016。

- 核心优势：组件消融三区平均 Dice 从 69.51% 经 71.78% 至 74.27% 再至 76.84% 单调提升，融合消融证实门控与双约束各自增益。

- 主要短板：45 组比较中 12 组未居第一仅居前二，音频覆盖率曲线未给出具体数值，门控与收益平均 Spearman 相关仅 0.338。

- 主要短板：训练以随机丢弃置零模拟缺失，未验证与真实采集偏移的一致性，缺全缺失与跨中心泛化测试。

- 主要短板：论文中未提及代码、模型权重与数据集链接，未发现可验证官方 HTTPS 资源，独立复现路径缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
