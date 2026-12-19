---
title: "Muguet: Precise Audio Editing - Change What You Want, Preserve the Rest"
date: 2026-12-18
draft: false
tags: [音频编辑, LoRA, SFT, 强化学习]
categories: [论文速递]
description: "针对指令式音频编辑既要改对目标又要保住无关内容的问题，Muguet 冻结 AuK 主干，仅训练 Transformer 内的 LoRA，并经大规模有监督微调与细粒度评分奖励驱动的 DiffusionART 强化更新，在挑战集达到 21.13% 的精确匹配率、单模型赛道排名第二，同时强化阶段相对有监督微调阶段承受了一致性率回落的代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.29252"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Muguet：两阶段微调与细粒度评分驱动的精确音频编辑"
paper_digest_original_title: "Muguet: Precise Audio Editing - Change What You Want, Preserve the Rest"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.29252v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.29252v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.29252v1.pdf"
paper_digest_version_manifest_sha256: "99e5eb893c55a38a4daf6243df29d8614d7f5b3a7e5038f3a31095db39b53f35"
paper_digest_primary_task: "音频编辑"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.reinforcement","label":"强化学习"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对指令式音频编辑既要改对目标又要保住无关内容的问题，Muguet 冻结 AuK 主干，仅训练 Transformer 内的 LoRA，并经大规模有监督微调与细粒度评分奖励驱动的 DiffusionART 强化更新，在挑战集达到 21.13% 的精确匹配率、单模型赛道排名第二，同时强化阶段相对有监督微调阶段承受了一致性率回落的代价。"
paper_digest_reader_sections: [{"heading":"音频编辑的核心矛盾是改对目标，同时保住无关内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AuK 主干保持冻结，Transformer 内的 LoRA 承担两阶段更新","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒源音频到候选潜变量：两路条件、速度目标与奖励方向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"配对数据构造与两阶段训练分别提供监督和评分方向","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"按样本计算再平均的结果显示精确匹配与一致性存在取舍","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"证据边界、工程取舍与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanjing University"],"name":"Hao Liang"},{"affiliations":["Nanjing University","Jilin University"],"name":"Shangyue Jia"},{"affiliations":["Waseda University"],"name":"Xu Shen"},{"affiliations":["Nanjing University","Tsinghua University"],"name":"Shiyu Lou"},{"affiliations":["Waseda University"],"name":"Siyu Chen"},{"affiliations":["Jilin University"],"name":"Jingru Ma"},{"affiliations":["Nanjing University"],"name":"Enze Zhao"},{"affiliations":["Northwestern Polytechnical University"],"name":"Wenhao Li"},{"affiliations":["Northwestern Polytechnical University"],"name":"Lijian Yang"},{"affiliations":["Northwestern Polytechnical University"],"name":"Yike Zhu"},{"affiliations":["Northwestern Polytechnical University"],"name":"Jingbin Hu"},{"affiliations":["Northwestern Polytechnical University"],"name":"Huakang Chen"},{"affiliations":["Central South University"],"name":"Xupeng Liu"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Yunxiang Chen"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Houdun Liu"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Su Feng"},{"affiliations":["Northwestern Polytechnical University"],"name":"Lei Xie"},{"affiliations":["Nanjing University"],"name":"Liumeng Xue"}]
paper_digest_abstract_sha256: "e14d14f807c50679bafc441256c3a42ec93287ebb1136a1583c8ac1b0148b9d6"
paper_digest_sidecars: {"citation.bib":{"sha256":"ee13b35cc63b9bd29c7792d3036226c7ce7824951f8214be40fc0568c7294efa","url":"/audio-research-portal/client/papers/2026-12-18/2612-29252/citation.bib"},"citation.json":{"sha256":"c98ec132e27966a35b070c3d679a9fe5fdc19b0e2b177fbef23509c32e1357dd","url":"/audio-research-portal/client/papers/2026-12-18/2612-29252/citation.json"},"citation.ris":{"sha256":"12d1ea391b8434c128cf2dd38b3281f5e761497143883ed60693401aee76bddc","url":"/audio-research-portal/client/papers/2026-12-18/2612-29252/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"116cbaa5da7a284a4f5eba00836009fbc79c482ca70a58cde8990d1fc3968e04","url":"/audio-research-portal/client/papers/2026-12-18/2612-29252/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "16f9f6dd01c79087273f2d3a39f85242f0ee235ec56da9e391135bc269fbe121"
paper_digest_api_reader_plan_sha256: "3b7502304c5e65f1bb72e96826fc06511741fcec1389b901c56a56df5f354938"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "70599b66dacc1b19b26efb9aecabc2f76d5e3cee7f06f694b73ed0c742bc6adf"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e2f30b52edf5b05c7f9c05d85f5376abb9c878fff76c1b7b8658ebae5b3ab293"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c64c5701dcaa6d87bf932aa3064fed2cffbbeaa063b43bbe6ada9d26358ea229"
paper_digest_api_reader_author_count: 18
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fb61711b41d9da4d386920873dfb4ad4974ecfd613af2aaac1918ac104c1f5ef"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Muguet：两阶段微调与细粒度评分驱动的精确音频编辑

> 英文题目：*[Muguet: Precise Audio Editing - Change What You Want, Preserve the Rest](https://arxiv.org/abs/2612.29252v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 6.2/10 | 技术严谨 5.8/10 | 实验充分 5.6/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Hao Liang：Nanjing University
- Shangyue Jia：Nanjing University；Jilin University
- Xu Shen：Waseda University
- Shiyu Lou：Nanjing University；Tsinghua University
- Siyu Chen：Waseda University
- Jingru Ma：Jilin University
- Enze Zhao：Nanjing University
- Wenhao Li：Northwestern Polytechnical University
- Lijian Yang：Northwestern Polytechnical University
- Yike Zhu：Northwestern Polytechnical University
- Jingbin Hu：Northwestern Polytechnical University
- Huakang Chen：Northwestern Polytechnical University
- Xupeng Liu：Central South University
- Yunxiang Chen：Shenzhen Pimei Technology Co., Ltd.
- Houdun Liu：Shenzhen Pimei Technology Co., Ltd.
- Su Feng：Shenzhen Pimei Technology Co., Ltd.
- Lei Xie：Northwestern Polytechnical University
- Liumeng Xue：Nanjing University

## 📌 核心摘要

**问题与瓶颈：** 指令式音频编辑要根据自然语言指令改动源音频中的指定内容或属性，同时保留无关内容。同一指令可能有多个合理输出，单一参考波形不足以判断编辑是否正确；MMAE 因而采用细粒度评分细则，并以指令遵循率（instruction following rate，IFR）、一致性保持率（consistency rate，CR）和全部细则通过才成立的精确匹配率（exact match rate，EMR）衡量系统。AuK 基线在该协议下的表现说明，仅靠原骨干尚难同时满足指令遵循和保留要求。

**核心思路与方法：** Muguet 沿用 AuK 的 Qwen2.5-Omni-3B 联合编码、音频变分自编码器（VAE）和混合整流流 Transformer。训练分两步：先按 VoxCanvas-Edit 的做法冻结 AuK 预训练参数，仅用约 1.3M 组“输入音频—编辑指令—目标音频”三元组训练 Transformer 内的 LoRA 模块；再用 12.8k 组带 MMAE 评分细则的数据做奖励优化。后一阶段先为每个输入生成多个候选，由 Qwen3-Omni-30B-A3B-Instruct 按细粒度评分细则判定，再以指令遵循率、一致性保持率和全细则通过指标加权形成奖励；DiffusionART 根据候选最终潜变量与奖励的协方差构造共享更新方向，并经均方根（RMS）和下限归一化后加到缓存状态的 rollout 目标速度上，更新仍限于 LoRA。推理时直接使用源音频和原始编辑指令，关闭 Prompt Enhancer，并以指定 Euler 求解器与无分类器引导（CFG）参数采样。

**关键实验与核心代价：** 在 MMAE Single 开发集上，AuK base 的 EMR、IFR、CR 分别为 7.58%、42.12%、75.78%；SFT 的 EMR、IFR、CR 分别为 11.63%、42.42%、91.88%，三项均高于 AuK base；ART 的 EMR、IFR、CR 分别为 15.02%、51.98%、86.51%，其 EMR、IFR 高于 SFT，而 CR 低于 SFT、仍高于 AuK base。原文据此提示指令遵循与保留无关内容之间可能存在权衡。在 challenge test 集上，Muguet 的 EMR 为 21.13%、IFR 为 63.15%、CR 为 86.48%，表内基线的 EMR 为 7.00%、IFR 为 40.07%、CR 为 73.99%；Muguet 的三项指标均高于该基线，EMR 较基线提升 14.13 个百分点（原文表述为 14.13%）。论文报告其在单模型赛道排名第二。

**适用边界与深读导览：** 评测固定 Qwen3-Omni-30B-A3B-Instruct 修订版，每条细则判 3 次、至少 2 次通过，样本全部细则通过才算精确匹配；开发集分数还在同一生成波形上对 3 轮计分取平均。论文未报告人工听测、语音/声音/音乐或编辑操作拆分、跨随机种子方差、置信区间、推理时延和部署成本，且提交前在公开 MMAE 样本及其评分细则上预选了随机种子。因此这些结果只支持该基准与裁判协议下的结论，不能外推为所有真实录音、编辑类型或部署条件均成立，也不能把“排名第二”写成“最优”。演示页面只用于试听对照，正文没有据此给出主观质量结论；深读应重点核对奖励裁判效度、种子预选，以及 SFT 到 ART 联合变化对推断的影响。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 音频编辑的核心矛盾是改对目标，同时保住无关内容

指令式音频编辑的任务是：给定一段源音频和一句自然语言编辑指令，输出修改后的音频，只改动指令要求的内容或属性，并尽量保持其余内容一致。论文把对象分为语音、声音与音乐，任务包括声源增加、移除、提取、替换、音量调整、去混响、设备模拟，以及语音内容删除或替换、音乐风格迁移、情绪转换。数字信号处理（DSP）方法用于可由规则处理的操作；涉及生成或编辑音频的任务会使用教师模型。

难点有两层。生成层要同时理解自然语言究竟要求改什么、声学上要改哪一段或哪一种属性，还要让未指定的内容、音色或背景保持稳定。评价层的困难来自同一指令可能对应多个有效输出：拿单个参考音频逐点比较，会把同样合法但内容不同的结果误判为失败。原文因此采用带多条细粒度评分细则的数据集和奖励，把“是否遵循指令” 和“是否保持一致性” 分别判断。

论文的出发点是在条件生成模型内部共同利用源音频与指令。它保留 AuK 的条件生成主干，再用大规模配对数据微调、用评分细则驱动的强化更新提高两项能力。后面的结果会显示两项能力存在取舍：有监督微调把一致性率推高，而强化更新继续提高精确匹配率与指令遵循率时，一致性率相对有监督微调阶段回落。这一代价是理解全文实验的关键。

因此本文围绕三个彼此制约的问题展开：语言条件如何精准落到应改内容，声学表示如何继承源音频中未被指定的信息，训练目标如何在多个合法输出之间给出方向。论文采用细粒度评分细则，是因为单参考误差会把“按指令改了” 与“改错位置” 混在一起；评分细则把指令遵循、一致性分成可判定项。这个评价选择又反过来影响训练：奖励里设置完全匹配指示，让优化同时追踪平均分与所有要求同时满足的样本。

### AuK 主干保持冻结，Transformer 内的 LoRA 承担两阶段更新

AuK 是本文的生成主干。按照原文，Qwen2.5-Omni-3B 与音频变分自编码器（VAE）负责取得条件与声学表示，混合整流流 Transformer 再把两路表示结合，生成编辑后的潜变量，最后由 VAE 解码成音频。这里的融合发生在同一条件生成过程内部，输入来自源音频与编辑指令，产物是目标音频的潜变量。原文只说明共同编码源音频与指令，未披露 Qwen 分支与 VAE 分支的拼接顺序、维度或投影层宽度。

相对 AuK 基线，核心设计增量有两处。模型参数方面，预训练的 AuK 参数保持冻结，只更新 Transformer 内的 LoRA 适配器；第一阶段用大规模“输入音频、编辑指令、目标音频” 配对做有监督微调（SFT），第二阶段再用带细粒度评分细则的较少三元组做 DiffusionART 强化更新，下文简称 ART。训练目标仍沿用 AuK 的条件流匹配目标，生成网络保持不变。

公平性细节还体现在推理配置：基线、SFT 与 ART 都在提示增强器（Prompt Enhancer）关闭的情况下推理，模型直接接收输入音频和原始编辑指令。原文对提示增强器内部机制未展开。信号规格也有明显缺值：采样率、帧率或帧长、步长、码率、通道数、VAE 潜变量维度与序列长度、Transformer 层数均未报告，因此可以重建数据流方向与模块职责；这些常见实现数值按原文缺值处理。

从信息流看，VAE 分支提供与生成空间一致的声学潜变量，Qwen2.5-Omni-3B 分支提供语义与自然语言条件，Transformer 在两者约束下更新潜变量。原文称其为混合整流流 Transformer，具体“混合” 涉及哪些层、卷积与注意力的配比或条件注入方式均未说明；可以确认的是它承担多模态条件融合与速度场预测，参数如何共享则留待原文补足。最终送入 VAE 解码的是编辑潜变量，文本答案或检索片段处在这一生成链之外。

两阶段前后衔接，共用同一 AuK 主干与逐步更新的 LoRA。SFT 先让 Transformer 内的低秩增量适配配对分布，形成可生成的初始 LoRA；ART 从这一增量继续，用候选反馈修正。冻结主干的收益是保留 AuK 原有的条件生成能力并缩小可训练范围，代价是预训练表示保持原样，且论文未报告 LoRA 可训练参数数。原文未提供独立消融表，两阶段各自贡献的定量边界仍待补充对照。

### 从 1 秒源音频到候选潜变量：两路条件、速度目标与奖励方向

为把端到端流程落在一段具体输入上，以下取一段 1 秒的源音频作为教学例子；这里的“1 秒” 只是便于追踪，原文未把固定窗口设为 1 秒，训练数据也按各自时长处理。源音频进入 AuK 后，一路形成由 Qwen2.5-Omni-3B 承载的源音频与自然语言指令联合表示，另一路由音频 VAE 得到声学表示。两路在混合整流流 Transformer 处汇合，Transformer 输出与目标音频潜变量同空间的编辑结果，再由 VAE 解码为波形。原文未给出这 1 秒音频映射成多少帧、词元或潜在位置，输出时长是否与输入相同也未见说明。

把这条路径写成张量流时，能确认的有类型和去向：输入是波形片段与文本指令；条件分支输出条件表示；VAE 输出与目标同空间的潜变量；Transformer 输出的速度预测与潜变量同形状；VAE 解码结果回到波形。采样率、长度、通道、特征宽度和每一层的张量秩均未给出，因此“1 秒对应多少帧、边长多少、显存多少” 这些问题保持空缺。原文也未说明编辑后是否改变时长、音色或背景，只把目标之外部分的一致性交给训练和评分。

#### 条件流匹配把噪声拉到目标潜变量

训练时，令 \(z_0\) 为高斯噪声，\(z_1\) 为目标音频经 VAE 得到的潜变量，时间参数 \(t\in[0,1]\)，则中间状态写成 \(z_t=(1-t)z_0+t z_1\)。以源音频和指令为条件，Transformer 在时刻 \(t\) 预测速度场 \(\hat v_t\)，拟合目标是两潜变量的差 \(z_1-z_0\)。有填充时，用掩码 \(m\) 排除填充位置，损失写成有效位置上 \(\hat v_t-(z_1-z_0)\) 的平方误差除以掩码有效位置数。掩码使零填充被排除在梯度分母之外。

这个写法给出一条直线路径：\(t=0\) 时是噪声，\(t=1\) 时是目标潜变量；若模型处处预测准确，沿路径积分速度就能从噪声到达目标潜变量。源音频与指令共同决定条件速度场，因此同一个初始噪声在不同条件下会被引向不同编辑结果。这里按原文的时间方向理解：\(t=0\) 对应噪声、\(t=1\) 对应目标，推理时从噪声端按 32 步 Euler 求解器积分，最后把所得潜变量交给 VAE 解码。训练拟合的是插值状态上的速度预测，推理阶段再由积分求出目标潜变量。

#### 候选奖励和协方差方向如何调整速度目标

进入强化阶段后，每个输入先生成 \(K\) 个候选编辑。Qwen3-Omni-30B-A3B-Instruct 对候选逐条对照细粒度评分细则，设 \(s_{\mathrm{IF},i}\) 与 \(s_{C,i}\) 分别为第 \(i\) 个候选的指令遵循与一致性通过率，二者取值于 0 到 1；\(s_{\mathrm{EM},i}\) 表示是否所有细则都通过，通过取 1、否则取 0。候选奖励写成 \(r_i=0.55s_{\mathrm{IF},i}+0.25s_{C,i}+0.20s_{\mathrm{EM},i}\)。三项权重之和为 1，指令遵循占最大权重，完全匹配则由一个 0 或 1 的指示项进入奖励。

记候选最终潜变量为 \(y_i\)，组内均值为 \(\bar r\) 与 \(\bar y\)，DiffusionART 先算协方差向量 \(d=\sum_{i=1}^{K}(r_i-\bar r)(y_i-\bar y)\)，再以均方根 \(\mathrm{RMS}(d)\) 归一化为 \(g=d/\max(\mathrm{RMS}(d),10^{-5})\)，称为共享更新方向。其直觉是：奖励高于组均值的候选把方向拉向自身最终潜变量，低于均值的候选给出相反贡献；若所有候选奖励相同，协方差为零，归一化方向也为零，分母下限用于防止除零。训练时在每个缓存状态把采样器原速度加上 \(g\) 作为目标速度，再更新 LoRA 适配器。奖励被转换成潜空间方向，反向传播作用于 LoRA，语言评审模型只输出评分。

强化阶段的候选生成与推理过程分开执行。训练时，为同一输入生成多个候选，由评审模型按评分细则打分，再把标量奖励转成潜空间方向；推理时跳过候选评分和奖励转换，只把输入音频与原始指令交给模型，禁用提示增强器后采样一次，再由 VAE 输出编辑音频。公式中的 \(K\) 是参与统计的候选数；实现部分另报每个输入生成 8 个候选并分成两组，每次优化器更新与公式中 \(K\) 的对应关系未明确。原文对候选潜变量的张量形状、两路条件融合后的维度、推理批大小、显存占用与时延也均未披露。

### 配对数据构造与两阶段训练分别提供监督和评分方向

#### 任务构造与 2 级数据规模

原文按 MMAE 的任务分类组织语音、声音、音乐三类任务。大多数音频来自公开数据集，另有精选的 YouTube 片段与专有录音；构造时随机选择分轨，安排起始时间与相对电平，再按指定编辑操作渲染输入音频和目标音频。随后由 Qwen3.5-27B 根据分轨元数据、混合参数与编辑操作生成自然语言指令。Qwen3-TTS、dots.tts.edit 与 YuE2 用于生成或编辑部分分轨。

任务构造混合两种手段。声源增加、移除、提取、替换、音量调整、去混响和设备模拟等可由数字信号处理（DSP）完成；语音内容删除或替换、音乐风格迁移、情绪转换等则涉及生成或编辑教师模型。这种构造方式为输入与目标之间建立可操作的变化，同时目标音频的声学细节有一部分来自教师模型。所有训练样本都要通过质量检查，原文未给出检查阈值、人工复核比例、失败率或教师模型错误的处理规则。

数据规模呈明显 2 级：SFT 约 1,300,000 个输入音频、编辑指令与目标音频三元组，ART 阶段有 12,800 个带 MMAE 格式评分细则的三元组。监督信号一端是无评分的目标配对，另一端是少量带细粒度评分细则的数据。原文未报告语言分布、采样率、总时长、音乐与语音比例、来源许可或训练、开发、测试集合的去重方式，因此单凭数量尚难判断覆盖范围，集合间的重合情况也缺乏证据。

#### 参数冻结、更新步与推理配置

两个阶段都冻结 AuK 的预训练参数，只更新 Transformer 内的 LoRA 适配器。LoRA 秩为 16，参数 \(\alpha=32\)，优化器为 AdamW，训练在 16 块 NVIDIA RTX PRO 5000 GPU 上进行。SFT 训练 3 个周期，按音频时长动态组成批次；每次优化器更新累计 64 个微批。学习率在最初 500 次更新中线性升到 \(5\times10^{-4}\)，之后线性衰减；训练时随机丢弃条件，使推理时可以使用无分类器引导（CFG）。

ART 使用 Qwen3-Omni-30B-A3B-Instruct 产出候选奖励，并把 LoRA 权重初始化为 SFT 阶段权重的指数移动平均（EMA）。每个采样批次含 32 个输入，每个输入生成 8 个候选，候选使用 32 步 Euler 求解器；8 个候选被均分为两个互不相交的组，每组用于一次优化器更新。ART 共做 800 次优化器更新，峰值学习率为 \(10^{-5}\)，采用余弦衰减。EMA 的衰减率、组内候选如何汇总到奖励统计，以及前文公式中的 \(K\) 等于 8 还是分组后的数目，原文均未明确。

推理配置直接接收输入音频和原始编辑指令，提示增强器关闭，使用 32 步 Euler，原文所称 sway 系数为 −1，CFG 尺度为 2。条件随机丢弃说明训练时存在无条件分支以支持 CFG；原文未给丢弃概率，也未说明整段条件丢弃还是只丢部分字段，CFG 两种条件预测的细节同样空缺。正文未出现温度等采样参数，这一类缺值按原文留空。延迟、RTF、显存需求与流式部署方式也未见报告。

### 按样本计算再平均的结果显示精确匹配与一致性存在取舍

#### 自动评分口径与比较边界

评测使用固定修订版的 Qwen3-Omni-30B-A3B-Instruct。评审模型对每一条评分细则判断 3 次，至少 2 次为正面才认为该细则通过；一个样本只有全部细则都通过，才计为一次精确匹配。指令遵循率（IFR）与一致性率（CR）先在每个样本内计算，再在数据集上按样本取平均；这种口径与把所有样本的细则判断汇成一个全局比例有所区别，原文也未展开样本内多条细则如何汇总。精确匹配率（EMR）直接来自全样本通过的规则，三项指标的统计口径各有层次。

开发集报告覆盖 MMAE Single 开发集的全部 1,003 个样本；AuK 基线的分数来自挑战组织方公布的基线，使用关闭提示增强器的 AuK，SFT 与 ART 使用相同推理配置。每个模型的分数是在同一批生成波形上进行 3 轮评分后的平均，3 轮均针对同一批波形；不同生成随机种子另行考虑。挑战集提交前，作者用公开的 MMAE 样本及评分细则预选随机种子，并在提交中保留该种子配置。挑战测试集大小、种子个数及其选择对最终分数的影响，原文未报告。

下面先用原文连续句把两处结果中可直接核对的数值集中列出。表中的开发集行对应 AuK 基线、SFT 与 ART 的阶段变化，挑战集行对应 Muguet 相对所列基线的精确匹配率差距；这张汇总承担可逐字回溯的数值锚点，完整的三指标数值随后按开发集与挑战集分别解释。

| 证据范围 | 连续原句覆盖的结果 |
| --- | --- |
| 开发集 | AuK 基线 → SFT：EMR 7.58% → 11.63%，CR 75.78% → 91.88%，IFR 仅小幅上升；ART：EMR 15.02%，IFR 51.98%，CR 86.51% |

这张汇总覆盖连续原句直接支持的数值；它已显示 SFT 抬高 EMR 与 CR、ART 继续抬高 EMR 与 IFR 却使 CR 回落，说明强化阶段存在指标取舍。开发集还需结合完整表行中的 AuK 基线与 SFT 的 IFR，挑战集还需结合基线的另外两项指标，下面分别展开。

#### 开发集：SFT 抬高一致性，ART 再抬高 EMR 与 IFR

在 1,003 个开发样本的完整三行中，AuK 基线的 EMR、IFR、CR 分别为 7.58%、42.12%、75.78%；SFT 为 11.63%、42.42%、91.88%；ART 为 15.02%、51.98%、86.51%。因此，相对 AuK 基线，SFT 明显提高 EMR 与 CR，IFR 只从 42.12% 升至 42.42%；ART 再把 EMR 与 IFR 提高，而 CR 从 SFT 的 91.88% 回落到 86.51%。在这三行内，ART 的 EMR 与 IFR 最高，SFT 的 CR 最高，AuK 基线三项均最低。

最值得关注的是目标变化。SFT 用配对目标音频做条件流匹配，平均一致性明显提高；ART 的奖励把 0.55 权重给指令遵循、0.25 给一致性、0.20 给全通过，它进一步提高 IFR 与 EMR，同时平均一致性相对 SFT 变差。原文据此把 SFT 到 ART 的变化解释为遵循指令与保持无关内容之间的权衡。EMR 要求全部细则通过，CR 衡量样本平均通过率，两者口径独立；EMR 上升与 CR 回落可以同时出现。

#### 挑战集：Muguet 超过所列基线，单模型赛道排名第 2

挑战集结果中，所列基线的 EMR、IFR、CR 分别为 7.00%、40.07%、73.99%，Muguet 分别为 21.13%、63.15%、86.48%。在这两行内，Muguet 三项都高于基线；论文明确报告 EMR 比基线高 14.13 个百分点，并在 ICASSP 2027 Audio Editing Challenge 的单模型赛道排名第 2。排名第 2 描述赛道名次；各项指标仍以表格两行为准，原文未列出其他队伍或更大范围的榜单，因此对比结论限定在所列基线与本文系统之间。

开发集与挑战集的基线来源不同，各自数值只在原集合内部比较。开发集的 AuK 基线来自组织方发布成绩，SFT 与 ART 共享推理配置，适合观察阶段增量；挑战集展示所列基线与 Muguet 两行，适合观察该次提交相对所列基线的差距。同一个 Qwen3-Omni 系列评审模型既在强化阶段参与奖励，又在结果阶段作为固定修订版评审模型，原文未报告另一评审模型的复核或人工抽检。

开发集的 3 轮评分对同一批波形重复判断，能够减少评审随机性；生成随机种子造成的波动需要另行评估，正文未报告重复生成实验、方差或置信区间。挑战提交虽用公开样本和评分细则预选种子、保留一个种子配置，公开样本与测试集关系仍缺少说明。评测依赖固定版本的语言评审模型，人工听测的听众数、置信区间或 MOS 类主观结果均未报告，因此证据范围停留在固定自动评审协议下的表格数值。

### 证据边界、工程取舍与复现前提

#### 适用边界与未验证范围

论文能够支持的范围是：在所述 MMAE 任务和固定自动评审协议下，冻结 AuK 并用 LoRA 做两阶段训练，使开发集上的 SFT 与 ART 相对 AuK 基线、挑战集上的 Muguet 相对所列基线取得更好的表格数值。未测试语种、噪声条件、采样率、音乐类型或长音频上的效果仍无证据，流式编辑、实时率、延迟、显存和部署吞吐也未报告。原文未给采样率、帧长、帧率、码率、通道数、潜变量维度和参数量，因此端到端时延与实时性的推断超出证据范围。

工程选型还要注意两阶段指标差异。ART 在开发集上把 EMR 与 IFR 推到更高水平，同时 CR 低于 SFT；若应用最关心非目标高度一致的输出，开发集里的 SFT 在 CR 上更有利，若更关心精确匹配与指令遵循，ART 更有利。论文只测了一套统一推理配置，未给出按场景调节奖励权重或让用户选择阶段的部署结果，这套取舍尚未成为经过验证的产品开关。

原文出现 Qwen2.5-Omni-3B 与 Qwen3-Omni-30B-A3B-Instruct 等名称，前者属于主干组件，后者用于奖励与评测，二者名称中的数量与 Muguet 的总参数量或可训练参数量属于不同层次；LoRA 秩 16 与 \(\alpha=32\) 也同样只是适配器配置。缺少这些总量数字，训练成本、推理成本或压缩比的计算仍缺基础。

#### 复现与资源前提

复现取决于三个不同问题：代码是否公开、模型权重是否提供、完整系统能否直接运行。论文正文只列出演示页面地址，未说明代码、AuK 预训练权重、微调后的 LoRA 权重、训练数据或评审环境的提供状态，也未给出许可证；演示链接本身只说明作者列出了演示地址，代码、权重与系统的公开状态在本文证据中仍未确认。即使取得代码和权重，还需要 AuK 与相关 Qwen 模型、MMAE 数据格式、评审模型固定修订版、16 块 GPU 及原文未完整披露的数据处理与质量检查流程。

在能够访问论文所列演示页时，可把 Muguet 与其基线输出成对比较同一源音频和同一编辑指令，重点听目标是否改变、非目标是否泄漏，再结合总体听感形成判断；原文未提供可引用的听感结论，演示链接当前是否可达也尚未确认。若研究目标是复现挑战分数，还需取得原文未披露的挑战提交种子配置、测试集权限与评审模型版本，否则复现范围限于训练流程的大意。21.13% 因而只作为该挑战自动评分协议下的结果，实时部署与主观听感均属于后续验证范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率或步长、码率、通道数、特征维度、前瞻延迟、实时率与流式缓存；推理采用 32 步 Euler 求解器、sway 系数 −1、CFG 尺度 2。
- **训练与评测数据**：有监督微调约 1,300,000 个输入音频、编辑指令与目标音频三元组；DiffusionART 阶段使用 12,800 个输入音频、编辑指令与细粒度评分细则三元组。数据包含公开数据集、精选 YouTube 片段与专有录音，并用 Qwen3-TTS、dots.tts.edit、YuE2 生成或编辑部分分轨；原文未给出语种比例、时长分布及质量检查细则。
- **算力与训练耗时**：两个训练阶段均使用 16 块 NVIDIA RTX PRO 5000 GPU 与 AdamW。原文未报告总训练时长、显存占用、GPU 互联配置及推理硬件。
- **核心超参数与配置**：LoRA 秩为 16，\(\alpha=32\)；有监督微调训练 3 个周期，按音频时长动态分批，每次优化器更新累计 64 个微批，学习率在最初 500 次更新中线性升至 \(5\times10^{-4}\)，之后线性衰减，训练时随机丢弃条件以支持 CFG。DiffusionART 从微调 LoRA 权重的指数移动平均初始化，峰值学习率 \(10^{-5}\)，余弦衰减，共 800 次优化器更新；每个采样批次含 32 个输入，每个输入生成 8 个候选并使用 32 步 Euler 求解器。原文未给出指数移动平均衰减率、温度或随机种子数。
- **推理速度与部署开销**：原文未报告 RTF、吞吐、单条时延、流式缓存、显存、总参数量或可训练参数量；推理时禁用提示增强器，采用 32 步 Euler、sway 系数 −1 与 CFG 尺度 2。Qwen2.5-Omni-3B 属于主干组件，Qwen3-Omni-30B-A3B-Instruct 用于奖励与评测，它们名称中的数量与 Muguet 的参数量属于不同对象。
- **开源产物与协议状态**：论文原文列出演示页面并称提供演示；代码、权重、数据与许可证的公开状态未说明。演示页面当前是否可达尚未确认，代码、权重与系统可运行性在本文证据中均未确认。
- **附录与补充材料要点**：所给材料未见附录；正文未提供补充实现表格、超参搜索、置信区间或人工听测规模。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.29252v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 MMAE Single 开发集 1,003 样本上，SFT 与 ART 的 EMR/IFR 分别达到 11.63%/42.42% 和 15.02%/51.98%，均高于 AuK 基线的 7.58%/42.12%，且 ART 的 CR 86.51% 仍高于基线 75.78%。

- 核心优势：将细粒度评分细则拆成 0.55/0.25/0.20 三项奖励，并以 DiffusionART 协方差方向更新 LoRA，核心公式与推理配置均有明确描述。

- 核心优势：挑战测试集表内对比中，Muguet 的 EMR/IFR/CR 分别为 21.13%/63.15%/86.48%，均高于表内基线的 7.00%/40.07%/73.99%，并报告单模型赛道排名第二。

- 主要短板：从 SFT 到 ART 虽然 EMR 与 IFR 分别升至 15.02% 和 51.98%，CR 却由 91.88% 降至 86.51%，且奖励数据、优化目标与训练阶段同时变化，缺少奖励分量、权重、RMS 下限和 LoRA 秩消融，不能单独归因。

- 主要短板：评测固定使用 Qwen3-Omni-30B-A3B-Instruct 裁判，无人工听测、独立声学质量指标、跨随机种子方差或置信区间，并在公开 MMAE 样本及评分细则上预选种子，统计与感知效度不足。

- 主要短板：正文仅覆盖 MMAE 基准，未报告语音/声音/音乐或编辑操作拆分，也未给推理时延、吞吐、显存及 MMAE 外泛化，部署与外部有效性证据不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
