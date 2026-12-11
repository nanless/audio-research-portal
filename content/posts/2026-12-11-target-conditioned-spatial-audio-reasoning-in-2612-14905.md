---
title: "Target-Conditioned Spatial Audio Reasoning in Multi-Event Scenes"
date: 2026-12-11
draft: false
tags: [音频问答, 声源定位, 多模态学习, 参数高效微调, 基准测试]
categories: [论文速递]
description: "针对多干扰双耳混合中按事件查询的空间问答，论文构建覆盖静态动态与缺席查询的 TC-SpARQ 基准并提出以事件条件空间编码器增强语言模型的 SMOSS-Audio，在十二类任务与三干扰泛化上取得受试模型中最高的宏观准确率，代价是依赖显式空间通路与合成双耳训练数据。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14905"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多事件场景下的目标条件空间音频推理：TC-SpARQ 基准与 SMOSS-Audio 解读"
paper_digest_original_title: "Target-Conditioned Spatial Audio Reasoning in Multi-Event Scenes"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14905v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14905v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14905v1.pdf"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多干扰双耳混合中按事件查询的空间问答，论文构建覆盖静态动态与缺席查询的 TC-SpARQ 基准并提出以事件条件空间编码器增强语言模型的 SMOSS-Audio，在十二类任务与三干扰泛化上取得受试模型中最高的宏观准确率，代价是依赖显式空间通路与合成双耳训练数据。"
paper_digest_reader_sections: [{"heading":"多干扰下指定事件空间问答为何需要目标条件建模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TC-SpARQ 三阶段构造与 SMOSS-Audio 双通路总体结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"事件条件空间编码器与证据感知调制的帧级预测","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多视角缺席训练与问答微调的冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"编码器定位精度与十二类问答主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"捷径对照与存在缺席分离的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Yongqiang Chen"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Peiwei Chang"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Yuelan Cheng"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Yaru Chen"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Liting Gao"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Junqi Zhao"},{"affiliations":["Guangxi University, Nanning, China"],"name":"Wei Xie"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Xiatian Zhu"},{"affiliations":["University of Surrey, Guildford, United Kingdom"],"name":"Wenwu Wang"}]
paper_digest_abstract_sha256: "09aec5563eb6e4899830b1fd61f3442d04b56f57698a10c81f24578724c68e65"
paper_digest_sidecars: {"citation.bib":{"sha256":"09eda382a7e196d138ad6f8387c9248d2fdbbc4804eaf38a2fac585ed8b35446","url":"/audio-research-portal/client/papers/2026-12-11/2612-14905/citation.bib"},"citation.json":{"sha256":"8caccaafbb8084b0e4d8fb0fd955ee565b2b5c181b02421401ec24abf6316c99","url":"/audio-research-portal/client/papers/2026-12-11/2612-14905/citation.json"},"citation.ris":{"sha256":"632648c7218366a56b204af8ff31d43aa8f63b2c9b3a7c7a00efe236ed4677ba","url":"/audio-research-portal/client/papers/2026-12-11/2612-14905/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"89aacf9da3aaa41ec5659d96688af84184338d0f3f5ef8d0ff5a7af34a1d7506","url":"/audio-research-portal/client/papers/2026-12-11/2612-14905/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4fe6f853b75c68a84050aa1a4381a40e4c03a773e2d0d04f7aa5c718e92ea6bb"
paper_digest_api_reader_plan_sha256: "41ceeceef7c877f864b819014eaf4451fc93e51d8ec06b82387d886e0b76a831"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "de9564ac2faa54b7c44976004acbbc5f53d1513db935bf414535d66747201860"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "21d004daeb349529c573e6007036c170b5a75e27dc0179c76188eeb900fb48e5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "58f347f2d647adb5a88d61106fd7bd4feb805d0f3af5a99fcfcb3aa4025cb8a3"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e8f70466a9252c3aa0479f53819bc12e14e3449436259e0c8c6c6a14472fc5de"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多事件场景下的目标条件空间音频推理：TC-SpARQ 基准与 SMOSS-Audio 解读

> 英文题目：*[Target-Conditioned Spatial Audio Reasoning in Multi-Event Scenes](https://arxiv.org/abs/2612.14905v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yongqiang Chen：University of Surrey, Guildford, United Kingdom
- Peiwei Chang：University of Surrey, Guildford, United Kingdom
- Yuelan Cheng：University of Surrey, Guildford, United Kingdom
- Yaru Chen：University of Surrey, Guildford, United Kingdom
- Liting Gao：University of Surrey, Guildford, United Kingdom
- Junqi Zhao：University of Surrey, Guildford, United Kingdom
- Wei Xie：Guangxi University, Nanning, China
- Xiatian Zhu：University of Surrey, Guildford, United Kingdom
- Wenwu Wang：University of Surrey, Guildford, United Kingdom

## 📌 核心摘要

**问题与瓶颈：** 目标条件空间音频推理要求模型在含可变干扰的多事件双耳混合中，仅依据文本指定的目标事件回答其空间状态，输入为 10 秒双耳波形、空间问题与只指明身份的目标短语，输出为含缺席选项的多选答案。现有大音频语言模型多用单声道编码或全局语义表示，丢失耳间时间差与耳间强度差等双耳线索，难以在 0 至 3 个干扰源下将查询绑定到对应声源并抑制竞争源。固定源数假设与场景级整体理解进一步限制了可变干扰下的目标条件推理，而缺席查询要求模型在无支持证据时明确拒绝而非猜测位置。

**核心思路与方法架构：** 与最接近的问答微调基线相比，本文保留 MOSS-Audio 原有音频语言通路，新增一条事件条件空间流并以空间词元注入解码器。10 秒 32 kHz 双耳片段经空间前端转为五通道时频表示，包含左右对数梅尔谱、强度差与相位差余弦正弦。表示经四阶段二维残差网络提取谱时与空间特征，其中第 1 至 2 阶段保持查询无关，第 3 至 4 阶段由证据感知特征调制模块按查询特征、混合声学摘要及其逐元交互生成通道缩放与偏置。调制特征经频率池化与 4 层 Conformer 建模为帧级记忆，再与冻结文本编码器提供的目标嵌入拼接融合，输出每帧活动、方位角 360 类、高程 180 类与距离 21 类的对数几率。空间适配器以可学习查询聚合该序列并替换解码器中的 `<EVENT_SPATIAL>` 占位，训练时冻结空间编码器，仅更新适配器与解码器自注意力问询与值投影上的低秩适配参数。

**关键实验与核心代价：** 在 TC-SpARQ 的 Test 上，SMOSS-Audio 在 8-way 方向为 77.15%，高于 BAT 加微调的 51.63%，在高程为 76.82%，高于 54.95%，在深度运动为 81.97%，高于 46.94%，原文报告三项分别领先 25.52、21.87 和 35.03 个百分点。同一 Test 总分上 SMOSS-Audio 真实输入为 77.18%，高于 MOSS-Audio 加微调真实输入的 44.67%，而 SMOSS-Audio 置零音频后降为 37.32%，置零空间表示后为 46.77%，表明增益依赖音频空间证据。保持的三干扰 Test-3Intf 上 SMOSS-Audio 静态为 64.70%，动态为 62.77%，现存目标准确率为 57.56%，缺席准确率为 83.12%。空间编码器端目标方位 10 度容差准确率为 65.24%，缺席误报率为 24.84%，查询源绑定指标为 42.89%，均优于所评适配基线。代价方面空间编码器含 10.55M 个可训练参数，问答阶段可训练量为 7.61M 个，含 5.90M 个低秩适配参数与 1.71M 个空间适配器参数，在单块 NVIDIA A100-SXM4-80GB GPU 上训练 43,289 个优化步。评测仅用多选准确率与贪婪解码解析，未开展人工主观听测。

**适用边界与深读导览：** 结论成立前提是同一房间、同一听者位置与同一头相关传输函数条件下的合成渲染，房间为鞋盒模型，方位角覆盖 [-180°，180°)，高程覆盖 [-45°，45°]，距离为 0.5 m 至 10.0 m，动态标注为 10 FPS，每段 100 帧。源事件来自 AudioSet Strong 切分，双耳脉冲响应由 Pyroomacoustics 生成，未覆盖真实录音、跨房间与未见采集设备的失效情形，且头相关传输函数主体跨划分共享，模板经 GPT5.4-mini 改写，评测为单一种子而无延迟或吞吐实测。值得深读的线索是证据感知调制中声学证据与交互项的真实增量、缺席视角训练对误报与现存帧定位的权衡，以及置零与选项置换控制如何分离空间证据与语言先验。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/jackykj/TC-SpARQ> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多干扰下指定事件空间问答为何需要目标条件建模

面向语义理解的大型音频语言模型在识别事件类别与描述片段内容上进展迅速，但空间推理依赖双耳时间差与强度差等细微线索。多数系统采用单声道编码器或全局声学表征，难以保留耳间相位与强度差异，方向估计与运动理解因此受限。已有空间编码器多面向整场景或固定数量声源，遇到位置与轨迹各异的多事件混合时容易混淆目标与干扰。

实际声场景中干扰事件数量可变且随时间变化，全场景分解十分困难。本文任务因此限定为目标条件推理，给定双耳混合、空间问题与目标事件短语，模型只需回答被查询事件的方位、距离、高度或运动。难点在于将文本查询绑定到对应声源，在压制竞争事件的同时抽取目标空间证据，并在目标缺席时明确拒绝而非猜测位置。

为一次看清输入与输出的对应关系，下图展示了一个四源环绕示例，左侧列出双耳波形、选择题与目标短语，右侧给出推理目标与空间布局示意，可对照理解干扰如何包围目标。

[![原论文 Figure 1：Task formulation of target-conditioned spatial audio reasoning in multi-event scenes.](https://arxiv.org/html/2612.14905v1/taskFormulation.png)](https://arxiv.org/html/2612.14905v1/taskFormulation.png)

*论文图 1：目标条件空间推理任务示意：双耳混合、问题与目标短语共同决定答案（原论文 Figure 1）。*

示例中听者居中，语音为目标位于左侧，犬吠、音乐与汽车为 3 路干扰分布在前后右。模型输入为双耳波形 \(\mathbf{x} \in \mathbb{R}^{2 \times N}\) 、问题 \(q\) 与目标条件 \(c\) ，其中 \(N\) 为每通道采样点数， \(c\) 仅指明事件身份而不提示是否存在或位于何处，输出为选择题答案 \(y \in \mathcal{Y}\) 。

\[f:(\mathbf{x},q,c)\mapsto y.\]

该映射把声学证据与推理目标解耦， \(q\) 决定求解方位还是运动， \(c\) 决定聆听哪一路声源。若混合中不存在目标，正确行为是选择不存在选项。若去掉 \(c\) 而对整场景推理，模型会把最显著干扰的位置当作答案。这一定义驱动后续编码器必须输出与查询绑定的帧级活动与位置，而非场景级平均方向。

### TC-SpARQ 三阶段构造与 SMOSS-Audio 双通路总体结构

TC-SpARQ 与 SMOSS-Audio 分别回答数据与模型两部分。基准以 10 秒双耳混合为单位，每例包含显式提及目标事件的自然语言问题，答案仅取决于目标的静态状态或动态轨迹，其余事件均为干扰。模型保留原始音频语言通路，另增一条事件条件空间通路，向解码器注入目标相关的空间证据。

下图为 SMOSS-Audio 总体结构，左侧为平均双耳后的音频通路，中间为空间编码器细节，右侧为空间适配器，上方为解码器序列，可先把握左右两路如何汇合。

[![原论文 Figure 2：Model architecture of SMOSS-Audio.](https://arxiv.org/html/2612.14905v1/system_film.png)](https://arxiv.org/html/2612.14905v1/system_film.png)

*论文图 2：SMOSS-Audio 总体结构：语义通路与事件条件空间通路并行汇入解码器（原论文 Figure 2）。*

左侧音频编码器与适配器处理平均后的单声道波形，保留语义内容。中间前端接收原始左右声道，经四阶段二维残差网络、证据感知调制、下采样与 Conformer 建模目标感知序列，经融合得到逐帧表征。右侧空间适配器以可学习查询聚合该序列并投影为空间嵌入，与文本、音频嵌入及时间标记一同送入解码器。

基准划分与干扰设置是理解泛化结论的前提，下表列出场景数、问答数与缺席比例。

| Split | #Scenes | #QA | #Absent | Absent (%) | Interferers |
| --- | --- | --- | --- | --- | --- |
| Train | 37,609 | 57,718 | 14,549 | 25.21 | 0, 1, 2 |
| Dev | 3,583 | 4,792 | 1,209 | 25.23 | 0, 1, 2 |
| Test | 3,504 | 4,687 | 1,183 | 25.24 | 0, 1, 2 |
| Test-3Intf | 1,165 | 1,556 | 391 | 25.13 | 3 |

训练、验证与测试均覆盖零、一与两干扰，缺席查询约占 1/4 并复用同场景但替换为不存在类别。额外保留的三干扰分组仅用于测试，包含 1,165 个场景与 1,556 条问答，用于检验超出训练干扰范围后的稳定性。

### 事件条件空间编码器与证据感知调制的帧级预测

空间编码器把双耳波形与目标短语映射为帧级活动与位置分布。前端将波形转为五通道时频表征，包含左右对数梅尔谱、耳间强度差以及耳间相位差的余弦与正弦，前两者保留事件内容，后三者暴露定位所需的强度与相位线索。输出为目标活动对数几率与方位、高度、距离三组离散分布，帧数记为 \(T\) ，方位 360 类，高度 180 类，距离 21 类。

\[(\hat{\mathbf{a}},\hat{\mathbf{z}}^{\theta},\hat{\mathbf{z}}^{\phi},\hat{\mathbf{z}}^{d})=f_{\theta}(\mathbf{x},c).\]

该输出要求同一混合在不同查询下给出不同轨迹，活动分支判断目标是否出现，位置分支仅在活动帧上有效。若查询事件缺席，活动应全零且位置被忽略。下游逐帧头分别预测活动、方位、高度与距离，活动门控决定端到端定位是否计分，从而把问答绑定到可靠的帧级证据。

#### 证据感知调制与帧级融合

高层调制只加在第三与第四残差阶段，前两阶段保持与查询无关以保留通用低层双耳特征。目标描述经冻结文本编码器得到嵌入并投影为查询特征 \(\mathbf{c}_{l}\) ，当前阶段输出经时频平均得到音频证据特征 \(\mathbf{a}_{l}\) ，两者加和再加逐元交互后经多层感知机生成通道缩放与偏置。

\[[\boldsymbol{\gamma}_{l};\boldsymbol{\beta}_{l}]=g_{l}\!\left(\mathbf{c}_{l}+\mathbf{a}_{l}+\mathbf{c}_{l}\odot\mathbf{a}_{l}\right),\qquad l\in\{3,4\},\]

加和提供查询与场景各自信息，逐元乘积刻画两者相容性，使同一查询在不同混合中诱导不同变换。若混合中无目标证据，交互项趋弱，调制偏向抑制。若去掉查询，模型只能增强显著声源，绑定能力下降。若去掉音频证据，调制退化为与场景无关的查询偏置。缩放与偏置按通道作用于特征图，形式为恒等附近的仿射变换。

\[\widetilde{\mathbf{X}}^{(l)}=(1+\boldsymbol{\gamma}_{l})\odot\mathbf{X}^{(l)}+\boldsymbol{\beta}_{l}.\]

式中 \(1 + \boldsymbol{\gamma}_{l}\) 使零初始化时接近恒等映射，极端大缩放会放大噪声通道，极端偏置会淹没耳间差异，因此训练需保持小幅调节。调制后特征经频率池化与时间对齐送入四层 Conformer 得到记忆 \(\mathbf{M}\) ，文本条件广播为 \(\mathbf{C}\) ，逐帧拼接融合为 \(\mathbf{H}\) 。原文消融表未制表展示，报告去掉查询后方位精度从 65.24% 降至 56.45% ，绑定指标从 42.89% 降至 26.15% ，去掉缺席视角后误报率从 24.84% 升至 70.81% 。

### 多视角缺席训练与问答微调的冻结边界

编码器先在目标条件定位与跟踪数据上预训练，静态与动态各含 38,448 个训练例、4,304 个验证例与 6,601 个测试例，提供帧级活动、方位、高度与距离监督。数据由同划分的事件源与房间脉冲组合渲染，房间尺寸、吸声与混响、104 个头相关传输路径与 0.18 m 耳间距均在同一场景内共享，不允许跨场景拼接。

每个混合构造多视角查询，若含 \(K\) 个事件则生成 \(K + 1\) 个视角， \(K\) 个存在视角取各自事件标签，一个缺席视角取不在混合中的类别且活动目标全零、位置损失被忽略。活动用二元交叉熵作用于全部帧，位置用分类交叉熵仅作用于目标活动帧，四项权重均为 1.0 ，正类权重为 2.0 ，方位标签用圆周平滑。该设计迫使同一音频在不同查询下切换输出，并学会拒绝无支持查询。

问答阶段编码器保持冻结，只更新事件空间适配器与语言模型自注意力查询与值投影上的低秩适配参数。基座为 MOSS-Audio-4B-Instruct ，训练 3 轮批量为 4 ，共 43,289 步，学习率为 1×10−4 线性调度并预热 1,000 步，可训练量为 7.61M ，其中低秩部分 5.90M ，适配器 1.71M 。自回归损失仅作用于正确答案词元，空间序列经注意力聚合为空间词元并替换解码器中的专用占位符。

比较协议强调公平，三个定位基线均经任务适配并使用相同划分与零一两干扰混合评测，通用语言模型将左右声道平均为单声道输入。规则基线复用冻结的本编码器并按静态聚合与动态首末帧映射为答案，解码参数在验证集上选择。问答准确率按每类包含存在与缺席例计算，总体为任务准确率的无加权平均，所有实验使用同一固定随机种子。

### 编码器定位精度与十二类问答主结果

评测区分检测、端到端定位与绑定三组方向，活动召回越高越好，缺席误报率越低越好，方位 10 度、高度 5 度、距离 1 m 容差内且活动正确才计分。问答覆盖左右、前后、四向、八向、距离、高度、运动检测、水平运动、深度运动、高度运动、起点与终点共 12 类，总体为无加权平均，缺席查询约占 25.21% 至 25.24% 。

#### 编码器检测与绑定的权衡

下表对比任务适配后的三基线与本编码器，行列遵循原表，可先看误报率与绑定列的差异。

| Model | Det. ActR ↑ | Det. AbsFPR ↓ | E2E (Act.) Az10 ↑ | E2E (Act.) El5 ↑ | E2E (Act.) D1 ↑ | Bind. PS10 ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Spatial-AST | 88.87 | 51.58 | 46.83 | 44.48 | 66.77 | 7.26 |
| SELDnet | 89.63 | 53.84 | 26.94 | 40.35 | 57.70 | 2.91 |
| TQ-SEL | 91.17 | 64.44 | 53.10 | 45.25 | 63.68 | 12.02 |
| Ours | 83.99 | 24.84 | 65.24 | 51.59 | 65.46 | 42.89 |

本编码器活动召回为 83.99% ，低于三基线的 88.87% 至 91.17% ，但缺席误报率仅为 24.84% ，远低于基线的 51.58% 至 64.44% 。其方位精度 65.24% 与高度精度 51.59% 为同组最高，距离 65.46% 略低于空间音频基线的 66.77% ，绑定指标 42.89% 远高于基线的 2.91% 至 12.02% 。高召回伴随高误报说明仅看召回会误判可靠性，关键是存在帧定位与缺席拒绝的平衡。

#### 十二类问答的全面比较

下表为主问答结果，包含随机猜测、通用模型、微调与空间推理模型及规则基线，数值均为百分比。

| Model | Test Static QA LR | Test Static QA FB | Test Static QA Dir4 | Test Static QA Dir8 | Test Static QA Dist. | Test Static QA Elev. | Test Dynamic QA Mot. | Test Dynamic QA H-Mot. | Test Dynamic QA D-Mot. | Test Dynamic QA E-Mot. | Test Dynamic QA Onset | Test Dynamic QA Offset | Test-3Intf Static | Test-3Intf Dynamic |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Random Guess | 33.33 | 33.33 | 20.00 | 11.11 | 25.00 | 25.00 | 33.33 | 25.00 | 25.00 | 25.00 | 20.00 | 20.00 | 24.63 | 24.72 |
| MOSS-Audio | 35.19 | 32.52 | 19.47 | 8.31 | 29.50 | 23.18 | 34.52 | 22.00 | 24.49 | 24.25 | 18.93 | 19.20 | 21.40 | 24.60 |
| Qwen2-Audio | 34.30 | 38.08 | 21.87 | 10.68 | 29.75 | 27.08 | 34.30 | 26.00 | 22.45 | 26.50 | 17.07 | 18.93 | 25.06 | 23.19 |
| MiDashengLM | 34.74 | 35.63 | 21.87 | 12.46 | 26.50 | 23.70 | 35.41 | 22.25 | 23.13 | 24.00 | 21.33 | 20.00 | 25.04 | 25.15 |
| MOSS-Audio + LoRA | 60.80 | 56.57 | 37.60 | 24.93 | 46.25 | 45.57 | 59.24 | 43.50 | 44.56 | 45.50 | 37.60 | 33.87 | 42.96 | 42.52 |
| BAT + tuning | 75.95 | 59.24 | 62.93 | 51.63 | 62.75 | 54.95 | 73.05 | 55.00 | 46.94 | 55.50 | 70.13 | 70.67 | 52.00 | 55.29 |
| Encoder + Rules | 81.51 | 74.83 | 73.87 | 71.22 | 57.00 | 61.98 | 66.59 | 75.75 | 70.41 | 62.50 | 77.33 | 74.67 | 51.12 | 54.78 |
| SMOSS-Audio | 89.98 | 78.84 | 77.33 | 77.15 | 73.00 | 76.82 | 83.96 | 64.25 | 81.97 | 61.75 | 80.80 | 80.27 | 64.70 | 62.77 |

零样本通用模型接近随机猜测，八向任务甚至低于随机，如 MOSS-Audio 八向仅 8.31% 。问答微调将 MOSS-Audio 提升至 40% 附近，但细粒度方向仍弱。任务微调的 BAT 明显更强，SMOSS-Audio 进一步在八向、高度与深度运动上分别领先 25.52 个、21.87 个与 35.03 个百分点。三干扰下静态 64.70% 与动态 62.77% 保持领先，较规则基线在测试与三干扰上分别高 6.54 个与 10.79 个百分点，但水平与高度运动两类仍弱于规则映射，说明解码器整合并非在所有动态子类占优。

### 捷径对照与存在缺席分离的诊断

为区分真正使用音频空间证据与记忆问答格式，对照将音频置零、空间表征置零并重排选项，选项重排修正标签以检验位置捷径。下表给出三模型在测试与三干扰上的宏观准确率，零空间对无空间通路的微调模型记为缺失。

| Model | Split | Real | Zero audio | Zero spatial | Choice perm. |
| --- | --- | --- | --- | --- | --- |
| MOSS-Audio + LoRA | Test | 44.67 | 39.48 | – | 44.95 |
| MOSS-Audio + LoRA | Test-3Intf | 42.74 | 39.53 | – | 42.06 |
| BAT + tuning | Test | 61.56 | 39.37 | 35.35 | 61.68 |
| BAT + tuning | Test-3Intf | 53.64 | 38.01 | 35.09 | 53.80 |
| SMOSS-Audio | Test | 77.18 | 37.32 | 46.77 | 77.47 |
| SMOSS-Audio | Test-3Intf | 63.74 | 36.24 | 43.74 | 64.21 |

仅微调的模型置零音频后从 44.67% 降至 39.48% ，三干扰从 42.74% 降至 39.53% ，说明增益多来自格式记忆。BAT 置零音频与空间后分别降至 39.37% 与 35.35% ，确在使用两路输入。SMOSS-Audio 置零音频后从 77.18% 降至 37.32% ，三干扰从 63.74% 降至 36.24% ，置零空间后降至 46.77% 与 43.74% ，接近仅微调模型的真实输入水平。三模型选项重排后基本不变，表明不依赖固定答案位置。

存在与缺席分离进一步揭示总体分数的构成，下表区分存在准确率、缺席准确率与存在误判为缺席的比例。

| Model | Split | Present acc. | Absent acc. | Present FNR |
| --- | --- | --- | --- | --- |
| MOSS-Audio + LoRA | Test | 30.66 | 89.35 | 8.11 |
| MOSS-Audio + LoRA | Test-3Intf | 28.59 | 88.24 | 16.05 |
| BAT + tuning | Test | 62.77 | 78.28 | 12.93 |
| BAT + tuning | Test-3Intf | 48.40 | 81.33 | 16.48 |
| SMOSS-Audio | Test | 74.45 | 85.80 | 5.94 |
| SMOSS-Audio | Test-3Intf | 57.56 | 83.12 | 12.36 |

仅微调模型缺席准确率达 89.35% 但存在准确率仅 30.66% ，三干扰存在准确率进一步降至 28.59% ，总体分数掩盖了存在目标时的失效。BAT 存在准确率升至 62.77% ，SMOSS-Audio 达到 74.45% 存在与 85.80% 缺席的平衡，存在误判为缺席仅 5.94% 。三干扰下其存在准确率降至 57.56% ，误判率升至 12.36% ，缺席仍保持 83.12% ，说明密集干扰增加漏检但未坍缩为一律回答不存在。

### 假设边界、复现前提与工程选型建议

结论成立依赖合成双耳与封闭标签两大前提。房间为鞋盒模型经 Pyroomacoustics 在 32 kHz 下仿真，混响、头相关路径与源位置范围均受控，真实房间、头动与未建模噪声未验证。目标条件被视为显式输入而非从自由问句抽取，问题模板经 180 个规范模板与语言改写生成，选项位置已均衡，超出此分布的开放问法可能削弱绑定。

#### 适用边界与泛化余量

泛化证据限于三干扰保留划分与 16 类未见事件的外部诊断。训练仅见零至两干扰，三干扰静态与动态分别降至 64.70% 与 62.77% ，存在准确率下降与漏检上升表明密度仍是瓶颈。外部诊断原文报告 SMOSS-Audio 最优且置零后回落至 33% 附近，完整数字见原文外部表，本解读未制表，表明泛化来自音频空间证据而非标签记忆，但类别数与渲染仍沿用测试房间池。训练、验证与测试划分与房间池严格对齐，头相关函数主体在划分间共享。

合成受控条件决定了结论外推上限。房间长宽在 3 m 至 15 m 间取值，高度在 2.5 m 至 7.5 m 间取值，混响时间覆盖 0.1277 s 至 1.1126 s ，源方位覆盖左右全周，俯仰覆盖上下区间，距离覆盖 0.5 m 至 10.0 m ，动态轨迹按每秒 10 帧给出 100 帧标注并区分快慢速度等级。同一混合内所有声源共享房间、听者位置与混响条件，不允许跨场景拼接。这种一致性有利于分离目标条件作用，但真实房间反射、听者转动与背景噪声一旦引入，估计偏差可能增大，需重新标定缺席误报率与存在漏检率。

#### 复现核对与工程选型

论文给出了代码链接，但尚无法确认该资源已公开可用，权重是否提供下载与系统能否直接运行原文未明确。数据划分、房间参数与 43,289 步训练配置已披露，固定随机种子与贪心解码有助于对齐，空间编码器保持冻结，仅更新适配器与解码器低秩参数，但前端细节与解码器提示格式需按链接版本核对。若试听页可用，建议对照存在、缺席与三干扰样例聆听目标与干扰的方位差异，不臆测未提供的听感。

工程上若需在可变干扰下回答指定事件的方位与运动，事件条件空间通路加缺席视角训练是有效选型，冻结编码器加轻量适配可在 7.61M 可训练量下获得增益。若只有单声道输入或无空间标注，预期回落至仅微调水平，不宜直接部署。若干扰密度持续高于训练范围，应先补充高密度合成数据并监控缺席误报率与存在漏检率，再决定是否引入更强的时间跟踪或多通道输入。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：双耳 32 kHz 采样，10 秒片段，房间脉冲 32,000 点，反射阶数 10，混响时间 0.1277 s 至 1.1126 s，方位负 180 度至 180 度，高度负 45 度至 45 度，距离 0.5 m 至 10.0 m，动态轨迹 10 FPS 共 100 帧，原文未披露帧长步长与码率。
- **训练与评测数据**：事件源自 AudioSet Strong，训练 38,448 条，验证 4,304 条，测试 6,601 条，房间与轨迹按 48k／6k／6k 与 8k／1k／1k 划分，TC-SpARQ 问答训练 57,718 条，验证 4,792 条，测试 4,687 条，三干扰保留 1,556 条。
- **算力与训练耗时**：单个 NVIDIA A100-SXM4-80 GB 完成问答训练共 43,289 步，编码器预训练批量 24 最多 60 轮早停耐心 10，原文未披露预训练耗时与推理硬件。
- **核心超参数与配置**：AdamW 学习率 1×10−4，权重衰减 1×10−4，预热比例 0.05，四项损失权重均为 1.0，活动正类权重 2.0，方位圆周平滑 2.0，LoRA 秩 16 缩放 32，问答批量 4，预热 1,000 步。
- **推理速度与部署开销**：空间编码器 10.55M 参数含条件模块 0.46M，可训练部分 7.61M 含 LoRA 5.90M 与空间适配器 1.71M，原文未披露延迟与 RTF 与显存，评测用贪心解码与选项字母解析。
- **开源产物与协议状态**：论文给出代码链接，第三方检查显示可访问，但标注为第三方提及而非确认的作者官方维护，权重下载与数据获取方式原文未明确，复现需按链接自行核对版本。
- **附录与补充材料要点**：原文未披露附录证明与补充消融，许可与失效案例未集中说明，需以正文控制实验与缺席诊断为准。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14905v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SMOSS-Audio 在 Test 8-way 方向 77.15%、高程 76.82%、深度运动 81.97% 上分别领先 BAT 加微调 25.52、21.87 和 35.03 个百分点，优势可核对。

- 核心优势：置零音频从 Test 77.18% 降至 37.32%、置零空间降至 46.77% 而选项置换保持 77.47%，证实增益依赖音频空间证据而非位置先验。

- 核心优势：空间编码器方位 Az10 达 65.24%、绑定 PS10 达 42.89% 且缺席误报率低至 24.84%，显著优于所评适配基线的个位数绑定水平。

- 主要短板：规则映射在 Test 水平运动 75.75% 高于 SMOSS 的 64.25%，距离 D1 上 Spatial-AST 的 66.77% 高于本文 65.46%，系统增益并非全指标成立。

- 主要短板：全部为鞋盒合成渲染无真实录音验证且 HRTF 主体跨划分共享，单一种子无置信区间，推理延迟吞吐显存功耗均未测量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
