---
title: "ShiKuang: Autoregressive in Time, Parallel in Polyphony"
date: 2026-12-24
draft: false
tags: [符号音乐生成, 扩散模型, 自回归模型, Transformer]
categories: [论文速递]
description: "ShiKuang 把每个起音时刻作为外层自回归步，在同一起音时刻内用遮蔽扩散并行生成同时发声的音符与属性，从而缓解逐音序列化的长度、顺序条件和吞吐瓶颈，但其收益受符号谱度量、每片容量与尚未验证的实时音频部署条件约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39052"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ShiKuang：按起音时刻自回归、同刻多音并行去噪的符号音乐生成"
paper_digest_original_title: "ShiKuang: Autoregressive in Time, Parallel in Polyphony"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39052v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39052v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39052v1.pdf"
paper_digest_version_manifest_sha256: "c9aacd942c555366cf73df2acb9ad1b89c805af6230078b0d1f17090cb2a5ba3"
paper_digest_primary_task: "符号音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.transformer","label":"Transformer"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "ShiKuang 把每个起音时刻作为外层自回归步，在同一起音时刻内用遮蔽扩散并行生成同时发声的音符与属性，从而缓解逐音序列化的长度、顺序条件和吞吐瓶颈，但其收益受符号谱度量、每片容量与尚未验证的实时音频部署条件约束。"
paper_digest_reader_sections: [{"heading":"逐音串行把同一时刻的和声选择拉成长序列","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"按起音时刻自回归、在同一时间片内并行去噪","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享和声计划、跨尺度记忆与反向去噪的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"遮蔽水平加权、辅助损失与文本分支的训练边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"分布保真、文本条件控制与主观听测的分层结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"规划、记忆、采样日程与声部可见性的可隔离贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、统计口径与复现部署条件","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zesheng Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chengchang Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Honggang Qi"}]
paper_digest_abstract_sha256: "259b33a6bde8ebaa148228044d37e0ea6182900115b13d7f6a9ca0589ae78ef4"
paper_digest_sidecars: {"citation.bib":{"sha256":"dfd0b5995337a9a665a4bc1e510630ffac5bcc7f0584b8c150090a8c6a7a5ccf","url":"/audio-research-portal/client/papers/2026-12-24/2612-39052/citation.bib"},"citation.json":{"sha256":"22201871ff966b91fbfb3dec99d9ff492569effb9705b6f2ea1ecc484add1c96","url":"/audio-research-portal/client/papers/2026-12-24/2612-39052/citation.json"},"citation.ris":{"sha256":"b19792f273b9ec65ee7738535a38a0631c7c0352684a5d845d83ededeb5e3ba4","url":"/audio-research-portal/client/papers/2026-12-24/2612-39052/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"98423cd22453a2c3aed08d72b5fc4990a1466d5abef5c0c6dec42a4f943ec20d","url":"/audio-research-portal/client/papers/2026-12-24/2612-39052/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "96cd74c1d7b99598b0b6135e7d2d0bdaf5348574ccb7cb97efb61f5ca3d121f4"
paper_digest_api_reader_plan_sha256: "e0d4c335536cbaf54cd1ddb84ec66b483d54014925da51e0c71282ca05abc7ca"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "151cd31085b9b99f5f10f8789a14cb66ce99f35fb25befc8521dc0188940d4cd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fce012dad3df04bc37e86ba4f8b013323ee2204c990540ba43bae594d0345ade"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ea3183c9f5edcbcee7d05329c1d23d982ef5f55e53c5cfbd8db4d14f7e7f1a9d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9dd0628262bdab0c7563d341ff1bd31ee4d8bfbff735994e6749d2f0dfb18e1c"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 ShiKuang：按起音时刻自回归、同刻多音并行去噪的符号音乐生成

> 英文题目：*[ShiKuang: Autoregressive in Time, Parallel in Polyphony](https://arxiv.org/abs/2612.39052v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.6/10 | 技术严谨 7.6/10 | 实验充分 7.9/10 | 清晰度 7.4/10 | 影响力 7.1/10 | 开源 6.0/10 | 可复现 7.8/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Zesheng Li：机构信息未能从 arXiv PDF 文本可靠映射
- Chengchang Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Honggang Qi：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 本文研究符号音乐编配：曲谱由带起音时间、乐器、音高、时值和可选力度的 MIDI 音符构成，任务是在已有旋律、低音、和弦或文本描述条件下生成多声部。逐音符自回归会把同一起音上的和弦拆成多次预测；给旋律增加同度叠奏只增加音符数而不增加起音，却会占用更多序列位置，使固定上下文覆盖更少的音乐。若按音高顺序串行解码，固定低音排在最后时，模型生成上方声部时看不到它；反转顺序又只会交换哪一侧外声部能先提供引导。

**核心思路与方法架构：** ShiKuang 让外层时间步对应起音：规划器先给出下一时刻的和声计划和音符数，并行掩码扩散再同时补出该起音网格中的全部乐器、音高与时长。这里的掩码扩散是离散类别恢复，不是连续高斯扩散；同一遍中开放单元彼此独立，多遍采样则把已确定单元永久作为后续上下文。模型以多尺度音乐记忆汇总当前状态、计划、小节起始锚点、运行全局档案和上一簇各音的独立向量；文本版另以冻结的 Flan-T5-Base 和 2 个可学习查询预测乐器清单与音高类别分布。固定旋律、固定低音、指定和弦和限制乐器词表这四种控制复用同一检查点，无需针对控制任务重新训练。

**关键实验与核心代价：** 在四个无条件语料均值上，1 遍解码达到 89.5 notes/s，为 REMI 18.2 notes/s 的 4.9 倍；直方图重叠面积均值（OAAvg）由 0.8825 升至 0.8860，Fréchet 音乐距离（FMD）由 9.21 降至 7.61。4 遍把 OAAvg 提高到 0.8990，但吞吐降至 46.9 notes/s；2 遍取得最低均值 FMD 6.81。匹配容量的 SOD 对照中，固定旋律与固定低音时并行 Transformer 的协和度为 73.2% 和 73.7%，本文 1 遍为 82.6% 和 83.3%，分别高 9.4 与 9.6 个百分点。500 个配对 MidiCaps 描述上，完整覆盖请求乐器的比例由 AMADEUS-S 的 26.0% 升至 70.2%，乐器 F1 由 73.4 升至 78.4，但精确率由 82.2 降至 75.8。若取消永久锁定，4 遍 SOD 协和度由 0.9177 降至 0.7915，OAAvg 由 0.8970 降至 0.7780。47 份盲评提交、每系统 94 个 5 分制总体评分中，1 遍版为 4.032，略低于真实参考 4.074，高于 REMI 的 3.840 与 1 遍 AMADEUS 的 3.160；4 遍版为 3.947，低于 1 遍版。

**适用边界与深读导览：** 结论限于 MIDI 符号编配，不是波形生成或声学合成模型。分语料结果并非处处占优：POP909 上 NMT 的 OAAvg 0.9344 高于本文 4 遍的 0.9280，REMI 的 FMD 4.76 低于本文各预算；LakhClean 的多种子汇合中 REMI 的 OAAvg 0.9117 高于本文 4 遍的 0.8842。文本任务主表只直接对照 AMADEUS-S，AI 模型在描述选择上的票数与人工选择不一致，低音配对还存在呈现顺序敏感性。深读时应重点核对永久锁定、可见外部声部条件、掩码采样规则与训练目标各自贡献的边界，以及分布指标、人工评分和模型评委之间的分歧。

## 🔗 开源与复现资源

- 第三方资源：<https://lizesheng13.github.io/ShiKuang/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/LIZESHENG13/ShiKuang> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 逐音串行把同一时刻的和声选择拉成长序列

#### 符号谱任务与逐音瓶颈

这篇论文处理符号音乐谱：输入可含一段已有音符或一段文字说明，输出是带有起音时刻、乐器、音高、时值和 MidiCaps 中力度的 MIDI 事件序列。记一首谱为 \(X\)，共有 \(N\) 个音符、分布在 \(L\) 个不同起音时刻 \(\tau_1<\cdots<\tau_L\)，模型学习 \(p_\theta(X\mid c)\)，其中 \(c\) 可为空；无条件生成、补全已有声部、给定和弦进行或限定乐器集合都在同一任务界面下描述。

逐音序列化把每个音符当作一个生成步。若同一旋律由两件乐器齐奏，音符数乘 2，起音时刻数保持不变，解码步数和上下文占用都增加；在固定长度上下文里，密集编配能覆盖的小节因此变少。前缀方向同样关键：模型按音高从高到低访问同一和弦时，先看到 G4 便能指导 D4 与 B♭3；若供给的是 B♭3，它要等上方两个音确定后才进入前缀，可指导的只剩后续音。颠倒顺序会把可先行指导的外声部换成另一位。

#### 可见声部与同刻依赖的信息论区分

信息论把两种收益分开。给定共同上下文 \(C\)、已给定声部 \(Y\) 与待预测集合 \(U\)，把 \(Y\) 从一开始就可见，最优预测的对数损失最多可减少 \(I(U;Y\mid C)=H(U\mid C)-H(U\mid C,Y)\)。即使 \(Y\) 已可见，同刻未知单元仍可能彼此依赖；要求独立抽样时，最优乘积预测器相对联合预测器多出的期望损失正是 \(\mathrm{TC}(U\mid D)=\sum_j H(U_j\mid D)-H(U\mid D)\)，这里 \(D=(C,Y)\)。论文用两个等概率音高对说明：独立预测会把一半概率质量放到实际谱面未出现的组合上，每个音对多耗 1 bit。

因此方法的核心在于让同一时刻的音共享一个先于采样出现的和声参考，并在必要时让先确定的音继续约束其余音，同时把外层时间步按起音时刻推进。REMI 以事件为单位串行，Compound Word 与 MMT 合并同一音符或事件的若干属性，NMT 在合并单元内部再串行，AMADEUS 对单个音符的属性做扩散；这些路线沿时间上的逐个音符推进。SHIKUANG 的差别是把外层时间步改为一个起音时刻，再把同时发声的所有音符与属性放进同一张并行去噪网格。

### 按起音时刻自回归、在同一时间片内并行去噪

记所有在 \(\tau_t\) 开始的音符构成时间片 \(S_t=(z_t,N_t)\)。头部 \(z_t\) 给出时间推进、和声与音符数 \(K_t\)，网格 \(N_t\) 的每一行是一个音符，列是属性；原文按音高从高到低排序，使第一行对应最高声部、最后一行对应最低声部，若音高相同则按乐器与时值决定次序。一个含 \(N=\sum_t K_t\) 个音符的谱因此只占 \(L\) 个外层位置，论文用 \(N/L\) 度量序列压缩；每个时间片最多容纳 16 行。因子分解为 \(p_\theta(S_{1:L}\mid c)=\prod_t p_\theta(z_t\mid H_t)\,p_\theta(N_t\mid H_t,z_t)\)，其中 \(H_t\) 是历史与可选文本。

与最近架构 AMADEUS 相比，增量的核心是外层从逐音改为逐起音时刻，以及内层扩散从单音属性扩成同刻多音的属性网格；同时用跨尺度音乐记忆保留上一时间片各音的行向量，在整片池化摘要之外维持声部走向。文本分支直接在冻结文本编码器之上预测乐器编制与音级分布，再把它作为全局条件送入同一生成器。

#### 以四音到三音的一次过渡追踪张量

原文的 B♭sus4 到 G minor 例子可当作贯穿样本：上一时间片有 4 个同时发声的音，当前计划为 G minor、分配 \(K_t=3\) 行。该例以符号谱起音窗口为单位，沿用离散拍位刻度，其中没有音频采样率或帧率；若做音频方向对照，它对应一个起音时刻的音符集合，而按秒采样的波形张量描述另一类输入。

历史分支先把每个音符的各属性嵌入合成 768 维向量 \(v_{t-1,k}\)，共 \(4\times768\)；学习到的查询把这些行池化成摘要，再与头部嵌入合成进入外层因果 Transformer 的表示。外层有 12 层、隐藏宽度 768、12 个注意力头、SwiGLU 中间宽度 2,048，并使用旋转位置编码，上下文窗口是 512 个时间片；它按时间先后输出历史状态 \(h_t\)。

从 \(h_t\) 出发，小型自回归头依次预测小节推进、拍号、拍位、和弦与 \(K_t\)；MidiCaps 还在拍号后插入速度，小节字段兼有终止整曲的作用。当前这一步给出 \(K_t=3\)，并把头部嵌入 \(p_t\) 与行数送入去噪器。与此同时，多尺度音乐记忆把全局编制与音级画像 \(m_{\mathrm{glob},t}\)、小节起点锚点 \(h_{\mathrm{bar}(t)}\)、上一片的 4 个独立音向量 \(v_{t-1,0:3}\)、当前历史 \(h_t\) 及计划 \(p_t\) 并排保留。

#### 并行去噪网格与结果去向

去噪分支在无文本任务中要填 \(3\times3=9\) 个单元，即乐器、音高、时值各 3 行；MidiCaps 增加力度列则为 \(3\times4=12\) 个。每个单元把可见值或遮蔽标记、行号、属性类型与噪声水平 \(u_t\) 编入表示，这些表示先做网格内双向自注意力，再交叉注意读取记忆，经过 4 层、12 头、隐藏宽度 768 的块和 SwiGLU，最后由各属性头预测类别分布。原文未披露各子嵌入的单独宽度、文本标记数和未列属性词表规模。

一次外层迭代从全遮蔽 \(u_t=1\)，经若干次 \(0<u_t<1\) 的中间状态，得到 \(u_t=0\) 的已实现网格；完成后的 \(3\times3\) 网格一方面池化出新的历史摘要供下一时间步的规划器使用，另一方面把 3 个独立音向量留进下一时间步的记忆。时间方向始终从过去起音时刻走向未来，反向扩散只发生在当前时间片内部，二者分别对应跨起音时刻的历史推进与当前时间片内部的属性细化。

### 共享和声计划、跨尺度记忆与反向去噪的分工

#### 计划先于同时发声的音符

在采样该起音时刻的任何音符之前，规划器先确定该时刻的和声、音符数与时间字段，因此每个声部都能看到同一音高参考。小节内位于前一起音时刻或更早的拍位会被遮蔽，使预测集中在尚未发生的拍位；规划输出还由辅助头同时预测未来偏移为 1、4、8 个起音时刻的和弦。

共享和弦能在一次并行采样中制造依赖：若两个音在给定和弦后条件独立，边际化 \(q(u_1,u_2\mid C_0)=\sum_z q(z\mid C_0)q(u_1\mid C_0,z)q(u_2\mid C_0,z)\) 仍可把音高对绑定到同一个未观测和弦上。同一和弦下仍可能有多种配器与排列，剩余的总相关需要多轮去噪与音符记忆来处理，这也是保留多轮细化的原因。

#### 记忆与并行扩散的时间方向

记忆按 4 个音乐尺度组织：全局画像把当前乐器占比、活跃编制与音级直方图送入多层感知机，并用学习到的门反馈给外层下一步；小节锚点保存本小节第一个起音时刻的因果状态；局部项保留上一时间片刻意未池化的各音向量；当前项包含历史状态与头部计划。这样，新声部若需跟随上一片任意一行，可凭学习到的来源与行标识直接寻址，行号按学习到的身份重新对齐。

训练时对时间片随机独立遮蔽，推理时改由遮蔽网格逐轮揭露，属于从高噪声向已实现网格的细化过程；外层时间仍向前推进。第 \(s\) 轮为每个开放单元抽一个满足 top-p 的候选，并计算最大与第二大预测概率之差作为间隔；从开放单元中保留间隔最大的 \(\lceil m/(T-s+1)\rceil\) 个立即永久锁定，剩余单元下一轮能看到这些值。若本轮开始时已无可填单元就提前结束，最后一轮 \(s=T\) 会把所有剩余单元一次填完。因此 \(T=1\) 时各未知单元共享计划与历史，同轮抽出的别的音留在后续轮次才参与条件化；只有 \(T>1\) 才有后续轮次让先前锁定的音约束剩余音。可选的一次校正再遮蔽最低间隔的 20% 未锁定单元，并做一次并行填充。

推理时的 4 类零样本控制复用同一检查点：C1 固定最高声部即第 0 行，C4 固定最低声部即第 \(K_t-1\) 行，C2 固定头部和弦，C3 限定允许的乐器集合；被固定的单元在整个采样过程中保持可见。文本分支用冻结的 Flan-T5-Base 表示上的两个学习查询预测乐器名单与音级分布，替代记忆中的运行全局画像，同时每层仍直接交叉注意文本标记；随机丢弃文本让同一网络同时学会有文本与无文本预测。

### 遮蔽水平加权、辅助损失与文本分支的训练边界

#### 遮蔽损失与辅助目标

训练以遮蔽重构为主。以概率 \(p_{\mathrm{full}}=0.15\) 遮蔽整个当前网格，其余情况先从区间 [0.1,1.0] 均匀抽噪声水平 \(u_t\)，再以概率 \(u_t\) 独立遮蔽各单元且保证至少留 1 个待预测目标；全遮蔽时可取 \(u_t=1\)。批内每个被遮单元的对数几率交叉熵 \(\ell_{tka}\) 按 \(u_t^{-1}\) 加权后取加权平均：\(L_{\mathrm{diff}}=\frac{\sum_{(t,k,a)\in B}u_t^{-1}\ell_{tka}}{\sum_{(t,k,a)\in B}u_t^{-1}}\)。

总损失再加头部交叉熵与辅助未来和弦损失，\(L=L_{\mathrm{diff}}+0.5L_{\mathrm{hdr}}+0.1L_{\mathrm{fut}}\)；文本模型再加 \(0.25L_{\mathrm{plan}}\)，其中 \(L_{\mathrm{plan}}=5L_{\mathrm{roster}}+L_{\mathrm{pc}}\)，并做 10% 的无分类器引导（CFG）训练丢弃。运行统计量有 50% 概率使用目标值、50% 概率使用停梯度的预测值；MidiCaps 的拍号和速度对整段序列与首个非零事件等权计损。完整遮蔽与部分遮蔽让同一组参数既学无条件生成，也学保留已给音符并补全其余属性的补全。

#### 优化安排与推理时间方向

无条件主模型可训练参数为 127.3M 至 127.7M，4 个数据集共用相同损失权重与优化日程；使用 AdamW、\(\beta=(0.9,0.95)\)、权重衰减 0.05、峰值学习率 \(3\times10^{-4}\) 的余弦调度、BF16 与有效批大小 32，更新数按数据集为 4,000、4,000、2,000 与 2,500，并采用 0.9985 的指数滑动平均。TEXT-SHIKUANG 的可训练参数为 164.0M，Flan-T5-Base 编码器冻结；其有效批大小同为 32，训练 10,000 步，原文报告在 2 块 A800 上耗时 4.2 小时。原文只披露文本模型的训练硬件；无条件训练的 A800 数量属于资料缺项。

训练方向与推理方向分别处理：外层始终在时间上用已过去的片预测下一片，遮蔽扩散的训练目标是在不同 \(u_t\) 下重建被遮属性，推理则从全遮或人给定单元出发逐轮揭露。部署时每完成一个起音时刻的所有 \(T\) 轮才把该片追加进历史，再推进下一时刻；整曲层面的后向重新规划不在该流程内。原文报告单流每秒生成音符数与单批吞吐，波形合成、实时音频首包延迟、RTF 与显存占用留待另行测量；这些吞吐数字描述每秒生成的符号音符数，实时伴奏延迟还需要按起音时刻等待与合成链路计算。

### 分布保真、文本条件控制与主观听测的分层结果

#### 评测口径与无条件生成

评测统一在 NVIDIA A800、BF16 与相同数据划分下进行。无条件比较使用约 127M 参数的模型，每模型生成 64 首、目标 1,024 个音符，吞吐按单流批大小 1 计时。主分布指标是每个属性的重叠面积（OA，越高越好）及其属性平均 OAAvg，还有联合标准化音乐特征的 Fréchet 音乐距离（FMD，越低越好）。OA 先把生成与验证集计数分别合并归一化，再按共同分箱求交集并跨属性平均；四数据集均值取自 4 个语料各自结果的再平均，保留语料层级。评测的协和度由同一时刻最多前 16 个音符的两两无序音程落入半音差集合 \(\{0,3,4,5,7,8,9\}\) 的比例定义，属于启发式符号统计；人工听感或声学指标由相应的听测与声学评价承担。

在四语料均值上，一步生成达到 89.5 notes/s，是 REMI 18.2 notes/s 的 4.9 倍，同时平均 OA 从 REMI 的 0.8825 提到 0.8860，FMD 从 9.21 降到 7.61。四步把平均 OA 提到 0.8990，但速度降为 46.9 notes/s；两步则取得最低的平均 FMD 6.81，平均 OA 为 0.8933。质量与速度并非单调：SOD 上两步 FMD 最低为 3.81，四步 OA 最高为 0.8970。也有明确例外，在 LakhClean 上 REMI 的合并 OA 为 0.9117，高于四步 SHIKUANG 的 0.8842，而后者的 FMD 9.35 优于 REMI 的 15.64，说明边际直方图与联合协变给出不同结论。

随机种子结果需区分两种统计口径。SOD 的 4 个独立种子各生成 64 首时，一步 SHIKUANG 的 4 种子平均 OA 为 0.8924，而把 \(4\times64=256\) 首合并后统计为 0.9208；论文主文引用的是后者，并与 REMI 合并后的 0.8972 相比给出自助检验 \(p=0.002\)。四步的合并值 0.9093 对 REMI 的 \(p=0.074\)，按常用的 0.05 阈值判断为不显著。这类合并统计与先按种子宏平均的差别，在 LakhClean 同样存在，表中数值的分母据此区分。

#### 配对提示下的乐器覆盖与属性预测

下表比较 500 条配对 MidiCaps 提示上的文本条件生成；CTS、TBT、CK、Cov.、Prec. 与 F1 均以百分比计。Cov. 要求请求乐器全部出现且允许额外乐器，Prec. 会惩罚多出的乐器，F1 同时计入遗漏与添加；TBT 的定义是预测速度与目标之差满足 \(|\hat b-b|\le 10\) BPM。

| Model | CTS | TBT | CK | Cov. | Prec. | F1 |
| --- | --- | --- | --- | --- | --- | --- |
| AMADEUS-S (T =8) | 95.4 | 73.0 | 61.4 | 26.0 | 82.2 | 73.4 |
| TEXT-SHIKUANG (T =4) | 97.4 | 79.6 | 64.6 | 60.4 | 77.6 | 78.1 |
| TEXT-SHIKUANG (T =1) | 97.4 | 79.6 | 67.4 | 70.2 | 75.8 | 78.4 |

同表数据表明，一步 TEXT-SHIKUANG 的全覆盖率为 70.2%，高于八步 AMADEUS-S 的 26.0%，但精确率从 82.2% 降到 75.8%，因此 F1 的 78.4% 小于覆盖率增幅所暗示的提升；四步版本覆盖率 60.4%、F1 78.1%，在 500 条提示上更多内层步数对应较低覆盖。拍号、速度、调性也改善，配对检验分别报告 \(p=0.006\)、\(p=0.0018\) 与 \(p=0.021\)，乐器 F1 的配对自助检验 \(p<10^{-4}\)；F1 提高来自遗漏减少超过新增乐器的惩罚。

定量表之外，下图给出三个严格留出的训练外 MidiCaps 提示上的 8 秒活跃片段；角标统计前 16 秒的乐器数与 F1，颜色区分请求乐器、鼓与未经请求的幻觉乐器。

![原论文 Figure 9：Paired held-out Text-to-MIDI generations on identical MidiCaps prompts.](/audio-research-portal/images/papers/2612.39052/figure-8-9969999fcc51bb9f.png)

*论文图 8：同一批未见 MidiCaps 提示下，AMADEUS-S 八步与一步以及 TEXT-SHIKUANG 一步生成的八秒音轨对照（原论文 Figure 9）。*

在提示 A、B、C 三行中，TEXT-SHIKUANG 一步分别只生成 6、5、5 种乐器并得到 91%、100%、100% 的 F1；八步 AMADEUS-S 分别为 4 种、7 种、1 种和 67%、67%、33%，一步 AMADEUS-S 则膨胀到 16、25、18 种且 F1 降至 38%、33%、35%。这些只是 3 条指定提示的 8 秒展示，比例与上表 500 条总体分属不同粒度；它们直观呈现了预先给出的乐器清单如何减少少配一件与乱加多件两类错误。

#### 零样本控制与长程连续性

零样本控制还要看每个音符是否服从固定条件。下面四幅 8 秒 SOD 片段的上下两行分别给对照系统与 SHIKUANG，金色是外部给定条件，青色表示满足协和、和弦音或乐器集合，红色表示违反。

![原论文 Figure 6：Zero-shot control on paired eight-second SOD excerpts.](/audio-research-portal/images/papers/2612.39052/figure-5-4dbb914e8c25cd6e.png)

*论文图 5：八秒 SOD 片段上固定旋律、低音、和弦与乐器集合四种条件的逐音合规情况（原论文 Figure 6）。*

子图 (a) 固定最高声部时，上排对照在多个时刻出现红色不协和音，下排 SHIKUANG 的青色段更连续；子图 (b) 固定低音、子图 (c) 切换 B♭、E♭、C minor 三个和弦目标、子图 (d) 限定长笛、小提琴与大提琴时也呈同类差异。片段内的百分比只描述所示 8 秒；跨曲聚合见表 16 与表 18。其作用是把从一开始就允许所有给定声部可见与逐音顺序造成的可见性差异具体化。

下表把同一组 8 秒展示的逐音合规比例分别列出；比较对象是 NAR-Trans、串行自回归、无和弦条件与无乐器遮蔽。

| Panel | Criterion | Comparator | Comparator (%) | SHIKUANG (%) |
| --- | --- | --- | --- | --- |
| (a) C1 | Lead consonance | NAR-Trans | 65 | 90 |
| (b) C4 | Bass consonance | Serial AR | 70 | 96 |
| (c) C2 | Chord membership | No chord input | 9 | 91 |
| (d) C3 | Palette membership | No mask | 16 | 100 |

这些值只在所示片段成立：固定旋律时 65% 对 90%，固定低音时 70% 对 96%，给和弦时 9% 对 91%，限定编制时 16% 对 100%。跨 32 首的聚合结果另显示固定旋律音符保留率为 100%，乐器词表遮蔽在两张多轨语料上严格满足目标集合；在时变和弦任务中，SOD、POP909、Pop1k7 的目标三和弦音比例为 73.4%、78.8% 与 75.4%，这四幅片段数值与跨曲聚合分别汇报。

长度扩展到 4,096 个音符后，论文在 32 首 SOD 生成曲上按每 1,024 个音符分 4 位比较协和度、首尾分布漂移与色度自相似。下面六面板中，(a)(b) 是跨曲统计，(c) 至 (f) 是单首 5 分钟片段的示例矩阵，所有矩阵用相同的 2 秒窗和色阶。

![原论文 Figure 7：Musical continuity over 4,096 notes on SOD.](/audio-research-portal/images/papers/2612.39052/figure-6-064c532ba5fd00e7.png)

*论文图 6：4,096 音 SOD 长段中逐四分位协和度、分布漂移与色度自相似矩阵（原论文 Figure 7）。*

子图 (a) 中，四步 SHIKUANG 的 Q1 到 Q4 协和度下降较小，一步版本甚至从 Q1 到 Q4 略升；REMI 与 Compound Word 在最后四分位下降更明显。子图 (b) 的纵轴单位是 bit，四步模型在乐器漂移项最低，而一步模型在音级漂移项最低，二者各自占优不同项。子图 (c) 至 (f) 的对角线外深色块只提示单首片段中相隔数分钟的音级材料相似；(a)(b) 给跨曲统计，热图用于定位单首片段内的音级材料相似，节奏或配器是否相同需另用对应特征判断。

下表列出 4 个系统全部 4 个四分位的精确协和度，以及首末四分位在音级与乐器上的 Jensen–Shannon 散度，后两列单位为 bit。

| System | Cons Q1 | Q2 | Q3 | Q4 | Pitch class | Instrument |
| --- | --- | --- | --- | --- | --- | --- |
| SHIKUANG (T = 4) | .9087 | .9125 | .9040 | .8937 | .1342 | .0680 |
| SHIKUANG (T = 1) | .8771 | .8832 | .8823 | .8854 | .0746 | .1044 |
| REMI | .9333 | .9246 | .9268 | .8777 | .1370 | .0915 |
| CPW | .9049 | .8892 | .8485 | .8180 | .1293 | .1105 |

四步 SHIKUANG 从 0.9087 降到 0.8937，一步版本从 0.8771 微升到 0.8854；REMI 的表内起点最高为 0.9333，但 Q4 降到 0.8777，Compound Word 从 0.9049 跌到 0.8180。散度上，四步模型的乐器漂移 0.0680 bit 为表内最低，一步模型的音级漂移 0.0746 bit 也为表内最低，但一步模型的乐器漂移升到 0.1044 bit；这给出保持长程不漂移与加强同刻音互协调之间的实际取舍，各指标分别占优。

#### 人工听测与自动音频评审

主观评价分为人工盲听与音频模型盲评两层，分别覆盖人类听感与音频模型判断，结论并列呈现。收集 47 份完整人工提交、每段 22 秒并用相同音色库与响度渲染后，5 级总体评分中参考音乐为 4.074、一步 SHIKUANG 4.032、四步 3.947、REMI 3.840、一步 AMADEUS 3.160；一步略低于参考但高于其他生成器。文本条件上，人工在 188 次选择中给一步 TEXT-SHIKUANG 95 次，占 50.5%，八步 AMADEUS-S 为 72 次；低音配和声中 SHIKUANG 得 81 票、串行内层自回归 56 票、显式平局 51 票，按有倾向的 137 票计胜率为 59.1%。

三个音频模型每个系统约 8 条评分、每个文本试验 30 次选择，它们与人工的偏好出现差异：在文本选择上，Neon 给一步 TEXT-SHIKUANG 13 次、给八步 AMADEUS-S 17 次，Astra 为 14 对 16，Qwen 为 14 对 14；在低音反转顺序测试中，Qwen 有 15/16 次选第一位置，反转后仅剩 1 个稳定选择。因此这些自动评审用于补充探索；人工听感证据以盲听结果为准，顺序稳定性单独报告，听众显式平局另计。

### 规划、记忆、采样日程与声部可见性的可隔离贡献

#### 规划与记忆的累积增益

下表是累积消融：SOD 每一行在前一行基础上加一个组件，比较 4,000 次更新后的 \(T=1\)、\(T=4\) 协和度；MidiCaps 行是 3,000 次更新后的乐器覆盖率与 F1，两个块分别对应不同任务，按各自列解读。

| SOD | Cons. (T = 1) | Cons. (T = 4) |
| --- | --- | --- |
| Base model | 0.7556 | 0.8837 |
| + Chord plan | 0.8640 | 0.8972 |
| + Previous notes | 0.8600 | 0.9055 |
| + Bar anchor | 0.8624 | 0.9154 |
| MidiCaps | Coverage (%) | Instrument F1 |
| Base with initial event loss | 5.5 | 23.9 |
| + Song plan | 48.5 | 54.4 |
| + Guidance (w = 1.5) | 54.0 | 66.0 |

在 SOD 块，基线的 \(T=1\) 协和度 0.7556、\(T=4\) 0.8837；加入显式和弦计划后变为 0.8640 与 0.8972，单步增幅约 10.8 个百分点。再加入上一片刻音符向量后，四步升到 0.9055，但单步从 0.8640 微降到 0.8600，说明新增记忆的影响随步数而异：四步上升、单步微降；小节锚点把四步提到 0.9154。MidiCaps 块从初始事件损失基线的 5.5% 覆盖、23.9% F1 加到歌曲计划的 48.5% 与 54.4%，再加引导到 54.0% 与 66.0%。

#### 采样、指导强度与声部顺序

下图把组件、采样规则、指导强度与步数放在一起。子图 (a)(b) 评 SOD；子图 (c) 是 200 条 MidiCaps 提示上的 3,000 步进展、10,000 步完整模型与零计划反事实，子图 (d) 是同一 200 条提示在 \(T=1\) 下改变引导尺度的敏感性曲线。

![原论文 Figure 10：Component ablations, diffusion sampling mechanisms, and guidance sensitivity.](/audio-research-portal/images/papers/2612.39052/figure-9-c507cf12aef4f24e.png)

> **图片来源：** 原论文 PDF 第 20 页（含图 10）

*论文图 9：SOD 累积组件、采样与步数消融，以及 MidiCaps 指导强度和文本计划干预（原论文 Figure 10）。*

子图 (a) 的曲线确认和弦计划对单步协和度的跃升以及其余组件的较小增量；子图 (b) 中，步数 \(T=8\) 的 OA 柱为 0.902，是插图中最高，间隔采样 \(T=4\) 与 Gumbel 扰动采样 \(T=4\) 同为 0.897，永久锁定被移除时仅 0.778。子图 (c) 显示零计划把乐器 F1 从 10,000 步完整模型的 79% 拉到 30%，而速度达标项仍约 81%，说明缺少预先编制的全局规划时，很晚才应进入的乐器仍会遗漏。

子图 (d) 中一步生成的乐器 F1 在引导尺度 \(w=2.0\) 达到图示最高的 84.8%，高于 \(w=1.0\) 的 71.3%；这条 200 条曲线使用 \(\tau=0.95\)、top-p 0.95，而主表 500 条结果使用 \(\tau=1.0\)、top-p 0.96，两者采样设置与样本数均不同，84.8% 与主表 78.4% 分别属于各自条件。

保持同一 SOD 检查点，把已揭露单元永久锁定时四步协和度 0.9177、OA 0.8970、平均乐器数 3.03，接近参考 3.19；若后续覆盖已揭露值而不锁定，协和度降到 0.7915、OA 0.7780、平均乐器数膨胀到 16.92。MaskGIT 仅把置信度日程换为间隔日程就从四步 OA 0.8595 提到 0.9045，说明日程本身影响很大；在共同采用间隔日程后，四步 SHIKUANG 的 OA 0.8970 低于 MaskGIT 的 0.9045，但协和度 0.9177 高于 0.9061，而在八步时 SHIKUANG 的 OA 0.9021 高于 MaskGIT 的 0.8868。

声部可见性与顺序效应在相同 SOD 容量下另行比较：五套解码器均为 12 层外层、512 时间片窗口、4,000 次更新、约 127.1M 至 127.7M 参数。一步并行扩散在固定旋律 C1 上得到 82.6%，对匹配并行 Transformer 的 73.2% 高 9.4 个百分点；固定低音 C4 上为 83.3% 对 73.7%，高 9.6 个百分点，且两系统都严格保留给定音符，因此差异落在与给定外声部的和声配合上。四步扩散的 C1/C4 为 85.6%/85.9%，串行内层自回归为 87.1%/73.4%；串行在固定旋律时仍高 1.5 个百分点，而固定低音时落后 12.5 个百分点，正好对应被给定声部在串行顺序中越晚出现、前缀条件越弱的情形。

### 适用边界、统计口径与复现部署条件

#### 符号统计与统计口径的边界

这套方法只生成离散符号谱，声学波形、音色细节或空间混响由其他系统处理；所有协和度、重叠面积、FMD 与长程漂移都是符号统计。重叠面积按属性分箱边际计算，可能漏掉音区与配器联合漂移，论文因此用 FMD 与音级热图补充；协和度是固定半音集合的比例，和声学评价另行定义。每片 16 行上限很少触顶，同时存在少量触及上限的时间片：原文报告 POP909 与 Pop1k7 为 0%，LakhClean 为 0.290%，SOD 为 0.418%，MidiCaps 在 107,400,000 个时间片中为 0.927%；硬上限仍定义了表示边界。

公平性与统计也有前提：无条件主结果中多数模型只给单次或少量采样，种子方差只在 SOD 与 LakhClean 用 4 个种子检查；合并 256 首与种子均值差异、以及四步对 REMI 的 \(p=0.074\)，都需在表中并列报告。不同基线的离散化和训练目标并未完全统一，SOD 的匹配解码器比较主要隔离可见性与解码顺序，其余实现差异仍在。人工听测有 47 份提交且只覆盖 22 秒片段，三个音频模型每个系统仅约 8 条评分并表现顺序偏差；这些结果记录整体偏好，逐项音质判断还需更细实验。

#### 复现与实时部署的核验项

复现与部署分别核对代码、权重和可运行系统。论文提到的代码仓库当前可访问，说明文档覆盖安装、推理与微调，属于已确认可用的代码资源；论文还给出演示页面链接，该链接当前可访问，但页面归属为第三方资源，作者是否公开演示需另行确认。现有公开说明确认了安装、推理与微调文档；预训练权重是否提供直接下载、是否附带完整数据打包及端到端脚本，属于待核查项。复现准备应按这些实际资源核对。

训练需要 SOD、LakhClean、POP909、Pop1k7 与 MidiCaps 数据及相应规模算力，文本模型原文给出 2 块 A800 与 4.2 小时；推理生成符号谱，每片内双向扩散要等该起音时刻全部轮次结束后才能追加历史，实时交互、显存、前瞻延迟与音频合成质量均未验证，长上下文与真实编曲软件中的编辑体验也仍待独立测试。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：本文不输入或生成音频波形，因此没有采样率、音频帧率、码率、前瞻延迟或 RTF。符号谱按四分音符 12 个刻度（tick，SOD）与 4 个刻度（其余语料）量化，每时间片最多 16 个音符，外层时间步由不同起音时刻决定。
- **训练与评测数据**：无条件评测使用 SOD 4,751/250、LakhClean 15,561/819、POP909 809/100、Pop1k7 1,647/100 的训练/评测划分，文本分支使用 MidiCaps 151,283/16,838 划分；所有划分按曲目互斥并以随机种子 42 生成。文本评测另用 500 与 1,000 条配对提示，SOD 和 LakhClean 用 4 个采样种子重复。
- **算力与训练耗时**：统一环境为 NVIDIA A800、BF16。TEXT-SHIKUANG 训练使用 2 块 A800 的 Gloo DDP，10,000 步耗时 4.2 小时；无条件模型训练使用的 A800 数量、生成时显存与推理延迟原文未披露。
- **核心超参数与配置**：AdamW，\(\beta=(0.9,0.95)\)，权重衰减 0.05，余弦调度峰值学习率 \(3\times10^{-4}\)，BF16，有效批大小 32；外层 12 层、隐藏宽度 768、12 头，内层 4 层，上下文 512 时间片、每片最多 16 行，无条件 3 列属性、MidiCaps 4 列；遮蔽 \(p_{\mathrm{full}}=0.15\)，噪声水平在 [0.1,1.0] 均匀抽取，损失权重 0.5 与 0.1，文本另加 0.25；EMA=0.9985，主无条件设置为 \(\tau=1.00\)、top-p=0.98，TEXT 默认 CFG=1.5、\(\tau=0.95\)、top-p=0.95。
- **推理速度与部署开销**：原文未报告 GPU 显存、首包延迟或实时率 RTF，只报告单流批大小 1 的符号音符吞吐。无条件一步在四语料平均为 89.5 notes/s；文本一步在 200 条共享提示上为 131.9 notes/s，批大小 16 时为 2,272.0 notes/s。模型参数量约 127.3M 至 127.7M，文本模型可训练参数 164.0M，另含冻结 Flan-T5-Base。
- **开源产物与协议状态**：论文列出的代码仓库当前可访问，说明文档覆盖安装、推理与微调；论文还给出了演示页面链接，但演示资源本身是否公开可用尚无法确认。预训练权重是否直接下载、完整数据是否随仓库分发以及是否存在可直接运行的端到端脚本，尚无法从现有公开说明确认。
- **附录与补充材料要点**：所给材料包含附录 A 至 L，补充了符号度量定义、稀疏起音时间片压缩统计、匹配解码器与优化配置、规划与记忆消融、随机种子稳定性、人工盲听及音频模型反转顺序评审，以及额外钢琴卷帘样例。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.39052v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四语料均值上 T=4 的 OAAvg 0.8990、T=2 的 FMD 6.81 均列所比较生成设置最佳，同时 T=1 实测 89.5 notes/s，为 REMI 18.2 notes/s 的 4.9 倍。

- 核心优势：匹配容量 SOD 对照中，固定旋律和固定低音时 ShiKuang 1 遍协和度分别较并行 Transformer 高 9.4 与 9.6 个百分点；移除永久锁定又使 4 遍协和度由 0.9177 降到 0.7915，提供了直接机制证据。

- 核心优势：500 个配对 MidiCaps 描述上，T=1 的完整乐器覆盖率达 70.2% 而基线为 26.0%，乐器 F1 升至 78.4，但原文同时报告精确率由 82.2% 降至 75.8%，收益与代价并存。

- 主要短板：分语料与分条件并非全面占优：POP909 上 NMT 的 OAAvg 0.9344 高于 T=4 的 0.9280 且 REMI 的 FMD 4.76 更低，LakhClean 多种子汇合中 REMI 的 OAAvg 0.9117 高于 0.8842，固定旋律时串行内层自回归 87.1% 也高于 ShiKuang 4 遍的 85.6%。

- 主要短板：文本任务主表仅直接对照 AMADEUS-S，覆盖率提升伴随精确率由 82.2% 降至 75.8%，1 至 2 件乐器时 F1 持平，且 CFG 扫描与主表采样配置不同，增益主要集中于 3 至 4 件乐器请求。

- 主要短板：当前听评证据仅列 47 份盲评提交和每系统 94 个评分，未列评分置信区间与受试者音乐背景，听测稳健性及外推边界仍待核。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
