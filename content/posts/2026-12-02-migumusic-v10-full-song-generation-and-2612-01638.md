---
title: "MiguMusic V1.0: Full-Song Generation and Rearrangement via Dual-Codebook Modeling and Cascaded Acoustic Refinement"
date: 2026-12-02
draft: false
tags: [音乐生成, 音频编辑, 神经编解码与离散单元, 扩散模型]
categories: [论文速递]
description: "针对整首歌曲生成中标识难预测与重建保真难兼顾的问题，MiguMusic V1.0 用双目标双码本联合学习与延迟双头预测加两级扩散渲染实现完整歌曲生成与改编，在匹配容量下重建指标全面优于 MuCodec 且听测取得约 54.37% 决定性胜率，代价是双扩散级联成本与约 200,000 小时训练规模仍小一个量级。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01638"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双码本建模与级联精修如何支撑整首歌曲生成与改编"
paper_digest_original_title: "MiguMusic V1.0: Full-Song Generation and Rearrangement via Dual-Codebook Modeling and Cascaded Acoustic Refinement"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01638v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01638v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01638v1.pdf"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对整首歌曲生成中标识难预测与重建保真难兼顾的问题，MiguMusic V1.0 用双目标双码本联合学习与延迟双头预测加两级扩散渲染实现完整歌曲生成与改编，在匹配容量下重建指标全面优于 MuCodec 且听测取得约 54.37% 决定性胜率，代价是双扩散级联成本与约 200,000 小时训练规模仍小一个量级。"
paper_digest_reader_sections: [{"heading":"整首歌曲生成为何要在可预测性与保真度之间同时用力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"全曲生成与偏好后训练的整体流程如何闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双目标音乐标识器怎样在同一网格上分开语义与声学","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"延迟双头预测与两级扩散渲染如何衔接","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"整首奖励、离线偏好优化与改编工作台如何使用反馈","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"匹配容量下的重建增益与听测优势在何种前提下成立","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"标识可预测性提升多少，延迟双头的代价是什么","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"规模、后训练与连续生成的边界及复现核对","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zongcai Du"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guilin Deng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Siyu Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xin Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fubo Han"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhan Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Binzhe Fu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunhao Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Donglin Xie"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yan Lu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kaichang Cheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Linke Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Li Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qiang Fu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hong Zhu"}]
paper_digest_abstract_sha256: "bf03f631cdbb53b90069ead362032a2f7cc175aaf0620cda4eaa7247b40aad79"
paper_digest_sidecars: {"citation.bib":{"sha256":"e4adfb524ff4d67a3a7fc3cdb32cebe84e3d36ec3ae2ac8a471a963b6de2a7e2","url":"/audio-research-portal/client/papers/2026-12-02/2612-01638/citation.bib"},"citation.json":{"sha256":"e4ae3a125898275b4c597cb5c4c4d29e4f25491001349ee02dc7894137b782e3","url":"/audio-research-portal/client/papers/2026-12-02/2612-01638/citation.json"},"citation.ris":{"sha256":"8df93da2582724fa42e2f68a566bf3506fe994c64b9a75cc36e12a44d65cca1b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01638/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a6f39e0239ce6b268918496b5c024624a82e4d8ce0eb691b22fbd9f5004ba84b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01638/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "863419e04c5c328233336b371ca2828731ea944bddf4c322d2b5811b9aa5f00d"
paper_digest_api_reader_plan_sha256: "dd70179769e3d48924cadb93e5c348bfdecedae48625c788648ab2b286130c0a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "50c5dc1c8ed03ad5e0b29593678613f3816341a817eef5a04b589affe7c19cc5"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "948b122f57f7369544176cbc9e282d092b4a06c96a44041b3c8fb49688e5319c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d380930fb6f9129cf45504c6b26eda717be1756735f51392d3aa997d3aab32fe"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a15df5f4e6a06918358ff7a2aa1b5f993349abaf3ca5423a235d19090c9c0e69"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 双码本建模与级联精修如何支撑整首歌曲生成与改编

> 英文题目：*[MiguMusic V1.0: Full-Song Generation and Rearrangement via Dual-Codebook Modeling and Cascaded Acoustic Refinement](https://arxiv.org/abs/2612.01638v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Zongcai Du：机构信息未能在本次解析中与作者逐人可靠绑定
- Guilin Deng：机构信息未能在本次解析中与作者逐人可靠绑定
- Siyu Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xin Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Fubo Han：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhan Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Binzhe Fu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunhao Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Donglin Xie：机构信息未能在本次解析中与作者逐人可靠绑定
- Yan Lu：机构信息未能在本次解析中与作者逐人可靠绑定
- Kaichang Cheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Linke Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Li Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Qiang Fu：机构信息未能在本次解析中与作者逐人可靠绑定
- Hong Zhu：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 全曲生成以歌词与风格描述为输入，输出为数分钟 48 kHz 立体声音频，要求歌声与歌词对齐、段落间音乐发展连贯、混音稳定。现有路线中重建目标只衡量对输入音频的还原，不直接监督词元是否易于自回归预测。高度压缩的语义词元简化了预测，却把更多声学细节留给渲染器推断，长序列下交错建模又使每帧需要两个骨干位置。改编场景进一步要求在保留旋律与上下文的前提下修改桥段节奏等局部决策，仅靠整曲分数无法定位到段落、约束或渲染环节。

**核心思路与方法架构：** 与仅用重建目标学习词元的路线相比，本文增量是双码本联合表示加延迟双头预测加两级扩散精修，共享语义变分自编码器定义的连续潜空间。语义支路将立体声转 16 kHz 单声道，经冻结的 Qwen3-Omni 音频编码器映射到约 13 Hz 网格，声学支路经立体声语义变分自编码器编码后对齐到同一网格。编码器侧查询变换器以量化语义嵌入为条件融合声学特征再量化，另一查询变换器融合双码本嵌入用于重建，每码本含 24,576 条目且利用率逾 99%。音乐语言模型自 Qwen3-8B 初始化，在共享因果骨干上以一帧延迟并行预测下一语义词元与当前声学残差。渲染时双码本嵌入相加并插值到 25 Hz 潜网格，1B 参数 DiT1 从噪声经整流流重建连续立体声潜变量 z1，加固定噪声得初值后由 1B 参数 DiT2 在同一潜空间内向高质量目标精修音色、瞬态与空间细节，最后经同一解码器输出立体声。该设计以平方余弦正交惩罚解耦双流，以延迟保留同帧语义对声学的条件，以跨域加域内分工缓解预测与保真矛盾。

**关键实验与核心代价：** 在匹配 1B 渲染容量与训练数据的重建对比中，DoMT 条件 DiT1 的对数梅尔平均绝对误差（Log-Mel MAE，越低越好 ↓）从 MuCodec 基线的 4.258 dB 降至 3.796 dB，WavLM 余弦相似度（越高越好 ↑）从 0.57733 升至 0.61777，六项频谱与表征指标均优于基线。同一潜变量经 DiT2 精修后对数梅尔平均绝对误差进一步降至 3.400 dB，WavLM 余弦升至 0.64330，原文报告第二段降幅为 10.4%。词元可预测性上，交错预测时评估集困惑度（Perplexity，PPL，越低越好 ↓）从 25.15 降至 19.57，首位准确率（越高越好 ↑）从 27.96% 升至 31.62%。延迟双头将每帧骨干位置减半，准确率微升至 31.75%，困惑度回升至 19.84。人工成对听测中，复合奖励离线直接偏好优化以 274/57/230 胜/平/负取得 54.37% 决胜胜率，音乐工作流以 177/64/159 取得 52.68% 决胜胜率，人工为成对偏好而非平均意见分。外部盲听榜 AA-Music-Vocal v1.1 2026 年 12 月 1 日快照中本模型 1093 ± 19 分排名第五，低于第四名 Mureka V9.5 的 1106 ± 16 分，差距为 13 分且 95% 置信区间重叠。代价是两级扩散带来额外渲染计算，原文未披露实时率（Real-Time Factor，RTF，越低越好 ↓）或时延实测。

**适用边界与深读导览：** 结论依赖约 200,000 小时内部筛选音乐、高质量立体声参考与匹配容量的渲染对比，50 个提示的内部基准按首要流派分为 15 个风格族，多数为华语人声，低资源语言、长时结构外推与实时部署未经验证。在榜评测仅允许提示改写的工作流，完整诊断改写能力未在外部榜单体现。欲深究双码本正交与流匹配联合目标、延迟双头概率分解与两级流路径，可查阅下方方法概述与实验结果对公式与消融的展开。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整首歌曲生成为何要在可预测性与保真度之间同时用力

整首歌曲生成的输入是完整歌词与风格描述，输出是持续数分钟的立体声歌曲。系统需要让歌声与所给歌词在时间上对齐，让主歌、副歌与桥段连贯发展，并在全曲保持一致的立体声混音。原文用 50 个提示组成内部基准，按主要体裁分为 15 个风格家族，每个请求都附带完整分段歌词。这种长时任务把标识预测、声学渲染与人工评价连在一起，误差会在分钟尺度上累积。

#### 长时连贯与标识分工

标识器的两难在于重建目标只衡量对输入音频的保真，不直接监督标识是否容易被预测。紧凑语义标识简化了预测问题，却把更多声学细节留给渲染器推断。若码本过大或残差信息冗余，语言模型在数分钟序列上容易漂移。若过度压缩，则音色与混音细节丢失。为此原文提出双目标音乐标识器，在共享时间网格上学习语义流与声学残差流，并用正交约束鼓励两者互补。语义分支承载可预测的音乐内容，声学分支补充对齐的残差细节，两者在同一帧率下对齐，为并行预测与级联渲染提供共同基础。

在预测执行上，共享因果主干在每个位置同时给出两个预测，声学流延迟一帧，使当前帧语义标识进入上下文后再预测同帧声学残差。输入结合当前语义标识与前一帧声学标识，两个专用输出头分别负责下一语义标识与当前声学残差。序列结束时语义头给出音频结束符号，声学头给出最后有效残差后重新对齐。这种安排把每帧的主干位置压缩到约一个，避免交错序列所需的 2 倍位置，同时保留同帧语义对声学的依赖。

#### 渲染级联与评价改编衔接

渲染的两难在于离散标识到连续立体声潜在的跨域重建，以及同一潜在空间内的域内精修。首阶段重建需要实现标识编码的演奏内容，第二阶段需要在保持歌曲身份与时间对应的前提下改善音色、瞬态与空间细节。原文在第二阶段训练中模拟带宽受限、有损 MP3 编码与多通道压缩等退化，让精修模型接触多种首阶段伪影，以提升对首阶段质量波动的稳健性。推理时首阶段由噪声出发求解到重建潜在，第二阶段从加噪后的重建出发在同一潜在空间内继续精修，最后由同一解码器输出立体声。

评价与改编的两难在于整首分数只能排序候选，无法指出改哪里。一首歌可能符合风格与配器要求，却在终曲合唱逐字重复，而简报要求变奏。有针对性的修订需要把这一发现关联到终曲段落及其变奏要求，同时保留其余音乐计划。为此原文用五字段 SongSpec 记录创作约束及其适用段落，用需求台账连接用户简报、计划歌曲、渲染音频与每轮修改，并把依从性与音乐质量分开评估。依从性对照台账的作用域逐项核查，音乐质量沿用同一整首奖励排序候选，诊断结果再定位到歌词段落、字段或音频区间，触发局部更新或遮罩改写后重新渲染与复评。

### 全曲生成与偏好后训练的整体流程如何闭环

MiguMusic V1.0 对生成与改编复用同一套表示与渲染器。歌词与风格先进入延迟双头语言模型，并行输出语义与声学两路标识。两路标识经查表相加并插值后作为条件，由 DiT1 做跨域重建得到潜在 \(z_{1}\)。\(z_{1}\) 经加噪扰动后作为起点，由 DiT2 做域内精修得到潜在 \(z_{2}\)，再经 VAE 解码器输出立体声音频。下半虚线回路把音频级偏好转为标识级监督，用同提示标识对做离线直接偏好优化。

下面原图概括了上半生成主路径与下半偏好回路的连接方式。阅读时沿实线箭头看从歌词到立体声的前向方向，注意语义与声学两路在何处分叉又在何处汇入 DiT1，再看虚线如何从音频评分指回语言模型。颜色上淡紫为语义、淡绿为声学，虚实线区分生成与监督，便于对照后文模块。

![原论文 Figure 1：Full-song generation and preference post-training.](/audio-research-portal/images/papers/2612.01638/figure-1-c383256fa25e90a8.png)

*论文图 1：全曲生成与偏好后训练闭环：双路标识经两级扩散渲染为立体声，整首评分回授语言模型（原论文 Figure 1）。*

像素显示上栏从左到右依次为歌词与风格、延迟双头语言模型、分叉为淡紫语义标识与淡绿声学标识、汇入 DiT1 跨域重建、经 \(z_{1}\) 到 DiT2 域内精修、经 \(z_{2}\) 到 VAE 解码器输出立体声。下栏虚线从右到左依次为立体声音频、整首评分、同提示标识对、离线直接偏好优化，最终指回语言模型。实线表示生成前向，虚线表示监督回授，颜色区分两路标识来源。

教学例子：取 1 秒 48 kHz 立体声片段，语义分支先转 16 kHz 单声道，双码本共享约 13 Hz 网格对应约 13 帧，每帧包含一对语义与声学标识。VAE 潜在帧率为 25 Hz 对应 25 帧，条件序列经嵌入相加后插值到原生网格。推理时语言模型逐帧自回归，两头并行输出，级联扩散求解后解码。原文未披露分块流式方式、前瞻窗口、采样步数与延迟开销。

### 双目标音乐标识器怎样在同一网格上分开语义与声学

#### 单阶段联合学习的增量与信号规格

与最近既有思路相比，Qwen-Music 采用分阶段标识器设计，YuE2 经历基础预训练、因果适配与监督微调并在最后量化阶段引入语义码本。DoMT 改为单阶段联合学习两个码本，连续表示来自冻结 Qwen3-Omni 音频编码器与语义 VAE。每个码本包含 24,576 条目且利用率超过 99%。声学量化前用 Q-Former 融合语义特征，量化后用另一 Q-Former 融合两路量化嵌入。下图展示了双分支编码、码本融合与双代理监督的连接，阅读时沿箭头看主路径与汇合点。

[![原论文 Figure 2：DoMT, a dual-codebook codec with Q-Former fusion.](https://arxiv.org/html/2612.01638v1/MiguMusic-Codec-AR-Proxy.svg)](https://arxiv.org/html/2612.01638v1/MiguMusic-Codec-AR-Proxy.svg)

*论文图 2：双目标音乐标识器结构：双分支编码、Q-Former 融合与双代理监督塑造对齐标识（原论文 Figure 2）。*

像素显示上半分为音频编码器、码本融合与对齐、生成式训练代理三栏。左栏立体声音频分叉为上路 Qwen3-Omni 语义分支与下路语义 VAE 声学分支，语义特征箭头向下指入声学支的 Q-Former 融合，中栏对齐标识共享同一时间轴。下半左侧语义匹配损失与声学匹配损失各用独立解码器对比参考特征，右侧正交目标标注为 90 度。教学例子：1 秒 48 kHz 立体声经语义支得约 13 帧语义标识，声学支经编码投影对齐得 \(h_{a,i}\)，经融合得 \(r_{a}\) 并量化为 \(a_{i}\)，融合序列 \(u\) 映射回 VAE 网格再解码。

#### 联合目标直觉

编解码器总目标需要同时约束压缩、预测与重建。记 \(\lambda_{VQ}\)、\(\lambda_{AR}\)、\(\lambda_{FM}\) 与 \(\lambda_{\perp}\) 为各分项权重，\(\mathcal{L}_{VQ}\) 作用于两个码本，\(\mathcal{L}_{AR}\) 为交错下一标识损失，\(\mathcal{L}_{FM}\) 为面向连续 VAE 潜在的速度回归，\(\mathcal{L}_{aux}\) 包含两路特征匹配。代理语言模型由 Qwen3-0.6B 初始化，代理 DiT 含 0.2B 参数，两者只为塑造标识表示，正式生成另用独立模型。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{codec}}={} \displaystyle\lambda_{\mathrm{VQ}}\mathcal{L}_{\mathrm{VQ}}+\lambda_{\mathrm{AR}}\mathcal{L}_{\mathrm{AR}}+\lambda_{\mathrm{FM}}\mathcal{L}_{\mathrm{FM}} \\ \displaystyle+\lambda_{\perp}\mathcal{L}_{\perp}+\mathcal{L}_{\mathrm{aux}}, \end{aligned}\]

该加权和的直觉是让同一套离散表示同时好预测且好重建。交错预测迫使标识保留长时音乐结构，流匹配迫使融合表示能还原连续潜在，特征匹配分别守住语义与声学两端的参考。若 \(\lambda_{AR}\) 过大，标识易预测但声学细节不足，渲染器负担加重。若 \(\lambda_{FM}\) 过大，保真提升但序列难预测。输出融合序列 \(u\) 直接作为 DiT 条件，梯度经代理模型回传，辅助系数按经验规则设为共享参数上主目标梯度范数的约十分之一。

### 延迟双头预测与两级扩散渲染如何衔接

#### 延迟双头与自回归效率

语言模型在共享因果主干上用两个码本专用头并行预测。声学流延迟一帧，使预测当前帧声学残差时同帧语义标识已在上下文中。位置 \(i\) 的输入由当前语义标识与前一声学标识的嵌入平均构成，并除以根号 2 归一。延迟符号初始化声学输入，语义头输出音频结束符时声学头输出最后有效残差，随后 2 流重新对齐。训练用教师强制与交叉熵，每帧约占一个主干位置，而交错流需两个位置。

并行预测的计算目标是在给定主干状态 \(h_{i}\) 下同时给出下一语义标识 \(s_{i+1}\) 与当前声学残差 \(a_{i}\)。记 \(p_{\theta,s}\) 与 \(p_{\theta,a}\) 为两路专用头，\(p\) 为歌词与风格条件。下式把联合概率写成两头乘积，是理解延迟带来条件结构的关键。

\[\begin{aligned} \displaystyle p_{\theta}(s_{i+1},a_{i}\mid h_{i}) \\ \displaystyle=p_{\theta,s}(s_{i+1}\mid h_{i})\,p_{\theta,a}(a_{i}\mid h_{i}). \end{aligned}\]

乘积形式的直觉是两头共享同一上下文但分工不同，语义头决定骨架走向，声学头在已知同帧语义下补充细节。若去掉一帧延迟，声学头将看不到同帧语义，协同信息丢失。若两头完全独立不共享主干，长时一致性难以保持。输出的两标识组合成下一位置输入，梯度经两头交叉熵回传共享主干，实现一次前向完成两次预测。

#### 两级渲染与退化训练

DiT1 负责跨域重建，把离散标识内容搬运到连续立体声潜在。条件序列 \(c\) 经码本查表按帧相加并插值到语义 VAE 原生网格，模型学习从高斯噪声到潜在 \(z\) 的整流流。DiT2 负责域内精修，起点为首阶段重建经固定尺度噪声扰动后的 \(z_{init}\)，目标为原录音编码的高质量潜在 \(z_{HQ}\)。退化版本经 DoMT 编码与 DiT1 重建后与高质量目标配对。下式给出训练插值路径与目标速度。

\[\begin{aligned} \displaystyle x_{t} \displaystyle=(1-t)z_{\mathrm{HQ}}+tz_{\mathrm{init}}, \\ \displaystyle v^{\star} \displaystyle=z_{\mathrm{init}}-z_{\mathrm{HQ}}. \end{aligned}\]

该路径在同一潜在空间内从高质量端线性走向扰动重建端，目标速度为两端之差。直觉是让模型学会从各类首阶段伪影流向干净参考，同时保留歌曲身份与时间对应。若噪声尺度 \(\sigma\) 为零，模型只见固定首阶段输出，泛化有限。若 \(\sigma\) 过大，表演内容被淹没，精修偏离原演奏。推理时用同一固定尺度初始化并从 \(t=1\) 积分到 \(t=0\)，得到精修潜在 \(z_{2}\) 再经解码为立体声，改善音色、瞬态与空间细节。

### 整首奖励、离线偏好优化与改编工作台如何使用反馈

#### 标注与规划验证

音乐标注用 5 个字段描述风格情绪、节奏配器、演唱表演、曲式发展与录制制作，同一模式既用于语料分析，也用于 SongSpec 期望属性。训练用约 200,000 小时内部收集音乐，经清洗与质量过滤，标注由开放权重 Qwen3-Omni 生成。语义分支 Qwen3-Omni 音频编码器冻结，声学分支复用预训练语义 VAE 的编码器与解码器。工作台把简报解析为原子需求，每条记录原文跨度、主体、范围与允许或禁止，例如前奏禁用鼓点，未指明属性留给创作发挥。

下面原图展示了规划验证、渲染评估与诊断修订三排流程，以及底部跨会话反馈。阅读时先看左上需求台账如何进入中间共享 SongSpec 与歌词，再看中排依从性与质量如何分开评估，最后看下排掩码修订如何指回重生成。注意颜色区分规划、评估与修订，以及虚线表示的跨会话更新方向。

[![原论文 Figure 3：Music Harness for iterative song creation.](https://arxiv.org/html/2612.01638v1/MiguMusic-Harness-Causal.svg)](https://arxiv.org/html/2612.01638v1/MiguMusic-Harness-Causal.svg)

*论文图 3：音乐工作台迭代流程：需求台账、共享 SongSpec 与掩码修订形成闭环（原论文 Figure 3）。*

像素显示上排左侧需求台账示例为前奏禁用鼓点，主体为鼓组，范围为前奏，极性为禁止。中间共享 SongSpec 并列风格、节奏、演唱、曲式与录制五块，钩子或动机箭头指向段落计划。右上预渲染验证含确定性门与语义审查。中排左侧一次生成多个候选，中部依从性按主体、范围与极性打勾，质量侧 SongBench、AudioBox 与 CMI-RM 汇入共享奖励，右侧选中立体声波形。下排按需求、SongSpec 字段与音频段落诊断，经掩码 ABC 思维链与因果语言模型做局部填充，补丁后重验证重生成。

#### 奖励与修订闭环

整首奖励需要把 3 路异质量化分数变为可加标量。记 \(m_{k}(y)\) 为候选 \(y\) 在 SongBench 音乐性、AudioBox 内容享受度与 CMI-RM 质量上的原始分，\(\mu_{k}\) 与 \(\sigma_{k}\) 为共享标准化统计，\(w_{k}\) 为权重。下式同时用于离线偏好构造与工作台候选评分，是连接音频评价与标识优化的桥梁。

\[R(y)=\sum_{k}w_{k}\,\frac{m_{k}(y)-\mu_{k}}{\sigma_{k}}.\]

标准化的直觉是消除不同评价量纲与偏移，让加权和反映综合偏好。若某路权重过大，奖励将被该审美主导。若标准化统计在两处不一致，偏好构造与工作台评分将错位。输出排序同歌词与风格条件下的渲染，保留优劣标识对。离线直接偏好优化固定参考模型，按两头有效位置累加序列对数概率，把音频级优劣转为标识空间梯度。改编时目标段替换为单个掩码标识，重排上下文为前后保留音频加掩码再加目标段与结束符，ABC 谱可掩码变奏或保留引导，自回归至结束符后插入并经级联渲染，循环至满足要求或重试预算耗尽。

### 匹配容量下的重建增益与听测优势在何种前提下成立

#### 评测协议与公平性前提

语义 VAE 含 1B 参数，潜在帧率为 25 Hz。语言模型由 Qwen3-8B 初始化，DiT1 与 DiT2 各含 1B 参数。训练用约 200,000 小时内部音乐，内部基准 50 个提示分 15 个风格家族。重建以高质录音同时作编码输入与评价参考，两路 DiT1 同容量同训练集，分别条件于 MuCodec 与 DoMT 标识，MuCodec 侧替换为匹配容量的渲染器。DoMT 两条件共享 FP32 YuE2 波形解码器，均用指数滑动平均权重与欧拉积分，DiT1 用 BF16 而 DiT2 用 FP32，引导尺度为 1.0，输出 48 kHz 立体声浮点。谱指标重采样至 48 kHz 并下混单声道，WavLM 取 Base+ 卷积特征按 30 s 分块，每轨裁至最短时长从零起点等增益对齐后轨平均。

#### 重建误差与听测分布

下表对比匹配 DiT1 容量与训练数据下的三列重建结果，左为 MuCodec，中为 DoMT，右为 DoMT 加 DiT2 精修。六项指标中对数梅尔与对数短时傅里叶误差越低越好，余弦越高越好，多分辨率短时傅里叶距离越低越好。粗体表示最优，误差单位为 dB，余弦无量纲，便于观察双码本与第二阶段各自增益。

| Metric | MuCodec DiT1 | DoMT DiT1 | DoMT DiT1 + DiT2 |
| --- | --- | --- | --- |
| Log-Mel MAE ↓ | 4.258 | 3.796 | 3.400 |
| Log-Mel RMSE ↓ | 6.065 | 5.760 | 5.641 |
| Log-STFT MAE ↓ | 4.636 | 4.280 | 4.007 |
| Log-STFT cosine ↑ | 0.99347 | 0.99423 | 0.99458 |
| MR-STFT ↓ | 2.681 | 2.356 | 2.255 |
| WavLM cosine ↑ | 0.57733 | 0.61777 | 0.64330 |

DoMT 在六项上全部优于 MuCodec。对数梅尔平均绝对误差从 4.258 dB 降至 3.796 dB，WavLM 余弦从 0.57733 升至 0.61777，多分辨率短时傅里叶距离从 2.681 降至 2.356。同一首阶段潜在经 DiT2 精修后进一步降至 3.400 dB，降幅约 10.4%，WavLM 升至 0.64330，对数短时傅里叶余弦从 0.99423 升至 0.99458。结论仅在高质参考、匹配容量与同一解码器条件下成立，未测试低质输入直接生成的稳健性。

下面原图为两组独立成对听测的堆叠条形，包含平局。深绿表示变体优，米色表示平局，浅蓝表示基线优，横轴为百分比，右侧标注排除平局后的决定性胜率。阅读时先核对 3 段占比之和为 100%，再看右侧胜率与下方计数是否一致，最后对比两条的平局比例差异。

![原论文 Figure 4：Pairwise listening judgments. Bars include ties.](/audio-research-portal/images/papers/2612.01638/figure-4-eb566a1aa08f29e2.png)

*论文图 4：两组成对听测的胜负与平局分布及排除平局后的决定性胜率（原论文 Figure 4）。*

像素显示上条复合奖励直接偏好优化变体占 48.84%，平局 10.16%，基线 41.00%，决定性胜率 54.37%，计数为 274/57/230，共 561 次判断。下条工作台辅助占 44.25%，平局 16.00%，基线 39.75%，决定性胜率 52.68%，计数为 177/64/159，共 400 次判断。听众数与置信区间原文未披露，也无人工 MOS 与神经代理对照，属温和优势。外部 AA-Music-Vocal v1.1 在 2026 年 12 月 1 日快照中本模型第五 1093 ± 19，落后第四 Mureka V9.5 的 1106±16 共 13 分，95% 区间重叠，估计排名均为 4-5。该榜单盲听通用提示且系统自写歌词演唱，本模型工作台仅限输入提示精修，每提示生成一首直接提交。

### 标识可预测性提升多少，延迟双头的代价是什么

下表报告教师强制下的每标识困惑度与首位准确率，区分训练与评测划分。困惑度为平均负对数似然的指数，准确率为首位命中占比。数值依赖词表大小与标识率，不可跨标识体系直接比较绝对难度，重点看同条件下的相对变化与效率代价。双头配置将每帧主干位置减半，是效率分析的关键。渲染器固定使该对比 isolate 标识本身的可预测性。

| Configuration | PPL ↓ Train | PPL ↓ Eval | Accuracy (%) ↑ Train | Accuracy (%) ↑ Eval |
| --- | --- | --- | --- | --- |
| MuCodec | 25.33 | 25.15 | 27.52 | 27.96 |
| DoMT (interleaved) | 19.78 | 19.57 | 31.74 | 31.62 |
| DoMT (dual-head) | 19.98 | 19.84 | 31.80 | 31.75 |

交错预测下 DoMT 评测困惑度从 25.15 降至 19.57，准确率从 27.96% 升至 31.62%，训练侧变化一致。同标识下延迟双头准确率微升至 31.75%，困惑度回升至 19.84。效率提升的代价是微小似然损失，但首位准确率未降。原文完整 Table 2（本精简表未列出之外）无其他指标，该结论只覆盖教师强制预测，未验证自由生成的长时漂移。

缺失的归因在于原文未分离正交约束与融合结构的各自贡献，也未报告方差与置信区间。训练与评测数值接近，尚不能判断泛化裕量。延迟双头困惑度微升而准确率微升，说明两指标方向不一致时需同时报告。结合上一节听测温和提升与榜单 13 分差距，可见重建与预测增益尚未完全转化为压倒性听感优势。

### 规模、后训练与连续生成的边界及复现核对

训练规模是首要边界。Qwen-Music-LLM 报告超 5,000,000 小时训练，比本工作约 200,000 小时高出一个量级以上。跨语言与跨风格的规模收益尚未测量。内部基准仅 50 个提示，虽覆盖 15 个风格家族，但以华语演唱为主，每族样本少，无法支撑通用性断言，重建评测也限于高质录音与固定退化类型。

后训练与评价边界同样明确。原文仅评估离线直接偏好优化，是否用在线群组相对策略优化进一步提升音乐性与指令遵循仍未验证。复合奖励权重与标准化统计共享但具体数值原文未披露。听测未报告听众数、方差与置信区间，未区分人工听测与神经代理，也未展示失效案例。外部榜单为单快照单曲提交，工作台完整诊断修订能力在榜单中未启用，仅做输入提示精修。

连续生成与部署条件未经验证。ACE-Step 1.0 在连续谱潜在空间直接生成音乐，原文未在可比训练预算下对比其在保真、长程连贯与可编辑性上的极限。推理侧分块流式方式、前瞻窗口、采样步数、延迟、相对实时因子与显存开销原文未披露。DiT2 退化训练仅覆盖带宽受限、有损 MP3 编码与多通道压缩，未覆盖其他失真与现场录音条件。

复现核对需区分三件事。原文未披露代码、权重、数据与演示的公开状态，本次也未发现可验证的作者资源，不宜声称可直接运行。附录 A 给出 50 个提示原文风格字段与分组及完整分段歌词，附录 B 详述重建协议的曲目选择、渲染器设置、频谱指标与聚合方法，可用于对齐实现。工程选型上，若需长曲可预测标识与立体声精修，可参考双码本加级联思路，同时权衡双扩散成本与约 10% 量级重建增益及听测温和提升。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入 48 kHz 立体声，语义分支转 16 kHz 单声道，双码本共享约 13 Hz 网格，每码本 24,576 条目，语义 VAE 潜在帧率 25 Hz，输出 48 kHz 立体声浮点波形，DiT1 用 BF16 而 DiT2 用 FP32，指数滑动平均权重与欧拉积分，引导尺度 1.0，DiT2 用固定噪声尺度初始化
- **训练与评测数据**：约 200,000 小时内部收集音乐经清洗与质量过滤，五字段标注由开放权重 Qwen3-Omni 生成，内部基准 50 个提示分 15 个风格家族，重建附加曲目为 90-300 s 立体声且采样率至少 44.1 kHz 与码率至少 180 kbps 并满足 16-20 kHz 频段功率条件
- **算力与训练耗时**：原文未披露训练硬件型号数量与耗时，仅披露语义 VAE 含 1B 参数，语言模型由 Qwen3-8B 初始化，DiT1 与 DiT2 各含 1B 参数，代理语言模型由 Qwen3-0.6B 初始化而代理 DiT 含 0.2B 参数
- **核心超参数与配置**：辅助系数按经验规则设为共享参数上主目标梯度范数的约十分之一，码本各 24,576 条目且利用率超 99%，双流约 13 Hz 而 VAE 潜在 25 Hz，DiT1 与 DiT2 各 1B 参数，引导尺度 1.0，DiT2 固定噪声尺度，优化器学习率与批大小原文未披露
- **推理速度与部署开销**：原文未披露相对实时因子首音延迟吞吐与显存，仅披露两阶段均用指数滑动平均权重与欧拉积分，DiT1 用 BF16 而 DiT2 用 FP32，引导尺度 1.0 并经同一波形解码器输出 48 kHz 立体声
- **开源产物与协议状态**：原文未披露代码权重数据与演示的公开状态，本次未发现可验证的作者资源，不宜声称已公开或可直接运行，复现需以原文附录协议为准
- **附录与补充材料要点**：附录 A 给出 50 个提示原文风格字段并按体裁分组且每个请求附完整分段歌词，附录 B 详述重建协议的曲目选择标准渲染器设置频谱指标计算与轨平均聚合方法

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01638v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：匹配1B渲染容量下DoMT六项频谱与表征指标全面优于MuCodec基线，DiT2精修后Log-Mel MAE从3.796降至3.400dB。

- 核心优势：交错预测评估困惑度从25.15降至19.57且准确率升至31.62%，延迟双头使骨干位置减半仍保持31.75%。

- 核心优势：单阶段联合学习双码本并以平方余弦正交惩罚解耦，延迟一帧保留同帧语义对声学残差的条件依赖。

- 主要短板：人工成对听测仅报告274/57/230与177/64/159计数及决胜胜率，未披露听测人数、盲测协议、方差与MOS平行对照，且榜单13分差距置信区间重叠。

- 主要短板：两级1B扩散带来额外渲染计算却未披露RTF、前瞻延迟与测试硬件规格，实时部署未经验证。

- 主要短板：内部基准仅50个提示且多数为华语人声，关键超参、硬件时长与奖励标准化统计量未披露，完整改写能力缺外部验证。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
