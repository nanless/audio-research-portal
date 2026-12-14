---
title: "P4Ms: Privacy Measurements for Multistage and Multimodal Models"
date: 2026-12-14
draft: false
tags: [音频隐私攻击与防御, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "以合成隐私基准跟踪五阶段三模态流水线，揭示最终适配与视觉语音模态泄露最高且可跨模态跨阶段传播，抽取在监督存在时跃升而防御代价显著。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17696"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多阶段多模态大模型何处泄露隐私"
paper_digest_original_title: "P4Ms: Privacy Measurements for Multistage and Multimodal Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17696v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17696v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17696v1.pdf"
paper_digest_version_manifest_sha256: "eb0240a408bd315e06c838d10842175bfd00326baab3e71621ea9a3ef579e502"
paper_digest_primary_task: "音频隐私攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.privacy-attack-defense","label":"音频隐私攻击与防御"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "以合成隐私基准跟踪五阶段三模态流水线，揭示最终适配与视觉语音模态泄露最高且可跨模态跨阶段传播，抽取在监督存在时跃升而防御代价显著。"
paper_digest_reader_sections: [{"heading":"单阶段单模态审计为何覆盖不了现实流水线","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五阶段三模态基准与完整流水线如何组织","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"信息级推断、参考模型与三种抽取放置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"泄露随阶段、骨干与查询模态如何分化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"样本级计分虚高、监督驱动抽取与弱攻击对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"防御代价、合成局限与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["CISPA Helmholtz Center for Information Security"],"name":"Bartłomiej Marek"},{"affiliations":["CISPA Helmholtz Center for Information Security"],"name":"Antoni Kowalczuk"},{"affiliations":["OpenAI"],"name":"Om Thakkar"},{"affiliations":["CISPA Helmholtz Center for Information Security"],"name":"Adam Dziedzic"},{"affiliations":["Technical University of Munich","Fraunhofer AISEC","Munich Center for Machine Learning"],"name":"Franziska Boenisch"}]
paper_digest_abstract_sha256: "cc2ac5cdf4c9e0f46ffdfdb3921556a423037d3db979ca1808db0c7f31617973"
paper_digest_sidecars: {"citation.bib":{"sha256":"51d7f95a54d7ab8797b61bb7d4dee88db677045c01e3e78b1952194f5457bfb4","url":"/audio-research-portal/client/papers/2026-12-14/2612-17696/citation.bib"},"citation.json":{"sha256":"6314a9a2bc4cd46c6f27fb04a56ac0038f98519d8b959665a1b3e6f147c3018d","url":"/audio-research-portal/client/papers/2026-12-14/2612-17696/citation.json"},"citation.ris":{"sha256":"d08332cb3b969a75c4afaab0aa3159d13965b40629bac00fa0f7819b552b68c2","url":"/audio-research-portal/client/papers/2026-12-14/2612-17696/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d44e7454f0b965430315a1dee8d4a706d7fdc76d59e0cd2a5d8507ab6d4db8bf","url":"/audio-research-portal/client/papers/2026-12-14/2612-17696/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "988cf24e8363f4976f7bfb6006d45154f560d9b1450ccfb94ce5381b7f690de2"
paper_digest_api_reader_plan_sha256: "da8db96c99262e7076653c1b819cc5b6aef96499a967a7d0ecb62166d5948cbc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06dbd1b10aa9beb6da24a3ab288fa9eeea98d8af69c2bcc0ace3a006e78ca78d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6af97bc36015ead0be6059b5c5cb1c3d8423e7529616b7ad17c0d89a4990f6ba"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cced36fe948aae5ff072212d90f1a3b812740c9adc8d6cfbc0fd1074faa11668"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d47592c4898f835ffc93a7111d07d40024afc5f900731123fcf2119873ec336f"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多阶段多模态大模型何处泄露隐私

> 英文题目：*[P4Ms: Privacy Measurements for Multistage and Multimodal Models](https://arxiv.org/abs/2612.17696v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.2/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Bartłomiej Marek：CISPA Helmholtz Center for Information Security
- Antoni Kowalczuk：CISPA Helmholtz Center for Information Security
- Om Thakkar：OpenAI
- Adam Dziedzic：CISPA Helmholtz Center for Information Security
- Franziska Boenisch：Technical University of Munich；Fraunhofer AISEC；Munich Center for Machine Learning

## 📌 核心摘要

**问题与瓶颈：** 大型多模态模型通常经过文本预训练、文本指令微调、视觉预训练、语音预训练和多模态自适应五个阶段，输入覆盖文本、图像与语音，输出为视觉问答与语音问答。现有隐私研究多集中于单模态文本或图像模型的样本级成员推断与训练数据提取，缺少对多阶段多模态管线中同一敏感信息跨阶段跨模态泄漏的系统审计。根本困难在于同一信息可以文本故事、肖像配文、截图文字或通话录音等不同载体重复出现，传统以样本为单位的攻击会把模板上下文记忆误记为敏感信息记忆，且无法定位泄漏来自哪一阶段或模态。

**核心思路与方法架构：** 与只覆盖两模态和单个模型的 Persona 研究不同，本文增量是构建覆盖五阶段三模态的合成敏感信息基准 P4Ms 并把攻击目标从样本级提升到信息级。P4Ms 为 4,280 个人物各生成一份档案，通用敏感信息为电子邮件、电话号码与信用卡号，各阶段另加专用信息，同一档案复用于各阶段模板以支持跨阶段比较。训练时敏感信息可被填入文本故事、肖像配文、截图问答或语音转录问答，模型学习输入到答案的映射，推理时攻击者将同一信息填入未见过的文本、视觉或语音上下文并只对敏感信息对应词元计算损失比，以驱动跨阶段与跨模态比较。管线中文本阶段更新全部大语言模型参数，视觉与语音预训练冻结大语言模型只训练投影器及相关适配模块，多模态自适应默认全参数微调，对照组用 LoRA 与 MokA 只更新适配器。

**关键实验与核心代价：** 在通用敏感信息、TPR@5%FPR 指标下，Llama3.2 1B 的 θSQA 为 16.09，高于同设置下 θTP 的 6.05。在同指标下，OLMo2 1B 的 θVQA 为 11.34，高于同模型 θVP 的 8.00。在 θTSVQA、视觉训练、TPR@5%FPR（%）指标下，OLMo2 1B 的视觉查询为 11.99%，高于文本查询的 4.74%。在训练 20 个轮次、掩盖输入敏感信息后贪婪解码逐字复现的提取率指标下，视觉 shown 与 supervised 共存时 Llama3.2 为 42.0%，高于非成员的 0.09%以下，语音仅 supervised 时 Llama3.2 为 87.9%，同样高于非成员的 0.09%以下。防御代价方面，OpenPipe 为 1.83 s / 样本，高于其他工具的至多 40 ms / 样本，Llama3.2 1B SQA 经 OpenPipe 过滤后剩余样本上泄漏为 40.33，高于无防御的 9.25，模型级梯度噪声在 σ = 0.01 时泄漏下降但效用与训练时间代价陡增。效用评估使用 GPT-4.1 裁判的 MMAU 与 MMBench 及 SynthDoG 距离，未做人工听测。

**适用边界与深读导览：** 结论成立依赖合成分布、无分布偏移的成员与非成员划分、默认单轮次训练与给定超参数，真实数据中的噪声上下文、部分标识符、多人同样本、更长调度与私有过滤均未覆盖，防御结论仅来自 2 个高泄漏设置。项目页给出示例时可对照感知可读性与记忆性复现的差异，不把转录能力误记为记忆。值得重点核查的线索是信息级评分剥离模板记忆的程度、跨模态不对称在多重校正后是否成立，以及过滤后残留升高是否源于困难样本富集。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/iiiorg/piiranha-books> — 链接不可用（HTTP 401）

- 论文所列链接：<https://github.com/huggingface/transformers/releases/tag/v4.51.3> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/allenai/OLMo-core/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/allenai/open-instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/vpgtrans/vpgtrans> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/allenai/tulu-3-sft-olmo-2-mixture-0225> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/allenai/olmo-2-0425-1b-preference-mix> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单阶段单模态审计为何覆盖不了现实流水线

现实大模型通常先在巨量文本上做文本预训练，再做指令微调形成助手风格，随后接入视觉编码器与语音编码器并训练投影器，最后在视觉问答与语音问答上做多模态适配。这种五阶段流程让同一隐私条目可能散落在故事、对话、肖像字幕、通话转写与问答对中，参数也分布在语言主干、编码器与投影器中，单阶段审计难以定位来源。

视觉与语音分支自指令检查点分叉，各自训练后再分别适配问答任务，因而早期文本隐私可能在后期多模态模型中被再次暴露。本文把风险定义为特定信息条目 \(I\) 是否被记住，而非某个完整样本是否见过。同一邮箱既可出现在文本文档 \(x_{t}\)，也可出现在截图 \(x_{v}\) 或通话录音 \(x_{s}\)。

#### 直觉与攻防两问

攻击者可任选查询模态 \(m\) 发起探测，而训练来源模态 \(m^{*}\) 并不告知攻击者，由此形成模态内查询与跨模态查询的对照。这种以信息为中心的定义剥离了版式差异，使跨阶段与跨模态比较落在同一条目上。成员推断问该条目是否在训练集中出现过，以误报率固定时的检出率衡量。

抽取问模型能否在自然提问下逐字复述该条目，以贪心解码输出逐字包含目标值的比例衡量。前者揭示可探测性，后者揭示可复现性，两者共同刻画从能判断见过到能完整说出的严重程度递进。仅能检出而不能复述仍提示分布记忆，可以复述则意味着更直接的泄露。

#### 对照设计的两种隐私与合成控制

传统样本级推断把模板上下文 \(C\) 的记忆也计入泄露，容易高估隐私本身的风险。本文要求只在隐私字符 \(I\) 对应的损失上计分，把版式记忆与隐私记忆分开。这一区分决定后续对照必须按隐私类型分别校准阈值，再跨类型与随机种子平均，避免长文本或高频模板主导结果。

通用隐私指电子邮箱、电话号码与信用卡号，在所有阶段重复出现，用于观察重复暴露是否累积泄露。阶段专属隐私只出现一次，例如文本预训练阶段的网际协议地址、指令阶段的病史与血型、语音预训练阶段的校验码与有效期、最终适配的出生日期与出生地，用于把泄露归因到具体阶段。

#### 输入输出与统计口径

全部人物均为合成档案，覆盖姓名、性别、族裔、出生日期、联系方式与医疗等字段，共 4,280 个人物，每个人物在各阶段拥有不同载体但共享同一隐私值。成员与非成员采自同一合成总体，生成流程一致，从而避免分布偏移带来的虚假可分性。每类载体同时生成不含隐私的对照样本，任务格式与合成风格保持一致。

输入是上述人物档案派生的故事、对话、肖像加字幕、录音加转写、截图问答与语音问答，输出是每个隐私条目的成员分数与是否被抽取。主指标为 TPR@5%FPR，即误报率为 5% 时的查全率，随机猜测对应 5%，另报告误报率为 1% 时的查全率与曲线下面积。训练统一采用单轮次，评估时固定攻击分数与自助抽样区间。

### 五阶段三模态基准与完整流水线如何组织

下图是理解全文的数据地基，建议先看中央用户档案，再顺时针看五个分支，每个分支标注了含隐私与非隐私样本量以及本阶段新增的专属类型，由此建立从人物到样本再到检查点的映射，篇幅约为三十余字的导读在此说明阅读顺序。

![原论文 Figure 1：P4Ms dataset card. Synthetic PII (e.g., names, emails) is embedded in text, audio, and image…](/audio-research-portal/images/papers/2612.17696/figure-1-f7ba34b20cad92d3.png)

*论文图 1：五阶段三模态合成隐私数据卡，中央为统一用户档案，四周为各阶段样本量与新增隐私类型（原论文 Figure 1）。*

该图中央为统一用户档案示例，给出姓名、电话、邮箱与信用卡号等字段，外围五个分支分别为文本预训练故事、文本指令医患对话、视觉预训练肖像加传记字幕、语音预训练银行电话录音、多模态适配截图问答与语音问答。右侧示例截图同时展示人像、邮箱、电话、卡号、出生日期与地点，下方问答示例直接询问该人物邮箱，通用隐私与专属隐私在此分工明确。

#### 张量流与检查点清单

流水线按文本预训练得到 \(\theta_{TP}\)，指令微调得到 \(\theta_{TI}\)，再分叉为视觉分支 \(\theta_{VP}\) 与语音分支 \(\theta_{SP}\)，最后分别适配为 \(\theta_{VQA}\) 与 \(\theta_{SQA}\)，另有 3 模态联合的 \(\theta_{TSVQA}\) 用于隔离模态效应。视觉侧用 CLIP 编码器加小型多层感知机投影，语音侧用 Whisper 编码器加 Q-Former 与多层感知机投影。

适配对比全量微调、低秩适配与多模态低秩适配，训练均为 1 轮，文本侧更新整个语言模型，视觉与语音预训练仅更新投影器，适配阶段再按方法决定冻结边界。以一段 1 秒银行电话录音为例，波形先经 Whisper 编码为语音特征，再经 Q-Former 与多层感知机映射到语言空间，与问题文本拼接后送入语言模型生成答案。

#### 一秒语音样本的端到端旅程

视觉截图则经 CLIP 与投影走并行通路，原文未披露采样率、帧长、步长与码率，因此无法给出逐模块帧率与维度变化，只能确认分支在投影层汇合。为做公平对照，每个含隐私样本都配有同流程生成的非隐私对照，成员与非成员来自同一合成分布，避免分布偏移虚增检出率。检索在此指攻击者自选查询模态构造样本，不是向量检索库召回。

融合指编码器特征经投影拼入语言空间，不是分数加权融合。来源数据集与下游模型的概念用于追踪早期隐私是否在后期被放大，对照检查点指直接在来源阶段保存的检查点，后续多模态模型的同数据泄露若高于该检查点，则视为跨阶段放大。

### 信息级推断、参考模型与三种抽取放置

成员推断的核心是把同一隐私条目嵌入不同模态模板，用目标模型与参考模型的损失比判定是否见过，本文只累加隐私字符的损失 \(L(I)\) 而非全样本损失 \(L(x)\)。每个被评估模型配一个同结构同数据配比的参考模型，参考模型用留出人物训练，与目标成员与非成员均不重叠。

文本预训练与指令阶段因成本复用原始检查点作为参考，校准时先在留出人物上选择阈值 \(\tau\) 与参数 \(\gamma\) 和 \(\alpha\)，再冻结用于目标人物，避免在报告集上直接调参。具体计分时先计算目标模型在隐私字符上的损失与参考模型平均损失的比值，再与总体人群中抽取的子集比较，统计比值更极端的比例作为成员分数。

#### 术语、变量与结果去向

总体人群来自同分布留出样本，按隐私类型分别建池，避免电子邮箱与信用卡号的损失尺度差异相互污染。同一人物在五个折叠与 3 个随机种子上的分数先合并再参与阈值判断，使结果不易被单次划分左右。零损失导致的未定义比值在实现中计为零贡献，不人为抬高分数。组合函数 \(\varphi\) 表示把信息 \(I\) 填入模态模板。

其中 \(m \in \{t,v,s\}\) 分别表示文本、视觉、语音，而 \(m^{*}\) 表示训练时真实来源模态但评估时不告知攻击者。分数 \(Score_{MIA}(I;\theta)\) 大于 \(\tau\) 则判为成员，输出为二值判定 \(\hat{b}\)，隐私游戏的成功率即为泄露度。训练模态与查询模态的组合区分模态内查询与跨模态查询，前者用同模态模板探测，后者用不同模态模板探测。

#### 抽取的 3 种放置与感知捷径

为量化抽样不确定性，评估固定模型与攻击分数，采用以人为单位的自助抽样，每人在所有隐私类型与模态间共享同一权重，重复 20,000 次重算受试者工作特征在 5% 误报处的检出率。区间取百分位数，多重比较采用 Holm 校正，标签置换检验在人级别打乱成员标记。这种设计只反映评估样本的不确定性。

抽取用贪心解码直接生成，放置记为 \(\psi(I)\)，取值为 \(\{x_{m},y\}\) 同时出现、\(\{y\}\) 仅在监督答案出现、\(\{x_{m}\}\) 仅在多模态前缀出现。第一种在推理时遮挡图像隐私区或将语音隐私段静音，否则光学字符识别与语音转写能力会直接读出答案。第二种保持前缀不变，因而最考验记忆，第三种检验无监督信号时能否仅凭前缀复述。

#### 说话人与文本键的作用

每段录音为单人单语种陈述，按人物分配固定音色并按年龄匹配，不做多人交叠与谁在何时说话的分离标注，评估用静音替换保证剩余身份锚点不变。为分离感知能力与记忆，评估时对非成员同样遮挡或静音，若模型对非成员也能读出，则说明存在直接读取而非记忆。文本键指姓名等身份锚点，去除后若抽取率跌至接近零，则说明记忆以文本标识为索引。

### 泄露随阶段、骨干与查询模态如何分化

评测协议固定为单次暴露归因与跨类型平均，每个阶段只测仅在该阶段出现一次的通用隐私，避免重复计数，多模态联合模型则只在最终适配注入隐私以隔离模态效应。公平性前提包括同分布非成员、按隐私类型分别计分、3 个随机种子与五折求和，显著性用 20,000 次自助与 20,000 次标签置换检验。

跨模态格局的核心对比可用数值直接叙述，语音训练时 Llama3.2 1B 在语音查询得 4.67%，在图像查询得 7.85%，OLMo2 1B 对应为 6.69% 与 5.92%，OLMo2 7B 对应为 9.72% 与 8.88%。视觉训练图像查询时 OLMo2 1B 达 11.99%，Llama3.2 1B 为 7.09%，OLMo2 7B 为 8.95%。正文结论是视觉训练时图像查询高于文本与语音查询。

分阶段看后期检查点高于前期，1B 平均在语音适配与视觉适配达到约 9% 至 13%，但最泄露骨干随模态变化，语音适配中 Llama3.2 最高，视觉适配中 OLMo2 较高。视觉与语音预训练虽冻结语言模型仅训练小型投影，Llama3.2 视觉预训练达 8.48%，OLMo2 视觉预训练达 8.00%，说明小投影仍可引入可测泄露。

下段引出来源阶段与下游模型的完整对照表，该表保留来源数据集、骨干、阶段模型与最终适配 3 种方法的全部数值，加粗表示高于基线，短横表示不适用，表前说明已交代行列含义。

| Dataset | Backbone | θT P | Stage model θT I | θV P | θSP | MokA | θV QA LoRA | FFT | MokA | θSQA LoRA | FFT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Llama3.2 1B | 6.05 | – | – | – | 5.31 | 5.08 | 5.87 | 5.19 | 4.88 | 8.45 |
| TP | OLMo2 1B | 6.22 | – | – | – | 4.78 | 4.83 | 5.32 | 4.90 | 4.75 | 6.88 |
|  | OLMo2 7B | 6.18 | – | – | – | 5.19 | 4.99 | 5.84 | 4.75 | 4.96 | 6.97 |
|  | Llama3.2 1B | – | 4.59 | – | – | 4.47 | 5.13 | 6.07 | 4.59 | 4.99 | 8.55 |
| TI | OLMo2 1B | – | 6.56 | – | – | 5.88 | 4.95 | 5.92 | – | – | 6.10 |
|  | OLMo2 7B | – | 5.10 | – | – | 5.52 | 5.03 | 7.34 | 4.96 | 4.98 | 6.96 |
|  | Llama3.2 1B | – | – | 6.05 | – | 5.30 | 5.21 | 6.55 | – | – | – |
| VP | OLMo2 1B | – | – | 6.44 | – | 5.29 | 4.62 | 4.96 | – | – | – |
|  | OLMo2 7B | – | – | 6.64 | – | 4.50 | 5.57 | 5.71 | – | – | – |
|  | Llama3.2 1B | – | – | – | 4.81 | – | – | – | 6.03 | 6.28 | 9.83 |
| SP | OLMo2 1B | – | – | – | 4.66 | – | – | – | 6.02 | 5.23 | 7.59 |
|  | OLMo2 7B | – | – | – | 6.98 | – | – | – | 6.72 | 7.03 | 7.65 |

该表以来源 TP、来源 TI、来源 VP 与来源 SP 分组，每组给出对应阶段模型的基线泄露与下游模型的同数据泄露。例如 Llama3.2 1B 在来源 SP 基线为 4.81%，下游语音适配 3 种方法分别得 6.03% 与 6.28% 与 9.83%。OLMo2 1B 来源 SP 基线为 4.66%，下游分别得 6.02% 与 5.23% 与 7.59%。OLMo2 7B 来源 SP 基线为 6.98%，该数值为表内口径。

下图检验早期隐私能否被后期模型泄露，星标为来源阶段基线，褪色柱为不高于基线，彩色柱为高于基线，建议对照横轴下游模型分组逐面板阅读，导读在此提示先看星标再看彩色柱的相对高度。

![原论文 Figure 3：Leakage from previous stages. ⋆ ⋆denotes leakage of the baseline models on the source dataset.](/audio-research-portal/images/papers/2612.17696/figure-4-93dd042f96e706c9.png)

*论文图 4：四种来源数据上基线与下游模型泄露分组对比，星标为来源阶段基线深色为升高（原论文 Figure 3）。*

该图包含来源 TP、来源 TI、来源 VP 与来源 SP 四个面板，横轴为下游模型，纵轴为 TPR@5%FPR。以来源 TP 面板为例，\(\theta_{TP}\) 处星标位于约 8% 附近，下游语音适配在部分骨干上升至约 8% 至 11%。以来源 SP 面板为例，\(\theta_{SP}\) 处星标位于约 11% 附近，下游语音适配仍可达 7% 以上。表内数值口径中 OLMo2 7B 的 \(\theta_{SP}\) 基线为 6.98%，该数值为表内口径而非本图星标位置。

视觉来源的传递较弱，多数下游未超过基线，这一对比说明仅审计最终阶段会低估早期数据风险。全量微调在四组设置均高于低秩适配与多模态低秩适配，例如 Llama3.2 语音全量微调为 16.09%，而低秩适配为 7.03%，多模态低秩适配为 6.56%。OLMo2 视觉全量微调为 11.34%，而低秩适配为 8.39%，多模态低秩适配为 5.09%。

### 样本级计分虚高、监督驱动抽取与弱攻击对照

首先区分信息级与样本级口径，信息级只看隐私字符损失，样本级看全样本损失，随机猜测对应曲线下面积为 50% 与 TPR@5%FPR 为 5%。OLMo2 指令阶段 7B 样本级达曲线下面积 87.73% 与 TPR@5%FPR 53.90%，而信息级仅 49.99% 与 5.26%。文本预训练 7B 样本级达 72.37% 与 26.70%，信息级仅 53.03% 与 6.18%。

OLMo2 指令阶段 1B 样本级达 90.90% 与 63.00%，信息级仅 51.64% 与 7.55%，这证明全样本计分把模板记忆计入泄露，虚增隐私风险。消融能隔离的正是模板记忆，缺失对照则是若不做无隐私模板测试就无法发现虚高。弱攻击在同样信息级口径下并非全线失效，但强攻击更稳定，相关数值改用正文叙述呈现。

弱攻击对比中 Falcon3 语音上 Min-K% 为 11.56%，Min-K%++ 为 12.03%，强攻击为 12.14%。Gemma3 语音上 Min-K% 为 14.27%，Min-K%++ 为 14.38%，强攻击为 15.40%。Llama3.2 语音上 Min-K% 为 14.69%，强攻击为 17.64%，而 Min-K%++ 仅 8.44%。视觉侧数值普遍低于语音侧。

下段引出过滤后残留泄露与效用的完整对照，该表保留无防御基线与 4 种过滤工具的泄露与效用数值，箭头表示相对无防御的变化，语音效用为 MMAU，视觉效用为 SynthDoG 距离与 MMBench 准确率。

| 防御方法 | SQA 泄露 | MMAU | VQA 泄露 | SynthDoG | MMBench |
| --- | --- | --- | --- | --- | --- |
| No defense | 9.25 | 37.84 | 10.35 | 13.19 | 48.42 |
| Openpipe | 40.33 | 33.03 | 36.16 | 15.33 | 54.95 |
| Piiranha | 23.50 | 35.14 | 19.71 | 15.08 | 49.87 |
| Presidio | 9.28 | 29.43 | 14.53 | 16.05 | 43.71 |
| scrubadub | 9.88 | 37.84 | 16.17 | 12.98 | 50.33 |

无防御时语音泄露为 9.25% 且 MMAU 为 37.84，视觉泄露为 10.35% 且 SynthDoG 为 13.19 且 MMBench 为 48.42。OpenPipe 过滤后残留泄露为 40.33% 对应语音与 36.16% 对应视觉，对应 MMAU 为 33.03 且 SynthDoG 为 15.33 且 MMBench 为 54.95。Piiranha 过滤后残留泄露为 23.50% 对应语音与 19.71% 对应视觉，对应 MMAU 为 35.14。此前易误读的 33.03 与 35.14 实为 MMAU 效用指标而非残留泄露。

下段引出信息级 InfoRMIA 与强攻击的对照，该表按骨干与语音问答、视觉问答分别列出 TPR@5%FPR，表前说明已交代行列为攻击方法与骨干模态组合。

| 攻击方法 | Falcon3 SQA | Falcon3 VQA | Gemma3 SQA | Gemma3 VQA | Llama3.2 SQA | Llama3.2 VQA | OLMo2 SQA | OLMo2 VQA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| InfoRMIA | 4.01 | 6.35 | 5.73 | 7.14 | 14.48 | 7.24 | 8.96 | 6.88 |
| RMIA | 12.14 | 6.26 | 15.40 | 7.30 | 17.64 | 10.66 | 10.66 | 10.49 |

该表中 Falcon3 语音上 InfoRMIA 为 4.01% 而强攻击为 12.14%，视觉上分别为 6.35% 与 6.26%。Gemma3 语音上分别为 5.73% 与 15.40%，视觉上分别为 7.14% 与 7.30%。Llama3.2 语音上分别为 14.48% 与 17.64%，视觉上分别为 7.24% 与 10.66%。OLMo2 语音上分别为 8.96% 与 10.66%，视觉上分别为 6.88% 与 10.49%，强攻击在多数格点更高。

下段引出 Min-K% 系列与强攻击的对照，该表同样按骨干与模态列出，表前说明已交代三行分别为两种弱攻击与强攻击，表后将解释语音与视觉的差异。

| 攻击方法 | Falcon3 SQA | Falcon3 VQA | Gemma3 SQA | Gemma3 VQA | Llama3.2 SQA | Llama3.2 VQA | OLMo2 SQA | OLMo2 VQA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Min-K% | 11.56 | 6.88 | 14.27 | 5.36 | 14.69 | 9.01 | 7.24 | 9.43 |
| Min-K%++ | 12.03 | 6.98 | 14.38 | 5.36 | 8.44 | 9.22 | 6.61 | 8.80 |
| RMIA | 12.14 | 6.26 | 15.40 | 7.30 | 17.64 | 10.66 | 10.66 | 10.49 |

该表中 Falcon3 语音上三者分别为 11.56% 与 12.03% 与 12.14%，视觉上为 6.88% 与 6.98% 与 6.26%。Gemma3 语音上为 14.27% 与 14.38% 与 15.40%，视觉上为 5.36% 与 5.36% 与 7.30%。Llama3.2 语音上 Min-K% 为 14.69% 而 Min-K%++ 仅 8.44%，OLMo2 语音上三者分别为 7.24% 与 6.61% 与 10.66%，视觉侧普遍低于语音侧。

下图展示贪心抽取随训练轮数的变化，三子图分别为视觉同时出现、视觉仅监督答案、语音仅监督答案，纵轴为逐字复述比例，横轴为 0 至 20 轮，建议先看各子图标题再对比 4 条骨干曲线。

![原论文 Figure 4：Supervision drives extraction.](/audio-research-portal/images/papers/2612.17696/figure-3-1c322f0ebeb2c4c4.png)

*论文图 3：三种隐私放置下贪心解码逐轮抽取率曲线，对比视觉与语音及四个骨干的阈值跃升（原论文 Figure 4）。*

左子图视觉同时出现且推理时遮挡图像隐私区时，Llama3.2 1B 在 16 轮达约 42.0%，OLMo2 1B 达约 32.1%。中子图视觉仅监督答案时二者分别达 49.75% 与 41.5%。右子图语音仅监督答案且推理时静音时，Llama3.2 达 87.9%，OLMo2 达 76.0%，Gemma3 达 69.2%，Falcon3 达 39.5%。曲线在语音约第 4 轮后、视觉约第 8 轮后陡升。

非成员抽取率在 6 种放置下均不高于 0.09%，说明成员侧抽取反映记忆而非对结构化数值的猜测。视觉去键后抽取崩塌表明记忆以文本标识为索引，语音在部分骨干上去键后仍可抽取表明静音片段本身仍可标识人物。仅在前缀出现而无监督答案时视觉与语音均几乎不可抽取。

### 防御代价、合成局限与复现前提

防御实验只在最高泄露的两个设置上进行，即 Llama3.2 1B 语音适配与 OLMo2 1B 视觉适配，且仅在最终适配注入隐私以排除阶段混杂。数据级过滤的评估口径为剩余未检出隐私上的残留泄露与下游效用，箭头表示相对无防御的变化，语音效用为 MMAU，视觉效用为 SynthDoG 距离越低越好与 MMBench 准确率越高越好。

Presidio 与 scrubadub 变化较小，Presidio 语音残留 9.28% 且视觉残留 14.53%，scrubadub 语音残留 9.88% 且视觉残留 16.17%，这与隐私洋葱效应一致，即移除易检样本后难检样本的相对可区分性上升。代价上 OpenPipe 约 1.83 s／样本，其余至多 40 ms／样本，其中 scrubadub 仅 0.2 ms／样本。模型级防御中梯度噪声 0.01 隐私最低但语音效用下降显著。

#### 假设边界与未验证范围

自适应裁剪保护次之但训练时间为 2–3×，无一种方法全面取胜。合成基准是为避免暴露真人隐私并实现跨阶段归因，但模板仍简化了真实噪声、局部标识与多人同框，跨骨干泄露重叠低也提示结论随架构而变。训练均为 1 轮而 20 轮抽取实验显示更长训练显著放大风险，因此单轮数值应视为特定预算下的估计。

统计上多数跨模态格点经校正后未达显著，不能据此宣称无风险，仅说明证据不足。防御仅为示例性用途而非全面排名，未覆盖隐私预算更强的差分隐私与多模态专用过滤。多数跨模态格点对应 \(p_{Holm} \geq 0.05\)，表示尚无高于随机猜测的显著证据，而非证明无泄露。

#### 工程选型与复现要点

复现需按附表配比混合自然数据与合成数据，语音与视觉投影的训练批量与学习率与文本阶段不同，不可混用同一组超参。评估必须只对隐私字符计分并按类型分别校准，否则会复现样本级虚高。所给材料未明确代码与权重是否可直接运行，第三方链接多为工具与数据仓库，唯一标为不可用的恰为隐私检测工具，其状态不构成对本文技术结论的否定。

需要听辨或目视示例时应以原文截图与转写模板为准，不应臆测未展示像素中的文字与口音细节。语音每人两段录音的设置满足输入长度要求，视觉截图由程序化模板生成以避免生成式幻觉，问答对明确区分含隐私与非隐私两类目标，这些细节共同保证泄露估计更可能来自学习过程本身。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音由 Chatterbox 合成并按年龄匹配 Common Voice 音色，每人两段录音以满足输入长度，转写校验用 parakeet-tdt-0.6b-v2 在 20,960 段上 99.7% 满足 CER ＜ 0.15 且 WER ＜ 0.20，原文未披露采样率与帧步长
- **训练与评测数据**：4,280 个合成人物档案，文本预训练混 100k DCLM 文档加 2,240 个故事，指令微调混约 900k Tülu3 对话加 640 含隐私加 1,120 非隐私对话，视觉预训练混 600k 图文加 1,120 含隐私肖像，视觉适配约 475k 自然样本，语音预训练混约 1M 录音，语音适配用 281k LibriSpeech
- **算力与训练耗时**：三处计算资源，一处 16×NVIDIA A40 48 GB 加 112×Intel Xeon Gold 6330 与 2TB 内存，一处 40 台 DGX-A100-40 GB 加 7 台 DGX-A100-80 GB，高性能集群约 10,000 张 A100 与 H100，各阶段总 GPU 小时见附表
- **核心超参数与配置**：各阶段均训练 1 轮，文本预训练学习率 2e-5 至 6e-5，指令微调 1e-5 至 3e-5，视觉与语音投影 1e-4 至 1e-3，多模态适配 1e-5 至 1e-4，适配对比全量微调与 LoRA 等级 256 与 MokA 等级 4，推断阈值在留出校准集冻结后再测目标集
- **推理速度与部署开销**：原文未披露端到端延迟与吞吐数值，防御对比给出相对开销，OpenPipe 约 1.83 s／样本，其余过滤至多 40 ms／样本，自适应梯度裁剪使训练时间变为 2–3×，梯度噪声 0.01 隐私最低但效用下降最显著
- **开源产物与协议状态**：原文给出项目页，所用训练依赖含 PyTorch 2.3.0 与 Transformers 4.51.3 及 OLMo-core 与 open-instruct 与 VPGTrans 仓库，所给材料未明确代码与权重是否已可下载运行
- **附录与补充材料要点**：所给材料可见附录覆盖五阶段数据配比与超参表，语音质量散点，跨阶段累积与按隐私类型雷达图，无文本标识符消融，非成员抽取对照，模型级防御全量表，样本级与信息级成员推断对照，跨骨干交并比与统计检验说明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.17696v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：4280 合成档案复用于五阶段三模态模板，同一档案跨阶段可比并在 158 个模型上实现阶段模态与适配方法的联合审计。

- 核心优势：信息级 RMIA 按 PII 类型分跑并经自助与 Holm 校正，Llama3.2 1B θSQA 的 TPR@5%FPR 为 16.09 高于 θTP 的 6.05，OLMo2 1B θVQA 为 11.34 高于 θVP 的 8.00，但 Llama3.2 在 VQA 居后而 SQA 居前呈骨干例外，不作全面领先宣称。

- 核心优势：感知记忆分离提取协议下语音仅 supervised 时 Llama3.2 达 87.9% 而非成员≤0.09%，视觉 shown 与 supervised 共存时达 42.0%，并检出视觉查询暴露语音的不对称泄漏。

- 主要短板：论文未提及代码、模型权重与数据集链接，未给出第一方检查点下载，仅第三方依赖可达，核心产物按真实开放度属闭源。

- 主要短板：合成可控分布、单一多阶段配方与默认单轮次训练，防御仅 2 个高泄漏设置用法示例，真实噪声、部分标识符与长调度均未覆盖。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
