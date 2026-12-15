---
title: "Variable-Length Audio Fingerprinting"
date: 2026-12-15
draft: false
description: "固定切分切断语义并错位失真的问题由谱熵变长切分与双注意力指纹解决主证据是三数据集广告检出与目标检索均居首代价是单段推理增至 78.2 ms 与阈值调参开销"
tags: ["对比学习", "Transformer", "音频检索", "音频指纹"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "变长切分如何让音频指纹对齐语义并抗住失真"
paper_digest_original_title: "Variable-Length Audio Fingerprinting"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836142"
paper_digest_workbench_source_sha256: "6c47f225e5235060e1524df20793ad5ae1335fd74ae1b4beccbc1aefe1b436c1"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836142"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2603.23947v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频指纹"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "固定切分切断语义并错位失真的问题由谱熵变长切分与双注意力指纹解决主证据是三数据集广告检出与目标检索均居首代价是单段推理增至 78.2 ms 与阈值调参开销"
paper_digest_reader_sections: [{"heading":"固定切分切断语义边界并错位失真对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双注意力骨干把变长帧压成单一归一化指纹","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"谱熵窗口以分数阈值决定变长边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"广告检出与目标检索的主结果与公平前提","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"注意力阈值与增强方式的隔离效果","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界域外表现与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Dolby Laboratories, Atlanta, USA"],"name":"Hongjie Chen"},{"affiliations":["The University of New South Wales, Sydney, Australia"],"name":"Hanyu Meng"},{"affiliations":["University of Illinois, Urbana-Champaign, Champaign, USA"],"name":"Huimin Zeng"},{"affiliations":["Adobe Research, San Jose, USA"],"name":"Ryan Rossi"},{"affiliations":["Dolby Laboratories, San Francisco, USA"],"name":"Lie Lu"},{"affiliations":["Dolby Laboratories, Atlanta, USA"],"name":"Joshua Kimball"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"0fbff7027df1d56b83536872ce9e77f8019e6462068dd25bc329b27008a8c321","url":"/audio-research-portal/client/papers/2026-12-15/conference-1f25b98458a92c405cc03b2e/citation.bib"},"citation.json":{"sha256":"9282dd52368b1d1e939f4893a76e1a135043ddb15b0127003c3a48d587122cdc","url":"/audio-research-portal/client/papers/2026-12-15/conference-1f25b98458a92c405cc03b2e/citation.json"},"citation.ris":{"sha256":"9e505e7d0d38cdeb324d3d1e1cdeb4b9dc49f0b8e6042da55abdf37a0079d422","url":"/audio-research-portal/client/papers/2026-12-15/conference-1f25b98458a92c405cc03b2e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e8946e4d93d0bfb64b8102cae373a40b1c6a7e0dea14ead781dc428f20014b25","url":"/audio-research-portal/client/papers/2026-12-15/conference-1f25b98458a92c405cc03b2e/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836142"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836142"
paper_digest_conference_doi: "10.1145/3767308.3836142"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836142"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2603.23947v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2e1982e06755d248d625069a2366ec6305d3170b8b2b81b51dcbbf630287b1e6"
paper_digest_api_reader_plan_sha256: "d2700e1c79ed911c2d8127518c9aabf0ba3fa9c16db061c45f39a7d86f0cfc74"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b448ef20849340f14ce5ad5b31124a23a321112f667da1faf9dd5d9b7a7fb3e3"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "97c03ec87ad0aeae77d27958fd3b1ddb1004d3cd1cac23800eb0a89529693098"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1bb5ff4b917cbc24acb853e418ff2142eb7854df5913531de11f1bcb63077df1"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c95c4f52a3ad67b9cb19023d296213282b5228c644748fea0c4af8d9e4b892ed"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.fingerprinting","label":"音频指纹"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 变长切分如何让音频指纹对齐语义并抗住失真

> 英文题目：*Variable-Length Audio Fingerprinting*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836142`
> DOI：`10.1145/3767308.3836142`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836142) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.23947v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)；[音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Hongjie Chen：Dolby Laboratories, Atlanta, USA
- Hanyu Meng：The University of New South Wales, Sydney, Australia
- Huimin Zeng：University of Illinois, Urbana-Champaign, Champaign, USA
- Ryan Rossi：Adobe Research, San Jose, USA
- Lie Lu：Dolby Laboratories, San Francisco, USA
- Joshua Kimball：Dolby Laboratories, Atlanta, USA

## 📌 核心摘要

**问题与瓶颈：** 音频指纹的作用是将音频信号映射为低维紧凑表示，使失真版本仍能通过相似指纹回溯原录音，支撑广播监测中的广告核验与去重等检索应用。现有深度方法固定切分1秒窗口与0.5秒跳长，常把词、乐句或语义单元拦腰切断，也会纳入纯静音或无关片段造成冗余计算。时间拉伸等失真会改变时长与对齐，使固定切分在查询与库之间无法逐段精确对应。更根本的困难在于表示模型只为固定长度设计，无法直接消费帧数可变的谱图并输出统一维度指纹，因而不能简单替换切分策略。

**核心思路与方法架构：** 与固定长卷积基线NAFP相比，VLAFP的增量是引入可变长双注意力与基于谱熵的变长切分，使训练与测试均可输入任意时长片段。沿一条1秒、8000 Hz单声道样本追踪，波形先经短时傅里叶变换与256个梅尔滤波器组变为谱图A，维度为T行256列，其中T随样本数n变化，1秒约30帧。线性层把频带映射到256维初始嵌入，再经L = 4个块交替做帧间自注意力与帧到片段交叉注意力，前者保持T长度并融合上下文，后者以H = 8个片段嵌入为查询、以帧嵌入为键值把T帧压缩为8个片段表示。最终对8个片段表示做均值池化并做L2归一化，得到256维指纹z，直接决定下游内积检索得分。训练采用有监督对比学习，以点积相似度除以温度系数τ = 0.05构造目标，推理在商业广播检索中仍用内积加阈值判定，在虚拟目标检索中则用多数投票把多个片段命中融合为音频级判定，两处相似度分工不同。切分依据谱熵窗口均值与标准差计算新帧z分数，当z分数≤θ时扩窗，当z分数>θ或达到Tmax = 5秒时封段，Tmin = 0.5秒保底，θ = 0恰退化为0.5秒固定切分，θ = +∞恰退化为5秒固定切分。

**关键实验与核心代价：** 在商业广播检索的FMA子集上，VLAFP的F1为75.19%，高于NAFP的69.55%，其精确率为81.00%，同样高于NAFP的75.84%。同一任务的LibriSpeech子集上，VLAFP的精确率、召回率与F1为50.19%、44.06%与46.93%，分别高于NAFP的44.74%、33.37%与38.23%。在虚拟目标检索的FMA库上，1秒查询的Top-1命中率为VLAFP 59.55，高于NAFP 53.85，10秒查询时两者为99.20与99.15，差距收窄。消融显示去掉自注意力后FMA的F1从75.19%变为64.47%，去掉交叉注意力后变为70.73%，1秒查询命中率则分别从59.55变为51.90与51.35。代价方面VLAFP参数量为12.2 M，小于NAFP的16.9 M，单轮训练耗时为773.9秒/轮，短于NAFP的1186.6秒/轮，但单段推理为78.2 ms/段，长于NAFP的22.8 ms/段，仍小于500 ms的最小分段时长。全文无人工主观听测，仅用精确率、召回率、F1与Top-1命中率等检索指标报告，未涉及MOS与UTMOS/DNSMOS等感知代理指标。

**适用边界与深读导览：** 上述结论成立于合成失真链为时间拉伸、背景混音与脉冲响应卷积，阈值按每种方法取F1最大处，语料覆盖音乐、朗读语音与通用音频的公开集。未覆盖的情形包括超过5秒的长段直接建模、严格流式或端侧实时约束下的延迟，以及关键词识别等分类任务，附录中VLAFP在SpeechCommand上准确率仅40.00%，低于wav2vec2的96.23%与HuBERT-large的95.29%，提示指纹表示不直接迁移到多类语义分类。论文未提及音频演示页与可试听样例，无法对照听感验证失真强度，阅读时值得紧扣可变长切分与变换器结构各自贡献的分离方式、θ取值对段长与存储的权衡，以及固定长评测是否低估可变长优势这条线索深入核查。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 固定切分切断语义边界并错位失真对齐

音频指纹把一段音频映射为低维紧凑表示使失真版本仍能找回原版支撑广告播出核验去重与摘要等应用典型做法是先对参考库音频切分并提取指纹再对查询音频切分并以内积分数检索最相似条目衡量成败的两个性质是稳健性与区分性前者要求失真前后指纹相近后者要求无关音频指纹远离。

为看清固定切分的代价可先看一组 3 秒示例顶行给出包含间奏与主歌的原始波形及其 1.5 倍加速版本中行按固定长度切出 3 段底行按语义边界切出 2 段左右两列对比原始与加速后的切分错位下段将结合子图编号说明 3 类问题。

[![原论文 Figure 1：Limitations of fixed-length audio fingerprinting.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-1.png)

*论文图 1：固定与变长切分在原始与加速波形上的语义边界与错位对比示意（原论文 Figure 1）。*

中行固定切分同时暴露 3 类问题其一是丢失自然边界其中 (a)-2 横跨间奏与主歌交界把不同语义压入同一段其二是冗余或噪声语境其中 (a)-1 过于简化而 (a)-2 又混合过多信息其三是失真不兼容经 1.5 倍加速后右列 (b)-1 与 (b)-2 均无法与左列 (a) 的 3 段逐一对齐底行变长切分以 (c)-1 与 (c)-2 对齐语义边界并在加速后以 (d)-1 与 (d)-2 保持对应从而保留可比的音频单元。

问题形式化为对任意长度为 \(n\) 个采样的信号 \(a = a[n]\) 学习映射 \(f : a \to z \in R^{d}\) 使失真版本 \(a'\) 的指纹 \(z' = f(a')\) 满足 \(z \approx z'\) 训练目标是在批次内拉近锚点与其正样本的内积并推远与其他样本的相似度训练全程为前向编码加对比更新推理为前向提取加检索本方法不含反向采样或逐步去噪过程时间方向仅为从波形到指纹的前向流动。

### 双注意力骨干把变长帧压成单一归一化指纹

变长音频指纹识别简称 VLAFP 先把信号变为时频表示 \(A \in R^{T \times F}\) 其中 \(T\) 为帧数并随采样数变化 \(F\) 为频带数随后经线性层得到 \(h^{0}\) 再堆叠 \(L\) 个块每块依次含帧间自注意力与帧到段交叉注意力最后对段嵌入池化并做归一化得到 \(z\) 全流程支持训练与测试均为任意连续变长输入共分初始投影帧间建模帧到段汇聚段嵌入初始化与指纹汇总五个步骤。

下图左下为音频 \(A\) 经线性投影得到 \(h^{0}\) 中部为 \(L\) 个重复块每块下半为均方根归一化加多头自注意力与前馈网络上半为多头交叉注意力左侧红色块为段嵌入初始化右侧紫色块为池化与归一化读图时可沿 \(h^{0} \to h^{l} \to \tilde{h}^{l}\) 与 \(s^{0} \to s^{l} \to z\) 两条线追踪张量去向。

[![原论文 Figure 2：The architecture of our proposed VLAFP model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-2.png)

*论文图 2：双注意力指纹骨干从线性投影到池化归一化的完整张量流向（原论文 Figure 2）。*

以 1 秒输入为例 8 kHz 单声道对应 8,000 个采样点按窗长 1,024 与跳长 256 约得到 30 帧故 \(A\) 形状为 \(T \times 256\) 且 \(T \approx 30\) 经线性层仍为 \(T \times 256\) 自注意力使每一帧融合其他帧信息得到 \(\tilde{h}^{l}\) 交叉注意力以 \(H = 8\) 个段嵌入为查询向量以帧嵌入为键与值向量把 \(T\) 帧压缩为 8 个段表示首块查询由对帧嵌入池化再经线性与拼接得到末块经沿 \(H\) 维池化与归一化得到 \(z \in R^{256}\) 默认 \(d = 256\) 未披露维度如实说明缺失不补。

训练与推理均为前向执行不存在反向采样训练时对每段构造时间拉伸背景混合与脉冲响应等失真作为正样本以监督对比损失更新全部变换器参数所给材料未提及冻结任何编码器推理时先切分再逐段提取指纹并以内积检索库中最近条目延迟取决于前向计算与切分定位开销与自回归分块生成无关。

### 谱熵窗口以分数阈值决定变长边界

谱熵衡量单帧频带能量分布的不确定性纯音分布集中故熵低白噪声分布均匀故熵高方法先填入满足最小长度 \(T_{\min} = 0.5\) 秒的帧并计算窗内熵均值与标准差再逐帧计算新帧熵的分数若满足 \(z_{j} \le \theta\) 则扩窗并更新均值与方差否则在当前处截断成段并以当前帧开启新窗段长上限为 \(T_{\max} = 5\) 秒该规则在 \(\theta = 0\) 时退化为固定长度 \(T_{\min}\) 在 \(\theta = +\infty\) 时退化为固定长度 \(T_{\max}\) 中间值产生长短可调的变长切分。

为理解切分后指纹的去向可看广告播出检索流程上路将目标广告经变长切分与指纹提取建成指纹库下路将广告与 19 段其他音频乱序拼接并施加时间拉伸背景混合与脉冲响应失真再经变长切分与指纹提取得到查询指纹右侧以查询与返回最近两箭头表示内积检索闭环。

[![原论文 Figure 3：Diagram of Commercial-Broadcast Retrieval (CBR).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-3.png)

*论文图 3：广告建库与失真广播查询经变长切分与内积检索的闭环流程（原论文 Figure 3）。*

该图与目标干扰检索形成对照广告播出检索对广播每段取内积最高者并以分数阈值判定是否为广告阈值取使 \(F_{1}\) 最大者每方法独立选取目标干扰检索则对 \(k\) 秒查询按 1 秒窗 0.5 秒跳切出 \(2k - 1\) 段每段各检索一次再按多数投票融合为整首归属前者是逐段判定后计数得真正例假正例与假负例再算查准率查全率与 \(F_{1}\) 后者是先逐段检索再融合最后按查询平均得首位命中率属于按样本平均而非按类别宏平均两者不可混为一谈。

除主谱熵方法外还评估 3 种变体去静音在切分前去掉低于峰值 60 dB 的静音变点检测以变点算法切分谱熵序列波形法直接对波形熵用同样阈值规则波形法每秒需处理 8,000 个采样值而谱熵法仅处理约 30 个熵值计算量约为前者的 25 倍以上故主方法在效果与开销间更均衡阈值取 4 用于波形法广告检出任务。

### 广告检出与目标检索的主结果与公平前提

评测覆盖音乐语音与通用三域所用划分沿用原始数据集音乐集训练 10,000 段共 83.3 h 测试 500 段共 4.2 h 语音集训练 5,459 段共 25.9 h 测试 2,620 段共 5.4 h 通用集训练 10,000 段共 27.5 h 测试 500 段共 1.4 h 所有音频转为 8 kHz 单声道固定切分取 1 秒窗 0.5 秒跳通用表示模型直接用公开权重未做指纹微调阈值按每方法最优 \(F_{1}\) 选取。

#### 广告检出主结果

下表为广告播出检索在 3 数据集上的完整结果前三列对应音乐集中间三列对应语音集后三列对应通用集每组内依次为查准率查全率与 \(F_{1}\) 单位均为 % 数值保留 2 位小数。

|  | Precision | Recall | F1 | Precision | Recall | F1 | Precision | Recall | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| wav2vec2 | 5.76 | 32.78 | 9.79 | 3.88 | 26.09 | 6.75 | 5.32 | 40.63 | 9.40 |
| HuBERT | 4.87 | 98.94 | 9.29 | 4.53 | 15.48 | 7.01 | 6.96 | 25.25 | 10.91 |
| AST | 9.62 | 30.88 | 14.68 | 3.80 | 25.03 | 6.59 | 12.80 | 26.24 | 17.21 |
| AMG | 25.81 | 31.37 | 28.32 | 22.51 | 28.82 | 25.28 | 17.48 | 27.72 | 21.44 |
| NAFP | 75.84 | 64.23 | 69.55 | 44.74 | 33.37 | 38.23 | 55.95 | 34.32 | 42.54 |
| VLAFP (Ours) | 81.00 | 70.15 | 75.19 | 50.19 | 44.06 | 46.93 | 49.58 | 39.17 | 43.75 |

在音乐集上 VLAFP 查准率为 81.00% NAFP 查准率为 75.84% AMG 查准率为 25.81% AST 查准率为 9.62% HuBERT 查准率为 4.87% wav2vec2 查准率为 5.76% 同集召回率 VLAFP 为 70.15% NAFP 为 64.23% AMG 为 31.37% 通用表示三者召回率虽可达 30% 上下但查准率过低难以实用。

同集 \(F_{1}\) VLAFP 为 75.19% NAFP 为 69.55% AMG 为 28.32% 在语音集上 VLAFP 查准率为 50.19% NAFP 为 44.74% AMG 为 22.51% 同集 \(F_{1}\) VLAFP 为 46.93% NAFP 为 38.23% 在通用集上 VLAFP 查准率为 49.58% NAFP 为 55.95% 但 VLAFP \(F_{1}\) 为 43.75% 仍高于 NAFP 的 42.54% HuBERT 在音乐集召回率高达 98.94% 但查准率仅 4.87% 对应 \(F_{1}\) 仅 9.29% 说明其把多数段判为广告实用价值有限。

#### 模型规模与推理开销

下表比较参数量训练耗时与单段推理耗时的实测开销参数量单位为 M 训练耗时单位为秒每轮推理耗时单位为 ms 每段。

| Method | Params. (M) | Train (sec / epoch) | Inference (ms / seg) |
| --- | --- | --- | --- |
| wav2vec2 | 94.4 | - | 6.4 |
| HuBERT | 315.5 | - | 12.2 |
| AST | 86.6 | - | 34.1 |
| AMG | 4.4 | 285.6 | 6.7 |
| NAFP | 16.9 | 1186.6 | 22.8 |
| VLAFP | 12.2 | 773.9 | 78.2 |

VLAFP 参数量为 12.2 M 小于 NAFP 的 16.9 M 训练耗时为 773.9 秒每轮快于 NAFP 的 1,186.6 秒每轮 AMG 参数量最小为 4.4 M 训练最快为 285.6 秒每轮但 3 数据集效果低 12 至 60 个百分点 VLAFP 推理为 78.2 ms 每段慢于 NAFP 的 22.8 ms 每段与 AMG 的 6.7 ms 每段原文解释为变长段需在数据装载中以掩码标示边界并做打包而固定 1 秒段可直接装载该耗时仍远小于最小段长 500 ms 故不构成瓶颈目标检索在 1 秒查询上提升约 5 % 且随查询变长保持领先。

### 注意力阈值与增强方式的隔离效果

主结果已给出 3 数据集广告检出的完整对照本节不再重复整表而是聚焦同一划分同一指标下的增量比较在音乐集上变长指纹三项均高于相近指纹方法在语音集上三项同样占优在通用集上 \(F_{1}\) 仍占优通用音频表示方法得分多低于 20% 其中 HuBERT 在音乐集上召回率高达 98.94% 但查准率仅 4.87% 说明其把多数广播段判为广告因而实用价值有限。

#### 注意力消融

为分离帧间建模与帧到段汇聚的作用在音乐集广告检出上分别去掉自注意力与交叉注意力训练轮数统一为 10 轮只看相对排序主配置隐藏维度取 256 块数取 4 头数取 8 学习率取 \(10^{-5}\) 温度取 0.05 批量取 60 每锚点取 3 个正样本阈值取 1 下表完整保留三列。

| Method | Precision | VLAFP on FMA Recall | F1 |
| --- | --- | --- | --- |
| VLAFP | 81.00 | 70.15 | 75.19 |
| –w/o Self | 65.30 | 63.65 | 64.47 |
| –w/o Cross | 74.87 | 67.02 | 70.73 |

完整模型的精确率为 81.00% 召回率为 70.15% \(F_{1}\) 为 75.19% 去掉自注意力后三项降为 65.30% 63.65% 与 64.47% 降幅约 10 个百分点说明帧间信息整合不可或缺去掉交叉注意力后三项为 74.87% 67.02% 与 70.73% 降幅约 5 个百分点说明段嵌入初始化与汇聚同样重要目标检索在 1 秒查询上两者均下降约 8% 进一步印证两类注意力分工互补。

#### 阈值与切分方式

谱熵切分用分数阈值 \(\theta\) 控制窗口扩张阈值越小段越短数量越多阈值取 0 时退化为最小长度 0.5 秒的固定切分阈值取正无穷时退化为最大长度 5 秒的固定切分下表为音乐集上取 0 1 2 3 4 与正无穷时的广告检出结果。

| Segmentation Threshold 𝜃 | Precision | VLAFP on FMA Recall | F1 |
| --- | --- | --- | --- |
| 0 | 79.28 | 71.63 | 75.26 |
| 1 | 81.00 | 70.15 | 75.19 |
| 2 | 74.86 | 65.24 | 69.72 |
| 3 | 74.16 | 61.31 | 67.12 |
| 4 | 71.99 | 64.95 | 68.29 |
| +∞ | 71.94 | 68.68 | 70.27 |

阈值 0 时精确率为 79.28% 召回率为 71.63% \(F_{1}\) 为 75.26% 阈值 1 时三项为 81.00% 70.15% 与 75.19% 阈值 2 时降为 74.86% 65.24% 与 69.72% 阈值 3 时 \(F_{1}\) 为 67.12% 阈值 4 时为 68.29% 正无穷时为 70.27% 较小阈值保留更多帧细节但增加运行时间与存储开销因此默认取 1 以兼顾精度与效率。

为看清阈值在不同查询时长下的影响下图展示目标检索随阈值变化的曲线横轴为变长切分阈值取 0 1 2 3 4 与正无穷纵轴为首位命中率单位为百分比图中含 1 秒 2 秒 3 秒 5 秒 6 秒 10 秒 6 条曲线与平均曲线。

[![原论文 Figure 7：DTR results of VLAFP on FMA with different θ.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/48434811771c/figure-5.png)

*论文图 5：不同切分阈值下各查询时长的首位命中率变化趋势（原论文 Figure 7）。*

图中 10 秒查询曲线始终居于最上方在阈值 0 与 1 处接近 98% 在阈值 3 后略降但仍高于 97% 在正无穷处略有回升 1 秒查询曲线始终居于最下方在阈值 0 处约为 54% 在阈值 2 处约为 51% 在阈值 3 处降至约 47% 在正无穷处约为 45% 平均曲线在阈值 1 处约为 84% 在阈值 4 处约为 79% 多数曲线在阈值 2 到 3 之间下降较快而 10 秒曲线全程平坦说明长查询对切分粒度不敏感短查询更依赖细粒度保留的帧细节。

#### 增强与正样本数

增强组合覆盖时间伸缩背景混合与脉冲响应卷积无增强时 \(F_{1}\) 仅 25.54% 单独使用脉冲响应卷积可达 70.86% 三者全用时精确率为 77.59% 召回率为 68.22% \(F_{1}\) 为 72.60% 为各组合中最高目标检索中背景混合与脉冲响应卷积贡献更大每锚点正样本数取 1 时 \(F_{1}\) 为 71.07% 取 2 时为 71.09% 取 5 时降为 68.74% 说明少量正样本已具竞争力继续增加增益有限。

效率方面变长指纹参数量为 12.2 M 小于神经音频指纹的 16.9 M 训练每轮耗时为 773.9 秒少于对照的 1186.6 秒推理每段耗时为 78.2 毫秒虽高于对照的 22.8 毫秒但远小于最小段长 500 毫秒不会形成瓶颈较短的变长段减少了广告库的段数从而节约存储较小的指纹维度也可进一步压缩存储。

### 假设边界域外表现与复现前提

#### 变长切分的执行过程

谱熵先对音频帧做短时傅里叶变换得到各频率能量，再把频率能量归一化为分布最后对该分布套用香农熵公式低谱熵对应能量集中的纯音高谱熵对应能量均匀的白噪声方法假设窗内谱熵服从正态分布并以均值与标准差判断新帧是否贴近窗内水平极短事件将与邻帧合并为最小 0.5 秒段据统计此类短段占全部段不足 1.7 % 对显著检出影响有限段长上限为 5 秒避免单段过长导致计算与存储膨胀。

切分先累积满足下限 \(T_{\min}\) 的帧数再估计窗内谱熵的均值 \(\mu\) 与标准差 \(\sigma\) 随后逐帧计算谱熵的标准化分数若不大于阈值 \(\theta\) 则并入当前窗并更新统计量否则截断成段并以当前帧开启新窗短时分析窗为 1,024 个采样对应 128 ms 跳长为 256 个采样对应 32 ms 相邻帧重叠率为 75% 上限 \(T_{\max}\) 与阈值共同决定段数与平均段长较小阈值切出更多短段并保留更多帧级细节但段数与运行开销随之增大。

阈值取极端值时切分退化为固定切分便于理解连续调节的作用当 \(\theta\) 取 0 时新帧不再并入当前窗只保留满足下限的段故等价于段长为下限的固定切分当 \(\theta\) 取正无穷时所有帧都被接纳窗一直扩展至上限才截断故等价于段长为上限的固定切分中间取值在两者之间产生连续变长段阈值越小段数越多且平均段长越短帧级细节保留更充分。

除谱熵主方法外论文还给出 3 种可替换的变长切分用于检验切分策略的影响去静音先剔除低于峰值 60 dB 的静音再执行基准流程变化点检测对谱熵序列做断点检测以划分边界波形熵把同一阈值逻辑直接用于波形熵波形方案在查询任务中表现接近主方法但每秒需处理 8,000 个采样值约为谱熵方案 30 个熵值的 25 倍以上计算负担明显更重故主方法仍取谱熵路线。

广告检出先把目标广告切分并提取指纹建成库再随机抽取 19 段干扰音频与广告拼接成模拟播出流播出流经过时间拉伸背景混合与脉冲响应卷积 3 类失真后同样切分并提取指纹每段播出指纹按内积分数检索库中最相近的广告指纹内积分数经阈值判定是否为广告出现阈值按使 \(F_{1}\) 最大的原则为每种方法分别选取从而在查准率与召回率之间取得可比平衡真阳性计为正确检出的广告段假阳性与假阴性分别计为误报与漏报。

目标检索在音乐集上建库库中含 10,000 段干扰音频与 500 段目标音频共形成 611,422 个固定切分段其中干扰部分为 581,922 段目标部分为 29,500 段查询为目标音频的失真版本查询时长为 \(k\) 秒时按 1 秒窗与 0.5 秒步移切出 \(2k - 1\) 段并逐段检索为突出结构作用该任务对变长指纹同样采用 1 秒固定切分使其与相近指纹方法仅在模型结构上形成对照检索到的多段可能来自不同音频取贡献段数最多的音频作为本次返回结果若与正确目标一致则记一次命中。

#### 注意力分工与训练推理区分

指纹网络分 5 步完成变长映射各步分工明确初始投影把时频谱从频率维映射至隐维随后自注意力让每一帧融合其他帧信息并经前馈与归一化提炼帧级表示交叉注意力以段嵌入为查询以帧嵌入为键与值把可变帧数压缩为固定个数的段级表示首层查询由帧嵌入池化并投影初始化最后对段嵌入做均值池化并经长度归一化得到指纹使任意帧数的输入都能落到同一维度。

训练采用有监督对比学习同一锚点的多个失真互为正样本批内其余样本为负样本目标放大锚点与正样本指纹的内积相似度相对于与其他样本相似度的占比温度系数调节分布锐度平均化处理兼顾多个正样本训练方向是拉近失真与原段并推远无关音频推理方向则是按内积检索最相近库段再经阈值判定或多数投票输出前者用于广告检出后者用于目标检索两类决策不可混淆。

#### 开销与域外表现

存储随指纹维度与段数线性增长广告检出中谱熵变长切分段数少于固定切分故更省存储目标检索采用固定切分时各方法段数相同存储正比于维度取 128 替代 256 即可减半变长切分的装载需用掩码标示每段在一行中的边界并把多个短段打包为一行该打包带来额外推理开销推理耗时 78.2 ms 仍小于 500 ms 最小段长不构成实时瓶颈训练使用 16 个 CPU 128 GB 内存与 NVIDIA L4 GPU 主结果训练 100 轮消融与超参对比训练 10 轮。

域外评估取电视实录数据集共计 135 组广告与播出配对所选广告在播出中时长均不足 10 秒直接沿用音乐集训练权重而不重训变长指纹查准率为 40.87 % 召回率为 29.39 % \(F_{1}\) 为 34.19 % 高于相近指纹方法的 39.62 % 27.59 % 与 32.52 % 通用表示查准率仅 12 % 至 15 % 但召回率可达 50 % 以上表现为倾向于把播出段判为广告关键词检出中变长指纹准确率为 40.00 % 而通用表示可达 96.23 % 与 95.29 % 说明指纹目标强调失真不变性分类目标强调语义区分两者训练目标不同不宜直接迁移。

#### 复现要点与资源说明

复现需准备 3 数据集原始划分与 2,142 段背景噪声及 345 条脉冲响应并按时间拉伸因子 0.8 至 1.2 背景混合与脉冲响应链式增强默认每锚点 3 个正样本批量为 60 温度为 0.05 学习率为 0.00001 时频变换采用 256 个梅尔带频率范围为 300 Hz 至 4,000 Hz 动态范围为 80 dB 模型默认隐藏维度为 256 块数为 4 头数为 8 每头维度为 256 通用表示未做指纹微调比较时须区分训练目标与评测条件的差异。

采样与增强条件需与任务绑定理解全部音频统一转为单声道并以 8,000 Hz 采样时频变换的窗跳对应关系据此换算广告检出训练与评测均含时间拉伸背景混合与脉冲响应 3 类失真目标检索建库与查询则不含时间拉伸只做背景混合与脉冲响应使结构对照不受拉伸因素干扰语义切分以 521 类分类器按帧标注并在类别变化处截断可直接接入同一指纹网络体现变长框架对任意切分的兼容性。

本文的代码与模型权重尚无法确认已公开数据划分与增强池以论文文字说明为准在线演示当前无法访问读者可按上述切分增强与训练配置自行搭建流程复现存储与耗时结论需结合段数与维度条件理解。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 8 kHz 单声道梅尔带 256 短时窗 1,024 采样对应 128 ms 跳长 256 采样对应 32 ms 重叠率 75% 频率 300 Hz 至 4,000 Hz 动态范围 80 dB 信噪比 1 至 10 段长 0.5 秒至 5 秒指纹维度 256
- **训练与评测数据**：音乐集训练 10,000 段共 83.3 h 测试 500 段共 4.2 h 语音集训练 5,459 段共 25.9 h 测试 2,620 段共 5.4 h 通用集训练 10,000 段共 27.5 h 测试 500 段共 1.4 h 广告检出每广播拼接 19 段干扰目标检索库含 10,000 段干扰与 500 段目标共 611,422 段
- **算力与训练耗时**：16 个 CPU 128 GB 内存 NVIDIA L4 GPU 主结果训练 100 轮消融与超参对比训练 10 轮通用表示沿用公开权重直接评测
- **核心超参数与配置**：隐藏维度 256 块数 4 头数 8 每头维度 256 前馈放缩系数 32 优化器 Adam 学习率 0.00001 批量 60 温度 0.05 每锚点 3 个正样本阈值 1 时间拉伸因子 0.8 至 1.2
- **推理速度与部署开销**：参数量变长指纹为 12.2 M 训练 773.9 秒每轮推理 78.2 ms 每段相近指纹为 16.9 M 与 1,186.6 秒每轮及 22.8 ms 每段两阶段嵌入为 4.4 M 与 285.6 秒每轮及 6.7 ms 每段推理远小于最小段长 500 ms
- **开源产物与协议状态**：本文的代码与模型权重尚无法确认已公开在线演示当前无法访问相近指纹沿用公开实现通用表示沿用公开权重且未做指纹微调
- **附录与补充材料要点**：附录含符号表与四类层定义三域数据集统计变长切分算法与三种变体增强链与时频参数两任务配置训练配置存储对比超参敏感性熵阈值细分语义切分关键词检出与实录数据集结果

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FMA 商业广播检索 F1 为 75.19% 高于 NAFP 的 69.55%，LibriSpeech 上 46.93% 高于 38.23%，DTR 固定长对照下 1 秒查询 59.55 高于 53.85，隔离出结构增益。

- 核心优势：直接消融显示去掉自注意力后 FMA 的 F1 从 75.19% 降至 64.47%，去掉交叉注意力降至 70.73%，1 秒命中率分别降至 51.90 与 51.35，验证双层均有贡献。

- 核心优势：参数量 12.2M 小于 NAFP 的 16.9M，单轮训练 773.9 秒短于 1186.6 秒，变长切分减少商业库段数从而节省存储并给出完整存储对照。

- 主要短板：AudioSet 子集精确率 49.58% 低于 NAFP 的 55.95%，且 CBR 为切分加模型的联合差异，阈值按每方法 F1 最大选取却未披露具体数值，公平控制受限。

- 主要短板：正文曾将 FMA 的 98.94% 召回与 LibriSpeech 的 7.01%F1 并列，分属两表两列口径混淆，已在此分别校正为 FMA 的 F1 为 9.29% 与 LibriSpeech 召回为 15.48%。

- 主要短板：前馈中间维度、头维度 dh、RMSNorm 可学习参数、对比损失分母求和范围及混音增益与脉冲响应库细节原文未完全披露，复现细节存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
