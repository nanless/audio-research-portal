---
title: "NAJD: A Parameter-Efficient End-to-End Speech-to-Speech Assistant for Gulf Arabic with a Focus on Najdi"
date: 2026-12-30
draft: false
tags: [语音对话系统, 语音识别, 文本到语音, 低资源, LoRA]
categories: [论文速递]
description: "论文以冻结语言骨干承载聆听、应答与发声三个小部件，把纳吉迪听写 CER 从 64.0% 降到 7.7%，并使系统口说回答正确率达到 26.6%，但收益受合成对话、单一合成音色和分阶段非全双工执行约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46332"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "NAJD：冻结骨干上的高效纳吉迪语音助手"
paper_digest_original_title: "NAJD: A Parameter-Efficient End-to-End Speech-to-Speech Assistant for Gulf Arabic with a Focus on Najdi"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46332v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46332v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46332v1.pdf"
paper_digest_version_manifest_sha256: "367b55cea489db0a481f7887e6edba8ebc9b4a5a7f80f0210ab99c750a14d434"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"method","id":"method.lora","label":"LoRA"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文以冻结语言骨干承载聆听、应答与发声三个小部件，把纳吉迪听写 CER 从 64.0% 降到 7.7%，并使系统口说回答正确率达到 26.6%，但收益受合成对话、单一合成音色和分阶段非全双工执行约束。"
paper_digest_reader_sections: [{"heading":"低资源纳吉迪方言助手为何要分离聆听、应答与发声","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结骨干上的三处增量与两遍执行","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"聆听适配器怎样压缩帧序列并接上冻结骨干","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练、说话人筛选与受保护的偏好优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"聆听、理解、发声与完整问答的分层评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、偏好轮次与错误分布揭示的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成分布、单音色与复现部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Jumana Alsubhi"},{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Ahmed Alhusayni"},{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Abdulrahman Gharawi"},{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Israa Hamdine"},{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Ibrahim Aldailami"},{"affiliations":["Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia"],"name":"Ahmad Shabana"}]
paper_digest_abstract_sha256: "338e2519d0ac2ddcbacf3c50acf2d8d376fe159e8894337a6987128d998e7c13"
paper_digest_sidecars: {"citation.bib":{"sha256":"b87b6d46c2c8042b2f3c488c89a8c5677a911a79a23d212bda8beacf9ae3dfef","url":"/audio-research-portal/client/papers/2026-12-30/2612-46332/citation.bib"},"citation.json":{"sha256":"50d93194e57a02bd51b0e75d89248671d1071fb9f164e245c257a6a1f8721fef","url":"/audio-research-portal/client/papers/2026-12-30/2612-46332/citation.json"},"citation.ris":{"sha256":"ca3560fb0cd2451b2f8e785e10e3af5990c2039b13a95c1ecf30f3b5fd2e5dbb","url":"/audio-research-portal/client/papers/2026-12-30/2612-46332/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9ff2789858c6a879a1b664ed9610bd1918b665991cbbfb7a5f38e38ee5c11b1b","url":"/audio-research-portal/client/papers/2026-12-30/2612-46332/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f842e8c85410f682a33b1d9afae13a9756347c8aa1acc06b7d5dc57c16f621af"
paper_digest_api_reader_plan_sha256: "8cf28cd855726e0203af4aa444f574736791ec7fa2dd9fc7ab2f4b94d4baefd8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "24657c3a6e407e7b3ac1d8d78762fb59a5b4540ab067bb4369271967043f9973"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b45c2a7c8d71246ce83c5949316c49c09ab0aa14d214104448fbe6ef7537665e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "330a784a5eecf50d77e71cb86562a9f9b84e26d7391319dd204c9cc6f9c85acf"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f257ddbd3b123b925a3e9da431b9cac337479a2434bfc77e03d03c6379f9cad2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 NAJD：冻结骨干上的高效纳吉迪语音助手

> 英文题目：*[NAJD: A Parameter-Efficient End-to-End Speech-to-Speech Assistant for Gulf Arabic with a Focus on Najdi](https://arxiv.org/abs/2612.46332v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.8/10 | 技术严谨 7.4/10 | 实验充分 7.3/10 | 清晰度 7.2/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.9/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Jumana Alsubhi：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia
- Ahmed Alhusayni：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia
- Abdulrahman Gharawi：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia
- Israa Hamdine：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia
- Ibrahim Aldailami：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia
- Ahmad Shabana：Naseej Innovation Lab, Naseej Technical Company, Riyadh, Saudi Arabia

## 📌 核心摘要

**问题与瓶颈：** 论文关注如何让小规模音频语言模型听懂 Najdi 口语问题、用 Najdi 短答并朗读出来。起始的 LFM3-Audio-2B 约含 20 亿参数，其原有音频编码器在 SADA 的留出 Najdi 语音上字符错误率（CER，越低越好 ↓）为 64.0%。完成方言监听适配但尚未做回答训练的监听模型，有 85% 的回复只是重复问题；同时，公开的 Najdi 转录语音和口语助手对话数据均有限。

**核心思路与架构：** 系统冻结 1,729M 参数的语言骨干，把听、答、说分别放入独立训练的小组件。冻结的 Ara-BEST-RQ 第 17 层以每秒 25 帧输出 848 维特征，经 7.67M 参数的适配器合并相邻帧并映射为每秒 12.5 个 2,048 维向量；骨干的 153 个线性层上分别挂接响应 LoRA 和发声 LoRA，各约 16.47M 参数。第一遍只启用响应 LoRA 写出文本答复；第二遍读取固定语音合成提示和已完成答复，再启用发声 LoRA，由重训的 83.9M 音频头生成 12 个码本索引，并交给冻结解码器输出波形。听与答合计训练 24.1M 参数，三阶段合计更新 124.5M 参数。

**关键结果与代价：** 最终监听模型的 Najdi CER 为 7.7%，低于原始模型的 64.0%，在六个比较系统中仅高于一个专用系统；但在干净标准阿拉伯语和 FLEURS 上，部分公开识别器仍更强。10 h 数据的对照中，冻结 Ara-BEST-RQ 加适配器为 12.2%，适配原编码器为 19.1%；增加更可靠的录音可继续降低 Najdi 错误率，但加入部分 silver 数据会提高 FLEURS 错误率。回答训练把“只复述问题”的比例降至至多 2%，CER 上升不到 1 个点。最终发声器在 60 条留出文本上的 CER 为 3.5%（监听模型判定）和 4.1%（Whisper large-v3 判定），同文本参考录音均为 1.6%。在 500 条口语 Najdi 问题上，系统答对 26.6%，原始模型为 1.2%；两名母语者对随机抽取的 30 条语音答案给出 3.72/5 的平均清晰度。

**边界与深读导览：** 发声器只用单一合成声音，端到端测试的问题由两种合成声音朗读，人工复核仅 30 条，26.6% 的绝对正确率也说明其距离可靠日常助手仍有差距。公开评测与许可主要支持研究用途，论文未给出推理时延、吞吐或实时因子（RTF，越低越好 ↓），系统按完整答复生成后再合成语音，属于逐轮处理而非全双工。标准偏好优化会伤害小发声器，受保护版本虽把 CER 拉低约 5 个点，但相对起始模型的变化区间跨零，最终系统没有采用；深读时应重点核对冻结编码器与跨语种退化之间的取舍、两遍式结构如何保持文本不变，以及自动判官和母语者评分的差距。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 低资源纳吉迪方言助手为何要分离聆听、应答与发声

纳吉迪方言是沙特中部日常口语，公开可转写语音远少于现代标准阿拉伯语。论文以约 2,000,000,000 参数的 LFM3-Audio-2B 为起点，在保持语言骨干权重不变的条件下，让系统听懂纳吉迪问题、用纳吉迪文本作答，再把答案说成语音。输入为语音问题，输出依次为文本答案和 24 kHz 语音答案；系统按轮次工作。

主要瓶颈有三处。发布版在留出纳吉迪语音上的字符错误率（CER）为 64.0%，显示听写路径对该方言的适应有限；其自有音频编码器在冻结特征探针中的中位 CER 为 31.4%，弱于阿拉伯语自监督编码器。其次，公开语料对带助手的口语纳吉迪对话覆盖仍少，应答阶段因而采用构造的合成对话；发声阶段使用单一合成音色的约 47 小时语音。最后，新能力若写入共享权重，发声训练可能影响既有文本回答，而训练全模型也超出小样本目标。

因此设计目标是把听懂、作答、发声分别放进小型可训练部件，共享冻结骨干，并让文本答案在有无语音时由同一组权重算出。评测沿链路分为聆听、知识保持、应答与理解、发声、完整问答 5 段；CER 作为主听写指标，因为方言正字法差异会放大词错误率（WER）。配合说话人相似度、语义评分与 2 名纳吉迪母语者的人工复核，可以同时考察可懂度、内容与代价。

### 冻结骨干上的三处增量与两遍执行

#### 相对基础模型改了什么

基础 LFM3-Audio-2B 包含约 2,000,000,000 参数的模型、音频编码器与投影器、语言骨干、音频头、编解码器。名义规模为：骨干 1,729M，隐藏维 2,048；原音频编码器 110M，投影器 5.8M，音频头 83.9M。NAJD 保留骨干与 LiquidCodec 解码器权重，将原音频编码器和投影器替换为冻结的 300M Ara-BEST-RQ 第 17 层和 7.67M 适配器；在骨干全部 153 个线性层上加秩为 16、缩放系数为 32 的低秩适配（LoRA）应答适配器，共 16.47M；再为第二轮加同规模的发声适配器，并训练一份 83.9M 音频头。

三类增量合计 7.67M、16.47M、16.47M 与 83.9M，即约 124.5M；聆听和应答训练前两项，共 24.14M，约为冻结骨干 1,729M 的 1.4%。发声适配器相当于开关，第一遍关闭、第二遍开启，使发声能力留在文本生成路径之外。音频头、适配器和骨干的边界清楚：前者输出码本索引，骨干提供隐藏状态，声码器把码本还原成波形。

#### 一轮请求的两次前向

一轮请求先由语音转为文本。用户语音经冻结 Ara-BEST-RQ 与适配器变成骨干可读向量，骨干在应答适配器开启、发声适配器关闭时贪心解码纳吉迪文本答案。随后进入独立的第二遍：输入采用固定提示 c“Perform TTS in Arabic using a male voice.” 和已完成的文本答案；推理时答案去掉标点。此时应答适配器与发声适配器都开启，骨干隐藏状态由重新训练的音频头变成每帧 12 个码本索引，再由冻结的 LiquidCodec 解码器流式合成 24 kHz 波形。

这种安排把“说什么” 和“怎么说” 分开。按原文，第一遍含应答适配器，第二遍再叠加发声适配器；相同贪心解码下，文本答案在有无说话路径时保持一致。发声适配器与音频头训练期间，聆听适配器、骨干和应答适配器保持冻结，语音训练因而与既有听写和回答隔离。第二遍输入只含提示与文本答案，避免发声阶段重新解释问题。代价是文本答案完整写成后才开始发声，系统按轮次完成输出。

信号规格上，LiquidCodec 把 24 kHz 波形编码为 80 ms 一帧，即每秒 12.5 帧，每帧 12 个码本索引；音频头把 12 个码本随机分成 3 组、每组 4 个，分 3 次条件预测，已预测帧再回灌骨干以生成下一帧，任一码本采到保留结束码即停止。现有材料明确输出采样率为 24 kHz，聆听输入波形的重采样率另待说明。

### 聆听适配器怎样压缩帧序列并接上冻结骨干

#### 层选择与适配器公式

编码器选择先由冻结特征探针完成。作者取 SADA 的 600 条纳吉迪、600 条 MSA 片段与 ClArTTS 的 300 条古典阿拉伯语录音，按说话人切分；词级探针用一层双向 GRU 的 CTC（连接时序分类）头训练 4,000 步，在 201 条未见说话人纳吉迪片段报告 CER 中位数；方言探针在 1,200 条说话人不重叠片段区分纳吉迪与 MSA 并报平衡准确率。Ara-BEST-RQ 的 13.0% 为 8 个编码器中最低，方言分离准确率 0.871 也最高；次优编码器为 0.853，自有编码器为 0.752。24 层中第 17 层在两项探针都最佳，故被选中。

选定第 17 层后，第 \(t\) 帧为 \(s_t\in\mathbb{R}^{848}\)，每秒 25 帧。适配器先分别做层归一化，再把相邻的 \(2k-1\) 与 \(2k\) 2 帧拼接成 1,696 维 \(z_k\)；随后按 \(u_k=W_2\mathrm{Dropout}(\mathrm{GELU}(W_1z_k+b_1))+b_2\) 映射到 2,048 维；最后按 \(v_k=g u_k/\sqrt{(1/d)\|u_k\|_2^2+\epsilon}\) 做均方根缩放，其中 \(d=2,048\)，\(g\) 是学习标量并初始化为骨干词嵌入的平均均方根。拼接让骨干每秒读 12.5 个向量，降低序列长度；归一化与 \(g\) 把新模态放到词向量相近的数值尺度。

2 帧合一需要与压缩代价平衡。原文在 10 小时语音上比较：2 帧合一时 CER 为 12.2%，4 帧合一时升到 14.1%，所以保留 2 帧。适配器有 7.67M 参数，输出每秒 12.5 个 2,048 维向量，直接占据聊天模板用户回合中的音频位置。

下面的结构图把第 17 层每秒 25 帧的 848 维输入、相邻 2 帧的层归一化拼接、两层全连接映射、均方根缩放与最终每秒 12.5 个 2,048 维输出串在一起。按这些维度检查，可以分清适配器内部表示与送入冻结骨干的向量，避免把中间宽度误当作骨干输入。

![原论文 Figure 3：The adapter, with the symbols of (1)–(3).](/audio-research-portal/images/papers/2612.46332/figure-3-373dc53e2de9c42e.png)

*论文图 3：聆听适配器把每秒 25 帧的 848 维特征两两合并、投影并归一化为每秒 12.5 个 2,048 维向量（原论文 Figure 3）。*

流程中进入骨干的只有最后的 \(v_k\)，每 2 帧产生一个向量，因此时间分辨率从每秒 25 帧降为 12.5；中间 1,696 与 2,048 维属于适配器内部宽度。缩放前的 \(u_k\) 由适配器内部处理，均方根缩放与学习标量 \(g\) 让新模态以接近词嵌入的幅度进入骨干，保持骨干权重不变，并保留可训练的入口尺度。

#### 一秒语音如何贯穿全链路

取一段 1 秒语音作算术例子：编码器第 17 层产生名义上 25 个 848 维帧；每 2 帧组成一个 \(z_k\)，适配器输出每秒 12.5 个 2,048 维 \(v_k\)。端点落在奇数帧时，最后一个未配对帧的处理方式有待补充说明，因此这里采用标称速率。聊天模板可放入 15 个提示词元、音频向量和 5 个尾部词元，教师只对转写词元计算下一词交叉熵；生成文本最多按每秒 8 个词元再加 16 个词元的规则贪心解码。

文本答案写完后再走第二遍。该遍把提示 c 与答案文本词元送入同一冻结骨干，骨干隐藏维为 2,048；发声适配器开启后，每个输出位置交给音频头。音频头以 3 组、每组 4 个码本索引的次序预测一帧，对应 80 ms、每秒 12.5 帧；生成帧再回灌作为下一时间步输入。于是 1 秒目标语音标称对应 12.5 帧的码本索引，边界取整和结束码出现时刻由实际采样决定。码本帧经冻结解码器变成 24 kHz 波形，推理时只有这段波形可以流式送给用户，文本阶段已经完成。

### 三阶段训练、说话人筛选与受保护的偏好优化

#### 真实语音与说话人身份

聆听使用真实语料。SADA 的 668 小时沙特电视语音经自动清洗，从官方训练划分取金标与银标两层。金标要求人工转写与 Whisper large-v3 的 CER ≤ 30%，并满足重叠语音、说话人离群、对齐失败或不匹配、识别幻觉、性别不符、怪字符与强制切断等检查项均无异常，带宽 ≥ 5 kHz，且 UTMOS（一种预测语音质量的客观分数）≥ 数据集第 25 百分位；银标允许与 Whisper 的 CER ≤ 45%、允许说话人离群，同时排除重叠语音、对齐失败与幻觉。

SADA 的说话人标签只在单个节目内有效，跨节目的同名标签需要另行判断。作者用 ECAPA-TDNN 说话人确认模型为每个片段取声音嵌入，按节目与标签求质心，再在全数据上以平均连接聚类和余弦距离 ≤ 0.35 合并声音簇；片段到本簇质心相似度 < 0.45 则标为说话人离群。每个声音簇在每一层最多贡献 3 小时，避免少数主持人主导数据；金标来自 812 簇，银标来自 1,415 簇。训练含 27.4 小时金标（20,560 个片段）、17.0 小时银标（17,110 个片段）、说话人 A 的 65.0 小时近纳吉迪海湾阿拉伯语和说话人 B 的 55.5 小时纳吉迪，共 164.9 小时。

声音簇按小时划出 15% 测试、5% 开发，保证说话人不重叠；划分在节目片段层面存在交叉。官方测试中的“多说话人” 标记表示该段音频里有不止一位说话者，可能交叠或轮换；现有材料未提供逐时刻说话人分离记录，因而只能描述片段层面的说话人情况。训练筛选明确排除重叠语音，入选训练片段至多一位说话者。

#### 听写、应答与发声的目标

聆听阶段冻结 Ara-BEST-RQ 第 17 层，特征一次计算后存成半精度，反向传播只经过适配器与应答适配器。输入用系统指令“Perform ASR in Arabic.”、仅含音频向量的用户回合和转写回复，损失是转写词元的下一词交叉熵。优化器为 AdamW，适配器与应答适配器学习率分别为 0.001 和 0.0001，权重衰减 0.01，前 5% 步数预热后余弦衰减，梯度裁剪 1.0，批大小 8，使用 bf16；SpecAugment 遮蔽最多 2 段各 ≤ 20 帧与最多 2 个 ≤ 64 通道的特征带。数据过 3 遍，按 200 条固定开发片段的最低损失选轮次，同一配置训练 3 个随机种子。

应答阶段继续训练应答适配器，聆听适配器冻结。每个样本是一轮合成对话：语音问题经聆听路径，前面轮次作上下文，系统要求用纳吉迪回答，助手纳吉迪回复作为下一词预测目标；为保留听写能力，每遍数据还回放 6,000 条 SADA 金标纳吉迪片段并给转写指令。训练 2 轮，批大小 8，AdamW 学习率 0.0001、权重衰减 0.01、前 5% 预热后余弦；共 21,581 个训练回合与 300 个留出回合，训练 3 个种子。

发声阶段训练新的发声适配器和从发布版复制的 83.9M 音频头。数据为单一男声合成语音 17,663 段、约 47 小时，片段长 1 至 20 秒，按对话留出 8%；应答适配器加载并冻结，好让第二遍看到推理时的同一组权重。训练文本保留标点，目标是掩码预测：每帧 12 个码本中随机遮住一部分，只对可见码本条件预测被遮索引，结束帧始终预测以学会停止；这是按时间从已生成帧向下一帧预测的自回归方向。训练 2 轮、批大小 8，音频头与发声适配器学习率分别为 0.00005 和 0.0001，前 3% 预热；候选检查点只保留说话人相似度 ≥ 0.90 者，再取 Whisper large-v3 CER 最低者。

推理时第一遍文本贪心解码；第二遍音频帧采样温度 1.0、保留概率最高 128 项、重复惩罚 1.1。转写最多每秒 8 个词元再加 16 个词元。现有材料报告了训练硬件，对完整请求的首音频时延（TTFA）、实时因子（RTF）或推理显存另待说明，部署延迟需由实际运行测量。

#### 从候选片段到偏好梯度

偏好优化先由当前发声模块为同一文本采样音频，由聆听模型和指标打标签，选清晰好片段与最差坏片段组成偏好对；再比较策略与起始模块冻结副本给好坏片段的对数概率。损失由三部分组成：对偏好对做 logistic 偏好损失，DPOP 惩罚项在所选片段的对数几率变化为负时追加惩罚，另加所选片段的监督项。\(\beta=0.1\) 控制偏好温度，\(\lambda\) 控制惩罚权重，\(w_{\mathrm{SFT}}\) 控制监督项。梯度只经过发声模块生成的概率，聆听模型或识别器的评分作为标签。候选采样温度属于现有材料的待补信息。

第一合成音色（15.7 小时）的小发声模块暴露了失败：标准轮次用 800 条文本各采 4 条，保留 123 对，训练 2 轮，\(w_{\mathrm{SFT}}=0.1\) 且 \(\lambda=0\)。第二轮模型把 123 对全部记住并排对顺序，但所选与拒绝片段相对起始策略的对数似然一起降到约 −21 和 −146，重复短语片段占比从 3% 升到 18%，聆听模型 CER 从 8.9% 升到 12.8%，Whisper 从 9.0% 升到 12.5%。问题在于只奖励所选与拒绝对数似然之差，即使两者都更不可能也会获得相对收益。

#### 受保护轮次的门槛与检查

受保护轮次同时加入四类保护：只训 1 轮以限制记忆；加入 DPOP 惩罚 \(\lambda=5\) 并把 \(w_{\mathrm{SFT}}\) 提到 0.3，使干净所选片段与拒绝片段的概率一起保持稳定；给标签时把重复或额外词计为坏，避免把退化输出选成好；训练后按留出文本检查，门槛全部满足时才替换起始模块。学习率也同时降低，因此改进是联合效应。

在最终音色的受保护轮次中，好片段要求 CER ≤ 3%、无超过 0.6 秒的停顿、长度比在 0.85 至 1.2、说话人相似度 ≥ 0.95；坏片段包括 CER > 5%、停顿 > 0.8 秒、长度比超出 0.75 至 1.3、含额外词或未正常结束。最佳好片段与最差坏片段还需 CER 差 ≥ 3 个百分点，最多 2 对每文本且片段不重复；最终轮次只保留 Whisper large-v3 与聆听评分同序且差距 ≥ 2 个百分点的 599 对。训练后每 25 步在 100 条留出文本检查，仅当 CER 不更差、额外词片段占比相对起始增加 ≤ 2 个百分点且说话人相似度 ≥ 0.95 时才替换起始模块；更早的第一合成音色检查为 60 条文本，同样要求 Whisper CER 不更差且额外词增加 ≤ 2 个百分点。

下面的流程图固定了最终音色受保护偏好轮次的六步执行顺序，并把判断门槛放在流程末端。它从当前发声模块采样开始，经聆听模型评分与标签、同序配对、一次联合偏好训练，最后在 100 条留出文本上决定替换还是保留；该轮只检验最终音色是否还需要偏好优化，最终系统采用未经过偏好训练的权重。

![原论文 Figure 5：One guarded round of preference optimisation, with the settings of the round on the final talker.](/audio-research-portal/images/papers/2612.46332/figure-5-84d1735c89df053b.png)

*论文图 5：受保护偏好轮次：采样、聆听评分、标签配对、带 DPOP 与监督项训练，再按留出文本检查决定是否替换起始发声模块（原论文 Figure 5）。*

流程中每一环决定训练信号是否可靠：聆听评分先筛掉不清晰或长度失衡片段，坏片段只有在 CER 差 ≥ 3 个百分点且 Whisper 同序时才形成偏好对；训练后仍在 100 条留出文本上按不更差条件决定保留或退回。这样把偏好学习限制在可验证改进附近，避免把少量偏好对记忆成退化输出。

### 聆听、理解、发声与完整问答的分层评测

#### 测试划分与两种 CER 口径

各阶段使用各自的测试集。聆听测试包括作者自划纳吉迪 500 个片段（0.66 小时）、MSA 333 个片段（0.46 小时）、FLEURS 阿拉伯语 200 个片段、官方 SADA 测试 6,189 个片段（10.75 小时）以及 Casablanca 阿联酋 813 个片段；FLEURS 与 Casablanca 仅用于测试，训练与选型过程均排除在外。作答使用 300 个留出合成对话回合；发声使用 60 条留出文本的合成参考与 40 条系统自答；端到端使用 500 条纳吉迪问题，分别按口说和打字输入评测。各任务独立计分，子集表现对应各自任务边界。

字符错误率（CER）是主指标，可写成 \((S+D+I)/N\times100\%\)，其中分母 \(N\) 是参考字符数，\(S\)、\(D\)、\(I\) 为替换、删除、插入。协议 P1 去变音符号、统一字母形式、去标点并计空格，然后在整个测试集汇总字符错误，属于按语料字符合并；协议 P2 去空格、按每条话语计算 CER 再等权平均，属于话语级宏平均。两协议对长句与短句赋予不同权重，数值应分别理解。多数表用 P1，官方 SADA 与 Casablanca 另报 P2；作者划分整段解码，官方测试包含超过 20 秒的片段，故在安静点切成不超过 20 秒的块后逐块解码。

#### 统计、发声比值与裁判类型

聆听与应答各训练 3 个种子，报告均值与范围；发声模块每个训练 1 次。测试集不确定性以 2,000 次自助重采样得到 95% 区间，两个系统在同一条目上作配对自助比较。两组 3 种子实验的范围彼此分离时，才认定配置差异；只有单次运行的配置，与参照差超过 1.3 个百分点才越过随机波动门槛；95% 区间排除 0 时才认定差异。发声测试含 60 与 40 条，小于约 1 个百分点的差异落在区间噪声内。

发声同时由聆听模型与 Whisper large-v3 两个识别器评判，二者的训练数据均排除这两个合成音色；系统输出 CER 除以同评判、同文本参考录音 CER，得到比值 \(R\)，使不同文本可比。说话人相似度用 WavLM-base-plus-sv 说话人确认模型的嵌入余弦，时长比是合成片段长度除以参考片段长度。语义端到端由 DeepSeek-V4-Pro-0813 语言模型裁判评分，另有 30 条人工复核；神经识别器、语言模型裁判与人耳 MOS（平均意见分）属于不同证据来源，需分别陈述。

#### 聆听与知识保持

最终聆听模型在作者纳吉迪 500 个片段上 CER 为 7.7%（3 种子范围 7.6%–7.8%），低于 Cohere 的 8.7%、Qwen3-ASR 的 9.8%、Whisper large-v3 的 11.7% 与 FastConformer 的 13.5%，高于 Jais-ASR 的 6.9%，在 6 个系统中居第二低。MSA 为 4.7%，在 6 个系统中居第三低；FLEURS 为 9.5%，高于全部 5 个对照。官方 SADA 与 Casablanca 使用 SADA-only 模型：官方纳吉迪 P1 为 15.4%、P2 为 26.8%，与 Qwen、Cohere 互有胜负，Jais 仍最低；整体 6,189 个片段 P1、P2 为 24.4% 与 31.0%，与最强对照仍有明显差距。

换编码器前，作者用同一套小型 CTC 探针在冻结特征上比较了 8 个编码器：每个探针含一层双向 GRU、训练 4,000 步，并在未见说话人的 201 条纳吉迪片段上取中位 CER。这个图考察编码器特征的方言辨识能力，评价对象限于编码器探针；其中 13.0% 与最终系统 7.7% 来自不同测试集和不同模型，应按各自口径阅读。

![原论文 Figure 2：Encoder probe: median CER of the same small CTC head trained on the frozen features of each…](/audio-research-portal/images/papers/2612.46332/figure-2-f7642785ee6003ec.png)

*论文图 2：冻结编码器探针：8 个编码器在未见说话人纳吉迪片段上的中位 CER，Ara-BEST-RQ 最低为 13.0%，LFM3-Audio-2B 自有编码器最高为 31.4%（原论文 Figure 2）。*

图中 Ara-BEST-RQ 为 13.0%，Whisper medium 为 15.3%、Gemma 4 为 16.2%、w2v-BERT 2.0 为 17.5%、Whisper small 为 20.5%、mHuBERT-147 与 XLS-R 300M 各为 25.0%，LFM3-Audio-2B 自有编码器最高为 31.4%。排序在 10 小时全系统实验中保持：适配自有编码器 CER 为 19.1%，冻结 Ara-BEST-RQ 加新适配器为 12.2%，支持替换选择；探针结果用于编码器排序。

知识保持在 SADA-only 聆听模型上以纯文本零样本测试。MMLU 普通提示从 56.2% 到 56.3%，差 +0.1 个百分点（95% 区间 −1.5 至 +1.9 个百分点）；空推理块使模型立即作答时为 41.4% 到 47.5%，差 +6.1 个百分点（区间 +3.3 至 +9.0 个百分点）。ArabicMMLU 普通提示从 40.2% 到 47.3%，差 +7.1 个百分点（区间 +3.4 至 +10.7 个百分点）；空推理块从 43.2% 到 45.7%，差 +2.5 个百分点（区间 −1.1 至 +6.1 个百分点）。四组差异均为正，其中两项区间排除 0，另两项跨 0；确认的范围限于两项排除 0 的提升。

#### 应答、理解与表格

应答训练把复制问题的比例从 85% 降到 0%–2%，300 个留出回合对参考回复的字符 n-gram F 值（chrF）从 12.5 升到 23.4（3 种子 23.3–23.6）。代价是 CER 小幅上升：纳吉迪 7.7% 到 7.9%（3 种子范围 7.7%–8.1%），MSA 4.6% 到 5.0%（4.8%–5.2%），FLEURS 10.0% 到 10.8%（10.1%–11.5%），原文概括为不到 1 个百分点；听写回放使增幅保持在这一范围。

下面的精简表保留聆听、应答和额外自答变体三行点估计，逐列比较从语音、模型自身转写与参考转写翻译时的 chrF，以及从语音和自身转写得到的意义评分（0–100）。原始完整 Table XI 另含三个种子的范围行；表中 chrF 取 3 种子，意义分来自一次盲评，两类指标分别反映各自的评价安排。

| Model | chrF, three seeds Speech | chrF, three seeds Own | Meaning, one seed Gold Speech | Meaning, one seed | Meaning, one seed Own |
| --- | --- | --- | --- | --- | --- |
| Listening | 35.9 | 44.6 | 50.4 | 39.0 | 53.5 |
| Answering | 36.8 | 43.8 | 49.8 | 40.5 | 53.5 |
| Varianta | 39.5 | 45.4 | 52.4 | 45.8 | 47.5 |

从聆听模型到应答模型，语音翻译 chrF 由 35.9 升到 36.8，语音意义分由 39.0 升到 40.5，应答训练后语音理解保持在原水平附近。变体还学习发布模型对同一问题的自答，语音 chrF 升到 39.5、语音意义升到 45.8，相对聆听提升 6.8 分（区间 +1.8 至 +11.8 分）；同时自身转写意义从 53.5 降到 47.5，自身转写 CER 由 7.5%–8.1% 升至 8.6%–9.3%，表明额外答案数据带来语音理解收益，并伴随转写忠实度下降。

#### 发声与端到端问答

最终发声模块读 60 条留出答案文本，聆听模型评判 CER 为 3.5%（95% 区间 2.7%–4.3%）；Whisper 为 4.1%（区间 3.1%–5.3%）；同文本合成参考录音两者均为 1.6%，故比值 \(R\) 为 2.2 与 2.5。它说系统自己的 40 条答案时，对照答案文本的 CER 为 2.3%（区间 1.5%–3.3%）与 4.0%（区间 2.8%–5.6%）。WER（词错误率）分别为 12.5% 与 14.4%，参考为 6.6% 与 6.2%；与目标音色的说话人相似度 0.986，时长比 0.98。整体上发音清楚，错误率约为同文本参考录音的 2 倍，两者之间存在可测差距。

端到端 500 条纳吉迪问题由同一裁判打分。口说输入正确率 26.6%（95% 区间 22.8%–30.4%）；发布模型为 1.2%（区间 0.4%–2.2%），提升 25.4 个百分点（区间 21.4–29.4 个百分点）；打字输入为 33.4% 对 10.4%。系统口说和打字的 Najdi 平均分为 1.41 与 1.43（满分 2），口说时只有 0.6% 重复问题、0.0% 因词元上限截断。口说相对打字损失 6.8 个百分点（区间 2.4–11.4 个百分点），而同一问题转写 CER 只有 1.2%；这一差值提示主要损耗来自从音频生成答案，提示与训练分布的贡献仍需进一步区分。

分类上社交推理为 40%、日常规划为 38%、日常推理为 33%，方言词汇为 7%、方言语用为 6%，指向扩充训练对话与更大骨干的方向。人工复核覆盖随机分层的 30 题、2 名纳吉迪母语者：2 人认为正确率分别为 50% 与 20%，平均 35%（区间 22%–50%）；同 30 题语言模型裁判接受 10%，显示自动分数偏严，且人工样本规模为 30 条。清晰度平均 3.72/5（区间 3.32–4.07）；口音为 3.55/5，57% 的评分认为自然纳吉迪；这组结果来自 30 条人工意见，用于补充 500 条自动评测。

### 消融、偏好轮次与错误分布揭示的代价

#### 聆听路径的收益与反例

聆听设计存在代价与边界。监听同一批 27.4 小时金标数据，增加应答适配器把官方 SADA 多说话人 CER 从 42.8% 降到 35.1%、未知标签从 47.4% 降到 40.3%，自家纳吉迪从 10.3% 降到 9.6%，Casablanca 基本持平（17.4% 对 17.6%），FLEURS 从 9.8% 升到 12.0%，且种子范围分离。它用干净朗读 MSA 的一部分准确率换电视多说话人稳健性，这种取舍应完整陈述。

加银标使纳吉迪从 9.2% 降到 8.5%，同时使 FLEURS 从 12.0% 升到 13.4%，2 对种子范围分离；噪声转写对目标方言有益，也会损伤域外标准语。4 帧合一把 CER 从 12.2% 升到 14.1%；秩 64 应答适配器增至 73.55M，CER 保持 9.6%；先冻结适配器的方案在 10 小时处为 11.6%，与同时训练的 11.5% 相近，在 27.4 小时处为 10.4%，相对参照 9.6% 上升 0.8 个百分点。两层 Transformer 适配器的 91.30M 方案为 12.7%，原文提醒它同时使用更低学习率 0.0001 且没有 SpecAugment，因素未隔离，层数的作用需另作检验。

#### 偏好优化的联合效应与判分分歧

在 100 条测试文本上，作者把标准轮次、受保护轮次、二者之差，以及从第一合成音色换到最终音色且未做偏好训练的结果，放在同一配对坐标中比较。横轴是训练前后 CER 的配对变化，负值表示错误下降，误差线是 95% 自助区间；蓝色圆点由聆听模型评分，橙色方块由 Whisper large-v3 评分，二者都在相同的 100 条文本上比较。

![原论文 Figure 6：Paired change in CER (P1, points) with its 95% interval over 100 texts, by two judges.](/audio-research-portal/images/papers/2612.46332/figure-6-c753ed6bb2a0e56b.png)

*论文图 6：100 条文本上 CER 配对变化与 95% 区间：标准轮次变差，受保护轮次避开标准轮次的伤害，换用最终音色且无偏好训练带来最大改进（原论文 Figure 6）。*

标准轮次相对起始音色在聆听与 Whisper 下分别上升 3.9 与 3.5 个百分点，两组区间都在 0 右侧；它比受保护版本差，原文报告聆听模型低 5.0 个百分点、区间 3.3 至 6.8，Whisper 低 4.6 个百分点、区间 2.8 至 6.5。受保护相对起始在聆听模型约 −1.1 个百分点（区间 −2.6 至 +0.5），Whisper 约 −1.1 个百分点（区间 −2.5 至 +0.3），两个区间都跨 0，因此结果只支持其避免标准轮次伤害，尚不足以认定优于起点。最终音色受保护轮次从 3.1% 到 3.2%、从 4.1% 到 4.2%，区间跨 0，最终系统因此采用未做偏好优化的权重。

所有受保护改进都是多项改动同时施加：1 轮、DPOP、更强监督、去重标签、更低学习率与替换门槛一起变化，原文只测联合差异，将 5.0 个百分点归于某一项保护需要额外的隔离实验。最终声音相对第一声音又同时换了音色并把合成语音从 15.7 小时增到约 47 小时，音色与数据量的作用交织。

两个识别器在语料层面排序一致，单条最终发声片段的 CER 相关仅 \(r=0.37\)（100 条，P1）；Whisper 把不少样本判得远比聆听模型差，也有反向样本。这解释了为什么发声结果必须双评判分、偏好对要求第二评判同序。按字母统计，聆听模型中最高错误率出现在 ظ、ض、غ、ط，分别为 11.1%、10.0%、9.1%、7.2%，而这些字母在 60 条文本中只出现 9、20、33、83 次，仅对应 1 至 6 个错误，单字母排名高度不稳定，且 ض 在参考录音中也同样高。

### 合成分布、单音色与复现部署边界

#### 数据与评测的适用范围

应答训练、发声训练和端到端测试大量依赖合成数据：21,581 个训练对话的文本由语言模型生成，语音由第三方文本转语音模型合成；500 道端到端题中 394 道来自生成对话，且口说问题用的合成语音模型与训练对话相同，男女声都在应答训练中出现。结果证明这条合成流程能教会模型，适用范围仍需通过真实电话、嘈杂环境与未见说话人的即兴纳吉迪对话来检验。人工复核为 30 条，清晰度证据来自系统回答的人工判断，60 条留出文本另由识别器评判。

数据覆盖仍窄：金标与银标 SADA 清洗掉重叠和多说话人，而系统在官方 SADA 多说话人片段上的 CER 仍明显高；SADA-only 整体 P1 为 24.4%，Jais-ASR 为 14.6%，说明总体最先进仍有距离。方言词汇与方言语用得分分别为 7% 与 6%，作者据此认为更多对话与更大骨干是下一步方向；向其他海湾方言迁移属于预期，完整部署实测尚待给出。

#### 工程执行与复现状态

发声只有一个合成男声，系统按轮次完成回答，输出保持为这一个合成男声；0.986 的说话人相似度针对这个合成目标，与任意真人的相似度另当别论。系统先完成文本答案再开始发声，打断、全双工或边生成文本边出声属于后续能力；现有材料报告训练硬件，首音频时延、实时因子与推理显存另待说明。所有训练使用单张 NVIDIA A100 80 GB，训练硬件与推理成本需要分开理解。

复现所需资源的公开情况需要区分。论文说明所用基础模型 LFM3-Audio-2B 的某一版本，并给出 Hugging Face 修订号，也注明 SADA、FLEURS、Casablanca 等数据各自的许可条件；说话人 A 与 B 为私人收集，合成对话属于内部数据，第三方合成语音受非商业条款限制。NAJD 自身的代码、模型权重和演示的公开状态仍有待确认；现有材料对直接访问入口的说明有限，因此系统能否直接运行需要进一步核实。即使已有基础模型，复现全部数字仍需私人语音、内部对话与完整的多阶段训练流程。SADA 与合成语音条款把用途限制在研究范围，系统定位为研究用途，专业建议应由相应专业人士提供。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出 LiquidCodec 为 24 kHz、80 ms/帧（每秒 12.5 帧）、每帧 12 个码本索引，音频头分 3 组、每组 4 个码本条件预测；输入聆听特征取 Ara-BEST-RQ 第 17 层 848 维、每秒 25 帧，经适配器两帧合成 1 个 2,048 维向量、每秒 12.5 个。系统按轮次先出完整文本再合成语音；原文未披露输入波形统一采样率、首音频时延（TTFA）、实时因子（RTF）或前瞻窗口。
- **训练与评测数据**：SADA 官方训练划分：27.4 小时金标（20,560 个片段）与 17.0 小时银标（17,110 个片段）；另加私人收集说话人 A 65.0 小时、说话人 B 55.5 小时，聆听共 164.9 小时。应答使用 21,581 个合成纳吉迪对话训练回合与 300 个留出回合；发声为单一男声合成语音 17,663 个片段、约 47 小时，按对话留出 8%。测试含自划纳吉迪 500、MSA 333、FLEURS 200、官方 SADA 6,189、Casablanca 813 个片段及 500 道端到端问题。
- **算力与训练耗时**：所有训练阶段均使用单张 NVIDIA A100 80 GB；聆听与应答各训练 3 个随机种子，发声模块各训练 1 次。原文披露训练轮数与数据遍数，但未给出总训练步数、挂钟耗时或推理硬件。
- **核心超参数与配置**：聆听：AdamW，适配器学习率 0.001、应答适配器 0.0001，权重衰减 0.01，前 5% 预热后余弦衰减，梯度裁剪 1.0，批大小 8，bf16，3 遍数据；SpecAugment 遮蔽 ≤ 20 帧最多 2 段、≤ 64 通道最多 2 带。应答：学习率 0.0001、2 轮，每遍回放 6,000 条金标语音。发声：音频头与适配器学习率 0.00005、0.0001，2 轮，掩码预测；检查点要求说话人相似度 ≥ 0.90，再取 Whisper CER 最低者。文本贪心解码；音频温度 1.0、保留概率最高 128 项、重复惩罚 1.1。最终音色受保护偏好轮仅作分析，1 轮、β 为 0.1、λ 为 5、监督项权重为 0.3；训练后仅当 CER 不更差、额外词片段占比增加 ≤ 2 个百分点且说话人相似度 ≥ 0.95 才替换起始模块。
- **推理速度与部署开销**：可训练参数为聆听适配器 7.67M、应答适配器 16.47M；聆听与应答共 24.14M，约为冻结骨干 1,729M 的 1.4%。发声适配器为 16.47M，新音频头为 83.9M，三阶段合计 124.5M；Ara-BEST-RQ 与 LiquidCodec 解码器冻结。推理先贪心生成完整文本，再生成音频；原文未报告 RTF、TTFA、吞吐或推理显存。
- **开源产物与协议状态**：论文说明了所用基础模型 LFM3-Audio-2B 的版本与 Hugging Face 修订号 2d6c1f99c129b3ef07a8d168bc0ff08e2bdb93f1，并注明 SADA、FLEURS、Casablanca 等数据各自的许可条件；说话人 A 与 B 为私人收集，合成对话属于内部数据，第三方合成语音受研究条款限制。NAJD 自身的代码、模型权重和演示是否公开可用，尚无法确认，现有材料也没有给出可直接访问的入口，因此不能认定系统可以直接运行。
- **附录与补充材料要点**：附录 A 的表 XV 汇总最终系统与各偏好轮次设置；附录 B–C 给出端到端题型及未改进的聆听配置；附录 D–E 给出方言分组和各种子结果，其中最终聆听种子 0 约 4,800 条说话人 B 片段错配编码器特征，剔除该种子后均值 CER 为 7.7%、4.7%、9.4%；附录 F 为配对自助表；附录 G 为裁判评分细则，温度 0；附录 H 为两评判逐片段一致性 r = 0.37 与按字母错误率。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.46332v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在相同 P1 协议下以三种子和 bootstrap 对比五个公开识别器，Najdi CER 由 64.0% 降到 7.7%，并同时报告 MSA 和 FLEURS 未胜出项。

- 核心优势：明确给出冻结骨干、Ara-BEST-RQ 第 17 层、7.67M 适配器、两套 LoRA 参数口径及先写后说的两遍式机制。

- 核心优势：回答训练把仅复述问题比例由 85% 降至至多 2% 且 CER 上升不足 1 点，发声器在两个判官下给出留出文本 CER 及区间。

- 主要短板：未报告端到端延迟、吞吐、RTF 或推理设备，且完整文本生成后才合成语音，部署效率仅有架构主张。

- 主要短板：自建 Najdi CER 7.7% 仅高于 Jais 而低于其余四个系统，MSA 列第三低但 FLEURS 9.5% 明显落后，SADA-only 官方集 15.4% 也高于 Jais。

- 主要短板：端到端口语问题由合成声音朗读且人工只复核 30 条，发声评测无标准 MOS/CMOS/ABX，真实用户与听感泛化证据有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
