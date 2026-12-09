---
title: "StreamUni: Achieving Streaming Speech Translation with a Unified Large Speech-Language Model"
date: 2026-11-30
draft: false
description: "针对流式语音翻译需同时决定生成时机与截断时机的难题，StreamUni 以同一语音思维链统一转写、策略与翻译，并以流式与非流式混合训练在句级与文档级评测中取得质量延迟优势，代价是约 400 小时数据依赖与转写质量及长窗口计算开销。"
tags: ["多模态学习", "语音大模型", "流式处理", "语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一大语音语言模型如何同时完成分段决策与翻译"
paper_digest_original_title: "StreamUni: Achieving Streaming Speech Translation with a Unified Large Speech-Language Model"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1859"
paper_digest_workbench_source_sha256: "e664f374cda19403f66313928c2990a81ad10c56e5da4835490d52593f7e2a2e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1859/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1859.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对流式语音翻译需同时决定生成时机与截断时机的难题，StreamUni 以同一语音思维链统一转写、策略与翻译，并以流式与非流式混合训练在句级与文档级评测中取得质量延迟优势，代价是约 400 小时数据依赖与转写质量及长窗口计算开销。"
paper_digest_reader_sections: [{"heading":"流式翻译为何同时需要生成时机与截断时机","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"StreamUni 如何用同一语音思维链统合三项子任务","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"转写队列如何同时驱动截断判断与生成数量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流式思维链训练如何用少量截断数据补齐低延迟能力","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果在句级与文档级评测中呈现的质量延迟曲线","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与诊断如何证明混合数据与语义截断的必要性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)","University of Chinese Academy of Sciences, Beijing, China"],"name":"Shoutao Guo"},{"affiliations":["Li Auto"],"name":"Xiang Li"},{"affiliations":["Li Auto"],"name":"Mengge Liu"},{"affiliations":["Li Auto"],"name":"Chen Wei"},{"affiliations":["Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)","Key Laboratory of AI Safety, Chinese Academy of Sciences","University of Chinese Academy of Sciences, Beijing, China"],"name":"Yang Feng"}]
paper_digest_abstract_sha256: "8d4a9542bbf2062c70f20f6799721a4caf71625ee0d987cc028e247783591c82"
paper_digest_sidecars: {"citation.bib":{"sha256":"40bae15abfeb90da0fa52c0b099a606f0ad64f85bb4c53b2b020037826cc21d2","url":"/audio-research-portal/client/papers/2026-11-30/conference-9de49e0cd831d92ff93a52a5/citation.bib"},"citation.json":{"sha256":"b62e69d52ff36fcb2af12516c0edc08cf64f9e0ca219f794a4bb7f0694330317","url":"/audio-research-portal/client/papers/2026-11-30/conference-9de49e0cd831d92ff93a52a5/citation.json"},"citation.ris":{"sha256":"b6ca8a1b1223ad86053179ff0afa833306ead3334677637dbdc77a3a441edd63","url":"/audio-research-portal/client/papers/2026-11-30/conference-9de49e0cd831d92ff93a52a5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"75c86c7786a384ab1f28c305ad442caf87d687c384797522c5caaed7b2a913d1","url":"/audio-research-portal/client/papers/2026-11-30/conference-9de49e0cd831d92ff93a52a5/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1859"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1859"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1859"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1859/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1859.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1816a9e07d84415c668ecd1ad3c23ebdc1f248b1ed31b1b48ea30638899e7849"
paper_digest_api_reader_plan_sha256: "e32af92a471ece143305c49784e74bd17cb5d277938a46db39c4d4cf3d81b8b3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "29ef52d4af40d2caf98e7b47e19162e4e2d572a20f3575fd372d1dac74f9e8c4"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1bfda6a88826001c2d2be2a0b3c5aeacf2bcf565981e60409eb2ac4575b404da"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d8dcfb51b0d111adfe5d3634f831c6063857f39dfd8c7d023f6a2830baf5cb44"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6a7d93d6966af31c8edf05af156fa4798244458666ad74e0fbb238efa634fd90"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 统一大语音语言模型如何同时完成分段决策与翻译

> 英文题目：*StreamUni: Achieving Streaming Speech Translation with a Unified Large Speech-Language Model*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1859`
> DOI：`10.18653/v1/2026.emnlp-main.1859`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1859/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1859.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Shoutao Guo：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)；University of Chinese Academy of Sciences, Beijing, China
- Xiang Li：Li Auto
- Mengge Liu：Li Auto
- Chen Wei：Li Auto
- Yang Feng：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)；Key Laboratory of AI Safety, Chinese Academy of Sciences；University of Chinese Academy of Sciences, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 流式语音翻译以连续到达的语音块序列为输入，以目标语言词序列为输出，需在接收过程中同时决定生成时机与历史截断策略。现有同声语音翻译多限于语音活动检测切分的短句，需依赖上游切分模型预设上下文，截断片段约束了策略判断与翻译生成。小规模变换器架构表征不足，而近期大语音语言模型微调专用策略数据会损伤原有生成能力，截断则依赖复杂轨迹构造与滑窗，成本高且难迁移至新基座。根本困难在于语音输入稠密多变且跨语言生成需等待上下文，而超长流持续累积历史会造成信息过载与推理开销。

**核心思路与方法架构：** 与最接近的微调策略基线相比，StreamUni 保留统一大语音语言模型自回归生成主体，增量在于引入语音思维链分阶段输出转写再翻译，并复用中间转写同时完成切分、生成与翻译。沿单条流举例，设上次截断位置为 a_m，当前时刻为 n，模型将 s_{a_m+1:n} 经音频编码器转为语音嵌入，按指令先生成实时转写 x(n)，再与历史转写队列比较决定是否截断。若触发截断则绕过生成策略，直接补全该段完整翻译并清空队列，否则按允许词数 O = C - k - (i-1-b_m) 使译文滞后转写 k 个词，再基于转写与已输出译文续写 O 个词，其中 C 为转写词数，k 为延迟超参，i-1 为已输出位置，b_m 为翻译截断点。为增强低时延多阶段能力，训练从完整三元组均匀采样部分语音并要求预测完整翻译，与非流式数据混合微调。推理按语言采用 320 ms 或 640 ms 分块与 k 取 1 至 9 控制时延，超 30 秒未触发则强制截断。

**关键实验与核心代价：** 主评测覆盖 MuST-C 英译德与英译西文档级流式任务及 CoVoST2 英译中与法译英句子级同声任务，以平均滞后 (AL)、长度自适应平均滞后 (LAAL) 与流式版本 StreamLAAL 为时延，以 SacreBLEU 与 COMET 为质量，原文未提供人工听测或人工翻译评价。自建低时延语音思维链评测显示，流式加非流式联合训练的词错率 (WER) 20.74 低于仅非流式训练的 27.83 与未微调基线的 31.62，SacreBLEU 35.22 高于 33.60 与 33.34。文档级仅截断比较中，英译德模型截断的 COMET 83.42 高于官方标注截断的 82.45，但 SacreBLEU 31.59 低于 32.51，英译西亦呈现 COMET 更高而 SacreBLEU 略低，属质量口径差异而非一致超越。RealSI 英译中全句翻译中，思维链翻译 25.23 高于直接翻译 22.08。代价方面，在 GeForce RTX 3090 上计算感知 StreamLAAL 约 3 秒，非计算感知约 2 秒，未采用推理优化框架，消融表明仅增加流式数据量不提升性能，必须与非流式混合以避免过翻译。

**适用边界与深读导览：** 结论成立于 TED 演讲与朗读类语料、4 个测评方向与约 400 小时训练量及 Phi-4-Multimodal 基座，未覆盖数小时会议、多说话人重叠、强噪声与未见语种，也未报告统计显著性。跨基座验证仅在 MuST-C 英译德句子级给出有限 operating 点，低时延参考由 WhisperX 与 DeepSeek-V3-0324 生成而非人工参考。欲深究截断双规则与生成滞后公式的推导与取舍，可查阅方法概述和架构，欲核对混合数据配比、截断时长统计与计算感知时延的完整对照，可查阅实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 流式翻译为何同时需要生成时机与截断时机

流式语音翻译面向国际会议与实时字幕等场景，要求在源语音持续到达时边听边译。与等待整句结束再输出的离线翻译不同，流式系统必须在质量与延迟之间折中。为此需要生成策略决定每个译词的输出时机。同时语音流常长达数十分钟到数小时，若保留全部历史会加重计算并干扰注意力，因此还需要截断策略及时丢弃已处理的历史语音与译文。

原文把完整语音流记为 \(s\) ，切分为每块约 640 ms 的小段，目标译文记为 \(y\) 。生成策略 \(g\) 记录每个译词生成时已听到的块数，截断策略 \(a\) 与 \(b\) 分别记录源端与目标端分段的结束位置。理想截断要求丢弃的语音已完全翻译，且丢弃的译文恰好对应丢弃的语音，避免漏译已丢弃内容或对剩余语音重复翻译。这两条完整性约束是后续静默与整句规则的设计依据。

已有路线多集中在句级同时翻译。固定策略按固定时长交替读写，不看内容，常带来高延迟或低质量。自适应策略借助 CTC 、集成触发或 Transducer 按文本密度动态决策，但在小规模 Transformer 上仍受限。近期大语音语言模型带来更强理解与生成能力，但固定等待或针对专用策略数据微调会损伤原有生成能力，且难以迁移到更新更强的基座。截断方面多依赖外部语音活性检测切分或构造复杂轨迹数据做滑动窗，数据代价大且易引入级联误差。

要用单一大语音语言模型同时完成三件事，难度集中在实时性与一致性。模型需在语音流中实时检测有效内容以确定生成时机，在语义完整处确定截断时机，并持续输出高质量译文。语音输入连续且跨语言映射复杂，策略学习困难。若误截断会丢失信息，晚截断则堆积计算。StreamUni 的思路是把三项任务折叠到语音思维链的多阶段输出中，用转写一致性同时驱动两种策略，再以少量流式数据补齐低延迟能力。

### StreamUni 如何用同一语音思维链统合三项子任务

与最近的大语音语言模型同时翻译方法相比，StreamUni 保留音频编码器加自回归大语言模型的主干，不再外挂独立切分模型或为策略单独训练预测头。改动在于引入语音思维链指令，要求模型先转写后翻译，用转写阶段的中间结果同时做策略判断。推理块长在 En⇒Zh 方向为 320 ms ，其余 3 个方向为 640 ms ，延迟超参 \(k\) 在 1 、 3 、 5 、 7 、 9 之间调节，超长未截断达 30 秒则强制截断。嵌入维度与采样率等细节原文未披露，此处不做推测。

下图左侧为整体数据走向，中间灰色长条为大语言模型，下方梯形为音频编码器，底部为输入波形与时间轴。右侧上下分别展示截断判断与生成判断，圆点颜色区分语音嵌入、转写词与翻译词。建议先沿左侧箭头理清从波形到翻译的主路径，再看右侧两个分支在何处分叉与汇合，虚线框表示历史队列与当前输出的对应关系。

[![原论文 Figure 1：The framework of StreamUni and illustration of truncation policy and generation policy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-1.png)

*论文图 1：左侧主干与右侧双策略分支走向，橙色转写同时驱动截断与生成判断（原论文 Figure 1）。*

主路径从底部波形出发，经音频编码器得到浅蓝色语音嵌入序列，送入大语言模型后先产生橙色转写词，再产生红色翻译词。右侧上半比较不同时刻的实时转写，若连续相同或出现完整句边界则触发截断并清空历史队列。右侧下半比较当前转写词数与已输出译词数，按滞后关系决定本次输出几个词。颜色与箭头共同标示了拆分与汇合位置，虚线框表示队列与翻译段的对应。

#### 一秒示例的张量走向

以 En⇒Zh 的 320 ms 块为例，1 秒语音约对应 3 个块。假设上次截断位置为 \(a_m\) ，当前时刻为 \(n\) ，则输入段为 \(s_{a_m+1:n}\) 。该段经编码器变为语音嵌入，模型先输出实时转写 \(x^{(n)}\) ，其词数记为 \(C\) 。历史转写队列保存从 \(a_m+1\) 到 \(n-1\) 的转写。若触发截断则绕过生成分支，直接补全该段剩余翻译并清空队列，否则进入生成分支计算可输出词数。原文未披露嵌入维度与每块对应的向量数，因此只描述块数与词数的变化。

推理时模型逐块自回归运行，每收到新块更新转写，按需输出零个或多个译词。截断时一次性输出该段完整翻译以保证语义闭合，避免残留未译内容。训练上采用流式思维链与非流式思维链混合，基座选用 Phi-4-Multimodal ，另用 Qwen2.5-Omni 验证可迁移性。这种设计把分段、决策与翻译统一为一次思维链生成，避免了多模型级联带来的误差累积与数据构造负担。

### 转写队列如何同时驱动截断判断与生成数量

截断需满足完整性，不丢弃含未译内容的语音，也不保留已译内容的重复翻译。为此 StreamUni 不看能量，而看转写语义。设上次截断在 \(a_m\) ，当前块为 \(n\) ，模型先由 \(s_{a_m+1:n}\) 得到 \(x^{(n)}\) 。将其与队列中前两时刻的转写比较，若三者完全相同，说明用户处于长时间静默，此时将 \(n\) 作为新截断点并清空队列。这种相同性检查对静音段稳定，对有内容语音则很少误触。

第二条规则处理整句结束。若历史转写中某一时刻 \(l\) 以句末标点收尾，且当前转写已开启新句，则在 \(l\) 处截断，丢弃 \(s_{a_m+1:l}\) 并清空队列后重新累积后续转写。标点包括英文句号、问号、感叹号与分号等。若长时间既无静默也无整句，当已处理时长超过 30 秒则强制截断。确定源端截断后，模型以已输出译文为前缀继续生成，直至输出该截断段的完整翻译，再同步丢弃两侧内容，保持语义对齐。

生成分支只在未截断时刻运行，遵循两原则，无有效输入则不输出，有输入则让翻译滞后源端文本 \(k\) 个词以留足上下文。设转写词数为 \(C\) ，已保留译词数为 \(i-1-b_m\) ，则本次允许输出词数为 \(O = C - k - (i-1-b_m)\) 。当 \(O\) 为零或负则等待，为正则输出对应数量的译词。延迟超参 \(k\) 越大，滞后越多，质量趋稳但延迟上升，原文用 1 、 3 、 5 、 7 、 9 覆盖不同延迟档。

直觉上，转写与已输出译文的词数差反映了听到的有效信息是否已被翻译。若转写增长而译文未跟进，差值变大，模型补译。若转写停滞，差值不变，模型等待，避免在静音处幻觉输出。相比固定等待后逐块输出一词的启发式，这种内容感知方式在语速变化时更稳。相比能量检测切分，语义截断更少切断未译完的长句，这也是后文神经网络评估更高的原因。

### 流式思维链训练如何用少量截断数据补齐低延迟能力

现有大语音语言模型多在完整语音加完整回答的多任务数据上训练，很少见到中途截断的前缀输入。直接用于流式场景时，模型对短前缀的转写与翻译都不稳，尤其低延迟下前缀很短，策略判断易错。为此需要增强多阶段在任意前缀下的生成能力，而不是只为策略单独制造大量标注。

构造方法利用现有的非流式三元组。对完整流 \(s\) 做均匀随机截断得到前缀 \(s_{\le i}\) ，用时间戳对齐工具从完整转写中切出对应前缀转写 \(x^{(i)}\) 。训练要求模型在给定前缀语音与前缀转写条件下预测完整翻译 \(y\) ，同时准确预测前缀转写。损失为负对数似然之和，每次只采样部分前缀以节省计算。要求预测完整翻译而非片段对应部分，是为了让模型感知完整边界，防止见短说短而提前终止。

数据配比经过验证。En⇒Zh 方向用 50 小时流式思维链加 50 小时非流式思维链数据，其余 En⇒De 、 En⇒Es 、 Fr⇒En 3 个方向各用 100 小时非流式思维链数据，总量约 400 小时。推理指令固定为先转写后翻译并以分隔符区分，En⇒Zh 块长 320 ms ，其余 640 ms 。这种混合既激发流式能力，又保留对完整输入边界的感知，后文消融显示缺少任一部分都会明显掉点。

基座与优化细节以 Phi-4-Multimodal 为主，另用 Qwen2.5-Omni 的思考模块做泛化验证。优化器为 AdamW ，学习率 4e-5 ，批大小 32 ，权重衰减 0.01 ，调度为 WarmupLR ，动量参数为 0.9 与 0.95 ，并行策略为 zero 第二阶段。原文未明确说明冻结音频编码器还是全量微调，也未披露训练步数与硬件数量，此处如实说明缺失，不做推测。评测侧在消费级 GPU 上补充了计算感知延迟。

### 主结果在句级与文档级评测中呈现的质量延迟曲线

#### 评测协议与公平性前提

评测分两层。句级同时翻译用 SimulEval 工具，延迟用平均滞后 (AL) 与长度自适应平均滞后 (LAAL) ，质量用标准化 BLEU 实现 (SacreBLEU) 与神经网络翻译质量评估模型 (COMET) 。文档级流式翻译先用 mWERSegmenter 把长文档译文对齐到句级参考，再计算 StreamLAAL 与 Stream SacreBLEU 。数据集覆盖 MuST-C En⇒De 与 En⇒Es 的文档与句级，TED 演讲平均超 10 分钟，CoVoST2 En⇒Zh 与 Fr⇒En 的句级。块长与 \(k\) 档对齐，因果流式与离线条件区分明确。

#### 句级同时翻译的三组曲线

下图并排展示 3 个句级数据集的质量延迟曲线，横轴为延迟毫秒数，纵轴为 SacreBLEU ，分数向上为优，延迟向右增大。红色星形为本文方法，其他符号为不同基线，图例区分了编码器解码器与大模型路线。建议先看横纵轴方向与图例，再比较同延迟下的上下位置，不要跨越空缺区间直接对比。

[![原论文 Figure 2：Performance of different methods on SimulST task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-2.png)

*论文图 2：三组句级同时翻译质量延迟曲线，红色星形在可比区间内居上（原论文 Figure 2）。*

3 个子图中红色星形曲线在各自可比区间内大多位于最上方，随延迟增大而上升，呈现常规权衡形状。左侧法语到英语子图差距最大，红色从约 600 ms 的 29 分升至 3,200 ms 的 42 分以上。中间德语子图覆盖 900 ms 至 2,400 ms ，右侧西班牙语子图本文方法起点约在 1,690 ms ，更低延迟段仅有其他方法数据点。所有子图均未出现红色被其他曲线反超的例外，但右侧低延迟空缺需如实说明。

#### 文档级流式翻译与计算感知延迟

下图为文档级流式翻译的两组曲线，横轴为 StreamLAAL ，纵轴为 Stream SacreBLEU ，上为德语方向，下为西班牙语方向。红色星形仍为本文方法，橙色与黄色为注意力基线，青色为两种对照。建议关注红色与其他曲线的垂直差距，以及青色曲线的走向是否随延迟单调提升。

[![原论文 Figure 3：StreamST performance of different methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-3.png)

*论文图 3：两组文档级流式翻译质量延迟曲线，红色星形领先而青色对照异常（原论文 Figure 3）。*

德语方向红色曲线从约 1,390 ms 的 22 分以上升至 2,570 ms 的 27 分以上，始终高于橙色与黄色的注意力基线。青色语音活性检测对照呈近水平直线，说明能量切分难以随延迟提升质量。西班牙语方向红色同样领先，青色级联对照延迟高达 2,380 ms 以上但分数不足 22 分，显著落后，体现端到端在延迟与质量上的双重优势。两图纵轴均向上为优，横轴向右延迟增大。

下表对比不同基座在完整输入与流式策略下的表现，用于验证方法对更强基座的跟随性。完整翻译行延迟记为 N/A ，因无需等待。流式行给出不同延迟档下的分数，基座包括 Phi-4-Multimodal 与 Qwen2.5-Omni ，数据集为 MuST-C En⇒De 句级。该表保留了可运行的生成策略，而非仅展示配置，有助于判断基座能力差异。

| Task Base Model | LAAL(↓) | SacreBLEU(↑) |
| --- | --- | --- |
| Phi-4-Multimodal | N/A | 28.55 |
| ST |  |  |
| Qwen2.5-Omni | N/A | 24.21 |
|  | 1112.48 | 22.51 |
| Phi-4-Multimodal |  |  |
|  | 1448.43 | 24.27 |
| SimulST |  |  |
|  | 949.36 | 20.64 |
| Qwen2.5-Omni |  |  |
|  | 1449.83 | 21.80 |

表中完整翻译分数高于流式分数，符合预期。同一任务下 Phi-4-Multimodal 的分数高于 Qwen2.5-Omni ，流式多档中强基座仍保持领先，说明策略效果随基座翻译能力扩展。延迟最低的流式档分数最低，延迟最高的档最接近完整翻译。该表需结合曲线理解权衡，不能单看分数高低选择模型。

下表给出德语文档级在计入真实推理耗时前后的延迟与质量，对应两种延迟档。左列为计算感知 StreamLAAL ，中列为不计计算的 StreamLAAL ，右列为 Stream SacreBLEU 。两行分别对应不同 \(k\) 设置，评测硬件为消费级 GPU 且无推理优化。该表有助于区分算法等待与机器计算带来的延迟，便于工程评估。

| Computation-Aware Stream LAAL (ms) | Stream LAAL (ms) | Stream SacreBLEU |
| --- | --- | --- |
| 3193.94 | 1762.85 | 25.65 |
| 3690.02 | 2223.69 | 26.89 |

计入计算后延迟为 3,193.94 ms 与 3,690.02 ms ，不计计算为 1,762.85 ms 与 2,223.69 ms ，质量分别为 25.65 分与 26.89 分。结果显示计算开销占比显著，优化推理框架与硬件仍有下降空间。该表仅含本文方法两档，基线对比见曲线，不宜据此宣称跨方法最优。

### 消融与诊断如何证明混合数据与语义截断的必要性

#### 策略与训练方式的拆解

下图为 En⇒Zh 句级在不同策略与训练组合下的曲线，横轴为 LAAL ，纵轴为 SacreBLEU 。红色实线为完整方法，蓝色三角为固定等待，另 3 条虚线为不同训练数据变体。建议先区分实线与虚线，再看同延迟下的垂直排序，特别关注低延迟段的差距是否大于高延迟段。

[![原论文 Figure 4：The SimulST performance on En⇒Zh with different policies and training methods: Vanilla (no extra…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d9d3f16726/figure-4.png)

*论文图 4：英到中句级不同策略与训练组合的消融曲线，完整方法居首（原论文 Figure 4）。*

红色完整方法在重叠延迟区间内处于最上方，从约 1,360 ms 的 31 分以上升至约 2,890 ms 的 40 分。绿色虚线未额外训练版本在高延迟接近红色，但在低延迟明显偏低，说明内容感知策略本身已有效，流式训练进一步补齐低延迟。浅蓝虚线仅用非流式数据训练曲线平坦且上限低，桃色片段对应版本反而最差，蓝色固定等待居中。另有配比试验显示，仅用流式数据增至 100 小时或 150 小时并未提升，混合非流式才达最优。

#### 截断语义完整性的文档级验证

下表在关闭生成策略、只保留截断的条件下比较人工标注截断与模型自动截断的文档级质量，德语与西班牙语各两行。左起为方向、截断来源、神经网络评估与标准化 BLEU ，有助于分离截断本身的影响，避免生成策略干扰判断。该设计直接检验语义截断是否保持了完整性，而非比较截断时机的早晚。

| Direction | Truncation | COMET | SacreBLEU |
| --- | --- | --- | --- |
|  | official | 82.45 | 32.51 |
| En⇒De | Model | 83.42 | 31.59 |
|  | official | 80.83 | 35.84 |
| En⇒Es | Model | 82.86 | 34.97 |

两方向模型截断的 SacreBLEU 略低于人工标注，但神经网络评估反超人工标注。这种背离提示基于词面重合的指标与基于语义的指标对长上下文的敏感度不同，较长的历史有助于语义连贯，但可能引入与参考措辞不一致的表达。不能单看一侧指标断言优劣，需结合下表的窗口长度理解。

下表对比两种截断下模型实际处理的平均语音时长与平均参考译文长度，用于解释上表的指标背离。左列为截断来源，中列为平均时长，右列为平均译文长度，数据集为 MuST-C En⇒De 。窗口越长，模型可见上下文越多，但计算负担也越大。

| Settings | Avg Duration | Avg Translation Length |
| --- | --- | --- |
| StreamUni | 9.34 | 27.91 |
| MuST-C | 5.77 | 15.6 |

模型自动截断处理的平均时长为 9.34 秒，对应译文长度 27.91 词，均明显长于官方切分的 5.77 秒与 15.6 词。更长的窗口为翻译提供了更多上下文，这与神经网络评估更高一致，也解释了为何词面指标未同步最高。该发现支持用语义对齐而非固定时长来做截断，但长窗口的计算代价需在部署时权衡。

下表在完整句翻译中比较直接翻译与思维链翻译，数据集为真实场景的 RealSI 英到中。左列为是否经过转写中间步骤，右列为标准化 BLEU 分数。该对比剥离了流式因素，可检验思维链本身对翻译质量的增益，而非策略带来的增益。

| Settings | SacreBLEU |
| --- | --- |
| Direct Trans | 22.08 |
| CoT Trans | 25.23 |

思维链翻译为 25.23 分，直接翻译为 22.08 分，说明先转写后翻译的中间步骤对完整句同样有益，不只服务于流式策略。该结果与低延迟转写词错率下降的趋势相互印证，共同指向多阶段输出的价值。原文未报告方差与人工听测，结论限于自动指标，不宜外推到听感。

### 假设边界、复现前提与工程选型建议

统一框架把转写、截断判断与翻译生成放在同一语音思维链中分工完成。音频编码器先将当前保留段编码为语音嵌入，模型按指令生成实时转写，转写既是截断比较的依据，也是生成计数的依据。截断侧维护历史转写队列并与当前转写比较，长静默或完整句边界满足其一即触发截断并清空队列，否则进入生成侧。生成侧用转写词数减去滞后词数与已保留译文词数得到允许输出词数，保证译文稳定落后于输入，提供上下文后再输出。方法依赖转写质量驱动两种策略，若转写在噪声、多说话人或低资源条件下不稳，截断与生成都会受影响。标点判定依赖句末标点，对无标点或标点不规范的语言需调整。30 秒强制截断为启发式，长句仍可能被切断。时间戳对齐工具的误差会传入训练前缀，低延迟前缀的参考译文由大语言模型生成，本身带有噪声。这些假设边界限制了结论的外推范围。

部署验证尚不完整。计算感知延迟在消费级 GPU（图形处理器）上约 3 秒，不计计算约 2 秒，未使用推理优化框架，峰值显存、吞吐与实时系数原文未披露。评测仅用自动指标，未安排人工听测，方差与置信区间未报告，失效案例未系统分析。多说话人、噪声与数小时稳定性的表现仍待检验，不能直接视为生产可用。

复现前提需如实说明。本次未发现经验证的作者代码、权重或数据公开链接，原文仅说明数据集限学术研究且禁商用。训练数据只描述时长与配比，采样率、特征维度、冻结边界与步数未披露。指令模板、块长、延迟超参数与优化器参数已给出，评估可用 SimulEval 与对齐工具复现，但需自行准备 MuST-C 与 CoVoST2 划分并承担对齐噪声。

工程选型上，若需低延迟可选小 \(k\) 与短块，但接受质量损失。若重质量可选大 \(k\) 与语义截断保留长上下文，但计算随窗口增长。语音活动检测仅适合静音分明的场景，长句易误切。级联方案延迟劣势明显，端到端更优。混合流式与非流式数据是必备，单纯增加流式数据无益。不同语种标点与静默表现不同，阈值与 \(k\) 档需按目标语种验证后确定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：En⇒Zh 推理块长 320 ms ，其余方向 640 ms ，长流超 30 秒强制截断，延迟超参 k 取 1 、 3 、 5 、 7 、 9 ，采样率与特征维度原文未披露
- **训练与评测数据**：MuST-C En⇒De 与 En⇒Es 文档级与句级 TED 演讲，CoVoST2 En⇒Zh 与 Fr⇒En 句级，En⇒Zh 用 50 小时流式思维链加 50 小时非流式思维链，其余三方向各 100 小时非流式思维链，总量约 400 小时
- **算力与训练耗时**：训练用硬件数量与型号原文未披露，计算感知延迟评测在 NVIDIA GeForce RTX 3090 消费级 GPU 上完成，未使用推理优化框架
- **核心超参数与配置**：基座为 Phi-4-Multimodal ，另用 Qwen2.5-Omni 验证泛化，批大小 32 ，学习率 4e-5 ，权重衰减 0.01 ，调度为 WarmupLR ，动量参数 0.9 与 0.95 ，并行策略 zero 第二阶段
- **推理速度与部署开销**：不计计算时文档级延迟约 1,762.85 ms 至 2,223.69 ms ，计入计算约 3,193.94 ms 至 3,690.02 ms ，质量 25.65 分至 30.18 分量级，峰值显存与吞吐原文未披露
- **开源产物与协议状态**：本次未发现经验证的作者代码权重或数据公开链接，原文仅说明数据集限学术研究且禁商用，系统尚不可直接运行
- **附录与补充材料要点**：附录 A 阐释截断完整性与强制阈值，附录 B 给出训练超参与评估流程，附录 C 报告计算感知延迟，附录 D 对比等待策略与混合数据配比，附录 E 说明低延迟评测集构造与真实场景验证

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1859`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1859/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1859.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1859`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：统一语音思维链以同一自回归模型先转写后翻译并复用转写完成截断与生成判断，公式与训练目标自洽可核对。

- 核心优势：流式加非流式联合训练WER20.74与SacreBLEU35.22双列最优且含仅非流式与未微调退化对照的直接消融。

- 核心优势：在GeForce RTX 3090上给出计算感知约3秒与非计算感知约2秒的端到端延迟实测及多基线对照。

- 主要短板：低时延评测转写经WhisperX抽取翻译由DeepSeek生成属伪真值且无统计显著性与人工翻译评价支撑。

- 主要短板：模型截断COMET高于官方但SacreBLEU低0.92与0.87呈度量背离，30秒强制截断等启发式未经人工验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
