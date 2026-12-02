---
title: "SongSculpt: Plan-Conditioned Fine-Grained Song Generation via Structured Temporal Planning"
date: 2026-12-01
draft: false
tags: [歌唱生成, 自回归模型, 偏好优化]
categories: [论文速递]
description: "针对自由文本提示难以解耦多时间粒度音乐控制的问题，SongSculpt 以结构化时间计划统一组织全局属性与分段演化并经分段对齐、音轨分解、边界过渡与分段锚定多粒度偏好优化实现自回归歌曲生成，在 AudioBox 均值 7.70 、SongBench 均值 6.88 、PER 4.5 与人工均值 3.95 上取得开源最优并接近商业系统，代价是依赖约 1,300,000 首内部语料与大规模算力且未披露延迟与复现资源。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37668"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从自由提示到结构化计划：SongSculpt 如何实现细粒度歌曲生成"
paper_digest_original_title: "SongSculpt: Plan-Conditioned Fine-Grained Song Generation via Structured Temporal Planning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37668v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37668v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37668v1.pdf"
paper_digest_primary_task: "歌唱生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"}]
paper_digest_primary_method: "自回归模型"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对自由文本提示难以解耦多时间粒度音乐控制的问题，SongSculpt 以结构化时间计划统一组织全局属性与分段演化并经分段对齐、音轨分解、边界过渡与分段锚定多粒度偏好优化实现自回归歌曲生成，在 AudioBox 均值 7.70 、SongBench 均值 6.88 、PER 4.5 与人工均值 3.95 上取得开源最优并接近商业系统，代价是依赖约 1,300,000 首内部语料与大规模算力且未披露延迟与复现资源。"
paper_digest_reader_sections: [{"heading":"自由文本提示为何难以组织长歌曲的细粒度意图","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从指令到偏好对齐的计划条件整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"结构化时间计划与分段对齐如何组织控制信号","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音轨分解与边界过渡如何分工实现连续歌曲","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"分段锚定多粒度偏好优化怎样匹配计划层级","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"客观质量与细粒度可控性在何种前提下成立","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"人工听测是否支持客观指标的优势","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉计划与对齐模块后性能如何变化","index":8,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":9,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Fan Wang"},{"affiliations":["WeChat AI, Tencent, China"],"name":"Yutang Feng"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Shun Lei"},{"affiliations":["WeChat AI, Tencent, China"],"name":"Jiatao Chen"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Mingyu Zhao"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Dapeng Wu"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Zijian Lin"},{"affiliations":["WeChat AI, Tencent, China"],"name":"Jinchao Zhang"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, Shenzhen, China"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: "8dc5fc5fc6156d76fe8f2e73b2b077d2bbd21a7c494b860e84751b4353e15e08"
paper_digest_sidecars: {"citation.bib":{"sha256":"64efc45b7dacb0c110344e369e02a8a432cdb9e9749c229bd500da6a528427b0","url":"/audio-research-portal/client/papers/2026-12-01/2611-37668/citation.bib"},"citation.json":{"sha256":"9054bc8728037e06acb81402133da7add2f4391cd4dacff43f1abe2aca501724","url":"/audio-research-portal/client/papers/2026-12-01/2611-37668/citation.json"},"citation.ris":{"sha256":"5cee6d4bb43ebabb59258e0f87472a9df8045aa438cf4c00497d4417f4f29590","url":"/audio-research-portal/client/papers/2026-12-01/2611-37668/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"86347ff7e50e80d4dfb9dce521fbb1b5a95ba7998f0b3040377d921064fd2393","url":"/audio-research-portal/client/papers/2026-12-01/2611-37668/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f9b927ae5c9cc412d75fdcc3c7598c60dc24d13a765d4ed9d40d63a066245d6f"
paper_digest_api_reader_plan_sha256: "81f6fd8268fb8e8bf30a6594a7df4f17df7c0a876bb8587e5019aa512bb3794d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ad17e48e1f673c722d3915d5b234c0aff3616a756e558d531af2236156146dbf"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "51a58ed2c568ca634e5064869ac7d8892d49f04bd10ca60078d762f67c4ead14"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a854f8193bba5b4d2b56b35a2e450104f68e72d28eae310ebd47ea1b7fe3e1b7"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3068884ee278460dedb12356572890343f93975ddea49c6f767d7feaaaa3e859"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从自由提示到结构化计划：SongSculpt 如何实现细粒度歌曲生成

> 英文题目：*[SongSculpt: Plan-Conditioned Fine-Grained Song Generation via Structured Temporal Planning](https://arxiv.org/abs/2611.37668v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Fan Wang：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Yutang Feng：WeChat AI, Tencent, China
- Shun Lei：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Jiatao Chen：WeChat AI, Tencent, China
- Mingyu Zhao：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Dapeng Wu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Zijian Lin：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Jinchao Zhang：WeChat AI, Tencent, China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 可控长歌曲生成以自然语言指令为输入，输出包含歌词、歌声、伴奏与长时结构的完整歌曲，覆盖主歌、副歌、间奏与桥段等多段演进。现有主流路线沿用提示条件范式，将不同时间粒度的异质音乐控制信号缠绕在自由文本提示中，组织结构弱，单个音乐决策难以独立查看与修改。自回归生成不得不在实现阶段隐式组织与解耦混合信号，既增加长程依赖负担，也限制对段能量、情绪与配器演进的细粒度控制。

**核心思路与方法架构：** 与最接近的 LeVo 与 Muse 时间提示基线相比，SongSculpt 保留自回归骨干，增量在于先以结构化时间计划显式组织意图，再以 3 个实现组件加分级偏好优化完成接地。给定一条用户指令，规划器先预测计划 \(P=(G,S)\)，其中 \(G\) 为体裁、音色、情绪、能量、主题与人声 6 类全局属性，\(S\) 为按 \(N\) 个段落排序的分段计划，每个 \(si\) 独立承载能量、能量变化、相对能量、情绪、结构功能、音色风格、人声存在、编曲密度与配器 9 类变量，\(N\) 本身由目标段数控制。随后全局标识、分段计划与歌词分别分词并与编解码音频词元交织为 \(X=[g,x1,\dots,xN]\)，每段 \(xi=[ti,li,[SEG],ai]\) 实现计划与音频位置对齐。接地计划经冻结的 Qwen3-Embedding-0.6B 文本编码器编码为共享语义 \(h\)，再经可学习投影 \(Wmain\) 与 \(Wsub\) 分别注入混合音轨生成 T1 与双音轨生成 T2，T2 内人声与伴奏共享子分支表示但使用独立编解码嵌入与预测头。前一段混合音轨末尾 \(K\) 个编解码词元经平均池化形成边界摘要，再经逐层调制网络作用于可学习边界原型以增强段间过渡。最后段锚定多偏好优化在段、边界与整曲 3 类区域中单次采样一个监督区域并做长度归一化掩码优化，使监督粒度与计划层级对齐。

**关键实验与核心代价：** 在论文未说明具体划分的客观评测设置下，SongSculpt 在 AudioBox 平均分上以 7.70 高于 LeVo 2 的 7.63，在 SongBench 平均分上以 6.88 高于 LeVo 2 的 6.77，在发音错误率（Pronunciation Error Rate, PER，越低越好 ↓）上以 4.5 低于 LeVo 2 的 22.2，其中内容效用以 8.05 略低于消融变体 w/o DPO 的 8.06，制作质量以 8.41 略低于 w/o DPO 的 8.49，未形成全指标领先。在人工 5 点量表主观评测中，SongSculpt 平均分以 3.95 高于 LeVo 2 的 3.64 但低于商业系统 Suno V5.5 的 4.16，指令忠实度以 3.76 高于 LeVo 2 的 3.04，方向与自动指标一致，但论文未报告听众数与置信区间，也未使用 UTMOS 与 DNSMOS 等神经代理指标。主导收益来自 SAMP-DPO 与分段接地，SAMP-DPO 使 PER 从 8.6 变为 4.5，去除分段接地则 PER 从 8.6 变为 28.9 且 SongBench 平均分从 6.26 变为 5.88。代价方面论文未披露参数量、显存占用、实时率（Real-Time Factor, RTF，越低越好 ↓）或推理时延，仅报告在 64 个 NVIDIA H20 GPU 上分别训练 60k 步与 4k 步，无法核算部署成本。

**适用边界与深读导览：** 现有结论成立前提是约 1.3M 首内部语料训练与论文自有评测流程，语种、时长分布与提示来源未说明，对开放数据与跨风格泛化的适用性未经验证。结构化计划依赖规划器预测与 AceStep-1.5 转写描述管线，若分段或歌词转写偏差，细粒度控制与 PER 收益可能收缩，论文未覆盖该失效分析与部署侧约束。深读可对照下方方法概述理解 3 组件数据流与公式变量含义，对照实验结果中主对比与消融表核对 SAMP-DPO 前后与各组件去除时的数值变化。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自由文本提示为何难以组织长歌曲的细粒度意图

大语言模型与神经音频编解码器的成熟让完整歌曲生成成为可能，系统可以从自然语言描述直接生成包含歌词、歌声、伴奏与长程结构的长歌曲。随着整体质量提升，研究重心从合成听似合理的歌曲转向忠实实现用户创作意图，细粒度可控生成成为新的核心矛盾，控制表示的可检查性与可修改性变得关键。

既有系统多采用提示条件范式，将不同时间粒度的异质音乐控制信号纠缠在自由文本描述中。近期工作引入时间提示与分段提示，但用户意图仍是非结构化文字，单个音乐决策难以独立定位、检查与修改。自回归生成不得不在实现过程中自行组织纠缠的控制信息，限制了对长程音乐发展的结构化细粒度控制。

下面的官方示意以 9 个分段的高能量流行摇滚歌曲为例，展示计划条件范式与直接生成的差异。左侧为自然语言意图，中间为结构化时间计划的全局标签、分段计划、情感走向与能量曲线，右侧为三处用户修改与最终 03:45 时长的生成歌曲，可沿从左到右的箭头阅读主路径。

[![原论文 Figure 1：From prompt-conditioned generation to plan-conditioned generation.](https://arxiv.org/html/2611.37668v1/introduction.png)](https://arxiv.org/html/2611.37668v1/introduction.png)

*论文图 1：9 分段计划示例：全局标签、分段配器、情感走向与可编辑修改共同驱动歌曲生成（原论文 Figure 1）。*

像素显示中间计划面板包含流派、音色风格、演唱风格、情绪、能量与主题 6 项全局标签，下方 9 个分段按前奏、主歌、副歌、间奏、桥段与尾奏排列，每段标注能量、情绪、演唱存在与配器图标，如钢琴、木吉他与失真电吉他组合。底部情感链从宁静沉思经怀旧忧郁走向激昂圣歌，能量曲线从极低经中高到极高再回落。右侧将第 6 段改得更旋律化、为副歌加弦乐、将桥段男声改合唱，均直接改写对应计划变量而不必重写整段提示。

形式上输入为自然语言指令 \(X\) ，输出为包含多段落结构、双轨声音与歌词演唱的完整歌曲。关键难点在于同时保持全局一致性与段落演化一致性，并让评价同时覆盖整体听感、专业音乐性、歌词准确率与细粒度指令跟随。计划条件范式主张先将意图解耦为全局属性与有序分段计划，再以时间对齐方式实现，从而把音乐规划与音乐实现分离。

### 从指令到偏好对齐的计划条件整体流程

SongSculpt 建立在独立复现并从零训练的 LeVo 自回归主干之上，将生成分为规划、实现与偏好对齐三阶段。规划器先把指令转为结构化时间计划，实现阶段由分段对齐、音轨分解与边界过渡三模块共同完成，最后以分段锚定多粒度偏好优化匹配计划层级，形成规划、生成与优化一致的统一框架。

以 1 秒音频片段为教学示例（示意，非原文数值），其端到端张量流可概括为指令经规划器得到全局词元与分段词元，再与歌词词元、分隔符与编解码音频词元交织为自回归序列。主变换器先生成混合音轨表示，子变换器再分解为人声与伴奏双轨。原文未披露采样率、帧长、步长与编解码帧率，具体形状与帧率变化无法复原，仅保留符号层面的拆分汇合关系。

下面的整体架构原图有助于一次看清三模块分工。左上为全局计划与分段计划示例，中部为软提示注入、冻结文本编码器与双投影，右侧为前一段摘要与自适应边界调制，底部为分段对齐序列经主变换器与子变换器的双层生成路径，可对照图例中 9 类词元颜色阅读。

[![原论文 Figure 2：Overview of SongSculpt. Given a user instruction, SongSculpt first constructs a Structured…](https://arxiv.org/html/2611.37668v1/SongSculpt_overview.png)](https://arxiv.org/html/2611.37668v1/SongSculpt_overview.png)

*论文图 2：整体架构：结构化计划经软提示注入、双投影与边界调制汇入主次双变换器（原论文 Figure 2）。*

像素显示左上全局示例为流行、愉快、中等能量、希望主题、男声与原声，分段示例以前奏、主歌、副歌、桥段与尾奏展示演唱者与乐器差异。中部将结构化计划实例化为混合、人声与伴奏 3 路软提示，经带雪花标记的冻结文本编码器得到共享语义，再经双投影分为主分支与子分支词元。右侧以前一段 4 个音频词元摘要经自适应调制指向紫色分段词元。底部每段以歌词、计划、紫色分段、音频与全局符号 \(e\) 交织，主变换器输出混合词元，子变换器输出交替的人声与伴奏词元。

规划器为 Qwen3.5-4B ，经两阶段课程先学分段描述的演化再对齐整曲描述，并以目标分段数作为可控变量。生成训练在 64 张 GPU 上进行 60,000 步，偏好优化进行 4,000 步。推理沿自回归顺序逐段生成，原文未披露分块流式、前瞻窗口、缓存策略、采样步数、延迟与吞吐，部署代价无法直接评估。

### 结构化时间计划与分段对齐如何组织控制信号

#### 全局属性与分段演化的解耦表示

规划阶段将指令 \(X\) 映射为结构化时间计划 \(P\) ，包含全局共享属性 \(G\) 与有序分段集合 \(S\) 。全局计划含流派、音色、情绪、能量、主题与演唱 6 个变量，每段计划含能量、能量变化、相对能量、情绪、结构功能、音色风格、演唱存在、编配密度与配器 9 个变量。训练时每条描述前拼接目标分段数语句，让段落数量本身成为可控规划变量。

\[\mathcal{P}=(\mathcal{G},\mathcal{S}),\]

该式的直觉是将纠缠意图拆为不变与演化两部分，全局变量约束整曲一致性，分段变量保留时间顺序。当分段数 \(N\) 为 1 时退化为整曲统一控制，当 \(N\) 增大时可刻画前奏铺垫到副歌高潮的弧线。输出的计划作为统一控制表示，既可供用户逐项检查修改，也直接作为后续生成与偏好优化的层级依据，避免在生成中隐式解耦。

#### 分段序列的时间对齐组织

为保持规划组织在生成中不丢失，系统将全局标签、分段计划与歌词独立分词后再与编解码音频词元交织。每段的对齐序列组织为分段标签、歌词、分隔符与音频的拼接，完整序列则以全局规划词元开头后接 \(N\) 个分段块，从而在结构位置上显式对齐音乐决策，而非在全程隐式推断。

\[\mathbf{X}=[\mathbf{g},\mathbf{x}_{1},\mathbf{x}_{2},\ldots,\mathbf{x}_{N}],\]

该序列形式的直觉是位置即监督，分段决策只出现在对应段落之前，模型无需跨段猜测控制归属。若去掉分段对齐而仅保留全局提示，段落语义与歌词易错位，原文消融中发音错误率从 8.6% 升至 28.9% 即为例证。下游主变换器按此顺序逐词元预测混合音轨，歌词与音频的对应关系因此更稳定，为音轨分解提供对齐良好的输入。

### 音轨分解与边界过渡如何分工实现连续歌曲

在确定对齐位置后，音轨分解决定计划如何进入不同生成流。接地计划先实例化为混合、人声与伴奏 3 路软提示模板，经冻结的 Qwen3-Embedding-0.6B 文本编码器得到共享语义 \(h\) ，再经可学习的主分支与子分支投影得到两种条件表示。主分支进入主变换器约束混合音轨，子分支进入子变换器约束双轨生成，双轨内人声与伴奏共享子分支表示但使用独立编解码嵌入与预测头，双轨损失为两者之和。

\[\mathbf{h}_{\mathrm{main}}=W_{\mathrm{main}}\mathbf{h},\qquad\mathbf{h}_{\mathrm{sub}}=W_{\mathrm{sub}}\mathbf{h},\]

该双投影的直觉是先共享后分叉，共享编码保留计划语义的一致性，分叉投影适配混合与双轨的不同分布。若 2 分支坍缩为同一表示，混合与双轨条件将互相干扰，若完全独立则全局一致性易丢失。下游分层实现先分离混合与双轨，再在双轨内特化人声与伴奏，使人声主导段落的语义控制更有效，这与主歌与副歌增益更大的现象一致。

边界过渡补充段内对齐未覆盖的段间连续性。对第 \(i\) 段，系统取前一段混合音频末尾 \(K\) 个第一码本词元的嵌入均值作为边界摘要，该摘要被所有变换器层共享。每层以独立调制网络从摘要预测缩放与偏置，再调制该层可学习的边界原型得到过渡表示，并在段边界处注入，其余位置的生成过程保持不变。

\[\hat{\mathbf{s}}^{(l)}=(1+\gamma^{(l)})\odot\mathbf{b}^{(l)}+\beta^{(l)}.\]

该调制的直觉是以邻段尾部为上下文提示当前段开头，缩放控制原型保留强度，偏置平移其语义方向。当 \(K\) 过小时摘要噪声大，过渡易抖动，当 \(K\) 过大时混入远离边界的内容，针对性减弱。输出的过渡表示只在边界处提供衔接信息，下游既实现各段自身的计划，又增强跨段能量与配器的平滑度，与边界相似度提升相互印证。

### 分段锚定多粒度偏好优化怎样匹配计划层级

整曲统一的偏好监督难以定位到具体段落或过渡，SAMP-DPO 按计划层级采样监督区域 \(R\) ，可选单段、相邻边界或整曲，并对区域内对数几率取长度平均，避免长区域主导优化。偏好数据约 140,000 对，由 8 个随机候选经 SongBench 、分段 MuLan 相似度、发音错误率与边界相似度筛选，并以固定前文、仅重采样目标段及后续的双阶段采样实现局部因果归因，每步仅优化单一粒度并按标注置信度加权。

\[\mathcal{L}_{\mathrm{mask}}=-\log\sigma\!\left(\beta\left[\Delta_{w}-\Delta_{l}\right]\right),\]

掩蔽目标的直觉是在选定区域内比较偏好与非偏好相对参考模型的优势差，经系数 \(\beta\) 缩放后送入逻辑函数。当区域为单段时修正局部实现误差，为边界时直接优化过渡，为整曲时保持整体音乐性。若始终用整曲平均，局部错误会被长程正确稀释。下游梯度只流经被掩蔽区域的词元，使监督粒度与规划粒度一致，补充边界过渡建模的结构连续性。

训练先在约 1,300,000 首语料上从零复现 LeVo 自回归主干，再以 0.0001 学习率在 64 张 GPU 上联合优化分段对齐、音轨分解与边界过渡 60,000 步。文本编码器保持冻结，仅更新双投影头、边界调制网络与变换器参数。随后以 0.000001 学习率在 64 张 GPU 上进行 4,000 步偏好优化，报告结果默认采用对齐后模型，消融则在对齐前比较以分离结构增益。

推理沿自回归顺序逐段生成混合再分解双轨，用户可在生成前修改结构化计划中的任一变量。原文未披露自回归采样策略、温度、束宽、分块流式、前瞻延迟、RTF 与显存占用，1 秒样本的缓存与计算开销无法从原文复原，工程部署前需另行实测。

### 客观质量与细粒度可控性在何种前提下成立

#### 感知质量与歌词准确性的主结果

客观评价采用 AudioBox（感知音频质量评价体系）的 4 个维度、SongBench（专业音乐质量评价体系）的 7 个维度、PER（发音错误率，越低越好）以及 MuLan（跨模态语义相似度）的分段与边界相似度。对比如 Suno V5.5 商业系统与 6 个开源系统，包含复现的 LeVo 2 与仅有监督微调变体。原文未披露评测样本量、方差与置信区间，Muse 的高 PER 被解释为重复段落导致转录重复，公平性上训练规模与因果条件未完全对齐。

下表为客观主结果，覆盖商业模型与 7 个开源及变体行，列为 AudioBox 内容享受、内容有用性、制作复杂度、制作质量与均值，发音错误率，以及 SongBench 旋律、编配、音乐性、人声、乐器、混音、结构与均值，可逐列比较开源最优归属。

| Method | AudioBox CE | AudioBox CU | AudioBox PC | AudioBox PQ | AudioBox Mean | PER↓ | SongBench Melody | SongBench Arrange. | SongBench Musicality | SongBench Vocal | SongBench Instr. | SongBench Mixing | SongBench Struct. | SongBench Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Commercial Model |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Suno V5.5 | 7.52 | 7.91 | 6.11 | 6.18 | 7.43 | 63.6 | 6.82 | 7.21 | 5.91 | 6.95 | 7.14 | 6.97 | 7.03 | 6.86 |
| Open-source Models |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| DiffRhythm 2 | 6.59 | 7.06 | 5.95 | 7.27 | 6.72 | 14.2 | 4.98 | 4.76 | 3.98 | 5.08 | 4.61 | 4.43 | 4.95 | 4.68 |
| YuE | 7.10 | 7.66 | 5.11 | 7.87 | 6.93 | 28.9 | 4.98 | 5.05 | 3.90 | 4.95 | 5.50 | 4.87 | 4.75 | 4.86 |
| Muse | 7.50 | 7.72 | 6.39 | 8.10 | 7.42 | 147.4 | 5.96 | 6.04 | 5.00 | 6.35 | 6.20 | 5.97 | 5.84 | 5.91 |
| HeartMuLa | 7.63 | 7.90 | 6.11 | 8.23 | 7.47 | 33.7 | 6.27 | 6.34 | 5.33 | 6.62 | 6.53 | 6.33 | 6.20 | 6.23 |
| AceStep 1.5 | 7.57 | 7.88 | 6.28 | 8.23 | 7.49 | 19.8 | 6.42 | 6.70 | 5.33 | 6.19 | 6.22 | 6.41 | 6.34 | 6.29 |
| LeVo 2 | 7.69 | 8.03 | 6.45 | 8.37 | 7.63 | 22.2 | 6.70 | 7.22 | 5.81 | 6.89 | 7.25 | 6.91 | 6.58 | 6.77 |
| SongSculpt | 7.84 | 8.05 | 6.49 | 8.41 | 7.70 | 4.5 | 6.80 | 7.40 | 6.05 | 6.89 | 7.38 | 6.96 | 6.66 | 6.88 |
| w/o DPO | 7.79 | 8.06 | 6.33 | 8.49 | 7.66 | 8.6 | 6.20 | 6.75 | 5.28 | 6.28 | 6.89 | 6.36 | 6.04 | 6.26 |

像素核对显示 SongSculpt 在 AudioBox 均值 7.70 分、SongBench 均值 6.88 分与发音错误率 4.5% 上为本表展示行中最优，编配 7.40 分与乐器 7.38 分亦为列内最高，旋律 6.80 分为开源最优但略低于商业的 6.82 分，混音 6.96 分略低于商业的 6.97 分，人声 6.89 分与 LeVo 2 持平。但内容有用性 8.05 分不及仅微调变体的 8.06 分，制作质量 8.41 分不及该变体的 8.49 分，说明偏好优化未在每列都取胜。有监督微调变体的发音错误率为 8.6%，对齐后为 4.5%，而 Muse 的发音错误率高达 147.4%，差距主要来自歌词渲染稳定性而非单纯音质。

#### 分段语义与边界连续性的细粒度对照

下表为细粒度可控性对照，仅比较 Muse 与 SongSculpt 在前奏、主歌、副歌、间奏、桥段与尾奏的分段 MuLan 相似度及均值，以及以相邻边界为中心 3 秒窗口内的边界连续性，数值越高表示语义一致与过渡越平滑。

| Method | Segment-level MuLan Intro | Segment-level MuLan Verse | Segment-level MuLan Chorus | Segment-level MuLan Inst. | Segment-level MuLan Bridge | Segment-level MuLan Outro | Segment-level MuLan Mean | Boundary Continuity Continuity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Muse | 0.21 | 0.29 | 0.29 | 0.19 | 0.22 | 0.19 | 0.25 | 7.10 |
| SongSculpt | 0.21 | 0.38 | 0.36 | 0.17 | 0.31 | 0.19 | 0.30 | 7.42 |

SongSculpt 在均值 0.30 对 0.25 与连续性 7.42 对 7.10 上占优，主歌 0.38 对 0.29 、副歌 0.36 对 0.29 与桥段 0.31 对 0.22 增益明显，与音轨分解强化人声主导段落的解释一致。但前奏均为 0.21 ，尾奏均为 0.19 ，间奏 0.17 不及 Muse 的 0.19 ，存在未胜出项，不能称为全面高于。结合主表中编配与结构领先，可认为结构化计划改善了长程组织，但纯器乐段落的语义区分仍有限。

### 人工听测是否支持客观指标的优势

人工评价采用 5 点李克特量表，覆盖整体音乐质量、人声与伴奏质量、人声伴奏和谐度、歌曲结构清晰度、歌词准确率与指令忠实度 6 个维度。前三者侧重整体听感，后三者对应规划、歌词与可控目标。原文未披露听众人数、试听时长、随机化与置信区间，评价属于小规模主观判断，需与 AudioBox 与 SongBench 两类神经代理指标区分理解，缺失的方差使显著性无法确认。

下表为主观结果，行覆盖商业模型与 6 个开源系统，列为整体、人声与伴奏、和谐度、结构、歌词、指令忠实度与均值，可重点比较开源系统间的排序与 SongSculpt 相对商业系统的距离。

| Method | Ovl. | V&A | Har. | Struct. | Lyr. | IF. | Mean |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Commercial Model |  |  |  |  |  |  |  |
| Suno V5.5 | 4.14 | 4.02 | 4.16 | 4.22 | 4.33 | 4.07 | 4.16 |
| Open-source Models |  |  |  |  |  |  |  |
| DiffRhythm-2 | 2.77 | 2.81 | 2.88 | 3.04 | 3.55 | 2.73 | 2.96 |
| YuE | 2.77 | 2.72 | 3.03 | 3.05 | 3.47 | 2.81 | 2.98 |
| Muse | 3.10 | 3.17 | 3.38 | 3.29 | 3.22 | 3.01 | 3.19 |
| HeartMuLa | 3.59 | 3.57 | 3.65 | 3.61 | 3.99 | 3.21 | 3.60 |
| AceStep 1.5 | 3.14 | 3.12 | 3.31 | 3.36 | 3.78 | 2.64 | 3.23 |
| LeVo 2 | 3.61 | 3.69 | 3.77 | 3.83 | 3.91 | 3.04 | 3.64 |
| SongSculpt | 3.88 | 3.88 | 3.98 | 4.01 | 4.17 | 3.76 | 3.95 |

SongSculpt 在 6 个维度与均值 3.95 上均为开源最优，次优多为 LeVo 2 的 3.64 ，指令忠实度 3.76 明显高于 LeVo 2 的 3.04 与 Muse 的 3.01 ，结构 4.01 与和谐度 3.98 分别对应计划组织与音轨分解的收益。但商业 Suno V5.5 的均值 4.16 仍更高，歌词 4.33 对 4.17 与整体 4.14 对 3.88 均领先，说明开源最优不等于整体最优。主观排序与客观排序大体一致，但人工听测规模未披露使结论成立前提受限。

### 去掉计划与对齐模块后性能如何变化

消融在偏好对齐前进行，以有监督微调模型为完整结构基线，分别去掉结构化时间计划、分段对齐、音轨分解与边界过渡。指标沿用 AudioBox 、发音错误率与 SongBench ，可定位各模块对长程组织、歌词渲染与音轨质量的分工，原文未提供偏好粒度与边界长度的进一步消融。

下表为消融结果，5 行对应完整微调与 4 个去掉变体，列与主客观表一致，可逐列核对最大退化来源与未单调变化的列，特别关注发音错误率与编配结构两组指标。

| Method | AudioBox CE | AudioBox CU | AudioBox PC | AudioBox PQ | AudioBox Mean | PER↓ | SongBench Mel. | SongBench Arr. | SongBench Mus. | SongBench Voc. | SongBench Inst. | SongBench Mix. | SongBench Struct. | SongBench Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SFT | 7.79 | 8.06 | 6.33 | 8.49 | 7.66 | 8.6 | 6.20 | 6.75 | 5.28 | 6.28 | 6.89 | 6.36 | 6.04 | 6.26 |
| w/o STP | 7.87 | 8.07 | 6.57 | 8.48 | 7.75 | 16.2 | 6.02 | 6.46 | 5.28 | 6.33 | 6.70 | 6.24 | 5.83 | 6.12 |
| w/o SPG | 7.71 | 8.08 | 5.99 | 8.41 | 7.55 | 28.9 | 5.84 | 6.42 | 4.90 | 5.77 | 6.29 | 6.15 | 5.79 | 5.88 |
| w/o TFR | 7.81 | 8.04 | 6.31 | 8.48 | 7.66 | 13.9 | 6.08 | 6.59 | 5.27 | 6.25 | 6.77 | 6.29 | 5.98 | 6.18 |
| w/o BTM | 7.81 | 8.04 | 6.36 | 8.45 | 7.66 | 23.3 | 6.13 | 6.65 | 5.28 | 6.27 | 6.81 | 6.32 | 6.04 | 6.21 |

去掉分段对齐退化最大，AudioBox 均值从 7.66 分降至 7.55 分，SongBench 均值从 6.26 分降至 5.88 分，发音错误率从 8.6% 升至 28.9%，说明对齐是可控与歌词的基础。去掉结构化计划后 AudioBox 均值 7.75 分反而略高，但编配从 6.75 分降至 6.46 分，结构从 6.04 分降至 5.83 分，表明计划主要改善长程组织而非整体感知质量。音轨分解与边界过渡的退化较温和，发音错误率分别为 13.9% 与 23.3%，对应互补的音质与连续性作用。

缺失的归因包括三粒度偏好各自贡献、边界摘要长度 \(K\) 与调制层数的敏感性、规划器两阶段课程的单独效果，以及分段数 \(N\) 极端取值下的稳定性。任何最优宣称仅限本表同列可比行内成立，不跨表混用指标，也不把单列最优推广为全表最好，相对关系均以原文报告数值为准。

### 假设边界、复现前提与工程选型建议

结论成立依赖约 1,300,000 首内部语料经 SongFormer 分段与 AceStep-1.5 生成伪标签的流程质量，规划器 Qwen3.5-4B 的两阶段课程与 LeVo 主干的独立复现均引入实现差异。分段数可控但极端多段或单段的稳定性未评测，采样率、码率、通道与变换器维度等信号规格原文未披露，1 秒张量的精确复现不具备条件。

未验证的部署条件包括自回归采样策略、分块流式、前瞻与缓存、64 张 GPU 训练后的单卡推理成本、 RTF 、首音延迟与显存占用。客观表缺方差与置信区间，主观表缺听众数与一致性检验，失效分析仅提及 Muse 重复段落，对 SongSculpt 自身的坏例、器乐段落未胜出与商业差距的成因未展开，试听页亦未提供，无法对照听感与基线差异。

复现核对上，代码、权重、数据与演示的公开状态原文未披露，本次亦未发现可确认的作者公开资源，附录 A 的序列化格式正文提及但本次未收录。工程选型上，若需要可检查可编辑的段落控制，可优先考虑计划条件框架并保留分段对齐，若人声主导段落是重点则保留音轨分解，若段间断裂明显则叠加边界过渡与边界级偏好，但需自建大规模语料并承担偏好构造与主观验证的额外代价。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与编解码帧率等信号规格，1 秒样本的张量形状与帧率变化无法复原，仅披露分段与音轨层面的符号组织关系。
- **训练与评测数据**：约 1,300,000 首内部歌曲语料，经 SongFormer 分段、AceStep-1.5 转录歌词与生成描述，再由 Qwen3.5-4B 预测全局与分段计划；偏好数据约 140,000 对分段、边界与整曲层级样本，评测沿用 AudioBox 、SongBench 、PER 与 MuLan 相似度。
- **算力与训练耗时**：64 张 NVIDIA H20 GPU ，歌曲生成训练 60,000 步，SAMP-DPO 偏好优化 4,000 步，推理硬件与耗时原文未披露。
- **核心超参数与配置**：生成阶段学习率为 0.0001 ，偏好阶段学习率为 0.000001 ，冻结 Qwen3-Embedding-0.6B 文本编码器并训练双投影头，双轨损失为人声与伴奏损失之和，掩蔽优化按区域长度归一化并按置信度加权，优化器与批大小原文未披露。
- **推理速度与部署开销**：原文未披露自回归采样策略、分块流式、前瞻窗口、缓存、RTF 、延迟、吞吐与显存占用，部署代价无法直接评估。
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态，本次亦未发现可确认的作者公开资源，附录序列化格式正文提及但本次未收录。
- **附录与补充材料要点**：附录 A 给出结构化时间计划的完整序列化格式，其余附录内容本次未收录，许可限制与系统失效案例原文未系统披露。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37668v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AudioBox均分7.70与SongBench均分6.88上超越最强开源基线LeVo 2并将PER大幅降至4.5。

- 核心优势：直接消融显示去除分段接地使PER从8.6升至28.9且SongBench均分回落，验证核心组件必要性。

- 核心优势：以全局6属性与分段9属性结构化时间计划显式解耦意图并给出完整序列化与分级优化公式。

- 主要短板：主观5点量表未报告听众数样本量与置信区间盲测协议，主观领先结论强度受限。

- 主要短板：训练评测依赖约1.3M首内部语料且划分语种提示来源未说明，跨数据泛化无法判断。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
