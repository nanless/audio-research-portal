---
title: "Closing the Verification Loop: Self-Check Captioning for Long-Paragraph Detailed Audio Captioning"
date: 2026-11-30
draft: false
description: "针对长段落详尽音频描述中数据贫困与生成模式失效两类结构问题，论文提出自检描述统一框架并产出 LACap-50k 语料、层曲率监督微调与推理期裁决器，在 MMAU 达 68.3% 与 Omni-Cloze 音视频输入达 58.9% 的开源最优及 Gemini3.1-Pro 加自检提升 8.6 个百分点的证据下，代价是错误率从 2.99% 升至 4.66%、缺乏人工听测与预训练规模验证。"
tags: ["数据集", "SFT", "音视频", "音频字幕生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自检问答贯穿数据训练与推理的长段落音频描述"
paper_digest_original_title: "Closing the Verification Loop: Self-Check Captioning for Long-Paragraph Detailed Audio Captioning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2683"
paper_digest_workbench_source_sha256: "3491e2de7e2ef55e6464e95eafda393edf5aae0aaa90fc8ca7fba3dce342186d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2683/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2683.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频字幕生成"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长段落详尽音频描述中数据贫困与生成模式失效两类结构问题，论文提出自检描述统一框架并产出 LACap-50k 语料、层曲率监督微调与推理期裁决器，在 MMAU 达 68.3% 与 Omni-Cloze 音视频输入达 58.9% 的开源最优及 Gemini3.1-Pro 加自检提升 8.6 个百分点的证据下，代价是错误率从 2.99% 升至 4.66%、缺乏人工听测与预训练规模验证。"
paper_digest_reader_sections: [{"heading":"长段落详尽音频描述为何既缺数据又难生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"自检描述统一框架如何贯穿数据训练与推理","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"LACap-50k 如何用音频相减自检构造长文本语料","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"层曲率加权与音频依据裁决如何抑制幻觉","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"描述作为证据的问答与完形填空证明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"曲率加权与裁判更换试验揭示的增益来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"高成本语料与自动评测边界下的选用建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","Kling Team, Kuaishou Technology"],"name":"Fengji Ma"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","Kling Team, Kuaishou Technology"],"name":"Yan Rong"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Xu Li"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Chen Zhang"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Pengfei Wan"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Li Liu"}]
paper_digest_abstract_sha256: "3e6028966ae5cd1282ce1d437045ecf8506a3089844420dd702d4e552c590f13"
paper_digest_sidecars: {"citation.bib":{"sha256":"f37592f52af3a3fd5c2fe989abf00ad9f94b9742407ae3bb9c845548e7ef980c","url":"/audio-research-portal/client/papers/2026-11-30/conference-92bd9f4790822d1c85d116d9/citation.bib"},"citation.json":{"sha256":"99b9775a10de4de03a9d2ca19f70ebb7028137b633cc6001ca5c9286d9d3c376","url":"/audio-research-portal/client/papers/2026-11-30/conference-92bd9f4790822d1c85d116d9/citation.json"},"citation.ris":{"sha256":"50feb438c498746cddaab5e03dd8344ea512fc2b09c35d0c0d37d3d0c905ca2e","url":"/audio-research-portal/client/papers/2026-11-30/conference-92bd9f4790822d1c85d116d9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"681ccbe69efaa4e4d708d7d07f8c88cf0e355d69b7f1fe1cac458ff2aeb0304c","url":"/audio-research-portal/client/papers/2026-11-30/conference-92bd9f4790822d1c85d116d9/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2683"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2683"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2683"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2683/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2683.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bb82f8298edb52cfdc903e6cb4f46cc153a5afdb0d5d808eacf20b0c3e46319d"
paper_digest_api_reader_plan_sha256: "e60be4529d249ed420266e46325d13f4ae67eccd3449a3d9acb4952f05eef129"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d078f49d9c42c162004eada3c1ad73a27b356782f5c843c0053da2e8328b4a15"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f312f115e1de76ad71e57b45ea33f1dd796af38a74a0b2a5c27256980658af98"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2dd3cbe5d839b0c6b5a4f42b45b81ada54f04e3027a79f259f0a75de8d0d326d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "17d4d486bc59f9355f16d291f00419def4fa2643d5a86d39c1dfd5390ca89fb6"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"}]
paper_digest_primary_method: "SFT"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 自检问答贯穿数据训练与推理的长段落音频描述

> 英文题目：*Closing the Verification Loop: Self-Check Captioning for Long-Paragraph Detailed Audio Captioning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2683`
> DOI：`10.18653/v1/2026.emnlp-main.2683`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2683/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2683.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Fengji Ma：The Hong Kong University of Science and Technology (Guangzhou)；Kling Team, Kuaishou Technology
- Yan Rong：The Hong Kong University of Science and Technology (Guangzhou)；Kling Team, Kuaishou Technology
- Xu Li：Kling Team, Kuaishou Technology
- Chen Zhang：Kling Team, Kuaishou Technology
- Pengfei Wan：Kling Team, Kuaishou Technology
- Li Liu：The Hong Kong University of Science and Technology (Guangzhou)

## 📌 核心摘要

**问题与瓶颈：** 研究对象是覆盖 0 秒至 30 秒、30 秒至 60 秒与 60 秒以上三段的音视频片段，要求输出平均 491.51 词的连贯段落，同步记录声音事件、声学属性与逐字转写并与音频忠实对应。现有公开语料无法同时满足长片段、段落长度与转写核验，最强的细粒度语料平均仅 164.51 词，最长的蒸馏语料平均仅 47.18 词。生成侧瓶颈更为根本，Qwen2.5-Omni-3B / 7B 在 Omni-Cloze 上多项选择问答（multiple-choice question， MCQ）准确率为 67.0% / 75.0%，而完形填空生成仅 13.8% / 25.8%。在问题过滤后的音频依赖子集上，正确音频下 MCQ 为 54.5% / 59.3%，打乱音频后跌至 9.7% / 12.9%，两者相差 44.8 至 46.4 个百分点，排除通用格式与文本捷径解释。对幻觉词元的逐层探测显示其中间层语义熵持续高企而仅在最后 1 至 2 层骤降，即晚层语义熵坍缩，仅用末层概率无法捕捉。

**核心思路与方法架构：** 与仅用末层概率加权的在线监督微调相比，增量在于用中间层曲率证据决定哪些词元承担梯度，并以同一音频接地问答原语串起数据、训练与推理。沿单个样本看，系统先以 Gemini3.1-Pro 由完整音视频起草初稿，再对同一音轨以音频单模重新回答自生成的细粒度开放问题，此时视频与初稿均被隐去，从而剥离视觉偏差得到修订稿。训练分两阶段，先做标准交叉熵监督微调获得段落能力，再做层曲率监督微调（Layer-Curvature Supervised Fine-Tuning， LC-SFT），每步为每个输入构建 4 个候选，含 1 个金标与 3 个当前策略采样。组内优势由源自金标的 caption-only 问答准确率标准化得到，层曲率由最后 3 个 Thinker 层的已实现词元负对数似然二阶差求和并经指数抑制，探测复用冻结的最终层归一化与语言模型头并以停止梯度防止掩盖拐点。推理时 SCC-Verifier 对同一片段生成 4 个候选并由冻结外部文本模型拆为原子主张转写为五选项问题，再由 LC-SFT 后模型在纯音频下自答并取主张存活率最高者输出。

**关键实验与核心代价：** 评测采用标题即证据协议，冻结文本裁判仅读生成字幕回答基准问题，更高准确率（Accuracy）意味着字幕保留了推理所需音频事实。在 MMAU 准确率上 LC-SFT 后模型从 65.2% 变为 68.3%，高于 GPT-4o Audio 的 62.4% 并与 Gemini 2.5 Pro 的 70.0% 相差 1.7 个百分点。在 MMAR 上从 51.8% 变为 57.0%，为所列开源最高但低于 GPT-4o Audio 的 59.3%，在 MMSU 上从 60.6% 变为 62.4%，为开源最高并高于 GPT-4o Audio 的 56.4%。在 Omni-Cloze 音视频输入准确率上从 14.1% 变为 58.9%，高于最强开源 Omni-Captioner-7B 的 54.5%，超过 Gemini 2.5 Pro 的 44.1% 并低于 Gemini3.1-Pro 的 59.5%，而将数据与推理阶段自检封装于冻结 Gemini3.1-Pro 时从 59.5% 变为 68.1%，提升 8.6 个百分点且无需训练改动。消融显示响应级优势单独仅从 57.10% 变为 57.28%，词元级曲率单独从 57.10% 变为 58.59%，两者结合达 58.92%，曲率为主要收益。代价侧同样明确，加入音频自检后错误率从 2.99% 变为 4.66%，遗漏率从 37.48% 变为 27.27%，开放式 Clotho 上最佳块对比语言音频预训练（Best-Chunk Contrastive Language-Audio Pretraining， B-CLAP）分数从 0.460 变为 0.492，全程未报告人工听测，仅用文本裁判与完形准确率衡量。

**适用边界与深读导览：** 结论成立前提是后训练阶段的长段落精修与离线全文音视频输入，不覆盖预训练规模扩展、严格因果流式与实时延迟约束，作者明确承认同等质量扩展至预训练量级成本过高。方法依赖闭源 Gemini3.1-Pro 构造数据与外部文本模型构造问题，转写核验以 Qwen3-ASR-1.7B 为参照而非人工真值，非英语子集误差更高。论文中未提及代码仓库链接、模型权重获取方式与可试听演示页，深究二阶曲率隔离拐点的论证可查附录 C.1，完整梯度双轴解释见附录 C.2，47 类细分消融见附录表 10，评测与超参设置见附录 G 和附录 H。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长段落详尽音频描述为何既缺数据又难生成

#### 段落任务与七层覆盖

长段落详尽音频描述要求模型在同一段落中兼顾声音事件追踪，录制与感知属性刻画，以及口语内容的逐字转写，并保持与片段事实一致。现有音频视觉多模态大模型在短句理解上已有进展，但在长文本生成中常虚构声音事件，误判说话人性别等属性，破坏转写逐字保真度。论文以七层分析框架约束起草与核查，覆盖录制质量，响度音色，逐字内容，语言传统，交际意图，配器结构与离散事件声，使每一层描述都有对应重听问题。

数据贫困指同时满足长片段，长段落与转写可核查的公开语料缺失。对照显示，AudioCaps 平均时长 10.00 s 平均文本 9.03 个词，Clotho 平均时长 22.50 s 平均文本 11.00 个词，WavCaps 平均时长 67.59 s 平均文本 7.80 个词，Auto-ACD 平均文本 18.10 个词，融合音频集平均文本 47.18 个词，多专家集平均文本 164.51 个词且为六视角拼接，均无独立语音识别事后核查。新语料以 50,222 个片段，平均时长 61.12 s，平均文本 491.51 个词补足该空缺，并附多模态初稿与仅听音频修订终稿及问答对，便于段落训练与细粒度问答构造。

数据阶段执行强调证据剥离。同一 Gemini 模型先看完整音视频起草初稿，再针对细粒度声学细节生成开放问题，随后仅听以 16 kHz 单声道提取的完整音轨重答，刻意隐去视频帧与初稿文本，各核查轮次独立启动且温度为 0。终稿聚合轮综合重听答案修订初稿，使视觉推断残留被音频证据替代。该设计将同模型自检与减模态自检结合，既避免多模型分歧噪声，又缓解音视频联合输入带来的模态偏置。

#### 生成失效的对照证据

生成模式失效指瓶颈在自由生成而非单纯听觉感知。预训练 Qwen2.5-Omni-3B 与 Qwen2.5-Omni-7B 在 Omni-Cloze 上选择题形式分别达到 67.0% 与 75.0%，而完形生成仅为 13.8% 与 25.8%。在问题过滤后的音频依赖子集上，正确音频下选择题为 54.5% 与 59.3%，打乱音频后跌至 9.7% 与 12.9%，两者相差 44.8 至 46.4 个百分点，排除了题型差异与文本捷径解释，说明感知尚在而生成易脱离音频。

逐层探测进一步给出模型内部证据。幻觉词在中间层与深层保持较高语义熵，仅在最后两层突然塌缩，论文称之为深层语义熵塌缩。现有在线监督微调只用末层概率对策略采样加权，无法区分轨迹平滑下降的可信词与突变塌缩的幻觉词，因而在结构上对该信号失明。二阶曲率在等斜率轨迹上为零，仅在相邻层间出现折点时变大，经负指数映射为处于 0 至 1 之间的停梯度权重，平稳词接近 1 而塌缩词接近 0，从而把梯度集中于中间层可靠词元。

### 自检描述统一框架如何贯穿数据训练与推理

#### 验证原语与三件成果

自检描述把音频依据问答作为统一验证原语，贯穿描述生命周期的 3 个阶段。数据阶段由同一模型起草初稿并生成细粒度问题，再仅听音频重答，隐去视频与初稿以剥离视觉证据。训练阶段用描述文本选择题奖励衡量候选对已验证事实的保留度，推理阶段让已训练模型仅听音频回答各候选自身主张。3 段分工不同但检验逻辑一致，均以较强的识别能力约束自由生成。训练分两段衔接，第一段在 44,000 个片段上做常规交叉熵监督以获得段落能力，第二段在另 1,000 个片段上用当前策略每步新鲜采样做在线精修，初始化承接第一段而不回查旧策略。

该框架产出三件成果。长段落音频描述 50k 语料包含 50,222 个片段，平均 491.5 个词，子词词表 78.6k 个，覆盖信号到弗利事件声的七层分析维度，并附转写核查。层曲率监督微调是首个用中间层证据加权词元的在线监督微调方法，动机源于深层语义熵塌缩，响应组取 4 个候选即 1 个标准描述加 3 个在线采样，曲率抑制系数取 2，深层集合取最后 3 个思考层。推理期裁决器复用已训练模型自身做音频依据答题，在多个候选间选出主张存活率最高者，候选取 4 个即 1 个贪心加 3 个采样温度 0.8 的随机候选，核查题数随描述长度自然增减。

#### 训练奖励与评测口径

训练与评测在结构上保持一致。训练奖励由冻结外部文本模型离线把标准描述转为 20 至 30 道覆盖七层的五选项问题，训练时仅读候选文本作答，准确率即奖励，标准描述奖励接近 1。组内标准化得每候选优势值，高于均值者取正而低于均值者取负，分别对应极大似然与反似然梯度，标准描述几乎恒为组内最大而起锚定作用。曲率权重与优势值相乘，前者选组内可靠词元而后者选组间优质候选，两轴共同决定梯度落点。

评测则用冻结文本裁判仅读描述回答基准问题，或用完形选择题直接打分。分数越高说明描述越能代替原始音频支撑下游推理，这使优化目标与评价口径对齐，也便于把问答增益归因于描述保真度。为排除题型依赖，开放式对照在完整 Clotho 评测集上仅听音频自由生成，不给问题选项与重排，层曲率方案在五项指标上均高于常规监督。跨裁判对照冻结同一视听描述，仅更换文本裁判家族，增益依然保留，说明改进来自描述本身而非特定裁判偏好。

#### 分布形态与即插增益

诊断把失败定位为生成模式而非感知瓶颈。在问题过滤后的音频依赖子集上，正确音频与打乱音频的选择题准确率相差 44.8 至 46.4 个百分点，幻觉词元在中深层保持高不确定性而在最后两层骤降。在三项描述即证据问答上，分数从 65.2% 升至 68.3%，从 51.8% 升至 57.0%，从 60.6% 升至 62.4%，在完形基准视听输入下从 14.1% 升至 58.9%，均居所列开源模型首位。

语料刻意覆盖短中长片段，其中 0 至 30 秒占 31.23%，30 至 60 秒占 29.96%，60 秒以上占 38.81%，每档描述长度分布峰值随片段变长单调增长，从 0 至 30 秒档约 320 个词移至 120 秒以上档约 700 个词。平均长度比最强的多专家拼接语料长约 3 倍，比大语言模型蒸馏语料长约一个量级，且是所列语料中唯一附事后转写核查者。转写核查在 10,975 个多话语描述的 36,809 个片段上微平均字符错率 6.23% 而词错率 9.21%，非语音事件另有 1000 例级核查，合格主张占 94.60%。3 段既可联合使用，也可作为即插模块单独作用于冻结基座，论文在 Gemini3.1-Pro 上仅启用数据与推理两段就从 59.5% 提升至 68.1%，增益 8.6 个百分点。

### LACap-50k 如何用音频相减自检构造长文本语料

数据阶段从 ASID-1M 按音频类型，时长与事件覆盖抽取 50,222 个源视频，全程用 Gemini3.1-Pro 以温度 0 生成与核查，称为自模型自检。首轮输入完整音视频生成初稿，后续每轮仅输入 16 kHz 单声道波形与一道针对细粒度声学细节的开放问题，隐去视频与初稿，称为音频相减自检。聚合轮综合听辨答案修订初稿，覆盖信号，感知，语义，文化，语用，音乐学与拟音事件声七层，每层再分 3 个子类。

为检验逐字转写是否保真，论文对 10,975 个语音密集描述中的 36,809 个显式引文片段，用 Qwen3-ASR-1.7B 转写整片段并做最小编辑距离局部对齐，分别统计微平均与宏平均字符错误率与词错误率。下表列出英语，非英语与总体四项指标，可直接比较长短片段权重差异与语种差异，阅读时注意微平均按长度加权而宏平均按片段平均。

| Subset | Micro Macro Micro Macro CER | Micro Macro Micro Macro CER | Micro Macro Micro Macro WER | Micro Macro Micro Macro WER |
| --- | --- | --- | --- | --- |
| English | 5.58 | 7.41 | 8.60 | 10.86 |
| Non-English | 9.31 | 11.62 | 10.20 | 13.88 |
| All | 6.23 | 8.32 | 9.21 | 11.51 |

表中总体微平均字符错误率为 6.23%，词错误率为 9.21%，宏平均分别为 8.32% 与 11.51%，英语子集明显优于非英语子集，宏平均高于微平均说明短片段误差更集中，另有 87.69% 片段字符错误率低于 0.2。下图从时长分布，热词，分类体系与长度密度 4 个视角展示语料全貌，请先看左上时长环的 5 段占比，再看中部热词大小，最后看右下 4 条长度曲线的峰值移动。

[![原论文 Figure 2：LACap-50k overview. Top: clip-duration distribution and hot-word clouds for acoustic attributes…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c9e75a2c83dc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c9e75a2c83dc/figure-1.png)

*论文图 1：LACap-50k 全貌：时长分布、属性与事件热词、七层分类体系与描述长度随片段变长右移（原论文 Figure 2）。*

像素显示左上圆环 0 至 30 s 占 31.23%，30 至 60 s 占 29.96%，60 至 90 s 占 12.67%，90 至 120 s 占 16.21%，120 s 以上占 9.94%，合计 100.01% 为舍入差异。中部热词以 dry 与 sharp 与 high-pitched 与 close-miked 等大字凸显感知属性，右侧以 kick drum 与 silence 与 male speech 等大字凸显事件。右下核密度 4 条曲线峰值从约 320 移向约 700，证实描述随片段变长而变长。另对 1,000 个描述的 3,985 条非语音主张，用 OpenFLAM 核查得 94.60% 被佐证，仅 3.79% 未被佐证。

### 层曲率加权与音频依据裁决如何抑制幻觉

#### 两阶段训练与文本奖励

设策略为音频视觉语言模型的自回归分布，基座为 Qwen2.5-Omni-7B，训练分两个阶段。第一阶段在 44,000 个片段上做标准交叉熵监督微调，获得段落生成能力。第二阶段从第一阶段检查点出发，在另 1,000 个不重叠片段上用当前策略每步新鲜采样的候选组做层曲率监督微调，采样组含一个标准描述加 3 个在线采样，组大小 \(K\) 为 4。两阶段共享学习率 0.000001 余弦调度，预热比 0.03，单设备批量 1 累积 2，训练 1 轮，最大序列 32,768 词元。每片段按 0.2 帧每秒取 2 至 32 帧，音频输出头关闭只产文本。

每个候选的奖励来自描述文本选择题。离线由冻结外部文本模型把标准描述转为 20 至 30 道覆盖七层的五选项问题，训练时仅读候选文本作答，准确率记为奖励，标准描述奖励接近 1。组内标准化得优势值，高于均值者为正，低于均值者为负并产生远离梯度，标准描述几乎恒为组内最大，起锚定作用。该协议迫使候选保留标准描述已验证的音频事实，而非追逐风格相似，因而直接对应后文以描述为证据的评测逻辑。

#### 曲率加权与推理仲裁

词级可靠性来自免参数早退探针，复用末层归一化与词头计算各深层对真实词元的负对数似然轨迹。可信词轨迹平滑下降，幻觉词在中深层保持高位而在最后两层骤降。对轨迹做平滑二阶差分求和得曲率，平滑轨迹曲率为零而折点处大，再经负指数与停止梯度得 0 至 1 之间的乘性权重，抑制系数为 2，取最后 3 个思考层。停止梯度防止模型靠重塑中间表示掩盖折点，一阶差分无法区分平滑下降与突变，易误伤常见词。

组损失为优势加权的词权重平均对数概率之和，优势挑选候选，权重挑选词元，合力把梯度集中于高奖励候选的可信词元。高于均值候选产生趋近梯度，低于均值候选产生远离梯度，而曲率权重接近 1 的平滑词元承载梯度，接近 0 的折点词元被抑制。二轴分工使已验证事实的保留与幻觉词元的压制同时发生，曲率单独贡献大于优势单独贡献，两者叠加最优。

推理期裁决器对每片段生成 4 个候选，一个贪心加 3 个温度为 0.8 采样，由外部模型为每个候选抽取数量不定的原子主张转成选择题，再由已训练模型仅听音频作答，存活率最高者输出。候选越长可抽取的主张越多，得分粒度越细。训练用文本裁判保事实保留，推理用音频听辨保主张接地，两者互补，共同完成数据阶段音频相减自检在训练与推理的延伸。

### 描述作为证据的问答与完形填空证明了什么

评测采用描述作为证据的协议。描述器为每片段生成详尽描述，冻结文本裁判 Qwen3.6-27B 仅读描述回答 MMAU 与 MMAR 与 MMSU 问题，准确率越高说明描述保留的细粒度声学事实越多。Omni-Cloze 则用完形选择题直接打分，以未给出选项区分遗漏与幻觉。该协议与训练奖励结构一致，使优化的事实保留能力直接接受检验，输入分为音视频与仅音频两种。

下表汇总三项问答基准的准确率，对比专有模型与开源模型的基线及本工作基于 Qwen2.5-Omni-7B 的结果，可重点看开源分组内排序与和 Gemini2.5-Pro 的差距。缺失值以横线表示，不参与排序，阅读时需注意 MMSU 部分开源行缺失，比较应在可比行内进行。

| Model | MMAU | MMAR | MMSU |
| --- | --- | --- | --- |
| Proprietary Models |  |  |  |
| GPT-4o Audio | 62.4 | 59.3 | 56.4 |
| Gemini 2.0 Flash | 58.6 | 50.6 | 51.0 |
| Gemini 2.5 Flash | 65.6 | 58.2 | 58.1 |
| Gemini 2.5 Pro | 70.0 | 64.1 | – |
| Open-Source Models |  |  |  |
| SALMONN-13B | 58.4 | 42.5 | – |
| MiDashengLM-7B | 59.4 | 50.7 | – |
| Qwen2-Audio-7B | 63.3 | 44.2 | 53.3 |
| Qwen2.5-Omni-7B | 65.2 | 51.8 | 60.6 |
| Ours | 68.3 | 57.0 | 62.4 |

表中本工作在 MMAU 达到 68.3%，较基座 65.2% 提升 3.1 个百分点，在 MMAR 达到 57.0% 提升 5.2 个百分点，在 MMSU 达到 62.4% 提升 1.8 个百分点，均为展示的开源行中最高，并超越 GPT-4o Audio，与 Gemini2.5-Pro 在 MMAU 相差 1.7 个百分点。下表转入 Omni-Cloze 音视频输入的直接描述质量对比，同样保留专有与开源基线，可看开源最优是否成立。

| Model | Accuracy (%) ↑ |
| --- | --- |
| Proprietary Models |  |
| Gemini 2.0 Flash | 31.7 |
| Gemini 2.5 Flash | 36.2 |
| Gemini 2.5 Pro | 44.1 |
| Gemini3.1-Pro | 59.5 |
| Gemini3.1-Pro (with SCC) | 68.1 |
| Open-Source Models |  |
| video-SALMONN-13B | 2.3 |
| videoLLaMA 2-7B | 4.3 |
| Qwen2.5-Omni-7B | 14.1 |
| video-SALMONN 2-7B | 40.3 |
| Omni-Captioner-7B | 54.5 |
| Ours | 58.9 |

表中本工作达到 58.9%，较基座 14.1% 提升 44.8 个百分点，较最强开源 Omni-Captioner-7B 的 54.5% 高 4.4 个百分点，超越 Gemini2.5-Pro 的 44.1%，落后 Gemini3.1-Pro 的 59.5% 约 0.6 个百分点，而该模型加自检后达到 68.1%。下表进一步拆解 Gemini3.1-Pro 3 种输入下正确，遗漏与错误占比，以看自检的收益与代价，净分定义为正确减错误。

| Setting | Correct↑ | Missing↓ | Wrong↓ | Net↑ |
| --- | --- | --- | --- | --- |
| Audio-visual input | 59.54 | 37.48 | 2.99 | 56.55 |
| Audio-only input | 64.08 | 32.52 | 3.40 | 60.69 |
| AV + audio-only self-check | 68.06 | 27.27 | 4.66 | 63.40 |

表中音视频加音频自检达到正确率 68.06%，遗漏率 27.27%，净分 63.40%，均为三行最好，但错误率从 2.99% 升至 4.66%，说明自检在找回遗漏的同时引入少量新幻觉。纯音频输入正确率 64.08% 高于音视频 59.54%，提示视频有时引入视觉偏置。附录纯音频下本工作达到 59.3%，仍为开源最高但落后 Gemini3.1-Pro 的 64.1%，差距与主表一致。

### 曲率加权与裁判更换试验揭示的增益来源

为分离框架贡献，论文做两类对照。一是训练目标的二维消融，在第一阶段基线 57.10% 上分别只加响应级优势，只加词级曲率，以及两者全加。二是验证格式外泛化，包括无问题的 Clotho 自由生成与更换文本裁判，另在统一纯音频协议下对比 Qwen3-Omni 3 个变体，以检验增益是否依赖特定题型或裁判家族。

下表为 Clotho 完整评测集 1,045 个片段的音频自由生成结果，生成限 512 词元且无任何问题或重排，指标均为越高越好，可看曲率加权是否超越题型本身。最佳块与平均块分别取语义块最高分与均值，另有对齐与流畅指标共同约束，需整体比较而非单看一列。

| Model | B-CLAP | M-CLAP | R-F1 | SBERT | FENSE |
| --- | --- | --- | --- | --- | --- |
| SFT | 0.460 | 0.283 | 0.607 | 0.413 | 0.401 |
| LC-SFT | 0.492 | 0.311 | 0.612 | 0.436 | 0.433 |

表中层曲率微调五项全升，最佳块对比语言音频预训练从 0.460 升至 0.492，平均块从 0.283 升至 0.311，流畅增强指标从 0.401 升至 0.433，证明增益不限于选择题格式。下表固定音视频描述仅更换裁判，对比 Qwen3.6-27B 与 Gemini3.1-Pro 下的排序是否稳定，生成端完全冻结而仅改变打分端。

| Captioner | Qwen3.6-27B | Gemini3.1-Pro |
| --- | --- | --- |
| Qwen2.5-Omni-7B | 14.13 | 16.34 |
| SFT | 57.10 | 59.51 |
| LC-SFT | 58.92 | 61.70 |

表中基座在 2 位裁判下为 14.13% 与 16.34%，标准微调为 57.10% 与 59.51%，层曲率微调为 58.92% 与 61.70%，分别领先 1.82 与 2.19 个百分点，说明增益跨裁判家族成立。二维消融中单加优势仅至 57.28%，单加曲率至 58.59%，全加至 58.92%，曲率在 47 个类别中 17 类占优且在 23 类语音叙述类上叠加，统一纯音频协议下本工作三项 59.3% 与 57.0% 与 68.3% 均高于 3 个变体。

### 高成本语料与自动评测边界下的选用建议

#### 语料边界与统计稳健性

LACap-50k 定位为高质量后训练语料，提供 50,222 个精校片段足以支撑监督微调与在线细化，但作者明确指出预训练所需规模要大数个量级，自检流程逐轮调用大模型并做音频重听，成本过高而未向预训练扩展。这一边界意味着长文本能力的上限仍受基座与数据量约束，复用时不应期待单靠后训练解决预训练缺失，选型时需先确认基座已具备段落生成底座。

评测依赖冻结文本裁判与对比语言音频预训练及句子相似度等神经代理指标，未报告人工听测的平均意见分或成对偏好，也未给出多次种子的方差与置信区间。单一种子 42 的结果无法判断小幅领先的统计稳健性，非英语转写误差 9.31% 字符错误率高于英语 5.58%，音乐类准确率仅 40% 左右，提示薄弱领域未被平均分掩盖，阅读时应分语言与分类型看待总分。

#### 复现要点与工程取舍

复现需注意两个阶段数据不重叠，第一阶段 44,000 个片段与第二阶段 1,000 个片段划分固定，视频按 0.2 帧每秒取 2 至 32 帧，视频词元预算 64 至 128，图像词元预算 4 至 512，音频头关闭只输出文本。两阶段共享优化配置，在 8 卡上以混合精度与梯度检查点完成，最大序列 32,768 词元。原文声称将以宽松许可发布语料初稿修订稿与问答对，但本次未收到经校验可达的资源链接，代码权重与运行脚本的公开状态原文未披露可验证信息。

开放式生成对照进一步支撑增益来自保真度而非题型适配。在完整 Clotho 评测集上音频自由生成无问题与选项干预，层曲率微调五项指标均高于标准微调，最优块得分从 0.460 升至 0.492，流畅增强得分从 0.401 升至 0.433。固定视听描述仅换裁判时仍领先，在两种裁判下分别高 1.82 与 2.19 个百分点。自检使正确率从 59.54% 升至 68.06%，遗漏从 37.48% 降至 27.27%，错误从 2.99% 微升至 4.66%，净分同步走高。

工程上若目标是长段落可替代音频的证据能力，可优先采用层曲率微调加 4 个候选音频仲裁的完整组合，若算力有限可仅用数据与推理自检包装冻结强基座，仍有约 8.6 个百分点增益。试听时可对照自检前后遗漏下降与错误微升的权衡，重点听转写逐字保真与非语音事件是否被视频细节带偏，再决定是否接受错误率小幅上升，薄弱类型建议单独抽检。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：核验用音频为 16 kHz 单声道 WAV 波形，事件定位用 48 kHz 单声道按 10 s 窗与 5 s 步长处理，视频按 0.2 帧每秒取 2 至 32 帧，原文未披露训练采样率与码率
- **训练与评测数据**：LACap-50k 共 50,222 个片段平均时长 61.12 s 平均描述 491.5 个词，第一阶段用 44,000 个片段做标准监督微调，第二阶段用另 1,000 个片段做在线细化，评测用 MMAU 与 MMAR 与 MMSU 及 Omni-Cloze 与 Clotho 1,045 个片段划分
- **算力与训练耗时**：Swift 框架结合 DeepSpeed ZeRO-3 在 8 张 GPU 上以 bf16 混合精度与梯度检查点训练，随机种子为 42，原文未披露 GPU 型号与训练耗时
- **核心超参数与配置**：学习率 1×10-6 余弦调度预热比 0.03，单设备批量 1 累积 2，训练 1 轮，最大序列 32,768 词元，响应组 K 为 4，曲率抑制系数为 2，取最后 3 个思考层，推理候选 M 为 4 温度为 0.8
- **推理速度与部署开销**：推理对每片段生成 4 个候选并对每个候选抽取数量不定的原子主张做音频依据选择题打分取最高者，原文未披露延迟与吞吐与显存开销
- **开源产物与协议状态**：原文声称将以宽松许可发布 LACap-50k 及配套初稿与问答对，本次未收到经校验可达的资源链接，代码权重与数据可用性原文未披露可验证信息
- **附录与补充材料要点**：附录给出七层分类定义与词汇证据，构造与转写及事件定位协议，曲率二阶理由与梯度推导，训练与评测细节，纯音频结果与 47 类消融及裁判更换对照

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.3/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2683`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2683/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2683.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2683`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出晚层语义熵坍缩诊断与最后3层NLL二阶曲率加权，以指数抑制突变词元并给出完整梯度双轴解释。

- 核心优势：发布50222片段平均491.5词的LACap-50k长段落语料，附带成对初稿终稿与音频验证问答及转写与事件接地审计。

- 核心优势：在MMAU、MMSU超越GPT-4o Audio并在多项公开基准取得开源最高，冻结Gemini3.1-Pro封装自检即插提升8.6个百分点且跨裁判保持。

- 主要短板：全程依赖冻结文本裁判与完形准确率而无人工听测对照，且训练奖励与评测标题即证据协议结构相同存在格式亲和高估风险，自检还将错误率从2.99%推高至4.66%。

- 主要短板：优化器型号、硬件型号与时长及组内标准化小常数等关键训练配置未在正文与附录披露，影响精确复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
