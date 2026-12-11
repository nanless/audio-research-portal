---
title: "How Trustworthy Are Partial Spoof Detectors? A Cross-Domain Operational Audit for Speaker Recognition"
date: 2026-12-11
draft: false
tags: [语音伪造检测, 伪造片段定位, 评测协议, 鲁棒性, 语音]
categories: [论文速递]
description: "本研究以固定阈值审计 BAM、CFPRF 与 MRM 在四种部分伪造分布上的话语检测与时间定位，发现域内低于 1 % 的话语级 EER 在跨域后升至 12.26 % 至 27.65 % 且多数投票与 Oracle 重校准均无法恢复，代价是真实语音被大规模误拒与定位区间完全错位。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.15384"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "部分伪造检测器跨域还可信吗，一次固定阈值的运行审计"
paper_digest_original_title: "How Trustworthy Are Partial Spoof Detectors? A Cross-Domain Operational Audit for Speaker Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.15384v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.15384v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.15384v1.pdf"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本研究以固定阈值审计 BAM、CFPRF 与 MRM 在四种部分伪造分布上的话语检测与时间定位，发现域内低于 1 % 的话语级 EER 在跨域后升至 12.26 % 至 27.65 % 且多数投票与 Oracle 重校准均无法恢复，代价是真实语音被大规模误拒与定位区间完全错位。"
paper_digest_reader_sections: [{"heading":"部分伪造为何更难检测，四种攻击分布要检验什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三种定位范式与固定阈值审计流程如何组织评分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"话语检测与时间定位用哪些口径区分成功与失败","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"域内低于 1 % 的错误率在跨域后为何全面抬升","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"固定阈值误拒与相关错误如何锁死融合增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"审计边界、复现条件与部署选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA"],"name":"Yash Sukhdeve"},{"affiliations":["Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA"],"name":"Ajan Ahmed"},{"affiliations":["Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA"],"name":"Masudul H. Imtiaz"}]
paper_digest_abstract_sha256: "67616c02b8595520c618333a76b3e3fadc556c85b91d1acc2ab9f0ef4ef0f7ad"
paper_digest_sidecars: {"citation.bib":{"sha256":"1afdde4d5e799dc41862af197a7c31b7f75a55b58e0560f23a65afc3d1fdcd3c","url":"/audio-research-portal/client/papers/2026-12-11/2612-15384/citation.bib"},"citation.json":{"sha256":"4c35e0e88b7453c63771fee64482d71562e41f17a7873d48b3008b30b06a8ee7","url":"/audio-research-portal/client/papers/2026-12-11/2612-15384/citation.json"},"citation.ris":{"sha256":"ab587a3bbe54fa13cbcdcc55241fd4bffc2cb3f46e52313a85378d5f4ea6fc1f","url":"/audio-research-portal/client/papers/2026-12-11/2612-15384/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a58c0d12d66149410b8d7cd2858fcb2ab89c64593846de1cacae5ce4af1848eb","url":"/audio-research-portal/client/papers/2026-12-11/2612-15384/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3e68867e34086e33ae5367a7da7bb871cb174aa5916ea88df2019b1bc351b7d9"
paper_digest_api_reader_plan_sha256: "866d71b0e478dc84750e97c9bc34695f8cb87b0766645728dc2e0da7c4855e2a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d56accfc9a11d14382afc9445051fae1d564155f720e67394259a49cdaeb773e"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "731084bb962721573265d1e6963b3109a95785545513c287e0e8dcfc4444c614"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1c518b48efd14e6e9df08fc78dc3a708a23e94fcf90cdddfc00e6aab9e7cddd2"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ab20d38b36ada736d52df1488874db68db6126a03191e0aead15829e120f6c4"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 部分伪造检测器跨域还可信吗，一次固定阈值的运行审计

> 英文题目：*[How Trustworthy Are Partial Spoof Detectors? A Cross-Domain Operational Audit for Speaker Recognition](https://arxiv.org/abs/2612.15384v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 6.0/10 | 技术严谨 7.8/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.6/10 | 工程/实践 6.4/10


## 👥 作者与机构

- Yash Sukhdeve：Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA
- Ajan Ahmed：Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA
- Masudul H. Imtiaz：Department of Electrical and Computer Engineering, Clarkson University, Potsdam, NY 13699, USA

## 📌 核心摘要

**问题与瓶颈：** 部分伪造检测的输入为仅短片段被篡改、其余保持真实的连续语音，输出需同时给出整句是否含伪造的话语级判定与篡改区间的时间定位。现有主流路线在 PartialSpoof 上依赖拼接边界或传统合成痕迹，一旦攻击变为大语言模型引导的词替换加现代语音合成插入，或基于上下文再生的神经语音编辑，边界 discontinuity 减弱而帧级声学连续性增强。此时固定阈值与单分辨率打分难以同时维持低误报与准确定位，域内习得的线索能否跨域迁移成为部署前的关键疑问。

**核心思路与方法架构：** 与提出新检测器不同，本文的实质增量是建立跨域运行审计，用同一套域内标定、跨域不重调的固定阈值协议检验已发布模型的泛化，而保留三者原始结构与公开检查点不变。审计取一条待测语音，经冻结的自监督语音编码器得到帧级表示，再由各自后端给出帧级伪造分数并汇聚为话语分数与逐帧掩膜。BAM 以 WavLM Large 为前端并以边界感知注意力显式建模真伪过渡，输出汇聚至 160 毫秒分辨率；CFPRF 以 XLS-R 300M 为前端，先由帧检测网络生成粗候选区间，再由提议精修网络结合上下文调整边界，保持 20 毫秒分辨率；MRM 以 wav2vec 2.0 Large 为前端并以帧、段与话语三尺度损失联合约束跨尺度一致性，同样输出 20 毫秒分数。所有阈值均在域内 PartialSpoof 评测划分上取等错误率工作点，跨域直接沿用，从而将真品分布偏移与定位失效直接暴露为可核对的误报与交并比退化。

**关键实验与核心代价：** 在 PartialSpoof 评测划分上，BAM、MRM 与 CFPRF 的话语级等错误率 (Equal Error Rate, EER，越低越好 ↓) 分别为 0.54%、0.94% 与 5.88%，而在 LlamaPartialSpoof 上分别上升至 12.26%、24.76% 与 27.65%，明显高于域内水平。片段级 EER 在 LlamaPartialSpoof 上为 24.52% 至 43.82%，在 PartialEdit 上为 32.71% 至 45.15%，接近 50% 随机猜测水平，表明帧级区分能力已大幅塌缩。多数投票融合在域内将平均分类错误率 (Average Classification Error Rate, ACER，越低越好 ↓) 控制在 0.6%，在 LlamaPartialSpoof 上则上升至 34.4%，其真实语音误拒率高达 68.70%，软投票集成 EER 为 13.55% 并未优于最优单检测器 12.26%。本文未进行人工主观听测，未报告平均意见分 (Mean Opinion Score, MOS，越高越好 ↑) 或 UTMOS 等神经代理指标，核心代价完全体现在跨域误报激增与时间定位崩塌，而非参数或推理时延开销。

**适用边界与深读导览：** 上述结论成立前提是阈值仅在域内标定且跨域不重调，评测限定部分伪造子集并剔除全合成话语，HQ-MPSD 仅用英语子集且只报告话语级结果，PartialEdit 因无真品类无法计算话语级 EER。超出该范围的多语混合、编解码重合成变体与目标域自适应微调后的表现仍未覆盖，部署前需按同类异分布测试重估工作点。值得深读的线索是真品分数整体上移与编辑类分数区间压缩这两类不同的分数崩塌形态，如何分别推高误拒与抹平定位，以及错误重叠与交并比 (Intersection over Union, IoU) 分布如何共同证伪融合互补性假设。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/AVHBAC/partial-spoof-cross-domain-audit-reproducibility> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

- 数据相关资源：<https://github.com/AVHBAC/partial-spoof-cross-domain-audit-reproducibility> — 链接可访问（HTTP 200）；许可证：MIT

- 复现相关资源：<https://github.com/AVHBAC/partial-spoof-cross-domain-audit-reproducibility> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 部分伪造为何更难检测，四种攻击分布要检验什么

部分伪造只篡改话语中的一小段，其余保持真实，替换几个词就可能改变整段录音的语义。检测系统因此要同时回答两个问题，整条话语是否被篡改，以及篡改区间在时间轴上的具体位置。与整句合成或整句转换相比，这种局部篡改留下的声学痕迹更少，频谱上的拼接断点也可能被弱化，单纯依赖边界线索的系统容易失效。输入为连续波形，输出为话语级二分类标签加帧级伪造掩码，评估需同时考察检测与定位。

早期基准 PartialSpoof 将 ASVspoof 2019 LA 来源的合成与转换片段拼接到真实录音中，拼接痕迹相对明显。LlamaPartialSpoof 则用 LLM（大语言模型）挑选替换词，再用现代 TTS（文本转语音）生成语义连贯的插入段，并经强制对齐弱化接缝。PartialEdit 用神经语音编辑在原地重生成目标词，不产生拼接断裂。HQ-MPSD 则以多语种高质量合成为基础并控制合成痕迹强度，本文仅取英文子集以隔离语言因素。

下表列出审计使用的四个评测集合的规模与分工，规模从 21,588 条至 140,607 条不等，覆盖域内训练与阈值来源，以及 3 种性质不同的跨域攻击。理解各集合中伪造与真实语音的配比，是理解后文等错误率与误拒率口径的前提。其中 LlamaPS 与 HQ-MPSD 均含有整句合成子集，审计只保留部分伪造子集，PartialEdit 则完全没有真实语音类。

| Dataset | Total | Spoof | Genuine | Role |
| --- | --- | --- | --- | --- |
| PartialSpoof [19] | 71,237 | 63,882 | 7,355 | In-domain (train & threshold source) |
| LlamaPS [8] | 140,607 | 130,034 | 10,573 | Cross-domain: LLM-driven TTS |
| PartialEdit [21] | 88,330 | 88,330 | 0 | Cross-domain: neural speech editing |
| HQ-MPSD [6] | 21,588 | 15,487 | 6,101 | Cross-domain: TTS (English subset) |

从配比可见，PartialSpoof 评测划分含 63,882 条伪造与 7,355 条真实语音，LlamaPS 在剔除 9 条过短话语后保留 96,573 条部分伪造与 10,573 条真实语音，HQ-MPSD 英文子集含 9,384 条部分伪造与 6,101 条真实语音，另有整句合成被排除。PartialEdit 的 88,330 条均为编辑话语，没有真实语音类，因此其话语级 EER（等错误率）在定义上缺失，只能报告片段级与帧级指标，这一前提决定了后文表格中部分单元格为空。

### 三种定位范式与固定阈值审计流程如何组织评分

审计对象为 3 种公开定位检测器，分别代表多分辨率监督、边界感知注意力与由粗到精的提议精修。它们共享变换器自监督语音编码器作为前端，输出帧级表征后再经各自后端给出篡改分数。下表给出前端、后端与帧级输出分辨率，BAM 为 160 ms，CFPRF 与 MRM 为 20 ms，判定阈值分别固定为 0.99、0.71 与 0.92。

| Detector | Front-end | Back-end | Res. |
| --- | --- | --- | --- |
| BAM | WavLM Large | Boundary attention | 160 ms |
| CFPRF | XLS-R 300M | Proposal refinement | 20 ms |
| MRM | wav2vec 2.0 Large | Multi-resolution loss | 20 ms |

以一条 1 秒输入为例，流程按序推进，第一步将波形送入 WavLM Large 或 XLS-R 300M 或 wav2vec 2.0 Large 得到帧级表征，第二步经边界注意力或提议生成与精修或三尺度损失分支得到帧级分数，第三步将 BAM 的 160 ms 段分数复制到所含各帧以统一至 20 ms 粒度，第四步聚合为话语级分数并与域内阈值比较，第五步输出话语标签与伪造掩码。原文未披露采样率、特征维度与张量形状，此处仅能追踪分辨率与汇合逻辑，不补写缺失维度。

所有阈值均在 PartialSpoof 评测划分的等错误率工作点标定，不预留独立开发集，跨域时直接沿用，不做目标域重校准，以模拟一次标定后部署的情形。另设误接受率为 1% 的严格工作点，对应域内真实语音分数的 99 百分位。作为复现核对，CFPRF 片段级等错误率为 7.70%，接近文献报告的 7.61%，MRM 话语级与 BAM 片段级差距约在 1 个百分点内，远小于后文跨域退化幅度。

审计直接使用作者发布的检查点，不重新训练任一编码器与后端，梯度边界即为冻结全部参数、仅做推理评分。LlamaPS 与 HQ-MPSD 中的整句合成因缺少真实与伪造之间的过渡线索而错误率更高，审计按部分伪造任务将其排除，PartialSpoof 与 PartialEdit 中整句合成占比不足 0.1% 则按发布原样使用，共同评分集合保证了 3 种检测器的公平比较。

为预告后文融合失效的机制，下图给出 3 对检测器在四组数据上的错误交叠杰卡德系数，行表示检测器对，列表示数据集，颜色越深表示在并集错误中共享比例越高，可先对照域内互补与跨域相关的反差，并理解多数投票在域内得以纠错而在跨域失效的先兆，同时注意三前端预训练目标与语料各不相同，为后文归因于共享训练分布留下对照。

[![原论文 Figure 3：Pairwise Jaccard error overlap between detectors across datasets.](https://arxiv.org/html/2612.15384v1/error_correlation.png)](https://arxiv.org/html/2612.15384v1/error_correlation.png)

*论文图 3：检测器两两错误交叠的杰卡德系数热图，跨域下 CFPRF 与 MRM 高度重合（原论文 Figure 3）。*

该热图在域内三格分别为 0.052、0.175 与 0.082，均低于 0.18，而跨域下 CFPRF 与 MRM 分别升至 0.654 与 0.455，BAM 与另两者的交叠仍保持在 0.131 至 0.218，后文将结合多数投票误拒的变化解释共享训练分布的影响。PartialEdit 列三格均低于 0.06，说明在无真实语音类别的编辑数据上错误交叠的计算口径不同，需结合分数分布另行解读。

### 话语检测与时间定位用哪些口径区分成功与失败

检测侧报告两种粒度的等错误率，话语级将每条话语视为一个二分类样本，片段级将每一帧 20 ms 独立分类并在全部帧上计算等错误率，随机猜测对应 50%。部署侧另报告攻击呈现分类错误率、真实语音呈现分类错误率与平均分类错误率，其中平均分类错误率为前两者均值。原文明确不用准确率作为主要指标，因为各数据集伪造与真实语音比例差异大，类别不平衡下准确率缺乏信息量，且全程未做人工听测，均为自动分数度量。

定位侧对每条话语计算预测伪造掩码 \(P\) 与真实伪造掩码 \(G\) 之间的交并比，\(P\) 为检测器输出的伪造帧集合，\(G\) 为标注的伪造帧集合，空掩码对应真实语音且预测正确时的约定值为 1。计算目标是衡量时间位置的重合程度，而非仅判断有无篡改。

\[\text{IoU}=\frac{|P\cap G|}{|P\cup G|},\]

该式的统计直觉是交集越大、并集越小则重合越好，取值为 0 至 1 之间。极端情形下，预测与标注完全不交则为 0，属于完全定位失败，预测与标注同为空则按约定为 1，预测落在错误位置即使话语级判对也会得到低分。输出不参与梯度更新，直接驱动后文按话语绘制分布，以暴露标量错误率掩盖的位置偏差。

为分离判决门限的影响，审计定义两种平均方式，\(U\) 为全部测试话语集合，\(U_{spoof}\) 为其中标注伪造子集，\(P_{d}^{utt}\) 为在话语级阈值下仅当判为伪造才保留的掩码，\(P_{d}^{frame}\) 为在帧级阈值下直接二值化的掩码。两种条件分别对应运行与定位两种视角。

\[\begin{aligned} \displaystyle\mathrm{IoU}^{\mathrm{op}}_{d} \displaystyle=\tfrac{1}{|U|}\!\!\sum_{u\in U}\mathrm{IoU}\bigl(P_{d}^{\mathrm{utt}}(u),\,G(u)\bigr), \\ \displaystyle\mathrm{IoU}^{\mathrm{loc}}_{d} \displaystyle=\tfrac{1}{|U_{\mathrm{spoof}}|}\!\!\!\!\sum_{u\in U_{\mathrm{spoof}}}\!\!\!\mathrm{IoU}\bigl(P_{d}^{\mathrm{frame}}(u),\,G(u)\bigr). \end{aligned}\]

运行条件在全部话语上平均，误报真实语音会拉低均值并奖励正确拒绝，定位条件仅在伪造子集上平均，以隔离定位器本身的能力。该区分的下游意义在于，即使话语级检出成功，定位条件仍可能很低，对应神经编辑数据上激活存在但位置错位的情形。两种均值均无可学习参数，阈值分别取自话语级与帧级等错误率点。分布层面另报告交并比为 0 的完全失败比例与不低于 0.7 的高质量比例，评测集规模使单点率的抽样误差约在 1 个百分点内。

### 域内低于 1 % 的错误率在跨域后为何全面抬升

#### 话语级错误率跨域攀升

评测公平性建立在共同评分子集与部分伪造口径上，LlamaPS 与 HQ-MPSD 均剔除整句合成，PartialEdit 因无真实语音类不计算话语级指标。评价集规模在 21,588 条至 140,607 条之间，单点率的抽样误差约在 1 个百分点内，配对比较用 McNemar 精确检验。研究未安排人工听测，UTMOS、DNSMOS 等神经代理与 MOS 听测均未使用，结论仅关于自动错误率与交并比。下表为话语级 EER（等错误率），数值越低越好，是跨域退化的主证据。

| Detector | PartialSpoof | LlamaPS | HQ-MPSD |
| --- | --- | --- | --- |
| BAM | 0.54 | 12.26 | 8.25 |
| CFPRF | 5.88 | 27.65 | 12.52 |
| MRM | 0.94 | 24.76 | 10.31 |

域内三者话语级 EER（等错误率）分别为 BAM 0.54 %、MRM 0.94 %、CFPRF 5.88 %，多数投票融合将 BPCER（真实语音呈现分类错误率）压至 0.4 %。跨域到 LlamaPS 后分别升至 12.26 %、24.76 % 与 27.65 %，最佳者也扩大为 20 倍以上，HQ-MPSD 上为 8.25 %、10.31 % 与 12.52 %，最优者随数据集而变。配对检验在每个数据集上均显著，BAM 对 CFPRF 的分歧正确占比从域内 96 % 降至 LlamaPS 上 53 %。下表转入更细的片段级视角，Seg-EER 同样越低越好，Seg-F1 为同阈值下的调和平均分数。

| Dataset | Metric | BAM | CFPRF | MRM |
| --- | --- | --- | --- | --- |
| PartialSpoof | Seg-EER (%) | 4.65 | 7.70 | 13.91 |
|  | Seg-F1 | 0.796 | 0.896 | 0.818 |
| LlamaPS | Seg-EER (%) | 24.52 | 42.97 | 43.82 |
|  | Seg-F1 | 0.701 | 0.566 | 0.558 |
| PartialEdit | Seg-EER (%) | 45.15 | 32.71 | 44.07 |
|  | Seg-F1 | 0.314 | 0.435 | 0.322 |

跨行来看，片段粒度越细退化越明显，域内尚能保持可分，跨域后两家 20 毫秒分辨率模型的片段级等错误率同时逼近随机水平，未能形成互补。BAM 在 LlamaPS 上相对保持较低错误率，但在 PartialEdit 上同样失效，说明边界线索减弱后单靠过渡建模难以维持定位。CFPRF 在 PartialEdit 上错误率相对最低，但其调和平均分数仍处低位，表明可分信号有限且阈值难以兼顾漏检与误报，可见没有一家在三组条件下同时占优。

#### 片段级塌缩与定位分布

片段级上，PartialSpoof 的 Seg-EER（片段级等错误率）为 4.65 % 至 13.91 %，LlamaPS 上升至 BAM 24.52 %、CFPRF 42.97 %、MRM 43.82 %，后两者逼近 50 % 的随机水平。PartialEdit 上 BAM 与 MRM 为 45.15 % 与 44.07 %，几无定位能力，CFPRF 为 32.71 % 但其帧分数 ROC-AUC（受试者工作特征曲线下面积）达 0.721，说明存在可分信号却无法转为可靠判决。下图为运行条件下的逐话语交并比分布，横轴为交并比，纵轴为话语占比，顶两行为域内与 LlamaPS，底行为 PartialEdit，三列分别为 BAM、CFPRF 与 MRM。

[![原论文 Figure 1：Per-utterance IoU distributions (operational condition: all utterances at the utt-EER threshold)…](https://arxiv.org/html/2612.15384v1/iou_distributions.svg)](https://arxiv.org/html/2612.15384v1/iou_distributions.svg)

*论文图 1：三检测器在三组数据上的逐话语交并比分布，顶行在 1.0 处尖峰，跨域后向 0 端偏移（原论文 Figure 1）。*

分布形态与表格均值相互印证，顶行在交并比为 1.0 处均有高柱，对应被正确拒绝的真实语音，LlamaPS 中间行则向 0 端增厚且 1.0 尖峰收缩，PartialEdit 底行集中于 0 至 0.5 区间且达到 0.7 以上者不足 1.5 %。这意味着检测器仍可能触发话语级告警，但预测区间与真实编辑词很少重合，标量 EER（等错误率）会掩盖这种检测与定位分离，神经编辑弱化了训练分布中的拼接线索。

### 固定阈值误拒与相关错误如何锁死融合增益

#### 真实语音被误拒的运行代价

为考察部署代价，阈值固定于域内等错误率点与误接受率为 1% 的严格点，跨域不做重校准。真实语音呈现分类错误率即在此固定阈值下被误拒的真实语音比例，等错误率列对应等错误率工作点，严格列对应严格工作点。下表列出 3 种检测器与多数投票在三组数据上的误拒率，可直接读出真实语音分数上移的后果。

|  | PartialSpoof | PartialSpoof | LlamaPS | LlamaPS | HQ-MPSD | HQ-MPSD |
| --- | --- | --- | --- | --- | --- | --- |
| Detector | EER | FAR | EER | FAR | EER | FAR |
| BAM | 0.53 | 1.01 | 19.67 | 28.71 | 13.33 | 18.73 |
| CFPRF | 5.86 | 1.01 | 69.62 | 53.37 | 43.78 | 25.96 |
| MRM | 0.94 | 1.01 | 87.77 | 88.95 | 39.31 | 41.08 |
| Majority | 0.38 | 0.33 | 68.70 | 62.02 | 29.98 | 25.36 |

域内多数投票真实语音呈现分类错误率仅 0.38%，LlamaPS 上升至 68.70%，平均分类错误率从 0.6% 升至 34.4%，软投票等错误率为 13.55%，未优于最佳单检测器的 12.26%。严格点下多数投票仍误拒 LlamaPS 上 62.02% 与 HQ-MPSD 上 25.36% 的真实语音。下表为两种条件下的平均逐话语交并比，运行条件含全部话语，定位条件仅含伪造子集，可对照误拒与定位能力。

|  | PartialSpoof | PartialSpoof | PartialSpoof | LlamaPS | LlamaPS | LlamaPS | PartialEdit | PartialEdit | PartialEdit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Condition | BAM | CFPRF | MRM | BAM | CFPRF | MRM | BAM | CFPRF | MRM |
| Operational | 0.83 | 0.64 | 0.74 | 0.53 | 0.38 | 0.47 | 0.22 | 0.27 | 0.21 |
| localization-conditional | 0.59 | 0.78 | 0.67 | 0.49 | 0.53 | 0.53 | 0.19 | 0.23 | 0.20 |

该表显示运行条件与定位条件分离了判决与定位两类误差，域内运行均值以 BAM 领先而定位条件以 CFPRF 居首，说明误报会拉低运行分。跨域后运行均值全面下滑，LlamaPS 定位条件仍保持在 0.5 附近而 PartialEdit 跌至 0.2 附近，表明后者即使检出话语也难以对准篡改区间，定位失效独立于检出成败。

#### 分数塌缩与误差相关性

为直观呈现阈值失效过程，下图按行列组织了四组数据与 3 种检测器的话语分数分布。每类分数在其内部归一化至 100%，蓝色对应真实语音，红色对应伪造话语，黑色虚线标示域内等错误率阈值在跨域后保持不动的位置。四行自上而下分别为域内与三组跨域数据，三列自左至右分别为 3 种检测器，可逐行对比真实语音峰位如何向伪造区移动。

[![原论文 Figure 2：Detector score distributions for bonafide (blue) and spoof (red) utterances, each class…](https://arxiv.org/html/2612.15384v1/score_distributions.svg)](https://arxiv.org/html/2612.15384v1/score_distributions.svg)

*论文图 2：四组数据乘三种检测器的话语分数分布，虚线为域内等错误率阈值，跨域真实语音分数上移（原论文 Figure 2）。*

域内两类分数分离清晰，阈值位于低密度区，跨域后真实语音分数向伪造区上移而伪造分数保持高位，固定阈值因此拒绝大量真实语音。PartialEdit 行仅统计伪造语音（占该行全部样本），3 种检测器的分数均集中于高分伪造区，图中未绘出真实语音分布，仍无清晰可分阈值，帧级信号无法转化为可靠定位。这解释了等错误率阈值下真实语音被大量误拒，而伪造侧分数并未同步下移的非对称塌缩。

方法部分热图已预告误差相关性，域内 3 对交叠为 5.2%、17.5% 与 8.2%，均低于 18%，多数投票得以纠错。LlamaPS 上 CFPRF 与 MRM 交叠达 65.5%，HQ-MPSD 上达 45.5%，均为域内 8.2% 的数倍，MRM 失败时 CFPRF 有 72.7% 同败。3 种前端各不相同，相关性更可能源于共享的 PartialSpoof 训练分布。

即使用目标域标签做最优重校准，真实语音呈现分类错误率降至 17.7% 时攻击呈现分类错误率升至 9.7%，平均分类错误率仍为 13.7%，远高于域内 0.6%，剩余部分需借助目标域微调等表征适配。这说明固定阈值过期只是表层原因，深层是表征本身在新攻击下失效，阈值重调只能在误拒与漏检之间折中，无法恢复域内可靠性。

### 审计边界、复现条件与部署选型建议

审计结论成立于三个边界内，第一是训练分布单一，3 种检测器均只在 PartialSpoof 上训练，所见多为传统合成与变换拼接痕迹，未见过神经编辑与大语言模型驱动插入这类更自然的篡改。第二是语言与标注限制，跨域仅评估英文，HQ-MPSD 英文子集无公开帧级标注故只报话语级，PartialEdit 无真实语音故话语级等错误率缺失。第三是模型覆盖不全，近期的 SAL 与 Split and Conquer 因无公开检查点未被审计，结论不外推至所有定位架构。

复现条件方面，作者审计脚本与底层分数输出当前可访问，说明文档覆盖安装与推理但内容不完整，未标明完整训练与超参细节。3 种被审计检测器所用检查点的当前公开可用状态尚无法确认，本文域内复现误差约在 1 个百分点内，远小于跨域退化。审计对象为论文所述已发布模型而非独立重实现，实际运行仍需按各自仓库配置推理环境，检查点是否可直接下载运行尚无法确认。

工程选型上，域内等错误率只度量受控分布内的泛化，不代表未见音频上的可信性，评估应按 ISO / IEC 30107-3 口径在与训练定性不同的测试集上报告生物识别错误率。建议同时报告逐话语交并比分布而非仅平均值，以暴露检出但定位错误，并区分运行条件与定位条件两种交并比口径。固定误接受率为 1% 时真实语音误拒率同样跨域恶化，说明域内校准无法提供可迁移的操作保证，选型时应以误拒真实语音的运行代价为约束，而非仅看等错误率点。

未来工作指向 3 个方向，第一是在前端训练中加入语音自然的神经文本转语音编辑样本，以检验误差相关性是否下降，验证分布偏差解释。第二是目标域适配，已有研究显示少量微调可大幅降低跨域等错误率，代价是需要标注目标数据。第三是统一本地化度量，以交并比分布取代单点阈值依赖，兼顾误报与漏报。因此，可靠部署前需先用本审计流程做跨分布压力测试，而非直接沿用域内阈值。

机制上，判定阈值固定于域内等错误率工作点后跨域直接沿用，跨域后真实语音分数向伪造区漂移而伪造分数保持高位，导致固定阈值大量误拒真实语音。多数投票未能恢复性能，LlamaPartialSpoof 上 CFPRF 与 MRM 的错误交叠高达 65.5%，HQ-MPSD 上亦达 45.5%，远高于域内 8.2%，而 PartialEdit 上预测区与真实编辑词很少对齐，交并比不小于 0.7 的话语不足 1.5%。即使以目标域标签重校阈值，平均分类错误率仍远高于域内，说明剩余退化来自表征本身，需以目标域适配弥补。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：BAM 输出分辨率为 160 ms，CFPRF 与 MRM 为 20 ms，BAM 按 8 帧汇合后复制回帧级评分，采样率与帧长步长及通道特征维度等原文未披露
- **训练与评测数据**：三种检测器均在 PartialSpoof 上训练，审计使用 PartialSpoof 71,237 条等四个评测集合，LlamaPS 取 96,573 条部分伪造加 10,573 条真实语音，HQ-MPSD 取英文子集 21,588 条
- **算力与训练耗时**：原文未披露训练与推理所用硬件型号数量与步数耗时，审计为冻结检查点评分，不涉及重新训练
- **核心超参数与配置**：判定阈值 BAM 为 0.99，CFPRF 为 0.71，MRM 为 0.92，均固定于域内等错误率工作点，另设误接受率为 1% 的严格工作点，其余优化器与学习率等原文未披露
- **推理速度与部署开销**：原文未披露延迟与 RTF 及显存与参数量，仅报告错误率与交并比随分布变化的运行代价
- **开源产物与协议状态**：作者审计脚本与底层分数输出当前可访问，说明文档覆盖安装与推理但内容不完整，三种被审计检测器所用检查点的当前公开可用状态尚无法确认
- **附录与补充材料要点**：原文未设独立附录，关键补充为复现误差约在 1 个百分点内，完全合成话语错误率更高，目标域重校后平均分类错误率仍为 13.7%

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.15384v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：域内跨域对照扎实：BAM 话语级 EER 由域内 0.54% 升至 LlamaPS12.26% 量化超 20 倍退化，同时揭示最优归属随数据集变化且片段级近 50% 随机。

- 核心优势：运行代价与融合负结果完整：多数投票 BPCER 由域内 0.38% 升至 68.70% 使 ACER 达 34.4%，软投票 13.55% 未超最优单模型 12.26%，神谕重调后 ACER 仍 13.7% 证明阈值不可恢复。

- 核心优势：检出定位分离与相关失效机制可核对：IoU 运行与定位排序倒置且 PartialEdit 高质量定位不足 1.5%，CFPRF 与 MRM 的 Jaccard 重叠由域内 8.2% 升至 65.5% 并经 McNemar 检验。

- 主要短板：阈值直接在 PartialSpoof 评测划分上标定属最优情形，可能高估域内性能，复现差距约 1 个百分点虽远小于跨域退化仍需留意。

- 主要短板：仅审计三种有公开检查点的检测器，HQ-MPSD 仅用英语子集且无帧级标注，PartialEdit 无真品类，未覆盖编解码重合成与多区域篡改及推理成本。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
