---
title: "Hojo-TTS-Light V2 Technical Report"
date: 2026-12-16
draft: false
tags: [语音克隆, 文本到语音, 扩散模型, 强化学习, 知识蒸馏]
categories: [论文速递]
description: "连续潜变量自回归易漂移， Hojo-TTS-Light V2 以冻结编解码器加扩散头实现端到端联合优化，再以停止感知强化与少步蒸馏兼顾稳定与延迟，代价是相似度随步数下降且长句韵律仍受限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20795"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轻量连续自回归语音克隆：冻结表示、停止感知强化与少步蒸馏"
paper_digest_original_title: "Hojo-TTS-Light V2 Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20795v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20795v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20795v1.pdf"
paper_digest_version_manifest_sha256: "22d0c398d1b63ec709116b381e9d795a85e6bac3937cc1a11554f0e1d730a62e"
paper_digest_primary_task: "语音克隆"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "连续潜变量自回归易漂移， Hojo-TTS-Light V2 以冻结编解码器加扩散头实现端到端联合优化，再以停止感知强化与少步蒸馏兼顾稳定与延迟，代价是相似度随步数下降且长句韵律仍受限。"
paper_digest_reader_sections: [{"heading":"离散量化丢细节、连续自回归易漂移的轻量克隆矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结编解码器、自回归主干与流匹配扩散头的三模块流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"12.5 Hz 连续潜变量、说话人向量与 1024 维主干的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"监督微调、停止感知强化与引导蒸馏的训练推理路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"阶段增益、真值参考与少步效率的实测对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编解码器容量上限、长句韵律短板与公开复现条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Feipeng Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wanli Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mingjie Jin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haihai Ren"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Guohui Cui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dan Su"}]
paper_digest_abstract_sha256: "017963f344dc5876bf92828b39d7c9c68c86281c4b5b44747afbaff022298018"
paper_digest_sidecars: {"citation.bib":{"sha256":"eea189f8893948e702359364825bf8255d91197c9907a299b7d2bd539db482fb","url":"/audio-research-portal/client/papers/2026-12-16/2612-20795/citation.bib"},"citation.json":{"sha256":"75fdc6043faa2f9d8f298e34df595fd83260ae0d45d2774a212b8d4c60527c5d","url":"/audio-research-portal/client/papers/2026-12-16/2612-20795/citation.json"},"citation.ris":{"sha256":"4fd76895048b3c6a0ea5480e09388fd600967016d16ba4c40a26955b6f9e93df","url":"/audio-research-portal/client/papers/2026-12-16/2612-20795/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4a40ef6aaa81d32ab11287338a40629620672b654aacd28a82f83c2ecc0762a2","url":"/audio-research-portal/client/papers/2026-12-16/2612-20795/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2144c9f89a3c2d4244219aa4616d5586fae42e93fa7b0829e9f3ca17707e5709"
paper_digest_api_reader_plan_sha256: "6fa5b4437d66cf34620db03e36f620acae6e9814cb717b80178105af1a179f57"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2c8bd08ed613b35bb890b358632bdd12052cefd9f3a2a7925cf40557f3e2d4ff"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "990bbeed80e27d21965de20fafa81d50140041e12d627fa4690695232715d1e0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f5d700d2b12efba13f2d5688b0aa8ebfe2b125176dfcfe72bf8d2c78212fdc3"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f8e3caebf37cd6a3010a3b42b5c399fc803d4ea7d7d9f41b8a64be17cdbdaf04"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 轻量连续自回归语音克隆：冻结表示、停止感知强化与少步蒸馏

> 英文题目：*[Hojo-TTS-Light V2 Technical Report](https://arxiv.org/abs/2612.20795v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Feipeng Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Wanli Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Mingjie Jin：机构信息未能从 arXiv PDF 文本可靠映射
- Haihai Ren：机构信息未能从 arXiv PDF 文本可靠映射
- Guohui Cui：机构信息未能从 arXiv PDF 文本可靠映射
- Dan Su：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 零样本语音合成需由输入文本与数秒参考音频生成保留目标音色的 24 kHz 波形，轻量模型需兼顾可懂度、音色相似与流式低时延。主流离散路线经残差向量量化或有限标量量化压缩以提取精细语音词元，离散采样阻断梯度，使声学重建目标无法直接回传语言模型，细节丢失与音色贫乏难以避免。连续特征自回归路线保留细粒度信息，却易受曝光偏差与累积误差导致表示漂移，小容量模型的停止预测器更易延迟终止并在句尾产生多余插入。

**核心思路与方法架构：** 与最近的连续隐变量自回归基线相比，本文增量在于以冻结声学编解码器提供固定连续空间，并以流匹配扩散头对语言模型隐状态做生成式解码，再以停止感知强化学习与无分类器引导蒸馏分别处理尾部插入与采样步数，主体多模态组织与联合优化得以保留。沿一条样本追踪，24 kHz 波形经冻结卷积变分自编码器编码为 12.5 Hz 的 64 维连续隐序列，参考音频另经冻结说话人编码器压缩为 256 维身份向量，文本则分词为离散词元，三者经跨模态投影拼为统一因果序列输入名义 80 M 参数的 7 层语言模型。语言模型输出逐帧隐状态并经 1024 维线性停止头预测是否终止，扩散变换器以隐状态、前一隐帧、时间步与身份向量为条件经自适应层归一化零初始化调制预测流匹配速度场，积分得到隐序列后由冻结解码器重建波形，声学编解码器与说话人编码器全程冻结，语言模型与扩散头端到端联合优化，支持流式首帧输出以直击累积漂移与梯度阻断根因。

**关键实验与核心代价：** 在 Seed-TTS 零样本语音克隆比较中，本文方法 Hojo-TTS-Light V2 在 LS-PC 上词错率越低越好为 1.96，低于 Audio8-TTS Preview 的 2.02，在 Seed-EN 上词错率为 1.85，低于 Pocket TTS 的 1.86，在 Seed-ZH 上字符错率越低越好为 1.19，低于 Audio8-TTS Preview 的 1.21，在 Seed-Hard 上字符错率为 14.67，低于 Audio8-TTS Preview 的 15.27，四组均为克隆组最低。训练阶段消融显示 Seed-EN 上平均词错率从监督微调的 2.25 变为停止感知强化学习后的 1.85，强化学习后更低。函数求值次数为 1 的单步蒸馏学生在 Seed-EN 上说话人相似度越高越好为 0.688，低于函数求值次数为 10 的教师的 0.711，以相似度下降换取步数压缩。效率上蒸馏模型在 NVIDIA GeForce RTX 4090 GPU 上平均首音频时延为 11.9 ms，低于 CuteTTS-distill 的 37.6 ms。同一硬件上其实时因子越低越好为 0.032，高于 ZipVoice 的 0.030 而非两项同时最优，且全程无人工主观平均意见分听测，仅以客观错率与嵌入相似度评价。

**适用边界与深读导览：** 现有结论依托中英双语公开数据与客观可懂度及嵌入相似度，在 10 步教师与 1 步至 4 步蒸馏、流式首帧与整句实时因子条件下成立，未覆盖极长句与剧烈韵律变化、中文与英文之外语言及真实边缘设备端到端部署，论文明确以预训练编解码器容量为质量上界。本文未提供音频试听页与人工听感证据，深读可沿连续隐空间梯度直通如何抑制漂移、停止感知奖励如何平衡删减与拖尾插入、以及少步蒸馏中可懂度保持与相似度下降的取舍展开核查。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/HojoAI/Hojo-TTS-Light-V2> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/HojoAI/Hojo-TTS-Light-V2> — 链接可访问（HTTP 200）；含权重文件（.onnx/.safetensors），许可证：apache-2.0

- 论文所列链接：<https://huggingface.co/hexgrad/Kokoro-82M> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离散量化丢细节、连续自回归易漂移的轻量克隆矛盾

#### 输入形态与流式约束

零样本语音克隆的输入是参考音频与目标文本，输出是保留参考音色并读出目标文本的波形。流式场景要求边生成边播放，首包延迟与实时率直接决定交互可用性。主流路线分为离散声学码本与连续声学特征两类，前者先量化为离散单元再做语言模型预测，后者直接对连续潜变量做自回归建模。轻量系统要在约 100M 参数量级兼顾可懂度与相似度，稳定终止与低步采样成为额外约束。

框架并行处理 3 路输入，冻结声学编解码器把参考音频编码为连续声学潜变量，冻结说话人编码器把短参考片段归一化为固定长度向量以刻画音色身份，文本分词器把目标文本切为离散文本单元。三者连同系统指令组织为统一因果序列，经跨模态映射层对齐到语言模型共享嵌入空间，语言模型以因果自注意力建模语义、音色与参考声学之间的依赖，逐帧输出隐状态作为后续声学生成的条件特征。

#### 量化得失与连续自回归的漂移

离散路线先用语义码元或声学码本压缩语音，残差向量量化通过多级残差逼近高保真重建，但深层码本训练不稳定且流程复杂，有限标量量化简化训练却受码本容量限制。语义码元偏重语言信息而缺少音色细节，声学离散码本虽保留细节却引入量化伪影。更关键的是，语言模型预测与波形解码常被切分为两个孤立阶段，离散采样阻断梯度，梅尔谱或波形重建损失只能监督解码器输出，无法直接回传正则语言模型的预测。

连续路线用冻结声学编解码器的连续潜变量作为自回归单元，避免量化并保留丰富声学信息，扩散生成头以迭代去噪重建细粒度细节，对不完美的语言模型隐状态更鲁棒。在连续空间运算还允许重建目标直接给出梯度反馈，使主干与生成头可以端到端联合优化。该编解码器以 24 kHz 波形为输入，以 12.5 Hz 帧率输出 64 维连续潜变量，编码时直接取后验均值而不做重参数采样，参数在语音合成训练中保持冻结。但连续自回归对曝光偏差与累积误差敏感，训练时以真值潜变量为条件，推理时以前一生成帧为条件，条件分布不一致会随时间放大漂移，轻量主干的隐状态波动更容易触发尾部插入与延迟终止。

在约 80M 量级的主干上，停止预测器仅依据语言模型隐状态做二分类，容量不足时难以准确判断语句末端，自动语音识别转写常观察到目标文本读完后仍继续生成额外词或字。该预测器为 1024 维线性二分类头，以语言模型隐状态为条件输出停止概率，推理时以该信号控制自回归生成的终止。仅靠监督微调难以覆盖难例分布，需要停止感知的强化后训练显式惩罚尾部插入与时长超限，同时把扩散采样从多步压缩到少步。评测必须分开看可懂度、说话人相似度与延迟三类代价，不能用单一指标代替人工听感。

### 冻结编解码器、自回归主干与流匹配扩散头的三模块流程

Hojo-TTS-Light V2 在功能上划分为冻结声学编解码器、自回归语言模型主干与流匹配扩散头，另有冻结说话人编码器提供身份向量。参考音频走两条并行支路，一路经声学编码器得到连续参考潜变量，一路经说话人编码器得到固定长度身份向量，目标文本经分词器得到离散文本单元，三者与系统指令组织为统一提示，经跨模态投影层映射到共享嵌入空间。语言模型输出逐帧条件隐状态与停止概率，扩散头据此生成目标潜变量序列，最后由冻结解码器恢复为波形，编解码器与说话人编码器全程不更新。

为一次看清数据如何从输入流向输出，可对照架构示意从左向右阅读。最左侧蓝色输入区并列参考音频波形、目标文本示例与说话人编码支路，中间绿色语言模型区展示参考潜变量、说话人嵌入、文本单元与历史潜变量拼接成的因果序列，紫色扩散区列出 4 路条件并指向生成潜变量，最右侧橙色输出区由解码器与生成波形收尾，箭头标明分支汇合与终止控制的位置。

![原论文 Figure 1：The overview of Hojo-TTS-Light V2](/audio-research-portal/images/papers/2612.20795/figure-1-a745881657cec43d.png)

*论文图 1：从参考音频与目标文本到波形的四段流程：输入编码、语言模型建模、扩散生成与波形解码（原论文 Figure 1）。*

该示意的机制要点在于融合而非检索，系统没有外部候选库，而是把参考潜变量、说话人向量与文本单元融合为一条因果序列做自注意力建模。语言模型主干输出两路结果，一路是停止预测器的二分类信号，用于控制自回归何时终止，另一路是携带语义、声学与音色信息的隐状态。扩散头同时接收隐状态、前一潜变量帧、时间步与说话人嵌入，其中说话人嵌入经自适应层归一化零调制注入每个变换器层，实现细粒度音色控制。训练时以真值插值路径为监督，推理时对速度场做数值积分，二者方向相反，不可混淆。

参数冻结边界是理解联合优化的关键，声学编解码器与说话人编码器固定，只提供表示空间与波形重建接口，语言模型、跨模态投影层与扩散头联合更新。语言模型不直接重建波形，只组织多模态上下文并提供条件表示，扩散头承担连续潜变量的生成与细化。由于全程在连续空间运算，流匹配回归损失的梯度可以同时回传主干与扩散头，而停止损失只更新语言模型侧，这种非对称梯度流使语义连贯与声学保真在同一目标下协同。

### 12.5 Hz 连续潜变量、说话人向量与 1024 维主干的分工

声学编解码器采用类解码器风格的卷积变分自编码器结构，编码器输入为 24 kHz 波形，输出 64 维连续潜变量，帧率为 12.5 Hz，下采样块因子分别为 3、5、8 与 16。编码时直接取后验均值作为稳定表示，不做重参数采样，避免随机性污染自回归上下文。解码器以扩散头生成的连续序列为条件恢复时域波形，编码器与解码器在语音合成训练中全程冻结，不接收梯度更新。

说话人编码器是预训练的 ECAPA 结构，输入为短参考音频，输出为 256 维身份向量，对文本内容与韵律保持不变性。该向量经投影进入语言模型共享空间，作为专用说话人单元参与因果建模，为自回归与扩散 2 级提供持久身份条件。在扩散头内部，该向量经自适应层归一化零调制注入每个变换器层，引导合成语音与目标音色一致。编码器全程冻结，只做特征提取，不参与参数优化。

#### 冻结边界与主干配置

语言模型与扩散头的容量分配决定了轻量系统的上限，下表对比了二者的层数、维度与头数。语言模型由精简版 Qwen3-0.6B 结构裁剪而来，扩散头为扩散变换器结构，二者隐维度相同但前馈与注意力头配置不同，参数量分列有助于区分主干与生成头的代价归属。

|  | LM | DiT |
| --- | --- | --- |
| Number of layers | 7 | 4 |
| Hidden dim | 1024 | 1024 |
| Query heads | 16 | 16 |
| Key/ Value heads | 4 | 2 |
| FFN dim | 1536 | 4096 |
| Parameters (M) | 86.5 | 70.5 |

表中语言模型为 7 层、隐维度 1024、查询头 16、键值头 4、前馈 1536，参数量 86.5M，扩散头为 4 层、隐维度 1024、查询头 16、键值头 2、前馈 4096，参数量 70.5M，二者合计约 157M，其中语言模型侧按约 80M 量级表述为主干。另有 1024 维线性停止头依附语言模型隐状态做二分类，跨模态投影层与两大模块一同更新，编解码器与说话人编码器不在此列。

#### 自回归条件与扩散生成

语言模型接受文本单元、说话人单元与参考声学单元拼接的统一因果序列，做因果自注意力并输出每一声学位置的帧级隐状态，记为 \(h_{i}\) 类连续稠密向量，其结果去向是扩散头的首要条件。扩散头为流匹配常微分方程建模速度场，输入为语言模型隐状态、前一潜变量帧、时间步与说话人嵌入 4 路条件，学习从高斯噪声到目标潜变量的变换。训练时最小化预测速度与线性插值目标速度的回归误差，推理时对速度场数值积分逐步生成潜变量，再送入冻结解码器。

教学例子：取 1 秒 24 kHz 输入为贯穿样本，共 24,000 个采样点，4 级下采样因子连乘为 \(3 \times 5 \times 8 \times 16 = 1,920\)，故 \(24,000 / 1,920 = 12.5\) 帧，与 12.5 Hz 帧率一致，每帧为 64 维连续向量。参考支路输出约 12 至 13 帧参考潜变量，说话人支路输出 1 个 256 维向量，文本 Hello， Hojo 经分词后为若干离散单元，三者投影到 1024 维共享空间后拼接，语言模型逐帧输出 1024 维隐状态，扩散头每步以前一帧与当前隐状态为条件生成下一 64 维潜变量，最终解码为 1 秒波形，未披露的投影偏置维度按原文未披露处理。

### 监督微调、停止感知强化与引导蒸馏的训练推理路径

#### 编解码器预训练与联合监督

声学编解码器预训练采用梅尔谱重建、对抗与特征匹配、相似度保持与语义正则四类损失，语义分支以预训练 Whisper 中间特征监督编码器输出，促使潜变量保留语言信息。语音合成侧的联合预训练以冻结编码器输出的连续潜变量为真值，语言模型与扩散头在潜变量空间端到端更新，声学编解码器与说话人编码器不更新。优化器采用 AdamW 方案，学习率为 \(5 \times 10^{-5}\)，一阶矩系数为 0.9，二阶矩系数为 0.95，权重衰减为 0.01，梯度裁剪阈值为 1.0，学习率在前 1% 训练步内预热，教师模型函数求值次数为 10。

联合目标由停止预测交叉熵与流匹配回归两项加权构成，语言模型参数同时接收两路梯度，扩散头参数仅接收流匹配梯度，跨模态投影层随二者更新。监督微调在约 25,000 小时较高质量公开语音上继续联合优化，数据经词错误率与说话人相似度过滤，覆盖语种、年龄、性别与场景更均衡。声学编解码器与说话人编码器在微调中仍冻结，教师模型保持 10 次函数求值，蒸馏学生目标为 4 次、2 次与 1 次。

#### 停止感知强化与少步蒸馏

停止感知强化在监督微调检查点上采样，每组提示生成多个候选波形，经自动语音识别转写与说话人编码器打分，得到可懂度奖励与相似度奖励，组内归一化后线性融合为组相对权重。尾部插入惩罚统计转写尾部多出词数与目标单元数的比值，辅以目标末端窗口内的漏读比与波形时长超限比，三者加权为终止奖励并入总权重。帧级停止头同时接受监督，使自回归在目标读完后及时终止，缓解小容量主干的延迟终止与尾部多字问题。

引导蒸馏把教师的分类器无关引导速度场压缩为学生的少步平均速度，教师以 1.0 引导强度经多步积分得到区间端点，学生以 2.0 引导强度直接预测区间平均速度，训练在连续潜变量空间做分布匹配。推理为自回归分帧流式，语言模型逐帧输出隐状态与停止信号，扩散头以前一潜变量帧为条件单步或少步生成当前潜变量，首包延迟衡量从生成开始到首帧音频产出的耗时，RTF （实时率） < 1 时表示合成快于播放时长，二者均不含模型加载与预热开销。

### 阶段增益、真值参考与少步效率的实测对比

评测覆盖 LibriSpeech-PC、Seed-EN、Seed-ZH 与 Seed-Hard 四个集合，指标为 WER （词错误率）与 CER （字错误率）及 SIM （说话人相似度），前者越低越好，后者越高越好。可懂度以 Paraformer-zh、Whisper-large-v3 与 Faster-Whisper-large-v3 转写衡量，相似度以基于 WavLM 的 ECAPA-TDNN 余弦相似度衡量。平均错误率对每条语句等权宏平均，加权错误率按词数或时长加权合并，长句权重更大，二者分母不同，不可混为同一口径。所给材料未见人工听测与置信区间，神经代理指标亦未报告，方差与失效案例未披露。

#### 阶段增益与真值参考

下表展示了预训练、监督微调与停止感知强化三阶段在三个集合上的平均与加权错误率及相似度，行数为 4 行 10 列，包含表头与 3 条可运行策略。平均与加权两列并置可检验长短句是否一致受益，相似度列检验音色保持，公平性前提是同一声学编解码器冻结、同一语言模型与扩散头联合更新，仅训练目标与数据质量不同。

| Model | A-WER ↓ | LS-PC W-WER ↓ | SIM ↑ | A-WER ↓ | Seed-EN W-WER ↓ | SIM ↑ | A-CER ↓ | Seed-ZH W-CER ↓ | SIM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pre-training | 2.31 | 2.18 | 0.684 | 4.52 | 3.62 | 0.677 | 1.94 | 1.97 | 0.716 |
| SFT | 2.32 | 2.22 | 0.689 | 2.25 | 2.24 | 0.684 | 1.65 | 1.68 | 0.736 |
| Stop-aware RL | 1.99 | 1.91 | 0.724 | 1.85 | 1.86 | 0.711 | 1.19 | 1.23 | 0.754 |

在 LibriSpeech-PC 上，预训练的平均词错误率为 2.31，加权词错误率为 2.18，相似度为 0.684，监督微调对应为 2.32、2.22 与 0.689，可懂度基本持平而相似度略升。在 Seed-EN 上，预训练为 4.52、3.62 与 0.677，监督微调降至 2.25、2.24 与 0.684，停止感知强化进一步降至 1.85、1.86 并升至 0.711。在 Seed-ZH 上，预训练为 1.94、1.97 与 0.716，监督微调为 1.65、1.68 与 0.736，停止感知强化为 1.19、1.23 与 0.754，三阶段在中文上同时改善可懂度与相似度，未出现回退。

下表为原文完整 Table 3（本精简表未列出）中仅本轮完整展示的首行真值参考，行数为 2 行 11 列，包含表头与真值行，其余系统对比行未在本轮结构化表中展示。真值行给出了可懂度与相似度的上限参考，跨系统数值差异需回到原文文字报告中理解，不在本精简表中判定组内最优。

| Model | Main Model Parameters (M) | Setting | WER↓ | LS-PC SIM↑ | WER↓ | Seed-EN SIM↑ | CER↓ | Seed-ZH SIM↑ | Seed-Hard CER↓ | SIM↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ground truth | — | — | 2.46 | 0.695 | 2.07 | 0.734 | 1.25 | 0.755 | — | — |

真值在 LibriSpeech-PC 上词错误率为 2.46，相似度为 0.695，在 Seed-EN 上为 2.07 与 0.734，在 Seed-ZH 上为 1.25 与 0.755，Seed-Hard 真值未给出。原文文字报告 Hojo-TTS-Light V2 在四个集合上的可懂度数值为 1.96、1.85、1.19 与 14.67，相似度仅次于 CuteTTS，参数量为 157M 对 200M，在 Seed-Hard 上定制语音的 Kokoro-TTS 更低。由于本轮未展示全部对比行，此处仅转述原文文字报告，不做逐格最优判定，未胜出项是 Seed-Hard 定制语音场景与部分相似度列。

#### 少步蒸馏的可懂度保持

下表对比了 10 步教师与 4 步、2 步、1 步学生在 Seed-EN 与 Seed-ZH 上的平均错误率与相似度，行数为 5 行 5 列，包含表头与 4 条可运行策略。教师引导强度为 1.0，学生引导强度为 2.0，公平性前提是同一语言模型主干与冻结编解码器，仅扩散采样步数与引导强度不同，可分离少步蒸馏的独立影响。

| Model | Seed-EN A-WER ↓ | Seed-EN SIM ↑ | Seed-ZH A-CER ↓ | Seed-ZH SIM ↑ |
| --- | --- | --- | --- | --- |
| Teacher (10 steps) | 1.85 | 0.711 | 1.19 | 0.754 |
| Student (4 steps) | 2.07 | 0.701 | 1.23 | 0.738 |
| Student (2 steps) | 2.03 | 0.700 | 1.18 | 0.739 |
| Student (1 step) | 1.86 | 0.688 | 1.13 | 0.725 |

在 Seed-EN 上，教师平均词错误率为 1.85，相似度为 0.711，4 步学生为 2.07 与 0.701，2 步学生为 2.03 与 0.700，1 步学生为 1.86 与 0.688。在 Seed-ZH 上，教师平均字错误率为 1.19，相似度为 0.754，4 步学生为 1.23 与 0.738，2 步学生为 1.18 与 0.739，1 步学生为 1.13 与 0.725。可懂度在 1 步时基本保持甚至略降，相似度随步数减少逐步下降，英文从 0.711 降至 0.688，中文从 0.754 降至 0.725，代价集中在音色保持而非可懂度。

#### 首包延迟与实时率的效率对比

下表对比了 7 个系统在首包延迟均值、中位数、分位数与实时率上的端到端效率，行数为 8 行 6 列，包含表头与 7 条可运行系统。测试固定函数求值次数为 1，PyTorch 在单张 RTX 4090 上运行，CPU 侧以 ONNX 运行库在 Xeon Platinum 8352V 上运行，延迟单位为 ms 且不含模型加载与预热，RTF < 1 表示具备实时能力。

| Model | Main Model Parameters (M) | Mean | Latency (ms)↓ P50 | P95 | RTF↓ |
| --- | --- | --- | --- | --- | --- |
| F5-TTS | 300 | 628.2 | 622.2 | 667.5 | 0.122 |
| CuteTTS | 200 | 49.0 | 48.7 | 52.3 | 0.184 |
| CuteTTS-distill | 200 | 37.6 | 37.1 | 40.8 | 0.109 |
| MOSS-TTS-Nano | 100 | 123.8 | 122.7 | 142.8 | 0.778 |
| ZipVoice | 100 | 200.5 | 191.3 | 250.0 | 0.030 |
| Pocket TTS | 100 | 51.0 | 50.7 | 52.9 | 0.125 |
| Hojo-TTS-Light V2-distill | 80 | 11.9 | 11.8 | 12.3 | 0.032 |

Hojo-TTS-Light V2 蒸馏版均值延迟为 11.9 ms，中位数为 11.8 ms，95 分位数为 12.3 ms，实时率为 0.032，参数量为 80M。同表 CuteTTS 为 49.0 ms、48.7 ms、52.3 ms 与 0.184，CuteTTS 蒸馏版为 37.6 ms、37.1 ms、40.8 ms 与 0.109，Pocket TTS 为 51.0 ms、50.7 ms、52.9 ms 与 0.125，F5-TTS 为 628.2 ms、622.2 ms、667.5 ms 与 0.122。ZipVoice 实时率为 0.030，略低于 Hojo-TTS-Light V2 的 0.032，是本表实时率最低者，延迟则为 200.5 ms 量级。正文另报告 CPU 侧均值延迟为 105.1 ms，实时率为 0.71，仍满足 RTF < 1 的流式实时门限。

### 编解码器容量上限、长句韵律短板与公开复现条件

生成质量受预训练编解码器表示能力约束，极长语句或韵律起伏剧烈的输入可能出现不稳定，当前系统聚焦中英文语音克隆，未验证多语种扩展与富有表现力的韵律建模，也未提供丰富的音色设计控制。原文把声学编解码器与说话人编码器固定，仅联合优化语言模型主干、跨模态映射层与扩散头，波形重建完全依赖冻结解码器，因而上游表示天花板会直接传导至合成端。流式推理在资源受限边缘设备上的进一步优化仍在计划中，现有延迟与实时率结论基于特定 GPU 与 CPU 配置，不可直接外推至其他算力与运行库版本。

代码仓库与模型权重作者资源当前可用，说明文档覆盖安装与推理但内容尚不完整，第三方 Kokoro 链接仅为论文提及，不代表作者开源。训练侧两条流程均只用公开数据，声学编解码器约 47k 小时多语种语音，语音合成约 131K 小时中英文双语数据，监督微调另取约 25000 小时较高质量语音并以可懂度与说话人相似度过滤低质量样例，复现时应按此口径核对数据构成。复现需区分代码可用、权重可下载与系统可直接运行三件事，所给材料未见附录，缺失细节按原文未披露处理，不按惯例补默认值，部署前应核对采样率、帧率与冻结范围是否与原文一致。

工程选型需在首包延迟与说话人相似度之间权衡，延迟敏感的交互场景倾向少步学生以换取更快首包响应，音色保持优先的克隆场景倾向多步教师以保留更多说话人细节。原文以函数求值次数衡量采样代价，教师取 10 次，学生压缩至 1 次至 4 次，蒸馏后在单张 RTX 4090 上测得平均首包延迟 11.9 ms 与实时率 0.032，在 Intel Xeon CPU 上测得 105.1 ms 与 0.71，测量均扣除模型加载与预热。实际部署还需结合目标采样率、帧率与运行库实测首包延迟与实时率，并确认是否包含模型加载与预热开销，不可仅凭参数量推断效率，也不宜把离线测得的延迟直接套用于流式首包。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz，帧率 12.5 Hz，潜变量维度 64 维，说话人向量维度 256 维，语言模型与扩散头隐维度 1024 维，下采样因子 3、5、8 与 16，教师函数求值次数 10，学生 1 至 4，首包延迟 GPU 均值 11.9 ms，CPU 均值 105.1 ms，实时率 GPU 0.032，CPU 0.71，实时门限为 RTF &lt; 1
- **训练与评测数据**：声学编解码器训练使用公开多语种数据约 47,000 小时，来源包括 LEMAS、HiFiTTS-2、LibriTTS-R 与 FLEUR-R，语音合成训练使用公开中英文数据约 131,000 小时，来源包括 Emilia、MLS 与 LibriTTS-R，监督微调使用约 25,000 小时高质量子集并经词错误率与说话人相似度过滤，评测使用 LibriSpeech-PC、Seed-EN、Seed-ZH 与 Seed-Hard
- **算力与训练耗时**：原文未披露训练所用加速卡型号数量与训练步数耗时，推理效率在单张 NVIDIA RTX 4090 GPU 与 Intel Xeon Platinum 8352V CPU 上实测，CPU 侧使用 ONNX 运行库并配置 4 个核内线程与 1 个核间线程，测量不含模型加载与预热开销
- **核心超参数与配置**：优化器采用 AdamW 方案，学习率为 \(5 \times 10^{-5}\)，一阶矩系数 0.9，二阶矩系数 0.95，权重衰减 0.01，梯度裁剪阈值为 1.0，学习率在前 1% 训练步内预热，语言模型 7 层，扩散头 4 层，教师引导强度 1.0，学生引导强度 2.0，温度等缺值原文未披露
- **推理速度与部署开销**：蒸馏模型在 RTX 4090 上首包延迟均值 11.9 ms，中位数 11.8 ms，95 分位数 12.3 ms，实时率 0.032，在 Xeon CPU 上均值 105.1 ms，实时率 0.71，参数量语言模型 86.5M 与扩散头 70.5M 合计约 157M，主干按约 80M 量级表述，整批训练耗时原文未披露
- **开源产物与协议状态**：代码仓库与模型权重作者资源当前可用，说明文档覆盖安装与推理但内容尚不完整，第三方 Kokoro 链接仅为论文提及，不代表作者开源，所给材料未见可直接运行的演示系统描述
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.20795v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：克隆组四组可懂度均为最低如 LS-PC 词错率 1.96 低于 Audio8-TTS 的 2.02 且 Seed-ZH 字符错率 1.19 低于 1.21，而相似度 0.724/0.711/0.754 均低于 CuteTTS 居第二，呈可懂度领先相似度次优权衡而非全指标最优。

- 核心优势：RTX4090 平均首音频时延 11.9 ms 低于 CuteTTS-distill 的 37.6 ms 为胜出项，而实时因子 0.032 高于 ZipVoice 的 0.030 并非两项同时最优，CPU 上 105.1 ms 与 0.71 维持实时须并列说明。

- 主要短板：全程无人工 MOS/CMOS/ABX 及听众数与置信区间，亦无 UTMOS/DNSMOS 等代理指标，且蒸馏教师 CFG1.0 与学生 2.0 混杂不可单独归因步数，主客观一致性无法核对。

- 主要短板：名义 80M 与表 1 分项合计 157M 及表 3 主参数 80 不一致，文本两项均超基线与 ZipVoice 实时因子更优不符，定制组概括遗漏 Seed-EN 不如定制 M5-TTS 反例且式 4 排版错乱。

- 主要短板：编解码器与联合目标等各 lambda 权重、停止阈值、G 值、K 窗长、容忍期与估计方法等关键配置留空，批量总步数调度与训练设备时长及预处理过滤阈值未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
