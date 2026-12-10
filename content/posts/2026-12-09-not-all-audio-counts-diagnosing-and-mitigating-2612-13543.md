---
title: "Not All Audio Counts: Diagnosing and Mitigating the Speech-Nonspeech Gap in Large Audio-Language Models"
date: 2026-12-09
draft: false
tags: [音频问答, LoRA, 表示探测, 激活因果干预]
categories: [论文速递]
description: "本文针对同一大型音频语言模型更依赖语音而轻视声音与音乐的问题，通过从编码到作答的表示探测与因果信息流分析定位音乐融合不足与声音读出受限两处瓶颈，并提出早期与晚期低秩适配结合诊断引导目标的瓶颈针对适配，在三款模型上将分布内非语音准确率与音频贡献平均提升 7.0 个百分点与 3.9 个百分点，代价是音乐增益较小且需额外适配训练与语音保持约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.13543"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "并非所有音频都被利用：语音与非语音差距的诊断与瓶颈针对适配"
paper_digest_original_title: "Not All Audio Counts: Diagnosing and Mitigating the Speech-Nonspeech Gap in Large Audio-Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.13543v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.13543v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.13543v1.pdf"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对同一大型音频语言模型更依赖语音而轻视声音与音乐的问题，通过从编码到作答的表示探测与因果信息流分析定位音乐融合不足与声音读出受限两处瓶颈，并提出早期与晚期低秩适配结合诊断引导目标的瓶颈针对适配，在三款模型上将分布内非语音准确率与音频贡献平均提升 7.0 个百分点与 3.9 个百分点，代价是音乐增益较小且需额外适配训练与语音保持约束。"
paper_digest_reader_sections: [{"heading":"同一模型为何更依赖语音：准确率掩盖的音频利用差距","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从波形到选项字母：四阶段信息流程与定位分析干预路线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可解码不等于被利用：编码探测与逐层补丁揭示的分工瓶颈","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"瞄准早期融合与晚期读出的低秩适配与诊断引导训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"声音大涨而音乐小涨：准确率、音频贡献与敲除检验的一致证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"早期晚期联合与目标分工：阶段消融与损失消融的归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证条件与复现选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Rutgers University"],"name":"Ziqi Wang"},{"affiliations":["Southeast University"],"name":"Boyan Han"},{"affiliations":["Southeast University"],"name":"Yiwei Wang"},{"affiliations":["University at Buffalo, SUNY"],"name":"Junsong Yuan"},{"affiliations":["Southeast University"],"name":"Yujun Cai"}]
paper_digest_abstract_sha256: "1f89e6489dd0ff5750cfc47a28bdce0b62238b8af58fd622d1219f9d357d648f"
paper_digest_sidecars: {"citation.bib":{"sha256":"d03e8196144526d82655f98d01ee6788f4a19113620b4f190d5ff8c5dc94fffd","url":"/audio-research-portal/client/papers/2026-12-09/2612-13543/citation.bib"},"citation.json":{"sha256":"4f893dcf202949259f1f0f18dcf0996133f5b71c016871550e918b9a3f49ff2e","url":"/audio-research-portal/client/papers/2026-12-09/2612-13543/citation.json"},"citation.ris":{"sha256":"2a83f66eab2b8cfe7d2ff173784dc9f83a18fb5677ecea8866765ddfae590dbd","url":"/audio-research-portal/client/papers/2026-12-09/2612-13543/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ade343add1ef2c5695c4275b942b14b3923f9ecff3333bd8c3217650496f36ea","url":"/audio-research-portal/client/papers/2026-12-09/2612-13543/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "456b2244958d3d777847761171b513cf7c213354ddae27a20887f66939d6b28c"
paper_digest_api_reader_plan_sha256: "25c4301740d3ebea1d437400c69c15f22b0c188030c1ed72ac663916f44d6f53"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6b7df80431be1a03e6d8f9bf4870bd0f6cfa5c9df341baec4fe029e32a5be6bb"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "dcb4d1c479e72566f2579b02983a7b8353dc094c7b82bb1d6f01e71aeb1905af"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3bf9ec3a805676f0e35b14f7a318d5de504415104b7cf5f8975200f7d2aa4c17"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "deb12d8d57b41c0b46ce8758c5205e62187548431c7101ad419f19a70883962d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 并非所有音频都被利用：语音与非语音差距的诊断与瓶颈针对适配

> 英文题目：*[Not All Audio Counts: Diagnosing and Mitigating the Speech-Nonspeech Gap in Large Audio-Language Models](https://arxiv.org/abs/2612.13543v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Ziqi Wang：Rutgers University
- Boyan Han：Southeast University
- Yiwei Wang：Southeast University
- Junsong Yuan：University at Buffalo, SUNY
- Yujun Cai：Southeast University

## 📌 核心摘要

**问题与瓶颈：** 本文研究多项选择式音频问答中的语音与非语音利用差异，输入为音频 a 、问题 q 与候选答案集，输出为正确选项序号，覆盖语音、声音与音乐三类。大音频语言模型（large audio-language model，LALM）常依赖文本先验作答，即使非语音任务准确率尚可，也可能并未真正使用音频证据。作者在 MMAR 上的初步试验显示，屏蔽音频注意力后语音准确率平均多下降 92%，其音频贡献增益（audio contribution gain，ACG）平均高出非语音 123%，说明同一模型对语音更依赖音频，而对声音与音乐存在系统性利用不足，根因不在单纯编码器能力。

**核心思路与方法架构：** 本文冻结音频编码器、模态适配器与语言模型全部预训练权重，仅在早期四分之一层查询与键投影和晚期三分之一层注意力输出与前馈下投影引入低秩适配（Low-Rank Adaptation，LoRA），并用诊断引导损失联合优化。沿单样本追踪，音频先经编码器 E 与适配器 P 得到音频词元 A，再与问题及选项文本词元拼接输入语言模型，早期层完成音频到文本整合，中间层将证据传播至答案位置，晚期层在答案位置比较各选项字母对数几率以选出答案。整合损失以语音恢复曲线为参照约束非语音早期恢复率，读出损失将冻结基座全输入与敲除对数几率之差放大的目标分布蒸馏给适配模型，再辅以音频接地与语音保持约束，从而分别疏通音乐整合瓶颈与声音读出瓶颈。

**关键实验与核心代价：** 在 MMAU-Pro、MMAR 的留出测试集与 AIR-Bench 外部分布集上，对 MOSS-Audio-4B-Instruct、MOSS-Audio-8B-Instruct 与 Audio Flamingo 3 的评测显示，瓶颈导向适配（bottleneck-targeted adaptation，BTA）将分布内非语音平均准确率提高 7.0 个百分点，音频贡献增益提高 3.9 个百分点，分布外非语音准确率提高 2.0 个百分点。以 MMAU-Pro 声音任务为例，MOSS-Audio-4B-Instruct 准确率从 50.5% 提高至 65.0%，MOSS-Audio-8B-Instruct 从 46.6% 提高至 68.0%，Audio Flamingo 3 从 53.9% 提高至 70.4%。代价方面，适配仅用常规 LoRA 约 43% 至 55% 的可训练参数，少于模型总量 0.1%，语音准确率变化至多 1.7 个百分点。关键对照显示，常规 LoRA 在该声音任务上准确率达 66.0% 却使音频贡献增益下降 1.6 个百分点，本文方法准确率为 65.0% 且使增益上升 2.8 个百分点，说明准确率提升并不必然源于音频利用。任务均为选项对数几率评分，未涉及人工主观 MOS，亦未报告 UTMOS、DNSMOS 等神经代理指标。

**适用边界与深读导览：** 结论成立依赖于多项选择问答、完整音频输入与冻结基座加轻量适配的离线评测设定，音乐增益普遍小于声音，外部分布增益较为温和，未覆盖多声源混合、音视频联合推理、流式或实时部署场景。论文给出代码链接可访问，但仓库当前仅见文档框架，尚未确认公开可用，权重、划分脚本与检查点发布均未提及。后续深读可围绕早期文本表示恢复不足如何解释音乐失效，以及答案位置可解码信息为何难以转化为声音正确率展开核查。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ziqiwang0908/Not-All-Audio-Counts> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一模型为何更依赖语音：准确率掩盖的音频利用差距

大型音频语言模型已能处理语音、声音与音乐的理解与推理问答，但高准确率并不总意味着真正使用了音频证据。教学例子是，当问题提到牛场而录音只有鸟鸣时，模型仍可能依据文字先验回答牛叫。本文聚焦选择题问答，每题包含音频、问题与候选答案，要求模型在答案位置输出选项字母，因此需要区分准确率与音频贡献。

为分离音频作用，原文采用音频敲除，在保持输入序列不变的前提下阻断语言模型各层对音频词元的注意力，比较完整输入与敲除后的准确率与正确答案概率。准确率下降与音频贡献增益分别度量决策层与概率层的依赖强度。在 MMAR 数据集上，三款模型的语音准确率更高，且语音的准确率下降平均比非语音高 92%，音频贡献增益平均高 123%，构成所谓语音与非语音差距。

核心问题是，同一模型内的这种差距究竟来自何处。原文假设差距主要形成于语言模型处理阶段，而非单纯编码器能力不足。依据架构，音频先经编码器与模态适配器得到音频词元，再与问题和选项文本共同进入语言模型，经历音频编码、音频到文本融合、文本到答案传递与答案读出四个阶段。后续诊断将先检验编码可解码性，再追踪语言模型内部的信息流。

### 从波形到选项字母：四阶段信息流程与定位分析干预路线

以一道音乐选择题为例，输入为一段旋律录音与问题文本，哪种乐器演奏旋律及钢琴、吉他等候选项。原文未披露采样率、帧率、特征维度与码本结构，因此只能追踪符号级流程。第一步，音频编码器提取特征并经适配器映射为音频词元序列。第二步，问题与选项经词嵌入得到文本词元。第三步，两路词元拼接进入语言模型。第四步，模型在答案位置对各选项字母计算对数几率并取最大者作答。

[![原论文 Figure 2：Audio information flow and mechanistic analysis in LALMs.](https://arxiv.org/html/2612.13543v1/method_analysis.png)](https://arxiv.org/html/2612.13543v1/method_analysis.png)

*论文图 2：四阶段信息流程与两种互补分析示意，突出音乐融合与声音读出瓶颈位置（原论文 Figure 2）。*

该示意上半部分对应音频编码、音频到文本融合、文本到答案传递与答案读出四个阶段，下半部分对应两种互补分析。左侧激活补丁通过在敲除条件下回填完整输入的文本或答案表示，度量音频效应恢复比例。右侧表示探测检验编码器输出、适配器输出与答案位置隐状态的可解码性，并区分可解码与真正驱动预测的差异。图中突出音乐融合不足与声音读出受限两处瓶颈。

研究遵循定位到分析再到干预的路线。先比较三类音频从编码到预测的利用强度以定位差距，再分析融合、传递与读出的恢复曲线与注意力模式以区分瓶颈，最后用针对性干预验证诊断并指导适配位置与训练目标的选择。所有机制分析均使用冻结基座模型，仅更新探测器参数，保证因果解释不受微调混杂影响。

### 可解码不等于被利用：编码探测与逐层补丁揭示的分工瓶颈

编码器与适配器表示的线性探测显示，非语音信息依然高度可解码。在七项 AIR-Bench 分类任务上，三款模型的探测准确率远高于随机特征。以 MOSS-4B 为例，声音在编码器与适配器输出分别达到 85.0% 与 85.5%，而随机特征仅为 14.2%，两者相差不足 1.3 个百分点。与之对照，声音与音乐对最终预测的音频贡献增益仍明显低于语音，说明仅凭编码差异不足以解释差距。

为判断音频是直达答案还是经由文本中转，原文阻断答案位置对音频词元的直接注意力，同时保留其他音频到文本交互。直接效应以正确答案对数几率边距的变化度量，边距定义为正确选项对数几率减去其余选项中的最大值。完整敲除带来约 0.74 至 1.65 的边距下降，而仅阻断直达通路的变化绝对值不超过 0.02，表明主要影响经由中间文本表示传递，值得进一步考察融合、传递与读出。

音频到文本融合采用逐层激活补丁量化。在层 \(\ell\)，将敲除条件下融合位置集合 \(S_{integration}\) 的隐状态替换为完整输入对应值后继续前向，得到补丁边距 \(m^{patch}_{\ell}\)，并与完整边距 \(m^{full}\) 及敲除边距 \(m^{knockout}\) 比较，计算恢复比例 \(r_{\ell}\)。该比例按具有不可忽略音频效应的样本取中位数，逐层绘制恢复曲线，筛选要求边距差不小于 0.5 且词元数不超过 2,500。

\[r_{\ell}^{(S_{\mathrm{integration}})}=\frac{m_{\ell,S_{\mathrm{integration}}}^{\mathrm{patch}}-m^{\mathrm{knockout}}}{m^{\mathrm{full}}-m^{\mathrm{knockout}}}\]

该比值直觉是音频效应经文本恢复的比例，取值为 0 表示该层文本回填未恢复任何音频影响，取值为 1 表示完全恢复，分母过小时需经阈值筛选以避免不稳定。音乐的恢复曲线更弱且延迟，而声音与语音相近，传递阶段三类曲线则同步上升，说明差异源于融合而非传递。恢复目标的语音中位数曲线后续被用作融合损失的参考，引导非语音向语音的融合模式靠近。

注意力与读出诊断进一步分开两类瓶颈。文本到音频注意力显示声音有时低于音乐，但音乐融合恢复仍更差，说明注意力数值本身不能决定融合效果，指向音乐融合瓶颈。答案位置探测显示声音的可解码信息在敲除前后变化很小，指向读出瓶颈。验证性干预中，增强早期音频注意力使音乐音频贡献增益提升 2.40 个、1.90 个与 2.20 个百分点而声音几乎不变，调整答案读出则使声音提升 2.50 个、2.80 个与 2.80 个百分点，支持上述分工。

### 瞄准早期融合与晚期读出的低秩适配与诊断引导训练

瓶颈针对适配同时适配早期与晚期语言模型层，所有预训练参数保持冻结，仅优化新增低秩适配参数。早期 1/4 层负责加强文本对音频的融合，晚期三分之一层负责改善答案读出，两组参数联合优化并辅以音频依据与语音保持约束，在提升非语音利用的同时尽量维持语音性能。

#### 适配位置与整体流程

下图展示冻结与可训练边界的划分方式，左侧为编码器与适配器冻结，中间为早期与晚期可训练插入点，右侧为语言模型头冻结与答案选项示意，有助于一次看清参数冻结边界与梯度流动范围。

[![原论文 Figure 3：Bottleneck-Targeted Adaptation (BTA) in LALMs.](https://arxiv.org/html/2612.13543v1/method_bta.png)](https://arxiv.org/html/2612.13543v1/method_bta.png)

*论文图 3：瓶颈针对适配的冻结边界与早期晚期低秩插入位置示意（原论文 Figure 3）。*

早期层在查询与键投影加入低秩旁路以调节文本对音频的注意力，晚期层在注意力输出与多层感知机下投影加入旁路以增强已有音频证据的读出，中间层不做适配。音频词元与文本词元拼接后依次经过早期、中间与晚期层，最终隐状态经语言模型头得到各选项对数几率，训练信号仅更新两处低秩矩阵，主干权重不参与更新。

#### 早期融合与晚期读出的参数与目标

适配位置以层集合形式声明，其中 \(W_{q}\) 与 \(W_{k}\) 表示查询与键投影，\(W_{o}\) 与 \(W_{down}\) 表示注意力输出与多层感知机下投影，\(L_{early}\) 与 \(L_{late}\) 分别表示早期 1/4 层与晚期三分之一层。该声明明确了可训练边界，编码器、适配器与预训练语言模型权重全程冻结，梯度不进入主干，仅更新早期与晚期低秩矩阵。

\[\mathcal{W}_{\ell}^{\mathrm{LoRA}}=\begin{cases}\{W_{q},W_{k}\},&\ell\in\mathcal{L}_{\mathrm{early}},\\ \{W_{o},W_{\mathrm{down}}\},&\ell\in\mathcal{L}_{\mathrm{late}},\\ \varnothing,&\text{otherwise}.\end{cases}\]

该分段直觉是按信息阶段分配容量，早期调节如何关注音频，晚期调节如何使用已到答案位置的证据。若将适配集中于一端，则另一瓶颈难以缓解。位置选择由恢复曲线指导，早期覆盖音频效应融入文本的区间，晚期覆盖答案位置恢复上升的区间，梯度仅流经两组低秩矩阵，从而实现小参数量的针对性调整。

融合目标以语音恢复中位数曲线为参考，为每层设定目标 \(\rho_{\ell}\)，以当前适配模型的恢复比例 \(r_{\ell}\) 比较，仅惩罚低于目标的早期层并取平方。该设计使落后越多的层获得越大的梯度，领先的层不产生惩罚，避免过度融合带来的表示偏移。

\[\mathcal{L}_{\mathrm{int}}=\sum_{\ell\in\mathcal{L}_{\mathrm{early}}}\left[\max\left(0,\rho_{\ell}-r_{\ell}^{(S_{\mathrm{integration}})}\right)\right]^{2}.\]

该损失直觉是拉齐非语音与语音的文本恢复过程，取值为 0 表示已达语音参考水平，落后越多惩罚越大，领先不惩罚以避免过度融合。极端情形下若语音参考本身偏低，目标自动降低。优化通过提升早期注意力与表示融合，间接增大完整与敲除之间的边距差，为后续读出提供可用证据。

读出目标构造增强音频对比的目标分布，其中 \(z^{full}_{base}\) 与 \(z^{knockout}_{base}\) 为冻结基座模型在完整与敲除下的对数几率向量，\(\beta\) 控制音频差异放大强度，经柔性最大化得到目标分布 \(\tilde{p}\)。该构造不引入外部标注，仅放大基座已有的完整与敲除差异。

\[\tilde{\mathbf{p}}=\operatorname{softmax}\left(\mathbf{z}_{\mathrm{base}}^{\mathrm{full}}+\beta\left(\mathbf{z}_{\mathrm{base}}^{\mathrm{full}}-\mathbf{z}_{\mathrm{base}}^{\mathrm{knockout}}\right)\right),\]

该分布直觉是将基座已有的音频差异放大为教学信号，\(\beta\) 为 0 时退化为基座完整预测，\(\beta\) 过大则可能放大噪声。仅当目标分布提高正确答案概率时才用于蒸馏，避免错误放大。下游通过散度约束引导适配模型向该分布靠近，从而更有效地使用已有音频证据支持正确选项。

读出损失以示性函数筛选样本，仅当 \(\tilde{p}_{y}\) 超过基座完整概率 \(p^{full}_{base,y}\) 时计算目标分布与适配模型完整分布 \(p^{full}_{\theta}\) 之间的散度。该条件保证只在对比信号有益时学习，避免在基座对比无效时引入噪声。

\[\mathcal{L}_{\mathrm{read}}=\mathbb{1}\left[\tilde{p}_{y}>p_{\mathrm{base},y}^{\mathrm{full}}\right]D_{\mathrm{KL}}\left(\tilde{\mathbf{p}}\,\|\,\mathbf{p}_{\theta}^{\mathrm{full}}\right),\]

该条件蒸馏直觉是只学习有益的放大，取值为 0 表示跳过该样本，取正表示拉近分布。训练还辅以音频依据约束与先验保持约束，前者要求完整边距大于敲除边距至少 \(\tau\)，后者约束敲除预测接近冻结基座以防通过压低无音频预测虚增音频增益。语音样本采用交叉熵加双条件蒸馏保持性能，非语音样本联合多项损失优化同一组低秩参数。

### 声音大涨而音乐小涨：准确率、音频贡献与敲除检验的一致证据

评测采用选择题作答协议，以答案位置各选项字母对数几率最大者为预测，并经柔性最大化计算正确答案概率。准确率度量总体问答性能，准确率下降与音频贡献增益度量音频依赖。MMAR 与 MMAU-Pro 按音频类型分层划分为 60%、20% 与 20% 的训练、验证与测试集，可训练方法在各基准分别适配。跨基准泛化使用 MMAU-Pro 适配模型评测 AIR-Bench 中语音、声音与音乐各 500 题共 1,500 题固定集合，保证同一批样本比较。

#### 主准确率对比与语音保持

下表为三款模型在分布内与分布外的准确率精简对比，仅展示 MMAU-Pro 语音、声音与音乐及九项平均值，保留基座与可训练对照，MMAR 与 AIR-Bench 分列见原文完整 Table 1（本精简表未列出）。

| Method | #Params | MMAU-Pro (ID) Speech | MMAU-Pro (ID) Sound | MMAU-Pro (ID) Music | Avg |
| --- | --- | --- | --- | --- | --- |
| Base model | – | 57.5 | 50.5 | 68.0 | 57.0 |
| LoRA (Hu et al., 2022) | 5.90M | 63.7 | 66.0 | 72.9 | 62.6 |
| MSG (Ren et al., 2026) | 5.90M | 63.7 | 65.5 | 72.5 | 63.4 |
| BTA (Ours) | 2.56M | 56.4 | 65.0 | 69.4 | 60.2 |
| Base model | – | 65.4 | 46.6 | 70.4 | 59.9 |
| LoRA (Hu et al., 2022) | 7.67M | 71.5 | 70.9 | 70.8 | 65.6 |
| MSG (Ren et al., 2026) | 7.67M | 70.9 | 70.9 | 75.4 | 65.2 |
| BTA (Ours) | 3.32M | 64.2 | 68.0 | 72.2 | 64.7 |
| Base model | – | 60.9 | 53.9 | 70.1 | 61.2 |
| LoRA (Hu et al., 2022) | 5.05M | 62.6 | 68.9 | 70.8 | 63.3 |
| MSG (Ren et al., 2026) | 5.05M | 60.9 | 71.4 | 73.9 | 65.4 |
| BTA (Ours) | 2.77M | 60.9 | 70.4 | 71.1 | 63.6 |

在 MMAU-Pro 声音任务上，瓶颈针对适配相对基座提升 14.5 个、21.4 个与 16.5 个百分点，分别对应 MOSS-4B、MOSS-8B 与 Audio Flamingo 3，音乐提升较小，语音变化在负 1.2 至 0 之间。平均准确率显示该方法在多数设置下并未超过常规低秩适配与模态门控，说明准确率最优并非其强项，优势需结合音频贡献判断，而语音基本保持是约束设计的结果。

为理解准确率背后的依赖差异，下图对比完整输入与音频敲除下的准确率及音频贡献增益，按语音、声音与音乐分色展示，有助于判断高准确率是否真正来自音频证据。

[![原论文 Figure 1：Preliminary study on MMAR across three LALMs.](https://arxiv.org/html/2612.13543v1/pre_study.svg)](https://arxiv.org/html/2612.13543v1/pre_study.svg)

*论文图 1：三款模型在完整输入与音频敲除下的准确率下降与音频贡献增益对比（原论文 Figure 1）。*

左图以实心与空心点表示完整与敲除准确率，竖线长度为下降幅度，语音下降普遍大于声音与音乐，如 MOSS-4B 语音下降 24.1 个百分点而音乐仅 3.9 个百分点。右图音频贡献增益同样呈语音高于非语音排序，MOSS-4B 语音为 20.4% 而音乐为 3.7%，Audio Flamingo 3 语音为 12.8% 而音乐为 3.8%，表明非语音准确率更多依赖文字先验。

#### 音频贡献与敲除检验

下表为瓶颈针对适配相对基座的音频贡献增益变化，括号内为配对符号秩检验的 P 值，覆盖 3 模型与三基准的语音、声音与音乐共 27 格，可直接核对显著性与泛化情况。

| Benchmark | Model | Speech | Sound | Music |
| --- | --- | --- | --- | --- |
| MMAU-Pro | MOSS-4B | +0.4 (0.86) | +2.8 (0.001) | +2.9 (0.06) |
| MMAU-Pro | MOSS-8B | −0.8 (0.52) | +5.1 (<0.001) | +1.4 (0.38) |
| MMAU-Pro | Audio Flamingo 3 | +0.4 (0.36) | +7.9 (<0.001) | +3.5 (0.18) |
| MMAR | MOSS-4B | +0.6 (0.71) | +6.0 (0.04) | +4.6 (0.08) |
| MMAR | MOSS-8B | +1.2 (0.57) | +7.5 (0.02) | +1.1 (0.93) |
| MMAR | Audio Flamingo 3 | −0.1 (0.44) | +2.3 (0.20) | +1.7 (0.35) |
| AIR-Bench | MOSS-4B | +0.2 (0.69) | +1.1 (0.04) | +1.4 (0.19) |
| AIR-Bench | MOSS-8B | −0.1 (0.54) | +4.2 (0.01) | +4.5 (0.01) |
| AIR-Bench | Audio Flamingo 3 | +0.4 (0.03) | +5.1 (<0.001) | +3.9 (0.001) |

18 格非语音设置全部为正，声音在 MMAU-Pro 上三模型分别提升 2.8 个、5.1 个与 7.9 个百分点且 P 值均小于 0.01，音乐提升多为正但 P 值常大于 0.05。跨基准的 AIR-Bench 声音与音乐亦为正，如 MOSS-8B 分别提升 4.2 个与 4.5 个百分点且显著，语音变化多在零附近波动，表明方法主要增强非语音的音频依赖而非普遍抬高概率。

下表对比完整音频与敲除条件下的准确率增益，每格为完整增益与敲除增益的配对写法，可检验提升是否依赖音频存在。

| Method | MOSS-4B | MOSS-8B | Audio Flamingo 3 |
| --- | --- | --- | --- |
| LoRA | +15.5/+22.3 | +24.3/+23.3 | +15.0/+14.1 |
| MSG | +15.0/+22.3 | +24.3/+23.8 | +17.5/+14.1 |
| BTA | +14.5/+7.8 | +21.4/+9.7 | +16.5/+4.9 |

常规低秩适配与模态门控在敲除后仍保留大幅增益，如 MOSS-4B 分别保留 22.3 个百分点的敲除增益，而瓶颈针对适配的敲除增益降至 7.8 个百分点。MOSS-8B 与 Audio Flamingo 3 呈现相同模式，瓶颈针对适配的敲除增益分别为 9.7 个与 4.9 个百分点，明显小于对照方法的 23 个以上与 14.1 个百分点，说明其准确率提升更依赖音频存在。

为定位差距出现的阶段，下图展示逐层恢复曲线与直达通路效应，上下行分别对应融合与传递恢复，右侧散点为阻断答案直达注意力的边距变化。

[![原论文 Figure 6：Audio information flow through text representations in LALMs.](https://arxiv.org/html/2612.13543v1/patch_curves.svg)](https://arxiv.org/html/2612.13543v1/patch_curves.svg)

*论文图 6：融合与传递恢复曲线及阻断直达注意力后的边距变化散点（原论文 Figure 6）。*

上行融合恢复呈倒 U 形，音乐曲线在中间层弱于语音且上升延迟，声音则与语音接近。下行传递恢复在深层同步上升，三类曲线形态相近，表明传递并非主要差异来源。右侧直达效应散点集中于零附近，绝对值不超过 0.02，与完整敲除的 0.74 至 1.65 相比可忽略，支持音频经由文本中转的判断。

下表量化完整敲除与仅阻断答案直达注意力的对数几率边距变化，正值表示相对完整输入的下降，可直接比较两类干预的量级差异。

| Intervention | Model | Speech | Sound | Music |
| --- | --- | --- | --- | --- |
| Complete audio knockout | MOSS-4B | 1.65 | 0.92 | 1.58 |
| Complete audio knockout | MOSS-8B | 1.55 | 0.88 | 1.41 |
| Complete audio knockout | Audio Flamingo 3 | 0.98 | 0.74 | 1.17 |
| Direct-path blocking | MOSS-4B | 0.014 | 0.007 | 0.006 |
| Direct-path blocking | MOSS-8B | 0.015 | −0.016 | 0.008 |
| Direct-path blocking | Audio Flamingo 3 | −0.010 | 0.001 | −0.004 |

完整敲除在 3 模型三类音频上带来 0.74 至 1.65 的下降，语音普遍大于非语音中的声音。直达阻断的变化在负 0.016 至 0.020 之间，部分为负表示略有上升，量级不足完整敲除的 3%，证实直接音频到答案通路影响有限，促使后续诊断聚焦文本融合与答案读出。

### 早期晚期联合与目标分工：阶段消融与损失消融的归因

下表为 MOSS-4B 上的阶段与损失消融精简对比，展示分布内两基准的声音与音乐准确率、音频贡献增益及平均值，完整行列与语音保持设置见原文完整 Table 5（本精简表未列出）。

| Configuration | MMAU-Pro (ID) Acc. Snd. | MMAU-Pro (ID) Acc. Mus. | MMAU-Pro (ID) ACG Snd. | MMAU-Pro (ID) ACG Mus. | MMAR (ID) ACG Snd. | MMAR (ID) ACG Mus. | Avg ACG |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Base model (Yang et al., 2026) | 50.5 | 68.0 | 1.8 | 15.4 | 13.6 | 0.2 | 12.8 |
| BTA (Full) | 65.0 | 69.4 | 4.6 | 18.3 | 19.6 | 4.8 | 15.7 |
| Early-only | 61.2 | 70.8 | 4.8 | 15.6 | 14.1 | −0.5 | 13.1 |
| Late-only | 61.7 | 69.7 | 3.3 | 15.3 | 13.4 | 0.3 | 12.5 |
| w/o Readout Loss (Li et al., 2023b) | 61.7 | 71.5 | 2.1 | 15.7 | 10.5 | −1.4 | 11.6 |
| w/o Integration Loss | 66.0 | 72.9 | 6.8 | 13.9 | 13.4 | −0.3 | 13.2 |

联合适配早期与晚期层的平均音频贡献为 15.7%，高于仅早期 13.1% 与仅晚期 12.5%，在 MMAR 音乐上完整方法为 4.8% 而单阶段为负 0.5% 与 0.3%，声音亦呈现联合优势。移除融合损失使音乐音频贡献从 18.3% 降至 13.9% 并从 4.8% 降至负 0.3%，移除读出损失使声音从 4.6% 降至 2.1% 并从 19.6% 降至 10.5%，移除依据或先验约束亦降低平均音频贡献。唯一例外是 MMAU-Pro 声音上仅早期略高于完整方法，说明单项指标存在波动，但跨基准一致性仍支持分工。

原文完整 Table 6（本精简表未列出）比较相同低秩结构下的纯交叉熵训练与完整方法，纯交叉熵在语音、声音与音乐上分别带来 1.8 个、10.6 个与 3.7 个百分点的准确率变化与负 2.3 个、1.3 个与 0.6 个百分点的音频贡献变化，而完整方法对应负 1.1 个、14.5 个与 1.4 个百分点的准确率变化及 0.4 个、2.8 个与 2.9 个百分点的音频贡献变化。纯交叉熵音乐准确率更高但音频贡献提升很小，表明诊断引导目标在保持语音音频贡献的同时更有效地提升非语音利用。去除语音保持后，语音音频贡献从 22.9% 降至 19.4% 并从 23.9% 降至 20.2%，证实保持约束的必要性。

### 结论成立的前提、未验证条件与复现选型建议

结论依赖若干明确前提。任务限于单音频单问题的选择题问答，作答以选项字母对数几率最大者为准，音频依赖以敲除前后的准确率与概率差度量。激活补丁仅取每类前 40 个满足边距差不小于 0.5 且词元数不超过 2,500 的样本并取中位数曲线，干预位置经验证集音频贡献增益选择。分布内指各自基准的 20%  hold-out 测试集，分布外指 MMAU-Pro 适配模型在 1,500 题 AIR-Bench 固定集上的表现，显著性来自配对符号秩检验。

未验证范围同样清晰。原文未涉及多声源混合、联合视频推理、流式分块与前瞻延迟，也未披露采样率、帧长与实时系数，因此不能推断流式部署成本。评测仅用准确率与模型概率派生的音频贡献，未报告人工听测与校准区间，音乐增益本身较小且部分不显著，跨基准声音与音乐提升温和。常规低秩适配在准确率上时有更高值，说明若只看准确率会高估音频利用。

复现需区分三件事。数据划分须按音频类型分层复现 60%、20% 与 20% 的比例，并固定 AIR-Bench 各 500 题的抽样与任务配比。参数冻结边界须保持编码器、适配器与主干冻结，仅训练早期查询与键投影及晚期输出与下投影的低秩参数。公开状态方面，论文正文给出仓库链接，但本次核验仅见文档框架，尚未确认代码与权重文件公开可用，不可视为已公开或可复核训练与评测流程，需以原文描述与后续核验为准。

工程选型上，若目标为声音问答且需证明依赖音频，应优先保证晚期读出适配与读出蒸馏，并用完整与敲除增益对比检验。若目标为音乐问答，应优先保证早期融合适配与语音参考的融合损失，并接受增益较小与显著性偏弱的现实。参数预算有限时，该方法以约 43% 至 55% 的可训练参数实现更可靠的音频依赖，同时以音频依据与先验保持约束防止虚增，适合对可解释性与语音保持有要求的场景。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，评测使用问答音频与文本选项拼接输入，激活补丁筛选至多 2,500 个词元且边距差不小于 0.5 的样本，原文未报告延迟与 RTF。
- **训练与评测数据**：训练与评测使用 MMAR 与 MMAU-Pro 选择题问答，按音频类型分层划分为 60%、20% 与 20% 的训练、验证与测试集，跨基准泛化使用 AIR-Bench 基础理解任务中语音、声音与音乐各 500 题共 1,500 题固定评测集。
- **算力与训练耗时**：原文未披露设备型号数量与训练步数耗时，机制分析使用冻结基座模型且仅更新探测器参数，适配阶段冻结编码器、适配器与语言模型预训练权重，仅优化早期与晚期低秩适配参数。
- **核心超参数与配置**：早期四分之一层适配查询与键投影，晚期三分之一层适配注意力输出与多层感知机下投影，读出干预候选层取约二分之一、八分之五与四分之三深度并以验证集音频贡献增益选择设置，原文未披露秩、学习率与批大小。
- **推理速度与部署开销**：可训练参数量为 2.56M、3.32M 与 2.77M，约为常规低秩适配的 43% 至 55%，推理以答案位置选项字母对数几率最大者作答，原文未披露延迟、吞吐与显存。
- **开源产物与协议状态**：论文正文给出仓库链接，但本次资源核验仅见文档框架，尚未确认代码与权重文件公开可用，不可视为已公开或可复核训练与评测流程，需以原文描述与后续核验为准。
- **附录与补充材料要点**：本次证据未提供附录，关键补充包括七项分类探测细节、逐层恢复曲线与注意力干预设置，失效案例集中于音乐融合不足与跨基准增益收窄，未报告人工听测。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.13543v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：18 组非语音设定 ACG 相对基座均为正，MMAU-Pro 声音三模型分别提升 2.8、5.1 与 7.9 个百分点且配对 Wilcoxon 检验显著，真正提高音频利用。

- 核心优势：BTA 仅用 2.56M 参数约为常规 LoRA5.90M 的一半，MMAU-Pro 声音准确率从 50.5% 提升至 65.0%，语音变化至多 1.7 个百分点且分布外亦有增益。

- 主要短板：BTA 在 MMAU-Pro 声音准确率 65.0% 低于常规 LoRA66.0% 与 MSG65.5%，平均准确率 60.2% 亦低于两者，未实现全面领先须并列看待胜负。

- 主要短板：激活补丁每类仅用前 40 个筛选样本代表性不足，音乐增益普遍小于声音且 CE-Only 同架构反而取得更高音乐准确率，存在准确率与利用背离。

- 主要短板：训练超参、LoRA 秩、硬件与数据预处理缺失较多，外部分布增益温和且部分 ACG 提高未达显著水平，文本注意力与整合效果不一致亦未解释。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
