---
title: "ATRIE: Adaptive Tuning for Robust Inference and Emotion in Persona-Driven Speech Synthesis"
date: 2026-12-14
draft: false
description: "以 14B 大模型离线蒸馏轻量韵律控制器，结合静态音色轨与动态韵律轨，在动漫角色语音合成与跨模态人设检索上同时提升一致性与表现力，但自然度与速度仍各有代价。"
tags: ["对比学习", "知识蒸馏", "音频检索", "文本到语音"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "角色声音如何既保真又传情：ATRIE 的双轨蒸馏与检索复用"
paper_digest_original_title: "ATRIE: Adaptive Tuning for Robust Inference and Emotion in Persona-Driven Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810570"
paper_digest_workbench_source_sha256: "f48db241b12bb64749f8479f3794d5c44bedc8a19c1115026c13955debc18319"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810570"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.19055v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以 14B 大模型离线蒸馏轻量韵律控制器，结合静态音色轨与动态韵律轨，在动漫角色语音合成与跨模态人设检索上同时提升一致性与表现力，但自然度与速度仍各有代价。"
paper_digest_reader_sections: [{"heading":"为何角色感与情感力总难两全","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"离线蒸馏与在线推理如何分工协作","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"静态音色轨、动态韵律轨与参考选择","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主表、跨角色泛化与跨模态检索的收益与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉大模型、对比约束与正确参考会失去什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、失效案例与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Guangdong University of Technology, Guangzhou, China"],"name":"Aoduo Li"},{"affiliations":["Guangdong University of Technology, Guangzhou, China"],"name":"Haoran Lv"},{"affiliations":["Guangdong University of Technology, Guangzhou, China"],"name":"Hongjian Xu"},{"affiliations":["South China University of Technology, Guangzhou, China"],"name":"Shengmin Li"},{"affiliations":["South China University of Technology, Guangzhou, China"],"name":"Sihao Qin"},{"affiliations":["Shenzhen Polytechnic University, Shenzhen, China"],"name":"Zimeng Li"},{"affiliations":["University of Macau, Macau, China"],"name":"Chi Man Pun"},{"affiliations":["Huizhou University, Huizhou, China"],"name":"Xuhang Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"05824d328c7e12e052d7b2143d03621c98ed0fc8b5a4672de9672506bbf8feb2","url":"/audio-research-portal/client/papers/2026-12-14/conference-b9028279a361d711da2b3730/citation.bib"},"citation.json":{"sha256":"14c461d721017b364a6cbdd8c423041fc9d591da0086b5abf98a2400b5890712","url":"/audio-research-portal/client/papers/2026-12-14/conference-b9028279a361d711da2b3730/citation.json"},"citation.ris":{"sha256":"e8a00ed441ee85ea600401345c3127d9fec0ea6356d11d1060767cdbf17f23bc","url":"/audio-research-portal/client/papers/2026-12-14/conference-b9028279a361d711da2b3730/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b14a406ba7e5c442e8c994c2f6f8e709279c2daf59b0163b795b0237359696be","url":"/audio-research-portal/client/papers/2026-12-14/conference-b9028279a361d711da2b3730/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810570"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810570"
paper_digest_conference_doi: "10.1145/3805622.3810570"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810570"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.19055v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6759eec95f5ef25614973b64e5ccd0afedd3aa3f885871d6e591f6ec4118f18f"
paper_digest_api_reader_plan_sha256: "977fb82a91dcbefa7faed8e3b6d7c0c860e6936a68738e2fef8df3f1001c18b3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "27115e44574d59e9e7c680a08fade080b8eac919a62f304c22ec13c3d6215fdc"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2fcfebe86b09e30752d370eb3ffadf332c4cb74393d64de8532d87fa0d21f2fc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6fb87d26503f6952cc778473ef5d325c8ea32c9e4ce1b335d15decef87a0e676"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "68505e5c836ce13887373e6abf7583e3080f9dfd1a36709e1ec88f1738589b37"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b83564f21ec27779b33d9af3ade637857d495ccd9d4c2f033c668d49f174108d"
paper_digest_publication_view_derivation_sha256: "d24627cd65c0128767cc850d23dc8c17b9b73fd2b42399a90a4ca5acbb990a02"
paper_digest_publication_view_article_sha256: "c20fbaec6006e0da03304f9e8f9f94be168e3363fc65d869a77b27415ae6c67c"
---

# 📄 角色声音如何既保真又传情：ATRIE 的双轨蒸馏与检索复用

> 英文题目：*ATRIE: Adaptive Tuning for Robust Inference and Emotion in Persona-Driven Speech Synthesis*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810570`
> DOI：`10.1145/3805622.3810570`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810570) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.19055v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.1/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Aoduo Li：Guangdong University of Technology, Guangzhou, China
- Haoran Lv：Guangdong University of Technology, Guangzhou, China
- Hongjian Xu：Guangdong University of Technology, Guangzhou, China
- Shengmin Li：South China University of Technology, Guangzhou, China
- Sihao Qin：South China University of Technology, Guangzhou, China
- Zimeng Li：Shenzhen Polytechnic University, Shenzhen, China
- Chi Man Pun：University of Macau, Macau, China
- Xuhang Chen：Huizhou University, Huizhou, China

## 📌 核心摘要

**问题与瓶颈：** 本研究处理人物驱动的文本到语音合成，输入是待合成文本、人物性格描述与参考音频，输出是保留角色音色并带有上下文情感韵律的波形。现有路线存在双重失效，端到端系统重保真而情感扁平，情感系统把情感当孤立标签而破坏人物一致性。作者称预备分析显示基线在高唤醒情感下角色一致性下降 15-20%，但未给出该预备分析的数据表。困难集中在三处，人物性格处于语义域而韵律处于声学域，同一愤怒在含蓄与冲动角色身上应有不同声学实现，而十亿参数大模型又无法直接用于消费级实时合成。

**核心思路与方法架构：** 与 GPT-SoVITS v4 骨干相比，本文保留骨干权重不做修改，增量是离线蒸馏与双轨控制。以一条样本为例，文本 T 与人物配置 P 先在离线阶段送入教师 Qwen 2.5 14B，生成思维链 rationale 与 VAD 及相对韵律标量，再经冻结 Sentence-BERT 编为 768 维向量，用于训练轻量 P2P 适配器。在线推理时适配器以 4 层 Transformer 与交叉注意力对齐语义与音素帧，经 4 个并行头预测基频、能量、时长与停顿，并与静态音色轨经标量量化稳定的 512 条目码本锚点、动态韵律轨经 8 步分层流匹配预测的时变韵律流，在方差适配器处融合后驱动骨干生成语义 token 与波形。教师按正文应仅离线使用，但算法 1 又写作在线调用 PersonaLLM，二者矛盾如实保留。

**关键实验与核心代价：** 在 AnimeTTS-Bench 合成比较中，CCS↑ 上 ATRIE 为 0.86，高于 CosyVoice 2 的 0.76。在同一划分 EEA↑ 上 ATRIE 为 0.84，高于 CosyVoice 2 的 0.72。在同一划分 RTF↓ 上 ATRIE 为 0.18，低于 CosyVoice 2 的 0.65。在同一划分 UTMOS↑ 上 ATRIE 为 4.28，低于 CosyVoice 2 的 4.38。在同一划分 MCD↓ 上 ATRIE 为 4.10，劣于 CosyVoice 2 的 3.90，未实现全面最优，表 3 原文排版错位，此处按取值范围还原对应关系。在 20 个未见角色的跨模态检索中，mAP↑ 上 ATRIE 为 0.75，高于 LAION-CLAP 的 0.55。主导消融显示去掉对比损失后 CCS 从 0.86 变为 0.79，随机参考下 CCS 为 0.76，证实人物判别与参考选择的作用。代价侧完整管线在 RTX 4090 上 FP16 实测 180 ms 生成 1 秒音频，其中声码解码占 100 ms 而适配器占 35 ms，人工 15 人 1-5 分听测偏好 ATRIE 而神经代理 UTMOS 最高仍为基线，主客观不完全一致。

**适用边界与深读导览：** 结论成立依赖动漫日语语料与 2154 个片段参考库覆盖，长句超过 50 字符与 VAD 相近的高唤醒情感仍有约 8% 误选参考，首 token 500 ms 级延迟也限制强交互场景。50 个角色 52 小时扩展集的采集与标注细节交代不足，零样本严格性需结合训练隔离声明核查，结论中 +10.3%、+29.2%、-27.3% 未注明对照基线无法核对。深读时可沿同一条样本对照蒸馏目标与在线预测，并核对双轨表征在合成控制与跨模态检索中的复用是否带来循环论证。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/QwenLM/Qwen> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何角色感与情感力总难两全

动漫头像与虚拟主播需要的不是把字念清楚，而是让同一角色在高兴、害羞、发火时仍能被听出是她本人。原文把人设拆成两类，身份特质指音色、音高范围与语速等相对稳定的声学属性，个性特质指傲娇、开朗等语义描述决定的韵律习惯。这种拆分对应后文双轨结构，也对应评测中角色一致性与情感准确率两个目标。

现有路线各有短板，端到端模型重保真与自然度，情感模型把情感当孤立标签，风格解耦模型从音频中学通用韵律因子，难以把文本语义中的性格推理到连续韵律控制上。原文预分析指出，基线在高唤醒情感下角色一致性下降 15—20%，长篇多轮生成中容易滑向平均化韵律，失去角色特有的咬字与起伏。教学例子：同一句台词配生气标签，内向角色应压低而短促，外向角色应放开而上扬，若只给标签不给性格，合成器只能输出折中版本。

三重困难相互纠缠，第一是语义到声学的鸿沟，性格存在于文本描述与对话上下文，韵律存在于基频、能量与时长，中间需要跨模态对齐。第二是情感与人设纠缠，同为愤怒，不同性格的声学实现不同，不能共享同一模板。第三是效率约束，消费级设备要求实时，直接把十亿级大模型放在声学生成环路里不可行。原文因此选择离线用大模型推理，在线只用轻量模块调制。

评测口径也需要提前讲清，角色一致性 CCS ↑ 用预训练说话人编码器提取 192 维向量后算余弦相似度再在样本上平均，情感准确率 EEA ↑ 用情感分类器判断生成音频是否命中目标标签再计数平均，自然度 UTMOS ↑ 为神经代理分而非人工听感，失真 MCD ↓ 越低越好，实时系数 RTF ↓ 为合成耗时除以音频时长。这些定义决定后文数字的去向，CCS 高说明身份保持好，EEA 高说明情感可懂度高，但二者都依赖外部预训练模型，存在域偏差风险。

### 离线蒸馏与在线推理如何分工协作

整体流程分为训练时间方向与推理时间方向，训练时从语义到声学正向学习映射，推理时按固定顺序前向执行且不回传梯度。离线阶段教师人设大模型读入文本 \(T\) 与人设配置 \(P\)，输出思维链解释 \(R\) 与数值化韵律目标，数值目标包括效价、唤醒、优势度以及相对基频、相对能量等标量。在线阶段轻量适配器预测这些控制量，再调制主干合成器。检索时同一套表征被复用为跨模态索引，这是本文面向多媒体检索的立足点。

下图展示了检索视角下的系统全貌，左侧为查询输入与编码，中间为语音库编码与跨模态对齐，右侧为索引、重排与输出，便于对照后文双轨细节。

[![原论文 Figure 1：Overview of the ATRIE framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-1.png)

*论文图 1：面向检索与合成的双分支编码结构，左侧人设文本与情感标签编码为查询向量，中间音色与韵律编码融合为语音向量后进入索引与重排（原论文 Figure 1）。*

该结构把身份与情感分开处理后再融合，查询侧把人设文本与情感标签送入多模态查询编码器得到查询向量 \(z_{q}\)，语音库侧把原始语音经特征提取器分别送入音色编码器得到 \(h_{id}\) 与韵律编码器得到 \(h_{emo}\)，再经融合层得到融合语音向量 \(z_{s}\)。训练时查询向量同时约束两路编码，对比约束让同角色靠近、异角色远离。推理或检索时文本查询与音频库分别映射到共享的 256 维空间，再按余弦相似度排序，这种检索与融合分工不同，融合发生在库内表征构建，检索发生在跨模态相似度计算。

用 1 秒音频走一遍端到端张量流，教学例子：设输入为 1 秒目标语音，主干采样率为 48 kHz，则波形采样点数为 48，000。文本编码耗时 5 ms 得到语义序列，适配器经交叉注意力把变长语义与音素级声学帧对齐，耗时 35 ms 输出基频、能量、时长与停顿 4 路预测。语义令牌生成耗时 40 ms，声学解码加声码器耗时 100 ms，4 段相加为 180 ms。用 180 ms 除以 1，000 ms 得到 RTF 0.18，与原文报告一致。原文未披露帧长、步长与每帧维度，因此无法给出确切帧数，只能说明帧率变化发生在适配器对齐与声学解码两处。

### 静态音色轨、动态韵律轨与参考选择

实质增量相对最近基线的替换很清晰，保留的是 GPT-SoVITS v4 主干的语义预测加声学解码能力，替换的是韵律来源。已有工作从声学信号无监督学风格因子，本文改从语义推理生成可解释的韵律目标，并蒸馏到 11.8M 参数适配器中。教师为 Qwen 2.5 14B，学生仅为教师参数量的千分之一量级，在线不再需要大模型。音色侧用量化码本锁定身份，韵律侧用层次流匹配允许变化，二者在主干方差适配器处汇合。

#### 音色锚点如何锁定身份

音色轨是全局静态分支，用预训练说话人验证模型提取音色向量 \(z_{timbre}\)，再经标量量化码本离散化，码本大小为 512 项，嵌入维度为 256。该向量在整句内时不变，作为扩散主干的稳定锚点。变量类型上，输入为参考波形，输出为离散码索引对应的连续嵌入，目标是让不同情感下的同一角色仍聚拢。聚拢程度后文用簇半径比 0.12 与等错误率 0.04 佐证，数值越小说明簇内更紧而簇间更开。

#### 韵律流如何表达性格化情感

韵律轨是时变动态分支，用 8 步层次流匹配预测基频、能量与节奏流，条件为性格上下文 \(c_{persona}\)，引导尺度为 2.0。适配器本身为 4 层 Transformer，隐层 512 维，8 头，四个并行头分别预测基频、能量、时长与停顿。预测出的相对量 \(ΔF_{0}\)、\(ΔE\)、\(D\)、\(P\) 被注入方差适配器层，位置在时长预测器之后、流解码器之前，实现即插即用式控制。训练损失由蒸馏均方误差加语义对齐项再加对比项构成，语义权重为 0.5，对比权重为 0.3，温度系数为 0.07，温度过高或过低都会影响分布锐度，但原文未给出推理采样温度的具体缺省值，此处不按惯例补充。

参考选择是容易被忽略的一环，库中存有按情感预先算好效价、唤醒、优势度的 2，154 条音频。给定目标情感时按欧氏距离平方最小挑选，即在参考集合 \(ℛ\) 中取使 \(‖VAD_{r}−VAD_{target}‖\) 最小的 \(r^{*}\)。教学例子：若目标为高唤醒正效价，库中兴奋样本距离最近则被选中，选中音频同时提供音色锚点与情感起点。推理算法按语义编码、参数预测、参考选择、令牌生成、波形合成五步顺序执行，任一步的参考错配都会向后传播。

### 主表、跨角色泛化与跨模态检索的收益与代价

评测公平性先讲清，初始基准为 2,154 条日语录音共 4.2 小时，覆盖 ATRI 等 3 个角色，每条由 3 名标注者按 8 类情感标注，一致性 Fleiss \(κ\) 为 0.78。划分为字符分层 80/10/10，测试人设包含训练未见的新特质组合。防泄漏上，说话人编码器只在 VoxCeleb2 上预训练，情感分类器用通用情感语料预训练，测试文本、音频与角色均不参与训练。扩展后为 50 个角色共 52 小时，其中 30 个已见、20 个未见，检索评测只在 20 个未见角色上进行，属于严格零样本。所有基线均在同一基准上重训，但外部系统对比仅在 20 个样本子集上评估，规模较小。

为理解后文分数差异，需要先分清两条轨道的分工。静态音色轨用预训练说话人验证模型抽取全局向量，再经 512 表项标量量化锚定身份，随时间保持不变。动态韵律轨由 8 步分层流匹配预测基频、能量与节奏，随人设描述变化。两者在主干方差适配器处融合，身份锚定保证角色一致性，韵律流动负责情感变化。这种解耦正是后文角色一致性与情感准确率同时提升的结构基础，而自然度与失真更多取决于主干声学建模，因而可能出现不同指标由不同系统领先。

#### 主表揭示的最强项与未胜出项

下表为主结果，列头单位与方向需保留，UTMOS ↑、CCS ↑、EEA ↑ 越高越好，MCD ↓、RTF ↓ 越低越好。5 种方法均在同一基准上重训，比较条件一致，只有外部系统小样本对比除外。阅读时需逐列看最优归属，不把单列领先直接当作全面领先，也不把合并趋势当成逐组结论。

| Method | UTMOS ↑ | CCS ↑ | EEA ↑ | MCD ↓ | RTF ↓ |
| --- | --- | --- | --- | --- | --- |
| FastSpeech 2 | 3.75 | 0.60 | 0.55 | 6.82 | 0.05 |
| VITS | 4.05 | 0.65 | 0.62 | 5.21 | 0.08 |
| VALL-E | 4.10 | 0.71 | 0.66 | 5.01 | 0.80 |
| CosyVoice 2 | 4.38 | 0.76 | 0.72 | 3.90 | 0.65 |
| ATRIE (Ours) | 4.28 | 0.86 | 0.84 | 4.10 | 0.18 |

把 5 种方法放在同一基准上逐列对比，ATRIE（Ours）在 CCS ↑ 上为 0.86，高于 CosyVoice 2 的 0.76，也高于 VALL-E 的 0.71、VITS 的 0.65 与 FastSpeech 2 的 0.60。在 EEA ↑ 上 ATRIE 为 0.84，高于 CosyVoice 2 的 0.72 与其余三者。未胜出项同样明确，自然度 UTMOS ↑ 上 CosyVoice 2 为 4.38，高于 ATRIE 的 4.28。失真 MCD ↓ 上 CosyVoice 2 为 3.90，低于 ATRIE 的 4.10。速度 RTF ↓ 上 FastSpeech 2 为 0.05、VITS 为 0.08，均快于 ATRIE 的 0.18，而 VALL-E 为 0.80、CosyVoice 2 为 0.65，均慢于 ATRIE。用 0.65 除以 0.18 约为 3.61，对应原文所说相对 CosyVoice 2 约 3.6 倍的速度关系，比较对象为两者耗时之比。

速度差异要结合执行过程看。完整流水线在 RTX 4090 半精度下分解为文本编码 5 毫秒、适配器前向含交叉注意力与韵律预测 35 毫秒、语义令牌生成 40 毫秒、声学解码与声码器 100 毫秒，合计 180 毫秒对应 1 秒音频的 RTF 为 0.18。14B 参数大模型只在离线蒸馏阶段生成思维链与效价唤醒支配度目标，推理阶段仅用 11.8M 参数适配器调制主干，因此能在消费级硬件上保持实时，而自回归令牌建模较重的系统则耗时更高。

下图为兴奋情感频谱对比，横轴为时间帧，纵轴为梅尔频率，青色虚线为基频轮廓。三块面板从左到右依次为真实样本、基线与本方法，亮暗纹理反映谐波能量分布，虚线起伏反映语调变化，适合直观检验韵律起伏是否被抹平以及高频细节是否模糊。

[![原论文 Figure 2：Spectrogram comparison for "Excited" emotion.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-2.png)

*论文图 2：兴奋情感下三组频谱与基频轮廓对比，右侧本方法起伏更接近真实，中间对照更平坦（原论文 Figure 2）。*

左侧真实样本呈现大幅正弦式起伏与清晰谐波，中间基线轮廓接近水平且高频模糊，右侧本方法重建出双峰起伏与谐波明暗，峰位与谷位更贴近左侧。这与后文基频均方根误差下降相互印证，但频谱图本身未给出数值刻度，不能读出具体赫兹差。中间面板标注为基线系统（GPT-SoVITS），右侧面板标注为 PersonaTTS（Ours），均指向同一基线主干与本方法输出，阅读时以面板标注为准。

#### 跨角色与分情感是否稳定

跨角色泛化在零样本条件下检验，20 个未见角色的语音与人设描述在训练各阶段均未出现，参考库构建与向量微调同样避开这些角色，因此分数反映对新身份的直接迁移，而非对已见样本的记忆。下表给出主角色与两个新角色的对照，ΔCCS 为相对变化。

| Character | CCS↑ | EEA↑ | ΔCCS |
| --- | --- | --- | --- |
| ATRI (Primary) | 0.86 | 0.84 | +8.9% |
| Character-B (Cheerful) | 0.82 | 0.79 | +8.1% |
| Character-C (Reserved) | 0.84 | 0.81 | +8.5% |
| Average | 0.84 | 0.81 | +8.5% |

逐组看，ATRI 主角色 CCS ↑ 为 0.86、EEA ↑ 为 0.84、ΔCCS 为 +8.9%。开朗的 Character-B CCS ↑ 为 0.82、EEA ↑ 为 0.79、ΔCCS 为 +8.1%。内敛的 Character-C CCS ↑ 为 0.84、EEA ↑ 为 0.81、ΔCCS 为 +8.5%。平均行 CCS ↑ 为 0.84、EEA ↑ 为 0.81、ΔCCS 为 +8.5%。三组均有提升且幅度接近，说明控制机制未明显偏向某一性格，但样本量上 Character-B 为 312 条、Character-C 为 287 条，仍属小规模验证。

下表按情感拆分，F0-RMSE ↓ 越低表示基频轨迹越准。6 种情感覆盖中性到傲娇等不同唤醒度，相对增益的差异有助于定位韵律建模的瓶颈，而非简单报告平均分。阅读时需在同一情感、同一指标下比较，避免把不同情感的绝对误差直接排序。

| Emotion | CCS↑ | EEA↑ | F0-RMSE↓ | ΔCCS |
| --- | --- | --- | --- | --- |
| Neutral | 0.88 | 0.92 | 45.2 | +8.6% |
| Excited | 0.84 | 0.82 | 78.5 | +15.1% |
| Happy | 0.85 | 0.80 | 65.3 | +11.8% |
| Tsundere | 0.82 | 0.76 | 88.2 | +14.2% |
| Confused | 0.86 | 0.85 | 58.1 | +9.5% |
| Sad | 0.87 | 0.78 | 52.4 | +7.3% |

逐行看，中性 CCS ↑ 为 0.88、EEA ↑ 为 0.92、F0-RMSE ↓ 为 45.2、ΔCCS 为 +8.6%。兴奋 CCS ↑ 为 0.84、EEA ↑ 为 0.82、F0-RMSE ↓ 为 78.5、ΔCCS 为 +15.1%。开心 CCS ↑ 为 0.85、EEA ↑ 为 0.80、F0-RMSE ↓ 为 65.3、ΔCCS 为 +11.8%。傲娇 CCS ↑ 为 0.82、EEA ↑ 为 0.76、F0-RMSE ↓ 为 88.2、ΔCCS 为 +14.2%。困惑 CCS ↑ 为 0.86、EEA ↑ 为 0.85、F0-RMSE ↓ 为 58.1、ΔCCS 为 +9.5%。悲伤 CCS ↑ 为 0.87、EEA ↑ 为 0.78、F0-RMSE ↓ 为 52.4、ΔCCS 为 +7.3%。困难项兴奋与傲娇的基频误差绝对值仍最高，但相对增益也最大，说明复杂韵律处提升空间大。分母口径上，CCS 与 EEA 均为按样本合并平均，分子分别为余弦相似度之和与命中数，分母均为样本数 \(N\)，不是先按角色宏平均再平均。

参考音频选择进一步解释稳定性来源。系统维护按情感分类的参考库，给定目标效价唤醒支配度后按欧氏距离挑选最接近的参考，再与文本和人设配置共同送入主干生成语义令牌并经声码器合成。这种按目标情感匹配参考的做法，避免了随机参考带来的风格错位，也是消融中随机参考大幅下降的对照背景。

#### 文本找音频的检索能否复用同一表征

检索任务定义为文本到人设，给定自然语言人设描述作查询，库为 50 个角色的 2,154 条音频。文本经人设大模型与适配器得到人设向量，音频经音色轨与韵律轨编码后投影到共享 256 维空间，再按余弦相似度排序。融合与检索不可混淆，融合指库内音色与韵律合成为融合语音向量，检索指查询向量与库向量算相似度。下表为严格未见划分下的检索结果，首列每个格内同时包含方法名与平均精度均值。

检索复用同一表征而非外挂编码器，查询侧走人设大模型与适配器，音频侧走音色轨标量量化编码器与韵律轨流匹配编码器，两侧投影到同一空间再算余弦相似度，因此检索分数直接反映跨模态表征质量，而非辅助模块的优劣。

| Method mAP↑ | R@1↑ | R@5↑ | R@10↑ | MRR↑ |
| --- | --- | --- | --- | --- |
| Wav2Vec 2.0 [1] 0.31 | 0.22 | 0.45 | 0.58 | 0.35 |
| CLAP (Large) [9] 0.42 | 0.32 | 0.58 | 0.71 | 0.46 |
| MuLan [13] 0.52 | 0.41 | 0.68 | 0.79 | 0.55 |
| LAION-CLAP [32] 0.55 | 0.44 | 0.70 | 0.81 | 0.58 |
| ATRIE (Ours) 0.75 | 0.62 | 0.88 | 0.94 | 0.73 |

按原表写法逐组看，Wav2Vec 2.0 一行第一格为 Wav2Vec 2.0 [1] 0.31，对应平均精度均值 0.31，其 R@1 ↑ 为 0.22、R@5 ↑ 为 0.45、R@10 ↑ 为 0.58、MRR ↑ 为 0.35。CLAP（Large）一行第一格对应 0.42，其 R@1 ↑ 为 0.32。MuLan 一行第一格对应 0.52，其 R@1 ↑ 为 0.41、R@5 ↑ 为 0.68、R@10 ↑ 为 0.79、MRR ↑ 为 0.55。LAION-CLAP 一行第一格对应 0.55，其 R@1 ↑ 为 0.44、R@5 ↑ 为 0.70、R@10 ↑ 为 0.81、MRR ↑ 为 0.58。ATRIE（Ours）一行第一格对应 0.75，其 R@1 ↑ 为 0.62、R@5 ↑ 为 0.88、R@10 ↑ 为 0.94、MRR ↑ 为 0.73。逐格核对同列可比行，ATRIE 在五列上均高于所展示的通用编码器，但该表未报告方差与置信区间。

下图为未见角色子集上的跨模态对齐矩阵，纵轴为文本人设编号，横轴为音频编号，颜色表示相似度。右侧色条从深紫到亮黄表示由低到高，对角线是否变亮直接反映文本特质能否找到对应语音，非对角亮点则提示可能的混淆位置。

[![原论文 Figure 5：Cross-Modal Alignment Matrix on unseen characters.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/6be4871f3c9d/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/6be4871f3c9d/figure-5.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 5（完整原页；图注未完整抽取，以原页为准）。

*论文图 5：未见角色子集上文本人设与音频的相似度矩阵，对角线亮色表示同一人设文本与对应音频更相似（原论文 Figure 5）。*

从对齐效果看，对角线亮色集中而非全图均匀变亮，说明文本特质到声学韵律的映射具有人设判别力。若对角线发暗或出现整行亮带，则意味着检索失效或偏向热门音频，本图中未见此类整体失效，但右部仍有零星非对角亮点，提示个别高唤醒情感间存在混淆。

### 去掉大模型、对比约束与正确参考会失去什么

消融设计围绕三类因素，去教师、去机制、换参考，每类都固定其余条件以隔离单一差异。多因素同变时只报联合差异，不把同一增量重复归因。下表为精简选择，原文完整 Table 7 中未列出的中间行本表未列出，重点看教师与参考的影响。

| Variant | CCS↑ | EEA↑ | F0-RMSE↓ | ΔCCS |
| --- | --- | --- | --- | --- |
| Full ATRIE | 0.86 | 0.84 | 62.1 | - |
| w/o LLM (VAD Regressor) | 0.80 | 0.70 | 79.5 | -7.0% |
| w/o Chain-of-Thought | 0.81 | 0.72 | 75.8 | -5.8% |
| w/o Contrastive Loss | 0.79 | 0.80 | 70.3 | -8.1% |
| Only Latent (no Prosody) | 0.82 | 0.75 | 76.4 | -4.7% |
| Only Prosody (no Latent) | 0.83 | 0.79 | 68.9 | -3.5% |
| Random Reference | 0.76 | 0.62 | 105.2 | -11.6% |
| Shuffled Persona | 0.71 | 0.58 | 112.3 | -17.4% |

逐组看，完整 ATRIE CCS ↑ 为 0.86、EEA ↑ 为 0.84、F0-RMSE ↓ 为 62.1。去掉大模型改用回归器后 CCS ↑ 为 0.80、EEA ↑ 为 0.70、F0-RMSE ↓ 为 79.5、ΔCCS 为 -7.0%。去掉思维链后 CCS ↑ 为 0.81、EEA ↑ 为 0.72、F0-RMSE ↓ 为 75.8、ΔCCS 为 -5.8%。去掉对比损失后 CCS ↑ 为 0.79、EEA ↑ 为 0.80、F0-RMSE ↓ 为 70.3、ΔCCS 为 -8.1%，说明无对比约束时易退回平均化韵律。仅隐变量无韵律 CCS ↑ 为 0.82、EEA ↑ 为 0.75、F0-RMSE ↓ 为 76.4，仅韵律无隐变量 CCS ↑ 为 0.83、EEA ↑ 为 0.79、F0-RMSE ↓ 为 68.9，二者均低于完整模型。随机参考 CCS ↑ 为 0.76、EEA ↑ 为 0.62、F0-RMSE ↓ 为 105.2、ΔCCS 为 -11.6%。打乱人设 CCS ↑ 为 0.71、EEA ↑ 为 0.58、F0-RMSE ↓ 为 112.3、ΔCCS 为 -17.4%，为所展示行中最差，证明参考与人设必须匹配。

下图为消融热图，横轴为 UTMOS、CCS、EEA 与基频一致性四列，纵轴为完整模型与 4 种去掉方案，格内数字为退化严重程度，颜色越深退化越大。

[![原论文 Figure 6：Ablation study heatmap visualizing the impact of each component on different metrics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/413b3e4103eb/figure-6.png)

*论文图 6：消融热图展示去掉大模型、适配器、对比约束与情感维度后四项指标的退化严重程度（原论文 Figure 6）。*

该热图把表格中的单列最差扩展为多列视角，去掉大模型一行在 EEA 列为 0.90、UTMOS 列为 0.80，去掉适配器一行在基频一致性列为 0.90 但在 EEA 列仅为 0.20，去掉对比约束一行在 CCS 列为 0.60，去掉情感维度 1 行在 EEA 列为 0.80。不同峰位的曲线要分开讲，不能称某一行在所有指标上全面最高，去掉大模型主要伤情感，去掉适配器主要伤基频稳定，去掉对比约束主要伤身份保持。这种分工与双轨假设一致，也提示复现时不可只看单一指标。

### 边界、失效案例与复现前提

已验证的边界很具体，零样本指 20 个未见角色的声音与人设描述在训练、参考库构建与向量微调中均未出现，测试文本与音频亦无重叠。说话人分离标注在此指判断何时是谁在说话的归属问题，本文为单角色独白合成与检索，不涉及多人重叠时的说话人分离，因此无分离误差讨论。主观听感上 15 名有经验听众各评 20 条，语音一致性 4.2 对 3.4、情感真实性 4.0 对 2.9、78% 偏好本方法，但样本量与听众规模较小，且神经代理分 UTMOS 与人工平均意见分 MOS 性质不同，不可互换。

失效案例原文如实给出，情感效价、唤醒、优势度相近时如兴奋与愤怒，约 8% 高唤醒样本会选错参考。超 50 字的长句用单参考难以维持情感强度，需要分块策略。大模型首 token 时延约 500 ms，可能影响交互，推测可用投机解码缓解但未实测。当前聚焦动漫语调，跨语言需要语言相关的韵律建模，参考库覆盖不足的角色一致性会下降。这些均为未评测范围，不宜外推到通用有声书或多说话人对话。

工程选型上，在线只跑轻量适配器与主干，教师不进实时环路，这是 RTF 0.18 成立的前提。若把 14B 模型放回在线链路，时延与显存将完全不同。速度与质量的代价已在主表中显现，自然度与失真最优仍是 CosyVoice 2，速度最优仍是 FastSpeech 2 与 VITS，本方法胜在一致性、情感准确率与检索精度的综合位置。复现时应固定同一基准与同一外部编码器版本，否则 CCS 与 EEA 会因编码器域变化而漂移。

复现前提区分三件事，代码是否公开、权重是否提供下载、系统是否可直接运行。所给材料中作者资源仅有一条第三方链接指向 Qwen 仓库且状态可用，该链接证明提到该模型，不证明作者已公开本项目代码。训练数据 AnimeTTS-Bench、适配器权重与演示地址均原文未披露，主干版本与超参已披露，可按 4 层、512 维、8 头、学习率 1×10−4、100 轮、权重 0.5 与 0.3、温度系数 0.07 复现训练配置。建议从主表与检索表入手，先复现 CCS ↑、EEA ↑ 与平均精度均值的相对排序，再检查长句与高唤醒混淆是否重现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：主干在 48 kHz 采样率下预训练约 1，000 小时中文有声书数据，推理时 1 秒音频对应 180 ms 耗时即 RTF 0.18，文本编码 5 ms、适配器 35 ms、语义令牌 40 ms、声学解码 100 ms，帧长与步长等滤波器细节原文未披露
- **训练与评测数据**：AnimeTTS-Bench 初始 2，154 条日语录音共 4.2 小时覆盖 3 个角色，每条由 3 名标注者按 8 类情感标注，字符分层按 80／10／10 划分，扩展后 50 个角色共 52 小时分为 30 个已见与 20 个未见，检索库为 50 个角色的 2，154 条音频
- **算力与训练耗时**：推理在 NVIDIA RTX 4090 上以 FP16 测得 RTF 0.18，在 RTX 3090 上为 0.25，训练所用硬件型号与数量原文未披露，教师模型仅离线使用
- **核心超参数与配置**：轻量适配器 4 层 Transformer、隐层 512 维、8 头、共 11.8M 参数，语义权重 0.5、对比权重 0.3、温度系数 0.07，音色码本 512 项、嵌入 256 维、韵律流 8 步、引导尺度 2.0，优化器 AdamW、学习率 1×10−4、余弦退火、100 轮
- **推理速度与部署开销**：1 秒音频总时延 180 ms 对应 RTF 0.18，教师 14B 参数不参与在线推理，在线增量仅 11.8M 适配器加 300M 语义预测器与 200M 声学解码器，显存占用原文未披露
- **开源产物与协议状态**：原文给出 GPT-SoVITS v4.0.1 版本与提交号，教师为 Qwen 2.5 14B 且仅有第三方链接可用性记录，作者代码、权重、数据与演示是否公开原文未披露
- **附录与补充材料要点**：所给材料未见附录，超参、延迟分解与零样本划分均在正文第 3 与第 4 节交代，未见额外附录表格

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 AnimeTTS-Bench 上 CCS 达 0.86 超越 CosyVoice 2 的 0.76 且 EEA 达 0.84 超越 0.72，去对比损失后降至 0.79 证实因果作用。

- 核心优势：在 20 个未见角色检索中 mAP 达 0.75 大幅超越 LAION-CLAP 的 0.55 且 R@1 达 0.62 验证语义到声学映射泛化。

- 核心优势：在 RTX 4090 上 FP16 实测 180 ms 生成 1 秒音频对应 RTF 为 0.18，显著低于 CosyVoice 2 的 0.65 且给出分模块耗时分解。

- 主要短板：在同一划分 UTMOS 仅 4.28 低于 CosyVoice 2 的 4.38 且 MCD 为 4.10 劣于 3.90，未实现全面最优须并列胜出与落后项。

- 主要短板：算法 1 写作在线调用 PersonaLLM 与正文 14B 仅离线蒸馏声明矛盾，且参考文献写作 Qwen-7B 与正文 14B 型号对不上。

- 主要短板：基础 3 角色与扩展 50 角色共用 2154 片段数字，结论中 +10.3% 等增量未注明对照基线无法核对，外部系统仅 20 条子集且听测缺置信区间。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
