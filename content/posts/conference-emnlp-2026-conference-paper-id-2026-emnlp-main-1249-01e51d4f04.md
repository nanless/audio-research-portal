---
title: "AnyAudio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following"
date: 2026-12-07
draft: false
description: "针对指令音频生成对齐难定位的问题，本文提出把指令分解为数量可变二值细则并聚合满意概率的评测范式，构建 7,920 个样本双语基准与 105,000 个样本语料训练专用评判器，在双语主基准平均 84.45% 与 85.26% 取得最优并迁移为强化学习奖励，代价是依赖分解质量与额外推理开销。"
tags: ["基准测试", "评测协议", "可验证奖励强化学习", "音频理解", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "动态细则如何让音频指令对齐评测更灵敏可解释"
paper_digest_original_title: "AnyAudio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1249"
paper_digest_workbench_source_sha256: "081a64d7ce30c508a9072552735c0af1cd0c5bb9abdd4576eece391a876105d5"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1249/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1249.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对指令音频生成对齐难定位的问题，本文提出把指令分解为数量可变二值细则并聚合满意概率的评测范式，构建 7,920 个样本双语基准与 105,000 个样本语料训练专用评判器，在双语主基准平均 84.45% 与 85.26% 取得最优并迁移为强化学习奖励，代价是依赖分解质量与额外推理开销。"
paper_digest_reader_sections: [{"heading":"指令音频对齐评测为何需要细粒度可验证判断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从真实与合成音频到中英对称评测集的构建流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可变数量二值细则如何把整体判断拆成可定位检查","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"105,000 样本语料与两阶段训练如何对齐细则推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双语主基准与训练策略消融显示的增益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"外部偏好泛化与下游生成器评估效果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Zhejiang University","Shanghai Innovation Institute"],"name":"Haitao Li"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Tian Tan"},{"affiliations":["Tencent Hunyuan"],"name":"Yang Yuguang"},{"affiliations":["Tencent Hunyuan"],"name":"Shan Yang"},{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Xie Chen"}]
paper_digest_abstract_sha256: "5adfb196a636edb69e4fa6f285c0d4339e28b5cbde0d7e8421d02d098688df59"
paper_digest_sidecars: {"citation.bib":{"sha256":"7945585f0c3e51fa1cc8ea46ccc3b45a2bd7dc835bd607f90c82304c63361883","url":"/audio-research-portal/client/papers/2026-12-07/conference-01e51d4f048c2ee7c7c04c79/citation.bib"},"citation.json":{"sha256":"d807f322b606165e1294c71a53f3e21a2946a0983dd053e59c95ac7c1d31dd05","url":"/audio-research-portal/client/papers/2026-12-07/conference-01e51d4f048c2ee7c7c04c79/citation.json"},"citation.ris":{"sha256":"d89d8609bb648421390122b550efbde8725841449156d3f98ec0e785d35107f8","url":"/audio-research-portal/client/papers/2026-12-07/conference-01e51d4f048c2ee7c7c04c79/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"44f4643e65eb59d48b488ca2d4cddf8ac951d9e939b71f0f6a19028267cf3437","url":"/audio-research-portal/client/papers/2026-12-07/conference-01e51d4f048c2ee7c7c04c79/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1249"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1249"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1249"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1249/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1249.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b0f0e927ce80df2a077e7460e824c226a7cfd96543f58be0c32de5dff2f8dea0"
paper_digest_api_reader_plan_sha256: "a6c9b01a847832afc5a372528d14a9732e3424f83aab2287ce240e062d44ecc5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "00525eef8ee43785e7182210b3eaca14324572ba033cd536eb18a800ce035b97"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7855c2d26e232e95ffa2cce0ca47151246eeb9bd05533f531dd151c8f197ef5e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e2602cf94a96d269093240a7ccdda3707bda97617083ef09076bf1092d328e04"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1a3808c70f18694d28ed435d7a8bae4f05cbc0d72ee58e1e2827be141e64c22a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "ebcc29c914185e3d2826d9f3f54b05f9e7e90c09090d115929f3266f98ff4913"
paper_digest_publication_view_derivation_sha256: "12e179fcc96f0214239c20855cbc200bdd4fdfb4a75a9ffda3492a0e63ec7363"
paper_digest_publication_view_article_sha256: "8f6e9d53da26b04c9ef0205706fe3bb77072d8a381ab624b3971843281884854"
---

# 📄 动态细则如何让音频指令对齐评测更灵敏可解释

> 英文题目：*AnyAudio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1249`
> DOI：`10.18653/v1/2026.emnlp-main.1249`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1249/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1249.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Haitao Li：Zhejiang University；Shanghai Innovation Institute
- Tian Tan：Shanghai Jiao Tong University
- Yang Yuguang：Tencent Hunyuan
- Shan Yang：Tencent Hunyuan
- Xie Chen：Shanghai Jiao Tong University；Shanghai Innovation Institute

## 📌 核心摘要

**问题与瓶颈：** 指令引导音频生成需要判断文本指令与生成音频是否对齐。输入是描述说话人、情感、音色、背景、事件时序或音乐风格的复杂文本，输出是语音、环境声、音乐或混合音频与指令是否匹配的判定。现有 CLAP 相似度只能给出全局粗粒度相似而难以定位细粒度属性失配，人工评测昂贵且难扩展。通用大模型的单次整体式是或否判断把多属性耦合在一起，缺乏可解释性，也缺少刻意构造难负样本的多域判别基准。

**核心思路与方法架构：** 与最接近的整体式大模型判断相比，实质增量是保留模型判断主体但把一次整体判定改为按指令动态生成可变数量独立可验证二元细则并聚合细则满足概率。以单条样本为例，指令被大模型分解为是否男声、是否轻声、是否悲伤、是否有钢琴背景、音量是否渐强等 5 个细则。评测器对每个细则比较是与否回答的对数几率，经双路归一化得到满足概率后取平均作为最终对齐分。关键模块包括经 Qwen3-30B-A3B-Instruct-2507 实现的细则生成、由专用评测器完成的逐项二元验证与概率聚合，以及含逐细则标签和思维链依据的 105K 语料构建。训练先全参数监督微调建立格式追随，再用低秩适配的群组相对策略优化聚焦难例。论文未主张流式或实时部署，额外细则生成开销直接对应可解释性收益。

**关键实验与核心代价：** 在 AnyAudio-Judge Bench 中文子集上以分类准确率为指标，AnyAudio-Judge 平均为 85.26，高于最强可比基线 Gemini-2.5-Pro 整体式判断的 80.01。英文子集上为 84.45，高于同一基线的 77.72。英文清晰矩阵显示其在 SPEECH-GEN 子集为 78.85，低于 Gemini-2.5-Pro 整体式的 79.20，说明平均最优不等于所有单列最优。在外部 PAM 上以皮尔逊线性相关、斯皮尔曼秩相关和肯德尔 tau 为指标，AnyAudio-Judge 为 0.614、0.601 和 0.435，均高于次强基线按指标分别为 0.582、0.589 和 0.429 的结果。消融显示中文从整体判断 65.33 到动态细则 76.66 再到监督微调 84.02 再到联合优化 85.26 逐步提升。下游以 DiTAR 为基座的指令语音合成强化学习中奖励曲线稳步上升，Gemini 自动分从 69.6 变为 72.9，人工偏好为胜 34.6%、平 38.5%、负 26.9%。论文未提供 MOS 或 UTMOS、DNSMOS 等神经代理指标对比，也未报告听众数与置信区间。最显著代价是四次 rollout 筛选后仅 8,454 个难例用于策略优化且细则生成增加推理时间。

**适用边界与深读导览：** 结论成立前提是细则分解充分覆盖显式约束、中英提示翻译对等且口语内容保持不变、混合音频仅用真实电影片段。论文承认的未覆盖场景包括隐含约束遗漏、单属性过度切分、低质量分解导致的误判以及其他语言和实时部署。论文声明基准、语料与模型在同一代码仓库地址提供，本次分析未做外部网络连通性验证。深究双路归一化与平均聚合公式含义可看方法概述和架构，深究平均与单列差异及消融与外部泛化可看实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/CuCl-2/AnyAudio-Judge> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 指令音频对齐评测为何需要细粒度可验证判断

近年来指令引导音频生成进展迅速，覆盖零样本指令语音合成、通用声音合成与音乐生成。模型不仅要说对语义内容，还要服从细粒度声学约束，例如情感起伏、音色质地、语速快慢、背景环境以及事件先后顺序。评测任务以音频与指令对为输入，判断两者是否对齐，输出匹配判定或连续对齐分数。该分数直接决定生成器选型与后续强化学习优化方向，因此需要灵敏且可解释的自动评测手段。

#### 评测对象与约束组合

单条指令常同时限定多个可验证维度，例如说话人性别与年龄段、语气强度与语调走向、背景乐器与音量变化。音频只需在一处失配即算未完全满足，而其余部分仍可能正确实现。若把整条指令压缩为一次整体判定，评判者容易被主要内容带偏，漏检部分满足与部分违背并存的样本，也无法指出哪一条描述未被实现，后续改进因此缺少可定位的失败证据。

对齐分数在本文中承担两类下游作用，一是横向比较不同生成器的指令服从能力，二是为优化提供可调的稠密信号。前者要求分数对细微失配敏感，后者要求分数能定位到具体属性并给出依据。全局相似度只能给出整体距离，人工听评虽贴近感知但成本高且难以扩展，因此需要把复杂指令拆开逐项核验的机制设计。

#### 已有路线的不足

基于嵌入相似度的方法给出全局距离，对细微属性失配不敏感，难以区分少一件背景声或换一件乐器的样本。人工听评虽贴近感知，但成本高、难以扩展且易受主观差异影响。以通用大模型充当评判者的整体判断方式，把复杂指令压缩为一次是否匹配决定，无法解耦多约束，容易漏检部分满足的困难样本，也无法提供可定位的失败证据。

评测评判者本身还需要专门的困难基准。理想基准应覆盖语音、声音、音乐与混合音频，包含真实录音与合成输出，并设置难以区分的负样本，例如交换指令造成的语义错位，以及只改一两处声学细节的属性扰动。同时需要中英对称设计，只翻译文本提示而不改变语音内容，以检验跨语言稳健性。已有指令语音或文本到音频评测多局限于单一领域，缺少这种多领域困难负样本检验。

#### 困难基准与本文脉络

为补齐上述缺口，基准需要同时满足广度与难度。广度指 4 类音频与真实合成双来源，中英评价集完全对称且正负比例均衡。难度指负样本不是随机错配，而是通过指令交换构造明显错位，再通过属性扰动模拟常见生成失败，例如情感强度变化、语调走向反转、次要声音遗漏或乐器替换，从而考验评判者对细粒度差异的辨别能力。

本文工作围绕上述缺口展开。作者构建 7,920 个样本的双语多领域基准，提出把指令分解为数量可变的独立可验证二值细则，再聚合细则满意概率的评测范式。在此基础上构建 105,000 个样本的训练语料，并训练专用评判模型，最后把该评判者用作指令语音合成强化学习的稠密奖励。下文按基准构建、评测范式、语料与训练、实验结论的顺序展开，重点说明每一步成立前提与代价。

### 从真实与合成音频到中英对称评测集的构建流水线

评测基准包含 7 个子集，共 7,920 个样本，正负比例严格保持 1:1。语音真实 1,200 个，语音合成 2,000 个，声音真实 1,000 个，声音合成 1,200 个，音乐真实 720 个，音乐合成 800 个，混合 1,000 个。混合因高保真合成困难，仅含真实影视片段，每段约 1 分钟。所有样本扩展为英文与中文对称评测集，仅翻译文本指令，语音内容保持不变。

为理解正负样本如何得到，先看构建流水线全景。建议沿从左到右箭头阅读，关注上方真实数据与下方合成数据如何汇入正样本筛选，再进入负样本构造与过滤，最后到达翻译分支。

[![原论文 Figure 1：AnyAudio-Judge Bench construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-1.png)

*论文图 1：基准构建流水线，从真实与合成数据经筛选构造到中英对称集合（原论文 Figure 1）。*

流水线左侧并列真实数据集与合成数据集。真实分支收集语音、声音与音乐及对应指令，合成支路由指令经语音、声音与音乐生成器产生音频。中间正样本筛选保留高质量对齐对，采用星形图标表示的模型与 CLAP 相似度共同过滤。随后负样本构造并行执行属性扰动与指令交换，前者改写一两处可感知声学细节，后者互换不同样本指令。右侧负样本过滤去除虚假不匹配，再经指令翻译得到中英对称集合。

各领域过滤阈值与来源在原文有明确交代。声音真实以 CLAP 相似度大于等于 0.6 为正样本基础，交换后仍高于 0.5 的视为假负而剔除。语音真实源自指令语音评测集，语音合成用多种最新生成器输出并经两轮模型判断取交集，约 50% 重合的失败被挖掘为困难负样本。音乐真实源自歌曲描述集并经模型筛选，音乐合成与声音合成分别用 3 类生成器构建。混合音频先由模型生成长描述作为正样本，再用同样交换与扰动构造语义负样本。

### 可变数量二值细则如何把整体判断拆成可定位检查

与最近既有整体判断基线相比，本文保留大音频语言模型作为判断器，替换的是决策粒度。整体判断要求模型一次输出匹配与否，而新范式先用语言模型把指令分解为数量可变的原子可验证陈述，每个陈述回答是即表示该方面对齐。判断器对每个细则独立给出是与否的对数几率，经双路归一得到满意概率，最后平均得到可解释对齐分数。这种拆分保留了原有感知能力，新增的是显式分解与细则级聚合。

为看清两阶段如何衔接，建议从左向右跟踪示例。左侧为音频与指令输入，中间为分解得到的 5 个问题，右侧为每个问题的两个对数几率与满意概率表格，最右为平均后的最终分数。注意问题数量随指令复杂度变化。

[![原论文 Figure 3：Overview of AnyAudio-Judge.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-3.png)

*论文图 3：动态细则两阶段示例，指令分解为五个问题并聚合满意概率（原论文 Figure 3）。*

示例指令描述男子低声悲伤说话并伴随钢琴背景且音量渐强，被分解为是否男子说话、是否低声、是否悲伤、是否有钢琴背景、音量是否渐强 5 个问题。表格给出每项是与否对数几率，例如第一项 2.31 与负 1.10 对应概率 0.968，第五项 1.20 与负 0.40 对应 0.832，五项平均得 0.924。分解由 Qwen3 系列语言模型完成，判断由专用评判器执行，最终分数可回溯到具体失败细则。

双路归一的直觉是把两个候选答案的相对信心转为 0 到 1 之间的满意度，差值越大概率越接近 0 或 1，接近相等时概率徘徊在 0.5 附近。平均操作的直觉是每条细则权重相等，任一细则不满足都会拉低总分，从而对部分遗漏更敏感。下游可用细则级概率作为稠密奖励，或用全是与存在否的规则导出整体匹配结论。代价是依赖分解质量，若分解遗漏隐含约束或拆分过细，判断也会受损，且分解引入额外推理时间。

### 105,000 样本语料与两阶段训练如何对齐细则推理

训练语料共 105,000 个样本，与基准来源不重叠，使基准相对语料呈分布外检验。语音 30,000 个，声音 30,000 个，音乐 30,000 个，混合 15,000 个，各模态正负比 1:1。正样本来源包括内部高标注语音资产、AudioCaps、MusicBench 训练划分与新电影片段配模型验证描述。负样本沿用基准同样交换与扰动流程，兼顾粗粒度错位与细微语义漂移。

#### 语料来源与正负构成

交换指令在不同样本之间互换文本提示，形成语义明显错位的困难负样本。属性扰动只改一两处具体可听特征，例如方言口音、情感强度、声音数量、时间顺序或乐器风格，保持整体描述通顺合理。这种组合使语料同时包含易于识别的整体错配与需要逐项比对才能发现的细微漂移，为后续细则监督提供必要的对比密度。

#### 逐条标注与矛盾监督

标注流水线分三步。先把原始正确描述分解为二值细则，再把音频与正确或构造负描述配对，最后生成每条细则的是非标签与逐步推理依据。分解由 Qwen3-30B-A3B-Instruct-2507 完成，要求每条细则独立可验证且肯定回答即代表符合描述。过滤环节剔除无依据的臆测提问，保证细则完全源自原文描述。

正样本全部标记为是并说明特征在音频中出现。负样本并非全否，而是用文本大模型对比原始正确描述与修改后假设，逐条判定保留正确的属性与被扰动的部分，从而实现细粒度矛盾监督，使部分满足的困难负样本仍能提供有效学习信号。这种标注保留了正确属性的正向证据，避免把部分正确的样本一律视为完全错误。

#### 两阶段训练与推理输出

模型从 Qwen3-Omni-30B-A3B-Captioner 初始化，先有监督微调建立细则遵循格式，学习输出二值判断与逐步推理，再用分组相对策略优化聚焦模糊样本。有监督微调为全参数 1 轮，每设备批大小 4，梯度累积 1，学习率 \(1 \times 10^{-5}\)。优化阶段先做 4 次重复采样并剔除恒对样本，剩余 8,454 个困难样本，用秩 16、系数 32 的低秩适配训练 1 轮，每提示 8 个生成，每设备批大小 8，学习率 \(5 \times 10^{-6}\)，共用 16 张 H20。奖励为三项加权，格式一致性 0.1，全局匹配 0.2，细则平衡准确率 0.7。

三项奖励分工不同。格式一致性检查结构化文本数组是否合法且含细则编号、二值答案与证据，保证输出可解析。全局匹配由细则答案导出样本级判定，全是则判匹配，任一否则判错位，使细则与整体结论一致。细则平衡准确率分别统计肯定与否定细则的正确率再平均，避免模型偏向多答是或多答否。训练后模型对每个音频指令对输出结构化文本数组，每条记录含细则编号、二值答案与一句证据。

推理执行路径是先分解再逐项听辨，严格只依据可感知内容，模糊则判否。聚合概率既可阈值化为匹配与否判定，也可直接作为连续奖励，比二值偏好标签更稠密，比嵌入分数更可解释。原文未披露采样率、帧步长与实时系数等信号规格，复现时需以公开代码默认配置为准，不应自行编造缺失参数。

### 双语主基准与训练策略消融显示的增益与代价

评测协议与公平性前提需要先说清。主基准在中文与英文子集分别计算分类准确率，正负各半使随机基线约为 50%。对比基线覆盖 Audio-Flamingo3、MiDashengLM、Kimi-Audio-7B-Instruct、Qwen2.5-Omni-7B、Qwen3-Omni 系列与 Gemini-2.5-Pro，每种基线均测整体判断与动态细则两种提示。下表为英文子集精简结果，保留整体与细则对比及最强对手，原文完整 Table 1（本精简表未列出）还含中文子集与其他基线行。

| Model | Prompt | SPEECH-REAL | SPEECH-GEN | SOUND-REAL | English (en) SOUND-GEN | MUSIC-REAL | MUSIC-GEN | MIX | Avg |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | holistic | 48.87 | 51.26 | 63.78 | 67.58 | 69.32 | 64.78 | 51.65 | 59.61 |
| Audio-Flamingo3 |  |  |  |  |  |  |  |  |  |
|  | dynamic rubric | 59.00 | 58.40 | 67.60 | 68.42 | 70.97 | 67.75 | 57.20 | 64.19 |
|  | holistic | 65.42 | 58.45 | 54.10 | 58.75 | 68.61 | 70.25 | 52.50 | 61.15 |
| Qwen3-Omni-30B-A3B-Instruct |  |  |  |  |  |  |  |  |  |
|  | dynamic rubric | 88.92 | 77.85 | 73.30 | 78.92 | 78.89 | 77.38 | 66.10 | 77.34 |
|  | holistic | 91.22 | 79.20 | 70.23 | 72.60 | 83.25 | 78.87 | 69.80 | 77.72 |
| Gemini-2.5-Pro |  |  |  |  |  |  |  |  |  |
|  | dynamic rubric | 89.00 | 77.67 | 71.67 | 76.00 | 79.33 | 76.19 | 71.00 | 77.27 |
| AnyAudio-Judge | dynamic rubric | 91.42 | 78.85 | 78.70 | 84.67 | 91.25 | 79.87 | 86.40 | 84.45 |

精简表显示动态细则普遍提升基线，例如 Qwen3-Omni-30B-A3B-Instruct 从整体判断 65.42% 提升至动态细则 88.92%，Audio-Flamingo3 从 48.87% 提升至 59.00%。专用模型平均 84.45% 为英文最优，在声音合成 84.67%、音乐真实 91.25% 与混合 86.40% 上优势明显。但并非全胜，英文语音合成上 Gemini 整体判断 79.20% 略高于专用模型 78.85%，说明单领域仍有波动。下表进一步分离范式增益与训练增益，中文整体 65.33% 与英文 64.24% 为起点。

| Method | Chinese ACC | English ACC |
| --- | --- | --- |
| Holistic judgment | 65.33 | 64.24 |
| Dynamic rubric | 76.66 | 76.77 |
| + SFT | 84.02 | 83.78 |
| + SFT + GRPO | 85.26 | 84.45 |

消融表显示从整体判断到动态细则中文提升约 11 个百分点，英文类似，有监督微调再带来约 7 个百分点，分组优化进一步推高至中文 85.26% 与英文 84.45%。增量证实分解本身贡献最大，训练主要教会格式遵循与模糊样本处理。为理解数量可变如何工作，接着看指令长度与分解数量的散点及训练奖励轨迹，左侧横轴为指令词数，纵轴为分解细则数，红色为线性拟合，右侧横轴为训练步数，纵轴为奖励。

[![原论文 Figure 4：Dynamic granularity analysis: the number of decomposed binary rubric items (n) adapts to…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e2ed7d4386bd/figure-5.png)

*论文图 5：左侧指令长度与细则数量关系及右侧训练步数与奖励轨迹（原论文 Figure 4）。*

左侧散点随指令变长而上升，拟合斜率 0.1258，短指令仅需 5 个左右检查，长指令可达 25 个以上，说明粒度自适应而非固定模板。右侧原始奖励曲线抖动明显，平滑后从约 0.77 稳步升至 0.82 附近，500 步内未出现崩塌，表明细则聚合奖励能持续推动更多细则被满足。但散点在相同长度下仍有分散，说明分解数量受内容复杂度影响，不只由词数决定，奖励上升也未直接等同于人工感知提升，需结合外部偏好验证。

### 外部偏好泛化与下游生成器评估效果

为检验是否过拟合自建基准，作者在外部 PAM 数据集报告与人工偏好的线性、秩相关与肯德尔系数。对比包含嵌入相似度与问答打分多版本基线，数值越高表示与人工排序越一致。下表完整呈现该外部结果，行中 AQAScore 为类别，其下三行为不同规模与思维变体。

| Method / Model | LCC ↑ | PAM SRCC ↑ | KTAU ↑ |
| --- | --- | --- | --- |
| CLAPScore | 0.472 | 0.477 | 0.337 |
| AQAScore |  |  |  |
| Qwen2.5-Omni-3B | 0.540 | 0.560 | 0.410 |
| Qwen2.5-Omni-7B | 0.518 | 0.589 | 0.429 |
| AF3 | 0.496 | 0.538 | 0.383 |
| AF3-Think | 0.582 | 0.587 | 0.419 |
| AF3-Chat | 0.381 | 0.435 | 0.337 |
| AnyAudio-Judge | 0.614 | 0.601 | 0.435 |

专用模型三项系数为 0.614、0.601 与 0.435，均为同列最高，优于 CLAPScore 的 0.472、0.477、0.337 与最强问答变体 0.582、0.587、0.419。结果支持细则监督超出自建分布，可提供超越全局嵌入的价值。但 PAM 仍为代理相关性，非直接人工听测，不能证明所有声学维度都被覆盖。下表转向实用场景，用评判者给当前指令语音系统打分，分数为细则满意概率聚合，越高表示指令满足越完整。

| Generator Model | Judge Score |
| --- | --- |
| Commercial Systems |  |
| Gemini 2.5-Pro | 87.5 |
| Open-source Systems |  |
| Qwen3-TTS-12Hz-1.7B-VD | 84.8 |
| MOSS-VoiceGenerator | 80.6 |
| MiMo-Audio-7B-Instruct | 81.1 |

生成器得分显示商业系统 Gemini-2.5-Pro 为 87.5 分，开源中最强为 Qwen3-TTS-12 Hz-1.7B-VD 的 84.8 分，其余两款开源系统为 80.6 分与 81.1 分，差距主要来自韵律与风格部分失分。为验证奖励能否驱动改进，接着看强化学习前后对比，上方面板为模型打分条形，下方面板为人工偏好胜平负堆叠，横轴为百分比，颜色区分输、平、赢。

[![原论文 Figure 6：Human preference and Gemini score comparison for InstructTTS models fine-tuned with different…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/93f831bd4827/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/93f831bd4827/figure-6.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 6（完整原页；图注未完整抽取，以原页为准）。

*论文图 6：生成器打分与强化学习前后模型评分及人工偏好对比（原论文 Figure 6）。*

上方面板中训练后模型打分从 69.6 升至 72.9，提升约 3.3 分。下方面板人工对比显示训练后胜 34.6%、平 38.5%、输 26.9%，胜率高于输率但仍有约 1/4 样本被判更差，说明优化总体有效但非一致改进。两类证据方向一致，增强了奖励信号可迁移的信心，但人工样本量与置信区间原文未披露，且仅评估指令语音，未验证声音与音乐生成的奖励效果。

### 假设边界、复现核对与工程选型建议

方法成立依赖分解质量这一核心假设。若语言模型遗漏隐含约束或把单一属性拆分过细，判断即受牵连，原文明确指出分解不足会拉低性能。此外分解增加额外推理时间，对实时性敏感的部署不友好。两阶段推理需要先生成细则再逐项判断，计算开销明显高于一次整体判定，选型时需预留相应预算。

#### 成立前提与适用边界

混合子集仅含真实样本，声音与音乐合成仍用离线相似度与模型过滤，标签噪声无法完全排除，结论不宜直接推广到未评测的长时混合或多说话人重叠场景。真实与生成双来源虽扩大覆盖，但高保真混合合成仍具挑战，复杂混音中的层次关系与动态变化仍可能超出当前验证范围，解读时应限定在已评测领域内。

#### 复现核对与试听建议

复现核对需区分三件事。论文给出 <https://github.com/CuCl-2/AnyAudio-Judge>，本次可达并标注为第三方来源，仅证明论文提及该链接，不等同于作者资源已确认公开。训练需 16 张 H20 与上述超参数，附录提供扰动、过滤、分解与评测 4 类提示模板，可按原文复现数据构造。信号规格如采样率与帧步长原文未披露，缺失部分只能以代码默认配置补齐，不应自行编造。

若有试听页，建议对照细则逐条听辨，例如先听性别与语速等粗粒度，再听情感强度与背景层等易漏项，观察失败是否集中在某类属性。逐项记录肯定与否定依据，再与模型给出的一句证据比对，有助于判断误差来自分解遗漏还是听辨偏差。这种细粒度复核比只看总分更能暴露系统性短板。

#### 工程选型与代价归纳

工程选型上，若目标是快速筛查整体错位，动态细则提示已能提升多数对照模型而无需训练。若需可解释报告或强化学习奖励，再考虑训练专用评判器，并预留分解与逐项判断的额外开销，同时用人工抽检校准阈值。强化学习阶段每提示多次生成会进一步放大计算量，需结合显存与时间预算安排采样规模。

总体代价可归纳为三点。精度代价是单领域仍有被整体判断反超的波动，外部相关性虽最高但绝对值未达强一致。计算代价是两阶段推理与强化学习多生成采样。数据代价是高质量正样本筛选与困难负样本挖掘依赖大模型判断，存在模型偏好引入偏差的风险。理解这些前提后，才能把平均准确率提升正确解读为细粒度可定位能力的提升，而非所有音频任务的通用最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道细节；混合音频为约 1 分钟影视片段，仅翻译文本提示且语音内容保持不变。
- **训练与评测数据**：训练语料 105,000 个样本，含语音 30,000、声音 30,000、音乐 30,000、混合 15,000，各模态正负比 1:1；评测基准 7,920 个样本，7 个子集，中英对称且与训练来源不重叠。
- **算力与训练耗时**：16 张 H20（96 GB），有监督微调全参数 1 轮，分组优化用低秩适配 1 轮，优化前经 4 次重复采样过滤得 8,454 个困难样本。
- **核心超参数与配置**：有监督微调每设备批大小 4，学习率 1 × 10-5；分组优化每提示 8 个生成，每设备批大小 8，学习率 5 × 10-6，低秩秩 16 系数 32，奖励权重格式 0.1 全局 0.2 细则平衡 0.7。
- **推理速度与部署开销**：原文未披露延迟、实时系数与显存开销；推理需先分解再逐项判断，输出含细则编号、二值答案与证据的 JSON 数组。
- **开源产物与协议状态**：论文给出 <https://github.com/CuCl-2/AnyAudio-Judge>，本次可达并标注为第三方来源，仅证明论文提及该链接，不等同于作者资源已确认公开。
- **附录与补充材料要点**：附录给出语音、声音、音乐三类属性扰动提示，语音与音乐过滤提示，细则分解与幻觉过滤提示，以及分解判断与整体判断两套评测提示。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1249`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1249/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1249.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1249`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：动态细则范式中文65.33提升至76.66再经训练至85.26，英文同步提升并超越Gemini-2.5-Pro整体判断。

- 核心优势：构建7920样本七子集中英对称难负基准与105K逐细则标签加思维链语料，覆盖语音环境音乐混合四域。

- 核心优势：外部PAM三相关0.614、0.601和0.435均居首，下游DiTAR强化后Gemini分69.6升至72.9并有人偏好增益。

- 主要短板：下游人工偏好仅报告胜34.6%平38.5%负26.9%，未给出听众数与置信区间且无MOS或神经代理指标对比。

- 主要短板：难负扰动与逐细则标签均由Qwen3与Gemini生成，CLAP阈值0.6与0.5为启发式且无敏感性分析，可能继承幻觉偏差。

- 主要短板：动态细则增加一次大模型分解推理时间，论文明确未主张流式实时部署，适用范围限于离线整句对齐判定。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
