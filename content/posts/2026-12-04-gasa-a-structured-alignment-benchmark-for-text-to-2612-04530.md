---
title: "GASA: A Structured Alignment Benchmark for Text-to-Audio Generation"
date: 2026-12-04
draft: false
tags: [文本到音频生成, 基准测试, 基准设计, 主观评测]
categories: [论文速递]
description: "针对整句相似度无法定位提示缺失的问题，GASA 以 25 个字段与高斯噪声验证的音频语言模型探针构造 2,500 条最小对基准，证明 11 个模型中 EzAudio 与 TangoFlux 以 .401 与 .394 并列领先但统计不可区分且字段间差异远大于模型间差异，代价是距离与位置两字段因裁判失效被剔除且每字段需单独天花板标定。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04530"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构化对齐如何定位文本到音频生成的缺失字段"
paper_digest_original_title: "GASA: A Structured Alignment Benchmark for Text-to-Audio Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04530v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04530v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04530v1.pdf"
paper_digest_primary_task: "文本到音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.text-to-audio","label":"文本到音频生成"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对整句相似度无法定位提示缺失的问题，GASA 以 25 个字段与高斯噪声验证的音频语言模型探针构造 2,500 条最小对基准，证明 11 个模型中 EzAudio 与 TangoFlux 以 .401 与 .394 并列领先但统计不可区分且字段间差异远大于模型间差异，代价是距离与位置两字段因裁判失效被剔除且每字段需单独天花板标定。"
paper_digest_reader_sections: [{"heading":"整体打分听得出有声却说不清缺了哪一句","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"25 个字段如何从字幕标注长成可单独提问的探针","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"先证明裁判在听：高斯噪声对照与泄漏校正增益","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"11 个模型在 23 个字段上的对齐剖面与整体高分的背离","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"换裁判、去天花板与嵌入相似度是否改变排序","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"覆盖边界、裁判天花板与可复现的选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["New Jersey Institute of Technology"],"name":"Yuan Zhang"},{"affiliations":["New Jersey Institute of Technology"],"name":"Sripathi Sridhar"},{"affiliations":["New Jersey Institute of Technology"],"name":"Amy K. Hoover"},{"affiliations":["University of Gothenburg"],"name":"Swen E. Gaudl"},{"affiliations":["American University"],"name":"Mark J. Nelson"},{"affiliations":["New Jersey Institute of Technology"],"name":"Mark Cartwright"}]
paper_digest_abstract_sha256: "bd1047e3b5398987e85a9dc8bfe2dba15fbdfa077434ec83f9c21a457c924cab"
paper_digest_sidecars: {"citation.bib":{"sha256":"2995a1443ff1e3a00a987a65ec388aa9a672a6e7ed0c17fc57c4a4f175d3c4d7","url":"/audio-research-portal/client/papers/2026-12-04/2612-04530/citation.bib"},"citation.json":{"sha256":"10c60852e9f2908723931f13aa7b8ba6786556b10cc17773cd7428413634cb67","url":"/audio-research-portal/client/papers/2026-12-04/2612-04530/citation.json"},"citation.ris":{"sha256":"b9e290a7e311fb9f6780d8b7680048fc11a550a440f2a710dc9852882d5435e7","url":"/audio-research-portal/client/papers/2026-12-04/2612-04530/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"91a75ff33bf54267316e45f33edab3239194e29cc684ae1127401f250c1850b7","url":"/audio-research-portal/client/papers/2026-12-04/2612-04530/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "29712a87a27a8e2a75f262e5e7ee2c7102cfdc98fc14a8c51ed5a89a64345484"
paper_digest_api_reader_plan_sha256: "ab291fa2901a3a67f177afe3128aa9abab98efa67e5abe9cf8125e65c834d896"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "92ca8f04a81f84fe099ad41780081ac3e0119fb49e74a057bc3c744834b166f9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "4c0d00d998f2ee675423897438c1755720eeb07a5825720e58b06854e4643e36"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5fcbfb551e8faabf008f4d2a416fc3163c60617c71372c15728a902ec30fdafb"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cacaf1f72721344d1ff4e2e6eebc5f0ea8ef4d525ed7acc88a1959abc06578fc"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 结构化对齐如何定位文本到音频生成的缺失字段

> 英文题目：*[GASA: A Structured Alignment Benchmark for Text-to-Audio Generation](https://arxiv.org/abs/2612.04530v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.8/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.4/10 | 开源 8.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Yuan Zhang：New Jersey Institute of Technology
- Sripathi Sridhar：New Jersey Institute of Technology
- Amy K. Hoover：New Jersey Institute of Technology
- Swen E. Gaudl：University of Gothenburg
- Mark J. Nelson：American University
- Mark Cartwright：New Jersey Institute of Technology

## 📌 核心摘要

**问题与瓶颈：** 文本到音频（Text-to-Audio，TTA）生成以自然语言提示为输入，以波形片段为输出，目标是完整实现日常声音场景中声源、属性、时序与关系的描述。现有主流自动度量沿整段片段打分，Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）只衡量分布质量，音频文本相似度（Contrastive Language-Audio Pretraining similarity，CLAP，越高越好 ↑）只衡量整体相关，均难以区分属性错配或顺序颠倒。论文指出“狗叫后雷声”与“雷声后狗叫”这类对调在相似度下几乎不可分，事件存在不等于响度、音色、数量或顺序正确。人工听评虽为金标准但成本高，且多为整体相关或少数粗粒度维度，无法定位缺失字段。由此瓶颈是缺乏按字段分解且可验证真正聆听音频的细粒度对齐度量。

**核心思路与方法架构：** 与按事件打分的 ELSA 等接近基线相比，增量是将评测单位从整段或事件下沉到 7 个维度下的 25 个字段，并为每字段保留经高斯噪声对照验证的探针。沿单条样本追踪，提示“An engine runs loudly”与“An engine runs faintly”仅在响度字段取值不同而共享同一引擎锚点，Qwen2.5-72B-Instruct 按显式引文规则标出字段与证据片段，Qwen3-Omni 作为冻结评判器回答该字段问题。探针分五种形式，Match 问整句是否准确，Target 直接问字段取值，Contrast 在对立描述中二选一，Complete 在删减与添加细节间二选一，Dual-pair 以四选项在两段真实音频间联动，答案随音频改变。分数取首词元概率，对立对取两片段概率乘积。选择标准为泄漏校正增益 \(Gain \times (1-Leakage)\)，其中 \(A\) 为真实音频准确率，\(F\) 为同题高斯噪声对照准确率，\(R\) 为随机猜测准确率，\(Gain = max(0,(A-F)/(1-F))\) 衡量音频带来的提升，\(Leakage = max(0,(F-R)/(1-R))\) 惩罚不听音频已超随机的部分。生成侧对 11 个冻结 TTA 模型离线生成一提示一片段，共 2,500 条提示覆盖每字段 100 条提示与 50 个最小对立对，原始分 \(S\) 经地板 \(F\) 与人工确认天花板 \(C\) 归一为 \((S-F)/(C-F)\)，跨三个随机种子与选项顺序平均。

**关键实验与核心代价：** 在 23 个有效字段均值上，归一化增益（越高越好 ↑）为 EzAudio 0.401 高于 TangoFlux 0.394，差距为 +0.007，两者 95% 区间分别为 [0.381, 0.422] 与 [0.373, 0.415] 而大幅重叠，在统计上不可区分，而整体 Match 原始概率（越高越好 ↑）为 EzAudio 0.840，TangoFlux 为 0.811，噪声对照地板为 0.048。字段间差异远大于模型间差异，TangoFlux 在时序顺序字段达 0.965，高于 EzAudio 在同字段的 0.734，而静态响度、静态音色与响度动态等弱字段各模型归一化均值仅 0.174、0.151 与 0.095，均处于低位。与人工的相关性上，RELATE 测试集相关维度（n = 1,311）的 Spearman 相关（越高越好 ↑）为本文 Match 分数 0.480 高于 LAION-CLAP 相似度 0.412 与重算 AQAScore 的 0.467，加入 23 个字段分数与字段指示后升至 0.519，相对原始 Match 增益为 +0.039，95% 区间为 [+0.012, +0.067]。主导收益来自字段分解对顺序与并发的捕捉，整体 Match 在三关系字段泄漏校正增益仅 0.159、0.019 与 0.108，而所选字段探针达 0.645、0.716 与 0.637。代价是评判器过度自信且两字段失效，距离与位置在人工确认片段上得分与噪声持平而被排除，弱模型合成伪影与小样本天花板区间仍未验证。

**适用边界与深读导览：** 结论仅在日常非语音非音乐的英语场景描述、冻结 Qwen3-Omni 评判与最小对立模板提示下成立，不覆盖多声源属性绑定、动作方式副词及真实用户提示分布。距离与位置字段因合成音频下评判失效而未计分，并发与前景背景的同时发声平衡仍为所有模型短板。演示页 <https://sinc-lab.com/gasa-demo/> 可对照试听现象，深究字段定义与标注规则可查附录 A 与 B，探针模板与验证矩阵见附录 C 与 D，聚合与稳定性见附录 G，人评天花板协议见附录 J。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/sinc-laboratory/gasa-benchmark> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/sinc-laboratory/gasa-benchmark> — 链接可访问（HTTP 200）

- 论文所列链接：<https://sinc-lab.com/gasa-demo/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/sinc-laboratory/gasa-benchmark> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整体打分听得出有声却说不清缺了哪一句

文本到音频生成已经能合成逼真而丰富的日常声景，核心问题从是否像转向是否把提示词中写到的内容全部实现。常用评测把整段音频与整句提示比较，分布层面的 FAD 与 KAD 只看音质是否接近真实录音分布，逐段的 CLAPScore 只看文本与音频嵌入是否宽泛相关。原文指出这类相似度对顺序与属性绑定不敏感，几乎无法区分狗叫在雷声前还是雷声在狗叫前，因而高分可能只意味着主导事件出现，而遗漏、错序或属性错配都被掩盖。

#### 从整句打分到按字段核验

GASA 把这种遗漏变成可定位的结构化对齐。它把一句场景描述拆成 25 个字段，分属 7 个维度，覆盖发声来源、声学属性、时间、空间、动态变化、全局属性与事件间关系。例如狗在远处反复吠叫可拆出 object 为狗、action 为吠叫、repetition 为反复、distance 为远，每个字段是否在音频中成立都是一个独立事实，不再用一个总分代替。这种拆分使缺失可归因到具体属性而非整句印象。

字段体系来自字幕库统计、AudioSet 本体与环境声音感知研究的共同约束。来源身份描述出现最密，动态变化与静态声学属性出现最疏，层级据此把随时间展开的变化拆成按属性的动态字段，把多声源之间的顺序、同时发生与前景背景拆成关系字段。标注时要求逐字段给出原文引文，不用世界知识补足未写明的内容，逻辑蕴含也不算作字段成立，从而保证同一表述在验证字幕与基准提示中得到一致拆分。

探针设计让同一裁判能问遍全部字段，但每种问法留下不同捷径。对照式只替换目标反义，适合远近与响亮微弱等反义明确的字段，直接提问式正反各问一次以抵消肯定偏好，完整式以增删细节考查是否更准确完整，双音频对照式用同一组 4 个选项配两段真实录音，只有两段都答对才算通过，整句匹配式则作为不分解的参照。每种格式覆盖字段的能力不同，验证阶段按字段保留最依赖音频的一种。

#### 先证明裁判在听再评生成器

验证逻辑用真实录音与高斯噪声对照分离听觉贡献。记真实音频准确率为 \(A\)，噪声对照准确率为 \(F\)，随机猜测准确率为 \(R\)，增益为 \((A-F)/(1-F)\)，泄漏为 \((F-R)/(1-R)\)。增益衡量在排除文字可猜部分后音频新增的可答比例，泄漏衡量不听也答对的比例，二者相乘得到泄漏缩放增益。低分由此可以区分是探针可从措辞猜出，还是裁判听不见该属性，避免把裁判失效误记为生成失败。

裁判比较在 3 个音频语言模型之间进行。Qwen3-Omni 在全部字段探针组合上平均泄漏缩放增益为 0.517，高于另外两个候选，并在 25 个字段中的 24 个上提供最优探针，因而被选为基准裁判。每个字段保留该裁判下增益最高的探针格式，3 组事件间关系字段最能说明分解的必要，整句匹配在顺序、同时与前景背景上增益很低，而针对关系的探针恢复到 0.6 以上，证明整句提问几乎记不住关系。

与人听的一致性在 RELATE 上检验。裁判整句匹配概率与听众平均相关性在整体相关、事件存在与事件顺序上分别为 0.480、0.419 与 0.277，高于两版 CLAPScore 在整体相关与事件存在上的结果。把 23 个有效字段的逐字段得分与字段是否提及一并送入随机森林，叠加整句得分后整体相关与事件存在显著提升，顺序维度贡献最大的正是时间顺序字段，与验证阶段整句提问记不住顺序的结论相互印证。

#### 受控提示与可比的归一得分

基准提示为受控最小对，共 2,500 条提示组成 1,250 对最小对，每个字段 100 条。反义明确的 20 个字段用反义值成对，开放类别的对象与动作改用共享同一行为的不同声源成对，3 个关系字段改用同一对事件的排列置换成对。每对除目标短语外场景保持同一，锚点取自 AudioCaps 单声源事件并保持与待测属性正交，模板贴近自然字幕以免引入格式伪影，11 个模型各生成一遍。

本文的适用边界在开头就要说清。验证字幕来自 AudioCaps 等日常录音，基准提示覆盖日常声源与非言语发声，不含语音与音乐。正式评测排除距离与位置后保留 23 个字段计分，原始分经各自基线与天花板归一为 \((S-F)/(C-F)\)，其中 \(S\) 为模型原始分，\(F\) 为噪声基线，\(C\) 为人确认片段上的裁判上限。后续所有跨字段比较都建立在各自基线与天花板归一之后，而非原始概率直接相比。

### 25 个字段如何从字幕标注长成可单独提问的探针

25 个字段不是凭空划分。附录先从字幕库自底向上得到 18 个候选，再结合 AudioSet 本体与环境声感知研究综合为 7 个维度。5 个维度描述单个声源是谁在发声、听起来如何、何时出现、在哪里以及如何变化，另两个描述整段场景的全局属性与声源间关系。标注由 Qwen2.5-72B-Instruct 执行，要求每个字段必须引用原文词句，世界知识不得补填，逻辑蕴含不算出现。

| Dimension | Fields |
| --- | --- |
| Source identity | object, action, material, count, human specifics |
| Acoustic attributes | pitch, loudness, timbre |
| Temporal properties | duration, repetition |
| Spatial properties | distance, direction |
| Dynamic properties | loudness dynamics, pitch dynamics, timbre dynamics, distance dynamics, direction dynamics, repetition dynamics |
| Global attributes | acoustic environment, location, emotion, style |
| Inter-source relations | temporal sequence, temporal concurrency, foreground-background |

下表列出 7 个维度与 25 个字段的归属。来源身份含 object、action、material、count 与 human specifics，声学属性含 pitch、loudness 与 timbre，时间属性含 duration 与 repetition，空间属性含 distance 与 direction，动态属性按 6 个量展开变化，全局属性含 acoustic environment、location、emotion 与 style，关系含 temporal sequence、temporal concurrency 与 foreground-background。静态值多由名词与形容词直接表达，变化与关系多由 getting louder、then、while 与 in the background 等线索词表达。这种显式引证规则使标注可审计，也为后续构造最小对与反义替换提供可操作的文本锚点。不同字段在语料中的稀疏程度差异极大，为验证样本量与探针可行性埋下伏笔。

为看清从一句话到可打分探针的完整链路，先看以 distance 字段为例的流程图。左侧从 AudioCaps 的字幕与录音对出发，中间是 25 个字段的结构化标注，右侧一次构造 5 种探针并用真实与噪声对照筛选，箭头方向即数据流向。下文按编号追踪各模块的输入输出，便于对照正文中的探针定义与选择标准。

[![原论文 Figure 1：Pipeline for constructing and selecting a probe to evaluate a prompt on the distance field.](https://arxiv.org/html/2612.04530v1/fig_end_to_end_pipeline.svg)](https://arxiv.org/html/2612.04530v1/fig_end_to_end_pipeline.svg)

*论文图 1：从字幕对到标注再到五种探针构造与噪声对照筛选的完整链路（原论文 Figure 1）。*

流程按编号推进。第一步取人写字幕与其对应录音，第二步用语言模型标注出 object、action、repetition 与 distance far 等字段并保留原文证据，第三步对同一目标字段构造 Match、Contrast、Target、Complete 与 Dual-pair 5 种提问，第四步把同一问题分别送给真实录音与高斯噪声，用音频语言模型首个词元概率作答并计算泄漏校正增益，只保留最依赖音频的格式作为该字段的正式探针。原文未披露采样率与帧率，因此这里只追踪逻辑单元与选项结构，不虚构张量形状与特征维度。

### 先证明裁判在听：高斯噪声对照与泄漏校正增益

4 种字段探针各堵一种捷径。Contrast 把远与近等反义描述配对，适合有干净反义词的字段。Target 直接问该方面是否成立，正反期望各配一题以抵消肯定偏好。Complete 把删掉细节与添加细节的版本配对，正负各半使长度偏好相消。Dual-pair 对两段真实录音摆出同一组 4 个选项，只有两题全对才得分，纯读文字必错其一。Match 作为整句是否问法留作非分解基线，随机猜测准确率 R 在两选项为 1 / 2，在 Dual-pair 为 1 / 16。

验证的关键是区分知道与猜中。记 A 为真实音频上的准确率，F 为同一问题配高斯噪声时的准确率，R 为随机猜测准确率。记 Et 为仅看文字即知答案的事件，Ea 为听到真实音频后知答案的事件。若不知则以概率 R 蒙对，噪声下只有文字可用，真实音频下文字与声音都可用。目标是选出音频真正带来新增答对的格式，而非靠先验或措辞就能答对的格式。

\[P(E_{\mathrm{a}}\cap\neg E_{\mathrm{t}})=P(\neg E_{\mathrm{t}})\cdot P(E_{\mathrm{a}}\mid\neg E_{\mathrm{t}})=(1-\text{Leakage})\times\text{Gain}.\]

该式把仅因音频而答对的联合概率写成两项乘积。直觉是先排除文字已能答对的部分，剩余部分中再看音频能挽回多少。极端时若 A 不高于 F，分子为零，增益为零，说明音频没有帮助。若 F 已接近 1，分母趋零且 1 减泄漏趋零，总分趋零，说明对照已能全对，探针设计需要改进。下游用该总分在 3 个候选裁判间比较，Qwen3-Omni 平均为 .517，高于 Qwen2.5-Omni 的 .295 与 AudioFlamingo-Next 的 .333，并在 25 个字段中的 24 个上给出最优探针，因而被选为正式裁判。

\[\text{Gain}=P(E_{\mathrm{a}}\mid\neg E_{\mathrm{t}})=\frac{P(E_{\mathrm{a}}\cap\neg E_{\mathrm{t}})}{P(\neg E_{\mathrm{t}})}=\frac{(A-F)/(1-R)}{(1-F)/(1-R)}=\frac{A-F}{1-F}.\]

该式定义增益为在文字答不出的条件下音频使之可答的比例。直觉是把文字先验能覆盖的题先扣除，只在剩余难题上看听觉的贡献。极端时若 A 等于 F，分子为零，增益为零。若 F 接近随机水平而 A 接近 1，增益接近 1，说明几乎全靠听。下游按每个字段取该增益最高的格式，例如 3 组关系字段上整体提问 Match 仅为 .159、.019 与 .108，而字段探针达到 .645、.716 与 .637。下表把裁判的 Match 概率与 RELATE 官方划分上 1,311 对相关、1,020 对存在与 1,110 对顺序的人均评分比较，以检验与人的一致性。

|  | REL (n=1,311) | IS (n=1,020) | OS (n=1,110) |
| --- | --- | --- | --- |
| CLAPScore (LAION-CLAP) | .412 | .381 | .278 |
| CLAPScore (MS-CLAP) | .306 | .272 | .169 |
| Human-CLAP | .463 | .457 | .278 |
| ELSA | .345 | .336 | .240 |
| RELATE predictor† | .383 | – | – |
| AQAScore | .467 | .404 | .249 |
| Ours (Match, no fitting) | .480 | .419 | .277 |
| Ours (Match + field indicators) | .478 | .410 | .300 |
| Ours (fields + field indicators) | .488 | .433 | .314 |
| Ours (Match + fields + field indicators) | .519 | .458 | .316 |

表中 Ours 的 Match 未经拟合即在相关性 REL 上达到 .480，高于 LAION-CLAP 的 .412 与重算的 AQAScore 的 .467，在存在 IS 上为 .419，顺序 OS 上为 .277。加入 23 个字段分数与字段是否提及的随机森林后，REL 升至 .519，IS 升至 .458，OS 升至 .316，配对增益在前两项上区间不含零，说明字段分解捕捉到整句提问遗漏的信息。听测为人工均值，神经代理为模型分数，两者方向一致但数值不可直接等同，缺整句之外的独立人工字段听测仍是局限。

### 11 个模型在 23 个字段上的对齐剖面与整体高分的背离

评测协议先交代公平前提。2,500 条提示按 25 个字段各 100 条构造，每字段 50 对最小对，仅目标短语不同而锚定的 object 与 action 保持正交。11 个模型各生成一遍，Choice 题在两选项双序与四选项拉丁方四序下平均，三次生成重复取均值，噪声基线 F 与天花板 C 在同一种子与顺序下联合自助。归一增益为 S 减 F 除以 C 减 F，把每字段拉到各自可检测区间再平均，距离与位置因裁判在生成音频上听不出而只计 23 个字段。

下表为精简子表，仅示出来自原文完整 Table 3 的六行与 4 个模型列，原文完整 Table 3 另有其余字段与模型，本精简表未列出。行选 object、pitch、distance dynamics、temporal sequence 与 23 字段均值，列选 EzAudio、TangoFlux、Stable Audio Open 与均值，以同时呈现强弱两端与中间排序。提及被精简表裁掉的指标时，均已标明原文完整表格，本精简表未列出。

| Field | Models EzAudio | Models TangoFlux | Models SAO | Mean |
| --- | --- | --- | --- | --- |
| object | .613 | .618 | .577 | .544 |
| pitch | .269 | .083 | .301 | .158 |
| distance dynamics | .669 | .682 | .638 | .644 |
| temporal sequence | .734 | .965 | .291 | .491 |
| Mean normalized gain (23 fields) | .401 | .394 | .325 |  |

精简行已见全文结论。跨字段差异远大于跨模型差异，最强行 temporal sequence 在该精简子表中 TangoFlux 达 .965，distance dynamics 均值达 .644，而 pitch 均值仅 .158，loudness dynamics 均值仅 .095。EzAudio 以 .401 领先，TangoFlux 以 .394 紧随，两者差距 +.007 的 95% 区间为 [-.015，+.027]，统计不可区分。Stable Audio Open 在精简列中居后，其 23 字段均值为 .325，弱项暴露无遗，不作全表最优断言。FAD 与 KAD 越低越好，CLAP 与基准越高越好，相关越高越好。

为理解整句高分与字段失败如何并存，先看 3 段失败案例的像素图。每段上方两行给出提示、模型、CLAP 与 Match 分数及加底纹的目标字段分，条形标记文本提及事件实际被听到的时段，下方为频谱与 RMS 电平，横轴为 0 秒至 10 秒，纵轴为频率与电平。箭头所指的错位即诊断要点，需结合条形与频谱共同判读。

[![原论文 Figure L.1：Figure L.1: Clips 1 to 3 of Table L.1.](https://arxiv.org/html/2612.04530v1/fig_examples_clips_1_3.png)](https://arxiv.org/html/2612.04530v1/fig_examples_clips_1_3.png)

*论文图 3：三段顺序失败案例的事件条形频谱与电平对照整体高分（原论文 Figure L.1）。*

3 段的目标字段分均为 .01 或 .00，而 Match 高达 .96、.91 与 .67，CLAP 为 .528、.609 与 .557。第一段掌声从起始即出现，第二段笑声先于羊叫，第三段欢呼先于笑声，条形在时间轴上错位或重叠方式与 then 要求相反。频谱与电平显示两事件均可听，说明存在不等于顺序正确，这正是整体相似度与整句提问掩盖而字段探针抓住的差别。

### 换裁判、去天花板与嵌入相似度是否改变排序

排序是否换个裁判或去掉天花板就翻转，需要三重稳健性检验。附录用 Qwen2.5-Omni 与 AudioFlamingo-Next 按同一冻结提示、同一问题、三次生成与同一种子顺序重打全部基准，只比较排序而不比绝对值，因为噪声基线不同。另算去掉天花板的 S 减 F 除以 1 减 F 及其按裁判可靠性加权版本，并与 CLAP、FAD 与 KAD 并列，检验嵌入相似度与分布距离是否讲出同一故事。

下表为原文附录 FAD 与 KAD 测量的精简子表，取自原文完整表格，原文完整表格另有 AudioCaps 字幕条件下的 CLAP，本精简表未列出。行选 EzAudio、TangoFlux、Stable Audio Open 与真实录音参照，列选基准归一增益、基准输出上的 CLAP、FAD 与 KAD，以呈现对齐与音质分布的背离。

| Model | Benchmark | CLAP (benchmark outputs) | FAD | KAD |
| --- | --- | --- | --- | --- |
| EzAudio | .401 | .324 | 13.8 | 0.13 |
| TangoFlux | .394 | .339 | 19.9 | 0.59 |
| Stable Audio Open | .325 | .422 | 37.4 | 4.29 |
| Real recordings (reference) | — | — | 0 | 0 |

背离清晰。EzAudio 基准为 .401，CLAP 仅 .324，FAD 为 13.8，KAD 为 0.13。TangoFlux 基准为 .394，CLAP 为 .339。Stable Audio Open 的 CLAP 在基准输出上达 .422 为该精简子表中最高，但基准仅 .325 排第七，FAD 达 37.4，KAD 达 4.29。11 个模型上 CLAP 与基准的 Spearman 仅 .26，说明高相似度可与只实现部分提示并存。去掉天花板后排序基本不变，仅相邻 2 对交换，首位仍在统计误差内，另两裁判的排序相关达 .95 与 .89，首尾 2 对不变。

再看 3 段字段成功的像素图作为对照。排布与失败图相同，上方为字幕、模型与 3 类分数，条形为事件实际时段，下方为频谱与电平。注意成功段的目标字段分均在 .97 以上，而 CLAP 仅在 .41 至 .48 之间，落在失败段的分数区间内部。横轴仍为 0 秒至 10 秒，需对照条形位置判断顺序、数量与重复是否成立。

[![原论文 Figure L.3：Figure L.3: Clips 7 to 9 of Table L.1, drawn as in Figure L.1.](https://arxiv.org/html/2612.04530v1/fig_examples_clips_7_9.png)](https://arxiv.org/html/2612.04530v1/fig_examples_clips_7_9.png)

*论文图 5：三段字段成功案例显示目标字段分与整体分数的分离（原论文 Figure L.3）。*

第七段先说话后冲水，条形前后衔接，temporal sequence 得 1.00。第八段流水贯穿全程，哔声居中，count 得 .97。第九段 tick 呈等距竖线，repetition 得 .98。3 段的 Match 均为 .98 至 1.00，与失败段重叠，CLAP 也无法分开两组，唯有目标字段分把 .03 以下与 .97 以上截然分开。这说明整句与嵌入分数的成功区间包含失败，而字段探针提供诊断所需的分离度，代价是每字段需单独设问与天花板标定。

### 覆盖边界、裁判天花板与可复现的选型建议

字段覆盖仍受字幕分布牵制。AudioCaps 中 object 与 action 占比超 94%，而 pitch dynamics 仅 0.2%，timbre dynamics 仅 0.1%，style 仅 0.3%，附录覆盖率表可查。层级来自多字幕库、AudioSet 与感知研究，但字幕不等于真实用户提示，动作修饰语如多快多用力未设字段，跨声源的属性绑定如两个声源各带不同属性也未检验，每属性只问主要声源。

#### 覆盖缺口与字段边界

覆盖检验直接数词语归属。在 AudioCaps 抽取的 2,000 句字幕中约 99% 的实词可归入 25 个字段，在另一字幕库中约 96% 可归入，剩余词语多为修饰动作快慢强弱的状语、多个声源之间的相互关系词，以及与声音无关的时间地点交代。当前基准每条提示只写一个主要声源，或两个声源加一个明确关系，属性问题也只问主要声源，因此不能检验模型是否把响亮给了甲而把微弱给了乙。这类跨声源绑定与动作修饰语留待未来增设字段。

分布不均也影响验证样本量。常见字段在 AudioCaps 中有数百至数千个实例，稀有动态字段只有数十个实例，探针选择在半数切分复核中平均增益只下降 0.058，且多数字段在多数切分中选出同一探针，但小样本字段的增益估计天然更不稳定。层级把动态变化按响度、音高、音色、距离、方向与重复分别设字段，正是为了让稀有变化至少有独立的检验位置，而不是淹没在整句印象中。

裁判自身有三处天花板。距离与位置在真实录音上可检出，在生成音频上经人确认仍与噪声持平，因而被判为裁判受限并剔除，原始分只反映裁判而非生成器。裁判分数多为极高或极低的过度自信形态，天花板来自三强模型上每字段 10 至 32 个单元的 5 人作者评分，弱模型伪影与少确认字段区间较宽。非作者 5 人重评在 23 个字段的 0.79 片段上结论一致，组内一致性相近，但仍非大规模众包听测。

#### 人评天花板如何锚定

人评以裁判冻结得分为序取上半单元抽样，目标与完整字段以单片段为单元，对照与双音频字段以最小对为单元，每字段首轮 10 个单元共 340 个片段。每片段由 3 人评分，至少 2 人给出关键答案才算确认，双音频单元要求两片段都通过。字段天花板取确认单元上裁判平均分自助 95% 区间的上端并封顶于 1，区间仍与基线分离才算通过，否则判为裁判受限。距离始终不分离，位置分离很窄且确认与未确认得分同样远低于真实录音，因而一并剔除。

持续时间与材质首轮各只有两个确认单元，按预先计划补采第二轮并收紧确认规则，另有 11 个少确认字段补采一轮并合并计算天花板。首轮重复呈现的一致率为 0.73，第二轮 2 人一致率为 28 个片段中的多数，说明判断有噪声但天花板仍能把裁判上限与生成不足分开。多数字段天花板接近 1，表明当前低分主要来自生成器未能实现提示，而非裁判听不见，只是少确认字段的区间更宽，弱模型伪影的覆盖仍不完整。

#### 复现链路与选型含义

复现前提可直接核对。作者代码与数据划分在公开仓库可得，模型权重公开可用，第三方演示页可访问，附录给出字段定义、标注规则、探针模板、取值与锚表、聚合与人评协议。11 个文本到音频模型、3 个裁判与标注模型均为公开权重，无需训练即可重跑评分。聚合时三次生成与选项顺序轮换平均，提示层自助给出区间，EzAudio 与 TangoFlux 的总分差为 0.007 而区间包含零，因而两者在统计上不可区分。

选型上若看重来源与顺序，优先 EzAudio 与 TangoFlux，若看重静态响度与音色，需知全模型均弱，期待以响度与音高曲线为条件的生成器补足。顺序是唯一受过直接监督的属性，时间戳字幕与顺序偏好优化都对应领先模型的最高分，同时发生只靠训练混音则未见起色，前景背景同样偏低。绝对响度与音高未作为任何模型的输入条件，字幕也只用相对词表达，这与静态字段偏弱的格局一致，指明了下一步监督信号的放置位置。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、前瞻与时延，验证与基准均以整段音频与高斯噪声对照打分，未给出 RTF
- **训练与评测数据**：验证用 AudioCaps 57,188 条等共 107,797 条字幕，RELATE 1,927 对，基准为 2,500 条提示每字段 100 条共 1,250 对最小对，覆盖日常声源不含语音与音乐
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，评测复用 11 个公开模型的发布权重与三个裁判权重，标注用 Qwen2.5-72B-Instruct 经 vLLM 服务
- **核心超参数与配置**：裁判取首个选项概率，两选项双序与四选项拉丁方四序平均，三次生成重复，2,000 次字段内自助得 95% 区间，随机森林超参按验证集 Spearman 选择
- **推理速度与部署开销**：原文未披露 RTF 与显存，每模型每提示生成一段音频，对偶题取两段概率乘积，顺序平均最多移动总分 0.004
- **开源产物与协议状态**：作者代码与数据划分在 GitHub 公开可用，模型权重公开可用，第三方演示页可访问，附录含定义规则模板与协议，支持重跑生成评分与聚合
- **附录与补充材料要点**：附录含 25 字段定义、五语料覆盖率、验证矩阵、探针模板、取值锚表、CLAP 与 FAD 测量、聚合稳定性、裁判稳健性、人评协议与示例频谱，距离与位置判为裁判受限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.04530v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将评测单位下沉到7维度25字段并以高斯噪声对照计算泄漏校正增益筛选每字段最优探针，对比三种评判器。

- 核心优势：以2500条最小对立提示评测11个冻结模型，经噪声地板与人工确认天花板归一化并以三种子与自助区间量化。

- 核心优势：字段分数加入整体Match后RELATE相关维度从0.480升至0.519，配对增益区间排除零点。

- 主要短板：人评天花板依赖5名作者评定者，材质与时长首轮各仅2个确认单元，距离与位置因评判失效被剔除未计分。

- 主要短板：均值前两名差距仅0.007且95%区间大幅重叠统计不可区分，对顺序领先的CLAP微调解释未经因果验证。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
