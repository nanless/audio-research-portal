---
title: "Imagining: Text-Only Training for Streaming Omni-Modal Interaction"
date: 2026-12-24
draft: false
tags: [音视频理解, SFT, 流式处理]
categories: [论文速递]
description: "面向按秒判停且多模态时序数据昂贵的流式交互，Imagining 只微调轮次式 Qwen3-Omni 的语言部件，用 36,000 条逐秒文本想象对话学习回答或沉默，在六项文本查询基准中五项领先，却在 OVBench 位列第三，且缺少真实多模态训练对照、时延与完整复现配置。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38500"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Imagining：用纯文本逐秒对话训练流式全能交互"
paper_digest_original_title: "Imagining: Text-Only Training for Streaming Omni-Modal Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38500v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38500v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38500v1.pdf"
paper_digest_version_manifest_sha256: "32900013c3480dead6ee8dc29338dc671790c8c593056fa7723d1b5ad8b4980c"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "面向按秒判停且多模态时序数据昂贵的流式交互，Imagining 只微调轮次式 Qwen3-Omni 的语言部件，用 36,000 条逐秒文本想象对话学习回答或沉默，在六项文本查询基准中五项领先，却在 OVBench 位列第三，且缺少真实多模态训练对照、时延与完整复现配置。"
paper_digest_reader_sections: [{"heading":"按秒判停的流式交互为何受限于多模态时序数据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只更新语言部件：同一逐秒接口连接文本想象与真实多模态流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"任务卡驱动对话生成，代码校验逐秒格式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"加权逐词似然、因果方向与验证损失选点","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"六项流式基准：五项领先，OVBench 第三且优势不均衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"可迁移范围、未验证部署条件与复现边界","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong","Alibaba Token Hub"],"name":"Haolin He"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Zheqi Dai"},{"affiliations":["Alibaba Token Hub"],"name":"Yuan Feng"},{"affiliations":["Alibaba Token Hub","Fudan University"],"name":"Kexin Huang"},{"affiliations":["Alibaba Token Hub","Shanghai Jiao Tong University"],"name":"Yudi Shi"},{"affiliations":["Alibaba Token Hub","Shanghai Jiao Tong University"],"name":"Qi Chen"},{"affiliations":["The Chinese University of Hong Kong","Alibaba Token Hub"],"name":"Dongchao Yang"},{"affiliations":["Alibaba Token Hub"],"name":"Ziyue Jiang"},{"affiliations":["Alibaba Token Hub"],"name":"Qize Yang"},{"affiliations":["Alibaba Token Hub"],"name":"Hangrui Hu"},{"affiliations":["Alibaba Token Hub"],"name":"Yunfei Chu"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Qiuqiang Kong"}]
paper_digest_abstract_sha256: "8a3e35bdf35c8cc03f3695ffe8294f52b88a1ddbf81972a6ada6ffab4bcc015d"
paper_digest_sidecars: {"citation.bib":{"sha256":"d95280ad3d5d7280cee02dbc40d79acea717b6fd184b73d6738f5f10cf142278","url":"/audio-research-portal/client/papers/2026-12-24/2612-38500/citation.bib"},"citation.json":{"sha256":"eb0a4eb26bcd855c3b4f72d66065021b707800ac9e147f8cffbb7212147ae0c6","url":"/audio-research-portal/client/papers/2026-12-24/2612-38500/citation.json"},"citation.ris":{"sha256":"eede387b34ff5cb0e05ea58d2730d754b2bfca9b3bf77a7d1b886549c7689b3b","url":"/audio-research-portal/client/papers/2026-12-24/2612-38500/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3b1e3421461076fec8d8a5389af1cfcc404d9fc1b97c13e23e56129cab04758f","url":"/audio-research-portal/client/papers/2026-12-24/2612-38500/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4316385532ba643d1301885dafe39bc95b3a4b44c19aa2316bb887eef9514837"
paper_digest_api_reader_plan_sha256: "841919cb6e25b45483a9a9199feae172129e629066d5b4771a0aa35152f97675"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7badd9a13f5b1cafaecca87d14ad3408c499963e94ac2bec315606c8720fdce9"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9e5ed641076e9427fc9b0c8fa145a05223a8ba676c369b3b74928d624ce3cd3c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a3713c8e0c8cc03dd9efa374ab210560b2bb0d223c896ef4353265f2b376ed81"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "03ef65c6d9e3b2546e64f0d83627026f4cdf47945327f96b8b12ef453876ab7b"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Imagining：用纯文本逐秒对话训练流式全能交互

> 英文题目：*[Imagining: Text-Only Training for Streaming Omni-Modal Interaction](https://arxiv.org/abs/2612.38500v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Haolin He：The Chinese University of Hong Kong；Alibaba Token Hub
- Zheqi Dai：The Chinese University of Hong Kong
- Yuan Feng：Alibaba Token Hub
- Kexin Huang：Alibaba Token Hub；Fudan University
- Yudi Shi：Alibaba Token Hub；Shanghai Jiao Tong University
- Qi Chen：Alibaba Token Hub；Shanghai Jiao Tong University
- Dongchao Yang：The Chinese University of Hong Kong；Alibaba Token Hub
- Ziyue Jiang：Alibaba Token Hub
- Qize Yang：Alibaba Token Hub
- Hangrui Hu：Alibaba Token Hub
- Yunfei Chu：Alibaba Token Hub
- Qiuqiang Kong：The Chinese University of Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 流式全模态交互模型（streaming omni-modal interaction model, SOIM）按时间块持续接收音频、视频、同步音视频或文本，并在每个时间块决定输出文本还是保持静默，而不是像逐轮模型那样收到一次输入就立即回答。有效行为需要等待长间隔、记住早先请求，并让同一请求在多个后续事件出现时分别触发回答。难点在于获取带精确时间标注的长时多模态流：公开视频中的稀有事件检索和逐秒标注昂贵，合成视频又受时长限制并可能含伪影或缺少所需动作，因此瓶颈主要是带逐块监督的多模态交互数据。

**核心思路与方法架构：** 论文提出 Imagining，只在 Qwen3-Omni-30B-A3B-Instruct 的语言组件上做监督微调，视觉与音频编码器保持冻结，把“何时回复”的决策从按秒文本描述迁移到真实多模态输入。为构建监督，72 个规定目标与回复格式的任务卡（task card）各生成 500 条对话，共得到 36,000 条训练记录；每秒描述被写进用户消息，并配以回复目标或 `[silence]`。例如，训练描述“计时器响、秤显示 185 g”并附上“在响铃时读秤读数”，目标是“185 g”；前一秒没有响铃，目标是 `[silence]`，之后再无新响铃而读数变化时仍为静默。推理时删除仅用于训练的想象指令，保留共同系统提示，由冻结编码器编码真实帧和声音，语言组件仍在每个 1 秒块后生成文本或 `[silence]`。

**关键实验与核心代价：** 在 6 个基准共 23,705 个文本查询上，所有模型接收相同文本请求、同一时间点和同样采样帧率，并按各基准定义计分。OmniPro 上，本文模型的联合 F1（joint F1）为 22.69，高于最强可比基线 MiniCPM-o 4.5 的 22.61，原文指出差距仅 0.08 分。ProactiveVideoQA 按 ω = 0.5 的主动曲线下面积（proactive area under the curve, PAUC）计，本文模型为 36.11，高于 Sage-Interaction 的 35.71；StreamingBench 的正确回答比例（fraction of questions answered correctly）为 71.16，高于 Sage-Interaction 的 61.02，原文报告高出 10.14 分；OVO-Bench 按题或按测试点准确率（accuracy per question/per test point）计，本文模型为 69.16，高于最强基线 Sage-Interaction 的 59.93，原文报告高出 9.23 分。负结果同样明确：OVBench 的正确回答比例为 51.57，低于 Sage-Interaction 的 56.46，也低于 Realtime-Venus-Omni 的 53.57，距领先者 4.89 分。训练在 36,000 条文本对话上进行 500 次更新，有效批大小 128 条对话，第 250 次更新时验证损失最低 0.2696；原文未报告消融、重复运行方差或置信区间，也未报告显存、实时因子（real-time factor, RTF）、吞吐或响应时延。

**适用边界与深读导览：** 结论基于单一 Qwen3-Omni 基座和文本输出评测；6 个基准中，OmniPro 全程使用同步音视频，StreamingBench 含 1,500 个音视频问题及 250 个带音频的序列多选题，其余主要为视频输入，因而缺少音频单模态、语音与音乐、多基座和真实端到端时延的证据。作者将同时听取与说话的全双工委托、具身智能体和情感化回复列为未来外推用途，这些并未在本文实测。评估还关闭各基线的可选记忆功能、保留各模型自己的提示方式，并在超限时用 YaRN 扩展上下文，这是比较时必须保留的条件。深读值得沿着两个问题核对：逐秒静默监督如何同时处理长等待与多次触发，以及语言组件在文本时间线上学到的回答时机能否在真实声音和视频出现时仍然稳定，并以可接受的计算代价运行。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/HarlandZZC/Imagining> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 第三方资源：<https://github.com/InternLM/Sage-Interaction> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/HarlandZZC/Imagining> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 按秒判停的流式交互为何受限于多模态时序数据

轮次式模型把每个用户发言当成一次独立问答，收到一个轮次就立即回复；流式全能交互模型（SOIM）则把输入切成连续的 1 秒块，每块到达后都要在“现在用文本回答” 和“继续等待” 之间作决定。一个请求可能在很久以后才有足够证据，还可能在一次会话中触发多次回复；厨房计时器蜂鸣时读出秤的读数就是最小例子。这里的视频指无声的连续画面，音视频指同一秒内同步出现的画面与声音，文本既可以作为独立输入，也可承载用户请求。实现上，每秒组成一个轮次，用户消息放入这 1 秒的输入块及当秒文字，助手位置则填回复或 [silence]；原请求会留在对话历史中，模型需在后续各秒持续参照完整历史，当前块只是其中最新一段。

难点先出现在数据。只用音频或文本时，语音合成和声音事件合成可较容易拼出带停顿、插话和重叠说话的对话，但视频与音视频中“何时发生可回答事件” 很难靠翻找公开视频获得，找到后还要给每次请求与回复标精确时间戳；生成长视频又受片段长度、视觉伪影和事件缺失影响。训练监督由逐秒观察、用户请求以及助手每秒回复或沉默的标签共同构成，最终答案只是其中一类信息。制作时，任务卡规定目标、模态、作答时机、回复格式以及时长和回复次数的范围；语言模型在同一调用中写逐秒观察、用户请求和回复，代码再检查是否按秒覆盖完整、回复数量与格式是否合规，并对无须回复的每秒标为 [silence]。

文章先提出更基础的问题：已经见过并听过真实多模态的模型，是否只需从文本学会“何时说、说什么” 的决策，再把这项能力迁移到真实流？假设是判停策略对感知内容依赖较弱，主要依赖基于当前所见所闻作决定。Imagining 因此用逐秒文字描述替代真实画面和声音，对已有的轮次式 Qwen3-Omni 只微调语言部件；训练提示要求模型把每秒文字视为连续感知的一个切片，辨别仅视频、同步音视频与用户文字，并只依据描述想象当前内容。推理时保留共同系统提示、撤掉训练专用指令，再让原始视觉与音频编码器处理真实流，使请求格式和助手回复格式保持一致。

### 只更新语言部件：同一逐秒接口连接文本想象与真实多模态流

与轮次式 Qwen3-Omni-30B-A3B-Instruct（模型名标示总参数 30B、激活参数 3B 的混合专家版本）相比，保留的是视觉编码器、音频编码器和原有对话骨架；替换项是交互粒度与训练语料：一轮固定为 1 秒，助手目标为文本回复或 [silence]，训练时只给语言描述，推理时才接真实特征。训练中只有语言部件更新。多模态融合直接发生在一条交错的语言序列里，由用户请求与视觉、音频特征共同作为生成条件；该流程属于端到端单序列生成。

每个用户消息先给本秒观察，再给本秒文本请求。训练用 [Video-Only] 或 [Audio-Visual] 引导文字描述，用 [Text] 引导用户话语；无须回复的秒仍保留一个 [silence] 助手轮次作为明确监督，使模型学习等待。请求与观察按时间先后留在同一对话历史，后续秒仍可引用。下面 3 秒例子把“等到条件成立才回答” 的条件写得很清楚。

![原论文 Figure 2：Streaming Interaction over Three Seconds.](/audio-research-portal/images/papers/2612.38500/figure-2-21b9d0a4fa158621.png)

*论文图 2：三秒秤读数交互：蜂鸣秒回复 185 g，其余秒虽然读数变化仍保持沉默（原论文 Figure 2）。*

这段交互说明等待同样属于对请求的持续跟踪。0–1 秒没有蜂鸣，即使秤已显示 183 g 也必须保持沉默；1–2 秒蜂鸣与 185 g 同时出现，才输出一次 185 g；2–3 秒读数变为 187 g 但蜂鸣条件已不成立，继续沉默。请求一直留在历史里，后续块需要继续遵守原请求的触发条件，再次看到数字时保持沉默。

#### 一秒样本如何走完两条分支

取上述 1–2 秒蜂鸣块，并设源视频为 1 帧/秒；历史中有用户请求和 0–1 秒的 [silence]。训练时，本秒输入把蜂鸣与读数合成文字描述，经分词成为词元编号序列；嵌入后的语言输入形状为 \(L\times d\)，\(L\) 含历史与当前观察，\(d\) 为语言部件特征维度。助手目标是“185 g” 对应词元，梯度只回到语言部件；原文未给 \(L\) 或 \(d\) 数值。

推理的同一秒块中，视觉分支把 1 张源帧送入冻结视觉编码器，得到 \(N_v\) 个视觉特征；音频分支把该秒同步波形送入冻结音频编码器，得到 \(N_a\) 个音频特征。二者映射到维度 \(d\) 后填到消息内交错的 <|video_pad|> 与 <|audio_pad|> 位置，再与历史、请求的词嵌入拼接，供语言部件使用的表示形状为 \(L\times d\)。原文未披露采样率、分辨率、编码器层数与切块数、\(N_v\)、\(N_a\)、\(d\) 及映射层；输入形态为连续编码器特征，内部帧率变化留待补充。

助手起始标记之后，语言部件沿词序自回归生成；条件满足就输出“185 g” 对应词元，否则输出 [silence]。本轮回复或标记追加到历史，供下 1 秒继续判断，所以 2–3 秒即使读数变为 187 g 仍可沿用已有蜂鸣条件而沉默。训练与推理都按前文预测下一个词元，时间方向始终由历史指向未来。原文未披露采样温度、贪心或随机解码、束搜索及具体停止规则。

#### 推理开关与未披露的时延

训练系统消息由共享提示和仅训练期追加的“文本想象” 指令组成，后者解释三个标签、1 秒块连续性与跨块动作延续；推理只保留共享提示，其中规定无须回应时必须精确输出 [silence]。每来一个 1 秒块执行一次上述前向与生成。缓存策略、首字延迟（TTFA）、RTF（实时因子）、每块显存与吞吐及生成能否总在下一块到达前完成，均属于原文未报告的运行指标，当前只可确认按秒触发前向与生成。

### 任务卡驱动对话生成，代码校验逐秒格式

对话合成以任务卡为最小控制单元。72 张卡来自六项基准中各子类的技能定义，包含目标与模态、何时提问、回复格式、时长范围、回复次数范围；生成器和校验器只使用任务卡与技能定义，以降低样例泄漏。每张卡再配一段从独立语料随机抽取的英文段落，为场景或活动提供变化线索，最后由一个大语言模型一次调用写完整条逐秒记录。该模型名称与版本原文未披露。

下面的合成流程把任务卡与随机英文段落汇入一次语言模型调用，产出按秒排列的观察、请求与回复；任务卡还用虚线提前指定这条记录需要执行哪些格式检查。链路右端的校验器输入限于文本记录与任务卡选出的规则，真实视频、音频或基准答案留在链路之外。

![原论文 Figure 5：How Task Cards Guide Dialogue Generation and Format Validation.](/audio-research-portal/images/papers/2612.38500/figure-4-ff6f53f9b0b3f32c.png)

*论文图 4：任务卡与随机语料经语言模型生成逐秒文本记录，再由代码按任务卡校验格式（原论文 Figure 5）。*

虚线表示格式检查由任务卡决定，各任务可执行不同约束；实线把两项输入经语言模型写到一条纯文本记录，再送代码校验。任务卡更换时校验项随之更换，随机段落更换时场景变化而逐秒标签结构保持一致，这样把内容生成与结构合法性分开处理。

代码校验至少检查记录覆盖范围内每一秒且顺序完整、回复次数符合要求、特定任务格式正确。例如选择题的回复只能是代表某个选项的单个大写字母，直接计数必须写成不带其他内容的非负整数；无须回复的秒统一赋 [silence]。原文未说明校验失败后是重采样、修正还是丢弃，也未给失败率。

最终训练集为 72×500＝36,000 条，其中 31,776 条描述仅视频场景、4,224 条描述同步音视频场景；验证集另取每卡 25 条，共 1,800 条。两项训练构成相加正好等于总数，所披露训练集的模态只覆盖仅视频与同步音视频两类。原文的 8 秒刷卡支付记录有 5 秒回复、3 秒沉默，监督同时包含逐秒回复与逐秒沉默两类目标。

### 加权逐词似然、因果方向与验证损失选点

#### 回复词与沉默词的加权因果损失

训练集记为 \(D\)，每个对话 \(d\) 的损失先在对话内汇总，再对对话数取平均。对词元位置 \(t\)，模型用前序词元预测当前目标 \(x_{d,t}\)，逐位置损失为 \(\ell_{d,t}(\theta)=-\log p_\theta(x_{d,t}\mid x_{d,<t})\)，其中 \(\theta\) 是可训练的语言部件参数。这个方向从历史延伸到未来，从已生成词元指向下一个词元。

令 \(R_d\) 与 \(S_d\) 分别为文本回复词元位和 [silence] 轮次词元位，二者都包含每轮结束标记和尾随换行。对话损失写成 \(\left(\lambda\sum_{t\in R_d}\ell_{d,t}+\sum_{t\in S_d}\ell_{d,t}\right)/(|R_d|+|S_d|)\)，全训练目标再对对话取均值。\(R_d\) 的每个位置乘 \(\lambda\)，\(S_d\) 的位置权重为 1，分母仍按受监督词元数计一次，权重系数只影响分子中的损失贡献；原文未给 \(\lambda\) 的具体数值，它在损失中的相对强度需结合该数值判断。训练与验证检查点使用同一个 \(\lambda\)。

由于训练输入只有文本描述，视觉和音频编码器保持冻结，可训练路径只包含语言部件，所有梯度也只回到语言部件。每个 1 秒轮次的助手目标都受监督，历史中的助手回复与沉默标记保留给下 1 秒作条件。推理则在同一个因果方向下逐词元生成，直到本轮结束；沉默标记只在对话内部起占位作用，面向用户时无可见输出。

#### 优化设置与验证集选点

优化使用 AdamW，训练进行 500 次更新，每 50 次在固定 1,800 条验证对话上计算同一损失并按最小值选点。下面的两面板分别给出训练超参数表，以及验证损失随优化更新次数的变化；验证损失与检查点选择使用同一回复权重，选择依据限于该验证损失最小值。

![原论文 Figure 7：Training Hyperparameters and Validation Loss by Checkpoint.](/audio-research-portal/images/papers/2612.38500/figure-5-902d1c190ba9d93f.png)

*论文图 5：训练超参数表与验证损失曲线：最低损失出现在 250 次优化更新（原论文 Figure 7）。*

左表列出的设置包括峰值与最小学习率、50 次预热、余弦衰减、BF16、65,536 个词元上下文和有效批大小 32×4＝128 条对话；右曲线在 250 次更新处达到最低值 0.2696，橙色菱形标出该点。之后损失回升，到 500 次更新时仍高于该最低点，因此六项基准统一采用第 250 次更新的检查点。原文未披露 GPU、TPU 型号、数量或训练耗时。

### 六项流式基准：五项领先，OVBench 第三且优势不均衡

#### 同题同帧评测与分数口径

评测把 MiniCPM-o 4.5、Gander、Realtime-Venus-Omni、Sage-Interaction 与本模型放在同一批 23,705 个文本查询问题上重新运行。每项基准内，所有模型看到相同请求、相同到达时刻和相同采样帧率；各基线使用原生流式推理，关闭可选记忆功能，在五项基准沿用各自系统提示，OmniPro 改用任务说明；本模型六项都用共享系统提示和验证损失选出的第 250 次检查点。所有模型禁用语音合成，只输出文本。基线上限为 40,960 个词元，本模型为 65,536 个词元；输入加回复预算超限时，评测器用满足容量的最小整数倍 YaRN 扩展。

下表给出各基准的问题数、源视频帧率和输入模态。问题数既决定每个基准内部的计分样本量，也决定外层按问题数加权时的分母；源帧率与模态限定模型实际收到的流，因而后文分数必须连同这些输入条件一起理解。

| Benchmark | Questions | FPS | Input Modality |
| --- | --- | --- | --- |
| ProactiveVideoQA | 1,427 | 1 or 2 | Video |
| OmniPro | 2,700 | 1 | Audio-Visual |
| StreamingBench | 4,500 | 1 | Video and Audio-Visual |
| OVBench | 7,090 | 2 | Video |
| ODV-Bench | 6,348 | ∼1 | Video |
| OVO-Bench | 1,640 | 1 | Video |

六项问题数相加为 23,705；ProactiveVideoQA 为 1,427，OmniPro 为 2,700，StreamingBench 为 4,500，OVBench 为 7,090，ODV-Bench 为 6,348，OVO-Bench 为 1,640。帧率只计源流每秒帧数，重复同一帧送入编码器时观察信息保持同一份；ProactiveVideoQA 的网页视频取 2 帧/秒、其他子集取 1 帧/秒，ODV-Bench 按问题区间等分约取 1 帧/秒。

综合分先在每个任务或子集内按各自定义得到零到一的得分 \(s_c\)，再以原问题数 \(N_c\) 加权：\(100\sum_cN_cs_c/\sum_cN_c\)。一个问题即使有多个参考窗或测试点，也只向 \(N_c\) 计一次，同时全部进入该任务的 \(s_c\)；因此它属于按原问题数加权的任务分平均，区别于任务等权的简单宏平均与全样本合并准确率。例如 OVO-Bench 重复计数的 82 个问题产生 698 个测试点，任务内分母是 698，外层权重只用 82；ProactiveVideoQA 四个子集有 1,328、1,575、500、107 个参考窗，外层却按 500、326、500、101 个原问题加权。

ProactiveVideoQA 使用 \(\omega=0.5\) 的主动交互曲线下面积（PAUC）。每个参考窗初始分为 0.5，新回复按 \((1-\omega)t\) 的延迟替换当前得分，最终面积再除以 2 倍窗长；模型即使从不回复，0.5 的初始分也会给出 \(0.5/2=0.25\)，所以该分数属于连续曲线面积，越早覆盖参考内容越有利。

OmniPro 在每个任务内把 300 个问题的回复与参考事件池化。相邻回复片段只要间隔不超过 2 秒就合并并保留首片段时刻；回复与事件的候选配对仅在时间差不超过 3 秒时成立，随后按绝对时间差从小到大依次选最近者并移除双方。若内容检查失败，该对记 0 分，匹配双方随即退出后续配对。联合 F1 为 \(2C/(E+G)\)，其中 \(E\) 为模型回复数、\(G\) 为参考事件数、\(C\) 为匹配成功数；\(E\) 与 \(G\) 都为 0 时记 0。事件叙述等任务要得到五点量表的至少 3 分才通过，各任务分数四舍五入到 4 位小数后再对九个任务等权平均。

四项选择型基准都有三次作答机会：问题在时刻 \(T\) 给出，之后在 \(T\)、\(T+1\)、\(T+2\) 各允许一次回复且不重复题目。StreamingBench、OVBench 和 ODV-Bench 只取第一个非空回复，即使它错误或无法解析；无效回复算错。OVO-Bench 取三次中是否至少一次正确，正确一次得 1 分；其前向任务还在多个测试点分别重放截至该时刻的视频，单次作答中沉默记 0 分。ODV-Bench 对三次都沉默的问题从任务准确率分母剔除，但若整个任务无任一回答，该任务记 0 并仍按原问题数保留权重。

#### 主结果与最强基线对照

为把主要对照读清楚，下面压缩列出每项基准的同列最强基线、本模型得分；原文完整表 1 还列出 MiniCPM-o 4.5、Gander、Realtime-Venus-Omni 与 Sage-Interaction 的全部模型行。压缩表只删去重复基线行，不改变同列比较对象；所有分数按原文 0 到 100 的标度书写，不带百分号。

| 基准 | 本模型得分 | 同列最强基线模型与得分 |
| --- | --- | --- |
| ProactiveVideoQA | 36.11 | Sage-Interaction 35.71 |
| OmniPro | 22.69 | MiniCPM-o 4.5 22.61 |
| StreamingBench | 71.16 | Sage-Interaction 61.02 |
| OVBench | 51.57 | Sage-Interaction 56.46 |
| ODV-Bench | 57.14 | Sage-Interaction 55.39 |
| OVO-Bench | 69.16 | Sage-Interaction 59.93 |

压缩对照显示本模型在五项超过最强基线、在 OVBench 落后。原文报告 StreamingBench 和 OVO-Bench 的领先分别为 10.14 分和 9.23 分；ProactiveVideoQA 只领 0.40 分，OmniPro 对 MiniCPM-o 4.5 只领 0.08 分，原文未报告误差线，上述微弱差值宜按点估计理解。OVBench 则由 Sage-Interaction 以 56.46 分居首，Realtime-Venus-Omni 以 53.57 分次之，本模型 51.57 分居第三，落后首位 4.89 分。

雷达图把六项得分放到六个不同显示上限的轴上，便于同时比较 5 条模型曲线；六个轴分别对应六项基准，5 条曲线对应 5 种模型，读数用于观察整体轮廓，精确名次仍以表中数值与方向为准。

![原论文 Figure 1：Imagining turns Qwen3-Omni from a turn-based model into a streaming interaction model by…](/audio-research-portal/images/papers/2612.38500/figure-1-f24c199c8ab5fc28.png)

*论文图 1：六项流式基准雷达对比：本模型蓝色曲线五轴靠外，OVBench 轴落后（原论文 Figure 1）。*

蓝色实线在五个轴上靠外，OVBench 轴则由 Sage-Interaction 的橙色虚线越到外侧，对应表中 51.57 对 56.46 的落后。各轴显示上限不同，例如 ProactiveVideoQA 与 OmniPro 的轴分别截到 40 和 30，而 StreamingBench 与 OVO-Bench 截到 80，跨轴比较原始分前需按各轴量程换算。

#### 负结果与统计边界

这些结果只在文本查询、统一评测器和上述提示条件下成立。四个基线均关闭可选记忆功能；模型规模、提示和预训练来源存在差异；本模型上下文上限更高，且必要时才启用整数倍扩展。原文未报告多随机种子、置信区间或显著性检验；0.08 与 0.40 的微弱领先以及 OVBench 的第 3 名宜仅作点估计看待。该比较同时包含多个系统差异，尚未隔离纯文本训练这一单一因素。

### 可迁移范围、未验证部署条件与复现边界

#### 假设与证据覆盖

文章的核心假设是判停主要依赖决策而非精细感知，但实验没有直接检验这一点：没有把纯文本想象训练与真实多模态监督训练作等数据、等算力对照，也没有拆解任务卡技能、31,776 与 4,224 的模态比例或回复权重 \(\lambda\) 的贡献。因而五项领先可说明这条路线在该基准组合上有效，不能单独证明感知细节可完全由文本想象替代。

覆盖范围也窄于标题所称的全能输入。训练披露只含仅视频与同步音视频两类，没有仅音频场景；六项评测均用文本查询，所有模型禁用语音合成，没有纯音频流式基准，也没有真人长时间、多人或多设备交互检验。验证损失只来自 1,800 条同分布合成对话，不能代表真实流分布。

比较协议也限定了结论的适用面。六项评测都在同一批 23,705 个文本查询上重新运行五套模型，并按各基准内相同请求时间、相同帧采样率提供输入；各基线保留原生流式推理流程和通常系统提示，只有 OmniPro 改用任务说明。上下文和回复预算超过原生窗口时，统一用 YaRN 扩展，再按各自输出格式抽取回复并套用同一评分规则。因此五项领先对应的是这种重新运行与评测设置。

“按秒分块” 是接口结论，并不自动等于已验证实时系统。前述 TTFA、RTF、缓存、显存和吞吐均无报告，训练硬件也未说明；因此无法判断生成耗时是否会跨过下一块的到达时刻，更不能据此承诺固定延迟或生产部署资源。

#### 复现条件与工程判断

复现边界要分开看。作者代码仓库当前可访问，文档覆盖安装与微调但完整性标为部分；所给资源没有确认模型权重、36,000 条对话、1,800 条验证对话或可直接运行演示均可获得。即使拿到代码，完整复现还依赖基础模型 Qwen3-Omni-30B-A3B-Instruct、任务卡与独立英文语料的具体选择、未披露的 \(\lambda\)、解码策略和硬件环境。此外，用于全部六个基准的是验证损失最低的第 250 步检查点，该点在每 50 步一次的验证中取得 0.2696；这只能说明模型选择依赖同分布合成对话上的损失，不能替代对真实流分布的验证。

工程上，纯文本想象把昂贵的视频与音视频时序采集换成可规模化的文本生成，代价是监督描述必须覆盖真实流中会触发回答的线索，而且文字与编码器感知之间是否存在偏差尚待真实部署验证。现有证据适合把它看作一种低成本改造轮次式模型的路线，不足以承诺任意音频流都能可靠判停。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文以 1 秒为输入块；各基准源视频帧率为 1、2 或约 1 帧/秒，音频与视频按同一秒同步。音频采样率、位深、编码码率、声学帧长与步长、前瞻窗口、TTFA 和 RTF 均未披露；训练阶段也不输入真实音频波形。
- **训练与评测数据**：Imagining 自建 36,000 条纯文本对话，由 72 张任务卡各生成 500 条；其中 31,776 条描述仅视频场景、4,224 条描述同步音视频场景，另有每卡 25 条共 1,800 条验证对话。任务卡参考六项基准的子类技能但不查阅基准具体样例；随机英文段落只提供场景或活动线索。
- **算力与训练耗时**：原文未披露 GPU、TPU、CPU 型号、数量、互联方式或训练耗时；只报告对语言部件做 500 次优化更新、BF16 精度、有效批大小 128 条对话，以及使用 65,536 个词元上下文。
- **核心超参数与配置**：优化器 AdamW；Adam 的 β1、β2、ε 分别为 0.9、0.95、0.00000001；权重衰减 0.01，梯度裁剪范数 1.0；峰值与最小学习率为 0.00001 和 0.000001，余弦衰减，预热 50 次更新；有效批大小 32×4=128 条对话；上下文 65,536 个词元；BF16；训练 500 次更新，每 50 次评估检查点。回复词权重 λ、采样温度与解码策略未披露。
- **推理速度与部署开销**：原文未报告时延、吞吐、GPU 显存、TTFA、RTF 或每块计算量。基础模型名称为 Qwen3-Omni-30B-A3B-Instruct，即总参数 30B、激活参数 3B 的混合专家模型；本模型上下文上限为 65,536 个词元，四个基线为 40,960 个词元，超限时由评测器用满足容量的最小整数倍 YaRN 扩展。
- **开源产物与协议状态**：作者代码仓库当前可访问，文档覆盖安装与微调，完整性标为部分；所给资源未确认模型预训练或微调权重、36,000 条训练对话、1,800 条验证对话以及可直接运行演示均已公开，因此有代码不等于能直接复现完整模型。
- **附录与补充材料要点**：所见附录 A 给出六项基准的问题数、帧率、系统与回复格式、上下文扩展问题数加权口径。OmniPro 合并间隔不超过 2 秒的相邻回复，只有时间差不超过 3 秒才可配对，内容检查失败后双方不再匹配；OVO-Bench 三次机会中任一次正确即可得分，ODV-Bench 对三次均沉默的问题不计入任务分母，而整个任务无回答记 0。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38500v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 6 个公开基准共 23,705 条相同文本查询、相同时间点和帧率下，模型在 5/6 列居首，StreamingBench 为 71.16 对 61.02、OVO-Bench 为 69.16 对 59.93；同时 OmniPro 仅以 22.69 对 22.61 领先 0.08，OVBench 则以 51.57 低于 Sage-Interaction 的 56.46。

- 核心优势：提出由 72 个任务卡各生成 500 条、共 36,000 条逐秒带回复目标或[静默]目标的文本对话，并以代码校验覆盖全部秒及回复格式，形成可操作的数据构建流程。

- 核心优势：明确保持共享系统提示、仅在推理时删除附加想象指令，并将真实视频帧和音频经冻结编码器接入同一语言组件，训练与推理接口描述清楚。

- 主要短板：六个基准均未提供消融、未微调 Qwen 基线、多随机种子、置信区间或显著性检验；OmniPro 领先仅 0.08 且 OVBench 落后 4.89，难以把优势唯一归因于 Imagining。

- 主要短板：基线关闭可选记忆，提示与委托机制不同，原生上下文为 40,960 与 65,536 且可能采用不同 YaRN 扩展倍数，比较存在多因素混杂。

- 主要短板：论文宣称实时流式交互，却未报告 RTF、响应延迟、吞吐、显存、成本或测试硬件，评测只是分块重放与逐秒决策协议，部署可行性未实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
