---
title: "RelayS2S: Dual-Path Speculative Generation for Real-Time Dialogue"
date: 2026-11-30
draft: false
description: "针对实时语音对话中首字延迟随模型增大而恶化与端到端模型语义偏弱的矛盾，RelayS2S 以双工语音到文本模型分叉起草 5 个词前缀并经轻量验证器选择性提交、由级联识别加语言模型续写，在合成对话将 GPT-4.1 后端 P90 首块延迟从 1,006 ms 降至 81 ms 且保持约 99% 文本质量，代价是真实语音 29.3% 回退导致尾部仍高且短前缀易引发中继停顿。"
tags: ["模型融合", "流式处理", "全双工语音交互", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "接力式双路径推测生成实现低延迟高质量实时对话"
paper_digest_original_title: "RelayS2S: Dual-Path Speculative Generation for Real-Time Dialogue"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1201"
paper_digest_workbench_source_sha256: "791613cf1ae5c5ccb14a12b793a1645bd997d25610b768d7ee71095397aa82e4"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1201/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1201.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对实时语音对话中首字延迟随模型增大而恶化与端到端模型语义偏弱的矛盾，RelayS2S 以双工语音到文本模型分叉起草 5 个词前缀并经轻量验证器选择性提交、由级联识别加语言模型续写，在合成对话将 GPT-4.1 后端 P90 首块延迟从 1,006 ms 降至 81 ms 且保持约 99% 文本质量，代价是真实语音 29.3% 回退导致尾部仍高且短前缀易引发中继停顿。"
paper_digest_reader_sections: [{"heading":"实时语音对话为何在首字延迟与答复质量之间两难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双路径并行与接力合成的总体执行流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分叉推测与选择性提交如何兼顾速度与安全","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合语音数据的构造与三阶段训练安排","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成与真实语音上的首块延迟与文本质量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"前缀长度、中继余量与验证阈值的权衡诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署风险与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Trinity College Dublin, Ireland"],"name":"Long Mai"},{"affiliations":["University College Dublin, Ireland"],"name":"Junli Liang"}]
paper_digest_abstract_sha256: "d067fdf13b70b47df4913cd9765c9ccca918791c9141864b10e93dfddb56efb8"
paper_digest_sidecars: {"citation.bib":{"sha256":"caad86580c37b480a13694217081002f79cea76a50766c1b831e80771201d88d","url":"/audio-research-portal/client/papers/2026-11-30/conference-824625465cab85f05a205001/citation.bib"},"citation.json":{"sha256":"baf5f119db31f7c66d424ea440c890256dc8f86b0bbfa76d870d7cd90c2a511f","url":"/audio-research-portal/client/papers/2026-11-30/conference-824625465cab85f05a205001/citation.json"},"citation.ris":{"sha256":"eaef72ae61235842c75ff47c46d99e5dd01d4676b71fac8f1f569989628c61e9","url":"/audio-research-portal/client/papers/2026-11-30/conference-824625465cab85f05a205001/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9358bf9bed2ee8cfd95087de7832b8448e13e6ada1d324f80fc8d561038372c1","url":"/audio-research-portal/client/papers/2026-11-30/conference-824625465cab85f05a205001/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1201"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1201"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1201"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1201/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1201.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7f9fc78d3dfcbccb9ae710a4aec6a96b4ea21587dac7093e8b47ff5350a12dfb"
paper_digest_api_reader_plan_sha256: "62eaba317519607bbda068dc73a412b9e295b48252d95d5931d20b34a128b0da"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a83e8ef7efd5681d361560bc0dc0c301398e2a871e4aaf4204e6b825770503e3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a008b3bc8a9aab703cfd58483d3485b206401859d63e6f343ee49a48c57e6a45"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1df4577d363686740fbec034809fcf7f30d7bc697653dcec08715b1a42d68934"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4e9855f7d8cbfffd790aa8bfa1dac25db47b12334931516f5e94818945d3a0ae"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "模型融合"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 接力式双路径推测生成实现低延迟高质量实时对话

> 英文题目：*RelayS2S: Dual-Path Speculative Generation for Real-Time Dialogue*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1201`
> DOI：`10.18653/v1/2026.findings-emnlp.1201`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1201/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1201.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 7.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Long Mai：Trinity College Dublin, Ireland
- Junli Liang：University College Dublin, Ireland

## 📌 核心摘要

**问题与瓶颈：** 实时口语对话要求系统在用户话轮结束后约 200 ms 内起音，同时保持语义质量。端到端语音到语音 (speech-to-speech, S2S) 模型可即时起音并原生支持轮次抢占、反馈声与打断处理，但语义较弱。级联管线先经自动语音识别 (automatic speech recognition, ASR) 再调用大语言模型 (large language model, LLM)，质量更强但起音时延随模型规模增长。逐拍生成每 160 ms 产出一个词元，若流式文本到语音合成 (text-to-speech, TTS) 需缓存 5 词至 8 词才起音，则至少引入约 0.8 s 至 1.3 s 延迟。作者观察到 5 词 S2S 前缀中 82.5% 至 95% 在上下文中可用，这为投机式前缀复用提供了前提。

**核心思路与方法架构：** 与最接近的纯级联基线相比，RelayS2S 保留双端组件不变，增量在于话轮检测后双路并行与文本域接力。流式用户语音经对数梅尔滤波器组特征提取，进入流式 conformer 编码器与两级因果一维卷积适配器，每 160 ms 输出一个语音表示，与智能体词元嵌入按元素相加后送入 Qwen2.5-0.5B 主干。主干词表扩展了 [SIL]、[BOC]、[BOS]、[STP] 与 [EOS] 等双工控制符，统一对话控制与词汇生成。检测到 [BOS] 后模型分叉为主在线流与投机流，主流保留实时音频与键值缓存以检测抢话，投机流置零后续语音输入并以最高速自回归起草 5 词前缀。轻量验证器复用解码器隐状态与校准信号打分，提交时前缀与慢路续写写入同一文本缓冲，由同一 ElevenLabs 流式会话合成约 2 s 音频，形成接力余量。

**关键实验与核心代价：** 在合成对话 1,000 组会话 2,175 个上下文与真实语音对话 2,000 组会话 2,000 个上下文上，以首块时延与 Gemini-3-Flash 文本打分及低质量率评价。以后端 GPT-4.1 为例，合成集 P90 首块时延从级联的 1,006 ms 降至 RelayS2S 的 81 ms，平均质量均为 4.84 分，低质量率从 5.6% 变为 5.3%。真实集平均首块时延从 748 ms 变为 269 ms，共降低 479 ms，平均质量从 4.70 分变为 4.67 分，低质量率从 9.8% 变为 10.9%，保留约 99% 级联质量。质量评价为大模型代理打分，未做语音自然度人工平均意见分听测。在真实集回退分解中，同一 ASR 在回退轮次上的 WER（词错率）为 8.7%，高于提交轮次上的 2.8%，表明回退与声学难度相关。代价方面验证器仅增约 10 ms，合成集回退 8.1% 而真实集回退 29.3%，3 词前缀在 GPT-4.1 下 27.5% 提交轮次出现接力停顿，延长至 7 词可缓解。

**适用边界与深读导览：** 结论成立依赖英语 5 词约 2 s 音频余量、慢路接口时延分布及验证器阈值 0.50 的取舍，不覆盖其他语言信息密度、无正字法分词场景与安全敏感部署。真实集回退轮次声学难度更高且含罕见实体，慢路对 63.2% 坏前缀实现了对话内修复，剩余约 1.98% 为不可约接力代价。欲深究分叉条件、验证器公式、接力余量分布与前缀长度消融，可查阅下文方法与实验对应小节及附录阈值扫描。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/mailong25/relays2s> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实时语音对话为何在首字延迟与答复质量之间两难

实时语音对话要求系统在用户话轮结束后迅速开口，同时保持答复贴合上下文并支持打断与插入语。人类对话的轮次间隔常在 200 ms 量级，而现有两类路线各有短板。端到端双工语音到语音模型能够几乎立即发声，并直接处理同时说话与简短应答，但整体语义与事实准确性偏弱。级联式流程先转写再调用语言模型，文本质量随模型增大而提升，但首字延迟也随之拉长，难以满足自然交互的节奏。

本文把一次交互抽象为流式用户语音输入到智能体语音输出的映射。评测起点定义为智能体决定说话的时刻，终点定义为可供流式合成使用的前 5 个词就绪时刻，中间不计原始轮次检测滞后与合成器本身耗时。输入是连续声学波形与对话历史，输出是先给出的前缀文本与其后续续写拼接成的完整话语。这种定义把算法本身的等待与外部工程耗时分开，使不同后端之间的比较只反映解码与验证开销。

已有改进各有物理或统计代价。基于部分转写假设的增量推理需要处理后到的约束变化，一旦假设修正就可能回滚并损害质量。只生成 1 到 3 个连接词的双轨思路能提前发声，但过短文本无法为合成器提供足够音频缓冲来吸收后端时延。把外部语言模型词元直接注入双工变换器的联合训练需要改动两端结构，难以作为外挂复用。仅提供软性指引的串联结构仍以前端为主要生成者，前端分布偏移带来的词语损坏与偏离会直接传给听者。

作者的起点是一个不对称观察：完整答复偏弱，但开头几个词多数可用。在分析中 5 个词前缀有 82.5% 至 95% 被判为上下文合适，这使投机式起草具备可行性。关键在于不能无条件信任每段前缀，需要一个轻量门控只提交安全片段，危险片段则退回级联流程重做。由此形成快速起草与慢速保证并行的接力思路，既保留双工模型的实时行为，又继承大模型的文本上限。

在执行顺序上，系统在检测到用户让出话轮后同时启动两条通路。快速通路在发出开始应答符号后分叉为主在线流与投机流，主在线流仍按每 160 ms 更新一次并保留打断检测能力，投机流不再观察后续语音并以最快速度起草数词前缀。验证器复用已算出的解码器隐状态与校准信号给出置信度，通过则把前缀送入共享文本缓冲并由同一合成会话连续播报，慢速通路再以已播出前缀为硬约束续写后半段。若验证器否决，则慢速通路独立生成完整答复。由于 5 个词前缀可形成约 2 秒语音缓冲，慢速通路多能在前缀播完前送达首个续写块，从而形成单段不间断话语并在播放期间继续监听打断。

### 双路径并行与接力合成的总体执行流程

轮次结束被判定后，系统同时启动两条文本路径。快速路径用双工语音到文本模型起草开头数个词，验证器判定是否可直接送入合成。验证通过时前缀进入共享答复缓冲并触发音频起始，慢速路径以级联识别加语言模型在该前缀约束下续写剩余内容。若验证不通过，系统退化为常规级联，直接生成完整答复。两条路径最终写入同一缓冲，由同一个流式合成会话渲染，避免两段独立音频拼接带来的音色与韵律断裂。

以 1 秒输入为例说明张量变化。16 kHz 波形按 10 ms 帧移提取 80 维对数梅尔特征，得到约 100 帧声学序列。流式编码器在内部完成 4 倍下采样，再经 2 级因果一维卷积各做 2 倍压缩，总体达到 16 倍下采样，每 160 ms 对外输出一个表征，1 秒对应约 6 个向量。第二级输出维度为 896 维，与主干语言模型隐层对齐，第一级保持 1,024 维。语言模型把语音表征与已对齐的智能体词元嵌入按元素相加后融合，再自回归预测下一个控制符或文本词元。

词表在普通文本之外扩展了双工控制符。［SIL］ 表示继续聆听，［BOC］ 表示在用户说话中插入简短应答，［BOS］ 表示开始实质答复，［STP］ 表示终止正在播放的答复以处理打断，［EOS］ 表示本轮结束。单个解码器同时负责对话控制与词汇生成，使轮次管理与内容解码共享同一自回归状态。5 个词前缀约对应 2 秒语音，这段时间构成中继余量，要求慢速路径在前缀播完前交付首个续写块，否则会出现可感知的停顿。

为理解并行如何汇合为不间断话语，需要先看清推理时刻的结构。下图用绿色表示快速路径，棕色表示慢速路径，箭头标出从用户语音到前缀验证、再到共享缓冲与流式合成的走向，重点观察验证器后的提交与回退分叉以及缓冲的双色拼接。

[![原论文 Figure 1：Inference-time architecture of RelayS2S, including the fast path (green) and the slow path (brown).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-1.png)

*论文图 1：双路径接力推理结构，快速起草经验证后与慢速续写汇入共享缓冲统一合成（原论文 Figure 1）。*

图中左侧用户波形触发两路分支，上方棕色线经识别转写进入文本语言模型，下方绿色线由双工模型经推测生成得到示例前缀并送入验证器。验证器向右上引出回退，向右下引出提交，提交线标注音频起始并指向流式合成。右侧答复缓冲同时容纳绿色前缀与棕色续写，黑色回线表示缓冲内容回送双工模型以保持自回归对齐。这种布局把文本域交接作为唯一耦合点，无需改动任一组件内部结构。

### 分叉推测与选择性提交如何兼顾速度与安全

分叉要解决边说边听的冲突。若按每 160 ms 一拍逐词生成并透传，5 到 8 个词的合成启动块需要 0.8 至 1.3 秒，超出自然阈值。系统在检测到 ［BOS］ 或 ［BOC］ 的时刻复制解码状态并分叉。主在线分支继续每 160 ms 消费实时语音并保留主要键值缓存，负责检测闯入，不直接生成答复词，只把推测分支已产出的词作为智能体侧历史消费以保持对齐。推测分支不再观察未来语音，在实现中把对应时刻后的语音表征置零，切换为自由自回归全速解码，迅速拼出短前缀。若主分支预测到 ［STP］，播放立即停止并丢弃未播缓冲，实现快速起草与实时监听的解耦。

验证器在前缀每个位置抽取两类信号。一是末层解码隐状态，承载语义上下文，二是三维校准向量，包含输出分布熵、选中词对数概率与前 2 名对数几率差值，贪心解码下该差值等价于前两候选的概率差距。结构上先把隐状态投影到低维空间，再用标量特征经乘法门调制并保留加性旁路，加入学习位置嵌入后过前馈块与残差连接，最后经单查询注意力池化与 S 形输出得到 0 到 1 的置信度。训练把前缀二分为合适与不合适，训练标签由 3 模型多数投票给出，验证与测试标签由人工标注，复用已算好的隐状态使额外开销可忽略。

慢速路径复用快速路径的 ［BOS］ 判决作为触发，不另设端点检测。缓存的用户语音段送入离线识别得到转写，再与对话历史拼接为语言模型上下文。若前缀被提交，本地模型把已说前缀作为助手消息预填并强制续解，接口模型则把前缀作为已说助手上下文并指示只输出续写。提示同时要求动态修复：前缀合适则顺滑延续，前缀含事实错误或幻觉则在续写中以自然口语修正，而不直接传播错误。合成器按块增量启动，同一会话渲染前缀与续写，保证音色一致。

要看清单个双工模型如何把声与文对齐到同一节拍，可沿时间轴阅读下图。图中顶部标注 160 ms 节拍，中间三排方块表示适配后表征、历史嵌入与语音编码的对应关系，底部给出用户波形与智能体文本的逐拍推进，右侧虚线标出左移的自回归回路。

[![原论文 Figure 2：Fast-path duplex S2S model](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-2.png)

*论文图 2：双工语音到文本模型逐拍对齐结构，语音表征与文本嵌入相加后送入主干（原论文 Figure 2）。*

图中用户示例问句对应多拍蓝色波形，上方蓝色方块为语音侧编码，红色方块为智能体侧文本嵌入，两者在加法融合点逐拍相加后送入顶部语言模型。顶部红色序列从多个 ［SIL］ 经 ［BOS］ 进入实质词再到 ［EOS］ 后回到 ［SIL］，底部红色序列经嵌入层后虚线回送左侧，构成移位输入。这种一拍一词元的对齐使监听与生成共享时钟，也为分叉后置零未来语音留下明确切点。

### 混合语音数据的构造与三阶段训练安排

训练语料共 194,000 组对话 2,437 小时，分为两部分。合成部分 104,000 组 2,133 小时，文本来源包括助手对话库与由大模型按主题情节扩写的人机话题，对话经语音合成合成为 16 kHz 语音，轮间默认静音 200 ms，并混入城市声景噪声，噪声片段 5 至 10 秒，覆盖每段对话 50 至 100%，信噪比在 0 至 20 dB 间均匀采样。对话时长从 3 秒到 3 分钟不等。真实语音部分 90,000 组两轮对话 304 小时，用户侧为经过筛选的人声，转写需同时满足上下文独立与像是说给助手的内容，助手侧由大模型按转写生成，合成答复不作为金标准，评测为无参考对照上下文打分。

为训练控制符，作者在合成对话中注入 3 类重叠语音事件。简短应答由大模型挑选插入点并生成语气词类话语。打断把助手话语在 20% 至 60% 处随机截断，并让下一用户轮重叠 320 ms。句中停顿在用户话语中插入停顿标记，暴露自然迟疑并抑制过早抢答。这些构造使 ［SIL］、［BOC］、［STP］ 等行为在训练中充分出现，而不仅依赖自然采集中的稀疏样本。

训练分三阶段在两块 48 GB 显存的加速卡上完成，每阶段 48 小时内收敛。第一阶段冻结语言模型主干，只更新语音编码器与卷积适配器，以转写为目标把适配表征拉入文本嵌入空间。第二阶段解冻全部参数，在合成与真实混合数据上端到端训练全双工语音到文本能力。第三阶段训练前缀验证器，使用 302,000 条前缀，其中 5.9% 标为不合适，集成包含 3 种不同规模与结构的模型并多数投票，验证与测试集标签由人工给出以保证评估信号纯净。

下图给出控制符监督的具体形态，有助于把抽象符号与波形位置对应起来。上半显示用户闯入时智能体提前终止，下半显示用户长叙述中插入的简短应答，红色为目标序列，蓝色为用户语音，可对照目标与智能体历史的错位。

[![原论文 Figure 3：Training examples for duplex control tokens.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c2c9192f841b/figure-3.png)

*论文图 3：双工控制符训练示例，上为被打断时停止，下为说话中插入简短应答（原论文 Figure 3）。*

图的上半用户波形后段出现新语音时，目标序列在对应拍输出 ［STP］ 并随后保持 ［SIL］，智能体历史在该拍前仍输出实质词，体现被打断即停的监督。图的下半用户长波形延续期间，目标序列在中段输出 ［BOC］ 后接示例应答词再到 ［EOS］，智能体历史整体右移一拍，体现延迟一拍的跟随标注。这种逐拍错位标注教会模型在 160 ms 容差内判定开口、保持沉默、停止与插入应答的边界。

### 合成与真实语音上的首块延迟与文本质量对比

评测覆盖合成留出 1,000 组对话 2,175 对与真实留出 2,000 组对话 2,000 对。文本质量由 Gemini-3-Flash 按 1 至 5 分对照上下文打分，主指标为不高于 3 分的低质量率，并报告均分与 95% 自助百分位区间。裁判经 3 人专家小组校验，一致性为 0.70，运行稳定性标准差为 0.47 个百分点。首块延迟定义为从决定说话到前 5 个词可供合成的间隔，不计轮次检测与合成耗时，本地在单卡实测，接口按客户端分发到首块计时。

快速路径在全部接力配置中保持同一 0.5B 双工模型与同一验证器，差异仅来自慢速语言模型。后端覆盖本地 Qwen2.5-0.5B 与 Qwen2.5-7B 以及接口 Grok-4.1-fast 与 GPT-4.1，识别采用 Whisper 中型英文经加速实现约 200 ms，与生产流式尾部延迟相当。增量式部分假设推理虽可降低回退延迟，但后到约束可能引发回滚，因此原文将其视为可叠加的正交方向而非比较基线。

#### 主延迟与质量保持

下表为 GPT-4.1 后端下的关键延迟与提交规模精简呈现，保留级联与接力的可比口径，质量保持以后续段落补充，避免在同一小节反复铺开全部数字。

| 对话子集 | 级联首块延迟 | 接力首块延迟 | 验证器提交率 |
| --- | --- | --- | --- |
| 合成对话 P90 | 1,006 ms | 81 ms | 91.9% |
| 真实语音平均 | 748 ms | 269 ms | 70.7% |

该精简表显示合成集 P90 从 1,006 ms 降至 81 ms，真实集平均从 748 ms 降至 269 ms，减少 479 ms，提交率分别为 91.9% 与 70.7%。验证器额外开销仅约 10 ms，纯双工为 72 ms，级联随模型从 418 ms 攀升至 1,006 ms。8 组配置低质量率差距在 1.6 个百分点以内，均分差距在 1% 以内，远优于纯双工，质量代价不随后端容量扩大。

#### 回退分解揭示难度分层

为判断残余差距来自前缀传播还是话轮本身难度，下表按提交与回退切分真实集，未裁剪行列，可直接对照两种路径在难易子集上的表现。

| Subset | Avg Quality n Casc. | Avg Quality RelayS2S | Low-Q (%) Casc. | Low-Q (%) RelayS2S |
| --- | --- | --- | --- | --- |
| Committed | 1,414 4.83 | 4.79 | 5.5 | 7.1 |
| Fallback | 586 4.36 | 4.38 | 20.3 | 20.1 |
| All | 2,000 4.70 | 4.67 | 9.8 | 10.9 |

表中提交子集 1,414 轮级联均分 4.83，低质量率 5.5%，接力均分 4.79 与低质量率 7.1%，回退子集 586 轮级联均分仅 4.36，低质量率高达 20.3%，接近 4 倍，接力在回退集 4.38 与 20.1%，与级联几乎持平。总量 2,000 轮级联 4.70 与 9.8%，接力 4.67 与 10.9%，残余差距约 1.1 个百分点。需要强调主质量指标仍是模型裁判，虽经 3 人小组校验，但未做大规模人工平均意见分或成对比较，也未实测感知响应速度与韵律连续性。

### 前缀长度、中继余量与验证阈值的权衡诊断

#### 中继余量与前缀长度

中继余量定义为前缀音频时长减去慢速路径首块耗时，正值不间断，负值出现可感知停顿。下表完整呈现本地与接口后端在 3 个词、5 个词与 7 个词下的十分位、中位与停顿率，未做裁剪，可直接比较音频缓冲对时延尾部的吸收能力。该表区分本地 7B 与接口大模型两类后端，有助于理解为何默认 5 个词能在多数场景保持不间断。

| Back-end | Prefix len | P10 (s) | Med (s) | Stall (%) |
| --- | --- | --- | --- | --- |
|  | 3 words | 0.23 | 0.57 | 0.5 |
| Qwen2.5-7B | 5 words | 0.84 | 1.45 | 0.0 |
|  | 7 words | 1.46 | 2.15 | 0.0 |
|  | 3 words | -0.19 | 0.21 | 27.5 |
| GPT-4.1 | 5 words | 0.42 | 1.03 | 1.9 |
|  | 7 words | 0.96 | 1.70 | 0.5 |

本地 7B 在 3 个词时中位已达 0.57 秒，停顿仅 0.5%，5 个词与 7 个词中位升至 1.45 秒与 2.15 秒且停顿为 0.0%。接口后端对长度高度敏感，GPT-4.1 在 3 个词时下分位为 -0.19 秒，停顿高达 27.5%，5 个词降至 1.9%，7 个词降至 0.5%。质量最优的门控 3 个词仍因缓冲不足而频繁停顿，因此默认 5 个词是在质量与不间断之间的折中。

#### 验证阈值的工作点

验证器在合成集曲线下面积为 0.94，真实语音为 0.88，真实集坏前缀占比从 4.8% 升至 17.5%。下表完整给出 0.25、0.50 与 0.75 三档阈值下的坏例拦截、好例放行与总体回退率，可据延迟与安全偏好选择工作点，该表未裁剪行列，可逐行核对单调变化。

| Subset | Thr. | Bad reject | Good commit | Fallback |
| --- | --- | --- | --- | --- |
|  | 0.25 | 24.0% | 99.7% | 1.4% |
| Synthetic | 0.50 | 71.2% | 95.0% | 8.1% |
|  | 0.75 | 98.1% | 70.1% | 33.2% |
|  | 0.25 | 30.9% | 98.8% | 6.4% |
| Real | 0.50 | 78.3% | 81.1% | 29.3% |
|  | 0.75 | 98.6% | 27.6% | 76.9% |

默认阈值 0.50 在合成集拦截 71.2% 坏例并放行 95.0% 好例，回退 8.1%，在真实集拦截 78.3% 并放行 81.1%，回退升至 29.3%。0.25 阈值几乎全部提交，合成回退仅 1.4% 但坏例拦截仅 24.0%，0.75 阈值合成拦截 98.1% 与真实拦截 98.6%，但真实集回退高达 76.9%，合成回退 33.2%，覆盖大幅丢失。无门控时低质量率随长度上升 5.7 个百分点，有门控时稳定在 1.1 个百分点带内，保护幅度从 1.1 扩大到 3.4 与 6.1 个百分点。这种单调权衡说明阈值是延迟节省与安全之间的显式旋钮，0.50 是兼顾两者的默认折中。

### 假设边界、部署风险与复现核对

#### 尾部来源与控制能力边界

尾部延迟仍由回退主导，真实语音回退比例远高于合成对话，因而尾部停留在较高水平，而合成集尾部很低。回退与声学难度相关，回退轮识别错误率为 8.7%，约为提交轮 2.8% 的 3 倍，但过半回退轮转写完全正确，多为罕见名、实体或技术术语导致快速路径起草失败，这意味着仅扩大声学数据难以完全消除尾部，还需提升文本侧对长尾知识的覆盖。

快速路径同时承担实时对话控制，下表完整呈现 4 类事件在正负 1 帧容差下的精确率、召回率与综合值，可判断抢答、保持沉默、停止与插入应答各自的可靠性边界，该表未裁剪行列，可逐行核对强弱分化。

| Event | Precision | Recall | F1 |
| --- | --- | --- | --- |
| Start speaking ([BOS]) | 78.9 | 96.1 | 86.7 |
| Stay silent ([SIL]) | 99.9 | 99.6 | 99.7 |
| Stop speaking ([STP]) | 89.2 | 97.5 | 93.2 |
| Backchannel ([BOC]) | 36.3 | 72.7 | 48.4 |

保持沉默综合值达 99.7%，开始说话召回 96.1% 综合 86.7%，停止说话综合 93.2%，说明核心轮次管理可靠。简短应答召回 72.7% 但精确率仅 36.3%，综合 48.4%，反映何时应答主观性强，作者将其视为辅助行为。需要强调主质量指标仍是模型裁判，虽经 3 人小组校验，但未做大规模人工平均意见分或成对比较，也未实测感知响应速度、交接处韵律连续性与打断自然度，真实集用户侧虽为真人音频但助手侧为合成，不属于自然对话。

#### 语言限定与可复现性

所有数据与评测均为英语，5 个词约对应 2 秒英语语音，中继预算需按语言信息密度与分词方式重新推导。提交集中仅 5.4% 前缀不合适，其中 63.2% 仍被慢速路径修复为可接受答复，不可约代价为 1.98% 双坏轮。由于前缀在慢速推理完成前已被听到，残余错误先被听到后才修正，作者明确警示不得直接用于医疗、法律或心理等安全敏感场景，需领域验证器或更保守阈值。

复现方面，作者仓库当前可用，提供实现代码，训练使用两块加速卡，主干为 Qwen2.5-0.5B，识别采用 Whisper 中型英文经加速实现约 200 ms，合成采用流式云服务按块启动，提示模板与过滤标准见附录。原文把公开的串联版本在 1,000 条单轮合成语音上对比，但作者强调该版本训练分布与目标不同，仅为版本评估而非结构对照，不应解读为架构本身优劣的证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 采样，10 ms 帧移提取 80 维对数梅尔特征，总体 16 倍下采样每 160 ms 输出一帧，首块默认 5 个词约 2 秒音频，流式合成按块增量启动。
- **训练与评测数据**：训练用 194,000 组对话共 2,437 小时，含 104,000 组合成对话 2,133 小时与 90,000 组真实语音两轮对话 304 小时，评测用合成留出 1,000 组对话 2,175 对与真实留出 2,000 组对话 2,000 对，均为英语。
- **算力与训练耗时**：两块 NVIDIA L40S GPU，每块 48 GB 显存，三个阶段各自在 48 小时内收敛，本地延迟在单块 L40S 上实测，接口模型按客户端分发到首块计时。
- **核心超参数与配置**：流式编码器 24 层隐层 1,024 维 16 头，内部 4 倍下采样，两级因果卷积核 5 步幅 2，第二级输出 896 维，主干为 Qwen2.5-0.5B，验证阈值 0.50，前缀默认 5 个词。
- **推理速度与部署开销**：合成集 P90 首块 81 ms，验证器约增加 10 ms，真实集 GPT-4.1 平均 269 ms 而 P90 为 655 ms，本地识别转写约 200 ms，不含轮次检测与合成耗时。
- **开源产物与协议状态**：作者代码仓库当前可用，地址为 <https://github.com/mailong25/relays2s>，包含实现与说明，权重与数据开放状态以仓库页面为准。
- **附录与补充材料要点**：附录给出编码器与验证器细节，转写与裁判一致性校验，阈值扫描，列联分析，轮次控制表现，集成标注与提示模板，以及失效案例与英语限定说明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 7.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1201`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1201/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1201.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1201`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：合成集P90从1006ms降至81ms且平均质量同为4.84分，真实集平均从748ms降至269ms并保留约99%级联质量，跨后端趋势一致。

- 核心优势：3词至7词有无验证器门控直接消融显示无门控低质量率升5.7个百分点，有门控稳定在1.1个百分点带内，保护幅度随长度扩大。

- 核心优势：法官经3人专家面板验证Cohen κ达0.70且运行间Fleiss κ达0.81，质量指标附95%自举百分位置信区间B为5000。

- 主要短板：评价高度自动化，无感知响应性、交接韵律连续性与打断自然度用户研究，亦无语音自然度人工平均意见分听测支撑。

- 主要短板：编码器输出维数卷积核长步长等具体数值未披露，损失权重学习率批量优化器步数调度等关键训练配置缺失较多。

- 主要短板：真实集回退率达29.3%使P90达655ms且全部为英语，5词约2s余量与阈值0.50取舍需为其他语言重推。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
