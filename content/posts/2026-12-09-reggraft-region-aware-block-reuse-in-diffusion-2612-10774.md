---
title: "RegGraft: Region-Aware Block Reuse in Diffusion Transformers"
date: 2026-12-09
draft: false
tags: [音频生成, 机器人技能学习与适配, 迁移学习, 扩散模型]
categories: [论文速递]
description: "论文研究在只能保留有限连续块时应复用供体哪个深度区域，提出先用供体侧 CKA 选定中部再一次性拷贝参数的 RegGraft，在图像 80 个轮次将 SiT-XL/2 的 FID 从 17.97 降至 10.47，代价是长预算增益衰减且依赖可用供体与目视定界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10774"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "RegGraft 按区域复用扩散变换器中间块做一次性初始化"
paper_digest_original_title: "RegGraft: Region-Aware Block Reuse in Diffusion Transformers"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10774v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10774v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10774v1.pdf"
paper_digest_primary_task: "音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.robot-skill-learning-adaptation","label":"机器人技能学习与适配"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文研究在只能保留有限连续块时应复用供体哪个深度区域，提出先用供体侧 CKA 选定中部再一次性拷贝参数的 RegGraft，在图像 80 个轮次将 SiT-XL/2 的 FID 从 17.97 降至 10.47，代价是长预算增益衰减且依赖可用供体与目视定界。"
paper_digest_reader_sections: [{"heading":"从头训练代价高而整模复用受限时的连续区域选择难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只在初始化嫁接一次的双模式总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"供体侧 CKA 诊断与中部候选的提出方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保序对应与异构坐标重叠拷贝的执行细节","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"图像目标的固定预算扫描与早期阶段加速","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"机器人动作与音频目标上的同域优势","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨域供体区域对照与门控随机权重的归因","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界与复现核对及工程选型建议","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China","School of Computer Science and Informatics, University of Liverpool, Liverpool, United Kingdom"],"name":"Donghao Song"},{"affiliations":["Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China"],"name":"Dongxiao Hu"},{"affiliations":["Shenyang Institute of Automation, Chinese Academy of Sciences, Shenyang, China","University of Chinese Academy of Sciences, Beijing, China"],"name":"Yaoxu Wang"},{"affiliations":["Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China"],"name":"Jia Wang"},{"affiliations":["Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China"],"name":"Min Chen"},{"affiliations":["School of Advanced Manufacturing and Robotics, Peking University, Beijing, China"],"name":"Zhibo Pang"}]
paper_digest_abstract_sha256: "7a97a751bb0925387bd3fe440218a51b39696aae650bf6bd8a8cc1f88f7b49c2"
paper_digest_sidecars: {"citation.bib":{"sha256":"31fcaa270d9ca18933e50019aed47d0da30a471753d05fe09958cf21d9dd5946","url":"/audio-research-portal/client/papers/2026-12-09/2612-10774/citation.bib"},"citation.json":{"sha256":"178875be6d43c27b5356a319a4a8f512b34913e018f9de5d7ad7db280834f6bd","url":"/audio-research-portal/client/papers/2026-12-09/2612-10774/citation.json"},"citation.ris":{"sha256":"0afcbbdaa67e8794d55d5f1a893c5d30bc48f2eae8043a28f4b1064c39fa8ea7","url":"/audio-research-portal/client/papers/2026-12-09/2612-10774/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e2d55609f5dd58de6f3c9d43f3513bf944dbbe183065a67ec17300154ffecaca","url":"/audio-research-portal/client/papers/2026-12-09/2612-10774/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "88a3dc296fd0ae38efe97bceb643c26056eb5aa8bc5c00452ef81201e655b9f4"
paper_digest_api_reader_plan_sha256: "4fc46a2ed9fc48f48ffb1d54c7c66a00322a7093cfea6aa7073590ee0ca744f1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "de483f11643459a5fe39f287ea7dd582402e8971cb40d68f18de4d5da402c214"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "3fb164adf5ef0a1263ad280315272253775dd3e575192651117688091659ef4c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "72aae74d863268c74df5d8284305533ee80370b992f55881fac777392f6c7d4f"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d1f087215b0deadf77d533294e17fe9e1b89b0ee2a6fc7ce9d4a418f747a87e9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 RegGraft 按区域复用扩散变换器中间块做一次性初始化

> 英文题目：*[RegGraft: Region-Aware Block Reuse in Diffusion Transformers](https://arxiv.org/abs/2612.10774v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[机器人技能学习与适配](/audio-research-portal/papers/?concept=task.robot-skill-learning-adaptation)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 6.6/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI


## 👥 作者与机构

- Donghao Song：Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China；School of Computer Science and Informatics, University of Liverpool, Liverpool, United Kingdom
- Dongxiao Hu：Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China
- Yaoxu Wang：Shenyang Institute of Automation, Chinese Academy of Sciences, Shenyang, China；University of Chinese Academy of Sciences, Beijing, China
- Jia Wang：Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China
- Min Chen：Academy of Artificial Intelligence and Advanced Technology, Xi’an Jiaotong-Liverpool University, Suzhou, China
- Zhibo Pang：School of Advanced Manufacturing and Robotics, Peking University, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 扩散 Transformer（Diffusion Transformer）以重复块堆叠支撑图像、机器人动作与音频的高质量生成，但从零训练开销巨大，而完整检查点微调在参数预算受限、深度改变或任务接口失配时难以直接复用。已有模型增长与权重选择工作缺乏按深度选择子集的原则依据，而不同深度特征可迁移性差异显著。论文指出相邻层经残差、归一化与条件通路紧耦合，孤立块难以保留连贯上下文，因此需在固定块预算下回答应保留供体连续深度区间中哪一段作为目标初始化先验。

**核心思路与方法架构：** 与训练期持续约束表示的 REPA 与 LayerSync 路线不同，RegGraft 将迁移严格限定为一次性参数初始化，复用后仅用原生生成目标端到端优化，不引入辅助表示损失、冻结教师或推理期模块。方法先在供体侧用中心核对齐（Centered Kernel Alignment，CKA）诊断划分连续高相似区，SiT-XL/2 得到块 1–6、7–22 与 23–28 等候选，再以保序对应保持相对深度，形状兼容时整块直接复制参数字典，头数或宽度失配时对 Q、K、V、注意力输出与前馈投影做坐标重叠切片复制，未匹配表项与任务接口保留目标原生初始化，异构块残差门以 0.1 初始化，随后全部参数参与训练，机器人目标共享冻结视觉语言编码器，音频目标固定编码器与分词器。

**关键实验与核心代价：** 在 ImageNet-1K 上 256×256 潜变量与 80 个目标轮次无引导评测下，SiT-XL/2 的弗雷歇 Inception 距离（Fréchet Inception Distance，FID）从原生 17.97 变为复用 CKA 中间区 7–22 的 10.47，低于同规模 LayerSync 的 11.24，SiT-B/2 与 SiT-L/2 上也分别从 36.19 变为 26.42 和从 21.41 变为 12.76，但在 400 个轮次时 LayerSync 的 6.94 低于 RegGraft 的 8.13，早期增益随训练延长收窄。跨域异构复用中，RDT-1B 供体的 CKA 区 10–23 得 16.29，低于几何中间区 8–21 的 16.91，AudioX 供体的 5–15 得 17.02，低于几何区 7–17 的 17.45，配对区间均不含零。在 AudioCaps 上 5 万次迭代后，弗雷歇音频距离（Fréchet Audio Distance，FAD）从原生 4.92 变为同域复用的 3.28，跨域 SiT 复用为 4.53，仅用单一客观指标且无人工听测。代价侧，门控与随机对照及通道置换均使增益回落，说明坐标顺序与预训练切片均有贡献而非仅参数量效应。所有目标轮次计数均不含供体预训练。

**适用边界与深读导览：** 结论依赖供体可用、供体与目标块数可比、同预算同位置比较与早期轮次设定，SiT 的 CKA 区与几何中间重合故域内无法分离位置效应，跨域仅覆盖 2 对供体目标与 5 个配对种子，边界依赖目视划分且大幅深度差异下的同索引放置仍待验证，预算不受限时完整复用仍更强。深读可围绕中间区先验何时超越几何启发、门控激活与随机基线如何分解异构增益、以及早期加速为何在长程优化中衰减这条权衡主线核查证据链。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 从头训练代价高而整模复用受限时的连续区域选择难题

扩散变换器已成为图像与视频与音频与机器人动作生成的主干，其重复块结构从头训练需要极高算力。常规做法是整体微调整个预训练检查点，可一旦目标模型存在严格参数预算或深度变化或任务接口不一致，整模复用便不再可行。此时只能保留有限子集，问题就变为在固定预算下应保留供体哪个深度区域才能给出最有效的初始化先验。

已有主流路线各有具体瓶颈。表征引导类方法在训练全程持续约束内部表征，需要外部编码器或滑动平均模型或辅助损失与额外对齐模块，带来持续开销。模型增长类方法通过函数保持映射或插入块来扩展网络，但缺少子集选择的原则性判据。权重子集拷贝与模型拼接与模型合并则或只拷贝离散参数，或需学习接口，或依赖隐单元对齐，尚未系统回答深度方向连续区域的可迁移性差异。

论文把输入输出界定得很清楚。供体是已在原生域充分训练的扩散变换器，目标是同族但接口与头与任务条件可能不同的新生成器。目标保留自身输入接口与任务头与未选块为原生初始化，只把供体中部连续块作为参数级初始化单元。选择连续而非离散块的物理动机是残差与归一化与条件通路使相邻层紧耦合，连续序列在同等预算下保留更连贯的供体上下文。

这一界定直接导出可检验的判据。作者先用供体侧 CKA 发现在深度方向存在高相似的中部冗余区，再用等预算窗口扫描比较早期与中部与晚期与随机非连续等结构替代。图像供体 SiT-XL/2 的候选为第 1 至 6 块与第 7 至 22 块与第 23 至 28 块，机器人与音频供体则给出与几何中部不同的非中心候选，从而把位置先验与 CKA 先验分开检验。

### 只在初始化嫁接一次的双模式总体流程

RegGraft 把结构选择与张量匹配解耦为两个独立步骤。第一步与域关系无关，仅在供体侧用 CKA 定出连续中部候选。第二步再按形状兼容性走两条执行路径，形状一致时整本参数字典直接拷贝，头数或宽度不一致时做确定性坐标重叠子空间映射，未匹配表项与任务接口保持目标原生。组装完成后全参数用原生生成目标端到端优化，不加辅助表征损失，不冻结教师，也不引入推理时模块。

为理解与持续对齐范式的差异，先看五并列示意的最右一列与前四列的对照。前四列分别对应外部编码器约束与内部块约束与滑动平均模型约束与变分自编码器辅助约束，虚线在训练中反复回传对齐信号。最右列只有一个从预训练模型指向目标块的单向箭头，含义是一次性参数搬运而非持续约束。

[![原论文 Figure 2：Comparison between active representation alignment and region-aware block reuse.](https://arxiv.org/html/2612.10774v1/compare.png)](https://arxiv.org/html/2612.10774v1/compare.png)

*论文图 2：持续表征对齐与一次性块复用的对比，前者训练全程约束表征后者只在初始化拷贝（原论文 Figure 2）。*

该图左侧四个范式共用蓝色 DiT 与 SiT 块与橙色对齐模块，区别只在约束信号来源是预训练编码器或内部块或滑动平均模型或变分自编码器。右侧 RegGraft 没有橙色对齐模块，预训练块虚框整体搬运至目标块实框后即结束，后续训练只用原生生成目标。这种零持续开销是全文方法与 LayerSync 等方法的本质分工，也是后文可组合性实验的前提。

形式化上供体与目标被统一记为接口与块序列与任务头的三元组，指标 \(q\) 取 \(s\) 为供体取 \(t\) 为目标，\(S^{q}\) 为输入接口，\(\mathcal{B}^{q}_{i}\) 为第 \(i\) 个变换器块，\(L_{q}\) 为块数，\(H^{q}\) 为任务头。

\[\mathcal{M}^{q}=\left(S^{q},\{\mathcal{B}^{q}_{i}\}_{i=1}^{L_{q}},H^{q}\right),\qquad q\in\{s,t\},\]

该记号的计算目标是明确嫁接的作用边界。RegGraft 只改动与供体中部配对的目标块，未选中块与目标接口与任务头与未匹配表项一律原生。下标 \(i\) 为块序号，范围是 1 至 \(L_{q}\)，向量与矩阵维度由各自宽度与头数决定。该式输出的不是数值而是结构划分，直接驱动后文保序对应只在等长连续区间内建立，不改变放置之外的任何参数。

### 供体侧 CKA 诊断与中部候选的提出方式

CKA 估计完全在单个供体内完成，从不跨模态比较。作者取固定原生域输入的一个批量，规模 \(N\) 为 128，图像为类别标签条件，机器人为观测加语言条件，音频为文本条件。每个块输出记为 \(N \times T_{s} \times d_{i}\)，其中 \(T_{s}\) 已排除条件标记，\(d_{i}\) 为块宽度。同一估计内各块对共享采样输入与扩散时间步与噪声与条件，输出重塑为 \(N T_{s} \times d_{i}\) 后线性下采样至至多 512 个标记观测，且不做标记平均池化。

块对相似度的计算目标是量化两个块输出在观测轴上的核对齐程度，符号 \(X\) 与 \(Y\) 为中心化后的观测矩阵，\(F\) 为弗罗贝尼乌斯范数。

\[\operatorname{CKA}(X,Y)=\frac{\lVert X^{\mathsf{T}}Y\rVert_{F}^{2}}{\lVert X^{\mathsf{T}}X\rVert_{F}\,\lVert Y^{\mathsf{T}}Y\rVert_{F}}.\]

该式的统计直觉是格拉姆矩阵余弦的归一化形式，分子为交叉协方差能量，分母为各自自协方差能量的几何平均。若两块表征完全线性一致则取 1，若正交则趋近 0。极端下同块自比较为 1，随机独立表征接近 0。输出不直接更新参数，而是堆成块间矩阵后用目视找连续高相似区的显著跃变，从而提出候选分界。该文强调分界是候选提议而非精确最优，重复估计保持早中晚 3 段结构但个别边界可能移动一至两个块。

具体候选为 SiT-XL/2 的第 7 至 22 块，恰好等于几何中部 16 块窗口。RDT-1B 为第 10 至 23 块而几何窗口为第 8 至 21 块，AudioX 为第 5 至 15 块而几何窗口为第 7 至 17 块。因此图像域检验的是宽中部先验，非图像供体检验的是偏离几何的 CKA 提议。稳定性方面最小设置下端点完全一致至少占 60%，其余设置占 80%，众数窗口在输入数与标记数与时间步重采样下保持不变。

### 保序对应与异构坐标重叠拷贝的执行细节

块对应采用等长保序映射。记供体区间为第 \(a_{s}\) 至 \(b_{s}\) 块，目标区间为第 \(a_{t}\) 至 \(b_{t}\) 块，长度均为 \(K\)。主配置用同索引放置即目标区间等于供体中部，偏移量 \(\delta\) 为 0。消融固定目标区间而改变供体源，从而改变 \(\delta\)。区间在目标训练前固定，形状兼容只控制块内拷贝而不决定放置。

对应函数的计算目标是保持相对深度顺序的一一映射，\(r\) 为区间内偏移，范围是 0 至 \(K-1\)。

\[\pi(a_{t}+r)=a_{s}+r,\qquad r=0,\ldots,K-1,\]

该式的机制直觉是平移对应而非重排，目标第 \(a_{t}+r\) 块只接受供体第 \(a_{s}+r\) 块。若 \(\delta\) 为 0 则同层对同层，若移位则整体平移。极端下若允许任意置换则破坏残差上下文，而保序保证连续上下文不被打散。输出直接决定后文哪个供体张量覆盖哪个目标张量，是放置消融中同索引优于移位的原因。

异构路径先做目标原生初始化，再对映射矩阵对做坐标重叠拷贝。RDT-1B 第 10 至 23 块映射至 SiT-XL/2 第 10 至 23 块，AudioX 第 5 至 15 块映射至第 5 至 15 块。融合的 QKV 张量先拆分为 Q 与 K 与 V 再各自拷贝重叠，注意力输出与前馈投影遵循同规则，一维偏置按输出重叠类推。自适应层归一化中 \(\gamma\) 为 0.1 时初始化嫁接块内所有注意力与前馈残差门，未嫁接门保持原生。该拷贝依赖隐维度与头顺序，不具备函数保持置换不变性。

下图左侧为形状兼容的整块精确拷贝，右侧为异构的三步子空间拷贝，阅读时注意图例中供体拷贝与目标原生与兼容子空间的填充区分。

[![原论文 Figure 4：RegGraft separates CKA-middle selection from parameter transfer.](https://arxiv.org/html/2612.10774v1/method.png)](https://arxiv.org/html/2612.10774v1/method.png)

*论文图 4：形状兼容直接整块拷贝与异构坐标重叠拷贝的执行路径与原生保留范围（原论文 Figure 4）。*

该图左侧蓝色供体块整体变为浅蓝目标块，箭头标注精确块拷贝。右侧先原生初始化融合 QKV 与多层感知机，再拆分 QKV 与映射注意力与多层感知机投影，最后只把兼容子空间搬入橙色目标块。图例用渐变表示供体拷贝参数，用网格加叉表示保留原生，用虚框表示拷贝的兼容子空间。结构含义是未匹配表项与接口与头永远不被覆盖。

重叠拷贝的计算目标是确定目标矩阵中哪个左上子块被覆盖，\(m_{o}\) 与 \(m_{i}\) 分别为输出与输入维的最小值，\(W^{t,0}\) 为原生初始化，\(W^{s}\) 为供体矩阵。

\[\begin{aligned} \displaystyle\mathbf{W}^{t} \displaystyle\leftarrow\mathbf{W}^{t,0}, \\ \displaystyle\mathbf{W}^{t}_{1:m_{o},\,1:m_{i}} \displaystyle\leftarrow\mathbf{W}^{s}_{1:m_{o},\,1:m_{i}}. \end{aligned}\]

该式的执行顺序是先整矩阵恢复原生，再用供体左上 \(m_{o} \times m_{i}\) 覆盖目标左上。若维度相等则退化为整矩阵拷贝，若供体更小则仅左上被覆盖而右下与下侧保持原生。极端下若重叠为空则等价于原生初始化，若门控过大则增益消失。输出作为初始化直接进入端到端生成目标的梯度更新，门控扫描显示 \(\gamma\) 为 1.0 时嫁接反而不如同门控的纯门控初始化。

### 图像目标的固定预算扫描与早期阶段加速

#### 固定预算下中部窗口的排序

图像评测固定为 ImageNet-1K 的 256×256 中心裁剪，经冻结变分自编码器映射为 32×32×4 隐变量。主指标为 FID（Fréchet Inception Distance），用 50,000 个生成样本与 250 步 ODE 采样且不用无分类器引导，数值越低越好。固定预算研究用在 ImageNet 训练 400 个轮次的 SiT 供体，目标除选中块外其余重初始化，比较的是哪个区域更适合初始化而非向未见分布的迁移。目标阶段轮次不含供体预训练，预算建模的是部分可用而非全局最优。

下表在 28 块主干中固定复用 \(K\) 为 16 块并扫描全部 13 个连续放置，各行共享供体检查点与目标模块与优化器与配对种子，表内 FID 为 5 个种子的均值，差异为同种子配对差。

| Window | FID@80 | Rank | Δ |
| --- | --- | --- | --- |
| CKA / geometric, 7–22 | 10.47 | 1 | – |
| Auto-CKA, 6–21 | 11.69 | 3 | −1.22 |
| Early, 1–16 | 14.42 | 11 | −3.95 |
| Late, 13–28 | 15.20 | 13 | −4.73 |
| Best non-CKA window, 8–23 | 11.32 | 2 | −0.85 |
| Random noncontiguous | 14.88 | – | – |

该表显示 CKA 与几何重合的第 7 至 22 块以 FID 10.47 排名第 1，优于最优非 CKA 窗口第 8 至 23 块的 11.32，配对均值差为负 0.85 且配对 95% 区间为负 0.88 至负 0.82。早期第 1 至 16 块为 14.42 排名第 11，晚期第 13 至 28 块为 15.20 排名第 13，随机非连续为 14.88。自动 CKA 启发式的第 6 至 21 块为 11.69 排名第 3，说明依赖相邻相似阈值的局部分界不如宽中部提议可靠。

#### 跨尺度早期增益与长预算收敛

下表比较三个尺度与不同目标阶段预算，所有行批量为 256 且不用引导，RegGraft 均用供体中部，SiT-XL/2 为第 7 至 22 块。基线为同架构从头训练，对照为 LayerSync 训练时对齐。

| Method | Params | Epochs | FID↓ |
| --- | --- | --- | --- |
| SiT-B/2 | 130M | 80 | 36.19 |
| + LayerSync | 130M | 80 | 30.00 |
| + RegGraft (SiT-B) | 130M | 80 | 26.42 |
| SiT-L/2 | 458M | 80 | 21.41 |
| + LayerSync | 458M | 80 | 14.83 |
| + RegGraft (SiT-L) | 458M | 80 | 12.76 |
| SiT-XL/2 | 675M | 80 | 17.97 |
| + LayerSync | 675M | 80 | 11.24 |
| + RegGraft (SiT-XL) | 675M | 80 | 10.47 |
| SiT-XL/2 | 675M | 200 | 12.18 |
| SiT-XL/2 | 675M | 400 | 10.11 |
| + LayerSync | 675M | 200 | 8.28 |
| + LayerSync | 675M | 400 | 6.94 |
| + RegGraft (SiT-XL) | 675M | 200 | 8.25 |
| + RegGraft (SiT-XL) | 675M | 400 | 8.13 |

该表在 80 个轮次呈现一致早期加速。130M 参数的 SiT-B/2 从 36.19 降至 26.42，458M 参数的 SiT-L/2 从 21.41 降至 12.76，675M 参数的 SiT-XL/2 从 17.97 降至 10.47，且三者均优于同预算 LayerSync 的 30.00 与 14.83 与 11.24。到 200 个轮次嫁接的 8.25 与 LayerSync 的 8.28 差异基本消失，到 400 个轮次嫁接为 8.13 而 LayerSync 为 6.94，长预算下后者更好。早期加中部复用更多块的做法因预算更大而不可比。

下图左侧为 80 至 800 个轮次的 FID-50K 曲线，右侧三组柱状分别为图像与动作与音频的基线与嫁接 headline。阅读时注意纵轴方向均为越低越好或成功率越高越好，图例区分 SiT-XL 基线与 AudioX 嫁接与 RDT-1B 嫁接与 SiT-XL 嫁接。

[![原论文 Figure 1：Early target-stage improvements across domains.](https://arxiv.org/html/2612.10774v1/pri.svg)](https://arxiv.org/html/2612.10774v1/pri.svg)

*论文图 1：三域早期目标阶段增益总览，图像曲线加三组柱状基线与嫁接对比（原论文 Figure 1）。*

该图曲线显示 SiT-XL 嫁接在 80 个轮次显著低于基线与两个跨域嫁接，随轮次增加差距收窄。柱状标注图像 FID 降低 41.7%，动作成功率提升 13.5 个百分点，音频 FAD 降低 33.3%。跨域对图像的改善小于同域，机器人 headline 与音频 headline 分别用同域 RDT-1B 与 AudioX 供体。所有增益都以供体可用为前提，轮次不含供体预训练。

下图为同引导尺度 4.0 下的定性对比，上行从头训练下行中部嫁接，列为 100K 与 200K 与 400K 检查点。

[![原论文 Figure 5：Qualitative comparison across training iterations.](https://arxiv.org/html/2612.10774v1/step_comparison_distinct_v2.png)](https://arxiv.org/html/2612.10774v1/step_comparison_distinct_v2.png)

*论文图 5：同条件早期检查点生成对比，上行为从头训练下行为中部嫁接（原论文 Figure 5）。*

该图共 8 组动物对象，每组上下配对比较同一检查点。早期 100K 时嫁接行的鹰与虎与斑马与孔雀与象与熊猫与犬的结构更完整，基线行轮廓更模糊或肢体缺失。到 400K 时两者差距缩小但嫁接行毛发与条纹仍更连贯。该定性现象与上表早期 FID 差距大而长预算差距小的定量趋势一致，不单独证明分布级最优。

### 机器人动作与音频目标上的同域优势

#### 机器人仿真与真机的成功率

机器人目标共用 RDT-1B 块架构与冻结视觉语言编码器，仿真在 RoboTwin 2.0 的 Adjust Bottle 与 Beat Block Hammer 下分 clean 与 randomized，仿真每任务每种子 100 回合并在 5 个种子上平均，真机四任务每任务 20 次试验。同域 RDT-1B 供体走形状兼容，跨域 SiT 供体走异构映射。预训练 RDT-1B 为上限而非等初始化基线。

下表列出仿真四列成功率与真机四任务计数，中间一行嫁接初始化为分组标题而非数据行。

| Method | Backbone | Bottle (Sim) Easy | Bottle (Sim) Hard | Hammer (Sim) Easy | Hammer (Sim) Hard | Real-World Tasks Hammer | Real-World Tasks Pick Coke | Real-World Tasks Stack | Real-World Tasks Place Block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RDT-1B (pretrained) | DiT-style | 79.8% | 70.6% | 75.6% | 37.4% | 12/20 | 13/20 | 6/20 | 15/20 |
| RDT-1B (scratch) | DiT-style | 56.0% | 13.8% | 51.6% | 1.8% | 6/20 | 7/20 | 0/20 | 7/20 |
| Grafted Initialization |  |  |  |  |  |  |  |  |  |
| RegGraft (SiT-XL) | DiT | 62.4% | 14.6% | 53.4% | 4.2% | 7/20 | 7/20 | 0/20 | 8/20 |
| RegGraft (RDT-1B) | DiT | 72.6% | 27.4% | 59.2% | 11.6% | 8/20 | 10/20 | 2/20 | 12/20 |

该表显示同域嫁接一致优于从头训练但仍低于预训练上限。仿真 Bottle 简单从 56.0% 升至 72.6%，困难从 13.8% 升至 27.4%，Hammer 简单从 51.6% 升至 59.2%，困难从 1.8% 升至 11.6%。跨域 SiT 嫁接仅小幅升至 62.4% 与 14.6% 与 53.4% 与 4.2%。真机每任务仅 20 次试验，计数为描述性，如放置积木同域为 12/20 而基线为 7/20，堆叠跨域仍为 0/20，跨任务不一致。

#### 音频生成的分布距离

音频目标用 AudioCaps 官方划分，每样本约 10 秒音频配自然语言描述，转入 AudioX 任务原生隐表示后训练 50,000 次迭代。编码器与分词器在基线与嫁接间冻结保持一致，差异只在选中块初始化。指标为 FAD（Fréchet Audio Distance，音频分布距离），越低越好，5 次运行标准差小于 0.5。预训练 AudioX 为上限。

下表比较同架构从头训练与跨域 SiT 嫁接与同域 AudioX 嫁接。

| Method | Backbone | FAD↓ |
| --- | --- | --- |
| AudioX (pretrained) | DiT-style | 1.59 |
| AudioX (scratch) | DiT-style | 4.92 |
| RegGraft (SiT-XL) | DiT | 4.53 |
| RegGraft (AudioX) | DiT | 3.28 |

该表显示同域 AudioX 嫁接从 4.92 降至 3.28，跨域 SiT 嫁接仅降至 4.53，预训练上限为 1.59。同域优势明显而跨域增益较小，与机器人域的相对排序一致。作者明确该单一基准与单一度量不足以确立与模态无关的迁移，结论仅限所测配对与预算。

### 跨域供体区域对照与门控随机权重的归因

#### 供体特定 CKA 与几何中部的等预算比较

跨域图像实验把机器人与音频完整模型嫁接到 SiT-XL/2 图像目标，但保留目标图像接口与头与条件与目标函数，因此检验的是中部块初始化而非供体整模执行目标任务的能力。等预算行共享块数与目标位置与映射与门控与优化器与种子，只有供体源区间变化，全量可映射复用因预算更大而单列为参考。目标阶段均为 80 个轮次。

下表给出每供体的块总数与复用长度与候选范围与窗口数，以及 CKA 与几何的均值加减标准差与升序排名与配对差的双侧 95% 区间。

|  |  |  | Range | Range |  | FID ± std | FID ± std | Rank | Rank |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Donor | Ls | K | CKA | Geom. | #W | CKA | Geom. | CKA | Geom. | Δ (95% CI) |
| RDT-1B | 28 | 14 | 10–23 | 8–21 | 15 | 16.29 ± 0.08 | 16.91 ± 0.10 | 1 | 4 | −0.62[−0.66,−0.58] |
| AudioX | 24 | 11 | 5–15 | 7–17 | 14 | 17.02 ± 0.09 | 17.45 ± 0.12 | 1 | 3 | −0.43[−0.46,−0.40] |

该表显示 RDT-1B 的 CKA 第 10 至 23 块以 16.29 加减 0.08 排名第 1，几何第 8 至 21 块为 16.91 加减 0.10 排名第 4，配对差为负 0.62 且区间为负 0.66 至负 0.58。AudioX 的 CKA 第 5 至 15 块为 17.02 加减 0.09 排名第 1，几何第 7 至 17 块为 17.45 加减 0.12 排名第 3，配对差为负 0.43 且区间为负 0.46 至负 0.40。窗口总数分别为 15 与 14，结论支持所测配对的供体特定 CKA 而非固定几何规则。

#### 门控激活与随机权重的分离

形状失配同时改变拷贝块的自适应层归一化门，因此需分离供体复用与门控激活。门控仅改目标门而不给供体张量，供体加原生门拷贝张量但恢复原生门值，随机权重嫁接保持同块同掩码同参数量同门控但把预训练切片换成匹配随机张量。

下表在同 CKA 目标块与同预算下报告 80 个轮次 FID，非随机配置 5 次运行标准差小于 0.5。

| Initialization | RDT-1B | AudioX |
| --- | --- | --- |
| Native target | 17.97 | 17.97 |
| Gate-only, γ=0.1 | 17.58 | 17.63 |
| Random-weight graft, γ=0.1 | 17.75 | 17.81 |
| Donor graft, native gate | 17.12 | 17.34 |
| Donor graft, γ=0.1 | 16.29 | 17.02 |

该表显示纯门控已能改善原生目标，RDT-1B 从 17.97 降至 17.58，AudioX 降至 17.63。供体加原生门进一步降至 17.12 与 17.34，供体加 0.1 门最低为 16.29 与 17.02。随机权重嫁接为 17.75 与 17.81，未能稳定匹配预训练切片，随机标准差达 1.08 与 1.22。预训练切片对 RDT-1B 帮助大于 AudioX，门控有贡献但不能完全解释增益。打乱通道与头顺序均使 FID 回升，门控为 1.0 时嫁接反而不如纯门控，说明该启发式拷贝依赖坐标顺序。

### 适用边界与复现核对及工程选型建议

该方法的首要边界是区域判据的可分离性。图像供体的 CKA 窗口与几何中部完全重合，因此同域实验无法分离 CKA 贡献与位置贡献。跨域扫描区分了两者但仅覆盖两个供体目标对与五个配对种子，窗口总数与种子规模有限。边界目前依赖对收敛 CKA 矩阵连续高相似区跃变的目视划分，重复估计众数稳定但个别端点可能移动一至两个块，未来需自动分割。

第二个边界是深度与预算假设。方法要求供体与目标块数可比，同索引放置在所测移位中最低，但块数差异很大时是否仍有效尚未验证。不等预算下把中部向前扩展至首块会进一步降低早期指标，说明源区域与复用量的联合效应未被完全解耦。若假设有兼容的完整检查点且复用预算不受限，完整检查点复用仍更强，嫁接只在有限预算与早期目标阶段最有用，长预算下训练时对齐反而反超。

复现核对需区分三件事。数据流程与优化器与评测协议在正文与附录已给出，包括批量与学习率与滑动平均与采样步数与样本量，仿真与真机演示与评估回合互不重叠。但代码、模型权重与数据的公开下载尚无法确认，读者需自行重建流程。目标阶段轮次不含供体预训练，比较时须固定架构与数据流程与预算并配对种子，否则早期增益不可比。

工程上若目标是快速得到可用的早期模型且手头已有同族或跨域供体，可优先试同索引中部嫁接并保持门控在较小值，同时保留接口与头为原生。若已在长预算下训练且能负担持续对齐，可把嫁接作为初始化再叠加训练时对齐以换取早期与中期的叠加收益。若供体深度差异大或任务接口完全不同，应先小预算验证 CKA 候选是否优于几何中部与随机权重，再决定是否扩大复用范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频侧每样本约 10 秒并转入 AudioX 任务原生隐表示，编码器与分词器冻结，目标阶段训练 50,000 次迭代后以 FAD 评测，图像侧以 256×256 中心裁剪经冻结 VAE 映射为 32×32×4 隐变量
- **训练与评测数据**：图像为 ImageNet-1K 及其官方划分与同一预处理流程，音频为 AudioCaps 官方训练验证测试划分，机器人仿真为 RoboTwin 2.0 的 Adjust Bottle 与 Beat Block Hammer 在 demo_clean 与 demo_randomized 下每任务 50 条演示，真机为双 Franka 四任务每任务 100 条遥操作演示
- **算力与训练耗时**：图像训练在 8 张 NVIDIA H200 上做分布式数据并行，全局批量为 256，软件为 Ubuntu 22.04 LTS 与 Python 3.10 与 PyTorch 2.4 与 CUDA 12.4，混合精度训练并在 CKA 与指标累积处按需用单精度
- **核心超参数与配置**：图像目标统一用 AdamW，学习率为 1×10−4，β1 为 0.9，β2 为 0.999，无权重衰减，评测用衰减 0.9999 的指数滑动平均，异构嫁接门控为 γ 为 0.1，同索引放置为默认，随机种子配对比较并用双侧 Student-t 给出配对 95% 区间
- **推理速度与部署开销**：评测用 50,000 个生成样本与 250 步 ODE 求解器，主比较不用无分类器引导，另在引导尺度 1.5 与 4.0 下报告引导评测与定性对比，原文未披露延迟与吞吐与显存的完整开销表
- **开源产物与协议状态**：原文未披露代码与权重与数据的公开下载状态，本次也未发现可验证的作者资源绑定，不可视为已公开或可直接运行，复现需按附录重建数据流程与训练配置
- **附录与补充材料要点**：附录给出供体 CKA 随 200K 至 2M 收敛的三组演化，边界稳定性在 5 次估计中众数不变，目标放置同索引最优，不等预算与通道置换与门控扫描等补充对照，引导生成与完整窗口扫描数值另表列出

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10774v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：80 轮次 SiT-XL/2 上 FID 由原生 17.97 降至 10.47 并优于同规模 LayerSync 的 11.24，且 B/L 尺度同样早期领先，固定预算 13 窗扫描中 CKA 窗排名第一。

- 核心优势：跨域 RDT-1B 与 AudioX 的 CKA 区分别以 16.29 和 17.02 优于几何区 16.91 和 17.45，配对 95% 区间不含零，且门控随机置换对照分离了预训练内容贡献。

- 主要短板：400 轮次时 RegGraft 的 8.13 落后于 LayerSync 的 6.94 且 200 至 400 仅提升 0.08，早期增益随长预算显著收窄，不支持长期最优主张。

- 主要短板：音频仅在 AudioCaps 上以单一客观 FAD 由 4.92 变为 3.28 且无人工主观听测，真机每任务 20 次试验仅为描述性计数，跨域仅 2 对供体与 5 个配对种子。

- 主要短板：SiT 域内 CKA 窗与几何中间重合无法分离位置效应，且边界依赖目视划分并假设供体目标块数可比，大深度差异同索引有效性仍开放。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
