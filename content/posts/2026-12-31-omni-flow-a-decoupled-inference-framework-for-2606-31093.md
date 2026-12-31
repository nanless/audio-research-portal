---
title: "Omni-Flow: A Decoupled Inference Framework for Compound Multimodal Models"
date: 2026-12-31
draft: false
tags: [文本到语音, 模型融合, 流式处理, 高效推理, 开源工具]
categories: [论文速递]
description: "Omni-Flow 用控制、数据、计算三平面把复合多模态编排、全局状态与成熟引擎复用分开，在 BAGEL 和 Qwen3-Omni 上取得吞吐与尾延迟收益，代价集中在超轻单请求、同卡计算隔离和硬件适配范围。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2606.31093"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Omni-Flow：三角色平面的复合多模态推理框架"
paper_digest_original_title: "Omni-Flow: A Decoupled Inference Framework for Compound Multimodal Models"
paper_digest_arxiv_version: 3
paper_digest_arxiv_versioned_id: "2606.31093v3"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2606.31093v3"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2606.31093v3.pdf"
paper_digest_version_manifest_sha256: "f7eb35db6cae9620da1ede346c1c23d5d7dcca1957e0f561accb5099e8dac359"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"artifact","id":"artifact.open-source-tool","label":"开源工具"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 8.2
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "Omni-Flow 用控制、数据、计算三平面把复合多模态编排、全局状态与成熟引擎复用分开，在 BAGEL 和 Qwen3-Omni 上取得吞吐与尾延迟收益，代价集中在超轻单请求、同卡计算隔离和硬件适配范围。"
paper_digest_reader_sections: [{"heading":"复合多模态请求为何把编排、状态与计算绑在一起","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三角色平面怎样分开声明图、共享状态与计算引擎","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"控制流用字段依赖驱动分支、聚合与回边","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据流用页面身份、租约与代际管理共享显存","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"端到端收益集中在尾延迟与流式语音","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"机制消融显示收益来源，也暴露轻载与同卡隔离代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与未验证部署条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meituan, Beijing, China"],"name":"Bin Xiao"},{"affiliations":["Meituan, Beijing, China","Peking University, Beijing, China"],"name":"Jingfu Dong"},{"affiliations":["Meituan, Beijing, China"],"name":"Changran Wang"},{"affiliations":["Meituan, Beijing, China"],"name":"Yitian Chen"},{"affiliations":["Meituan, Beijing, China"],"name":"Xiaoyu Zhao"},{"affiliations":["Meituan, Beijing, China"],"name":"Yuqi Peng"},{"affiliations":["Meituan, Beijing, China"],"name":"Jianping Lin"},{"affiliations":["Meituan, Beijing, China"],"name":"Yuchen Xie"}]
paper_digest_abstract_sha256: "f6b482d11caca4af4df0f49ee6ac0c4553b83839d3ea4b48bff6bcde0f8c481c"
paper_digest_sidecars: {"citation.bib":{"sha256":"44512dc9b51172f1929ebed0cadf67265cdf347647735a933cfbafa3dee5f272","url":"/audio-research-portal/client/papers/2026-12-31/2606-31093/citation.bib"},"citation.json":{"sha256":"439518d4952cc2e2f652221fb461f8e43832ea10d0d131704cee2480a669ce81","url":"/audio-research-portal/client/papers/2026-12-31/2606-31093/citation.json"},"citation.ris":{"sha256":"3f99fbc2be4c5fcf3272404f71c64358b73119f0d509a3199fc32ad2021e9d50","url":"/audio-research-portal/client/papers/2026-12-31/2606-31093/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"14c305c5c3afc6d74468b74f3ce7f128abc11b8b491c55fc479541ffd3e53f5a","url":"/audio-research-portal/client/papers/2026-12-31/2606-31093/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7a379b3c81a7f8db622067c579e56e85d179c46e4adaa5051911730d57096db0"
paper_digest_api_reader_plan_sha256: "941af736a684f0b552c53038d81698b0062e1bfaf4b28fd82f63a537732ab1cc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fe27bd0026a859d02d75bf75e17889149d00241213093b4c604aca2f800b4f84"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "87510e8763210c63615c6321bd6eed7aef22f98c23743a397d3ad168b71553f4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "304c116ae82a0e5c71f7412a6ca0d044e665242cded741173a23045d8a8344d9"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "253488188fd47806df6886800b44bca6dd412aef3112fdec3d804c0b5301a524"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Omni-Flow：三角色平面的复合多模态推理框架

> 英文题目：*[Omni-Flow: A Decoupled Inference Framework for Compound Multimodal Models](https://arxiv.org/abs/2606.31093v3)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**8.2/10** | 创新 8.0/10 | 技术严谨 8.0/10 | 实验充分 7.9/10 | 清晰度 7.5/10 | 影响力 7.5/10 | 开源 6.0/10 | 可复现 7.8/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Bin Xiao：Meituan, Beijing, China
- Jingfu Dong：Meituan, Beijing, China；Peking University, Beijing, China
- Changran Wang：Meituan, Beijing, China
- Yitian Chen：Meituan, Beijing, China
- Xiaoyu Zhao：Meituan, Beijing, China
- Yuqi Peng：Meituan, Beijing, China
- Jianping Lin：Meituan, Beijing, China
- Yuchen Xie：Meituan, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 论文研究复合多模态模型的推理服务：一次请求可包含文本、图像或音频，模型内部由编码器、自回归语言骨干、多步扩散或流匹配模块以及编解码器动态协作，输出文本、图像或流式语音。不同于单一自回归循环，这类模型会按输入模态切换执行路径，并出现条件分支、按到达数量汇合以及生成—理解之间反复往返的跨阶段回路。固定阶段流水线和逐点回调难以原生表达这些拓扑，还会把注意力层保存历史键值、供后续步骤复用的 KV 缓存锁在各自引擎的显存中。单卡并置时，多角色因此倾向于阻塞执行或复制权重；跨节点时，不同张量并行划分又难以直接共享状态。

**核心思路与方法架构：** 核心增量是把调度、状态和计算拆成框架拥有的控制（Control Flow）、数据（Data Flow）与计算（Compute Flow）三个平面。控制流用静态声明、运行时由实际输出字段驱动的 Python 领域特定语言描述角色、数据边与回边，支持可选分支、计数汇合、流式中继和分布式取消，各角色内嵌无中心调度器的运行时。数据流由节点本地内存管理进程和全局元数据服务统一管理 KV 缓存、临时张量与共享权重，并把内容标识与物理布局描述分开，从而统一同一 GPU 只读零拷贝借用与跨节点异构重分片。计算流分层复用 SGLang 的连续批处理、调度重叠、分页 KV 和算子基础，同时集中编解码器与扩散运行时，把模型专属算子留在模型目录。沿一个 BAGEL 图像编辑请求看，编码角色把中间特征写入临时张量池并仅传递轻量句柄，语言角色汇总输入后发布条件 KV 页，扩散角色借用这些页完成去噪，最后解码返回图像并回收资源；系统只执行推理，不更新模型参数。

**关键实验与核心代价：** 在 Seed-TTS 的 64 条语句评测中，以 Whisper 词错误率（WER，↓）衡量，Omni-Flow 为 1.55%，高于 SGLang-Omni 的 1.31%，即语音转写质量落后于该基线。在 Qwen3-Omni 闭环流式语音、并发度 C=32 的设置中，Omni-Flow 的稳态吞吐为 184.9×RT（实时倍率），高于 SGLang-Omni 的 151.4×RT，首音频时延（TTFA）的第 95 百分位（p95）从 567.8 ms 降至 433 ms；但其第 50 百分位（p50）为 253 ms，高于 SGLang-Omni 的 240.6 ms，说明中位路径的代价并未随尾部改善消失。在未缓存图像加文本转音频、并发度 C=16 的设置中，其稳态吞吐为 37.1×RT，高于 SGLang-Omni 的 25.8×RT，TTFA p95 为 1,224 ms，较 SGLang-Omni 的 1,978 ms 低 38.2%。最显著代价出现在超轻负载：在 OpenVLA-7B 单卡评估中，以相对匹配核单进程静态批处理上限的吞吐保留率衡量，单请求为 64.9%、C=16 满负载为 82.9%，均低于该上限，差距来自跨进程图像传输和四角色同步开销。长上下文 C=32 的同 GPU 权重共享消融释放 25.4 GiB GPU 显存，使共享 KV 池从 36.8 GiB 增至 62.2 GiB，并使首 token 时延（TTFT）的第 95 百分位从 147.3 s 降至 101.9 s；这些收益以 SGLang 后端和当前共享布局为前提。

**适用边界与深读导览：** 结论来自两节点、共 4 张 140 GiB HBM3e 的 NVIDIA H20-3e、BF16 精度和以 SGLang 为后端的原型；Cornserve 因不原生支持 BAGEL 且 Qwen3-Omni 走 vLLM 后端，只作架构比较。超轻单请求仍受跨进程编排与全局元数据服务的固定开销影响，同卡多角色也缺 CUDA MPS 或去噪步级让渡，因此单卡混合负载的理解尾时延可能高于拆到双卡，论文将其列为设计边界。vLLM 后端、更紧 HBM、其他硬件、非标准注意力布局和更大规模冷存储集群尚未实测。自动一致性检查大体对齐，但论文未做人工听测或平均意见分（MOS），不能由自动指标推断主观听感等价。值得深读核查的是声明式回路的因果对齐、KV 页租约封存、两阶段取消和未知完成状态隔离在更多引擎及故障模式下是否仍成立。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/meituan-longcat/omni-flow> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 复合多模态请求为何把编排、状态与计算绑在一起

复合多模态模型已从一个编码器接一条自回归语言模型的单环结构，扩展为多个异构组件按请求动态组合的系统。论文举出 3 条代表性路径：BAGEL 在同一主干上交替做图像文本理解与多步扩散生成；Qwen3-Omni 把视觉、音频编码器、Thinker 对话主干、Talker 流式语音主干和音频解码器串成按需分发的链路；DreamLLM 由语言主干触发扩散解码，再把生成图像交给 CLIP 重编码并回送主干，形成跨阶段回边。请求会随模态和任务走不同分支，出现变长汇合、边生成边返回以及跨阶段循环，各角色还分别需要批处理、并行切分和放置策略。

#### 固定阶段与串行混合执行的瓶颈

传统大语言模型引擎围绕单一自回归循环优化，权重和键值（KV）缓存由引擎私有管理。固定阶段系统把跨阶段编排、状态搬运和拓扑写入模型专用代码：BAGEL 单卡混跑时，单阶段混合执行会阻塞理解请求；两阶段分进程虽能解耦调度，却要各装一份 25.4 GiB 可共享主干权重，并在每次编辑时搬运数百 MiB 条件 KV；进程内步级交错可共享本地缓存，同时需要自行维护调度循环，兼容成熟引擎的连续批处理等优化。

由此产生的约束有三层。编排层要能静态声明、运行时按字段动态分支，并支持计数汇合、流式转发与阶段间回边；状态层要让状态共享独立于具体调度进程和物理拓扑，在单卡、多卡和多节点间统一管理，同时让控制消息保持轻量，把张量数据留在数据通路；计算层要复用连续批处理、分块预填充、融合算子和调度重叠等现成积累，并容纳扩散、流匹配与编解码器，形成共享的计算栈。

#### 推理问题定位与流式语音约束

论文交付的是推理框架，研究重心在系统调度、状态共享与计算引擎复用，模型组件沿用各自已训练的检查点。推理期间执行前向计算与反向采样式生成，损失函数、梯度更新和训练期反向传播留给模型训练流程；扩散或流匹配角色的多步去噪属于推理采样，与训练时的梯度反向传播处于不同阶段。控制流的路由和元数据目录查询负责系统分派与定位，真正的跨模态内容融合发生在特征拼接、KV 借用和分段注意力计算处。对音频方向读者，直观对象是 Qwen3-Omni 的流式语音：每 10 个音频编解码帧返回一个 800 ms 波形块，系统要同时压低首个音频时间（TTFA）、每请求实时因子（RTF）和停顿，并在取消请求后保证仍被硬件访问的显存得到安全回收。

### 三角色平面怎样分开声明图、共享状态与计算引擎

Omni-Flow 把系统拆成三个由框架拥有的平面，并把物理放置单独留给部署配置。控制流负责编排与路由，数据流负责全局状态，计算流负责模型计算；三层之间交换轻量控制信封、状态句柄、页表映射和生命周期回调，张量载荷始终走数据通路。模型目录只需声明角色（Role）、跨角色全局参数（GlobalParameters）、字段级数据边和计算钩子；单卡同驻、多卡 NVLink 或多节点 RDMA 的切换通过部署配置中的资源组与层号完成，逻辑图保持原样。

#### BAGEL 图像编辑请求的生命周期

以 BAGEL 图像编辑为例，入口角色解析请求后把文本和参考图像分派给独立编码器进程，视觉特征与变分自编码器潜变量写入节点内存管理器的临时张量池，控制边携带句柄。大语言模型角色按模态计数汇合所需输入，完成条件预填充并发布条件 KV 页；扩散角色依会话亲和借用同一批只读页，在扩散运行时中去噪，随后由解码角色把潜变量还原为图像。请求结束时临时张量回收，已发布 KV 页留在全局池中供后续复用。下面先看这一路径在进程与内存池间的边界。

![原论文 Figure 2：End-to-end lifecycle and process boundaries of a BAGEL image-editing request.](/audio-research-portal/images/papers/2606.31093/figure-2-da14f7638fc345f3.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 2）

*论文图 2：BAGEL 图像编辑请求的五个角色进程与共享内存池流转路径（原论文 Figure 2）。*

流程图把入口、编码器、大语言模型、扩散和解码器画成五个独立角色，每个角色上方的计算钩子与下方的控制运行时配合，蓝色控制箭头携带句柄，绿色箭头连接数据流层的共享 KV 池、临时张量池以及共享权重与 RDMA 通道。路径依次经过编码器写入特征、主干发布 KV、扩散借 KV 并写回潜变量、解码器读取潜变量并写回图像，对应正文的请求生命周期。

#### 1 秒音频输入的端到端张量追踪

取 Qwen3-Omni 的一路 1 秒音频输入并附带一段文本，作为未缓存多模态请求的贯穿样本。论文未披露该模型的采样率、声道数、每秒音频编解码帧数和输入特征宽度，因此按 1 秒时长与模态计数追踪，采样点数和隐藏维度以原文为准。入口控制运行时把文本与音频分派给独立编码器；图像与视频分支未触发，计数为 0，按动态计数汇合规则跳过，音频分支计数为 1，文本分支计数为 1，汇合点等待全部非零分支到齐。

音频编码器输出音频嵌入特征，具体张量形状在原文中留白；特征写入临时张量池后，发给 Thinker 的是轻量句柄。Thinker 在独立 KV 池上通过 SGLang 引擎运行预填充与自回归解码，产生文本输出以及给 Talker 的隐藏流，隐藏流的序列长度与宽度同样留白。Qwen3-Omni 的评测把 Thinker 放在第一块 GPU，把 Talker、Code2Wav 和编码器放在第二块 GPU，隐藏流经数据流的直接传输路径跨角色到达 Talker，控制面传递句柄与序号。

Talker 根据提示标识、Thinker 隐藏流与桥接序号生成音频编解码帧。原文的流式粒度为每 10 帧对应一个 800 ms 波形块，一个块的帧维为 10，帧内码本向量宽度、码本大小和码率在原文中留白；序号与结束标志是标量控制字段。音频解码器把这 10 帧合成为 800 ms 波形并边生成边返回入口，采样率与声道数留白，波形张量的采样点数取决于这些缺失参数。这里的 1 秒描述输入音频时长，输出时长按生成内容决定；按 800 ms 输出块计，1 秒观察窗完整容纳第一个块，并覆盖下一块的前 200 ms，后续块仍按 800 ms 粒度返回，其采样点数在原文中留白。

在部署层面，上述链路可由一份资源描述把角色同置、拆分到两块 GPU 或跨节点，图定义与模型钩子保持原样；请求内用会话亲和把多轮调用固定到同一副本和同一数据并行槽位。专门的前瞻窗口在原文中未报告，主对比实验关闭前缀缓存、编码器缓存和扩散步跳过缓存。扩散或流匹配角色仍执行多步去噪，这属于推理采样阶段；整套评测按固定权重执行，参数更新环节在本文范围之外。

### 控制流用字段依赖驱动分支、聚合与回边

#### 声明式图与字段激活

控制流用声明式 Python 图描述逻辑角色、入口占位符、跨角色状态和数据边。启动时每个角色进程内嵌的控制运行时会做拓扑校验，拒绝未绑定占位符、无入口死循环和缺少唯一上游锚点的汇合。运行时由节点实际发出的字段驱动：发出字段就激活相应出边，省略字段就跳过分支，节点停止发出回边字段后循环自动终止。同一张图既表达 BAGEL 的“有参考图时等待全部分支、无参考图时跳过”，也表达 DreamLLM 的图像生成后再编码回送。

角色和占位符是这张图最基础的两类声明。前者承担逻辑计算单元的声明，物理设备由部署配置决定；后者承接入口输入或跨阶段回边，使多轮回边中的字段身份得以保持，并让编译器通过同名顶层绑定确认回边。下面保留的两行展示两者接口，激活、路由与批处理语义再建立在这些对象之上。

| Category | Primitive / Parameter Signature | Core Semantics |
| --- | --- | --- |
| Roles & Entry | Role | Declares a logical role without binding physical placement |
|  | Placeholder | Declares an entry input or forward placeholder for an inter-stage back-edge |

从保留的两行可见，Role() 与 Placeholder() 均承载逻辑声明，物理放置留给部署配置。Placeholder() 单独列出，便于在回边中保持字段身份，让部署阶段的资源组映射独立于模型逻辑；这两项基础声明支撑后续的字段激活、因果汇合与去中心化路由。

#### 因果依赖与去中心化路由

动态图执行依靠 3 种因果约束。菱形分支用逐跳词元路径记录节点标识与产出序号，以支配分析得到的公共前缀为锚点，只合并同前缀返回；顺序输出给相邻产出附加前驱编号，接收端等前驱完成再释放当前结果，这样并行分支乱序到达时仍保持发射顺序；聚合依赖按计数字段缓冲可选分支，全部非零分支到齐后触发，计数为 0 的分支跳过并通知下游缩口，保证汇合点结束等待。

每个角色的控制运行时在本地完成因果汇合与触发，路由由各角色自行执行。发出字段后，运行时查本地路由缓存，按会话亲和、副本负载与状态余量选择目标并直接发送；全局元数据服务只在建立多副本会话绑定或故障重选时参与原子选择。每条边各有背压，取消采用两阶段协议，先封住该请求作用域，再等待角色与在途输入输出排空。这样，单条慢边保持局部影响，单请求取消后其他读者仍可安全使用共享只读页。

#### 计算层的一体化复用

计算流对自回归角色沿用 SGLang 的连续批处理、分块预填充、图捕获、调度重叠与并行算子，只通过一次性的状态计算解耦适配层和约 3,100 行与模型无关的回调，把物理槽位、前缀管理和生命周期事件交给数据流。扩散与流匹配角色绕过自回归调度栈，直接复用并行通信、权重加载、量化层和分页注意力基础，把只读条件前缀与可写去噪槽拼在同一页表中，再以分段注意力和多维位置编码执行去噪。视觉、音频、变分自编码器与动作等外围角色则复用共享编解码角色库中的动态批处理、特征缓存、流水重叠和分桶图捕获。

按原文报告，20 个公开模型分属 7 个多模态架构族，并另含 1 个语言主干基线，都在三角色平面核心中保持零模型专用分支；新模型在自身目录放置流程图、钩子与配置。模型专用输出头、码本预测核和内部分块算子保留在各自目录，共享核心保持通用。

### 数据流用页面身份、租约与代际管理共享显存

#### 页面身份与三层状态池

数据流在每个节点的每个资源组驻留一个 MemoryManager，统一管理跨 GPU 高带宽显存（HBM）、主机动态随机存取存储器（DRAM）和本地固态硬盘（SSD）的槽池，覆盖 KV 缓存、临时张量与共享权重；全局元数据服务保存页位置、布局、租约与订阅端点，张量热路径由节点内存管理器处理。页面身份由参数命名空间、权重版本和包含媒体指纹与切块布局的链式哈希组成，物理布局单独记录精度、切片和张量并行格式；布局兼容时下游直接只读借用同一物理页。临时张量池与固定大小的 KV 页分开，容纳可变尺寸视觉特征，同时减少碎片。

旧式引擎让预填充节点和解码节点各自占有显存，再靠点对点复制衔接外部 KV 仓库；Omni-Flow 则把多级状态收进统一平面。图内三幅对照分别展示两种架构以及元数据路径与直接状态传输路径的分工，下面先看整体对照，再进入节点内共享与并发安全细节。

![原论文 Figure 3：Architectural comparison between conventional engines and Omni-Flow’s Data Flow: (a) existing…](/audio-research-portal/images/papers/2606.31093/figure-3-efe7dff21c488556.png)

*论文图 3：从引擎私有显存到统一全局状态平面的对照及元数据、数据分离路径（原论文 Figure 3）。*

对照图左侧让预填充节点和解码节点各自拥有引擎私有 HBM，跨节点靠显式复制，外部 KV 仓库另立一层；右上方把 LLM 预填充、LLM 解码与扩散或编码器都接到统一全局状态平面，每个 MemoryManager 管三层存储，彼此用点对点或 RDMA 相连，元数据服务从下方协调。右下方进一步分开紫色元数据路径与绿色直接状态传输路径：源端发布可用性，目的端注册订阅并查提供者，实际数据走同卡进程间通信、发送端打包 RDMA 或分层直接内存访问与 NVMe。

#### 同卡共享、临时张量与异构重切

单卡进程间共享用 CUDA 进程间通信句柄在槽位偏移上暴露零拷贝只读视图。多个角色同驻时，主角色按模型版本、参数名和并行布局校验后发布共享权重，次角色绑定只读视图；布局或量化不兼容的参数以及角色专用输出头转入各自私有分配。跨卡或跨节点时，若并行切分不同，节点内存管理器在发送端把粗粒度存储页上的连续片段打包或合并成目标布局，直接写入目标显存；可兼容的查询复用主副本，单头注意力布局可免去重排。部署配置还能在远端拉取与本地重算之间选择：可重算的前缀页被逐出或版本不符时回退本地预填充，跨角色条件页则以有界交接租约保护。

#### 并发安全与两阶段取消

共享物理槽位要处理三类并发风险：读取发生在写完成前、读者仍活跃时驱逐页面、取消后硬件操作尚未排空就复用槽位。发布句柄前用非阻塞 CUDA 事件确认写完成；共享只读页按请求级租约与读者计数管理；驱逐或回收独占槽前先在本地封闭新借用，等待在途 GPU 计算和硬件传输排空，再返回空闲池；再次分配时递增槽位代际号，使旧句柄失效。部分填充的尾页用写时复制隔离后续写入，读者只见完整不可变数据；远端断连或进程失败导致硬件完成状态不可判定时，该槽立即进入隔离区。

取消单请求时，第一阶段封住该请求自己的作用域并确认，多个请求共享的只读页继续有效；第二阶段等待各端点与在途输入输出排空，硬件围栏完成后释放该请求持有的槽位锁和租约。页面确已无读者、写者与预约者且需要驱逐或回收时，才撤回目录、释放并递增代际；完成状态未知时转入隔离区。控制面承载状态句柄与取消信号，张量载荷沿数据通路流动，一个读者取消后其他共享读者照常访问。

### 端到端收益集中在尾延迟与流式语音

评测使用一对同构双 GPU NVIDIA H20-3e 节点，共四块 140 GiB HBM3e 显卡，节点内 NVLink、节点间双端口 100 GbE RoCE v2；统一 BF16，主并发端到端对比关闭前缀、编码器与扩散步跳过缓存，每个并发点重复 3 次。BAGEL 使用 VBench、GEdit-Bench 与 RealWorldQA；Qwen3-Omni 使用 Seed-TTS，把 Thinker 与 Talker、解码器分置两块 GPU，并按每 10 帧一个 800 ms 块流出；OpenVLA-7B 使用 16 个异构操作输入。对照包括 vLLM-Omni、SGLang-Omni 与定制单进程 M*；Cornserve 覆盖跨应用执行器池化，BAGEL 评测在原文中列入架构对照，Qwen3-Omni 的该对照使用 vLLM 后端。BAGEL 图像文本理解以温度 0 贪心解码，Talker 非贪心采样的温度在原文中留白。

质量侧先确认对齐：BAGEL 在 RealWorldQA 双方准确率为 70.3%，64 题中 62 题完全一致；OpenVLA 16 个输入中 14 个动作向量完全一致，动作分箱一致率 93.75%，平均绝对误差 0.0017；DreamLLM 954/954 词元与 16/16 图像像素一致。Qwen3-Omni 的 Seed-TTS 质量使用 Whisper 词错误率（WER）作为客观代理，报告 1.55% 对 SGLang-Omni 的 1.31%；主观证据在原文中留白：人工平均意见分、ABX 听测、听众数与置信区间均未报告，自然度与听感需要人工听测补充。统计口径上，同一数据集内按样本合并对错并保留分子分母，例如 62/64；跨数据集、跨并发点的结果分列，保留各自评测条件。

下面把代表性端到端对照集中列出；TTFT 为首个词元时间，TTFA 为首个音频时间，p50/p95 分别表示中位数与第 95 百分位，×RT 表示相对实时速率的倍数。各行分别绑定同一硬件、同精度和对应缓存设置下的观察，跨数据集比较以各自协议为准；表中相对百分比沿用原文对照，不改算。

| 模型与负载 | 比较条件 | 结果 |
| --- | --- | --- |
| BAGEL 单请求文生图与图生图 | 对照 vLLM-Omni | 中位 T2I/I2I 延迟为 40.4 s 与 62.0 s；T2I 较 43.5 s 基线降低 7.0%，I2I 较单阶段或两阶段低 5.7%–8.6% |
| BAGEL 并发图像文本理解 | 缓存关闭，并发度 16，对照 vLLM-Omni | 吞吐提高 14.2%；TTFT p95 降低 21.8% |
| Qwen3-Omni 闭环 10 帧流式语音 | 并发度 32，对照 SGLang-Omni | 吞吐提高 22.1%；TTFA p95 降低 23.8% |
| Qwen3-Omni 未缓存图像加文本转音频 | 并发度 16，编码器缓存关闭 | 稳态吞吐为 37.1×RT，较 SGLang-Omni 的 25.8×RT 高 43.6%，为 vLLM-Omni 的 1.63 倍；TTFA p95 为 1,224 ms，较 SGLang-Omni 低 38.2% |

上表显示，较强且一致的收益出现在 BAGEL 的单请求图像生成与编辑、并发图像文本理解的尾延迟，以及 Qwen3-Omni 的流式语音和未缓存图像加文本转音频。每个百分比绑定各自模态、并发度与对照：流式语音的吞吐提高与首个音频中位数分属两个指标，并发度 32 时首个音频中位数出现反向例，下一图列出分项数据。

#### 流式语音曲线与开放负载

Seed-TTS 闭环流式语音在并发度 2、4、8、16、32 下的吞吐、首个音频时间和每请求实时因子，可进一步看清收益落在吞吐还是尾延迟。评测固定 10 帧流式块、停顿比例 0%，三个系统在同一双 GPU 部署下运行，每个并发点重复 3 次；实心部分对应中位数，斜线延伸对应第 95 百分位。

![原论文 Figure 6：Closed-loop streaming speech comparison on Qwen3-Omni across two H20-3e GPUs on Seed-TTS (n= 3…](/audio-research-portal/images/papers/2606.31093/figure-6-a18c3e8ab4363ae3.png)

*论文图 6：Seed-TTS 闭环流式语音在不同并发度下的吞吐、TTFA 与 RTF（原论文 Figure 6）。*

流式语音图有三个面板，横轴均为并发度 2、4、8、16、32；吞吐面板画 3 条曲线，时间与实时因子面板用实心柱表示 p50、斜线延伸表示 p95，误差棒为 ±1 标准差。到并发度 32 时，子图 a 中 Omni-Flow 的音频吞吐为 184.9×RT，SGLang-Omni 为 151.4×RT，vLLM-Omni 为 50.5×RT；子图 b 中 TTFA 的 p50/p95 分别为 253/433 ms、241/568 ms 与 796/1107 ms；子图 c 中每请求 RTF 的 p50/p95 分别为 0.146/0.171、0.176/0.208 与 0.60/0.69。这里保留一个例外：并发度 32 时 Omni-Flow 的 TTFA p50 为 253 ms，比 SGLang-Omni 的 241 ms 高 5.3%，其优势集中在 p95 尾部。

开放负载测试把 180 秒泊松到达窗口内全部请求计入分母，要求在 16 req/s（请求每秒）负载下 95% 的请求满足 TTFA ≤ 500 ms、RTF ≤ 1 且零停顿。Omni-Flow 在 3 个随机种子下保持 16 req/s，服务目标内有效吞吐为 15.48 req/s；SGLang-Omni 在各自持续速率 15 req/s 下为 14.54 req/s。SGLang-Omni 的服务目标达成率平均 94.26%、最低种子 92.46%，Omni-Flow 为 99.29%。在相同 16 req/s 下，Omni-Flow 的 TTFA p50/p95 为 342.3/436.4 ms，中位 RTF 相对降低 31.8%；这组数据与闭环并发度 32 的 0.146/0.171 来自不同负载，需分别解读。

#### 相对定制单进程引擎的得失

与同硬件单进程步级交错引擎 M* 相比，边界随负载变化。并发度 1 的超轻请求上，M* 在 Qwen3-Omni 上取得更低的 TTFA，单进程微调度与 Rust 前端也占用更紧的显存；并发度上升后，Omni-Flow 的跨进程解耦与成熟引擎批处理占优。Qwen3-Omni 的 10 帧流式语音在并发度 32 下为 184.9×RT 对 100.2×RT，约为 1.84 倍；未缓存图像加文本转音频在并发度 16 下为 37.1×RT 对 21.9×RT，停顿比例为 0% 对 6.25%；音频转音频为 93.4×RT 对 77.5×RT，TTFA p50 为 360 ms 对 320 ms，p95 为 563 ms 对 639 ms。

BAGEL 上，Omni-Flow 的 1024×1024 文生图中位延迟与 M* 基本持平（40.45 s 对 40.62 s，原文记为约低 0.4%），图生图延迟低 10.1%；并发度 16 的图像文本理解吞吐高 4.9%，TTFT p95 低 18.2%。混合并发度 4 时，Omni-Flow 总完成时间 176.3 s，比 M* 的 172.4 s 略长，图像请求因排队也更慢；交互式图像文本理解端到端 p50/p95 从 43.6/85.0 s 压到 4.03/5.09 s，全部请求的平均延迟降低 32.0%（29.3 s 对 43.0 s）。总吞吐接近时，调度优先方向会显著改变哪类请求先完成。

### 机制消融显示收益来源，也暴露轻载与同卡隔离代价

为隔离收益来源，原文在不同代表负载上分别改变一个机制，并保留同硬件、同精度与对齐参数。DeepSeek-V2-Lite 的计算较轻且原生支持 SGLang，适合量出跨进程解耦与外部 KV 管理的固定开销；下面的吞吐与平均首个词元时间曲线给出这一成本边界，随后各负载分别隔离共享、调度与传输机制。

![原论文 Figure 7：Measured overhead of three-plane cross-process decoupling and global KV management on…](/audio-research-portal/images/papers/2606.31093/figure-7-c43c2b4fe2734db0.png)

> **图片来源：** 原论文 PDF 第 14 页（含图 7）

*论文图 7：DeepSeek-V2-Lite 在并发度 1 至 64 下的外部状态管理吞吐与平均 TTFT 开销（原论文 Figure 7）。*

该图两个面板横轴均为并发度 1 至 64，子图 a 比较冷启动 1K 与 4K 前缀命中负载下的输出吞吐，子图 b 纵轴为对数刻度的平均 TTFT，并用文字标出 p95 尾部差值。子图 b 的低并发标注显示，冷启动平均 TTFT 增加 4.5 ms，前缀命中平均 TTFT 增加 7.9 ms；正文报告全范围保持原生 SGLang 吞吐的 97.3%–99.8%，4K 命中平均 TTFT 增加在 7.9–33.1 ms、并发度 64 的 p95 增加 24.2 ms，吞吐相对标准差小于 1%。这些毫秒差值衡量系统调度与外部状态管理成本，与模型生成质量分属不同指标。

#### 共享、调度与编码器解耦

调度重叠和权重共享的隔离结果较直接。Qwen3-Omni 并发度 32 时，关闭 Thinker 与 Talker 两侧调度重叠后的受控吞吐为 122.3×RT，保留重叠后为 184.9×RT，原文报告贡献 +51.2%；BAGEL 并发度 16 的受控对比为 334.1 对 362.4 tok/s（词元每秒），贡献 +8.5%。同卡共享权重回收 25.4 GiB，使共享 KV 池从 36.8 GiB 增至 62.2 GiB（1.69 倍），避免长上下文并发度 32 被拆成两批；长输入吞吐提高 8.3%，TTFT p95 从 147.3 s 降到 101.9 s（降低 30.8%），峰值并发度由 25 提高到 32。

编码器单独成角色也带来可测收益：Qwen3-Omni 在未缓存图像加文本、并发度 16 时，解耦编码相对同参数同置基线把吞吐从 30.2×RT 提到 37.1×RT（+23.0%），文本 TTFT 降低 55.2%，TTFA p50/p95 从 1,492.1/1,751.4 ms 降到 967/1,224 ms。扩散跨请求步级批处理在 512×512、并发度 8 时使去噪快 10.8%，在接近算力饱和的 1024×1024、并发度 2 时快 6.5%。OpenVLA 通过目录内钩子复用动态视觉批处理、连续批处理和 CUDA Graph，在并发度 16 达到 23.93 req/s，对官方串行实现的 6.21 req/s 为 3.85 倍，中位与尾部延迟都降低 71% 以上。

#### 异构传输、冷层与回边循环

跨节点张量并行改变时，收益来自发送端按目标布局预打包。MiniCPM-o 4.5 的 8K 跨节点传输中，同构 1→1 的纯带宽为 21.38 GiB/s 对原生 17.95 GiB/s，TTFT 基本持平（1,183.4 ms 对 1,181.1 ms）；2→1 的纯带宽从 1.77 GiB/s 提到 22.75 GiB/s，计入打包后的端到端为 8.89 GiB/s，TTFT 从 1,234.4 ms 降到 734.1 ms；1→2 的纯带宽从 0.90 GiB/s 提到 21.09 GiB/s，计入打包后为 10.22 GiB/s，TTFT 从 2,377.2 ms 降到 1,221.4 ms。多请求流水把端到端聚合带宽提升到 16.54 与 16.05 GiB/s，单请求仍需支付打包净开销。

冷层和回边循环验证了状态平面的另一边界。DeepSeek-V2-Lite 在 64K 会话工作集压到 24K HBM、并发度 8 时，启用本地 NVMe 3 级卸载的稳态吞吐为 8.74 req/s，对纯 HBM 的 2.47 req/s 为 3.54 倍；TTFT p50/p95 从 1,743.6/3,251.5 ms 降到 353.2/930.2 ms，达到充足主机内存 2 级基线的 90.9%，960 个请求的贪心输出逐字节一致。DreamLLM 的 4 轮交错图像文本生成在并发度 8 时从官方 0.199 req/s 提到 0.506 req/s，跨角色循环单轮额外开销 22.49 ms（匹配内核单轮的 0.99%），并发度 1–16 无死锁；加入模型目录内的批处理与算子优化后达到 2.54 倍。这些数字绑定各自工作集与软件版本，适用范围按实验条件界定。

### 适用边界、复现前提与未验证部署条件

三角色平面的代价在超轻请求和同卡多角色共存时最清楚。OpenVLA 在并发度 1 只达到匹配内核单进程上限的 64.9%，说明跨进程图像传递与四角色同步协调的固定成本在轻载下占比显著；并发度 16 恢复到 82.9%。BAGEL 单卡混跑时，多角色同置虽消除权重复制，同时缺少流式多处理器（SM）的计算配额隔离与扩散去噪的步级抢占，理解请求尾部因此比拆到两块 GPU 更差；原文通过配置拆分缓解，并指出这不等同于硬件隔离或步级让出机制。

引擎与硬件范围也有明确边界。当前原型只在 SGLang 上完成状态计算解耦适配；扩展到其他分页注意力引擎需要调整计算流基础层的槽位与生命周期回调，控制流、数据流和模型目录可保持原样。性能验证限于 NVIDIA CUDA 显存池、标准分页 KV 布局和两节点四块 140 GiB H20-3e；更小 HBM 容量可能更早从同卡权重共享受益。冷层只在单节点本地 NVMe 上验证，更大集群、其他硬件、非标准注意力布局和按工作负载自动规划部署留作后续工作。

复现条件需要区分三件事：作者代码仓库当前可用，说明文档覆盖安装与推理但完备度为部分；模型权重在原文中按多个外部检查点名称列出；统一模型权重包、训练数据和交互式演示站点的状态在原文中未说明。拿到代码后仍需按清单准备各模型检查点与依赖，任意拓扑开箱部署也超出本文验证范围。语音质量证据限于 Whisper WER 与逐词元、逐像素一致性，人工听测、听众数量与主观置信区间留待补充；系统吞吐与尾延迟证据较强，自然度与听感结论的支撑较弱。

总体看，Omni-Flow 适用于请求路径会动态分支或循环、角色需要共享 KV 或权重、并愿意用少量跨进程固定成本换取主流引擎复用与尾延迟改善的部署；请求极轻、单卡计算隔离要求高或引擎、硬件超出上述范围时，收益与兼容性会受协调开销和适配边界约束。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Qwen3-Omni 流式评测按每 10 个音频编解码帧输出 1 个 800 ms 波形块，主评测所有并发水平停顿比例为 0%；原文未披露输入采样率、声道数、码率、编码帧率或专门前瞻窗口。Qwen3-Omni 在并发度 32 的每请求 RTF p50/p95 为 0.146/0.171；采样点数等缺失量按原文留白。
- **训练与评测数据**：无模型训练阶段。所有评测模型以已训练检查点进行冻结推理；评测数据集包括 VBench、GEdit-Bench、RealWorldQA、Seed-TTS 与 VLA Manipulation Suite，另有 DreamLLM 5 个场景多轮请求以及 DeepSeek-V2-Lite、MiniCPM-o 4.5 的机制负载。原文未报告训练数据规模、语种或划分。
- **算力与训练耗时**：无模型训练阶段，故无训练 GPU 步数或耗时。端到端评测在一对同构双 GPU NVIDIA H20-3e 节点上进行，共 4 块 140 GiB HBM3e GPU，每节点配置双路 Intel Xeon Platinum 8480+ 处理器、392 GiB 主机内存、NVLink 与双端口 100 GbE RoCE v2；部分微基准为纯 CPU、单节点 NVMe 或 Redis 测试。
- **核心超参数与配置**：无优化器、学习率、批大小或训练损失。评测统一 BF16；BAGEL 为 1024×1024、50 步流匹配、图像文本理解用温度 0 贪心解码、文生图两分支引导系数 4.0/1.0、图生图三分支引导系数 4.0/2.0；Qwen3-Omni 每块 10 帧、800 ms，Thinker 与 Talker、解码器分置两块 GPU；DeepSeek-V2-Lite 页大小默认 128，微基准另测 64 与 16。Talker 非贪心采样温度原文未披露。
- **推理速度与部署开销**：原文未给统一单条时延。Qwen3-Omni 并发度 32 流式语音吞吐 184.9×RT，TTFA p50/p95 253/433 ms，RTF p50/p95 0.146/0.171，停顿比例 0%；BAGEL 同卡共享权重回收 25.4 GiB，使共享 KV 池由 36.8 GiB 扩至 62.2 GiB；OpenVLA 超轻并发度 1 达到匹配内核单进程上限的 64.9%。
- **开源产物与协议状态**：作者代码仓库当前可用，说明文档覆盖安装与推理，完备程度为部分；原文列出若干公开模型检查点名称，统一模型权重包、训练数据与交互式演示站点的状态留白。完整运行仍需按清单准备各自检查点与依赖，代码、权重与可直接运行系统分属不同复现检查项。
- **附录与补充材料要点**：附录 A-D 给出三角色平面边界与 SGLang 回调接口、资源 YAML 与跨框架代码对比、硬件软件及检查点清单、输出质量检验，以及 M*、异构传输、冷层卸载、细粒度页和故障注入的补充绝对值与验证结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2606.31093v3)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将调度、状态与计算拆成三层，并以声明式工作流、统一 KV 槽池和复用 SGLang 管线支撑多类复合多模态推理。

- 核心优势：同卡权重共享使共享 KV 池由 36.8 GiB 增至 62.2 GiB、TTFT p95 由 147.3 s 降至 101.9 s，跨节点重分片给出 5.0/11.4 倍端到端有效带宽。

- 核心优势：评测覆盖 SGLang-Omni、vLLM-Omni 与 M* 等强基线、多种公开任务、压力与故障测试，并保留 TTFA p50 和混合总完工等负结果。

- 主要短板：只有自动 WER、CLIPScore、准确率和一致性检查，没有人工主观听测、MOS 或正式统计显著性与等效性检验，且 Seed-TTS WER 1.55% 高于 SGLang-Omni 的 1.31%。

- 主要短板：超轻负载存在明显固定协调成本：OpenVLA C=1 保持率为 64.9%，且 Qwen3-Omni TTFA p50 253 ms、BAGEL 混合总完工 176.3 s 分别未胜出。

- 主要短板：性能只在两节点四张 H20-3e 与 SGLang 后端、标准分页布局上验证，vLLM 后端、其他硬件、非标准布局和更大集群尚未实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
