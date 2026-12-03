---
title: "Dr.EMO: De-biased Reward Optimization for Emotionally Expressive Text-to-Speech"
date: 2026-12-02
draft: false
tags: [文本到语音, 语音情感识别, 强化学习, 人类参与评测]
categories: [论文速递]
description: "针对真实人声训练的情感识别模型在合成语音上与人耳脱节的问题，Dr.EMO 用人工筛选的混合数据训练出去偏奖励并结合情感、内容与时长多目标组相对策略优化，在两条骨干上将人工情感成功率提升至 91.1% 与 91.7% ，代价是机器预测自然度分轻微回落且开心一类泛化仍存短板。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01849"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "去偏奖励优化如何让合成语音情感更鲜明可感"
paper_digest_original_title: "Dr.EMO: De-biased Reward Optimization for Emotionally Expressive Text-to-Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01849v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01849v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01849v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对真实人声训练的情感识别模型在合成语音上与人耳脱节的问题，Dr.EMO 用人工筛选的混合数据训练出去偏奖励并结合情感、内容与时长多目标组相对策略优化，在两条骨干上将人工情感成功率提升至 91.1% 与 91.7% ，代价是机器预测自然度分轻微回落且开心一类泛化仍存短板。"
paper_digest_reader_sections: [{"heading":"合成语音情感奖励为何与人耳判断脱节","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Dr.EMO 两阶段去偏与多目标优化总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合人工筛选数据如何炼出去偏情感奖励模型","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多目标组相对策略优化如何守住内容与时长","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"去偏奖励为何带来九成以上人工情感成功率","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时长与内容约束及跨生成器泛化代价何在","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种前提下结论成立与复现需核对什么","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Northeastern University"],"name":"Haishu Zhao"},{"affiliations":["Northeastern University"],"name":"Yuan Ge"},{"affiliations":["Northeastern University"],"name":"Bingsen Zhou"},{"affiliations":["Northeastern University"],"name":"Bingyu Liu"},{"affiliations":["Northeastern University"],"name":"AoKai Hao"},{"affiliations":["Northeastern University"],"name":"Kaiyang Ye"},{"affiliations":["Northeastern University"],"name":"Junxiang Zhang"},{"affiliations":["Northeastern University"],"name":"Chenglong Wang"},{"affiliations":["Northeastern University"],"name":"Jingbo Zhu"},{"affiliations":["Kunming University of Science and Technology"],"name":"Zhengtao Yu"},{"affiliations":["Northeastern University"],"name":"Tong Xiao"}]
paper_digest_abstract_sha256: "c722d3c1ca916e2c2d1e006cfd7e5be7127470619cf5c7efd40c2d85d701dea6"
paper_digest_sidecars: {"citation.bib":{"sha256":"dc32ac29c75755d167738d50bf27b3e918b59d40b15bcb9aa99651999600c85e","url":"/audio-research-portal/client/papers/2026-12-02/2612-01849/citation.bib"},"citation.json":{"sha256":"066616cebc103997f6c643675904dbf26cb5c70936b5f36018bf5de96562918d","url":"/audio-research-portal/client/papers/2026-12-02/2612-01849/citation.json"},"citation.ris":{"sha256":"ffce76757000dba2e2f01ecb90b5a58591c2afd0d8f3df050e4b4045e3ff4df6","url":"/audio-research-portal/client/papers/2026-12-02/2612-01849/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b78484a0e09653ca0b7018796e2638f240efb9a7a062298ead8f39cebcdce95a","url":"/audio-research-portal/client/papers/2026-12-02/2612-01849/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "06a95fc027be86395e31a708aab9814f7da92af651da4221bfa71db18da90e3b"
paper_digest_api_reader_plan_sha256: "cf301f13cc21c1cf7b93ebd10c854bd5ffabe4735a7f434861f1b55bf17ea85b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d3c10785b49926f1c6a461ec7eb8aa1269c5c897e20d2555e70b0b00e7128ccc"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "2e03edfa3124b32ac41b28d47ce75d9451e7f0ba53190ae50ae76d64b3020d1f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "403a9df40c79c030cc25a9acf1b5b4f621530d0f7e04912f978b238dad33a1be"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "78c6df674122f3fee1bc6b70541ec027f6533107d8d888c0c71c47fd4faa0816"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 去偏奖励优化如何让合成语音情感更鲜明可感

> 英文题目：*[Dr.EMO: De-biased Reward Optimization for Emotionally Expressive Text-to-Speech](https://arxiv.org/abs/2612.01849v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Haishu Zhao：Northeastern University
- Yuan Ge：Northeastern University
- Bingsen Zhou：Northeastern University
- Bingyu Liu：Northeastern University
- AoKai Hao：Northeastern University
- Kaiyang Ye：Northeastern University
- Junxiang Zhang：Northeastern University
- Chenglong Wang：Northeastern University
- Jingbo Zhu：Northeastern University
- Zhengtao Yu：Kunming University of Science and Technology
- Tong Xiao：Northeastern University

## 📌 核心摘要

**问题与瓶颈：** 文本到语音合成需由文字与情绪控制信号生成内容可懂且情绪鲜明的语音，现有基于神经编解码词元语言建模的系统常出现内容正确但情绪表达微弱的问题。监督微调等离策略后训练稳定但易遗忘且泛化受限，而在线强化学习虽能探索分布尾部，却依赖语音情感识别模型在合成语音上给出奖励。论文指出，在真实人类语音上训练的识别模型难以泛化到合成语音分布，其预测与人类对合成语音情绪的判断存在系统性错位，直接用作奖励会误导优化方向。

**核心思路与方法架构：** 与直接沿用现成识别模型做奖励的最接近基线相比，增量在于先对奖励模型去偏，再以多目标组相对策略优化约束情绪表达与内容保真。输入为文本与 5 种目标情绪之一的控制信号，策略在同一输入下采样一组候选语音，去偏后的 Qwen2.5-Omni-SER 模型判别每条候选是否表达目标情绪并给出 +3 或 -1 的离散情绪奖励，SenseVoiceSmall 转写给出基于词错率（WER）的奖励，组内中值时长给出相对时长奖励，三者加权指导策略更新。去偏阶段解冻 Emotion2vec 的嵌入参数或 Qwen2.5-Omni 的 Whisper 编码器连同预测头，在 8K 条人工筛选合成语音与 4K 条真实语音上微调，使奖励更贴近人类对合成语音的感知。内容严重损坏时情绪奖励被覆写为 -2，时长奖励以组内中值归一化抑制拖尾与过慢语速，优化沿用标准 GRPO 截断与 KL 正则而不改动其流程。

**关键实验与核心代价：** 在由 200 条 LibriTTS-train 文本各合成 5 种情绪组成的 1K 条 held-out 评测上，以人类标注的情绪成功率（ESR）衡量，Dr.EMO 在 CosyVoice2-0.5B 上从 61.5% 提升至 91.1%，在 CosyVoice3-0.5B 上从 56.7% 提升至 91.7%，均高于表内 IndexTTS2 的 60.5%、GPT-4o-TTS 的 41.2% 与 Gemini-2.5-Pro 的 77.7%。同表词错率分别降至 3.15% 与全表最低的 2.79%，说话人相似度保持或略升，但 UTMOSv2 预测分从 3.48 降至 3.21 与从 3.47 降至 3.25，而附录 4 系统共 1K 条规模的人工平均意见分仍与基线相当，表明自动 MOS 下降未直接等同人感自然度退化。关键消融显示仅用情绪奖励时词错率恶化至 78.95% 而基本不可懂，加入内容奖励与时长系数 1.0 后拖尾率从 7.7% 降至 0.0% 且词错率保持低位，这是情绪增强的主要代价与约束来源。

**适用边界与深读导览：** 结论成立依赖人工筛选的清晰情绪合成数据、5 种离散情绪标签与英语朗读类文本，在 happy 等类别与失败表达样本上奖励一致性仍有限，且未覆盖多语言、长音频与实时部署约束。跨生成器泛化仅在成功表达子集上验证，时长奖励为组内相对约束而不固定绝对时长。欲深究奖励去偏的正负样本划分与平衡精度、GRPO 三项奖励的权重选择及跨基准保真结果，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/965002973/De-biased-Reward-Optimization> — 链接不可用（HTTP 404）

- 论文所列链接：<https://huggingface.co/FunAudioLLM/SenseVoiceSmall> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/myleslinder/tess> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/AbstractTTS/CREMA-D> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/BytedanceSpeech/seed-tts-eval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://openslr.trmal.net/resources/60/test-clean.tar.gz> — 链接可访问（HTTP 200）

- 论文所列链接：<https://openslr.trmal.net/resources/60/train-clean-100.tar.gz> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 合成语音情感奖励为何与人耳判断脱节

情感表达是语音合成从可懂走向自然的关键一环。系统的输入是一段待朗读文本与一个情感控制信号，输出是一段波形，要求内容准确、音色稳定且情感清晰可辨。近年来基于神经编解码与语言模型的合成流程大幅提升了自然度，但如何让合成语音在愤怒、开心、中性、悲伤与惊讶之间呈现鲜明可感的差异，仍是未完全解决的问题。

论文把情感是否成立交给人耳判定。同一批合成语音先按目标情感分组，再由标注者依据音高、能量、语速、重音与音质等韵律线索给出肯定或否定标签。奖励模型评测采用较宽松的标准，允许微弱但可辨的线索通过，以便在优化早期保留信号。语音合成评测则采用更严格的人工情感成功率，要求情感清晰可感，每条语音由 2 名不知系统身份的标注者独立盲听，分歧再由第三人与第四人裁决。

#### 两类改进路线与奖励脱节

已有改进路线分为两类。离线监督微调直接用标注数据训练，稳定省数据，但容易遗忘原有能力且泛化有限。在线强化学习从自身采样中探索少见的情感实现方式，更适合挖掘分布中少见的表达，却完全依赖奖励方向。当前情感强化学习多用在真实人声上训练的语音情感识别模型打分，默认其能泛化到合成语音。这一假设忽视了真实与合成分布之间的系统性差异，导致奖励与人耳判断脱节。

为验证脱节程度，作者用 CosyVoice2 合成 200 个不同文本在 5 种目标情感下的语音，共 1,000 条，其中 816 条被判为成功表达，184 条为失败。常用语音情感识别模型 Emotion2vec 仅取得 58.7% 的总体一致率，开源多模态模型 Qwen2.5-Omni 仅 36.4%。前者在悲伤与惊讶正例上低至 29.2% 与 18.3%，后者在除中性外的正例上几乎失效。这一对比说明通用语音理解不等于可靠的合成语音情感判断。

组相对策略优化的执行方式决定了它对奖励质量更为敏感。该方法每次针对同一文本与情感条件采样一组候选语音，先为每条候选计算组合奖励，再用组内均值与标准差换算为相对优势，使组内表现更好者获得正向更新。优化过程保留裁剪与散度约束，避免偏离参考策略过远。由于候选来自模型自身分布，分布尾部少见的情感实现方式也能被探索到，但奖励若存在系统性偏差，探索方向同样会被带偏。

#### 去偏与多目标优化的分工

针对上述脱节，论文提出 Dr.EMO 框架，分为奖励去偏与多目标组相对策略优化两个阶段。奖励去偏阶段用 8K 条人工筛选的合成语音与 4K 条真实人声联合训练，5 类情感均衡分布，解冻语音编码器与情感预测头，使模型捕捉合成语音中的韵律模式。优化阶段将去偏后的情感奖励与内容奖励、时长奖励组合，前者判断目标情感是否实现，后两者约束内容准确与时长合理，避免为取悦情感打分而牺牲可懂度或拖长语音。

为支撑去偏，作者构建人工核验的训练集，合成部分用 LibriTTS 测试集与 SeedTTS 测试集文本配 RAVDESS 提示音频生成，再人工筛选保留情感鲜明的语音，真实部分从 TESS 与 CREMA-D 随机抽取，两部分均在 5 类情感上均衡分布，且与 1,000 条留出评测集无重叠。编码器与预测头联合更新，使模型捕捉合成语音特有的韵律模式，而非仅复用真实人声的分类边界。

3 类奖励在训练中各司其职且存在明确先后。去偏情感奖励只判断合成语音是否被识别为目标情感，命中给予 3 分，否则给予 -1 分，以降低置信度标定误差的影响。内容奖励用小型语音识别模型转写合成语音，再按词错误率给出分级分数，误差越大分数越低。当内容分数低于 0.5 时，表明内容已严重损坏，此时以 -2 覆盖情感奖励，避免情感鲜明但内容错误的样本获得正向信号。时长奖励以组内中位数为基准，对偏离典型的过长或过短候选施加惩罚，从而抑制语速过慢与尾音拖长。

### Dr.EMO 两阶段去偏与多目标优化总览

理解 Dr.EMO 可先抓住两处增量。第一处是奖励端，用 8,000 条人工筛选的合成语音混合 4,000 条真实语音，训练出与人耳更一致的 Qwen2.5-Omni-SER，替代直接沿用的真实人声情感识别模型。第二处是策略端，在 CosyVoice2-0.5B 与 CosyVoice3-0.5B 上做多目标组相对策略优化，同时优化情感、内容与时长。

下图将三块逻辑浓缩为 3 个面板，可对照阅读。上排左右对比仅用人类语音监督与混合人类合成语音训练的差异，下方面板展示语音合成策略在线采样多条波形后分送 3 路奖励再加权求和回传，箭头方向即为端到端数据流向，颜色深浅对应不同功能模块。

[![原论文 Figure 1：Overview of Dr.EMO: reward model de-biasing and multi-objective GRPO for emotional TTS.](https://arxiv.org/html/2612.01849v1/ICLR27_main.drawio.svg)](https://arxiv.org/html/2612.01849v1/ICLR27_main.drawio.svg)

*论文图 1：两阶段去偏与三路奖励优化总览，左侧偏差对照右侧混合训练对齐下方多目标回传（原论文 Figure 1）。*

像素显示上排左右形成对照。左侧浅红底框为人类语音单独监督的情感奖励模型，在人类语音上打勾，在合成语音上打叉，标注合成语音分布差异。右侧浅蓝底框为混合人类与合成语音训练的去偏模型，在两侧均打勾，标注与人耳判断对齐。下方面板展示语音合成策略在线采样多条波形，分别送入去偏情感奖励、内容保真奖励与时长控制奖励，再按加权求和得到组奖励回传更新策略。

以一个教学例子串起数据流，数值仅为示意，不代表原文披露。假设输入 1 秒文本与一个目标情感标签，如开心，合成策略先生成一组候选波形。原文未披露采样率、帧长与编码维度，因此无法给出确切张量形状。概念上，每条候选波形一路送入去偏情感模型得到离散情感标签，一路送入 SenseVoiceSmall 转写为文本以计算词错率，一路计算自身时长与组中位数的相对偏离，3 路分数再合成为最终奖励。

### 混合人工筛选数据如何炼出去偏情感奖励模型

去偏的关键是让人耳可验证的合成语音进入训练。作者用 CosyVoice2 以 RAVDESS 情感提示音为条件，基于 LibriTTS 与 SeedTTS 文本合成候选，再人工保留 8,000 条情感明确的合成语音，混合从 TESS 与 CREMA-D 随机抽取的 4,000 条真实语音。两部分均在 5 种情感上均衡，且与 1,000 条评测集无重叠。训练时解冻 Emotion2vec 嵌入参数与 Qwen2.5-Omni 的 Whisper 编码器及各自预测头。下表展示 4 种奖励模型在同一评测集上的分情感一致率。

|  | Category | Angry | Happy | Neutral | Sad | Surprised |
| --- | --- | --- | --- | --- | --- | --- |
| I. Vanilla Speech Emotion Recognition Models |  |  |  |  |  |  |
| Emotion2vec | Positive | 72.4 | 57.0 | 74.2 | 29.2 | 18.3 |
| Emotion2vec | Negative | 100.0 | 68.1 | 0.0 | 90.6 | 95.9 |
| Qwen2.5-Omni | Positive | 9.7 | 11.7 | 80.3 | 1.2 | 1.6 |
| Qwen2.5-Omni | Negative | 100.0 | 80.6 | 0.0 | 96.9 | 100.0 |
| II. Fine-tuning SER Models with Synthesized Speech |  |  |  |  |  |  |
| Emotion2vec-SFT | Positive | 82.7 | 34.4 | 84.3 | 31.0 | 48.4 |
| Emotion2vec-SFT | Negative | 50.0 | 83.3 | 0.0 | 90.6 | 83.8 |
| Qwen2.5-Omni-SER | Positive | 100.0 | 78.1 | 96.0 | 82.7 | 92.1 |
| Qwen2.5-Omni-SER | Negative | 25.0 | 50.0 | 50.0 | 53.1 | 60.8 |

表中正例要求模型判对目标情感，负例要求不判目标情感。原始 Emotion2vec 在愤怒正例达 72.4% ，但悲伤与惊讶正例仅 29.2% 与 18.3% ，中性负例为 0.0% 。原始 Qwen2.5-Omni 除中性外正例几乎失效，愤怒、开心、悲伤与惊讶正例仅 9.7% 、11.7% 、1.2% 与 1.6% 。Emotion2vec 微调后总体一致率仅 63.9% ，提升 5.2 个百分点。微调后 Qwen2.5-Omni-SER 在愤怒、中性、悲伤与惊讶正例分别达 100.0% 、96.0% 、82.7% 与 92.1% ，总体一致率 84.1% ，超出原始 Qwen2.5-Omni 47.7 个百分点，超出 Emotion2vec 25.4 个百分点。

去偏模型定型后，情感奖励的设计刻意保持简单离散，以降低对置信度校准的敏感度。记合成语音为 \(D_{S}\) ，目标情感为 \(C\) ，奖励模型 \(R_{\phi}\) 给出预测标签 \(\hat{C}\) ，取 5 类中概率最大者。奖励只看预测是否等于目标，成功给较大正值，失败给较小负值，不对称尺度强调成功实现。下式给出具体赋值。

\[R_{\mathrm{emo}}(D_{S},C)=\begin{cases}+3,&\hat{C}=C,\\ -1,&\mathrm{otherwise}.\end{cases}\]

该式的统计直觉是把连续置信压缩为二值成败，避免模型靠调高置信度刷分。取极端看，若组内全部判对，情感奖励恒为 \(+3\) ，组内无差异，优势为零，策略不受情感梯度推动。若全部判错，奖励恒为 \(-1\) ，同样无差异。只有组内有对有错时，相对优势才能拉开成功与失败候选的更新差距。下游将该奖励与内容与时长两项约束相加，并设内容严重损坏时以 \(-2\) 覆盖，从源头阻止情感正确但文本错误的样本获得正信号。

### 多目标组相对策略优化如何守住内容与时长

策略优化采用组相对策略优化，不改动其截断与散度约束，只重新设计奖励。给定输入文本 \(D_{T}\) 与情感控制信号 \(C\) ，策略 \(S_{\theta}\) 为同一输入采样一组 \(K\) 条候选 \(D_{S}^{(k)}\) 。每条候选得到多目标奖励 \(r^{(k)}\) ，再在组内做标准化得到相对优势，用于指导更新。下式定义该标准化过程。

\[A^{(k)}=\frac{r^{(k)}-\mathrm{mean}(\{r^{(j)}\}_{j=1}^{K})}{\mathrm{std}(\{r^{(j)}\}_{j=1}^{K})}.\]

该式的物理直觉是在组内做横向比较，而非与全局阈值比较。分子是单条奖励与组均值之差，分母是组标准差，优势 \(A^{(k)}\) 为无量纲的相对名次。取极端看，若组内奖励完全相同，分母为零，实际计算需防止除零，此时应视为无学习信号。若某条远高于组均值，其优势为大的正数，更新步长相应增大。下游将优势送入带截断与散度正则的策略目标，只推动组内相对更优的情感实现，避免绝对分数漂移带偏整体。

只优化情感会诱发夸张发音，情感分高但文本错乱。为守住内容，作者引入基于 SenseVoiceSmall 的语音识别奖励。记转写结果为 \(\hat{D}_{T}\) ，词错率为 \(\mathrm{WER}\) ，奖励随错误率线性下降并截断于零，提供分级监督。下式给出定义，符号中 \(D_{T}\) 为输入文本，\(\hat{D}_{T}\) 为识别文本。

\[R_{\mathrm{asr}}(D_{T},\hat{D}_{T})=\max\left(0,1-\mathrm{WER}(D_{T},\hat{D}_{T})\right).\]

该式的统计直觉是用语义明确的错误率约束声学探索。当转写完全正确，词错率为零，奖励为 \(1\) 。当错误率超过 100% ，奖励被截断为 \(0\) ，不再提供负向区分。取极端看，若策略为讨好识别而放慢语速，识别奖励虽高，但时长奖励会惩罚拖长。更关键的是，当该奖励低于 0.5 ，表明内容严重损坏，原文以 \(-2\) 覆盖情感奖励，确保情感正确但文本错误的样本不会获得正向推动。最终奖励为三项加权求和，情感系数为 1 ，语音识别权重为 1 ，时长权重经消融定为 1.0 ，冻结奖励与识别模型，只更新合成策略。

### 去偏奖励为何带来九成以上人工情感成功率

#### 主表协议与总体权衡

评测沿用 200 个与训练无重叠的文本，每个文本在 5 种情感下合成，共 1,000 条。内容保真用 Whisper-Large-V3 计算词错率，音色相似度用 WavLM-large 余弦相似度，质量用 DNSMOS 与 UTMOSv2 预测分。情感侧报告基于 Emotion2vec 的嵌入相似度与分类准确率，但主要依据是更严格的人工情感成功率。每条语音经 2 人盲听随机排序裁决。对比包含原骨干、替换不同情感奖励的变体，以及 IndexTTS2、GPT-4o-TTS 与 Gemini-2.5-Pro。下表列出全部系统的质量与情感分数。

| Model | Speech Quality WER↓ | Speech Quality SS↑ | Speech Quality MOS_D↑ | Speech Quality MOS_U↑ | Emotion Expressiveness E-SIM↑ | Emotion Expressiveness E2V-Acc↑ | Emotion Expressiveness ESR↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CosyVoice2-0.5B | 3.24 | 45.4 | 3.90 | 3.48 | 95.8 | 46.3 | 61.5 |
| + Emotion2vec | 3.22 | 50.9 | 3.87 | 3.19 | 96.0 | 85.8 | 79.3 |
| + Qwen2.5-Omni | 3.18 | 46.8 | 3.87 | 3.29 | 95.8 | 56.5 | 32.2 |
| + Qwen2.5-Omni-SER (Ours) | 3.15 | 48.9 | 3.85 | 3.21 | 95.9 | 80.8 | 91.1 |
| CosyVoice3-0.5B | 4.01 | 48.8 | 3.91 | 3.47 | 96.0 | 35.8 | 56.7 |
| + Emotion2vec | 2.98 | 50.2 | 3.84 | 3.16 | 96.0 | 96.1 | 83.7 |
| + Qwen2.5-Omni | 3.00 | 50.2 | 3.62 | 3.00 | 96.0 | 75.1 | 74.9 |
| + Qwen2.5-Omni-SER (Ours) | 2.79 | 50.9 | 3.89 | 3.25 | 96.1 | 82.0 | 91.7 |
| IndexTTS2 | 3.48 | 60.9 | 3.75 | 3.08 | 96.1 | 50.6 | 60.5 |
| GPT-4o-TTS | 2.99 | – | 3.82 | 3.56 | – | 45.5 | 41.2 |
| Gemini-2.5-Pro | 2.83 | – | 4.06 | 3.63 | – | 50.4 | 77.7 |

去偏奖励在各自骨干分组内人工成功率最高，CosyVoice2 从 61.5% 升至 91.1% ，提升 29.6 个百分点，CosyVoice3 从 56.7% 升至 91.7% ，提升 35.0 个百分点，后者为本表人工成功率列最高。内容侧词错率分别降至 3.15% 与 2.79% ，音色相似度升至 48.9 与 50.9 。代价是机器预测的自然度分轻微下滑，UTMOSv2 从 3.48 降至 3.21 与从 3.47 降至 3.25 。自动情感指标与人耳明显背离，Emotion2vec 奖励变体分类准确率更高但人工成功率反而低，嵌入相似度在 95.8 至 96.1 之间几乎不动，无法区分 32.2% 至 91.1% 的人工差异。附录人工自然度评测显示两者基本持平。

#### 分情感热图细读

为看清总体提升是否集中于个别情感，下图以热图展示 7 个系统在 5 种情感上的人工成功率。行对应愤怒、开心、中性、悲伤与惊讶，列对应两个原骨干、两个去偏后模型与 3 个外部系统，颜色越深表示成功率越高，可重点对比开心与惊讶两行在训练前后的明暗跳变。

![原论文 Figure 2：Emotion-wise human-labeled ESR (%) for the official CosyVoice2 and CosyVoice3 backbones,…](/audio-research-portal/images/papers/2612.01849/figure-2-5ae0b763f4f3e29d.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 2）

*论文图 2：七个系统在五种情感上的人工成功率热图，颜色越深表示表达越清晰（原论文 Figure 2）。*

像素显示去偏后两列在非中性情感上普遍变深。CosyVoice2 的开心从 34.0% 升至 75.0% ，悲伤从 48.0% 升至 90.5% ，惊讶从 51.0% 升至 99.0% 。CosyVoice3 的开心从 14.0% 升至 74.5% ，提升 60.5 个百分点，惊讶从 31.0% 升至 97.0% ，提升 66.0 个百分点，中性则稳定在 98.0% 。外部系统中 IndexTTS2 与 GPT-4o-TTS 的开心仅 7.5% ，悲伤与惊讶亦明显偏浅，Gemini-2.5-Pro 相对均衡但开心 59.5% 与惊讶 69.0% 仍低于去偏模型。

### 时长与内容约束及跨生成器泛化代价何在

#### 内容与时长消融

内容与时长约束的取舍由消融直接回答。所有消融沿用 15,000 条训练文本与相同优化设置，仅改变是否加入语音识别奖励与时长奖励系数。评测采用 Whisper-Large-V3 计算词错率，并以平均时长比、超长语音比例与 UTMOSv2 预测分衡量形态与质量。平均时长比越接近 1 越好，超长比例统计时长超过参考 1.5 倍的语音占比。下表给出 4 种配置的对比。

| Setting | WER↓ | ADR→1 | PSR↓ | MOS↑ |
| --- | --- | --- | --- | --- |
| Remo | 78.95 | – | – | – |
| Remo+Rasr | 3.62 | 1.16 | 7.7 | 3.19 |
| +Rdur (λdur=0.5) | 3.50 | 1.13 | 3.5 | 3.17 |
| +Rdur (λdur=1.0) | 3.39 | 1.13 | 0.0 | 3.18 |

仅用情感奖励时词错率高达 78.95%，语音基本不可懂，时长指标也无法统计。加入语音识别奖励后词错率回落至 3.62%，但平均时长比为 1.16，超长比例为 7.7%，存在放慢语速以迎合识别的现象。时长系数取 0.5 时超长比例降至 3.5%，取 1.0 时降至 0.0%，词错率进一步降至 3.39%，平均时长比为 1.13，预测分 3.18 与 3.19 基本持平，故终版取 1.0。下表展示通用合成能力是否受损，覆盖 Seed-TTS-Eval 与 CV3-Eval 英文子集的域外表现。

| Model | Seed-TTS-Eval TTS-EN WER↓ | Seed-TTS-Eval TTS-EN SS↑ | Seed-TTS-Eval VC-EN WER↓ | Seed-TTS-Eval VC-EN SS↑ | CV3-Eval TTS-EN WER↓ | CV3-Eval TTS-EN SS↑ | CV3-Eval TTS-EN MOS_D↑ | CV3-Eval X-ling. → EN WER↓ | CV3-Eval X-ling. → EN SS↑ | CV3-Eval X-ling. → EN MOS_D↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CosyVoice2 | 3.67 | 64.5 | 3.96 | 64.7 | 7.68 | 70.3 | 3.86 | 10.49 | 70.6 | 3.82 |
| CosyVoice2∗ | 3.64 | 64.5 | 3.88 | 64.6 | 6.93 | 70.5 | 3.86 | 8.99 | 70.8 | 3.83 |
| CosyVoice3 | 2.36 | 68.3 | 2.29 | 68.8 | 5.02 | 74.3 | 3.83 | 4.22 | 64.5 | 3.81 |
| CosyVoice3∗ | 2.21 | 68.6 | 2.14 | 68.6 | 4.93 | 73.8 | 3.82 | 3.78 | 64.2 | 3.80 |

该组域外结果显示情感优化未损害通用合成能力。CosyVoice2 在 CV3-Eval 合成上从 7.68% 降至 6.93%，跨语言合成从 10.49% 降至 8.99%，音色相似度与 DNSMOS 评分基本持平。CosyVoice3 同样在多数条件下词错率下降，相似度与质量分波动均在零点几以内。词错率下降而相似度保持稳定，说明情感优化在增强表达的同时兼顾了内容与音色。

#### 跨生成器泛化与时长形态

域外评测覆盖零样本合成、音色转换与跨语言合成等多种条件，上述词错率与相似度的变化表明通用能力得到保留。在此基础上，还需检验奖励模型本身能否跨生成器迁移。下图检验去偏奖励模型的泛化能力，测试语音来自 3 个未参与训练的系统，仅保留人耳判为成功的 949 条，指标方向越高越好。

![原论文 Figure 3：Emotion-wise generalization of emotion reward models on the human-labeled Positive subset of…](/audio-research-portal/images/papers/2612.01849/figure-3-1a65c6e74d221486.png)

*论文图 3：三个未见系统成功样本上的跨生成器情感一致率柱状对比（原论文 Figure 3）。*

图中 3 组柱形按愤怒、开心、中性、悲伤与惊讶排列，去偏模型在其中 4 组取得最高一致率。愤怒达 100.0%，中性为 92.5%，悲伤为 73.0%，惊讶为 80.5%，总体加权一致率为 81.98%，明显高于 Emotion2vec 的 56.38%。例外出现在开心，去偏模型为 57.7%，低于 Emotion2vec 的 65.8%，而原始 Qwen2.5-Omni 在开心、悲伤与惊讶上仅为 2.68%、2.0% 与 4.0%。这表明仅用 CosyVoice2 合成数据去偏已能跨生成器迁移，但开心仍是短板。时长约束的具体形态由下式给出。

\[R_{\mathrm{dur}}\!\left(D_{S}^{(k)}\right)=-\left|\frac{l_{S}^{(k)}-\widetilde{l}_{S}}{\widetilde{l}_{S}}\right|.\]

该式先取同组 \(K\) 条候选时长的中位数 \(\tilde{l}_{S}\) 作为参照，再以相对偏离的绝对值取负作为奖励。记第 \(k\) 条时长为 \(l_{S}^{(k)}\)，中位数为组内排序的中间值。若某条远长于中位数，如出现拖尾或异常停顿，其惩罚接近甚至超过 1，显著拉低总奖励。若恰等于中位数，奖励为零，不奖不罚。下游以权重 1.0 加权，既压住 7.7% 的超长比例，又不损伤词错率与预测分，实现了情感增强与时长稳定的兼顾。

### 在何种前提下结论成立与复现需核对什么

结论成立依赖若干前提。情感仅覆盖愤怒、开心、中性、悲伤与惊讶 5 类，文本以英文朗读为主，提示音频来自 RAVDESS，奖励去偏数据仅用 CosyVoice2 合成，未覆盖更多语种、口音与自发情感。人工成功率在奖励评测与合成评测中采用不同松紧标准，前者宽松以保留早期信号，后者严格要求清晰可感，两者不可直接混算。总体一致率受正负样本比影响，1,000 条中正例占 816 条，恒判正即可达 81.6%，需结合灵敏度与特异度理解。

#### 尚未验证的范围与评测边界

未验证的部署条件同样明确。原文未披露采样率、帧率、码率与编码维度，未报告组采样数、前瞻窗口、实时率、延迟与显存，流式分块与长文本稳定性未经检验。自动质量分对未见系统敏感，DNSMOS 与 UTMOSv2 的轻微下滑在附录人工自然度评测中未复现，但该人工评测仅每系统抽 250 条，5 类情感各 50 条，共 1,000 条，情感表达与自然度的交互仍需更大规模听测。

类别不平衡分析进一步限定了总体一致率的解读。留出评测中愤怒、开心、中性、悲伤与惊讶的正负分布并不均衡，中性正例达 198 条而负例仅 2 条，恒判正即可获得 81.6% 的一致率。去偏后的奖励模型将灵敏度提升至 90.8%，平衡准确率达 72.6%，但特异度回落至 54.3%，说明其更善于发现人耳认可的情感表达，对失败样本的识别仍有不足。组内相对比较依赖候选之间的奖励差异，而非全局分类准确率，因此下游策略效果仍需以人耳成功率为准。

跨生成器泛化仅在成功样本上验证，949 条中开心仅 149 条符合标准，失败样本的识别能力与更广泛架构的迁移尚未刻画。在通用能力保持方面，论文在 Seed-TTS-Eval 与 CV3-Eval 英文子集上复测零样本合成、音色转换与跨语种合成，词错误率普遍下降，说话人相似度基本持平，音频质量分变化极小，困难子集上亦多为下降或持平，仅个别跨语种困难集出现轻微回升，说明情感优化未系统性损害语言保真度。

#### 复现与选型的实务含义

复现需区分三件事。代码方面，论文给出的仓库链接当前不可用，无法直接运行。权重与数据方面，去偏所需的 8K 条合成筛选集声称公开，但未确认可直接下载，真实语音来自公开的 TESS 与 CREMA-D，文本来自 LibriTTS 与 SeedTTS 相关子集。训练配置方面，监督微调与组相对策略优化的学习率、批大小、轮数与显卡型号均已披露，可按原文设置比对，但组采样数与随机种子等细节缺失，复现时需自行记录。

训练执行顺序同样影响复现。奖励微调阶段用 20 轮、批大小 4 与 1×10−5 学习率在 4 张 A800 上更新语音编码器与预测头，策略优化阶段用全局批大小 32 与 1×10−6 学习率在 2 张 A800 上训练。组相对策略优化用 15K 条训练文本与 3K 条验证文本，每类情感各 3K 条，提示音频均采自 RAVDESS 并与训练文本配对。由于组采样数与随机种子等细节未披露，复现时需固定采样流程并记录组内时长中位数与组合权重的取值，才能比对情感鲜明度与可懂度的权衡。

工程选型上，若目标是让人耳可感的情感鲜明度，优先采用去偏后的情感奖励并配齐内容与时长约束，三者缺一会导致不可懂或拖长。仅用情感奖励时词错误率升至 78.95%，基本不可懂，加入内容奖励后回落至 3.62%，再加入时长奖励可将严重拖长比例从 7.7% 降至 0.0%。若目标是与 Emotion2vec 分数对齐，则 Emotion2vec 奖励变体分类准确率更高，但人耳成功率反而低约 8.0 至 11.8 个百分点，需明确优化标尺。附录频谱案例显示去偏模型带来基频中值、基频范围与频谱通量的提升，可作为听辨时的声学参照，但试听仍应以盲听随机排序为准，避免受文本情绪暗示。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与特征维度，前瞻延迟、实时率与显存开销亦未报告
- **训练与评测数据**：奖励监督微调混合 8,000 条人工筛选合成语音与 4,000 条真实语音，合成侧基于 LibriTTS 与 SeedTTS 文本并以 RAVDESS 作情感提示，真实侧取自 TESS 与 CREMA-D，5 种情感均衡，组相对策略优化用 LibriTTS 训练集 15,000 条与验证 3,000 条，评测用 200 个文本乘 5 种情感共 1,000 条
- **算力与训练耗时**：监督微调在 4 张 NVIDIA A800 GPU 上以批大小 4 与学习率 1×10-5 训练 20 轮，组相对策略优化在 2 张 NVIDIA A800 GPU 上以全局批大小 32 与学习率 1×10-6 训练，组采样数与训练步数原文未披露
- **核心超参数与配置**：情感奖励成功取 3 失败取负 1 内容严重损坏覆盖为负 2 语音识别权重取 1 时长权重经消融定为 1.0 优化器与截断散度系数原文未披露
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐与显存，跨语言与硬集上词错率多下降，音色相似度与质量分基本持平，情感增强伴随机器预测自然度分轻微回落但人工自然度基本持平
- **开源产物与协议状态**：论文给出的代码仓库链接当前不可用，筛选后合成数据声称公开但未确认可直接下载，真实语音与文本来自公开数据集，权重是否提供下载原文未明确
- **附录与补充材料要点**：附录给出类别不均衡下的一致率与平衡准确率灵敏度特异度，时长消融的平均时长比与超长比例定义，人工情感标注指南与成功率公式，人工自然度评测与开心条件下的梅尔频谱与基频案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01849v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双基座人类ESR从61.5%与56.7%提升至91.1%与91.7%，超越全部外部基线且WER同步降至3.15%与2.79%。

- 核心优势：含三种奖励模型的同基座对照与情绪加内容加时长直接消融，验证去偏奖励的因果贡献与内容约束必要性。

- 核心优势：在Seed-TTS-Eval与CV3-Eval英语及hard子集上验证通用合成能力基本保留，多数设置下WER下降且人评自然度相当。

- 主要短板：去偏奖励特异度仅54.3%且happy以57.7%弱于Emotion2vec，跨生成器仅在949条成功表达子集上验证。

- 主要短板：作者仓库链接返回HTTP 404且未提供检查点与数据集下载，声称开源的8K合成数据无许可与可达产物。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
