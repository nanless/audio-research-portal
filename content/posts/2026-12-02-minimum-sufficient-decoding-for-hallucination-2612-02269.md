---
title: "Minimum-Sufficient Decoding for Hallucination Mitigation in Audio-Visual LLMs"
date: 2026-12-02
draft: false
tags: [音视频问答, 工具增强与约束解码, 幻觉与忠实度, 音视频]
categories: [论文速递]
description: "针对固定联合条件在单模态可答问题上引入干扰、在关系型问题上不可或缺的矛盾，最小充分解码用同一冻结模型的两次单轮次判定选出近似最小充分的单条件做最终生成，在三个冻结主干上较联合解码最高提升 12.2 个百分点与 9.2 个百分点，代价是两次预填充开销且增益依赖主干模态能力。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02269"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "按问题选择模态条件的最小充分解码"
paper_digest_original_title: "Minimum-Sufficient Decoding for Hallucination Mitigation in Audio-Visual LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02269v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02269v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02269v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对固定联合条件在单模态可答问题上引入干扰、在关系型问题上不可或缺的矛盾，最小充分解码用同一冻结模型的两次单轮次判定选出近似最小充分的单条件做最终生成，在三个冻结主干上较联合解码最高提升 12.2 个百分点与 9.2 个百分点，代价是两次预填充开销且增益依赖主干模态能力。"
paper_digest_reader_sections: [{"heading":"固定联合条件为何在两类问题上同时失灵","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"最小充分解码的四阶段判定流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"需求信念估计与非对称风险仲裁如何封锁危险削减","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"最小条件排序、音频拒收与单条件生成","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三主干与双基准上的总体增益与分布特征","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分量归因、阈值权衡与配对校正不对称","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Nanyang Technological University, College of Computing and Data Science, Singapore"],"name":"Fuyao Zhang"},{"affiliations":["Nanyang Technological University, College of Computing and Data Science, Singapore"],"name":"Wei Yang Bryan Lim"}]
paper_digest_abstract_sha256: "412422390aedf30edbcb610ad48de19d5754d7bf5a45e6a9c6640b1d6d6a4bdd"
paper_digest_sidecars: {"citation.bib":{"sha256":"153bc9450befc0d68861b23067106510d16f1c3bb520f0bc782b79305a629f05","url":"/audio-research-portal/client/papers/2026-12-02/2612-02269/citation.bib"},"citation.json":{"sha256":"414195433a7b53af37c089f41f7ea868213d39674594f210400d82e1d82f3ed2","url":"/audio-research-portal/client/papers/2026-12-02/2612-02269/citation.json"},"citation.ris":{"sha256":"48fbdc2df0ee7aab2670a1a6f8984635e571c8bf022d9be3c069176291bffab7","url":"/audio-research-portal/client/papers/2026-12-02/2612-02269/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5a0e641970e1dbb1a46ba3954569183ab9d7c4bfb48a6dbfc46df8ac8fdabfdc","url":"/audio-research-portal/client/papers/2026-12-02/2612-02269/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "259b116941ca9d10ee1d3c4aa80fe1603ccbb10bae02c9d47a8cbb4ca56ab65c"
paper_digest_api_reader_plan_sha256: "c690b293d7620608824d2f3cdc2713fa14db60c46507e35a0b929c7cf95d02f1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "66e4951388e09cad0e737299b215586101aebb1d1b283f84aed2ef99773b020d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "9d3f1ef863a48a72c1a2b13d18fdbec138c957105fe288f3e189d3187b89797e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e25152a37a8d7ca7140411b3307683c0366abccc43e7bd4fbaa4cd5c9fe92696"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1a85ce80f7c93006b33976392bb4da825769698892321d0558cf390509c78b0c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 按问题选择模态条件的最小充分解码

> 英文题目：*[Minimum-Sufficient Decoding for Hallucination Mitigation in Audio-Visual LLMs](https://arxiv.org/abs/2612.02269v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Fuyao Zhang：Nanyang Technological University, College of Computing and Data Science, Singapore
- Wei Yang Bryan Lim：Nanyang Technological University, College of Computing and Data Science, Singapore

## 📌 核心摘要

**问题与瓶颈：** 音视频大模型对每个问题都使用联合音视频条件作答，输入为问题 \(q\)、音频流 \(a\) 和视觉流 \(v\)，输出为二元答案 \(y\)。固定 Full-AV 策略隐含假设新增模态总是有益或无害，但冻结模型并不能可靠忽略无关模态，显著视觉对象可能覆盖真实声音，声音先验也可能诱发画面中不存在的内容。作者将此定义为模态条件失配，条件过宽导致多余模态干扰，条件过窄导致联合关系丢失，两者需要相反干预，任何固定策略都无法同时避免。图 1 干预显示这种双向效应，在 CMM 基准上从单视频条件切到联合条件时 18.2% 的错误被纠正但 11.1% 的正确被破坏，在 AVHBench 基准上有害方向占优，21.9% 的正确变错而仅 4.1% 被纠正。

**核心思路与方法架构：** 与 VCD、AVCD 和 MAD 等在融合后校准答案分布不同，MSD 的实质增量是只决定进入单次生成遍的模态条件，不合并或编辑答案词元的对数几率，保持参数冻结。单条样本先经需求估计遍，在由 \(t_A\)、\(t_V\)、\(t_J\) 和 \(t_U\) 构成的闭集上取首词元对数几率并经温度 \(βreq\) 为 1 的柔性最大值得到信念 \(preq\)，再由 \(ρJ\) 为 \(pJreq\) 加 \(λ\) 倍 \(pUreq\) 汇总联合依赖风险，其中 \(λ\) 为 0.5。若 \(ρJ\) 不低于阈值 \(τ\) 则强制保留联合条件 \(av\)，否则经第二遍在 \(a\)、\(v\) 和 \(av\) 上得到选择信念 \(psel\) 并取最高者，若音频单模态得分低于 \(γa\) 为 0.5 则剔除，最后在所选条件下做一次普通自回归解码。整个过程不增加可训练参数，仅增加两次受限单词元遍的预填充开销且与答案长度无关，从而在保留必要跨模态关系的同时移除多余干扰。

**关键实验与核心代价：** 在 1200 个样本的 CMM 过度依赖单模态先验划分和 146 个样本的 AVHBench 二元幻觉子集上，以短二元回答的首个有效是或否词元计算准确率，MSD 在三条冻结骨干上总体准确率均为同块最高并高于 Full-AV 解码，在 VideoLLaMA2.1-7B-AV 上从 73.5% 到 85.7%，在 Qwen2.5-Omni-7B 上从 72.7% 到 84.7%，在 video-SALMONN 2 上从 65.2% 到 66.4%，AVHBench 对应从 77.4% 到 81.7%、从 76.9% 到 86.1% 和从 59.6% 到 67.4%。相对最强推理时基线 MAD，CMM 总体分别高出 4.4、3.3 和 2.9 个百分点，AVHBench 分别高出 2.3、4.5 和 6.3 个百分点；细格上有两处不及 MAD，分别为 VideoLLaMA2.1-7B-AV 音频主导子集 82.0% 对 84.3% 和 Qwen 语言主导子集 80.0% 对 83.3%，但三组总体仍上升。消融显示无保护的直接条件选择在 CMM 上从 73.5% 升至 81.1% 但在 AVHBench 上从 77.4% 降至 71.9%，加入联合保护后恢复至 80.1%，再加入不确定性风险与条件拒绝后达到 85.7% 和 81.7%，论文仅以准确率评价，未使用人工主观平均意见分与 UTMOS 等神经代理指标。

**适用边界与深读导览：** 结论成立前提是冻结音视频模型的二元幻觉问答与短回答抽取，阈值 \(τ\) 按基准区分设置且音频单模态在弱音频分支上不可靠，未评测开放式生成、长音频、多语言或部署噪声与隐私约束，论文中未提及演示页。欲深究风险仲裁推导与阈值权衡可查阅下方方法概述和架构与实验结果中的消融及机制分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定联合条件为何在两类问题上同时失灵

音视频大语言模型把每一道问题都放在联合音视频条件下作答，默认增加一个模态总是有益或至少无害。原文指出，冻结模型并不可靠地忽略无关模态，视频中的显著物体可能压过实际存在的声音，声音先验也可能诱发画面中并不存在的内容。因此，联合条件并非在所有问题上都是最可靠的生成依据，输入处理还涉及隐私与安全顾虑。

合适条件随问题而变。询问乐器等音频属性问题仅凭音频流即可回答，视觉流只提供相关但可能误导的线索。视觉属性问题同理，可能被无关音频干扰。询问声音与画面动作是否对应的联合依赖问题则取决于 2 流关系，去掉任一流都会使答案欠定。条件过宽会引入多余模态干扰，条件过窄会造成联合关系丢失，固定策略无法同时避开两者。

为了直观理解额外模态的双向作用，可以先看本次收到的第一张原图。左侧用胶片条与波形表示视频流与音频流，中间对比传统对比解码与本文的证据条件解码路径，右侧用两组柱状比较不同数据集上增加模态带来的修正与破坏比例。下段将结合右侧柱状的真实读数解释为何需要按问题选择条件。

![原论文 Figure 1：An additional modality is not monotonically beneficial.](/audio-research-portal/images/papers/2612.02269/figure-1-cbd37f0a41facae9.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：额外模态双向效应的动机示意与两数据集修正破坏对比（原论文 Figure 1）。*

右侧柱状显示方向相反的两种效应。在 CMM 数据集上，从仅视频条件变为联合条件时，18.2% 的初始错误被修正，同时 11.1% 的初始正确被破坏。在 AVHBench 数据集上有害方向占优，21.9% 的初始正确变为错误，仅 4.1% 被修正。额外模态既非一致有益，也非一致有害，其效果取决于它是补足问题所需信息，还是挤占已充分条件。

论文把候选条件形式化为仅音频、仅视频与联合音视频 3 种，标准解码对所有问题使用联合条件。潜在需求取值为音频偏好、视频偏好与联合必需，分别对应上述 3 种目标条件，其定义是相对于候选集与冻结主干的操作性定义。过度条件化带来多余代价，不足条件化带来缺失代价，并采用安全优先假设，即缺失代价大于多余代价，因为被排除模态在本轮生成中无法恢复。

### 最小充分解码的四阶段判定流程总览

与最近的免训练方法相比，最小充分解码的实质增量不在调整答案分布，而在决定哪种模态进入唯一的最终生成轮次。视觉对比解码对比原始与扰动视觉输入，音视频对比解码掩蔽注意力选出的模态构造扰动分支，多分支加权方法估计模态相关度后加权多路分布。这些方法都在候选模态已编码融合之后校正词元分布，本文方法则在生成前提交给一个与问题匹配的单条件，保持答案词元对数几率不做合并或编辑。

原文未披露采样率、帧长、步长、码率或特征维度等信号规格，也未给出张量形状与帧率变化，因此无法按 1 秒样本展开逐层维度追踪，只能在符号层面给出端到端数据流。第一步以问题发起需求判定轮次，第二步由风险仲裁决定允许削减还是强制保留联合条件，第三步在允许削减时对候选集排序，第四步拒收主干不可靠支持的仅音频选择，第五步在选定条件下做常规自回归生成。贯穿全程的输入始终是同一组问题、音频流与视频流，变化的是送入最终轮次的条件标识。

第二张原图把上述流程画成左右两大框，值得沿箭头通读一遍。左侧非对称风险仲裁框展示 4 类标签与联合证据风险曲线，右侧最小条件选择框展示候选排序与取舍，底部语言模型头输出完整句子。下段结合该图的真实像素说明各框的输入输出关系。

[![原论文 Figure 2：Overview of MSD. The frozen audio-visual LLM first estimates a question-level requirement belief…](https://arxiv.org/html/2612.02269v1/method.png)](https://arxiv.org/html/2612.02269v1/method.png)

*论文图 2：冻结大语言模型的四阶段判定与单条件生成总览（原论文 Figure 2）。*

左侧框上方并排显示音频属性、视觉属性、联合依赖与不确定 4 组方块，下方由首个词元分数形成联合证据风险，并用一条安全性边界分隔多余证据干扰与证据缺失两条风险曲线。右侧框用三角形候选图表示排序，绿色对钩表示保留的最小条件，红色叉号表示舍去选项，最终由语言模型头输出答案。整个过程不增加可训练参数，主干参数始终冻结，开销是两次限定单轮次的预填充计算，与答案长度无关，而对比解码的开销随分支数与生成词元数增长。

### 需求信念估计与非对称风险仲裁如何封锁危险削减

#### 需求信念的构造

潜在需求推断的目标是判断允许削减是否可能删掉必需信息，而不是直接选出最终条件。状态空间在音频偏好、视频偏好与联合必需之外增加不确定态，构成四元集合。需求提示把首个生成词元限定在 4 个标签词元集合中，记冻结模型对各标签的首个词元对数几率为输入分数，温度控制分布锐度，实验中固定为 1。

\[p^{\mathrm{req}}_{k}=\frac{\exp\!\left(\ell_{\theta}(t_{k}\mid\pi_{\mathrm{req}}(q))/\beta_{\mathrm{req}}\right)}{\sum_{j\in\widetilde{\mathcal{Z}}}\exp\!\left(\ell_{\theta}(t_{j}\mid\pi_{\mathrm{req}}(q))/\beta_{\mathrm{req}}\right)},\quad k\in\widetilde{\mathcal{Z}},\]

该式的统计直觉是对同一冻结模型的自我评估做归一化比较，限定闭集消除了自由文本自评的变异，使 4 个分数直接可比。当温度趋于零时分布趋向独热，选择最确信标签，当温度增大时分布趋于均匀，不确定质量上升。输出的需求信念不直接决定答案，只进入下一步的风险加权，需求越偏向联合或越不确定，后续越倾向保留联合条件。

#### 风险度量与决策空间

联合依赖风险的目标是把偏向联合与含糊不清的质量折成一个标量，用于仲裁是否允许削减。记联合信念与不确定信念为两项来源，系数在 0 到 1 之间决定把多少不确定质量计入有害削减一侧，实验取 0.5。下式给出风险标量的具体加权形式，其后决策空间由阈值进一步收缩。

\[\rho_{J}(q)=p^{\mathrm{req}}_{J}+\lambda\,p^{\mathrm{req}}_{U},\qquad\lambda\in[0,1],\]

其物理直觉是把明确的联合需求全额计为风险，把含糊部分按比例计为风险，体现安全优先。系数为 0 时完全忽略不确定性，只信任明确判断，系数为 1 时把全部含糊都视为潜在联合依赖，仲裁更保守。输出的风险值越大，后续越可能触发强制保留联合条件的分支，从而避免在关系型问题上丢失跨模态联系。

风险仲裁的目标是在过度条件化与不足条件化之间做非对称取舍。记过度代价与不足代价为两类成本，保留联合的风险随风险值下降，允许削减的风险随风险值上升。理想分界由两类代价之比决定，由于不足代价更大，分界低于 2 分之一。由于首个词元分数并非校准概率，实际用显式阈值代替理论分界，支持集恒含联合条件。

\[\mathcal{F}_{\mathrm{risk}}(q)=\begin{cases}\{av\},&\rho_{J}(q)\geq\tau,\\ \Omega,&\rho_{J}(q)<\tau.\end{cases}\]

该式的决策直觉是高风险时决策空间收缩为仅含联合条件的单元素集合，低风险时开放全部受支持候选。当阈值很小时几乎总是触发保留，重新引入多余模态干扰，当阈值很大时几乎从不保留，退化为无保护的直接选择。仲裁的输出不是答案，而是后续排序被允许搜索的集合，直接决定削减是否可达。

### 最小条件排序、音频拒收与单条件生成

#### 候选排序与不可靠拒收

当削减被允许时，排序的目标是找出模型预期充分的最少信息候选。选择提示把首个词元限定在仅音频、仅视频与联合 3 个标签上，温度同样固定为 1。需求信念回答削减是否安全，选择信念回答在已固定的决策空间内如何排序，两者问题不同，不可互换。下式给出选择信念的归一化形式。

\[p^{\mathrm{sel}}_{r}=\frac{\exp\!\left(\ell_{\theta}(t_{r}\mid\pi_{\mathrm{sel}}(q))/\beta_{\mathrm{sel}}\right)}{\sum_{r^{\prime}\in\mathcal{R}}\exp\!\left(\ell_{\theta}(t_{r^{\prime}}\mid\pi_{\mathrm{sel}}(q))/\beta_{\mathrm{sel}}\right)},\quad r\in\mathcal{R},\]

该式的直觉是对同一冻结模型在候选层面的偏好做归一化，分数越高表示模型越认为该条件是近似最小充分。温度趋于零时趋向选择单峰最优，温度增大时三者趋于等权，排序信息被稀释。输出的选择信念不直接生成文本，而是作为后续取最大值的依据，最高分候选成为倾向性最小条件。

可靠筛选的目标是去掉当前主干无法可靠支持的候选，重点是脆弱的仅音频条件。音频分支较弱的主干可能给仅音频打出高分却无法真正仅凭音频作答，因此当仅音频在决策空间内且其选择信念低于接受阈值时，将其从集合中移除，实验对主要模型取 0.5。最终条件是若风险集已收缩为联合则直接取联合，否则在剩余集合中取选择信念最大者。该步骤只在削减集合内部修正不可靠选择，不通过增加联合比例来掩盖问题。

#### 单条件生成与开销

条件生成目标是在选定条件下做常规自回归解码，不触碰答案分布。记选定条件对应的输入为条件化输入，参数全程冻结，既不合并多条件分布，也不编辑答案词元对数几率，相对标准联合解码唯一改变的是送入生成轮次的模态条件。VideoLLaMA2.1-7B-AV 在 CMM 取 0.65，在 AVHBench 取 0.40，反映 2 基准联合依赖密度不同。下式给出最终答案的生成形式。

\[\hat{y}=\operatorname*{arg\,max}_{y\in\mathcal{Y}}\prod_{t=1}^{|y|}p_{\theta}\!\left(y_{t}\mid y_{\lt t},q,x_{\hat{r}(q)}\right).\]

该式的直觉是把条件选择与文本生成解耦，前者只决定看什么，后者决定说什么。当生成长度趋于 1 时开销优势不明显，当答案变长时两次单轮次预填充的固定开销相对全量生成可忽略，而对比方法需按分支数重复全量生成。输出的答案词元序列完全来自单条件下的普通解码，因此增益只能归因于条件匹配，而非分布校正技巧。

### 三主干与双基准上的总体增益与分布特征

评测使用 3 个冻结音视频主干，VideoLLaMA2.1-7B-AV 为主要分析对象，Qwen2.5-Omni-7B 提供互补的全模态结构，video-SALMONN 2 提供音频分支明显较弱的压力测试。数据为 CMM 单模态先验依赖划分的 1,200 道二元问题与 AVHBench 二元幻觉子集的 146 个样本，前者多可由单模态回答而另一模态提供误导线索，后者对激进削减更敏感。所有对比方法均为推理期方法，差异只来自解码或条件选择，模型被指示输出简短二元回答，按首个有效是否词元计准确率，方向均为越高越好。

下表为原文 Table 1 的完整编译，数值为百分比，上标增量为相对同主干联合解码的绝对变化。方法覆盖联合解码、视觉对比解码、音视频对比解码、多分支加权与本文方法，列覆盖 CMM 视觉主导、音频主导、语言主导、总体与 AVHBench 视频驱动、音频驱动、总体，可直接核对总体与细分分布。

| Model | Method | CMM Visual Dom. | CMM Audio Dom. | CMM Language Dom. | CMM Overall Acc. | AVHBench VDAH | AVHBench ADVH | AVHBench Overall Acc. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VideoLLaMA2.1 -7B-AV | Full-AV | 71.8 | 80.0 | 68.8 | 73.5 | 75.7 | 79.0 | 77.4 |
| VideoLLaMA2.1 -7B-AV | VCD* | 71.3 ↓0.5 | 83.3 ↑3.3 | 74.8 ↑6.0 | 76.4 ↑2.9 | 66.0 ↓9.7 | 74.8 ↓4.2 | 70.4 ↓7.0 |
| VideoLLaMA2.1 -7B-AV | AVCD | 71.8 ± 0.0 | 84.0 ↑4.0 | 71.5 ↑2.7 | 75.8 ↑2.3 | 78.3 ↑2.6 | 80.3 ↑1.3 | 79.3 ↑1.9 |
| VideoLLaMA2.1 -7B-AV | MAD | 82.3 ↑10.5 | 84.3 ↑4.3 | 77.5 ↑8.7 | 81.3 ↑7.8 | 79.7 ↑4.0 | 79.1 ↑0.1 | 79.4 ↑2.0 |
| VideoLLaMA2.1 -7B-AV | MSD (ours) | 87.0 ↑15.2 | 82.0 ↑2.0 | 88.0 ↑19.2 | 85.7 ↑12.2 | 80.0 ↑4.3 | 83.3 ↑4.3 | 81.7 ↑4.3 |
| Qwen2.5 -Omni-7B | Full-AV | 64.5 | 72.3 | 81.3 | 72.7 | 73.0 | 80.7 | 76.9 |
| Qwen2.5 -Omni-7B | VCD* | 62.5 ↓2.0 | 71.3 ↓1.0 | 84.5 ↑3.2 | 72.8 ↑0.1 | 70.3 ↓2.7 | 77.1 ↓3.6 | 73.7 ↓3.2 |
| Qwen2.5 -Omni-7B | AVCD | 66.3 ↑1.8 | 72.8 ↑0.5 | 81.0 ↓0.3 | 73.3 ↑0.6 | 75.8 ↑2.8 | 79.7 ↓1.0 | 77.8 ↑0.9 |
| Qwen2.5 -Omni-7B | MAD | 76.8 ↑12.3 | 84.3 ↑12.0 | 83.3 ↑2.0 | 81.4 ↑8.7 | 78.7 ↑5.7 | 84.4 ↑3.7 | 81.6 ↑4.7 |
| Qwen2.5 -Omni-7B | MSD (ours) | 85.0 ↑20.5 | 89.0 ↑16.7 | 80.0 ↓1.3 | 84.7 ↑12.0 | 81.2 ↑8.2 | 90.9 ↑10.2 | 86.1 ↑9.2 |
| video -SALMONN 2 | Full-AV | 71.0 | 68.8 | 55.8 | 65.2 | 60.0 | 59.1 | 59.6 |
| video -SALMONN 2 | VCD* | 70.2 ↓0.8 | 69.4 ↑0.6 | 55.3 ↓0.5 | 64.9 ↓0.3 | 58.7 ↓1.3 | 60.6 ↑1.5 | 59.7 ↑0.1 |
| video -SALMONN 2 | AVCD | 67.1 ↓3.9 | 71.0 ↑2.2 | 55.8 ± 0.0 | 64.6 ↓0.6 | 55.0 ↓5.0 | 56.1 ↓3.0 | 55.6 ↓4.0 |
| video -SALMONN 2 | MAD | 66.5 ↓4.5 | 68.8 ± 0.0 | 55.3 ↓0.5 | 63.5 ↓1.7 | 60.0 ± 0.0 | 62.1 ↑3.0 | 61.1 ↑1.5 |
| video -SALMONN 2 | MSD (ours) | 73.5 ↑2.5 | 69.8 ↑1.0 | 55.8 ± 0.0 | 66.4 ↑1.2 | 71.2 ↑11.2 | 63.6 ↑4.5 | 67.4 ↑7.8 |

在 CMM 总体准确率上，本文方法相对同主干联合解码提升 12.2、12.0 与 1.2 个百分点，对应 AVHBench 提升 4.3、9.2 与 7.8 个百分点，在展示的总体列上均为同组最高。相对同表中最强的多分支加权方法，CMM 总体领先 4.4、3.3 与 2.9 个百分点，AVHBench 领先 2.3、4.5 与 6.3 个百分点。视觉对比与音视频对比分支在部分主干上低于联合解码，例如后者在 video-SALMONN 2 的 AVHBench 总体下降 4.0 个百分点，而本文方法在该处提升 7.8 个百分点。唯一的细分回落出现在 Qwen2.5-Omni-7B 语言主导子集下降 1.3 个百分点，该格由竞争方法保持领先，但总体仍上升 12.0 个百分点。AVHBench 的视频驱动与音频驱动两方向均有提升，说明方法并非全局压制某一模态。

公平性方面，所有方法共享同一冻结主干与二元计分规则，增量均相对同主干联合解码计算。原文未报告人工听测分数，也未使用神经代理质量指标，结论仅在二元准确率上成立。原文未给出方差或置信区间，配对显著性留待机制分析。代价是两次限定单轮次预填充，不增加可训练参数，增益依赖主干本身的模态能力，在音频分支较弱的主干上总体提升较小。

### 分量归因、阈值权衡与配对校正不对称

#### 联合保留与拒收的分步增益

下表为原文 Table 2 的完整编译，起点为无保护的直接条件选择，随后依次加入联合保护、不确定性风险与条件拒收，最后一行为完整方法。联合条件率表示在联合条件下解码的样本百分比，所有数值为百分比，可直接对照准确率与保留比例的联动。

| Method | CMM Acc.↑ | CMM JCR | AVHBench Acc.↑ | AVHBench JCR |
| --- | --- | --- | --- | --- |
| Full-AV | 73.5 | 100.0 | 77.4 | 100.0 |
| Direct condition selection | 81.1 | 0.7 | 71.9 | 0.0 |
| + Joint safeguard | 82.0 | 1.6 | 80.1 | 29.5 |
| + Uncertainty risk | 83.3 | 6.5 | 81.5 | 47.3 |
| + Condition rejection (MSD) | 85.7 | 6.5 | 81.7 | 47.3 |

直接选择把 CMM 准确率从 73.5% 提升到 81.1%，联合条件率从 100.0% 降到 0.7%，说明多数 CMM 问题受益于去掉多余模态。同一变体把 AVHBench 从 77.4% 拉低到 71.9%，且从不选择联合条件，正是无保护削减造成的联合关系丢失。加入联合保护后 AVHBench 回到 80.1%，联合条件率升到 29.5%，而 CMM 几乎仍全用削减条件。计入不确定质量后 2 基准再升到 83.3% 与 81.5%，最后拒收步骤在联合条件率不变下把 CMM 推到 85.7%，说明修正发生在削减集合内部。

下表为原文 Table 3 的完整编译，基于 1,200 道 CMM 样本与 VideoLLaMA2.1-7B-AV 主干，分母分别为联合解码错误集、直接选择正确集与直接选择错误集，用于度量选择性干预而非广泛扰动，分数以分数与百分比同时给出。

| Diagnostic | Fraction | Rate (%) |
| --- | --- | --- |
| Full-AV errors corrected by MSD | 193/318 | 60.69 |
| Direct-selection correct predictions preserved | 964/973 | 99.08 |
| Direct-selection errors corrected by MSD | 64/227 | 28.19 |

完整方法恢复联合解码 318 道错误中的 193 道，恢复率为 60.69%。相对直接选择，973 道已正确中保留 964 道，保持率 99.08%，227 道错误中修复 64 道，修复率 28.19%，净增 55 道正确。极高的保持率表明联合保护只对有限的潜在欠条件问题恢复联合条件，拒收则在不扰动其余判定的前提下修复不可靠的削减选择。

#### 阈值与配对显著性

第三张原图左右并置阈值权衡与配对校正不对称，值得先看清坐标与分组。左图横轴为仲裁阈值，左纵轴为准确率，右纵轴为联合条件率，深色折线为准确率，浅色点划线为保留比例，浅蓝竖带标出选择性保留区间。右图为 3 组配对比较的堆叠比例，横向分为参考单独正确与本文单独正确，右侧色条表示不一致样本占比，标注样本数与检验值。下段结合像素读数解释权衡与不对称。

[![原论文 Figure 3：Selection and correction behavior of MSD.](https://arxiv.org/html/2612.02269v1/combined_threshold_heatmap_clean.png)](https://arxiv.org/html/2612.02269v1/combined_threshold_heatmap_clean.png)

*论文图 3：仲裁阈值权衡曲线与三组配对校正不对称比例（原论文 Figure 3）。*

左图显示阈值从 0.45 升到 0.65 时，联合条件率从 44.88% 降到 6.00%，而 CMM 准确率从 83.2% 升到 85.7%，说明在该基准上过度保留会重新引入多余模态干扰。当阈值超过 0.675 后几乎从不选择联合条件并收敛到直接选择，证实联合条件应选择性保留而非均匀保留。右图 3 组不一致样本均一边倒向本文方法，CMM 联合解码对比中 240 道不一致有 80.4% 偏向本文方法，CMM 直接选择对比中 73 道不一致有 87.7% 偏向本文方法，AVHBench 直接选择对比中 85.0% 偏向本文方法，3 组检验值分别为 3.4 × 10 的负 22 次方、2.4 × 10 的负 11 次方与 0.0026，分别对应削减纠错、拒收纠错与保护性保留的作用。

### 假设边界、复现前提与工程选型建议

方法的结论建立在操作性充分假设上，近似最小充分不声称信息论充分性或唯一性，需求信念与选择信念均为模型诱导的选择分数而非校准概率。安全优先假设把不足条件化视为更高代价，阈值、不确定系数与接受阈值均为可解释标量而非可训练参数，温度固定为 1。增益依赖主干本身的模态能力，在音频分支较弱的主干上总体提升较小，语言主导等细分上仍有个别回落，说明条件选择不能替代模态编码能力。

未验证范围包括长答案生成、流式分块与前瞻缓存、不同采样率与噪声条件，以及除二元准确率外的人工听测与代理质量指标。本次输入未给出代码、权重或数据的可验证公开链接，因此按证据边界视为原文未披露公开状态。附录要点在本次输入中未披露，复现只能依据正文超参与算法步骤自行实现两轮单轮次判定加一轮生成，并注意 2 基准阈值取值不同。

工程选型上，若任务以单模态可答问题为主且多余模态干扰明显，可优先启用削减路径并把阈值设高以减少联合保留。若任务涉及较多跨模态关系判断，应把阈值设低并保留不确定性加权，避免激进削减。音频分支较弱时应保留拒收规则并适当提高接受阈值。原文未提供试听页，试读时建议直接对比联合解码与本文方法在视觉主导、音频主导与联合依赖样例上的首个词元判定与最终答案，观察保持与修正是否符合设计意图。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、步长、码率、前瞻延迟与 RTF，输入仅记为问题文本、音频流与视频流符号。
- **训练与评测数据**：评测数据为 CMM 单模态先验依赖划分的 1,200 道二元问题与 AVHBench 二元幻觉子集的 146 个样本，无模型训练阶段，所有差异只来自推理期条件选择。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，无模型训练阶段，推理硬件原文未披露，额外开销为两次限定单轮次预填充计算。
- **核心超参数与配置**：不确定性系数 λ = 0.5，温度 βreq = 1 与 βsel = 1 全实验固定，VideoLLaMA2.1-7B-AV 在 CMM 取 τ = 0.65，在 AVHBench 取 τ = 0.40，音频接受阈值 γa = 0.5，无可训练参数。
- **推理速度与部署开销**：两次限定单轮次判定加一次常规自回归生成，开销为两次预填充计算且与答案长度无关，对比解码按分支数重复全量生成，延迟与显存原文未披露。
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开链接，按本次输入证据不能视为已公开，说明文档覆盖情况原文未披露。
- **附录与补充材料要点**：原文未披露附录证明、补充消融、许可限制或失效案例细节，机制分析见正文阈值曲线与配对检验。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02269v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在三条冻结骨干与两项公开基准六个组合总体准确率均为同块最高，较Full-AV最高提升12.2与9.2个百分点。

- 核心优势：提供从直接选择逐步加入联合保护、不确定性风险与条件拒绝的完整消融及McNemar配对检验p值支撑因果归因。

- 主要短板：AVHBench仅146个样本估计方差较大，且阈值τ在CMM与AVHBench分别取0.65与0.40存在按基准调参。

- 主要短板：缺失完整需求与选择提示文本、其他骨干阈值取值及硬件与实测成本，复现与部署评估受限。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
