---
title: "ACMAudio: Navigating Reference-Induced Desynchronization in Audio-Conditioned Video-to-Audio Generation"
date: 2026-12-09
draft: false
tags: [视频到声音生成, 流匹配, 音视频, 人类参与评测]
categories: [论文速递]
description: "针对参考音频注入导致音画失同步的问题，ACMAudio 以三模态对齐的 PEAV 编码替换割裂编码并把文本填充预算转给 32 个参考令牌，在 FoleyBench 与 VGGSound-test 的检索参考场景取得贴合度与同步性的帕累托最优点，代价是无参考时对空嵌入的依赖加深与远距离音色迁移仍失效。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10648"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "参考音色与画面同步兼得：ACMAudio 的对齐编码与预算重分配"
paper_digest_original_title: "ACMAudio: Navigating Reference-Induced Desynchronization in Audio-Conditioned Video-to-Audio Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10648v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10648v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10648v1.pdf"
paper_digest_primary_task: "视频到声音生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对参考音频注入导致音画失同步的问题，ACMAudio 以三模态对齐的 PEAV 编码替换割裂编码并把文本填充预算转给 32 个参考令牌，在 FoleyBench 与 VGGSound-test 的检索参考场景取得贴合度与同步性的帕累托最优点，代价是无参考时对空嵌入的依赖加深与远距离音色迁移仍失效。"
paper_digest_reader_sections: [{"heading":"参考音频注入为何引发失同步：任务定义与既有路线的双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三模态对齐底座与预算重分配的全模型数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自适应令牌重采样与全局帧级条件的分工设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"检索构造、冻结优化与联合引导推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双基准三场景下的分布贴合、同步稳定性与听测结论","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"预算扫参、编码器替换与重采样器消融的帕累托验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"残余失同步、远距离失效与工程选型边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sogang University, Republic of Korea"],"name":"Insung Lee"},{"affiliations":["NC AI Co., Ltd, Republic of Korea"],"name":"Minsu Kang"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Taeyoung Jeong"},{"affiliations":["Sogang University, Republic of Korea"],"name":"HaeJun Yoo"},{"affiliations":["Sogang University, Republic of Korea","NC AI Co., Ltd, Republic of Korea"],"name":"Namhyun Cho"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Du-Seong Chang"},{"affiliations":["Sogang University, Republic of Korea"],"name":"Myoung-Wan Koo"}]
paper_digest_abstract_sha256: "273f9c0fb8fb5f37d56a41b8132a17e2ce15ae78d8d3fde129c613fdfc0a2b60"
paper_digest_sidecars: {"citation.bib":{"sha256":"04029376dc12a500ebd95e99a71e716cb63ed5e3ffc1ef83098a30be9e479371","url":"/audio-research-portal/client/papers/2026-12-09/2612-10648/citation.bib"},"citation.json":{"sha256":"d3db254eaed93d8b8a684aa33da31e246d45f9f734af7c268e217adafb20210e","url":"/audio-research-portal/client/papers/2026-12-09/2612-10648/citation.json"},"citation.ris":{"sha256":"c6c0c2431d8c1a332717088ce4cd0b5b776e4e82306b461aa295d8c9541bb5d9","url":"/audio-research-portal/client/papers/2026-12-09/2612-10648/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f04b098cb41eb19add49be2517d7ce66921d46449d491954281c93a9537dc868","url":"/audio-research-portal/client/papers/2026-12-09/2612-10648/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5eb9445fbdfc04be4b0d5aaf199cf4952c555bc359f0b331a14b68cb8015ea96"
paper_digest_api_reader_plan_sha256: "9327323602bae2e8f2bc75f412cdd975b08d0719ba1bb7ada0136785d136995e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1cf618ebcb6bc4c06762ad3c61d9baa4a8a135bb7a0a5b3bae68f9fecba1e4d0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "6828ed04c0772ef7c6999c0aa860beeae1b517896b10d7d7c2295f87da94c550"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6455deb0facde1ed0596bc1ef4cdeb062d64038021d6ac7b35225f554aa745d9"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e22e61c72f73bb7050e040313d862bc0498c782b133ba68ca7d092a081fdc792"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 参考音色与画面同步兼得：ACMAudio 的对齐编码与预算重分配

> 英文题目：*[ACMAudio: Navigating Reference-Induced Desynchronization in Audio-Conditioned Video-to-Audio Generation](https://arxiv.org/abs/2612.10648v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.2/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Insung Lee：Sogang University, Republic of Korea
- Minsu Kang：NC AI Co., Ltd, Republic of Korea
- Taeyoung Jeong：Sogang University, Republic of Korea
- HaeJun Yoo：Sogang University, Republic of Korea
- Namhyun Cho：Sogang University, Republic of Korea；NC AI Co., Ltd, Republic of Korea
- Du-Seong Chang：Sogang University, Republic of Korea
- Myoung-Wan Koo：Sogang University, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 音频条件视频到声音生成输入为 8 秒视频、一段参考音频与文本提示，输出为 44.1 kHz 波形，要求既跟随视频时间结构又具备参考的声学特征。现有路线存在两处缺陷，一是参考表征与其它条件不对齐，AC-Foley 经压缩重建导向的变分自编码器隐变量在联合注意力之外注入，语义含量不足，ControlFoley 仅用单个 CLAP 词元注入且视频与文本编码器至多两两对齐，互对齐需在生成训练中补学，二是参考自带与视频无关的时间包络，进入联合注意力后与视频信号竞争，注入参考反而拉低音画同步，作者称之为参考诱发去同步（Reference-Induced Desynchronization，RID）。

**核心思路与方法架构：** 实质增量是保留 MMAudio 的流匹配与 MMDiT 加 DiT 主干不变，将非对齐条件替换为视频、音频、文本联合对比预训练的 PEAV 大版编码器，并把填充文本浪费的预算转给扩展后的参考流。8 秒视频按 10 FPS 得到 80 个视频词元，参考按 25 Hz 得到 200 个音频特征并经可学习查询聚合为固定 32 个词元，文本同样压缩为 32 个词元，训练字幕有效词元均值 11.27、中位 10、95 分位 21、99 分位 29、最大 70，故 32 已覆盖绝大多数。与约 345 个 43.07 Hz 的 40 通道隐变量词元一起进入 7 层 MMDiT 联合注意力，再经 14 层 DiT 只处理隐变量流，PEAV 与变分自编码器和 BigVGAN 声码器全程冻结，训练回归线性插值的恒定速度，推理用 25 步常微分方程求解与 4.5 倍无分类器引导合成波形，总条件预算 144 个词元与基线的 141 个至 142 个词元基本持平。

**关键实验与核心代价：** 在 FoleyBench 检索参考场景下，弗雷歇距离 PaSST 版（Fréchet Distance on PaSST，FDPaSST ↓）为 62.21，低于 ControlFoley 的 85.97 与 AC-Foley 的 86.69，语义对齐指标 ImageBind 分数（IB ↑）为 29.64，高于对照的 23.87 与 22.93，参考依从指标 LAION-CLAP 相似度（L-CLAP ↑）为 73.90，高于对照的 71.39 与 65.59。主导消融显示将参考预算 M 从 0 增至 32 时 L-CLAP 从 70.41 变为 73.90，而去同步误差（DeSync ↓）从 0.4720 变为 0.5095，IB 从 31.13 变为 29.64，证实预算控制的依从与同步权衡，但最大预算下 DeSync 的 0.5095 仍低于 AC-Foley 的 0.6152 并与 ControlFoley 的 0.5133 相当。最显著代价是单张 H100 GPU 上 8 秒音频平均需 6.2 秒生成并占用 20.4 GB 显存，其中冻结条件准备占 3.9 秒而缓存复用后重复生成仅约 2.3 秒，人工平均意见分（Mean Opinion Score，MOS ↑）在同步轴上为 3.62，高于对照的 3.26 与 3.15，客观 DeSync 趋势一致。

**适用边界与深读导览：** 结论成立前提是参考经 CLAP 检索获得且时序与视频无关，或来自同录音但训练未见的末 2 秒，包络差异较大的持续声与瞬态事件冲突时仍会双轴退化，无参考时同步回落且落后于无参考基线。值得深读的线索是词元预算如何定量移动依从与同步前沿，以及可学习查询聚合相对保留时序的线性重采样为何在检索场景是帕累托改进而在同时序场景让出同步优势，REPA 变体与推理栈参数分解进一步界定了取舍。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/inseong00/ACMAudio> — 链接可访问（HTTP 200）

- 论文所列链接：<https://inseong00.github.io/ACMAudio> → <https://inseong00.github.io/ACMAudio/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 参考音频注入为何引发失同步：任务定义与既有路线的双重瓶颈

视频到音频生成要求根据画面合成语义贴切且时间对齐的声音，音频条件视频到音频生成进一步加入参考音频，希望在跟随视频事件的同时复刻参考的音色特征。这一设定贴合拟音工作流，拟音师常希望把已有素材的质感迁移到新镜头。既有公开实现分属两条路线，AC-Foley 把变分自编码器隐变量经两阶段掩码在联合注意力之外注入，ControlFoley 则在联合注意力中只给参考分配单个 CLAP 令牌，其余条件来自至多两两对齐的编码器。

为看清参考注入带来的同步损失，可先对照狮吼画面配猫叫参考的频谱案例。图中绿色虚线标出由真值音频确定的视觉事件起始，蓝色框标出参考特有的谐波音色模式，下方三行分别给出不同模型的生成频谱。

[![原论文 Figure 1：Dubbing a lion-roaring video with a cat’s meow as the reference.](https://arxiv.org/html/2612.10648v1/intro_figure.png)](https://arxiv.org/html/2612.10648v1/intro_figure.png)

*论文图 1：狮吼画面配猫叫参考的频谱对照，绿虚线为事件起始，蓝框为参考谐波（原论文 Figure 1）。*

对照可见 AC-Foley 既未复刻猫叫式谐波也未对齐起始线，ControlFoley 复刻了部分谐波结构但事件位置明显漂移，这正是原文所称的参考诱导失同步。ACMAudio 则把猫叫式谐波准确放置在每条起始线上，说明贴合度与同步性需要同时检验，单看音色相似会掩盖时间漂移。

两条既有路线的不足是互补的。一是表征贫乏或空间割裂，压缩重建导向的隐变量语义承载有限，分别预训练的编码器在进入生成模型前并未相互对齐，对齐负担被推迟到生成训练。二是预算失衡，文本流固定占用 77 个令牌而参考仅占 0 个或 1 个，参考信息难以与视频信号竞争。随参考预算增大，贴合度上升而同步性下降，构成需要用双轴评价的权衡。

### 三模态对齐底座与预算重分配的全模型数据流

ACMAudio 保留 MMAudio 系的 7 个多模态扩散变换块加 14 个单模态扩散变换块结构，隐宽 896 ，注意力头数 14 ，生成网络约 1,100,000,000 参数，与基线量级相当。实质增量有两处，一是用联合对比训练的 PEAV 大模型替换 CLIP 系条件编码，使视频、参考音频与文本在进入联合注意力前已处于相互对齐的空间，二是把文本流从 77 个压缩至 32 个，省出的预算用于把参考流从 0 个或 1 个扩展至 32 个，总条件预算 144 个与基线的 141 个至 142 个基本相当。音频端采用 44.1 kHz 采样，变分自编码器速率为 43.07 Hz ，通道 40 维，声码器沿用冻结的 BigVGAN 。

以 1 秒样本贯穿一次前向，视频以 10 FPS 抽帧得到 10 个 1,024 维特征，参考音频以 25 Hz 编码得到 25 个 1,792 维特征，文本经分词后平均约 11 个有效令牌。视频特征线性投影后直接进入联合注意力，参考与文本特征先经自适应令牌重采样压缩为各 32 个 896 维令牌，目标音频隐变量长约 43 个 40 维向量加噪后作为第四路，共同进入多模态块。条件流在多模态块后丢弃，仅隐变量流继续经过单模态块并由自适应层归一化调制的 1 维卷积预测速度场。

为定位各分支的汇合与丢弃位置，可结合总体架构与重采样器细节图阅读。左侧给出 4 路进入联合注意力的投影与全局帧级条件的注入路径，右侧放大重采样器内部两次预归一化自注意力与交叉注意力的循环。

[![原论文 Figure 2：(A) Overall architecture of ACMAudio: PE_AV-encoded conditions enter the joint attention of MMDiT…](https://arxiv.org/html/2612.10648v1/main_figure.png)](https://arxiv.org/html/2612.10648v1/main_figure.png)

*论文图 2：四路条件进入联合注意力的总体架构与重采样器内部两次提炼结构（原论文 Figure 2）。*

图中可辨认的要点是冻结与可训练的划分，PEAV 视频、音频与文本编码器、同步特征提取器、变分自编码器与声码器均冻结，仅投影层、重采样器与扩散变换主干参与训练。同步特征以 25 FPS 提取并上采样至隐变量分辨率，视频流保留位置编码而文本与参考流不加位置编码。训练目标是整流流匹配，学习从噪声到目标隐变量的恒定速度，条件集合包含视频、参考与文本三者。

\[\mathcal{L}_{\text{CFM}}=\mathbb{E}_{t,\,x_{0},\,x_{1}}\left\|v_{\theta}(x_{t},t,C)-(x_{1}-x_{0})\right\|_{2}^{2},\]

该式的物理直觉是把弯曲的生成轨迹拉直，中间样本是噪声与目标的线性插值，理想速度恒为两者之差，网络只需拟合该差值。当 \(t\) 接近 0 时输入近乎纯噪声，接近 1 时接近目标流形，logit 正态采样使训练更多覆盖中间难度。预测误差的平方梯度直接回传至投影层、重采样查询与变换块参数，而冻结编码器不接收梯度，从而把对齐负担留在预训练阶段。

### 自适应令牌重采样与全局帧级条件的分工设计

自适应令牌重采样维护 \(M\) 个可学习查询，对可变长输入做两次预归一化块的提炼，每块依次为自注意力、交叉注意力与多层感知机。查询之间通过自注意力协调分工，通过交叉注意力从投影后的参考或文本令牌中抽取内容，最终输出固定 \(M\) 个令牌。本文取 \(M\) 为 32 ，对参考意味着从 200 个 8 秒特征中选出 32 个视角，而非保留原始时间顺序的均匀下采样，因而能容纳训练未见的 2 秒短参考。

文本侧的压缩依据来自训练标题统计，有效令牌均值 11.27 ，中位 10 ，第 95 百分位 21 ，第 99 百分位 29 ，最大 70 。固定 77 个的方案大多消耗在填充上，32 个已覆盖 99% 以上标题。下表给出进入联合注意力的预算分配，可据此核对总预算基本相当且增益来自再分配而非容量扩张。

| Model | Video | Text | Ref-audio | Total |
| --- | --- | --- | --- | --- |
| MMAudio | 64 | 77 | – | 141 |
| AC-Foley | 64 | 77 | 0 | 141 |
| ControlFoley | 64 | 77 | 1 | 142 |
| ACMAudio | 80 | 32 | 32 | 144 |

表中 ACMAudio 以 80 个视频、32 个文本与 32 个参考共 144 个令牌，对照基线的 141 个至 142 个，总量基本持平。视频帧率由 8 FPS 升至 10 FPS 的差异不足以解释同步变化，因为时间引导主要由各模型共享的 25 FPS 同步特征承担，且同模型内仅改变参考预算就可使失同步度在 0.4720 至 0.5095 间大幅移动。

全局条件负责把 3 模态摘要与扩散时间步融合，用于调制多模态块内的条件流。每个 PEAV 编码器提供一个经对比学习得到的 [CLS] 令牌作为全局摘要，分别投影后相加并经多层感知机融合，再叠加时间步嵌入。

\[c_{g}=f_{g}\!\left(\,e^{\prime\text{CLS}}_{\text{vid}}+e^{\prime\text{CLS}}_{\text{ref}}+e^{\prime\text{CLS}}_{\text{txt}}\,\right)+e_{t},\]

该式把三个已对齐空间的摘要先相加，含义是三者地位对等且缺失时以可学习空嵌入替代，\(e_{t}\) 则标定当前噪声水平。若某模态缺失，对应项被空嵌入替代后仍保持加法结构。帧级条件另行路由，同步特征与全局条件相加后调制隐变量流并贯穿两类变换块，提供逐帧时间引导。位置编码与网络分支同样按时间属性划分，仅隐变量与视频流使用旋转位置编码与卷积多层感知机，文本与参考流使用普通多层感知机且不加位置编码。

### 检索构造、冻结优化与联合引导推理

数据侧为解决参考规模问题，对每个目标音频用 LAION-CLAP 在四个数据集的训练切分中检索最相似的 8 秒，排除同源音频与同源视频，相似度低于 0.77 的目标以空嵌入训练。该阈值约对应第 5 百分位，1,187,654 个训练目标中约 96.05% 保留参考，均值 0.8864 与中位 0.8929 表明训练参考整体较近。评测检索则有意从测试切分取最相似者，FoleyBench 均值 0.8273 与 VGGSound-test 均值 0.8495 略低于训练，说明增益并非依赖异常接近的参考。每段音频取 10 秒裁剪的前 8 秒为目标，后 2 秒全程不可见，既防平凡连续段捷径，也保证同录末 2 秒评测为未见音频。

优化侧冻结边界清晰，所有 PEAV 编码器、同步特征提取器、变分自编码器与声码器均冻结且特征离线预计算，仅投影层、重采样器与扩散主干更新。训练 300,000 步，全局批大小 512 ，优化器为 AdamW ，峰值学习率 1.0×10-4 ，1,000 步线性预热并在 180,000 步与 240,000 步各乘 0.1 ，权重衰减 1.0×10-4 ，梯度范数裁剪至 1.0 ，bfloat16 混合精度，事后指数滑动平均相对宽度 0.05 。视频与同步联合丢弃率 0.1 ，参考与文本各自独立丢弃率 0.1 ，以支持无条件引导。

推理采用对全部条件联合施加的单引导强度，完整条件与全空嵌入之差乘以强度后加回空条件预测，缺失条件在两项中均用空嵌入，从而只对实际提供的条件引导。

\[\tilde{v}_{\theta}(x_{t},t,C)=v_{\theta}(x_{t},t,\varnothing)+s\,\big(v_{\theta}(x_{t},t,C)-v_{\theta}(x_{t},t,\varnothing)\big),\]

该式的直觉是以空条件为起点沿条件增量方向外推，\(s\) 为 4.5 时兼顾贴合与稳定，25 步求解从噪声到 1 的常微分方程。极端取 \(s\) 为 0 则退化为无条件生成，取过大则放大伪影。输出隐变量经冻结解码器与声码器合成 44.1 kHz 波形，条件特征按输入计算一次后缓存，重复换种子生成仅付主干与解码代价。

### 双基准三场景下的分布贴合、同步稳定性与听测结论

评测公平性先行交代。主基准为 5,000 个 FoleyBench ，因其剔除音画错位与不适类别且与检索池完全不交叠，辅以 15,000 个 VGGSound-test 。3 种参考条件为检索最相似、真值同录末 2 秒与无参考，文本提示在客观评测中均提供，引导强度 4.5 与 25 步与基线一致。指标方向为分布距离与失同步度越低越好， inception 分数、ImageBind 分数与 CLAP 相似越高越好，PEAV 分数因模型直接消费 PEAV 特征仅供参考。同一场景内各模型样本集相同，公共子集趋势一致。

#### 检索与同录两种参考下的客观分布

下表精选 FoleyBench 的检索组三模型与同录组最强点及无参考对照，列保留分布距离、失同步度与语义对齐，便于核对检索注入下的得失。

| Ref-Audio | Model | Distribution Matching FDPaSST↓ | Temporal DeSync↓ | Semantic Alignment IB↑ |
| --- | --- | --- | --- | --- |
| Searched | AC-Foley | 86.69 | 0.6152 | 22.93 |
| Searched | ControlFoley | 85.97 | 0.5133 | 23.87 |
| Searched | ACMAudio | 62.21 | 0.5095 | 29.64 |
| GT Last2s | ACMAudio | 51.99 | 0.4867 | 28.41 |
| X | ControlFoley | 131.07 | 0.4030 | 29.33 |
| X | ACMAudio | 73.53 | 0.4728 | 30.51 |

在所展示的检索三行中，ACMAudio 的 FDPaSST 为 62.21 ，低于 AC-Foley 的 86.69 与 ControlFoley 的 85.97 ，失同步度 0.5095 低于 0.6152 与 0.5133 ，ImageBind 为 29.64 高出 5 点以上，说明跟随参考时未丢失音画语义。原文完整 Table 2（本精简表未列出）在 VGGSound-test 呈现同向结论，检索组 ACMAudio 的 KL 与分布距离多项最优。同录末 2 秒组中 ACMAudio 失同步度 0.4867 反而优于检索组，且未见过 2 秒长度仍无需适配，原因是同录参考与目标同时间性格，引导朝向正确事件。无参考组则出现明确未胜出项，ACMAudio 失同步度 0.4728 弱于 ControlFoley 的 0.4030 ，inception 分数亦落后，符合大参考预算模型对空嵌入更敏感的解释。原文完整 Table 3（本精简表未列出）显示检索贴合度上 ACMAudio 的 LAION-CLAP 在两基准分别为 73.90 与 80.94 ，高于直接消费 CLAP 嵌入的 ControlFoley ，MS-CLAP 则略低，表明增益非单一评测器假象。

#### 跨条件稳定性与双场景听测

下表精选听测总分与同类内三模型，列保留质量、同步、相似与综合，便于核对显著性与区间是否交叠。

| Setting | Model | Qual | Sync | Sim | Overall |
| --- | --- | --- | --- | --- | --- |
| Intra. | AC-Foley | 3.40 ± .11 | 3.33 ± .13 | 3.32 ± .12 | 3.35 ± .07 |
| Intra. | ControlFoley | 3.32 ± .12 | 3.28 ± .13 | 3.14 ± .12 | 3.25 ± .07 |
| Intra. | ACMAudio | 3.53 ± .11 | 3.71 ± .12 | 3.25 ± .12 | 3.50 ± .07 |
| Total | AC-Foley | 3.25 ± .08 | 3.26 ± .09 | 3.09 ± .09 | 3.20 ± .05 |
| Total | ControlFoley | 3.26 ± .08 | 3.15 ± .10 | 3.30 ± .09 | 3.24 ± .05 |
| Total | ACMAudio | 3.52 ± .09 | 3.62 ± .09 | 3.43 ± .09 | 3.52 ± .05 |

听测设同类内 16 对与跨类 16 对，共 32 对视频参考组合，无文本提示以隔离参考贡献，21 位参与者每人 96 次评分共 2,016 次，Friedman 检验多项小于 0.001 。总分上 ACMAudio 在质量 3.52 、同步 3.62 、相似 3.43 与综合 3.52 均为三者最高且区间多与基线不交叠。同步优势最清晰，同类内同步 3.71 超出基线区间。相似一轴呈混合图景，同类内均值 3.25 略低于 AC-Foley 的 3.32 但区间交叠，跨类与总量则高于 AC-Foley 且与 ControlFoley 区间交叠，说明相似度量本身易受音色与事件结构权重影响。

为观察注入参考后的漂移幅度，可结合失同步度随参考条件变化的曲线阅读。横轴为无参考、检索参考与同录末 2 秒，纵轴为失同步度越低越好，灰蓝红三线分别对应两基线与本文模型并标注极差。

[![原论文 Figure 3：Synchronization stability under reference injection.](https://arxiv.org/html/2612.10648v1/desync_stability.svg)](https://arxiv.org/html/2612.10648v1/desync_stability.svg)

*论文图 3：三种参考条件下失同步度变化曲线，纵轴越低越好并标注极差（原论文 Figure 3）。*

曲线显示 ACMAudio 极差为 0.0367 ，明显小于 AC-Foley 的 0.1237 与 ControlFoley 的 0.1573 ，且在两种有参考条件下均为最低。AC-Foley 自身以无参考时同步最好，同录末 2 秒次之而检索下失同步高于 0.55 ，同录仅优于其自身检索条件而非全局最优，ControlFoley 无参考最优但同录下剧烈恶化，只有本文模型兼顾贴合与稳定。该稳定性的代价是残余成本仍在，有参考失同步始终高于无参考，权衡被改善而非消除。

### 预算扫参、编码器替换与重采样器消融的帕累托验证

消融在 FoleyBench 检索场景沿贴合度与同步性双轴解读。下表精选条件注入、两种非对齐编码器替换、线性重采样与完整 32 预算的对照，列保留失同步度、语义与两种 CLAP 贴合度。

| M | Ref. Enc. | Vid./Txt. Enc. | ATR | DeSync↓ | IB↑ | L-CLAP↑ | MS-CLAP↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 (cond. only) | PEAV | PEAV | – | 0.4720 | 31.13 | 70.41 | 67.38 |
| 32 | BEATs | PEAV | ✓ | 0.5004 | 30.03 | 72.75 | 69.52 |
| 32 | PEAV | CLIP | ✓ | 0.5010 | 30.18 | 73.23 | 70.11 |
| 32 | PEAV | PEAV | × | 0.5194 | 30.44 | 71.97 | 68.59 |
| 32 | PEAV | PEAV | ✓ | 0.5095 | 29.64 | 73.90 | 70.97 |

表中预算从仅条件注入的 \(M\) 为 0 增至 32 ，LAION-CLAP 由 70.41 单调升至 73.90 ，失同步度由 0.4720 升至 0.5095 ，ImageBind 由 31.13 降至 29.64 ，证实更多参考信息进入联合注意力会与视频信号竞争。完整模型取贴合最大点，其失同步仍与检索组 ControlFoley 相当并明显优于 AC-Foley 。编码器替换侧，将参考编码器换为无跨模态对齐的 BEATs 或将视频文本换为 CLIP 而保持参考通路不变，贴合度分别回落至 72.75 与 73.23 ，失同步在 0.5004 与 0.5010 附近沿权衡移动而无超越，且 8 预算的对齐模型已在双轴同时超越两者，说明关键是参考令牌是否与竞争令牌共享空间。将重采样器换为同预算线性时间插值，贴合度与失同步同时恶化至 71.97 与 0.5194 ，构成严格被支配，证明可学习查询的视角选择是帕累托改进而非权衡点移动。

为定位各变体在权衡平面上的相对位置，可结合贴合度随失同步变化的散点阅读。横轴为失同步度越低越好，纵轴为 LAION-CLAP 越高越好，蓝色折线为全 PEAV 预算扫参，灰方块为被支配变体，星号为完整模型。

[![原论文 Figure 4：Adherence–synchronization trade-off.](https://arxiv.org/html/2612.10648v1/pareto_short.svg)](https://arxiv.org/html/2612.10648v1/pareto_short.svg)

*论文图 4：贴合度随同步性变化的权衡散点，右上为更优象限并标出预算扫参点（原论文 Figure 4）。*

散点显示预算扫参自左下向右上延伸，\(M\) 为 0 在右下，\(M\) 为 32 在左上，BEATs 与 CLIP 及无重采样器均落在折线下方。例外仅见于同录末 2 秒，此时线性保留的原始时序与视频同源反而失同步更优，原文报告为 0.4678 优于完整的 0.4867 ，说明重采样器为典型的检索时序无关场景优化，放弃了同录特例的红利。无参考下的预算扫参进一步印证训练期依赖，\(M\) 越大以空嵌入替代时失同步与语义回落越大，而分布距离无一致趋势，表明大预算主要影响视频相关的时序与语义而非整体保真。

### 残余失同步、远距离失效与工程选型边界

#### 残余失同步的定位与边界

失同步只是被缓解而非消除。FoleyBench 上无参考时失同步为 0.4728，加入检索参考后为 0.5095，两者之间仍有固定成本。3 模态对齐编码器与自适应重采样器把帕累托前沿推向更优区域，但参考流与同步信号在联合注意力内的竞争并未消失，每个工作点仍有交互。消融显示参考预算从仅条件注入扩大到 32 个词元时，贴合度单调上升而同步与视频语义同步回落，说明预算选择本质是工作点选择。无参考复测进一步印证训练期依赖，预算从 0 增至 32 时失同步从 0.4467 单调退到 0.4728，视频相关的语义指标同步下降，而分布距离与音质无一致趋势。

附录的表示对齐分支进一步划定边界。该分支在第三个单流变换器模块处引出中间特征，与目标音频的音频编码器全局表征对齐，权重为 0.5。FoleyBench 检索条件下分布距离从 8.79 降至 6.64，视频音频语义指标从 29.64 升至 31.55，库尔贝克散度亦多处改善。但 4 种有参考设置的失同步全部恶化，音质指标全面下降，两种贴合度在两个基准上分别回落约 1.8 分与 2.0 分。由于本工作的中心目标是参考贴合与稳定同步，该分支未被主模型采用，仅作为完整性记录。

#### 声学远距离迁移的失效机理

声学远距离迁移是明确的失效域。当参考包络与画面事件在种类上冲突，生成会在两者之间摇摆。代表性例子是猫头鹰鸣叫画面配猫叫参考，猫叫是持续连贯的发声，猫头鹰叫声是短促瞬态事件，生成频谱中既出现目标中本不存在的持续谐波，又在视觉起始附近放置瞬态事件，两轴同时下降。非正式测试中吸尘器画面配狗吠亦出现吠声被压成微弱背景或被吸尘器运动误触发，对照模型同样失败，说明这是参考引导拟音的共性难题而非本设计独有。

可能根源是音色与时间包络纠缠，而非音色抽取本身不足。即使具专用音色通路的对照模型，在时序冲突下仍无法解耦，说明仅抽取音色表征不足以解决冲突。未来可探索包络不变的音色条件，让视频单独决定时间结构，或在进入联合注意力前先融合文本流与参考流，减少两路条件对视频信号的分别竞争。这些方向仍需在贴合度与同步的二维平面上重新验证，避免以单轴改善掩盖另一轴损失。

#### 落地取舍与使用建议

复核与选型上，训练共迭代 300,000 步，全局批量为 512，在 8 张加速卡上约 48 小时完成，编码器冻结且特征离线预计算。推理时单卡生成 8 秒音频平均约 6.2 秒，其中条件准备约 3.9 秒，生成网络采样约 2.2 秒，解码与声码器约 0.1 秒。同一视频与参考重复生成时可复用缓存特征，仅需约 2.3 秒，适合拟音师反复更换随机种子试听。文本统计平均有效词元为 11.27，95 分位为 21，99 分位为 29，32 个词元已覆盖绝大多数题注，压缩后在纯文本生成中仅损失 2 至 3 分可控性，预算应优先给参考。

预算分配上，视频流占 80 个词元，文本与参考各占 32 个词元，总计 144 个词元，与对照结构的 141 至 142 个词元基本相当，增量并非来自注意力容量扩大，而是把文本填充位让给参考。视频流保留原始帧序而不经过重采样，文本与参考由可学习查询聚合，位置编码只加在隐变量与视频流上。训练时视频与同步特征联合丢弃，参考与文本分别独立丢弃，概率均为 0.1，缺失条件以可学习空嵌入代替，推理时以强度 4.5 引导全部条件并采样 25 步。

若部署无参考纯视频生成，大预算模型的同步回落需提前预期，必要时减小训练预算或单独调优。训练检索以 0.77 为相似度阈值，约 96.05% 样本保留参考，评测检索池更小因而难度略增，贴合增益并不依赖异常接近的参考。试听页可对照成功的长笛画面配小号参考与失败的猫叫配猫头鹰 2 例，重点听谐波质感是否迁移与事件起始是否对齐，不以单一样本泛化到远距离创意迁移。总体上，当前设计在常用检索场景兼顾贴合与稳定同步，但在包络冲突的创意迁移上仍留有开放缺口。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频 44.1 kHz 采样，变分自编码器 43.07 Hz 与 40 维，8 秒约 345 个隐变量，视频 10 FPS 共 80 个令牌，参考 25 Hz 共 200 个令牌压缩至 32 个，文本压缩至 32 个，同步特征 25 FPS 上采样至隐变量分辨率，推理 25 步联合引导强度 4.5，单张 H100 生成 8 秒约 6.2 秒与 20.4 GB 峰值显存，缓存复用后约 2.3 秒。
- **训练与评测数据**：训练用 VGGSound 的 180,000 个视频音频文本三元组与 AudioCaps 加 Clotho 加 WavCaps 的 1,000,000 个音频文本对，均按 10 秒裁剪取前 8 秒为目标，后 2 秒训练不可见，2,000 个 VGGSound 样本留作验证，参考由 LAION-CLAP 检索最相似 8 秒并排除同源，相似度低于 0.77 时置空，约 96.05% 保留参考，评测用 5,000 个 FoleyBench 与 15,000 个 VGGSound-test 并设检索参考与同录末 2 秒与无参考三种条件。
- **算力与训练耗时**：训练用 8 张 NVIDIA H100 约 48 小时，bfloat16 混合精度，推理评测在单张 H100 以批大小 1 计时 100 次取均值，条件准备含视频解码占主要耗时。
- **核心超参数与配置**：7 个多模态扩散变换块加 14 个单模态扩散变换块，隐宽 896 与 14 头约 11 亿参数，PEAV 大模型冻结，优化器 AdamW 参数为 0.9 与 0.95，峰值学习率 1.0×10-4，1,000 步线性预热并在 180,000 与 240,000 步乘 0.1，权重衰减 1.0×10-4，梯度裁剪 1.0，300,000 步全局批大小 512，流匹配时间步服从 logit 正态分布，条件丢弃率 0.1 并用可学习空嵌入替代，事后指数滑动平均相对宽度 0.05。
- **推理速度与部署开销**：单次 8 秒生成约 6.2 秒，其中冻结条件准备约 3.9 秒，25 步主干采样约 2.2 秒，解码与声码约 0.1 秒，同一视频参考对重复生成可复用缓存仅付约 2.3 秒，生成网络 1,174 百万参数，含编码器全栈 3,904 百万参数约为对照模型 6,294 百万参数的 62%。
- **开源产物与协议状态**：原文给出代码仓库与项目主页两个链接，第三方记录显示可达，页面是否包含完整权重与复现脚本需以实际页面为准，训练与评测细节在附录中给出超参、检索阈值与基线运行方式。
- **附录与补充材料要点**：附录给出完整超参、检索分布、文本长度分布、公共子集复核、无参考预算扫参、线性重采样在同录条件下的反例、REPA 增强的得失、听测流程与 32 个样本的客观对照、长笛转小号成功例与猫头鹰配猫叫失败例、数据许可与大语言模型使用声明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10648v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FoleyBench 检索场景 FDPaSST 62.21 大幅低于对照 85.97 与 86.69，IB 29.64 领先超 5.7 分且 L-CLAP 73.90 均为最优，VGGSound-test 趋势一致。

- 核心优势：M 预算 0 至 32、BEATs 与 CLIP 对侧替换及线性重采样对照构成直接消融，ATR 在检索场景实现 L-CLAP 71.97 升至 73.90 与 DeSync 0.5194 改善至 0.5095 的帕累托改进。

- 核心优势：人类 MOS 质量 3.52 同步 3.62 总体 3.52 均领先对照并附 95% 置信区间与 Friedman 检验 p 小于 0.001，同步轴区分可靠。

- 主要短板：无参考时优势收窄，IB 30.51 略低于 MMAudio 的 30.63，DeSync 0.4728 明显落后于 ControlFoley 的 0.4030 且 IS 亦落后，全面领先不成立。

- 主要短板：RID 仅被缓解未消除，无参考至检索残余同步代价 0.4728 对 0.5095，持续声对瞬态等跨包络迁移仍双轴退化，属通用开放挑战。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
