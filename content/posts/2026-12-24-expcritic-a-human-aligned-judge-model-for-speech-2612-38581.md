---
title: "ExpCritic: A Human-Aligned Judge Model for Speech Expressiveness via Bidirectional Synthetic Preference Augmentation"
date: 2026-12-24
draft: false
tags: [语音属性识别, 文本到语音, 数据增强, LoRA, 强化学习]
categories: [论文速递]
description: "面对表现力主观、人工偏好昂贵且通用评分器难当奖励的问题，ExpCritic 用同内容同音色的双向合成偏好补充人工成对监督，在留出基准的受试者工作特征曲线下面积（AUC）达到 82.25%，接入 CosyVoice 3 的组相对策略优化（GRPO）后取得 59.2%–76.5% 的人工表现力胜率，但收益受固定合成流程、话语级标量判断和中英数据前提约束，并伴随常规说话人相似度下降与合成数据过量退化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38581"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ExpCritic：用双向合成偏好与组相对策略优化提升语音表现力评判与合成"
paper_digest_original_title: "ExpCritic: A Human-Aligned Judge Model for Speech Expressiveness via Bidirectional Synthetic Preference Augmentation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38581v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38581v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38581v1.pdf"
paper_digest_version_manifest_sha256: "724e3bd8d9709a10956b67362cfb91dc79da483ec6af426aade02a16f1d7b564"
paper_digest_primary_task: "语音属性识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.reinforcement","label":"强化学习"}]
paper_digest_primary_method: "数据增强"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "面对表现力主观、人工偏好昂贵且通用评分器难当奖励的问题，ExpCritic 用同内容同音色的双向合成偏好补充人工成对监督，在留出基准的受试者工作特征曲线下面积（AUC）达到 82.25%，接入 CosyVoice 3 的组相对策略优化（GRPO）后取得 59.2%–76.5% 的人工表现力胜率，但收益受固定合成流程、话语级标量判断和中英数据前提约束，并伴随常规说话人相似度下降与合成数据过量退化。"
paper_digest_reader_sections: [{"heading":"表现力判断为何难以直接充当强化学习奖励","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三条支路如何把偏好数据、评委训练与策略更新接起来","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"同文本同音色的双向重合成如何制造偏好标签","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标量评委的成对排序训练与组相对策略优化奖励","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"留出基准上的评委表现与跨任务边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"评委接入强化学习后的自动指标与人工胜率","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"混合偏好、数据倍率与跨架构迁移的消融结果","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与复现代价","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Runchuan Ye"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Weiqin Li"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Haoxu Wang"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Bajian Xiang"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Jiawei Jin"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Cheng Wen"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Han Zhao"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Xiangang Li"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: "2ffd4fb91d980b212ea33d28c98cb4d91903323d87bc228a289c4e6aa64548ba"
paper_digest_sidecars: {"citation.bib":{"sha256":"dbe9f1d74533bff007a8cf2862bf9da1a17466af611d7296f949edc81b1de2e6","url":"/audio-research-portal/client/papers/2026-12-24/2612-38581/citation.bib"},"citation.json":{"sha256":"d7246104027360351c1b3ad3a9191fde82985ad9806a73dcc04f5acba677b107","url":"/audio-research-portal/client/papers/2026-12-24/2612-38581/citation.json"},"citation.ris":{"sha256":"5adb7230b9270853b211ffe25a3aeeb2534be150fc40d0ccc39bc66ce2390380","url":"/audio-research-portal/client/papers/2026-12-24/2612-38581/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"98ad351b219e97f374b9fa0d47da7300bbb6a33684b97e4bdc31733c26523b3d","url":"/audio-research-portal/client/papers/2026-12-24/2612-38581/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a52c854de07aa1508c0658a42b0e08538b5d72999df46daca881c903fc8f9829"
paper_digest_api_reader_plan_sha256: "c4a54e9fb8ab9ef10dddb5a8447ecd62d06c5432d30e407b0127529f1f77d9c7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b98aff136696f3708301b84b519e9ecd80b6e96dd4afad8f92661ff73d949dd0"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cdd313e37c2ee106cac572e4d741f0c32192e606abb468e6a2db07901883d559"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a2c9a6ca71f1b9e0405dabc14829101a5ffa2de903182a7272d810ea84d526ba"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ba83afbf39ca5ffcf5bf311bd70f6cbe7ef0e3c16dc7e434ebcb75936d17f9e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 ExpCritic：用双向合成偏好与组相对策略优化提升语音表现力评判与合成

> 英文题目：*[ExpCritic: A Human-Aligned Judge Model for Speech Expressiveness via Bidirectional Synthetic Preference Augmentation](https://arxiv.org/abs/2612.38581v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Runchuan Ye：Shenzhen International Graduate School, Tsinghua University
- Weiqin Li：Alibaba Token Foundry, Alibaba Group
- Haoxu Wang：Alibaba Token Foundry, Alibaba Group
- Bajian Xiang：Alibaba Token Foundry, Alibaba Group
- Jiawei Jin：Alibaba Token Foundry, Alibaba Group
- Cheng Wen：Alibaba Token Foundry, Alibaba Group
- Han Zhao：Alibaba Token Foundry, Alibaba Group
- Xiangang Li：Alibaba Token Foundry, Alibaba Group
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 表达性文本到语音需要传达音高、节奏、重音、停顿和情感投入，而不仅是把文字读对。强化学习后训练可以把合成语音推向人的偏好，但前提是有与听者判断一致、能对同文本语音作相对评价的表现力裁判。参考型指标需要目标录音且容易把内容、说话人音色和韵律混在一起，无参考模型多面向自然度或总体质量，通用音频大模型又受提示与任务定义影响。人工收集同文本、近似音色的表现力偏好成本高，因此监督数据和奖励模型两端都存在瓶颈。

**核心思路与方法架构：** 论文提出双向合成偏好增强，利用内部 CosyVoice 3 类模型中语言模型主要控制表达方式、流匹配模块主要保留音色的特点，对同一目标文本执行“平读重合成得更具表现力”和“富有表现力重合成得更平读”两个方向，并以合成方向直接指定优选样本。源录音和合成结果须满足词错率或字错率不超过 3%，合成结果与源录音的说话人相似度低于 0.7 时被丢弃；此外，120 对盲听检查中有 109 对与方向标签一致，即 90.83%。最终人工偏好与等量合成偏好共同用于训练，冻结 MiMo-Audio-7B-Instruct 主干，仅更新语言模型中的低秩适配器（LoRA）和标量线性奖励头，以 Bradley–Terry 成对损失学习相对排序。下游组相对策略优化（GRPO）冻结 ExpCritic，仅更新 CosyVoice 3 的 LoRA，并把内容奖励、长度正则项和组内标准化的裁判奖励相加。

**关键实验与核心代价：** 在由 318 条 YES 和 182 条 NO 组成的 ExpCritic-Eval 上，ExpCritic 的 ROC 曲线下面积（AUC）为 82.25%，高于最强基线 Gemini 3.8 Flash 的 75.11%，也高于初始化主干 MiMo-Audio-7B-Instruct 的 60.13%。泛化并非处处第一：AES-NS-CE 的皮尔逊相关系数（PCC）为 70.66%，虽为域外模型最高，仍低于域内 Audiobox CE 的 85.82% 和 Audiobox CU 的 83.49%；SpeechJudge-Eval 准确率为 60.60%，低于 SpeechJudge-BTRM 的 72.40% 与 Gemini 3.8 Flash 的 63.10%，但高于自身主干的 54.00%。作为 CosyVoice 3 的奖励时，Content+ExpCritic 相对六种对照的盲听偏好率为 59.2%–76.5%；独立 Gemini 评分与原始 ExpCritic 分数在三个 SeedTTS-Eval 子集均为最高，内容错误率则在每个子集排第三，未全面占优。常规说话人相似度相对 Base 下降，韵律不变的音色指标 W-TBR 降幅较小，但共享训练语料的 W-ID 也下降，因此不能把常规相似度变化全部归结为韵律。九语言 CV3-Eval 中原始 ExpCritic 分数在全部 11 个子集最高，然而西班牙语和俄语的内容错误率相对 Base 上升，P808 指标在全部子集略低。

**适用边界与深读导览：** 方法评测的是给定文本与单条录音，人工监督主要来自中文语音，双向重合成覆盖中文和英文，外部评测也集中于中英相关任务。固定重合成管线的合成对超过平衡配比（1×）后，ExpCritic-Eval AUC 自 2× 起回落，而 AES-NS-CE PCC 到 2× 仍升至最高 71.21%，4× 才跌至 63.60%；作者归因于合成对比过强及重复声学模式，但没有分别验证两项原因。可见结果未给出盲听偏好率的置信区间或显著性检验，九语言扩展主要依据自动指标，且没有奖励模型推理时延、吞吐或强化学习算力成本。论文摘要称代码、检查点和演示可在项目仓库取得；下文应结合双向数据消融、合成配比曲线、说话人相似度多指标对照以及下游盲听设置，判断表现力收益与音色、内容代价的边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 表现力判断为何难以直接充当强化学习奖励

语音表现力关注一句话如何被说出：在字词准确之外，音高起伏、语速、音量、重音、停顿与情绪投入共同决定说话人的态度和意图能否被听者接住。它还受文本内容、说话人音色和录音质量影响，主观判断依场景而变，因此把整体表现力压成一个可优化分数存在难度。评分器若只追通用音质或自然度，强化学习就可能偏离真实听感。

把强化学习用于表现力合成时，核心瓶颈转到奖励信号。参考依赖指标需要匹配目标录音，并受声学混淆因素影响；无参考模型多关注质量与自然度；直接提示通用音频大语言模型虽灵活，却对提示敏感，与人类感知的一致性处于中等水平。已有表现力评分器多用于数据过滤或候选筛选，把它作为奖励模型直接指导策略更新是本文检验的用途；逐条收集绝对分数又代价高昂。

成对偏好只需判断同文本、近似音色的两段录音哪段更有表现力，既减轻绝对标尺差异带来的困难，也减少文本和说话人身份对比较的干扰。本文据此提出两问：能否用双向重合成自动制造偏好，与人工标注混合后训练出与人类对齐的评委；以及该评委冻结后能否作为奖励模型，引导文本转语音策略。这里“评委” 接收目标文本、待评录音与评测提示，输出一个数值范围由训练自然决定的标量分数。把比较限制在同文本对中，评分器的输入仍可由目标文本、单段录音与统一评测提示组成，成对关系只用于训练和评测时的差值与排序。

### 三条支路如何把偏好数据、评委训练与策略更新接起来

整体架构由 3 条互相扣合的支路组成：人工偏好支路、双向合成偏好支路和下游策略更新支路。人工支路用同内容、近似音色的候选合成与人工听测形成偏好对；合成支路把平坦语音重合成得更具表现力，或把表现力语音压平，从合成方向直接得到偏好标签；两条数据支路汇成混合监督，训练评委，再把评委分数送入 CosyVoice 3 的组相对策略优化（GRPO）。下面的流程图同时标出冻结模块、可训练模块以及奖励汇合位置。

![原论文 Figure 2：Overview of our work. (a) Hybrid preference supervision combines human-annotated and bidirectional…](/audio-research-portal/images/papers/2612.38581/figure-2-c07410a1fe9ad606.png)

*论文图 2：ExpCritic 的三阶段流程：混合偏好构造、成对排序训练与 CosyVoice 3 的强化学习奖励（原论文 Figure 2）。*

图中的火焰表示可训练模块，锁表示冻结模块。训练阶段，MiMo-Audio-7B-Instruct 底座冻结，只更新语言模型中的低秩适配（LoRA）适配器和线性奖励头；下游阶段，CosyVoice 3 只更新 LoRA，ExpCritic 冻结并输出分数，参考模型同样保持冻结。奖励汇合点把 ExpCritic 的表现力分数与内容奖励相加，再交给 GRPO；参数更新沿反馈回路只回到演员侧 LoRA。图中还显示，两类偏好先各自成对，再在训练前合并；推理时每次只处理一个待评样本。

相对直接拟合绝对分数或直接提示通用音频大语言模型，ExpCritic 的增量有两点：一是用双向重合成补足人工成对偏好，二是用标量奖励头做成对排序训练，使同一个分数既能在语料内排序，又能进入强化学习。名为 MiMo-Audio-7B-Instruct 的底座负责多模态理解，LoRA 只改语言模型部分，标量头把表示映射为最终分数；原文披露约 15,300,000 个可训练参数。

原文对输入音频的采样率、帧长、帧移、声学前端特征维度和各层张量形状仅作有限说明，因此可确认目标文本和整段录音进入底座，经冻结表示与 LoRA 调整后由奖励头输出一个标量。数据流采用直接评分路径，合成录音在训练前离线构造，推理阶段直接给出分数。

### 同文本同音色的双向重合成如何制造偏好标签

双向合成的关键是先准备两类对比鲜明的源录音。平坦向表现力方向从自然录音出发，用类似 Qwen3-Omni-Instruct 的模型描述说话人角色和活动，再以关键词识别朗读、读书、故事、文本等阅读式语音；随后用仅含人工偏好的 ExpCritic 变体 A 打分，取最低 5% 的约 30,000 条录音。表现力向平坦方向取三类高表现力源：带丰富韵律和情绪的游戏角色语音、Emolia 中播客访谈讲座等多样真实语音，以及 Emolia 中唤醒度预测落在 2 到 4（含端点，0–4 量表）的高唤醒语音。用于平坦源的描述与关键词规则只用于筛选低表现力源池；评分器输入另由目标文本、待评录音与统一评测提示组成，其余源类别也仅用于构造偏好对。

内部类 CosyVoice 3 模型把语言模型与流匹配模块解耦：语言模型主要控制表达方式，流匹配模块主要保留源录音的音色。两方向都固定目标文本和源录音；平坦向表现力给语言模型加表现力提示，把合成结果记为较优的 \(a_+\)、原平坦录音记为较弱 \(a_-\)；表现力向平坦则加平坦提示，保留原表现力录音为 \(a_+\)，把合成结果记为 \(a_-\)。因此标签直接随合成方向确定，省去逐对人工投票，且这一确定过程独立于模型训练时的梯度计算。

过滤在重合成前后都执行。源录音和合成结果都按词错误率（WER）与字符错误率（CER）检查文本保真度：英语 WER 与中文 CER 的阈值均为不高于 3%，等于 3% 属于保留范围；合成结果相对源录音的说话人相似度（SIM）低于 0.7 时丢弃，达到 0.7 及以上的合成结果保留。这里把文本保真和说话人一致作为过滤条件，音色相似与表现力高低分别评估。

人工支路从内部中文多说话人、多风格语音集取源录音，用 CosyVoice、VoxCPM 与内部模型在相同文本和源说话人条件下合成候选，再由 15 名标注者比较“人工源对合成” 或“两段合成录音”。10,000 个任务分成 100 包，每包抽 15 对由第 2 名标注者复核；一致对数少于 12 对时该包重标，达到 12 对即通过复核。去掉平局后留下 8,389 对人工偏好，与等量合成偏好合成 16,778 对训练数据；另抽 120 对合成偏好做盲听，10 名听者对方向标签给出 109 对认同、10 对反对、1 对平局，认同率为 90.83%。

### 标量评委的成对排序训练与组相对策略优化奖励

ExpCritic 把表现力学习写成成对排序，直接优化同一配对内的相对顺序。预训练底座冻结，新增的 LoRA 与线性奖励头合计约 15,300,000 个可训练参数；同一配对中的 \(a_+\) 与 \(a_-\) 共享目标文本，经同一个评分器得到两个标量。评测通用音频大语言模型时使用详细提示，训练 ExpCritic 时省略其中仅供通用模型使用的细项说明；输入仍由目标文本、待评录音和评测提示组成。

#### 标量分数如何从成对差得到梯度

损失由两者分数差决定：\(L_{\mathrm{BT}}=-\log\sigma\left(s_\theta(t,a_+)-s_\theta(t,a_-)\right)\)。若较优录音的得分高于较弱录音，差为正且逻辑函数接近 1，损失较小；顺序颠倒时差为负，损失与梯度随之增大。该目标对所有分数加同一常数保持稳定，标量保持自然取值范围；训练约束相对排序，绝对数值通过两侧样本差和后续分组标准化发挥作用。

#### 奖励怎样回传到演员参数

下游先固定条件 \(g\)（参考语音和目标文本），由 CosyVoice 3 策略生成一组 \(G\) 个候选；采样发生在前，评分和参数更新在后，ExpCritic 自身保持冻结。内容奖励写成 \(C_i=\max(0,1-e_i)\)，其中 \(e_i\) 是整段生成语音的 CER 或 WER 小数；再以生成的语音编解码标记数与文本标记数之比 \(r_i\) 乘上双侧二次权重 \(w(r_i)\)，抑制过短或过长输出。

权重阈值取自 Emolia 中英文样本：\(a=3.51\)、\(b=4.00\)、\(c=8.36\)、\(d=11.40\)。\(r_i\le a\) 或 \(r_i\ge d\) 时 \(w=0\)（端点取 0）；\(a<r_i<b\) 与 \(c<r_i<d\) 按二次曲线过渡，\(b\le r_i\le c\) 时 \(w=1\)（端点取 1）。有附加评委时，把同一条件下该组评委原始分按均值与“样本标准差加 \(10^{-6}\)” 标准化，经逻辑函数得到 \(P_i\in(0,1)\)，最终奖励 \(R_i=w(r_i)C_i+\lambda P_i\)，\(\lambda=0.1\)；仅内容基线取 \(\lambda=0\)，组内所有评委分数相等时令 \(P_i=0.5\)。

空码流输出获得 −10 奖励，并只让非空候选进入上述公式。GRPO 在组内标准化奖励得到优势；演员只更新注意力与前馈投影上的 LoRA 适配器，秩和缩放系数 α 均为 32，参考模型冻结，相对熵（KL 散度）惩罚权重 0.01。六个训练运行共享 Emolia 的 4,800 个条件，含中英 4 种参考与目标组合、各 1,200 条，其中 600 条普通、600 条通过词句重复构造的困难样本；每条件 8 条候选、批 64 条候选、600 次更新、恒定学习率 \(10^{-5}\)，当前与旧策略概率比裁剪到 \([0.8,1.2]\)。组内标准化只在同一条件下进行，因此它把不同条件的原始分数尺度差异挡在策略优势之外。

### 留出基准上的评委表现与跨任务边界

ExpCritic-Dev 与 ExpCritic-Eval 都是中文野外语音的话语级二分类：专家同时看韵律丰富度和情绪感染力，把明显超出平铺朗读的录音记为 YES，否则为 NO。开发集先从 1,000 条中取 500 条，250 条 YES 与 250 条 NO 各半，用于早停和检查点选择；测试集另采 500 条，由 3 位专家独立标注后取多数票，最终 318 条 YES、182 条 NO，只在选定检查点后评测。两套集合各覆盖九类话题，单一话题占比不超过 30%，以降低题材集中带来的偏差。AUC 越高越好，它衡量连续分数把两类标签排对的概率，可直接评价排序质量。

主结果先看留出的 ExpCritic-Eval。下面这张精简表保留原文用于定位强基线、代表性开放模型和骨干模型的五行，数值均为 AUC，百分号随数值放在单元格内；原表包含完整评分器与音频大语言模型名单，完整排名以原表为准。每行使用同一 500 条测试样本与同一 AUC 方向，数值越高越好。

| 模型 | ExpCritic-Eval AUC（越高越好） |
| --- | --- |
| Gemini 3.8 Flash | 75.11% |
| Audiobox（CU） | 70.34% |
| Step-Audio-R1.1 | 66.31% |
| MiMo-Audio-7B-Instruct | 60.13% |
| ExpCritic | 82.25% |

在这五行里，ExpCritic 的 82.25% 居首；原文还把 Gemini 3.8 Flash 的 75.11% 定为全套基线中的最强值，因此 7.14 个百分点的差距取自原文比较。相对 MiMo-Audio-7B-Instruct 的 60.13%，提升为 22.12 个百分点，说明收益主要来自成对偏好训练和奖励头，而底座沿用同一骨干。AUC 高主要反映排序质量，标量的校准程度需另行评价。

跨任务结果呈现各有侧重的格局。AES-NS-CE 取 950 条语音，指标是模型预测与 10 位人工评分均值在内容享受轴上的皮尔逊相关系数（PCC）；ExpCritic 得到 70.66%，在跨域模型中居首，域内的 Audiobox CE 为 85.82%，水平更高。SpeechJudge-Eval 的 1,000 对自然度人类偏好上，ExpCritic 准确率 60.60%，高于自身骨干 6.60 个百分点，低于 Gemini 3.8 Flash 的 63.10% 与域内 SpeechJudge-BTRM 的 72.40%；SpeechJudge-BTRM 迁到 AES-NS-CE 的 PCC 为 −8.58%。这些对照显示专用评委的价值，也显示表现力、自然度与内容享受各有任务边界。跨任务比较以各指标各自量纲为准，各指标的百分点分别解读。

### 评委接入强化学习后的自动指标与人工胜率

下游比较固定同一 CosyVoice 3 检查点，只改变附加奖励，设置 6 种：仅内容、内容加 SpeechJudge-BTRM、内容加 Audiobox CE、内容加 Audiobox CU、内容加 DeEAR Expressive Scorer，以及内容加 ExpCritic。所有运行共享 4,800 个训练条件与同样的 LoRA 更新预算，并在 SeedTTS-Eval 的三个子集上分别评测：中文 2,020 条、英文 1,088 条、中文困难 400 条。CER 与 WER 越低越好，SIM 与后续的 W-TBR 越高越好，原始评委分越高越好；括号里的 1–100 分由 Gemini 3.8 Flash 自动给出，属于机器评分。原文分列三个子集，跨子集汇总量可另行计算。

#### 三个子集上的自动指标

在 SeedTTS-Eval 上，内容加 ExpCritic 在三个子集的原始评委分与 Gemini 分上都高于其余 5 种设置，原始分为中文 1.56、英文 5.20、中文困难 0.97，Gemini 分为 66.85、71.93、64.11。内容错误率在三个子集的 CER/WER 都排第三，显示加入表现力奖励后内容准确率仍维持较好水平。常规说话人相似度在所有加评委的变体上都低于仅内容基线；内容加 ExpCritic 的 SIM 在中文、英文、中文困难分别为 75.93、65.46、73.07，抗韵律变化的音色相似度（W-TBR）为 88.81、80.78、87.68，接近各自基线的 89.41、82.35、88.74。作者据此说明常规 SIM 的下降主要反映韵律变化，音色保持的判断来自 W-TBR 与同一语料编码器的对照。

#### 人工胜率与九语言外推

自动分数之外，作者另盲测 480 个 SeedTTS-Eval 条件，其中中文 200、英文 200、中文困难 80，对每个条件比较 ExpCritic 变体与 6 种竞争设置，共 2,880 对。16 名中英双语听者各评 180 对、每个比较 30 对，每名听者的 180 对来自互不相同的条件，避免同一听者重复听到同一文本；系统标签隐藏、对子内顺序随机、对子次序打乱。ExpCritic 变体在所有比较中的胜率为 59.2% 到 76.5%，竞争变体为 15.2% 到 30.2%，平局为 7.9% 到 11.5%；每对只判一次，原文报告点估计。平局作为第三类单列，与双方胜出分开统计；置信区间与显著性检验属于后续扩展。

跨语言补充评测覆盖 9 种语言加两个困难子集，共 4,624 条条件；内容加 ExpCritic 在全部 11 个子集上的原始 ExpCritic 分都最高，CER/WER 相对基座在 11 个子集中的 9 个下降，西班牙语与俄语的错误率则上升。DNSMOS（P.808，自动语音质量预测）在所有子集都略低于基座，W-TBR 也低于基座；作者将内容错误率与音质概括为总体可比。这些语言采用自动评分器评估；原始 ExpCritic 分上升说明策略与该评分器更一致，面向当地听者的听测属于后续工作。

### 混合偏好、数据倍率与跨架构迁移的消融结果

#### 混合来源与语言配比

消融把总预算固定在 8,389 对或扩展到最终 16,778 对，并在同一底座、随机种子和训练配置下比较人工、合成与语言构成。下列完整表保留原表六行六列：第一列是变体名，其后三列分别是人工偏好、中文合成偏好和英文合成偏好的对数，最后两列为百分比且越高越好；变体 E 是论文最终模型。变体 D 同时保留人工对并把一半合成预算分给英语，用来单独观察语言配比的作用。

| Variant | Human | Synthetic ZH | EN | AES-NS-CE PCC (%) ↑ | EXPCRITIC-EVAL AUC (%) ↑ |
| --- | --- | --- | --- | --- | --- |
| A | 8,389 | 0 | 0 | 44.72 | 75.30 |
| B | 0 | 8,389 | 0 | 52.61 | 76.52 |
| C | 4,195 | 4,194 | 0 | 60.45 | 81.43 |
| D | 4,195 | 2,097 | 2,097 | 70.29 | 81.45 |
| E | 8,389 | 4,194 | 4,195 | 70.66 | 82.25 |

在 8,389 对等预算下，纯人工 A 的 ExpCritic-Eval AUC 为 75.30%，纯合成 B 为 76.52%，各半混合 C 升到 81.43%，AES-NS-CE PCC 也从 44.72%、52.61% 升到 60.45%，说明两类监督互补。变体 D 保持 8,389 对并用英语合成替换一半中文合成，域外 PCC 再增 9.84 个百分点到 70.29%，域内 AUC 81.45% 与 C 的 81.43% 基本持平。最终 E 把人工与合成都扩到 8,389 对，得到 82.25% AUC 与 70.66% PCC，代价是训练对数翻倍。

为看混合监督如何改变分数分布，下面用同样 8,389 对预算下的 A、B、C 三个变体对照。左列按人工 YES 与 NO 标签画预测分数的小提琴分布，右列把 AES-NS-CE 人类内容享受均值放在横轴、预测分放在纵轴并画散点与拟合线；上中下三行分别是 A、B、C，各行纵轴刻度不同，比较时依据各自刻度和图中标注。

![原论文 Figure 1：Impact of bidirectional synthetic preference augmentation on human alignment.](/audio-research-portal/images/papers/2612.38581/figure-1-538e2522f15dc62b.png)

*论文图 1：人工、纯合成与混合监督下的分数分布和内容享受散点对照（原论文 Figure 1）。*

A 行标出四分位带重叠，右列高内容享受区域还出现高分段压缩，PCC 为 0.447；B 行只用合成监督，分数散布更宽，左右两项为 76.52% AUC 与 0.526 PCC；C 行把两类偏好混合，NO 与 YES 的中心四分位带分开，散点更贴拟合线，达到 81.43% AUC 与 0.604 PCC。这里改善的是排序与线性相关，分数的绝对校准另行评价。分位数线与拟合线给出分布和趋势摘要，图中呈现点估计、分布与拟合趋势。

#### 合成数据扩到何时开始退化

固定 8,389 对人工偏好，论文把合成偏好从 524 对扩到 33,556 对，横向共有 1/16×、1/8×、1/4×、1/2×、1×、2×、4× 七档；两幅子图中，上幅是 AES-NS-CE 的 PCC，下幅是 ExpCritic-Eval 的 AUC，浅色带标出最终采用的 1×，即 8,389 对合成数据。两幅图纵轴范围不同，横轴各档对应的合成对数和人工固定量在下方列出。

![原论文 Figure 4：Scaling performance on AES-NS-CE and EXPCRITIC-EVAL across varying ratios of synthetic to human…](/audio-research-portal/images/papers/2612.38581/figure-3-7cebfe1ab51a8b94.png)

*论文图 3：合成偏好从 1/16× 扩展到 4× 时两项评测指标的缩放曲线（原论文 Figure 4）。*

上幅在 1/4× 达到 70.17% 后于 1/2× 回落到 68.26%，1× 为 70.66%，2× 升到最高的 71.21%，4× 则跌到 63.60%；下幅在 1× 达到最高的 82.25%，此前从 1/16× 的 80.97% 上升，2× 降到 81.96%，4× 又回到 80.97%。两条曲线的峰值位置不同，需要分别描述。原文把高倍率退化归因于合成对的对比更均匀、更易被记住，以及反复使用同一重合成流程产生的重复声学模式；2× 和 4× 时合成数据分别占总对数约 66.7% 和 80.0%。图中给出单次曲线结果；误差条和显著性检验属于后续扩展。

#### 迁移到其他评分器

同一批 8,389 对合成偏好还用于微调既有评分器。Audiobox CE 与 CU 在 AES-NS-CE 上分别下降 2.53 和 4.25 个百分点，在 SpeechJudge-Eval 上提高 1.00 和 3.40 个百分点，在 ExpCritic-Eval 上提高 5.69 和 3.88 个百分点；DeEAR Expressive Scorer 在 AES-NS-CE、SpeechJudge-Eval 与 ExpCritic-Eval 上分别提高 22.56、4.00 和 12.65 个百分点，提升后的绝对水平仍低于专用或域内模型。结果说明合成偏好能跨架构迁移，同时各基准的增益方向按指标分别呈现。这里的比较都基于同一批 8,389 对合成偏好。

### 适用边界、未验证条件与复现代价

模型的适用边界首先来自固定合成方式。双向偏好依赖同一套解耦文本转语音流程来保持文本与音色，只改变表达；当合成量超过 1× 这一平衡点后，重复流程带来的模式就会挤占人工细微判断，说明继续堆数据不能替代更丰富的合成策略与声源。ExpCritic 也只在整句话级别输出一个标量，没有显式建模多轮对话上下文、情绪细类、重音位置或句式措辞，因此不适合诊断具体发音动作。

评估范围与指标也留下空缺。训练和人工评委数据主要覆盖中文与英语，其余 7 种下游语言的表现只由未经本地人工校准的评委分和内容、音质指标支持；主观判断随文化、场景和说话人变化，当前分数把不同听者偏好聚合成一个值，不能自动适配特定用户。人工盲测虽覆盖 480 条与 2,880 对，但未报告置信区间、显著性检验或重复训练方差；合成方向标签的 90.83% 人工认同也来自 120 对样本，不等于零噪声。标签协议和自动指标能支持组间比较，却不能替代面向具体听众人群的偏好校准。

工程上还要把表现力与保真度一起看。SeedTTS-Eval 上所有加评分器的策略都比仅内容基线降低常规说话人相似度，连整体说话人身份相似度编码器（W-ID）也下降；W-TBR 的下降较小只支持“音色相对保住”，不能抹掉身份相似度的损失。因此只能把音色、音质和情感真实度分开报告。CV3-Eval 的 DNSMOS（P.808）还普遍略降，部分语言 CER/WER 变差；这些都是自动指标，缺少专门针对音色、音质与情感真实度的人工配对测试。部署所需的实时因子（RTF）、端到端时延、显存、生成服务的采样率和前瞻窗口原文均未给出，因此不能据此判断流式服务可行性。

复现侧要把三类状态分开看。论文摘要给出了代码、检查点和演示地址，但所给材料没有确认这些作者资源当前可用，不能写成已公开可下载或可直接运行；内部中文语音集、Emolia 等外部数据集和预训练模型受各自许可与用途约束，论文声明仅作非商业研究，合成偏好与部分实验产物也未见公开说明。训练所需的专家标注、包级复核和组内标准化均在原文有描述，但硬件型号、统一随机重复结果等仍有缺口，因此复现实验结论时必须保留这些前提，而不能只复制奖励公式。这些许可与用途限制属于论文声明，复现阶段仍需逐项核对资源条款。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：ExpCritic 的训练与推理采样率、帧长、帧移、码率、前瞻延迟与 RTF 原文未披露；Audiobox 迁移微调将音频转为单声道 16 kHz，超过 10 秒的片段随机裁切至 10 秒，短于 10 秒的片段零填充并使用有效长度掩码，恰好 10 秒未触发上述两种处理，评测按不重叠 10 秒片段以有效时长加权平均；DeEAR 微调也在完整单声道 16 kHz 录音上提取分数。
- **训练与评测数据**：ExpCritic 最终变体使用 8,389 对人工标注偏好与 8,389 对双向合成偏好，共 16,778 对；人工数据来自内部中文多说话人、多风格语音，合成数据覆盖平坦阅读、游戏角色、Emolia 多样真实语音及 Emolia 高唤醒度语音。ExpCritic-Dev 为 500 条平衡样本，ExpCritic-Eval 为 318 条 YES 与 182 条 NO；下游组相对策略优化使用 Emolia 的 4,800 个条件。
- **算力与训练耗时**：原文未披露训练硬件型号、数量、训练时长或显存；ExpCritic 各变体都由同一 MiMo-Audio-7B-Instruct 检查点独立初始化，冻结底座并训练 LoRA 与标量奖励头。
- **核心超参数与配置**：ExpCritic：冻结预训练底座，训练 LoRA 与线性奖励头，合计约 15,300,000 个参数；采用成对 Bradley–Terry 损失，随机种子 42，全局批大小 128 对，最多 1,000 次更新，预热 50 步后达到学习率峰值 \(2.5\times10^{-5}\) 并按余弦调度衰减。下游 GRPO：仅更新 CosyVoice 3 注意力与前馈投影上的 LoRA，秩和缩放系数 α 均为 32；每条件 8 个候选、批 64 条候选、600 次更新、学习率 \(10^{-5}\)、概率比裁剪到 \([0.8,1.2]\)、KL 惩罚权重 0.01，附加评分器奖励权重 0.1；内容权重阈值为 \(a=3.51\)、\(b=4.00\)、\(c=8.36\)、\(d=11.40\)。
- **推理速度与部署开销**：原文未披露 ExpCritic 推理的 RTF、端到端时延、吞吐或显存，也未单列总参数量与冻结参数量；只给出 LoRA 与奖励头合计约 15,300,000 个可训练参数，并说明评分器在下游使用时不更新、每个条件采样 8 条候选。
- **开源产物与协议状态**：论文摘要虽给出代码、检查点和演示地址，但所给材料未确认这些资源当前可访问，不能据此认定已公开可下载或可直接运行；论文还说明外部数据集、预训练模型、评测基准和内部语音集合仅用于非商业研究，内部数据及实验衍生材料未说明公开。
- **附录与补充材料要点**：所给材料含附录 A–G，覆盖评分提示与人工标注准则、ExpCritic-Dev/Eval 构成与 3 人多数票、120 对合成偏好盲听、完整评分器与音频大语言模型检查点、GRPO 奖励和训练细节、跨 9 种语言及 3 项相似度结果；未见训练硬件、ExpCritic 推理时延或统一置信区间。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38581v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 ExpCritic-Eval 上 AUC 达 82.25%，比 Gemini 3.8 Flash 高 7.14 个百分点，且正文核对显示其 AES-NS-CE PCC 高于 Gemini 与初始化主干，支持同域优势及部分公开泛化。

- 核心优势：的 A/B/C/D/E 来源消融与六种下游奖励对照显示人工和合成偏好存在互补性，Content+ExpCritic 在独立 Gemini 三个子集评分最高并获 59.2%–76.5% 盲听偏好。

- 核心优势：给出双向重合成、WER/CER 与 SIM 过滤、成对 BT 训练及 GRPO 奖励接口的完整流程，并由的 120 对盲听方向核对提供 90.83% 一致率支持。

- 主要短板：与显示并非全指标领先：AES-NS-CE PCC 低于 Audiobox CE/CU，SpeechJudge-Eval 准确率低于 SpeechJudge-BTRM 和 Gemini，下游内容错误率仅列第三，P808 及 W-ID 等也有下降。

- 主要短板：指出盲听偏好率、120 对方向核对和 500 条同域测试均无置信区间或显著性检验，独立 Gemini 评分也缺针对该强化学习分布的人类一致性校准。

- 主要短板：与中合成配比回落原因未被分别验证，且 D 与 E 同时改变人工对和英文合成对规模，不能把边际收益单独归因于某一数据来源。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
