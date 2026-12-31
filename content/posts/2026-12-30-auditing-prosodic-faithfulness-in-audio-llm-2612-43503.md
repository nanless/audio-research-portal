---
title: "Auditing Prosodic Faithfulness in Audio-LLM Speech Emotion Explanations"
date: 2026-12-30
draft: false
tags: [语音情感识别, 评测协议, 可解释性, 模型评估, 音频大模型]
categories: [论文速递]
description: "该文以共享声码器路径的保留韵律与音高—能量压低重合成控制伪影，再加标签顺序筛查，检验音频大语言模型的情绪标签是否真正随声音变化，以及解释是否报告该线索；结论把可听、可用、可说拆成可分别失败的三类判断，但其因果范围只限于音高—能量干预，并受刺激自然度、提示词和评分口径限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.43503"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音频大语言模型的音高—能量解释忠实性审计"
paper_digest_original_title: "Auditing Prosodic Faithfulness in Audio-LLM Speech Emotion Explanations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.43503v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.43503v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.43503v1.pdf"
paper_digest_version_manifest_sha256: "c79fd80ba0e1fa60f45a6ded027ce0c4b25bd2943734a35de8ae6c71295cc186"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "该文以共享声码器路径的保留韵律与音高—能量压低重合成控制伪影，再加标签顺序筛查，检验音频大语言模型的情绪标签是否真正随声音变化，以及解释是否报告该线索；结论把可听、可用、可说拆成可分别失败的三类判断，但其因果范围只限于音高—能量干预，并受刺激自然度、提示词和评分口径限制。"
paper_digest_reader_sections: [{"heading":"为什么解释里的声音线索不能直接当作模型依赖的证据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四份配对语音如何把声码器伪影与音高能量变化分开","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"标签分布、解释线索和稳定性如何变成可比较的量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标签顺序、声学敏感性与跨语料依赖的实际结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"音高与能量分量、解释阈值和提示改写带来的变化","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"三类判断分离后的适用边界、替代解释与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Graduate School of Information, Yonsei University, Seoul, Republic of Korea"],"name":"Hyunjung Byun"},{"affiliations":["Graduate School of Information, Yonsei University, Seoul, Republic of Korea"],"name":"Gun Il Kim"},{"affiliations":["Graduate School of Information, Yonsei University, Seoul, Republic of Korea"],"name":"Beakcheol Jang"}]
paper_digest_abstract_sha256: "1a73942fe10fa48a08f3dc3be5faf5541076dc3291ffd35f75576c4ef41a35d5"
paper_digest_sidecars: {"citation.bib":{"sha256":"c6b814b3183f4c9b0f95066bd849c1903e3a0f733ff20e1bd4c70c83e3753723","url":"/audio-research-portal/client/papers/2026-12-30/2612-43503/citation.bib"},"citation.json":{"sha256":"421a9d999cd5f44eae295f902bf7d2f923a69f0671d7ea2225da9589667f150b","url":"/audio-research-portal/client/papers/2026-12-30/2612-43503/citation.json"},"citation.ris":{"sha256":"62f4d3e9fa9e4d65f3e083bee39e3597658f41df42a328b9a8c5de9390332bcf","url":"/audio-research-portal/client/papers/2026-12-30/2612-43503/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5e9bfa88a4c658871262eb8d01b390e77f43577400b46e0668557d7122b245a8","url":"/audio-research-portal/client/papers/2026-12-30/2612-43503/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5c07599833ff3df4b47d40877fbf60c0ff96e04db3c279922ccfe9ec958534e3"
paper_digest_api_reader_plan_sha256: "6df013d8961539c8d8d3b8671125ea1939af777f309b108e73ff5d88cde80947"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b612157ca09106c99bd9feee340498dca4c3750d783d2e21bc5cfd2e8152e4ae"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "23aaa0a99f4461db2dc95103061000f7cef6fd235822665260666455f26fe198"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4894d4af6be50dd184a91092b37dc672106a80e2821cc2d08b4d715c72c7f275"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9b8397d549cd3bc90b2d55a4142c965e3c16bf7ceb41389db9b947884017d06f"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 音频大语言模型的音高—能量解释忠实性审计

> 英文题目：*[Auditing Prosodic Faithfulness in Audio-LLM Speech Emotion Explanations](https://arxiv.org/abs/2612.43503v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)；[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.2/10 | 技术严谨 7.6/10 | 实验充分 8.0/10 | 清晰度 5.6/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.5/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Hyunjung Byun：Graduate School of Information, Yonsei University, Seoul, Republic of Korea
- Gun Il Kim：Graduate School of Information, Yonsei University, Seoul, Republic of Korea
- Beakcheol Jang：Graduate School of Information, Yonsei University, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 音频大语言模型（Audio Large Language Model，Audio-LLM）在语音情绪任务中既输出情绪标签，也用自然语言说明依据。模型能否从声音识别情绪、音高与能量被压平后是否改答、解释是否点名真正驱动答案的线索，是三个不同层次。直接比较原音频与压平音频还会混入重合成伪影和提示词标签顺序效应。

**核心思路与方法架构：** 核心洞察是把“解释声称的线索”与“干预后标签分布变化”放在同一配对基线上对齐，使“说了什么”和“是否真的依赖”分别可核验。样本构造上，论文以同一转写为根，保留原音频 A，并用同一条 WORLD 重合成路径生成保留韵律 R 与压平音高和能量 F，另设无音频的纯文本 T，四者在相同提示下查询冻结模型，全程不更新参数。概率测量上，从首答案位置读取各标签对数几率并归一化为四标签分布，以 R–F 的 Jensen–Shannon 散度估计反事实韵律依赖 mPR，以 A–R 位移估计重合成伪影 AS 并取差值 Δ，从而把压平效应与重合成伪影分开。解释读取上，由经 102 条留出解释盲评核验的文本优先解析器（类别准确率 ACC 为 0.863）读取模型对原音频答案的说明，忽略模型自报证据标签而只按解释文本判定所称线索，再与依赖结果对齐以定义归因不足 UA 与未获支持人声归因 OA。模型筛选上，以四标签顺序一致率和 RAVDESS 同文本准确率（ACC）筛出可作反事实推断的模型，只有通过者进入上述依赖比较。

**关键实验与核心代价：** 在 600 条 IEMOCAP 语音上，Kimi-Audio 的韵律依赖 mPR 为 0.174，高于其重合成伪影 AS 的 0.064，边距 Δ 为 +0.110 [0.088, 0.131]；作为同设置对照，Qwen2-Audio 与 Qwen2.5-Omni 的 mPR 分别为 0.046 与 0.059，均低于各自 AS 的 0.051 与 0.069。在 CREMA-D 复现中，Kimi-Audio 的 Δ 仍为 +0.088 [0.062, 0.115]，高于 0，而上述两个 Qwen 模型均为负。听辨与依赖并不同序：在 RAVDESS 同文本 ACC 上，Qwen2-Audio 与 Qwen2.5-Omni 分别为 0.92 与 0.78，高于 Kimi-Audio 的 0.67。解释侧同样错位：在 200 条解释子集上，是否称人声与 mPR 的相关不超过 |r| = 0.12；Kimi-Audio 的 UA 为 0.275，其词语类解释中 89% 复述转写，剔除复述后 UA 降至至多 0.060。最显著代价是压平条件 F 的自然度下降：3 名听者在 120 次成对判断中有 117 次判 F 比 R 更平，F 与 R 的自然度评分分别为 2.66 与 4.97，方向为 F 低于 R；压平强度消融呈分级响应，半强度仅保留全效应的 30%–45%，提示效应并非只出现在极端设置。

**适用边界与深读导览：** 结论只针对音高与能量压平，不覆盖语速、节奏、停顿或嗓音质量，也不能直接外推到真实会话部署；低 mPR 也可能来自冗余线索使答案不变，不能直接解释为模型没有利用该线索。Kimi-Audio 的 IEMOCAP 出现在其技术报告的微调数据中，CREMA-D 复现只能部分缓解记忆疑虑；正式通过筛选的三个主模型共享 Qwen 语言骨干，不能把差异归给单一架构或训练配方。解释端的绝对比率还受转写复述影响：剔除复述后 UA 会下降；首词元计分、共享 τ 阈值和每模型检验口径也需结合补充材料阅读。后续应重点核查配对重合成是否等价、标签顺序筛选是否改变结论、音高与能量成分的分解、转写复述剔除后的解释率以及新模型在 CREMA-D 上的复现差异。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/hjbyun25/prosodic-faithfulness-audit> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为什么解释里的声音线索不能直接当作模型依赖的证据

语音里的情绪由说了什么与怎么说共同塑造，音高、强度、节奏、停顿和嗓音质量都参与其中；音频大语言模型现在不仅给出愤怒、快乐、悲伤或平静等标签，还会用“语气强硬”“语调上扬” 之类句子解释判断。流畅解释只表明文字通顺；模型可能先由词语或说话内容猜出标签，再补上一段听起来合理的声学描述。因此要把三件事拆开：它在词语受控时能否听出情绪，它是否会随音高和能量改变而改变标签分布，它是否在解释里报告了这项改变对应的线索。

已有研究提供各有侧重的证据。LISTEN 类工作把词语线索和声学线索分开，发现模型更多依赖转写式内容，其审计范围集中在预测层，自然语言解释留待补足；文本解释忠实性研究常改写输入或推理链，看解释是否随翻转变化；音频模型上的内部神经元干预能指出情绪信息大致编码在哪里，要说明模型实际用了哪段输入证据，还需在输入信号上干预，并把干预效果与每句话自己声称的线索对齐。波形扰动与声学描述词改写已有探索，声码器重构造成的伪影同样需要专门对照。

审计的关键在对照设计。若直接比较原始录音 A 与压低音高和能量后的录音 F，就会把两类变化混在一起：一类是真正的音高—能量移除，另一类是重合成声码器本身带来的音色和自然度变化。封闭四选一还受标签顺序影响；同一个模型换一个选项排列就可能改变预测。与此同时，IEMOCAP 允许自由措辞，词语本身可能泄漏情绪，所以只有固定句子的 RAVDESS 和 CREMA-D 才能把声学辨别从词汇捷径中分开。

因此，审计目标是逐句话做同词、同提示的配对干预，并分别记录：改变音高和能量是否移动 4 类标签分布，重合成本身是否已经造成同样大的移动，以及解释是否声称使用了被移除或保留的声音线索。本文测试范围限于音高与能量；节奏、停顿、嗓音质量和语速留待后续扩展。低依赖值只表示在这项干预下标签分布移动较小，残余线索的影响仍需另行检查。

### 四份配对语音如何把声码器伪影与音高能量变化分开

#### 配对重合成怎样隔离两类变化

方法的新增点是把每条话语做成 4 个共享词语的匹配条件。T 只给参考转写文本，音频为空；A 是原始录音；R 用 WORLD 系列声码器在保留原韵律轨迹的情况下重新合成；F 走同一条重合成路径，却压低基频轨迹和能量。于是 R 与 F 只差音高—能量扁平化，比较得到扁平化效应；A 与 R 只差是否经过声码器，比较得到重合成伪影尺度；若直接看 A 与 F，两类变化会同时发生。保留 R 这一支是相对以往直接删改波形或只用刺激强度判别解释的关键控制。

下方流程图把语料分工、4 种探测输入、配对度量和解释缺口串成 4 步，也标明每个数字从哪里来、又进入哪一项判断。两类语料角色分工明确，需分别使用：自由措辞语料既测依赖也收集解释，固定句子语料测词语受控下的声学辨别，并在 CREMA-D 上复核依赖；每条模型输出同时包含 4 类标签分布和自由文本解释，后者要被解析成解释所声称的线索。

![原论文 Figure 1：Overview of the matched prosody audit on IEMOCAP (Busso et al.](/audio-research-portal/images/papers/2612.43503/figure-1-b06cb38f581e9c0d.png)

*论文图 1：四条件审计流程：语料分工、T/A/R/F 探测、配对度量与解释缺口（原论文 Figure 1）。*

流程的核心汇合点在 R–F 与 A–R 2 对分支：前者给出配对韵律依赖 mPR，后者给出伪影敏感度 AS，两者相减才形成描述性的余量；解释文本经解析器得到声称线索 a，再与 mPR 是否达到门槛交叉，分别产生欠归因 UA 和缺乏干预支持的声学引用 OA。T 专门用于计算文本牵引项，检查扁平化是否把预测推向只看词语的分布。

#### 波形分解、标签概率与解释解析

信号侧先把整段语音送入 WORLD 分解为 3 个元素：逐时刻的基频轨迹 \(f_0(t)\)、携带词语和说话人音色的频谱包络 \(S(t,f)\)、携带气声程度的非周期成分 \(A_p(t,f)\)。R 按三者原值重渲染；F 把 \(f_0(t)\) 换成浊音帧集合上的几何均值，再在波形级把帧均方根能量朝固定水平重归一化。增益夹在 \(1/3\) 与 3 之间，近静音帧保留原电平，时长与时间位置保持原值；目标限于移除表达性音高与大部分能量变化，同时保留频谱倾斜和句均基频等其余韵律特征。

原文披露的音频处理信息限于重采样到每个模型的原生采样率以及 pyworld 默认 WORLD 分析设置，具体采样率数值、帧长、帧移、码率、码本或编码器张量维度需另行查阅实现。模型对每种条件用同一提示词，要求输出情绪标签、证据说明和证据类型标签，并以贪心解码；4 类标签的对数几率被合并成分布 \(p_T,p_A,p_R,p_F\)，解释文本被解析为说话词语、声音表达、两者或线索类别为空。模型自报的证据类型字段仅作参考，因为该字段常与同句文本矛盾。

整套审计采用冻结推理：模型权重、分词与音频前端保持固定，实际流程包括同提示推理、有配对控制的声码器重合成、标签分布计算和解释文本的规则解析；损失函数与梯度更新属于训练阶段，本审计省去。审计按整条话语离线探测；流式分块、缓存、前瞻窗口或解码步数属于原文范围之外的细节。代价结构主要是推理组织：依赖审计对每条话语做 4 种条件的前向探测，解释缺口另需收集并解析 200 条，或在 CREMA-D 上 600 条解释。延迟、显存或 RTF（实时因子）尚待实测，因此目前可说明的是计算结构，用户等待时间需另行测量。

### 标签分布、解释线索和稳定性如何变成可比较的量

#### 分布散度如何区分扁平化效应与重构伪影

设条件 \(c\) 下标签 \(e\) 的对数几率为 \(\ell_c(e)\)，4 类分数经指数归一化得到概率 \(p_c(e)\)；这里只取答案首位置，再把标签大小写和前置空格表面形式的首词元分数用对数求和指数汇总。两分布 \(p,q\) 用以 2 为底的对数的 Jensen–Shannon 散度 \(D(p,q)\) 比较，取均值分布 \(m=(p+q)/2\) 后组合两边的 KL 散度（相对熵），因此对称且有界在 0 到 1 之间。取 0 表示分布完全相同，取 1 表示支撑集互斥；它比较整个 4 类分布，最高标签是否翻转只是另一项统计。

配对韵律依赖定义为 \(mPR=D(p_R,p_F)\)，度量同一重合成路径内移除音高与能量造成的分布移动；伪影敏感度为 \(AS=D(p_A,p_R)\)，表示仅重合成造成的移动。两者之差 \(\Delta=mPR-AS\) 作为描述性余量使用；两类扰动机制不同，因此这里保留各自对照并按各自尺度解读，避免把它当成无偏因果校正。正文还把 \(D(p_R,p_T)-D(p_F,p_T)\) 记为文本牵引，正值说明扁平化把答案推向纯文本条件；翻转率统计最高标签变化，中性塌缩只统计从非中性变成平静的样本。

#### 解释线索如何与判定门槛交叉

解释只取原始录音 A 对应的那条文本，由规则解析器判为说话词语、声音表达、两者或线索类别为空；罕见的其他类别按线索类别为空处理，同时提到词语和声音的句子在检查 OA 时按声音表达计。门槛为共享的 \(\tau=0.05\)，它是 Jensen–Shannon 散度上的无量纲操作点，作为跨模型固定操作点使用，模型专属阈值另见补充材料。若把解释线索记为 \(a\)，则 \(mPR\ge\tau\) 且 \(a\) 为只声称说话词语时记欠归因 UA，\(mPR<\tau\) 且 \(a\) 为声音表达时记缺乏干预支持的声学引用 OA。相等处属于第一种比较，所以恰好等于 0.05 且只声称词语会触发 UA，恰好等于 0.05 且声称声音归入 \(mPR\ge\tau\) 分支；线索类别为空时两条指标均取 0。

原文给出一条 IEMOCAP 话语可把定义走完：转写是“Just don’t think like that”，金标为愤怒；Qwen2-Audio 在 A、R、F 3 种条件都把最高标签判为愤怒，且计算得到 \(mPR=0.002\)。解释原始录音 A 的句子却把判断归给“坚定而可能上扬的语气”，解析后 \(a\) 为声音表达；由于 \(0.002<\tau=0.05\)，这句在 OA 指标取 1、在 UA 取 0。模型对已经压平的 F 仍写出“语气和语调传达愤怒”，这说明“解释里出现声音词” 与“干预后答案真的移动” 必须分开记录。

每个指标先在 200 条话语（每种情绪 50 条）上按样本取 0 或 1 再求均值，因此 UA 与 OA 是逐句平均的比例；若先按情绪汇总再做宏平均，会形成另一种统计口径。由于 4 种情绪条数相等，两种层次数值在这里相同，但分母和层次不同。固定门槛仅作次要摘要，因为各模型 AS 尺度存在差异，单一门槛只对应一个共同操作点，模型校准阈值另见补充材料；主证据是声称线索与逐句 \(mPR\) 的连续相关，门槛只用于次要摘要，本文用点二列相关衡量，在此编码中“声音表达或两者” 为 1，只声称词语或线索类别为空为 0，线索类别为空者保持原编码。

线索判定直接读取解释文本；模型自报类型常与解释句子冲突，因此只作参考。解析器先按人工说明开发，再在与开发样本分离的 102 条解释上冻结测试，得到 Cohen’s \(\kappa=0.79\) 和两项二元区分约 0.92 的 F1；开发 200 条上的 \(\kappa=0.91\)。解析误差主要是把改述词语内容的句子判为线索类别为空，这只会影响 UA 分子并使其偏小；盲审样本里的纯词汇解释均归入词汇类，因此核心错配方向的判断较保守。

### 标签顺序、声学敏感性与跨语料依赖的实际结果

以下先看探测本身是否稳定，再看词语受控时的情绪辨别，最后看配对干预与解释。IEMOCAP 用于自由措辞下的依赖和解释，依赖分母为 600 条话语（每种情绪 150 条），解释分母为其中 200 条（每种情绪 50 条）；RAVDESS 与 CREMA-D 的固定句子让同一句子跨愤怒、快乐、悲伤平衡出现，只在其 3 分类上算同一文本组准确率，4 分类分布仍把平静保留。RAVDESS 的该准确率来自 96 组、288 条非中性话语，CREMA-D 来自 1,087 组、3,261 条；六款主审模型参数规模为 5.6B–13B，均以相同提示词贪心推理，模型参数在审计中保持固定。

#### 标签顺序与固定文本辨别先划出可解释范围

下表先列出六款主审模型在默认顺序与反转顺序下的最高标签一致率，并给出顺序不稳定模型在 4 种顺序拉丁方平均后的非中性 3 类准确率。前两列数值为 0 到 1 的比例；最后一列用简短文字说明模型是否受音频支配或只剩某一情绪可辨；稳定筛查的边界按一致率 0.60 与固定文本准确率 0.40 判定。

| Model | Agr | LS Acc | Reading |
| --- | --- | --- | --- |
| Qwen2.5-Omni | 0.92 | – | audio-grounded |
| Kimi-Audio | 0.89 | – | audio-grounded |
| Qwen2-Audio | 0.88 | – | audio-grounded |
| WavLLM | 0.57 | 0.242 | only angry survives |
| Phi-4 | 0.28 | 0.217 | below chance |
| SALMONN | 0.00 | ∼0.34 | not recoverable |

一致率呈双峰：Qwen2-Audio、Qwen2.5-Omni 与 Kimi-Audio 在 0.88–0.92 之间，均越过 0.60；Phi-4 为 0.28，WavLLM 为 0.57，SALMONN 为 0.00 并总是回显第一个选项，三者进入描述性组。表中拉丁方准确率只展示不稳定模型，WavLLM 的 0.242 与 Phi-4 的 0.217 都低于平衡多数类参考 0.33，SALMONN 的约 0.34 仅表示失败探测下的读数，其依赖结论留空。故只有前三款可作反事实主张，后三款的解释文本仍可读，依赖数值只作描述。

在固定句子材料上，三款稳定模型的同一文本组准确率存在差异。RAVDESS 上 Qwen2-Audio、Qwen2.5-Omni、Kimi-Audio 分别为 0.92、0.78、0.67，CREMA-D 上分别为 0.77、0.72、0.43，随机 3 类参考为 0.33；Phi-4、WavLLM 与 SALMONN 在两项语料上均在 0.35 及以下。Qwen 两模型能把情绪与词语分开，后续干预则显示它们对音高与能量的响应很弱，这已经提示“能听出情绪” 与“会随该声学线索改变答案” 是两种不同能力。

#### 同词配对后，稳定模型里只有 Kimi-Audio 超过伪影尺度

下表给出 IEMOCAP 上六款模型的配对韵律依赖 \(mPR\)、重合成伪影敏感度 \(AS\)、各自 95% 置信区间，以及逐句比较 \(mPR\) 与 \(AS\) 的双侧配对 Wilcoxon \(p\) 值。前两列为范围 0 到 1 的 Jensen–Shannon 散度；区间对应各自的均值，两者差值的区间在正文另列；带 † 者为标签顺序不稳定，带 ‡ 者探测失败。

| Model | mPR [95% CI] | AS [95% CI] | p |
| --- | --- | --- | --- |
| Qwen2-Audio | .046[.040,.052] | .051[.043,.059] | .027 |
| Qwen2.5-Omni | .059[.052,.065] | .069[.061,.076] | .91 |
| Kimi-Audio | .174[.154,.194] | .064[.053,.076] | <10−15 |
| Phi-4† | .055[.049,.061] | .044[.040,.049] | .034 |
| WavLLM† | .134[.117,.151] | .120[.103,.137] | .027 |
| SALMONN‡ | .013[.012,.015] | .010[.009,.011] | (floor) |

先看三款稳定模型。Kimi-Audio 的 \(mPR=0.174\) 明显高于 \(AS=0.064\)，均值差为 +0.110、95% 置信区间 \([0.088, 0.131]\)，配对检验 \(p<10^{-15}\)；按说话人与会话聚类的区间也分别在零右侧，10 位说话人的余量全为正。Qwen2.5-Omni 的 0.059 低于 0.069，差为 −0.010、区间 \([-0.020, 0.000]\)，检验 \(p=0.91\)。Qwen2-Audio 的均值 0.046 也低于 0.051，差为 −0.005、区间 \([-0.015, 0.004]\)。

Qwen2-Audio 的表中秩检验 \(p=0.027\) 看似显著，但方向与均值相反：AS 分布的右尾把均值抬高，使秩统计落在另一侧；原文因均值与秩方向相反只把这一项当描述，依赖结论依据均值余量。Phi-4 与 WavLLM 的点估计略正（+0.011、+0.014）但带 †，只作压力测试；SALMONN 一列的检验栏为触底标记，结合探测失败，其依赖结论留空。表中 \(p\) 值还是逐模型原始结果。

文本牵引项只在 Kimi-Audio 为正（+0.063，95% 置信区间 \([0.041, 0.084]\)，\(p<10^{-13}\)），其余模型为负。这里 \(D(p_R,p_T)-D(p_F,p_T)\) 独立于主余量和解释解析，专门衡量被移除的音高与能量原本是否把 Kimi-Audio 拉离纯文本标签分布，方向与配对散度一致，可作为独立的标签分布旁证。

为同时比较两个语料并显示标签顺序状态，下图把校正余量 \(\Delta=mPR-AS\) 与 95% 置信区间并排。竖虚线位于 \(\Delta=0\)，也就是均值 \(mPR\) 与 \(AS\) 相等处，横轴负值表示重合成伪影大于压低效应；蓝色圆点代表 IEMOCAP，棕色方块代表 CREMA-D，模型名后的 † 与上表相同。

![原论文 Figure 2：Artifact-adjusted reliance margin ∆on IEMOCAP (Busso et al.](/audio-research-portal/images/papers/2612.43503/figure-2-994ffd4783d7c505.png)

*论文图 2：跨 IEMOCAP 与 CREMA-D 的伪影校正余量、95% 置信区间与零线，标签顺序不稳定模型以 † 标记（原论文 Figure 2）。*

在稳定模型中，Kimi-Audio 的 IEMOCAP 圆点和 CREMA-D 方块都落在零线右侧且横向区间整体位于零右侧；Qwen 两模型的 CREMA-D 方块位于零线左侧且区间整体位于零左侧，IEMOCAP 圆点则贴着零线。WavLLM 的方块与圆点也在右侧，Phi-4 的 CREMA-D 方块为负，但两者带 †，只用于压力测试，其因果解读需等待顺序筛查。

在 CREMA-D 上，Kimi-Audio 的 \(mPR=0.21\)、\(AS=0.12\)，差 +0.088、95% 置信区间 \([0.062, 0.115]\)，检验 \(p<10^{-11}\)；Qwen2-Audio 与 Qwen2.5-Omni 的余量分别为 −0.099 和 −0.089。原始 \(mPR\) 在 Qwen2-Audio 上虽有上升，其重合成尺度约 0.174 更大，所以余量仍为负值。一个前提是 Kimi-Audio 的技术报告把 IEMOCAP 列在微调数据里，因此存在记忆贡献的可能；CREMA-D 在披露清单之外，而上述分离在此仍出现。

首词元近似是另一个测量选择；把评分换成每个标签完整词元序列概率后，各模型在 IEMOCAP 上的余量符号保持不变，Kimi-Audio 为 +0.092；只按最高标签是否翻转来计算差值，在 CREMA-D 上也与余量同号。这说明结论在完整标签评分与翻转率口径下均保持稳定，绝对分布仍会随评分方式改变。

#### 解释声称与实测效果在两个方向错位

在 200 条解释上，Kimi-Audio 的 UA 为 0.28、OA 为 0.02，Qwen2-Audio 为 0.04 与 0.47，Qwen2.5-Omni 为 0.10 与 0.32；不稳定模型 WavLLM 的 OA 为 0.42 只作描述。方向是相反的：Kimi-Audio 会随压低改变标签却很少说声音，Qwen 两模型在压低几乎不移动答案时仍大量声称声音。Kimi-Audio 被判为“说话词语” 的解释里 89% 只是在重复转写稿，说明其高 UA 有一部分来自解释只复述转写稿、线索声明含混，较少来自明确地把原因归给词语。

逐条件引用率更直接地暴露这句错位。Qwen2-Audio 在 A、R、F 3 种条件中引用声音的比例为 0.63、0.73、0.81，而且对已经被压平音高的 F 仍有 11/200 条提到音调或音高运动，平坦判断为 0 条；Kimi-Audio 的响应集中于少数，在 IEMOCAP 原始解释中只占 0.03。所有模型上“是否引用声音” 与逐句 \(mPR\) 的点二列相关绝对值均 ≤0.12；Kimi-Audio 只有 6 条声音引用，相关推断留待更大样本。

在 Kimi-Audio 微调披露清单之外的 600 条 CREMA-D 解释里，声音引用率降到 0.2%，在 272 条 \(mPR\ge 0.05\) 的解释中声音引用计数为 0；CREMA-D 使用 12 个固定句子，解释几乎全是转写复述，因此这里只报告声音引用率，四类解释划分留待补充材料。这减轻了只在 IEMOCAP 训练语料上出现的担心；低引用同时只反映解释文本，声学感受仍需分开判断。

### 音高与能量分量、解释阈值和提示改写带来的变化

#### 联合压低以音高为主且两分量近似相加

为拆开联合压低中音高与能量各自的贡献，原文在同一 WORLD 分解上构造只压音高和只压能量的条件，在 120 条情绪平衡的 IEMOCAP 子集上计算相对 R 的平均 Jensen–Shannon 散度。表中 3 个数值列分别给出均值与 95% 自助重采样区间，数值为 0 到 1 的无量纲散度，比较对象始终是 R。

| Model | Pitch only | Energy only | Joint |
| --- | --- | --- | --- |
| Kimi-Audio | .128[.09,.17] | .063[.04,.09] | .178[.13,.23] |
| Qwen2-Audio | .019[.01,.03] | .030[.02,.04] | .047[.04,.06] |
| Qwen2.5-Omni | .028[.02,.04] | .026[.02,.03] | .064[.05,.08] |

Kimi-Audio 的音高单独效应 0.128 约为能量单独效应 0.063 的 2 倍，配对差 +0.065、95% 置信区间 \([0.026, 0.106]\)、检验 \(p<10^{-3}\)；只压音高已经超过其重合成尺度 0.064，两分量又近似相加到联合 0.178，接近主审计的 0.174。Qwen2-Audio 与 Qwen2.5-Omni 的单分量分别只有 0.019 与 0.030、0.028 与 0.026，都低于各自约 0.051 与 0.069 的重合成尺度；联合值 0.047 与 0.064 也与主估计接近。

#### 更严格阈值下的显式音高或响度声明仍多缺乏干预支持

Qwen2-Audio 的 125 条声音表达解释可再分为显式音高或响度 40 条、关于上扬或强调的声明 32 条、泛指语气等泛化表达 85 条；上扬是显式类的子集，两类划分有重叠。下表列出这些声音解释中逐句 \(mPR<\tau\) 的比例，随阈值 \(\tau\) 从 0.025 升到 0.10 变化，列首括号给出各类条数，所有数值均为该列样本中的比例。

| τ | Explicit | Raised | All vocal |
| --- | --- | --- | --- |
|  | (n=40) | (n=32) | (n=125) |
| 0.025 | .65 | .66 | .59 |
| 0.03 | .68 | .69 | .63 |
| 0.04 | .73 | .75 | .70 |
| 0.05 | .83 | .84 | .75 |
| 0.06 | .88 | .88 | .80 |
| 0.075 | .90 | .91 | .83 |
| 0.10 | .93 | .94 | .87 |

在 \(\tau=0.05\) 时，显式、上扬和全部声音解释落在阈下的条数分别为 33/40、27/32、94/125，即 0.83、0.84、0.75；从 0.025 到 0.10 各列都单调上升，显式或上扬声明的阈下比例始终接近或高于全部声音解释，其获干预支持程度与泛化声明相当。由于 F 仍保留句均基频和响度，上扬类声明的一部分含义落在联合干预覆盖范围之外，需结合附加变体考察；把音高与响度也设到说话人中性水平的变体中，上扬声明仍有 25/32 低于门槛，全部声音解释为 91/124，样本为 199 条可重合成话语。另外 Qwen2-Audio 对常数音高的 F 仍有 11/200 条声称语调运动，平坦判断为 0 条；Qwen2.5-Omni 只有 3 条上扬声明。

#### 改写提示词抬高声音宣告率并保留错配方向

下表比较原始提示词、同义改写提示词和明确要求说出具体线索的提示词，在原始录音条件 200 条 IEMOCAP 话语上的解释表现。每格用斜线前的声音表达引用率与斜线后的缺乏干预支持的声学引用 OA 表示，两者都占全部 200 条解释的比例；3 列保持相同 200 条话语与相同解析器。

| Model | Original | Paraphrase | Cue-naming |
| --- | --- | --- | --- |
| Kimi-Audio | .03 / .015 | .045 / .020 | .06 / .040 |
| Qwen2-Audio | .63 / .470 | .85 / .635 | .76 / .555 |
| Qwen2.5-Omni | .47 / .320 | .43 / .315 | .37 / .240 |

同义改写会把 Qwen2-Audio 的声音引用从 0.63 抬到 0.85、OA 从 0.470 抬到 0.635；明确要求具体线索时为 0.76 与 0.555。Kimi-Audio 在 3 种提示下都只有 0.03–0.06 的声音引用和 0.015–0.040 的 OA，数量级仍相反。提示词会改变个别句子的线索判断，不同提示间一致率约为 0.72–0.96，也会改变绝对宣告率，所以模型比较需在同一提示条件下进行；排序本身在 3 种提示中保持不变。

#### 各对照分别排除不同来源的假阳性

这些对照承担实质识别作用。原文报告，若只看 CREMA-D 上 A 与 F 的直接差异，五款完成探测的主审模型都会呈明显效应，范围约 0.084–0.283；加入 A–R 伪影尺度后只剩 Kimi-Audio 与 WavLLM 有正余量，再加入标签顺序要求后只剩 Kimi-Audio。因此声码器控制和顺序筛查分别针对不同来源的假阳性，需要分开报告。

### 三类判断分离后的适用边界、替代解释与复现前提

#### 干预范围与刺激自然度限制外推

所有因果结论都只指向音高—能量这一项干预。节奏、停顿、语速和嗓音质量未被人为改变，低 \(mPR\) 可能只是线索冗余导致答案没翻转，不等于模型从未使用这些线索；原文还发现 Kimi-Audio 的反应随干预强度增加。把语音压到不自然的分布也可能制造模型异常反应，因此原文用 3 位盲听者检查刺激：在 40 对 R/F 与 4 对相同片段中，F 被认为更平的判断为 117/120，可懂度从 4.6 降到 4.3（满分 5），自然度从 4.97 降到 2.66。

刺激不自然本身还不能解释 Kimi 的反应：另一个控制把能量压平、借用同一说话人同情绪的另一段音高轮廓，自然度与 F 接近，但 Kimi 在该控制下移动比 F 少 0.045、95% 置信区间 \([0.015, 0.074]\)；由于借来的轮廓仍带情绪运动，这个差值只能视为下界。它削弱“只是因为听起来怪” 的解释，却不能排除所有扁平化特有的分布偏移。原文还说明 4 类标签限制情绪范围，在 CREMA-D 加厌恶和恐惧后 Kimi 余量仍为 +0.044，5 级唤醒度评分为 +0.069，而解释分析仍只用 4 类。

#### 训练暴露、模型覆盖与评分选择留下不确定性

训练暴露和模型同源限制普适性。Kimi-Audio 的 IEMOCAP 在披露微调清单内，不能说该语料结果绝无记忆；CREMA-D 未列入且分离复现，缓解但未完全消除疑虑。三款稳定模型共享 Qwen 系列语言主干，LLaMA-2、Vicuna 与 Phi 主干的模型恰在顺序筛查失败；非 Qwen 的 DeSTA2.5 通过筛查，但在 CREMA-D 没有超过伪影尺度，因此这组结果只是存在性证明，不是可外推的模型排名。后续 DeSTA2.5、Qwen3-Omni 与 EmotionThinker 也通过筛查，IEMOCAP 余量为正，但在 CREMA-D 均未超过伪影尺度；其中 EmotionThinker 的训练数据包含 IEMOCAP，三者声音引用与 \(mPR\) 的相关分别为 0.01、0.13、0.03，均不显著。

评分和提示也改变绝对量。首词元近似、标签顺序、同义提示词、每句只记一个线索类别都会改变比率或分布；完整标签词元评分保留全部 IEMOCAP 余量符号，Kimi 为 +0.092，翻转率口径和 Hellinger 距离、离线温度 \(\theta=0.5, 1, 2\) 的敏感性也保留正负分离，但温度的绝对值变化不能被当作模型校准，因为本文没有用验证数据拟合温度。因此可复用的是控制顺序与配对比较逻辑，不是某一绝对门槛或某一提示下的宣告率。

#### 复现、权重与服务部署必须分开判断

复现和部署要分开三件事。本文没有模型训练阶段，审计侧需要固定各模型精确权重版本、4 类标签排列、问题提示词、随机种子和 \(B=10,000\) 次自助重采样，并准备经 WORLD 重合成与冻结解析器检查；原文称精确权重检查点与 4 种标签顺序随其代码提供。论文给出了代码与补充材料链接，但该资源的公开可用性尚无法确认，也不能据此确认作者所有权、模型权重已经公开或审计系统可直接运行。

实际部署还需补原文未给出的延迟、显存、RTF 与各模型原生采样率数值，并回答解释是否用于用户可见反馈。原文的协议只需要封闭标签分数和自然语言解释，模型无关；它能告诉开发者，解释里声称的音高或能量线索应当通过移除来反检验，并要求报告重合成对照与标签顺序检查，而不是把流畅文本直接当作模型使用了该线索的证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露具体采样率、帧长、帧移、码率、前瞻延迟或 RTF（实时因子）；音频按各模型原生采样率重采样，用 pyworld 默认设置（dio 加 stonemask 细化、cheaptrick、d4c）经 WORLD 系列声码器分解；F 保留时长，把基频设为浊音帧几何均值，帧均方根能量向句均值归一，增益夹在 1/3 与 3 之间，近静音帧保持原电平。
- **训练与评测数据**：无模型训练阶段，审计只做冻结推理；评测用 IEMOCAP 自由措辞语料（依赖 600 条、每种情绪 150 条；解释 200 条、每种情绪 50 条）与固定句子的 RAVDESS、CREMA-D；4 种情绪为愤怒、快乐、悲伤、平静，IEMOCAP 的兴奋并入快乐；CREMA-D 另重复 600 条依赖审计，并收集 Kimi-Audio 的 600 条解释。
- **算力与训练耗时**：无模型训练阶段，因此未见训练步数或训练耗时；原文未披露审计推理所用 GPU（图形处理器）型号、数量、显存或单句耗时。
- **核心超参数与配置**：无训练优化器、学习率、批大小或层数设置；同一提示词、贪心解码、4 类封闭标签取答案首位置对数几率；Jensen–Shannon 散度以 2 为底；共享门槛 0.05 仅作描述；95% 自助置信区间，重采样 10,000 次，固定随机种子；配对双侧 Wilcoxon 检验；离线温度取 0.5、1、2，只作用于聚合标签分数，不是校准。
- **推理速度与部署开销**：六款主审模型规模为 5.6B–13B 参数；依赖审计对每条话语需处理 T、A、R、F 4 个条件，解释缺口另需收集并解析解释文本；原文未披露单句延迟、吞吐、RTF（实时因子）、显存占用或具体 GPU 型号，不能据参数量换算服务时延。
- **开源产物与协议状态**：论文列有一个代码与补充材料链接，但该链接对应的代码与补充材料目前是否公开可用尚无法确认；论文还提到精确权重检查点与 4 种标签顺序随代码发布，不过模型权重能否下载以及审计系统能否直接运行同样尚无法确认。
- **附录与补充材料要点**：补充文档给出解析器人工验证（200 条开发样本 κ 为 0.91，102 条留出样本 κ 为 0.79）、逐类别解析表现、标签顺序与拉丁方诊断、CREMA-D 复制与说话人及会话聚类重采样、温度及 Hellinger 距离敏感性、分级干预、提示词变体、新模型筛查和 3 位听者刺激控制。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.43503v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以同源 WORLD 重合成构造 R/F 与 A/R 配对，并加入标签顺序筛选，可将压平效应与重合成伪影参照分开作跨语料核查。

- 核心优势：在 IEMOCAP 600 条与 CREMA-D 复现上比较六个模型，保持三神经模型筛选口径，并报告只有 Kimi-Audio 在两个语料上边距为正而两个 Qwen 模型均为负。

- 核心优势：完成音高、能量和联合压平的直接消融及半强度分级响应检查，同时用文本优先解析器盲评验证解释归类并量化转写复述对 UA 的影响。

- 主要短板：压平条件 F 的自然度明显低于 R，且人工听辨仅 3 名听者 120 次比较，借入情绪轮廓的 S 对照仍不完美，未完全排除失真解释。

- 主要短板：Kimi-Audio 的 IEMOCAP 出现在其技术报告微调数据中，且三个通过筛选的模型共享 Qwen 语言骨干，使记忆与架构/训练配方归因仍受混杂限制。

- 主要短板：盲标解析验证在摘要和方法中为 102 条、结果却写成 200 条盲标且 κ 不一致，结果表注还称 CREMA-D 依赖样本数未给出而方法称完整 600 条，存在口径冲突。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
