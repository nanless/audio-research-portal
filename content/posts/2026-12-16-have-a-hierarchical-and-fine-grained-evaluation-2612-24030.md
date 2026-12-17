---
title: "HAVE: A Hierarchical and Fine-Grained Evaluation Framework for Text-to-Audio-Visual Generation"
date: 2026-12-16
draft: false
tags: [音视频生成, 评测协议, 基准测试, 主观评测]
categories: [论文速递]
description: "针对单一总分无法定位声画失效的问题，HAVE 以 25 个维度的专用评估器加样本自适应路由实现诊断，验证集上多数维度与专家排序高度一致，自适应选择以约 22 秒与 0.017 美元的单样本成本接近人工挑选的覆盖效果。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24030"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "HAVE 面向文本到音视频生成的分层细粒度评估框架"
paper_digest_original_title: "HAVE: A Hierarchical and Fine-Grained Evaluation Framework for Text-to-Audio-Visual Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24030v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24030v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24030v1.pdf"
paper_digest_version_manifest_sha256: "e1e6b48314c7e8c305b5ad56a038be7cc7a6749e7be764ab534400ad6d856297"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单一总分无法定位声画失效的问题，HAVE 以 25 个维度的专用评估器加样本自适应路由实现诊断，验证集上多数维度与专家排序高度一致，自适应选择以约 22 秒与 0.017 美元的单样本成本接近人工挑选的覆盖效果。"
paper_digest_reader_sections: [{"heading":"文本到音视频生成为何难以用单一分数评价","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"HAVE 全流程与 25 个维度的分层总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"专用评估器如何度量声画两路信号","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"专家校准与样本自适应智能体的执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"校准一致性、九模型横向对比与选择效率","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Chunnan Shang"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Xue Yang"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Wenjie Zhou"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yuanyang Li"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Jianshan Zhao"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Pengfei Zhang"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"En Lin"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Haijun Li"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Longyue Wang"},{"affiliations":["Alibaba Group, Hangzhou, China"],"name":"Weihua Luo"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Gaoang Wang"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Hongwei Wang"}]
paper_digest_abstract_sha256: "14150abc68a7b9c0c051e694bb295b99d4abdbdef69a6a250f94edc3be7a24cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"83d198742a90e2fb88b9209fc37791ad33e0fb516830557bcf830a8d62d588fc","url":"/audio-research-portal/client/papers/2026-12-16/2612-24030/citation.bib"},"citation.json":{"sha256":"54973f08a5e85d970227e54fbd0122a2becead0b57c1eac2a8c38f494c8eeb8a","url":"/audio-research-portal/client/papers/2026-12-16/2612-24030/citation.json"},"citation.ris":{"sha256":"ccfaa312d26f3353aa66701a353548939b2d12e4e728db8c3dc1220e7c28406f","url":"/audio-research-portal/client/papers/2026-12-16/2612-24030/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aad738b90afda7365ddcf5461f16a575f248355e8099002bda4dc96d1dfda7d0","url":"/audio-research-portal/client/papers/2026-12-16/2612-24030/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8278afe0a0f806d782d6b70f58c96007a592e151d822f8211386f0451cfc1406"
paper_digest_api_reader_plan_sha256: "dc47023250481ac872b18dc9bae90ec1311acbfa7815c7550a69501c37fdd42f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7f53448e0c165b087875309baa3737add7244babc61bab6d5bedd81e1c759c80"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "da7daa92db3f8dc20b46fdf41d8d5ff95e70ae6ed5c6f2b9eefe0d640fc6ca5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0c9c1b729f65bcde21d264e120823f99207b939e83d362b16ebe80f258204c35"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aa5e15e6e15724c7f17034f075b6d670dfe30a1952a92c2529c4c7d26ad6bff0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 HAVE 面向文本到音视频生成的分层细粒度评估框架

> 英文题目：*[HAVE: A Hierarchical and Fine-Grained Evaluation Framework for Text-to-Audio-Visual Generation](https://arxiv.org/abs/2612.24030v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 6.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Chunnan Shang：Zhejiang University, Hangzhou, China
- Xue Yang：Alibaba Group, Hangzhou, China
- Wenjie Zhou：Alibaba Group, Hangzhou, China
- Yuanyang Li：Zhejiang University, Hangzhou, China
- Jianshan Zhao：Alibaba Group, Hangzhou, China
- Pengfei Zhang：Alibaba Group, Hangzhou, China
- En Lin：Alibaba Group, Hangzhou, China
- Haijun Li：Alibaba Group, Hangzhou, China
- Longyue Wang：Alibaba Group, Hangzhou, China
- Weihua Luo：Alibaba Group, Hangzhou, China
- Gaoang Wang：Zhejiang University, Hangzhou, China
- Hongwei Wang：Zhejiang University, Hangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 文本到音频视频生成（T2AV）要求同时生成高质量视频与时间同步音频，并在语义、感知、时间与合理性上保持跨模态对应，同时忠实于文本或文本加图像条件。现有评估分为场景专用协议与通用多维方法两路，前者覆盖多说话人对话、物理接地生成与音乐舞蹈而缺乏开放域覆盖，后者把音频视频一致性等宽口径判据近似为单一时间同步等代理指标，将空间、动作、主体与合理性等不同失效源混为一谈，难以定位能力短板，且对基准外新样本缺少自动选择适用评估器的机制。

**核心思路与方法架构：** HAVE 把能力组织为视频质量、音频质量、音频视频一致性与条件一致性 4 个域下 25 个可测维度，每维配专用评估器，评估器为任务专用模型或基于多模态大语言模型的打分器。视频质量沿用 MUSIQ 与 LAION 美学预测器等思路，音频质量区分声学感知与认知感知，音频视频一致性再分为语义、感知、时间与合理性，条件一致性覆盖文本视频、文本音频、文本音视频与文本视频风格。样本自适应智能体以零样本方式运行，无需微调、奖励信号或上下文演示，经内容识别、维度选择、评估器执行与结果汇总四步完成，其中识别用 Qwen3-Omni 输出字幕与结构标签，选择用文本模型 Qwen3.5-Plus 对照 25 维定义与适用规则确定调用集合，最终汇总为诊断报告。

**关键实验与核心代价：** 基准经人工定义、模型辅助与人工过滤构建 200 个实例，专家对其中 140 个提示的 9 模型输出按适用维度以 0 到 4 五级打分。在 140 个提示评测集上无模型通吃四域，Seedance 2 在 6 个细粒度维度居首而数量最多。在保持集上除唇同步外所列评估器 SRCC 为 0.6279 到 0.9101，成对排序准确率为 0.6740 到 0.9119，唇同步为 0.5001 而成对准确率为 0.6670，仍高于原生 SyncNet 的 0.4750，属明确报告的负结果。本工作为免训练诊断型评估，无模型训练开销，主体代价为推理侧多轮调用与模型匹配，如声学丰满度取 K = 3 轮平均归一到 [0, 1]，文本音频一致性对 48 kHz 单声道按窗口 5.0 s 与步长 2.5 s 滑动匹配。智能体维度选择精确率为 0.778，召回率为 0.932，F1 为 0.848，单样本约 22 s 与 0.017 美元，低于人工标注的约 600 s 与 0.88 美元，精确率损失对应为保覆盖而容忍过选的设计。

**适用边界与深读导览：** 结论成立依赖于在 60 个提示子集上冻结评估器流程、权重、阈值与归一化，并在 80 个提示子集上验证排序一致性，但正文另一处称在排除校准的 140 个提示上评测模型，在 200 总量下与 60 加 80 等于 140 标注的表述存在字面重叠，原文未解释去重关系。开放域泛化仍受底层专用模型与大模型主干能力限制，闭源模型经官方托管平台生成而本地可部署模型保留原有推理接口，统一用同一评估管线评分。值得对照的是细粒度剖面如何揭示聚合分掩盖的互补优势，以及风格一致性窄带波动下该维区分度是否成立。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/scn-00/HAVE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本到音视频生成为何难以用单一分数评价

文本到音视频生成的输入是一段文字提示词，个别样本还会附带一张图像条件，输出则是一段同时包含画面与声音的视频。合格样本须在视频质量与音频质量两个模态内各自成立，在节奏、语义、感知与合理性上实现跨模态对应，还须忠实于提示词限定的主体、动作、场景与时间区间。与纯视频生成相比，声音引入了口型与音素、动作与音效、距离与响度、氛围与混响等多重耦合，任何一路短板都会破坏整体观感。时间对应要求事件边界落在提示词给定的区间内，语义对应要求动作类型与发声对象在因果上成立，感知对应要求响度随距离变化并与画面氛围相称。

现有评估大体沿两条路线展开。一条是面向特定场景的专用协议，例如多人对话、物理常识与音乐舞蹈共生，诊断深入但覆盖面窄，难以迁移到开放域。另一条是通用多维评估，例如结合专用模型与多模态大语言模型判断的混合套件，常用跨模态语义相似度与时间同步概率代表音视频一致性。这类宽口径代理指标把空间一致、动作一致、主体一致与合理性压缩为一个数值，无法指出具体是哪一种能力失效。例如仅用时间同步概率衡量一致性，会把空间远近、因果颠倒与氛围冲突全部忽略，难以回答哪一路需要优先修复。

#### 从宽口径代理到分维诊断

HAVE 把评估拆为 4 个领域之下的 25 个显式维度，覆盖视频质量、音频质量、音视频一致性与条件一致性，每个维度配备一个专用评估器。视频质量关注帧内清晰度与审美以及帧间背景、身份与着装稳定，音频质量区分声学感知的稳定、纯净与丰满以及认知感知的自然与清晰，音视频一致性进一步细分为语义、感知、时间与合理性，条件一致性考察文本与视频、音频、音视频联合事件及风格的对应。这种设计把操作粒度与能力粒度对齐，避免用时间同步一个数值代替全部跨模态关系，也为后续定位外观漂移、时序错位或氛围失配保留了独立证据。

每个维度由任务专用模型或基于多模态大语言模型的打分器实现，并用专家标注校准到与人类判断一致。校准只调整可配置或组合式评估器的主干选择、特征处理、融合权重、阈值与聚合规则，不更新底层模型权重。已发表指标直接沿用而不参与校准。并非每个维度都适用于每个样本，因此框架引入样本自适应智能体，先识别适用维度再调用对应评估器，最后汇总为诊断报告。固定指标套件要求对新样本手工挑选指标或全量运行，而自适应选择只在语义相关时才激活对应评估器，减少了无效计算。

#### 样本自适应评估如何组织

智能体以零样本方式工作，不做微调，不依赖奖励信号与示例演示，执行内容识别、维度选择、评估器执行与结果汇总四个步骤。识别阶段由全模态模型解析生成内容的字幕、结构标签与初步维度估计，选择阶段由纯文本模型结合输入条件、识别结果与 25 个维度的定义及适用规则确定适用维度，随后调用对应评估器得到分维度分数与支撑证据。整个过程带有循环校验，输出格式、选择完备性与执行状态不合格时自动重试。基准构建采用人工定义、模型辅助与人工过滤流程，由人工指定主体、动作、场景、风格、运镜、光照与声音元素的兼容组合，再由生成模型组装为连贯提示词并经人工剔除矛盾样本，最终形成 200 个实例。

为对齐人类判断，框架从基准中选取 140 个提示词，每个提示词由 9 个生成模型各生成一段视频，再由 3 位专家沿适用维度以 0 到 4 分独立打分，0 分表示完全失败，4 分表示完全满足维度要求。其中 60 个提示词用于校准可配置评估器，80 个提示词作为验证集检验与人类判断的一致性，配置冻结后在除校准集外的 140 个提示词上完成 9 个模型对比。教学例子可看两段式健身讲解，第一段为教练坐在健身球上并讲解收紧核心，第二段为抬腿并讲解发力。若两段间教练身份漂移，则主体一致性扣分。若抬腿动作与讲解词语义对应但时间错位，则时间同步扣分而动作一致性可能仍然较高。分维打分能够分别定位外观漂移与时序错位，为后续改进指明方向。

### HAVE 全流程与 25 个维度的分层总览

要理解 HAVE 如何从提示词走到诊断报告，可先把握三段式流程。最左侧为基准构建，中间为维度定义与专家校准，最右侧为自适应评估与报告生成。下图把样本、基准、评估维度与人工评分之间的流向集中呈现，适合对照后文的张量细节阅读。先建立整体方位，再进入各分支的信号细节，会更容易理解按需路由的必要性。

![原论文 Figure 1：HAVE Overview. We first establish 25 fine-grained evaluation dimensions, which serve as the…](/audio-research-portal/images/papers/2612.24030/figure-1-75531bbeeee3a9d5.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：分层评估总览，从基准构建经专家校准到自适应路由生成诊断报告（原论文 Figure 1）。*

该示意左侧以文本与文本加图像作为条件，经音视频生成模型得到示例视频，示例为健身房灯光下教练的两段式讲解。下方以主体、场景、动作、事件、时间与旁白、对话、音效等属性池组织提示词，并经产生基准指向样本。中间把评估维度分为单模态与多模态两大块，单模态覆盖视频质量与音频质量，多模态覆盖条件一致性与音视频一致性，其中语义一致性进一步展开为主体一致性、动作一致性、因果一致性与场景一致性。右侧以 0 到 4 分规则约束人工评分，并以人工评分回看视频，形成校准闭环。

#### 基准与维度划分

基准构建采用人工定义、模型辅助与人工过滤的流程。设计者先从主体、动作、场景、风格、镜头运动、光照与音频元素等属性池中选取兼容组合，再由大语言模型整合成连贯提示词，文本加图像条件的候选图由图像模型生成。全部提示词与图像条件均经人工复核，剔除逻辑矛盾与低质量组合，最终保留 200 个实例。每个实例多为两段式多场景结构，要求模型在段内与跨段同时保持语义、感知与跨模态对应，从而在一个样本内激活多个细粒度维度。

#### 自适应评估流程

分层体系覆盖视频质量、音频质量、音视频一致性与条件一致性四个领域，共计 25 个可测维度。视频质量关注帧内清晰度、美学与帧间背景、身份与服装的一致。音频质量分为声学感知与认知感知，前者考察稳定性、纯净度与丰满度，后者考察自然度与可懂度。音视频一致性再分为语义、感知、时间与合理性四个子组。条件一致性考察生成内容对提示词的遵循。评估时并非全量运行，而是由智能体按需路由，这种按样本合并的思路是后文校准与效率分析的前提。

### 专用评估器如何度量声画两路信号

要判断哪些评估器会被频繁调用，可先看基准中每个维度的覆盖比例。下图按四个领域列出全部 25 个维度的样本占比，普遍适用维度与条件触发维度的差异一目了然，可为理解强制评估与按需路由提供依据。覆盖率最高的维度恒开，覆盖率最低的维度仅在特定事件出现时激活，这种分化直接决定了计算开销。

![原论文 Figure 3：Benchmark dimension distribution.](/audio-research-portal/images/papers/2612.24030/figure-3-309bef42abb2e705.png)

*论文图 3：基准中 25 个维度在 200 个实例上的覆盖比例分布（原论文 Figure 3）。*

在基准分布子图中，视频质量子组内图像质量与美学质量均为 100.00%，音频质量子组内声学丰满度为 100.00%，条件一致性子组内文本到视频一致性、文本到音频一致性与文本到音视频一致性均为 100.00%，表明这六个维度对全部 200 个实例普遍适用。另一端，音视频一致性子组内尺度一致性仅为 6.00%，空间一致性为 7.00%，氛围一致性为 9.00%，说明感知类维度仅在特定场景下被激活。这种普遍与稀疏并存的格局正是自适应选择的动机。

#### 音频分支的张量与阈值

以 1 秒音频片段为例跟踪张量流向。原始波形在文本到音频一致性分支被重采样为 48 kHz 单声道，1 秒对应 48,000 个采样点，再以 5.0 s 窗与 2.5 s 步长切分为重叠窗。稳定性分支以 1.0 s 窗与 0.5 s 步长切分短段，平均绝对幅度低于 0.001 的静音段直接丢弃，剩余段经说话人编码器得到 256 维声纹向量。说话人分离先由语音识别给出词级转写与时间戳，再按标点与停顿组成语音段，从而明确何时由何人发声，无语音区间仅用画面打分。纯净度分支把波形分解为估计干净成分与残差，未披露中间特征维度处如实保留未知。

#### 视频与跨模态分支的检索融合

检索与融合在各分支中分工不同。文本到视频一致性对每段文字描述保留相似度最高的 2 段视频，文本到音频一致性保留最高的 1 个音频窗，这种取最优的检索操作避免了无关时段稀释分数。融合则采用加权线性汇合与时长加权平均，例如主体一致性全局锚点与局部前驱按 0.5 与 0.5 加权，视听两路按 0.7 与 0.3 加权，最终按区间时长加权。唇同步在距离 \(d < 9\) 时取满分，\(d\) 从 9 增至 16 时线性降至 0，时间偏移 \(|o|\) 从 0 到 10 帧线性引入至多 50% 惩罚。纯净度按 \(SNR \ge 35\) dB 记 1.00，25 ≤ \(SNR\) < 35 dB 记 0.75，15 ≤ \(SNR\) < 25 dB 记 0.50，10 ≤ \(SNR\) < 15 dB 记 0.25，\(SNR\) < 10 dB 记 0.00，相等时按区间上限动作执行。

### 专家校准与样本自适应智能体的执行路径

校准质量取决于专家如何打分以及智能体如何选维。下图展示了专家标注系统的真实界面，包含提示词版本、5 路模型预览与分维打分模块，可据此理解 0 到 4 分标尺与多人裁决的实际落点。界面顶部同时呈现 12s Prompt 与 8s Prompt 两个版本的提示词，中部并排预览同一提示词的多路生成结果，标注者须反复播放并按维度独立打分，避免总体印象掩盖局部失效。

![原论文 Figure 4：Expert Annotation System.](/audio-research-portal/images/papers/2612.24030/figure-4-d550a56efd96ad84.png)

*论文图 4：专家标注系统界面，并排对比五路模型与分维打分模块（原论文 Figure 4）。*

该界面顶部同时给出 12s Prompt 与 8s Prompt 两个版本的提示词，语义完全相同，仅按时长等比缩放每段起止时间，以满足时间敏感维度的边界要求。中部并排预览五个生成模型的同一提示词结果，前 3 路视频预览条时长为 0:00/0:08，后两路为 0:00/0:10，示例为演播室灯光下女性新闻主播播报暴风雨。下方按视频到音频时间一致性与语义一致性等分组列出时间同步、唇同步、多镜头一致性、主体一致性与动作一致性等维度，每个维度提供 0、1、2、3 与 4 五档单选，其中 0 表示完全失败，4 表示完全满足，不适用维度标注为 N/A。这种强制分维打分避免了笼统总体分掩盖具体失效。

#### 专家标注与校准冻结

标注覆盖从基准中选出的 140 个提示词，每个提示词由九个音视频生成模型各生成一段视频，涵盖 7 个闭源模型与 2 个开源模型。每段视频由 3 位专家沿适用维度独立打分，标尺为 0 到 4 的 5 级量表。数据在提示词层面分为两个不相交子集，60 个提示词用于校准可配置或组合式评估器，80 个提示词用于验证。已发表指标未经修改直接采用，校准不更新底层模型权重，仅调整融合权重、阈值、聚合规则与大模型提示词。验证时冻结全部配置，自动分数与专家均分比较斯皮尔曼秩相关系数与成对排序准确率，相同分数取平均秩，成对比较限定在同一提示词的两个模型输出之间。

#### 智能体路由与执行

智能体以零样本方式运行，未经微调、奖励信号或上下文示例。给定输入条件与生成样本，识别阶段由多模态模型输出字幕、结构化标签与初步维度估计，选择阶段由纯文本模型结合条件、识别结果与 25 个维度的严格适用规则确定适用维度，执行阶段调用对应评估器并收集证据，汇总阶段生成模型级报告，全程以校验循环自动重试失败步骤。路由上六个维度恒开，分别为图像质量、美学质量、声学丰满度、文本到视频一致性、文本到音频一致性与文本到音视频一致性。检测到语音时加开四个语音相关维度，提示词含显式风格要求时加开文本到视频风格一致性，其余 14 个条件维度按内容动态选择。这种校准先行、验证冻结与评测后行的单向时间顺序，与生成模型的反向采样过程无关，不可混淆。

### 校准一致性、九模型横向对比与选择效率

#### 选择效率与成本

要判断自适应选择能否代替人工挑选，可先看以人工标注为真值的多标签分类结果。下表对比了自适应智能体与人工标注在精确率、召回率、综合分数、单样本耗时与单样本成本上的差异，单位与比较符均保留原文写法。该对比覆盖了分类质量与效率成本两个方面，耗时单位为 s/sample，成本单位为 \$/sample，不适用处以 – 表示，为后文的效率权衡提供直接依据。

| Method | Precision | Recall | F1 Score | Time (s/sample) | Cost (\$/sample) |
| --- | --- | --- | --- | --- | --- |
| Adaptive Agent | 0.778 | 0.932 | 0.848 | ∼22 | 0.017 |
| Human Annotation | – | – | – | ∼600 | 0.88 |

自适应智能体的精确率为 0.778。自适应智能体的召回率为 0.932。自适应智能体的综合分数为 0.848。自适应智能体的单样本耗时为 ∼22 s/sample。自适应智能体的单样本成本为 0.017 \$/sample。

人工标注在三项分数上记为 –，表示不适用分类指标。人工标注的单样本耗时为 ∼600 s/sample。人工标注的单样本成本为 0.88 \$/sample。三项分数均以人工标注为真值分母计算。智能体召回率明显高于精确率，说明策略偏向宁可多选也不漏选。

耗时从约 600 秒降至约 22 秒，成本从 0.88 美元降至 0.017 美元，效率提升显著，但精确率仍有过度选择的代价。

#### 验证集覆盖与模型格局

验证集的维度覆盖决定了相关系数与排序准确率的可信范围。下图给出 80 个提示词验证子集上每个维度的适用比例，可对照后文对唇同步与稀疏维度的讨论阅读。高覆盖维度支撑整体排秩的稳定性，低覆盖维度则样本稀疏，解读时须结合适用样本数与置信度，避免把偶然波动当作能力差距。

![原论文 Figure 5：SRCC validation set distribution.](/audio-research-portal/images/papers/2612.24030/figure-5-7b444bfb924f4330.png)

*论文图 5：80 个提示词验证子集上各维度的适用样本比例分布（原论文 Figure 5）。*

在验证集分布子图中，视频质量子组内图像质量与美学质量均为 100.00%，条件一致性子组内文本到视频一致性与文本到音视频一致性均为 100.00%，文本到音频一致性为 81.25%，均为高覆盖维度。另一端，尺度一致性仅为 6.25%，动作一致性为 10.00%，同属稀疏维度。纯净度为 70.00% 而声学丰满度为 50.00%，呈现音频内部的分化。这种覆盖不均意味着稀疏维度的相关系数方差较大，解读时须结合适用样本数。

除唇同步外，多数评估器在验证集上的斯皮尔曼秩相关系数高于 0.6，范围为 0.6279 到 0.9101，成对排序准确率为 0.6740 到 0.9119。唇同步评估器的相关系数为 0.5001，高于原始同步网络的 0.4750，但仍偏低。唇同步评估器的成对准确率为 0.6670，表明仍具判别能力。本框架未设置独立的人工听测实验，3 位专家的 0 到 4 分打分即为人类真值，NISQA 与 DNSMOS 等仅作为自然度与可懂度分支的底层打分器。九模型横评中，无一模型同时统治四个领域。Seedance 2 在六个细粒度维度上居首，数量最多。其余模型各有互补优势，时间同步与多镜头一致性由 Kling 3 领跑。

### 假设边界、未验证条件与复现前提

评估器的结论建立在一系列可替换的代理假设之上。空间一致性以检测框面积比经对数变换表征远近，以整体响度轨迹表征强弱，两者均为距离与声源的近似指示，而非几何真值。时间同步在面部可见比例低于阈值 \(\tau_f = 0.3\)、语音跨度比低于阈值 \(\tau_s = 0.4\) 或同步模型置信度低于阈值 \(\tau_{fallback} = 0.4\) 时切换为事件相关分数，事件分支仅保留超过片段内最大均方根能量 20% 的音频帧。声学丰满度等大模型打分每段视频重复 3 轮取均值，以抑制单轮波动。这些选择决定了分数对噪声与短片段的敏感度，更换骨干模型后需重新校准。

未验证的部署条件同样需要说明。为适配不同模型默认的 8 秒与 10 秒输出，提示词保持语义不变，仅等比缩放每段起止时间，时间敏感维度的边界因此随版本变化。九个模型的视频经由两种互补推理链路获得，支持本地部署的模型在本地运行专用工作流，其余模型经由官方在线服务提交请求，生成接口虽有差异，但生成后的评估流程完全统一。稀疏维度如尺度一致性在验证集中仅占 6.25%，样本量有限，相关系数与排序准确率的方差较大。唇同步是唯一相关系数未达 0.6 的维度，表明遮挡与转头仍是短板。

复现前提按三件事分别交代。训练数据方面，基准共 200 个实例，140 个提示词用于专家标注，其中 60 个提示词用于校准，80 个提示词用于验证，最终九模型对比在剩余 140 个提示词上计算。计算硬件方面，指标验证在 Linux 环境下使用 NVIDIA L20Z GPU 与 PyTorch 框架完成。关键超参与推理成本方面，单样本选择耗时与成本已在结果表中给出。开源产物方面，作者资源当前可用，代码仓库可公开访问，说明文档完整度为部分，覆盖安装与推理两部分，未见附录时不作推测。权重是否提供下载与系统是否可直接运行须以仓库实际文件为准，不可仅凭论文链接推定。

选型建议上，若目标是快速诊断开放域样本，应优先启用六个恒开维度建立共同基线，再按语音与风格条件逐步加开其余维度，避免对所有样本全量运行造成浪费。若关注稀疏的感知与尺度维度，应先检查样本是否包含明确的远近变化与可辨声源，否则分数易受静音段与跟踪抖动干扰。复现时须冻结校准后的阈值、融合权重与归一化流程，仅在更换骨干模型时重新走校准流程，否则跨模型比较将失去公平性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 单声道为主，5.0 s 窗与 2.5 s 步长切分，另有 1.0 s 窗与 0.5 s 步长、3.0 s 窗与 1.0 s 步长、5 秒片段与 2 秒窗口，图像条件默认 800×600，视频时长 8 秒与 10 秒两版
- **训练与评测数据**：200 个实例基准，140 个提示词经三位专家按 0 到 4 分标注，60 个提示词用于校准，80 个提示词用于验证，剩余 140 个提示词用于九模型评测，涵盖 7 个闭源模型与 2 个开源模型
- **算力与训练耗时**：Linux 环境下使用 NVIDIA L20Z GPU 与 PyTorch 框架验证指标，本地支持的模型经由专用工作流运行，其余模型经由官方在线服务提交生成请求
- **核心超参数与配置**：主体融合 0.7 与 0.3 ，全局与局部各 0.5 ，边界权重 0.2 ，声学权重 0.8 ，面部阈值 τf = 0.3 ，语音阈值 τs = 0.4 ，回退阈值 τfallback = 0.4 ，能量占比 20% ，纯净度按 SNR ≥ 35 dB 等五档映射，大模型重复 3 轮取均值
- **推理速度与部署开销**：自适应智能体单样本耗时 ∼22 s/sample ，单样本成本 0.017 \$/sample ，人工标注单样本耗时 ∼600 s/sample ，单样本成本 0.88 \$/sample ，原文未披露 RTF 与显存占用
- **开源产物与协议状态**：作者代码当前可用，仓库提供安装与推理能力，说明文档完整度为部分，未说明权重下载与开箱运行状态，须以仓库实际文件为准
- **附录与补充材料要点**：所见补充材料给出稳定性、纯净度、丰满度与各一致性维度的计算细节，专家背景培训与 0 到 4 分量表，多层校准流程，智能体路由规则，基准动机与计算环境说明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24030v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：除唇同步外评估器与专家平均分 SRCC 达 0.6279 到 0.9101，成对准确率 0.6740 到 0.9119，如尺度一致性 0.9101 与文本音视频 0.8450 排序一致性扎实；但唇同步仅 0.5001 未胜出，不属全指标最优。

- 核心优势：提出 4 域 25 维层次分解并为每维绑定专用评估器，样本自适应智能体零样本选维召回率 0.932 精确率 0.778，单样本 22 秒 0.017 美元显著低于人工 600 秒 0.88 美元。

- 主要短板：唇同步 SRCC 仅 0.5001 明显低于其他维度下限 0.6279，虽高于原生 SyncNet 的 0.4750 仍属明确报告的退化负结果，成对准确率仅 0.6670。

- 主要短板：200 总量下 60 校准加 80 验证等于 140 标注，却又称排除校准的 140 提示作评测集，去重关系原文未解释，存在样本划分字面重叠矛盾。

- 主要短板：文本视频风格一致性全表仅在 0.2330 到 0.2456 窄带波动区分度有限，论文未讨论该维有效性，需结合适用范围另行判断。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
