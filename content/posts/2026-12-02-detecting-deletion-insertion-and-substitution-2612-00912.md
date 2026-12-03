---
title: "Detecting deletion, insertion, and substitution errors with lattice-based multiple tokenisation confidence estimation"
date: 2026-12-02
draft: false
tags: [语音识别错误估计, 不确定性估计与校准, 语音, 多语言]
categories: [论文速递]
description: "论文把上下文置信度从单一正确概率扩展为删除插入替换三类错误概率并复用同一分子格高效计算，同时用紧凑词典图容纳同一分词器的多种切分，在三套测试集上与混淆网络法表现相当但计算更稳定，代价是只能给出至少一次删除的概率且训练仍偏向单一切分。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.00912"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "基于分子格上下文与多切分的删除插入替换错误类型置信度估计"
paper_digest_original_title: "Detecting deletion, insertion, and substitution errors with lattice-based multiple tokenisation confidence estimation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.00912v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.00912v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.00912v1.pdf"
paper_digest_primary_task: "语音识别错误估计"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr-error-estimation","label":"语音识别错误估计"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "不确定性估计与校准"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把上下文置信度从单一正确概率扩展为删除插入替换三类错误概率并复用同一分子格高效计算，同时用紧凑词典图容纳同一分词器的多种切分，在三套测试集上与混淆网络法表现相当但计算更稳定，代价是只能给出至少一次删除的概率且训练仍偏向单一切分。"
paper_digest_reader_sections: [{"heading":"只看一条最优对齐为何给不出删除插入替换的可信判断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三条基于格的路线与分子格上下文归一化的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"复用同一分子格算出删除插入替换概率的归一化设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"同一分词器多种切分压成紧凑词典图参与组网的方法","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三套测试集两类假设源下上下文法与混淆网络法的比较前提与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"解码器与 N 最优规模对混淆网络校准与检错排序的相反影响","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证条件与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute for Infocomm Research (I2R), A⋆STAR, Singapore"],"name":"Jeremy H. M. Wong"},{"affiliations":["Institute for Infocomm Research (I2R), A⋆STAR, Singapore"],"name":"Muhammad Huzaifah"}]
paper_digest_abstract_sha256: "874387a9475c5186202b980a9ad5fc9da0b1aaa6105e62deb5a606ae933311f6"
paper_digest_sidecars: {"citation.bib":{"sha256":"d40be2b615a765c06159c0249a82e3aecb6fe3d4235d1c9599f30f1256009171","url":"/audio-research-portal/client/papers/2026-12-02/2612-00912/citation.bib"},"citation.json":{"sha256":"513bce69e1725dc2eeda672ff4815d134bae707be061a603700975d7f6345dfd","url":"/audio-research-portal/client/papers/2026-12-02/2612-00912/citation.json"},"citation.ris":{"sha256":"afc81da061e119e8cc244369bc341f64be6e4edd952133dcb7dc41b9a020e4d6","url":"/audio-research-portal/client/papers/2026-12-02/2612-00912/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"82ed15a5faf8033840c90ee5c8e1a7ae99988342aff2ffa78d8e966b33010448","url":"/audio-research-portal/client/papers/2026-12-02/2612-00912/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "15944a317e4db9e43c5016c5e970cfc2aad45f23ae0ab051183f98d0b543bc10"
paper_digest_api_reader_plan_sha256: "677f5f412fa3ff5da3b2f98289882ece6b3163181edb7d3661ccead6d8d2c5bf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "70b28df797ad61475926076ed49466e66f29dbd486766a2722610e146cd2cf5e"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "8602c6613a8bf945ce354103fed32c92e6b4b003634337d1e97250b1cd710939"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "03dfe304fb007098ffb7ddf00c89b03c81992fc350cab7eba7125b89ed68e2a4"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d6d52939e64a77f6c18ce05e333e03a5bfb79f6688a5f63dbc109d0846f593c4"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 基于分子格上下文与多切分的删除插入替换错误类型置信度估计

> 英文题目：*[Detecting deletion, insertion, and substitution errors with lattice-based multiple tokenisation confidence estimation](https://arxiv.org/abs/2612.00912v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别错误估计](/audio-research-portal/papers/?concept=task.asr-error-estimation)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.7/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Jeremy H. M. Wong：Institute for Infocomm Research (I2R), A⋆STAR, Singapore
- Muhammad Huzaifah：Institute for Infocomm Research (I2R), A⋆STAR, Singapore

## 📌 核心摘要

**问题与瓶颈：** 置信度估计需为假设词序列中每个词给出正确概率，并进一步区分插入、替换错误与词间漏词。输入为声学特征序列与假设词序列，输出为逐词置信度与词间删除概率。聚合路线仅取强制对齐单条最优状态序列再平均非空词元概率，几乎不利用竞争假设与对齐多样性，也无法预测错误类型。混淆网络路线依赖波束搜索枚举竞争词序列再转混淆集，在大词表 CTC 模型上需大幅剪枝，易出现显存溢出与解码器崩溃，稳定性差。

**核心思路与方法架构：** 本文保留仅由假设词序列构造分子晶格而不枚举竞争假设的语境框架，将输出从单一置信度扩展为置信度加删除、插入与替换概率，并将单一切分扩展为同一分词器的多种切分。词序列经词典有限状态转换器映射为词元序列，再与 CTC 状态转换器组合成表达对齐与切分多样性的 HLG 图。对 T 帧晶格计算前向后向概率并修正为恰好进入每词首尾词元的概率，以全序列总概率除以去掉当前词后的总概率得到置信度，以前后词直接相连的路径概率得到插入与删除概率，替换概率由 1 减去二者得到。该过程无需训练额外置信度估计模块，假设可来自同一模型或其他系统或人工转写，多切分以 N-best 去重后经确定化与最小化压缩为等权紧凑词典图。

**关键实验与核心代价：** 评测覆盖 LibriSpeech test-other 朗读英语、AMI 单远场麦克风会议英语与 GigaSpeech2 印尼语自发语音，假设来自 CTC-conformer 与 omniASR-LLM-7B。在跨三测试集与两种假设来源的平均表上，以正确、替换、插入三类 CSI macro-F1 为指标，语境方法以 0.545 高于混淆网络方法的 0.508，方向为语境更优，仅删除 NCE 例外。单切分与全切分差异很小，消融支持多切分主要改善格式兼容而非精度。代价方面，混淆网络需 K2 采样 1024 条去重路径，TorchAudio GPU 解码器在波束大于 6 时在 H100 GPU 上崩溃，且增大 N-best 会拉低检测错误词的能力。

**适用边界与深读导览：** 上述可比优势仅在提供逐帧词元后验的多语 CTC 声学模型、英语与印尼语等空格切分语言、整句离线前向后向计算且多切分等权的条件下成立，CTC 训练只用单一参考切分会削弱多切分收益。在普通话与泰语等跨词或无空格切分、流式低延迟、远场高混响高词错误率以及假设格式大幅偏离训练约定时校准与删除预测会退化，连续多次漏词只能合并为一次、首尾词置信度偏高且漏词邻词易被拉低的问题尚未解决，对混合与 Transducer 模型的扩展也未验证。若需复现取舍可按需深读下方长文：方法推导章节看修正前后向与删插公式与词典图构造，实验章节看三测试集平均对比与切分消融及解码器稳定性分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只看一条最优对齐为何给不出删除插入替换的可信判断

语音识别假设词序列中每一词是否可信，直接影响是否展示给用户、是否触发人工复核，也影响检索排序与转写质检的可靠性。论文把传统二值正确判断扩展为更细的错误类型预测，要求在词位上区分正确、替换与插入，并在相邻词之间判断是否发生删除。这种细化使系统不仅知道哪一词可能错误，还能知道错误以何种方式出现，从而为排序与人工校对提供更具体的依据。

已有方法可分为直接利用解码结果与单独训练估计模块两大家族。第一家族直接从解码格、N 最优列表或声学模型柔性最大值输出中读取模型自身信念，不需要额外训练数据与计算资源，因此在域外数据上适应负担较小。第二家族单独训练置信度估计模块，可以融合假设词与多种解码特征并预测错误类型，但需要多样训练数据支撑，否则在域外条件下泛化存在风险。本文聚焦第一家族，目标是在不训练新模块的前提下同时给出置信度与错误类型。

聚合路线是第一家族中最轻量的做法。它先用解码格或强制对齐找到能表示假设词序列的单条每帧最优状态序列，再把每个词内部非空白词元概率做平均或取最大。由于只保留一条时间对齐路径，它对竞争假设与对齐多样性的表达很弱，只能通过柔性最大值加和为 1 的约束间接感受竞争。因此该路线难以自然给出插入、删除与替换的概率，也难以表达同一词内部不同时间切分的可能性。

混淆网络路线显式保留竞争假设。它先用束搜索产生竞争词序列格，再把格转为一系列混淆集，每个混淆集给出该词位上各竞争词与空转移的概率，于是置信度、插入与替换可直接读出，相邻词之间的多个混淆集还可算出至少一次删除的概率。代价是束搜索剪枝需要精细调节，面对数万词元的 CTC 词表时容易稀疏或显存溢出，可靠性与计算稳定性成为瓶颈。

上下文路线与多切分问题共同构成本文起点。上下文路线只用假设序列自身的分子格表达全部时间对齐，把置信度重新解释为给定左右邻词时当前词应为假设词的条件概率，从而隐式考虑未显式展开的竞争路径。另一维度的不确定性来自同一分词器对同一词的多种切分，例如 hello 与 50 的显示形式与口语形式对应多条词元路径，若只保留单一切分，格式习惯差异会直接惩罚置信度。

### 三条基于格的路线与分子格上下文归一化的完整链路

3 条路线的能力差异可以用一张能力对照表一次看清。聚合路线只能给出置信度，上下文路线在本文扩展后新增删除插入替换能力，混淆网络路线本来就能给出 3 类错误概率并能提出改错候选。下表先固定这种分工，后续公式与实验都围绕它展开。该对照还说明聚合路线不具备错误类型预测，而上下文路线的新增能力正是本文实质增量之一，另一增量是多种切分。

|  | Has capability to compute | Has capability to compute | Has capability to compute |
| --- | --- | --- | --- |
| Approach | confidence | deletion, insertion, substitution | error correction |
| aggregate | yes | no | no |
| contextual | yes | new | no |
| CN | yes | yes | yes |

上表说明聚合路线不具备错误类型预测，上下文路线的新增能力正是本文实质增量之一，另一增量是多种切分。信号规格方面，原文未披露采样率、帧长、帧移、通道数与码率，只说明输入特征记为 \(O\) ，CTC 每帧输出包含空白符 \(\epsilon\) 的词元后验，总帧数记为 \(T\) 。因此下面以 1 秒音频为贯穿教学例子时，只能做定性张量追踪而不虚构具体帧数。

#### 能力分工后的张量链路

端到端张量流按序可分为五步。第一步，1 秒示例音频经语音编码器得到 \(T\) 帧声学特征。第二步，CTC 输出层给出 \(T\) 乘 32,000 的每帧词元后验。第三步，假设词序列经词典图与状态图组成 HLG 分子格，格中同时展开时间对齐与多种词元切分。第四步，在分子格上做对数半环下的前向 \(\alpha\) 与后向 \(\beta\) 递推，得到各状态与各词边界的累积概率。第五步，用前后向结果做上下文归一化得到置信度，或做均值汇总得到聚合置信度，或经束搜索转混淆网络读出概率。

聚合置信度的计算目标是对每词的非空白帧概率做汇总，符号 \(c_{k}\) 为第 \(k\) 词置信度，\(t\) 为帧序号，\(\tau_{t}\) 为强制对齐给出的该帧状态，\(w_{k}\) 为第 \(k\) 个假设词。均值把该词全部非空白帧后验求平均，最大则取其中最大值，空白帧不参与汇总。该汇总不使用空白帧概率，因为空白帧对词间区分的信息较弱。

\[c_{k}\!=\!\frac{\sum_{t:\tau_{t}\in w_{k},\tau_{t}\neq\epsilon}\!P_{\text{CTC}}\!\left(\tau_{t}\middle|\mathbf{O}\right)}{\sum_{t:\tau_{t}\in w_{k},\tau_{t}\neq\epsilon}\!1}\quad\text{or}\quad c_{k}\!=\!\!\!\!\!\!\!\max_{t:\tau_{t}\in w_{k},\tau_{t}\neq\epsilon}\!\!\!\!\!\!\!P_{\text{CTC}}\!\left(\tau_{t}\middle|\mathbf{O}\right)\!\!,\]

上式在物理上把一词的声学支持压缩为一个标量。均值对整段发音的平均支持更敏感，校准通常更好。最大只看最有把握的一帧，对短促但清晰的证据更敏感，在突出错误词的排序指标上可能占优。极端情形下，若某词全部帧都被判为空白，则该词没有可汇总的非空白帧，公式失去定义。若某词只占一帧，则均值与最大退化为同一数值。输出直接作为该词置信度，不再进入梯度更新，因为置信度估计阶段不训练新参数。

#### 上下文归一化的竞争表达

上下文置信度的计算目标是给定左右邻词时当前词应为假设词的条件概率。分子为整句假设序列 \(\bm{w}_{1:K}\) 的总概率，分母为以左右邻词为前缀后缀、中间允许任意词或空的全部路径总概率，\(K\) 为假设长度，\(\mathbf{O}\) 为输入特征。分母大于分子的部分正是被隐式表达的竞争假设。

\[\begin{aligned} \displaystyle c_{k} \displaystyle=P\left(\widetilde{w}_{k}=w_{k}\middle|\bm{w}_{1:k-1}\cdots\bm{w}_{k+1:K},\mathbf{O}\right) \\ \displaystyle=\frac{P\left(\bm{w}_{1:K}\middle|\mathbf{O}\right)}{P\left(\bm{w}_{1:k-1}\cdots\bm{w}_{k+1:K}\middle|\mathbf{O}\right)}, \end{aligned}\]

上式把置信度理解为用邻词做约束后的归一化似然比。分母通过修正前后向概率实现，修正项减去停留在同一状态的自环部分，从而强制第 \(t\) 帧恰为首次进入该状态的时刻，再按词的首尾词元集合求和并在时间维配对相乘。若假设完全正确且声学支持集中，分母接近分子，比值接近 1 。若中间存在强竞争词，分母显著变大，比值被拉低。输出同样直接作为置信度，驱动后续删除插入替换公式的分子分母复用，不产生新的可训练梯度。

### 复用同一分子格算出删除插入替换概率的归一化设计

#### 删除概率的分子分母复用

删除概率的计算目标是相邻两词之间出现至少一次删除的条件概率。分子仍为整句假设的总概率，分母为以左半句与右半句为前缀后缀、中间允许任意词或空的全部路径总概率，\(\widetilde{w}_{k^{\prime}}\) 为可能出现在词位 \(k\) 与 \(k+1\) 之间的随机词。与置信度分母的区别仅在于左边界从 \(k-1\) 右移到 \(k\) 。

\[\begin{aligned} \displaystyle d_{k} \displaystyle=1-P\left(\widetilde{w}_{k^{\prime}}=\emptyset\middle|\bm{w}_{1:k}\cdots\bm{w}_{k+1:K},\mathbf{O}\right) \\ \displaystyle=1-\frac{P\left(\bm{w}_{1:K}\middle|\mathbf{O}\right)}{P\left(\bm{w}_{1:k}\cdots\bm{w}_{k+1:K}\middle|\mathbf{O}\right)}, \end{aligned}\]

上式把无删除事件的概率写成整句概率与放宽中间约束后概率之比，再用 1 减去它。若声学在两词之间强烈支持空转移，比值接近 1 ，删除概率接近 0 。若中间藏有未被假设的词，分母变大，比值变小，删除概率升高。极端情形下，若两词在时间上紧贴且中间只允许空白，则分母约等于分子，删除概率趋于 0 。输出用于词间删除预警，不能区分一次删除与连续多次删除，评估时连续多次删除按一次计数。

#### 插入拼接与替换余量

插入概率的计算目标是当前词位应为空转移的条件概率。分子为去掉第 \(k\) 词后左右两段直接拼接序列的总概率，分母与上下文置信度分母相同。分子只允许从左邻词尾状态直接走到右邻词首状态而不经过任何非空词，首尾处的空白连乘分别处理句首与句尾边界。

\[\begin{aligned} \displaystyle i_{k} \displaystyle=P\left(\widetilde{w}_{k}=\emptyset\middle|\bm{w}_{1:k-1}\cdots\bm{w}_{k+1:K},\mathbf{O}\right) \\ \displaystyle=\frac{P\left(\bm{w}_{1:k-1}\bm{w}_{k+1:K}\middle|\mathbf{O}\right)}{P\left(\bm{w}_{1:k-1}\cdots\bm{w}_{k+1:K}\middle|\mathbf{O}\right)}. \end{aligned}\]

上式在物理上比较去掉当前词与保留多种中间可能性的似然。若当前词声学支持很弱而左右邻词可直接相连，分子的直接拼接路径概率相对较高，插入概率升高。若当前词确有独立声学段，则包含它的分母路径占优，插入概率降低。极端情形下，若左右邻词本身声学重叠严重，直接拼接仍需跨越非空白区，则分子会被压低。输出与置信度相加后留出的余量即为替换概率，避免为每个竞争词单独建格。

替换概率的计算目标是当前词位应为除假设词与空之外的其他词的条件概率。它不单独做格计算，而是利用三者在同一混淆位置上加和为 1 的约束，用 1 减去置信度与插入概率得到。符号 \(s_{k}\) 为替换概率，\(c_{k}\) 与 \(i_{k}\) 分别为同一词位的上下文置信度与插入概率。

\[\begin{aligned} \displaystyle s_{k} \displaystyle=P\left(\widetilde{w}_{k}\not\in\left\{w_{k},\emptyset\right\}\middle|\bm{w}_{1:k-1}\cdots\bm{w}_{k+1:K},\mathbf{O}\right) \\ \displaystyle=1-c_{k}-i_{k}. \end{aligned}\]

上式把替换理解为既非正确也非多余的剩余概率质量。若置信度高，替换必然低。若置信度低但插入也低，则概率质量流向替换，提示应把该词换成另一词。极端情形下，若置信度与插入之和因数值误差超过 1 ，替换会出现负值，实际实现需保证归一化一致性。输出与前两式共同构成正确、替换、插入三分类，可取最大者做硬判决并用宏平均 F1 评价，以缓解 3 类样本不均衡。

### 同一分词器多种切分压成紧凑词典图参与组网的方法

#### 从单一切分到紧凑词典图

单一切分的分子格只表达时间对齐多样性，不表达切分多样性。同一 SentencePiece 分词器常含字形词元，因此 hello 可切为整体、逐字母等多种词元串，50 可对应数字形与口语形多条路径，连字符词也可有去连字符变体。当假设来自另一识别器或人工标注时，格式习惯与置信度估计模型期望的切分不一致，单一切分会系统性压低置信度。

本文把多种切分表达为扩展的 L 有限状态转换器。G 为假设词序列接收器，L 为词到词元串的映射，H 为词元到 CTC 状态的映射，三者组成为 HLG 。单一切分对应每词一条线性链，多切分对应把该词的大量 N 最优切分去重后拼成并行链，再用确定化合并前缀、用最小化合并后缀，得到紧凑词典图。论文对全部切分等权处理。

#### 切分对比的实测差异与边界

下表对比单一切分与全部切分在两种假设来源与 3 套测试集上的置信度质量。该对比覆盖同一 CTC-conformer 生成的假设与跨模型 omniASR-LLM-7B 生成的假设，测试集包括朗读英语、印度尼西亚语自发语音与远场会议英语 3 类条件。评价指标为 NCE （归一化交叉熵）与 AUC-ROC （受试者工作特征曲线下面积）与负类 AUC-PR （精确率召回曲线下面积），数值方向均为越大越好，其中 NCE 可为负，表示校准差于常数预测。

| Hypothesis from | Confidence approach | Tokenisations | LS test-other NCE | LS test-other AUC-ROC | LS test-other AUC-PR | GS2 Indonesian NCE | GS2 Indonesian AUC-ROC | GS2 Indonesian AUC-PR | AMI SDM NCE | AMI SDM AUC-ROC | AMI SDM AUC-PR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CTC-conformer | aggregate | 1-best | 0.131 | 0.921 | 0.640 | 0.211 | 0.876 | 0.534 | 0.192 | 0.879 | 0.511 |
| CTC-conformer | aggregate | all | 0.127 | 0.921 | 0.644 | 0.208 | 0.876 | 0.540 | 0.191 | 0.879 | 0.513 |
| CTC-conformer | contextual | 1-best | 0.092 | 0.924 | 0.633 | 0.167 | 0.863 | 0.600 | -0.536 | 0.811 | 0.726 |
| CTC-conformer | contextual | all | 0.146 | 0.924 | 0.630 | 0.175 | 0.863 | 0.610 | -0.535 | 0.811 | 0.728 |
| omniASR-LLM-7B | aggregate | 1-best | -0.538 | 0.925 | 0.721 | 0.503 | 0.944 | 0.227 | 0.511 | 0.970 | 0.296 |
| omniASR-LLM-7B | aggregate | all | -0.531 | 0.924 | 0.731 | 0.504 | 0.944 | 0.228 | 0.510 | 0.970 | 0.296 |
| omniASR-LLM-7B | contextual | 1-best | -1.155 | 0.928 | 0.689 | 0.223 | 0.938 | 0.252 | -0.771 | 0.902 | 0.373 |
| omniASR-LLM-7B | contextual | all | -1.028 | 0.928 | 0.686 | 0.246 | 0.938 | 0.250 | -0.759 | 0.902 | 0.373 |

上表显示单一切分与全部切分的差异总体很小。例如 CTC-conformer 假设下 LS 测试集上下文法 NCE 从 0.092 变为 0.146 ，AUC-ROC 保持 0.924 不变，印度尼西亚语与远场会议的变化也多在小数点后 2 位。跨模型假设下差异同样微弱，说明在当前以单一切分训练的 CTC 模型下，多切分尚未带来排序能力的跃升。论文认为其价值更多在工程体验层面，即更宽容地接纳不同格式习惯，后续实验统一采用全部切分。

该扩展的适用边界在原文中有明确限定。它要求分词器词元不跨越词边界，从而能为每词独立建 L 图，适用于英语与印度尼西亚语这类以空格分词且分词规则较稳定的语言。对于汉语与泰语这类分词与切分机制更多样的语言，原文未做验证。另一代价是 CTC 训练只最大化参考词单一切分的条件似然，本身偏向该切分，未来需训练时就最大化全部合法切分的似然才能充分释放多切分的潜力。

### 三套测试集两类假设源下上下文法与混淆网络法的比较前提与代价

#### 假设质量与评价口径

评测公平性先看假设质量与数据划分。3 套测试集覆盖朗读英语、YouTube 自发印度尼西亚语与远场多方会议英语，时长分别为 5.1 小时与 10 小时与 9 小时，AMI 已按单说话人分段。假设源一为同一 CTC-conformer 经 TorchAudio GPU 解码束宽 4 得到，假设源二为 omniASR-LLM-7B 经贪心解码得到并在提示中给出语种。下表给出两者的 WER （词错误率），方向越低越好。

| ASR model | LS test-other | GS2 Indonesian | AMI SDM |
| --- | --- | --- | --- |
| CTC-conformer | 6.60 | 16.62 | 32.64 |
| omniASR-LLM-7B | 3.89 | 23.52 | 78.39 |

上表说明两类假设源形成互补的错误率区间。CTC-conformer 在 LS 为 6.60 % ，在 GS2 为 16.62 % ，在 AMI 为 32.64 % 。omniASR-LLM-7B 在 LS 更优为 3.89 % ，但在 GS2 退到 23.52 % ，在 AMI 恶化到 78.39 % 。这种从低错误率到高错误率的跨度使置信度比较不只停留在干净朗读条件，也覆盖远场混响与跨模型假设失配。

#### 聚合汇总方式的固定

聚合路线的汇总方式需要先固定。评价沿用 NCE 与 AUC-ROC 与负类 AUC-PR ，方向均为越大越好，其中 NCE 可为负。实验用 LS 测试集与 CTC-conformer 假设生成分子格并取最可能状态序列做强制对齐，再对每词非空白词元概率做均值或最大汇总。下表给出两种汇总的对比。

| Aggregation | NCE↑ | AUC-ROC↑ | AUC-PR↑ |
| --- | --- | --- | --- |
| mean | 0.131 | 0.921 | 0.640 |
| max | -0.045 | 0.868 | 0.719 |

上表显示均值在 NCE 与 AUC-ROC 占优，数值分别为 0.131 与 0.921 ，对应更好的校准与全量排序。最大在负类 AUC-PR 占优，数值为 0.719 ，高于均值的 0.640 ，说明在挑出错误词的聚焦排序上更敏锐。后续主实验统一采用均值汇总，这一选择决定了聚合路线在主表中的校准优势与检错劣势的起点。

#### 主比较的平均趋势与例外

主比较的完整数值如下表所示。该表为原文完整结果的呈现，包含置信度三指标、删除三指标与三分类 CSI macro-F1 ，聚合路线在删除与分类列记为横线表示不具备该能力，方向均为越大越好，NCE 可为负。删除评价把每对相邻词之间是否漏词同样用三指标衡量，连续多次删除按一次计数。词位三分类先取正确、替换、插入最大概率做硬判决再算宏平均，以缓解类别不均衡。

|  |  | Confidence |  |  |  | deletion | deletion | deletion | CSI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Test set | Hypothesis from | approach | NCE↑ | AUC-ROC↑ | AUC-PR↑ | NCE↑ | AUC-ROC↑ | AUC-PR↑ | macro-F1↑ |
| LS test-other | CTC-conformer | aggregate | 0.127 | 0.921 | 0.644 | - | - | - | - |
| LS test-other | CTC-conformer | contextual | 0.146 | 0.924 | 0.630 | -0.279 | 0.654 | 0.974 | 0.480 |
| LS test-other | CTC-conformer | CN | 0.062 | 0.895 | 0.629 | -2.448 | 0.619 | 0.720 | 0.548 |
| LS test-other | omniASR-LLM-7B | aggregate | -0.531 | 0.924 | 0.731 | - | - | - | - |
| LS test-other | omniASR-LLM-7B | contextual | -1.028 | 0.928 | 0.686 | -0.992 | 0.862 | 0.863 | 0.506 |
| LS test-other | omniASR-LLM-7B | CN | -1.035 | 0.898 | 0.678 | -0.821 | 0.769 | 0.706 | 0.493 |
| GS2 Indonesian | CTC-conformer | aggregate | 0.208 | 0.876 | 0.540 | - | - | - | - |
| GS2 Indonesian | CTC-conformer | contextual | 0.175 | 0.863 | 0.610 | -0.121 | 0.787 | 0.700 | 0.477 |
| GS2 Indonesian | CTC-conformer | CN | -0.320 | 0.817 | 0.636 | -1.227 | 0.684 | 0.737 | 0.493 |
| GS2 Indonesian | omniASR-LLM-7B | aggregate | 0.504 | 0.944 | 0.228 | - | - | - | - |
| GS2 Indonesian | omniASR-LLM-7B | contextual | 0.246 | 0.938 | 0.250 | -0.989 | 0.749 | 0.900 | 0.688 |
| GS2 Indonesian | omniASR-LLM-7B | CN | 0.012 | 0.922 | 0.311 | -1.144 | 0.708 | 0.639 | 0.596 |
| AMI SDM | CTC-conformer | aggregate | 0.191 | 0.879 | 0.513 | - | - | - | - |
| AMI SDM | CTC-conformer | contextual | -0.535 | 0.811 | 0.728 | -0.529 | 0.833 | 0.453 | 0.446 |
| AMI SDM | CTC-conformer | CN | -0.811 | 0.808 | 0.650 | -2.449 | 0.620 | 0.804 | 0.422 |
| AMI SDM | omniASR-LLM-7B | aggregate | 0.510 | 0.970 | 0.296 | - | - | - | - |
| AMI SDM | omniASR-LLM-7B | contextual | -0.759 | 0.902 | 0.373 | -10.333 | 0.771 | 0.913 | 0.676 |
| AMI SDM | omniASR-LLM-7B | CN | 0.120 | 0.960 | 0.347 | -1.332 | 0.791 | 0.602 | 0.493 |
| average over test sets and ASR models | average over test sets and ASR models | aggregate | 0.168 | 0.919 | 0.492 | - | - | - | - |
| average over test sets and ASR models | average over test sets and ASR models | contextual | -0.293 | 0.894 | 0.546 | -2.207 | 0.776 | 0.801 | 0.545 |
| average over test sets and ASR models | average over test sets and ASR models | CN | -0.329 | 0.883 | 0.542 | -1.570 | 0.699 | 0.702 | 0.508 |

上表跨行趋势可提炼为三点。第一，置信度平均行中聚合路线 NCE 为 0.168 与 AUC-ROC 为 0.919 最高，但它不能预测错误类型。第二，上下文路线平均 NCE 为 -0.293 与 AUC-ROC 为 0.894 与 AUC-PR 为 0.546 ，均优于混淆网络路线的 -0.329 与 0.883 与 0.542 。第三，错误类型平均行中上下文路线在删除 AUC-ROC 的 0.776 、删除 AUC-PR 的 0.801 与 macro-F1 的 0.545 占优，仅删除 NCE 的 -2.207 弱于混淆网络路线的 -1.570 。逐组也存在例外，例如 LS 同模型假设下混淆网络 macro-F1 为 0.548 高于上下文的 0.480 ，因此不能说上下文在每一格全面占优。

方差与置信区间原文未报告，失效案例集中在高删除与高错误率条件，例如 AMI 跨模型假设下上下文删除 NCE 跌到 -10.333 。该极端负值说明在严重失配下校准完全失效，但排序指标仍保持一定区分能力。混淆网络基线的计算稳定性代价需要单独核查，相关解码器与 N 最优规模对比见下一小节。

### 解码器与 N 最优规模对混淆网络校准与检错排序的相反影响

混淆网络基线的质量受解码器实现与 N 最优列表规模直接影响。TorchAudio GPU 解码束宽直接决定最终 N 最优规模，K2 则先用剪枝参数生成格再采样大量路径并按词序列去重取前列，重复路径概率不合并以避免偏向重复词序列。实验在 LS 测试集与 CTC-conformer 假设下比较 3 种解码器与从 4 到 4,096 的规模。下表给出 NCE 与两类曲线下面积，方向越大越好。

| Decoder | N-best size | NCE | AUC-ROC | AUC-PR |
| --- | --- | --- | --- | --- |
| TorchAudio GPU | 4 | -1.265 | 0.759 | 0.663 |
| TorchAudio GPU | 6 | -0.984 | 0.792 | 0.653 |
| TorchAudio CPU | 4 | -1.227 | 0.762 | 0.664 |
| TorchAudio CPU | 8 | -0.798 | 0.811 | 0.646 |
| TorchAudio CPU | 16 | -0.482 | 0.844 | 0.639 |
| TorchAudio CPU | 32 | -0.287 | 0.863 | 0.627 |
| K2 | 4 | -1.095 | 0.789 | 0.698 |
| K2 | 8 | -0.731 | 0.827 | 0.691 |
| K2 | 16 | -0.443 | 0.855 | 0.679 |
| K2 | 32 | -0.258 | 0.871 | 0.664 |
| K2 | 64 | -0.129 | 0.880 | 0.654 |
| K2 | 128 | -0.036 | 0.888 | 0.641 |
| K2 | 256 | 0.021 | 0.890 | 0.638 |
| K2 | 512 | 0.059 | 0.894 | 0.632 |
| K2 | 1024 | 0.062 | 0.895 | 0.629 |
| K2 | 2048 | 0.049 | 0.894 | 0.628 |
| K2 | 4096 | 0.037 | 0.893 | 0.625 |

上表显示 NCE 随 N 最优规模增大到 1,024 而改善，K2 从 4 时的 -1.095 升到 1,024 时的 0.062 ，AUC-ROC 也从 0.789 升到 0.895 ，但 AUC-PR 从 0.698 单调滑到 0.629 ，说明校准与全量排序的收益伴随检错排序的损失。TorchAudio GPU 在 H100 上束宽超过 6 即崩溃，TorchAudio CPU 超过 32 即慢到不实用，主实验取 K2 加 1,024 的规模已是在稳定与质量之间的折中。

工程约束更关键，K2 即使用严格剪枝仍需对部分 GS2 与 AMI 长句回退到更严格剪枝。原文剪枝取搜索束宽为 10 、输出束宽为 8 、最小活跃状态为 4 、最大活跃状态为 450 ，初始测试显示这种严格程度已使 LS 短句性能受损。严格剪枝造成的稀疏可能是混淆网络质量偏低的原因之一，也解释了上下文路线为何在平均错误类型指标上占优的同时计算更稳定。

### 假设边界未验证条件与复现选型建议

方法假设边界首先来自马尔可夫性与词边界独立建图。上下文推导依赖 CTC 的帧条件独立与空白分隔规则，对相同词相连需省略无空白分隔路径，对混合与 transducer 模型的扩展原文未验证。删除只能给出至少一次的概率而不能计数，混淆网络反而能估计个数。论文还自述两处偏差，分子格遗漏次词从首帧开始与倒数第二词止于末帧的路径会高估首尾附近置信度，假设漏词会同时拉低邻近两词置信度。

未验证的部署条件集中在语言、格式与声学失配。多切分只适用于词元不跨词边界且以空格分词较稳定的语言，英语与印度尼西亚语已验证，汉语与泰语未验证。训练偏置同样未解决，CTC 只用单一切分训练却在估计时用全部切分，未来需在训练端最大化全部合法切分的似然才能充分释放多切分的潜力。声学覆盖上，CTC-conformer 微调覆盖 7 种语言的大规模数据，但在远场会议与跨模型高错误率下 3 类方法的 NCE 普遍转负，说明校准在严重失配下仍脆弱。

复现需要区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行，在本文均无肯定证据，原文未给出仓库与模型链接，应按无法一键复现准备，需自行实现 HLG 组网、前后向修正与词边界累加。核对前提包括同一 CTC-conformer 做置信度估计、两种假设源、3 种测试集划分、K2 加 1,024 去重 N 最优列表转混淆网络、聚合取均值、全部切分等权图，任一改动都会改变 NCE 与排序指标的相对顺序。

工程选型建议围绕是否需要错误类型与能否承担束搜索展开。若只需要词级正确概率且能接受无错误类型，聚合均值是最轻的选择，校准与全量排序在平均意义上最好。若需要删除插入替换且希望避开剪枝调参与显存风险，应优先上下文路线，它复用同一分子格且在平均错误类型指标上占优。若需要改错候选，则只能选混淆网络路线，但要预留剪枝调参与 N 最优规模的计算预算，并接受检错排序随规模增大而下滑的权衡。本文无试听页可对照，阅读时应以表格数值与上述前提为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移与码率等信号规格，仅说明使用 CTC 模型每帧输出包含空白符的词元后验，前向后向计算在 T 帧上展开，延迟与 RTF 原文未披露。
- **训练与评测数据**：置信度估计本身无需训练。CTC-conformer 在 140,000 小时多语数据上做 CTC 微调 7 轮并平均最优 10 个检查点，含 LibriSpeech 与 GigaSpeech 等开源及内部数据，另训练 32,000 词元 SentencePiece 分词器。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅说明 TorchAudio GPU 解码在 H100 上束宽超过 6 时崩溃，K2 格生成需严格剪枝并对部分长句回退到更严格剪枝以避免显存溢出。
- **核心超参数与配置**：CTC-conformer 含 2 层卷积与 24 层 conformer 加权求和后接每方向 768 节点双向长短期记忆层 2 层，32,000 维输出，第 5 与 11 与 17 层使用自条件，K2 剪枝取搜索束宽为 10 、输出束宽为 8 、最小活跃状态为 4 、最大活跃状态为 450 ，N 最优列表取 1,024 。
- **推理速度与部署开销**：原文未披露 RTF 与显存曲线，仅披露混淆网络路径需束搜索加 N 最优列表转混淆网络，上下文路径仅需单条假设的分子格加前后向计算，聚合路径仅需强制对齐加均值汇总。
- **开源产物与协议状态**：原文未给出代码与权重与数据的公开下载说明，应按未公开处理。
- **附录与补充材料要点**：原文未披露附录，关键限制与未来工作均写在正文，含首尾词位置高估、删除导致邻词置信度偏低、仅适用于空格分词语言及单一切分训练偏置。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.00912v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：无需训练额外置信度模块，仅由假设序列构造分子晶格经修正前后向推导出置信度与删插替闭环概率。

- 核心优势：跨三测试集与两种假设来源平均CSI宏平均F1以0.545高于混淆网络0.508且删除排序双指标领先。

- 核心优势：系统扫描TorchAudio与K2解码器及N-best尺寸并记录波束大于6崩溃与剪枝回退，稳定性证据链完整。

- 主要短板：平均表语境删除NCE以-2.207弱于混淆网络-1.570且AMI跨模型达-10.333，多切分单全切分性能几乎无差异。

- 主要短板：140K小时多语训练数据配比预处理与学习率优化器批量调度及硬件时长等关键配置缺失较多。

- 主要短板：仅记录解码器崩溃与显存溢出回退而无RTF延迟吞吐显存功耗实测，计算稳定性停留于口头主张层面。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
