---
title: "VIOLET: High-Fidelity Violin Synthesis with Techniques and Dynamics"
date: 2026-12-15
draft: false
description: "小提琴需连续控制音高与音色，VIOLET 以微调编解码器加整流流扩散融合三路帧级条件，在合成测试上实现力度强相关与接近商用虚拟乐器的听感，代价是重叠分窗与多分支引导的计算开销。"
tags: ["数据集", "扩散模型", "流匹配", "音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "演奏法与力度双控的高保真小提琴合成"
paper_digest_original_title: "VIOLET: High-Fidelity Violin Synthesis with Techniques and Dynamics"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-74"
paper_digest_workbench_source_sha256: "6f072e4f2b2f88551ae6c54ff1fc853faeda31ea7969e36dbbddd874619bcfdf"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_74.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1LLO926rRrLCzW0NI8kU8VfzqSgxM03s2&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "小提琴需连续控制音高与音色，VIOLET 以微调编解码器加整流流扩散融合三路帧级条件，在合成测试上实现力度强相关与接近商用虚拟乐器的听感，代价是重叠分窗与多分支引导的计算开销。"
paper_digest_reader_sections: [{"heading":"连奏乐器为何难以只用音符起始建模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段潜变量扩散如何组织合成流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音符、演奏法与力度如何对齐为帧级条件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"整流流训练目标与组合式引导推理如何衔接","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"客观对齐与主观听感如何共同指向可控性收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成质量边界与未验证的真实部署条件","index":6,"kind":"limitation","roleLabel":"适用边界"},{"heading":"工程选型与复现前提如何权衡","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Rochester, USA"],"name":"Baotong Tian"},{"affiliations":["University of Rochester, USA"],"name":"Cynthia Lu"},{"affiliations":["Sony Computer Science Laboratories, Tokyo, Japan"],"name":"Vincent K.M. Cheung"},{"affiliations":["National Taiwan University, Taiwan"],"name":"Ting-Kang Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jonathan Churchill"},{"affiliations":["University of Rochester, USA"],"name":"Zhiyao Duan"}]
paper_digest_abstract_sha256: "9a9cdd0e048f9ef14633126b340e2d5d58cc0a70e0e30bc288f5b2eb184abc02"
paper_digest_sidecars: {"citation.bib":{"sha256":"b8a9b802e13672fe4fb4c8f7fd69096e21a4a6e2ded5c0fcc9c59b98e7a84c94","url":"/audio-research-portal/client/papers/2026-12-15/conference-ec27469f1c808f2324b3a089/citation.bib"},"citation.json":{"sha256":"48ff56101d03bc8f0978fed7ae7ef61d49805eab94d16548abf15f9df570415f","url":"/audio-research-portal/client/papers/2026-12-15/conference-ec27469f1c808f2324b3a089/citation.json"},"citation.ris":{"sha256":"022b0048211eac9df542e6def0b8633904ba13d2b2a1fc879802ad0572092fc6","url":"/audio-research-portal/client/papers/2026-12-15/conference-ec27469f1c808f2324b3a089/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c4217e34cf2312fefceca41cd400870d3b00fddede5de299ccb968430acbec40","url":"/audio-research-portal/client/papers/2026-12-15/conference-ec27469f1c808f2324b3a089/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-74"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_74.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1LLO926rRrLCzW0NI8kU8VfzqSgxM03s2&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c72ba64f944a439414ba5a61a438f8e85032cf4934cd07b2f586a0cc4515330b"
paper_digest_api_reader_plan_sha256: "b53ec1e6fd5f3cfd14510baae735a885e270ccb45cb73163c022282e35649697"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d45d36f0b57c9ff541081db9f82f4671c87d238eb600f875205056d1d1945a5a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f9d46acbe7eccd78d3da1e64a095055992bda421f7f0b892a51eda13074db130"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2fe8640ab04bcd347a0cc43643a4427f25890e4bca9aeda40b3c622d94aac951"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b3669f4d4b288e0fd05c3a1c6afd4f158903b2d034bbbb4f984351c244e5334f"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 演奏法与力度双控的高保真小提琴合成

> 英文题目：*VIOLET: High-Fidelity Violin Synthesis with Techniques and Dynamics*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-74`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_74.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1LLO926rRrLCzW0NI8kU8VfzqSgxM03s2&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Baotong Tian：University of Rochester, USA
- Cynthia Lu：University of Rochester, USA
- Vincent K.M. Cheung：Sony Computer Science Laboratories, Tokyo, Japan
- Ting-Kang Wang：National Taiwan University, Taiwan
- Jonathan Churchill：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyao Duan：University of Rochester, USA

## 📌 核心摘要

**问题与瓶颈：** 小提琴合成的输入是 MIDI 音符、演奏技法与连续力度曲线，输出是 48 kHz 高保真音频。与主要在音符起始时刻决定表现的钢琴不同，弓弦乐器在音符持续时间内连续塑造音高、振幅、频谱与包络，且多种技法强烈改变发音与音色。当前制作仍依赖采样库与虚拟乐器（Virtual Instrument，VI），需要密集键位切换与控制曲线并以拼接插值近似技法过渡，存储大且编程繁琐，快速变化的表情参数易产生可闻不连续。已有神经方法集中于钢琴，最接近的小提琴基线 ViolinDiff 采用两阶段弯音预测再合成梅尔频谱，质量低于采样库且缺乏对技法与力度的显式细粒度控制。

**核心思路与方法架构：** 与最接近基线的实质增量是保留符号到音频的生成目标，改用隐空间扩散 Transformer（Diffusion Transformer，DiT，作用是在隐序列上建模长时依赖的去噪骨干）加整流流（rectified flow，作用是以直线插值路径学习连续速度场以适配连续声学）替代两阶段弯音路线，并新增时间对齐的局部条件注入。48 kHz 单声道波形先由描述符音频编解码器变分自编码器（Descript Audio Codec VAE，DACVAE，作用是将波形压缩为紧凑隐表示以降低长序列成本）的编码器映射为 25 Hz 隐序列，即每 40 ms 一帧，解码器再将生成隐序列还原为 48 kHz 音频。三路控制与音频时间对齐，MIDI 为从 G3 到 A7 的二值钢琴卷帘，12 种技法组成同持续时间的技法卷帘，力度取连续控制器 1（Continuous Controller 1，CC1，作用是承载随时间变化的力度信息）的 0 到 127 取值归一化到 [0, 1] 后零阶保持插值为分段常数曲线。MIDI 经一维因果卷积下采样到隐帧率，技法直接下采样，力度经线性层投影，得到形状均为 T × D 的控制嵌入，再经自适应层归一化（Adaptive Layer Normalization，AdaLN，作用是按条件逐帧预测缩放平移与门控以调制 Transformer 计算）与全局扩散步嵌入相加后注入，第一阶段微调后的编解码器在第二阶段冻结，推理以 50% 重叠分窗独立去噪后用 Hann 窗交叠相加，当前为离线渲染。

**关键实验与核心代价：** 在 CSV-TD 测试集上，感知分布匹配指标弗雷歇音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）上 VIOLET 完整版为 0.513，低于 ViolinDiff 的 0.668，接近虚拟乐器参考的 0.428。力度可控性以合成音频均方根值（Root Mean Square，RMS，单位 dB）与输入力度均值的 Spearman 等级相关 ρ（越高越好 ↑）衡量，VIOLET 完整版为 0.631，而去除条件的消融版 VIOLET（w/o Cond）仅为 0.025，表明力度变化由显式条件驱动。MIDI 跟随性以 50 ms 容差起始音高 F1（越高越好 ↑）衡量，VIOLET 完整版为 0.821，高于 ViolinDiff 的 0.793，低于虚拟乐器参考的 0.884。人工主观评价由 15 名职业乐手或高度熟悉小提琴技法者完成 1 到 5 分 Likert 评分（越高越好 ↑），未使用神经代理指标，多技法段落中 VIOLET 在技法清晰度与音频质量上均高于 ViolinDiff，配对符号检验均为 p < 0.001，而与虚拟乐器差异不显著，对应 p = 0.152、p = 0.134 与 p = 0.053。最显著代价是采样与训练开销，推理在 1 张 A100 GPU 上以 30 步 Euler 采样生成 10 s 音频需 2.3 s，即实时因子（Real-Time Factor，RTF，越低越好 ↓）为 0.23，训练在 2 张 A100 GPU 上以批量 32 累积 4 批共 100000 步耗时约 4 天，论文脚注声明代码、试听页与数据集在 GitHub 链接可获取，本分析未验证可达性。

**适用边界与深读导览：** 结论成立前提是 CSV-TD 合成测试与 7 种常见技法子集，作者明确提醒合成测试偏向合成训练模型，且真实语料规模有限、技法分配按时长启发式给出而非音乐化设计，因此基本渲染正确性之外的自然度与真实演奏泛化证据仍弱。长时多技法过渡稳定性接近虚拟乐器，但单技法音频质量与力度跟随仍逊于虚拟乐器，短促发音中 spiccato 易与 staccato 混淆，部署仍为离线分窗而非实测实时系统。有试听意向的读者可按论文声明的 GitHub 页对照试听现象与基线差异，深读时值得重点核查局部 AdaLN 相加与组合无分类器引导如何分离技法与力度各自的贡献，以及合成数据主导训练在真实录音参考下的分布距离是否依然成立。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 连奏乐器为何难以只用音符起始建模

#### 起始决定与持续调制的分界

钢琴的表现力多可由音符起始时刻的时值、力度与踏板决定，基于事件的建模足以覆盖主要变化。小提琴属于拉弦乐器，每一音符的音高、振幅、频谱内容与时间包络在整个持续时间内持续受运弓能量调制，而非仅由起始时刻决定。同时，丰富的演奏法会强烈改变发音与音色，合成必须同时控制连续变化的力度与按音符标注的演奏法。

专业制作至今仍高度依赖采样库与虚拟乐器。这类系统把精细录制的采样映射到密集的键位切换与控制曲线，靠拼接与插值近似不同演奏法之间的过渡，由此带来大容量存储开销与繁重的人工编程。当表情参数快速变化时，拼接还会引入可闻的不连续，需要大量后期处理，尤其对持续受控的乐器更为明显。学术上常把该路线形式化为拼接合成，即算法化选择、拼接与平滑录制素材以合成新曲目，而商用虚拟乐器已成为行业音质标准，但建库昂贵耗时，难以扩展到多样音色与演奏法。

#### 从事件建模到连续控制的转向

神经乐器合成的进展长期集中于钢琴，得益于 MAESTRO 与 ATEPP 等大规模乐谱、MIDI 与音频配对数据，以及面向起始的卷积、变换器与神经编解码语言模型。相关路线还包括基于卷积与变换器的乐谱到音频模型、基于可微数字信号处理的合成与状态空间模型。对拉弦乐器而言，仅面向事件的渲染并不充分，因为听感真实感还取决于连续演变的弓弦能量。

早期抽象数字声音合成重视计算效率与直观频谱控制，但缺乏声学真实感，物理建模追求波导、质量交互与模态仿真的结构保真，但参数难以调到高度真实的演奏细节。ViolinDiff 曾以两阶段扩散先预测弯音轮廓再合成梅尔频谱，证明显式基频建模有助于表现力，但音频质量仍不及采样库，且缺乏对演奏法与力度的细粒度显式控制。跨领域进展表明，离散属性与连续时序控制结合对富有表现力的音频生成有效，歌声合成按音素分辨率以显式技法标签引导声学生成，语音合成可独立控制音色、内容与风格，并可控建模副语言线索与时序韵律变化。

VIOLET 把任务定义为由 3 路时间对齐的局部条件生成高保真音频。输入为 MIDI 音符、二值钢琴卷帘表示的音高，音高范围为 G3 到 A7，按音符标注的 12 种演奏法与 MIDI 音符在时间上对齐且时长一致，以及由 CC1 经归一与零阶保持得到的连续力度曲线。CC1 原为 0 到 127 的离散事件，归一到 0 到 1 后将每一离散值延续至下一事件，构成按帧对齐的分段恒定曲线。

输出经解码器还原为 48 kHz 单声道音频，潜变量帧率为 25 Hz，即每 40 ms 一帧。目标是在保持音高与时值准确跟随的同时，实现高演奏法依从与良好的力度控制，并以此逼近顶级商用虚拟乐器的清晰度、自然度与力度跟随。

### 两阶段潜变量扩散如何组织合成流程

VIOLET 包含两个阶段。第一阶段把描述音频编解码器的 DACVAE 在小提琴录音上微调解码器，编码器把小提琴音频映射为紧凑潜变量，解码器把生成潜变量还原为 48 kHz 波形，潜变量帧率为 25 Hz，即每 40 ms 一帧。第二阶段在潜空间训练基于变换器的扩散模型，由 MIDI 音符、演奏法与连续力度 3 路嵌入经自适应层归一化注入每一块变换器，以逐帧调制生成过程。

为一次看清 3 路条件如何汇入生成，请对照右上三块输入与中部时间分支。右上分别为浅蓝块的 MIDI 钢琴卷帘、带图例的演奏法钢琴卷帘与波浪形力度曲线，中部分别经各自嵌入器与多层感知机得到对应嵌入，再与时间步嵌入相加后以自适应层归一化方式注入下方三个紫色变换器块。左上火焰标记表示微调更新，右下雪花标记表示冻结。

[![原论文 Figure 1：Overall pipeline of the VIOLET framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/73fcb9dc9867/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/73fcb9dc9867/figure-1.png)

*论文图 1：两阶段合成流程：左上微调编解码器压缩波形，右上三路条件分别嵌入，下方变换器经自适应归一化融合后生成波形（原论文 Figure 1）。*

该流程把压缩与生成解耦。左上阶段编码器与解码器共同参与重建训练，目标改善小提琴高频重建，特别是揉弦音符的谐波起伏。下方阶段从加噪潜变量出发，经多个变换器块得到预测潜变量，再经冻结的解码器生成波形。3 路控制嵌入与扩散步嵌入相加后同时作用于每一块，使每一潜变量帧都受到音符、演奏法与力度的联合调制。

相对 ViolinDiff，VIOLET 保留了显式控制表现力的思路，但以潜变量整流流扩散替换了弯音加频谱的两阶段，并新增 12 通道演奏法卷帘与连续力度曲线的局部条件。信号规格上统一为 48 kHz，潜变量帧率 25 Hz，每次生成 10 s 音频片段，音高范围覆盖小提琴可演奏的 G3 至 A7。MIDI 嵌入采用一维因果卷积下采样，为未来实时使用保留因果结构，演奏法直接下采样，力度经线性层投影，三者统一为相同帧率与维度。

### 音符、演奏法与力度如何对齐为帧级条件

3 路条件均为与输出时间对齐的局部信号，而非全局属性。记 MIDI 卷帘为 \(R\)，演奏法卷帘为 \(R_{tech}\)，3 路嵌入为 \(h_{midi}\)、\(h_{tech}\) 与 \(h_{dyn}\)。MIDI 条件为二值钢琴卷帘，行数为 G3 至 A7 半音数，列数为时间帧数。演奏法条件为 12 行的二值钢琴卷帘，与 MIDI 在时间上对齐，每行对应一种按音符标注的演奏法，持续时间与对应 MIDI 音符一致。

力度条件取自 MIDI 文件的 CC1 离散事件，取值在 0 至 127 之间，经最小最大归一到 0 至 1，并以零阶保持插值扩展至下一事件，构成逐段恒定的帧对齐力度曲线。三个嵌入器把不同分辨率的输入统一到潜变量帧率。MIDI 嵌入器以一维因果卷积在时间上降采样，演奏法嵌入器直接降采样至同一帧率，力度嵌入器以线性层投影曲线。

得到的 3 路嵌入均为 \(T\) 行 \(D\) 列，其中 \(T\) 为潜变量序列长度，\(D\) 为模型隐维度 768。这种共享表示使每一潜变量帧都能获得来自音符、演奏法与力度的调制参数。全局参数来自扩散步嵌入，3 路局部参数来自各自嵌入的感知机头，最终相加得到每帧参数，避免把不同控制混为单一向量。

【教学例子】以 1 s 的 48 kHz 输入为例追踪张量流。1 s 波形经编码器得到 25 帧潜变量，因为帧率为 25 Hz。同一 1 s 内的 MIDI 钢琴卷帘经因果卷积降采样到 25 帧，12 通道的演奏法卷帘同样降采样到 25 帧，力度曲线经线性投影到 25 帧。3 路嵌入形状均为 25 行 768 列，与扩散步嵌入相加后注入变换器。变换器输出 25 帧预测潜变量，再经冻结解码器还原为 1 s 的 48 kHz 波形。原文未披露 MIDI 原始帧率与潜变量通道数，此处不补数值。

### 整流流训练目标与组合式引导推理如何衔接

#### 条件嵌入与自适应归一化注入

训练采用整流流目标。记干净潜变量为 \(z_{0}\)，高斯噪声为 \(z_{1}\)，组合条件为 \(c\)，采样流时间 \(t\) 在 0 到 1 之间，线性插值得到中间状态，路径速度恒为噪声减去干净潜变量。模型预测该速度，损失为预测与真实速度差的平方期望。训练时间方向为由干净向噪声插值，而推理为由噪声经离散步反向积分至干净，两者方向相反，不可混淆。

3 路条件经各自嵌入器映射为潜变量序列后送入扩散变换器。MIDI 嵌入器以一维因果卷积把音符钢琴卷帘在时间上降采样至潜变量帧率，因果设计为未来实时使用保留可能。演奏法嵌入器把演奏法钢琴卷帘直接降采样至同一帧率，力度嵌入器以线性层投影力度曲线。所得 3 路控制嵌入与时间嵌入相加后注入，共享形状使每一路在每一潜变量帧都提供调制参数，而非检索增强，本系统无检索模块，融合专指相加后的注入。

调制采用自适应层归一化设计。全局调制参数来自扩散步嵌入，局部调制参数来自 3 路控制嵌入经各自多层感知机分支计算，两者均为同维向量，相加得到最终调制参数。以第 \(l\) 个块多头自注意力模块的偏置为例，其值为全局项与 3 路局部项之和，缩放、偏置与门控的计算方式相同。缩放与偏置决定归一化时的放缩与平移，门控在残差相加前放缩模块输出的贡献。多头自注意力与前馈网络各需六组按帧参数，所有调制头输出层按自适应归一化零初始化实践置零。

#### 分阶段冻结与分窗推理

参数冻结边界清晰。第一阶段仅微调 DACVAE 解码器以改善小提琴高频重建，特别是颤音音符谐波起伏的还原，完成后编解码器整体冻结，编码器为扩散训练提供潜变量，解码器负责波形还原。第二阶段只训练扩散变换器，骨干为 12 个块、12 个注意力头、768 维隐维度的基础扩散变换器，每次生成 10 s 音频段，并对每头一半维度施加旋转位置嵌入，在每个块内使用门控多层感知机。为实现组合式无分类器引导，训练时随机以可学习空嵌入替换每一模态，使模型能估计不同条件子集下的速度场。

课程学习先强调合成数据，采样比为 CSV-TD 比 MOSA_VPT 比 MOSA 比 MUSC 为 60 比 20 比 10 比 10，再提高真实录音比例至 40 比 10 比 25 比 25，以改善自然过渡、整体保真与表现力，共训练 100,000 步，在 2 块 A100 上以 32 批量并经 4 批梯度累积完成，耗时约 4 天。

推理从高斯噪声出发，以 30 步欧拉采样积分至干净潜变量。组合式引导在每一步评估同一网络的 3 种嵌套条件：仅含 MIDI、MIDI 加演奏法，以及全部控制，引导速度为 MIDI 分支加上演奏法方向与力度方向的加权增量，其中两项权重均为 1，MIDI 在全部分支保持激活，力度被建模为依赖于演奏法，因为两者共同描述小提琴演奏的声学特征，且力度在不同演奏法下表达不同。超出固定 10 s 上下文时，按 50% 重叠划分窗口并对齐各自条件切片独立去噪，所得波形以汉宁窗在时域叠加，保证段间平滑过渡。部署代价上，在 1 块 A100 上生成 10 s 音频需 2.3 s，即实时率为 0.23，50% 重叠与每步三次前向评估会增加长曲合成的计算量，这是为保证演奏法切换平滑与力度跟随所付出的代价。

### 客观对齐与主观听感如何共同指向可控性收益

#### 客观分布与对齐协议

评测先讲公平性前提。客观评测使用 CSV-TD 测试集，聚焦 7 种常见演奏法：泛音、拨弦、连弓连奏、跳弓、断奏、大二度颤音与小二度颤音。指标方向为 FAD（↓）、起始音高 F1（↑）、起始偏差（↓）与力度相关系数（↑）。时值补偿对虚拟乐器与 VIOLET 各变体按演奏法整体后移，短发音含拨弦、断奏与跳弓后移 30 ms，长发音含连弓连奏、泛音与颤音后移 100 ms，而 ViolinDiff 保持原始 MIDI 时值不变。FAD 以 L-CLAP 音乐模型提取嵌入，ViolinDiff 先上采样至 48 kHz，参考集约 34 h，来自 MOSA 与 MUSC 各约 17 h。

MIDI 跟随以 VioPTT 转录合成音频，再以 mir_eval 在 50 ms 与 100 ms 容限下报告起始音高 F1，颤音因装饰性重发音会被检出多个起始而被排除。起始偏差为匹配对的平均绝对起始误差。力度以每音符或每 1 s 分段的均方根分贝值与平均力度值的斯皮尔曼等级相关衡量，对长于 1 s 且内部归一力度极差大于 0.1 的音符切分为 1 s 段，每个文件先计算再在测试集上平均，属于按文件宏平均，而非把全部音符全局合并。

下表为客观主结果，列为 FAD（↓）与 50 ms、100 ms 起始音高 F1（↑）及对应起始偏差（↓）与力度相关系数（↑），行覆盖 ViolinDiff、VIOLET 去条件变体、仅合成训练变体、完整版与 VI 参考。数值方向已在表头标明，偏差单位为 ms，相关系数无量纲，容限变化时的相对排序需结合时值补偿理解。

| FAD | Onset–Pitch F1 | Onset Dev. | Dyn. ρ |
| --- | --- | --- | --- |
| System |  |  |  |
| (↓) | 50 / 100 ms (↑) | 50 / 100 ms (↓) | (↑) |

FAD 越低越接近真实小提琴分布，VI 参考为 0.428，VIOLET 完整版为 0.513，仅合成训练变体为 0.510，去条件变体为 0.526，ViolinDiff 为 0.668，可见 VIOLET 明显优于 ViolinDiff。起始音高 F1 越高越好，50 ms 容限下完整版为 0.821，高于仅合成训练变体的 0.797、ViolinDiff 的 0.793 与去条件变体的 0.722，为神经系统中最好。100 ms 容限下完整版为 0.879，去条件变体为 0.894，反超完整版，VI 参考为 0.925 仍居首，说明宽容限下时值补偿与转录误差的影响发生变化。

起始偏差越低越好，单位为 ms。50 ms 容限下完整版为 14.9 ms，仅合成训练变体为 14.9 ms，VI 参考为 14.7 ms，三者接近，去条件变体为 14.1 ms 略低，ViolinDiff 为 17.8 ms 明显偏大。100 ms 容限下完整版为 18.6 ms，仅合成训练变体为 18.0 ms，VI 参考为 17.1 ms，仍保持接近。力度相关越高越好，去条件变体仅为 0.025，ViolinDiff 仅为 0.036，几乎无对应，而仅合成训练变体达 0.620，完整版达 0.631，VI 参考达 0.671，证明显式力度条件真正塑造了连续响度，而非仅改善音色。

#### 听感辨识与力度跟随

主观评测分单技术与多技术两组。单技术从初级至中级练习曲与曲目选出每种演奏法两个约 10 s 片段，共 14 个片段，对比完整版与 VI 参考，不含 ViolinDiff。听众从候选表辨识演奏法，并以 1 至 5 分评价演奏法清晰度、自然度、音频质量与力度匹配，力度匹配所用归一曲线为线性上升、线性下降、拱形先升后降与谷形先降后升 4 种。多技术用 3 个约 30 s 含多种演奏法的片段，力度来自谱面记号，对比完整版、VI 参考与 ViolinDiff。共 15 名听众参与，均自述为职业乐手或高度熟悉小提琴演奏法，全部渲染随机排序评价，显著性以配对符号检验报告。

下表为单技术辨识准确率，单位为 %，列为连弓连奏、泛音、颤音、拨弦、跳弓与断奏 6 种，行为 VIOLET 完整版与 VI 参考，其中大小颤音已合并为颤音一列。该表仅覆盖单技术片段，多技术段落的清晰度以后文评分为准，数值越高表示听众辨识越准。

| System | Slur Leg. | Harm. | Trill | Pizz. | Spicc. | Stacc. |
| --- | --- | --- | --- | --- | --- | --- |
| VIOLET (Full) | 100.0 | 100.0 | 100.0 | 92.9 | 80.0 | 95.7 |
| VI | 100.0 | 100.0 | 100.0 | 86.2 | 83.3 | 85.2 |

长音上两者均为 100.0，单位为 %，含连弓连奏、泛音与颤音，表明长音演奏法均被准确再现。短音上完整版在拨弦以 92.9 高于 VI 参考的 86.2，单位为 %，在断奏以 95.7 高于 85.2，单位为 %，在跳弓以 80.0 略低于 83.3，单位为 %，多数跳弓误判为断奏，两者同为短促发音易混淆。总体上条件策略有效再现了目标演奏法，但在跳弓的短促触弦细节上仍有差距。

平均分上，单技术组完整版与 VI 参考的演奏法清晰度差异 p = 0.051，自然度差异 p = 1.000，均达到或超过 4 分，可视为相当。音频质量差异 p < 0.05，力度匹配差异 p < 0.01，完整版略逊于 VI 参考，与客观 FAD 与力度相关的差距方向一致。多技术组完整版在演奏法清晰度与音频质量上均以 p < 0.001 显著高于 ViolinDiff，自然度差异 p = 0.122 未达显著。完整版与 VI 参考相比，清晰度 p = 0.152，自然度 p = 0.134，音频质量 p = 0.053，均未达显著，表明长段多演奏法切换的稳定性已接近 VI 参考。

综合看，最强收益在力度可控性与短音清晰度，FAD 为神经代理分布距离，非人工听感，单技术自然度人工评价与 FAD 趋势基本一致，但音频质量人工仍判 VI 参考占优，说明代理与人工不完全等同。人工听测仅 15 人，多技术仅 3 个片段，颤音被排除在客观对齐之外，未评测范围需在解读时保留。

### 合成质量边界与未验证的真实部署条件

首要边界来自测试集的合成属性。CSV-TD 测试集以 Joshua Bell Violin 渲染，含 686 对，总计 3.7 h，与训练同源。原文明确指出该评价偏向以合成数据为主的模型，仅能衡量基本渲染正确性，特别是对输入 MIDI 时值与音高的依从，而非自然度提升或向真实演奏泛化的强证据。真实小提琴语料规模有限且录音条件噪声较大，加入真实数据后 F1 与力度相关的提升尚不显著。

CSV-TD 的演奏法标注并非音乐性设计，而是按时值概率启发赋予，短音更可能标为拨弦、断奏或跳弓，长音更可能标为连奏、颤音或泛音，并以低于小提琴音域的键位切换写入。在全部训练数据中，仅 CSV-TD 训练集同时含演奏法与力度标注，共 6,108 对 35.4 h，MOSA_VPT 仅含 4 种演奏法监督，共 1,864 对 75.6 h，真实集则无对应标注。这些因素可解释当前局限，也指向高质量训练数据的建设方向。

与 ViolinDiff 的对比需加前提理解。ViolinDiff 不接受演奏法或力度控制，未在新数据上重训，且以 16 kHz 渲染再上采样至 48 kHz 参与 FAD 计算，多技术自然度差异未达显著，虽仍是神经小提琴合成的显著进展，但并非同条件严格对照。时值补偿对 VI 与 VIOLET 统一后移 30 ms 或 100 ms，对 ViolinDiff 保持原时值，若补偿策略改变，F1 与偏差的相对排序可能变化，不可脱离该前提引用数字。

部署条件多未验证。因果卷积仅为未来实时使用保留结构，并未实测流式延迟与缓存开销。长曲以 50% 重叠分窗独立去噪再以汉宁窗叠加，虽保证平滑，但未报告长时一致性与显存峰值。客观方差与置信区间未披露，主观仅 15 人，多技术仅 3 段，颤音被排除在对齐之外，真实独奏录音的扩展仍在未来工作之列。

### 工程选型与复现前提如何权衡

选型上，潜空间整流流契合小提琴连续演变的声学，30 步欧拉采样即可高质量生成，兼顾速度与保真。DACVAE 微调针对小提琴高频与揉弦谐波起伏，冻结后复用降低重复训练成本。3 路局部条件经各自嵌入统一到 25 Hz 帧率，再与扩散步嵌入相加注入每一块，使不同音符可独立控制演奏法，力度以连续曲线塑造响度，符合歌声与语音中离散属性加连续韵律控制有效的经验。

代价集中于训练与推理两端。训练分两阶段课程学习，共 100,000 步，在两块 A100 上约 4 天，批大小 32 并累积 4 批。推理每步需评估 3 种嵌套条件分支，30 步对应约 90 次网络前向，再乘以 50% 重叠窗口数，长曲成本显著高于单窗。实测在一块 A100 上 10 s 音频需 2.3 s，实时率为 0.23，短片段可快于实时，长段重叠会削弱该优势。

复现须严格对齐协议。数据采样比先为 60 比 20 比 10 比 10，再为 40 比 10 比 25 比 25，隐维度 768，12 块 12 头，半头旋转位置编码与门控多层感知机不可省略。评价链需复现 VioPTT 转录、mir_eval 容限、L-CLAP 的 FAD 参考集构成，以及 30 ms 与 100 ms 的时值后移，否则 F1 与偏差不可比。力度分段规则为长于 1 s 且极差大于 0.1 切分为 1 s 段，按文件平均，不可改为全局合并。

原文脚注标注了仓库地址，实际可用性需读者自行访问确认，此处不声称代码、权重或数据已公开可用。试听应以完整版对照 VI 参考与 ViolinDiff，重点辨识拨弦、跳弓与断奏的触弦差异及力度曲线的起伏跟随，不臆测未提供的听感。未来工作指向扩大在线独奏录音与基于音乐上下文自动选择演奏法，以减少对人工键位切换的依赖。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 采样，潜变量帧率 25 Hz，每 40 ms 一帧，每次生成 10 s 片段，长曲以 50% 重叠分窗并以汉宁窗叠加，音高范围 G3 至 A7，力度由 CC1 归一到 0 至 1 的逐段恒定曲线表示
- **训练与评测数据**：CSV-TD 训练集 6,108 对 35.4 h 与测试集 686 对 3.7 h 均为 48 kHz 立体声合成，含演奏法与力度标注，另用 MOSA_VPT 1,864 对 75.6 h，MOSA 真实小提琴 461 对 18.9 h 与 MUSC 939 对 30.9 h 参与训练
- **算力与训练耗时**：两块 A100 上训练 100,000 步约 4 天，批大小 32 并累积 4 批，推理在一块 A100 上生成 10 s 音频需 2.3 s
- **核心超参数与配置**：12 块 12 头隐维度 768，半头旋转位置编码与门控多层感知机，课程采样比先 60 比 20 比 10 比 10 后 40 比 10 比 25 比 25，推理 30 步欧拉采样且两项引导权重均为 1
- **推理速度与部署开销**：单窗 10 s 音频需 2.3 s，实时率为 0.23，每步评估 3 种条件分支，长曲 50% 重叠分窗独立去噪后叠加，计算量随窗数增长
- **开源产物与协议状态**：原文脚注标注了仓库地址，实际可用性需自行访问确认，此处不声称代码权重数据已公开可用
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VIOLET 完整版 FAD 为 0.513 低于 ViolinDiff 的 0.668，且 50 ms 起始音高 F1 为 0.821 高于 ViolinDiff 的 0.793，分布距离与跟随性双双占优。

- 核心优势：力度 Spearman 相关完整版为 0.631 而无条件消融版仅为 0.025，隔离证明显式力度条件驱动连续响度变化而非整体音色改善。

- 核心优势：多技法主观评价中技法清晰度与音频质量均显著高于 ViolinDiff 且配对符号检验均为 p<0.001，有 15 名专业听众与随机顺序支撑。

- 主要短板：起始评价对 VIOLET 与虚拟乐器用 30 ms 与 100 ms 技法相关时移补偿真值而对 ViolinDiff 保留原始 MIDI 时序，跨系统比较口径不完全一致。

- 主要短板：FAD 上合成训练版 0.510 优于完整版 0.513，100 ms F1 上无条件版 0.894 高于完整版 0.879，完整版并非全表最低或通吃故严禁称全面领先。

- 主要短板：测试集为合成因而偏向合成训练模型，真实语料规模有限且仅评 7 种常见技法少于训练 12 种，Trill 被排除在起始评价外，自然度泛化证据仍弱。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
