---
title: "OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video"
date: 2026-11-29
draft: false
description: "针对长影视转带时间戳分场剧本的难题，OmniScript 以 8B 音视多层注入加思维链与分段奖励训练，在 5 分钟事件任务上以 37.7 分与 69.3 分定位超过 235B 级开源基线并接近闭源旗舰，但优势依赖自建密集基准与宽松定位阈值且长输出代价高昂。"
tags: ["基准测试", "数据集", "多模态学习", "可验证奖励强化学习", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频如何转成带时间戳的分场剧本：OmniScript 解读"
paper_digest_original_title: "OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5312"
paper_digest_workbench_source_sha256: "b7ece1f83c7be152971e38db7a7f0baa1feb311b6774a33dffa36e54333c7031"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5312"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长影视转带时间戳分场剧本的难题，OmniScript 以 8B 音视多层注入加思维链与分段奖励训练，在 5 分钟事件任务上以 37.7 分与 69.3 分定位超过 235B 级开源基线并接近闭源旗舰，但优势依赖自建密集基准与宽松定位阈值且长输出代价高昂。"
paper_digest_reader_sections: [{"heading":"长片转剧本为何难住短片模型：时间人物与声音的三重考验","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从长视频到分场分事件剧本：总体思路与三层输出规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"记忆增强标注流程如何保证跨段人物一致与情节连贯","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频视觉时间对齐与多层注入：AV-DeepStack 与推理引导解码","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"5 分钟与 30 分钟评测：小参数模型的精度定位与时长衰减","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"思维链分段奖励与音频字幕消融：提升来自何处稳健性还缺什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对：何时选用 8B 音视方案","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["ARC Lab, Tencent, China"],"name":"JUNFU PU"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Yuxin Chen"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Teng Wang"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Ying Shan"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"aff86bb900aef3ea58fcca3cfd1bf39267b1bf1c3ff2363f2f94cf593f595021","url":"/audio-research-portal/client/papers/2026-11-29/conference-5f75283223f39c3bf520c031/citation.bib"},"citation.json":{"sha256":"6d7c471638f7b22f002f053687dbbbf94f760ff748ec2affc5949d959657664d","url":"/audio-research-portal/client/papers/2026-11-29/conference-5f75283223f39c3bf520c031/citation.json"},"citation.ris":{"sha256":"24a206bccf55945b23d6bdf0f0c2e54d81915bb32dec7ccf9b4f332ff15f2322","url":"/audio-research-portal/client/papers/2026-11-29/conference-5f75283223f39c3bf520c031/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f61e054d23f5399d967c8957193dfbd66f3ad2b239ecac0965007ebafa31eb7","url":"/audio-research-portal/client/papers/2026-11-29/conference-5f75283223f39c3bf520c031/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5312"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5312"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "34631a250771585cb25ffd62cf703f9063493ffac13e51f4fee60aae6e8977fb"
paper_digest_api_reader_plan_sha256: "4b5f1b74939deb020e65ee53f139cb8e47a44a29f489b070dcc24d114ec0ef77"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ed0ce2d91d4e720510ef9ab2fc2706b3db50f2e0fdbb82a0e714e0f9f50b5e31"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "36f299cc9c119b541dfa8d47833dd5a6c45c2473f52e4a00e136364c18edb7bd"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0291f81dc661ddd7be40771983055dcfff6a0693168bdf48f5f7b3a7d39e5bb0"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 长视频如何转成带时间戳的分场剧本：OmniScript 解读

> 英文题目：*OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5312`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5312) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- JUNFU PU：ARC Lab, Tencent, China
- Yuxin Chen：ARC Lab, Tencent, China
- Teng Wang：ARC Lab, Tencent, China
- Ying Shan：ARC Lab, Tencent, China

## 📌 核心摘要

**问题与瓶颈：** 输入为时长数分钟至数十分钟的未剪辑影视视频，包含视觉画面、语音对话、环境音效与背景音乐，输出为 JSON 层级剧本，涵盖全局元数据、场景的位置与时间氛围，以及各事件的时间戳、人物、对话、动作、表情与音频线索。现有 MLLM 多聚焦短片描述与问答，宏观情节分析缺乏细粒度时间锚定，结构化标注又难以形成可读连贯叙事，难以同时兼顾长程人物一致性与原子事件保真。数据侧长视频细粒度标注耗时耗力，评估侧开放词汇层级脚本缺乏鲁棒指标，生成侧 2 分钟片段约需 4000 token，长视频 token 与推理成本急剧膨胀，形成实用瓶颈。

**核心思路与方法架构：** 与最接近的纯视觉基线相比，OmniScript 保留 Qwen3-VL 视觉语言推理先验，实质增量为新增 Whisper 音频通路并以 AV-DeepStack 在多个 LLM 层注入时间对齐的视听 token，同时以情节与人物关系中间推理约束由粗到细解码。以戴曦清晨别墅段为例，视频帧与音频分别经视觉编码器与 Whisper 编码为同一时间戳对齐的视听表示，在深层语义推理中经残差多模态适配反复交互，模型先生成情节推进与人物关系状态，再依次解码场景环境与有序事件的人物、动作、表情、对话及音频线索。模型规模为 8B 参数，对齐阶段冻结 Whisper 编码器、ViT 与 LLM，仅训练音频投影，预训练与 SFT 阶段全量微调核心组件，未声称流式、实时或严格因果。

**关键实验与核心代价：** 在 5 分钟视频事件级评测中，Ours-8B 的 Overall 为 37.7，低于 Gemini-2.5-flash 的 43.6、Gemini-2.5-pro 的 42.9 和 Seed-2.0-pro 的 40.9，但高于 Qwen3VL-235B-A22B 的 33.0 和 Qwen3VL-8B 的 27.7，tIoU@0.1 为 69.3，高于 Qwen3VL-235B-A22B 的 62.0、Gemini-3-pro 的 64.4 和 Seed-2.0-pro 的 67.1，对话 F1 为 72.2，高于 Gemini-3-pro 的 68.8 与 Seed-2.0-pro 的 68.1，但低于 Gemini-2.5-flash 的 75.5，音频线索 F1 仅为 11.6，低于 Gemini-2.5-flash 的 22.8。场景级 Ours-8B 的 Overall 为 52.4，略低于 Qwen3VL-235B-A22B 的 53.4，明显低于 Seed-2.0-pro 的 57.2 与 Gemini-3-pro 的 57.0，tIoU@0.1 为 74.6，高于后者的 72.8。消融显示 SFT 引入思维链（Chain-of-Thought，CoT）后 Overall 从 35.3 变为 37.0，对话从 68.2 变为 71.0，组内相对策略优化（Group Relative Policy Optimization，GRPO）分段奖励进一步至 37.7，高于全局奖励的 37.0。代价侧 2 分钟约 4000 token，长视频 Overall 随 duration 延长整体下降，30 分钟子集曲线超越 Seed-2.0-pro 但原文未给出可核对数值，评估依赖 LLM 语义相似度代理，未报告人工主观评分一致性。

**适用边界与深读导览：** 结论成立于影视剧横屏电影与竖屏短剧、中英双语、5 分钟至 30 分钟片段的密集层级剧本条件，覆盖动漫、动作、悬疑与剧情等类型，未验证体育、新闻与用户生成内容，也未覆盖整小时电影端到端与超 30 分钟部署，token 开销与无实时因子（Real-Time Factor，RTF）实测限制实时应用。深究三级 Schema 与式（1）可查第 3.1 节，记忆增强标注与人物管理可查第 3.2 节与图 2，AV-DeepStack 与四阶段训练可查第 5 节与图 3，分段奖励与字幕遮蔽分析可查第 4.1 节与第 6.4 节表 3 至表 5。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/TencentARC/OmniScript> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长片转剧本为何难住短片模型：时间人物与声音的三重考验

影视内容理解需要同时读懂人物关系、情节推进与对白细节，还能服务于场记整理、内容检索与创作辅助。近年多模态大语言模型在短片描述与问答上进展明显，但大多只处理数秒至一两分钟片段，给出一段概括或回答单个问题。把一部长达数十分钟的电影或剧集逐场逐事件还原为可读剧本，仍是未被充分探索的目标。长时序带来的记忆压力与跨场一致性要求，使逐事件时间戳与字段完整性成为关键难点。

#### 任务界定与输出层级

原文把任务定义为视频到剧本映射。输入是一段未经剪辑的影视视频 \(V\) ，时长为 \(T\) ，同时包含复杂转场、重复出现人物，以及画面、语音、音效与背景音乐交织的线索。输出是结构化预测 \(Y\) ，分为视频级元信息 \(M\) 与场景事件序列 \(S\) 。元信息记录标题简介、总时长与人物表，每个场景带有编号、地点与白天黑夜等粗时间属性。每个场景下按时间排列多个事件，每个事件带有时间戳与人物身份，并至少包含对白、动作、表情与声音线索中的一个字段。

学习目标同时兼顾三件事。第一是时间定位准确性，即事件何时发生；第二是人物一致的语义解析，即谁做何事与谁说何话；第三是多模态叙事忠实，即如何通过语言、行为、表情与声音表达事件。这种拆分把何时、何人与如何表达分开，便于后续分层评价，也为先定场景上下文再排事件的由粗到细生成提供依据。

#### 困难与已有路线差距

困难集中在三处。第一是训练数据极缺，长视频需要切分多场景并标注复杂人物交互，人工逐事件写时间戳与字段费时费力。第二是评价困难，输出是开放词汇的长结构文本，传统翻译与摘要指标难以兼顾层级依赖与时间准确性，单一时间交并比也会惩罚语义正确但稍有偏移的预测。第三是生成代价高，原文初步分析指出，仅描述 2 分钟片段就需要约 4,000 个词元，时长拉长后词元与推理时间会快速膨胀，成为实用化的瓶颈。

已有路线各有短板。早期工作从短片段描述走向情节推理，结构化标注虽有位置或关系，但宏观情节缺少细粒度时间定位，微观标注又不易读成连贯故事。电影解说类工作多在孤立无对白片段上生成人物感知旁白，未建模整片的人物纠缠与长依赖。传统密集描述只定位显著事件且描述稀疏，音视描述虽融合听觉但缺少显式时间定位。同期带时间戳的场景级描述仍把动作意图与对白混在粗段落里。原文因此强调严格解耦的层级结构，即场景到事件再到字段，每个原子元素都锚定到密集时间戳，以消除歧义。

### 从长视频到分场分事件剧本：总体思路与三层输出规格

要一次看清长视频如何变为分场剧本，可以先沿总览图的主线走。下面这张总览图把音频波形、胶片时间轴、场景卡与事件卡放在同一版面，从上到下对应从粗到细的切分。初学者建议先看顶部时间轴的颜色分段，再看中部场景卡的地点与氛围，最后落到底部事件卡的字段，这样后文的三层输出规格更容易跟上。

[![原论文 Figure 1：Overview of our Video-to-Script (V2S) framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-1.png)

*论文图 1：长视频转剧本总览：音频波形与胶片时间轴切分为场景，场景再展开为带时间戳的事件字段（原论文 Figure 1）。*

图中顶部是一条连续音频波形，下方是胶片式视频缩略图带，时间轴从 00:00 延伸到 04:57 ，并按颜色切分为 Scene-1 至 Scene-k 。中部场景行给出每场的代表帧，左侧 Scene-1 卡标注地点为 Dai Xi 的家、室内类型、欧式别墅环境、清晨时间与轻松生活气息。底部事件行用虚线框展开 Event-1 与 Event-n ，分别对应时间戳 00:04 与 00:08 ，字段覆盖人物、动作、表情、对白、声音线索与旁白类型，展示了从粗场景到细事件的展开关系。

与最近的视觉基线相比，实质增量在听觉与推理两处。模型以 Qwen3-VL-8B 为视觉语言主干，新增 Whisper large-v3 音频编码器，并在每个时间单元构造视觉音频配对，以保留对白、旁白、环境声与配乐的同步。融合方式不是只在输入层拼接，而是把配对后的视听词元通过残差适配器反复注入多个大语言模型层，保留长上下文推理能力的同时补足听觉感知。解码侧先生成情节推进与人物关系推理，再自上而下先定场景再写有序事件，以缓解长上下文歧义。

输出规格分三层。元信息层记录标题简介、总时长与人物表，场景层是场景序列，每个场景有编号、地点与白天黑夜等属性。事件层是每个场景下的有序事件，每个事件有时间戳与人物身份，内容字段至少含对白、动作、表情与声音线索之一。教学上可以这样记，一部片子先切场，每场先定在哪里何时何种氛围，再把每场切为带秒级时间戳的原子事件，每个事件只说清谁在何时做何说何种表情伴随何种声音，避免把多个人多件事混写在一个段落。

### 记忆增强标注流程如何保证跨段人物一致与情节连贯

训练数据从何而来是理解工作的关键，人物一致性又是长片标注最易断裂之处。下面这张标注流程图展示了人物档案管理者如何跨片段维护身份一致，再把情节描述与原始音视交给标注器生成细粒度剧本。建议先看左侧的片段划分，再看中间档案的注入与更新闭环，最后看右侧 JSON 剧本的字段，这样三阶段的因果更容易理清。

[![原论文 Figure 2：Overview of the memory-augmented progressive annotation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-2.png)

*论文图 2：记忆增强渐进式标注流程：人物档案管理者注入历史档案并更新记忆，再由标注器生成剧本（原论文 Figure 2）。*

图中左侧用纵轴区分上一片段与当前片段，当前片段的视频帧与音频一同送入中间大框。大框顶部是人物档案记忆，画有 6 个圆形头像与人物关系连线，右侧示例卡以 Zhang Wei 为例列出别名、年龄性别、外貌、声音、关系与首次出现片段。下方左侧为以人物为中心的情节推理，配有胶片与放大镜插图，下方右侧分为人物匹配与情节描述，情节轴标出 Scene 1 、 Scene 2 、高潮与结局。中间输出的情节描述与原始音视一同送入右侧基于 Gemini 的标注器，最终生成右侧 JSON 剧本，示例包含元信息、场景编号、地点、时间与带时间戳的事件。

流程分 3 个渐进阶段。第一阶段是记忆增强的人物档案管理，原始视频先用场景检测切为通常短于 5 分钟的语义段，从 10K 部以上原始影视中得到约 45K 个片段。每个片段用短片专家模型 Gemini-2.5-Pro 做以人物为中心的情节推理，推理时注入档案管理者中的历史档案以解决跨场重识别，同时把服装变化等多模态属性累积回档案，并用延迟命名策略在对白出现确切姓名时回溯升级临时编号并合并重复记录。第二阶段是细粒度剧本生成，把已具备一致身份与情节逻辑的描述连同原始音视送入大模型，转写为逐场剧本。

第三阶段是思维数据构造，用强语言模型 DeepSeek 从已生成剧本反向提炼中间思考，显式写出情节概要与人物关系映射，形成视频到思考再到剧本的思维链数据。这样设计是因为影视人物线索是多模态的，声线、步态与服装与人脸同等重要，逐段独立处理再合并文本容易丢失长程连贯。历史档案注入让当前推理能调用之前的外貌声音与关系，档案更新又让新证据持续修正旧记忆，情节描述先行则为细粒度转写提供全局骨架。

### 音频视觉时间对齐与多层注入：AV-DeepStack 与推理引导解码

模型结构如何把声音与画面真正对齐，是第二个关键。下面这张架构图把指令、视频与音频 3 路编码、时间戳配对与多层注入画在同一版面，顶部还给出先思考后输出的解码顺序。建议先看底部两条输入带，再看中间按时刻配对的词元，最后看右侧虚线框中多层注入与顶部的输出顺序，这样能把对齐与融合分开理解。

[![原论文 Figure 3：Overview of the proposed architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-3.png)

*论文图 3：音视文本多模态架构：视听编码器经时间戳对齐后通过多层注入进入大语言模型先推理后生成（原论文 Figure 3）。*

图底部是胶片式视频帧带与连续音频波形，分别向上进入绿色视觉编码器与紫色音频编码器，左侧指令经文本分词器进入橙色词元。中间按时间戳 t1 、 t2 直至 tn 配对视听词元，绿色与紫色箭头汇入蓝色大语言模型横条。右侧虚线框标出 AV-DeepStack ，自下而上堆叠 LLM Block1 、 LLM Block2 、 LLM Block3 直至 LLM BlockN ，每层都接收视听特征。顶部依次为思维起始符、情节框、人物关系框、思维结束符、输出符与结构化剧本框，示例写出地点、环境与带时间戳的事件字段，体现先推理后生成的顺序。

时间对齐先于融合。音频分支使用预训练 Whisper 编码器提取信息，对每个时间单元构造配对表示，视觉嵌入与音频嵌入共享同一时间戳。这种一对一配对保留跨模态同步，使画外对白、环境声与配乐能落到对应时刻。融合采用深度堆叠策略，配对后的视听词元不只在输入层出现，而是经残差多模态适配器在多个变换器层反复与语言流交互。相比单层拼接，深层反复交互更利于在长上下文中保持语义连贯，也为对话理解与配乐情绪解读提供听觉依据。原文未披露各层词元维度与适配器参数量，复现时只能以代码为准。

解码采用思维链范式。模型不直接预测事件字段，而是先生成中间推理，包含情节推进概要与人物关系状态，再以此为支架自上而下生成场景上下文与有序事件记录。这种由粗到细的顺序把故事线演进与事件细节对齐，有助于处理隐式话轮、画外音与动态人际关系。训练时情节条件生成效果更好，因此有监督微调阶段要求模型先写推理再解码最终字段。推理时同样先输出思考再输出剧本，代价是长片词元更长，但换来全局与局部的一致性。

### 5 分钟与 30 分钟评测：小参数模型的精度定位与时长衰减

评测建立在人工精标基准上。基准包含 10 部完整影视作品共 19.9 小时，覆盖动画、动作、悬疑与剧情，分解为 1.4k 个场景与超过 16.8k 个结构化事件，平均每分钟 14.1 个事件，并包含表情、声音线索与潜台词等少见模态。为考验不同时域跨度，作者切出 200 个 5 分钟、 100 个 10 分钟、 50 个 15 分钟、 40 个 20 分钟、 30 个 25 分钟与 25 个 30 分钟片段，专门检验长上下文稳健性。

#### 评价口径

评价分四步，先用语义加时间邻近做动态规划求保序匹配，再用大语言模型消解人物别名并做二分图映射，接着按字段类型分别算语义相似、归一化编辑距离与精确匹配得到精确率召回率与调和平均，最后用多档时间交并比阈值算定位命中率。公平性上统一比较是否支持音频输入、参数规模与 5 分钟协议，综合分数 Overall 取各字段 F1 均值，定位用 tIoU@0.1 。该评价依赖模型打分，未包含人工听测，解读时须区分机器代理分数与人工判断。

在 5 分钟事件级上，本文 8B 模型综合分数为 37.7 分，定位为 69.3 分。相比 235B-A22B 规模的 Qwen3-VL ，综合分数高出 4.7 分，定位高出 7.3 分，相比同尺寸 8B 基线也有明显提升。对白字段达到 72.2 分，高于 Gemini-3-Pro 的 68.8 分与 Seed-2.0-Pro 的 68.1 分，定位也优于二者。场景级上本文模型综合分数为 52.4 分，定位为 74.6 分，定位略优于 235B-A22B 的 72.8 分，但综合分数略低于该基线的 53.4 分，也低于 Seed-2.0-Pro 的 57.2 分与 Gemini-3-Pro 的 57.0 分。环境与氛围等需视听细粒度融合的属性在所有模型上都偏低，说明场景属性仍是共性难点。

#### 时长衰减

要理解时长拉长后的衰减，不能只看单点。下面这张双柱状图对比了 5 分钟到 30 分钟的事件级综合 F1 与召回率，包含 6 个代表模型。建议先看横轴时长与纵轴百分比，再对比同一时长下不同颜色柱子的高低，最后观察红色斜纹随时间下降是否比其余柱子更平缓，这有助于区分密集召回带来的高分与结构保持能力。

[![原论文 Figure 4：Comparison of Overall F1 and recall score on different duration videos.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/edfbc7720c0c/figure-4.png)

*论文图 4：不同时长视频上的事件级综合 F1 与召回率对比：时长增长下各模型分数普遍下降（原论文 Figure 4）。*

图分上下两幅，上为 F1 下为召回率，横轴均为 5 分钟、 10 分钟、 15 分钟、 20 分钟、 25 分钟与 30 分钟，纵轴为百分比。图例中蓝色实心为 Gemini-2.5-Flash ，橙色斜纹为 Seed-2.0-Pro ，红色斜纹为本文模型，青色交叉为 Gemini-3-Pro ，绿色点状与黄色格状为两个 Qwen3-VL 基线。图中显示所有模型随时间增长而下降，蓝色在 5 分钟到 25 分钟多为最高，红色下降更平缓并在 30 分钟接近蓝色且超过橙色，青色在 25 分钟后明显走低，绿色与黄色在 25 分钟与 30 分钟缺席或极低，因此不能说任何模型全面高于其余模型。

### 思维链分段奖励与音频字幕消融：提升来自何处稳健性还缺什么

训练策略消融显示思维链与分段奖励各有分工。无思维链的有监督基线综合分数为 35.3%，加入思维链后升至 37.0%，对白从 68.2% 升至 71.0%。思维链先生成情节推进概要与人物关系状态，再解码场景与事件字段，为长上下文提供全局支架，减少指代与说话人混淆。加入强化学习后综合分数进一步到 37.7%，分段奖励版本定位为 69.3%，略优于全局奖励版本的 68.7%。分段奖励沿时间轴逐段计算多维字段分数，对短时事件的遗漏与误报逐一惩罚，避免全局相似度被主导片段掩盖，这与评价中按事件对齐再算精度与召回的设计一致。

音频与字幕对比揭示真正的听觉分工。纯视觉基线对白仅 52.0%，加入音频注入预训练后达 68.2%，高出 16.2 个百分点，而动作等视觉字段差距较小，说明对白高度依赖听觉。预训练用约 100 万双语带时间戳语音识别样本先对齐音频投影并冻结主干，再用约 240 万双语视频全量微调，统一完成语音识别、摘要、密集描述与时间定位，并以随机帧遮挡迫使模型利用音频。字幕遮挡实验中，非音频模型 Qwen3-VL-235B-A22B 对白从 58.6 分降至 7.7 分，几乎完全依赖可视字幕。相比之下， Gemini-3-Pro 从 68.8 分降至 60.9 分，本文模型从 72.2 分降至 63.8 分，降幅中等，说明音频输入带来无字幕稳健性，有监督微调中的随机字幕遮挡进一步降低对字幕的依赖。

未胜出项同样明确。事件级综合分数上本文模型仍低于 Gemini-2.5-Flash 的 43.6 分与 Gemini-2.5-Pro 的 42.9 分，声音线索字段仅 11.6 分，低于 Gemini-3-Pro 的 13.3 分。思考模式的变体常弱于非思考对应版本，音频输入的变体也曾弱于同尺寸非音频模型，说明单纯增加输入或思考并不自动带来增益。评价依赖大语言模型打分与编辑距离，未报告人工听测与置信区间，也未覆盖超过 30 分钟的整片与多语言以外的泛化，不能外推为全场景最优。

### 结论成立的前提代价与复现核对：何时选用 8B 音视方案

结论成立有 3 个前提。第一是 5 分钟统一协议与自建基准，基准含 10 部完整作品共 19.9 小时，分解为 1,400 个场景与超过 16,800 个结构化事件，密度高达每分钟 14.1 个事件，并按 5 分钟 200 段、 10 分钟 100 段、 15 分钟 50 段、 20 分钟 40 段、 25 分钟 30 段与 30 分钟 25 段切分，对密集召回友好，若换用稀疏描述基准排序可能变化。第二是综合分数为各字段 F1 均值，定位取较宽松的 tIoU@0.1，若收紧到 0.5 以上或单独看声音线索，优势会缩小，评价本身先做文本引导的事件对齐，再做人物身份归一，最后分语义、词面与类别字段计分。第三是长视频结论基于切分到 30 分钟的片段， Gemini-2.5-Flash 在 20 分钟后因难以维持层级格式而出现重复与结构退化，本文模型的平缓衰减部分得益于结构化思维链训练，代价是每个 2 分钟约 4,000 词元的输出长度与多阶段训练成本。

复现核对上，作者代码仓库当前可用，文档部分覆盖安装与推理，训练数据中 100 万双语对齐样本、 240 万预训练视频与 4.5 万微调视频的获取方式、优化器学习率与批量大小等超参、 GPU 型号与训练耗时在原文中未披露，权重是否提供下载也未在本次证据中确认。模型从 Qwen3-VL-8B 与 Whisper large-v3 初始化，四阶段中第一阶段冻结主干只训练音频投影，后续全量微调并保留随机帧遮挡与字幕遮挡正则，微调数据含 2.1 万横屏影视片段与 2.4 万竖屏短剧，标注先用场景检测切分为不足 5 分钟的片段并以人物档案管理保持跨段一致，再蒸馏情节与人物关系思考过程，强化学习用小规模人工精标数据与分段奖励，这些逻辑可复现，但缺失的硬件与超参意味着难以逐数复刻。

工程选型上，若应用以对白与时间定位为核心且常遇无字幕或画外音， 8B 音视方案在参数效率与稳健性上有吸引力，尤其在 20 分钟以上长片段中衰减更平缓。若追求场景氛围与环境描述的上限，或已有字幕可见的短片任务，更大闭源模型仍有优势。若部署受限于输出长度与延迟，须先实测 30 分钟量级的词元开销与显存占用，原文未披露实时率与首包延迟，不宜直接假设可流式运行。原文未提供演示页，只能对照论文示例中的别墅清晨段落理解字段粒度，实际效果需在自有片源上验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率与通道数等信号参数，仅说明使用 Whisper large-v3 提取音频并与视频做时间戳级配对，推理延迟实时率与显存占用均未披露
- **训练与评测数据**：对齐用约 1M 中英双语影视样本带时间戳语音识别监督，预训练用约 2.4M 中英双语影视视频多任务目标，微调含约 45K 视频其中 21K 横屏电影剧集与 24K 竖屏短剧，评测基准为 10 部作品共 19.9 小时含 1.4k 场景与超过 16.8k 事件并切出 5 分钟至 30 分钟多档片段
- **算力与训练耗时**：原文未披露 GPU 型号数量训练步数与耗时，仅说明从 Qwen3-VL-8B 与 Whisper large-v3 初始化，第一阶段冻结主干仅训练音频投影，后续阶段全量微调
- **核心超参数与配置**：原文未披露优化器学习率批量大小与层数维度等超参，仅披露冻结与更新边界、随机帧遮挡与随机字幕遮挡正则、思维链先推理后解码、分段奖励强化学习与多档时间交并比阈值 0.1 至 0.9
- **推理速度与部署开销**：模型参数量为 8B ，原文指出描述 2 分钟片段约需 4,000 词元并随片长快速膨胀，未披露实时率首包延迟吞吐与显存占用，不宜假设可流式运行
- **开源产物与协议状态**：作者代码仓库当前可用，地址为 <https://github.com/TencentARC/OmniScript> ，文档部分覆盖安装与推理，权重下载完整训练数据与许可限制在原文与本次证据中未披露
- **附录与补充材料要点**：原文未披露附录细节，评价细节指引至补充材料，长视频格式退化与重复生成等失效案例在正文讨论，许可限制未说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5312`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5312) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Ours-8B事件级Overall37.7与tIoU69.3超越235B的33.0与62.0，对话72.2超越Gemini-3-pro与Seed-2.0-pro，参数效率证据扎实。

- 核心优势：直接消融验证CoT使Overall从35.3升至37.0、分段奖励进一步至37.7，音频注入使对话从52.0升至68.2并有字幕遮蔽对照。

- 核心优势：提出三级JSON Schema与动态规划加权区间调度、LLM人物二分图消解、多维字段F1与tIoU命中率构成的完整时序感知评估框架。

- 主要短板：音频线索F1仅11.6远低于Gemini-2.5-flash的22.8，且音频注入模型tIoU为66.6低于视觉基线的68.2，时间定位未同步提升。

- 主要短板：评估依赖LLM语义相似度代理而无人工偏好一致性验证，基准仅10部作品，30分钟子集超越Seed-2.0-pro未给出可核对数值。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
