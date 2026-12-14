---
title: "VoiceJudge: Human-Aligned Reward Models for Multidimensional Speech Evaluation and Post-Training"
date: 2026-12-14
draft: false
tags: [语音质量评估, 语音合成, 偏好优化, 强化学习, 数据集]
categories: [论文速递]
description: "针对中文合成语音的九维偏好数据与独立打分奖励，跨系统判别可达 76.40%，同系统仅 55.80%，外部 158 对中以 94 对正确领先并保持顺序不变，而在线优化后听众偏好为 59.2%。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18832"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同一句话两种念法，听众为何偏爱其一"
paper_digest_original_title: "VoiceJudge: Human-Aligned Reward Models for Multidimensional Speech Evaluation and Post-Training"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18832v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18832v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18832v1.pdf"
paper_digest_version_manifest_sha256: "7771daa9dc378f8e2a1a89ca2cd7447361e79ee916f9d1f74acb213bebd8bdb4"
paper_digest_primary_task: "语音质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "偏好优化"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对中文合成语音的九维偏好数据与独立打分奖励，跨系统判别可达 76.40%，同系统仅 55.80%，外部 158 对中以 94 对正确领先并保持顺序不变，而在线优化后听众偏好为 59.2%。"
paper_digest_reader_sections: [{"heading":"字准声似仍别扭，多维奖励要回答什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同文同音的数据构造与分维标注","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结编码器加可训练头部的独立打分器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"九维内部评测与外部听感对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"离线优选与在线优化的后训练路径","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"受控探针、顺序稳定性与情感强度的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Jingbin Hu"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Wenkang Hou"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Jianguo Zheng"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Haoyu Zhang"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Qirui Zhan"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Xiaming Ren"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Zihang Yang"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Shengming Ling"},{"affiliations":["Yutu Zhineng"],"name":"Bengu Wu"},{"affiliations":["Yutu Zhineng"],"name":"Guirong Chang"},{"affiliations":["Yutu Zhineng"],"name":"Yingying Sun"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Yunxiang Chen"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Houdun Liu"},{"affiliations":["Shenzhen Pimei Technology Co., Ltd."],"name":"Su Feng"},{"affiliations":["State Key Laboratory of Novel Software Technology, Nanjing University, Nanjing, China","School of Intelligence Science and Technology, Nanjing University, Suzhou, China"],"name":"Liumeng Xue"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: "3fc956ef9e194bc39bcdfe1a54e3ec37721d26c4f8a89de8b5d67b6993a0faa6"
paper_digest_sidecars: {"citation.bib":{"sha256":"873f12e465339770a1581dbaa674cd74a03a4bc776d474e8dc5643cb9b09e0bf","url":"/audio-research-portal/client/papers/2026-12-14/2612-18832/citation.bib"},"citation.json":{"sha256":"ae01d1743238db70db753f5ddbca6fcf56dffeea69673136789d5e0df4309da5","url":"/audio-research-portal/client/papers/2026-12-14/2612-18832/citation.json"},"citation.ris":{"sha256":"f089b6ddb08e5fd8638cd6c0122c13634c48cc91f71ee649310773de47b6a3a0","url":"/audio-research-portal/client/papers/2026-12-14/2612-18832/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"517b04f92c0ac6233bc3dc3ad0268b3f95c4f7687e388562525ec9a0e53fe5eb","url":"/audio-research-portal/client/papers/2026-12-14/2612-18832/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "521107baf419632afb253fcb0fe12042348f6484659469ef3bf7332d3ceb5184"
paper_digest_api_reader_plan_sha256: "b58cbd669c250aae44df6db3b1a1536ad823b6c8d69f57fae50cfe6768679dd1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "369927a175aab691cdc8ee4bffc96bcccc2ce376e535590f40b0845865cd3630"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a35b3abf626578f795eda799d547d430d7a40d75ec42a029dc4d568ec566da53"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4eaec1232e754fbd25e3c600d6ab1345a378bf22f316359e31995c2ddc214d3b"
paper_digest_api_reader_author_count: 16
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7eedd21452d8a5ece6bea7cdd3e9be98fa258694e5433162c3da7d81ad5f4578"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 同一句话两种念法，听众为何偏爱其一

> 英文题目：*[VoiceJudge: Human-Aligned Reward Models for Multidimensional Speech Evaluation and Post-Training](https://arxiv.org/abs/2612.18832v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.3/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Jingbin Hu：Audio, Speech and Language Processing Group
- Wenkang Hou：Audio, Speech and Language Processing Group
- Jianguo Zheng：Audio, Speech and Language Processing Group
- Haoyu Zhang：Audio, Speech and Language Processing Group
- Qirui Zhan：Audio, Speech and Language Processing Group
- Xiaming Ren：Audio, Speech and Language Processing Group
- Zihang Yang：Audio, Speech and Language Processing Group
- Shengming Ling：Audio, Speech and Language Processing Group
- Bengu Wu：Yutu Zhineng
- Guirong Chang：Yutu Zhineng
- Yingying Sun：Yutu Zhineng
- Yunxiang Chen：Shenzhen Pimei Technology Co., Ltd.
- Houdun Liu：Shenzhen Pimei Technology Co., Ltd.
- Su Feng：Shenzhen Pimei Technology Co., Ltd.
- Liumeng Xue：State Key Laboratory of Novel Software Technology, Nanjing University, Nanjing, China；School of Intelligence Science and Technology, Nanjing University, Suzhou, China
- Lei Xie：Audio, Speech and Language Processing Group

## 📌 核心摘要

**问题与瓶颈：** 以中文合成语音为对象，输入为目标文本与参考说话人录音，输出为语音波形。即使字词复现正确且音色接近，短语中断裂停顿、重音错位或语调组织不当仍会改变听感与理解，而字符错误率（CER ↓）与说话人相似度（SIM ↑）难以捕捉这类送气与韵律差异。已有平均意见分预测多给出绝对分而缺少维度区分，困难用例测试与指令遵循评测侧重覆盖而非稳定排序，生成式比较一次读入两个音频易受呈现顺序影响，对同一系统多次生成间的细微差异区分困难。

**核心思路与方法架构：** 与最接近的单一自然度判断相比，增量在于为 9 个感知维度各训练一个仅听音频的标量奖励，保留同一对音频在不同维度下偏好可相反。波形转单声道并重采样至 16 kHz 后经冻结的中文 HuBERT Base 编码器得到帧表示，自然度配置融合第 8 层与第 12 层并经可学习权重加权，再经线性投影至 256 维、层归一化、GELU 与丢弃，通过两层预归一化 Transformer 编码器后对有效帧求均值、最大值与总体标准差并拼接为 768 维表示，最后由无偏置线性层输出一个标量分。训练以 Bradley-Terry 对数几率损失学习分差预测偏好，推理对两个音频各独立确定性打分一次，分差取反即换序结果，因而换序保持所选音频不变。同一奖励还被用于离线筛选最高分与最低分构成偏好对做直接偏好优化或仅用最高分做拒绝采样微调，以及在线作为组相对策略优化的自然度奖励。

**关键实验与核心代价：** 在内部自然度测试集 3,256 对上，总体严格准确率为 67.35%，跨系统为 76.40%，系统内为 55.80%，宏观为 66.10%，跨系统高于系统内。外部 158 对自然度比较含 76 个跨系统对与 82 个系统内对，VoiceJudge 自然度模型正确 94 对对应 59.49%，SpeechJudge-GRM 正确 91 对对应 57.59%，顺序一致性分别为 100.00% 与 45.57%。离线后训练中，Llasa-1B 在合并集上 CER 从 7.54% 变为 1.37%，SIM 从 0.72 变为 0.74。在线组相对策略优化后，150 条提示经 10 位听众成对试听，优化 checkpoint 的平均胜率为 59.2%，总票数为 832 比 574 另有 94 平。代价方面，系统内 55.80% 接近多数方向基线 54.90%，跨系统多数方向基线为 66.92%，专业维度测试仅 126 对至 268 对，训练中码本加权 KL 损失从 0.564 增至 0.801，均值从 1.711 增至 1.851 而组内标准差从 0.382 降至 0.353。

**适用边界与深读导览：** 结论成立依赖中文及中英码转换语音、音频单模输入与成对相对判断，标注者可用文本与韵律标记而奖励推理时无文本，意图重音与歧义切分等需语义信息的任务可能失效。随文演示页可对照试听长语音与困难组句等案例的停顿与韵律现象。值得深读的线索是跨系统与系统内差距为何在 9 个维度一致出现，顺序不变性如何改变外部小样本下的胜负解释，以及同一情感强度变化为何让表现力奖励多选更强版本而自然度奖励多选温和版本。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ASLP-lab/VoiceJudge> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://huggingface.co/collections/ASLP-lab/voicejudge> — 链接可访问（HTTP 200）

- 论文所列链接：<https://aslp-lab.github.io/VoiceJudge-demo-page/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 字准声似仍别扭，多维奖励要回答什么

同一句话可以逐字正确且音色相似，却因停顿位置与重音落点而显得生硬。论文把这种交付差异作为核心问题，提出只看音频的奖励模型族，为中文合成语音的 9 个感知维度各自输出一个标量分数。5 个通用维度覆盖自然度、可懂度、表现力、标点停顿与句中停顿，4 个专用维度覆盖重读、音节脱落、音节弱化与中英混读自然度。每个维度拥有独立打分头，同一对语音可以在自然度上偏好甲而在表现力上偏好乙。

#### 配对来源与文本设计

比较在相同文本与相同参考音条件下进行，跨系统对比较两个生成器，同系统对比较同一生成器的两次演绎。全文共构造 90,667 对不重复音频，其中跨系统 57,982 对，同系统 32,685 对。输入文本沿应用领域与语言亚型两个轴线组织，覆盖标点停顿、无标点停顿、长难句切分、歧义切分、叠词节奏、绕口令、重读、音节脱落弱化与中英混读。参考库保留 360 条录音，覆盖不同性别、年龄、口音与底噪条件。

每条样本同时保存未标注文本与带停顿重音标记文本，合成仅见未标注文本与参考音，标注可对照标记文本判断是否实现预期。文本亚型决定触发哪种韵律现象，评分维度决定标注者评价何种听感，两者分工不同。同一对音频因此可以在多个维度同时产生标签，维度计数不可直接相加为不重复对数。生成阶段对每个输入产生约 10 个候选，再经转写与字符错误率过滤去除错误严重的候选。

六个合成系统在相同输入下并行生成候选，包括 OmniVoice、Qwen3-TTS、VoxCPM2、PilotTTS、dots.tts 与 X-Voice。每个系统通过调整温度、截断阈值或引导强度等解码设置产生约 10 个版本，以保留同一文本与同一音色的多种演绎形态。随后全部候选统一经 Qwen3-ASR 转写，并以字符错误率筛除错读严重的版本，避免把字词错读混入韵律偏好比较。文本由 DeepSeek 接口按 11 类应用领域与韵律亚型批量构造，参考音来自内部录音与 Emilia-Large 扩展集，并经 2 人独立审查保留可用说话人与录音条件。

#### 逐维标注与标签合成

2 位评分者独立听取音频甲与音频乙，各自按 1 分至 5 分对适用维度打分，分数仅在该对内有相对意义，不可跨对直接比较绝对分值。评分要求逐维独立并搁置对音色的个人偏好，同一对音频允许在不同维度给出相反偏好。若 2 人非零分差同向则保留共识偏好，若一人持平另一人有偏好则该偏好仅用于训练。若 2 人方向相反则引入第三人复核，保留 2 人支持的方向，双持平或 3 人仍无多数则该维度不赋标签。

内部开发与测试标签要求至少两次非持平同向判断，训练还可使用单人持平标签。正式标注前先以 50 对含刻意异常的预标注检验一致性，筛除长期漏检异常、分差长期无区分或未完整播放的评分者，最终保留 50 人并分五个批次在一个月左右完成标注。标注者历史偏向以分差中位数校正，剩余分歧幅度仅用于描述一致性，最终偏好仍由原始分差方向按规则合成。

#### 评测口径与已有路线

评测口径需要先讲清公平性。严格准确率把平局或无效回答计为错误，总体准确率按样本合并，即所有对等权平均。宏平均把跨系统准确率与同系统准确率等权平均，自然度满足 \(Acc_{macro}=(Acc_{inter}+Acc_{intra})/2\)。均匀随机选择甲乙的期望为 50.00%，多数方向参照总是选择测试子集中更频繁的参考方向。受控探针则用预设声学偏好作为伪标签，不代表人工验证的质量判断。

跨系统与同系统比较的难度并不相同。前者混合了不同建模路线与音色处理方式，差异相对明显，后者只是同一模型重复采样的细微起伏，区分更为困难。因此论文同时给出按样本合并的总体准确率与按类型等权的宏平均，前者反映全部测试对的综合表现，后者避免数量较多的一类掩盖另一类的真实难度。外部 158 对与受控声学探针分别检验泛化表现与维度分工，伪标签只用于描述是否选中预设版本，不等同于人工质量裁决。

已有路线各管一段而难以替代分维偏好。平均意见分预测估计整体质量，复杂韵律测试与指令遵循测试考察文本难度，生成式评审一次读入两个音频并给出判断。论文的切入点是让同一打分器对每个语音独立计分，再以分差预测偏好，从而把与听众的一致程度和交换输入顺序后是否坚持同一音频区分开来。

### 同文同音的数据构造与分维标注

文本沿应用领域与韵律子类型两个轴生成，左图统计 20,215 个文本的韵律分布，右图统计 33,516 条记录的领域分布。参考录音来自内部数据与 Emilia-Large，经 2 位审查者独立评估说话人性别、大致年龄、口音、背景噪声与失真后保留 360 条，排除人声重叠、目标声不清或严重噪声失真者。六个系统对同一文本与同一参考音各生成约 10 个候选，再用 Qwen3-ASR 转写并按字符错误率过滤严重误读。

| Dimension | Train | Dev | Test |
| --- | --- | --- | --- |
| Naturalness | 62,191 | 3,255 | 3,256 |
| Expressiveness | 58,133 | 2,488 | 2,488 |
| Intelligibility | 58,185 | 1,692 | 1,692 |
| Punctuation pauses | 59,030 | 2,010 | 2,010 |
| Intrasentential pauses | 58,795 | 2,388 | 2,388 |
| Emphasis | 6,786 | 268 | 268 |
| Syllable elision | 4,191 | 126 | 126 |
| Syllable weakening | 4,137 | 138 | 138 |
| Code-switching naturalness | 4,354 | 204 | 204 |

上表列出九个维度在训练、开发与测试中的偏好对数。自然度训练为 62,191 对，测试为 3,256 对，表现力与可懂度等通用维度各有数万训练对，而重读等四个专用维度训练仅 4,137 对至 6,786 对，测试仅 126 对至 268 对。同一音频对可同时贡献多个维度的标签，因此维度计数不可加总为唯一对数。其中自然度训练有 4,724 对继承自人工标注的父比较，未经额外独立判断。划分仅保证对偶不重叠，不保证音频、文本、说话人与生成器隔离。

下图把从人工打分到偏好标签的完整判定浓缩为一张流程图，适合对照 4 条保留规则逐步阅读。图中上方为独立听辨与分维打分，下方左侧为一致性描述量，中间为依据原始差值方向的标签规则，右侧为第三人仲裁分支，底部强调同一对在不同维度保留各自标签。

![原论文 Figure 4：Human annotation and dimension-wise preference label construction.](/audio-research-portal/images/papers/2612.18832/figure-4-84a1bcd5653f5c7f.png)

*论文图 4：从独立听辨到分维度偏好标签的构建过程，含原始差值校正与第三人仲裁分支（原论文 Figure 4）。*

图中示例有助于理解变量类型与结果去向。对音频对 \(p\)、评分者 \(r\) 与维度 \(d\)，原始差为 \(v_{prd}=s_{B}-s_{A}\)，取值为整数差，正值倾向音频乙，负值倾向音频甲，零为平局。历史中位数 \(b_{rd}\) 描述该评分者偏向甲或乙的习惯，校正差为 \(\tilde{v}_{prd}=v_{prd}-b_{rd}\)，分歧量为 \(\delta_{pd}=\tilde{v}_{p1d}-\tilde{v}_{p2d}\)，其绝对值仅描述一致性而不决定标签。标签规则为同向非零保留共识，一平一偏好仅供训练，方向相反交第三人复核并保留两票，双平局不赋标签。第三人仍给平局则该维度空缺，但其余维度共识不受影响。

### 冻结编码器加可训练头部的独立打分器

以 1 秒语音为例端到端追踪张量流。1 秒 16 kHz 单声道对应 16,000 个采样点，完整波形不切块直接送入冻结的中文 HuBERT Base 编码器。该编码器有 12 层，每帧 768 维，自然度配置选取第 8 层与第 12 层，用可学习的对数几率权重经归一化加权融合，初值置零即等权平均。本研究没有检索模块，只有这种加权融合，融合后每帧仍为 768 维。

下图展示共享打分器如何对两个输入分别计分后再作差，适合理解训练时间方向与反向采样的区别。左侧为音频甲与音频乙两个独立调用，中间为共享权重的同一计分器，右侧为 \(\Delta=r_{A}-r_{B}\) 与 \(\Delta>0\) 时判甲更优的规则。下方展开编码器、层混合、投影、两层变换器、掩蔽统计池化与线性头的串联顺序。

![原论文 Figure 5：Architecture of VoiceJudge.](/audio-research-portal/images/papers/2612.18832/figure-5-60770ad7a15e32b6.png)

*论文图 5：同一打分器对两个语音分别输出标量奖励并以差值预测偏好的结构（原论文 Figure 5）。*

按图从左向右计算，融合特征经线性投影由 768 维降至 256 维，再经层归一化、非线性激活与丢弃后进入两层预归一化变换器，每层 8 个注意力头，前馈宽度为 1,024。变换器输出对有效帧计算均值、最大值与总体标准差，方差先以 \(10^{-5}\) 为下限再开方，三个 256 维统计量拼接为 768 维 utterance 表示，最后经无偏置线性层映射为 1 个标量奖励。该配置可训练参数为 1,778,178 个，冻结部分不更新。掩蔽操作排除填充帧，长语音行为原文未单独测量。

训练时把偏好编码为 \(y_{pd}=+1\) 表示偏好甲、\(y_{pd}=-1\) 表示偏好乙，对应二元目标 \((y_{pd}+1)/2\)，最小化 Bradley-Terry 逻辑损失。自然度模型用 AdamW，学习率固定为 \(5 \times 10^{-5}\)，权重衰减为 0.01，取第 7 轮检查点。推理为确定性计分，满足 \(\Delta(x_{B},x_{A})=-\Delta(x_{A},x_{B})\)，若分数不等则交换顺序后选中的音频身份不变。训练标签方向解决学谁更优，反向采样检验是否因位置而变，两者不可混为一谈。

### 九维内部评测与外部听感对照

评测协议先讲清分母与参照。内部测试按维度划分，自然度测试为 3,256 对，其余八个维度测试集跨系统与同系统数量相等，因此总体与宏平均数值相同。自然度测试跨系统为 1,826 对，同系统为 1,430 对。外部测试为 158 对，含 76 个跨系统对与 82 个同系统对，每对的 2 位评分者一致指向更自然者。商业评审温度报告为零，其余开放权重评审采用记录的确定性解码设置，个别采样种子为 20261103，缺失温度原文未披露，不按惯例补充。

| Dimension | Test pairs | Overall | Inter | Intra | Macro |
| --- | --- | --- | --- | --- | --- |
| Naturalness | 3,256 | 67.35 | 76.40 | 55.80 | 66.10 |
| Intelligibility | 1,692 | 63.48 | 73.52 | 53.43 | 63.48 |
| Expressiveness | 2,488 | 63.59 | 71.86 | 55.31 | 63.59 |
| Punctuation pauses | 2,010 | 65.82 | 76.52 | 55.12 | 65.82 |
| Intrasentential pauses | 2,388 | 65.08 | 74.79 | 55.36 | 65.08 |
| Emphasis | 268 | 57.84 | 67.16 | 48.51 | 57.84 |
| Syllable elision | 126 | 53.17 | 63.49 | 42.86 | 53.17 |
| Syllable weakening | 138 | 52.90 | 60.87 | 44.93 | 52.90 |
| Code-switching naturalness | 204 | 70.10 | 76.47 | 63.73 | 70.10 |

按原文带读者算一步可看清两种平均的区别。自然度跨系统正确 1,395 对，同系统正确 798 对，合计 2,193 对，总体为 \(2,193/3,256=67.35\%\)，即按样本合并。宏平均为 \((76.40\%+55.80\%)/2=66.10\%\)，即两类等权。九个维度全部呈现跨系统高于同系统，自然度差距为 20.60 个百分点。展示的 9 行中代码切换自然度总体 70.10% 为该列数值最大，但其测试仅 204 对。反例同样明确，重读同系统为 48.51%，音节脱落同系统为 42.86%，音节弱化同系统为 44.93%，均低于 50.00%，同系统自然度 55.80% 仅略高于该子集多数方向参照 54.90%。

外部对照中自然度模型在 158 对中判对 94 对，准确率为 59.49%，高于 SpeechJudge-GRM 的 91 对与 57.59%，以及 Gemini 3.1 Pro Preview 的 89 对与 56.33%。跨系统与同系统分别为 59.21% 与 59.76%，宏平均为 59.48%，结构更均衡。多个通用音频语言评审返回大量平局，Qwen3-Omni-30B-A3B-Instruct、Qwen3.5-Omni-Flash 与 FireRedAudio 分别有 121 对、114 对与 150 对平局，平局按严格口径计错。外部集仅 158 对且输入与解码存在差异，3 对的领先幅度不宜外推为普遍优势。

### 离线优选与在线优化的后训练路径

离线设置对每个文本与参考音合成多个候选，再用自然度奖励排序。拒绝采样微调取最高分者作为监督目标，直接偏好优化取最高分与最低分构成一对。Qwen3-TTS 每个文本生成 6 个候选并在 16 个码本上计算序列分数，Llasa-1B 每个条件生成 6 个候选并去重后得 4,943 对，VoxCPM2 用 10 步流采样与 2.0 的无分类器引导系数生成候选并以负流匹配损失为序列分数。在线优化从 Qwen3-TTS-12 Hz-1.7B-Base 初始化策略并冻结参考策略，每步为 64 个提示各采 8 个候选，温度为 1.0。

下图 3 条曲线分别对应奖励均值、同提示标准差与加权散度损失，横轴为训练步，每点为 50 步不重叠区间的平均。阅读时先看纵轴方向与虚线位置，再比较第 200 步前后走势是否单调，缺少对应像素时不得猜测具体数值。

![原论文 Figure 6：Training dynamics of VoiceJudge-guided GRPO on Qwen3-TTS.](/audio-research-portal/images/papers/2612.18832/figure-6-52d2ef6caf872e3b.png)

*论文图 6：自然度奖励引导在线优化的训练动态与第 200 步听测检查点（原论文 Figure 6）。*

子图甲平均自然度奖励从首区间 1.711 升至末区间 1.851，子图乙同提示标准差从 0.382 降至 0.353，子图丙码本加权散度损失从 0.564 升至 0.801。曲线在训练中均有波动，子图甲在约 300 步附近回落而后回升，子图乙在约 375 步附近上冲。虚线标出第 200 步检查点，该点用于后文听测。组内奖励差绝对值不超过 0.1 计为平局，超过后投票幅度随差值线性增至 0.8 处满票，再在组内标准化为优势。

| Test set | Prompts | GRPO wins | Base wins | Ties | Mean GRPO win rate |
| --- | --- | --- | --- | --- | --- |
| Seed hard | 50 | 274 | 167 | 59 | 62.1% |
| prosody | 50 | 275 | 203 | 22 | 57.5% |
| expressive | 50 | 283 | 204 | 13 | 58.1% |
| Overall | 150 | 832 | 574 | 94 | 59.2% |

上表为第 200 步检查点与基线在 150 个提示上的配对听测，10 位听众共投出 832 票给优化后模型，574 票给基线，94 票为平局。按每位听众非平局胜率等权平均，总体为 59.2%，其中 Seed hard 为 62.1%，韵律为 57.5%，表现力为 58.1%。探索性细分显示长篇与叙事对话在 6 个提示的 44 张非平局票中占 70.5%，难句式在 22 个提示的 215 票中占 62.8%，而标点引导停顿为 51.6%，情感表达为 50.3%。离线指标上 Llasa-1B 合并集字符错误率从 7.54% 降至 1.37%，说话人相似度从 0.72 升至 0.74，而 Qwen3-TTS 与 VoxCPM2 基线已低于 1.00% 且相似度出现小幅下降，说明常规指标未能反映听感变化。

### 受控探针、顺序稳定性与情感强度的诊断

受控探针用 300 对为一组的合成变化检验维度指向。每组用 300 个未见文本、20 个未见参考说话人与 10 个已见说话人，情感样本用 IndexTTS2 生成，其余用 VoxCPM2 生成。语速用 FFmpeg 的变速滤波整体或局部改变，局部噪声为首中尾 250 ms 或 500 ms 加 24 dB 信噪比嘶声，削波作用于中部 600 ms 有效段且比例为 20% 或 35%，停顿缩短至约 50 ms，另有 6 个样本约 20 ms。自然度伪标签偏好未改动版，强度 1.0 的情感版伪标签偏好更强版。

自然度模型在语速变化、局部噪声、削波与停顿缩短上分别为 97.00 分、80.00 分、99.33 分与 83.67 分，均高于生成式评审的 73.33 分、49.33 分、48.00 分与 69.00 分。表现力模型在强烈情感上为 98.00 分，与对方 97.33 分接近。对方顺序一致性在局部噪声仅 15.1%，削波仅 14.5%，语速变化为 45.5%，停顿缩短为 29.7%，强烈情感达 94.0%。伪标签只反映预设偏好，不代表人工验证的质量高低。

| Model | AB accuracy | BA accuracy | Same audio pairs | Consistency |
| --- | --- | --- | --- | --- |
| VoiceJudge | 59.49 | 59.49 | 158/158 | 100.00 |
| SpeechJudge-GRM | 57.59 | 55.06 | 72/158 | 45.57 |

上表把顺序交换后的音频身份一致性单独列出。自然度模型在正序与逆序下准确率均为 59.49%，158 对全部选中同一音频，一致性为 100.00%。生成式评审正序为 57.59%，逆序为 55.06%，仅 72 对选中同一音频，一致性为 45.57%，其中跨系统为 53.95%，同系统为 37.80%。86 对选择发生变化，45 对由对变错，41 对由错变对，总体准确率相近掩盖了成对不稳定。其在两侧顺序共 316 次判断中 228 次选第二位置，占比 72.15%，移除目标文本后选第二位置升至 91.14%，准确率降 4.43 个百分点。

情感强度进一步区分两个奖励的偏好。1,000 对愉悦强度比较中表现力模型与更强版一致率为 97.90%，自然度模型仅 14.80%。普通话与强度 0.4、0.6、0.8、1.0 比较时，自然度偏好强版从 35.00% 降至 6.00%，表现力则从 90.00% 升至 100.00%。三类强烈情感共 300 对中表现力选中强版 294 对，自然度总体仅 2.00%，愉悦为 6.00%，愤怒与悲伤均为 0.00%。同一声学增强在不同优化目标下排名相反，听众是否认为恰当仍需独立验证。

### 适用边界、未验证条件与复现前提

信息不对等是首要边界。标注者可见未标注文本与带停顿重音标记的文本，模型推理仅用音频。重读落点与歧义切分等任务可能需要文本信息，当前纯音频打分在这些维度上先天缺少依据。四个专用维度内部测试各仅 126 对至 268 对，同系统准确率三项低于 50.00%，代码切换自然度虽达 70.10% 但仅 204 对，更多细微同系统差异与更广音素覆盖仍待补充。

#### 信息可见性与专用维度样本量

标注可见文本标记而推理仅用声学，这是理解专用维度结果的前提。预期重读位置、句法切分与语码转换过渡是否自然，往往需要对照目标文本才能判定，纯音频模型缺少该依据。后续自然的走向是区分声学差异与语义恰当性，引入按语境条件化的打分，并为声学探针与语义探针设计分离的评估，避免把文本缺失造成的误判记为听感建模失败。

专用维度样本量决定了结论分量。重读、音节脱落与音节弱化测试对均不足 300 对，同系统准确率低于 50.00% 提示对同一生成器细微差异的分辨仍弱。中英混读自然度宏平均虽达 70.10%，但 204 对的规模使波动较大，不宜外推为已解决。更可信的补充是增加同系统细微对、扩大音素与语速覆盖，并引入更多独立判断以稳定标签。

#### 语言覆盖与划分含义

语言与场景覆盖同样受限。训练与评测均为中文含中英混读，跨语言与跨口音泛化尚未验证。英文评估需要针对发音与韵律另立语言专用指引，不能直接搬运中文标注标准。在线优化所用 99,979 条中文提示由 Emilia 构造，每条以参考语音及其转写搭配另一条的目标文本，提示来源与测试分布的差异本身也会影响可迁移性。

划分仅保证对偶不重叠，未确立按音频、文本、说话人与生成器的隔离，因此系统级排名与 utterance 级一致性都需对独立听众重新评估。对偶不重叠不等于说话人与文本不重叠，同一说话人或同一文本的声学痕迹仍可能跨划分出现。系统级排序还需在独立录音与独立听众下复核，不能仅由对偶内胜负直接推断部署后的相对位置。

#### 离线增益分化与在线训练动态

工程选型上离线指标与听感存在背离。Llasa-1B 基线字符错误率高，联合改进空间大，合并集字符错误率由 7.54% 降至 1.37%，说话人相似度由 0.72 升至 0.74。而 Qwen3-TTS 与 VoxCPM2 基线字符错误率已低于 1.00%，自然度奖励带来的字符错误率下降伴随说话人相似度小幅下降。听感上自然度仍有改善，说明字符错误率与说话人相似度不足以刻画停顿与韵律组织的进步。

在线优化散度损失持续上升提示偏离冻结参考策略。从首个区间到 500 步末尾，自然度均值由 1.711 升至 1.851，组内标准差由 0.382 降至 0.353，加权散度损失由 0.564 升至 0.801。听测选用 200 步检查点，在 150 个提示上比较，每组种子难例、韵律与表现力各 50 个。10 位听众每人胜率等权平均，细分到 6 个提示的长篇对话时样本很少，95% 区间仅为描述性参考。情感表达接近持平符合优化目标未包含表现力的设定。

#### 可复现性与引用口径

复现前提需要区分三件事。作者代码仓库当前可用并附安装与推理及微调说明，可直接运行的程度以仓库文档为准。Hugging Face 合集与演示页面为第三方托管链接，仅证明原文提及该地址，不等同于作者已公开权重与可复现评分流程。训练硬件、步数耗时与部分解码温度原文未披露，引用多数方向参照与伪标签时应注明分母与相等时计错或计平局的动作，避免把代理分数当作人工听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：波形转单声道并按特征提取器重采样至 16 kHz 后整体送入编码器，报告的自然度配置融合第 8 层与第 12 层 768 维特征并投影至 256 维，统计池化拼接为 768 维后映射为 1 个标量，原文未披露帧率与前瞻延迟
- **训练与评测数据**：90,667 个唯一音频对含 57,982 个跨系统对与 32,685 个同系统对，参考库含 360 条录音，自然度训练 62,191 对，开发与测试各约 3,255 对与 3,256 对，外部评测用 158 对，听测用 150 个中文提示
- **算力与训练耗时**：原文未披露训练所用硬件型号数量与整批耗时，仅说明正式标注由 50 位评分者分 5 批在约 1 个月内完成
- **核心超参数与配置**：自然度模型用 AdamW，学习率为 5 × 10-5，权重衰减为 0.01，取第 7 轮检查点，投影与池化丢弃率为 0.5，变换器丢弃率为 0.1，直接偏好优化学习率为 10-6，在线优化学习率为 10-6 并设散度系数为 0.01
- **推理速度与部署开销**：原文未披露延迟与显存，确定性计分满足反向输入时分数差变号而音频身份不变，在线优化每步为 64 个提示各采 8 个候选并保留 512 帧内结束的组
- **开源产物与协议状态**：作者代码仓库当前可用并附安装与推理及微调说明，Hugging Face 合集与演示页面为第三方托管链接仅证明原文提及该地址，权重是否可直接下载以仓库实际文件为准
- **附录与补充材料要点**：所给材料未见附录，版本信息与长语音行为及延迟内存测量均列为未来工作

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18832v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：内部自然度跨系统 76.40% 明显高于多数方向基线 66.92%，受控噪声 80.00% 与削波 99.33% 大幅领先 SpeechJudge-GRM 的 49.33% 与 48.00%，但系统内 55.80% 仅略高于基线 54.90% 且外部跨系统 59.21% 落后于 60.53%。

- 核心优势：单音频独立确定性打分满足换序分差取反，外部 158 对顺序一致性 100.00% 对 45.57% 且总体 59.49% 对 57.59% 领先 3 对，但跨系统存在三方并列且 158 对小样本限制解释广度。

- 核心优势：同一自然度奖励驱动 Llasa-1B 合并集 CER 从 7.54% 降至 1.37% 且 SIM 从 0.72 升至 0.74，GRPO 后 150 提示 10 听众平均胜率 59.2% 总票 832 比 574 另 94 平，但 Qwen3-TTS 与 VoxCPM2 离线收益微小并伴随相似度权衡。

- 主要短板：自然度系统内 55.80% 接近多数方向基线 54.90%，重音 48.51% 音节脱落 42.86% 音节弱化 44.93% 系统内低于 50% 且专业维度测试仅 126 对至 268 对。

- 主要短板：外部 158 对总体仅领先 3 对且跨系统子组反向落后，输入解码设置不同且通用判断器高平局压低严格准确率，差异均为描述性而无显著性检验。

- 主要短板：自然度外其他维度层选择与参数量未说明，候选系统清单采样规模过滤阈值缺失，划分仅保证对不相交而不保证音频文本说话人生成器分离。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
