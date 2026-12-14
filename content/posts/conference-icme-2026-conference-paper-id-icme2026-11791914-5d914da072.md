---
title: "MixFake: Benchmarking and Enhancing Audio Deepfake Detection in Diverse Real-world Mixed Audio"
date: 2026-12-14
draft: false
description: "针对干净语音假设下语义偏置导致背景伪造漏检的问题，构建 252,500 个样本的混合基准并以三流信号先验提示注入改进检测，在前景取得 0.95% 等错误率而背景仍保留高误差代价。"
tags: ["基准测试", "数据集", "提示学习", "音频深度伪造检测"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合音频伪造检测：基准构建与多流提示调优"
paper_digest_original_title: "MixFake: Benchmarking and Enhancing Audio Deepfake Detection in Diverse Real-world Mixed Audio"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791914"
paper_digest_workbench_source_sha256: "38f54b577a3aa3075394104c126104e42de7f2c087cea3a791d6fa27c52fb87e"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791914"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2605.23201v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对干净语音假设下语义偏置导致背景伪造漏检的问题，构建 252,500 个样本的混合基准并以三流信号先验提示注入改进检测，在前景取得 0.95% 等错误率而背景仍保留高误差代价。"
paper_digest_reader_sections: [{"heading":"干净语音假设与混合伪造的语义偏置矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦混合构建与三流深层提示注入全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"瞬时频率多尺度分解与非线性能量门控","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"参数冻结边界与优化推理执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"前景背景双任务与跨域泛化的定量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"提示组合消融与信噪比鲁棒性曲线","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、工程代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China","The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China"],"name":"Qingcao Li"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China"],"name":"Yipeng Lin"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China"],"name":"Weichen Lian"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China","Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security, Hangzhou, China"],"name":"Zhongjie Ba"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China","Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security, Hangzhou, China"],"name":"Peng Cheng"},{"affiliations":["School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China"],"name":"Zhichao Lian"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"0f54fa249e3d43065d137c2e5c886bdd719f9c77200e9f288627071bdeee17a3","url":"/audio-research-portal/client/papers/2026-12-14/conference-5d914da07217462435c58d8f/citation.bib"},"citation.json":{"sha256":"3fb647c39fc39a055a4a7a0526663cf5776f41a13e1f92475eb4993686235b5f","url":"/audio-research-portal/client/papers/2026-12-14/conference-5d914da07217462435c58d8f/citation.json"},"citation.ris":{"sha256":"086bed2802e4909edfdd218e6663b3cfe6f5423192c168d216ef949ca7bc7d40","url":"/audio-research-portal/client/papers/2026-12-14/conference-5d914da07217462435c58d8f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ecf005afc859f0a9f07fe172275ed241184a202a5aa3969102752022391d15d7","url":"/audio-research-portal/client/papers/2026-12-14/conference-5d914da07217462435c58d8f/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791914"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791914"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791914"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791914"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2605.23201v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7e4e97d80ba9bf1ab4d7c00ffbdd7d5b200bf3797b2392f250fc26ab770c5774"
paper_digest_api_reader_plan_sha256: "51980a02f2a3246a50486af949630440f64ac61b817ca0d9610ee0b3e5dc6aff"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "35f8889239fdc20560c05553449aa9333d51897cca4cf1a489cad47d0e0922ac"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3f3239891be4f6abd465dd07e3df73bbe0ff2e488dc518d5bfb0d0334f90ff93"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "99bc2e525a9b3c195db5510e592821e1fe102d1862f6f908a19eb98e3a0926d8"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7cd88b0c8c1f07291f9e6aa7671edf6a4eb6a715c4cf568b8ba6813224ecd809"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.prompt-learning","label":"提示学习"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "提示学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 混合音频伪造检测：基准构建与多流提示调优

> 英文题目：*MixFake: Benchmarking and Enhancing Audio Deepfake Detection in Diverse Real-world Mixed Audio*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791914`
> DOI：`10.1109/icme66108.2026.11791914`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791914) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.23201v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

固定评分档：7.5–8.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Qingcao Li：School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China；The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Yipeng Lin：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Weichen Lian：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Zhongjie Ba：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China；Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security, Hangzhou, China
- Peng Cheng：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China；Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security, Hangzhou, China
- Zhichao Lian：School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China

## 📌 核心摘要

**问题与瓶颈：** 本文处理混合音频中的音频深度伪造检测，输入为前景语音叠加背景音乐或环境声的单通道波形，输出为前景与背景各自真伪的二分类判定。现有主流路线是在自监督学习（Self-Supervised Learning, SSL，指利用输入自身构造监督信号学习表示，此处指 XLS-R 这类语音预训练编码器）骨干上微调，利用其语义先验提升跨域泛化。这一路线在干净语音上有效，但在混合场景下失效，因其预训练偏向语言语义信息，缺乏对无语言内容的音乐与环境声伪造痕迹的建模能力。攻击者可将合成内容藏入背景或篡改环境声以逃避只验前景的检测器，而标准基准多为干净语音，无法暴露该盲区。

**核心思路与方法架构：** 与直接微调 XLSR-AASIST 基线（结合 XLS-R 编码器与图注意力后端分类器的基线，保留其结构）相比，本文增量是冻结编码器并在每层注入三路可学习提示，其中频率流与纹理流分别携带瞬时频率与非线性能量先验。波形经特征编码器得到帧级特征序列后，与三路提示拼接后送入各 Transformer 层，层间重复注入以协同利用预训练表示与信号级伪造痕迹。基流为直接拼接的可学习向量，提供基础可调容量；频率流利用模拟多尺度 Hilbert-Huang 变换（Hilbert-Huang Transform, HHT，指为非平稳非线性信号提供瞬时频率信息的分析方法）求瞬时相位差得到瞬时频率（Instantaneous Frequency, IF），纹理流利用 Teager-Kaiser 能量算子（Teager-Kaiser Energy Operator, TKEO，指以高时间分辨率跟踪非线性能量起伏的算子）求能量与特征通量并经门控融合调制提示。训练时冻结 SSL 编码器全部原始参数，仅更新三路提示向量、信号分析模块与后端分类网络，论文未说明流式或因果约束与提示维度、层数等规模细节。

**关键实验与核心代价：** 在 MixFake 前景语音检测子任务（等错误率（Equal Error Rate, EER，指错误接受率与错误拒绝率相等处的错误率，越低越好 ↓）为指标）上，本文方法 EER 为 0.95%，低于 XLSR-AASIST 的 2.84%（原文表 II 标注差距 +1.89），也低于 XLSR-Mamba 的 1.37%（标注差距 +0.42）和 WPT-XLSR-AASIST 的 2.85%（标注差距 +1.90）。在更难的 MixFake 背景音频检测子任务（EER ↓）上，本文方法 EER 为 12.40%，低于 XLSR-AASIST 的 20.12%（标注差距 +7.72），也低于 XLSR-Mamba 的 17.86%（标注差距 +5.46）和 WPT-XLSR-AASIST 的 15.81%（标注差距 +3.41），作者报告相对前者的绝对改进为 7.72%。跨数据集泛化上，以 ASVspoof 2019 LA 训练集训练、在 In-the-wild 评测（EER ↓），本文方法为 6.24%，低于 XLSR-AASIST 的 9.60%（标注差距 +3.36）、XLSR-Mamba 的 6.71%（标注差距 +0.47）和 WPT-XLSR-AASIST 的 7.35%（标注差距 +1.11）。主导消融显示三流全量前景 0.95%、背景 12.40%，均优于仅基流的前景 3.05%、背景 14.31%，但背景单纹理流 14.89% 反而劣于单基流，说明能量先验单独使用并无稳定收益。最显著代价是背景检测残余误差仍高达 12.40%，在 20 dB 强前景遮蔽下升至 16.70%，且论文未披露参数量、可训练量、显存占用与推理时延或实时因子，无法评估部署成本。

**适用边界与深读导览：** 结论成立前提是前景为 ASVspoof 2019 LA 分布语音、背景为所用音乐与环境声池、信噪比（Signal-to-Noise Ratio, SNR，指前景与背景能量比）在 -5 dB 至 20 dB 范围内的合成混合，未覆盖真实同期录音混响、未知合成器与强压缩传输等失效场景。背景判定在前景主导时 EER 升至 16.70%，跨语言与跨音乐风格泛化未经验证，部署所需的延迟与鲁棒性阈值亦未给出。值得深读的线索是模拟瞬时频率与门控能量提示究竟在无语义背景中捕捉到何种可复现的相位与能量异常，以及三流融合在低信噪比与高信噪比下为何呈现相反的优劣趋势。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/saltfish233/MixFake> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/saltfish233/MixFake> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 干净语音假设与混合伪造的语义偏置矛盾

语音伪造检测在干净环境已取得显著进展，常用基准如 ASVspoof 与 ADD 系列多以单人干净朗读为主，评估时训练与测试分布偏移但仍限于语音本身。真实场景则不同，前景多为目标说话人的语音，背景同时存在音乐或机场与街道等环境声，攻击者可将合成内容藏于背景或篡改环境声以规避检测，实验室条件与实际部署之间存在明显缺口。

现有主流路线是在自监督学习基础模型上微调，利用海量语音预训练知识提升泛化，持续改进特征提取与分类器。这类模型多为语音生成或翻译任务预训练，天然偏向语言语义信息，对无语言内容的音乐与环境声缺乏显式建模。当伪造痕迹位于非语音背景分量时，语义中心模型难以捕捉相位不连续与局部频率异常，复杂样本上性能下降成为必然的物理与统计瓶颈。

下表汇总了 MixFake 基准的训练集、开发集与评测集样本规模与总时长分布，便于对照单源语音与混合音频的构成差异。训练集与评测集各为 116,000 个样本，开发集为 20,500 个样本，总量达 252,500 个样本约 673.69 小时，其中混合部分覆盖前景与背景各取真实或伪造的 4 种组合，后文再结合混合矩阵理解标签口径，以明确不同划分的评估分工。

| 划分 | 前景真实 | 前景伪造 | 背景真实 | 背景伪造 | 总样本数 | 总时长 (hrs) |
| --- | --- | --- | --- | --- | --- | --- |
| Train | 2,000 | 10,000 | 4,000 | 20,000 | 116,000 | 371.02 |
| Dev | 500 | 1,000 | 1,000 | 2,000 | 20,500 | 43.67 |
| Eval | 2,000 | 10,000 | 4,000 | 20,000 | 116,000 | 258.99 |
| Total | 4,500 | 21,000 | 9,000 | 42,000 | 252,500 | 673.69 |

该矩阵共计 252,500 个样本约 673.69 小时，其中单源约 510.59 小时、混合源约 163.10 小时。训练集为 116,000 个样本约 371.02 小时，开发集为 20,500 个样本约 43.67 小时，评测集为 116,000 个样本约 258.99 小时。混合 4 种组合在训练集与评测集每种各为 20,000 个样本，开发集每种各为 4,000 个样本，总计每种各为 44,000 个样本。混合样本在 -5 dB 至 20 dB 六档信噪比上均匀分布，每条前景匹配四个不同背景，并提供前景与背景各自真伪及信噪比的细粒度标签。

评测分为两个子任务以明确标签对象，前景语音检测仅以语音真伪为真值、背景视为干扰，背景音频检测仅以背景真伪为真值、前景语音视为干扰。这里的前景指特定时间主导的人声说话内容，背景指同时存在的音乐或环境声，并非说话人分离标注中的轮流发言记录。等错误率越低越好，阈值取误接受率等于误拒绝率之处。

### 解耦混合构建与三流深层提示注入全景

骨干网络采用 XLSR-AASIST 组合，核心为自监督预训练编码器 XLS-R 叠加堆叠变换器层，对音频序列的时域与频域相关逐层建模，后端接图注意力分类网络 AASIST 输出真伪判决。训练时冻结编码器全部原始参数，可训练部分仅为每层三组多流提示向量、信号分析模块与后端分类网络，从而在保留基础模型泛化能力的同时引入声学先验。

下图左侧展示前景源池与背景源池经混合矩阵与动态信噪比混合形成数据集的过程，右侧展示编码器、24 层变换器与 3 路提示注入及冻结与更新标识，阅读时可对照左右箭头与每层底部色块。

[![原论文 Figure 1：The overall framework of our proposed method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/75a97228f0e8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/75a97228f0e8/figure-1.png)

*论文图 1：左侧解耦混合数据构建流程与右侧多流提示深层注入结构示意（原论文 Figure 1）。*

该图左侧将真实与伪造语音作为前景源池，将真实音乐环境声与合成音乐环境声作为背景源池，经真实与伪造交叉配对形成 4 种组合，再经动态信噪比增益调整与时长对齐得到前景源、混合与背景源。右侧每层将基础提示、频率提示与纹理提示同层音频特征拼接后送入变换器，底部希尔伯特黄变换模块与能量算子模块分别生成两类信号提示，火焰图标表示更新、雪花图标表示冻结。

以 1 秒 16 kHz 输入为例，1 秒对应 16,000 个采样点，原文统一填充或裁剪至 4 秒即 64,000 个采样点，送入自监督特征编码器得到原始特征序列 \(h_{raw}\)。在第 \(i\) 层，3 路提示 \(P_{base}^{(i)}\)、\(\tilde{P}_{fre}^{(i)}\) 与 \(\tilde{P}_{tex}^{(i)}\) 同层音频特征 \(H^{(i)}\) 拼接形成层输入 \(X^{(i)}\)，经由第 1 层至第 24 层变换器后送入 AASIST。原文图标注提示维度为 \([l,h,d]\) 但未披露具体数值与帧率变化，各分支张量形状与码本细节属于未披露维度。

### 瞬时频率多尺度分解与非线性能量门控

#### 基础流与频率流的分工

基础流为每层可学习提示提供基准参照，直接与该层输入特征拼接，不附加信号变换。该流保留提示调优本身的学习容量，使自监督编码器的语义表征得以延续。骨干采用 XLSR-AASIST 结构，核心为 XLS-R 编码器加后端分类网络，堆叠变换层逐层建模音频序列的时间与频率关联。该后端对应图注意力网络分类器，负责汇聚编码器输出并给出真伪判定。频率流与纹理流分别引入声学先验，三者在同一层并存，避免单一语义路径掩盖背景伪造痕迹。

频率流对每层频率提示向量做模拟多尺度分解，高频分量 \(x_{high}^{(i)}\) 经时间差分提取以捕捉高频合成伪影与相位跳变，全频分量 \(x_{all}^{(i)}\) 即提示向量本身作为全局参考，低频分量 \(x_{low}^{(i)}\) 经平均池化提取以捕捉平滑趋势。3 路分量含义不同，高频敏感于瞬变，全频保留可学习基准，低频反映包络走向，共同构成覆盖瞬变与趋势的观察基础。选择希尔伯特黄变换的原因在于其面向非平稳非线性信号，可提供瞬时频率信息，有助于发现相位不连续与局部频率异常。

每路分量经希尔伯特变换构造解析信号，求取瞬时相位后再取相邻时刻相位差绝对值，得到瞬态、全程与趋势三类瞬时频率。该一步运算把相位不连续转化为频率幅值突起，便于发现被音乐或环境声掩盖的局部异常。3 路瞬时频率沿特征维拼接后经线性投影映射回提示嵌入空间，形成最终频率提示，使语义内容缺失时仍有可判别的声学依据。该分支不依赖语言语义，因而在背景音乐与环境声缺乏显式语义时仍能提供伪造线索。

#### 纹理流与层间融合的执行

纹理流以特征编码器输出的原始序列为声学依据，计算能量算子绝对值以跟踪非线性能量起伏，并计算相邻向量差绝对值的标准差作为特征通量。前者刻画高时间分辨率下的能量纹理，后者刻画相邻时刻的整体变化强度。两者拼接后经多层感知机与 Sigmoid 激活得到门控权重 \(g\)，取值在 0 至 1 之间。当 \(g\) 接近 1 时偏向保留可学习嵌入，接近 0 时偏向引入声学能量线索。门控依据序列平均能量与通量自适应调节，因而能适应不同样本的混合复杂度与信噪比变化。

加权融合可学习纹理提示 \(P_{tex}^{(i)}\) 与平均能量线索后，再经层归一化得到最终纹理提示。该设计使单源与混合源的能量分布差异能够调节注入强度，从而适应不同信噪比下的混合复杂度。3 流处理后的提示在每层与该层音频特征 \(H^{(i)}\) 拼接，形成该层变换器的实际输入 \(X^{(i)}\)，实现信号先验与预训练语义表征的协同。

希尔伯特黄变换与能量算子搭配的原因在于分别覆盖频率瞬变与能量纹理两个维度，前者擅长非平稳非线性信号的瞬时频率异常，后者擅长高时间分辨率的能量起伏。两者与基础流组合后，新增作用是使模型在缺乏语言语义的音乐与环境声中仍能捕捉合成痕迹，并在前景语音被强背景干扰时保持稳定。该结构属于特征融合而非检索库检索，不依赖外部库召回，等错误率按全部试次分数统一求阈值。

### 参数冻结边界与优化推理执行路径

#### 参数冻结与可训练边界

为保留预训练模型的鲁棒泛化能力，冻结自监督编码器全部原始参数，可训练参数限定为三组注入各层的多流提示向量、希尔伯特黄变换与能量算子分析模块、后端分类网络。梯度仅流经提示、信号模块与分类器，不更新骨干编码器，这种边界使混合检测适配的参数开销保持最小，也避免破坏已习得的语音知识。训练目标为判别真伪的分类学习，推理方向为整句前向打分，两者分工不同。

3 流分工上，基础流直接拼接可学习向量以维持可学习容量，频率流以多尺度希尔伯特黄变换注入瞬时频率异常，纹理流以能量算子与特征通量调制提示以适应不同信噪比。搭配原因在于自监督骨干偏向语义而缺少信号级伪造痕迹，3 流在每一层与输入特征拼接形成变换器输入，使基础知识与声学先验协同。新增作用是前景与背景真伪组合多样时仍能捕捉相位跳变与非线性能量起伏。

实现细节为音频重采样至 16 kHz，并经填充或随机裁剪统一至 4 秒。优化器为 AdamW，学习率为 \(5 \times 10^{-3}\)，权重衰减为 \(5 \times 10^{-4}\)，批量为 32 个样本，在 NVIDIA H800 GPU 上训练 30 个周期。该配置对应整句输入的判别训练，不涉及自回归生成的温度与采样策略，缺值不按惯例补充。

前景来源池仅取自 ASVspoof 2019 LA 的真实与合成语音，语音成分整合 19 种算法。背景真实池汇聚 FMA-Medium 音乐与 EnvSDD 环境声，背景合成池汇聚 Sonics 与 FakeMusicCaps 生成式音乐及 EnvSDD 环境声数据，其中音乐成分含 10 种非重叠算法，环境声含 3 种代表性算法。单源音频直接取自来源池而不混合，用于学习孤立条件下的真实与合成基线，再面对混合复杂度。单源采用统一标签，混合提供前景与背景真伪及信噪比的独立细粒度标签，并划分为训练集、开发集与评测集。

混合按三步执行，前景与背景按真实与合成交叉配对，涵盖 4 种组合，每条前景匹配 4 条不同背景。背景增益按均方根能量调整至 −5、0、5、10、15、20 dB 六档目标之一，背景经循环或截断对齐至前景时长，使检测聚焦于主要信号。原文披露的三步未包含混响与重叠说话处理，环境无关学习的结论限于给定配对方式。信噪比集合固定且均匀分布，避免模型过拟合于特定能量比例，混合矩阵与标签口径需严格复现。

一步运算上，频率分支先经时域差分与平均池化得到高频与低频分量并保留原向量为全频参考，再经希尔伯特变换构造解析信号并由相邻相位差取绝对值得到瞬时频率，三组序列拼接后经线性映射回提示空间。纹理分支先对编码器特征序列取能量算子绝对值并计算相邻差绝对值的标准差为通量，再以多层感知机与逻辑函数求门控权重 \(g\) 并加权融合可学习嵌入与平均能量经归一化输出。

#### 推理方向与评测口径

推理为整句判别式执行路径，输入混合音频直接输出前景或背景真伪分数，无自回归分块流式与生成温度等超参，缺值不按惯例补充。原文未披露延迟、实时率与显存占用，也未说明分块缓存策略，因此无法评估流式部署代价。冻结编码器节省训练开销，但推理仍需经过多层变换器，前向计算量并未消除，选型时需区分训练效率与推理代价。该路径属于特征融合，不经过外部检索库召回。

公平性前提上，混合训练与评测采用统一标签口径，前景任务仅以语音真伪为真值，背景任务仅以背景真伪为真值。跨数据集时统一在 ASVspoof 2019 LA 训练集训练、在 In-the-wild 评测，避免训练来源不一致带来的偏移。指标方向为等错误率越低越好，阈值取误接受率等于误拒绝率之处，相等时按该阈值判定，不跨量纲相减或自算未报告差值。所给材料未见附录，附录相关细节无法核对。

### 前景背景双任务与跨域泛化的定量对比

评测协议上，MixFake 双子任务共享同一批混合音频但标签对象不同，前景任务以语音真伪为准，背景任务以背景真伪为准，从而分离主信号与干扰。跨域泛化统一在 ASVspoof 2019 LA 训练集训练、在 In-the-wild 评测，检验分布外稳定性。基线保留 XLSR-AASIST、XLSR-Mamba 与 WPT-XLSR-AASIST，指标为等错误率，方向为越低越好。

#### 前景与背景主结果

下表对比 4 种模型在前景语音与背景音频检测上的等错误率，括号内为相对本方法的升高值，单位均为 %。

| Models | Foreground | Background |
| --- | --- | --- |
| XLSR-AASIST | 2.84% (+1.89) | 20.12% (+7.72) |
| XLSR-Mamba | 1.37% (+0.42) | 17.86% (+5.46) |
| WPT-XLSR-AASIST | 2.85% (+1.90) | 15.81% (+3.41) |
| OURS | 0.95% | 12.40% |

该表显示本方法前景为 0.95%，背景为 12.40%，同组同列逐格核对后均为最低。前景次优为 XLSR-Mamba 的 1.37%（+0.42），XLSR-AASIST 为 2.84%（+1.89），WPT-XLSR-AASIST 为 2.85%（+1.90）。背景任务全部恶化，XLSR-AASIST 升至 20.12%（+7.72），XLSR-Mamba 为 17.86%（+5.46），WPT-XLSR-AASIST 为 15.81%（+3.41），说明非语音成分缺乏语言语义时语义中心骨干的局限集中暴露。

#### 跨域泛化

下表展示在 In-the-wild 上的跨域等错误率，训练源固定为 ASVspoof 2019 LA，检验分布外泛化能力。

| Models | In-the-wild |
| --- | --- |
| XLSR-AASIST | 9.60% (+3.36) |
| XLSR-Mamba | 6.71% (+0.47) |
| WPT-XLSR-AASIST | 7.35% (+1.11) |
| OURS | 6.24% |

该表显示本方法为 6.24%，仍为最低。XLSR-Mamba 为 6.71%（+0.47），WPT-XLSR-AASIST 为 7.35%（+1.11），XLSR-AASIST 为 9.60%（+3.36）。多维先验在分布外保持优势，但原文未报告方差、置信区间与听测规模，也未提供人工听测与神经代理的对照，因此仅能确认单点等错误率排序，无法判断差值区间是否跨零。

### 提示组合消融与信噪比鲁棒性曲线

#### 单流与组合消融

下表比较仅基础提示、仅频率提示、仅纹理提示及两两组合与 3 流全量的前景与背景等错误率，括号内为相对全量的升高值。

| Prompt Variants | Foreground | Background |
| --- | --- | --- |
| Pbase | 3.05% (+2.10) | 14.31% (+1.91) |
| ˜Pfre | 2.01% (+1.06) | 13.50% (+1.10) |
| ˜Ptex | 2.13% (+1.18) | 14.89% (+2.49) |
| ˜Ptex + Pbase | 1.71% (+0.76) | 13.62% (+1.22) |
| ˜Pfre + Pbase | 1.50% (+0.55) | 12.86% (+0.46) |
| ˜Ptex + ˜Pfre | 1.35% (+0.40) | 13.10% (+0.70) |
| Ours (Pbase + ˜Pfre + ˜Ptex) | 0.95% | 12.40% |

该表显示单流中基础提示前景为 3.05%（+2.10）、背景为 14.31%（+1.91），为最差基准。仅频率提示前景为 2.01%（+1.06）、背景为 13.50%（+1.10），仅纹理提示前景为 2.13%（+1.18）、背景为 14.89%（+2.49）。双流中频率加基础前景为 1.50%（+0.55）、背景为 12.86%（+0.46），纹理加频率前景为 1.35%（+0.40）、背景为 13.10%（+0.70），3 流全量前景为 0.95%、背景为 12.40%，证明两类信号先验互补，同一增量不重复归因。

#### 信噪比曲线

下图分左右子图展示前景与背景检测在 -5 dB 至 20 dB 六档信噪比下的等错误率变化，4 条曲线分别为 3 种基线与本方法，阅读时注意两子图纵轴量程不同且走向相反。

[![原论文 Figure 2：Performance comparison of baseline models and our proposed method under varying SNRs on the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/75a97228f0e8/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/75a97228f0e8/figure-2.png)

*论文图 2：不同信噪比下前景与背景检测等错误率随干扰变化的曲线对比（原论文 Figure 2）。*

子图（a）前景检测中随信噪比增大、背景干扰减弱，等错误率下降，本方法在 -5 dB 条件下的菱形实线点为 3.10%，在 15 dB 条件下达 0.36%，全程低于其他 3 条虚线。在 -5 dB 处 XLSR-AASIST 圆形虚线为 6.46%，WPT-XLSR-AASIST 三角虚线为 5.48%。子图（b）背景检测走向相反，目标背景在 -5 dB 最显著时最易检出，本方法低至约 11.24%，在 20 dB 被前景掩蔽时升至 16.70%，而 XLSR-AASIST 同条件升至 27.05%，表明多流结构有助于弱背景伪影解耦，但高信噪比背景区间仍为高误差未胜出范围。

### 假设边界、工程代价与复现前提

#### 假设边界与误差瓶颈

方法假设前景恒为语音、背景恒为音乐或环境声，背景经循环或截断对齐至前景时长，每条前景匹配 4 条不同背景且六档信噪比均匀分布。该假设未覆盖真实录音混响、重叠说话、多说话人轮替与未知合成算法，跨语言与跨场景的部署条件未经验证，环境无关学习的结论限于给定配对方式。单源子集用于建立孤立基线，混合子集用于检验真伪组合多样性，两者分工不同。

工程代价上，背景检测即使最优仍为 12.40%，显著高于前景的 0.95%，说明背景伪造仍是瓶颈。同一混合划分与同一等错误率下，前景任务中本方法 0.95% 低于 XLSR-AASIST 的 2.84% 与 XLSR-Mamba 的 1.37%，背景任务中本方法 12.40% 低于 XLSR-AASIST 的 20.12% 与 XLSR-Mamba 的 17.86%。其中背景任务相对 XLSR-AASIST 的绝对降幅为 7.72 个百分点，相对 XLSR-Mamba 为 5.46 个百分点。

分信噪比看例外同样明显，前景在 −5 dB 强干扰下本方法为 3.10%，优于 XLSR-AASIST 的 6.46%，在 15 dB 时达 0.36%。背景在 −5 dB 目标显著时最优为 11.24%，在 20 dB 弱背景下本方法为 16.70%，而 XLSR-AASIST 升至 27.05%。同一信噪比与同一任务下双方数值可比，跨信噪比的平均值不代表逐组结论，信噪比升高时前景变易而背景变难，方向相反。

跨数据集配对下同样逐组核对，同一训练来源与同一等错误率下本方法为 6.24%，低于 XLSR-AASIST 的 9.60% 与 XLSR-Mamba 的 6.71% 及 WPT-XLSR-AASIST 的 7.35%，相对 XLSR-AASIST 的绝对降幅为 3.36 个百分点，相对 XLSR-Mamba 为 0.47 个百分点。更换对照对象时差值同步重算，不把多因素变化归于单一模块，训练来源一致才可比。

消融逐组看例外，同一混合划分与同一等错误率下频率单流前景为 2.01% 与背景为 13.50%，均低于仅基础流的 3.05% 与 14.31%，纹理单流前景为 2.13% 但背景为 14.89% 高于基础流背景，双流组合仍不及 3 流全量的前景 0.95% 与背景 12.40%。单流合并平均不能代替逐组结论，背景单项变差与前景改善方向相反。

#### 复现前提与选型建议

复现前提上，作者代码资源当前可用，数据集资源当前可用，说明文档部分覆盖推理能力。训练需按 16 kHz 重采样并统一至 4 秒，优化配置与双子任务标签口径如上，信噪比集合与混合矩阵需严格复现。所给材料未见附录，权重是否提供下载与系统是否可直接运行需以仓库实际内容为准，不作超出证据的断言。

评测仅用等错误率，未提供人工听测、神经代理分数、方差与失效案例分析，也未披露实时率、首包延迟与显存占用，冻结编码器节省训练开销但推理仍需经过多层变换器。样本总量为 252,500 个、约 673.69 小时，其中单源约 510.59 小时、混合约 163.10 小时，时长占比与条数占比含义不同，分母变化可能使方向相反，需分清次数、构成占比与按参考量计算的率。

选型建议上，以前景语音真伪为主要目标时可采用 3 流全量配置，以弱背景真伪为目标时需权衡误差仍高的代价。复现时应按全部试次统一求阈值，而非按信噪比分别求阈值再平均，使用时对照试听前景主导与背景主导样本，注意信噪比升高在背景任务中对应难度升高，上升未必更好。多因素同变时不作单项归因，阈值相等时的动作与比较符需与复现规格一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，统一填充或随机裁剪至 4 秒，混合信噪比集合为 -5 dB、0 dB、5 dB、10 dB、15 dB 与 20 dB，帧长与步长等原文未披露。
- **训练与评测数据**：训练与评测使用 MixFake 数据集，共 252,500 个样本约 673.69 小时，含单源 510.59 小时与混合源 163.10 小时，按训练集、开发集与评测集划分，跨域时在 ASVspoof 2019 LA 训练集训练并在 In-the-wild 评测。
- **算力与训练耗时**：在 NVIDIA H800 GPU 上训练 30 个周期，批大小为 32，推理硬件与耗时原文未披露。
- **核心超参数与配置**：优化器为 AdamW，学习率为 5 × 10-3，权重衰减为 5 × 10-4，骨干为 XLS-R 叠加 AASIST 分类，提示向量与信号分析模块参与更新。
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与显存开销，仅说明冻结编码器以最小参数开销适配混合检测。
- **开源产物与协议状态**：作者代码资源当前可用，数据集资源当前可用，说明文档部分覆盖推理能力，未说明是否提供完整训练脚本与权重下载细节。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：OURS 前景 0.95% 低于同列全部基线 1.37%、2.84%、2.85%，背景 12.40% 低于同列 15.81%、17.86%、20.12%，为该表两列最低。

- 核心优势：背景较 XLSR-AASIST 绝对改进 7.72 个百分点，跨数据集 In-the-wild 以 6.24% 保持同条件最低并在多档 SNR 一致占优。

- 核心优势：构建 252500 样本约 673.69 小时解耦混合基准，提供前后景独立真伪与 SNR 细粒度标签及 7 种提示配置直接消融支撑。

- 主要短板：背景残余误差仍高达 12.40%，在 20 dB 强前景遮蔽下恶化至 16.70%，结论限于 -5 至 20 dB 合成混合未覆盖真实混响压缩。

- 主要短板：模拟 HHT 仅为差分与池化近似而非真实经验模态分解，TKEO 作用于编码特征而非原始波形，物理对应性未经对照隔离。

- 主要短板：背景单纹理流 14.89% 劣于单基流 14.31%，说明能量先验单独使用并无稳定收益，仅组合时改善。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
