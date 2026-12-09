---
title: "mPhonBench: Evaluating LLMs On Multilingual Phonology"
date: 2026-12-04
draft: false
description: "mPhonBench 以 58 种语言与 10 项任务检验纯文本与语音增强模型的语音知识，发现中型模型在字形音素转写上可比肩专用模型但低资源语言显著落后且维基背景知识难以补偿而词级语音识别能力更依赖训练流程而非参数规模。"
tags: ["基准测试", "数据集", "基准设计", "字素到音素转换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多语言语音知识评测 mPhonBench 的任务设计与实测结论"
paper_digest_original_title: "mPhonBench: Evaluating LLMs On Multilingual Phonology"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2456"
paper_digest_workbench_source_sha256: "83502bcb49d130d4e75f71d89d56deae4325d942c4a2d12bdb447da65cbeb233"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2456/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2456.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "字素到音素转换"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "mPhonBench 以 58 种语言与 10 项任务检验纯文本与语音增强模型的语音知识，发现中型模型在字形音素转写上可比肩专用模型但低资源语言显著落后且维基背景知识难以补偿而词级语音识别能力更依赖训练流程而非参数规模。"
paper_digest_reader_sections: [{"heading":"纯文本模型为何难以从字形推断发音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"mPhonBench 怎样组织 10 项语音任务","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"合成伪词与多口径评测如何分离记忆效应","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"转写竞争力与资源差异的实测表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"示例数量与背景知识带来何种不同增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"基准的假设边界与实际选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Center for Artificial Intelligence and Data Science, University of Würzburg"],"name":"Lennart Keller"},{"affiliations":["Center for Artificial Intelligence and Data Science, University of Würzburg"],"name":"Goran Glavaš"}]
paper_digest_abstract_sha256: "4d3b5dfc80327338984776ca82def5c676a21481389b6340bd71815f0c062a55"
paper_digest_sidecars: {"citation.bib":{"sha256":"2880fbc5e0055b9281ed457e3effc256d3ef380066d998c3317ec3d06b0c0e3f","url":"/audio-research-portal/client/papers/2026-12-04/conference-d55acee604e91ed3b10edbfc/citation.bib"},"citation.json":{"sha256":"4036c8c6af17b68fe50531d6ff52d7d338bd76793200a391f0622383deb643f2","url":"/audio-research-portal/client/papers/2026-12-04/conference-d55acee604e91ed3b10edbfc/citation.json"},"citation.ris":{"sha256":"0d9aa5361a38acbac81a4ed56b5126d16dd4e8fe1d71893de687639916de3936","url":"/audio-research-portal/client/papers/2026-12-04/conference-d55acee604e91ed3b10edbfc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6629cea1a266662530ea3f40b378f5af0b03d734b22d2c89fe312e05c5cce114","url":"/audio-research-portal/client/papers/2026-12-04/conference-d55acee604e91ed3b10edbfc/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2456"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2456"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2456"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2456/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2456.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a34aa679b7c436a813e7dfb3366565a3071b1fe911c0243ee85cc758764a6025"
paper_digest_api_reader_plan_sha256: "6a5d08d10dfc28203979a40e144e5f21e0a9ee682cf21ec211b4f504e744ddcb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7413f444cd25a8709b495015ce44008dcec19b714df72e7db40f1d4a255c23cd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "de1d3d1e8aea789b2804e259248f85ededc1316bbb2b7a3e55a53423d7de00fb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0dc2382874c2338ab1d0f633bc1d88ff3cd6928874712600ea1199f573df3b53"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "271d24abe5adf6c50161ba91e493030897309adaac9d9441d8e662fdb8bd3e31"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.grapheme-to-phoneme","label":"字素到音素转换"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多语言语音知识评测 mPhonBench 的任务设计与实测结论

> 英文题目：*mPhonBench: Evaluating LLMs On Multilingual Phonology*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2456`
> DOI：`10.18653/v1/2026.emnlp-main.2456`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2456/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2456.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 7.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Lennart Keller：Center for Artificial Intelligence and Data Science, University of Würzburg
- Goran Glavaš：Center for Artificial Intelligence and Data Science, University of Würzburg

## 📌 核心摘要

**问题与瓶颈：** 音系能力指从表层字形推断底层发音，例如将正字法词形映射为国际音标（International Phonetic Alphabet, IPA）转写或反向还原，以及从读音计数音素与音节、辨识语言和切分语流。纯文本大语言模型（Large Language Model, LLM）未接受专用语音监督，仅从文本学习正字法表层，而同一字形序列在不同语言中发音各异，低资源语言样本稀少，子词切分遮蔽音系规律。记忆与泛化的边界不清，语音编码器表征与文本习得的音系知识如何对齐亦不明，既有评测多限于英语，难以判断能力是否跨语言与跨文字系统成立。

**核心思路与方法架构：** 与最接近的英语 PhonologyBench 和面向专用识别器的 PRiSM 相比，本文增量在于以文本为中心统一 9 项文本任务并配对词级语音音素识别（phone recognition, PR），覆盖 58 种语言和 19 种文字系统，共 452,996 个样本，其中英语、葡萄牙语和孟加拉语各含两种方言变体，切分任务另扩至共 69 种语言。以德语词 Schnee 为例，输入为正字法字符串，模型需输出宽式 IPA 转写 /ʃneː/，评测以音素特征错误率（Phonetic Feature Error Rate, PFER，越低越好 ↓）度量发音特征距离。数据链路由 WikiPron 词对经宽式 IPA（Broad IPA, BIPA）归一化与过滤派生真实字素到音素转换（grapheme-to-phoneme conversion, G2P）、音素到字素转换（phoneme-to-grapheme conversion, P2G）、合成伪词转导、音素与音节计数、伪转写辨别、语言辨识和语流切分，以及多说话人语料（Multilingual Spoken Words Corpus, MSWC）音频配对的 PR。所有模型参数冻结，仅以零样本、1 例和 5 例示例、零样本推理链、有无维基百科语音学描述做离线评测，采用贪婪解码与 vLLM 推理，不更新权重，直击记忆依赖与跨模态对齐根因。

**关键实验与核心代价：** 零样本下两强交替领先，例如 G2P 的 PFER 为 gemma-4-31B-it 0.075，低于 gpt-oss-120b 的 0.077，而 P2G、合成转导与计数任务多由 gpt-oss-120b 占优。在 WikiPron 未参与 CharsiuG2P 训练的子集上，G2P 的 PFER 为 gemma-4 系列在支持语言上 0.051，低于专用模型 CharsiuG2P 的 0.053，在不支持语言上 0.095，低于 CharsiuG2P 的 0.264，显示更平缓的跨语言退化。语言资源度以 FineWeb-2 词数为代理，零样本综合 z 分数与其相关系数为 0.52，而 5 例提示相对零样本的增益与其相关系数为 -0.31，表明示例可部分补偿低资源劣势。词级 PR 上，最佳语音增强模型 gemma-4-E4B-it 的 PFER 为 0.198，接近专用基线 Wav2Vec2-XLSR 的 0.194，低于 ZIPA 的 0.233 和 POWSM 的 0.396，但同词 G2P 误差明显更低，且语音示例与推理链多使 PR 恶化，如 gemma-4-E2B-it 从零样本 0.281 升至 5 例 1.394。主要代价为约 2,500 个 H100 GPU 小时的评测开销，Qwen3.5 推理变体出现非平凡退化回答，GPT-OSS-20B 零样本失败率较高，均以惩罚分保留以保可比性。

**适用边界与深读导览：** 上述结论仅在宽式 IPA 显式转写、词级朗读式语音与维基百科文本覆盖范围内成立，未覆盖自发语音、韵律与诗歌惯例等隐式音系知识，合成伪词缺乏高层音节合法性约束，音频与转写配对亦存在口音偏差。正字法对照任务系统性更易，如正字法切分 F1 普遍高于音素切分约 0.2 至 0.4，说明音素输入本身构成主要难度。需复核归一化与过滤细节可查附录 A，伪词构造与切分语音化器对比可查附录 B 与附录 C，逐提示与逐语言数值可查附录 I 至附录 M 的完整表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纯文本模型为何难以从字形推断发音

语音能力指依据字形推断实际发音例如英语 banana 对应 6 个音素与 3 个音节德语 Schnee 对应 /ʃneː/ 。这类知识支撑诗歌生成歌词创作语音识别与语音合成也为跨语言迁移提供中间表示。纯文本大模型从未直接听到声音能否仅从文本学会发音规律可以检验其表征是否真正超越字形表面而不只是记住词形共现。原文从两个角度展开一是文本模型能否从字形归纳语音结构二是文本习得的知识如何与语音编码器的声学表征相互作用后者以词级语音转写对照加以考察。

多语言场景使难度进一步放大。相同字母序列在不同语言中发音不同 19 种文字的正字深度差异很大低资源语言的训练文本本身稀少。常用分词还会把完整词切成子词破坏音素与音节边界。模型必须在缺乏声音监督的条件下从不均衡的文本中归纳音位库存与组合规则这对仅见过字形的模型构成直接考验。在数据层面来源词典先经宽式转写筛选与 BIPA 归一统一字形变体与变音符号顺序每种语言至少保留 200 条且封顶 1,000 条跨语言重形词予以剔除以保证语言特异性与可比性。

已有证据覆盖范围有限。英语评测 PhonologyBench 发现模型具备一定语音技能且随规模提升但结论局限于英语。另一分支 PRiSM 以语音为主要模态评测专用音素识别器而非通用大模型。文本知识如何在 58 种语言间泛化以及文本习得的语音知识如何与语音编码器的声学表征相互作用此前并无系统回答。为分离记忆与泛化基准另设合成词转写对照；为分离任务难度与模态难度另设 3 个正字对照任务同一批词分别以字形与音素形式呈现。

mPhonBench 为此设计大规模对照。基准包含 10 项核心任务与 3 个正字对照覆盖 58 种语言与 19 种文字共 452,996 个样本。 9 项任务为纯文本输入另设词级语音识别 PR 以对比两种模态。研究同时考察记忆与泛化资源丰度示例学习与背景描述的作用以及语音增强模型的训练流程影响。任务涵盖正字到音素转换 G2P 及其逆过程 P2G 、合成词转写、音素计数与音节计数、伪转写辨别、语言辨别、音素切分与语音识别 PR 转写以语音特征错误率（PFER）与字符错误率（CER）度量计数以平均绝对误差（MAE）度量辨别以准确率度量切分以词边界 F1 度量。评测覆盖 5 个模型家族共 20 个开源权重模型对比零样本、 一例、 5 例与推理及加背景推理等提示方式。

### mPhonBench 怎样组织 10 项语音任务

#### 数据来源与归一化

词典数据来自 WikiPron 词形与 IPA（国际音标）转写对。转写先按 Broad IPA 标准归一将 IPA 映射到固定音段库存统一附加符号顺序并解决形近字符混淆。随后只保留宽式转写并去除重复词形要求音节标记数量与按响度顺序和最大起始音原则重音节结果一致。每种语言至少保留 200 条最多取 1,000 条并剔除跨语言重合的借词与专名以保证语言特异性。

维基句子经 eSpeak NG 转写并归一后用于切分任务录音来自 MSWC 多说话人语料并与词典转写配对。切分部分每种语言固定配额正字对照共用流程但输入换为字形。语音配对时每个词至多取 10 个说话人以避免高频词主导但转写仍来自词典而非实际发音标注因此绝对误差包含口音偏差跨模型相对比较更具解释力。

#### 任务总览与示例定义

本次收到的任务总览图像素为底部窄条残片仅保留右侧计数与高层任务部分左侧转写框缺失无法辨认。残片中仍可见计数辨别与切分示例及下方虚线框标出的 3 个正字对照建议先对照可见示例明确输入输出定义再结合正文补足缺失的转写任务定义。

[![原论文 Figure 1：mPhonBench Task Overview](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-1.png)

*论文图 1：残片仅显示右侧计数辨别切分示例与下方正字对照左侧转写缺失（原论文 Figure 1）。*

本次像素仅显示右侧五列左侧转写任务框因截断缺失无法核验顶部标题贴顶边缘与底部虚线框贴底边缘表明图像不完整。可见部分中 banana 在音节计数中得到 3 在音素计数中得到 6 说明两者难度来源不同。伪词辨别给出 5 个候选转写并判定其中一项为人工生成语种识别根据 /ʃneː/ 等 3 个音段判定为德语切分任务把无空格音素串恢复为带空格的词序列。下方 oDetect 、 oLID 与 oSeg 3 个虚线框表明正字对照与语音任务共用流程只是输入换为字形用于估计任务本身难度与模态带来的额外困难。

任务 1 与任务 2 为音素转写。 G2P 把字形映射为 IPA 例如德语 Schnee 得到 /ʃneː/ ， P2G 则把 IPA 映射回字形。两者分别以 PFER（音段发音特征错误率）与 CER（字符错误率）衡量前者基于发音特征编辑距离对发音相近的替代惩罚较小后者为字符错误率。评测均在词级进行合成任务 G2Psyn 与 P2Gsyn 则用重组伪词检验是否依赖记忆。

任务 5 与任务 6 为计数 PhCnt 统计 BIPA 归一化后的音段数 SyCnt 统计音节数并以 MAE（平均绝对误差）衡量。任务 7 为伪转写辨别从五选一中挑出人工项目任务 8 为语种识别给定 3 个 IPA 词条说出语言英文名均以准确率衡量。任务 9 为音素切分把无空格音素串恢复为空格分隔以词边界 F1（词边界调和均值）衡量。任务 10 为词级语音识别 PR 输入为真实录音输出为 IPA 同样以 PFER 衡量以便与 G2P 直接对比。

### 合成伪词与多口径评测如何分离记忆效应

#### 伪词构造与过滤规则

G2Psyn 与 P2Gsyn 先在每种语言上训练轻量字形音素对齐器把对齐对按音节边界切分并标注位置分为词首词中词尾与单音节 4 类仅保留出现至少两次的音节对。随后按语言经验音节数分布抽取长度按位置抽取音节并拼接保证伪词长度与音节构成符合经验分布。任何与该语言 WikiPron 重合的候选均被丢弃并去重音节过少或库存过稀的语言会被跳过覆盖情况在附录按语言列出。

pDetect 与 oDetect 采用 UniPseudo 按三元模式生成。每个候选以真实词中长度为 3 的片段为种子按最后两个符号的经验延续分布逐符号采样长度分层使伪词长度分布贴近真实分布。为避免 n 元表被单一词主导来源不足 5 个的词长会被排除。过滤时剔除出现在全局索引来源词或已生成伪词中的候选跨语言重合检查可捕捉借词式重叠保证伪词局部合乎语音但整体未被证实。

#### 计数切分与语音配对的口径

PhCnt 以 BIPA 库存界定音段复辅音与送气音计为一个单位 SyCnt 以转写中的音节与重音标记计数并要求与响度原则重音节结果一致。 pLID 每次给出 3 个 IPA 词条并排除跨语言同形转写要求说出语言英文名。 pSeg 把维基句子经 eSpeak NG 转写并归一后删除空格要求恢复词边界。 oLID 、 oDetect 与 oSeg 共用流程但输入换为字形其中 oSeg 先小写并去标点再删除空格确保输入串从未在预训练中逐字出现。

语音识别部分的样本分布极不均衡受多说话人语料覆盖限制不同语言的可用配对数量差异可达数百倍。配对时每个词至多取 10 个说话人 19 种语言共计 11,529 条其中德语 1,243 条英式与美式英语各 1,240 条波斯语 3,363 条而阿萨姆语仅 7 条。这种不均衡意味着绝对误差包含口音与覆盖偏差文本与语音误差的配对比较比跨语言均值更能反映模态差距。

### 转写竞争力与资源差异的实测表现

评测覆盖 Gemma-3 、 Gemma-4 、 Qwen3 、 Qwen3.5 与 GPT-OSS 5 个系列共 20 个开源权重模型包含稠密与混合专家结构以考察规模效应。语音部分另评测 Gemma-4 语音版 Qwen2.5-Omni 、 Qwen3-Omni 与 Phi-4 多模态共 5 个语音增强模型。提示包含零样本单示例五示例与逐步推理另设维基语音学背景的推理对照。解码统一采用贪心以避免采样方差并禁用内部思维链以减少无答案循环失败按任务计罚分以保持可比。

#### 专用对照与解码设定

为保证转写与识别结论公平原文固定专用基线的公开检查点与推理配置。下表列出字形音素转换与音素识别基线的模型名与仓库标识实际推理中 CharsiuG2P 采用贪心且未见语言统一标记为未见语音基线分别采用贪心或束搜索以避免实现差异被误读为能力差异。

|  | PR ↓ | G2P ↓ |
| --- | --- | --- |
| Phi-4-multimodal-instruct | 0.632 | 0.199 |
| Qwen2.5-Omni-7B | 0.474 | 0.333 |
| Qwen3-Omni-30B-A3B-Instruct | 0.394 | 0.161 |
| gemma-4-E2B-it | 0.281 | 0.076 |
| gemma-4-E4B-it | 0.198 | 0.139 |
| POWSM | 0.396 | – |
| Wav2Vec2-XLSR | 0.194 | – |
| ZIPA | 0.233 | – |

表中语音最优为 Wav2Vec2-XLSR 的 0.194 ， Gemma-4-E4B-it 以 0.198 紧随其后并优于 ZIPA 的 0.233 与 POWSM 的 0.396 其余语音大模型误差高出 2 倍以上。同一模型内 PR 误差均显著高于配对 G2P 例如 Phi-4-multimodal-instruct 的 0.632 对 0.199 ， Gemma-4-E2B-it 的 0.281 对 0.076 表明语音编码器输出的语音特征与大模型的文本语音知识对齐仍不充分。

进一步在 CharsiuG2P 未见过的 WikiPron 子集上对比并在相同词条上配对 G2P 与 PR 使文本与语音误差可以直接比较。下表区分 CharsiuG2P 支持的 25 种语言与未支持的 33 种语言展示各系列在零样本单示例与五示例下的 PFER 用于判断通用模型是否真正超越专用转写器。

|  | ZS | Supported FS1 | FS5 | Unsupported ZS | Unsupported FS1 | Unsupported FS5 |
| --- | --- | --- | --- | --- | --- | --- |
| gemma-3 | 0.059 | 0.063 | 0.053 | 0.106 | 0.108 | 0.082 |
| gemma-4 | 0.051 | 0.049 | 0.043 | 0.095 | 0.088 | 0.074 |
| Qwen3 | 0.095 | 0.097 | 0.084 | 0.139 | 0.129 | 0.107 |
| Qwen3.5 | 0.062 | 0.067 | 0.059 | 0.106 | 0.103 | 0.085 |
| GPT-OSS | 0.054 | 0.055 | 0.071 | 0.097 | 0.094 | 0.106 |
| CharsiuG2P | 0.053 | – | – | 0.264 | – | – |

支持语言列中 Gemma-4 在零样本下为 0.051 略低于 CharsiuG2P 的 0.053 并在五示例下进一步降至 0.043 。未支持语言列中所有模型误差明显更高例如 CharsiuG2P 为 0.264 而 Gemma-4 为 0.095 并在五示例下降至 0.074 退化更为平缓。这表明通用模型在专用工具覆盖语言上已具竞争力在未覆盖语言上优势更为明显但绝对误差仍高于高资源语言。

#### 真实词与合成词差距

若性能主要来自记忆合成伪词误差应显著高于真实词且差距随规模扩大而拉大。下图以真实词误差为横轴合成词误差为纵轴展示零样本转写每个圆点代表一个模型颜色区分系列而大小区分参数量黑色实线为拟合趋势而灰色虚线为对角线建议先确认坐标方向与图例再判断差距是否随规模变化。

[![原论文 Figure 3：ZS transduction performance on real vs. synthetic data averaged across languages.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-3.png)

*论文图 3：真实词与合成词转写误差散点对比颜色区分系列大小区分参数量（原论文 Figure 3）。*

上方面板为 G2P 下方面板为 P2G 所有圆点均位于对角线上方说明合成词更难但黑色拟合线斜率稳定且差距在不同规模间大致恒定。这表明性能不单纯依赖记忆而是反映对字形音素映射的泛化。原文完整 Table 1（本精简表未列出）进一步报告各模型在 9 项文本任务上的零样本得分用于判断新系列与规模效应的整体趋势。

#### 资源丰度影响

语言资源丰度以 FineWeb-2 词数为代理左图展示零样本综合得分随词数的变化右图展示五示例相对零样本增益随词数的变化误差条为跨模型标准差。下图横轴均为对数词数左纵轴为标准化综合分右纵轴为增益建议先确认对数轴方向与回归线走势再判断低资源语言是否系统性偏低以及示例能否补偿。

[![原论文 Figure 4：Influence of the language resourceness: (a) ZS aggregated benchmark performance per language,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-4.png)

*论文图 4：语言资源丰度与零样本得分及示例增益关系的对数趋势与离散程度（原论文 Figure 4）。*

左图蓝色回归线向上倾斜据正文报告相关系数为 0.52 英语位于横轴最右且处于高位但并非纵轴最高点哥特语等极低资源语言偏左且偏低说明零样本存在资源惩罚。右图橙色回归线略向下据正文报告相关系数为 -0.31 低资源语言的五示例增益更大表明示例可在一定程度上补偿表征不足但不能完全消除差距。综合得分为跨任务标准化后的均值已剔除切分与识别以避免覆盖差异主导结论。

### 示例数量与背景知识带来何种不同增益

文本与语音两侧对提示的反应明显不同。文本转写多受益于示例揭示的输入输出对齐语种识别与伪词辨别在逐步推理下更好因为模型可在推理中比较候选假设。下文先展示语音与文本的逐提示变体再看背景知识与说话人稳健性的对照以分离示例增益推理增益与训练流程的影响。

#### 逐提示变体的语音与文本对比

语音 PR 的逐提示结果与文本侧趋势相反多数模型在单示例五示例与推理下误差上升。下表展示 5 个语音增强模型与 3 个专用识别基线在零样本单示例五示例逐步推理与加背景推理下的 PFER 短横表示基线无对应提示条件便于判断增益是否来自示例本身。

|  | ZS ↓ | FS1 ↓ | FS5 ↓ | ZS+R ↓ | ZS+R+C ↓ |
| --- | --- | --- | --- | --- | --- |
| Phi-4-multimodal-instruct | 0.632 | 1.251 | 1.371 | 1.476 | 1.657 |
| Qwen2.5-Omni-7B | 0.474 | 0.570 | 0.413 | 1.133 | 1.328 |
| Qwen3-Omni-30B-A3B-Instruct | 0.394 | 0.502 | 0.388 | 1.000 | 1.000 |
| gemma-4-E2B-it | 0.281 | 0.247 | 1.394 | 0.371 | 0.464 |
| gemma-4-E4B-it | 0.198 | 0.210 | 0.170 | 0.196 | 0.268 |
| ZIPA | 0.233 | – | – | – | – |
| POWSM | 0.396 | – | – | – | – |
| Wav2Vec2-XLSR | 0.194 | – | – | – | – |

Phi-4-multimodal-instruct 从零样本的 0.632 升至单示例的 1.251 与五示例的 1.371 ， Qwen2.5-Omni-7B 从 0.474 变为 0.570 与 0.413 均未带来稳定增益。 Gemma-4-E2B-it 从 0.281 降至 0.247 后在五示例下跃升至 1.394 ，而 Gemma-4-E4B-it 从 0.198 变为 0.210 后在五示例下降至 0.170 ，改善最明显； Qwen2.5-Omni-7B （ 0.474 → 0.413 ）与 Qwen3-Omni-30B-A3B-Instruct （ 0.394 → 0.388 ）同样在 FS5 略优于 ZS 。加背景推理多进一步恶化例如 Phi-4 达 1.657 表明当前语音模型尚不能有效利用语音示例与推理链。

文本 P2G 的逐提示结果则多为单调改善与语音侧形成对照。下表展示全部 20 个文本模型在零样本单示例五示例逐步推理与加背景推理下的 CER 数值越低越好便于观察示例数量与推理对转写任务的不同作用。

|  | ZS ↓ | FS1 ↓ | FS5 ↓ | ZS+R ↓ | ZS+R+C ↓ |
| --- | --- | --- | --- | --- | --- |
| gemma-3-4b-it | 0.535 | 0.487 | 0.433 | 0.557 | 0.592 |
| gemma-3-12b-it | 0.441 | 0.362 | 0.318 | 0.416 | 0.401 |
| gemma-3-27b-it | 0.372 | 0.295 | 0.249 | 0.331 | 0.326 |
| gemma-4-E2B-it | 0.435 | 0.396 | 0.357 | 0.556 | 0.656 |
| gemma-4-E4B-it | 0.368 | 0.333 | 0.289 | 0.393 | 0.449 |
| gemma-4-26B-A4B-it | 0.319 | 0.286 | 0.257 | 0.270 | 0.261 |
| gemma-4-31B-it | 0.267 | 0.226 | 0.197 | 0.215 | 0.189 |
| Qwen3-4B | 0.557 | 0.472 | 0.430 | 0.512 | 0.474 |
| Qwen3-8B | 0.475 | 0.408 | 0.371 | 0.501 | 0.426 |
| Qwen3-14B | 0.457 | 0.375 | 0.331 | 0.469 | 0.464 |
| Qwen3-30B-A3B | 0.440 | 0.384 | 0.342 | 0.394 | 0.386 |
| Qwen3-32B | 0.420 | 0.356 | 0.316 | 0.424 | 0.397 |
| Qwen3.5-0.8B | 0.926 | 0.603 | 0.563 | 0.671 | 0.765 |
| Qwen3.5-2B | 0.606 | 0.530 | 0.473 | 0.632 | 0.697 |
| Qwen3.5-4B | 0.438 | 0.383 | 0.353 | 1.000 | 1.002 |
| Qwen3.5-9B | 0.385 | 0.330 | 0.296 | 0.982 | 1.004 |
| Qwen3.5-27B | 0.290 | 0.253 | 0.227 | 0.962 | 1.015 |
| Qwen3.5-35B-A3B | 0.312 | 0.279 | 0.252 | 0.966 | 1.010 |
| gpt-oss-20b | 0.475 | 0.453 | 0.478 | 0.499 | 0.509 |
| gpt-oss-120b | 0.231 | 0.228 | 0.210 | 0.253 | 0.220 |

Gemma-3-4b-it 从零样本的 0.535 降至单示例的 0.487 与五示例的 0.433 ， Qwen3.5-27B 从 0.290 降至 0.253 与 0.227 ， GPT-OSS-120B 从 0.231 降至 0.228 与 0.210 均随示例增加而改善。反例是 Qwen3.5-4B 在逐步推理下达 1.000 ， Qwen3.5-9B 达 0.982 表明推理在该系列触发退化回答。原文完整 Table 2（本精简表未列出）报告加背景推理与不加背景的差值均值接近零且标准差较大说明陈述性语音知识难以转化为操作。

#### 说话人稳健性与背景知识

语音模型的误差不仅看均值还要看同一词在不同说话人之间的波动。下图展示零样本下同词跨说话人 PFER 分布宽度条形为跨词中位数而误差条为四分位距绿色为语音大模型而紫色为专用基线横轴越小表示对说话人越稳健建议先对照颜色与横轴含义再比较两类模型的离散程度。

[![原论文 Figure 5：Within-word PR PFER spread across speakers under ZS prompting.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/87b340b21e0b/figure-5.png)

*论文图 5：同词跨说话人误差分布宽度的中位数与四分位距对比两类模型稳健性（原论文 Figure 5）。*

图中 3 个紫色基线条形均较短且误差条较窄 5 个绿色语音大模型中仅两个 Gemma 模型接近基线水平其余 3 个条形显著更长且上四分位延伸更远。这表明专用识别器对说话人变化更稳健语音大模型对发音人特征更敏感平均误差差距不能完全用个别难例解释也与训练流程而非单纯规模相关的判断一致。

### 基准的假设边界与实际选型建议

#### 显式转写的覆盖与合成近似

基准以 IPA 为中心 7 项任务要求生成或解析 IPA 字符串另两项计数也可先转写再计数。这能保证 58 种语言的覆盖与每语言充足样本但不能直接探测隐式语音知识例如押韵涉及语言特有的诗歌惯例而无法仅从 IPA 推导且在正字透明的语言中字形与押韵高度重合。若需评估隐式表征仍需语言专家的手工材料当前设计更适合检验显式转写与规则泛化。归一采用 BIPA 标准将 IPA 映射为固定音段库存并统一变音符号顺序与同形字音素计数以库存切分边界为准音节计数以音节与重音标记为准并以响度顺序与最大首音原则校验不一致条目予以剔除。

合成对照与语音配对均有近似。合成音节重组未强制高阶语音限制可能包含不合语音的组合会放大真实与合成差距检测任务则有意保留这种宽松以考验局部合法性判断。语音部分把 MSWC 录音与词典转写配对实际发音可能偏离词典形式但所有模型面对同一宽式参考相对排序比绝对误差更可靠。切分句子来自维基虽经小写去标点并删除空格仍存在文本泄露可能正字切分仅作上限参考。合成词经字形到音素对齐模型训练按首中尾与单音节位置加标签重组长度与音节构成服从语言经验分布命中已有词典者剔除；伪词辨别采用 UniPseudo 三元模式按长度分层采样跨语言全局查重以去除借词式重合。语音配对限每词至多 10 名说话人以免高频词主导切分经小写去标点删空格确保输入串未逐字出现在预训练中。

#### 推理稳定与工程选型参考

推理稳定性构成额外边界。 Qwen3.5 系列在推理与加背景推理下出现较多退化回答 GPT-OSS-20B 在零样本下失败率显著偏高原文按任务计罚分而非剔除样本以保持可比。切分器对比显示 eSpeak 标准化与 Epitran 差异较小正文采用前者。数据来自众包词典虽经归一与过滤仍无法保证各语言质量完全一致低资源语言结论需结合误差条理解。推理采用 vLLM 连续批处理与贪心解码以避免采样波动关闭模型内部推理并在用户可见回答中要求分步推理与固定尾行格式退化回答按任务计罚分。全部实验约耗 2,500 个 GPU 小时运行于 H100 硬件。切分对比 4 种组合正文采用 eSpeak 标准化版本其余版本随基准一并发布。

工程选型上中型模型已是可用的多语言转写器在 CharsiuG2P 未覆盖的语言上退化更平缓适合无专用工具的场景。语音识别则建议优先专用模型最优语音大模型虽接近最优基线但对说话人更敏感其余模型差距较大。音素切分表现可作为语音接口选型的参考反映模型是否内化音位组合与词库知识。复现需注意原文称发布评测代码但本次未确认可用状态权重与数据许可见附录清单运行前应核对版本与许可限制。具体而言 27B 至 31B 量级模型在专用模型自有训练子集上已可比肩甚至超越 CharsiuG2P 加示例后优势扩大；在 33 种未覆盖语言上专用模型误差显著上升而通用模型退化平缓。语音侧最优模型在词级识别上追平专用对照其余语音模型误差高出 1 倍以上且跨说话人离散更大。切分高分意味着模型已内化音位组合与词库边界可作为音素接口系统选型的依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧步长仅说明 PR 使用 MSWC 录音与词典转写配对单条为词级短音频无法还原一秒张量形状与前瞻延迟
- **训练与评测数据**：WikiPron 词形与 IPA 对覆盖 58 种语言与 19 种文字词级 389,727 条切分 51,740 条语音 11,529 条语音覆盖 19 种语言切分均衡配额每语言 995 条
- **算力与训练耗时**：NVIDIA H100 上运行估计总耗约 2,500 个 GPU 小时含预研与开发使用 vLLM 连续批处理以提高吞吐
- **核心超参数与配置**：贪心解码零样本单示例五示例与逐步推理四种提示禁用内部思维链并要求末行固定格式失败按任务计罚分
- **推理速度与部署开销**：原文未披露延迟吞吐显存与 RTF 仅说明贪心解码与批量推理无 TTFA 实测无法评估部署开销
- **开源产物与协议状态**：原文称在 GitHub 发布评测代码本次未收到可验证的可用资源状态无法确认代码与数据当前是否可直接运行
- **附录与补充材料要点**：附录给出伪词示例切分器四变体对比正字对照增益逐语言 PR 误差失败率与许可清单并讨论合成词合理性与转写偏差边界

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 7.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2456`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2456/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2456.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2456`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：覆盖58种语言19种文字系统共452,996样本的十任务统一评测框架，超越既有英语局限。

- 核心优势：以BIPA归一化过滤与对齐重组伪词及正字法对照分离记忆与泛化，管线完整可核对。

- 核心优势：在未参与训练子集上对比CharsiuG2P等专用基线并配对同词G2P与PR揭示跨模态差距。

- 主要短板：维基百科音系文章为实时抓取未冻结版本，影响ZS+R+C可比性与复现稳定性。

- 主要短板：资源度仅以FineWeb-2词数代理未控制音系复杂度，且惩罚分保留退化回答可能压缩真实差距。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
