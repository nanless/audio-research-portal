---
title: "Xing-Audio Technical Report"
date: 2026-12-11
draft: false
tags: [语音识别, 数据集构建, 语音合成, 数据集, 基准测试]
categories: [论文速递]
description: "针对方言混杂与副语言信息难以规模化处理的问题，Xing-Audio 以百万小时可筛选数据流程串联方言识别等专用模型与多维评测，在方言与副语言等任务取得领先，但细粒度表达区分与分布外泛化仍有限且大规模数据伴随偏差与工程代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14389"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "面向真实应用的开放语音技术栈：数据、模型、评测与服务"
paper_digest_original_title: "Xing-Audio Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14389v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14389v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14389v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对方言混杂与副语言信息难以规模化处理的问题，Xing-Audio 以百万小时可筛选数据流程串联方言识别等专用模型与多维评测，在方言与副语言等任务取得领先，但细粒度表达区分与分布外泛化仍有限且大规模数据伴随偏差与工程代价。"
paper_digest_reader_sections: [{"heading":"方言混杂与副语言信息带来的真实语音挑战","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四层技术栈的结构关系与可复用资源组织","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"百万小时数据流程的切分、标注与质量筛选","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"方言识别、副语言标记、语音修复与偏好评价模型","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"方言、副语言、分离与轮次评测的主要结果与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"覆盖偏差、评测局限与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yidan Cao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongjie Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaomin Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mengjie Du"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wenxin Duo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Gao Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fei Hao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiaxu He"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhongjiang He"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qihan Hu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jian Kang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kelan Kuang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jie Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yongxiang Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jie Lian"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Boqing Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Gang Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Miao Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yi Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hang Lv"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Bing Ma"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Changhao Shan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yaodong Song"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chao Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"JinYang Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qing Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yiding Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuqian Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guangmin Xia"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guanghui Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Pengyu Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaopeng Xue"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xusheng Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yan Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yanbing Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ailian Yao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hui Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuxin Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Genliang Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jing Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yiming Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuechao Zhu"}]
paper_digest_abstract_sha256: "da2d7023d6e908187ecc625608c9e167571cc7770d9fb9cb8741c7a0ee869db5"
paper_digest_sidecars: {"citation.bib":{"sha256":"5ef7dc891d62f16f418c4b559291d5c22c653985ed18d699796be1e0438c7ff0","url":"/audio-research-portal/client/papers/2026-12-11/2612-14389/citation.bib"},"citation.json":{"sha256":"bb7b39e7b60b8059aa2bcee561b04f785689d1a093ffcca7632eede6ce23359a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14389/citation.json"},"citation.ris":{"sha256":"264022b4cd3ca13ee1f21101d67e71e1ce7636a0990c29c7acd80e9b7fbaefa0","url":"/audio-research-portal/client/papers/2026-12-11/2612-14389/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b3d50b84b303e1b6b8bbda19cb0dfb5a6ea71ab5c2ed9f7ee4cebefc3aac4304","url":"/audio-research-portal/client/papers/2026-12-11/2612-14389/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "104e57ccc3d59103725e7464b762cedd41b99035ba008c5929bcb9a3886a1693"
paper_digest_api_reader_plan_sha256: "9a39642231383c2ba8a0d4a627f7b8ecfa1d56237872657c33cd6f2a9a642a28"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "83dbd760903af40157d4157300770a71741544eb7d351cd27eef14b1be8d5b94"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b44102085d95c2e8c10d6d0fad9b6370d832ffe4983715a591c8bc8b97fa3152"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ff7caba39dec990feb010805c4c42f17a9e968a9f371180629f45e43c0b7a3c"
paper_digest_api_reader_author_count: 43
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1798af863628d0110b1bd3a6ab3bc0d14b94de0e3a3aece60a0ef13886025f78"
paper_digest_api_reader_resource_count: 12
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 面向真实应用的开放语音技术栈：数据、模型、评测与服务

> 英文题目：*[Xing-Audio Technical Report](https://arxiv.org/abs/2612.14389v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.4/10 | 影响力 7.4/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yidan Cao：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongjie Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaomin Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yu Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Mengjie Du：机构信息未能在本次解析中与作者逐人可靠绑定
- Wenxin Duo：机构信息未能在本次解析中与作者逐人可靠绑定
- Gao Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Fei Hao：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiaxu He：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhongjiang He：机构信息未能在本次解析中与作者逐人可靠绑定
- Qihan Hu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jian Kang：机构信息未能在本次解析中与作者逐人可靠绑定
- Kelan Kuang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jie Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Yongxiang Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Jie Lian：机构信息未能在本次解析中与作者逐人可靠绑定
- Boqing Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Gang Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Miao Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yi Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Hang Lv：机构信息未能在本次解析中与作者逐人可靠绑定
- Bing Ma：机构信息未能在本次解析中与作者逐人可靠绑定
- Changhao Shan：机构信息未能在本次解析中与作者逐人可靠绑定
- Yaodong Song：机构信息未能在本次解析中与作者逐人可靠绑定
- Chao Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- JinYang Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Qing Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yiding Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuqian Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Guangmin Xia：机构信息未能在本次解析中与作者逐人可靠绑定
- Guanghui Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Pengyu Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaopeng Xue：机构信息未能在本次解析中与作者逐人可靠绑定
- Xusheng Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yan Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yanbing Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Ailian Yao：机构信息未能在本次解析中与作者逐人可靠绑定
- Hui Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuxin Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Genliang Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Jing Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Yiming Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Xuechao Zhu：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 日常语音带有方言口音变异、普通话方言混说、情绪与意图及笑声呼吸咳嗽等副语言事件，还混有噪声、混响、多人交叠与电话信道失真，应用既要听清字词，也要理解状态并生成得体回应。现有路线多为方言分类、转写加标点与时间戳级联，误差易累积且难以保留韵律情感线索。中文方言资源覆盖不均，传统字符错误率 (character error rate, CER ↓) 难以衡量改写、结构化与交互得体性，大规模建模还依赖多样标注数据与可靠评测。

**核心思路与方法架构：** 本工作保留 FireRed 系等预训练能力，增量在于以统一管线加专用模型贯通数据、标注、评测与服务。长录音经标准化与人声提取后按说话人切分，用块级标签加增量匈牙利匹配维持跨块身份，再经兼顾说话人、停顿与目标时长的两阶段合并与短时能量修边，得到 1 秒至 30 秒片段并附带转写、方言标签、副语言标记与多维质量分。方言模型以特殊方言词元统一分类与带标点转写并以 CTC 分支输出时间戳，前端模型以语义流与复频谱声学流经双向交叉注意力融合后生成离散词元再成波形，偏好模型以证据链蒸馏做成对判断。训练侧冻结与更新边界明确，推理侧支持流式与离线，合成侧强调多维条件控制。

**关键实验与核心代价：** 在 GigaSpeechBench 方言基准上 Xing-Audio-DialectASR 的 CER 为 24.85%，低于同表基座行的 25.60%，在 WenetSpeech 方言基准上为 12.52%，低于基座行的 13.68%，原文报告相对降幅为 2.9% 与 8.5%，而在 KeSpeech 普通话基准上为 3.70%，高于基座行的 3.62%，表明多方言增强基本保持普通话能力但未在该列最优。在 REAL-Eval 上 REAL-Judge 偏好准确率为 Standard 集 84.43% 与 Fine 集 65.36%，分别高于基线 16.01 和 11.41 个百分点，系统胜率与人工标注胜率的 Pearson 相关系数为 0.96，而 Fine 集明显回落表明细微韵律情感差异仍难。TELEVAL 以高于 0.77 的 Spearman 相关系数验证大语言模型评价与人工评价的一致性，并报告所听描述与得体回应脱节的 Caption Trap。管线侧分批与并行推理相对串行单样本的阶段级吞吐增益约为背景音乐去除与识别 100 倍、说话人切分 30 倍，并非端到端加速。

**适用边界与深读导览：** 结论成立依赖管线质量分筛选与任务阈值选择，普通话方言混说、重叠说话人与挑战声学环境仍被列为待改进目标，发布物不含原始音频而以源地址与结构化输出供检索。深读可沿质量分与细粒度上下文何时兑现增益、字面转写与语义改写的矛盾、双流消融与证据链偏好如何约束幻觉展开核查，注意部分内测集与翻译评分管线细节及合成定量对比在本次输入内未完整披露。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/XingChen-AGI/Xing-Audio-DataPipeline> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/XingChen-AGI/Xing-Audio-GSREval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/XingChen-AGI/Xing-Audio-UniFE> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/XingChen-AGI/Xing-Audio-RealJudge> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 论文所列链接：<https://github.com/XingChen-AGI/Xing-Audio4.0-ASR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/XingChen-AGI/Xing-Audio-DialectASR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/XingChen-AGI/Xing-Audio-NVVASR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/XingChen-AGI/Xing-Audio-Data-ZhEn33> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/datasets/XingChen-AGI/Xing-Audio-Data-Dialect> — 链接不可用（HTTP 401）

- 论文所列链接：<https://github.com/FireRedTeam/FireRedASR2S> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/QwenLM/Qwen3-ASR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/nvidia/canary-qwen-2.5b> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 方言混杂与副语言信息带来的真实语音挑战

真实应用中的语音远比朗读语料复杂，同一句话可能带有粤语、吴语或西南官话的口音与词汇，语速快慢不一，还混入背景音乐、混响与多人交叠，同时呼吸、笑声、咳嗽等副语言事件影响听者对语气的判断。传统逐字转写难以保留位置与情感线索，也难以支撑方言翻译与结构化整理等需求。

中文场景的难点在于资源不均衡与混杂表达。报告索引了 2,526,000 小时原始音频，其中方言 601,135 小时、普通话 1,316,000 小时与英文 581,219 小时，可用片段为 1,965,000 小时。方言集合中约 110,000 小时被判为普通话内容，反映大量普通话与方言混杂。普通话中约 477,880 小时按 24 类真实场景划分领域，其余 522,120 小时标注说话人属性与情感，长录音还需要保持说话人一致，并处理不同声学条件下的转写与标注质量差异。

#### 处理分工与质量记录

数据处理流程先做音频标准化与人声分离，再按说话人切分长录音。块级说话人标记结合增量匈牙利匹配维持跨块身份一致，两阶段合并兼顾说话人身份、停顿分布与目标时长，并用短时能量修正起止边界。两类专用模型分别输出方言标签与转写时间戳、转写文本与六类副语言事件相对位置，字符级对齐与停顿统计再用于修正标点。

质量控制不设统一过滤门限，而是为每段语音附带多维质量分数。声学侧以信噪比、DNSMOS、PESQ、STOI 与 SI-SDR 表征音质，文本侧以两套识别系统的一致性代理转写可信度，上述分数与语言、说话人与副语言标注一同存为可检索元数据，供不同任务按需筛选，避免重复标注。

可靠执行将集中任务管理与分布式计算分离。数据集与阶段专用 Redis 队列跟踪任务状态，工作节点拉取任务并上报结果，以原子状态转换协调并发访问，失败或超时任务可单独重新入队。并行分为任务级横向扩展、阶段级分支并发与推理级批量优化，背景音乐去除与语音识别的批量并行约 100 倍吞吐，说话人切分约 30 倍，该增益属于阶段级推理增益而非端到端加速。

#### 评测盲区与本文界定

评测侧存在两类盲区。一是交互只看文字是否正确，会漏掉声学感知与同理回应。报告以超过 40,000 个样本覆盖 5 种方言与 11 种声学条件，评测分为可靠内容完成与交互恰当性两层，前者考察知识问答、方言理解与多轮对话等任务完成，后者考察安全闲聊、共情回应与方言年龄适配是否得体。评测结合字符串匹配、大模型评判、DNSMOS 与字错率及外部情绪分类，覆盖文字内容、语音质量与交互行为。

二是生成式识别在改写与结构化时可能产生无依据内容。识别按字面转写、规范改写、语义改写与结构化生成 4 级展开，覆盖带上下文转写、会议精简、方言翻译与结构化抽取及幻觉压力测试。客观指标包括字错率、实体错率与上下文增益，另有语义评判、幻觉触发率与平均幻觉长度。精简与规范化会偏离字面原文，使字错率难以反映真实质量，并带来幻觉风险。

本报告解读的技术栈把输入定义为网络、会议、电话等多来源原始录音，输出定义为 1 秒至 30 秒可检索片段及其说话人、文字、副语言与质量分数。上层模型与评测则分别输出方言标签、事件标记、修复波形、偏好分数与结构化文本。应用侧通过上下文增强、可控改写、方言翻译、说话人切分与轮次状态检测组织识别服务，通过流式合成、音文同步与情感控制组织合成服务。下文按数据流程、专用模型与评测结果展开，并说明结论成立的前提与代价。

### 四层技术栈的结构关系与可复用资源组织

要一次看清数据、模型、评测与服务如何互相支撑可以先从总体框图入手下段放置的官方总览图展示了自下而上的四层与反馈回路。

[![原论文 Figure 1：Xing-Audio technology stack.](https://arxiv.org/html/2612.14389v1/figure-01.svg)](https://arxiv.org/html/2612.14389v1/figure-01.svg)

*论文图 1：四层技术栈总览自下而上展示数据基础、模型能力、开放评测与语音服务及反馈回路（原论文 Figure 1）。*

框图自下而上为数据基础、模型能力、开放评测与语音服务数据基础包含可扩展生产流程与结构化资源模型能力分为语音理解、语音生成与语音前端三块分别对应方言与副语言识别、大语言模型语音合成与统一修复提取开放评测包含交互、生成式识别与偏好评价三项服务层则对外提供识别与合成接口实线表示层间概念支撑虚线表示评测与应用反馈回流左侧为真实语音输入右侧为真实应用。

为便于对照后文各节下表汇总了报告列出的组件要点与关键规模数字。

| Component | Technical highlights |
| --- | --- |
| DataPipeline (§3.3) | Million-hour-scale speech data production enabled by distributed execution, multi-level parallelism, task-level fault recovery, and modular processing. |
| Open Data (§4.1) | 1.965M hours of processed speech; Mandarin, English, and 10 Chinese dialect groups. Source references and structured outputs. |
| TELEVAL (§5.1) | Over 40,000 samples; 12 evaluated speech language models; Spearman correlation above 0.77 between LLM and human judgments. |
| GSREval (§5.2) | Four-level generative ASR evaluation, including contextual transcription, reformulation, structuring, and hallucination robustness. |
| DialectASR / LID (§6.1) | 24.85% and 12.52% CER on GigaSpeechBench and WenetSpeech dialect benchmarks; 84.92% LID accuracy on the ChinaVoices Challenge 2026 validation set. |
| NVVASR (§6.2) | Mean composite score 64.46 on four benchmarks, 6.03 points above the strongest evaluated comparison model. |
| UniFE (§6.3) | Lower WER and higher LPS than UniSE and UniTok across seven restoration conditions; unified restoration and target speaker extraction. |
| REAL-Judge (§6.4) | Preference accuracy of 84.43% and 65.36% on REAL-Eval-Standard and Fine; Pearson correlation of 0.96 with human-annotated system win rates. |
| ASR (§7.1) | LLM-based ASR supporting multidialect and mixed-dialect recognition across 60 Chinese dialects, speaker diarization, intelligent transcript refinement, and dialect-to-Mandarin translation. |
| TTS (§7.2) | LLM-based TTS supporting expressive speech generation, emotion and paralinguistic control, rapid voice cloning, and bidirectional streaming. |

总表点明了 1000000 小时量级的数据规模、超过 40,000 个样本的交互评测以及方言识别与副语言识别的代表性分数后文将分别展开数据流程如何产出这些资源以及各项分数在何种基线与划分下取得。

资源组织强调可复用索引而非直接分发原始音频用户通过来源链接与时间戳定位片段并按语言、方言、说话人、时长与质量分数筛选子集这种设计支撑预训练、识别、生成与评测等不同任务但也意味着复现需要自行拉取原始音频并受原许可约束。

### 百万小时数据流程的切分、标注与质量筛选

数据流程需要同时解决长录音切分不断裂、多任务标注不遗漏与质量可筛选三个问题下段官方流程图给出了三个阶段的划分与右侧要点有助于对照理解。

[![原论文 (a)：(a) Xing-Audio-DataPipeline workflow: raw audio processing, structured speech annotation, and…](https://arxiv.org/html/2612.14389v1/figure-02.png)](https://arxiv.org/html/2612.14389v1/figure-02.png)

*论文图 2：数据生产流程三阶段从原始音频到可检索结构化资产的加工路径（原论文 (a)）。*

流程自上而下接收网络音频、多语言对话与多方言音频等原始录音第一阶段做标准化、人声提取、说话人关联与自适应切分并用短时能量修正边界第二阶段并行语言判别、转写与标点修复、副语言事件检测与多维标注第三阶段计算声学与文本质量分数并做过滤分层底部沉淀为可搜索、可过滤、可复用的结构化资产右侧强调跨段说话人统一、自适应时长平衡、模块可替换与高吞吐工程能力。

#### 自适应切分与多任务标注

长录音先按说话人分段再用块级标签加增量匈牙利匹配维持跨块身份一致两阶段合并兼顾说话人、停顿分布与目标时长并保留首尾静音与长静音位置字符级音频文本对齐与停顿统计进一步指导标点修正以反映真实停顿教学例子为 1 秒样本先被标准化再被切为单说话人片段随后同时得到方言标签、文字与副语言标记。

两类专用模型扩展了标注维度方言模型一次输出方言标签、转写、标点与时间戳覆盖 10 类方言口音副语言模型一次输出文字与 6 类事件的相对位置包括呼吸、笑声、哭声、叹息、咳嗽与清嗓每处事件单独标记以保留数量与顺序双识别系统的一致度则作为文本可靠性的代理指标与声学分数一同存为可检索元数据。

#### 分布式执行与质量筛选

集中式任务管理与分布式计算分离数据集与阶段的 Redis 队列维护任务状态工作节点拉取任务并上报结果基于 Lua 的原子状态转换协调并发失败或超时任务可单独重入队列任务、阶段与推理 3 级并行分别对应多机横向扩展、语言与声学分支并发以及分批与加速推理报告称分批与并行推理在背景音乐去除与识别阶段带来约 100 倍吞吐提升在说话人切分阶段带来约 30 倍提升此处为阶段级增益而非端到端加速。

方言资源分布极不均衡下表列出各地域时长有助于理解后续方言模型的训练偏置。

| Dialect group | Duration (h) | Dialect group | Duration (h) |
| --- | --- | --- | --- |
| Yue | 203,633 | Zhongyuan (Central Plains) | 2,107 |
| Mandarin | 111,294 | Xiang | 499 |
| Xinan (Southwestern) | 66,637 | Xibei (Northwestern) | 480 |
| WU | 13,067 | JIN | 401 |
| MIN | 6,481 | GAN | 16 |
| Kejia (Hakka) | 6,651 | Others | 53,923 |

粤语达到 203,633 小时而赣语仅 16 小时西南官话 66,637 小时与吴语 13,067 小时等形成鲜明对比方言集合中还有 111,294 小时被判为普通话以及 53,923 小时其他来源这种长尾与混杂决定了低资源方言需要类别均衡增强并解释了部分评测波动。

普通话 1,000,000 小时中约 477,880 小时带有 24 类场景元数据其中有声书 167,267 小时与新闻广播 146,268 小时占比较高另有 522,120 小时由基础模型标注性别、年龄与 17 类情感平均每段 1.62 个情感标签具体分布见原文完整 Table 22（本精简表未列出）、原文完整 Table 23（本精简表未列出）、原文完整 Table 24（本精简表未列出）与原文完整 Table 25（本精简表未列出）此处仅概括趋势。

### 方言识别、副语言标记、语音修复与偏好评价模型

四个专用模型分别对应数据标注与评测短板方言模型与副语言模型直接服务于流程前端统一前端面向修复与提取偏好模型面向细粒度评价下文先介绍识别类再借助架构图理解修复类。

#### 方言与副语言识别

方言模型在 FireRedASR2 系列基础上全量微调以特殊方言标记统一方言分类与带标点转写为序列到序列解码另用分支预测时间戳实现一次推理输出标签、文字与时间独立的语种判别模型扩展到 10 类方言口音训练使用近 465,000 小时方言语音并做类别均衡增强以照顾低资源类别。

副语言模型输入原始音频输出带内联标记的文字标记位置表示相对词序而非声学起止时间训练源包括约 472 小时弱标注数据与约 500,000 小时内部音频经多阶段过滤得到约 2,200 小时训练数据 5 轮主动学习中人工复核约 83 小时音频并用异构模型交叉核对与教师重标加全量呼吸筛查补齐易漏的轻呼吸最终形成约 800,000 条量级监督样本。

#### 统一前端与偏好评价

统一前端需要同时利用语义与声学线索下段官方架构图展示了双流编码、融合与自回归生成的连接方式。

[![原论文 Figure 11：Overall architecture of UniFE.](https://arxiv.org/html/2612.14389v1/figure-09.svg)](https://arxiv.org/html/2612.14389v1/figure-09.svg)

*论文图 11：统一前端双流编码融合架构结合语义与声学线索生成修复波形（原论文 Figure 11）。*

架构下部用预训练 WavLM 提取语义特征并用保留幅相的复数谱提取细粒度声学特征双向交叉注意力使 2 流互补融合表示与目标说话人注册语音一起送入基于 Transformer 的大语言模型自回归生成离散语音标记再经神经编解码器恢复波形右侧列出支持的去噪、去混响、带宽扩展等任务。

偏好评价采用证据构建、蒸馏与评测三段式陪审团由两个语音理解模型独立分析候选并用时间戳模型对齐参考文本协调器比对分歧后发起针对性复查形成带时间定位、局部现象与受影响维度的报告蒸馏阶段在 MiMo-Audio 基座上做低秩适配加入显式时间标记使单个奖励模型在推理时无需陪审团即可输出成对偏好标准集考查明显差异精细集考查韵律与情感细微差别。

#### 应用服务架构

应用识别服务采用编码器、混合专家适配器与预训练文本大语言模型结构编码器约 600,000,000 参数提供基线结果并支持流式与离线分块混合专家适配器适配多方言数据不均辅助分支负责说话人感知转写训练分三阶段先冻结编码器与大语言模型只训练适配器做模态对齐再微调适配器与大语言模型做语义改写并用组相对策略优化与可验证奖励缓解指令偏离最后全量微调适配器与大语言模型并保持编码器冻结推理用轻量草稿模型做推测解码降低逐标记延迟。

合成服务强调组合可控四层监督分别覆盖环境、说话人、内容与副语言跨样本配对比较相同说话人不同文本、普通话与方言、相同内容不同情感等情况以区分稳定身份属性与可变表达自回归结构用教师蒸馏语义增强内容建模并设独立说话人与风格条件模块指令理解与表达规划把自然语言要求映射为可执行条件支持零样本克隆、情感控制、跨方言生成与上下文表达其中单音色跨方言与指令控制仍在开发中。

### 方言、副语言、分离与轮次评测的主要结果与代价

评测兼顾公开基准与内部通话数据指标方向需先明确字错率（CER）、词错率（WER）、说话人错误率（DER）与最小置换词错率越低越好准确率与偏好准确率越高越好神经代理分数如客观语音质量分（DNSMOS）仅为参考不能替代人工听测报告在交互评测中用大语言模型评价并以超过 0.77 的斯皮尔曼相关验证与人工判断的一致性但多数合成与改写评测仍缺少大规模人工平均意见分这是解读上限的前提。

#### 方言识别与语种判别

下表为多方言识别在三个公开集上的字错率对比包含基座与同类模型。

| Models | GigaSpeechBench | WenetSpeech | KeSpeech |
| --- | --- | --- | --- |
| Qwen3-ASR-1.7B (Shi et al., 2026) | 31.74 | 18.18 | 5.17 |
| FunASR-Realtime | 25.92 | 16.20 | 5.02 |
| Qwen3.5-Omni-Plus | 28.66 | 16.34 | 3.12 |
| FiredASR2S-AED | 25.60 | 13.68 | 3.62 |
| Xing-Audio-DialectASR | 24.85 | 12.52 | 3.70 |

在展示的 GigaSpeechBench 与 WenetSpeech 两列方言模型分别以 24.85% 与 12.52% 为同表最低相对基座降低约 2.9% 与 8.5% 但在普通话 KeSpeech 列以 3.70% 略高于基座的 3.62% 与最优的 3.12% 说明方言增强基本保留普通话能力而非全面最优标签与转写一致率在 WenetSpeech 测试集达 96.73%。

下表为语种判别在四个集上的准确率对比越高越好。

| Models | ChinaVoices | GigaSpeechBench | WenetSpeech | KeSpeech |
| --- | --- | --- | --- | --- |
| FireRedLID | 58.11 | 66.38 | 90.42 | 73.32 |
| Xing-Audio-DialectLID | 84.92 | 67.16 | 98.55 | 81.61 |

判别模型在 ChinaVoices 验证集达 84.92% 在展示的四列均为同表最高平均 81.76% 但报告指出区域分布差异仍影响赣语等子集低资源类别的稳定性不能视为各方言均匀可靠。

#### 副语言与前端分离

副语言识别需要在 4 种不同来源录音上同时考察转写、事件与定位下段官方对比图给出了各方法的分集分数与平均分。

[![原论文 Figure 10：Comparison of nonverbal vocalization (NVV) recognition methods across four benchmarks.](https://arxiv.org/html/2612.14389v1/figure-08.svg)](https://arxiv.org/html/2612.14389v1/figure-08.svg)

*论文图 10：四组副语言基准的分集分数与平均分对比星音模型领先（原论文 Figure 10）。*

图中左侧四列分别为 WESR-400 重标、NVVSpeech-500、XMLY-600 与 XYZ-1800 共 3,306 条约 8.47 小时与 5,983 个人工事件右侧平均分显示星音模型以 64.46 分居首领先次优对比模型 6.03 分相对提升约 10.32% 并在每列均为同图最高呼吸事件召回与六类宏平均、微平均及平均归一化标记距离亦居首轻呼吸 F1 相对教师提升 14.40 至 31.57 个百分点。

下表为说话人分离在三个公开中文会议集上的联合误差包含识别与分离两部分。

| APIs | AISHELL-4 tcpWER | AISHELL-4 DER | AliMeeting tcpWER | AliMeeting DER | RAMC tcpWER | RAMC DER |
| --- | --- | --- | --- | --- | --- | --- |
| Mai-2-Transcribe | 38.71 | 19.64 | 29.28 | 19.35 | 15.81 | 7.29 |
| Elevenlab-Scribe-v2 | 35.25 | 18.40 | 34.94 | 22.49 | 19.50 | 8.91 |
| Doubao Recorded File Recognition 2.0 | 26.85 | 13.36 | 31.03 | 21.90 | 29.98 | 17.75 |
| Qwen-Audio-3.1-Flash-Filetrans | 20.09 | 11.56 | 33.08 | 20.28 | 19.27 | 9.00 |
| MOSS-Transcribe-Diarize-pro | 18.30 | 6.57 | 15.49 | 5.68 | 21.24 | 17.48 |
| VibeVoice-ASR-7b | 23.87 | 12.90 | 37.60 | 27.50 | 18.50 | 13.29 |
| Xing-Audio 4.0 ASR API | 15.01 | 4.61 | 15.89 | 5.56 | 15.49 | 5.90 |

在展示的 AISHELL-4 两项、AliMeeting 说话人错误率与 RAMC 两项星音接口均为同表最低如 AISHELL-4 说话人错误率为 4.61% 但在 AliMeeting 最小置换词错率列以 15.89% 落后于 MOSS 方案的 15.49% 说明并非各列最高原文还指出部分接口因安全控制缺失输出仅按有效话语计分与全集分数不可严格相比。

#### 轮次检测与评测公平性

下表为轮次状态检测在中英文公开集上的准确率包含完整、未完整、反馈与打断等状态。

| APIs | Easyturn-zh ACC [complete] | Easyturn-zh ACC [incomplete] | Easyturn-zh ACC [backchannel] | Easyturn-zh ACC [interrupt] | Easyturn-en ACC [complete] | Easyturn-en ACC [incomplete] |
| --- | --- | --- | --- | --- | --- | --- |
| EasyTurn | 96.33 | 97.67 | 91.00 | 98.00 | – | – |
| SoulX-Duplug (Yan et al., 2026) | 89.33 | 79.33 | – | – | 77.67 | 88.96 |
| X2-Turn | 91.00 | 93.00 | 96.00 | – | 92.10 | 84.60 |
| Qwen-Audio-3.1-Realtime | 94.67 | 90.67 | 80.00 | 97.00 | 99.69 | 83.61 |
| Step-Audio-3-Realtime | 88.33 | 86.33 | 44.00 | 80.00 | 94.03 | 82.61 |
| Xing-Audio4.0-ASR | 97.67 | 94.33 | 89.00 | 98.00 | 97.48 | 72.57 |

在中文完整与打断两列星音分别以 97.67% 与 98.00% 居同表最优但在中文未完整列 94.33% 低于 EasyTurn 的 97.67% 在英文未完整列 72.57% 明显低于同表其他实时接口内部三列数值来自原文完整 Table 16（本精简表未列出）分别以 98.92%、81.08% 与 83.86% 领先表明方言尾音判断有优势而英文未完整判断仍是短板。

统一前端在 Libri2Mix 去噪四项与目标提取两项以及 7 种退化与编解码、风噪等未见退化上领先同类并有消融支持双流互补偏好模型在标准集 84.43% 与精细集 65.36% 分别高于基线 16.01 与 11.41 个百分点系统胜率与人工标注胜率的皮尔逊相关达 0.96 但精细集准确率明显更低且极端胜率存在校准误差电话集与改写等细节见原文完整 Table 8（本精简表未列出）与原文完整 Table 10（本精简表未列出）至原文完整 Table 12（本精简表未列出）此处不复述具体数值以免跨表比较。

交互评测中知识与安全表现较好而闲聊、共情与情景适应下降明显噪声混响与粤语上海话等差异较大方言带来显著下降生成式评测则显示转写类模型字面准确高而生成类模型可读性强但伴随幻觉精简改写使字错率与人工偏好背离。

### 覆盖偏差、评测局限与复现选型建议

大规模生产并未消除分布偏置。粤语资源远多于赣语等低资源方言，情感标注中中性占标注段 78.88% 而恐惧、厌恶等不足 1%。短片段占比较高，且约 110,000 小时方言集合内容实为普通话。混合表达、重叠说话人与强噪声电话仍是识别鲁棒性的重点，人工复核仅覆盖约 83 小时，罕见事件监督仍依赖模型筛查与银标签补齐。

#### 质量记录与可扩展执行

流程不设统一过滤门限，而是为每段语音记录多维质量分数。声学侧记录信噪比、语音质量客观分数、感知语音质量、短时客观可懂度与尺度不变信号失真比等指标，转写可靠性以两套识别系统一致性为代理。任务管理与计算分离，基于内存队列跟踪状态，原子操作协调并发，失败任务可单独重排。任务级、阶段级与推理级 3 级并行支撑 1000000 小时级生产，其中部分阶段并行推理吞吐约为串行的 100 倍与 30 倍，但并非端到端加速。

#### 评测局限与复现核对

评测局限在于缺少大规模人工听测，多数结果依赖大语言模型评价与客观分数。精细表情差异的偏好准确率仅 65.36%，轮次英文未完整判断与普通话保留等项目存在未胜出项。方言翻译依赖 1,000 条量级人工翻译样本，内部电话与会议集未公开划分与方差区间未报告，跨机构严格复现受限。

复现核对需区分三件事，代码是否开源、权重是否提供下载与系统是否可直接运行。偏好评价的模型权重、评测数据与推理代码作者资源当前可用，并附部分安装与推理说明。其余数据流程、评测与模型链接在论文中以第三方形式给出，仅表明提到该地址。两个数据集链接当前不可用，原始音频不直接分发，需按许可自行定位。

选型上如需忠实记录，优先选用逐字转写并关闭深度改写。如需可读会议纪要，可开 1 级以上改写，但需接受与原文偏离的风险。方言服务需结合语种判别与翻译开关，并用领域热词与对话历史增强命名实体。长旁白可利用句级时间戳做字幕与口型同步，实时交互需权衡自然度、可控性与延迟。推测解码可降延迟，但原文未披露往返延迟与实时率等运行指标，部署前应在真实声学条件下补测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始录音经标准化后切为 1 秒至 30 秒单说话人片段电话集为 8 kHz A 律窄带内部集为 6 kHz 至 8 kHz 质量分数含信噪比、客观语音质量分（DNSMOS）、感知语音质量评估（PESQ）、短时客观可懂度（STOI）与尺度不变信干比（SI-SDR）等原文未披露统一采样率与帧移前瞻延迟与实时率。
- **训练与评测数据**：索引 2,526,000 小时原始音频可用 1,965,000 小时含方言 465,192 小时、普通话 1,000,000 小时与英文 500,000 小时其中约 477,880 小时有场景标注另 522,120 小时有属性标注方言模型用近 465,000 小时副语言模型经筛选得约 2,200 小时加约 83 小时人工复核识别服务复用近 1,000,000 小时识别数据与数十万小时长音频及方言语音。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号与数量及训练步数与耗时仅提及分片、加速推理与分布式执行等工程手段。
- **核心超参数与配置**：编码器约 600,000,000 参数混合专家适配器与预训练文本大语言模型三阶段训练先对齐再有监督微调加组相对策略优化与可验证奖励奖励用连续 1 减字错率格式符合性作独立门控偏好模型在 MiMo-Audio 基座上做低秩适配（LoRA）。
- **推理速度与部署开销**：阶段级分批与并行推理带来约 100 倍与约 30 倍吞吐提升非端到端加速推理采用轻量草稿模型推测解码原文未披露延迟、实时率（RTF）、显存与参数量等运行开销。
- **开源产物与协议状态**：偏好评价的模型权重、评测数据与推理代码作者资源当前可用并附部分安装与推理说明其余数据流程、评测与模型链接在论文中以第三方形式给出仅表明提到该地址两个数据集链接当前不可用原始音频不直接分发需按许可自行定位。
- **附录与补充材料要点**：附录列出流程所用第三方工具、方言地域时长、普通话领域与说话人及情感分布、片段时长分布与结构化元数据示例并说明未来将扩展方言覆盖、长单人语音与双人对话及话语与对话级属性标注。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.14389v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在 GigaSpeechBench 以 24.85% 与 WenetSpeech 以 12.52% 分列两列最低并低于基座 25.60% 与 13.68%，方言增益可核对。

- 核心优势：以 Redis 集中管理加分布式拉取与三级并行建成 1.965M 小时可用语音管线，并开放管线与多个模型仓库供检索复用。

- 主要短板：KeSpeech 列本文 3.70% 高于基座 3.62% 且非最优，无上下文 WER3.71% 为该列最高，细粒度 2.32% 仍高于 Hy 的 1.25%。

- 主要短板：方言分类四基准平均 81.76% 与表内四数直接平均不一致，且基座拼写 FiredASR2S-AED 与正文 FireRed 系存在字面出入。

- 主要短板：管线分批并行相对串行增益 100 倍与 30 倍明确为阶段级而非端到端，且流式支持未给 RTF、前瞻与硬件实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
