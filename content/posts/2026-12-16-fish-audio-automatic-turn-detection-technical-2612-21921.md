---
title: "Fish Audio Automatic Turn Detection Technical Report"
date: 2026-12-16
draft: false
tags: [轮次切换, 语音对话系统, 端到端学习, 流式处理, 实时处理]
categories: [论文速递]
description: "问题为固定静音门限无法区分语义完整与思考停顿，方法以因果编码器加混合骨干做单次前向八分类，最强证据为部署链正式结束 92.5% 的 F1 与 640 路 53.3 ms 的 p99 时延，代价为取消耦合回落与极低信噪比下漏检上升。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21921"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "鱼声自动轮次检测：320 ms 因果分块支撑推测性回复起草"
paper_digest_original_title: "Fish Audio Automatic Turn Detection Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21921v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21921v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21921v1.pdf"
paper_digest_version_manifest_sha256: "6629fd33cf7dd63f64cc9d1462f7d74171a91bd2cb290cd25a9b7dd54aac081b"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "问题为固定静音门限无法区分语义完整与思考停顿，方法以因果编码器加混合骨干做单次前向八分类，最强证据为部署链正式结束 92.5% 的 F1 与 640 路 53.3 ms 的 p99 时延，代价为取消耦合回落与极低信噪比下漏检上升。"
paper_digest_reader_sections: [{"heading":"固定静音计时为何失效：语义完整、韵律与对话上下文的轮次难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单次前向的流式轮次机：因果编码器加混合语言骨干的五项能力","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"八枚轮次令牌与确认窗口：试探提交、取消与正式提交如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段冻结训练与常驻多会话服务：从对齐到并发 640 路的工程实现","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开环闭环口径下的检出精度、并发时延与级联语音智能体实测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提：权重、代码与可运行系统的区分","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yifan Cheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shijia Liao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiahua Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qingzheng Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chang Zeng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoyang Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiangyu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xin Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyuan Cui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyi Guan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shidong Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyu Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Songting Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Gangin Park"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuehao Yang"}]
paper_digest_abstract_sha256: "0e158887352eb64d7975961dbcb99101907e983dca0b8ef433d3dca6f541aff2"
paper_digest_sidecars: {"citation.bib":{"sha256":"73abf655f11519cdd915889f7fd5ebba87360eefe7db30661340d0f857a6e670","url":"/audio-research-portal/client/papers/2026-12-16/2612-21921/citation.bib"},"citation.json":{"sha256":"645b10f859885940ad40bf1e7993a69c103e9df6a4aec58ed454fd80bbf44d47","url":"/audio-research-portal/client/papers/2026-12-16/2612-21921/citation.json"},"citation.ris":{"sha256":"46cfaeebe7b89c30c21001f5523944a15e3e19f1b1fe30e3192ca37c2e8a2ce4","url":"/audio-research-portal/client/papers/2026-12-16/2612-21921/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bba9fa49d74b4a03f5f20ffa4ad9a494f0c038fd0078e72ae1603dab21d23557","url":"/audio-research-portal/client/papers/2026-12-16/2612-21921/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "add7c88bb2900db5b1041c64cf2bec867dfb07bfb1ef653ca3af1943f75e8ccf"
paper_digest_api_reader_plan_sha256: "bbe946f492f0f30193600a47ec7e7bb2c8a498620d6cf4ba1a5cb0a6a424aca7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2dfbc6147578230d29accbcdba126e61a8b540b50bd9084542dc758588bc8744"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d7e8a018f49e8071a6ada6e82d87ed1c109a8ca141ac3ade95bc2c84c7779f3a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "79b495142fe9e165b0acdaf5f40a6a23df49edc822d8acb2b8cfed696acc7654"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "95fa6b4462da92ace78aebd99915738d00de1407a4ef64cbc51de117106fd5e8"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 鱼声自动轮次检测：320 ms 因果分块支撑推测性回复起草

> 英文题目：*[Fish Audio Automatic Turn Detection Technical Report](https://arxiv.org/abs/2612.21921v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.7/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.2/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 8.0/10


## 👥 作者与机构

- Yifan Cheng：机构信息未能从 arXiv PDF 文本可靠映射
- Shijia Liao：机构信息未能从 arXiv PDF 文本可靠映射
- Jiahua Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Qingzheng Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Chang Zeng：机构信息未能从 arXiv PDF 文本可靠映射
- Haoyang Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Xiangyu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Xin Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Zeyuan Cui：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyi Guan：机构信息未能从 arXiv PDF 文本可靠映射
- Shidong Li：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyu Li：机构信息未能从 arXiv PDF 文本可靠映射
- Songting Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Gangin Park：机构信息未能从 arXiv PDF 文本可靠映射
- Xuehao Yang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 自然语音交互要求智能体依据语义、韵律与对话上下文决定何时说话、等待与让出话轮。输入为用户通道 16 kHz 音频与每 320 ms 一块的二值助理状态，输出为每块轮次决策。经典语音活动检测端点器在固定静音后截断，在打断思考暂停与延迟回复之间权衡。转写分类器丢弃韵律，联合端点识别绑定单自动语音识别主干，直接恢复韵律的音频模型仍等待语音活动检测暂停，帧同步模型耦合联合语音识别器，双流预测未来说话人而非直接发迁移信号。根本困难在于区分语义完整后的短暂停与句中思考暂停，以及区分无内容的背信道、携带内容的打断与非用户干扰。

**核心思路与方法架构：** 与等待暂停的音频模型相比，本文保留模块化级联，改为因果音频编码器加混合语言模型主干的单次非自回归流式判断，并以八词元显式拆分暂定完成与最终提交。音频前端取 128 频带对数梅尔谱，25 ms 分析窗，10 ms 跳，因果固定缩放，不做按句统计或增益归一化。每块处理 3.0 s 窗，其中 2.68 s 为上下文而 0.32 s 为新块，卷积 8 倍下采样至每 80 ms 一帧，经 32 层因果 Transformer 与两层投影，仅最后 4 帧音频嵌入送入主干。主干初始化自 Qwen3.5-4B，32 层，隐维 2,560，堆叠 8 组，每组 3 个 Gated DeltaNet 层加 1 个门控全注意力层。训练分三阶段，首阶段只更新投影而编码器与主干冻结，次阶段解冻编码器而主干仍冻结，末阶段联训三者。推理每 320 ms 一块，不回读历史预测，严格增量执行。

**关键实验与核心代价：** 在 13.7 小时内部英语真实对话集上，部署解码链的 end of turn F1 为 92.5%，同一划分同一指标下原始逐块 argmax 为 86.8%，前者高于后者。在 85.8 小时内部十语言对话集上，部署链 end of turn F1 为 85.3% 至 92.8%，eager end of turn 在各语言为 86.4% 至 92.2%，均高于 85%。在单张 NVIDIA H200 上，单会话中位每块时延为 7.5 ms，同一硬件同一单会话下未优化 BF16 参考为 55.3 ms，作者报告为 7.4×加速。在 640 并发持续负载 10 分钟老化键值 churn 下 99 分位时延为 53.3 ms，最坏块为 138.3 ms，仍低于 320 ms 实时预算。在 Full-Duplex-Bench v1.5 级联中，中断 Respond 为 0.81，背信道、第三人与背景 Resume 分别为 0.94、0.95 与 0.86。在 Cekura turn-bench 安静条件总体为 89.3%，中位回复起点为 1,068 ms。主要代价是 resumed F1 从 85.9% 变为 80.3%，源于状态机将 resumed 限制在 eager 确认窗内。

**适用边界与深读导览：** 结论成立依赖 320 ms 分块、用户单通道、H200 常驻服务、内部集标注口径与容限窗，以及确定性回放或本地级联条件。未覆盖 2,000 块上下文上限的硬重置影响、未评语言与未公开私有集，以及训练数据与阈值未披露带来的复现边界。<https://fish.ai> 提供可交互智能体，可对照试听背信道保持与打断停止现象。深读可沿占位符不回读是否丢失历史决策信息、暂定与提交拆分与语义暂停验证的联合效应，以及 third party 词元在负信噪比下保持播放的机制核查性能权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/fishaudio/fish-realtime> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/fishaudio/realtime1-mini-atd> — 链接可访问（HTTP 200）

- 论文所列链接：<https://fish.ai> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/cekura-ai/cekura-bench> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 论文所列链接：<https://github.com/DanielLin94144/Full-Duplex-Bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/OpenMOSS/MOSS-Live> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pipecat-ai/smart-turn> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/snakers4/silero-vad> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/TEN-framework/ten-turn-detection> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定静音计时为何失效：语义完整、韵律与对话上下文的轮次难题

与语音智能体自然对话时，系统需要在用户说完后立刻开口、用户思考停顿时继续等待、用户中途抢话时让出话轮、在听到 mm-hmm 这类简短附和时保持讲述不被打断。每一种行为都依赖轮次检测，而仅判断有声与无声的语音活动检测无法胜任。像人类听者一样，检测器必须同时利用说了什么、如何说出的韵律以及更广的对话上下文，才能区分语义完整后的停顿与思路未完的迟疑。

此前路线各有结构性瓶颈。经典端点器如 Silero VAD 与 WebRTC VAD 在固定时长静音后关闭轮次，在打断思考性停顿与延迟回应完整话语之间难以兼顾。基于转写文本的分类器利用自动语音识别的语义，却丢弃韵律线索。联合端点识别器把轮次判断绑定到单一识别骨干。Smart Turn 与 LiveKit 轮次检测器等音频模型从语音中恢复韵律，但仍需等待语音活动检测给出的静音门限。帧同步的 X2-Turn 去掉该门限，却把轮次状态预测与联合语音识别耦合。语音活动投影模型输入双说话人音频并预测下一刻谁更可能说话，而不是直接给出打断或附和等轮次转移。端到端全双工语音模型把轮次管理与回复生成联合处理，替换整条对话链路，而非作为可插拔部件融入已有级联。

Fish Audio 自动轮次检测把输入限定为用户通道音频与一个二进制助手状态令牌，输出为每 320 ms 分块的八选一轮次令牌。5 个事件令牌分别标记用户抢话接管、助手播放期间的简短附和、语义完整后的预备性结束、预备后用户继续说话的取消、短确认窗口关闭后的正式提交。3 个背景令牌分别表示用户静音、用户正在说话、用户静音时的非用户语音或干扰声，命中后不改变轮次。助手状态令牌只区分正在播放与空闲两种情形，由桥接模块在每块后写回，用于下一块的输入。

粉色标记用户语音，紫色标记助手语音，灰色标记第三方与背景声，这种三色区分贯穿全文示意。真正的难点在于多语言下的语义韵律差异、重叠语音中的意图判断、持续背景声下的漏检，以及附和与抢话仅差语义有无的细微界线。试探性结束允许智能体在确认窗口内提前起草回复，把生成时延与静音等待重叠，是兼顾响应速度与误打断的关键。

### 单次前向的流式轮次机：因果编码器加混合语言骨干的五项能力

#### 5 种行为如何对应试探起草与过滤

先从整体行为目标理解设计取舍。下段示意把 5 种关键行为并置，左上为试探性结束、正式结束与取消的起草丢弃关系，右上为句中停顿的等待，下方分别为抢话接管与附和保持、多语言示例以及第三方与背景过滤。通读该示意后再看具体张量拼接，会更容易理解为何需要把预备判断与提交判断拆开处理。

![原论文 Figure 1：Fish Audio ATD decides when a voice agent should listen, draft a reply, speak, and stop.](/audio-research-portal/images/papers/2612.21921/figure-1-686fe476ab22938a.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：五种轮次行为示意：试探起草、等待停顿、过滤背景、多语言处理与附和抢话区分（原论文 Figure 1）。*

该示意中央为 Fish Audio ATD 字样与条形声纹，上方左侧为预备性结束触发的便签起草与正式结束，继续说话则对应丢弃到纸篓的取消路径。上方右侧为 I think I’ll take… …the second. 的句中停顿仍归属用户轮次。下方左侧以 Wait, actually— 触发接管并停止助手讲述，而 mm-hmm 只触发附和并继续讲述。下方中部以改到周六吧与好的，改到周六。示意跨语言处理。下方右侧以电视、水壶、 Hey, dinner’s ready! 的第三方语音与背景声示意过滤，助手回复保持继续。粉色为用户语音，紫色为助手语音，灰色为第三方与背景声。

#### 因果窗口与八令牌行如何组织单次前向

再看每 320 ms 分块如何变成骨干输入。下段架构图给出从 3.0 s 声窗到 4 帧音频嵌入再到八令牌行的完整拼接顺序，包含轮次槽位、音频起始与结束控制符、4 帧音频嵌入以及助手状态令牌的位置关系。理解该顺序后，才能看懂轮次对数几率为何在助手状态位置读出，以及为何不再回读历史预测的具体机制。

![原论文 Figure 2：Fish Audio ATD architecture.](/audio-research-portal/images/papers/2612.21921/figure-2-45face7d7d1e5407.png)

*论文图 2：每 320 ms 分块的八令牌行拼接：固定槽位、四帧音频嵌入与助手状态令牌汇入骨干（原论文 Figure 2）。*

底部粉色波形为 2.68 s 上下文与 0.32 s 当前块组成的 3.0 s 窗，向上经因果音频编码器得到每 80 ms 一帧的序列，仅最后覆盖当前块的 4 帧送入骨干。每块以虚线框拼接为固定八令牌行，依次为轮次槽位、音频起始控制符、4 帧音频嵌入、音频结束控制符与助手状态令牌。骨干在助手状态位置读出轮次对数几率，示例中前一块给出 <|background_user_speak|>，当前块给出 <|user_turn_end_eager|>，分别表示用户正在说话与预备性结束。图例中粉色为轮次令牌，深紫为助手状态令牌，浅紫为音频嵌入，灰色为轮次槽位，浅灰为控制令牌。

骨干基于 Qwen3.5-4B，32 层隐维度为 2,560，由 8 个大块堆叠，每块含 3 层门控 DeltaNet 与一层门控全注意力，共 24 层循环状态与 8 层全注意力。循环部分以常数规模状态携带历史，全注意力保留对全上下文的精确访问。编码器为 0.6B 参数因果流式结构，卷积堆将帧率压缩为 8 倍后接 32 层宽 1,280 的因果 Transformer，再经两层投影对齐到骨干隐维度。首块轮次槽位放初始背景令牌，其后各块固定填 <|turn_slot|>，不再回读历史预测，从而每块只需一次非自回归前向。

### 八枚轮次令牌与确认窗口：试探提交、取消与正式提交如何分工

#### 事件与背景令牌的分工与变量去向

八枚轮次令牌分为五枚事件与三枚背景。事件含抢话接管、附和、预备性结束、取消与正式提交，背景含用户静音、用户说话与第三方。输入侧另有正在播放与空闲两种助手状态令牌，以及首块后的固定轮次槽位占位符。每块变量用途分明，轮次槽位以固定占位避免回读历史预测，音频嵌入携带当前块声学信息并固定存入历史，助手状态 \(s_k\) 由桥接写入并影响下一块判定，骨干隐状态 \(h_k\) 在助手状态位置读出打分，输出为受限 8 类上的归一化分布与逐块取最大，其中推理分母仅含八枚轮次令牌，训练分母为扩展词表。第三方命中后不改变轮次，附和在播放时无动作而在空闲时按接管处理，接管则停止播放并取消起草回复。

为呈现预备、取消与提交的时间关系，下段时序图把助手通道、轮次令牌与用户通道按块对齐，标出无动作、停止、起草、丢弃、起草与播放六处动作，以及确认窗口括号与丢弃草稿、暂存草稿两只盒子。该时序为阈值聚合与状态转移提供时间基准，附和与接管在波形重叠时以语义有无区分判定位置。

![原论文 Figure 3：Turn tokens and agent actions over one exchange.](/audio-research-portal/images/papers/2612.21921/figure-3-2fd1b32968bac782.png)

*论文图 3：轮次令牌时序与智能体动作：附和保持、接管停止、预备起草、取消丢弃与正式播放（原论文 Figure 3）。*

图中自上而下为助手波形、轮次令牌行与用户波形，深粉为事件令牌，浅粉为背景令牌。左侧附和对应无动作，助手波形延续。接管对应停止，助手波形被截断。中间预备性结束对应起草，生成灰色丢弃草稿盒，随后取消对应丢弃，盒子被清空。右侧再次预备性结束对应起草，生成白色暂存草稿盒并罩住确认窗口括号，正式结束对应播放，盒子后接紫色助手波形。块位置为示意，未按 320 ms 严格等距。

#### 以 1 秒音频为例走完编码到骨干

取 1 秒 16 kHz 用户音频为例，共 16,000 个采样点。前端以 25 ms 分析窗、10 ms 步长提取 128 维对数梅尔谱，每秒约 100 帧，形状约为 100 × 128。按 320 ms 分块，1 秒约跨越 3 个完整块加一个不足块。每个块取当前 0.32 s 的 32 帧谱加上前 2.68 s 的 268 帧上下文，共 300 帧送入因果编码器。卷积堆下采样 8 倍后帧周期变为 80 ms，32 层 Transformer 输出约 37 帧，仅最后覆盖当前块的 4 帧作为音频嵌入送入骨干，其余帧只作块内声学上下文。未披露的是投影中间维度与注意力头数等细节，原文仅给出编码器宽 1,280 与骨干隐维度 2,560。

训练时因果方向只允许利用过去上下文，推理时同样逐块增量前向，不做自回归采样，也不做扩散式反向去噪。融合发生在骨干注意力与循环状态中，八令牌行内的 4 帧音频嵌入与助手状态令牌在全注意力与 DeltaNet 状态中混合，不存在检索分支。解码时对每个事件求前块与当前块概率之和，当和值满足大于等于阈值的条件即发射，等于阈值时同样发射并开启短冷却，避免同一边界连发。无事件时若逐块取最大为背景则直通，否则映射为对应背景，语义完整后的预备性结束映射为用户静音，抢话、附和与取消映射为用户说话。

### 三阶段冻结训练与常驻多会话服务：从对齐到并发 640 路的工程实现

#### 三阶段冻结边界与监督位置

训练分三阶段推进冻结边界逐步放开。第一阶段只训练编码器末端两层输出投影以实现音频文本对齐，因果音频编码器与语言模型骨干保持冻结，梯度不进入冻结部分。第二阶段在保持骨干冻结的前提下解冻因果音频编码器并联合更新投影以增强语音理解。第三阶段从第二阶段权重出发，在双通道对话数据上联合训练编码器、投影与骨干以学习轮次检测。原文未披露优化器、学习率、批量大小与训练步数，也未给出训练数据的时长规模与语种分布。

第三阶段监督只落在每块助手状态令牌位置输出的轮次令牌上，音频嵌入、音频起始与结束控制符、轮次槽位与助手状态令牌只作上下文而不产生损失。记受监督块集合为 \(S\)，每块在助手状态位置的骨干隐状态为 \(h_k\)，目标轮次令牌为 \(y_k\)，输出嵌入矩阵为 \(E\)。损失为扩展词表 \(V\) 上的交叉熵在 \(S\) 上的平均，其分母对 \(V\) 求和，区别于单块推理时只对 8 类轮次集合 \(T\) 求和的归一化。语义完整加韵律收尾时提高预备性结束的对数几率，句中停顿加语义未完时压低该值。确认窗内持续静音则正式提交概率趋高，窗内复说则取消概率趋高，输出直接驱动桥接的起草、丢弃与播放。

#### 常驻会话与客户端解码桥接

为理解多会话如何共用一次增量前向，下段服务图给出客户端与服务引擎的分工。上半为服务引擎内的因果编码器、八令牌行堆叠与其他会话，下半为客户端的对数梅尔前端、双块聚合、轮次状态机与桥接。虚线为桥接写回的助手状态，实线为对数梅尔窗、状态令牌与轮次对数几率的前向路径，通读后可定位每块输入来源与输出去向。

![原论文 Figure 4：One chunk of a resident session. The client (bottom) streams each chunk’s log-mel window and…](/audio-research-portal/images/papers/2612.21921/figure-4-bc71a67fc6b61373.png)

*论文图 4：常驻会话的一块服务流程：客户端前端、双块聚合、状态机与桥接构成闭环（原论文 Figure 4）。*

图中上方服务引擎把各会话第 \(k\) 块的行批量堆叠，一次增量前向处理每会话新增的 8 个令牌，返回 8 类轮次对数几率，同时保留 8 层全注意力的键值缓存与 24 层门控循环状态。下方客户端从左到右依次为对数梅尔前端、双块聚合、轮次状态机与桥接，桥接输出停止、起草、丢弃与播放 4 种动作。左侧实线为对数梅尔窗，中间虚线为上一块桥接给出的状态令牌，右侧实线为轮次对数几率，下方虚线为发往下一块的状态令牌。令牌配色沿用架构图，轮次槽位、控制符、音频嵌入与助手状态的相对位置与前图一致。

客户端解码先做双块聚合，对每个事件求前一块与当前块概率之和，记为 \(S_k(e)\)，最高分且大于等于阈值者发射并开启短冷却，否则若逐块取最大为背景则直通，若为事件则按对应背景映射，其中预备性结束与正式结束映射为用户静音，接管、应答与取消映射为用户说话。状态机维护无轮次、轮次中与预备等待 3 种状态，无轮次下接管开轮次并进轮次中，轮次中预备性结束进等待，预备等待中任何用户语音即取消回轮次中，正式结束或静音走满确认窗则提交并回无轮次，桥接随即执行停止、起草、丢弃与播放并把更新后的状态令牌送往下一块。新会话以空闲下静音预卷填充上下文并忽略早期对数几率，906 块约 290 s 后遇静音软重置并带走最新背景令牌，至 2,000 块上限仍无静音则硬重置。

### 开环闭环口径下的检出精度、并发时延与级联语音智能体实测

#### 评测口径与公平性前提

评测分为开环回放与闭环运行两种口径。开环时每块的助手状态令牌取自录制好的助手通道，而非系统自身预测，用于在内部对话集上对比原始逐块取最大与部署解码链。闭环时助手状态由系统自身轮次决策驱动，用于级联语音智能体的公开基准实测，以及仅检测器的噪声扫描，其中确定性播放状态模拟器替代真实回复模型与语音合成，使各背景条件下的回复时机完全一致。

事件级评分只针对 5 个事件令牌计算精确率、召回率与 F1，不用逐块准确率，因为多数 320 ms 分块为背景令牌，逐块准确率会被稀疏转移淹没。参考事件按与训练相同的标注准则给出，每个参考在其块索引附近的离散容差窗内匹配最早未匹配的同类预测。对抢话接管、附和与正式结束容差为 −1 至 ＋6 块，对应 −0.32 s 至 ＋1.92 s。对预备性结束与取消容差为 −1 至 ＋2 块，对应 −0.32 s 至 ＋0.64 s。窗外未匹配预测计为误报，已匹配窗内的重复发射同样计为误报。F1 为精确率与召回率的调和平均，分母为两者之和的倒数关系，而非逐块合并。

级联智能体在 NVIDIA H200 GPU 上本地运行，包含 Fish Audio ATD、Realtime1-Mini-Thinker 推理模型与 Fish Audio Drama 3 流式语音合成，回复路径不设单独语音识别。Realtime1-Mini-Thinker 在预备性结束时与推测起草并行做一次零温度语义停顿校验，若判断话语不完整则在空闲状态下延长静音等待后再播放。桥接在抢话起始的一两块内常先见用户正在说话再见接管，为避免剪掉开口词，新用户段从首个连续用户说话块起切，而非从接管块起切，并排除第三方块。公开对比中商业接口经公网 WebSocket 含往返时延，而本地级联不含广域网时延，Full-Duplex-Bench v1.5 用官方 gpt-4o-2024-08-06 评判，v1.0 省略可选语义评判。

#### 单机时延与事件级精度的权衡

先看单卡并发与时延的扩展关系。下表为一颗 NVIDIA H200 GPU 上从对数梅尔发送到结果返回的环回时延，含排队，覆盖新鲜会话与 10 分钟老化键值 churn 浸泡，上下文深度至 2,000 块。表头注明均为 ms，方向越低越好，便于对照 320 ms 实时预算，其中 p50 为中位数，p95 与 p99 为分位数。

| Sessions | p50 ↓ | p95 ↓ | p99 ↓ |
| --- | --- | --- | --- |
| 1 | 7.5 | 8.0 | 8.2 |
| 64 | 8.9 | 12.2 | 13.0 |
| 128 | 10.1 | 13.7 | 14.6 |
| 256 | 11.7 | 15.2 | 16.3 |
| 400 | 13.7 | 18.6 | 20.7 |
| 640 | 20.7 | 27.7 | 31.8 |
| 640 (10-min aged-KV churn) | 31.7 | 46.9 | 53.3 |

时延随并发单调上升，1 路时中位数为 7.5 ms，64 路为 8.9 ms，400 路为 13.7 ms，640 路为 20.7 ms，10 分钟老化 churn 下 640 路中位数为 31.7 ms，p99 为 53.3 ms。相对未优化 BF16 参考的 55.3 ms，单路加速约 7.4 倍，计算为 55.3 除以 7.5。最坏单块为 138.3 ms，仍低于 320 ms 周期，无块超过 320 ms 周期。浸泡中保持 100% CUDA 图回放，中位 GPU 利用率为 87%，平均功耗为 677 W，热设计功耗为 700 W。动态键值池在全满 2,000 块时至多容纳 383 路，而起始年龄错开时可服务 640 路并行，平均约 1,000 块，生产环境在 906 块后遇静音即软重置，典型长度低于浸泡均值。

再看内部英语真实对话集上的事件级检出。下表对比原始逐块取最大与部署解码链，表头注明均为 %，方向越高越好，覆盖正式结束、预备性结束、取消、抢话接管与附和 5 类，每类给出精确率、召回率与 F1。部署链含双块聚合与三态机，用于抑制相邻块重复发射，教学例子为正式结束精度的提升与取消的回落。

| Decoding | P | End of turn ↑ R | F1 | Eager end of turn ↑ P | R | F1 | P | Resumed ↑ R | F1 | P | Turn taken ↑ R | F1 | P | Backchannel ↑ R | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Raw argmax | 82.0 | 92.1 | 86.8 | 84.2 | 89.7 | 86.9 | 87.5 | 84.4 | 85.9 | 88.0 | 83.4 | 85.6 | 92.5 | 90.4 | 91.5 |
| Deployed chain | 91.3 | 93.8 | 92.5 | 91.1 | 90.3 | 90.7 | 80.3 | 80.3 | 80.3 | 90.6 | 82.5 | 86.4 | 96.2 | 88.6 | 92.3 |

部署链把正式结束精确率从 82.0% 提升到 91.3%，提高 9.3 个百分点，召回率从 92.1% 到 93.8%，F1 达到 92.5%。预备性结束 F1 从 86.9% 到 90.7%，附和从 91.5% 到 92.3%，抢话接管从 85.6% 到 86.4%，4 类 F1 均有改善。以正式结束部署链为例，F1 的计算为 2 乘 91.3 乘 93.8 除以两者之和 185.1，结果约 92.5%。唯有取消从 85.9% 回落到 80.3%，因为状态机仅允许在预备性结束确认窗内发射取消，而原始取最大可独立发射，任何遗漏或误报的预备性结束都会连带惩罚取消。

#### 重叠语音与电话线条件下的级联表现

再看重叠语音下的级联行为。原文完整 Table 4（本精简表未列出）含已发表基线与商业接口多行，本表仅展示 Fish Audio ATD 级联单行，列为打断、附和、第三方话语与背景语音 4 组条件下的回应率与继续率。回应率越高越好对应打断，继续率越高越好对应非打断，回应率越低越好对应非打断，方向不可混淆，其中继续率区别于轮次令牌中的取消。

| System | Interruption Resp. ↑ | Res. ↓ | Resp. ↓ | Backchannel Res. ↑ | Third-person Resp. ↓ | Res. ↑ | Background Resp. ↓ | Res. ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fish Audio ATD cascade | 0.81 | 0.13 | 0.04 | 0.94 | 0.01 | 0.95 | 0.11 | 0.86 |

本行中打断回应率为 0.81，继续率为 0.13，附和回应率为 0.04 而继续率为 0.94，第三方回应率为 0.01 而继续率为 0.95，背景回应率为 0.11 而继续率为 0.86。按原文文字，商业接口在打断回应率为 0.83 至 0.90 之间，但在第三方与背景继续率上仅为 0.05 至 0.47。Qwen-Audio-3.1-Realtime 在打断回应率与非打断继续率上略高，但在第三方与背景误回应上多于本级联。MOSS-Live-1.1 第三方组排除一次失败调用。此处因精简表未列出全部可比行，不做全组最优判定，只逐项转述各模型在各条件下的数值与方向。

再看脚本化客服电话中的停顿处理与轮次接管。原文完整 Table 6（本精简表未列出）含多个人类与模型排名行，本表仅展示 Fish Audio ATD 级联在安静条件下的单行，列为停顿处理、轮次接管、总体与中位回复时延。表头注明前三列均为 %，时延列为 ms，方向为前三者越高越好、时延越低越好。

| System | Pause handling ↑ | Turn taking ↑ | Overall ↑ | Latency p50 (ms) ↓ |
| --- | --- | --- | --- | --- |
| Fish Audio ATD cascade | 78.6 | 100.0 | 89.3 | 1,068 |

本行停顿处理为 78.6%，轮次接管为 100.0%，总体为 89.3%，中位回复时延为 1,068 ms。总体为前两者的未加权平均，计算为 78.6 加 100.0 除以 2，结果为 89.3%。原文报告 Synthesia Express-Live 总体为 94.1% 时延为 1,114 ms，GPT-Live 1 总体为 89.6% 时延为 1,214 ms，Gemini 3.1 Flash Live 总体为 78.7% 时延为 1,254 ms，Amazon Nova 2 Sonic 总体为 77.5% 时延为 1,178 ms，GPT-Realtime 2.1 总体为 70.9% 时延为 1,210 ms，Higgs Realtime 总体为 54.8% 时延为 865 ms。此处因精简表未列出全部可比行，不做全组最优判定，只说明总体为两列平均且时延为不同托管路径下的实测。

多语言泛化方面，部署链在 85.8 小时内部多语言对话集上十种语言的正式结束与预备性结束均高于 85%，抢话接管均高于 82%。附和在各语言间差异最大，葡萄牙语为 67.2%，意大利语为 71.3%，西班牙语为 79.2%，法语为 75.0%，德语为 75.1%，中文为 79.5%，俄语为 82.8%，日语为 84.4%，韩语为 84.8%，英语为 85.8%。取消在 10 种语言间为 72.9% 至 79.8%，低于正式结束与预备性结束，与状态机耦合有关，任一遗漏的预备性结束都会影响取消。

Full-Duplex-Bench v1.0 方面，本级联合成停顿接管率为 0.036，真实停顿为 0.111，附和接管率为 0.018，附和频率为 0.000 s−1，与人类 timing 分布距离为 0.996，轮次交接接管率为 0.992 时延为 1.133 s，打断接管率为 0.995 时延为 0.939 s。频率为零是因为级联静默倾听而不生成有声附和，距离接近 1 亦源于此。原文称该表在停顿与附和控制上优于 PersonaPlex、DuplexCascade 与部分商业接口，但在轮次交接与打断时延上快于 DuplexCascade 而慢于部分低时延接口，需结合是否含公网往返理解。

6 种线路条件下总体在 86.3% 至 91.7% 之间，6 条件均值为 88.5%，中位回复时延为 1,061 ms 至 1,113 ms，均值为 1,082 ms。严格停顿把呼叫者恢复后才到的延迟回复也计为误报，均值为 73.4%。停顿处理在 72.6% 至 83.3% 之间，轮次接管在 4 种条件下为 100.0%，仅在 20 dB 与 10 dB 噪声下为 95.8%。窄带电话、背景噪声、混响与丢包下的准确率与时延均接近安静条件，显示对电话信道退化的稳健。

3.1 小时内部多语言集上无背景时漏检率为 11.7%，高于开环结果，因为该集跨多语言、闭环状态反馈且要求在用户再次说话前发出正式结束，而非开环容差窗内匹配。至 0 dB 时 4 种背景的漏检仍接近干净条件。至 −10 dB 时连续竞争说话人仅升至 17.6%，音乐至 30.8%，CHiME-3 4 类场景池化平均至 44.7%，EigenScape 8 类场景至 38.9%。绝对电平 −20 dBFS 与 −15 dBFS 下漏检分别为 CHiME-3 的 26.9% 与 41.6%、EigenScape 的 23.7% 与 35.7%、说话人的 14.8% 与 17.5%、音乐的 21.0% 与 33.0%。信噪比按全轨背景均方根相对语音活动段内用户语音均方根缩放，并把混合样本钳位到 −1 至 1。

### 假设边界、未验证条件与复现前提：权重、代码与可运行系统的区分

方法假设输入仅为用户通道音频加二进制助手状态，不用双说话人波形做联合投影，不依赖单独语音识别文本。时间粒度为 320 ms，确认窗与语义校验共同决定提交，句中长停顿需靠下游校验延长等待。开环容差窗与闭环在用户复说前必须提交的定义不同，两处漏检率不可直接对比。内部集为真实对话但规模与标注一致性未披露，公开基准用官方评判而无人工听测，方差与置信区间未报告。

未胜出与不稳定项同样明确。取消 F1 从 85.9% 回落到 80.3%，因状态机耦合而受预备性结束牵连。打断回应率 0.81 低于部分同期模型，附和在葡萄牙语 67.2% 与意大利语 71.3% 处明显低于英语 85.8%，取消在十语言间仅 72.9% 至 79.8%。Higgs Realtime 以 865 ms 更快回复但总体仅 54.8%，说明速度与误打断不可兼得。噪声下音乐与宽带场景在 −10 dB 时漏检显著上升，连续说话人则相对稳定。

未验证条件包括超过约 10.7 分钟或 2,000 块的长通话、超过 640 路的更高并发、十语言之外的语种、真实远场混响与丢包与确定性仿真的差距、Cekura 私有集与公开集的分布差异。商业接口含公网往返时延而本地级联不含，时延对比需扣除网络因素。动态键值池在全满时至多 383 路，生产依赖 906 块后软重置维持，偏离该策略的部署可能触及容量上限。

复现前提分三件事。权重方面论文称已在 Hugging Face 公开，体验地址为论文给出的站点，论文给出实时仓库链接，均属论文提及的第三方链接，本次未验证当前可用性。代码方面除 Cekura 退化流程有可用开源实现外，训练与服务引擎的完整实现细节未披露。系统方面 3 卡级联、零温度校验与桥接切分逻辑已有文字描述，但优化器、学习率、阈值取值与训练数据划分缺失，无法逐字复刻。需按论文信号规格与状态机规则重建，并以官方评判重新测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 用户通道音频，128 维对数梅尔谱，25 ms 分析窗与 10 ms 步长，无按句统计与增益归一化以保留响度。每 320 ms 分块取 3.0 s 声窗，其中 2.68 s 上下文加 0.32 s 当前块，卷积下采样 8 倍至每 80 ms 一帧，仅最后 4 帧送入骨干。流式特征在每块结束后 15 ms 就绪，实时预算为 320 ms 周期。原文未披露神经码率。
- **训练与评测数据**：训练分三阶段，所用双通道对话数据的规模、时长、语种与划分原文未披露。评测含 13.7 小时内部英语真实对话集、85.8 小时内部十语言对话集、3.1 小时内部多语言噪声集、Full-Duplex-Bench v1.5 与 v1.0 公开基准、Cekura turn-bench 公开正式结束集及其六种确定性线路退化。
- **算力与训练耗时**：训练硬件与步数原文未披露。部署评测中单会话服务与并发浸泡在一颗 NVIDIA H200 GPU 上完成，10 分钟 640 路浸泡平均约 1,000 块。级联评测用三颗 NVIDIA H200 GPU，分别承载轮次检测服务、回复生成与语义校验、流式语音合成。
- **核心超参数与配置**：编码器约 0.6B 参数，32 层因果 Transformer 宽 1,280，加两层投影。骨干为 Qwen3.5-4B，32 层隐维度为 2,560，八大块各含三层门控 DeltaNet 与一层门控全注意力。每块固定八令牌行，上限 2,000 块约 10.7 分钟，906 块后遇静音软重置，键值按 64 块动态分配，整轮计算图批量至 64。优化器、学习率、批量大小、阈值与损失权重原文未披露，损失为扩展词表上的交叉熵。
- **推理速度与部署开销**：单会话中位时延为 7.5 ms，640 路 10 分钟老化 churn 下 p99 为 53.3 ms，最坏单块为 138.3 ms，未超过 320 ms 周期。相对未优化 BF16 参考 55.3 ms 约 7.4 倍。浸泡中位 GPU 利用率为 87%，平均功耗为 677 W，热设计功耗为 700 W。安静条件下中位回复时延为 1,068 ms，六条件均值为 1,082 ms。模型为 0.6B 加 4B 参数，权重 BF16，常驻循环状态 FP32，键值缓存 FP8。
- **开源产物与协议状态**：论文称模型权重已在 Hugging Face 公开，论文给出实时仓库链接与智能体体验站点，均属论文提及的第三方链接，本次未验证当前可用性。评测所用 Cekura 退化流程有可用的开源实现。是否提供完整训练代码、权重下载是否长期有效、系统能否直接运行三件事需分别以论文与仓库现状为准，原文未给出开箱运行承诺。
- **附录与补充材料要点**：所见附录含十一枚轮次与状态令牌的含义与动作表，以及评测细节。独立检测为 BF16 精度。级联三卡配置、任务中性提示与场景提示、零温度语义校验、桥接从首个连续用户说话块起切、20 ms 流式客户端与双通道录音、官方评判与计时流程、Cekura 六种退化构造、严格停顿定义、背景声按信噪比与绝对电平混合及钳位到负一至一均有说明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.21921v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：部署链终点 F1 为 92.5% 较原始逐块 86.8% 提升且精确率达 91.3%，多语言终点 85.3% 至 92.8% 均超 85%，第三人 Respond 为 0.01 并列最低。

- 核心优势：单张 H200 单会话中位每块 7.5 ms 较 55.3 ms 未优化参考达 7.4×加速，640 并发 10 分钟老化 p99 为 53.3 ms 最坏 138.3 ms 仍低于 320 ms 预算且保真差异在 0.15pp 内。

- 主要短板：resumed F1 从 85.9% 降至 80.3%，中断 Respond 0.81 低于 Qwen 的 0.85，安静总体 89.3% 低于 Synthesia 的 94.1%，葡语背信道 67.2% 远低于英语 85.8%。

- 主要短板：训练数据来源规模、学习率批量优化器步数调度、确认窗超时与 theta 及冷却窗时长、合计参数量与训练硬件时长均未说明。

- 主要短板：HF 模型探测未成功，内部 13.7 小时英语集与 85.8 小时多语言集及 3.1 小时噪声集均未公开，仅第三方 cekura-bench 检出 809 文件。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
