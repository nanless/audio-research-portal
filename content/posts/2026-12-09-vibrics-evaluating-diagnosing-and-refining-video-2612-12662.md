---
title: "Vibrics: Evaluating, Diagnosing, and Refining Video Generation Pipelines"
date: 2026-12-09
draft: false
tags: [视频生成, 评测协议, 基准测试, 主观评测]
categories: [论文速递]
description: "针对开放请求经改写再生成时无法区分改写省略与生成失败的问题，Vibrics 以同一冻结细则做跨阶段证据评审，在 120 个请求上达到 74.68% 的排序准确率与 54.38% 的专家首位率，代价是单视频约 8.6 分钟评审开销与生成器依赖的改写增益。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12662"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Vibrics：用共享冻结细则评估与改进视频生成流水线"
paper_digest_original_title: "Vibrics: Evaluating, Diagnosing, and Refining Video Generation Pipelines"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12662v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12662v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12662v1.pdf"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对开放请求经改写再生成时无法区分改写省略与生成失败的问题，Vibrics 以同一冻结细则做跨阶段证据评审，在 120 个请求上达到 74.68% 的排序准确率与 54.38% 的专家首位率，代价是单视频约 8.6 分钟评审开销与生成器依赖的改写增益。"
paper_digest_reader_sections: [{"heading":"开放请求到成片：只看终片为何无法定位失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Vibrics 总览：共享冻结细则串起评估与改进","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"评分细则构建、证据评审与结构化计分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"与专家一致性及流水线横向比较","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"细则增益、稳定性与诊断改进效果","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haowen Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haoran Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuexiang Xie"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Can Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shasha Guo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Liang Pang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuanrui Lin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhaoyang Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yaliang Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Huawei Shen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xueqi Cheng"}]
paper_digest_abstract_sha256: "18d9714e83ce6d09100d0d4be0e93fbe5af484f1c5e50325930ea20d8cc783d3"
paper_digest_sidecars: {"citation.bib":{"sha256":"29494ea2a115a9e5b544d7daba90c7fdaa4a0aa8be66cc2dae274c8def59f597","url":"/audio-research-portal/client/papers/2026-12-09/2612-12662/citation.bib"},"citation.json":{"sha256":"08e2b13e869f7e0566a4222c6a540a987e060e4e49b904338ae979a2c7dcae4a","url":"/audio-research-portal/client/papers/2026-12-09/2612-12662/citation.json"},"citation.ris":{"sha256":"53f101c95f1fe6c03acb336fb3e80871dcb46d079522758322044d836823ca84","url":"/audio-research-portal/client/papers/2026-12-09/2612-12662/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"340dda81a9fe7662f1a1292a9bf04b85d8eb76433b8c74ac3099845f4b0097fb","url":"/audio-research-portal/client/papers/2026-12-09/2612-12662/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c4f9e91e794f830cb69b8d730fad26b9e70a2698a8a24cad573bc36e5e96551f"
paper_digest_api_reader_plan_sha256: "2decdf455945cd4d8ec447b8c8f07a14ddd6b6b0115e2a66af1407f9b1ea8aad"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "527a7ce1f1ce6d68d1ef357b0c4bf32534e5432d4b93d0d9b5eba8b6a0969774"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "225032307cc5831adefc9ca2de5adcda73250c563cd99d90468f6a87c4c69a5c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "128c0a88c3cf00760d7518ed995e2200c7072acb3484217a4bf0e55b776e6c8c"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7368a77c28ee734c7a0c7e3cd039a6b352770273e10d03020497b8276521b370"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Vibrics：用共享冻结细则评估与改进视频生成流水线

> 英文题目：*[Vibrics: Evaluating, Diagnosing, and Refining Video Generation Pipelines](https://arxiv.org/abs/2612.12662v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.3/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Haowen Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Haoran Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuexiang Xie：机构信息未能在本次解析中与作者逐人可靠绑定
- Can Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Shasha Guo：机构信息未能在本次解析中与作者逐人可靠绑定
- Liang Pang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xuanrui Lin：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhaoyang Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yaliang Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Huawei Shen：机构信息未能在本次解析中与作者逐人可靠绑定
- Xueqi Cheng：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 用户以开放式请求加参考媒体描述想要的视频，改写器将请求转为生成提示，生成器再据此产出视频。视觉上好看的视频仍可能偏离原始请求，例如改写时丢掉卡通风格与英文标签要求，或生成时把 Rain 拼成 Rian。现有评估器多只看终版视频，用固定维度打分，无法保证不同改写路径之间的可比性，也无法定位未满足需求究竟丢在改写阶段还是生成阶段。人类整体偏好还与叙事、节奏与声音的配合有关，简单的属性加总难以解释同样的分项得分对应不同的整体选择。

**核心思路与方法架构：** 与直接对改写后提示或终版视频打分的最接近基线相比，Vibrics 的增量是为每个请求构建一份共享且在查看候选前冻结的评分细则 Rubric，并用同一份标准贯穿提示、过程记录与视频的跨阶段判断。以水循环例子为例，同一份 Rubric 同时检查改写提示是否保留标签与风格要求，以及视频是否真正呈现拼写正确的 Rain。构建时两个视觉语言模型分别从互补视角提出原子化标准，融合后用独立的构建示例打磨验收条件并配挑战问题，再按阶段分配取证要求。判分时评审智能体 Judge Agent 按标准定位证据，文本用文本模型，视觉与时序用视觉语言模型，声音与视听关系用音频多模态模型，可测量的时长与比例用程序化检查，时序要求必须同时看到状态与先后关系。视频得分给出请求满足度 Fulfillment 为适用视频标准均值，视觉工艺质量 Craft 为各视觉维度内先平均再跨维度平均，两者等权平均为综合效用 Utility，另有一路整体性评价结合标准结论与视听证据比较同一请求内的候选。诊断把同一需求的跨阶段判断链接起来，Vibrics-Refine 据此改写全局场景描述加分段事件的生产计划，再用同一生成器与原设置重新生成并用冻结 Rubric 复评。

**关键实验与核心代价：** 在 120 个请求的人类对齐比较中，Vibrics 整体性评价的平均排序准确率为 74.68%，高于 VideoArgus 的 66.43%，而相关性仍低于专家间一致性。Rubric 引导将 0-10 分制下三次重复评分的标准差从 0.48 降为 0.13，显示稳定性提升。在 300 个初始视频的精修比较中，Vibrics-Refine 的 Fulfillment 为 85.15，Utility 为 76.61，高于 VISTA 的 78.39 与 72.54，两位专家独立五选一排名中其首位份额为 54.38%，高于 VISTA 的 17.08%。代价方面，单视频标准级评估平均耗时 8.6 分钟，且部分外部质量指标未同步领先，例如 VBench 成像质量初版视频的 66.50 高于精修后的 66.07，VideoScore2 视觉质量 Free-form 的 4.21 高于 Vibrics-Refine 的 4.16，人工为两名专家的 0-10 分整体满意度盲评，无大规模众包验证。

**适用边界与深读导览：** 结论成立依赖于 240 个请求、5 种提示源与 5 种生成器交叉的 6,000 个视频与冻结 Rubric 的成对比较，以及两名专家在隐藏管线身份下的盲评，覆盖广告、短剧与教育等场景但仍以 5 秒、10 秒或 15 秒短时长与受控生成设置为主。未覆盖场景包括长时叙事、实时部署约束、更多样审美群体与两名专家之外的统计不确定性，8.6 分钟的单视频评估成本也限制大规模在线使用。建议深读时沿同一需求追踪提示保留与视频实现的分歧，核查 Fulfillment 提升是否伴随 Craft 回落以及整体性判断如何调和两者冲突。

## 🔗 开源与复现资源

- 代码相关资源：<https://anonymous.4open.science/r/vibrics-523B/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 开放请求到成片：只看终片为何无法定位失效

#### 开放请求与两类失效

用户通常用开放式文字加参考图片、文档、音频或源视频描述想要的视频，而非直接给出生成器可用的提示词。HeyGen 与 InVideo 一类创作平台会先把这类请求改写为生成提示词，再调用生成器成片。请求侧重生产目标而非模型可用的措辞，文档提供事实依据，图片确定主体身份，源视频提供剪辑与合成素材。终片即使画面精美，也可能偏离原始意图，水循环卡通要求卡通风格与每阶段可读英文标签，任何一步丢失都不算合格。

同一条请求会因改写路径不同走向不同失效。候选 A 在提示词中保留了标签要求，却把 Rain 渲染为 Rian，属于生成阶段失效。候选 B 在改写阶段就省略了卡通风格与标签要求，属于改写省略。两者终片都不合格，但责任阶段完全不同。若只对终片打分，无法区分改写丢失与生成失败，也无法判断应补写提示词还是调整生成表达，因而无法给出针对性修复方向。

#### 可比评估的尺度要求

现有终片评估器主要覆盖视觉质量与输入保真度。VBench 与 VideoScore 侧重预设维度打分，VideoArgus 与 RAVEN-Eval 开始引入任务细则与证据报告，但原文对比指出它们均不支持跨阶段分析与改写比较。预设维度难以表达每条请求的细粒度需求，对改写后提示词打分又会丢失原始要求，导致不同改写路径之间缺乏可比的共同尺度，也难以定位同一需求究竟在哪一阶段丢失。

论文把流水线形式化为原始请求 \(x\) 经改写器得到提示词 \(p\)，再经生成器得到视频 \(v\)。核心问题是在改写器会改写、省略或强化需求的条件下，如何用同一套源自原始请求与参考媒体的尺度同时衡量终片满足度与视觉质量，并把同一需求在提示词、过程记录与视频中的判定关联起来。Vibrics 与配套的 6,000 条视频基准正是为这一跨阶段可比评估与故障定位而设计，同一请求下全部候选共用同一套冻结细则。

这一定义还隐含可比性要求，所有候选必须在评分前冻结细则。若针对每条改写后提示词各自立尺度，省略越多反而越易得高分。冻结细则迫使评估回到原始请求与参考媒体，既能比较不同改写器经同一生成器的效果，也能比较同一提示词经不同生成器的效果。跨阶段关联进一步区分改写省略与提示词保留但视频未实现两种失效，为后文诊断保留哪些成功要素、修订哪些未满足需求提供共同锚点。

终片判定分为请求满足度与视觉质量两个侧面，前者衡量细则中源自请求的视频准则是否实现，后者按渲染、构图、运动与一致性等维度衡量画面质量，两者平均为综合效用。同一需求在提示词、过程记录与视频中的判定相互关联，由此区分改写省略与生成未实现，并为修订生产计划指明保留与改写的对象。

### Vibrics 总览：共享冻结细则串起评估与改进

要理解 Vibrics，先抓住一条主线，同一请求的所有候选共用一套在看片前冻结的细则。下段示意图用儿童水循环例子贯穿改写、生成、评审与改进，左侧展示两条改写路径，中间是冻结细则表，右侧是结构化得分，底部是改进闭环与基准规模，便于对照后文三类分数与两类失效。

[![原论文 Figure 1：Vibrics evaluates candidates against a shared rubric frozen before scoring.](https://arxiv.org/html/2612.12662v1/fig1_overview.png)](https://arxiv.org/html/2612.12662v1/fig1_overview.png)

*论文图 1：水循环双候选对照与共享冻结细则打分及改进闭环示意（原论文 Figure 1）。*

图中候选 A 保留卡通与顺序但标签错误，细则判卡通风格通过、水循环顺序通过、标签正确性失败，视觉质量得 80 分，对应实现度 66.7 分、工艺 80.0 分与综合 73.3 分。候选 B 以电影感海面替代卡通且无标签，卡通与标签均失败，实现度仅 33.3 分，但工艺达 90.0 分，综合 61.7 分。底部改进条显示保留有效风格与顺序、修正 Rain 拼写后重生成，同生成器同设置下复评，页脚标注 6,000 条视频与 120 组人工五选一中改进法首位率 54.38% 对 VISTA 17.08%。

从制品流看，输入为文本加参考媒体，改写器输出提示词与可选过程记录，生成器输出 5 秒、10 秒或 15 秒视频，目标分辨率为 720p，宽高比覆盖 16:9、9:16 与 1:1。评审智能体不改细则，只按冻结接受条件取证判定。同一需求在提示词阶段判保留与否，在视频阶段判实现与否，两阶段判定关联即得改写省略或生成未实现。原文未披露像素级张量形状、帧率与采样步数，本解读不虚构这些维度。

视频得分含实现度 \(F\)、工艺 \(C\) 与均值综合 \(U\)，另有整体评价捕捉叙事、构图、运动、节奏与声音的相互作用。诊断报告记录未满足项与应保留优点，改进模块据此改写全局描述加分段事件的制片计划，转为新提示词后用同一生成器与原始设置重生成，并用同一冻结细则复评，以比较哪些需求被修复、哪些仍未满足以及原有优点是否保持。

该闭环的关键是比较基准不动。初版与改进版视频接受同一套细则检验，细则级判定可逐条对照修复情况。若综合分上升但实现度不变，则提升来自画面而非需求满足。若实现度上升而工艺下滑，则需权衡修复是否损伤构图，这种分离正是后文坚持分开报告两项分数的原因。

### 评分细则构建、证据评审与结构化计分

#### 双写者提议与精炼分派

细则构建分三步。提议阶段由两个视觉语言模型从互补视角独立分析原始请求与参考媒体，把需求拆为原子需求。原子需求指可独立判定且不可再分，如大屏点亮并播放产品动画含点亮过渡与动画播放两个可独立失败的判定。每个候选细则写明接受条件、原始出处与所需证据，融合模型再合并重叠、解决分歧并保留有出处支撑的差异需求。

下图展示从请求到视频、从细则构建到评审再到改进的完整工作流，重点看中间细则如何提议、精炼与分派，以及右侧评审智能体如何分三步取证判定。结合该图可一次看清提示词、过程记录与视频三类证据分别进入哪一类评审器，为后文公式中两类得分的来源打下基础。

[![原论文 Figure 2：Vibrics workflow. Request to Video produces a rewritten prompt, available process records, and a…](https://arxiv.org/html/2612.12662v1/fig2_method.png)](https://arxiv.org/html/2612.12662v1/fig2_method.png)

*论文图 2：从请求到视频的流水线与细则构建评审改进工作流（原论文 Figure 2）。*

图中细则构建先合并双写者提议，再用独立构建轮次的示例提示词与视频精炼接受条件而不引入无出处需求，并为易错实现配挑战问题。大屏点亮例子要求画面从暗变亮，仅常亮不算满足，挑战问题反问是否未展示过渡。分派环节把同一需求映射为提示词细则、过程细则与视频细则，适用请求类视频细则计入实现度，视觉质量类计入工艺，提示词与过程判定只用于诊断。右侧评审先做时间概览再按需细看区间，并可查音频、对照参考图与程序化测量交付规格。

#### 取证判定与计分目标

评审分证据定位与细则判定两步。提示词与过程证据取自改写文本与执行记录，视频证据取自时序概览加关键区间复核，时序需求必须同时看到状态与时序关系。判定按冻结接受条件或 0 分到 10 分档位执行，文本模型看提示词与记录，视觉模型看画面与时序事件，音频模型处理声音与视听关系，程序化检查核验时长、宽高比与分辨率。结构化计分目标是把 \(s_{\ell}\) 与 \(s_{d}\) 两类 0 分到 1 分归一化得分分别聚合成实现度 \(F\) 与工艺 \(C\)，其中 \(\mathcal{L}_{T}(x)\) 为请求 \(x\) 的适用视频细则集，\(\mathcal{F}\) 为适用视觉维度集，\(D_{f}\) 为维度 \(f\) 下适用方面集。

\[\begin{aligned} \displaystyle F \displaystyle=\frac{1}{|\mathcal{L}_{T}(x)|}\sum_{\ell\in\mathcal{L}_{T}(x)}s_{\ell}, \\ \displaystyle C \displaystyle=\frac{1}{|\mathcal{F}|}\sum_{f\in\mathcal{F}}\frac{1}{|D_{f}|}\sum_{d\in D_{f}}s_{d}. \end{aligned}\]

该式的统计直觉是等权平均。\(F\) 对每条适用请求细则等权，缺失关键元素按失败计而非剔除，避免以分母缩小掩盖缺失。\(C\) 先在维度内平均再在维度间平均，使渲染、文字呈现、构图、物理运动、摄影、主体一致性与残留伪影等维度权重相等，防止方面多的维度主导总分。极端下，若全部细则满分则 \(F\) 为 1，若关键需求全部失败则 \(F\) 趋 0，若某维度无适用方面则不参与平均。\(F\) 与 \(C\) 取均值得综合 \(U\)，\(U\) 以 0 分到 100 分呈现用于流水线比较，\(F\) 与 \(C\) 分开报告以区分满足度提升与画质变化，细则级判定同时流入诊断报告以指导保留优点与修复缺口。

### 与专家一致性及流水线横向比较

#### 总体对齐与系统排序

评测在 120 个人工标注请求上展开，2 位专家在随机顺序与隐藏流水线身份下独立给出 0 分到 10 分的实现度、视觉质量与总体满意度，总体分直接打分而非由前两项派生。排序准确率只统计专家评分不等的视频对，预测持平计错，相关系数与排序准确率先在请求内计算再跨专家与请求平均。请求选择优先保证标注覆盖完整，同一请求内重复视频内容只计一次。专家间总体排序一致性为 70.57%，细则支持率超 97%，为自动方法提供参照上限，也说明总体偏好本身存在分歧空间。

| Evaluator | Ordering accuracy ↑ Expert A | Ordering accuracy ↑ Expert B | Ordering accuracy ↑ Avg. |
| --- | --- | --- | --- |
| VideoArgus | 65.41 | 67.45 | 66.43 |
| Vibrics (Utility) | 72.41 | 75.56 | 73.99 |
| Vibrics (Holistic) | 73.16 | 76.19 | 74.68 |
| Human–human | 66.85 | 74.28 | 70.57 |

精简表显示 Vibrics 整体评价排序准确率平均达 74.68%，实现度综合达 73.99%，超过 VideoArgus 的 66.43%，更远超 CLIPScore 的 54.54% 与 VideoScore 的 41.13%。原文完整 Table 2 另报告肯德尔、斯皮尔曼与皮尔逊相关，Vibrics 整体评价三项分别为 45.89、58.53 与 60.24，同样为所评自动方法中最高，但仍低于专家间一致性的 54.24、65.42 与 69.35。分维度看，实现度与专家肯德尔相关达 0.460，工艺仅 0.314，说明视觉质量判断更主观。在实现度与工艺指向不同视频的冲突比较中，整体评价排序准确率从 65.6% 提升至 68.3%，同生成器强共识比较从 76.7% 提升至 79.8%，体现整体推理对细粒度偏好的补充作用。

| Method | Utility | Holistic | Human |
| --- | --- | --- | --- |
| APE | 65.83 | 66.56 | 69.79 |
| Structured Skill | 54.27 | 56.56 | 46.04 |
| Seedance | 78.24 | 74.12 | 83.24 |
| HappyHorse | 73.76 | 75.89 | 76.46 |
| LTX 2.5 | 2.08 | 4.69 | 2.27 |

精简胜率表显示三类评价一致把 APE 列为最强提示词来源，综合胜率 65.83%、整体评价胜率 66.56%、人工胜率 69.79%，SCMAPR 与 Structured Skill 分列其后，VPO 与 Direct 明显偏低。生成器侧 Seedance 与 HappyHorse 在三类评价中均居前 2 位，LTX 2.5 仅 2.08% 到 4.69%，为明确短板。专家侧改写增益从 Seedance 的 -6.5 分到 LTX 2.5 的 +14.6 分，呈现明显的生成器依赖。下图展示同请求视频对的人类偏好分布，行方向为工艺对比，列方向为实现度对比，颜色区分偏好归属，中心格对应两项评分相同仍出现分歧的情形，为下一段解读提供像素依据。

[![原论文 Figure 4：Preferences for same-request video pairs.](https://arxiv.org/html/2612.12662v1/fig_human_preference.png)](https://arxiv.org/html/2612.12662v1/fig_human_preference.png)

*论文图 4：同请求两视频偏好分布：行列分别对比工艺与实现度，中心格为分项相同仍有分歧的比例（原论文 Figure 4）。*

该图共九格，蓝色表示偏好 A，橙色表示偏好 B，中间白色格为 46.5%。当两维度同向时，偏好跟随共同方向的比例达 93.7%，位于右上与左下两角。当两维度冲突时，偏好实现度更高者的比例为 54.0%，偏好工艺更高者的比例为 28.1%，其余为持平。当两项评分完全相同时，仍有 46.5% 的比较出现不同总体评价，说明相同分数组合可对应不同观看体验。叙事、构图、运动、节奏与声音随时间的相互作用在此显现，这也是引入整体评价的重要依据，结构化分数则保留可解释的诊断线索。

#### 偏好结构与分项分离

从像素看，该偏好图行表工艺对比、列表实现度对比，上下对称、左右对称。中间行与中间列交汇处为 46.5%，其上下相邻两格均为 64.6%，左右相邻两格均为 76.9%，外角两格为 93.7%，中间边缘两格为 54.0%。这种对称分布表明标注时已对 A 与 B 的朝向做对称处理，分母包含持平比较。对角方向的一致性最强，冲突方向则更分散，工艺单独占优时不足以稳定决定总体偏好，实现度单独占优时也只有约半数转化为总体偏好，说明总体满意度无法由两项均值简单代替。

跨 20 组与 Direct 的配对比较，实现度平均绝对变化为 8.42 分，工艺仅 3.12 分，人工侧为 9.39 分对 3.46 分，证实改写主要影响需求满足而非画面质量。自动评价在 20 组改写器与生成器组合中 19 组与专家变化方向一致，完整基准上同样复现该趋势。公平性上，同一请求 25 条流水线共用同一冻结细则，固定生成器比较改写器，固定提示词比较生成器，胜率按请求内配对、持平计半胜再平均。细则在评分前冻结，避免针对改写后提示词漏检原始需求，保证不同流水线使用同一判据。

代价是细则构建与逐条取证开销大，单视频评审平均 8.6 分钟，不含生成耗时。稳定性上，三次重复评分下自由评价标准差为 0.48，细则聚合后降至 0.13，显著压缩随机波动。细则按请求构建一次后可在多条流水线间复用，新增生成器可直接复用提示词与细则，新增改写器只需补充提示词。未胜出项同样明确，Wan 2.7 人工胜率仅 37.60% 但整体评价胜率达 60.64%，MiniMax-H3 则相反，说明自动整体评价与人工排序在个别生成器上存在背离，需结合分项分数与人工复核选型。

### 细则增益、稳定性与诊断改进效果

#### 细则增益与评审稳定性

细则的作用经匹配候选对照验证。以 Codex 为自由打分对照，Codex 加 Vibrics 细则证据与细则聚合两种变体在 Qwen3.8-Max 上把总体排序准确率从 56.85% 提升到 67.76% 与 69.79%，在 Qwen3.8-Flash 上从 61.33% 提升到 71.70% 与 69.31%，视觉质量排序亦提升约 7.0 到 10.1 个百分点，但两种细则用法之间无稳定优劣。三次重复打分标准差从 0.48 降到 0.13。固定细则替换评审模型仍保 72.8% 对 73.5%，双换后为 70.9%，显示增益主要来自显式细则与证据而非单一模型。

改进实验用 20 个请求、5 种提示词来源与 3 种生成器的 300 条初始视频，每法每条只生成一个候选，固定生成器、时长、宽高比、设置与种子。重采样几乎不改变综合分，自由改写、VQQA 与 VISTA 均有提升。下表精简展示专家排序与附加质量指标，完整比较含 2 位专家分列排名。

| Method | Mean rank ↓ Expert 1 | Top-1 ↑ Expert 1 | Win rate ↑ Both | VBench Motion ↑ |
| --- | --- | --- | --- | --- |
| Initial | – | – | – | 98.68 |
| Free-form | 3.37 | 10.83 | 42.92 | 98.74 |
| VISTA | 2.81 | 19.17 | 52.97 | 98.82 |
| Vibrics-Refine | 2.10 | 52.92 | 72.66 | 98.80 |

精简表显示 Vibrics-Refine 平均名次为专家 1 的 2.10 名与专家 2 的 2.08 名，首位率分别为 52.92% 与 55.83%，对四法平均胜率达 72.66%，远超 VISTA 的 52.97% 胜率与 19.17% 及 15.00% 首位率。2 位专家肯德尔相关为 0.587。VBench 运动平滑度各法均在 98.68 到 98.82 之间，美学质量反而以初始视频 53.60 为最高，说明部分质量指标并不跟随实现度提升。下表按生成器拆分结构化得分以检验一致性。

| Method | Wan 2.7 U | MiniMax-H3 U | LTX 2.5 U |
| --- | --- | --- | --- |
| Initial | 71.98 | 70.97 | 57.44 |
| VISTA | 75.83 | 76.25 | 65.35 |
| Vibrics-Refine | 80.81 | 81.00 | 67.81 |

该精简表仅保留三组综合分，便于对照改进幅度。Vibrics-Refine 在 Wan 2.7、MiniMax-H3 与 LTX 2.5 三组分别为 80.81 分、81.00 分与 67.81 分，均高于 VISTA 的 75.83 分、76.25 分与 65.35 分，以及初始视频的 71.98 分、70.97 分与 57.44 分。三组内部均呈现初始最低、VISTA 居中、改进法居首的格局，表明增益并非依赖某一生成器特性。结合前文完整结构化得分可知，实现度提升是综合分拉开的主要来源，工艺分变化相对平缓，因此该表差异更多反映需求满足程度而非单纯画面质量波动。

#### 跨生成器一致性与案例证据

按生成器拆分，Vibrics-Refine 在 Wan 2.7、MiniMax-H3 与 LTX 2.5 三组综合分分别为 80.81 分、81.00 分与 67.81 分，每组领先次优基线 2.5 到 5.0 分。实现度较初始提升 12.5 到 17.5 分，工艺提升 3.2 到 6.0 分，即使经 APE 优化的提示词仍能获益。下图以 15 秒田径广告为例对照初始、自由改写与改进后在相同时间戳的表现，重点看终点线事件是否被补回。

[![原论文 Figure 11：Matched video frames: Initial and Free-form focus on running; Vibrics-Refine depicts the finish…](https://arxiv.org/html/2612.12662v1/figs/fig_app_sports_refinement_equal.png)](https://arxiv.org/html/2612.12662v1/figs/fig_app_sports_refinement_equal.png)

*论文图 11：田径广告初始自由改写与改进后同时间戳帧对比（原论文 Figure 11）。*

图中初始与自由改写 4 帧均聚焦奔跑，未呈现冲线，综合分分别为 64.69 分与 67.19 分。改进后在 10.5 秒呈现正面冲破终点带，在 15.0 秒呈现赛后状态，综合分达 77.63 分，细则实现度从 64.38 分升至 78.12 分。但请求中的定格结束帧仍未实现，产品发布例子中点亮大屏修复后极简构图亦受影响。原文完整 Table 20（本精简表未列出）另报告主体背景一致性等指标，改进法在对齐与主体背景一致性领先，部分质量项仍由其他方法占优，说明修复具有针对性而非全面碾压。

### 适用边界、复现核对与工程选型

结论成立依赖若干前提。人工参考仅来自 2 位受酬专家在 120 个请求上的独立打分，6,000 条视频中仅该子集有人工总体分，其余比较依赖自动分。请求覆盖广告、短剧、科普、舞蹈与政企等场景与 5 秒到 15 秒、720p 3 种宽高比，未验证长片、交互式生成或更高分辨率。专家总体偏好直接打分，与实现度工艺加权综合在概念上不同，整体评价的比较排序还会在同分时借助证据二次区分。

改写增益具有生成器依赖性，Seedance 与 HappyHorse 上 4 种改写平均相对 Direct 为负，MiniMax-H3、Wan 2.7 与 LTX 2.5 上为正，LTX 2.5 人工增益达 14.56 分而 Seedance 为负 6.46 分。提示词阶段缺失率 Direct 为 1.0%，4 种改写为 3.1% 到 17.7%，即使保留也可能未实现。音频缺失可独立导致失败，如水袖舞无音轨致伴奏项失败。这些效应在新生成器、新改写器或新时长下需重测，不宜直接外推。

复现方面，作者资源当前可用，已公开实现仓库含冻结细则、提示词、视频、过程记录、判定证据与匿名人工分及聚合审计脚本。底层评审与改写模型为 Qwen3.8 系列与 DeepSeek-V4.1-Flash 等第三方模型，需另行获取并固定版本与采样设置。原文披露单视频评审平均 8.6 分钟，细则一次构建多流水线复用，新增生成器可复用提示词与细则，新增改写器需重跑提示词但复用细则。权重是否提供下载与一键运行脚本原文未披露，应按仓库说明核对。

选型上，若目标是满足开放需求，优先保留 APE 一类结构化规划与检索改写，并用实现度与工艺分开跟踪，避免被综合分掩盖画质下滑。若终片已满足主要视觉要求但缺关键事件或信息，基于细则诊断的计划改写比重写提示词更有效，但需接受单次重生成仍可能遗留定格、构图等次要缺陷。终片评估应以冻结细则加人工抽检为准，自动分不能替代主观判断，关键上线前仍需人工确认最重要的失败是否真正修复。

教学例子需标出，水循环 Rian 拼写、产品发布点亮过渡与田径冲线 3 例均为原文提供的诊断改进示例，不代表所有请求都有同等幅度的修复。工程落地时应先在目标生成器上小规模复测改写增益方向，再决定是否启用自动改写与诊断改进，避免在强生成器上引入负增益。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：240 个开放请求覆盖广告短剧科普舞蹈政企等场景，含纯文本档参考图文音源视频与首末帧，5 秒 10 秒 15 秒三种时长与三种宽高比，5 种提示词来源乘 5 种生成器共 6,000 条视频，其中 120 个请求有两位专家独立打分
- **算力与训练耗时**：原文未披露评审与生成所用 GPU 型号数量与总耗时，仅报告单视频细则评审平均 8.6 分钟且不含生成耗时，细则一次构建多流水线复用
- **核心超参数与配置**：无模型权重训练阶段，底层大模型参数冻结，仅生成细则文本与诊断报告，结构化分用 0 分到 10 分档位归一化到 0 分到 1 分再等权平均，综合取两项均值并以 0 分到 100 分呈现
- **推理速度与部署开销**：逐细则并发取证评审，单视频平均 8.6 分钟，新增生成器可复用提示词与细则，新增改写器需重跑提示词但复用细则，输入与设置不变时既有判定可复用
- **开源产物与协议状态**：作者资源当前可用，已公开实现仓库含请求细则提示词视频过程记录判定证据与匿名人工分及聚合审计脚本，底层评审与生成模型需另行获取并固定版本
- **附录与补充材料要点**：附录详述模型配置细则表示例证据通道视觉维度表请求构成专家协议稳定性替换试验整体评价比较与田径水袖舞汽车三组诊断改进案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12662v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：整体性排序准确率 74.68% 超 VideoArgus 的 66.43%，Utility73.99% 亦超 66.43%，但相关性仍低于人类间一致性。

- 核心优势：精修 Fulfillment 以 85.15 超 VISTA 的 78.39，Utility 以 76.61 超 72.54，首位份额 54.38% 超 17.08%，重采样对照几乎无变化。

- 核心优势：Rubric 引导将三次重复评分标准差从 0.48 降至 0.13，固定 Rubric 替换 Judge 后仍保持 72.8% 排序准确率。

- 主要短板：部分外部质量指标未同步领先，VBench 成像初版 66.50 高于精修 66.07，VideoScore2 视觉 Free-form 的 4.21 高于精修 4.16。

- 主要短板：人类参照仅两名专家且精修排名专家间 Kendall 仅 0.587，单视频 8.6 分钟评估成本限制大规模在线使用。

- 主要短板：音频仅经由多模态模型观察而无独立音频质量标尺，匿名仓库未提供可核验的长期可用性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
