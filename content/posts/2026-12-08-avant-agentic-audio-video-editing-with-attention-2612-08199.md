---
title: "AVANT: Agentic Audio-Video Editing with Attention Control"
date: 2026-12-08
draft: false
tags: [音频编辑, 视频生成, 基准测试, 注意力机制, 工具增强与约束解码]
categories: [论文速递]
description: "AVANT 针对指令引导的联合音视频编辑中固定流程适应差与保留难的问题，提出免训练的感知规划执行智能体结合任务自适应注意力控制，在 AVANT-Bench 上 8 项指标中 7 项领先并在外部基准保持泛化，代价是单片段平均 11.7 min 生成耗时与约 0.09 美元接口成本。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.08199"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "免训练智能体如何用注意力控制实现联合音视频编辑"
paper_digest_original_title: "AVANT: Agentic Audio-Video Editing with Attention Control"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.08199v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.08199v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.08199v1.pdf"
paper_digest_primary_task: "音频编辑"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "AVANT 针对指令引导的联合音视频编辑中固定流程适应差与保留难的问题，提出免训练的感知规划执行智能体结合任务自适应注意力控制，在 AVANT-Bench 上 8 项指标中 7 项领先并在外部基准保持泛化，代价是单片段平均 11.7 min 生成耗时与约 0.09 美元接口成本。"
paper_digest_reader_sections: [{"heading":"联合编辑为何需要同时改画面与声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"智能体如何把一句话指令变成可执行编辑计划","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"注意力控制如何在去噪窗口内松开与压住参考信息","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主基准与外部基准上的编辑准确与保留表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"首帧引导与注意力控制各自带来多少增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定窗口与长耗时限制了哪些部署前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Johns Hopkins University"],"name":"Wen Zhang"},{"affiliations":["Johns Hopkins University"],"name":"Jiacong Xu"},{"affiliations":["Johns Hopkins University"],"name":"Dingqiang Ye"},{"affiliations":["Johns Hopkins University"],"name":"Vishal M. Patel"}]
paper_digest_abstract_sha256: "f25b489aa72b0546757eff2f35334fa4e9106a2547635de992ff7e4ecb709970"
paper_digest_sidecars: {"citation.bib":{"sha256":"ef19a2a0c0da2b5b21d1958fedb1b4507731d08aacbf85066e6535515ff483c2","url":"/audio-research-portal/client/papers/2026-12-08/2612-08199/citation.bib"},"citation.json":{"sha256":"09a67f6c4f19f428d90c72f33b6a57a685ca1b9f10bc380ed3c7c96d04aead07","url":"/audio-research-portal/client/papers/2026-12-08/2612-08199/citation.json"},"citation.ris":{"sha256":"c4a0bce4ffa8f88f265fa8b7e8ab924b599c61ad171825007de0a6f77866f545","url":"/audio-research-portal/client/papers/2026-12-08/2612-08199/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"483a47e97b7e5086b56a1fc9a14303b63b688b11900b98f09bcfff941473f0d3","url":"/audio-research-portal/client/papers/2026-12-08/2612-08199/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b352471956581b408965b6b2977826492993b19b125145652d0baaac89d14e24"
paper_digest_api_reader_plan_sha256: "3b9474845d6ba27c7b22741b687abddf44de45e4f9e503b87096aee1606e0500"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5caff3f093295ff568b676bf8d4d1b7495178f4bb9f80a886e5d6ad7db335179"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "002e9d6ead2afa71dd63182ffd7406eaf258ef27a6f77d72f0125e1d19c284bc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a52735afacf10e19e76690b078b55d08de303c9ba493d66f38c7282bd7f1ae4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aee3fba02223bea9f509c4054d5130c3a18cc96e01ba748a3192d4fa7a1e8e0d"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 免训练智能体如何用注意力控制实现联合音视频编辑

> 英文题目：*[AVANT: Agentic Audio-Video Editing with Attention Control](https://arxiv.org/abs/2612.08199v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Wen Zhang：Johns Hopkins University
- Jiacong Xu：Johns Hopkins University
- Dingqiang Ye：Johns Hopkins University
- Vishal M. Patel：Johns Hopkins University

## 📌 核心摘要

**问题与瓶颈：** 联合音视频编辑以源视频 V 与其立体声音频 A 及自然语言指令 I 为输入，输出同步修改后的音视频对，4 秒至 10 秒片段需保持未编辑内容与视听一致。现有固定管线仅支持有限操作，对一模态隐含变更与多样化请求适应不足。端到端联合编辑依赖大规模配对音视频训练数据，构建成本高且覆盖有限。预训练联合生成模型如 MiniMax H3 虽具视听一致性，但文本提示与参考输入仅提供粗粒度控制，目标标记可自由注意无噪声参考标记，易复制源运动与源音频或整体重生成，导致改不准与保不住难以兼得。

**核心思路与方法架构：** 与直接以原指令驱动 MiniMax H3 的最接近基线相比，AVANT 保留其 Ref2VA 生成骨干不变，增量在于以智能体规划选择执行路径并以任务自适应注意力控制抑制冲突源信息，全程免训练。以 24 fps 视频与立体声音频为例，源信号经视觉 VAE 空间 16 倍时间 4 倍压缩与音频 VAE 40 Hz 编码，与文本标记 T、首帧条件 Fr 及目标标记 Vt、At 拼接为联合序列 X，在 50 个扩散变换器块中做联合自注意力去噪。规划器 GPT-6.1-sol 先依指令 I 与首帧 F0 判定 16 类任务并向感知模型 Qwen3-Omni 请求场景与语音上下文，再输出 H3 结构化提示 pH、首帧编辑指令 pF、分割提示 pM、音频工具指令 pA 与注意力配置 Sattn。执行时 GPT-Image-2.5 按 pF 重绘首帧以锚定外观，SAM3 按 pM 提供编辑区掩膜 M，注意力偏置仅作用于目标查询行，其中参考掩蔽用于晚期、选择性重加权用于全程、区域解耦用于早期，离屏声音增删绕过 H3 而调用 Stable Audio 3 生成后混音或 SAM Audio 分离后局部替换，音色转换则保留在 H3 内以参考掩蔽抑制源音色，所有基座与工具参数冻结，仅通过推理时注意力偏置引导生成。

**关键实验与核心代价：** 在自建 AVANT-Bench 的 265 个片段 16 项任务上，AVANT 在 8 项指标中 7 项高于所有可比方法，编辑准确率 Edit 为 0.775，高于 MiniMax H3 的 0.670，内容保留 Keep 为 0.840，高于次优 AVI-Edit 的 0.590，指令遵循率 IF 为 0.769，高于 MiniMax H3 的 0.548，仅音频质量 A-Qual 以 0.795 低于 AVI-Edit 的 0.810 位居第二。消融显示无首帧无控制时 IF 仅 0.386，同时加入首帧与注意力控制后 IF 达到 0.750，而视频保留 Keep-V 与音频保留 Keep-A 分别为 0.856 与 0.789，证实两者互补。外部 JAVEdit 基准上 AVANT 在 6 项中 5 项高于对照，未做基准特定调优。代价方面单片段平均耗时 11.7 分钟，中位 9.7 分钟，其中 MiniMax H3 占 88 % 约 10.8 分钟，托管规划与首帧编辑合计约 0.09 美元。30 名志愿者在 66 个视频分层子集上的盲评中 AVANT 在成功率、保真度与干净度均高于 MiniMax H3 与 AVI-Edit，与多模态大模型评判趋势一致，而常规音频质量仍依赖 Audiobox-Aesthetics 与 UTMOSv2 等神经代理指标。

**适用边界与深读导览：** 结论成立依赖 MiniMax H3 Ref2VA 参考流与 4 秒至 10 秒无黑边片段，对大幅纹理风格渐变、精细运动幅度与重叠声源分离仍会失效，论文以首帧风格随时间消退、跑步改走步不准与萨克斯残留为例明确承认。项目主页可对照试听目标声部高亮区与基线残留源音频差异，正文未提供可核对的听感数值之外的效果断言。欲深究偏置公式中权重与窗口选择、三种控制策略的路由表及分任务表现，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://kkwenz.github.io/AVANT/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/kkwenz/AVANT> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 联合编辑为何需要同时改画面与声音

视频与声音在真实片段中相互牵连，单独改画面而保留原声往往产生语义矛盾。论文把核心问题定义为根据自然语言指令同时生成编辑后视频与音频，既要执行指令指定的外观、动作、说话内容或声景变化，又要保留未提及的人物、背景与声音，并维持视听在语义与时间上的对应。指令常在一侧留下隐含变化，例如改变动作必然改变其声音，改变可见声源必然改变发声，固定流程难以从单句指令推断跨模态影响，这是联合编辑区别于纯视频编辑的关键难点。

现有路线呈现 3 类具体瓶颈。第一类是固定流程只支持少数操作，难以适应 16 种差异很大的编辑请求，对需要掩膜、配音或重定时的任务泛化不足。第二类是端到端联合模型依赖大规模成对音视频编辑数据，构造代价高且覆盖的操作有限，级联先改画面再配音的方式则只能事后对齐。第三类是精确控制不足，预训练生成模型仅靠文本提示与参考输入提供粗粒度条件，目标隐变量在去噪全程自由注意无噪声参考，容易原样复制源运动与源声音，或在大幅改动时丢弃参考重新生成。

为系统衡量上述矛盾，论文构建 AVANT-Bench 基准，任务分类直接决定后续评测口径与执行路径选择。该基准共包含 16 个任务与 265 个片段，时长集中在 4 s 至 10 s，多数取自已有评测切分并经人工校验，少量欠缺类型用 MiniMax H3 生成补充。分类覆盖静默物体、画外声音与可见声源等多类情形，联合编辑约占 60% 以突出跨模态协调。下表概括其 3 类划分与规模，是理解后续指标宏平均的前提。

| Category | Editing Tasks |
| --- | --- |
| Video-only 5×15 | Appearance & Style; Background Replacement; |
| Video-only 5×15 | Silent Object: Addition, Removal, Replacement |
| Audio-only 3×10 | Off-screen Sound: Addition, Removal; |
| Audio-only 3×10 | Voice Conversion |
| Joint AV 8×20 | Speech Content; Motion; Scene & Ambience; |
| Joint AV 8×20 | Speaker: Identity Swap, Appearance & Speech; |
| Joint AV 8×20 | Sound Source: Addition, Removal, Replacement |
| Total | 16 tasks, 265 clips |

表中视频编辑包含 5 个任务各 15 个片段，音频编辑包含 3 个任务各 10 个片段，联合音视频编辑包含 8 个任务各 20 个片段，合计 265 个片段。其中联合部分覆盖说话内容、运动、场景氛围、说话人身份与可见声源的增删替换，能够检验跨模态隐含变化的处理能力。片段选择要求无黑边、无跳切、编辑目标清晰，并排除重度重叠声源，以保证评测聚焦于编辑本身而非源质量差异。

### 智能体如何把一句话指令变成可执行编辑计划

与最近的联合编辑基线相比，AVANT 的实质增量在于完全免训练，冻结 MiniMax H3 生成器并用智能体动态编排工具。系统保留预训练模型的视听生成能力，替换固定执行路径为按任务选择首帧编辑、声音工具与注意力策略，信号规格上输出 24 fps 视频并经 50 步去噪。以下流程图展示从指令、首帧、源视频与源音频到编辑后输出的完整路径，是理解后续公式与执行分支的总览，请沿箭头观察规划、感知与执行三栏的汇合位置。

[![原论文 Figure 1：Overview of the AVANT pipeline.](https://arxiv.org/html/2612.08199v1/pipeline.png)](https://arxiv.org/html/2612.08199v1/pipeline.png)

*论文图 1：AVANT 总体流程，从指令与源片段经规划感知到首帧编辑与注意力控制的执行输出（原论文 Figure 1）。*

像素显示左侧输入栏给出雨林场景指令与室内雨景源片段，中间规划栏由 GPT-6.1-sol 规划器发出场景与实体请求，Qwen3-Omni 感知形成带时间轴的视听上下文，右侧执行栏用 GPT-Image-2.5 得到编辑首帧并送入 MiniMax H3。第一阶段规划先判定 16 类中的任务并提出感知需求，感知模型再补全全片音视频细节，其计算目标可用下式概括，其中 \(I\) 为指令，\(F_{0}\) 为首帧，\(k\) 为任务标签，\(p_{C}\) 为感知请求，\(C\) 为结构化上下文。

\[(k,p_{C})=\mathcal{P}_{\mathrm{plan}}^{(1)}(I,F_{0}),\qquad C=\mathcal{P}_{\mathrm{perc}}(V,A,p_{C}).\]

该式把难以直接处理的长视频理解拆为两次调用，先用首帧快速分类再用全片音视频补全细节，避免规划器被冗长输入淹没。若感知请求为空或任务误判，后续计划将缺少说话人与声源对应等关键证据，导致跨模态隐含变化被遗漏。输出的 \(k\) 决定启用哪些工具，\(C\) 则携带场景、语音转写与实体声音耦合关系，直接作为第二阶段规划的条件。第二阶段把任务、上下文与首帧综合为可执行计划，其目标与符号如下，其中 \(p_{H}\) 为生成器结构化提示，\(p_{F}\) 为首帧编辑指令，\(p_{M}\) 为分割提示，\(p_{A}\) 为音频工具指令，\(S_{attn}\) 为注意力控制配置。

\[E=\mathcal{P}_{\mathrm{plan}}^{(2)}(I,F_{0},k,C)=(p_{H},\,p_{F},\,p_{M},\,p_{A},\,S_{\mathrm{attn}}),\]

该计划是任务相关的稀疏向量，大部分任务只填充所需分量其余置空，若全部置空则退化为直接生成。若 \(p_{F}\) 非空则首帧被编辑为目标外观，若 \(S_{attn}\) 非空则去噪中压制参考信息。以 1 s 片段为例，24 fps 视频经视觉编码器在时间上压缩为约 6 个隐单元，立体声音频经音频编码器变为每声道 40 Hz 隐序列，与文本 \(T\)、首帧条件 \(F_{r}\) 拼接为联合序列。目标视频音频隐变量从噪声出发经 50 步去噪解码为输出，参考隐变量全程无噪声并作为注意力来源，未披露的具体通道数原文未说明。

### 注意力控制如何在去噪窗口内松开与压住参考信息

执行阶段由 MiniMax H3 在参考引导下再生全片，其输入包含源视频 \(V\)、源音频 \(A\)、结构化提示 \(p_{H}\)、编辑首帧 \(\hat{F}_{0}\)、控制配置 \(S_{attn}\) 与掩膜 \(M\)。当 \(p_{F}\) 为空时 \(\hat{F}_{0}\) 即等于原首帧，纯音频编辑则绕过该生成器直接混音或分离。静态外观类任务仅用首帧引导，运动任务仅用注意力控制，耦合任务两者并用。生成目标是输出编辑后视频 \(\tilde{V}\) 与音频 \(\tilde{A}\)，对应关系如下，\(G_{H3}\) 表示冻结的生成器映射。

\[(\tilde{V},\tilde{A})=G_{\mathrm{H3}}\big(V,A,p_{H},\hat{F}_{0};\,S_{\mathrm{attn}},M\big),\]

该式表明首帧提供目标外观锚点，参考流提供未编辑内容的细节约束，提示提供语义方向。若参考过强则运动与声音被原样复制，若完全丢弃参考则背景与机位被重新生成。注意力控制正是在此权衡处施加轻量偏置，只改目标查询行的对数几率而不更新模型权重。下图对比 3 种控制在查询与键矩阵上的作用位置与全程、早期、晚期窗口，请先看左侧冻结的 50 个 DiT 块与右侧三栏中增强、压制与屏蔽的图例区分。

[![原论文 Figure 2：Attention control mechanism.](https://arxiv.org/html/2612.08199v1/attention_control.svg)](https://arxiv.org/html/2612.08199v1/attention_control.svg)

*论文图 2：三种注意力控制对目标查询行的缩放方式与早期全程晚期窗口划分（原论文 Figure 2）。*

像素显示参考屏蔽在晚期阻断目标音频对参考音频的注意，选择性重加权在全程增强目标视频引导并减弱参考音频，区域解耦在早期仅断开编辑区域与参考的联系。底部色带标示控制生效的步程区间，箭头粗细与叉号区分增强、减弱与屏蔽，查询行仅涉及目标视频音频。这种按窗口缩放注意力对数几率的机制可用下式概括，其中 \(l\) 为块索引，\(s\) 为去噪步，\(B^{(s)}\) 为偏置，\(w_{ij}\) 为缩放系数。

\[\begin{aligned} \displaystyle\mathrm{Attn}^{(l,s)} \displaystyle=\operatorname{softmax}\!\left(\frac{Q^{(l,s)}K^{(l,s)\top}}{\sqrt{d}}+B^{(s)}\right), \\ \displaystyle B^{(s)}_{ij} \displaystyle=\begin{cases}\log w_{ij},&s_{\mathrm{start}}\leq s\leq s_{\mathrm{end}},\\ 0,&\text{otherwise},\end{cases} \end{aligned}\]

Softmax 前加 \(\log w_{ij}\) 等价于将注意力权重乘以 \(w_{ij}\) 后再归一化，\(w_{ij}\) 为 0 时完全阻断，为 1 时保持不变，大于 1 时增强。控制仅作用于目标查询行并限于设定窗口，窗口外偏置为 0。若窗口过宽则非目标内容易被改写，若过窄则编辑信号不足。下游据此实现 3 种策略，参考屏蔽取 \(At\) 对 \(Ar\) 置 0 并用于晚期 50% 至 100% 步程，选择性重加权取 \(\alpha\) 为 4 与 \(\beta\) 为 0.25 全程作用，区域解耦对编辑区 \(Vt^{R}\) 置 0 并在早期 0% 至 25% 步程衰减音频注意，未披露的空间维度原文未说明。

### 主基准与外部基准上的编辑准确与保留表现

#### 评测口径与公平性前提

评测采用 4 个传统信号指标与 4 个多模态大模型评判的组合口径，编辑准确、内容保留、音频质量与同步分别用几何平均聚合，指令遵循、保留、视觉质量与视听一致在 0 至 1 归一化。所有方法接收相同源片段与原始指令，基线使用官方实现与默认设置，MiniMax H3 与 AVANT 共享同一检查点与 50 步去噪，结果在任务间宏平均并在 3 个随机种子上平均。输出均为 24 fps，同步仅在含说话片段计算。下表为 AVANT-Bench 上的主结果，数值越大越好，AVANT 在 8 项中有 7 项领先。

| Method | Conventional Metrics Edit | Conventional Metrics A-Qual | Conventional Metrics Keep | Conventional Metrics Sync | MLLM-as-a-Judge IF | MLLM-as-a-Judge Pres | MLLM-as-a-Judge Cons | MLLM-as-a-Judge V-Qual |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| InstructAV2AVSIGGRAPH Asia’26 | 0.434 | 0.400 | 0.417 | 0.621 | 0.344 | 0.631 | 0.761 | 0.650 |
| AVI-EditCVPR’26 | 0.512 | 0.810 | 0.590 | 0.922 | 0.357 | 0.709 | 0.816 | 0.730 |
| UniAVCarXiv’26 | 0.608 | 0.645 | 0.477 | 0.937 | 0.485 | 0.754 | 0.778 | 0.686 |
| MiniMax H3 | 0.670 | 0.717 | 0.248 | 0.907 | 0.548 | 0.629 | 0.864 | 0.899 |
| AVANT | 0.775 | 0.795 | 0.840 | 0.938 | 0.769 | 0.808 | 0.879 | 0.930 |

表中 AVANT 在编辑准确 0.775、内容保留 0.840、指令遵循 0.769 等 7 项居首，仅音频质量 0.795 次于 AVI-Edit 的 0.810。相对最强基线的增益集中在保留与指令遵循，分别高出 0.250 与 0.221，而共享主干的 MiniMax H3 保留仅 0.248，说明注意力控制与首帧引导补齐了跟随指令与保留细节的短板。传统指标依赖 CLIP 方向、Audiobox 美学等神经代理而非人工平均意见分，大模型评判同样非人工听测，人工验证见后。下表为外部 JAVEdit 基准的独立协议结果，用于检验泛化。

| Method | V-Qual† | A-Qual† | AV-Sync | IC | V-Fidelity | AV-Quality |
| --- | --- | --- | --- | --- | --- | --- |
| InstructAV2AVSIGGRAPH Asia’26 | 0.056 | 1.585 | 0.161 | 3.269 | 4.043 | 3.495 |
| AVI-EditCVPR’26 | 0.060 | 2.314 | 0.262 | 3.720 | 3.994 | 3.798 |
| UniAVCarXiv’26 | 0.055 | 2.233 | 0.244 | 4.247 | 4.258 | 3.628 |
| MiniMax H3 | 0.057 | 2.351 | 0.343 | 4.141 | 4.298 | 3.925 |
| AVANT | 0.059 | 2.399 | 0.383 | 4.385 | 4.374 | 4.011 |

该表列出外部 JAVEdit 基准在 6 项独立定义指标下的对比，数值越大越好，视频质量与音频质量沿用该基准自有定义而非 AVANT-Bench 口径。AVANT 在音频质量 2.399、同步 0.383、指令依从 4.385、视频保真 4.374 与视听质量 4.011 共 5 项居首，仅视频质量 0.059 次于 AVI-Edit 的 0.060。MiniMax H3 与 UniAVC 等基线在部分指标接近，但在同步与依从上仍有差距，表明 AVANT 未经针对性调优即保持领先，优势可迁移到不同任务划分与评价体系。

#### 跨基准泛化与定性人工验证

定性对比进一步显示基线常保留土豆形状或方块转动等源运动，而 AVANT 能替换为法棍并更新切割声，体现跨模态协同而非事后对齐。下图左右 2 例分别对应食物替换与动作停止指令，上方给出原始文字指令，白色虚线框标示目标声音区间，各行依次对比源片段与不同方法的画面与频谱，请重点对比目标区间内声音纹理与画面动作是否同步变化。

![原论文 Figure 4：Qualitative comparison on joint audio-video editing.](/audio-research-portal/images/papers/2612.08199/figure-3-80ccfc50406e924a.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 4）

*论文图 3：两组联合编辑定性对比，各行画面与下方频谱中虚线框标示目标声音（原论文 Figure 4）。*

像素显示 InstructAV2AV、AVI-Edit 与 UniAVC 在 2 例中基本复制源运动与源声谱，右侧黑色缺失段反映音频未更新，MiniMax H3 虽完成物体替换却在第二例重生新镜头丢失原机位，AVANT 则保留视角与布局并同步更新声音。为验证自动指标与人眼的一致性，论文在 16 个任务分层抽取 66 个片段，由 30 名志愿者盲评，每结果经 3 人独立打分。下图展示成功、保真与干净三项通过率，数值越大越好，请先看横轴 0.4 至 1.0 与三行中 AVANT 在最右侧的位置。

[![原论文 Figure 7：Human Evaluation Results. Human ratings of AVANT and two baselines on a task-stratified subset of…](https://arxiv.org/html/2612.08199v1/user_study.svg)](https://arxiv.org/html/2612.08199v1/user_study.svg)

*论文图 6：66 个片段人工盲评的成功保真干净三项通过率，数值越大越好（原论文 Figure 7）。*

像素显示 AVANT 在成功 0.971、保真 0.902、干净 0.956 均领先，MiniMax H3 的干净率为 0.913，接近 AVANT，成功率 0.712 和保真率 0.650 则较低。AVI-Edit 的成功率为 0.380，保真率为 0.682。原文除 3 个随机种子平均外未报告方差与置信区间，听测未给置信区间但每结果 3 人评定可部分缓解偶然性。原文完整 Table 4（本精简表未列出）另报告去除音频后的视频专用对比，AVANT 在 5 项均居首，表明联合能力未损害视觉质量，附录分任务表还显示运动保留与画外移除等任务仍偏低。

### 首帧引导与注意力控制各自带来多少增益

消融聚焦参考屏蔽与选择性重加权所涉任务，固定其他工具以分离首帧编辑与注意力控制的贡献。指标沿用指令遵循与视频音频保留的模态细分，其中保留视频用 DINOv2 与 LPIPS，保留音频用 CLAP 与说话人相似度。控制时机按早期 0% 至 25%、中期 25% 至 50% 与晚期 50% 至 100% 划分，全程为 0% 至 100%。下表展示 4 种组合的对比，完整方法在指令遵循 0.750 居首。

| First Frame | Attention | IF | Keep-V | Keep-A |
| --- | --- | --- | --- | --- |
| ✗ | ✗ | 0.386 | 0.714 | 0.898 |
| ✓ | ✗ | 0.595 | 0.943 | 0.794 |
| ✗ | ✓ | 0.719 | 0.827 | 0.812 |
| ✓ | ✓ | 0.750 | 0.856 | 0.789 |

表中两者单独使用均较无控制的 0.386 明显提升指令遵循，注意力单独达 0.719，首帧单独达 0.595，叠加达 0.750。首帧主要将视频保留推至 0.943，锚定场景防止重生，无控制时音频保留 0.898 最高但指令遵循最低，反映其常原样复制源声。控制时机消融表明参考屏蔽宜晚期，选择性重加权需全程，区域解耦宜早期，中晚期控制对运动改动渐弱，动机是早期决定布局而晚期细化外观。

重加权系数取目标视频 4 与参考音频 0.25 为最佳权衡，过小导致复制源声，过大则扩散至非目标区损害保留，极端屏蔽触发音频重生丢失非目标内容。原文完整 Table 11（本精简表未列出）中区域解耦音频衰减显示 \(\beta\) 为 0.25 时音频指令遵循 0.594 最优，\(\beta\) 为 0 或 1 时分别降至 0.489 与 0.478。缺失的消融包括感知上下文各字段与规划器分类误差的端到端影响，原文仅报告分类准确率而未剔除感知后重测。

### 固定窗口与长耗时限制了哪些部署前提

#### 前提与适用边界

当前结论成立依赖若干前提，生成器固定为 MiniMax H3 的参考引导模式并冻结权重，片段时长限制在 4 s 至 10 s，最短 4 s 来自主干约束。注意力窗口、重加权系数与掩膜均按任务固定，未随样本自适应。原文完整 Table 10 报告规划器分类在多数任务达 100.0%，但在说话人外观与声源替换任务降至 70.0%，运动任务为 85.0%，声源增加为 95.0%，无声物体替换为 93.3%，误差会向下游传递。同步指标仅适用于含人脸片段，源本身不同步的片段被排除，结论不覆盖长片与多跳切情形，跨基准泛化也只在既有短片集合上得到验证。

#### 执行分工与注意力调度

执行过程分为感知支撑规划与按路执行两个阶段，规划器分两次调用，先依据指令与首帧确定任务类别并提出感知需求，再结合带时间戳的场景、语音与可见实体发声对应关系形成完整计划，计划内含生成提示、首帧编辑指令、分割提示、音频工具指令与注意力配置。感知模型负责全片场景报告，涵盖场景概要、机位运动、硬切时刻与音乐遮挡备注，实体条目区分不同个体并给出分割短语、位置跨度与外观属性，声音条目区分语音效果音乐与环境并记录可听跨度与响度，实体声音配对再标注弱关联语义同步与因果等耦合强度，语音精细时刻与主体轨迹由专用工具补充。

生成器把文本、首帧条件、参考视频音频与待解码目标视频音频编码为联合序列，目标侧从随机噪声起步去噪，参考侧全程保持无噪声，每一步都在 50 个变换块内做联合自注意。控制不改动模型权重，仅在目标查询行上叠加偏置，在窗口内以对数权重缩放参考到目标的信息流，取零即阻断，取一即保持，窗口之外偏置为零。编辑区域由分割掩膜下采样到词元网格得到，只断开区域内联系，其余部分仍受参考引导。

感知侧以场景报告为骨架，镜头切分给出硬切时刻，语音活动检测与转写给出分段文本，声纹聚类给出说话人归属，分割与跟踪给出主体在时间上的位置，报告只写真实可见可听内容。第二阶段规划器据此按任务取舍字段，无需字段置空，首帧编辑指令与生成提示描述同一新增外观，保留部分点名人物姿态、物体、背景、光照与构图保持不变，避免虚构片段事实。

注意力调度只作用于目标查询行并覆盖全部 50 个变换块，在去噪步窗口内通过偏置缩放参考到目标的信息流，前半程对控制时机最敏感处分为各占 25% 的早期与中期，后半程记为后期。参考掩蔽在 50–100% 后段阻断目标音频对参考音频的注意，促使生成音频跟随已编辑画面。选择性重加权在 0–100% 全程将目标视频权重放大至 4，将参考音频权重衰减至 0.25，在保留非目标声音的同时增强画面引导。区域解耦在 0–25% 前段仅将编辑区域内目标视频与参考视频音频断开，目标音频同步衰减至 0.25，待运动确立后再恢复参考注意以取回外观细节。

任务路由据此固定搭配，静态外观与背景类只用首帧引导，耦合的视听编辑叠加掩蔽或重加权，运动编辑仅用区域解耦，纯音频增删绕过生成器直接混音或分离残差替换，音色转换则在生成器内以掩蔽压制源音色。这种分工解释了主实验的增益来源，消融显示无首帧无控制时指令遵循仅 0.386，单加首帧升至 0.595，单加控制升至 0.719，两者叠加达 0.750，视觉保留亦从 0.714 升至 0.856，首帧主要锚定场景防止重绘，非目标音频保留虽略有回落但仍接近 0.789。

#### 代价与短板对照

失效案例揭示 3 类典型问题，大幅纹理风格随时间衰减并回退为源外观，输出初段跟随已编辑首帧而后逐渐回到源外观。运动编辑能偏离源动作却难以精确指定新动作，例如小狗停止翻滚后改为行走而非按令奔跑。重叠声源受分离质量限制而残留目标声，例如与背景音乐重叠的萨克斯声未能完全去除。附录分任务结果中运动内容保留仅 0.382，画外移除指令遵循仅 0.400，表明动作与弱可见声源仍是短板，纹理时变衰减也与首帧引导随步数减弱有关。

部署代价方面，平均 5.3 s 片段在单张 NVIDIA B300 上需 11.7 min，中位 9.7 min，其中生成器占 88%，单次调用平均 10.8 min，规划感知与工具准备合计约 1.3 min。联合编辑达 14.7 min，5 s 片段中位 8.0 min，9 s 至 10 s 片段增至 23 min，绕过生成器的纯音频增删仅 1.5 min。上述耗时均按 50 步去噪与 24 帧每秒输出计量，时长增加时生成时间陡增，说明当前效率边界与主干重绘整片的开销直接相关。

接口成本仅涉及规划与首帧编辑，其余本地运行，GPT-6.1-sol 每片段约 0.047 美元，GPT-Image-2.5 每次约 0.054 美元且 71% 片段调用，折合每片段约 0.040 美元，合计每片段约 0.09 美元，265 个片段约 23 美元。复现核对上，代码仓库当前可用并附部分说明，项目页为论文提及的第三方展示，附录给出超参与基线设置但未披露视频音频编码的具体通道维度。建议在短片精修与联合配音场景优先试用，对长时与强重叠声源任务预留人工检查，试听时可对照项目页示例观察目标声是否跟随画面更新。

当前窗口、系数与区域掩膜均按任务固定，未随样本自适应，掩蔽宜后段、重加权宜全程、解耦宜前段的分工来自消融差异，样本级自适应仍待探索。重绘整片的开销决定了效率边界，最短时长约束与长片陡增耗时均继承自主干，复现需对齐 50 步去噪与 24 帧每秒的计时口径，短片精修可优先验证，强重叠声源与大幅时变纹理仍需预留人工检查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出视频为 24 fps，视觉编码空间压缩 16 倍时间压缩 4 倍，音频编码按左右声道分别处理并以 40 Hz 编码，生成去噪共 50 步，评测片段时长 4 s 至 10 s 平均 5.3 s，同步指标评测前将 24 fps 输出重采样至 25 fps 并保持时长与声音不变，同步测量取最长人脸轨迹的绝对偏移并以帧为单位记录，存在源视频已失同步的片段予以排除，视频保真比对采样 16 对帧并经裁剪缩放与相似变换对齐，音频质量以生成前后感知质量分之差衡量，音频保留以相似度转写错误率与说话人相似度衡量，原文未披露采样率与码率细节
- **训练与评测数据**：免训练框架无模型训练阶段，评测主体为 AVANT-Bench 共 265 个片段覆盖 16 个任务，其中纯视频 5 个任务每任务 15 段纯音频 3 个任务每任务 10 段联合音视频 8 个任务每任务 20 段并占约六成，245 段取自 JAVEditBench-150 与 AVE-Compass 及 InsAVE-80K 的评测划分并经人工筛选去重与对齐校验，筛选要求时长 4 s 至 10 s 且无黑边且视觉任务无镜头切换且同一片段不重复使用且编辑目标可辨认且排除重叠声源严重片段，所有指令保留或改写后经人工核对片段与指令对齐及任务归属，另为全局风格与画外旁白及跨语配音等欠缺任务补采 20 段由 MiniMax H3 生成，外部泛化另在 JAVEdit 150 段 5 类上按原协议评测，任务定义与来源统计见附录
- **算力与训练耗时**：本地运行使用单张 NVIDIA B300 GPU，AVANT-Bench 平均每片段 11.7 min 中位 9.7 min，其中 MiniMax H3 生成占约 88 % 且单次调用平均 10.8 min，智能体规划感知与工具准备合计约 1.3 min，联合音视频编辑平均 14.7 min 而绕过生成器的纯声音增删平均 1.5 min，5 s 片段中位 8.0 min 而 9 s 至 10 s 片段增至 23 min，平均片段时长为 5.3 s 且生成耗时随片段时长明显增长，原文未披露训练硬件因无训练阶段
- **核心超参数与配置**：生成器去噪 50 步并含 50 个 DiT 块，注意力控制施加于全部块的目标查询行且仅调制参考至目标的信息流，参考屏蔽将目标音频对参考音频权重设为 0 并仅用于去噪后半段 50% 至 100%，选择性重加权全程 0% 至 100% 将目标音频对目标视频放大至 4 并将对参考音频衰减至 0.25，区域解耦仅在早期 0% 至 25% 将编辑区目标视频对参考视频与音频解耦为 0 并将目标音频对参考衰减至 0.25，编辑区掩膜由 SAM3 生成并下采样至词元网格，规划器为 GPT-6.1-sol 感知为 Qwen3-Omni-30B-A3B-Instruct 首帧编辑为 GPT-Image-2.5，输出帧率为 24 fps
- **推理速度与部署开销**：平均每片段 11.7 min，其中规划器与首帧编辑使用托管接口，其余感知分割分离与生成均本地运行，GPT-6.1-sol 规划与提示生成约 0.047 美元每片段，GPT-Image-2.5 单次约 0.054 美元且约 71% 片段调用折合平均约 0.040 美元每片段，合计接口约 0.09 美元每片段，265 个片段合计约 23 美元且不含本地 GPU 成本，本地耗时主要来自生成器单次约 10.8 min 的去噪过程，纯声音路径无需调用生成器因而显著更快
- **开源产物与协议状态**：随文给出代码仓库链接并附部分说明文档，项目页为论文提及的第三方展示页，生成器沿用论文所述 MiniMax H3 参考编辑检查点且未经微调，感知分割与声音生成分离沿用既有模型与官方实现及默认推理设置，代码链接本次核验可达而说明文档完整度为部分，基线均采用官方实现与发布检查点及默认推理设置并输入相同源片段与未改写指令，附录含生成器结构感知上下文提示模板工具路由音频编辑超参与基线设置
- **附录与补充材料要点**：附录含 MiniMax H3 编码器与变换器结构感知上下文四类字段两阶段规划器提示与 MiniMax H3 六段提示结构，各任务工具路由与注意力策略对应关系，纯音频增删改与音色转换执行细节，生成器设置与三类注意力窗口权重取值，基线六类任务检查点选择与掩膜说明，AVANT-Bench 构造筛选标准与常规指标锚点及几何平均聚合方式，分任务结果效率成本分类准确率区域解耦音频权重消融人评采样清单与三类失效案例，失效包括大幅纹理随时间回退与动作控制不够精确及重叠声音分离残留，未来方向包括适配更多联合生成主干与按样本自适应调整窗口权重掩膜及更精细的重叠声源编辑

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.08199v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以冻结骨干上目标查询偏置公式与晚期全程早期三阶段窗口实现任务自适应注意力控制，机制可验证。

- 核心优势：在AVANT-Bench上7项高于全部对照且Keep达0.840，直接消融IF由0.386升至0.750，外部JAVEdit5项领先。

- 核心优势：30名志愿者在66个视频分层子集上每结果3人盲评，成功率保真度干净度均高于基座与对照且趋势一致。

- 主要短板：常规音频质量依赖Audiobox-Aesthetics与UTMOSv2等神经代理指标，人工听测仅报告趋势图无具体数值与置信区间。

- 主要短板：规划器在说话人外观加语音与声源替换上分类准确率仅70.0%且运动为85.0%，并承认风格消退与重叠声残留及4秒时长依赖。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
