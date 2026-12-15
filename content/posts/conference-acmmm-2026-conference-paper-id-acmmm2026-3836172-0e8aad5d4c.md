---
title: "Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation"
date: 2026-12-14
draft: false
description: "以非对称前视双流与以人为中心偏好蒸馏，在 2 张 H200 上实现 20.38 FPS 与 0.94 秒时延，并保留接近教师模型的视觉与同步质量。"
tags: ["扩散模型", "知识蒸馏", "流式处理", "音视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "文本直驱音视频化身如何实现实时流式同步"
paper_digest_original_title: "Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836172"
paper_digest_workbench_source_sha256: "4b5c6da2b8dd578f12248e55cebd37fbdefd6003c8520410f7b2c0b807b000b9"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836172"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.23632v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以非对称前视双流与以人为中心偏好蒸馏，在 2 张 H200 上实现 20.38 FPS 与 0.94 秒时延，并保留接近教师模型的视觉与同步质量。"
paper_digest_reader_sections: [{"heading":"文本同时驱动口型与声音为何难以实时同步","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流因果骨干与两阶段加速总体路线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"非对称前视注意力与块因果掩码如何给出未来音素","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段蒸馏与以人为中心偏好加权如何纠正退化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"实时效率与保真度权衡在主表与消融中如何成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、未验证部署与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Innovation Institute","Fudan University"],"name":"Chunyu Li"},{"affiliations":["Fudan University"],"name":"Jiaye Li"},{"affiliations":["Fudan University"],"name":"Ruiqiao Mei"},{"affiliations":["Shanghai Innovation Institute","University of Science and Technology of China"],"name":"Haoyuan Xia"},{"affiliations":["Nanjing University"],"name":"Hao Zhu"},{"affiliations":["Baidu"],"name":"Jingdong Wang"},{"affiliations":["Shanghai Innovation Institute","Fudan University"],"name":"Siyu Zhu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f7906fb6e3faeaa612a26f980257be3ccbcfc5d6d0ae527e65f308f9035a8cf7","url":"/audio-research-portal/client/papers/2026-12-14/conference-0e8aad5d4c792e0052ddf20b/citation.bib"},"citation.json":{"sha256":"028d080db3518fdeaadd5880cc5dc186c8794d482e24c804250a81a512336e59","url":"/audio-research-portal/client/papers/2026-12-14/conference-0e8aad5d4c792e0052ddf20b/citation.json"},"citation.ris":{"sha256":"923e1dedeadda6614a9d1bd5ce16056df3144feeb02302960af790f61ba32e7b","url":"/audio-research-portal/client/papers/2026-12-14/conference-0e8aad5d4c792e0052ddf20b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e1aab8b6d8418e0962879ac3c86ca18ca67658c6abd9be4167c16638aa0011b2","url":"/audio-research-portal/client/papers/2026-12-14/conference-0e8aad5d4c792e0052ddf20b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836172"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836172"
paper_digest_conference_doi: "10.1145/3767308.3836172"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836172"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.23632v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1ca8cbe6c71bb048eb31c587df036ce83ef3661a577e65857eb3eb1e0275ee14"
paper_digest_api_reader_plan_sha256: "7c48e4e71b4a382ac51ffa73b8dfd22d36db65c72dce59d0992207737209bbed"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2fd1f3f9d70f8ebde25c1b7293a016614d166542937461d282e752e7e2589181"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "47d33d2f1bb99644bcb24cb35b31fdeddce89a8b6c7e055f76748d04776a3fbf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "74d4f27779797b579e0c6188bff06166610eb8a5795002afc694d866ee4a96ae"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "acdcda885c9f71b2c9c3ab0d8c0bb2c2f99f296bced749539687cd31b343f48b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.av-generation","label":"音视频生成"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "849179b58bb9ac99ab995da88e5cad7b75ff795104f158325ea8b04e725aaaae"
paper_digest_publication_view_derivation_sha256: "775a7ae2820294cfdaab85332073639eeccfc0b0d39f3dc3ea7684c4379b60ff"
paper_digest_publication_view_article_sha256: "95ce5c04f726b2758d82c442b772659875ca4b22e42cb3003c666de8c3e339d2"
---

# 📄 文本直驱音视频化身如何实现实时流式同步

> 英文题目：*Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836172`
> DOI：`10.1145/3767308.3836172`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836172) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23632v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 5.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 7.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Chunyu Li：Shanghai Innovation Institute；Fudan University
- Jiaye Li：Fudan University
- Ruiqiao Mei：Fudan University
- Haoyuan Xia：Shanghai Innovation Institute；University of Science and Technology of China
- Hao Zhu：Nanjing University
- Jingdong Wang：Baidu
- Siyu Zhu：Shanghai Innovation Institute；Fudan University

## 📌 核心摘要

**问题与瓶颈：** 文本驱动的联合音视频虚拟人生成以自然语言提示为输入，同时合成人物肖像视频与相匹配的语音，要求唇动与语音在时间戳级别对齐。提示中常包含场景描述、由 `<S>` 与 `<E>` 包裹的说话内容以及由 `<AUDCAP>` 描述的环境声，输出则为视频隐变量块与音频隐变量块。已有双流扩散教师模型 Ovi 能生成高质量同步结果，但在 2 个 H200 GPU 上仅达 1.27 FPS 与 93.37 s 延迟，无法交互。将其直接改为严格块因果流式推理时，视频只能看到当前及过去音频，缺失发音所需的短时未来语音线索，而激进少步蒸馏又会带来均值化伪影，损伤视觉纹理、语音自然度与跨模态一致性。

**核心思路与方法架构：** 与最接近的严格同步因果基线相比，本文保留文本条件的双流扩散主干与双分支结构，将改动集中在两处，即视频单块推进而音频同时外推未来块的异步调度，以及用多奖励加权替代等权模仿的蒸馏目标。沿一条样本看，文本提示经 T5 编码为提示嵌入，视频分支每次只去噪当前视频块噪声并提交当前块，音频分支则接收当前块噪声与额外未来块噪声拼接而成的扩展输入并同时解出当前块与暂存未来块。块时长以 Δ 度量，示例取 1 s，一个视频帧对应 r = 5 个音频词元，前视窗口 W = 1 时多揭示下一帧对应的 5 个音频词元，仅引入一个块的前视延迟。视频查询以交叉注意力访问由已提交过去音频、同步音频与暂存未来音频拼接而成的扩展键值，训练时由未来扩展块因果掩码实现可见性，推理时由滚动音视频键值缓存维持因果生成。两阶段训练先冻结教师 Ovi 并回归其轨迹以初始化流式学生，再做自回归展开并以模态解耦的分布匹配蒸馏校正漂移，视频收敛后冻结视频流参数并继续只更新音频流。

**关键实验与核心代价：** 在文本到音视频评测中，吞吐量 (Throughput, FPS, 越高越好 ↑) 从教师 Ovi 的 1.27 FPS 提高至本文的 20.38 FPS，延迟从 93.37 s 降低至 0.94 s，在 2 个 NVIDIA H200 GPU 上分别对应约 16.0 倍吞吐提升与约 99.3 倍延迟下降，原文如此报告。视觉对齐总分 (VideoAlign Overall, 越高越好 ↑) 为本文 2.32，对照 Ovi 的 2.40 与 LTX-2 的 2.45，原文描述为仅低 0.08 与 0.13，而同步置信度 (Sync Confidence, Sync-C, 越高越好 ↑) 为本文 4.72，低于 Ovi 的 5.50 与 LTX-2 的 5.82，但高于表中其余三个基线。语音可懂性的词错率 (Word Error Rate, WER, 越低越好 ↓) 为本文 0.09，对照 Ovi 的 0.04、LTX-2 的 0.05 与 JavisDiT 的 0.88。消融显示未来扩展窗口将同步置信度从严格因果的 3.87 提升至 W = 30 时的 4.33，但在 W = 15 后增益趋平，而奖励系数取 β = 2 为折中，β = 4 时同步单奖励下同步分降至 3.11，本文仅用 AudioBox 等神经代理指标评估语音自然度，未提供人工主观平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 听测。

**适用边界与深读导览：** 结论成立依赖短前视单块流式设定与双卡 H200 实测，定性泛化展示覆盖半身、全身、多说话人与卡通风格，但长时对话、身体与相机精细控制及低成本硬件部署仍列为未来工作。深读可沿同一块追踪异步去噪提交与掩码可见性是否一致，并检验多奖励联合是否真正平衡视觉、语音与同步，还是以单项峰值掩盖其他模态回落。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 文本同时驱动口型与声音为何难以实时同步

文本驱动的联合音视频化身要求从自然语言提示同时合成人物视频与语音，输入包含场景描述、说话人轮次标注与环境声描述，输出是时间对齐的视频块与音频块。提示中的 `<S>` 人物 A：某句话`<E>` 说明谁在何时说话，例如人物 A 说出对白，`<AUDCAP>` 发动机怠速与车外风声说明背景声的声学事件，二者共同约束口型、表情、身份与语音内容的同步。

传统语音驱动的人像动画假设驱动音频已经存在，只需把声学特征映射为面部动态，联合生成则要从文本凭空产生两路信号。双流扩散结构以孪生骨干加跨模态融合获得高质量同步，但双向注意力需要看到完整序列，难以直接用于交互。近期流式思路把双向联合模型改造为因果模型，但对照方法 OmniForcing 的公开检查点缺失，本文未将其纳入定量对比。

第一个瓶颈是因果推理缺少短时未来语音。人类发音存在协同发音，唇形往往先于声学起点，表情与上身动作也依赖稍大范围的后续语音事件。若把视频流与音频流都切成持续时间为 \(\Delta\) 的块，例如 1 秒一块，严格块因果只允许视频看到当前与过去音频块，有信息量的近未来音素无法到达，表现为延迟或含糊的口型与下降的唇音同步。

第二个瓶颈是激进加速带来的以人为中心退化。分布匹配蒸馏把学生分布拉向教师流形，少数步数采样容易产生均值趋向的模糊纹理，表现为面部与身体细节丢失、韵律机械、音视频漂移累积。评测公平性依赖同一硬件与同一任务划分，本文在 2 张 H200 GPU 上报告吞吐 FPS 与时延秒数，以 VideoAlign 视觉质量与动作质量与文本一致性，SyncNet 置信度唇音同步，AudioBox 享受度与有用度与制作质量，CLAP 文本音频一致性与 WER 可懂度，以及 VBench 人体解剖与服装与身份一致性作为自动代理，未报告人工听测。

异步双流以不同步长推进来落实上述预见，视频分支每次只去噪当前视频块并提交，音频分支把当前块噪声与额外未来块噪声拼接后同时求解，得到已提交当前块与仅作条件的暂存未来块。视频查询可同时看到已提交历史、同步块与短时未来语音，一帧视频对应 5 个音频词元，窗口为 0 即退回严格因果。该设计只引入一个块的前视时延，却为唇形提前量提供必要语音依据，滑动后暂存块被覆盖重算而不直接提交。融合块内先做单模态自注意力，再注入文本条件，最后跨流交换信息并以滚动 KV 缓存支撑因果生成，训练与推理保持同一可见模式。

### 双流因果骨干与两阶段加速总体路线

#### 双流骨干与文本条件融合方式

Hallo-Live 以文本编码器对提示编码，联合去噪块式视频与音频隐变量。每个因果融合块包含单模态块因果自注意力、文本交叉注意力与 2 流之间的跨模态注意力，视频分支与音频分支并行推进，历史已提交内容进入滚动的音视频 KV 缓存，支持因果生成。文本条件通过交叉注意力融合注入 2 流，不是先检索再拼接的外部检索流程。

下面以流式示例导读全景，左侧 3 段提示分别给出说话人与环境声，右侧为连续视频堆叠与波形，底部时间轴标注首块时延与持续吞吐，有助于一次看清输入标注与输出两路信号的对应关系。

[![原论文 Figure 1：Our method enables real-time streaming text-driven joint audio-video avatar generation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7bd751b073b5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7bd751b073b5/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：流式文本驱动联合音视频生成示例与吞吐时延标注（原论文 Figure 1）。*

该图上行车内双人紧凑双镜头对应人物 A 在车内说话，中行灰衬衫工作人员对应办公室键盘敲击，下行卡通空间站维护甲板对应独白与远处站内声，每行下方蓝色波形为对应音频包络。底部从 0 秒到 4 秒的时间轴标出时延约 0.94 秒与吞吐约 20.38 FPS，含义是第一块可播前需要约 0.94 秒，之后维持每秒约 20.38 帧，覆盖多人、写实与卡通的泛化，效率数字均在 2 张 H200 GPU 上测得。

#### 从文本到提交块的端到端数据流

以 1 秒输入为例帮助跟踪张量流向，设块时长 \(\Delta\) 例如为 1 秒，第 \(t\) 个区间记为潜在块对 \(B_{t}=\{V_{t},A_{t}\}\)，其中 \(V_{t}\) 为当前视频块噪声，\(A_{t}\) 为当前音频块噪声。文本提示经编码得到条件 \(y\)，视频分支只对当前视觉块去噪并提交 \(V_{t}\)，音频分支接收扩展噪声输入，将当前噪声与额外未来帧拼接后同时建模已提交当前块与暂存未来块。去噪后已提交的干净特征写入滚动 KV 缓存，窗口前滑，暂存块被覆盖重算，通道数与帧率等具体维度原文未披露。

总体训练分为两段，第一阶段把预训练 Ovi 教师的联合去噪能力迁移到新的掩码学生，第二阶段让学生在自回归展开轨迹上接受双流蒸馏修正。由于视频流约 2,000 步趋于稳定而音频流常需 3,500 至 4,500 步，实际采用先联合 2,000 步再冻结视频分支、仅更新音频分支 1,500 至 2,500 步的延续策略，最终检查点取自音频续训阶段。

### 非对称前视注意力与块因果掩码如何给出未来音素

#### 严格块因果为何造成口型滞后

严格块因果要求时间对称的同步边界，当前视频块只能查询当前与过去音频。在协同发音下，当前唇形需要下一音素的预告，若缺少该信息，模型只能滞后猜测，造成可见延迟与同步置信度下降。异步双流则让 2 流处于不同时间状态，视频保持单块提交，音频多算一块暂存未来，从而在不破坏流式因果的前提下提供预告。

下面导读注意力对比图，上方粉色方格为视频帧，下方蓝色长条为音频令牌，中间交叉注意力箭头表示视频查询音频的方向，时间轴从 \(t-1\) 延伸至 \(t+3\)，可对照严格同步与扩展前视的差异。

[![原论文 Figure 3：Comparison of attention mechanisms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/97d88f69be23/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/97d88f69be23/figure-2.png)

*论文图 2：严格块因果与未来扩展注意力的感受野与滑动更新对比（原论文 Figure 3）。*

该图子图甲为严格块因果，当前视频块的交叉注意力虚线仅指向当前与过去音频，未来块不可见。子图乙为未来扩展注意力，音频感受野向右延伸至前视块，使视频能预览即将到来的语音动态。子图丙为窗口前滑后，重叠音频上下文被保留，暂存未来块被刷新并重新生成，避免把推测性音频直接提交为最终输出，仅引入约 1 个块的前视时延。

#### 未来扩展掩码如何只开放短前视

训练时间可见性必须与推理一致，否则学生学到的依赖在部署时不存在。定义视频帧索引为 \(t\)，音频令牌索引为 \(s\)，每一个视频帧对齐 \(r=5\) 个音频令牌，前视窗口 \(W\) 以视频帧计数。跨模态掩码 \(M_{v\leftarrow a}\) 在满足 \(s\leq r(t+W)\) 时取值为 1，否则取值为 0，其中取值为 1 表示允许注意，取值为 0 表示屏蔽。\(W=0\) 退化为严格块因果，\(W=1\) 则额外开放与下一视频帧对齐的 5 个音频令牌。

下面导读掩码矩阵图，纵轴为视频查询，横轴为音频键，浅色表示可见，灰色表示屏蔽，红色虚线框表示新增开放的前视区域，有助于把抽象不等式落到具体格点。

[![原论文 Figure 4：Cross-modal causal masks from video queries to audio keys.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/9e686ef30365/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/9e686ef30365/figure-3.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 4（完整原页）。

*论文图 3：视频查询对音频键的严格与未来扩展块因果掩码对比（原论文 Figure 4）。*

该图子图甲中未来音频位置保持灰色不可见，当前视频查询只能看到同步与过去列。子图乙中第一行红色区域开放当前帧的下一组音频，第二行红色区域随查询行下移而右移，体现短前视随时间滑动，其余远未来仍保持屏蔽。这里训练时间方向的前向掩码约束与反向采样的去噪方向不同，前者规定训练时能看到哪些键，后者指从噪声逐步去噪生成样本的过程，二者通过同一可见性模式衔接，保证学到的预告在推理去噪时可用。

### 两阶段蒸馏与以人为中心偏好加权如何纠正退化

#### 多模态奖励建模与批内标准化

偏好引导蒸馏不对教师流形平均复制，而是让高奖励样本产生更大梯度。给定一批 \(B\) 个文本提示，学生生成样本 \(x_{i}\)，三个奖励分别度量不同模态，视觉保真度 \(R_{v}\) 来自 VideoAlign，语音自然度 \(R_{a}\) 来自 AudioBox，唇音同步 \(R_{s}\) 来自 SyncNet 分数。原始奖励量纲不同且随提示难度漂移，先在批内计算均值 \(\mu_{k}\) 与标准差 \(\sigma_{k}\)，得到标准化分 \(z_{i,k}\)，再以模态系数 \(\beta_{k}\) 加权求和后取指数得到样本权重 \(w_{i}\)。该权重按样本合并而非全集宏平均，保留样本间相对优劣，最终损失为 \(w_{i}\) 乘以蒸馏损失，可理解为拟合向高奖励倾斜的目标分布而非原始教师分布。

3 路奖励各有分工，VideoAlign 侧重画面质量与动作质量及文本一致性，AudioBox 侧重语音感知质量，SyncNet 侧重唇音时间对应。解码后 VideoAlign 与同步分数共同调制视频分支，AudioBox 与同步分数共同调制音频分支，使视觉与听觉优化各有抓手又共享同步约束。系数 \(\beta_{k}\) 控制各模态贡献，适度加权才能让学生内化同步信号，过大加权会放大奖励信号并将模型推入高奖励但低质量的病态区域，导致稳定性与总体质量同时下滑。

#### 双流蒸馏梯度与冻结边界

第一阶段冻结教师速度场 \(v_{\phi}\)，只更新学生速度场 \(v_{\theta}\)，对含噪联合隐变量 \(x_{t}\) 在流时间 \(t\) 上回归教师轨迹，视频项与音频项分别以 \(\lambda_{v}\) 与 \(\lambda_{a}\) 加权，梯度只流向学生因果融合块。该阶段不做长程自回归展开，只为让因果融合块继承预训练先验并适应未来扩展跨模态掩码与单模态块因果掩码。

第二阶段先自回归展开生成块序列 \(\hat{V}\) 与 \(\hat{A}\)，在线更新音视频 KV 缓存，再对重加噪隐变量在时刻 \(\tau\) 上计算伪造分数与真实分数之差，经模态归一化因子 \(N_{v}\) 与 \(N_{a}\) 得到视频梯度 \(g_{v}\) 与音频梯度 \(g_{a}\)，经截断梯度构造替代损失并以 \(\gamma_{v}\) 与 \(\gamma_{a}\) 加权。2 流不用拼接样本的单一蒸馏损失，而是分别计算各自梯度与替代损失，有利于按各自收敛节奏纠正视觉保真度与语音质量及音视频漂移。

#### 数据筛选阈值与两阶段步数

数据流程同样有明确阈值与相等时动作，100 条人工种子提示经改写扩至 200,000 条候选，余弦相似度大于 0.95 视为近重复并删除，保留 30,000 条。教师模型合成约 42 小时配对数据后逐提示过滤，仅当字错率等于 0 且 VideoAlign 视觉质量至少为负 0.8 且文本一致性至少为 0.8 且同步置信度至少为 3.0 且人体解剖学得分至少为 0.7 时保留，否则丢弃，最终保留 20,000 条约 28 小时。

训练在 16 张加速卡全分片数据并行下以全局批量大小为 16 与学习率 \(2\times10^{-6}\) 运行，第一阶段 3,000 步，第二阶段联合 2,000 步后冻结视频分支，音频分支延续 1,500 步至 2,500 步。上述分段源于 2 流收敛不同步，视频流约 2,000 步稳定，音频流通常需 3,500 步至 4,500 步，过早停止可懂度明显恶化，最终检查点取自音频延续阶段以兼顾画面稳定与语音清晰。

### 实时效率与保真度权衡在主表与消融中如何成立

#### 效率与主表质量权衡

评测在文本到音视频任务上比较 JavisDiT、UniVerse-1、Ovi、MOVA 与 LTX-2，效率均在 2 张 H200 GPU 上以吞吐 FPS 与时延秒数度量，其余维度为 VideoAlign 总体分、同步置信度、AudioBox 3 维、CLAP 与 WER，以及人体解剖与服装与身份一致性。Hallo-Live 达到 20.38 FPS 与 0.94 秒时延，而各对照均低于 2.15 FPS 且至少需要 24.40 秒才开始生成，相对 Ovi 教师 1.27 FPS 与 93.37 秒约为 16.0 倍吞吐与约 99.3 倍时延下降，足以从离线转向交互。质量上总体分 2.32 仅比 Ovi 的 2.40 低 0.08，比 LTX-2 的 2.45 低 0.13，同步分 4.72 高于 JavisDiT 与 UniVerse-1 与 MOVA 但低于 Ovi 的 5.50 与 LTX-2 的 5.82，CLAP 为 0.21 与 JavisDiT 的 0.19 相近但低于 Ovi 的 0.23，WER 为 0.09 明显好于 JavisDiT 的 0.88 且接近 MOVA 的 0.08 但仍高于 Ovi 的 0.04 与 LTX-2 的 0.05，人体三项 0.90 与 0.98 与 0.92 接近 Ovi 的 0.91 与 1.00 与 0.95，存在未胜出项。

下段说明前视窗口消融表，该表比较严格块因果与未来扩展在窗口为 5 与 10 与 15 与 30 时的同步与总体与音频均值，有助于判断多开未来是否有持续收益。

| Attention mechanism | Window size |  |  | Sync-C ↑VideoAlign (Overall) ↑AudioBox (Avg.)↑ |
| --- | --- | --- | --- | --- |
| Strict Block-Causal Attention | - | 3.87 | 2.09 | 5.11 |
| Future-Expanding Attention | 5 | 4.08 | 1.98 | 5.13 |
| Future-Expanding Attention | 10 | 4.22 | 2.16 | 5.07 |
| Future-Expanding Attention | 15 | 4.29 | 1.97 | 5.03 |
| Future-Expanding Attention | 30 | 4.33 | 2.03 | 4.95 |

该表极值分属不同条件，不可归于同一窗口，同步置信度最高为窗口 30 时未来扩展对应的 4.33，总体分最高为窗口 10 时未来扩展对应的 2.16，音频均值最高为窗口 5 时未来扩展对应的 5.13，而严格块因果对应 3.87 与 2.09 与 5.11。同步随窗口从 5 到 30 单调上升 4.08 至 4.33，但在 15 之后增益收窄，总体分在 1.97 至 2.16 间波动，说明有用音素集中在有限时域，继续扩大感受野带来同步边际收益与音频均值轻微回落。

#### 前视窗口与奖励系数的消融

下段说明同步奖励系数消融表，该表从未加权蒸馏对照出发，以系数 1 至 4 逐步放大同步奖励，记录视觉、同步与音频三组数字，有助于观察适度加权与过度优化的分界。

| configuration | VQ ↑MQ ↑TA ↑Overall ↑ |  | VideoAlign |  | Sync ↑ |  | AudioBox CE ↑CU ↑PQ ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| baseline | -0.35 | 1.00 | 1.38 | 2.03 | 4.33 | 4.65 | 5.04 5.45 |
| +Sync,𝛽=1 | -0.29 | 1.10 | 1.19 | 2.00 | 4.58 | 4.60 | 5.10 5.49 |
| +Sync,𝛽=2 | -0.29 | 0.96 | 1.37 | 2.04 | 5.37 | 4.64 | 5.20 5.63 |
| +Sync,𝛽=3 | -0.15 | 0.56 | 1.21 | 1.62 | 3.30 | 4.56 | 4.91 5.40 |
| +Sync,𝛽=4 | -0.47 | 0.46 | 1.12 | 1.23 | 3.11 | 4.33 | 4.77 5.24 |

该表显示系数取 2 时同步达到 5.37，为展示的同步单奖励行中最高，总体分 2.04 略高于对照 2.03，但系数增至 3 与 4 时同步跌至 3.30 与 3.11，总体分跌至 1.62 与 1.23，音频三数也回落，符合奖励劫持解释，即过大系数把模型推入高奖励但低稳定的潜空间。正文另报视频奖励单加时总体分从对照的 2.03 升至 2.34，音频奖励单加时三数达到 4.75 与 5.27 与 5.88，而三奖励联合达到总体分 2.32 与同步 4.72 的均衡，说明单奖励高度定向而跨模态迁移有限。

下段说明音频奖励系数消融表，该表同样以系数 1 至 4 放大音频奖励，可检验音频自然度提升是否自动带来同步与视觉提升。

| configuration VQ ↑MQ ↑TA ↑Overall ↑ |  | VideoAlign |  | Sync ↑ | AudioBox CE ↑CU ↑PQ ↑ |
| --- | --- | --- | --- | --- | --- |
| baseline -0.35 | 1.00 | 1.38 | 2.03 | 4.33 | 4.65 5.04 5.45 |
| +AudioBox,𝛽=1 -0.29 | 1.05 | 1.23 | 2.05 | 4.09 | 4.69 5.17 5.65 |
| +AudioBox,𝛽=2 -0.15 | 1.03 | 1.28 | 2.10 | 4.03 | 4.75 5.27 5.88 |
| +AudioBox,𝛽=3 -0.37 | 0.87 | 1.21 | 1.76 | 3.25 | 4.59 4.97 5.47 |
| +AudioBox,𝛽=4 -0.49 | 0.45 | 1.12 | 1.16 | 3.08 | 4.54 4.96 5.37 |

该表音频三数最高出现在系数为 2 的音频奖励行，对应 4.75 与 5.27 与 5.88，但同行同步为 4.03，低于对照 4.33，系数为 1 时同步 4.09 同样低于对照，系数为 3 与 4 时同步进一步跌至 3.25 与 3.08 且总体分跌至 1.76 与 1.16，表明音频奖励不能替代同步约束。3 张消融共同指向系数 2 为临界甜点，超过 2 后各项迅速恶化，最终方法取系数为 2。

#### 跨场景定性泛化

下面导读四宫格定性图，左上标注半身，右上标注全身，左下标注双说话人，右下标注卡通，每格上方为 3 帧视频，下方黄色条为提示中的取景与说话人与环境声，有助于对照提示属性是否被准确捕捉。

[![原论文 Figure 6：Generation results with different prompts.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a24678bc70ed/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a24678bc70ed/figure-5.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 6（出版显示裁切）。

*论文图 5：半身全身双说话人与卡通风格四种提示条件的生成效果（原论文 Figure 6）。*

该图左上祖母摇椅头肩特写对应安静客厅与时钟滴答，右上园丁 sunny 后院头脚全身对应鸟鸣与远处割草机，左下 2 位主播胸上双人对应人物 A 发言与演播室气流及纸张摩擦，右下教室卡通少年对应深呼吸独白与纸张翻动及走廊回声，4 种取景与风格均保持身份与背景稳定。需注意这些为定性示例，未附方差与置信区间，且全部为神经代理分数与词错误率，未见人工听测的平均意见分与成对比较，代理分数与真实听感背离的风险未被量化。

### 适用边界、未验证部署与复现前提

#### 适用边界与验证范围

Hallo-Live 的加速结论严格绑定在 2 张 H200 GPU 上的文本到音视频任务与给定提示分布，采样率、帧率、码率与通道维度等信号规格原文未披露，1 秒块仅为示例，低成本硬件上的吞吐与时延未验证。更长轮次对话、更丰富的身体与镜头控制仍列为未来工作，当前仅验证短片段的半身、全身、双说话人与卡通风格。

公平性边界同样明确，未纳入 OmniForcing 对比的原因是检查点未公开，不是性能判断。主表对照包含 JavisDiT 与 UniVerse-1 与 Ovi 与 MOVA 与 LTX-2，但未报告多次运行的方差与置信区间，也未报告人工听测，VideoAlign 与 AudioBox 与 SyncNet 与 CLAP 均为神经代理或规则分数，不能等同于人耳判断。若需选型，应以可运行的流式检查点在目标硬件上复测首块时延与持续帧率，并辅以盲听。

#### 复现前提与数据取舍

论文文末给出代码与模型链接，所给材料未提供可验证的可用性证明，暂不能确认当前可获取，读者需自行核实。数据流程可按 100 条种子、改写扩增、余弦相似度阈值 0.95 去重、教师合成与 7 条阈值过滤复现，但人工种子原文未给出，约 42 小时与约 28 小时的时长为合成与过滤后的统计，不宜直接推断人数或去重细节。

过滤环节的取舍值得单列，字错率为零、视觉质量不低于负 0.8、文本对齐不低于 0.8、同步置信度不低于 3.0、人体解剖学评分不低于 0.7 须同时满足，候选由 200,000 条经去重保留 30,000 条不同提示，最终保留 20,000 条高质量提示。这种层层收紧的筛选对应训练语料由约 42 小时收敛至约 28 小时的过程，也限定了阈值之外分布的表现预期。

#### 工程执行与附录细节

工程上若采用该路线，建议保留 1 个块的前视时延预算，维持滚动 KV 缓存的提交与覆盖逻辑，暂存未来块只做条件而不直接提交。训练上先联合优化至视频稳定再冻结视频分支延续音频分支，避免 2 流收敛速度不同导致的视觉回退与可懂度不足，奖励系数默认取 2，超过 2 需警惕同步与总体分同时崩塌的过度优化。

附录进一步给出可执行的推理与训练细节，推理时视频分支只关注当前视觉块，音频分支提供包含已提交块与暂存未来块的扩大上下文，提交后写入滚动 KV 缓存并前进一步，暂存块到期重算。该覆盖重算策略让视频流利用短时未来语音线索，又不累积推测性音频误差。训练上 2 流收敛不同步，视频流约 2,000 步稳定，音频流需 3,500 步至 4,500 步，过早停止字错率约 0.2 至 0.3，因而先联合 2,000 步再冻结视频分支延续音频分支，最终检查点取自音频延续阶段。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每一帧视频对齐 5 个音频令牌，前视窗口以视频帧计数，示例块时长为 1 秒，推理引入一个块的前视时延，其余采样率等信号规格原文未披露
- **训练与评测数据**：100 条人工种子提示经改写扩至 200,000 条候选，余弦相似度阈值为 0.95 去除近重复后保留 30,000 条，教师模型合成约 42 小时配对数据，按零词错误率为 0 且视觉质量不低于负 0.8 等条件过滤后保留 20,000 条约 28 小时
- **算力与训练耗时**：16 张加速卡全分片数据并行训练，评测在 2 张 H200 上测得吞吐与时延，第一阶段为 3,000 步，第二阶段联合为 2,000 步后续音频延续 1,500 至 2,500 步
- **核心超参数与配置**：全局批量大小为 16，学习率为 \(2\times10^{-6}\)，奖励系数 \(\beta\) 默认取 2，两阶段步数分别为 3,000 步与 2,000 步，视频收敛后冻结视频分支并延续音频分支
- **推理速度与部署开销**：2 张 H200 上达到 20.38 FPS 与 0.94 秒时延，相对教师模型 1.27 FPS 与 93.37 秒实现约 16.0 倍吞吐提升与约 99.3 倍时延下降
- **开源产物与协议状态**：论文给出仓库链接，代码与模型的公开情况尚无法确认，演示与权重是否可直接运行尚无法确认
- **附录与补充材料要点**：所给材料见附录，附录说明块式流式推理中暂存未来块的覆盖策略，以及视频先收敛音频后收敛时的冻结续训安排与七条数据过滤规则

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双卡 H200 实测 20.38 FPS 与 0.94 秒延迟，较教师 Ovi 实现约 16.0 倍吞吐提升与约 99.3 倍延迟下降。

- 核心优势：未来扩展注意力消融将同步置信度从严格因果 3.87 提升至 W=30 时 4.33，W=15 后增益趋平验证机制有效。

- 核心优势：多奖励联合取得 VideoAlign 总体 2.32 与同步 4.72，较无加权基线 2.03 与 4.33 实现视觉同步平衡提升。

- 主要短板：主指标落后于基线：VideoAlign 总体 2.32 低于 Ovi 的 2.40 与 LTX-2 的 2.45，同步 4.72 低于 5.50 与 5.82，WER0.09 差于 0.04 与 0.05。

- 主要短板：语音自然度仅用 AudioBox 等神经代理指标评估，未提供人工 MOS 听测人数样本量与置信区间盲测协议。

- 主要短板：训练提示与过滤围绕 Ovi 构建偏向教师分布，未纳入 OmniForcing 对比且缺跨语言跨域泛化证据，β 超 2 后指标崩溃。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
