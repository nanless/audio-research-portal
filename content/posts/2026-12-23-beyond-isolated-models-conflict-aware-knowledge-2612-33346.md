---
title: "Beyond Isolated Models: Conflict-Aware Knowledge Reuse for Multimodal Depression Recognition"
date: 2026-12-23
draft: false
tags: [会话抑郁风险筛查, 模型融合, 测试时自适应, 精神健康筛查, 音视频]
categories: [论文速递]
description: "独立训练的文本、文本—语音和视频抑郁识别专家受隐私与源数据不可访问限制时，CASA 通过按低秩适配（LoRA）A/B 因子校准共享强度、只融合低冲突秩通道，并用无标签目标流调整融合系数与 RMSNorm 缩放，把 12 个原生配置的平均 Macro-F1 从 0.5975 提到 0.6319，在 18 个模态扩展配置上以 0.6717 接近有监督参照的 0.6836，但收益依赖共享骨干、冻结投影器与目标侧输入分布。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33346"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多模态抑郁识别中的冲突感知模型复用"
paper_digest_original_title: "Beyond Isolated Models: Conflict-Aware Knowledge Reuse for Multimodal Depression Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33346v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33346v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33346v1.pdf"
paper_digest_version_manifest_sha256: "561ab3562189178aeac00a69ecd41638dae55d1d6af8ba367014a48fde5f893b"
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"application","id":"application.mental-health","label":"精神健康筛查"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "独立训练的文本、文本—语音和视频抑郁识别专家受隐私与源数据不可访问限制时，CASA 通过按低秩适配（LoRA）A/B 因子校准共享强度、只融合低冲突秩通道，并用无标签目标流调整融合系数与 RMSNorm 缩放，把 12 个原生配置的平均 Macro-F1 从 0.5975 提到 0.6319，在 18 个模态扩展配置上以 0.6717 接近有监督参照的 0.6836，但收益依赖共享骨干、冻结投影器与目标侧输入分布。"
paper_digest_reader_sections: [{"heading":"多模态抑郁识别为何受限于孤立模型与参数冲突","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CASA 的锚点—外部专家协作与一次目标适配流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"ACCP 与 CSAP：把共享强度限制在低冲突因子和秩通道","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"各专家独立训练、静态合并与在线双层自适应的边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"原生保持、跨模态扩展与专用监督模型的差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融如何区分冲突先验、通道选择与目标自适应的贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署风险与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["South China University of Technology, Guangzhou, 510641, China","Pengcheng Laboratory, Shenzhen, 518055, China"],"name":"Jiuyi Chen"},{"affiliations":["South China University of Technology, Guangzhou, 510641, China","Pengcheng Laboratory, Shenzhen, 518055, China"],"name":"Mingkui Tan"},{"affiliations":["Pengcheng Laboratory, Shenzhen, 518055, China"],"name":"Hongyang Yu"},{"affiliations":["Shenzhen MSU-BIT University, Shenzhen, 518172,China"],"name":"Runhao Zeng"}]
paper_digest_abstract_sha256: "df7eca2650102b58a267241810a8572a1d0d791d8e1ecc447add90bb971410aa"
paper_digest_sidecars: {"citation.bib":{"sha256":"494a2beae37c6bce776a160ee889c6629f718eba77648cb7cc20a5830cfb488b","url":"/audio-research-portal/client/papers/2026-12-23/2612-33346/citation.bib"},"citation.json":{"sha256":"4c876e11f0ebea79493110df1a309e4dd60c74d17bd37052e31599d9bb437de7","url":"/audio-research-portal/client/papers/2026-12-23/2612-33346/citation.json"},"citation.ris":{"sha256":"012167e5e00f710c8589fd351c45269cfd04e74c02fcb272b7cc45200d3df25d","url":"/audio-research-portal/client/papers/2026-12-23/2612-33346/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"75856a1b5e9532a188272bcce801c4c19135bf736ef444e98e47db5208ca74ca","url":"/audio-research-portal/client/papers/2026-12-23/2612-33346/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a3382dc110860255c80d77065435b1b63bd29d3bfad130de44fa32bfebf3a704"
paper_digest_api_reader_plan_sha256: "f6146e8cc069a775984370acb592dc506ee2dcb2484044b2d1a4b7331a0a34cf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0de77fc4e0e21d47ead8a4b260b995b70c2f9e3621caa3182df3b4dc552b4fa5"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "84b2b797e1ae0fc43b8857cf4a95e70475a6cc31e045e164a85703cf2fb6055f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "84738658317e1492181da2d8dfffc6a72f78c957bd3056dae0ab656f05cf71fc"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f67d2636aa5efb43350a691e2b0897384f65661e734df76b22d26628101dee13"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多模态抑郁识别中的冲突感知模型复用

> 英文题目：*[Beyond Isolated Models: Conflict-Aware Knowledge Reuse for Multimodal Depression Recognition](https://arxiv.org/abs/2612.33346v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical) → [精神健康筛查](/audio-research-portal/papers/?concept=application.mental-health)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Jiuyi Chen：South China University of Technology, Guangzhou, 510641, China；Pengcheng Laboratory, Shenzhen, 518055, China
- Mingkui Tan：South China University of Technology, Guangzhou, 510641, China；Pengcheng Laboratory, Shenzhen, 518055, China
- Hongyang Yu：Pengcheng Laboratory, Shenzhen, 518055, China
- Runhao Zeng：Shenzhen MSU-BIT University, Shenzhen, 518172,China

## 📌 核心摘要

**问题与瓶颈：** 多模态抑郁识别需要联合利用患者叙述中的语言内容、语音声学线索和面部或行为视频线索，但隐私与数据使用限制使不同机构往往只能独立开发模型。常规联邦学习即使不汇集原始数据，仍要求机构参与协同训练和参数聚合，无法直接复用已经完成的检查点。即使各模型共享预训练大语言模型，独立训练的 LoRA（低秩适配，用低秩因子表示对主干权重的增量）在直接合并时仍会产生方向、符号和尺度冲突；只对未经合并的锚点模型做测试时自适应（TTA），也难以稳定产生收益。

**核心思路与方法架构：** 冲突感知共享与适配框架 CASA（Conflict-Aware Sharing and Adaptation）不重新访问源数据，而是把参与者已有模型作为锚点模型，从共享专家池选择外部 LoRA 专家。非对称冲突校准先验（ACCP）分别度量 LoRA 下投影因子 A 与上投影因子 B 的方向、符号和尺度冲突，据此确定锚点与外部专家的初始融合强度；冲突引导的共享—锚点分区（CSAP）把外部秩通道与锚点对齐，只共享冲突最低的部分通道，其余通道在参数层面保留锚点原值。一个目标样本经继承的模态投影器进入共享语言模型后，共享通道分别融合 A、B 因子，未共享通道保持锚点分量；预测前再由双层测试时自适应（Dual TTA）利用无标签目标流更新共享通道融合系数和均方根归一化（RMSNorm）缩放参数，而源 LoRA 因子、通道分区和模态投影器保持固定。

**关键实验与核心代价：** 在 4 个跨场景专家池上，以原始样本级 Macro-F1（按类别宏平均的 F1，越高越好 ↑）评估 12 个原始模态配置，CASA 将未加权均值从原锚点的 0.5975 提高到 0.6319；同一均值口径下，5 个模型合并基线均低于原锚点，其中最高的 ModelCompose 为 0.5325。CASA 在 8 个配置上提高、在其余 4 个配置上保持原值，但并非每个配置都最优：AVEC 2014 的 P3 V 配置中 ModelCompose 为 0.6305，高于 CASA 的 0.6073。18 个扩展模态配置的平均 Macro-F1 为 0.6717，低于使用目标域监督训练的专用模型均值 0.6836，平均差距为 1.19 个百分点，但在其中 9 个配置上超过后者；例如 D-Vlog 的 P2 中，CASA 的原生 V 结果为 0.5406，扩展为 V+T 后提高到 0.8601，高于监督 V+T 模型的 0.8332。消融中，等权平均合并均值为 0.5118，加入 ACCP 与 CSAP 后达到 0.6216，再启用双层 TTA 得到 CASA 的 0.6319；TTA 并非总会增益，在 AVEC 2014 的 P3 V 配置上，静态 ACCP+CSAP 为 0.6305，高于完整 CASA 的 0.6073，而在 P2 T+A 配置上静态组合 0.6795 也略高于完整模型 0.6779。

**适用边界与深读导览：** 结论目前只成立于共享 Mistral-7B 主干、兼容 LoRA 配置、3 专家池和目标端可取得无标签输入的前提，继承自源域的模态投影器保持冻结，在目标分布变化时未必能给出有效表示；AVEC 2014 的 P1 V 从 CASA 原生 0.6124 扩展到 V+T 后降至 0.4945，说明新增模态也可能带来损失。公开数据集上的实验不等于真实多机构临床验证，模型检查点交换也不构成正式隐私保证；给定原文未见推理时延、显存或吞吐成本报告。深读时应重点核查参数几何冲突是否真正对应迁移收益：受控注入实验显示复合冲突与增益的 Pearson \(r\) 为 -0.320、Spearman \(\rho\) 为 -0.227，且高冲突下仍存在正迁移，因此它只能作为软先验而不能当作确定性判据；还需分别阅读原始能力保留与模态扩展，以及 TTA 在不同初始合并质量上的双向作用。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多模态抑郁识别为何受限于孤立模型与参数冲突

抑郁识别任务通常把一段访谈、视频日志或问卷回答映射为是否抑郁的二分类概率。文本记录提供叙述内容，语音承载音量、韵律和发声变化，视频补充面部动态，多种线索在不同场景中的可靠性存在差异。本文使用样本级 Macro-F1 作为主指标：先把同一参与者的片段预测合并成一个样本标签，再对两类 F1 取宏平均；按片段数或训练样本量加权属于另一套汇总口径。

隐私与数据使用限制使不同机构难以汇集原始抑郁数据，模型往往在本地分别训练，形成只支持文本、文本—语音或视频的专家。联邦学习通常要求各机构在训练期间协调多轮本地更新与参数聚合；本文的协作出现在模型训练完成之后，参与者把已有模型作为锚点并放入共享专家池，以借用外部专家，同时保持源数据留在本地、源侧训练停止。这里的操作对象是已训练模型参数，外部输入仅用于目标侧无标签适配，流程上区别于样本检索或反向采样生成数据。每个参与者既可贡献专长，也可从其他模型获益。

困难在于，直接平均或按任务合并独立训练的低秩适配（LoRA）更新会产生干扰。LoRA 的 A、B 两个因子在秩空间中的方向、符号和尺度存在差异，即使所有专家共用预训练大语言模型，强融合也可能破坏锚点原有能力。CASA 因而分别控制三件事：用非对称冲突校准先验（ACCP）决定共享强度，用冲突引导的共享—锚点划分（CSAP）决定共享哪些秩通道，再用双层测试时自适应（Dual TTA；下文简称双层自适应）利用目标流修正融合系数与均方根层归一化（RMSNorm）缩放。

该路线有明确前提：专家需共享同一 Mistral-7B 骨干和兼容的 LoRA 结构，目标模态集合既要有相应源专家支持，也要在目标场景存在可获得的未标注输入流；三专家池之外、异构骨干和真实多医院部署尚属未验证范围。原文同时保留原生能力保持与模态扩展两条评价轴，用于反映不同配置的收益差异，并检查共享通道和归一化缩放对锚点行为的实际影响。

### CASA 的锚点—外部专家协作与一次目标适配流程

CASA 以目标参与者的已有模型为锚点，把另外 2 位专家的 LoRA 因子和所需模态投影器作为外部材料。其目标是在已有锚点基础上，为特定目标场景与输入模态生成合并后再自适应的模型；下面的总览把权重交换、两条静态冲突机制、初始合并和目标侧更新连成完整流程。

![原论文 Figure 2：Overview of CASA. Independently trained experts contribute only their model weights to a shared…](/audio-research-portal/images/papers/2612.33346/figure-2-b9109624b9c40966.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 2）

*论文图 2：CASA 总览：独立专家权重经冲突校准、秩通道划分与目标侧自适应形成合并模型（原论文 Figure 2）。*

总览中的流程边界清楚：各机构贡献模型权重，音频和视频投影器从源专家继承，并在合并阶段保持冻结；ACCP 与 CSAP 先依据权重几何得到共享先验和秩通道集合，形成初始合并模型，随后双层自适应只读取目标侧未标注样本流。输出端同时保留原始模态和扩展模态两条能力轴，便于分别检查能力保持与能力扩展，并辨别两类目标的进展。

#### 锚点、外部专家与两种目标

形式化地，第 \(i\) 个场景由本地数据集 \(D_i\)、已训练专家 \(M_i\)、输入模态集合 \(m_i\subseteq\{t,a,v\}\) 和交互协议描述。目标参与者 0 的原始模型是锚点 \(M_0\)，其余模型组成外部集合。若目标输入仍为原来的 \(m_0\)，任务是在原模态上保持或提升；若目标输入为严格包含 \(m_0\) 的 \(m^+\)，则要用外部专家和继承的投影器支持新增模态。两种目标都用目标场景自己的未标注输入流 \(U_0\) 适配，原文未公开具体分类阈值与温度参数。

与常见的对称多任务合并相比，CASA 的实质增量在于以锚点为中心组织共享，区别于全局平均：TIES-Merging 等先对更新做修剪和符号消解，AdaMerging 用无标签熵调整任务或层权重；CASA 先按 LoRA 的 A、B 因子分别校准锚点权重，再只融合每个模块中冲突最低的部分秩通道，并保留其余锚点通道，模态扩展还要求从源专家继承投影器。这里的所有融合系数都作用在模型参数上，输入样本来自目标侧观察流，流程上区别于从数据库检索外部样本再拼接预测。

#### 一次目标样本的端到端张量流

原文没有披露音频采样率、量化位深、帧长、帧移、码率或音频编码器输出维度，因此分析以原文给出的片段为追踪单位：一条 D-Vlog 的同步 3 分钟片段，或 EATD 的一次问题回答。原始语音和视频先经各自编码器，再由投影器 \(P_{i,a}\)、\(P_{i,v}\) 投到大语言模型的共享嵌入空间，文本则经分词成为词元序列；编码器名称、词元数和共享嵌入维度属于未披露项。进入骨干后，32 个 Transformer 层的查询投影与值投影各挂一个秩为 64 的 LoRA 更新。

在每个需要 LoRA 的线性层，矩阵 \(A\in\mathbb{R}^{r\times d_{\mathrm{in}}}\) 先压缩输入，矩阵 \(B\in\mathbb{R}^{d_{\mathrm{out}}\times r}\) 再把秩 \(r=64\) 的表示映回输出，锚点专家与外部专家的权重更新为 \(\Delta W_i=\alpha_L B_iA_i\)，其中 \(\alpha_L=16/64=0.25\)。在每个投影位点，64 个秩通道分别对应 A 的一行与 B 的一列；CASA 在集合 S 内逐因子加权多个专家，在集合 R 中保留锚点原通道，再把 32 层、两个投影位点的更新送回 Mistral-7B。最后语言模型表示经未详述的识别头输出抑郁概率，适配缓存只影响合并系数和归一化缩放，专家 LoRA 因子与投影器保持冻结。

### ACCP 与 CSAP：把共享强度限制在低冲突因子和秩通道

#### 冲突强度与锚点先验权重

把第 \(\ell\) 层、投影位点 \(k\)、因子 \(p\in\{A,B\}\) 的锚点 LoRA 矩阵记为 \(\theta^p_{0,\ell,k}\)，外部专家 \(i\) 的矩阵记为 \(\theta^p_{i,\ell,k}\)。ACCP 对两者计算三个标量冲突：方向冲突为 \(1-\cos(\operatorname{vec}(\theta^p_{0,\ell,k}),\operatorname{vec}(\theta^p_{i,\ell,k}))\)，任一方范数为零时按原文把余弦置零；符号冲突统计两者至少一方非零的位置中异号元素的占比；尺度冲突为 \(\theta^p_{i,\ell,k}\) 与 \(\theta^p_{0,\ell,k}\) 的 Frobenius 范数之比取绝对值对数，并加入小量 \(\varepsilon\) 保证稳定。

每类冲突先跨外部专家和投影位点按参数数汇总，得到层级的 \(D_{\mathrm{dir}}\)、\(D_{\mathrm{sign}}\)、\(D_{\mathrm{scale}}\)，再按 \(C_{\ell,p}=D_{\mathrm{dir}}+D_{\mathrm{sign}}+0.25D_{\mathrm{scale}}\) 合成为层冲突。跨 32 层时同时取中位数与尾部高冲突层的均值，用标签无关的参考分布第 10、90 百分位归一化并截到 0 到 1 之间，最后经幂次映射成锚点初始权重；冲突越高，锚点保留得越多，剩余权重在 2 位外部专家之间均分。这里输出的是每个因子的一组共享系数先验，用于后续软性加权与筛选，迁移效果仍由目标侧评价决定。

下面的机制示意把两条静态路径并置：上半部分从锚点与外部专家的 LoRA A、B 因子分别计算方向、符号和尺度冲突，再跨层汇总为因子专属的锚点先验；下半部分把每个秩通道写成 B 的列与 A 的行之外积，先与锚点一一匹配，再在所有专家对上评分并决定哪些通道进入共享集合。

![原论文 Figure 4：Detailed mechanisms of ACCP and CSAP.](/audio-research-portal/images/papers/2612.33346/figure-4-949b8859437bd66e.png)

> **图片来源：** 原论文 PDF 第 9 页（含图 4）

*论文图 4：非对称冲突校准与共享—锚点划分：分别处理 A/B 因子的共享强度和秩通道范围（原论文 Figure 4）。*

图中上半部表明 A、B 因子虽然使用同一套流程，却各自得到锚点权重，避免了两个因子被迫同权的假设；下半部展示外部秩通道重排后与锚点对应，冲突最低的 K 个通道进入共享集合 S，其余通道留给锚点保留集合 R。箭头表示计算和选择流程，外部秩通道的语义仍由源专家训练过程决定。

#### 秩通道对齐、划分与融合

CSAP 先把专家 \(s\) 的第 \(q\) 个秩更新写成 \(U_{s,q}=b_{s,q}a_{s,q}\)，其中 \(a_{s,q}\) 是 A 的第 \(q\) 行，\(b_{s,q}\) 是 B 的第 \(q\) 列。独立训练使通道编号本身缺少天然对应，于是对每个外部专家单独做贪心一对一匹配，按 \([1+\cos(a_{0,q},a_{s,q'})\cos(b_{0,q},b_{s,q'})]/2\) 选择尚未匹配且相似度最高的一对，得到与锚点对应的排列。这个步骤只建立几何对应，语义等价仍需另行验证。

对齐后，CSAP 比较所有专家两两之间的秩通道方向差、A/B 因子符号不一致和跨专家对数范数离散度，并加权为通道冲突 \(C_q\)，取冲突最低的 K 个通道组成 S，其余组成 R；\(K=0\) 与 \(K=r\) 分别对应不共享和全共享。A、B 在 S 内用各自系数独立加权，形成 \(\tilde a_q\) 与 \(\tilde b_q\)，而 R 中的 \(a_{0,q}\)、\(b_{0,q}\) 维持锚点原始参数；因此 \(\Delta W_{\mathrm{merge}}=\alpha_L\tilde B\tilde A\) 可以在共享通道中组合不同专家的 A、B 因子，同时保留通道继续使用锚点原始更新。完成后再把目标模态所需投影器附到初始模型。

### 各专家独立训练、静态合并与在线双层自适应的边界

#### 源专家训练与冻结边界

源阶段在 AVEC 2014、D-Vlog 和 EATD 各自的训练划分上独立微调专家，所有专家共用 Mistral-7B 骨干与相同的 LoRA 设定：秩 64、\(\alpha=16\)、有效缩放 0.25、丢弃率 0.05，并作用于全部 32 层的查询和值投影。实验使用单块 NVIDIA A800 GPU（图形处理器）；原文未给出源专家的优化器、学习率、批大小、训练步数或总时长。语音、视频编码器和投影器在后续合并与自适应中明确冻结；源训练时的梯度更新范围仅部分说明，复现时需向作者核实。

进入 CASA 后，专家 LoRA 因子、ACCP 算出的先验、CSAP 确定的 \(S/R\) 划分、继承的模态投影器，以及语音和视频编码器都保持固定。静态阶段只依据权重几何计算冲突；双层自适应阶段执行梯度更新时，可学习参数仅限 S 内每个层和因子的融合系数对数几率，以及骨干 RMSNorm 的缩放参数。识别头沿用现有结构，源数据留在源侧；更新只依赖目标侧未标注输入。

#### 无标签目标流上的双层更新

部署时维护一个因果缓存 \(B_t\)，最多包含当前未标注样本和先前 7 个样本。第一层先从 ACCP 先验初始化各专家的权重，再以每层、每因子的自由参数表示归一化指数函数后的融合系数 \(\pi\)，固定其他参数最小化 \(\mathcal{L}_{\mathrm{pred}}(B_t;\pi)+\lambda_{\mathrm{stay}}\|\pi-\pi^{(0)}\|_2^2+\lambda_{\mathrm{ref}}D_{\mathrm{SKL}}(p_\pi,p_{\mathrm{ref}})\)。其中预测项可由熵最小化、缓存级类别分布正则和权重非零时启用的弱增强一致性组成；固定参考 \(p_{\mathrm{ref}}\) 是初始合并模型 \(M_{\mathrm{init}}\) 对同一输入的输出，对称 KL 散度项约束当前预测靠近该参考。

第二层固定第一层得到的 \(\pi\)，先按 EATA 式规则剔除高熵与预测冗余样本，得到可靠子集，再对这些样本的加权预测熵求梯度，只更新 RMSNorm 的缩放参数；RMSNorm 采用无滑动均值或方差的归一化。原文的实现是每个样本第一层更新 2 步、学习率 \(5\times10^{-3}\)，第二层更新 1 步、学习率 \(1\times10^{-4}\)，先更新融合系数再更新归一化缩放，完成两次更新后才预测当前样本。这个顺序减少了两类参数同时改变造成的干扰，同时每个样本都要做额外梯度步，推理成本高于静态合并；原文尚未报告实时因子（RTF）、首包时延（TTFA）或显存占用等部署指标。

### 原生保持、跨模态扩展与专用监督模型的差距

#### 评测口径、划分与公平性

评测严格采用三个数据集的官方训练—测试划分。AVEC 2014 含 150 条带标签的德语自由访谈记录，音频与视频经 iFlytek 的自动语音识别得到转写；D-Vlog 含 961 条同步视频、语音和转写记录，原文列出的抑郁与非抑郁计数为 555 与 406；EATD 含 162 名学生的在线问卷，其中 30 人抑郁、132 人非抑郁，每条样本有 3 个问题的语音与文本，视频模态缺失。非英语转写均经 DeepL 译为英语。源专家只用各自训练集，合并与自适应仅读取目标测试集的未标注输入，并保持跨划分与说话人隔离。

为满足上下文长度，D-Vlog 的视频、语音和文本被同步切成不重叠的 3 分钟片段；EATD 把三个问题回答各当作一个片段。测试时先把片段预测聚合回原样本：多数投票；若票数相等，则对同一原始样本所有片段的抑郁类别概率取平均，再用原文所说的同一阈值判定。原文未披露该阈值的具体数值，复现时需按原文规定核实。聚合后的样本标签才用于计算 Macro-F1；表末的未加权均值按配置等权计算，与样本级汇总和按类别样本数加权的口径相互区分。

#### 原生能力保持与模态扩展

四个专家池各取三个专家轮流作锚点，共 12 个原生配置。未合并锚点的未加权平均 Macro-F1 为 0.5975；CASA 为 0.6319，相对提升 0.0344，即 3.44 个百分点。五个代表性合并方法的平均值分别为 TIES-Merging 0.5231、DARE-TIES 0.5226、KnOTS 0.5306、ModelCompose 0.5325、AdaMerging 0.5277，均低于未合并锚点；CASA 在 8 个配置上升、4 个配置持平，最低表现与原生锚点持平。在 P3 的 AVEC 2014 视频锚点上，ModelCompose 为 0.6305，高于 CASA 的 0.6073；CASA 在其余同组比较中取得最高分或并列最高。

模态扩展共检验 18 个合法配置：AVEC 2014 8 个、D-Vlog 8 个、EATD 2 个。CASA 的跨配置平均为 0.6717，专用有监督模型为 0.6836，相差 0.0119，即 1.19 个百分点；CASA 在 18 个配置中的 9 个超过该有监督参照。下表从原文完整模态扩展表中选 4 个有对照价值的行并保留原来的 10 列（其余配置保留在完整原表中），列义依次为专家池、锚点模型、2 位外部专家、原始输入、原始锚点分数、CASA 原生分数、扩展输入、CASA 扩展分数、专用有监督模型分数。

| P2 | T+A (AVEC) | T (EATD) | V (D-Vlog) | T + A | 0.5895 | 0.6779 | T + A + V | 0.5833 | 0.5659 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | T+A (D-Vlog) | T (EATD) | V (AVEC) | T + A | 0.8742 | 0.8969 | T + A + V | 0.9136 | 0.9414 |
| P3 | T (D-Vlog) | T+A (EATD) | V (AVEC) | T | 0.8891 | 0.9206 | T + V | 0.9308 | 0.8332 |
| P1 | T (EATD) | T+A (D-Vlog) | V (AVEC) | T | 0.6238 | 0.6238 | T + A | 0.5827 | 0.4626 |

所选行显示扩展结果有增有降。D-Vlog 的 P3 文本锚点扩展到文本加视频后，CASA 从 0.9206 升到 0.9308，并高于专用监督的 0.8332；同一 CASA 在 D-Vlog P1 的文本—语音锚点扩展到三模态时到达 0.9136，低于专用监督的 0.9414。AVEC 2014 P2 的文本—语音原生 CASA 已达 0.6779，扩展加入视频后降到 0.5833，虽高于该专用监督的 0.5659；EATD 文本锚点扩展到文本—语音时，CASA 为 0.5827，高于专用监督的 0.4626，低于自身原生的 0.6238。这说明新增模态既可能补充信息，也可能引入分布错配或冗余证据，因此报告时需同时给出原生保持与扩展结果。

### 消融如何区分冲突先验、通道选择与目标自适应的贡献

#### 组件消融与目标侧更新的位置

从等权平均合并出发，12 个原生配置的平均 Macro-F1 只有 0.5118，低于未合并锚点 0.5975。只加双层自适应可回到 0.5837；只加 ACCP 为 0.5882，只加 CSAP 为 0.6003；静态组合 ACCP 与 CSAP 达到 0.6216，再加入双层自适应才达到 CASA 的 0.6319。平均值说明类别不平衡、冲突校准与通道筛选互补，各配置同时存在非单调变化：在 AVEC 2014 的 P3 视频锚点，静态 ACCP 加 CSAP 为 0.6305，高于完整 CASA 的 0.6073；在 P1 的 AVEC 2014 视频锚点，等权合并只加双层自适应得到 0.6400，也高于完整模型的 0.6124。

为检验先做 TIES-Merging 再套现成测试时自适应是否足够，下图把 TIES 基线及分别加 EATA、COME、TLM、Tent、SAR 的变体与 CASA 逐列比较。行表示方法，列按四个专家池及均值排列，每池的三列是文本、文本—语音、视频目标锚点并标注对应数据集；色阶以相对原始锚点的 0 为中心，紫色为下降，绿色为上升，单位为 Macro-F1 百分点。

![原论文 Figure 5：Change in sample-level Macro-F1 relative to the original anchor (percentage points) across expert…](/audio-research-portal/images/papers/2612.33346/figure-5-6f1ba7670c9ad1c1.png)

> **图片来源：** 原论文 PDF 第 14 页（含图 5）

*论文图 5：相对原始锚点的 Macro-F1 变化：TIES 基础测试时自适应与 CASA 在 12 个配置上的热图（原论文 Figure 5）。*

热图中所有 TIES 加测试时自适应的均值列仍呈紫色，多个配置形成纵向紫带；CASA 一行在均值列为浅绿，12 个单元格均处于持平或上升区域。TLM 在 P3 的 D-Vlog 文本列出现整张热图中最深的紫色格；原文同时指出它在 P1 的 D-Vlog 文本—语音列有较强局部增益，说明激进更新会在受干扰初始化上放大不稳定。EATA 与 COME 的色阶与未适配 TIES 基本一致，Tent 和 SAR 在恢复下降方面表现有限。热图只编码颜色，精确百分点需查数值来源。

#### 只在锚点上做自适应与冲突相关性

把外部专家完全移除后，对 8 个原始锚点模型逐一施加 EATA、COME、TLM、Tent 和 SAR，共形成 40 个方法—锚点比较。下面的堆叠计数给出每个方法在多少锚点上升、持平或下降；纵轴是锚点模型数，最多 8 个，蓝色为上升、浅蓝为持平、红色为下降。这一控制把目标分布自适应从跨专家知识融合中剥离出来，用来判断增益是否可能仅由无标签目标数据本身带来。

![原论文 Figure 7：Outcome breakdown of test-time adaptation (TTA) applied directly to original anchors without…](/audio-research-portal/images/papers/2612.33346/figure-6-ad8945cee0a854be.png)

> **图片来源：** 原论文 PDF 第 17 页（含图 7）

*论文图 6：无合并、仅在原始锚点上做测试时自适应的结果计数：8 个锚点模型上升、不变或下降的数量（原论文 Figure 7）。*

结果中增益仅出现在 40 个比较里的 1 个，33 个持平，6 个下降。逐方法看，EATA、COME、SAR 对全部 8 个锚点均无变化；TLM 在 1 个锚点上升、3 个持平、4 个下降；Tent 在 6 个持平、2 个下降。因而原文结论是 CASA 的总体改善主要来自有选择地融合跨专家参数，目标流自适应在特定配置中可进一步修补融合系数。

参数冲突是否真的对应负迁移，用受控注入来检验：在 4 个池、12 个目标配置中，从 2 位外部专家各选层 0、8、16、24、31 的 LoRA A/B 更新做单层注入，固定混合系数 0.15 并关闭自适应，共 120 次。每次相对未合并锚点计算 Macro-F1 增益，再与方向、符号、尺度、A/B 因子及综合冲突求 Pearson 线性相关和 Spearman 秩相关。下表给出全部相关系数。

| Conflict measure | Pearson r | Spearman ρ |
| --- | --- | --- |
| Composite conflict | -0.320 | -0.227 |
| Direction conflict | -0.307 | -0.208 |
| Sign conflict | -0.299 | -0.239 |
| Scale difference | -0.225 | -0.183 |
| A-factor conflict | -0.189 | -0.229 |
| B-factor conflict | -0.318 | -0.199 |

六组系数全部为负，说明冲突较高时平均迁移增益倾向于更小；相关强度处于中弱水平，散点也显示高冲突条件下仍可能出现正增益，这些注入之间存在相关性，原文将结果作为描述性证据。综合冲突的 Pearson 相关为 -0.320，绝对值最大，其 Spearman 相关 -0.227 的绝对值小于符号冲突的 -0.239（符号冲突的秩相关最强）；A、B 因子的侧重点也存在差异，A 的 Spearman 绝对值略大于 B，B 的 Pearson 绝对值更大。这些差异支持分别处理两个因子；把冲突分数用作硬性阈值预测需要更多证据支持。

为检验差异是否来自给 A、B 更多独立更新自由度，原文比较 4 种初始化与更新组合：同权且固定、同权初始化但分开更新、把 A/B 先验互换后分开更新，以及各自使用自身先验并分开更新。最后一种在 12 个配置中 4 个独占第一、7 个并列第一，总计 11 个配置居首；唯一例外是 P2 的 D-Vlog 视频锚点，其中互换先验居首而独立先验垫底。固定同权与同权初始化分开更新在 9 个配置相同，说明仅解开更新影响有限；使用匹配的先验相对平均先验为 4 胜、7 平、1 负。关键在因子与先验的匹配，仅增加两个更新自由度本身作用有限。

通道预算也决定保护程度。在同样 25% 的共享预算下，低冲突选择 CASA 的平均值为 0.6319，随机选择为 0.6265，高冲突选择为 0.6111；完全共享为 0.6033，完全不共享为 0.5975。随机共享已经比全共享高 2.32 个百分点，说明保留 75% 锚点通道本身有价值；在相同预算下，低冲突选择又比随机高 0.54 个百分点，比高冲突高 2.08 个百分点。低冲突策略在 12 个配置中 7 个超过随机均值、4 个持平、1 个略低，即 P3 的 AVEC 2014 视频配置为 0.6073 对 0.6119；随机列是 5 个种子的配置均值，解读时按多种子平均处理。

### 适用边界、部署风险与复现前提

适用条件首先要求专家共享同一骨干网络和兼容的 LoRA 配置；本文只测了 Mistral-7B 上的三专家池。扩展到异构骨干、更多专家或不同秩时，参数对齐、专家选择和冲突计算的规模都会发生变化，原文将这些情形留作未验证范围。模态扩展依赖从源专家继承并冻结的投影器，由此把源域学到的表示带入目标域：如果目标语音或视频分布与源域存在差异，投影器能否把新增模态转成有用证据仍需检验。AVEC 2014 在 P4 上表现低于专用有监督模型，作者把 EATD 学到的语音表示与 AVEC 需求不匹配列为可能原因，具体因果关系尚待单独验证。

参数级保留与行为完全不变属于不同层面的判断，因为共享通道的融合与 RMSNorm 缩放仍会改变整体预测；新增模态可能带来冗余或噪声，使原生分数高而扩展后下降。在线自适应只看最多 8 条因果目标样本，输入均为无标签数据，遇到类别不平衡、非平稳流或不可靠预测时可能放大错误；原文尚未报告临床现场验证、置信区间、分类阈值敏感性或实时开销。模型权重共享可以降低原始记录的直面暴露，正式隐私保证仍需额外评估，检查点仍有泄露训练数据信息的风险，临床使用还需授权与隐私评估。

复现时至少需要三个数据集的官方划分、原文指定的转写与翻译流程、Mistral-7B 骨干、单块 NVIDIA A800 级计算资源，以及自行实现的 LoRA 注入、ACCP/CSAP 计算和双层在线自适应。原文将三个数据集列为公开基准；作者代码、训练权重、合并后的检查点或演示程序目前尚无法确认公开可用，系统能否直接运行也尚无法确认。音频编码器结构、采样率、训练轮数、分类阈值和若干损失权重属于未披露项，同样应在复现前向作者核实，并按原文规定填写。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、位深、帧长、帧移、码率、音频编码器结构与输出维度，也未报告实时因子（RTF）、首包时延（TTFA）或前瞻时延。D-Vlog 的语音、视频和文本按同步的 3 分钟不重叠片段切分；EATD 按三个问卷问题各切一次回答；测试时片段预测再聚合成原始样本。投影器把语音和视频特征投到共享语言模型嵌入空间，合并与自适应阶段保持冻结。
- **训练与评测数据**：使用 AVEC 2014 的 150 条德语访谈、D-Vlog 的 961 条同步记录和 EATD 的 162 名问卷参与者数据；EATD 含 30 名抑郁与 132 名非抑郁，D-Vlog 原文列出 555 条抑郁与 406 条非抑郁。三数据集按官方训练—测试划分，非英语转写经 DeepL 译成英语；无视频的 EATD 只提供文本与文本—语音专家。四个专家池各由三个不同数据集的文本、文本—语音、视频专家组成。
- **算力与训练耗时**：全部实验使用单块 NVIDIA A800 GPU（图形处理器）；骨干为 Mistral-7B。LoRA 注入全部 32 个 Transformer 层的查询与值投影，目标侧每个样本执行第一层 2 步、第二层 1 步更新。原文未报告源专家训练步数、批大小、训练耗时、显存占用、精确总参数量或可训练参数量。
- **核心超参数与配置**：源专家 LoRA 秩为 64，\(\alpha\) 为 16，有效缩放为 0.25，丢弃率为 0.05，作用于全部 32 层的查询与值投影。ACCP 的尺度权重为 0.25，其余百分位、上下界、尾部比例与幂指数原文未给数值；CSAP 的通道冲突权重未披露，主结果对应 25% 共享预算。在线缓存最多 8 个样本；两阶段学习率分别为 \(5\times10^{-3}\) 与 \(1\times10^{-4}\)，步数为 2 与 1。优化器、批大小、温度与分类阈值未披露，不补默认值。
- **推理速度与部署开销**：每次在线预测前最多读取当前及 7 个先前未标注样本，先对共享通道融合系数做 2 个梯度步，再对 RMSNorm 缩放做 1 个梯度步，然后输出当前预测；没有目标标签更新，也不改 LoRA 因子、分区和投影器。模型需承载 Mistral-7B 骨干、语音与视频编码器、继承的投影器及合并更新。原文未给出参数量、实时因子（RTF）、首包时延（TTFA）、吞吐、显存或可接受部署时延。
- **开源产物与协议状态**：本次材料未确认到作者代码、训练权重、合并后检查点或演示程序的可用链接。论文把 AVEC 2014、D-Vlog、EATD 称为公开基准，但未给出可直接运行的 CASA 实现；代码是否开源、权重能否下载、系统是否可直接运行这三件事均不能由所给材料确认。
- **附录与补充材料要点**：所给材料未见附录。正文提供了方法细节、四个专家池与部分消融，但未列出源训练优化器、训练步数、音频信号规格、分类阈值、若干损失权重及资源可用性清单；附录是否补充这些内容无法判断。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33346v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 12 个原始模态配置上将未加权均值从原锚点 0.5975 提高到 0.6319，并给出等权合并、单组件及组合的直接消融对照。

- 核心优势：覆盖 4 个跨场景专家池、18 个模态扩展配置、120 次冲突注入干预及 5 个随机种子的通道选择对照，验证层面较广。

- 核心优势：分别针对 LoRA 的 A、B 因子度量方向、符号和尺度冲突，并结合秩通道对齐、选择性融合与无标签目标适配，形成可操作的具体机制。

- 主要短板：并非所有配置或指标领先：P3 V 中 ModelCompose 为 0.6305 高于 CASA 的 0.6073，部分配置上 TTA 低于静态组合，18 个扩展配置的均值 0.6717 也低于监督模型 0.6836。

- 主要短板：主比较多为单次运行，除随机通道选择 5 个种子外未报告显著性检验或重复训练不确定性，且表中±的统计含义未定义，小幅差异的可靠性有限。

- 主要短板：在线逐样本 Dual TTA 没有时延、显存、吞吐或 RTF 实测，公开数据结果也未验证真实多机构临床部署及其计算成本。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
