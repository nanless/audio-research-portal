---
title: "OmniRUA: A Unified Model for Real-Time and Full-Duplex Robot-Use Agents"
date: 2026-12-30
draft: false
tags: [机器人技能学习与适配, 实时处理, 动态计算与早退, CTC, LoRA]
categories: [论文速递]
description: "OmniRUA 在冻结混合视觉语言骨干上加入词表锚定语音桥接、音频门控低秩适配、中段早退、异步键值回填和分层缓存，使单张 RTX 5090 能连续执行视觉、原生语音打断与有界记忆，并在 10 dB 英语机器人指令上达到 99.85% 内容词 F1 与零视觉误检；代价是干净转写仍逊于专用识别，低比特量化和单卡算力还会造成动作缺失或复杂任务落后。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45239"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "OmniRUA 如何用 16 kHz 原生语音与有界记忆实现单卡全双工机器人控制"
paper_digest_original_title: "OmniRUA: A Unified Model for Real-Time and Full-Duplex Robot-Use Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45239v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45239v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45239v1.pdf"
paper_digest_version_manifest_sha256: "0e83e64de8e1a2b52d648d162adb051b1e97d9c0ee1af7a1a062a71e34120112"
paper_digest_primary_task: "机器人技能学习与适配"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.robot-skill-learning-adaptation","label":"机器人技能学习与适配"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"method","id":"method.ctc","label":"CTC"},{"facet":"method","id":"method.lora","label":"LoRA"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "OmniRUA 在冻结混合视觉语言骨干上加入词表锚定语音桥接、音频门控低秩适配、中段早退、异步键值回填和分层缓存，使单张 RTX 5090 能连续执行视觉、原生语音打断与有界记忆，并在 10 dB 英语机器人指令上达到 99.85% 内容词 F1 与零视觉误检；代价是干净转写仍逊于专用识别，低比特量化和单卡算力还会造成动作缺失或复杂任务落后。"
paper_digest_reader_sections: [{"heading":"半双工间隙为何漏掉滑落与插话","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"混合骨干、深度路由与 1 秒语音样本","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"词表锚定、声学残差与音频专用门控","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"中段早退、后台键值补算与分层回滚","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"训练数据、冻结边界与部署时的前向因果","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"12 组语音、闭环控制与六项实机任务的结果","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融拆出的增益、阈值代价与四比特量化陷阱","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"哪些结论只到当前边界，复现还需要什么","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yixiang Zhu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenxi Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiangtao Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yonghan Jiang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruilong Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yusong Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinyu Chen"}]
paper_digest_abstract_sha256: "7588e0dc97b898217bdada0e80f56104d0c9cfcb0b6980f2039395e8b01b4aeb"
paper_digest_sidecars: {"citation.bib":{"sha256":"8bab94e765ebf5ccef034735cfd5d47a6e17193725db68d36b308a29288f46f3","url":"/audio-research-portal/client/papers/2026-12-30/2612-45239/citation.bib"},"citation.json":{"sha256":"039faa9cbb7f26580640362f4acdd42bb1cef1789bf8e59ce2f5e39f79752833","url":"/audio-research-portal/client/papers/2026-12-30/2612-45239/citation.json"},"citation.ris":{"sha256":"e6649684dd50abe09940b70f0c874b22859c0ecddaa18f0a6879b6367bfcad04","url":"/audio-research-portal/client/papers/2026-12-30/2612-45239/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"252728053029b9ee679456a5291c2d41230cfb7c79a68c68438ac77cfd8d486e","url":"/audio-research-portal/client/papers/2026-12-30/2612-45239/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7d745187bdb7261f74d2ae45920be3c9014c72cd5ec5dc365c5f8f891a3db024"
paper_digest_api_reader_plan_sha256: "7ab92dc36e30d97402c35b39222f2d2ee4be7ab150e75a745ac0db45b0e85183"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5d8ea8cea42e56964ffbbd49be5116af6c02afcc4ac171bebcc5b653a6f2efae"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "77d5b52a9e35567e000cf4f7bf207f0ed0553fba472af07bfb8448256f22df42"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e1fd6dc8101f8c6b2fb299c6c79dea16878dffb5cc12a1988b315eb4fa409586"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "428d314877dd0b79536506767be4ff095960f2f4355be9ea121d749257fe4f51"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 OmniRUA 如何用 16 kHz 原生语音与有界记忆实现单卡全双工机器人控制

> 英文题目：*[OmniRUA: A Unified Model for Real-Time and Full-Duplex Robot-Use Agents](https://arxiv.org/abs/2612.45239v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[机器人技能学习与适配](/audio-research-portal/papers/?concept=task.robot-skill-learning-adaptation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)；[CTC](/audio-research-portal/papers/?concept=method.ctc)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.8/10 | 技术严谨 7.4/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 8.0/10


## 👥 作者与机构

- Yixiang Zhu：机构信息未能从 arXiv PDF 文本可靠映射
- Chenxi Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Jiangtao Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Yonghan Jiang：机构信息未能从 arXiv PDF 文本可靠映射
- Ruilong Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Yusong Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Xinyu Chen：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 机器人执行动作时，环境不会等待模型完成一次“收齐输入—同步推理—再输出计划”的半双工周期。把语音识别、视觉观察和规划拆成独立进程，会留下约 500 ms 的视听觉盲区，打断后还需承担 1.15–1.69 s 的冷启动停顿，并让转写错误在模块间传播。若让单模型逐帧跑完全部层，20–30 Hz 连续控制又受算力限制，长流还带来线性增长的键值（key-value, KV）缓存。仅滑动淘汰旧帧可能丢掉任务规则，早退会让上层缓存不完整，用户打断时尚未播放的生成后缀还可能被当作已说内容。

**核心思路与方法架构：** 作者在冻结的 Qwen3.5 混合视觉—语言骨干上加入词汇锚定的连接主义时间分类（Connectionist Temporal Classification, CTC）语音桥、只在音频词元启用的低秩适配（Low-Rank Adaptation, LoRA）、层中早退与异步键值回填，以及固定预算的分层记忆和打断回滚。骨干每 4 层由 3 个固定状态的 Gated DeltaNet 层和 1 个全注意力层组成；0.5 s、16 kHz 音频块经 648M 参数的音频编码器变为 12.5 Hz 特征，CTC 联合输出保留非空白概率超过 0.15 的帧，再以冻结词嵌入的软词元概率加声学残差送入骨干。普通视觉或文本词元上的适配门控为 0，关闭缓存的纯文本测试最大对数几率（logit）绝对差为 0.0。常规帧在 9B 的第 20/32 层或 27B 的第 32/64 层提前退出，比较当前帧与上一帧、首帧变化最大的 8 个图像块来触发异常；语音可在首个合格音频块打断。深度遍历前先在后台补齐缺失的上层状态，前台只处理新查询；分层缓存固定任务规则并保留最近 8 帧。

**关键实验与核心代价：** 在 12 组未见双语音频测试中的英文 10 dB 机器人命令上，OMNIRUA-27B 的内容词 F1 为 99.85%，高于同一主模型外接 Qwen3-ASR-1.7B 的 86.13% 和外接 Whisper-large-v3-turbo 的 72.40%，象棋召回率为 100% 且误停为 0%。8K 词元前缀下，后台回填把 9B 前台重算由 191.1 ms 降至 50.2 ms、27B 由 556.2 ms 降至 96.8 ms，但后台计算和同步等待仍在。1,328 帧时，分层缓存把 KV 与 DeltaNet 状态占用相对标准 \(O(T)\) 缓存分别降低 27B 47.4 倍、9B 60.0 倍，图示保留后约为 228 MB 和 90 MB。单张 RTX 5090 上的 9B 模型维持 27–35 Hz 监测，在音频块就绪后 57–85 ms 发出机械臂停止命令，并在 6 项实时桌面任务中取得 86.7%–100.0% 成功率（167/180）。纯 4 位 W4-NF4 量化虽把有效 Python 比例提高到 96.9%–99.0%，却把 9B 平均动作调用从 10.72 降到 7.03、27B 从 9.00 降到 6.21，因此 27B 单卡部署改用 W8/W4 混合精度。

**适用边界与深读导览：** 结论主要覆盖 16 kHz 双语语音、单相机桌面机械臂以及可检查的异常与打断，语音合成仍被留在模型之外；干净听写准确率仍不及专门 ASR，RUABench Dyn-17 上所有系统的完整任务成功率均为 0.0%，实机 180 次试验主要验证 9B BF16。回滚定量实验使用已知从句边界或文本占位，尚不能外推到任意自然打断位置；单卡 27B 在 LIBERO-Live 的静态与目标切换任务上仍落后于 2 卡 BF16 方案。部署到实体工作区仍需要独立的速度、力和急停保护。深读时应核对：零漂移仅针对非音频输入路径，异步回填减少的是前台时间而非总计算，以及单卡量化下的动作完整性与视觉召回取舍是否满足具体安全要求。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/boss-server-ops/OmniRUA> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/heart666888/OmniRUA-9B> — 链接可访问（HTTP 200）；含权重文件（.pt/.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/heart666888/OmniRUA-27B> — 链接可访问（HTTP 200）；含权重文件（.pt/.safetensors），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 半双工间隙为何漏掉滑落与插话

设想机械臂正把一枚棋子移向左盘，用户此前要求“把吃掉的棋子放进左盘”。搬动途中棋子可能滑落，用户也可能同时说“停！用我说的那个盘”。合适反应要求机器人一边执行当前动作，一边持续看夹爪、听用户说话并记住早先规则；只在新请求到来时重启感知和识别的半双工回合制做不到这一点。

把规划器、自动语音识别（ASR）和独立观察器串起来看似可行，却把共享上下文切碎：原文报告外部 2 Hz 观察器留下 500 ms 盲区，识别误差和附加延迟进入后续规划，打断后的冷启动停顿达到 1.15–1.69 s。反过来，让统一流式模型每一帧都跑满全部层，又达不到 20–30 Hz 视觉监控的预算，并让键值（KV）缓存随流长线性增长；只保留滑动窗口还会把最初的规则挤掉。

更隐蔽的三处失败发生在语音进入共享骨干的瞬间。视觉嵌入的均方根尺度远高于文本，若把投影后的语音压到很小的文本尺度，均方根归一化会按输入范数倒数放大梯度，造成第 0 层输入梯度尖峰；早退省掉上层计算后，留存词元会缺少上层缓存；插话时已经生成却尚未播放的后缀仍留在缓存里，模型会把没说出的话当成已说。

论文目标因此不是再拼一个更快的识别器，而是在一张 GPU 上让同一骨干完成连续视觉、16 kHz 原生语音理解、有界工作记忆和按需规划，并把常规帧早退、事件触发后的深跑、后台补算与打断回滚接成因果流程。后续评测也围绕这个目标，而不是只比较清音转写。

### 混合骨干、深度路由与 1 秒语音样本

#### 混合骨干与状态分量

OmniRUA 以 Qwen3.5-9B（32 层）或 Qwen3.5-27B（64 层）为骨干。每 4 层中有 3 层门控 DeltaNet 循环层和 1 层全注意力层：循环层靠固定大小状态记住长流，只有注意力层随上下文增长的 KV 缓存。冻结的视觉 Transformer（ViT）编码 RGB 帧，648,000,000 参数的 Qwen3-Omni 音频编码器把 16 kHz 语音的 0.5 s 分块映射到 12.5 Hz 特征；原文未给出音频隐藏维度和每个 0.5 s 块取整后的确切帧数。

每一步观察量 \(x_t=(I_t,a_t,e_t)\)，其中 \(I_t\) 是 RGB 帧，\(a_t\) 是可选的 16 kHz 音频，\(e_t\) 记录当前动作原语、执行进度、末端位姿和夹爪状态；内部状态 \(S_t\) 分成保存任务与安全规则的回合记忆 \(M_{\mathrm{ep}}\)、最近若干选定帧的感知记忆 \(M_{\mathrm{sens}}\)、注意力与循环状态 \(K_t\)，以及深度路由 \(g_t\)。

#### 1 秒样本的去向与深度路由

用一段贯穿全文的教学样本说明张量去向：设机器人移动棋子时，麦克风收到 1 s 含用户“停！用我说的盘” 的 16 kHz 单声道脉冲编码调制（PCM）音频，共 16,000 个采样，切成两个 0.5 s 块；同一秒按 30 Hz 视觉流给出 30 张 RGB 帧，并每步附机器人状态。两个音频块经编码器得到 12.5 Hz 特征，再经 4 层 Transformer 得到逐帧上下文 \(h_i\)；投影与冻结语言头产出词表对数几率，另一个线性头产出空白标记对数几率。联合归一化后保留 \(1-p_{\mathrm{blank}}(i)>0.15\) 的帧，原文不重新归一化非空白概率，因此同一词可由多帧表示；保留下来的每一帧以 \(z_i=\alpha_{\mathrm{lex}}p_i^{\mathrm{lex}}E_{\mathrm{vocab}}+r_{\mathrm{ac}}(i)\) 进入第 0 层，其中 \(E_{\mathrm{vocab}}\) 来自冻结词表嵌入，\(\alpha_{\mathrm{lex}}\) 是学习标量，\(r_{\mathrm{ac}}(i)\) 是声学残差。真实语音中哪些帧越过 0.15 取决于后验，不能只凭 1 s 长度推算保留数。

音频入口与视觉帧在共享骨干内汇合，但不是检索或后验拼接：词表锚定与声学残差在进入第 0 层前相加，随后由同一因果序列处理。到中段退出层时，9B 在总 32 层中的第 20 层、27B 在总 64 层中的第 32 层，用末词元状态和空间变化特征选出静默、发言、抢占、动作 4 种路由；监控时屏蔽“动作” 路由。静默走快速早退，发言或抢占触发深跑，动作输出则由深跑生成规划或控制代码。结果写回回合记忆、感知记忆、循环与键值状态；未触发时不保留上层结果。原文没有外部检索器，也没有语音合成，机器人回复若需发声仍交给独立下游模块。

### 词表锚定、声学残差与音频专用门控

#### 尺度诊断与软词锚定

尺度不匹配是训练不稳的直接来源。对固定输入方向和极小稳定项，均方根归一化的梯度大小与输入的 \(\mathrm{RMS}(x)\) 成反比，因此当视觉嵌入的均方根约为文本的 50.9 倍时，把语音压到文本尺度会使第 0 层输入梯度达到匹配视觉尺度时的 17.7 倍。原文的对照说明，单把语音放大到视觉尺度虽能压住梯度尖峰，却没有把声学帧对齐到词的监督；直接把连续投影或离散词元串塞进语言骨干，也会在含噪机器人指令上失稳。

CTCAudioBridge 因而用连接主义时间分类（CTC）把声学帧与冻结词表锚定，同时保留连续残差。音频编码器输出经 4 层 Transformer 得 \(h_i\)，两个线性头分别给出空白和词表对数几率；训练时以 CTC 损失对齐逐帧预测与转写文本，部署时用软词概率而不只取最大值的离散文本。公式 \(z_i=\alpha_{\mathrm{lex}}p_i^{\mathrm{lex}}E_{\mathrm{vocab}}+r_{\mathrm{ac}}(i)\) 中，第一项把词义放进冻结嵌入空间，第二项由两层带 GELU 的多层感知机把 \(h_i\) 映射到同一嵌入维，保留音色、噪声和声学细节；可学习 \(\alpha_{\mathrm{lex}}\) 让桥接自行决定输出尺度。

#### 门控适配与分块唤醒

冻结语言骨干时，如何微调又不伤害视觉？原文只更新音频编码器最上面的 8 层、语音桥接和秩 64 的 AudioExpertLoRA 低秩适配器，视觉语言主骨干保持冻结。对冻结投影 \(W_0\)，受门控低秩更新写成 \(y=W_0x+\frac{\alpha}{r}mBAx\)，其中 \(r=64\)、\(\alpha=128\)，门 \(m\) 在音频词元上取 1、其他词元取 0；因此纯视觉或纯文本输入的低秩项严格消失，缓存和输出在精确算术下与未适配骨干一致。原文在纯文本测试中报告最大绝对对数几率差为 0.0。

为避免每 0.5 s 音频都跑完整桥接，生成时先由两层声学门筛查该块是否含语音，再在早退层用多模态上下文和共享阈值 \(\tau=0.50\) 判断是否打断；英文和普通话共用该值。说话触发可在第一个合格分块生效，而视觉异常要连续 2 帧通过各自退出头阈值，正文总述为 \(\tau_{\mathrm{vis}}=0.70\)，附录部署的 9B 用 0.70、27B 用 0.50。这个不对称对应后文消融：对语音也要求两分块会平添 500 ms 并大幅漏掉短促“停”，对视觉取消 2 帧确认则会增加误停。

### 中段早退、后台键值补算与分层回滚

#### 中段退出与后台补算

监控帧若毫无变化，跑满全部层只会消耗预算。为避免只看全局池化漏掉棋子滑落，快速早退分别拿当前帧与前一帧、当前帧与该回合首帧作差，按变化范数选每幅图变化最大的最多 8 个图块，把它们的差分向量取平均，再从早退层末词元状态和这些变化向量算静默、发言、抢占三类分数。只有静默路由在早退层结束且不更新缓存；确认的事件才进入深跑，因而常规帧的视觉前向可省约一半层数。

事件触发后，仅靠早退层不能直接跳到上层，因为留存前缀的词元缺少上层注意力和循环状态。异步 KV 回填把前缀预填拆在早退层，先缓存下层状态并保存早退激活，再利用帧间空闲由后台按因果顺序补算上层 KV、DeltaNet 卷积和循环状态；深跑读取前先等同步事件，只等待未完成部分。对长度 \(T\) 的前缀和长度 \(q\) 的查询，前台每层由约 \(T+q\) 降到 \(q\)，每层注意力由 \((T+q)^2\) 降到 \(q(T+q)\)；当前缀受窗口限制时，两者都归结为 \(O(q)\)。精确算术下拆分缓存与完整重算等价，而 BF16 实现仍有小数级对数几率差，原文在 8,000 词元上下文报告每查询中位平均绝对差低于 0.04。

#### 分层窗口与插话回滚

记忆用两层限制把长度钉住：回合记忆在 \(B\) 个词元预算内钉住目标与安全规则，空间不够时先淘汰最旧且未钉住的事件；感知记忆只保留最多 \(W\) 个选定视觉帧，每帧至多 \(V\) 个词元。因此经过 \(F\) 帧后的留存前缀不超过 \(B+V\min(F,W)\)，固定预算下最多为 \(B+VW\)。原文取 \(B=256\)、\(V=128\)，\(W=8\) 时上限 1,280 个词元，\(W=2\) 时上限 512 个词元；循环状态大小不随流长增长，缓存管理只做钉住、淘汰和截断，不是从外部语料检索。

插话回滚处理的是谁说、何时说的问题。假设机器人已经生成回复 \(y_{1:g}\) 但尚未播放完，用户在第 \(s\) 个词元处打断，正在播放或已播出的前 \(s\) 个词元保留，未播放后缀 \(y_{s+1:g}\) 不能继续留在历史里，于是被替换为固定中断标记；随后把注意力 KV 截到该边界，并把 DeltaNet 的卷积与循环状态恢复到同一边界。原文在已知从句边界上做配对测试：满回复历史会让模型把未播放的词当成已说，替换为标记后这类假确认归零。真实系统若自行估计截断点，误差仍会影响回滚。

### 训练数据、冻结边界与部署时的前向因果

音频适配在约 2,100 h 双语语音上训练，数据混合 LibriSpeech、AISHELL-1、WenetSpeech、MUSAN 噪声、房间混响和 12.5% 的具身交互回放；附录规模表进一步表明不同检查点并不等同：9B 发布版累计 4,155 h、27B 主模型 2,078 h、较早期基线约 270 h。主音频评测使用每个划分 256 个样本、5 dB 子集 80 个样本，并列出 44 条英语机器人指令的逐话轮内容词 F1；噪声分贝与清音转写并列报告，避免只在干净条件比较。

可训练部分很窄：CTCAudioBridge、音频编码器最上面 8 层和秩 64 门控 AudioExpertLoRA 更新；冻结的视觉语言骨干、视觉编码器和已训练的视觉退出头在各音频检查点间共享，所以纯视觉或文本路径不因音频训练漂移。原文明确给出 CTC 对齐损失，却没有披露优化器、学习率、批大小、总步数和训练 GPU 型号或时长，不能按常规配方代填；也没有端到端训练语音合成器。

部署按新到分块向前推进，不做反向扩散采样，也不先从外部数据库检索再融合。每个 0.5 s 音频块先过声学门，再走 CTC 软桥接；视觉按目标 20–30 Hz 逐帧；到中段退出层后只有事件触发才请求深跑，后台补算由同步事件保证就绪。深跑输出规划或控制代码，同时写回任务记忆；若播放被打断则按前述边界截断。9B 以原生 BF16 部署以保留完整轨迹精度，27B 在单张 32 GB GPU 上用前 32 层 8 位、后 32 层 4 位的混合精度，原因在后文量化结果中展开。

### 12 组语音、闭环控制与六项实机任务的结果

#### 语音与机器人指标

主语音比较在统一 12 组未见测试上给出，入口阈值 \(\tau=0.50\)，外部 ASR 串接方案共享相同图像、提示、贪心解码与评分器，差别在语言模型权重；专用识别与全模态模型则按其可用形态比较。指标方向要分清：词错误率（WER）和字错误率（CER）越低越好，内容词 F1、召回与任务成功率越高越好，误报率与延迟越低越好。英语机器人指令的 99.85% 不是把 44 个话轮的所有词合池，而是先按每话轮算内容词集合的调和重叠 \(2|G_i\cap P_i|/(|G_i|+|P_i|)\)，再对 44 个话轮做宏平均；因此短话轮与长话轮权重相同。

在干净转写上，专用识别与全模态模型仍领先：Qwen3-Omni-30B-A3B 的英语 WER 为 3.37%、普通话 CER 为 0.61%，而 OmniRUA-27B 为 6.88% 和 4.20%，OMNIRUA-9B 为 7.74% 和 3.82%。但到机器人执行中的含噪英语指令，差距反转：OMNIRUA-27B 在 10 dB 达到 99.85%，比串接 Whisper-large-v3-turbo 或 Qwen3-ASR-1.7B 的 27B 文本管线高 13.7 到 27.5 个百分点；其 10 dB 象棋指令召回 100%、误停 0%，普通话 CER 的含噪表现则要按分贝分别看，5 dB 并非对所有专用识别器都领先。

代价在速度和资源口径。声学唤醒测 0.5 s 分块就绪后的短分块判断，OMNIRUA-9B 为 8.46 ms、27B 为 8.43 ms，含端到端等待时约 10.56/10.60 ms；与外部识别串接的 35.93–73.96 ms 相比，原文报告快 4.3–8.2 倍。单卡 OMNIRUA-9B 总显存 20.20 GB，低于 Qwen3-ASR 到 9B 管线的 21.33–21.94 GB；9B 在 10 dB 英语指令达 97.18%，在 100 条纯噪声上 0 次唤醒误报，而若干外部 ASR 在 32–50 条噪声上出现幻觉。原文没有人工听测，也没有用神经质量代理替代；这些数字证明转写、触发和抗噪，不证明合成语音自然度。

#### 流式复用结果

缓存复用、窗口记忆和回滚在固定配对样本上的结果由下表汇总；它检验不同机制是否必要，而不是与外部识别器的总排行榜。

| Ablation | Condition | OMNIRUA-9B | OMNIRUA-27B |
| --- | --- | --- | --- |
| Lazy KV Backfill | Query Only (No Prefix) | 0.0% | 0.0% |
| 8K Recall ↑ | Full Recompute on Trigger | 100.0% (191.1 ms) | 100.0% (556.2 ms) |
|  | Lazy KV Backfill (Ours) | 100.0% (50.2 ms, 3.8×) | 100.0% (96.8 ms, 5.8×) |
| Tiered-KV Memory | Recent Context Only | 0.0% | 0.0% |
| 300-Step Recall ↑(N=64) | Full History | 100.0% (1,785 ms) | 100.0% (3,070 ms) |
|  | Tiered-KV O(1) (Ours) | 100.0% (589 ms, 3.0×) | 100.0% (1,533 ms, 2.0×) |
| Barge-In Rollback | Full Reply | 87.5% | 100.0% |
| False Confirmation ↓(N=64) | Spoken Prefix + Marker | 0.0% | 0.0% |

表中 8K 与 300 步召回要求对象词和目的地词同时命中；回填时间只算前台等待，不含后台补算，所以 3.8 倍和 5.8 倍不是端到端墙钟加速。两种模型在完整重算、异步回填、完整历史、分层缓存和带标记回滚下达到表内相应的 100.0% 或 0.0% 目标，而只给查询、只留近期上下文或保留未说后缀则分别跌到 0.0% 召回或 87.5%/100.0% 假确认。代价是分层方案在 300 步仍要 589 ms 和 1,533 ms，且回滚测试使用已知截断边界。

#### 闭环与实机

LIBERO-Live 的 8 项未见任务用 3 个种子、共 264 个回合：9B 把监控从 2 Hz 升到 20 Hz 后，突变召回由 71.4% 升至 90.0%，但突变任务成功率只有 8.3%、低于 2 Hz 时的 12.5%，代价还包括 20 Hz 下 2.72% 的误抢占（275/10,130）。27B 混合精度相对 9B 把 20 Hz 误报降低 3.3 倍，并在突变任务成功率上追平双卡 BF16 LiveRUA-27B 的 41.7%，不过静态执行、语音打断和目标切换仍落后，纯视觉突变召回也仅 15.0%。RUABench Dyn-17 上所有系统任务成功率均为 0.0%，只能比较进度分；9B 中段早退在 10 Hz 把进度分从 3.84 提高到 5.84 且 0/14,479 次误停，云端参考模型分数为 13.43，27B 在 3 路并发负载下因 105.5 ms 中位延迟超过 100 ms 预算出现排队，进度分只有 3.75。

在单张 RTX 5090 上，9B 用 1.0 倍实时速度完成六项桌面任务：监控 27–35 Hz，从音频分块就绪到发出机械臂停止命令 57–85 ms，重规划 0.31–1.07 s，最多 1,183 帧无视觉误停；每项另做 30 次，共 180 次，成功率 86.7%–100.0%（167/180）。这些时延不含采集缓冲和机械制动，遥测是每项任务的一份代表运行，不能当作平均值；成功率与遥测应分开看。不截断的 17,000 词元历史曾陷入感知循环，而分层压缩到约 500–700 词元后维持 1.0 倍实时；短前缀回填单独的加速约为 1.05–1.12 倍，不能拿长上下文的数倍前台加速替代。

### 消融拆出的增益、阈值代价与四比特量化陷阱

#### 桥接与退出深度

同一 27B 骨干与 648,000,000 参数音频编码器的 5 路对比把增益分得很清楚：无 CTC 的朴素连续投影在未见机器人指令上只有 28.20% 的 F1，先把 CTC 结果取离散最大值再送入语言骨干为 67.57%，去掉声学残差、只留软词嵌入加到 84.31%，完整软词锚定加声学残差到 97.53%。声学残差的收益在机器人指令上最明显，但并非每一列转写都同步变好，例如普通话干净字错误率在去掉残差时反而略低（15.87% 对 16.54%），说明词义对齐与声学细节各有代价；这组表只有 26 条未见指令，不能当作全语料定论。

退出深度并非越深越好。用 3 个种子在 1,200 帧验证流上扫层，9B 在第 20 层与全深度异常检测达到 98.5% 的相对准确率，并以约 1.6 倍速度提高吞吐；27B 的较浅退出层检测分数也不低于很深的全层。部署退出头分别在 9B 第 20 层和 27B 第 32 层使用各自阈值。把上层注意力层重复 \(K=2\) 或 \(K=3\) 次没有统计显著的规划收益：\(K=2\) 仅提高 2.1 个百分点，配对精确检验 \(p\ge 0.50\)，\(K=3\) 反而下降，延迟却增加，因此深跑保持单遍。

触发规则消融显示，语音与视觉都要求连续两步会把 192 条紧迫指令的召回从 9B 的 98.44%、27B 的 95.31% 降到 48.96% 和 33.33%，并增加 500 ms；改成视觉 2 帧、语音一块则保持原召回并把 RoboDojo 上的 2 帧视觉误停压到 0/1,050。空间前 8 块差分再把 27B 无差分时的单帧误报 153/1,050、2 帧误报 33/1,050 压到单帧 11/1,050、2 帧 0/1,050；但若只做单帧确认，即使有空间差分，9B 和 27B 仍分别有 3/1,050 和 11/1,050。

原文用三面板诊断把语音梯度尺度、早退速度与检测质量、分层缓存的活跃内存放在同一组证据里，恰好对应前面的桥接、退出深度与缓存机制。

![原论文 Figure 3：Speech Gradient Alignment, Early-Exit Speed-Accuracy Tradeoff, and O(1) Memory.](/audio-research-portal/images/papers/2612.45239/figure-1-259d62a11b3a5487.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 3）

*论文图 1：语音梯度、早退速度与检测质量、分层缓存内存的三面板诊断（原论文 Figure 3）。*

按原文对这些诊断的定量说明，子图（a）中把语音压到文本尺度的朴素投影第 0 层梯度为 775.9，视觉尺度投影为 43.8，完整 CTC 桥接为 46.3，约缩小为原来的 1/16.8，且完整桥接的第 64 层激活与原生文本相差不超过 0.3%；子图（b）中 9B 部署退出头在第 20 层、阈值 0.70 时以 36.5 Hz 达到 84.0%，27B 部署退出头在第 32 层、阈值 0.50 时以 22.5 Hz 达到 83.0%；子图（c）在 1,328 帧时把 27B 的 KV 加循环状态从 10.79 GB 降到 228 MB，把 9B 从 5.37 GB 降到 90 MB，这一活跃内存口径不含另计的 DeltaNet 快照和回填缓冲，27B 全组件约 385.50 MB。

#### 量化语法与控制

把整模型压到单卡 32 GB 时，只看“能生成合法代码” 会得出相反结论；下表在 96 项未见操作代码任务、温度 0.6、2,048 词元上限下同时列出骨干显存、合法语法率、动作调用数和相对 BF16 的目标匹配。

| Model & Precision | VRAM (GB) | Exit (Hz) | Valid Code | Motion Calls | Obj. vs. BF16 |
| --- | --- | --- | --- | --- | --- |
| 9B BF16 (Native) | 17.63 | 34.5 | 82.3% | 10.72 | – |
| 9B W4-NF4 (g64) | 7.96 | 30.2 | 96.9% | 7.03 | 35.5% |
| 27B BF16 (Native) | 51.06 | 21.4 | 90.6% | 9.00 | – |
| 27B W4-NF4 (g64) | 17.28 | 21.6 | 99.0% | 6.21 | 41.9% |

表中最醒目的是语法成功率上升：9B 由 82.3% 到 96.9%，27B 由 90.6% 到 99.0%，骨干显存也由 17.63/51.06 GB 降到 7.96/17.28 GB。但这不是控制能力提升：动作调用数从 10.72 降到 7.03、从 9.00 降到 6.21，与 BF16 的目标对象一致率只有 35.5% 和 41.9%；原文进一步发现 27B 纯四比特把第 32 层早退置信度由 0.999 压到 0.32，导致插话召回降到 0/10。前 32 层 8 位、后 32 层四比特的混合精度以 23.4 GB 恢复该置信度并在长预填下避免显存不足，因此实际部署选择原生 9B BF16 或 27B 混合精度，而不以合法语法率单独判定纯四比特可部署。

### 哪些结论只到当前边界，复现还需要什么

首要边界是任务覆盖。论文把语音合成留作独立下游模块，干净听写仍由专用识别和全模态模型领先；9B 在满深度生成时对闲聊式象棋对话仍有 6.25% 的误停（1/16），虽然早退监控的误停为 0。单卡统一模型在静态执行和目标切换上仍落后双卡 BF16 双模型，RUABench Dyn-17 的任务成功率所有系统都为 0.0%，循环层深度在在线强化学习和高速接触任务中也未验证。把语言分数或桌面成功率外推到开放物理环境并不成立，部署仍需速度、力矩和工作空间安全约束以及独立急停。

统计和测量口径也限制了外推。主语音表多数只给点估计，未报置信区间；英语机器人 44 个话轮、每个测试划分 256 条、5 dB 子集 80 条、实机每项 30 次这些样本量并不大，尤其实机遥测是每项任务的一份代表运行。3 个种子的闭环结果才带标准差，而实时预算判断依赖 RTX 5090 或 B200、是否 3 路并发等条件。回填速度排除后台耗时；声学唤醒数值不含完整音频捕获或端到端等待；停止命令时延不含采集与制动。文中没有 MOS 等人工听测，也没有报告说话人分离或真实多说话人重叠的专门验证。

复现时应区分代码、权重与整套系统三件事。作者代码仓库当前可访问，README 已标出安装和推理能力但文档不完整；9B 与 27B 权重下载链接当前可用，这支持复现模型前向与部分脚本。完整闭环还依赖机械臂、相机、麦克风、LIBERO-Live、RUABench 等环境，原文也没有明确说明训练语料与演示是否公开可用；训练硬件、优化器、学习率、批大小和总步数同样未披露。因此可从公开代码与权重复现推理链，却不能仅据这些链接断言全部训练、实机和安全结论可一键重跑。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz PCM 音频，0.5 s 分块，编码特征帧率 12.5 Hz；视觉监控目标 20–30 Hz，实验常按 30 Hz。两层声学门 GPU 判断约 8.46–9.42 ms（OMNIRUA-9B）或 8.43–8.58 ms（OMNIRUA-27B），端到端等待约 10.56–10.60 ms；原文未披露码率、编码前瞻窗口和实时因子，实机以 1.0 倍实时运行。
- **训练与评测数据**：约 2,100 h 多语种语音训练，含 LibriSpeech、AISHELL-1、WenetSpeech、MUSAN 噪声、房间混响与 12.5% 具身交互回放；附录规模表列 9B 发布版累计 4,155 h、27B 主模型 2,078 h、早期基线约 270 h。评测含 12 组双语语音、44 条英语机器人指令、LIBERO-Live、RUABench Dyn-17、RoboDojo-42 及六项实机任务。
- **算力与训练耗时**：原文未披露训练 GPU 型号、数量和时长；推理在单张 RTX 5090 或 B200 上评测。单卡 RTX 5090 上 OMNIRUA-9B BF16 总显存 20.20 GB，27B 原生 BF16 为 54.23 GB，需混合精度才能压到 32 GB 卡内。
- **核心超参数与配置**：CTC 非空白保留严格大于 0.15；两层声学门与早退层判断用语义阈值 0.50，英文和普通话相同；视觉异常需连续两帧，正文阈值 0.70，部署 9B 为 0.70、27B 为 0.50。AudioExpertLoRA 秩 64、缩放 128，更新音频编码器顶 8 层；分层窗口 W=8 或 2，B=256，V=128；退出层为 9B 第 20/32 层、27B 第 32/64 层。音频评测用贪心解码，代码审计用温度 0.6、0.2 与贪心；优化器、学习率、批大小和训练步数未披露。
- **推理速度与部署开销**：单张 RTX 5090 上，OMNIRUA-9B BF16 占 20.20 GB，实测 27–35 Hz，发出停止命令 57–85 ms，重规划 0.31–1.07 s；27B 混合精度占 23.4 GB。B200 三路并发下从音频块就绪到首个深跑词元的中位时延为 92.92 ms（9B）和 166.42 ms（27B），第 95 百分位为 130.71 ms 和 200.24 ms。原文未给统一实时因子或端到端网络时延。
- **开源产物与协议状态**：作者代码仓库当前可访问，README 标明支持安装与推理但覆盖不完整；9B 与 27B 权重链接当前可下载。训练语料与演示是否公开未明确。上述公开物支持推理复核，不等于整套实机系统可直接运行。
- **附录与补充材料要点**：附录 A.1–A.8 汇总完整 9 列转写、5 路桥接消融、并发中断时延、缓存与分层内存、3 种子早退和闭环、触发确认、量化及上层重复审计，并列出检查点规模与若干内存估算。附录未披露优化器、学习率、批大小或训练硬件。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.45239v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在未见双语与象棋音频测试中，27B 的 10 dB 英文机器人命令 F1 达 99.85%，象棋召回 100% 且零误触发，同时纯噪声误唤醒为 0/100。

- 核心优势：五路桥接消融在同一 27B 骨干和音频编码器上把机器人命令 F1 从 28.20% 提升到 97.53%，并验证非音频路径最大对数几率差为 0.0。

- 核心优势：真实 RTX 5090 上 9B 达到 27–35 Hz 监测、57–85 ms 停止命令和 167/180 任务成功，具备端到端部署实测而非仅离线模拟。

- 主要短板：干净双语听写仍落后专用 ASR，27B 英文 WER 为 6.88% 而 Qwen3-Omni 为 3.37%，中文 CER 为 4.20% 而其为 0.61%，且 9B 完整深度闲聊误触发为 6.25%。

- 主要短板：回滚定量只覆盖已知从句边界，Lazy KV Backfill 精确等价仅限固定前缀与精确算术，BF16 仍有非零误差，因此结论不能无条件外推。

- 主要短板：正文称 K=2 最多提高 2.1 个百分点且配对检验 p≥0.50，但共享 KV 加噪声 KL 行从 K=1 的 72.9% 变为 76.0% 和 77.1%，原文未解释这一表文口径差异。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
