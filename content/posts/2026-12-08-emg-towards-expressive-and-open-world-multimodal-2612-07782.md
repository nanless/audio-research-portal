---
title: "EMG: Towards Expressive and Open-World Multimodal Scene Graph Generation"
date: 2026-12-08
draft: false
tags: [音视频理解, 强化学习, 数据集, 基准测试]
categories: [论文速递]
description: "针对传统场景图仅覆盖短片段琐碎视觉三元组而无法表达具名人物言论来源与事件的问题，论文提出分层多模态图与 EMG-5K 基准及 StreamEMG 流式编辑加多轮强化方法，在测试集以 2B 参数取得 EMG-Score 23.9 分超越分块有监督 19.4 分与零样本大模型的四倍以上，代价是长视频记忆误差累积且严重依赖语音与有界记忆。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07782"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频多模态结构化理解：表述性分层图与流式生成"
paper_digest_original_title: "EMG: Towards Expressive and Open-World Multimodal Scene Graph Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07782v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07782v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07782v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对传统场景图仅覆盖短片段琐碎视觉三元组而无法表达具名人物言论来源与事件的问题，论文提出分层多模态图与 EMG-5K 基准及 StreamEMG 流式编辑加多轮强化方法，在测试集以 2B 参数取得 EMG-Score 23.9 分超越分块有监督 19.4 分与零样本大模型的四倍以上，代价是长视频记忆误差累积且严重依赖语音与有界记忆。"
paper_digest_reader_sections: [{"heading":"短片段三元组为何装不下新闻访谈中的人物言论与事件","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EMG 用分层节点与事实类型统一画面话语与屏上文字","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"EMG-5K 以智能体循环在 5,137 段视频上沉淀银标准图","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"StreamEMG 以分块编辑与同态步骤组实现任意时长流式建图","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多轮强化学习在保持有界记忆的同时提升全组件分数","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"奖励因果性输入依赖与结构化检索优势的分解验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证场景与复现选型指南","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Central Florida"],"name":"Xuanming Cui"},{"affiliations":["DSO National Laboratories"],"name":"Chionh Wei Peng"},{"affiliations":["DSO National Laboratories"],"name":"Adriel Kuek"},{"affiliations":["University of Central Florida"],"name":"Ser Nam Lim"}]
paper_digest_abstract_sha256: "33088be0256013dc92341c9e02b116d15c64688e88b3392ff79de16578727558"
paper_digest_sidecars: {"citation.bib":{"sha256":"844cfbe61f839ba9f63e8a958bcd24af9ac3f4f60c6134351ae09a775d899de9","url":"/audio-research-portal/client/papers/2026-12-08/2612-07782/citation.bib"},"citation.json":{"sha256":"f23fdbb40fd93426d1c1729050d0e543733361410ac4da58ab600f97ee7834cc","url":"/audio-research-portal/client/papers/2026-12-08/2612-07782/citation.json"},"citation.ris":{"sha256":"ee059bec6804aaad468c69c2b473a9e76663dc96474ca1581bd5e38cf4103b9c","url":"/audio-research-portal/client/papers/2026-12-08/2612-07782/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"44652d6969d8e53e87592e3400f8f236bf23ead442f42084da14b8d12dbf7ae3","url":"/audio-research-portal/client/papers/2026-12-08/2612-07782/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ab385b9ac88a66a0efc12efda5442dcfff0157659dbbc9a0431464e76488bc0d"
paper_digest_api_reader_plan_sha256: "bf2629657e4616d25adb3d547f79f7bb40076f658e198e131b6497548e9c6a36"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "33e24d8647be8e0a3c915e19c0e41bedafea70b55e12c6532cea55b61fda38d4"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "467f26e669f9049dfac71a760527c60df37843b9468cc947b55fcb4cf4e40708"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "feff59f09269e2937c62da6a425f7d95136d30aef143e3b261026ce7027950f0"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "47709072acfb80649ecb3b4d5607d4535d2f48c08260cc4c4a9899e3e3b96a99"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长视频多模态结构化理解：表述性分层图与流式生成

> 英文题目：*[EMG: Towards Expressive and Open-World Multimodal Scene Graph Generation](https://arxiv.org/abs/2612.07782v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Xuanming Cui：University of Central Florida
- Chionh Wei Peng：DSO National Laboratories
- Adriel Kuek：DSO National Laboratories
- Ser Nam Lim：University of Central Florida

## 📌 核心摘要

**问题与瓶颈：** EMG 以长视频为输入，同步消费视频帧、语音转写文本与屏上文字，输出带命名实体、对话、主张与事件的分层图，节点可内嵌子图，关系携带时间区间、事实类型与证据。现有视频场景图多为封闭词表的扁平三元组，只描述琐碎视觉动作，无法区分亲眼所见、转述、推断与不确定，也无法表达谁说了什么与信息来源，且多为单视觉模态、平均不足 1 min 的短片，常用召回类指标在开放词表下不可靠。

**核心思路与方法架构：** 与最接近的分块有监督微调基线相比，StreamEMG 保留 Qwen3.5 主干与冻结的 SAM 3 解码器，把单遍全图生成改为分块顺序编辑外部图记忆，并以多轮强化学习优化每步增益。按 1 fps 采样时，模型每轮读取一个 60 s 组块内至多 24 帧 256×448 像素画面、语音片段与至多 120 个文字跨度，连同有界记忆一起编码，有界记忆保留至多 80 个节点、40 条活跃关系与 8 段近期对话。模型输出 E 建节点、C 建对话、R 建关系、U 更新、M 合并与 G 定位等编辑动作，新节点用临时编号避免冲突，确定性程序映射为永久编号并以区间并规则拼接跨块关系，掩码词元经多层感知机头送入冻结解码器生成像素掩码。有监督阶段在真值轨迹上训练并混入 22.8% 破坏记忆样本学习修复，强化学习阶段每轮从共享状态采样 8 个候选，以因果前缀上的平衡 EMG-Score 增益加掩码奖励作为奖励，组内归一化求优势后更新策略。

**关键实验与核心代价：** 在 EMG-5K 测试集 400 个视频上以 EMG-Score 为指标，StreamEMG-2B 为 23.9，高于分块 SFT-2B 的 19.4，也高于单遍 GRPO-2B 的 17.6 与零样本 Qwen3.5-122B-A10B 的 8.1，图奖励 PRPO 单独为 23.6。同表 9B 尺度上 StreamEMG-9B 为 24.4，低于同尺度 MemAgent 信用分配的 25.2。像素定位以 GrF1@0.5 为指标，掩码词元加掩码奖励为 39.2，高于文本框加框奖励的 36.1，9B 进一步为 41.2。结构化检索以法官评定的 nDCG@10 为指标，手写 SQL 的 StreamEMG 为 79.6，高于描述 BM25 的 70.5 与视频嵌入的 62.4。2 h 干草堆搜索以 Hit@1 为指标，StreamEMG 为 85.9，高于长上下文转写加帧的 78.8。图问答与事实核查使用 Qwen3.5-27B 作为读者与裁判，属于模型代理评测。代价方面，测试时去掉语音输入降至 7.6，去掉图记忆降至 15.8，真值记忆则为 35.2，长视频段不短于 5 min 为 16.7，低于短视频段的 30.7。

**适用边界与深读导览：** 结论成立依赖英文广播新闻、听证与访谈类长视频且语音与屏上文字齐备，银标签来自专有大模型智能体而未经人工逐条修正，事实类型只记录主张来源而不验证真伪，长视频早期身份错误易累积，发布受许可与隐私审查限制。欲深究对齐与奖励细节可查阅长文方法与附录 C 的指标定义、附录 B 的标注流水线、附录 D 的训练实现与附录 E 的误差与消融分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/openai/codex> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短片段三元组为何装不下新闻访谈中的人物言论与事件

#### 传统设定的局限

传统视频场景图生成把视频看作匿名物体的视觉三元组集合，常用数据集仅覆盖数十种谓词，片段多在 1 min 以内，事实多为人物坐椅之类的琐碎动作。这类设定把动态场景简化为扁平重复的琐碎三元组，在新闻、听证、访谈与社交媒体视频中明显不足，因为关键信息藏在人物身份、言论内容与事件因果中，而非单纯的可见动作。封闭词表省略了具体角色与具名身份，开放词表与长时程缺失使模型难以支撑检索与问答等下游任务。

扁平三元组更难表达言论归属与信息来源。同一句话若写成直接事实与写成某人转述，含义完全不同。原文以 Chang 转述 Gates 关于银行服务的判断为例，若缺少对话节点与嵌套子图，模型会把转述命题误记为镜头直接呈现的事实，也无法区分说话人、被引用者与证据指向。这种来源混淆在听证与新闻中会直接改变责任认定，因此需要把呈现、转述、推断与不确定加以区分。

单模态与短时长是另一重瓶颈。多数数据集只用画面，丢弃语音转写与屏上文字，而 EMG-5K 统计显示 69.1% 关系有语音证据，25.1% 有屏上文字证据，10.7% 有视觉证据。现有方法平均处理不足 1 min，而目标任务把时长扩展至长达 20 min 的视频，话题跨越多个镜头与发言轮次。没有跨镜头身份统一与时间区间，同一人物会被切分为多个节点，言论也会失去时间锚点，难以形成连贯叙事。

#### 分层可验证图的结构安排

为此，论文提出表述性多模态图生成任务。目标图记为包含节点、关系、证据集合与掩膜轨迹的结构，节点覆盖 15 种实体类型加事件、命题与对话，共 18 种节点类型，属性亦可作为节点，任何节点均可内含子图。节点标签为开放词表，专名与别名须有证据支撑。关系携带自由谓词、时间区间、事实类型与模态，屏上文字通过展示关系接入呈现该文字的版式对象，对话以顶层说话边连接嵌套子图。

证据关联与身份统一决定了分层图是否可验证。每条关系指向语音与屏上文字记录编号，字幕先合并至对齐语音段，其余文字须有顶层关系承载或明确说明缺席理由。前景实体在单个镜头内以掩膜轨迹定位，同一人物跨镜头出现则在分割前经运行实体表统一身份，防止同一人分裂为多个节点。对话以说话边开启，会话内以转述关系记录命题，被引用者另行标注，直接呈现与经人转述因此在结构上彻底分开。

分层与开放词表共同支撑长视频推理。具名人物、组织、角色、主张与事件均可作为节点，嵌套子图使对话与事件内部的多个命题保持完整归属，顶层关系与嵌套关系连同节点与对话构成后续评分的 4 个部分。同一说话人在不同轮次中的发言通过记忆中的同一节点串联，屏上文字与语音证据共同锚定时间与来源。这种设计使检索可以直接限定说话人、时间与证据，而不是只做相似度匹配。

### EMG 用分层节点与事实类型统一画面话语与屏上文字

EMG 把视频表示为节点、关系、证据与轨迹的组合。节点采用开放词表，通用名如男子仅作类别，专名如 Jamie Dimon 需有语音或屏上文字证据，别名与证据标识共同约束身份。18 种节点类型中对话节点特殊，顶层边记录说话人、区间与证据，嵌套子图记录所说内容。关系为自由谓词加时间区间与事实类型，模态标注来源，证据指向具体转写与文字记录编号。下例 1 min 访谈同时包含画面并排就座、字幕命名与两段转述，最能看清分层必要性。

![原论文 Figure 1：An EMG records complex, open-world, and finegrained multimodal contents including both low-level…](/audio-research-portal/images/papers/2612.07782/figure-13-4df7fc0eb4af9cf2.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 13：一分钟访谈示例：左侧为语音与屏上文字记录及掩膜轨迹，右侧为分层图标注摘录（原论文 Figure 1）。*

左侧输入按 0 s 至 60 s 展开深浅条带表示语音与屏上文字密度，3 张关键帧分别在 3.0 s、16.0 s 与 19.0 s 给出掩膜轨迹，下方列出两条屏上文字记录与两条语音记录。右侧摘录显示 conv_001 与 conv_002 两个对话框，实线箭头表示画面中呈现的关系，虚线箭头表示说话人所述关系。Emily Chang 经字幕命名后以 speaks 连接对话，被转述命题经 attributed_to 指向 Bill Gates，Jamie Dimon 经 seated_beside、has_role 与 affiliated_with 接入组织与职务，时间与证据编号附于边上。关系是否匹配需综合谓词、时间、事实类型与父对话四项折扣，其中 rho 为谓词项，f_t 为时间项，f_st 与 f_sc 为来源折扣，下式给出单条关系的软匹配分。

\[m(r_{p},r_{g})=\rho_{\psi}\cdot f_{t}(t_{p},t_{g})\cdot f_{\text{st}}\cdot f_{\text{sc}}.\]

该式把谓词相似度与时间交叠率相乘，再乘以事实类型与父对话折扣，物理含义是只有主客体对齐顺序一致、谓词同义、时间重叠且来源一致才给满分。任一因子为零则整体为零，例如单边否定使谓词项为零，时间完全错开使时间项趋零，顶层与嵌套错配使父对话项取 0.5。极端下同义改写仍接近 1，否定或 500 s 平移则大幅压低。输出的软分累加为各组件真正例，直接决定 EMG-Score 分子，并经匈牙利一对一匹配回传为强化学习的稠密奖励。

### EMG-5K 以智能体循环在 5,137 段视频上沉淀银标准图

EMG-5K 包含 5,137 个视频共 281.9 h，覆盖新闻、简报、听证、真人秀、游戏、烹饪与体育 7 类 17 组来源，来自 1,666 个频道与节目。划分保持整集不跨集，训练集 4,587 个视频共 242.6 h，验证集 150 个视频共 10.3 h，测试集 400 个视频共 29.0 h，其中 91 个视频长于 5 min。标注以 60 s 分块加 5 s 重叠推进，每块至多 24 帧，配合时间戳语音与至多 120 条屏上文字。下表对比既有视频图数据集，可看清多模态与事实来源的缺口。

| Dataset | Hours | #Pred. | Spch. | OCR | ID | Fact type |
| --- | --- | --- | --- | --- | --- | --- |
| PVSG [112] | 9 | 57 | ✗ | ✗ | ✗ | ✗ |
| MovieGraphs [98] | ∼94 | free | ∘ | ✗ | ✓ | ✗ |
| NEST† [2] | ∼1.6K | PropBank | ✓ | ✗ | ∘ | ✗ |
| EMG-5K† (ours) | 281.9 | 19,376 | ✓ | ✓ | ✓ | ✓ |

在展示的对比中，仅 EMG-5K 同时具备结构化语音、屏上文字、具名身份与事实类型四项肯定标记，时长 281.9 h 远超人工标注的 PVSG 等集合，而合成集合虽更大却缺失屏上文字与来源区分。谓词开放至 19,376 种字符串，87.6% 出现不足 5 次，头部 50 种占据 79.4% 实例，呈典型长尾。关系中 69.1% 有语音证据，嵌套内外事实类型仅 2.5% 例外。为得到此类银标准图，作者采用智能体循环而非单遍标注，下图为其三段式标注流程。

[![原论文 Figure 3：Agentic annotation pipeline.](https://arxiv.org/html/2612.07782v1/pipeline.png)](https://arxiv.org/html/2612.07782v1/pipeline.png)

*论文图 2：智能体标注流程：预处理、身份统一、掩膜评审、分块成图与合并的三层结构（原论文 Figure 3）。*

流程分预处理、智能体标注与终图三层。预处理以 1 fps 抽帧并以 PySceneDetect 切分镜头，以 Whisper large-v3 转写语音，以 RapidOCR 抽取屏上文字并合并为记录。智能体为 GPT-5.6，经 Codex 运行，先写故事梗概并维护跨镜头实体表，再规划每镜头的分割目标。SAM 3 依文本或锚框提议掩膜，智能体在 128,327 次评审中 81.2% 直接选中，14.5% 打点重提，4.3% 全部拒绝，147,665 处外观中 64.1% 被跟踪，其余附理由排除。

分块成图后合并为整视频图，每步经模式与 44 条结构规则校验，60.2% 视频重规划定位，33.8% 分块图被修复，12.8% 合并图被修复。覆盖规则要求每段语音恰属一个对话，每段非字幕文字被表示或明确排除，视觉关系区间须落在双方可见时段内。时长分布呈双峰并在测试集中过采样长视频，谓词秩频近直线下降，顶层多为画面呈现而嵌套多为说话人所述。重放编辑动作可达 99.9 分，说明切分转换几乎无损。

### StreamEMG 以分块编辑与同态步骤组实现任意时长流式建图

StreamEMG 按 60 s 输入窗推进，步长 55 s，尾块取全长，每轮读取至多 24 帧画面、全部相关语音与屏上文字及视频元数据，帧分辨率上限为 256 像素乘 448 像素。记忆为有界文本序列化，仅保留最近 80 个顶层非对话节点、40 条活跃关系与 8 个近期对话，测试集仅 2.4% 所需标识缺失。单轮有界记忆约 6.1k 词元至 7.4k 词元，而前 18 min 全图记忆可达 43k 词元，约 6.8 倍。右半步骤组与左半读写路径共同构成可扩展至任意时长的流式结构。

![原论文 Figure 4：Streaming EMG generation with StreamEMG.](/audio-research-portal/images/papers/2612.07782/figure-3-1d18562107cf1d47.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 4）

*论文图 3：StreamEMG 流式结构：左为分块读写与掩膜解码，右为同态步骤组采样与最优状态传递（原论文 Figure 4）。*

左图在第 k 轮读入分块与记忆 M_{k-1}，输出编辑动作增量，经确定性 apply 得到新状态 S_{k}，掩膜词元经多层感知机头送入冻结 SAM 3 解码器。动作含新建节点、开启对话、新建关系、更新别名专名、合并身份与空间定位 6 类，新节点用临时标识加 1 加 2 引用，同轮内可链接命题与对话。右图每轮从同一共享状态采样 8 个候选，分别计图奖励与掩膜奖励，取图奖励最优者作为下一轮起点。下式为单轮采样与状态转移，其中 Delta_k 为动作序列，pi 为策略，x_k 为分块输入，M 为记忆，S 为图状态。

\[\Delta_{k}\sim\pi_{\theta}(\cdot\mid x_{k},M_{k-1}),\quad S_{k}=\mathrm{apply}(S_{k-1},\Delta_{k}).\]

该式说明策略依分块与记忆采样动作序列，apply 按序执行并丢弃非法动作及其依赖，保证单坏动作不污染全图。有监督初始化在真实记忆上最大化目标动作对数似然，时间戳裁剪至块内，专名仅在首次出现后写入，30% 轮次注入重复实体与空专名以学习修复。强化学习则在自生状态上优化，势函数取截至当前块的因果前缀图分数，终块累加恰为整视频分数，天然避免对未见未来的猜测。下式为考虑罚项的单轮奖励，其中 Phi 为前缀分数，nu 为非法计数，u 为未闭合标志。

\[r_{k}=\Phi_{k}(S_{k})-\Phi_{k-1}(S_{k-1})-\lambda,\nu_{k}-\beta,u_{k}.\]

该式以当前图在因果前缀上的分数减去上轮分数，再减去非法动作与未闭合标签罚项，非法权重为 0.25，除以因果前缀事实数归一，未闭合权重为 0.05。时间因果至关重要，若对整视频评分会迫使模型幻觉未来，而微平均势会诱使省略较难关系。组内归一进一步隔离动作质量与状态价值，8 个候选共享起点使上轮势抵消，优势仅反映本轮增量。下式为叠加掩膜奖励后的组内优势，其中 r 为图奖励，m 为掩膜奖励，A 为归一优势。

\[\tilde{r}^{(i)}_{k}=r^{(i)}_{k}+\lambda_{\mathrm{m}}\,m^{(i)}_{k},\qquad A_{i}=\frac{\tilde{r}^{(i)}_{k}-\operatorname{mean}_{j}\tilde{r}^{(j)}_{k}}{\operatorname{std}_{j}\tilde{r}^{(j)}_{k}+\epsilon},\]

该式将图奖励与掩膜奖励按 0.1 量级权重相加，再在组内做均值方差归一，epsilon 取 1e-6，奖励全等时优势为零。优化目标为按词元平均的截断替代目标，截断下限 0.2，上限 0.28，无散度罚项，熵奖励 1e-3。掩膜分支在有监督阶段以语言损失加掩膜二值交叉熵与 Dice 损失联合训练，强化阶段冻结头参数仅以交并比加权的 F1 作奖励。测试时贪心解码每轮至多 4,096 词元，重复动作触发截断。

### 多轮强化学习在保持有界记忆的同时提升全组件分数

#### 评分设计与扰动校验

评测需同时处理身份、时间、嵌套与否定，并防止简单组件掩盖关系错误。EMG-Score 先以类型兼容、标签相似与时间共现三因子对齐节点，再分对话、顶层节点、顶层关系与嵌套关系 4 组件分别计软 F1，最后平均。匈牙利算法保证一对一，重复预测计为错误，证据与身份一致性另行报告。下式为跨组件平均的最终分，其中 TP_c 为软真正例累加，n_P 与 n_G 为预测与真值计数，I 为非空组件集合。

\[\text{EMG-Score }(\mathcal{G},\mathcal{G}^{*})=\frac{1}{|\mathcal{I}|}\sum_{c\in\mathcal{I}}F_{c},\quad F_{c}=\frac{2\,\mathrm{TP}_{c}}{n^{P}_{c}+n^{G}_{c}}.\]

该式对非空组件取平均，每个关系仅与同组件竞争，避免在整体微平均下省略难关系反而涨分。直觉上节点与对话易得高分，若混池会抬高分母阈值，使中等质量关系无利可图。极端下空组件不参与平均，全空图得 1 分，单组件错误不稀释他组。输出直接作为强化奖励势函数与最终排名依据。下表以 50 个视频的扰动检验其语义敏感性。

| Perturbation | EMG-Score | Rel. F1† | Ent. F1† |
| --- | --- | --- | --- |
| Synonym / inverse predicates | 98.4 | 51.8 | 100.0 |
| Time jitter ±1 s | 99.2 | 100.0 | 100.0 |
| Predicate negation | 50.0 | 100.0 | 100.0 |
| Intervals shifted +500 s | 31.1 | 100.0 | 100.0 |
| Fact-type flip (shown ↔ said) | 75.5 | 100.0 | 100.0 |
| Nesting flattened | 54.0 | 100.0 | 100.0 |

从跨行对比看，保持含义的改写基本维持满分附近，而改变含义的操作均使分数下降，其中大幅时间平移与否定带来的下降幅度最大，事实类型翻转与嵌套展平次之，说话人与专名错位亦有稳定扣分。相比之下，标签级关系分数在多处含义改变时仍为满分，说明其无法捕捉否定、时间与归属错误。词法匹配虽绝对值偏低，但与更宽松相似度及大模型裁判保序，代价是同义覆盖依赖词典，需结合图问答验证其排序含义。

#### 主结果与长视频扩展性

同义与逆谓词改写及正负 1 s 抖动保持 98.4 分以上，而否定降至 50.0 分，500 s 平移降至 31.1 分，事实类型翻转降至 75.5 分，展平嵌套降至 54.0 分，标签级关系 F1 在多处改变含义时仍为 100.0 分。与嵌入相似度或大模型裁判相比，词法匹配仅低 0.5 分至 1.1 分且保序，与图问答 Kendall 相关达 0.77。公平性上测试集 400 个视频含 91 个长于 5 min 的视频，显著性以 10,000 次配对自助判定，单轮差约 1.4 分才算显著。下表为流式生成的核心对比。

| System | EMG-Score | Component F1 Rel | Component F1 Conv | EMG-F1 | Test, by duration ≥5 min |
| --- | --- | --- | --- | --- | --- |
| Qwen3.5-27B | 5.3 | 1.9 | 7.2 | 6.2 | 4.2 |
| Qwen3.5-122B-A10B | 8.1 | 2.6 | 13.0 | 9.4 | 5.2 |
| SFT-2B | 19.4 | 10.6 | 31.2 | 19.8 | 10.7 |
| RL: MemAgent credit [114] | 23.3 | 12.0 | 38.0 | 23.7 | 16.4 |
| RL: PRPO step groups [36] (graph-only PRPO) | 23.6 | 12.7 | 38.7 | 24.1 | 16.1 |
| StreamEMG-2B (PRPO step groups + mask-token grounding) | 23.9 | 13.0 | 39.2 | 24.2 | 16.7 |

在展示的六行中，2B 流式有监督得 19.4 分，图奖励多轮强化后步骤组达 23.6 分，叠加掩膜奖励的 StreamEMG 达 23.9 分，超越单遍强化 17.6 分与零样本 Qwen3.5-122B-A10B 8.1 分。顶层关系从 10.6 分升至 13.0 分，对话从 31.2 分升至 39.2 分，长视频段从 10.7 分升至 16.7 分。原文完整表 5 另报告 9B 下 MemAgent 25.2 分略高于 StreamEMG-9B 24.4 分，是展示范围内唯一未胜出项。分块本身带来明显增益，而单遍模型在长视频上急剧下滑。下图展示随视频时长的变化与记忆开销。

[![原论文 Figure 5：StreamEMG scales to long videos with bounded memory (test).](https://arxiv.org/html/2612.07782v1/analysis.svg)](https://arxiv.org/html/2612.07782v1/analysis.svg)

*论文图 4：长视频扩展性：随 durations 的分数变化、每轮词元开销与相对分块有监督的增益（原论文 Figure 5）。*

左图按时长分桶显示零样本随长度快速失效，单遍模型在 5 min 后跌落，而流式有监督与强化保持平缓，强化在多数时长桶中高于分块有监督。中图每轮输入词元稳定在有界区间，全图记忆则线性增至 43k 词元。右图箭头标出 StreamEMG 相对分块有监督的整视频增益，长视频段增益最明显。代价是长视频仍远低于短视频水平，记忆误差随块累积，且训练仅用 5 min 内视频，测试长视频来自未见来源，泛化条件较为严格。

### 奖励因果性输入依赖与结构化检索优势的分解验证

为分离平衡与因果前缀的作用，短视频设定下固定步骤组结构仅替换势函数。参考的平衡因果前缀得 22.6 分，微平均降 0.6 分，加性效用降 1.4 分且顶层关系从 12.7 分跌至 8.5 分，每轮关系动作从 4.96 个跌至 1.76 个，全图评分降 0.7 分且验证集降 1.5 分。下表列出 4 种势函数的测试分、差值、关系分与产出密度。

| Potential Φ | Test | Δ test | Rel | R/t |
| --- | --- | --- | --- | --- |
| Balanced, 𝒢≤k∗ | 22.6 | – | 12.7 | 4.96 |
| Micro EMG-F1 | 22.0 | −0.6 | 11.0 | 3.74 |
| Additive utility | 21.2 | −1.4 | 8.5 | 1.76 |
| Balanced, full 𝒢∗ | 21.9 | −0.7 | 11.9 | 4.66 |

结果说明关系需在同组件内竞争，省略难关系不再有利，因果前缀避免幻觉未来。输入消融中移除语音使 23.9 分跌至 7.6 分，空轮达 41.7%，移除画面跌至 16.3 分，移除屏上文字跌至 20.2 分，语音为最强信号。记忆消融中无记忆跌至 15.8 分，真值记忆升至 35.2 分，差距 11.4 分且随长度扩大，早期身份错误为主因。像素定位上掩膜词元 39.2 分高于文本框 36.1 分，9B 进一步至 41.2 分。下表检验结构化索引的检索价值。

| System | Judge | Silver |
| --- | --- | --- |
| StreamEMG, hand-written SQL | 79.6 | 81.0 |
| StreamEMG, LLM-generated SQL | 72.5 | 75.0 |
| Qwen3-VL-Embedding-8B (frames + ASR) | 62.4 | 63.8 |
| Qwen3.5-122B descriptions + BM25 | 70.5 | 72.5 |
| Transcript keyword matching | 66.9 | 66.8 |
| GT graphs (reference) | 82.3 | – |

在展示的检索对比中，手写结构化查询得 79.6 分，大模型生成查询得 72.5 分，视频嵌入得 62.4 分，描述加 BM25 得 70.5 分，转写关键词得 66.9 分，真值图参考为 82.3 分。优势集中于结构类与计数类，控制类差距较小。针尖搜索中 0.5 h、1 h、2 h 命中率分别为 87.7%、86.7% 与 85.9%，高于长上下文转写加帧的 84.0%、81.2% 与 78.8%，且随长度衰减更慢。原文完整 Table 9（本精简表未列出）另在 4 h 与 7 h 上保持领先，流式无边界运行时仍具优势。

消融亦揭示代价与失效。9B 下 StreamEMG 图分不及同设置 MemAgent，掩膜奖励未显著改变图分，文本框加奖励亦无图分增益。甲骨文修复显示找回漏检主客体的顶层关系可加 11.3 分，纠正说话人可加 5.6 分，而修谓词或时间至多加 0.4 分，说明瓶颈在实体与说话人识别。显著性上组内 3 轮步骤组差异均在噪声内，GiGPO 低 1.4 分显著落后。评测无人工听测，仅以自动对齐与大模型问答及事实核验佐证，计数与立场类仍待加强。

### 假设边界未验证场景与复现选型指南

结论成立依赖若干明确假设。语料为英语广播政治内容，银标准图由 GPT-5.6 智能体与 SAM 3 自动产生，未经人工逐条修改，44 条规则仅拦截结构错误，语义错误仍可能残留。事实类型仅记录主张被说出，不验证真伪，专名仅在音画证据支持时写入，不做跨视频人脸识别。指标为词法一对一匹配，对未收录改写天然偏严，但附录显示嵌入与裁判仅抬升 0.5 分至 1.1 分且保序。

未验证范围包括长视频误差累积、私人人物隐私与许可。流式图以全量计分并作为后续条件，早期身份复用错误会在后续轮次延续，真值记忆可恢复长视频大部跌落。记忆差距在 10 min 至 20 min 段达 16.9 分，显著大于短视频。数据含素人镜头，发布需经许可与隐私审查，附录示例已避开未成年人内容。立场与 hedged 主张等探索类别及 7 h 以上广播流仍需更多检验。

复现需对齐三件事。数据与切分是否一致，训练是否区分全长有监督与短于 5 min 强化，评测是否用预测记忆而非真值记忆。关键设置为输入窗 60 s 步长 55 s、记忆上限 80 节点加 40 关系加 8 对话、提示 14,336 词元与响应 4,096 词元。原文未披露代码与权重下载，第三方 Codex 链接仅说明智能体运行环境，不代表作者资源已公开。预处理需固定 1 fps 上限 240 帧、Whisper 转写与 RapidOCR 记录编号，否则证据对齐无法复现。

选型上若输入含语音应优先流式结构，纯视觉或无语音时需补足画面与字幕线索，否则对话与嵌套几乎归零。长视频务必使用有界记忆，单遍仅适合 1 min 内片段。像素定位优先掩膜词元而非文本框，文本框经分割转换损失较大。下游检索可用手写查询获得上限，大模型写查询约损失 7 分，生成图务必连同事实类型与证据呈现，不可作为已核验事实直接引用。试听与定性图可对照说话人归属与跨块复用现象检查，不宜虚构听感。

评测稳定性与记忆开销已有明确刻度。显著性采用按视频配对自助法，以同一 10,000 次重采样比较分差，单次运行之间约 1.4 分方可视为超出抽样波动。流式记忆每轮保持 6.1k 至 7.4k 词元，首个 18 min 若单遍读入则达 43k 词元，约为 6.8 倍。有界记忆只保留最可能被引用的 80 个顶层非对话节点、40 条活动关系与 8 个近期对话，真值记忆可把 2B 模型从 23.9 分抬至 35.2 分，说明长视频跌落多源于记忆中的早期身份错误，而非单纯丢失信息。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：EMG-5K 共 5,137 个视频 281.9 h，训练 4,587 个视频 242.6 h，验证 150 个视频 10.3 h，测试 400 个视频 29.0 h，长于 5 min 的测试视频 91 个，强化仅用短于 5 min 的 4,196 个训练视频。
- **算力与训练耗时**：单节点 8 张 H200 显卡，基于 verl 与 vLLM 实现，有监督 2 轮 556 步，强化 100 步，每步 12 个视频，每轮采样 8 个候选。
- **核心超参数与配置**：有监督学习率 2B 为 2e-5、9B 为 1e-5，强化学习率 1e-6，组内归一 epsilon 1e-6，截断下限 0.2 上限 0.28，熵奖励 1e-3，非法罚重 0.25，未闭合罚重 0.05。
- **推理速度与部署开销**：每轮输入窗 60 s 至多 24 帧，输出至多 4,096 词元，测试贪心解码，有界记忆每轮约 6.1k 至 7.4k 词元，前 18 min 全图记忆可达 43k 词元。
- **开源产物与协议状态**：原文未披露代码与权重下载及可直接运行系统，附录仅说明数据来自网络与档案馆且需许可审查，第三方链接不代表作者资源已公开。
- **附录与补充材料要点**：附录给出 17 组来源与切分统计、44 条结构规则、指标对齐与扰动验证、问答与事实核验、记忆误差累积、像素定位全表、检索与针尖搜索细节及定性对比。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07782v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：分块流式编辑显著优于单遍与零样本，StreamEMG-2B达23.9高于分块SFT的19.4与单遍GRPO的17.6，长视频退化明显收窄。

- 核心优势：平衡因果前缀消融因果链完整，每轮关系动作数从4.96降至1.76时顶层关系F1同步下降，掩码词元39.2优于文本框36.1。

- 核心优势：EMG-Score扰动元评测中同义保持98.4而标签F1仅51.8，否定与大偏移显著惩罚，下游手写SQL检索nDCG达79.6。

- 主要短板：宣称流式处理任意时长却未提供RTF、前瞻延迟与硬件规格实测，仅以词元量对比代替部署证据，属口头声称。

- 主要短板：银标签全由专有智能体生成未经人工逐条修正，英文广播政治为主且强化学习仅用短于5分钟视频，早期身份错误累积。

- 主要短板：摘要2B写作23.6而主表StreamEMG-2B为23.9未在摘要说明掩码奖励口径，图问答与核查依赖同家族Qwen3.5-27B裁判且一致性仅抽样验证。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
