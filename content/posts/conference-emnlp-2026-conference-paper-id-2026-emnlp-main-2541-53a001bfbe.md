---
title: "TTS2: Test-Time Scaling for Flow-Based Text-to-Speech via Multi-stage Reward Modeling on Posterior Mean Projections"
date: 2026-11-30
draft: false
description: "论文针对条件流匹配语音合成中均匀增加积分步数很快饱和且单验证器搜索顾此失彼的问题，提出按语义、音色、声学三阶段分配随机微分方程分支与相似度、自然度验证器的 TTS2，在相同 256 次函数求值预算下同时改善字错率与自然度并保持音色竞争力，代价是实时率升至 2.84 且依赖静态分界与验证器质量。"
tags: ["流匹配", "测试时计算扩展", "零样本", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "测试时扩展如何让流式语音合成兼顾内容、音色与自然度"
paper_digest_original_title: "TTS2: Test-Time Scaling for Flow-Based Text-to-Speech via Multi-stage Reward Modeling on Posterior Mean Projections"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2541"
paper_digest_workbench_source_sha256: "8cf2416acc0254786ff997dbd20903526b3d9e74cda8d0d1110af2186cbbf12e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2541/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2541.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对条件流匹配语音合成中均匀增加积分步数很快饱和且单验证器搜索顾此失彼的问题，提出按语义、音色、声学三阶段分配随机微分方程分支与相似度、自然度验证器的 TTS2，在相同 256 次函数求值预算下同时改善字错率与自然度并保持音色竞争力，代价是实时率升至 2.84 且依赖静态分界与验证器质量。"
paper_digest_reader_sections: [{"heading":"非自回归语音合成在推理时增加计算为何难以持续提升质量","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TTS2 如何把一条确定性流切成三段分支搜索流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"后验均值投影如何让中间噪声状态变得可评分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结基线与三阶段推理配置如何固定计算预算","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"相同函数求值预算下多阶段搜索为何兼顾三项指标","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"声码器替换与粒子数放大的稳健性与代价来自何处","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"静态阶段边界与验证器依赖划定了哪些适用前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tung Luong Nguyen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tuan Duy Nguyen Le"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Nhat Hong Tran"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Nhat Minh Le"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Van Hai Do"}]
paper_digest_abstract_sha256: "ed98b823b01cb807f253a4f2c1e82e0776291ade0a795105d333ac9dbeb81774"
paper_digest_sidecars: {"citation.bib":{"sha256":"8a398c3d6161483ad2497884148b996899fc38a00f67adaa4d75f3f4f667fcab","url":"/audio-research-portal/client/papers/2026-11-30/conference-53a001bfbe77fba106d89f02/citation.bib"},"citation.json":{"sha256":"49eb71d9e26822ec7c1061e21a9995f47eee5826bb75b92516e5815d9573c2e3","url":"/audio-research-portal/client/papers/2026-11-30/conference-53a001bfbe77fba106d89f02/citation.json"},"citation.ris":{"sha256":"e7523063f06a4d0cb3495662d6014ee615b893199b3eadbc2a03d7e586590553","url":"/audio-research-portal/client/papers/2026-11-30/conference-53a001bfbe77fba106d89f02/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7473d52d9919ef1d29e5a04d0a35e22e7bff23926ee6ae3f4a7d9968c579cb3a","url":"/audio-research-portal/client/papers/2026-11-30/conference-53a001bfbe77fba106d89f02/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2541"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2541"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2541"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2541/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2541.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "50965b975fde0a8a4ab5ac13eb6af7dc9afda54bf31af9b6b825bfedb7581cfa"
paper_digest_api_reader_plan_sha256: "02d179e0ea09538b778207e90852e20d64174c33da8917d738e16e6ac0a94f5c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a379162621de43f1525e68d8a244560b54723a608c463942dbd141c41705da9d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c81e1f2b93fcb2e7701fda95d860c960392bacf061dc47fe16a8353decb94e0e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8bd4483b10133aa8e85be6b5e13ea2c6858f8ca1cb01d536cc1649df3780b86f"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "431a97f2ae5857429e949669128de5e41225d4712e67841a6019d11bc716a0b4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.test-time-scaling","label":"测试时计算扩展"},{"facet":"setting","id":"setting.zero-shot","label":"零样本"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "测试时计算扩展"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 测试时扩展如何让流式语音合成兼顾内容、音色与自然度

> 英文题目：*TTS2: Test-Time Scaling for Flow-Based Text-to-Speech via Multi-stage Reward Modeling on Posterior Mean Projections*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2541`
> DOI：`10.18653/v1/2026.emnlp-main.2541`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2541.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Tung Luong Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Tuan Duy Nguyen Le：机构信息未能从会议 PDF 纯文本可靠映射
- Nhat Hong Tran：机构信息未能从会议 PDF 纯文本可靠映射
- Nhat Minh Le：机构信息未能从会议 PDF 纯文本可靠映射
- Van Hai Do：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 非自回归文本到语音合成以文本与参考语音为输入，直接在连续声学空间生成梅尔频谱，再经声码器还原为波形。条件流匹配 (Conditional Flow Matching, CFM) 类模型以常微分方程 (Ordinary Differential Equation, ODE) 求解器沿确定性轨迹去噪，中间状态为含噪不完整频谱，无法直接用语音指标评价。单纯增加去噪步数扩展函数求值次数 (Number of Function Evaluations, NFEs) 会快速进入平台期，甚至因过度积分损伤说话人相似度，缺乏可分支的搜索空间。

**核心思路与方法架构：** 与固定 ODE 轨迹单次生成的最接近基线相比，TTS2 的增量是将线性插值流改写为随机微分方程 (Stochastic Differential Equation, SDE) 以获得可分支的粒子搜索空间，并按生成进程分阶段匹配不同验证器。单条样本从标准高斯噪声出发，在 32 步内走完 0 到 1 的流，前段经无引导 SDE 预热扩散语义候选，中段经后验均值投影与声码器解码后用说话人相似度做序列蒙特卡洛 (Sequential Monte Carlo, SMC) 重采样，后段切换回确定性 ODE 收敛声学细节并在终点做最佳候选 (Best-of-N, BoN) 选择。基座 F5-TTS、E2-TTS 与 Matcha-TTS 均使用官方预训练权重且不微调，处于冻结状态，仅在推理期分配算力。F5-TTS 取相位边界 t1 为 0.3、t2 为 0.6，E2-TTS 取 0.1 与 0.4，以对应语义先收敛、音色次收敛与声学终段精化的观测，未提及流式部署，评测按离线批量合成计实时率。

**关键实验与核心代价：** 在 LibriSpeech-PC 测试集上，E2-TTS 加 TTS2 的词错率 (Word Error Rate, WER, 越低越好 ↓) 为 2.08%，低于真实语音的 2.23%，说话人相似度 (SIM-o, 越高越好 ↑) 与声学自然度代理指标 UTMOS (越高越好 ↑) 实现均衡，单验证器基线则顾此失彼，BoN SIM-o 在 E2-TTS 上 SIM-o 达到 0.76 但 WER 退化，BoN UTMOS 在 F5-TTS 上 UTMOS 达到 4.08 但损失相似度。在 Seed-TTS 中文测试集上，F5-TTS 加 TTS2 的 WER 为 1.42%，低于基线的 1.59%，论文正文称英文与中文三项指标均最优。在 LibriSpeech-PC 上 F5-TTS 加 TTS2 于 Vocos 声码器下 UTMOS 为 4.10，高于 256 步 ODE 基线的 3.92。人工主观比较平均意见分 (Comparative Mean Opinion Score, CMOS, 越高越好 ↑) 为 1.43，相似度平均意见分 (Similarity Mean Opinion Score, SMOS, 越高越好 ↑) 表中为 3.59，与 UTMOS 提升方向一致，但正文另写为 3.56，原文如此报告，存在字面出入，原文未解释。代价上 TTS2 的实时率 (Real-Time Factor, RTF, 越低越好 ↓) 为 2.84，高于 BoN 的 1.64 与 256 步基线的 1.73，但明显低于 SMC 的 7.00，朴素将 ODE 步数增至 2048 步则 WER 回升至 2.46% 且 SIM-o 停滞，证实均匀加算力不如分阶段搜索。

**适用边界与深读导览：** 结论在 8 个粒子、32 步、共 256 次函数求值的固定预算与 Vocos、BigVGAN 与 HiFi-GAN 声码器下成立，Matcha-TTS 单说话人验证另用 40 NFEs，未覆盖逐句自适应相位、长时播客与实时流式部署。论文称代码、模型与试听样例已公开，正文写作 publicly available at (Source code)，提取文本中仅为占位符而无可点击地址，许可证与文档完整度未说明，试听结论需对照原文样例页验证。欲深究 SDE 构造、Tweedie 投影与重采样阈值及扩展预算曲线，可查阅下方方法概述与实验结果对应表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 非自回归语音合成在推理时增加计算为何难以持续提升质量

生成式语音合成近年得益于大规模数据与参数放量，但在高质量数据见顶后，单纯扩大训练的收益趋于饱和。大语言模型转向在推理时投入更多计算来提升准确性与推理质量，非自回归语音合成却缺乏对应手段。条件流匹配模型以常微分方程完成并行解码，速度快且保真度高，但其推理路径单一，无法直接套用离散词元的分步搜索。

论文定义的输入是目标文本与一段参考语音，输出是与参考音色一致的波形。中间经过梅尔频谱表示，记目标为 \(x_1\) ，先验噪声为 \(x_0\) ，线性插值得到中间状态 \(x_t\) ，再由速度场 \(v_{\theta}(x_t,t)\) 积分到终点并经声码器发声。关键在于任意 \(x_t\) 都是含噪不完整频谱，既无可懂的语言内容，也无稳定的音色，常规字错率与相似度指标无法直接打分。

已有做法只有两条粗放轴线。一是增加积分步数，但原文指出超过一定函数求值次数后性能进入平台，单纯把 32 步拉到 256 步只能带来零星改善。二是单验证器搜索，包括独立采样取最优的优选策略与每步重采样的序贯蒙特卡洛策略。前者在相同验证器下往往优于后者，说明保留原常微分方程轨迹更自然，但只优化音色会损伤可懂度，只优化自然度又会拉低相似度，存在明显的顾此失彼。

#### 中间状态的可评性与收敛顺序

为让中间过程可被评价，论文以后验均值为桥梁，把含噪状态向前投影到估计的清晰频谱，再经声码器还原为波形后调用外部评分。具体是利用已学速度场按线性插值关系外推，得到 \(\hat{x}_1(t)\) ，从而在流程早期也能估计语义与音色。对该投影的跟踪显示 3 类特征并非同步收敛，可懂度最先稳定，音色相似度随后进入平台，细粒度声学细节最后才被打磨，这为按时段分配验证器提供了依据。

#### 三阶段计算分配的思路

由此形成核心矛盾：连续流模型缺少分支点，中间状态不可评，均匀追加计算无法对准语义、音色与声学 3 类特征的不同收敛时机。论文要回答的是如何在不重新训练的前提下，把有限的函数求值预算按阶段分配给不同的随机性来源与验证器，使内容准确、音色一致与听感自然同时提升，并给出可复现的效率代价。

对应的解法是把单条确定性轨迹改写为可分支的随机微分方程搜索空间。早期以无引导随机推进播撒多样性，等待语义成形；中期在音色收敛窗口内用相似度加权复制优良粒子并淘汰偏离者，把算力集中到贴近目标音色的路径；后期关闭随机扰动，转回确定性积分收尾细腻质感，并在终点以自然度预测分选出最终波形。3 段各司其职，避免了全程单一验证器带来的偏向。

分界的选取同样来自收敛观察。对 F5-TTS 取 0.3 与 0.6 ，对 E2-TTS 取 0.1 与 0.4 ，分别对应可懂度与音色进入平台的位置。附录以相似度为目标在验证子集上交替寻优，所得结果与该启发式取值基本一致，且未带来显著增益，因此主实验沿用静态分界，兼顾效果与额外搜索开销。

### TTS2 如何把一条确定性流切成三段分支搜索流水线

#### 与单验证器基线的差异

与仅用一种验证器的优选或序贯蒙特卡洛不同，TTS2 保留官方预训练的 F5-TTS、E2-TTS 与 Matcha-TTS 参数，完全不做微调，改动集中在推理侧。做法是把 0 到 1 的生成流按两个时刻 \(t_1\) 与 \(t_2\) 切成 3 段，分别对应语义形成、音色结晶与声学精修。前段用随机微分方程制造多样性，中段用说话人相似度引导重采样，末段切回确定性常微分方程并用自然度做终选，从而让不同验证器只在各自可靠的区间工作。

要一次看清 3 段如何衔接，可以先沿时间轴阅读下面这张总览图。它把 4 条并行轨迹从左侧噪声铺到右侧波形，用颜色深浅同时编码相似度与自然度，用蓝色与红色区分随机与确定性推进，紫色与黄色底块标出筛选发生的区间。注意分界线 \(t_1\) 与 \(t_2\) 的位置，以及中间汇合与末端圈选的含义，后文张量流会逐段对应。

[![原论文 Figure 1：Overview of TTS2. Compute is aligned across the flow via a branching SDE search space.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-1.png)

*论文图 1：三阶段分支搜索总览：预热发散、音色筛选与确定性精修汇合为最优波形（原论文 Figure 1）。*

图中左侧绿色块是标准高斯噪声 \(x_0\)，右侧黄绿纹理块是最终梅尔输出 \(x_1^{*}\)，绿色圆圈标出优选胜者。第一段 4 条蓝色轨迹各自独立推进，方块颜色很浅，表示尚未形成可判别的音色。第二段出现紫色底块，多条蓝色箭头汇聚到同一方块，代表低权重粒子被丢弃、高相似度粒子被复制，方块由浅蓝变深蓝。第三段转为红色箭头，黄色底块内方块继续加深，末端选出最深的一格，说明自然度在确定性精修中定稿。

#### 三阶段张量流与执行路径

取 1 秒待合成语音为例，设粒子数 \(N\) 为 8，积分步数为 32，总函数求值预算为 256。8 个高斯噪声并行出发，在 0 到 \(t_1\) 间只做无引导随机推进以扩大语义覆盖，F5-TTS 取 \(t_1\) 为 0.3，E2-TTS 取 0.1。在 \(t_1\) 到 \(t_2\) 间每步先经后验均值投影得到干净估计，再经 Vocos 解码成波形并计算与参考的相似度，按指数加权归一化后重采样，F5-TTS 取 \(t_2\) 为 0.6，E2-TTS 取 0.4。原文未披露梅尔频率维数与帧率，无法给出每步张量的具体形状，只能确认分支数保持为 8，终点经自然度优选得到 1 路波形。

执行上随机段采用欧拉马鲁亚马离散，扩散系数取平方时间表，早期注噪强、末期渐弱，避免后期随机破坏已稳定的声学细节。重采样受有效样本量阈值控制，低权重路径被剪除后权重重置均匀。末段改用确定性积分收敛细节，最终对 8 个候选做一次自然度排序，既保留分支探索的收益，又把额外开销控制在可接受范围。

### 后验均值投影如何让中间噪声状态变得可评分

中间状态不可评是连续流搜索的最大障碍。论文用学习到的速度场把含噪点前推一步，得到后验均值估计 \(\hat{x}_1(t)\)，再经 Vocos 声码器转成波形，才能调用字错率、相似度与自然度 3 类验证器。直觉是速度场指向干净流形的方向，乘以剩余时间 \((1-t)\) 就是对当前噪声的修正量，早期修正幅度大、方差高，不宜做选择，后期估计渐准，才适合用相似度与自然度做剪枝与终选。

下面这组双面板曲线把上述估计的可靠性画了出来。左图为随机求解器，右图为确定性求解器，横轴都是时间 \(t\)，蓝色折线为字错率，橙色折线为相似度，两条蓝色与橙色虚线分别标出 \(t_1\) 与 \(t_2\)。先看早期陡变，再看中后期的平台，有助于理解为何分界要设在这些位置。

[![原论文 Figure 2：Estimated speech metrics for the F5- TTS (Chen et al., 2025) model evaluated on projected…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-2.png)

*论文图 2：投影中间状态的语义与音色收敛顺序：字错率先降，相似度随后达峰（原论文 Figure 2）。*

像素显示两图规律一致。蓝色字错率在 \(t\) 接近 0 时从高位垂直跌落，随后长期贴底，说明语言可懂度最先收敛。橙色相似度从低位快速爬升，在 \(t_1\) 附近已完成大半增幅，到 \(t_2\) 附近达到峰值后转为平坦，说明音色晚于语义、早于声学细节定型。两条虚线恰好落在字错率触底与相似度登顶处，随机与确定性两种积分都呈现先语义后音色的先后顺序，为三阶段切分提供了直接依据。

基于该顺序，论文用静态启发值定分界，并在 Emilia 验证子集上做交替搜索复核，先固定 \(t_1\) 搜 \(t_2\)，再固定 \(t_2\) 回搜 \(t_1\)，以相似度为目标。结果是搜索到的边界与启发值几乎一致，且未带来显著的保真度提升，因此正文实验统一采用静态值，避免为调分界再耗费一次测试时搜索。这种做法在分布内有效，但对跨语言或高度失配的提示音是否仍最优，原文留作未验证的缺口。

### 冻结基线与三阶段推理配置如何固定计算预算

论文没有训练阶段，3 套基线均加载官方预训练权重，不做任何微调。F5-TTS 与 E2-TTS 面向零样本克隆，在 LibriSpeech-PC test-clean 、 Seed-TTS test-en 与 test-zh 上评测，Matcha-TTS 面向单说话人，在 LJSpeech 上评测。这种冻结设置保证了增益完全来自推理侧的计算分配，而非参数更新，复现时只需准备好对应的声码器与评分模型。

#### 冻结权重与评价配置

关键超参在附录集中披露。无分类器引导强度为 2.0 ，摆动采样系数为负 1.0 ，生成速度为 1.0 ，目标均方根为 0.1 。粒子温度取 1.0 ，有效样本量阈值取 0.5 ，扩散尺度取 0.03 ，扩散系数满足平方时间表。主实验统一取粒子数 \(N\) 为 8 ，步数为 32 ，总预算为 256 次函数求值，分界按模型分别取上述 \(t_1\) 与 \(t_2\) 。

评价侧沿用零样本合成的常用组合。可懂度以字错率衡量，由大规模弱监督识别模型转写后统计；音色相似度取参考提示与合成话语的说话人嵌入余弦相似度；自然度以神经网络预测的平均意见分估计。计算预算以函数求值次数统一折算，实时率则以生成耗时除以音频时长衡量，方向越低越好，二者共同刻画质量与速度的权衡。

#### 分步执行与开销来源

单步随机更新先算速度再换算为分数，形成反向漂移后做一次欧拉马鲁亚马推进，噪声项带平方根步长缩放。音色阶段的权重按相似度增量除以温度取指数，再归一化为相对权重，触发阈值时按权重复制祖先粒子并重置为均匀权重。这种设计让选择只在推理时作用于粒子，不回传到流模型参数，显存与实现复杂度集中在并行解码与验证器调用。

三阶段的执行顺序与开销并不平均。预热段推进 13 步随机更新以铺开候选，音色搜索段仅用 7 步集中重采样与打分，精修段再以 12 步确定性积分收尾，总步数仍为 32 。搜索段因频繁调用声码器与相似度评分而耗时占比最高，总实时率约为 2.84 ，高于纯优选的并行方案，但明显低于全程重采样的方案，体现了分段集中用力的意图。

为检验奖励是否只拟合了某种声码器，默认 Vocos 之外还测了 BigVGAN 与 HiFi-GAN 。实时率在单张 NVIDIA A100 上按 10 秒语音统计，用生成耗时除以音频时长得到，方向越低越好。主观部分抽取 30 条合成语音，招募 20 位流利英语听众双盲试听，比较平均意见分用负 3 到正 3 的 7 级量表，相似度平均意见分用 1 到 5 的 5 级量表。

跨结构验证时单说话人设置有所不同。Matcha-TTS 在 LJSpeech 上按真实文本合成，以同一条真实音频作为参考计算相似度，从而考察重构目标音色的能力。声码器分别搭配 Vocos 与 HiFi-GAN ，零样本部分则在 Vocos 之外加测 BigVGAN ，以确认奖励反映的是梅尔频谱本身质量，而非对某一种声码器偏置的迎合。

### 相同函数求值预算下多阶段搜索为何兼顾三项指标

评测公平性建立在相同预算与相同解码后端上。客观侧用 Whisper-large-v3 测字错率，越低越好，用 WavLM-large 提取嵌入算余弦相似度，用 UTMOS 预测器估计自然度，越高越好。主预算固定为 256 次函数求值，对比 32 步基线、256 步基线、单验证器优选与单验证器序贯蒙特卡洛。下表把原文散文报告的主结果关键数值整理为精简对照，原文完整 Table 1（本精简表未列出）的其余行列未在此展示。

| 系统与语料 | 指标 | 原文报告数值 |
| --- | --- | --- |
| E2-TTS 从 32 步增至 256 步，LibriSpeech-PC test-clean | WER | 改善 0.14% |
| E2-TTS 结合 BoN SIM-o，LibriSpeech-PC test-clean | SIM-o | 0.76 |
| F5-TTS 结合 BoN UTMOS | UTMOS | 4.08 |
| TTS2 结合 E2-TTS，LibriSpeech-PC test-clean | WER | 2.08%，真值 2.23% |
| TTS2 结合 F5-TTS，Seed-TTS test-zh | WER | 1.42%，基线 1.59% |

精简对照呈现一致的权衡。把 E2-TTS 从 32 步拉到 256 步，字错率仅改善 0.14%，说明均匀追加积分接近饱和。单用相似度做优选可在 LibriSpeech-PC 上把相似度推到 0.76，单用自然度做优选可把 F5-TTS 自然度推到 4.08，但各自都会损伤另一维度。TTS2 在 E2-TTS 上取得 2.08% 的字错率，低于真值 2.23%，在 Seed-TTS test-zh 上把 F5-TTS 从 1.59% 降到 1.42%，同时保持有竞争力的相似度与自然度，实现了单验证器无法同时达到的平衡。主观上比较平均意见分达到 1.43，相似度平均意见分达到 3.56，超出次优方法 0.85 个比较分以上。

要判断增益来自预算总量还是分配方式，需要看预算放大的斜率。下面三面板图把总预算从 16 拉到 2,048，橙色为朴素增加常微分方程步数，蓝色为 TTS2 固定 32 步、把粒子数从 2 放到 64。先对比橙色是否走平，再看蓝色在相似度与自然度上是否继续上扬。

[![原论文 Figure 3：Compute scaling behavior. Naive ODE-step scaling quickly saturates, while particle scaling in TTS2…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a6202a62260/figure-3.png)

*论文图 3：计算预算扩展对比：朴素增加步数迅速饱和，增大粒子数持续获益（原论文 Figure 3）。*

像素显示橙色很快饱和。字错率在 32 步附近触底后反而回升，相似度从 16 到 32 步下跌后长期在 0.66 附近徘徊，自然度在 3.91 附近几乎水平。蓝色则随粒子数稳定改善，自然度从 3.96 爬到 4.21，相似度同步小幅上行，字错率保持在 2.10% 到 2.25% 区间，全部粒子预算都优于等预算的 256 步朴素基线，证明分支搜索是比均匀加密更有效的扩展维度。

### 声码器替换与粒子数放大的稳健性与代价来自何处

#### 粒子数放大与朴素步数放大的分岔

附录给出的完整预算对照把两种放大轴线拆开。朴素轴固定单轨迹、只增步数，TTS2 轴固定 32 步、只增粒子数。下表为精简摘选，保留 4、32、256、2,048 等代表性预算与 2、8、64 等代表性粒子数，原文完整 Table 6（本精简表未列出）的其余中间行未在此展示，方向为字错率越低越好、相似度与自然度越高越好。

| NFE | N | WER (%) | SIM-o | UTMOS |
| --- | --- | --- | --- | --- |
|  |  | ↓ | ↑ | ↑ |
| 4 | - | 20.58 | 0.47 | 1.89 |
| 32 | - | 2.36 | 0.66 | 3.91 |
| 256 | - | 2.41 | 0.66 | 3.92 |
| 2048 | - | 2.46 | 0.66 | 3.91 |
| 32 | 2 | 2.25 | 0.67 | 3.96 |
| 32 | 8 | 2.15 | 0.67 | 4.10 |
| 32 | 64 | 2.11 | 0.68 | 4.21 |

摘选显示朴素步数在 16 步后已无实质收益。4 步时字错率高达 20.58%，自然度仅 1.89，8 步后迅速恢复，但 32 步之后三项指标几乎冻结，2,048 步甚至略差于 256 步，存在过积分伪影。TTS2 从 2 个粒子到 64 个粒子自然度从 3.96 单调升到 4.21，相似度从 0.67 升到 0.68，字错率稳定在 2.11% 到 2.25%，说明计算花在分支筛选上比花在更密的确定性积分上更划算。

#### 推理代价与阶段耗时分布

效率用实时率衡量，数值越低表示单位音频耗时越短，测试条件为单张 NVIDIA A100 生成 10 秒语音。下表对比 256 步基线、两种优选与两种序贯蒙特卡洛以及 TTS2 在相同粒子数下的耗时，粒子数均为 8，步数除基线外均为 32，可以直接读出并行与串行搜索的代价差。

| Model | Steps | N | RTF ↓ |
| --- | --- | --- | --- |
| F5-TTS | 256 | – | 1.73 |
| + BoN SIM-o | 32 | 8 | 1.66 |
| + BoN UTMOS | 32 | 8 | 1.64 |
| + SMC SIM-o | 32 | 8 | 7.00 |
| + SMC UTMOS | 32 | 8 | 6.04 |
| + TTS2 (ours) | 32 | 8 | 2.84 |

优选因候选可高度并行，实时率低至 1.64 与 1.66，甚至略优于 256 步基线的 1.73。序贯蒙特卡洛因逐步重采样与频繁调用奖励模型，高达 7.00 与 6.04。TTS2 为 2.84，高于基线但远低于纯序贯蒙特卡洛。结合主观与客观的同时领先，该中间代价被判为有利的权衡，适合质量优先的非实时或准实时场景，而非极致低延迟场景。

#### 声码器与架构泛化

为排除奖励只拟合 Vocos 痕迹的可能，论文把声码器换成结构不同的 BigVGAN，保持 TTS2 流程与预算不变。下表展示 F5-TTS 在两种声码器下的字错率、相似度与自然度，预算均为 256 次函数求值，可直接对比基线与 TTS2 的增量是否跨声码器成立。

| Method | Vocoder | WER (%) ↓ | SIM-o ↑ | UTMOS ↑ |
| --- | --- | --- | --- | --- |
| Baseline (ODE, NFE=256) | Vocos | 2.41 | 0.68 | 3.92 |
| Baseline (ODE, NFE=256) | BigVGAN | 2.04 | 0.65 | 3.64 |
| TTS2 (NFE=256) | Vocos | 2.18 | 0.68 | 4.10 |
| TTS2 (NFE=256) | BigVGAN | 2.04 | 0.67 | 3.75 |

两种声码器下 TTS2 均未退化。Vocos 上自然度从 3.92 升到 4.10，字错率从 2.41% 降到 2.18%，相似度保持 0.68。BigVGAN 上自然度从 3.64 升到 3.75，相似度从 0.65 升到 0.67，字错率持平于 2.04%。增量方向一致，说明奖励捕捉的是梅尔频谱本身的质量，而非某款声码器的偏好，跨后端稳健性成立。

跨架构检验把同一套三阶段流程搬到基于最优传输的 Matcha-TTS，在单说话人 LJSpeech 上用 Vocos 与 HiFi-GAN 两种后端评测，预算为 40 次函数求值。下表给出基线确定性解码与叠加 TTS2 后的三项指标，相似度此时指合成与同句真值的余弦相似，可检验方法是否依赖零样本克隆结构。

| Method | Vocoder | WER (%) ↓ | SIM-o ↑ | UTMOS ↑ |
| --- | --- | --- | --- | --- |
| Matcha-TTS (ODE) | Vocos | 3.01 | 0.82 | 4.10 |
| Matcha-TTS + TTS2 | Vocos | 3.01 | 0.83 | 4.25 |
| Matcha-TTS (ODE) | HiFiGAN | 2.01 | 0.84 | 4.14 |
| Matcha-TTS + TTS2 | HiFiGAN | 2.01 | 0.85 | 4.25 |

两款声码器下自然度都从 4.10 到 4.14 区间升到 4.25，相似度各提升 0.01，字错率分别持平于 3.01% 与 2.01%。没有出现为提升自然度而牺牲可懂度的反转，证明阶段划分与验证器组合不绑定于 F5 或 E2 的网络细节，对不同流匹配实现具有可迁移性，但提升幅度小于零样本场景，单说话人任务本身的天花板更高。

### 静态阶段边界与验证器依赖划定了哪些适用前提

静态分界是首要边界。\(t_1\) 与 \(t_2\) 取自数据集平均收敛平台，F5-TTS 为 0.3 与 0.6，E2-TTS 为 0.1 与 0.4，对评测集有效，但对高度失配的提示音、新语言或异常韵律未必最优。原文交替搜索已证实在分布内调参收益甚微，未来需要按每条语句动态估计转折，例如用投影估计的置信度或轻量分类器在线判断语义与音色是否稳定。

验证器依赖是第二重代价。单验证器基线已暴露奖励投机风险，相似度最优者自然度垫底，自然度最优者相似度受损。TTS2 用分阶段隔离缓解了冲突，符号秩检验在自然度上对全部基线显著，相似度上对基线与自然度优化基线显著，但对纯相似度优化基线仍落后，说明多奖励平衡不等于每项都第一，效果上限取决于所选验证器的质量与互补性，换用统一语音语言模型做整体验证仍是开放方向。

复现前提需要区分三件事。模型权重沿用官方预训练，无需训练，但本次未收到可验证的可用资源链接，代码、权重与试听页的公开状态未确认，不能视为已可直接运行。复现除流模型外，还需 Vocos、BigVGAN 或 HiFi-GAN 其一，Whisper-large-v3、WavLM-large 与 UTMOS 预测器各一，主观部分需 20 位听众与 30 条抽样在安静戴耳机条件下双盲执行，客观预算需严格对齐 256 次函数求值。

工程选型上，若追求最高听感与内容准确且能接受约 2.84 的实时率，可选 \(N\) 为 8 的三阶段配置。若追求最低延迟，优选策略的 1.64 更合适，但要接受单维度偏科。若在新声码器或新架构上落地，建议先复刻投影收敛曲线确认 \(t_1\) 与 \(t_2\) 是否漂移，再小预算试探粒子数，避免直接把 64 粒子的大预算用于在线服务。有试听页时应重点对比基线在音色稳定性与尾段瑕疵上的差异，而非仅看单句自然度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与帧移，默认声码器为 Vocos，另测 BigVGAN 与 HiFi-GAN，实时率按 10 秒语音在单张 NVIDIA A100 上统计
- **训练与评测数据**：无模型训练阶段，直接加载官方预训练权重；评测用 LibriSpeech-PC test-clean、Seed-TTS test-en、Seed-TTS test-zh 与 LJSpeech，另用 Emilia 验证子集做分界搜索
- **算力与训练耗时**：无模型训练阶段，推理评测用单张 NVIDIA A100，主实验固定 32 步与 8 个粒子，总预算为 256 次函数求值
- **核心超参数与配置**：无分类器引导强度 2.0，摆动系数负 1.0，生成速度 1.0，目标均方根 0.1，温度 1.0，有效样本量阈值 0.5，扩散尺度 0.03，F5-TTS 分界 0.3 与 0.6，E2-TTS 分界 0.1 与 0.4
- **推理速度与部署开销**：256 步基线实时率为 1.73，优选为 1.64 与 1.66，序贯蒙特卡洛为 7.00 与 6.04，TTS2 为 2.84，方向越低越好
- **开源产物与协议状态**：原文声称代码、模型与试听公开，但本次未收到可验证的可用资源链接，公开状态未确认，复现需自行准备官方权重与评分模型
- **附录与补充材料要点**：附录给出分界交替搜索、预算放大的完整数值、主观双盲流程、单步随机更新与权重归一化细节、分阶段耗时分解以及自然度与相似度的显著性检验

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2541`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2541.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2541`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留线性插值推导兼容现成CFM的SDE分支搜索空间，并给出Tweedie后验均值投影与ESS重采样控制全流程。

- 核心优势：在LibriSpeech-PC等公开集上以256 NFE固定预算对比32步与256步ODE及BoN与SMC，并附声码器与粒子扩展直接消融与Wilcoxon检验。

- 主要短板：正文SMOS作3.56而表2作3.59存在字面出入且Table1提取错位需交叉核对，影响表文一致性。

- 主要短板：摘要声称代码模型样例已公开但提取文本仅为占位符，无可点击地址与许可证说明且无可验证HTTPS资源。

- 主要短板：相位边界为数据集级静态值且F5-TTS与E2-TTS分别取值，对域外提示与新语言需重做收敛分析。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
