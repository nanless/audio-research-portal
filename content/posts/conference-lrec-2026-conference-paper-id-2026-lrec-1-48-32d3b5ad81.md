---
title: "Central Kurdish Text-to-Speech and Its Application in Speech-to-Text Translation"
date: 2026-11-28
draft: false
description: "论文用三套单说话人微调的中库尔德语语音合成解决低资源下无专用录音时的高质量合成与翻译数据增强问题，有声书模型主观平均意见分达到 4.01 至 4.08 而 340k 条合成数据将翻译 BLEU 从 2.31 提升到 27.23，代价是韵律多样性不足与提示带来的说话人多样性有限。"
tags: ["数据集构建", "流匹配", "主观评测", "语音合成", "语音翻译"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "有声书数据能否训练出接近录音棚质量的中库尔德语语音合成并支撑语音翻译"
paper_digest_original_title: "Central Kurdish Text-to-Speech and Its Application in Speech-to-Text Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.48"
paper_digest_workbench_source_sha256: "7264ff04769d82abbd263aaa029977d9c4f8247a91e3c6838150d7e4447bee3f"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.48/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.48.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音合成"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文用三套单说话人微调的中库尔德语语音合成解决低资源下无专用录音时的高质量合成与翻译数据增强问题，有声书模型主观平均意见分达到 4.01 至 4.08 而 340k 条合成数据将翻译 BLEU 从 2.31 提升到 27.23，代价是韵律多样性不足与提示带来的说话人多样性有限。"
paper_digest_reader_sections: [{"heading":"中库尔德语为何缺少可用语音合成与翻译语音数据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三套单说话人微调与合成增强翻译的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"有声书转写管线与库尔德语适配如何保证可用性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"微调冻结边界与三维度自动评估如何决定停止","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"有声书语音为何能接近棚录质量而客观指标仍有盲区","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成策略与说话人多样性如何影响翻译增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["LIUM, Le Mans University"],"name":"Mohammad Mohammadamini"},{"affiliations":["LIUM, Le Mans University"],"name":"Meysam Shamsi"},{"affiliations":["LIUM, Le Mans University"],"name":"Marie Tahon"}]
paper_digest_abstract_sha256: "266b98b5983e578b69e937038590cbce889b574024b5073bfae930e1ecb14a2d"
paper_digest_sidecars: {"citation.bib":{"sha256":"28e53f17a297f372c400113ac1f9d13f16010017a5e25d736afa20c088be6d1a","url":"/audio-research-portal/client/papers/2026-11-28/conference-32d3b5ad812560d519a64ee9/citation.bib"},"citation.json":{"sha256":"adebba2e6950ae4a875f5eabfe20a3bbb110f6d6c96ee8adc9368675c82166c1","url":"/audio-research-portal/client/papers/2026-11-28/conference-32d3b5ad812560d519a64ee9/citation.json"},"citation.ris":{"sha256":"38ff9a1b874306d6bcd2f24babd938d42b61894a8d807cc11af1614122f071b1","url":"/audio-research-portal/client/papers/2026-11-28/conference-32d3b5ad812560d519a64ee9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5cac36f2bf3306253eed6831aca38261b021f1d624763708a50f268674bc6a7d","url":"/audio-research-portal/client/papers/2026-11-28/conference-32d3b5ad812560d519a64ee9/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.48"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.48"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.48"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.48/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.48.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "14c13d64a4a3cd2156475f123f85601e8fd2616230c8ac251c0a23c7a7cec183"
paper_digest_api_reader_plan_sha256: "2842179bdffcf675400b67437c3371192a16066f5dcc0fecd5821898e9a32d57"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "384cb306fe7729a5844c37bea6df75e8f3fa440f525e70dc1c2a2bc4039e7eda"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "13f270e41aaeb38739d5521c3fd72904d614a26b0c4ab5385b79168715d039f4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d2577cea870c35688eb5b038034710d5c4b3d5fae4b5ca425d059a31778d2318"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e3d41486d7d62a2c078da0d1a26405597058afe180f317e9e0c1ddb5aeb65a09"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 有声书数据能否训练出接近录音棚质量的中库尔德语语音合成并支撑语音翻译

> 英文题目：*Central Kurdish Text-to-Speech and Its Application in Speech-to-Text Translation*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.48`
> DOI：`10.18653/v1/2026.lrec-1.48`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.48/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.48.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 5.7/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Mohammad Mohammadamini：LIUM, Le Mans University
- Meysam Shamsi：LIUM, Le Mans University
- Marie Tahon：LIUM, Le Mans University

## 📌 核心摘要

**问题与瓶颈：** 中央库尔德语约由 800 万人使用，以改进阿拉伯文字书写，属于低资源语言，现有公开中央库尔德语语音合成（TTS, Text-to-Speech）数据与模型稀缺，前人 21 小时女性 Tacotron 2 数据与模型未公开，13 小时 35 分钟男性录音室 Gigant 数据此前未被系统评估建模，Meta MMS 虽支持该变体但缺详细评估与可公开合成数据及声音克隆流程。传统录音室朗读采集成本高且韵律单一，而可得网络数据多来自广播或非专业录音，存在信噪与转写不一致，单说话人数据更难以训练多说话人模型，语音到文本翻译（S2TT, Speech-to-Text Translation）又缺乏源语音与目标译文并行数据，制约低资源语音技术扩展。

**核心思路与方法架构：** 与直接训练多说话人模型或沿用英语开箱模型不同，本文保留多语 F5-TTS 基座的流匹配与扩散 Transformer 及 Vocos 声码器链路，仅对英语检查点做单说话人微调，并以统一归一化与字素到音素转换补齐缺失库尔德字符，三个数据集各训一个模型以复用有声书资源并支撑合成多样性。沿一条样本看，30 分钟有声书先经能量语音活动检测切为 1 秒至 15 秒片段，再由针对中央库尔德语微调的 Seamless 模型自动转写并经人工校对，文本经 Asosoft 归一化与 G2P 转换为基座词表兼容序列，与目标说话人提示音频及其转写共同输入 F5-TTS 生成梅尔频谱，再经 Vocos 合成 24 kHz 单声道波形，论文未说明分层冻结细节，整体为提示条件的整句合成，以提示实现声音克隆与韵律变化以直击数据稀缺与说话人单一根因。

**关键实验与核心代价：** 主观平均意见分（MOS, Mean Opinion Score, 越高越好 ↑）在 88 名参与者 3,101 条回答下，有声书女声合成 4.08 分高于录音室男声合成 4.06 分，而对应真实语音分别为 4.42 分与 4.40 分，预测平均意见分（MOSp, MOS predictor, 越高越好 ↑）均在 4.32 至 4.44 区间并与主观趋势基本一致，伪 bona-fide 概率（DF, deepfake bona-fide probability, 越高越好 ↑）与主观 MOS 的 Spearman 相关为 0.42。域内句上感知语音质量评估（PESQ, Perceptual Evaluation of Speech Quality, 越高越好 ↑）录音室系统为 4.00 高于有声书男声 2.41 与有声书女声 3.04，字符错误率（CER, Character Error Rate, 越低越好 ↓）三系统多为 0.01 至 0.08，但 studio-M 自然测试行为 0.09，原文称全类别低于 8%，存在字面算术出入，原文未解释。语音翻译上以 Fleurs 测试集同文训练测得上限，真实语音微调 Whisper v3 large 得双语评估（BLEU, Bilingual Evaluation Understudy, 越高越好 ↑）92.42 分，三模型随机提示合成得 79.95 分高于单录音室模型随机提示 76.87 分与单有声书男声 73.92 分，固定提示 76.89 分与随机提示 76.87 分基本持平，340k 条约 514 小时大规模合成使 Asosoft 从零样本 2.31 分升至 27.23 分、Fleurs 从 1.51 分升至 18.50 分。主要代价是有声书男声 PESQ 在训练后期轻微回落形成质量权衡，韵律多变与表达类别主观分最低且说话人嵌入显示训练音色残留。

**适用边界与深读导览：** 结论成立于朗读体中央库尔德语及近音位正字法条件，依赖高质量人工校对转写与提示克隆，未覆盖自发对话、强噪声广播、强情感韵律与多说话人并发场景，也未实测实时推理与部署成本，ND 许可亦限制衍生改作。韵律多变场景合成仍最具挑战，客观指标与主观感受存在背离，提示克隆的说话人多样性有限。欲深究归一化与 G2P 链路可查第 3 节模型与数据流程，多维度客观曲线与七类细分可查第 4 节图 1 与表 2、表 3，大规模合成配比与上限对照可查第 5 节表 4、表 5 与图 2、图 3。

## 🔗 开源与复现资源

- 论文所列链接：<https://pypi.org/project/asosoft/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 中库尔德语为何缺少可用语音合成与翻译语音数据

中库尔德语使用改进阿拉伯文字书写，约有 8,000,000 人使用，所属库尔德语连续体覆盖 4 国约 35,000,000 人。该语言在语音技术中属于低资源语言，缺少公开的高质量合成数据集与模型，也缺少源语言语音到目标语言文本的平行语音翻译数据。论文要回答的是能否只用网络可得的有声书做出接近录音棚的合成，并用合成语音补足翻译训练所需的大量平行语音。

已有主流路线各有明确瓶颈。专用录音是在受控声学环境请专业人员朗读，质量高但成本高且缺少自发性与韵律变化。低资源常见替代是广播电视或网络野外录音，说话人少且质量不均，有时只有唯一说话人，难以训练多说话人模型。库尔德语已有尝试包括 21 小时单女声 Tacotron 2 但数据与模型均未公开，13 小时棚录男声 Giganet 首次被系统评估，Meta 多语言模型虽支持该语种但缺少详细评估与公开数据，也不支持声音克隆带来的说话人多样性。

论文把输入输出定义得很具体。输入是中库尔德语文本，输出是 24 kHz 单声道波形，要求自然度信号质量与可懂度三方面同时达标。翻译任务输入是中库尔德语语音，输出是英语文本，需要大量源语音加目标译文对，而现实中只有文本双语对可用。因此作者把合成器当作数据增强器，用文本双语对先合成源语音再训练端到端翻译。客观评估难在母语听众难招募，主观平均意见分 MOS (平均意见分) 仍是标准但成本高，自动指标能否代替需要验证。

### 三套单说话人微调与合成增强翻译的总体流程

理解全文可以先看翻译数据合成流程。该流程左端是文本双文本库，包含源语言文本与目标语言文本，箭头指向右侧 3 个并行合成模块。顶部还有一个参考池波形，标注用于增加说话人与韵律多样性。每个合成模块各输出一路源语言语音波形，后续与英语译文配对用于训练翻译模型。该图把文本到语音再到翻译训练的闭环一次看清。

[![原论文 Figure 2：Speech synthesis pipeline for S2TT](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-2.png)

*论文图 2：面向语音翻译的合成数据流程：双文本库经三套合成模型与参考池生成源语言语音（原论文 Figure 2）。*

像素显示左侧为浅黄色圆柱，内写 Bitext 与 T(source)，T(target)，下方标注 Low resource language 与 Text。中间三只圆角矩形自上而下为 TTS1，TTS2，TTS3，各自左侧连入文本箭头与顶部参考池分支，右侧各连出一串橙色波形，最下方标注 S(source)。顶部波形上方写 Ref pool 与 To add speaker/prosody diversity。该布局说明每次合成同时选择一套模型与一条参考，共同决定输出音色与韵律走向。

方法核心是选择多语言 F5-TTS 而非 VITS 或 XTTS。F5-TTS 是全非自回归基于流匹配与扩散变换器的系统，输入除待合成文本外还需提示音频与其转写，输出梅尔频谱再交 Vocos 声码器成波。该设计训练稳定且资源需求较低，无需字形到音素词典，适合缺少发音词典的语言。由于英文检查点词表缺少库尔德字符，作者先做 Asosoft 归一化含统一码标点数字与数字转词，再做字形到音素转换。因说话人总数不足以训练多说话人模型，作者对 3 套数据各自独立微调英文基座得到 3 套单说话人模型。

翻译增强走的是合成 340k 条约 514 小时的大规模路线。双文本一路由 Kuvost 即英语 Common Voice 的库尔德译文占 200k 条，另一路由平行图书译者与百科等平行资源占 140k 条。合成时随机选一套合成模型并从 5,000 条中库尔德语 Common Voice 参考中随机选一条提示，生成中库尔德语音后与英语译文组成训练对，微调 Whisper v3 large。评测用 Fleurs 中库尔德语到英语与 100 句多领域 Asosoft 翻译扩展集，零样本作对照，真实 Fleurs 微调作上限。

### 有声书转写管线与库尔德语适配如何保证可用性

3 套训练数据的构成直接决定结论是否公平。下表列出时长条数与领域，传记类有声书男女声各约 11 小时，棚录男声约 13 小时多领域。理解该表才能判断有声书与棚录的对比是否在相近数据量下进行，也能看清单说话人设定带来的局限。

| Dataset | Duration | #Utts | Domain |
| --- | --- | --- | --- |
| audiobook-M | 10h51mins | 6044 | biography |
| audiobook-F | 10h54mins | 5572 | biography |
| studio-M | 13h35mins | 6055 | multi |

表中 audiobook-M 为 10 小时 51 分钟 6,044 条传记领域，audiobook-F 为 10 小时 54 分钟 5,572 条传记领域，studio-M 为 13 小时 35 分钟 6,055 条多领域。两套有声书来自不同书目领域，原始 44 kHz 重采样到 24 kHz 单声道波形，每段播客约 30 分钟。棚录数据由男性专业配音员朗读多领域句子，与有声书形成网络数据对专用数据的对照。

数据制备分三步。第一步用基于能量的语音活动检测把长播客切分，只保留 1 秒至 15 秒片段，丢弃过长过短与明显问题片段。第二步用针对中库尔德语微调的 Seamless 自动转写，该识别器在干净朗读 Asosoft 上词错误率 WER (词错误率) 为 8%，说明转写质量较高只需少量修订。第三步人工修订转写并剔除噪声与失真样本，最终得到上表规模。每套数据留 500 条作测试集，其余用于训练。

以 1 秒样本贯穿张量流有助于建立直觉。1 秒 24 kHz 单声道对应 24,000 个采样点，文本先经归一化与字形到音素转换变成音素序列，与提示音频及其转写一同送入 F5-TTS，模型输出梅尔频谱再经 Vocos 还原为 24,000 点波形。原文未披露帧长步长梅尔维度与各分支张量形状，此处不编造具体维度。提示机制是多样性关键，同一文本换不同参考应得到不同音色，但后文嵌入可视化显示训练说话人残留仍较强，说明提示控制并不彻底。

### 微调冻结边界与三维度自动评估如何决定停止

训练策略是微调而非从零训练。作者加载英文 F5-TTS-base 检查点，对 3 套数据各自独立微调，未冻结特定层的说明原文未披露，优化器学习率批大小与总步数原文未披露。已知的是每套用 1 张 RTX8000 48 GB 训练约 2 天，曲线横轴显示训练步数达到约 280,000 步。作者强调尚无标准指标精确决定何时停止，常凭经验步数，因此设计训练中自动评估协议，训练结束后再做感知验证。

自动评估分自然度信号质量与可懂度三方面。自然度用 Squim 包预测平均意见分 MOSp (预测平均意见分)，在英语合成数据 BVCC 上训练，范围 1 至 5 分，无需参考音频。另一路用 AASIST 深伪分类器输出伪装成真实概率 DF (伪 bona-fide 概率)，范围 0 至 1，越难判为伪造则越自然。信号质量用 PESQ (语音质量感知评估) 范围 -0.5 至 4.5 分，加权信噪比 WSNR (加权信噪比) 与混响调制能量比 SRMR (语音混响调制能量比)，三者均为非侵入式无需干净参考。可懂度用针对中库尔德语微调的 SeamlessM4T V2 Large 作识别，以字符错误率 CER (字符错误率) 衡量，配套 tts4all_eval 程序包统一计算。

主观评估覆盖 7 类场景以检验语言特性。每类含代码切换韵律可变习语与表达语义不可预测新闻域内测试与自然测试，每类每系统 20 句合成加 20 句真实，共 140 句。问题为该声音多接近真实人声，1 至 5 分打分。每位听众评 40 句，共 88 人提交 3,101 个回答。类别设计针对英语借词按库尔德正字书写恐惧悲伤喜悦失望等情感表达，以及句法正确但语义荒谬的句子，域内与自然测试则直接来自数据集划分。

推理执行路径原文披露有限。合成是全非自回归一次生成频谱而非逐帧自回归，无需逐 token 采样步数，前瞻窗口缓存实时率 RTF (实时系数) 与显存原文未披露。翻译侧用合成 340k 条微调 Whisper，零样本与真实语音微调分别作为下限与上限，合成数据训练的泛化差距被归因于声学而非语言内容，后文用相同语言内容的 Fleurs 合成对照来分离声学因素。

### 有声书语音为何能接近棚录质量而客观指标仍有盲区

训练曲线的分化是选择停止时机的主要依据。上方面板为伪造检测分随步数演化，中间为语音质量感知评估分，下面为字符错误率。3 条曲线蓝色为女性有声书，橙色为男性有声书，绿色为棚录男声。横轴均为训练步数 0 至 250,000 以上，纵轴分别为 0.88 至 1.00，2.00 至 4.25，0.0 至 0.6。该图说明可懂度与信号质量并非同步最优。

[![原论文 Figure 1：Learning curves for different aspects of synthetic speech quality.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-1.png)

*论文图 1：三套模型随训练步数的自然度伪造检测分语音质量感知评估分与字符错误率变化曲线（原论文 Figure 1）。*

像素核对显示下方字符错误率 3 路均从约 0.55 快速下降，在前 100,000 次迭代内改善明显，之后趋稳，女性有声书稳定在约 0.01 最低。上方伪造检测分女性有声书始终约 0.99 最高，男性有声书约 0.95 附近波动，棚录男声从约 0.88 爬升到约 0.92。中间语音质量感知评估分棚录一路稳定在 4.00 附近，女性有声书从约 2.25 爬升到约 3.00，男性有声书在约 75,000 步达到约 3.10 峰值后回落到约 2.55。原文指出男性有声书后期下降源于不同质量维度的权衡，最终检查点并非该路最优。

#### 平均意见分与预测分的对应关系

主观平均意见分总体差距很小。下表列出真实语音与合成语音的平均分与标准差，女性有声书合成 4.08 分最高，棚录 4.06 分次之，男性有声书 4.01 分最低，真实语音 4.42 分 4.34 分与 4.40 分。该表说明在该听测规模下有声书女声略优于多领域棚录，但差距仅在 0.02 分量级，需结合置信区间谨慎看待。

| speaker | natural | tts_mos | std_mos |
| --- | --- | --- | --- |
| audiobook-F | 4.42 | 4.08 | 0.98 |
| audiobook-M | 4.34 | 4.01 | 1.06 |
| studio-M | 4.40 | 4.06 | 1.04 |

表中 audiobook-F 真实 4.42 分合成 4.08 分标准差 0.98，audiobook-M 真实 4.34 分合成 4.01 分标准差 1.06，studio-M 真实 4.40 分合成 4.06 分标准差 1.04。听测共 3,101 个回答来自 88 人，评分者事先不知混有真实语音。训练数据质量更高者合成得分更高，女性有声书原始质量略好也带动合成略好。该结果成立前提是传记领域单说话人数据与 500 条测试划分，若换领域或多说话人结论可能变化。

#### 细分类别揭示的未胜出项与指标盲区

下表为原文完整 Table 3 的要点摘录而非完整转录，完整 21 行按三系统乘 7 场景展开，本精简表未列出全部置信区间行。摘录聚焦预测分范围可懂度上限声学保真峰值代码切换优势与客观主观相关系数，避免逐行复述全部数字。阅读时应注意预测分普遍偏高而主观分在韵律与习语场景明显走低。

| 维度 | 原文报告摘录 | 教学含义 |
| --- | --- | --- |
| 预测自然度 MOSp | ≃4.3–4.4 | 三系统各场景均高估且彼此接近 |
| 可懂度 CER | 小于 8% | 全类别低于 8% 且三说话人一致 |
| 声学保真 PESQ | 4.0 域内棚录 | 棚录在域内声学保真领先有声书 |
| 代码切换 MOS | 4.29 女性有声书 | 该场景女性有声书略高 |
| 客观主观相关 | 0.42 p 小于 0.001 | 伪造检测分相关最高但仅中等 |

该摘录的每个数字均有逐字原句支撑。预测分 4.3 至 4.4 紧贴主观分但无法区分自然与域内差异，可懂度小于 8% 在三说话人間一致，棚录域内 4.0 显示专用录音的信号优势，代码切换 4.29 为女性有声书单点优势，0.42 为伪造检测分与主观分的 Spearman 等级相关。负结果是韵律可变与表达习语最难，合成在缺乏上下文时听众难以判断情感重音是否恰当，主观分降至 3.6 至 4.0 区间。人工听测与神经代理在此分歧，缺少人工听测的自动评估会掩盖该短板。

### 合成策略与说话人多样性如何影响翻译增益

翻译增益先在相同语言内容下分离声学因素。作者用 Fleurs 测试集同时作训练与评测，语言内容完全相同，剩余差距归因于语音声学。下表为不同合成配置在该简化条件下的 BLEU (双语评估替补)，3 模型随机提示达到 79.95 分，单模型随机提示在 73,92 至 76.87 分之间，固定同说话人参考与随机参考几乎无差，真实语音上限为 92.42 分。该对比说明多模型组合的收益大于单模型换提示。

| 训练语音来源 | 提示选择 | BLEU |
| --- | --- | --- |
| 3 套模型混合 | 随机提示 | 79.95 |
| 真实 Fleurs 语音上限 | 真实语音 | 92.42 |
| 单 studio-M | 随机提示 | 76.87 |
| 单 audiobook-F | 随机提示 | 74.64 |
| 单 audiobook-M | 随机提示 | 73,92 |
| 单 studio-M | 固定同说话人 | 76.89 |

该表的数字对应原文逐字报告，其中男性有声书 73,92 使用逗号小数点，平均意见分 4,01 同样用逗号，原文如此报告且小数分隔符混用点与逗号。3 模型随机提示比最佳单模型高约 3 分，固定与随机提示在单 studio-M 下仅差 0.02 分，说明仅靠换提示并未带来声学多样性。合成质量与翻译性能存在对应，男性有声书主观最低而翻译也最低。该结论成立前提是语言内容完全相同，若引入新领域文本与翻译噪声，差距会进一步拉大。

说话人嵌入可视化解释了多样性有限的原因。该图标题为 300 个样本即 3 系统乘 5 参考乘 20 句，横轴约 -20 至 24，纵轴约 -20 至 16，共 15 个紧致簇。图例绿色为系统一红色为系统 2 蓝色为系统 3，每个簇标注如 Sys1-Ref4 与 Sys3-Ref1。同一参考给不同系统并未聚到一起，同一系统不同参考反而彼此靠近，说明训练说话人特征残留在合成中，提示捕获的说话人信息有限。

[![原论文 Figure 3：T-SNE speaker embeddings for 20 utterances generated by 3 TTS models and 5 references prompts](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/d1daaed736b7/figure-3.png)

*论文图 3：三系统五种提示各 20 句共 300 个样本的说话人嵌入降维散点与聚类归属（原论文 Figure 3）。*

像素显示左上 Sys1-Ref4 与 Sys1-Ref1 紧邻，左中 Sys3-Ref1 与 Sys2-Ref1 上下排列，右上 Sys1-Ref2 与 Sys1-Ref0 几乎重叠，右下 Sys3-Ref0 与 Sys3-Ref2 相邻，中部 Sys2 各参考分散但仍在红色系内。每个簇内 20 点代表同一系统同一提示下 20 句的不同内容，簇内紧致说明内容变化不改变音色判断。若提示完全控制音色，相同参考的不同系统应重合，但实际是相同系统的不同参考更相似，因此需要更显式的说话人特征融合。

大规模合成的最终收益用下表衡量。训练数据为 340k 条约 514 小时合成语音，评测在 Asosoft 与 Fleurs 上进行。零样本在两集上仅 2.31 分与 1.51 分，合成微调后分别达到 27.23 分与 18.50 分。该表保留零样本对照与合成可运行策略，证明无真实平行语音时仍能快速启动翻译，但与 92.42 分上限仍有约 60 分以上差距。

| Model | Train Data | Asosoft | FLEURS |
| --- | --- | --- | --- |
| Zero-Shot | — | 2.31 | 1.51 |
| Synthesized | 340k (514h) | 27.23 | 18.50 |

表中零样本训练数据为空，Asosoft 2.31 分 Fleurs 1.51 分，合成组训练数据 340k 条 514 小时，Asosoft 27.23 分 Fleurs 18.50 分。合成来源为 Kuvost 200k 条加平行图书等 140k 条，参考仍从 5,000 条随机选取。Asosoft 为 100 句多领域识别集扩展英语译文，Fleurs 为标准多语言评测。方差置信区间与显著性原文未披露，失效案例与域外泛化亦未评测，工程选型时应视为单点估计而非保证下限。

### 假设边界复现前提与工程选型建议

结论成立依赖若干未明说的假设。首要是中库尔德语接近音位文字且有高精度字形到音素工具，归一化加转换即可适配英文词表，该红利未必迁移到正字法深厚的语言。其次是单说话人传记有声书质量接近棚录，领域单一且每套仅一人的设定限制了韵律与说话人覆盖，表达习语与情感可变场景已暴露短板。客观指标多在英语上训练，Squim 基于英语合成 BVCC，深伪分类器亦非库尔德语优化，对库尔德语自然度的判断可能存在系统偏差。

复现需区分三件事。代码方面 tts4all_eval 与 Asosoft 归一化有公开链接，第三方链接当前可用不等于作者已开源全部训练脚本。权重与数据方面数据集与模型在 Hugging Face 公开，许可为 CC BY-NC-ND 4.0，含 2 位有声书作者与朗读者授权。系统可直接运行方面一键推理延迟实时率与显存原文未披露，每套微调需 1 张 48 GB 卡约 2 天，翻译微调资源亦未量化。无试听页可对照，复现时应自建 7 类测试集并保留 500 条划分以对齐主观条件。

工程选型上若目标是快速启动翻译，应采用 3 模型加随机提示的混合合成而非单模型固定提示，前者在相同内容下高出约 3 分且更接近真实上限。若目标是发布级语音，应优先棚录或质量最高的原始数据，监控语音质量感知评估分与字符错误率的权衡，避免训练到最后检查点反而损伤信号质量。韵律多样性需通过多风格情感与自动翻译扩充语言多样性来补足，并建立多样性度量指导任务优化的数据生成，仅靠提示工程不能替代显式说话人建模，相关改进应纳入路线图。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：有声书 44 kHz 重采样到 24 kHz 单声道波形，切分保留 1 秒至 15 秒片段，梅尔频谱帧长步长与维度原文未披露，声码器为 Vocos，延迟与 RTF 原文未披露
- **训练与评测数据**：有声书男声 10 小时 51 分钟 6,044 条与女声 10 小时 54 分钟 5,572 条传记领域，录音棚男声 13 小时 35 分钟 6,055 条多领域，每套留 500 条作测试，翻译合成用 Kuvost 200k 条加平行图书 140k 条共 340k 条约 514 小时，参考池为 Common Voice 中库尔德语 5,000 条
- **算力与训练耗时**：每套语音合成微调使用 1 张 RTX8000 48 GB 约 2 天，翻译微调使用 Whisper v3 large，优化器学习率批大小与总步数原文未披露
- **核心超参数与配置**：微调英文 F5-TTS-base 检查点，三套独立单说话人模型，文本经 Asosoft 归一化与字形到音素转换，训练停止轮次由客观曲线经验确定，具体超参原文未披露
- **推理速度与部署开销**：全非自回归一次生成梅尔频谱后经声码器出波形，采样步数前瞻窗口显存与实时率原文未披露
- **开源产物与协议状态**：作者数据集与模型在 Hugging Face 公开，许可为 CC BY-NC-ND 4.0，另有 tts4all_eval 评估包与 Asosoft 归一化工具第三方当前可用，是否提供一键运行脚本原文未披露
- **附录与补充材料要点**：原文未设独立附录，关键细节分散在正文，失效案例为韵律可变与习语场景主观分下降，提示多样性有限需更显式说话人控制

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 5.7/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.48`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.48/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.48.pdf)
- DOI：`10.18653/v1/2026.lrec-1.48`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：有声书女声合成MOS 4.08分略高于录音室4.06分，88名参与者3101条回答支撑已接近真实语音水平。

- 核心优势：三模型随机合成BLEU 79.95分优于任一单模型，且340k条约514小时大规模合成显著提升翻译效果。

- 核心优势：数据集与模型在Hugging Face公开并提供tts4all_eval评估包，为低资源社区提供可复用产物。

- 主要短板：正文称CER全类别低于8%却报告studio-M自然测试0.09，表4重复行且PESQ无需参考说法与常规矛盾。

- 主要短板：缺MMS等强外部基线对照，CER评估与转写用同源Seamless模型可能高估，MOS母语背景与听音环境未说明。

- 主要短板：未披露损失学习率批量优化器分层冻结与解码参数，停止轮次靠经验步数，关键复现配置缺失较多。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
