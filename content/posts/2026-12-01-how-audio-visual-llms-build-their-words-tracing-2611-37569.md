---
title: "How Audio-Visual LLMs Build Their Words: Tracing Generated-Token Logits across Modalities"
date: 2026-12-01
draft: false
tags: [音视频理解, 中间层词表透镜, 可解释性, 多模态模型]
categories: [论文速递]
description: "针对音视频大模型逐词证据不清的问题，MALT 在固定前向路由下把每个生成词元的对数几率精确拆为视频、音频、提示词、已生成文本与非来源项，9 个模型上显示视频总量主导而谓词更靠音频且交换实验证实听到词归于音频，代价是非来源偏置占比大、静音替换非中性且贡献只反映读取位置而非总因果效应。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37569"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "生成词的对数几率从何而来：音视频大模型的来源可加分解"
paper_digest_original_title: "How Audio-Visual LLMs Build Their Words: Tracing Generated-Token Logits across Modalities"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37569v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37569v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37569v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.logit-lens","label":"中间层词表透镜"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"model_family","id":"model_family.multimodal","label":"多模态模型"}]
paper_digest_primary_method: "中间层词表透镜"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音视频大模型逐词证据不清的问题，MALT 在固定前向路由下把每个生成词元的对数几率精确拆为视频、音频、提示词、已生成文本与非来源项，9 个模型上显示视频总量主导而谓词更靠音频且交换实验证实听到词归于音频，代价是非来源偏置占比大、静音替换非中性且贡献只反映读取位置而非总因果效应。"
paper_digest_reader_sections: [{"heading":"画面内的人与画面外的哭声：词级来源归因的缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从读出方向倒推：按来源分组重建对数几率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"固定路由的注意力读数与显式非来源项","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"门控分支的对称分配与数值重建的精度核查","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"视频总量主导而谓词更靠音频：遮挡与音画冲突的证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"归因与干预何时一致：符号、相关与双人夏普利参照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"读数支持不等于因果效应：边界、复现与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lucia Cascone"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Valeria Fraenza"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Michele Nappi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fabio Narducci"},{"affiliations":["Department of Computer Science, University of Salerno","Via Giovanni Paolo II, 132, 84084, Fisciano, SA, Italy"],"name":"Benedetto Simone"}]
paper_digest_abstract_sha256: "e51329a3fab02e6c328bb0ec1cf013fafd3a838573fc5fed2122298a5f9a8374"
paper_digest_sidecars: {"citation.bib":{"sha256":"880b4b0248a9a751e929e620d88b5ac2230158472eb1862d4260ff30b068cf88","url":"/audio-research-portal/client/papers/2026-12-01/2611-37569/citation.bib"},"citation.json":{"sha256":"e6b3aa77471437d3ec0778da810a54fb58f7afe06a3d771b80b0530c13d31a17","url":"/audio-research-portal/client/papers/2026-12-01/2611-37569/citation.json"},"citation.ris":{"sha256":"cf40580984b6a536d4667b55cd444010e75d3016ef9d47a939543712ac3501cc","url":"/audio-research-portal/client/papers/2026-12-01/2611-37569/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f26ff621d87d787b5a21eeac21cae2bd0d1bdf32a1d253cc9e57e6ad87a885fc","url":"/audio-research-portal/client/papers/2026-12-01/2611-37569/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8bd7b330ca0b2f3655b788bc7de4ceee9b6fd062a0b7ee9103f11dfec41695b9"
paper_digest_api_reader_plan_sha256: "3eef5455328e7a1975956d6f8f00f5e86b0c00a510b33e6fb5f27a543919877f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "952dae7fd3fafc29848bd8214c9fb604162c90a74f84dcd7e527dbf36ca4c7e3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "d5744bb54f04bd7a505e21aad6df00b895e10e2050c34e1d13d11c870f04a042"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "148354b6ea6b49afc93dd1d8c07d226a4e58a8dcf56618273c51b61ee29adf40"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a7c71cc29a29315da7ba5201e8c4b69b1a7f14f5a047b8743a72496303b029a3"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 生成词的对数几率从何而来：音视频大模型的来源可加分解

> 英文题目：*[How Audio-Visual LLMs Build Their Words: Tracing Generated-Token Logits across Modalities](https://arxiv.org/abs/2611.37569v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing) → [中间层词表透镜](/audio-research-portal/papers/?concept=method.logit-lens)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 7.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Lucia Cascone：机构信息未能在本次解析中与作者逐人可靠绑定
- Valeria Fraenza：机构信息未能在本次解析中与作者逐人可靠绑定
- Michele Nappi：机构信息未能在本次解析中与作者逐人可靠绑定
- Fabio Narducci：机构信息未能在本次解析中与作者逐人可靠绑定
- Benedetto Simone：Department of Computer Science, University of Salerno；Via Giovanni Paolo II, 132, 84084, Fisciano, SA, Italy

## 📌 核心摘要

**问题与瓶颈：** 音视频大语言模型以视频帧序列、16 kHz 音频波形与提示文本为输入，生成描述场景与声音的一句话字幕，需要解释每个生成词由哪些来源支撑。现有路线存在根本困难：遮蔽模态的干预把直接证据与跨源补偿混在一起，注意力权重对所有候选词元共享且忽略所读值向量的内容，梯度分数一般不能求和还原对数几率，残差流方法则把偏置项留作未报告项。图 1 的例子直观呈现了困难，可见的人对应视频证据，画外婴儿啼哭对应音频证据，模型在生成 man 与 baby 时的依据需要逐词元拆分而非整句归因。

**核心思路与方法架构：** 与最接近的 AttnLRP 与 DPA 基线相比，MALT（Multimodal Attribution via Logit Tracing）的实质增量是固定前向传播中观测到的注意力权重、均方根归一化分母与门控激活因子，只把偏置去除后的注意力读出全部分给被读的值位置，并在第一个值读取处停止，同时把投影偏置与前缀读取显式记为非来源项。沿单个预测位置 r 追踪时，最终层归一化后的读出方向先沿残差直通保留，分支读出经对称分配规则回传，固定路由下的注意力把读出分解到各来源位置，再按层累加并按视频 V、音频 A、提示 Q 与已生成文本 G 分组。完整分解满足 \(\ell(y_t) = \sum_s C_s(y_t) + C_K(y_t) + E(y_t) + \epsilon(y_t)\)，其中 \(C_s\) 为来源贡献，\(C_K\) 为前缀与仿射项，\(E\) 为解码器输入直读项，\(\epsilon\) 为数值重构残差。全过程在教师强制前向传播下完成，所有模型权重保持冻结，只传播读出方向，不更新参数，也不改变生成结果。

**关键实验与核心代价：** 在 LU-AVS 测试集抽取的 300 个视频片段与 385 个事件实例上，对 9 个 AVLLMs 的 74,771 个生成词元应用 MALT，平均绝对重构残差为 0.041 个对数几率单位，平均相对误差为 0.11%，各模型均值不超过 0.14%。聚合层面视频贡献在全部模型与主语、谓语两类词中都高于音频，而谓语音频份额在 9 个模型中一致高于主语，8 个模型中单位模态位置密度音频高于视频，例外为 VideoLLaMA2.1-7B-AV。交换实验中听见事件词在可解释的 6 个模型中音频均值高于视频均值，例如 Omni 3B 听见词音频均值 5.90 高于视频均值 0.00。干预一致性呈现分化，视频符号一致率为 59% 至 94%，音频遮蔽后音频贡献在全部模型中下降，但 MiniCPM-o 2.6 与 4.5 音频遮蔽后目标对数几率反而平均上升，且双模态全遮蔽中位目标由 106.75 升至 129.38，表明静默并非中性去除。主要代价是非来源项占比与架构绑定，具有值投影偏置的 6 个模型中 \(C_K\) 份额为 38% 至 88%，而无偏置的 3 个模型中为 13% 至 22%，\(\lambda\) 在 0 至 1 间扫描时绝对份额在生成文本与非来源项之间重新分配，但视频高于音频与谓语更依赖音频的排序保持稳定。

**适用边界与深读导览：** 上述结论成立前提是 Qwen 系预归一化解码器、无偏置 SwiGLU 与 LM 头假设成立，且值向量已 contextualized，贡献记在读取位置而非信息原始来源，不代表去除来源的总因果效应。未覆盖场景包括多跳追踪、非评估解码器族以及中性音频去除的构造，部署时不宜仅凭遮蔽后对数几率升降判断模态重要性。需深究传播证明可查阅第 3 节与附录 A 的守恒推导，需核对主语与谓语划分、密度定义与自举置信区间可查阅第 4 节与附录 C 至 D，定性热图示例可对照附录 F 与原文图 3 至图 9。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 画面内的人与画面外的哭声：词级来源归因的缺口

音视频大语言模型同时处理视频流、音频流与提示词，生成一句描述场景与声音的说明文字。模型有时过度依赖视觉线索，忽视声学证据，也可能在音画不一致时偏向一侧。要理解这类行为，需要回答更细的问题：在生成每一个具体词时，视频位置、音频位置与文本位置各自为该词的对数几率提供了多少有符号支持，而不仅仅是遮挡某一模态后预测是否改变。例如可见的人与听到的哭声可能对应不同来源，只看最终句子无法区分证据分工。

为了把问题具体化，先看一个由 Qwen2.5-Omni 3B 生成的例子。上方左侧黑框标出框内可见的骑车场景，右侧标出框外仅能听到的婴儿车与哭声，下方并列给出 man 与 baby 两个词的各来源贡献条形与数值，对比非常直观。

![原论文 Figure 1：MALT decomposes each generated-token logit into signed contributions from video (C_V), audio…](/audio-research-portal/images/papers/2611.37569/figure-1-661d96dc60b95855.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：同一句话中可见人与场外哭声的词级归因对比：视频与音频贡献条形与数值（原论文 Figure 1）。*

像素显示，左侧 IN-VIEW 框内是骑红色摩托车的人，右侧 OUT-OF-VIEW 是推婴儿车的行人并配有黄色声波标记。模型输出一句同时包含 man 与 baby 的说明。下方 man 的视频贡献为 +5.13 ，音频仅 +0.22 ， baby 则视频仅 +0.05 ，音频达 +4.71 ，提示词与已生成文本贡献较小，而非来源项分别达 +10.13 与 +6.87 ，说明偏置与前缀读数占有可观份额。完整分解还包括直接解码器输入项与数值残差，图中未画出。

已有路线难以直接回答该问题。模态遮挡能显示预测变化，但把直接证据与补偿混在一起，且替换方式本身会影响结果。注意力权重在词发出前计算，对所有候选词共享，又忽略被读数值的具体内容。梯度方法针对对数几率，但分数一般不求和等于该对数几率。残差流分解保留多层感知机更新为独立项，需要估计混合系数，而保守传播的偏置处理并不守恒。MALT 把贡献归于被读取值的位置，由于数值已融合上下文，已生成文本位置也可能转述更早的音频信息，因此读数支持不等于信息的原始出处。

### 从读出方向倒推：按来源分组重建对数几率

给定视频 v 、音频 a 与提示词 q ，模型生成说明文字 y1 至 yT 。在第 t 步，解码器位置 r 预测词元 yt ，其预测前对数几率以全部输入与已生成前缀为条件。MALT 在观测到的前向传播下，将该对数几率沿解码器逐层回传，把有符号贡献分配到注意力实际读取数值的位置。位置集合按来源划分为视频 V 、音频 A 、提示词与模板 Q 、已生成文本 G ，另将首个多模态词元之前的前缀单独处理。教师强制前向保证归因所用序列与模型实际输出一致，而不改变输出本身。

下图展示了以 siren 中 iren 为目标词时的端到端数据流。左侧从编码器到多层解码器再到语言模型头，中间是逐层回传的示意数值，右侧是按层求和再按来源汇总并重建对数几率的公式与条形，阅读时可沿箭头从高层方向追踪到输入层方向，再看右侧各类贡献如何相加。

![原论文 Figure 2：Overview of MALT on an LU-AVS \[21\] example captioned by Qwen2.5-Omni 3B.](/audio-research-portal/images/papers/2611.37569/figure-2-1542af04c7b62f28.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：MALT 端到端流程：逐层回传读出方向再按来源汇总并重建对数几率（原论文 Figure 2）。*

像素中左侧标注视频、音频、提示词与已生成文本 4 组输入位置，逐层框内给出示例数值并注明部分数量级为 10 的负 5 次方或负 3 次方。右侧先写每位置对层求和再对同来源位置求和得到各来源总量，再写对数几率等于视频加音频加提示词加已生成文本加非来源项加直接输入加残差，条形示例为 +2.0 、 +4.9 、 +1.1 、 +3.5 与 +12.7 。下方还写非来源项等于仿射项加前缀项，直接输入为初始读出方向与输入的内积。计算目标正是把观测到的对数几率写成上述可加形式，其中高层方向由目标词的解码矩阵行与末层归一化尺度决定，输入层方向为回传到输入层的方向。

\[\ell(y_{t})=\sum_{s\in\mathcal{S}}C_{s}(y_{t})+C_{\mathrm{K}}(y_{t})+E(y_{t})+\epsilon(y_{t}),\]

该式的物理直觉是沿固定路由把读出逐段拆开，跳跃连接原样传递方向，注意力按权重拆到各读取位置，门控多层感知机按对称规则回传，偏置与前缀读数归入非来源项，最终求和在精确算术下恰好等于观测对数几率。若把目标词换成同位置的次优词，两式相减可得间隔的逐分量分解，且公共平移相互抵消。当残差接近零时分解可信，但重建精度本身不代表归因忠实，仍需与遮挡干预对比符号与排序，而下游的词级指标与干预变化都直接由各来源总量驱动。

### 固定路由的注意力读数与显式非来源项

注意力部分的计算目标是在权重固定时，把每一层在预测位置的注意力输出读出分解到各个被读取位置。记 r 为预测位置， p 为可读位置， h 为查询头， kappa(h) 为其对应的键值头， alpha 为观测到的权重，数值为去掉投影偏置的部分，输出投影块作用于各头，中间读出方向为该层回传方向。查询与键的旋转位置编码只决定观测到的路由，不单独分配增量。

\[c_{y_{t}}^{l}(p)=\sum_{h}\alpha_{r,p}^{l,h}\bigl\langle(W_{O}^{l,h})^{\top}R^{l,\mathrm{mid}},\tilde{v}_{p}^{l,\kappa(h)}\bigr\rangle.\]

该式的直觉是每个头的输出是数值的加权和，固定权重后读出自然按位置线性拆分，权重越大且数值与读出方向越对齐的位置分得越多。由于每头权重和为 1 ，与权重无关的偏置部分可独立剥离为仿射项。若某位置未被读取则贡献为零，若路由集中则贡献集中。逐头逐层求和再按来源汇总即得视频、音频等总量，下游的份额、密度与偏好指标都建立在这些汇总值之上。另一类需要显式处理的正是偏置与前缀读数，其目标是把不属于 4 个来源的位置与仿射影响单独成项。

\[C_{\mathrm{K}}(y_{t})=C_{\mathrm{K}}^{\mathrm{aff}}(y_{t})+C_{\mathrm{K}}^{\mathrm{prefix}}(y_{t}),\]

该式把非来源贡献写成仿射部分与前缀部分之和。前者汇总各层值投影偏置与输出偏置沿读出方向的投影，后者汇总首个多模态词元之前所有位置的读数。仿射项依赖固定的偏置参数与随输入变化的读出方向，前缀范围由各模型的输入模板决定，因而跨模型可比性有限。在有值投影偏置的 6 个解码器中该项占比很大，而在无该偏置的 3 个解码器中仿射部分为零，只剩前缀读数。

需要强调的是，数值已融合上下文，交错排列的音视频位置可能携带另一模态传来的信息，已生成文本也可能转述更早的声音。MALT 只记录从哪个位置读取，不追溯信息的原始出处，也不分解查询与键的路由、归一化分母与门控因子的变化。因此各分量是观测路由下的位置关联支持，而非移除来源的总因果效应，判断忠实性时只看符号与排序是否一致，不要求幅度相等。

### 门控分支的对称分配与数值重建的精度核查

门控多层感知机部分的计算目标是在 Sigmoid 因子固定时，把分支读出回传到归一化后的输入。记 z 为门分支， u 为上分支， w 为输出矩阵转置作用于读出方向的结果，横线记号为固定后的激活系数， f 为相应的二次型。权重 lambda 在 0 至 1 之间调节 2 分支的分配，主设置取 0.5 ，其余符号与附录推导一致。

\[\begin{aligned} \displaystyle R_{\mathrm{mlp}}=\tfrac{1}{2}\nabla f(\hat{x})=\tfrac{1}{2}\bigl[ \displaystyle(W_{g}^{l})^{\top}(w\odot\bar{\sigma}\odot u) \\ \displaystyle+(W_{u}^{l})^{\top}(w\odot\bar{\sigma}\odot z)\bigr]. \end{aligned}\]

固定系数后分支读出成为输入的二次型，其梯度的一半恰好守恒且把自项留给自身、交叉项平均分给两侧，这对应局部二次博弈的对称分配。若取 lambda 为 0 则相当于固定整个门激活，若取 1 则偏向另一分支，绝对份额会在已生成文本与非来源项之间转移。回传后的方向再经前置归一化与跳跃连接得到中间方向，继续参与注意力分解。敏感性检查显示主要音频与视频结论在全部 lambda 下保持稳定，绝对份额则依赖该约定。

为核查上述守恒在浮点计算中是否成立，原文在 74,771 个生成词元上统计重建残差。实验使用原生半精度前向与单精度分解，矩阵乘法允许 TF32 ，注意力行按归一化与位置编码重算。下表精简展示 Qwen2.5-Omni 3B 、 VideoLLaMA2.1-7B-AV 、 MiniCPM-o 4.5 与全部模型的平均误差、 95 分位数与相对误差。

| Model | Absolute error Mean | Absolute error 95th percentile | Relative error Mean |
| --- | --- | --- | --- |
| Qwen2.5-Omni 3B | 0.023 | 0.057 | 0.13 |
| VideoLLaMA2.1-7B-AV | 0.003 | 0.008 | 0.01 |
| MiniCPM-o 4.5 | 0.105 | 0.309 | 0.13 |
| All models | 0.041 | 0.165 | 0.11 |

精简表显示三者的平均绝对残差分别为 0.023 、 0.003 与 0.105 个对数几率单位，全部模型的均值为 0.041 ，平均相对误差为 0.11% ，各模型均不大于 0.14% 。MiniCPM-o 绝对值较大与其更大的残差流与对数几率尺度有关，相对误差与其余半精度模型相当。数值重建准确只说明实现守恒，不直接证明归因忠实，后续仍需与遮挡干预对照。

### 视频总量主导而谓词更靠音频：遮挡与音画冲突的证据

评测使用 LU-AVS 测试集的 300 个视频，覆盖 78 个类别中的 385 个事件实例，多模态序列超过 30,000 个词元的片段被过滤。9 个开源音视频大语言模型包括 Qwen2.5-Omni 3B 与 7B 、 MiniCPM-o 2.6 与 4.5 、 VideoLLaMA2.1-7B-AV 、 Ola-7B 、 Audio-Visual Flamingo 与 video-SALMONN 2 Pro 4B 与 8B 。音频统一按 16 kHz 处理，视频采样从每秒 2 帧到固定 128 帧不等，6 个模型用贪心解码，其余用固定种子采样。词级分析只看与标注事件匹配的内容词，区分为指代声源的主语与描述声音事件的谓词。聚合层面视频份额在全部模型与两种角色中均大于音频，主语的视觉份额大于谓词，谓词的音频份额大于主语，非来源项在有偏置模型中占 38% 至 88% ，在无偏置模型中占 13% 至 22% 。

#### 干预下对数几率变化的分解

反事实干预的计算目标是把遮挡前后的对数几率差同样写成各分量差之和。记带撇号为遮挡音频为静音或视频为黑帧后的量，同一教师强制序列与同一预测位置保持不变，目标词与其前文均不重生成。干预前的来源贡献减去干预后即得各分量变化，正值表示遮挡后下降，直接输入与残差的变化被省略因而分量和与总变化不完全相等。

\[\Delta\ell(y_{t})=\sum_{s\in\mathcal{S}}\Delta C_{s}(y_{t})+\Delta C_{\mathrm{K}}(y_{t})+\Delta E(y_{t})+\Delta\epsilon(y_{t}),\]

该式的直觉是直接证据下降应体现在被遮挡模态的分量上，而补偿会体现在其余分量上。若路由与表征不变，符号应一致，但幅度不必相等，极端时静音并非中性替换甚至可能推高总对数几率。下表精简展示 Qwen2.5-Omni 3B 、 VideoLLaMA2.1-7B-AV 与 MiniCPM-o 4.5 在主语与谓词上的平均分量变化与总变化，保留被遮挡模态与总变化列。

| Model | Obs. | 𝚫𝐂V Subj. | 𝚫𝐂V Pred. | 𝚫𝐂A Subj. | 𝚫𝐂A Pred. | 𝚫ℓ Subj. | 𝚫ℓ Pred. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Omni 3B | A | −0.69 | −0.55 | 0.66 | 1.19 | −0.06 | 0.69 |
| Omni 3B | V | 7.02 | 3.99 | −3.17 | −1.83 | 3.30 | 1.94 |
| VL-AV | A | −0.77 | −0.46 | 1.62 | 1.99 | 1.22 | 2.04 |
| VL-AV | V | 5.96 | 3.65 | −3.38 | −1.89 | 3.73 | 3.19 |
| MCP 4.5 | A | −0.47 | −0.72 | 0.79 | 2.01 | −1.20 | −2.98 |
| MCP 4.5 | V | 14.71 | 9.70 | −4.62 | −0.98 | 11.62 | 3.03 |

精简表显示遮挡视频后视频分量大幅下降，例如 Qwen2.5-Omni 3B 主语下降 7.02 、谓词下降 3.99 ， MiniCPM-o 4.5 主语下降 14.71 、谓词下降 9.70 。遮挡音频后音频分量下降且谓词降幅更大，例如前者谓词下降 1.19 大于主语 0.66 ，后者谓词下降 2.01 大于主语 0.79 。视频被遮挡后音频分量普遍上升，已生成文本在两种遮挡下贡献均上升。MiniCPM-o 4.5 遮挡音频后总对数几率反而上升，主语变化为 -1.20 ，谓词为 -2.98 ，说明静音对该系列不是中性移除。原文完整 Table 2 （本精简表未列出）还包含其余 6 个模型的同类变化，方向一致但补偿幅度各异。

#### 音画冲突时的选择性

交换实验使用 25 对分属不同事件领域与词汇的单事件片段，构成 100 个原始与交换条件，交换后同时匹配画面与声音两套标签。下表精简展示 Qwen2.5-Omni 3B 、 VideoLLaMA2.1-7B-AV 、 Audio-Visual Flamingo 与 MiniCPM-o 4.5 的原始均值与听到词的均值，灰色少于 5 个词的组不解读。

| Model | Original A–V Matched words n | Original A–V Matched words CV | Original A–V Matched words CA | Cross-modal swaps Heard words n | Cross-modal swaps Heard words CV | Cross-modal swaps Heard words CA |
| --- | --- | --- | --- | --- | --- | --- |
| Omni 3B | 84 | 6.06 | 1.98 | 43 | 0.00 | 5.90 |
| VL-AV | 72 | 5.51 | 2.50 | 26 | −0.49 | 7.65 |
| AVF‡ | 74 | 5.02 | 1.62 | 42 | −0.17 | 5.94 |
| MCP 4.5 | 78 | 24.94 | 5.11 | 20 | 10.40 | 16.94 |

精简表显示原始组合中视频均值均大于音频，例如 Qwen2.5-Omni 3B 为 6.06 对 1.98 ， MiniCPM-o 4.5 为 24.94 对 5.11 。交换后指代画面事件的词仍视频主导，而指代声音事件的词在可解读的 6 个模型中音频更大，例如前者为 0.00 对 5.90 ， VideoLLaMA2.1-7B-AV 为 -0.49 对 7.65 ，后者保留可观视觉分量 10.40 对 16.94 。是否提及听到的事件取决于结构， Qwen2.5-Omni 与 Audio-Visual Flamingo 常同时提及两者， MiniCPM-o 4.5 在 50 个交换条件中 31 个只提画面事件。原文完整 Table 3 （本精简表未列出）还给出看到词的细节与标题计数，本节不再重复。

### 归因与干预何时一致：符号、相关与双人夏普利参照

一致性把原始贡献与遮挡该模态引起的总变化比较，只看绝对值不小于 0.1 的词，另看贡献不小于 1 的子集，计算符号一致率、 Pearson 相关与模态占优一致率。双人夏普利参照把单次移除扩展为两种移除顺序的平均，记交互项为两种顺序差，非零表示音视频效应不可加。平凡参照为全预测正号与全预测视频占优，用于判断符号一致是否仅反映正变化的普遍性。

#### 单模态遮挡的一致性

下表精简展示 Qwen2.5-Omni 3B 、 VideoLLaMA2.1-7B-AV 、 MiniCPM-o 4.5 与 video-SALMONN 2 Pro 4B 的视频与音频一致率、相关与占优一致率，覆盖高一致、中等与弱一致的典型情况。

| Model | n | Video obscured Sign Agr. | Video obscured r | Audio obscured Sign Agr. | Audio obscured r | Dominant Agr. |
| --- | --- | --- | --- | --- | --- | --- |
| Omni 3B | 543 | 93 [1pt] [91, 96] | 0.46 [1pt] [0.40, 0.51] | 48 [1pt] [42, 54] | 0.82 [1pt] [0.75, 0.86] | 91 [1pt] [88, 94] |
| VL-AV | 518 | 94 [1pt] [92, 97] | 0.30 [1pt] [0.20, 0.39] | 91 [1pt] [88, 93] | 0.78 [1pt] [0.72, 0.83] | 82 [1pt] [79, 86] |
| MCP 4.5 | 547 | 59 [1pt] [55, 63] | 0.21 [1pt] [0.14, 0.27] | 44 [1pt] [40, 49] | 0.03 [1pt] [−0.09, 0.14] | 57 [1pt] [53, 62] |
| vSAL 4B | 565 | 91 [1pt] [88, 94] | 0.69 [1pt] [0.64, 0.73] | 61 [1pt] [56, 65] | 0.29 [1pt] [0.18, 0.39] | 82 [1pt] [79, 85] |

精简表显示视频符号一致率分别为 93% 、 94% 、 59% 与 91% ，音频分别为 48% 、 91% 、 44% 与 61% 。Qwen2.5-Omni 3B 音频相关达 0.82 但符号一致仅 48% ，因视频补偿抵消了音频下降，目标变化接近零。VideoLLaMA2.1-7B-AV 音频达 91% 且相关 0.78 ， MiniCPM-o 4.5 音频相关仅 0.03 且占优一致仅 57% ， video-SALMONN 4B 音频在贡献不小于 1 的子集仅 15 个词。原文完整 Table 12 （本精简表未列出）还包含其余模型的置信区间，结论方向相同。

#### 双人夏普利与基线对照

为计入移除顺序的影响，下表比较原始贡献与双人夏普利值的符号、相关与占优一致，并报告交互项中位数与绝对值不小于 1 的比例，模型覆盖高一致与弱一致的两端。

| Model | n | Video (CV vs. ϕV) Sign Agr. | Audio (CA vs. ϕA) Sign Agr. | Dominant Agr. | Interaction (I) Median I | Interaction (I) \|I\|≥1 |
| --- | --- | --- | --- | --- | --- | --- |
| Omni 3B | 543 | 97 [1pt] [95, 98] | 95 [1pt] [93, 97] | 91 [1pt] [88, 94] | −3.43 [1pt] [−3.76,−3.06] | 86 [1pt] [83, 89] |
| VL-AV | 518 | 96 [1pt] [94, 98] | 97 [1pt] [96, 99] | 82 [1pt] [79, 86] | −3.46 [1pt] [−3.80,−3.05] | 83 [1pt] [80, 86] |
| MCP 4.5 | 547 | 48 [1pt] [44, 52] | 31 [1pt] [26, 35] | 57 [1pt] [53, 62] | 8.73 [1pt] [6.28, 13.85] | 96 [1pt] [95, 98] |

精简表显示 Qwen2.5-Omni 3B 音视频符号一致率升至 97% 与 95% ， VideoLLaMA2.1-7B-AV 为 96% 与 97% ， MiniCPM-o 4.5 则降至 48% 与 31% ，交互项中位数分别为 -3.43 、 -3.46 与 8.73 ，绝对值不小于 1 的比例达 86% 、 83% 与 96% ，说明效应高度不可加。适配的注意力分数与梯度输入的一致性较弱， AttnLRP 与 ALTI-Logit 在干预与夏普利参照下与 MALT 相当，但其位置分数中位数仅占目标对数几率的 18% 至 33% 与 12% 至 54% ，而 MALT 非仿射项中位数在 3 模型上为 100% 、 63% 与 24% ，余量显式记为仿射项。lambda 从 0 扫到 1 时音频偏好变化谓词至多 8 个百分点，主语至多 5 个百分点，标题位置匹配与白噪声替换的稳健性检查未改变上述排序。

### 读数支持不等于因果效应：边界、复现与选型建议

#### 读取归属与守恒前提

解释边界首先在于数值的上下文融合。注意力读取的数值已吸收之前层的信息，交错的音视频位置可能携带另一模态的内容，已生成文本也可能转述更早的声音。因此各分量是观测路由下的位置关联支持，而非移除来源的总因果效应，比较时只看符号与排序，不要求幅度相等。

固定观测前向过程是守恒成立的前提。注意力权重固定后，每个头的输出是各位置数值的加权和，读数可按位置拆分；门控分支在固定激活因子后呈二次型，对称分配取 0.5 保证分支读数不变。逐层恒等式相加后中间读数相消，得到视频、音频、提示与已生成文本 4 组贡献，加上前缀读数与偏置构成的非来源项、解码器输入直接项与数值余项，共同精确重构当前词的对数几率。

非来源项集中收纳不能归入 4 组的支持。前缀读数来自首个多模态词元之前的位置，其范围随模板而定；仿射项来自数值与输出投影偏置，在权重和为 1 时与路由无关。有偏置解码器的非来源份额明显更大，无偏置时仅剩前缀读数。已吸收进位置状态的偏置仍随该位置数值计入来源，不重复计入非来源。

#### 干预对照与补偿判读

未验证的部署条件包括提示词模板差异导致的前缀范围变化、标题位置对角色差异的轻微影响，以及替换方式的非中性。静音与低幅白噪声对 MiniCPM-o 4.5 均给出接近零的相关与接近随机的平衡占优一致，说明弱一致不能单归因于静音。交换实验中少于 5 个词的组不解读，解码器族仅覆盖评测的 Qwen 系预归一化结构，多跳追溯与未评测族仍待探索。评测未设人工听测，均为对数几率与干预变化的自动度量。

遮蔽对照的执行保持目标词与此前已生成词不变，只替换对应模态输入并重算同一教师强制序列。视频以黑帧遮蔽，音频以静音遮蔽，变化量定义为原始值减去遮蔽后值，正值表示遮蔽后下降。此时被遮蔽模态的贡献在全部模型与两种语义角色上均下降，谓词的音频下降更大，主语的视频下降更大；已生成文本的贡献在两种遮蔽下均上升，反映前缀仍保留原始输入信息。交换对照则用 25 对单事件片段构成 100 个条件，提及画面事件的词仍以视频为主，提及声音事件的词在可解读组中以音频为主。

#### 复现核对与使用提示

复现核对需区分三件事。数据为 LU-AVS 测试集按事件时长分层抽样的 300 个视频与 385 个事件实例，另有 25 对单事件片段构成的 100 个原始与交换条件。计算在 Intel Xeon w9-3495X 、 512 GB 内存与 2 张 32 GB 显存的 RTX 5000 Ada 上完成， Python 为 3.11.16 ，各模型族的 PyTorch 、 CUDA 与 Transformers 版本见原表，残差态与数值用原生精度存储，分解用单精度并允许 TF32 。原文称代码将发布，本次未发现可验证的公开绑定，权重与数据沿用各模型官方发布，系统尚不能一键直接运行。

试看定性热图时注意红正蓝负、白接近零，透明度表幅度，各模态与各模型采用独立色标，跨图不可直接比深浅，绿色标注为事件时空范围，交换实验中音频用橙色以示冲突。当模型提及听到的事件，其对应词的音频贡献通常更大。工程选型上应把直接证据与补偿分开：需要声音事件词时看音频密度而非总量，需要声源名称时视频支持更稳。有值投影偏置的解码器要为非来源项留出大份额，门控分配默认取对称的 0.5 ，改变该约定前先复核份额变化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一按 16 kHz 处理，VideoLLaMA2.1-7B-AV 用 8 段 2 秒音频片段，其余模型处理完整音轨，视频采样为 2 fps、1 fps、8 帧、64 帧、128 帧与 10 fps，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：无模型训练阶段，冻结 9 个官方权重做教师强制归因，评测用 LU-AVS 测试集分层抽样 300 个视频 covering 385 个事件实例与 78 个类别，另有 25 对单事件片段构成 100 个原始与交换条件
- **算力与训练耗时**：工作站为 Xeon w9-3495X 与 512 GB 内存加 2 张 32 GB 显存的 RTX 5000 Ada，Python 3.11.16，各模型族 PyTorch CUDA 与 Transformers 版本见原表，前向用半精度分解用单精度并允许 TF32
- **核心超参数与配置**：门控分配权重 lambda 主取 0.5 并在 0 至 1 扫 5 档，一致性阈值取绝对值不小于 0.1 与贡献不小于 1，解码六个模型用贪心其余用固定种子采样，提示词统一要求一句话同时描述场景与声音
- **推理速度与部署开销**：原文未披露延迟吞吐显存或 RTF，仅报告 74,771 个词元上平均重建残差 0.041 个对数几率单位与平均相对误差 0.11%，各模型相对误差不大于 0.14%
- **开源产物与协议状态**：原文称代码将发布，本次未发现可验证的公开绑定，权重与数据沿用各模型官方发布，附录给出环境版本与实现细节，系统尚不能一键直接运行
- **附录与补充材料要点**：附录给出归一化与注意力仿射项推导、门控对称分配与局部博弈解释、数据集抽样与模板边界、软件版本与重建误差、位置匹配与替换方式稳健性、基线等价性与敏感性及定性热图，未设人工听测

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37569v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定前向注意力权重与归一化分母的精确对数几率分解并给出分层守恒推导，数学完备可验证。

- 核心优势：在9个AVLLM共74771词元上平均绝对残差0.041、相对误差0.11%，重构精度已达数值可忽略水平。

- 核心优势：与AttnLRP及DPA默认权重等价性经数值验证至1e-6，并对比强基线且显式报告非位置仿射项。

- 主要短板：事件覆盖率仅67%至82%且仅匹配词参与分析，教师强制序列与自由生成存在差距，白噪声仍未解决弱一致性。

- 主要短板：静默遮蔽在MiniCPM-o中非中性去除，双模态全遮蔽中位目标由106.75升至129.38，削弱遮蔽即去除的因果解释。

- 主要短板：论文仅写Code will be released而无代码仓库、权重与数据集链接，属于未来承诺而非已公开产物。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
