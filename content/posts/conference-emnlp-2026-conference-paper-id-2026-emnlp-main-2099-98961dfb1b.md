---
title: "Who Wins the Conflict? Mechanistic Interpretability of Text Bias in Audio LLMs"
date: 2026-11-30
draft: false
description: "针对音频与文字矛盾时模型偏向文字的问题，论文通过定位文本与音频回路并证明前者压制后者，提出把深层音频表征送回浅层的免训练回贴干预，使平均音频准确率从 0.35 提升到 0.46 并接近 0.50 均衡点，代价是最佳层位随语言与任务变化且需两次前向传播。"
tags: ["激活因果干预", "幻觉与忠实度", "可解释性", "音频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "谁在冲突中获胜：音频大模型文本偏置的机理剖析与回贴缓解"
paper_digest_original_title: "Who Wins the Conflict? Mechanistic Interpretability of Text Bias in Audio LLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2099"
paper_digest_workbench_source_sha256: "e15abf5f8ad141289182ce03eb7c1fa9bc16d348094a6e6ec94212bcb8eab59b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2099/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2099.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频与文字矛盾时模型偏向文字的问题，论文通过定位文本与音频回路并证明前者压制后者，提出把深层音频表征送回浅层的免训练回贴干预，使平均音频准确率从 0.35 提升到 0.46 并接近 0.50 均衡点，代价是最佳层位随语言与任务变化且需两次前向传播。"
paper_digest_reader_sections: [{"heading":"当文字与语音互相矛盾时模型为何更相信文字","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从冲突样本到回路定位再到免训练干预的完整链条","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"文本与音频各自依赖哪些内部部件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本回路压制音频而非抹除音频的因果证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"把深层音频表征送回浅层的回贴如何恢复平衡","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与尚未验证的部署条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Hyebin Cho"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Suho Yoo"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Jaehyuk Jang"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Changick Kim"},{"affiliations":["Korea Advanced Institute of Science and Technology, South Korea"],"name":"Joon Son Chung"}]
paper_digest_abstract_sha256: "b80bc9d8e5cf113db8bbf94688fd2c997930f895d1c7f7a26260d10751199b5c"
paper_digest_sidecars: {"citation.bib":{"sha256":"e7bdfa6b862edcb373ab9cfa41ee57d358c28d71671e96ac67c8a4936b888e6e","url":"/audio-research-portal/client/papers/2026-11-30/conference-98961dfb1bc209d7d4549722/citation.bib"},"citation.json":{"sha256":"00bc115f8046d82fc9f746c9d383607239e183b189e1b3acd181f645e3ed2be5","url":"/audio-research-portal/client/papers/2026-11-30/conference-98961dfb1bc209d7d4549722/citation.json"},"citation.ris":{"sha256":"9e5fc13861a79fe046285d597c75a30b2e8caef982782020ba2d1578334c72f2","url":"/audio-research-portal/client/papers/2026-11-30/conference-98961dfb1bc209d7d4549722/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6b1ed26900267af7190836cfd7949fc0f8e43738d62e71f980a592c9081f3d16","url":"/audio-research-portal/client/papers/2026-11-30/conference-98961dfb1bc209d7d4549722/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2099"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2099"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2099"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2099/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2099.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1b27f0dfa98cb1fe07a70e9fdba1b22eed160c28e9982c4a11f165552d330c0e"
paper_digest_api_reader_plan_sha256: "41d519877730a8b1ccb9945073ee5c7d0a250a7cd8ab8c28b9f703b8c129ea6d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "168fecfec9f93a2ee0a0ecef8b1e7a4d5fabb3eff64bfc0e2f0e40104c2423a5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "17da7628ab7d2c7c90d8206f3a66e14fd2818c4bc6f3dbf40e273b134af21ca7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "efad269e4968d76a0ce23c86f140420ad8306919289955cbb87ac4ff1006ac63"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2abceb774ebb13764b2a602febeb9394b000b6dcbcf4a7bb7f9c86f082b55d6d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"}]
paper_digest_primary_method: "激活因果干预"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 谁在冲突中获胜：音频大模型文本偏置的机理剖析与回贴缓解

> 英文题目：*Who Wins the Conflict? Mechanistic Interpretability of Text Bias in Audio LLMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2099`
> DOI：`10.18653/v1/2026.emnlp-main.2099`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2099/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2099.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.5/10 | 技术严谨 8.3/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hyebin Cho：Korea Advanced Institute of Science and Technology, South Korea
- Suho Yoo：Korea Advanced Institute of Science and Technology, South Korea
- Jaehyuk Jang：Korea Advanced Institute of Science and Technology, South Korea
- Changick Kim：Korea Advanced Institute of Science and Technology, South Korea
- Joon Son Chung：Korea Advanced Institute of Science and Technology, South Korea

## 📌 核心摘要

**问题与瓶颈：** 本文研究音频大模型在文本与语音矛盾时的模态偏向。输入为一段语音信号加一段转写文本与一个二选一问题，输出为 A 或 B 选项，文本与音频给出相反事实。现有代表性开源模型在 8 种语言和形容词、否定、数字、时间 4 类属性翻转上普遍偏向文本，即使声学证据清晰也生成与文本一致的回答，形成幻觉式错误。行为指标只能显示偏向幅度，无法说明文本特征在融合过程中于何处以何种方式压制音频，而训练式缓解又缺乏机理依据。根本困难在于早期文本与音频走不同计算通道，晚期又汇入共享语义空间，抑制可能发生在注意力路由与残差强度层面，需要电路级追踪才能定位。

**核心思路与方法架构：** 与最接近的协同多模态可解释性基线相比，本文增量在于构建对称冲突对并独立分离文本与音频电路，再以因果消融证实压制，最后用免训练回贴放大音频。沿一条具体样本追踪，文本数据为 Closed stations are shown in normal font，音频区间为对应 Open 的连续语音词元，查询为哪类站点以正常字体显示，模型需在两个选项间选择。文本词元与音频词元分别送入权重冻结的变换器堆栈，归因补丁估计每个注意力头与前馈神经元的因果重要性，按稀疏度筛选电路并依数据、查询与生成位置划分功能子电路。交叠分析与层级余弦相似度显示早期通道分离而深层语义趋同，位置特异均值消融与跨层回贴分别验证抑制与恢复，全程不更新权重，仅替换激活，离线闭集评估为主并辅以自由生成对照，直指文本瓶颈并在融合前放大音频。

**关键实验与核心代价：** 在英语形容词交换闭集评估中，Qwen 音频准确率在完整模型下为 0.33，去除文本电路后变为 0.82，高于干预前，而去除音频电路后降为 0.13，低于完整条件，证实双向因果作用。在 8 种语言 4 类冲突平均上，Qwen 回贴后音频准确率为 0.46，较基线提升 +0.16，Ultravox 回贴后为 0.48，较基线提升 +0.07，均向 0.5 均衡参考靠近而未破坏对齐输入，对齐条件下变化约 0.00。增益具有语言差异，阿拉伯语形容词交换提升 +0.30±0.09，德语形容词交换提升 +0.31±0.09，英语平均仅提升 +0.10±0.05，均经 1 000 次自助重采样估计离散。主导收益来自晚层到早层的单次回贴，多次迭代多为收益递减，代价为两次前向传播与按语言任务搜索源与目标层窗口，固定路径在部分设置出现回退，本文为选择题准确率研究，未使用人工主观听测或神经代理音频质量指标。

**适用边界与深读导览：** 结论成立前提是字面语音的二选一冲突，覆盖 8 种语言的合成与部分自然语音，未涉及情感、韵律或说话人身份等非言语声学属性，自然语音仅验证反事实音频单方向。最优源层与目标层随语言和任务变化，Ultravox 在去除并集电路后仍保留文本偏向，说明背景电路与核心语言能力仍有影响，固定路径迁移与自然语音上的模型差异表明泛化仍不稳定。需复核归因补丁公式、交叠与互换定义及消融与回贴配置，可查阅下文方法概述和架构中的组件与公式说明、核心创新点中的差异提炼，以及实验结果中的主表、消融对照与对齐控制。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 当文字与语音互相矛盾时模型为何更相信文字

音频大语言模型把连续语音与文字提示送入同一自回归解码器，期望在问答与字幕等任务中兼顾两种证据。然而当文字转写与实际语音矛盾时，模型常偏向文字而忽略清晰的声学证据，生成与语音不符的回答。论文把这种系统性偏好称为文本主导，并以形容词对立为例说明，音频说开放而文字写关闭时模型仍回答关闭。

#### 冲突构造与均衡参照

为隔离真正的模态偏好，作者基于 ALME 基准重建了受控冲突评测，包含形容词、否定、数字与时间共 4 种语言学替换，每类提供基础与反事实两种表述，并用语音合成补齐双向音频，使文字与音频各执一词。评测采用二选一的封闭形式，选项顺序随机打乱，同时翻转音频在前与文字在前的顺序以控制顺序效应，并以 0.5 与 0.5 的均衡点作为无偏好的参照。

合成语音覆盖 8 种语言，发言人池按语言区分男女搭配，阿拉伯语 4 人、德语 6 人、英语 7 人，语速与尾部留白做细微调整。电路发现要求严格的长度匹配，作者借助语言模型改写候选句并丢弃不等长样本，行为推断则按每任务每语言取 250 个样本，回贴评测按每任务每语言取 100 个样本，电路发现与评测按 75% 与 25% 划分。

电路发现采用带积分梯度的归因修补，沿反事实到基础的插值路径估计每个部件的因果重要性，插值步数取 \(K = 5\)，再按绝对分值取前列注意力头与神经元组成候选回路。忠实度评测只保留回路而以反事实激活替换其余部件，取恢复程度超过 0.8 的最小稀疏度，Qwen 取 20%，Ultravox 取 10%，音频回路在同等稀疏度下恢复偏低，说明其处理更加分散。

#### 顺序效应与机理转向

在 8 种语言的自然语音与合成语音评测中，两个代表性开源模型都明显偏离均衡点。Qwen 呈现非对称的顺序敏感性，文字在后时借助后见优势可达约 0.70 的文字准确率，而音频在后时偏好减弱，个别条件下文字准确率回落到 0.47。Ultravox 则在全部顺序下保持 0.60 以上的文字偏好，表现出与顺序基本无关的稳定性。作者用文字减音频的差值刻画主导幅度，并以大于 0.10 标示显著偏置。

结构比较显示 Qwen 数据子回路几乎不交，并交比约 0.01，而 Ultravox 早期已见纠缠，数据段并交比超过 0.40，两者在问询与生成段分别升至 0.54 到 0.68 与 0.66 到 0.89。功能互换中数据段互换跌至随机附近，而问询与生成段互换基本保持原有单模态忠实度，深层余弦相似度随层加深而持续上升，共同支持晚期共享语义空间的判断。

行为指标只能说明存在偏置，无法指出偏置在何处形成。为此作者转向机理可解释性，把注意力头与多层感知机神经元视为可干预的计算节点，分别定位文本回路与音频回路，再通过因果消融观察冲突下的相互作用。研究得到三点结论，文本主导普遍存在，早期处理相互独立而晚期汇入共享语义空间，文本通路并非删除音频信息而是主动压制，后续的免训练回贴干预正是据此设计。

### 从冲突样本到回路定位再到免训练干预的完整链条

理解全文需要先看清一条贯穿始终的实验链条，从冲突样本构造到单模态回路发现，再到冲突下的因果消融，最后到把深层音频表征送回浅层的干预。下图把 4 个阶段画在同一版式中，箭头走向即数据与表征的流向，建议先沿箭头把握汇合与分支位置，再对照后文的热图与柱状图理解每一阶段的证据。

[![原论文 Figure 1：Overview of our approach to analyzing and mitigating text dominance in Audio LLMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-1.png)

*论文图 1：四阶段总览展示冲突实例、单模态回路发现、因果消融与晚层到早层的回贴干预（原论文 Figure 1）。*

像素显示 (a) 左侧并列音频数据、文字数据与问题，音频说开放而文字写关闭，模型输出关闭的文字主导答案。(b) 上下分开显示音频回路与文本回路在数据、问题与生成 3 个位置上的走向，橙色与蓝色箭头各自贯穿到生成端。(c) 在文字数据位置打叉表示移除文本回路后，橙色音频路径得以通向开放答案。(d) 上方深层音频块经紫色箭头回送到下方浅层，再沿橙色路径生成开放答案，虚线分隔源层与目标层，直观呈现晚层到早层的路由思想。

#### 冲突样本与多语言语音合成

为保证双向冲突对称可比，作者为基础与反事实文本都合成对应音频，并组建多语言发音人池以引入声学多样性。下表列出 8 种语言的发音人池规模与性别配比，是理解跨语言泛化前提的关键配置，表后将结合样本量说明长度对齐与划分方式，发音人数量从 2 到 8 不等，男女尽量均衡以避免单一音色主导结果。

| Lang. | Pool Size | Gender Mix |
| --- | --- | --- |
| AR | 4 | 2F / 2M |
| DE | 6 | 3F / 3M |
| EN | 7 | 4F / 3M |
| FR | 6 | 3F / 3M |
| IT | 4 | 2F / 2M |
| JA | 2 | 1F / 1M |
| PT | 4 | 2F / 2M |
| ZH | 8 | 4F / 4M |

表中最小池为日语 2 人，最大池为中文 8 人，其余语言介于 4 到 7 人之间，性别配比基本均衡。作者还用轻微的语速与尾部填充扰动增加多样性，并借助小型语言模型改写候选句以满足严格的长度匹配，仅保留音频标记长度一致的样本用于回路发现。提示模板把文字转写放在前，音频标记居中，问题与二选一选项置后，要求模型只输出包含 A 或 B 的 JSON，以保证首个生成标记即可判定选择。

#### 贯穿样本的信号走向与冻结边界

以一个英文数字替换样本为例，输入序列由文字数据段、连续音频段、问题段与生成位置组成，音频段占据多个连续标记而非单个离散符号。表征自下而上经过共 32 层变换，每层包含注意力头与多层感知机神经元，早期按模态分开处理，晚期逐渐汇合。整个研究不更新任何权重，所有模型保持冻结，回贴干预仅在测试时执行两次前向传播，第一次缓存深层音频跨度，第二次写回浅层，原文未披露采样率、帧长与特征维度等信号规格。

### 文本与音频各自依赖哪些内部部件

回路发现采用带积分梯度的归因补片方法，对每个部件比较干净运行与反事实运行下的激活差异，并沿两者嵌入插值路径累积对数几率差的梯度，插值步数取 5。作者在英文上为文本与音频各自构造长度匹配的干净与反事实对，按绝对归因分数排序并取前百分之若干构建候选回路。下图展示 Qwen 在否定替换任务上的补片效应热图，横轴为标记位置，纵轴为层深度，颜色越深表示因果影响越大，观察时先对比左右两幅在数据段的差异，再看问题与生成段的相似性。

[![原论文 Figure 2：Causal tracing of model components via AP-IG.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-2.png)

*论文图 2：Qwen 否定任务上文本与音频补片效应随层与标记位置的热图对比（原论文 Figure 2）。*

像素显示左侧文本补片在数据段低层形成明显的深色竖带，并在生成端顶层出现强峰，右侧音频补片在数据段分布更浅更分散，而在问题与生成段与左侧形态相近。这种不对称说明文本在数据段的因果集中度更高且延伸更深，音频处理更分散。为验证候选回路是否足够，作者保留回路内激活而将其余部件替换为反事实激活，计算恢复干净表现的比例作为保真度，并以 0.8 为阈值选择最小稀疏度。

保真度曲线显示较稀疏的回路即可恢复大部分性能，最终为 Qwen 选择 20% 稀疏度，为 Ultravox 选择 10% 稀疏度。在相同稀疏度下音频回路的保真度通常低于文本回路，意味着音频依赖更多分散部件，需要更大比例才能达到同等恢复水平。发现与评估采用 75% 与 25% 的划分，行为推理每任务每语言用 250 个样本，回路分析的英文样本量按任务在 248 到 431 之间，消融用 248 到 367 之间，干预评估每任务每语言用 100 个样本。

得到可信的单模态回路后，关键问题是它们在结构与功能上是分离还是共享。作者把回路按位置切分为数据、问题与生成 3 个子回路，分别计算归一化交并比与互换保真度，并用余弦相似度追踪跨层表征走向。数据段近乎独立而问题与生成段高度重合的模式，为后文压制而非删除的判断埋下伏笔，也为选择深层向浅层的回送提供了依据。

### 文本回路压制音频而非抹除音频的因果证据

在封闭二选一评测中，预测被限制为音频支持与文本支持两个标签，因此文本准确率恒等于 1 减音频准确率。作者在各自模态标记跨度上执行位置特定的均值消融，用均衡基线分布估计的均值激活替换目标回路激活，以避免分布外效应。均衡参照对应文本与音频各 0.50 的准确率，偏离该点即视为模态偏置。反向补丁干预则把深层音频跨度表征回送到浅层，以放大被压制的声学信号，而不直接删除回路。

#### 干预前后平均音频准确率对比

下表汇总两种模型在 8 种语言与 4 种冲突类型平均后的音频准确率，干预前列反映原始文本主导下的基线强度，干预后列反映反向补丁后的恢复水平，提升列反映增量大小。该平均覆盖形容词、否定、数字与时间 4 种替换任务。阅读时先对比两行基线高低，再看干预后是否趋向 0.50 的均衡参照。

| 模型 | 干预前平均音频准确率 | 干预后平均音频准确率 | 平均提升 |
| --- | --- | --- | --- |
| Qwen | 0.30 | 0.46 | +0.16 |
| Ultravox | 0.41 | 0.48 | +0.07 |

表中 Qwen 从 0.30 提升到 0.46，平均增量为 +0.16，Ultravox 从 0.41 提升到 0.48，平均增量为 +0.07。两者起点不同但终点接近，均向 0.50 的均衡参照靠拢，说明干预把竞争推向相近工作点。多语言层面增量并不均匀，阿拉伯语形容词替换达 +0.30，德语形容词替换达 +0.31，显著高于平均，表明强文本主导下成熟声学表征仍能发挥作用。Ultravox 基线更高因而增量温和，整体保持正向恢复。

#### 从结构分离到晚期汇合

为解释压制发生的结构基础，下图从归一化交并比与互换保真度两个角度对比数据、问题与生成 3 个位置。上方纵轴为交并比，下方纵轴为互换保真度，横轴为 4 种替换任务，实心柱表示 Qwen，斜纹柱表示 Ultravox，蓝色、绿色与粉色分别对应数据、问题与生成，观察时先看数据柱高度再看问题与生成柱高度。

[![原论文 Figure 4：Structural intersection and functional interchange of text and audio circuits.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-4.png)

*论文图 4：数据、问题与生成位置上归一化交并比与互换保真度的跨任务对比（原论文 Figure 4）。*

像素上方显示 Qwen 在数据位置交并比接近于零，几乎完全分离，而 Ultravox 在数据位置超过 0.40，存在早期结构纠缠。两者在问题位置升至 0.54 到 0.68，生成位置升至 0.66 到 0.89，呈现越往深处越重合的趋势。下方互换保真度显示数据子回路互换后性能跌至接近随机基线，而问题与生成子回路互换后基本保持原有单模态水平。逐层余弦相似度亦随层加深而持续上升，说明早期独立编码后汇入共享语义空间。结合消融结果看，移除文本回路后音频准确率大幅回升，移除音频回路则进一步走低，证实音频信息未被抹除只是被压制，而直接删除回路会破坏语言连贯性，因而需要非破坏性放大。

### 把深层音频表征送回浅层的回贴如何恢复平衡

回贴干预针对连续音频标记跨度而非孤立标记，一次缓存包含源层在内的连续窗口激活，再在目标层的对应窗口直接替换。窗口大小取 1、3 或 5 中的奇数值，仅允许源层深于目标层的晚层到早层路由，搜索在每任务每语言随机抽取的 50 个样本上进行，最终在独立的 100 个样本上评估，并用 1,000 次自助重采样估计提升的均值与标准差。这种设计先用成熟的声学表征预激活浅层，使其在后续融合中更能抵抗文本压制。

#### 注意力与向量幅度揭示的两步机制

跨 8 种语言与 4 种冲突的平均结果显示，Qwen 的平均音频准确率从约 0.30 提升到 0.46，平均增益约 +0.16，其中阿拉伯语形容词提升约 +0.30，德语形容词约 +0.31。Ultravox 基线较高约 0.41，干预后达到 0.48，平均增益约 +0.07，2 模型最终收敛到相近的工作点。为理解增益的内部路径，作者测量生成时刻的注意力分布与残差流的向量幅度，下表先看注意力在文本与音频上的分配与干预前后的位移，阅读时关注音频增量是否为正。

| Model | Task | Attn. to Text | Attn. to Audio | Mean ∆Text | Mean ∆Audio | Mean ∆Other |
| --- | --- | --- | --- | --- | --- | --- |
|  | Adjective Swap | 0.0424 | 0.3260 | −0.0052 | +0.1419 | +0.0049 |
|  | Negation Swap | 0.0372 | 0.2102 | −0.0079 | +0.0310 | −0.0020 |
| Qwen | Number Swap | 0.0465 | 0.2623 | −0.0021 | +0.0805 | +0.0026 |
|  | Time Swap | 0.0415 | 0.3172 | −0.0046 | +0.1332 | +0.0063 |
|  | Avg. | 0.0419 | 0.2789 | −0.0050 | +0.0967 | +0.0030 |
|  | Adjective Swap | 0.0022 | 0.0065 | +0.0002 | −0.0004 | −0.0004 |
|  | Negation Swap | 0.0018 | 0.0058 | −0.0000 | −0.0002 | −0.0000 |
| Ultravox | Number Swap | 0.0060 | 0.0167 | +0.0042 | +0.0097 | −0.0019 |
|  | Time Swap | 0.2435 | 0.4849 | +0.2416 | +0.4779 | +0.0046 |
|  | Avg. | 0.0634 | 0.1285 | +0.0615 | +0.1218 | +0.0006 |

表中 Qwen 基线对文本的注意力约 0.04，对音频约 0.21 到 0.33，干预后文本平均减少约 0.005，音频平均增加约 0.097，其中形容词音频增加约 0.142，时间增加约 0.133，呈现从文本向音频的部分再分配。Ultravox 平均音频增加约 0.122，但时间任务的数值明显偏大，提示不同任务的路由强度存在差异。下表转向音频标记的向量幅度，比较回贴后的幅度与相对基线的增量，本精简表仅展示 Qwen 部分，原文完整 Table 16（本精简表未列出 Ultravox 部分），阅读时关注增量是否为正。

| Model | Task | L2 (After) | ∆L2 |
| --- | --- | --- | --- |
|  | Adjective Swap | 243.64 | +65.99 |
|  | Negation Swap | 337.27 | +159.85 |
| Qwen | Number Swap | 217.27 | +39.80 |
|  | Time Swap | 236.45 | +59.26 |
|  | Avg. | 258.66 | +81.23 |

该表表明 4 类任务的向量幅度增量均为正，平均增量为 81.23，其中否定任务的抬升最为明显，数字任务相对较小，说明放大效应方向一致但强度存在任务差异。

#### 跨语言热图与失效模式

精简表显示 Qwen 回贴后音频幅度在 217.27 到 337.27 之间，相对基线平均增加约 81.23，其中否定任务增加约 159.85 最为突出。附录数据显示 Ultravox 平均增加约 10.59，增幅排序与 2 模型的准确率增益一致，支持先放大信号再被路由利用的两步解释。下图展示 4 种语言下源层到目标层的干预热图，横轴为目标层，纵轴为源层，红色表示提升，蓝色表示下降，观察时关注左上区域是否集中出现暖色。

[![原论文 Figure 8：Intervention heatmaps across a linguistically diverse subset of languages.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-8.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/356d84eee18a/figure-8.png)

*论文图 8：四种语言下源层到目标层回贴增益的热图显示晚层到早层最有效（原论文 Figure 8）。*

像素显示阿拉伯语、德语、英语与法语的 16 幅子图中，暖色多集中在源层 31 附近到目标层 0 到 10 的左上三角，说明晚层到早层的路由反复带来正收益，而中层到中层的补片多为冷色或接近零。固定路径 31 到 3 在多语言上仍有平均正收益但波动大，英语个别任务甚至为负。迭代回贴通常在第一次达到峰值后持平或回落，自然语音下 Qwen 平均提升约 0.13 而 Ultravox 仅约 0.02，对齐输入下增量约 0.00，表明干预主要作用于冲突竞争而不损伤一致输入。

### 假设边界与尚未验证的部署条件

本研究的结论建立在朗读式文字语音之上，未涉及情感、韵律与说话人身份等音频独有的非语言属性。模型在这些属性与文字冲突时是否仍被文本压制，以及回送能否同样放大韵律线索，原文未做评测。原文在局限中明确将上述非语言整合列为未来方向，提示当前机理结论不宜直接外推到副语言线索主导的场景。附录的自然语音检验仅覆盖反事实音频配文字单向，缺乏双向对称的自然语音对照，因此更广泛的自然变异泛化仍是开放问题。

#### 路由选择与对齐表现

回贴的最佳源层与目标层随语言与任务变化较大，德语与阿拉伯语的最优窗口常位于 31 到 0 或 31 到 2，而英语部分任务的最优源层低至 11 到 17。操作上先在源条件下缓存音频跨度上以源层为中心的多层隐状态，再在目标条件的浅层窗口做整体替换，窗口大小在 1、3、5 中搜索且要求目标层浅于源层，候选以每任务每语言 50 例确定而最终在另取的 100 例上评测。这种依赖意味着固定路径难以在所有场景取得最优，逐场景搜索又带来额外的两次前向传播开销。原文未披露延迟、吞吐与显存等部署指标，也未验证流式分块或实时交互下的稳定性，工程选型时需权衡增益与调参成本。

迭代检验显示单次回送多为最佳增益，多次重复常收益递减或轻微回落。对齐输入下回贴增量徘徊在 0.00 附近，说明干预主要影响冲突时的模态竞争而不破坏一致输入的处理。固定路径 31 到 3 在不调参下仍能提升平均音频准确率，但分语言分任务波动明显，进一步说明晚层到早层的路由具有共性而具体落点需适配。

激活分析为增益提供了侧写，音频表征的二范数在干预后多数任务增大，Qwen 平均二范数增量为 +81.23，Ultravox 平均二范数增量为 +10.59，与两者音频准确率增幅差异同向，其中 Ultravox 否定交换任务二范数增量为 −0.06 而未跟随整体上升。生成步注意力向音频的平均偏移为正，Qwen 音频注意力平均偏移为 +0.0967 而文本注意力平均偏移为 −0.0050，说明信号放大后伴随路由向音频倾斜。两者共同指向放大与重路由并存的两段形态，但原文仅作相关性描述，未断言单一因果链。

#### 复现基础与使用边界

复现层面，评测基于 ALME 基准并用在线语音合成扩展，模型为 Qwen2-Audio-7B-Instruct 与 Ultravox v0.6，计算在单节点 8 张 NVIDIA RTX A5000 上完成。电路发现采用 75% 发现与 25% 评测划分并限定首个生成位置输出二选一，长度匹配由合成语速与尾部填充控制，回贴则不受严格对齐限制而随机取样。原文未披露可验证的代码、权重或数据下载地址，本次也未发现来源绑定的可用资源，因此第三方需自行重建合成流程与长度匹配步骤。附录列出许可证与提示模板细节，伦理部分提醒内部操纵能力可能被滥用于压制特定模态，应用时应谨慎评估。

从选型看，若问答系统常遭遇转写错误与语音事实冲突，且能接受离线调参，回贴提供了一条免训练的缓解路径，优先尝试晚层到早层的单次回送。若输入多为对齐内容或延迟敏感，则收益有限而不必引入额外前向传播。未来工作指向更精细的融合位置定位与跨语族的通用路由策略，这也是将机理发现转化为稳定产品的关键一步。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数等信号规格，仅说明使用连续音频标记跨度与 32 层变换，延迟与 RTF 未披露
- **训练与评测数据**：训练与评测基于 ALME 基准扩展，覆盖 8 种语言与形容词、否定、数字、时间共 4 种冲突，文本与音频双向合成，发音人池 2 到 8 人，行为推理每任务每语言 250 个样本，回路发现英文每任务 248 到 431 个样本，消融 248 到 367 个样本，干预评估每任务每语言 100 个样本，发现与评估按 75% 与 25% 划分
- **算力与训练耗时**：单计算节点配备 8 张 NVIDIA RTX A5000，每张 24 GB 显存，用于回路发现与干预评估，无模型训练阶段
- **核心超参数与配置**：归因插值步数 K 取 5，候选回路按绝对分数排序，Qwen 取 20% 稀疏度，Ultravox 取 10% 稀疏度，保真度阈值 0.8，回贴窗口取 1、3 或 5，仅允许源层深于目标层，搜索用 50 个样本，评估用 100 个样本，自助重采样 1,000 次
- **推理速度与部署开销**：免训练测试时干预，需两次前向传播，第一次缓存深层音频跨度，第二次写回浅层，原文未披露延迟、吞吐、显存与参数量增量
- **开源产物与协议状态**：原文未披露代码、权重或数据的公开下载地址，本次未发现可确认的可用资源，附录仅列出基准与模型的许可与链接
- **附录与补充材料要点**：附录给出数据集统计与长度匹配方法，提示模板示例，自然语音与限定标签下的行为细节，更多模型的回贴结果，固定路径与迭代结果，最优层位表，自然语音与对齐输入检验，注意力与向量幅度机制及多语言热图，以及数据与模型许可说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.5/10 | 技术严谨 8.3/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2099`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2099/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2099.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2099`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以带积分梯度的归因补丁形式化组件重要性并给出忠实度与标准化交并比公式，推导完整可核查。

- 核心优势：双模型英语四类翻转均呈现去除文本电路大幅抬升而去除音频电路进一步压低的双向因果对照。

- 核心优势：回贴增益经1000次自助重采样报告离散度并在8语言及附加模型上复现正向平均提升。

- 主要短板：逐设置在50样本子集优选源目标层窗口，固定31至3路径部分语言任务增益收窄或回退，单路径泛化不稳定。

- 主要短板：并集消融后Ultravox仍保留文本偏向且结论限于字面语音二选一冲突，未覆盖情感韵律等声学属性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
