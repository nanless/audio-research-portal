---
title: "Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length"
date: 2026-11-29
draft: false
description: "针对 14B 扩散模型串行去噪缓慢与长时展开漂移的矛盾，Live Avatar 以两阶段因果蒸馏加只存含噪历史的键值缓存与按时刻分卡的流水线并行，在 5 张 H100 上实现 45.2 FPS 与 1.21 s 首帧时延以及超过 10,000 s 的稳定生成，代价是依赖静态场景先验与多卡部署且缺乏人工听测验证。"
tags: ["基准测试", "知识蒸馏", "实时处理", "流式处理", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "含噪历史与分卡流水线如何实现万秒级实时数字人"
paper_digest_original_title: "Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4171"
paper_digest_workbench_source_sha256: "277c4434d11654b7543a1c3e62ff1a5fcd9739d80910c9fb00fe5b4c6a7dd231"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4171"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对 14B 扩散模型串行去噪缓慢与长时展开漂移的矛盾，Live Avatar 以两阶段因果蒸馏加只存含噪历史的键值缓存与按时刻分卡的流水线并行，在 5 张 H100 上实现 45.2 FPS 与 1.21 s 首帧时延以及超过 10,000 s 的稳定生成，代价是依赖静态场景先验与多卡部署且缺乏人工听测验证。"
paper_digest_reader_sections: [{"heading":"音频驱动数字人为何难兼顾实时吞吐与万秒稳定","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段因果蒸馏如何把双向教师变为流式生成器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"含噪缓存与双重锚定为何能抑制万秒漂移","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"按去噪时刻分卡如何把串行去噪变为空间流水线","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"短视频保真与长视频不崩溃的证据与前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉哪一块会先崩溃的效率与稳定性诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"静态先验与延迟边界下的复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Science and Technology of China, China","Qwen Applications Business Group of Alibaba, China"],"name":"Yubo Huang"},{"affiliations":["Qwen Applications Business Group of Alibaba, China","Beijing University of Posts and Telecommunications, China"],"name":"Hailong Guo"},{"affiliations":["Qwen Applications Business Group of Alibaba, China","Zhejiang University, China"],"name":"Fangtai Wu"},{"affiliations":["Monash University, Australia"],"name":"Weiqiang Wang"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Shijie Huang"},{"affiliations":["Zhejiang University, China"],"name":"Qijun Gan"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Shifeng Zhang"},{"affiliations":["University of Science and Technology of China, China"],"name":"Lin Liu"},{"affiliations":["University of Science and Technology of China, China"],"name":"Sirui Zhao"},{"affiliations":["University of Science and Technology of China, China"],"name":"Enhong Chen"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Jiaming Liu"},{"affiliations":["Qwen Applications Business Group of Alibaba, China"],"name":"Steven Hoi"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"79300fda4e1b241bdcaabb9eff740170fbbeaa001b23c7ba3d91de874c85054a","url":"/audio-research-portal/client/papers/2026-11-29/conference-7050c52aa0d43036cc0bbc3e/citation.bib"},"citation.json":{"sha256":"b83f64291d1f62545f68e724c37cf28a9079a4c896782edb1b3fcfa87d1e02c5","url":"/audio-research-portal/client/papers/2026-11-29/conference-7050c52aa0d43036cc0bbc3e/citation.json"},"citation.ris":{"sha256":"dc61eae1e2ad1fa79027961f51f62a23736018cd1a257c431d62f0b61b5183bb","url":"/audio-research-portal/client/papers/2026-11-29/conference-7050c52aa0d43036cc0bbc3e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d1e3327179a93788b242c64b2c5c4eaf1916a42b54ac9bf2458a8dd5ae216c6b","url":"/audio-research-portal/client/papers/2026-11-29/conference-7050c52aa0d43036cc0bbc3e/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4171"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4171"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "53b96be860d40ea35fa9496fbf5220fa53e04426bb5fd8183438f779911fae5e"
paper_digest_api_reader_plan_sha256: "4d376a50bdce1f1a3b72f31278bb266551dfd71b0224d0533279ce219d7ca4e1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5731e60002354acf5ca3780b6a4470842fe8a692dfed207f743711c5694ed1b4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 含噪历史与分卡流水线如何实现万秒级实时数字人

> 英文题目：*Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4171`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4171) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 8.4/10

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

**问题与瓶颈：** 音频驱动人像生成以输入音频流与单张参考图为输入，输出与语音同步的光真实人脸视频，要求吞吐超过播放速度的实时、流式与无限时长生成，文中实时指生成吞吐超过播放速度（≥24 FPS），而非端到端对话延迟。现有大扩散模型依赖多步串行去噪，蒸馏前 14B 模型单卡仅约 5 FPS，且长时自回归通过干净历史缓存逐帧继承瑕疵，在数分钟内出现身份漂移与色彩伪影。已有自强制方法仍在分钟级快速退化，原生长时训练则面向文本到视频且难以扩展至 14B 规模，而小模型实时路线牺牲保真度，实时性、流式与长时稳定性难以兼得。

**核心思路与方法架构：** 与最接近的双向教师 WanS2V 相比，本文增量是将预训练模型蒸馏为因果少步流式模型并以有噪历史替代干净历史，同时以固定时间步并行打破串行采样。720×400 分辨率视频经因果 3D 变分自编码器（variational autoencoder, VAE）编码为隐变量，每 3 个隐变量组成 1 个块，当前噪声块与窗口 \(w=4\) 个块的有噪键值（key-value, KV）缓存共享同一噪声水平，干净沉槽帧提供身份外观，有噪缓存仅传递低频运动，音频嵌入与提示嵌入按块注入。第一阶段以流匹配损失训练块内全注意而块间因果的扩散强制模型并以加噪运动帧为廉价脚手架，第二阶段移除运动帧编码器并以分布匹配蒸馏做自强制展开，冻结 FramePack 编码器而以低秩适配（low-rank adaptation, LoRA）更新学生，第一生成块后以自适应注意力沉槽替换参考图并以滚动 RoPE 对齐沉槽相对位置，推理时时间步强制管线并行（Timestep-forcing Pipeline Parallelism, TPP）为每块 GPU 固定一个去噪时间步并将 VAE 解码卸载至独立 GPU，形成异步空间管线。

**关键实验与核心代价：** 在自建 GenBench-LongVideo 上本文 ASE 为 3.42，高于 OmniAvatar 的 2.36，IQA 为 4.76，高于 OmniAvatar 的 2.86，身份一致性（DINOv2 cosine similarity, Dino-S）为 0.97，高于 OmniAvatar 的 0.66，而音频视觉同步置信度（synchronization confidence, Sync-C）为 7.16，低于 OmniAvatar 的 8.00，作者指出后者伴随严重视觉崩塌可能虚高同步分。在 GenBench-ShortVideo 上本文 IQA 为 4.51，高于教师 WanS2V 的 4.29 与 OmniAvatar 的 4.49，Sync-C 为 7.03，高于 WanS2V 的 5.89，Dino-S 为 0.96，低于面部编辑模型 Ditto 的 0.99，吞吐（frames per second, FPS）为 45.2，远高于 Ditto 的 21.8 与其他基线不足 1 的水平。消融显示去掉历史污染（History Corrupt）后 ASE 降至 2.90，IQA 降至 3.88，Dino-S 降至 0.81，为最严重退化，去掉 AAS 后 ASE 降至 3.13 并出现灰化，去掉滚动 RoPE 后 Dino-S 从 0.97 降至 0.86。代价方面去噪步数从 2 增至 4 时 FPS 保持 45.2 不变而首帧延迟（time to first frame, TTFF）从 0.68 s 增至 1.21 s，5 个 H100 GPU 上函数求值次数从 80 降至 4，运动帧脚手架使第二阶段约 500 步收敛而基线需约 2500 步。评测仅用 Q-Align 的 IQA 与 ASE、Sync-C 与同步距离（synchronization distance, Sync-D）、DINO 相似度与时间闪烁等神经代理指标，未提供人工 MOS 或 CMOS 听测。

**适用边界与深读导览：** 结论成立依赖头像交互的静态场景先验，即身份外观可由持久沉槽帧锚定而历史仅需传递运动，覆盖 GenBench 中照片级真人、卡通与拟人非人类的正面、侧面、半身与全身构图与 720×400 分辨率条件，未验证剧烈背景变化与大运动场景，作者称约 3 s 片段训练可外推至 10,000 s 以上。项目页在 <https://liveavatar.github.io/> 可对照长时稳定性与基线退化现象，10,000 秒外推与 AAS 和滚动 RoPE 细节在补充材料中，端到端约 3 s 延迟尚不满足无缝双向交互。欲深究流匹配与分布匹配蒸馏公式含义与管线时序可查下方方法概述和架构，欲核对长时消融与噪声调度对比可查实验结果表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://liveavatar.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频驱动数字人为何难兼顾实时吞吐与万秒稳定

#### 需求界定与现实矛盾

音频驱动数字人生成的输入为单张参考图像、连续音频流与文本提示，输出为与音频同步的光真实人脸视频。交互场景要求音频到达即产生对应画面，吞吐需超过播放速度，原文将实时定义为超过 24 FPS 的吞吐而非对话往返时延。应用覆盖虚拟现实、直播与数字助手，对高保真与表情丰富的需求持续增长。文本提示提供口型之外的表情与动作约束，与音频嵌入共同按块注入。14B 规模扩散模型视觉质量最好，但多步串行去噪与长时展开漂移相互冲突，这是全文要解决的核心矛盾。

长时一致性退化的具体形态是身份漂移与色彩伪影。自回归生成中每一块的细微瑕疵会被后续块的注意力反复引用，身份特征逐渐偏离初始人物，色彩与曝光缓慢偏移，数分钟内即出现可察觉的退化。已有自强制方法用已生成帧作为条件缩小训练与测试差距，但在分钟级展开下仍快速退化。原生长时间训练面向文本到视频且开销巨大，难以扩展到 14B 的图像条件任务，也无法直接用于说话人头像。

#### 总体思路与性能定位

实时保真的矛盾在于大模型串行去噪缓慢。原文提到蒸馏后的 14B 模型在单卡与常规 4 卡序列并行下仅约 5 FPS 与 6 FPS，远低于播放速度。现有实时方案绕开迭代去噪，采用非迭代生成或 0.2B 级小模型，虽能接近 21.80 FPS 的吞吐，却在口型同步与细节保真上付出代价。轻量 1.3B 模型加激进量化同样损失质量，如何在 14B 规模下同时保住质量与速度仍是开放问题。

Live Avatar 采用算法与系统协同设计。算法侧将预训练双向模型蒸馏为因果少步流式模型，键值缓存只存含噪历史，以有损条件反直觉地抑制误差累积，使仅在约 3 s 短片段上训练的模型可稳定外推至超过 10,000 s。系统侧利用含噪条件打破串行采样瓶颈，提出按时间步强制的流水线并行，将串行去噪链转为异步空间流水线，在 5 张 H100 上达到 45.2 FPS 与 1.21 s 首帧时延，并引入超过 5 分钟长视频的评测集。解码阶段被卸载到专用卡以避免流水阻塞，保持块级吞吐。

两阶段管线承担双向到因果的转换。第一阶段用块内全注意与块间因果注意配合分块独立噪声做流匹配预训练，并以加噪运动帧提供廉价时间上下文。第二阶段去掉运动帧编码器，以滚动键值缓存做自强制分布匹配蒸馏，省去额外干净缓存刷新前向，使缓存始终含噪。运动帧与含噪缓存承担功能相近的时间延续作用，由此带来 5 倍蒸馏收敛加速，为长时稳定与高速流水打下基础。

### 两阶段因果蒸馏如何把双向教师变为流式生成器

整体架构借自 Wan-S2V 并初始化其权重。第一阶段加入运动帧与冻结的 FramePack 编码器，每帧独立按流匹配前向过程加噪，噪声时刻在 0 到 1,000 均匀采样。第二阶段移除运动帧编码器，教师分数与伪造分数分支均初始化自 Wan-S2V，学生初始化自第一阶段。训练与推理固定分辨率 720 × 400 与 84 帧，每 3 个潜变量编为一块，滚动键值窗口为 4 块，保留单张汇聚帧，训练采用秩 128 与系数 64 的低秩适配。

以 1 s 说话片段为例追踪张量流。视频经因果三维变分自编码器压缩为时间潜变量，保证未来帧不泄漏，文本条件经预训练语言模型编码后送入扩散主干。按块划分后，第 i 块含噪潜变量块与前 4 块的键值缓存、汇聚帧、外加第 i 块音频嵌入与提示嵌入共同送入去噪网络，块内全注意力而块间严格因果，输出干净块后再经变分自编码器解码为像素。潜变量通道数与音频帧率等细粒度维度原文未披露，此处仅追踪块索引、噪声水平与缓存窗口的对应关系。

要一次看清两阶段的数据走向与监督差异，可先浏览训练框架示意图，它并排展示第一阶段的块独立加噪与第二阶段的自展开蒸馏，以及历史加噪在两阶段中的位置承接。

[![原论文 Figure 1：The Live Avatar Training Framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-1.png)

*论文图 1：两阶段训练框架：第一阶段块独立加噪与运动帧支架，第二阶段自展开蒸馏以滚动含噪缓存替代运动帧（原论文 Figure 1）。*

上半显示第一阶段，左侧黄色虚框对运动帧做噪声注入，绿色框汇入参考图像、音频与提示，经条件编码器与 3 组不同灰度的块噪声水平进入蓝色扩散变换器模型，右上块因果掩码以粉色首列与灰白三角表示块内可见而跨块因果，右侧经流匹配损失监督。下半显示第二阶段，键值缓存经噪声注入后参与块索引 i 处的自回归展开，生成下一块并拼接为干净块序列，分别送入冻结的真实分数与可训练的伪造分数，相减后经分布匹配蒸馏损失以虚线梯度回传至生成器，完整呈现运动帧被滚动缓存替换的设计。

### 含噪缓存与双重锚定为何能抑制万秒漂移

#### 3 类失效与含噪缓存设计

长时失效被归因于 3 类内部现象。第一是测试时条件漂移，汇聚帧与当前目标块的相对位置编码逐渐偏离训练设置，身份线索减弱。第二是分布漂移，真实数据汇聚帧与模型自身生成流形存在细微偏差，持续推动滚动生成偏离真实分布。第三是误差累积，干净缓存忠实传递上一块的高频细节与伪影并逐块放大。单独使用滚动缓存可延长时域，但本身不能阻止崩溃。

历史加噪利用头像交互的静态场景先验。除表情、手势与轻微背景变化外内容稳定，因此假设单张汇聚帧足以提供全序列的外观与身份，滚动缓存只需传递运动动力学。向缓存注入高斯噪声相当于低通滤波，压制高频细节与累积伪影而保留低频运动结构，迫使模型从含噪历史取动态而从干净汇聚帧取身份，实现动力学与身份解耦。同时较高噪声下边缘分布向高斯先验收缩，占据更紧致的潜空间，不易滑出数据流形，潜空间更紧致使小扰动不易被放大为分布偏移。实施时强制含噪块与其注意的缓存共享同一噪声水平，显著减少帧间闪烁。

#### 汇聚替换与位置对齐

自适应注意力汇聚解决汇聚帧自身的分布错位。默认以用户提供的参考图像为汇聚帧，但真实图像分布与模型生成流形存在偏差，长期累积为色彩去饱和与曝光偏移。该机制在生成第一块后立即以模型自身的第一段生成潜变量替换汇聚帧，并作为后续全部条件的持久汇聚，使条件始终位于模型已学的生成流形内，消除条件与生成内容间的分布错位。完整实现细节置于补充材料，正文仅交代替换时机与持久使用方式。

滚动位置编码缓解测试时条件漂移。汇聚帧被永久缓存在键值存储中，并通过可控的旋转位置编码偏移动态调整其时间偏置，使汇聚帧与当前含噪状态的相对位置始终与训练一致。模型可连续引用身份特征而不刚性约束局部运动，从而稳定长程身份与结构保真。三者互补，配合短片段训练实现长时外推，原文报告超过 10,000 s 的稳定生成，10000 秒级实证细节置于补充材料。

三项分工相互正交。历史加噪同时应对误差累积与分布漂移，是稳定外推的主干。汇聚替换只处理条件源自身的流形错位，不干预运动传递。位置对齐只修正汇聚帧与当前块的相对距离，不改变缓存噪声水平。时刻强制使各去噪时刻的缓存噪声一致，既减少闪烁，又使每卡固定时刻的流水切分成为可能，算法选择直接决定系统并行方式。

### 按去噪时刻分卡如何把串行去噪变为空间流水线

串行瓶颈在于蒸馏后仍需多步去噪，而传统序列并行因每块仅 3 个潜变量而加速有限。按时间步强制的流水线并行将去噪步数分配到同等数量的卡上，每张卡固定执行由高噪声到低噪声的单步变换，吞吐由单步前向决定而非各步之和，理想加速比正比于去噪步数。该设计与模型无关且与硬件无关，仅要求单卡可执行单步去噪且卡间带宽需求小，因为级间只传递紧凑潜变量。

执行分为预热与全流水线两段。预热阶段将第一块依次推过全部时刻以填满流水线，因采样步数少而快速完成。填满后进入全流水线流式阶段，每张卡反复执行指定去噪步，将潜变量传给下一卡后立即处理下一块，实现最大并行吞吐。每张卡维护本地滚动键值缓存，无需跨卡通信。为防解码阻塞，变分自编码器解码卸载至额外专用卡，消费干净潜变量并输出同步视频块。结合 FP8 量化、闪存注意力 3、融合核、编译优化、低秩权重合并与特征缓存等内核优化，达到最终速度。

要理解预热如何过渡到全并行以及何种通信被避免，可查看流水线并行示意图，它以时间横轴与卡间箭头区分本地复用与跨卡传递的代价等级。

[![原论文 Figure 2：A visual illustration of Timestep-forcing Pipeline Parallelism (TPP).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-2.png)

*论文图 2：按去噪时刻分卡的流水线并行：预热填满后各卡固定执行单步去噪并只传递潜变量（原论文 Figure 2）。*

中部以横向时间为轴，纵向为 4 个去噪时刻加解码，灰色块标注块索引与时刻，绿色横箭头表示同卡推进，绿色斜箭头表示向下一时刻传递，红色虚线标注的预热阶段逐渐收窄为右上绿色的全流水线流式区。左侧图例明确由高到低的 4 个时刻分属第 0 卡至第 3 卡，解码独占第 4 卡。右侧以绿色对号标出复用本地键值缓存为极快、传递潜变量为快，以红色错号标出跨卡传递键值缓存为慢，直观支撑每卡只存本地缓存的设计。

### 短视频保真与长视频不崩溃的证据与前提

训练采用 AVSpeech 经预处理保留长于 10 s 的片段，共 400,000 条训练样本。评测自建 GenBench，借助图像与语音合成工具生成，含 100 条约 10 s 的短视频子集与 15 条超过 5 分钟的长视频子集，覆盖写实人类、卡通角色与拟人非人类，正面与侧面以及半身与全身。对比如 Ditto、Echomimic-V2、Hallo3、StableAvatar、OmniAvatar 与教师 Wan-S2V，均在 720 × 400 下以官方默认设置评测。指标中 ASE 与 IQA 来自 Q-Align 感知与美学评估，Sync-C 与 Sync-D 度量音画同步，Dino-S 以 DINOv2 余弦度量身份一致，均为神经代理或几何相似，未报告人工平均意见分与置信区间。

短视频子集上本方法 IQA 为 4.51，ASE 为 3.44，Dino-S 为 0.96，Sync-C 为 7.03，Sync-D 为 8.30。对比组中 Ditto 的 Dino-S 为 0.99，但其为换脸式编辑而非完整视频生成，保留原脸更多。OmniAvatar 的 ASE 为 3.53，StableAvatar 的 ASE 为 3.52，教师 Wan-S2V 的 Sync-C 为 5.89。速度差距显著，本方法为 45.2 FPS，Ditto 为 21.80 FPS，其余均低于 1 FPS。原文指出蒸馏集中输出分布可能轻微抬高感知分，视觉超越教师不完全等同于保真无损。

要直观感受长时退化的形态差异，可查看定性对比图，它在同一人物下并排展示 2 s、200 s 与 400 s 的画面以及随时间的感知质量与同步曲线。

[![原论文 Figure 3：Qualitative comparisons with state-of-the-art methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-3.png)

*论文图 3：同人物下 2 s、200 s 与 400 s 定性对比及随时间的感知质量与同步曲线（原论文 Figure 3）。*

画面左侧三行为 Wan-S2V、Ditto 与 Hallo3，右侧三行为 OmniAvatar、StableAvatar 与本方法，每行三列对应 2 s、200 s 与 400 s。Wan-S2V 在 400 s 出现青蓝色偏与结构溶解，OmniAvatar 在 200 s 已偏橙而在 400 s 化为彩色马赛克式崩溃，本方法三时刻均保持衣着与面部稳定，Ditto 仅编辑虚线框内人脸故稳定。下部左图为 IQA 随时间曲线，紫色线高台跳水式下跌，其余多数缓慢下移，本方法保持高位平坦，右图为 Sync-C 随时间曲线，各线波动交织。

长视频子集上本方法 ASE 由 3.44 保持至 3.42，IQA 由 4.51 变为 4.76，Dino-S 由 0.96 变为 0.97。对比组中 OmniAvatar 由 3.53 与 4.49 跌至 2.36 与 2.86，教师由 3.36 与 4.29 跌至 2.63 与 3.99，Hallo3 由 3.12 与 3.97 变为 2.65 与 4.04。本方法 Sync-C 为 7.16，低于 OmniAvatar 长视频的 8.00，但后者 Dino-S 已跌至 0.66，同步高分伴随身份丢失，综合更均衡。原文未报告方差与听测规模，结论依赖神经代理，需谨慎外推到真实交互。

### 去掉哪一块会先崩溃的效率与稳定性诊断

效率消融逐步使能各组件。分布匹配蒸馏将函数评估次数由 80 降至 5，其中 4 步去噪加 1 次干净缓存前向，单卡吞吐由 0.29 FPS 升至 3.66 FPS，首帧时延由 45.50 s 降至 4.56 s。4 卡序列并行仅升至 4.50 FPS，因每块仅 3 个潜变量而收益有限。流水线并行将吞吐推至 10.16 FPS 并省去干净缓存前向使评估次数由 5 降至 4，解码并行进一步至 20.88 FPS，叠加内核优化后达 45.2 FPS 与 1.21 s 首帧时延，共用 5 张卡。

要判断三项长时策略各自防止何种可见失效，可查看长视频视觉消融图，它在涂鸦墙青年与游乐场儿童两组人物下对比完整模型与三项缺失变体。

[![原论文 Figure 4：Visual ablation of long-horizon stability components on long video generation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/48833d6da168/figure-4.png)

*论文图 4：两组人物下完整模型与三项缺失变体的长视频视觉消融对比（原论文 Figure 4）。*

每组 5 列分别为参考图像、完整模型、缺历史加噪、缺滚动位置编码与缺自适应汇聚。缺历史加噪列呈现蓝白交织的抽象纹理，人脸完全溶解，与两侧正常画面形成强烈反差，直观显示含噪缓存对误差累积的抑制作用。其余两列在缩略图尺度下与完整模型接近，原文指出缺滚动位置编码伴随发丝与面部细节的身份漂移，缺自适应汇聚伴随渐进灰化，缩略图难以分辨，需结合定量落差理解。

长视频消融中去掉历史加噪退化最重，ASE 由 3.42 跌至 2.90，IQA 由 4.76 跌至 3.88，Dino-S 由 0.97 跌至 0.81。去掉自适应汇聚后 ASE 跌至 3.13 而 Dino-S 保持 0.96，对应色彩去饱和而身份尚存。去掉滚动位置编码后 Dino-S 由 0.97 跌至 0.86 而 ASE 保持 3.38，对应身份漂移。缓存噪声调度上干净缓存 ASE 为 3.05 而闪烁分为 0.876，固定噪声 ASE 为 3.34 而闪烁分为 0.891，均闪烁严重，仅时刻强制达 ASE 3.42 与闪烁分 0.971，且仅该调度兼容流水线并行。

去噪步数由 2 增至 4 时 ASE 由 3.37 升至 3.44，IQA 由 4.25 升至 4.51，Sync-C 由 6.41 升至 7.03，原因是少步预算不足以覆盖早期运动关键去噪阶段。得益于流水线并行，吞吐恒为 45.2 FPS，首帧时延由 0.68 s 增至 1.21 s，默认取 4 步。运动帧支架方面，相同 25,000 步第一阶段起点下，带支架第二阶段约 500 步收敛，无支架需约 2,500 步，实现 5 倍加速且终值质量无损，支撑廉价学习动力学与身份解耦的主张。

### 静态先验与延迟边界下的复现核对

#### 先验边界与延迟口径

三项长时策略依赖头像交互的静态场景先验，即人物与背景大体不变，汇聚帧足以承载外观与身份，自适应汇聚帧与滚动位置编码分别稳住分布与相对位置。若场景剧烈运动、多人切换或长时背景变化，该先验不再成立，含噪缓存可能丢失应保留的高频细节。原文亦指出随原生长时间训练可行，此类先验或不再必要，当前 10000 秒结论不宜直接推广到通用文本到视频或强动态直播。

延迟与部署条件亦有边界。1.21 s 为首帧生成时延，叠加网络传输后端到端约 3 s，仍不满足无缝双向交互的严苛要求。实时指吞吐超过播放速度，不含对话往返。评测固定 720 × 400 与 84 帧，未验证更高分辨率、更长窗口或单卡部署，固定分辨率与固定块长使结论不直接外推到任意长窗口。5 卡流水线对卡间带宽与解码专用卡有要求，实际落地需核算成本。

执行过程上，流水线先以少量步数完成预热填满，各卡随后固定承担一档去噪并仅传递紧凑潜变量，解码另交由专用卡承担以免阻塞，吞吐由单步前向决定而首帧时延随步数增长。长视频评测仅 15 条而短视频 100 条，未报告方差与人工听测，神经代理分数与人工感知的背离风险仍在，长尾身份与口型同步仍需更大样本复核。

#### 复现条件与选型建议

复现需区分三件事。训练用 128 张 H100，第一阶段 25,000 步而第二阶段 500 步，每卡批量为 1，学生学习率为 1e-5 而伪造分数学习率为 2e-6。论文给出项目页地址，原文未披露代码、权重、数据与说明文档的公开状态，附录细节与 10000 秒实证置于补充材料，复现时应以原文与补充材料为准。

模型实现以上游权重为起点。整体结构借自上游音频驱动模型，第一阶段沿用其权重并以冻结的帧包编码器处理运动帧，每帧经流匹配前向过程独立加噪。第二阶段去掉运动帧编码器，教师分数与伪造分数分支均以上游权重初始化，学生以第一阶段结果初始化。每 3 个潜变量编为一块，键值缓存窗口为 4 块并保留单张汇聚帧，训练采用低秩适配且秩为 128 而缩放系数为 64，推理叠加 8 位浮点量化与注意力加速等内核优化。

工程上若追求 14B 保真与流式，优先复现含噪缓存加时刻强制与流水线组合，以保住身份与同步。若仅需低成本实时而可接受同步损失，小模型换脸路线仍是备选。训练数据取自大规模音视说话头片段并只保留长于 10 s 的 400,000 条，评测另建短长两套域外集，覆盖写真、动画与拟人角色及正侧面与半全身构图，可对照项目页观察对照方法崩溃与本方法稳定的差异。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频固定分辨率 720 × 400 与 84 帧，每 3 个潜变量为一块，滚动窗口 4 块，单张汇聚帧，去噪 4 步，5 张 H100 上 45.2 FPS 与首帧 1.21 s，音频采样率与码率原文未披露
- **训练与评测数据**：AVSpeech 经预处理保留长于 10 s 片段，共 400,000 条训练样本，评测自建 GenBench 含 100 条约 10 s 短视频与 15 条超过 5 分钟长视频，覆盖写实与卡通风格
- **算力与训练耗时**：128 张 NVIDIA H100，第一阶段 25,000 步，第二阶段 500 步，每卡批量 1，采用切分并行与梯度累积，推理用 5 张 H100
- **核心超参数与配置**：学生学习率 1e-5，伪造分数 2e-6，低秩适配秩 128 与系数 64，运动帧噪声时刻 0 到 1,000 均匀采样，块大小 3 潜变量，窗口 4 块
- **推理速度与部署开销**：45.2 FPS 吞吐，首帧时延 1.21 s，函数评估 4 次，解码卸载至专用卡，叠加 FP8 量化等内核优化，显存占用原文未披露
- **开源产物与协议状态**：论文给出项目页地址，本次检查显示链接可达，但这仅证明提及，不等同于代码与权重已公开，原文未披露代码与权重的公开状态
- **附录与补充材料要点**：补充材料含自适应汇聚与滚动位置编码细节及 10,000 s 生成实证，正文未展开，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 8.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4171`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4171) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：长视频ASE 3.42/IQA 4.76/Dino-S 0.97基本保持稳定，基线OmniAvatar等严重退化且45.2FPS远超不足1FPS基线。

- 核心优势：两阶段流匹配与自强制分布匹配蒸馏结合有噪KV缓存与固定时间步管线，给出完整公式与因果块设计。

- 核心优势：三项长时策略直接消融定位失效，去掉历史污染后ASE降至2.90等为最严重退化因果证据扎实。

- 主要短板：评测仅用Q-Align与Sync-C/DINO等神经代理指标，未提供人工MOS或CMOS主客观一致性无法核验。

- 主要短板：GenBench长视频仅15个合成样本域差距未知，且FPS对比本文用5卡而基线为单节点最大并行条件不对等。

- 主要短板：去掉滚动RoPE后IQA 4.82高于完整模型4.76且Sync-C更高，完整模型并非全指标最优存在质量同步身份权衡。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
