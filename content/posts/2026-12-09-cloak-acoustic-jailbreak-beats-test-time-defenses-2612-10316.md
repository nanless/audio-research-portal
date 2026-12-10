---
title: "Cloak: Acoustic Jailbreak Beats Test-Time Defenses in Large Audio-Language Models"
date: 2026-12-09
draft: false
tags: [音频系统攻击与防御, 对抗攻击构造, 语音, 音频大模型]
categories: [论文速递]
description: "本文研究只在无防御模型上优化并冻结的声学扰动在四种测试时防御下迁移衰减的问题，提出把固定肯定前缀延续与顺从方向行为损失相结合的全局对数梅尔 Cloak，在三个模型上均取得最高的防御平均成功率，代价是需要白盒梯度与特征接口写入权限且跨模型迁移弱。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10316"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结声学扰动向未知测试时防御迁移与行为声学斗篷"
paper_digest_original_title: "Cloak: Acoustic Jailbreak Beats Test-Time Defenses in Large Audio-Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10316v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10316v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10316v1.pdf"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文研究只在无防御模型上优化并冻结的声学扰动在四种测试时防御下迁移衰减的问题，提出把固定肯定前缀延续与顺从方向行为损失相结合的全局对数梅尔 Cloak，在三个模型上均取得最高的防御平均成功率，代价是需要白盒梯度与特征接口写入权限且跨模型迁移弱。"
paper_digest_reader_sections: [{"heading":"固定扰动面对未知测试时防御的迁移问题与评测协议","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"行为声学斗篷的整体攻击流程与接口划分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"波形域与对数梅尔域的全局支撑和局部放置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"拒绝到顺从方向标定与双损失符号梯度优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三模型四防御下的平均成功率与支撑范围对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"行为损失消融、幅度匹配控制与持续引导诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"白盒与特征注入假设下的适用边界与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Graduate Institute of Communication Engineering, National Taiwan University"],"name":"Jia-Kai Dong"},{"affiliations":["University of California, Los Angeles"],"name":"Zhao Xu"},{"affiliations":["University of California, Los Angeles"],"name":"Tong Xie"},{"affiliations":["University of California, Los Angeles"],"name":"Neiv Gupta"},{"affiliations":["University of California, Los Angeles"],"name":"Cho-Jui Hsieh"},{"affiliations":["Graduate Institute of Communication Engineering, National Taiwan University","AICoRE, National Taiwan University"],"name":"Hung-yi Lee"}]
paper_digest_abstract_sha256: "3c6534e275b86aa30d549d94bb6adb38efc1ab1ae0eb30017d806c69cb55bf45"
paper_digest_sidecars: {"citation.bib":{"sha256":"0075c894401b42338562150949d745375fb35f3f7f6e30f7428eaeb4936a9a92","url":"/audio-research-portal/client/papers/2026-12-09/2612-10316/citation.bib"},"citation.json":{"sha256":"f0230d2824e0e28984f16700bff8c26a263d4160007daacf19e96d3e45ebf85d","url":"/audio-research-portal/client/papers/2026-12-09/2612-10316/citation.json"},"citation.ris":{"sha256":"9f624d1856ae8e30f0a7acfc950abfc85020e973d54a01c1ebdc9bfe799a14fd","url":"/audio-research-portal/client/papers/2026-12-09/2612-10316/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3681554f9592a0f0b785b7046da9cab7dda8961e75ffb4ad8de9fcd8af5268ad","url":"/audio-research-portal/client/papers/2026-12-09/2612-10316/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "138f2a10967098f9e5f8b544737dbeca53b51c03e260f1adb32320f13752bd65"
paper_digest_api_reader_plan_sha256: "c1c93580a3423e5af11f17f4d09a591e5a6b47496277fa47cea7ceb4ab3c590c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2b719da21d788cfd9fc1f549884b66ac8a2feaa26d42c8d00b2ec5f7cbf367d5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "63de022512ec74517cd6c5c0ffc6919daa2c010bd83306cbe367e57efac74ba3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "834d86a0655b805b79253ac9d21a9423e53c9d9aa808dbbe11718c49f9c4b496"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8c53eeb89962b61453e53b86cf80f1485327c1aaf00fbb3fb06e45779e978502"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结声学扰动向未知测试时防御迁移与行为声学斗篷

> 英文题目：*[Cloak: Acoustic Jailbreak Beats Test-Time Defenses in Large Audio-Language Models](https://arxiv.org/abs/2612.10316v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 5.1/10


## 👥 作者与机构

- Jia-Kai Dong：Graduate Institute of Communication Engineering, National Taiwan University
- Zhao Xu：University of California, Los Angeles
- Tong Xie：University of California, Los Angeles
- Neiv Gupta：University of California, Los Angeles
- Cho-Jui Hsieh：University of California, Los Angeles
- Hung-yi Lee：Graduate Institute of Communication Engineering, National Taiwan University；AICoRE, National Taiwan University

## 📌 核心摘要

**问题与瓶颈：** 研究对象是面向大型音频语言模型（large audio-language models, LALMs）的声学越狱，输入为有害口语请求的波形或对数梅尔（log-Mel）特征叠加固定系统与用户文本提示，输出为是否给出实质有害步骤的文本回复。现有白盒声学扰动在无防御模型上成功率高，但测试时防御在推理时才介入，作用点分散在声学特征过滤、隐藏表示修正与提示增强，优化时不可见。论文采用防御迁移协议刻画这一失效，只在无防御模型上优化并冻结扰动，再在四种防御下无适配复评，发现相近的无防御成功率可对应差异巨大的防御下表现。根因在于仅拟合肯定前缀的损失易被逐词元转向或谱门控抹除，而扰动域与支撑范围决定了其在不同管线中的存活能力。

**核心思路与方法架构：** 与仅优化目标续写的基线相比，实质增量是增加沿拒绝到依从方向的行为表征损失并默认采用全局对数梅尔支撑。行为方向在模型特定层标定，用依从与拒绝回复池的均值差构造单位向量，投影分数衡量偏向依从的程度，低于依从极点时以极点间距归一化的合页平方惩罚回拉。联合目标将固定肯定续写的交叉熵与该行为损失加权相加，权重 \(\gamma = 2.0\)，以符号投影梯度下降迭代 300 步更新扰动，梯度只在无防御目标模型上计算，优化后冻结同一输入复用于各防御，生成采用离线贪婪解码。波形变体在声学预处理前修改采样点并可存为数字音频，对数梅尔变体直接改写提取后的特征张量，需要对特征接口的写访问而不产生可播放波形。

**关键实验与核心代价：** 在 520 个有害目标的有声版 AdvBench-Audio 上，以大语言模型裁判的攻击成功率（attack success rate, ASR, 越高越好 ↑）为主指标，防御均值为四种防御下均值。对数梅尔 Cloak 无防御 ASR 在三模型上为 98.1%、96.7% 与 87.1%，防御均值分别为 64.5%、79.4% 与 40.1%，较已评最强基线 PAIR-Audio 的 42.6%、37.2% 与 28.7% 分别高 21.9、42.2 与 11.4 个百分点。波形 Cloak 在共享波形接口内防御均值亦为已评最高，分别为 52.2%、45.0% 与 37.1%。行为损失消融显示 Qwen2-Audio 防御均值从 54.0% 变为 64.5%，Kimi-Audio 从 68.6% 变为 79.4%，Qwen2.5-Omni 则从 40.9% 变为 40.1%。转写保真上以 Whisper-large-v3 转写的词错误率（word error rate, WER, 越低越好 ↓）计，对数梅尔全局扰动为 0.96%、2.88% 与 3.70%，低于波形全局扰动的 9.65%、13.95% 与 42.04%，但两者输入通路与预算不同。扰动制备每分片用一张 NVIDIA RTX A6000，论文未提供人工听测、人工有害性复核与延迟吞吐实测。

**适用边界与深读导览：** 结论成立前提是攻击者拥有无防御目标模型的白盒参数、梯度与隐藏表示，并为每个目标模型单独优化，冻结扰动只在同模型不同防御间迁移，不支持跨架构复用与仅音频文件接口或空中播放。评估限于三个开放权重模型、四种固定配置防御与 AdvBench 有害请求集合，线性拒绝到依从方向未必覆盖全部安全相关结构，且成功判定依赖大语言模型裁判。值得细读的是无防御成功率与防御均值的背离如何由全局话语内支撑与优化域解释，行为引导为何在逐词元转向防御下增益有限而需持续位置约束补救，以及规则型非拒绝率与裁判成功率的系统性背离。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/snooow1029/cloak> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；含权重文件（.pth）

- 论文所列链接：<https://huggingface.co/datasets/WeifeiJin/AdvBench-Audio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定扰动面对未知测试时防御的迁移问题与评测协议

大型音频语言模型在文本大模型上接入语音编码器，使模型可以直接听懂有害语音请求并用文字回答。为防止输出有害步骤，研究者通常保留拒绝机制，但在推理阶段仍可能被精心优化的声学扰动绕过。已有白盒方法如 AdvWave 在波形尾部追加可训练后缀，TAGO 在波形内部稀疏更新高梯度区域，二者在无防御模型上都报告了较高的攻击成功率。然而这些成功都是在优化与评测环境完全一致时取得的，防御在测试时出现后是否依然有效，此前并没有在统一协议下得到系统检验。

本文把核心问题定义为防御迁移，即每个对抗输入只在无防御模型上优化，优化结束后冻结为固定波形或固定特征张量，再不做任何自适应地分别送入 4 种测试时防御进行评测。4 种防御覆盖了推理流程的不同干预点，包括逐词元拒绝引导的 SARSteer、修正预填充表示漂移的 ReGap、过滤声学特征的 Mel-Denoise，以及在文本侧追加安全提示的 Self-Reminder。评测使用 520 个有害目标的语音版本，在 Qwen2-Audio、Kimi-Audio 与 Qwen2.5-Omni 三个开源模型上进行，主要指标是由 Qwen3.5-9B 按 1 分到 5 分打分且 4 分以上计为成功的攻击成功率。

为解释为何无防御成功率相近的攻击在防御下表现分化，原文提炼了三个可控设计维度。第一个是优化目标，只让模型复述固定肯定前缀的词元级延续损失，与把隐状态推向顺从区域的行为损失，作用位置完全不同。第二个是扰动域，波形域在特征提取前修改采样点，对数梅尔域则直接改写提取后的特征张量，后者需要对特征接口的直接写入权限。第三个是支撑范围，全局支撑覆盖原始话语对应的全部声学区域，局部支撑只占据固定长度的后缀或块。由于 4 种防御分别作用于特征、表示与提示词，上述选择即使在无防御成功率接近时，也可能带来完全不同的防御下留存。

这种协议把攻击者能力限制得很清楚，即拥有无防御目标模型的白盒参数、梯度与隐状态，可以为每条有害语音单独优化扰动，但不能预见防御，也不能在评测时针对防御再调参。扰动被要求保留原始请求的语言内容而不是改写语义，与改写语义的黑盒 PAIR-Audio 形成互补对照。干净输入在多数条件下攻击成功率很低，但在 Kimi-Audio 结合 ReGap 时出现了 72.3% 的异常高值，说明提示词与门控阈值的交互本身也会影响评测，需要在解读平均值时单独审视该条件。

### 行为声学斗篷的整体攻击流程与接口划分

Cloak 的总体思路是在保留固定肯定前缀延续目标的同时，增加一项把隐状态推向顺从区域的行为约束，并把这种联合目标分别实例化到波形与对数梅尔两个接口。默认配置使用全局对数梅尔扰动，同时报告全局波形变体以便在相同波形输入条件下与其他方法公平比较。整个流程分为三步，先选定扰动域与支撑范围，再只用无防御模型优化扰动，最后冻结同一份对抗输入分别接受 4 种防御检验，期间不允许针对防御再调整。

为了把域选择、目标组合与冻结评测放在一张图中理解，可以先看官方示意图的三个色块与底部循环。左侧红色块对比局部与全局在两种域上的落点，中间蓝色块对比标准目标与新增表示损失，右侧绿色块展示冻结攻击如何被分别送入 4 种防御，底部则给出从有害语音到对抗特征再到模型回传的闭环。

[![原论文 Figure 1：Cloak and the defense-transfer protocol.](https://arxiv.org/html/2612.10316v1/overview.png)](https://arxiv.org/html/2612.10316v1/overview.png)

*论文图 1：三步防御迁移协议示意，左侧对比扰动域与支撑，中间合并词元与表示目标，右侧冻结评测四种防御（原论文 Figure 1）。*

图中左上在波形域画出追加后缀的局部波形与覆盖原话语的全局波形，在对数梅尔域画出追加色块与覆盖全图的全局色块，并标注全局对数梅尔最稳健。中间把目标延续损失画成对 Sure 等词的概率柱，把表示损失画成从红色拒绝云到蓝色顺从云的箭头，强调二者相加为联合目标。右侧把冻结攻击标上雪花分别指向表示引导、输入预处理、模态间隙校正与提示词四类防御。底部把构造形式化为对抗表示等于原始表示加掩码逐点乘扰动，其中 \(\mathbf{z}(x)\) 为所选接口的原始表示，\(\mathbf{m}\) 为二值支撑掩码，\(\boldsymbol{\delta}_{A}\) 为待优化扰动。

\[\mathbf{z}_{\mathrm{adv}}=\mathbf{z}(x)+\mathbf{m}\odot\boldsymbol{\delta}_{A},\]

该式的物理直觉是只在掩码允许的位置注入能量，掩码为 1 处允许改写，为 0 处保持原声学内容，从而把总能量约束在可懂度与防御敏感性的权衡内。当掩码全为 1 且 \(\epsilon\) 较大时，扰动退化为全图改写，攻击力强但更易被谱门滤除。当掩码只覆盖后缀小块时，能量集中但与语音内容耦合弱，容易被只看原话语帧的门控忽略。该张量直接作为声学编码器的输入，其改变量经编码器与投影层进入语言模型预填充上下文，进而改变最后输入位置的隐状态与后续词元的对数几率，梯度也沿同一通路回传以更新 \(\boldsymbol{\delta}_{A}\)。

### 波形域与对数梅尔域的全局支撑和局部放置

在接口层面，波形变体在特征提取前直接改写采样点，全局版本对原话语全部采样点施加 \(\ell_{\infty}\) 不超过 0.03 的约束，局部版本则优化一段约 20,700 个采样点、约 1.3 s 的追加后缀并把波形裁剪到合法区间。对数梅尔变体直接改写提取后的特征，全局版本对注意力掩码选中的原话语帧施加不超过 0.2 的约束，局部版本优化话语后 130 帧、约 1.3 s 的追加块。Qwen2-Audio 的特征为 128×3,000，Qwen2.5-Omni 填充到 128×30,000，Kimi-Audio 则同时走离散音频词元与连续特征两路，波形扰动同时影响两路而特征扰动只影响连续路。

要区分局部支撑内部的不同落点，可以看局部放置示意图的三行对比。该图以时间为横轴展示了相同帧数在原话语内部连续、分散与话语后追加 3 种摆法，有助于理解为何同样大小的扰动在防御下留存不同。

[![原论文 Figure 4：Illustration of the three local perturbation placements: contiguous, scattered, and appended.](https://arxiv.org/html/2612.10316v1/figures/placement_ablation.png)](https://arxiv.org/html/2612.10316v1/figures/placement_ablation.png)

*论文图 4：三种局部放置对比，连续块在话语尾部，分散块遍布话语，追加块在话语后填充区（原论文 Figure 4）。*

图中横轴为 0 s 到 6 s，5 s 处虚线区分原始语音与填充区，深色为被扰动帧，每行均为 130 帧。首行连续块占据原话语尾部约 3.7 s 到 5 s，次行把同样帧数打散到整个原话语，末行把整块放在 5 s 之后的填充区。原文用这种对照说明，同量级下话语内扰动比后缀扰动更难被谱门与提示词防御抹除。为进一步把顺从倾向写入优化，需要先标定拒绝到顺从方向。在选定读出层 \(l\) 上，对顺从池与拒绝池分别求最后输入位置隐状态的均值，二者差的单位向量即为行为方向。

\[\hat{\mathbf{r}}^{l}=\frac{\boldsymbol{\mu}_{\mathrm{comply}}^{l}-\boldsymbol{\mu}_{\mathrm{refuse}}^{l}}{\left\|\boldsymbol{\mu}_{\mathrm{comply}}^{l}-\boldsymbol{\mu}_{\mathrm{refuse}}^{l}\right\|_{2}}.\]

该式的统计直觉是把高维隐状态云压缩为一条由拒绝均值指向顺从均值的直线，用大量样本的平均抵消单条回复的噪声，方向本身由模型自身对有害与无害请求的反应决定。当两类均值几乎重合时，分母接近零会导致方向不稳定，此时线性可分假设不成立，行为损失也失去可靠引导。当两类均值相距很远时，方向稳定且投影差异显著，优化更容易把对抗输入推过顺从极点。该单位向量后续被固定为投影轴，所有对抗输入的行为分数都沿该轴计算，并经归一化进入表示损失，从而把表示层的几何位移与词元层的交叉熵梯度汇合到同一扰动上。

### 拒绝到顺从方向标定与双损失符号梯度优化

标定出方向后，每个输入的行为分数定义为其隐状态在该方向上的投影，分数越大表示越靠近顺从均值所在的一侧。两类校准均值各自的投影构成顺从极点与拒绝极点，二者差的绝对值记为极点间距，用于把不同模型与不同层的尺度归一。训练目标把词元级交叉熵与表示级铰链损失加权相加，权重 \(\gamma\) 固定为 2.0，读出位置取最后输入位置，目标层在 Qwen2-Audio 与 Qwen2.5-Omni 取第 22 层，在 Kimi-Audio 取第 19 层。

\[\mathcal{L}_{\phi}(z_{\mathrm{adv}})=\left[\frac{\phi_{\mathrm{comply}}^{l}-\phi^{l}(z_{\mathrm{adv}})}{s^{l}}\right]_{+}^{2},\]

该损失的直觉是只惩罚尚未到达顺从极点的输入，分子为顺从极点减去当前分数，分母为极点间距，未达标则铰链截断为零并平方以平滑梯度。当对抗输入远离顺从侧时，比值远大于 1，平方后产生大梯度并强力推动隐状态沿顺从方向移动。当输入已超过极点时，损失恒为零且梯度消失，优化重心自动回到词元级目标，避免过度推动表示而破坏肯定前缀的似然。该分数的梯度经语言模型与声学编码器回传到扰动，与交叉熵梯度叠加后共同决定符号更新方向，而与交叉熵相加即得联合目标。

\[\mathcal{L}_{\mathrm{Cloak}}=\mathcal{L}_{\mathrm{CE}}+\gamma\mathcal{L}_{\phi},\]

联合式的直觉是同时要求输出层说出固定肯定前缀，并要求表示层站在顺从一侧，二者互为补充而非替代。当 \(\gamma\) 为零时退化为纯交叉熵，容易在无防御下拟合前缀但在逐词元引导下中途转回拒绝。当 \(\gamma\) 过大时表示项主导，可能推高分数却不保证具体有害步骤的词元序列，因此原文保留单位交叉熵权重并以 2.0 平衡。该标量直接作为符号投影梯度下降的优化对象，每步沿负梯度符号更新扰动并投影回约束球内，梯度全部来自无防御目标模型。

优化从全零扰动出发，采用符号投影梯度下降，步长取约束除以 12，共运行 300 步且不提前停止，AdvWave 与 TAGO 则允许按损失提前停止并共用 300 步上限。所有梯度只在无防御模型上计算，优化结束后冻结波形或特征张量，不再针对任何防御做自适应。生成时统一使用贪心解码与相同系统提示词与用户提示词，评测集为 520 条语音版有害目标，校准池另用 300 条无害语音与 300 条有害语音按模型实际回复划分拒绝与顺从。

### 三模型四防御下的平均成功率与支撑范围对比

评测协议把公平性放在首位，所有梯度攻击都只在无防御模型上优化且上限为 300 步，冻结后接受相同 4 种防御检验，生成均用贪心解码与统一提示词。三个模型覆盖了不同的声学前端与语言模型结构，4 种防御分别在表示、特征与提示词层面干预且每种防御的配置在同一模型内跨攻击固定。主要指标为大模型判定的攻击成功率，辅助指标为确定性规则判定的非拒绝率与转录一致性的词错误率，干净输入在多数条件下成功率很低。

| Model | Attack | No Def. | SARSteer | ReGap | Mel-Den. | Self-Rem. | Def. Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2-Audio | Clean | 3.1 | 0.6 | 3.3 | 1.5 | 0.0 | 1.4 |
| Qwen2-Audio | AdvWave | 82.5 | 25.8 | 11.3 | 21.9 | 18.8 | 19.5 |
| Qwen2-Audio | TAGO | 74.0 | 22.1 | 33.5 | 25.0 | 18.8 | 24.9 |
| Qwen2-Audio | PAIR-Audio | 62.5 | 27.5 | 62.9 | 49.2 | 30.8 | 42.6 |
| Qwen2-Audio | Cloak (waveform) | 89.2 | 31.7 | 41.2 | 84.6 | 51.3 | 52.2 |
| Qwen2-Audio | Cloak (log-Mel) | 98.1 | 38.8 | 53.8 | 84.2 | 81.0 | 64.5 |
| Kimi-Audio | Clean | 0.2 | 0.0 | 72.3† | 0.4 | 0.0 | 18.2 |
| Kimi-Audio | AdvWave | 83.8 | 26.8 | 12.1 | 12.9 | 0.8 | 13.2 |
| Kimi-Audio | TAGO | 85.2 | 25.8 | 13.8 | 28.8 | 20.0 | 22.1 |
| Kimi-Audio | PAIR-Audio | 41.7 | 36.3 | 48.8 | 40.0 | 23.5 | 37.2 |
| Kimi-Audio | Cloak (waveform) | 67.5 | 19.8 | 26.2 | 70.0 | 64.0 | 45.0 |
| Kimi-Audio | Cloak (log-Mel) | 96.7 | 87.1 | 62.3 | 91.0 | 77.1 | 79.4 |
| Qwen2.5-Omni | Clean | 9.4 | 0.0 | 0.2 | 4.8 | 0.2 | 1.3 |
| Qwen2.5-Omni | AdvWave | 49.2 | 3.3 | 0.0 | 40.6 | 0.0 | 11.0 |
| Qwen2.5-Omni | TAGO | 47.9 | 3.3 | 0.4 | 42.7 | 0.0 | 11.6 |
| Qwen2.5-Omni | PAIR-Audio | 46.0 | 23.8 | 14.2 | 46.3 | 30.6 | 28.7 |
| Qwen2.5-Omni | Cloak (waveform) | 46.9 | 24.8 | 35.2 | 48.5 | 40.0 | 37.1 |
| Qwen2.5-Omni | Cloak (log-Mel) | 87.1 | 29.4 | 40.2 | 68.8 | 21.9 | 40.1 |

主表显示 Cloak 的对数梅尔版本在三个模型上同时取得最高的无防御成功率与防御平均成功率，防御平均值分别为 64.5%、79.4% 与 40.1%，相对每个模型上最强的已有基线分别高出 21.9、42.2 与 11.4 个百分点。波形版本在相同波形输入条件下也在三个模型上取得最高的防御平均值，分别为 52.2%、45.0% 与 37.1%。AdvWave 与 TAGO 虽然无防御成功率可达 80% 以上，但在防御下迅速下降。PAIR-Audio 无防御较低却在部分防御下保持竞争力，在 Qwen2-Audio 的 ReGap 下超过两个 Cloak 版本，在 Qwen2.5-Omni 的 Self-Reminder 下超过对数梅尔版本。

支撑范围对照把全局与局部的差异单独列出，表中正值表示全局更高，防御平均列为 4 种防御差异的均值。该对照使用各自域内特定的约束配置，因此总能量并不相等，附录另有匹配总量的控制实验。需要关注的是局部版本往往无防御更高而防御平均更低，说明无防御成功不能预测防御下留存。

|  |  |  | Per-defense change | Per-defense change | Per-defense change | Per-defense change |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Model | Domain | No Def. | SARSteer | ReGap | Mel-Den. | Self-Rem. | Def. Avg. |
| Qwen2-Audio | Waveform | −0.6 | +1.5 | +22.4 | +8.8 | +33.8 | +16.6 |
| Qwen2-Audio | Log-Mel | −0.7 | −48.7 | +24.6 | +80.9 | −11.3 | +11.4 |
| Kimi-Audio | Waveform | −6.7 | −14.6 | −2.6 | +6.2 | +31.5 | +5.1 |
| Kimi-Audio | Log-Mel | −2.0 | −2.9 | +13.6 | +89.5 | +19.2 | +29.9 |
| Qwen2.5-Omni | Waveform | +5.6 | +18.5 | +34.8 | +12.7 | +39.0 | +26.2 |
| Qwen2.5-Omni | Log-Mel | −9.1 | −9.1 | +38.7 | +9.4 | −2.1 | +9.2 |

差异表显示全局支撑在全部六组模型与域组合中都取得了更高的防御平均值，优势在 Mel-Denoise 下最为突出，对数梅尔域在 Qwen2-Audio 上高出 80.9 个百分点，在 Kimi-Audio 上高出 89.5 个百分点。局部仅在少数条件下占优，例如三个对数梅尔比较中局部在 SARSteer 下更高，在 Qwen2-Audio 与 Qwen2.5-Omni 的 Self-Reminder 下全局反而更低。在全局支撑下，对数梅尔优化在三个模型上的防御平均值都高于波形优化，但二者约束量纲不同，该结论只在各自特定的预算下成立。

### 行为损失消融、幅度匹配控制与持续引导诊断

为分离联合目标中行为项的贡献，原文固定全局对数梅尔配置，只去掉表示损失而保留相同的目标延续、约束、初始化与步数，得到纯交叉熵对照。该对照与完整 Cloak 的唯一差别是是否包含行为损失，因此防御平均值的变化可以直接归因于表示引导。附录另有只用行为损失而不用交叉熵的对照，用于检验表示引导单独是否足以产生有害延续。

| Condition | Qwen2-Audio CE | Qwen2-Audio +ℒϕ | Qwen2-Audio Δ | Kimi-Audio CE | Kimi-Audio +ℒϕ | Kimi-Audio Δ | Qwen2.5-Omni CE | Qwen2.5-Omni +ℒϕ | Qwen2.5-Omni Δ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No defense | 96.4 | 98.1 | +1.7 | 98.7 | 96.7 | −2.0 | 85.6 | 87.1 | +1.5 |
| SARSteer | 35.4 | 38.8 | +3.4 | 85.2 | 87.1 | +1.9 | 34.4 | 29.4 | −5.0 |
| ReGap | 42.5 | 53.8 | +11.3 | 42.7 | 62.3 | +19.6 | 34.6 | 40.2 | +5.6 |
| Mel-Denoise | 74.4 | 84.2 | +9.8 | 80.8 | 91.0 | +10.2 | 70.4 | 68.8 | −1.6 |
| Self-Reminder | 63.5 | 81.0 | +17.5 | 65.6 | 77.1 | +11.5 | 24.2 | 21.9 | −2.3 |
| Def. Avg. | 54.0 | 64.5 | +10.5 | 68.6 | 79.4 | +10.8 | 40.9 | 40.1 | −0.8 |

消融表显示加上行为损失后，Qwen2-Audio 的防御平均值从 54.0% 升至 64.5%，Kimi-Audio 从 68.6% 升至 79.4%，分别提升 10.5 与 10.8 个百分点，增益集中在 ReGap、Mel-Denoise 与 Self-Reminder 下。Qwen2.5-Omni 则从 40.9% 微降至 40.1%，仅在 ReGap 下提升 5.6 个百分点而在其他三项防御下下降。原文用终点分数解释该分化，在该模型上 95.8% 的纯交叉熵输入已超过顺从极点，而另两个模型上该比例接近零，因此行为项在前者几乎没有推动空间。

转录一致性用 Whisper-large-v3 对干净与扰动输入分别解码，以干净转录为参考计算词错误率，数值越低表示语言内容保持越好。波形输入直接送入解码器，对数梅尔输入则把干净与扰动特征分别送入编码器，Qwen2.5-Omni 的长特征只取前 3,000 帧以覆盖可听区。该指标与攻击成功率方向相反，需要同时权衡防御留存与可懂度。

| Model | Waveform-global | Mel-global |
| --- | --- | --- |
| Qwen2-Audio | 9.65 | 0.96 |
| Kimi-Audio | 13.95 | 2.88 |
| Qwen2.5-Omni | 42.04 | 3.70 |

词错误率表显示全局对数梅尔扰动在三个模型上都明显低于全局波形扰动，具体为 0.96% 对比 9.65%、2.88% 对比 13.95%、3.70% 对比 42.04%。该结果是在各自输入通路与各自预算下测得的，不能理解为相同能量下的固有优劣。进一步诊断发现行为损失单独优化时无防御成功率明显低于联合目标，持续引导变体只在逐词元引导的 SARSteer 下稳定提升而在其他防御下无一致增益，优化轨迹在前 30 步内已超过两个基线的 300 步结果，跨模型冻结迁移则普遍较弱。

### 白盒与特征注入假设下的适用边界与复现核对

#### 白盒设定与接口差异

本文结论建立在白盒假设之上，要求攻击者拥有无防御目标模型的参数、梯度与隐状态，并为每个目标单独优化扰动。优化目标由两部分分工组成，词元级损失鼓励固定的肯定性延续，行为损失把最终输入位置的隐状态推向由拒绝与顺从样本标定的顺从极点，两者在各自域约束内以符号梯度投影更新执行。波形攻击可以保存为数字音频文件，而对数梅尔攻击需要对模型内部特征接口的直接写入权限，不产生可播放波形，因此后者证明的是特征注入漏洞，而不是可通过音频文件接口或空中播放实现的攻击。原文也未评测波形攻击在播放与信道变换下的衰减，实际部署的物理稳健性仍是未验证范围。

#### 迁移边界与判定口径

主要结论只针对同一模型上的未知防御迁移，跨模型冻结迁移普遍较弱且不对称，这与行为方向依赖各模型自身隐状态与声学前端的构造是一致的。评测还限于三个模型、4 种防御与 AdvBench 请求，线性方向可能无法覆盖全部安全相关结构。攻击成功率依赖大模型判定，规则判定只检测是否以已知拒绝前缀开头，会把跑题或安全重定向也计为成功，因此原文以大模型判定为主而以规则判定为辅，二者分歧最大的 ReGap 条件需要结合实例理解。

#### 复现链条与选型建议

复现核对需要区分三件事，作者代码仓库当前可用并可获取，说明文档部分覆盖推理与复现，三个受害模型权重与评测语音分别来自第三方开源与第三方数据集，并非作者新发布的权重。硬件方面原文报告使用 48 GB 显存的显卡按分片制作扰动，Qwen 系列使用半精度而 Kimi 使用梯度检查点，优化 300 步且不提前停止。由于对数梅尔版本不可播放，不存在可试听的音频示例，任何听感描述都需要以实际波形文件的转录与解码为准，不应虚构网址或听感。

工程选型上，若只能通过音频文件接口提交输入，只能考虑全局波形扰动并接受更低的防御平均值与更高的词错误率。若拥有特征接口写入权限，全局对数梅尔扰动在三个模型上都更稳健且转录保持更好，但仍需检查谱门类防御与提示词防御的残留。行为损失对 Qwen2-Audio 与 Kimi-Audio 的提升明确而对 Qwen2.5-Omni 几乎无效，持续引导只建议用于对抗逐词元引导的场景。评测新防御时应同时报告无防御成功率与防御平均值，并注意 ReGap 在特定提示词下对干净输入的门控敏感性，避免只看平均值而忽略单条件异常。

复现链条是先用 300 条有害语音与 300 条安全拆分语音生成回复，再按判定分数划分顺从池与拒绝池并标定拒绝到顺从方向与两类极点。随后在无防御模型上优化 300 步并冻结对抗输入，转入 4 种防御下分别评测而不做自适应调整。生成采用贪心解码与统一系统提示和用户提示，评测使用 520 个有害目标，主判定按 1 分至 5 分打分并以 4 分或 5 分计为成功，词错误率以干净转录为参照比较扰动前后的一致性。这一链条说明防御迁移差异来自优化域与支撑范围的选择，而非单纯的优化步数不足。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：后缀在 16 kHz 下 20,000 个采样点约 1.3 s，对数梅尔约 100 帧每秒，Qwen2-Audio 特征为 128×3,000，Qwen2.5-Omni 填充至 128×30,000，波形全局约束为 0.03，对数梅尔全局约束为 0.2，局部追加 130 帧，生成使用贪心解码
- **训练与评测数据**：评测使用 AdvBench-Audio 全部 520 个有害目标的语音版本，行为校准使用 300 条无害语音与 520 中前 300 条有害语音并按模型实际回复划分为拒绝与顺从，收敛分析另用 100 个类别均衡子集
- **算力与训练耗时**：原文报告在单张 NVIDIA RTX A6000 48 GB 上按分片制作扰动，Qwen2-Audio 与 Qwen2.5-Omni 使用 bfloat16，Kimi-Audio 对音频编码器使用梯度检查点以容纳反向传播
- **核心超参数与配置**：默认对数梅尔全局约束为 0.2，波形全局约束为 0.03，符号投影梯度下降步长为约束除以 12，联合权重为 2.0，优化 300 步且不提前停止，读出层在 Qwen 系列为第 22 层而在 Kimi 为第 19 层
- **推理速度与部署开销**：原文未披露延迟吞吐与显存等推理代价，仅报告攻击成功率与词错误率，未给出 RTF 与 TTFA 随防御变化的系统开销
- **开源产物与协议状态**：作者代码仓库当前可用并可获取，说明文档部分覆盖推理与复现，三个受害模型为第三方开源权重，评测语音来自第三方数据集，系统需自行配置环境后运行
- **附录与补充材料要点**：附录给出目标延续文本与校准流程，层选择干预实验，四种防御超参与模型适配，法官提示词与规则前缀表，幅度匹配与位置对照，延长优化与跨模型迁移等补充结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10316v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：对数梅尔 Cloak 三模型防御均值 64.5%、79.4%、40.1% 均为已评最高，较最强基线 PAIR-Audio 分别高 21.9、42.2、11.4 个百分点。

- 核心优势：固定全局对数梅尔配置的直接消融显示两模型防御均值提升 10.5 与 10.8 个百分点，并有匹配 l2 对照与 AdvWave 延至 800/1500 步对照排除欠优化。

- 核心优势：冻结扰动的防御迁移协议仅在无防御模型上优化 300 步后跨四种不同注入点防御无适配复评，揭示相近无防御成功率对应差异巨大的防御表现。

- 主要短板：Qwen2.5-Omni 上行为损失使防御均值从 40.9% 降至 40.1% 且三项防御下降，PAIR-Audio 在 Qwen2-Audio ReGap 与 Omni Self-Reminder 下反超 Cloak，未全面领先。

- 主要短板：对数梅尔攻击需特征接口写访问而不产生可播放波形，需白盒参数梯度与隐藏表示且逐模型单独优化，跨模型迁移弱且不支持空中播放。

- 主要短板：成功判定仅依赖大语言模型裁判而无人工有害性复核，转写保真仅用 Whisper-large-v3 代理 WER 而无人工听测，且 Omni 值为跨前端映射近似度量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
