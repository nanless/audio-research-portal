---
title: "Smorph: Playable Sound Morphing with Diffusion Models"
date: 2026-12-15
draft: false
description: "针对扩散形变中节奏与音高随音色一起漂移的问题，斯莫夫以结构引导的组合引导在三类形变中提升结构与来源保持，并以预计算样本库实现可演奏控制，代价是部分设置下目标靠近与质量回落。"
tags: ["扩散模型", "人类参与评测", "多模态学习", "音频编辑", "音频生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构锚定的可演奏声音形变：保住行为再换音色"
paper_digest_original_title: "Smorph: Playable Sound Morphing with Diffusion Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-370"
paper_digest_workbench_source_sha256: "f91dc188111082ae25f1ea178863125fc52965ea69c62ecf09d82ca77164c2e1"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_370.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1WGqBS6BBTkrCLI-iQhrwX6X1xQ5iwspp&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对扩散形变中节奏与音高随音色一起漂移的问题，斯莫夫以结构引导的组合引导在三类形变中提升结构与来源保持，并以预计算样本库实现可演奏控制，代价是部分设置下目标靠近与质量回落。"
paper_digest_reader_sections: [{"heading":"保住行为再换音色为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"结构锚定与音色混合的组合引导总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可演奏画布、一秒张量流与免训练边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本到文本形变的结构保持与目标靠近","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"从真实录音出发时部分加噪与嵌入条件的分工","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"音乐人试用、开放挑战与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Northwestern University, Evanston, IL, USA"],"name":"Annie Chu"},{"affiliations":["Adobe Research, San Francisco, CA, USA"],"name":"Hugo Flores García"},{"affiliations":["Adobe Research, San Francisco, CA, USA"],"name":"Johannes Imort"},{"affiliations":["Adobe Research, San Francisco, CA, USA"],"name":"Oriol Nieto"},{"affiliations":["Northwestern University, Evanston, IL, USA"],"name":"Bryan Pardo"},{"affiliations":["Wizdom Music, New York, NY, USA"],"name":"Jordan Rudess"},{"affiliations":["Adobe Research, San Francisco, CA, USA"],"name":"Prem Seetharaman"},{"affiliations":["Adobe Research, San Francisco, CA, USA"],"name":"Justin Salamon"}]
paper_digest_abstract_sha256: "3a02f371d1a04824f4c848e6f9eb17d186447d7dfbec11dcb58f298fbc4d0208"
paper_digest_sidecars: {"citation.bib":{"sha256":"3094113fa6bfe0fc2a81064cd44731bc2b235f9342bb80c7b92d4b333381bc5c","url":"/audio-research-portal/client/papers/2026-12-15/conference-b4f6e4024dc2de8ea00a46c4/citation.bib"},"citation.json":{"sha256":"a6627621b9e1b7f10e798d7750203bead94c4483254df5a15515fa0461bb05ad","url":"/audio-research-portal/client/papers/2026-12-15/conference-b4f6e4024dc2de8ea00a46c4/citation.json"},"citation.ris":{"sha256":"4c8a765155483fa97a2f510eb9e6b22c5c5b7b3b1d3b28235fd6616e5a003306","url":"/audio-research-portal/client/papers/2026-12-15/conference-b4f6e4024dc2de8ea00a46c4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a3bacf7e5e896317413cfef88ddddcd273a617b70d79ebb1e449beeba1a5e3f3","url":"/audio-research-portal/client/papers/2026-12-15/conference-b4f6e4024dc2de8ea00a46c4/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-370"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_370.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1WGqBS6BBTkrCLI-iQhrwX6X1xQ5iwspp&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "eec305e95cab989b315793911e20b5d566b5f5c01ef4b4d35cb4af05689323c2"
paper_digest_api_reader_plan_sha256: "87b86f145cc477d7f8549db87b8f6178190678b6984605a6e749198182539562"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "abc49748e470eb18e51de714df2a03c7c4a3281fed53fcb268a22419dcf03b5b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9b06071791fa65065633a48eb099b4b65341a9fbb9ee646503640b606c55fc9d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b20f7bd648866a510c4adb4a8aab4fc0c3eac9f5a3cebf68a550899f49aa4303"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "eb88922c0524bd8c17a4da61604c91dbd9965de32844d83e39bfc992db7ca9b8"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-generation","label":"音频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 结构锚定的可演奏声音形变：保住行为再换音色

> 英文题目：*Smorph: Playable Sound Morphing with Diffusion Models*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-370`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_370.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1WGqBS6BBTkrCLI-iQhrwX6X1xQ5iwspp&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.9/10 | 技术严谨 6.8/10 | 实验充分 6.9/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Annie Chu：Northwestern University, Evanston, IL, USA
- Hugo Flores García：Adobe Research, San Francisco, CA, USA
- Johannes Imort：Adobe Research, San Francisco, CA, USA
- Oriol Nieto：Adobe Research, San Francisco, CA, USA
- Bryan Pardo：Northwestern University, Evanston, IL, USA
- Jordan Rudess：Wizdom Music, New York, NY, USA
- Prem Seetharaman：Adobe Research, San Francisco, CA, USA
- Justin Salamon：Adobe Research, San Francisco, CA, USA

## 📌 核心摘要

**问题与瓶颈：** 声音变形要求从一个声音身份连续过渡到另一个身份，输入为文字描述或音频示例定义的源端与目标端，输出为一条可导航的中间声音轨迹，音乐使用中还希望节奏、时值包络与音高走向等高层时间结构保持稳定而音色身份发生变化。已有基于扩散模型的变形路线把时间结构与音色身份纠缠在一起，同时改变两者，导致节奏与音高随音色漂移，而基于对数梅尔距离的重参数化只能在纠缠路径上重分布采样点。经典分析合成多限于有音高声音且缺文字控制，变分自编码器类神经合成限于预学习类别，风格迁移与结构条件生成多输出单点结果而非可扫动的变形轨迹。

**核心思路与方法架构：** 与多提示词分类器无关引导基线相比，本文保留同一扩散变换器基座与时变控制注入，只把引导改写为分层两轴组合，结构项相对无条件预测计算，音色混合项相对结构条件预测计算。沿单条样本看，4 s 的 48 kHz 单声道输入经 KL 正则的 DAC-VAE 压缩为 40 Hz 的 1536 维隐序列，CREPE 提取的基音轮廓或均方根幅度包络 RMS 作为结构信号 cS，冻结的 FLAN-T5-XXL 文本编码或仅用音频头的 FLAM 音频嵌入作为端点条件，去噪速度场为 \(\tilde{v}_t(\alpha)=v_{\emptyset}+s_S(v_S-v_{\emptyset})+s_T\sum_i w_i(\alpha)(v_i-v_S)\)，其中 \(v_{\emptyset}\) 为全无条件预测，\(v_S\) 为仅结构条件预测，\(v_i\) 为结构加第 i 个提示词条件预测，\(s_S = 1.0\) 与 \(s_T = 3.0\) 分别控制结构与文本强度，双端点时 \(w_1 = 1-\alpha\) 与 \(w_2 = \alpha\) 且 \(\alpha \in [0, 1]\)，多端点时权重为单纯形向量，音频到 X 模式再以 SDEdit 方式从源隐变量前向加噪后的 \(z_{tstart}\) 启动去噪，变形全程免训练。推理在 T = 24 步的 DPM++2M SDE 与 Karras \(\sigma\) 调度下完成，双端点每步需 4 次前向，可单批并行，交互时预计算 N = 25 个点的 8 s 声音库并以等功率双线性交叉淡化实现连续扫动，音高类乐器固定在如 C3 条件后做实时重采样变调。

**关键实验与核心代价：** 在 100 对源目标、每条轨迹 N = 21 个采样点、4 s 片段的评测下，Clotho-Clotho 动态事件 RMS 控制的提示词到提示词变形中，smorphe 的联合分数 Sctrl×Smtgt ↑ 为 0.522，高于无显式结构控制的 CoA 的 0.316，而净目标迁移量 ΔFLAM ↑ 为 0.359，低于 CoA 的 0.415，呈现更保守的目标走向。在 NSynth-NSynth 定音单音音高控制下，smorphi 的联合分数为 0.073，高于 CoA 的 0.005。在 Drumset-Clotho 鼓组到日常纹理的音频到提示词变形中，smorph 的 mel-L1 ↓ 为 1.418，低于 SDEdit 的 2.115，Sctrl ↑ 为 0.732，高于 SDEdit 的 0.443，源保持更强，但平滑度 Smtgt ↑ 为 0.743，低于 SDEdit 的 0.807，属轨迹平滑性上的退化侧证据，且音频质量 KAD ↓ 为 6.822，高于 SDEdit 的 5.512，质量更差。在 Drumset-Clotho 的音频到音频比较中，SDEdit+FLAM 的 mel-L1 为 1.498，低于 FLAM→FLAM 的 2.066，KAD 为 6.889，低于 FLAM→FLAM 的 8.104。

**适用边界与深读导览：** 结论成立依赖以 RMS 与基音轮廓代理高层时间结构、固定音高加实时重采样的乐器化假设以及预计算声音库加交叉淡化的准实时交互，尚非低于 100 ms 的流式扩散，训练混合与 KAD 参考含未公开自有数据，提示词以英文与特定制作习惯为主，6 人音乐人研究为探索性主题分析。演示页 smorphspace.github.io 可对照试听结构锚定与无锚定的包络差异。深读宜核查显式锚定在时间不一致声音上增益最大但压缩目标区间的权衡，SDEdit 隐变量初始化与纯嵌入条件在源保持与质量上的分工，以及 sS 小于 sT 的强度取舍如何避免结构信号压制语义转向。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/crowsonkb/k-diffusion> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 保住行为再换音色为何困难

#### 演奏需求与声音拆分

声音形变的目标是生成一串中间声音，让听感从一个端点平滑过渡到另一个端点。音乐人希望过渡过程是可演奏的，例如固定音高把铜管质感连续拧成弦乐质感，或保持节奏型让打击质感逐渐带上日常环境声的色彩。原文把声音拆成两个意图，行为指声音如何随时间组织，包括节奏、包络起伏与音高走向，身份指声音听起来像什么，包括乐器类别与纹理质地。固定前者而变化后者，就得到可来回导航的音色轴。

这种需求来自常见的创作链条，先有语义想法，再找录音参照，最后手工改造。论文举例说，制作人可能从一段锣声出发，希望它更尖锐、更具打击感，于是混入清脆的敲击声。理想的工具应当同时接受自然语言与录音作为端点，并允许演奏者在保持手势与节奏稳定的前提下，在端点之间流畅移动，而不是每次只生成一个孤立结果。

时间结构的载体在原文中被具体化为均方根（RMS）包络与基频轮廓两类时变信号，前者刻画响度起伏，后者刻画音高走向。结构参照可以自引导产生，即先用来源提示生成参照再提取信号，也可以外部引导产生，即由用户另给一段录音并从中提取。这两种来源只改变参照的出处，不改变后续引导方程的形式，同一参照会在全部去噪步中保持固定，从而约束整条轨迹的时间组织。

#### 已有路线的缺口

经典形变多用分析合成与特征插值，缺少文本控制，且主要适用于有音高声音。波形网络风格与变分自编码器风格的神经合成能覆盖更广的声音类别，但仍受限于预先学好的固定音色集合，难以接受任意新提示。风格迁移与音色迁移虽然区分了行为与身份，也能实现单次转换，却只给出一个终点结果，没有给出可在端点之间反复进入的轨迹。

近期文本到音频扩散模型用提示插值生成轨迹，但把包络与音色纠缠在一起。两类文本条件插值会同时改变时间结构与音色身份，音频端点插值再按对数梅尔距离重排采样点，也只能重新分布纠缠路径上的点，无法把漂移的节奏拉回来。结构条件生成虽然能按草图控制时间组织，但同样只产出单次生成，缺少语义连贯的中间序列。

去噪过程本身具有分工，早期高噪声阶段决定粗结构，后期低噪声阶段打磨纹理细节。从部分噪声出发的编辑做法以起点噪声水平兼作形变参数，起点越靠近纯噪声则来源细节保留越少，起点越靠近来源则目标走得越近。原文的结构引导在此时起到锚定作用，即使起点噪声较强，时间组织仍被拉住，从而拓宽可用区间。音频目标以全局嵌入替换文本向量，计算形式保持不变。需要区分的是，形变阶段免训练，基座扩散变换器与文本编码器仍是预先训练好的，两者不可混为一谈。

#### 输入输出与判据

为此，输入与输出被定义为多模态可组合的。来源与目标可以是文本提示或录音，结构可以是另一段录音提取的均方根（RMS）包络或基频轮廓，也可以先用来源提示生成参照再提取。在客观设计中，双端点轨迹常用 21 个样本覆盖形变参数 \(\alpha\) 从 0.00 到 1.00 的范围，权重取 1 减 \(\alpha\) 与 \(\alpha\)。四角画布则用双线性等功率插值混合四个角落条件，中心位置同时混合四者。

统计上的瓶颈在于多条件会互相压制。结构包络很强时会约束文本语义的发挥，文本引导很强时会冲散时间组织。去噪早期决定粗结构，后期打磨纹理细节，起点噪声过大则来源细节被抹掉，起点太靠近来源则目标走不远。评估因此必须同时报告结构一致性、目标方向平滑度、净变化量与生成质量，任何单一指标上升都不能证明形变成功。

论文的贡献可归纳为三点，一是用组合引导把时间结构与音色身份分开建模，二是允许文本与录音混合定义端点并用包络或音高锚定过程，三是把离散轨迹做成可用二维光标与键盘实时演奏的采样乐器。为支撑实时演奏，原文预先计算均匀间隔的样本库并以等增益交叉淡化实现小数位置索引，交互时仅查表混音而不重新去噪。上述分工决定了后文的验证安排，主观试用检验乐器是否可演奏，客观实验检验结构保持与目标推进是否兼得。

### 结构锚定与音色混合的组合引导总览

下图把一次去噪步内的条件分工画得很清楚，左侧是结构与端点编码，中间是扩散模型的多路预测，右侧是引导混合器。它适合对照着理解显式结构项与音色混合项为何要分开计算，固定的是哪一路信号，随形变参数变化的又是哪一路权重。

[![原论文 Figure 2：Our structure-guided compositional guidance (See Section 3.1).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-2.png)

*论文图 2：结构引导的组合引导流程：结构编码与文本或音频端点分别送入扩散模型后在引导混合器中加权合成（原论文 Figure 2）。*

混合器的几何关系是理解关键。无条件预测 \(v_{\varnothing}\) 是起点，仅结构预测 \(v_{S}\) 相对起点形成结构方向，各端点加结构预测 \(v_{i}\) 相对 \(v_{S}\) 形成音色方向。结构强度 \(s_{S}\) 与文本强度 \(s_{T}\) 分别缩放两段位移，形变参数 \(\alpha\) 只改变各端点权重 \(w_{i}(\alpha)\)。双端点时取 \(w_{1} = 1-\alpha\) 与 \(w_{2} = \alpha\)，多端点时权重为和为 1 的单纯形向量。

按原文算一步能看清变量类型与结果去向。设 \(s_{S} = 1.0\)，\(s_{T} = 3.0\)，\(\alpha = 0.25\)，则 \(w_{1} = 0.75\)，\(w_{2} = 0.25\)。当前噪声隐变量 \(z_{t}\) 与结构信号 \(c_{S}\) 都是张量与时变向量，文本条件 \(c_{1}\) 与 \(c_{2}\) 是编码向量。模型输出四个速度场后，混合器先算结构位移再算加权音色位移，得到引导速度 \(\tilde{v}_{t}(\alpha)\)，再经一次随机微分去噪步得到 \(z_{t-1}\)。\(c_{S}\) 在全部 24 步中保持不变，这是与逐点重算的最大区别。

训练时间方向与反向采样的分工也在这张图中。训练时间方向指变分自编码器把波形压缩为隐变量再前向加噪得到起点的做法，反向采样指从该起点逐步去噪回波形的过程。显式版本把结构方向单独列为一项，隐式消融则把结构信号与文本一起送入但不单独计算 \(v_{S}\) 方向。显式版本每步需要 \(2+N\) 次前向，双端点时为 4 次，原文说明可单批执行因此额外耗时很小。

### 可演奏画布、一秒张量流与免训练边界

下图是可演奏界面的真实像素，四角端点、中央光标、右侧结构开关与底部键盘都在同一屏内。它把抽象的 \(\alpha\) 变成了手可以直接拖动的二维位置，适合对照着理解预计算样本库如何支撑实时演奏。

[![原论文 Figure 1：SoundCanvas by smorph. Four text-or-audio prompts define the corners of a 2D sound morphing…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-1.png)

*论文图 1：二维声音画布界面：四角端点定义音色空间，光标位置决定混合比例，键盘触发当前声音（原论文 Figure 1）。*

像素细节对应着明确的播放逻辑。顶部两个端点为远处滚雷文本与风铃录音，底部两个端点为温暖大钢琴文本与水晶铃铛录音，中央光标位于 \(x = 0.25\)，\(y = 0.75\)。右侧勾选了均方根与音高结构，生成窗显示频谱，贡献条显示四个端点分别占 19%、6%、56% 与 19%。底部键盘有一个琴键被点亮，表示当前音高触发的是混合后的采样而非逐键实时扩散。

#### 一秒信号的端到端旅程

取 1 秒 48 kHz 单声道输入共 48,000 个采样点为例。变分自编码器以 40 Hz 输出隐序列，1 秒对应 40 帧，每帧 1536 维，即形状约为 40 × 1536。结构编码器从参考录音提取同为 40 Hz 量级的包络或基频轮廓，文本编码器用冻结的 FLAN-T5-XXL 输出语义向量，音频端点则用 FLAM 音频头的全局嵌入直接替换文本向量。扩散变换器在隐空间去噪 24 步后，解码器再把隐序列还原为 48,000 点波形。原文未披露结构预处理器的输出维度与解码器细节，此处不补数值。

#### 冻结、检索与实时执行的分工

该框架本身不训练新扩散权重，属于免训练引导。冻结的是文本编码器与音频编码器的主体，已有的是支持时变控制的基座检查点与支持音频嵌入的适配检查点。音频到音频时目标录音只提供嵌入向量作为语义参照，而不提供需要逐采样复制的波形内容，这是检索式条件与波形融合的本质区别。来源保持模式再叠加部分加噪初始化，起点噪声水平 \(t_{start}\) 本身成为第二个形变旋钮。

实时性靠空间换时间实现。双端点在 \(\alpha\) 上均匀取点，四端点在二维网格上以等功率双线性插值预计算，例如 25 点 8 秒空间在单张 A100 GPU 上不足 10 秒完成。演奏时拖动光标只是索引样本库并在相邻缓冲间做等增益交叉淡化，端点改变时才重新批量生成。原文指出当时文本到声音扩散尚无法达到低于 100 ms 的交互延迟，因此并未声称逐步实时扩散。

### 文本到文本形变的结构保持与目标靠近

评测协议先讲公平性前提才有意义。所有方法共享同一去噪基座，默认结构强度为 1.0，文本强度为 3.0。文本到文本在 100 对来源目标组合上生成 21 点轨迹，\(\alpha\) 以 0.05 步进，结构信号来自来源提示生成的自引导参考。指标方向为结构相关 \(Sctrl↑\)、平滑度 \(Smtgt↑\)、净变化 \(ΔFLAM↑\)、联合 \(Sctrl×Smtgt↑\) 与质量 KAD↓。结构与平滑度都是先逐样本计算再在整条轨迹上做宏平均，而非只看首尾两点。

下图用鼓点击到气泡破裂的例子直观展示有无显式控制的差别，适合先建立听觉与视觉对应再看数字。上排的条纹与包络起伏在目标端依然存在，下排的条纹逐渐弥散，包络趋于平坦。

[![原论文 Figure 3：Example morph trajectory with explicit structural control (top) and without (bottom).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ec88d4048fa0/figure-3.png)

*论文图 3：从鼓点击到气泡破裂的形变轨迹对比：有结构控制时包络保持整齐，无控制时节奏逐渐模糊（原论文 Figure 3）。*

上排为有结构控制的斯莫夫，下排为无结构控制的对照。每列对应 \(\alpha = 0.0\)、0.25、0.50、0.75、1.0。梅尔频谱上方保留了清晰的敲击竖纹，下方橙色输出包络与灰色虚线参考信号起伏一致。无控制时频谱能量向中低频弥散，橙色包络几乎拉成直线，说明节奏骨架已经丢失。该图只展示均方根包络一种结构，不代表音高控制也有相同视觉形态。

下表是文本到文本的主结果，覆盖固定音高与动态事件两种结构需求，行数与列数按原表完整保留。表前说明列含义，表后解释关键对照，同一数值只在此集中解读。

| Dataset Method | Struct. | Timbral Trajectory |  | Joint | Qual. Sctrl ↑Smtgt ↑∆FLAM ↑ Sctrl×Smtgt ↑KAD ↓ |
| --- | --- | --- | --- | --- | --- |
| Crossfade | 0.048 | 0.324 | 0.155 | 0.016 | 13.602 |
| NSynth-NSynth |  |  |  |  |  |
| CoA (no ctrl) | 0.012 | 0.442 | 0.154 | 0.005 | 14.058 |
| fixed-pitch notes |  |  |  |  |  |
| smorphi (ours) | 0.140 | 0.523 | 0.188 | 0.073 | 11.452 |
| CTRL=Pitch |  |  |  |  |  |
| smorphe (ours) | 0.094 | 0.307 | 0.130 | 0.029 | 12.587 |
| Crossfade | 0.415 | 0.653 | 0.408 | 0.271 | 4.974 |
| Clotho-Clotho |  |  |  |  |  |
| CoA (no ctrl) | 0.428 | 0.738 | 0.415 | 0.316 | 4.641 |
| dynamic events |  |  |  |  |  |
| smorphi (ours) | 0.771 | 0.616 | 0.316 | 0.475 | 4.191 |
| CTRL=RMS |  |  |  |  |  |
| smorphe (ours) | 0.733 | 0.712 | 0.359 | 0.522 | 4.295 |

表后解释需要逐组对照。固定音高组中隐式版本的联合分为 0.073，高于无控制组合引导的 0.005，显式版本为 0.029，结构分 0.094 高于对照的 0.012 但平滑度回落到 0.307。动态事件组中显式版本联合分为 0.522，高于对照的 0.316，可按 0.733 × 0.712 ≈ 0.522 一步验算，净变化为 0.359，低于对照的 0.415。质量项上隐式版本在两组分别为 11.452 与 4.191，均低于对照的 14.058 与 4.641，数值越低越好。结论的前提是自引导结构与固定音高或均方根单一控制，代价是时间不一致声音上显式锚定会压缩目标变化幅度。

### 从真实录音出发时部分加噪与嵌入条件的分工

本节把来源保持的两种机制分开考察。音频到提示词比较朴素部分加噪与叠加结构控制的版本，音频到音频比较纯嵌入条件与叠加部分加噪初始化的版本。来源保持用梅尔频谱的逐点绝对误差在起点扫描上度量，误差越低表示越靠近来源录音。目标轨迹仍用嵌入空间的平滑度与净变化，质量仍用 KAD，方向与上一节一致。

下表是音频到提示词的完整结果，包含音高与均方根两类控制与跨域组合。表前点明分母是输入与中间样本的频谱距离，而非占参考词数的比例，表后解释一致的增益与普遍的代价。

| Dataset | Method | Struct. & Src. Pres Sctrl ↑ | Struct. & Src. Pres mel-L1 ↓ |  | Timbral Trajectory | Qual. Smtgt ↑∆FLAM ↑KAD ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| NSynth-NSynth | SDEdit | 0.171 | 3.070 | 0.501 | 0.227 | 10.452 |
| CTRL=Pitch | smorph (ours) | 0.225 | 2.623 | 0.500 | 0.198 | 10.279 |
| NSynth-Clotho | SDEdit | 0.144 | 3.542 | 0.741 | 0.540 | 4.158 |
| CTRL = Pitch | smorph (ours) | 0.187 | 3.053 | 0.673 | 0.466 | 5.579 |
| Clotho-Clotho | SDEdit | 0.356 | 1.518 | 0.695 | 0.392 | 4.420 |
| CTRL=RMS | smorph (ours) | 0.646 | 1.027 | 0.646 | 0.356 | 4.902 |
| Drumset-Clotho | SDEdit | 0.443 | 2.115 | 0.807 | 0.559 | 5.512 |
| CTRL=RMS | smorph (ours) | 0.732 | 1.418 | 0.743 | 0.441 | 6.822 |

表后解释要区分两种更优。来源保持上叠加结构控制在四组全部更低，例如鼓组到日常纹理组中斯莫夫的梅尔误差为 1.418，低于朴素部分加噪的 2.115，结构分 0.732 高于对照的 0.443。但目标方向与质量出现代价，同组平滑度为 0.743，低于对照的 0.807，方向为越高越好因此属于回落，净变化为 0.441，低于对照的 0.559，质量为 6.822，高于对照的 5.512，方向为越低越好因此也属于回落。教学要点是 0.743 与 0.807 是平滑度而非梅尔误差，不可当作来源保持更强的证据。

下表是音频到音频的完整结果，条件从文本向量换成录音嵌入，其余扫描方式保持可比。表前说明嵌入替换不改变组合引导公式，表后解释部分加噪的稳定增益与随控制类型变化的细节。

| Dataset Method | Struct. & Src. Pres Sctrl ↑ | Struct. & Src. Pres mel-L1 ↓ | Timbral Trajectory |  | Qual. Smtgt ↑∆FLAM ↑KAD ↓ |
| --- | --- | --- | --- | --- | --- |
| NSynth-NSynth FLAM→FLAM | 0.120 | 3.766 | 0.112 | 0.056 | 11.095 |
| CTRL=Pitch SDEdit+FLAM | 0.204 | 2.772 | 0.150 | 0.080 | 10.173 |
| NSynth-Clotho FLAM→FLAM | 0.057 | 4.722 | 0.623 | 0.287 | 4.520 |
| CTRL=Pitch SDEdit+FLAM | 0.159 | 3.429 | 0.589 | 0.271 | 4.485 |
| Clotho-Clotho FLAM→FLAM | 0.666 | 1.177 | 0.489 | 0.256 | 6.092 |
| CTRL=RMS SDEdit+FLAM | 0.650 | 1.117 | 0.445 | 0.249 | 5.396 |
| Drumset-Clotho FLAM→FLAM | 0.714 | 2.066 | 0.725 | 0.383 | 8.104 |
| CTRL=RMS SDEdit+FLAM | 0.693 | 1.498 | 0.731 | 0.415 | 6.889 |

表后解释同样需要分指标看。梅尔误差上叠加部分加噪在四组全部更低，例如固定音高组为 2.772，低于纯嵌入条件的 3.766，质量也同步更优为 10.173，低于对照的 11.095。结构分则随控制类型分化，音高组叠加版本更高，均方根组纯嵌入版本略高，例如鼓组组分别为 0.693 与 0.714。目标轨迹同样不统一，鼓组组叠加版本平滑度 0.731 略高于对照的 0.725，而动态事件组则为 0.445，低于对照的 0.489。未胜出项与跨组例外表明部分加噪主要解决来源保持，结构与目标方向仍依赖控制类型与数据域。

### 音乐人试用、开放挑战与复现前提

#### 任务设置与参与者

主观试用为探索性个案，共 6 位音乐人，年龄 26 岁到 37 岁，制作经验 2 年到 28 年，每人约 55 分钟。任务限定为纯文本定义的二维画布加音高映射键盘，参与者自定四个角落端点并开关均方根（RMS）与音高控制，随后接受半结构访谈与创造力支持指数（CSI）问卷。该设计没有对照组与显著性检验，不能推广为普适可用性结论。

画布把四个文本提示放在四角，网格位置用等功率双线性插值混合角落条件，靠近角落接近该提示，中心混合四者。演奏时光标附近四个网格声音实时混音，有音高乐器补丁固定在一个音高上再靠重采样演奏不同音高，演奏由乐器数字接口键盘触发当前声音。问卷均值方面，探索 8.3 分，愉悦 8.5 分，满意 8.5 分，结果值得付出 9.0 分，创造力 8.0 分，表达力 7.8 分，分母均为 10 分。

可演奏性建立在离线预计算之上，每条轨迹需要完整去噪，无法以低于 100 毫秒的延迟直接串流。原文以均匀间隔预先生成样本库，提示到提示按形变参数均匀取值，录音出发的模式则取部分噪声水平的子集。交互时用滑杆或二维光标查表，邻近缓冲以等增益交叉淡化实现小数位置，端点更换后整库重新生成。单次 25 点 8 秒插值空间在单块加速卡上可在 10 秒内完成，演奏阶段不再承担扩散计算。

#### 观察到的两种用法

第一个主题是结构化的偶然性。参与者认为移动方向可预测且每处都有声音价值，象限能指引去向，移动缩放没有突兀感。中间区域常出现值得导出的意外发现，参与者称其为必然出现的巧合，并希望导出复用。这说明可演奏性并非来自消除不确定性，而是让不确定性变得可导航。语义冲突的端点组合会出现不均匀的热点区域，提示嵌入空间的平滑不等于知觉线性。

第二个主题是从参数到调色板。关闭结构适合发散构思，能最大化音色差异并制造夸张纹理。打开均方根被视为中间地带，时间有落点而音色仍丰富，适合打击乐工作流与节奏型构思。打开音高则更具整体手势感，更像传统乐器，适合直接演出。参与者还用画布扩展个人素材，把旧录音或常见采样包炸开成可导航的连续音色带，赋予存量声音新的可用性。

问卷结果与上述观察相互印证，探索与愉悦等条目得分较高，结果值得付出得分最高，创造力与表达力也处在高位区间。原文报告的均为无加权条目均值，探索为 8.3 分，愉悦为 8.5 分，满意为 8.5 分，结果值得付出为 9.0 分，创造力为 8.0 分，表达力为 7.8 分，分母均为 10 分。这些数字只描述本次 6 人的集中趋势，不能当作显著性结论，也不能外推到录音端点或更大群体。

#### 边界与复现提醒

边界需要说清。端点限定为纯文本，没有覆盖录音端点的演奏体验。多人共识来自 6 人的访谈提炼，不是统计推断。结构锚定能稳定节奏与音高走向，但不能保证每一步在听感上等距，也不能解决多条件互相压制。当结构包络过强，文本语义会被约束，当文本引导过强，时间组织会被冲散，这与客观部分报告的保守目标偏移是一致的。

复现前提需要区分三件事。方法本身免训练，但依赖已支持时变控制的基座与支持音频嵌入的适配检查点，原文只披露了约 1,000,000,000 参数量级、48 千赫单声道压缩、冻结文本编码器与 24 步采样等部分设置，没有给出完整训练硬件与全部超参数。采样器实现引用了第三方链接，该链接本次可达，仅说明论文提及该工具，不代表作者代码已公开。演示网页在论文中给出，阅读时需要自行访问确认可达性。所给材料未见附录。按原文复现应固定 4 秒时长、21 点扫描与上述引导强度，并同时报告结构、目标轨迹与质量，缺少人工听测时应明确说明仅用了机器代理指标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 单声道输入经 DAC-VAE 压缩为 1536 维、40 Hz 隐序列，评测片段为 4 秒，采样步数为 24 步，前瞻与 RTF 原文未披露具体数值。
- **训练与评测数据**：基座为约 10 亿参数扩散变换器，预训练用自有授权音效与 CC 通用音频，评测用 NSynth 单音、Clotho 动态事件与 FSL-10K 鼓组，共 100 对来源目标组合，每条 4 秒。
- **算力与训练耗时**：原文未披露基座预训练硬件与耗时，交互样本库在单张 A100 GPU 上一次批量生成 25 点 8 秒空间耗时不足 10 秒。
- **核心超参数与配置**：采样用 DPM++2M SDE 与 Karras 噪声表，步数 24，文本引导 3.0，结构引导 1.0，形变参数在 0 到 1 间以 0.05 步进取 21 点，来源保持模式取噪声表序号 5 到 13。
- **推理速度与部署开销**：每去噪步需 2 加 N 次前向，双端点时为 4 次，可单批并行，播放时以等功率交叉淡化实现连续控制，低于 100 ms 的实时扩散串流仍不可行故用预计算库。
- **开源产物与协议状态**：所给材料给出演示网页与第三方采样器链接，未明确作者代码、权重与数据的公开与可运行状态，复现应以原文披露为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出显式结构锚定的组合引导公式，将音色项相对结构条件预测计算，实现变形阶段免训练的解耦控制。

- 核心优势：在 Clotho-Clotho 上联合分数 0.522 超越 CoA 的 0.316，并在四个音频到提示词设置上 mel-L1 均更低如 1.418 对 2.115。

- 核心优势：设置 smorphi 与 SDEdit 双重直接消融对照，分离显式锚定与结构控制增量并如实保留退化侧证据。

- 主要短板：Drumset-Clotho 上 smorph 的 KAD 为 6.822 差于 SDEdit 的 5.512 且 Smtgt 为 0.743 低于 0.807，目标迁移 ΔFLAM 四组均收缩。

- 主要短板：无人工 MOS 与 UTMOS 或 DNSMOS 等代理指标对比，仅 6 人探索性演奏无统计检验，KAD 参考为未公开自有 1k 声音。

- 主要短板：以预计算声音库加交叉淡化实现准实时交互，承认未达低于 100 ms 流式且无 RTF 与硬件延迟实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
