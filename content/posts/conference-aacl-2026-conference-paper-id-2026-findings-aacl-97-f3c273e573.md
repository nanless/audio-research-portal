---
title: "Neuron-Level Emotion Control in Speech-Generative Large Audio-Language Models"
date: 2026-11-28
draft: false
description: "本文针对大音频语言模型指令式情感语音转换中情感实现与内容保真难以兼得的问题，提出经成功过滤聚合识别情感敏感神经元并在推理时干预门控分支的免训练框架，在 Qwen2.5-Omni-7B 上以适度增益放缩获得可感知且可部分泛化至未见说话人的情感增益代价是过强干预会显著损害内容保真。"
tags: ["激活因果干预", "人类参与评测", "语音", "语音转换"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "神经元级情感控制如何实现免训练语音情感转换"
paper_digest_original_title: "Neuron-Level Emotion Control in Speech-Generative Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.97"
paper_digest_workbench_source_sha256: "ecacdbf5135bd0d895ee3bb276a57ffbe37f30df5d4910a43f7989c62beaf1c4"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.97/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.97.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音转换"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对大音频语言模型指令式情感语音转换中情感实现与内容保真难以兼得的问题，提出经成功过滤聚合识别情感敏感神经元并在推理时干预门控分支的免训练框架，在 Qwen2.5-Omni-7B 上以适度增益放缩获得可感知且可部分泛化至未见说话人的情感增益代价是过强干预会显著损害内容保真。"
paper_digest_reader_sections: [{"heading":"中性转情感为何必须同时实现情感与保真双目标","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段记录筛选识别干预流程如何组织研究","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"成功样本聚合与四种排序如何挑出情感敏感神经元","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"增益放缩等四种干预如何作用于门控分支","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"基线表现与神经元干预带来何种可测变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"稀疏度样本量与模块位置如何改变控制效果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"训练无关控制的适用边界与复现核对","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Xiutian Zhao"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Ismail Rasim Ulgen"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Philipp Koehn"},{"affiliations":["Group on Language, Audio & Music (GLAM), Imperial College London, UK"],"name":"Björn Schuller"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Berrak Sisman"}]
paper_digest_abstract_sha256: "397d97618ffcda088739908708c8d3cd7810deebe6bc1943c90778f52f3fcc2c"
paper_digest_sidecars: {"citation.bib":{"sha256":"484ab14948b04a82186c06ba7f75cd9fef1099cd01cce7187d1b9d9a7b511382","url":"/audio-research-portal/client/papers/2026-11-28/conference-f3c273e57382ec4fd29e5ae7/citation.bib"},"citation.json":{"sha256":"09e8553a8f36db9e6a2e4bde55ed6377c04068de4d76f11e141019334a4096cc","url":"/audio-research-portal/client/papers/2026-11-28/conference-f3c273e57382ec4fd29e5ae7/citation.json"},"citation.ris":{"sha256":"f00b222303fe3e9afb0035cd324c188c2ba3ebfa815cdfe2ad8bf1e649ed6827","url":"/audio-research-portal/client/papers/2026-11-28/conference-f3c273e57382ec4fd29e5ae7/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e1e422c49385fd2c74e82e57f48ddb934cd12a308d8a4d8dd65d3675ffaa0ef","url":"/audio-research-portal/client/papers/2026-11-28/conference-f3c273e57382ec4fd29e5ae7/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.97"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.97"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.97"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.97/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.97.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a76748a57a091e806eee20cd806cde2466b7ff841d4d5becd8ff496bd5c8b510"
paper_digest_api_reader_plan_sha256: "219c90f38efd0181e7387d9316ae94f62fd19dbf71edaf371cbe826f694523d1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ac2ff424ea5766b15a2b54767e1867b7988235278a82f151506ee170d72d91b6"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "21589b3d82ecad64018e1fe7fda282c9514ae449037723cd1d70d8a59f4caa6b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8cc429ed5aa265f7eb9caf41892df113bd9a7a1086c3757fa58168d9ab0f7e34"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "44be1d6e8b42b3112738a442f3e3c5108fc7ab7dee0f29d41f545ae9e774cc44"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.voice-conversion","label":"语音转换"}]
paper_digest_primary_method: "激活因果干预"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 神经元级情感控制如何实现免训练语音情感转换

> 英文题目：*Neuron-Level Emotion Control in Speech-Generative Large Audio-Language Models*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.97`
> DOI：`10.18653/v1/2026.findings-aacl.97`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.97/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.97.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.3/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xiutian Zhao：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Ismail Rasim Ulgen：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Philipp Koehn：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Björn Schuller：Group on Language, Audio & Music (GLAM), Imperial College London, UK
- Berrak Sisman：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA

## 📌 核心摘要

**问题与瓶颈：** 研究对象是中性源语音到目标情感语音的情感语音转换，输入为 16 kHz 重采样语音加固定文本指令，输出为目标情感语音，要求同时实现情感达成与语言内容不变。现有语音生成大音频语言模型在指令跟随下失效模式多样，同一提示可能产生错误情感、拒答、幻觉或改写，与传统声学失真只降可懂度不同，这类失效会改变底层语义。可靠情感控制仍缺乏神经元层面的因果证据，简单提示难以定位可操作的控制信号。

**核心思路与方法架构：** 与最接近的被动相关分析相比，增量在于只用双目标成功样本做激活统计，再以对比间隔选择器定位紧凑掩膜，并在推理时以增益放大的方式操控门控分支，全程不更新模型权重。沿单条样本看，中性英文语句与固定复述指令进入 Qwen2.5-Omni-7B 等模型，记录解码侧前馈网络门控分支激活，外部语音情感识别判断情感是否命中，词错率、字错率与序列相似度联合判断内容是否保持，仅保留双达标样本估计激活概率并选出每情感约 0.5% 神经元，生成时对选中维度乘以 1 加干预强度以增强目标情感渲染。合成侧 Talker 与语言模型侧 Thinker 分开考察，中间层到深层语言模型解码器被视为主要可控位置。

**关键实验与核心代价：** 在情感语音数据库英文子集的 TEST-SEEN 与 TEST-UNSEEN 上，以情感匹配率、词错率 WER ↓ 与东京大学平均意见分代理指标 UTokyo-SaruLab Mean Opinion Score (UTMOS) ↑ 评价，Qwen3 评测下 Kimi-Audio 基线平均情感匹配率为 15.62%，Qwen2.5-Omni-7B 为 11.93%，MiniCPM-o 4.5 为 7.88%，对应词错率分别为 2.82%、19.00% 与 2.95%，UTMOS 分别为 3.18、4.00 与 4.26。默认配置 ConAct、c 为 50、r 为 0.5%、增益操控强度 1.0 下，Qwen2.5-Omni-7B 自效应相对基线变化为 emotion2vec 下 4.27 个百分点、Qwen3 下 3.60 个百分点，词错率升至 29.65%，UTMOS 为 3.99，基本持平。该路线为免训练冻结推理，全程不修改模型权重，额外计算仅为推理时对选中门控维度的乘性缩放，选择器消融显示对比激活与平均绝对偏差选择器特异性最强而合成侧 Talker 干预自交叉间隔近零，故主代价不在硬件与延迟而在强干预下的内容折损。强度增至 2.0 时自效应升至 8.89 个百分点与 20.67 个百分点，但词错率升至 203.65%，UTMOS 降至 3.91，0.3 至 0.5 的中等强度在情感增益与内容保持间更平衡。20 名听音人共 100 对基线与干预对比中，干预平均胜、平、负率为 62%、11%、27%，快乐最高为 69% 胜率。

**适用边界与深读导览：** 结论成立依赖成功样本过滤、对比型选择器与中等操控强度，愤怒向未见说话人迁移较稳，悲伤部分依赖说话人，快乐与惊讶增益弱且区间包含零，合成模块干预基本无效。未覆盖非中性源、非英文、长时对话与实时部署约束，文本代理未独立验证波形实际发音。欲深究门控记录公式、4 种选择器与强度权衡，可查阅下方方法与实验章节对应表格及附录层分布与人工过滤对照。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/xiutian/neuron-emotion-speech-control> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen2.5-Omni-7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/emotion2vec/emotion2vec_plus_large> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/3loi/SER-Odyssey-Baseline-WavLM-Categorical> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 中性转情感为何必须同时实现情感与保真双目标

情感是口语沟通的核心维度之一韵律音高强度与语速共同塑造听者对意图的感知近年来可同时处理语音与文本的大音频语言模型能够按自然语言指令生成富有表现力的语音为对话助手与语音编辑带来新的可能然而可靠的情感控制仍然困难同一提示可能产生非预期的情感即使目标情感出现语言内容也可能受损这种不稳定限制了实际可用性。

为直观把握情感语音转换的双目标要求与典型失败形态可先沿左侧输入向右侧生成结果的方向阅读示意左侧为中性源语音与其转录及愤怒目标指令中间为模型与情感敏感神经元掩码右侧为 4 种生成结局与是否成功的判定颜色与符号区分了失败与成功。

[![原论文 Figure 1：We investigate whether interventions on emotion-sensitive neurons in LALMs yield controllable…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-1.png)

*论文图 1：情感语音转换双目标与四种生成结局示意左侧输入经模型生成右侧四行结果仅最后一行同时满足情感与内容（原论文 Figure 1）。*

右侧四行生成从上至下分别为情感错误拒绝回答内容篡改与双目标达成前三行以红色叉号标示失败分别对应仍为中性情感输出道歉式拒绝将原句中表示自豪的词改为表示愤怒的词最下一行以浅蓝底与绿色对号标示成功情感为愤怒且内容保持原句干预箭头汇入该行表明掩码作用于生成路径而非改写权重。

与传统声学失真不同大模型失败不仅降低可懂度更可能改变信息本身传统失真多保留词序而损伤音质大模型则可能出现拒绝失控改写与语义幻觉直接违背逐词复述的指令本文将情感语音转换定义为在保留语言内容的同时改变情感风格因此必须用情感匹配与内容保持两个轴线共同判定成功任一轴线失败即视为整体失败。

本文围绕指令跟随式情感语音转换展开假设紧凑的情感敏感神经元集合在生成中起因果作用研究问题涵盖是否存在可干预的生成相关神经元何种选择标准与稀疏度更有效干预类型与强度如何影响控制与保真神经元在模块与层间如何分布后续流程通过成功过滤聚合与推理时干预来回答这些问题并以相对比较与人听验证结论。

### 四阶段记录筛选识别干预流程如何组织研究

方法围绕 4 个阶段组织输入为中性源语音与载有目标情感的固定文本指令输出为目标情感语音且词序不变研究使用情感语音库英语 10 名说话人子集覆盖中性高兴愤怒悲伤惊讶 5 种情感每人每种情感 350 句平行语料评测只做中性向其余 4 种情感的转换避免语言混杂并按说话人与语句编号划分识别开发与测试。

为理解各阶段之间的数据走向可按阶段 1 至阶段 4 的箭头顺序阅读总览阶段 1 用识别集采样并记录激活阶段 2 用双轴筛选构造成功集阶段 3 聚合成功激活并经选择器得到掩码阶段 4 在评测集上对比干预与未干预生成成功集与评测集在说话人与语句编号上均无重叠。

[![原论文 Figure 2：The overview of our 4-stage pipeline for identifying and manipulating emotion-sensitive neurons…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-2.png)

*论文图 2：四阶段流程总览从激活采样与双轴筛选到神经元识别与推理时干预的完整回路（原论文 Figure 2）。*

总览左侧源语音与指令提示汇入橙色模型向下分出蓝色激活日志与橙色生成语音中间绿色框内上方为内容保持筛选器并标注 WER 词错误率下方为语音情感筛选器并标注情感识别或人工判断两者共同决定保留哪些激活右侧蓝色聚合激活经紫色选择器得到蓝色掩码紫色推理时干预与评测集输入共同作用于橙色模型向上分出两路生成。

阶段 1 在解码侧前馈模块记录门控分支激活许多模型采用门控结构论文取非线性后分支的标量值作为神经元激活阶段 2 只保留同时通过情感与内容检查的样本情感检查要求外部判断器预测标签等于目标情感内容检查比较模型输出的解码文本与源转录经规范化后要求词错误率至多 0.15 字错误率至多 0.10 序列相似比至少 0.85 每种目标情感保留至多 50 个成功样本以平衡情感。

阶段 3 仅用成功集统计每个神经元在各情感上的激活概率排序后每种情感取前 Nsel 个 Nsel 由选择率 r 决定阶段 4 在推理时对选中维度施加干预不修改权重在每生成步的逐元素乘之前改变门控值整个过程无需训练识别与干预分离干预效果通过相同来源语句相同提示与相同评测协议下的相对比较来衡量。

### 成功样本聚合与四种排序如何挑出情感敏感神经元

实质增量在于从被动发现转向成功过滤下的因果验证既有工作多报告文本模型中存在情感相关单元本文保留解码侧前馈模块作为稳定干预位置替换了直接使用全部生成的统计方式改为只聚合同时满足情感实现与内容保持的成功样本并引入对比性排序与推理时干预来检验功能相关性信号规格方面生成语音统一重采样至 16 kHz 帧率步长码率通道与特征维度原文未披露。

以下为教学例子用于串起端到端数据流不引入无来源数值以 1 秒中性源语音与愤怒目标指令为例波形经编码进入语言模型解码器解码器在每个生成步的每一层产生门控分支激活成功样本的正激活计数累加为 K 总步数累加为 T 相除得到激活概率 P 按选择器排序后每种情感保留占比 r 的神经元形成掩码干预时在对应维度放缩门控值再经逐元素乘与输出投影影响后续声学合成未披露的张量形状与维度如实缺省。

4 种选择器各有不同直觉直接激活概率按 P 排序取高频激活单元熵方法先跨情感归一化并计算熵保留全局不过于沉寂的单元后取低熵候选池再按 P 选取强调专一性均值偏离方法计算跨情感平均概率取绝对偏离最大者允许双向偏离对比性边际方法取最高与次高概率之差仅当目标情感为该神经元最高情感时计分否则记为 0 强调领先幅度随机掩码作为对照保持相同稀疏度但均匀采样。

选择率 r 控制掩码稀疏与覆盖之间的关系成功集上限 c 控制估计稳定性较小的 r 更专一但可能漏掉分布式信号较大的 r 覆盖更全但可能引入非专一单元较小的 c 证据不足导致排序不稳较大的 c 在测试范围内更强更干净默认配置取 c 为 50 r 为 0.5% 作为紧凑性与效应可见性的折中后续实验围绕该点展开灵敏度分析。

### 增益放缩等四种干预如何作用于门控分支

干预均作用于已钩取层的激活门控向量仅改变选中维度的当前步取值其余维度与模型权重保持不变且发生在逐元素乘与输出投影之前增益放缩将选中维乘以 1 加 α 其中 α 不小于 0 本文通称放缩加性偏移在选中维加常数 α 与当前激活大小无关下限钳制取当前值与 α 的较大者保证不低于阈值置零关闭将选中维设为 0 用于检验必要性。

4 种方式的物理直觉不同放缩保留原始相对大小激活越强放大越多适合探测已有情感信号的方向偏移对所有选中单元施加相同推动可能抬高本不活跃的单元钳制只托底不封顶对高激活无额外作用置零直接移除贡献若情感实现变差则说明这些单元参与表达生成论文以放缩为主要探测手段其余方式用于对比强度参数因方式而异不宜跨方式直接比较数值。

推理与执行路径为分块自回归生成采用固定提示词模板要求逐词复述且只输出语音并使用确定性贪心解码干预在每个生成步施加无需改权重语言模型侧与下游合成模块分开考察原文披露了贪心解码与重采样设置未披露前瞻窗口缓存策略采样步数延迟实时率与完整显存开销因此部署层面的流式与时延结论无法从本文直接得出。

强度选择体现权衡适度放缩在提升目标情感匹配的同时保持词错误率接近基线自然度基本稳定输出仍像自然语音但可能出现语义漂移过强放缩大幅提升情感匹配但词错误率可超过 100% 原因是长幻觉或重复插入被计为错误自然度也略有下降论文明确 1.0 为使效应可见的探测强度内容重要时推荐 0.3 至 0.5 这一判断贯穿后续结果解读。

### 基线表现与神经元干预带来何种可测变化

论文在情感语音库上考察中性到目标情感的转换，源语句编号在各情感间平行，识别与开发共用已见说话人，测试则分为已见说话人的未见语句与完全未见说话人 2 部分。转换模型为 Qwen2.5-Omni-7B、MiniCPM-o 4.5 与 Kimi-Audio 3 个可生成语音的大音频语言模型，评判结合声学情感识别与语言模型评判，其中独立于神经元选择的评判用于验证相对变化。

#### 评测协议与数据划分

数据划分决定了泛化结论的边界，识别集取前段语句编号，开发集取中段语句编号，测试已见部分取后段语句编号，测试未见部分取全新说话人的全部语句编号，2 类测试均不与识别或开发共享说话人与语句编号组合。语句编号平行保证了词内容不泄漏，未见说话人更能检验跨说话人可控性。

| Speakers | S1–S6 | S7–S8 | S9–S10 | Total |
| --- | --- | --- | --- | --- |
| IDENTIFICATION | 001–200 (200) | – | – | 1200 |
| DEVELOPMENT | 201–250 (50) | 001–250 (250) | – | 800 |
| TEST-SEEN | 251–350 (100) | 251–350 (100) | – | 800 |
| TEST-UNSEEN | – | – | 001–350 (350) | 700 |

识别集共 1,200 句，开发集共 800 句，测试已见部分共 800 句，测试未见部分共 700 句。识别与开发阶段的说话人均出现在已见集合中，测试未见部分则使用 2 名全新说话人的 350 句，这种安排使已见测试检验未见语句的泛化，未见测试检验未见说话人的泛化。

#### 基线情感匹配与内容保真

基线表现呈现情感实现与内容保持的错位，3 个自动评判在原始录音上的准确率差异明显，声学评判远高于另 2 个评判，因此只能比较同一评判下干预与未干预的相对变化。下表汇总了原始录音准确率、平均情感匹配率与词错误率 3 组可核查数值。

| 评测内容 | 结果 |
| --- | --- |
| 500 句原始录音子集上 3 个评判准确率 | emotion2vec 大模型 97.6% 、 WavLM 50.6% 、 Qwen3-Omni-30B 47.4% |
| Qwen3 评判下 3 个模型平均情感匹配率 | Kimi-Audio 15.62% 、 Qwen2.5-Omni-7B 11.93% 、 MiniCPM-o 4.5 7.88% |
| 内容保持词错误率 | MiniCPM-o 4.5 2.95% 、 Kimi-Audio 2.82% 、 Qwen2.5-Omni-7B 19.00% |

3 个评判在原始录音上的准确率差异大，声学评判高达 97.6% 而另 2 个评判仅约一半，绝对匹配率不可跨评判比较。基线情感匹配率整体不高，语言模型评判下最高仅 15.62% 而内容保真则呈反向分布，2 个模型的词错误率不足 3% 而 Qwen2.5-Omni-7B 高达 19.00% 这正是需要双轴成功过滤的原因。

#### 选择器与强度的效应模式与人听验证

在默认配置下比较选择器， Qwen2.5-Omni-7B 上对比性边际与均值偏离的自效应与自交叉间隔最强，直接概率与熵方法较弱且专一性差，熵方法的非对角效应有时可与对角相当。 MiniCPM-o 4.5 在所有选择器下变化均在正负 0.5 个百分点内难以区分， Kimi-Audio 呈评判相关，直接概率在声学评判下自效应最大，对比性边际在语言模型评判下最大。情感增益常伴随内容代价而自然度基本稳定，说明输出仍自然但偏离指令内容。

为补充自动评判，人听偏好比较了基线与干预输出，每种情感各取 25 对，共 100 对，基线与干预来自相同源语音与指令，顺序随机且音量归一，听众不知条件，仅判断哪段更符合目标情感，另设难以判断选项。

[![原论文 Figure 7：Human listening evaluation under the default setting.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-7.png)

*论文图 7：20 名听众对 100 对基线与干预输出的情感匹配偏好红色胜浅色平深色负分段显示各情感胜率（原论文 Figure 7）。*

横轴为 0% 至 100% ，纵轴自上而下为愤怒、高兴、悲伤、惊讶与平均，红色胜段、浅色平段与深色负段堆叠且每行之和为 100% 。愤怒 54% 胜 14% 平 32% 负，高兴 69% 胜 10% 平 21% 负，悲伤 64% 胜 7% 平 29% 负，惊讶 60% 胜 14% 平 26% 负，平均 62% 胜 11% 平 27% 负。全部行胜段均长于负段，高兴增益最强，支持放缩带来可感知的情感偏移，但约 3 成负例说明并非每次干预都更优。

### 稀疏度样本量与模块位置如何改变控制效果

稀疏度与样本量的灵敏度揭示了信号的分布特性，选择率从 0.1% 增至 0.3% 与 0.5% 时对角自效应逐步增强且特异性更清晰，在 0.1% 下效应弱而稀疏符合欠选择直觉。当增至 1.0% 时对角进一步走强，例如悲伤掩码在悲伤目标上可达 2 位数百分点增益，但非对角变化也更可见，说明情感相关单元呈分布式而非超稀疏，测试范围内单调增强成立， 0.5% 作为紧凑与强度折中被保留。

成功集上限的趋势在人类筛选的 100 个样本内同样清晰，上限为 10 时自效应弱或缺失，至多约 1.9 个百分点，估计不稳。上限为 20 时愤怒与悲伤自效应升至约 5.3 与 4.7 个百分点，但非对角可达约 1.9 个百分点。上限为 100 时自效应进一步升至约 8.3 与 7.7 个百分点，而所有非对角均低于 1 个百分点，表明更多合格证据同时提升强度与纯净度，高兴与惊讶在各上限下仍接近零，与其信号较弱一致。

干预方式对比支持放缩的默认地位，加性偏移与下限钳制可产生部分目标情感效应，但不能在各情感上一致产生正向对角效应。置零关闭的对角持续为负，抑制非目标激活不足以诱导表达变化，反而损害目标实现，从必要性角度佐证了选中单元的功能相关性，而非任意扰动带来的退化。

为考察人工与自动筛选的一致性，下表比较了人类与情感识别筛选所得集合的相似度，行表示 4 种情感与平均，列表示交并比、直接匹配率与层分布散度，数值越大表示重叠越高，散度越小表示层分布越接近。该比较有助于判断不同监督是否选中相同单元，以及层分布是否稳定，为后续控制集合的稳健性提供依据。

| Emotion | Jaccard | Direct Match | JSD |
| --- | --- | --- | --- |
| Angry | 0.217 | 35.71% | 0.009 |
| Happy | 0.075 | 13.95% | 0.040 |
| Sad | 0.109 | 19.57% | 0.010 |
| Surprise | 0.071 | 13.27% | 0.025 |
| Average | 0.118 | 20.63% | 0.021 |

表中愤怒一致性最高，交并比为 0.217 直接匹配率为 35.71% 散度仅为 0.009 高兴与惊讶重叠较低，平均散度为 0.021 表明具体单元部分不同但层分布高度相似。人类筛选的对比性集合在保持正向自效应与有限交叉的同时明显降低词错误率增量，说明人工更倾向保留内容忠实样本，得到更保守但稳健的控制集合。

为定位可干预信号所在的层与模块，可观察 3 模型解码器各层选中计数的热图，早期层深蓝稀少，中后段明显变亮。 Qwen2.5-Omni-7B 聚集于约 11 至 15 层， MiniCPM-o 4.5 分布更散但后半仍占优， Kimi-Audio 在 19 至 22 层及 26 层出现亮黄峰值，该分布提示语言模型中后段更具可操作性。

[![原论文 Figure 10：Layer-wise distribution of ConActidentified ESNs across three LALMs (r=0.5%).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-9.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/197b3432d98e/figure-9.png)

*论文图 9：三种模型中对比性选择所得神经元在解码器各层各情感的计数分布深色少亮黄色多（原论文 Figure 10）。*

三幅热图共享 0 至 300 色标，深蓝为少，亮黄为多，数值表示选中计数而非效应大小，横轴均为 4 种情感，纵轴 Qwen 与 Kimi 为 0 至 27 层， MiniCPM 为 0 至 36 层。 Qwen 高兴与惊讶在中段最亮， Kimi 悲伤在 20 层与愤怒高兴在 26 层最亮，早期 0 至 5 层几乎全暗。对下游合成模块施加相同流程时自交叉间隔接近零或为负，语言模型侧文本算出的词错误率不受合成侧影响，自然度仅供完整性参考，结论依据情感列，说明可操作单元更在语言模型解码器而非合成器。

### 训练无关控制的适用边界与复现核对

结论成立依赖若干具体前提与代价任务仅覆盖中性向高兴愤怒悲伤惊讶 4 种目标情感的转换未验证情感之间互转或更细粒度强度控制基线情感匹配率本身不高效应为相对提升而非绝对高准确率且高兴在自动指标上持续微弱评测器中声学模型可能见过情感语音库绝对值需谨慎本文依靠相同语句相同提示与相同协议下的干预与未干预相对比较并以独立声学评测器语言模型评测器与人听三方印证单一声学评测器的高分不能单独作为证据。

未验证的部署条件较多原文未披露帧长步长码率通道维度前瞻延迟缓存策略与实时率流式因果与低延迟场景下的稳定性未知计算方面含预研与调试总耗约 1,846 A100 小时与 1,146 H100 小时仅复现报告实验约需 1,200 A100 小时单模型约需 40 GB 至 80 GB 显存代码与模型链接在正文给出且第三方检查显示可达但本次证据未确认仓库归属与读写权限复现需核对代码是否可运行权重是否提供下载数据许可是否允许商用三件事不可将链接可达等同于作者已开源可直接运行。

工程选型上若内容保真重要应采用对比性边际选择 0.5% 选择率 50 个成功样本与 0.3 至 0.5 放缩强度并在语言模型解码器中后段实施干预避免在合成模块上消耗算力若需更稳健的跨说话人控制应扩大识别数据的说话人多样性并引入人工筛选以降低语义漂移有试听条件时可对照基线与干预样本聆听愤怒与悲伤的表达差异注意约 30% 样本可能无改善或更差不宜期待每次干预都成功。

局限还包括评估维度集中于情感匹配词错误率与自然度未系统评测音色保持韵律自然度细分与长时一致性人类评估为 20 名英语熟练听众的 100 对偏好规模有限且未报告置信区间跨语言与跨文化泛化未经检验总体而言本文提供的是干预证据而非被动相关证明紧凑神经元子集可被利用于推理时情感转向但适度转向与内容保持之间的权衡模型与情感相关的异质性以及合成侧无效的定位结论共同划定了当前训练无关控制的可操作边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：生成语音统一重采样至 16 kHz 源为情感语音库英语子集帧长步长码率通道维度原文未披露干预在解码侧前馈门控分支逐生成步施加
- **训练与评测数据**：情感语音库英语 10 名说话人每人每种情感 350 句平行语料识别集 1,200 句开发集 800 句已见测试 800 句未见测试 700 句评测器在 500 句原始录音子集校准
- **算力与训练耗时**：共享集群 NVIDIA A100 与 H100 各至多 8 卡总耗约 1,846 A100 小时与 1,146 H100 小时单模型约需 40 GB 至 80 GB 显存仅复现报告实验约需 1,200 A100 小时
- **核心超参数与配置**：默认对比性选择率 0.5% 成功集上限 50 增益放缩强度 1.0 为探测强度内容保持推荐 0.3 至 0.5 筛选阈值词错误率 0.15 字错误率 0.10 相似比 0.85 贪心解码温度为 0
- **推理速度与部署开销**：原文未披露延迟吞吐与实时率干预不改权重但需记录激活自然度以 UTMOS 评估基本稳定过强放缩会大幅抬高词错误率
- **开源产物与协议状态**：论文正文给出代码链接与六个模型评测器链接第三方检查显示可达归属未确认为作者仓库附录含提示词模板与人力标注说明
- **附录与补充材料要点**：附录给出资源模型来源提示词模板人力人口统计与双重标注流程人类与自动筛选集合层分布散度平均 0.021 另有强度与层分布热图许可遵循原数据与模型条款

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.3/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.97`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.97/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.97.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.97`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出双目标成功过滤加对比间隔选择器与门控增益干预的免训练因果操控流水并给出完整记录与干预公式。

- 核心优势：在公开ESD双划分上以三评测器对比四种选择器与等稀疏随机对照，ConAct自效应与自交叉间隔最强且附强度权衡。

- 核心优势：20名听音人共100对基线与干预配对盲测随机排序并做音量归一化，平均胜平负率为62%与11%与27%。

- 主要短板：内容保持依赖语言模型输出解码文本代理且明确未独立验证波形实际实现的词序列，核心度量假设存在脱节。

- 主要短板：快乐与惊讶在各样本量下增益弱且未见说话人区间包含零，合成侧Talker结论仅在Qwen上验证泛化不均。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
