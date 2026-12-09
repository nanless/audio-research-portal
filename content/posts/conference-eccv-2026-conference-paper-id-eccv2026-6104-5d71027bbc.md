---
title: "Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length"
date: 2026-11-29
draft: false
description: "针对大扩散模型顺序去噪慢与长时漂移的矛盾，Live Avatar 以两阶段因果蒸馏加含噪历史与时间步强制并行流程，在 5 张 H100 GPU 上实现 45.2 FPS 与 1.21 s 首帧延迟并在超过 5 分钟的长视频上保持质量，代价是依赖静态场景先验与多卡及内核优化。"
tags: ["知识蒸馏", "实时处理", "流式处理", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "流式实时音频驱动数字人如何实现万秒稳定生成"
paper_digest_original_title: "Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6104"
paper_digest_workbench_source_sha256: "277c4434d11654b7543a1c3e62ff1a5fcd9739d80910c9fb00fe5b4c6a7dd231"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6104"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对大扩散模型顺序去噪慢与长时漂移的矛盾，Live Avatar 以两阶段因果蒸馏加含噪历史与时间步强制并行流程，在 5 张 H100 GPU 上实现 45.2 FPS 与 1.21 s 首帧延迟并在超过 5 分钟的长视频上保持质量，代价是依赖静态场景先验与多卡及内核优化。"
paper_digest_reader_sections: [{"heading":"音频驱动数字人为何难以兼顾实时流式与万秒稳定","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段因果蒸馏如何把双向大模型改成流式少步模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"含噪历史与时间步强制为何能抑制漂移并实现多卡并行","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"短视频保真与长视频不崩的结论在何种评测前提下成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"效率与稳定性拆解证明了哪些因果归因","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"静态先验与约 3 秒端到端延迟带来哪些选型边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Science and Technology of China, China","Qwen Applications Business Group of Alibaba, China"],"name":"Yubo Huang"},{"affiliations":["Qwen Applications Business Group of Alibaba, China","Beijing University of Posts and Telecommunications, China"],"name":"Hailong Guo"},{"affiliations":["Qwen Applications Business Group of Alibaba, China","Zhejiang University, China"],"name":"Fangtai Wu"},{"affiliations":["Monash University, Australia"],"name":"Weiqiang Wang"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Shijie Huang"},{"affiliations":["Zhejiang University, China"],"name":"Qijun Gan"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Shifeng Zhang"},{"affiliations":["University of Science and Technology of China, China"],"name":"Lin Liu"},{"affiliations":["University of Science and Technology of China, China"],"name":"Sirui Zhao"},{"affiliations":["University of Science and Technology of China, China"],"name":"Enhong Chen"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Jiaming Liu"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Steven Hoi"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"46f1334e5657af92d659ab4ca1b4b587e8de7e4a63354015411941f688aad87c","url":"/audio-research-portal/client/papers/2026-11-29/conference-5d71027bbccc2ab96e4e9af6/citation.bib"},"citation.json":{"sha256":"2ac85b3b96ffc5d671d11c732d6cd27d4aada0964f0471dfb3599c56ea7e30ec","url":"/audio-research-portal/client/papers/2026-11-29/conference-5d71027bbccc2ab96e4e9af6/citation.json"},"citation.ris":{"sha256":"9e9646f90fa4eecab6aefd7555d8756cccc35e553127ab96f01e9fd30c411f7c","url":"/audio-research-portal/client/papers/2026-11-29/conference-5d71027bbccc2ab96e4e9af6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"14715f7154582260a675dd9050689d79743799545b52cc593a237f50ff913929","url":"/audio-research-portal/client/papers/2026-11-29/conference-5d71027bbccc2ab96e4e9af6/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6104"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6104"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d6523243fc9877cce61fbc82a99cc75c91be1c5587225552aff8bd6fe286bbb7"
paper_digest_api_reader_plan_sha256: "3717703ee71e4d21547aac720cca0aca1115180df7330248cecf445b200006f4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "93699edc712562268b0add81e66c7b7c4a5b83008dc3abe39740255b29c7eed8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "652d096119ae988188a78136ced30e0627c12f6b971f76325d5fe52841f9ce31"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c2e5c1e6a7fbe6ad390db9ac40fcdf105a7bd7a964882d99936505e66e0c029b"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 流式实时音频驱动数字人如何实现万秒稳定生成

> 英文题目：*Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6104`
> Track：Spotlight



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6104) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 8.4/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yubo Huang：University of Science and Technology of China, China；Qwen Applications Business Group of Alibaba, China
- Hailong Guo：Qwen Applications Business Group of Alibaba, China；Beijing University of Posts and Telecommunications, China
- Fangtai Wu：Qwen Applications Business Group of Alibaba, China；Zhejiang University, China
- Weiqiang Wang：Monash University, Australia
- Shijie Huang：Qwen Applications Business Group of Alibaba, China
- Qijun Gan：Zhejiang University, China
- Shifeng Zhang：Qwen Applications Business Group of Alibaba, China
- Lin Liu：University of Science and Technology of China, China
- Sirui Zhao：University of Science and Technology of China, China
- Enhong Chen：University of Science and Technology of China, China
- Jiaming Liu：Qwen Applications Business Group of Alibaba, China
- Steven Hoi：Qwen Applications Business Group of Alibaba, China

## 📌 核心摘要

**问题与瓶颈：** 音频驱动人像视频生成以单张参考图像与连续音频流为输入，输出与口型、表情和头部动态对齐的逼真人脸视频。现有扩散路线依赖双向注意力与数十步串行去噪，难以逐块流式输出。长程自回归展开时，干净历史缓存逐帧继承伪影，真实参考图与模型生成流形之间的分布偏差持续累积，汇点帧与当前块的相对位置漂移又削弱身份锚定，导致数分钟内出现身份漂移与色彩退化。另一重矛盾是实时与保真难以兼得，蒸馏后 14B 模型单卡仅约 5 FPS，常规 4 卡序列并行仅约 6 FPS，而实时方案多依赖 0.2B 级小模型或非迭代生成，牺牲视觉质量。

**核心思路与方法架构：** 与最接近的 Wan-S2V 双向教师相比，实质增量是两阶段因果蒸馏加噪声历史约束与流水线重参数化，保留教师主干与音频条件能力。单条样本以 720 × 400 分辨率、84 帧进入因果三维变分自编码器，每 3 个潜变量组成 1 个块，滚动键值缓存窗口为 4 个块并常驻 1 帧汇点帧。第一阶段做扩散强制预训练，块内全注意力而块间严格因果，冻结的 FramePack 编码器提取的运动帧经流匹配前向加噪提供时序上下文。第二阶段移除运动帧编码器，学生从第一阶段初始化并以 LoRA 更新，教师分数与伪分数分支从 Wan-S2V 初始化，键值缓存只存与当前块相同噪声水平的含噪表示，迫使动态线索取自噪声历史而身份外观取自干净汇点帧。时间步强制使每个去噪步与本地缓存噪声对齐，既抑制高频伪影与闪烁，也让每张 GPU 固定负责一个时间步，把串行链转为异步空间流水线，支持流式逐块生成与变分自编码器并行解码。

**关键实验与核心代价：** 在包含 100 个约 10 s 样本的 GenBench-ShortVideo 与包含 15 个超过 5 分钟视频的 GenBench-LongVideo 上，用 Q-Align 感知质量 IQA 与美学 ASE、口唇同步 Sync-C 与 Sync-D、DINOv2 身份相似度 Dino-S 与吞吐 FPS 评价。短视频上本方法 IQA 为 4.51，高于教师 Wan-S2V 的 4.29 与 OmniAvatar 的 4.49，Sync-C 为 7.03，高于 OmniAvatar 的 6.77，Dino-S 为 0.96，低于面部编辑路线 Ditto 的 0.99，FPS 为 45.2，高于 Ditto 的 21.80。长视频上本方法 ASE 从 3.44 变为 3.42、IQA 从 4.51 变为 4.76、Dino-S 从 0.96 变为 0.97，保持稳定，而 OmniAvatar 从 3.53 / 4.49 跌至 2.36 / 2.86，Dino-S 跌至 0.66，但其 Sync-C 达 8.00，高于本方法的 7.16，论文指出这可能源于身份约束丢失后同步分数虚高。消融显示去掉含噪历史后 ASE / IQA 跌至 2.90 / 3.88、Dino-S 跌至 0.81，去掉自适应汇点后 ASE 跌至 3.13 并出现灰化，去掉滚动位置编码后 Dino-S 从 0.97 跌至 0.86。代价方面 4 步去噪在 5 张 H100 GPU 上达 45.2 FPS 与 1.21 s 首次帧时间，2 步时同步降至 6.41，运动帧脚手架使第二阶段约 500 步收敛而基线需约 2,500 步。评测均为神经代理指标与同步分数，未报告人工 MOS / CMOS 听测与主客观一致性分析。

**适用边界与深读导览：** 结论成立依赖静态场景先验，即人物与背景基本稳定，汇点帧可长期提供外观，快速运动或场景切换未被验证。论文脚注明确实时指生成吞吐超过播放速度，而非端到端对话延迟，端到端延迟约 3 s，含网络传输，不满足无缝双向交互，10,000 s 外推结果仅在补充材料中提及，正文未展示曲线。项目页 <https://liveavatar.github.io/> 可对照长时稳定性现象，但不应视为定量证据。深读可查下方方法概述和架构中的两阶段训练与流水线并行，实验结果中的主表与长程消融，细节详述中的训练与推理配置。

## 🔗 开源与复现资源

- 论文所列链接：<https://liveavatar.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频驱动数字人为何难以兼顾实时流式与万秒稳定

#### 任务界定与实时含义

音频驱动数字人任务以 1 张参考图、1 路音频流与 1 段文本提示为输入，逐帧合成照片级人脸视频，要求口型、表情与手势与音频保持同步，应用覆盖虚拟现实、直播与数字助手。模型把联合分布按块分解，每 3 个隐变量组成 1 块，当前块同时依赖汇聚帧外观、对应块音频嵌入与提示嵌入以及滚动历史。全文把实时定义为生成吞吐超过播放速度，即每秒帧数达到 24 帧以上，而非对话往返延迟。14B 量级双向模型天然需要多步顺序去噪，难以直接用于无限时长流式交互。无限长指无重置条件下持续生成数千秒，单块小误差会被后续块继承，这是后续两难的起点。

#### 长时与实时双重矛盾

第一个矛盾是长时一致性。自回归生成把每一块细微瑕疵传给下一块，数分钟内出现身份漂移与色彩伪影。仅用滚动历史延长时域并不能阻止崩溃，原文把失效归为 3 类。测试时条件漂移指汇聚帧与当前块相对位置逐渐偏离训练设置，分布漂移指真实参考图与模型生成流形存在持续偏差，误差累积指清晰缓存逐帧继承高频细节中的伪影。已有自强制方法缩小训练测试差距但分钟级仍退化，原生长时训练面向文本到视频且难以扩展到 14B 量级。

第二个矛盾是实时与保真权衡。大模型多步去噪本身缓慢，蒸馏后 14B 模型在单卡上仅约 5 FPS，在 4 卡顺序并行下仅约 6 FPS。现有实时方案绕开迭代瓶颈，采用非迭代生成或极小模型，例如 0.2B 量级方法，以牺牲保真为代价。轻量 1.3B 模型加激进量化同样损失质量。对比显示 5B 的 Hallo3、1.3B 的 StableAvatar 与 14B 的 Wan-S2V 均未同时实现流式、实时与无限长，调和三者仍是开放问题。

#### 两阶段与并行思路

方法上先把双向预训练模型改造为因果流式模型，第一阶段用块独立噪声与因果遮罩做流匹配预训练，并以含噪运动帧提供辅助时序上下文，第二阶段撤掉运动帧改用滚动历史做分布匹配蒸馏，两者功能对等带来 5 倍收敛加速。推理时含噪块与其历史保持相同噪声水平，既减少帧间闪烁，又使每卡固定负责一步成为可能，这是理解后文长时稳定与加速设计的关键衔接。

#### 基准缺位与评测前提

评测层面同样缺位，缺乏超过 5 分钟的标准化长视频基准。为此原文构建 GenBench，短集包含 100 个约 10 秒样本，长集包含 15 个超过 5 分钟视频，覆盖写实人类、动画角色与拟人化非人类，包含正面与侧面、半身与全身构图，用于检验域外泛化。训练使用 AVSpeech 谈话头数据集，仅保留超过 10 秒片段，得到 40 万训练样本。测试集借助大语言模型、图像模型与语音合成模型合成，风格与构图刻意拉开差距，避免只在域内自证效果。

质量与同步需分开理解。感知质量与美学采用 Q-Align 评价，同步采用口型同步置信与距离，身份一致采用图像特征余弦相似度，速度采用每秒帧数与首帧延迟。域内评测因有真值视频还可计算生成分布距离，长集则重点看质量是否随时间下滑。短集上多数基线尚能维持外观，长集上外观崩溃会连带同步虚高，因此必须三者并看，这直接决定后文对最优与平衡的判断。

### 两阶段因果蒸馏如何把双向大模型改成流式少步模型

与最近的 Wan-S2V 教师模型相比，实质增量是把双向多步模型改成因果少步流式模型。第一阶段沿用扩散强制范式，分块独立加噪并施加块内全注意、块间严格因果的掩码，以标准流匹配损失训练。第二阶段沿用自强制分布匹配蒸馏，逐块去噪并以滚动 KV 缓存为条件。关键改动有三，引入含噪运动帧作为支架桥接两阶段，去掉清晰缓存刷新前向而始终只存含噪历史，要求当前块与其历史缓存保持相同噪声水平，第二阶段收敛因此加速到约 500 步。

#### 两阶段数据走向导读

为看清两阶段数据走向，可先看训练框架图。上半为第一阶段，下半为第二阶段，注意左侧条件输入、中间噪声块与右侧损失的箭头关系，以及黄色虚线框内从运动帧到 KV 缓存的替换。图中同时给出块级噪声水平与块级因果掩码，是理解因果约束与噪声调度的关键。

[![原论文 Figure 1：The Live Avatar Training Framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-1.png)

*论文图 1：两阶段训练框架：第一阶段含噪运动帧预训练与第二阶段自强制蒸馏的缓存替换（原论文 Figure 1）。*

上半黄色框标注历史含噪处理，运动帧经噪声注入后与参考图、音频与提示一起送入条件编码器，中间 3 组块分别处于不同噪声水平，记为不同时刻的块隐变量。右上块状掩码以深浅方格表示可见范围，输出经 DiT 模型由流匹配损失监督。下半生成器逐块输出下一块并拼成完整展开，真实分支冻结而伪造分支可训，两者差值形成分布匹配蒸馏损失并以虚线回传梯度。KV 缓存同样经噪声注入后回送生成器，块索引处的循环箭头表示逐块自回归展开，噪声一致性在两半图中均有强调。

#### 1 秒样本的张量走向与冻结边界

以 1 秒驱动片段为例，全文固定分辨率为 720×400 与 84 帧，视频经因果三维变分自编码器压缩为时间隐变量，每 3 个隐变量组成 1 块，KV 缓存窗口为 4 块，对应 12 个历史隐变量，另设 1 个汇聚帧提供外观。当前块记为 \(B_t^i\)，下标为去噪步，上标为块序号，附带第 \(i\) 块音频嵌入与提示嵌入。原文未披露音频采样率与隐变量通道维度，推理时当前块与历史缓存保持相同噪声水平，这是兼顾质量与速度的关键约束。

第一阶段从 Wan-S2V 权重初始化，运动帧编码器沿用其中冻结的 FramePack 编码器，每帧独立按流匹配前向加噪，噪声水平在 0 到 1,000 间均匀采样。第二阶段去掉该编码器，教师真实分支与伪造分支均从 Wan-S2V 初始化，学生从第一阶段初始化，仅以低秩适配训练，秩为 128，缩放系数为 64。训练在 128 张 H100 GPU 上进行，第一阶段 25,000 步，第二阶段 500 步，每卡批量为 1，学生学习率为 0.00001，伪造分支为 0.000002，采用分片数据并行与梯度累积缓解显存。

### 含噪历史与时间步强制为何能抑制漂移并实现多卡并行

含噪历史的设计基于静态场景先验。数字人交互中除表情、手势与轻微背景变化外，画面大体不变，汇聚帧足以提供身份与外观，历史只需传递低频运动。高斯噪声如同低通滤波，压制高频细节中的累积伪影，保留低频运动结构，迫使模型向清晰汇聚帧取身份、向含噪历史取动态，形成解耦。含噪边缘分布向高斯先验收缩，占据更紧致的隐空间，不易滑出数据流形。同时要求当前块与其历史缓存保持相同噪声水平，显著减少帧间闪烁，这也为多卡并行创造了条件。

#### 并行示意图导读

要理解顺序去噪如何变为空间并行，可先看并行示意图。左侧为时间步到显卡的固定映射，中间为随运行时间展开的块网格，右侧为 3 种通信方式的速度标记，注意预热区与全流程区的分界与绿色箭头的传递方向，以及每块标注的索引与时刻含义。

[![原论文 Figure 2：A visual illustration of Timestep-forcing Pipeline Parallelism (TPP).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-2.png)

*论文图 2：时间步强制并行流程：预热填充后多卡同时去噪的空间展开与通信代价（原论文 Figure 2）。*

左栏标明 \(t_4\) 到 \(t_3\) 由第 0 卡执行，直至变分自编码器解码由第 4 卡承担，中间网格横轴为运行时间，纵轴为去噪深度。首块逐级下传填满流程后进入全流程流式区，各卡同时处理不同块的固定步骤，例如第 2 卡恒做 \(t_2\) 到 \(t_1\)。右栏以对号与错号区分 3 种代价，复用本地 KV 缓存极快，只传隐变量较快，跨卡传 KV 缓存较慢，图中以虚线与实线箭头区分三者，慢速分支在设计中被完全避免。

#### 系统实现与加速代价

另两种策略分别针对分布漂移与条件漂移。自适应汇聚槽在首块生成后，用模型自身的首个生成隐变量替换用户真实图作为持久汇聚帧，使条件留在生成流形内，消除真实与生成分布的持续偏差，去掉后出现进行性色彩失活，画面发灰，美学从 3.42 跌到 3.13。滚动位置编码将汇聚帧常驻 KV 并以可控偏移调整时间距离，使其与当前块的相对位置与训练一致，不刚性约束局部运动，去掉后身份相似度从 0.97 跌到 0.86，发丝与面部可见变化，两者细节原文指向补充材料。

并行流程把吞吐决定因素从多步求和变为单次去噪前向，理想加速比与去噪步数成正比，且只传紧凑隐变量，带宽需求小。每卡维护本地滚动 KV 缓存，无需跨卡通信，变分自编码器解码卸载到专用卡避免阻塞。叠加 FP8 量化、FlashAttention-3、融合核、编译优化、低秩权重合并与特征缓存的流式解码，最终在 5 张 H100 GPU 上达到 45.2 FPS 的吞吐与 1.21 s 的首帧延迟，函数评估次数从 80 次降到 4 次。该设计对因果扩散模型通用，不要求蒸馏模型，也不要求特殊硬件，只要求单卡能完成单步去噪。

### 短视频保真与长视频不崩的结论在何种评测前提下成立

训练用 AVSpeech 经预处理保留长于 10 秒的 400,000 个样本，评测用 GenBench 短集 100 个约 10 秒样本与长集 15 个超过 5 分钟视频，测试集以 Gemini-2.5 Pro、Qwen-Image 与 CosyVoice 合成，覆盖写实人类、动画角色与拟人化非人类，包含正面与侧面、半身与全身构图。分辨率固定为 720×400，单 H100 节点上顺序并行方法用最大并行，其余保持官方默认。指标中美学与感知质量用 Q-Align 评估，同步用 Sync-C 越高越好与 Sync-D 越低越好，身份用 DINOv2 余弦相似度，速度用 FPS 与首帧延迟，时域一致性辅以 T.Flicker。全文未报告人工听测与置信区间，仅为神经代理与同步分数，域内 AVSpeech 的 FID 与 FVD 因有真值视频另见补充材料。

#### 定性对比导读

为直观对比长时退化，可先看定性对比图。左右两大区各有三行方法与三列时刻，上方为 2 秒、200 秒与 400 秒的人像，下方为感知质量与同步分数随时间变化的折线，注意背景偏色与噪点及曲线的骤降点，以及面部编辑模型与全视频生成模型在编辑区域标注上的差异。

[![原论文 Figure 3：Qualitative comparisons with state-of-the-art methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-3.png)

*论文图 3：长时定性对比：三时刻人像稳定性与质量同步随时间变化曲线（原论文 Figure 3）。*

左上教师模型在 400 秒出现明显青色偏色与侧脸畸变，右上 OmniAvatar 在 200 秒已偏橙，在 400 秒布满彩色噪点。Ditto 仅编辑面部区域因而背景稳定，但同步偏弱，图注以虚线标出编辑区域。Hallo3 为面部特写相对稳定。底部感知质量曲线中紫色分支随时间骤降，其余多保持平稳，本方法在三时刻均保持衣着与背景稳定。同步曲线中粉色分支先跌后升，但结合其身份崩溃看同步虚高，本方法同步保持中高位且身份未崩，形成更均衡的轮廓，任何全面高于的说法都需排除这些例外。

#### 短长集数字与成立前提

短集上本方法感知质量为 4.51，为同组最高，美学为 3.44，次于 OmniAvatar 的 3.53 与 StableAvatar 的 3.52。身份为 0.96，次于面部编辑模型 Ditto 的 0.99，后者保留参考脸更多。同步为 7.03 与 8.30，与 OmniAvatar 的 6.77 与 8.22 相当。教师 Wan-S2V 仅为 3.36 与 4.29，蒸馏后反超教师，原文解释为分布匹配蒸馏收缩输出分布并兼具强化学习效应。速度为 45.2 FPS，远超 Ditto 的 21.80 FPS 与其余不足 1 FPS 的方法，用约 70 倍参数实现 2 倍以上吞吐，体现蒸馏、并行流程与内核优化的叠加效果。

长集上多数方法相对短集明显退化，OmniAvatar 美学从 3.53 跌到 2.36，感知从 4.49 跌到 2.86，身份从 0.95 跌到 0.66。Wan-S2V 从 3.36 与 4.29 跌到 2.63 与 3.99，Hallo3 从 3.12 与 3.97 跌到 2.65 与 4.04，Echomimic-V2 因不支持长视频推理未进入长集。本方法从 3.44 到 3.42 与 4.51 到 4.76 基本持平，身份从 0.96 升到 0.97。同步为 7.16，次于 OmniAvatar 的 8.00，但后者已失身份约束，同步虚高。结论成立前提是固定分辨率与 5 卡并行加内核优化，代价是训练需 128 卡且推理需 5 张 H100 GPU，单卡远未实时，且长集仅 15 个视频，方差与失效案例覆盖有限。

### 效率与稳定性拆解证明了哪些因果归因

推理效率拆解从 80 次函数评估与 0.29 FPS 起步，蒸馏去掉分类器无关引导后降到 5 次评估，达到 3.66 FPS。4 卡顺序并行因每块仅 3 个隐变量序列短，仅提到 4.50 FPS。时间步强制并行流程将评估降到 4 次并省去清晰缓存前向，达到 10.16 FPS。再加变分自编码器并行到 20.88 FPS，最终加内核优化到 45.2 FPS 与 1.21 s 首帧延迟。首帧延迟在中间步骤曾从 3.94 s 升到 4.73 s，说明流程填充带来预热代价，吞吐与延迟需分开看。

#### 视觉消融导读

为定位 3 种策略各自修复的失效模式，可先看视觉消融图。左右各为一个人物场景，每组从左到右依次为参考图、完整方法与去掉 3 种策略的结果，注意中间列的严重失真与右侧两列的细微差异，以及背景与肤色的保持程度。

[![原论文 Figure 4：Visual ablation of long-horizon stability components on long video generation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/400a3dcb0fa5/figure-4.png)

*论文图 4：长时稳定性消融：去掉含噪历史等策略后的人像崩坏示例（原论文 Figure 4）。*

左组为涂鸦墙前戴黑帽青年，右组为游乐场条纹衫儿童，两组图中完整方法与参考图在发型、肤色与背景上最接近。去掉历史含噪缓存的一列出现蓝白相间的强烈反色与结构崩解，人脸几乎不可辨。去掉滚动位置编码与自适应汇聚槽的两列初看接近完整方法，但结合原文长视频与数字看，前者身份漂移，后者色彩失活，像素上需放大发丝与面颊才能辨别，说明含噪历史是主因，另两者为辅，任何单一策略都不能维持 10000 秒稳定。

#### 数字归因与步数缓存选择

长集消融中去掉含噪历史退化最重，美学从 3.42 跌到 2.90，感知从 4.76 跌到 3.88，身份从 0.97 跌到 0.81。去掉汇聚槽美学跌到 3.13，去掉位置编码身份跌到 0.86。三者同步分数分别为 7.25、7.29 与 7.14，均与完整方法的 7.16 接近，其中去掉位置编码的 7.29 反超完整方法，说明同步单项不能证明整体最优，评价需三项同看。

去噪步数从 2 步到 4 步，美学从 3.37 到 3.44，感知从 4.25 到 4.51，同步从 6.41 到 7.03，吞吐恒为 45.2 FPS，首帧延迟从 0.68 s 增到 1.21 s。步数少时早期运动关键去噪预算不足，同步损失最大。缓存噪声对比中清晰缓存时域一致性仅 0.876，固定噪声为 0.891，时间步强制达 0.971 且为唯一兼容多卡流程的方案。运动帧支架使第二阶段从约 2,500 步收敛缩短到约 500 步，实现 5 倍加速且终值质量无损，证明廉价支架与昂贵展开的功能等价。

### 静态先验与约 3 秒端到端延迟带来哪些选型边界

#### 先验依赖与外推边界

三策略依赖静态场景先验，即人物与背景大体不变，汇聚帧足以锚定外观，历史只传运动。若场景剧烈切换或多人交互，该解耦可能失效。原文明确随原生长时间训练可行，此类先验可能不再必要。训练仅用约 3 秒短片却外推到超过 10,000 秒，10000 秒证据原文指向补充材料，正文仅展示到 400 秒与超过 5 分钟长集。含噪缓存如低通滤波保留低频运动并抑制高频伪影，同时使隐分布更紧致，这是短片训练长片推理得以稳定的关键，复现时需在自有长音频上复测闪烁与偏色，不可默认任意场景都稳定。

#### 延迟代价与步数权衡

延迟层面首帧为 1.21 s，加网络传输后端到端约 3 s，不满足无缝双向交互严苛要求。吞吐虽达 45.2 FPS，但需 5 张 H100 GPU 与全套内核优化，单卡与 4 卡顺序并行分别仅 5 FPS 与 6 FPS。系统把去噪步分散到多卡，每卡固定负责一步，预热填满后多卡同时去噪不同块，另用专卡承担解码以免阻塞。内核优化涵盖低精度量化、注意力加速、融合算子、编译优化、低秩权重合并与特征缓存，缺少任何一项都难以达到标称吞吐。

步数选择上 2 步首帧仅 0.68 s，但同步从 7.03 跌到 6.41，4 步质量同步最佳而延迟最高。步数增加主要补足早期运动关键去噪预算，视觉增益相对平缓而同步提升明显。得益于多卡分步并行，每秒帧数不随步数变化，只有首帧延迟随步数增长，交互首包敏感时可降步数换延迟，质量敏感时保持 4 步，选型需权衡延迟与同步。

#### 复现核对与选型建议

复现核对需区分三件事，代码是否公开、权重是否提供下载、系统是否可直接运行。原文未披露三者状态，正文仅提及项目页链接，第三方可达记录不代表作者资源已公开。训练推理固定 720×400 分辨率与 84 帧，每 3 个隐变量 1 块，窗口 4 块，汇聚帧 1 个，低秩秩为 128，缩放系数为 64。训练用 128 卡，第一阶段 25,000 步，第二阶段 500 步，单卡批量为 1，学生与伪分数学习率分别为 1e-5 与 2e-6，附录藏有汇聚槽与位置编码细节与 10000 秒结果，复现长时稳定需对照补充材料实现，不能仅凭正文参数还原。

工程上若做固定机位客服播报类数字人且有多卡，可采用完整方法加 4 步与时间步强制流程。若只有单卡或端侧则需另寻轻量方案。若场景动态大或需频繁换背景，应先小规模验证身份保持。评测时应同时看感知质量、身份相似度与同步三者，不可单看同步，因身份崩溃会虚高同步。试听演示可对照长时偏色与闪烁现象与基线比较，不宜仅看单帧美学，短片训练长片推理外推务必在超过 5 分钟自有数据上验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频固定为 720×400 分辨率与 84 帧，每 3 个隐变量组成 1 块，KV 缓存窗口为 4 块，汇聚帧为 1 个，推理在 5 张 H100 GPU 上达到 45.2 FPS 的吞吐与 1.21 s 的首帧延迟，音频采样率通道与码率等原文未披露
- **训练与评测数据**：训练用 AVSpeech 经预处理保留长于 10 秒的 400,000 个样本，评测用 GenBench 短集 100 个约 10 秒样本与长集 15 个超过 5 分钟视频，覆盖写实人类动画角色与拟人化非人类等多种风格与正侧面半身全身构图
- **算力与训练耗时**：训练在 128 张 H100 GPU 上进行，第一阶段 25,000 步，第二阶段 500 步，每卡批量为 1，采用分片数据并行与梯度累积缓解显存，推理需 5 张 H100 GPU
- **核心超参数与配置**：优化器原文未披露，学生学习率为 0.00001，伪造分支为 0.000002，低秩秩为 128，缩放系数为 64，噪声水平在 0 到 1,000 间均匀采样，分辨率固定为 720×400
- **推理速度与部署开销**：14B 参数量下函数评估从 80 次降到 4 次，吞吐从 0.29 FPS 提升到 45.2 FPS，首帧延迟从 45.50 s 降到 1.21 s，含 FP8 量化与注意力优化等内核加速，显存占用原文未披露
- **开源产物与协议状态**：原文未披露代码权重数据是否公开与是否可直接运行，正文仅提及项目页链接，第三方可达记录不代表作者资源已公开，补充材料未说明许可与运行脚本
- **附录与补充材料要点**：补充材料包含自适应汇聚槽与滚动位置编码的实现细节，以及超过 10,000 秒生成的实验结果，正文长视频消融与域内指标部分结果也在补充材料中

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 8.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6104`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6104) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)
- Track：Spotlight

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：短视频IQA达4.51超越教师与OmniAvatar，长视频ASE/IQA/Dino-S保持稳定而基线全面崩溃，证据扎实。

- 核心优势：含噪历史与时间步强制既抑制伪影闪烁又使流水线无需跨卡传输缓存，去历史后质量身份全面退化验证因果性。

- 核心优势：流水线加并行解码与核优化达45.2 FPS与1.21s首帧且步数增加FPS不变，属14B首次实用实时流式。

- 主要短板：评测均为Q-Align等神经代理与同步分数，未报告人工MOS/CMOS/ABX及听众数与置信区间，主客观一致性无法判断。

- 主要短板：长视频仅15个合成域外样本且无统计不确定性报告，静态场景先验下动态遮挡与场景切换失效边界均未验证。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
