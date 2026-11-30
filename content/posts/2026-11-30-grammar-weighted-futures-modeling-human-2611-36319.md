---
title: "Grammar-Weighted Futures: Modeling Human Expectation with Open Goals"
date: 2026-11-30
draft: false
tags: [音乐分析, 模型融合, 音乐, 大语言模型]
categories: [论文速递]
description: "针对开放目标是否约束下一事件概率的问题，本文用固定序列模型采样未来并以概率语法按补全好坏加权混合，在 30 首歌曲上提升惊讶度预测但降低实际和弦似然，增益依赖分数配对且迁移有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36319"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语法加权未来如何改善人类期待建模"
paper_digest_original_title: "Grammar-Weighted Futures: Modeling Human Expectation with Open Goals"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36319v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36319v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36319v1.pdf"
paper_digest_primary_task: "音乐分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对开放目标是否约束下一事件概率的问题，本文用固定序列模型采样未来并以概率语法按补全好坏加权混合，在 30 首歌曲上提升惊讶度预测但降低实际和弦似然，增益依赖分数配对且迁移有限。"
paper_digest_reader_sections: [{"heading":"听众期待为何不能只看下一个和弦的概率","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"用语法目标重新称量序列模型的未来采样","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"开放目标的推断未来打分与门控混合如何落地","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音乐惊讶度评分为何更好预测却更差预测和弦","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"打乱分数与替换分数能否复现增益及语言探索结果","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["École polytechnique fédérale de Lausanne"],"name":"Xiaoxuan Wang"},{"affiliations":["Sony Computer Science Laboratories"],"name":"Vincent K. M. Cheung"}]
paper_digest_abstract_sha256: "3b2974964ef2bdf3d9b53e76875d845dc68bf0ff5b85641ef944f4c851232ac1"
paper_digest_sidecars: {"citation.bib":{"sha256":"ec8f5bf55f546e990315f66a703a3d6c97dd3309dc8e4dd1f3f04e1e68c9b2fd","url":"/audio-research-portal/client/papers/2026-11-30/2611-36319/citation.bib"},"citation.json":{"sha256":"ed87253c2b105837edb3f3154e54e25205451c24e6f81e1522b3b25c4eb20de7","url":"/audio-research-portal/client/papers/2026-11-30/2611-36319/citation.json"},"citation.ris":{"sha256":"573e84cc9933c3f82db4b2a4769a03a3ab19bf5114e589606f11867121eff98e","url":"/audio-research-portal/client/papers/2026-11-30/2611-36319/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"964c2bbcf1e902053088563482630d3be374efa24d028bf64b705964f130dd37","url":"/audio-research-portal/client/papers/2026-11-30/2611-36319/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b3c69dd46f3089654afb66af70814eff34676d370d4d37e8ab48728b076eec04"
paper_digest_api_reader_plan_sha256: "4beeb77a68a9e58d1aace9d56f65c8814888b981e9b656d7b312b377d9ec92fe"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cce4fb0e6fa51673c7097e7ed414b178567b43edfb3151b712f2609b4e681266"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "e48e106ba5b4eb79376dadb6b8b3ea855a1e3ed3c74f8b7db771df9c3c67139f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fb2d749e2ac237437189439304c37444964af79d1e6463994dcd2bb497a24ab6"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "44678fa800be9ee57d7d3061b7f88dbc1a0e9b4690b1444a6281d0abab675280"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语法加权未来如何改善人类期待建模

> 英文题目：*[Grammar-Weighted Futures: Modeling Human Expectation with Open Goals](https://arxiv.org/abs/2611.36319v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Xiaoxuan Wang：École polytechnique fédérale de Lausanne
- Vincent K. M. Cheung：Sony Computer Science Laboratories

## 📌 核心摘要

**问题与瓶颈：** 研究对象是给定已听前缀 h 后下一事件概率与人类惊讶感的对应关系，音乐中 h 为和弦历史加乐曲调性而事件为 739 个和弦符号之一，语言中 h 为词历史而事件为完整词或标点。现有序列模型能较好预测下一事件却不显式暴露尚未开始的结构成分，概率文法能显式表示未完成目标却难以预测事件。论文把上下文已预测但尚未开始的成分称为开放目标，如等待动词的主语结构或等待回到主和弦 I 的进行，这类目标允许在多个和弦或词之后再完成，因而其表示未必提高下一事件的似然，却可能约束人类预期。

**核心思路与方法架构：** 与最接近基线的实质增量是序列模型与文法参数均不重训，仅用文法对序列模型采样的未来延续打分并重加权下一事件分布。以 C 大调进行为例，前缀 h 输入 Transformer、LSTM 或 IDyOM 得到下一和弦分布 \(q_E\)，同时文法解析器推断一度在 C 大调等开放目标的后验 \(p_1\) 与 \(p_2\)，再对每条采样未来 \(\omega\) 按前 \(\ell\) 个终结符恰为被追踪目标产出的概率打分 \(G_\ell\)，经长度内归一与完成长度权重 \(d_h\) 加权得到未来权重 \(W_h\)，同首事件未来的平均权重即校正因子 \(\Psi_h\)，文法加权分布为 \(p_{syn} = q_E \Psi_h\)，最后用基于前缀分析对首目标确定性的门控 \(a_h\) 混合为 \(p_{hyb} = (1 - a_h) q_E + a_h p_{syn}\)。语言实例保持同一算子，序列模型换为冻结的 GPT-2 small，文法换为 Penn Treebank 估计的概率上下文无关文法，未来词只经词到词性模型进入文法，打分改为完成进展数加一，门控改为首目标解释下一词性不确定性的比例且前缀过短时为零。

**关键实验与核心代价：** 音乐主评测在由其余 29 首预测留出一首的整曲留出下，以留出评分期望对数预测密度之差（ΔELPD，单位 nat）为指标，Ours 高于 Baseline，在 LSTM 上 ΔELPD 为 +50.27 ± 12.09，95% 配对歌曲自助区间 [27.03,74.00]，在 Transformer 上 Ours 高于 Baseline，ΔELPD 为 +38.46 ± 11.37，区间 [17.30,61.00]，在 IDyOM 上 Ours 高于 Baseline，ΔELPD 为 +77.78 ± 18.32，区间 [45.06,116.09]，三者区间均不含零。语言探索评测在 205 个英文句子中 1,726 个词事件的十折整句留出下，同一 ΔELPD 指标上 Ours 高于冻结 GPT-2 small 基线，ΔELPD 为 +5.080 ± 2.032，区间 [1.188,9.088]，而在已加入已发布 IAS 后再叠加 Ours 高于 Baseline + IAS，增量为 +3.671 ± 4.910，区间 [-5.981,13.144] 跨零而不确定。代价方面音乐用 H = 10 个和弦视界、N = 16,384 条未来与 3 条采样流，语言用 H = 2 个 Penn Treebank 终结符视界，单前缀文法打分在 1 张 GPU 上音乐三流约 .5 秒、语言约 2.6 秒。

**适用边界与深读导览：** 结论仅在显式惊讶与可预测性判断上成立，未可靠迁移到 Bach 众赞歌脑电、自定步速阅读时间、N400 部分设置与完形填空，音乐证据限于给定调性的 30 首流行歌曲进行，语言证据限于单一 GPT-2 与树库文法组合且未来词仅经词性进入文法。静态调性偏好在整曲留出下可恢复 LSTM 增益的一半以上，采样延续相对文法边际预测的附加值随序列模型而异，仅 IDyOM 上可靠。需深究混合分布推导与自归一化重要性采样估计可查附录 A，文法规则与变分估计可查附录 B，响应模型与留一评分可查附录 C，视界、门控与附加对照可查附录 D 与附录 E。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 听众期待为何不能只看下一个和弦的概率

语言与音乐中的期待长期被建模为给定上文后下一事件的概率，惊讶度理论用信息量度量偏离，统计学习用序列模型捕捉共现。然而行为与神经证据提示另一路期待同样活跃，读者会等待尚未出现的动词结构，听众会在离调后等待返回主和弦，脑活动随未闭合成分增减而变化。这种尚未开始却已被预测的结构单元就是本文所称开放目标，它不必决定下一时刻出现什么，却可能约束下一时刻为何令人惊讶。

本文把输入输出界定得很窄，输入是已听到的前缀 \(h\) ，可以是一串和弦或一串词，并附带歌曲调性等已知信息，输出是下一事件 \(c\) 的概率分布，以及由此算出的信息量，单位为比特。人类评分不进入概率计算，只在最后一步用回归把信息量映射到惊讶度或可预测性评分。音乐任务是逐和弦惊讶度，语言任务是词可预测性评分取反后对齐信息量方向，评价看留出评分的对数预测密度，模型选择不接触评分。

#### 序列统计与结构语法的分工

已有两条路线各有短板，序列模型从变阶马尔可夫模型到长短期记忆网络与变换器，下一和弦预测准确，也能隐式编码结构，但不暴露哪个开放目标在起作用。概率语法能显式表示延长、准备、转调与替代等规则，用前缀分析给出开放目标，却自身预测能力弱。另有静态图式期待，如调性稳定性偏好或前后和弦易化，并不需要开放目标。本文要检验的正是显式开放目标及其可能补全方式能否在固定序列模型之上带来额外解释力。

#### 采样打分与门控混合的执行顺序

语法加权未来的分工在于序列模型负责提供流畅延续，语法负责评判延续完成开放目标的程度。具体执行先由固定序列模型从前缀出发采样多条未来，再由增量分析器求出前缀的开放目标后验与完成长度分布，然后按目标内生成概率给每条未来的前若干事件打分，经长度内归一与长度间加权得到未来权重，最后按首事件分组平均得到校正因子，并经门控与原预测混合。门控强度来自前缀分析对首要目标的确定程度，分析越确定则加权预测占比越高。

音乐与语言共用同一概率算子，只是实例化不同。音乐以和弦符号为事件，以和弦根音与性质为语法终结符，以调内音级为开放目标，用完成概率打分。语言以完整词或标点为事件，以词性标记为终结符，以短语范畴为开放目标，因长距离补全概率稀疏而改用推进程度打分。两域门控含义也不同，音乐看首要目标的确定性，语言看首要目标对下一词性不确定性的解释比例，且前缀过短时门控取零以避开不可靠分析。

为此作者提出 3 个递进主张，第一是语法加权能提升人类期待的预测，第二是增益依赖分数与未来的正确配对，而非单纯变尖或变平，第三是序列模型自身的采样未来在语法下一事件概率之外仍有附加价值。检验方式是固定序列模型与门控，只更换校正因子来源，用留出评分的期望对数预测密度差度量优劣，并在 30 首歌曲或 205 个句子上做配对自助区间，区间不含零才称可靠，全部比较共享平滑与回归设定。

### 用语法目标重新称量序列模型的未来采样

与最近基线相比改动不在重训，序列模型参数完全冻结，语法参数只从语料估计而不接触人类评分。音乐词汇为 739 个和弦符号，每个符号记录根音相对于调性的位置、性质与转位，语法有 168 个类别，覆盖 7 个音级在 24 个大小调中的组合。语言侧用冻结的 GPT-2 小模型加宾州树库估计的概率上下文无关语法，终端为词性标记而非词形。两域共享同一概率算子，只在事件定义、打分与门控上实例化不同，采样与打分均不使用评分作输入。

\[p_{\mathrm{hyb}}(c\mid h)=q_{E}(c\mid h)\bigl[(1-a_{h})+a_{h}\Psi_{h}(c)\bigr],\qquad\mathbb{E}_{q_{E}}[\Psi_{h}]=1.\]

该式目标是把序列模型原始预测 \(q_{E}\) 调整为混合预测，符号 \(c\) 为下一事件， \(h\) 为前缀， \(a_{h}\) 为 0 到 1 之间的门控，校正因子在原始预测下均值为 1 。直觉是校正因子大于 1 则上调该事件，小于 1 则下调，加权平均为 1 保证仍是分布。若门控为 0 或校正恒为 1 ，则完全退回原始预测。若某事件的未来权重极高而门控接近 1 ，其概率可被成倍放大，反之被压缩。下游是混合后的惊讶度进入回归预测人类评分，梯度不回传序列模型，只比较不同校正的解释力。

以 C 大调歌曲第 22 首第 24 位置为例，流程可按序追踪。第一，前缀给定调性与已听和弦，序列模型采样多条未来，每条未来的首事件决定它归属哪个下一和弦。第二，增量语法分析给出首个开放目标，如 C 大调 I 级后验 0.66 ，并算出门控 0.74 。第三，每条未来按补全目标的好坏打分，同长度内归一化再按完成长度加权平均得到权重。第四，以首事件分组平均权重得到校正因子，与原始分布混合。第五，混合分布的信息量送入回归，全程不使用评分作输入，采样误差仅影响估计精度。

下表列出音乐侧比较的全部条件构造与各自回答的问题，理解该表是读懂后文消融逻辑的关键，行数与列数均遵循原文，未做增删。基线与本文模型构成主对比，其余四行分别对应打乱、熵匹配、语法边际与静态倾斜，问题列点明每行检验的假设归属，共享平滑保证公平。

| Condition | How the next-chord prediction is formed | Question answered by the comparison with Ours |
| --- | --- | --- |
| Baseline | The sequence model alone, qE | Does grammar weighting help? (H1) |
| Ours | qE reweighted by how well its sampled futures complete the open goals, with the gate | — |
| Permuted | As Ours, but the scores are shuffled among the same sampled futures | Does it matter which future receives each score? (H2) |
| Entropy-matched | qE made as sharp or as flat as our model’s prediction, without grammar scores | Is the gain only a sharper or flatter prediction? (H2) |
| Grammar marginal | qE multiplied by the grammar’s own next-chord probability, with our model’s gate | Do the sequence model’s futures add to the grammar’s next-chord prediction? (H3) |
| Static tilt | qE multiplied by a fixed preference over chord categories, with our model’s gate | Is a context-independent preference for stable chords enough? |

基线即原始序列预测，本文模型是加门控的语法加权未来，打乱控制保留分数集合但打乱归属，熵匹配控制只复制尖锐程度而不使用语法，语法边际控制直接乘以语法自身下一和弦概率，静态倾斜控制乘以与上下文无关的稳定性偏好。所有条件共享同一平滑，后文正是通过更换校正来源来定位增益出处，读者可先记住每行问题指向再进入打分细节，避免把不同控制的含义混淆。

### 开放目标的推断未来打分与门控混合如何落地

第一步采样未来时，音乐侧每个和弦即一个标识，序列模型按自回归逐标识预测，可直接采样长度至 H = 10 的未来。语言侧 GPT-2 预测子词而语法生成词性终端，词界与拼写差异通过词法器处理，对以空格开头的边界事件求和多种拼写路径。第二步语法推断开放目标，增量分析给出与前缀一致的局部树分布，跟踪前一至两个目标并边缘化更深目标，同时给出完成长度分布，音乐在 H = 10 内质量约 74.5% ，语言亦有类似截断含义，稀有词需目标条件采样补充。

\[G^{\mathrm{music}}_{\ell}(\omega,h)=\sum_{g_{1}}p_{1}(g_{1}\mid h)\,\beta_{g_{1}}(\omega_{1:\ell})+\sum_{k=1}^{\ell-1}\sum_{g_{1},g_{2}}p_{2}(g_{1},g_{2}\mid h)\,\beta_{g_{1}}(\omega_{1:k})\,\beta_{g_{2}}(\omega_{k+1:\ell}),\]

该式目标是给长度为 \(\ell\) 的未来前缀打分，符号为跟踪的一两个目标及其后验，内部概率即某类别恰好生成该段和弦的概率。直觉是未来越像目标的精确产出则分越高，既看根音也看性质，分割点遍历两种目标之间的切分。极端下若未来首和弦即能闭合目标则得高分，若首和弦在学习到的语法下几乎无法开启补全则接近 0 分。下游是该分在同长度未来中归一化，消除尺度差异后进入长度混合，避免长未来因连乘更多规则概率而系统性偏小。

\[\Psi_{h}(c)=\mathbb{E}_{q}\bigl[W_{h}(\omega)\mid\pi(\omega)=c,h\bigr],\qquad W_{h}(\omega)=\sum_{\ell=1}^{H}d_{h}(\ell)\,\frac{G_{\ell}(\omega,h)}{Z_{\ell}(h)},\]

该组式子把打分变为校正，未来权重即各长度归一化分数按完成长度加权，分母为同长度期望保证均值为 1 ，校正为以首事件分组的条件期望。直觉是以同一首事件开头的未来平均补全越好，该事件越被上调，首事件相同的未来共享归属。极端下若所有分数为 1 则校正恒为 1 而退回原始预测，有限采样时仅在采样误差内成立。语言侧因句子难在数词内闭合，改用进步分即兼容分析中已完成目标数的期望，词只经词性分布进入语法。下表对照两域实例化差异，为理解门控与执行做准备。

| Component | Music | Language |
| --- | --- | --- |
| Surface event | One chord symbol | Complete word/punctuation event |
| Grammar terminal | Chord root and quality | Part-of-speech tag |
| Open goal | Scale degree in a local key | Phrase category (e.g., VP) |
| Score Gℓ | Probability of completing the goals | Progress toward completing the goals |
| Gate | Certainty about the first goal | How well the first goal predicts the next tag |

表中可见表面事件、终端、开放目标、打分与门控五处不同，音乐重精确产出概率而语言重进步，门控音乐看首目标确定性而语言看首目标对下一标记的互信息。结合该对照看下面具体算例最直观，图中共 4 个面板依次展示前缀与目标、按首和弦分组的平均权重、混合前后概率对比以及信息量百分位与听众惊讶度的对齐，箭头与数值均值得细读，横轴分组与纵轴倍数需先辨清。

[![原论文 Figure 3：Worked example (LSTM, song 22, position 24).](https://arxiv.org/html/2611.36319v1/fig_method_example.svg)](https://arxiv.org/html/2611.36319v1/fig_method_example.svg)

*论文图 3：歌曲实例展示前缀目标门控权重概率与百分位对齐关系（原论文 Figure 3）。*

像素显示首个开放目标为 C 大调 I 级，门控为 0.74 ， 16,384 条未来中 5,491 条以 C 开头，平均权重为均匀的 2.16 倍，而实际出现的 Dm7 仅 0.010 倍。于是 C 的概率从 0.32 升至 0.60 ， Dm7 从 0.016 降至 0.004 ，信息量从 5.95 比特升至 7.86 比特，百分位从 67 升至 74 ，向听众惊讶度的 88 分位靠近。门控音乐形式为 1 减首目标熵除以 log2 168 ，语言形式为互信息占比且前缀不足 4 个终端时置零，平滑将 36 / 1060 质量分给 739 符号，音乐每前缀 3 流打分约 0.5 秒，语言约 2.6 秒。

### 音乐惊讶度评分为何更好预测却更差预测和弦

音乐评测用 30 首流行歌曲的 1,009 个非首位置，每处取音乐家组与非音乐家组均值共 2,018 个评分，序列模型按来源歌曲 10 折训练，测试用排除来源歌曲的折次模型，语法则一次性从 709 首非刺激歌曲估计。指标是留出评分的期望对数预测密度差，正值表示本文模型更优，除以评分数可换算每评分平均增益。公平性在于 3 模型共享语法、门控与平滑，未来 3 采样流分别拟合回归再平均，条件响应留出以歌曲内其余评分为条件，另有整首留出以 29 首预测第 30 首，两者目标不同不可混读。

下图 4 个面板集中呈现主增益与分离证据，横轴方向与区间含义需先看清，面板甲比较本文模型与基线，面板乙看实际和弦信息量变化，面板丙比较 3 类控制，面板丁看整首留出下与静态倾斜的对比，符号形状区分三序列模型，须线均为 95% 配对自助区间，零线为有无增益的分界。

[![原论文 Figure 2：Musical surprise. Points in (a), (c) and (d) show how much better Ours predicts held-out ratings…](https://arxiv.org/html/2611.36319v1/fig_results_global709.svg)](https://arxiv.org/html/2611.36319v1/fig_results_global709.svg)

*论文图 2：音乐惊讶度主增益实际和弦概率变化与三类控制对比（原论文 Figure 2）。*

像素显示面板甲三点均在零右侧，须线均不含零，对应每评分平均多 3.1% 、 2.4% 与 5.4% 预测密度，在 30 首中分别 23 首、 21 首与 27 首更优。面板乙两神经模型点在零右侧，表示实际和弦信息量上升即概率下降约 10.4% 与 9.5% ，分别在 23 首与 25 首出现， IDyOM 变化未达可靠。面板丙多数点仍在零右侧，面板丁点在零右侧但须线跨零，横轴右侧为更优方向，不存在截断轴误读，全部判断已平均 3 采样流。

下表给出条件留出下 3 模型的控制数值，含估计、歌曲簇标准误与区间，正值表示前者更优，是判断第二个与第三个主张的直接依据，行列数遵循原文，未做删减，阅读时注意方向均为本文模型减控制，区间跨零则称未达可靠。

| Condition | Condition − Baseline | Ours − condition |
| --- | --- | --- |
| LSTM |  |  |
| Grammar marginal | +51.71 ± 14.19 [24.46,79.15] | +10.03 ± 7.92 [−3.48,26.88] |
| Permuted | +0.73 ± 2.33 [−3.34,5.69] | +61.02 ± 15.20 [31.93,90.30] |
| Entropy-matched | +3.23 ± 6.16 [−8.00,15.52] | +58.52 ± 14.77 [29.60,86.98] |
| Constant gate | +59.95 ± 15.79 [29.30,89.98] | +1.79 ± 3.14 [−4.71,7.51] |
| Transformer |  |  |
| Grammar marginal | +47.15 ± 12.69 [23.05,72.05] | +0.03 ± 5.15 [−10.06,9.83] |
| Permuted | −4.59 ± 2.14 [−9.02,−0.73] | +51.78 ± 13.83 [26.29,79.34] |
| Entropy-matched | +4.38 ± 9.88 [−15.12,22.88] | +42.81 ± 12.40 [19.03,66.75] |
| IDyOM |  |  |
| Grammar marginal | +80.41 ± 18.77 [49.88,121.63] | +26.61 ± 9.76 [9.13,46.42] |
| Permuted | +0.25 ± 2.11 [−3.59,4.57] | +106.76 ± 25.62 [62.61,160.64] |
| Entropy-matched | +31.56 ± 13.89 [6.74,59.82] | +75.45 ± 17.29 [44.05,110.54] |

打乱与熵匹配单独均未可靠超越基线，而本文模型减去两者在 3 模型上区间均不含零， IDyOM 上熵匹配单独提升 + 31.56 但本文模型仍超出 + 75.45 。语法边际已恢复长短期记忆网络大部分增益，本文模型再增 + 10.03 区间跨零且仅 16 首更优，变换器增量近零， IDyOM 则可靠再增 + 26.61 。视界从 H = 1 到 H = 2 跃升而后平稳， 350 个事件上本文模型为负，最差单事件达 − 2.35 奈特，表明增益非全面覆盖，失败案例集中于目标误判处。

### 打乱分数与替换分数能否复现增益及语言探索结果

除主表控制外，原文完整 Table 7 至 Table 11（本精简表未列出）报告了语料路径重打分、下一和弦直接校正、学习与随机语法概率以及长度匹配的分解。这些检验保留完成长度权重、门控与平滑，只换分数来源，神经模型上目标完成分仍优于二元路径分，静态与一元倾斜在神经模型上差异未达可靠，学习概率优于均匀与随机，长度匹配的分解未解释 IDyOM 增益，提示增益不止是尖锐化或长度处理，细节见附录表格。

语言侧用 205 个句子中 1,726 个词事件，10 折按整句留出， GPT-2 小模型冻结，语法与词形适配均来自 3,914 句宾州树库样本，未来截断以词性终端计而非词数，普通未来 4,096 条加目标条件未来 1,024 条。下图展示视界 H 从 1 到 10 的句子留出增益，横轴为终端数，纵轴为本文模型减基线的差值，须线为 95% 配对句子自助区间，选定的 H = 2 与参照 H = 10 均有标记，需结合区间宽度阅读峰值。

[![原论文 Figure 4：Language horizon sensitivity.](https://arxiv.org/html/2611.36319v1/fig_language_horizon.svg)](https://arxiv.org/html/2611.36319v1/fig_language_horizon.svg)

*论文图 4：语言视界敏感性曲线峰值在两个词性终端处（原论文 Figure 4）。*

像素显示 H = 1 时点接近零且区间跨零， H = 2 升至最高约 5 个单位且下限仍在零上，之后随 H 增大缓慢回落并趋平， H = 10 仍在零上但低于峰值。各点须线较长反映句子间变异大，不能把同资源敏感性曲线读作人类规划视界的估计，原文亦明确该曲线不是对人类前瞻步数的估计。峰值选择经五折内层嵌套在每外折稳定选出 H = 2 ，但不消除数据集层面开发的影响，视界含义限于终端截断。

下表列出语言探索性主对比的数值，含估计、句子簇标准误与区间，是判断语法加权是否超越基线及是否超越已发布未来透镜分数的关键，行列遵循原文，未做增删，阅读时注意后两行是在基线已含透镜分数上的叠加，区间跨零即未达可靠。

| Contrast | ΔELPD ± SE | 95% interval |
| --- | --- | --- |
| Ours − Baseline | +5.080 ± 2.032 | [1.188,9.088] |
| (Baseline + released IAS) − Baseline | +9.574 ± 4.509 | [0.629,18.328] |
| (Baseline + released IAS + Ours) − (Baseline + released IAS) | +3.671 ± 4.910 | [−5.981,13.144] |

本文模型减基线为 + 5.080 ，区间 [1.188 ， 9.088] 不含零，在 205 句中 114 句更优，4 种标量句法读出单独加入基线均未带来可靠增益，已发布透镜分数单独增益更大而叠加本文模型后增量 + 3.671 区间跨零。迁移检验均未达可靠，音乐脑电中和弦信息量未超声学特征，阅读时与完形区间跨零， N400 在 H = 2 显著而 H = 10 临界，快乐度评分亦无可靠提升，表明结论限于显式惊讶度判断，未覆盖隐式加工指标。

### 结论成立的边界与复现核对清单

主证据来自 30 首流行歌曲的逐和弦惊讶度，每首调性直接供给模型，刺激内相邻重复在训练时合并而评测保留位置，含 34 个经投影合并的相邻对。整首留出下加入调性协变量后增益从 + 50.27 降至 + 22.22 但区间仍不含零，静态先验在不同构造下结论敏感。语言仅为 205 句单配置探索，视界选择与门控阈值均在同资源上开发，未来词只经词性进入语法，稀有词依赖目标条件采样，跨配置泛化未经检验，门控形式选择亦带来不确定性。

#### 证据边界与适用条件

视界敏感性显示从 H = 1 增至 H = 2 时增益跃升，此后趋于平稳，单步未来仅在自身完成目标时计分故增益接近于零。静态先验保留门控但去除上下文目标，混合形式低于基线而倾斜形式高于基线，结论随首终结符先验与期望词频先验而变化。加入主音与属音指示及先验惊讶度后，整首留出增益明显收窄，说明部分增益可被调性稳定性吸收，剩余增益仍需目标推断解释。

从执行顺序看，模型先由固定序列模型采样未来延续，再由语法推断前缀的开放目标并计算各长度下的完成得分，得分在各长度内归一化后按完成长度权重混合为未来权重，以首事件相同的未来平均得到校正因子，最后经门控与原预测混合为混合预测，其信息量进入独立的反应回归预测留出评分，加权前后序列模型本身保持固定，评分所用延续只是可能性而非观测事件。

未验证的部署条件包括无调性供给、无乐句标注外的真实转调感知，以及更大预训练变换器与循环神经网络语法的组合。愉悦度与脑电均未见可靠增益，脑电在 772 个试次上加入和弦信息量后相关不升反降，阅读时与完形填空区间亦跨零，语言脑电增益依赖分析设置，表明结论限于显式惊讶判断，不宜外推为一般期待机制。

#### 计算可靠性与复现核对

门控在开发时用惊讶度比较过 11 种形式，存在选择不确定性，有效样本量中位约 3,500 至 4,100 而最小仅 18.0 ，稀有事件估计噪声大。音乐每前缀 3 流打分约需 0.5 秒，语言约需 2.6 秒，采样量与平滑设置均影响数值。工程选型上若目标是提升下一和弦似然则不应采用该加权，因神经模型实际和弦概率下降约 10 % ，若目标是拟合显式惊讶则可考虑，但需承担采样与打分开销，延迟与算力需实测。

复现需核对三件事分开表述，代码是否公开、权重与数据能否下载、环境能否直接运行。当前仅依据带标识的资源清单，未发现完成验证的作者资源链接，故不声称代码或模型已公开。数据集指向已发表惊讶度、脑电、阅读与树库资源，需按原研究获取许可，语法估计用 709 首非刺激歌曲，序列模型 10 折划分需严格排除来源歌曲，采样种子 11 、 22 与 33 及 3 流平均、平滑 36 / 1060 与 H 、 N 设置均影响数值，附录给出数值诊断与 Pareto 诊断可供核对。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：音乐用 739 首公告牌和弦语料十折划分，语法从 709 首非刺激歌曲 6,983 片段 68,919 和弦估计，评测为 30 首歌曲 1,009 位置 2,018 组均值，语言用 3,914 句宾州树库样本估计语法，评测为 205 句 1,726 词事件。
- **算力与训练耗时**：原文未披露加速器型号与数量，音乐每前缀三采样流语法打分约 0.5 秒，语言约 2.6 秒，均在单加速器上执行。
- **核心超参数与配置**：音乐变换器 4 层 4 头嵌入 256 前馈 1,024 上下文 128 ，长短期记忆网络 3 层嵌入 256 隐层 384 ，未来 H 为 10 条数 16,384 ，语言 H 为 2 普通 4,096 加目标 1,024 ，门控均值 0.620 平滑 36 / 1060 。
- **推理速度与部署开销**：采样与语法打分主导开销，有限采样估计一致但有偏差，有效样本量中位约 3,500 至 4,100 ，原文未披露完整延迟与显存占用。
- **开源产物与协议状态**：未发现完成验证的作者资源链接，不声称代码模型数据已公开，需按原研究获取惊讶度脑电阅读树库等数据并按附录划分复现。
- **附录与补充材料要点**：附录给出概率构造与自助重要性采样估计，语法规则与变分估计，响应模型与条件留出及整首留出，视界门控与长度匹配等控制，数值与 Pareto 诊断。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.36319v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结序列模型与固定文法经采样未来打分重加权为p_syn再门控混合，推导含长度内归一与自归一化重要性采样估计且内置退回基线的零假设。

- 核心优势：三种序列模型在整曲留出下Ours相对Baseline的ΔELPD区间均不含零，并配文法边际与静态倾斜等直接对照与配对自助区间。

- 主要短板：音乐门控形式在LSTM研发中用同一批惊讶评分比较11种门控后选定，条件响应留一增益可能被高估且整曲下静态解释仍然较强。

- 主要短板：主证据限于已知调性的30首流行进行与单一GPT-2加PCFG组合，且未可靠迁移到脑电阅读时间N400与完形填空，适用边界狭窄。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
