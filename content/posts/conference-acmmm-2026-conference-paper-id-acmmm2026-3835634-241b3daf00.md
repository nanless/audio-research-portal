---
title: "Listening with Time: Precise Temporal Awareness for Long-Form Audio Understanding"
date: 2026-12-15
draft: false
description: "长音频时间对齐随音频时长增长而恶化，LAT-Audio 以全局时间线加带工具多轮推理缓解漂移，作者报告三项相对提升，代价为多轮开销与复杂场景剩余误差。"
tags: ["基准测试", "数据集", "工具增强与约束解码", "音频字幕生成", "音频时间定位"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长时间音频的时间感知：全局时间线与带工具的多轮推理"
paper_digest_original_title: "Listening with Time: Precise Temporal Awareness for Long-Form Audio Understanding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835634"
paper_digest_workbench_source_sha256: "d848746a8fd1c573ff0e7fcc188211b3ad26ecbd34a812b6f5fc5635753b737b"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835634"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.22245v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频时间定位"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "长音频时间对齐随音频时长增长而恶化，LAT-Audio 以全局时间线加带工具多轮推理缓解漂移，作者报告三项相对提升，代价为多轮开销与复杂场景剩余误差。"
paper_digest_reader_sections: [{"heading":"长音频越长越偏：时间幻觉与戳漂移的瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"全局时间线打底，工具调用逐步收窄：渐进推理总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四轨道原子标注与人工核验：数据底座如何建成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段监督与强化：冻结边界与奖励去向","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果、消融与时长鲁棒性：增益前提与未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、代价与复现前提：多轮工具调用的开销","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Northwestern Polytechnical University, Xi’an, China"],"name":"Mingchen Shao"},{"affiliations":["Independent Researcher, Beijing, China"],"name":"Hang Su"},{"affiliations":["Northwestern Polytechnical University, Xi’an, China"],"name":"Wenjie Tian"},{"affiliations":["Northwestern Polytechnical University, Xi’an, China"],"name":"Bingshen Mu"},{"affiliations":["Northwestern Polytechnical University, Xi’an, China"],"name":"Zhennan Lin"},{"affiliations":["Independent Researcher, Beijing, China"],"name":"Lichun Fan"},{"affiliations":["Independent Researcher, Beijing, China"],"name":"Zhenbo Luo"},{"affiliations":["Independent Researcher, Beijing, China"],"name":"Jian Luan"},{"affiliations":["Northwestern Polytechnical University, Xi’an, China"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"2bccd7a0ea67a3575861d53a11ec52d5f52f9e258d9dc656d73f624ee286d3c0","url":"/audio-research-portal/client/papers/2026-12-15/conference-241b3daf00f8c8aaba4df57c/citation.bib"},"citation.json":{"sha256":"102aefeb504b444529e248777ca3daf4a545f591b03a8807b89091864726b132","url":"/audio-research-portal/client/papers/2026-12-15/conference-241b3daf00f8c8aaba4df57c/citation.json"},"citation.ris":{"sha256":"c306726dde4b5c04475fee453dc19fe6de91591be805aabbc426f9c87980513a","url":"/audio-research-portal/client/papers/2026-12-15/conference-241b3daf00f8c8aaba4df57c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"211c7cd170d7255f0b74fc35f175dae9a36a75fb19af866b5139d71368f04121","url":"/audio-research-portal/client/papers/2026-12-15/conference-241b3daf00f8c8aaba4df57c/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835634"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835634"
paper_digest_conference_doi: "10.1145/3767308.3835634"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835634"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.22245v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "158d0bdfb30bfd610cc6b8f79babebe148a12f4615fabef7472e908c46145380"
paper_digest_api_reader_plan_sha256: "b97c295d7f0f2cb4f8fdd5083a38ad35e0fb7511bbf45d0e7ec2f8903ce341c0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b584fbc122031c152d7683d24519b4c7be28c17eeb0d26f3432e1aa9f1b557c8"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "53a4fc8d267db8bcbd8ba102d6924c72c9415e75039fd1a6f98c89a9bdb3bbc4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f4a26e334fb0bb29c07113d4300fda213316f8e7ca85e6aef14993f9a26b95b1"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "577affe74402843dacadf08b35c2482dba53e131efb5fe54cbc2ead11385f17e"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b86da576c22ecf769fa83fe8ef9f6c1248c7c1e29f4def2bd29b74c2380867ba"
paper_digest_publication_view_derivation_sha256: "727565214d586f07577f17f661509b103e2c98721ff3ff4be327cfd04d5b9fc6"
paper_digest_publication_view_article_sha256: "0aa21fefae407edb64f43762ab17fa64a4d952c4839c3e1536d7e636936afc69"
---

# 📄 长时间音频的时间感知：全局时间线与带工具的多轮推理

> 英文题目：*Listening with Time: Precise Temporal Awareness for Long-Form Audio Understanding*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835634`
> DOI：`10.1145/3767308.3835634`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835634) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.22245v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 7.5/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Mingchen Shao：Northwestern Polytechnical University, Xi’an, China
- Hang Su：Independent Researcher, Beijing, China
- Wenjie Tian：Northwestern Polytechnical University, Xi’an, China
- Bingshen Mu：Northwestern Polytechnical University, Xi’an, China
- Zhennan Lin：Northwestern Polytechnical University, Xi’an, China
- Lichun Fan：Independent Researcher, Beijing, China
- Zhenbo Luo：Independent Researcher, Beijing, China
- Jian Luan：Independent Researcher, Beijing, China
- Lei Xie：Northwestern Polytechnical University, Xi’an, China

## 📌 核心摘要

**问题与瓶颈：** 长时音频时间感知要求模型同时理解内容并精确定位事件，输入为最长 30 分钟的含语音、声音与音乐的混合音频，输出为带起止时间的密集描述、给定查询的时间区间或给定区间的描述。现有大音频语言模型（LALM）在短音频上尚可，随时长增长出现时间幻觉与时间戳漂移，前者指预测事件落在有效时间范围之外，后者指对齐随时间逐步偏离，且在长输入后急剧恶化。根因在于缺乏带精确时间标注的长时多场景双语数据与基准，长上下文导致注意力稀释与位置外推困难，而分块滑动窗口又破坏全局结构与时间连续性，音频事件连续重叠弱边界使问题比视频更难。

**核心思路与方法架构：** 与直接长上下文建模或滑动窗口基线不同，本文增量在于渐进式全局到局部推理，先构建全局时间线再用工具迭代细化，保留骨干理解能力而缩小时间上下文。沿长音频样本看，输入经 2 倍时间下采样压缩为稀疏帧并由模型先生成带起止时间与语义描述的全局时间线，再以该时间线为对齐的上下文迭代执行思考、调用裁剪工具获取局部原音频、全分辨率编码补充细节并修正答案。训练分三阶段全参数微调 Qwen3-Omni-30B-A3B-Instruct，先监督生成全局时间线，再监督全轨迹推理，最后用组相对策略优化强化多轮决策，推理时裁剪音频不做下采样以保留局部细节，时间匹配用交并比而语义用 FENSE 评分。

**关键实验与核心代价：** 在 LAT-Bench 中文密集音频描述平均分上，LAT-Audio 为 46.8，高于 Gemini-3.0-Pro 的 42.5，正文称相对提升 10.11% 且该口径对应中文平均分。在 LAT-Bench 时间定位中文平均交并比上，LAT-Audio 为 47.2，高于 Gemini-2.5-Pro 的 40.3，正文称提升 17.1% 且该口径对应中文平均交并比。在定向描述中文 FENSE 上，LAT-Audio 为 62.0，高于 Gemini-2.5-Pro 的 58.1，英文对应为 68.7 对 63.0，评测均为自动指标而无人工主观 MOS 对照。在 BLAB 广告定位子集上，LAT-Audio 的平均交并比为 49.3，高于 Gemini-2.5-Pro 的 43.8。主导消融显示去掉全局时间线后中文时间定位平均交并比从 47.2 变为 41.6，去掉 Think-With-Audio 思维链后变为 38.9，多轮工具调用带来额外计算开销而原文未给出延迟或吞吐实测。

**适用边界与深读导览：** 结论成立于最长 30 分钟的中英文六类场景音频与自动指标之下，未覆盖更长音频、单音频之外的多模态输入与实时部署，作者亦承认多轮工具调用增加开销。附录推理轨迹示例可对照时间幻觉如何被约束，但无音频演示页可试听。建议深读时重点核查全局时间线与迭代裁剪如何分工缩小时间上下文，以及下采样倍率与阈值对定位与描述的权衡。

## 🔗 开源与复现资源

- 模型相关资源：<https://github.com/alanshaoTT/LAT-Audio-Repo> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 数据相关资源：<https://github.com/alanshaoTT/LAT-Audio-Repo> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长音频越长越偏：时间幻觉与戳漂移的瓶颈

长音频理解要求模型同时听懂内容并给出事件在时间轴上的位置，输入为时长为 \(T\) 的音频序列 \(A\)，输出涉及起止时间戳与自然语言描述。原文把这一能力称为长音频时间感知，覆盖密集音频描述、时间定位与定点描述三项任务。密集音频描述要输出多个三元组 \((t_i^s,t_i^e,c_i)\)，时间定位要根据文本查询返回 \((t_s,t_e)\)，定点描述则根据给定区间生成描述 \(c\)。短片段上表现良好的大音频语言模型在数分钟至 30 分钟输入上迅速退化，时间对齐随音频时长增长而变差。

为建立直觉，先看任务示例与典型失败的对照。左上给出波形与 00:00 至 25:18 的时间轴，蓝色框为用户提问，绿色框为人工真值，粉色框为 Gemini 的预测。阅读时先对照同一行的起止时间是否超出音频总长，再看密集描述中后段时间戳是否整体后移，左下定点描述则比较语义是否偏离指定区间。

[![原论文 Figure 1：Examples of LATA tasks and typical failures: temporal hallucinations and timestamp drift.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f3b4fb8382ba/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f3b4fb8382ba/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：三任务示例与失败对照：定位越界、描述漂移与定点语义偏离（原论文 Figure 1）。*

该示例中时间定位查询要求找出说话人首次以互动引导语气询问观众对人工智能潜力的时刻，人工真值给出 24:33 至 25:01， Gemini 给出 29:58 至 31:09， 后者起点已超出 25:18 的音频总长，属于落在有效时间范围之外的幻觉。密集描述中人工真值末段为 24:51 至 25:18， Gemini 末段写成 32:31 至 33:58， 同样越界且整体后移，属于随音频时长增长而累积的戳漂移。定点描述限定 18:24 至 18:40， 人工真值围绕凯旋管弦乐与车流讲述波茨坦广场的历史对照， Gemini 则写成车祸与葬礼，说明时间未对齐会连带语义偏离。

两类主流路线都难以兼顾全局与精度。端到端长上下文把高帧率音频编码为很长的词元序列直接建模，计算与显存开销大，还面临注意力稀释与位置编码外推困难。按 60 秒无交叠切块的滑动窗口把长音频拆成短块分别推理再拼接，虽降低单次上下文长度，却切断全局结构与时间连续性。对强长上下文的 Gemini-2.5-Pro， 切块反而损害时间推理。对音频而言，事件常常连续、交叠且边界模糊，不像视频可借助动作或场景切换推断边界，因此大时间跨度下的精确定位更为困难。

### 全局时间线打底，工具调用逐步收窄：渐进推理总览

LAT-Audio 把大时间跨度问题拆成先全局后局部的渐进推理。先用下采样音频构建全局时间线 \(Z_g\)，形式为多个 \((t_k^s,t_k^e,d_k)\) 有序段，\(t_k^s\) 与 \(t_k^e\) 为第 \(k\) 段起止时间戳，\(d_k\) 为语义描述，\(K\) 取 2 至 5 应对最长 30 分钟输入。以 1 秒音频为贯穿示例，原文未披露采样率、帧长、步长、通道数与编码器输出维度，故只能追踪相对变化。1 秒波形经音频编码器得到稠密帧序列，第一阶段经 2 倍时间下采样得到稀疏帧，与问题词元一起送入思考器生成全局时间线。第二阶段按需裁剪原音频片段并以全分辨率编码得到局部稠密帧，再与全局时间线融合推理。

下图左侧展示两阶段执行路径，右侧展示 3 种任务的推理范式，图例用不同色块区分音频帧、稀疏帧、问题、全局时间线、思考、工具调用与裁剪稠密帧。阅读时先看左侧第一轮如何把下采样帧压缩为全局时间线，再看第二轮如何用工具返回的裁剪片段进行多轮思考，最后对照右侧密集描述、时间定位与定点描述 3 条分支的箭头走向。

[![原论文 Figure 4：Overall framework of LAT-Audio.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-4.png)

*论文图 4：两阶段全局到局部推理：下采样时间线打底与工具裁剪迭代（原论文 Figure 4）。*

左侧第一阶段把长音频下采样为稀疏帧，思考器输出全局时间线、思考与工具调用。第二阶段根据工具调用裁剪原音频，获得的局部片段以全分辨率编码为稠密帧，与全局时间线、问题与历史思考一起作为上下文进入下一轮思考器。推理在输出满足格式的最终答案或达到最多 4 轮时停止。右侧密集描述对全局时间线中每段依次裁剪并生成描述后按时间拼接。时间定位先从全局时间线选出候选段，再在候选内细化定位。定点描述先裁剪目标区间再结合全局时间线生成并精炼描述。原文称按需采样把 TAG 与 TAC 的输入词元降至约一半， DAC 为约 1.5 倍，字面如此报告，未解释 1.5 倍的口径。

此处需区分三组概念。训练时方向为前向监督与强化，没有反向采样式的去噪过程。推理时的多轮裁剪不是训练反向，而是按需检索。检索指工具调用 \(crop\_audio\) 按预测起止从原音频取出局部片段，融合指把该局部稠密帧与全局时间线共同作为思考器的条件上下文，二者分工不同。全局时间线提供对齐的时间语义背景，局部证据提供细节校准，二者互补而非互相替代。

### 四轨道原子标注与人工核验：数据底座如何建成

数据流程从野外长音频筛选开始，按模态组合与声学复杂度定义 6 种场景。S1 为语音与事件交替，语音与声音强耦合且频繁切换。S2 为复杂语音，包含多说话人与丰富情感变化。S3 为动态环境，背景噪声与突发声学变化多。S4 为语音音乐声音混合，语音叠加音乐或原媒体音频。S5 为干净结构化语音，录制清晰且信息密集。S6 为极复杂音频，语音、音乐与事件高度交叠。人工按该分类挑选，保证语言、时长与场景的均衡覆盖。

下图把流程分成 4 列，从左至右依次为音频来源筛选、原子标注生成、多任务标签构建与人工核验。阅读时先看左侧如何从野外音频经时长过滤与场景人工挑选得到多样长音频，再看中间如何切成 5 分钟块并行标注 4 轨道，最后看右侧如何经任务提示生成三类标签并经人工修正入库。

[![原论文 Figure 2：Overview of LAT-Pipe.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-2.png)

*论文图 2：野外音频筛选、四轨道标注、多任务生成与人工核验流程（原论文 Figure 2）。*

中间原子标注把每块音频分解为语音、声音事件、音乐与环境声 4 个平行轨道。语音轨道给出句子级时间戳、转录文本与说话人属性，包含性别、年龄与情感状态。非语音轨道给出带时间戳的描述。示例中音乐轨道记录 7:46 至 7:48 的放克过渡提示，声音事件记录陶瓷罐盖的轻响，环境声记录室内混响。语音时间戳再经 LLM-ForceAligner 做强制对齐后合并为全片原子标注。右侧按任务提示生成密集描述、定位问答与定点描述三类标签。末列经人工修正后形成 LAT-Chronicle，包含 1k 小时中文与 200 小时英文。

说话人分离标注要回答谁在何时以何种状态说话。附录 1 分钟示例中 00:03 至 00:09 为年轻成年男性兴奋讲述电车价格与随音乐律动的灯光， 00:10 至 00:15 为同一说话人惊讶谈论摄像头取代后视镜， 00:32 至 00:33 叠加汽车交互的电子蜂鸣， 00:00 至 00:09 垫有轻电子背景音乐， 00:00 至 01:00 为安静室内展厅环境。原子层对语音做强制对齐以收紧边界，非语音轨道控制幻觉与偏差，任务层对定位与定点样本逐条人工复核，密集描述采用多人共识与专家终审。

### 三阶段监督与强化：冻结边界与奖励去向

训练底座采用 Qwen3-Omni-30B-A3B-Instruct，经 Swift 框架做全参数微调，音频特征做 2 倍时间下采样。第一阶段用每条音频的全局时间线做监督微调，得到 7K 个训练样本。第二阶段为每组问答构建完整推理轨迹，得到 30K 个样本。第三阶段用第二阶段模型对同一输入采样 8 次，挑选包含正确与错误推理的轨迹做强化，得到 2.5K 个训练实例。三个阶段学习率分别为 \(1e-6\)、\(1e-5\) 与 \(1e-6\)， GRPO 组大小为 8， 最大推理轮数为 4。原文未披露优化器、批大小、显存与整批耗时，温度等解码参数仅称默认，未给出具体数值。

奖励由格式奖励与任务奖励相加得到。设每次输入采样 \(K\) 条轨迹，第 \(k\) 条完整轨迹记为 \(y^{(k)}\)，包含思考步与最终预测 \(\hat{a}^{(k)}\)。格式奖励判断轨迹是否符合预设结构，符合取 1， 否则取 0。任务奖励按任务取不同评价，定位任务用预测区间 \(\hat{z}^{(k)}\) 与真值 \(z^{\star}\) 的 \(IoU\) 加上中点靠近真值的指示项，密集描述直接用样本级 \(S_{DAC}\)，定点描述用 FENSE（描述语义评价分）计算生成描述与参考的相似度。两项奖励共同驱动 GRPO 更新多轮决策，输出的时间线为有序时间语义段，每轮轨迹固定为思考、工具调用、工具返回与作答的模式。

评测指标区分时间与语义。定位任务用预测 \((\hat{t}_s,\hat{t}_e)\) 与真值 \((t_s,t_e)\) 的 \(IoU\)，同时报告平均 \(IoU\) 与阈值 \(\tau \in \{0.3,0.5,0.7\}\) 下的召回，满足 \(IoU \ge \tau\) 即判正确，相等时也算正确。密集描述先为每个真值段匹配 \(IoU\) 最大的预测段，若最大 \(IoU \ge \tau\) 则该段得 \(FENSE(c_i,\hat{c}_{j^{\star}})\)，否则得 0 分。样本级得分 \(S_{DAC}\) 为 \(N\) 个真值段得分的算术平均，这是按样本内合并而非跨样本宏平均。最终报告 \(\tau\) 取 0.3、0.5、0.7 时的分数及其平均。定点描述对给定区间直接计算 \(S_{TAC}=FENSE(c,\hat{c})\)。

教学例子：设某密集描述样本有 \(N=2\) 个真值段，第一段与最优预测的 \(IoU\) 为 0.6 且对应 FENSE（描述语义评价分）为 0.8， 第二段最优 \(IoU\) 为 0.2。取 \(\tau=0.3\) 时，第一段因 0.6 \(\ge\) 0.3 得 0.8 分，第二段因 0.2 \(\lt \) 0.3 得 0 分，样本级 \(S_{DAC}=(0.8+0)/2=0.4\)。该结果去向为该阈值下的样本得分，再与其他阈值下的得分平均得到最终密集描述分。此为方法说明用例，数值非原文实测。

### 主结果、消融与时长鲁棒性：增益前提与未胜出项

评测在 LAT-Bench 与 BLAB 上进行。LAT-Bench 为从 LAT-Chronicle 划分的保留集，共 40 小时音频，含 25 小时中文与 15 小时英文，支持最长 30 分钟输入，覆盖密集描述、时间定位与定点描述三项任务。BLAB 取最长 30 分钟子集做广告定位迁移。基线分两类，一类是直接处理最长 30 分钟的端到端长上下文模型，含 Gemini-2.5-Pro、Gemini-3.0-Pro 与 Qwen3-Omni，每模型独立运行 3 次取平均，Gemini 经应用编程接口以默认解码参数访问，Qwen3-Omni 本地部署推理，温度等缺值原文未披露。另一类是把长音频切成 60 秒无交叠块的滑动窗口，原文说明该切分兼顾局部语义完整与多数模型输入长度限制，密集描述按块生成再按块起始偏移换算为全局时间戳后拼接，定位按块二值判断取首个肯定块并换算为全局区间，定点描述直接裁剪目标区间生成描述。

#### 主结果相对提升

下表汇总原文第 6.2 节以文字给出的相对提升口径，保留任务、对照模型与百分比，不把百分比与某两格绝对值直接等同。原文未披露这些百分比的分母是中文、英文还是合并平均，也未说明是平均交并比还是召回口径，因此这里只转述作者报告的相对提升，不自行相除验证，阅读时以任务与对照模型为比较基准。

| 对比基线 | 任务 | 原文报告的相对提升 |
| --- | --- | --- |
| Gemini-2.5-Pro | LAT-Bench 时间定位 | 17.1% |
| Gemini-2.5-Pro | BLAB 广告定位 | 13.8% |
| Gemini-3.0-Pro | 密集描述平均分 | 10.11% |

这一对照说明全局结构的作用存在条件差异。作者称时间定位上超越强对照，密集描述上超越 Gemini-3.0-Pro。滑动窗口对照呈现分化，强长上下文的 Gemini-2.5-Pro 切块后明显退化，说明破坏全局结构损害时间推理。Qwen3-Omni 切块后有所提升，因其长上下文定位能力弱而短块相对较好。Audio-Flamingo3 与 Step-Audio-R1.1 在短块上已缺时间感知，切块无改善。Time-Audio 因训练数据有限整体偏弱。这些定性判断均来自原文第 6.2 节文字，未给出逐格方差带。滑动窗口下密集描述的块内相对时间戳需叠加块起始偏移，定位需顺序遍历各块并取首个肯定回答，定点描述则直接利用裁剪片段的完整细节，这些执行差异决定了全局连续性损失与局部清晰度增益的权衡。

#### 时长与场景鲁棒性

下图分上下两排展示时长与场景的影响，上排为时间定位、密集描述与定点描述随 0 至 5 分钟到 25 至 30 分钟的变化曲线，纵轴均为 Performance (%)，3 条曲线分别为 LAT-Audio 蓝色实线圆点、Gemini-2.5-Pro 绿色虚线三角与 Qwen3-Omni 橙色点线方块。下排为 6 种场景 S1 至 S6 的分组柱，颜色与上排对应。阅读时先看上排各子图曲线的斜率与间距变化，再看下排 S6 是否普遍偏低，以区分时长退化与场景难度两类影响。

[![原论文 Figure 5：Model performance across duration and scenarios.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d49e1368d876/figure-5.png)

*论文图 5：时长增长与场景复杂度下的性能变化：三模型三任务对照（原论文 Figure 5）。*

上排时间定位子图中 LAT-Audio 蓝色实线随音频时长增长缓慢下降，Gemini-2.5-Pro 绿色虚线在 15 分钟后急剧下跌，原文举例从 62.6 跌至 16.1，而 LAT-Audio 从 68.4 降至 35.2，降幅明显更小。密集描述子图呈现类似趋势，蓝色实线从 0 至 5 分钟高位缓慢回落并在后段趋稳，绿色虚线在中段后加速下滑，橙色点线全程偏低且起伏有限。定点描述子图中 LAT-Audio 蓝色实线在各时长段保持平稳，绿色虚线在 15 分钟后下滑，橙色点线全程偏低。例外出现在定点描述 0 至 5 分钟条件，绿色三角略高于蓝色圆点，不能称全时长全面高于。下排各场景中 S6 复杂音频下三模型均偏低，说明高密度交叠使时间推理更难。

下表把原文文字中给出的时长掉落示例整理为区间变化，保留原文未在同句标注单位的写法，量纲见上图纵轴 Performance (%)，不逐格追加百分号。阅读时把起点理解为短音频条件，终点理解为长音频条件，比较同一模型内的掉落幅度而非跨模型绝对值，重点看超过 15 分钟后的斜率差异。

| 模型 | 任务 | 原文描述的时长变化 |
| --- | --- | --- |
| Gemini-2.5-Pro | TAG | 从 62.6 至 16.1 |
| LAT-Audio | TAG | 从 68.4 至 35.2 |

从区间变化看，时长拉长带来的退化幅度差异明显。Gemini-2.5-Pro 在超过 15 分钟后急跌，Qwen3-Omni 随音频时长稳步退化，LAT-Audio 降幅最小，体现全局到局部推理对长输入的稳健性。但原文未给出各时长段样本量与置信区间，也未报告方差，不能判断 0 至 5 分钟定点描述中绿蓝差异是否显著。场景维度上 S6 的普遍偏低提示复杂声学仍是未解决的难点。

#### 标注质量与消融取舍

下表整理原子层与任务层质量控制中带单位的实测数值，每格保留原文同格单位。语音与非语音采用不同口径，语音看强制对齐前后偏差，非语音看幻觉率与偏差，任务层看标注者间一致性，三者量纲不同不能直接比较大小，阅读时按环节分别理解其质量含义。

| 环节 | 指标 | 原文数值 |
| --- | --- | --- |
| 语音强制对齐 | 句子级平均偏差 | 从 672 ms 至 102 ms |
| 非语音轨道 | 幻觉率 | 1.31% |
| 非语音轨道 | 平均时间戳偏差 | 809 ms |
| 时间定位标注一致性 | 平均 IoU | 0.897 |
| 定点描述标注一致性 | 一致率 | 0.895 |

从环节口径看，消融能隔离的因素与缺失对照需要分别理解。仅用原始问答微调的 QA-only SFT 较基座提升但仍比完整模型低约 22%，说明数据有效但渐进推理不可或缺。去掉全局时间线与去掉 TWA-CoT 均导致全任务下降，二者结合最优，说明全局结构与局部精炼互补。去掉第三阶段强化导致一致退化，再去掉第一阶段全局时间线监督退化更大。2 倍下采样带来约 5% 增益，4 倍与 8 倍则显著退化。原文未报告消融的方差与显著性，也未评测实时延迟下的取舍。人工听测方面，全文用 \(IoU\) 与 FENSE 描述语义评价分评价，未见 MOS、CMOS、ABX 及听众数与置信区间，神经代理指标亦未使用。

### 边界、代价与复现前提：多轮工具调用的开销

框架假设输入为单条最长 30 分钟音频，不扩展到多音频或音视频多模态。渐进推理依赖多轮思考与工具调用，每轮需编码裁剪片段并重新推理，带来额外计算开销，在实时场景受限。原文明确该代价为局限之一。场景上 S6 类高交叠、高密度内容下所有模型均明显下降，说明重叠语音、音乐与事件同时出现时边界更模糊，现有全局到局部仍难完全解决。语言上仅覆盖中文与英文，时长上未验证超过 30 分钟的外推。

复现前提需区分三件事。代码与数据方面，作者给出 GitHub 仓库链接，模型资源与数据集资源当前可用，已公开，覆盖数据集、基准与模型，权重文件组织与可运行条件以仓库页面为准，所给材料未见运行脚本清单。系统能否直接运行取决于本地环境与推理硬件，原文仅说明基于 Qwen3-Omni-30B-A3B-Instruct 与 Swift 框架做全参数微调，未披露训练硬件型号数量与耗时，也未披露推理延迟、吞吐与显存占用，因此不能承诺开箱即用的实时性能。

所给材料可见附录覆盖原子标注示例、多轮推理轨迹与基线评测细节。附录给出 1 分钟展厅示例的 4 轨道标注，密集描述、定点描述与时间定位 3 条推理轨迹的思考、工具调用与工具返回，以及密集描述统一提示与滑动窗口 60 秒块的拼接规则。案例研究对比 23:27 音频末 4 分钟， Gemini 预测末端达 27:48 超出总长，而 LAT-Audio 保持在总长内。若使用演示，建议对照基线试听同一长音频的首尾段，重点核对时间戳是否越界与语义是否连贯，不依据本文臆测听感或编造网址。

综合来看，工作以数据、基准与模型三件套补齐长音频时间感知的缺口。全局时间线先给出对齐的时间语义背景， TWA-CoT 再以裁剪证据迭代校准，评测显示长输入下掉落更小。代价是多轮调用的开销与复杂场景的剩余误差。后续可沿效率优化与多模态扩展推进，但在当前证据下，任何超出 30 分钟、超出中英文或超出所列场景的结论都缺乏支撑。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与通道数，仅披露 2 倍时间下采样构建全局时间线，推理用全分辨率局部帧，最长支持 30 分钟输入，滑动窗口对照用 60 秒无交叠块，最大推理轮数为 4。
- **训练与评测数据**：训练数据来自 LAT-Chronicle，含 1k 小时中文与 200 小时英文，覆盖 6 种场景与 0 至 30 分钟时长段。第一阶段用全局时间线得 7K 样本，第二阶段用完整推理轨迹得 30K 样本，第三阶段经 8 次采样筛选得 2.5K 样本。评测用 LAT-Bench 共 40 小时，含 25 小时中文与 15 小时英文，另取 BLAB 最长 30 分钟子集做广告定位迁移。
- **算力与训练耗时**：原文未披露训练所用硬件型号数量与训练耗时，仅说明基于 Qwen3-Omni-30B-A3B-Instruct 经 Swift 框架做全参数微调，基线中 Gemini 经应用编程接口访问，Qwen3-Omni 本地部署推理，温度等解码参数仅称默认。
- **核心超参数与配置**：三个阶段学习率分别为 1e-6、1e-5 与 1e-6，GRPO 组大小为 8，每实例采样 8 次，全局时间线段数取 2 至 5，阈值取 0.3、0.5 与 0.7，满足 IoU ≥ 阈值判正确且相等时也算正确，最大推理轮数为 4，音频特征做 2 倍时间下采样。
- **推理速度与部署开销**：原文未披露延迟、吞吐与显存占用，仅说明多轮工具调用带来额外计算开销并限制实时场景，按需采样把 TAG 与 TAC 输入词元降至约一半，DAC 为约 1.5 倍，字面如此报告，未解释口径。
- **开源产物与协议状态**：作者给出仓库链接，模型资源与数据集资源当前可用，已公开，覆盖数据集、基准与模型，权重文件组织与可运行条件以仓库页面为准，所给材料未见运行脚本清单。
- **附录与补充材料要点**：所给材料可见附录含 1 分钟四轨道原子标注示例，三类任务多轮推理轨迹示例，密集描述统一提示与滑动窗口 60 秒块拼接规则，以及 23 分 27 秒音频末 4 分钟案例，Gemini 末端达 27 分 48 秒超出总长。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：LAT-Audio 在 LAT-Bench 中文 TAG 平均交并比 47.2 对 40.3、英文 50.0 对 45.3 及 DAC 中文 46.8 对 42.5 上超越最强 Gemini 基线并在 BLAB 以 49.3 对 43.8 实现跨基准泛化。

- 核心优势：四轨原子标注经强制对齐使语音偏差从 672 ms 降至 102 ms 且非语音幻觉率仅 1.31%，去掉全局时间线中文 TAG 从 47.2 降至 41.6、去掉 TWA-CoT 降至 38.9 的直接消融支撑了分工主张。

- 主要短板：正文称 BLAB 超出 Gemini-2.5-Pro 达 13.8%，但表内平均交并比 49.3 对 43.8 换算相对增幅约 12.6% 且原文未解释，存在表文算术口径自相矛盾。

- 主要短板：密集描述与定向描述仅用交并比与 FENSE 自动代理指标评分，未设人工主观 MOS 对照与置信区间，主客观一致性完全无法判断。

- 主要短板：三阶段全参数微调仅给出 7k、30k、2.5k 样本量与学习率及组大小 8 等，未说明优化器批量步数硬件与解码设置及三阈值平均加权方式，关键复现配置缺失较多。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
