---
title: "OmniMemBench: Towards Scalable Evaluation of Long-Term Omni-Modal Agent Memory"
date: 2026-12-02
draft: false
tags: [音视频问答, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "针对多会话图像、音频与视频记忆缺少可比评测的问题，OmniMemBench 以 103 个角色、 6,655 道可追踪题目与内容型检索指标比较 13 种流程配置与全上下文模型，发现最强全上下文模型总体领先而简单检索在单跳查找更准，但字幕转换与检索深度等增益伴随细节丢失与耗时代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41580"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长期多模态记忆评测 OmniMemBench 存检用的可比检验"
paper_digest_original_title: "OmniMemBench: Towards Scalable Evaluation of Long-Term Omni-Modal Agent Memory"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41580v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41580v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41580v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 8.1
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对多会话图像、音频与视频记忆缺少可比评测的问题，OmniMemBench 以 103 个角色、 6,655 道可追踪题目与内容型检索指标比较 13 种流程配置与全上下文模型，发现最强全上下文模型总体领先而简单检索在单跳查找更准，但字幕转换与检索深度等增益伴随细节丢失与耗时代价。"
paper_digest_reader_sections: [{"heading":"长程多模态记忆为何缺少可比的评测基准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"基准全貌与三种使用方式的统一比较","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对话构建与防泄漏控制如何保证题目必须看媒体","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"基于内容的检索评分如何跨结构比较","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果与全上下文轨道说明了什么代价与边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"检索数量、上下文增长与耗时如何塑造取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University"],"name":"Junhan Shi"},{"affiliations":["Tongyi Lab, Alibaba Group","Nanjing University"],"name":"Qiyi Wang"},{"affiliations":["Tsinghua University"],"name":"Zhenning Shi"},{"affiliations":["Tongyi Lab, Alibaba Group"],"name":"Xiongwei Wu"},{"affiliations":["Tongyi Lab, Alibaba Group","School of Future Technology, University of Chinese Academy of Sciences"],"name":"Ming Ma"},{"affiliations":["Tongyi Lab, Alibaba Group"],"name":"Baoqi Pei"},{"affiliations":["Tsinghua University","Peng Cheng Laboratory"],"name":"Yong Jiang"},{"affiliations":["Peng Cheng Laboratory"],"name":"Qing Li"},{"affiliations":["Tongyi Lab, Alibaba Group"],"name":"Weigao Sun"},{"affiliations":["Tongyi Lab, Alibaba Group"],"name":"Yiran Zhong"},{"affiliations":["Tongyi Lab, Alibaba Group"],"name":"Steven Hoi"}]
paper_digest_abstract_sha256: "710561e06122cd3ea00d52ba1634fc3d6c29ff50e51fdee8e1dc10e407e957a1"
paper_digest_sidecars: {"citation.bib":{"sha256":"d2535309a35865a50a7225b241b67d120c5bf3b4f27ede2379bc20cf7417bb3f","url":"/audio-research-portal/client/papers/2026-12-02/2611-41580/citation.bib"},"citation.json":{"sha256":"4ec7db94e05c9cc08bd4599f7a76924a3c90106f3bf0fad86199c8903d7bdb79","url":"/audio-research-portal/client/papers/2026-12-02/2611-41580/citation.json"},"citation.ris":{"sha256":"20764908c055c624a779ceaa0d6dc6b46367b3b8bf2afb895f1cc651232a12c1","url":"/audio-research-portal/client/papers/2026-12-02/2611-41580/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4a693c96f432399afdbb7ebde979ba25285d39d3d8ff090941996f83fed60fe6","url":"/audio-research-portal/client/papers/2026-12-02/2611-41580/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "948e61092cd3ad7f8e2fa4c90a22e1cfecf15733efbf980dfb6b074e4594d89c"
paper_digest_api_reader_plan_sha256: "85e6d3fe60051b74a8642ffe46a5e217381fca2dec072231d0265d1a260d54d2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e422d9b0383a950a694e60c879ab68a608aa3ab53861902d5ce124915ea52e36"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "59e0abbc260d805ccdb525efb3eeee17c421319a0985deeb04f254afdde50eff"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "36408a97abd4ce3e0a3f37bd817fd3ca7ba704b0f5f6e397bba7514ed42c7b36"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "91d06374c746e522eac2e31694dc389da013d299274534244c32df3d009cf301"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长期多模态记忆评测 OmniMemBench 存检用的可比检验

> 英文题目：*[OmniMemBench: Towards Scalable Evaluation of Long-Term Omni-Modal Agent Memory](https://arxiv.org/abs/2611.41580v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**8.1/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.4/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 7.7/10 | 工程/实践 6.4/10


## 👥 作者与机构

- Junhan Shi：Tsinghua University
- Qiyi Wang：Tongyi Lab, Alibaba Group；Nanjing University
- Zhenning Shi：Tsinghua University
- Xiongwei Wu：Tongyi Lab, Alibaba Group
- Ming Ma：Tongyi Lab, Alibaba Group；School of Future Technology, University of Chinese Academy of Sciences
- Baoqi Pei：Tongyi Lab, Alibaba Group
- Yong Jiang：Tsinghua University；Peng Cheng Laboratory
- Qing Li：Peng Cheng Laboratory
- Weigao Sun：Tongyi Lab, Alibaba Group
- Yiran Zhong：Tongyi Lab, Alibaba Group
- Steven Hoi：Tongyi Lab, Alibaba Group

## 📌 核心摘要

**问题与瓶颈：** 长期多会话智能体需要在数天或数月交互中记住说过的话、展示的图像、听到的音频和播放的视频，并在后续会话中引用、比较与更新事实。输入是多轮用户与助手对话与穿插的图像、音频片段和视频文件，输出是依赖跨会话证据链的答案，证据链平均跨越 3.39 个会话。现有记忆基准多为纯文本或仅覆盖图像，问题常可仅凭对话文本回答，总分将检索失败与生成失败混在一起，基于条目编号的检索评估无法比较改写合并后的记忆条目，也缺乏证据固定下从 128K 至 1M token 的可控扩展测试。

**核心思路与方法架构：** 与最接近的文本记忆基准相比，OmniMemBench 的增量是将全模态证据、抗泄漏构造与跨范式内容检索诊断放在同一可扩展框架内，其余问答与扩展逻辑保持可比。以一个角色为例，管线先从 10 个公开数据集中取用 6,987 个真实媒体并生成人物画像、事件图与会话骨架，再同时读取原始媒体与说明文字规划跨会话多跳证据链。在对话生成阶段，每份媒体区分三层信息，说明文字用于内部规划但永不写入对话，对话仅保留非感知上下文提示，而问题只能从原始媒体感知细节回答，从而阻断文本捷径。证据固定后注入无关干扰会话构成 128K、256K、512K 与 1M token 四档，并经一致性、接地性、泄漏过滤、唯一性与人工复核五阶段筛选，128K 层级保留 2,719 个问答。评测阶段记忆系统在无未来问题条件下逐会话更新记忆状态，问答时检索 K = 10 个条目再由问答模型生成答案，默认存储骨干为 Qwen3.5-35B-A3B，问答骨干为 Gemini-3-Flash，裁判为 GLM-5.2 且温度为 0，长上下文模型则直接拼接全部会话与媒体作答。

**关键实验与核心代价：** 在表 2 对应的 128K 基准设置下，以 GLM-5.2 为裁判对 103 个角色的 2,719 个问答计算 Overall 均值时，NaiveRAG 说明文字模式 Overall 为 0.606，高于最强记忆方法 AUGUSTUS 说明文字模式的 0.520。在同一设置下多跳分为 0.566 对 0.336，知识更新分为 0.419 对 0.254。在 Omni 长上下文轨道上，Gemini-3.1-Pro 总分为 0.750 并领先检索与记忆基线，但在单跳问题上 NaiveRAG 以 0.980 高于 Gemini-3.1-Pro 的 0.816。四种双模式方法中说明文字模式全面高于原始媒体模式，128K 至 1M token 扩展中 NaiveRAG 仅下降 0.017，而 AUGUSTUS 说明文字模式下降 0.033。代价上 NaiveRAG 每场景约 221 s 即取得管线最高分，而 AMem 共需 4,548 s 且总分仅 0.438，更高开销并未带来更高精度。

**适用边界与深读导览：** 上述结论成立于合成对话、固定证据与 GLM-5.2 裁判条件下，视频仅占媒体少部分，Omni 轨道仅覆盖 128K 且原生支持音频、图像与视频的模型，未验证真实长期交互与超过 1M token 的退化。文本捷径过滤依赖单一文本模型，可能误删可猜测但有效的问题，Gemini 生成对话可能带来模型家族偏好，附录已用 GPT-5.5 重建 10 个角色共 397 个问答检验排序稳定性。需深究双阶段形式化定义、线索覆盖率与条目相关率公式及消融与案例，可查阅下文方法概述与架构、实验结果与局限章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/jshmshijh/OmniMemBench> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/jshmsjh/OmniMemBench> — 链接可访问（HTTP 200）；许可证：cc-by-nc-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长程多模态记忆为何缺少可比的评测基准

长期多模态助手需要在数天乃至数月跨度内与同一用户持续交互，用户会穿插分享照片、语音留言与视频片段，并在后续会话中引用、比较或更新这些内容。系统既要留存文字约定，也要留存图像细节、声音特征与事件变化，还要能按时间推理与跟踪状态。已有评测多为纯文本，或仅覆盖单一视觉模态，且常用总分掩盖检索与生成各自的失误，难以定位信息在存、检、用哪一环节丢失。

原文用一张对照表把三处短板并置。纯文本的 MemoryAgentBench 、 LongMemEval 与 BEAM 在会话与证据追踪上各有取舍，但模态列均为 T 。LoCoMo 与 Mem-Gallery 引入图像，ATM-Bench 覆盖图像、视频与邮件，却缺失音频且不在多会话对话中验证。更关键的是多数工作未系统检验题目是否必须依赖媒体，多模态不可替代性一栏多为缺失或否定。下表完整呈现该对照，为后文设计提供起点。

| Benchmark | Modalities | #QAs | #Types | Sess. | Scaling | Evidence | MM Irr. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MemoryAgentBench (Hu et al., 2026) | T | 2,071 | 4 | ✓ | ✗ | ✗ | — |
| LongMemEval (Wu et al., 2025) | T | 500 | 7 | ✓ | ✓ | ✓ | — |
| BEAM (Tavakoli and others, 2025) | T | 2,000 | 10 | ✓ | ✓ | ✓ | — |
| ATM-Bench (Mei et al., 2026) | T+I+V | 1,038 | — | ✗ | ✗ | ✓ | ✗ |
| LoCoMo (Maharana et al., 2024) | T+I | 7,512 | 5 | ✓ | ✗ | ✓ | ✗ |
| Mem-Gallery (Bei et al., 2026) | T+I | 1,711 | 9 | ✓ | ✗ | ✓ | ✓ |
| Ours (128K) | T+I+A+V | 2,719 | 8 | ✓ | ✓ | ✓ | ✓ |
| Ours (all tiers) | T+I+A+V | 6,655 | 8 | ✓ | ✓ | ✓ | ✓ |

对照显示本基准在 128K 层包含 2,719 道题目，在全部四层共 6,655 道，模态覆盖 T + I + A + V ，会话、规模扩展、证据链与媒体不可替代性四项均为肯定，是表中唯一同时满足四项的对话式基准。这种完备性不是简单堆量，而是为后文固定证据、注入干扰并比较不同结构方法创造可比条件。下文先给出任务的形式化定义，再进入构建流程。

形式上，一位角色的历史记为会话集合，每会话含多轮用户与助手轮次，部分轮次附带图像、音频或视频文件。提问 q 附带参考答案与证据链，证据链指明回答所需的对话轮与媒体文件，平均跨越 3.39 个会话。非汇总题按 1 、 0.5 、 0 三档由裁判模型打分，汇总题按固定原子 nugget 的覆盖比例打分。总分是对全部有效回答的微平均，包含汇总题。下文的构建目标就是让这些证据可追踪且必须看媒体才能作答。

### 基准全貌与三种使用方式的统一比较

基准在 128K 层覆盖 103 个角色，共 4,106 个会话与 41,198 轮对话，平均每角色 39.9 个会话与 400.0 轮，其中 8,487 轮含媒体，占比 20.6% 。媒体中图像占 49.9% ，音频占 39.6% ，视频占 10.5% ，证据链平均 3.96 跳，跨 3.39 个会话，非汇总题中 95.6% 只涉及一个多模态文件。256K 至 1M 三层共用 51 个角色子集，每层 1,312 道题目，加上基础层合计 6,655 道，类型与模态分布与全集接近。

为理解六阶段构建与 3 路评测如何衔接，先看总体框架图。上半为从数据采集到质量审核的构建流程，下半为记忆、检索增强生成与长上下文 3 种使用方式共用同一套问答与检索评分。箭头走向即数据流向，左侧任务类型条与右侧评测轨道共同说明可比性来源。该图把上层构建与下层评测并置，便于对照证据从规划到打分的完整链路。

[![原论文 Figure 1：OmniMemBench construction pipeline and evaluation framework.](https://arxiv.org/html/2611.41580v1/OmniMemBench-Figure1.svg)](https://arxiv.org/html/2611.41580v1/OmniMemBench-Figure1.svg)

*论文图 1：构建六阶段与三路评测框架，记忆、检索与长上下文共用问答与检索评分（原论文 Figure 1）。*

图中上排 6 个方框依次为数据采集、场景规划、问答生成、对话生成、层级组装与质量保证，标注了 48.6% 的保留率与 128K 至 1M 四层。下排 3 路分别为逐会话写入记忆库、切块与向量索引后取前 K 条、直接拼接全部会话，分别对应记忆、检索增强生成与长上下文，最终都经同一问答模型生成回答，并接受问答分与线索覆盖率、条目相关度两项检索评分。这种同源输入与同裁判设计使跨结构比较成为可能。

记忆过程的形式化有助于区分存与用。记角色历史为 \( \mathcal{C} \) ，会话为 \( S_{i} \) ，媒体子集为 \( \mathcal{M}_{i} \) ，记忆状态为 \( \mathcal{K}_{i} \) ，映射为 \( \Phi \) 。该式把增量写入抽象为状态递推，查询前无法预知问题，系统必须在未知考题下决定保留何种细节。文本模式先把媒体转写为说明文字再存入，原生模式则保留媒体向量与文本并存，为后文两种索引方式埋下伏笔。

\[\mathcal{K}_{i}=\Phi(\mathcal{K}_{i-1},S_{i},\mathcal{M}_{i}),\]

该递推的直觉是记忆为有损压缩，输入是当前会话文本与媒体，输出是更新后的记忆库，极端下若全部丢弃则退化为仅用最近上下文，若全部保留则逼近长上下文输入。下游检索与生成都依赖该状态的质量，存储时省略的感知细节无法靠检索补偿。默认配置以 Qwen3.5-35B-A3B 为记忆构建模型，以 Gemini-3-Flash 为问答模型，每题取前 K = 10 条，裁判为温度 0 的 GLM-5.2 ，实验主要在 128K 层展开。

### 对话构建与防泄漏控制如何保证题目必须看媒体

构建从 10 个公开研究数据集取 6,987 个媒体文件，涵盖图像描述、音频理解、视频理解与跨模态问答，避免用生成媒体替代真实细节。每角色先生成画像、事件图谱与会话骨架，规划媒体在何时以何种事由自然出现，再围绕事件图谱构造跨会话、跨模态证据链，每题生成多候选并保留难度高且证据闭合的版本。

防泄漏是核心约束。每文件配三层信息，说明文字用于内部规划但永不写入对话，上下文提示仅交代分享时机而不描述内容，问题则追问说明文字中记录而对话未提的感知细节。助手被要求只确认收到而不描述画面、音色或动作，汇总题在对话完成后另行生成并配 6 至 10 个原子 nugget 。下图用具体例子展示多会话历史与可追踪问答的对应关系，左侧为会话流，右侧为多跳题，箭头标出依赖方向。

[![原论文 Figure 4：OmniMemBench data structure.](https://arxiv.org/html/2611.41580v1/figures/fig1.png)](https://arxiv.org/html/2611.41580v1/figures/fig1.png)

*论文图 4：多会话历史与证据可追踪问答示例，含干扰会话与八任务类型（原论文 Figure 4）。*

像素中左侧纵轴标出 S3 、 S12 、 S18 与 S25 4 个会话，S3 分享徒步照片并标为证据，S12 为文本跳，S18 为播客音频干扰项，S25 为影片分析视频证据，中间以约 8 个、 5 个、 6 个会话间隔示意。右侧问题比较影片开场石拱与徒步照片背景，答案确认两者同为曲线石拱桥，证据标为 3 跳、 3 会话、 2 模态。规模扩展靠注入干扰会话实现，证据会话固定，干扰会话沿用同一人设但被禁止提供答案，下表给出四层规模与证据占比。

| Tier | Characters | Avg Tokens | Evidence % | QAs |
| --- | --- | --- | --- | --- |
| 128K | 103 | 138K | 57.7% | 2,719 |
| 256K | 51 | 234K | 36.4% | 1,312 |
| 512K | 51 | 468K | 18.2% | 1,312 |
| 1M | 51 | 959K | 8.9% | 1,312 |

表中 128K 层用全量 103 个角色，平均 138K token ，证据占比 57.7% ，共 2,719 道题目，高三层各用 51 个角色子集，平均 token 为 234K 、 468K 与 959K ，证据占比降至 36.4% 、 18.2% 与 8.9% ，每层各 1,312 道题目。这种内容隔离的填充使同一证据在不同密度下被考查。质量审核五阶段从约 5,600 候选中筛出 2,719 道，保留率 48.6% ，另有约 70 处对话经人工修订。

### 基于内容的检索评分如何跨结构比较

基于编号的检索评分在改写式记忆中失效。检索增强生成返回文本块，可按编号对齐证据，而结构化记忆把多轮内容改写合并为新条目，编号已无法对应。为此原文提出基于内容的两项指标，直接由裁判判断语义是否出现。先看线索覆盖率，其目标是回答所需的全部线索中有多少被检索集合覆盖，记线索数为 \( H \) ，检索集合为 \( \mathcal{R}_{q} \) ，逐条判断语义覆盖。

\[\text{CC}(q)=\frac{1}{H}\sum_{h=1}^{H}\text{Judge}_{\text{cover}}(c_{h},\mathcal{R}_{q}),\]

该平均的直觉是召回，分子为被覆盖的线索数，分母为所需线索总数，取值在 0 至 1 之间，全覆盖为 1 ，全缺失为 0 ，部分覆盖取中间比例。极端下检索为空则为 0 ，检索冗余但缺关键线索仍得低分。下游问答高度依赖该值，覆盖不足则答案必然缺关键信息，检索更多条目通常提升该值但同时引入无关内容。

条目相关度从另一侧衡量精度，目标是检索到的条目中有多少与问题真正相关。记检索条目数为 \( |\mathcal{R}_{q}| \) ，每条记为 \( r_{k} \) ，参考线索集合为 \( \{c_{1},\ldots,c_{H}\} \) ，逐条判断是否与任一线索实质重叠，含糊的主题相似不计为相关。该值同样在 0 至 1 之间，全部相关为 1 ，全部无关为 0 。

\[\text{ER}(q)=\frac{1}{|\mathcal{R}_{q}|}\sum_{k=1}^{|\mathcal{R}_{q}|}\text{Judge}_{\text{rel}}(r_{k},q,\{c_{1},\ldots,c_{H}\}),\]

该比例的直觉是精度，分母随 K 增大而增大，分子未必同速增长，故取更多条目时常下降。极端下取 5 条可能精度高但覆盖不足，取 20 条覆盖上升而精度下滑。下游上高精度不保证答对，相关分析留待后文消融部分。人工验证显示线索判断 Cohen κ 为 0.753 ，条目判断为 0.787 ，问答三档加权 κ 达 0.902 ，支持裁判可用性。

### 主结果与全上下文轨道说明了什么代价与边界

评测默认在 128K 层展开，覆盖 103 个角色与 2,719 道题目，每题取 K = 10 条，记忆构建用 Qwen3.5-35B-A3B ，问答用 Gemini-3-Flash ，裁判为温度 0 的 GLM-5.2 。总分为包含汇总题的题目级微平均，缺失回答与无效裁判输出不计入分母。跨主干、跨深度与跨层比较均取各设置下均有有效结果的公共题集，层间比较限定在同一 51 个角色子集，保证分母固定而方法间分母可略有差异。

#### 流程内总体比较

下表完整列出 13 种配置在 8 种任务与总分上的表现，c 表说明文字模式，r 表原生媒体模式，总分含汇总题。重点看检索增强生成与最强记忆方法的差距，以及字幕与原生两种媒体处理方式的差异。表中 SH 为单跳，MH 为多跳，UPD 为知识更新，REF 为拒答，SUM 为汇总，便于定位精确查找与综合能力的分化。

| Method | Paradigm | SH | MH | TR | CR | ADV | REF | UPD | SUM | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NaiveRAGc | RAG | .976 | .566 | .536 | .670 | .939 | .488 | .419 | .210 | .606 |
| MM-RAGc | RAG | .971 | .559 | .548 | .675 | .937 | .439 | .428 | .202 | .603 |
| UniversalRAGc | RAG | .944 | .289 | .467 | .450 | .867 | .794 | .479 | .211 | .528 |
| AUGUSTUSc | Memory | .959 | .336 | .519 | .587 | .922 | .536 | .254 | .162 | .520 |
| MM-RAGr | RAG | .706 | .309 | .481 | .576 | .882 | .530 | .246 | .192 | .476 |
| UniversalRAGr | RAG | .722 | .243 | .437 | .438 | .808 | .797 | .370 | .201 | .466 |
| AUGUSTUSr | Memory | .723 | .294 | .468 | .539 | .852 | .620 | .228 | .153 | .464 |
| NeuralGraphc | Memory | .946 | .230 | .396 | .481 | .876 | .642 | .153 | .126 | .452 |
| AMemc | Memory | .751 | .225 | .404 | .550 | .886 | .539 | .169 | .158 | .438 |
| NeuralGraphr | Memory | .649 | .163 | .388 | .418 | .767 | .700 | .088 | .123 | .376 |
| Mem0c | Memory | .175 | .098 | .414 | .345 | .573 | .767 | .062 | .071 | .273 |
| Gen.Agentsc | Memory | .178 | .019 | .181 | .269 | .863 | .930 | .049 | .041 | .259 |
| SlidingWinc | Long-ctx | .078 | .010 | .128 | .176 | .761 | .958 | .015 | .025 | .210 |

NaiveRAG 得 0.606 ，超过最强记忆方法 AUGUSTUS 说明文字模式的 0.520 ，差距为 0.086 ，MultimodalRAG 说明文字模式以 0.603 紧随。两路领先检索方法在单跳上均超 0.97 ，最强记忆也达 0.959 ，但在多跳上为 0.566 对 0.336 ，知识更新上为 0.419 对 0.254 。只看单类会误导，仅保留最近 32K token 的滑动窗口在拒答上达 0.958 ，却在单跳仅 0.078 ，知识更新仅 0.015 。汇总最难，全部流程覆盖率均不超 0.211 。字幕模式在 4 个双模式方法中全面更高，提升为 0.057 、 0.127 、 0.063 与 0.076 ，单跳差距最大达 0.222 至 0.297 ，原生模式仅在拒答上偶有更高。

#### 全上下文轨道对照

同一数据也可直接拼接为长上下文输入，比较全上下文模型与流程方法的互补性。该轨道在 128K 层用满足视频数量限制的 57 个角色，共 1,453 道题目，全上下文模型接收原始媒体，流程对照用说明文字，裁判仍为 GLM-5.2 。下表给出 4 种长上下文模型与两种流程对照的八任务表现。

| Model / method | Paradigm | SH | MH | TR | CR | ADV | REF | UPD | SUM | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini-3.1-Pro | Long-ctx | .816 | .767 | .753 | .828 | .907 | .552 | .607 | .642 | .750 |
| Gemini-3-Flash | Long-ctx | .784 | .721 | .670 | .796 | .902 | .435 | .555 | .560 | .698 |
| Qwen3.5-Omni-Plus | Long-ctx | .698 | .329 | .469 | .611 | .644 | .342 | .229 | .506 | .473 |
| Qwen3.5-Omni-Flash | Long-ctx | .555 | .244 | .469 | .361 | .850 | .312 | .137 | .317 | .400 |
| NaiveRAGc | RAG | .980 | .576 | .523 | .680 | .945 | .481 | .310 | .205 | .594 |
| AUGUSTUSc | Memory | .968 | .344 | .513 | .553 | .934 | .597 | .187 | .152 | .511 |

Gemini-3.1-Pro 以 0.750 居首，超过 NaiveRAG 的 0.594 与 AUGUSTUS 的 0.511 ，优势集中在汇总 0.642 对 0.205 与知识更新 0.607 对 0.310 ，两者均需跨多会话整合。但在单跳上检索仍胜，NaiveRAG 为 0.980 ，AUGUSTUS 为 0.968 ，均高于 Gemini-3.1-Pro 的 0.816 。两款 Qwen 全上下文模型总体落后于 NaiveRAG ，说明仅有全量输入不保证更高分，定向检索在精确事实查找上依然有效。

### 检索数量、上下文增长与耗时如何塑造取舍

检索条数从 K = 5 增至 20 时，6 种配置的问答分均单调上升，但覆盖与精度走向相反。下图三面板分别展示问答分、线索覆盖率与条目相关度随 K 的变化，问答用各方法跨四档的公共题集，覆盖与精度用各档有效检索判断，便于观察取多与取准的分离。

[![原论文 Figure 2：Retrieval depth for six configurations.](https://arxiv.org/html/2611.41580v1/fig_k_sensitivity.svg)](https://arxiv.org/html/2611.41580v1/fig_k_sensitivity.svg)

*论文图 2：检索条数增至 20 时问答与覆盖上升而条目精度下降（原论文 Figure 2）。*

像素中左、中面板曲线总体上行，右面板总体下行。蓝色两条检索增强生成线在问答与覆盖上居顶，橙色 AUGUSTUS 说明文字线居中，绿色原生与 AMem 线居下，右面板中绿色 AMem 起点最高随后快速下滑，蓝色线终点最低约 0.19 。数值上 NaiveRAG 与 MultimodalRAG 说明文字模式从 K = 5 到 20 各增约 0.157 ，AUGUSTUS 说明文字模式增 0.057 ，多数增益发生在 K = 5 到 10 之间，故默认取 10 。跨 7 种配置，覆盖与问答分的 Spearman 相关为 0.821 ，精度与问答分仅 0.036 ，精确双侧置换检验 p 为 0.034 与 0.963 ，样本仅 7 个故为趋势而非定论。

#### 上下文增长与耗时

上下文从 128K 增至 1M 时，两路说明文字检索方法在每层均居首，NaiveRAG 仅降 0.017 ，MultimodalRAG 仅降 0.016 ，AUGUSTUS 说明文字模式降 0.033 ，Mem0 降 0.022 ，AUGUSTUS 原生模式几乎持平降 0.004 ，滑动窗口反升 0.030 但绝对值仍低。平稳不等于强，低位持平仍落后。耗时上记忆构建差异远大于问答差异，下表按场景给出 128K 层构建与问答秒数，总数独立四舍五入。

| Method | Mode | Store (s) | QA (s) | Total (s) |
| --- | --- | --- | --- | --- |
| AMem | caption | 4,380 | 168 | 4,548 |
| Mem0 | caption | 1,948 | 170 | 2,118 |
| AUGUSTUS | raw | 98 | 515 | 613 |
| AUGUSTUS | caption | 107 | 451 | 558 |
| UniversalRAG | raw | 38 | 414 | 452 |
| UniversalRAG | caption | 22 | 321 | 343 |
| MultimodalRAG | raw | 37 | 220 | 256 |
| NeuralGraph | raw | 43 | 208 | 251 |
| NaiveRAG | caption | 13 | 208 | 221 |
| Gen.Agents | caption | 55 | 152 | 206 |
| MultimodalRAG | caption | 13 | 175 | 187 |
| NeuralGraph | caption | 18 | 162 | 180 |
| SlidingWindow | caption | 0.1 | 85 | 85 |

表中 AMem 构建花 4,380 秒，问答花 168 秒，共 4,548 秒，Mem0 构建花 1,948 秒，问答花 170 秒，共 2,118 秒，NaiveRAG 构建仅 13 秒，问答花 208 秒，共 221 秒。更高花费未带来更高名次，AUGUSTUS 原生模式问答花 515 秒仍居中游。3 例定位不同环节，00071 字幕存下蓝调描述却丢雷鬼融合节奏与男声，00068 原生检索被混响规则条目挤掉所需音频，00037 所需图像已送达问答模型却把紫色旗杆误判为灰色。换 122B 构建模型变化仅 -0.016 至 +0.006 ，换 Pro 问答模型反而全面下降 0.008 至 0.099 。

### 结论成立的前提与复现核对清单

结论依赖合成对话与裁判抽样。对话与题目由 Gemini 系列生成，Gemini 系统评分最高，用 GPT-5.5 重建的 10 个角色、397 道题目仍保持长上下文领先、检索居中、结构化记忆随后与 Qwen 落后的排序，但模型家族偏好未被完全排除。问答验证用 650 条回答，人与人加权 κ 为 0.889 ，GLM 与人达 0.902 ，检索验证用 6,090 个线索判断与 10,133 个条目判断，κ 为 0.753 与 0.787 ，均为抽样而非全量。

#### 人工核验的分工与执行

问答打分由团队外 2 名标注人员独立完成，覆盖 7 类非汇总任务与 4 个系统的 650 条回答，人与人精确一致率为 92.6% ，皮尔逊相关为 0.913 。以人工为参照，GLM-5.2 加权 κ 为 0.902 ，精确一致率为 91.8% ，Kimi-K2.5 加权 κ 为 0.788 ，精确一致率为 83.4% 。488 条六裁判公共子集上人工给出 Gemini-3.1-Pro 0.773 、NaiveRAG 0.660 、AUGUSTUS 字幕版 0.641 与 AUGUSTUS 原生版 0.590 的排序，长上下文领先与字幕优于原生的相对关系保持不变。

汇总与检索采用不同标注单元单独报告。汇总验证用 50 道题目、4 个系统的 1,828 个要点判定，2 名标注人员精确一致率为 83.3% ，在双方一致的 1,523 个判定上 GLM-5.2 与人工标签一致率为 98.1% ，系统排序仍为 Gemini-3.1-Pro 领先、NaiveRAG 居中、两版 AUGUSTUS 靠后。检索验证由一名标注人员在 3 个方法、400 道题目上完成，形成 6,090 个线索二值判定与 10,133 个条目二值判定，κ 分别为 0.753 与 0.787 ，精确一致率为 87.7% 与 90.0% ，方法排序与自动评分一致。

#### 未验证边界与度量口径

未验证范围包括真实长期交互、1M 以上上下文与视频占比。视频仅占媒体 10.5% ，非汇总视频证据子集为 265 道，中位跳数为 5 跳，与音频、图像均值 4.95 跳、4.38 跳与 4.49 跳接近。词元核算上单条视频平均为 6,881 个词元，远高于音频 343 个词元与图像 485 个词元，在 128K 预算下多视频意味着少会话。全上下文轨道仅含可在 128K 接收音频、图像与视频的模型，VL 轨道把音频转写后用扩展参考答案打分，与 Omni 轨道不可直接比较。

泄漏过滤只用单个纯文本模型，可能误删文本可猜中但仍有效的题目。移除媒体后核心 5 类均值从 0.754 降至 0.122 ，四款纯文本模型仅为 0.122 至 0.208 ，其中 Gemini-3.1-Pro 纯文本为 0.122 ，Qwen3.7-Max 为 0.178 ，GPT-5.5 为 0.208 ，GLM-5.2 为 0.146 。拒答奖励缺证据时拒绝，汇总本就依赖对话文本，对抗奖励否定错误前提，故三者可从文本部分得分并被排除在核心均值外。生成器稳健性子集进一步给出 0.5698 、0.5284 、0.4666 、0.4285 与 0.2845 的对照，范式排序不变。

#### 复现核对与选型衔接

复现需核对三件事。数据与评测资源通过公开链接发布，含 Croissant 元数据、构建提示词、评测流程、泄漏过滤、裁判打分与对照实现。评分用温度 0 ，非汇总三档为 1 、0.5 、0 ，汇总为固定要点覆盖率，总分为题目级微平均，缺失不补零，跨主干、跨检索深度与跨层级比较用按角色、题目编号与题目序号匹配的公共题集。VL 轨道非汇总用扩展参考答案，汇总仍用固定要点。耗时依赖实现与硬件，原文未披露 GPU 或 TPU 型号与训练步数，本基准本身无模型训练阶段，仅为评测与流程实现。

选型上精确事实查找优先用简单检索，跨会话综合与知识更新优先考虑最强全上下文输入，字幕索引目前优于原生索引但会丢失细节，原生检索易被主题相似条目带偏，正确检索后仍可能误读。检索条数先取 10 ，更大构建模型未见一致增益，未来可探索紧凑索引加原始媒体回查与更强生成。若有试听页，可对照 00071 、00068 与 00037 的现象核对字幕缺失、检索错位与颜色误判是否在所用流程中复现，不臆测未听到的听感。

评分分工上，非汇总 7 类采用统一三档，1 分要求准确完整且无虚构，0.5 分对应主体正确但缺关键细节或混有次要偏差，0 分对应矛盾、虚构、极性错误或未作答。对抗类只有明确指出错误前提才算正确，含糊质疑后仍给编造答案不得满分。汇总类不设三档，改为对每道题固定配 6 至 10 条原子要点逐条判定覆盖与否，题目得分为覆盖比例，总分按题目数取微平均，缺失回答不计入分母。

防泄漏把同一媒体拆成 3 类信息分别使用。说明文字记录完整可感知细节，只供出题与对话规划内部使用，从不写入对话正文。对话中只保留非感知提示，例如交代分享时机与事由而不描述具体内容。题目追问提示中无法推出的感知细节，作答必须回到原始图像、音频或视频。汇总题在对话完成后另行编写，依据多会话内容提炼并配固定参考要点，因此部分内容可从文本恢复，口径与核心 5 类不同。

题目筛查从约 5,600 个候选开始，经一致性、落点、泄漏、唯一性与人工复核 5 轮后保留 2,719 道，保留率为 48.6% 。落点核对要求每跳真正落入生成对话且参考答案未被直说，泄漏过滤用纯文本模型试答并剔除可猜中项，唯一性排除多解题目。上下文扩展采用内容隔离的干扰会话填充，保留人物性格与表达习惯，但把事件图谱与题目设为禁用内容，只写无关事件。证据会话保持固定，证据占比从 57.7% 降至 8.9% ，四层合计 6,655 道题目。

检索诊断把内容而非编号作为依据。线索覆盖率统计每道题所需线索中有多少被检索集合覆盖，对应召回方向。条目相关率统计检索到的每条记忆中有多少与题目相关，对应精确方向。两者可同时用于切块检索与改写合并式记忆，因此能跨范式比较。实测中覆盖率与问答分数走向更一致，相关率高并不保证所需细节齐全，汇总仍需结合 00071 、00068 与 00037 的情形判断丢失发生在存储、检索还是作答。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与码率，媒体占比为图像 49.9% 、音频 39.6% 、视频 10.5% ，token 均值视频 6,881 、音频 343 、图像 485 ，上下文四层为 128K 至 1M ，默认每题取前 10 条
- **训练与评测数据**：无模型训练阶段，纯评测基准，128K 层用 103 个角色、 4,106 个会话、 41,198 轮对话与 2,719 道题目，高三层用 51 个角色子集每层 1,312 道共 6,655 道，媒体文件 6,987 个来自 10 个公开数据集
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量与训练耗时，无训练，推理耗时按场景计，NaiveRAG 共 221 秒，AMem 共 4,548 秒，绝对时间依赖实现与硬件
- **核心超参数与配置**：记忆构建用 Qwen3.5-35B-A3B ，问答用 Gemini-3-Flash ，裁判用温度 0 的 GLM-5.2 ，默认检索 K = 10 ，非汇总三档为 1 、 0.5 、 0 ，汇总用 6 至 10 个固定 nugget 计覆盖率
- **推理速度与部署开销**：128K 层每场景问答约 85 至 515 秒，存储 0.1 至 4,380 秒，NaiveRAG 总 221 秒，滑动窗口总 85 秒，1M 层存储约 4 倍至 14 倍增长，原文未给出 RTF 与显存
- **开源产物与协议状态**：论文给出代码链接与数据集链接，清单显示两链接本次可达，数据集含 Croissant 元数据与说明文档，代码含构建提示词、评测流程与对照实现
- **附录与补充材料要点**：附录给出形式化定义、构建细节、方法说明、评测提示词、人类验证、主干消融、深度与规模扩展、效率与分模态结果及三例失效分析，并说明合成偏差、家族偏好与泄漏过滤局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.41580v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从10个公开数据集取用6987个真实媒体并以三层信息隔离与五阶段筛选保留2719问答，抗泄漏设计扎实。

- 核心优势：提出内容级线索覆盖率与条目相关率并经650项人工标注验证，GLM与人工一致性达0.902与0.753和0.787。

- 核心优势：在128K层级对比13种管线配置与7个全上下文模型，并完成128K至1M固定证据扩展与K为5至20检索深度测试。

- 主要短板：对话均为合成且视频仅占10.5%，Omni轨道仅覆盖128K原生三模态模型，未验证真实长期交互与超1M退化。

- 主要短板：泄漏过滤依赖单一文本模型可能误删可猜测有效问题，去媒体后仍有0.122至0.208残余可答性且VL与Omni轨道不可直接比较。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
