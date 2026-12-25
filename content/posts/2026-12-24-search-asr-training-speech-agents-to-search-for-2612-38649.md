---
title: "Search-ASR: Training Speech Agents to Search for Entity-Aware Speech Recognition"
date: 2026-12-24
draft: false
tags: [语音识别, 检索增强, 强化学习, 后训练, 基准测试]
categories: [论文速递]
description: "Search-ASR 通过四步后训练让 Qwen3-Omni 自主调用网页搜索，在实体基准上降低中英文错误率并提高实体召回，但保留搜索延迟与通用英文识别代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38649"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Search-ASR：让语音识别按需检索实体证据"
paper_digest_original_title: "Search-ASR: Training Speech Agents to Search for Entity-Aware Speech Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38649v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38649v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38649v1.pdf"
paper_digest_version_manifest_sha256: "f5dbd2cf61e72388ef243475ace2863830fa4670ffdf48e00be82abb0a718806"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"setting","id":"setting.post-training","label":"后训练"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Search-ASR 通过四步后训练让 Qwen3-Omni 自主调用网页搜索，在实体基准上降低中英文错误率并提高实体召回，但保留搜索延迟与通用英文识别代价。"
paper_digest_reader_sections: [{"heading":"新兴与长尾实体为何会让语音识别失手","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Search-ASR 把何时检索、查什么与何时停止交给语音代理","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四步后训练先学会调用工具，再学会少改、不改错","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"失败轨迹驱动的纯文本任务合成与能力边界校准","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"实体基准收益显著，但通用语音仍有识别与开销代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"搜索行为、空证据与合成数据揭示收益来源和失效面","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署边界、复现条件与哪些结论仍未被验证","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Yuezhang Peng"},{"affiliations":["Alibaba Token Hub, Alibaba Group","University of Science and Technology of China"],"name":"Hao-Xiang Xu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yuxin Liu"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Yunchong Xiao"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Jiajun He"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Wupeng Wang"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Peixin Chen"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Zhifu Gao"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Xie Chen"},{"affiliations":["Alibaba Token Hub, Alibaba Group"],"name":"Xiangang Li"}]
paper_digest_abstract_sha256: "5c439994418738ca9d5476590f2edfda2cc07bb6df6bbd046b8f17ca209ee227"
paper_digest_sidecars: {"citation.bib":{"sha256":"d6482cc6690c34b037a0d4a5e79c26d656bddc1cf9dd820d9f132484d9ddd0a2","url":"/audio-research-portal/client/papers/2026-12-24/2612-38649/citation.bib"},"citation.json":{"sha256":"37edbe542d71f9dd311dbb51dd472442ea88df33a0c134841063922ebe6f15b6","url":"/audio-research-portal/client/papers/2026-12-24/2612-38649/citation.json"},"citation.ris":{"sha256":"3121eab64184e53b826f3d2a21d698251921d983caf3fe087ff1c979bb9e3799","url":"/audio-research-portal/client/papers/2026-12-24/2612-38649/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2aa4695902b8527d2e1aed5cb85daf8e705cf1a75f2c9cb22414575f7d018891","url":"/audio-research-portal/client/papers/2026-12-24/2612-38649/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bf943dfa41deb6a238a4a2e5f9899893b1fa4275f6c591eb6f306fc836597e1e"
paper_digest_api_reader_plan_sha256: "675050f342615842cc16d5baf736729fc4e0c5f3f99899c39ec0b6d23d9dc175"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d225048ce4cd938ee922784abd1b9251e3d0e70b7c82b8366fbe515b31887a1d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "226cca28fcfd9d013f63d661d3ef84e7f4beecbd68c0d789882e7eed597c9942"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a47dad6f87cb0d8cbd6893ec30a96db5503b3bc4c34f99412750431c46fa8eb8"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Search-ASR：让语音识别按需检索实体证据

> 英文题目：*[Search-ASR: Training Speech Agents to Search for Entity-Aware Speech Recognition](https://arxiv.org/abs/2612.38649v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究条件**：[后训练](/audio-research-portal/papers/?concept=setting.post-training)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 8.0/10 | 可复现 7.8/10 | 工程/实践 6.0/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Yuezhang Peng：Alibaba Token Hub, Alibaba Group
- Hao-Xiang Xu：Alibaba Token Hub, Alibaba Group；University of Science and Technology of China
- Yuxin Liu：Shanghai Jiao Tong University
- Yunchong Xiao：Alibaba Token Hub, Alibaba Group
- Jiajun He：Alibaba Token Hub, Alibaba Group
- Wupeng Wang：Alibaba Token Hub, Alibaba Group
- Peixin Chen：Alibaba Token Hub, Alibaba Group
- Zhifu Gao：Alibaba Token Hub, Alibaba Group
- Xie Chen：Shanghai Jiao Tong University
- Xiangang Li：Alibaba Token Hub, Alibaba Group

## 📌 核心摘要

**问题与瓶颈：** 语音识别即使正确转写了大部分内容，仍可能在一个产品名、模型名、机构名或人名上出错，而这类实体往往决定整句的指称是否成立。模型参数中的知识随训练冻结，新出现和长尾实体会超出参数知识及预建热词表覆盖；声学读音与句内上下文虽能缩小候选集合，却未必足以确定标准拼写。原文引言以“Qwen 3.8 Max”为例，称所评七个开源 ASR 或大型音频语言模型均未拼对，说明仅增加语言知识或固定候选仍不能解决问题。

**方法与架构：** Search-ASR 以 Qwen3-Omni-30B-A3B-Instruct 为初始化模型，把是否搜索、如何构造查询、何时读取证据及何时停止转写交给同一策略，同时保留音频转写骨干。模型可调用内部实体检索与 Web 搜索；最终评测仅让 Web 结果生效，内部接口仍可见但查询返回空。查询可以带已确认的上下文，也允许并行调用工具，原文并不要求先内部检索再 Web 检索。工具结果被追加到推理上下文，没有给出名称相似度公式或固定阈值；在“Qwen 3.8 Max”的成功轨迹中，模型先形成“Quin”的初始假设，发起一次 Web 查询，再局部改正实体并保留句内其余内容。后训练依次包括冷启动监督微调、搜索强化学习、拒绝采样监督微调与混合数据强化学习。监督微调更新音频适配器和大语言模型（LLM）、冻结声学编码器；强化学习改用低秩适配（LoRA）更新 LLM，并冻结声学编码器和音频适配器。奖励同时约束最终转写、格式与工具过程，并在第二阶段加入训练口径的字错率、搜索漂移或漏搜等文本代理及编辑惩罚。

**实验与代价：** 在自建的 498 条英文和 395 条中文实体样本上，Qwen3-Omni 的英文词错率（WER）为 4.58%，Search-ASR 为 2.15%；中文由 4.91% 字错率（CER）降至 3.66%，对应论文摘要报告的 53.1% 与 25.5% 相对降幅。表内 Search-ASR 取得最低英文 WER，英文实体召回和英文 LLM 判分仅低于 Qwen3.5-Omni-Plus，中文 CER 高于（更差于）Qwen-Audio-3.0-Flash（3.66% 对 3.34%），中文实体召回也更低（64.81% 对 66.84%），中文 LLM 判分与后者并列最高。相同搜索提示但两工具均返回空时，英文 WER 为 2.88%、中文 CER 为 4.27%；恢复 Web 结果后分别降至 2.15% 和 3.66%。在 893 条配对评估中，模型对 457 条调用 Web 搜索；实体层面修正 90 个初始错误并引入 17 个新错误，净增 73 个正确实体语句。代价体现在一般识别：Common Voice 15 英文 WER 由 6.92% 升至 7.35%，LibriSpeech test-other 由 3.54% 升至 4.03%，但两个中文一般基准改善；相比频繁搜索的级联系统，Search-ASR 在一般基准上的搜索率为 7.90%，级联为 43.22%。

**适用边界与深读导览：** 结论主要成立于以 2026 年 6 月后 AI 模型、软件和代理为主的新兴实体集合；英文由 6 个文本到语音（TTS）声音合成并叠加噪声，中文由 5 名说话人录制，未覆盖任意领域的自发长对话或真实部署流量。直接转写与搜索设置使用不同提示，原文明确提醒不能把差异解释为工具访问的严格因果效应。合成任务以纯文本纠错输入训练查询和证据处理，存在与真实音频决策分布不一致的可能；训练判分、最终判分和参考生成分别使用不同 Qwen 系列模型，原文没有跨判分器或人工一致性结果。外部网页还会随时间和搜索接口变化。深读时应重点核查检索证据是否真正改变实体、纯文本强化学习是否诱导脱离音频的改写，以及实体收益、一般英语退化和检索开销之间的取舍。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/QwenAudio/FunResearch> — 链接可访问（HTTP 200）；含权重文件（.bin/.pt），许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/Gatsby1984/Search-ASR> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 新兴与长尾实体为何会让语音识别失手

自动语音识别（ASR）的目标是把输入音频 \(x\) 变为文本 \(y\)。整句大致可懂时，其中的产品名、人名、机构名或模型版本仍可能写错；这些实体只占一句话的少量词，却决定指称是否准确。论文用“Qwen 3.8 Max” 作样本：同一段英文录音里，7 个被评估的开源模型分别出现 Quin、Quint、Qun 或额外加入 Omni 等写法，参考文本为 Qwen 3.8 Max。附录把这个对比限定为样本级示例，用来说明难点集中在少数关键片段。

难点来自三方面。发音和整句上下文用于缩小候选，特定拼写仍需实体知识定夺；对音近名字，模型可能给出语音上合理而指称错误的词。新兴实体参数知识更新滞后，长尾实体训练覆盖有限，仅靠内部知识完成消歧较为困难。热词检索增强能提供外部候选，但覆盖范围受预建词表约束，候选名称之外还需要语境来判断语义。若把检索得到的音频相关上下文记作 \(c_x\)，检索增强识别在 \(p_\theta(y\mid x)\) 之外加入这一条件，写成 \(p_\theta(y\mid x,c_x)\)，其中 \(c_x\) 用于补充实体候选与语义依据。

Search-ASR 把检索变成语音代理的按需动作。代理先根据声学线索和整句语境形成初步转录，遇到标准拼写不确定的专有名词时构造查询，调用网页搜索或内部热词检索，读取候选名称与语义信息，并把证据放回后续历史，与原始音频一起决定最终转录。遇到普通表达时，代理直接结束并输出转录，无需调用工具。由此，何时查、查什么、采用哪条证据以及何时停止，都进入策略学习。

现成模型直接启用搜索会暴露新的风险。检索结果可能诱导无语音依据的增词、漏词或整句改写，也会把原本正确的实体改错；后续消融中，未经相应训练的 Qwen3-Omni 打开搜索后错误率大幅上升。因此训练目标同时覆盖搜索决策、证据使用与转录忠实度：只改有音频和证据支持的局部，其他内容保持原样。数据合成、奖励设计和行为分析均围绕这一目标组织。

### Search-ASR 把何时检索、查什么与何时停止交给语音代理

下图把推理闭环与两阶段后训练放在同一视图：上半部分是推理时的听、按需核实、再转录，下半部分说明先建立搜索交互能力，再压缩冗余搜索并提高转录忠实度。查询与证据构成 2 个方向的接口：语音代理向工具发出查询，工具把证据作为新的历史返回；最终输出是转录文本。

![原论文 Figure 2：Overview of Search-ASR. (a) The agent either transcribes directly or searches for entity…](/audio-research-portal/images/papers/2612.38649/figure-2-c61470df93a1597d.png)

*论文图 2：Search-ASR 推理闭环与两阶段后训练顺序：语音代理按需查询证据，再输出忠实转录（原论文 Figure 2）。*

流程示意显示，语音代理可以直接输出忠实转录，也可以先查询再结束；图中的能力缺口驱动合成模块在每轮强化学习前补充后续训练任务。第一阶段通过冷启动监督微调与搜索强化学习建立“会不会查、证据怎么用”，第二阶段通过拒绝采样监督微调与混合数据强化学习处理“该不该查、怎样只做有依据的改写”。

#### 查询、证据与结束动作

推理时，代理策略在每一步根据历史选择动作：用网页搜索或内部热词检索发出查询，或者结束并输出转录。查询返回的观察追加到历史，后续推理可见先前查询、工具响应和已有假设；从未发出查询时，流程退化为直接转录。执行层管理搜索预算与缓存，最终配置限定最多 7 轮交互、每个工具最多调用 3 次并分别计数。

检索与融合分属两个步骤。检索调用外部工具取得候选名称或语义片段；融合把音频表示、当前文本假设和工具返回的文本放进同一模型上下文，再由策略模型生成下一步动作或最终转录。工具响应作为后续上下文参与条件计算，训练时其词元损失被掩码。

**检索 × 融合 × 条件生成：** 检索是语音代理通过工具调用取得外部候选或语义证据，发生在当前生成历史之外；融合是把音频表示、初始假设和工具响应作为同一上下文条件交给策略生成。它不是两路声学与文本向量的拼接，也不是把检索文本交给独立分类器后再投票。

#### 教学切片：1 秒音频到文本转录

用中文基准中的 16 kHz 单声道录音截取 1 秒作为教学切片，原始波形为 16,000 个采样点的一维张量；中文评测语句实际长度为 6.60–16.56 秒，均值 10.44 秒，因此切片只用于追踪接口，不对应完整实体样本。波形进入 Qwen3-Omni 的声学编码器，再经音频适配器进入语言模型。论文未披露编码器层数、帧长、帧步长、每帧特征维度、适配器输出词元数、码本结构和码率，相关形状保留为未定接口。

若切片对应的初始假设出现不确定实体，模型先生成查询文本；工具返回的候选进入历史，下一轮再决定继续查询、换工具或输出转录。真实系统会把整条语句连同先前历史一起建模，1 秒片段只承担接口示意的角色。论文同样未给最终搜索推理的采样温度、声学编码器输出长度、热词检索向量索引或缓存键结构；可复现配置目前止于 7 轮上限、每工具 3 次上限与接口语义，编码器尺寸等项保持为未披露信息。

#### 推理预算与评测接口

最终评测使用 vLLM 推理，网页搜索通过 Google Serper，内部实体检索接口仍暴露，但所有查询返回空结果；成绩中的有效外部证据来自网页。直接转录基线使用单独提示，关闭搜索和结构化输出标签，温度设为 0；搜索启用版的温度在原文中未给出。论文报告的运行时信息止于交互轮数与调用上限，实时因子（RTF）、首词元延迟、搜索网络耗时、吞吐和峰值显存均为未披露项，部署评估需要另做测量。

### 四步后训练先学会调用工具，再学会少改、不改错

Search-ASR 以 Qwen3-Omni-30B-A3B-Instruct（总参数 30,000,000,000、激活参数 3,000,000,000）为初始化，做四步后训练：冷启动监督微调（SFT）、搜索强化学习（RL）、拒绝采样监督微调、混合数据强化学习。第一阶段建立搜索交互和证据使用，第二阶段压缩不必要搜索并提高转录忠实度；每一轮强化学习之前，都用前一步的监督微调模型发现能力缺口并合成新任务。声学编码器保持冻结，搜索能力来自后训练得到的策略变化。

#### 冷启动监督微调与搜索强化学习

两次监督微调都只对助手生成的推理、工具调用和最终转录计算损失，系统消息、用户输入与工具响应留在上下文中并掩码；掩码词元仍可被注意，损失按有效词元数归一。第一阶段使用 19,247 个样本，第二阶段使用 41,872 个样本，均训练 1 轮，学习率均为 0.000001，全局批大小分别为 128 和 256，最大序列长度均为 4,096。两阶段都更新音频适配器与语言模型；第二阶段初始化自第一阶段强化学习第 800 步检查点。

#### 拒绝采样监督微调与混合数据强化学习

拒绝采样监督微调在实体导向和通用 ASR 数据上，用转录分数、归一化字符错误率和交互有效性检查搜索引起的增词、漏词与改写，再将有效的检索校正轨迹和直接转录轨迹一并用于监督训练。第二阶段由此学习何时保持直接转录，以及检索后如何只改局部。

**拒绝采样 × 反向采样：** 拒绝采样是在监督微调之前，对当前模型已经生成的多条轨迹按分数和交互有效性筛选，再对保留轨迹做普通监督学习；本文没有反向采样或反向解码步骤。拒绝采样也不改变训练时逐词元的因果方向，工具响应仍只作为历史上下文而不计入损失。

两轮强化学习采用群体相对策略优化（GRPO）。第一阶段每输入采样 8 条轨迹，第二阶段采样 12 条；只优化助手生成的词元，工具响应作为上下文；优化对象为语言模型上的低秩适配（LoRA），秩 64、缩放系数 128，声学编码器与音频适配器均冻结。第一、二阶段 LoRA 学习率分别为 0.00001 与 0.0000025，KL 惩罚系数分别为 0.01 与 0.05，每设备批大小为 1，梯度累积步数分别为 16 与 48，动态采样均开启，最多重采 3 次。

奖励设计把搜索质量与转录忠实度分开约束。第一阶段奖励为答案分加 0.5 倍过程罚项和 0.2 倍思考格式罚项，搜索频率没有直接奖励，模型依据搜索是否改善转录来学习。第二阶段再加入 0.2 倍字符错误率奖励、0.2 倍编辑罚项和 0.3 倍搜索错误罚项，所有罚项非正；字符错误率只去空白后计算，奖励为 1 减该错误率并截到 0–1，编辑罚项按归一化插入、删除和替换计算并截到 1。搜索错误从搜索漂移、漏搜和忽视已有证据中至多取一类；搜索漂移和忽视已有证据只适用于实际搜索轨迹，漏搜只适用于没有搜索的轨迹。该项由语言模型裁判按文本证据判断，属于指标代理。

训练中的答案裁判分四档 0、0.7、0.9、1，评测的 LLM Judge 分三档 0、0.5、1.0，二者的模型、规则和用途均不同，应分别解读。训练裁判使用 Qwen-plus，原文披露评测裁判使用 Qwen3.6-Plus、温度 0；第二阶段奖励式与通用 R2 相差常数 0.2，该常数在 GRPO 组内中心化时抵消，不改变同组轨迹的相对优势。

### 失败轨迹驱动的纯文本任务合成与能力边界校准

强化学习需要模型当前能做对一部分、又会犯目标错误的样本，太容易和太难都缺少组内奖励差异。下图展示论文怎样从失败的语音交互轨迹中抽取能力缺口，再生成纯文本的 ASR 纠正任务，并用校验与难度校准把任务留在能力边界附近。流程包含种子轨迹收集、能力归因与任务生成、静态校验和基于三次纯文本采样的校准。

![原论文 Figure 3：Multi-agent data synthesis for Search-ASR.](/audio-research-portal/images/papers/2612.38649/figure-3-e97944c683829f9c.png)

*论文图 3：多智能体数据合成：从失败轨迹定位能力缺口，生成并校准纯文本 ASR 纠正任务（原论文 Figure 3）。*

流程示意中，第一步用前一阶段模型对种子语句采样多条轨迹，只保留至少有一次失败的样本；第二步由分析代理把最早的关键失败归到实体识别、不确定性判断、搜索规划、证据评估、转录忠实度五类之一；第三步生成、校验、修复或调整任务，最终只让三次有效轨迹中恰有 1 或 2 条正确的任务进入任务池。

#### 能力归因与局部纠正任务

每个 RL 阶段前，论文对每条内部中英文实体导向种子语句采集 8 条随机轨迹，记录模型输出与工具交互；8 条全成功则丢弃该样本，至少有 1 条失败则保留全部轨迹和参考文本。分析代理比较失败轨迹和可靠成功轨迹；缺少可靠成功时，辅助参照只由参考转写和已有交互证据构成，并明确标注为归因辅助。归因寻找最早且有证据支持的主失败，并说明触发条件、错误决策、后果与期望行为；只有共享同一失败机制才归为同一缺口，证据不足的样本被排除。

对一个缺口，生成代理计划并生成 10 个纯文本纠正任务，至少覆盖 5 个领域和 3 类实体，初始设计可按 2 个简单、5 个中等、3 个困难分配；任务保留原缺口机制和触发条件，同时改变实体、语境与干扰项，并避开源样本的中心实体和标志性表达。每个任务包含一份 ASR 草稿和只修改局部错误的参考文本，修改由上下文、音近或形近线索、可核实实体信息支持，修改段外逐字一致；转录忠实度任务还显式标出受保护片段。参考文本只用于计算奖励，能力标签、归因证据和生成理由作为元数据单独存放。

#### 校验、修复与难度校准

静态校验检查任务字段与工具定义、源记录一致性、修正段外逐字一致以及是否过度复用；通过后，用固定的前一阶段模型做 3 次纯文本采样。有效轨迹需要正常结束、答案可解析、工具调用与响应匹配，答错仍可构成有效轨迹。不足 3 条有效轨迹时，修复代理最多修 1 次可识别的任务或接口缺陷，再重复静态检查和 3 次新采样；仍未达标的任务直接淘汰。3 条全对进入简单池，恰有 1 或 2 条正确进入边界池，0 条正确进入困难池；边界任务直接保留。

简单任务由加难代理删除冗余提示、增强干扰或增加证据比较，困难任务由简化代理补充语境线索、降低歧义或移除与目标缺口无关的验证步骤；调整最多各做 1 次，再重复静态校验和 3 次新采样。只有 3 条轨迹都有效且恰有 1 或 2 条正确时，调整后的任务才进入最终任务池，其余任务直接淘汰。第一阶段从 9,000 个初始任务经静态校验通过 8,486 个（94.29%），再按执行有效性/至多一次修复结果留下 8,261 个有效任务进入分区，最终保留 6,584 个，占初始 73.16%；第二阶段从 5,000 个起始，静态校验通过 4,896 个（97.92%），执行有效性/修复后有效任务为 4,823 个，最终保留 4,257 个，占 85.14%。

### 实体基准收益显著，但通用语音仍有识别与开销代价

#### 评测口径与基准构成

实体基准主要覆盖 2026 年 6 月之后出现的人工智能模型、代理、软件和开发工具，也含机器人、汽车、消费电子、云基础设施与游戏。英文基准有 498 条语句、249 个唯一目标实体，文本平均 25.33 个词元，由文本转语音系统 Qwen-Audio-3.0-TTS-Plus 的 6 种音色合成并混入随机噪声，信噪比（SNR）为 18–28 dB，共 1.73 小时；中文基准有 395 条语句、200 个目标实体，由 5 位说话人录制为 16 kHz 单声道 WAV，共 1.15 小时。所有目标实体均从 Search-ASR 后训练数据中排除。通用识别另用 Common Voice 15 英中、LibriSpeech test-other 和 WenetSpeech test-net。

英文词错误率（WER）、中文字符错误率（CER）和实体召回都在 WeTextProcessing 逆文本归一化后计算；实体召回按归一化后的目标实体精确匹配，衡量目标名恢复情况，并与整句正确率互补。大语言模型裁判（LLM Judge）分数在逆文本归一化之前评最终转写，评分输入只含文本，不读取搜索轨迹；使用 Qwen3.6-Plus，温度 0，关闭思考模式，最多 256 个词元。评分为 1.0 时，去除标点、空白和连字符后文本、大小写与数字形式完全一致；只有大小写或同一数字的不同写法等差异时为 0.5；实体或实质内容错误时为 0.0。所有系统使用同一批 498 条英文和 395 条中文语句；闭源系统结果取于 2026 年 9 月。

#### 实体基准的主要对照

主结果中，Search-ASR 相对初始化 Qwen3-Omni 把英文 WER 从 4.58% 降到 2.15%，相对降幅 53.1%；中文 CER 从 4.91% 降到 3.66%，相对降幅 25.5%。英文实体召回从 63.86% 升到 80.12%，中文从 43.54% 升到 64.81%；LLM Judge 分数分别从 0.57 升到 0.70、从 0.36 升到 0.55。它在表中优于所有 7 个被评估开源基线的六项指标，并在全部被评估系统中取得最低英文 WER；英文实体召回和裁判分数排第二，中文裁判分数与 Qwen-Audio-3.0-Flash 并列最佳。其他系统在若干列更高：Qwen3.5-Omni-Plus 的英文实体召回为 82.13%、裁判分数为 0.71，高于 Search-ASR 的 80.12% 和 0.70；Qwen-Audio-3.0-Flash 的中文 CER 更低（3.34% 对 3.66%），中文实体召回更高（66.84% 对 64.81%）。

WER 和 CER 与实体指标存在方向差异。表中 Qwen3-ASR-1.7B 的英文 WER 为 3.12%，低于 Whisper-large-v3 的 3.23%，实体召回则为 74.10%，低于后者的 75.50%。Search-ASR 的英文 WER 低于 Qwen3.5-Omni-Plus，裁判分数略低。整句错误率会被大量普通词平均，目标名写错仍会严重破坏指代；实体召回只检查目标名出现，对整句多词或漏词缺少约束。当前结果限于自动指标，论文未列人工听测、置信区间或显著性检验，裁判分数属于自动评分代理。

#### 通用语音、搜索频率与级联对照

通用语音表现和推理开销见下图。三幅子图分别展示英文 WER 与中文 CER、网页搜索率和平均生成词元数；灰色是直接转录的 Qwen3-Omni，橙色是直接开启搜索的 Qwen3-Omni，蓝色与绿色分别是第一、第二阶段搜索模型。

![原论文 Figure 4：General ASR accuracy and inference overhead.](/audio-research-portal/images/papers/2612.38649/figure-4-a0082899d34517ca.png)

*论文图 4：通用语音识别的误差、网页搜索率与平均生成词元数：后训练降低搜索和输出开销（原论文 Figure 4）。*

图（a）的四个数据集上，橙色 Qwen3-Omni + search 都高于灰色直接转录；绿色 Search-ASR 相对蓝色第一阶段在四组均下降，英文两组仍高于灰色直接模型。（b）与（c）里，绿色柱在四组均低于蓝色第一阶段，生成词元数与搜索率仍高于灰色直接转录。原文给出的精确变化是：相对第一阶段，第二阶段把网页搜索率降低 31.6%–54.3%，生成词元数降低 5.2%–16.2%；相对直接 Qwen3-Omni，中文 CER 在 CV15-cn 和 WenetSpeech test-net 上分别降低 0.63 与 0.25 个百分点，英文 WER 和生成长度仍更高。

级联系统用 Qwen3.7-Max 在不看音频和参考文本的条件下拿 ASR 草稿去搜索改写。相对 Qwen3-Omni，它改善英文实体 WER、召回和裁判分数，却使中文实体 CER 变差，并把四个通用基准的错误率都抬高。Search-ASR 的通用搜索率为 7.90%，低于级联的 43.22%；在六个错误率基准中五个低于级联，CV15-en 是例外（7.35% 对 7.16%）。级联的中文实体召回 66.58% 和两个裁判分数高于 Search-ASR，Search-ASR 的英文实体召回 80.12% 高于该级联系统的 79.52%。Search-ASR 在 CV15-en 和 LS test-other 的 WER 分别为 7.35% 与 4.03%，仍高于 Qwen3-Omni 的 6.92% 与 3.54%。

### 搜索行为、空证据与合成数据揭示收益来源和失效面

#### 原始搜索为何会伤害识别

消融先给出警示：Qwen3-Omni 使用搜索启用提示并访问网页后，英文 WER 从 4.58% 升到 11.43%，中文 CER 从 4.91% 升到 29.95%；实体召回虽升到 66.27% 和 45.82%，裁判分数却从 0.57、0.36 降到 0.54、0.35。未经后训练的代理容易被搜索文本带偏，增加无关词或改写整句，收益被新增错误抵消。启用搜索与直接转录使用不同提示，该对比包含提示与工具两方面的系统差异，应按两种完整配置解读。

#### 证据、合成数据与阶段增益

对最终 Search-ASR，用同一搜索提示但让检索工具返回空响应时，英文 WER 为 2.88%、中文 CER 为 4.27%，均差于有网页结果的 2.15% 与 3.66%；恢复网页证据还把英文召回从 73.49% 提到 80.12%，中文从 56.96% 提到 64.81%，英文裁判分数从 0.63 提到 0.70，中文从 0.49 提到 0.55。合成数据也有独立贡献：去掉它后，第二阶段英文 WER 从 2.15% 退到 2.37%，中文从 3.66% 退到 3.84%，英文召回从 80.12% 降到 76.91%，中文从 64.81% 降到 62.78%；两种语言的裁判分数都下降 0.04。第一阶段也呈同方向增益。

#### 搜索语句中的净收益与证据缺口

行为图只统计 893 组配对评估里触发网页搜索的 457 条语句，平均每条被搜索语句发起 1.07 次网页调用。三个面板分别展示裁判分数相对直接转录的变化、实体由错转对或由对转错的转移，以及证据覆盖与最终错误构成。

![原论文 Figure 6：Search behavior among 457 utterances that invoke Web search.](/audio-research-portal/images/papers/2612.38649/figure-5-7d4a6684cf00cfe9.png)

> **图片来源：** 原论文 PDF 第 9 页（含图 6）

*论文图 5：触发网页搜索的 457 条语句：裁判分数变化、实体纠正转移与证据覆盖和错误构成（原论文 Figure 6）。*

图（a）的总体结果是 23.63% 的搜索语句裁判分数提高、70.02% 不变、6.35% 降低；英语为 25.82%、68.08%、6.10%，中文为 21.72%、71.72%、6.56%。（b）在 457 条中，90 条由错转对、17 条由对转错，净增 73 条；另有 265 条保持正确、85 条保持错误。净收益伴随改写风险，17 条新增实体错误说明检索仍会引入反效果。

汇总口径需要分清：图中的总体比例把英语与中文两组搜索语句放在同一分母后重算，属于按样本合并；英语和中文是子组，图中没有分别给出其分母，从百分比反推组内条数需要原始计数。按样本合并反映实际评测集构成，宏平均则给各语言相同权重；语言规模不一致时两者结果不同。

图（c）中，457 条搜索语句有 66.30% 的检索证据包含目标实体；在这个子集里最终实体正确率达到 97.03%。最终实体仍错误的 102 条里，93 条（91.18%）的证据缺少目标，只有 9 条（8.82%）证据已有目标却仍写错。这里的分母分别是 457 和 102，两项比例应分别解读。瓶颈主要在查询构造和覆盖率，证据已有但未采用的情形占少数。

这些观察还带有系统设置差异：直接转录与搜索启用使用不同提示，所得得失应理解为完整配置的行为对比，工具访问的因果效应需要更严格控制。论文未列不同随机种子或置信区间；17 条新增错误规模较小，却提示高风险实体场景需要人工审查或更严格的忠实度约束。

### 部署边界、复现条件与哪些结论仍未被验证

#### 证据范围与部署代价

结论的外部边界首先来自基准。目标实体集中在人工智能与科技相关的新兴名称，英文由文本转语音合成后加噪，中文由 5 位说话人录制；这一设置控制实体知识难度，覆盖范围限于特定声学与领域条件，口音、方言、远场、多人交谈、领域术语和真实搜索会话仍需另行评估。通用基准补充了 Common Voice、LibriSpeech 与 WenetSpeech，人工听测和真实产品级延迟仍待补充；LLM Judge 属于自动评分代理，可能受参考文本和提示影响。论文未列多次运行的方差、置信区间或显著性检验，主表排序对应本次评测结果。

工程代价也需要计入。Search-ASR 依赖外部网页搜索，最终评测只依赖 Serper 返回；网页内容和排序随时间变化，复现同一分数要固定时间窗口、搜索服务和裁判版本。推理最多 7 轮、每工具最多 3 次，论文未给实时因子（RTF）、首词元延迟、网络往返、吞吐、峰值显存或搜索费用，分块流式与缓存策略也未说明。第二阶段把相对第一阶段的搜索率降低 31.6%–54.3%，通用英文识别仍差于直接模型，按需搜索带有明确代价。

#### 复现资源与选型判断

复现资源方面，作者代码仓库与 Hugging Face 模型仓库当前可访问，代码仓库的 README 文档覆盖不完整；论文称中英文实体基准也公开，并指向 GitHub 与 Hugging Face 仓库；内部中英文种子数据、合成任务和完整裁判日志的公开范围仍待确认。端到端复现所需的安装说明、依赖版本、权重许可、搜索密钥和 vLLM 配置在现有公开说明中覆盖有限；代码与权重是复现的基础，完整训练流程还需要上述配套材料。原文给出两阶段 SFT 样本数、LoRA 与 GRPO 超参、裁判规则、系统提示、轨迹示例和合成任务统计，训练总时长、最终可部署参数规模与完整随机种子表仍未披露。

音频与语音方向的研究生可以把这篇工作当作工具使用型 ASR 的完整样本：它展示如何把实体识别失败拆成不确定性判断、查询规划、证据评估和忠实转录，并用多阶段后训练分别约束。选型时先看任务是否真的包含长尾实体、是否允许联网和接受搜索延迟；若强调通用英文 WER、无网络或低延迟，直接转录基线仍可能更合适。使用搜索结果改词时，最终还需要声学忠实度检查和可追溯证据；裁判分数高分只说明自动评分表现，听感与事实无误仍要靠专门验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：中文基准为 16 kHz 单声道 WAV，5 位说话人，语句 6.60–16.56 秒、均值 10.44 秒；英文基准由文本转语音系统 Qwen-Audio-3.0-TTS-Plus 的六种音色合成并加入 18–28 dB 噪声。声学编码器帧长、步长、特征维度、码率、输出帧率与推理 RTF 原文未披露。
- **训练与评测数据**：训练使用内部中英文实体导向 ASR 种子数据与能力缺口合成任务；两阶段 SFT 分别使用 19,247 和 41,872 个样本；第一阶段强化学习由 9,000 个合成任务最终保留 6,584 个，第二阶段由 5,000 个保留 4,257 个；基准目标实体全部排除于后训练数据。评测使用 498 条英文、395 条中文实体语句，另有 Common Voice 15 英中、LibriSpeech test-other 与 WenetSpeech test-net。
- **算力与训练耗时**：每个训练与评测节点配置 8 张 NVIDIA H100 GPU；节点总数、训练总步数、总时长与能耗原文未披露；推理使用 vLLM。
- **核心超参数与配置**：两阶段 SFT 均 1 轮，学习率 0.000001，全局批大小 128/256，最大序列 4,096 词元；第二阶段初始化自第一阶段 RL 第 800 步检查点。GRPO 使用低秩适配，秩 64、缩放系数 128，学习率 0.00001/0.0000025，KL 系数 0.01/0.05，每输入采样 8/12 条，梯度累积 16/48；SFT 更新音频适配器与语言模型，RL 只优化语言模型 LoRA，声学编码器冻结；直接转录和评测裁判温度 0，搜索推理温度未披露。
- **推理速度与部署开销**：vLLM 推理，最多 7 轮交互，每个工具最多 3 次且分别计数；网页搜索通过 Google Serper，内部实体检索接口在最终评测返回空结果。骨干为 Qwen3-Omni-30B-A3B-Instruct；最终部署参数规模、RTF、首 token 延迟、网络往返、吞吐与峰值显存原文未披露。第二阶段相对第一阶段把网页搜索率降低 31.6%–54.3%，生成词元数降低 5.2%–16.2%。
- **开源产物与协议状态**：作者代码仓库 <https://github.com/QwenAudio/FunResearch> 当前可访问，README 覆盖不完整；模型权重 <https://huggingface.co/Gatsby1984/Search-ASR> 当前可访问；论文称中英文实体基准公开，但未给相应数据仓库链接；完整训练能否直接运行未说明。
- **附录与补充材料要点**：附录给出五个合成智能体的角色提示、两阶段 SFT 与 GRPO 超参、基准构建和统计、评测提示、训练裁判提示、合成任务统计及两条完整搜索轨迹；未报告训练总时长、最终部署参数规模、RTF、首 token 延迟或峰值显存。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38649v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：把是否搜索、查询构造、证据读取与停止转写纳入同一策略，并配套多阶段 SFT/GRPO 与多代理合成任务。

- 核心优势：在自建实体焦点基准上相对 Qwen3-Omni 将英文 WER 由 4.58% 降至 2.15%、中文 CER 由 4.91% 降至 3.66%，对表内七个被评估开源基线的六项指标均领先。

- 核心优势：空返回、w/o synth. 与 893 条配对行为分析共同支持检索响应和合成数据的贡献，同时披露净修正 73 个实体但引入 17 个新错。

- 主要短板：主指标并非全部领先：中文 CER 3.66% 高于 Qwen-Audio-3.0-Flash 的 3.34%，中文实体召回 64.81% 低于其 66.84%，英文召回和判分低于 Qwen3.5-Omni-Plus，且两个英文一般 ASR 基准较初始化模型退化。

- 主要短板：直接转写与搜索设置提示不同，强化学习合成任务又是纯文本纠错，训练判分与最终判分使用不同 Qwen 模型且无一致性报告，限制严格因果解释。

- 主要短板：效率仅以搜索率、调用次数和生成词元数描述，没有端到端时延、吞吐、能耗、置信区间或固定检索日期与缓存说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
