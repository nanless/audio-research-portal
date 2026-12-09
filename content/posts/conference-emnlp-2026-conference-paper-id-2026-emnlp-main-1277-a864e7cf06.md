---
title: "EgoVoice: Proactive Spoken Assistance from Egocentric Multimodal Streams"
date: 2026-11-30
draft: false
description: "针对连续第一视角流中何时开口与说什么的联合问题，EgoVoice 用分离重合成构建时间对齐监督并经两阶段微调，在 170 个会话上改善时机与内容相关性，代价是内容小幅回落与离线评测边界。"
tags: ["基准测试", "数据集", "偏好优化", "SFT", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "第一视角主动语音协助何时说与说什么"
paper_digest_original_title: "EgoVoice: Proactive Spoken Assistance from Egocentric Multimodal Streams"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1277"
paper_digest_workbench_source_sha256: "b44c54e2a645b57aa2606a2b1669cac9b54f478f265a5b48e12ff52354d8e987"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1277/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1277.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对连续第一视角流中何时开口与说什么的联合问题，EgoVoice 用分离重合成构建时间对齐监督并经两阶段微调，在 170 个会话上改善时机与内容相关性，代价是内容小幅回落与离线评测边界。"
paper_digest_reader_sections: [{"heading":"主动语音协助为何必须同时回答何时说与说什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EgoVoice 如何把连续第一视角流组织成可学习的听说决策","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"为何不能直接把视频文本转成语音监督","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流式听说接口与两阶段参数更新如何分工","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"170 个会话上的时机与内容对比为何指向时长是关键","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时长分解与话语类型如何解释效率打分的偏向","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"把离线分数读成上线表现之前必须确认的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of AI, University of Seoul"],"name":"Heeseung Kim"}]
paper_digest_abstract_sha256: "55526525686aa1ccd6c703d5535696a6d9a980badba96842cc4d7d2c572a1376"
paper_digest_sidecars: {"citation.bib":{"sha256":"0a86bc0387001967a8278be7b4973dcb11ef2df98da336802ec362cf5f9ba0f8","url":"/audio-research-portal/client/papers/2026-11-30/conference-a864e7cf06bc7e1403fb70f5/citation.bib"},"citation.json":{"sha256":"d890973159d374a1e5c5aacbe16bcb32240a1dfc83a9d62e2ff67e1d2244b464","url":"/audio-research-portal/client/papers/2026-11-30/conference-a864e7cf06bc7e1403fb70f5/citation.json"},"citation.ris":{"sha256":"c3beba8442f8f84b881a940ee3b06cdb0fdf8ea221d419e944011f9c85792474","url":"/audio-research-portal/client/papers/2026-11-30/conference-a864e7cf06bc7e1403fb70f5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"483bea85c7e28c80a22a101f62093d374c08ece834021e6f4b82ceb7606fa04f","url":"/audio-research-portal/client/papers/2026-11-30/conference-a864e7cf06bc7e1403fb70f5/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1277"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1277"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1277"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1277/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1277.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "35334fdd94c068b5778315bcda117bbdac3ee6090b8e90bac1d3fcb4ab736de7"
paper_digest_api_reader_plan_sha256: "ee2645d09ab10f7f9f6ce0e2bf7674cec0e35f8382af5d8b1db1b88e5700a8ce"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a1e4c57db763adae3aba8d6ce6f69b1fdade073a06723442f7c1104a507e3032"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e31e6c35bf1ca17fa8da05f8e948b38ed4b2029302c3af959685ca7d3e7ee34f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "15403ad72903b816ba1535442096fcac935570d59a2ec8a3e107cb3850ad0cd4"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2f6f9de12c19666403a0439be31d3ebb16513386eb708fcbff116d51d01c833e"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "SFT"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "6d4c76497033d9ff5e6436f9fc0f24895f1748b653dcc94ff59c91259f499298"
paper_digest_publication_view_derivation_sha256: "7fa6a66c802aad8f293e57ace4082e84b550b3265730503915aaef80aabb2157"
paper_digest_publication_view_article_sha256: "d274c55ac6a3807de4b05072fcd927a6a323f1b2167027148c9242ec5aa129d1"
---

# 📄 第一视角主动语音协助何时说与说什么

> 英文题目：*EgoVoice: Proactive Spoken Assistance from Egocentric Multimodal Streams*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1277`
> DOI：`10.18653/v1/2026.emnlp-main.1277`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1277/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1277.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Heeseung Kim：Department of AI, University of Seoul

## 📌 核心摘要

**问题与瓶颈：** 可穿戴增强现实助手需要在第一人称视频与音频流中持续观察用户操作，并在恰当时机给出简短口语指导。输入为每秒 1 帧的自我中心视频与包含用户语音和环境声的音频，输出为每一秒块保持沉默或发起发言的二选一决策，以及发言时的文本与波形。现有路线各自缺失一环：闭源实时语音接口依赖语音活动检测，仅在用户说话后应答，在用户长期沉默的装配任务中几乎不主动开口；文本型主动视频助手只输出文字，无法衡量语音时长对用户行动的影响；若把文本指令直接合成为语音并贴回原时间戳，较长语音会与用户下一步动作重叠，提前播放又会与上一条指导碰撞或出现在无关动作期间，同时丢失真实环境声。

**核心思路与方法架构：** 与最接近的文本基线 ProAssist 和零样本骨干 MiniCPM-o 4.5 相比，增量在于保留全双工流式听与说接口，替换为面向自我中心任务的语音监督与偏好精炼。以一条 60 秒训练窗为例，模型逐秒读入 1 帧视频与 1 秒音频并累积上下文，每块输出 LISTEN 或 SPEAK，SPEAK 后由大语言模型自回归生成字节对编码文本，再由语音词元解码器转为 S3 词元并经流匹配声码器成波。数据侧从 HoloAssist 1673 个会话 124.8 小时出发，用 SAM-Audio 以含语音区间加 0.2 秒边距为提示抽取人声并保留残差为背景，经 Silero VAD 剔除仍有残留语音的 141 个会话，再用 gpt-5.4-mini 规范拼写标点并删除 9.0% 无关开闭场白，最后用 IndexTTS2 为每句合成 20 个候选并丢弃超原时长者，仅保留经 Qwen3-ASR-1.7B 转写词错率 WER（词错率，越低越好 ↓）为 0.0% 或人工核验通过的会话，得到 1249 个训练会话 91.7 小时和 170 个评测会话 12.9 小时。训练分两阶段：监督微调对大语言模型与语音解码器加 LoRA 而冻结视觉与音频编码器，以 LSFT = LLM + 0.1 · LS3 优化且语音损失梯度在隐状态处截断；直接偏好优化在同窗采样 10 个候选，以时间 F1 最高者为正例、后三名中随机抽一为负例且要求分差至少 0.10，共得跨 1021 个训练会话的 5335 个偏好对，采用长度归一化目标且 β 为 0.1，仅更新大语言模型侧 LoRA。

**关键实验与核心代价：** 在 170 个评测会话上，闭源接口在 text-asr 通道 F1 至多 0.030，MiniCPM-o 4.5 零样本 F1 为 0.113 且 Overall 为 1.41 并伴随 21.0% 第三人称场景叙述，ProAssist 文本基线在 text-llm 通道 F1 为 0.195 且 Cosine 为 0.594。EgoVoice-SFT 在 text-asr 上将 F1 提高到 0.274 且 Cosine 提高到 0.684，end-vs-act 为 +1.57 秒均值 / +1.52 秒中位数；EgoVoice-DPO 进一步将 F1 提高到 0.324 且 Precision 为 0.482 Recall 为 0.285，end-vs-act 为 +1.75 秒 / +1.62 秒，接近人类教师的 +1.69 秒 / +1.38 秒，而级联语音版因平均 6.38 秒长语音在 62.0% 匹配干预中晚于用户动作，end-vs-act 为 -0.44 秒 / -1.56 秒。代价方面，DPO 相比 SFT 的 Cosine 从 0.684 降至 0.649，Overall 为 2.18 对 2.23 且 p 为 0.42 未能区分，召回 0.285 仍漏掉多数教师干预时刻且 28.2% 匹配干预仍晚于关联动作。人工成对偏好中，SFT 以 45.6% 对 23.0% 胜过骨干 p 为 0.01，DPO 以 45.3% 对 21.7% 胜过骨干 p 为 0.02，而 DPO 对 SFT 为 36.1% 对 30.6% p 为 0.60 未达显著。

**适用边界与深读导览：** 上述结论仅在 HoloAssist 装配类任务的预录制会话上成立，用户动作固定且与模型建议无关，未建模双方打断与中途让出，不支持亚秒级响应精度的外推，连续第一人称录制还涉及旁观者隐私与数据外传风险。项目页提供数据集音频示例与基线对比，可对照试听长叙述拖尾与短指令准时的时长差异。欲复核匈牙利匹配窗口取 -2.5 秒至 +1.5 秒的非对称设计、end-vs-act 分解为 start-vs-act 减去时长、长度归一化 DPO 公式中序列长度与 β 的作用，以及去除配方与梯度截断等消融，可查阅下文方法与实验章节及附录 A.4 至 A.6。

## 🔗 开源与复现资源

- 论文所列链接：<https://egocentricvoice.github.io/> — 暂时无法访问

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/IndexTeam/IndexTTS-2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/facebook/sam-audio-la> — 链接不可用（HTTP 401）

- 论文所列链接：<https://github.com/snakers4/silero-vad> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-ASR-1.7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-ForcedAlig> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-Embedding-> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/594zyc/ProAssist-Mode> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 主动语音协助为何必须同时回答何时说与说什么

可穿戴增强现实设备走向全天候在场交互，理想助手应通过第一视角视频与音频持续观察用户，并在未被点名时给出简短语音指导。反应式助手等待明确提问，而组装家具或按菜谱操作时用户双手被占用，可能没有意识到即将出错，也无暇停下求助。此时晚说一句与说错一句都会打断动作，因此必须把开口时机与话语内容放在同一决策中处理。

任务可形式化为连续流上的逐时刻二选一：输入是第一视角画面与包含用户语音和环境声的音频，输出是在每一秒保持安静或进入发言并生成可播放的指导。图中最直观的对照是同一把螺丝刀场景：描述句用户拿着一颗螺丝只是复述画面，而指导句用更短的那颗螺丝直接改变下一步动作。前者即使时间准确也无助于任务，后者只有抢在用户动手前说完才有效。

已有 3 条路线各自只解决一部分。全模态语音模型能看能听能说，同时听说的对话能不分轮次交互，主动视频助手能从流中决定何时以文本提示，但三者尚未在同一模型中结合。闭源实时接口依赖语音活动检测，用户在体力任务中大多沉默，平均每会话不足 1 次发言，起始 F1 均不高于 0.03。开源全双工骨干 MiniCPM-o 4.5 虽能开口，起始 F1 仅 0.113，指导占比仅 30.1%，约两成话语是第三人称旁白，近半是寒暄或乱码。

评测也因此需要 3 类口径互补。起始时机用非对称窗口早 2.5 秒晚 1.5 秒匹配并计算准确率召回率与 F1，结束时机看话语播完是否早于用户下一步动作，内容看预测与参考的语义相似度，总体再由大语言模型与真人做会话级判断。语音时长把三者连在一起：起始再准，若话语过长仍会压住用户动作，这正是后文分解时长的原因。

数据与训练分工紧扣时间对齐。原始录音将人声变调并混为单声道，先以 SAM-Audio 取出人声并保留残差为背景声，再以 Silero VAD 剔除仍有残留的会话。文本经大语言模型规范拼写标点并删去 9.0% 开场收尾寒暄，再以 IndexTTS2 按会话分配说话人重合成，并以时长上限与语音识别核验保住原有节奏。处理后得到 1,249 个训练会话共 91.7 小时与 170 个评测会话共 12.9 小时，切为 60 秒窗口共 13,676 个训练窗。监督微调学习何时开口与说什么，偏好优化再以起始 F1 选优补正时机，两者互补。

### EgoVoice 如何把连续第一视角流组织成可学习的听说决策

总体思路是先把真实教学录像洗成干净的时间对齐监督，再让开源全双工模型先学会基本听说行为，再用偏好优化打磨时机。下图把 3 段浓缩为感知、决策与发言：左侧是第一视角装配，中间是逐时刻保持或发言，右侧是纠正螺丝选择的短句与完成动作的闭环。

[![原论文 Figure 1：Overview of proactive egocentric spoken assistance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5ca436ac9535/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5ca436ac9535/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：主动协助示意：左侧感知装配动作，中间逐时刻选择保持安静或开口，右侧给出简短语音指导（原论文 Figure 1）。*

像素层面可沿箭头阅读。左侧用户戴镜操作螺丝刀，桌面摆着角码与螺丝，上方气泡放大手部动作，右侧 3 个图标分别代表画面、口部语音与环境声。中间机器人下方有 t1 至 t4 四格，前三格为保持安静，第四格高亮为发言。右侧三格先是用户迟疑并浮现错钉想法，接着机器人竖指说出用更短的那颗螺丝 ，最后用户正确操作并打钩。下方把场景描述与主动指导并置，前者标减号，后者标对钩。

数据侧从 HoloAssist 的 1,673 个会话 124.8 小时出发，经声源分离与语音重合成得到 1,249 个训练会话 91.7 小时与 170 个评测会话 12.9 小时。每个处理后会话含同步视频、重合成用户语音、重合成指导语音与分离背景声。训练把每条参考指导切成 60 秒窗口，保证窗口内至少一次干预事件，评测则用完整会话不切分。

模型侧以 MiniCPM-o 4.5 为骨干，系统提示提供任务名与分步流程说明，使模型在相同流程上下文中决策。训练分两段：有监督微调学习大段沉默中偶发指导，偏好优化在相同时空上下文中比较多个候选并奖励时机更好的版本。评测固定为起始时机、内容相关性与总体帮助度三轴，避免只看文本而忽略播报时长。

### 为何不能直接把视频文本转成语音监督

若从视频文本对话数据出发再把文字转成语音，会破坏原有的时间对齐。文本指令在屏幕上瞬间可见，而语音需要逐秒播放。若合成语音放在原时间戳，用户往往在话音未落时已开始动作。若把起点提前，又可能撞上上一句或出现在用户尚未看到相关画面时。环境声缺失也会让模型学不到真实车间的听感。下图用 3 条时间轴把两种朴素做法的失败讲清。

[![原论文 Figure 4：Why naive TTS synthesis on video-text dialog data is insufficient.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c7d470b84d28/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c7d470b84d28/figure-3.png)

> **图片来源：** 原论文 PDF 第 15 页 Figure 4（出版显示裁切）。

*论文图 3：朴素语音合成失配示意：同起点过长重叠动作，提前则碰撞上一句（原论文 Figure 4）。*

像素中三行共享 0 秒至 22 秒横轴。首行真值在 5.0 秒给出目标话语，在用户动作前 2.0 秒结束并标 OK。中行同起点合成 10.0 秒长语音，红色斜纹区显示助手仍在说话而用户已动手，标 Fail。下行把同段长语音提前，红色斜纹区显示与上一句碰撞，同样标 Fail。图注点明只有从真人时机已对齐的 HoloAssist 出发，并用严格时长约束重合成，才能保留对齐。

为此作者只保留背景声而丢弃全部原声。先用 SAM-Audio 大杯变体以语音区间加正负 0.2 秒为提示抽取人声并保留残差，再用 Silero 语音活动检测验证残差无语音，检出残留则整会话丢弃。文本侧用 gpt-5.4-mini 做两阶段规范并删除 9.0% 开场白，再用 IndexTTS2 每句合成 20 候选，丢弃超原时长者，用 Qwen3-ASR-1.7B 选出词错误率为 0.0% 者，其余人工核验。说话人来自多语 LibriSpeech 英语子集，训练 2,498 人与评测 340 人不重叠。

下表为精简子集，仅展示关键阶段的会话数变化，中间逐阶段数值见原文完整 Table 5，本精简表未列出全部过渡行。

| Stage | Sessions |
| --- | --- |
| Original HoloAssist (train + val) | 1,673 |
| Final train split | 1,249 |
| Final eval split | 170 |

表中原始 1,673 个会话经分离过滤剩 1,532 个，再经合成质量与 60 秒时长过滤剩 1,419 个，最终划分 1,249 个训练与 170 个评测。最大损耗在分离阶段的 141 个会话，说明残留人声是主要瓶颈。处理后指导语音永不作为输入，只作目标输出，避免模型偷看答案。

### 流式听说接口与两阶段参数更新如何分工

流式接口把连续任务离散为每秒一块。每个数据块携带一帧画面与 1 秒音频，编码后追加到历史上下文，模型只输出保持安静标记或发言标记。进入发言块后语言骨干自回归生成文本，隐状态再交语音标记解码器生成 S3 语音标记并经流匹配声码器成波。训练用 60 秒窗口，推理处理完整会话。下图展示一次真实基准会话的块级对应。

[![原论文 Figure 3：The streaming interface of EgoVoice (R101-2Aug-DSLR).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/91c9f80e3e3e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/91c9f80e3e3e/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：流式听说接口：每秒一块对应文本分片与蓝色语音波形经语音解码生成（原论文 Figure 3）。*

像素横轴为数据块秒数，左侧显示 7 至 13 ，右侧跳至 17 至 18 。文本行浅蓝框为 So 与 now you are gonna 与 detach the lens 等分片，箭头标注经语音解码器转 S3 标记。语音行深蓝波形与文本分片上下对齐，右侧 So 与 on the left side 为第二次发言。这种画法把 1 秒一块、文本先行、波形随后、可听时长短于文件总长的关系讲清。

有监督微调负责学会基本行为：大段沉默，偶发相关指导。对语言骨干与 0.3B 语音标记解码器加 LoRA ，秩 32 缩放 64 ，视觉与音频编码器冻结。损失为文本侧自回归交叉熵加 0.1 倍语音侧交叉熵，语音梯度在隐状态处截断，不回传骨干。每轮 13,676 个窗口，学习率 2e-4 ，批量 32 ，共 5 轮。参考话语按强制对齐词时间戳切到秒块，窗口以其为中心加轻微抖动。

偏好优化负责在多个可接受行为中挑时机更好者。每窗口从微调模型采样 10 个候选，用内部文本通道的 F1 打分，最高为选中，底部 3 名随机抽一为拒绝，要求分差至少 0.10 ，共得 5,335 对来自 1,021 个会话。目标为长度归一化偏好目标，系数 beta 为 0.1 ，学习率 5e-6 ，批量 16 ，共 1 轮。此时只对语言骨干加 LoRA ，语音标记不计入似然，参考模型冻结为微调 checkpoint。

### 170 个会话上的时机与内容对比为何指向时长是关键

评测协议先保证公平再比数字。起始用匈牙利算法在早 2.5 秒晚 1.5 秒内匹配，早到容忍高于晚到。准确率召回率与 F1 按会话宏平均。结束相对动作只在 942 条流程指令上计算，占 2,067 条参考的约四成半，T 为 5 秒。内容用 Qwen3-Embedding-0.6B 余弦相似度。大语言模型按 1 至 5 分评正确性、及时性、简洁性与总体。主通道为语音转写，反映用户实际听到，内部文本作对照。闭源接口去掉背景音以免误触发，级联假设 3 段零延迟，均属更有利条件。

下表为精简子集，保留文本基线与可实际运行策略，闭源三行与人类行见原文完整 Table 1，本精简表未列出，此处不基于未展示行宣称最优。

| Model | Prec. | Onset Timing Rec. | F1 | Content Cosine | Overall | End Timing end-vs-act (s) |
| --- | --- | --- | --- | --- | --- | --- |
| ProAssist† | .480 | .158 | .195 | .594 | 2.06 | – |
| + ASR/TTS cascade | .479 | .158 | .195 | .564 | 1.92 | −0.44 / −1.56 |
| MiniCPM-o 4.5 | .259 | .108 | .113 | .519 | 1.41 | −4.69 / −0.40 |
| EgoVoice-SFT | .467 | .235 | .274 | .684 | 2.23 | +1.57 / +1.52 |
| EgoVoice-DPO | .482 | .285 | .324 | .649 | 2.18 | +1.75 / +1.62 |

在展示的 5 行中，微调版 F1 为 0.274 ，高于骨干 0.113 与文本基线 0.195 ，p 小于 1e-4 。偏好版进一步到 0.324 ，准确率与召回率同升，增量 0.050 ，p 为 0.0007 ，说明不是单纯多说。内容相似度微调版 0.684 为展示行最高，高于文本基线 0.594 ，偏好版回落到 0.649 。总体分微调 2.23 与偏好 2.18 在 95% 自举区间 [-0.224, 0.072] 内不区分，p 为 0.42 。仅两版结束均值为正，分别为 +1.57 秒与 +1.75 秒，接近人类 +1.69 秒，而级联为 -0.44 秒。

下图把结束相对动作的每一次匹配画成点，蓝色为提前说完，橙色为仍在说话，竖线为中位，n 为匹配数。导引时注意人类行几乎全蓝而基线行多橙，以及匹配数从个位数到数百的量级差。

[![原论文 Figure 9：End-vs-action for every matched action-linked intervention (T=5, text-asr), in seconds.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9ba771651d3a/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9ba771651d3a/figure-5.png)

> **图片来源：** 原论文 PDF 第 21 页 Figure 9（出版显示裁切）。

*论文图 5：动作关联子集上结束相对动作的分布：蓝色为提前说完，橙色为仍在说话（原论文 Figure 9）。*

像素显示人类 942 点聚在零线右侧，偏好版 287 点与微调版 255 点主体偏右但带左尾，级联 92 点与骨干 99 点横跨零线，闭源三行几乎全在左侧。分解表明起始相近而时长决定符号：人类平均 3.05 秒，微调 2.99 秒，偏好 2.93 秒，级联 6.38 秒，骨干 9.87 秒，gpt-realtime-2 达 20.39 秒。骨干均值 -4.69 秒而中位仅 -0.40 秒，正是少数超长尾部拉低均值。

### 时长分解与话语类型如何解释效率打分的偏向

为把结束指标拆开，原文同时报告匹配数、时长、起始相对动作与结束相对动作，均值满足结束等于起始减时长，中位则不满足。下表为精简子集，仅展示级联后各端到端系统与人类，闭源行见原文完整对应表格，本精简表未列出。

| Model | n | Duration | Start-vs-action (s) | End-vs-action (s) |
| --- | --- | --- | --- | --- |
| ProAssist + ASR/TTS cascade | 92 | 6.38 / 6.20 | +5.94 / +4.82 | −0.44 / −1.56 |
| MiniCPM-o 4.5 | 99 | 9.87 / 6.00 | +5.18 / +4.70 | −4.69 / −0.40 |
| EgoVoice-SFT | 255 | 2.99 / 2.32 | +4.55 / +4.38 | +1.57 / +1.52 |
| EgoVoice-DPO | 287 | 2.93 / 2.56 | +4.68 / +4.30 | +1.75 / +1.62 |
| Human instructor | 942 | 3.05 / 2.60 | +4.74 / +4.37 | +1.69 / +1.38 |

表中起始均值在 +3.44 秒至 +5.94 秒之间，各系统起点其实相近。差异完全来自时长：两版 EgoVoice 约 3 秒贴近人类，级联约 6 秒，骨干约 10 秒，闭源更长。时长直接把结束符号翻转。匹配数也值得注意：人类 942 次，偏好版 287 次，微调版 255 次，召回率 0.285 意味着仍漏掉多数时机，这是后文首要瓶颈。

话语类型进一步解释为何简洁性最高分给了最少开口的模型。下表为完整类型分布，单位为 % ，三列分别为指导、叙述与其他，首行为人类参考。

| Model | Guidance | Narration | Other |
| --- | --- | --- | --- |
| Human instructor | 76.7 | 5.6 | 17.8 |
| MiniCPM-o 4.5 | 30.1 | 21.0 | 49.0 |
| EgoVoice-SFT | 65.7 | 5.4 | 29.0 |
| EgoVoice-DPO | 64.2 | 5.5 | 30.3 |

人类指导占 76.7% ，叙述仅 5.6% 。骨干指导仅 30.1% ，叙述高达 21.0% ，其他达 49.0% ，多为寒暄与乱码。两版 EgoVoice 指导升至 65.7% 与 64.2% ，叙述回到 5.4% 与 5.5% ，贴近人类。剩余差距主要在其他类，多为三词内简短确认，偏好版中 70.7% 的其他类属此类。文本基线每会话 2.2 句每句 16.6 词，几乎无短确认，这种长回合结构恰被简洁性奖励，却也使其在 62.0% 匹配中压住用户动作。

### 把离线分数读成上线表现之前必须确认的边界

#### 任务覆盖与时机短板

首要边界是领域与召回。数据全部来自 HoloAssist 的组装类任务，烹饪、户外导航与社交互动是否泛化未经验证。即使在域内，偏好版召回率 0.285 仍漏掉多数真值时机，28.2% 匹配以迟到结束，微调版为 24.3% ，虽远好于骨干 54.5% 与级联 62.0% ，但远未解决。顺序层面，肯德尔等级相关偏好版为 0.868 ，微调版为 0.841 ，文本对照为 0.850 ，骨干仅 0.749 ，说明受训模型更贴近指导者推进任务的先后次序，而零样本骨干常跳步或复述观察。

时机评测只在动作关联子集上有意义。该子集先以大语言模型区分程序性指令与简短应答，再把指令与 5 秒内用户最近后续动作相连，共得到 942 条参考，来自 170 个会话中的 2,067 条参考。结束相对动作的差值等于开始相对动作的差值减去发声时长，每对匹配均满足该恒等式，均值亦然，中位数则不然。各模型开始时刻相近，差异几乎全由时长决定，偏好版与微调版平均发声 2.93 秒与 2.99 秒，接近指导者 3.05 秒，而级联与骨干分别长达 6.38 秒与 9.87 秒。

内容层面，模型即便顺序正确仍可能用泛化措辞蒙混过关。为此把每条预测与其匹配参考及前后各两条参考比较余弦相似度，匹配参考最近的比例偏好版为 52.8% ，微调版为 59.5% ，高于文本对照 45.9% 与骨干 31.8% 。话语类型分布亦然，指导者主动指导占 76.7% ，叙述占 5.6% ，其余占 17.8% ；偏好版指导占 64.2% ，叙述占 5.5% ，其余占 30.3% ，微调版指导占 65.7% ，叙述占 5.4% ，其余占 29.0% ，骨干指导仅 30.1% ，叙述高达 21.0% 。

消融显示程序性上下文不可或缺。去掉系统提示中的任务名与分步菜谱后，起始 F1 与内容相似度及总体评分全面下滑，仅结束差值因话语变短而虚高，说明何时说与说什么都依赖菜谱。去掉语音损失回传截断后，起始 F1 微升但内容评分回落，表明语音合成梯度流入语言骨干会干扰措辞质量。偏好优化 3 类损失均能超越微调，长度归一化版本在时机内容与收尾间最均衡，单纯增大约束系数或叠加余弦奖励反而导致多说空话或两项俱损。

偏好数据的构造把时机信号与合成噪声分开。同一上下文生成 10 个候选，以起始 F1 计分，取最高者为正例，从后 3 名随机抽取负例，要求分差不低于 0.10 ，共得 5,335 对，覆盖 1,021 个训练会话。优化采用长度归一化形式，约束系数为 0.1 ，序列只含收听或发言判定与文本词元，不含语音合成词元，参考模型为冻结的微调模型，且只对语言骨干做低秩适配。微调阶段每条参考话语居中截取 60 秒窗口并加入轻微抖动，每轮得 13,676 个窗口，语音损失权重为 0.1 且不回传至骨干。该分工先学会何时说，再单独打磨时机选择。

#### 话语形态与生成瑕疵

回合形态解释了效率评分的偏好。偏好版平均每会话 5.6 句，每句 7.8 词，三词以内短应答占 19.3% ；微调版平均每会话 4.6 句，每句 8.1 词，短应答占 20.2% ，均接近指导者每会话 11.3 句，每句 8.3 词，短应答占 17.9% 的结构。文本对照每会话仅 2.2 句，每句 16.6 词，短应答占 0.8% ，长回合虽显简洁却常拖过用户下一步动作，这也是其结束差值均值与中位数均为负值的原因。复现时应同时核对句数、词数与短句占比，而非只看介入次数。

其次是骨干继承的生成瑕疵。在 1,090 句统计中，有 47 句不收尾，例如重复同一摆放指令长达 21 秒，13 句出现语言混杂，含一段 373 秒中文循环。这些经微调减轻但未根除，因低秩适配只调整小部分参数，视觉编码器与多数适配器保持冻结。1 秒块粒度也限制亚秒级抢点，对需要更快打断的场景可能不够。复现时应检查长尾截断与语言过滤是否与原文一致，并记录是否保留原始块划分，否则介入时刻精度无法对齐。

错步是另一类可测失效。个别成功样例中模型与指导者同时开口、内容一致并在用户动作前收声，但失败样例中模型给出本属 14 秒前或 17 秒前步骤的指令，此时指导者早已推进。起始时刻与内容正确却超时是更常见的失效，模型发声 5.8 秒与 4.0 秒而指导者仅用 1.6 秒与 1.4 秒，用户已动手而语音仍在播放。这说明只优化触发时刻不够，必须联合控制文本长度与合成语音时长。

两阶段取舍在数字上相互印证。偏好版相对微调版起始 F1 提升 0.050 ，准确率与召回率同步上升，说明不是靠多说刷量，而是命中更多正确时刻。代价是内容相似度由 0.684 回落至 0.649 ，总体评分差异未达显著水平，自助抽样区间包含零。这与人工偏好一致：两版均优于骨干，而两版之间无显著差异，时机增益与内容优势被视为各有价值。

#### 评测代理与复现风险

评测本身是离线代理。用户动作已固定，模型建议不影响后续行为，分数只能视作交互表现的代理而非直接测量。协议假设每句播完，不建模用户打断助手或助手半路收声，双向抢话未覆盖。人工对比每组招募 100 人，剔除注意力陷阱后剩 252 至 267 个有效判断，两版均优于骨干，\(p\) 为 0.01 与 0.02 ，两版之间 \(p\) 为 0.60 。总体评分同样不区分两版，自动评分与人工听测缺一不可，单独依赖一侧会误判取舍。

工程选型上，若追求抢在动作前说完，应优先短指导与及时收尾，而非长回合。复现需核对三件事：数据链是否含分离验证与时长筛选，超参与附录是否一致，训练与评测是否使用 NVIDIA A6000 、RTX PRO 6000 与 B200 3 类 GPU ，精度是否为 bf16 并启用 FlashAttention-2 。项目页本次未确认可达，代码权重是否已公开原文未明确，不宜当作已开源引用。连续第一视角录制涉及旁观者同意与音视频外传风险，需端侧处理与消音预案，这是上线前必须补齐的一环。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为第一视角视频 1 fps 与单声道音频混合，训练按 1 秒粒度分块并用 60 秒窗口，评测用完整会话，延迟与 RTF 原文未披露
- **训练与评测数据**：源语料为 HoloAssist 1,673 个教学会话 124.8 小时，经分离与重合成后保留 1,249 个训练会话 91.7 小时与 170 个评测会话 12.9 小时，含 13,676 个训练窗口与 5,335 个偏好对
- **算力与训练耗时**：训练与评测使用 NVIDIA A6000 与 RTX PRO 6000 与 B200 三类 GPU ，精度为 bf16 并用 FlashAttention-2 ，总耗时原文未披露
- **核心超参数与配置**：SFT 对语言骨干与语音解码器加 LoRA r 32 alpha 64 学习率 2e-4 批量 32 共 5 轮，DPO 长度归一化 beta 0.1 学习率 5e-6 批量 16 共 1 轮，SFT 损失权重 lambda 0.1 并截断语音梯度
- **推理速度与部署开销**：逐块自回归输出保持或发言标记并流式合成语音，参数量骨干约 9B 语音解码器 0.3B ，延迟吞吐显存与 RTF 原文未披露
- **开源产物与协议状态**：原文给出项目页链接并表示将提供数据集代码与模型，但本次未确认可达，是否已公开与许可细节原文未明确，需以原文后续说明为准
- **附录与补充材料要点**：附录给出分离容限正负 0.2 秒与 VAD 过滤，文本规范与 20 候选时长筛选，动作关联 T 5 秒与三类评价提示，以及长尾与错步等失效示例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1277`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1277/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1277.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1277`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以语音区间加0.2秒边距提示分离与残差保留及严格时长约束重合成保留真实对齐，管线完整可核查。

- 核心优势：DPO将onset F1从零样本0.113提升至0.324且end-vs-act均值中位数均为正，接近人类教师水平。

- 主要短板：DPO召回仅0.285漏掉多数教师时刻且28.2%匹配干预仍晚于用户动作，均值为正不保证单次准时。

- 主要短板：仅覆盖HoloAssist装配类预录制会话且无打断建模，向烹饪户外社交泛化无保证。

- 主要短板：宣称流式实时却未报告RTF、前瞻延迟与测试硬件规格，仅为口头工程主张。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
