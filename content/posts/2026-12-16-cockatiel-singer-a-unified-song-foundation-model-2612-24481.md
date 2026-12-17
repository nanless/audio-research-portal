---
title: "Cockatiel Singer: A Unified Song Foundation Model with Attention-Anchored Post-Training"
date: 2026-12-16
draft: false
tags: [歌唱生成, 强化学习, 音乐, 音频大模型]
categories: [论文速递]
description: "25 Hz 单码流保真但长链易冻结，自蒸馏破坏停止而注意力锚定在共享奖励上进一步提升三项评测并保留对齐，代价为参考时长依赖与二次注意力开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24481"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Cockatiel Singer 的 25 Hz 单码流与注意力锚定后训练"
paper_digest_original_title: "Cockatiel Singer: A Unified Song Foundation Model with Attention-Anchored Post-Training"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24481v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24481v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24481v1.pdf"
paper_digest_version_manifest_sha256: "207e520a4a9af4b09135c07549bd551c5005e6a6b0798ed6f05d4eadf0a5d419"
paper_digest_primary_task: "歌唱生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "25 Hz 单码流保真但长链易冻结，自蒸馏破坏停止而注意力锚定在共享奖励上进一步提升三项评测并保留对齐，代价为参考时长依赖与二次注意力开销。"
paper_digest_reader_sections: [{"heading":"高帧率保真与长链可靠的矛盾：单码流为何走不完四分钟","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一单流架构与三段流水线：分词器、语言模型与解码器如何衔接","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"歌词感知分词与生成式解码：语义码如何补足声学细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"结果奖励加注意力锚定：后训练如何在同一轨迹上约束上下文使用","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"解码结果提升与上下文保持：主评测、失败消除与注意力变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界与复现前提：单轮训练、参考时长依赖与未验证范围","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of New South Wales, Sydney, NSW 2052, Australia","ByteDance"],"name":"Xiangyu Zhang"},{"affiliations":["ByteDance"],"name":"Xiaohuai Le"},{"affiliations":["ByteDance"],"name":"Lishi Zuo"},{"affiliations":["ByteDance"],"name":"Xiong Cai"},{"affiliations":["ByteDance"],"name":"Xinlei Niu"},{"affiliations":["University of New South Wales, Sydney, NSW 2052, Australia"],"name":"Daijiao Liu"},{"affiliations":["ByteDance"],"name":"Xianjun Xia"},{"affiliations":["ByteDance"],"name":"Chuanzeng Huang"},{"affiliations":["University of New South Wales, Sydney, NSW 2052, Australia"],"name":"Lina Yao"}]
paper_digest_abstract_sha256: "c3fe7ff74e4cb83902f0ec6ad016fd7b92ccf550f1f6f6ec44ebffb51f92e125"
paper_digest_sidecars: {"citation.bib":{"sha256":"03fdde31d68d0ba0dc7da8126dd91e63222b997e95c058afc03d68e51a993cab","url":"/audio-research-portal/client/papers/2026-12-16/2612-24481/citation.bib"},"citation.json":{"sha256":"0cbbbf9eed5b811e7923057df17941c6bd2058daf1718ee5976c277c88f7da7b","url":"/audio-research-portal/client/papers/2026-12-16/2612-24481/citation.json"},"citation.ris":{"sha256":"26d54343b6287101a1e61f9b5f507eba7d6def9ea71b8ad63bf8947863f0ef0f","url":"/audio-research-portal/client/papers/2026-12-16/2612-24481/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"31ceacd0265eb387ecc23bf6bd53cc21051edf56267249c8881137af0fa9f9b7","url":"/audio-research-portal/client/papers/2026-12-16/2612-24481/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "08aa47240894c580e1910180f26f24d8610f17516ebe5bda55932fb7870b37a9"
paper_digest_api_reader_plan_sha256: "f3a3594b0a676d8d8bbbb9e9e56700135a941d049c839a4217bea032ad5f9de9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "caedfd35fd2acb4a2310ff24845ab9ae9f3ab8913914345a3279eea862485ecb"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7bb3efbcb3ec44b2c3625a700a7620a4c5e3f8cd763112c7e39406b2f014d8f8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "40b707fc66844d8b394449ac72f1102859241673275024f92357d7d1ce616f47"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b219d9a1f6a7fd5db053d470bf3f0aa964502204c9527afd60a27a7f533025f9"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Cockatiel Singer 的 25 Hz 单码流与注意力锚定后训练

> 英文题目：*[Cockatiel Singer: A Unified Song Foundation Model with Attention-Anchored Post-Training](https://arxiv.org/abs/2612.24481v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Xiangyu Zhang：University of New South Wales, Sydney, NSW 2052, Australia；ByteDance
- Xiaohuai Le：ByteDance
- Lishi Zuo：ByteDance
- Xiong Cai：ByteDance
- Xinlei Niu：ByteDance
- Daijiao Liu：University of New South Wales, Sydney, NSW 2052, Australia
- Xianjun Xia：ByteDance
- Chuanzeng Huang：ByteDance
- Lina Yao：University of New South Wales, Sydney, NSW 2052, Australia

## 📌 核心摘要

**问题与瓶颈：** 歌曲生成以歌词、自由文本风格描述与音乐历史为输入，经 25 Hz 混合音乐码流输出 48 kHz 立体声波形，要求在数分钟尺度上保持人声咬字、乐器起音与多声部协调。主流路线在相近单码容量下陷入两难，较高帧率保留更多时间与声学细节却拉长预测链，较低帧率缓解建模难度却压低保真上限。保留 25 Hz 意味着 4 分钟约需 6,000 次连续预测，采样误差会进入历史并累积。教师强制只拟合录制延续而不教导从自身错误中恢复，开发模型在无引导采样中出现冻结在同一码或无法结束，397 次生成中有 9.6% 触及上下文上限，13.1% 出现至少 10 s 的同一码长循环，局部可预测与整首成功发展之间出现断裂。

**核心思路与方法架构：** 与分离语义规划与音轨专用预测的最接近基线不同，本文增量是保留 25 Hz 歌词感知单码流与一个指令微调后的 Qwen3-4B 主干，不设内部音轨专用或残差码预测器，把长程改进交给采样后训练而不新增推理层级，注意力锚定策略优化用于在允许码预测变化的同时约束对请求与历史的注意力分配。沿时间追踪数据流，24 kHz 单声道经冻结 BEST-RQ 编码器第六层得到每 40 ms 一帧的 1024 维特征，因子化向量量化先降至 32 维再从 32,768 词码本选码并映射回 1024 维，名义码率为 375 bits/s，语言模型在聊天模板请求后接 `⟨bos⟩` 逐码预测直至 `⟨eos⟩`，语义到声学预测器补全声学残差后由 32 块联合注意力流匹配变换器与 Oobleck 自编码器渲染 48 kHz 立体声。分词器速率、波形解码器与自回归结构在后训练中固定，仅更新策略，推理沿用自回归分类器引导，16,384 词元上下文支持约 11 分钟音乐。解码结局奖励评估整首渲染结果，注意力锚定调节对歌词、指令与音乐历史的上下文分配，从而直击码身份对实现敏感而音乐内容可多实现的核心假设，该假设由扰动探针动机性支持而非因果证明。

**关键实验与核心代价：** 在 500 个留出测试请求上，每请求一首，含 452 个英文与 48 个中文请求，含参考录音但系统不可见，SongEval 总分 1–5 分中 Cockatiel Singer 为 4.474 分，高于无锚定 GRPO 对照的 4.154 分与 SFT 起点的 3.908 分，原文报告相对 SFT 起点 AAPO 增益 0.566 分而 GRPO 增益 0.246 分，同奖励下锚定超出对照 0.320 分。SongBench 总分 1–10 分中 AAPO 为 6.681 分，高于 GRPO 对照的 6.363 分与 SFT 起点的 5.992 分，原文报告增益分别为 0.689 分、0.371 分与组间差 0.318 分。Audiobox 美学均值 1–10 分中 AAPO 为 7.642 分，高于 GRPO 对照的 7.436 分与 SFT 起点的 7.331 分，原文报告增益分别为 0.311 分、0.105 分与组间差 0.206 分。music-CLAP 余弦相似度中 AAPO 为 0.322，高于 GRPO 对照的 0.310 但低于 SFT 起点的 0.351，GRPO 均值基于 499 首因一首 0.2 s 输出无有效窗口，三项主评分为自动评分器判断，所见正文未提供人工主观听测。退化数从 SFT 起点的 29 首降至 GRPO 对照的 1 首与 AAPO 的 0 首，平均时长从 198.8 s 变为 164.1 s，固定参考输入上参考负对数似然为 3.3026 nats，训练中锚定散度至多为 9.7 × 10⁻⁶，表明每步位移小而累积保留效应可测。

**适用边界与深读导览：** 上述结论成立前提是英文与中文图文歌曲请求、16,384 词元上下文内的全曲生成，以及训练计分时使用配对参考时长而推理时不给定时长目标，单次训练运行与请求级自助区间不度量种子间变异。未覆盖场景包括更广语种、组合性指令遵循、人工听感偏好与超长上下文外的部署，二次训练计分依赖的时长因子与二次注意力计算仍带来额外开销，作者提供的音频演示页可对照试听而不以文字替代听感。值得深读的线索是共享解码结局奖励下注意力分配保留如何转化为三项评分与对齐的同时提升，以及码身份敏感性假设与注意力约束之间的证据链是否完整。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/MiniMaxAI/MiniMax-Music3> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 高帧率保真与长链可靠的矛盾：单码流为何走不完四分钟

歌曲生成卡在表示保真与自回归可靠之间。在每词元容量相当时，更高帧率保留更多时间与声学细节，却拉长误差累积的预测链，更低帧率易于建模却压低保真上限。原文保留 25 Hz 混合音乐表示，码本大小为 \(K = 32,768\) 条，每 40 ms 一帧，按 \(f \log_2 K\) 计算即 \(25 \times 15 = 375\) bits/s，4 分钟对应 6,000 次连续预测，每一分钟对应 1,500 次。输入为歌词与自由风格描述加音乐历史，输出为离散码流再渲染为 48 kHz 立体声。词元化器对 24 kHz 单声道音频每 40 ms 取一帧并量化第六层特征，语言模型只做单码预测，声学细节交由条件生成式解码器补足，解码在 40 s 交叠窗口内积分整流流后输出。

训练时教师强制沿录制歌曲拟合下一码，推理时模型沿自身采样历史向前走，采样误差会进入后续条件的历史。开发模型在无引导采样中出现冻结在一码与无法结束的现象，局部看下一码可预测，整首却不再发展。一次冻结可持续 240.9 s，相邻码相同比例达 91.8%，说明问题不在重复副歌的音乐重复，而在生成过程失去推进与停止能力。本流程无反向采样或检索融合，解码为前向积分而非逆向搜索。后训练在完整生成歌曲上训练，词元化器速率、波形解码器与自回归结构均固定，停止判断也纳入训练。

已有路线把负担拆给专用预测器，混合语义规划加音轨精炼或全局加局部解码并行处理人声与伴奏，时域交错会拉长全局序列。这种拆分需要额外接口才能承接文本大模型的指令跟随行为。统一路线把请求理解与码预测放在同一预训练解码器中，保留时间分辨率与单自回归接口，用后训练解决长时域生成，推理不再新增层级。该骨干沿用指令调优后的 Qwen3-4B，聊天模板内依次放入指令、风格描述与完整歌词，空推理块后接起始符再逐码生成至结束符，推理沿用自回归分类器无关引导。

### 统一单流架构与三段流水线：分词器、语言模型与解码器如何衔接

相对最近基线，保留的是 25 Hz 单码流时间分辨率与指令微调主干，替换的是多预测器分工，改为单自回归主干直连波形解码器。信号规格为 24 kHz 单声道输入编码，40 ms 帧移，码本 32,768 条，目标为 48 kHz 立体声。语言模型沿用指令微调后的 Qwen3-4B 主干，36 层宽 2,560，文本词表 151,669 条外加 3 个音乐控制符与全部音乐码，音乐动作共 32,769 个，含结束符。

以 1 秒输入贯穿为例，1 秒对应 24,000 个采样点，经冻结编码器第六层得到 25 帧 1,024 维特征，每帧经 1,024 维压缩至 32 维选码再投回 1,024 维，得到 25 个码。聊天模板把指令、风格描述与完整歌词拼为一轮用户输入，加空推理块与起始符后逐码预测直至结束符。码嵌入经语义到声学残差相加得到条件，流变换器输出每帧 64 维隐变量，再经上采样 1,920 倍渲染为双声道波形，未披露维度在原文未出现处如实缺省。

下面总览图把左中右 3 段放在同一横轴上，左侧虚线框标出仅训练使用的重建头与歌词识别头，中部虚线标出无条件分支参与的引导组合，右侧标出残差相加与重叠窗积分，实线为推理真正走通的码流，箭头方向表示数据流向，训练目标指向码序列，有助于一次看清张量形状与拆分汇合点。

![原论文 Figure 1：Overview of Cockatiel Singer. Left: the lyric-aware semantic tokenizer, whose auxiliary text and…](/audio-research-portal/images/papers/2612.24481/figure-1-58455b18e988cc8b.png)

*论文图 1：统一歌曲模型三段流程：歌词感知分词器、单自回归主干与声学残差解码（原论文 Figure 1）。*

左段从 24 kHz 歌曲经 BEST-RQ 编码器与向量量化得到 25 Hz 码，辅助头只在训练出现。中段由 Qwen3-4B 单主干在聊天模板下自回归输出起始符加码序列加结束符，训练目标即此码流。右段把码本嵌入经语义到声学预测器补残差，32 块联合注意力流变换器经 50 步欧拉积分得到隐变量，再经 Oobleck 解码器输出 48 kHz 立体声，长曲按 40 s 窗重叠续写。

### 歌词感知分词与生成式解码：语义码如何补足声学细节

分词器编码端量化冻结自监督音乐编码器的第六层 conformer 特征，输入为 24 kHz 单声道，每 40 ms 输出 1,024 维。因子化向量量化把每帧投至 32 维选最近码字再投回，码本由指数滑动平均更新，衰减为 0.99，死码容忍为 200 步。语言模型永不见声学教师的码，教师与主分词器同架构但无歌词头，在 2,100,000 首歌曲上训练，只为解码器提供声学精炼目标。

12 层因果变换器从解逆量化帧重建三类目标，编码器特征、128 通道对数梅尔谱与 12 通道色谱，后两者为 100 Hz，每帧经线性层展开为 4 倍。色谱为和声与旋律提供显式权重。混合音频重建不显式强调歌词，另设 12 层宽 1,024 的序列到序列解码器从重建隐状态预测多语种子词歌词，交叉熵权重为 0.1。量化器与解码器在 30 s 片段上联合训练 30,000 步，谱与色谱权重为 25，承诺权重为 0.25，特征权重为 1。

语义码丢弃音色与包络细节，解码器为条件生成模型而非逆量化器。每个码经码本与输出投影得到 1,024 维嵌入，小因果变换器预测声学教师本应对齐的嵌入并以残差相加，4 层宽 1,024，前馈宽 2,816，参数量为 47,000,000。流变换器在 25 Hz 码率预测 64 维自编码隐变量，双流各有权重沿时间拼接做联合注意力并使用旋转位置，共 32 块宽 1,024，16 头，参数量为 1,120,000,000。

训练采用矫正流，数据与噪声按对数几率正态抽取的时间插值，噪声方差下限为 \(\sigma_{\min} = 10^{-4}\)，隐变量按前 105 个训练样本的逐通道统计白化。以 0.5 概率用前八分之一至 1/4 干净前缀替换带噪输入并在损失中降权至 0.01，以 0.1 概率置零条件以支持引导。自编码器上采样 1,920 倍输出 48 kHz 立体声，长曲按 1,000 帧窗、750 帧步移续写，每步钉住前 250 帧潜变量并在 10 s 重叠上线性交叉淡化。

### 结果奖励加注意力锚定：后训练如何在同一轨迹上约束上下文使用

后训练固定分词器码率、波形解码器与自回归结构，只更新策略。Bradley-Terry 偏好模型在成对歌曲音频上以逻辑函数训练，冻结后为解码音乐打分。单首奖励为模型分乘时长因子再乘 3 个二值门，少于 2 个码判无效并置零，耗尽上下文而无采样结束符判未结束并置零，含至少 500 个相同码连续即 20 s 判循环失败并直接置零，等于 500 个时同样触发。时长比为生成时长除以配对真值时长，在 80% 至 125% 内等于 1，外侧按对数距离平方指数衰减，既惩罚过早结束又不固定目标时长。

注意力锚定比较当前策略与采样时策略在同一条采样轨迹上的上下文分布。每位置对最后一层多头注意力取平均，去掉自位置后在严格过去上重归一化，支撑覆盖模板、风格描述、歌词与全部历史码。组内标准化优势为奖励减均值除以标准差加极小量，零方差组贡献零梯度。正优势把各位置分布拉回采样时的用法，负优势推离，零优势不贡献。目标权重为 \(\lambda = 0.5\)，策略比值裁剪为 0.2，末位结束符同样计入，首个优化轮次锚梯度为零，第二个轮次按优势定向。

下面三联图并置了稠密蒸馏、序列奖励与注意力锚定的监督落点，橙色码块表示同一前缀，紫色教师表示额外参考信息，蓝色弧线粗细表示上下文指向强度，箭头方向表示从当前时刻回指历史，左侧匹配分布而中部评估波形，有助于对比约束落在词元概率还是上下文分配。

![原论文 Figure 2：From fine-grained token targets to context-use constraints.](/audio-research-portal/images/papers/2612.24481/figure-2-fff76b7d7db37ee3.png)

*论文图 2：从词元分布匹配到序列奖励再到注意力锚定的监督落点对比（原论文 Figure 2）。*

子图（a）师生读入同一学生历史，教师另见参考信息，在每步以广义 Jensen-Shannon 散度匹配下一码分布。子图（b）把整首解码为波形后打偏好分，再乘时长因子与有效性、结束与相同码循环门，评估渲染结果而非逐码一致。子图（c）在时刻 \(t\) 从当前码向歌词、风格与历史码引出回指弧线，以组内优势符号决定保持采样时的上下文用法还是远离该用法，允许码概率变化而调节对请求与历史的依赖。

### 解码结果提升与上下文保持：主评测、失败消除与注意力变化

评测在 500 个留存请求上进行，含 452 个英文请求与 48 个中文请求，所有系统收到相同歌词与音乐条件，仅按各自请求语法适配，每系统每请求保留一首输出，含触限输出。主结果为 SongEval （歌曲美学评测，1 至 5 分）、SongBench （多维度歌曲质量评测，1 至 10 分）与 Audiobox （美学评估，1 至 10 分，含制作复杂度描述轴）的各自原生量表均值，不跨量表换算，对齐另以 CLAP （语言音频对比预训练相似度）余弦度量。

#### 评测协议与公平前提

受控对比共享同一监督起点、请求、采样设置、复合歌曲级奖励、优化器设置与 120 次更新，差别仅为注意力锚有无，两者均省略词元级 KL 惩罚。外部系统采用官方发布版本、推荐生成设置与原生停止行为，其长度上限各不相同，ACE-Step 预先固定渲染时长故该统计不适用。报告区间为共同请求上的配对自助区间，每变体单轮训练、每请求单次生成，刻画请求间变异而非训练种子变异，未做多重比较校正。

#### 开发诊断与上下文探针

开发诊断在 4 个提示各 2 个种子、每种条件 8 次生成上比较同一开发期监督起点与叠加自蒸馏的效果，两种条件合计 16 次生成，采样无引导且自由长度、无目标时长、无强制结束、无重复惩罚与循环检测，指标为采样结束符比例、平均时长、相邻相同码比例中位数、最长相同连续时长与至少 10 s 循环比例，阈值含等于时的触发动作保留原文比较符。

|  | Dev. SFT | + OPSD |
| --- | --- | --- |
| Sampled ⟨eos⟩ | 7/8 | 1/8 |
| Mean duration (s) | 330 | 594 |
| Adjacent identical codes (%) | 18.2 | 0.13 |
| Longest identical run (s) | 1.58 | 0.12 |
| Loop ≥10 s | 1/8 | 0/8 |

采样结束符上，开发期监督起点为 7/8，叠加自蒸馏后为 1/8。平均时长上，开发期监督起点为 330 s，叠加自蒸馏后为 594 s。相邻相同码中位数上，开发期监督起点为 18.2%，叠加自蒸馏后为 0.13%。最长相同连续上，开发期监督起点为 1.58 s，叠加自蒸馏后为 0.12 s。至少 10 s 循环上，开发期监督起点为 1/8，叠加自蒸馏后为 0/8，其中等于 10 s 时同样计入。固定参考输入上，参考负对数似然从 3.281 增至 6.566 自然单位，预测熵从 3.25 增至 8.48 自然单位，趋向均匀分布的 10.40 自然单位。

上下文探针分两组，循环起始前后注意力份额变化使用无引导开发期生成，以同歌曲时刻非循环生成为对照，排除首个上下文位置并要求至少 20 个对照，报告最近 10 s 音乐与非歌词请求份额的百分点差。自蒸馏效应组在 500 首教师强制参考歌曲上比较上下文熵、歌词占非汇点上下文比例与按歌平均的参考负对数似然，区分词元加权与按歌平均两种合并口径。

| (a) Attention around loop onset: development SFT generations, guidance s = 1 Time to onset | (a) Attention around loop onset: development SFT generations, guidance s = 1 Eligible loops | (a) Attention around loop onset: development SFT generations, guidance s = 1 Recent music ∆(pp) [95% CI] | Non-lyric request ∆(pp) [95% CI] |
| --- | --- | --- | --- |
| 20–30 s before | 48 | −0.8 [−1.5, −0.2] | +1.1 [+0.3, +1.9] |
| 10–20 s before | 48 | −1.7 [−2.6, −0.8] | +1.8 [+0.9, +2.6] |
| 0–10 s before | 48 | −2.3 [−3.2, −1.4] | +2.4 [+1.5, +3.2] |
| Onset block | 47 | −4.2 [−5.2, −3.2] | +3.3 [+2.4, +4.2] |
| (b) Effect of OPSD: the same 500 teacher-forced reference songs |  |  |  |
| Measure | Development SFT | + OPSD | OPSD −SFT [95% CI] |
| Context entropy (nats) | 3.302 | 3.937 | +0.6346 [+0.6154, +0.6534] |
| Lyrics (% of non-sink context) | 12.23 | 4.45 | −7.774 [−7.872, −7.676] pp |
| Reference NLL (song mean, nats) | 3.2939 | 6.5788 | +3.285 [+3.214, +3.357]i |

开发期监督起点内，距起始 20 s 至 30 s 前最近音乐份额循环减对照为 -0.8 个百分点。同一窗口非歌词请求份额差值为 +1.1 个百分点。距起始 10 s 至 20 s 前最近音乐份额差值为 -1.7 个百分点。同一窗口非歌词请求份额差值为 +1.8 个百分点。距起始 0 至 10 s 前最近音乐份额差值为 -2.3 个百分点。同一窗口非歌词请求份额差值为 +2.4 个百分点。起始块内最近音乐份额差值为 -4.2 个百分点。同一块内非歌词请求份额差值为 +3.3 个百分点。

500 首教师强制参考歌曲上，上下文熵上开发期监督起点为 3.302 自然单位，叠加自蒸馏后为 3.937 自然单位。歌词占非汇点上下文比例上，开发期监督起点为 12.23%，叠加自蒸馏后为 4.45%。按歌平均的参考负对数似然上，开发期监督起点为 3.2939 自然单位，叠加自蒸馏后为 6.5788 自然单位。熵增伴随歌词份额减半与似然恶化，说明单纯增宽注意力并未保留有用分配。

下面开发诊断图左为 397 次自由生成的结局占比柱状图，右为两种条件各 8 次、合计 16 个点的散点图，图中可见标记总数为 16 个而非仅 8 个，横轴为生成时长而纵轴为相邻相同码比例的对数轴，灰带标出参考歌曲的相邻重复区间，空心与实心区分是否采到结束符，圆与方区分两种条件，有助于对照冻结循环与自蒸馏后的停止失效。

![原论文 Figure 3：Development diagnostics.](/audio-research-portal/images/papers/2612.24481/figure-3-abde89007ab961d5.png)

*论文图 3：开发期冻结循环占比与自蒸馏前后时长重复散点对比（原论文 Figure 3）。*

子图（a）中绿色采样结束柱最高为 90.4% 对应 359 次，红色上下文截断柱为 9.6% 对应 38 次，橙色至少 10 s、30 s 与 60 s 循环柱分别为 13.1% 对应 52 次、10.8% 对应 43 次与 8.6% 对应 34 次。子图（b）合计 16 个点、每种条件 8 个，来自 4 个提示各 2 个种子在自蒸馏前后的并置，图中可见点数多于 8 个，蓝色实心圆为开发期监督起点已结束样本共 7 个，集中在 240 s 至 340 s 附近，位于灰带上方至上边缘，灰带本身对应参考歌曲相邻重复率 4.9–17.7%，这些蓝色实心圆并未落在灰带内部，蓝色空心圆为该条件未结束的 1 个长冻结样本，位于右上接近顶部 \(10^{2}\)% 量级，红色实心方为叠加自蒸馏后已结束的 1 个样本，红色空心方为叠加自蒸馏后未结束的 7 个样本，集中在 630 s 附近底部 \(10^{-1}\)% 量级，虚线为上下文上限。

#### 主评测与模型保持

主评测表保留全部 10 行 6 列的原始分组与量纲，第一行为系统与 3 个原生量表加 CLAP 与未完成率，第二行为量表范围，8 个系统行含 5 个外部系统与监督起点加两种后训练变体。未完成指触及各系统原生长度上限，ACE-Step 因预先固定时长记为不适用，GRPO 的 CLAP 在 499 首上计算而其余在 500 首上计算，涉及该列的比较使用共同请求。

| System | SongEval ↑ | SongBench ↑ | Audiobox aggregate | CLAP ↑ | Unfinished (%) ↓ |
| --- | --- | --- | --- | --- | --- |
|  | (1–5) | (1–10) | (1–10) |  |  |
| HeartMuLa [9] | 4.559 | 6.333 | 7.603 | 0.247 | 1.4 |
| ACE-Step 1.5 [57] | 4.028 | 6.169 | 7.529 | 0.321 | n/a |
| MiniMax-Music3 [58] | 3.933 | 5.804 | 7.372 | 0.273 | 0.2 |
| LeVo 2 [6] | 3.987 | 6.059 | 7.553 | 0.245 | 0.6 |
| YuE2 [59] | 4.105 | 6.399 | 7.460 | 0.354 | 4.8 |
| SFT | 3.908 | 5.992 | 7.331 | 0.351 | 3.6 |
| + GRPO (λ = 0) | 4.154 | 6.363 | 7.436 | 0.310 | 0.0 |
| + AAPO (Cockatiel Singer) | 4.474 | 6.681 | 7.642 | 0.322 | 0.0ii |

SongEval 上，HeartMuLa 为 4.559 分，AAPO 为 4.474 分，YuE2 为 4.105 分，SFT 为 3.908 分。SongBench 上，AAPO 为 6.681 分，YuE2 为 6.399 分，SFT 为 5.992 分。Audiobox 聚合上，AAPO 为 7.642 分，SFT 为 7.331 分。CLAP 上，SFT 为 0.351，AAPO 为 0.322，GRPO 为 0.310。未完成率上，SFT 为 3.6%，AAPO 与 GRPO 均为 0.0%。

SongEval 增益上，AAPO 相对 SFT 为 0.566 分，GRPO 相对 SFT 为 0.246 分，锚定额外为 0.320 分。SongBench 增益上，AAPO 相对 SFT 为 0.689 分，GRPO 为 0.371 分，锚定额外为 0.318 分。Audiobox 增益上，AAPO 相对 SFT 为 0.311 分，GRPO 为 0.105 分，锚定额外为 0.206 分。对齐保持上，AAPO 相对 GRPO 高 0.012，约保留三成若无锚定将丢失的对齐。

失败与保持诊断在同一 500 首生成与同一 500 首教师强制参考输入上进行，生成侧失败定义为无采样结束符或含至少 250 帧即 10 s 相同码连续，两者任一成立判退化，该 10 s 阈值严于训练中 500 帧即 20 s 的循环门，等于阈值时同样计入。参考侧在完整请求下记录条件分支的参考负对数似然与预测熵，比较固定输入上的策略漂移而非歌曲质量。

| Measure | SFT | GRPO | AAPO |
| --- | --- | --- | --- |
| No sampled ⟨eos⟩(songs) | 18 | 0 | 0 |
| Identical-code run ≥10 s (songs) | 28 | 1 | 0 |
| Degenerate, either (songs) | 29 | 1 | 0 |
| Mean duration (s) | 198.8 | 161.6 | 164.1 |
| Reference NLL (nats) | 3.2849 | 3.3051 | 3.3026 |
| Predictive entropy (nats) | 3.2590 | 3.3433 | 3.3312 |

无采样结束符上，SFT 为 18 首，GRPO 为 0 首，AAPO 为 0 首。至少 10 s 相同码连续上，SFT 为 28 首，GRPO 为 1 首，AAPO 为 0 首。任一退化上，SFT 为 29 首，GRPO 为 1 首，AAPO 为 0 首。平均时长上，SFT 为 198.8 s，GRPO 为 161.6 s，AAPO 为 164.1 s。参考负对数似然上，SFT 为 3.2849 自然单位，GRPO 为 3.3051 自然单位，AAPO 为 3.3026 自然单位。预测熵上，SFT 为 3.2590 自然单位，GRPO 为 3.3433 自然单位，AAPO 为 3.3312 自然单位。相对 GRPO，按同页表值四舍五入相减，AAPO 的参考负对数似然低 0.0025 自然单位（3.3051 对 3.3026），预测熵低 0.0121 自然单位（3.3433 对 3.3312）；原文报告的未舍入配对差为 0.0026 自然单位与 0.0124 自然单位，对应相对 SFT 的下降约 12% 与 15%（按同页表值计算约 12% 与 14%），绝对量级小，仅表征保持而非质量。

下面训练动态图按策略更新横轴并置三子图，左为门控奖励均值与组内标准差，中为至少 20 s 循环与无结束符占比，右为平均生成时长，细线为原始批量而粗线为 5 批量滑动平均，蓝色虚线为无锚对照的均值奖励，训练循环阈值为 20 s 而基准诊断为 10 s，有助于区分奖励提升与失败消除是否来自锚定。

![原论文 Figure 5：Training dynamics of the controlled runs (64 rollouts per batch; thin: raw, thick: 5-batch moving…](/audio-research-portal/images/papers/2612.24481/figure-4-98b04dfac198a189.png)

*论文图 4：受控后训练的奖励均值、退化占比与平均时长的更新轨迹（原论文 Figure 5）。*

子图（a）中蓝色均值奖励曲线从首尾 10 批的 0.578 升至 0.737，蓝色虚线无锚对照均值奖励从 0.580 升至 0.738。同一子图橙色图例仅标示 AAPO 的组内标准差一条曲线，该曲线从 0.157 降至 0.018，图中没有橙色无锚对照标准差曲线，无锚对照仅以蓝色虚线标示均值奖励。子图（b）中红色至少 20 s 循环占比从初期约 10% 至 15% 降至 50 次更新后接近零。同一子图橙色无结束符占比同样从初期约 10% 至 15% 降至接近零。子图（c）中蓝色实线与虚线平均时长均从 300 s 附近降至 210 s 附近，80 次后小幅回升，锚定并未带来更高训练奖励或更快失败消除，效果体现在留存评测的对齐与注意力保持上。

### 假设边界与复现前提：单轮训练、参考时长依赖与未验证范围

每种后训练变体仅完成一轮训练，报告区间刻画共同请求之间的变异，未度量训练种子带来的变异，也未做多重比较校正。对照比较共用初始化、请求、采样设置、组合歌曲级奖励、优化器设置与更新次数，仅以注意力锚是否存在为差别，因而能够隔离锚的作用。组内以均值与标准差归一化优势，零方差组不贡献梯度，终止决策随末尾结束符一并强化。比较未包含调优后的词元级相对熵对照，也无匹配帧率与初始化消融，故 25 Hz 的最优性与文本初始化的因果增益均未确立。文本音频对齐未充分检验组合指令跟随，固定输入探针只度量注意力分配与输出分布变化，不构成音乐质量的因果解释。

训练假设参考时长可用，时长因子在 80% 至 125% 内取 1，之外平滑衰减，既抑制过早结束，又不固定生成时长。注意力计算随歌曲长度呈二次增长，更新时缓存末层查询与键并按块重算分布，以控制峰值显存。分词器、码率、波形解码器与自回归结构全程固定，全曲优化在此约束下改善评测质量并减少展开失败。解码采用 50 步欧拉积分且引导系数为 1.5，采样温度为 0.9。评测覆盖 16,384 词元上下文内的英文与中文文本到歌曲请求，更广语种、组合指令与人工听测仍待检验。扰动后相似度只是表征级代理而非知觉等价，主评测器之间存在分歧，制作复杂度为描述轴而非质量偏好，故不把任一自动评分当作完整质量。

推理代码与模型权重的公开可用性尚无法确认，训练数据未公开。试听页地址论文已经给出，本文不转述听感。输出应标明机器生成，模仿可辨识歌手须经本人同意。对照训练曾在 73 次更新时中断并从 60 次恢复，61 至 72 次已丢弃，保留轨迹仍为 120 次更新。锚散度在首轮为零，后续至多 \(9.7 \times 10^{-6}\)，位移虽小但累积保留上下文广度。教师强制通过未见非有限隐值，采样步骤的单次拒识不足以确立稳定性因果，重复运行与调优对照仍待补充。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz 单声道输入编码，25 Hz 帧率对应 40 ms 帧移，码本 32,768 条对应 375 bits/s，波形输出 48 kHz 立体声，重叠解码窗 1,000 帧、步移 750 帧、重叠 10 s，50 步欧拉积分引导系数 1.5
- **训练与评测数据**：语料 7,200,000 首划分 7,150,000 首训练、20,000 首验证与 20,000 首测试，第二阶段保留 5,630,000 首完整歌曲，第三阶段 330,000 首优选对应 1,980,000,000 个音乐词元，后训练用 14,600 个多语种请求，主评测 500 个请求含 452 个英文请求与 48 个中文请求
- **算力与训练耗时**：8 卡加速器 BF16 精度 ZeRO-3 分片，每批 8 个请求每请求 8 首采样歌曲复用 2 个优化轮次，共 120 次策略更新对应 3,840 条保留采样轨迹，采样温度 0.9 条件分支系数 1.0
- **核心超参数与配置**：词表 151,669 条文本外加 3 个控制符与 32,768 个音乐码共 32,769 个动作，优化器 AdamW，学习率热身 5 步后恒定，策略比值裁剪 0.2，锚权重 0.5，至少 500 个相同码连续即 20 s 判零等于时同样触发，时长 80% 至 125% 内等于 1
- **推理速度与部署开销**：上下文 16,384 个词元支持近 11 分钟音乐，解码 50 步欧拉积分引导系数 1.5，温度 0.9 无截断采样，二次注意力按块重算控制峰值显存，原文未披露 RTF 与单条时延实测值
- **开源产物与协议状态**：推理代码与模型权重的公开可用性尚无法确认，训练数据未公开，试听页地址论文已经给出但本文不转述听感
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.24481v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：AAPO 在同一 500 请求上 SongBench 6.681 分与 Audiobox 7.642 分高于全部五套外部完整系统，且三项评分均高于受控 GRPO 对照与 SFT 起点。

- 核心优势：同奖励同请求同更新数下无锚定 GRPO 对照与 AAPO 直接对比分离锚定效应，500 首中退化从 SFT 起点 29 首降至 GRPO 的 1 首与 AAPO 的 0 首。

- 核心优势：保留 25 Hz 歌词感知单码流与 Qwen3-4B 统一主干，固定分词器与解码器仅更新策略，训练锚定散度至多 9.7×10⁻⁶而累积保留效应可测。

- 主要短板：三项主评分为自动评分器判断，所见正文未提供人工主观听测，且 CLAP 0.322 低于 SFT 起点 0.351，SongEval 4.474 低于 HeartMuLa 4.559，主客观一致性无法核对。

- 主要短板：每种后训练变体仅一次运行，请求级区间不度量训练种子变异，固定 25 Hz 与文本初始化最优性未经消融且缺调谐词元级 KL 基线。

- 主要短板：宣称 16384 词元支持约 11 分钟音乐却未给实测 RTF、前瞻延迟及硬件规格，训练引入随长度二次注意力计算，无端到端部署实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
