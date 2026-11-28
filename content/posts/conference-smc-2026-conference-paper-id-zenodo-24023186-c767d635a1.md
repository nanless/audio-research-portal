---
title: "STYLE-SPECIFIC ACCOMPANIMENT GENERATION VIA CONSTRAINED DISCRETE OPTIMIZATION"
date: 2026-11-27
draft: false
description: "针对给定旋律生成目标风格伴奏时既有网络需分风格训练且缺失闭合与结构控制的问题，FlexFlow 以单个参考乐句的离散音高优化实现免训练生成，在定量指标与 40 位听众投票中和谐性优于可比网络，代价是依赖用户提供的准确和弦、参考与结构标注且除闭合外保留原节奏。"
tags: ["约束数值优化", "主观评测", "音乐", "符号音乐生成"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单参考乐句的免训练风格伴奏：约束离散优化如何保留音高进行"
paper_digest_original_title: "STYLE-SPECIFIC ACCOMPANIMENT GENERATION VIA CONSTRAINED DISCRETE OPTIMIZATION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023186"
paper_digest_workbench_source_sha256: "d31456c36a780566443c95959ca5ae2980c7a3cb2f927798ef6395e8957f6679"
paper_digest_workbench_record_url: "https://zenodo.org/records/24023186"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24023186/files/Paper_126.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对给定旋律生成目标风格伴奏时既有网络需分风格训练且缺失闭合与结构控制的问题，FlexFlow 以单个参考乐句的离散音高优化实现免训练生成，在定量指标与 40 位听众投票中和谐性优于可比网络，代价是依赖用户提供的准确和弦、参考与结构标注且除闭合外保留原节奏。"
paper_digest_reader_sections: [{"heading":"给定旋律时风格伴奏为何难以兼顾贴合与可控","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FlexFlow 用两阶段选择与调整实现免训练生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"面向和弦与不协和度的音高调整如何保留风格","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"闭合延长、完全重复与复调扩展如何对齐曲式","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主客观评测在何种公平前提下显示和谐性优势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, National University of Singapore, Singapore"],"name":"LEW, Stephanie"},{"affiliations":["Department of Computer Science, National University of Singapore, Singapore"],"name":"LEOW, Wee Kheng"},{"affiliations":["Centre for Music and Health, Yong Siew Toh Conservatory of Music, National University of Singapore, Singapore"],"name":"AGRES, Kat R."}]
paper_digest_abstract_sha256: "708dac52c01655262056a4bd2dae1ab9bf79579026e43ca6e39b9ecde1428367"
paper_digest_sidecars: {"citation.bib":{"sha256":"e85a64fa47abbca83e2eeda1d0a7e057400abbf91dad91e29df7237e4179c0ef","url":"/audio-research-portal/client/papers/2026-11-27/conference-c767d635a1f27a04dc3af04d/citation.bib"},"citation.json":{"sha256":"d5e3799b428a0e1647b5a006285326248614efbb4756c9d1eb164fb0d37cc734","url":"/audio-research-portal/client/papers/2026-11-27/conference-c767d635a1f27a04dc3af04d/citation.json"},"citation.ris":{"sha256":"eccb976ee3f48515fd9ef1ad2ef5641758bfa9ffde9a0988fc4b29ba84e7813c","url":"/audio-research-portal/client/papers/2026-11-27/conference-c767d635a1f27a04dc3af04d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2fc4517746d6fb1ed436b64660c3a1b8affb3ad6c4043f737182ba97783440dd","url":"/audio-research-portal/client/papers/2026-11-27/conference-c767d635a1f27a04dc3af04d/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023186"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24023186"
paper_digest_conference_doi: "10.5281/zenodo.24023186"
paper_digest_conference_record_url: "https://zenodo.org/records/24023186"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24023186/files/Paper_126.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "66a1c19269611a25b33e8b3490a45c220a411664c07542323d3a1ef2cf4db4aa"
paper_digest_api_reader_plan_sha256: "d6f8fa301d09a4b9d369c99d3763abb6ab2497f8add62ef15c22e25e8e814e1b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7cda0b440a5ebb87bdbcfd6d8ad50c85bb1a8e5cea437dc9f3182e7e49641c62"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1e90c3eb3642e7149f174289c28496447443e311d841ba86b54c3b0e3b36ad4f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c814c5039100f10ce78a4717aba5b20a3b782b6bc73e7953d1f7d82f45be7c80"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f743688f1798664ca557ed36f88916e45a71e425d77c670dc5e0156240dd494a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.constrained-numerical-optimization","label":"约束数值优化"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "约束数值优化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 单参考乐句的免训练风格伴奏：约束离散优化如何保留音高进行

> 英文题目：*STYLE-SPECIFIC ACCOMPANIMENT GENERATION VIA CONSTRAINED DISCRETE OPTIMIZATION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023186`
> DOI：`10.5281/zenodo.24023186`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24023186) · [官方 PDF](https://zenodo.org/api/records/24023186/files/Paper_126.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- LEW, Stephanie：Department of Computer Science, National University of Singapore, Singapore
- LEOW, Wee Kheng：Department of Computer Science, National University of Singapore, Singapore
- AGRES, Kat R.：Centre for Music and Health, Yong Siew Toh Conservatory of Music, National University of Singapore, Singapore

## 📌 核心摘要

**问题与瓶颈：** 风格特定伴奏生成要求为给定旋律按目标风格生成和声支撑的伴奏，输入为十六分音符分辨率的 MIDI 音高阶梯函数与和弦进行，输出为半小节片段级伴奏序列，风格横跨音符、乐句与段落多个层级。现有隐马尔可夫模型（Hidden Markov Model, HMM）与深层神经网络（Deep Neural Network, DNN）路线按风格分别训练导致总训练时间增加，在混合风格数据上训练则产生风格稀释与不一致，且缺乏对乐句闭合与全曲结构的显式处理。更根本的失效在于 DNN 以加权损失的软约束近似生成，相邻半音即对应最大不协和度，微小音高误差即可破坏伴奏与旋律的和谐关系。

**核心思路与方法架构：** 与最接近的参考选择加变分自编码器或扩散调整基线相比，实质增量是取消训练并以保持参考音高方向与音高差的逐音高离散优化替代学习式调整。沿单条样本看，旋律片段 h_j 与和弦 c_j 确定目标片段 g_j，参考片段 f_l 经 l = j mod eta 循环复用，先按和弦最低音 q 与参考最低音 r 计算移调量 theta = r - q + 12 gamma 并减去该量完成整体移调，其中 gamma 通常取 1 或 2 使伴奏位于旋律下方 1 或 2 个八度，再在 r'_i、r'_i + 12 与 r'_i - 12 范围内穷举三和弦 9 个或七和弦 12 个候选并保留与参考相同的 sign（p_i - p_{i-1}）方向。结构标签 lambda_j 为 C 时复制旋律闭合处的持续音起音与时值并置为和弦低音，为整数 j' 时直接复制 g_{j'} 以实现重复，整体轮廓一致性由离散余弦变换（Discrete Cosine Transform, DCT）向量差衡量，全曲共 n 个片段故时间为 O（n）。

**关键实验与核心代价：** 主评测以 Pop909 的 857 首 11,041 个乐句作训练验证并以 Wikifonia-Music-Text 的 80 首 189 个乐句作测试，按 10:1:1 划分并统一为 120 BPM 与 12 个调，公平比较时所有方法共用单一参考短语且定量仅评测主段落 A，对比 FF1 与最强可比基线 AccoMontage（AM）。在低音命中率 B 上 FF1 为 1.00，高于 AM 的 0.67，在和弦音占比 R0 上 FF1 为 0.99，高于 AM 的 0.93，在平均不协和度 D 上 FF1 为 0.39，低于 AM 的 0.40。在轮廓差 C 上 FF1 为 15.22，低于 AM 的 29.81，在闭合修正后轮廓差 C' 上 FF1 为 9.54，低于 AM 的 26.77，在比值 C'/C 上 FF1 为 63%，低于 AM 的 90%。40 位受试者成对和谐度选择中 FF 对 AM 以 70 票对 53 票即 56.9% 对 43.1% 更和谐，对 Whole Song Generation（WSG）以 84 票对 39 票即 68.3% 对 31.7% 更和谐，FF2 以 R0 降至 0.71 与 C 升至 39.31 为代价将 D 降至 0.32，FF1.5 取中间值 D 为 0.34，方法本身免训练但原文未披露实测延迟与吞吐。

**适用边界与深读导览：** 结论成立前提是 4/4 拍主段落、用户提供合适参考短语并人工选定八度，方法除闭合外保留参考节奏且可能沿用平行五八度，跨调性与 3/4 拍仅以定性示例展示而未经同等定量验证。在线试听页可对照闭合与段落对比现象理解谱例差异，公式推导与穷举细节可查下方方法概述，完整数值对比与听测分组可查下方实验结果两表。

## 🔗 开源与复现资源

- 论文所列链接：<https://tinyurl.com/flexflow-db> → <https://drive.google.com/drive/folders/1HriVw3CiSjV98JuiBZlsOL8vihAOg_n3?usp=drive_link> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 给定旋律时风格伴奏为何难以兼顾贴合与可控

#### 风格定位与既有路线的不足

风格特定伴奏生成的目标是为给定旋律配上目标风格的伴奏，风格决定乐曲整体性格，可以指向流派或作曲家，同一旋律配流行或爵士伴奏会唤起不同情绪。与只关注和声与节奏贴合的思路不同，风格是跨音符、乐句与段落的多层次属性，因而更难建模与控制。该问题在影视、游戏与音乐治疗等场景中具有实际需求，输入通常包含旋律线、和弦序列与用户期望，输出为完整伴奏，评测既看纵向和谐也看风格一致与曲式完整。

既有路线包括隐马尔可夫模型与深度网络，涵盖生成对抗网络、变换器、扩散模型与变分自编码器等，常用做法是在流行或爵士等特定风格大数据集上单独训练或微调，切换风格会增加总训练时间。若在混合风格数据上训练，则易产生稀释或前后不一致的结果。多数方法对乐句收尾的延长感与全曲多段结构缺乏显式处理，难以保证段内统一与段间对比，也难以用少量参考实现灵活的风格切换。

#### 音高进行与轮廓的一致性刻画

为形式化问题，旋律被表示为 MIDI 音高 \(p_i\) 的阶梯函数，时间索引为 \(i = 0\) 至 \(m-1\)，分辨率为 16 分音符，音高取值范围为 0 至 127，音头与休止作为节奏型单独表示。旋律按小节组织为片段 \(h_j\)，在 2/4 拍与 3/4 拍下每小节含一个片段，在 4/4 拍与 6/8 拍下每小节含两个片段。参考乐句 \(F\) 含 \(\eta\) 个片段，\(\eta\) 取 1、2、4、8 或 16，映射关系为 \(l = j \bmod \eta\)，对比段可使用不同参考乐句以引入风格对比。

风格被建模为参考伴奏的音高进行，细节属性包括音高方向 \(\mathrm{sign}(p_i - p_{i-1})\) 与音程差 \(|p_i - p_{i-1}|\)，目标片段应沿用相同方向并保持相近音程差，整体属性则以音高序列的离散余弦变换刻画，首个系数表征整体音高水平，后 3 个系数组成三维向量表征轮廓形状。该向量与整体音高水平无关，其差值用于度量同一段落内生成片段之间的一致性，差异越小说明风格保持越好，也为后文轮廓差异指标提供直接依据。

#### 和声贴合与闭合重复的结构标签

伴奏还需满足和弦约束与低不协和度，设计上鼓励多数伴奏音为和弦音，偶用经过音或延留音制造张力，过度使用则削弱和声连贯。任意两音 \(p\) 与 \(q\) 的不协和度 \(d(p,q)\) 取决于音程对 12 取余，同度为 0，半音为 1，其余介于两者之间，片段级不协和度为逐音求和。结尾片段以结构标签 \(\lambda_j\) 标记为 C 以提供闭合感，持续时值与旋律对应，取整数值时则表示与更早片段完全重复，为全曲结构对齐留下显式接口。

### FlexFlow 用两阶段选择与调整实现免训练生成

#### 参考选择与移调安置

与最近的 AccoMontage 与 Whole Song Generation 相比，FlexFlow 保留使用用户参考乐句的两阶段思路，替换基于变分自编码器或扩散模型的音高调整为直接离散优化，免除在大规模数据集上的训练，最少使用一个参考乐句即可生成，并显式处理低音命中、闭合与重复。信号工作在符号 MIDI 域，分辨率为 16 分音符，评测速度设为 120 拍每分钟，测试限定为 4/4 拍，每片段长为半小节，目标兼顾和声贴合与风格延续。

以一段 8 小节 4/4 拍旋律为例，全曲共 16 个片段，流程按序推进。先按旋律与参考的音域将伴奏置于低于旋律一个或两个八度处，具体由用户选定，再按旋律片段的段落标签选出对应参考乐句，并按 \(l = j \bmod \eta\) 取出对应参考片段。随后按调式与和弦低音计算移调量 \(\theta\) 并整体平移，使最低音贴合目标和弦的低音，再在小候选集内穷举调整单个音高，对标记为闭合或重复的片段复制起始位置与时值或直接复制更早片段，最终拼接为目标伴奏。

#### 离散调整与闭合重复

移调量取参考片段最低音 \(r\) 与目标和弦最低音 \(q\) 之差，并以 12 的整数倍抬升到目标八度，典型取 1 倍或 2 倍，目标音由参考音减去该移调量得到，从而保证低音命中。离散调整分两种取向，一是把非和弦音调到同方向上最近的和弦音，确保全部为和弦音，二是把不协和度大于 0.4 的伴奏音调到同方向上最近且不协和度不大于 0.4 的音高，偏好完全四度、五度与八度。折中做法先执行前者，再把不协和度大于 0.5 的和弦音调到不大于 0.5，保留少量非和弦音以兼顾两者。

该方法无需训练任何网络，不存在冻结与更新的划分，也无梯度流动，全部风格信息来自用户提供的参考乐句，优化目标为最小化伴奏与旋律之间的总不协和度，约束为保留参考的音高方向并贴近音程差。可调参数仅为不协和度阈值与八度偏移，复调情形以每个同时发声集合的最低音为代表音参与单声部流程，调整后其余音按原音程跟随，候选碰撞时跳过以避免重音。若参考中存在平行五度或八度，调整后可能原样保留，这属于保留音程的直接后果。

#### 复调扩展与线性复杂度

推理按片段索引顺序执行 \(n\) 次迭代，每次操作限定在有界集合内，三和弦对应 9 个候选音，七和弦对应 12 个候选音，穷举即可找到满足方向一致且距离最近的候选，无需退火或随机优化。由此时间复杂度为 \(O(n)\)，与片段数成线性关系，候选数与片段数无关可视为常数，延迟、吞吐与显存等部署开销原文未披露。复调通过把同一时刻的全部音高打包为多音高，以最低音为代表参与上述流程，调整后其余音保持音程跟随，从而把多声部问题归约为单声部问题。

### 面向和弦与不协和度的音高调整如何保留风格

音高调整提供两种互补选择。第一种针对非和弦音，将其移至同一方向上距离最近的和弦音，保证全部伴奏音均为和弦音。第二种针对与旋律不协和度大于 0.4 的伴奏音，将其移至不协和度不大于 0.4 的最近音高，偏好完全四度、五度与八度等协和音程。平衡版本先执行第一种得到全和弦音，再对不协和度大于 0.5 的和弦音放宽至不大于 0.5，保留少量非和弦音以兼顾纵向和谐与和弦支撑。

为理解参考乐句如何决定生成结果的织体与密度，可先观察同一旋律在 4 种不同风格参考下的生成谱例，重点对比各行伴奏音型与节奏疏密的系统性差异，注意民谣的稀疏、古典的分解、巴洛克的跑动与爵士的切分如何在相同和弦下保持各自特征。该对照直接体现音高方向保留与和弦适配的折中效果，为后文离散调整的讨论提供直观基础。

[![原论文 Figure 3：Accompaniments generated by FF across styles.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-1.png)

*论文图 1：同一旋律在四种风格参考下的生成伴奏对照，自上而下节奏密度与织体依次变化（原论文 Figure 3）。*

像素显示首行为旋律与和弦标记，第二行民谣参考为稀疏低音逐拍点缀，第三行莫扎特奏鸣曲为连续十六分音符分解音型，第四行巴赫前奏曲为更快速的琶音跑动，末两行为爵士参考的高音和弦加低音切分，四行在 8 小节内各自保持稳定音型。生成结果在移调后仍保留原参考的方向起伏，说明离散调整在满足和弦约束的同时延续了风格载体，而非将多种风格平均化。

风格保持还依赖轮廓一致性，对应片段的离散余弦变换向量差记为 \(\varphi\)，同一段落内所有对应片段的平均差记为轮廓差异 \(C\)，排除结尾闭合片段后记为 \(C'\)，两者比值反映闭合处理占比。跨片段延留音若延续至后一片段，可能与后片段和弦冲突，导致和弦音占比略低于理想值，原文建议未来加入跨边界约束以缓解该现象，这也解释了理论全和弦音与实测值之间的微小差距。

### 闭合延长、完全重复与复调扩展如何对齐曲式

闭合处理针对结构标签为 C 的片段，将目标片段最后一个音头的起始位置与时值复制自旋律对应片段，音高置于关联和弦的低音并保留原方向，节奏型仅在此处调整。原文强调音高调整比节奏调整更关键，听测也显示听众对不协和比对细微节奏变化更敏感，因此常规片段沿用参考节奏，仅闭合处引入延长音以形成类似标点的收束感，持续时值与旋律终止音保持一致。

重复处理针对标签为整数的片段，若 \(\lambda_j\) 等于更早索引，则直接令伴奏片段等于更早对应片段，保证完全重复的旋律获得完全相同的伴奏。对比段则为不同段落提供各自参考乐句，以实现段内统一与段间对比。复调扩展将同一时刻的多个音高打包为多音集合，以最低音为代表音参与单声部流程，调整后其余音按原音程跟随，若候选音会造成重音碰撞则跳过，但平行五八度可能随之保留。

为观察段内统一与段间对比的实际效果，可查看 Sentimental Me 第二个 A 段与 B 段在 3 种方法下的生成谱例，重点对比 16 至 17 小节交界处的低音走向差异，注意 FF1 是否实现终止式进行，AM 是否延续同音，以及公开版本 WSG 是否因单参考限制而缺乏切换。该组谱例将和声对比与织体切换结合呈现，便于理解显式低音命中的作用。

[![原论文 Figure 1：Accompaniment generated by various methods for Sentimental Me.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-2.png)

*论文图 2：Sentimental Me 第二个 A 段与 B 段在三种方法下的伴奏对比，突出段间对比处理（原论文 Figure 1）。*

像素上半部分为 13 至 16 小节的 A 段，3 种方法均维持相对稳定的伴奏音型，下半部分 17 至 20 小节转入 B 段后织体明显变化。FF1 在交界处低音由 A 进行至 D，形成完全终止感，和弦根音明确，而 AM 在该处将 A 音从 16 小节延续至 17 小节，弱化了和声对比。公开版本 WSG 因仅支持单个参考而无法实现段间切换，谱面延续原有律动，难以同时兼顾段内一致与段间对比。

### 主客观评测在何种公平前提下显示和谐性优势

评测使用 Pop909 与 Wikifonia-Music-Text 两个公开数据集，前者含 857 首歌曲与 11,041 个乐句的 4/4 拍流行钢琴伴奏，后者取 80 首流行歌曲与 189 个乐句作为测试。每首歌曲含多段落，每段含 2 至 16 个乐句，每乐句含 8 至 32 个片段，步长为 8 片段，速度统一为 120 拍每分钟并移调至 12 个调，片段长为半小节。为消除主观差异，定量评测仅针对 A 段，公平起见所有方法限定使用同一个公共参考乐句，该乐句取自独立 AccoMontage 为首个旋律乐句所选的参考。

#### 指标定义与定量趋势

指标方向记为低音命中率 B 与和弦音占比 R0 越高越好，平均不协和度 D、轮廓差异 C 与排除闭合后的 C' 越低越好，C' 与 C 比值越低表示闭合处理越显式。所有 FlexFlow 变体 B 值均达到 1.00，高于 AM 的 0.67 与 WSG 的 0.43。FF1 的 R0 约为 0.99 而非理论 1.00，源于跨片段延留音，FF1.5 为 0.85，FF2 为 0.71，WSG 以 0.60 为所有方法最低。D 值都不大于 0.46，其中 FF1 为 0.39，FF1.5 为 0.34，FF2 以 0.32 最低。C 值 FF1 约为 15.22 最低，AM 约为 29.81 次之，WSG 高达 262.68，C' 趋势一致，比值 FF1 为 63%，FF1.5 与 FF2 约为 78% 与 80%，AM 与 WSG 则为 90% 与 93%。

为呈现人工听感投票的全貌，下表完整列出原文 Table 2 的所有行列，覆盖人类创作与 FlexFlow 分别对阵两种可比网络的票数与占比。阅读时请先区分 H 系列验证听众可靠性的行与 F 系列衡量方法优势的行，再对比 AM 与 WSG 两列的差距，为后文和谐性结论提供投票依据。该表为本次唯一绑定的定量结果表，需结合上段声学指标共同理解。

| Cases | AM | WSG |
| --- | --- | --- |
| H+ | 61 (49.2%) | 87 (70.7%) |
| H− | 63 (50.8%) | 36 (29.3%) |
| F+ | 70 (56.9%) | 84 (68.3%) |
| F− | 53 (43.1%) | 39 (31.7%) |
| H+ and F+ | 38 (31.2%) | 67 (55.4%) |
| H+ and F− | 23 (18.9%) | 20 (16.5%) |
| H−and F+ | 31 (25.4%) | 16 (13.2%) |
| H−and F− | 30 (24.6%) | 18 (14.9%) |
| Total votes | 122 (100%) | 121 (100%) |

表中与 AM 对比共 122 票，与 WSG 对比共 121 票，人类创作对阵 WSG 时获 87 票占比 70.7%，对阵 AM 时仅获 61 票占比 49.2%，说明听众具备分辨力且 AM 已接近人类水平。在此可靠前提下，FlexFlow 对阵 AM 获 70 票占比 56.9%，对阵 WSG 获 84 票占比 68.3%，同时优于人类与网络的联合情形分别为 31.2% 与 55.4%。该听测为直接和谐性二选一，未使用平均意见分等神经代理指标，也未报告置信区间，FF 对 AM 优势较窄且未评测多参考与非 4/4 拍条件。

#### 谱例中的情绪与闭合证据

为核对仅更换参考与和弦即可切换情绪的灵活性，可查看同一 3/4 拍旋律的开心与悲伤两个版本的生成谱例，对比密集分解与稀疏长音的织体反差，注意拍号已超出常规 4/4 拍，和弦标记与音型密度如何共同塑造听感倾向。该组谱例补充了定量表未覆盖的拍号泛化能力，需结合像素中的音符密度与和弦符号共同判断。

[![原论文 Figure 4：Happy and sad sounding accompaniments by FF.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-3.png)

*论文图 3：同一 3/4 拍旋律的开心与悲伤两个伴奏版本，展示和弦与参考变化带来的情绪差异（原论文 Figure 4）。*

像素显示首行为 4 小节旋律与和弦，第二行为开心版在 G、G、Am/C 与 D7 下的连续上行分解，音符密集且保持方向起伏，第三行为悲伤版在 Em、G/D、Am/C 与 Bm 下的每小节低音加长和弦，时值显著拉长。拍号为 3/4 拍而非常见 4/4 拍，表明方法不限于固定拍号，情绪差异主要来自和弦色彩与参考音型而非旋律本身，也说明单个参考切换即可实现可感知的风格变化。

为核对结尾闭合的实际处理，可查看 Sentimental Me 末四小节 3 种方法的生成谱例，重点观察 31 至 32 小节延长音的时值与音高归属，注意 FF1 的延长是否与旋律等长，AM 是否延续原节奏，以及 WSG 的附加短音是否引入紧张感。该组谱例对应比值指标中最具区分度的闭合行为，需对照延长线的跨小节连接方式细看。

[![原论文 Figure 2：Closing accompaniment generated by various methods for Sentimental Me.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1ac90f9ba5ca/figure-4.png)

*论文图 4：Sentimental Me 末四小节三种方法的结尾处理对比，突出延长音闭合效果（原论文 Figure 2）。*

像素显示旋律在 31 小节进入长音并延续至 32 小节，FF1 在对应位置生成 F 大三和弦延长音，时值与旋律一致，低音明确，AM 则延续常规节奏型而显开放。WSG 虽有延长但在 31 小节末尾加入短十六分音符和弦，并在末个多音集合中出现与 F 大三和弦不完全吻合的音高组合，削弱了收束感与和声连贯。该对比与 C' 与 C 比值趋势相互印证，说明显式复制终止时值是闭合感知的关键来源。

### 假设边界、复现前提与工程选型建议

#### 适用边界与未建模维度

该方法的风格完全由用户参考乐句的音高进行定义，依赖准确的旋律、和弦与结构标注，若和弦标记错误或参考选择不当，生成结果将随之偏离。同一段落内节奏沿用同一参考乐句，未实现随旋律起伏的密度自适应，复调扩展中平行五八度与八度可能被原样保留，这些都是原文明确指出的现阶段边界。

具体而言，闭合通过延长末片段的持续音实现，其时值与旋律对应并取和弦低音高度，同时保留原有音高走向，重复通过结构标签指向更早片段实现直接复制，两者都要求结构标注准确。跨片段延留的保持音可能不属于后一片段的和弦，因而第一种调音选项的和弦音比例略低于 1，原文提出可增加跨界约束作为改进，节奏密度与声部厚度等显式控制也留待后续扩展。

3 种调音选项分工明确，第一种将非和弦音就近移至和弦音，第二种将不协和度大于 0.4 的伴奏音移至不大于 0.4 的最近音高，折中方案先取和弦音再将不协和度大于 0.5 的少数音放宽到不大于 0.5，从而保留少量非和弦音。移调时按和弦最低音与参考片段最低音之差计算，并按一至两个八度下置，所有候选均限定在上下 12 半音内穷举，三和弦对应 9 个候选，七和弦对应 12 个候选，因而单片段计算量极小。

#### 可复现条件与资源说明

执行过程分为两段，先按旋律段落类型挑选参考乐句，再按调性与和弦低音移调到目标八度，随后在小候选集内穷举搜索，保持音高走向不变并贴近和弦音或低不协和音。伴奏八度由用户定为低于旋律一至两个八度，结构标签为闭合时复制旋律时值并取和弦低音，为重复时直接复制更早片段。为保证公平，定量比较时所有方法共用同一参考乐句，该乐句由独立的对比方法为首个旋律乐句挑选得出，用以模拟人工选择，整个流程对片段数呈线性时间，无需在大规模数据上训练。

公开数据集方面，Pop909 含 857 首歌曲与 11,041 个乐句，WKF 选用 80 首流行歌曲与 189 个乐句，Pop909 切分为训练集与验证集，WKF 作测试集，三者数量比例为 10 比 1 比 1，硬件型号等细节原文未披露。歌曲组织为多段落，每段含 2 至 16 个乐句，每乐句含 8 至 32 个片段且为 8 的倍数，评测统一设为 120 拍每分钟并移调到 12 个调，每片段长为半小节，仅 4/4 拍参与定量比较，定量仅评估主段以排除主观对比偏好，原文还给出演示音频短链供试听。

#### 工程选型与核对建议

工程选型上，若应用需快速适配多种风格且仅能提供一个参考乐句，并要求严格命中和弦低音与明确收尾，可优先考虑此类免训练离散优化路线，其单个片段候选集很小且复杂度线性。若需自动挑选参考、生成多变节奏密度或控制声部厚度与风格强度，则需在当前框架外另行扩展，若需段间对比，需为不同段落分别提供参考乐句。建议结合演示音频对照 A 段到 B 段的低音变化与末小节延长效果，核对与谱例一致的闭合感知后再决定是否引入。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号 MIDI 域，分辨率为十六分音符，每片段长为半小节，速度为 120 拍每分钟，测试限定为 4/4 拍，采样率、前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：Pop909 数据集含 857 首歌曲与 11,041 个乐句，Wikifonia-Music-Text 取 80 首流行歌曲与 189 个乐句为测试，训练、验证与测试比例为 10 比 1 比 1，歌曲移调至 12 个调，定量仅评 A 段
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练步数耗时，FlexFlow 无需训练，推理硬件原文未披露
- **核心超参数与配置**：不协和度阈值 0.4 与平衡阈值 0.5，八度偏移参数为 1 或 2，三和弦 9 个候选音，七和弦 12 个候选音，优化器与学习率不适用
- **推理速度与部署开销**：时间复杂度为 O(n)，n 为片段数，延迟、吞吐、显存与参数量原文未披露
- **开源产物与协议状态**：原文未说明代码、权重与数据公开情况，仅在正文提及演示音频短链，第三方链接可达不代表作者已开源，复现需自行实现算法
- **附录与补充材料要点**：原文无附录，参考文献后结束，未提供补充证明与许可说明，失效案例在正文定性部分提及

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023186`
- 会议来源：[官方记录](https://zenodo.org/records/24023186) · [官方 PDF](https://zenodo.org/api/records/24023186/files/Paper_126.pdf/content)
- DOI：`10.5281/zenodo.24023186`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FF1在B为1.00、R0为0.99、C为15.22等五项指标上优于AM与WSG，和声贴合与轮廓保持优势明确。

- 核心优势：免训练逐音高离散优化保持参考音高方向与音高差，并给出O(n)复杂度与DCT轮廓度量，推导完整可核对。

- 核心优势：保留FF1/FF1.5/FF2三版对照揭示降不协和度以和弦偏离与轮廓变化为代价，权衡关系清晰可验证。

- 主要短板：主观听测表分项合计与总票数存在1到2票字面算术出入且总量远少于40人乘20对设计票数，原文未解释。

- 主要短板：定量仅评测4/4拍主段落A单参考条件，未报告显著性检验与置信区间，3/4拍与多参考优势仅定性展示。

- 主要短板：仅有O(n)复杂度分析而无实测延迟吞吐与硬件规格，且需人工选定八度与参考短语，无端到端部署验证。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
