---
title: "MuseGran: Multi-Granularity Conditioning with Music-Aware Position Encoding for Long-Form Music Generation"
date: 2026-12-23
draft: false
tags: [音乐生成, 扩散模型, Transformer, 长音频处理]
categories: [论文速递]
description: "MuseGran 用按粒度匹配的条件注入、MusicRoPE 的分层旋转位置编码和仅训练期启用的 SegAlign，把全局、片段与帧级控制统一到 44.1 kHz 立体声潜扩散 Transformer 中，盲听和自动指标显示节拍/调性带来主要收益，但显式控制加重分布保真与部分感知质量代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34273"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MuseGran：多粒度条件与音乐感知位置编码的长时音乐生成"
paper_digest_original_title: "MuseGran: Multi-Granularity Conditioning with Music-Aware Position Encoding for Long-Form Music Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34273v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34273v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34273v1.pdf"
paper_digest_version_manifest_sha256: "af0a3a09a204a2dde83d96550ce642b9e7af9510246965fcf60de4bb9ed63a5f"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MuseGran 用按粒度匹配的条件注入、MusicRoPE 的分层旋转位置编码和仅训练期启用的 SegAlign，把全局、片段与帧级控制统一到 44.1 kHz 立体声潜扩散 Transformer 中，盲听和自动指标显示节拍/调性带来主要收益，但显式控制加重分布保真与部分感知质量代价。"
paper_digest_reader_sections: [{"heading":"长时器乐的多粒度控制为何难统一","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三组件架构与 1 秒信号的从头到尾张量流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MusicRoPE 与 SegAlign 如何改变表示而不增加推理分支","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练目标、冻结边界与反向采样路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"客观与盲听结果：控制提升的收益和分布代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"渐进消融：节拍/调性与 MusicRoPE 的分工及其边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenyu Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zerui Han"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Gang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yifan Liao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yadong Niu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xingwei Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiahao Mei"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiahao Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Heinrich Dinkel"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jian Luan"}]
paper_digest_abstract_sha256: "dcde4270678f6d581acdbde24d824ff58541b6b4b96fe31603260be6d9f73a99"
paper_digest_sidecars: {"citation.bib":{"sha256":"b4dda623d9bf2044313e09883d19940753dc3257970e67687bb9ef2c066edd02","url":"/audio-research-portal/client/papers/2026-12-23/2612-34273/citation.bib"},"citation.json":{"sha256":"ad0d27d485fa4d1080af9230c2a9ca4c115b1dc85d3a4634efc5910fe168383a","url":"/audio-research-portal/client/papers/2026-12-23/2612-34273/citation.json"},"citation.ris":{"sha256":"ca74d273305a6acedc9fa266dede98e7508e30cbd5685643f1c2415983a1469f","url":"/audio-research-portal/client/papers/2026-12-23/2612-34273/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"38c103b4900df9fcc5cacf4e5121cdf3526f794251769136bc64033406be3253","url":"/audio-research-portal/client/papers/2026-12-23/2612-34273/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "cf1d5356805d90d7f740cf1fe0b032c593120ca484ea0d1206552cfbff5a3847"
paper_digest_api_reader_plan_sha256: "7d4652f7510cd87353cb9114e4bf5fc480fbd234f2b01fc9064fea688444eed1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8ac4479e0adcdece94eb1523c39ede09df18588e15ea2d6ab7b5a41347779bf2"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "53fb9e4cd162e5fa7df23037a0da7ca9a47f19037818325aaa6da569c5c4a93b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fa3cc6697527d6d99173110c31109ee318aead50790fa423a591e6e2e3858876"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f04f80e4fa4beab3a6c77f7e05d34ea0c6d041a724f4a6b03b2231a2902e59fb"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MuseGran：多粒度条件与音乐感知位置编码的长时音乐生成

> 英文题目：*[MuseGran: Multi-Granularity Conditioning with Music-Aware Position Encoding for Long-Form Music Generation](https://arxiv.org/abs/2612.34273v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.2/10 | 清晰度 7.1/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.2/10
>
> 发表/录用标记：SLT 2026


## 👥 作者与机构

- Chenyu Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Zerui Han：机构信息未能从 arXiv PDF 文本可靠映射
- Gang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Yifan Liao：机构信息未能从 arXiv PDF 文本可靠映射
- Yadong Niu：机构信息未能从 arXiv PDF 文本可靠映射
- Xingwei Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Jiahao Mei：机构信息未能从 arXiv PDF 文本可靠映射
- Jiahao Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Heinrich Dinkel：机构信息未能从 arXiv PDF 文本可靠映射
- Jian Luan：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 长时器乐生成需要同时控制高层意图、分段编配和帧级节拍，但现有系统多依赖全局文本或少量帧级信号；自由自然语言又难以直接变成调性、速度、段落布局等结构化条件。论文把生成目标定义为 44.1 kHz 立体声器乐，输出最长约 180 s，并把控制条件写成 \(C=\{c_g,\{c_{sk}\}_{k=1}^{K},c_f\}\)；核心障碍是不同粒度条件若简单拼接会互相稀释、降低乐思连贯性，而普通线性位置编码难以表达小节、拍和句子级重复。

**核心思路与方法架构：** MuseGran 在 Stable Audio Open 的潜在扩散 Transformer 上保留文本条件生成主干，新增与条件粒度匹配的注入路径：全局文本与 GLAP 池化嵌入沿序列维拼接后走跨注意力，调性和时长通过前置可学习嵌入，分段文本通过分段级跨注意力，均方根能量（RMS）、拍点和强拍则离散或编码后逐帧通道拼接；每个条件训练时独立丢弃 \(p=0.3\) 以支持无分类器引导。MusicRoPE 把每头 32 个旋转对分成小节 8、拍 8、序列 16 组，基频分别为 2000、5000、10000，并用周期 \(P=8\) 的小节相位先验补充位置。SegAlign 在第 10 层按分段池化隐状态，经 3 层 MLP 投到 1024 维，用与冻结 GLAP 真实音频嵌入的余弦相似度和与 Qwen 分段条件嵌入的余弦相似度做训练期辅助损失，推理时移除。StructPlanner 用 QLoRA 微调 Qwen3-14B，把口语请求转成 JSON 规范。

**关键实验与核心代价：** 在 Song Describer 非人声 586 对、最长约 120 s 的设置中，MuseGran-Qo（不含分段条件与 SegAlign）的 SongEval 连贯性（Coherence）由 SAO (ft) 的 2.971 升至 3.407，其中显式拍点与调性控制先到 3.327，MusicRoPE 再推升至 3.407；FAD（Fréchet 音频距离）则由 89.95 升至 128.86。ACE-Step 1.5 的 Coherence 为 3.311、FAD 为 186.44。MuseGran-Co（含分段条件与 SegAlign）的节拍 F1（Beat F1）为 0.780，高于 SAO (ft) 的 0.278 和 ACE-Step 1.5 的 0.328；其 RMSρ（能量包络 Spearman 相关）为 0.711，上述两基线的未受控参考值分别为 0.216 和 0.307。盲听 \(N=10\)、5 分制中，MuseGran-Qo 的 Coherence 4.53 高于 SAO (ft) 3.98；分段条件、MusicRoPE 和 SegAlign 的消融显示控制跟随、连贯性与分布保真之间仍有折中。推理时，约 180 s 音频在单张 H200 上约 8 s、11.4 GB 峰值显存，这是原文口径。

**适用边界与深读导览：** 上述跟随结果以参考音频经训练同款估计器提供的拍点、调性、分段边界、RMS 和分段文本为条件，主要实证限于最长约 120 s 的非人声器乐；原文未报告缺少拍点或调性、条件估计误差较大以及分布外语料下的表现。180 s 仅在 78 个内部样本上核对了 Coherence 与节拍 F1，主观实验为 10 人、20 条 45–167 s 提示，且 MuseGran-Co 相对 Qo 的结构优势不显著。分段条件对 RMS 动态轨迹的跟随强于细粒度文本语义；同时满足多项控制时，Co 变体的全局文本与音频对齐及若干感知分数较 Qo 回落，且 FAD 仍高于 SAO (ft)，作者将其归因于显式节拍约束收窄输出分布。\(P=8\) 的小节周期先验来自训练分段的中位长度，超出该主流编配规律是否稳健仍未验证；StructPlanner 只是接口模块，其构造与 500 条提示评测在补充材料中，当前证据不足以界定口语提示跨域迁移的失效范围。读者可重点核查多粒度条件如何抑制路径间干扰、MusicRoPE 的周期先验与 SegAlign 推理期移除各自造成何种质量与控制权衡，以及自由口语输入与更长、含人声场景的未覆盖边界。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/xiaomi-research/musegran> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/Stability-AI/stable-audio-metrics> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长时器乐的多粒度控制为何难统一

长时器乐生成的核心矛盾是控制粒度不匹配。用户往往用一句简短、口语化的自然语言表达风格、情绪或配器意图，而可操作的音乐控制需要调性、速度、段落安排、动态曲线与节拍位置等结构化属性。已有系统或者侧重全局文本条件，或者侧重短片段的结构控制，能够在一个统一的潜扩散框架里同时处理全局、片段和帧级条件的长时器乐生成仍欠充分探索。

音乐本身又具有多尺度时间结构。小节、拍点与更短的音频帧共享层级关系，但常见旋转位置编码只沿着单一条线性帧轴展开，难以表达“同一小节内更接近”“相邻拍点按拍序排列”“远距离仍保留全局顺序” 这几类不同的几何。显式加入节拍与调性能够提供稳定骨架，却可能压缩输出分布，导致分布保真指标变差；反之，密集地加入片段文本与动态条件，又可能在训练中压过扩散目标，使感知一致性下降。

论文把任务写成在给定条件下生成器乐音频，条件分成三类：全局条件包含文本、调性与时长；片段级条件包含每个片段的局部文本描述和目标 RMS 能量；帧级条件包含节拍与下拍位置。目标输出是 44.1 kHz 立体声音频，最长约 180 s，且面向器乐作品，与带歌词的歌曲相区分。文本与音频表示在这里用于条件编码、交叉注意力和评价对齐；生成过程由潜在噪声经过扩散反向采样，再由声码解码。

因此，单加一个控制分支难以覆盖上述需求。需要让不同粒度的条件走匹配的注入路径，让位置几何本身感知小节与节拍层级，并在训练期把片段描述的含义压入中间隐藏状态，同时让辅助对齐只在训练期发挥作用，使推理路径保持简洁。后文围绕这三件事展开。

### 三组件架构与 1 秒信号的从头到尾张量流

相对同一语料微调的 SAO (ft) 基线，MuseGran 保留预训练 Oobleck VAE、以 24 层潜扩散 Transformer（DiT）为主干的骨架，并增加两类实质增量。第一类是按粒度匹配的条件路径：全局与片段文本进入交叉注意力，节拍、下拍和 RMS 进入帧级通道拼接，调性与时长作为全局嵌入前置。第二类是表示机制：MusicRoPE 改变自注意力中查询与键的旋转几何，SegAlign 只在训练期为第 10 层隐藏状态增加片段级余弦监督，推理时整个辅助头丢弃。

#### 实质增量与信号规格

按原文参数追踪，音频在 44.1 kHz 下每秒有 44,100 个采样点，立体声因此是 44,100×2 个采样值；Oobleck VAE 做 2048× 时间下采样，44,100÷2,048≈21.53 Hz，所以 1 s 音频对应约 21.5 个潜帧、每帧 64 个潜通道。按同样算术，180 s 约为 3,870 个潜帧，落在原文报告的 1.4K–3.9K 帧范围一端。训练时使用预计算潜变量，约带来 4× 加速。

为了把自由文本输入、3 条条件路径和训练期辅助头放在同一视图，先看整体架构与张量汇合位置。

![原论文 Figure 1：MuseGran framework. Global text and broadcast segment text via cross-attention, key/duration via…](/audio-research-portal/images/papers/2612.34273/figure-1-4b26f2ab56b5e0af.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：MuseGran 三组件架构：全局与片段条件进入交叉注意力，帧级信号通道拼接，MusicRoPE 改 Q/K，SegAlign 仅训练时启用（原论文 Figure 1）。*

图中自由文本先由 StructPlanner 转成结构化规格，再分流到全局、片段与帧级条件。全局与片段文本走交叉注意力；节拍、下拍和 RMS 通过通道拼接进入含噪潜变量；MusicRoPE 只作用于自注意力的 Q/K 几何；SegAlign 虚线框只在训练期借外部音频对齐与条件自监督约束中间隐藏状态。

#### 单秒样本的张量追踪

沿 1 s 局部样本走一遍：VAE 潜表示约为 64 通道 × 21.5 帧；帧级的节拍、下拍与离散化 RMS 按帧广播后，在通道维与含噪潜变量拼接。全局文本由 T5-base 得到 128 个词元嵌入，并由 GLAP 得到池化嵌入，二者沿序列维拼接后通过交叉注意力注入；调性与时长使用学习到的嵌入前置。片段文本由冻结的 Qwen3-Embedding-0.6B 为每个片段产生一个 1024 维嵌入，再按时间边界广播到 64 倍下采样的条件时间轴，180 s 约形成 60 个条件词元，折算到 1 s 约 0.33 个词元当量，实际由片段边界取整。

MusicRoPE 的小节索引、累计拍索引和潜帧索引都对应长序列中的音乐时间；单独截取 1 s 时，小节层级可能跨出该窗口，局部样本应放回完整乐曲中理解。反向采样阶段从高斯噪声开始，经 100 步 DPM++ 3M SDE 与 5.0 的比例做无分类器引导，最后由 VAE 解码成 44.1 kHz 立体声；推理时可根据给定 BPM 与拍号合成节拍/下拍信号，也可接收用户提供的信号。报告范围集中在离线生成配置。

### MusicRoPE 与 SegAlign 如何改变表示而不增加推理分支

#### MusicRoPE 的分层旋转

标准旋转位置编码只给每个潜帧一个线性位置。MusicRoPE 把头维 64 对应的 32 对旋转维拆为三组：8 对编码小节索引，8 对编码累计拍索引，16 对编码潜帧序列位置；三组基频分别为 2000、5000、10000。它直接改变自注意力查询与键的几何，并额外加入一个轻量的周期小节相位先验，注意力分支数量保持不变。训练集统计显示音轨时长中位数 162 s、BPM 中位数 120，因此小节索引约跨 26–118、拍索引约跨 97–403、潜帧约跨 1.4K–3.9K；较短索引范围使用较小基频，序列组保留 16 对以维持逐帧局部建模。

MusicRoPE 的分组方式及其相对位置相似度，决定了它能否把节拍层级带入注意力几何。

![原论文 Figure 2：MusicRoPE. (a) Bar/Beat/Sequence rotation groups (8/8/16) with bases θ=2000/5000/10000.](/audio-research-portal/images/papers/2612.34273/figure-2-0dbfd7cbc09ce70a.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：MusicRoPE 头部旋转维拆分与分组位置相似度：小节、节拍、序列组分别使用 2000、5000、10000 基频（原论文 Figure 2）。*

图中（a）显示 32 对旋转维按 8/8/16 分给小节、节拍、序列三组，基频依次为 2000、5000、10000；（b）中红线的小节组在较大区间保持高平台，橙线的节拍组呈阶梯推进，蓝线的序列组在 0–1 之间持续出现局部峰谷，并在黑色虚线查询附近达到接近 1 的值。图注把总体趋势概括为小节内平台、节拍级推进与单调距离衰减，但蓝线的可见走势包含局部峰谷，应理解为序列组保留局部逐帧位置感，另两组补充小节与节拍层级。

周期小节先验使用周期 P=8 的学习嵌入，意在让乐句周期中同一相位的位置共享结构亲和性。训练集片段长度中位数为 8 小节，90% 的片段跨 4–16 小节，因此默认 P=8；P=4 的消融更差，原文推测它施加了与片段周期不匹配的周期性，这是解释性判断。

#### SegAlign 的双余弦监督

SegAlign 只训练期启用。对一个跨潜帧区间 [s_k,e_k) 的片段，模型先对第 10 层隐藏状态做均值池化，再经过 1536→3072→3072→1024 的三层多层感知机，得到 1024 维片段表示 z_k；第 10 层来自对第 6、8、10、12 层的比较。随后施加两路余弦监督：外部对齐把 z_k 与冻结 GLAP 音频编码器对参考音频片段的嵌入拉近，条件自监督把 z_k 与冻结 Qwen 编码器对该片段输入文本的嵌入拉近。前者约束音频内容，后者防止条件语义在扩散目标中被稀释。

训练总目标是在扩散损失外加入两路对齐损失的权重和，权重 λ=0.3；SegAlign 在主训练收敛后再追加 5 轮、降低学习率执行，推理时删除模块。两个投影头增加约 35M 参数，推理链路中移除这些投影头。原文明确冻结 GLAP 音频编码器与 Qwen 片段文本编码器。

### 训练目标、冻结边界与反向采样路径

#### 训练阶段与冻结边界

训练数据包含 213,566 段器乐、共 10,254 小时，来自 MTG-Jamendo 与内部集合，音频为 44.1 kHz 立体声、最长约 180 s。标注链路包括 Essentia 的 BPM/调性、BeatNet 的节拍/下拍、SongFormer 的结构片段与片段 RMS，以及 MusicFlamingo 的文本描述。主模型在 8× NVIDIA H200 GPU 上训练，有效批大小 192，主训练 20 轮；AdamW 学习率 5×10⁻⁵、权重衰减 10⁻³、fp16 混合精度并使用指数滑动平均，目标采用 v-预测。每个条件在训练中独立丢弃，概率 p=0.3，以便推理时做无分类器引导。

训练与反向采样方向需要区分。训练方向使用预计算潜变量，向音频潜表示加噪并让模型预测扩散目标；反向采样方向才是推理时从高斯噪声开始，逐步去噪生成音频。训练中条件丢弃生成的无条件分支用于后续引导，推理阶段则按无分类器引导设置组合有条件与无条件预测。原文报告集中在扩散采样配置。

SegAlign 的监督在扩散主训练收敛后追加 5 轮，学习率 2×10⁻⁵、λ=0.3，并在第 10 层池化；它的两个投影头只在训练期存在。原文明确冻结 GLAP 音频编码器与 Qwen 片段文本编码器，Oobleck VAE 标为预训练。

#### 推理路径与接口模块

推理时，模型在给定条件与随机初始化下，用 100 步 DPM++ 3M SDE、无分类器引导比例 5.0 生成约 180 s 音频，原文报告在单张 H200 GPU 上约需 8 s、峰值显存 11.4 GB，再由 VAE 解码。节拍与下拍可由用户提供，也可根据指定的 BPM 与拍号合成。推理时移除 SegAlign，MusicRoPE 与各条件路径保留。RTF、分段流式延迟与低显存部署结果在报告范围之外；该数值对应单张 H200 与上述配置，消费级显卡表现属于外推范围。

StructPlanner 是接口模块，承担结构化转换，核心生成组件仍是 DiT。它用 Qwen3-14B 的 QLoRA 在 118K 个提示–规格对上微调，把简短、口语化或欠具体的自由文本转为 JSON 规格，字段涉及描述、调性、BPM、时长、拍号与片段。原文报告在 500 条提示上，JSON 有效率 100%，调性有效率 100%，基础 Qwen3-14B 为 37.4%。这只说明接口的结构化输出能力；生成音频与规格的符合程度需要另行评价。

### 客观与盲听结果：控制提升的收益和分布代价

#### 评测协议与客观结果

客观评测使用 Song Describer 非人声子集 586 个样本，约至 120 s，按 stable-audio-metrics 的流程计算。节拍、调性、RMS 与片段边界从参考音频用与训练标注相同的估计器提取。指标分四类：SongEval 感知指标以一致性为主要指标，另有音乐性、记忆性与清晰度；AudioBox-Aesthetic 评价审美；FAD 与 KL 衡量分布保真且越低越好；CLAP 与 MuLan 衡量文本–音频对齐且越高越好；控制遵循度用节拍 F1、调性准确率以及片段级 CLAPs、MuLans、RMSa、RMSρ 表示。除 10 名听众的盲听外，这些感知分数是自动或神经代理指标，与人工 MOS 属于不同评价方式。

公平性需按条件能力与时长解读。所有比较模型都以文本为条件，表中控件标记的是文本之外的附加条件；SAO (ft) 是在同一语料上微调的基线。多数基线受原生时长限制，例如 Stable Audio Open 的原生时长为 47 s，而论文也报告 120 s 的结果，因此跨时长比较需结合各自原生时长。对 SAO (ft) 与 ACE-Step 1.5，原文明确指出它们的片段级指标作为参考值，与同条件遵循得分分开解读。

在原文报告的结果中，加入节拍与调性、再叠加 MusicRoPE，使 MuseGran-Qo 的一致性从 SAO (ft) 的 2.971 提高到 3.407，调性接近完全正确；其节拍 F1 为 0.764，MuseGran-Co 为 0.780；其中 MuseGran-Co 的 0.780 高于 SAO (ft) 的 0.278 与 ACE-Step 1.5 的 0.328。MuseGran-Co 的片段条件使 RMSρ 从 MuseGran-Qo 的 0.333 提高到 0.711，但 RMSa 只到 0.435，说明相对动态轮廓比绝对能量档位更易被遵循。代价是 FAD 仍高于 SAO (ft)，原文推测显式节拍约束收窄了输出分布。

#### 盲听结果与图例观察

盲听采用 10 名听众、20 个提示、5 分制，提示覆盖多种风格，时长 45–167 s、均值 99 s。表内报告五个系统的四项平均分；置信区间与评分者间一致性属于报告范围之外。

|  | Coh.↑ | Rhy.↑ | Str.↑ | Overall↑ |
| --- | --- | --- | --- | --- |
| ACE-Step 1.5 | 3.85 | 4.03 | 3.18 | 3.00 |
| SAO (ft) | 3.98 | 3.95 | 3.65 | 3.13 |
| Basic (beat+key) | 3.83 | 3.95 | 3.33 | 3.30 |
| MuseGran-Qo | 4.53 | 4.65 | 3.80 | 4.00 |
| MuseGran-Co | 4.33 | 4.40 | 4.10 | 3.73 |

在展示分数中，MuseGran-Qo 的一致性 4.53、节奏 4.65、总体 4.00 高于表内其余四行，且原文报告其一致性、节奏相对 SAO (ft) 的 3.98、3.95 达到 p<0.05；MuseGran-Co 的结构分 4.10 高于其余四行，但原文称其相对 SAO (ft) 的 3.65 与 MuseGran-Qo 的 3.80 只是趋势，n.s.。基本节拍加调性版本被描述为听感较机械，MusicRoPE 加入后恢复到基线之上的主观评价。主表里的 FAD 与控制优势呈现取舍，显式控制伴随分布与部分感知代价。

控制可视化把输入条件与提取结果并排，可检查片段时间边界和动态轨迹是否落入生成音频。

![原论文 Figure 3：Multi-granularity control visualization (key, beat/downbeat, segment controls).](/audio-research-portal/images/papers/2612.34273/figure-3-559e5739fa2d3b6b.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 3：多粒度控制可视化：同提示下 MuseGran 变体与右侧两例的调性、节拍、片段和 RMS 输入输出对照（原论文 Figure 3）。*

左侧同提示两列图头分别为 MuseGran-Qo 与 MuseGran-Co，图注把前者称为仅加 MusicRoPE 的对照；两列显示的输入调性与提取调性均为 G 大调。片段控制行中，橙色条带是输入片段描述，青色条带是提取结果；MuseGran-Co 在这组示例里呈现更整齐的片段边界，底部蓝色生成 RMS 也在若干切换处更贴近橙色输入目标。右侧 2 例 MuseGran-Co 分别显示 E 大调到 E 大调、G 大调到 G 大调的调性对照。该图是选定示例，总体统计需结合定量结果解读。

### 渐进消融：节拍/调性与 MusicRoPE 的分工及其边界

#### 节拍/调性基线与 MusicRoPE

下方截取渐进消融中已展示的 SAO (ft) 与 Basic 两行及若干列，Basic 表示在标准 RoPE 下加入节拍与调性；表中范围限于这些行与列。

|  | Perceptual Coh↑ | Distributional FAD↓ | Temporal BF1↑ | Global Key↑ | CLAPs↑ | Segment-level MuLans↑ | Segment-level RMSa↑ | RMSρ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SAO (ft) | 2.971 | 89.95 | 0.278 | 0.092 | 0.318 | 0.129 | 0.264 | 0.216 |
| Basic (beat+key) | 3.327 | 169.23 | 0.846 | 0.986 | 0.318 | 0.161 | 0.245 | 0.306 |

从表内两行可见，Basic 把一致性从 2.971 提到 3.327、节拍 F1 从 0.278 提到 0.846、调性准确率从 0.092 提到 0.986，但 FAD 从 89.95 恶化到 169.23；片段 CLAPs 维持 0.318，MuLans 从 0.129 到 0.161，RMSa 从 0.264 降到 0.245，RMSρ 从 0.216 到 0.306。也就是说，显式节拍/调性是主要结构收益来源，同时带来分布收窄和绝对能量匹配的轻微代价。

正文进一步报告，MusicRoPE 相对 Basic 提高 CLAPs 约 13%，并改善感知与分布指标；代价是节拍 F1 从 0.846 降到 0.764。原文将其解释为从逐帧精确节拍匹配转向度量层级一致性的受控交换。统一基频方案的一致性为 3.344，仅加周期先验的标准 RoPE 为 3.272，低于 Basic 的 3.327，说明周期先验之外，分层拆分本身也起作用。P=8 优于 P=4，但 P=4 的不匹配周期性仍是推测性解释。

#### SegAlign、池化与条件编码器

SegAlign 的消融显示两路监督作用不同。外部对齐提高一致性并维持 RMSρ，GLAP 作为外部音频教师得到更高的 MuLans，MERT 则得到更低的 FAD，二者有互补倾向，作者最终选 GLAP。条件自监督单独使用会把 MuLans 从 0.258 提到 0.279，却使一致性从 3.279 降到 3.229；两路合并后一致性为 3.341、MuLans 为 0.282。等预算对照继续训练 5 轮并保持对齐损失关闭，只有一致性 3.271、MuLans 0.257，说明增益主要来自对齐监督，额外 5 轮本身贡献较小。

按固定时间窗池化的方案使 FAD 从约 103 恶化到 191，说明把片段边界硬压到固定窗口会破坏音乐结构对齐。设计消融还显示，全局使用 T5 与 GLAP、片段使用 Qwen 并经交叉注意力注入，是原文选择的折中；MuQ 得到更低 FAD 但感知质量较低，片段嵌入改为通道拼接虽略提高 CLAPs，却降低一致性和调性准确率。上述结果以汇总报告为主，方差与置信区间属于报告范围之外。

### 边界、代价与复现前提

#### 结论边界与部署代价

MuseGran 的证据支持一个有限结论：在长时器乐中，按粒度匹配条件路径、用 MusicRoPE 把小节与节拍层级写入注意力几何、再用训练期 SegAlign 缓解密集条件带来的表示稀释，可以在统一 DiT 中同时提供全局、片段与帧级控制。最稳固的收益来自显式节拍与调性，MusicRoPE 提供次级增量，SegAlign 则主要在一致性与片段条件保留之间做补偿。

从提示到音频的路径也说明了各条件的职责分工。StructPlanner 先把自由文本整理成结构化规格；全局文本通过交叉注意力注入，调性与时长以可学习嵌入置于序列前端，片段描述由 Qwen 编码后按时间段广播，再以交叉注意力进入生成器，而离散化的目标 RMS、节拍与重拍信号则沿帧轴拼接进带噪潜变量。片段级表示采用交叉注意力在实验中优于通道拼接，说明较粗的条件仍应保留独立的语义入口，逐帧拼接主要承担细粒度条件。

MusicRoPE 保持注意力分支数量不变，直接改变查询与键向量的旋转几何：32 对旋转维度按小节、节拍与序列分成 8∶8∶16，三组采用 2000、5000 与 10000 的基数，并在应用旋转后加入周期为 8 小节的小节相位先验。由此，同小节内的位置保持较高相似度，相邻拍保留推进次序，较长的序列组继续承担局部距离衰减；代价是逐帧节拍匹配被有意放宽，所以 BF1 会下降，而感知连贯性可以上升。

SegAlign 只在训练阶段工作。它按片段边界对第 10 层隐状态作均值池化，再经三层多层感知机投影为片段向量，并用外部音频嵌入对齐和 Qwen 条件嵌入自监督两类余弦相似度约束共同正则化；相关模块在基础训练收敛后追加 5 轮训练，推理时则完全移除。因此，它的作用发生在训练期，把条件语义写入中间表示，使条件语义从输入层延续到中间表示，减少被扩散目标稀释的机会。

边界同样清楚。BeatNet、SongFormer 与 MusicFlamingo 的自动标注误差会进入训练标签；SegAlign 依赖单层余弦对齐，只获得中等幅度改进；片段条件对 RMS 动态轨迹的控制强于对细粒度文本语义的控制。FAD 变差、质量取向版本与控制取向版本之间的取舍、盲听仅 10 名听众且缺少置信区间，都限制了外推。客观评测每个提示生成 1 个样本，采用随机初始化并保持单样本；训练固定种子 42，随机波动与提示选择的影响仍待量化。

部署上，约 180 s 音频在单张 H200 GPU 上约 8 s、峰值显存 11.4 GB 是报告条件；上述数值对应单张 H200 与给定配置，RTF、流式分段、缓存长度、前瞻窗口、消费级显卡与低精度部署在报告范围之外。StructPlanner 的 JSON 有效率衡量接口输出，音频与规格的符合程度需另行评价。数据清洗、参考条件提取与指标脚本仍是复现前提。

#### 复现与可用性

资源方面，论文列出了 MuseGran 的训练代码、模型权重与演示页地址，但尚无法确认这些作者资源已经公开可用；论文的评测流程还提到第三方 stable-audio-metrics 仓库；本次资源检查记录其链接可访问（HTTP 200），但这只说明链接可达，不代表已核验许可证、代码内容或可复现性。完整复现仍需训练集合、自动标注工具链、StructPlanner 使用的约 118,000 条提示–规格对以及补充材料齐备；代码、权重与可直接运行分属不同环节。

若后续确认这些资源公开可用，应按同一自由文本与相同的调性、时长、片段或节拍条件，对照试听 MuseGran-Qo、MuseGran-Co 与 SAO (ft)，并记录生成时长和条件设置。这样可把差异归因到条件粒度，并保持提示与时长一致。试听结论需在相同条件下另行验证，选例可视化用于展示控制行为。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：目标为 44.1 kHz 立体声器乐，最长约 180 s；预训练 Oobleck VAE 把音频转成 64 通道潜序列，时间下采样 2048×，潜帧率约 21.5 Hz；推理使用 100 步 DPM++ 3M SDE 与 5.0 的无分类器引导比例。原文未直接报告 RTF，也未给出前瞻或流式延迟。
- **训练与评测数据**：训练使用 213,566 段器乐、共 10,254 小时，来源为 MTG-Jamendo 与内部集合；音频 44.1 kHz 立体声，最长约 180 s。评测使用 Song Describer 非人声子集 586 个样本、约至 120 s；盲听为 10 名听众、20 个提示，提示时长 45–167 s、均值 99 s。
- **算力与训练耗时**：主模型在 8× NVIDIA H200 GPU 上训练，有效批大小 192，主训练 20 轮，SegAlign 追加 5 轮；训练使用预计算潜变量，原文称约 4× 加速。StructPlanner 的 QLoRA 训练硬件原文未披露。
- **核心超参数与配置**：24 层 DiT，嵌入维 1536，头维 64；MusicRoPE 把 32 对旋转维分成 8/8/16，基频 2000/5000/10000，周期小节先验 P=8。AdamW，主训练学习率 5×10⁻⁵、权重衰减 10⁻³、fp16 混合精度；条件独立丢弃概率 0.3；SegAlign 在约第 10 层池化，λ=0.3，再训练 5 轮，学习率 2×10⁻⁵。StructPlanner 用 Qwen3-14B 的 QLoRA，训练数据为 118K 提示–规格对。
- **推理速度与部署开销**：生成约 180 s 音频在单张 H200 GPU 上约需 8 s，峰值显存 11.4 GB；采样为 100 步 DPM++ 3M SDE，无分类器引导比例 5.0。原文未报告 RTF、分段流式延迟或消费级显卡表现。
- **开源产物与协议状态**：论文声称演示页、源代码与模型权重已在所列 GitHub 链接提供；证据将该链接归为第三方来源，不能据此确认作者资源当前可用。评测脚本另指向 stable-audio-metrics 第三方仓库；所给材料未见许可证、权重下载清单或一键运行说明。
- **附录与补充材料要点**：所给材料未见附录。原文仅提到补充材料含 StructPlanner 的细节、示例以及 500 条提示的定量评测，但补充材料未随本轮证据提供。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.34273v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一 120 秒公开评测中，显式拍点/调性控制与 MusicRoPE 使 Coherence 由 2.971 升至 3.407，并提高 Beat F1 与分段控制跟随。

- 核心优势：渐进消融、等预算对照、固定窗口与编码器/注入方式对照能直接核对 MusicRoPE、分段条件及 SegAlign 的增益与代价。

- 核心优势：单张 H200 上约 8 秒生成 180 秒音频、11.4 GB 峰值显存，且原文给出 100 步采样等推理口径。

- 主要短板：分布保真未同步改善：MuseGran-Qo 的 FAD 128.86、MuseGran-Co 的 103.10 均差于 SAO (ft)的 89.95，不能宣称全指标最优。

- 主要短板：盲听仅 10 名听者、20 条提示，未报告置信区间和检验细节，Structure 差异不显著，感知优势证据有限。

- 主要短板：条件由参考音频经同款估计器提供，未验证拍点/调性缺失、估计误差和分布外语料；180 秒仅 78 个内部样本。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
