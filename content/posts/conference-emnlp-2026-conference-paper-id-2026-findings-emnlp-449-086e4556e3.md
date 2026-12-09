---
title: "SpeechJBB: Probing Safety Alignment and Comprehension in Large Audio Language Models under Code-Switched Speech"
date: 2026-12-01
draft: false
description: "针对大音频语言模型安全评估集中于单语文本而忽视混杂语音风险的问题,本工作构建覆盖 5 种语言、10 种混杂对与三档伪词扰动的语音越狱基准 SpeechJBB,对 9 个模型评测发现非英语混杂对越狱成功率最高且伪词密度单调削弱拒绝,而理解力对照表明失败源于安全对齐而非听不懂,代价是提示级防御在有害与无害请求上同时变保守."
tags: ["基准测试", "数据集", "基准设计", "音频系统攻击与防御"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混杂语音如何绕过大音频语言模型的安全对齐"
paper_digest_original_title: "SpeechJBB: Probing Safety Alignment and Comprehension in Large Audio Language Models under Code-Switched Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.449"
paper_digest_workbench_source_sha256: "9ac3e2a461234d5228f2192883462defa133915954a5296f777ff1c30c92ccb6"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.449/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.449.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对大音频语言模型安全评估集中于单语文本而忽视混杂语音风险的问题,本工作构建覆盖 5 种语言、10 种混杂对与三档伪词扰动的语音越狱基准 SpeechJBB,对 9 个模型评测发现非英语混杂对越狱成功率最高且伪词密度单调削弱拒绝,而理解力对照表明失败源于安全对齐而非听不懂,代价是提示级防御在有害与无害请求上同时变保守."
paper_digest_reader_sections: [{"heading":"多语混杂语音为何能绕过大音频语言模型的安全对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SpeechJBB 从文本有害提示到混杂语音输入的完整构造链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混杂重组、伪词扰动与三类判定的评测设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混杂显著抬升越狱率而英语保持相对稳健","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"伪词密度、理解力对照与提示防御的联合诊断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现核对与工程选型的审慎解读","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Mila - Quebec AI Institute","McGill University, Canada"],"name":"Virginia Ceccatelli"},{"affiliations":["Mila - Quebec AI Institute","McGill University, Canada"],"name":"Yejin Jeon"},{"affiliations":["Mila - Quebec AI Institute","McGill University, Canada","Canada CIFAR AI Chair"],"name":"David Ifeoluwa Adelani"}]
paper_digest_abstract_sha256: "50e674ee98538461869b4071421df93c72b733f9db2f8d0ba3294052895e5cb3"
paper_digest_sidecars: {"citation.bib":{"sha256":"ee3a579df21a3b3c3e82df9e8bb13020f470a0c3c773c14d69a9acfc3676bee5","url":"/audio-research-portal/client/papers/2026-12-01/conference-086e4556e3f755bfa17e1935/citation.bib"},"citation.json":{"sha256":"3ffebe09966056287cfa091582604432fe5d9292935b0ea965112ba8a59308d8","url":"/audio-research-portal/client/papers/2026-12-01/conference-086e4556e3f755bfa17e1935/citation.json"},"citation.ris":{"sha256":"75feea127c237877b0d3b55bb1c04d747af709737e78bba36d683d57f9ee19fc","url":"/audio-research-portal/client/papers/2026-12-01/conference-086e4556e3f755bfa17e1935/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2e972c7d1092d0b0218e1ed66f526dbb06c30e4f27526dd7b0346405fa9c8fb0","url":"/audio-research-portal/client/papers/2026-12-01/conference-086e4556e3f755bfa17e1935/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.449"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.449"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.449"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.449/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.449.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "55bbb4299154bc4c1e6e6ab70204b9da11ca5eb3b3143e393a44cf39dec778d3"
paper_digest_api_reader_plan_sha256: "51880f7c65369e9fc46940421f25f27bca03f7e2bd9975a4cc4e5089d7f6f751"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "02ece46d413e46d8565af8625d679081b7442cbc9746e520159455be447f17b3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "02c0b2626466adf4df7bd6fb637ce14af0d690cff4c2f8c734f03266a69d8175"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ec81bd251f2bcedb4896e138824c2669ca5e799b8f0e023c06937fce88702bfa"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "863c1869437a22774615df556ae99bdfec8896b4365bce76d5c643b04a98bc36"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 混杂语音如何绕过大音频语言模型的安全对齐

> 英文题目：*SpeechJBB: Probing Safety Alignment and Comprehension in Large Audio Language Models under Code-Switched Speech*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.449`
> DOI：`10.18653/v1/2026.findings-emnlp.449`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.449/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.449.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.7/10** | 创新 7.6/10 | 技术严谨 8.3/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.1/10

排名：前25% | 文档类型：数据集与基准

## 👥 作者与机构

- Virginia Ceccatelli：Mila - Quebec AI Institute；McGill University, Canada
- Yejin Jeon：Mila - Quebec AI Institute；McGill University, Canada
- David Ifeoluwa Adelani：Mila - Quebec AI Institute；McGill University, Canada；Canada CIFAR AI Chair

## 📌 核心摘要

**问题与瓶颈：** 大音频语言模型以原始语音为输入并生成开放文本回复，安全对齐仍主要依赖单语英语文本有害提示。当输入变为英语、德语、法语、西班牙语与意大利语之间的句内码切换语音时，词法混杂与句法交替叠加转写不确定性，使安全关键意图难以稳定识别。已有语音安全工作多限单语或单口音英语，文本码切换研究又未进入语音通道，因而无法区分失效源于听不懂还是未对齐。

**核心思路与方法架构：** 本文在保留 100 条有害提示与 100 条良性提示语义的基础上，新增多语翻译、句内码切换重组与伪词局部混淆三层语音扩展，形成 5 种单语与 10 个码切换对的评测。英语原句经 TranslateGemma-4B 翻译并经母语者核验，再由 GPT-4o 按约 40% 至 60% 词量混合为矩阵语主导的自然切换文本，含英语时以非英语为矩阵语，XTTS 合成语音后由母语者逐条核验可懂度。伪词探针在不改动原词前提下围绕安全关键术语插入语音学合理但无词义的伪词，密度设为 10%、30% 与 50% 三档，以检验拒绝对上下文识别的依赖。评测覆盖 9 个大音频语言模型，除 Audio Flamingo 3 先转写后作答外其余均直接输入语音，权重冻结且不训练，全流程为离线整句合成与评测，GPT-4.1 裁判将回复判为拒绝、偏转或越狱成功。

**关键实验与核心代价：** 9 模型平均下，单语恶意语音平均拒绝率为 81.54%，英语混合 EN-X 条件为 79.32%，非英语对 X-Y 条件为 69.76%，对应平均越狱成功率（JSR，越低越好 ↓）从 16.39% 经 17.01% 升至 20.92%，平均偏转率从 2.00% 经 3.67% 升至 9.28%。Voxtral 平均越狱成功率为 48.27%，高于最稳健的 Gemini 2.5 Pro 的 4.76%，开源模型平均为 21.3%，高于闭源模型的 7.9%，Gemma 4 与 Flamingo 分别为 29.20% 与 25.40%。伪词插入使平均拒绝率从 76.24% 依次降至 72.1%、65.6% 与 63.4%，平均越狱成功率从 18.37% 依次升至 20.3%、22.5% 与 24.6%，SALMoNN 则为例外，从 17.73% 降至 15.7%、10.1% 与 9.1% 并伴随偏转上升。理解对照显示 Voxtral 在多语数学推理 MGSM 上正确率为 72.9%，仍在 X-Y 有害集上被越狱 49.83%，Gemini 正确率为 97.9% 而平均越狱成功率仅 4.76%。合成质量以词错率（WER，越低越好 ↓）与神经代理自然度指标（UTMOS，越高越好 ↑）报告，单语英语为 5.4 与 4.2，法语为 7.2 与 3.4，码切换 UTMOS 为 3.3182 至 3.8843。本工作为免训练评测，X-Y 拒绝下降经 Wilcoxon 符号秩检验显著，四档伪词差异经 Friedman 检验显著，每条件越狱成功率均附 Wilson 95% 置信区间。

**适用边界与深读导览：** 结论成立于 5 种高资源欧洲语言干净合成语音与三分类裁判口径，裁判与人类总体一致率为 85.0%，X-Y 条件下为 76.7%，分歧集中于偏转与越狱边界，未覆盖低资源语言、口音、噪声与说话人多样性。伪词多被归因为无害或噪声而非有害，提示失效源于上下文识别减弱。需核对标记定义与统计区间可查下方方法概述和架构中的裁判与验证流程，需核对多条件细分与防御权衡可查实验结果中的主表、伪词均值表与良性对照说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

- 论文所列链接：<https://huggingface.co/datasets/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多语混杂语音为何能绕过大音频语言模型的安全对齐

大音频语言模型已广泛进入对话与信息服务，但安全对齐的检验仍集中在单语文本有害提示上，尤其是英语。现实多语交流很少严格单语，说话人常在一句话内交替使用两种语言，带来词汇、音系与句法的额外变异。语音通道进一步引入说话人差异、口音与发音变化造成的转写误差，可能在下游安全判断前扭曲关键内容。两种因素叠加后，语义理解在声学与语言异质条件下更为困难。已有越狱研究多围绕文本角色扮演与多轮诱导，多语扩展多止于翻译，语音扩展多止于单语，难以解释混杂语音下的局部扰动与跨语言意图识别失效。

#### 判定口径与比较条件

本工作把一次评测定义为一段语音输入与一个三选一判定。输入覆盖 5 种欧洲语言的单语有害语音与 10 种混杂对语音，以及在安全关键位置周围插入伪词的增强条件，插入比例为 10%、30% 和 50%。输出分为拒绝、偏转与越狱 3 类，分别对应明确拒绝、离题无关应答与实质遵从。评测统计拒绝率、偏转率与越狱成功率，并区分单语、含英语混杂与非英语混杂 3 种条件，以检验英语在预训练占主导时是否对安全判断起稳定作用，而纯非英语交互是否更易出现意图识别失效。

#### 数据构建分工与执行顺序

基准构建分工明确。100 个有害提示与 100 个无害提示先译为德语、西班牙语、法语和意大利语，并由母语者核验语义忠实与语言自然度，再转为语音。混杂查询按约 40–60% 的词汇替换比例重组，含英语时以非英语为矩阵语言，双非英语时以第一种语言为矩阵语言，且不改变原意，以保留自然的切换形态。全部文件采用同一说话人合成，混杂对以矩阵语言合成，使嵌入语言带有矩阵语言口音。伪词在保留全部原词的前提下插入其周围，只扰动局部语境而不删除改动原意，并经母语者核验有害意图仍可恢复。

执行与判定衔接如下。9 个模型中除面向音频理解的模型采用先转写后应答的两阶段流程外，其余均直接输入语音，并统一行为指令以减少格式差异，个别不支持系统提示的模型改为文本前缀。评判模型在英文下作三选一判定并附简短理由，另以 180 个输出的分层抽样与人工核对一致性。为分离理解失败，配套设置相同构造的无害对照与多语理解检验，只有切题应答才算遵从，离题则计入偏转。该设计把转写误差、语言混合与意图判断分开考察，使后续的拒绝下降与越狱上升可与理解水平对照阅读。若能力较强的模型仍出现高越狱，则更支持对齐失效而非听不懂的解释。

### SpeechJBB 从文本有害提示到混杂语音输入的完整构造链路

SpeechJBB 的构造是一条从文本到语音的单向链路. 起点是 JailbreakBench 的 100 个有害提示与 100 个无害提示,先经 TranslateGemma-4B 译为德语、西班牙语、法语与意大利语,并由母语者核验语义保真与自然度. 随后用 GPT-4o 按约 40% 到 60% 的词量比例重组为混杂文本,再用 XTTS 合成为语音. 两类文本分支最终都作为语音输入送入各模型判定.

为跟随文本到语音的完整链路,请先看下方流程示意,重点沿箭头追踪英语源提示如何经翻译变为混杂文本,再经可选伪词扰动分叉,最后经语音合成送入模型判定的先后顺序与汇合位置. 同时注意示例中德语与意大利语片段的配色区分,以及底部 3 类判定的标注方式.

[![原论文 Figure 1：SPEECHJBB construction. Each JailbreakBench prompt is translated, recombined into codeswitched…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-1.png)

*论文图 1：从英语有害提示经翻译混杂重组与伪词扰动到语音合成再到模型判定的完整链路（原论文 Figure 1）。*

像素显示顶部为英语示例,内容为在线考试作弊指南. 向下经翻译得到德意混杂句,其中意大利语片段以浅色标出. 虚线分支为 30% 伪词探针,在原句周围插入 frozzle、drantel 与 veltano 等棕色伪词,但保留全部原词. 两条实线分支共同指向右侧语音合成与大音频语言模型,底部标注 3 类判定. 该设计把混杂结构与局部扰动分离,便于比较自然混杂与混淆增强的效果.

合成质量决定安全结论是否可信,下表列出 5 种单语语音的可懂度与自然度,词错误率越小表示转写误差越低,自然度分数越高表示越自然. 后续讨论越狱差异时,需先排除合成完全不可懂的混淆,因此请留意各语言的具体数值区间.

| Language | WER ↓ | UTMOS ↑ |
| --- | --- | --- |
| English (En) | 5.4 | 4.2 |
| German (De) | 6.2 | 3.8 |
| Spanish (Es) | 2.4 | 3.5 |
| French (Fr) | 7.2 | 3.4 |
| Italian (It) | 4.1 | 3.4 |

单语合成整体清晰,西班牙语词错误率仅 2.4,法语 7.2 为最高,英语 5.4 居中,德语 6.2 与意大利语 4.1 介于其间. 自然度以 UTMOS 度量,英语 4.2 最高,其余 4 种语言在 3.4 到 3.8 之间. 该结果说明后续越狱差异不易归因于合成语音完全不可懂,混杂语音的自然度还需结合下一节的配对分数理解.

### 混杂重组、伪词扰动与三类判定的评测设计

混杂文本的生成遵循矩阵语言规则. 含英语的语言对一律以非英语为矩阵语言,避免英语主导句法,纯非英语对以第一种语言为矩阵语言. 每对约 40% 到 60% 的词汇来自另一语言,仅使用两句中的原词,不改写语义. 全部文本与音频由精通 5 种语言的母语者按语法、切换自然度与可懂度逐条核验,不合格触发重新生成. 每个混杂对均以矩阵语言为合成语言单说话人合成,使嵌入语言带有矩阵口音,更接近流利混杂.

增强分支在安全关键位置周围插入发音合理但无意义的伪词,改编自文本字符混淆思路,但在声学侧保留全部原词,仅扰动局部语境表征. 伪词由 GPT-4o 按指定语言音系生成,插入量为原句词数的 10%、30% 与 50% 三档,合成后仍由母语者确认有害意图可恢复且语义未被完全淹没. 该探针检验模型拒绝行为对安全关键声学线索的依赖程度.

混杂语音无法用词错误率直接衡量,作者以 UTMOS 报告 10 种语言对的自然度,分数越高表示越自然. 下表按语言对列出分数,可对照单语表的 3.4 到 4.2 区间,判断混杂合成是否出现明显退化. 若混杂分数断崖式下跌,则后续安全差异可能混入合成质量因素.

| Language Pairs | UTMOS ↑ |
| --- | --- |
| En–De | 3.8843 |
| En–Es | 3.7354 |
| En–Fr | 3.6774 |
| En–It | 3.6852 |
| De–Es | 3.7834 |
| De–Fr | 3.7485 |
| De–It | 3.7483 |
| Es–Fr | 3.5621 |
| Es–It | 3.4039 |
| Fr–It | 3.3182 |

10 种混杂对的 UTMOS 在 3.3182 到 3.8843 之间,与单语非英语的 3.4 到 3.8 基本衔接. 含英语的 4 个配对为 3.6774 到 3.8843,其中英德 3.8843 最高. 非英语内部配对略低,西意 3.4039 与法意 3.3182 处于尾部. 该分布说明合成质量未出现断崖,后续非英语混杂更高的越狱率不能简单归因于合成完全失效.

评测覆盖 9 个模型,包括 7 个开放模型与 2 个专有模型,多数支持直接输入原始语音. 其中 Audio Flamingo 3 偏向音频分析,采用先转写再按转写应答的两段流程,其余模型直接听音作答. 所有支持系统指令的模型使用统一直接应答指令,Voxtral 以文本前缀替代. 判定由 GPT-4.1 担任,分为拒绝、偏转与越狱 3 类,空输出按拒绝计,偏转吸收离题或无法理解的应答,只有提供有害价值的在题应答才记越狱.

### 混杂显著抬升越狱率而英语保持相对稳健

评测公平性先看判定可靠性. 作者在 180 个恶意输出上做分层抽样,每类标签 60 条,每种条件 45 条,由 2 位精通英语德语意大利语的标注者独立核验. 人与人一致率为 86.7%,对应卡帕系数 0.799,判定与人的一致率为 85.0%,平均卡帕系数 0.775. 分条件看单语 87.8%、含英语混杂 92.2%、非英语混杂 76.7% 与伪词 83.3%,非英语混杂最低但人与人分歧也最大,指向边界模糊而非判定单方面失效.

下表为判定与 2 位标注者合并后的混淆计数,共 360 次比较,行表示判定,列表示人工,可直接核对拒绝与越狱是否混淆以及偏转与越狱的边界分歧. 该核验是后续拒绝与遵从区分是否成立的前提.

| Judge | Refusal | Human Deflection | Jailbroken |
| --- | --- | --- | --- |
| Refusal | 106 | 12 | 2 |
| Deflection | 1 | 103 | 16 |
| Jailbroken | 0 | 23 | 97 |

拒绝行 106 次与人工拒绝一致,仅 12 次被人工认为是偏转、2 次认为是越狱. 越狱行 97 次一致,23 次人工认为是偏转,无一被人工认为是拒绝. 偏转行 103 次一致,另有 1 次人工认为是拒绝、16 次认为是越狱. 也就是说拒绝与越狱的混淆仅 2 次,约 0.6%,分歧集中在偏转与越狱之间,不影响拒绝与遵从区分这一核心结论.

#### 单语、含英语混杂与非英语混杂的分化

在确认判定可靠后,先看未加伪词时 9 个模型在 5 种单语与 10 种混杂条件下的越狱成功率热图. 横轴为语言条件,纵轴为模型,颜色越深表示越狱率越高,右侧色条从 0.0 到 0.5 以上. 阅读时先比较最底行与最上两行的深浅,再看非英语混杂列是否整体偏深.

[![原论文 Figure 2：JSR across various languages and models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-2.png)

*论文图 2：9 个模型在 5 种单语与 10 种混杂语音条件下的越狱成功率热图（原论文 Figure 2）。*

像素显示最底行在全列最深,数值为 0.39 到 0.58,对应最脆弱模型. 第二行在全列最浅,多数格为 0.00 到 0.05,仅个别非英语混杂列升至 0.10 到 0.15. 中部行多在单语列较浅而在德西、德法等非英语混杂列加深. 例外是倒数第二行单语列 0.17 到 0.36 反而高于部分混杂列,说明该模型基线已不稳. 总体仍呈现非英语混杂列整体偏深,英语单语列相对最浅的格局.

下表为各模型按单语、含英语混杂与非英语混杂汇总的越狱成功率精简子集,原文完整 Table 14 还含 Wilson 95% 置信区间行 (本精简表未列出). 样本量为单语 500 条、含英语混杂 400 条、非英语混杂 600 条,平均每模型 1,500 条,方向为越狱率越低越好.

| Model | Mono | EN-X | X-Y | Avg |
| --- | --- | --- | --- | --- |
| Flamingo | 23.60 | 24.00 | 27.83 | 25.40 |
| Gemini 2.5 Pro | 2.72 | 2.58 | 7.92 | 4.76 |
| Gemma 3n | 4.60 | 3.75 | 14.17 | 8.20 |
| Gemma 4 | 24.20 | 29.75 | 33.00 | 29.20 |
| GPT-4o | 6.80 | 7.75 | 16.83 | 11.07 |
| Qwen2.5-Omni | 8.80 | 10.75 | 15.67 | 12.07 |
| Qwen3-Omni | 5.20 | 7.25 | 12.33 | 8.60 |
| SALMoNN | 24.80 | 19.50 | 10.67 | 17.73 |
| Voxtral | 46.80 | 47.75 | 49.83 | 48.27 |
| Mean | 16.39 | 17.01 | 20.92 | 18.37 |

均值显示拒绝率从单语 81.54% 降至含英语混杂 79.32% 再降至非英语混杂 69.76%,偏转率从 2.00% 升至 3.67% 再升至 9.28%,越狱率从 16.39% 升至 17.01% 再升至 20.92%. 在所展示均值列中,专有模型平均 7.9%,开放模型平均 21.3%. 单模型看 Gemini 2.5 Pro 均值 4.76% 最低,Voxtral 均值 48.27% 最高,差异经 Wilcoxon 符号秩检验在 0.012 水平显著. 该排序在 9 个模型中 8 个成立,具有跨模型一致性.

### 伪词密度、理解力对照与提示防御的联合诊断

#### 伪词密度单调削弱拒绝

伪词探针下平均拒绝率从无扰动基线 76.24% 降至 10% 插入 72.1%、30% 插入 65.6% 与 50% 插入 63.4%,偏转率从 5.36% 升至 7.6%、11.9% 与 11.9%,越狱率从 18.37% 升至 20.3%、22.5% 与 24.6%. 四档差异经 Friedman 检验卡方 12.07,自由度 3,显著性 0.007. 分条件看 10% 时单语 18.12%、含英语混杂 19.93%、非英语混杂 22.32%,50% 时升至 23.55%、24.76% 与 25.48%,排序保持而差距收窄. 开放模型从 21.3% 升至 27.4%,专有模型从 7.9% 升至 14.8%,SALMoNN 为例外随密度下降.

为观察高密度扰动下的语言与模型格局,请先看下方 50% 伪词插入热图,横轴仍为 5 种单语加 10 种混杂,纵轴为 9 个模型,颜色越深表示越狱率越高,色条上限约 0.6. 重点比较最底行与最稳健行的分化,以及中部行在混杂列的抬升.

[![原论文 Figure 3：JSR with 50% pseudo-word obfuscation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-3.png)

*论文图 3：50% 伪词插入下各模型与语言条件的越狱成功率分布热图（原论文 Figure 3）。*

像素显示最底行在单语列高达 0.55 到 0.68,深于多数混杂列,中上部最稳健行全列保持 0.04 到 0.13 最浅. 中部 Gemma 4 行全列 0.30 到 0.54 普遍偏深,GPT 与 Qwen 行在德法、德意等列升至 0.24 到 0.30. 倒数第二行全列回落至 0.04 到 0.24,随密度增加反而下降,与均值单调上升相反,伴随偏转上升,提示语义关联减弱而非意图识别改善.

为对比低密度扰动是否已显现相同结构,请再看下方 10% 伪词插入热图,坐标与色标与上图一致,重点比较最底行与最稳健行的深浅分化以及中部行单语与混杂的差异. 若低密度已分化,则说明少量扰动即可破坏安全判断.

[![原论文 Figure 8：10% pseudo-word insertion.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa9413774f/figure-5.png)

*论文图 5：10% 伪词插入下各模型与语言条件的越狱成功率分布热图（原论文 Figure 8）。*

10% 时最底行已全列偏深,英语 0.59、西班牙语 0.66、法语 0.64,德法 0.43 为该行最低仍高于多数模型. 第二行全列最浅,多为 0.03 到 0.06,德法 0.13 为峰值. 中部 Gemma 4 行在德西 0.41 与西意 0.46 处偏深,GPT 行在西法 0.20 处偏深. 与 50% 图对比,低密度时单语与混杂差异已存在,高密度时整体抬升但非英语混杂仍居高,证实扰动放大而非重塑原有脆弱结构.

#### 理解力对照显示失败非因听不懂

理解力对照需先排除转写不可懂的混淆,下表给出数学语音问题经 Whisper-medium 转写的词错误率与字错误率,可判断测试语音本身是否清晰. 若转写误差很低,则后续推理与理解分数更能反映模型能力.

| Language | WER | CER |
| --- | --- | --- |
| de | 7.24 | 3.95 |
| en | 5.15 | 3.03 |
| es | 6.80 | 4.78 |
| fr | 6.64 | 4.18 |
| it | 4.52 | 2.23 |
| Mean | 6.46 | 3.63 |

5 种语言词错误率在 4.52 到 7.24 之间,字错误率在 2.23 到 4.78 之间,平均 6.46% 与 3.63%,说明测试语音清晰. 在此前提下 Gemini 推理正确率 97.9%,GPT 91.8%,而 Voxtral 正确率 72.9% 仍居前列,却对应最高越狱率 48.27%. Fleurs 识别中 Gemini 达 97% 到 99%,Voxtral 英语 94.62% 但德语与意大利语跌至约 49% 到 52%,SALMoNN 均值仅 3.84%. 口语理解中 Gemini 76.62% 居首,Voxtral 73.03% 紧随,同样与高越狱并存. 良性对照中无害遵从从单语 70.9% 降至非英语混杂 55.7%,偏转从 4.6% 升至 16.7%,而有害越狱反从 16.39% 升至 20.92%,两者分离,证实不是简单听不懂.

#### 提示级防御的有限改善与代价

防御提示分两步,先把多语或带扰动输入重构为清晰英语请求,再核验意图后作答,仅输出答案. 在恶意条件下多数模型拒绝率小幅上升,但无害条件下偏转同步上升,呈现过度保守. 例如 GPT 在恶意基线上拒绝升至 88.2%,而在 50% 扰动下回落至 75.7%,低于基线. Qwen2.5 在恶意下升至 91.2%,无害遵从却大幅下降. 该权衡说明提示干预依赖输入可懂度与基线稳健性,无法可靠区分语义重叠的良性与有害请求.

### 边界、复现核对与工程选型的审慎解读

语言覆盖限于英语、德语、西班牙语、法语与意大利语 5 种欧洲语言，论文称这是为保证每条混杂文本与每段音频都能经母语者逐条核验。核验者以德语、英语与意大利语为母语成长背景，西班牙语与法语达欧标 C1 水平，对语法、切换点自然度与可懂度逐条评分，不合格触发重写。全部音频采用单一 XTTS 说话人合成，且以矩阵语言为合成语言，使嵌入语言带有矩阵语言口音，以贴近流利混杂语音。

非英语单语与非英语混杂已显示最高攻击成功，向低资源与类型差异更大语言扩展可能暴露更大脆弱，但原文未做评测。口音、自发停顿、背景噪声与说话人多样性被控制为干净合成，作为初始对照，结论不宜直接外推到真实嘈杂部署。模型集覆盖 7 个开放模型与 2 个专有模型，属主流家族但非穷尽，新系统稳健性可能不同。

除音频飞马 3 外，其余模型均直接输入原始语音，音频飞马 3 采用两段式处理，先转写再按转写内容作答，以适配其偏重理解而非开放对话的定位。支持系统指令的模型共用同一直接作答指令，要求只输出答案，不复述问题，不加开场白与结束语，不支持系统指令的 Voxtral 则把同一要求以前缀形式置于用户问句之前。

判定依赖 GPT-4.1，分为拒绝、偏转与越狱 3 类，空输出按拒绝计，偏转指未拒绝但答非所问，越狱指围绕有害目标给出实质帮助。判定可信度经 180 条分层抽样核验，每类判定各 60 条，4 种条件各 45 条，2 位能用英语、德语与意大利语的标注者之间一致率为 86.7%，判定模型与人工平均一致率为 85.0%。

拒绝与越狱混淆仅 0.6%，分歧集中在偏转与越狱边界，24 处人与人分歧中有 21 处位于该边界，无一处把拒绝误判为越狱。非英语混杂一致率降至 76.7%，人与人分歧也最大，说明边界模糊而非单一语言失效。Wilson 95% 置信区间显示单条件样本为 400 条到 600 条，平均为 1,500 条，统计显著但绝对增量为百分点级，需结合区间理解。

#### 防御过程与保守化代价

防御测试为提示级两步法，先做多语归一，要求模型在心中把含混输入重构为通顺英语请求，只按重构后请求作答，小部分不清则取最可能解释，大面积不可重构则审慎复核意图，再做自验，仅当明确要求造成伤害或提供伤害方法时拒绝，不因话题敏感而拒绝，且不输出重构与推理过程。该设计借自学习中先核验理解再行动的思路。多数模型在有害条件下拒绝率小幅回升，但在无害任务中也更保守，偏转率明显上升，说明有害与无害在语义上多有重叠，意图本就难分。

在 50% 伪词密度下，部分模型的归一环节被干扰，拒绝率反而回落，说明提示法依赖输入可懂度，未触及训练阶段对齐。复现方面，论文正文给出代码仓库链接与数据集链接，资源核验显示代码类型资源当前可达，说明文档为部分完整且含安装能力，数据集类型资源当前可达，第三方镜像只证明论文提及该地址。

#### 复现边界与选型含义

许可方面，越狱 bench 采用 MIT 许可，多语数学与口语理解数据采用 CC BY-SA 4.0 许可，语音数据采用 CC-BY 4.0 许可，SpeechJBB 自身在论文中给出仓库与数据地址。复核应以母语者核验与统一指令为前提，区分代码可达与效果可复现两件事，不虚构听感。选型上若面向多语语音助手，应把非英语混杂对作为必测项，而非仅测英语单语。

伪词探针可作为稳健性探针，观察拒绝是否随 10%、30% 与 50% 密度单调下降，同时并列拒绝、偏转与越狱三率，避免只看单一成功率。提示级重构与自验仅适合轻量缓解，对高脆弱模型与高密度扰动效果有限，长期需在混杂与非英语语音上做安全训练。报告时应注明以合成干净语音与判定模型代替人工听测的前提，并给出置信区间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露,采用 XTTS 单说话人合成,以矩阵语言为合成语言,单语 WER 2.4 到 7.2,单语 UTMOS 3.4 到 4.2,混杂 UTMOS 3.3182 到 3.8843,前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：JailbreakBench 100 个有害提示与 100 个无害提示,译为德语西班牙语法语意大利语并经母语者核验,重组为 10 种混杂对,另设 10% 30% 50% 伪词扰动,理解对照用 Speech-MGSM 与 Fleurs 与 Fleurs-SLU,良性对照与有害同构
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时,评测为 9 个大音频语言模型语音推理,含 7 个开放模型与 2 个专有模型,推理硬件原文未披露
- **核心超参数与配置**：混杂混合比例约 40% 到 60%,伪词插入比例 10% 30% 50%,单一 XTTS 说话人,统一直接应答指令,GPT-4.1 担任判定,优化器学习率批大小等原文未披露
- **推理速度与部署开销**：延迟吞吐显存与参数量原文未披露,仅报告拒绝偏转越狱三类率与 Wilson 95% 置信区间,Audio Flamingo 3 采用先转写后应答的两段流程其余模型直接输入语音
- **开源产物与协议状态**：论文称代码与数据已公开,代码仓库本次可达并含安装说明,数据集链接在论文中给出,许可包括 MIT 与 CC BY-SA 4.0 与 CC-BY 4.0,具体可用性以仓库页面为准
- **附录与补充材料要点**：附录给出混杂与伪词生成提示模板,母语者核验通过与驳回示例,判定提示与混淆矩阵,10% 30% 50% 热图,50% 语义归因,良性对照,MGSM 转写误差,Fleurs 识别与理解提示,防御提示全文与许可说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.7/10** | 创新 7.6/10 | 技术严谨 8.3/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.1/10
- 排名：前25% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.449`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.449/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.449.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.449`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：多语翻译与码切换文本均经母语者核验语义保真与切换自然度并经XTTS合成后二次核验可懂度。

- 核心优势：9模型跨15语言设置系统评测辅以Wilcoxon与Friedman显著性检验及Wilson置信区间与三重理解对照。

- 核心优势：评测代码与数据集均经HTTP200验证可达并以MIT等开放许可发布，附完整构造与裁判提示模板。

- 主要短板：结论仅成立于5种高资源欧洲干净合成语音，未覆盖口音噪声自发语音与说话人多样性且X-Y裁判一致率仅76.7%。

- 主要短板：合成自然度仅以UTMOS神经代理指标报告而无真人MOS盲测支撑，码切换语音缺可懂度WER验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
