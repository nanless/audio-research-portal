---
title: "LongCat-AudioDiT2: Unified Post-Training for Autoregressive and Non-Autoregressive Diffusion TTS"
date: 2026-12-11
draft: false
tags: [文本到语音, 知识蒸馏, 强化学习, 流匹配]
categories: [论文速递]
description: "论文针对扩散语音合成中强化学习与少步蒸馏长期割裂的问题，提出只用纯文本数据的统一后训练流程，先用扩散定制强化学习增强教师，再用分布匹配蒸馏并行联合优化得到两步学生，在种子评测上保持质量的同时实现 7 倍至 20 倍加速，而消融证明教师质量才是决定学生上限的主因。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.16022"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一后训练如何让自回归与非自回归扩散语音合成又快又稳"
paper_digest_original_title: "LongCat-AudioDiT2: Unified Post-Training for Autoregressive and Non-Autoregressive Diffusion TTS"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.16022v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.16022v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.16022v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对扩散语音合成中强化学习与少步蒸馏长期割裂的问题，提出只用纯文本数据的统一后训练流程，先用扩散定制强化学习增强教师，再用分布匹配蒸馏并行联合优化得到两步学生，在种子评测上保持质量的同时实现 7 倍至 20 倍加速，而消融证明教师质量才是决定学生上限的主因。"
paper_digest_reader_sections: [{"heading":"扩散语音合成后训练为何长期缺少统一范式","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两路教师与蒸馏强化联合训练的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"块条件流匹配、结束预测帧与自强制如何支撑自回归","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"面向扩散的强化学习、解耦蒸馏与低秩适配的训练设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"种子评测上两步学生的质量保持与 7 倍至 20 倍加速","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"教师质量主导、时长奖励纠偏与步数选择的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Detai Xin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chengzuo Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chen Huang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guoqiao Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guanglu Wan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xunliang Cai"}]
paper_digest_abstract_sha256: "a751525d624f633dea903c15a9e063110707b3f2870b61f34c16f12e3ef87bad"
paper_digest_sidecars: {"citation.bib":{"sha256":"8e110a87e6d0bb08ce0c6bb7263d1464ef393bd33db469fc525cb7b513535b14","url":"/audio-research-portal/client/papers/2026-12-11/2612-16022/citation.bib"},"citation.json":{"sha256":"a184e071b6c65dcbfd94b1871ca3208717440ecc4ab8a099899b2c2055ad1b7f","url":"/audio-research-portal/client/papers/2026-12-11/2612-16022/citation.json"},"citation.ris":{"sha256":"65bf5a8e5627e2589e0cd0294bfb7acf33c766057fde320d3666339da2488cdc","url":"/audio-research-portal/client/papers/2026-12-11/2612-16022/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9696186c75c5a0e75f8f61cae2fd0fff2db50629afc06e7cb5cee09bf979d928","url":"/audio-research-portal/client/papers/2026-12-11/2612-16022/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2282bc77844ef6a0241cf660eab09afcaf2df885c39ab7ac5a6be606300cadff"
paper_digest_api_reader_plan_sha256: "c43806b25067f6a7c3cb7df79bce751e31b87c3c7968833c67e766b4f7befa4b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "abe2dd4dea6f33c879e8c4a2fe84d2d8bd7f1b1eef72d9c4af6b8a67ee32ef41"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "3aecb57a2805b745d5c88b0aaf6c2a07520fb49b78dace81147f22fb91e2df55"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f234903b845108ec2548fef4976ba3edb6d8aeb6fe8693a363fbc1e7f9954d99"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ef73ca4a93790e99ef9883d88940a3b87d07667f79ca14fb4aad9d6fb24a9fc7"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 统一后训练如何让自回归与非自回归扩散语音合成又快又稳

> 英文题目：*[LongCat-AudioDiT2: Unified Post-Training for Autoregressive and Non-Autoregressive Diffusion TTS](https://arxiv.org/abs/2612.16022v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 3.0/10 | 可复现 5.6/10 | 工程/实践 7.4/10


## 👥 作者与机构

- Detai Xin：机构信息未能在本次解析中与作者逐人可靠绑定
- Chengzuo Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Chen Huang：机构信息未能在本次解析中与作者逐人可靠绑定
- Guoqiao Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Guanglu Wan：机构信息未能在本次解析中与作者逐人可靠绑定
- Xunliang Cai：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 扩散语音合成以文本与提示音频为输入，经潜变量流匹配生成目标语音波形，输出为 24 kHz 采样音频。现有后训练把强化学习与少步蒸馏割裂研究，难以同时兼顾质量与效率，自回归扩散按块顺序去噪，推理耗时约为非自回归的块数倍，无法实时合成。直接套用分布匹配蒸馏会放大训练与推理历史块不一致带来的暴露偏差，而对自回归沿用词错率（WER，越低越好 ↓）等奖励又会诱发语速放慢、时长异常拉长的奖励投机。

**核心思路与方法架构：** 与分别做蒸馏或强化的基线相比，本文增量在于把分布匹配蒸馏与面向扩散的强化学习放在同一无监督流程内联合优化，并针对自回归分支加入自强制与时长奖励约束。以提示语音与对应文本为例，波形先经波形变分自编码器编码为连续潜变量，文本与干净提示潜变量同噪声潜变量拼接后送入扩散 Transformer 预测速度场。非自回归分支保留交叉注意力整体去噪，自回归分支移除交叉注意力、把文本前置并按等长块施加块级因果掩码逐块去噪，每块独立采样时间步，推理时借助键值缓存逐块生成并以半 1 半负 1 构造的预测结束（`<EOP>`）帧判定停止。训练侧保留单份冻结全参数基座，非自回归 1B 与 3.5B、自回归 0.75B 与 2.5B 模型上的学生、伪数据模型与采样策略均以低秩适配（LoRA）适配器形式挂载，仅更新适配器。解耦分布匹配蒸馏提供少步方向，扩散负感知微调提供奖励方向，二者按权重相加并设冷启动阈值先稳定蒸馏，从而同时缓解采样低效、暴露偏差与时长失控。

**关键实验与核心代价：** 在 Seed 基准上的客观评测显示，3.5B 非自回归教师在 ZH-Hard 子集的字错率（CER，越低越好 ↓）为 5.01%，低于同期基线中最低的 CosyVoice3.5 的 5.71%，蒸馏为 2 步后进一步为 4.72%。同一 2 步学生在 Seed-ZH 的自然度代理指标 UTMOSv2（越高越好 ↑）为 3.19，自回归 2.5B 2 步学生为 3.37，高于对应的非自回归学生，而后者在 ZH 的 DNSMOS（越高越好 ↑）为 3.55，高于 Qwen3-TTS 的 3.40。效率上 2 步学生相对 16 步教师取得论文所述 7 倍至 20 倍加速，实测实时倍率（RTFx，越高越好 ↑）如 3.5B 非自回归从 3.53 变为 33.62，自回归 2.5B 从 1.31 变为 11.46，均在单张 NVIDIA H800 GPU 上测得。代价是说话人相似度（SIM，越高越好 ↑）全面回落，如 3.5B 非自回归 ZH-Hard 的 SIM 从 0.798 变为 0.761，1 步极限下更从 2 步的 0.793 跌至 0.704 并出现可闻伪影，而客观分仍虚高，说明缺少人工 MOS 听测时仅靠神经代理指标会失真。消融显示先强化教师再蒸馏的 2 步模型在 Seed-ZH 的 CER 为 1.30%，低于用未强化教师联合训练的 1.41%，证实教师质量是上限主因。

**适用边界与深读导览：** 上述结论成立于中英文朗读式 Seed 评测、以客观与代理指标为判据、且推理时长经提示语速校正的条件下，未覆盖强口音、长时对话与端侧部署等失效与部署场景。本文未提及在线试听页，只能依据表格数值核对权衡。值得深读的线索是教师能力与联合优化分工的边界，当教师已足够强时，蒸馏侧的分布对齐与强化侧的奖励塑形各自保留了多少增益，又在何种步数与相似度代价下失去平衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/meituan-longcat/LongCat-AudioDiT2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-NAR-3.5B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-AR-2.5B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/sarulab-speech/UTMOSv2> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 扩散语音合成后训练为何长期缺少统一范式

近年文本转语音在预训练之后普遍引入后训练。对于离散自回归模型，直接偏好优化与组相对策略优化等强化学习方法可以较顺利迁移。但扩散模型难以计算精确对数似然，原有策略梯度方法需要把常微分方程转为随机微分方程，目标噪声大且流程复杂，因此通用有效的后训练流程一直没有建立。

论文定义的输入是目标文本与一段提示音频，输出是具有提示音色与目标内容的波形。非自回归路线一次生成全部时长，推理前按文本长度估计目标时长。自回归路线按块顺序生成并自行预测何时停止。后训练阶段只给纯文本与提示音频，不给配对的目标语音，模型必须从采样与奖励中自行改进。

已有工作把少步蒸馏与强化学习分开研究。少步蒸馏想把十几步常微分方程求解压缩到几步，自回归还要再乘以块数，若无蒸馏很难实时。强化学习想提升可懂度、音色相似度与整体质量，但简单奖励在自回归上会诱发投机，模型把语速放慢以换取识别正确，导致时长异常拉长。两类方法单独使用都留下明显短板。

为此论文提出 LongCat-AudioDiT2，以非自回归 LongCat-AudioDiT 为教师基座，再扩展出自回归块变体。核心主张是用一套无监督流程同时完成强化学习与蒸馏，并针对自回归的暴露偏差与时长投机加入专用修正。后续还要回答联合优化与教师质量何者更决定学生上限，以及两步是否为质量与速度的最佳平衡。

#### 自回归块流匹配的构造与停止机制

自回归变体在基座上只做少量改动，去掉每个扩散变换器块中的交叉注意力，把文本序列前置到语音序列之前，再把语音隐序列沿时间轴切成等长小块，并施加块因果掩码。每块采样独立时间步做线性插值加噪，使每块只能看到文本、历史干净块与自身，从而严格保持自回归条件。推理时逐块用欧拉法求解常微分方程，并用键值缓存降低开销，但速度约为非自回归的块数分之一。

连续隐空间无法直接使用离散结束符，论文在每条真实隐序列末尾追加预测结束帧。该帧取一半 1 与一半负 1，保持零均值与单位方差，既与真实语音隐向量显著可分，又不偏离标准高斯正则。推理时计算每帧与模板的平均绝对距离，若任一帧低于阈值 0.2 即停止生成，必要时补多个结束帧使总长能被块长整除。

#### 强化学习与蒸馏如何各司其职

强化学习采用扩散负感知微调，维护采样策略与训练策略，并以系数平衡稳定与效率。其奖励覆盖字错率、音色相似度与两项质量分，中文先把目标文本与识别假设转成带调拼音再算拼音错分率，仅当错分率为零才给正奖励。每组采样 16 个样本做组内归一，避免量纲差异主导更新，且全程在前向常微分方程上操作，无须估计似然。

蒸馏采用解耦分布匹配蒸馏，最小化学生与教师分布间的逆散度，并把无条件引导项单独加权。分布匹配项在全区间采样，引导项集中在学生未解决的噪声区间，引导尺度取 4.0。自回归蒸馏引入自强制，每块只在一个随机步计算梯度，并把已生成块截断后送入缓存，迫使模型学会在自身不完美历史下继续生成。联合目标中强化权重取 1.0 而蒸馏权重取 0.1，并设冷启动阈值先稳住蒸馏。

### 两路教师与蒸馏强化联合训练的整体流程

与最近基线相比，实质增量不在预训练本身，而在后训练。非自回归分支保留条件流匹配与交叉注意力，自回归分支去掉交叉注意力并把文本前置，再加块因果掩码与结束预测帧。蒸馏选用分布匹配蒸馏的解耦版本，强化学习选用面向扩散的负感知微调，两者共享同一组采样并行优化。

下图是理解全文的路线图，左侧为两路教师，中间为联合训练，右侧为快速强大的学生。图中上方为非自回归整体生成，下方为自回归按块生成，中间粉色块同时包含蒸馏、强化学习、四类奖励与时长奖励，自强制模块专门服务自回归。

[![原论文 Figure 1：Overview of LongCat-AudioDiT2 featuring a unified post-training framework applicable to both NAR…](https://arxiv.org/html/2612.16022v1/overview_cropped.png)](https://arxiv.org/html/2612.16022v1/overview_cropped.png)

*论文图 1：统一后训练总览：非自回归与自回归两路教师共享分布匹配蒸馏与扩散强化学习的联合训练（原论文 Figure 1）。*

该图的关键是数据只用无监督纯文本，教师不直接输出最终模型。联合训练框内同时计算蒸馏损失与强化学习损失，奖励覆盖稳健性、自然度、相似度与质量，自回归额外接受时长约束。紫色模块提示自强制与时长处理只在自回归支路生效，这解释了后文为何两类模型训练配置不同。

联合目标是两项损失的加权和，默认强化学习权重为 1.0，蒸馏权重为 0.1，并设冷启动阈值先只做蒸馏。

\[\mathcal{L}_{\text{DMDR}}=\lambda_{\text{NFT}}\mathcal{L}_{\text{NFT}}+\lambda_{\text{DMD}}\mathcal{L}_{\text{DMD}},\]

该式把强化学习损失与蒸馏损失相加，系数控制相对强度。若蒸馏权重过大，学生被紧紧拉回教师分布，难以超越教师。若强化学习权重过大，早期不稳定采样会放大奖励噪声。冷启动与全组复用采样的设计，就是为了在稳定分布匹配之后再引入奖励牵引，同时避免两次独立采样带来的显存与时间开销。

### 块条件流匹配、结束预测帧与自强制如何支撑自回归

以 1 秒 24 kHz 输入为例，波形先经波形变分自编码器压缩为潜变量序列，具体帧率与维度原文未披露。非自回归把文本、提示音频的干净潜变量与加噪潜变量拼接后送入扩散 Transformer，一次预测全部帧的速度场，再用欧拉法多步求解得到干净潜变量并解码为波形。自回归则把潜变量沿时间切为等长块，每块独立采样时间步加噪。

下图左侧展示 3 路拼接与块因果掩码，右侧展示按块去噪、缓存与结束预测帧停止的推理循环，是把握自回归实现的关键。左侧粉色为文本与历史块可见范围，蓝色为当前块内部可见，右侧噪声块经模型与常微分方程求解器逐块变干净。

[![原论文 Figure 2：Overview of the AR diffusion TTS model based on block conditional flow matching (BCFM) described…](https://arxiv.org/html/2612.16022v1/bcfm_cropped.png)](https://arxiv.org/html/2612.16022v1/bcfm_cropped.png)

*论文图 2：块条件流匹配的训练与推理：三路拼接输入、块因果掩码与按块去噪加结束预测帧停止（原论文 Figure 2）。*

图中训练侧把干净潜变量、加噪潜变量与文本沿时间拼接，块因果掩码保证当前噪声块只能看到文本、过去干净块与自身。推理侧每次只去噪一个噪声块，去噪块写入键值缓存以减少重复计算，遇到包含结束预测帧的块即停止。这种训练并行而推理串行的不对称，正是暴露偏差与低效的来源。

块条件流匹配的目标是对每个块求速度预测误差的平均，符号含义如下。

\[\mathcal{L}_{\text{BCFM}}=\frac{1}{M}\sum_{i=1}^{M}\mathbb{E}_{t_{i},z_{0}^{i},z_{1}^{i}}\big\|(z_{1}^{i}-z_{0}^{i})-v(z_{t}^{i},t_{i},z_{1}^{\lt i},q;\theta)\big\|^{2}.\]

该式中 \(M\) 为块数，\(z_{1}^{i}\) 为第 \(i\) 个真实块，\(z_{0}^{i}\) 为高斯噪声，\(t_{i}\) 为该块独立采样的时间步，\(z_{1}^{\lt i}\) 为过去真实块，\(q\) 为文本条件。直觉是让模型在只看历史的条件下补全当前块的速度方向。若块尺寸退化为全长，该式回到标准条件流匹配。若块尺寸为一帧，则完全自回归但训练与推理代价剧增。输出的速度场直接驱动欧拉求解器逐块去噪，也决定梯度沿块内回传的路径。

结束预测帧被设计为一半 1 一半负 1 的向量，保持零均值单位方差以贴近高斯正则，又与真实语音潜变量数值可分。训练时拼在每条真实序列末尾并补齐为块整数倍，推理时计算每帧与模板的平均绝对距离，低于 0.2 即停。自强制则在蒸馏采样时每块只在一个随机时间步计算梯度，并把已生成块从计算图中分离后再入缓存，既省显存又切断沿时间回传，迫使模型学会在自身不完美历史下继续生成。

### 面向扩散的强化学习、解耦蒸馏与低秩适配的训练设计

强化学习部分先用采样策略生成一组 16 个样本，解码为波形后计算字错率、说话人相似度、UTMOS 与 DNSMOS 四类奖励。中文发音奖励先把目标与识别文本转为带调拼音，数字做规范化后再算拼音错误率，只有完全正确才得 1。自回归额外计算时长奖励，以提示语速估计参考时长，相对偏差超过 20% 即判 0。组内归一化把原始总分映射到 0 至 1，作为样本最优概率。

训练目标对高奖励样本拉近隐式正策略，对低奖励样本拉近隐式负策略，隐式策略由采样策略与训练策略按系数混合而成。

\[\mathcal{L}_{\text{NFT}}=\mathbb{E}_{t,z_{0},c}\left[r\big\|v_{\theta}^{+}(\hat{z}_{t},c,t)-v\big\|^{2}+(1-r)\big\|v_{\theta}^{-}(\hat{z}_{t},c,t)-v\big\|^{2}\right],\]

该式中 \(r\) 为归一化奖励，\(v\) 为由预测干净潜变量构造的目标速度，\(\hat{z}_{t}\) 为重加噪潜变量，\(c\) 为与架构有关的条件。直觉是把强化学习写成有监督回归，避免估计扩散似然。若 \(r\) 恒为 0.5，目标退化为普通流匹配。若 \(r\) 取 0 或 1，模型被推向或推离当前采样方向。输出的速度修正经反向传播更新学生，同时采样策略用指数滑动平均缓慢跟随。

把上式对训练策略求梯度，可看到正则与增强两项的分离。

\[\begin{array}[]{ll}\nabla_{v_{\theta}}\mathcal{L}_{\text{NFT}}&=2r\cdot\beta(v_{\theta}^{+}-v)-2(1-r)\cdot\beta(v_{\theta}^{-}-v)\\ &=\underbrace{2\beta^{2}(v_{\theta}-v^{old})}_{\text{regularization}}+\underbrace{2\beta(2r-1)(v^{old}-v)}_{\text{reinforcement}},\end{array}\]

该式第一项正比于训练策略与采样策略之差，起稳定作用。第二项正比于 \(2r-1\) 与采样策略误差之差，提供真正的奖励信号。系数 \(\beta\) 直接权衡稳定与效率，越大越稳但越慢。若采样策略与训练策略重合，该梯度在数学上与优势加权匹配一致。下游是高奖励方向被加强，低奖励方向被抑制，同时不让策略瞬间坍缩。

蒸馏部分采用解耦分布匹配，目标是让两步学生的输出分布逼近教师的真实分布。实现上训练一个伪模型拟合学生分布，再用教师速度与伪模型速度之差牵引学生。解耦后分为全局采样的分布匹配项与集中在未解决噪声区间的引导项，时间步分别从全区间与高噪声区间独立采样，引导尺度默认为 4.0。若只用原始分布匹配而不解耦，论文初步实验显示效果较弱。

\[\nabla_{\theta}\mathcal{L}_{\text{D-DMD}}=\mathbb{E}_{z_{0},\hat{z}_{1}=G_{\theta}(z_{0},\tau),t_{1},t_{2}}\left[-\left\{\underbrace{\left(v_{\text{real}}(\hat{z}_{t_{1}},c,t_{1})-v_{\text{fake}}(\hat{z}_{t_{1}},c,t_{1})\right)}_{\text{distribution matching (DM)}}+\alpha\underbrace{\left(v_{\text{real}}(\hat{z}_{t_{2}},c,t_{2})-v_{\text{real}}(\hat{z}_{t_{2}},\varnothing,t_{2})\right)}_{\text{CFG}}\right\}\frac{dG}{d\theta}\right].\]

该式中第一项比较条件下的教师速度与伪模型速度，起正则作用。第二项比较有条件与无条件教师速度，提供主要的少步蒸馏动力。若引导尺度为 0，则退化为纯分布对齐。若时间步全部集中在低噪声区，学生难以学会大步跳跃。梯度经学生生成器回传，伪模型与学生交替更新。为省显存，学生、伪模型与采样策略均作为独立低秩适配挂在同一冻结基座上，只训练注意力与前馈线性层的低秩分支。

### 种子评测上两步学生的质量保持与 7 倍至 20 倍加速

#### 稳健性与音色相似度的主表

评测沿用 LongCat-AudioDiT 的四维体系，可懂度用字错率与词错率，克隆能力用说话人相似度，自然度用 UTMOSv2，整体质量用 DNSMOS，另测绝对加速比 RTFx。公平性前提是教师与学生同基座，蒸馏默认 2 步，强化学习组大小为 16，加速比均在种子中文集上用单张 H800 测得。需要警惕奖励与评测复用带来的虚高，为此终评用更新更稳健的 UTMOSv2，而字错率难靠简单声学操纵作弊。

下表精简自原文表 1，保留中文困难集上最强的公开基线与自家大模型三阶段，便于一次看清强化学习与蒸馏各自的影响。

| Model | ZH CER (%) ↓ | ZH SIM ↑ | EN WER (%) ↓ | EN SIM ↑ | ZH-Hard CER (%) ↓ | ZH-Hard SIM ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| CosyVoice3.5 | 0.87 | 0.797 | 1.57 | 0.738 | 5.71 | 0.786 |
| NAR-3.5B-16step (Xin et al., 2026) | 1.11 | 0.822 | 1.52 | 0.807 | 6.18 | 0.801 |
| NAR-3.5B-NFT | 1.08 | 0.822 | 1.31 | 0.808 | 5.01 | 0.798 |
| NAR-3.5B-2step-dmdr | 1.29 | 0.793 | 1.31 | 0.735 | 4.72 | 0.761 |
| AR-2.5B-2step-dmdr | 1.13 | 0.756 | 1.58 | 0.701 | 7.02 | 0.727 |

表中非自回归 3.5B 经强化学习后中文困难集字错率从 6.18% 降至 5.01%，已低于表中基线最低的 CosyVoice3.5 的 5.71%，蒸馏后进一步降至 4.72%。自回归 2.5B 学生在种子中文上字错率为 1.13%，反而低于非自回归 3.5B 学生的 1.29%，但其余多数可懂度分项仍弱于非自回归。代价是 4 位学生的相似度均低于各自强化学习教师，例如非自回归 3.5B 从 0.798 降至 0.761，不过仍与领先基线相当。

#### 自然度、质量与效率的主表

下表精简自原文表 2，保留参数量、两类客观质量分与加速比，重点核查少步是否以牺牲听感换速度。表中加速比方向为越高越好，其余质量分同样越高越好。

| Model | #Params | ZH UTMOSv2 ↑ | ZH DNSMOS ↑ | EN UTMOSv2 ↑ | EN DNSMOS ↑ | RTFx ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3-TTS (Hu et al., 2026) | 1.7B | 3.19 | 3.40 | 3.30 | 3.30 | 0.89 |
| NAR-3.5B-16step (Xin et al., 2026) | 3.5B | 3.08 | 3.39 | 3.17 | 3.32 | 3.53 |
| NAR-3.5B-NFT | 3.8B | 3.14 | 3.42 | 3.25 | 3.38 | 2.97 |
| NAR-3.5B-2step-dmdr | 3.8B | 3.19 | 3.51 | 3.34 | 3.48 | 33.62 |
| AR-2.5B-2step-dmdr | 2.9B | 3.37 | 3.55 | 3.54 | 3.52 | 11.46 |

表中两步学生相对 16 步预训练实现约 7 倍至 20 倍加速，非自回归 1B 学生 RTFx 高达 117.64，自回归 2.5B 学生为 11.46。质量上自回归 2.5B 学生在中文与英文的 UTMOSv2 与 DNSMOS 上均超过 Qwen3-TTS，例如中文 3.37 与 3.55 对 3.19 与 3.40。论文把这种感知提升归因于逆向散度收缩到高密度模式，以多样性换质量。同一精简表内也可见未胜出项，英文词错率与相似度并非全表最优，说明加速与质量保持伴随相似度与部分可懂度损失。

### 教师质量主导、时长奖励纠偏与步数选择的消融证据

#### 教师质量与联合优化的主次

消融固定为非自回归路线与种子中文集，交叉切换教师是否经强化学习增强，以及学生只用蒸馏还是蒸馏加强化学习联合训练。原文还说明 3.5B 两步质量分在教师与步数消融中采用基于提示语速的修正推理时长，其余消融为原始运行分，因此跨节对比需注意该口径差异。

下表为原文表 3 的完整精简，4 行覆盖两种教师乘两种训练的全部组合。

| Training | Teacher | CER (%) ↓ | SIM ↑ | UTMOSv2 ↑ | DNSMOS ↑ |
| --- | --- | --- | --- | --- | --- |
| DMD | pretrained | 1.46 | 0.721 | 3.11 | 3.44 |
| DMD | reinforced | 1.30 | 0.778 | 3.20 | 3.51 |
| DMDR | pretrained | 1.41 | 0.753 | 3.12 | 3.47 |
| DMDR | reinforced | 1.29 | 0.793 | 3.19 | 3.51 |

表中联合训练加增强教师取得最低字错率 1.29% 与最高相似度 0.793，并列最高 DNSMOS 3.51。只用蒸馏但配增强教师的 UTMOSv2 为 3.20，略高于联合训练的 3.19。更关键的是只用蒸馏加增强教师全面优于联合训练加原始教师，后者在字错率、相似度与两项质量分上分别为 1.41%、0.753、3.12 与 3.47，说明先增强教师比在蒸馏时再加强化学习更重要，教师能力是学生上限的主导因素。

#### 时长分布与蒸馏步数的选择

下图对比真实语音与自回归模型在有无时长奖励下的合成时长分布，横轴为秒，纵轴为密度，蓝色为真实，红色为有时长奖励，绿色为无时长奖励。该图直接检验时长奖励是否纠正语速投机。

[![原论文 Figure 3：Distribution of ground-truth (GT) and generated utterance durations evaluated on the Seed-ZH…](https://arxiv.org/html/2612.16022v1/duration_hist.svg)](https://arxiv.org/html/2612.16022v1/duration_hist.svg)

*论文图 3：有无时长奖励时自回归合成时长分布与真实分布的对齐程度对比（原论文 Figure 3）。*

图中无时长奖励的绿色峰明显右移至 8 秒至 11 秒附近，与真实集中在 4 秒至 7 秒的蓝色峰严重偏离，表现为异常拉长。有时长奖励的红色峰回到 5 秒至 7 秒，与真实峰基本重合，证明以提示语速估计参考时长的二值奖励有效把生成拉回真实语速统计。

下表为原文表 4 的完整精简，对比非自回归 3.5B 在 16 步、4 步、2 步与 1 步下的质量与加速比。

| #Steps | CER (%) ↓ | SIM ↑ | UTMOSv2 ↑ | DNSMOS ↑ | RTFx ↑ |
| --- | --- | --- | --- | --- | --- |
| 16 | 1.11 | 0.822 | 3.08 | 3.39 | 3.53 |
| 4 | 1.30 | 0.770 | 3.29 | 3.50 | 17.77 |
| 2 | 1.29 | 0.793 | 3.19 | 3.51 | 33.62 |
| 1 | 1.16 | 0.704 | 3.20 | 3.42 | 62.79 |

表中 4 步到 2 步加速比从 17.77 升至 33.62，约 1.9 倍，字错率 1.30% 与 1.29% 相近，相似度从 0.770 升至 0.793，DNSMOS 从 3.50 微升至 3.51，只有 UTMOSv2 从 3.29 回落至 3.19。1 步加速比达 62.79，但相似度从 0.793 跌至 0.704，且人工试听有严重可闻伪影，尽管其 UTMOSv2 与 DNSMOS 仍略高于 16 步基座，暴露了当前客观分在极低步数下与感知的背离。因此论文把 2 步定为默认平衡点。

### 假设边界、复现前提与工程选型建议

#### 适用边界与权衡

结论成立依赖若干具体前提。质量分多为神经代理打分，全文未报告人工平均意见分与听众规模，UTMOSv2 虽更稳健仍不能替代人耳。奖励与评测存在三项复用，只有 UTMOSv2 被替换为未参与训练的版本，字错率与相似度的抗操纵性来自经验观察而非理论保证。消融只在种子中文集上进行，一步伪影与相似度下跌表明极低步数下客观分可能虚高。

自回归与非自回归各有未胜出面。自回归自然度更高，非自回归 3.5B 中文 UTMOSv2 为 3.19，自回归 2.5B 学生达 3.37，但自回归多数可懂度分项偏弱，且需时长奖励才能稳定时长。蒸馏后相似度普遍下滑，虽仍具竞争力，却说明分布收缩以多样性与克隆保真换取了感知质量。加速比在合并低秩适配前测量略低，合并后才与基座完全一致。

#### 复现要点与选型建议

复现需区分三件事。论文给出仓库与权重地址，资源清单显示为第三方可达，原文表述为将公开，能否直接运行需以作者仓库的脚本与说明为准。训练侧依赖内部 100,000 小时与 1,000,000 小时语音及内部 900 句文本，外部无法完全复刻预训练，只能复用公开权重做后训练。评测需按原文协议计算字错率、相似度与 DNSMOS，并用官方 UTMOSv2 检查点复测自然度，加速比需在同型号硬件与同一种子集下重测。

工程上若看重困难文本的稳健性，优先选非自回归大模型并先做强化学习再蒸馏。若看重自然度且能接受稍弱的可懂度，可选自回归并务必打开时长奖励与自强制。若资源受限，低秩适配可在大幅降低显存的同时达到与全参数微调相当的效果，小模型秩取 128，大模型秩取 256。默认选两步，不建议直接上一步，未来可探索伪影感知的奖励与同策略蒸馏以改善一步合成。

训练实现上统一采用低秩适配，只保留一份全参数基座，其余学生、伪模型与采样策略均作独立适配器，挂在注意力与前馈的线性投影上。小模型秩取 128，大模型秩取 256，显存下降达 10 倍以上且性能与全参数微调相当。优化器取 AdamW，一阶矩系数取 0.9，二阶矩系数取 0.95，蒸馏默认取两步，每组采样 16 个样本，联合权重中强化取 1.0 而蒸馏取 0.1，并设冷启动阈值先只跑蒸馏。

消融进一步说明教师质量是学生上限的主导因素，仅蒸馏但用强化后教师的配置，全面优于联合训练但用原始教师的配置。联合训练在强化后教师下取得最低字错率与最高相似度，并与仅蒸馏并列最高 DNSMOS，而仅蒸馏的自然度略高 3.20 对 3.19。步数上由四步降至两步，实测加速比提升约 1.9 倍，可懂度与相似度不降反升，自然度由 3.29 回落至 3.19。一步相似度由 0.793 跌至 0.704 并出现可闻伪影，说明极低步数下客观分可能虚高。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz，训练最大裁剪 60 秒，波形变分自编码器潜变量加标准高斯正则，帧率与潜变量维度原文未披露，结束预测帧阈值 0.2，蒸馏默认 2 步，单卡 H800 上测 RTFx
- **训练与评测数据**：预训练内部中文英文语音 100,000 小时，扩展版 1,000,000 小时，后训练仅用内部收集的 900 个文本句子加随机提示音频，无配对监督语音，评测为 Seed 评测含中文、英文与中文困难集
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，仅说明后训练学生、伪模型与采样策略共享冻结基座加独立低秩适配以省显存，效率评测在单张 H800 上进行
- **核心超参数与配置**：AdamW 优化器，一阶系数 0.9，二阶系数 0.95，低秩适配秩小模型 128 大模型 256，强化学习组大小 16，联合权重强化学习 1.0 蒸馏 0.1，分类器无关引导尺度 4.0，时长容差 0.2
- **推理速度与部署开销**：两步学生相对 16 步预训练加速 7 倍至 20 倍，大模型 RTFx 可达 11.46 至 117.64，低秩适配合并后参数量与速度与基座一致，合并前测量值略高
- **开源产物与协议状态**：论文正文列出 GitHub 仓库与两个 HuggingFace 权重地址并表述为将公开，本次收到的资源清单显示相关链接为第三方可达，是否已是作者正式公开版本需以作者仓库说明为准
- **附录与补充材料要点**：原文无附录证明，关键细节在正文，含结束预测帧半 1 半负 1 设计、自强制截断回传、低秩适配作用于注意力与前馈线性层、一步模型出现可闻伪影但客观分偏高的失效案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.16022v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：3.5B 非自回归强化教师 ZH-Hard CER 为 5.01% 低于 CosyVoice3.5 的 5.71%，2 步学生进一步达 4.72% 并保留多数质量。

- 核心优势：2 步学生在单张 H800 上 NAR 的 RTFx 从 3.53 升至 33.62、AR 从 1.31 升至 11.46，实现论文所述 7 至 20 倍加速实测。

- 核心优势：四组对照显示 DMD 加强化教师 CER 为 1.30% 优于 DMDR 加未强化教师的 1.41%，直接支撑教师质量主导上限的结论。

- 主要短板：四组 2 步学生 SIM 均低于对应强化教师，如 ZH-Hard 从 0.798 降至 0.761，1 步更从 0.793 跌至 0.704 并出现严重可闻伪影。

- 主要短板：全部听感结论仅基于 UTMOSv2 与 DNSMOS 神经代理指标，未提供人工 MOS/CMOS/ABX 听测人数与置信区间且 1 步客观分虚高失真。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
