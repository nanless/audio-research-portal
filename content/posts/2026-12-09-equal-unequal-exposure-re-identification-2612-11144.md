---
title: "Equal ε, Unequal Exposure: Re-identification Disparities in LDP for Music"
date: 2026-12-09
draft: false
tags: [音频隐私攻击与防御, 形式化分析, 音乐, 统计分析]
categories: [论文速递]
description: "本文比较仅替换集合不同的两种逐音符本地差分隐私旋律扰动机制，发现固定 C 大调集合的结构感知机制在近全音阶语料上经长度归一化检索最多多出约 3.4 倍正确重识别，而在高度半音化爵士语料上方向反转且结论随攻击者知识与长度处理变化，说明相等预算不保证相等暴露且须独立审计语料与字母表关系。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11144"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "相同隐私预算下旋律重识别风险为何不同"
paper_digest_original_title: "Equal ε, Unequal Exposure: Re-identification Disparities in LDP for Music"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11144v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11144v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11144v1.pdf"
paper_digest_primary_task: "音频隐私攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.privacy-attack-defense","label":"音频隐私攻击与防御"},{"facet":"method","id":"method.formal-analysis","label":"形式化分析"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"}]
paper_digest_primary_method: "形式化分析"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文比较仅替换集合不同的两种逐音符本地差分隐私旋律扰动机制，发现固定 C 大调集合的结构感知机制在近全音阶语料上经长度归一化检索最多多出约 3.4 倍正确重识别，而在高度半音化爵士语料上方向反转且结论随攻击者知识与长度处理变化，说明相等预算不保证相等暴露且须独立审计语料与字母表关系。"
paper_digest_reader_sections: [{"heading":"相同隐私预算下旋律重识别风险为何仍不一致","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两种扰动机制与闭集检索攻击的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"替换集合差异如何形成半音比例指纹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音程距离与三档攻击者建模","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"近全音阶语料中结构感知机制显著更易被重识别","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长度归一化与调性偏斜的归因检验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science","University of Oxford"],"name":"Najla Sadek"},{"affiliations":["Department of Mathematics and Systems Analysis","Aalto University"],"name":"Razane Tajeddine"}]
paper_digest_abstract_sha256: "2b69bfb076c2f3fc4090719f3e4352d7ebff9cb23f529042ee8d54dffe0b81f9"
paper_digest_sidecars: {"citation.bib":{"sha256":"2f21452ffafa1947054c7928d17c320b466879c429ec63e01de090d62a48a379","url":"/audio-research-portal/client/papers/2026-12-09/2612-11144/citation.bib"},"citation.json":{"sha256":"15b54fe0955c1d494dc321121172ed71fa9525ba61eea9e769adc3e33f0612c2","url":"/audio-research-portal/client/papers/2026-12-09/2612-11144/citation.json"},"citation.ris":{"sha256":"2b7c09658b8c8fc946587dd7e1f5757712ff65a630d398e67ad9fa7c9a96b784","url":"/audio-research-portal/client/papers/2026-12-09/2612-11144/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"09d28dfcf5db45e4eaa4ae7c1514f8fb3b674467809ba9cb4bcb5e013dbba381","url":"/audio-research-portal/client/papers/2026-12-09/2612-11144/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "24cf0575202f2ad9230d3329587b539d7f4dc2f3f022cfb8d11fd8015bd8dd07"
paper_digest_api_reader_plan_sha256: "785b4571d2ddb235c91fd357bb194b96bbf354343d8b53279382a1cd0628d996"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "173108734ee2d177d9e286c82fa6ef6780015c79809cc5f41c37064a21f9cd65"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "25df50a66b5fbe9250b04663b5e94e25856a09f5e9b00ae7f76c72f05299009c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5a2335c3be945ccb9412d19e616ef76895f9ca36065d37075482ae01e7eef6d7"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "32d1c1827b506d36ad9730507eb3a1b0f2c22dd39e996f336b38d318b46ef04b"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 相同隐私预算下旋律重识别风险为何不同

> 英文题目：*[Equal ε, Unequal Exposure: Re-identification Disparities in LDP for Music](https://arxiv.org/abs/2612.11144v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense)
- **研究方法**：[形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.7/10 | 技术严谨 8.3/10 | 实验充分 6.6/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Najla Sadek：Department of Computer Science；University of Oxford
- Razane Tajeddine：Department of Mathematics and Systems Analysis；Aalto University

## 📌 核心摘要

**问题与瓶颈：** 局部差分隐私（local differential privacy，LDP）要求用户在本地扰动后再共享数据，纯 LDP（δ = 0）下相同隐私预算 ε 满足相同的最坏不可区分界。本文对象是单音 MIDI 旋律的音级序列，输出为扰动后的可发布旋律，攻击者在持有完整原始曲库时可用旋律相似度做 1 最近邻重识别。根本失效在于替换字母表 𝒜 的选择留下结构痕迹：为保和谐而固定为 C 大调 7 音级时输出半音比例恒为零，与随机字母表输出分布可区分，而 ε 本身不约束这种跨机制的实证风险，现有结构感知 LDP 只谈同 ε 下效用提升，未追问保真是否抬高重识别。

**核心思路与方法架构：** 核心洞察是相同 ε 下可识别性差异来自替换集是否固定，而非扰动强度本身。第一步做逐音符随机响应：只改音级（pitch class，MIDI 对 12 取模），八度与长度原样释放且落在 ε 保证之外，M-Scale 恒用 𝒮 = {C, D, E, F, G, A, B}，M-Random 则每条旋律独立均匀抽取 7 个音级并在扰动内固定，保留概率仅由字母表大小决定为 p = e^ε / (e^ε + 6)，n 个音符按基本组合为 nε。第二步量化结构指纹：定义半音比例 χ（m）为 C 大调外音符占比，则 M-Scale 输出恒有 χ（m′） = 0，M-Random 在 ε = ln 7 时期望为 535/1716 + (36/143) f，其中 f 为输入半音比例，一般 ε 下由 p 重算闭式期望。第三步构造检索攻击面：用移调不变的音程汉明距离 d_IH 加半音项构成 d（a, b） = d_IH（a, b） / (n - 1) + α |χ（a） - χ（b）|，其中 n 为较短长度，α ≈ 1.66 由方差匹配使两项边际方差相等。第四步分三级评估：机制无感知者对两机制用同一距离，启发式机制感知者对 M-Random 用 ln 7 公式作固定修正，机制与预算全知的自适应者逐 ε 重算期望，全程无训练与参数更新，属离线扰动加闭集检索，另以逐音符似然排序作对照。

**关键实验与核心代价：** 评测设置为闭集 1 最近邻检索，每种 (ε, 机制) 组合做 30 次独立试验，以原文指标 Acc@1 比较 M-Scale 与最强可比基线 M-Random。在 Europa 200（Essen 欧洲民歌，平均 χ 为 12.4%）上，启发式攻击者在 ε = ln 4 取得 572 对 195 次正确检索，共 6,000 次查询，M-Scale 高于 M-Random 约 2.93 倍，且在 ε = ln 3 仍有 2.61 倍，说明重扰动下指纹仍在。Meertens 500（平均 χ 为 8.8%）在 ε = ln 7 取得 3,314 对 981 次正确检索，共 15,000 次查询，约 3.38 倍，SymbTr 200（平均 χ 为 21.5%）在 ε = ln 3 为 252 对 120 次，共 6,000 次查询，约 2.10 倍，而在 ε = ln 16 回落至 0.93 倍。Weimar Jazz 200（平均 χ 为 37.9%）方向完全反转，启发式比值从 ε = ln 3 的 0.76 倍降至 ε = ln 16 的 0.36 倍，背后是原文指标 Acc@1 下 M-Scale 仅从 2.1% 升至 11.8%，而 M-Random 从 2.8% 升至 32.6%。主导代价是长度归一化：未除以 n - 1 的旧距离因偏爱短候选曾把比值虚增至 47.67 倍（143 对 3），归一化后每机制正确检索均超 100 次且 95% Katz 区间排除 1，启发式与自适应峰值位置相同且最大仅差 0.16。

**适用边界与深读导览：** 结论成立前提是闭集检索、单音、至多 30 音、八度与长度明文释放且两机制相同故只影响绝对风险而不影响比较，开放集、复调、长序列或做八度规范化后相对优势可能变化，且无人工听测，均为符号相似度而非 MOS 类主观分。值得深读的是固定字母表何时从保留差异变为抹平差异，以及检索式距离与似然排序为何在同一爵士库给出相反方向，这直接决定隐私审计不能只看 ε。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/najlasadek/ldp-melody-reidentification> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 数据相关资源：<https://github.com/najlasadek/ldp-melody-reidentification> — 链接可访问（HTTP 200）

- 复现相关资源：<https://github.com/najlasadek/ldp-melody-reidentification> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 相同隐私预算下旋律重识别风险为何仍不一致

局部差分隐私为每位用户在共享前扰动自身数据提供形式化保证，隐私预算 \(ε\) 越小意味着最坏情形不可区分性越强。在纯本地差分隐私下，具有相同 \(ε\) 的机制满足相同的理论上界，但这一上界并不直接等同于实践中的重识别难度。本文研究把旋律作为敏感条目，攻击者已持有完整曲库候选集，目标是将一条扰动后的记录重新关联到具体曲目，从而暴露听歌或练习历史。

旋律被表示为 MIDI 音高序列 \(m\) ，其音级为 \(m_i \bmod 12\) ，八度部分保持不变并与序列长度一同以明文释放，不在 \(ε\) 保证之内。两种机制均对每个音符独立执行随机响应，替换字母表大小固定为 \(k = 7\) ，保留概率为 \(p = e^{ε} / (e^{ε} + 6)\) 。由基本组合可知，一条包含 \(n\) 个音符的旋律满足 \(n ε\) 保证，文中测试的 \(ε\) 均为逐音符预算。

面向标量与类别数据的本地差分隐私已被推广到轨迹与符号序列等时序对象，既有工作多以重构误差或聚合模型保真度衡量效用。结构感知扰动通过将替换限制在合法形状或高频模式内提升可用性，却未追问保真度提升是否同时抬高实例级重识别风险。音乐信息检索领域积累的音程编辑距离与轮廓匹配等相似度量，恰好为这类攻击提供了现成工具。

本文设计仅替换集合不同的两种机制，结构感知的 M-Scale 固定使用 C 大调七音集 \(S\) ，结构无关的 M-Random 则为每条旋律独立均匀抽取 7 个音级。两者保留概率仅取决于 \(k\) ，因而满足相同的逐音符 \(ε\) 保证。核心问题是，在 \(ε\) 相等的前提下，语料半音比例与替换集合的结构关系以及攻击者对机制的了解程度，是否会系统性改变最近邻检索的成功率。

### 两种扰动机制与闭集检索攻击的完整流程

与最近的符号序列随机响应基线相比，本文保留逐音符保留或替换的整体框架，改动集中于替换字母表 \(A\) 的选择。M-Scale 在全部旋律上固定 \(A = S\) ，其中 \(S = \{0, 2, 4, 5, 7, 9, 11\}\) 对应 C 大调七个音级。M-Random 则为每条旋律从 12 个音级中均匀抽取 7 个作为 \(A\) ，扰动期间保持不变。两种机制对落在 \(A\) 内的音符以概率 \(p\) 保留，否则在剩余 6 个元素中均匀替换，对落在 \(A\) 外的音符一律在 \(A\) 内均匀替换且永不保留。

以一条包含 20 个音符的 Europa 民歌为例，流程按序推进。第一步将每个 MIDI 音高拆为音级与八度，第二步确定本条旋律的 \(A\) ，第三步对每个音符依 \(p\) 独立决定保留或替换，第四步用原八度与新音级重组为扰动旋律 \(m'\) 并释放长度，第五步攻击者在闭集曲库中计算扰动查询与每个候选 \(c\) 的距离并取第一近邻作为预测。整个过程不涉及模型训练，全部为冻结规则与随机抽样，推理侧按旋律逐音符执行且无需前瞻缓存。

指纹强度依赖语料半音比例，为检验这一依赖，实验覆盖从近全音阶到高度半音化的四套单声部真实曲库，包含欧洲民歌与荷兰民歌以及土耳其玛卡姆与爵士即兴，规模与调式差异显著。所有旋律均为自然调性的真实记录，仅一组合成均衡集用于对照调性偏斜，下表汇总每套语料的样本量与半音均值划分，是理解后续比值趋势的基础。

| Corpus | N | χmean | ND | Chr |
| --- | --- | --- | --- | --- |
| Europa (Essen) | 200 | 12.4% | 73 | 127 |
| Meertens | 500 | 8.8% | 273 | 227 |
| SymbTr (Turkish) | 200 | 21.5% | 34 | 166 |
| Weimar Jazz | 200 | 37.9% | 8 | 192 |

Europa 200 与 Meertens 500 以近全音阶旋律为主，平均半音比例分别为 12.4% 与 8.8% ，SymbTr 200 与 Weimar Jazz 200 则分别达到 21.5% 与 37.9% 。Europa 与 Meertens 按 10 至 30 个音符筛选，SymbTr 与 Weimar Jazz 取前 30 个音符截断，长度处理方式不同使跨库比较部分受到旋律长度混杂。近全音阶子集在 Jazz 中仅 8 条，这一极小样本决定了后续子集比值的不确定性较高。

### 替换集合差异如何形成半音比例指纹

关键在于落在 \(A\) 外的音符永不保留。对于 M-Scale ，任何输出音符必定属于 \(S\) ，故输出半音比例恒为 \(χ(m') = 0\) ，与输入半音比例 \(f = χ(m)\) 无关。对于 M-Random ，随机 \(A\) 几乎必然包含半音音级，在 792 种可能中仅一种全由全音音级构成，因此输出期望半音比例严格大于 0 ，并随输入半音比例单调上升。两种输出分布的可区分性即结构指纹，与 \(ε\) 取值无关而仅源于字母表选择。

为验证上述期望公式的正确性，原文在 \(ε = \ln 7\) 即 \(p = 7 / 13\) 处对 13 个输入半音比例各做 8,000 次蒙特卡洛仿真，并将理论直线与仿真散点画在同一坐标系，下图展示了这一对比关系，可据此判断推导是否成立。

[![原论文 Figure 1：Key-signature fingerprint: \\mathbbE\[\\chi(m^\\prime)\] vs.](https://arxiv.org/html/2612.11144v1/fig3_chromatic_fingerprint.svg)](https://arxiv.org/html/2612.11144v1/fig3_chromatic_fingerprint.svg)

*论文图 1：半音比例指纹理论与仿真对比，横轴为输入半音比例，纵轴为输出期望（原论文 Figure 1）。*

横轴为输入半音比例 \(f\) ，纵轴为输出半音比例期望，红色上升直线为 M-Random 理论值，红色圆点为仿真均值，两者最大偏差在 0.0031 以内，蓝色水平线为 M-Scale 的零线。仿真与理论的重合说明条件概率推导无误，也意味着攻击者可以利用候选半音比例与该期望的距离缩小候选范围。下式给出 M-Random 在该预算下的闭式期望，是启发式攻击的固定先验来源。

\[\begin{aligned} \displaystyle\mathbb{E}[\chi(m^{\prime}_{\textsc{M-Random}})] \displaystyle=P_{dc}+(P_{cc}-P_{dc})\,f \\ \displaystyle=\frac{535}{1716}+\frac{36}{143}\,f\approx 0.3118+0.2517\,f, \end{aligned}\]

该式将期望写成截距与斜率的线性函数，截距约 0.3118 对应全音阶输入经随机替换后仍产生约三成半音输出，斜率约 0.2517 刻画输入半音比例的额外贡献。当 \(f = 0\) 时期望退化为截距，当 \(f = 1\) 时期望约为 0.5635 ，始终远离 0 。攻击者据此构造期望半音比例预测，并将其与实测输出半音比例的差值计入距离，从而把零指纹与非零指纹转化为排序优势。

### 音程距离与三档攻击者建模

音级与 C 大调成员关系的定义是理解指纹的前提，12 个音级中 7 个属于白键全音集合，5 个属于黑键半音集合，键盘颜色与音名对应关系固定。下表列出完整对应，可据此核对半音比例的计数口径，明确何种音符被计为半音。

| PC | Note | C-major | Keyboard |
| --- | --- | --- | --- |
| 0 | C | ✓ | white |
| 1 | C# |  | black |
| 2 | D | ✓ | white |
| 3 | D# |  | black |
| 4 | E | ✓ | white |
| 5 | F | ✓ | white |
| 6 | F# |  | black |
| 7 | G | ✓ | white |
| 8 | G# |  | black |
| 9 | A | ✓ | white |
| 10 | A# |  | black |
| 11 | B | ✓ | white |

上表明确了 \(χ(m)\) 的计数口径，即旋律中落在 \(S\) 之外的音符占比。检索距离先计算连续音程序列的汉明失配数以获得移调不变性，再加入半音比例差异项并按 \(n - 1\) 归一化，避免短候选因失配总数天然偏小而被偏爱。下式为归一化后的通用距离，其中权重 \(α\) 约为 1.66 ，经方差匹配使两项边际方差相等。

\[d(a,b)=\frac{d_{\mathrm{IH}}(a,b)}{n-1}+\alpha\,|\chi(a)-\chi(b)|,\]

通用距离对两种机制使用相同的半音惩罚，称为机制无感攻击。机制感知启发式攻击则为 M-Scale 定制更强的先验，由于其输出半音比例恒为 0 ，距离中的半音项退化为对候选自身半音比例的惩罚，下式即该特化形式，直接缩小高半音候选的排名。

\[d_{\textsc{M-Scale}}(m^{\prime},c)=\frac{d_{\mathrm{IH}}(m^{\prime},c)}{n-1}+\alpha\,\chi(c).\]

对 M-Random ，启发式攻击将候选半音比例映射为期望输出半音比例，该映射固定在 \(ε = \ln 7\) 处推导并沿用于全部预算。自适应攻击进一步知道确切 \(ε\) 并在每个预算下按含 \(p\) 的通式重算期望，而无感攻击始终不知机制与预算。三档攻击者的区分使比值能够分离机制结构与攻击者知识的各自贡献，M-Scale 分子在三档下相同，变化完全来自 M-Random 分母。

### 近全音阶语料中结构感知机制显著更易被重识别

#### 评测协议与公平性前提

评测采用闭集一近邻检索，攻击者持有全部原始旋律，\(Acc@1\) 为查询中正确原始排第一的比例，比值定义为相同攻击者与 \(ε\) 下 M-Scale 与 M-Random 的 \(Acc@1\) 之商。每个 \(ε\) 与机制组合独立重复 30 次，\(ε\) 取 \(\ln 3\) 至 \(\ln 16\) ，长度归一化距离用于全部主结果。八度与长度对两种机制相同，只影响绝对风险而不影响机制比较，但 30 次试验复用同一批旋律使区间偏乐观。

#### 比值峰值与攻击者层级差异

下图按四套语料分面板展示比值随 \(ε\) 的变化，纵轴为 M-Scale 与 M-Random 的 \(Acc@1\) 之比，横轴为隐私预算，紫色为感知启发式，青色为感知自适应，粉色为近全音阶子集，橙色为无感攻击，虚线标示比值为 1 的等风险线，可直观比较峰值位置与高低。

[![原论文 Figure 2：M-Scale/M-Random re-identification ratio vs.](https://arxiv.org/html/2612.11144v1/fig_four_corpora_ratio.svg)](https://arxiv.org/html/2612.11144v1/fig_four_corpora_ratio.svg)

*论文图 2：四套语料上重识别比值随隐私预算的变化，四面板分别对应不同半音均值（原论文 Figure 2）。*

在 Europa 200 上感知启发式比值在 \(ε = \ln 4\) 处达到 2.93 倍，对应 6,000 次查询中 572 次对 195 次正确，Meertens 500 在 \(ε = \ln 7\) 处达到 3.38 倍，对应 15,000 次查询中 3,314 次对 981 次，SymbTr 200 在 \(ε = \ln 3\) 处达到 2.10 倍。无感攻击在各库均高估差距，在 Europa 另报告在 \(\ln 6\) 处达 4.78 倍。下表给出 Europa 200 在六档预算下的完整准确率与 95% 区间，是核验上述比值的直接依据。

| Attacker | ε | M-Scale Acc@1 (%) | M-Scale Acc@1 (%) | M-Random Acc@1 (%) | M-Random Acc@1 (%) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| Agnostic | ln3 | 4.75 | [4.24, 5.32] | 1.62 | [1.33, 1.97] | 2.94× |
| Agnostic | ln5 | 14.62 | [13.75, 15.53] | 3.28 | [2.86, 3.76] | 4.45× |
| Agnostic | ln7 | 23.55 | [22.49, 24.64] | 5.33 | [4.79, 5.93] | 4.42× |
| Agnostic | ln8 | 27.90 | [26.78, 29.05] | 6.73 | [6.13, 7.40] | 4.14× |
| Agnostic | ln12 | 40.27 | [39.03, 41.51] | 11.63 | [10.85, 12.47] | 3.46× |
| Agnostic | ln16 | 47.03 | [45.77, 48.30] | 15.83 | [14.93, 16.78] | 2.97× |
| Aware heuristic | ln3 | 4.75 | [4.24, 5.32] | 1.82 | [1.51, 2.19] | 2.61× |
| Aware heuristic | ln5 | 14.62 | [13.75, 15.53] | 5.20 | [4.67, 5.79] | 2.81× |
| Aware heuristic | ln7 | 23.55 | [22.49, 24.64] | 9.57 | [8.85, 10.34] | 2.46× |
| Aware heuristic | ln8 | 27.90 | [26.78, 29.05] | 12.60 | [11.78, 13.46] | 2.21× |
| Aware heuristic | ln12 | 40.27 | [39.03, 41.51] | 22.43 | [21.40, 23.51] | 1.79× |
| Aware heuristic | ln16 | 47.03 | [45.77, 48.30] | 29.73 | [28.59, 30.90] | 1.58× |
| Aware adaptive | ln3 | 4.75 | [4.24, 5.32] | 1.88 | [1.57, 2.26] | 2.52× |
| Aware adaptive | ln5 | 14.62 | [13.75, 15.53] | 5.35 | [4.81, 5.95] | 2.73× |
| Aware adaptive | ln7 | 23.55 | [22.49, 24.64] | 9.57 | [8.85, 10.34] | 2.46× |
| Aware adaptive | ln8 | 27.90 | [26.78, 29.05] | 12.52 | [11.70, 13.38] | 2.23× |
| Aware adaptive | ln12 | 40.27 | [39.03, 41.51] | 21.67 | [20.64, 22.73] | 1.86× |
| Aware adaptive | ln16 | 47.03 | [45.77, 48.30] | 27.43 | [26.32, 28.58] | 1.71× |

该表三档攻击者共用同一列 M-Scale 准确率，由 \(\ln 3\) 处 4.75% 攀升至 \(\ln 16\) 处 47.03% ，比值起伏完全来自 M-Random 分母差异。无感攻击对随机字母表建模最弱，分母最低而比值最高。感知启发式与自适应在 \(\ln 7\) 处重合，低预算下自适应分母略高，高预算下分母略低而比值回升，说明噪声减弱后随机替换保留的旋律个性逐渐恢复，追赶速度超过固定音阶，差距随之收窄。

#### 绝对准确率曲线与反转迹象

表中 M-Scale 的 \(Acc@1\) 在三档攻击者下完全相同，原因在于其输出半音比例恒为 0 使排序与攻击者知识无关，比值变化完全来自 M-Random 分母的建模差异。随 \(ε\) 增大，两类准确率均上升但 M-Random 追赶更快，比值呈先升后降的非单调形态。在所展示的六档中，无感比值最高为 4.45 倍，启发式最高为 2.81 倍。下图展示四套语料的准确率绝对曲线，灰色为 M-Scale ，其余三色为 M-Random 在不同攻击者下的分母。

[![原论文 Figure 3：Acc@1 (%) vs. \\varepsilon for all four corpora (length-normalised distance).](https://arxiv.org/html/2612.11144v1/fig_four_corpora_acc.svg)](https://arxiv.org/html/2612.11144v1/fig_four_corpora_acc.svg)

*论文图 3：四套语料上重识别准确率随隐私预算的变化，灰色为固定大调机制（原论文 Figure 3）。*

Europa 面板中灰色曲线始终高于其余 3 条，差距在中间预算最大，Jazz 面板则完全反转，灰色曲线仅从 2.1% 升至 11.8% ，而紫色曲线从 2.8% 升至 32.6% 。近全音阶子集比值在各库均高于全库比值，Europa 在 \(ε = \ln 5\) 处达 3.60 倍，说明风险集中于全音输入。SymbTr 在高预算回落至 0.93 倍，Jazz 全库始终低于 1 ，峰值比值的 Katz 区间均不含 1 ，但因试验复用旋律而偏乐观。

### 长度归一化与调性偏斜的归因检验

原文初稿使用未归一化距离，因音程失配数在较短旋律上天然偏小，检索退化为偏爱少数短候选，M-Random 查询集中于个别候选，分母极小导致比值虚高。长度归一化将两项同时除以 \(n - 1\) ，保持相对权重不变，使预测分散到几乎整个曲库。下表对比归一化前后在代表性预算下的比值与预测集中度，可判断此前极端比值的来源。

| Corpus | ε | Ratio (U) | Ratio (N) | Distinct (U → N) | Top share (U → N) |
| --- | --- | --- | --- | --- | --- |
| Europa | ln8 | 14.38× (115 vs. 8) | 2.21× (1,674 vs. 756) | 68 → 199 of 200 | 87.9% → 6.7% |
| Meertens | ln16 | 21.29× (1,341 vs. 63) | 2.45× (7,725 vs. 3,150) | 169 → 493 of 500 | 45.4% → 4.3% |
| SymbTr | ln5 | 47.67× (143 vs. 3) | 1.76× (639 vs. 364) | 63 → 198 of 200 | 73.7% → 3.4% |
| Jazz | ln16 | 0.36× (707 vs. 1,954) | 0.36× (707 vs. 1,954) | 200 → 200 of 200 | 5.3% → 5.3% |

Europa 在 \(ε = \ln 8\) 处比值从 14.38 倍降至 2.21 倍，对应正确数从 115 对 8 变为 1,674 对 756 ，M-Random 预测覆盖从 68 扩至 200 中的 199 ，首位候选占比从 87.9% 降至 6.7% 。Meertens 与 SymbTr 呈现同量级收缩，SymbTr 曾达 47.67 倍的极端比值仅基于 3 次正确。Jazz 因每条旋律恰为 30 个音符而不受归一化影响，前后均为 0.36 倍。归一化后每个比值仍基于每种机制上百次正确，结论更为稳健。

为分离调性偏斜与机制结构的贡献，合成的调性均衡集将 200 条全音旋律均匀分布到 12 个调上，感知启发式比值在 \(ε = \ln 7\) 处从 Europa 的 2.46 倍降至 1.36 倍，说明大部分差距来自语料自然调性偏斜。自适应攻击与启发式曲线在 \(\ln 7\) 处按构造相交，在低预算下通常略降低比值而在高预算下略抬高，最大差值仅 0.16 。基于逐音符似然的攻击者在定长库上获得更大比值，在 SymbTr 高达 23.83 倍，在 Jazz 恢复为略大于 1 ，表明差距方向同时取决于攻击者。

权重 \(α\) 在 1.2 至 1.9 间扰动时 Europa 比值变化至多 0.13 且方向不变，仅 SymbTr 在 \(\ln 16\) 处在 0.91 至 1.01 间跨越 1 。消融缺失在于未系统扫描替换集合大小与多音复调情形，当前结论限定于替换集合为 7 与至多 30 音符的单声部旋律。跨库长度处理不一致也使半音均值与长度效应部分混杂，未能完全解耦。

### 假设边界与复现核对前提

结论成立依赖若干明确前提。隐私保证为逐音符音级层面，经组合后整条旋律预算为 \(n ε\) ，并非现实意义的整曲预算。八度与长度以明文释放且携带较强识别信息，绝对准确率因此低估完整释放的风险，但因对两种机制相同而不影响比较。M-Scale 固定为 C 大调集合，其他调式语料的指纹强度会不同，长度筛选与截断方式也不一致。攻击设定为闭集检索，开集下原始不在库中时准确率会更低且比较可能变化。

从执行分工看，两种机制共享同一逐音符扰动流程，只是替换集合的来源不同。给定隐私预算后，先按字母表大小 7 计算保留概率，再对每条旋律确定替换集合并在整条扰动期间保持不变，随后逐个音符判断音级是否落在集合内，落在集合内则以该概率保留，否则在剩余元素中均匀替换，落在集合外则一律均匀替换，八度与旋律长度始终不变。检索时先计算扰动查询与全部候选之间的音程序列差异并按长度归一，再叠加半音比例差异项并以方差匹配权重调节两项贡献。三类攻击者的差别仅在于是否利用机制已知的期望半音比例修正该差异项，不知机制者对两种输出采用同一距离，已知机制者对固定调式输出直接惩罚候选半音比例，对随机集合输出则代入理论期望，已知预算者进一步按当前预算重算期望。

不确定性处理偏乐观，30 次试验复用同一批旋律，按查询独立计算的区间比按旋律重抽样更窄。启发式与自适应距离均非最优攻击，似然攻击者在定长库上可得到更大甚至反向的比值，因此本文比值并非真实差距的上界。Jazz 反转仅对基于距离的攻击者成立，换用似然攻击者则恢复为略大于 1 ，工程选型须同时明确语料半音分布与假定的攻击者能力。

复现方面，作者仓库当前可用，提供扰动与检索复现代码及数据处理脚本，说明文档覆盖安装与推理但完整性为部分。原文未披露计算硬件与延迟显存开销，无模型训练故复现成本主要为重复扰动与检索。建议实践者在预算之外独立审计语料半音分布与候选替换集合的结构关系，对近全音阶曲库慎用固定调式字母表，并考虑随输入调性自适应选择替换集合以抑制指纹。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号化单声部 MIDI 旋律序列，以 MIDI 音高整数表示音高类别与八度，扰动仅作用于音高类别而八度与旋律长度以明文释放，Europa 与 Meertens 筛选 10 至 30 个音符，SymbTr 与 Weimar Jazz 截断至前 30 个音符，替换字母表大小为 7，单旋律最多 30 个音符且均为真实单声部旋律。
- **训练与评测数据**：Europa 200 平均半音比例 12.4% 含 73 条近全音阶与 127 条半音化旋律，Meertens 500 平均 8.8% 含 273 条与 227 条，SymbTr 200 平均 21.5% 含 34 条与 166 条，Weimar Jazz 200 平均 37.9% 含 8 条与 192 条，另有 200 条合成调性均衡对照集覆盖 12 个调性每调 16 至 17 条，每种机制与预算组合独立重复 30 次查询，Europa 单点对应 6,000 次查询而 Meertens 对应 15,000 次查询。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，无模型训练阶段，无神经网络训练开销，计算为逐音符随机抽样与最近邻检索，蒙特卡洛验证在每个输入半音比例处做 8,000 次试验，原文未披露具体 CPU 配置与运行时长。
- **核心超参数与配置**：替换字母表大小为 7，保留概率满足 \(p=e^{\varepsilon}/(e^{\varepsilon}+6)\)，距离权重约为 1.66，隐私预算取自然对数 3 至自然对数 16 共六档取值，近全音阶阈值为半音比例小于 0.05，启发式攻击固定在自然对数 7 处取值而自适应攻击逐档重算期望。
- **推理速度与部署开销**：无神经网络推理开销，逐旋律扰动与检索成本随音符数与曲库规模线性增长，最近邻检索需比较全部候选旋律的音程距离与半音比例差异，原文未披露延迟与显存等部署指标，八度与长度明文释放不增加扰动计算量。
- **开源产物与协议状态**：作者资源当前可用，作者仓库提供扰动与攻击复现代码及四套语料处理脚本，说明文档覆盖安装与推理但完整性为部分，包含蒙特卡洛验证与附录证明，数据集与复现记录链接本次核验均为可用状态。
- **附录与补充材料要点**：附录给出逐情形隐私证明与期望推导，方差匹配求权重过程，长度归一化前后对比与预测集中度变化，调性均衡消融与似然攻击者在定长库上的结果，伪代码与置信区间说明，以及八度明文与闭集假设等局限说明，全部推导与验证均围绕替换集合结构指纹展开。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.11144v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Europa200 启发式在 ε=ln4 以 572 对 195 实现 2.93 倍且 Meertens500 在 ln7 达 3314 对 981 约 3.38 倍，95%Katz 区间排除 1。

- 核心优势：推导任意 ε 下期望公式并在 ln7 给出 535/1716+(36/143)f，8000 次蒙特卡洛 13 点误差 0.0031 内验证吻合。

- 核心优势：长度归一化消融将 47.67 倍虚增校正至 1.76 倍且每机制超 100 次检索，α 在 1.2-1.9 扰动仅改变比值 0.13 方向不变。

- 主要短板：Weimar Jazz 全库启发式比值从 ln3 的 0.76 倍降至 ln16 的 0.36 倍且 SymbTr 在 ln16 回落至 0.93 倍，固定字母表优势反转或归零。

- 主要短板：闭集检索要求持有全部原曲且单音至多 30 音过滤截断不一，八度长度明文释放，区间把 30N 查询视独立而偏乐观。

- 主要短板：单音符 ε 经基本组合放大为 nε 不具整曲现实意义，爵士近全音子集仅 8 首不确定性大且无最坏攻击者界。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
