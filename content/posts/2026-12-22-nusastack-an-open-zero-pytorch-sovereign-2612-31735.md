---
title: "NusaStack: An Open Zero-PyTorch Sovereign Indonesian AI Suite and NusaBench 1.0 Zero-Leakage Benchmarks"
date: 2026-12-22
draft: false
tags: [语音识别, 文本到语音, 模型量化, 基准测试, 高效推理]
categories: [论文速递]
description: "NusaStack 以零 PyTorch 运行时串联语音识别、语音合成、护栏、检索与审计，并用零泄漏基准报告大幅域内增益，但其语音与部署结论同时受域外退化、第五轮回退、缺失信号规格和大量待定复现项约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31735"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "NusaStack 的印尼语音频链路与零泄漏评测"
paper_digest_original_title: "NusaStack: An Open Zero-PyTorch Sovereign Indonesian AI Suite and NusaBench 1.0 Zero-Leakage Benchmarks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31735v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31735v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31735v1.pdf"
paper_digest_version_manifest_sha256: "8665b753ff48652d8187f4a11f7d47916ba70f2f6087ff6e9d7e3de2d38cf10c"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "模型量化"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "NusaStack 以零 PyTorch 运行时串联语音识别、语音合成、护栏、检索与审计，并用零泄漏基准报告大幅域内增益，但其语音与部署结论同时受域外退化、第五轮回退、缺失信号规格和大量待定复现项约束。"
paper_digest_reader_sections: [{"heading":"多方言、长法规与受限边缘设备为何让现成模型失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从语音与文档入口到护栏、检索和验证的 15 个模型级联","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒语音如何穿过声学前端、识别归一化与合成回路","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"低秩微调、量化校准与推理方向如何改变参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"零泄漏测试集上的主结果、语音收益与指标方向","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、域外测试与第五轮回归揭示了哪些代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现所需的信号规格、资源状态与部署边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ridlo Abelian"}]
paper_digest_abstract_sha256: "a47bf1915bfeca046f0375abe1878ab35be769e81c6019cf12648b9a83a4aeda"
paper_digest_sidecars: {"citation.bib":{"sha256":"bd9dc639113ba2614d66f861efe4153e00acba10eb78816536cfa6c12e9148c4","url":"/audio-research-portal/client/papers/2026-12-22/2612-31735/citation.bib"},"citation.json":{"sha256":"dae24215349453ba2cf37666aaf1d295f8215e51e7ad843dfd439984929898f6","url":"/audio-research-portal/client/papers/2026-12-22/2612-31735/citation.json"},"citation.ris":{"sha256":"ccc2f9e11f3d70551ea986e04064e0177191ca0ad92e1960e3ba495d9883fa76","url":"/audio-research-portal/client/papers/2026-12-22/2612-31735/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9aa7a8121b7e11c4283d5a7292ec0a866e41cbdb7d23c7cf16561a13208cec65","url":"/audio-research-portal/client/papers/2026-12-22/2612-31735/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3dab6d64363159c60effb8d0a9063a77a7290b07e9f26df658c1cf4d404cae27"
paper_digest_api_reader_plan_sha256: "9e56b140d4e5e5b8114ee518367fd0889ae72521b57c5c49ea8a78bc77bd554d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f12b1f56bd6a49d5f9a07830ae41ea92e17a1adbc18afad25746061f05c9fc79"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ef8cad2ef1ccc548df1cd84aea310d0aed2e91876b325f5ad9c9f67f24a35cf3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "066cf000f1ef371c6855220e06ee40a5471c011433e01918022574c364521adc"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b30ff1b497a1c3666e9203ffd4cd249ccaf1e28e7550aa58377e9a0ab713b4ba"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 NusaStack 的印尼语音频链路与零泄漏评测

> 英文题目：*[NusaStack: An Open Zero-PyTorch Sovereign Indonesian AI Suite and NusaBench 1.0 Zero-Leakage Benchmarks](https://arxiv.org/abs/2612.31735v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.0/10 | 实验充分 6.8/10 | 清晰度 5.6/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 7.1/10


## 👥 作者与机构

- Ridlo Abelian：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 印尼的公共与企业流程同时受长法规截断、个人数据保护合规、区域方言与语域转换、退化文档成像、高风险领域幻觉和边缘量化失稳困扰。128 词元级编码器容易截断多条款法规和临床指南；通用模型可能把国家身份号、账户等个人可识别信息（PII）带出边界。金融、医疗与政务场景还会出现虚构法条、漏掉急症红旗或不安全代码；多 GB 的 PyTorch 运行时和未经校准的低比特量化又会阻塞浏览器、无服务器边缘节点及 4 GB 至 8 GB 主机。区域方言包括爪哇语、巽他语等八类，礼貌语域与印尼语—地方语代码转换是另一处失败点。

**核心思路与方法架构：** 论文把 15 个模型或阶段按级联组织，以 Qwen3、ModernBERT/mmBERT-small（多语现代 BERT 及其小型变体）、Whisper、SpeechT5 与低秩适配（LoRA）等既有组件为原料，增加零 PyTorch 运行层、确定性的领域保护规则和敏感度引导量化。文档成像由 NusaDoc 的 Qwen3-VL-8B 与多模态投影器转成结构化记录；语音识别由 NusaVoice 完成并做逆文本规范化（ITN）；NusaSpeak 用 SpeechT5 与 HiFi-GAN 合成语音，并以卢比金额和缩略语规则改写。文本查询再按需经过 TamengNusa 威胁与 PII 分类、NusaVerticalRouter 八域路由、NusaDialek-4B 方言与语域适配、NusaRAG 检索、NusaSpecialistAdvisor 确定性检查和 NusaVerif 跨度审计。量化在训练后进行：NusaRAG 的 C2 保留 66 个 FP32 节点，NusaVerif 的 C5 只量化词嵌入 Gather；GGUF 路径用 2,380 次逐张量 KL 散度探测和动态规划背包分配比特。

**关键实验与核心代价：** 在 12 类、n = 432 的 NusaDoc v3.0 上，相对未微调 Qwen3-VL-8B-Instruct 基线，NusaDoc 的精确记录准确率（ACC）从 3.01% 升到 95.14%，字段准确率从 70.91% 升到 99.52%。在 nusatool-bench（n = 420）上，相对未微调 Qwen3-4B-Instruct-2507 基线，NusaAgent-4B 的准确率（ACC）从 49.52% 升到 99.76%。同一 nusatool-bench（n = 420，llama.cpp b13097，NVIDIA L4）的量化对照中，LAMQ Tier B（1.949 GB）的 ACC 为 99.76%，与 Merged BF16 参考（8.051 GB）的 99.76% 持平，高于未校准 Naive Q2_K 的 45.71%，吞吐从 Merged BF16 的 29.49 tok/s 提高到 87.65 tok/s。语音方面，在 n = 560 的 All+FLEURS 片段上，相对未微调 Whisper-small 基线，NusaVoice 把规范化词错误率（WER，越低越好）从 53.98% 降到 17.41%；在 n = 300 上，相对未微调 SpeechT5 + HiFi-GAN 基线，NusaSpeak 的往返 WER 从 64.61% 降到 33.73%，CPU 实时因子（RTF，越低越好）为 0.9829。外部迁移仍有回退：在 mteb/indonli（n = 2,040）上，NusaVerif-mmBERT 的 F1 为 0.5319，低于 mDeBERTa-v3-base-mnli-xnli 的 0.7966；NusaVoice 在 FLEURS id_id 的标点规范化 WER 也从 17.23% 变为 18.68%，增加 1.45 个百分点。

**适用边界与深读导览：** 这些结果主要来自作者自建的合成零 PII 基准、少量外部集和指定硬件。多数垂直模型只与未微调同源基座比较，多步 8B 代理以及代码、农业模型的 Wave 6 结果仍标为“Pending”，不能视为已验证结果，也不等于未评测；NusaSpeak 的证据是往返 WER、实体召回与 RTF，原文未报告人工平均意见分（MOS）或其他感知质量测试。深读应核查零泄漏隔离能否代表真实分布、选择性量化能否跨模型复现，并区分已测数字与“Pending”的修复主张。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多方言、长法规与受限边缘设备为何让现成模型失效

对语音与音频方向的入门研究生，这项工作的入口问题落在一条端到端链路上：把一段含噪或带数字的音频、一张退化文档图片和一条印尼语查询串，稳定送到可核验的文本或结构化结果。原文列出六类失效：多分句法规在 128 至 512 词元处被截断，个人可识别信息（PII）与金融账户需要最小化，方言和语域在代码切换时崩塌，手机斜拍与阴影会破坏文档摄取，垂直领域会编造法条或在分诊中漏掉危险信号，以及为边缘端压缩模型时出现行为崩塌。

音频链路使这些问题相互耦合。语音识别（ASR）面对的中小微企业查询会混用印尼语、英语、货币金额和电话号码，因此识别后还需要逆文本归一化（ITN）和实体保留；文本转语音（TTS）若把金额、缩写或数字读错，用户听到的内容就会偏离原意。对 800 词法规或长临床说明，短上下文编码器在相关条款出现前就已截断，检索和声学前端再准确也难以恢复缺失的证据。

基准的可用性还受泄漏方式限制。原文要求所有国民身份、银行账户等字符串都由不存在的国家号码前缀生成，真实公民 PII 命中数为 0，并在训练、验证和测试之间隔离签发者、接收者、模板、JSON 真值、实体、说话人和声学轨迹。这里的说话人隔离约束同一说话人的录音跨划分分布，与“谁在何时说话” 的说话人分离标注属于不同任务；原文只报告隔离设计。若训练集与测试集共享模板或说话人，模型分数会把记忆误当作泛化，这对语音和文档任务同样关键。

工程约束把准确率差异变成部署选择。多 GB 的 PyTorch 依赖会挡住浏览器 WebAssembly、无服务器边缘端和某些 Python 版本，未经校准的低比特量化又会破坏 ModernBERT 的分层门控结构或把小模型成功率压到 50% 以下。于是同一套工作需要在可听清、可检索、可拒绝和可在 4 到 8 GB 设备运行之间取舍；只看域内最高分，会忽略外域误报、格式化先验和待定的复现实验。

### 从语音与文档入口到护栏、检索和验证的 15 个模型级联

NusaStack v2.4 的核心组织是一条按阶段串接的 15 个模型级联。第一阶段之前分成 3 条入口：文档图像进入 Qwen3-VL-8B 加多模态投影的 NusaDoc，音频进入 Whisper-small QUInt8 的 NusaVoice，文本到语音进入 SpeechT5 加 HiFi-GAN 的 NusaSpeak。随后是印度尼西亚《个人数据保护法》（UU PDP）个人数据防护 TamengNusa、8 种区域变体的 NusaDialek-4B、长上下文检索 NusaRAG、工具与六类垂直专家组成的 NusaAgent，以及做跨度事实审计的 NusaVerif。

这条级联的输入类型一路变化：语音是实数波形，文档是图像像素，查询是字符串，模型中间产物是向量、类别概率、词元序列或结构化字段，最后输出则可能是转写文本、归一化数字、检索候选、工具调用或拒答。路由器把查询分到通用、教育、法律、医疗、金融、代码、农业和方言八域；专门顾问模型在调用语言模型前后执行确定性护栏，例如急症危险信号、法条编号边界、只读 SQLite 查询、代码安全扫描和禁用农药或非法捕捞拒绝。

与常见的以 PyTorch 为中心的推理栈相比，保留的设计包括 ONNX Runtime 主干、NumPy 声学前端与纯 Python 字节对编码（BPE）；重量级运行时依赖、未校准的整网量化以及缺少隔离约束的评测集则被替换。原文报告核心 Python 只依赖 numpy、onnxruntime 和 huggingface-hub，支持 Python 3.10 至 3.14+ 和 Alpine musl，并以流式 SHA-256 校验检查点。“零 PyTorch” 描述执行依赖中不含 PyTorch；ONNX、LoRA 和 GGUF 权重仍然存在并占用磁盘，只是执行依赖和部署边界改变了。

这项工作的定位是系统集成：语音部分沿用 Whisper、SpeechT5 与 HiFi-GAN，文本编码依赖 ModernBERT 和 mmBERT，生成与垂直模型来自 Qwen3 系列，创新集中在选择性量化、确定性护栏、零泄漏基准和跨阶段组合。这个定位也解释后文为何既有大幅域内增益，又有外域错误率上升、字段级失败和大量尚待报告的结果。

### 一秒语音如何穿过声学前端、识别归一化与合成回路

#### 波形、对数梅尔频谱与文本输出

取一条长度正好为 1 秒的单通道实数波形 \(x[n]\) 作为贯穿样本。输入采样率原文未披露，因此本文不按常见 Whisper 配置推导 \(n\) 的样本数、采样点数以及后续梅尔带数、帧长、帧移和批维度。nusastack.voice 在纯 NumPy 中把波形经短时傅里叶变换（STFT）变成时频复数，再取 Whisper 对数梅尔频谱这种二维实数矩阵；原文报告这条自实现 STFT 与 PyTorch 的最大数值差为 \(2.07 \times 10^{-5}\)，但没有说明该差值对应的采样参数。

这个二维频谱随后送入 Whisper-small 的 QUInt8 ONNX 模型，权重由 93.5 MB 与 300.23 MB 两个文件组成，原文强调没有外部数据文件。输出先是词元编号序列，再由分词器映射带字符偏移的文本；NusaVoice 还执行金额、电话和实体数字的逆归一化，最终文本可继续进入防护、路由或检索。原文报告识别错误率和实体召回；编码器宽度、解码器步数、温度和束搜索设置则未披露，从 1 秒波形到各张量的具体形状也需另查。

若系统要用语音回答，NusaSpeak 是一条与识别编码器分开的合成链路：确定性的卢比和缩写归一化先把文本变成可读形式，然后由 SpeechT5 与 HiFi-GAN 的 FP32 ONNX 生成波形，参考规模为 300 条未见样本，CPU 实时因子（RTF）为 0.9829。这里的输出又是实数波形，评价方式却是把它送回 Whisper-small 计算往返词错误率和实体召回，因此它证明的是内容可被再次识别；自然度、音色或听感质量需另设主观指标。

原文没有把波形转换为说话人时间轴的任务，也没有分段标记谁在何时发言；说话人只是基准隔离维度。部署方面，材料未给出采样率、前瞻窗口、流式缓存、分块长度、ASR 首包延迟或解码实时因子，因此这 1 秒样本只能做模块级追踪，尚不足以画出可实现的流式时序图。TTS 采用 SpeechT5 与 HiFi-GAN 的组合；扩散模型才涉及反向去噪采样步骤。

#### 检索、重排与融合的分工

文本侧的 NusaRAG 先把查询映射为稠密向量，在语料向量中按相似度返回有限候选，再用 Qwen3-Reranker-0.6B 对候选重新排序。检索负责从大集合中找候选，重排负责在较小集合中改变次序，二者输出都是文档编号和分数；生成答案或安全护栏属于后续模块，检索指标只覆盖候选排序。原文在 TyDiQA-ID 上报告 NusaRAG 的分数由 0.9396 提到 0.9759，评测指标为前 10 项归一化折损累计增益（nDCG@10）。

词面 BM25 与稠密检索也各有边界：800 词法规陷阱里出现精确法条编号时，BM25Okapi 的 0.8890 高于 NusaRAG 的 0.7163，而在方言混合查询上又会反过来。分数融合是把两类检索分数合成一个排序值，属于再次排序前的汇总步骤，与重排器本身分工不同；原文只在负结果讨论中提出生产系统需要混合 BM25 与稠密分数，完整混合方案的实测主结果尚待补充。

NusaRAG 编码器还采用套娃式表示学习，原文一处写支持 384 至 64 维，另一处报告 256 维下的长陷阱分数；材料没有在这些句子间给出统一配置映射，本文把不同维度结果分别保留。编码器本身经 C2 选择性 INT8 压缩到 162.85 MB，并在 CPU 上报告 26.4 ms/查询；这些是编码与检索延迟，端到端语音对话延迟需另行测量。

#### 错误率、字段与平均方式的口径

不同列按各自方向读取。词错误率（WER）和往返 WER 越低越好，实体召回、chrF++、nDCG@10 与 F1 越高越好，RTF 越低越接近实时；NusaDoc 的记录级准确率要求整条记录所有字段都正确，字段准确率和行项准确率允许更细粒度部分命中，因此记录级通常更低。把这些指标放在一张表里只表示同一模型的多种报告，各指标直接相减或互相替代需要额外依据。

TamengNusa 同时报告威胁宏平均 F1 与 PII 微平均 F1。宏平均先为每个威胁类别算 F1 再等权平均，少数类失败不会被多数类样本淹没；微平均把所有样本或所有 PII 跨度的真阳性、假阳性和假阴性合在一起计数，频率高的类权重更大。两者分母不同，应分别解释：0.9756 描述威胁类别的宏平均，0.9670 描述 PII 跨度的微平均，哪一任务更强需看对应任务口径。

### 低秩微调、量化校准与推理方向如何改变参数

#### 哪些权重被更新

NusaDoc v3 是材料中最清楚的监督更新：Qwen3-VL-8B-Instruct 在 NVIDIA A100-40 GB 上做 2 轮 BF16 低秩适配（LoRA），秩为 32，验证损失为 0.0007，然后报告 12 类文档的准确率。原文未列出被冻结的基座张量、可训练参数量或优化器；可确认的是采用 LoRA 适配，全参数微调或名义参数量与可训练参数量之比缺少依据。

语音分支的训练边界较模糊。NusaVoice 报告 Whisper-small 经 BF16 与 QUInt8 ONNX 转换后的权重和行为，语音识别微调数据、更新层、冻结策略或轮数未交代；NusaSpeak 给出 SpeechT5 与 HiFi-GAN 的 ONNX 形态和评测，合成模型是否训练、哪些层冻结或 HiFi-GAN 声码器是否更新仍需补充。量化导出与语音模型训练属于不同步骤。

垂直专家和代理模型由 Qwen3-4B 或 Qwen3-8B 派生。NusaAgent-8B v2 声称在至少 420 条多步骤模型上下文协议（MCP）轨迹上训练；NusaCode v2 计划用随机失活正则、精简思维链、扩展训练模式和 1,536 词元评测，NusaAgri v2 计划加强剂量计算与生物防治课程，但这些新版总体结果都标为待定。第五轮出现的严重过拟合与安全回退已记录；第六轮提出的修正方案尚待结果验证。

#### 校准与梯度训练的分界

ModernBERT 的选择性 INT8 属于参数压缩与节点保留过程：22 层门控多层感知机与 8K 旋转位置编码保持不变，量化方案把除特定节点外的权重放到 INT8，同时把注意力矩阵乘法或输出下投影等节点保留在 FP32。C2 保留 66 个节点、文章报告 162.85 MB；NusaVerif 的 C5 只把嵌入收集权重放到 INT8，体积 255.71 MB。输出变化来自量化误差与保留节点的选择，材料未给出损失函数驱动的反向传播步骤。

LAMQ 同样属于校准与位分配过程。原文先用 300 条与评测不重合的工具训练数据和 1,500 行重要性矩阵，对 253 个张量做 2,380 次敏感度探测，再用动态规划背包分配比特并编译成混合精度 GGUF。最终 B 档约 1.949 GB、每权重约 3.86 位，A 档约 1.550 GB；这些数字对应校准、探测与位分配流程。动态规划和重要性矩阵在同一方案中联合使用，各自单独贡献尚缺对照。

#### 前向推理与反向采样的区别

训练阶段由输入前向计算损失，再通过梯度回传更新参数；推理阶段执行前向计算并由输入生成输出。本文的语音识别是波形到文本，合成是文本到波形，量化是把实数权重映射为整数尺度；扩散模型才涉及反向去噪采样。本文 TTS 采用 SpeechT5 与 HiFi-GAN 的组合，原文未列扩散步数，前向生成波形的每一步与反向采样属于不同过程。

在线执行按入口路由、防护、识别或检索、专家调用和输出审计串联；分块流式、缓存复用、采样步数或并发调度尚待材料补充。现有延迟数值分布在局部模块：NusaSpeak CPU RTF 0.9829、NusaRAG 26.4 ms/查询、NusaVerif 543.99 ms/样本、TamengNusa 约 77.8 ms，以及量化 4B 解码的词元速度。它们分别是合成、检索、验证、分类和纯解码指标，端到端总延迟需先统一测量路径再求和或比较。

### 零泄漏测试集上的主结果、语音收益与指标方向

#### 零泄漏协议与可比性

主结果来自未见测试集，覆盖不同任务。NusaDoc v3 的 2,880 篇文档按 2,160/288/432 划分，签发者、接收者、文档号、模板和 JSON 真值零重叠；NusaVoice 的 1,810 条域内音频加 200 条 FLEURS 中，共 560 条用于测试，并隔离说话人、签发者、条目和转写；NusaDialek 的 3,944 条按 3,224/320/400 切分；96 个主题簇按 56/16/24 分开，并从 TyDiQA-ID 删除 49 条重叠问题。所有合成国民标识使用不存在的前缀，原文报告真实 PII 命中数为 0。

这种隔离减少了模板和说话人记忆，但各行比较条件仍需分别读取。很多行是用 Qwen3、ModernBERT 或 Whisper 微调或量化后的 NusaStack 对照完全未微调的基础模型，且不同行的样本量、指标、运行硬件和方向都不同；表中待定表示尚无结果，与 0 或失败不同。以下数字按各自行内的原值对照理解，跨指标评最高或把不同样本量的百分比直接混算都需要额外设计。

#### 完整主结果与语音链路

下表按原文完整保留 15 个模型行的六个字段，不对齐重复行，也不把空单元格改写成 0。某些模型在原文中拆成相邻两行，例如第一行放 3.01% /，下一行放 70.91%，以及把待定标记单独放一行；这些续行属于同一个评估对象，阅读时沿同一列拼接，不另算模型。

| Stage / Model | Backbone | Eval (n) | Untuned | NusaStack FT / ONNX | Footprint / Key Delta |
| --- | --- | --- | --- | --- | --- |
|  |  |  | Base |  |  |
| 0a NusaDoc v3.0 | Qwen3-VL-8B | 12 Genres (432) | 3.01% / | 95.14% / 99.52% | +92.13 pp; mmproj+Q4 |
|  |  |  | 70.91% |  |  |
| 0b NusaVoice v1.0 | Whisper-S QUInt8 | All+FLEURS (560) | 53.98% / | 17.41% / 91.65% | 93.5+300.2 MB; UMKM 99.24% |
|  |  |  | 7.54% |  |  |
| 0c NusaSpeak v1.0 | SpeechT5+HiFi | FLEURS+Dom (300) | 64.61% / | 33.73% / 33.37% | 6.76× ent; 0.9829 RTF |
|  |  |  | 4.94% |  |  |
| 1 TamengNusa | mmBERT INT8+4B | Held-Out (1, 000) | 0.3005 F1 | 0.9756 (0.9967 4B) | 135.1 MB; 1.0000 BF16 F1 |
|  |  |  | (4B) |  |  |
| 1.5 NusaDialek-4B | Qwen3-4B GGUF | 8 Varieties (400) | 34.52 / | 40.39 / 70.00% / 96.74% | +58.75 pp reg; QA 88.04% |
|  |  |  | 11.25% / |  |  |
|  |  |  | 0.0% |  |  |
| 2 NusaRAG v1.0 | mmBERT INT8 | Slang (500) / Trap | 0.2947 / | 0.8190 / 0.7163 | 162.85 MB; TyDi 0.9759 |
|  |  |  | 0.0000 |  |  |
| 2.5 NusaAgent-4B v1 | Qwen3-4B Q4/Mix | Tool/RAG (420) | 49.52% / | 99.76% / 100.00% | 1.95 GB LAMQ; 100.00% inj |
|  |  |  | 1.43% |  |  |
| 2.5 NusaAgent-8B v2 | Qwen3-8B GGUF | Multi-MCP (≥420) | Qwen3-8B | Pending Wave 6 | 5-suite MCP + RAG |
| (Pending) |  |  |  |  |  |
| 2.5E NusaEdu-8B | Qwen3-8B GGUF | 6 Domains (360) | 42.78% / | 69.72% / 99.44% | +26.94 pp; 99.17% fmt |
|  |  |  | 0.00% |  |  |
| 2.5H NusaHukum-8B | Qwen3-8B GGUF | 6 Statutory (360) | 37.50% / | 68.61% / 99.72% | PDP 96.67%; fake 97.78% |
|  |  |  | 0.00% |  |  |
| 2.5M NusaMed-8B | Qwen3-8B GGUF | 6 Clinical (360) | 29.17% / | 75.83% / 100.00% | +46.66 pp; abs 93.33% |
|  |  |  | 66.67% |  |  |
| 2.5F NusaFin-8B | Qwen3-8B GGUF | 6 Fin/SQL (360) | 13.89% / | 63.06% / 66.67% | +49.17 pp; OJK 100.00% |
|  |  |  | 0.00% |  |  |
| 2.5C NusaCode-8B | Qwen3-8B GGUF | 6 Dev/Gov (360) | 26.11% / | v1: 48.89% (v2 Pending) | Py 35.42%; ID 100% |
|  |  |  | 18.33% |  |  |
| 2.5A NusaAgri-8B | Qwen3-8B GGUF | 6 Agri/Mar (360) | 52.78% / | v1: 60.56% (v2 Pending) | IPM 91.67%; safe 78.33% |
|  |  |  | 11.67% |  |  |
| 3 NusaVerif v1.0 | mmBERT C5+4B | Long ≥750w (300) | 0.1616 | 0.9824 (0.9950 4B) | 255.71 MB; 0.0000 drop |
|  |  |  | Span-F1 |  |  |

从可核验的语音行看，NusaVoice 的词错误率从 53.98% 降到 17.41%，实体逆归一化召回从 7.54% 升到 91.65%；这两个指标来自域内混合数据与 FLEURS 共 560 条的合并报告，方向相反，应分别读取。外部 FLEURS 的标准化结果另见后文，总体下降与外部改善需要分开评价。NusaSpeak 的往返 WER 从 64.61% 降到 33.73%，实体召回从 4.94% 升到 33.37%，说明再次识别和实体保留改善；人耳平均意见分属于另一类评价。

其他行也显示系统层收益与口径差异：NusaDoc 的记录级准确率从 3.01% 到 95.14%、字段级从 70.91% 到 99.52%；NusaAgent-4B 单轮工具成功率从 49.52% 到 99.76%；NusaMed 的指标从 29.17% 到 75.83%，急症召回从 66.67% 到 100.00%。这些数值各对应行内指标，跨行排名需要统一任务与样本。NusaAgent-8B、NusaCode v2 与 NusaAgri v2 等仍为待定，NusaCode v1 与 NusaAgri v1 的已报告值为 48.89% 和 60.56%。原文主结果未给统一置信区间、随机种子或重复次数，显著性判断需额外实验。

#### 量化散点与人工听测缺口

压缩模型时，体积与成功率的关系是边缘部署的关键。原图在 nusatool-bench 的 420 条样本上，以 GGUF 占用体积的 GB 数为横轴、总体成功率的百分比为纵轴，用单面板散点对照 5 个量化状态；横轴向右体积增大，纵轴向上成功率提高。散点标签有重叠，读取精值时采用正文同条件的数值，并核对对应模型名。

![原论文 Figure 2：Memory-accuracy Pareto frontier on nusatool-bench (n = 420).](/audio-research-portal/images/papers/2612.31735/figure-1-04b9b88382f9f801.png)

*论文图 1：GGUF 体积与成功率的单面板散点关系：未校准 Q2_K 与高成功率圆点形成明显落差（原论文 Figure 2）。*

图中左下方的橙色三角标注 Q2_K 为 1.67 GB、45.7%，与上方高成功率圆点相差很大；可辨认的 A 档标签为 1.55 GB、93.8%，右侧圆点为 8.05 GB、99.8%。中部约 2 至 2.5 GB 的几个高成功率圆点标签互相遮挡，逐点精值需回查正文。正文另报告 LAMQ B 档约 1.949 GB、99.76%，与 8.051 GB 的 BF16 持平，而未校准 Q2_K 只有 45.71%。

原文在主观听测方面留有空缺：语音结论基于 WER、实体召回、往返 WER 或 RTF，听众人数、平均意见分（MOS）、ABX 结果和主观置信区间均未报告。神经代理分数或往返识别描述可懂度与内容保留，听感自然度需要专门主观实验。

### 消融、域外测试与第五轮回归揭示了哪些代价

#### 选择性保留与运行路径的隔离比较

ModernBERT 的对照能隔离量化保留位置的影响，范围限于编码器。全盲目 QUInt8 把余弦一致性降到 0.8876，C1 只排除注意力矩阵乘法后为 0.858909；C2 再增加 22 个节点、把输出下投影保留 FP32 后恢复到 0.994570，并报告 26.4 ms/查询。NusaVerif 在概率阈值 0.40 附近对漂移更敏感：C1 的最大词元概率漂移为 0.97068、翻转率 0.00511，C4 仍有 0.33752；C5 只把嵌入收集权重放到 INT8，得到 0.999998 概率一致性、0 翻转和 0 跨度 F1 下降。

这些比较说明整网统一比特会掩盖不同层的敏感度；NusaRAG 与 NusaVerif 的模型任务、权重体积和统计量不同，应分别解读。LAMQ 的 99.76% B 档、93.81% A 档与 45.71% 未校准 Q2_K 构成压缩率对照；动态规划与重要性矩阵一起使用，单项消融尚待补充，现有结果归为联合校准方案的收益。外部硬件冷启动进一步改变选择，文件体积与运行代价需要同时考察。

35B 混合专家模型展示的是存储路径代价。原文在 NVIDIA L4 上以冷页缓存探针测 120 条评测：常规配置每词元约读取 60.77 MB 盘、解码 1.25 词元/秒，快速路由降到 54.98 MB 盘、1.50 词元/秒，却把工具准确率从 86.25% 降到 77.50%，拒答率从 60.0% 降到 40.0%。全驻留内存的 NusaAgent-4B Q4 为 0 盘读取、77.18 词元/秒；这个优势同时依赖内存容量并涉及不同参数规模，归因时需保留这些条件。

#### 域外偏移与第五轮回归

语音域适配存在明确反向项。NusaVoice 把 560 条合并 WER 降低 36.57 个百分点，格式化后的 FLEURS 也从 26.48% 降到 24.93%，但标点归一化 FLEURS 反而从 17.23% 升到 18.68%，上升 1.45 个百分点，原文归因于金融与电话数字归一化先验过强。总体提升与清洁朗读语音上的轻微退化同时存在，部署时需按场景加权，并分别报告合并数字与外部集数字。

外部域测试同样暴露误报与任务边界。TamengNusa 在 11,391 条真实印尼语 YouTube 评论上召回 0.9647、F1 0.7785，但在默认 0.50 阈值下良性误报率达 0.7789，原文因此建议把网络赌博（judol）概率阈值提高到至少 0.85 并升级 4B 判定模型；这一建议有阈值与组件依据，全量新阈值结果尚待展示。NusaVerif 在句子对自然语言推断集 2,040 条上 F1 0.5319，低于 mDeBERTa 的 0.7966，说明跨度审计和句对推断互补，各有适用范围。

第五轮回退按待定状态记录。NusaCode v1 把执行率从 26.11% 提到 48.89%，却把安全项从 98.33% 降到 93.33%，验证损失 1.2034、训练损失 0.0014，并出现 1,024 词元思维链截断；NusaAgri v1 虽把虫害综合管理 JSON 从 11.67% 提到 91.67%，肥料计算却从 83.33% 降到 35.00%，生物防治优先级从 38.33% 降到 21.67%。原文的第六轮方案需等待待定结果公布后再判断，计划与结论分列记录。

方言转换的行内也有例外。8 种变体总体登记语域准确率从 11.25% 升到 70.00%，代码切换 JSON 从 0.00% 升到 96.74%，但爪哇语问答从 90.00% 降到 80.00%，原文明确记为 10 个百分点回退；其他变体多为持平或上升，因此子群收益存在差异。分层样本每个变体 50 条，样本量小，原文未给二项置信区间，子群波动需要保留。

#### 尚未胜出和多步算术的边界

未胜出项还包括多步算术与精确名词检索。单靠 8B 垂直模型时，劳动法遣散费计算只有 26.67%，多税率二维码支付对账为 41.67%，原文因此建议在顾问模型中接入确定性工具和 SQLite 验证。稠密检索在精确法条编号上不如 BM25，句子对自然语言推断不如通用多语言模型，外部内容审核误报高；这些负结果划定了方法适用边界。

统计证据分布不均。量化对照的个别结果给出 95% 置信区间，例如 B 档的 98.66% 至 99.96%，而主结果表绝大多数数字只有点估计，方差、置信区间或重复次数尚缺；人工听测缺失，失效案例只给类别和总体比例，逐条误差分析仍待补充。因此，0.00% 假阳性、100.00% 急症召回等点值应理解为所报告测试条件下的结果。

### 复现所需的信号规格、资源状态与部署边界

#### 信号规格与性能证据的缺口

要把结果变成可运行语音系统，还缺最基础的一层规格：原文未给 Whisper 前端的采样率、梅尔带数、窗长、帧移，ASR 的解码温度、束宽、流式块长和前瞻，以及 TTS 的声码器步数或音色条件。由此无法复算 1 秒音频对应的帧数、嵌入形状或内存峰值，电话客服式的首包延迟要求也缺少判定依据。已有 RTF、每查询或每样本毫秒数只覆盖局部模块，端到端时序需要补充。

量化复现依赖具体条件。选择性 INT8 的保留节点、130 多 MB 与 255.71 MB 的差异、LAMQ 的 253 张量探测和 llama.cpp b13097 版本都与所测模型及工作负载绑定；更换层结构、上下文长度或硬件后需要重新标定。冷盘实验还显式使用页缓存丢弃探针，暖缓存的磁盘流量与延迟会不同，冷读盘速度对应特定存储条件。

#### 代码、权重与系统可用性的三件事

复现状态需要拆成三件不同的事：代码是否可取、权重是否提供、系统是否可直接运行。原文声称公开 pip 包、Apache-2.0 源码、18 套基准、31 个 ONNX/LoRA/GGUF 检查点、Cloudflare Workers 端点和 19 个 Hugging Face Spaces，但现有可用性证据没有确认任何作者归属资源或链接状态。因此只能记作“原文声称公开，当前可取性未确认”；这一表述保留对来源状态的区分。

即使三件资源都能取得，直接运行还取决于许可证、权重分片完整性、Python 3.10 至 3.14+ 环境、ONNX Runtime 与 numpy、是否安装特定 llama.cpp 版本，以及评测所假定的 A100-40 GB、NVIDIA L4 或 CPU 条件。系统用确定性护栏增加可解释性；待定模型行、缺失信号规格和外部误报率共同限定了当前可复现范围，生产即插即用方案需要这些条件再经统一验证。

对入门研究而言，这项工作最值得借鉴的是把语音识别、逆归一化、合成往返、长上下文检索、护栏和量化放到同一套零泄漏评测里，并同时报告外部域退化与第五轮回退。可继续推进的方向包括补齐采样率、帧参数、流式延迟和人工听测，给出多随机种子与置信区间，单独消融校准组件，并在同一硬件和同一冻结测试集上验证第六轮新版；当前结论限定在原文已报告的任务与条件下。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露语音采样率、帧长、帧移、码率、前瞻延迟或 ASR 解码步数；仅说明 NusaVoice 采用 Whisper-small QUInt8 ONNX，权重为 93.5+300.23 MB，nusastack.voice 用纯 NumPy 计算 Whisper 对数梅尔频谱，STFT 相对 PyTorch 最大差 0.0000207，NusaSpeak 的 CPU RTF 为 0.9829。
- **训练与评测数据**：NusaBench 1.0 含 18 套训练与评测隔离的基准，真实公民 PII 计数为 0；NusaDoc v3 为 2,160/288/432，NusaVoice 为 1,810 条域内音频共 7.634 小时加 200 条 FLEURS，测试 560 条，NusaDialek 为 3,224/320/400，六个垂直领域各 360 条测试，并按实体、说话人、签发者、模板、聚类和 6-gram 隔离。其他训练语料与微调数据量未完整披露。
- **算力与训练耗时**：原文报告 NVIDIA A100-40 GB 用于 NusaDoc v3 的 2 轮 BF16 LoRA 微调，NVIDIA L4 用于 GGUF 量化和部分评测，另有 CPU ONNX Runtime；其他模型训练所用 GPU 数量、训练步数、总时长与能耗未披露。
- **核心超参数与配置**：已披露 NusaDoc v3 使用 2 轮、BF16、LoRA 秩为 32、验证损失 0.0007；ModernBERT 为 22 层 GeGLU 与 8K RoPE，NusaRAG 选择性 INT8 保留 66 个 FP32 节点，NusaVerif 仅把嵌入收集权重放到 INT8；LAMQ 以 2,380 次敏感度探测和 1,500 行重要性矩阵做比特分配，B 档每权重约 3.86 位。优化器、学习率、批大小、温度、随机种子与损失权重原文未披露。
- **推理速度与部署开销**：NusaSpeak CPU RTF 为 0.9829；NusaRAG 查询延迟 26.4 ms，NusaVerif 543.99 ms/样本，TamengNusa 约 77.8 ms；NusaVoice 权重 93.5+300.23 MB，NusaRAG 162.85 MB，NusaVerif 255.71 MB，LAMQ B 档 1.949 GB，NusaAgent-4B Q4 约 2.50 GB 且可达 77.18 词元/秒。ASR 与 TTS 的流式前瞻、首包延迟、峰值显存和并发吞吐未披露。
- **开源产物与协议状态**：原文声称公开 pip 包、Apache-2.0 源码、18 套基准、31 个 ONNX/LoRA/GGUF 检查点、Cloudflare Workers 端点、19 个 Hugging Face Spaces 与演示。现有可用性证据不足以确认这些作者资源、代码、权重、数据或演示当前可取，也不能据此确认系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录，未提供额外训练细节、完整超参数表或复现实验记录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.31735v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：LAMQ Tier B 以 1.949 GB 在 nusatool-bench 上达到 99.76%，与 8.051 GB BF16 参考持平，87.65 tok/s 高于 BF16 的 29.49 tok/s，而未校准 Naive Q2_K 仅 45.71%。

- 核心优势：零 PyTorch 运行时、纯 Python BPE 与 NumPy 对数梅尔前端给出 STFT 最大差 2.07×10^-5，并以 SHA-256 注册表固定 ONNX、LoRA 与 GGUF 检查点。

- 核心优势：NusaBench 以合成零 PII、实体/说话人/模板/6-gram 隔离、TyDi 重叠删除和冻结测试哈希支撑多套件评测，NusaDoc v3.0 在 n=432 上把精确记录准确率从 3.01% 提到 95.14%。

- 主要短板：未胜出项明确存在：NusaVerif 在 IndoNLI 仅 0.5319 F1，低于 mDeBERTa 的 0.7966；NusaVoice 的 FLEURS 标点归一化 WER 从 17.23% 回退至 18.68%，NusaCode 安全率与 NusaAgri 肥料计算等也下降，不能宣称全指标领先。

- 主要短板：多领域专家只与未微调同源 Qwen3 基座比较，缺同等训练预算强基线和逐组件消融，多步 8B、Code/Agri v2.0 仍为 Pending；NusaSpeak 只有往返 WER、实体召回与 RTF，未报告真人 MOS 或听测协议。

- 主要短板：除 NusaDoc v3.0 外，训练学习率、批量、优化器、随机种子、LoRA 矩阵、冻结边界、数据配比和完整级联调度多未披露，混合 BM25+稠密检索的归一化与权重也未给出，且新 judol 阈值缺完整评测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
