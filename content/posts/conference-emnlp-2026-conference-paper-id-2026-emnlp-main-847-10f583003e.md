---
title: "Why Can’t They Remember? Uncovering Representation and Retrieval Bottlenecks in Multi-Turn Acoustic Memory"
date: 2026-12-03
draft: false
description: "针对多轮对话中环境声比语义更快被遗忘的问题，EnvMem 以固定声学锚点与配对探针量化出三款模型在 16 轮时相对衰减达 +8% 至 +12%，并以深层仍可解码与干净供体替换挽回至 0.75 的证据指向表征轨迹漂移而非注意力缺失，代价是单人合成单锚点的受控条件与事后干预不可直接部署。"
tags: ["基准测试", "激活因果干预", "表示探测", "音频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多轮对话中环境声为何记不住：受控基准与表征漂移诊断"
paper_digest_original_title: "Why Can’t They Remember? Uncovering Representation and Retrieval Bottlenecks in Multi-Turn Acoustic Memory"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.847"
paper_digest_workbench_source_sha256: "412e2ddeff13787a5d2c3d7a96ac65b00fcc732aa3cfe87750d367af498292cb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.847/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.847.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多轮对话中环境声比语义更快被遗忘的问题，EnvMem 以固定声学锚点与配对探针量化出三款模型在 16 轮时相对衰减达 +8% 至 +12%，并以深层仍可解码与干净供体替换挽回至 0.75 的证据指向表征轨迹漂移而非注意力缺失，代价是单人合成单锚点的受控条件与事后干预不可直接部署。"
paper_digest_reader_sections: [{"heading":"多轮声场景下语义记得住环境声记不住","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EnvMem 用固定锚点与配对探针制造可比的记忆时钟","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"十类环境声与单人合成语音如何组成四千条受控样本","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"深层仍可解码与跨层偏离如何指向轨迹漂移","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"声学衰减更快且起点不同的完整行为证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"注意力无效与表征替换挽回的因果对照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成控制的代价与可复现前提下的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Melbourne"],"name":"Yang Xiao"},{"affiliations":["The University of Melbourne"],"name":"Siyi Wang"},{"affiliations":["KAIST"],"name":"Han Yin"},{"affiliations":["The University of Auckland"],"name":"Hong Jia"},{"affiliations":["UNSW Sydney"],"name":"Vidhyasaharan Sethu"},{"affiliations":["The University of Melbourne"],"name":"Eun-Jung Holden"},{"affiliations":["The University of Melbourne"],"name":"Ting Dang"}]
paper_digest_abstract_sha256: "159f3981ba57c040b547c9126df320ccaed09341554a4e45fb637978c4f6f88f"
paper_digest_sidecars: {"citation.bib":{"sha256":"cb7ae167dbb37724dda6d1b92f7992c1b36260d838c944b8cd690591c256cc1b","url":"/audio-research-portal/client/papers/2026-12-03/conference-10f583003eff917abe2d7eca/citation.bib"},"citation.json":{"sha256":"65eb170c6f9b598c18d2366f7ebceec1d40ed583bf69468e337a8cb871ca7c49","url":"/audio-research-portal/client/papers/2026-12-03/conference-10f583003eff917abe2d7eca/citation.json"},"citation.ris":{"sha256":"53b5c84186b31fba15ac923c106dfa255720a067e6602c61a882d41218f7f60c","url":"/audio-research-portal/client/papers/2026-12-03/conference-10f583003eff917abe2d7eca/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ab7f887b6e3501015e8b6986b367ea2596a8baddbe1b88ab9e2434c8037613bf","url":"/audio-research-portal/client/papers/2026-12-03/conference-10f583003eff917abe2d7eca/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.847"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.847"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.847"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.847/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.847.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "451076704bb31e41c19b22eb167633a3c2e589adf12cc25d3d0b661b289ce809"
paper_digest_api_reader_plan_sha256: "1a7bc3dcf2925cf986128edc21644d5ea85846e347680f68668eb9ae97faa1d1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9d7a7c284dcd07ede863c7ab2db766310cdde2b95e2f5c550fc64233c94503b1"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6b114a8db72731f36608ceee331727c3b001825a3c140e455ccb436a398c52a7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b4a9c3fb45ccb910ae034e22f8a0adcdf94c6204125a4b97192f6003d55b044a"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8f4ad9d13c6e5055e77db5212725625ea996354bfdb1387a1f59bc99b39a6782"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多轮对话中环境声为何记不住：受控基准与表征漂移诊断

> 英文题目：*Why Can’t They Remember? Uncovering Representation and Retrieval Bottlenecks in Multi-Turn Acoustic Memory*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.847`
> DOI：`10.18653/v1/2026.emnlp-main.847`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.847/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.847.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 3.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yang Xiao：The University of Melbourne
- Siyi Wang：The University of Melbourne
- Han Yin：KAIST
- Hong Jia：The University of Auckland
- Vidhyasaharan Sethu：UNSW Sydney
- Eun-Jung Holden：The University of Melbourne
- Ting Dang：The University of Melbourne

## 📌 核心摘要

**问题与瓶颈：** 大型音频语言模型 (large audio language model, LALM) 需同时处理语音语义与雨声、汽车喇叭等非言语环境线索，多轮对话要求模型在后续轮次仍能回忆首轮声音。现有单轮短上下文感知尚可，但在多轮延伸中出现不对称遗忘，语义事实保留较好而环境声迅速丢失。既有自然对话评测把语音与环境声交织在不同位置，无法区分是初始感知不足还是跨轮记忆衰减，也无法定位是表征丢失还是检索失败。

**核心思路与方法架构：** 核心洞察是把多轮声学遗忘拆为表征是否还在与注意力是否取对两件事，若深层仍可线性解码而注意力对照无效，则瓶颈在表征轨迹漂移而非路由。第一步构建受控多轮样本 EnvMem：首轮用户音频为 16 kHz 单音色合成语音与 10 类环境声之一按 10 dB 信噪比 (signal-to-noise ratio, SNR) 混合的唯一声学锚点，中间轮为不引入新环境声的填充对话，末轮为文本形式 4 选 1 探针问题，同一音频配对声学与语义两类探针，共 4,000 个评测实例以隔离模态特异性衰减。第二步冻结 Qwen2.5-Omni 等 3 个 LALM 本体做行为对照，并在解码位置对冻结隐状态逐层训练 10 分类线性探针，结合跨层中心核对齐 (centered kernel alignment, CKA) 追踪声学信息在浅中层延迟整合、深层恢复的轨迹，判断是信息擦除还是可及性下降。第三步在同一失败与成功配对样本上统计锚点注意力占比与容纳 90% 注意力的 cov90 集中度，再用干净同类供体在第 25 层附近改写深层激活做激活补丁，并以错类供体、污染自向量与锚点增强、填充抑制、随机跨度注意力掩膜为对照，从而把表征修复与注意力操控的因果效应分开。

**关键实验与核心代价：** 在 EnvMem 的 N = 16 长上下文条件下，Qwen2.5-Omni 声学准确率从 N = 2 基线的 0.70 降至 0.56，同期语义准确率从 0.92 降至 0.84，相对退化差距 Δ 为 +12%，表明声学遗忘快于语义，Kimi-Audio 与 Qwen2-Audio 在 N = 16 时 Δ 均为 +8%。深层线性探测在 N = 16 第 25 层仍达 70%，失败子集仍达 48%，明显高于 10 类 chance 水平 0.10，干净同类供体补丁把 Qwen2.5-Omni 失败子集准确率从基线 0.13 提升至 0.75，而错类供体 0.17 与污染自向量 0.22 仍接近基线。注意力放大的最大提升约 +3.7 个百分点，与随机跨度对照的 +1.3 个百分点相当且 95% 置信区间包含零。本文为问答准确率评测，不涉及人工主观 MOS 听测，也不使用 UTMOS/DNSMOS 等神经代理指标。原文未提供训练、推理时延、吞吐或显存成本，干预为诊断性改写，不构成可部署方案。

**适用边界与深读导览：** 结论成立前提是单合成音色、单锚点、固定 SNR 与受控文本模板，未覆盖多声源叠加、时变事件、自发语音与真实信道噪声。5 dB 与 20 dB 下趋势保持，Δ 分别为 +9% 与 +15%，默认 10 dB 为 +12%，绝对数值会变化，不宜外推为自然部署性能。欲深究相对退化定义、探测与对齐协议及补丁对照设计，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多轮声场景下语义记得住环境声记不住

大音频语言模型已能同时处理语音与环境声，但多轮对话带来新的记忆负担。首轮出现的汽车喇叭、雨声或婴儿啼哭等非语言线索需要在后续多轮填充对话后仍被准确回忆这对安全监控等需持续感知场景的任务十分关键。已有工作发现模型对语义内容保持较好却会随轮数增加逐渐丢失环境声形成不对称遗忘。

此前多轮评测多用自然交互语音与环境声在不同轮次交织出现缺乏清晰的时间锚点。当声学事件散布在各轮时很难判断性能下降来自跨轮记忆衰减还是来自重复暴露、话题干扰或说话人变化。这种纠缠使模态特异的衰减无法量化也无法把表征丢失与检索失败两种机制分开。

#### 受控框架把声学线索固定在首轮

为实现相同时间跨度下的直接比较论文构建 EnvMem 受控框架。每条样本为多轮口语对话首轮用户话语混入一种环境声作为声学锚点混合信噪比固定为 10 dB 中间轮只加入无新环境声的填充对话末轮以文字提问分别探测环境声或首轮语义事实。轮数为 2 时为起始对照模型在接收锚点音频后立即接受提问由此区分初始感知差异与跨轮衰减。

声学事件取自 ESC-50 数据集的 10 个类别覆盖天气水声、机械、生物发声与瞬态冲击 4 组质地既有连续背景纹理也有瞬态事件。文本模板由 GPT-4o 按 8 个日常生活话题生成声学探测与语义探测均为四选一文字提问且共享同一段音频上下文。全部话语采用单一合成音色并重采样至 16 kHz 中间轮经过关键词过滤以避免文字泄露环境线索每种上下文长度各设 50 个独立对话模板。

该框架覆盖 4 种上下文长度声学探测与语义探测各 2,000 条共 4,000 个评测实例。评测对象为 Qwen2.5-Omni、Qwen2-Audio 与 Kimi-Audio 均支持原生多模态融合与白盒探测。评价采用准确率并以相对退化量 \(\Delta(N)\) 刻画声学下降相对语义下降的超额部分。起始轮已见感知差距 Qwen2-Audio 声学准确率为 0.39 而语义准确率为 0.90Qwen2.5-Omni 与 Kimi-Audio 声学结果分别为 0.70 与 0.57。随 \(N\) 增至 16Qwen2.5-Omni 语义准确率由 0.92 降至 0.84 声学准确率由 0.70 降至 0.56 对应 \(\Delta(N)\) 为 +12% 其余 2 模型在长上下文同样呈现正向差距。

#### 深层探测把保存与调用区分开来

表征层诊断关注隐状态是否保留可解码信息。论文对每一层 \(\ell\) 的末查询标记训练 10 类线性分类器该标记是生成时的活跃推理状态因而探测的是远端锚点能否被纳入生成通路。短上下文在第五层附近已达 50% 准确率而 \(N = 8\) 与 \(N = 16\) 在中层长期停留于 20% 附近直至第十六层至第二十一层才陡升深层第二十五层在 \(N = 16\) 仍达 70% 仅略低于 \(N = 2\) 的 80%。

即使限定为回答错误的试次第二十五层仍达 48% 远高于 10% 的随机水平说明容量本身并非主要限制。跨层相似度比较同类环境声下的失败长上下文、成功长上下文与轮数为 2 的短上下文起始数层取值接近零而未按结果分化第六层至第十九层失败轨迹更贴近短上下文参照配对差值 \(\delta\) 在 3 种长度下分别为 0.054、0.055 与 0.067 第二十层至第二十八层则出现错位的高相似块表明信息未被擦除而是路径漂移。

检索层诊断检验注意力是否稳定解释失败。锚点差距定义为锚点轮注意力占比减去其余用户轮平均占比正值表示更偏向首轮环境声。在 Qwen2.5-Omni 上\(N = 4\) 时差距在全网多为负值并在第十四层至第十五层附近达到最低\(N = 16\) 时反而转为 +0.005 至 +0.010 的正值并未随轮数增加而稀释也未同步追踪准确率变化说明注意力总量变化并非稳定成因。

集中度指标 cov90 记录在解码位置承接九成注意力所需的轮数或标记数数值越小表示越集中。论文对同类环境声的失败与成功试次配对比较轮级别差值仅为 +0.04、−0.10 与 −0.10 标记级别差值分别为 +2.4、+1.8 与 +5.9 相对总轮数与总标记数可忽略。失败试次并不更分散因而分散程度同样无法解释成败分化。

#### 干预对比指向格式失配而非彻底丢失

表征干预通过替换解码位置深层隐状态检验因果作用保持其余位置与层次不变。供体分为错类表示、受污染同类自身表示与干净同类成功表示 3 类替换层选在探测最优的第二十五层附近。Qwen2.5-Omni 在 \(N = 16\) 的失败子集上由 0.13 提升至 0.75 而错类表示与受污染自身表示仍停留于 0.17 与 0.22 附近 Qwen2-Audio 干净表示亦达 0.30 至 0.45 而两类对照表示停留于起始附近说明只有格式兼容的表示才能恢复解码。

注意力干预在末层解码查询行分别放大锚点轮、抑制填充轮并以随机跨度放大作为幅度匹配对照每种长度各用 80 个失败试次评估。填充抑制在 \(N = 8\) 时仅提升 +2.5% 在 \(N = 4\) 与 \(N = 16\) 时为 0 全部增量的置信区间均包含零并与随机对照重叠层偏移与放大倍数扫描的最大提升仅为 +3.7%。混合信噪比为 5 dB、10 dB 与 20 dB 时相对退化分别为 +9%、+12% 与 +15% 第二阶段偏移分别为 0.045、0.067 与 0.070 共同指向格式失配而非彻底丢失。

### EnvMem 用固定锚点与配对探针制造可比的记忆时钟

EnvMem 把每个样本定义为 N 轮口语对话记为用户与助手交替的多轮序列。对话分为 3 段。首轮用户语音混入一种环境声信噪比固定为 10 dB 作为唯一的声学锚点。中间各轮为不含新环境声的干净语音填充用于拉长上下文。末轮为文本探针以四选一选择题分别查询首轮的背景声或首轮提及的语义事实从而在完全相同的音频上下文上实现配对比较。

下图总览 EnvMem 的评估示例、数据组装流程与话题分布适合先建立整体流程印象再读细节。左侧展示首轮洗衣任务叠加汽车喇叭声与末轮双探针的对应关系中间展示从环境声采样与语音合成到音频混合与对话组装的先后顺序右侧饼图展示 8 个日常话题的占比结构。阅读时可沿箭头追踪音频与文本两条支路在何处汇合。

[![原论文 Figure 1：Overview of the EnvMem framework, consisting of three parts.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-1.png)

*论文图 1：EnvMem 三部分总览：配对探针示例、数据组装流程与八类话题占比分布（原论文 Figure 1）。*

像素显示左上首轮音频条标注 0:14 文本记录写下 3 次洗衣任务红色标注提示短促响亮的汽车喇叭声。左下末轮同时给出声学探针与语义探针正确答案分别为 car_horn 与 just a few。中间流程显示环境声采样与语音合成汇入首轮音频混合再与第 2 轮至第 N - 1 轮填充及末轮四选一探针组装成 4,000 条样本覆盖 10 个声类与 4 种上下文长度。右下饼图最大两块为 18.0% 与 17.0% 其余在 8.0% 至 15.0% 之间总和为 100%。

评测时模型收到 N 轮音频序列与一道四选一题目系统提示要求只输出选项或字母按抽取答案与标准答案比对计算准确率。为剥离初始感知差异作者定义相对衰减量比较声学任务与语义任务从 N = 2 基线到 N 轮的下降幅度再除以各自基线做归一化。正值表示声学记忆比语义记忆衰减更快负值则相反。该设计使跨轮记忆效应与单轮编码能力分开。

### 十类环境声与单人合成语音如何组成四千条受控样本

声学事件取自 ESC-50 数据集的 10 个类别分为天气与水声、机械声、生物发声与脉冲声 4 个声族。天气与水声含 rain、thunderstorm 与 sea_waves 机械声含 engine、vacuum_cleaner 与 car_horn 生物发声含 dog 与 crying_baby 脉冲声含 clock_tick 与 crackling_fire。每类在每种轮数条件下各有 50 个独立对话模板保证类别与长度正交平衡。

下表完整列出 10 类环境声的声族归属与样本量有助于核对类别平衡与后续探针的十分类随机水平。表中每格 50 表示每个上下文长度下的模板数每类合计 200 条 10 类合计 2,000 条对应一种探针类型声学与语义两种探针合计 4,000 条。阅读时可对照声族理解连续纹理与瞬态事件的覆盖。

| Sound Family | ESC-50 Class | Per Cell (N) | Total Samples |
| --- | --- | --- | --- |
|  | rain | 50 | 200 |
| Weather / Water | thunderstorm | 50 | 200 |
|  | sea_waves | 50 | 200 |
|  | engine | 50 | 200 |
| Machine | vacuum_cleaner | 50 | 200 |
|  | car_horn | 50 | 200 |
|  | dog | 50 | 200 |
| Vocal-Bio |  |  |  |
|  | crying_baby | 50 | 200 |
|  | clock_tick | 50 | 200 |
| Impulse |  |  |  |
|  | crackling_fire | 50 | 200 |
| Total | 10 Classes | 50 | 2,000 |

该分布表明数据集在类别上完全均衡不存在某一声类样本显著占优的情况。每类 200 条的规模使十分类线性探针的训练与分层交叉验证有足够支撑随机猜测水平为 0.10。四声族同时覆盖持续背景与短促事件避免结论只适用于某一种声学特性。中间轮文本经过关键词过滤排除与目标环境词相关的泄露这是保持配对比较干净的关键。

全部语音含首轮与填充轮均由单一 Kokoro af_heart 语音合成并重采样至 16 kHz 以消除说话人与副语言变异。对话文本由 GPT-4o 按 8 个日常话题生成首轮嵌入一个可探针的文本事实但不暗示场景中间轮逐渐偏离首轮话题。42 个环境相关词构成黑名单 208 个候选模板中有 38 个因命中被剔除。最终每种轮数保留 500 条有效试次每类每轮 50 条。

### 深层仍可解码与跨层偏离如何指向轨迹漂移

表征层诊断固定模型参数仅在末轮探针生成前的最后查询标记处抽取隐状态。对 Qwen2.5-Omni 的第 0 层至第 27 层逐层训练独立的十分类线性分类器输入维度与模型隐维度一致输出 10 个声类。优化采用 AdamW 学习率 3×10-3 权重衰减 1×10-4 交叉熵训练 120 轮分层交叉验证报告平均准确率。该探针测的是远端锚点信息能否被整合进当前推理状态而非局部声学标记的静态存储。

结果呈现深层保留与延迟整合两点。全部轮数下浅中层解码率偏低深层可恢复 N = 16 时第 25 层达 0.70 仅比 N = 2 基线的 0.80 略低。限定为模型答错的子集后第 25 层仍达 0.48 远高于 0.10 随机水平说明信息并未被擦除。短上下文在第 5 层即达 0.50 并缓慢爬升长上下文到第 15 层仍仅约 0.20 随后在第 16 层至第 21 层陡增表明长程检索被推迟到更深层。

下组热图比较失败试次、成功试次与 N = 2 短上下文基线在解码位置的跨层相似度适合用来理解轨迹漂移的阶段划分。上排为失败与同轮成功试次的对比下排为失败与干净短上下文的对比横轴为参考层序号纵轴为失败层序号颜色表示线性 CKA 取值。阅读时先看左上与右下两块的颜色深浅差异再对照第 6 层至第 19 层与第 20 层之后的分界。

[![原论文 Figure 4：Cross-layer CKA alignment heatmaps between failed, successful, and short (N = 2) trial hidden…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-4.png)

*论文图 4：失败与成功及短上下文试次在解码位置的跨层线性 CKA 对齐热图（原论文 Figure 4）。*

像素显示上排两图整体偏暗取值多在 0.2 以下下排两图右上区域明显偏亮呈紫红过渡色标范围为 0.0 至 1.0。作者据此划分 3 个阶段。第 0 层至第 5 层 3 类条件均接近零尚未按结果或长度分化。第 6 层至第 19 层失败与成功的轨迹分离配对差值在 N = 4、8、16 下分别为 0.054、0.055 与 0.067 均为正说明失败表征更接近短上下文模式。第 20 层至第 28 层出现偏离主对角的高相似块表明长上下文整合仍发生但存在相位偏移。

### 声学衰减更快且起点不同的完整行为证据

评测覆盖 Qwen2.5-Omni、Qwen2-Audio 与 Kimi-Audio 三款支持原生多模态融合的开放权重模型上下文取 N = 2、4、8、16。指标为四选一准确率未采用人工听测或神经代理分数因此结论只反映选择题行为不直接等同于听感质量。公平性上声学与语义探针共享同一音频上下文相对衰减量已除以各自单轮基线以剥离初始编码差异。

下表用原文逐字证据汇总三款模型从单轮基线到 16 轮的行为变化重点是声学与语义两条曲线的起点与斜率差异。表中准确率均为小数形式相对衰减以百分号表示数值与正文逐字引文完全一致。阅读时先对比单轮两列的差距再看长程后声学列下降是否更陡。

| 模型 | 单轮声学准确率 | 单轮语义准确率 | 长程相对衰减 |
| --- | --- | --- | --- |
| Qwen2.5-Omni | 0.70 | 0.92 | 声学降至 0.56，语义降至 0.84，∆ 为 +12% |
| Kimi-Audio | 0.57 | 原文未给出具体数值 | ∆ 为 +8% |
| Qwen2-Audio | 0.39 | 0.90 | N = 4 为负值，N = 16 收敛至 +8% |

该汇总表明差距来自起点与斜率两部分。Qwen2-Audio 单轮已呈现 0.39 对 0.90 的严重不平衡说明非语言编码本身较弱。Qwen2.5-Omni 与 Kimi-Audio 声学基线分别为 0.70 与 0.57 更适合观察跨轮传播。随 N 增至 16 三者相对衰减分别收敛至 +12%、+8% 与 +8% 其中 Qwen2-Audio 在 N = 4 时曾为负值因单轮过低导致相对量失真但绝对差距仍随上下文扩大。

下图展示三款模型在 N = 2 轮、4 轮、8 轮、16 轮下声学与语义两条准确率曲线及每轮标注的相对差距纵轴准确率取小数形式相对差距 ∆ 以 % 表示适合直观比较斜率差异。横轴为轮数纵轴为准确率红色实线为声学记忆虚线为语义记忆中间色带宽度表示模态差距。每子图标题区分模型图例统一。阅读时先看 N = 2 轮处两线起点再沿横轴观察红线是否下降更快。

[![原论文 Figure 2：Acoustic vs. semantic memory performance over increasing dialogue turns (N).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-2.png)

*论文图 2：三款大音频语言模型在 2 轮至 16 轮下声学与语义记忆准确率及相对差距（原论文 Figure 2）。*

像素显示左图 Qwen2.5-Omni 蓝色语义线从约 0.92 缓降至约 0.84 红色声学线从 0.70 降至约 0.56 标注 ∆ 从 +9% 经 +10% 增至 +12%。中图 Kimi-Audio 紫色语义线从约 0.90 降至约 0.74 红线从约 0.57 降至约 0.42∆ 为 +1%、+5%、+8%。右图 Qwen2-Audio 橙色语义线从约 0.90 骤降后持平于约 0.70 红线从 0.39 降至约 0.27∆ 为 -8%、-1%、+8%。三图红线斜率均更陡长程下均为正差距不存在声学优于语义的例外。

### 注意力无效与表征替换挽回的因果对照

因果验证在失败子集上分别操作表征与注意力。若失败源于表征损坏直接恢复深层向量应能挽回预测而调制注意力则应效果有限反之亦然。替换在探针最优层执行注意力修改在最后层解码查询行执行两者均保持其余位置与层不变并用 2,000 次配对自助法估计区间。

下表完整列出配对失败与成功样本在解码位置的注意力集中度用覆盖 90% 注意力所需的轮数与标记数衡量数值越小表示越集中。每种轮数下失败与成功样本按同声类配对差值接近零则说明集中度与成败无关。阅读时可逐行对比失败与成功两列再看差值列是否在正负之间摆动。

| Metric | N | Failed | Success | ∆d |
| --- | --- | --- | --- | --- |
|  | 4 | 2.71 | 2.67 | +0.04 |
| cov90 (turns) | 8 | 6.15 | 6.25 | −0.10 |
|  | 16 | 10.15 | 10.25 | −0.10 |
|  | 4 | 64.8 | 62.5 | +2.4 |
| cov90 (tokens) | 8 | 96.6 | 94.8 | +1.8 |
|  | 16 | 136.5 | 130.6 | +5.9 |

表中轮级别差值分别为 +0.04、-0.10 与 -0.10 标记级别差值分别为 +2.4、+1.8 与 +5.9 相对于总数 64.8 至 136.5 而言占比很小且方向不一致。另一项逐层锚点差距显示 N = 4 时多层为负在第 14 层至第 15 层附近达约 -0.020N = 16 时多层为正约 +0.005 至 +0.010 并未随轮数增加而单调稀释。因此宏观与微观统计均不支持注意力稀释或分散作为稳定解释。

下组柱状图对比在失败子集上 4 种供体向量的激活替换效果适合判断挽回是否来自通用扰动。横轴为失败目标子集按轮数分组纵轴为挽回后准确率灰、红、浅橙与深绿分别表示基线、错类供体、受污染自身向量与干净同类供体。阅读时重点比较深绿柱是否在 3 轮数与两款模型上均显著高于其余三柱。

[![原论文 Figure 6：Activation patching on failed targets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ffa983e21618/figure-5.png)

*论文图 5：失败子集上三类供体激活替换后的挽回准确率对比（原论文 Figure 6）。*

像素显示左图 Qwen2.5-Omni 深绿柱在 N = 4、8、16 下分别达约 0.71、0.41 与 0.75 远高于基线约 0.13 及错类约 0.17 与受污染约 0.22。右图 Qwen2-Audio 深绿柱分别达约 0.45、0.30 与 0.29 其余两类控制供体均贴近基线。层偏移扫描进一步显示中上层偏移 0 至 +4 范围内挽回保持高位远低于最优层 8 层则增益不超过 7 个百分点。注意力掩码 3 类干预增量区间均含零最大增量 +3.7 与随机对照 +1.3 相当证实路由操作难以挽回。

### 合成控制的代价与可复现前提下的选型建议

EnvMem 的可控性以牺牲自然度为代价。全部语音为单人合成不含多人轮替、自发停顿与信道噪声。每段对话仅在首轮含单一环境锚点无多事件并发或时变声景信噪比以 10 dB 为主条件。这种设计隔离了跨轮检索但无法覆盖真实客厅、街道或车间中混响、重叠与语速变化带来的额外难度向自然条件的推广仍需验证。

下表汇总 Qwen2.5-Omni 在 N = 16 下 3 种混合信噪比的行为衰减与第二阶段对齐偏移用于检验默认 10 dB 结论是否稳健。信噪比以 dB 为单位相对衰减以百分号表示对齐偏移为无量纲 CKA 差值。三行分别对应 5 dB、10 dB 与 20 dB 覆盖较吵到较干净的混合条件。阅读时可逐行观察两列是否随信噪比保持同号。

| SNR | ∆at N = 16 | Phase-II δ |
| --- | --- | --- |
| 5 dB | +9% | 0.045 |
| 10 dB | +12% | 0.067 |
| 20 dB | +15% | 0.070 |

表中相对衰减在 5 dB、10 dB 与 20 dB 下分别为 +9%、+12% 与 +15% 第二阶段差值分别为 0.045、0.067 与 0.070 方向一致说明效应非特定混合条件产物。但干预均为推理时事后分析需事先知道正确同类供体或锚点区间难以直接转为训练目标。Kimi-Audio 因主干后经独立分支再接文本头未参与层偏移扫描说明注入深度与架构耦合。

复现需满足三项前提。数据上需按 10 类每类每轮 50 模板重建 4,000 条样本保留单人语音、16 kHz 重采样与关键词过滤。模型上需白盒访问三款大音频语言模型以抽取逐层最后查询标记隐状态与注意力权重。评测上需固定随机种子分层交叉验证探针配对差值用 2,000 次自助法估计区间。本次核查未发现经验证的公开代码、权重或数据链接原文亦未披露运行说明不可声称开箱可运行。

工程选型上若任务需在多轮内持续感知警报或危险声不应假设模型能自然保持环境线索应在流程中显式回放或外存锚点摘要并用配对探针定期抽检声学与语义两条曲线。试听或部署时可对照成功与失败试次的深层可解码性警惕答错但探针仍准的错位现象。伦理上跨轮环境推断可能暴露家庭或工作背景留存音频需明确告知与保留期限避免把记忆失效拟人化为理解。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 重采样首轮语音与环境声按 10 dB 信噪比混合另在 5 dB 与 20 dB 验证稳健性中间轮为干净语音填充末轮为文本四选一探针编码器帧率与隐维度原文未披露
- **训练与评测数据**：EnvMem 受控评测含 ESC-50 中 10 类环境声，每类每轮长度 50 个模板共 2,000 例每种探针合计 4,000 例八个日常话题由 GPT-4o 生成并经关键词过滤
- **算力与训练耗时**：原文未披露训练用 GPU 型号与数量线性探针在单 GPU 上训练 120 轮评测需白盒访问 Qwen2.5-Omni 与 Qwen2-Audio 及 Kimi-Audio
- **核心超参数与配置**：线性探针为单层线性加偏置十分类 AdamW 学习率 3×10-3 权重衰减 1×10-4 交叉熵 120 轮分层交叉验证 CKA 配对至多 80 对替换层取探针最优第 25 层
- **推理速度与部署开销**：原文未披露延迟与显存干预为推理时单层最后标记替换或注意力掩码修改需已知供体与锚点区间非可部署方案
- **开源产物与协议状态**：本次核查未发现来源绑定且完成验证的公开代码权重或数据原文未披露下载链接与运行说明不可声称已公开可运行
- **附录与补充材料要点**：附录含十类声族分布与 42 词过滤表对话生成提示词探针与 CKA 实现细节跨模型探针曲线层偏移扫描注意力掩码公式及 5 dB 与 20 dB 稳健性

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 3.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.847`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.847/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.847.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.847`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单锚点配对声学语义探针控制说话人与文本泄露，4000实例隔离模态特异性衰减并定义归一化退化度量。

- 核心优势：干净同类供体将失败子集从0.13挽救至0.75，而错类0.17与污染自向量0.22接近基线，注意力干预置信区间含零。

- 核心优势：三模型深层保留与延迟整合一致，5dB与20dB下趋势保持并以2000次自助法报告95%置信区间。

- 主要短板：EnvMem限于单TTS音色单锚点固定模板合成，未覆盖多声源叠加时变事件自然口语与真实信道噪声。

- 主要短板：表1中Qwen2-Audio与Kimi-Audio缺N=16绝对准确率具体数值，仅报告相对退化Δ影响可核对性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
