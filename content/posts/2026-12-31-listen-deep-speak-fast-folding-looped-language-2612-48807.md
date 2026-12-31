---
title: "Listen Deep, Speak Fast: Folding Looped Language Models for Full-Duplex Spoken Dialogue"
date: 2026-12-31
draft: false
tags: [全双工语音交互, 音频推理, LoRA, 高效推理, 实时处理]
categories: [论文速递]
description: "DuplexLoop 针对全双工语音中聆听并行、说话串行的环路成本不对称，保留四环深听与首词元，用 Fold-LoRA 把后续生成压成一至两环，并以融合回放修补跨轮键值状态；受控实验显示单环约 4 倍逐词元加速、双环把域内推理与四环的差距压到 0.4 个百分点以内，代价包括固定 1.0 s 分块的响应底座、部分规模与指标回退，以及尚未验证的泛化和人工听感。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.48807"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "深听与折叠快说：DuplexLoop 如何支撑全双工语音推理"
paper_digest_original_title: "Listen Deep, Speak Fast: Folding Looped Language Models for Full-Duplex Spoken Dialogue"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.48807v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.48807v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.48807v1.pdf"
paper_digest_version_manifest_sha256: "905ddec85b5c5ddb6e80f6b268bdd613e7eec9788f6693bd12d8c42204130200"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DuplexLoop 针对全双工语音中聆听并行、说话串行的环路成本不对称，保留四环深听与首词元，用 Fold-LoRA 把后续生成压成一至两环，并以融合回放修补跨轮键值状态；受控实验显示单环约 4 倍逐词元加速、双环把域内推理与四环的差距压到 0.4 个百分点以内，代价包括固定 1.0 s 分块的响应底座、部分规模与指标回退，以及尚未验证的泛化和人工听感。"
paper_digest_reader_sections: [{"heading":"多环深听的收益为何被逐词元说话拖慢","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"深听四环、折叠说与边界融合回放","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Fold-LoRA 与旋转位置前的查询适配如何弥合错位","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、对齐损失与前向计算顺序","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主对照显示的速度边界与外推条件","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"深音频键值、融合回放与缓存误差怎样被隔离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、评测缺口与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["City University of Hong Kong"],"name":"Shuxin Zhuang"},{"affiliations":["Independent Researcher"],"name":"Wenpeng Zhang"},{"affiliations":["Jilin University"],"name":"Changyi Ma"},{"affiliations":["Hong Kong University of Science and Technology"],"name":"Runsheng Yu"}]
paper_digest_abstract_sha256: "8892d57353e974e71afe614eb19bc82389f5ce83c365245d9b7532416c94e4e5"
paper_digest_sidecars: {"citation.bib":{"sha256":"61dd1c6147a37a8987eb1f566a19050eb042754f972a16273d1e59c6db75e556","url":"/audio-research-portal/client/papers/2026-12-31/2612-48807/citation.bib"},"citation.json":{"sha256":"18f66fea43ac50a32944c1ff5166e57a2950071b8460a92e3d133da1c497be4c","url":"/audio-research-portal/client/papers/2026-12-31/2612-48807/citation.json"},"citation.ris":{"sha256":"bd22f6d8785a3ff38c5cdef4740ac51975d621ef90cbfbcf781a87b3145d0a2c","url":"/audio-research-portal/client/papers/2026-12-31/2612-48807/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c38f8c8064463f4df945105983118092222c1534dea8f8fae667c93c9f6ac5e7","url":"/audio-research-portal/client/papers/2026-12-31/2612-48807/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0ba105ec19a6176e68af72461d44b82f165835b83839d96ca177f837b0a5f00a"
paper_digest_api_reader_plan_sha256: "946e2bf9b5b244c478a669c81107eaaff656da286b017fa84eee0b5bccdd2852"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "129f1d459fdcf618636b1dab908bc102f778b38dea138df9ee4729c8f1e9a255"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2a18e7c2142767262dd85671a23abee610535e9b477e66884becafabad58999e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "80a36ee73bd78040779836d06d4d70d975bef96a9c99fd7e58d9354bdca001fe"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5aeec41a6d91f39a65f7f21808b0c7f4a8c0cd5798492a3cce747965b9a16d66"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 深听与折叠快说：DuplexLoop 如何支撑全双工语音推理

> 英文题目：*[Listen Deep, Speak Fast: Folding Looped Language Models for Full-Duplex Spoken Dialogue](https://arxiv.org/abs/2612.48807v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.8/10 | 技术严谨 8.0/10 | 实验充分 8.0/10 | 清晰度 7.5/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Shuxin Zhuang：City University of Hong Kong
- Wenpeng Zhang：Independent Researcher
- Changyi Ma：Jilin University
- Runsheng Yu：Hong Kong University of Science and Technology

## 📌 核心摘要

**问题与瓶颈：** 全双工口语对话要在持续接收 1.0 s 音频块的同时生成可播放回复，循环语言模型却面临监听与说话的计算不对称。监听块可在一次块处理中并行执行 4 次共享层循环，逐词元自回归说话则对每个词元串行付出 4 次循环代价。把未改权重的说话路径直接降为 1 次循环虽可将 1.4B 的每输出词元时延从 51.3 ms 压到 13.3 ms，却使域内推理准确率从 59.8% 跌到 1.0%，说明仅削减深度不可行。

**核心思路与方法架构：** DuplexLoop 保留冻结的 4 循环监听，只把后续说话压为 1 次或 2 次共享层前向。监听阶段算出的深层音频 KV（供注意力读取历史位置的键和值缓存）被折叠说话路径复用；Fold-LoRA 在共享层内部以秩 64 增量适配 RoPE 之前的查询投影，并配独立 `fold_norm`，使单循环查询仍能读取循环 4 的音频键值。首词元 y1 仍由 4 循环产生，之后才切换折叠解码并保留原始四槽缓存。新音频块到达时，系统把已播放回复与新区块组成 `[ycommit, A]`，用冻结的 4 循环路径并行重放并恢复全深度历史，再同步折叠缓存；融合重放同时承担监听、打断判断与跨轮状态修复。

**关键实验与核心代价：** 在 35,000 条匹配训练对话下，1.4B 与 2.6B 单循环折叠分别把每词元时延从 51.3 ms、105.0 ms 降到 13.5 ms、26.3 ms；2.6B 与原生 4 循环有 4.4 个百分点的域内差距，双循环在 1.4B 将该差距压到 0.4 个百分点。共享 Kokoro-82M 与 Whisper-large-v3 的端到端流式评测中，音频块到达到首段合成音频的时延由 579 ms、1,016 ms 降到 251 ms、405 ms。短墙钟预算可改变 Spoken GSM8K 的排序，但固定 1.0 s 分块留下的块对齐等待不会因折叠说话而消失。深层音频 KV 是关键消融项，替换为浅层 KV 会使 1.4B 域内准确率降至 16.0%；动态挂载适配器能降低峰值显存，却把每词元时延从 13.53 ms 抬到 22.01 ms。

**适用边界与深读导览：** 方法成立依赖原生四循环监听可产生并缓存深层音频 KV，且训练与评测围绕 Ouro 1.4B/2.6B、匹配的 35,000 条全双工 SFT 对话、1.0 s 分块、批量 1 与单张 H200 的 BF16 推理；离开这些条件，其他循环模型家族、更大规模、非英语或噪声/多人重叠语音、多用户并发与原生离散语音编解码均未验证。单循环在 Spoken GSM8K 上相对原生四循环仍分别低 8.6 和 14.1 个百分点，且 2.6B 的长度截断项数在 Auto/Oracle 下由原生 18/22 项升至折叠后的 44/64 项，转录检查可见周期性重复直至 512 词元上限；声学波形链路只覆盖四个语义问答子集，无法评测格式约束类 IFEval，自动渲染选择、未说推理中的打断与完整推导播放也不在评测范围，语音链路仅报告转写词错率与预测自然度，未做真人主观听测。查阅下方长文时，应将文本级流式计时、正式批量评分与答案式 1 倍速播放分开核对，并重点考察深层 KV 复用、融合重放及静态/动态部署的时延与显存取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多环深听的收益为何被逐词元说话拖慢

全双工语音对话要求系统在用户持续说话时保持聆听，在合适边界决定接话，并在回复期间继续接收后续音频；复杂算术或逻辑题还要求足够深的内部计算。共享层循环语言模型把同一组 \(L\) 层重复运行 \(K\) 次，用增加潜层计算代替额外显式推理词元，因而适合承载这种计算。真正进入实时语音后，难点出现在聆听与说话的成本不对称：一个 1.0 s 音频块内的输入表示可以并行送入四环，逐词元自回归生成却必须为每个输出词元串行走完所有环。

下面先对照三组设置：非循环语音基线、保留四环的 Ouro 语音模型，以及聆听仍用四环、说话直接改一环且完全不训练权重的情形。评测在单块 NVIDIA H200 上进行，准确率为自主模式下的域内五任务与零样本 Big-Bench Audio，时延分为聆听块耗时和说话每输出词元时延（TPOT），所有比较沿用原文同一测法。

| Model | In-Domain Reasoning ↑ | Zero-Shot Reasoning ↑ | Listening Chunk (ms) ↓ | Speaking TPOT (ms) ↓ |
| --- | --- | --- | --- | --- |
| LLaMA-Omni2-1.5B (Non-looped) | 51.4% | 25.4% | 15.3 | 12.8 |
| Ouro-1.4B (Native K = 4) | 59.8% | 33.3% | 57.9 | 51.3 |
| Ouro-1.4B (Zero-train, K = 4 →1) | 1.0% | 14.7% | 57.8 | 13.3 |

三组结果把问题摆得很清楚。原生四环相对非循环基线提高了域内与零样本推理准确率，却把 TPOT 拉高到 51.3 ms；把说话阶段直接切成未训练的一环后，TPOT 降到 13.3 ms，而域内准确率只剩 1.0%，零样本也跌到 14.7%。深听所得表示需要在少环说话路径中重新对齐并读出，四环聆听的收益才能延续；直接减少说话深度会大幅削弱这一收益，因此需要保留四环形成的深音频状态，并训练一个少环说话路径来读取这些状态。

### 深听四环、折叠说与边界融合回放

DuplexLoop 的准备是把全双工语音模型分成两个共享同一主干的执行模式：冻结的四环模型 \(M_{\text{full}}\) 负责音频块到达时的深听和首个回复词元，带折叠适配器的少环模型 \(M_{\text{fold}}\) 负责首词元之后的连续生成。聆听与说话的分界放在第一个回复词元 \(y_1\) 之后；这一安排让最后一个音频块仍经过四环处理，深音频键值（KV）\((K^{(4)},V^{(4)})\) 成为折叠说话的直接上下文。

#### 1 秒音频块的张量去向

以一个 1.0 s 音频块为例，输入是 16 kHz 单声道语音，共 16,000 个采样点，并按不重叠的 1.0 s 分块；最后不足一块补零。冻结的 Whisper large-v3 编码器和轻量语音适配器把这一块压成 \([10,1536]\) 的音频特征，适配器再把它投到主干嵌入空间。1.4B 主干的隐藏维为 2,048，共 24 层共享层、每层 16 个注意力头、每头维数 128；音频特征与文本词元按时间因果交错排列，原文未披露每个块内部的全部中间张量形状。到达块边界时，\(M_{\text{full}}\) 将共享层依次跑 \(r=1,\dots,4\)，每环把隐藏状态 \(h^{(r-1)}\) 更新为 \(h^{(r)}\)，并把该环每层的键值写入四槽缓存对应槽；第 4 环的词表头给出续听控制 `<SIL>` 或首个回复词元 \(y_1\)。

若输出是 `<SIL>`，系统继续聆听并在下一块重复；若输出 \(y_1\)，\(M_{\text{fold}}\) 只跑一环或两环，逐词元生成 \(y_2,y_3,\dots\)，读取的音频上下文仍是未改动的 \((K^{(4)},V^{(4)})\)。生成的文本词元送入下游流式语音合成，直到 `<EOS>` 结束或 `<SIL>` 让出话轮；这条路径明确指定了谁在何时发声：用户音频块表示该时间窗内的用户语音，模型词元则表示系统接话、续说或结束。

#### 双缓存与融合回放

下面的流程把深听、折叠说和下一块音频到达时的边界调度放在同一条时间线上，并标出四槽缓存与单槽缓存的写入、复制、读取和替换关系；它对应的是回复能在下一音频块到达前完成解码与播放的情形。

![原论文 Figure 2：Overview of DuplexLoop streaming inference, alternating operating modes, and synchronized dual…](/audio-research-portal/images/papers/2612.48807/figure-2-c74dedf91d4f20e1.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 2）

*论文图 2：深听、折叠说与边界融合回放的缓存流程概览（原论文 Figure 2）。*

左侧深听阶段用冻结的 \(M_{\text{full}}\) 对音频块跑四环，四槽 full_cache 写入 1 至 4 环状态，深音频 \((K^{(4)},V^{(4)})\) 被复制到 fold_cache，第 4 环给出 `<SIL>` 或 \(y_1\)。中间折叠说阶段只让 \(M_{\text{fold}}\) 读取该深音频状态，逐词元生成并把近似的单环回复键值追加到 fold_cache；此时 full_cache 保持不动，已播放词元暂存为 \(y_{\text{commit}}\)。右侧到达新边界后，冻结模型对 \([y_{\text{commit}},A_2]\) 做一次并行四环预填充，补回本轮回复的四槽原生状态并预测新的 `<SIL>` 或 \(y_1'\)，随后用原生第 1 环文本状态与第 4 环音频状态同步 fold_cache。

调度还需处理正在播放却被用户打断、或到边界时回复尚未播完的情况。若仍有未播放音频而新预测为 `<SIL>`，就立即停止播放、取消待解码与合成并丢弃未播放后缀；若预测为其他词元，则继续当前回复并推迟缓存同步。正常结束的 `<EOS>` 会在播放完成后进入 \(y_{\text{commit}}\)，`<SIL>` 作为续听控制而不进入已提交回复记录。这里读取深音频 KV 属于缓存复用；融合回放把已播放文本与新音频合并成一次因果四环前向，服务于状态重建。

### Fold-LoRA 与旋转位置前的查询适配如何弥合错位

共享层内部改造的依据来自冻结 Ouro-1.4B 上的环间动力学：环间增量呈现高秩、近旋转运动。留出 150 段对话中，第 2 至第 4 环增量的中心化 90% 能量秩达到 2,048 维中的 838 至 900 维，相邻增量余弦相似度只有 0.17 至 0.21。用 256 维动态模态分解拟合 120 段校准对话时，256 个模态中 238 个（93.0%）为复数特征值，225 个（87.9%）的模大于 1.01；28 组输出侧岭回归外推的匹配词元首位一致率最高只到 56.65%，低于零训练但直接读取深音频 KV 的 64.73%。这些诊断把可折叠性引向每层内部，输出头外推的能力有限。

据此，DuplexLoop 在每条共享层的全部注意力投影和逐位置前馈投影旁挂秩 64 的 Fold-LoRA 适配器，并增加独立终端归一化 fold_norm。1.4B 配置新增 60,557,312 个可训练参数，2.6B 新增 121,112,576 个，均约为主干参数的 4%；四环基础权重保持冻结，因而听与首词元行为得以保持。折叠成一环时，单次共享层前向先读取深音频键值和已提交文本的第 1 环键值，再由 fold_norm 调输出分布；折叠成两环时，两遍说话共享同一组适配器，第 1 遍之后用冻结的主干 RMSNorm，第 2 遍之后才用 fold_norm，两遍在各自缓存槽中维护当前回复状态。

另一个问题是坐标错位：缓存中的深音频键 \(k_m^{(4)}\) 已乘过位置 \(m\) 的旋转位置嵌入（RoPE）矩阵 \(R_m\)，而新回复在位置 \(n\) 计算的查询还是由当前隐藏状态产生。若查询投影在原位置嵌入之前适配为 \(\tilde q_n=(W_Q+\Delta W_Q)h_n\)，注意力内积保留相对位置依赖；若在键旋转之后再乘一个普通线性或正交矩阵 \(P\)，内积核变成 \(R_n^\top P R_m\)，这会破坏整体平移下的不变性。矩阵乘出的注意力分数随后进入归一化指数函数，决定每个输出词元对各上下文的权重；DuplexLoop 因此只改旋转前的查询投影，并保持缓存的深音频键值原样。

这项放置选择也有直接的消融依据：在旋转位置嵌入之后加正交键对齐矩阵 \(P\) 虽只有条件数良好的参数，域内表现基本持平，自主 Big-Bench Audio 则出现下降。相比之下，Fold-LoRA 的改动只进入说话时的查询和投影，训练输出用于逼近冻结四环模型的词表分布；读取深音频 KV 属于缓存复用，二者共同解决少环前向中“查询只走一环、键值来自四环” 的不匹配。

### 冻结边界、对齐损失与前向计算顺序

先把预训练的四环语言主干适配到全双工语音。阶段 A 冻结语言主干，只更新语音适配器和 `<SIL>` 的词嵌入行，学习率 \(10^{-3}\)，在匹配语料上跑 2 轮；阶段 B 从验证交叉熵最低的阶段 A 检查点出发，更新共享主干和语音适配器，同时冻结语音编码器及未使用的提前退出门，主干学习率 \(10^{-5}\)、适配器 \(5\times10^{-5}\)，训练 1 轮。阶段 B 的目标是答案交叉熵加 \(0.5\) 倍静音交叉熵，并在首轮回复后继续监督继续聆听，以免反复抢话；优化器为 AdamW，\(\beta=(0.9,0.95)\)，55 步预热后余弦衰减。

折叠训练保持四环主干完全冻结，只更新 Fold-LoRA 与 fold_norm。对每一轮，冻结的 \(M_{\text{full}}\) 先作一次稠密前向，提取深音频键值 \((K^{(4)},V^{(4)})\)、浅层前缀历史 \((K^{(1)},V^{(1)})\) 和参考回复对数几率 \(\ell_{\text{full}}\)；随后 \(M_{\text{fold}}\) 在与部署时相同的逻辑位置和注意力可见性上并行前向，得到 \(\ell_{\text{fold}}\)。损失先对同一轮的回复词元位置 \(i=1,\dots,N_u\) 求平均，再对各轮 \(u\in U\) 平均：每个位置把参考分布与折叠分布的 KL 散度，加上 0.2 倍针对真实答案词元的交叉熵。这里的 \(N_u\) 是该轮回复词元数，标量损失只向 Fold-LoRA 与 fold_norm 反传。

训练计算的时间方向需要与部署区分。折叠训练采用因果前向的监督拟合：冻结四环模型先沿因果时间方向读入，同一逻辑位置的折叠模型随后并行拟合四环输出；部署时先用四环处理到 \(y_1\)，再由折叠模型沿时间向前逐词元自回归。反向采样和逆扩散属于另外的生成过程，与该训练流程分属不同范式。Fold-LoRA 用秩 64、缩放 \(\alpha=64\)，学习率 \(2\times10^{-4}\)，fold_norm 用 \(10^{-4}\)，权重衰减为 0、梯度裁剪为 1.0；单环与双环各自训练适配器。原文报告验证集回复首位一致率在单环为 92% 至 94%，双环为 94% 至 96%。

部署时可把 Fold-LoRA 静态合并进主干，以避免额外适配器计算，但需要保留一份合并后的说话主干副本；也可让同一冻结主干动态挂载适配器以节省显存。两种方式都保留独立的折叠说话缓存。正式推理对文本输出采用贪心解码、4,096 容量键值缓存与每轮最多 512 个生成词元，再由下游 Kokoro-82M 流式合成；多轮中的回放、打断和缓存同步按前节调度执行。

### 主对照显示的速度边界与外推条件

主对照在相同的 35,000 段全双工对话预算下训练，1.4B 与 2.6B 参考、监督微调、知识蒸馏、提前退出和 DuplexLoop 使用同一语音特征与评测协议。形式化推理比较基于主干生成的文本，以排除下游合成和转写误差；解码采用贪心，键值缓存容量为 4,096，每轮至多生成 512 个词元，分母为全部测试题目，TPOT 取 60 段留出轨迹的平均。域内推理准确率按 500 道题合并统计，是微观平均；五个任务先各自求准确率再等权求平均会得到另一种统计口径。LogiQA 只有 5 题、约占 1%，其单任务准确率需结合样本量理解。零样本 Big-Bench Audio 为 1,000 题，Spoken GSM8K 为 163 道留出题。

#### 同规模主对照

下表保留原文全部 1.4B 与 2.6B 受控行，以及非循环基线和 3 种提前退出设置，便于同时检查准确率、控制能力与时延。

| Model | Params (Added) | TPOT (ms) ↓ | Multi-Turn Resp. ↑/ Interr. ↓ | In-Domain Reasoning ↑ | GSM8K ↑ | Big-Bench Audio ↑ (Auto / Oracle) |
| --- | --- | --- | --- | --- | --- | --- |
| Non-Looped Speech Baseline |  |  |  |  |  |  |
| LLaMA-Omni2-1.5B | 1.5B (0) | 12.8 | 92.8% / 1.8% | 51.4% | 47.9% | 25.4% / 32.1% |
| 1.4B Looped Backbone (24 Shared Layers, Fixed Speaking Depth) |  |  |  |  |  |  |
| Ouro-1.4B (K = 4, Ref.) | 1.4B (0) | 51.3 | 92.2% / 1.7% | 59.8% | 59.5% | 33.3% / 45.3% |
| Ouro-1.4B SFT (K = 1) | 1.4B (0) | 13.8 | 88.4% / 1.8% | 34.4% | 19.0% | 22.1% / 28.3% |
| Ouro-1.4B KD (K = 1) | 1.4B (60.6M) | 14.0 | 90.4% / 1.8% | 20.8% | 5.5% | 15.4% / 20.3% |
| Ouro-1.4B Zero-train (K = 4 →1) | 1.4B (0) | 13.3 | 91.2% / 1.7% | 1.0% | 3.1% | 14.7% / 20.8% |
| DuplexLoop-1.4B (K = 4 →1) | 1.4B (60.6M) | 13.5 (3.79×) | 92.3% / 1.7% | 57.4% | 50.9% | 32.8% / 45.4% |
| DuplexLoop-1.4B (K = 4 →2) | 1.4B (60.6M) | 26.2 (1.96×) | 92.0% / 1.7% | 59.4% | 57.1% | 32.7% / 43.9% |
| Adaptive Early-Exit Baselines (Ouro-1.4B Native Gate; Zhu et al., 2025) |  |  |  |  |  |  |
| Ouro-1.4B Early-Exit (Aggressive) | 1.4B (0) | 17.1 (3.00×) | 91.7% / 1.6% | 15.2% | 0.0% | 17.4% / 25.1% |
| Ouro-1.4B Early-Exit (Balanced) | 1.4B (0) | 22.8 (2.25×) | 92.0% / 1.7% | 29.4% | 3.7% | 25.3% / 35.6% |
| Ouro-1.4B Early-Exit (Conservative) | 1.4B (0) | 42.9 (1.20×) | 92.5% / 1.6% | 55.8% | 49.7% | 33.0% / 45.4% |
| 2.6B Looped Backbone (48 Shared Layers, Fixed Speaking Depth) |  |  |  |  |  |  |
| Ouro-2.6B (K = 4, Ref.) | 2.6B (0) | 105.0 | 94.0% / 1.3% | 71.8% | 74.2% | 29.2% / 40.2% |
| Ouro-2.6B SFT (K = 1) | 2.6B (0) | 26.6 | 90.5% / 2.0% | 34.2% | 20.9% | 17.7% / 28.9% |
| Ouro-2.6B Zero-train (K = 4 →1) | 2.6B (0) | 26.0 | 93.0% / 1.7% | 0.2% | 0.0% | 17.8% / 25.6% |
| DuplexLoop-2.6B (K = 4 →1) | 2.6B (121.1M) | 26.3 (4.00×) | 94.0% / 1.3% | 67.4% | 60.1% | 28.1% / 39.7% |
| DuplexLoop-2.6B (K = 4 →2) | 2.6B (121.1M) | 51.8 (2.03×) | 94.1% / 1.3% | 71.6% | 72.4% | 28.7% / 40.0% |

先看单环结果。DuplexLoop-1.4B 把 TPOT 压到 13.5 ms，相对本尺度四环参考加速 3.79 倍，域内推理为 57.4%，比四环参考低 2.4 个百分点，却高于同规模监督微调、知识蒸馏、零训练降环和 3 种提前退出；其自主 Spoken GSM8K 为 50.9%，高于同规模监督微调、知识蒸馏、零训练降环与 3 种提前退出设置，但低于同规模双环折叠的 57.1%。到 2.6B，单环的 TPOT 为 26.3 ms、加速 4.00 倍，域内降到 67.4%，与四环参考相差 4.4 个百分点，Spoken GSM8K 与参考的差距为 14.1 个百分点；两个尺度的准确率差距不同，需要分尺度解释。

双环位置更靠近深算。1.4B 双环的域内准确率为 59.4%，仅比四环参考低 0.4 个百分点，TPOT 为 26.2 ms、约 1.96 倍加速；2.6B 双环为 71.6%，与参考只差 0.2 个百分点，TPOT 为 51.8 ms。代价是相对单环慢约 1 倍。原生的 Big-Bench Audio 值也要按自主模式和 Oracle 模式一起读：1.4B 单环为 32.8%/45.4%，双环为 32.7%/43.9%；2.6B 单环为 28.1%/39.7%，双环为 28.7%/40.0%。2.6B 整组在自主模式下的 Big-Bench Audio 绝对值反而低于 1.4B，原文归因于更低的起话率和 web_of_lies 上的重复、截断；该现象涉及主干规模、起话率与重复截断，属于环折叠之外的规模效应。多轮响应与打断率则保持在与各自四环参考相近的水平。

下图把解码折叠后的吞吐收益与语音端到端位置放在一起比较：横轴是平均按音频块到达起算的首音频时延，越靠左越快；纵轴是 500 题域内推理的语音到语音准确率，越靠上越好。填充星号表示单环折叠，空心星号表示双环折叠。

![原论文 Figure 1：DuplexLoop accelerates text decoding and speech onset on 1.4B and 2.6B backbones.](/audio-research-portal/images/papers/2612.48807/figure-1-cc50f89fdd957461.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：解码折叠、首音频时延与语音推理准确率的双面板概览（原论文 Figure 1）。*

面板（a）的时间线显示，两条路径都从四环聆听和 \(y_1\) 开始，DuplexLoop 随后把 P1、P2 等解码折叠成一环，因此首个语音片段比原生四环路径更早进入合成；面板下方的测量还列出两种主干的逐词元解码与块到达首音频改善。面板（b）中，1.4B 的实心星号位于空心星号左侧、纵轴略低，2.6B 的实心星号也比空心星号更靠左且纵轴更低，直观给出单环优先时延、双环补回准确率的两个工作点。早期退出、监督微调、知识蒸馏和 LLaMA-Omni2 点在同样坐标下的位置不同，解释这些点时需同时看横轴与纵轴。

#### 外部泛化与实时链路

外部基准考察训练域之外的泛化。Full-Duplex-Bench 上，各 DuplexLoop 配置在暂停处理子集的样本误抢话率为 2.92%，与原生四环参考相同，低于 LLaMA-Omni2-1.5B；用户短回应子集上 1.4B 单环为 24.49%、双环为 22.45%，清音频起话率均保持 95.92%。在 VoiceBench 的 MMSU、OpenBookQA、BBH 和 IFEval 上，DuplexLoop 各配置高于受控非循环基线，双环在 1.4B 达到或超过原生四环参考；与 7B 开放模型相比各有胜负，例如 Freeze-Omni 的 IFEval 为 31.33%，高于所有 DuplexLoop 行。这些 7B 参照使用各自原生流式接口和不同训练语料，适合作为背景参考；35,000 段匹配对照则单独承载同预算结论。

端到端语音链路改用原始音频、在线 Whisper 特征和共享 Kokoro-82M 合成。20 段留出的长回复对话上，1.4B 单环把按音频块到达起算的首音频时延（TTFA）从四环的 579.1 ms 降到 251.3 ms，2.6B 从 1,016.4 ms 降到 405.2 ms；从输入波形结束起算的 TTFA 分别为 889.3 ms 和 1,043.2 ms，1.4B 已接近非循环基线的 855.6 ms，但固定 1.0 s 分块带来的对齐等待仍在。输出音频的实时因子（RTF，按总 GPU 计算除以合成语音时长）在 1.4B 单环为 0.075/0.096（均值/P90），2.6B 为 0.131/0.160。在 200 段 Full-Duplex-Bench v1.5 用户打断录音的 1× 播放测试中，1.4B 单环的边界停止中位时延为 91.6 ms，约为四环参考 368.7 ms 的 1/4；各项指标仍有取舍：2.6B 双环边界停止为 640.2 ms，高于其四环参考 598.5 ms，单环的可见停止率 99.0% 也低于参考 99.5%。

#### 时间预算下的排序反转

端到端语音之外，累计准确率还要看给定实际时间预算能解出多少题。下图横轴为从最后一个问题音频块起算的文本完成预算，纵轴为预算内累计 Spoken GSM8K 准确率，共 163 道留出题；面板（a）和（b）分别对应 1.4B 与 2.6B。

![原论文 Figure 3：Cumulative Spoken GSM8K accuracy across n = 163 held-out problems under shared wall-clock budgets…](/audio-research-portal/images/papers/2612.48807/figure-3-a39fe2f923b61c49.png)

*论文图 3：不同文本完成预算下 1.4B 与 2.6B 的累计 Spoken GSM8K 准确率（原论文 Figure 3）。*

面板（a）中，单环红线在较短预算内抬升最快，1.5 s 时达到 49.1%，而原生四环蓝虚线仍为 0.0%；到约 3.0 s 后，双环绿线反超并继续升至预算末。面板（b）中，单环在 3.0 s 时达到 56.4%，原生四环为 0.6%，8.0 s 时双环比原生四环的可见准确率高 23.9 个百分点；原生 2.6B 四环的最终 73.6% 仍在 8 s 之后才达到，说明更长预算下排序会再翻转。这种排序反转来自逐词元解码速度改变了给定截止时间前能生成多少推理步骤；无时限最终准确率则保持各自的静态排序。若只合成最终数字答案并按 1× 播放计时，原文报告单环在 1.4B 的 4.0 s 内为 39.3%、在 2.6B 的 5.0 s 内为 41.1%，而两个原生四环参考分别为 0.6% 与 0.0%。

### 深音频键值、融合回放与缓存误差怎样被隔离

#### 深听边界与旋转位置消融

机制消融在 1.4B、匹配训练预算下进行，单环完整 DuplexLoop 的域内推理为 57.4%、Spoken GSM8K 为 50.9%、Big-Bench Audio 自主/Oracle 为 32.8%/45.4%。把说话时读取的音频键值从第四环换成第一环 \((K^{(1)},V^{(1)})\)，域内降到 16.0%，即下降 41.4 个百分点，Spoken GSM8K 只剩 2.5%；只用浅层键配第四环值 \((K^{(1)},V^{(4)})\) 也只到 30.6%，下降 26.8 个百分点。二者说明瓶颈同时涉及键与值：浅键配合深值时仍受寻址限制；各变体多轮响应率仍落在 92.2% 至 92.6%，响应率保持稳定的同时推理质量已经明显受损，需要同时查看准确率。

把最后一个音频块和 \(y_1\) 也提前折叠，虽然能提早起话，却让域内和 Big-Bench Audio 自主准确率分别下降 7.0 和 8.4 个百分点，并增加 web_of_lies 上的重复。旋转位置嵌入后的正交键投影变体 \(P\) 在域内只变化 \(-0.6\) 个百分点，配对检验 \(p=0.775\)、置信区间跨零；在 Big-Bench Audio 自主模式反而下降 2.7 个百分点（\(p=0.003\)）。这些负结果与单环的总体收益一并构成完整证据。

#### 回放策略与逐槽误差

回放部分进一步比较把已播放文本与新音频做并行四环重构，和把单环回复键值直接复制到四个槽的近似做法；下表给出固定历史下与原生四环的下一步预测漂移、多轮状态及 45 s 上下文中的峰值尾时延。

| Replay Strategy | Next-Token KL Drift ↓ | Turn-2 Interr. ↓/ Re-Onset ↓ | Fixed-History Follow-Up Acc. ↑(T1 →T4) | 45 s Peak Tail Latency ↓ |
| --- | --- | --- | --- | --- |
| Fused Parallel Replay (DuplexLoop) | 0.00082 | 3.27% / 10.78% | 第一轮 100%；第二轮 100%；第三轮 88.7%；第四轮 92.3% | 65.17 ms |
| Approximate Shallow-Slot Copying | 0.52979 | 39.87% / 81.70% | 第一轮 100%；第二轮 96.2%；第三轮 1.9%；第四轮 0.0% | 75.37 ms |

融合并行回放的下一步预测 KL 漂移为 0.00082，浅槽复制为 0.52979，相差 600 倍以上；到第二轮，前者的打断率/重复起话率为 3.27%/10.78%，后者升到 39.87%/81.70%。固定历史后续准确率在两种方法第一轮都是 100%，但复制法到第四轮降到 0.0%，融合法仍为 92.3%；45 s、256 个回复词元时，融合法最坏块步时延 65.17 ms，也低于复制法 75.37 ms。这里第一至第四轮的样本数分别是 80、80、53、26，后几轮百分比需结合相应样本量理解。

下表按槽报告 306 段两轮对话、固定历史下相对逐词元原生四环提交的样本平均 BF16 键值误差，覆盖四个环槽以及两种回放策略。

| Replay Strategy | Loop Slot | Max Abs. Error | L2 Error | Cosine Error |
| --- | --- | --- | --- | --- |
| Fused Parallel Replay (DuplexLoop) | 1 | 0.08230 | 7.9940 | 0.0000449 |
| Fused Parallel Replay (DuplexLoop) | 2 | 0.11922 | 10.9225 | 0.0000830 |
| Fused Parallel Replay (DuplexLoop) | 3 | 0.13293 | 11.5474 | 0.0000954 |
| Fused Parallel Replay (DuplexLoop) | 4 | 0.13971 | 11.5282 | 0.0000973 |
| Approximate Shallow-Slot Copying | 1 | 9.79629 | 491.9836 | 0.1639806 |
| Approximate Shallow-Slot Copying | 2 | 13.02430 | 639.2049 | 0.2410097 |
| Approximate Shallow-Slot Copying | 3 | 11.67645 | 609.9515 | 0.2210964 |
| Approximate Shallow-Slot Copying | 4 | 11.37099 | 607.7045 | 0.2218530 |

融合回放在第一至第四环的最大绝对误差为 0.08230 至 0.13971，余弦误差为 0.0000449 至 0.0000973；浅槽复制的最大绝对误差为 9.79629 至 13.02430，余弦误差为 0.1639806 至 0.2410097（最大值出现在第 2 环槽，第 4 环槽为 0.2218530）。原文还报告融合回放在这些回复跨度上的最大绝对误差不超过 0.330078，并在 306 段对话的下一块首位词元上与原生一致；说明并行预填充的作用在于重新建立四槽状态。该结果适用于固定历史的两轮设定和 BF16 数值；长会话或更换数值精度时的一致性仍需另行验证。

在 60 段时延轨迹上，融合把 1.4B 的平均回放开销从单独精确预填充的 60.22 ms 压到 1.06 ms，2.6B 从 118.37 ms 压到 2.01 ms，同时固定历史准确率与单独执行的两步回放相同；代价是重构只在块边界发生，且依赖 full_cache 中保留的原生历史。

### 适用边界、评测缺口与复现前提

证据边界首先在训练与规模。受控结论都来自 35,000 段全双工对话和 1.4B、2.6B 两档 Ouro 共享层主干，单环与双环适配器分开训练；原文明确没有验证同一折叠配方在其他循环模型家族、更大规模或原生离散声码器语音结构上的表现。2.6B 虽然单环取得 4.00 倍逐词元加速，域内准确率相对四环参考仍有明显差距，且自主 Big-Bench Audio 出现起话不足与重复截断；因此更大主干并不自动带来更好的每一项指标。

交互与听感也有未覆盖。文中的 Kokoro-82M 合成结果用 Whisper-large-v3 转写、WER 与 UTMOS 衡量可懂度和自然度；UTMOS 是神经预测分数，不是人工 MOS，全文没有报告人工听测的听众数、置信区间或 ABX 结果。训练数据未专门加入大规模含噪、多人重叠语音，未来方向包括这些情形、难度自适应说话深度以及人类感知与交互评测。固定 1.0 s 分块还让从波形结束起算的响应含有平均 638.0 ms 的块对齐等待，折叠说话不能消除，缩短分块的效果尚未验证。

工程部署条件也不能无条件推广。时延、显存和 RTF 的受控测量在单块 NVIDIA H200、BF16、批大小 1 的共享 PyTorch 运行时完成，采用预分配静态缓存和原生缩放点积注意力，未启用 CUDA Graphs 或外部服务引擎，不能直接等同高并发生产吞吐。静态合并 Fold-LoRA 可避免适配器开销但多保留一份合并后的主干，动态挂载节省显存却把 1.4B 单环的每词元输出时延（TPOT）从 13.53 ms 提到 22.01 ms；选择取决于时延预算与显存约束。原文还报告动态挂载把 1.4B 峰值分配显存降低 26.9%、预留显存降低 30.0%，但两种模式仍需独立的折叠说话缓存。

资源与复现方面，原文摘要提到会在 Hugging Face 发布模型；就目前可获得的信息，尚无法确认模型权重、代码、数据或演示已公开可用，复现前需要另行确认权重与数据的可得性。可复现的关键配置是 16 kHz 单声道输入、1.0 s 分块、冻结的 Whisper large-v3 编码器与语音适配器、共享 Kokoro-82M 合成，以及上述冻结边界、损失权重和缓存调度。单环适合紧时延预算，双环适合既要明显加速又更贴近原生域内准确率的位置；两者都不是在所有延迟、打断和外部基准上同时最优的默认答案。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道语音，按不重叠的 1.0 s 分块，末块补零；冻结的 Whisper large-v3 编码器和语音适配器每块输出 [10,1536] 音频特征。Kokoro-82M 生成 24 kHz 波形后重采样至 16 kHz 供 Whisper 转写。固定分块带来平均 638.0 ms 对齐等待，首语音前短语平均 8.35 至 9.40 个词元，原文未披露额外前瞻窗口；1.4B 单环与 2.6B 单环的输出音频实时因子均值分别为 0.075、0.131。
- **训练与评测数据**：受控训练使用 35,000 段全双工对话，涵盖 DuplexGen 与 SpokenWOZ 多轮交替、VoiceAssistant-400K 单轮长回复，以及由 PIQA、GSM8K、AI2-ARC、CommonsenseQA、LogiQA 合成的域内口语推理。训练划分含 370,487 个音频块、271,008 个静音块和 1,012,267 个回复词元；验证为 1,000 题，另有 1,000 题零样本 Big-Bench Audio。原文未单列语种比例，评测采用 Whisper 英语归一化。
- **算力与训练耗时**：训练主要使用 NVIDIA H200：Ouro 1.4B 与 2.6B 的阶段 A、B 通常各用 1 块，LLaMA-Omni2-1.5B 与个别两阶段配置使用 2 块。阶段 A 为 2 轮 1,094 步、阶段 B 为 1 轮 547 步、折叠为 2 轮 1,094 步；例如 1.4B 原生两阶段耗时 3,067 s 与 1,887 s，2.6B 为 17,299 s 与 10,592 s。评测在单块 NVIDIA H200、BF16、批大小 1 上进行。
- **核心超参数与配置**：24 或 48 层共享主干，原生环深 K=4，说话折叠为 1 环或 2 环；Fold-LoRA 秩 64、缩放 64。折叠损失为每轮回复位置上的四环到折叠 KL 散度加 0.2 倍交叉熵；Fold-LoRA 学习率 0.0002，fold_norm 为 0.0001；AdamW 的 β=(0.9,0.95)，55 步预热、余弦衰减、权重衰减 0、梯度裁剪 1.0。阶段 B 目标为答案交叉熵加 0.5 倍静音交叉熵，主干与适配器学习率为 0.00001 与 0.00005；推理贪心，键值容量 4,096，每轮至多 512 个生成词元。
- **推理速度与部署开销**：1.4B 单环配置新增 60,557,312 个可训练参数，TPOT 为 13.5 ms、较四环快 3.79 倍；2.6B 单环为 26.3 ms、快 4.00 倍。1.4B 单环按块到达的首音频时延均值/P90 为 251.3/295.2 ms，2.6B 单环为 405.2/446.8 ms。静态合并保留第二份主干时，1.4B 峰值分配/预留显存为 9.16/9.71 GiB；动态挂载降到 6.70/6.79 GiB，但 TPOT 升到 22.01 ms。
- **开源产物与协议状态**：原文摘要声称发布模型，但现有证据不足以确认该发布项当前可访问，也不能确认代码、权重、数据或演示已公开或可直接运行。复现前须另行取得并核对相应模型权重、训练数据及语音流水线依赖。
- **附录与补充材料要点**：附录给出五任务与 Big-Bench Audio 子集细分、Full-Duplex-Bench 的 7 个子集、逐环槽 BF16 键值误差、分阶段时延与显存、成对 McNemar 检验以及 web_of_lies 重复审计；还说明 1× 播放打断、仅合成最终答案的计时口径、Whisper 转写和 Kokoro 合成器对照。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.48807v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将深层音频 KV 复用、RoPE 前 Fold-LoRA 和首词元后折叠结合，在约 4 倍与 2 倍解码加速下仍保持较接近原生四循环的域内准确率。

- 核心优势：表 2 直接消融与配对检验显示深层音频 KV 至关重要，浅层 KV 使域内准确率下降 41.4 个百分点，并验证融合重放优于浅槽近似复制。

- 核心优势：在公开口语基准及 H200 端到端管线中报告 TTFA、TPOT、RTF、打断时延和显存实测，工程证据不止于离线准确率。

- 主要短板：单循环相对同规模原生四循环在 Spoken GSM8K 低 8.6 和 14.1 个百分点，2.6B 域内低 4.4 个百分点，除一个 BBA Oracle 高 0.1 个百分点外总体准确率并未超过原生参照。

- 主要短板：2.6B 折叠的 Auto/Oracle 长度截断项数由原生 18/22 升至 44/64，并出现直至 512 词元的周期性重复，说明长输出稳定性仍有风险。

- 主要短板：验证限于英语 Ouro 两规模、固定 1.0 秒块和单张 H200 批大小 1，未做噪声、重叠语音、跨语种、多用户或真人主观听测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
