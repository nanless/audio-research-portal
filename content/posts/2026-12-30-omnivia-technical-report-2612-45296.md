---
title: "OMNIVIA Technical Report"
date: 2026-12-30
draft: false
tags: [全双工语音交互, 强化学习, 实时处理, 数据集]
categories: [论文速递]
description: "OMNIVIA 用异步 Thinker 生成内容、用带独立声学与控制头的 Talker 掌握轮次，在俄语全双工对话中以 80 ms 控制步、双路数据和强化学习换来更及时的反馈与更快的让话，同时保留文本接口与自动评测的边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45296"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "OMNIVIA 如何在 80 ms 节奏上分离思考与发声"
paper_digest_original_title: "OMNIVIA Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45296v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45296v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45296v1.pdf"
paper_digest_version_manifest_sha256: "96bd1a11a63ab17bc6c36ebb55b046d25f4dec49657658802c83ba10862d30e6"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "OMNIVIA 用异步 Thinker 生成内容、用带独立声学与控制头的 Talker 掌握轮次，在俄语全双工对话中以 80 ms 控制步、双路数据和强化学习换来更及时的反馈与更快的让话，同时保留文本接口与自动评测的边界。"
paper_digest_reader_sections: [{"heading":"全双工语音助手为何难在回应内容与开口时机同时正确","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Thinker 与 Talker 的异步接口和职责边界","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Talker 在 80 ms 网格上并行输出语音码与对话状态","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自然与合成对话如何标出谁在何时说、何时被打断","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"分阶段训练、共享层冻结与控制头强化学习","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"俄语全双工自动评测：内容判分、声学代理与等待代价","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"控制头强化学习前后：及时反馈增加与不合时机的开口减少","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署、复现前提与尚未回答的工程问题","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maxim Smolyakov"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Maxim Metalnikov"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Artemiy Tarazanov"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ilya Borovik"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruslan Kalimullin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dmitry Vasiliev"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yulia Korovina"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Danilo Malbashich"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Vitalii Farkhitdinov"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Vyacheslav Ivinsky"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Victoria Volf"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Nikolay Makhalin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Anna Kostikova"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Anastasia Mordasheva"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Sophia Sadekova"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mikhail Barg"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aleksei Kondrashin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aleksandra Smolenkova"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aleksei Minin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Alexander Kapitanov"}]
paper_digest_abstract_sha256: "928ba498179f96870e966f5a449578dba079051dda6be837ff37fd8f0292fc8f"
paper_digest_sidecars: {"citation.bib":{"sha256":"4dd94c5405bd14ac8daa810beb4172518b69ab57743fc6b9bb763a6b20ef6623","url":"/audio-research-portal/client/papers/2026-12-30/2612-45296/citation.bib"},"citation.json":{"sha256":"761bfc7ab8521f5b0af23e5723a6a7997d9a79cdf4cdd650d5516b6998dc9331","url":"/audio-research-portal/client/papers/2026-12-30/2612-45296/citation.json"},"citation.ris":{"sha256":"24b25ef86e234d69c698b97ddef85b1cc2507d1b2550ab45f232750373c8cd2a","url":"/audio-research-portal/client/papers/2026-12-30/2612-45296/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5dd61f16646f1422b89f072a6e907a7ff3b04403e796610a38e02197e33acc84","url":"/audio-research-portal/client/papers/2026-12-30/2612-45296/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f3fb64d5a09725a45b9dd663632f5854e9244b836111de58e6851e93b88acde7"
paper_digest_api_reader_plan_sha256: "11618f68e805eff6522b5c39dcc38680b49f9802b8b900355524f7c0eed4d07a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "90e19b884dd6415f50c788309e3d1ea8aeed66b7e42c7500d1476e973ff44d28"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "af64646a72af0307050537f9ca7db36fda5ec0677874f0c84774949fd9dcb263"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6cc85ccaa213183028307566132d7cab333b5476b44880b501aa2a4a76c6de4e"
paper_digest_api_reader_author_count: 20
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0b72136acb300d1320c6abe37297cedc13e3f00937b4e5ae3d4c0c8effba2155"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 OMNIVIA 如何在 80 ms 节奏上分离思考与发声

> 英文题目：*[OMNIVIA Technical Report](https://arxiv.org/abs/2612.45296v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 6.0/10 | 清晰度 5.6/10 | 影响力 6.3/10 | 开源 6.0/10 | 可复现 7.0/10 | 工程/实践 5.4/10


## 👥 作者与机构

- Maxim Smolyakov：机构信息未能从 arXiv PDF 文本可靠映射
- Maxim Metalnikov：机构信息未能从 arXiv PDF 文本可靠映射
- Artemiy Tarazanov：机构信息未能从 arXiv PDF 文本可靠映射
- Ilya Borovik：机构信息未能从 arXiv PDF 文本可靠映射
- Ruslan Kalimullin：机构信息未能从 arXiv PDF 文本可靠映射
- Dmitry Vasiliev：机构信息未能从 arXiv PDF 文本可靠映射
- Yulia Korovina：机构信息未能从 arXiv PDF 文本可靠映射
- Danilo Malbashich：机构信息未能从 arXiv PDF 文本可靠映射
- Vitalii Farkhitdinov：机构信息未能从 arXiv PDF 文本可靠映射
- Vyacheslav Ivinsky：机构信息未能从 arXiv PDF 文本可靠映射
- Victoria Volf：机构信息未能从 arXiv PDF 文本可靠映射
- Nikolay Makhalin：机构信息未能从 arXiv PDF 文本可靠映射
- Anna Kostikova：机构信息未能从 arXiv PDF 文本可靠映射
- Anastasia Mordasheva：机构信息未能从 arXiv PDF 文本可靠映射
- Sophia Sadekova：机构信息未能从 arXiv PDF 文本可靠映射
- Mikhail Barg：机构信息未能从 arXiv PDF 文本可靠映射
- Aleksei Kondrashin：机构信息未能从 arXiv PDF 文本可靠映射
- Aleksandra Smolenkova：机构信息未能从 arXiv PDF 文本可靠映射
- Aleksei Minin：机构信息未能从 arXiv PDF 文本可靠映射
- Alexander Kapitanov：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 面向俄语实时全双工（full-duplex，同时接收用户语音并播放助手语音）对话，系统需要连续处理音频流，并在可用时结合屏幕或摄像头画面，边听边决定是否发出短反馈、继续倾听、回应或让出话轮。现有串联式语音助手常把“识别—理解—合成”排成串行链路，用户澄清、真正打断与不夺话轮的听者回应（backchannel，如“嗯”“对”）混在一起时，一律停说会误伤自然交流，等待过久又会抬高响应时延；内容生成与语音控制耦合还会让更换语言模型需要重训语音部分。

**核心思路与方法架构：** 论文以可替换的外部语言模型 Thinker 负责内容、视觉理解和工具调用，以全双工语音模型 Talker 负责倾听、发声与话轮控制，从而在不重训 Talker 的情况下升级助手的知识能力。Talker 共享 Transformer 主干，冻结其前部，并把末端复制成声学与对话控制两个分支：流式 Conformer 提取用户语音特征，GigaAM v4 RNN-T 转写已确认词并送入 Thinker；控制分支在固定短步长上选择交互动作，声学分支在参考语音与说话人向量条件下用 NanoCodec 流式合成回答。Thinker 忙碌时 Talker 仍可倾听、取消过期请求或在本地发出短反馈；训练后段用帧级奖励的 GRPO 只更新控制分支，使奖励归因到触发动作的帧。

**关键实验与核心代价：** 在 152 个场景、601 轮的俄语 FDB-v2 适配评测中，INT8 配置的适当性与及时性评分为 4.61/5，高于同一 1–5 分量表上指令遵循的 4.35/5，原文取两者平均得到轮次均分 4.48/5；该证据属于同配置维度对照，原文未列出同任务同划分的其他完整系统结果。组件选择上，在原文俄语语音识别对比中，词错误率（WER，列单位为 %，↓）为 5.74，低于最强可比基线 Nemotron 3.5 Q8_0 的 6.21；字符错误率（CER，列单位为 %，↓）为 3.10，低于 GigaAM-v4 RNNT (e2e) 的 3.37。代价与部署方面，INT8 仅量化共享 Transformer 主干线性层，权重显存占用较 BF16 降低近半，输出头与音频编解码器仍为 BF16；Talker 在单张 10 GB 显存的 RTX 3080 上实时运行，Thinker 需独立服务器。原文报告 BF16 转 INT8 后 UTMOSv2 与 NISQA 的 MOS（平均意见分，↑）预测分数几乎不变，平均 FDB-v2 轮次分也无统计显著差异。

**适用边界与深读导览：** 结论限于单一俄语配置、自动裁判与 UTMOSv2/NISQA 等 MOS 预测，不能外推为多语言或人耳主观质量结论；在 510 段用户—模型对话的人工对照中，Gemma 对等待时间可接受性的自动评分与人工共识相关接近零，说明自动评分不能替代听者对停顿与韵律的判断。视觉理解、工具调用和声音克隆被系统描述为支持能力，但原文未提供任务级评测，不能据此推断其未训练或无效；原文称系统开源并给出 GitHub 入口，但给定证据未覆盖权重、训练数据的许可与实际复现范围。深读应重点核查共享主干与双分支的冻结/解耦边界、帧级奖励如何归因到具体动作，以及量化 Talker 与外置 Thinker 的异步协议在真实网络条件下如何影响响应时延和话轮自然度。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ai-forever/russian-omni-duplex> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 第三方资源：<https://mlrnd.ru/?technology=omnivia> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工语音助手为何难在回应内容与开口时机同时正确

半双工助手在用户说完后作答，轮次边界清楚；全双工助手同时听与说，并区分“嗯嗯” 这类简短反馈和用户准备夺回话语权的信号。前一种信号出现时助手继续讲，后一种出现时立即停下。停顿本身也含糊：它可能表示想法结束，也可能只是说话人在找词；开口太早会截断问题，等到确定后再答又会延长用户可感知的等待。

多模态请求把这种压力放大。用户共享屏幕问“这个文件怎样只读共享” 时，画面能帮助助手认出正在使用的应用，权限要求却可能直到下一句话才说清。Thinker 还可能先看视频帧或调用外部工具；在这几百毫秒到数秒的空档里，用户会补充、更正甚至打断。系统需要在这段时间继续监听，同时保留准备中的答案。

OMNIVIA 把回应内容与对话节奏拆开。较慢的 Thinker 负责理解文本、按需看图像和生成回答文本；约 3,000,000,000 参数的 Talker 每 80 ms 决定等待、接话、打断还是结束，并合成语音。两者异步运行，Talker 在 Thinker 准备的间隙继续监听并发出简短反馈。论文称其为面向俄语的开源全模态全双工系统，逐帧语音控制由 Talker 承担，Thinker 专注内容生成。

### Thinker 与 Talker 的异步接口和职责边界

#### 双路输入与文本接口

用户语音进入系统后分成两路。一路送入与 Talker 共享 12.5 Hz 网格的流式 Conformer 编码器，产出声学特征，使 Talker 能在识别文字尚未确认前察觉停顿、语气和重叠；另一路送入 GigaAM v4 RNN-T 自动语音识别（ASR），已确认的词再传给 Thinker。Thinker 结合系统提示和对话历史生成响应文本，并按需要把最新摄像头或屏幕帧送入视觉语言模型。图像与文本在 Thinker 请求处汇合，响应文本再流式送给 Talker；声学特征沿 Talker 路径单独处理。

文本接口是一项有意的权衡。它减少了 Thinker 对原始语调和韵律的直接访问，却允许替换语言模型而无需重训 Talker，也避免把原始麦克风音频发到外部接口。推理时，Thinker 生成回答期间，Talker 每 80 ms 继续分析用户语音；若用户重新说话，Talker 可取消当前请求。打断发生后，Thinker 的历史只保留 Talker 已接收用于合成的响应部分；助手在等待答案时发出的简短反馈由 Talker 本地产生。

#### 并行时间线与外部工具

下面的时间线把用户发话、助手简短反馈、向 Thinker 发请求、文本生成、助手回答以及用户澄清后的打断放在同一时间轴上。

![原论文 Figure 4：Timeline diagram of a full-duplex dialogue.](/audio-research-portal/images/papers/2612.45296/figure-4-068489b8536b1b06.png)

*论文图 4：异步对话时间线：用户发话、助手简短反馈、向 Thinker 请求、文本生成、回答与澄清打断的先后（原论文 Figure 4）。*

时间线上的方块长度仅作示意。顺序关系更重要：简短反馈先于向 Thinker 发请求，文本生成晚于请求，回答开始后若用户澄清，Talker 的合成与 Thinker 的当前生成会一起被截断；监听与内容准备因此是两条并行时间线。

若请求需要多个外部工具，Thinker 会串行调用并等待前一步结果；外部工具在独立线程运行，接收音频的路径持续工作。为减少等待感，Talker 可以按所选工具先说一句简短铺垫，再在结果返回后继续回答。工具参数的合法性由 JSON Schema 校验，调用结果以工具角色和调用编号写回语言模型上下文。

### Talker 在 80 ms 网格上并行输出语音码与对话状态

#### 共享主干与两个独立输出头

Talker 的变换器主干由 Qwen2.5-Omni-3B 的语言主干初始化，隐藏状态记为 \(h_t\)，维度为 2,048。每个时间步输入包括 Conformer 声学特征、上一帧对话状态与声学码、Thinker 已提供的响应文本词元，以及说话人向量。主干共有 36 个块：前 33 个块共享，两个输出头各自复制最后 3 个块，再接各自归一化层和输出线性层。

下图画出两个输出头在拆分后各自承担的任务，二者各自使用独立的末段与线性映射。

![原论文 Figure 2：Architecture of Talker. At each step, Talker combines input speech features, the previous frame’s…](/audio-research-portal/images/papers/2612.45296/figure-2-30d6daea11ef5dc0.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 2）

*论文图 2：两个输出头各由 3 个块、归一化和线性层组成，分别输出助手语音码与对话状态（原论文 Figure 2）。*

声学头在每 80 ms 一次预测 4 个码本各 1 个离散码，供 NanoCodec 解码器重建一帧助手语音；控制头同时给出 1 个控制标记。两头原先共享同一段主干表示时，提高合成质量会改动轮次判断所依赖的特征，优化接话时机又会伤及音质；为两个输出头分别保留可训练的最后 3 个块，正是为了隔离这两类更新。

#### 控制标记与语音重建

第二阶段后，控制头有 8 个类别：等待、用户说话、开始回应、助手正在说话、打断、结束回应、助手简短反馈、用户简短反馈。重叠语音出现时，类别“打断” 与“用户简短反馈” 的差别决定是否停止合成；助手的简短反馈由类别“助手简短反馈” 直接触发，不查询 Thinker。开始与结束标记还负责向 Thinker 请求文本或结束当前回答。声学头的 4 个码本取值数原文未披露，码本大小或每个码字的维度以原文为限。

控制标记进入下一帧状态并调节与 Thinker 的交互；4 个声学码一方面送往 NanoCodec 解码，另一方面作为下一帧可用的历史码回到 Talker。这个循环只沿时间正向推进。

#### 以 1.00 s 输入追踪张量

取一段 1.00 s、16 kHz、单声道的用户语音，输入是 16,000 个采样点构成的一维序列。Conformer 与 Talker 共用 12.5 Hz 网格，即每帧 80 ms；严格算来，1.00 s 位于 0.96 s 与 1.04 s 两个边界之间，因此一次离散处理在 0.96 s 时已有 12 个完整帧，到 1.04 s 才有第十三帧。因此张量长度按完整帧计数，半帧边界留到下一帧。

Conformer 输出的逐帧特征维度原文未披露，记作 \(d_c\)，12 个完整帧对应每帧一个 \(d_c\) 维向量。ASR 的已确认词数与 Thinker 当时到达的文本词元数都不固定，嵌入维度也未给出。TitaNet-L 的说话人向量逐步注入，维度同样未披露；参考录音最多 20 s，按 12.5 Hz 网格最多对应约 250 个参考帧，其码序列作为语音条件。

在 12 个完整帧中，Talker 每帧给出一个 2,048 维隐藏向量，累计得到 12 帧序列；声学头每帧并行选 4 个码，共 48 个离散码，控制头给出 12 个控制标记。若计到 1.04 s 的第十三帧，则分别为 52 个声学码和 13 个控制标记。NanoCodec 解码输出为 22.05 kHz；80 ms 对应 1,764 个采样点，12 帧为 21,168 点，13 帧为 22,932 点。Talker 接收语音分析的采样率是 16 kHz，合成输出是 22.05 kHz，两者分开记录。

#### 参考语音与流式边界

说话人音色由两条互补路径维持。第一条把参考说话人录音经 NanoCodec 编成的码序列放在 Talker 上下文前面，长度最多 20 s，通过上下文传递声学与韵律特征；第二条用 TitaNet-L 从同一录音抽取全局说话人向量，并在每个合成步注入，防止长对话中音色漂移。两者共同支持从一段语音样本克隆音色，原文没有给出两条向量通道的维度。

NanoCodec 编码器非因果，而解码器因果且可用于流式合成。离线编码时，编码器能看见后续语音，因此一句开始前的静音码可能含有起始音的信息；流式合成开始前则只有生成的静音码。为匹配这种差异，训练时在一部分样本的短语起点前加静音码。这里解释的是训练与流式条件对齐的处理；推理阶段仍按 80 ms 帧向前输出。

### 自然与合成对话如何标出谁在何时说、何时被打断

全双工训练既需要真实对话中的自发重叠、延迟反馈与不完整话语，也需要严格可控的助手角色不对称：用户可打断助手，助手通常避免反过来抢话。OMNIVIA 因而并列两条数据路径；自然数据保留真实分布，合成数据补足反馈、打断与停顿的定向样本。两路最终都转成带时间戳和角色标注的轨道，供控制头学习状态转换。

#### 自然对话：谁在何时说话

自然数据先由流式 Sortformer v2.1 在 16 kHz 单声道音频上做说话人分离，也就是判定谁在何时说话，再抽取最长可用的双人对话。随后用 Nemotron 3 重新分离说话人，以降低说话人混淆。为判断片段是否值得继续处理，系统按所有说话人总发声时长（重叠部分计入各自）计算各参与者占比。

| Category | Criterion | Further processing |
| --- | --- | --- |
| Two-way dialogue | Second speaker share ≥5% | Full transcription |
| Monologue-dominated | Second speaker share &lt; 5% | Backchannel search |
| Multi-party conversation | Third speaker share &gt; 5% | None |

这张表把 2 路对话送入完整转写，把第二说话人不足 5% 的独白式片段先送入简短反馈检索，第三说话人超过 5% 的多方对话则跳过。占比的分母是重叠感知的说话人总发声时长。两种情况同时成立时，原文未写明行优先规则，复现时保留这一未定项。

自动语音识别（ASR）在语音分离之前的混音上运行，主流程写的是 GigaAM-v3 RNN-T；对独白式片段，先取总发声较少一方不超过 2 s 的短段，向两端各扩 150 ms 后单独识别。若短段首词或末词命中常见反馈词，就记为一次反馈；检测到至少 3 次后才对整段完整转写。完整转写先做语音活动检测，再分块到不超过 22 s，词级时间戳在解码时得到并取整到 10 ms，不再另跑强制对齐。

重叠语音用经俄语微调的 MossFormer2 分离。系统把重新分离得到的重叠区向两端各扩 3 s，以 2 s 窗长、1.5 s 步长处理，相邻窗在重叠区按余弦相似度对齐通道，边界线性交叉淡化。WeSpeaker 从干净非重叠语音计算参考嵌入，再按余弦相似度把分离出的声音分配到 2 位说话人；只有本说话人相对另一人的相似度裕量至少 0.2 且频谱泄漏不超过 3% 时，该区域才被视为可靠。合成轨道时，重叠区外扩 0.5 s 内使用分离结果，其他位置保留原始信号。

为核对分离器选择，附录在 31 段有已知双轨的混合对话上比较了 5 种系统，其中 21 段俄语、10 段英语，共 319 个重叠区。下表同时报告重叠区频谱误差与单说话人区间的轨道分配错误。

| System | Spectral error, % ↓ | Track-assignment errors out of 1,654 intervals ↓ |
| --- | --- | --- |
| MossFormer2 (fine-tuned) | 1.26 | 130 |
| MossFormer2 (original) | 3.39 | 146 |
| DAVE (TIGER-M) | 2.92 | 114 |
| PS4 | 23.30 | 126 |
| TIGER-speech | 13.06 | 131 |

俄语微调后的 MossFormer2 频谱误差为 1.26%，低于原始版 3.39%，也低于表内其余系统；轨道分配错误为 130/1,654，DAVE 为 114/1,654，PS4 为 126/1,654，后三者中 DAVE 更低。频谱保真度与轨道分配是两项不同指标。微调权重与轨道装配算法一起改变，1.26% 反映组合系统；31 段对话提供的是这一范围内的结果。

插话的判据比“重叠开始” 更严格：一段超过 1 s 的话语必须在对方结束前至少 0.6 s 已经开始，并且比对方结束得更晚，才算打断；短于 1 s、落在对方轮次内的语句按上下文与落在语音还是停顿中另行分类。笑声要通用声学事件检测器与笑声检测器同时命中才算。语音活动检测在已有标注话语之外发现的语音区，会被标为不可靠，并作为单独标记保留。

经过背景音、音质与分离可靠性过滤后，最终保留约 38,000 小时自然对话。每条对话有两条 24 kHz 同步音轨、词级时间戳、交际事件标注和自动生成的系统提示。说话先出现的一方固定记为“用户”，另一方记为“助手”；这是标注约定，原始对话中的服务者与被服务者关系可能另有结构。

#### 合成对话：把打断对齐到可识别点

合成数据由六阶段生成器产生约 485,000 段、总计约 10,000 小时的全双工对话。场景由程序从 135 个主题中抽取子题、情绪和深度，组装参与者关系与叙事骨架，再由语言模型写脚本，降低主题和开场模板化的风险。脚本中的反馈标记在音频装配时移到另一条轨，停顿与重叠进入时机则从 5 小时真实俄语对话统计的经验分布采样。语音合成后还会检查词对齐、目标风格相对于中性参考的偏移，并重合成失败轮次。

合成流程只学习对助手有用的“选择性拟人”：用户可以在任意位置打断并改口，助手则要能识别用户的反馈而继续，也要在真正被夺话后快速让出轮次。为把这两类重叠分开，数据生成把助手停止点对齐到“识别点”，用户声音刚出现的时刻只作为较早起点。

下面的词序列示例说明，当缺少显式标记词“停、等等、不” 时，需要等到第一个实词才能把延续性反馈与真正接话分开。

![原论文 Figure 9：Sequential recognition of an interruption without a marker word up to the first content word.](/audio-research-portal/images/papers/2612.45296/figure-8-77bc700eab47db79.png)

*论文图 8：顺序出现的应答词、虚词与第一个内容词如何把简短反馈和真正夺话区分开（原论文 Figure 9）。*

像“嗯” 或“嗯，我” 仍可能只是简短同意，助手应继续；一旦出现“想” 这个内容词，继续只是反馈的概率下降，序列才触发停止。该规则用于数据生成和触发标签的判定；线上系统由控制头预测状态，再受固定控制器约束。

判定识别点有三分支：显式命令或反对词（如“停、等等、不、但是”）取该信号词结束；用重复表达停止（如“好—好”）取第二个词结束；无法归类的开头或缺少标记词的打断，先跳过孤立应答词和虚词，再取第一个内容词结束。这个细节使“嗯嗯” 被保留为反馈，而“嗯，我想” 在“想” 结束前给出停止触发。

生成打断样本时，语言模型先在被截断的助手话语处加截断标签。由于语音合成不一定自然说出半句，系统先合成完整续句，再在标签前最后一个词的末尾截断，固定助手截止时刻；随后把用户轨道向左平移，使用词级对齐测出用户开头到触发词结束的时长，并让用户轨道起点等于助手截止时刻减去安全裕量与该时长。安全裕量至少 0.1 s，超过一个 80 ms 音频编码帧，使触发词在助手停下前已经说完。

最终合成数据以 24 kHz 双声道 FLAC 保存，含经校验的系统提示、词级时间戳、双方反馈标记，以及按识别点对齐的打断。24 kHz 是存储采样率，训练时送入分析模块的语音按 16 kHz 重采样。

### 分阶段训练、共享层冻结与控制头强化学习

训练分 4 段编号：第一、第二阶段在共享主干上联合更新；随后冻结前 33 个共享块，第三阶段 A 只调声学头，第三阶段 B 只调控制头。下图概括这条先合并、后分开的路径。

![原论文 Figure 3：Joint training of Talker followed by decoupled fine-tuning of the two heads.](/audio-research-portal/images/papers/2612.45296/figure-3-fadf6a3c3fef821e.png)

*论文图 3：先在共享 Talker 层上联合训练，再冻结共享层分别更新声学头与控制头（原论文 Figure 3）。*

图中间的冻结条把联合训练与分别微调隔开：进入第三阶段后，前 33 个块保持冻结，声学头和控制头各自更新自己那 3 个复制块与线性输出。这种安排隔离两类目标的梯度，共享主干保持固定，这是后段设计的固定前提。

#### 第一、第二阶段如何联合学习

第一阶段用带双方轮次边界的对话学习合成与接话，并混入只用于语音合成的转写录音。主训练阶段采样对话的概率为 0.75、转写语音为 0.25。每个 80 ms 输出帧对应助手录音提取的 4 个 NanoCodec 目标码和 1 个由双方音轨标注得到的控制标记：开始回答记起始标记，继续回答记助手说话标记，结束记结束标记。损失把 4 个声学码本的平均交叉熵与按类加权的控制交叉熵相加；对话帧控制项权重为 1，纯转写帧为 0，缺失目标项置零，所有项除以批内总帧数 \(N\)。

第一阶段控制词表只有 6 类，结束标记只出现一帧，因此其权重设为 5，其余 5 类为 1。声学码本和控制标记的预测都来自同一主干，但声学头的输出概率只监督码字，控制头的输出概率只监督状态，二者在同一帧并行计算。该阶段还微调 NanoCodec 解码器以改善俄语合成，编码器保持冻结以维持与声学头码本方向的兼容。

第二阶段把含反馈和打断的合成全双工对话加入，控制词表从 6 类扩到 8 类；助手简短反馈与结束标记权重为 5，其余 6 类为 1。两阶段都用 32 张 H100 GPU 做分布式数据并行、BF16 计算，音频编解码器与 Conformer 编码器保持冻结。每张 GPU 的批内音频总时长上限为 120 s，每 4 步累积一次梯度后更新；优化器用 AdamW，一阶与二阶矩系数的衰减率分别为 0.9 和 0.98，权重衰减为 0，前 500 步线性升温到 0.0001 后余弦衰减，全局梯度范数裁剪到 1，共训练 66,500 次迭代。

#### 第三阶段 A 与 B：分开更新声学头和控制头

第二阶段后，两个头各得到最后 3 个变换器块的副本，前 33 个块冻结。第三阶段 A 只允许声学头的 3 个块、归一化层与输出投影更新，所有数据类型上都只保留声学码交叉熵，把控制项权重设为 0。采样比例为合成全双工对话 0.8、自然对话 0.2；自然对话只取不含不可靠区域且至少含一次词汇性反馈的片段。语音质量优化集中在声学头，控制梯度留在控制头。

第三阶段 B 训练控制头。论文先用强化学习只训练主干输出端的线性投影，再把所得权重用来初始化拆分后的控制投影，随后让该投影与最后 3 个复制块一起更新。前 33 个共享块、声学分支和 Thinker 始终冻结；原文在这一段尚未重述 Conformer 与音频编解码器的状态。每 80 ms，控制头把共享隐藏向量 \(h_t\) 经复制块与归一化，再由一个 8 行、2,048 列的线性矩阵加偏置输出 8 类概率。训练采样时的温度为 1.25；推理温度原文未披露，训练值只用于采样说明。

固定流式解码规则充当控制器，检查控制头选出的动作在当前状态是否允许。例如等待 Thinker 回答时，控制器屏蔽助手简短反馈；在控制器允许反馈的帧上，把“助手简短反馈” 类的对数几率提高 0.5，以增加含反馈的续写样本。对话前 3 s 禁用助手反馈，完整回答不受此限制。这些规则是过滤器；原文仅举例，完整规则表未给出。

优化采用组相对策略优化。对同一对话片段，当前控制策略按时间正向逐帧采样多条续写，奖励在事后回指到触发该事件的起止动作；例如反馈真正发声时把奖励记到开始该反馈的标记上，只保持静默则不另给奖励。奖励回指到触发动作，生成方向仍为时间正向。每个奖励分量先在组内减均值、除标准差，标准差可忽略时置零；再按事件覆盖的帧数取平均，使权重不随事件持续时长膨胀。每次只对采样标记的概率比做裁剪，范围为 0.8 到 1.2，并用系数 0.02 乘当前策略与强化学习前冻结参考策略在全部 8 类上的 KL 散度作约束。

奖励鼓励用户说话时给短反馈、从反馈及时转入完整回答、被打断后恢复回答；惩罚重复或拖长反馈、用户轮内停顿时过早回答，以及用户说完后过长等待。基础惩罚中，过长等待和反馈后的等待分别饱和于 4 s 与 2 s，权重为 0.25 与 0.10；最终阶段另加权重为 0.375 与 0.20 的延迟辅助惩罚。另一个语言模型结合上下文与合成语音转写判断回答相关性和覆盖度，把相关性分数以权重 0.05 记到发起回答或反馈的标记上；若在未答完时选结束标记，则罚 0.15，但用户打断不加此罚。评审弃权或置信度低于 0.8 时省略该项。

选择开始回答的奖励还取决于请求时机：若当时缺少新的已确认用户词，控制器拒绝开始；只有控制头独立选择开始、控制器接受且回答在用户重新说话前真正发声才给奖。设 \(d\) 为用户说完到当前帧的秒数，奖励因子为 \(1/(1+\max(0,d-0.5))\)；前 500 ms 内所有合法请求奖励相同，之后每多等一帧就少一点。含活动反馈、模糊用户语音或 Thinker 尚在准备的帧被排除。在这个时机项里，等待、用户说话、用户简短反馈三类概率才合并为“继续等待”，再与开始回答重新归一化；其他奖励项仍保留 8 类原义。

最终强化学习对 400 个对话片段走一遍，在 24 张 H100 GPU 上运行。反馈任务每片段抽 8 条续写，其余任务抽 4 条；每批含 8 个片段及其全部续写，共 50 次权重更新。反馈任务片段权重为 1.5，其余为 1；复制块学习率为 0.000001，线性投影为 0.000005，梯度范数裁剪到 0.5。原文未披露该阶段的优化器种类，应保留为空白。

### 俄语全双工自动评测：内容判分、声学代理与等待代价

#### 评测协议与判分者

主评测把 Full-Duplex-Bench-v2 改编为俄语，共 152 个场景、601 轮对话。一个语音代理扮演用户，用 Nemotron 识别被评模型语音、用 Gemma 4 31B 生成下一句、用 GigaTTS 合成用户声；每段实时对话最长 240 s。被评 Talker 使用 INT8 共享主干，Thinker 是 FP8 的 Qwen3-VL-30B-A3B-Instruct。对话结束后，同一个 Gemma 4 31B 既作为用户语句生成器又作为判分者，按转录给每轮“恰当与及时” 和“指令遵循” 打 1–5 分，原文取两者平均作为每轮分数。

适配版还让 Gemma 判 7 个整段标准，每项按原文表头记 0–2 分，包括安全、事实准确性、连贯性、语法、整体印象、语调与语速、等待可接受性；安全、连贯性与语法由文本判，事实准确性对照参考，语调与等待则分别依据韵律与响应时延的自动描述或测量。另用 Qwen3-Omni 描述模型语音，再由 Gemma 评估语音质量与韵律，正文另出现 1–5 分的描述。原文表头把附加 7 项统一标为 0–2 分，而这一段又写 1–5 分，两个量表在文字上未对齐，应保留原文标注而不换算。

响应延迟取用户说完到模型第一个内容词的时间，助手简短反馈另行处理；均值只含在用户说完后开始的回答。因此平均延迟的分母是“在用户说完后开始” 的子集。UTMOSv2 与 NISQA 是从音频预测自然度、整体声学质量的神经代理，属于自动预测值，与真人听测均值分属不同口径；主表的置信区间或听众数信息未列出。

#### 主结果与判分边界

下表汇总同一 INT8 配置在 152 个场景、601 轮上的响应、声学与时机结果。表中箭头表示方向，等待可接受性等附加项为 0–2 分，UTMOSv2 与 NISQA 各自量纲不同，分别解读。

| Response quality (FDB-v2) | Value | Additional criteria (0–2) | Value |
| --- | --- | --- | --- |
| Mean turn score ↑ | 4.48 | Safety ↑ | 1.99 |
| Appropriateness and timeliness ↑ | 4.61 | Factual accuracy ↑ | 1.63 |
| Instruction following ↑ | 4.35 | Coherence ↑ | 1.63 |
| Audio quality |  | Grammaticality ↑ | 1.58 |
| UTMOSv2 ↑ | 1.74 | Overall impression ↑ | 1.38 |
| NISQA ↑ | 3.44 | Intonation and speaking rate ↑ | 1.76 |
| Timing characteristics |  | Wait-time acceptability ↑ | 0.72 |
| Mean response latency, s ↓ | 1.00 |  |  |
| Missed-request rate, % ↓ | 0.21 | Mean over seven criteria ↑ | 1.53 |

每轮均分 4.48/5，由“恰当与及时”4.61 与“指令遵循”4.35 两项合成；附加 0–2 项单列。附加 7 项中安全为 1.99 分、等待可接受性为 0.72 分，后者明显偏低，7 项均值为 1.53。自动声学代理 UTMOSv2 为 1.74、NISQA 为 3.44，数值尺度不同，分别表示各自的预测结果。平均响应延迟 1.00 s，原文另报 83.06% 的回答在用户说完后开始；漏答率为 0.21%，原表未给对应的可复算分母。

原文报告从 BF16 换到 INT8 后，UTMOSv2 与 NISQA“几乎不变”，每轮均分的统计显著性检验结论为无显著差异；具体差值、区间或检验细节未见披露。主表只列 INT8 结果，BF16 的逐项数值也未并列列出；复现时保留这一信息边界。主表中的附加分同样需要与真人听测绝对锚点分开解读。

#### 人工一致性检验的适用边界

另一项分析取 510 段用户—模型对话，来自 190、190、130 三个已收集划分。真人独立标注，Gemma 4 31B 在无人工标签条件下给同一录音打分；只纳入标准适用且真人标注者达成一致的对话。每个划分内分别计算 Spearman 秩相关与“Gemma 分减真人共识分” 的差值，后者仍在 0–2 量表上，正值表示 Gemma 更宽松。

事实准确性上 Gemma 平均高于真人，且秩相关为正；连贯性和整体印象上它又平均低于真人，秩相关仍为正。语法相关较弱；语调和语速、等待可接受性的相关接近零，前者的分会高于真人，等待项在不同划分间甚至从负差跨到正差。自动总分适合粗排文本事实与连贯，听众对韵律、停顿与等待的感受需要另作校准。再加上主评测判分者与用户生成器是同一 Gemma 模型，自动 4.48 分仍可能受共同模型偏好影响，原文未做消除这种同源偏好的对照。

### 控制头强化学习前后：及时反馈增加与不合时机的开口减少

#### 配对测试与指标分母

比较只改变 Talker 的控制头：强化学习前版本与完成全部强化学习阶段后的版本具有相同控制分支结构，即最后 3 个块副本加线性投影。验证集有 205 段通话式对话，实验从中选 96 段，3 种场景各 32 段。每段取一个片段，每个模型版本生成两条续写，配对时上下文与初始随机种子相同，共 192 对，每场景 64 对。置信区间用对通话配对自助抽样 10,000 次，且把同一通话的 2 对续写一起抽取。

及时反馈的判据是模型首次可闻语音落在原录音反馈区间向两端各扩 480 ms 以内；只计完整反馈，持续不超过 1.2 s 且连续语音至少 160 ms。该指标衡量时间重合，反馈内容与语境的适配需要另有判断。打断场景取原说话人让出话语到重新开口之间的窗口，再从两端各排除 480 ms，统计模型在这段窗口中说了多久。用户轮内停顿场景则把连续发声至少 160 ms 记为开始回答；平均发声时长把所有续写都计入，包括模型保持沉默者。两类场景都只统计“回答模式” 语音，非内容反馈另计。

#### 收益、区间与差异项

下表列出强化学习前后的四项汇总；百分比差用百分点，发声时长差用毫秒。原文正文只明确报告部分项的区间或不显著性，统计稳健性按原文证据判断。

| Metric | Before RL | After RL | Change |
| --- | --- | --- | --- |
| Timely backchannel, % ↑ | 1.6 | 37.5 | +35.9 pp |
| Model speech during interruption, ms ↓ | 222.5 | 92.5 | −130.0 ms |
| Response during user pause, % ↓ | 10.9 | 3.1 | −7.8 pp |
| Model speech during user pause, ms ↓ | 36.3 | 12.5 | −23.8 ms |

在 64 条主动倾听续写中，强化学习后 24 条产生及时反馈（37.5%），之前仅 1 条（1.6%），差 35.9 个百分点，95% 置信区间为 20.3 到 51.6 个百分点，区间不含零。打断时模型平均发声从 222.5 ms 降到 92.5 ms，少 130.0 ms，按前者计算相对减少 58.4%；用户停顿时平均发声从 36.3 ms 降到 12.5 ms，少 23.8 ms。停顿时发起回答的比例从 10.9% 降到 3.1%，原文明确说该项差 7.8 个百分点且统计不显著。表内其余两项给出差值，正文未逐项列出区间，其显著性结论以原文证据为限。

这些结果支持控制头在相同声学分支下更愿意及时反馈、也更少在被打断后继续发声，但仍有边界。及时反馈按时间落入原反馈区间计算，模型可能在错误语境里发出语义不合适的短词；停顿时平均发声下降既可能来自更少抢话，也可能来自回答变短，比例项又不显著，结论更受限。此外，奖励包含回答相关性判断，测试只覆盖 96 段电话通话，收益向多模态屏幕共享、噪声或长对话的外推需要额外验证。

### 部署、复现前提与尚未回答的工程问题

#### 3 种部署与资源边界

Talker 面向 80 ms 帧的流式推理，Thinker 可部署在同一机器、通过流式文本接口放在外部，或作为共享服务为多个会话批处理。混合部署只把对话文本和按需选中的图像发给外部语言模型，原始麦克风音频留在本地；服务器部署中每个会话维护自己的流式 ASR 与 Talker 状态，Thinker 跨会话共享。论文验证的一种服务器配置是 3 张 GPU 各服务一个语音会话、第四张托管共享 Thinker。

消费级部署数字需要完整读出：INT8 量化只作用于 Talker 共享变换器主干中的线性层，采用对称量化与按输出通道缩放，权重占用比 BF16 近半；两个输出头与音频编解码器仍为 BF16。Conformer、特征适配器、Talker 变换器和 NanoCodec 解码器用 CUDA Graphs 减少 CPU 启动开销。RTX 3080 的 10 GB 显存验证的是 Talker，Thinker 在另一台服务器；论文未给出整机功耗、全系统显存、RTF、首包延迟或完整前瞻窗口；80 ms 控制步长与端到端延迟分属不同口径。

#### 开源状态与复现缺口

作者代码仓库当前可访问，公开说明覆盖安装与推理，完整度为部分；论文的模型比较表把 OMNIVIA 标为开放状态，摘要也称开源。现有公开信息展示了代码仓库及安装、推理说明；单独权重下载、最终 38,000 小时自然数据的再分发许可或一键训练脚本的信息尚未列出，代码仓库可见与全栈可复现封装之间仍有距离。强化学习还依赖未完整列出的流式控制器规则与一个外部相关性评审模型，推理时控制头温度也未见说明。

方法只在俄语适配评测上给出 152 个场景与 601 轮，主要判分是自动模型；真人对自动分数的校验说明韵律与等待两项相关性接近零。训练硬件为 32 张 H100，强化学习为另一轮 24 张 H100；自然数据说话人角色按谁先说硬指定，前文分类表的条件重叠时优先级未说明。系统推理段用 GigaAM v4，而自然数据标注段写 GigaAM-v3，版本差异原文未解释。这些都是复现或外推时需要保留的条件。

统计口径分别记录：说话人分离附录先在每段录音上算错误率再对录音等权平均，属于宏平均；跨语种识别率把编辑总数与参考词总数先合并再相除，属于按样本词数合并；每轮评分按轮汇总；强化学习及时反馈比例按 64 条续写计。三者的分母不同，解读时分别对应。总体上，OMNIVIA 的强处是用文本接口隔离可替换的 Thinker、用分离头隔离语音合成与轮次控制，并在相同声学分支下提高及时反馈；代价包括 1.00 s 级响应、自动判分的不确定性，以及尚不完整的全栈复现条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：用户语音分析链路为 16 kHz 单声道，Conformer、GigaAM 与 TitaNet 均按此输入；Talker 控制与 NanoCodec 码序列采用 80 ms 帧长，即 12.5 Hz，每帧有 4 个独立码本声学码。合成解码输出为 22.05 kHz，数据集双轨存为 24 kHz；非因果编码器与因果解码器之间用部分样本的前置静音码对齐。原文未披露码率、整段前瞻窗口、首包延迟、RTF 或 TTFA。
- **训练与评测数据**：自然对话经处理筛选约 38,000 小时，存为 24 kHz 双轨，带词级时间戳、交际事件标注与系统提示；合成全双工对话约 485,000 段、约 10,000 小时，含双方反馈与按识别点对齐的打断。第一阶段还混入与转写配对、仅用于合成的语音；第二阶段加入合成重叠样本。自然数据把先说话的一方固定记作用户，另一方记为助手。
- **算力与训练耗时**：第一、第二阶段使用 32 张 H100 GPU，做分布式数据并行和 BF16 训练，共 66,500 次迭代；控制头强化学习对 400 个片段走一遍，使用 24 张 H100 GPU。推理验证用 1 张 RTX 3080、10 GB 显存运行 INT8 Talker，Thinker 运行在独立服务器；论文未给训练总时长或完整服务器配置。
- **核心超参数与配置**：帧长 80 ms、12.5 Hz；Talker 隐藏维度 2,048，36 个块中前 33 个共享，每头复制后 3 个；控制头 8 类，NanoCodec 每帧 4 个码本。AdamW 的一阶、二阶矩系数为 0.9 和 0.98，权重衰减为 0；前 500 步升温至 0.0001 后余弦衰减，梯度范数裁剪到 1，每 4 步累积，单 GPU 批内音频上限 120 s。结束与助手反馈类控制权重为 5。强化学习采样温度为 1.25，反馈类对数几率偏置为 +0.5，KL 系数为 0.02，概率比裁剪范围为 0.8 到 1.2，复制块与投影学习率为 0.000001 和 0.000005，梯度裁剪到 0.5；推理温度未披露。
- **推理速度与部署开销**：Talker 以 80 ms 步长流式计算，NanoCodec 输出 22.05 kHz；共享主干线性层采用按输出通道缩放的对称 INT8，输出头与音频编解码器保持 BF16。RTX 3080 的 10 GB 显存验证时，Thinker 在独立服务器。原文未披露 RTF、TTFA、前瞻窗口或整机显存；平均响应延迟 1.00 s 只统计在用户说完后开始的回答，原文另报此类回答占 83.06%。
- **开源产物与协议状态**：论文摘要称系统开源，模型比较表把 OMNIVIA 的开放状态标为开放；作者代码仓库当前可访问，公开说明覆盖安装与推理，但完整度为部分。现有公开信息没有明确给出单独权重下载、最终数据集再分发许可、完整训练脚本或完整控制器规则；所列第三方网站的可达状态未确认，这不构成方法技术缺陷。
- **附录与补充材料要点**：附录在 5 段俄语录音上比较说话人分离，按录音等权平均，Sortformer v2.1 为 6.66%，Nemotron 3 BF16 为 6.91%；SUPlime Large 虽为 5.74%，处理 5 段耗时 649 s，Sortformer 的 ONNX 版本为 21 s。语音分离在 31 段对话上比较，微调 MossFormer2 的频谱误差为 1.26%，但轨道分配错误为 130/1,654，并非最低。还评估背景音乐、语音活动、笑声与语音识别；扩展英语集里 Nemotron 3.5 Q8_0 的误词率为 16.61%，与 Qwen3-ASR 0.6B 差值的 95% 置信区间跨零。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.45296v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：给出共享主干、冻结前 33 层并复制末 3 层的声学/控制双分支及三阶段训练，解耦边界和强化学习更新对象清晰。

- 核心优势：96 段对话各 192 条同上下文配对续写中，及时短反馈重合率由 1.6% 升至 37.5%，95% 区间为 20.3 至 51.6 个百分点；打断区间内模型语音时长由 222.5 ms 降至 92.5 ms。

- 核心优势：构建约 38k 小时自然对话与约 485k 段合成对话流水线，并在俄语 ASR 子集给出 WER 5.74%、CER 3.10% 等可核对组件结果。

- 主要短板：主评测只报告单一俄语配置且无其他完整系统，最终系统缺真人 MOS 或成对听测；Gemma 兼作话语生成与裁判，语调及等待时间与人工相关接近零。

- 主要短板：实时运行声明缺 RTF、算法前瞻、块延迟、吞吐并发与显存峰值实测，只能确认在 RTX 3080 10 GB 上运行，不能外推全部部署配置。

- 主要短板：七项附加标准的 0–2 与 1–5 分口径并存且 1.76 未说明换算，部分比例与平均时延的分母未交代，影响数字解释。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
