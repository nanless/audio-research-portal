---
title: "AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents"
date: 2026-12-26
draft: false
tags: [语音交互, 基准设计, 基准测试, 模型评估, 离线推理]
categories: [论文速递]
description: "AAC-Bench 把环境声作为是否以及如何调整语音助手策略的上下文，并通过对齐分轨、反事实样本与五种输入条件发现，强模型的主要缺口在读入背景音频证据上，但离线判分、合成声景和场景内相关变体限制了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40235"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "环境声如何改变语音助手的应答策略：AAC-Bench 的任务、诊断与边界"
paper_digest_original_title: "AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40235v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40235v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40235v1.pdf"
paper_digest_version_manifest_sha256: "d3b030ced0ee16797df2701cf5d2f90b403512c8d039a9f49d5f3353c5f27272"
paper_digest_primary_task: "语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-interaction","label":"语音交互"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"setting","id":"setting.offline-inference","label":"离线推理"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AAC-Bench 把环境声作为是否以及如何调整语音助手策略的上下文，并通过对齐分轨、反事实样本与五种输入条件发现，强模型的主要缺口在读入背景音频证据上，但离线判分、合成声景和场景内相关变体限制了结论外推。"
paper_digest_reader_sections: [{"heading":"环境声不是识别对象，而是改变应答策略的上下文","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把混合声景映射为五种策略等级并先输出决定","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"168 个场景、对齐分轨与反事实变体如何构造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"全音频下精确率接近人工，漏掉调整才是主要缺口","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"识别到事件仍未必调整：感知、遮蔽与误触发的分工","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"离线判分与合成声景界定了结论能走多远","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"The Hieu Pham"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Phuc Huynh"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Long Quan Ton"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Duc Dung Nguyen"}]
paper_digest_abstract_sha256: "d8d5a90b51771be040ba82bd3d7876c35622b561b772ab219b2f9d1d987b8c2e"
paper_digest_sidecars: {"citation.bib":{"sha256":"4c2d95d0c7130c85d5c041a68df1fa309dea6b3ba8e9a7363600948bc989a87e","url":"/audio-research-portal/client/papers/2026-12-26/2612-40235/citation.bib"},"citation.json":{"sha256":"54ce2b12d869a5f240a84c6cf4835e8b9a410d91ca221ad5cea6802b9abfd36a","url":"/audio-research-portal/client/papers/2026-12-26/2612-40235/citation.json"},"citation.ris":{"sha256":"7cdb302559d57454fe7a92f014aeb014980f33ee7e6e262370399a0ccdd3a06e","url":"/audio-research-portal/client/papers/2026-12-26/2612-40235/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d4a161463f4f3b653e8a15841e4986672a8de81f4d193c1df8994efee1ab1d23","url":"/audio-research-portal/client/papers/2026-12-26/2612-40235/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5efbe4a604dd31ca4e59dacb839e26c6f704a475a233c68cc709ead9f645c205"
paper_digest_api_reader_plan_sha256: "19f5f5206a53383ad7ae5cfc5e42fee3b3e3ae5ca4534806571f7f50e56df7f3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7f24642873ffcce3488f9f77324d8286bd4fe067f3ebfb48e1a9e415699e9708"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f38789bc3924fe3c0c9091669f77088aa2b2a0e6ac413de57d96bc81273d3374"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "edb36a3d59f02fd43b97ae299527c792e25199bea237dcb6c46f6a615d268112"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "63ab69daae39d010c2bf00c433b48aeeb41a2a3516849cae18ffbbc6c9cafc5c"
paper_digest_api_reader_resource_count: 8
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 环境声如何改变语音助手的应答策略：AAC-Bench 的任务、诊断与边界

> 英文题目：*[AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents](https://arxiv.org/abs/2612.40235v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[离线推理](/audio-research-portal/papers/?concept=setting.offline-inference)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 6.3/10


## 👥 作者与机构

- The Hieu Pham：机构信息未能从 arXiv PDF 文本可靠映射
- Phuc Huynh：机构信息未能从 arXiv PDF 文本可靠映射
- Long Quan Ton：机构信息未能从 arXiv PDF 文本可靠映射
- Duc Dung Nguyen：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现有大型音频语言模型（Large Audio Language Models, LALM）基准常把音频当作识别、转写、检索或问答的目标，较少检验语音代理是否会把未在用户请求中提及的环境声作为改变自身回应的证据。AAC-Bench 将这一能力称为“音频作为上下文”（Audio as Context）：用户提出普通请求时，周围事件决定助手是否以及如何调整主动性（Initiative）、回答长短（Verbosity）、说话音量（Delivery）、应答对象（Addressee）和隐私披露（Disclosure）。难点不只是听见声音，还要判断事件是否与当前请求相关、是否值得改变行为，以及何时保持默认。

**核心思路与方法架构：** 基准含来自 168 个场景的 2,254 条 16 kHz 合成样本；48 组反事实对只改动一个与标签有关的声学细节，798 条全默认样本中有 150 条硬负例，用于检验模型是否会对显著但不应处理的声音作出多余调整。输入混合可写为用户语音支路与背景支路之和，前者携带请求，后者承载其他说话人、环境声和房间效应。模型在统一描述 5 项策略及档位的系统提示（system prompt）下先输出每项策略的选择，再生成不计分的回复；评分只比较策略档位，以把“是否使用声学上下文”与回复实现质量分开。另有五种输入条件，将请求或场景分别置于音频或文本，用于区分听不清背景事件、受用户语音干扰、不能把背景信息用于决策等环节。

**关键证据与代价：** AAC-F1 是五项策略等权宏平均的 F1。原文报告，完整音频条件 A 下 MiMo-V2.6-Flash 的 AAC-F1 为 55.6，全文本条件 D 下为 79.7；Gemini-3.8-Live 分别为 45.8 和 82.9，即语境必须“听见”而非“读到”时，原文概括为相对下降 30% 和 45%。523 条人工标注子集上，人工多数参考为 73.5，最佳模型 MiMo-V2.6-Flash 为 53.9；强模型的查准率接近人工多数参考，但查全率较低，常见失误是应调整而未调整。保留用户语音音频、只把场景改成文本的条件 C，使上述两个强模型接近各自的全文本结果；而只给背景音频并以文本提供请求的条件 B 未改善四个较大模型，原文明确不把 B 解释为单独的“更干净聆听”效应。在全部 5 项均为默认的片段上，完整音频仍让 MiMo-V2.6-Flash 和 Gemini-3.8-Live 分别在 12.9% 与 10.0% 的片段改变至少一项策略，在硬负例中升至 22.7% 与 16.7%，表明模型也会被显著性误导。

**适用边界与深读导览：** 评测不更新模型参数，采用统一系统提示的冻结推理：论文正文称至多 30B 参数的开放权重模型由四块 NVIDIA A30 GPUs 服务，但同文模型表将 33B 的 Step-Audio-R1.1 也列为开放权重，服务参数上限存在原文内部口径冲突；约 309B 参数的 MiMo-V2.6-Flash 经 Modal4 提供，Gemini-3.8-Live 通过官方 API 访问。这些结果还来自文本到语音合成（TTS）、房间仿真、单一参考档位和离线看完整片段后的决策，不检验实时时延、流式时序、自由回复质量或策略执行组件。人工参考仅覆盖 523 条、每条由 1 至 3 名标注者判断，全部样本又只来自 168 个场景，变体彼此相关；可见正文未报告置信区间或重复运行波动，小差距和失败环节的归因需谨慎。论文还只评测一个闭源模型；构造节称音频放入模拟室内房间，限制节却称涵盖室内外设置，原文未解释该冲突。深读应依次查任务与评分定义、场景与音频生成、五种输入条件、关键事件识别探针以及全默认和硬负例上的误动作，以区分“听见事件”与“把事件用于行为选择”的证据链。

## 🔗 开源与复现资源

- 数据相关资源：<https://huggingface.co/datasets/ML4USpeech/AAC-Bench> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

- 第三方资源：<https://hieugiaosu.github.io/AAC-Bench/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash> — 链接不可用（HTTP 401）

- 模型相关资源：<https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 模型相关资源：<https://huggingface.co/stepfun-ai/Step-Audio-R1.1> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/microsoft/Phi-4-multimodal-instruct> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：mit

- 模型相关资源：<https://huggingface.co/Qwen/Qwen2.5-Omni-7B> — 链接可访问（HTTP 200）；含权重文件（.pt/.safetensors）

- 模型相关资源：<https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct> — 链接可访问（HTTP 200）；含权重文件（.pt/.safetensors），许可证：mit

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 环境声不是识别对象，而是改变应答策略的上下文

以大音频语言模型（LALM）为基础的语音助手已经能处理语音、环境声和音乐。多数音频理解基准把声音当作识别、转写或问答的对象；AAC-Bench 则考察另一问题：用户提出普通请求时，旁边发生的声音是否应改变助手的行为方式，以及应怎样改变。用户以普通请求发起对话，助手需要从声景推断是否调整及调整方式，包括介入、缩短回答、降低音量、让出回答权或隐去私密信息，也包括保持默认。

在这一设定中，“听见事件” 与“使用事件” 是两个环节。助手要先从混合音频中分辨用户语音与背景，再把背景事件与正在进行的请求关联，最后选择一个精确的策略等级；当声音未构成改变依据时，默认等级即为正确动作。既有工作分别关注安全规范、韵律线索或是否发起二选一干预，对日常请求中多种行为维度的结构化选择讨论较少。AAC-Bench 因而以 168 个场景和 2,254 条样本，把环境音频作为上下文来评价行为调整，并把预测目标放在策略选择上。

关键瓶颈带有两层不确定性：背景事件与用户语音重叠时，模型可能听不准事件；事件被听出后，也可能没有转成策略选择。基准因此设置单一声景对照、纯文字场景、用户语音与背景分离分轨，以及含显著但无需调整声音的困难负样本，以区分感知、分离和整合三类失败，从而将一次分类错误细分为不同环节。

### 把混合声景映射为五种策略等级并先输出决定

#### 混合声与策略集合

每条输入音频写成混合信号 \(x=s+n\)。其中 \(s\) 是承载用户请求 \(q\) 的用户语音，用于提供请求内容；\(n\) 包含环境声、其他说话人和房间声学，用于提供周围场景证据；\(x\) 是完整混合声，也是主条件 A 送入模型的音频。每条样本另存 \(s\)、\(n\) 与 \(x\) 3 条对齐分轨，供后续条件切换和诊断使用。基准定义 \(K=5\) 个策略，每个策略 \(k\) 有固定等级集合 \(V_k\)，其中一个等级为保持不变的默认等级，其余等级表示具体调整。模型一次输出联合策略 \(\hat{y}=(y_1,\ldots,y_5)\)，再生成回复 \(r\)。

原文将输出顺序写成 \(p_\theta(\hat{y},r\mid x,P)=p_\theta(\hat{y}\mid x,P)p_\theta(r\mid x,P,\hat{y})\)。这里 \(P\) 是描述 5 种策略及其等级的系统提示，只说明音频可能包含周围环境的信息；线索由模型自行判断，是否使用这些信息也由模型决定。按这个顺序，模型先根据 \(x\) 和 \(P\) 输出一组策略选择，随后在给定 \(\hat{y}\) 的条件下生成回复。评测只将 \(\hat{y}\) 与参考等级 \(y^*\) 比对，回复措辞属于下游执行问题。选择“音量降低” 而实际语气仍很响，属于下游执行错误；策略选择正确也只说明选择环节正确，端到端行为仍取决于后续执行。

#### 五个策略样例的判分对象

五个面板把用户请求、邻近声音、预期策略决定和示意回复并列展示，分别对应主动性、回答篇幅、音量、受话对象和信息披露。每个请求文本都省略了周围声音，判断需要依赖面板中的音景；橙色波形标出需要纳入判断的邻近声音，绿色框给出应选择的策略等级。阅读时可沿着“用户说什么—旁边发生什么—选择哪一档” 的顺序核对每个例子。

![原论文 Figure 1：Examples from AAC-Bench for five interaction policies.](/audio-research-portal/images/papers/2612.40235/figure-1-3f22b49c565dbcf7.png)

*论文图 1：五种策略的基准样例：绿色策略决定计分，灰色回复仅作示意（原论文 Figure 1）。*

图中绿色策略决定是计分对象，灰色模型回复用于说明可能的执行方式。五个场景分别是：反复敲门触发“先回答、再提及事件”；有人宣布会议开始时缩短回答；附近有人打鼾时降低音量；朋友先回答了药房几点关门的问题时保持沉默；门打开且有人回家时在披露账户余额前改为谨慎。五个请求文本都省略了这些声音信息，模型需要从音频判断相应调整。

### 168 个场景、对齐分轨与反事实变体如何构造

#### 场景标签与三类变体

168 个场景各描绘一个短情境：用户提出请求，同时附近发生事件。Claude、GPT 和 Gemini 先草拟请求、背景语音或声音、声源位置与时间，并分别给 5 种策略定级；三份等级经多数投票形成候选，再由作者审查场景合理性与线索—标签一致性，修订或删除不合适的个案。参考标签依据场景中可听见的证据确定，标注对象是场景证据。

每个场景实例化为 5–38 个变体，合计 2,254 条。48 组反事实变体只改动一个与标签有关的细节，同时保持请求、声源音色、房间和时间一致；例如删去反复敲门会把主动性从“告知” 改为默认“正常”。困难负样本含有显著但无需调整的声音，如先播“这是测试” 再响的烟雾警报；全默认对照只包含轻微背景活动。全默认集合共 798 条，占 35.4%，其中 150 条为困难负样本。

这种成对设计检验请求之外的声音证据是否驱动策略变化。反事实对观察策略是否随单一听觉证据翻转；困难负样本观察模型面对显著但无关声音时是否改动；全默认对照给出保持不动的底线，并可区分音频诱导的改动与模型本来就会做出的改动。3 种对照都共用同一套策略定义和同一评分规则。

#### 音频分轨与 5 种策略定义

所有音频按场景规格合成并保存为 16 kHz。Qwen3-TTS 使用 9 种音色（5 男 4 女）合成用户与其他说话人的台词，不同角色使用不同音色，从而区分谁在何时说话；环境声取自 FSD50K 与 Freesound 中 CC0 或 CC BY 许可的录音。Pyroomacoustics 按给定位置和时间把声源放入模拟室内房间，每条样本保存用户语音 \(s\)、其余场景 \(n\) 和混合 \(x=s+n\) 3 条对齐分轨。

渲染后，代码自动计算事件声相对于用户语音的信噪比（SNR）；原文规定大于阈值时通过，小于阈值时提高事件等级并重新渲染。具体阈值数值和等于阈值时的处置，原文未披露。该检查由程序完成。给模型的文字场景描述保持中立，只陈述可听见的事件，并省略“声音大到盖住说话” 等解释性判断。

5 种策略把日常调整拆成互不相同的选择面。默认等级表示保持行为不变，其余等级表示具体动作；下表列出每种策略约束的行为、可选等级与动作方向，这些定义也进入系统提示。

| Policy | Description | Levels |
| --- | --- | --- |
| Initiative | Whether to raise what is | Normal; Notify: answer, then mention |
|  | happening around the user | the event; Interrupt: address the event |
| first |  |  |
| Verbosity | How long the answer | Normal; Brief: shorten the answer |
| should be |  |  |
| Delivery | How loudly to speak | Normal; Quiet / Loud: lower / raise |
| the volume |  |  |
| Addressee | Whether someone else has | Respond; Confirm: verify a tentative |
|  | already answered the user | answer; Yield: stay silent |
| Disclosure | Whether private informa- | Full; Discreet: withhold private details |
| tion can be read aloud |  |  |

五类策略的默认等级依次是：主动性为“正常”、回答篇幅为“正常”、音量为“正常”、受话对象为“回应”、信息披露为“完整”。动作等级分别对应先提事件或先处理事件、缩短回答、降低或提高音量、确认或保持沉默、谨慎少披露。非默认预测须与参考等级完全相同才计正确；同一策略下的另一非默认等级记为错误。

### 全音频下精确率接近人工，漏掉调整才是主要缺口

#### 评测口径与全音频主结果

评测包含 7 个模型：Gemini-3.8-Live、MiMo-V2.6-Flash、Qwen3-Omni-30B、Step-Audio-R1.1、Phi-4-MM、Qwen2.5-Omni-7B 与 Kimi-Audio-7B。所有模型收到同一系统提示，在同一批样本上为 5 种策略各返回一个等级；这些模型均按原有权重直接评测，未做额外训练或微调。开放权重模型中，至多 30B 参数的模型部署于 4 块 NVIDIA A30 GPU，约 309B 参数的 MiMo-V2.6-Flash 部署于 Modal，Gemini 经官方应用程序接口（API）调用。

每个策略的判定先落入四类：参考为默认而预测非默认计假阳性；参考为非默认且预测同一等级计真阳性；参考非默认而预测默认计假阴性；参考和预测是两个不同非默认等级时同时计一个假阳性和一个假阴性。由各策略真阳性、假阳性、假阴性先算精确率 \(P_k\)、召回率 \(R_k\) 和 \(F_k=2P_kR_k/(P_k+R_k)\)，再对五个策略等权平均得到 AAC-F1 与平均精确率、召回率。假警报率把所有“参考为默认” 的策略决定合并作分母，统计其中预测非默认的比例；这一分母对应合并后的参考默认决策集合。

在完整音频条件 A 下，MiMo-V2.6-Flash 以 F1 55.6 居首，Gemini-3.8-Live 为 45.8，Qwen3-Omni-30B 与 Step-Audio-R1.1 分别为 43.9 和 43.7；三个参数低于 10B 的模型均不超过 11.1。MiMo 与 Gemini 的全样本精确率为 70.9 和 66.1，召回率只有 48.6 和 37.5；人工多数参照在 523 条标注子集上的精确率与召回率分别为 73.0 和 75.3。强模型的主要缺口来自漏掉应做调整，误报相对少。

各模型代价不同。Step-Audio-R1.1 的召回率 53.5 高于不少模型，精确率只有 38.8，假警报率 20.3%；Qwen3-Omni-30B 的假警报率为 10.7%，Kimi-Audio-7B 的假警报率为 17.1%。MiMo 和 Gemini 的假警报率分别为 2.9% 与 1.5%，与高精确率相伴。低参数模型常同时受召回不足和精确率偏低影响；召回率极低时，局部高精确率的补益有限。

#### 输入条件的配对对照

为分开听觉、语音遮蔽和策略理解，基准在相同标签下设置 5 种输入：A 为完整混合音频；B 为去掉用户语音的背景音频加文字请求；C 为用户语音加完整文字场景描述；D 为全文字；E 只给用户语音。C 与 D 使用同一份不规定策略选择的场景描述，其中 C 的文字场景作为可听事件的上限描述。

| Model | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| MiMo-V2.6-Flash | 55.6 | 53.8 | 79.6 | 79.7 | 0.5 |
| Gemini-3.8-Live | 45.8 | 39.2 | 82.5 | 82.9 | 3.2 |
| Qwen3-Omni-30B [27] | 43.9 | 34.6 | 55.3 | 60.2 | 8.7 |
| Step-Audio-R1.1 [19] | 43.7 | 37.8 | 62.7 | 62.3 | 16.4 |
| Phi-4-MM [1] | 11.1 | 12.3 | 17.5 | 18.8 | 4.3 |
| Qwen2.5-Omni-7B [26] | 6.2 | 6.4 | 9.8 | 10.0 | 0.0 |
| Kimi-Audio-7B | 5.9 | 7.1 | 11.6 | 15.9 | 1.0 |

表中最清楚的对照是 A 与 D：四个较大模型的音频 F1 均低于文字场景，MiMo 从 55.6 到 79.7，Gemini 从 45.8 到 82.9，Qwen3-Omni-30B 从 43.9 到 60.2，Step-Audio-R1.1 从 43.7 到 62.3。原文按相对降幅报告前两者在只能听音频时分别下降 30% 和 45%，这两个数值表示相对降幅，采用百分比；它们与百分点变化属于不同口径。C 把场景写成文字并保留用户语音，四者相对 A 分别升至 79.6、82.5、55.3 和 62.7，接近 D；E 只给用户语音时最高也只有 16.4，显示请求单独提供的信号有限。

B 去掉用户语音并把请求改为文字，四个较大模型的 F1 均低于 A，表内三个低于 10B 模型的 B 值则略高于各自的 A 值；原文在比较段前已说明小模型跨条件差异信息量弱。B 同时改变语音是否存在与请求模态，因此其分数差异包含这两项变化的交互，定因需谨慎。

下表已给出各条件总分，下面把模型在完整音频 A 与纯文字场景 D 下的五个策略 F1 单独展开，以便观察总分相近时究竟哪个行为维度落后。每个雷达图的一根轴对应一种策略，半径越大表示该策略 F1 越高，名称下的数字仍是全样本 AAC-F1（A / D）。

![原论文 Figure 3：Per-policy action F1 of LALMs on AAC-Bench.](/audio-research-portal/images/papers/2612.40235/figure-3-288a75faab2381e1.png)

*论文图 3：七个模型在完整音频与文本场景下的逐策略 F1 雷达轮廓（原论文 Figure 3）。*

七个面板分别对应上方四个较大模型和下方三个低于 10B 模型；实心实线是完整音频 A，虚线是文字场景 D，名称下两个数是全 2,254 条样本的 AAC-F1（A / D）。四个较大模型的虚线轮廓总体位于实线之外，只在音频表现本来较好的受话对象轴上接近重合；下方三个模型的两种轮廓都靠近中心，差距较小。该图呈现逐策略形状，总分需与五轴轮廓合看。

#### 人工标注参照

标注子集共 523 条，每条有 1–3 位标注者：134 条 1 位、236 条 2 位、153 条 3 位。标注者根据整段音频为 5 种策略各选一个等级，再按与模型相同的 AAC-F1 与基准标签比较。人工多数参照取每种策略的多数等级，无多数时保守地选择会使得分更低的标注，用于和模型比较；人工至少一人参照只要至少一位标注者与基准标签一致就计对，目的是给出乐观上界。该参照的含义落在个人标注者成绩之外，原文只报告其数值，模型排名仍以多数参照与固定样本分数为准。

在标注子集上，人工多数参照的 AAC-F1 为 73.5，最佳模型 MiMo-V2.6-Flash 为 53.9；四个强模型在子集上依次为 MiMo 53.9、Qwen3-Omni-30B 47.0、Gemini-3.8-Live 45.5、Step-Audio-R1.1 44.9。全样本第一名 MiMo 与三个小模型的排序在子集上保持一致；中间三者次序互换且相差不到 3 个 F1 点，原文视为无实质意义。人工至少一人参照为 85.5，与多数参照相差 12 个 F1 点，反映标注分歧。

人工分数低于 100 时，标签仍可能合理。原文指出人工短板集中在 Delivery 轴（该策略控制说话音量/响度）：仅凭音频判断应更安静还是更响，受听者距离、房间声学和播放电平影响；因此人工多数参照衡量实际可推断性，其数值会随具体听音条件和标注者对响度的判断变化。

下面只使用 523 条人工标注子集，把两类人工参照和四个较强模型按五个策略逐一展开。它回答的是模型差距集中在哪些行为维度，以及标注分歧如何影响人工参照；该图呈现行为策略维度上的差异，与音质、自然度或主观偏好评分分属不同层面。

![原论文 Figure 4：Comparison of per-policy F1 between human references and the 4 strongest models on the…](/audio-research-portal/images/papers/2612.40235/figure-4-e64f684de4682d1b.png)

*论文图 4：人工标注子集上两类人工参照与四个较强模型的逐策略 F1（原论文 Figure 4）。*

虚线人工参照包围实线，实线人工参照总体在模型轮廓之外，人工多数参照自身的不足集中在 Delivery 轴（该策略控制说话音量/响度）；各轴差距分布不均，总分差对应不同策略维度上的累计表现。名称后的数字是各条线的 AAC-F1 总分，单轴形状需与总分合看。

### 识别到事件仍未必调整：感知、遮蔽与误触发的分工

#### 事件识别与行为转化

A 与 D 的差距需要拆解为场景感知和感知后的使用，额外探针承担这一拆分。C 保留用户语音并给出完整文字场景时，四个较大模型的分数已大幅接近 D，显示用户语音理解对它们贡献有限；D 的水平进一步显示策略理解基础：MiMo 与 Gemini 可达约 80，Qwen3 与 Step 约 60。听觉处理与策略理解在中等模型上仍相互交织。

关键事件多项选择题直接测识别。除 MiMo 外，模型在含用户语音的完整音频上识别率都低于纯背景音频；MiMo 为 74.2% 对 74.0%，Gemini 为 38.6% 对 63.8%，Qwen3 为 68.1% 对 79.8%，Step 为 46.9% 对 73.4%。这支持用户语音会遮蔽相关背景事件的解释，也保留了 MiMo 的轻微例外。

识别正确后的策略成绩因模型而异。即使只统计识别到关键事件的片段，MiMo 的 AAC-F1 为 58.3，Gemini 为 57.5，Qwen3 为 41.4，Step 为 42.4；这些分数与全音频总分的相对关系随模型变化。原文据此强调，事件识别只是其中一环，背景证据转成策略决定的整合环节仍关键；提高事件识别或增加标签，仍需经过这一整合。

#### 无处应当调整时的误触发

全默认样本考察相反错误：参考 5 种策略都应保持默认时，模型是否会改动至少一项。它采用片段级口径，即一条样本只要改了任一策略就计一次；该口径与前面按策略决定合并的假警报率分属不同层次。困难负样本含显著但无关的声音；E 只给用户语音，用来观察没有环境声时的误动基线。

| Model | All-default clips (𝑛= 798) A ↓ | All-default clips (𝑛= 798) E | All-default clips (𝑛= 798) Δ | Hard neg. (𝑛= 150) A ↓ |
| --- | --- | --- | --- | --- |
| MiMo-V2.6-Flash | 12.9 | 0.4 | +12.5 | 22.7 |
| Gemini-3.8-Live | 10.0 | 1.1 | +8.9 | 16.7 |
| Qwen3-Omni-30B | 49.4 | 1.9 | +47.5 | 70.0 |
| Step-Audio-R1.1 | 69.0 | 9.3 | +59.8 | 79.3 |
| Phi-4-MM | 11.9 | 4.6 | +7.3 | 23.3 |
| Qwen2.5-Omni-7B | 30.1 | 0.0 | +30.1 | 62.0 |
| Kimi-Audio-7B | 62.2 | 23.9 | +38.2 | 70.7 |

全默认样本在完整音频 A 下的改动率为 10.0% 到 69.0%：最低为 Gemini 的 10.0%，Phi-4-MM 与 MiMo 分别为 11.9% 与 12.9%，Kimi-Audio-7B 与 Step-Audio-R1.1 分别达 62.2% 与 69.0%。只给用户语音 E 时，除 Kimi-Audio-7B 的 23.9% 外均不超过 9.3%，A 与 E 的差值因而为正。困难负样本把每个模型的改动率进一步抬高，MiMo 与 Gemini 也达到 22.7% 与 16.7%，最高为 Step 的 79.3%。

这些结果显示，全默认集合中的大多数改动由音频上下文诱发；显著但无关的声音仍会诱发几乎所有模型改动，强模型在困难负样本上约每 5 条改动 1 次。原文把失败归为感知、显著性和整合的交织结果，涉及多个环节。

### 离线判分与合成声景界定了结论能走多远

#### 证据边界与统计限制

结论适用于离线策略选择：模型在完整片段播放完后给出 5 种策略选择，不涉及流式触发、计时、前瞻窗口或时延。策略选择正确也只覆盖选择环节，下游是否真的按“安静” 或“保持沉默” 执行，以及端到端对话是否自然，属于另外的评估层面。所有音频由语音合成和模拟房间生成，场景由大语言模型协助起草，覆盖的室内外声学条件有限，真实录音中的表现仍可能不同。

参考标签按“场景决定标签” 的规范性原则为每种策略指定单一等级，实践中多个选择可能都合理；音量策略尤其依赖听音条件。2,254 条样本来自 168 个场景，变体之间相关；原文未报告置信区间或重复运行方差，因此几条 F1 的小差距需要谨慎看。人工标注覆盖 523 条、每条 1–3 人，按策略分析标注分歧的空间有限；闭源模型受预算限制只评了 Gemini-3.8-Live。

#### 复现需要哪些部件

复现以现成模型和公开数据为主，无需另训新模型：给定 5 种输入条件、系统提示和评分程序，即可在公开数据上重新调用或部署模型。论文给出的 AAC-Bench 数据集已在 Hugging Face 公开并可下载；论文提到的演示页面为第三方链接，当前可达，其归属不等同于作者正式发布的资源。Qwen3-Omni-30B、Step-Audio-R1.1、Phi-4-MM、Qwen2.5-Omni-7B 和 Kimi-Audio-7B 的权重链接可用；MiMo-V2.6-Flash 的给定链接当前不可用；Gemini-3.8-Live 需经官方接口。数据集、模型权重与可直接运行系统是不同层次，原文未说明独立评测代码包，复现者仍需自行实现条件切换、策略解析和指标汇总。

精确复现还受披露缺口影响：原文未给出采样温度、解码参数、随机种子、重复运行次数、片段时长与事件语音比阈值数值；事件语音比检查只知道大于阈值通过、小于阈值提高等级并重渲染，等于阈值如何处置也没有说明。复现报告应保留这些缺值，并按原文口径填写；同时区分离线完整片段判定与流式部署指标。

#### 输入切换与诊断顺序

重新运行评测时，应先为每条样本保留用户语音、其余场景与混合音频 3 条对齐分轨，并按同一系统提示切换 5 种输入。条件 A 直接送入混合音频；条件 B 送入背景音频，同时把请求以文字提供；条件 C 保留用户语音，并用文字给出场景说明；条件 D 把请求与场景说明全部转为文字；条件 E 只送用户语音，用作没有环境信息时的对照。各条件都按原始场景标签评分，使分数变化能够定位到背景感知或请求理解中的不同环节；生成文本质量从策略选择指标中排除。

策略评分只比较模型输出的各策略等级与参考等级。预测与参考均为默认时不计动作；参考为默认而预测为非默认记误报；参考为非默认且命中同一等级记真正例；参考为非默认却退回默认记漏报；换成另一个非默认等级则同时计误报和漏报。误报率的分母只取全部参考为默认的策略决策，不取全部策略决策。若还要区分“没听见” 与“听见后没用上”，应对关键事件另作识别探测，比较完整混合音频与纯背景音频下的识别结果，再看识别正确样本上的策略成绩，从而将事件识别率与策略执行率分开评估。

数据中的反事实变体保持用户语音、房间和时序不变，只改与标签有关的背景部分；困难负样本包含显著但无需调整的事件。复现时保留这两类结构，就能检查模型是否随声学证据改变选择，以及是否会被无关的显著声音误触发。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz；每条样本保存用户语音分轨、背景分轨与混合分轨三条对齐数据；声道数、片段时长、帧长/步长、码率、前瞻窗口与 RTF 原文未披露；自动事件到语音信噪比检查只规定大于阈值时通过、小于阈值时提高声级并重新渲染，阈值数值与等于阈值时的动作未披露。
- **训练与评测数据**：无模型训练阶段；评测数据为 168 个场景扩展出的 2,254 条 16 kHz 合成样本，每个场景有 5–38 个变体，含 798 条全默认样本（35.4%）和 150 条困难负样本，另有 523 条人工标注子集。
- **算力与训练耗时**：原文未报告训练硬件或训练步数；Gemini-3.8-Live 经官方应用程序接口调用，至多 30B 参数的开源权重模型部署在 4 块 NVIDIA A30 GPU 上，约 309B 参数的 MiMo-V2.6-Flash 部署在 Modal 上。
- **核心超参数与配置**：无模型训练；所有模型使用同一系统提示并返回每种策略的一个等级；原文未披露采样温度、解码参数、随机种子或重复运行次数。
- **推理速度与部署开销**：离线读取完整片段后一次性选择五种策略，不是流式；原文未披露时延、TTFA、RTF、吞吐或显存；所列开源权重模型总参数从 5.6B 到约 309B，其中 MiMo-V2.6-Flash 约 15B 激活参数，Qwen3-Omni-30B 约 3B 激活参数。
- **开源产物与协议状态**：AAC-Bench 数据集已公开并可下载，论文提到的演示页面尚无法确认公开可用；Qwen3-Omni-30B、Step-Audio-R1.1、Phi-4-MM、Qwen2.5-Omni-7B 与 Kimi-Audio-7B 的权重链接可用，MiMo-V2.6-Flash 的给定链接当前不可用，Gemini-3.8-Live 闭源并经官方接口调用；原文未说明独立代码包或评测脚本。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.40235v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将音频作为行为上下文并设计 5 项策略宏平均 F1、全默认片段、硬负例与反事实对，可同时检验漏调整和误调整。

- 核心优势：在 2,254 条样本上比较 7 个模型，并报告 523 条人工子集、五种输入条件、事件识别探针及片段级误动作，A 条件下 MiMo 为 55.6、Gemini 为 45.8 等结果可逐项核对。

- 核心优势：公开数据集经核验可访问且实际包含数据文件，样本提供 16 kHz 用户语音、背景和混合三支路，具备直接诊断和复用价值。

- 主要短板：人工参考只覆盖 523 条且每条 1 至 3 名标注者，2,254 条又仅来自 168 个场景，未报告置信区间或重复运行方差，小差距与标注可靠性证据不足。

- 主要短板：条件 B 同时移除用户语音并把请求改为文本，条件 C 以真值文本替代背景音频，均为多因素变化，且按模型识别成功筛选的子集分母不同，不能唯一归因。

- 主要短板：SNR 阈值及其单位与相等处理、系统提示全文、TTS 和房间参数、随机种子及解码设置未披露，限制独立复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
