---
title: "T-Audio: An Audio Large Language Model with Enhanced Tool Use"
date: 2026-12-31
draft: false
tags: [语音代理规划与工具使用, SFT, 音频大模型, 高效推理, 端到端]
categories: [论文速递]
description: "T-Audio 用解耦构造的语音与文本工具交互数据微调端到端音频大模型，在内部中文基准上显著领先，但通用英语理解、长尾延迟与离线整句假设限制了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47781"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音直达工具调用：T-Audio 的数据构造、监督微调与延迟取舍"
paper_digest_original_title: "T-Audio: An Audio Large Language Model with Enhanced Tool Use"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47781v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47781v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47781v1.pdf"
paper_digest_version_manifest_sha256: "1f908262dbf49fca8ab1b90bf8dfd53f0c4935d5e29b0b3342419fa4a3afc54d"
paper_digest_primary_task: "语音代理规划与工具使用"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.end-to-end","label":"端到端"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "T-Audio 用解耦构造的语音与文本工具交互数据微调端到端音频大模型，在内部中文基准上显著领先，但通用英语理解、长尾延迟与离线整句假设限制了结论外推。"
paper_digest_reader_sections: [{"heading":"语音直达工具调用要同时跨过转写、规则与反馈三道关口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"T-Audio 在冻结声学编码器之上联合更新投影层与语言模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"文本交互与语音合成分开构造，再按同一上下文配对","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只在助手目标上计算损失，并另训单层草稿模型缩短解码","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"内部中文请求明显领先，公共工具均值只与原始基座持平","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合并声学与推理缩短首词元等待，但长尾解码仍需草稿加速","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"文本对照显示接口迁移、执行反馈和拒答比例各有代价","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"离线整句、内部评测依赖与未公开细节限定复现和部署外推","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yilin Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mingan Lin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoyi Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kaiquan Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yue Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Moyang Qin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jianyong Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Guannan Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zili Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jia Fu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hailei Yan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyu Qi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenze Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeao Tu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Fan Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lu Fan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zenan Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xu Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiao Le"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Youzheng Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaodong He"}]
paper_digest_abstract_sha256: "4b083a55ee87a6251f751babff7cd13149353c5757f8ecbfc97543d0ecf7064e"
paper_digest_sidecars: {"citation.bib":{"sha256":"5489fd9833e5bbbf5cfaaaddd0ac23b9779d8b954a57718b04c3ecd0f4fae34f","url":"/audio-research-portal/client/papers/2026-12-31/2612-47781/citation.bib"},"citation.json":{"sha256":"88776cec5a0b6495431a5177fef83cefa2013a51933597b155c4eafe768abc37","url":"/audio-research-portal/client/papers/2026-12-31/2612-47781/citation.json"},"citation.ris":{"sha256":"b1503eea3746f6268316af5f816fc2b391fdacbb3cdf9f18859c17ada45cf058","url":"/audio-research-portal/client/papers/2026-12-31/2612-47781/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"67da863b54c5d69d91d2a41ffb268ddc91d8ab2f1be72a75d7f05245125447b5","url":"/audio-research-portal/client/papers/2026-12-31/2612-47781/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "28356c9605b8c601d6e76a49371e1cf2eab56179b020aee6d843450f767be2ee"
paper_digest_api_reader_plan_sha256: "2e1fa703ec75922a30838e060598d542ac8426c047bea584db36ba3b8b41704d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6f019ea16764414a376821867a9fa2e59baf1adaf8024849359fb6939e670ab7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8bad7a5247c962b5480ad88c050f8b569270932a4cf56260fb2b14ffde55d95b"
paper_digest_api_reader_author_count: 21
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "84c6b2aed73d589dcb517de0a44857a4665eacc54be9b50c3fb3d51db901ee04"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语音直达工具调用：T-Audio 的数据构造、监督微调与延迟取舍

> 英文题目：*[T-Audio: An Audio Large Language Model with Enhanced Tool Use](https://arxiv.org/abs/2612.47781v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[端到端](/audio-research-portal/papers/?concept=setting.end-to-end)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.8/10 | 技术严谨 6.4/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Yilin Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Mingan Lin：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoyi Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Kaiquan Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Yue Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Moyang Qin：机构信息未能从 arXiv PDF 文本可靠映射
- Jianyong Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Guannan Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Zili Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Jia Fu：机构信息未能从 arXiv PDF 文本可靠映射
- Hailei Yan：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyu Qi：机构信息未能从 arXiv PDF 文本可靠映射
- Wenze Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Zeao Tu：机构信息未能从 arXiv PDF 文本可靠映射
- Fan Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Lu Fan：机构信息未能从 arXiv PDF 文本可靠映射
- Zenan Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Xu Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Xiao Le：机构信息未能从 arXiv PDF 文本可靠映射
- Youzheng Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaodong He：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 语音工具调用若先经过自动语音识别（ASR）再交给大语言模型，转写错误会沿工具选择和参数填写传播；直接使用音频大语言模型，又未必能把口语请求可靠地映射为受约束的工具动作。真实请求同时受说话人、方言、噪声、设备状态、不同工具模式和规则影响，同一句话在规则改变后可能需要执行或拒绝。目标是在不产生中间转写的情况下，联合处理语音与工具定义、设备状态和工具结果，直接输出结构化工具调用与自然语言答复。

**核心思路与方法架构：** T-Audio 以 Qwen3-Omni-30B-A3B-Instruct 为基座，经监督微调（SFT）学习自回归生成助手输出；音频编码器骨干冻结，音频投影层与语言模型联合训练。训练混合为 404,615 条，其中 258,771 条（63.95%）含原始或合成语音，另外 145,844 条为纯文本。文本交互来自约 480,000 个生产会话、18,076 个外部应用程序接口（API）、14,821 个设备型号的规格以及其他公开工具数据；流程改变工具分组和规则，并以只改一条约束的配对样例和状态模拟器反馈监督多步决策。语音侧以 5,455 个参考声线、3 个文本到语音（TTS）系统合成 24 kHz 单声道用户轮次，合成语料共 1,058.02 h，30% 的对话加入混响、噪声、设备失真或丢帧。系统提示、工具定义和工具结果保留为文本上下文，模型据此生成调用或答复，损失只覆盖设计的助手输出位置。

**关键实验与核心代价：** 在 12,062 条内部中文口语请求上，T-Audio 总体准确率为 93.75%，比表内最强商业语音基线 Qwen3.8-Omni-Flash-Realtime 的 88.50% 高 5.25 个百分点；方言子集为 93.88%、对应表内最好基线 81.86%，多命令子集为 94.19%、对应最好基线 82.56%。12 项公开工具任务等权平均为 64.75%，略低于骨干的 64.79%，仅在所评估开源权重模型中的 5 项居首；中文 Voices-in-the-Wild 字符错误率（CER，↓）由骨干的 6.62% 降至 4.86%，但英文词错误率（WER，↓）由 7.34% 升至 9.49%，SLURP 意图准确率也由 63.69% 降至 59.52%。并发 64 时，T-Audio 的首个可见词元时延（TTFT，↓）中位数为 656.09 ms，低于 ASR–LLM 级联的 1183.74 ms；端到端时延（E2E，↓）中位数为 1098.5 ms，低于 1365.9 ms，但 E2E 的 95 分位为 2534.2 ms、高于级联的 1800.9 ms，首词元后每词元时延（TPOT，↓）中位数 23.95 ms、也高于级联的 9.10 ms。原文还给出 T-Audio + EAGLE-3 投机解码配置，可进一步降低 TTFT、TPOT 与端到端时延，但需额外草稿模型作为代价。

**适用边界与深读导览：** 结论主要成立于中文语音助手、完整用户话语和离线推理，不覆盖流式输入、抢话或实时改写上下文。内部基准、生产数据和 T-Audio 权重在正文中均未给出公开获取方式，公开任务平均分也没有超过骨干。工具接口、规则反事实和执行反馈等数据机制的控制实验在纯文本模型上完成，不能替代对 T-Audio 音频侧各因素的直接消融。深读时应重点核查内部自动判分与真实外推、公开任务中的能力退化，以及中位时延改善与 TPOT、长尾时延之间的权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 语音直达工具调用要同时跨过转写、规则与反馈三道关口

任务输入由用户整段语音和文本上下文共同构成，后者包括系统提示、可用工具的结构定义、设备状态、操作规则与历史执行结果；输出可以是结构化工具调用、自然语言说明，或二者兼具。语音中的说话人、方言、音量、混响和背景噪声会变化，而工具名或参数错一个值就可能改变设备状态。因此模型既要听懂语音，又要把意图落实到当前可用接口和约束上。

常见路线是先用自动语音识别（ASR）转写，再把文本交给通用大语言模型选择工具。转写错误会进入后续选工具和填参数，方言、噪声与专名尤其敏感；即使转录无误，通用文本模型仍需读取当前设备规则并依据执行反馈调整动作。端到端音频大模型省掉显式转写，同时仍需具备参数级工具使用能力，包括设备状态未知时先查询、命令越界时拒绝、执行失败后修改计划。

数据侧还有两层瓶颈。文本工具数据提供接口和调用格式，在自然口语中的自我纠正、指代和多设备请求方面覆盖有限；普通语音数据在工具选择、参数填写、多步执行和拒绝调用方面监督有限。更关键的是，声学变化与逻辑规则需要能被独立控制：同一请求换说话人或加噪后，正确动作保持不变；同一句话只因某条上限改变，正确动作就可能从执行变为拒绝。数据需要让模型读取当前工具定义和规则，减少对固定请求到调用映射的机械记忆。

因此，问题可归纳为三点：从真实语音中稳定提取可执行意图；在不同工具格式、规则和设备状态下泛化；利用工具执行后的返回结果决定继续调用还是答复。T-Audio 采用监督微调，以直接监督工具参数、拒绝边界和多轮反馈；代价是必须构造覆盖多来源、多声学条件和多规则变体的数据，而且训练后的模型仍可能在覆盖范围之外的通用语音任务上退步。

### T-Audio 在冻结声学编码器之上联合更新投影层与语言模型

T-Audio 以 Qwen3-Omni-30B-A3B-Instruct 为基座，直接接收语音与文本上下文，由语音与上下文生成工具调用和自然语言答复，跳过中间转写。与级联系统相比，它把声学理解、工具选择和答复放在一个自回归模型中；与原始基座相比，增量主要来自 404,615 个聚焦中文语音交互的监督样本，以及接口格式、规则翻转、执行反馈和声学扰动四类对照。训练时冻结音频编码器，只联合优化音频投影层和语言模型，使声学前端保持原状，而把适配集中到跨模态投影和任务决策层。

#### 1 秒语音到工具调用的张量路径

下面的 1 秒音频是教学例子。取一段符合合成规格的 1 秒单声道语音，采样率为 24 kHz，则输入波形含 24,000 个采样点。音频编码器把这段波形变为时序声学嵌入；投影层随后把声学嵌入映射到语言模型可接收的嵌入空间。文本分支把系统提示、工具定义、设备状态、历史对话和此前工具结果送入分词器，得到词元序列。投影后的音频表示与文本词元共同构成模型输入序列。语言模型隐藏层据此计算下一个词元的分布，逐词元生成 JSON 工具调用或答复；若生成工具调用，系统执行并把结果作为新的文本上下文送入下一轮。

训练时，模型按对话先后读取上下文，只在被指定为助手输出的词元上计算语言建模损失，并沿时间方向做教师强制；推理时则从语音和上下文前缀出发，按自回归方式逐词元向右生成。多轮场景中，模型看到先前调用和执行结果后再产生后续动作，因此输入输出表现为“读上下文、调用工具、读反馈、再调用或答复” 的状态推进。论文评测使用完整语音，流式打断和实时轮次管理留到后续工作。

### 文本交互与语音合成分开构造，再按同一上下文配对

数据构造先决定用户要做什么、能调用哪些工具、规则如何约束，再决定这句话由谁说、在何种声学条件下说。这样可保持工具定义、设备状态和目标动作不变，只替换声线、噪声或混响；反过来也能固定一句语音请求，只翻转一条规则，观察动作是否改变。

#### 文本交互中接口、规则和轨迹的构造

文本来源包括 ToolACE、APIGen-MT、EnvScaler 与 When2Call 的 18,076 个外部接口，Home Assistant 多房间控制与通用指令，480,000 个生产会话中的用户请求，以及覆盖 161 类、14,821 个型号的公开设备规格所导出的逾 289,000 条设备级函数定义。为减少相似接口重复，先从 13,943 个有完整函数定义的型号中按类别选取至多 3 个代表：两项 Jaccard 相似度以 0.75 与 0.25 加权，相似度不低于 0.75 的型号可由该代表覆盖，每步选覆盖最多未覆盖型号者，最终得到 159 类、434 个代表。

随后用 DeepSeek-V4.1-Flash 迭代修改工具分组、命名、说明和系统提示；在 434 个型号各 12 个留出请求、共 5,208 个请求上，暴露函数由 8,023 减到 2,689，即减少 66.48%，底层操作仍覆盖 8,023 项，任务成功率由 94.18% 升到 97.73%。这组比较在同一教师模型和同一留出请求上进行，反映的是接口与提示精炼的收益，与 T-Audio 微调收益分开看待。之后以 1,000 个设备型号建立接口库，其中除 434 个代表外再取 566 个操作与参数约束一致者，改变函数分组、参数表示、嵌套结构和调用序列化方式；这样安排让模型从当前接口定义中解析操作，减少固定请求到调用的机械记忆。

规则与答复约定也一起变化。例如一条请求同时含有效和无效命令时，有的策略允许执行有效项，有的要求整体拒绝；模型有时须等执行反馈再说话，有时可与调用一起答复或经专用响应工具回复。更具体的成对例子是同一句把热水器设为 65°C，在上限 75°C 时执行，在上限 60°C 时拒绝。

多步轨迹由 GLM-5.3 与 DeepSeek-V4.1-Flash 独立提出计划，检查参数范围、步长和读写权限；在 39,001 个保留双有效计划的实例中，36,146 个（92.68%）各步操作和参数一致，分歧时再复核。状态模拟器验证调用、更新状态、返回结果，并模拟超时、拒绝和传感器缺读；通过操作序列、最终状态和答复全部核对后，轨迹才保留。另设 9,000 个不应调用工具的语音负例，覆盖闲聊、无需动作的命令式话语、超出设备能力的请求和可直接用上次结果回答的追问。

#### 多声音语音合成与声学覆盖

原始用户录音保留自然发音、音量和背景噪声；合成侧只把每个用户轮次转为语音，系统提示、工具定义、设备状态、助手答复和工具结果仍保持文本。参考声线池共 5,455 个，由内部录音、公开语料和人工设计声音组成；每段对话选一语言匹配声线用于全部用户轮次。合成器包括 CosyVoice2、VoxCPM2 与 Qwen3-TTS 3 种零样本文本转语音系统，最终语料中绝大多数对话只含一个声线，每声线轮次数中位数为 43。

质检后语料为 148,611 段对话、238,845 个用户轮次、1,058.02 小时；其中 70% 保持原始合成状态，30% 施加轻或强混响、信噪比 10 至 20 dB 的噪声、器件失真及组合条件。组合条件对 20 ms 帧以 0.15 概率清零，并以 0.01 概率制造 2 到 5 帧连续丢失；器件条件含 3 dB 音量波动、一或两次 30 至 150 ms 瞬态和 −6 dBFS 软削波。加噪样本的噪声段有 80% 来自生产录音抽出的 1,017 段片段，其余来自公开声音数据。信号级检查与基于 ASR 的内容核对用于发现近乎静音、文本不符、意外复现参考声线和异常重复，问题轮次再以 CosyVoice2 重合成。

### 只在助手目标上计算损失，并另训单层草稿模型缩短解码

训练混合共 404,615 个样本，其中含原始或合成语音者 258,771 个（63.95%），纯文本 145,844 个（36.05%）；每个样本可跨多个对话轮次。分组数量为多领域工具使用 172,815、通用指令与自动语音识别 118,289、意图分类 66,861、口语对话与聊天 29,600、负例 9,000、网页搜索专用数据 8,050。语音样本教模型直接从声学信号执行任务并适应扰动，纯文本样本则补足指令遵循、对话和工具使用覆盖，二者共用同一自回归目标。

#### 训练混合与监督位置

冻结音频编码器后，音频投影层与语言模型联合更新。系统提示、工具定义、用户输入和工具结果都作为上下文，损失只落在被指定的助手输出上；多轮样本会有选择地屏蔽较早助手回复。例如有 1,500 个无需再调用工具的追问样本，模型仍须看到先前的工具调用和结果，但只监督最后一条助手答复。这样梯度更新聚焦于目标调用、参数、拒绝说明或答复，工具定义与工具返回保持上下文角色。

训练阶段沿对话历史对完整目标序列计算教师强制损失；推理阶段从给定前缀逐词元向右生成，生成过程只向前推进。训练采用 BF16、全局批大小 128、最多 16,384 个词元的序列打包；学习率在前 3% 计划步数线性升到 0.000018，其后余弦衰减。原文报告在约 1.5 轮、第 702 步评测检查点；附录训练表列出的完整日程为 5 轮、2,341 步，主结果取自第 702 步的中间检查点。优化器为 AdamW，并有 0.1 权重衰减、1.0 梯度裁剪和最小学习率 0.000001；训练使用 8 张 GPU、专家并行度 8，随机种子为 20261126。

#### 推理设置与草稿模型

公共基准采用贪心解码，并把输出约束到任务专用 JSON 结构；约束规定结构，工具名和参数值保持自由。转写任务与单轮 Contact-Attendant 使用各自输出形式，格式错误或截断的调用直接计错。

为缩短生成时间，另训练一个单层 EAGLE-3 草稿模型，同时保持 T-Audio 冻结；每个验证步草稿最多提出 5 个词元，平均接受长度连同目标模型产生的 1 个词元为 5.05 至 5.27。草稿模型与主模型共享同一 GPU 显存预算。

### 内部中文请求明显领先，公共工具均值只与原始基座持平

内部基准由智能家居、车载助手和移动应用的真实用例组成，共 12,062 个中文语音请求，四类分别为设备控制与意图路由 8,453、多场景控制 2,877、方言命令 474、多命令 258。总体准确率按全部 12,062 个请求逐样本合并，四个子集按各自样本量进入总体；多命令整句计对错，意图路由比较归一化后的首个工具名，设备控制结合任务检查与 DeepSeek-V4.1-Flash 的语义判定。评测把无预测的请求计入错误。这里全部为任务准确率或效率指标，评测关注可执行动作和效率。

#### 内部基准的分组收益与转写差距

T-Audio 的总体准确率为 93.75%，四个子类依次为 93.20%、95.31%、93.88%、94.19%。同一批请求上，原始 Qwen3-Omni-30B-A3B-Instruct 为 76.83%，T-Audio 高 16.92 个百分点；表现最好的商业实时语音基线 Qwen3.8-Omni-Flash-Realtime 为 88.50%，T-Audio 高 5.25 个百分点。另一个商业模型 Doubao-Seed-Realtime 1.0 为 88.46%，与 88.50% 的商业基线彼此只差 0.04 个百分点。

使用自动转写时，Qwen3-ASR-1.7B 加 Qwen3-30B-A3B-Instruct-2507 得 81.38%；换成参考转写得 84.85%，相差 3.47 个百分点，方言子集从 63.71% 升到 81.86%，说明转写误差构成瓶颈。即使提供参考转写，文本模型仍比 T-Audio 低 8.90 个百分点；相对各列最强非 T-Audio 结果，T-Audio 在方言与多命令分别高 12.02 与 11.63 个百分点。这里既有省掉转写的贡献，也有目标任务监督的贡献：T-Audio 接受了微调，而文本基线保持原始状态。附录另注明 Qwen3.8 拦截了 13 个多轮设备控制请求，MiniCPM-o 5.5 Realtime 有 43 个请求因流式协议错误失败、6 个被内容策略拦截，这些请求按错误计入。

#### 公共工具任务的五项领先与通用能力回退

公共评测让五个模型在本地处理 12 项工具任务，T-Audio 使用 vLLM 0.27.1 和贪心解码；任务约束输出结构，工具名与参数值保持自由，格式错误计错。12 项任务等权求平均，每一任务无论样本多少都占相同权重；这一均值与把所有样本合并后的准确率采用不同分母。T-Audio 的该均值为 64.75%，与原始基座 Qwen3-Omni-30B-A3B-Instruct 的 64.79% 基本相同且低 0.04 个百分点；它高于 Fun-Audio-Chat-8B 的 56.82%、Step-Audio-2-mini 的 50.06% 和 MiniCPM-o 4.5 的 37.49%，并在 12 项中取得 5 项这五模型内的最高分。

这五项最高分包括 SpeechFCEval 中文调用 71.47%、VoiceAgentBench 45.96%、Contact-Attendant 中文多轮 49.35%、Contact-Attendant 中文单轮字段 59.40% 与 Contact-Attendant 英文单轮 64.16%。它也有低于同组其他模型的任务：Audio2Tool 英文名称与次数为 89.85%，低于 Step-Audio-2-mini 的 93.29%；BFCL v3 Audio 调用为 74.92%，低于原始基座的 79.11%；StepEval 中文路由为 87.22%，低于原始基座的 90.57%。同一 SpeechFCEval 英文任务只看工具名称与次数为 97.37%，要求参数匹配则降到 78.74%，说明调用分数对参数层要求很敏感。

在保留的语音识别与理解结果中，Voices-in-the-Wild 中文字符错误率由原始基座的 6.62% 降到 4.86%，英文词错误率由 7.34% 升到 9.49%；AISHELL-NER 实体微平均 F1 由 57.44% 降到 53.11%，SLURP 意图准确率由 63.69% 降到 59.52%。这些回退与内部中文工具调用增益并存，说明内部结论的适用范围集中在中文工具调用。

Contact-Attendant 中文单轮的 59.40% 还必须连同评测归一化一起读：评测用 OpenCC 把预测中的中文名称转为简体，并在比较全部字段前把完全匹配的中文全名换成英文显示名；在采用名称归一化时得到上述分数，若评测去掉名称归一化，T-Audio 在该子集为 39.82%，低于原始基座的 54.35%。这项领先与精确目录映射紧密相关，声学理解只是其中一个因素。

### 合并声学与推理缩短首词元等待，但长尾解码仍需草稿加速

延迟实验取内部基准的 2,138 个中文请求，每个请求可访问 11 个工具，提示与工具定义约 6,600 个词元，输出为短 JSON 调用。对比系统是 Qwen3-ASR-1.7B 转写后再由 Qwen3-30B-A3B-Instruct-2507 生成，与 T-Audio 在同一张 GPU 上分别运行。内存预算按 T-Audio 85%、级联 15% 给转写器与 70% 给语言模型分配；两者都用 vLLM 0.34.0、BF16、CUDA 图和前缀缓存，所有运行把输出上限设为 256 个词元并强制要求工具调用。首词元时延（TTFT）从完整音频可用算到首个可见输出，端到端时延算到生成完成，二者计入本地 HTTP 开销；计时从完整音频到达开始，音频采集与设备执行在范围之外。

#### 中文短工具调用的首词元收益

T-Audio 的后续逐词元生成更慢，但省掉了独立转写阶段，因而在五个设置中都降低了中位 TTFT 和中位端到端时延。三个单请求时长段的 TTFT 降幅为 16.7% 至 18.1%，端到端降幅为 5.7% 至 17.2%；并发度 32 时分别降 39.9% 和 20.5%，并发度 64 时降 44.6% 和 19.6%。级联中的单独转写阶段在并发度 32 和 64 下中位耗时 298.7 ms 与 439.3 ms，这解释了首词元收益的一部分。

#### 尾部时延、草稿解码与英文反例

尾部时延呈现不同走势。并发度 64 时，T-Audio 的第 95 百分位端到端时延为 2,534.2 ms，高于级联的 1,800.9 ms；中位逐输出词元间隔从 9.10 ms 升到 23.95 ms。两系统各做两次 512 个请求后，并发度 32 的 1,024 个请求中有 596 个、并发度 64 中有 575 个产生完全相同的调用且输出词元数一致；在这些请求中，T-Audio 从首个可见词元到结束的耗时分别有 580 个与 538 个更长。请求吞吐相近：T-Audio 对级联在并发度 32 为 34.32 对 34.74 个/秒，在并发度 64 为 46.76 对 45.25 个/秒。

启用单层 EAGLE-3 后，并发度 32 与 64 的中位逐词元间隔分别缩短 83.0% 与 76.0%，第 95 百分位端到端时延在两个并发水平都降低一半以上，吞吐分别为仅用 T-Audio 时的 1.77 倍与 1.62 倍，并低于级联的尾时延、高于级联的请求吞吐。原始结果中，并发度 64 的 EAGLE-3 配置为 75.94 个请求/秒和 1,237.1 ms 第 95 百分位端到端时延。该加速依赖额外训练并装载草稿模型，验证范围是中文短 JSON 调用负载。

另一项 2,138 条 Voices-in-the-Wild 英文转写比较中，T-Audio 在全部五个设置的 TTFT 都更低，但并发度 64 时中位端到端为 1,178.2 ms，对级联 893.1 ms，请求吞吐为 47.20 对 69.39 个/秒；归一化后的词错误率为 10.12% 对 7.92%，且 T-Audio 有 4 条、级联有 1 条触及词元上限。上述延迟优势的适用范围是中文短工具调用；英文转写和开放式输出呈现不同结果。

### 文本对照显示接口迁移、执行反馈和拒答比例各有代价

这一组对照在 Gemma-4-26B-A4B-it 上以文本请求进行 17 种配置，用于隔离接口格式、规则对照、执行后监督、任务配比和拒答校准的作用；T-Audio 的语音训练在这一组之外。微调配置与直接基线用温度 0、显式推理关闭和 2,048 个词元生成上限，推理基线则显式开启推理并使用 4,096 个词元上限。这些结果用于说明数据设计的机制；百分比差值需要与 T-Audio 的语音增益分开解读，声学因素仍需由语音侧证据回答。

#### 多接口、规则翻转与复杂调用

在 IoT-Bench v3 多房间设备控制上，只训单一平台格式的 Fixed-IoT 得 92.4%，在 180 个场景乘 4 种格式的 ContractShift 上为 1.1%，说明其能力依赖单一接口格式。含多格式、状态查询和开放域调用的 Appliance 在两处为 79.4% 与 96.9%；把 Appliance 与 Fixed-IoT 合并为 Unified 后为 92.5% 与 96.7%，保住两者的长处。

规则对照固定为 17,082 个样本：Mono 含有改变一条规则即改变动作的成对样本；Mono-NoFlips 使用对应的无翻转版本。加入成对规则后，Sim-172 从 61.0% 升到 72.1%，ContractShift 4 种格式全对率从 63.3% 升到 72.2%。这支持让同一请求在规则翻转下对应不同动作的必要性；两组打包词元数和更新步数略有差异，比较时按这一计算量条件解读。复杂调用也有专门化：把 4,051 个开放域多调用与嵌套参数样本加入 No complex calls 后，ContractShift 嵌套接口的准确率由 69.4% 升到 92.2%；该嵌套接口的 PUT 调用若缺少必需的请求体字段、字段为空值或空字符串即判失败。同次加入使 IoT-Bench v3 从 81.0% 降到 79.4%，说明复杂调用能力在不同设备控制任务上表现不同。

#### 执行反馈监督与训练配比

Open 与 Closed 都用 39,252 个样本，其中 18,291 条多步轨迹前者在首批调用后结束、后者保留工具结果及后续轮次，余下 20,961 个样本完全相同。Causal-600 上 Open 在 600 个案例中解出 6 个（1.0%），532 个样本超过三步调用上限；Closed 解出 268 个（44.7%），Sim-172 由 30.2% 升到 68.0%。Closed 在须先查询隐藏状态的 C2 轨迹为 8.5%，而更大且含状态查询与错误恢复的 Appliance 混合达到 92.0%；同一 Appliance 在规则或返回变化的 C3 为 50.0%。执行反馈监督教会后续动作，覆盖范围决定迁移上限。

意图样本的数量占比与监督权重分开看。Appliance 中 15,000 个短意图样本占 32.2% 的样本，在受监督词元中占 0.5%；从 No intent 加入这些样本，使 IoT-Bench v3 从 72.9% 升到 79.4%。把意图样本扩至 86,542 个的 Full intent 在相同 153 次优化更新下覆盖 0.63 轮，而 Appliance 为 2 轮；v3 继续升到 83.7%，ContractShift 从 96.9% 降到 83.6%。这揭示单轮意图与多格式工具轨迹争夺有限更新的权衡；样本数与受监督词元数需分别观察。

#### 拒答校准与训练测试器件重叠

Unified 的 4,051 个开放域样本全部要求调用；Unified-Calibrated 让 6.2% 要求不调用。对 240 个 BFCL v4 无关提示，首个词元为工具调用标记的平均概率由 75.8% 降到 14.8%，正确拒绝率由 23.5% 升到 82.7%，多工具子集仍为 94.5%。若把无关比例增至 HeavyNeg 的 29.6%，拒绝率升到 95.3%，与以调用为主的 Appliance 配置相比，整体语法树准确率从 88.5% 降到 66.2%，多工具子集从 94.0% 降到 22.5%。拒答召回与保持调用能力之间有明显代价。

最后要看训练与测试器件是否同族。Causal-600 的产品标识均与训练子集不同，同时 600 个案例中有 325 个与训练型号具有完全相同的函数集；ContractShift 未见场景中 90 个有 35 个如此。排除函数集匹配后，Causal-600 余 275 个案例，直接基线解 208 个、Appliance 解 225 个、Unified 解 228 个；嵌套接口余 55 个案例，Appliance 解 53 个、直接基线解 26 个、Unified 解 47 个。重叠检查呈现了“纯新器件迁移” 解释的风险边界，也表明很多高分发生在函数集熟悉的条件。

### 离线整句、内部评测依赖与未公开细节限定复现和部署外推

结论成立的输入条件是完整用户语音已可用，任务以中文语音工具调用、设备控制和短结构化输出为主。当前评测采用完整语音，流式分块、轮次切换、用户打断和实时上下文更新留待后续工作；效率计时从完整音频到达才开始，所以 16.7% 至 44.6% 的首词元降幅对应音频到达之后的计算范围，采集等待在该范围之外。英文开放转写的端到端时延和吞吐落后，公共工具均值低于原始基座，通用英语词错误率、实体抽取和意图分类也有回退。部署到多语种、连续会话或长文本答复前需另行验证。

评测证据也有边界。内部 12,062 个请求来自机构自有用例，设备控制部分加入 DeepSeek-V4.1-Flash 语义判定，外部无法复算每个判定；商业系统还存在拦截和流式协议失败。公共任务按任务等权而非样本合并，Contact-Attendant 中文单轮又受精确名称目录归一化影响。文本对照只在 Gemma-4-26B-A4B-it 上做，训练预算与打包词元数存在差异，无法定量分离哪些增益来自规则、声学增广或意图样本在 T-Audio 中的贡献。

复现还缺少若干原文未披露项：真实录音采样率、音频编码器帧率与维度、投影层与隐藏层维度、总参数和可训练参数量、GPU 型号、训练墙钟耗时、内部基准解码温度，以及真实流式前瞻和实时率。训练数据含生产会话、内部录音、人工声线与合成结果，外部团队无法只靠公开论文重建同一混合；论文也未提供 T-Audio 代码、模型权重和新增训练数据的可核验公开链接，因此不能确认可直接运行。公开基准与文本对照可验证部分结论，完整复现仍依赖这些未公开资源。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成语音输出为 24 kHz 单声道，真实录音采样率原文未披露；30% 合成对话施加房间回响、信噪比 10 至 20 dB 的噪声、器件失真或丢帧，70% 不加处理；器件条件含 3 dB 音量波动、一或两次 30 至 150 ms 瞬态和 −6 dBFS 软削波。原文未披露音频编码器帧率、特征维度、码率、前瞻窗口和流式实时率。
- **训练与评测数据**：监督微调混合共 404,615 个样本，其中 258,771 个（63.95%）含音频，145,844 个（36.05%）为纯文本，并含 9,000 个不调用工具的负例。语音合成语料经质检后为 148,611 段对话、238,845 个用户轮次、1,058.02 小时。内部评测含 12,062 个中文语音请求；公共评测覆盖 12 项工具任务及语音理解；文本对照另行微调 Gemma-4-26B-A4B-it。
- **算力与训练耗时**：T-Audio 使用 8 张 GPU、专家并行度 8，经 Megatron-LM 与 MS-SWIFT 训练；每张 GPU 微批大小为 1，全局批大小为 128。训练与推理的 GPU 具体型号及整段训练墙钟耗时原文未披露。延迟实验在同一张 GPU 上为 T-Audio 分配 85% 显存，为级联分配 15% 给自动语音识别器和 70% 给语言模型。
- **核心超参数与配置**：音频编码器冻结，音频投影层与语言模型联合优化；BF16，最大序列 16,384 个词元并启用序列打包；AdamW，一阶矩系数 0.9、二阶矩系数 0.95、权重衰减 0.1、梯度裁剪 1.0；峰值学习率 0.000018，最小学习率 0.000001，前 3% 计划步数线性预热后余弦衰减；完整日程为 5 轮、2,341 步，评测第 702 步，约 1.5 轮；混合专家负载均衡损失系数 0.001，随机种子 20261126。内部基准解码温度原文未披露，公共基准采用贪心解码。
- **推理速度与部署开销**：在 2,138 个中文短工具调用请求上，T-Audio 相对级联把中位首词元时延降低 16.7% 至 44.6%，把中位端到端时延降低 5.7% 至 20.5%；并发度 64 时第 95 百分位端到端时延为 2,534.2 ms，高于级联的 1,800.9 ms。启用 EAGLE-3 后，并发度 64 时请求吞吐为 75.94 个/秒，第 95 百分位端到端时延为 1,237.1 ms。原文未披露模型显存占用和绝对参数量统计。
- **开源产物与协议状态**：论文未提供 T-Audio 代码、模型权重或新增训练数据的可核验公开链接，公开状态未确认；论文引用的部分外部数据集和语音合成系统另有公开出处，但不能据此认定本模型资源可直接获取或运行。
- **附录与补充材料要点**：附录补充训练超参数、专家并行设置、参考声线与合成系统比较、6 种声学条件与质检、更多公共评测及误差分析、时延吞吐分解、EAGLE-3 草稿模型结果、文本对照实验配置，以及训练与测试器件的重叠核查。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.47781v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 12,062 条内部中文请求上总体 93.75%，高于表内最强商业基线 88.50%，且方言、多命令与多场景子集均胜出。

- 核心优势：公开 Voices-in-the-Wild 中文 CER 由骨干 6.62% 降至 4.86%，并给出同 GPU 同预算下的 TTFT、E2E 和吞吐实测。

- 核心优势：数据构造整合接口精修、单规则反事实、有状态模拟器与声学退化，形成 404,615 条有明确规模的训练混合。

- 主要短板：12 项公开工具任务等权平均 64.75% 低于骨干 64.79%，且 StepEval 中文路由、BFCL Audio Calls、Audio2Tool 英文 Names、英文 WER 和 SLURP 意图均退化，不能宣称全面领先。

- 主要短板：工具模式、规则反事实和执行后监督等控制实验仅在 Gemma-4 纯文本模型完成，模型、模态与训练预算不同，不能充当 T-Audio 音频侧机制的因果消融。

- 主要短板：内部基准、参考动作与 DeepSeek 自动判分不可外部复核且无置信区间或显著性检验，并发 TPOT 及 E2E 长尾劣于级联，EAGLE-3 草稿成本也未完整披露。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
