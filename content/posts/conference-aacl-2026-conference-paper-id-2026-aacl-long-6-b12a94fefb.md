---
title: "Navigating the Reality Gap: On-Device Continual Adaptation of ASR for Clinical Telephony"
date: 2026-11-28
draft: false
description: "针对 IndicWav2Vec 从 11.60% 恶化至 41.72% 的乡村电话失配，论文以冻结基座加 LoRA 的流式多域回放将目标降至 34.11% 并减少 54% 遗忘，混合弹性巩固进一步将保持推至 14.15% 但以目标升至 34.66% 为代价。"
tags: ["持续学习", "LoRA", "低资源", "语音识别"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "设备端持续适配如何弥合乡村电话语音识别的现实差距"
paper_digest_original_title: "Navigating the Reality Gap: On-Device Continual Adaptation of ASR for Clinical Telephony"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.6"
paper_digest_workbench_source_sha256: "805c84f188ea08939bb304295949ba6ad32ecd509a526d371546a8943911db8e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.6/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.6.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "针对 IndicWav2Vec 从 11.60% 恶化至 41.72% 的乡村电话失配，论文以冻结基座加 LoRA 的流式多域回放将目标降至 34.11% 并减少 54% 遗忘，混合弹性巩固进一步将保持推至 14.15% 但以目标升至 34.66% 为代价。"
paper_digest_reader_sections: [{"heading":"现实差距为何让乡村电话语音识别难以直接部署","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"设备端流式适配的整体流程与约束边界","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"数据锚与参数锚如何分别约束遗忘","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果在目标提升与源域保持之间如何权衡","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与语言模型点查如何证明声学瓶颈","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Darshil Chauhan"},{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Adityasinh Solanki"},{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Vansh Patel"},{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Kanav Kapoor"},{"affiliations":["Qure.ai, India"],"name":"Ritvik Jain"},{"affiliations":["Qure.ai, India"],"name":"Aditya Bansal"},{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Pratik Narang"},{"affiliations":["BITS Pilani, Pilani Campus, India"],"name":"Dhruv Kumar"}]
paper_digest_abstract_sha256: "a1a93ca3322573636b9f06ff756fd4e60750e7d87cc23a0ee7c422b309a91d9f"
paper_digest_sidecars: {"citation.bib":{"sha256":"6082d5709723ffd1709f8aad507b14a2f8699907ab5bff5b439c2f2142dcff28","url":"/audio-research-portal/client/papers/2026-11-28/conference-b12a94fefb1f751392ae243a/citation.bib"},"citation.json":{"sha256":"b357b4513b25bd88a520b43ce89a641473a3f0fc89da86971499949bd015fa08","url":"/audio-research-portal/client/papers/2026-11-28/conference-b12a94fefb1f751392ae243a/citation.json"},"citation.ris":{"sha256":"dfda4010a3d165d6f100d56d0d5f7641a3c0d20d4572fdc276c70851600ca405","url":"/audio-research-portal/client/papers/2026-11-28/conference-b12a94fefb1f751392ae243a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e8ae04dd088112a77b3b8ebd6002880a4a45a49fa0d5a615f4edb6220ca02682","url":"/audio-research-portal/client/papers/2026-11-28/conference-b12a94fefb1f751392ae243a/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.6"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.6"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.6"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.6/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.6.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "64b23a32fd52bc901b78d2dab414c508747eb76938bab318f78da2a0b1513ed0"
paper_digest_api_reader_plan_sha256: "5715846bd828dc8801f4bec76367c09dc4006298062f8b449a5fd0a28e169ec7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "59c522f20c01cb531be4e05d42446e24ce65e926f31f01bf1b9124997b1aee0e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8fbbab30886d7347f97b4a1cd00bd7b4b2ecd09d706980c8cd3a5d41174c638d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "819afde7ce15c85b585260b2e4dd0914bce65c7d13087eb5664814ed5a18aba9"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b30bab862c002b9f21b4699d46a1c37d2d9dd5ad0f353a29f26b6d3dd37ef00c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "持续学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 设备端持续适配如何弥合乡村电话语音识别的现实差距

> 英文题目：*Navigating the Reality Gap: On-Device Continual Adaptation of ASR for Clinical Telephony*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.6`
> DOI：`10.18653/v1/2026.aacl-long.6`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.6/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.6.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.8/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

## 👥 作者与机构

- Darshil Chauhan：BITS Pilani, Pilani Campus, India
- Adityasinh Solanki：BITS Pilani, Pilani Campus, India
- Vansh Patel：BITS Pilani, Pilani Campus, India
- Kanav Kapoor：BITS Pilani, Pilani Campus, India
- Ritvik Jain：Qure.ai, India
- Aditya Bansal：Qure.ai, India
- Pratik Narang：BITS Pilani, Pilani Campus, India
- Dhruv Kumar：BITS Pilani, Pilani Campus, India

## 📌 核心摘要

**问题与瓶颈：** 本文研究乡村临床电话场景下 Hindi 语音识别的落地问题，输入为 8 kHz 带限电话语音经上采样至 16 kHz 的波形，输出为 Hindi 转写文本。以 IndicWav2Vec 为代表的多语言自监督基座在干净朗读 Hindi 数据 Kathbath 上词错率（WER，越低越好 ↓）为 11.60%，但在乡村医疗与农业热线构成的 Gram Vaani 代理数据上恶化至 41.72%，字符错率（CER，越低越好 ↓）达 19.05%，构成所谓现实鸿沟。失效根因在于通道衰减、方言发音偏离与环境噪声引入的声学失配，而患者音频受数据驻留约束无法离端，乡村诊所又缺乏常规重训算力，语言模型只能改善解码而无法修复声学失配。

**核心思路与方法架构：** 与直接全量微调相比，本文冻结 IndicWav2Vec 卷积特征编码器与 Transformer 上下文网络，仅在查询与值投影层注入可训练低秩适配矩阵，以低秩子空间约束优化并防止预训练权重被大范围破坏。波形经编码器压缩为帧级声学表示后经 Transformer 建模长时上下文并由联结时序分类损失对齐到字符序列，适配阶段仅更新适配器而基座保持冻结，训练按数据分段顺序到达推进，原始音频不出本地设备。为对抗灾难性遗忘，数据侧采用多域经验回放，将每段 1600 条新样本与 300 条目标域历史样本加 300 条 Kathbath 通用域样本拼接，目标域按 60% 高损失难例与 40% 随机维护滑动窗口，通用域保持性别均衡以锚定基础鲁棒性。参数侧采用基于绝对 Fisher 重要度的在线弹性权重巩固，用梯度绝对值累积代替平方 Fisher 以避免瞬时电话噪声主导重要度估计，混合框架将回放损失与巩固惩罚相加，全量微调与离线低秩适配作为无约束上界对照。

**关键实验与核心代价：** 在无语言模型解码、3 个种子平均条件下，多域回放 V3.1 在目标域 Gram Vaani 3 小时评测集上 WER 为 34.11%，低于未适配基线的 41.72%，CER 为 14.22%，低于基线的 19.05%，语义保真度指标 BERTScore（越高越好 ↑）为 88.85%，高于基线的 86.26%。同一策略在源域 Kathbath 验证集上 WER 为 14.27%，低于朴素持续微调 V1.1 的 17.41%，未适配基线为 11.60%，在通用域 FLEURS Hindi 测试集上 V3.1 为 20.36%，低于 V1.1 的 23.17%，基线为 18.16%。混合策略 V5.1 目标域为 34.66%，源域为 14.15%，通用域为 20.27%，全量微调虽达目标域 30.90% 却将 Kathbath 推高至 22.88%，离线低秩适配上界为 34.62% 至 34.90%，4 元语言模型抽查中基线加语言模型仅达 35.21%，V3.1 加语言模型达 30.32%，证实声学适配不可替代，代价是回放需更大低秩容量而混合约束带来可塑性轻微回退。

**适用边界与深读导览：** 上述结论成立于 Hindi 乡村电话代理数据、单一 IndicWav2Vec 基座、离线分段训练及转写监督流假设之下，未覆盖真实临床对话、命名实体与剂量否定等关键语义，也未验证移动电话或嵌入式硬件与稀疏延迟监督下的表现。评估依赖 WER、CER 与 BERTScore，作者已承认三者对否定与数值量级错误不敏感，且 Gram Vaani 缺乏疾病名标注，结果不应解读为临床有效性验证。欲深究绝对 Fisher 推导与混合目标权重，可查阅下文方法概述中公式变量说明，欲核对分段演进与稳定性可塑性权衡，可对照实验结果中汇总表与附录分策略曲线。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 现实差距为何让乡村电话语音识别难以直接部署

#### 差距基准与代理选择

临床文档自动转写有望减轻资源受限地区医护人员的记录负担，但实验室与真实部署之间存在明显的现实差距。论文以 IndicWav2Vec 为起点，在干净朗读印地语 Kathbath 上仅有 11.60% 的词错误率，在乡村电话语音 Gram Vaani 上骤升至 41.72% 的词错误率，通用印地语 FLEURS 基线则为 18.16% 的词错误率。这一组对照直接决定后续适配是否必要，也界定了目标域与源域的评价基准。Gram Vaani 取自乡村医疗与农业求助热线，共 103.2 小时训练语音与 3 小时评测集，是目前最接近临床电话的公开代理。

造成差距的声学因素相互叠加。乡村诊所电话通常受限于 8 kHz 带宽，高频信息缺失，与预训练所用的 16 kHz 高保真语音形成通道失配。论文将原始 8 kHz 音频上采样至 16 kHz 后输入模型，因此基线结果已包含重采样影响，差距仍主要来自带限与失真。基座覆盖 40 种印度语言，由卷积特征编码器加变换器上下文网络构成，以联接时间分类损失训练。乡村口音与非标准发音覆盖不足，叠加环境噪声与低质量电话信道的非线性失真，使模型难以直接泛化。

代理数据的划分方式支撑流式模拟。103.2 小时训练语音被切分为顺序到达的数据段，每次仅处理一段以模仿实时来流，评测固定在 3 小时官方评测集上完成。通用能力的保持在 Kathbath 的 3,151 个验证样本与 FLEURS 印地语测试集上度量，前者另有约 25,800 个训练样本作为通用回放池。这种三方对照把目标域进步与源域保持分开考察，避免只看电话域提升而忽视通用语言能力的侵蚀。

#### 通道失配与设备端约束

技术死锁来自数据与算力的双重约束。患者语音受数据属地要求不能上传云端，乡村诊所又缺乏支撑全量重训的算力。论文因此研究设备端流式持续学习，原始音频不出本地设备，每次只处理一个数据分段。朴素地沿流微调会引发灾难性遗忘，通用语言能力随适配而侵蚀，需要在可塑性与稳定性之间显式设防。冻结基座并仅在查询与值投影注入低秩适配器，既降低训练开销，也避免大范围破坏预训练权重。

评价同时考察词汇准确率与语义保真度。词错误率与字错误率按替换、删除与插入相对参考文本归一化，字错误率对黏着变化与方言发音更敏感。语义保真度以 BERTScore 补充字面匹配的不足，遗忘在 Kathbath 的 3,151 个验证样本与 FLEURS 印地语测试集上度量。但 Gram Vaani 缺乏疾病名与命名实体标注，无法直接评价医学关键概念。论文明确将系统定位为医生在环的草稿工具，准确率提升只能减少人工校对负担，不能视为临床验证。

稳定策略分为数据与参数两条支路。数据支路以多域经验回放维持历史分布，每段混入目标困难样本与通用朗读样本，给出指向通用语言中心的显式梯度。参数支路以弹性权重巩固约束关键适配器参数，重要性采用绝对梯度累积而非平方形式，以免瞬时噪声淹没真正重要的权重。两者可单独使用也可叠加为混合框架，为后文比较可塑性与稳定性的权衡埋下伏笔。

### 设备端流式适配的整体流程与约束边界

#### 骨干与训练边界

整体流程围绕渐进增强的约束展开。完全微调更新全量参数作为无约束上界，离线低秩适配仅训练适配器但仍需全量目标数据，流式持续适配每次只见一个分段并严格保持数据属地。乡村电话限带 8 kHz ，与预训练高保真语音形成信道衰减，加之方言口音与环境噪声构成非线性失真，共同拉开现实差距。声学骨干为 IndicWav2Vec ，包含卷积特征编码器与变换器上下文网络，以联接时间分类损失训练。基座参数全程冻结，仅在查询与值投影注入可训练低秩矩阵，既降低算力需求也避免破坏预训练权重。

以 1 秒 16 kHz 语音为例，输入为 16,000 个采样点的一维波形。原始电话为 8 kHz ，上采样至 16 kHz 后送入模型，所有结果均在上采样音频上测得，保证比较条件一致。波形先经卷积编码器降采样为帧级特征，再经变换器建模上下文并由联接时间分类损失对齐文本。评测用官方 3 小时评测集，遗忘在 Kathbath 验证集 3,151 条与 FLEURS 印地语测试集上衡量。原文未披露卷积步长、帧率与特征维度，因此无法给出逐层张量形状，只能确定输入时长与采样率层面的规格。

训练边界十分清晰。冻结部分为全部预训练卷积与变换器参数，更新部分仅为 LoRA 适配器。朴素策略取秩 16 与放缩因子 32 ，回放、参数约束与混合策略统一取秩 24 与放缩因子 48 ，基学习率分别为全量微调 1 × 10−4 与适配器训练 3 × 10−4 ，以保证公平比较。每分段训练 3 轮，有效批量为 64 ，最长音频截断为 30.0 秒，优化器为 AdamW ，权重衰减为 0.01 ，学习率预热仅 10 步。梯度仅在当前分段新数据与回放缓冲的混合批上流动，不跨设备汇聚，数据属地成立但不构成形式化隐私保证。

#### 分段执行与设备条件

推理与部署按分段顺序执行。Gram Vaani 训练语音共 103.2 小时，按分段切分后顺序送入，平均每条约 9.4 秒。朴素与弹性权重巩固策略各用 19 个分段，每段 2,000 个新样本，回放策略用 24 个分段，每段 1,600 个新样本加 400 至 600 个回放样本。单域回放每段保留 400 个目标历史样本，多域回放改为 300 个目标样本加 300 个通用样本，困难样本按高于段平均损失 1.2 倍选出并占 60%，其余四成为随机抽样。通用锚点另做性别均衡，以维持基础语音的广泛覆盖。

混合目标把两类约束写进同一轮优化。数据侧以混合系数 \(\gamma\) 加权新数据损失与缓冲损失，参数侧以系数 \(\lambda\) 加权二次惩罚，混合与单一参数约束均取 10 ，过大则过度保守乃至冻结适配。重要性取对数似然梯度的绝对值累积而非平方形式。绝对值线性放缩可防止高方差电话梯度瞬间主导优化，使真正重要的适配器参数得以保留。每段先拼接新流与缓冲完成适配，再按平均绝对梯度更新重要性并固化最优参数，缓冲更新先算每条瞬时损失，高于均值者入选困难片，再按 60% 困难四成随机抽取目标历史，通用侧均衡抽取 300 条，最后按损失刷新缓冲，形成闭环。

硬件为消费级笔记本，高配为 Intel i7-13700H 处理器共 14 核加 NVIDIA RTX 4050 显卡 35 瓦，单分段约 25 分钟至 30 分钟，中配为 Intel i5-12500H 处理器共 12 核加 NVIDIA RTX 3050 显卡 70 瓦，单分段约 50 分钟至 60 分钟。上述耗时为近似代表值，随软件环境浮动。原文未披露实时率、首包延迟与显存占用，移动电话与嵌入式硬件亦未验证，故仅能证明笔记本侧本地自改进在技术上可行。

### 数据锚与参数锚如何分别约束遗忘

#### 双路缓冲与混合目标

数据锚采用多域经验回放。缓冲分为通用锚与目标历史两路，通用锚取自 Kathbath 的性别均衡干净样本，目标历史保留高损失困难样本与随机样本。单域回放每段回放 400 个目标样本，多域回放每段回放 300 个目标样本加 300 个通用样本。新流与回放按混合系数加权求联接时间分类损失期望，系数体现新旧数据占比，为优化轨迹提供指向通用语言中心的显式梯度信号。单域配置每段含 1,600 个新样本，多域配置同样以 1,600 个新样本搭配回放，保持每段 2,000 个样本规模。

混合目标可记为 \(L_{ER} = \gamma E_{x \sim D_{stream}}[L_{CTC}(x)] + (1 - \gamma) E_{x \sim B}[L_{CTC}(x)]\)，其中 \(\gamma\) 为新旧占比。当 \(\gamma\) 趋近 1 时目标几乎只看新电话流，适配激进但遗忘风险上升。当 \(\gamma\) 趋近 0 时目标被历史缓冲主导，稳定性增强但对新声学响应迟缓。取中间值即在两者之间折中，使每批梯度同时解释带限失真与标准发音。困难样本按损失高于段平均 1.2 倍筛选，并以 60% 困难加 40% 随机混合，保证缓冲既聚焦难例又保留分布覆盖。

#### 参数约束与混合折中

参数锚采用弹性权重巩固。重要性以绝对费雪估计，用累积绝对梯度均值替代平方形式，避免高方差电话梯度中瞬态伪影淹没真正重要的适配器参数。正则项为重要性加权的二次惩罚，约束当前参数偏离上一分段最优解的距离，强度由系数控制。论文测试 10、\(10^{2}\) 与 \(10^{3}\) 量级，发现 10 在适配与保护之间最均衡，更大取值会冻结优化而无法适应噪声电话域。重要性形式为 \(F_{i} = \frac{1}{N}\sum_{j=1}^{N} |\nabla_{\theta_{i}} \log P(y_{j}|x_{j})|\)，惩罚为 \(L_{EWC} = \frac{\lambda}{2}\sum_{i} F_{i}(\theta_{i} - \theta^{*}_{i})^{2}\)。

混合框架将两者相加，总损失为 \(L_{Total} = L_{ER} + L_{EWC}\)。前者提供声学适配的梯度，后者划定安全的优化区域。低秩空间与参数级惩罚叠加会形成瓶颈，策略 V5.1 目标词错误率为 34.66%，略逊于纯多域回放策略 V3.1 的 34.11%，但 Kathbath 遗忘最低，仅升至 14.15%。这说明数据锚直接校正分布，参数锚仅惩罚漂移而不理解新声学特征，两者分工不同。回放相当于在每批中混入干净朗读与历史困难电话，迫使模型兼顾两类声学，弹性惩罚则按重要性给每个低秩参数施加不同刚度。

### 主结果在目标提升与源域保持之间如何权衡

评测协议围绕 3 个划分展开。目标域为 Gram Vaani 官方 3 小时评测集，训练 103.2 小时切分为顺序分段模拟直播流。源域保持在 Kathbath 验证集 3,151 个样本，通用域为 FLEURS 印地语测试划分。所有数字为 3 个随机种子均值加减标准差，离线策略在全量数据训练 3 轮，流式策略每分段训练 3 轮，回放与弹性巩固共享秩 24 与缩放 48，保证比较公平。

下表提炼无语言模型时目标域与源域的关键对照，覆盖未适配基线、无约束上界与 4 种可实际运行的流式策略。目标列为 Gram Vaani 的 WER，源域列为 Kathbath 的绝对 WER 或相对基线的增量，均保留原文百分号精度。完整原文表格还含 CER 与 BERTScore，原文完整 Table 1（本精简表未列出）的其余指标以表后文字补充说明。

| 策略 | Gram Vaani 目标 WER | Kathbath 保持情况 |
| --- | --- | --- |
| 未适配 IndicWav2Vec 基线 | 41.72% | 11.60% |
| 完全微调上界 | 30.90% | 22.88% |
| 朴素持续 V1.1 | 35.02% | 5.81% 增量 |
| 多域回放 V3.1 | 34.11% | 54% 降低 |
| 参数正则 V4.5 | 34.55% | 4.76% 增量 |
| 混合 V5.1 | 34.66% | 14.15% (+2.55%) |

表中趋势显示全部持续策略将目标 WER 从 41.72% 拉低至 34.11% 至 35.02%，相对改善为 16.1% 至 18.2%，已接近离线 LoRA 上界的 34.62% 至 34.90%，但远未达到完全微调的 30.90%。代价集中在源域，朴素策略遗忘增加 5.81%，多域回放将其压缩 54%，混合进一步压至 14.15%。下图追踪目标域随累计训练小时的变化，横轴为累计小时，纵轴左侧为 WER，右侧为 BERTScore，可观察收敛速度差异。

[![原论文 Figure 1：Progression of WER and BERTScore on the target domain (Gram Vaani) over cumulative training hours…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-1.png)

*论文图 1：目标域随累计训练小时的 WER 下降与 BERTScore 上升过程及离线 LoRA 上界对照（原论文 Figure 1）。*

目标曲线呈先陡降后平坦的形态，前约 20 小时从近 39.50% 快速降至 36.00% 附近，随后在 34.00% 至 35.50% 之间缓慢爬行，存在约 34.00% 的软底。多域回放终点最低，混合略高，朴素中期曾更低但后期回升，弹性巩固波动最大。语义分基本同步词汇分上升，从约 87.00% 升至约 88.60%。源域遗忘曲线更能区分稳定性，下图横轴仍为累计小时，纵轴为 Kathbath 的 WER 与 BERTScore，可对比 4 条轨迹的分叉。

[![原论文 Figure 2：Catastrophic forgetting on the source domain (Kathbath): progression of WER and BERTScore as…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-2.png)

*论文图 2：源域 Kathbath 随适配推进的遗忘上升与语义保持下降过程及离线适配对照（原论文 Figure 2）。*

源域上朴素策略持续上漂至约 17.40%，弹性巩固至约 16.30%，而多域回放与混合仅升至约 14.20% 与 14.15%，BERTScore 也保持在 96.70% 以上，明显高于前两者。离线 LoRA 上界在最右侧高达 20.25% 至 21.11%，说明离线适配遗忘更重。FLEURS 趋势与此镜像，证实结论跨通用基准成立。需要强调本节均为自动指标，无人工听测，BERTScore 为神经代理，与临床关键错误的敏感性仍不足。

### 消融与语言模型点查如何证明声学瓶颈

正则强度消融显示系数选择决定成败。当系数为 103 及以上时惩罚主导梯度，低秩参数近乎冻结，无法适应电话噪声。当系数为 102 时仍偏保守，仅系数为 10 时在适配与保护间取得平衡。线性绝对费雪比平方形式更稳定，避免了高方差梯度放大。学习率预热对比中，10 步激进预热比 100 步保守预热更快走出上一分段的局部极小，且遗忘差异不足 0.05%，说明低秩适配可安全使用高初始学习率。

下表为语言模型点查，在基线、完全微调与多域回放上外挂领域 4 元语言模型，解码时辅助而不参与适配训练，以检验失配是否在声学层面。表格仅列 Gram Vaani 的 WER，原文完整 Table 2（本精简表未列出）还含 BERTScore，数值在正文另有说明。比较可在声学适配有无之间展开，观察语言模型的补偿限度。

| 模型组合 | Gram Vaani 结合语言模型后 WER |
| --- | --- |
| 未适配基线加语言模型 | 35.21% |
| 完全微调加语言模型 | 29.03% |
| 多域回放 V3.1 加语言模型 | 30.32% |

语言模型对所有模型均有增益，但不能替代声学适配。基线加语言模型仅至 35.21%，仍差于多域回放加语言模型的 30.32%，完全微调加语言模型达 29.03% 但遗忘代价最大。持续策略在流式约束下已接近离线水平，证实瓶颈在声学。下图为 Kathbath 上的稳定可塑轨迹，横轴向右为目标 WER 越低越好，纵轴向下为遗忘越低越好，右下为理想象限，曲线按分段均值绘制并标出首中末三点。

[![原论文 Figure 4：Stability-plasticity trajectories on Kathbath (source domain).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-4.png)

*论文图 4：Kathbath 稳定可塑权衡轨迹，横轴向右适配越好，纵轴向下保持越好（原论文 Figure 4）。*

轨迹显示多域回放在约 35.00% 目标处出现肘部，继续降低目标会带来不成比例的稳定性损失，但其曲线尚未平稳，仍有潜力。朴素与纯弹性巩固在相近目标处遗忘高出约 2 至 3 个百分点，混合最靠下但目标略逊。FLEURS 上的形态与此一致。下图进一步拆分回放的两种构成，横为分段序号，纵分列为三数据集的行列网格，蓝色为单域回放，红色为多域回放，阴影为 1 倍标准差，可判断通用锚的增量价值。

[![原论文 Figure 7：Metric progression for Experience Replay strategies (V2.1 and V3.1) across all evaluation datasets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2ef08d2a7305/figure-7.png)

*论文图 7：单域与多域回放在三数据集上 WER、CER 与 BERTScore 随分段的变化对比（原论文 Figure 7）。*

目标列上两者几乎重合，均从约 40.00% 降至约 34.20%，说明通用锚不损害可塑性。源域与通用域上红色明显更低，Kathbath 终点约 14.20% 对比约 15.00%，FLEURS 约 20.30% 对比约 21.10%，BERTScore 也更高。单域回放仅见目标历史，仍会偏离通用中心。弹性巩固单用时种子方差最大，目标标准差达 0.38%，Kathbath 达 1.04%，而回放类仅 0.02%，这对临床长期运行的可靠性至关重要。

### 假设边界、复现前提与工程选型建议

#### 指标边界与代理局限

指标仍是临床代理。词错误率与字错误率按字面匹配计分，会惩罚不改变含义的变音与书写差异，语义保真度虽捕捉语义相似却对否定、数值量级与剂量错误不敏感。论文明确尚无统一临床可用阈值，错误权重应区分人名与药量，但因缺乏疾病名标注无法评价实体精度，未来需设计医学概念加权指标并经部署与医生反馈验证。3 个随机种子上的均值加减标准差显示回放策略方差最小，多域回放目标词错误率波动仅为正负 0.02 个百分点，而纯参数正则波动达到正负 0.38 个百分点。

数据与监督假设存在边界。Gram Vaani 为乡村医疗与农业混合电话，虽保留 8 kHz 带宽与方言条件，但内容分布与真实临床对话仍有差异，收集真实临床电话需伦理审批与知情同意，超出本文范围。持续学习假设每段都有校对文本流，在人手不足的诊所可能稀疏或延迟，需要不确定性与半监督扩展。语言模型未参与训练循环，声学与语言协同尚未挖掘。学习率预热对比显示 10 步激进预热与 100 步保守预热的遗忘差异不足 0.05 个百分点，说明低秩适配可安全使用较高初始学习率。

声学瓶颈决定了上限形态。回放轨迹在目标词错误率 35% 附近出现明显拐点，继续压低目标误差需付出不成比例的稳定性代价，最终在 34% 附近形成软底。这与 8 kHz 电话和 16 kHz 模型期望之间的失配一致，单靠声学适配难以穿透。领域 4 元语言模型的抽查也佐证了这一点，未适配基线加语言模型仅达 35.21% ，多域回放加语言模型达 30.32% ，全量微调加语言模型为 29.03% ，说明语言模型无法替代声学适配。

#### 复现条件与选型含义

复现前提需如实核对。训练数据划分、超参数与硬件在附录有清单，附录给出每段 3 轮、有效批量 64 与最长 30.0 秒音频等设置，低秩秩数与放缩因子在回放、正则与混合之间保持一致以保证公平比较。但资源层面，原文未提供代码、权重与数据的公开下载链接，未说明许可与可运行版本，不应视为已公开，系统亦非开箱即用。硬件指消费级笔记本而非手机，高配为英特尔 i7-13700H 加 RTX 4050 ，每段约 25 分钟至 30 分钟，中配为英特尔 i5-12500H 加 RTX 3050 ，每段约 50 分钟至 60 分钟。

工程选型上，若目标是在驻留约束下尽快降低电话域错误，多域回放是首选，每段 300 个目标加 300 个通用的回放带来最佳可塑稳定比，目标词错误率达 34.11% ，Kathbath 仅升至 14.27% 。若更看重长期保持通用能力，可在回放上叠加系数为 10 的绝对费雪惩罚，以约 0.55 个百分点的目标损失换取最低遗忘，Kathbath 为 14.15% ，FLEURS 为 20.27% 。纯参数正则方差大，不建议单独部署。本研究无试听验证，选型应以自动指标与医生在环复核为准，不宜直接推断临床可用性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始电话 8 kHz，上采样至 16 kHz 后送入模型，平均样本时长 9.4 秒，最大截断 30.0 秒，卷积步长与帧率原文未披露，实时率与前瞻延迟原文未披露
- **训练与评测数据**：目标域 Gram Vaani 训练 103.2 小时，评测为官方 3 小时集，源域 Kathbath 验证集 3,151 个样本并取约 25,800 个训练样本作回放池，通用域 FLEURS 印地语测试划分，语种为乡村印地语
- **算力与训练耗时**：消费级笔记本高配 Intel i7-13700H 14 核加 NVIDIA RTX 4050，中配 Intel i5-12500H 12 核加 NVIDIA RTX 3050，单分段训练约 25 分钟至 30 分钟与 50 分钟至 60 分钟，3 轮每分段，3 个随机种子
- **核心超参数与配置**：优化器 AdamW，权重衰减 0.01，学习率预热 10 步，持续策略学习率 3×10-4，全量微调 1×10-4，有效批大小 64，LoRA 注入查询与值投影秩 24 缩放 48，弹性巩固强度 10，回放 300 加 300
- **推理速度与部署开销**：单分段训练时间如硬件项所示，参数更新仅限低秩适配器，解码实时率、延迟、吞吐与显存占用原文未披露
- **开源产物与协议状态**：原文未提供代码、权重与数据的公开下载链接，未说明许可与可运行版本，不应视为已公开
- **附录与补充材料要点**：附录给出超参数总表、分段适配循环与缓冲管理流程、笔记本硬件与耗时基准、Gram Vaani 分段特征、各策略随分段的 WER、CER 与 BERTScore 曲线

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.8/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：应用研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.6`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.6/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.6.pdf)
- DOI：`10.18653/v1/2026.aacl-long.6`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：多域回放将目标WER从41.72%降至34.11%，在三个种子均值下同时取得源域与通用域保持较优。

- 核心优势：设置全量微调与离线LoRA上界对照五种流式策略，并完成正则强度与预热消融及语言模型抽查以分离声学增益。

- 主要短板：以乡村医疗农业热线代理临床电话且WER与BERTScore对否定数值错误不敏感，无疾病名标注与临床验证。

- 主要短板：仅报告每分段近似训练耗时而无推理RTF延迟显存功耗实测，端侧指笔记本而非手机。

- 主要短板：经验回放混合比γ未披露具体数值，解码束宽与预处理等关键复现配置缺失较多。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
