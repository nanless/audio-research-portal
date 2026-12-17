---
title: "Better Data Is the Key to Winning the Real-TSE Challenge"
date: 2026-12-16
draft: false
tags: [目标说话人提取, 课程学习, 数据增强, 数据集构建]
categories: [论文速递]
description: "以四阶段课程与近讲投影伪目标替代架构调优，在真实开发集把 TER 从 0.70 降至 0.37 并获 Track 2 第一，但两项指标可被对抗优化推高且部署成本未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20747"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "更好的数据是赢得真实目标说话人提取挑战的关键"
paper_digest_original_title: "Better Data Is the Key to Winning the Real-TSE Challenge"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20747v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20747v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20747v1.pdf"
paper_digest_version_manifest_sha256: "f2919beae045fb362d86c48bba944b3f0d4652bca056dcb1ab776e42aee3411d"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"}]
paper_digest_primary_method: "课程学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "以四阶段课程与近讲投影伪目标替代架构调优，在真实开发集把 TER 从 0.70 降至 0.37 并获 Track 2 第一，但两项指标可被对抗优化推高且部署成本未披露。"
paper_digest_reader_sections: [{"heading":"远场多说话人重叠为何使仿真训练在真实录音上失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段课程把完全重叠、模拟对话、模拟远场与真实远场逐级衔接","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"近讲投影与串话清理如何把真实录音变成可训练伪目标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"时域与多尺度频谱重构损失如何配合指标感知项切换","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开发集上逐阶段降低错误率，但精度与召回此消彼长且两项指标可被推高","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"伪目标相位、标签不完美与指标可操纵性限制结论外推","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Dominik Klement"},{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Yoshiki Masuyama"},{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Christoph Boeddeker"},{"affiliations":["Mitsubishi Electric Corporation, Kanagawa, Japan"],"name":"Kohei Saijo"},{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Julius Richter"},{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Gordon Wichern"},{"affiliations":["Mitsubishi Electric Research Laboratories, Cambridge, USA"],"name":"Jonathan Le Roux"}]
paper_digest_abstract_sha256: "f9cc24e62d0b128fa316e8ec5075643ded034f4d389d33b3b819dd6ce099810f"
paper_digest_sidecars: {"citation.bib":{"sha256":"ab184b97751c2da5bd005a7ef0e1d8f83312641426e9ac336e5fe522c02b25d2","url":"/audio-research-portal/client/papers/2026-12-16/2612-20747/citation.bib"},"citation.json":{"sha256":"f9e9c482f56d25054b5adefdbd0af5140e5c07864390a7870a59fab589b72551","url":"/audio-research-portal/client/papers/2026-12-16/2612-20747/citation.json"},"citation.ris":{"sha256":"c3928b06feffacd2e3a949bf459347d41d62d785b88cfe2cfb3505cca6d173b0","url":"/audio-research-portal/client/papers/2026-12-16/2612-20747/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"67ae898e3898ee425b82edacbfb8ab5873491519c619a266d2f4e1865bec048d","url":"/audio-research-portal/client/papers/2026-12-16/2612-20747/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5bbbd9cab6c2507215f5a9668ac518eba86fc045d5bdcce8dcd154a49de5502e"
paper_digest_api_reader_plan_sha256: "e65bfdde55dfe1a082e94a73cf0e20d7c5573124fc00b91d8a017c5015900eac"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "219a205bff465d577ffc6f14f7c5eaaa2b142cb767fdb7bebc81e477630866be"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c4cf682b2c4642e1cd51334e74afde0ca9a3e4f9a23b14b208bf5d4e8147771e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e3b5c22e1f85c1f0ae03b569a8a23ee8435390da6d12bd790cd24c9f7ef2db69"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d66a65e6546e423fa9c7cacea05c8db17b0bb025d7f6fa1eb13c04ef3b90efbe"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 更好的数据是赢得真实目标说话人提取挑战的关键

> 英文题目：*[Better Data Is the Key to Winning the Real-TSE Challenge](https://arxiv.org/abs/2612.20747v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.9/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.3/10
>
> 发表/录用标记：SLT


## 👥 作者与机构

- Dominik Klement：Mitsubishi Electric Research Laboratories, Cambridge, USA
- Yoshiki Masuyama：Mitsubishi Electric Research Laboratories, Cambridge, USA
- Christoph Boeddeker：Mitsubishi Electric Research Laboratories, Cambridge, USA
- Kohei Saijo：Mitsubishi Electric Corporation, Kanagawa, Japan
- Julius Richter：Mitsubishi Electric Research Laboratories, Cambridge, USA
- Gordon Wichern：Mitsubishi Electric Research Laboratories, Cambridge, USA
- Jonathan Le Roux：Mitsubishi Electric Research Laboratories, Cambridge, USA

## 📌 核心摘要

**问题与瓶颈：** 目标说话人提取（Target Speaker Extraction，TSE）要求依据一段注册语音，从远场混合录音中提取指定说话人的语音。Real-T 数据集包含英语与汉语的真实远场会话混合，混合最长约 1 分钟，可含重叠、噪声与混响，训练时则随机截取 8 秒片段。现有方法多在 Libri2Mix 等模拟数据上训练，尺度不变信噪比（SI-SDR，越高越好 ↑）可提高 20 dB 以上，却常在 CHiME-6、DipCo 等真实会话上失效。根因在于模拟混合的完全重叠模式与真实声学条件同真实远场会话不匹配，模型学到的映射难以迁移。

**核心思路与方法架构：** 本文保留挑战基线的多层说话人条件 Band-split RNN（BSRNN），仅将 BRNN 块由 6 个增至 10 个、说话人编码器由 EcapaTDNN-512 换为 EcapaTDNN-1024，实质增量放在 4 阶段课程训练与数据预处理而非新架构。阶段 1 用在线生成的完全重叠合成混合学习注册到提取的映射，阶段 2 用改进的 FastMSS 模拟器生成的含停顿与静默的会话混合适应自然轮次，阶段 3 用 CHiME-6、AMI、AISHELL-4 与 AISHELL-5 单说话人片段拼成的模拟远场混合缩小通道落差，阶段 4 用真实远场混合与由近讲麦克风同步投影得到的增强伪目标继续训练。阶段 4 的伪目标经最大峰值互相关同步、因果 Wiener 投影与语音增强生成，阶段 3 的最优模型还先用于压低 CHiME-6 与 AMI 近讲录音中的串话。

**关键实验与核心代价：** 在 Real-T 开发集上，基线的 TER 为 0.70，4 阶段模型降至 0.37，方向为越低越好 ↓；同一划分下 DNSMOS OVRL（神经代理语音质量指标，越高越好 ↑）由基线的 1.50 升至 2.84，DNSMOS P.808 由 2.72 升至 3.33。仅用重构损失重训 4 阶段的模型 TER 同为 0.37、DNSMOS OVRL 为 2.89、DNSMOS P.808 为 3.32，说话人相似度则由指标感知模型的 0.55 降至 0.47。对 4 阶段输出做测试时对抗攻击后，TER 仍为 0.37、F1 仍为 0.88，但说话人相似度由 0.55 升至 0.99、DNSMOS OVRL 由 2.84 升至 4.07，显示两项被优化指标可被大幅抬高。原文报告该系统在评估集取得 46.2% 的 TER，并称比第二名绝对低 4.7%，论文未给出正式人工听测的 MOS 数值与听众信息，仅报告作者试听未闻明显身份差异。

**适用边界与深读导览：** 结论成立于 Real-T 的英语与汉语远场噪声混响会话、近讲伪目标可得且经筛选的条件下，原文未按语言、噪声类型或重叠程度细分结果，也未说明参数量、推理时延与硬件。伪目标相位可能同远场混合不对齐，故后两阶段使用幅度多尺度 STFT 损失，并与仅在模拟数据上计算的时域损失及指标感知损失组合。深读时值得核查阶段累进增益中有多少来自数据与额外训练、多少来自架构放大，以及被优化的 DNSMOS OVRL 与说话人相似度为何不适合作为独立质量证据。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/merlresearch/real-tse-training> — 链接可访问（HTTP 200）

- 论文所列链接：<https://real-tse.github.io/assets/pdf/Real> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 远场多说话人重叠为何使仿真训练在真实录音上失效

目标说话人提取要从一段混合语音里只留下指定说话人的声音，输入同时包含多人重叠、噪声与混响，输出是与目标说话人注册语音身份一致的单路波形。注册语音提供“要找谁” 的身份线索，混合语音提供“在何处找” 的时间内容，两者缺一不可：没有注册语音，模型只能做无差别分离；没有混合语音，也就没有待提取的声学证据。真实对话长达 1 分钟量级，目标说话人可能时断时续，还会与他人轮流发言，因此任务本质是逐时帧判断目标是否存在并重构其波形，而不是把整段录音一次性分类。

仿真基准上的成功容易误导对真实场景的预期。在 Libri2Mix 等仿真数据集上，已有方法可把尺度不变信噪比（SI-SDR）提升 20 dB 以上，说明模型在受控重叠与干净声学条件下能学会按身份分离。但这类评测的混合由干净语音人工相加得到，重叠比例、停顿分布与房间响应都与真实会谈不同，指标高只证明模型掌握了仿真任务的统计规律，不能证明它能处理远场录音中的弱目标、强混响与持续背景噪声。把仿真增益直接外推到真实部署，正是本文要纠正的起点。

失效的根源是分布失配，具体落在两处。其一是重叠模式失配：仿真常把 2 名说话人完全重叠，而真实对话包含停顿、轮替与短暂重叠，模型若只见过完全重叠，就可能把停顿误判为目标缺失，或把非目标发言误留。其二是声学条件失配：真实远场包含设备与通道差异、长混响、环境噪声与串话，近讲麦克风还会录到非目标说话人。训练分布与评测分布在时间结构和声学通道上同时偏移时，单纯增加模型规模难以补齐缺失的真实样本，这也是作者把重点从结构调优转向数据的原因。

课程学习的依据在原文中被单独点明：从较易样本开始并逐步引入更难样本，有助于提升性能、泛化与收敛速度。放到本任务里，易与难不是抽象难度，而是可控变量的逐步放开。完全重叠混合中目标与干扰同时出现，模型先学会按注册身份选出目标；模拟对话再加入停顿与静默，迫使模型学会在目标缺席时输出静默；真实远场最后加入设备、通道与串话，迫使模型放弃捷径。顺序改变的是监督信号的分布，而不是损失函数的数学形式。

真实目标说话人提取数据集 Real-T 由英文与中文的后处理含噪混响对话混合构成，单段最长 1 分钟，包含多名重叠说话人，专门用于暴露上述失配。挑战要求在同一评测口径下比较不同系统，本文提交方案选择已有的带分割循环网络（BSRNN）基线结构，只改变数据准备与课程顺序，并报告在开发集上的逐阶段变化。阅读时应先分清三件事：仿真指标与真实指标不可混比，开发集与最终评测集不可混比，直接优化的神经指标与未参与优化的指标也不可互相替代。

### 四阶段课程把完全重叠、模拟对话、模拟远场与真实远场逐级衔接

方法总览是一个四阶段课程，前一阶段的权重作为后一阶段的初始化，数据难度沿完全重叠、模拟对话、模拟远场、真实远场逐级增加。图中四个编号框从左到右依次对应四个阶段，下方圆柱表示各阶段主要数据来源，箭头表示数据注入方向与阶段衔接方向。第一阶段与第二阶段共用干净单说话人语音以及噪声与房间响应两类来源，第三阶段改用从远场录音切出的单说话人片段，第四阶段再改用真实多说话人远场混合，并继续混入前序数据以保持多样性。

![原论文 Figure 1：Training and data pipeline overview.](/audio-research-portal/images/papers/2612.20747/figure-1-56b4770ddf3b1acb.png)

*论文图 1：四阶段训练与数据流水线：前两阶段用干净语音加噪声与房间响应，后两阶段逐步引入远场单说话人与真实多说话人混合（原论文 Figure 1）。*

看图时先追踪数据来源而非模型结构：左侧两个圆柱同时向上连接第一与第二阶段，说明前两阶段的差别不在原始语音池，而在混合方式与对话时间结构；第三阶段的圆柱只连到模拟远场微调框，说明该阶段开始使用真实录音切出的单说话人片段拼成远场混合；第四阶段圆柱连到真实远场微调框，且框内分层色带与图注共同说明它同时使用真实混合和第二、第三阶段数据。阶段箭头从左至右传递的是已训练权重，不是把四组数据一次性合并训练，顺序本身就是方法的一部分。

#### 前两阶段的语音清洗与声学增强

第一阶段先清洗大规模单说话人语音池，来源包括 LibriSpeech、VoxCeleb2、Emilia-YODAS 英文与中文、VCTK 与 EARS。作者先用 DNSMOS 的 OVRL 分数只保留 > 3.0 的录音，等于 3.0 时不保留；再用 ClearerVoice 的 MOSSFormer 掩码增强处理 VoxCeleb2 与 Emilia-YODAS 等含噪语料；随后用预训练 ResNet34 计算增强前后说话人余弦相似度，相似度 < 0.85 时过滤，等于 0.85 时保留，因为低相似度样本常混有多人或严重退化。最后用 Montreal Forced Aligner 做词级对齐，避免把非语音片段当作注册语音或目标。清洗顺序先筛掉整体质量过低的录音，再处理噪声与混响，最后核对身份一致性与时间边界，使后续合成混合的干净语音来源更可靠。

第一阶段在干净语音上即时合成完全重叠混合：房间响应以概率 0.8 独立施加于混合与注册语音，响应由 DNS4 与 Pyroomacoustics 模拟响应按 0.8 与 0.2 的权重抽样，模拟房间宽与深在 10 米至 20 米之间、层高在 3 米至 7 米之间，以覆盖更长回声。噪声以概率 0.8 独立加入混合与注册语音，信噪比在 -5 dB 至 15 dB 之间抽样，噪声池覆盖 CHiME-3、DEMAND、DNS4、FMA、FSD50K、MUSAN、WHAM! 与模拟风噪。第二阶段沿用同一语音与声学增强，但改用改进的 FastMSS 模拟器生成带停顿与静默的模拟对话，让模型适应自然轮替。

噪声与房间响应的施加方式还决定了注册语音的覆盖范围。原文说明，噪声以概率 0.8 独立加入混合与注册语音，房间响应同样以概率 0.8 独立施加，因此干净与含噪、干净与混响等组合都会在训练中出现。信噪比在 -5 dB 至 15 dB 之间随机抽样，意味着同一目标内容会以从较干净到较嘈杂的多种声学版本出现。模型不能只记住某一种通道下的目标频谱，而必须把注册语音中的身份特征迁移到不同声学条件下的混合语音中。

#### 后两阶段向真实远场过渡

第三阶段把真实录音的单说话人片段拼成远场混合，第四阶段直接使用真实多说话人远场混合并以处理后的近讲信号作伪目标。第三阶段特意让同一会话、同一设备与同一通道的说话人组成混合，注册语音则随机抽取且不限制通道与设备，目的是防止模型靠设备或通道捷径识别目标。第四阶段混入 20% 的合成数据与约 30% 的第三阶段远场混合，增加训练变化。两阶段的伪目标构造细节在下一节展开，此处只需确认难度来源已从人工合成转向真实录音的声学与对话结构。

### 近讲投影与串话清理如何把真实录音变成可训练伪目标

#### 单说话人片段选取与近讲信号准备

第三阶段的单说话人片段按数据集标注选取。对没有近讲录音的 AISHELL-4，作者用真实说话人分离标注（即标明谁在何时说话的时间段与身份对应）做引导，在多通道音频上运行 GSS 前端处理，再用 ClearerVoice 增强。对其余数据集，则从目标说话人的近讲麦克风切出相同时间段的音频，多个近讲通道取平均后，再用 ClearerVoice 去噪与去混响。这样得到的近讲信号相对干净，可作为投影到远场的源信号，但它仍是真实录音而非实验室干净语音，因此后续还要同步与投影。

#### 同步、投影与伪目标质量控制

近讲与远场是两路独立录音，时间上必须先对齐。作者用最大峰值互相关同步，最大滞后设为 1 秒，即只在 1 秒范围内搜索最佳偏移。随后用因果维纳滤波把近讲信号投影到远场通道：滤波窗长 10 ms（160 个抽头），按 16 kHz 计算正好 10 ms × 16,000 = 160 个采样点。为满足因果性，近讲信号提前移动滤波窗宽的 1/4，也就是 40 个采样点、2.5 ms，使远场信号在时间上领先于近讲信号，滤波器才能只用过去样本估计。投影后再次增强，清理远场噪声带入投影信号的成分。

投影之后再次增强并非重复处理，而是针对投影引入的新噪声。近讲信号本身相对干净，但投影到远场通道时，远场录音中的噪声会通过滤波估计带入伪目标，形成与远场混合同源的噪声成分。若直接把这种信号当作目标，模型会学到保留部分背景噪声。末端再次用 ClearerVoice 增强，目的是把投影噪声压低，使伪目标更接近单一目标说话人的远场版本。这一循环也说明伪目标质量取决于近讲质量、同步精度与滤波估计三者的共同结果。

伪目标是否可信还要用识别错误率把关。作者用 Parakeet-V2 自动语音识别模型过滤近讲信号：AMI 与 CHiME-6 上词错误率（WER）> 30% 的语句被剔除，等于 30% 时保留；AISHELL 数据集因相对简单干净，不做 WER 过滤。阈值按数据集分别设定，说明作者并不认为同一门槛适用于所有录音条件。被剔除的不是难样本本身，而是近讲转写已不可靠的样本；保留下来的样本仍可能有增强与投影误差，这一点在讨论损失时还会回到相位问题。

#### 真实混合训练与防捷径处理

第四阶段处理真实多说话人混合，难度比第三阶段高一层。作者先选最长 30 秒、至少包含 2 名活跃说话人的多说话人片段，再为每名说话人找至少 10 秒且大部分为语音的注册片段。近讲麦克风会录到非目标说话人串话，因此先用第三阶段训练出的最佳目标提取模型清理 CHiME-6 与 AMI 近讲通道的串话，再用 Parakeet-V2 按数据集过滤：CHiME-6 的 WER > 50% 或 AMI 的 WER > 30% 时剔除，等于门槛时保留。最后重复同步、近讲到远场投影与增强，得到可与真实远场混合配对的伪目标。

第三阶段还有两处防捷径与补噪声处理。同一会话、同一设备、同一通道的约束使混合内说话人共享通道特征，模型不能靠通道差异区分目标与干扰；注册语音随机抽取且不设通道约束，则迫使模型学习身份本身而非通道匹配。AMI 背景噪声较少，作者对混合与注册语音以概率 0.2 叠加人工噪声，补足真实远场应有的噪声量。这两处处理看似次要，却直接决定模型学到的是说话人身份还是录音设备指纹。

### 时域与多尺度频谱重构损失如何配合指标感知项切换

第一与第二阶段用时域 L1 损失训练：批次大小为 \(B\)，目标波形为 \(x_i\)，预测波形为 \(\hat{x}_i\)，先对每条波形逐点绝对误差求和，再对批次取平均并取对数。取对数压缩大误差的尺度，L1 则避免平方误差对离群样本过度敏感。作者明确指出，相比尺度不变信噪比或信噪比损失，这一形式在目标为零（全静默）时不会产生数值错误，这对第二阶段带停顿与静默的模拟对话尤其重要。梯度方向很直接：预测波形越接近目标波形，损失越小，更新就越少。

第三与第四阶段改用多尺度短时傅里叶变换的幅度损失，因为伪目标是增强后的投影信号，不是真实干净信号，远场混合与投影近讲之间相位可能不对齐，强行逐点对齐波形会惩罚相位差而非内容差。该损失在 5 组窗长 \(w_k\) 与跳步长 \(h_k\) 下比较幅度谱的 L1 距离，幅度忽略相位，因而更容忍小的时间与相位偏差。按原文给出的对应关系算一步：100 个采样点对应 6.25 ms、1600 个采样点对应 100 ms，可反推采样率为 16 kHz；短窗看瞬态，长窗看稳态频谱，多尺度正是为了同时覆盖这两类结构。

第三与第四阶段还加入两项指标感知损失。第一项把 DNSMOS 的 OVRL 分数重新实现为可微形式，用 \(5.0 - \mathrm{DNSMOS}_{\mathrm{OVRL}}(\hat{x}_i)\) 的平方推动预测分数接近 5.0；第二项用 ResNet34 提取注册语音与预测语音的说话人嵌入，优化负余弦相似度，使预测嵌入靠近注册嵌入。最终损失为 \(L = 10 L_{\mathrm{stft}} + L_{\mathrm{time}} + 0.01 L_{\mathrm{MOS}} + L_{\mathrm{spk}}\)，其中 \(L_{\mathrm{time}}\) 只在模拟数据上计算。权重 10、1、0.01 与 1 是系数而非百分比，0.01 说明听感分数项只作弱推动，避免压过重构目标。

两项指标感知损失的梯度去向与重构损失不同。重构损失直接比较预测波形或幅度谱与目标之间的逐点差异，梯度主要修正波形细节。多尺度频谱损失与说话人损失则通过外部网络的输出反传：前者经 DNSMOS 网络的分数误差调整整体听感，后者经 ResNet34 嵌入的余弦距离调整身份方向。外部网络本身在原文中未被描述为可训练参数，作用是提供可微的评价函数。权重 0.01 与 1 的差别，正是让听感项弱于身份项，避免分数优化压过内容重构。

优化安排随阶段切换：第一与第二阶段用 AdamW，学习率 0.0005、权重衰减 0.001，并按验证信噪比用 ReduceLROnPlateau 调整学习率，训练录音随机裁剪为 8 秒且保证目标语音存在；第三与第四阶段先线性预热 2,000 步至峰值学习率 0.0001，再用余弦调度。原文只说每阶段从上一阶段初始化继续训练，未披露哪些模块冻结、哪些更新，因此不能假设编码器或声学分支被冻结。推理侧的实时率、延迟与流式因果性同样未披露，数据准备中的因果维纳滤波只是构造伪目标的方法，不能当作提取模型的推理因果性证据。

### 开发集上逐阶段降低错误率，但精度与召回此消彼长且两项指标可被推高

评测在 Real-T 开发集上进行，指标方向先分清：词错误率 TER 越低越好，精度（P）、召回率（R）与 F1 越高越好，F1 与精度、召回率共同用语音活动检测判断目标存在，SPK 是预测与注册语音的说话人余弦相似度，DNSMOS 的 OVRL 与 P.808 是神经网络估计的听感分数。表中先给出挑战基线作为参照，后续阶段行在同一口径下比较。原文缺少听众数、置信区间或方差报告，小数点后一两位差异仅作方向参考，显著性结论需要统计检验支撑。

| Model | TER | P | R | F1 | SPK | DNSMOS OVRL | DNSMOS P.808 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline [40] | 0.70 | 0.78 | 0.95 | 0.84 | 0.52 | 1.50 | 2.72 |

基线行给出参照系：TER 为 0.70，精度 0.78、召回率 0.95、F1 为 0.84，SPK 为 0.52，DNSMOS OVRL 为 1.50、P.808 为 2.72。召回率高而精度偏低，说明基线倾向于多留语音；OVRL 明显低于后续阶段，说明其输出听感分数弱。后续比较紧盯三组变化：TER 是否持续下降，精度与召回率的此消彼长，以及 SPK 与 OVRL 的提升来自重构本身还是来自直接优化这两项指标。基线行提供统一分母与方向起点，阶段有效性由后续累加行比较得出。

#### 累加阶段的开发集结果

下一表按累加阶段报告同一开发集结果：第二阶段行表示在第一阶段基础上继续训练，第三、第四阶段同理，属于同一模型的累加训练序列。最后两行属于特殊对照行：对抗攻击行是在第四阶段输出上做测试时扰动，星号行是全程只用重构损失训练的四阶段模型。比较时把累加行与特殊行分开，累加行回答课程顺序的有效性，特殊行回答指标感知损失与对抗扰动分别改变了什么。所有数值保留原文小数精度，数值比较限定在同一集合内，开发集与最终评测集分开报告。

| Model | TER | P | R | F1 | SPK | DNSMOS OVRL | DNSMOS P.808 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1st stage | 0.53 | 0.82 | 0.93 | 0.86 | 0.48 | 2.42 | 3.21 |
| + 2nd stage | 0.44 | 0.88 | 0.88 | 0.86 | 0.47 | 2.37 | 3.15 |
| + 3rd stage | 0.39 | 0.91 | 0.86 | 0.88 | 0.54 | 2.81 | 3.15 |
| + 4th stage | 0.37 | 0.93 | 0.85 | 0.88 | 0.55 | 2.84 | 3.33 |
| + attack | 0.37 | 0.93 | 0.85 | 0.88 | 0.99 | 4.07 | 3.33 |
| 4 stages⋆ | 0.37 | 0.93 | 0.84 | 0.87 | 0.47 | 2.89 | 3.32 |

累加趋势很清楚：TER 从基线的 0.70 降至第一阶段的 0.53、第二阶段的 0.44、第三阶段的 0.39，再到第四阶段的 0.37；精度从 0.78 升至 0.93，召回率从 0.95 降至 0.85，F1 从 0.84 升至 0.88。精度升、召回率降说明模型逐阶段更准确地判断目标存在，却也漏掉更多目标语音。作者提醒召回率下降需要谨慎解读，因为带噪声的标签有时把静默标成语音，召回率的分母本身带有标注噪声。SPK 在前两阶段略降至 0.47，第三阶段回升至 0.54，第四阶段为 0.55，说明身份保持主要靠后两阶段的指标感知项拉动。

前两阶段的 SPK 变化值得单独看。第一阶段 SPK 为 0.48，第二阶段为 0.47，均低于基线的 0.52，尽管同期 TER 已从 0.70 降至 0.44。内容错误率下降与输出身份接近注册语音的程度同步变化有限，TER 改善集中在重叠与对话结构修复上。第三阶段加入指标感知项后，SPK 回升至 0.54，第四阶段为 0.55。这一先降后升的轨迹提示，课程前段主要修复重叠与对话结构，后段通过身份损失把输出拉回注册说话人。

#### 特殊行与指标稳健性

特殊行揭示指标的脆弱性。对抗攻击行与第四阶段的 TER、F1 和 DNSMOS P.808 完全相同，均为 0.37、0.88 与 3.33，但 SPK 从 0.55 升至 0.99、增加 0.44，OVRL 从 2.84 升至 4.07，而作者称原音频与扰动后音频差异极小，试听难以分辨。相反，只用重构损失的星号行 TER 同为 0.37，OVRL 为 2.89、P.808 为 3.32，与指标感知模型几乎相同，F1 为 0.87 略低，SPK 为 0.47 则明显回落。两行对照说明：直接优化 SPK 与 OVRL 能把这两项推高，P.808 与 TER 保持原值，试听中的身份变化难以察觉。

#### 结构规模与数据贡献的区分

公平性上要区分结构与数据的贡献。作者称把循环块由 6 个增至 10 个、把 EcapaTDNN-512 换为 EcapaTDNN-1024 的初步实验只带来数个百分点绝对 TER 改善，而第一阶段的重增强已把 TER 从 0.70 降至 0.53，说明收益主要来自数据与课程，规模扩大贡献有限。最终评测集上该系统在 Track 2 获得第 1 名，TER 为 46.2%，比第 2 名低 4.7 个百分点；该结果与开发集的 0.37 集合与写法各异，分别报告。原文缺少方差与人工听测规模报告，3.32 与 3.33 这类微小差异仅作方向参考，解读时保持谨慎。

### 伪目标相位、标签不完美与指标可操纵性限制结论外推

第一条边界是伪目标的来源。第四阶段目标来自近讲投影、增强与前一阶段模型清理串话的组合，不是真实干净信号，投影噪声、增强失真与相位不对齐都会进入监督信号。第三阶段模型先清理近讲串话再训练第四阶段，意味着第四阶段会继承前一阶段的系统性错误，原文未量化这种误差传播。阶段混合比例、WER 门槛与同步滞后都是按数据集手工设定的，换到新设备或新语言时需要重新校准，不能把 30%、50% 与 1 秒等数值当作普适常数。

第二条边界是指标与标签。DNSMOS OVRL 与 P.808 都是神经网络代理分数，原文没有报告人工平均意见分（MOS）、听众数或置信区间，作者对攻击前后音频的不可闻差异判断也来自少量示例试听而非正式听测。对抗实验已经证明，直接优化的 SPK 与 OVRL 可以被大幅推高而不改变 TER、F1 与 P.808，因此把被优化指标当作模型选择依据会高估真实收益。召回率解读还受不完美标签影响，静默被标成语音时，漏检与误检的归因都会偏移。

第三条边界是部署条件未验证。原文未披露实时率、端到端延迟、显存占用、参数总量与流式处理方式，训练裁剪为 8 秒而评测混合最长 1 分钟，长度泛化也未在所给材料中讨论。第三阶段用同会话同通道约束防止捷径学习，是训练数据设计而非部署保证；真实设备、房间与语言切换时的表现仍需在目标场景复测。代码方面，论文称数据准备与训练代码基在 GitHub 提供链接，但权重、评测脚本与可直接运行的系统是否随附，原文未作说明，复现时应分开核对代码、权重与运行入口三件事。

复现成本还体现在外部工具链上。数据清洗依赖 DNSMOS、ClearerVoice 与 ResNet34，词级对齐依赖 Montreal Forced Aligner，串话清理与过滤依赖 Parakeet-V2，AISHELL-4 还需要 GSS 前端处理。任一工具的版本或阈值变化，都可能改变保留样本集合与伪目标质量，进而改变后续阶段的起点。原文未披露各工具的运行耗时与硬件需求，因此仅按论文文字复现时，数据流水线的时间与算力代价仍需在实际环境中重新测量。

综合来看，这项工作的可迁移经验不是某个损失权重，而是先修数据再谈结构：用可解释的门槛清洗语音池，用课程顺序逐步引入对话结构与真实声学，再用同步与投影把近讲信号变成可训练目标，并始终保留未参与优化的指标作对照。复现时应优先逐项核对阈值比较符与相等时的保留或剔除动作、阶段初始化顺序、伪目标构造步骤与损失切换点，再做阶段消融；评测时同时报告 TER、精度、召回率、F1 与未优化的听感代理分数，并安排正式试听。代价是数据流水线长、依赖多个外部模型与工具，且每一步都可能把上游误差带入下游训练。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：由窗长对应关系可推得采样率为 16 kHz，训练录音裁剪为 8 秒，多尺度 STFT 窗长 100、200、400、800、1600 个采样点对应 6.25 ms、12.5 ms、25 ms、50 ms、100 ms，维纳滤波窗为 10 ms（160 个抽头），原文未披露模型帧长、帧移、码率与前瞻延迟。
- **训练与评测数据**：第一与第二阶段用 LibriSpeech、VoxCeleb2、Emilia-YODAS 英文与中文、VCTK 与 EARS 清洗后的单说话人语音，第三与第四阶段用 CHiME-6、AMI、AISHELL-4 与 AISHELL-5 的真实录音片段，评测用 Real-T 开发集，噪声池含 CHiME-3、DEMAND、DNS4、FMA、FSD50K、MUSAN、WHAM! 与模拟风噪，房间响应来自 DNS4 与 Pyroomacoustics。
- **算力与训练耗时**：原文未披露 GPU 型号、数量与总训练时长，仅披露第一阶段训练 200,000 步，第三与第四阶段线性预热 2,000 步后用余弦调度，峰值学习率为 0.0001。
- **核心超参数与配置**：BSRNN 循环块由 6 个增至 10 个，EcapaTDNN-512 换为 EcapaTDNN-1024，第一与第二阶段用 AdamW 学习率 0.0005、权重衰减 0.001，DNSMOS OVRL &gt; 3.0 才保留且等于 3.0 不保留，说话人相似度 &lt; 0.85 过滤且等于 0.85 保留，第三阶段 WER &gt; 30% 过滤，第四阶段 CHiME-6 的 WER &gt; 50% 与 AMI 的 WER &gt; 30% 过滤，最终损失系数为 10、1、0.01 与 1。
- **推理速度与部署开销**：原文未披露实时率、端到端延迟、显存占用与参数总量，仅披露循环块由 6 个增至 10 个、EcapaTDNN-512 换为 EcapaTDNN-1024，且称初步实验仅带来数个百分点绝对 TER 改善。
- **开源产物与协议状态**：论文正文称数据准备与训练代码基可在 GitHub 获得并给出 merlresearch/real-tse-training 链接，原文未说明预训练权重、评测脚本与一键运行系统是否随附，本轮亦未确认该第三方链接的作者归属。
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.20747v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：Real-T 开发集 TER 由基线 0.70 降至 0.37 且评估集报告 46.2% 居首，但 Recall 由 0.95 降至 0.85。

- 核心优势：四阶段课程与近讲同步投影伪目标流程、筛选阈值和损失权重披露较完整。

- 核心优势：对抗攻击使 SPK 升至 0.99、DNSMOS OVRL 升至 4.07 而 TER 与 F1 不变，揭示代理指标可被抬高。

- 主要短板：无正式人工听测人数、MOS 与置信区间，仅有 DNSMOS 等神经代理指标和作者试听描述。

- 主要短板：阶段为累进初始化且基线到阶段 1 同时改变架构与数据增强，无法隔离单一因素增益。

- 主要短板：未说明参数量、推理时延、硬件及阶段 2 至 4 训练步数与批量大小，部署与复现信息不完整。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
