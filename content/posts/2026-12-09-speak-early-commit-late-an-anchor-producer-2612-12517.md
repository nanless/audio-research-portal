---
title: "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model"
date: 2026-12-09
draft: false
tags: [全双工语音交互, 语音对话系统, 工具增强与约束解码, 可验证奖励强化学习]
categories: [论文速递]
description: "论文把电视主播与执行制作人的分工装进同一套 27B 音频语言模型，用边说边想加承诺策略与语音节拍，在同权重同卡同 1,000 题上把实说准确率从 52.7% 抬到 97.6%，代价是答案说出更晚且书面格式指令跟随下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12517"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "早开口晚承诺：边说边想的全双工语音应答结构"
paper_digest_original_title: "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12517v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12517v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12517v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文把电视主播与执行制作人的分工装进同一套 27B 音频语言模型，用边说边想加承诺策略与语音节拍，在同权重同卡同 1,000 题上把实说准确率从 52.7% 抬到 97.6%，代价是答案说出更晚且书面格式指令跟随下降。"
paper_digest_reader_sections: [{"heading":"一秒开声与数秒推理的矛盾：语音助手为何不能先想后说","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"主播与制作人分工：一套权重上的三角色并发流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"承诺策略与语音节拍：什么能说，什么必须等推理","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"协作如何练出来：分句教师展开与求短求对的制作人训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同权重同题同卡对比：推理题大涨与书面格式指令的代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界与复现前提：英文推理题有效，短实体与书面格式另当别论","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Adventists AI"],"name":"Jie Jin"},{"affiliations":["College of Computer Science and Technology, Zhejiang University"],"name":"Ziyin Ma"},{"affiliations":["Future Design Lab, Zhejiang University"],"name":"Min Yin"},{"affiliations":["University of Virginia"],"name":"Jinyu Chen"},{"affiliations":["Adventists AI"],"name":"Haigang Song"},{"affiliations":["Adventists AI"],"name":"Zhaoyi Zhang"},{"affiliations":["Adventists AI"],"name":"Shude Yang"},{"affiliations":["The University of Sydney Corresponding author.adventists.ai"],"name":"Yu Yao"}]
paper_digest_abstract_sha256: "0153db9db1d150ac7c4968d6fd86ee7539d6e4e8f212bee103558e621ec2fdf4"
paper_digest_sidecars: {"citation.bib":{"sha256":"a6891aa932384d6e53697176426c59cc1f27de30daed77659c55098d6b01f441","url":"/audio-research-portal/client/papers/2026-12-09/2612-12517/citation.bib"},"citation.json":{"sha256":"5881a1284dd11060a261c169f7cce74d88eb454e07a2c64fab39bbdad3bdf8b8","url":"/audio-research-portal/client/papers/2026-12-09/2612-12517/citation.json"},"citation.ris":{"sha256":"cad01189b115be668b82aef3b0f39d8c4bd07962da015b19342a69591d2cfea0","url":"/audio-research-portal/client/papers/2026-12-09/2612-12517/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"db8b2fb0a984ae02ffbcd948e0d913141a4a622cba95826b276f999034c88643","url":"/audio-research-portal/client/papers/2026-12-09/2612-12517/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "49decc275c907eaac514aea132b04201fa2f7b5678604ce2cea3a604415ae7db"
paper_digest_api_reader_plan_sha256: "739a399dfc7444d7040c45a823783218660f78a5fae8751b8fd71bcef47b7135"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7dd40857f40daff5c04df8e7e9bb63621fc6669324cea29811521b9817b8b87f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b0c00d9802def5be4c64dd1b654eae32be7b8f38909ed5b86ca816b5ca69f9b9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "09078518945c161980dc6ffc7038fcb70ccab8622c05a64b87e4814d01e7fd37"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8bf39c11ff0ba94bc6a2ec46e1144de3398e9f2f550f59be80f992b5506b12a4"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 早开口晚承诺：边说边想的全双工语音应答结构

> 英文题目：*[Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model](https://arxiv.org/abs/2612.12517v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.5/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 6.8/10 | 影响力 7.8/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Jie Jin：Adventists AI
- Ziyin Ma：College of Computer Science and Technology, Zhejiang University
- Min Yin：Future Design Lab, Zhejiang University
- Jinyu Chen：University of Virginia
- Haigang Song：Adventists AI
- Zhaoyi Zhang：Adventists AI
- Shude Yang：Adventists AI
- Yu Yao：The University of Sydney Corresponding author.adventists.ai

## 📌 核心摘要

**问题与瓶颈：** 口语对话不容冷场，听众期待在 1 s 内听到回应，但需多步推理的题目往往要数秒才能算准。现有全双工 (full-duplex) 语音系统只能二选一，直接作答把开声与给出答案同时提前，在 Big Bench Audio 推理题上只有 52.7% 正确率，接近猜测水平。先想后说把两件事同时推迟，虽能达到 98.1% 的权重上限，却要沉默 5.58 s 才出首声。电视直播早已用分工化解此矛盾，主播 (anchor) 负责不间断说话，耳机里的执行制作人 (executive producer, EP) 负责核算事实与数字，主播只在拿到结论后才报定论与数字。

**核心思路与方法架构：** 与最接近的边说边想基线相比，实质增量是增加显式承诺策略与按语音节拍的写句调度，其余权重与算力共享保持不变。同一套 27B 音频语言权重在一块 80 GB GPU 上兼任三职，直接听用户音频而无输入端语音识别，另配 2B 语音模型共 29B 参数，回合判断、EP 与主播只是不同提示的同权重请求。单条回复沿时间展开，用户尾音出现 0.2 s 静音后 EP 已推测启动并可在用户续说时丢弃，短轮次放宽至 0.05 s，主播在接管回合后立即开声，每写一子句只读当时已到达的推理，或复述题意，或说明正在核算。主播受语音钟控，仅当已排队待播语音不足 1.2 s 引线时才写下一子句，平时闲置而把批量算力让给 EP，EP 以 1,600 tokens 为预算写原生格式私有推理。承诺策略规定推理未完成时不说裸定论词、有效性定论或任何数字，先以自写短语争取时间并改写后再播，回复不得早于推理结束，文本边写边以字符流送入语音合成并在等待处闭合以免饿死语音。

**关键实验与核心代价：** 在同权重、同 GPU、同 1,000 题 Big Bench Audio 实时口播评测下，以原文指标 Spoken acc. (%) 衡量，完整结构 Full 为 97.6%，低于先想后说 Think first 这一最强可比基线的 98.1%，但高于直接作答 Direct 的 52.7%，四类题目较直接作答各高 40.0 至 50.8 个百分点，首声中位数为 1.22 s，仅比直接作答的 0.93 s 晚 0.3 s，却比先想后说的 5.58 s 早 4.4 s 出声。在已边说边想的基础上单加承诺策略，口播准确率从 83.1% 变为 97.6%，首次陈述正确率从 81.2% 变为 97.0%，撤回率从 11.6% 变为 2.2%，首声中位数从 0.88 s 变为 1.22 s，以 0.34 s 延迟换得 159 题纠正而仅 14 题丢失。跨域看，VoiceBench BBH 从 68.0% 变为 88.5%，MMSU 从 59.2% 变为 82.3%，而短事实回忆 SD-QA 仅从 43.7% 变为 47.0%。代价是书面格式指令遵循 IFEval 从 66.9% 变为 50.1%。全部口播分均以实际播出音频经 whisper-large-v3-turbo 转写后由 GPT-4.1 零温度严格判定，未设人工听测。

**适用边界与深读导览：** 该结构在答案可后置的多步推导、计价、查规则与讲题场景收益最大，在常识题上增益小，在以人名等实体为答案的短回忆上几乎无效，因现行规则只拦定论词与数字而不拦名称。书面格式约束在口语逐句生成下难以保留，英文公开基准外的其他语言与真实打断部署表现仍未验证。细读时可对照同权重下直接作答、边说边想与完整策略的撤回与首答正确率分化，追踪语音排队估计与合成闭合如何决定承诺是否来得及兑现。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/adventists-ai/sophon-realtime> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：Apache-2.0

- 论文所列链接：<https://modelscope.cn/models/AdventistsAI/Sophon-Realtime-v2-29B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/adventists-ai/DuplexJev-27B> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 一秒开声与数秒推理的矛盾：语音助手为何不能先想后说

语音对话留给沉默的空间很小，用户期待在 1 s 内听到声音，而需要推理的难题又要用数秒才能想清。论文把两条常见出路摆在一起，直接作答是起点与终点都早但错得多，在口语推理题上与猜测接近，先想后答是起点与终点都晚而让用户久等。电视直播早就面对同样约束，主播不能冷场，又必须报对数字与结论，办法是耳机里的执行制作人负责核对与计算，主播先讲已知背景与正在核对什么，等结论到了再报。

论文要回答的核心问题是，一旦听到的语音已经开声，何时才可以承诺答案。声音说出后只能靠撤回更正，而撤回本身损害信任。作者把起点与终点拆开，起点可以早，答案必须晚。主播可以自由铺垫与复述题意，但在执行制作人给出支持之前，不得说出裁决词或数字。这一区分决定了后续全部设计，评测也必须落在用户实际听到的音频上，而不是只看文本是否写对。

已有全双工路线多为直接作答或固定分段轮流，缺少对承诺时机的显式约束。论文指出，直接作答在 Big Bench Audio 1,000 题上只有 52.7%，而同权重先想后答可达 98.1%，差距几乎全是推理缺失造成的。固定长度的思考与说话交替能利用停顿，但若主播过早说出结论，后续推理再对也只能改口。论文因此把承诺策略作为主要增量，并用首答正确率与撤回率来度量主播是否可信。

输入是用户语音，输出是连续语音，中间还有私有推理与轮次判断。论文把一次问答定义为实时播放问题音频，系统自行决定何时开声，抢在问题结束前开声也被记录。输出用录音转写后严格判定，无明确最终答案或前后矛盾都算错，同时记录首声时刻与答案说出时刻与首答是否正确与是否撤回。这一口径把延迟与准确率绑在一起，避免用文本分数掩盖语音丢失尾句的问题。

### 主播与制作人分工：一套权重上的三角色并发流程

Sophon-Realtime v2 只用一套 DuplexJev-27B 权重，同时承担轮次判断与执行制作人 EP 与主播三项工作，另加一个 2B 语音模型，总参数为 29B，放在单张 80 GB GPU 上。输入路径没有语音识别器，用户音频直接进入音频语言模型。三个角色是对同一权重的不同提示请求，不是三个独立模型，这与把文本模型与语音词元生成器分开的路线不同，这里两个角色都写文本，语音模型是第三个部件。

以 1 秒用户语音为例，信号先经冻结语音编码器与多层感知机连接器映射到基座嵌入空间，原文未披露采样率与帧移与特征维度。轮次判断器把截至目前的音频判为已结束与仍在说与搭话声与犹豫四类之一，当结束概率超过阈值即接管轮次。工程实现用帧能量检测安排提问时机，在低能量 0.2 s、0.35 s、0.5 s、0.8 s、1.3 s 与 2.0 s 提问并递减阈值，超过 2 s 则无条件接管，说话中同样用该判断区分打断与搭话。

下图是理解全文的关键时间线，横轴为时间，纵轴自上而下为用户音频与轮次判断与执行制作人私有推理与主播子句与输出音频。建议先看竖虚线标出的接管时刻，再看执行制作人长条如何横跨接管前后，最后看主播的绿色子句与橙色等待块如何与输出音频的灰条对齐，图中箭头表示推理到达驱动子句改写。

![原论文 Figure 1：One reply. The EP and the anchor’s first clause start during the pause, before the turn is taken.](/audio-research-portal/images/papers/2612.12517/figure-1-c3f5f33743c428ce.png)

*论文图 1：一次应答的时间安排：执行制作人与首个子句在停顿中先行，子句随推理到达逐个写出并受语音排队控制（原论文 Figure 1）。*

图中执行制作人长条在用户最终停顿中已经开始，属于推测性启动，若用户继续说则丢弃。主播首个子句同样在停顿中准备，接管后立即开声。后续子句在已有推理条件下写出，并以字符流方式送入语音模型。橙色等待块表示承诺策略拦住了含裁决或数字的子句，主播先用自己的话争取时间，等更多推理到达后再重写，最后才说出答案。输出音频灰条因此是一段连续但中间有等待的语音，首声在接管后约 0.1 s 出现，合并逻辑把中断后两段用户语音按一轮作答。

### 承诺策略与语音节拍：什么能说，什么必须等推理

论文用 6 条规则组织设计，前两条抢时间，中间两条定节奏，后两条定承诺。执行制作人在停顿中先行，主播不等推理前缀直接开声，主播按语音节拍写下一子句，每一子句只用当时已到达的推理来复述题意与讲思路与说明正在核对什么，主播在执行制作人完成前不承诺结论，全部设计按听到的音频计时评判。承诺与节拍是两个独立机制，前者管内容是否可说，后者管何时写下一句。

#### 承诺策略的具体拦截条件

承诺策略只在推理不完整时生效。若子句以裸裁决词开头，或在任意位置出现有效性裁决，或含有数字，则不直接播出。主播先用自己的话写一句短的争取时间，最多两次，然后最多等 3 s，再用当时已有的推理重写该子句。若主播试图结束整轮回答，则在推理到达后继续，最多等 8 s，且回答不得早于推理结束。这一规则覆盖英文与中文裁决词与数字，但不约束人名等实体，这是短问答提升有限的原因之一。

#### 节拍控制与算力分配

主播写十个词只需零点几秒，语音说出却要 3 s 至 4 s，若不约束，主播会在执行制作人刚开始时写完整轮回答。节拍控制要求已排队待播语音低于 1.2 s 前瞻时才请求下一子句，使文本至多领先语音一个子句，越靠后的子句手握更多推理。两角色共享同一 GPU 与同一批次，并发解码越多执行制作人越慢，实测 1 路约 49 个词元每秒，8 路约 38 个词元每秒，32 路约 17 个词元每秒。首子句在停顿中与执行制作人并发下发，之后主播每隔数秒写一句短子句，批量算力自然留给执行制作人。

节拍必须统计已写但未播出的文本。首版只统计语音模型已返回的音频，在字符流下已写文本尚未转成音频时不可见，主播几乎不受约束，在 200 题上与关闭节拍表现相同。改为取已返回音频与按已写文本估算的待播时长之较大者后，节拍真正生效，但又暴露第二个耦合，主播等待时连续合成被饿死，语音模型会收尾。等待时关闭合成后，准确率回到 97.0% 附近，回答中位从 34 个词缩到 25 个词，答案提前约 1.9 s 说出，95.5% 的回答在末句前已见完整推理，代价是中位分 3 段合成而韵律在边界重启。

### 协作如何练出来：分句教师展开与求短求对的制作人训练

DuplexJev-27B 在开放 27B 文本基座上加音频输入通路，编码器冻结，只训练连接器与后续低秩适配等多阶段听力与对话能力。论文用 300 题口语推理问答试验说明，固定预录推理以真实速度回放时，第二阶段模型作主播得 75.7%，而把同样推理提前给全则得 88.0%，14% 的难题在首子句就下结论，去掉等待提示更跌到 52.7%。结论是听得懂不等于懂得协作，协作必须训练，且训练集声明不含报告中任何评测题。

教主播的关键是只用当时真正会有的推理。作者对朗读版数学问答与常识问答及录制对话做分句教师展开，录制好的推理以每秒 35 至 51 个词元的速度释放，教师在每个子句边界只能看到问题与当时已到达的推理与已说内容。隐藏指令要求结论未到时只讲可支撑的话，复述与搭框架与报中间步骤，不给最终答案且不用空洞填充，结论到达后用一至两个子句作答并停止，简单题直接回答。每轮展开产出多条训练行，损失只在下一子句上，覆盖准时与迟到与缺席与无关与过期与矛盾推理。答错与难题抢答的行被丢弃，训练后回放测试升至 80.7%，首子句抢结论从 14% 降至 3%。

教执行制作人的关键是短而对，因为推理只有在主播说完前到达才有用。作者用简化的组相对步骤，每题对音频采样 8 条推理轨迹，在 400 个词元内答对即奖，越短越高，正优势轨迹用交叉熵训练，并与主播数据及回放混合。选点看协作系统总分而非执行制作人单分，两轮后推理中位从 313 个词元缩到 214 个词元，触顶比例从 43% 降至 27%，主播先说完而只见不足 60% 推理的比例从 24% 降至 17%，协作系统在知识考试题上涨 7.0 个百分点。第三轮更短但推理本身从 89.7% 跌到 84.3%，因此停在两轮。

三角色共享全部参数，动一处而牵全身。作者用全阶段回放平衡，普通自蒸馏回答保不住协作，只有系统自己的分句轨迹按 1 比 1 回放才保住。为单角色训练的适配器会漏到其他角色，执行制作人最敏感。同时加推理与轮次保护材料可恢复到 96.0%。论文提出未来方向是共享基座加每角色小适配器并排服务，各自训练互不干扰，代价是每次请求多带一个适配器。显式判断是否需要推理曾被试过，在留出问题上只有 73% 至 75% 正确率且漏掉 28% 至 37% 的需推理题，因此发布版每轮都推理，简单题由主播不等候直接回答。

### 同权重同题同卡对比：推理题大涨与书面格式指令的代价

评测按使用方式组织，问题音频实时播放后接近静音，系统自行决定开声，抢拍也被记录。回答音频经 whisper-large-v3-turbo 转写，再由 GPT-4.1 在温度 0 下严格判定，无明确最终答案或前后矛盾都算错，文本另判作对照。从问题结束计时首声与推理完成与答案说出，承诺用首答正确率与撤回率度量，撤回指出现两个以上不同最终答案。主观人工听测与平均意见分均未做，神经代理打分也只在开放式回答中间接出现，这是解读分数时必须注意的前提。

| Domain | Benchmark (items) | Standard | Anchor–EP | Think first | Gain (share of gap closed) |
| --- | --- | --- | --- | --- | --- |
| Spoken logical reasoning | Big Bench Audio (1,000), spoken | 52.7 | 97.6 | 98.1 | +44.9 (99%) |
| Multi-step reasoning | VoiceBench BBH (1,000) | 68.0 | 88.5 | 88.3 | +20.5 (101%) |
| Knowledge, exam questions | VoiceBench MMSU (3,074) | 59.2 | 82.3 | 85.1 | +23.1 (89%) |
| Instruction following | VoiceBench IFEval (345) | 66.9 | 50.1 | 67.6 | −16.8 |

上表是同一套权重的 3 种用法，公平前提是同权重与同提示体系下的官方打分器，Big Bench Audio 按实说音频判定。结构在需要推理处收益最大，Big Bench Audio 从 52.7% 到 97.6%，增加 44.9 个百分点，弥合了 99% 的可提升区间，多步推理从 68.0% 到 88.5%，知识考试从 59.2% 到 82.3%。常识题只涨 3.5 个百分点，短问答只涨 3.3 个百分点，而先想后答可涨约 20 个百分点。代价集中在书面格式指令，从 66.9% 跌到 50.1%，下降 16.8 个百分点，原因是书面格式约束如全小写与结构化文本在按语音分句写作时难以保留。

|  | Spoken acc. (%) | First ans. (%) | Retrac-tion (%) | First sound (s) | Answer spoken (s) |
| --- | --- | --- | --- | --- | --- |
| Direct | 52.7 | 55.1 | 2.5 | 0.93 | – |
| Think first | 98.1 | 98.2 | 0.2 | 5.58 | 5.6 |
| TWS | 83.1 | 81.2 | 11.6 | 0.88 | 13.2 |
| TWS + hold concl. | 94.7 | 92.8 | 5.7 | 1.19 | 13.6 |
| Full | 97.6 | 97.0 | 2.2 | 1.22 | 12.5 |

上表是受控 5 条件对比，条件共享同卡同网关同 1,600 个词元预算与同 1,000 题，直接作答无执行制作人，先想后答静默至推理完成，边说边想只有前 4 条规则，中间条件只拦结论句不拦裁决词与数字，完整版为全部结构。直接作答首声 0.93 s 但准确率 52.7%，先想后答准确率 98.1% 但首声 5.58 s。边说边想已到 83.1% 但撤回率高达 11.6%，只拦结论句即到 94.7%，完整版到 97.6% 且撤回率降至 2.2%，首声为 1.22 s。承诺策略单独带来约 14.5 个百分点，159 题纠正，14 题丢失，首声多约 0.34 s。

|  | Formal fallacies | Navigation | Object counting | Web of lies | All |
| --- | --- | --- | --- | --- | --- |
| Direct | 59.2 | 59.6 | 48.8 | 43.2 | 52.7 |
| Full | 99.2 | 99.2 | 98.0 | 94.0 | 97.6 |
| Think first | 97.6 | 99.6 | 99.2 | 96.0 | 98.1 |
| Full − Direct | +40.0 | +39.6 | +49.2 | +50.8 | +44.9 |

上表按四类题拆分，每类 250 题，差异均为同题配对并经 4,000 次自助给出区间。完整版相对直接作答在形式谬误上加 40.0 个百分点，在导航上加 39.6 个百分点，在物体计数上加 49.2 个百分点，在谎言网状推理上加 50.8 个百分点，共 462 题只完整版答对，13 题只直接作答答对。承诺策略的增量集中在首句易出现裁决或计数的题，形式谬误加 12.0 个百分点，导航加 20.8 个百分点，计数加 23.6 个百分点，而谎言链条只加 1.6 个百分点且区间包含零，因为主播本来就会先梳理链条再点名。

|  | v2 release | v2 0.2 s start | v2 clause | v1 (32B) |
| --- | --- | --- | --- | --- |
| Strict accuracy, spoken (%) | 97.1 | 97.6 | 97.2 | 81.8 |
| First sound, median (s) | 1.15 | 1.22 | 1.02 | – |
| Answer spoken, median (s) | 12.3 | 12.5 | 10.9 | – |
| First stated answer correct (%) | 96.6 | 97.0 | 96.1 | – |
| Retraction rate (%) | 2.7 | 2.2 | 2.6 | – |

上表是发布系统在 Big Bench Audio 上的绝对表现，发布版字符流一次通过得 97.1%，统一启动得 97.6%，子句级合成两次均值得 97.2%，三者差异在采样误差内。首声中位 1.15 s，推理完成中位 6.2 s，答案说出中位 12.3 s，首答正确率 96.6%，撤回率 2.7%，文本与语音差距为 0.5 至 0.7 个百分点。22.2% 的声音在问题结束前已经出现，说明抢拍不少。排行榜与轮次数据见原文完整 Table 2 与 Table 5（本精简表未列出），发布版 97.1% 高于全部 OpenAI 实时语音模型，距榜首约 2.1 个百分点，但他方为榜单方测得，本方为按榜单协议自测，不可视为同次同榜实测。

### 边界与复现前提：英文推理题有效，短实体与书面格式另当别论

结构有效的边界很清晰，答案越需要多步推导且越能放在后面说，收益越大。报价与总额核算与日程与资格核对与多选项比较与指路与辅导与多事实组合问答都属于此类，闲聊与一词问答增益很小。短问答中答案多为人名，主播首子句就说出，承诺策略只拦裁决词与数字而不拦实体，因此只涨 3.3 个百分点而先想后答可涨约 20 个百分点。把策略扩到实体是论文点名的下一步，学习何时承诺比手写规则更根本。

未验证的条件同样重要，全部增益都在公开英文基准上测得，需要以答案为名字与动作与推荐的新口语题集来检验迁移。是否用户更喜欢听主播把题讲一遍，而不是静默等待，论文承认没有做听感对比研究。完整版答案在 12.5 s 说出，晚于先想后答的 5.6 s，因为执行制作人在 6.3 s 完成后主播仍把题讲完，有效节拍可提前约 2 s。转写与法官模型误差未单独估计，严格法官对模糊回答偏严，这会影响绝对分但不改变同题配对的方向。

复现需要区分三件事，代码与权重与可直接运行系统。作者代码仓库当前可用，论文称权重与网关与一键启动与评测脚本按 Apache-2.0 发布，评测目录含实时客户端与转写与严格判定脚本。模型下载地址在论文中给出，第三方镜像页可达不等于作者运维承诺。实测建议先跑 Big Bench Audio 1,000 题全量一次，再跑 200 题分片做节拍消融，因为修正后节拍只在 200 题上验证。身份微调试验为 150 题单次运行，约正负 2 个百分点，不宜当作稳定结论。

工程选型上，流式语音绝不能被饿死，每次为执行制作人或节拍等待都必须关闭合成或用语音填充，否则尾句丢失可使语音分跌到 60% 至 71% 而文本仍近满分。更快出声会放大轮次误判，长问题中约 1 s 的停顿易被当作结束，子句级合成的 0.5 s 出声延迟曾充当确认窗，字符流下需显式加回 0.5 s。语音模型与输出模式必须联合验证，早停的语音检查点会伪装成饥饿故障。微调时若答案与同样本推理矛盾，主播会学会无视执行制作人，推理必须重生成以达成一致，回放必须用系统自己的分句轨迹而非普通回答。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露输入采样率与编码帧率，披露的时序口径为从问题音频结束计时，语音排队前瞻为 1.2 s，执行制作人推理预算为 1,600 个词元，首声中位约 1.15 s，推理完成中位约 6.2 s，答案说出中位约 12.3 s。
- **训练与评测数据**：训练用朗读版数学问答与常识问答及录制对话，配合分句教师展开与八路采样简短推理训练，评测用 Big Bench Audio 1,000 题与 VoiceBench 与 Full-Duplex-Bench v1.0 727 项，训练与评测均声明不含评测原题。
- **算力与训练耗时**：推理为同一套权重在单张 80 GB GPU 上同时承担轮次判断与执行制作人与主播，另加 2B 语音模型合计 29B 参数，原文未披露训练所用硬件型号数量与步数耗时。
- **核心超参数与配置**：原文未披露优化器与学习率与批大小，披露项为推理预算 1,600 个词元与奖励上限 400 个词元内答对更短更高，轮次判断在低能量 0.2 s 至 2.0 s 多档阈值，身份适配试验用秩 16 的低秩适配。
- **推理速度与部署开销**：同卡实测执行制作人速度随并发解码下降，1 路约 49 个词元每秒，8 路约 38 个词元每秒，32 路约 17 个词元每秒，完整结构首声比直接作答晚约 0.3 s，比先想后答早约 4.4 s，发布版中位分三段合成。
- **开源产物与协议状态**：论文称权重与网关与一键启动与 Big Bench Audio 评测脚本按 Apache-2.0 发布，作者代码仓库当前可用，论文同时给出模型下载地址与音频语言模型单体地址，第三方镜像是否由作者维护原文未作区分说明。
- **附录与补充材料要点**：附录回溯了从三模型改写到单模型并行再到承诺策略的路线，早期改写方案首答正确率仅 76.8% 且撤回率 21.6%，另含流式饥饿与打断误触发等工程细节与身份微调不破坏协作的条件。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.12517v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：同权重同 GPU 同 1000 题下 BBA 口播从 52.7% 升至 97.6%，配对增益 44.9 个百分点且 95% 区间[41.6,48.1]，首声 1.22 秒较先想后说 5.58 秒早 4.4 秒出声。

- 核心优势：单加承诺策略使口播 83.1% 变为 97.6%，首答正确 81.2% 变为 97.0%，撤回 11.6% 降至 2.2%，159 题纠正仅 14 题丢失且区间显著。

- 核心优势：语音钟节拍以排队语音较大值度量并在等待处闭合合成，200 题上长度 34 词缩至 25 词且答案播出提前约 2 秒而首声与准确率保持。

- 主要短板：IFEval 从 66.9% 降至 50.1% 达 16.8 个百分点，SD-QA 仅从 43.7% 变为 47.0% 而先想后说可达 63.5%，现行规则不拦名称导致短回忆几乎无效。

- 主要短板：全部口播分经 whisper-large-v3-turbo 转写后由 GPT-4.1 零温度严格判定，未设人工听测，听众偏好比较仍缺失。

- 主要短板：修正后节拍仅评 200 题，且全部增益仅在公开英文基准度量，其他语言与真实打断部署表现仍未验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
