---
title: "Right Tool for the Right Task: Detecting Emotive Deepfakes using Emotive Features"
date: 2026-12-24
draft: false
tags: [语音伪造检测, 模型融合, 跨语言, 注意力机制]
categories: [论文速递]
description: "冻结的语音伪造编码器与情绪编码器经轻量融合和单阶段训练，能在两套情绪伪造数据上以很少可训练参数取得有条件的 EER 改善，但绝对优势受数据集、融合方式和推理前端成本限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36670"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "情绪深度伪造检测的双编码器融合及其代价"
paper_digest_original_title: "Right Tool for the Right Task: Detecting Emotive Deepfakes using Emotive Features"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36670v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36670v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36670v1.pdf"
paper_digest_version_manifest_sha256: "31a315ee614b0e2beeaffd5075de03c4b2d98fa93d4879518cbda1fc46b573b7"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "冻结的语音伪造编码器与情绪编码器经轻量融合和单阶段训练，能在两套情绪伪造数据上以很少可训练参数取得有条件的 EER 改善，但绝对优势受数据集、融合方式和推理前端成本限制。"
paper_digest_reader_sections: [{"heading":"情绪变化让伪造证据失去稳定方向","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双冻结编码器在轻量融合后交给可训练分类头","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒波形如何经过两条编码器到达单标量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界内的单阶段优化和可核对的能耗口径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"标准数据、情绪数据与跨语言结果共同显示的收益边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"移除编码器、替换前端与缩小分类头各自暴露的问题","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用范围、复现门槛与工程选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wroclaw University of Science and Technology, Wroclaw, Poland"],"name":"Magdalena Gołębiowska"},{"affiliations":["Wroclaw University of Science and Technology, Wroclaw, Poland, Resemble AI, Mountain View, California, USA"],"name":"Piotr Kawa"},{"affiliations":["POLITEHNICA Bucharest, Bucharest, Romania"],"name":"Horia Cucu"},{"affiliations":["Fraunhofer AISEC, Munich, Germany, Resemble AI, Mountain View, California, USA"],"name":"Nicolas Müller"},{"affiliations":["Wroclaw University of Science and Technology, Wroclaw, Poland"],"name":"Piotr Syga"}]
paper_digest_abstract_sha256: "c8d04ca1c2f994750ff5c2bab5ccfad519518cc4dd5f41b408a13566aec1ef06"
paper_digest_sidecars: {"citation.bib":{"sha256":"48ea424a61e481e91e7702912a0dd2cd2b0ba4e7ef082fe1b6178b68eb9aa72f","url":"/audio-research-portal/client/papers/2026-12-24/2612-36670/citation.bib"},"citation.json":{"sha256":"5bea781e7ea1ca131a7c73a52e35278ffb66ec54add615e9fda9da5ee10c5fd0","url":"/audio-research-portal/client/papers/2026-12-24/2612-36670/citation.json"},"citation.ris":{"sha256":"5cf4030715d3b51958909454c0d12bf0f48fb199c58832a038e7b5dedc57ac2a","url":"/audio-research-portal/client/papers/2026-12-24/2612-36670/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"09bbf082e7eedb6228e36d3f19fae751620900d9bc016830681ab14b37caeb9b","url":"/audio-research-portal/client/papers/2026-12-24/2612-36670/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "374817349dc128dcd5746a8228bc118e3b69cdf32d7dea2824906d669e0ab3f2"
paper_digest_api_reader_plan_sha256: "b5231641f22255581034445411ef07279ac6b17c3566ef04c0d42e112ce77fc8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ae52fc0d7142601dd1d94518cab7d1dc82fdc4c4c63008a5a66c6daf4e1abdd8"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b34933fcb1509b8b273c5e8bb7f6957d20a915d5ee8db08e5988c4ed1ac1e50f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d0611b82901c4f2eb151679ac9d35b9b38c9549e3cec741bd67e9b175622e3bf"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5fee1e6ce07c0d0aa9257262de32f6837a05bfdfa54d84d62adb755b7d5f5c15"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 情绪深度伪造检测的双编码器融合及其代价

> 英文题目：*[Right Tool for the Right Task: Detecting Emotive Deepfakes using Emotive Features](https://arxiv.org/abs/2612.36670v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 6.8/10 | 清晰度 5.3/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.1/10
>
> DOI：`10.1145/3817122.3872898`


## 👥 作者与机构

- Magdalena Gołębiowska：Wroclaw University of Science and Technology, Wroclaw, Poland
- Piotr Kawa：Wroclaw University of Science and Technology, Wroclaw, Poland, Resemble AI, Mountain View, California, USA
- Horia Cucu：POLITEHNICA Bucharest, Bucharest, Romania
- Nicolas Müller：Fraunhofer AISEC, Munich, Germany, Resemble AI, Mountain View, California, USA
- Piotr Syga：Wroclaw University of Science and Technology, Wroclaw, Poland

## 📌 核心摘要

**问题与瓶颈：** 语音智能用户界面会依据情绪和副语言线索调整响应，攻击者也可能用情绪化合成或转换语音误导下游组件，因此需要从输入语音波形判断真伪的语音深度伪造检测（speech deepfake detection，DFD）。现有检测器多面向情绪中性语音开发，而情绪会改变音高、韵律、发音与频谱；按等错误率（Equal Error Rate，EER，越低越好）计，`wav2vec2.0-BERT-AASIST` 在标准 In-The-Wild（ITW）数据上的 EER 为 46.46%，到 EmoSpoof-TTS 升至 89.60%，将分数极性翻转后才降至 10.41%。作者据此强调，高 EER 部分来自分数与标签反相关，而部署时不能根据测试集事先选择极性；检测器仍需直接给出可用的真伪判定分数。

**核心思路与方法架构：** EmoDFuse 的核心设计是冻结语音防伪编码器 `wav2vec2.0-BERT-AASIST` 与情绪编码器 `emotion2vec`，让情绪信息作为连续条件修正真伪判别；输入语音转为单通道、16 kHz 并裁至 4 秒后，分别得到 \(z_{\mathrm{dfd}}\)、\(z_{\mathrm{emo}}\)，仅训练融合模块与分类头学习 \(\hat{y}=g(z_{\mathrm{dfd}},z_{\mathrm{emo}})\)。融合可选拼接、求和、协同注意力、门控等，随后经 128 维隐藏层和标量输出层，再由 sigmoid 得到真伪分数；最简拼接含 169,377 个可训练参数，复杂融合约 182k，低于 THAMA 的 5.5M 与 GEM 的 70.4M，而连同冻结前端的推理规模为 582M。作者指出，数据规模有限时，过度复杂的交互模块容易拟合划分特有的偶然相关性，简单融合反而更稳定，因此训练只更新轻量模块；流程也不需要情绪标签、外部语音情绪识别门控或分情绪检测器，情绪表示无需离散类别。

**关键结果与核心代价：** 在 EmoSpoof-TTS 上，拼接融合的 EER 为 8.27±2.07%，低于无情绪融合的 9.16±2.02%，但仍高于 GEM 报告的 5.33%，即在该项上落后。在 EmoFake 上，协同注意力在 En→En、Zh→Zh、Zh→En 分别达到 1.59±0.030%、0.53±0.024% 和 2.52±0.018%；其中 Zh→Zh、Zh→En 分别优于 THAMA 的 1.03% 和 4.21%，En→En 则不及 THAMA 的 0.89%。En→Zh 以拼接的 0.61±0.021% 最佳，也优于 THAMA 的 3.01%，协同注意力为 1.20±0.013%；结果均按 10 次随机运行的均值与标准差报告，跨语言迁移呈不对称，En→Zh 明显好于 Zh→En。这说明融合方式的选择受数据规模与语言方向影响，不能以单一配置覆盖所有场景。代价上，部分设置仍落后于 GEM 或 THAMA，且推理仍须运行约 582M 的冻结前端；单张 H100 上两数据集的实时率（Real-Time Factor，RTF，越低越快）分别为 0.004 和 0.008。

**适用边界与深读导览：** 证据来自 EmoFake 和 EmoSpoof-TTS 两个数据集；EmoFake 按未见说话人对和转换方法拆分，EmoSpoof-TTS 沿用生成器与说话人配置，但原始工作没有固定划分，作者以不同随机种子改变说话人划分。向 EmoSpoof-TTS 测试集加入 CREMA-D 的六类真实情绪语音后，EER 为 24.08%（±2.07%），说明域移下性能明显下降，但未加入对应未见情绪合成语音，不能据此验证新情绪的伪造检测；对零样本 TTS 攻击的鲁棒性仍有限，且不同语言、情绪类别的可检测性并不一致。因此，现有结果更应看作特定语料和划分下的证据，而非通用部署保证；深读时值得核查相对降幅与无融合基线报告的口径差异，以及跨论文比较是否采用同一说话人划分和同一融合配置。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/mgraves236/deepfake-emotion> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 情绪变化让伪造证据失去稳定方向

语音合成已能同时模仿音色、韵律和情绪色彩，情绪化合成语音因此会直接干扰依赖副语言线索的语音交互系统。情绪识别、意图判断和对话策略可能把人为制造的愤怒、悲伤或安抚当成真实用户状态，并据此改变回应方式；检测器位于这些模块之前，从原始波形判断输入是真实语音还是伪造语音，为下游提供输入完整性保护。

检测困难来自两条分布同时变化。情绪本身会改变基频、时长、停顿、发音清晰度和频谱动态，真实说话人之间的自然波动足以让固定阈值失效；现代语音合成又能主动生成情绪韵律，使“是否像真实说话人” 与“是否带合成痕迹” 这两类证据相互纠缠。仅在中性语音上拟合的判别边界容易把真实情绪误认作伪造，也容易漏掉情绪自然而生成痕迹较弱的伪造样本。

常见检测路线用自监督语音表示或专门的抗欺骗前端提取嵌入，再交给分类器。情绪化场景里，THAMA 将语音基础模型与音乐基础模型的表示对齐后交互，情绪条件主要经输入分布进入；GEM 先训练通用 RawNet2，再按每种情绪微调专用检测器，推理时由语音情绪识别网络为各检测器输出加权。GEM 因此需要额外的情绪识别门控和多个模型，数据、训练与维护成本都更高。

本文把情绪作为持续的上下文表示，并以连续嵌入进入判别函数。冻结的语音伪造编码器给出 \(z_{\mathrm{dfd}}\)，冻结的情绪编码器给出 \(z_{\mathrm{emo}}\)，模型学习函数 \(g(z_{\mathrm{dfd}},z_{\mathrm{emo}})\)，把同一段语音的两路表示共同映射到真伪判别分数。训练过程省去情绪标签与分情绪子分类器；这里的融合把同一样本的两路表示组合成一个判断输入，区别于跨样本检索相似样本。检验重点是这种条件化在情绪化伪造数据上能否稳定降低等错误率（EER）。

### 双冻结编码器在轻量融合后交给可训练分类头

#### 冻结前端与融合位置

EmoDFuse 保留已在 ASVspoof 2019（ASV19）上训练过的 wav2vec2.0-BERT-AASIST 作为伪造前端，并加入为语音情绪表示预训练的 emotion2vec。两个前端保持冻结，训练发生在融合模块与分类头；省去融合模块的实验只更新分类头。输入是预处理后的单段语音 \(x\)，分类头对同一段语音给出经过 S 形函数的单一分数，用于区分真实与伪造两类。

下图把两条冻结分支、融合模块和右侧分类头放在同一条处理路径上。阅读时沿原始语音分成上下两路，再沿各自的 \(S\) 维与 \(E\) 维输出汇入融合模块，最后进入右侧虚线框中的分类头。

![原论文 Figure 1：Overview of the proposed EmoDFuse framework.](/audio-research-portal/images/papers/2612.36670/figure-1-07aec3be3b5d7880.png)

*论文图 1：双冻结编码器与融合分类头示意：语音伪造表示和情绪表示汇合后输出单一判别分数（原论文 Figure 1）。*

两条分支从同一段原始语音出发，编码器旁的雪花标记表示参数冻结。上支路提取维度为 \(S\) 的语音伪造表示，下支路提取维度为 \(E\) 的情绪表示；融合模块把二者变为融合嵌入，再送入分类头。右侧虚线框依次包含第一层全连接与修正线性单元（ReLU）、128 维中间表示、第二层全连接、单值输出和 S 形函数，输出端对应伪造与真实两类。正文说明融合层在适用时也参与训练，虚线框只圈分类头，二者的训练范围有所区别。图中融合嵌入到分类头的箭头标作 \(S\)，而拼接定义给出 \(S+E\)；原文并列保留这两处记法，读到分类头首层输入宽度时需同时核对。

#### 训练参数与推理总参数

原文用冻结前端实现轻量适配，同时给出两套参数口径。简单拼接包含 169,377 个可训练参数，条件残差等较复杂融合约 182,000 个。推理时需加载两个冻结前端，原文报告总参数约 582,000,000 个，远大于可训练部分。训练阶段节省的是反向传播与优化器状态，推理仍要完成两个前端的前向计算。\(S\) 与 \(E\) 的具体数值在原文中以符号呈现，可确定它们是编码器输出向量，具体宽度按实际模型核对。

### 一秒波形如何经过两条编码器到达单标量

#### 教学切片、两路向量与维度口径

取 1 s 的单声道 16 kHz 原始波形作教学切片，它包含 16,000 个采样点，按通道与采样点可记为 \(1\times16{,}000\)。原文实际预处理把音频转为单声道、重采样到 16 kHz，并截到 4 s；对不足 4 s 片段的具体处理未列出，因此这 1 s 切片用于说明数据流向，训练输入长度按原文的 4 s 上限理解。

同一段波形分别送入两个冻结前端。语音伪造前端输出句级向量 \(z_{\mathrm{dfd}}\in\mathbb{R}^{S}\)，情绪前端输出 \(z_{\mathrm{emo}}\in\mathbb{R}^{E}\)；这两个量是嵌入向量，供后续融合使用，分类概率要到分类头末端才产生。原文披露到句级输出，编码器的帧移、下采样倍率、帧级张量形状与时间池化方式均未展开；\(S\) 与 \(E\) 也以符号表示，两分支的分辨率与具体宽度按各自实现处理。

#### 融合操作及其下游输入

融合模块接收 \(z_{\mathrm{dfd}}\) 与 \(z_{\mathrm{emo}}\) 并产生 \(u\)，供分类头继续处理；省去情绪信息时，\(u\) 直接取 \(z_{\mathrm{dfd}}\)。拼接写成 \(u=[z_{\mathrm{dfd}},z_{\mathrm{emo}}]\)，理论维数为 \(S+E\)，两个向量的全部坐标都保留。求和与带可训练系数 \(\alpha\) 的加权求和先合成向量，原文在 \(S\) 与 \(E\) 不等时所需的投影方式上只作概括。共同注意力以语音侧特征作查询、以情绪嵌入作键和值，让语音位置按注意力读取情绪上下文。

FiLM 根据情绪特征调制语音侧表示；门控在拼接后学习逐特征门值；条件残差把拼接向量经非线性变换后按学习到的门加回主表示；第四层拼接则从语音前端较浅层抽取表示再拼接。检查点集成取第三十、四十、50 轮的模型，并把更高权重给较晚轮次。各融合方式的输出宽度分别列在原文实现中，阅读时按各自宽度处理。

融合向量 \(u\) 进入两层全连接分类头，分类头中间宽度为 128，末层输出 1 个标量。原文把末层输出称为对数几率，再经 S 形函数压到 0 与 1 之间，形成伪造或真实的分数。原文未给出固定判定阈值，也未说明分数恰好等于阈值时归入哪一类；EER 因而是跨阈值扫描后的摘要，部署点的阈值相等动作需另行定义。分类头首层输入宽度还有一处记法差异：拼接定义为 \(S+E\)，分类头消融段称首层取伪造编码器输出维度，图中融合后箭头标 \(S\)，原文并列保留这些写法。

#### 前向评分、反向传播与整段推理

训练时，前向路径依次提取两条冻结表示、融合并由分类头给分，二元交叉熵损失从输出端反向传播，梯度更新融合层与分类头参数，冻结编码器保持原值。这里的“反向” 指损失梯度计算；生成式模型的反向采样是另一类过程，本方法走的是波形到分数的判别路径。推理沿用同一前向路径，从波形得到分数。

在单块 NVIDIA Hopper（H100）GPU 上，使用 wav2vec2.0-BERT-AASIST 与 emotion2vec 两套前端时，原文报告的实时因子（RTF）在 EmoSpoof-TTS 与 EmoFake 上分别为 0.004 与 0.008，约合处理速度达到实时的 250 倍与 125 倍。原文按整段音频报告该结果，分块、流式缓存、前瞻窗口与首次结果时延没有对应数据，RTF 的用途限于说明整段评分的吞吐。

### 冻结边界内的单阶段优化和可核对的能耗口径

#### 单阶段训练配置与增广

EmoSpoof-TTS 与 EmoFake 分别训练和评测，两个数据集各自形成独立实验。语音伪造前端与情绪前端保持冻结，更新范围是融合模块（若存在）和分类头。损失函数为二元交叉熵，优化器为 Adam，权重衰减为 \(1\times10^{-3}\)，初始学习率为 \(1\times10^{-5}\)，按余弦退火调整学习率，批大小 64，训练 50 轮，丢弃概率 30%。

训练时以 20% 概率即时施加 RawBoost 增广，包含线性与非线性卷积噪声、依赖冲击信号的加性噪声以及平稳且与信号无关的加性噪声。冻结前端后，增广改变的是编码器输出给分类头的嵌入分布。训练与推理都通过 emotion2vec 的连续表示读取情绪线索，情绪类别标签在两步中均省去。融合层宽度、初始化、梯度裁剪、早停与验证集选模规则在原文中未列出。

#### 冻结前端带来的训练开销与能耗分母

每组实验在单块 NVIDIA Hopper（H100）GPU 上运行，并以 10 个不同随机种子重复后报告均值与标准差。冻结前端的收益在 EmoSpoof-TTS 上表现为总训练时间相差约 10 分钟，GPU 能耗从 4.076 kWh 降到 3.287 kWh，减少约 19.4%；该百分比以较高值 4.076 kWh 为分母。

EmoFake 上，原文报告全模型训练额外耗时约 13.5 小时，并给出 9.044 kWh 与 13.012 kWh 两个 GPU 能耗值。两数相差 3.968 kWh：以 13.012 kWh 为分母约为 30.5%，以 9.044 kWh 为分母约为 43.9%。原文文字采用“多 30.5%”，分母与其字面比较方向存在口径差，引用时保留两值并注明分母。能耗由 GPU 功率随时间积分得到，计量范围限于 GPU 部件，整机功耗另计。

### 标准数据、情绪数据与跨语言结果共同显示的收益边界

评测对象有两个。EmoSpoof-TTS 由 StyleTTS2、F5-TTS 与 CosyVoice 3 个零样本语音合成系统按情绪参考生成，含 10 名英语说话人、4 种情绪，共 36,000 条合成语音与 12,000 条真实语音；其说话人划分随不同随机种子变化。EmoFake 含英语和汉语各 10 名、共 20 名说话人，覆盖 5 种情绪，由 7 个情绪语音转换系统生成，共 72,800 条合成语音与 35,000 条真实语音，并按说话人对和转换方法分离训练、开发与测试。

所有检测结果用 EER 表示，数值越低越好；表中“±” 是 10 次重复实验的标准差，表示重复运行波动，非 95% 置信区间，也非测试样本间误差条。EER 在固定分数方向后求错误接受率与错误拒绝率相等的点，原始分数方向可能随数据域反转；下表带 ↕ 的列展示翻转类别标签后的结果，用途是诊断可分性，部署时需另行固定分数方向。除特别说明外，均值比较采用描述性报告。

#### 标准检测器的零样本跨域退化与方向

先比较 3 个在 ASVspoof 2019 预训练的检测器在标准非情绪数据与情绪数据上的结果。ASV5 与野外数据集（ITW）用来控制一般跨域退化，ASV19 是同一预训练语料上的参照；这一步衡量零样本跨域，后文 EmoDFuse 则在目标集更新分类头，两组结果按各自训练口径比较。该表的运行方差留空。

| Model | ASV19 | ASV5 | ITW | EmoSpoof-TTS | EmoSpoof-TTS ↕ | EF En | EF En ↕ | EF Zh | EF Zh ↕ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| wav2vec2.0-BERT-AASIST | 1.66 | 44.26 | 46.46 | 89.60 | 10.41 | 96.03 | 48.83 | 99.20 | 56.94 |
| RawNet2+RawBoost | 10.02 | 60.43 | 54.02 | 56.57 | 42.93 | 68.00 | 32.11 | 68.66 | 31.37 |
| RawNet2 | 9.17 | 59.99 | 47.29 | 52.58 | 47.56 | 61.43 | 61.43 | 58.63 | 41.91 |

wav2vec2.0-BERT-AASIST 的 EER 从 ASV19 的 1.66% 升到 ASV5 的 44.26%、ITW 的 46.46%，再到 EmoSpoof-TTS 的 89.60%、EmoFake 英语的 96.03% 和汉语的 99.20%。一般跨域已造成明显退化，情绪数据的原始方向又使两类分数接近倒置；翻转标签后，三列分别为 10.41%、48.83% 和 56.94%，其中汉语仍高于 50%，说明部分误差兼具方向反转与排序能力不足。

RawNet2 与 RawNet2+RawBoost 的退化幅度较小。按列看，原始 RawNet2 在 ASV5 为 59.99%，高于其在 EmoSpoof-TTS 的 52.58%（数值越高越差）；加 RawBoost 的三列情绪 EER 为 56.57%、68.00%、68.66%，也高于原始 RawNet2 对应的 52.58%、61.43%、58.63%。翻转后的低值说明部分排序可逆，部署时仍需为模型与数据域固定同一分数方向；逐样本翻转超出可用信息范围。原文把翻转列定位为可分性诊断，固定决策规则还要同时满足跨域与方向一致。

#### EmoSpoof-TTS 的融合比较

转到可在目标集训练分类头的 EmoDFuse 后，基线改为同一冻结语音伪造嵌入加新训练分类头。下表只改变融合方式，所有数值均在 EmoSpoof-TTS 测试集重复 10 次；None 一行只用语音侧嵌入。

| Fusion | EER [%] |
| --- | --- |
| None | 9.16 ± 2.02 |
| Concatenation | 8.27 ± 2.07 |
| Summation | 8.57 ± 2.05 |
| Weighted summation | 9.16 ± 2.01 |
| Co-attention | 10.03 ± 2.61 |
| FiLM | 15.06 ± 3.67 |
| Gating | 8.51 ± 1.91 |
| Conditioned residual | 13.54 ± 2.36 |
| Checkpoint ensemble EMA w/ concatenation | 8.32 ± 2.07 |
| Checkpoint ensemble EMA w/ gating | 8.67 ± 2.12 |
| Concatenation with 4th layer | 19.73 ± 3.67 |

按均值与 EER 方向，拼接的 8.27% 在本表 11 种设置中最低，比无融合的 9.16% 低 0.89 个百分点，对应原文所述 9.71% 相对改善；两者标准差为 2.07% 与 2.02%，都大于均值差，因此这一结果表达均值排序，随机种子间波动一并保留。门控为 8.51% ± 1.91%，标准差在本表最小；求和为 8.57% ± 2.05%；拼接与门控的检查点集成分别为 8.32% ± 2.07% 与 8.67% ± 2.12%。

弱项和失效方式同样明确。加权求和为 9.16% ± 2.01%，原文说可训练权重塌缩为只依赖语音侧，均值与无融合相同；共同注意力 10.03% ± 2.61%，FiLM 15.06% ± 3.67%，条件残差 13.54% ± 2.36%，第四层拼接 19.73% ± 3.67% 为本表最高。作者把复杂融合的退化归因于小数据条件下容量偏高；当前表只给均值、标准差与设置名称，因果判断需参数量或受控实验支撑。按表内均值，两个检查点集成又分别略高于各自单一拼接与门控，正文所述“边际增益” 与表中方向存在差异，阅读时以表内数值为准。

#### EmoFake 上的语言对比较

EmoFake 数据规模更大，作者从上表选取表现较好的三类融合并加入共同注意力，再把训练与测试语言分成 4 种场景。下表每格均为 10 次重复的 EER，训练语言与测试语言相同的行称单语，不同的行称跨语；原文按四行分别报告，宏平均留作另行计算。

| Train →Test | Concatenation | Co-attention | Gating | Checkpoint ensemble EMA w/ Concat |
| --- | --- | --- | --- | --- |
| En →En | 3.38 ± 0.025 | 1.59 ± 0.030 | 3.16 ± 0.034 | 3.40 ± 0.017 |
| En →Zh | 0.61 ± 0.021 | 1.20 ± 0.013 | 0.62 ± 0.009 | 0.62 ± 0.020 |
| Zh →Zh | 0.82 ± 0.013 | 0.53 ± 0.024 | 0.70 ± 0.014 | 0.87 ± 0.062 |
| Zh →En | 4.01 ± 0.016 | 2.52 ± 0.018 | 3.86 ± 0.020 | 4.11 ± 0.064 |

共同注意力在 3 种场景取得该行最低均值：英语到英语为 1.59% ± 0.030%，对照拼接 3.38% ± 0.025%、门控 3.16% ± 0.034%、检查点集成 3.40% ± 0.017%；汉语到汉语为 0.53% ± 0.024%，低于门控 0.70% ± 0.014%、拼接 0.82% ± 0.013% 与集成 0.87% ± 0.062%；汉语到英语为 2.52% ± 0.018%，低于门控 3.86% ± 0.020%、拼接 4.01% ± 0.016% 与集成 4.11% ± 0.064%。这些差值按表内标准差看较明显，原文的统计报告形式为 10 次运行的均值 ± 标准差。

英语到汉语是例外：拼接 0.61% ± 0.021% 为行内最低，门控 0.62% ± 0.009% 与检查点集成 0.62% ± 0.020% 在报告精度内基本并列，共同注意力升到 1.20% ± 0.013%。这说明“EmoFake 采用共同注意力” 是按整个数据集选定融合后的结论，按语言对选择时可改用拼接。作者还指出跨语迁移不对称，英语训练到汉语测试整体好于反向；不同语言子集本身也有差异，原文的匹配对照限于这些语言对，语言距离的作用留作额外实验验证。

#### 与既有方法相比的收益、落后项和参数代价

把 EmoDFuse 与既有方法放在同一表时，保留各方法的融合选择与可用行。EmoSpoof-TTS 用拼接，EmoFake 按整个数据集用共同注意力；THAMA 与 GEM 的横线表示该文未报告该项，单元格含义就是空缺。这些既有方法未在本协议下重跑，训练数据和资源也各有设置，该表属于已发表点估计的对照。

| Dataset | THAMA [32] | GEM [26] | Ours |
| --- | --- | --- | --- |
| EmoSpoof-TTS | – | 5.33 | 8.27 ± 2.07 |
| EmoFake En →En | 0.89 | – | 1.59 ± 0.030 |
| EmoFake En →Zh | 3.01 | – | 1.20 ± 0.013 |
| EmoFake Zh →Zh | 1.03 | – | 0.53 ± 0.024 |
| EmoFake Zh →En | 4.21 | – | 2.52 ± 0.18 |

在汉语到汉语、英语到汉语和汉语到英语三行，EmoDFuse 分别为 0.53% ± 0.024%、1.20% ± 0.013% 与 2.52% ± 0.18%，均低于 THAMA 的 1.03%、3.01% 与 4.21%，对应原文报告的相对 EER 降幅 48.54%、60.13% 与 40.14%；相对降幅以 THAMA 数值为分母。论文摘要把汉语到汉语的降幅写作 47.77%，而表中 1.03% 到 0.53% 得到 48.54%，正文结果段采用 48.54%，这里按表格记录。另两行由对比方法取得更低 EER：EmoSpoof-TTS 上 EmoDFuse 为 8.27% ± 2.07%，GEM 为 5.33%；英语到英语上 EmoDFuse 为 1.59% ± 0.030%，THAMA 为 0.89%。

参数口径决定了这些结果的方法代价。论文报告拼接方案有 169,377 个可训练参数，较复杂融合约 182,000 个；THAMA 约 5,500,000 至 10,000,000 个可训练参数；GEM 未给精确值，作者因系统建立在 RawNet2 上而粗估约 70,400,000 个。EmoDFuse 的推理总参数约 582,000,000 个，两个前端的前向仍计入推理。表 4 把汉语到英语标准差写为 ±0.18%，表 3 同一均值写为 ±0.018%，原文保留这处 10 倍差异；GEM 与 THAMA 的格点只给单次点估计，跨行比较按各报告口径与均值理解。

### 移除编码器、替换前端与缩小分类头各自暴露的问题

消融沿用与主实验相同的数据划分、预处理、冻结边界和 10 次重复，报告 EER 均值 ± 标准差。下表省去完整方法列，比较时从上一节按数据集取对应完整融合结果：EmoSpoof-TTS 用拼接，EmoFake 用共同注意力。

| Dataset | Only DFD emb | Only emo emb | WavLM + emotion2vec | Smaller classifier |
| --- | --- | --- | --- | --- |
| EmoSpoof-TTS | 9.16 ± 2.02 | 23.49 ± 2.60 | 16.59 ± 2.21 | 9.30 ± 1.97 |
| EmoFake En →En | 3.91 ± 0.012 | 8.84 ± 3.20 | 3.92 ± 0.03 | 1.95 ± 0.41 |
| EmoFake En →Zh | 0.86 ± 0.00 | 9.58 ± 0.13 | 6.50 ± 1.13 | 1.01 ± 0.28 |
| EmoFake Zh →Zh | 0.89 ± 0.00 | 9.21 ± 0.012 | 4.46 ± 0.034 | 0.59 ± 0.014 |
| EmoFake Zh →En | 4.09 ± 0.00 | 17.95 ± 0.00 | 15.51 ± 0.04 | 2.55 ± 0.012 |

只保留语音伪造嵌入时，EmoSpoof-TTS 的表内值为 9.16% ± 2.02%，与无情绪基线一致；消融正文另写 9.38%，并称相对完整方法约降 12%，同一设置在表与正文出现两个数字，引用时保留这处字面差异。EmoFake 四个场景的只用伪造嵌入值为 3.91%、0.86%、0.89% 与 4.09%。只保留情绪嵌入时分别为 23.49%、8.84%、9.58%、9.21% 与 17.95%，情绪表示提供补充线索，语音伪造前端承担主要判别。

有一个方向需单独看：EmoFake 英语到汉语场景中，只用语音伪造嵌入为 0.86%，按整个 EmoFake 选定的共同注意力完整方案为 1.20%，加入情绪后均值在该固定选择下升高；按上一节在该方向采用拼接时结果为 0.61%，又优于 0.86%。这组比较把结论落在融合方式与场景匹配上：按整个数据集固定共同注意力会牺牲英语到汉语方向，按语言对选择拼接则能保留收益。

#### 替换前端与分类头容量的影响

把已为伪造检测训练过的前端换成冻结的 WavLM，同时保留 emotion2vec 后，EmoSpoof-TTS 的 EER 升到 16.59% ± 2.21%，EmoFake 四场景升到 3.92%、6.50%、4.46% 与 15.51%。这一变化同时涉及模型结构、预训练目标与输入处理，WavLM 版本保持通用预训练状态；原文的对照保持整组替换，因素分解留待额外实验。结果支持伪造专用适配前端更合适的方向，并把结构与其他差异并列保留。

把分类头中间宽度从 128 减到 64 后，EmoSpoof-TTS 的 9.30% ± 1.97% 高于完整拼接结果，EmoFake 四场景为 1.95% ± 0.41%、1.01% ± 0.28%、0.59% ± 0.014% 与 2.55% ± 0.012%。与完整共同注意力相比，英语到英语、汉语到汉语、汉语到英语三行的均值都变差，英语到汉语则由 1.20% 降到 1.01%。

原文把英语到汉语的下降写成最大且约 0.4 个百分点，这里涉及两个基准：相对共同注意力 1.20% 到 1.01% 为 0.19 个百分点，相对该场景单用拼接的 0.61% 到 1.01% 为 0.40 个百分点且均值变差。原文在缩小分类头处未注明融合种类，两个分母需并置；表 5 列名只写 Smaller classifier。多数场景中 128 宽分类头结果更好，英语到英语的标准差 0.41% 也较大，小差值结合重复波动阅读。

### 适用范围、复现门槛与工程选型

#### 证据覆盖、泛化范围与统计限制

现有证据覆盖 EmoSpoof-TTS 与 EmoFake，两套数据在语种、说话人数、情绪集合和生成器或转换器数量上都有限。作者把在 EmoSpoof-TTS 上训练的模型直接用于加入 CREMA-D 真实情绪语音的扩展测试，得到 24.08% ± 2.07% 的 EER；相比原测试的 8.27% 明显升高，反映新增情绪与录音域带来域偏移。该扩展集同时改变测试组成，原文未给与原测试同构成的分项结果，因此 24.08% 用于说明域偏移风险，与 8.27% 的比较按不同测试组成保留。

统计报告采用 10 次运行的均值与标准差，原文未提供 95% 置信区间、配对检验或每类别样本权重；EmoSpoof-TTS 又在随机种子间改变说话人划分。主表中的小差值常与重叠标准差并存，部署前适合补做独立外部集、固定阈值与跨说话人复核。固定决策阈值及分数等于阈值时的动作在原文中均未规定；流式分块、缓存、前瞻窗口与设备端时延也缺少数据，现有 RTF 对应单块 H100 上的整段评分吞吐，实时交互时延与资源受限设备表现留待专门评测。

#### 复现线索与选型边界

论文给出一个 GitHub 仓库链接；资源记录显示链接当前可访问，同时把来源标为第三方，据此能确认论文提到的外部代码库可访问，作者自身权重与完整资产仍需另行核对。EmoDFuse 训练权重、完整数据清单、融合层宽度、分类头首层输入、帧级处理、固定阈值与一键运行环境在原文中均未见明确披露。预训练编码器方面，消融中的 WavLM 权重指向 Hugging Face 页面；其余前端的下载与校验条件也要在复现前单独核实。

工程选型要分开看训练与推理成本。若目标是降低可训练参数与单阶段维护复杂度，EmoDFuse 用较少可训练参数取得有竞争力的结果，并在 EmoFake 的汉语相关与跨语方向优于 THAMA；若把 EmoSpoof-TTS 或英语到英语的绝对 EER 放在首位，表中 GEM 或 THAMA 在相应行更低，代价是更多专用参数、更多模型或额外情绪识别门控。部署还要计入约 582,000,000 个推理总参数的开销；小数据上简单拼接更稳，大数据且语言条件允许时可考虑共同注意力，这一选择按场景与语言方向决定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为单声道、16 kHz 原始语音，长度截到 4 s；原文未披露码率、帧移、帧率、时间池化、前瞻窗口或流式分块方式。训练以 20% 概率即时施加 RawBoost；RTF 为 0.004（EmoSpoof-TTS）与 0.008（EmoFake），均按整段输入计算。
- **训练与评测数据**：EmoSpoof-TTS：10 名英语说话人、4 种情绪，36,000 条合成与 12,000 条真实语音，按随机种子改变说话人划分；EmoFake：英语与汉语共 20 名说话人、5 种情绪，72,800 条合成与 35,000 条真实语音，训练、开发与测试分离说话人对和转换方法。两库分别训练，未合并；另以加入 CREMA-D 真实语音的扩展集测试。
- **算力与训练耗时**：每组实验在单块 NVIDIA Hopper（H100）GPU 上用 10 个随机种子运行。EmoSpoof-TTS 冻结前端时 GPU 能耗 3.287 kWh，未冻结为 4.076 kWh，差约 19.4%，训练时间约差 10 分钟；EmoFake 给出 9.044 kWh 与 13.012 kWh，并称全模型额外耗时约 13.5 小时，但 30.5% 的分母在原文中不一致。
- **核心超参数与配置**：Adam 优化器，二元交叉熵损失，批大小 64，50 轮，初始学习率 \(1\times10^{-5}\)，权重衰减 \(1\times10^{-3}\)，余弦退火，丢弃概率 30%，RawBoost 即时增广概率 20%。分类头中间宽度 128、末层 1 个标量；拼接可训练参数 169,377，较复杂融合约 182,000。未披露融合层宽、验证选模与固定阈值。
- **推理速度与部署开销**：推理总参数约 582,000,000 个（含冻结前端），单块 H100 上 RTF 为 0.004（EmoSpoof-TTS）与 0.008（EmoFake），约比实时快 250 倍与 125 倍。未报告流式分块、前瞻、首次输出时延、批处理或设备端时延；整段输入最长截到 4 s。
- **开源产物与协议状态**：论文给出一个 GitHub 仓库链接，外部资源记录显示其为第三方来源、当前可访问；这只证明论文提到该链接，不能证明作者已开源。EmoDFuse 训练权重、数据包与一键运行环境未见明确披露；消融使用的 WavLM 权重指向 Hugging Face 页面。
- **附录与补充材料要点**：所给材料未见附录，未发现额外的实现细节或超参数表。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36670v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 EmoSpoof-TTS 上拼接将 EER 从 9.16±2.02% 降至 8.27±2.07%，EmoFake 的 En→Zh 拼接 0.61% 也优于 THAMA 的 3.01%。

- 核心优势：给出仅防伪表示、仅情绪表示、64 维分类器、WavLM 替换及多种融合的对照，并以约 10 次重复报告均值与标准差。

- 核心优势：仅训练约 169k 至 182k 参数，并实测单张 H100 上 0.004 与 0.008 的 RTF 及冻结训练能耗变化，体现训练侧轻量化。

- 主要短板：EmoSpoof-TTS 的 8.27% 仍落后 GEM 的 5.33%，EmoFake En→En 的 1.59% 也落后 THAMA 的 0.89%，不能宣称全面领先。

- 主要短板：摘要 47.77% 与正文 48.54%、9.38% 与 9.16%、表 4 的±0.18 与表 3 的±0.018 相冲突，且 30.5% 能耗描述的基线方向写反。

- 主要短板：跨论文数字未统一重跑且 En→Zh 在协同注意力 1.20% 与拼接 0.61% 间切换；CREMA-D 只加入真实情绪语音，10 次运行亦缺置信区间或显著性检验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
