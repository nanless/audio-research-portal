---
title: "Dynamic routing-based Mixture of Layer-wise Tokens with Token-Difficulty for Robust Audio-Visual Speech Recognition"
date: 2026-12-01
draft: false
description: "针对仅用末层表示在强噪声下失稳的问题，本文以视觉分支逐 token 层混合与难度引导路由为核心，原文报告 DD-MoLT 取得 6.45, 13.93, and 19.82 % at −5, −10, and −15 dB 而 CDD-MoLT 取得 0.77, 1.16, and 2.28 % at clean, SNR 5, and SNR 0 dB 并在更大训练量下取得 13.85 vs. 17.10% at −15 dB，代价仅为约 6.8M 额外参数与不足 1% 的预填充计算。"
tags: ["混合专家模型", "大语言模型", "鲁棒性", "音视频语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "逐 token 选择视觉编码器层以提升噪声下音视频语音识别"
paper_digest_original_title: "Dynamic routing-based Mixture of Layer-wise Tokens with Token-Difficulty for Robust Audio-Visual Speech Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1872"
paper_digest_workbench_source_sha256: "c7de72faa30366e6933d26483fb7a9ac7c862cd4afdb9a70fba379f5c0648b96"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1872/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1872.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频语音识别"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对仅用末层表示在强噪声下失稳的问题，本文以视觉分支逐 token 层混合与难度引导路由为核心，原文报告 DD-MoLT 取得 6.45, 13.93, and 19.82 % at −5, −10, and −15 dB 而 CDD-MoLT 取得 0.77, 1.16, and 2.28 % at clean, SNR 5, and SNR 0 dB 并在更大训练量下取得 13.85 vs. 17.10% at −15 dB，代价仅为约 6.8M 额外参数与不足 1% 的预填充计算。"
paper_digest_reader_sections: [{"heading":"仅用最后一层表示为何在噪声下失稳","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MMS-LLaMA 基线上的视觉层混合流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从固定前 k 到阈值与难度偏置的三级路由","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"LRS3 噪声梯度下的词错误率与层分布证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"额外参数与延迟开销是否可忽略","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"激活数量与随信噪比的层漂移行为","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Science and Technology (UST), South Korea","Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Changhan Oh"},{"affiliations":["University of Science and Technology (UST), South Korea","Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Yeeun Jo"},{"affiliations":["Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Ran Han"},{"affiliations":["Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Jeomja Kang"},{"affiliations":["Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Woo Yong Choi"},{"affiliations":["Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Hwa Jeon Song"},{"affiliations":["University of Science and Technology (UST), South Korea","Electronics and Telecommunications Research Institute (ETRI), South Korea"],"name":"Kiyoung Park"}]
paper_digest_abstract_sha256: "2dda7801ea07c7b44f4bb5f4cd21b4e83d3c99cb70dcda9dd693cfe8cea906d9"
paper_digest_sidecars: {"citation.bib":{"sha256":"101b8f4b1f0ed0977c065948183945188e961f1d24845b85157c5e1335256c2c","url":"/audio-research-portal/client/papers/2026-12-01/conference-0e01c28e38a1184bd119c4f0/citation.bib"},"citation.json":{"sha256":"4b2aec2db315721a921c96d57220d0688009337dafd267a9a8684ec19e488ce7","url":"/audio-research-portal/client/papers/2026-12-01/conference-0e01c28e38a1184bd119c4f0/citation.json"},"citation.ris":{"sha256":"28b9145e1354c0e0a01b51c74ba3e8bfaca1fa31496154030381b0727c0ad6a4","url":"/audio-research-portal/client/papers/2026-12-01/conference-0e01c28e38a1184bd119c4f0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6cf2a6e4aa4fb3f003c7ddfdbc0094c8ed445dc5e96f61e0783a2f070cfee22a","url":"/audio-research-portal/client/papers/2026-12-01/conference-0e01c28e38a1184bd119c4f0/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1872"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1872"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1872"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1872/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1872.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "84ae64cc243fdc4c941f9ffef545bb4adc9794837bd5dd07e96b6fd7e3a42252"
paper_digest_api_reader_plan_sha256: "b6917f324c2674cc73a7017fdbe350a9e2c7ac84999b4df8973a7b919a4b940c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "56d772c6d81ca0229009f0eaea47b456c1bf5d76f4e21f489d5858183ae95ae6"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "02e308d92c090a8a08d05676b1587d9ea716ef70f819758aeedc4ae70ab5098e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ed021ef0dc58c1b9c5e50ae84ad183b8928f0cd61d62ae1a62a30a16ce90132"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a6fd22cef03e2dc34b085c953785eb8a0f0e3917bcd26a7f8b127c39fb7afaa1"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 逐 token 选择视觉编码器层以提升噪声下音视频语音识别

> 英文题目：*Dynamic routing-based Mixture of Layer-wise Tokens with Token-Difficulty for Robust Audio-Visual Speech Recognition*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1872`
> DOI：`10.18653/v1/2026.findings-emnlp.1872`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1872/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1872.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Changhan Oh：University of Science and Technology (UST), South Korea；Electronics and Telecommunications Research Institute (ETRI), South Korea
- Yeeun Jo：University of Science and Technology (UST), South Korea；Electronics and Telecommunications Research Institute (ETRI), South Korea
- Ran Han：Electronics and Telecommunications Research Institute (ETRI), South Korea
- Jeomja Kang：Electronics and Telecommunications Research Institute (ETRI), South Korea
- Woo Yong Choi：Electronics and Telecommunications Research Institute (ETRI), South Korea
- Hwa Jeon Song：Electronics and Telecommunications Research Institute (ETRI), South Korea
- Kiyoung Park：University of Science and Technology (UST), South Korea；Electronics and Telecommunications Research Institute (ETRI), South Korea

## 📌 核心摘要

**问题与瓶颈：** 音视频语音识别 (Audio-Visual Speech Recognition, AVSR) 以含噪语音与唇动视频为输入，以英文转写文本为输出，目标是在干净与低信噪比 (Signal-to-Noise Ratio, SNR) 条件下维持低词错率 (Word Error Rate, WER, 越低越好 ↓)。现有基于大语言模型 (Large Language Model, LLM) 的主流路线只取模态编码器最后一层表示送入解码器，丢弃了中间层互补信息。在自监督 (self-supervised, SSL) 编码器中，下层保留细粒度声学视觉线索，上层编码抽象语言上下文，最有信息量的层会随词元与噪声状态变化。固定取最后一层的做法无法按词元调用所需层次，在强噪声下既缺细节又缺上下文，导致识别性能急剧恶化。

**核心思路与方法架构：** 与最接近的 MMS-LLaMA 基线相比，实质增量是仅在视觉支路增加按词元聚合 AV-HuBERT 中间层的路由器，其余音频编码器、查询转换器与解码器保持不变。沿单条样本看，1 秒输入对应 16000 个音频采样点与 25 帧唇部灰度图像，分别经 Whisper 卷积前端与 AV-HuBERT 残差网络前端得到帧级特征，视觉 24 层 Transformer 输出 24 套候选表示。稀疏变体用共享线性层计算对数几率并经柔性最大值归一化选前 k 层加权求和。动态变体改用与可学习向量余弦相似加 S 形函数得到概率并与可学习阈值比较决定激活数，以直通估计器解决二值门不可导问题并强制至少激活 1 层。难度自适应变体再用轻量估计器从单模态前端特征或双模态可靠性差预测难度分数，并以随层序号线性变化的偏置叠加到原始对数几率上，使易词元偏向下层而难词元偏向上层，聚合后经早期拼接与音视频查询转换器 (AV Q-Former) 压缩至约 3.5 个词元每秒送入主体冻结的 LLaMA-3.2 3B 解码器，仅 AV Q-Former、路由模块与低秩适配器更新，属离线整句束搜索解码。

**关键实验与核心代价：** 在 LRS3 测试集上，以 NOISEX 人声 babble 噪声构造多信噪比条件，用 WER 比较 CDD-MoLT (U-6) 与 MMS-LLaMA 基线，全量训练下 -15 dB 时 WER 从基线 17.10% 降低为 13.85%，低于基线，增益随噪声加重而扩大。本文为识别任务，未做平均意见分等人工听感评测，也不涉及神经代理指标。在中间层设置上，仅用上 6 层的 U-6 优于用全部 24 层的 U-24，如 D-MoLT 在 -15 dB 时为 21.18% 低于 23.27%，但 D-MoLT (U-6) 在 5 dB 为 1.47% 略差于基线 1.37%，并非全条件更优。音频难度变体在 -5 dB、-10 dB 与 -15 dB 取得 6.45%、13.93% 与 19.82%，低于同条件 D-MoLT 的 6.94%、14.92% 与 21.18%。作为对照，SUPERB 式全局加权在干净与轻噪声有益但重噪声下多弱于基线，用于 Whisper 音频编码器的选层除 -15 dB 的 25.45% 略优于基线 26.67% 外其余均退化，说明按词元选层对视觉编码器更有效。代价方面，最大变体仅增加约 6.8M 参数，约占基线 0.16%，预填充浮点运算增加至多 0.9%，路由本身每话语不足 1 ms，送入解码器的词元数不变。

**适用边界与深读导览：** 结论成立前提是视觉编码器为 AV-HuBERT Large 且路由仅作用于视觉支路，对 Whisper 音频编码器混合中间层总体退化，实验限定为英语 TED 与 BBC 语料及人工加噪条件。跨语料 LRS2 重训后 CDD-MoLT 在 -15 dB 从 49.35% 变为 34.35%，相对降低 30.4%，未见 MUSAN 音乐与自然噪声评测仍保持增益，但其他编码器、语言与真实远场部署尚未验证。论文未提及可试听演示页，数值均以原表 WER 为准。欲深究阈值路由公式、难度偏置构造与逐层激活随信噪比漂移曲线，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 仅用最后一层表示为何在噪声下失稳

#### 输入输出与噪声瓶颈

音视频语音识别以同步的音频波形与唇部视频为输入，以英文文本为输出，词错误率越低越好。在干净条件下，强对照已能达到 1% 以下，但在重噪声下性能急剧恶化。仅依赖声音的系统在遮蔽与混响中天然受限，而视觉信息不受声学噪声影响，理论上可提供互补线索，关键在于如何有效利用编码器内部的多层次表示。视觉侧采用 AV-HuBERT Large 编码器，音频侧采用 Whisper 编码器，二者特征拼接后送入 AV 问询模块，再经投影进入 LLaMA-3.2 3B 解码器生成文本。其中层混合模块只作用于视觉编码器，音频与视频前端特征仅在难度感知变体中用于估计难度。

自监督编码器不同深度编码不同抽象，浅层保留声学与视觉细节，深层富含语言与上下文信息。现有大语言模型方案多只取视觉编码器最后一层的表示，丢弃了中间层的互补信息。固定取最后一层隐含了最优层与内容无关的假设，而实际中最具信息量的层可能随音素、遮挡与噪声逐词元变化，统一加权难以适应这种逐词元差异。逐词元路由的动机正在于此，对每一词元独立决定启用哪几层，而不是对所有词元共用同一权重。

#### 已有聚合与专家混合的局限

已有尝试包括对各层学习统一权重的聚合，以及在解码器或投影层引入专家混合，但前者在强噪声下甚至弱于对照，后者仍只消费末层输出而与层选择正交。通用专家混合常以负载均衡促进各专家均匀使用，这与语音识别中仅上层子集真正有用的层特化观察相冲突，均匀使用反而会引入任务无关表示并放大噪声。层分析显示 AV-HuBERT 的路由得分集中于序号 18 至 23 的上层，序号 20 至 22 甚至高于末层，而 Whisper 的得分高度集中于末层，这解释了为何视觉侧混合有效而音频侧混合反而退化。

稀疏选择与动态阈值构成递进分工。稀疏混合先以共享线性投影计算对数几率，经归一化后只保留得分最高的固定个数层并重归一化加权，验证中间层确有增益。动态路由则把固定个数换成可学习阈值，以余弦相似度计算路由得分并经 S 形函数映射到 0 至 1 区间，高于阈值即激活，并以最少激活 1 层兜底，前向用二值门而反向经直通估计器传梯度，最终按激活层数平均得到表示。难度感知进一步加入下上偏好，以层序号归一化的相对位置加权难度信号，低难度偏向保留细节的下层，高难度偏向富含上下文的上层。

#### 核心矛盾与验证链条

由此形成本文的核心矛盾，在不明显增加计算的前提下，能否对每个词元自适应选择视觉编码器的层组合，并在噪声严重时偏向富含上下文的上层，在干净清晰时保留细节下层。本文围绕该矛盾构建逐词元路由、动态阈值与难度感知的完整证据链，并在多信噪比、多语料与未见噪声上检验其成立边界。跨模态难度以音频与视频难度之差编码相对可靠性，干净与轻噪声下更均衡，单模态音频难度在重噪声下推动更直接，二者互补而非互相替代，阈值初值对应 0.5 的激活概率与最少 1 层的约束共同保证表示稳定。

### MMS-LLaMA 基线上的视觉层混合流程总览

#### 基线组成与 1 秒信号的端到端流

基线沿用 MMS-LLaMA 结构，音频分支采用 Whisper medium-en 编码器，视觉分支采用 AV-HuBERT Large 共 24 层编码器，解码器为 LLaMA-3.2 3B 并以 QLoRA 微调。视觉层混合后的特征与音频特征拼接后送入 AV 问询模块，再以约 3.5 个多模态语音单元每秒的速率送入大语言模型，配合英文识别指令生成文本。编码器主体冻结，仅训练问询模块与层混合模块。

以 1 秒样本贯穿流程，音频侧 16 kHz 采样得到 16,000 个采样点，转为 80 维对数梅尔谱并补齐至 30 秒后进入 Whisper 编码器，经长度适配器由 50 Hz 对齐至 25 Hz ，得到 25 帧音频特征。视频侧以 25 fps 采样得到 25 帧，经人脸检测裁剪 96 × 96 像素灰度嘴部区域后进入视觉编码器，每层输出 25 个时刻表示，层混合后仍为 25 Hz 的视觉特征，随后与音频特征拼接、压缩并解码。

#### 总览图的阅读路径

为看清双分支在何处汇合、何处受难度信号影响，建议沿总览图自下而上追踪箭头，重点观察红色层混合块的输入输出频率标注，以及虚线表示的仅在难度变体中启用的前端支路。同时对照左侧指令嵌入与右侧多模态单元速率，理解冻结与可训练边界的划分方式。

[![原论文 Figure 1：Overall architecture of the proposed LLMbased AVSR system.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-1.png)

*论文图 1：基线流程总览：视觉层混合特征与音频特征拼接后经问询压缩送入大语言模型（原论文 Figure 1）。*

总览图底部为嘴唇图标的输入视频与波形图标的输入音频，视频经第 1 层至第 N 层视觉编码器输出层叠方块后进入红色层混合块，输出标注为 25 Hz 的层混合视觉特征。音频经音频编码器与长度适配器输出标注为 25 Hz 的音频特征，两者在早期拼接模块汇合后进入 AV 问询模块，经分配查询得到约 3.5 个多模态语音单元每秒并送入带 LoRA 的大语言模型，左侧英文指令经嵌入后一同输入，灰色虚线前端支路仅用于难度估计变体。

层候选范围是关键设计，全部 24 层记为 U-24 ，上层 6 层即 18 层至 23 层记为 U-6 。后续分析表明视觉中间层得分集中于上层子集，剪除下层可减少任务无关干扰。音频分支不做层混合，混合模块仅作用于视觉分支，阈值对数几率初值对应 0.5 ，最小激活数设为 1 ，难度缩放系数初值设为 1.0 并可学习。

### 从固定前 k 到阈值与难度偏置的三级路由

#### 固定选择与动态阈值的路由差异

稀疏混合对每个时刻的每层表示先经共享线性映射得到标量得分，再经归一化得到路由概率，仅保留概率前 k 个层并重归一化。各层表示先经多层感知机变换，再按重归一化权重加权求和得到最终表示。该过程对每个时刻独立执行，k 在所有时刻固定，验证了中间层信息的价值，但无法让不同难度时刻使用不同层数。

动态路由以余弦相似度度量时刻表示与可学习路由向量的匹配，经 S 形函数映射至 0 至 1 区间得到激活概率，并与可学习阈值比较生成二值门。训练前向保留二值门以实现稀疏选择，反向以直通估计让梯度经连续概率回传。为避免空激活，强制至少保留 1 层，得分最高的层在不足时被补选。选中层经变换后按门求和并除以激活数，保证分母恒不为零。

为理解从固定数量到按需数量再到难度引导的递进，建议先看中间分支的计数与阈值框，再看右侧蓝色难度估计如何经偏置机制汇入路由。注意 3 种运算符号分别对应相加、加权与除以层数，同时对照多层感知机支路与主路由支路的汇合点，才能看清每条路径的输入输出关系。

[![原论文 Figure 2：Illustrations of the three proposed Mixture of Layer-wise Tokens (MoLT) variants.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-2.png)

*论文图 2：三级路由对比：固定前 k 选择、可学习阈值与难度偏置的汇入路径（原论文 Figure 2）。*

3 张子图自左至右为稀疏混合、动态路由与难度自适应动态路由。左图经路由器得到得分后进入前 k 选择框，红色方块为选中权重，多层感知机支路经相乘符号与主路汇合后输出顶部粉色序列。中图增加可学习阈值框与计数框，二值门为 1.0 或 0.0 ，相乘后除以激活数得到归一化表示。右图新增蓝色难度估计器与绿色上下层偏置机制，线性加 S 形函数构成路由器，相加符号将偏置加入基础对数几率后再经阈值判断。

#### 难度估计与上下层偏置的直觉

难度估计器对前端特征做层归一化后经两层映射与 S 形函数输出 0 至 1 的难度分，单模态变体分别用音频或视频前端，双模态变体估计音频与视频难度并取差值反映音频相对视频的不可靠程度。层序号映射至负 1 至正 1 的位置值，下层为负，上层为正，偏置为可学习系数乘以难度方向与位置值的乘积并加至基础对数几率。低难度提升下层对数几率以保留细节，高难度提升上层以借助上下文，该偏置只引导而不强制均匀使用。

### LRS3 噪声梯度下的词错误率与层分布证据

#### 协议公平性与词错误率总表

下表汇总原文 Table 2 与 Table 4 报告的关键词错误率，词错误率以 % 为单位，信噪比以 dB 为单位，干净表示无叠加噪声。训练使用 LRS3 约 433 小时与 VoxCeleb2 英语部分约 1,326 小时并以 Whisper 生成伪转录，评测在 LRS3 测试集进行，训练噪声为 NOISEX 人声嘈杂并以 75% 概率混合。骨干中编码器与大语言模型冻结，仅训练问询模块与层混合模块并以 QLoRA 微调解码器，解码采用束宽 5 ，保证基线与各变体在数据、噪声与解码上可比。

| 对比组 | 原文报告的词错误率组 |
| --- | --- |
| DD-MoLT (Audio, U-6) | 6.45, 13.93, and 19.82 % at −5, −10, and −15 dB |
| CDD-MoLT (U-6) | 0.77, 1.16, and 2.28 % at clean, SNR 5, and SNR 0 dB |

难度自适应在重噪声下最优，原文报告 DD-MoLT 为 6.45, 13.93, and 19.82 % at −5, −10, and −15 dB ，较动态路由低 0.49, 0.99, and 1.36 个绝对词错误率点。跨模态在干净与轻噪声下最优，原文报告为 0.77, 1.16, and 2.28 % at clean, SNR 5, and SNR 0 dB ，更大训练量下原文报告 13.85% vs. 17.10% at −15 dB ，优势随噪声加重而扩大。本文仅以词错误率评价，未报告人工听测或神经代理分数，重噪声下单模态音频难度仍保留优势，统一加权与音频层混合则未胜出。

为理解为何仅上层 6 层可作为候选，建议先看左右两幅子图的横轴层序号与纵轴得分，以及蓝色、绿色与红色 3 条曲线分别对应前 1 名至前 3 名的含义。特别注意左右纵轴量级差异巨大与阴影离散范围，并对比视觉上层峰值与音频末层尖峰的不同形态。

[![原论文 Figure 3：Per-layer routing score distribution of Top-3 S-MoLT applied to AV-HuBERT (left) and Whisper…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-3.png)

*论文图 3：视觉与音频编码器各层路由得分分布：视觉上层占优而音频集中于末层（原论文 Figure 3）。*

左图为 AV-HuBERT 层路由得分，横轴为 0 至 23 层，纵轴为 0 至 0.40 ，蓝色前 1 名在 21 层达到约 0.21 的峰值，绿色前 2 名在 20 层达到约 0.12 ，红色前 3 名在 22 层达到约 0.11 ，18 层至 23 层整体占优而 12 层以下接近于零。右图为 Whisper 层路由得分，纵轴高达 0.8 ，蓝色前 1 名在 23 层达到约 0.68 ，绿色在 22 层约为 0.22 ，其余中间层接近于零。该分布直接支撑 U-6 候选，并解释了音频层混合引入噪声而退化的原因。

### 额外参数与延迟开销是否可忽略

下表为原文 Table 5 报告的参数与预填充计算开销，预填充计算量以 T 为单位并在全部语句上平均，百分比为相对基线的增量。最大变体仅增加约 6.8M 参数，约为基线的 0.16% ，预填充计算至多增加 0.9% ，且混合模块仅在问询模块前运行一次，不增加送入大语言模型的单元数与解码主导开销。

| Method | Added Params (% of baseline) | Prefill FLOPs (T) |
| --- | --- | --- |
| Baseline (Yeo et al., 2025) | – | 1.339 |
| S-MoLT (Top-6, U-24) | 4.2M (0.10%) | 1.350 (+0.9%) |
| D-MoLT (U-6) | 4.2M (0.10%) | 1.341 (+0.2%) |
| DD-MoLT (Audio, U-6) | 6.6M (0.15%) | 1.344 (+0.5%) |
| DD-MoLT (U-6) | 6.8M (0.16%) | 1.345 (+0.5%) |

基线预填充计算为 1.339 ，稀疏混合前 6 层为 4.2M 参数对应 0.10% 与 1.350 对应增加 0.9% ，动态路由上层 6 层为 4.2M 参数对应 0.10% 与 1.341 对应增加 0.2% ，音频难度与视频难度变体分别为 6.6M 对应 0.15% 与 6.8M 对应 0.16% ，计算量分别为 1.344 与 1.345 ，增量均在 0.5% 以内，证实层混合的直接开销可忽略。

下表为原文 Table 6 报告的中位单句延迟，端到端以 ms 为单位，路由耗时以 ms 为单位并附占端到端的百分比，生成单元数平均为 9.9 。测试在单张 NVIDIA L40 上以批量 1 与束宽 5 完成，路由耗时经事件计时隔离测量，端到端中位数的微小波动主要来自解码随机性而非系统性差异。

| Method | End-to-end (ms) | Routing (ms) | Gen. tokens |
| --- | --- | --- | --- |
| Baseline (Yeo et al., 2025) | 428 | – | 9.9 |
| S-MoLT (Top-6, U-24) | 444 | 0.47 (0.11%) | 9.9 |
| D-MoLT (U-6) | 444 | 0.55 (0.12%) | 9.9 |
| DD-MoLT (Audio, U-6) | 443 | 0.85 (0.19%) | 9.9 |
| CDD-MoLT (U-6) | 421 | 0.91 (0.22%) | 9.9 |

路由本身均低于 1 ms ，占比至多 0.22% ，各策略间无实质差异，分别为 0.47 、0.55 、0.85 与 0.91 ms 。端到端中位在 421 ms 至 444 ms 之间，基线为 428 ms ，生成单元数均为 9.9 ，表明延迟主要由大语言模型解码决定。原文明确指出 421 ms 不应解读为真实加速，效率结论成立的前提是离线批量为 1 的测量条件，未验证流式或大批量吞吐。

### 激活数量与随信噪比的层漂移行为

为检验难度引导是否真正改变层使用而非仅改变层数，建议按左中右三幅子图分别观察动态路由、音频难度与跨模态变体。横轴为干净至负 15 dB ，纵轴为激活时刻百分比，重点比较上层与下层曲线的升降方向，并注意左侧平坦曲线与中右侧交叉曲线的本质区别。

[![原论文 Figure 6：Per-layer activation ratio of the upper-six candidate layers (L18–L23) as a function of SNR,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/331ae4a6bf61/figure-6.png)

*论文图 6：上层候选随信噪比变化的激活比例：难度引导带来噪声自适应上移（原论文 Figure 6）。*

左侧动态路由上层 6 层基本平坦，18 层约为 68% ，19 层约为 78% ，20 层约为 93% ，21 层至 23 层约为 99% 至 100% ，与信噪比无关。中部音频难度在干净时 18 层至 20 层接近 99% 而 22 层约为 17% 且 23 层约为 3% ，至负 15 dB 时 18 层降至约 2% 而 22 层与 23 层升至约 99% 。右侧跨模态趋势相近，干净时 18 层较高而 23 层约为 34% ，重噪声时上层升至约 99% 而下层降至个位数，直接呈现低难度用下层、高难度用上层的预期行为。

平均激活层数方面，动态路由为 5.38 ，视频难度为 5.34 ，音频难度为 4.04 且方差最小为 0.36 ，跨模态为 4.63 但方差最大为 1.21 ，表明获益来自选对层而非选多层。难度分随噪声上升而上升，音频前端从 0.39 升至 0.81 ，跨模态从 0.01 升至 0.74 ，解码器置信同步下降，合并相关为负 0.58 ，与词错误率相关为 0.43 至 0.45 ，区分含错语句的能力为 0.78 至 0.79 ，固定信噪比内仍保留 0.04 至 0.10 的微弱关联，说明并非纯信噪比代理。

跨语料在 LRS2 上重训后，跨模态在负 15 dB 将词错误率从 49.35% 降至 34.35% ，相对降幅达 30.4% ，优于域内幅度。在 MUSAN 音乐与自然噪声上的零样本曲线紧贴域内人声嘈杂曲线，表明非过拟合于训练噪声。辅助损失方面，负载均衡与多样性均导致退化，简单性损失与无约束接近，证实均匀使用与任务目标错位，难度自适应按需增减层数才是关键。

### 适用边界、复现前提与选型建议

#### 适用边界与未验证条件

方法的首要边界在音频编码器侧，对 Whisper 做层混合总体上降低各条件性能，路由得分高度集中于末层而中间层可忽略，表明其识别信息集中于末层，混合反而引入噪声。实验仅覆盖 AV-HuBERT 与 Whisper 组合，未验证其他语音或视觉编码器，且训练噪声以人声嘈杂为主，流式因果、前瞻缓存与强混响等部署条件均未验证。评价仅用词错误率，未包含人工听测与置信区间，跨语料与未见噪声虽有验证但仍限于英语句子朗读场景。

辅助损失的对比进一步划定边界。负载均衡迫使各层激活率均匀，多样性迫使各层选择模式互异，二者在 LRS3 上均未带来增益，重噪声下甚至明显退化。简化损失仅压制总激活量，与已收敛到稀疏路由的动态机制作用重叠，效果与原始动态路由相当。跨语料重训显示难度感知在 LRS2 上依然成立，未见的音乐与自然噪声下各变体曲线紧贴域内人声嘈杂曲线，说明增益来自真正的噪声鲁棒性而非对训练噪声的过拟合。

动态路由与固定选择的本质差异在于激活数量逐词元可变，固定选择对所有词元取相同数量层，而动态路由以余弦相似度计算路由分，经 S 型函数映射后与可学习阈值比较。可学习阈值初值对应函数值为 0.5，最小激活数为 1，聚合时除以实际激活数保证分母非零。难度引导不直接覆盖路由，仅以偏置项推动选择，低难度增强下层对数几率，高难度增强上层对数几率，跨模态变体以音频与视频难度差作为方向信号。

#### 复现所需的执行过程

复现需满足严格的数据与训练一致性，视频 25 fps 并以人脸检测裁剪嘴部，音频 16 kHz 转对数梅尔谱并补齐，噪声混合概率与伪转录流程需与附录一致。编码器与大语言模型冻结，仅训练问询模块与层混合模块，解码器以 QLoRA 微调并用束搜索解码。原文未披露代码与权重，本次也未收到可验证的资源绑定，附录的超参数、延迟测量与消融细节是目前唯一的复现依据。具体而言，嘴部裁剪为 96 × 96 像素灰度并水平翻转增强，音频补齐至 30 s 后提取 80 维对数梅尔谱，人声嘈杂以 75% 概率混入，解码器微调秩为 16 并以束宽 5 解码，训练在 8 张 L40 48 GB 上完成。

主干沿用多模态大语言模型对照，视觉编码器为 24 层自监督模型，音频编码器为中等规模英语识别模型，解码器为 LLaMA-3.2 3B。训练用 433 小时口语语料与 1,326 小时英语视频语料的伪转录，合计 1,759 小时，评测在前者测试集上按干净至负 15 分贝多档信噪比展开。难度估计器隐维取特征维度的 1/4，经层归一化与非线性映射输出 0 至 1 难度分，难度尺度初值为 1.0 并随任务损失端到端学习。

开销层面，最大变体仅增加约 6.8M 参数，约占对照 0.16%，预填充计算量增幅至多 0.9%，词元数与解码主导成本不变。实测路由本身每句不足 1 ms，不超过端到端时延的 0.22%，端到端中位数差异主要来自解码波动而非路由策略，平均生成 9.9 个词元。因此在目标硬件上重测批量与流式时延后，层混合的额外负担可视为可忽略，选型重点应放在噪声条件与难度信号的匹配上。

#### 工程选型建议

工程选型上，若目标为强噪声鲁棒性，应优先在视觉上层 6 层上启用音频难度引导，若兼顾干净与轻噪声，可采用跨模态难度以获得更均衡的表现。候选层不宜盲目扩大至全部 24 层，重噪声下上层 6 层已显著优于全层。均匀负载类辅助损失与音频层混合不建议直接采用，实际部署还需在目标硬件上重测批量与流式延迟后再做取舍。上层 6 层平均激活 4 至 6 层，其中音频难度变体最稀疏而跨模态变体方差最大，说明关键不在总数而在是否把困难词元送往上层，难度估计器隐维取为特征维度的 1/4 并经层归一化与非线性映射得到 0 至 1 之间的难度分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频 16 kHz 采样并转为 80 维对数梅尔谱后补齐至 30 秒，视频 25 fps 采样并裁剪 96 × 96 像素灰度嘴部区域，编码对齐后音频与视觉特征均为 25 Hz，送入大语言模型前压缩至约 3.5 个多模态语音单元每秒
- **训练与评测数据**：训练使用 LRS3 约 433 小时转录数据与 VoxCeleb2 英语部分约 1,326 小时数据并以 Whisper 生成伪转录，评测在 LRS3 测试集进行，另在 LRS2 上重训验证跨语料泛化，训练以 75% 概率混合 NOISEX 人声嘈杂，评测覆盖干净与 5 dB、0 dB、负 5 dB、负 10 dB 与负 15 dB 条件
- **算力与训练耗时**：8 张 NVIDIA L40 48 GB GPU 完成 30,000 步训练，推理延迟在单张 NVIDIA L40 上以批量 1 与束宽 5 测得全量 LRS3 测试集的中位单句耗时
- **核心超参数与配置**：优化器为 Adam 参数为 0.9 与 0.98，学习率 1×10−4 经余弦退火至 1×10−5 并有 0.5k 步热身，解码器以 QLoRA 微调秩 16 缩放 32 舍弃率 0.05，阈值对数几率初值对应 0.5，最小激活数 1，难度缩放系数初值 1.0 并可学习，解码束宽 5 温度 0.3
- **推理速度与部署开销**：最大变体增加约 6.8M 参数约为基线 0.16%，预填充计算至多增加 0.9%，路由本身低于 1 ms 占比至多 0.22%，送入大语言模型的单元数与生成单元数 9.9 保持不变，端到端延迟主要由解码决定
- **开源产物与协议状态**：原文未披露代码、权重、数据或演示页面的公开信息，本次也未收到可验证的资源绑定，无法确认是否公开，复现需按附录预处理与训练设定自行实现
- **附录与补充材料要点**：附录给出预处理与训练解码设定、延迟分解、LRS2 跨语料与 MUSAN 未见噪声验证、与外部专家混合系统的对比、随信噪比变化的每层激活曲线以及负载均衡多样性与简单性辅助损失的消融

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1872`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1872/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1872.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1872`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全量训练下CDD-MoLT在-15dB将WER从17.10%降至13.85%，干净1759小时0.69%为表3最低并优于100K小时系统，增益随噪声加重扩大且代价极小。

- 核心优势：LRS2重训后CDD-MoLT在-15dB从49.35%降至34.35%相对降低30.4%，MUSAN未见音乐与自然噪声曲线紧随域内babble曲线，跨语料与跨噪声泛化扎实。

- 核心优势：提出按词元可变层数阈值路由与单模态及跨模态难度偏置完整公式，含直通估计器与最小激活1层保证，机制清晰可验证且送入解码器词元数不变。

- 主要短板：正文称D-MoLT一致优于基线但表2中D-MoLT在5dB为1.47%差于基线1.37%，存在表文口径矛盾需压低清晰度。

- 主要短板：难度分数在固定信噪比内与WER相关仅0.04至0.10而主要随信噪比变化，说明难度信号真实逐话语区分力有限。

- 主要短板：论文未提及代码权重与演示链接且未发现可验证官方HTTPS资源URL，独立复现需自建完整管线。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
