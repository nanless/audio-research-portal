---
title: "CURVE2MELODY: SKETCH-GUIDED MELODY GENERATION"
date: 2026-11-28
draft: false
description: "针对手绘轮廓加单小节上下文生成下一小节的因果任务，Curve2Melody 以三次样条一阶导数替代相对音高函数，结合两编码器三解码器变分自编码器实现轮廓与节奏匹配提升，在爱尔兰民谣过滤数据上超越 Draw and Listen 基线，代价是评估依赖模拟曲线与动态时间规整等代理指标且风格与时域范围受限。"
tags: ["变分自编码器", "音乐", "符号音乐生成"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "手绘曲线引导的因果旋律续写：Curve2Melody 的样条轮廓与轻量结构"
paper_digest_original_title: "CURVE2MELODY: SKETCH-GUIDED MELODY GENERATION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24022229"
paper_digest_workbench_source_sha256: "c8831860d5978b0add31eeff126bdf71b8ce3318535ded2267a8cb8809762800"
paper_digest_workbench_record_url: "https://zenodo.org/records/24022229"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24022229/files/Paper_80.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对手绘轮廓加单小节上下文生成下一小节的因果任务，Curve2Melody 以三次样条一阶导数替代相对音高函数，结合两编码器三解码器变分自编码器实现轮廓与节奏匹配提升，在爱尔兰民谣过滤数据上超越 Draw and Listen 基线，代价是评估依赖模拟曲线与动态时间规整等代理指标且风格与时域范围受限。"
paper_digest_reader_sections: [{"heading":"从前后补洞到单小节因果续写的手绘旋律任务","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两编码器三解码器与逐小节递归的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"样条几何基础：控制点与控制多边形如何约束曲线","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"轮廓处理链路：从 512 点曲线到导数向量的编码解码","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"数据构造、四项损失与三组实验的训练边界","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"轮廓与节奏匹配提升成立的协议与代价","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与工程选型含义","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"JORDA I CUSTAL, Cristina"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"KELKAR, Tejaswinee"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"FASCIANI, Stefano"}]
paper_digest_abstract_sha256: "4473ffca3b0cf719dfe46da264631df8d6fda8fb6fbe5d58266266995081d90e"
paper_digest_sidecars: {"citation.bib":{"sha256":"d65d37c5d7d53414109beff6fb5c4562be20be16124b6cb84ea9c87cebf8db05","url":"/audio-research-portal/client/papers/2026-11-28/conference-a455d610ffa0e836a60f8050/citation.bib"},"citation.json":{"sha256":"1ae3330a2dcedacf71b0ca8f031d5d0829bcfbcdfdf2bd4e8e0a914885eb88f8","url":"/audio-research-portal/client/papers/2026-11-28/conference-a455d610ffa0e836a60f8050/citation.json"},"citation.ris":{"sha256":"3af9cfcc5616be2d741fa6a6c61fc3d3908cfb2cee2f373d8de1f0b9586eccf3","url":"/audio-research-portal/client/papers/2026-11-28/conference-a455d610ffa0e836a60f8050/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ffffff45ced9bb46ff5117a90871645c3e4665093506c5d1cb0ec15be98665c9","url":"/audio-research-portal/client/papers/2026-11-28/conference-a455d610ffa0e836a60f8050/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24022229"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24022229"
paper_digest_conference_doi: "10.5281/zenodo.24022229"
paper_digest_conference_record_url: "https://zenodo.org/records/24022229"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24022229/files/Paper_80.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0fb68e399cd10599a1a39689271f78f0a419d51a22c2deb98358749478ca0b79"
paper_digest_api_reader_plan_sha256: "274d3db54993295d6cec3c81d234b31795b1d9d3026cae4ec5e7d9e705502493"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "51451939c9a5b8ad57a09a9ad990f67840dcf67d64371b631c97f58a8874d610"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fea68938620529cf7ad6bd71fa2fcd7053459d8b0c457d65de9081f8d46305e1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8257183243ff2b98f8d7d6a5397f844004f6bcfbd21d1093df98ccc66e687d98"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c0d918b7031e25bb05de18d1cc93f0cb5b1887ac150132e591e06479fe620520"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.vae","label":"变分自编码器"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "变分自编码器"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 手绘曲线引导的因果旋律续写：Curve2Melody 的样条轮廓与轻量结构

> 英文题目：*CURVE2MELODY: SKETCH-GUIDED MELODY GENERATION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24022229`
> DOI：`10.5281/zenodo.24022229`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24022229) · [官方 PDF](https://zenodo.org/api/records/24022229/files/Paper_80.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 6.0/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- JORDA I CUSTAL, Cristina：机构信息未能从会议 PDF 纯文本可靠映射
- KELKAR, Tejaswinee：机构信息未能从会议 PDF 纯文本可靠映射
- FASCIANI, Stefano：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** Curve2Melody 处理单声部 4/4 拍、约 2 个八度音域的单小节符号旋律生成，输入为 1 个前文小节提供的调性、音域与节奏模式加 1 条手绘轮廓，输出为跟随轮廓走向的新小节，可递归作为下一次上下文。现有 Draw and Listen 面向前后双小节补全，最多接受 pitch 曲线、rhythm 曲线与 2 个滑动条共 4 类用户输入，相对音高函数为 512 点归一化向量，模型庞大且非因果，难以直接用于仅凭过去生成任意长度乐段的创作流程。轮廓虽为时间的单变量函数，但直接以高维采样点为条件易引入局部抖动与过拟合，且节奏需用户额外指定，增加了使用负担。

**核心思路与方法架构：** 与最接近基线相比，本文保留变分自编码器（variational autoencoder, VAE）多任务思想，改为仅用单过去小节的因果条件与单条音高曲线输入，并以样条导数替代原始 512 点函数，同时将编码器与解码器规模同步压缩。单条样本流为上下文小节的 48 个位置 MIDI 向量与第二小节提取的 512 点相对音高函数，经最小二乘拟合得到 12 个控制点三次 B 样条、8 个内部结点与长度为 16 的结点向量，再取一阶导数在 256 个或 512 个等间隔点采样为 Xcurve。曲线编码器为一维卷积神经网络（convolutional neural network, CNN）残差块堆叠，上下文编码器为 128 维嵌入加 2 层双向门控循环单元（gated recurrent unit, GRU），分别得到 85 维潜变量 Zp 与 Zc。音高解码器以 Zp 在 24 个等分位置输出 7 级量化音程 Tpitch，MIDI 解码器拼接 Tpitch 与 Zc 在 24 个位置输出 130 类词元 Tmidi，色度解码器以线性层从 Zc 输出 12 维 Vchroma，逐小节生成并可递归扩展，几何拟合抑制了采样密度与局部波动的影响。

**关键实验与核心代价：** 在 455,766 个过滤后爱尔兰传统音乐双小节片段加 1,000 个 C4 到 B5 随机合成片段的合并集上，按 70%、20%、10% 划分训练、验证与测试，并在测试集重复 1,000 次随机抽取 M_11 作上下文、M_22 作输入曲线与真值，以动态时间规整（dynamic time warping, DTW）代价越低越好与调性一致率越高越好衡量相关小节。对最强可比基线 Draw and Listen，原文指标 Pitch matching with rhythm enforcing 从 6.1 ± 5.2 降至最终 Experiment 3 的 1.3 ± 1.4，Rhythm matching 从 8.4 ± 13.1 降至 0.2 ± 0.7，Context matching 从 86% 升至 93%，其中 Experiment 1 与 Experiment 2 的同列数值分别为 1.8 ± 1.6、1.4 ± 1.4 与 0.9 ± 1.4、0.4 ± 1.0 与 95%、94%，证实样条导数替换带来主导收益。主导压缩将可训练参数从 581,220,741 个降至 17,571,973 个，训练耗时从约 1 周降至约 3 天，代价是相关调性一致率较 Experiment 1 的 95% 微降至 93%，论文亦未提供平均意见分（mean opinion score, MOS）等听测验证。

**适用边界与深读导览：** 结论成立前提限于单声部 4/4 拍、约 2 个八度、单小节分辨率与合成曲线输入，未覆盖真实手绘抖动、多小节长程依赖、休止符建模与非爱尔兰风格泛化，也未实测推理时延与部署成本。论文未提供可试听演示页，仅在脚注给出代码仓库链接，无法对照听感验证轮廓跟随与风格保持。欲深究 B 样条基函数与钳位结点定义、总损失四项构成与变分贝塔加权，可查阅下方方法概述和架构与细节详述对应公式及超参数说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/CrisJorda/melodic-contour-generation-based-on-sketches> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从前后补洞到单小节因果续写的手绘旋律任务

旋律同时携带音高起伏、层级结构与风格习惯，允许用户参与的生成更难兼顾可控性与音乐性。轮廓描述旋律在时间上的上行与下行趋势，抓住整体走向而忽略 exact 音符细节，婴儿早期即对这类起伏敏感。手绘曲线因此成为直观输入，用户先给出大致形状，模型再填充具体音符并保留整体趋势。

Curve2Melody 把任务定义为因果续写。输入包含两部分，一是用户手绘的一条音高趋势曲线，二是紧邻的前一个小节，要求单声部、4/4 拍、约两八度音域。输出是紧随其后的一个新小节，要求跟随曲线走向，同时从前一小节继承调性、音区与节奏习惯。新小节可作为下一轮上下文，从而递归拼出任意小节数的乐段。

已有主流路线存在具体瓶颈。Draw and Listen 属于前后补洞，需要过去与未来两个上下文小节，并允许音高曲线、节奏曲线与两个全局偏移共 4 类输入，编码器与上下文维度较大。MIDI-Draw 只需音高曲线但节奏结构固定，Drawlody 只需曲线图像且长度灵活，但对调性上下文约束较弱。补洞结构本身非因果，无法直接用于逐小节向前创作。

本文的改动集中在输入与因果性。模型只保留过去一个小节作为上下文，不再需要未来小节，用户输入压缩为单一音高曲线，节奏完全由上下文推断而不再由用户指定。相对音高函数原本是 512 点归一化向量，本文先拟合三次样条再取一阶导数作为输入，绝对高度被去除而斜率保留。这种几何正则与单上下文共同支撑后续超过 30 倍的参数缩减。

### 两编码器三解码器与逐小节递归的总体流程

下图给出系统总体数据流，建议沿左侧两路输入向右侧生成小节阅读，重点观察音高引导与上下文信息在何处汇合，以及独立的和声分支如何约束潜空间。

[![原论文 Figure 3：Diagram of the model architecture, showing two encoders, one for the processed input curve and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-3.png)

*论文图 3：双编码器三解码器总体结构，从手绘曲线与上下文小节到音高序列与 MIDI 小节的汇合路径（原论文 Figure 3）。*

像素中左侧上方为蓝色起伏的 Drawn curve，经黄色 Contour processing 得到 \(X_{curve}\)，进入绿色 Encoder curve 后得到紫色 \(Z_{p}\)，再经蓝色 Decoder pitch 得到 \(T_{pitch}\)。下方五线谱 Context measure 经 \(X_{context}\) 进入 Encoder context 得到 \(Z_{c}\)，\(T_{pitch}\) 与 \(Z_{c}\) 在加号节点拼接后进入 Decoder MIDI，输出 \(T_{midi}\) 与右下 Generated measure，同时 \(Z_{c}\) 另有一路经 Decoder chroma 得到 \(V_{chroma}\)。

与最近基线相比，保留的是变分自编码器加多解码器的多任务思想，替换的是输入规格与上下文数量。原文 4 个输入压缩为一个曲线输入，双小节上下文压缩为单小节上下文，512 点相对音高函数替换为 512 点或 256 点样条导数。曲线编码器仍为一维卷积残差结构，上下文编码器仍为嵌入加双向门控循环单元，但隐维度与残差块数随输入缩减而下调。

一个贯穿的张量流可概括为曲线支路与上下文支路的汇合。曲线支路输出 85 维 \(Z_{p}\)，解码为 24 个偶数位置上的音高区间序列，每个位置量化为 7 个等级，仅作走向引导。上下文支路同样输出 85 维 \(Z_{c}\)，两者拼接后解码为 130 类 MIDI 序列，包含 0 至 127 音高、128 保持与 129 休止，排布在 24 个位置网格上。\(Z_{c}\) 还经线性层映射为 12 维色度向量，约束可能出现的音级集合。

推理时系统按小节递归执行。用户给定初始小节与第一条曲线，模型生成下一小节，该结果直接成为下一轮的上下文，配合下一条曲线继续生成。这种设计不需要未来信息，适合实时交互与分段构思，但也意味着早期小节的调性与节奏偏差会向后传递，上下文单小节窗口无法纠正长程结构漂移。

### 样条几何基础：控制点与控制多边形如何约束曲线

下图为理解样条表示的几何起点，左侧为二次样条，右侧为三次样条，建议对比折线顶点与平滑曲线的贴合关系，以及三次曲线在转折处的跟随能力。

[![原论文 Figure 1：A quadratic spline (left) and a cubic spline (right), with their corresponding control polygon…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-1.png)

*论文图 1：二次与三次样条及其控制多边形对照，折线顶点约束平滑曲线的整体走向（原论文 Figure 1）。*

像素中两幅子图横轴均为 0 至 6，左侧纵轴约 -2 至 3，右侧纵轴约 -3 至 5。黑点为控制点，直线段连接构成控制多边形，弯曲细线为拟合样条。左侧二次曲线整体较圆滑，在 2 与 3.5 附近的高点处与折线存在明显间隙，右侧三次曲线在 1 至 2 的尖峰与 5.3 附近的峰处更贴近折线顶点，但在陡峭下降段仍保持平滑过渡。

三次 B 样条由次数 \(k\)、控制点集合与节点向量三者决定，节点向量长度满足控制点数加次数加 1。采用钳位节点向量时首尾 \(k + 1\) 个节点分别重合于区间端点，内部节点严格递增。本文拟合使用 12 个控制点、三次基函数与 8 个内部节点，节点向量长度为 16。控制多边形为连接控制点的折线，属于中间几何结构，不直接送入网络。

关键在于控制点只用作间接参数。模型不对控制点坐标直接编码，而是先以最小二乘准则把样条拟合到连续相对音高函数，使全局误差最小，再对拟合样条求一阶导数并等距采样，得到长度由 \(spline\_derivative\_len\) 决定的 \(X_{curve}\)。导数只携带斜率与转向信息，对采样密度与局部抖动更稳健，同时保留整体走向，起到几何正则作用。

### 轮廓处理链路：从 512 点曲线到导数向量的编码解码

下图展示同一旋律的 3 级轮廓表示，建议先看中幅两条曲线的重合度，再看下幅导数点列的正负摆动，以建立平滑与斜率之间的直觉。

[![原论文 Figure 2：Three contour representations of a melody.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-2.png)

*论文图 2：同一旋律的相对音高函数与拟合样条对照，以及样条一阶导数表示的斜率变化（原论文 Figure 2）。*

像素顶部为 4/4 拍五线谱，中幅横轴为归一化时间 0 至 1.0，纵轴为归一化音高 -1.0 至 1.0，紫色带点线为相对音高函数，橙色粗线为拟合样条，两者在 0 至 0.6 段几乎重合，在 0.7 与 0.85 附近样条略平滑。下幅横轴同样为归一化时间，纵轴为归一化音高变化率约 -2.5 至 6.5，绿色点列先负后正，在 0.6 与 0.92 附近形成两个深谷，在末端快速上冲。

处理链路按序推进。第二小节旋律先经分段线性插值得到 512 点序列，纵轴为 MIDI 音高，再经归一化截止频率 1/50 的 5 阶 Butterworth 低通滤波平滑，减去区间中点并除以 12 实现归一化。第一小节上下文保留为 48 个位置的 MIDI 向量。归一化曲线经最小二乘拟合得到三次样条，对其一阶导数在 256 或 512 个等距位置采样，即得模型实际输入，实验 2 取 512 点，实验 3 取 256 点。

编码解码参数与输入缩减联动。曲线编码器为含残差连接的一维卷积网络，每块含核尺寸 1、3、1 的三层卷积与 LeakyReLU，块数由 \(n\_layers\_encoder\) 决定，实验 1 与实验 2 为 7，实验 3 为 2。上下文编码器为 128 维嵌入加两层双向门控循环单元，隐维度从 2048 降至 512。两编码器末端经均值方差重参数得到 85 维潜向量，音高与 MIDI 解码器均为两层单向门控循环单元加线性层，隐维度同样从 2048 降至 512，色度解码器为 12 维线性层。

### 数据构造、四项损失与三组实验的训练边界

训练数据主体来自爱尔兰民谣转录，过滤保留满足单声部、4/4 拍与约两八度约束的曲调，切分为不重叠双小节片段，共 455,766 个样本，分辨率为 128 种音高，最小时值对应十六分音符。为弥补完整两八度大跳样本不足，另构造 1,000 个合成片段，在 C4 至 B5 的两八度 MIDI 范围内为每十六分音符随机赋值。双小节中第一小节作上下文，第二小节提取相对音高曲线作监督真值。

训练目标为四项损失之和，分别对应最终 MIDI 序列的交叉熵、中间音高序列的交叉熵、色度向量的二元交叉熵，以及两潜向量的 KL 散度加权和。KL 部分对 \(Z_{p}\) 与 \(Z_{c}\) 各自按均值方差计算，再以变分系数 0.1 加权。该设计使上下文潜空间同时承担和声学习，曲线潜空间专注走向引导，梯度经三解码器回流至各自编码器。

3 组实验构成递进对照。实验 1 沿用相对音高函数与原架构参数，可训练参数为 581,220,741 个，训练约 1 周，作为适配因果任务后的基线。实验 2 保持参数不变，仅把输入换为 512 点样条导数，引入样条拟合的几何正则，约 3 天在 60 个轮回早停。实验 3 进一步把导数降至 256 点，残差块降至 2，上下文与解码器隐维度降至 512，可训练参数降至 17,571,973 个，约为前者的三十多分之一，训练同样约 3 天。

优化与硬件边界明确。实现基于 Python 与 PyTorch，music21 处理符号数据，scipy 计算样条插值，dtaidistance 用于评估。数据按 70% 训练、20% 验证、10% 测试划分，Adam 优化器固定学习率 0.00003，批大小 128，最多 100 个轮回，早停耐心 10 个轮回。工作站为 Intel Core i9-14900KF 24 核 CPU、192 GB DDR5 内存与 NVIDIA GeForce RTX 4090 24 GB GPU。冻结与更新边界为端到端训练上述编码解码参数，样条拟合与滤波等预处理不参与梯度更新。

### 轮廓与节奏匹配提升成立的协议与代价

#### 评测协议与参考基线的公平性前提

评测重复 1,000 次随机抽样，每次抽两个双小节样本，记为 M_11、M_12 与 M_21、M_22。以 M_11 作上下文，M_22 提取的相对音高函数既作输入又作真值，生成记为 M_3。音高与节奏相似度用动态时间规整计算对齐代价，数值越小表示形态越接近。节奏真值表示为 16 个十六分音符位置的 0 起音、1 保持、2 休止向量，评测时按该向量对生成序列做掩码以强制节奏，分别报告强制前后代价。调性一致性以 Krumhansl 算法从上下文估计调，按生成音符中属于该调音级的百分比报告，越高越好。无关旋律 M_12 与 M_3 的代价以及 M_11 与 M_12 的调性占比作为参照。

下图为一次评测实例的像素对照，建议先看两行谱例第二小节的差异，再看底部 3 条曲线的贴合形态。

[![原论文 Figure 4：Example of the evaluation process.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/1253a9dd1698/figure-4.png)

*论文图 4：以 M_11 为上下文与 M_22 为真值的评测实例，以及三条相对音高函数的形态对比（原论文 Figure 4）。*

像素上行左侧标注 M_11，右侧标注 M_22，下行左侧同样为 M_11，右侧为 M_3，均为 4/4 拍单声部谱例。底部横轴为归一化时间 0 至 500，纵轴为归一化音高 -1.0 至 1.0，绿色实线为真值，橙色虚线为预测，紫色虚线为节奏强制后预测，三者在 0 至 150 的下降段几乎重合，在 150 至 300 段紫色略低于绿色，在 400 后橙色与紫色均略高于绿色，整体呈先降后升的碗形。

#### 无关旋律参照与相关旋律主结果

下表为无关旋律参照结果，列为 Draw and Listen 与实验 1 至实验 3，行为强制前后音高代价、节奏代价与调性占比，表前说明已交代方向为代价越小越好、调性百分比越大越好。

| Metric | Draw and Listen | Experiment 1 | Experiment 2 | Experiment 3 |
| --- | --- | --- | --- | --- |
| Pitch matching without |  |  |  |  |
|  | – | 4.8 ± 3.0 | 4.6 ± 2.9 | 4.5 ± 2.8 |
| rhythm enforcing |  |  |  |  |
| Pitch matching |  |  |  |  |
|  | 54.6 ± 38.3 | 4.7 ± 3.2 | 4.5 ± 3.1 | 4.5 ± 3.0 |
| with rhythm enforcing |  |  |  |  |
| Rhythm matching | 53.8 ± 61.3 | 1.2 ± 1.5 | 1.6 ± 1.6 | 1.7 ± 1.6 |
| Context matching | 87% | 96% | 96% | 95% |

该精简展示对应原文参考表，当前展示列中节奏代价以实验 1 的 1.2 ± 1.5 为最小，实验 2 的 1.6 ± 1.6 与实验 3 的 1.7 ± 1.6 反而回升，说明轻量化并未在无关参照的节奏维度单调获益。音高强制后代价从基线 54.6 ± 38.3 大幅降至 4.5 附近，调性占比从 87% 升至 95% 至 96%，但标准差仍大，例如节奏基线标准差达 61.3，表明样本间波动剧烈，平均值需结合离散度理解。

下表为相关旋律主结果的手工整理，覆盖原文相关表的全部四行指标，数值与单位与原文一致，强制前实验 3 以横线表示未报告。

| 指标 | Draw and Listen | Experiment 1 | Experiment 2 | Experiment 3 |
| --- | --- | --- | --- | --- |
| Pitch matching without rhythm enforcing | 1.6 ± 1.5 | 1.3 ± 1.3 | 1.3 ± 1.4 | – |
| Pitch matching with rhythm enforcing | 6.1 ± 5.2 | 1.8 ± 1.6 | 1.4 ± 1.4 | 1.3 ± 1.4 |
| Rhythm matching | 8.4 ± 13.1 | 0.9 ± 1.4 | 0.4 ± 1.0 | 0.2 ± 0.7 |
| Context matching | 86% | 95% | 94% | 93% |

相关表中改进最显著的是节奏与强制后音高，节奏代价从 8.4 ± 13.1 降至 0.2 ± 0.7，强制后音高从 6.1 ± 5.2 降至 1.3 ± 1.4。样条替换带来跨指标小幅增益，但相关调性从实验 1 的 95% 微降至 94% 与 93%，参考调性也从 96% 微降至 95%，属于为压缩付出的轻微代价。全表未见人工听测，仅有动态时间规整与调性占比两类代理指标，且方差与听众规模均未按置信区间报告，不能直接等同于听感偏好。

### 假设边界、未验证条件与工程选型含义

结论成立依赖明确假设。数据限定为单声部、4/4 拍、约两八度、单小节上下文与单小节生成，训练缺少休止的真实建模，节奏完全来自上下文推断，用户无法独立控制疏密。相对音高提取依赖分段线性插值加低通滤波与归一化，样条拟合用 12 个控制点与 8 个内部节点，这些超参与 256 或 512 采样长度共同决定正则强度，更换风格或拍号需重新验证。

3 类条件未经验证。评估输入为从第二小节合成的模拟曲线，并非真实手绘，线条抖动与夸张起伏未被覆盖。指标仅为动态时间规整对齐代价与调性音级占比，后者原文已承认不足以评估上下文贴合，且无 MOS 或偏好测试，神经代理与人工听感背离风险未被检验。数据集主体为爱尔兰民谣，跨风格多样性不足，超过一小节的长程结构与休止生成均列为未来工作。

复现需区分三件事。论文脚注给出代码链接，本次收到的第三方链接当前可达，但这只说明该链接可访问，不证明作者官方长期维护，权重下载与一键运行状态原文未披露。复现应严格还原 48 位置上下文网格、24 位置生成网格、7 级音程引导与 130 类 MIDI 词表，以及 Butterworth 滤波与最小二乘样条拟合顺序，否则轮廓对齐结果不可比。

工程选型上，若需要因果交互、单曲线输入与轻量部署，实验 3 的 17,571,973 个参数在相关节奏与强制后音高上最优，且训练约 3 天，适合业余创作与教学演示。若对调性保持要求苛刻，需注意 95% 至 93% 的轻微下滑，并以真实手绘收集用户评价补足代理指标缺口，再决定是否引入更多控制参数或 Transformer 长程建模。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文为符号化 MIDI 研究，不涉及音频采样率与帧移，上下文为 48 个位置每小节，生成网格为 24 个位置每小节，每拍细分为 6 个非均匀 tick。
- **训练与评测数据**：爱尔兰民谣过滤后不重叠双小节片段 455,766 个，另加 1,000 个 C4 至 B5 范围随机音高的合成片段，划分 70% 训练 20% 验证 10% 测试，单声部 4/4 拍约两八度，最小时值对应十六分音符。
- **算力与训练耗时**：Intel Core i9-14900KF 24 核 CPU，192 GB DDR5 5200 MHz 内存，NVIDIA GeForce RTX 4090 24 GB GPU，Ubuntu 24.04 LTS，实验 1 约 1 周，实验 2 与实验 3 各约 3 天。
- **核心超参数与配置**：Adam 优化器固定学习率 0.00003，批大小 128，最多 100 个轮回，早停耐心 10 个轮回，潜向量 85 维，嵌入 128 维，残差块 7 或 2，GRU 隐维度 2048 或 512，变分权重 0.1。
- **推理速度与部署开销**：原文未披露延迟与 RTF，实验 1 与实验 2 为 581,220,741 个可训练参数，实验 3 为 17,571,973 个可训练参数，推理为逐小节递归生成。
- **开源产物与协议状态**：原文脚注给出代码链接，本次收到的第三方链接当前可达，该可达性仅说明链接可访问，不等同于作者官方持续维护，权重与演示是否提供原文未披露。
- **附录与补充材料要点**：原文未设独立附录，参考文献覆盖变分自编码器与动态时间规整等方法来源，失效案例与超参敏感性原文未系统披露。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 6.0/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24022229`
- 会议来源：[官方记录](https://zenodo.org/records/24022229) · [官方 PDF](https://zenodo.org/api/records/24022229/files/Paper_80.pdf/content)
- DOI：`10.5281/zenodo.24022229`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以12控制点三次B样条一阶导数替代512点相对音高函数，几何正则保留走向并抑制局部抖动与采样密度影响。

- 核心优势：参数从581220741降至17571973超30倍，训练约1周降至约3天且相关节奏代价降至0.2±0.7保持轮廓跟随。

- 核心优势：采用Experiment1基线适配、Experiment2仅换表示、Experiment3再压缩的直接对照及相关与参考双轨DTW验证区分力。

- 主要短板：未提供MOS等真人听测与代理指标，仅以DTW代价宣称轮廓跟随，无法验证人类感知优劣且合成曲线未反映真实手绘抖动。

- 主要短板：以单过去小节因果条件递归生成却未报告RTF、算法前瞻、帧延迟与推理硬件实测，工程声明缺实测支撑。

- 主要短板：原Draw and Listen为前后双小节补全而本文为单上下文因果生成，任务不同条件直接对比需谨慎且Experiment3无约束音高缺失。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
