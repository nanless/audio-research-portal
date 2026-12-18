---
title: "Skydive Duo: Bridge, Don't Swallow -- A Differentiable Latent Harness for Frozen-LM Multimodality and Full-Duplex Speech"
date: 2026-12-17
draft: false
tags: [全双工语音交互, 语音识别, 语音合成, Adapter, 多模态学习]
categories: [论文速递]
description: "Skydive Duo 用零初始化低秩桥把冻结语言主干接到语音、视觉与动作专家，在零文字漂移和共享双历史下取得 160 ms 全双工与跨专家增益，但依赖神经代理、特定基线条件和尚未确认公开可用的复现资源。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.27098"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结主干上的可微分语音桥接与全双工扩展"
paper_digest_original_title: "Skydive Duo: Bridge, Don't Swallow -- A Differentiable Latent Harness for Frozen-LM Multimodality and Full-Duplex Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.27098v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.27098v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.27098v1.pdf"
paper_digest_version_manifest_sha256: "894184bbd807cad9d5913d0ece10f9bebd8285e86de561c6601bcb94b9c5d5e0"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Skydive Duo 用零初始化低秩桥把冻结语言主干接到语音、视觉与动作专家，在零文字漂移和共享双历史下取得 160 ms 全双工与跨专家增益，但依赖神经代理、特定基线条件和尚未确认公开可用的复现资源。"
paper_digest_reader_sections: [{"heading":"连续信号接入冻结主干时的两个失配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"可微分低秩桥与一套主干四种因果历史","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒钟音频的张量流、码本环回与跨专家缓冲","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"损失加权、参数冻结与训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"冻结主干下的语音、全双工与跨专家结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界接口和码本容量的受控消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与工程代价","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qize Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ziteng Cui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yue Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Alex You"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haojun Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Duyu Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiarui Lu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yan Qin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenxuan Song"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Minghua He"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zetian Song"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuran Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jade Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bowen Ping"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyu Zhu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianming Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaofan Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ping Luo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zijian Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yi Zou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shuchang Zhou"}]
paper_digest_abstract_sha256: "7241c316cda478cb9624407d1ffb58452256ffa0577d68ab57c4a2106e720ace"
paper_digest_sidecars: {"citation.bib":{"sha256":"bdfa0aa072825c63ddcec8dd5bf86dff30cdace719260126117797bbc831ba22","url":"/audio-research-portal/client/papers/2026-12-17/2612-27098/citation.bib"},"citation.json":{"sha256":"dcb7b10f42d352f0776578730c05259a754571ece65e4579d50b45eb088cce25","url":"/audio-research-portal/client/papers/2026-12-17/2612-27098/citation.json"},"citation.ris":{"sha256":"27ceb71381ba883a206dad11cba0950b2ef6b4eaa25fe72b7486e3b948e684fc","url":"/audio-research-portal/client/papers/2026-12-17/2612-27098/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"375eea90dfb4385b6cb6721c21c03c14f8d060a453f4cdedac38da253d7031c8","url":"/audio-research-portal/client/papers/2026-12-17/2612-27098/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a58a1bb9ccbe44fb8e45e6a9c7410cdd3021a04f6278c34b929165fbba3486b6"
paper_digest_api_reader_plan_sha256: "851b75c6bde702214ba33c0680f1b2d62509056ddfec67424ab471bb7aebcc6e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7e89fd96d262fcd9409948eda2d609bc0fe1df1cec48064e423d110c14c1930c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2ac2bc18386b06cd79623dfbc6abdfcbde4636d087b1469e0bd047918c297d6c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "23fdf171c252551a7edc16749eee01da9f21ab24cb62110331057b8f78688200"
paper_digest_api_reader_author_count: 22
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7d59c4f3c48218e9d7d8a905b7e0b0b2622a1b7bbd1e47ae1f1a208e95537eaa"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结主干上的可微分语音桥接与全双工扩展

> 英文题目：*[Skydive Duo: Bridge, Don't Swallow -- A Differentiable Latent Harness for Frozen-LM Multimodality and Full-Duplex Speech](https://arxiv.org/abs/2612.27098v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 8.0/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.5/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Qize Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Ziteng Cui：机构信息未能从 arXiv PDF 文本可靠映射
- Yue Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Alex You：机构信息未能从 arXiv PDF 文本可靠映射
- Haojun Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Duyu Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Jiarui Lu：机构信息未能从 arXiv PDF 文本可靠映射
- Yan Qin：机构信息未能从 arXiv PDF 文本可靠映射
- Wenxuan Song：机构信息未能从 arXiv PDF 文本可靠映射
- Minghua He：机构信息未能从 arXiv PDF 文本可靠映射
- Zetian Song：机构信息未能从 arXiv PDF 文本可靠映射
- Yuran Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Jade Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Bowen Ping：机构信息未能从 arXiv PDF 文本可靠映射
- Zeyu Zhu：机构信息未能从 arXiv PDF 文本可靠映射
- Xianming Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Haoang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaofan Li：机构信息未能从 arXiv PDF 文本可靠映射
- Ping Luo：机构信息未能从 arXiv PDF 文本可靠映射
- Zijian Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Yi Zou：机构信息未能从 arXiv PDF 文本可靠映射
- Shuchang Zhou：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文研究如何把连续语音、视觉和动作流接到后训练大语言模型（LLM，执行离散词元建模与推理的主干）上，并支持持续聆听、静默推理、发话和用户插话并存的交互。直接吞入原始信号并更新主干可能破坏已有的推理先验；自动语音识别（ASR）→LLM→文本到语音（TTS）的中继链条切断端到端梯度，丢失副语言线索，而且受逐轮等待限制；复制听、说两套主干又会抬高适配参数量和部署成本。

**核心思路与方法：** Skydive Duo 将 100% 冻结的 LLM 作为稳定锚点，只为语音塔、视觉塔和桥接模块训练参数。CrossLink 用低秩瓶颈把一侧归一化隐状态注入冻结层的查询、键、值及前馈端口，利用冻结线性权重向输入反传梯度；零初始化的注入矩阵使桥接块初始等同于预训练主干。语音入口由因果流式编码器 AuT 提供步对齐表示，出口预测离散 DuoCodec 码元并反馈至下一时槽。全双工 Duo 则把同一冻结 LLM 和共享语音塔展开为四条流，各自保存因果历史，以 120 ms tick、24 ms 槽推进，并通过发声门控在插话时于一个槽内静音而不清除上下文。

**关键实验与核心代价：** 在冻结 27B 主干的多语言语音识别与情绪识别评测中，直接吞入原始波形的基线中文 CER 为 80.17%、英文 WER 为 82.26%、ESD 准确率（Acc）为 65.80%，Skydive Duo-27B 对应为 5.15%、3.85% 和 86.80%，前两项错误率更低、准确率更高。该配置的 TTS 往返 CER 为 4.96%、说话人相似度为 0.758，文本路径最大对数几率偏差为 0.0。12.5 Hz 快速配置将稳态解码提高到 4.30× 实时，却使 TTS CER 增至 11.42%、说话人相似度降至 0.709；313B 混合专家（MoE）主干的 TTS CER 为 4.77%，但中文与英文识别误差为 10.84% 和 22.54%。共享绑定使可训参数从 6.58B 降至 3.63B、单 GPU 峰值显存从 70.2 GB 降至 53.4 GB；在对称 Duo 上平均首声延迟由 Base Tied 的 185 ms 降至 160 ms。零文本适配过程中双工准确率由 63.4% 升至 67.7%，文本锚点负对数似然由 1.054 降至 0.941；视觉侧在零视觉 LoRA 条件下于 AVQA-921 达到 91.75%。

**适用边界与深读导览：** 上述结论成立的前提是冻结主干与桥接器官在原文规定的流式时槽和基准设置下配合：全双工以 120 ms tick、24 ms 槽锁步推进，所给证据中的语音合成主要用往返 CER、说话人相似度和基频方向等自动指标衡量，未见人工平均意见分（MOS）听测。低帧率快速配置已显示合成精度回落，跨主干规模也会改变识别误差。原文按 backbone-equivalent bridge parameters 口径给出的低于 1% 阈值仅描述桥接参数量，不能当作总可训参数占比；共享绑定后的可训参数为 3.63B，而冻结主干分别为 27B 与 313B，故不能据此断言不同配置下质量或参数总量不变。所谓零漂移也仅对应门控关闭时的文本路径最大对数几率偏差为 0.0，不能外推为所有配置下质量不变。视觉与动作结果仍限于特定离线或开环、受控条件，不能外推为完整机器人闭环执行；真实多人重叠、强噪声或混响、长时开放对话、许可证、训练语料与绝对部署成本也未由所给证据覆盖。后续深读可围绕 2-bit/8-bit 冻结量化在识别与合成间的权衡、零文本适配中的语言锚点稳定性、视觉—动作跨轨催化在真实闭环中的因果依赖，以及 Stage I 桥接更新比例与 Stage II 3.63B 可训参数的口径差异展开核查。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Skywalker-yqz/SkydiveDuo> — 链接不可用（HTTP 404）

- 模型相关资源：<https://huggingface.co/Skywalker0410/SkydiveDuo> — 暂时无法访问

- 演示资源：<https://skywalker-yqz.github.io/SkydiveDuo/> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 连续信号接入冻结主干时的两个失配

语音、音乐和音频系统一旦接入冻结的大语言模型（LLM），核心难点落在连续信号与语言主干之间的接口失配。直接让主干吞入波形或粗粒度离散标记，往往要把跨模态对齐压进主干权重，既耗费容量，也可能扰动后训练得到的推理行为；把自动语音识别（ASR）、文本到语音（TTS）首尾相接，虽然保护了权重，却把音色、韵律、重叠和毫秒级时机挤进一小段文字，并切断从声学损失到感知模块的梯度。

全双工对话把矛盾再推进一步。系统要同时听用户、在内部思考、决定何时发声并在被打断时改口；若为听和说各放一套主干，显存和适配成本近似翻倍。原文的切入点是两个结构事实：权重冻结的线性投影仍能把下游损失对输入激活的精确梯度反传，所以外接桥可在主干不改动的情况下训练；同一冻结 LLM 与语音塔可以服务不同因果历史，只要把各自的键值（KV）缓存与循环状态隔开，不复制主干参数。输入因此是连续语音和两条说话人通道，输出是离散语音码、门控与最终波形；核心任务是搭出可微、低秩、保持文字通路稳定的接口。

这也是所谓“桥接” 的技术含义：在冻结锚点外生长可训练专家器官，用可微的层间隐状态传递语义，避免把全部模态吞入主干或经由文本串接。语义路由直接发生在层间隐状态，省去先把音频检索成参考文本再融合的步骤。后续需要检查的是：当中间文字被完全静音时，连续隐状态能否独立承担语义路由，以及这种能力要付出多少可训练参数、显存和时延。

### 可微分低秩桥与一套主干四种因果历史

Skydive Duo 按三阶段把一个冻结语言主干变成可拼接的多模态底座。第一阶段是语音混合专家（MoE）式并行结构：因果音频编码器（AuT）与轻量语音塔 S 并行于冻结 LLM L，通过逐层低秩加法桥 CrossLink 交换状态，顶部预测 DuoCodec 离散语音标记；第二阶段把同一个冻结 LLM 和一个共享语音塔展开成两条互不串缓存的历史，形成 S1、L1、L2、S2 4 条同步流；第三阶段把同一桥接思想扩展到冻结语音专家、视觉流、视频扩散模型与动作策略之间，具体包括共享视觉塔、27B 语言中心，以及冻结 Wan2.1 与视觉-语言-动作（VLA）策略 π0.5 之间的隐状态缓冲。

下面的原图概括 4 流全双工结构、中心可微分 CrossLink 与右侧多基准比较；读图时先看左右三块的条件，再读数值。

![原论文 Figure 1：Skydive Duo. Differentiable CrossLink bridges (center) wire specialist organs onto frozen…](/audio-research-portal/images/papers/2612.27098/figure-1-249096519e369305.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：Skydive Duo 全双工四流、可微分 CrossLink 桥与多指标概览（原论文 Figure 1）。*

原图左侧沿时间轴排列聆听 S1、思考 L1、门控 L2 与发声 S2，并标出 160 ms 首次出声及中途打断转向；中心显示冻结的 27B/313B 语言主干经 CrossLink 连接语音 S、视觉 V 与扩散/策略器官，并标注低于 1% 更新与零漂移；右侧顶部横向柱状图明确写出语音到语音（S2S）困惑度在 130B 基线上为 5.58、Duo 为 4.04，雷达图混合多个方向不同的指标轴，解读时以各轴条件与读数为准，多边形面积和单一顶点只作辅助。

桥的三个约束是：保持冻结权重不变；新增矩阵以零初始化开始，使初始函数等同原主干；纯文本输入时关掉语音到语言的加性残差，令文字通路逐位保持不变。对生成侧，DuoCodec 把每个 24 ms 槽或 80 ms 组合步分解为相位不敏感的目标，再交给流式声码器，避免自回归状态直接回归对相位高度敏感的波形。冻结主干在此扮演语义锚点和梯度通道，外部桥与语音塔承担感知、量化和波形重建。

### 一秒钟音频的张量流、码本环回与跨专家缓冲

#### 从 16 kHz 输入到 1 秒的完整块

取 1 秒、16 kHz 音频，输入共 16,000 个采样点。AuT 每 1,920 个采样点（120 ms）处理一个因果块，1 秒可覆盖 8 个完整块即 15,360 个采样点，余下 640 个采样点依赖后续数据流；补零或截断规则原文未披露。每个完整块经 24 层 AuT 得到 1 帧 2,048 维声学表示送入 S1；语音塔 S 的宽度为 \(d_S=1,536\)，冻结语言主干 L 有 64 层、宽度 \(d_L=5,120\)。

在每一层先做归一化，得到目标主干状态 \(n_L\) 与语音状态 \(n_S\)。一个共享下投影 \(A\in\mathbb{R}^{64\times1,536}\) 把 \(n_S\) 压到 64 维瓶颈，再用三组上投影 \(B_q\)、\(B_k\)、\(B_v\) 生成增量，分别加到冻结 LLM 的查询、键、值投影上；前馈端口和门控循环端口另有同构注入，反向 L 到 S 也有桥，且还有秩 16 的文字门控残差。这样每个块只付线性投影代价，省去跨塔的 \(T\times T\) 注意力矩阵。

冻结的投影矩阵 \(W_q\)、\(W_k\)、\(W_v\) 跳过权重梯度累计，同时对输入激活执行精确的雅可比转置，把损失梯度送回 \(n_L\)、64 维瓶颈 \(A n_S\)、各上投影矩阵以及语音塔。若把语音到主干的乘子 \(\mu\) 在纯文本预填与生成时置为 0，增量恒等消失，原文字通路输出逐位不变；初始化时所有目标注入矩阵 \(B\) 为 0，因此桥接模型一开始就等价于未改动的冻结主干。这里的反向传播发生在训练时的损失梯度方向；推理时从槽 \(t\) 向 \(t+1\) 的自回归环回属于另一过程。

#### 24 ms 槽、41.7 Hz 码流与反馈

顶部把主干末层归一化状态与语音塔末层状态拼接成长度 6,656 的向量（5,120+1,536），预测 DuoCodec 的 5,120 项词表：0 到 1,023 是 1,024 个粗语义码，1,024 到 5,119 是 4,096 个细声学码。41.7 Hz 方案每个 24 ms 槽输出 1 个码，每个 120 ms 锁步块含 5 个槽，固定顺序是先 2 个语义槽、再 3 个声学槽，因此 8 个完整块给出 16 个语义码与 24 个声学码共 40 个码；1 秒余数对应的下一块尚未闭合。每个已确定码与相位嵌入一起回灌到下一槽的 S 与 L，推理时驱动流式声码器并产生 24 kHz 单声道输出。

12.5 Hz 方案把每个 80 ms 帧压成两个细粒度声学码，取值 0 到 4,095：顶部拼接态先预测第一码，再由一个以该码为条件的轻量循环深度头预测第二码。它减少码槽数并提高稳态速度，识别与说话人相似度则存在代价，具体数值留到实验部分核对。

#### 四条状态隔离流与 120 ms 锁步

全双工时，S1 接收实时用户音频，L1 保存聆听与内部思考历史，L2 负责回应规划和发声门控，S2 合成流式 DuoCodec 码。四者严格共享冻结 LLM 和语音塔权重，同时各自持有独立的 KV 与循环缓存；L1 与 L2 之间用双向秩 128 的对称投影交换混合器和前馈状态。系统每 120 ms 推进一个包含 5 个 24 ms 槽的锁步块，L2 在每块第 0 槽计算发声概率 \(g_t=\sigma(w_g^\top h_{L2,t})\)：处于聆听、静默思考、工具调用或用户打断时把 \(g_t\) 置 0，使 S2 在一个槽内静音，同时保留 L1、L2 的缓存，门重开后继续。

流式门控使用开启阈值 0.55 与保持阈值 0.35；原文只给出阈值数值，等于阈值时的动作需按原文缺失处理，复现时保持该比较细节为未指定。静音块仍向前推进所有因果状态，并向 S2 喂入学习到的静默控制嵌入；有效块才输出 5 个外部码。额外前瞻窗口或缓存长度在原文未披露；目前可确认的是 AuT、槽更新和门控都按上述因果时钟执行。

#### 跨到视觉与扩散-策略器官的缓冲

第三阶段扩展到不同步的码槽。多轨视觉中，线性投影把空间标记从 5,120 维投到 1,536 维，共享视觉塔 V 用块对角因果掩码把分割流 VSeg 与深度流 VDepth 隔开，冻结 LLM 读取交织序列，视觉 LoRA 为 0。视频扩散与动作策略则使用 18 层、宽 512 的隐状态缓冲，约 128,800,000 个参数。Wan2.1 先用四步冻结前向推演得到 9 个时空潜帧（对应 33 个视频帧），空间平均池化成 336 个、宽 512 的未来世界标记；每个动作去噪块读取当前动作专家状态，以二值有效性掩码关注这些标记，再经零初始化写回端口注入冻结动作专家。推理是 10 步、从流时间 \(\tau=1\) 向 0 的欧拉积分，与训练期的梯度反传方向不同。世界桥开与关两种速度预测再按引导尺度 1.5 组合，形成无分类器引导。

### 损失加权、参数冻结与训练配置

参数边界在三个规模上都很清楚：语言主干、Wan2.1 视频扩散模型与 π0.5 动作策略保持 100% 冻结；可训练的是逐层 CrossLink 的瓶颈与上投影、发声门控、缓冲读写以及相关专家塔。原文把 AuT 与语音塔列在桥接器官一侧，其内部各层更新范围未逐层列出；因此可确认的是语言与后续视频、策略锚点零权重更新，“冻结主干” 这一表述仅指这些锚点。

全双工目标对每个时间槽累加三部分：目标发声指示 \(y_{g,t}\in\{0,1\}\) 乘上给定 L2 与 S2 状态时目标码 \(c_t\) 的码负对数似然，加上发声门控 \(g_t\) 与 \(y_{g,t}\) 的二元交叉熵权重 \(\lambda_g\)，再加可选的文字与内部推理监督 \(\lambda_{txt}L_{txt}(t)\)。当 \(\lambda_{txt}=0\) 时只优化有效段语音码与门控，可在原始双轨音频上做纯语音到语音适配，文字目标省略。训练时两条说话人通道以 50% 概率随机互换，以匹配两段历史共享权重的对称性。

优化使用 AdamW，\(\beta_1=0.9\)、\(\beta_2=0.95\)、\(\epsilon=10^{-8}\)，前向与反向用 BF16，可训练桥与塔保留 FP32 主权重；峰学习率对 CrossLink、发声门控与隐缓冲为 \(1.0\times10^{-4}\)，边界微调为 \(1.0\times10^{-5}\)，先线性预热再余弦降到峰值 10%，权重衰减 0.01 到 0.10，全局 \(L_2\) 梯度范数裁剪到 1.0。所有目标注入上投影与写回矩阵零初始化；发声门边界（\(y_{g,t}\ne y_{g,t-1}\)）和静默内部推理段分别乘 6 与 4 的损失权重。

扩散-策略桥训练中对世界与动作端口做 0.10 到 0.35 的随机条件丢弃，使同一检查点支持无引导与引导尺度 1.5 的推理；每轮前向仍冻结全部锚点，只更新缓冲和零初始化回写端口。训练数据集规模、GPU/TPU 型号与总训练耗时原文未披露；完整随机种子和分阶段更新表亦未给出，复现报告需保留这些空缺。

### 冻结主干下的语音、全双工与跨专家结果

评测先分清对象与口径。统一语音部分把桥接语音塔接到 100% 冻结的 27B 稠密与混合层架构主干和 313B-MoE（16.0B 活动参数）上，报告 17 个子集的多语种和中英语音识别、ESD 双语情绪、带口吃的口语工具调用及可控合成；字符语言用字符错误率（CER）、字母语言用词错误率（WER），合成用独立 Whisper 回译的严格 CER、CAM++ 提取的说话人相似度（SIM）、零参考基频（F0）方向与稳态速度。这里采用神经代理与回译指标，人工听测的 MOS 未纳入；这些指标用于比较模型输出，听众测试属于另一类评估。全双工另报 RTF、首次可闻延迟、打断转向和多说话人重叠 F1，RTF < 1.0 才定义为快于实时，等于 1.0 时按边界不满足该判定；首次可闻延迟按用户回合完成到首个均方根（RMS）幅度严格大于 0.003 的合成帧计算。

#### 统一语音、码率与速度取舍

表 1 口径下，冻结主干下仍能获得双向语音能力。Skydive Duo-27B 在 41.7 Hz 下报告 5.15% 中文 CER、3.85% 英文 WER、ESD 86.80%、严格回译 CER 4.96%、SIM 0.758，而最大对数几率偏差为 0.0；即文字路径逐位不变，识别、情绪与合成却由外接桥获得。把码槽降到 12.5 Hz 的 Fast 配置将稳态速度提高到 4.30 倍实时，中文 CER 升到 5.97%、英文 WER 升到 5.72%、SIM 降到 0.709，ESD 准确率则升到 88.20%。

规模并不单调带来所有指标收益。同一冻结方案扩到 313B-MoE 后，严格回译 CER 改善到 4.77%、SIM 0.759，中文 CER 为 10.84%、英文 WER 为 22.54%，低于 27B 配置，情绪项留空；表内结果未呈现规模增大带来全面收益的单调关系，具体原因未在表内拆出。作为对照，把原始波形直接吞入 27B 会到 80.17% 中文 CER、82.26% 英文 WER、ESD 65.80%，合成 CER 12.99%，说明边界接口缺位时冻结主干难以承担语音。所有配置的最大对数几率偏差仍为 0.0；零漂移验证的是文字探测保持，声学指标另有优劣。

量化侧，附录在冻结主干 2-bit 与 8-bit 配置下报告 27B-Fast 稳态速度分别为 4.30 倍与 3.01 倍实时，字错误率仅有小幅差别；不同子集和语种差异远大于平均值。所有子集的合并方式在原文未给出，包括按样本、按字符或词频、按子集宏平均；总 CER/WER 与分项表因此分列引用。情绪表同时给总体准确率与宏平均 F1，例如 Fast 为 88.20% 与 87.57%，两者各自报告。

#### 全双工共享、时延与零文字适配

表 3 的全双工资源对照显示，把原本分开的听、说 4 流改为共享一个冻结 LLM 与一个共享语音塔后，可训练双工参数从 6.58B 降到 3.63B，减少 44.7%；单设备峰值显存从 70.2 GB 降到 53.4 GB，减少 16.8 GB。平均首次可闻延迟从 185 ms 降到 160 ms，p50 从 170 ms 降到 135 ms；中途打断转向都为 100.0%，重叠 F1 从 0.563 升到 0.632。在线服务 RTF 为 0.822 到 0.896，仍在 120 ms 时钟预算内；单会话张量并行从 1 路增到 8 路时，内核 RTF 从 0.896 降到 0.395。

无文字监督适配的结果随步数呈现出局部起伏。把 \(\lambda_{txt}=0\) 后，从第 0 到第 100、再第 200 步，双工 NLL/准确率由 1.789/63.4% 改善到 1.698/66.4% 与 1.658/67.7%，打断门控 F1 由 0.909 升到 0.949 与 0.957，口语问答准确率由 54.9% 到 59.2% 与 59.5%。第 200 步的口语问答 NLL 从第 100 步的 1.838 微升到 1.839，文字锚点 NLL/准确率也在第 100 步达到 0.917/74.7% 后回到 0.941/73.8%。冻结文字通路保持稳定，而检查点选择仍有取舍，第 200 步的表现与第 100 步各有高低。

#### 连续隐桥跨越语言与语音专家

为核查连续隐状态能否独立承载语义，原文在关闭 L1 文本头、严格输出 0 个文字标记的条件下做配对干预：保留 L1 到 L2 的桥可以回答未见口语算术与事实问题，切断该桥则退化为离题模板；依赖中间文字的级联在这种条件下失效。该干预显示连续桥可承担独立语义通路，超出附着于已生成文字旁的残差作用。“0 文字” 测试的样本数与置信区间原文未给，复现时按干预方向核对，稳健性量化留待补充。

跨专家对照把冻结的 27B 语言主干与冻结的 3B EditX 语音专家相连，活动规模为 30B；与 130B 的单体 Chimera-130B 比较时，需保留后者的适配条件：它是在 5,120 码 DuoCodec 上做统一语音编辑适配，多轮对话微调环节省略。下面先按 Finding 3 的连续原句列出两项核心对照。

| 对照项 | 原文报告（Duo 对 Chimera-130B） |
| --- | --- |
| 多轮对话 | 4.04 对 5.58，联合困惑度 |
| 零文本延续 | 5.52 对 10.39，困惑度 |

这两个对照分别对应联合多轮语音到语音困惑度与零文本延续困惑度，数值越低越好；它们来自 Finding 3，主要表格另有规划、音频分项及 Oracle 条件结果，本表两行只作核心摘录。

原文主表进一步给出：Duo 的回应规划 PPL 为 5.44、音频 PPL 3.49、联合多轮 PPL 4.04；Chimera-130B 直接语音到语音的联合值为 5.58，文字链式思考版的规划 PPL 为 129.02、音频 PPL 3.41、联合 5.63。规划漂移解释联合差距，Duo 的音频项 3.49 略高于链式思考版的 3.41，分项表现各有高低。

零文本项中，Duo 分别报 5.52、8.96、8.47、5.16，优于 EditX-3B 的 7.42、11.63、9.79、5.97，也优于直接版 Chimera 的 10.39、17.66、12.88、7.17。若给 Chimera 加 Oracle 说话人嵌入（理论上限），对应四项变为 5.28、11.93、10.01、4.80，其中 5.28 与 4.80 分别低于 Duo 的 5.52 与 5.16；因此“四项全部领先” 对应无 Oracle 条件，引用时需同时列出该上限行。

情绪迁移的细分表用于检查此前的总体增益是否集中在单一情绪；每个数据格都以斜线连接两个目标情绪，顺序见首列。

| (b) Cross-Utterance 7-Emotion PPL (↓) Target Emotion | EditX -3B | Duo (Ours) |
| --- | --- | --- |
| Neutral / Sad | 4.33 / 4.35 | 4.08 / 4.08 |
| Angry / Happy | 4.55 / 4.65 | 4.24 / 4.33 |
| Surprised / Fearful | 4.74 / 4.88 | 4.34 / 4.51 |
| Disgusted / All-140 | 5.07 / 4.65 | 4.66 / 4.32 |

在保留的 4 行里，每个成对情绪值上 Duo 都低于 EditX-3B，且聚合列 All-140 也从 5.07/4.65 降到 4.66/4.32；这只覆盖该表所列七情绪与聚合项上的困惑度，Chimera 直接对照、人工听测与方差不在该表范围。

口语工具调用另有输入路由对照，下列只选“工具调用尝试”、“严格参数准确率” 和整任务通过率三项，三列依次为在线 ASR、音频历史与直接音频；原文注明所有工具测试都不回填真实转写。

| (a) FDB-v3 Tool-Use Stages (27B-Fast, % ↑) Evaluation Metric | Online ASR | Audio Hist. | Direct Audio |
| --- | --- | --- | --- |
| Tool Invocation Attempt | 99.00% | 97.00% | 100.00% |
| Strict Argument Acc | 74.54% | 75.26% | 70.78% |
| Whole-Task Pass Rate | 55.00% | 49.00% | 35.00% |

直接音频列的工具调用尝试率达到 100.00%，高于在线 ASR 的 99.00% 与音频历史的 97.00%，严格参数准确率 70.78% 低于另两列的 74.54% 与 75.26%，整任务通过率仅 35.00%，也低于 55.00% 与 49.00%。这说明“发起调用” 比例与成功比例是两种口径；后两项的分母与错误传播不同，判优需结合后两项。置信区间或每类口吃样本数原文未给。

桥接还扩到非语音锚点。把共享视觉塔与语音塔接到冻结 27B 主干且视觉 LoRA 为 0 时，AVQA-921 达 91.75%，冻结盲基线为 84.80%，带视觉 LoRA 的对照为 91.86%，因此零 LoRA 略低于带适配器版本但节省 34,600,000 个适配参数。多轨分割与深度实验中，只给深度轨文字监督时零样本分割字幕从 0.00 升到 0.65 F1。冻结 Wan2.1 与冻结 π0.5 之间用约 128,800,000 个参数的缓冲时，世界桥静音的动作均方误差是 0.1068，基本桥接为 0.0930，加无分类器引导为 0.0908，相对静音下降约 15.0%，未来帧 PSNR 为 25.68 dB；这是离线开环轨迹与想象帧结果，与机器人闭环成功率属于不同评测。

### 边界接口和码本容量的受控消融

消融主要隔离两件事：边界表示是否尊重相位，以及码本深度是否买回控制精度。输出头比较从同一 27B 检查点做匹配的 800 步适配；这些均为合成接口代理指标，人工听测未纳入。

#### 因果感知与相位不变输出

去掉因果 AuT、直接把单域或多域原始波形送给语音塔，在固定交错 DuoCodec 输出头下，中文/英文错误率分别恶化为 264.64%/95.94% 与 80.17%/82.26%，ESD 准确率降到 9.20% 与 65.80%，口语工具任务通过率降到 2.0% 与 15.0%；恢复因果 AuT 后为 5.15%/3.85%、86.80% 与 56.0%。单域与多域直接波形对照显示，关键因素是低秩桥需要承担高频相位方差。

生成边界同样分化。匹配 800 步后，直接线性波形头、直接复数逆短时傅里叶变换头、流匹配波形头与流匹配复数短时傅里叶变换头在压力合成上分别报 100.00%、98.58%、101.42%、100.00% 严格 CER，说话人相似度为 −0.083、−0.024、−0.053、−0.001；这四个头的严格 CER 落在 98.58%–101.42%，原文扩展到八头时另含因果卷积波形头的 119.91%，八头范围为 98.58%–119.91%。增加参数或迭代去噪后，相位敏感回归仍表现为崩溃。相位不变的离散目标明显收敛，分组 5 码深度头为 42.18% CER 与 0.703 SIM，交错 DuoCodec 头进一步到 29.38% 与 0.693；后者 SIM 略低于分组深度头，二者各有取舍。

#### 残差码本深度与理论下界

因果码本还用于连续控制参数重建，下面选看未量化 Oracle（理论上限）与不同残差向量量化（RVQ）阶数；第一列是量化器，第二列是控制平均绝对误差（MAE），第三列是中文/英文错误率。

| (b) Residual Codebook Capacity Quantizer | Control MAE ↓ | ZH / EN Err ↓ |
| --- | --- | --- |
| Unquantized Oracle | 0.0000 | 22.4% / 28.5% |
| RVQ-4 (4×1024) | 0.0542 | 74.4% / 96.6% |
| RVQ-8 (8×1024) | 0.0339 | 53.9% / 57.7% |
| RVQ-16 (16×1024) | 0.0184 | 38.5% / 33.8% |
| RVQ-32 (32×1024) | 0.0076 | 37.7% / 42.5% |

所选行里，量化档的 MAE 从 RVQ-4 的 0.0542 降到 RVQ-8 的 0.0339、RVQ-16 的 0.0184 与 RVQ-32 的 0.0076，接近未量化 Oracle（理论上限）的 0.0000；中文错误率在 RVQ-16 到 RVQ-32 从 38.5% 降到 37.7%，英文从 33.8% 回升到 42.5%。因此深度增加对重构误差单调有利，两种语言错误率则各有波动；Oracle 的 22.4%/28.5% 作为数值下界供参照，实际系统需另行比较。

### 适用边界、复现前提与工程代价

#### 证据范围与统计口径

证据边界首先在评测代理。合成用 Whisper 回译 CER 与 CAM++ 相似度，情绪用分类指标，文字与音频规划用 PPL；这些指标用于捕捉错词和说话人漂移，人耳对韵律、自然度与情感恰当性的判断属于另一层评估。人工听测规模、置信区间、显著性检验和方差报告在原文未提供，整体表与分项表的汇总方式亦未说明；单点差值因此按描述性结果引用。

基线条件存在差异。Chimera-130B 的多轮对话微调环节省略；带 Oracle 说话人嵌入时，它在部分零文本项上低于 Duo，因此“超过 130B” 对应明确的比较条件。表 1 中 313B-MoE 的识别误差高于 27B，码槽从 41.7 Hz 降到 12.5 Hz 则体现速度与误差取舍，规模与压缩率需分开评估。TTS 分项共 48 条提示，其中长文本 24、中英混说 8、表达性对话 12、多音字 4，全部自然结束为 48/48；该样本量覆盖范围有限，口音与噪声环境需另行扩展。

视觉与动作结果更靠前。AVQA 与 BDD100K 实验展示零视觉 LoRA 催化，动作策略仅在 LIBERO 上计算离线开环轨迹误差与未来帧 PSNR；闭环机械臂执行、碰撞率和恢复率属于后续验证，开环改善与部署机器人收益应分开表述。原文的“可生长器官” 和“锚定下一器官预测” 作为假设与路线图提出，自动器官搜索系统尚待训练。

#### 复现状态、参数口径与部署代价

复现资源方面，论文给出项目页、代码与模型链接，但当前无法确认这些页面可达。这里需区分链接是否提供、权重是否实际可取得与系统能否直接运行 3 种状态：论文提供了链接，代码与模型链接当前不可用或尚未确认公开可用，后两种状态仍未得到确认。训练集规模、语种构成、GPU/TPU 型号、总步数、耗时与完整随机种子在原文未披露。仅凭正文完成 27B/313B 预训练锚点、3B EditX 语音专家与 Wan2.1、π0.5 的组合复现仍需补充材料。

参数口径也需要先对齐。原文同时写“低于 1% 更新” 与全双工可训练 3.63B、共享语音塔 2.56B、27B 主干；可见材料对百分比分母的说明仍未展开，包括是否只算 CrossLink 桥、是否排除共享语音塔，单流与双流的统计范围也有待统一。若按原文展示的 3.63B 与 27B 直接比较，字面结果高于 1%，原文如此报告并保留这一算术出入，原因未解释。复现报告宜分别列出冻结主干、桥接矩阵、语音塔与全双工新增参数。

工程上，0.822 到 0.896 的服务 RTF 已接近 120 ms 块预算，1.0 是快于实时判定边界；扩展并发时 8 路张量并行可到 0.395，同时需要多路并行资源。单设备峰值显存仍为 53.4 GB，可训练双工参数为 3.63B，属于需要计入的开销。160 ms 是均值、135 ms 是 p50，定义从用户回合完成到超过 RMS 0.003 的首帧；这一指标与一个 24 ms 槽内静音打断属于不同量，网络传输和服务器排队等外部延迟另计。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入由 AuT 以 16 kHz、每 1,920 个采样点即 120 ms 的因果块处理；DuoCodec 输出面向 24 kHz 单声道，基础槽 24 ms、5 槽组成 120 ms 锁步，满载 41.7 Hz 或高速 12.5 Hz/80 ms。实时条件为 RTF &lt; 1.0，等于 1.0 不属于该判定。首次可闻从用户回合完成计至首个 RMS 幅度严格大于 0.003 的合成帧，均值 160 ms、p50 135 ms。原文未披露额外前瞻长度。
- **训练与评测数据**：原文仅称全双工阶段使用大规模自然双轨对话做毫秒锁步训练，未披露样本量、时长与语种构成；评测涉及 AISHELL-1、FLEURS、Common Voice、LibriSpeech、MLS、KeSpeech、ESD、Full-Duplex-Bench-v3、EmoVoice-7、AVQA-921、BDD100K 与 LIBERO。受控输出头消融另称从同一 27B 检查点训练 800 次更新。
- **算力与训练耗时**：原文未披露训练用 GPU/TPU 型号、数量与总耗时；报告单设备峰值显存 70.2 GB 与 53.4 GB、单会话张量并行从 1 路扩到 8 路及批处理 RTF，并给出受控输出头 800 次更新和全双工第 100、200 步检查点。
- **核心超参数与配置**：优化器 AdamW，β1=0.9、β2=0.95、ε=0.00000001；BF16 前向与反向、FP32 主权重；主峰学习率 0.0001（CrossLink、发声门控、隐缓冲），边界微调 0.00001，线性预热后余弦降至峰值 10%；权重衰减 0.01–0.10（范数与门控为 0），全局梯度范数裁剪 1.0。CrossLink 瓶颈秩 64，L1 与 L2 交换秩 128；DuoCodec 5,120 码=1,024 语义 +4,096 声学。双通道交换概率 50%，发声边沿权 6 倍，静默推理权 4 倍；条件丢弃 0.10–0.35，引导尺度 1.5。
- **推理速度与部署开销**：全双工共享后可训练双工参数 3.63B，未共享为 6.58B；单设备峰值显存 53.4 GB，未共享为 70.2 GB。平均首次可闻 160 ms、p50 135 ms；在线服务 RTF 0.822–0.896，8 路张量并行内核 0.395；统一语音任务稳态解码最高 4.30 倍实时（2-bit 高速配置）。上述时延与 RTF 为原文报告条件，不含网络排队。
- **开源产物与协议状态**：论文给出项目页、代码与模型链接，但当前无法确认这些页面可达；代码与模型链接当前不可用或尚未确认公开可用。链接是否提供、权重是否实际可取得与系统能否直接运行需分别判断，现有证据未确认后两项。
- **附录与补充材料要点**：所给材料含附录：冻结 27B 主干 64 层、宽度 5,120，并行语音塔宽度 1,536，AuT 为 24 层并每 120 ms 给出一帧 2,048 维特征；CrossLink 瓶颈秩 64，L1 与 L2 交换秩 128；DuoCodec 词表 5,120，含 1,024 个语义码和 4,096 个声学码；发声门控阈值为 0.55 与 0.35，但原文未给比较符及等值动作；附录还列优化、评估、冻结量化、视觉多轨与扩散-策略隐缓冲细节。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.27098v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：27B 标准配置相对原始波形吞入把中文 CER 从 80.17% 降至 5.15%、英文 WER 从 82.26% 降至 3.85%，TTS 往返 CER 从 12.99% 降至 4.96%，并报告 1.14×稳态速度。

- 核心优势：固定输出头的入口消融支持因果 AuT 感知边界，加入后中文/英文识别误差和 FDB-v3 压力测试通过率均出现大幅改善。

- 核心优势：权重共享配对显示可训参数由 6.58B 降至 3.63B、单 GPU 峰值显存由 70.2 GB 降至 53.4 GB，对称 Duo 报告首声均值 160 ms 与 RTF 0.82。

- 主要短板：313B-MoE 虽将 TTS CER 降至 4.77%、SIM 升至 0.759，但中文 CER 与英文 WER 分别为 10.84% 和 22.54%，明显劣于 27B；快速配置以 4.30×速度换取 TTS CER 11.42% 和 SIM 0.709，ESD 还存在 Angry、Happy、Sad 逐类下降，故非全指标最优。

- 主要短板：语音合成仅以往返 CER、说话人相似度和 F0 等自动指标为主要证据，未给人工 MOS、盲听人数、置信区间或统计检验，自动度量不能替代人类听感判断。

- 主要短板：Stage III 视觉与动作仅给离线或开环指标，动作 MSE 改善对照为消隐世界桥而非全部无引导条件，BDD100K 深度和 mIoU 也未一致显著改善，不能外推真实机器人闭环执行。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
