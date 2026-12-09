---
title: "One-Stage Multi-Task Instruction-Guided 3D Spatial Audio Editing"
date: 2026-12-01
draft: false
description: "针对自然语言指令编辑已有 FOA 场景时事件空间动态环境耦合且多阶段易累积误差的问题，SWANWEAVE 以冻结 VAE 隐空间中的扩散 Transformer 一次生成结合双层路由混合专家与空间偏好优化实现多任务编辑，在平均指标上以 1.17 s 取得 FD 5.47 与 GCC 12.39 等最优并获人工偏好 61.56% 至 82.12% ，代价是依赖仿真合成的短场景监督且真实录音与长复杂场景未经验证。"
tags: ["流匹配", "混合专家模型", "空间音频", "音频编辑"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自然语言指令引导的三维空间音频一次编辑"
paper_digest_original_title: "One-Stage Multi-Task Instruction-Guided 3D Spatial Audio Editing"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.962"
paper_digest_workbench_source_sha256: "73ac8208076080eeb3b937e97f9c85de8b424dd488a0550b21450a54fa295c8b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.962/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.962.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频编辑"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对自然语言指令编辑已有 FOA 场景时事件空间动态环境耦合且多阶段易累积误差的问题，SWANWEAVE 以冻结 VAE 隐空间中的扩散 Transformer 一次生成结合双层路由混合专家与空间偏好优化实现多任务编辑，在平均指标上以 1.17 s 取得 FD 5.47 与 GCC 12.39 等最优并获人工偏好 61.56% 至 82.12% ，代价是依赖仿真合成的短场景监督且真实录音与长复杂场景未经验证。"
paper_digest_reader_sections: [{"heading":"空间场景编辑为何必须同时处理事件内容与三维声场耦合","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"潜在空间一次生成如何组织源隐变量与指令条件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双层路由混合专家如何分离任务选择与局部帧决策","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分阶段课程与偏好对齐如何教会模型执行复合编辑","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"一次生成在质量效率与空间保真上取得的优势与前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉预训练专家与偏好对齐后性能如何退化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仿真监督与短场景假设限制了哪些部署前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University"],"name":"Ke Lei"},{"affiliations":["Zhejiang University"],"name":"Chenyuhao Wen"},{"affiliations":["ByteDance"],"name":"Yu Zhang"},{"affiliations":["Zhejiang University"],"name":"Wenxiang Guo"},{"affiliations":["Zhejiang University"],"name":"Changhao Pan"},{"affiliations":["Zhejiang University"],"name":"Sashuai Zhou"},{"affiliations":["Zhejiang University"],"name":"Yongshi Li"},{"affiliations":["ByteDance"],"name":"Ruiqi Li"},{"affiliations":["Zhejiang University"],"name":"Ruofan Hu"},{"affiliations":["Zhejiang University"],"name":"Haorui Xu"},{"affiliations":["ByteDance"],"name":"Xiang Yin"},{"affiliations":["Zhejiang University"],"name":"Zhou Zhao"}]
paper_digest_abstract_sha256: "5ca22311b5630874114a0a5d5d1d592ae45d0012d436e99402bbd253939ac6db"
paper_digest_sidecars: {"citation.bib":{"sha256":"bec07a94981653b68f61c707575eb7b9839ca8e3fc264047609be1a37f3d9e37","url":"/audio-research-portal/client/papers/2026-12-01/conference-1fa547c1a9154a78bc812495/citation.bib"},"citation.json":{"sha256":"c41e2f50372c803597f13b7693937d256fd02526a43264cc5a178dcd81c5e79b","url":"/audio-research-portal/client/papers/2026-12-01/conference-1fa547c1a9154a78bc812495/citation.json"},"citation.ris":{"sha256":"e82d18b00fda203d5192ef68f8eb83490c8f06f4ead300feb927c0a7395c0950","url":"/audio-research-portal/client/papers/2026-12-01/conference-1fa547c1a9154a78bc812495/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2a0ce38054d4e013c61bed075ab1ab1e8dcef7ab987670322d5d2c0ac4174ad8","url":"/audio-research-portal/client/papers/2026-12-01/conference-1fa547c1a9154a78bc812495/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.962"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.962"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.962"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.962/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.962.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d7ace8e6ac4c1d956b86d05f9faba993a62983096780c6fd064efe6ea02a819b"
paper_digest_api_reader_plan_sha256: "916a3f49ebace27a45a716702c6ac5b197b76355bd4bb43afd25fff4726cefa9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a49728739902035a595c40b04b04eb6dffa4107aa0ed3b9f8a87e11d8c894244"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0b5cd6a16d509b0c999f81f862bce71f31834bd38b11bdae0f98f8b4c71efda8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bcf989b763224943d22f2ad32ca659d057f28d8ce0e708425ce9f5eb5387e0eb"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "488d096624a2c3a711fb9bd5d3bf7bfe2f98f1e1e8dfb8af8551aca09b819d70"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"scientific_topic","id":"scientific_topic.spatial-audio","label":"空间音频"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 自然语言指令引导的三维空间音频一次编辑

> 英文题目：*One-Stage Multi-Task Instruction-Guided 3D Spatial Audio Editing*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.962`
> DOI：`10.18653/v1/2026.findings-emnlp.962`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.962/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.962.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **科学主题**：[空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ke Lei：Zhejiang University
- Chenyuhao Wen：Zhejiang University
- Yu Zhang：ByteDance
- Wenxiang Guo：Zhejiang University
- Changhao Pan：Zhejiang University
- Sashuai Zhou：Zhejiang University
- Yongshi Li：Zhejiang University
- Ruiqi Li：ByteDance
- Ruofan Hu：Zhejiang University
- Haorui Xu：Zhejiang University
- Xiang Yin：ByteDance
- Zhou Zhao：Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 空间音频编辑以已有声场与自然语言指令为输入，直接生成执行请求改动后的完整声场，同时保留未改动事件的内容、轨迹与房间声学上下文。本文处理一阶 Ambisonic 即 FOA 波形，输入与目标均为 4 通道信号，编辑覆盖音频事件增删改、方位角与仰角及距离与布局、时变增益与角度或距离运动、房间大小与混响四轴。现有语言引导编辑多针对单声道常规操作，或如 SmartDJ 将高级请求拆为串行原子操作分步执行，无法一次性学习复合空间指令的联合声学后果，分步重建易累积误差，且缺乏对 FOA 动态轨迹与环境变换的波形级建模。

**核心思路与方法架构：** 与最接近的串行立体声编辑基线相比，本文保留潜空间生成范式，增量在于以任务感知与帧级路由分离异构编辑，以编辑特异性偏好对齐抑制典型失败，并以课程训练建立空间语言接地。沿单条样本看，源 FOA 如前方人群加头顶汽车鸣笛，指令要求人群从前方弧线移至右侧并在左侧近处加入拨弦声，FOA 编码器将 4 通道波形映射为长度为 L 且维度为 128 的连续潜变量，预训练语言编码器将指令编码后经交叉注意力注入编辑器。扩散 Transformer 即 Diffusion Transformer 主干将源潜变量与加噪目标潜变量沿特征维拼接，自注意力学习源与生成帧的对应以锚定保留，SE-MoE 以指令级任务专家组合处理复合类型，以帧级路由专家适应编辑区并以空专家输出零张量跳过未改区，条件流匹配学习从高斯噪声到目标潜变量的向量场，阶梯式无分类器引导先以源条件锚定场景再以指令残差施加编辑，最终经 VAE 解码器还原为 FOA 波形。论文未说明语言编码器与 VAE 的冻结与更新边界，整体为离线非流式一次生成。

**关键实验与核心代价：** 在全部编辑类型平均的客观评测中，FOA 输出与参考经同一固定 FOA 到立体声解码器转成立体声后计算指标，FOA 信号已含 PyRoom 仿真房间响应，比较时不再外加 RIR 滤波，本文方法在 FD 即 Fréchet 距离越低越好 ↓ 上从最强基线 SmartDJ 的 8.47 降至 5.47，在 FAD 即 Fréchet 音频距离越低越好 ↓ 上从 SDEdit 的 2.03 降至 1.16，在 LSD 即对数谱距离越低越好 ↓ 上从 SmartDJ 的 2.56 降至 1.07，在 CLAP 即对比语言音频预训练相似度越高越好 ↑ 上从 AudioEditor 的 0.19 升至 0.21，在 GCC 误差越低越好 ↓ 上从 20.32 降至 12.39，单样本推理耗时从 4.23 s 降至 1.17 s。角度运动子集上 GCC 从 SmartDJ 的 23.25 降至 1.15，CRW 从 50.16 降至 14.84。人工成对偏好由 3 位组内志愿者按音频质量与指令对齐二选一，ZETA 对本文为 17.88% 对 82.12%，SmartDJ 对本文为 38.44% 对 61.56%，未使用 MOS 主观均值分或 UTMOS 等神经代理指标。关键消融显示去掉预训练后 FD 从 5.47 升至 8.49 且 CLAP 从 0.21 降至 0.16，去掉 SPO 后 GCC 从 12.39 升至 15.45，复合编辑中单阶段比多阶段在 FD 上从 7.16 降至 5.47，但 KL 从 1.36 升至 1.67 且 CLAP 从 0.23 降至 0.21，表明单阶段优势集中于重建与空间一致性而非全部语义指标。

**适用边界与深读导览：** 上述结论成立于 PyRoomAcoustics 可控房间仿真构建的约 10 s 稀疏场景，每例含 2 至 4 个事件并覆盖 10 个方向与 4 类房间尺寸，训练与测试无原始音频重叠，但未覆盖真实 FOA 录音的麦克风特性与背景噪声，也未验证长时密集混合与开放式指令。演示页可对照试听编辑现象与基线差异，本文未虚构听感。附录 C.2 另在 50 条口语化冗余模糊指令上报告 44% 指令依从与 76% 源保留，以及按复杂度分层平均 62% 优于 SmartDJ，但该节误写方法名为 SPATIALEDIT。欲深究流匹配目标与双层路由正则、SPO 负样本构造及阶梯式引导公式，可查阅下方方法概述和架构与细节详述对应内容及附录 B 与附录 C 的消融与 CFG 尺度选择。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 空间场景编辑为何必须同时处理事件内容与三维声场耦合

沉浸媒体常把声音组织为完整场景，声源占据方位并随时间移动，同时与房间反射相互作用。在虚拟现实与影视制作中，原始混音往往接近目标，仅需定向改动内容、布局、运动或房间印象。若每次重建整个声场，既浪费算力又易破坏未改区域，因此需要在保留其余事件、轨迹与房间上下文的前提下，按自然语言指令执行局部改写。

论文把源与目标都定义为 FOA （一阶 Ambisonic 声场格式）波形 \(a_{src}\) 与 \(a_{tgt}\) ，各含 4 通道并共享波形长度 \(T\) ，编辑器学习映射 \(\hat{a}_{tgt} = F_{\theta}(a_{src}, c)\) ，其中 \(c\) 为自然语言指令。任务沿 4 个轴组织，音频事件轴含增加、移除、替换、抽取、增强与衰减，空间信息轴含方位角、仰角、距离与布局，动态变化轴含时变增益与角度距离轨迹，环境信息轴含房间尺寸与混响。将声源推远会同时改变能量、方向性、混响与掩蔽，说明各轴在波形中相互耦合。

已有语言引导编辑多面向常规音频，AUDIT 以三元组训练隐扩散模型处理增加与删除等语义操作，零样本逆向方法探索无训练编辑，SmartDJ 则用音频语言模型把高级请求分解为立体声原子操作序列执行。这类多阶段链条未把复合空间指令的联合声学后果作为直接监督，误差易逐段累积。另一些空间化与生成方法建模方向定位或视频条件空间声，或在表征层操作语义与空间嵌入，均不直接编辑已有的 FOA 波形场景，也未覆盖三维重定位与动态轨迹等困难操作。

为建立复合指令同时改动运动与新增事件的直觉，下面示意一个贯穿全文的例子。该例子把人群弧线运动与左侧新增拨弦放在同一指令中，并要求保留上方汽车喇叭，恰好对应音频事件、空间信息与动态变化的耦合。沿图中从左到右的箭头阅读原始场景、指令与目标场景，有助于理解一次生成需要完成的联合变换。

[![原论文 Figure 1：Overview of SWANWEAVE, which follows natural-language instructions to edit FOA audio, such as…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-1.png)

*论文图 1：复合空间编辑示例人群弧线移动并新增拨弦同时保留上方声源（原论文 Figure 1）。*

左侧球体标注原始 FOA 音频，上方标 Up 与下方标 Down 构成垂直轴，前方标 Front 处有人群图标，左上方有喇叭图标，下方文字说明人群在前方且喇叭在上方。中间指令框要求人群从前方弧线绕到右侧，并在正左侧加入拨弦，下方机器人标注为空间编辑器。右侧球体显示编辑后人群图标沿绿色虚线箭头移到 Right 处，左侧新增红色吉他图标，下方文字确认人群从前方移到右侧、喇叭保持在上方且拨弦在左侧，未改声源位置未动。

### 潜在空间一次生成如何组织源隐变量与指令条件

与最近的立体声多阶段基线相比，SWANWEAVE 的实质增量在于把编辑放在紧凑隐空间一次完成，而非逐步执行原子操作。模型保留冻结的 FOA 编码器与解码器，以及冻结的说明编码器，仅更新扩散 Transformer 编辑器。信号规格方面，源与目标均为 4 通道 FOA 波形，单样本约 10 秒，隐表示为长度 \(L\) 、维度 128 的序列，原文未披露采样率、帧长步长、码率与通道特征映射细节，附录亦未补充上述参数。

教学例子：取 1 秒长的 4 通道源片段为例，其波形长度为 \(T\) ，经冻结的 VAE （变分自编码器）编码器映射为 \(L\) 帧、每帧 128 维的源隐变量 \(z_{src}\) ，目标隐变量 \(z_{tgt}\) 形状相同。源隐变量与带噪目标隐变量沿特征维拼接后送入 Transformer 输入投影，自注意力学习源场景与生成隐变量之间的逐帧对应，交叉注意力注入指令条件。时间步 \(t\) 控制的流场从高斯噪声指向目标编辑隐变量，最终由冻结的 VAE 解码器还原为 4 通道目标 FOA 波形，未披露维度 1 律按原文缺失处理。

为看清冻结与可训练模块的分工，以及噪声隐变量、原始隐变量与目标隐变量的汇合位置，下面引入整体流程与混合专家结构图。该图左侧为端到端流程，右侧为双层路由细节，火焰与雪花图标分别表示可训练与冻结参数，实线与虚线分别表示前向过程与训练损失。沿箭头追踪有助于定位拼接、注意力与加权求和节点。

[![原论文 Figure 2：Overview of SWANWEAVE. The left panel shows the overall training and inference pipeline, and the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-2.png)

*论文图 2：整体训练推理流程与双层路由混合专家模块结构示意（原论文 Figure 2）。*

左侧源 FOA 音频显示 W 、 Y 、 Z 、 X 4 通道波形随时间变化，经冻结的 VAE 编码器得到原始隐变量，编辑指令经冻结的说明编码器注入扩散 Transformer 。Transformer 内部自下而上为自注意力、交叉注意力与专家块并重复 N 次，带噪隐变量与原始隐变量并列输入，目标隐变量经训练损失回传并由冻结的 VAE 解码器还原为目标 FOA 音频。右侧说明嵌入送入路由器 1 选择任务专家，token 特征送入路由器 2 选择帧专家与空专家，两路输出经加权求和融合，分别标注为说明条件与 token 条件。

### 双层路由混合专家如何分离任务选择与局部帧决策

#### 任务组合与局部决策的分工

单一共享前馈难以同时覆盖插入事件、搬移声源、改变轨迹与修改房间声学等差异巨大的行为，复合指令下多种编辑类型相互作用更易顾此失彼。SWANWEAVE 因此在流匹配编辑器的每一变换器层用空间编辑混合专家替换前馈块，把任务层选择与局部帧决策解耦。任务层面向编辑家族组合，帧层面向时间区域与声事件，空专家则为未改区域提供零变换旁路。

任务专家由指令表征经学习查询池化得到概率 \(q(c)\)，并按累积概率阈值选出集合 \(T(c)\)，在同一样本的所有隐帧中保持固定，归一化权重记为 \(\beta_{e}\)。帧层路由器对每个隐状态 \(x_{i}\) 融合流匹配时间步嵌入后计算概率 \(p_{i}\)，同样按累积概率阈值选出最小专家集合 \(S_{i}\)，简单或未改帧激活更少专家，复杂编辑区激活更多专家。路由专家逐帧独立选择以适配局部，空专家被选中时输出零张量并在求和中省略。

#### 加权合成与路由约束的配合

最终输出为两路加权之和，帧层路由专家贡献 \(\alpha_{i,e} f^{r}_{e}(x_{i})\)，任务层专家贡献 \(\beta_{e} f^{t}_{e}(x_{i})\)，其中 \(\alpha_{i,e}\) 为帧层归一化权重，\(E_{r}\) 为路由专家集合。轻量正则 \(L_{moe}\) 约束专家使用，含负载均衡项、对数几率稳定项与空路由项，空路由项利用合成元数据的二值时域掩码 \(m_{b,i}\) 鼓励未改区选用空专家、编辑区避开空专家，细节见附录。

负载均衡项分别统计帧层与任务层的专家重要度与负载，以变异系数形式惩罚使用坍缩，避免少数专家垄断异质编辑。对数几率稳定项约束两路路由对数几率的数值范围，使训练更平稳。空路由项以二值时域掩码为监督，引导平稳帧走向零变换，编辑帧远离空专家，三项权重共同作用，使异质任务共享容量而不互相挤占，从而在保留未改内容与集中变换容量之间取得平衡。

复合编辑常同时改变多个因素，例如替换声源并将其移远，或改变房间尺寸同时保留全部事件。若拆成多步依次执行，中间重建与空间误差会逐级累积。任务专家在样本内保持固定，正好承载跨帧一致的家族组合，帧层路由则在编辑区集中容量、平稳区让路空专家，两者配合使一次直接生成目标场景成为可能，也与后文一次与多步的耗时与保真度对比相呼应。

教学例子：以前述人群弧线移动并在左侧加入拨弦的复合指令为例，任务专家组合同时指向角度运动与事件增加两个家族，帧层在人群运动对应的中间帧激活路由专家以生成连续方向变化，在左侧拨弦出现帧激活另一组路由专家，而上方喇叭独占的平稳帧多选空专家以避免不必要变换。该例子仅用于说明分工，不引入原文之外的数量假设。

### 分阶段课程与偏好对齐如何教会模型执行复合编辑

一次编辑需要目标已含指令全部声学后果的成对监督，论文从开源语音与音效库采样 2 个至 4 个事件构成源场景，并用可控房间仿真渲染目标场景。方向定义 10 种，含前后左右与对角及上下，距离、运动轨迹与反射条件可控，房间分小、中、大与超大四档，超大视为开阔空间。每条指令用 Gemini 2.5 Pro 生成 3 种改写，训练与测试不共享原始片段以防泄漏，分解出的场景级 FOA 与说明对则用于文本到 FOA 预训练。

为核对多任务覆盖是否均衡，下面引入训练数据分布饼图。该图按编辑操作划分扇区，图例给出每类数量与占比，扇区内标注百分比，右侧图例按顺序列出 14 类任务。阅读时先对照图例颜色与扇区，再累加百分比验证是否归一，有助于理解后续分阶段课程的数据基础与取样偏置。

[![原论文 Figure 3：Overview of the training data distribution.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a28ce6e29bcf/figure-3.png)

*论文图 3：14 类单操作编辑数据的数量与占比分布饼图（原论文 Figure 3）。*

饼图共含 14 个扇区，其中 12 类各约 125k 条或 126k 条，占比 7.3% 至 7.4% ，包括角度改变、重定位、移除事件、角度运动、音量改变、距离改变、距离运动、替换事件、重定位平面、增加事件、音量渐变与角度改变平面。抽取事件与房间改变各 100k 条，占比均为 5.9% ，扇区明显略小。各扇区百分比相加为 100% ，未发现重复标签或加总不为 100% 的印刷出入，整体分布均衡，仅 2 类相对较少。

训练分三阶段展开，先用场景级 FOA 与说明对做文本到 FOA 预训练以建立生成与语言接地，再用单操作三元组学习原子能力，最后加入多操作数据联合训练并直接监督最终场景，避免中间序列的误差累积。监督流匹配只指定目标，未显式对比复制源、改错事件或放错方向等失败，SPO （空间偏好优化）作为 DPO （直接偏好优化）变体因此构造错误编辑与无操作两类负目标并按 2 比 1 混合，共享噪声与时间步以聚焦编辑本身，冻结参考模型提供偏好基准。推理采用阶梯 CFG （无分类器引导），源与文本条件以 10% 概率独立丢空，源分支与指令分支尺度均取 3.0 ，先锚定源场景再叠加指令残差。

### 一次生成在质量效率与空间保真上取得的优势与前提

评测沿语义、重建与空间 3 路展开，FD （分布距离）与 FAD （音频分布距离）度量预训练嵌入空间的分布距离，KL （类别散度）度量事件类别概率失配，LSD （对数谱失真）度量与参考音频的谱失真，CLAP （指令音频相似度）以指令与生成音频在跨模态嵌入中的余弦相似度度量指令遵循，上述均为神经代理分数。空间保真统一在双通道立体声空间比较，FOA 输出与参考经同一固定 FOA 到立体声解码器渲染，基线用各自立体声输出走同一评测流程，不另加房间滤波。基线含 AudioEditor 、 ZETA 、 SDEdit 与 SmartDJ ，其中 AudioEditor 换装空间音频生成后端，SDEdit 与 ZETA 沿用开放音频生成主干，SmartDJ 改为单次联合输入以适配一次设置。

| FD↓ FAD↓ KL↓ LSD↓ | CLAP↑ | GCC↓ | CRW↓ | FSAD↓ |  |
| --- | --- | --- | --- | --- | --- |
| ZETA 56.26s 14.84 4.03 4.43 3.29 | 0.17 | 51.85 | 22.12 | 0.78 | 17.88%-82.12% |
| AudioEditor 119.97s 8.66 3.19 2.46 2.89 | 0.19 | 28.19 | 44.50 | 0.55 | 25.67%-74.33% |
| SDEdit 32.28s 8.60 2.03 2.41 2.72 | 0.18 | 24.19 | 25.48 | 0.40 | 23.30%-76.70% |
| SmartDJ 4.23s 8.47 2.87 2.69 2.56 | 0.17 | 20.32 | 33.07 | 0.32 | 38.44%-61.56% |
| Ours 1.17s 5.47 1.16 1.67 1.07 | 0.21 | 12.39 | 18.80 | 0.31 | - |

上表第一格实际合并方法名、速度与 FD 、 FAD 、 KL 、 LSD 共 6 个分量，单位为 s ，其余各格分别为 CLAP 、 GCC （广义互相关时延误差）、 CRW （立体声特征误差）、 FSAD （立体声分布距离）与人工偏好分裂 HP 。一次生成单样本耗时 1.17 s ，快于 SmartDJ 的 4.23 s 与其余数十秒量级的基线，主因是一次隐编辑避免多轮扩散采样与序列操作。语义重建上 FD 为 5.47 、 FAD 为 1.16 、 KL 为 1.67 、 LSD 为 1.07 ，CLAP 为 0.21 ，在所展示的同列可比行中均为最优方向。空间上 GCC 为 12.39 、 CRW 为 18.80 、 FSAD 为 0.31 ，同样为同列最低。HP 列为 3 位标注者成对偏好中基线对比本方法的分裂，本方法以 61.56% 至 82.12% 获胜，但原文仅报告单次训练平均，无方差与置信区间。

动态编辑对方向与距离的时间连续性要求最高，论文单独对比角度运动与距离运动 2 类操作。本表取自原文完整 Table 2 的 7 行 8 列，保留操作与方法列及 FD 、 FAD 、 KL 、 LSD 、 GCC 、 CRW 与 FSAD 共 7 个指标，聚焦 SmartDJ 与本方法在 2 类运动上的差异。阅读时注意 GCC 与 CRW 越低表示时延与立体声特征越接近目标，FSAD 越低表示空间分布越接近目标。

| Operation Method | FD↓ | FAD↓ | KL↓ | LSD↓ | GCC↓ | CRW↓ | FSAD↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SmartDJ | 6.70 | 2.40 | 1.92 | 2.36 | 23.25 | 50.16 | 0.29 |
| Angle Motion |  |  |  |  |  |  |  |
| Ours | 3.41 | 1.23 | 0.66 | 0.80 | 1.15 | 14.84 | 0.23 |
| SmartDJ | 11.10 | 1.88 | 3.18 | 2.77 | 16.45 | 28.66 | 0.33 |
| Dis Motion |  |  |  |  |  |  |  |
| Ours | 5.54 | 0.93 | 1.25 | 0.86 | 1.74 | 11.32 | 0.22 |

角度运动中本方法 FD 从 6.70 降至 3.41 ，FAD 从 2.40 降至 1.23 ，KL 从 1.92 降至 0.66 ，LSD 从 2.36 降至 0.80 ，GCC 从 23.25 降至 1.15 ，CRW 从 50.16 降至 14.84 ，FSAD 从 0.29 降至 0.23 。距离运动中 FD 从 11.10 降至 5.54 ，FAD 从 1.88 降至 0.93 ，KL 从 3.18 降至 1.25 ，LSD 从 2.77 降至 0.86 ，GCC 从 16.45 降至 1.74 ，CRW 从 28.66 降至 11.32 ，FSAD 从 0.33 降至 0.22 。2 类运动的全部同列对比均为本方法最低，优势在 GCC 与 CRW 上尤为显著，说明直接建模 FOA 更利于生成准确的连续方向与距离变化。

### 去掉预训练专家与偏好对齐后性能如何退化

为分离各模块贡献，论文在平均编辑指标上依次去掉 FOA 说明预训练、整个混合专家、仅任务专家与空间偏好优化。本表取自原文完整 Table 3 的 5 行 9 列，含 4 种变体与 FD 、 FAD 、 KL 、 LSD 、 CLAP 、 GCC 、 CRW 与 FSAD 共 8 个指标。阅读时以变体间相对排序为主，完整模型数值见主结果，不在此表内直接比最优。

| Variation | FD↓ | FAD↓ | KL↓ | LSD↓ | CLAP↑ | GCC↓ | CRW↓ | FSAD↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w/o pretrain | 8.49 | 3.15 | 2.78 | 2.33 | 0.16 | 21.24 | 25.09 | 0.39 |
| w/o MoE | 6.84 | 2.72 | 2.34 | 1.66 | 0.21 | 14.05 | 19.51 | 0.29 |
| w/o task expert | 6.21 | 2.14 | 1.98 | 1.24 | 0.18 | 13.76 | 17.91 | 0.38 |
| w/o SPO | 5.94 | 1.82 | 1.85 | 1.10 | 0.21 | 15.45 | 19.89 | 0.32 |

在所展示的 4 种变体中，去掉预训练最差，FD 为 8.49 、 FAD 为 3.15 、 KL 为 2.78 、 LSD 为 2.33 、 CLAP 为 0.16 、 GCC 为 21.24 、 CRW 为 25.09 、 FSAD 为 0.39 ，说明文本到 FOA 初始化对生成与语言接地不可或缺。去掉整个混合专家后 FD 为 6.84 ，差于仅去掉任务专家的 6.21 ，表明帧层路由对局部时域适配仍有增益，而任务专家提供互补的指令层特化。去掉偏好优化后 FD 为 5.94 ，为变体中最低但仍差于主结果完整模型，空间误差 GCC 为 15.45 与 CRW 为 19.89 同样高于完整模型，CLAP 上去掉混合专家仍保持 0.21 ，提示该相似度对专家结构相对不敏感。

为验证一次建模对复合编辑的意义，论文在各含 100 个样本的 2 操作、3 操作与 4 操作复合子集上对比单阶段与多阶段执行。多阶段把复合指令拆为序列逐步编辑，单阶段直接预测最终场景。本表取自原文完整 Table 4 的 5 行 10 列，含速度与 8 个客观指标及 CLAP ，覆盖 SmartDJ 与本方法的 2 种执行方式。

| Method | Speed (s)↓ | FD↓ | FAD↓ | KL↓ | LSD↓ | CLAP↑ | GCC↓ | CRW↓ | FSAD↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SmartDJ multi-stage | 10.73 | 9.88 | 3.12 | 2.82 | 2.99 | 0.17 | 27.99 | 47.99 | 0.44 |
| SmartDJ one-stage | 4.23 | 8.47 | 2.87 | 2.69 | 2.56 | 0.17 | 20.32 | 33.07 | 0.32 |
| Ours multi-stage | 3.96 | 7.16 | 1.67 | 1.36 | 1.82 | 0.23 | 19.45 | 22.29 | 0.37 |
| Ours one-stage | 1.17 | 5.47 | 1.16 | 1.67 | 1.07 | 0.21 | 12.39 | 18.80 | 0.31 |

本方法单阶段 FD 从 7.16 降至 5.47 ，FAD 从 1.67 降至 1.16 ，LSD 从 1.82 降至 1.07 ，GCC 从 19.45 降至 12.39 ，CRW 从 22.29 降至 18.80 ，FSAD 从 0.37 降至 0.31 ，耗时从 3.96 s 降至 1.17 s ，SmartDJ 由多阶段到单阶段同样改善且耗时从 10.73 s 降至 4.23 s ，说明重复编辑中间输出易累积重建与空间误差。但 KL 上本方法多阶段为 1.36 ，优于单阶段的 1.67 ，CLAP 上多阶段为 0.23 ，优于单阶段的 0.21 ，表明一次建模的主要优势在整体重建与空间一致，而非均匀提升每个语义指标，该未胜出项在原文中亦有说明。

### 仿真监督与短场景假设限制了哪些部署前提

#### 仿真监督的边界与场景复杂度

成对监督完全来自可控房间仿真，能保证源目标精确对齐，却难以复现真实录音的话筒特性与背景噪声，真实 FOA 数据上的泛化尚未验证。仿真可指定方向、距离、运动轨迹与房间反射，方向覆盖前、后、左、右等 10 个方位，房间分为小、中、大与特大四档，特大视为开放空间，但仍属理想化建模。搬移声源稍远即可牵动能量、方向性、混响与掩蔽，未改声源仍需保持内容、轨迹与房间语境，这正是仿真难以完全替代真实采集的原因。

场景多为约 10 秒、含 2 个至 4 个事件的短片段，取自公开语音与音效语料并经房间仿真渲染，更长、事件更密、轨迹重叠与更开放指令下的长上下文建模仍需更丰富监督。训练为每个编辑生成 3 种同义指令以减少对固定句式的依赖，训练与测试不共用原始片段以防泄漏。口语化冗余或模糊指令仅测 50 条，指令遵循 44%，源保留 76%，随复杂度上升本方法对 SmartDJ 的平均偏好为 62% 且优势扩大，但样本量小且无置信区间，不宜外推为一般口语稳健性。

#### 复现条件与适用建议

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文提到演示页与代码仓库地址，但本次未获得可确认可达的作者公开资源，因此不能确认已公开。训练硬件型号数量、步数耗时与优化器细节原文未披露，附录仅补路由损失与引导尺度选择，结果来自单次训练，权重与一键运行状态不明，复现时应以原文数值为准并自备仿真流程。

分阶段训练先用场景级 FOA 与说明对学习文本到 FOA 生成与语言对齐，再在单操作编辑上学习原子能力，最后加入多操作联合训练并直接监督最终目标场景，避免把复合编辑拆成多步依次执行。空间偏好对齐为每类编辑构造易错负例，错误编辑与无操作按 2 比 1 混合，正负样本共用同一噪声与时间步以聚焦编辑本身差异，并保留正样本监督与路由正则，迫使模型区分正确目标与复制源或改错对象。混合专家以指令级任务专家兼顾复合指令的任务组合，以帧级路由专家兼顾局部编辑区域，以空专家输出零张量放行未改区域，推理采用阶梯引导，先锚定源场景再施加指令残差，源分支与指令分支尺度均取 3.0，训练时以 10% 概率丢弃源与文本条件以支持 3 分支引导，人工由 3 人成对比较音频质量与指令贴合。

若任务需在已有三维场景中一次改动事件、方位、轨迹或房间印象并保留其余内容，该一次直接生成目标场景的思路值得考虑，立体声部署需经固定解码器转换，源分支与指令分支引导尺度可从 3.0 与 3.0 起调。有试听时建议对照基线仔细辨别未改事件是否走音、方位是否跳变，不虚构听感。数据含人声，未来涉及真实录音应注意知情同意、隐私与许可，仿真构造已减少私密采集需求，本工作仅为学术研究而非线上产品。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：FOA 4 通道声场格式单样本约 10 秒隐变量维度为 128 源隐变量与噪声隐变量沿特征维拼接采样率帧长步长码率与前瞻延迟原文未披露推理单样本耗时为 1.17 s 无 RTF 与显存数据
- **训练与评测数据**：训练监督由开源语音与音效库经可控房间仿真合成来源含 AudioCaps FSDKaggle2019 PicoAudio LibriSpeech 与 Spatial LibriSpeech 每例含 2 个至 4 个事件并渲染源目标 FOA 波形三元组覆盖 14 类单操作与复合任务共约 1,701 k 条指令经 Gemini 2.5 Pro 改写为 3 种表述训练与测试无原始片段重叠真实录音 FOA 未用于训练
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练步数耗时仅说明结果来自单次训练运行并在对应评测样本上取平均推理速度在主结果中以秒为单位报告
- **核心超参数与配置**：扩散 Transformer 主干配合条件流匹配目标混合专家替换每层前馈并采用累积概率阈值选择专家子集空专家输出零张量正则含负载均衡稳定损失与空路由损失条件丢弃概率为 10% 源分支与指令分支引导尺度均为 3.0 偏好数据中错误编辑与无操作按 2 比 1 混合正负样本共享噪声与时间步
- **推理速度与部署开销**：单样本编辑平均耗时为 1.17 s 快于对比的立体声编辑基线复合样本中单阶段耗时为 1.17 s 而多阶段耗时为 3.96 s 原文未披露 RTF 吞吐与显存占用解码前需经固定 FOA 到立体声转换以统一评测
- **开源产物与协议状态**：原文称演示位于 swanaigc 仓库路径且代码位于 MM-Speech 组织仓库但本次收到的资源核验清单为 NONE 未发现可验证可达的作者资源因此不能确认代码权重数据已公开权重下载与直接运行状态原文未披露
- **附录与补充材料要点**：附录给出 10 种方向与 4 种房间尺寸定义单操作含义与负样本构造混合专家负载均衡与空路由损失细节引导尺度人工试听选择口语化指令与复杂度分层评估及听测指导语伦理说明强调仿真数据与学术研究定位

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.7/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.962`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.962/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.962.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.962`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全部8项客观指标超越所测基线，FD从8.47降至5.47，角度运动GCC从23.25降至1.15且单样本耗时从4.23s降至1.17s。

- 核心优势：以条件流匹配形式化单阶段源到目标变换，并给出SE-MoE双层top-p路由与SPO偏好对齐的完整损失公式。

- 核心优势：提供预训练、完整MoE、任务专家与SPO的直接消融及单阶段对比多阶段的受控对照，并如实保留FSAD与KL非一致证据。

- 主要短板：人工评测仅3位组内志愿研究生无报酬，未报告一致性与统计检验且CFG尺度选择仅40个样本人工判断。

- 主要短板：附录C.2将方法误写作SPATIALEDIT与正文SWANWEAVE不一致，存在明显的口径矛盾影响可读性。

- 主要短板：缺学习率、优化器、批量、步数、模型规模与数据总量，关键训练与数据配置缺失较多影响复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
