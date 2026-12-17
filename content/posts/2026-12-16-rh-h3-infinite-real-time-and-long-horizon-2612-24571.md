---
title: "RH-H3 Infinite: Real-Time and Long-Horizon Audiovisual Generation with a 33B Diffusion Transformer"
date: 2026-12-16
draft: false
tags: [音视频生成, 扩散模型, 知识蒸馏, 模型量化, 实时处理]
categories: [论文速递]
description: "固定 4.25 秒窗口加自强制四步蒸馏与紧凑稀疏传输实现 0.9932 实时系数，新区域距离降 16.7% 而复用尾部几乎不动。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24571"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "八卡无互联下十分钟声画一对一生成的窗口循环与稀疏执行"
paper_digest_original_title: "RH-H3 Infinite: Real-Time and Long-Horizon Audiovisual Generation with a 33B Diffusion Transformer"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24571v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24571v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24571v1.pdf"
paper_digest_version_manifest_sha256: "036a1154064b4963376847e0a9f3f44d1757a9041de8287874109ccde1b1d8a7"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "固定 4.25 秒窗口加自强制四步蒸馏与紧凑稀疏传输实现 0.9932 实时系数，新区域距离降 16.7% 而复用尾部几乎不动。"
paper_digest_reader_sections: [{"heading":"短片段模型为何难以直接拉长到十分钟声画","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定窗口循环与双路校正：从令牌到声画的完整路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"旋转量化与稀疏跨组传输：把重复结构编译为执行计划","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"八卡发布吞吐与期限：从首帧到 600 秒的实测","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"历史与输出校正：新区域收敛而尾部几乎不动","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现前提：什么成立、什么尚未验证","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haonan Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Linxin Guo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongyuan Liang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haojie Ren"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yu Tang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Simeng Tao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jian Wen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hao Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoya Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dehai Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Huajian Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yihan Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhu Zhang"}]
paper_digest_abstract_sha256: "2e4b3fbc367b7d6b0d15d55484df06c3e067ea9692e7005c6d17c0a02a1bc39e"
paper_digest_sidecars: {"citation.bib":{"sha256":"de1d2c7be89f538efcd94956f29800df7c38b8607a26d8a319ac696488457e6d","url":"/audio-research-portal/client/papers/2026-12-16/2612-24571/citation.bib"},"citation.json":{"sha256":"6cf418d1634f7e1f04b2bbcc11fd25ca4a4897dc015f565d646f1e7a97deba59","url":"/audio-research-portal/client/papers/2026-12-16/2612-24571/citation.json"},"citation.ris":{"sha256":"736ed89838094095bb96ed2820bd691240066ee645102440fca5e4de5e24416b","url":"/audio-research-portal/client/papers/2026-12-16/2612-24571/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e7d11dae73234ca693759e31ef1d942e2809810c3870affc9798478c195e129d","url":"/audio-research-portal/client/papers/2026-12-16/2612-24571/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "cee38877425717ea6d5852d5e57ea31c807fa16ff57ee713c1d8a8718ad98a69"
paper_digest_api_reader_plan_sha256: "e84237fa148a17f25783372ca3fb69b8aab4fc770fc13bd04c7f942b40b72b9c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "958752c9ed7ed7190769cc1eb2796bf689d60241c8e5e4f9737f98d2b426840e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "054068f283dee9b37c3d49119267b4b98da7e92b3ee4e32c982cfe5964e71132"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a1c61fd9e12769372e38de922fbe2baa5288591199dee99aa6a6d803549ff481"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d1cfcf93b4c696a30cff5776c717fc7dfbb32fdb129a9d7697a7b9cc78f36965"
paper_digest_api_reader_resource_count: 10
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 八卡无互联下十分钟声画一对一生成的窗口循环与稀疏执行

> 英文题目：*[RH-H3 Infinite: Real-Time and Long-Horizon Audiovisual Generation with a 33B Diffusion Transformer](https://arxiv.org/abs/2612.24571v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.7/10 | 清晰度 7.2/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.2/10 | 工程/实践 7.8/10


## 👥 作者与机构

- Haonan Li：机构信息未能从 arXiv PDF 文本可靠映射
- Linxin Guo：机构信息未能从 arXiv PDF 文本可靠映射
- Hongyuan Liang：机构信息未能从 arXiv PDF 文本可靠映射
- Haojie Ren：机构信息未能从 arXiv PDF 文本可靠映射
- Yu Tang：机构信息未能从 arXiv PDF 文本可靠映射
- Simeng Tao：机构信息未能从 arXiv PDF 文本可靠映射
- Jian Wen：机构信息未能从 arXiv PDF 文本可靠映射
- Hao Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoya Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Dehai Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Huajian Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Yihan Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhu Zhang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 本文研究在 8 张 RTX 5090 跨两个 PCIe 交换机且无 NVLink、单卡 32 GiB 条件下，用 33B MiniMax-H3 扩散变换器实现 10 分钟级 1:1 音视频同步生成，输出为 768 × 1,344、24 fps 视频与立体声音频，每标准延续释放 4.25 s 介质。原生模型面向 4 s 至 15 s 短片，直接延长会同时放大两类困难，注意力历史使每步代价随长度增长，而窗间复用自生历史会让边界误差逐窗传播。原文将固定窗重复表述为调度机会，同时将复用历史明确为需检验分布偏移的位置。

**核心思路与方法架构：** 核心增量是保持窗长与 4 次函数求值不变，把可重复稀疏掩码编译为紧凑传输与静态 CUDA 索引，并以自强制蒸馏学生适配自身历史。标准窗含 37 个视频隐帧，其中 7 帧为继承历史，30 帧待生成，每声道另含 207 个音频隐帧，有无参考音频时总词元分别为 40,574 与 40,254。50 层变换器每窗运行 4 次，共访问 200 层，其中 192 个稀疏层与 8 个稠密层，两组 4 卡按 TP4×CP2 分序列，设备 d 与 d+4 配对。投影侧融合旋转与 NVFP4-RHT16 打包，激活路径由每层 1.656 ms 降至 0.353 ms，加速 4.69 倍，解码与后处理与去噪并行以塞进 4.25 s 播放预算。

**关键实验与核心代价：** 两次 10 分钟流各生成 600.167 s 介质，耗时分别为 596.061 s 与 596.697 s，对应实时因子为 0.9932 与 0.9942，每秒成品约耗 7.95 GPU 秒，650 ms 起播缓冲下 602 个分片全部满足模拟播放期限。在覆盖 12 个窗口、以原始语音协议评测的内部检查点对照中，发布用的 Exp4c / 080 的 CER 为 0.0000，低于 Exp2 / 80 EMA 的 0.0093，该对照保持窗数与语音评测协议一致，说明发布检查点未以语音可懂度回落换取接缝优化。固定掩码下每 GPU 对每稀疏层双向请求由 135,352,112 字节降至 44,922,928 字节，减少 66.81%，11 个普通窗均值由 4,275.00 ms 降至 4,216.38 ms，由高于预算转为低于预算，部署路径相对稠密 Flash 路径发布时间缩短 57.0%。141 窗消融中联合校正使 30 帧新区协方差距离由 0.10536 降至 0.08778，降幅 16.7%，但 7 帧尾由 0.10738 变为 0.10762，基本不变，单用历史校正尾最低，构成明确负结果。

**适用边界与深读导览：** 结论仅在固定双分区 PCIe 拓扑、独占 8 卡、同一人物与重复脚本、本地发布计时下成立，长流余量仅占总时长 0.68% 与 0.58%，首分片超 6 s，冷启动、网络抖动与并发需另测。以首窗为锚可能抑制真实运动，位置匹配参考在 4 对短窗中尾距离全部下降，固定机位 Y3 在 11 缝中 0 跳跃且角落 SSIM 为 0.968。建议对照细读稀疏掩码如何同时决定传输字节与核内预取，以及新区增益为何能改善尾协方差统计却不改变尾相关结构。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/RH-RunningHub/RH-H3-Infinite> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/RunningHub-Official/RH-H3-Infinite-Weights> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 数据相关资源：<https://huggingface.co/datasets/RunningHub-Official/RH-H3-Infinite-Demos> — 链接不可用（HTTP 401）

- 模型相关资源：<https://huggingface.co/MiniMaxAI/MiniMax-H3> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 模型相关资源：<https://huggingface.co/LBH-123-AI/Minimax_h3_latent_Upscaler> — 链接可访问（HTTP 200）；含权重文件（.pth/.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/sensenova/SenseNova-Realita-V1.0> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 数据相关资源：<https://modelscope.cn/datasets/RunningHubAI/RH-H3-Infinite-Demos> — 链接可访问（HTTP 200）

- 模型相关资源：<https://modelscope.cn/models/MiniMaxAI/MiniMax-H3> — 链接可访问（HTTP 200）

- 模型相关资源：<https://modelscope.cn/models/LBH-123-AI/Minimax_h3_latent_Upscaler> — 链接可访问（HTTP 200）

- 模型相关资源：<https://modelscope.cn/models/SenseTime/SenseNova-Realita-V1.0> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短片段模型为何难以直接拉长到十分钟声画

33B 参数的扩散变换器 MiniMax-H3 原生面向 4 s 至 15 s 片段，本文追问其能否在 8 张 RTX 5090 上跨越两个 PCIe 交换机且无 NVLink 时维持端到端一对一生成。2 次独立启动各产生 600.167 s 立体声音频与 768 × 1,344 视频，帧率为 24 fps。从预热后首个请求到本地发布分别用时 596.061 s 与 596.697 s，实时系数为 0.9932 与 0.9942。每秒成品约消耗 7.95 个 GPU 秒，8 卡独占是其前提。

#### 固定窗口与延续方式

一个普通延续窗口继承 7 个视频潜变量帧并新生成 30 帧，每通道继承 37 个音频潜变量并新增 170 个。经交叠处理后释放 102／24 ＝ 170／40 ＝ 4.25 s 同步媒体。含参考音频时输入为 40,574 个令牌，不含时为 40,254 个。50 层乘以 4 次评估形成 200 次层访问，其中 192 个为稀疏层。首尾两层保持稠密，其余层共享同一稀疏掩码与传输分段，同一版式在层间与步间反复出现，为提前编排通信留下结构。

统计瓶颈在于只有 30 个新视频潜变量帧中的最后 7 帧会回到下一窗口，模型反复以自身预测为条件。边界处残留的误差会进入下一轮去噪，分布漂移随 140 次反馈累积。固定窗口限定了单步计算量，却未限定误差传播。评估必须同时看新区域与真正被复用的尾部，而不能只看单窗质量。首窗前 7 帧提供锚定参考，写回时保留原始历史，条件分支则使用校正后历史，两条路径分工不同。

四次评估构成一次完整去噪，冻结主干提供教师预测，两个秩 128 适配器分别承担学生分支与分数估计分支。训练与推理共享四步历史噪声与交叠还原，学生以 0.65 概率在自身延续上展开至多三个窗口。投影先做旋转再做 NVFP4 打包，激活路径由 1.656 ms 降至 0.353 ms。同一稀疏掩码同时决定跨组键值分片与核内预取索引，紧凑传输把每对卡每稀疏层请求字节压低 66.81%。已解码窗间隔均值由 4.275 s 降至 4.216 s，落到 4.25 s 播放预算之内，为长流累积余量留下起点。

#### 吞吐与编排放在同一脚本下

主流离线做法只优化单窗速度，本文把吞吐、漂移与语音可懂度放在同一脚本下比较。CinemaDirector 负责在镜头切换时丢弃历史并保留资产，直播智能体可在静音段缩短窗口以换取响应。9 张图像与 3 段视频的自适应预算限制每窗新增令牌，避免参考堆叠拖慢去噪。在满载下该预算把参考令牌由 32,880 个压至 7,164 个，去噪器耗时由 79.61 s 降至 38.22 s，峰值分配同步下降。

2 次长跑均在 5 个预热窗口后重置生成历史，保留模型、参考前缀与缓存后从首个请求计时。计时覆盖条件编码、4 步去噪、潜变量延续、解码、后处理、H.264 与 AAC 编码、片段封装与本地发布，磁盘归档在计时之后。两轮使用同一脚本与不同种子，未做播放限速，冷启动、网络分发与播放均不在内。短跑十三窗均值仍略超实时，长跑则以每窗数十毫秒余量累积覆盖启动与收尾。

每次长跑包含 141 个窗口与 301 个媒体片段，其中 66 个窗口含语音。视频与音频轨时长分别为 600.18807 s 与 600.18800 s，名义时长按帧数折算为 600.167 s。首个片段到达超过 6 s，后续片段以模拟播放检验期限，650 ms 缓冲下全部满足期限。缓冲降至 500 ms 时仍有 3 个片段迟到，降至 600 ms 时仅剩 1 个片段迟到约 19.7 ms，说明启动余量对长流至关重要。

去噪器在 2 次长跑中分别占据 438.62 s 与 438.77 s，解码占据 143.23 s 与 143.32 s。去噪路径缩短后，解码在剩余成本中占比上升。按 24 fps 计，有用功是完整同步的 1 秒音视频，而非单一算子耗时，片段发布时间戳是最终判据。十三窗累计余量不足以抵消收尾，而百四十一窗以 4.949 s 与 4.231 s 累积时间换得 4.105 s 与 3.470 s 最终余量，约占总时长 0.6% 左右。该余量来自每窗数十毫秒节省的累积，而非单算子峰值速度。

### 固定窗口循环与双路校正：从令牌到声画的完整路径

要理解为何只校正新区域不够，需先看清两处校正的位置。历史校正作用于输入副本，输出校正只改新生成的潜变量，原始历史在写回时保持逐位一致。下图以视频路径示意 7 帧恢复、23 帧首批新帧与最后 7 帧尾部的划分，以及下一窗口历史的来源。首 7 帧提供参考，均值、协方差与频谱目标均来自初始窗口。

![原论文 Figure 10：Where the two corrections act.](/audio-research-portal/images/papers/2612.24571/figure-7-1d10830bcbe7adc7.png)

*论文图 7：历史校正与输出校正分工及窗口间七帧历史接力示意（原论文 Figure 10）。*

图中上半给出校正与去噪的串联，下半给出窗口内索引。窗口 \(t\) 的 7 个恢复帧对应索引 0 至 6，新区域对应 7 至 36，其中 30 至 36 为最后 7 帧。\(Z_{t}\) 经输出校正后仅取尾部 7 帧作为 \(H_{t+1}\)，下一窗口再拼 30 帧新噪声帧。原始 \(H_{t}\) 经旁路直接用于写回校验，600 处边界均逐位通过。每步以共享噪声覆写历史，这是区分条件漂移与写回污染的关键。

取 S1 英语街景在 100 s 附近的 1 s 为例，它约占一个 4.25 s 窗口的 1/4，对应约 24 帧视频与每通道约 48,000 个采样点的成品。潜变量侧，视频张量形状为 [1，24，37，84，48]，按 1×2×2 分块每帧得到 42×24 ＝ 1,008 行，7 帧历史占 7,056 行。每通道立体声音频各有 207 行、每行 32 维，历史占 [0，37）与 [207，244）。40,574 个令牌被切分为每分区 20,287 个令牌、159 个至多 128 令牌的片，末片各 63 个有效键。

训练时冻结 MiniMax-H3 主干并关闭适配器得到教师预测，学生与分数估计器各用一套秩为 128 的 LoRA 适配器，默认 Exp4c 配方自 Exp2 / 40 检查点初始化。学生以前向 NVFP4 加直通梯度训练，推理前将适配器合并。以 0.65 概率对实拍样本启用自强制，至多以 3 个自生窗口为条件，训练与推理共享 4 步、历史噪声与交叠恢复。推理时每窗固定 4 次函数评估，标称时长按 \(F／24\) 计算，\(R = t_{J}／D ≤ 1\) 时达到一对一，\(C_{GPU} = 8R\) 为每秒成品的 GPU 秒数。

### 旋转量化与稀疏跨组传输：把重复结构编译为执行计划

NVFP4 以 16 个数为一组共享缩放，一次大幅值激活会抬高同组量化步长并连带粗化邻值表示。为降低这种组内干扰，对激活块与权重块沿归约维同时左乘正交变换。记对角符号阵为 \(D_{s}\)、归一化哈达玛阵为 \(H_{16}\)，取 \(Q = D_{s}H_{16}\) 则 \(QQ^{⊤} = I\)，理想恒等式为 \((X_{b}Q)(W_{b}Q)^{⊤} = X_{b}W_{b}^{⊤}\)。实现上仅变换激活，变换后权重与缩放直接存于检查点。单束道处理 2 通道，寄存器蝶形加异或偏移 1、2、4 交换后按对打包为 E2M1，并按块布局写入 FP8 缩放。算子实测激活路径由 1.656 ms 降至 0.353 ms，加速 4.69 倍，量化加矩阵乘共 3.150 ms 每层。

#### 旋转量化与分组传输

节点配置 8 张 32 GiB 的 RTX 5090，同交换机下 4 卡组成张量并行组 TP4，拓扑记为 PIX，两组之间再以 2 路上下文并行 CP2 切分序列，跨组流量经过 NUMA 间 SYS 链路。每卡归一化并调制本地行后，对输入分片做 NVFP4 投影，查询、键、值投影共 3×14×128 ＝ 5,376 通道。融合核完成查询键归一化、前 96 维旋转位置编码与 3 路切分，再以转置核整理为批量、序列分片、14 头、128 维布局。前缀含文本、参考图像、目标音频与参考音频共 1,536 ＋ 1,008 ＋ 414 ＋ 320 ＝ 3,278 个令牌，每视频潜变量帧再贡献 1,008 行，总计 \(N = 3,278 + 37×1,008 = 40,574\)。

三槽流水把键码与依赖对端归约的缩放解耦，使首个载荷先行。G1 转置查询、键、值并产生 FP8 数值、块均值与标志，按默认语音布局抽样 40 个视觉行与 39 个文本或音频行构造秩 32 基，向对端发送 14×32×128×2 ＝ 114,688 字节数据。G2 在收到基后编码查询与键，引入补偿通道并归约 6 个 FP32 最大值，仅回传 24 字节。G3 用共享最大值算出查询键缩放与分数乘子，部署路径把缩放附于第二段。每卡捕获 7 张计算图覆盖 3 段准备、本地注意、两路远端分支与合并，首尾稠密层另用 5 段传输，复用分支索引与计算图以减少启动开销。

#### 稀疏掩码与三分支合并

默认取半径 \(r = 4\) 与边界带 \(h = 4\)，每潜变量帧预算 8 片并对齐到片边界。每分区 20,287 个令牌切为 159 片，每片至多 128 个令牌，末片各余 63 个令牌。CP0 把前缀与相邻 8 个锚定片编为一段，CP1 保留尾部 8 片，所有查询均可见对侧锚定段。若查询片与键片覆盖帧区间为 \([u_{q},v_{q}]\) 与 \([u_{k},v_{k}]\)，则按 \(d(q,k) = max(0,u_{q}-v_{k},u_{k}-v_{q}) ≤ r\) 选取远端边界片。CP0 视频查询读本地前缀与起始帧，CP1 读本地结束帧，前缀查询保留完整前缀与近缝 8 片并按偶数首帧采样远端视频片。

159 个查询片共享 34 个远端键片，每头计算 5,406 对但每片只传一次，双向远端对共 8,877 对。固定掩码下双向请求由 135,352,112 字节降至 44,922,928 字节，少 66.81%。首段缩放至少提前 1.018 ms 到达，本地核掩盖了提前量，方程 \(t_{ready,1} = max(t_{local},t(D_{1}))\) 在样本中为零等待。三个分支各自归一化后按 \(w_{j} = l_{j}2^{m_{j}-m}\) 加权合并，避免直接平均丢失相对权重，合并核以 FP32 累加后存回 BF16。紧凑传输在全部 10 轮配对单层实测中均缩短延迟，中位降幅约 4.5%，且 4 路输出按位一致，数值校验与显式 Softmax 对照保持低误差。

### 八卡发布吞吐与期限：从首帧到 600 秒的实测

#### 10 分钟余量与启动摊销

2 次 10 分钟的端到端证据是判断实时性的起点。子图 (a) 给出 S1 在 0:01、1:40、3:20、5:00、6:40、8:20 与 9:59 的人像与音频包络，语音呈块状而静音段接近零线。子图 (b) 以窗口为横轴、就绪帧数除以 24 减去已耗时间为纵轴，子图 (c) 以条形区分终态余量与编码复用排空。下文先读累计领先，再对齐终态发布时间。

![原论文 Figure 1：Ten minutes on eight RTX 5090 GPUs. (a) S1 frames and audio envelope.](/audio-research-portal/images/papers/2612.24571/figure-1-3488e120ca45eb74.png)

*论文图 1：十分钟连续生成的抽帧与包络及累计领先与终态余量（原论文 Figure 1）。*

子图 (b) 中蓝色圆点 S1 始终位于橙色方块 S2 上方，两条曲线自窗口 1 的约 0.6 s 起单调爬升，至窗口 141 分别达到约 5.8 s 与 5.0 s，标记点位于 36、71、106 与 141。子图 (c) 中 S1 实色条标注 ＋4.105 s，S2 为 ＋3.470 s，斜线排空段分别延伸至 5.853 s 与 5.151 s。冷启动、网络投递与播放均不计入，余量仅覆盖本地发布后的编码器与复用器排空。

时间预算表把启动、稳态与收尾拆开，是理解 13 窗与 141 窗为何结论相反的关键。\(g_{1}\) 为首窗就绪，\(\bar{t}\) 为计入末窗的平均窗间隔，\((W-1)(4.25-\bar{t})\) 为累积盈余，\(t_{J}-T_{g}\) 为解码就绪后的终态发布时间。D 为 4 次短跑均值，S1 与 S2 为 10 分钟长跑，单位均为秒。

| Run | Windows | g1 | ¯t | Accrued | Finalization | Final margin |
| --- | --- | --- | --- | --- | --- | --- |
| D | 13 | 4.222 | 4.2180 | 0.384 | 1.783 | −0.453 |
| S1 | 141 | 4.263 | 4.2146 | 4.949 | 1.748 | +4.105 |
| S2 | 141 | 4.246 | 4.2198 | 4.231 | 1.682 | +3.470 |

D 在 13 窗下 \(\bar{t} = 4.2180\) s，累积 0.384 s 不足以覆盖 1.783 s 收尾，终态余量为 -0.453 s，刚好错过一对一。S1 与 S2 在 141 窗下 \(\bar{t}\) 分别为 4.2146 s 与 4.2198 s，累积 4.949 s 与 4.231 s，扣除 1.748 s 与 1.682 s 收尾后仍余 ＋4.105 s 与 ＋3.470 s，仅占各自时长的 0.68% 与 0.58%。同一执行路径在短窗不及格而在长窗达标。

#### 5 条执行路径与渲染一致性

5 条执行路径在同一预量化线性层、4 步、脚本与编码器下比较，A 为稠密 Flash 同步取数，E 为稠密 DeCo 5 段，B 与 C 仅首末层稠密、其余 48 层共享稀疏掩码，D 在 C 基础上首包提前。子图 (a) 按 DiT、解码与其他 3 段堆叠均值，虚线标 56.167 s 标称，子图 (b) 按启动轮与种子配对显示节省。

![原论文 Figure 13：Five execution paths and two controlled comparisons.](/audio-research-portal/images/papers/2612.24571/figure-8-2b685e979f49eb66.png)

*论文图 8：五条执行路径均值耗时与配对节省的受控对比（原论文 Figure 13）。*

子图 (a) 中 A 为 131.67 s，E 为 74.40 s，B 为 57.32 s，C 为 56.52 s，D 为 56.62 s，D 相对 A 少 57.0%，相对 E 少 23.9%。子图 (b) 上半 B 到 C 均值 ＋0.793 s，四次分别为 0.620 s、0.738 s、1.120 s 与 0.693 s，其中 DiT 内占 0.638 s。下半 C 到 D 均值 -0.097 s，四次中 2 次 D 更快。B、C、D 在同一种子下复用文件、像素与 PCM 哈希完全一致，A 与 E 输出不同。

渲染一致性表检验执行路径是否以画质为代价换速度。每路径取两个种子等权平均，同一种子重跑哈希一致。肖像列为与参考人像的 SFace 余弦，初窗列为与初始窗口均值嵌入的相似度，拉普拉斯方差衡量灰度纹理，边界超量比较缝两侧 5 帧均值，语音均方根取每采样点半秒音频段。

| Path | Portrait | Initial window | Laplacian var. | Boundary excess | Speech RMS |
| --- | --- | --- | --- | --- | --- |
| A | 0.8190 | 0.8596 | 60.24 | −0.537 | 0.0637 |
| E | 0.8150 | 0.8556 | 60.98 | −0.458 | 0.0620 |
| B, C, D | 0.8225 | 0.8674 | 68.69 | −0.293 | 0.0653 |

A 肖像 0.8190、初窗 0.8596、纹理 60.24、边界 -0.537、语音 0.0637，E 为 0.8150、0.8556、60.98、-0.458、0.0620，B、C、D 为 0.8225、0.8674、68.69、-0.293、0.0653。A 与 D 肖像仅差 0.0035，纹理却差 8.45，边界负值说明过渡小于邻近对照。这些描述性指标不支持知觉等价，语音是否逐词可恢复需看离线转写。

### 历史与输出校正：新区域收敛而尾部几乎不动

#### 10 分钟内的新旧分离

2×2 消融以首位表示历史校正 C、末位表示输出校正 G，00 为全关，10 只开 C，01 只开 G，11 全开。6 窗与 141 窗均固定脚本、种子与初始窗，首窗哈希一致，首个延续的 G 输入在 C 固定时一致，600 处前缀逐位恢复。下图按 30 帧新区与 7 帧尾部分面板显示协方差距离，每点为 trailing 13 窗、即一个剧本周期的滑动均值。

![原论文 Figure 18：Covariance distance over ten minutes.](/audio-research-portal/images/papers/2612.24571/figure-11-81a5c84c6050b6cb.png)

*论文图 11：十分钟内新区与尾部协方差距离随延续窗的变化（原论文 Figure 18）。*

子图 (a) 30 帧新区中灰色虚线 00 最高，徘徊于 0.10 至 0.11，蓝色方块 10 降至约 0.09，橙色菱形 01 与绿色三角 11 最低，约 0.085 至 0.09。子图 (b) 7 帧尾部 4 条曲线交织于 0.09 至 0.11，10 在中段一度最低而末段回升，11 全程未拉开。两面板共享纵轴且均为位置匹配参考，平均数掩盖了尾部在语音与静音段的反向变化。

下表为 140 个延续窗的直接均值，初窗除外、末窗计入，测量点在下一次 C 与噪声注入之前。新 30 与尾 7 为协方差距离，尾 7 相关为去幅度的相关距离，潜变量变化为相邻新潜变量均值绝对差，身份为与参考肖像的 SFace 余弦，拉普拉斯方差为纹理。

| CG | New 30 | Tail 7 | Tail 7 corr. | Latent change | Identity | Laplacian var. |
| --- | --- | --- | --- | --- | --- | --- |
| 00 | 0.10536 | 0.10738 | 0.08696 | 0.2917 | 0.8256 | 75.09 |
| 10 | 0.09330 | 0.10126 | 0.08132 | 0.2911 | 0.8250 | 78.93 |
| 01 | 0.08769 | 0.10832 | 0.08090 | 0.2867 | 0.8229 | 68.63 |
| 11 | 0.08778 | 0.10762 | 0.08018 | 0.2868 | 0.8206 | 69.03 |

00 新区 0.10536、尾 0.10738、尾相关 0.08696、变化 0.2917、身份 0.8256、纹理 75.09，11 为 0.08778、0.10762、0.08018、0.2868、0.8206、69.03。新区降 16.7%，尾相关降 7.8%，尾协方差反增 0.00024，单开 C 的尾协方差 0.10126 最小。按语音切分，00 到 11 在 66 个语音窗由 0.12290 升至 0.12741，在 74 个静音窗由 0.09353 降至 0.08997。双校正同时让变化降 1.7%、纹理降 8.1%。

固定相机下仅匹配潜变量统计仍留不住房间布局。Y3 在第 1 次评估只看肖像，第 2 至 4 次再加初始场景潜变量为第二视觉参考，768 × 1,024 下参考由 768 增至 1,536 个令牌。9 策略 12 窗中，无跳变三者里 Y3 角落 SSIM 达 0.968、带状比 1.45 最低，峰值由 Y2 的 13.69 降至 6.07，显存由 13.91 GiB 升至 15.94 GiB。门控把建立运动与锚定场景分开，计划切镜时可直接移除该参考。

#### 参考位置与语音可懂度

离线语音表检验长时复用是否损伤逐词可恢复性。48 kHz AAC 按包时间戳对齐，每语音块两侧各垫 250 ms，混为单声道重采样至 16 kHz，Whisper 小模型以 CPU INT8、束宽 5、温度零、固定语种、无语音活动检测、无提示词独立评分。英文按词、中文按字算最小编辑距离，块级精确要求零编辑。

| Path | Files | Blocks | Edits / units | Error | Exact blocks | Median ρ |
| --- | --- | --- | --- | --- | --- | --- |
| A | 2 | 4 | 0 / 112 | 0.00% | 4 / 4 | 0.9771 |
| E | 2 | 4 | 0 / 112 | 0.00% | 4 / 4 | 0.9731 |
| B / C / D | 2 | 4 | 0 / 112 | 0.00% | 4 / 4 | 0.9750 |

A 为 2 文件 4 块 0／112、误差 0.00%、精确 4／4、中位立体声相关 0.9771，E 为 0.9731，B／C／D 为 0.9750。三组在 13 窗速度对比中零差错。按正文统计，19 个英文文件共 3,712 词零差错，8 个中文文件 496 字中 2 字差错、误差 0.40%，均为 beach 剧本末块同一儿化后缀。块相关接近 1 可为双单声道所致，不度量口型同步、音色与偏好。

### 假设边界与复现前提：什么成立、什么尚未验证

两条 10 分钟结论共享同一受试者与重复中英街景脚本，语音窗固定于每 13 窗周期的第 3、4、5、8、9 与 10 窗，6 窗脚本语音位于第 1、2、4 与 5 窗。单轨迹消融无法分离受试者、脚本与种子的人群效应，140 个窗与 602 个片段按依赖观测作描述性比较，未报告方差与置信区间。锚定首窗会压制真实运动与切镜变化，尾部参考切换在 4 对短跑中全部降低尾部距离，10 分钟仍用首 7 帧作参考。首窗与噪声序列在同行内固定后自由滚动，静像只能呈现某一时刻构图，机制判断仍需尾部统计、下一窗交接与运动变化共同支撑。

#### 硬件与测量边界

硬件与负载结论限于单双路宿主、8 张 RTX 5090、固定两分区拓扑，450 W 功耗墙、驱动 580.95.05、PyTorch 2.14.1 加 cu130、CUDA 13.0、Triton 3.8.0 与 64 线程 OpenMP。编码采用 H.264 NVENC 预设 P4、CQ 13、48 帧关键帧间隔与 192 kb/s AAC。GPU 秒按独占计，不决定能耗与多机经济。计时从热身 5 窗后首个请求起至本地发布最后分片止，磁盘归档不在计时内。首片段超过 6 s，650 ms 缓冲下 602 片全达模拟期限，500 ms 时剩 3 片迟到，600 ms 时剩 1 片迟到 19.7 ms。冷启动、网络抖动与并发均未测。

该拓扑把同交换机下 4 卡组成一组，两组之间再切分序列，跨组经过宿主互联。两分区布局反复出现，传输分段、分支索引与计算图可提前准备。短跑 13 窗与长跑 141 窗共用同一部署路径，前者摊薄不足而略超实时，后者以每窗数十毫秒余量覆盖启动与收尾，最终余量仅为总时长约 0.68% 与 0.58%。已发布片段时间戳是吞吐判据，单算子耗时不能替代。42 次运行共 1,202 窗与 123,528 帧，含 22 次计时、12 次延续消融与 8 次参考验证，同一种子重跑可复现 27 种文件哈希。

延续侧以首窗前 7 帧为参考，分别校正条件输入与新生成区，写回时保留原始历史以通过逐位校验。10 分钟内联合校正把新 30 帧协方差距离降低 16.7%，而被复用的尾部 7 帧几乎不变，说明均值改善可能掩盖反馈状态。位置匹配参考在 4 对短跑中全部降低尾部距离。固定机位 Y3 把第二锚点推迟一步再引入场景参考，11 条缝隙无大跳，角落背景相似度达 0.968，带状伪影同步下降。评价需同时看新区域、尾部统计与交接后运动，不能只看单窗质量。

#### 单卡与因果后端的分工

工程选型上，单卡以 Curve-AdaLN 把调制存储由 24.23 GiB 降至 74 MiB，约 335 倍，15 s 至 60 s DiT 峰值稳定 21.597 GiB，宿主句柄增至 92.4 MB，24 GiB 设备可跑 768p。2＋2 两遍渲染把 36.92 s 降至 27.27 s，3＋3 由 53.10 s 降至 37.95 s。直接输出 1,056 × 1,920 时峰值为 28.44 GiB，需另配显存预算。两遍路径先在粗网格建立运动，再放大潜变量并在目标分辨率细化，上采样前后各做一次归一化以匹配分布，配对重构误差由 68.25 降至 0.0748，相对三线性插值降低 40.5%。

因果 Realita 在 4 卡达到 25.68 fps，8 卡 TP4×CP2 在 RefA2VA 达到 32.83 fps，9＋3 预算把参考由 32,880 个令牌压至 7,164 个，去噪器由 79.61 s 降至 38.22 s。H3 在 119 帧起步更快，Realita 以缓存复用在 15 s 后反超，60 s 时每秒帧数约为前者 2.05 倍，但峰值分配为 28.96 GiB，高于前者 21.60 GiB。长短时长与显存余量共同决定后端取舍，固定切分脚本的 8 案对比亦显示规划主要改变人物保持与画面动态。

复现需区分三件事。代码在 GitHub 作者资源当前可用，说明覆盖安装与推理但不完整。权重单文件名前缀为 26f50280d133f033，Hugging Face 作者资源当前可用。演示在 ModelScope 当前可用，Hugging Face 演示链接当前不可用。MiniMax-H3、潜变量上采样器与 SenseNova-Realita 为第三方提及，不代表作者已开源。训练取 280 组教师生成与 720 组实拍切分，自由分支与锚定分支采用不同回归与感知权重，训练与反向采样、检索与融合的各自口径不可混用，速度比较亦不可跨检查点相乘。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：768 × 1,344 与 768 × 1,024 视频，24 fps，每标准延续释放 102 帧即 4.25 s，音频 48 kHz 立体声 AAC 192 kb/s，每延续新增 136,000 采样点每通道，15 ms 余弦交叉淡化，17 帧因果去闪与前视限幅。
- **训练与评测数据**：280 组教师生成案例含 256 训练与 24 验证，720 段实拍切为 3,008 窗共 6,016 条中英标注，每窗两条描述，实拍默认概率 0.58，其中中文条件概率 0.35，自由与锚定分支按概率采样第 3 与第 4 次评估。
- **算力与训练耗时**：8 张 32 GiB RTX 5090 跨两个 PCIe 交换机且无 NVLink，450 W 功耗墙，驱动 580.95.05，PyTorch 2.14.1 加 cu130，CUDA 13.0，Triton 3.8.0，64 线程 OpenMP，单卡峰值 21.60 GiB 量级。
- **核心超参数与配置**：50 层 DiT 每窗 4 次评估，学生与分数估计器各用秩 128 LoRA，Exp4c 自 Exp2 / 40 检查点初始化，自强制概率 0.65 至多 3 窗，视频缩放 12 音频缩放 3，损失含分布匹配回归频谱与感知等多项权重。
- **推理速度与部署开销**：十分钟 S1 与 S2 实时系数 0.9932 与 0.9942，每秒成品约 7.95 GPU 秒，13 窗 D 均值 56.620 s，稀疏压缩减少 66.81% 请求字节，平均窗间隔由 4.275 s 降至 4.216 s，低于 4.25 s 播放预算。
- **开源产物与协议状态**：代码仓库作者资源当前可用，说明覆盖安装与推理但不完整，权重单文件作者资源当前可用，演示在 ModelScope 当前可用而 Hugging Face 演示链接当前不可用，第三方模型仅为论文提及。
- **附录与补充材料要点**：所给材料未见附录，复现要点见正文环境与协议，含 H.264 预设 P4 CQ 13 与 48 帧关键帧间隔，种子 88000 与 89000 逐窗递增，42 次运行共 27 个文件哈希可核对。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.24571v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：两次 10 分钟流各生成 600.167s 介质仅耗时 596.061s 与 596.697s，RTF 为 0.9932 与 0.9942，650 ms 缓冲下 602 分片全部满足模拟播放期限。

- 核心优势：固定掩码下每 GPU 对每稀疏层双向请求由 135352112 字节降至 44922928 字节减少 66.81%，11 窗均值由 4275.00 ms 降至 4216.38 ms 落入 4.25s 预算，D 相对 A 发布时间缩短 57.0%，但 D 比 C 均值慢 0.097s 属早发无增益负结果。

- 核心优势：141 窗 2×2 消融中联合校正使新区 30 帧协方差距离由 0.10536 降至 0.08778 降幅 16.7%，但尾 7 帧由 0.10738 变为 0.10762 基本不变，发布检查点 Exp4c/080 的 CER 为 0.0000 未以可懂度换接缝。

- 主要短板：联合校正尾协方差距离增加 0.00024 方向反转，有话 66 窗尾均值由 0.12290 升至 0.12741，仅 3/10 周期尾下降，表明未真正改善连续反馈尾。

- 主要短板：结果仅覆盖固定两分区 PCIe 拓扑、同一人物重复中英脚本，每消融仅一条 10 分钟轨迹无法分离人物脚本种子效应，且无公开基准与真人盲评。

- 主要短板：长流余量仅占总时长 0.68% 与 0.58%，首分片超 6s，13 窗 D 的 RTF 为 1.0081 略超预算，冷启动网络抖动并发未测且 1056×1920 单卡需 28.44GiB 超常用目标。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
