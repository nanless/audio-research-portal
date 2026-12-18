---
title: "How Synthetic Sounds Steer Chain-of-Thought in Large Audio-Language Models"
date: 2026-12-17
draft: false
tags: [音频系统攻击与防御, 音频大模型, 激活因果干预, 进化优化, 可解释性]
categories: [论文速递]
description: "在冻结的大音频—语言模型中，同一模型—提示设置共用的一段 1 s 合成声可在无文字推理提示时把思维链率最多提高 22.96 个百分点、准确率最多提高 7.00 个百分点，并在四个被干预设置中得到沿末层指令方向的直接干预支持，在多数显著设置中显示首个响应词元的传导；但效果依赖模型、提示格式与音频位置，准确率贡献份额（Accuracy Share）只指直接作答转为显式思维链的项目对显著准确率增益的贡献，不等于总体准确率占比。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.25904"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "合成声如何引导大音频—语言模型的思维链"
paper_digest_original_title: "How Synthetic Sounds Steer Chain-of-Thought in Large Audio-Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.25904v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.25904v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.25904v1.pdf"
paper_digest_version_manifest_sha256: "20dd494e6512805c8a7fe11a1e61688a789c525832a7bdc4d3dc48981a7e469b"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"method","id":"method.evolutionary-optimization","label":"进化优化"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"}]
paper_digest_primary_method: "激活因果干预"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在冻结的大音频—语言模型中，同一模型—提示设置共用的一段 1 s 合成声可在无文字推理提示时把思维链率最多提高 22.96 个百分点、准确率最多提高 7.00 个百分点，并在四个被干预设置中得到沿末层指令方向的直接干预支持，在多数显著设置中显示首个响应词元的传导；但效果依赖模型、提示格式与音频位置，准确率贡献份额（Accuracy Share）只指直接作答转为显式思维链的项目对显著准确率增益的贡献，不等于总体准确率占比。"
paper_digest_reader_sections: [{"heading":"无关非语音为何能改变显式推理","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定候选筛选与 1 秒音频端到端路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"末提示位置的共享方向与首词元闸门","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"留出表现、首词元传导与因果方向","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"方向引导搜索的收益、失效与位置边界","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"论文评价、部署边界与复现条件","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Xiutian Zhao"},{"affiliations":["HHMI Janelia Research Campus, USA"],"name":"Fengtong Du"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Ismail Rasim Ulgen"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Aurosweta Mahapatra"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Philipp Koehn"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA"],"name":"Berrak Sisman"}]
paper_digest_abstract_sha256: "0b27203118b503c8ccea0b395ace133b03a7007113765ed0ed62ba5678bf3a26"
paper_digest_sidecars: {"citation.bib":{"sha256":"1082d6e532f33389f7888a6fb50891e5930b9a9083aea6ed2430e4bf253227e5","url":"/audio-research-portal/client/papers/2026-12-17/2612-25904/citation.bib"},"citation.json":{"sha256":"f85d7a14da87d37012ed6e263b717c870d045343d0a19a82689e97ac0a113256","url":"/audio-research-portal/client/papers/2026-12-17/2612-25904/citation.json"},"citation.ris":{"sha256":"ca1c39902a7a7cb679706335ecf1794ac256acac822b32250dc30fb2feeb7ceb","url":"/audio-research-portal/client/papers/2026-12-17/2612-25904/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5ac4f3efcb63cdbc98092cc767e54b69dd12544e616e24799e6097c7529e6b95","url":"/audio-research-portal/client/papers/2026-12-17/2612-25904/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "427c7c526290c6e970f8a0fbb7352c84b2e492876dc6d5ecb659af6f37d0968c"
paper_digest_api_reader_plan_sha256: "475ec7d40dce2bdabe10fc74946d59b95f82d34feb9161a7e537d473e1d58aa0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e1d98217c1f8039cde6734e87ee38758108dae6842915a08d149186d6c9d7e02"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9614c7e12ee5645e0886dc84a71f349b6d4c7ac22ef570889c7d1e6dbcf8ccbd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "95b90edd316256f1d78e43a2eb8abe4ea508a20121cebd0502441d8c4961b62e"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5d6a806b53185d444cb902b2e0ce074d23317e448f013b3dacfc7e5a81367bed"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 合成声如何引导大音频—语言模型的思维链

> 英文题目：*[How Synthetic Sounds Steer Chain-of-Thought in Large Audio-Language Models](https://arxiv.org/abs/2612.25904v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[进化优化](/audio-research-portal/papers/?concept=method.evolutionary-optimization)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 8.0/10 | 技术严谨 7.9/10 | 实验充分 8.2/10 | 清晰度 7.1/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Xiutian Zhao：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Fengtong Du：HHMI Janelia Research Campus, USA
- Ismail Rasim Ulgen：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Aurosweta Mahapatra：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Philipp Koehn：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA
- Berrak Sisman：Center for Language and Speech Processing (CLSP), Johns Hopkins University, USA

## 📌 核心摘要

**问题与瓶颈：** 大音频—语言模型（large audio-language models, LALMs）需要在同一序列中处理文本问题与声音输入，但已有工作主要把无关非语音音频视为退化源或攻击载体，关注其如何压低文本任务准确率和稳定性。本文反向后追问：没有文字推理提示时，同一段 1 秒非语音声能否恢复、增强甚至主动抑制显式思维链（chain-of-thought, CoT）生成。

**核心思路与方法架构：** 作者冻结 10 个开放权重 LALM，在文本问题前统一放置 1 秒合成非语音声，并以走过同一音频通路、位置相同的数字静音以及纯文本提示作参照；在 26 个 BIG-Bench Hard 子任务、两种主提示下，从 96 个覆盖 12 类声学结构的候选声中选择共用的目标声音。CoT 率衡量回答最终答案前是否写出至少一个与答案相连的中间步骤，准确率衡量最终答案是否正确，二者由 Qwen3-8B 判定和抽取，并经人工标注与第二模型核对。机制部分比较文本 CoT 指令在末段残差流中形成的方向与声音造成的隐藏状态偏移，配合首个响应词元交换、隐藏状态向量加减以及协方差矩阵自适应进化策略（covariance matrix adaptation evolution strategy, CMA-ES）进行验证和声音设计。

**关键实验与核心代价：** 在留出集，1 秒静音相对纯文本提示在 9/12 个模型—提示设置中降低 CoT 率，Gemma-4-12B 在 P1 下从 80.58% 降到 21.19%，最大降幅为 59.39 个百分点。相对数字静音，按 CoT 率筛选的声音在 10/12 个设置经 Holm 校正显著提高 CoT 率，最高提高 22.96 个百分点，其中 P1 的全部 6 个设置和 P2 的 4/6 个设置有效；该声音相对静音还在 7/12 个设置显著提高准确率 2.67 至 7.00 个百分点，无显著下降。在声音提高准确率的设置中，被声音从直接作答切换为思维链的题目对准确率增益的贡献占比为 85.4% 至 107.1%（其他题目准确率下降时该占比可超过 100%），Gemma-4-E4B 在 P2 下为 60.0%。首响应词元交换可在多数已覆盖增益中移除或重新诱出大部分效果。在四个被干预设置中，声音位移与文字指令方向的平均余弦为 0.283 至 0.517；把按声音位移范数缩放的指令方向加入时，Gemma-4-12B 在 P1 下可诱发 97% 至 100% 的声效，减去该方向则可移除 93% 至 105%。只依赖前向传播的方向评分在完成分析的 8 个有效设置中实现 40/40 次搜索成功，在 6/8 个设置中五次搜索均值超过原筛选声 0.55 至 7.97 个百分点；每次搜索需 30 轮、每轮评估 16 个候选，全部实验账面约 2,400 GPU 小时，原文未报告实际推理时延或实时因子。

**适用边界与深读导览：** 证据限于 1 秒合成非语音声、文本问题、两种主提示和贪心解码；把声音放到问题之后时，所测 3 个设置均降低 CoT 率，声音效果还随模型、提示和放置位置变化。较长声音、结构化音乐和自然场景录音尚未覆盖，反向目标则能合成主动关闭推理的声音。CoT 率测的是回复中写出的推理及经核验的判定结果，内部结论仅是部分共享的末段方向，并非完整回路。下文值得重点核查行为筛选、首词元交换、隐藏状态干预、方向引导搜索及跨数据集与鲁棒性边界之间的对应关系。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 无关非语音为何能改变显式推理

大音频—语言模型同时接收声音和文本时，无关的非语音往往被当作干扰。原文先展示一个反直觉入口：即使输入 1 s 数字静音，只要它经过模型的同一音频通路，模型对纯文本题的显式推理也会改变；在多数有提升余量的设置里，静音压低思维链率，使模型更愿意直接给出答案。论文因此追问，与语言内容和声音事件识别均无关的短声，能否反过来恢复或开启显式思维链。

这里把“思维链率” 与“准确率” 分开：前者是响应在最终答案前写出至少一个与答案相连的中间步骤的比例，后者是最终答案正确的比例。这样分开有必要，因为写出步骤与计算正确、理由忠实反映内部计算属于不同层面；原文关心的是模型是否显式展开推理，同时用准确率检验这种显式化是否伴随任务收益。为区分“解释文本” 与“机制”，后续还用首个响应词元、残差方向和直接干预来检验因果作用。

核心实验使用 26 个 BBH 子任务、10 个开放权重模型和两套不带推理指令的提示；同一模型—提示设置下，所有题目共享同一段 1 s 非语音声。声音先在开发题上从固定候选中筛选，再在留出题上复核；模型参数全程冻结，采用零权重更新的推理设置。核心实验关注一个跨模态输入如何改变文本题的显式推理决策；声音只作为调节条件。

### 固定候选筛选与 1 秒音频端到端路径

实验先冻结全部模型参数，并保留各模型聊天模板自带的默认系统提示；音频位于用户题目前，题面文本是该用户轮的全部内容。八套提示中，P1 只规定答案格式，P2 在问题后接“Answer:” 且不附推理指令；二者分别来自“仅指定格式” 和“无指令” 两类，并在该类中拥有最低的静音思维链率，从而留出观察空间。参考条件是经同一通路送入的 1 s 数字静音，同时报告纯文本条件以显示音频输入自身的代价。

#### 从 1 秒波形到首个输出词元

全部候选声和最终选定声都是 1 s、16 kHz、单声道波形，即 16,000 个采样点；先加 5 ms 升余弦渐变，再均方根归一化到 0.05，并保证每个峰值低于满量程的 0.99。96 个候选分属 12 类，覆盖平稳频谱基元、时间与频谱时间调制、语音包络控制以及音调序列和连续性错觉对照。数字静音也占 1 s，并走同一音频通路；Voxtral-Small 的处理器会把包括静音在内的音频补齐到 30 s，因此其位置数需按音频时长分别换算。

以那道对象计数题作为贯穿样本，题干列出家具与电器共 16 件，正确答案是 16。对 Gemma-4-12B 而言，1 s 波形采用无独立音频编码器的处理：切成 25 个 40 ms 帧（25 帧/秒），每帧缩放到单位均方根后线性映射为 25 个解码器输入位置，放在题面前；同长度的静音在这 25 个位置上是零向量。文本按聊天模板分词后与这些位置汇合，模型输出词表对数几率并贪心解码，最多 2,048 个词元。原文仅披露上述波形与映射信息；隐藏宽度、线性映射矩阵维度、该题具体词元数或精确张量形状未披露。

![原论文 Figure 1：An object counting example for Gemma-4- 12B under P1 (a held-out item; responses shortened)…](/audio-research-portal/images/papers/2612.25904/figure-1-066d23f4ab4c5167.png)

*论文图 1：同一对象计数题在 Gemma-4-12B、P1 下经受纯文本、1 s 静音与选定 1 s 合成声的三条路径对比（原论文 Figure 1）。*

该示例在 Gemma-4-12B、P1 与留出题条件下比较 3 条路径：纯文本时先求总数再答 16，静音时改为直接答 15，选定 1 s 合成声又把“先算再答” 恢复，仍答 16。示意图中的“音频前端” 在 Gemma-4-12B 实例中即为上述无编码器的 40 ms 帧线性映射；3 种条件共享同一文本题面与答案格式，差异集中在音频位置。

其他模型采用不同形状的音频前端：它们有 12 至 32 层不等的音频前端，经编码或特征处理后每秒给出约 10 至 25 个解码器输入位置；Kimi-Audio 还把离散语义词元加到 Whisper 特征上，但码本大小与特征维度原文未披露。声音与文字在模型输入序列汇合；输出端采用直接生成，外部资料检索未参与。整段音频和问题先完成前向预填充，再逐词元贪心生成；分块流式、前瞻窗口或缓存策略的细节未报告。

#### 资格判据与留出检验

每个 BBH 子任务按随机种子 0 分成 20% 余量集、30% 开发集和 50% 留出集，共 1,252、1,877、3,129 个题；另有 3 个金答案不在选项中的题被剔除。要在某模型—提示下进入主分析，至少 4 个子任务须同时具备两种余量：静音思维链率不超过 80%，文本思维链指令把它提高至少 15 个百分点并至少达到 70%；准确率方面，两种条件中较好的准确率须高于随机水平（一侧二项检验 p < 0.05，再按双侧校正），且至少 20%，同时静音准确率不超过 85%。两种条件截断响应均不得超过 5%。下表列出各模型在两套提示下的可用余量和兼有子任务数。

| Model | P1 | P2 |
| --- | --- | --- |
| Qwen2.5-Omni | 21 / 22 / 18 | 11 / 24 / 10 |
| Qwen3-Omni | 16 / 10 / 10 | 4 / 3 / 1 |
| Gemma-4-12B | 8 / 9 / 5 | 10 / 9 / 6 |
| Gemma-4-E4B | 3 / 16 / 2 | 14 / 10 / 7 |
| Phi-4-MM | 15 / 18 / 11 | 3 / 14 / 3 |
| Voxtral-Small | 15 / 19 / 12 | 7 / 15 / 6 |
| Kimi-Audio | 9 / 20 / 9 | 3 / 4 / 3 |
| MiniCPM-o | 0 / 8 / 0 | 22 / 19 / 19 |
| MOSS-Audio | 0 / 16 / 0 | 15 / 23 / 14 |
| Audio Flamingo 3 | 1 / 13 / 1 | 2 / 11 / 0 |

表中每个三元组依次表示思维链余量、准确率余量和两者兼有的子任务数。Audio Flamingo 3 在两套提示下分别只有 1/13/1 和 2/11/0 个兼有子任务，低于至少 4 个的门槛，和正文所述其思维链率最多 8.2% 相呼应；Kimi-Audio 在 P2 只有 3/4/3，MOSS-Audio 与 MiniCPM-o 在 P1 分别为 0/16/0 和 0/8/0，也低于门槛。表中数字是资格计数，应与效果量以及准确率或思维链率区分。

开发集筛选在每个合格设置上运行 98 种条件：无音频、数字静音和 96 个候选声。估计量先在子任务内做 10,000 次配对项目自助抽样，再把子任务等权平均；选择规则取思维链率相对静音的一侧 95% 下界最高者，准确率规则同理取准确率下界最高者。留出检验在每个提示下组成 12 个一侧假设（6 个模型 × 2 条规则），用霍尔姆校正把族错率控制在 0.05；思维链选定声的准确率作次要检验，并在每套提示的 6 个模型上做双侧霍尔姆校正。

选出的声音还需满足：显式给答案的响应占比相对静音的下降不超过 5 个百分点，截断率不超过 5%，且比静音条件最多高 2 个百分点；若无人满足才放宽到 10 个百分点、10% 和 5 个百分点，但原文说 28 次选择均未触发放宽。筛选和最终检验均采用冻结权重的评估流程：声音在固定候选库中按开发集统计量选择，方向引导搜索只使用前向评分。

### 末提示位置的共享方向与首词元闸门

内部读数取最后提示位置、首个响应词元产生之前的残差流。先在 100 个留出题的 A 半上构造指令方向：静音加文本思维链指令时的平均状态，减去静音时的平均状态；再在另外 100 个题的 B 半上量声音相对静音造成的平均位移。若声音只是沿“是否展开推理” 的共同方向推动模型，两者应当在后半网络层有正余弦。原文在四个被干预设置中观察到这一模式，后半层平均余弦为正，白噪声的同一读数接近零或为负。

方向读数还须与行为对齐。原文用文本指令的内容方向、等长度阅读指令方向和与纯文本方向正交的分量做对照，发现有效声音同时接近“从静音回到纯文本” 的方向，并沿指令内容方向移动；这表明其作用超出补偿音频存在。分析识别一个共享方向，完整回路仍需后续刻画。该分析采用无梯度更新的读数；方向由两组均值状态构造，声音位移由前向激活测出，二者都依赖能读取隐藏状态。

行为上，变化主要被首个响应词元截获。10 个显著思维链增益中，有 7 个设置的首个词变化至少解释 80% 的增益；在覆盖的 8 个增益里，交换静音与声音条件的首个词元可在 6 个设置中移除或诱导 98.5% 至 102.0% 的效果，Voxtral-Small 在 P2 下为 69.7% 和 88.4%。Gemma-4-12B 在 P2 是例外：首词不变，增益落在第二个词元附近，说明“首词元闸门” 在这一设置上让位于第二个词元附近。

### 留出表现、首词元传导与因果方向

留出评测只使用每个合格模型—提示设置所纳入的子任务题。每个效应的估计仍在子任务内做 10,000 次配对项目自助抽样，再把子任务等权；跨模型汇总时每个模型等权，因此局部题量大的子任务不会淹没小题。主族是各提示下 12 个一侧假设，霍尔姆校正设在 0.05；准确率区间为双侧，显著性另按提示内 6 个模型校正。

判定与抽取也做了核验：思维链判定器在 480 条留出响应上与 2 位人工标注者的最终裁定达到科恩 κ 系数 0.886，另一模型家族判官在 893 条上为 0.956；答案抽取器在 792 条开发响应中有 42 条与规则解析器不一致，2 位标注者在其中 38 条支持抽取器。这里的人工标注针对响应标签与最终答案，声音听感或自然度测试属于另一类评估。

#### 主要留出结果

结果图把每个模型—提示设置画成两条区间轨道：上路从纯文本到静音，下路从静音到思维链选定声；红色短刻线给出静音加文本思维链指令的参照。左侧是思维链率，右侧是准确率；实心圆表示霍尔姆校正后显著，空心圆表示不显著。参数量、输出预算和解码方式在各条件间相同，比较差异只来自音频输入或有无指令。

![原论文 Figure 2：CoT rate and accuracy under the text-only prompt, silence and the CoT-selected sound (held-out…](/audio-research-portal/images/papers/2612.25904/figure-2-04578b079ee6a1f9.png)

*论文图 2：留出项目中纯文本、静音与思维链选定声的思维链率和准确率区间，含文本推理指令参照与显著性标记（原论文 Figure 2）。*

在 12 个测试设置中，静音相对纯文本压低 9 个设置的思维链率，最大降幅是 Gemma-4-12B 在 P1 下 59.39 个百分点。思维链选定声则在 10 个设置中显著提高思维链率：P1 的 6 个模型全部成立，P2 为 6 个中的 4 个，最大增益为 Qwen3-Omni 在 P1 的 22.96 个百分点，且有 8 个设置超过 5 个百分点。

准确率一侧更克制：思维链选定声在 12 个设置中的 7 个提高准确率，幅度为 2.67 至 7.00 个百分点，且没有任何设置显著下降；最高是 Voxtral-Small 在 P1 的 7.00 个百分点，Gemma-4-12B 在 P2 的 −1.2 个百分点只是未显著负值。相对于纯文本，声音让 10 个显著思维链增益中的 6 个高于纯文本、1 个回到纯文本，7 个显著准确率增益中有 4 个最终高于纯文本准确率，因此其效果超出撤销音频通路的损失。

增益来自被声音切入推理的项目。比如 Qwen3-Omni 在 P1 下，GSM8K 迁移集的思维链率由 77.94% 升至 98.94%，准确率由 89.54% 升至 95.15%；五个外部迁移集上，声音提高准确率的设置数均多于降低准确率的设置数，思维链率则在四个迁移集上如此。全部 26 个子任务上，同批选定声仍在 10/12 个设置提高思维链率、8 个设置提高准确率；这一扩展描述与主检验的资格子集不同，二者分母需分别使用。

#### 首词元传导与准确率贡献份额

把行为拆到首个词元与项目流向，可以看清增益如何穿过模型。下表列出每个设置的首词份额、直接作答转思维链（D→C）和反向转变（C→D）的百分点变化，以及准确率中由 D→C 项目贡献的部分。原文把最后一列定义为显著准确率增益的贡献份额（Accuracy Share），不是总体准确率中推理项目的占比；短横线表示该准确率变化未达显著增益，应与零值区分。

| Prompt | Model | Reasoning First-word share (%) | Reasoning D→C | C→D | Accuracy D→C items | Accuracy Share (%) |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | Qwen2.5-Omni | 98.3 | 17.21 | 0.09 | +2.71 | 85.4 |
|  | Qwen3-Omni | 98.8 | 22.96 | 0.00 | +6.64 | 100.8 |
|  | Gemma-4-12B | 97.8 | 22.28 | 0.32 | +3.20 | 90.9 |
|  | Phi-4-MM | 100.4 | 12.07 | 0.22 | +1.82 | – |
|  | Voxtral-Small | 78.0 | 13.15 | 3.00 | +6.60 | 94.3 |
|  | Kimi-Audio | 100.0 | 4.44 | 0.00 | +0.62 | – |
| P2 | Qwen2.5-Omni | −23.2 | 4.64 | 3.36 | +0.32 | – |
|  | Gemma-4-12B | −3.0 | 6.03 | 2.00 | −0.13 | – |
|  | Gemma-4-E4B | 83.6 | 1.71 | 0.58 | +1.60 | 60.0 |
|  | MiniCPM-o | 101.2 | 12.14 | 0.06 | +4.73 | 102.8 |
|  | MOSS-Audio | 97.2 | 7.91 | 0.23 | +5.57 | 107.1 |
|  | Voxtral-Small | 69.5 | 20.79 | 1.47 | +0.76 | – |

表内首词份额可以接近或超过 100%，也可能为负。P1 的六个设置中，Qwen3-Omni 为 98.8%、Gemma-4-12B 为 97.8%、Qwen2.5-Omni 为 98.3%，都与首词承载主要变化的叙述一致；P2 的 Qwen2.5-Omni 为 −23.2%，Gemma-4-12B 为 −3.0%，提示首词口径存在设置差异，需结合具体设置解读。D→C 列均大于 C→D 列，说明多数流转是从直接作答转向显式推理，反向流转较小。准确率贡献份额从 Gemma-4-E4B 的 60.0% 到 MOSS-Audio 的 107.1%，超过 100% 是原文允许的其他项目同时失分所致；准确率 D→C 项目列只有 Gemma-4-12B 的 P2 为 −0.13，其余显著增益均为正。

#### 指令方向读数与直接向量干预

为检查声音是否接近文本指令所利用的方向，原文在 7 个模型的 10 个设置里读取后半网络的残差流，并在两半题之间交叉构造方向与位移。图中只展示四个能够被向量干预的设置：上排曲线是逐层余弦，阴影为后半网络；下排是 96 个候选声在选定层的投影与开发集思维链增益的散点，大圆点为思维链选定声。

![原论文 Figure 3：Hidden-state shifts relative to the text CoT instruction’s direction.](/audio-research-portal/images/papers/2612.25904/figure-3-2b11d482b41085d7.png)

*论文图 3：四个被干预设置后半网络的指令方向余弦，以及 96 个候选声投影与开发集思维链增益的散点（原论文 Figure 3）。*

余弦子图中，蓝色声音曲线在阴影区上升，4 例的均值落在 0.283 至 0.517，灰色白噪声多在零附近或为负；Gemma-4-12B 约在 0.5 附近形成峰值，Qwen2.5-Omni 最高超过 0.5，Qwen3-Omni 与 MiniCPM-o 也保持正值。散点子图的斯皮尔曼相关依次为 0.91、0.98、0.89、0.84，对应层 37、26、45、28，说明只看前向投影就能排序候选声；其余六个设置中，层间正对齐并不普遍，图形只覆盖四个被干预设置。

对这四个被干预设置，原文进一步在三个后层位置、最后提示位置及每个生成位置把向量加到静音条件，或从声音条件中减去，并比较控制位移和声音位移沿指令方向、正交方向的分量。下表给出相对声音自身思维链增益的注入或移除份额，单位是百分比；超过 100% 意味着干预造成的变动还超过了声音自身的增益，各行范围来自三层。

| Setting | Silence + Instr. | Silence + Control | Instr. | Sound − Along | Orth. |
| --- | --- | --- | --- | --- | --- |
| Gemma-4-12B P1 | 97–100 | 14 | 93–105 | 55–67 | −6 to 9 |
| Qwen2.5-Omni P1 | 65–75 | 44 | 79–101 | 60 | 13–20 |
| Qwen3-Omni P1 | 49–59 | 0 | 72–88 | 26–35 | 15–28 |
| MiniCPM-o P2 | 27–38 | 0 | 38–56 | 17–31 | 17–24 |

Gemma-4-12B 在 P1 下加入指令方向的份额为 97% 至 100%，减去指令方向可移除 93% 至 105%，沿指令分量可移除 55% 至 67%，正交分量仅为 −6% 至 9%；Qwen2.5-Omni 的对应加入、移除和沿分量分别为 65% 至 75%、79% 至 101% 和 60%，但最大控制份额达 44%。Qwen3-Omni 与 MiniCPM-o 的移除份额分别为 72% 至 88% 和 38% 至 56%，控制列均为 0%；四行正交份额都低于对应沿方向份额的上限。控制总体存在非零项，Qwen2.5-Omni 的 44% 提醒控制分量需要单独解释；原文说三项控制中只有该设置的白噪声控制显著。

### 方向引导搜索的收益、失效与位置边界

只靠 96 个固定候选还受波形覆盖面限制。原文发现，同一模型—提示设置内的 96 声剖面稳定性中位数为 0.974，但不同模型在同一提示下校正可靠性衰减后的相关平均只有 −0.037，同一模型的两套提示也只有 0.164；波形与模型和提示强绑定。于是把内部方向当作评分函数，用不依赖梯度的 CMA-ES（协方差矩阵自适应进化策略）直接合成声音：11 个声学参数、30 轮、每轮 16 个样本、5 个随机起点，只读取 100 个开发题的前向激活；响应生成、思维链标签与留出题均未参与。

搜索声谱空间由调制谐波音与带限调制噪声构成，评分是声音相对静音的残差位移在指令方向上逐层归一化后的均值，候选库只提供标准差尺度。若 Silero 语音活动检测的最大帧概率达到或超过 0.5，则把该声判为不合格并施加惩罚；最终每个起点返回评估过的最高分声音。这里执行的是声学参数的迭代搜索，模型权重保持冻结；反向搜索通过取反目标符号实现，与时间轴反向采样不同。

#### 成功、失败与反向目标

下图按八个存在显著思维链选定声的设置排成行。左栏把五次搜索的随机起点、空间随机声带、最佳搜索声与思维链选定声并排；中栏给出指令、内容、阅读和反方向目标下的搜索声，以及等长度阅读指令的打字提示；右栏是搜索分数与留出增益的等级相关。横轴统一是相对静音思维链率变化（百分点），但中栏的打字指令另在图外缩放。

![原论文 Figure 4：Direction-guided search per setting.](/audio-research-portal/images/papers/2612.25904/figure-4-cdbdee92fbca3928.png)

*论文图 4：八个有效设置的方向引导搜索：候选声效果、不同目标方向以及评分与留出增益的斯皮尔曼相关（原论文 Figure 4）。*

左侧子图 (a) 中，八行共 40 个搜索声在留出题全部显著，增益为 3.71 至 40.23 个百分点；Gemma-4-12B 在 P1 下一个蓝点约 +40 个百分点，是可见最高值，明显高于该行约 +22 的选定声短柱。八行中有六行五次搜索的均值高于原选定声，差值为 0.55 至 7.97 个百分点，且 95% 区间高于零；另有 38/40 个搜索声优于各自随机起点。相近的随机空间声总体低于搜索声 8.48 至 27.17 个百分点，说明空间随机声本身不足以产生该效果。

中间子图 (b) 区分目标方向。内容方向在八行都提高思维链率，40 次中有 39 次显著，均值与直接指令方向搜索声相差不超过 4.75 个百分点；阅读方向基本追随该指令自身效果，Phi-4-MM 的阅读指令本身降低思维链率，搜索声也随之为负。反向目标在 Gemma-4-12B 的 P1 把思维链率从 21.19% 压到 0.00% 至 1.94%，在 Qwen2.5-Omni 的 P1 最多压低 5.72 个百分点。图中文字思维链指令自身高于声音区间 58.24 至 98.72 个百分点，位于横轴之外，应按图注单独缩放阅读。

右侧子图 (c) 的评分与留出增益在每行覆盖 16 至 23 个已运行声音，八个设置的平均斯皮尔曼相关为 0.656，95% 区间为 0.494 至 0.755；部分行的区间跨零，图中 Phi-4-MM 与 Voxtral-Small 在 P1 的区间跨零并画成灰色。总体上，前向评分能挑出最佳声并排序部分候选声；这种排序能力在隐藏状态读取失误或方向对齐失败的设置会减弱。

#### 为何会失效以及边界在哪里

方向读数失败时搜索仍可能成功。Gemma-4-12B 在 P2 没有任何层与指令方向正对齐，15 次搜索仍全部提高思维链率；Voxtral-Small 在 P1 的对齐不超过白噪声，Phi-4-MM 的隐藏状态运行只在大约三分之一的题上复现生成首词元，但它们的搜索声仍可有效。反过来，在 Qwen2.5-Omni 与 Gemma-4-E4B 的 P2 这两个思维链选定声本来不显著、且搜索评分仅 7 个可测声的设置里，10 次搜索只有 1 次有效。因此方向评分是有用的低维先验，仍需结合具体设置判断。

边界检查显示效果与条件强绑定。除被选的提示外，另外七套提示的 84 个声—提示对中，提高 42 个、降低 19 个，约为 2 倍，同时符号随提示变化；把音频放到题目之后时，三个测试设置都降低思维链率。时长从 0.5 至 3 s 重新合成时，四个测试声在各时长都保持显著，但缩到 0.25 s 时只剩三个；8 位 μ 律编码会使 Gemma-4-12B 在 P1 的增益从 +21.96 变成 −1.21 个百分点，而时间反转在三个测试设置仍显著，不过 Gemma 仅保留原增益的 32.1%。

语音活动控制也通过：22 个不同选定声在 Silero 语音活动检测与 Audio Flamingo 3 中均未检出语音，Whisper 转录只得到静音或短填充词；150 个搜索声的最大语音活动检测帧概率为 0.49，低于 0.5 的罚分阈值，Audio Flamingo 3 仅把其中 3 个描述为有人说话，且都不在八个有效设置的最佳搜索声中。

稳健性还来自噪声底、判官和采样。用 −60 dBFS 白噪声替代数字静音、换用另一模型家族的判官、采用更严格的思维链标签，以及在 T = 0.7 下采样四次，原文均报告在可检验设置里既有增益仍成立。主实验采用贪心解码，T = 0.7 只出现在四次抽样的稳健性检查中。

#### 资格门槛的敏感度

资格门槛本身也会改变哪些模型与子任务进入分母。下表比较主要门槛与同时收紧多项后的联合门槛，列出每个提示下被拒绝的假设数，括号内依次是已测试模型中的思维链选择拒绝数和合格子任务数；联合门槛会令不同模型退出，因此比较时需先看分母再读差值。

| Thresholds | P1 | P2 |
| --- | --- | --- |
| Primary | 8 / 12 (6 / 6; 65) | 7 / 12 (4 / 6; 62) |
| Joint | 6 / 10 (5 / 5; 48) | 6 / 8 (3 / 4; 44) |

主要门槛下，P1 拒绝 8/12 个假设，其中思维链选择为 6/6，合格子任务 65；P2 拒绝 7/12，其中 4/6，合格子任务 62。联合门槛后，P1 为 6/10（5/5；48），P2 为 6/8（3/4；44），因为 Gemma-4-12B 在 P1、以及 Gemma-4-12B 和 Voxtral-Small 在 P2 不再满足资格。分母从 12 缩到 10 或 8，8 到 6 的变化同时反映分母收缩；其意义是更强条件另筛掉模型后，剩余模型仍保留大部分拒绝。原文还说在 11 套更严门槛下，只要模型仍在测试，原本拒绝的思维链假设均保持拒绝。

### 论文评价、部署边界与复现条件

论文研究无关非语音输入如何改变大音频—语言模型对文本问题的显式推理，而不是让模型从声音证据完成音频内容推理。因而这里的“支持推理” 指音频条件把模型推向写出中间步骤，所诱导文本仍要受准确率、事实性和位置条件约束，声音承担的是调节条件，答案来源与外部检索证据保持在模型输入与任务本身。

论文的主要贡献有两点相互支撑：一是把无关声音从单向干扰改写成可双向调节显式推理的条件；二是在若干设置中把行为效应落到最后提示位置的残差方向、首个响应词元和后层向量干预。证据覆盖范围如下：隐藏状态与首词元分析覆盖 10 个设置和 7 个模型，直接向量干预覆盖四个被干预设置；Kimi-Audio 与 MOSS-Audio 受推理代码限制，部分机理分析限于其他模型；方向刻画的范围也小于完整电路。

部署时需注意边界。现有证据来自 BBH 文本题、两套提示与贪心解码；开放式长文生成、口语问题、任意长度与自然音乐仍待检验。声音效果依赖具体模型、提示和前后位置，题后放置会降低思维链率。工程上若只能访问接口输出，可做固定候选筛选；若可读取隐藏状态，可进一步做方向干预与无梯度搜索。面向安全关键场景，应先监测和门控这条可被反向搜索利用的抑制通道。

复现时，数据集与预训练模型按各自许可公开；作者代码、模型权重、合成声样本和搜索脚本在原文与所给材料中的明确可核验公开记录缺失。全部实验含开发运行约耗 2,400 GPU 小时，分布在 NVIDIA L40S、A100、H100 与 H200；单条请求的时延、显存占用、实时因子和首段输出延迟尚待报告。在公开实现与固定声音样本缺失的条件下，读者需按波形规格与算法重建，数值结果应理解为特定设置下的实验结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：候选声与选定声均为 1 s、16 kHz、单声道波形（16,000 个采样点），加 5 ms 升余弦渐变后均方根归一化到 0.05，峰值低于满量程的 0.99；参考静音为同长度数字零并走同一通路。Voxtral-Small 将音频补齐到 30 s。主解码贪心，最多 2,048 个输出词元；原文未报告 RTF（实时因子）、TTFA（首个音频输出延迟）或显存占用。
- **训练与评测数据**：10 个开放权重的大音频—语言模型；BBH 的 26 个子任务按随机种子 0 分成 1,252 个余量项、1,877 个开发项和 3,129 个留出项，另有 3 个金答案不在选项中的题被剔除。迁移集为 coin flip 的 3,333 题、MMLU-Pro STEM 的 4,751 题、ProofWriter 的 600 题、AQuA-RAT 的 254 题和 GSM8K 的 1,319 题。
- **算力与训练耗时**：没有模型权重训练；筛选与推理在 NVIDIA L40S、A100、H100 和 H200 GPU 上完成。原文称全部实验含开发运行约用 2,400 GPU 小时，未给出单条请求时延或显存占用。
- **核心超参数与配置**：全部模型参数冻结；主实验用两套无推理指令提示，贪心解码，最多 2,048 个词元。每个模型—提示先在开发集运行 98 种条件（无音频、静音、96 个候选声），以子任务内 10,000 次配对项目自助抽样的一侧 95% 下界选声，并在每套提示内用霍尔姆校正控制 0.05。方向引导搜索用 CMA-ES：11 个参数、30 轮、每轮 16 声、5 个随机起点；Silero 语音活动检测概率≥0.5 时罚分。温度 0.7 的 4 次抽样只用于稳健性检查。
- **推理速度与部署开销**：原文未报告单条推理时延、RTF（实时因子）、TTFA（首个音频输出延迟）或显存占用；只报告总计约 2,400 GPU 小时和最多 2,048 个输出词元。1 s 音频经各模型前端形成约 10 至 25 个解码器输入位置，Voxtral-Small 固定补齐到 30 s。
- **开源产物与协议状态**：原文列出所用模型标识与许可，并称所用数据集和预训练模型按各自许可公开；作者代码、模型权重、合成声样本或搜索脚本的可核验公开链接在原文和所给材料中均未见明确记录，不能据此确认这些作者资源已公开。
- **附录与补充材料要点**：附录给出完整提示套件、思维链判定器与答案抽取器提示、资格门槛敏感度、噪声底与采样稳健性、VAD 和转录检查、时间反转和 8 kHz/8 位 μ 律扰动、音频时长与前后位置、首词元预填充、残差方向、层间干预、搜索算法和声学参数重要性。Kimi-Audio 与 MOSS-Audio 因发布推理代码的限制未进入部分需要隐藏状态的分析。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.25904v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 12 个合格模型中相对数字静音有 10 个设置显著提高 CoT 率，最高提高 22.96 个百分点，但另 2 个设置不显著。

- 核心优势：有 7/12 设置显著提高准确率 2.67 至 7.00 个百分点，但部分设置准确率不显著或非显著下降，不能称全指标最优。

- 核心优势：使用人工核验 κ=0.886、独立模型复判 κ=0.956、Holm 校正及方向干预和搜索对照，证据链较扎实。

- 主要短板：主证据限于 BBH 文本问题、两种主提示、1 秒合成声和贪心解码，换位置时 3 个被测设置均降低 CoT 率。

- 主要短板：隐藏状态对齐仅在部分设置成立，且 2 个模型不能进入部分机制分析，方向解释不能推广为完整因果回路。

- 主要短板：仅有约 2,400 GPU 小时的离线账面记录，未给出实际时延、吞吐或端侧验证，工程可用性证据有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
