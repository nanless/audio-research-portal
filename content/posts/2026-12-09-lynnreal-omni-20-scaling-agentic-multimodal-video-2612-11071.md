---
title: "LynnReal-Omni 2.0: Scaling Agentic Multimodal Video Models with a Director LLM for 1080p Film Production and World Interaction"
date: 2026-12-09
draft: false
tags: [音视频生成, 扩散模型, 一致性模型与少步蒸馏, 实时处理]
categories: [论文速递]
description: "本文用 27B 导演模型规划镜头与白盒资产配合 32B 统一扩散变换器渲染，以旋转偏移防泄漏、框级感知监督、统一蒸馏与单步 1080p 精修在 432 条件世界草稿上取得 66.81 总分第一，代价是源保持与质量非最优、相机编辑薄弱且全程无人工听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11071"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "导演模型与统一扩散渲染如何分工完成 1080p 长片"
paper_digest_original_title: "LynnReal-Omni 2.0: Scaling Agentic Multimodal Video Models with a Director LLM for 1080p Film Production and World Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11071v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11071v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11071v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "本文用 27B 导演模型规划镜头与白盒资产配合 32B 统一扩散变换器渲染，以旋转偏移防泄漏、框级感知监督、统一蒸馏与单步 1080p 精修在 432 条件世界草稿上取得 66.81 总分第一，代价是源保持与质量非最优、相机编辑薄弱且全程无人工听测。"
paper_digest_reader_sections: [{"heading":"长片生成为何需要导演模型与渲染模型分工协作","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四组件分工与 190 TB 多模态数据供给","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"统一多模态扩散变换器与防泄漏稳定设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"统一蒸馏、原生 1080p 单步修复与流式抗漂移训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"可执行世界渲染、编辑一致性与原生修复实测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"区域监督、引导系数与文本锚定比例的受控消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaofeng Mao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Peijia Lin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shaohao Rui"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yibo Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruiyu Yan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weijie Ma"}]
paper_digest_abstract_sha256: "60f665f6fc109cfd8a333f98ca102bb267fc4d72a36a67179a7d5b15879010e2"
paper_digest_sidecars: {"citation.bib":{"sha256":"72f03ba616e9a720dbb3fb300312e3927f3837836431cd0b371667c40c4006e8","url":"/audio-research-portal/client/papers/2026-12-09/2612-11071/citation.bib"},"citation.json":{"sha256":"aef3b8b50da411dd0bdcb7a8ae05d27f7d4573aec461b9c5a303d6057c7dda64","url":"/audio-research-portal/client/papers/2026-12-09/2612-11071/citation.json"},"citation.ris":{"sha256":"1bd761c17871b38683ff45798cc5886a2eb614e360296d82d38a4ec8c215dbda","url":"/audio-research-portal/client/papers/2026-12-09/2612-11071/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"55c462c04e8b75620d4882f612950acf5268485fc8c958ef45e09e728079e12b","url":"/audio-research-portal/client/papers/2026-12-09/2612-11071/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e2ca937aa0904825cf78cc27bdd0ee3bf7142162de69e858ae97b511f9279247"
paper_digest_api_reader_plan_sha256: "24b749472e37db24a07aeb7bea4f158771a2e82d411e49e400072df144065a01"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "21b8f783ff10e0aada9c91df66d3502bebb3c6d288d4c37962e39418a43cfc68"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "92e2b3c322cd4b9c569854b8f0bb708989b1ca19373ecf8736de1e2804bf4071"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3401e043b2d2c0ffbabb64aa4b557b90ef6633f47a283992ad126f6769d27dd3"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2ae14a7cc23b106487d722ee91c01d8473f42b90454220d8e2653fd996cd5775"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 导演模型与统一扩散渲染如何分工完成 1080p 长片

> 英文题目：*[LynnReal-Omni 2.0: Scaling Agentic Multimodal Video Models with a Director LLM for 1080p Film Production and World Interaction](https://arxiv.org/abs/2612.11071v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.4/10 | 技术严谨 7.0/10 | 实验充分 6.7/10 | 清晰度 6.9/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Xiaofeng Mao：机构信息未能在本次解析中与作者逐人可靠绑定
- Peijia Lin：机构信息未能在本次解析中与作者逐人可靠绑定
- Shaohao Rui：机构信息未能在本次解析中与作者逐人可靠绑定
- Yibo Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruiyu Yan：机构信息未能在本次解析中与作者逐人可靠绑定
- Weijie Ma：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 长片视听制作需要同时处理文本提示、人物与物体外观参考、语义视频、身体与手部姿态、白盒 3D 代理几何与说话人音频，输出连贯多分钟原生 1080p 影像与同步音频。大语言模型擅长长程叙事规划与可执行场景编写却缺乏连续光影与同步声音生成先验，扩散变换器擅长细粒度视听渲染却缺乏显性叙事推理。统一多条件渲染还面临控制泄漏与多任务干扰，灰色代理几何与骨架线易渗入 RGB 输出，小面积手部与面部在帧均匀流损失下欠监督，朴素超分会放大首遍结构缺陷，而 66.7 GB 独立条件编码器与 50 层全深度变换器进一步阻碍实时预览与单机部署。

**核心思路与方法架构：** 本文保留端到端多模态扩散管线，增量在于显式导演规划与泄漏隔离、区域感知与单步结构修复的联合设计。27B Omni-Director 在冻结基座上以秩 32 低秩适配器做监督微调与留一强化学习，产出分镜、白盒代码与反馈式工具调用。32B 50 块 Omni-Base 以掩码流匹配、成对参考 DINO 框损失与逆无分类器引导完成首遍 756p 渲染，正旋转偏移与二值损失掩码隔离控制与目标角色，文本到视频采样锚定防止条件通道压垮文本驱动运动。Omni-Refiner 将 756p 草稿经冻结编码器与学习上采样器升至原生 1080p 隐网格，在零噪声处单次前向预测干净终点以修复代理接缝与手部缺陷，三层有界历史与 20955 条模拟误差回放支撑双向流式，42 块 Omni-Flash 加 26 块轻量解码器与共享文本编码器对齐分别压缩延迟与内存，2B 立体模型覆盖双目观看。

**关键实验与核心代价：** 在 48 世界乘 9 条件共 432 例 WorldDraft 上，Omni-Base 总体为 66.81，高于 Omni 1.0 的 64.89，实现为 82.64，持续性为 78.44，泄漏为 18.77，低于 Omni 1.0 的 30.54。在 72 对 FiVE 上对比语言图像预训练相似度（Contrastive Language-Image Pretraining, CLIP）编辑增益为 3.84，高于 MiniMax-H3 Base 的 3.45 与 Omni 1.0 的 3.73。在 OpenS2V Human 切分上提示 CLIP 为 35.04，高于 H3 Base 的 34.97 与 Omni 1.0 的 34.32。单步修复将运动手腕保持率从 0.782 提升至 0.907，原生 1080p 修复平均亮度峰值信噪比（Peak Signal-to-Noise Ratio, Y-PSNR）增益为 6.74 dB。单张 H100 上 22 帧 540p 预览端到端延迟为 0.479 s，内存为 46.4 GiB。本文未报告人工平均意见分与 UTMOS、DNSMOS 类音频指标，主客观一致性无法判断，而相机轨迹编辑薄弱构成最显著代价。

**适用边界与深读导览：** 结论在已验证原生高清目标、单场景有界历史流式与导演分镜加定点重拍条件下成立，未覆盖相机轨迹编辑、开放域长程叙事节奏与音频质量主观评价。值得重点核查的是旋转偏移与区域监督如何在保留文本驱动运动的同时抑制代理几何泄漏并支撑单步高清修复，以及引用基线与小样本核查的外推边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/LynnReal-AI/LynnReal> — 链接可访问（HTTP 200）

- 论文所列链接：<https://www.modelscope.cn/models/Merkyor/Qwen3.8-27B-Coder390-EfficientThink-Opus5.5-GPT6Astra-Grok4.7-DSV4Pro-K3-SFT-RLOO-MTP-DFlash2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/LynnReal-AI/LynnReal-Omni/issues/3> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长片生成为何需要导演模型与渲染模型分工协作

长片制作要求同时完成故事规划与像素级视听合成，输入通常是一段长文本梗概与人物、场景参考，输出是跨越多个镜头的原生 1080p 画面与同步音频。现代大语言模型擅长分镜拆解、因果状态追踪与程序化场景描述，却没有合成高清连续帧与同步声音所需的连续生成先验。视频扩散变换器擅长单镜头质感渲染，却缺乏显式叙事推理，若用单次扩散直接生成数分钟内容，注意力开销随长度二次增长，显存迅速耗尽，并出现人物、光照与情节漂移。

把导演与渲染器拆开是本文的核心分工，导演大语言模型负责把长叙事切成可执行的镜头计划，准备人物参考、关键帧、姿态与白盒 3D 代理，再以结构化工具调用指挥渲染器逐镜头生成并检查重拍。这一分工对渲染器提出苛刻要求，同一扩散变换器必须在统一潜空间内接受文本、排序图像、语义视频、身体与手部姿态、白盒几何、说话人音频、编辑源、退化片段与有界流式历史，任何一路条件的支配都会干扰其他路。多任务共训时，对齐的结构控制最容易被直接复制，骨架线与灰色代理表面会渗入彩色像素，旋转偏移与角色隔离正是为切断这种复制而设。

分辨率与步数的矛盾同样尖锐，跨越十余个镜头的多步 1080p 直接渲染在算力上不可行，而朴素后处理超分只会放大第一遍的手部畸形、白盒残留与结构错误。原文为此设立 2 级渲染，先由 32B 基座与 27B 疾速版在 756p 完成 30 步草稿，再由精修器经冻结编码器与可学习上采样器把 48×84 潜网格升至 68×120 潜网格，并在零噪声处一次预测 1920×1080 干净终点。蒸馏侧以轨迹分布匹配结合运动区域分布匹配稳定 3 步至 8 步学生，避免肢体变软与前景主体消失。

部署与数据是最后两重瓶颈，27B 导演模型与 32B 渲染器同驻时，独立的 66.7 GB 条件编码器造成巨大冗余，50 块全注意力变换器使快速预览难以实现。疾速版把中部 26 块做 2 倍空间降采样并配合 26 块轻量解码器与 3 步适配器，在单张 H100 上实现 22 帧 540p 预览 0.479 秒延迟。训练侧需要约 190 TB 精选多模态语料、12,000 对原生高清修复对与 20,955 条流式误差记录，每一样本保留源视频、裁剪几何、帧时钟与主体标识的完整溯源，否则跨镜身份关联与抗漂移训练无从谈起。

#### 区域监督与文本锚定的稳定作用

在统一训练中，帧平均流损失对小面积手部与面部梯度微弱，配对参考特征监督把感知约束集中到运动人物与手部包围盒内，以余弦距离度量生成裁剪与真值裁剪的特征差异，全局布局仍由流损失承担。逆引导训练在相同视觉控制与噪声下同时估计条件速度与无标题速度，以 \(w = 3\) 回归逆引导目标，使单遍条件推理保持提示依从与运动幅度。文本转视频采样占比提升至 60% 时，共享权重保留文本驱动运动先验，避免对齐控制分支主导优化。

#### 精修与流式历史的执行过程

精修器把 30 步 756p 草稿经冻结编码器得到 48×84 潜网格，再经可学习上采样器升至 68×120 潜网格，在零噪声处一次预测干净终点，等价于估计结构校正残差 \(z - \ell\)，全局路径约束整帧时空一致，局部路径只在缺陷支撑掩膜内计算包围盒潜误差与解码裁剪感知损失，并以相邻帧掩膜交集抑制闪烁。流式推理保留全分辨率首帧锚点、至多 8 帧 4 倍降采样中程历史与 2 帧 2 倍降采样近程上下文，总开销恒定为 2 个稠密等效帧。

### 四组件分工与 190 TB 多模态数据供给

为理解整体协作，先看系统总览图的 4 条主线，导演规划、统一渲染、单步精修与闭环长片如何首尾相接，以及共享文本编码器如何实现单机部署。

[![原论文 Figure 1：Overview of LynnReal-Omni 2.0.](https://arxiv.org/html/2612.11071v1/figure1_agent.png)](https://arxiv.org/html/2612.11071v1/figure1_agent.png)

*论文图 1：四块协作总览，导演规划、统一渲染、单步精修与闭环长片首尾相接并共享文本编码器（原论文 Figure 1）。*

总览把系统切成四块，左侧 27B 全能导演负责视觉定位、分镜、代码到视频的白盒草稿与扩散工具调用，并通过共享文本编码器对齐直接充当扩散变换器的文本条件，省去独立的 66.7 GB 编码器。中间 32B 全能基座与 27B 疾速版共享同一视听扩散流程，统一处理文本、图像、视频、姿态、白盒、编辑与音频，右侧精修器把 756p 草稿的 48×84 潜网格经可学习上采样抬到 68×120 并在 \(t = 0\) 单步预测 1920×1080 干净终点，手腕保持率从 0.782 提升到 0.907。底部闭环展示 2 分钟 4 场景短片，导演规划资产、基座与精修器分镜渲染、大模型审查重拍，11 个切换中保持角色与置景一致。具体的任务抽样配比见下表。

| Training input lane | Scheduled draw probability |
| --- | --- |
| Text-to-video (T2V) | 20.0% |
| First-frame / keyframe generation | 12.0% |
| Video continuation | 12.0% |
| Ordered image references | 14.0% |
| Semantic video references | 14.0% |
| Aligned body pose | 8.0% |
| Aligned hand pose | 6.0% |
| Mixed reference inputs | 14.0% |
| Total | 100.0% |

下表给出约 190 TB 语料上的抽样配比，文本到视频占 20.0%，首帧与关键帧生成占 12.0%，视频续写占 12.0%，排序图像参考占 14.0%，语义视频参考占 14.0%，对齐身体姿态占 8.0%，对齐手部姿态占 6.0%，混合参考占 14.0%，合计 100.0%。以 1 秒 24 帧样本为例，文本提示经 5,120 维文本条件编码，人物图、背景板按顺序打包，身体与手部骨架重采样到 24 fps 目标时钟与画布，视频帧经视频变分自编码器压缩为 24 通道潜变量并做 1×2×2 空间分块，音频用 32 通道潜变量，全部拼成统一请求并附二值损失掩码，条件行取 0，目标视频与音频行取 1。

数据侧采用六阶段溯源流程，公开池覆盖动作、体育、动画、自然与机械等多类内容，经 TransNetV2 以 0.1 召回阈值切分并用颜色直方图与边缘统计校验真切口，最长 60 秒窗保留原生音频与帧时钟，文字区区分水印与字幕，裁剪保留至少 75% 面积。场景分组用 48 镜头滑窗与 12 镜头重叠做位置事件聚类，主体关联跟踪至多 6 个可复用身份，多键去重保证非重叠证据。导演轨迹共 1,331 条跨 533 个源不交叠组，训练时每步以 3/8 比例回放基础数学与通用多模态能力，原生高清修复对经边缘与纹理细节高于 720p 门控筛选仅保留真高频目标。

### 统一多模态扩散变换器与防泄漏稳定设计

统一建模的关键是把异构条件拼进同一潜序列而不互相复制，先看打包、掩码与旋转偏移如何隔离控制流，再看框级感知损失如何补足小区域监督。

[![原论文 Figure 3：Unified multimodal DiT architecture, bounding-box supervision, and few-step distillation.](https://arxiv.org/html/2612.11071v1/figure3_dit.png)](https://arxiv.org/html/2612.11071v1/figure3_dit.png)

*论文图 3：统一任务打包、二值掩码、配对框监督、统一蒸馏与有界流式加速的结构关系（原论文 Figure 3）。*

子图 (a) 把任意请求表示为文本、排序图像、语义视频、对齐控制与音频的统一打包，每段携带模态角色编码、行序号、三维旋转坐标、每行噪声时间与二值损失掩码，条件或填充行取 0，有效目标行取 1。对齐的身体姿态、白盒渲染与退化输入重采样到 24 fps 目标时钟并与目标共享空间网格，为防止去噪器直接复制骨架线与灰色代理，控制行与目标行代表同一物理时刻却在旋转时间上错开一个正常数，记目标时刻为 \(\tau_{i}^{\mathrm{target}}\)，控制时刻为 \(\tau_{i}^{\mathrm{control}}\)，目标是让运动与几何流通而材质不被照抄。

\[\tau_{i}^{\mathrm{target}}-\tau_{i}^{\mathrm{control}}=\Delta,\qquad\Delta>0.\]

该偏移把注意力角色分区而保持时钟对应，二值掩码只在干净目标行施加速度监督，因此几何与走位可从控制流读取，肤色、布料与光照仍在目标流干净合成。若 \(\Delta = 0\)，控制与目标在旋转位置上重合，网络最省力的解是逐像素照抄，出现霓虹骨架与灰色代理泄漏。若 \(\Delta\) 过大，跨流相对位置超出训练分布，运动跟随性断裂。实践取严格大于 0 的固定正值并配合掩码，使复制捷径失效而时序对应保留，下游的流动匹配只更新目标行，从根本上切断泄漏路径。配对参考监督则针对帧均匀损失对手部小块梯度过弱的问题，记干净估计为 \(\hat{Y}\)，真值为 \(Y\)，框裁剪为 \(C_{i,b}\)，冻结编码器为 \(\phi\)，目标是在人物与手部框内强化外观绑定。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{ref}} \displaystyle=\mathbb{E}_{(i,b)\in\mathcal{B}}\bigl[1-\cos(\phi(C_{i,b}\hat{Y}),\,\phi(C_{i,b}Y))\bigr], \\ \displaystyle\mathcal{L}_{\mathrm{pre}} \displaystyle=\mathcal{L}_{\mathrm{flow}}+0.05\,\mathcal{L}_{\mathrm{ref}}, \end{aligned}\]

框级损失在解码后的配对裁剪上计算冻结 DINOv2 特征的余弦距离，再以 0.05 权重加到流动损失上，物理直觉是把感知监督集中到运动人物与手部等关键区域，全局布局与相机运动仍交由流动损失负责。若框权重为 0，小手依然模糊，若权重过大则背景布局被拉偏。极端下空框集退化为纯流动训练，密集全图框则稀释焦点。下游该项只修正框内身份与解剖细节，不改变整体运动幅度，配合训练时 \(w = 3\) 的逆无分类器引导与文本到视频锚定通道占比从 25% 提升到 60%，既在单步推理保持提示跟随与运动能量，又防止对齐条件挤占文本生成运动的能力。

### 统一蒸馏、原生 1080p 单步修复与流式抗漂移训练

精修与加速共用同一思想，草稿已定运动只修细节，少步学生只学大跨度跳跃中的主体保持，先看单步精修的提升路径与双路监督如何分工。

[![原论文 Figure 4：Omni-Refiner: native one-step 1080p second-pass refinement.](https://arxiv.org/html/2612.11071v1/figure4_refine.png)](https://arxiv.org/html/2612.11071v1/figure4_refine.png)

*论文图 4：单步 1080p 推理的潜空间提升路径与全局加局部缺陷双路监督分工（原论文 Figure 4）。*

子图 (A) 把 30 步 756p 草稿经冻结变分自编码器编码为 48×84 潜网格，再经可学习上采样器抬到 68×120 原生 1080p 网格直接作为目标视频词元，连同提示与零高斯噪声在 \(t = 0\) 单步预测干净终点。子图 (B) 在 12,000 对已配准 48 帧修复对上采用双路监督，全局路对整网格做潜重建、相邻帧时间差与空间细节残差，局部门控路只在缺陷支撑掩码或峰值残差框内做框潜误差、掩码彩色重建、空间 LPIPS 与块 DINO 相似度加相邻帧时域差。为理解少步蒸馏，记学生展开为 \(x\)，伪目标为 \(\tilde{x}\)，解码为 \(D\)，区域裁剪为 \(R\)，目标是在运动人物框内保持前景不消失。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{ROI}}={} \displaystyle\operatorname{MSE}(x,\tilde{x})+0.10\,\operatorname{LPIPS}\bigl(R(D(x)),\,R(D(\tilde{x}))\bigr) \\ \displaystyle+0.05\,\Bigl[1-\cos\bigl(\phi(R(D(x))),\,\phi(R(D(\tilde{x})))\bigr)\Bigr]. \end{aligned}\]

该区域目标把均方误差与 0.10 倍 LPIPS 及 0.05 倍余弦距离加权，物理直觉是教师与伪分数评估器之差给出大步长方向，无配对真值时仍能在生成裁剪上约束外观，冻结编码器只看身份与结构不看背景。若权重为 0，少步学生在大噪声区间丢手丢主体若权重过大则过拟合裁剪纹理。下游该项与轨迹分布匹配互补，前者对齐单步转移，后者守住运动框，使 3 步疾速版与 8 步修复适配器均不塌缩。精修侧记 756p 退化观测为 \(y_{756}\)，原生目标为 \(Y_{1080}\)，提升表示为 \(\ell\)，干净终点为 \(z\)，网络为 \(F_{\theta}\)，目标是直接估计结构校正残差。

\[\ell=U(E(y_{756})),\qquad z=E(Y_{1080}),\qquad\hat{z}=F_{\theta}(\ell,p,0).\]

该单步形式在单位噪声表下等价于预测残差 \(z - \ell\)，由于提升草稿已载有相机轨迹与灯光布局，网络全力合成微纹理并修正白盒接缝与手指畸变，动腕保持率从 0.782 升到 0.907，24 对源不交叠高清对全部降低局部细节误差中值 8.7%。流式侧保留首帧全分辨率锚点、中程 8 帧 4 倍下采样与近程 2 帧 2 倍下采样，总开销恒为 2 个致密等效帧，每块联合解码 17 个新帧。训练以 0.05 至 0.20 概率只向中近程历史注入 20,955 条仿真残差，保持锚点与边界干净。疾速版中间 26 块做 2 倍空间降采样，3 步适配器加 26 块轻量解码器在单张 H100 上 22 帧 540p 预览达 0.479 s，共享编码器使整机降至 13.5 GB 加 16.6 GB 量级。

### 可执行世界渲染、编辑一致性与原生修复实测

评测先看公平性，世界草稿以 48 个世界乘 9 种条件共 432 例衡量可执行 3D 草稿到外观的转化，本文 32B 基座直接实测全部条件，外部 11 个对照引自官方表 1，非同机复跑。指标中外观实现、质量、持久与总分越高越好，源外观泄漏越低越好。视频编辑用 72 对源指令对的匹配比较，主体参考用 60 组提示参考集每片段取 4 帧算余弦相似度，原生修复用 48 帧 24 fps 的亮度峰值信噪比与 8 帧结构相似度。全程只有自动分数与结构核查，没有人工平均意见分或成对比较听测，结论只在自动指标口径下成立。

| Model | Preserve ↑ | Realize ↑ | Quality ↑ | Persist ↑ | Leakage ↓ | Overall ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| LynnReal-Omni 2.0 | 52.75 | 82.64 | 61.90 | 78.44 | 18.77 | 66.81 |
| LynnReal-Omni 1.0 | 60.52 | 75.51 | 65.48 | 68.41 | 30.54 | 64.89 |
| Seedance 2.5† | 58.66 | 75.55 | 63.10 | 69.20 | 41.57 | 64.73 |
| MiniMax-H3 | 50.70 | 76.38 | 64.06 | 70.32 | 28.64 | 63.63 |
| Wan 3.0† | 44.37 | 80.40 | 66.92 | 75.41 | 27.39 | 63.36 |
| Bernini-R | 61.81 | 72.41 | 63.88 | 64.80 | 43.16 | 62.97 |
| SolarRenderer | 63.28 | 69.97 | 62.48 | 61.68 | 40.37 | 62.59 |
| Wan2.2-VACE | 60.52 | 70.25 | 64.11 | 62.09 | 33.60 | 62.43 |
| C2R | 53.05 | 71.14 | 65.14 | 64.96 | 43.03 | 61.10 |
| VINO | 52.83 | 67.95 | 63.43 | 60.38 | 38.26 | 59.78 |
| UniVideo | 53.34 | 67.31 | 63.01 | 59.10 | 52.24 | 57.82 |
| OmniWeaving | 61.61 | 66.37 | 62.02 | 58.01 | 50.97 | 57.62 |
| Wan2.1-VACE | 60.97 | 60.86 | 60.78 | 51.68 | 64.17 | 56.89 |

下表显示全能基座以 66.81 总分居 12 个系统第一，超出 1.0 代 1.92，超出 Seedance 2.5 达 2.08，超出 MiniMax-H3 达 3.18。外观实现 82.64、时间持久 78.44 与泄漏 18.77 均为展示列中最优，泄漏比 1.0 代降低 11.77，比 Seedance 2.5 低 22.80，证明旋转偏移与区域监督切断了代理几何向彩色像素的复制。未胜出项同样明确，源保持 52.75 与质量 61.90 均非最高，部分对照以高保持换来高泄漏，如 SolarRenderer 保持 63.28 但泄漏 40.37，说明照抄灰色代理而非重着材质。编辑配比见下表。

| Model | Edit gain ↑ | Target-pos. ↑ |
| --- | --- | --- |
| UniVideo | 2.89 | 26 / 72 |
| OmniWeaving | 3.13 | 28 / 72 |
| MiniMax-H3 Base | 3.45 | 28 / 72 |
| LynnReal-Omni 1.0 | 3.73 | 31 / 72 |
| LynnReal-Omni 2.0 | 3.84 | 31 / 72 |

匹配编辑中全能 2.0 以 3.84 编辑增益领先，超出 MiniMax-H3 基座 0.39，超出 1.0 代 0.11，目标正向 31/72 与 1.0 代持平，峰值在切分 2 达 8.19。原文完整 Table 5（本精简表未列出）的人类子集显示提示余弦 35.04，超出 H3 基座 34.97 与 1.0 代 34.32。结构核查 55/72 明确实现指令，51/72 双向源编辑识别通过，42/60 四项全过，59/60 镜内身份一致。32 例开放编辑面板均值 2.57/5，局部替换 4.58/5，但相机轨迹编辑仅 1.00/5，为明确短板。原生修复对比见下表。

| Restoration task | Y-PSNR (dB) ↑ All 8-Step | Y-PSNR (dB) ↑ Drop @ 4 | Y-PSNR (dB) ↑ Gain | SSIM ↑ All 8-Step | SSIM ↑ Drop @ 4 |
| --- | --- | --- | --- | --- | --- |
| Denoising · Lighthouse | 31.24 | 22.49 | +8.75 | 0.907 | 0.700 |
| Denoising · Otter | 27.07 | 19.95 | +7.12 | 0.839 | 0.621 |
| Deblurring · Firefighters | 23.57 | 17.45 | +6.12 | 0.737 | 0.476 |
| Deblurring · Cow | 22.83 | 17.88 | +4.95 | 0.744 | 0.573 |
| Mean (4 cases) | 26.18 | 19.44 | +6.74 | 0.807 | 0.593 |

下表在 4 个原生 1080p 场景上比较全程 8 步对齐与第 4 步后丢参考的同一噪声起点，全程在第 5 步噪声仍高达 \(\sigma \approx 0.923\) 时保留空间布局。全程均值亮度峰值信噪比 26.18，比丢参考的 19.44 高 6.74，结构相似度从 0.593 升到 0.807。灯塔去噪 31.24 对 22.49 增益 8.75，水獭 27.07 对 19.95 增益 7.12，消防员去模糊 23.57 对 17.45 增益 6.12，奶牛 22.83 对 17.88 增益 4.95。平坦区高频噪声从 14.32 降到 1.79，丢参考仅到 2.48，梯边缘误差从 39.43 降到 29.84，证明全轨迹对齐不可或缺。修复视觉对比见下图。

[![原论文 Figure 10：Native 1080p denoising and deblurring with our 8-step DMD distilled LoRA.](https://arxiv.org/html/2612.11071v1/figure11_lowlevel_restoration.png)](https://arxiv.org/html/2612.11071v1/figure11_lowlevel_restoration.png)

*论文图 10：四组原生 1080p 去噪去模糊对比，全程对齐保留布局与微纹理（原论文 Figure 10）。*

四列从左到右为退化输入、直接参考或第 4 步丢参考、全程 8 步蒸馏适配器与原生目标，灯塔与水獭两行去噪保留海岸线与胡须微纹理，消防员与奶牛两行去模糊锐化梯级与皮毛边界且严格配准。长片侧 12 镜头 2,880 帧 120 秒成片经盲审 11/11 跨切角色置景一致，可见电池状态 8/11，余下 3 处归因于紧取景遮挡而非身份漂移。单场景流式 43 块 720 帧在单张 H100 上 144.16 s 至 151.67 s 内完成，显存恒为 77.23 GiB，120 秒 768p 姿态引导展开 2,880 帧无累积漂移。

### 区域监督、引导系数与文本锚定比例的受控消融

消融采用两档受控小规模训练，上档 128 步 480p 12 fps 8 步展开，下档 180 步推理单步引导，在 100 对源不交叠 holdout 上跨 2 个种子配对比较，每源 64 个可用片段耗尽才复用，8 组全部平稳收敛无发散。指标覆盖参考相似度、运动能量误差、人物时域一致性、检出丢失、首段与全文提示跟随、关键点召回与面部一致性，报告均值与源簇置信区间。

| Ablation | Metric | Base | Variant |
| --- | --- | --- | --- |
| Paired Reference-DINO | Reference DINO ↑ | 0.4545 | 0.4727 |
|  | Motion-energy error ↓ | 0.5943 | 0.5555 |
| Motion-region DMD | Person temporal DINO ↑ | 0.8574 | 0.8676 |
|  | Person-detection drop ↓ | 0.7637 | 0.7266 |
| Inverse-CFG (w=1→3) | First-segment CLIP ↑ | 0.2939 | 0.2989 |
|  | Motion-energy error ↓ | 0.6083 | 0.4900 |
| T2V share (25%→60%) | Motion-energy error ↓ | 0.5287 | 0.4900 |
|  | Matched-pose error ↓ | 0.1557 | 0.1419 |

配对参考 DINO 从 0.4545 升到 0.4727 增益 0.0182，95% 源簇置信区间为 0.0057 至 0.0354，运动能量误差从 0.5943 降到 0.5555。运动区域蒸馏使人物时域 DINO 从 0.8574 升到 0.8676 增益 0.0101，区间为 0.0014 至 0.0198，人物检出丢失从 0.7637 降到 0.7266。逆引导从 1 切到 3 使首段余弦从 0.2939 升到 0.2989，运动能量误差从 0.6083 降到 0.4900 差值区间为负 0.1681 至负 0.0672。文本占比从 25% 提到 60% 使运动能量误差从 0.5287 降到 0.4900，匹配姿态误差从 0.1557 降到 0.1419。

方差侧所有正向均附区间且下限大于 0 或上限小于 0，方向可信但绝对幅度依赖 100 对小 holdout 与自动编码器口径，未做人工听测复核。缺失消融同样重要，轻量解码器 tiling、立体双目合成、长叙事节拍与音频视听对齐均未纳入对照，相机轨迹编辑短板也未在消融中补足。因此消融只证明区域监督、逆引导与文本锚定在受控条件下的因果增益，不能外推为全尺寸 1080p 或开放域的最优配比。

### 假设边界、未验证条件与复现选型建议

方法成立依赖三项隐含假设，对齐姿态、白盒与退化输入必须重采样到 24 帧目标时钟与同一画布且共享空间网格，否则旋转偏移失去对应。原生高清门控要求候选同时通过边缘强度、纹理面积与高于 720p 细节残差检验，保留子集在训练窗与留出窗的中值分别为 2.48 与 3.25，否则真高频监督会被名义高清实为放大的网络视频稀释。流式误差库在 960×544 与 22 帧至 73 帧上仿真三类残差，中值 0.226 至 0.455，能否覆盖原生 1080p 长漂移仍需验证。文本锚定 60% 的结论来自 180 步对照课程，放大到全量约 190 TB 时的最优占比可能偏移。

未验证范围集中在交互与感知两端，全部结论基于图像文本相似度、视觉特征相似度、亮度峰值信噪比与结构相似度等自动分数，没有人工平均意见分，神经代理与人眼的背离未被检验。外部世界草稿对照引自官方表格而非同机复跑，开放编辑相机轨迹仅 1.00 分而局部物体替换可达 4.58 分，短板明确。强化奖励只到镜头级道具连续性，未到多分钟叙事节拍与音频视听对齐，2B 立体模型仅在四类深度遮挡做定性展示，无定量双目视差误差。

复现核对需区分三件事，原文给出代码模型演示地址与基座模型地址，但本次资源清单标注为第三方引用，未确认为作者归属可用，是否可直接运行原文未提供进一步证据。约 190 TB 语料、12,000 对修复对与 20,955 条误差库的构造流程描述完整但未提供下载，8 张 H200 训练与单张 H100 计时可作为算力参照。附录的引导对照、解码器保真与权重表可用于对齐超参，例如训练逆引导权重取 3，解码器教师与学生分别为 36 块与 26 块，推理时保持 8 步全程对齐优于第四步后丢弃参考。

工程选型上若追求离线质量应选 32B 基座加单步精修，精修把运动腕部保留率从 0.782 提升至 0.907，若追求交互预览应选 27B 疾速版加 3 步适配器与 26 块轻量解码器，若做长单场景应保留全程 8 步对齐与三层有界历史加误差回放，43 段 720 帧滚动在恒定显存下完成，若做笔记本部署应采用共享导演文本编码器省去 66.7 GB 独立条件器。试看时可对照白盒泄漏、骨架渗色、过锐化与背景纹理漂移等现象是否复现，不以单一样本断言整体优劣。

#### 定量对照的适用边界

世界草稿在 48 个世界乘 9 种条件共 432 个用例上评价可执行渲染，总体 66.81 分居首，外观实现 82.64 分与时间保持 78.44 分领先，来源外观泄漏降至 18.77 分。匹配编辑在 72 对指令上以剪辑增益 3.84 分领先，人物参考在 20 组人物子集上以提示相似度 35.04 分领先，原生修复以全程 8 步对齐比第四步后丢弃参考平均提升 6.74 分贝亮度峰值信噪比。这些分数均在固定采样与固定帧数下比较，跨表比较需对齐条件与指标方向。

#### 长片与流式的执行参照

长片《备用电池》以 12 个镜头组装 120 秒视听成片，共 2,880 帧，盲评在 11 处接缝确认人物与布景一致，8 处接缝可见电池道具状态延续，其余 3 处因紧凑构图遮挡而非身份漂移。单场景流式以每段 4 次前向生成 17 帧新画面，43 段 720 帧在单张 H100 上以恒定显存完成，120 秒 768p 姿态引导滚动在 6 个时间点保持面部、服装、灯光与背景几何稳定，可作为复现连续性与抗漂移的对照过程。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 24 fps，误差库 960×544，草稿 1344×756 填充至 1344×768，目标 1920×1080 填充至 1920×1088，潜网格 48×84 抬至 68×120，视频潜变量 24 通道 1×2×2 分块，音频潜变量 32 通道，文本条件 5,120 维，预览 22 帧 540p，音频采样率原文未披露
- **训练与评测数据**：约 190 TB 精选多模态语料按任务配比抽样，12,000 对 48 帧原生修复对含 UltraVideo 2,000 对与 24 对源不交叠 holdout，20,955 条流式误差记录，1,331 条导演轨迹跨 533 个源不交叠组并以 3/8 比例回放基础能力，评测含 432 条件世界草稿与 72 对编辑及 60 组参考生成
- **算力与训练耗时**：导演两阶段在 8 张 H200 上完成 17,584 次监督更新与 388 次留一强化更新，渲染与修复在单张 H100 上计时，流式 43 块 720 帧显存恒为 77.23 GiB，共享编码器目标为 64 GiB 至 96 GiB 统一内存笔记本
- **核心超参数与配置**：导演 rank-32 LoRA 跨 418 个语言与视觉投影模块共 220.47M 可训参数，语言学习率为 10 的负 7 次方视觉为其 0.2 倍，监督参考基座 KL 系数为 0.30，强化 KL 系数为 0.05，逆引导权重为 3，框监督权重为 0.05，区域蒸馏权重为 0.10 与 0.05，疾速适配为 rank-384
- **推理速度与部署开销**：3 步疾速版 22 帧 540p 端到端 0.479 s 其中去噪加解码路径 0.377 s，超过 24 fps 回放约 1.9 倍，30 步基准从 558.42 s 降至 466.34 s 节省 16.5%，峰值 93.21 GiB，4 步标准与 3 步疾速显存分别为 53.9 GiB 与 46.4 GiB
- **开源产物与协议状态**：原文给出代码模型演示地址与基座模型地址，本次收到的资源清单将其标注为第三方引用，未确认为作者归属可用，是否可直接运行原文未提供进一步证据，约 190 TB 训练语料与修复对未提供下载说明
- **附录与补充材料要点**：附录给出引导系数 1 对 3 与文本占比 25% 对 60% 的全指标对照，轻量解码器同潜保真与多分辨率时长扩展，解码器损失权重表，区域修复与疾速验证说明，未提供许可与失效案例细节

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.11071v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：WorldDraft432 例总体 66.81、实现 82.64、持续性 78.44 居首且泄漏 18.77 最低，FiVE 编辑增益 3.84 领先 MiniMax-H3 与 Omni1.0。

- 核心优势：单步修复将运动手腕保持率从 0.782 提升至 0.907，原生 1080p 平均 Y-PSNR 增益 6.74 dB，结构修复效果可核对。

- 核心优势：单张 H100 上 22 帧 540p 端到端延迟 0.479 秒、内存 46.4GiB，768p 多时长加速比与显存均有实测对照。

- 主要短板：Preserve 仅 52.75 与 Quality 仅 61.90 均非最高，OpenVE 相机轨迹编辑仅 1.00/5 构成明确负结果，存在关键子集落后。

- 主要短板：全文未报告人工 MOS 与 UTMOS、DNSMOS 类音频指标，仅凭 CLIP 与 DINO 神经代理评价依从，主客观一致性无法判断。

- 主要短板：外部基线引自官方 WorldDraft 表 1 而非同条件复现，24 对 UltraVideo holdout 与 6 例接地推理等小样本外推力有限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
