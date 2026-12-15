---
title: "Spoken Function Calling: A New Perspective on Spoken Language Understanding for Large Audio Language Models"
date: 2026-12-15
draft: false
description: "传统口语理解因槽位歧义难以开放域泛化，口语函数调用以结构化图式耦合意图与参数，同语义对比整体准确率提升 5% 至 18%，代价是输出变长与长语音对齐负担加重。"
tags: ["基准测试", "数据集", "可验证奖励强化学习", "口语理解"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "口语函数调用如何超越传统口语理解"
paper_digest_original_title: "Spoken Function Calling: A New Perspective on Spoken Language Understanding for Large Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836468"
paper_digest_workbench_source_sha256: "46e6bf28ec547d77f5ea553c852b4d1e154b13868664d3f1749c691641e567e9"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836468"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.05126v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "传统口语理解因槽位歧义难以开放域泛化，口语函数调用以结构化图式耦合意图与参数，同语义对比整体准确率提升 5% 至 18%，代价是输出变长与长语音对齐负担加重。"
paper_digest_reader_sections: [{"heading":"闭集意图槽位为何在开放口语中失配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"口语函数调用的形式化、环境上下文与可执行输出","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多智能体生成、语音合成与四级复杂度数据流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"同语义对比、基准退化与后训练增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"奖励密度、采样规模与精度格式的消融诊断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署限制与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University, Shanghai, China, Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Yuezhang Peng"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China"],"name":"Yuxin Liu"},{"affiliations":["Token Foundry, Alibaba Group, Beijing, China"],"name":"Changfeng Gao"},{"affiliations":["Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Zhifu Gao"},{"affiliations":["Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Qian Chen"},{"affiliations":["Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Xiangang Li"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China"],"name":"Xie Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"6b99cc57ad8b9bfbf88ab24a99f2a437e87ed9d1b7bf1a73f0e0c40ce8af5613","url":"/audio-research-portal/client/papers/2026-12-15/conference-b6f1d6ceb70a82d417c6050b/citation.bib"},"citation.json":{"sha256":"c319113609ab27b0d488f1bdb8046761136ac6417d041a9f479e0debd92467b1","url":"/audio-research-portal/client/papers/2026-12-15/conference-b6f1d6ceb70a82d417c6050b/citation.json"},"citation.ris":{"sha256":"884c3c456f3c5b32863ac873aed87ba502f7a9c10275b07d962afa76b112f683","url":"/audio-research-portal/client/papers/2026-12-15/conference-b6f1d6ceb70a82d417c6050b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e18cf1e222d9ff053c17df609aa495410cfd9a4deaed07dec6142964384caaca","url":"/audio-research-portal/client/papers/2026-12-15/conference-b6f1d6ceb70a82d417c6050b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836468"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836468"
paper_digest_conference_doi: "10.1145/3767308.3836468"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836468"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.05126v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "02330d64dc7fb433fb7092375731845bc02a1165d0108450e8168d72e50a33f3"
paper_digest_api_reader_plan_sha256: "72a20335d0123a8fb8ff68faca3cf764451757af1db08370cbe2f88ca97cb889"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1fdc6c4180ca376e08bb19ccadc9cc13fc0a0041276b83686473cdbbd82a737d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a24b1cc3a4e7761b6eaeee1d11571468d5660b7587af99d003e629185a7669b2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "43df42ee87d8d990322f128ad2516b5ef555a1e3f611543c5d825e7db9454293"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7b1f3cf93fe1b0acd0b2542fffc232e63478001e09eeaeadf87b4db01d5b8380"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "8a185b519892406e59237c43aa60e73b9d6c8465a91bd3c7d69a943ec7f14caf"
paper_digest_publication_view_derivation_sha256: "745a326246f5a9fcbb72159bf68f300d36db8fd2a938c5f400bcb40eaf2f6e18"
paper_digest_publication_view_article_sha256: "4086e08aa49b944c52c568f81e823a3166e85d0006da205d32da8d4e04ad2281"
---

# 📄 口语函数调用如何超越传统口语理解

> 英文题目：*Spoken Function Calling: A New Perspective on Spoken Language Understanding for Large Audio Language Models*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836468`
> DOI：`10.1145/3767308.3836468`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836468) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.05126v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuezhang Peng：Shanghai Jiao Tong University, Shanghai, China, Token Foundry, Alibaba Group, Hangzhou, China
- Yuxin Liu：Shanghai Jiao Tong University, Shanghai, China
- Changfeng Gao：Token Foundry, Alibaba Group, Beijing, China
- Zhifu Gao：Token Foundry, Alibaba Group, Hangzhou, China
- Qian Chen：Token Foundry, Alibaba Group, Hangzhou, China
- Xiangang Li：Token Foundry, Alibaba Group, Hangzhou, China
- Xie Chen：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 任务型对话中的口语理解 (Spoken Language Understanding, SLU) 需要从用户语音抽取语义，传统做法是意图分类加槽位填充。原文将该路线形式化为输入原始语音与预定义意图槽位候选集合，输出意图标签与槽位名加槽位值集合。该路线经域内监督微调记忆闭集规则后表现较好，但在开放域上下文学习 (In-Context Learning, ICL) 下难以利用动态描述理解新任务。根本困难在于意图与槽位规则解耦，重叠候选存在边界歧义，例如 time 与 start_time 的映射选择，语音中的省略、冗余与自我纠正进一步加剧歧义，长音频的识别误差传播与长程语义对齐也构成主要障碍。

**核心思路与方法架构：** 与传统 SLU 对照，实质增量是提出口语函数调用 (Spoken Function Calling, SFC)，保留语义抽取目标，但以遵循 OpenFunction 协议的函数定义模式约束解码，并显式引入环境上下文补足口语省略，缺失参数以 NAN 占位触发后续补全。沿单样本看，在 Paris 且日期为 2024-07-19 19:04:19 的环境下，用户说出在 Paris 于 7 月 20 日 15 时添加牙医日程的语音，模型在可用函数池中选中 add_schedule，并按该函数的 content、time、location 槽位填入对应值，而不在全局槽位集合中自由选择。实现上先由 Gemini-2.5 Pro 整理 300 个日常工具，再由 GPT-OSS-120B 驱动的查询、标签与语音智能体合成查询、标注与口语化改写，并经 IndexTTS-2 结合 LibriSpeech 音色合成语音。训练仅更新 Qwen2.5-Omni-7B 的大语言模型主干，冻结视觉编码器、音频编码器与发音模块，后训练采用组相对策略优化，以函数名、参数键与参数值三路细粒度奖励替代完全匹配奖励。

**关键实验与核心代价：** 在 SFC-Bench 的 Level 1 子集 Test-ID 划分总体准确率上，Qwen2.5-Omni-7B 语音输入 ICL 设置下传统 SLU 为 53.88，SFC 为 63.86，SFC 高于 SLU。在同一子集 Test-OOD 划分总体准确率上，同一模型的 SLU 为 50.16，SFC 为 68.54，SFC 高于 SLU。在 SFC Test-ID 总体准确率上，Qwen2.5-Omni-7B 基座为 48.80，SpokenFC-7B 为 75.10，SpokenFC-7B 高于基座。在同一指标上，GPT-4o-Audio 为 68.30，Gemini-2.5-Pro 为 69.00，SpokenFC-7B 高于两款闭源模型。文本到语音管线对比上，原文报告 Qwen3-32B 从 Oracle 文本输入的 64.02% 变为语音管线的 48.96%，文本高于语音，管线统一采用 Whisper-Large-V3-Turbo，其词错率 (Word Error Rate, WER ↓) 为 13.69%。难度升级带来退化，原文报告 GPT-4o-Audio 从 Level 1 的 80.27% 变为 Level 3-2 的 30.31%，Level 1 高于 Level 3-2。主导消融显示 SFC Test-ID 总体准确率上，完全匹配奖励为 73.08，细粒度奖励的 SpokenFC-7B 为 75.10，细粒度高于完全匹配。具体工程代价上后训练基于 Llama-Factory 与 MS-SWIFT 仅微调大语言模型主干，同一指标上 BF16 精度为 72.83，FP16 的 SpokenFC-7B 为 75.10，FP16 高于 BF16，原文将其归因于更高尾数精度减少长 JSON 生成的累积舍入误差并稳定梯度。采样开销上采样数 N = 8 为 67.40，N = 32 的 SpokenFC-7B 为 75.10，N = 32 高于 N = 8，但继续增大采样后域内增益趋平且域外泛化受损，基础识别上基座 WER 为 8.44，SpokenFC-7B 为 8.30，SpokenFC-7B 低于基座，原文未披露 GPU 型号与显存占用数值。

**适用边界与深读导览：** 结论成立依赖合成语音与受控工具集，训练仅用域内函数合成的 4,499 条训练样本，评估覆盖域内 1,986 条与域外 593 条，训练、验证与测试说话人严格隔离，但均为合成语音而非真实噪声或多轮打断对话，作者自述域外集多样性略低于域内集。值得深读的线索是结构化模式约束何时消除槽位歧义而何时仍出现幻觉补全与自然语言追问，以及细粒度奖励的密集反馈与采样数增加如何在域内收益与域外泛化之间权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/QwenAudio/FunResearch/tree/main/SpokenFC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 闭集意图槽位为何在开放口语中失配

任务型对话系统依赖口语理解抽取用户语义，传统做法把一句话拆成意图分类与槽位填充两个子任务。意图从预设集合中单选，槽位名从预设集合中选取并填写对应值。这种闭集假设在域内监督微调后记忆充分，面对开放词汇与域外任务时则需要通过上下文学习按动态描述理解规则，歧义显著增加。原文把开放域定义为依据动态功能描述通过上下文学习理解并执行，而非依赖域内微调预先记住图式。

下表按逻辑行整理原文定性对照，合并因版面换行拆分的续行，包含删除提醒与新增日程两个用户请求，每个请求下并列口语函数调用预测、传统口语理解预测与真值及成败标记。第一组检验漏槽位，第二组检验槽位名混淆，阅读时请先对齐同一行的预测与真值，再看结果列的成功与失败标记，方可理解后文结构化约束的作用。

| Task | Model Prediction | Ground Truth | Result |
| --- | --- | --- | --- |
|  | Case 1: Hey, delete my doctor appointment reminder for tomorrow morning at 8 AM, I’m in a rush! |  |  |
| SFC | delete_reminder(content = "doctor appointment", time = "2025-03-20 08:00:00") | delete_reminder(content = "doctor appointment", time = "2025-03-20 08:00:00") | ✓ |
| SLU | "intent": "delete_reminder", "slots": { "content": "doctor appointment" } | "intent": "delete_reminder", "slots": { "content": "doctor appointment", "time": "2025-03-20 08:00:00" } | ✗ |
|  | Case 2: Um, could I maybe add a schedule for a dentist appointment on July 20th at 3 PM in Paris? |  |  |
| SFC | add_schedule(content = "dentist appointment", time = "2024-07-20 15:00:00", location="Paris") | add_schedule(content = "dentist appointment", time = "2024-07-20 15:00:00", location="Paris") | ✓ |
| SLU | "intent": "add_schedule", "slots": { "content": "dentist appointment", "start_time": "2024-07-20 15:00:00", "location": "Paris" } | "intent": "add_schedule", "slots": { "content": "dentist appointment", "time": "2024-07-20 15:00:00", "location": "Paris" } | ✗ |

第一组删除提醒任务中，口语函数调用与真值完全一致，传统口语理解只抽出内容而漏掉时间，第二组新增日程任务中函数名相同但传统口语理解写出开始时间而真值要求时间，参数键错位导致整体失败。两组共同说明意图分类较易而参数绑定最难，根源是意图与槽位解耦后缺乏显式约束，自由度过高导致错误率上升。

环境上下文显式补足口语省略，例如日期 2024-07-19 与地点 Paris 帮助把口语日期解析为 2024-07-20 15:00:00 的结构化时间缺失参数则填 NAN 以触发后续补全而非编造具体时刻。每轮均由用户说出语音查询系统输出结构化调用文本不是由系统朗读回复。训练、验证与测试采用不同说话人身份同一说话人不跨划分出现保证声学泛化评估不泄露音色。

函数名识别与意图分类本质同为单选难度相近增益主要来自参数值抽取。函数定义同时约束函数名与参数键值对把耦合关系显式化而传统做法中特定意图对应的槽位未被显式约束抽取完全依赖查询语义自由度过高。这一点后文定量对比将进一步验证。

### 口语函数调用的形式化、环境上下文与可执行输出

为看清歧义来源与结构化绑定的差异，请先观察顶部语音查询与环境上下文如何同时进入两个分支。左侧红色分支展示可用意图与槽位池分散时间与开始时间候选重叠右侧绿色分支展示可用函数池固定每个函数携带确定的参数表下文形式化符号将对应这两条路径的输入与输出。

[![原论文 Figure 1：Comparison of traditional SLU and proposed SFC.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e4a8c2156d1/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7e4a8c2156d1/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页）。

*论文图 1：传统口语理解与口语函数调用的任务对比，左侧显示槽位歧义，右侧显示结构化绑定的成功路径（原论文 Figure 1）。*

该对比说明左侧传统路径把内容、地点、时间与开始时间放在同一平面竞争同一短语可同时贴向多个槽位缺乏先选函数再填参数的层次。右侧提议路径先锁定新增日程函数其内容、时间与地点 3 个参数由图式预先限定参数值只能按约束填充从根本上消除跨函数重名槽位的边界混淆最终标记为成功而左侧标记为混淆。

传统映射可记为从原始语音信号 \(A\)、候选意图集 \(S_{int}\) 与候选槽位集 \(S_{slot}\) 到语义帧集合 \(Y_{SLU}\) 的过程。输出包含若干意图标签 \(I_{i}\) 与若干槽位名与值二元组 \(s_{j}\)、\(v_{j}\) 其中 \(I_{i}\) 取自 \(S_{int}\)，\(s_{j}\) 取自 \(S_{slot}\)。类型上 \(A\) 为连续波形，\(S_{int}\) 与 \(S_{slot}\) 为离散符号表，\(Y_{SLU}\) 为帧集合结果去向是下游任务执行歧义即源于符号表之间缺少耦合约束。

提议映射记为从语音信号 \(A\)、环境上下文 \(E\) 与函数定义图式 \(D_{func}\) 到结构化调用集合 \(Y_{SFC}\) 的过程。输出为若干函数调用 \(f_{i}\) 携带参数键 \(k_{i,j}\) 与参数值 \(v_{i,j}\) 缺失值填 NAN 以触发补全。\(E\) 为日期与地点等结构化文本，\(D_{func}\) 为遵循开放功能协议的文本图式，\(f_{i}\) 为函数名字符串，\(k_{i,j}\) 与 \(v_{i,j}\) 分别为键字符串与值字符串结果可直接执行。

两种视角都可在上下文学习与监督微调下运行上下文学习时把函数定义与环境上下文拼入提示词模型按指令生成调用序列。训练时按时间正向计算损失并回传梯度推理时自回归逐词生成不存在反向采样。函数池由输入直接给出无需检索外部文档也无多路融合结果即为最终可执行序列。

### 多智能体生成、语音合成与四级复杂度数据流程

函数元数据构建分三步先从常用口语理解基准汇总场景再用 Gemini-2.5 Pro 把场景转为标准化函数定义覆盖创建、读取、更新与删除等常规操作与领域复杂逻辑最后经人工过滤与校正。共得到 300 个日常生活工具分布于 5 个领域 21 个场景其中 232 个为域内函数 68 个为域外函数训练仅用域内合成数据测试同时覆盖域内与域外以检验迁移。

#### 查询标注与语音合成的分工

为理解数据如何从函数变为语音请先看左列从数据集到函数元数据再到多智能体的生成箭头中列查询、标注与语音 3 个智能体的串行关系以及右列验证智能体分流训练集与测试集的去向，下文将逐段说明三类智能体的输入输出与检验动作。

[![原论文 Figure 3：Multi-Agent System for Data Construction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/593773f3f312/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/593773f3f312/figure-3.png)

*论文图 3：多智能体数据合成流程，从函数元数据到查询标注语音合成再到验证与人工核验（原论文 Figure 3）。*

中列查询智能体依据预选函数与环境上下文生成文本查询第三级模糊语义还需改写标注智能体据此生成函数调用标签缺失参数填 NAN 以考查幻觉抑制。语音智能体加入冗余与自我纠正等口语特征把邮箱等技术格式口语化再用 IndexTTS-2 结合 LibriSpeech 音色合成查询语音训练、验证与测试使用互不重叠的说话人身份。

以 1 s 语音为例原始波形经音频编码器变为帧级特征帧率与维度原文未披露特征与环境文本及函数定义一同进入大模型主干。主干经 LoRA（低秩适配）微调视觉编码器、音频编码器与发音模块冻结梯度仅回传至主干低秩分支。推理时模型自回归生成 JSON 调用序列输出直接可执行缺失键填 NAN，不做检索与多路融合。

#### 4 级复杂度与样本分布

下表展示 SFC-Bench 按多意图与多轮属性划分的 4 级样本量训练集 4,499 条测试域内 1,986 条测试域外 593 条合计逾 7,000 条。第一级为单意图单轮第二级为多意图单轮第三级第一子集为单意图多轮第二子集为多意图多轮阅读时请注意各级训练与测试的配比差异。

| Level | Train | Test-ID | Test-OOD | Multi- Intent | Multi- Turn |
| --- | --- | --- | --- | --- | --- |
| L1 | 2,647 | 902 | 321 | ✗ | ✗ |
| L2 | 817 | 480 | 94 | ✓ | ✗ |
| L3-1 | 447 | 317 | 126 | ✗ | ✓ |
| L3-2 | 588 | 287 | 52 | ✓ | ✓ |
| Total | 4,499 | 1,986 | 593 | – | – |

第一级训练 2,647 条测试域内 902 条测试域外 321 条规模最大第二级训练 817 条测试域内 480 条测试域外 94 条第三级两个子集训练分别为 447 条与 588 条测试域内分别为 317 条与 287 条测试域外分别为 126 条与 52 条。多轮属性仅出现在第三级多意图属性出现在第二级与第三级第二子集这种正交设计支撑后文按难度拆分性能退化。

后训练基于 Qwen2.5-Omni-7B 只更新大模型主干的低秩分支冻结视觉编码器、音频编码器与发音模块。监督微调用 Llama-Factory 框架强化学习用 MS-SWIFT 框架均训练 1 个轮次使用 8 张 A800 GPU（并行加速硬件）。推理加速统一用 vLLM 框架识别前端统一用 Whisper-Large-V3-Turbo 保证文本与语音对比的公平性。

### 同语义对比、基准退化与后训练增益

评测分三块同语义对比只用第一级子集文本大模型输入文字查询语音大模型输入对应语音与相同上下文推理均用 vLLM 框架加速监督微调均用 LoRA（低秩适配）实现参数高效更新。基准比较 Oracle 文本与识别加理解串联系统的差异串联前端统一用 Whisper-Large-V3-Turbo，WER（词错误率）为 13.69%。指标方向为意图准确率越高越好槽位 F1（精确率与召回率的调和平均）越高越好整体准确率越高越好识别错误率越低越好整体准确率要求函数名、参数键与参数值全部正确。

#### 领域覆盖与时长负载的公平性前提

为判断难度递增是否来自输入变长与领域不均请先看左侧饼图的五大领域与外圈场景数量再看右侧表格中各级问题长度、答案长度与音频时长的三列对照下文将说明答案变长对结构化解析与长程对齐的压力。

[![原论文 Figure 4：The domain distribution (left) and detailed statistics (right) of average question lengths…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34fe1e3b92de/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34fe1e3b92de/figure-4.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 4（出版显示裁切）。

*论文图 4：函数领域分布与各级划分的平均问题长度、答案长度及音频时长的统计对照（原论文 Figure 4）。*

左侧饼图显示个人助理 90 个工具占比最大通信 56 个、交通出行 64 个、生活服务 45 个与信息检索 45 个构成其余主体外圈提醒 24 个、日历 20 个等场景细分进一步分散。右侧表格显示答案长度从第一级的约 20 个词增至第三级第二子集的 70 个词以上音频时长从约 7 s 增至约 13 s 问题长度稳定在 700 个词以上说明瓶颈不在提示变长而在输出结构变复杂与语音负载加重。

#### 同语义下结构化约束的增益与例外

下表展示三组模型在上下文学习与监督微调下传统口语理解与提议方法的意图准确率、槽位 F1 与整体准确率覆盖测试域内与测试域外。阅读时请按同一模型与同一训练方式逐行对齐先看整体准确率的差值再看槽位 F1 是否同步提升最后核对意图准确率是否存在例外。

| Task | Intent | Test-ID Slot | Overall | Intent | Test-OOD Slot | Test-OOD Overall |
| --- | --- | --- | --- | --- | --- | --- |
|  | Qwen3-8B, Text Input |  |  |  |  |  |
| SLU | 96.01 | 85.20 | 69.73 | 97.20 | 92.52 | 83.80 |
| ICL |  |  |  |  |  |  |
| SFC | 97.56 | 91.83 | 85.70 | 99.07 | 95.83 | 91.90 |
| SLU | 96.74 | 84.26 | 70.44 | 96.88 | 90.24 | 82.24 |
| SFT |  |  |  |  |  |  |
| SFC | 97.67 | 92.68 | 87.03 | 99.07 | 94.48 | 90.03 |
|  | Qwen2.5-7B, Text Input |  |  |  |  |  |
| SLU | 93.90 | 78.73 | 61.86 | 93.15 | 82.71 | 70.57 |
| ICL |  |  |  |  |  |  |
| SFC | 91.57 | 85.41 | 73.95 | 93.46 | 87.58 | 75.70 |
| SLU | 95.79 | 84.94 | 68.63 | 93.77 | 87.42 | 77.00 |
| SFT |  |  |  |  |  |  |
| SFC | 96.78 | 90.97 | 83.15 | 99.38 | 94.48 | 89.72 |
|  | Qwen2.5-Omni-7B, Speech Input |  |  |  |  |  |
| SLU | 94.46 | 68.06 | 53.88 | 95.64 | 69.12 | 50.16 |
| ICL |  |  |  |  |  |  |
| SFC | 93.02 | 79.69 | 63.86 | 97.20 | 80.43 | 68.54 |
| SLU | 98.56 | 85.50 | 75.61 | 96.57 | 74.79 | 57.01 |
| SFT |  |  |  |  |  |  |
| SFC | 99.45 | 87.80 | 80.71 | 100.0 | 79.52 | 67.29 |

Qwen3-8B 文本输入上下文学习条件下测试域内整体准确率传统方法 69.73% 提议方法 85.70% 测试域外整体准确率传统方法 83.80% 提议方法 91.90%。Qwen2.5-Omni-7B 语音输入上下文学习条件下测试域内整体准确率传统方法 53.88% 提议方法 63.86% 测试域外整体准确率传统方法 50.16% 提议方法 68.54%。增益主要来自槽位 F1 例如 Qwen3-8B 测试域内槽位 F1 从 85.20% 升至 91.83% 语音模型从 68.06% 升至 79.69%。

意图准确率提升微弱且存在例外 Qwen2.5-7B 文本输入上下文学习条件下测试域内意图准确率传统方法 93.90% 提议方法 91.57% 语音模型测试域内意图准确率传统方法 94.46% 提议方法 93.02% 提议方法意图略低但整体仍高。监督微调后差距收窄但趋势不变例如 Qwen2.5-Omni-7B 测试域内整体准确率传统方法 75.61% 提议方法 80.71%。整体准确率分母为样本数要求整条调用完全一致槽位 F1 按值集合计算不是占参考词数的比例。

为解释增益是否来自解码信心下表复刻原文对数概率对照的全部行列比较提议方法与传统方法在测试域内与测试域外的平均对数概率数值越接近零表示信心越高。该对照基于同一语音模型同一推理设置排除训练方式差异可与上表整体准确率对照阅读。

|  | Test-ID | Test-OOD |
| --- | --- | --- |
| SFC Confidence | -1.62 | -1.57 |
| SLU Confidence | -1.87 | -1.72 |

提议方法测试域内平均对数概率为 -1.62 传统方法为 -1.87 测试域外提议方法为 -1.57 传统方法为 -1.72 提议方法在两个划分上均更高。更高信心对应更高任务成功率说明结构化图式为模型提供更强先验减少生成时的犹豫与发散但信心高不等于人工听测认可原文未提供平均意见分等人工评分需谨慎看待神经信心的局限。

### 奖励密度、采样规模与精度格式的消融诊断

为看清奖励密度与采样规模如何影响训练请先看左子图平均奖励随训练步数的两条曲线橙色细粒度曲线与蓝色精确匹配曲线的起点与波动差异再看右子图准确率随采样数量变化的 4 条实线与一条虚线以及右侧纵轴识别错误率的走向下文将结合后训练变体说明。

[![原论文 Figure 5：Ablation study on reward types.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/593773f3f312/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/593773f3f312/figure-5.png)

*论文图 5：细粒度奖励与精确匹配奖励的平均奖励曲线及不同采样数量下的准确率与识别错误率变化（原论文 Figure 5）。*

左子图训练步数 0 至 200 范围内细粒度曲线起点约 0.53 精确匹配曲线起点约 0.36 前者在全程始终高于后者 50 步后两者分别爬升至约 0.75 与约 0.65 细粒度波动更小。右子图采样数量 \(N\) 为 8、16、32 与 64 条件下域内准确率曲线与域外准确率曲线从约 67% 同步升至约 74% 后趋平 API-Bank 曲线从约 60% 升至约 64% 后趋平 CV15-EN 虚线识别错误率从约 8.35% 降至约 8.29% 后趋平呈现明显收益递减。

监督微调通过记忆提升域内调用但向文本函数调用迁移不足且在语音识别与音频推理上出现轻微回退。强化学习鼓励模型内化语义解析与工具使用逻辑在语音与文本双域均有提升并缓解灾难性遗忘基础任务不降反升。细粒度奖励把函数名、参数键与参数值拆为 3 个子任务按平均值缩放到 -1 至 1 区间提供稠密反馈尤其利于第三级长链任务的早期探索与方差控制。

半精度浮点中 FP16 因尾数精度更高减少长 JSON 生成中的累积舍入误差训练与推理不一致较小梯度更稳优于 BF16。采样数量从 8 增至 32 时探索效率与优势基线估计明显改善域内与域外同步提升从 32 增至 64 后域内微增而域外泛化不再提升过度采样有过拟合特定模式的风险。原文未报告方差与置信区间第三级多轮语义补全仍是主要失效来源。

### 假设边界、部署限制与复现前提

方法假设函数池与环境上下文由输入直接给出无需检索外部文档输出即为可执行序列。缺失参数填 NAN 的规则依赖后续补全机制若部署时无补全链路则无法闭环。测试域外函数多样性略低于域内迁移结论仅在该分布下成立未验证真实噪声、远场混响与口音大范围变化下的稳健性。

#### 多智能体分工与合成顺序

论文把口语理解写成从语音信号、环境上下文与函数图式到结构化调用序列的映射其中 \(A\) 表示原始语音，\(E\) 补足口语省略的时间地点信息，\(D_{func}\) 给出函数名与参数键值的约束，输出 \(Y_{SFC}\) 为函数名加键值对的集合。该设计把意图与槽位耦合在同一图式内参数取值只在所选函数的合法键集合内解释从而收窄传统分离式规则带来的歧义。环境上下文显式引入以补足口语常见省略图式约束同时限定函数名与参数键值缺失参数记为 NAN 以触发后续补全。

函数元数据共整理 300 个日常生活工具覆盖 5 个领域 21 种场景其中 232 个为域内函数，68 个为域外函数。后续训练仅用域内合成数据评估同时覆盖域内与域外测试集以检验迁移。样本量上训练集为 4,499 条域内测试集为 1,986 条域外测试集为 593 条第一级占比最高而高难度多轮样本较少。整理过程分三步完成先汇总常用口语理解基准场景再借助 Gemini-2.5 Pro 转为标准定义并兼顾创建、读取、更新、删除与领域复杂逻辑最后经人工筛选校正。难度分级上平均答案长度从第一级的 20 词左右增至最高级的 70 词以上平均语音时长从 7 秒左右增至 13 秒左右长结构解析与长时语义对齐共同构成主要障碍。

数据合成由查询智能体、标注智能体与语音智能体分工完成查询智能体依据预选函数与环境上下文生成文本查询并对高难度模糊语义做改写标注智能体依据同一上下文生成含 NAN 的准确调用以检验幻觉语音智能体加入冗余与自我纠正并把技术格式转写为口语说法后调用语音合成产生查询。生成器由 GPT-OSS-120B 驱动并定制系统提示语音合成采用 IndexTTS-2 并借用 LibriSpeech 数据集音色模拟多样发声。三者之后由校验智能体检查逻辑与问答一致性测试集再加人工核验训练、验证与测试使用互不重叠的说话人以保持隔离。

#### 细粒度奖励与训练约束

后训练以组相对策略优化为核心不再训练大规模价值评估模型以降低显存与计算开销。对同一查询采样一组输出并在组内归一化奖励得到优势值细粒度奖励把一次调用拆为函数名识别、参数键匹配与参数值抽取 3 个子任务其中 \(r_{name}\) 度量意图识别，\(r_{keys}\) 度量结构掌握，\(r_{values}\) 度量语义一致三者取算术平均后线性映射到 -1 到 1 区间。训练目标在于提升结构化调用的准确率推理时则沿从语音到调用的方向执行函数取用与多轮信息合并分属不同环节。

高难度样本仍有两类失效一是模糊时间被编造为具体时刻而非填 NAN 导致下游执行错误指令二是缺关键参数时回退为自然语言追问而非输出结构化调用。原文未提供平均意见分等人工听测仅用识别错误率与推理准确率等自动指标神经信心的提升不等同于人工可接受性第三级多轮在真实交互中的体验仍待验证。

工程上只更新大模型主干的低秩分支冻结视觉编码器、音频编码器与发音模块在 8 张 A800 上训练 1 个轮次推理用 vLLM 加速。语音转文本再接大模型的级联对照统一采用 Whisper-Large-V3-Turbo 转写词错误率为 13.69% 专有名词与数值误识是主要瓶颈。论文给出了代码与数据链接，尚无法确认是否已公开可用，未见权重下载与一键运行说明。采样率与码率等信号规格原文未披露延迟与显存开销亦未报告。所给材料未见附录。

复现时建议先跑第一级单轮任务核对整体准确率与槽位 F1 的计算口径再逐步加入多意图与多轮注意整体准确率要求整条一致次数增加时占比仍可能下降不可与参考词数混淆。后续可扩大数据规模与后训练技术重点改善模糊语义的 NAN 抑制与多轮上下文保持部署前应在目标设备上实测 RTF（实时率）与 TTFA（首包延迟）。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：平均音频时长第一级约 7 s，第二级约 10 s 第三级约 8 s 至 13 s 合成采用 IndexTTS-2 结合 LibriSpeech 音色采样率、帧率、码率与前瞻延迟原文未披露
- **训练与评测数据**：300 个工具分布于 5 个领域 21 个场景 232 个域内与 68 个域外 SFC-Bench 训练 4,499 条测试域内 1,986 条测试域外 593 条合计逾 7,000 条含单轮、多意图与多轮说话人跨划分隔离
- **算力与训练耗时**：8 张 A800 GPU（并行加速硬件）训练 1 个轮次推理用 vLLM 框架加速识别前端用 Whisper-Large-V3-Turbo 监督微调用 Llama-Factory 框架强化学习用 MS-SWIFT 框架
- **核心超参数与配置**：基于 Qwen2.5-Omni-7B 只更新大模型主干 LoRA（低秩适配）分支冻结视觉编码器、音频编码器与发音模块 GRPO 组采样结合细粒度奖励缩放到负一至一区间对比 FP16 与 BF16 采样数量 8、16、32 与 64
- **推理速度与部署开销**：原文未披露 RTF（实时率）、延迟、吞吐与显存串联系统词错误率 13.69% 提议方法解码对数概率更高提议模型在域内与域外整体准确率上超过闭源模型但未给延迟对照
- **开源产物与协议状态**：论文给出了代码与数据链接，尚无法确认是否已公开可用，未见权重下载与一键运行说明，需自行拼装环境与补全链路
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同语义 Level1 对照中语音 SFC 总体准确率 63.86 与 68.54 显著高于 SLU 的 53.88 与 50.16，参数值抽取增益可核对。

- 核心优势：SFC Test-ID 总体准确率 SpokenFC-7B 达 75.10 高于基座 48.80 及 GPT-4o-Audio68.30 与 Gemini-2.5-Pro69.00，且细粒度奖励 75.10 高于完全匹配 73.08。

- 主要短板：高难度与域外关键子集落后于闭源模型且作者自认域外多样性更低，存在泛化短板。

- 主要短板：GRPO 截断系数散度系数与三路权重等关键超参具体数值未说明，解码与说话人数等配置缺失制约复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
