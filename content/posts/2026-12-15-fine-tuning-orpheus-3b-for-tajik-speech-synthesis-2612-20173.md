---
title: "Fine-Tuning Orpheus-3B for Tajik Speech Synthesis"
date: 2026-12-15
draft: false
tags: [文本到语音, SFT, 低资源, 语音]
categories: [论文速递]
description: "用 5.79 小时单人朗读全量微调 Orpheus-3B 得到 Orpheus-Tajik-TTS，训练句 WER 15.91% 而 319 句 FLEURS 新句 WER 62.53% 远高于真人录音 11.10%，已适配起点首轮优于基座起点而 12.1% 片段语速异常提示数据代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20173"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "塔吉克语低资源合成的微调链条与可懂度代价"
paper_digest_original_title: "Fine-Tuning Orpheus-3B for Tajik Speech Synthesis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20173v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20173v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20173v1.pdf"
paper_digest_version_manifest_sha256: "a8ff8f25ab776e2ae6e9afb719c1c024cdbf1eef5120087071a2266c07c1fc45"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 5.6
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "用 5.79 小时单人朗读全量微调 Orpheus-3B 得到 Orpheus-Tajik-TTS，训练句 WER 15.91% 而 319 句 FLEURS 新句 WER 62.53% 远高于真人录音 11.10%，已适配起点首轮优于基座起点而 12.1% 片段语速异常提示数据代价。"
paper_digest_reader_sections: [{"heading":"塔吉克语合成缺口与编解码语言模型路线","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Orpheus-3B 单说话人微调与 1 秒音频张量流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SNAC 三尺度词元、语音标签与文本归一化细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练句复现与 FLEURS 新句泛化的可懂度对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"多说话人联合训练起点与语速异常排查","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"评测边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan"],"name":"Tohir Saidzoda"},{"affiliations":["Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan"],"name":"Madina Abdusalomzoda"},{"affiliations":["Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan"],"name":"Akhrorkhon Ikromov"},{"affiliations":["Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan"],"name":"Abubakr Abdullozoda"}]
paper_digest_abstract_sha256: "3e36c60e9f7dad3328bcb6f83718fedd192a28fca8dc73c26add11ac3939e6f0"
paper_digest_sidecars: {"citation.bib":{"sha256":"f08e157464836fe1b31ad3caee3e62d59035a02e6550c5ad3c80726ca88e2753","url":"/audio-research-portal/client/papers/2026-12-15/2612-20173/citation.bib"},"citation.json":{"sha256":"4ca44be4e5f8880895545de1a487141113bea5dc281ccc67e35e1c1316cae6e6","url":"/audio-research-portal/client/papers/2026-12-15/2612-20173/citation.json"},"citation.ris":{"sha256":"8969663138d9cd2b21c81e8a0dee12a62d04e74680d71b8d555e335263ac0ca7","url":"/audio-research-portal/client/papers/2026-12-15/2612-20173/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"afe0c9c7090965babad9ccd6e99dc0efed88d2ac05dbdfb584fdbc97fdb7723b","url":"/audio-research-portal/client/papers/2026-12-15/2612-20173/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b3b416b5a7c3d59b26e5f805e9b2313260dc909f20c7b0d039f1f34d8bb39859"
paper_digest_api_reader_plan_sha256: "1698ca93c83eabf3d528ede61b36bfb51fb5c34833b2f2365e6dd19c5f36b6f1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a0dca2c08914c799a2422fd992bc878fc1b61061320f8d640aa288d6fbeaeca5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0868a34e5b51cbb29f721a3598fe6474ca2e244e93d770901f3321c3b9488258"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d5824b2c1cf5547ef9a4e420361f25fd09f39fef679b80b437775e3891b73c29"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 塔吉克语低资源合成的微调链条与可懂度代价

> 英文题目：*[Fine-Tuning Orpheus-3B for Tajik Speech Synthesis](https://arxiv.org/abs/2612.20173v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.6/10** | 创新 5.2/10 | 技术严谨 6.6/10 | 实验充分 5.3/10 | 清晰度 6.8/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Tohir Saidzoda：Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan
- Madina Abdusalomzoda：Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan
- Akhrorkhon Ikromov：Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan
- Abubakr Abdullozoda：Saidzoda AI Lab, Saidzoda Engineering Company, Dushanbe, Tajikistan

## 📌 核心摘要

**问题与瓶颈：** 塔吉克语文本到语音合成任务输入为塔吉克语西里尔文本，输出为 24 kHz 连续朗读语音，需在仅数小时单人语料下学到可懂发音与稳定韵律。塔吉克语使用西里尔字母，其中 6 个字母为俄语所无，公开语音合成支持稀少。把合成视作音频编解码词元上语言建模的路线，仅需数小时单人转写语音即可适配新语言，但低资源语料常经说话人分离得到，转写与音频错位会误导模型省略词句。Orpheus-3B 把多尺度神经音频编解码器 SNAC 词元直接放入 Llama-3 词表并给出单人微调配方，其在塔吉克语上的数据质量影响与域外泛化仍需实测。

**核心思路与方法架构：** 本工作对 Orpheus-3B 做全权重微调，不改 SNAC 结构与词表扩展机制，直击新语言适配根因。发布音色为自有分离朗读语料 premium 部分中聚类 8 的 3,625 个片段、5.79 小时，以单 epoch 接力链延长训练，每轮从上一轮终点检查点初始化，共 8 轮得到发布版，训练用批量大小 1，学习率 5×10−5 加线性衰减与 bf16 精度在 1 张 H100 GPU 上完成。多音色运行时仅在每条转写前加语音标签以区分音色。推理侧以温度 0.7 与 top-p 0.95 采样，未见句限制 4,096 个生成词元。评测侧用微调后的 Whisper large-v3 塔吉克模型加贪心解码转写，再经小写、去标点并把 ё 归一为 е 后计算 WER（词错率，越低越好 ↓）与 CER（字错率，越低越好 ↓）。

**关键实验与核心代价：** 在同一 20 句训练复现评测上，发布版 WER 15.91% 低于基座出发首轮的 WER 19.70%，CER 为 6.99%，对应 264 个参考词中 42 个词错，但第七轮曾回升至 23.11%，20 句单次采样的几词之差在测量涨落内。在 319 句未见 FLEURS 集上，发布版 WER 62.53% 高于同判别器下真实录音的 WER 11.10%，95% 自助区间为 59.79 至 65.26。在 10 句多音色小测试中，从已适配单音色模型出发的首轮 WER 19.13% 低于从基座出发的首轮 WER 31.30%，后续轮次重叠而仅首轮可比。平均训练损失从 4.16 降至 0.57，但训练句 WER 在 15.91% 至 23.11% 间波动，且仅有自动识别一种可懂度证据。

**适用边界与深读导览：** 结论仅在单音色有声书旁白、训练域复现与自动识别可懂度下成立，未覆盖 FLEURS 百科文本域、训练未见字符、多说话人稳定发音与自然度及说话人相似度需求。叙述人中位语速为每秒 2.6 词，438 个片段占 12.1% 超 2 倍中值、最高每秒 16.6 词，提示图文错位但过滤后效果尚未验证。作者明确不与基座、MMS 及约 35 小时 re-skill 塔吉克模型同句比较。深读可沿训练复现与未见文本的落差核查记忆与数据错位机制，并检验已适配起点优势是否仅存于首轮。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/SaidzodaEng/orpheus-tajik-tts> — 链接可访问（HTTP 200）；含权重文件（.safetensors），受控访问（gated），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 塔吉克语合成缺口与编解码语言模型路线

塔吉克语西里尔字母表在俄语字母表之外另有 6 个特有字母，公开语音合成模型对塔吉克语的覆盖偏少。早期塔吉克语工作从音节单元搭建合成，MMS 项目为 1,000 余种语言发布合成模型，塔吉克语位列其中。re-skill 在约 35 小时塔吉克语音频上微调 Orpheus-3B 得到 orpheus-tj-early，该工作留下了评测空白。本报告把对比范围定在内部链条之间，后文可懂度数字的比较基准限定在 28 轮链条内部，跨系统优劣留待同句对比确认，每一次归因都附带前提。

把合成看作音频编解码词元上的语言建模是近年主流路线之一。VALL-E 把合成写成神经编解码词元上的语言建模，Seed-TTS 与 CosyVoice 2 把该思路与大文本模型结合并扩大规模。Orpheus-3B 把 SNAC 编解码器的词元直接放入 Llama-3 模型的词表中，SNAC 按 3 种时间尺度对音频编码。文本词元与音频词元共享同一套下一词元预测，模型先在高资源语言中学会语音规律，再用数小时转写语音把塔吉克语发音与拼写映射接进来。3 种尺度分别捕捉不同时间粒度的声学细节，统一词表使文本条件直接约束音频词元的走向，对应错位时省略也会被当作规律学走。

本报告的输入是塔吉克语文本，输出是 24 kHz（千赫兹）采样的朗读波形，中间经过文本词元与 SNAC 音频词元的自回归生成与解码。低资源下的瓶颈集中在数据与评测的物理对应上，模型单层结构退居次要位置。说话人分离语料中切错的音频与过长的转写配对时，模型会学到省略词的捷径。有声书旁白与百科文本的用词与节奏存在差异，训练转写覆盖之外的字符构成泛化考验。识别错误率刻画可懂度，自然度与音色相似度构成后续听测议题，切分错误与领域偏移在数小时数据下放大，工程上把复现分数与新文本分数分开观察。

报告用 5.79 小时单旁白人的朗读完成适配，发布 Orpheus-Tajik-TTS，共做 28 轮训练，覆盖单说话人连续接力、第二说话人与多说话人联合训练。可懂度用塔吉克语 Whisper 模型转写合成音频再算 WER（词错误率）与 CER（字符错误率）得到，训练句刻画对已学内容的复现，319 句 FLEURS 塔吉克语测试集新句与同句真人录音构成泛化参照。训练时模型按从左到右做下一词元预测，推理时按同样方向逐词元采样生成，两者方向一致而输入条件有别。28 轮中发布语音占 8 轮接力，第二语音与多语音各占剩余轮次，所有分数都带计分句数 \(n\) 与分母一起报告，后文分开说明检索与融合在本流程中的空位。

### Orpheus-3B 单说话人微调与 1 秒音频张量流

相对最近的 Orpheus-3B 基线，本报告保留 Llama-3 语言模型加 SNAC 编解码器的总体结构，更新语言适配部分。全部权重都参与更新，每轮覆盖一遍数据，批大小为 1，学习率 \(5 \times 10^{-5}\) 结合线性衰减，精度为 bf16，在 1 张 H100 GPU（计算卡）上执行。较长的训练靠链式接力实现，每一轮都从上一轮的最终检查点出发，发布的模型是第 8 轮的结果。音频统一用 SNAC 在 24 kHz 下词元化，原文给出 24 kHz 采样率与移植版数据准备流程，窗长等信号细节留作原文空白，信号规格的叙述以原文已给部分为准。这种全量微调使文本拼写与音频发音的映射直接进入所有层，每一轮都伴随完整的梯度更新与存储开销。

#### 1 秒样本的张量走向

取 1 秒朗读作为贯穿样本，它在 24 kHz 下对应 24,000 个采样点。文本先切成 Llama-3 词表中的文本词元，单说话人训练直接拼接转写，多说话人训练在每条转写前再加一个语音标签作为条件前缀。语言模型按从左到右预测 SNAC 音频词元，SNAC 按 3 种时间尺度编码，生成词元上限为 ≤ 4,096 个，达到 4,096 个时截断停止，再由 SNAC 解码回 24 kHz 波形。文本词元与音频词元都是离散整数编号，波形是连续浮点采样，识别裁判的输入正是这段波形。每种尺度的帧率与维度在原文中留白，叙述聚焦分支汇合点，具体张量形状以原文已给为准。

#### 训练方向、采样与条件方式

训练时间方向与推理采样方向都是从左到右，属于自回归逐词元推进，与反向扩散式的逆向采样分属两类过程。训练时文本与音频词元全部已知，模型做教师强制下的下一词元预测，损失对全部权重求梯度。推理时只有文本与可选语音标签已知，模型逐词元采样，已生成的词元成为下一步的条件，采样使用温度 0.7 与 top-p 0.95。语音标签是前缀条件，多说话人联合训练体现为参数共享，推理侧延续逐词元条件生成，检索库返回与多路特征加权融合在本流程中处于空位。

推理与部署的执行路径方面，原文给出采样设置，采样温度 0.7 与 top-p 0.95，分块流式方式、前瞻窗口与缓存策略连同延迟、TTFA、RTF 与显存开销一并留作原文空白。评测合成对每句做一次采样，训练句取该说话人训练清单中的前 20 条转写，多说话人轮换取 10 条，FLEURS 新句对 319 句各做一次。合成失败时该轮计分句数 \(n\) 会减少，例如从 20 降到 19，分母随之变化，这对应可变分母的微观合并口径。后文结果部分按总错误数除以总词数解释，温度取值以原文已给为准。

### SNAC 三尺度词元、语音标签与文本归一化细节

SNAC 把音频按 3 种时间尺度编码后变成离散词元，再把这些词元直接扩进 Llama-3 的词表，合成于是变成同一词表内的语言建模。报告使用作者公开数据准备笔记本的移植版本在 24 kHz 下做词元化，窗长、跳长、每尺度码率与通道数在原文中留白。1 秒样本的 24,000 个采样点经过编码后变成 3 路不同速率的词元流，模型在统一序列中交错预测它们，解码时再汇合成一路波形。维度叙述以原文已给为准，张量形状的复现依据以原文移植版本为准。

训练语料是说话人分离后的塔吉克语朗读语料，共 15,130 个片段，聚成 60 个说话人簇，每个片段在切分时刻归属单一说话人，重叠标注在该切分中为零。发布语音是簇 8，含 3,625 个片段，共 5.79 小时，中位数 5.0 秒且每段 ≤ 15.0 秒，等于 15.0 秒仍计入，中位数 16 词且每段 ≤ 59 词，等于 59 词仍计入。第二语音是簇 4，含 2,926 个片段，共 4.25 小时。多说话人训练把不同簇的转写混在一起，每条前加语音标签，评测时轮换取不同说话人的句子，说话人归属由标签与清单顺序决定。

裁判是为塔吉克语微调的 Whisper large-v3 模型，采用贪心解码转写音频。计算 WER 与 CER 前，参考文本与转写文本统一转小写，删除标点，并把 ё 归一为 е。变量类型上，参考与假设都是归一化后的字符串，词错误数与字错误数是整数计数，总词数与总字数是分母计数，结果以百分比呈现并用于比较检查点。单说话人链在该说话人的前 20 条训练转写上各合成一次，第二说话人链用 10 条，多说话人用轮换的 10 条，均为一次采样，失败句排除在分母之外。

【教学例子】按原文算一步发布模型的训练句分数。分子是 42 个词错误，分母是 264 个参考词，均为整数计数，计算为 42 除以 264 再乘以 100%，得到 WER 15.91%，该结果用于宣布发布检查点的复现水平。CER 6.99% 同理按字符计数得到。语速核查的另一算例是 438 除以 3,625 再乘以 100%，得到 12.1% 片段超过 2 倍中位数语速，中位数 2.6 词每秒的 2 倍为 5.2 词每秒，＞ 5.2 词每秒计入异常，等于 5.2 词每秒不计入，超过该阈值的片段最高达 16.6 词每秒，判为转写与音频错位，未来先过滤再训练。

### 训练句复现与 FLEURS 新句泛化的可懂度对比

评测协议与公平性先讲清。所有合成与真人录音都用同一位裁判转写，即塔吉克语微调的 Whisper large-v3，解码均为贪心解码，文本归一规则相同。合成采样设置相同，温度为 0.7，top-p 为 0.95，生成词元上限为 ≤ 4,096 个，达到 4,096 个时截断停止。训练句取自训练清单，刻画对已学材料的复现，FLEURS 的 319 句互不相同且全部位于训练语料之外，刻画新文本泛化，真人录音的同句分数是同一裁判下的参照。WER 与 CER 均为越低越好，方向一致构成比较前提。

#### 训练句链条：损失下降但错误率波动

单说话人链共 8 轮，每轮都是从上一轮终点出发的新一遍训练。第一轮在 20 句训练转写上得到 WER 19.70%，对应 52 个词错误除以 264 个参考词。从第二轮起 WER 在 15.91% 至 23.11% 之间波动，发布轮即第 8 轮在 20 句上得到 WER 15.91% 与 CER 6.99%，对应 42 个词错误除以 264 个参考词。每轮平均训练损失从 4.16 单调降到 0.57，首尾损失也同步下降，错误率呈现区间波动。20 句加一次采样的量级下，几处词错误的差异仍在测量波动内，更大评测集与每句多次采样构成区分后期检查点的前提，原文给出这一前提。

这里的 WER 是按样本合并的微观口径，即全部句子的总词错误数除以全部参考词数，与先算每句 WER 再平均的宏平均分属两种口径。例如第 4 轮为 45 除以 250，第 5 轮为 48 除以 247，分母随成功合成的句数与句长变化。当合成失败时计分句数 \(n\) 从 20 降到 19，分母从 264 变为 250 左右，跨轮比较以分子分母的联合差异为准，不同分母的百分比相减归因到单一因素的做法留待避免。第 7 轮 WER 23.11% 高于首轮，是链条中的高位点，表明多加轮次与单调变好之间为区间关系。

#### 新句泛化：真人录音参照下的差距

在 319 句 FLEURS 新句上，发布模型得到 WER 62.53%，95% 自助区间为 59.79 至 65.26，同句真人录音用同一裁判得到 WER 11.10%。两者差距表明训练句复现分数与新文本表现分属两个量级。原文指出领域差异，有声书旁白训练与百科文本测试的用词有别，测试集中出现训练转写覆盖之外的字符。训练句分数描述对已学材料的复现，泛化主指标看这组新句与真人参照的对比，单次采样与单一裁判构成该结论成立的前提，换裁判或多次采样可能移动数值。

代价与验证范围一并说明。8 轮接力把平均损失压低，错误率保持区间波动，额外轮次的可懂度收益呈现平坦曲线，继续加轮次的计算花费与收益形成剪刀差。多说话人部分样本更小，10 句甚至 4 句的分数方差更大。人工听测构成后续议题，自然度、说话人相似度与韵律留待听众评分补充，代理分数同样留待补充。基线对比方面，Orpheus 基座模型、MMS 与其他塔吉克语合成器在同句打分上处于空位，15.91% 与 62.53% 的对比范围定在链条内部与真人参照之间。

### 多说话人联合训练起点与语速异常排查

单说话人链是 8 轮接续训练的完整链条，每轮训练一遍，下一轮从上一轮终点启动。第一轮从基座模型出发，在本说话人的前 20 条训练转写上得到 WER 19.70%，后续轮次在 15.91% 至 23.11% 之间波动，最终轮即发布模型达到 15.91% 与 CER 6.99%，对应 264 词中 42 处词错误。平均训练损失从第一轮的 4.16 降至第八轮的 0.57，呈现单调下降，而训练句错误率保持区间波动。计分时若有合成失败，句数会从 20 降至 19，总词数也随之变为 250、247 或 253，比较时同时观察分子与分母。

第二语音链在簇 4 上从基座模型出发，第一轮在该说话人的 10 条训练转写上得到 WER 20.18%，后续轮次在 16.67% 至 28.07% 之间，对应 10 句或 9 句的计分量级。原文强调各组计分句子各异，行之间组内可比，跨组比较留待同分母同句子条件下进行。例如单说话人组用 20 句，多说话人组用轮换的 10 句，分母与说话人轮换各异，换指标或换起点时另起一句说明，19.70% 与 20.18% 分属相异分母，优劣判断以同分母为准，百分点与相对百分比也分开理解。簇 4 自身规模为 2,926 个片段共 4.25 小时，取样与合成设置与主链一致，仍是单次采样下的复现分数。

#### 多语音起点对比：首轮差异与后续重叠

多说话人联合训练在训练句上错误率更高。从已适配塔吉克语的单语音模型出发的第一轮多语音训练，在 10 句上得到 WER 19.13%，其延续轮在 26.09% 至 42.45% 之间。从基座模型出发的同一数据第一轮得到 WER 31.30%，延续轮在 27.83% 至 41.74% 之间。前者低于后者，方向上有利于已适配起点，后续轮次区间重叠，原文把结论范围定在第一轮。多语音轮次在每条转写前加语音标签，10 句取样在不同说话人之间轮换，计分句数多为 10 句或更少，有的仅对 4 句产出音频，单次采样的偶然性很大，小样本提示定位为初步信号，稳定规律留待更大样本确认。

#### 语速核查：转写错位的定位

【教学例子】语速核查定位到训练数据中的错位配对。旁白人中位数语速为 2.6 词每秒，2 倍阈值为 5.2 词每秒，438 个片段超过该阈值，占簇 8 的 12.1%，最高达 16.6 词每秒。大于 5.2 词每秒计入异常，等于 5.2 词每秒不计入，如此高的语速意味着转写长于实际音频，例如音频被截断，拿这类配对训练会教模型省略词。发布语音共 3,625 个片段 5.79 小时，单片段中位数为 5.0 秒且每段 ≤ 15.0 秒，中位数 16 词且每段 ≤ 59 词，在此分布下 2 倍语速仍属离群。原文建议未来按语速过滤后再训练，并把检查点选择放到新文本上，同时扩展到更多说话人。该诊断聚焦数据因素，过滤前后的对照实验在原文中处于空位，观察口径定位为联合差异，过滤收益的单独量化留待后续对照补充。

消融的隔离范围集中在起点因素。起点对比固定多语音数据，初始检查点构成单一变量，第一轮差异归到是否已适配塔吉克语。后续轮次同时受轮换句子、成功句数与采样偶然性影响，属于多因素同变，观察口径定位为联合差异。全程 28 轮覆盖单语音主链、第二语音链与两条不同起点的多语音链，训练句评测延续单次采样下的复现分数。对照方面，过滤语速前后的效果量、每句多次采样的方差，以及基座模型在 FLEURS 新句上的同条件对比一并构成后续对照清单，原文把更大评测集与每句多次采样列为区分后期检查点的前提，多语音结论当前定位为小样本信号，工程选型以更大样本为准。

### 评测边界、未验证条件与复现前提

#### 评测口径与显著性边界

评测规模是首要边界。检查点之间比较只用 10 至 20 句训练转写，每句一次采样，几处词错误的摆动即可改变排序，小差异不显著。新句评测对 319 句各做一次采样，报告 95% 自助区间 59.79 至 65.26，但仍是单一裁判即作者微调的 Whisper 模型，没有多裁判交叉与多人听测。训练句分数衡量对已学材料的复现，不能外推到新文本，原文把新句与真人参照作为未来主指标，这一口径划分是结论成立的前提。裁判侧文本归一化固定为转小写、去标点并把 ё 归并为 е，解码采用贪婪解码，合成侧采用温度 0.7 与 top-p 0.95 的单次采样，因而偶然性无法被平均掉。当合成失败时计分句数会减少，分母随之变化，跨轮比较更需看分母是否一致。

训练句与新句在取样上完全分开。训练句取自本说话人在训练清单中的前 20 条转写，第二语音与多语音组各用 10 句轮换取样，每条只合成一次，这种设计只能反映模型对已学材料的复现程度。新句评测使用 FLEURS 塔吉克语测试集的 319 个互不相同的句子，原文明确其中没有一句出现在训练语料中，合成时同样使用上述采样设置并限制生成词元不超过 4,096 个。同一裁判对 600 段真人录音打分得到 11.10%，与合成语音的 62.53% 构成同裁判参照，差距中同时包含领域与字符覆盖的影响。

#### 缺失环节与复现边界

听测与基线均缺失。可懂度只靠识别转写衡量，自然度、说话人相似度与韵律均未被听众评分，也未用自动代理分数补充，识别器偏好与人耳偏好背离时无法察觉。基线方面，Orpheus 基座模型、MMS 与 re-skill 的塔吉克语模型均未在同句上打分，原文明确说明不与这些系统比较。领域方面训练是有声书旁白，测试是百科文本且含训练未见字符，因此泛化差距 62.53% 对 11.10% 包含领域与字符覆盖的共同影响，不能单归因到模型容量。单轮训练只覆盖一遍数据，延续训练靠接续上一轮终点启动，这种链式执行使训练损失持续下降，但训练句错误率仍在区间内波动。

复现前提分三件事说清。权重可下载，Orpheus-Tajik-TTS 在 Hugging Face 上以 Apache-2.0 许可发布，但为门控访问，需填写简短申请表后获准，作者资源当前可用。代码方面，训练用公开 Orpheus 微调代码与作者公开数据准备笔记本的移植版，音频以 24 kHz 经 SNAC 编解码器转化为词元，多语音轮次在每条转写前加语音标签以区分说话人。评测代码、新句清单、逐句转写与每轮训练日志需向作者索取，不是直接下载即运行。系统层面，训练数据为自有分离语料的高质量部分，15,130 个片段聚成 60 簇，发布语音与第二语音的规模如前所述，他人无同样语料时无法逐轮复刻。

工程选型上，原文给出两条可操作的建议。先算每段语速，超过 5.2 词每秒的片段先排查或过滤，避免教模型省略词，再把选检查点的依据从训练句移到新文本，避免被复现分数误导。计算方面，每轮一遍训练、批大小为 1、学习率 \(5 \times 10^{-5}\) 结合线性衰减、bf16 精度与 1 张 H100 GPU 是原文披露的全部超参，推理侧只披露温度 0.7、top-p 0.95 与不超过 4,096 个生成词元的截断，未披露 RTF、延迟与显存。文本起草借助 Anthropic Claude 模型完成脚本与初稿，但研究设计与训练评测由作者主导并对内容负责，所有数字由脚本从日志生成，每条引用均对照预印本或软件仓库核对。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz，发布语音 5.79 小时，中位数 5.0 秒且每段 ≤ 15.0 秒等于 15.0 秒仍计入，中位数 16 词且每段 ≤ 59 词等于 59 词仍计入，中位数语速 2.6 词每秒，＞ 5.2 词每秒计入异常等于 5.2 词每秒不计入，合成上限 ≤ 4,096 个生成词元达到 4,096 个时截断停止，采样温度 0.7 与 top-p 0.95，帧长步长与码率维度及 RTF 延迟原文未披露
- **训练与评测数据**：自有塔吉克语朗读语料高质量部分 15,130 个片段聚成 60 个说话人簇，发布语音簇 8 含 3,625 个片段共 5.79 小时，第二语音簇 4 含 2,926 个片段共 4.25 小时，评测用训练清单前 20 句或 10 句与 319 句 FLEURS 塔吉克语测试集新句及同句真人录音
- **算力与训练耗时**：1 张 H100 GPU 计算卡，精度 bf16，每轮一遍训练批大小 1，共 28 轮含 8 轮单语音接力链，训练耗时具体小时数原文未披露
- **核心超参数与配置**：学习率 \(5 \times 10^{-5}\) 结合线性衰减，批大小 1，每轮一遍训练，链式接力从上一轮终点继续，合成采样温度 0.7 与 top-p 0.95，上限 ≤ 4,096 个生成词元达到 4,096 个时截断停止，文本归一转小写去标点并把 ё 归一为 е
- **推理速度与部署开销**：原文未披露 RTF 与 TTFA 及显存占用，合成每句一次采样，失败时计分句数减少，门控权重下载后本地推理成本取决于硬件，未报告单条时延与吞吐
- **开源产物与协议状态**：模型 Orpheus-Tajik-TTS 在 Hugging Face 以 Apache-2.0 许可门控发布，填写简短申请后获准，作者资源当前可用，训练用公开微调代码与数据准备笔记本移植版，评测代码与日志需向作者索取
- **附录与补充材料要点**：所给材料未见附录，参考文献与致谢称计算由 NVIDIA Inception 计划提供，AI 助手参与脚本与初稿但作者对内容负责

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.20173v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：同 20 句训练复现上发布版 WER15.91% CER6.99% 为 8 轮链内最低，较基座出发首轮 19.70% 减少约 10 词错，展示单音色适配改进。

- 核心优势：在 319 句 FLEURS 未见集上报告 62.53% 及 95% 自助区间 59.79 至 65.26，并以同判别器真实录音 11.10% 为参照，诚实隔离判别器误差。

- 核心优势：模型权重经探测含.safetensors 共 10 文件 HTTP200 可达且 Apache-2.0 许可，确认 5.79 小时单人语料训练的稀缺塔吉克语音色得以复用。

- 主要短板：发布版未见句 WER62.53% 远高于同判别器真实录音 11.10%，训练句 15.91% 仅反映记忆且全程无人工 MOS 自然度与相似度评测，仅凭 Whisper 代理断可懂度。

- 主要短板：明确无基座 MMS 及约 35 小时 re-skill 模型同句基线，训练句仅 10 至 20 句单次采样小差异不显著，多音色后续 n 降至 4 至 9 且语速错位过滤效果未验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
