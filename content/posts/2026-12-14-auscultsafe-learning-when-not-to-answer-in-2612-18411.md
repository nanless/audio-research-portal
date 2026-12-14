---
title: "AuscultSafe: Learning When Not to Answer in Medical Audio-Language Models"
date: 2026-12-14
draft: false
tags: [音频问答, 不确定性估计与校准, 基准测试, 医疗音频, 生理信号]
categories: [论文速递]
description: "把可靠性拆为输入可用、音频使用与输出稳定三处，用任务校准融合为保留分数，覆盖率减半时接受准确率从 39.56% 升至 53.44%，而输入失效几乎无法从输出自信度看出。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18411"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "何时不回答：听诊音频语言模型的多层可靠性估计"
paper_digest_original_title: "AuscultSafe: Learning When Not to Answer in Medical Audio-Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18411v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18411v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18411v1.pdf"
paper_digest_version_manifest_sha256: "a647c1c82d596c0168cc9da917240e1d4299a1d2148020d97f24dd2d266ce14b"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"application","id":"application.medical","label":"医疗音频"},{"facet":"signal","id":"signal.biosignal","label":"生理信号"}]
paper_digest_primary_method: "不确定性估计与校准"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把可靠性拆为输入可用、音频使用与输出稳定三处，用任务校准融合为保留分数，覆盖率减半时接受准确率从 39.56% 升至 53.44%，而输入失效几乎无法从输出自信度看出。"
paper_digest_reader_sections: [{"heading":"流利回答在输入、音频使用与输出三处如何失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"输入异常、音频使用与输出不确定如何汇成一个分数","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"近邻距离、注意平均与采样比较各自捕捉什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"覆盖下降时准确率与跨主干表现如何变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"校准误差分解与音频相关性探针说明什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"法官标签、注意代理与回顾性评测划定何种边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Eindhoven University of Technology, Eindhoven, The Netherlands"],"name":"Mustafa Talha İlerisoy"},{"affiliations":["Eindhoven University of Technology, Eindhoven, The Netherlands"],"name":"Tsai-Ning Wang"},{"affiliations":["Eindhoven University of Technology, Eindhoven, The Netherlands"],"name":"Mathias Funk"},{"affiliations":["Eindhoven University of Technology, Eindhoven, The Netherlands"],"name":"Mykola Pechenizkiy"},{"affiliations":["Eindhoven University of Technology, Eindhoven, The Netherlands"],"name":"Aaqib Saeed"}]
paper_digest_abstract_sha256: "1d107df0f18942eb9eb23d524c1eaf91a32bad68cedbfb1b4fd51fea8e4ac9a4"
paper_digest_sidecars: {"citation.bib":{"sha256":"29581563d0a299eaaca015488f85779942f34696f399941b3cfca4adafafeab8","url":"/audio-research-portal/client/papers/2026-12-14/2612-18411/citation.bib"},"citation.json":{"sha256":"7f4164ff823eed9296803d3c9043fe62ba9aa7669b4da853fd4c600c3263a5e7","url":"/audio-research-portal/client/papers/2026-12-14/2612-18411/citation.json"},"citation.ris":{"sha256":"3b26151b862b0d4d7fc5ffaa641e745ad10f806135774033fa8c68dc8bbb067f","url":"/audio-research-portal/client/papers/2026-12-14/2612-18411/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8bfae7eb73ebea508407ad7db9fb26ff5fc67d5edb87f08483122dd597562d80","url":"/audio-research-portal/client/papers/2026-12-14/2612-18411/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c641d2ae3c5689adc87486e2ca8529cec556c03a1dc0db14696839fae47bd9cf"
paper_digest_api_reader_plan_sha256: "b5ff9af817812ca3dfbabb906df6c5ae9b9bd80abafd31ecbc969002abdc69bf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9c2674236b19fcf4b4ba02cc0eac72a00ef5960de7c5c583bca49add257c2d5e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c83542d0e4e64c2205306ca834db1e27af43cfc2d33ddae09554a19e0b7b5d18"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "33cfb39007cf4f0a5908a4d576e92ec758596baf4b1004f0a59bb871afeb1622"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3877b0c5c3973dbd240fb547ddc60b6803eaba3a99472ec76e88d9f16be56c7f"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 何时不回答：听诊音频语言模型的多层可靠性估计

> 英文题目：*[AuscultSafe: Learning When Not to Answer in Medical Audio-Language Models](https://arxiv.org/abs/2612.18411v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **信号**：[生理信号](/audio-research-portal/papers/?concept=signal.biosignal)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Mustafa Talha İlerisoy：Eindhoven University of Technology, Eindhoven, The Netherlands
- Tsai-Ning Wang：Eindhoven University of Technology, Eindhoven, The Netherlands
- Mathias Funk：Eindhoven University of Technology, Eindhoven, The Netherlands
- Mykola Pechenizkiy：Eindhoven University of Technology, Eindhoven, The Netherlands
- Aaqib Saeed：Eindhoven University of Technology, Eindhoven, The Netherlands

## 📌 核心摘要

**问题与瓶颈：** 医学音频语言模型以听诊录音 a 与临床指令 x 为输入，生成开放式临床文本回答 \(\hat{y}\)。现有主流路线把拒答视为输出置信问题，仅在答案形成后检查不确定性。根本失效在于回答可在三处崩解，输入不可用如静音或非听诊音频，模型忽略音频而依赖语言先验，以及输出本身不稳定。论文实测表明前两类对输出分布几乎不可见，模型面对全静音时输出置信与正常时无异，任何输出侧校准都无法标记此类失败。

**核心思路与方法架构：** 与最接近的输出置信基线相比，实质增量是并行引入输入异常与音频接地信号，并经任务特定校准融合成单一正确性分数，保留输出不确定性而不单独依赖其排序。沿单条样本追踪，录音 a 经骨干编码为嵌入 \(e(a)\) 并归一化为 \(\tilde{e}(a)\)，与指令 x 及音频前缀共同送入解码器生成 \(\hat{y} = (\hat{y}_1, \dots, \hat{y}_T)\)。输入异常分数 \(q(a)\) 取与有效音频参考库的 \(k = 5\) 近邻欧氏距离均值，音频接地分数 \(g(a, \hat{y})\) 累计每生成词元对音频前缀的全部层头注意力并按长度平均，三路输出不确定性分别用平均词元熵 \(H_{mean}\)、权重扰动不一致性 \(\sigma_{MC}\) 与解码扰动一致性 \(c_{BERT}\) 刻画。五维向量经符号翻转与标准化后送入每任务独立的 \(L2\) 逻辑回归 \(f_{\tau}\) 得到 \(s(a, x, \hat{y}) \in [0, 1]\)，校准器在评测前冻结，按分数排序保留高分回答，原文未固定拒绝阈值。

**关键实验与核心代价：** 在 AuscultSafe-Bench 的 StethoLM 评测集上，接受准确率越高越好 ↑在 100% 覆盖率下为 39.56%，在 50% 覆盖率下 AuscultSafe 为 53.44%，同一设置下最强输出基线 MSP 为 47.44%，前者高于后者。输入鲁棒性中区分有效听诊与五类损坏音频的平均 AUROC 越高越好 ↑为 AuscultSafe 91.7%，词元熵基线为 59.7%，前者高于后者，其中全静音达 99.9% 而输出置信接近随机。校准方面，期望校准误差越低越好 ↓从仅输出全局校准的 0.127 变为全信号任务特定校准后的 0.054，方向为降低。代价上，双采样信号需生成 \(M = 10\) 与 \(K = 5\) 次回答且在多数覆盖率下单独排序低于随机，如 80% 覆盖率下 \(\sigma_{MC}\) 为 37.11% 而随机为 39.50%，原文未披露延迟或吞吐实测。正确性完全由 GPT-5-mini 自动判定，无临床医生验证。

**适用边界与深读导览：** 结论成立前提是回顾性基准与自动法官定义的正确性，未覆盖前瞻性临床流程、不同采集与人群亚组及真实部署成本，静音窗等部分损坏仍最难检出。代码库已给出可复现流程，复现时可对照损坏音频与矛盾音频下分数变化是否与论文一致。值得深读的线索是输入、接地与输出三路信号近乎正交如何支撑融合增益，以及注意力接地在分布重叠下为何只能作为群体信号而非逐例检测器。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/mtilerisoy/AuscultSafe> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 流利回答在输入、音频使用与输出三处如何失效

医疗听诊把心音、肺音与咳嗽音变成开放式临床文本后，可靠性不再是分类对错，而是生成回答能否被信任。AuscultSafe-Bench 覆盖检测、二值分类、临床报告、鉴别诊断、诊断推理、对比分析与部位分析共 7 类任务，回答形式从闭式判断到开放生成都有。流利句子可能掩盖不可靠推断，直接进入下游决策时会带来风险，问题于是变为在何处失效以及能否区分这些位置。

原文把失效分为三处，记录音为 \(a\)、临床指令为 \(x\)、生成回答为 \(\hat{y}\)。第一处是输入不可用，录音静默、损坏或根本不是听诊音。第二处是模型未使用音频，仅凭语言先验作答，文本流利但缺乏声学依据。第三处是输出本身不稳定，单步词分布熵高或多次采样互相不一致。三类变量类型不同，输入异常看音频嵌入偏离，音频使用看解码器对音频前缀的注意，输出不确定看词分布与采样稳定性，结果都汇入同一可靠性分数。

图示把上述三分法与保留策略放在一起，适合按面板顺序阅读。上半给出录音与指令进入音频语言模型并产生回答的路径，下半给出按可靠性排序后保留右侧高分回答并放弃左侧低分回答的动作，蓝色实心表示正确而红色空心表示错误，排序方向自左向右越来越可靠。

![原论文 Figure 1：Knowing when not to answer.](/audio-research-portal/images/papers/2612.18411/figure-1-358e2d33d2b33781.png)

*论文图 1：三处失效与排序保留示意：输入不可用、音频未使用与输出不稳定共同决定可靠性分数（原论文 Figure 1）。*

排序条带表明全部回答准确率为 39.6%，而回答侧准确率升至 53.4%，对应正文在 StethoLM 主干上覆盖率从 100% 降至 50% 时从 39.56% 升至 53.44% 的主结果。子图 a 下方同时标出只有第三处对输出自信度可见，前两处几乎不可见，这解释了为何仅校准输出无法发现静音输入，也引出多层信号联合建模的必要性。

### 输入异常、音频使用与输出不确定如何汇成一个分数

AuscultSafe 对每个三元组 \(a\)、\(x\) 与 \(\hat{y}\) 估计一个取值在 \([0, 1]\) 区间内的可靠性分数 \(s(a, x, \hat{y})\)，越大表示越可能正确。特征向量由 5 维组成，记为输入异常 \(q\)、音频使用 \(g\)、平均词熵 \(H_{mean}\)、权重扰动不一致 \(σ_{MC}\) 与解码稳定性 \(c_{BERT}\)，经符号翻转使大值统一表示更可靠，再经任务校准器 \(f_{τ}\) 映射为分数。推理时按分数从高到低排序并接受前 \(c\) 比例，\(c\) 在 \([0.5, 1]\) 区间内取值，\(c\) 为 1 时全部保留，\(c\) 减小时逐步放弃低分回答。

以一条听诊录音与一条二值分类指令为例，音频编码器先输出音频嵌入 \(e(a)\) 并归一化为 \(\tilde{e}(a)\)，同时形成固定长度音频前缀送入语言模型解码器。解码器在全部返回层与头上对音频前缀位置的注意累加为每词音频注意量，再在长度 \(T\) 上平均得到 \(g\)。输出侧同时计算平均词熵并做两组重采样比较，校准器把 5 维特征融合成分数并驱动保留或放弃。原文未披露采样率、帧长、步长、嵌入维度 \(d\) 与音频前缀长度，1 秒样本的帧数与张量形状无法复算，只能追踪分支与汇合关系。

子图 a 把上述流水线画成 3 条支路，音频嵌入支路走向近邻距离，解码器注意支路走向音频使用，生成文本支路走向熵与一致性，三者汇入每任务一个逻辑回归校准器并输出 0 到 1 的保留条。阅读时先看左侧录音与指令如何进入编码器与解码器，再看右侧校准器如何把向量变为放弃或作答的决策，任务标签标明二值分类为 7 类之一。

![原论文 Figure 2：AuscultSafe. (a) Input-anomaly, audio-grounding, and output-uncertainty signals are calibrated…](/audio-research-portal/images/papers/2612.18411/figure-2-cd81f3b2f9c83e5b.png)

*论文图 2：三支路可靠性估计与基准评测总览：近邻距离、解码注意与输出不确定经任务校准融合（原论文 Figure 2）。*

子图 b 中覆盖率从 100% 降至 50% 时深色 AuscultSafe 曲线从 39.56% 升至 53.4%，始终位于灰色输出基线上方，随机排序则几乎水平。子图 d 中校准误差由仅输出的 0.127 降至加入音频使用后的 0.085，再降至加入输入异常后的 0.063，最后以任务区分达到 0.054。子图 f 中不可用音频检测的深色点在全静音等 5 条件下都接近最右，而输出侧基线多集中在 50% 附近，极值条件与方向在结果节结合表格细读。

### 近邻距离、注意平均与采样比较各自捕捉什么

#### 三路信号的计算分工

输入异常分支回答录音是否可用，对象是整段波形的有效性而非临床结论。先取主干音频嵌入 \(e(a)\) 并做二范数归一化得到 \(\tilde{e}(a)\)，消除能量尺度差异后只比较方向差异。参考库取自主干训练切分中按来源分层的无标注有效录音，与评测集严格不重叠。检索时在归一化空间中寻找 \(k\) 个最近邻，原文取 \(k\) 为 5，对欧氏距离求平均得到 \(q(a)\)。数值越大表示与有效听诊越不相似，完全静音或非听诊录音会远离参考簇。在有效集内部，轻微偏离只轻微抬高 \(q(a)\)，下游校准器据此微调而不直接拒收。该量有双重去向，一是作为连续校准特征刻画残余非典型性，二是作为分布外检测器区分损坏输入。原文刻意不固定拒绝阈值，工作点取决于部署中误报代价。

音频使用分支回答有效录音是否被模型使用，对象是生成词与声学证据的关联强度而非文本流畅度。记音频前缀位置集合为 \(A\)，解码器层集合为 \(L\)，注意力头集合为 \(H\)，\(\alpha^{(\ell,h)}_{t,i}\) 表示生成词 \(\hat{y}_{t}\) 在层 \(\ell\) 头 \(h\) 对位置 \(i\) 的注意力。不挑选特定层头，而是对全部层、头与音频位置求和得到该词的音频注意总量 \(m_{t}\)，再在回答长度 \(T\) 上平均得到 \(g\)。归一化使不同长度与任务可比，数值大表示生成词更依赖音频前缀，长期忽略音频则取值偏低。若换入临床矛盾但仍属听诊的录音，\(g\) 会群体性下移，说明它对内容相关敏感而非仅对有无音频敏感。原文强调注意只是内部代理而非解释，须经音频替换探针验证。

输出不确定分支回答生成是否稳定，包含 1 个单次前向信号与 2 个重采样信号。平均词熵 \(H_{mean}\) 在每步词分布上求熵再平均，分布越分散取值越大，越大越不确定。权重扰动不一致 \(\sigma_{MC}\) 固定温度为 0.7 并启用 LoRA 适配器丢弃后抽取 \(M\) 为 10 个回答，取 1 减去平均成对 BERTScore，参数扰动下分歧大则取值高。解码稳定性 \(c_{BERT}\) 关闭丢弃并在温度 0.3、0.5、0.7、1.0 与 1.3 上抽取 \(K\) 为 5 个回答，取平均成对 BERTScore，解码扰动下一致性低则取值低。前者探参数敏感性，后者探解码分布敏感性，温度缺值不按惯例补充，两者方向相反但保留互补方差。

#### 任务校准与评测口径的衔接

任务校准回答不同任务能否共用同一映射，原文结论是否定的。报告、推理、分类与定位在格式、难度与错误分布上差异明显，单一全局映射拟合不良。原文为每个任务类别 \(\tau\) 独立拟合轻量逻辑回归 \(f_{\tau}\)，输入为 5 维特征向量，输出为回答正确的概率 \(s(a, x, \hat{y})\)。方向先对齐再标准化，\(q\)、\(H_{mean}\) 与 \(\sigma_{MC}\) 原始越大越不可靠，取反后使越大越可靠，缩放器只在校准切分上拟合。逻辑回归在切分更细的小样本下仍较稳定，因而适合按任务独立拟合。校准器在任务分层的 20% 校准切分上以法官正确性为目标拟合，缩放器与参数冻结后再用于不重叠的 80% 评测集，避免信息泄漏。

推理时选择性预测回答保留多少，做法是按分数排序后取前列。给定目标覆盖率 \(c\)，将样本按 \(s\) 降序排列并接受前 \(\lceil cN \rceil\) 个，\(N\) 为样本总数，接受集记为 \(S_{c}\)。全覆盖时全部保留，覆盖率下调时逐步放弃低分回答。若分数排序有效，接受准确率应随覆盖率下降而上升，这正是主要报告量。排序只决定相对顺序，不决定绝对阈值，阈值相等时的动作取决于部署约定的取舍，原文不预设统一工作点，检索得到距离后仍需校准器融合。

训练与反向采样、检索与融合、各组分母与合并分母需要分开理解。训练指校准器在 20% 切分上的有监督拟合，反向采样指推理后为度量稳定性而多次生成，两者阶段与目标不同。检索指输入异常在参考库上的最近邻查找，融合指逻辑回归对 5 维特征的加权映射，两者输入与输出不同。合并口径同样不同，总体接受准确率是按样本量加权的合并，总体分母为评测总数，而任务表现是在 80% 覆盖率下分任务报告，任务分母为该任务样本数，两者不能互相替代。

### 覆盖下降时准确率与跨主干表现如何变化

评测协议把可靠性与正确性分开，正确性由 GPT-5-mini 按参考一致性给出二值标签，既做校准目标也做选择性预测与错误检测的结局。校准器拟合后冻结，评测集按可靠性降序保留前 \(c\) 比例，\(c\) 从 100% 以 10% 步长降至 50%。基准包含随机排序、最大柔性概率、能量分数、平均词熵、MC 丢弃不一致与生成自一致，公平性前提是同一主干在 100% 覆盖率下准确率相同，因此各列差异只反映排序质量。

#### 覆盖准确率与跨主干比较

下表为跨主干选择性预测结果，列为 100%、80% 与 50% 覆盖率下的接受准确率，行按主干分组并保留输出基线与完整方法，单位为 % 且越大越好。

| Backbone Method | @100 | @80 ↑ | @50 ↑ |
| --- | --- | --- | --- |
| MSP | 18.82 | 20.92 | 24.65 |
| Qwen2.5-Omni-7B |  |  |  |
| AuscultSafe | 18.82 | 21.23 | 26.43 |
| MSP | 23.65 | 26.32 | 31.76 |
| Audio Flamingo 3 |  |  |  |
| AuscultSafe | 23.65 | 27.16 | 33.26 |
| MSP | 24.10 | 26.58 | 31.42 |
| Audio Flamingo Next |  |  |  |
| AuscultSafe | 24.10 | 27.45 | 33.87 |
| MSP | 39.56 | 42.20 | 47.44 |
| StethoLM |  |  |  |
| AuscultSafe | 39.56 | 44.71 | 53.44 |

按原文算一步，StethoLM 主干在 50% 覆盖率下完整方法为 53.44%，100% 覆盖率下为 39.56%，差值为 13.88 个百分点。同一格对比最强输出基线为 47.44%，完整方法高出 6.00 个百分点，且在 90% 覆盖率下优势仅为 0.67 个百分点，说明越放弃更多低分回答区分度越大。跨主干在 50% 覆盖率下相对各自 100% 的提升分别为 7.61、9.61、9.77 与 13.88 个百分点，相对各自最强输出基线的优势分别为 1.78、1.50、2.45 与 6.00 个百分点。代价是两次随机采样信号在多数覆盖率下低于随机排序，稳定一致并不意味正确，语言先验驱动的稳定错误会被误判为可靠。

#### 四种判定实例对照

频谱图按时间与频率展开，横轴为 Time(s) 从 0 到约 7 秒，纵轴为 Hz 从 512 到 4096，颜色从 -80 到 +0。子图 A 与子图 C 为分布内分类，子图 B 为分布内报告，子图 D 为分布外识别，每幅给出指令、参考、模型生成与可靠性分数、输入异常、平均熵与语义一致性，适合对照阈值 2 侧的得失。

![原论文 Figure 3：Representative AuscultSafe decisions across the four selective-prediction outcomes: correct…](/audio-research-portal/images/papers/2612.18411/figure-3-eb5ac5c57fd9c277.png)

*论文图 3：四种判定实例：正确接受、错误放弃、错误接受与正确放弃的频谱与信号对照（原论文 Figure 3）。*

子图 A 的正确接受结合低异常 0.144、低熵 0.099 与一致性 1.000，分数高达 0.872。子图 D 的正确放弃对应高异常 0.662 与高熵 0.748，分数仅为 0.293，模型把喷嚏误为哮鸣但因输入偏离而被放弃。两类错误标出标量阈值的极限，子图 B 的不确定但正确回答被放弃，子图 C 的自信、稳定且看似使用音频的错误回答以 0.678 越过阈值，提示未来需要按信号或按代价设定阈值。

### 校准误差分解与音频相关性探针说明什么

消融以期望校准误差 ECE ↓ 为尺度，越小表示可靠性与经验正确率越一致，报告为 5 次随机种子运行的均值与标准差。首行仅用输出信号加全局校准，之后依次加入音频使用、输入异常，最后把全局校准换为任务区分校准。特征经符号翻转与标准化后输入同一逻辑回归族，训练预算相同，因此误差下降可归因于信号与校准范围而非容量变化。

#### 误差随信号增加而下降

下表为消融结果，勾选表示启用输出、音频使用、输入异常、任务区分与全局校准，末列为 ECE ↓，5 次运行均值加减标准差。

| Output | Ground. | Input Anom. | Task-spec. | Global | ECE ↓ |
| --- | --- | --- | --- | --- | --- |
| ✓ |  |  |  | ✓ | 0.127 ± 0.024 |
| ✓ | ✓ |  |  | ✓ | 0.085 ± 0.017 |
| ✓ | ✓ | ✓ |  | ✓ | 0.063 ± 0.013 |
| ✓ | ✓ | ✓ | ✓ |  | 0.054 ± 0.007 |

按原文算一步，仅输出全局校准为 0.127 ± 0.024，加入音频使用后为 0.085 ± 0.017，加入输入异常后为 0.063 ± 0.013，换为任务区分后为 0.054 ± 0.007。从首行到末行的相对降幅为 57.5%，计算为 0.127 减 0.054 后除以 0.127。输入异常带来的下降与不可用音频检测一致，输出侧在全静音上接近随机而输入分支接近完全检出，说明该层不可省略。任务区分在小样本下仍稳定，是低数据机制下的关键选择。

#### 音频替换探针与校准器选型

矛盾音频探针固定指令而把录音换为临床内容矛盾但仍有效的同域听诊，平均音频使用分数在 7 类任务中全部下降，降幅从检测的 19.2% 到二值分类的 39.9%，其余任务在 29.0% 到 34.5% 之间。分布距离 Wasserstein 与 KS 统计量同步移动，说明是整体左移而非少数离群点。原始与矛盾分布在每类任务中仍有重叠，因此该分数是群体层面的音频使用信号，而非单样本失配检测器，单样本输入有效性仍由输入异常分支承担。特征相关性支持可分性，输入异常、音频使用与平均熵之间 Pearson 相关绝对值不超过 0.32，而两组随机信号因构造互为反向而相关为 -0.70，但仍保留独立方差供校准器利用。校准器选型上多层感知机在切分从 30% 缩至 10% 时从 0.048 升至 0.087，逻辑回归始终不超过 0.042，任务区分的低数据条件决定了低容量选择的合理性。

### 法官标签、注意代理与回顾性评测划定何种边界

#### 自动评判与注意力代理的限度

正确性标签依赖单一自动法官 GPT-5-mini，提示词要求只回答是或否并忽略风格差异与细小缺失。该做法使开放式临床文本可规模化评分，保持与主干报告准确率同一口径，但校准目标是法官眼中的正确而非经核实的临床真相。每个样本只得一个二值标签，既做校准集的训练目标，也做测试集接受准确率的判定依据。法官系统偏差会直接进入可靠性分数，跨法官一致性与临床医生验证都未在本轮材料中给出，引用结果时须注明该前提。

音频使用分数度量生成词对音频前缀的注意强度，属于内部代理而非临床依据的因果证据。计算时汇聚全部解码层与全部注意力头的权重，再对生成序列长度取平均，使不同长度与不同任务之间可比。注意作为解释本就存在争议，数值高不等于抓住病理特征，数值低也不直接等于误诊原因。矛盾音频探针只给出群体层面随临床相关性左移的证据，分类下降约 39.9%，检测下降约 19.2%，其余任务介于 29.0% 与 34.5% 之间，且每类任务的原始与矛盾分布都有重叠，不能当作单样本报警器。

评测是回顾性固定基准，由 9 个公开来源的 16,949 个对子构成，覆盖心脏、呼吸与咳嗽等听诊类型与 7 类临床任务，包括检测、二分类、报告撰写、鉴别诊断、推理、对比与定位分析，未进入前瞻性临床流程。其中 3,321 个对子来自训练未见来源，占比 19.59%，用于在真实分布偏移下检验接受准确率与输入异常，而非仅在同分布内自证。固定基准便于复现比较，但不观察医生行为、后续决策与患者结局，不能据此声称临床效用。

任务校准与参考库的执行顺序同样关键，可靠性映射按任务分别拟合而非全局共用一个映射。方向为负的输入异常、平均词熵与权重扰动不一致性先做符号翻转，使数值越大统一表示越可靠，再用仅在校准集拟合的标准化器归一后送入逻辑回归。输入异常参考库取自主干训练集中按来源抽取的无标签样本，与评测集无重叠，全部预处理与校准参数在评测前冻结，避免评测信息回流。

#### 风险公平与复现前提的交代

选择性预测有双向风险，错误保留会给错误临床陈述赋予权威，过度放弃会扣留有用信息并侵蚀信任。正确接受多对应低异常、低熵与高一致，正确放弃多由高异常与高不确定驱动，而两类错误恰好落在标量阈值 2 侧。不确定但正确的回答可能被延迟，流畅稳定但贴合语言先验的错误回答可能越过阈值，单阈值无法同时消除两类失误。由于标签来自自动法官，保留回答的可靠性是评测条件下的估计，不能当作部署安全保证，部署应透明呈现放弃与不确定。

公平性与泛化尚未审计，采集方案、人群与患病率差异都可能使同一阈值在亚组间表现不一。可靠性估计在一类人群上校准良好，不等于在另一类人群上同样可用，欠代表人群可能面临系统性低估或高估。分布外 3,321 个对子的总体增益不能保证欠代表人群同样受益，亚组层面的准确率与可靠性需单独评估。若不做亚组核查就直接沿用统一阈值，可能把数据不均衡转化为服务不均衡，这是进入真实场景前必须补足的工作。

数据沿用既有听诊基准的内容与任务划分，仅新增可靠性协议与损坏套件，未收集新患者数据并只报告聚合结果。损坏套件以 10 dB 信噪比混入白噪声与日常环境声，以全零波形模拟完全缺失，以 1 秒置零窗模拟部分丢失，以长度匹配的非听诊片段模拟域外输入，逐一隔离不同失效。复现须以任务分层校准冻结、参考库不重叠与注意力全层全头汇聚为前提，校准器在 20% 分层子集拟合后冻结，评测使用互不重叠的其余部分。代码链接以页面实际内容为准，不因链接可达而默认作者已开源全部产物。

跨主干复现须注意映射一致与参数冻结，主干默认采用 StethoLM，另在 Qwen2.5-Omni-7B 等三个通用音频语言模型上各自独立重拟合校准器。音频使用分数对每个主干同样汇聚全部解码层与全部注意力头后按生成长度平均，仅音频词元所占输入位置的对应关系随架构而异，未引入替代信号或结构改动。全部预处理、标准化与投影参数与估计器一同序列化冻结后用于互不重叠的评测集，实验在 Snellius 超算以单块 NVIDIA H100、8 个 CPU 核心与 80 GB 系统内存完成，并以 5 次随机种子报告均值与标准差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与嵌入维度，损坏测试含全静音、1 秒随机静音窗、10 dB 信噪比高斯白噪声、10 dB 信噪比日常环境音混合及等长非听诊替换，延迟与 RTF 未披露
- **训练与评测数据**：AuscultSafe-Bench 含 16,949 个指令应答对，覆盖 7 类心肺任务与 9 个公开音频来源，其中 3,321 个来自训练未见来源视为分布外，校准用任务分层 20% 子集，评测用剩余 80% 不重叠集合，输入异常参考库取主干训练切分中 20% 无标注音频跨来源抽样
- **算力与训练耗时**：实验在 Snellius 超算上运行，每个任务使用 1 张 NVIDIA H100 GPU、8 个 CPU 核与 80 GB 系统内存，原文未披露总训练步数与整批耗时
- **核心超参数与配置**：近邻数 k 为 5，权重扰动采样 M 为 10 且温度固定为 0.7 并启用 LoRA 适配器丢弃，解码采样 K 为 5 且温度序列为 0.3、0.5、0.7、1.0 与 1.3 并关闭丢弃，任务校准器为 L2 逻辑回归且 C 为 1.0
- **推理速度与部署开销**：原文未披露 RTF、首词延迟、吞吐与显存占用，仅说明推理时按可靠性分数排序并保留前 c 比例，c 在 0.5 到 1 之间取值且 c 为 1 时全部保留
- **开源产物与协议状态**：论文正文给出代码链接，本次外部检查显示该链接可达并标注为第三方提及，未能确认作者代码与权重是否已公开可下载，系统是否可直接运行需以链接页面实际内容为准
- **附录与补充材料要点**：所给材料包含附录，说明随机生成信号构造与校准器实现、基准任务与来源构成与法官提示词与损坏构造、特征相关性与校准器选型与错误检测与矛盾音频探针，以及复现所需的注意力取法与算力配置及局限与伦理讨论

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18411v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：50% 覆盖率接受准确率 53.44% 超过最强输出基线 MSP 的 47.44%，80% 覆盖率 44.71% 超过 42.20% 且七个任务均为最好。

- 核心优势：五类损坏平均 AUROC 91.7% 大幅超过词元熵 59.7%，全静音达 99.9% 而 MSP 仅 58.4% 接近随机。

- 核心优势：ECE 从仅输出全局校准 0.127 降至全信号任务特定校准 0.054，每层叠加均降低且跨四骨干一致增益。

- 主要短板：正确性完全由 GPT-5-mini 判定无临床医生验证且逐例 AUROC 仅 0.63，非听诊 FPR95 为 46.5% 逊于词元熵 41.6% 未实现每列最优。

- 主要短板：双采样需 M=10 与 K=5 次生成且单独排序多低于随机，原文未披露延迟或吞吐实测，部署成本未经验证。

- 主要短板：仓库 HTTP 200 可达但探测为未检出代码权重数据文件的疑似占位框架，无权重与数据集下载链接。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
