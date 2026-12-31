---
title: "QualSense: From Detecting Social Interactions to Sensing Social Experience Quality with Smartwatch Audio"
date: 2026-12-30
draft: false
tags: [音频分类, 迁移学习, 数据集, 模型权重, 语音]
categories: [论文速递]
description: "QualSense 用手表对数梅尔谱的时序子窗口与 YAMNet 声学上下文，在留一参与者验证中以 66.60% 平衡准确率区分负向与非负向互动窗口，优于仅用谱图和语音情绪概率基线，但效应小、完整模型依赖 YAMNet 计算，尚不能单独触发支持。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.42384"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "QualSense：用智能手表音频从互动检测走向体验质量感知"
paper_digest_original_title: "QualSense: From Detecting Social Interactions to Sensing Social Experience Quality with Smartwatch Audio"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.42384v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.42384v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.42384v1.pdf"
paper_digest_version_manifest_sha256: "1dae0ce38bbc3a77d1b80cd8d9831c54fe1e4330e518299482401edc880720e2"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.model-weights","label":"模型权重"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "QualSense 用手表对数梅尔谱的时序子窗口与 YAMNet 声学上下文，在留一参与者验证中以 66.60% 平衡准确率区分负向与非负向互动窗口，优于仅用谱图和语音情绪概率基线，但效应小、完整模型依赖 YAMNet 计算，尚不能单独触发支持。"
paper_digest_reader_sections: [{"heading":"可观察互动与主观体验之间为何存在传感缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三类声学输入如何合成窗口级负向概率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"子窗口卷积、上下文条件化与时序汇合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"留一参与者隔离、损失权重与阈值选择","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"互动差异、现成模型代理与窗口分类主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时序切分灵敏度与计算代价的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、干预风险与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Virginia, USA"],"name":"Md Sabbir Ahmed"},{"affiliations":["University of Virginia, USA"],"name":"Indrajeet Ghosh"},{"affiliations":["University of Virginia, USA"],"name":"Kaitlyn Dorothy Petz"},{"affiliations":["University of Virginia, USA"],"name":"Alejandro Vistorte Salgado"},{"affiliations":["University of Virginia, USA"],"name":"Noah French"},{"affiliations":["University of Virginia, USA"],"name":"Bethany A. Teachman"},{"affiliations":["University of Virginia, USA"],"name":"Subigya K Nepal"},{"affiliations":["University of Virginia, USA"],"name":"Laura E. Barnes"}]
paper_digest_abstract_sha256: "951401c628ec2bfffb6e0f74606641fce7ddfac232922240e38fd504b256a8ce"
paper_digest_sidecars: {"citation.bib":{"sha256":"75edb609fafd2c3a10611d11dc3cd550afea4a44a5b0d46e07f02307c5424e5b","url":"/audio-research-portal/client/papers/2026-12-30/2612-42384/citation.bib"},"citation.json":{"sha256":"a1e9ae0f4171d06b65fa6230f40febbb1f1655ef7396e0d5b64b4976fe0b2002","url":"/audio-research-portal/client/papers/2026-12-30/2612-42384/citation.json"},"citation.ris":{"sha256":"d2e84ec9c64f14e8fabec6fb828369bcab964d9aec965241e21be2455a9b117c","url":"/audio-research-portal/client/papers/2026-12-30/2612-42384/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ec39bfec2e56faa19d8e3813706c30b943e4d010e7f02d2a35b855d47252f8d8","url":"/audio-research-portal/client/papers/2026-12-30/2612-42384/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2d080afee07a0c0717dd91df000a026b1598eda44647b3115411b8e3564d3663"
paper_digest_api_reader_plan_sha256: "db9a8adb2656ecf21c9f6b133ce3d7ef0a460b975f6db25fc3267673975f97e6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b6e233da08c8b70609fbdd8cb800213d7eb4d1ecd0fb6f2fb46a10e864760ff8"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "761329a92d6b21e099463bab62f26cef1e1d0bd09fffa8bbcb7bc9252f74a7b2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "61caed0aad0128f433135e7314c699a2af904c0993f1b9044d3b56cca25a1713"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8993c0cfc02ea545b31dc09baa6a303bc4784569f624e5418f8dc86bd55e587a"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 QualSense：用智能手表音频从互动检测走向体验质量感知

> 英文题目：*[QualSense: From Detecting Social Interactions to Sensing Social Experience Quality with Smartwatch Audio](https://arxiv.org/abs/2612.42384v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.1/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 6.0/10 | 清晰度 7.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Md Sabbir Ahmed：University of Virginia, USA
- Indrajeet Ghosh：University of Virginia, USA
- Kaitlyn Dorothy Petz：University of Virginia, USA
- Alejandro Vistorte Salgado：University of Virginia, USA
- Noah French：University of Virginia, USA
- Bethany A. Teachman：University of Virginia, USA
- Subigya K Nepal：University of Virginia, USA
- Laura E. Barnes：University of Virginia, USA

## 📌 核心摘要

**问题与瓶颈：** 可穿戴设备已经能够检测是否出现社交互动，却难以判断参与者在互动中获得了怎样的主观体验。负向社交体验可能影响心理健康和后续交往行为，但“听得见的内容”和“模型识别出的情绪”都不等于参与者对整段互动的评价。SocialPulse 约每 1.5 分钟采集一次 15 秒窗长（实际采集 16 秒）的智能手表音频并保存 log-mel。一次互动只有一个参与者评分，而互动中的每个采样窗口都继承该评分。最终评测包含 413 个负向互动窗口和 8,223 个非负向窗口，标签粒度与窗口声学变化并不天然一致。

**核心思路与架构：** QualSense 不把 YAMNet 的声学场景类别或 SER 的情绪类别直接当作互动质量，而是保留 log-mel 作为主信号，并把 YAMNet 预测的语境比例和嵌入作为条件信息。每个窗口被切成若干连续子窗；共享卷积编码器把各子窗压成 16 维声学表示。语境比例与嵌入经投影后生成子窗专属的缩放和平移参数，以特征级线性调制（FiLM）调整声学表示，再加入位置嵌入并由 Transformer 自注意力建模子窗之间的时间关系。全局平均池化后的 16 维窗口表示经过全连接层和 Sigmoid 输出负向互动概率。训练使用 38 折留一参与者交叉验证；标准化、偏置初始化、早停和决策阈值均按折内训练或验证参与者确定。

**主基准与代价：** 在两子窗配置下，完整 QualSense 的敏感度为 66.59%、特异度为 66.61%、BA 为 66.60%，精确度为 93.31%，F1 为 76.14%；以四个 SER 情绪概率训练的逻辑回归基线敏感度为 48.67%、特异度为 67.51%、BA 为 58.09%。完整模型的敏感度比基线高 17.92 个百分点，BA 高 8.51 个百分点，特异度略低。移除 YAMNet 两类条件信息后，仅 log-mel 模型的 BA 降至 62.75%；完整下游模型有 20,553 个参数，而仅 log-mel 的下游模型有 3,161 个参数，论文报告后者减少 84.62%，但完整流水线还须运行约 3.7 百万参数的 YAMNet。时间子窗分析中，单子窗配置的敏感度为 64.65%，十子窗配置达到 68.77%，提升 4.12 个百分点；两子窗的 BA 最高。

**适用边界：** YAMNet 在负向和非负向窗口中均把超过 95% 的窗口判为 Speech；复现的 SER 模型在负向窗口中仍有 57.87% 被判为 Happy，非负向窗口为 62.02%。这些结果说明通用音频或情绪标签不能直接替代参与者的互动质量评价。结论目前只适用于 38 名以大学生为主的参与者、120 个参与者日和三阶段观察，不能外推为临床筛查；QualSense 尚未在手表上运行，也未测量端到端延迟、内存或能耗。阅读时应重点核对整段互动标签向所有窗口的继承、窗口之间不独立性、折内阈值与全局超参数选择，以及按类别支持度加权的精确度和 F1 的解释范围。

## 🔗 开源与复现资源

- 第三方资源：<https://zenodo.org/records/22687533> — 链接可访问（HTTP 200）

- 第三方资源：<https://zenodo.org/records/22654440> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 可观察互动与主观体验之间为何存在传感缺口

社会互动传感早期主要回答“是否发生”：邻近、说话声、活动量或手表音频都能提示一次面对面交谈。QualSense 把目标推进到参与者自己报告的负向体验，即冲突、拒绝、被排斥或尴尬等主观评价。同一场交谈对 2 名当事人的意义可能不同，因此负向互动属于参与者对互动的评价，旁观者标注提供的是外部观察。这个转向要求数据把传感窗口与参与者自己的互动评分在时间上对齐。

现成模型提供另一类信息。通用声音模型描述“正在发生什么声音”，语音情绪模型描述“表达出什么情绪”，二者与“这个人如何体验这次互动” 属于不同构念。一个人可能表达愤怒或悲伤，同时把整场交谈评为中性或正向；微妙的拒绝或不适也可能只伴随有限负向语音，却让参与者评价为负向。胸戴传感器的压力反应同样与负向社会体验存在差别，消费级智能手表在清醒日常互动中可获得的连续同类呼吸信号也有限。这些区别构成了研究动机。

数据条件进一步收紧问题。SocialPulse 在 Samsung Galaxy Watch 上以 16 kHz 采样，约每 1.5 分钟采集一次，每次配置采集 16 秒、按预期的 15 秒窗口分析；原始波形只短暂用于设备端处理，随后删除，保存内容为对数梅尔谱图。QualSense 因而围绕抽样声学表示及其推断出的声学上下文展开分析；原话、说话人轮次和完整会话未保留。这一设计降低了原始录音暴露，也意味着互动之间和句子之间的重要事件可能落在采样间隔之外。

研究纳入 38 名参与者、120 个参与者日、1,241 次有评分的互动。参与者把整次互动标为正向、中性、负向或不确定，QualSense 把负向记为类别 1，中性或正向合并为非负向类别 0；互动期间的每个合格 15 秒窗口继承同一个互动级标签。若负向体验只源于交谈中一个短暂片段，前后普通窗口也会带上负向标签，窗级音频与互动级标签之间因此可能出现错位。最终合格窗口包含 413 个负向与 8,223 个非负向样本，负向占 4.78%，同一互动或同一参与者又会产生多个相关窗口。

### 三类声学输入如何合成窗口级负向概率

QualSense 的输入是设备端生成的对数梅尔频谱。预处理沿用 YAMNet 的特征参数：25 ms 分析窗、10 ms 步长、64 个梅尔频带，再做对数压缩。原文保留 ≥1,584 个时间帧的窗口，约对应 15.84 秒；少于 1,584 帧的窗口被排除，占全部窗口的 0.45%。帧率换算示例中，1 秒音频按 10 ms 步长约得到 100 × 64 的谱图；该示例只说明帧率关系，原文实际送入模型的是满足 1,584 帧门限的 15.84 秒合格窗口。

模型保留 3 条互补信息源。第一条是任务输入的对数梅尔频谱，提供细粒度时频变化；第二条是 YAMNet 每 0.48 s 给出的 521 类声学上下文预测，汇总为各子窗口内的类别比例；第三条是 YAMNet 分类层之前的 1,024 维嵌入，汇总为各子窗口的声学嵌入。对数梅尔分支先切成若干连续子窗口，由共享卷积神经网络（CNN）独立编码，随后与 YAMNet 两路信息按相同子窗口对齐并做特征级调制，再交给 Transformer 建模子窗口之间的关系，最后由 Sigmoid 输出窗口属于负向互动的概率。

与直接把 YAMNet 最高类别当作质量代理的做法相比，QualSense 把其类别比例和内部嵌入作为辅助条件；与四类情绪概率逻辑回归基线相比，它保留细粒度谱图和窗内时序，四分数基线则把信息压缩到情绪概率。下面的架构图概括三类输入、共享子窗口编码、上下文调制、时序建模和分类头的连接关系。沿上面的对数梅尔分支可追踪局部谱形如何变成声学向量，沿下面的 YAMNet 分支可看预测类别比例与嵌入如何生成调制参数，两路汇合后得到负向概率。

![原论文 Figure 3：Overview of the architecture of the model to predict interaction quality.](/audio-research-portal/images/papers/2612.42384/figure-3-7e2161f6ee4bf86f.png)

*论文图 3：QualSense 下游模型结构：对数梅尔子窗编码、YAMNet 上下文调制、时序建模与负向概率输出（原论文 Figure 3）。*

该结构的上路把对数梅尔频谱送入共享卷积编码器；下路把 YAMNet 的上下文比例与嵌入拼成条件向量，生成缩放与平移参数后作用于声学表示；两路在调制节点汇合，再经位置嵌入、Transformer、全局平均池化和全连接头输出负向概率。整个流程属于判别式前馈模型，推理对应一次前向计算。

#### 合格窗口与三路特征的尺寸

以主结果采用的两个子窗口设置为例，一个 1,584 × 64 的合格窗口先按训练参与者统计量标准化，再等分为两个 792 × 64 的子窗口，并为每个子窗口补一个单通道维，形成 792 × 64 × 1 的输入。全窗约有 33 个 YAMNet 输出，按输出时间戳分配到两个子窗口；若切分数为 \(n\)，每个子窗口得到一个 11 维类别比例向量和一个 1,024 维平均嵌入。模型采用连续谱图和 YAMNet 特征，围绕时间—频率表示与预训练声学表示建模。

为让不同 \(n\) 的比较使用同一批窗口，原文先执行 ≥1,584 帧入选检查，再取不超过 1,584 且能被 \(n\) 整除的最长前导帧序列。两个子窗口时正好用满 1,584 帧；十个子窗口时用 1,580 帧，每个 158 × 64；11 个子窗口时用满 1,584 帧，每个 144 × 64。初始配置取 \(n=11\)，理由是每窗约 33 个 YAMNet 输出，11 段约对应每段三个输出；灵敏度分析随后比较各切分数。

### 子窗口卷积、上下文条件化与时序汇合

#### 共享卷积与 YAMNet 条件向量

以两个子窗口的样本为例，标准化后的 792 × 64 子窗口沿通道维作为单通道时频谱。共享卷积编码器依次使用三个 3 × 3 卷积层，各层保持时间—频率尺寸不变，滤波器数依次为 4、8、8；每个卷积后接 ReLU 激活与批归一化。卷积输出经全局平均池化压成 8 维向量，再由 16 单元全连接层得到 \(a_i\in\mathbb{R}^{16}\)。同一个编码器对每个子窗口复用权重，因此 \(n\) 个子窗口形成有序序列 \((a_1,\ldots,a_n)\)，既保留局部谱形，又让不同时间位置的声学编码处于同一空间。

YAMNet 分支在每一折只用训练参与者确定预测最频繁的 10 个上下文，其余全部归为其他类，形成固定的 11 类词表；词表及顺序再固定用于验证和测试，以防信息泄漏。对每个子窗口，按 YAMNet 时间戳统计落在其中的预测类别比例，得到 11 维向量；同时把落在其中的 1,024 维嵌入取平均，用训练参与者的统计量单独标准化，再经 16 单元 ReLU 全连接层投影成 16 维。两者拼接为 27 维条件向量。参与者的上下文正误评价留在规则挖掘分析中，预测模型输入采用全部 YAMNet 预测，包括参与者评为错误的类别，因为这些预测仍反映 YAMNet 对声学输入的响应模式。

条件向量再经 16 单元 ReLU 全连接层生成每个子窗口专属的缩放参数 \(\gamma_i\) 和平移参数 \(\beta_i\)，二者各为 16 维，并与声学表示 \(a_i\) 同形。特征级线性调制（FiLM）写为 \((1+\gamma_i)\odot a_i+\beta_i\)，其中 \(\odot\) 是逐元素乘法。前面的“1 加” 保留原始声学信号的旁路，\(\gamma_i\) 调整各维增益，\(\beta_i\) 加上下文相关偏置；输出 \(\tilde a_i\) 仍为 16 维，却同时携带当前声学谱形和该子窗口的声学上下文。

#### 位置信息、时序建模与输出头

每个 \(\tilde a_i\) 加一个可学习的 16 维位置嵌入，使模型区分不同时间位置。得到的 \(n × 16\) 序列送入一个 Transformer 块，以自注意力计算不同子窗口之间的关系；原文披露到“一个 Transformer 块”，层内注意力头数、前馈宽度或更细的归一化设置留待补充。随后沿子窗口维做全局平均池化，把序列压成一个 16 维全窗表示；再经 16 单元 ReLU 全连接层、丢弃率 0.1 的随机丢弃和单单元 Sigmoid 层，得到负向类别概率 \(P(1)\)。

这一路采用判别式前馈流程：训练时概率与互动继承标签计算损失，梯度反向更新卷积编码器、YAMNet 条件投影、FiLM 参数生成器、位置嵌入、Transformer 与分类头；推理时只需一次前向计算，然后按折内验证集选出的阈值把概率二值化。原文将 YAMNet 作为预训练特征来源，完整链路参数统计也把约 3,700,000 个参数的 YAMNet 与 20,553 个参数的下游 QualSense 分开列出。

### 留一参与者隔离、损失权重与阈值选择

#### 折内划分与类别加权

评价采用 38 折留一参与者交叉验证（LOPOCV）：每折固定 1 名参与者作测试，再在余下 37 名中选 2 名作验证，剩下 35 名训练。验证参与者对的选择条件是：这 2 人负向窗口占比与 35 人训练集占比之差的绝对值 ≤ 训练集占比的 5%；满足条件者中再选负向窗口数最多的一对。对数梅尔标准化统计、10 类高频上下文词表、YAMNet 嵌入标准化统计、模型拟合、早停和决策阈值都只来自该折的训练或验证参与者，留出测试者仅用于最终评估。

因为负向窗口只占约 4.78%，最终 Sigmoid 单元的偏置在训练开始时用训练窗口计数初始化：\(b_0=\log(N_1/N_0)\)，其中 \(N_1\)、\(N_0\) 分别是训练集负向与非负向窗口数。这样初始概率等于训练集负向占比。损失为类别加权二元焦点损失，逆频率权重让两类在焦点调制前获得相等的名义总权重，焦点因子再降低已分类良好样本的贡献。优化器为 AdamW，解耦权重衰减为 \(10^{-4}\)；网格比较批大小 64、128、192 与学习率 \(10^{-2}\)、\(10^{-3}\)、\(10^{-4}\)，主结果采用批大小 128、学习率 \(10^{-4}\)。

#### 阈值、指标口径与部署边界

每折最多训练 50 轮，以验证损失早停，耐心为 10 轮，并恢复验证损失最小的权重；焦点损失的具体聚焦指数、权重公式与阈值数值在原文所给内容中留待补充。训练完成后，在 2 名验证参与者合并的窗口上选择使负向类 F1 最大的决策阈值，再固定用于该折测试者。灵敏度是负向类召回率，特异度是非负向类召回率，平衡准确率是二者算术平均；精确率与 F1 则按两类在评测集中的样本数量加权，因此多数类会主导该值。

这里需要区分两种平均口径。QualSense 表中的 8,636 个窗口是把 38 折各自留出测试窗口合并后计算的，平衡准确率对负向与非负向两类等权，计算过程采用跨折合并窗口；逐参与者等权平均属于另一口径。精确率和 F1 又按样本数加权。另在前文复现语音情绪模型时，67.45% 是对愤怒、快乐、悲伤与中性四类灵敏度做的宏平均，每类等权，这与 QualSense 的窗口合并口径不同。原文报告的是合并窗口结果，逐参与者方差、置信区间或显著性检验留待后续；评估时需保留窗口来自重复参与者与互动的相关性，8,636 代表窗口总数。

推理部署方面，QualSense 沿用 SocialPulse 的 TensorFlow 与 Keras 生态，可走 TensorFlow Lite 转换路径，本研究完成的是交叉验证评估。已有先例是 SocialPulse 的完整链路连同 YAMNet 在 Samsung Galaxy Watch 上按设定占空比运行约 10 小时。QualSense 的实时率（RTF）、单窗延迟、首次可行动提示时延（TTFA）、吞吐、内存或显存数值在原文所给内容中留待补充，这些指标需由实际端侧测量给出。

### 互动差异、现成模型代理与窗口分类主结果

结果部分先看参与者报告与规则模式，再看现成模型代理，最后集中比较分类性能。分类比较固定同一批 8,636 个跨折留出窗口、同一 LOPOCV 与同一验证选阈值流程；对数梅尔标准化词表、YAMNet 上下文词表和嵌入统计均在折内训练参与者上确定，情绪概率逻辑回归基线也按同样折划分与阈值选择。

#### 互动特征、上下文可靠性与规则模式

保留的 1,241 次互动含 11.3 小时负向与 208.15 小时非负向；负向互动共 69 次，由 38 人中的 19 人报告。负向更常见 2 人场景（73.91% 对 63.57%），3 人以上较少（15.94% 对 20.36%），面对面略低（79.71% 对 83.08%），混合模式略高（4.35% 对 1.80%），虚拟模式接近；中位时长同为 3.27 分钟，负向第三四分位数为 8.15 分钟，低于非负向的 10.77 分钟。这些差异说明负向互动在可观察结构上与普通互动相近，人数、模式或时长提供的区分信息有限。

声学上下文的参与者核验共 2,591 条，排除 56 条不确定后有 70.30%（1,782/2,535）正确。规则挖掘保留认可率 > 50% 且互动期间最频繁的四个上下文：语音、静默、音乐、室内小房间。连续特征按分位数分为低、中、高三档；支持度是同时含前提与结果的窗口占比，置信度是前提窗口中的结果占比，提升度是置信度除以结果总体占比。负向占 4.78%，故置信度 0.09 对应的提升度约 \(0.09/0.0478\approx1.88\)；非负向占 95.22%，置信度 0.96 的提升度约为 \(0.96/0.9522\approx1.01\)，解读时需结合提升度。

窗口内负向规则反复组合高谱平坦度标准差与低平均声级。在比较负向支持数 ≥100、≥150、≥200 个窗口后，窗口内规则采用 ≥100 个负向窗口；非负向规则另要求全局支持度 ≥0.10。最具体的高提升组合还要求音乐缺席，覆盖 139 个窗口，支持度 0.02、置信度 0.11、提升度 2.22；仅高谱平坦度标准差与低平均声级时为 148 个窗口、置信度 0.10、提升度 2.10。谱平坦度衡量频谱偏噪声还是偏纯音，其标准差高表示窗内波动强。

跨窗口分析只含 ≥2 个合格窗口的 901 次互动，其中负向 52 次、非负向 849 次；最小支持数取 ≥15 次负向互动后，最高提升负向规则为语音占比与平均声级均高变化，覆盖 16 次互动，置信度 0.13、提升度 2.24。负向互动更多出现语音、谱平坦度、声级和上下文的较大变化，非负向多较稳定，音乐类出现高变化，构成例外；这里的高、中、低指相邻窗口间变化档位，与单窗静态水平区分。52 次负向互动的样本限制使原文把跨窗不稳定性视为初步解释。

#### 现成声音与情绪模型的代理表现

先检验能否把 YAMNet 的类别预测直接当作互动质量代理。原文在每个窗口内对 YAMNet 的 521 类分数按时间求平均，取均值最高的类别，再比较 413 个负向窗口与 8,223 个非负向窗口。下面的横向条形图分别给出负向与非负向窗口中各类别的占比，横轴在 12% 与 100% 之间截断。

![原论文 Figure 6：Distribution of YAMNet-predicted classes across negative and non-negative interaction windows.](/audio-research-portal/images/papers/2612.42384/figure-6-0b9c45cc8748d527.png)

*论文图 6：YAMNet 对负向与非负向互动窗口的预测声音类别分布（原论文 Figure 6）。*

负向窗口中语音被分给 405 个，占 98.06%；静默 5 个占 1.21%，室内小房间 2 个占 0.48%，笑声 1 个占 0.24%，音乐为 0.00%。非负向窗口中语音为 7,880 个占 95.83%，静默 114 个占 1.39%，音乐 104 个占 1.26%，室内小房间 46 个占 0.56%。两类的语音都超过 95%，YAMNet 能指出“有说话声”，对互动体验的区分信息有限；其类别体系围绕声音类型，缺少互动好坏的专门类别，这个结果说明其类别输出作为直接质量代理的证据有限，其内部嵌入仍可作为特征。

语音情绪模型先需复现。原文在 RAVDESS 上用 24 折留一参与者交叉验证，复现模型得到四类宏平均灵敏度 67.45%，原研究为 71.1%；愤怒、快乐、悲伤、中性的类别灵敏度为 87.50%、71.35%、69.27%、41.67%，原研究分别为 85.4%、72.9%、72.9%、53.1%，最大差异在本来就最弱的中性类。随后把每个 15 秒 QualSense 窗口切成四个子窗，平均四类情绪概率后取最高类，再比较窗口分布；下面的热图给出两类窗口的预测情绪占比与计数。

![原论文 Figure 7：Distribution of speech-emotion model predictions across negative and non-negative interaction…](/audio-research-portal/images/papers/2612.42384/figure-7-944424477388349c.png)

*论文图 7：情绪识别模型对负向与非负向互动窗口的预测情绪分布（原论文 Figure 7）。*

负向窗口中快乐占 57.87%（239 个）、悲伤 31.48%（130 个）、愤怒 10.65%（44 个）、中性 0.00%（0 个）；非负向为快乐 62.02%（5,100 个）、悲伤 23.79%（1,956 个）、愤怒 14.18%（1,166 个）、中性 0.01%（1 个）。悲伤在负向高 7.69 个百分点，快乐低 4.15 个百分点，愤怒低 3.53 个百分点；负向窗口仍有超过一半被判为快乐。这里的快乐是模型对外显语音情绪的预测，与互动体验积极属于不同层面；整次互动只评一次、情绪模型逐窗运行，窗口级情绪真值缺失，因此这些差异同时包含模型域差异与互动内真实情绪波动。

#### 分类主结果与输入消融对照

训练与阈值规则固定后，在同样 8,636 个留出窗口上比较仅对数梅尔、只加上下文比例、只加嵌入、三者全用四个 QualSense 变体，以及用四类情绪概率训练的逻辑回归基线；各率值均按百分数理解，表中的样本数一列是窗口数。表内保留精确率、灵敏度、特异度、平衡准确率与 F1 列；下面的比较聚焦灵敏度、特异度与平衡准确率，F1 列数值按原论文 Table 3 随表列出。

| Condition | N samples | Precision | Sensitivity | Specificity | BA | F1 |
| --- | --- | --- | --- | --- | --- | --- |
| Log_mel | 8636 | 92.88 | 64.65 | 60.84 | 62.75 | 71.90 |
| Log_mel_&_context | 8636 | 92.97 | 65.62 | 61.07 | 63.35 | 72.11 |
| Log_mel_&_embeddings | 8636 | 93.01 | 63.68 | 64.79 | 64.24 | 74.76 |
| Full model | 8636 | 93.31 | 66.59 | 66.61 | 66.60 | 76.14 |
| Emotion baseline [65] | 8636 | 92.05 | 48.67 | 67.51 | 58.09 | 76.17 |

四个 QualSense 变体中，完整模型灵敏度 66.59%、特异度 66.61%、平衡准确率 66.60%，均高于仅对数梅尔的 64.65%、60.84%、62.75%。只加 YAMNet 上下文比例时三项为 65.62%、61.07%、63.35%；只加 YAMNet 嵌入时为 63.68%、64.79%、64.24%。上下文比例版本比嵌入版本灵敏度高 1.94 个百分点，特异度低 3.72 个百分点，显示两类条件信息侧重不同。

完整模型相对仅对数梅尔把灵敏度提高 1.94 个百分点、特异度提高 5.77 个百分点、平衡准确率提高 3.85 个百分点，说明 YAMNet 两路信息在专门的体验质量训练中仍有作用。与情绪概率逻辑回归基线相比，完整模型灵敏度高 17.92 个百分点、平衡准确率高 8.51 个百分点，特异度低 0.90 个百分点；基线特异度 67.51% 高于表中所有 QualSense 变体，因此完整模型的优势集中在灵敏度与平衡准确率。

表中“精确率” 是两类按样本数量加权后的平均值，受占 95.22% 的非负向类影响；解读时应结合类别权重。原文设计部分明确提醒，负向窗口稀少，模型标出的窗口中负向占比有限，因此应以平衡准确率和两类误差为准，约 93% 的加权精确率适合作为整体加权指标来理解。66.60% 的平衡准确率表明，在该留出方案下模型高于随机，距离单窗触发干预仍有明显差距。

### 时序切分灵敏度与计算代价的取舍

时序子窗口数也是设计变量。原文初始按 YAMNet 节奏取 \(n=11\)，平衡准确率 65.41%；随后比较不同切分。两个子窗口取得最高平衡准确率 66.60%，对应灵敏度 66.59%、特异度 66.61%；一个子窗口灵敏度 64.65%。十个子窗口把灵敏度提高到 68.77%，比一个子窗口高 4.12 个百分点，平衡准确率 65.62%，低于两个子窗口的 66.60%。所有 \(n>1\) 的配置灵敏度都高于单子窗口，增益集中在几个百分点。下面的曲线按子窗口数同时展示精确率、召回率即负向灵敏度、特异度、平衡准确率和 F1，点划框标出两个子窗口，实线框标出十个子窗口。

![原论文 Figure 8：Model performance across different numbers of temporal sub-windows for classifying windows from…](/audio-research-portal/images/papers/2612.42384/figure-8-6675f0324c4bfda9.png)

*论文图 8：不同时序子窗口数下精确率、召回率、特异度、平衡准确率与 F1 的变化（原论文 Figure 8）。*

曲线横轴为子窗口数，纵轴为性能百分数；图例中的召回率对应负向灵敏度。精确率曲线全程约在 92% 至 94%，主要变化来自灵敏度与特异度的交换。两个子窗口处平衡准确率最高；四个子窗口处特异度约 60.51%、平衡准确率约 62.94%，显示切分更细时指标存在非单调波动；十个子窗口召回率最高，特异度约 62.47%，低于两个子窗口。选型同时考虑特异度与平衡准确率，因此主表采用两个子窗口。

计算代价随输入源显著变化。仅对数梅尔的下游模型为 3,161 个参数，比完整下游模型 20,553 个少 84.62%，平衡准确率却从 66.60% 降到 62.75%；完整模型还需约 3,700,000 个参数的 YAMNet 提供上下文与嵌入。对数梅尔提取是固定信号处理，可独立于 YAMNet 学习权重实现，因此低资源场景可走轻量链路，重准确率场景保留完整链路。原文给出参数规模与平衡准确率；手表端 QualSense 的实际耗电、时延或内存仍需实测，参数规模可提示轻量路径的潜力。

### 证据边界、干预风险与复现前提

#### 样本、标签与隐私边界

样本与时间覆盖限制了外推。38 名参与者主要来自大学，120 个参与者日平均每人约 3 天，只有 19 人贡献 69 次负向互动，跨窗口分析进一步只剩 52 次负向互动；每次只采样约 15 秒、约每 1.5 分钟才采样一次，采样间隔中的事件会被漏掉，也让同一互动是否出现某个声学片段带有偶然性。原文没有记录参与者为何把互动评为负向，冲突、拒绝、尴尬等可能具有不同声学模式；跨文化、临床人群和更高冲突环境均待验证。

标签和信号粒度也限制解释强度。一次互动只获得一个整体评价，却继承给所有 15 秒窗口；模型输入缺少说话人分离信息，谁在何时说话未进入特征，原话或语言内容同样未保留，可用输入限于合成谱图和 YAMNet 输出。原始波形虽未保留，原文仍提醒对数梅尔表示可被反演为语音，而且对话中的其他人没有同意被感知；因此“隐私保护” 来自数据最小化与访问限制，难以作为不可逆匿名化的保证。

#### 部署与复现前提

统计证据仍是小效应的可行性结果。原文报告合并窗口结果，逐参与者方差、置信区间或显著性检验留待后续；测试窗口共享参与者和互动，存在相关性，8,636 代表窗口总数。跨窗解释基于 52 次负向互动，原文将其视为最可能的初步解释。现有模型代理的解释也受口径限制：YAMNet 类别描述声音类型，人工核验覆盖部分预测；情绪模型在演员语音上训练，窗口级体验情绪真值缺失，因此分布差异同时包含模型域差异与互动内真实波动。

66.60% 的平衡准确率提示系统把单窗预测作为线索，支持动作宜跨整次互动累积多个被标窗口，并在自然停顿后再考虑提示。负向窗口稀少，被标记窗口中的负向占比有限；原文建议先询问佩戴者“刚才那次怎么样” 并把回答作为校正，同时建立个人基线、默认保持安静。原文设想图里的支持提示属于设想，功能实现与效果验证留待后续；支持接受度、效果改善与高冲突情境下的调整均待实验评估。

论文表示会提供去标识的派生对数梅尔、互动标注、预处理与分析代码以及训练模型权重；原始音频在采集时未保留，因此可提供材料限于派生表示与标注。原文列出两个 Zenodo 链接；来源证据将二者登记为第三方资源，本次访问状态可达。该状态说明链接可访问，作者代码、权重或其他材料的公开范围、完整性、说明文档覆盖和直接运行条件仍需进一步确认。复现还需注意训练折内统计、上下文词表、早停和验证阈值严格只用于训练或验证参与者；训练硬件、Transformer 细节、焦点损失聚焦指数与阈值数值在原文所给内容中留待补充，复现应以已披露配置为准，缺失项需标注。

QualSense 将目标从“是否有人交谈” 推进到“参与者是否觉得这段互动负向”，并显示专用模型能从声学变化与上下文中提取少量额外信息；其现实定位是研究与筛查线索，自动干预仍需后续验证。现成声音或情绪模型更适合提供上下文表征，体验判断需结合参与者反馈与专用模型；更轻量实现、更多负向样本、更长历史和生理行为信号，是走向可靠部署前仍需补齐的证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz；约每 1.5 分钟采集一次，每次配置采集 16 秒并按预期 15 秒窗口分析，保留 ≥1,584 个时间帧（约 15.84 秒）的窗口；设备端以 25 ms 分析窗、10 ms 步长、64 个梅尔频带和对数压缩生成对数梅尔谱图；YAMNet 输出间隔 0.48 s。原文未披露 QualSense 的实时率（RTF）、单窗时延或前瞻窗口。
- **训练与评测数据**：QualSense 使用 SocialPulse 的 38 名参与者、120 个参与者日、超过 900 小时传感数据，最终保留 1,241 次互动与 8,636 个合格窗口（负向 413 个、非负向 8,223 个）；采用 38 折留一参与者交叉验证，每折用 35 人训练、2 人验证、1 人测试。复现的语音情绪模型另在 RAVDESS 上以 24 折留一参与者交叉验证训练，再应用于 QualSense。
- **算力与训练耗时**：原文未披露训练 QualSense 或复现语音情绪模型所用的 GPU、CPU、TPU 型号、数量、训练步数与耗时。QualSense 未在本研究部署到手表；只有 SocialPulse 的完整传感链路连同 YAMNet 曾在 Samsung Galaxy Watch 上按设定占空比运行约 10 小时。
- **核心超参数与配置**：优化器 AdamW，解耦权重衰减 \(10^{-4}\)；主结果批大小 128、学习率 \(10^{-4}\)，由批大小 64、128、192 与学习率 \(10^{-2}\)、\(10^{-3}\)、\(10^{-4}\) 网格比较选出；最多 50 轮，验证损失早停耐心 10；类别加权二元焦点损失使用训练集逆频率权重；初始偏置按训练负向与非负向窗口计数设置；主分类模型取 2 个子窗口，初始配置为 11 个子窗口。原文未披露焦点损失聚焦指数、Transformer 注意力头数与决策阈值具体值。
- **推理速度与部署开销**：QualSense 下游模型参数量 20,553；仅用对数梅尔的消融模型参数量 3,161，减少 84.62%；完整输入链路另需约 3,700,000 个参数的 YAMNet。原文未披露 QualSense 的实时率（RTF）、单窗时延、首次可行动提示时延（TTFA）、吞吐、内存或显存；手表端仅有 SocialPulse 约 10 小时运行先例，不能据此给出 QualSense 实际时延。
- **开源产物与协议状态**：论文称公开去标识的派生对数梅尔数据、互动标注、预处理与分析代码及训练权重，原始音频因未保留而不可得。原文给出 Zenodo 记录 22687533（代码）与 22654440（数据与模型），目前链接均可访问；资源被标为第三方，因此只确认链接可达，不认定作者官方托管。所给材料未说明代码与权重是否完整、说明文档覆盖范围以及能否直接运行。
- **附录与补充材料要点**：所给材料未见附录；正文提及补充材料含人口统计、超参数组合及不同支持度阈值下的规则结果，但本轮没有附录表行与图，不能据此补写具体数值。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.42384v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在 38 名参与者的 1,241 次自然场景互动和 8,636 个窗口上采用留一参与者 38 折协议，并让测试参与者不参与训练、早停和阈值选择，外部效度设计基础较扎实。

- 核心优势：完整 QualSense 相对 SER 逻辑回归的敏感度 66.59% 对 48.67% 且 BA 为 66.60% 对 58.09%，胜出；但特异度 66.61% 略低于基线的 67.51%，不能宣称全指标领先。

- 核心优势：直接组件消融显示完整模型 BA 66.60% 高于仅 log-mel 的 62.75%、仅语境比例的 63.35% 和仅 YAMNet 嵌入的 64.24%，支持三路信息整合的有效性并展示两类条件信息的取舍。

- 主要短板：整段互动的一次评分被赋给该互动内全部约 15 秒窗口，且 413 个负向窗口仅来自 19 名参与者；主要指标按窗口汇总，未报告按参与者或互动的结果、置信区间和显著性检验。

- 主要短板：完整模型、子窗数、学习率及关联规则均在或参照同一套留一参与者结果选择，未用独立嵌套验证、多重比较校正或重采样稳定性分析控制选择性乐观。

- 主要短板：QualSense 尚未在手表上运行，也未实测端到端延迟、内存或能耗；现有结果也未验证单窗口预测可直接触发支持或带来实际干预效益。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
