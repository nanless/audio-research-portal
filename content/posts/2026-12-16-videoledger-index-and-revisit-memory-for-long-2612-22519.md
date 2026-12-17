---
title: "VideoLedger: Index-and-Revisit Memory for Long-Horizon Video Stream Understanding"
date: 2026-12-16
draft: false
tags: [音视频问答, 检索增强, 音视频, 流式处理]
categories: [论文速递]
description: "VideoLedger 用三十秒片段逐段追加视觉叙述与语音转写形成带时间戳的 Markdown 索引，提问时先查找与定范围阅读、文本不足才回看少量原片，在十个基准上提高准确率并降低每题时延与词元消耗，代价是叙述构建成本与定位后推理失败仍未消除"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.22519"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频流先建文本账本，提问时再回看原片核对"
paper_digest_original_title: "VideoLedger: Index-and-Revisit Memory for Long-Horizon Video Stream Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.22519v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.22519v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.22519v1.pdf"
paper_digest_version_manifest_sha256: "0717134c1c214f83bf07cbb00579d767ea7910f292f2628bfc406c5c410fa3f3"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "VideoLedger 用三十秒片段逐段追加视觉叙述与语音转写形成带时间戳的 Markdown 索引，提问时先查找与定范围阅读、文本不足才回看少量原片，在十个基准上提高准确率并降低每题时延与词元消耗，代价是叙述构建成本与定位后推理失败仍未消除"
paper_digest_reader_sections: [{"heading":"开放视频流没有终点，证据必须在问题出现前保存","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三十秒片段逐段追加为两条文本时间线，提问时沿时间戳回看","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"查找、定范围阅读与回看原片构成四种可执行动作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"固定同一索引更换推理骨干，强骨干在十个基准上收益最大","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"叙述质量、语音线与回看原片的贡献可以逐项拆开","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"基准回放不等于真实长时部署，失败多发生在定位之后","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University, China","CMIC, Shanghai Jiao Tong University, China"],"name":"Yikun Liu"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Haicheng Wang"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Fan Zhang"},{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University, China"],"name":"Zequn Yang"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Yuan Liu"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Zhongyin Zhao"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Le Tian"},{"affiliations":["WeChat AI, Tencent Inc., China"],"name":"Xiao Zhou"},{"affiliations":["CMIC, Shanghai Jiao Tong University, China"],"name":"Jiangchao Yao"},{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University, China"],"name":"Yanfeng Wang"},{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University, China"],"name":"Weidi Xie"}]
paper_digest_abstract_sha256: "20ed12e35b9db2adbdba93c61a20d764cf8823ba7dd681a7ac2d1b4ccd853157"
paper_digest_sidecars: {"citation.bib":{"sha256":"70baba26ac1387ac31d14520e35bcede14d668c9e857688945693d4ff10bf338","url":"/audio-research-portal/client/papers/2026-12-16/2612-22519/citation.bib"},"citation.json":{"sha256":"45b1cc16851eb053fe1dae53269b2f41b51d44632b2895fe2dfe28d7e63f2eff","url":"/audio-research-portal/client/papers/2026-12-16/2612-22519/citation.json"},"citation.ris":{"sha256":"c100bacbc752a32e248e5477b24a39dc6d6921b9f5c410faa2887bff913da6d1","url":"/audio-research-portal/client/papers/2026-12-16/2612-22519/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"01448cbc5a42f0686e23f078ffe97e857f6aed995d42542763d824011a07765e","url":"/audio-research-portal/client/papers/2026-12-16/2612-22519/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4a2086e982afff992b2ea500b4b49ff13c89ff326e95335378b24e4a574bf9ca"
paper_digest_api_reader_plan_sha256: "65423d7772c1e2eb539402052deb6d1a6ac5df2ada0648dea097529d39914dd6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d924e20737f426c1866f86533d5caf73cab3abd44e23c916510c16404a3e100f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c6d9559887e02c73442371ca9c8df3f291548295b738da0e86e5daebb185f0b0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7e8fd10d7bfcc59a3455087cb217ab519a08bd9b2b354d61c615b6fa204e993e"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fb3f2de895174836e1b4260502c7a038376b594b407f6c5ebaa4e2bcdd187623"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长视频流先建文本账本，提问时再回看原片核对

> 英文题目：*[VideoLedger: Index-and-Revisit Memory for Long-Horizon Video Stream Understanding](https://arxiv.org/abs/2612.22519v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.8/10 | 技术严谨 7.3/10 | 实验充分 8.0/10 | 清晰度 7.5/10 | 影响力 7.6/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Yikun Liu：School of Artificial Intelligence, Shanghai Jiao Tong University, China；CMIC, Shanghai Jiao Tong University, China
- Haicheng Wang：WeChat AI, Tencent Inc., China
- Fan Zhang：WeChat AI, Tencent Inc., China
- Zequn Yang：School of Artificial Intelligence, Shanghai Jiao Tong University, China
- Yuan Liu：WeChat AI, Tencent Inc., China
- Zhongyin Zhao：WeChat AI, Tencent Inc., China
- Le Tian：WeChat AI, Tencent Inc., China
- Xiao Zhou：WeChat AI, Tencent Inc., China
- Jiangchao Yao：CMIC, Shanghai Jiao Tong University, China
- Yanfeng Wang：School of Artificial Intelligence, Shanghai Jiao Tong University, China
- Weidi Xie：School of Artificial Intelligence, Shanghai Jiao Tong University, China

## 📌 核心摘要

**问题与瓶颈：** 可穿戴助手与家用机器人面对持续累积的开放视听流，视频按时间到达且无预定终点，未来问题在记录时未知，系统须在问题到达时基于累积历史作答。现有长视频路线多为闭集视频设计，每问重处理累积历史会使代价随长度增长，稀疏均匀采样会漏掉短暂关键事件且无法在多跳推理展开后补充新证据。视觉压缩合并或剪枝词元会丢失后续可能关键的细粒度外观与空间关系，基于嵌入检索器或知识图谱的外部记忆则需维护索引与图结构并占用主动对话上下文。在通用代理框架下，图像帧输入会快速消耗主动上下文，会话压缩又会丢弃早期帧，因而需要将记忆置于主动上下文之外并仅在必要时加载源视频。

**核心思路与方法架构：** VideoLedger 为免训练的索引与回访框架，复用现成大型多模态模型（LMM）完成导航与作答，增量阶段将每段到达的片段转为带时间戳的可读文本索引，问时阶段以普通文件操作导航，仅在文本不足时回访源片段。默认按非重叠 30 秒切分，视觉语言模型生成人物、动作、属性、空间关系与可读屏幕文本的密集叙述，语音识别模型生成对话转写，两者分别追加至视觉与语音 Markdown 时间线，早期记录只读且时间戳直链源视频。提问时 LMM 在 10 轮预算内从 LOOKUP、READ、REVISIT、ANSWER 中选择动作，以 `grep` 做关键词或正则匹配并保留时间戳，以按行阅读恢复命中邻域，仍不足则按时间戳加载源片段验证细节。索引构建仅依赖当前片段而与历史长度无关，查询附带时间戳时限制为该时刻前的前缀以避免未来泄露。默认每 30 秒片段以 1 fps 采样至多 30 帧，每问至多回访 10 个片段即至多 300 帧，直接推理基线则均匀采样 1,024 帧，GPT-5 因输入限制为 50 帧。

**关键实验与核心代价：** 在同主干同运行环境下，LongVideoBench-Long 上 VideoLedger 的 ACC 为 81.9%，高于均匀采样的 77.1%；VideoOdyssey-AV 上为 76.1%，高于均匀采样的 53.8%；月尺度 MM-Lifelong 上为 43.3%，高于均匀采样的 14.1%，且时延与 token 消耗均低于均匀采样。证据消融显示语音时间线在三基准上均有提高，源回访带来最大进一步提高，支持导航与验证互补。在 Gemini-3.1-Pro 推理骨干下比较不同叙述器时，Qwen3.6-27B 叙述相对 Gemini-3.1-Pro 自身叙述仅差 0.4 至 1.4 个百分点。文件检索对照中，VideoLedger 在 LVB-L 与 LVBench 的 ACC 为 74.8 与 76.2，高于 BM25 的 73.2 与 74.7，也高于稠密检索的 73.6 与 75.2，且无需额外嵌入模型。时间定位上 VideoLedger 超过 WorldMM 6.61、4.50 与 7.52 个百分点。代价方面索引构建每 30 秒片段需约 20 秒视觉叙述加 0.33 秒语音转写，仍短于片段时长因而跟上流速，月尺度 4.23 MiB 记忆的 `grep` 总体均值仅 6.40 毫秒。

**适用边界与深读导览：** 上述结论成立的前提是密集叙述与转写保留可定位线索且问题可经关键词锚定与有限回访回答，当意图隐含于文本之外、索引幻觉满足推理而未触发回访、术语失配或跨片段计数靠近边界时仍会失败。实验复演既有基准而非真实长期部署，未覆盖噪声或缺失音视频输入、并发查询、存储增长与系统故障下的鲁棒性与运维成本，论文提及项目页可访问但摘录中未提供可核验网址。值得深读的是基于文件搜索的导航在索引省略与措辞改写下的召回补偿机制，以及准确率与时延权衡在小时至月尺度上的稳定性。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 开放视频流没有终点，证据必须在问题出现前保存

#### 流没有终点，未来问题未知

传统长视频问答假设完整视频已在手边，问题随后到来，系统可以反复处理全部帧。流式场景不同，原文把任意时刻已观察的历史写成 \(S_K\)，其中 \(K\) 为整数步数，\(c_k\) 为第 \(k\) 段到达的视听片段，\(\tau_k=[b_k,e_k]\) 为该片段在流中的起止时间区间，单位为秒，问题 \(q\) 可在任意已观察前缀之后到达，目标是预测答案 \(\hat{y}\)。由于未来问题未知且流没有预设终点，系统必须同时做到增量建索引与问题自适应访问，前者要求每段新片段的更新成本保持恒定，后者要求每次回答只取少量相关历史。

直接均匀采样把有限帧数摊到数小时、数周甚至数月，短暂却决定性的事件可能恰好落在采样点之间，例如冰箱前取食材的一瞬只有几秒。视觉压缩路线合并、剪枝或聚合视觉词元以缩短输入，代价是细粒度身份、属性与空间关系可能被抹去。外部记忆路线把观察组织为片段库、层级、知识图谱或学习得到的记忆，虽能按问题取证，却需要嵌入检索器、图遍历或专用控制器，构建与维护成本随流增长。这三类路线共同的问题是，要么在问题到来前就丢掉细节，要么为保存细节付出过重的组织成本。

![原论文 Figure 1：The motivation of VideoLedger.](/audio-research-portal/images/papers/2612.22519/figure-1-32637b5a899c208d.png)

*论文图 1：均匀采样可能错过关键时刻，复杂图记忆成本高，文本账本可沿时间戳回到源片段核对（原论文 Figure 1）。*

图中顶部胶片条按天排列，第四天片段以橙色边框标为关键时刻，问题询问塔莎最后一次从冰箱取食材的时间，食材一词同样突出显示。左侧两条旧路线中，均匀采样在时间轴上跳过短暂的橙色段并标为错过关键证据，图、层级与潜在表示等复杂记忆则标为复杂且低效，最终只能给出不确定或错误答案。右侧路线先在文本账本中按关键词查找，命中第四天 18:16:01 至 18:16:30 的记录，再沿时间戳回到 3 段原始片段核对，从而得到第四天 18:16 的答案。

#### 旧路线为何在长流上失效

通用智能体框架还有两项现实约束。其一，把抽出的帧持续塞给看图工具会迅速耗尽当前推理上下文，历史越长越难保留原始帧。其二，长会话的上下文压缩会把旧历史浓缩并丢弃早期帧，压缩后若只剩摘要，细节证据难以恢复。两项约束共同指向同一设计：把可检索的文本记忆保存在当前上下文之外，需要时再加载少量原始片段。原文把这一分工概括为证据导航与证据验证分离，文本负责长距离定位，原始片段负责短时核对，二者分工明确，压缩后的会话可重新读回同一份文本账本。

以冰箱食材问题为例，7 天视频中关键时刻位于第四天，均匀采样可能跳过该时刻，复杂图记忆则要先完成实体链接与图构建。VideoLedger 的做法是先用关键词在按时间排列的 Markdown 记忆中查找记录，命中行自带时间戳，再沿时间戳回到对应源片段核对。这一例说明，索引的价值在于保留一条从问题关键词到原始证据的显式路径，路径越短，越容易在多轮追问中改写查询并扩大阅读范围，最终回答的时间直接来自命中行的起止时刻。

### 三十秒片段逐段追加为两条文本时间线，提问时沿时间戳回看

#### 流入端：每段新视频只生成两行文本记录

以第二天 12:48:30 至 12:49:00 的 30 秒片段为例，流入端先把该片段送入视觉叙述生成器与自动语音识别器。视觉分支输出一行带起止时间的文字，描述谁在何处做了什么、物体属性与空间关系；语音分支输出同一时间区间内的转写，标明说话人轮次，也就是谁在何时说出哪句话。两行文本按时间顺序追加到各自的 Markdown 文件，已有行保持原样。问题到达时，推理模型先在文件中查找关键词，再按需读取命中行附近的上下文，最后才加载时间戳对应的原始 30 秒片段，已建索引的历史保持不变并直接复用。

视觉叙述与语音转写互补。视觉记录由视觉语言模型生成，提示要求覆盖动作、属性、实体、空间关系、场景背景、互动与屏幕可读文字，并避免编造身份、意图与关系。语音记录来自发布方提供的字幕文件，或在缺失时由 Qwen3-ASR-1.7B 转写，保留对白与旁白。有些信息只能从声音获得，例如画外说话内容；有些信息只能从画面获得，例如人物身份与手持物品。两条时间线独立保存、独立查找，推理模型可先查视觉线，也可先查语音线，再切换到另一条线补证，互补关系在消融中可单独测出。

![原论文 Figure 2：Overview of VideoLedger.](/audio-research-portal/images/papers/2612.22519/figure-2-ad372d7ce3a83fd2.png)

*论文图 2：左侧将新片段转为视觉叙述与语音转写并追加到带时间戳的文本时间线，右侧智能体查找与范围阅读后按需回看源片段并回答问题（原论文 Figure 2）。*

图中左侧的构建过程对应一次追加运算：新片段 \(c_k\) 只生成视觉记录 \(h_k^{vis}\) 与语音记录 \(h_k^{sp}\) 两行，再按时间区间 \(\tau_k\) 有序拼接到各自时间线末尾，旧行保持不变。右侧智能体先执行查找定位候选行，再按行范围读取邻近上下文；若两条时间线的文字仍不足以确认人物身份或动作细节，下一步才按命中时间戳回看源片段，证据足够时直接回答并省去原始画面加载。界面示例中，查找命中客厅化妆相关行后，因身份仍不明确而回看对应片段，确认后才作答，显示文本导航与源片段核验的分工。

#### 追加规则：旧记录保持原样，错误只影响当前行

原文用 \(z\in\{vis,sp\}\) 表示模态类型，\(h_k^z\) 表示第 \(k\) 段在该模态下生成的文本记录，\(M_k^z\) 表示截至第 \(k\) 段的对应时间线。更新式为 \(M_k^z=M_{k-1}^z\parallel[(\tau_k,h_k^z)]\)，其中 \(\parallel\) 表示有序拼接，\(\tau_k\) 仍是时间区间。这一写法直观说明新行只依赖当前片段 \(c_k\)，已建记录保持原样。索引噪声因此局限在单行内部，循环合并或迭代改写可能跨步累积误差，此处每行独立生成，误差范围限于单行；每段处理成本保持恒定，才能跟上实时到达速度，当前片段尚未建完时也可先用已完成的前序时间线作答。

每行以起止时间戳开头，后接 3 条短横线再接文本记录，时间戳既是排序依据，也是回到源片段的地址。默认以不重叠的 30 秒为一段，即 \(e_k-b_k=\Delta\) 且 \(\Delta=30\) 秒，原文同时说明该长度只是默认设置，框架同样支持按场景变化或事件边界切分。提问时若文本证据已足够，模型直接回答；若缺少身份、属性、空间关系、短动作或可读文字等细节，则按命中时间戳回看源片段。回看时每段 30 秒片段按每秒一帧采样，最多 30 帧，每题最多回看 10 段，合计 \(\leq 300\) 帧，远少于直接推理的均匀采样帧数。

### 查找、定范围阅读与回看原片构成四种可执行动作

#### 查找只返回命中行，定范围阅读补回上下文

给定问题 \(q\) 与上一轮结束时的交互历史 \(E^{(r-1)}\)，推理模型每轮选择一种动作 \(a^{(r)}\in\{LOOKUP,READ,REVISIT,ANSWER\}\)，其中 \(r\) 为整数轮次。查找动作由可执行的文本搜索操作实现，查询可包含一个或多个关键词或正则模式，数量由模型根据问题与已积累证据动态决定。系统从选定时间线返回所有命中记录及其时间戳，输出为候选行集合并保留原文措辞，人名、数字与短线索保持完整形态，空命中明确提示模型改写查询。

命中行可能缺少事件上下文，定范围阅读用行范围指定要读的局部窗口，系统返回对应时间线中该范围的文本。范围可以是单条命中行、局部时间窗或更宽的行区间。这一动作的作用是补回邻近记录，例如命中行只写某人回到客厅，邻近行才交代此前对话与随后动作。阅读范围由模型按需扩大，只读取所需行范围，上下文保持精简；每轮返回的观察会追加到交互历史，供下一轮改写关键词、切换时间线或决定是否回看。查找解决去哪里找，定范围阅读解决命中行周围发生了什么，两步分工明确且都只消耗文本词元。

#### 回看只加载少量原始片段，回答在证据足够时终止

当文本记录不足以分辨细节时，模型选出候选时间区间集合并调用回看动作，系统返回对应原始片段。回看的输入是时间戳，输出是可直接观看的原始片段，原始视觉证据直接进入推理，模型据此核对人物身份、物体属性、空间关系、短动作与画面文字。实现上单次视觉记忆调用最多请求 5 段，每题累计最多 10 段；若问题带有查询时间戳，时间线与源片段访问都只限于该时刻之前的已观察前缀，避免使用未来信息。回看定位为验证动作，文本已足够时直接回答，帧预算与时延保持节省。

本方法属于无训练框架，全部模型参数保持冻结。视觉叙述可由 Gemini-3.1-Pro 或 Qwen3.6-27B 生成，语音转写可由 Qwen3-ASR-1.7B 完成，提问时的查找、阅读、回看与回答由现成的 Qwen3.6-27B、GPT-5 或 Gemini-3.1-Pro 担任推理骨干，全部冻结使用。默认每题最多 10 轮工具交互，EgoLifeQA、LongVideoBench-Long 与 EgoMemReason 提高到 15 轮；达到上限仍未回答时，原文再发出一次无工具请求，要求模型用已收集证据给出最佳答案。索引构建中每段 30 秒视觉叙述约需 20 秒，语音转写约需 0.33 秒，处理时长与视频时长之比为 0.67，视觉叙述是主要成本，语音转写几乎可忽略。

### 固定同一索引更换推理骨干，强骨干在十个基准上收益最大

#### 评测协议：同一份记忆、同一回看预算，只换推理模型

评测覆盖十个长视频问答基准，包括周尺度第一人称视频 EgoLifeQA、Ego-R1 与 EgoMemReason，月尺度多模态历史 MM-Lifelong，机器人场景 M3-Bench-Robot，以及五个小时尺度基准 VideoMME-Long、LongVideoBench-Long、ScaleLong、VideoOdyssey 与 LVBench。选择题用选项标签精确匹配计分，开放式问题由 GPT-5 以温度 0 担任二值判分器。所有推理骨干共享同一份已构建记忆，超长基准优先复用 WorldMM 与 MAGIC-Video 发布的片段级视觉叙述，缺失时用 Gemini-3.1-Pro 生成；直接推理基线则对每段完整视频均匀采样 1,024 帧，GPT-5 因输入限制只用 50 帧。固定索引使行间差异对应推理能力，记忆构建保持一致。

在主结果中，VideoLedger 与 Gemini-3.1-Pro 组合在 EgoLifeQA 为 79.6%、Ego-R1 为 81.7%、EgoMemReason 为 49.0%、MM-Life 为 43.3%、M3-R 为 63.1%、VMME-L 为 87.7%、LVB-L 为 81.9%、ScaleL 为 75.2%、VO-V 为 82.3%、VO-AV 为 76.1%、LVBench 为 83.4%。同一骨干直接推理的对应数值依次为 46.6%、60.3%、45.2%、14.1%、31.6%、82.4%、77.1%、73.7%、72.7%、53.8% 与 79.2%。与已列记忆方法相比，该组合在上述各列均高于表中其他行，例如 EgoLifeQA 高于 MERIT 的 71.2%，MM-Life 高于 MAGIC-Video 的 24.5%。更换为 Qwen3.6-27B 或 GPT-5 后数值下降，但仍高于各自直接推理，说明收益覆盖多个骨干。

#### 时间定位与每题成本

时间定位用平均时间交并比衡量，数值越高表示预测区间与标注证据区间重叠越多。原文把最后一轮检索或回看的时间区间合并取并集作为预测证据，VideoLedger 在 EgoLifeQA、EgoR1 与 LVBench 上分别为 16.70%、13.67% 与 17.09%，高于 WorldMM 的 10.09%、9.17% 与 9.57%。效率比较在同一推理骨干与运行环境下进行，时延包含问题依赖的全部操作，一次性流式建索引单独计算，建好的记录可跨问题复用。下表给出三个基准的准确率、平均与中位时延及每题词元消耗，时延单位为秒，词元以 K 为单位报告。

| Bench. | Method | Acc. | Mean | Med. | Tokens |
| --- | --- | --- | --- | --- | --- |
| LVB-L | Uniform | 77.1 | 84.9s | 56.8s | 69K |
| LVB-L | VideoLedger | 81.9 | 65.9s | 36.0s | 14K |
| VO-AV | Uniform | 53.8 | 109.7s | 80.6s | 75K |
| VO-AV | VideoLedger | 76.1 | 65.2s | 43.2s | 27K |
| MM-Life | Uniform | 14.1 | 171.0s | 125.1s | 72K |
| MM-Life | VideoLedger | 43.3 | 89.9s | 73.7s | 55K |

表中 LVB-L 上 VideoLedger 的准确率为 81.9%，平均时延 65.9s、中位时延 36.0s、词元 14K，均匀采样对应为 77.1%、84.9s、56.8s 与 69K；VO-AV 上准确率由 53.8% 升至 76.1%，词元由 75K 降至 27K；MM-Life 上准确率由 14.1% 升至 43.3%，平均时延由 171.0s 降至 89.9s。原文另报每题平均只回看 LVB-L 的 2.39 段与 MM-Life 的 1.93 段，约 72 帧与 58 帧。即使给未完成片段补记一整次 20 秒叙述成本，MM-Life 的平均与中位时延为 109.9s 与 93.7s，仍低于均匀采样的 171.0s 与 125.1s。成本上 LVB-L 每题约由 0.1469 美元降至 0.0936 美元，减少 36.3%。

### 叙述质量、语音线与回看原片的贡献可以逐项拆开

#### 叙述质量与证据来源

叙述模型消融把记忆构建者与推理骨干拆开，在 LVBench、VO-AV 与 VideoMME-L 三个基准上比较。下表第一组推理模型为 Qwen3.6-27B，第二组为 Gemini-3.1-Pro，每组分别用 Qwen3.6-27B 与 Gemini-3.1-Pro 生成视觉叙述。所有数值均为准确率，单位为 %。这一设计能隔离叙述质量的影响，因为推理骨干、记忆结构与回看预算保持不变，只有每行文字记录的生成者改变，行间差值对应记录质量，推理能力保持一致。

| Visual Captioner | LVBench | VO-AV | VideoMME-L |
| --- | --- | --- | --- |
| Reasoning Model: Qwen3.6-27B |  |  |  |
| Qwen3.6-27B | 73.0 | 55.7 | 80.6 |
| Gemini-3.1-Pro | 76.2 | 61.3 | 81.6 |
| Reasoning Model: Gemini-3.1-Pro |  |  |  |
| Qwen3.6-27B | 82.7 | 74.7 | 87.3 |
| Gemini-3.1-Pro | 83.4 | 76.1 | 87.7 |

推理骨干为 Qwen3.6-27B 时，用 Gemini-3.1-Pro 叙述得到 76.2%、61.3% 与 81.6%，用 Qwen3.6-27B 自行叙述得到 73.0%、55.7% 与 80.6%，后者仍比直接推理高 17.0 至 23.9 个百分点。推理骨干为 Gemini-3.1-Pro 时，两组叙述的差距缩小到 0.4 至 1.4 个百分点，例如 LVBench 为 83.4% 对 82.7%，VO-AV 为 76.1% 对 74.7%。结论是更强叙述模型带来更好记忆，弱叙述下方法仍保持增益，强推理骨干可部分弥补记录粗糙；代价是叙述模型越强，每段构建成本越高。

证据来源消融在 LVB-L、VO-AV 与 MM-Life 上逐层加入语音线与源片段回看。下表三行依次为只有视觉时间线、再加语音时间线、再加时间戳引导的源片段回看，数值均为准确率。三行共用同一视觉叙述与同一推理设置，新增因素只有语音记录与原始片段访问，行间差值分别对应语音与回看两类新增证据。

| Memory | LVB-L | VO-AV | MM-Life |
| --- | --- | --- | --- |
| Visual Timeline | 75.0 | 71.5 | 34.5 |
| + Speech Timeline | 75.9 | 73.5 | 38.2 |
| + Source Revisit | 81.9 | 76.1 | 43.3 |

加入语音线后，LVB-L 由 75.0% 升至 75.9%，VO-AV 由 71.5% 升至 73.5%，MM-Life 由 34.5% 升至 38.2%，说明对白信息需要语音线补充，画面记录覆盖范围有限。再允许回看源片段后，三者进一步升至 81.9%、76.1% 与 43.3%，其中 MM-Life 单步增加 5.1 个百分点，LVB-L 增加 6.0 个百分点。完整配置在三列均为最高，该比较限于消融表三行范围。结果显示文本导航与视觉核对互补，完整增益来自两部分组合，该消融未单独设置只回看路径。

#### 检索方式、缺失鲁棒性与编辑扩展

检索策略受控比较在同一多轮记忆设置下进行，全部变体使用 Qwen3.6-27B 作为推理骨干，共享相同记忆、源片段回看权限与交互轮次预算。下表比较 BM25、稠密检索与 VideoLedger 3 种查找方式，指标为 LVB-L 与 LVBench 的准确率，是否需要额外嵌入模型单独成列。稠密检索使用 Qwen3-VL-Embedding-8B，VideoLedger 与 BM25 的额外嵌入模型需求均为否，该表同时比较精度与部署依赖，骨干保持一致，行间差异对应查找方式。

| Method | Extra embedding model | LVB-L | LVBench |
| --- | --- | --- | --- |
| BM25 | ✗ | 73.2 | 74.7 |
| Dense retrieval | ✓ | 73.6 | 75.2 |
| VideoLedger | ✗ | 74.8 | 76.2 |

LVB-L 上 VideoLedger 为 74.8%，高于稠密检索的 73.6% 与 BM25 的 73.2%；LVBench 上为 76.2%，高于稠密检索的 75.2% 与 BM25 的 74.7%。对稠密检索的差值为 1.0 至 1.2 个百分点，对 BM25 的差值为 1.5 至 1.6 个百分点。原文解释称片段级稠密嵌入可能把人名、数字与短线索稀释在多事件记录中，并检出语义相近的干扰项，而正则查找能精确命中锚点，空命中还能促使模型改写同义词并扩大阅读范围。这一解释属于机制推测，表格本身支持精度与额外嵌入模型需求两项结论，跨轮改写能力需结合定性轨迹另行判断。

索引缺失鲁棒性实验在 LVBench 的 100 个随机问题上删除答案细节或再删除约 50% 定位线索。证据访问率在两种删除下仍为 94.2% 与 89.3%，说明多轮查找与定范围阅读能从残余线索定位。原文完整精度在只有文本时为 84.0%，加入回看升至 87.0%，增益 3.0 个百分点；删去答案细节后文本精度降至 65.0%，回看恢复到 84.0%，增益 19.0 个百分点；再删约 50% 线索后由 66.0% 升至 80.0%，增益 14.0 个百分点。片段时长与轮次敏感性同样稳定，VideoMME-L 在 10 秒、30 秒、60 秒片段下为 87.2%、87.7%、87.2%，轮次上限 5、10、15 时为 87.9%、87.7%、87.2%，因此默认 30 秒与 10 轮是稳健选择，测试范围内表现稳定。

视频编辑扩展在 AgenticVBench 的 100 项任务上进行，平均分范围为 [0, 100]，数值越高越好。下表比较无记忆基线与加入编辑导向记录后的得分，差值列为两者之差。编辑记录除视觉叙述与语音转写外，还加入镜头构图、镜头运动、主体运动、事件与对齐语音，评测使用 Qwen3.8-27B 在 Claude Code 中执行，并由 DeepSeek 按帧、转写与声学证据评判量表项，任务数与评分规则在两种设置间保持一致。

| Benchmark | Baseline | + Memory | ∆ |
| --- | --- | --- | --- |
| AgenticVBench | 32.84 | 35.45 | +2.61 |

加入记忆后平均分由 32.84 升至 35.45，增加 2.61 分。原文特别指出，多步编辑执行触发上下文压缩并丢弃早期帧观察后，智能体仍可重新查询持久的 Markdown 时间线，恢复镜头边界与视觉线索。这一结果说明同一查找、阅读与回看接口可迁移到编辑任务，分数为 35.45，真实后期制作仍需更高分数验证。持久文本索引在压缩后仍可被重新访问，编辑任务表现仍受推理骨干与评判规则影响。

### 基准回放不等于真实长时部署，失败多发生在定位之后

#### 四类失败说明找对区间仍可能答错

误差分析归纳四类主要失败。第一类是隐含意图缺少文本记录，例如拒绝一起看电视的表面理由是照看狗，真实目的却要结合随后离场才能推断，模型选择了显式借口。第二类是索引条目幻觉，错误记录恰好满足推理模型需求，因而没有触发回看核对。第三类是词汇不匹配，记录用语与选项用语字面不一致，事件已定位却因措辞差异被拒绝。第四类是跨片段边界计数错误，邻近片段的事件被重复或遗漏。补充材料中的计数案例把墙上刀具数成 9 把，正确答案为 8 把，偏差来自多计一把非刀具或重复计数重叠物品，这类错误发生在证据已找到之后的枚举环节。

时间定位指标衡量预测区间与标注证据的重叠，词汇匹配、意图推断与计数发生在定位之后，定位结果还需经过推理核对。原文提出的后续方向包括意图感知索引、不确定性校准的核对触发、语义查询扩展与显式事件跟踪，这些方向对应上述失败环节。文本精度与回看精度之差反映触发样本上的增益，回看在模型判断文本不足时触发，触发样本与未触发样本难度不同。平均时延单独计算一次性建索引成本，真实部署频繁新建流时，叙述成本需计入总账，每题时延之外还需核算建索引开销。

#### 复现时要分清代码、权重与可运行系统三件事

复现的关键前提包括 30 秒切分、两条时间线的提示词、工具接口与轮次预算。补充材料给出视觉叙述系统提示、智能体系统提示与开放式答案判分提示，并说明文本搜索工具默认超时 60 秒、输出最多截断到 2,000 行或 100 KB，分页阅读工具按行号返回范围，视觉记忆单次最多 5 段、每题累计最多 10 段。智能体采样温度为 0.7，每次调用最多生成 65,536 个词元，实验至少重复三次并报告中位数；Qwen 系列在估算上下文超过 28,000 个词元时压缩旧交互到最多 2,048 个词元，同时保留原问题与最近约 12,000 个词元。按月尺度 4.23 MiB 记忆测试，全文件扫描平均 6.40 ms，该数值在内存文件系统预热后测得，工具传输与界面渲染另行计算。

部署边界同样明确。原文实验采用回放已有基准的方式，长时真实运行仍待评测，噪声或缺失的视听输入、并发问题、持续增长的存储需求与系统故障仍待评测。代码、模型或数据是否已公开可用尚无法确认，复现者需自行准备视觉叙述模型、语音识别模型与推理骨干，并按补充材料重建只读工作目录与工具。选型时应先用同一索引比较只读文本与允许回看两种设置，记录每题回看段数、时延与词元消耗，再决定是否值得为细粒度核对付出原始片段加载成本；若任务主要是对白问答，语音线收益可能优先于视觉回看。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：默认不重叠三十秒片段，视觉叙述与语音转写各一行，回看时每秒采样一帧、每段最多三十帧，原文未披露音频采样率单位千赫兹数值与声道数
- **训练与评测数据**：无模型训练阶段，评测覆盖十个长视频问答基准，时长包括七天、十四天、零点五七小时至一点八二小时等，语音线优先用发布字幕，缺失时用 Qwen3-ASR-1.7B 转写，视觉叙述优先复用 WorldMM 与 MAGIC-Video 发布记录，缺失时用 Gemini-3.1-Pro 生成
- **算力与训练耗时**：原文未披露 GPU 型号与数量，Qwen3.6-27B 用 vLLM 本地部署并经兼容接口调用，GPT-5 与 Gemini-3.1-Pro 经服务调用，每项实验至少重复三次并报告中位数
- **核心超参数与配置**：片段长度三十秒，回看每秒一帧且每题最多十段、合计小于等于三百帧，默认最多十轮交互，部分基准十五轮，智能体温度零点七、每次最多生成六十五千五百三十六个词元，判分温度为零，上下文超过二十八千个词元时压缩旧交互
- **推理速度与部署开销**：每段三十秒视觉叙述约二十秒，语音转写约零点三三秒，处理时长比零点六七，月尺度四点二三 MiB 记忆的 grep 平均六点四零毫秒，LVB-L 每题成本约由零点一四六九美元降至零点零九三六美元
- **开源产物与协议状态**：原文提及项目页，但未给出代码、权重与数据可直接下载并运行的完整说明，复现者需自行准备叙述模型、语音识别模型与推理骨干并重建工具接口
- **附录与补充材料要点**：附录给出视觉叙述提示词、智能体提示词、开放式答案判分提示、三种工具定义、推断配置与上下文管理，并列出相关工作对比、定性案例、失败案例与局限说明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.22519v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同主干三基准准确率 81.9%、76.1%、43.3% 高于均匀采样 77.1%、53.8%、14.1% 且时延与 token 更低。

- 核心优势：直接消融显示加入语音时间线三基准均提升，加入源回访进一步带来最大增益，支持导航与验证互补。

- 核心优势：免训练追加文本索引仅依赖当前片段并以时间戳因果前缀防未来泄露，问时仅选择性回访源片段。

- 主要短板：实验为既有基准回放而非真实长期部署，未评估噪声或缺失输入、并发查询、存储增长与系统故障。

- 主要短板：GPT-5 均匀采样基线剔除安全拦截样本导致分母不可比，且闭源叙述与评判依赖影响复现比较。

- 主要短板：grep 精确匹配对措辞改写敏感，隐含意图、索引幻觉未触发回访及跨片段计数错误仍为明确失败模式。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
