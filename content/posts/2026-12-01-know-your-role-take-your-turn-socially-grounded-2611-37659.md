---
title: "Know Your Role, Take Your Turn: Socially Grounded Multi-Party Dialogue Agents"
date: 2026-12-01
draft: false
tags: [语音对话系统, 轮次切换, 评测协议, 大语言模型]
categories: [论文速递]
description: "本文以三阶段诊断框架检验无信息、层级与细粒度关系三档提示对收件人识别、轮次判断与回应生成的影响，在中文 MPDD 与英文 Bazinga! 上显示关系提示稳定提升识别并改善评审质量，但轮次与层级效果因模型而异且依赖剧本语料前提。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37659"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "社会关系如何帮助多方对话智能体认出对谁说与何时接话"
paper_digest_original_title: "Know Your Role, Take Your Turn: Socially Grounded Multi-Party Dialogue Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37659v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37659v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37659v1.pdf"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文以三阶段诊断框架检验无信息、层级与细粒度关系三档提示对收件人识别、轮次判断与回应生成的影响，在中文 MPDD 与英文 Bazinga! 上显示关系提示稳定提升识别并改善评审质量，但轮次与层级效果因模型而异且依赖剧本语料前提。"
paper_digest_reader_sections: [{"heading":"多方对话为何需要社会关系才能决定对谁说与是否接话","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段诊断框架与三档社会信息如何构成受控比较","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"收件人识别与轮次判断如何形式化为可控提示任务","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"回应生成与双阶段评审如何衡量角色一致性","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"关系提示在识别与生成上的主要收益与测量代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"提及类型、微调与编码器基线揭示的稳健性边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"剧本语料、文本限定与复现前提下的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Information Engineering, National Taiwan University, Taiwan"],"name":"Jing Jin"},{"affiliations":["Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan"],"name":"An-Zi Yen"},{"affiliations":["Institute of Information Science, Academia Sinica, Taiwan"],"name":"Hen-Hsen Huang"},{"affiliations":["Department of Computer Science and Information Engineering, National Taiwan University, Taiwan","AI Research Center (AINTU), National Taiwan University, Taiwan"],"name":"Hsin-Hsi Chen"}]
paper_digest_abstract_sha256: "3f341854a2dfd47b6dd034a4e6d9a0959a5ad61a3b66691f11729c41102f3aaf"
paper_digest_sidecars: {"citation.bib":{"sha256":"6b3d7f78954de810157b75de690e3f64e149d6d7c0dc5ed58a96ec75bd90eb94","url":"/audio-research-portal/client/papers/2026-12-01/2611-37659/citation.bib"},"citation.json":{"sha256":"7ea8ba150f43fdf7c8ffd3dc4403b640b03cef981461538c4141753a5e1969b7","url":"/audio-research-portal/client/papers/2026-12-01/2611-37659/citation.json"},"citation.ris":{"sha256":"8d8ac1ec59dc864e8da6d31f0dc3710dac2f991933f7db5c20c10716d535a395","url":"/audio-research-portal/client/papers/2026-12-01/2611-37659/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c99c30b1d7d27ced10479c812f5645d007b8e58a91e2f64396350600e372607f","url":"/audio-research-portal/client/papers/2026-12-01/2611-37659/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ba29f1e62711da0480666de3a4ad438588012a1000b20d89f8e1be628ba67ba3"
paper_digest_api_reader_plan_sha256: "ec23a31dc5793d3396515b9ac2ecb583034c5b46228bbca237ea21428fc5ce61"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "29cce0c79967d7932f04dff4f185df2284a7c46a07f53929c55dcf0d886c9188"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "1267040eb6f8be15b9bb168ae92a87565e7778d1f33a108ff8a4d610ec0b9086"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fca52aa5370960ae51461179d082d67c4849dc88cdf5c5ff9356a1cd910d4f98"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e90718f8d0426849134b1f67468d8ab099bf4c11c76ab00451bba9f45fca275a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 社会关系如何帮助多方对话智能体认出对谁说与何时接话

> 英文题目：*[Know Your Role, Take Your Turn: Socially Grounded Multi-Party Dialogue Agents](https://arxiv.org/abs/2611.37659v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 8.0/10 | 清晰度 6.6/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 4.8/10
>
> 发表/录用标记：EACL 2027


## 👥 作者与机构

- Jing Jin：Department of Computer Science and Information Engineering, National Taiwan University, Taiwan
- An-Zi Yen：Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan
- Hen-Hsen Huang：Institute of Information Science, Academia Sinica, Taiwan
- Hsin-Hsi Chen：Department of Computer Science and Information Engineering, National Taiwan University, Taiwan；AI Research Center (AINTU), National Taiwan University, Taiwan

## 📌 核心摘要

**问题与瓶颈：** 多人对话代理的输入为目标轮之前的对话历史 `D≤i` 与参与者集合 `C`，输出依次为目标话语的收件人集合、每位候选下一说话人的可说性判断与金色下一说话人的续写内容。自然对话常以角色称谓、亲属称呼与层级期待暗示指向与轮次，而非直接点名，现有大语言模型多依赖表层词汇匹配，难以从社会结构推断谁被称呼、谁该接话与如何得体回应，因而出现误判收件人、该说时沉默或不该说时插话、回复违背身份关系等问题。以往研究多孤立考察收件人识别或回复生成，未能连贯检验社会关系信息对理解、轮次与生成全链路的影响。

**核心思路与方法架构：** 本文与最接近基线的实质差异是固定任务提示模板与解码方式，仅系统操控社会信息块 `S` 在无信息、粗粒度位置与细粒度关系三档之间切换，位置仅区分上位、平级与下级，关系则给出 spouse、parent、child 等具体人际标签并可映射到位置类。以中文剧本样本为例，模型先读入参与者表、可选社会信息块、历史对话与目标话语及说话人，在第一阶段输出预测收件人集合，第二阶段被依次赋予除当前说话人外每位候选身份并独立回答是否可能由其接话，第三阶段被赋予金色下一说话人身份生成下一句。零样本提示时仅提示块变化，附录微调以 (Q)LoRA 更新注意力与前馈投影以检验收益是否持续，评测对生成回复先算与金色续写的 BERTScore，再由 3 个大模型评审按前文 60% 与纳入未来金色对话后 40% 加权为终分。

**关键实验与核心代价：** 在中文 MPDD 上，GPT-5 mini 的收件人精确匹配准确率从 0.7319 提高到关系条件下的 0.7949，F 值从 0.8407 提高到 0.9032，在英文 Bazinga! 子集上 LLaMA-3.1-8B 从 0.6424 提高到位置条件下的 0.7256，F 值从 0.7545 提高到 0.8128，均高于无信息基线。轮次判断中 MPDD 上 GPT-5 mini 的金色说话人接受率从 0.8063 提高到 0.8463，非金色接受率从 0.7036 降低到 0.6644，判别同时改善，而 Qwen3-32B 金色接受率虽从 0.6816 提高到 0.7632，非金色接受率也从 0.5577 上升到 0.6289，呈现更宽松倾向。回复生成中 BERTScore 变化至多 0.0042 且方向不一，而评审终分在 MPDD 上 GPT-5 mini 从 4.0034 提高到 4.1233，Qwen3-32B 从 4.1420 提高到 4.2628，关系条件在 8 组组合中 7 组显著提升，其中 MPDD 上高 0.06 点至 0.12 点，Bazinga! 上其余组合高 0.03 点至 0.07 点，Bazinga!/GPT 例外：无信息 4.1209、关系设定 4.1084，略低于基线且无显著标记，人工评分与评审平均分呈中度相关，Spearman 相关系数为 0.56。主导收益来自细粒度关系对角色一致性的改善，代价是粗粒度位置仅 3 组高于基线、5 组低于基线（共 8 组），且 LLaMA-3.1-8B 在轮次判断中同时降低两类接受率而偏向保守。

**适用边界与深读导览：** 上述结论成立于剧本式文本对话与给定参与者表前提下，未覆盖真实家庭或职场中的自发重叠、犹豫与多模态线索，Bazinga! 子集规模较小且关系部分依赖外部资料推断，轮次与生成仅为诊断性探针而非完整交互建模。细粒度机制、提示模板与社会信息块写法可查方法概述和架构部分，完整数值、显著性标记与提及类型分层可查实验结果部分，微调配置、评审协议与人工评测细节可查细节详述与附录对应说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/jingjin412/KYR-TYT> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多方对话为何需要社会关系才能决定对谁说与是否接话

未来助手要进入家庭与职场的交谈，仅理解字面意思远远不够。模型需要同时回答 3 个相互牵连的问题：当前话语指向哪一位或哪几位参与者，自己扮演的角色此刻是否适合接话，以及接话时如何保持身份与关系一致。若判断失误，就会出现打断无关对话、该说话时沉默或回应违背长幼与亲疏期待，从而破坏交互节奏。

为说明现有语料对关系标注的覆盖差异，下表对比若干对话数据集是否带有说话人、收件人与关系标注。表头中语种标示中文与英文，勾选表示该数据集在原文整理时提供对应标注，这直接决定社会信息实验能否在同一输入定义下公平比较。

| Dataset | Lang. | Spk. | Addr. | Rel. |
| --- | --- | --- | --- | --- |
| MPDD (Chen et al., 2020) | Zh | ✓ | ✓ | ✓ |
| Bazinga! (Lerner et al., 2022) | En | ✓ | ✓ |  |

对比显示，仅有中文多方对话数据集同时带有说话人、收件人与关系 3 类标注，英文重建子集虽保留说话人与收件人，但关系需从外部资料推断并清洗。这种不对称意味着跨语言比较天然带有噪声，英文侧的提升更可能是提示与推断关系的联合效果，而非纯粹跨语言泛化。

更困难的是参与线索常常隐含在称谓与互动期待中，例如以妈妈、老师或直呼小名指代目标，或以第二人称与语境暗示目标。已有工作多孤立研究收件人识别或回应选择，缺少把识别、判断是否接话与生成放在同一流程中检验的诊断。本文因此把社会信息作为唯一受控变量，比较无信息、粗层级与细关系三档提示的作用边界。

### 三阶段诊断框架与三档社会信息如何构成受控比较

框架把一次参与拆成顺序衔接的三步。先根据截至当前轮的历史预测收件人集合，再让每个候选角色分别判断自己是否适合成为下轮说话人，最后以金色下轮说话人身份生成回应。三步共享同一对话历史与参与者集合，唯一变化是附加的社会信息块，这使得收益可以归因于信息粒度而非提示措辞或解码变化。

为固定层级与细关系的对应方式，下表把父母、师长与上下级等细标签映射为上级、同级与下级 3 类。位置块只写同级或上级等抽象层级，关系块则写配偶、母女或师生等具体关系，二者可互相转换但后者保留更多指向性，这为后文比较粗细粒度的差异奠定基础。

| Position | Relation Types |
| --- | --- |
| Superior | parent, parent-in-law, grandparent, teacher, boss, other superior |
| Peer | spouse, brothers and sisters, other peer, classmate, colleague, partner, couple, friend, enemy, consignee, consignor, stranger, unknown |
| Inferior | child, son/daughter-in-law, other inferior, grandchild, student, subordinate |

映射表说明，粗标签隐藏了具体亲疏，例如同级同时覆盖配偶、同事与朋友，模型只能学到泛化的礼貌层级。细标签则保留谁是谁的母亲或下属，有助于把妈妈等角色称谓对应到候选名单。附录指出该映射在两语料中保持一致，英文侧同样沿用此本体以便控制变量。

下图导读请先看左侧数据结构三框，再沿右侧三阶段箭头看输入输出与评审方式，最后看底部提及类型诊断条。左侧展示参与者头像、关系连线与对话样例，右侧依次给出识别、判断与生成的输入组合与输出形式，底部把提及方式分为 5 类以便解释何时需要社会线索，整体构成受控比较的完整链路。

![原论文 Figure 1：Overview of the proposed three-stage diagnostic framework for multi-party dialogue agents.](/audio-research-portal/images/papers/2611.37659/figure-1-872815195b0b14eb.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：三阶段诊断框架示意：左侧为参与者与关系结构，右侧为识别、判断与生成三阶段输入输出与评审方式（原论文 Figure 1）。*

像素显示，左上参与者框列出 3 人，左中关系框以双向箭头标配偶与亲子并列出映射，左下对话框给出 3 轮中英示例。右上识别框输入历史、名单与可选关系并输出名单，右中判断框以扮演某角色输出是或否，右下生成框以指定下轮说话人输出话语并用 BERTScore 加评审打分。底部诊断条输入全对话与关系并输出 5 类提及标签。

### 收件人识别与轮次判断如何形式化为可控提示任务

对话被建模为话语序列，每条话语包含说话人与文本，目标轮仅可见截至该轮的历史以模拟实时助手。参与者集合与可选社会信息块随提示一起输入，模板在三档设置下保持措辞不变。识别阶段输出收件人集合，允许一人指向多人，这与一句话可能同时说给父母 2 人等剧本现象一致。

\[\hat{\mathcal{L}}_{i}=f^{(1)}_{\theta}(D_{\leq i},\,\mathcal{C},\,\mathcal{S}),\]

该式把识别写成以历史、参与者集合与社会信息为输入的函数，输出为预测收件人集合。直觉是模型需在候选名单中做多标签选择，社会关系提供先验以缩小范围。当称谓缺失或存在误导性人名时，无信息输入只能依赖词面重合，极端情况下会空预测或错选说话人自身，而关系输入可通过母女等链路纠偏。梯度或选择信号经由精确匹配与 F 值回传，前者要求集合完全一致，后者允许部分重合。

轮次判断不要求选出唯一接话人，而是为除当前说话人之外的每个候选角色单独询问是否适合接话。金色说话人是真实下一轮的人，非金色为其余候选，分别统计回答是的比例。前者越高说明不错过真接话人，后者越低说明不随意放行，二者共同刻画辨别力而非单点准确率。

\[\hat{y}_{i,p}=f^{(2)}_{\theta}(D_{\leq i},p,\mathcal{S})\in\{\texttt{Yes},\texttt{No}\}.\]

该式把每个候选角色的判断写成二值函数，输入为历史、该候选身份与社会信息，输出为是或否。直觉是模型在扮演不同角色时应有不同阈值，亲疏与长幼会影响谁更可能接话。极端表现为全部回答是或全部回答否，前者如部分大模型在英文侧接近全是，后者如小模型在加入信息后整体保守，两种极端都不能算辨别力提升。下游仅用两类是率描述趋势，不直接生成文本。

提及类型标注进一步把每条话语按指代方式分为姓名、角色、隐式、非收件人提及与无指代 5 类，由三评审模型投票并人工裁决分歧。该分类只用于解释识别阶段的行为差异，不参与提示输入，具体分布与增益拆分见后文结果小节的完整表格与组图。

### 回应生成与双阶段评审如何衡量角色一致性

生成阶段固定使用金色下轮说话人身份，要求模型根据历史与社会信息产生下一句话。做法是把说话人实例化为具体人名并要求保持人设，社会信息块同样三档可变。与识别不同，此处不再预测谁说话，而是检验知道谁说话且知道关系后，能否说出更贴合身份与语境的话。

\[\hat{c}_{i+1}=f^{(3)}_{\theta}(D_{\leq i},\,s_{i+1},\,\mathcal{S}).\]

该式把生成写成以历史、金色下轮说话人与社会信息为输入的函数，输出为预测文本。直觉是身份与关系约束了称谓、语气与内容，例如对母亲应称妈妈并呼应回家吃饭，而非直呼其名或使用兄弟等错位称谓。极端情况下无信息输入易产生礼貌但疏远的通用回复，粗层级可能给出符合地位但不符合亲疏的措辞，只有细关系能同时满足地位与亲疏。输出文本进入基于词面与评审的两类评估。

评审采用先看上文再看未来的两阶段设计，以弥补单一参考回复的局限。第一阶段看语境相关、角色一致、自然度与得体性，第二阶段看未来连贯与不矛盾，每维 1 分至 5 分。3 个评审模型独立打分后取均值，阶段均值再按 6 比 4 加权为最终加权分，以兼顾当下合适与未来不冲突。

\[\text{FWS}=0.6\times\text{PreAvg}+0.4\times\text{PostAvg}.\]

该式把最终加权分写成前期均值与后期均值的线性组合，权重分别为 0.6 与 0.4 。直觉是当下合适占更大比重，但未来兼容提供纠偏，防止看似得体却与后续剧情矛盾的回复得高分。极端取值上，若前期满分而后期极低，加权仍会被拉低，反之亦然。下游用该分比较三档提示，词面分仅作参考，因为得体回复可能与金色文本用词完全不同。

### 关系提示在识别与生成上的主要收益与测量代价

主实验在 4 模型与两语料上比较三档提示，识别以精确匹配为主指标，生成以 BERTScore 与最终加权分并行。零样本提示保持模板不变，解码采用确定性策略以减少随机性，显著性以配对检验报告。公平性前提是英文关系部分来自外部推断并经清洗，样本量远小于中文，且同剧人物可能跨折出现，这些都会影响跨语言结论的强度。

为量化何时需要社会线索，下表给出评估切分中按提及方式的分布，区分姓名、角色、隐式、误导性提及其他与无指代 5 类。中文多方对话数据集含 1,033 段对话与 8,978 条话语，英文重建子集含 246 段对话与 2,587 条话语，分布差异直接决定关系提示的上限与解释重点。

| Dataset | Name | Role | Implicit | NoAd | NoRe |
| --- | --- | --- | --- | --- | --- |
| MPDD | 1005 | 1253 | 3390 | 354 | 2976 |
| Bazinga! | 311 | 65 | 972 | 159 | 1080 |

分布显示多数话语缺少明确线索，隐式与无指代合计在中文占 71% ，在英文占 79% ，角色指代在中文为 1,253 条而英文仅 65 条。中文姓名为 1,005 条而英文为 311 条，误导性提及在两语料均为最少数但最难。这种不平衡意味着关系提示在中文角色指代上有更大发挥空间，而英文角色列波动大需谨慎解读。

#### 收件人识别的主收益

下表完整呈现收件人识别在两语料 4 模型上的精确匹配与 F 值，比较无信息、层级与关系三档。精确匹配要求集合完全一致为主指标，F 值允许部分重合为辅，差异列中负值表示有信息更优，显著性以配对检验标记，全部 8 组组合均保留以便核查最强收益与例外。

| Dataset | Model | Exact Match Accuracy w/o Info | Exact Match Accuracy w/ Info Pos. | Exact Match Accuracy w/ Info Rel. | Exact Match Accuracy Diff (w/o - w/) |  | F-score w/o Info | F-score w/ Info Pos. | F-score w/ Info Rel. | F-score Diff (w/o - w/) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MPDD | GPT | 0.7319 | 0.7927 | 0.7949 | -0.0608†/-0.0630† |  | 0.8407 | 0.9006 | 0.9032 | -0.0600†/-0.0625† |
| MPDD | Qwen | 0.7311 | 0.7393 | 0.7386 | -0.0081†/-0.0075† |  | 0.8793 | 0.8892 | 0.8862 | -0.0100†/-0.0070† |
| MPDD | LLaMA | 0.6142 | 0.6286 | 0.6407 | -0.0145†/-0.0265† |  | 0.7269 | 0.7481 | 0.7576 | -0.0212†/-0.0308† |
| MPDD | GPT-OSS | 0.7565 | 0.7762 | 0.7807 | -0.0197†/-0.0242† |  | 0.8640 | 0.8779 | 0.8846 | -0.0138†/-0.0206† |
| Bazinga! | GPT | 0.7600 | 0.7638 | 0.7642 | -0.0039/-0.0043 |  | 0.8562 | 0.8583 | 0.8577 | -0.0021/-0.0016 |
| Bazinga! | Qwen | 0.6278 | 0.6691 | 0.6637 | -0.0414†/-0.0359† |  | 0.8160 | 0.8426 | 0.8363 | -0.0267†/-0.0204† |
| Bazinga! | LLaMA | 0.6424 | 0.7256 | 0.7236 | -0.0831†/-0.0812† |  | 0.7545 | 0.8128 | 0.8177 | -0.0584†/-0.0632† |
| Bazinga! | GPT-OSS | 0.7445 | 0.7812 | 0.7750 | -0.0367†/-0.0305† |  | 0.8356 | 0.8624 | 0.8557 | -0.0269†/-0.0201† |

完整表显示中文 4 模型在两档信息下均显著提升且关系略优，提升最大的专有模型精确匹配从 0.7319 升至 0.7927 与 0.7949 ，F 值从 0.8407 升至 0.9006 与 0.9032 。英文除专有模型变化不显著外其余 3 模型均显著提升，其中小模型精确匹配从 0.6424 升至 0.7256 与 0.7236 ，F 值从 0.7545 升至 0.8128 与 0.8177 ，总体确认关系提示对识别的稳健收益。

#### 轮次判断的分化与生成评审的权衡

轮次判断上社会信息并非一致变好。中文专有模型金色是率上升且非金色是率下降，判别力真正改善。中文 Qwen 金色上升但非金色同步上升，表现为更宽松。中文小模型两类是率同步大幅下降，表现为更保守。英文侧主要帮助拒绝非金色，其中小模型在位置设置下金色上升且非金色大幅下降，而大推理模型两类是率均接近 1 ，几乎无辨别力。

生成侧词面分变化至多 0.0042 ，相对不足 1% ，位置设置有时还显著降低词面分。下表完整呈现回应生成的 BERTScore 与最终加权分，比较无信息、层级与关系三档，评审取 3 模型均值并按 6 比 4 加权，全部 8 组组合均保留以便核查细关系与粗层级的差异。

| Dataset | Model | BERTScore w/o Info | BERTScore w/ Info Pos. | BERTScore w/ Info Rel. | BERTScore Diff (w/o - w/) |  | Final Weighted Score w/o Info | Final Weighted Score w/ Info Pos. | Final Weighted Score w/ Info Rel. | Final Weighted Score Diff (w/o - w/) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MPDD | GPT | 0.5916 | 0.5916 | 0.5943 | 0.0000/-0.0026† |  | 4.0034 | 3.9144 | 4.1233 | 0.0889†/-0.1199† |
| MPDD | Qwen | 0.6100 | 0.6085 | 0.6099 | 0.0014†/0.0000 |  | 4.1420 | 4.1257 | 4.2628 | 0.0163†/-0.1208† |
| MPDD | LLaMA | 0.6093 | 0.6098 | 0.6109 | -0.0005/-0.0016† |  | 3.3919 | 3.4568 | 3.4690 | -0.0648†/-0.0770† |
| MPDD | GPT-OSS | 0.5973 | 0.5952 | 0.5979 | 0.0021†/-0.0006 |  | 4.0463 | 3.9519 | 4.1058 | 0.0944†/-0.0595† |
| Bazinga! | GPT | 0.6549 | 0.6556 | 0.6536 | -0.0006/0.0013† |  | 4.1209 | 4.0914 | 4.1084 | 0.0294†/0.0125 |
| Bazinga! | Qwen | 0.6622 | 0.6655 | 0.6648 | -0.0033†/-0.0026† |  | 4.1400 | 4.1392 | 4.1715 | 0.0008/-0.0315† |
| Bazinga! | LLaMA | 0.6525 | 0.6563 | 0.6560 | -0.0038†/-0.0035† |  | 3.7572 | 3.7993 | 3.8285 | -0.0421†/-0.0712† |
| Bazinga! | GPT-OSS | 0.6464 | 0.6506 | 0.6494 | -0.0042†/-0.0030† |  | 4.1284 | 4.1553 | 4.1865 | -0.0269†/-0.0580† |

完整表显示关系显著提升 7 组中的评审总分，中文增益为 0.06 至 0.12 分，英文为 0.03 至 0.07 分，唯一例外是英文专有模型从已很高的起点小幅非显著下降。中文专有模型从 4.00 升至 4.12 ，中文 Qwen 从 4.14 升至 4.26 ，角色一致单项在中文提升 0.14 至 0.23 分。层级效果不稳，8 组中 3 组提升、5 组下降：MPDD/LLaMA 从 3.3919 升至 3.4568，Bazinga!/LLaMA 从 3.7572 升至 3.7993，Bazinga!/GPT-OSS 从 4.1284 升至 4.1553；MPDD/GPT 从 4.0034 降至 3.9144，MPDD/Qwen 从 4.1420 降至 4.1257，MPDD/GPT-OSS 从 4.0463 降至 3.9519，Bazinga!/GPT 从 4.1209 降至 4.0914，Bazinga!/Qwen 从 4.1400 降至 4.1392；仅最弱的 LLaMA 在两语料均受益。

下图导读请先看上下两排分别对应中文与英文，再看每排内四子图对应 4 个模型，最后对比组内三色柱在 5 类提及上的高低。纵轴为精确匹配，横轴为姓名、角色、隐式、误导性提及其他与无指代，绿色为无信息，橙色为层级，蓝色为关系，整体用于定位关系何时最有帮助。

[![原论文 Figure 2：Exact match accuracy of addressee recognition across different reference styles and levels of…](https://arxiv.org/html/2611.37659v1/ABC.png)](https://arxiv.org/html/2611.37659v1/ABC.png)

*论文图 2：按提及类型拆分的收件人识别精确匹配：比较无信息、层级与关系三档在两语料四模型上的差异（原论文 Figure 2）。*

像素显示，中文上姓名列最高而误导性提及列最低，专有模型在各类上均有蓝色与橙色高于绿色的增益，角色列增益约 0.07 至 0.08 。英文误导性提及同样最低，小模型在无指代与隐式上增益可达 0.11 ，而专有模型三色几乎等高。英文角色列仅 65 条，柱高波动大，不宜据此宣称关系在英文角色指代上全面最优。

### 提及类型、微调与编码器基线揭示的稳健性边界

提及类型分析只针对识别任务，因为标签定义依赖当前话语如何指代目标。中文姓名最易而误导性提及最难，关系对角色指代帮助最大，对误导性提及亦有约 0.04 至 0.07 的提升，说明知道人物关系有助于越过错误人名。英文隐式与无指代占多数，增益分布更均匀，小模型在无指代上提升最大，而专有模型几乎不变，提示强模型已能从语境推断部分目标。

为检验收益是否超出提示设置，下表对比微调编码器在三档信息下的识别表现。中文用 RoBERTa ，英文用 BERT ，同样分为无信息、位置与关系，报告精确匹配与 F 值及与无信息的差值，负差表示有信息更优，全部行列完整呈现以便核查粗细粒度的差异。

| Dataset | Model | Metric | w/o | Pos. | Rel. | Diff Pos. | Diff Rel. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MPDD | RoBERTa | Exact Match | 0.5999 | 0.6123 | 0.6422 | -0.0124† | -0.0423† |
| MPDD | RoBERTa | F-score | 0.7736 | 0.8070 | 0.8226 | -0.0334† | -0.0489† |
| Bazinga! | BERT | Exact Match | 0.5184 | 0.5860 | 0.6486 | -0.0676† | -0.1303† |
| Bazinga! | BERT | F-score | 0.6800 | 0.7279 | 0.7864 | -0.0479† | -0.1064† |

数据显示，中文 RoBERTa 精确匹配从 0.5999 升至 0.6123 与 0.6422 ，F 值从 0.7736 升至 0.8070 与 0.8226 。英文 BERT 精确匹配从 0.5184 升至 0.5860 与 0.6486 ，F 值从 0.6800 升至 0.7279 与 0.7864 ，关系均为最强。这支持社会信息不只属于大模型提示技巧，微调小编码器同样受益，细关系在干净中文与噪声英文上均保持优势。

#### 编码器外推与评审可信度

微调开放模型后无信息精确匹配大幅上升，例如小模型中文从 0.6142 升至 0.8089 ，但位置与关系仍显著再提升 5.9 至 9.1 个百分点。微调后位置与关系差异大多消失，英文小模型甚至位置显著优于关系，说明粗标签在噪声较大的英文推断关系下更稳健。匿名化把人名换为中性编号后绝对分下降，但社会信息仍带来增益，文本加音频试点在 1,602 条上同样显示位置与关系优于无信息。

人工评审在 2,400 条评分上与机器评审中等相关，中文关系提升方向一致但仅专有模型显著，英文均不显著。评审一致性上三评审均值达到较高可靠度，角色一致单项在中文提升超过总分增益，说明关系主要帮助找准称谓与对象。提示改写敏感性显示 5 种改写下位置与关系多为非负增益，收益不依赖单一措辞。

### 剧本语料、文本限定与复现前提下的选型建议

#### 适用边界与诊断定位

结论成立依赖若干未被完全解决的前提。两语料均源自电视剧本，缺少真实多方交谈的重叠、迟疑与口语不流畅，家庭与职场即兴互动可能更难。英文子集规模小且关系部分靠外部推断，噪声会削弱跨语言比较的可靠性。数据为纯文本，不含注视、语调与手势，而这些在线索缺失时往往是关键依据。轮次与生成被处理为诊断探针，前者逐角色独立判断而非多人竞争，后者以金色说话人为条件，均非真实部署的完整决策。

#### 三阶段分工与执行顺序

三阶段诊断各有明确分工与先后衔接。第一阶段判定当前话语的预期收件人集合，属于多标签判定，以完全匹配准确率为主，以部分重合分数为辅。第二阶段为轮次判断，逐个代入除当前说话人之外的候选身份，独立回答是否可能由其接话，分别统计金色接话人与非金色候选的肯定比例。第三阶段以金色接话人身份生成下一句话，先与单一参考比较词面相似，再由 3 个评审模型按上下文相关、角色一致、自然流畅、情境得体、未来连贯与不矛盾 6 个维度打分，前四项占 60%，后两项占 40%。

#### 信息条件与复现要点

对照条件只有社会信息块的详细程度，分为不提供、粗层级与细粒度关系三档。粗层级只区分上级、同级与下级，细粒度则保留父母、配偶、同事等具体关系，且可映射回粗层级。中文集包含 1,033 个对话与 8,978 条话语，英文重建子集包含 246 个对话与 2,587 条话语，前者自带说话人、收件人与关系标注，后者关系需从外部资料推断并清洗低质量轮次。提及方式分为直呼姓名、角色称谓、隐含指向、误导性提及与无指称 5 类，其中隐含与无指称合计占比超过 70%，角色称谓在中文集中更为常见。

复现层面需区分三件事。代码方面原文给出仓库地址，但本次收到的作者资源链接返回 404 不可用，不可写作已可直接运行。权重方面四评审与生成模型名称已披露，但是否提供下载与版本一致性原文未说明。数据方面中文集为公开剧本语料，英文重建流程与清洗规则在附录有步骤，但外部人物关系表与人工裁决细节难以完全复刻。附录另有提示改写敏感性、次轮说话人预测与评审一致性等补充，复现时应核对提示模板与解析规则。

工程选型上，若任务以准确找准收件人为主，优先提供细粒度关系而非仅层级，尤其当输入含角色称谓或误导性人名时。若任务以生成得体回应为主，关系提示更可能改善角色一致，但需接受词面分几乎不变的事实，不宜用单一参考相似度做门控。轮次判断需先测模型基线倾向：已偏宽松的模型加关系可能更宽松，已偏保守的模型可能更保守，此时应调阈值或改写为多人选择，而非直接叠加信息。涉及英文或噪声关系时，可先试粗层级以换取稳健性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率与码率与前瞻延迟等音频信号规格，主研究为纯文本对话，仅在 Bazinga! 上做 1,602 条文本加音频试点并按时间戳抽取对应音频段，试点中位置设置与关系设置均优于无信息设置，具体信号参数原文未给出。
- **训练与评测数据**：中文 MPDD 含 1,033 段对话与 8,978 条话语，取自电视剧本并标注说话人与收件人与人际关系与情感，英文 Bazinga! 重建子集含 246 段对话与 2,587 条话语，取自知名剧集并从外部资料推断关系后清洗过滤，分段长度为 4 至 15 轮且每段含 3 至 7 名说话人并满足收件人闭合约束，超长序列采用窗长 15 与步长 13 滑动切分，另有 1,602 条文本加音频试点样本与 200 段人工评审上下文对应 2,400 条评分。
- **算力与训练耗时**：微调在 1 张 NVIDIA H100 80 GB 上完成，2 个模型乘 2 个数据集乘 3 种社会信息设置乘 5 折共 60 次运行约 42 GPU 小时，本地开放权重推理采用 4 比特量化与贪心解码，收件人识别与轮次判断采用温度为 0 的确定性解码，最大生成长度按后端分别设置，最大输入长度为 3,072 且无样本超限。
- **核心超参数与配置**：LoRA 秩为 16 ，缩放系数为 32 ，丢弃率为 0.05 ，作用于全部注意力与前馈投影，LLaMA 学习率为 2e-04 而 Qwen 学习率为 1e-04 ，采用余弦衰减与 3% 预热，共训练 2 轮，有效批量为 16 ，最大长度为 3,072 ，随机种子为 42 ，测试采用贪心解码，LLaMA 采用 4 比特 NF4 量化底座加 QLoRA 而 Qwen 采用 bf16 权重加 LoRA ，损失仅计算答案词元，5 折按对话划分且同一对话不跨训练与测试折。
- **推理速度与部署开销**：原文未给出 RTF 与延迟与吞吐与显存开销，仅说明收件人识别与轮次判断采用确定性解码且轮次判断对除当前说话人外每名候选人独立询问是否可能为下轮说话人，回应生成以金色下轮说话人身份按角色生成下条话语，评审取 Qwen3-32B 与 GPT-OSS-120B 与 Llama-3.3-70B-Instruct 三评审模型均值并按前段 60% 与后段 40% 加权为最终加权分。
- **开源产物与协议状态**：论文给出仓库链接用于复现全部实验，本次核验该链接返回 404 而处于不可达状态，权重与数据另行可运行状态原文未单独给出，提示模板与解析规则与数据处理脚本随仓库说明而定，当前不写作可直接运行。
- **附录与补充材料要点**：附录给出上位与同辈与下位三类层级到父母与配偶与同事等细粒度关系映射，Bazinga! 关系表构建与轮次清洗与关系挂接与分段过滤与质量核查及关系分布，收件人识别与轮次判断与回应生成三阶段提示模板与社会信息块插入方式，五种改写提示敏感性与匿名化对照与下轮说话人预测补充，编码器基线与文本加音频试点与微调设置与评审一致性与人工评审及定性示例。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37659v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：收件人识别在中英文两数据集上经4模型直接消融验证，GPT-5 mini在MPDD上精确匹配从0.7319提升至0.7949且多数组配对t检验显著，并完整保留位置退化与无增益负结果行。

- 核心优势：生成评测采用三评审平均与双阶段60/40加权终分，评审间一致性ICC达0.82与0.78，并以2400条人工评分验证Spearman相关为0.56。

- 核心优势：附录以(Q)LoRA在5折对话级交叉验证下60次运行检验社会信息增益持续性，并补充编码器基线、五种提示改写敏感性与1602条文本加音频试点。

- 主要短板：Bazinga!子集规模较小且关系部分依赖外部资料推断，角色指称仅65条使细分估计不稳，Bazinga!/GPT收件人几乎无增益且位置生成多组低于基线。

- 主要短板：对话级分折下同一角色跨折复现可能使模型记住角色特定模式而非通用社会推理，且提及类型标注由被评模型参与投票带来循环解释风险。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
