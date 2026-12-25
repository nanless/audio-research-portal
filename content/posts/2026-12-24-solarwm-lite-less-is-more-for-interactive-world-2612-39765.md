---
title: "SolarWM-Lite: Less Is More for Interactive World Models"
date: 2026-12-24
draft: false
tags: [视频生成, LoRA, 数据集, 数据集构建, 实时处理]
categories: [论文速递]
description: "通过筛选少于原语料 5% 的 67,074 个片段、把双向适配缩短到 4,000 步，并在冻结的第一阶段模型上训练可直接插入四步学生的事件与记忆 LoRA，SolarWM-H3-Lite 在视频、相机控制与长程持续性基准上获得提升，同时保留了联合音视频生成能力；代价是这些提升混合改变了数据与训练步数，音频质量没有被单独量化，实时时延依赖编译、图重放、替换解码器与未披露的硬件条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39765"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SolarWM-Lite：筛选数据、可转移能力适配器与实时音视频世界模型"
paper_digest_original_title: "SolarWM-Lite: Less Is More for Interactive World Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39765v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39765v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39765v1.pdf"
paper_digest_version_manifest_sha256: "4dfbf12ff1c562969fdc1af33637c7e8034191f4cbc1cd38e293ca23149153d4"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "通过筛选少于原语料 5% 的 67,074 个片段、把双向适配缩短到 4,000 步，并在冻结的第一阶段模型上训练可直接插入四步学生的事件与记忆 LoRA，SolarWM-H3-Lite 在视频、相机控制与长程持续性基准上获得提升，同时保留了联合音视频生成能力；代价是这些提升混合改变了数据与训练步数，音频质量没有被单独量化，实时时延依赖编译、图重放、替换解码器与未披露的硬件条件。"
paper_digest_reader_sections: [{"heading":"长程音视频交互为何受数据质量与重复训练拖累","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"少于 5% 的筛选语料、三阶段基座与可转移能力适配器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"事件可见性掩码与几何记忆检索如何约束注意力","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练、冻结边界与教师强制到反向采样的方向差异","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"基准上的主结果、记忆收益拆解与公平性边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"推理加速的逐级收益与多事件调度的未覆盖边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未验证的音频质量、部署前提与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junchao Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shengju Qian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zixin Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhuoran Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Guian Fang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dongyue Lu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinye Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yue Su"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianghao Kong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yihua Du"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhuotao Tian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinting Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shaoshuai Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xin WANG"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Li Jiang"}]
paper_digest_abstract_sha256: "a2e5af98421fd67617608540db25de6c982f9888f60dfbc96fa619068452acb8"
paper_digest_sidecars: {"citation.bib":{"sha256":"5591cdf0d4dd660be4747fcd7c6333c166eda57a2078e7b052a4cb4d33cbefce","url":"/audio-research-portal/client/papers/2026-12-24/2612-39765/citation.bib"},"citation.json":{"sha256":"0f88b9d58724cb23156182356158ddb374d6e828ca5eb7026f6a2e865adc2ea0","url":"/audio-research-portal/client/papers/2026-12-24/2612-39765/citation.json"},"citation.ris":{"sha256":"7af8456aa033a83bb0966f7aa0132268e54177552eb3a40be74e09f4552ef1fd","url":"/audio-research-portal/client/papers/2026-12-24/2612-39765/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a740b47f1cec856c477caddb73b6d76ef552ba6c8565670ba1c23498785b740a","url":"/audio-research-portal/client/papers/2026-12-24/2612-39765/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b0d51bb3ecbcb77627edcde131a370e59abf3dad78ee54e213d7bb7ae0f3c86a"
paper_digest_api_reader_plan_sha256: "df9e225825a355d888e8669d7b2649c83c63e5352badedbca2d6e680dd749636"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "95c72ad82470df65270f1db2837141ff2f449e59b2aa758988d7c0bea609e56e"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8000159b0351e328cb0ec877a7fe1e600effd9303a8f56d261a8145f0f9f93f4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b3bfd11896628d2b3e957bd6d3effd8f28aca1120d428da6f9ae0c9a51d1569f"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1ef1d7c2ae80acef409fadaa6c6919b17c372597d372185957bad4adcf858501"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SolarWM-Lite：筛选数据、可转移能力适配器与实时音视频世界模型

> 英文题目：*[SolarWM-Lite: Less Is More for Interactive World Models](https://arxiv.org/abs/2612.39765v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.2/10 | 技术严谨 6.9/10 | 实验充分 6.4/10 | 清晰度 7.1/10 | 影响力 3.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Junchao Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Shengju Qian：机构信息未能从 arXiv PDF 文本可靠映射
- Zixin Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhuoran Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Guian Fang：机构信息未能从 arXiv PDF 文本可靠映射
- Dongyue Lu：机构信息未能从 arXiv PDF 文本可靠映射
- Xinye Li：机构信息未能从 arXiv PDF 文本可靠映射
- Yue Su：机构信息未能从 arXiv PDF 文本可靠映射
- Xianghao Kong：机构信息未能从 arXiv PDF 文本可靠映射
- Yihua Du：机构信息未能从 arXiv PDF 文本可靠映射
- Zhuotao Tian：机构信息未能从 arXiv PDF 文本可靠映射
- Xinting Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Shaoshuai Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Xin WANG：机构信息未能从 arXiv PDF 文本可靠映射
- Li Jiang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 交互式视频世界模型根据初始画面、镜头运动、玩家动作或文本事件生成后续观察；本文所用的 MiniMax-H3 主干还保留同步音视频生成能力。常见路线每增加一种能力，就追加异质语料并重新执行双向训练、教师强制因果初始化和分布匹配蒸馏（DMD）。大量片段只在事件动态、声画匹配或镜头轨迹中的部分条件上合格，混入后可能带来冲突监督；同时，少步蒸馏模型容易与训练时条件绑定。核心成本因此随语料规模、训练阶段数和能力数量共同增长。

**核心思路与方法架构：** SolarWM-Lite 冻结 33B MiniMax-H3 主干，只训练低秩适配（LoRA）增量。基础模型使用 67k 精选片段，处于 1.43M 片段原语料的 5% 以下；双向镜头控制由 20k 步缩至 4k 步，随后是 2k 步教师强制因果初始化和 1k 步 DMD 四步学生。相机控制通过投影相对位置编码并入既有自注意力，无须增加独立控制分支。新增能力先在冻结的第一阶段因果模型上训练一个 LoRA，再把该增量直接叠加到固定四步学生，不再训练能力专属教师或重跑 DMD。事件文本只在指定块起始后对当前查询可见，且不进入滚动键值缓存；记忆 LoRA 则按视锥重叠与相机接近度取回已生成旧视图，并以保留各自相机位姿的干净词元供后续块读取。

**关键实验与核心代价：** 在同一 128 样本留出集上，双向 SolarWM-H3 的 FVD（Fréchet 视频距离，越低越好）由 214.87 降至 SolarWM-H3-Lite 的 164.55，原文报告降幅 23%。论文称双向 Lite 在 158 个案例的 WBench 导航划分比较中排名第一。Orbia 的 720 个长时程案例上，挂载记忆 LoRA 的四步 Lite 总体为 81.41，高于 WorldCrafter 的 80.50；固定 SolarWM-H3 加入记忆 LoRA 时，总体由 76.32 升至 77.46，持久性由 70.28 升至 75.50，Lite 加记忆的持久性为 79.89。推理侧，稳态 DiT 吞吐由 7.09 提高至 31.49 FPS，串行 DiT 与流式解码达到 24.38 FPS；排除网络和浏览器后，后端动作到首帧延迟由 6.90 s 降至 0.58 s，网页部署中按键到显示的中位延迟为 1.15 s。

**适用边界与深读导览：** 事件在约 0.71 s 的 17 帧块边界生效，同一时刻只有一个活动事件槽；天气或光照渐变只以块级粗窗口建模，缺少连续强度控制，未见过的精细手部操作还可能破坏接触关系。WBench 与 Orbia 的外部结果多取自官方榜单，采样步数不统一；数据量与双向步数同时变化，也缺少独立拆分归因。可见实验未给出音频质量、同步或主观听测结果，事件控制主要依赖定性比较和 8 个案例调度试点。深读时应重点核查数据筛选与步数缩短的各自作用、第一阶段 LoRA 迁移到 DMD 学生的适用边界，以及视觉与推理收益和音频证据缺口之间的取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 长程音视频交互为何受数据质量与重复训练拖累

交互式音视频世界模型接收初始画面以及相机运动、玩家动作或文本指令，逐步预测未来画面与同步声音，并保持长时程视觉质量、时间连贯与逐拍控制响应。对语音、音乐或音频方向的研究生而言，这篇论文的对象聚焦联合视频与音频生成；音频与画面共享时间线并作为生成条件，独立音频输出指标属于另一类评测对象。

主流路线在数据与训练两端同时加码：数据来自时长、画质、运动分布和相机约定各异的多个源，训练依次完成双向相机控制、教师强制因果初始化与分布匹配蒸馏（DMD），得到少步因果生成器。新增文本触发事件或重访记忆这类能力时，常见做法是重新收集数据，再重跑双向训练、教师强制训练与 DMD 全流程；成本随语料规模与能力数量一起增长。

数据瓶颈还涉及片段属性匹配。交互推演需要镜头内场景变化、声音与画面匹配、足以学习控制的相机轨迹以及清楚的事件起始；大语料中大量片段只满足其中一部分，加入后增加训练成本，并可能带来互相冲突的监督。模型瓶颈在于教师强制使用干净历史训练，而部署时从模型自己生成的带误差历史继续推演；少步蒸馏还把模型绑定到原有训练条件，因此新增能力需要专门适配。

论文据此追问三项成本能否压缩：严格筛选的小数据与更短双向适配能否改善控制，一次训练的能力 LoRA 能否直接插入既定四步学生并省去重蒸馏，以及推理优化能否把联合生成推进实时。最集中的定量证据覆盖视频质量、相机控制与长程持续性；音频方面保留的是原主干能力，已报告材料中的证据主要围绕视频、控制与持续性指标。

### 少于 5% 的筛选语料、三阶段基座与可转移能力适配器

方法骨架由五个环节组成：多源数据引擎把视频、音频、公制相机、描述与质量元数据放在同一时间线；筛选后的 67,074 个基础片段用于共享基座；基座依次完成 0.5 阶段双向相机控制、第一阶段教师强制因果初始化与第二阶段 DMD 少步蒸馏；事件与记忆各训练一个能力 LoRA，冻结第一阶段模型后直接插入固定四步学生；最后以编译、注意力后端替换、历史键值复用、CUDA Graph 与单潜变量流式解码降低时延。

#### 数据筛选与混合口径

数据引擎先处理 1,425,694 个规范片段，约 25.85 TB，来自 10 个源数据集、14 个可寻址数据所有者。片段分入特高、高与拒绝三个互斥层级；拒绝片段仍归档元数据与失败码，便于修改配方时保留相机估计结果。筛选偏好镜头内动态、音画对齐与干净相机运动；Kimi-K3 负责提示与视觉质量筛选，Qwen3-Omni 生成对齐音频描述，事件片段另有事件文本与起始标注。

事件数据由大语言模型提示驱动 MiniMax-H3 合成，并标注事件文本及其观察到的起始时点；记忆数据由静态全景或运动全景构造相机离开后再返回的轨迹，再组成历史视图与目标视图对；真实视频、游戏画面、全景与合成事件共同汇入平衡子集。下面的流程图并排给出事件、记忆与音频标注进入训练集的分支，并显示这些来源覆盖真实拍摄与虚拟环境。

![原论文 Figure 2：Data curation and source diversity.](/audio-research-portal/images/papers/2612.39765/figure-2-bd04b64bde65923b.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：数据筛选与来源构成：事件、记忆轨迹和音频标注汇入约 67,000 条平衡子集（原论文 Figure 2）。*

这一流程把大规模候选收敛到 67,074 个基础训练片段，另留 2,221 个测试片段；基础训练集占规范池 4.7%，低于 5%。事件与记忆在基础混合之外按训练配方追加：事件分支保留普通无事件片段作对照，记忆分支按离开后再次返回的监督成对采样。音频描述参与筛选与标注；已报告的数据规格覆盖视频、相机与描述信息，音频采样率、码率与音频质量分数的具体数值尚待补充。

下表截取原文总量口径与三个训练混合口径，便于核对“少数据” 的规模，以及事件、记忆适配器各自的训练集如何叠加。被截去的来源子项属于表格裁剪；事件或记忆混合规模各自对应不同的训练阶段与采样口径，阅读时需与正文采样说明一并理解。

| Partition / training subset | Clips / seqs. | Share / note |
| --- | --- | --- |
| Canonical pool total (∼25.85 TB) | 1,425,694 | 10 sources |
| SolarWM-Lite curated base (train) | 67,074 | 4.7% of 1.43M |
| Event LoRA mixture (train) | 79,517 | 48.0% event |
| Memory LoRA revisit set (train) | 3,282 | 1:1 w/ base |

截取行给出规范池总量 1,425,694 个片段；基础训练集 67,074 个，约占规范池 4.7%，另有 2,221 个留出测试片段。事件 LoRA 混合达到 79,517 个片段，其中事件片段占 48.0%；记忆 LoRA 重访集为 3,282 条序列，“与基础按 1:1” 指批次采样比例。各口径分别服务相应训练阶段。

#### 1 秒输入如何穿过生成块

取 24 FPS 下连续 1 秒即 24 个像素帧作为具体输入，初始画面、场景描述与当前相机动作一起进入模型；存在事件时，事件文本切出的词元放入活动槽位。前 17 帧组成一个生成块：因果变分自编码器（VAE）把 17 帧压成持续帧数为 1、4、4、4、4 的五个潜变量，每个潜变量含 1,008 个空间词元，该块共有 5,040 个视频词元；文本条件 \(C\)、活动事件 \(E\) 与音频词元 \(A\) 在同一自注意力序列中计算，音频词元数量和音频采样率尚待披露。

该块经过四步去噪得到五个潜变量，再由流式解码器逐个还原为 17 帧；剩余 7 帧落到下一个 17 帧块，因此 1 秒请求跨越约 0.71 s 的块边界，响应粒度受该边界约束。在连续会话里，最近五个已完成块留在键值缓存，最多五个旧潜变量可由记忆库召回并作为 \(M\) 送入当前块；相机控制把相机投影矩阵融入原有自注意力，保持主干结构。音频与视频共用序列和时间线；独立音频输出时延尚待披露。

### 事件可见性掩码与几何记忆检索如何约束注意力

事件能力规定场景变化何时开始，记忆能力支持回到旧地点时恢复已见内容。两者都在同一自注意力框架内实现：事件通过额外词元及其可见性掩码进入，记忆从既有生成潜变量库中检索少量旧帧并作为干净视频词元送入注意力。下面分别说明事件词元的单槽位可见性、几何检索与注意融合。

#### 事件词元的单槽位可见性

事件描述与初始帧、场景描述一起送入冻结的 Qwen3-VL 编码器，只切出后缀事件词元；这些词元读取共享条件 \(C\) 与自身，而 \(C\) 对事件保持不可见，事件位置从场景描述之后开始。对当前第 \(k\) 个块和起始块 \(k_e\)，当 \(k < k_e\) 时沿用不含事件的可见性；遇到 \(k \ge k_e\) 时把事件加入可见集合，起始块上事件已经生效。起始时机由注意力可见性控制，此前已生成历史保持原有计算；事件词元进入当前块注意力，滚动键值缓存保存已生成的视频历史。

事件文本的编码方式与生成块粒度共同决定可编程性。面板（a）展示如何把初始帧、场景描述和事件文本一起送入冻结编码器，再只切出事件后缀词元放入单一活动槽位；面板（b）展示 17 个像素帧如何压成五个非均匀潜变量，并在一次四步去噪中整块生成，因此事件起点被量化到约 0.71 s 的块边界。

![原论文 Figure 12：Event token encoding and chunk onset granularity.](/audio-research-portal/images/papers/2612.39765/figure-10-ea0db7f70ef32d63.png)

*论文图 10：事件文本的后缀编码与 17 帧块组成的 0.71 s 触发粒度（原论文 Figure 12）。*

面板（a）中，事件词元读取共享条件及自身，共享条件保持对事件不可见；块号 \(k < k_e\) 时不加载，达到 \(k \ge k_e\) 时加载。面板（b）把 17 个像素帧压成持续帧数为 1、4、4、4、4 的五个潜变量，合计 5,040 个视频词元，并由一次四步去噪原子生成；块内启动时刻由该块边界统一决定。

连续事件沿用同一单槽位接口：第 \(m\) 个事件到达起始块 \(k_m\) 时装入 \(E_m\) 并卸载前一个，当前块看到的是满足 \(k_m \le k\) 的最新事件；第一个事件之前保持无事件可见性。每个块最多读取一个事件，事件词元成本不随历史事件数增长。卸载事件词元后，画面效果继续留在已生成的视频词元中，雪花或灯光变化由后续块通过历史键值继续读取。8 个三事件小案例中，轮换调度有 6 个最好或并列；累积保留此前事件在 0 个案例胜出。

#### 几何检索与注意融合

记忆库保存已完成块的生成潜变量及其相机参数。对查询块 \(j\)，最近五个块留在键值窗口，索引满足 \(b < j-5\) 的更早块进入可检索范围；每个候选相机在四个对数间隔深度范围内取 \(8 \times 8\) 图像网格，共 256 点，统计落入候选视场与深度边界的点数 \(n_i\)，以 \(n_i/256\) 的覆盖比例并扣除相机位移和光轴旋转惩罚排序。最多取五个旧潜变量作为干净记忆词元，同分按记忆库顺序打破并列；它们共享固定的时间位置 \(-1\)、保留各自空间位置，并用自身相机参数经投影相对位置编码标定。

检索负责从历史库中确定哪些旧帧有资格进入当前上下文；融合由当前块在联合注意力中读取这些干净记忆词元并生成新画面。几何排序与联合注意力共同完成选择与使用，学习式检索器、独立记忆编码器和显式三维场景表示处于设计范围之外。下面的回放展示相机重访桥面时的候选旧视图。

![原论文 Figure 10：A retrieval replay on a rendered camera path.](/audio-research-portal/images/papers/2612.39765/figure-8-1be47d40ac1278e2.png)

*论文图 8：记忆检索回放：查询块从历史潜变量库选出五个桥面旧视图（原论文 Figure 10）。*

这次查询发生在 RGB 48.71 s 的第 1,169 帧；候选来自索引 0 至 62 的块，共 315 个潜变量。排序前 5 名的 RGB 时戳从 9.21 s 到 9.75 s，几何分数依次为 0.952、0.937、0.882、0.866、0.863，画面均是先前经过桥面的视角；5 帧均来自较早的一次过桥，选择依据为几何分数与投影覆盖。

因果约束把当前块、历史与记忆分开：当前块读取记忆 \(M\) 与近期历史 \(H\)，记忆的可见范围限于共享条件、自身及查询之前的历史；当前干净目标与未来查询保持不可见，共享文本与锚点也保持对记忆的独立。训练时每个查询拥有自己的记忆组，后来的查询所选旧帧对先前块隐藏，避免目标泄漏；推理时记忆库收录已完成生成帧，召回依据来自模型自己的过去输出。

### 三阶段训练、冻结边界与教师强制到反向采样的方向差异

基座训练始终冻结 MiniMax-H3 的 33B 主干权重，每一阶段只更新一套 LoRA：0.5 阶段用双向注意力和原生流匹配目标学习相机控制，训练 4,000 步，相比原 20,000 步缩短 80%；第一阶段切到因果注意力，当前加噪块读取干净真值历史并遮蔽未来块，以 AnyFlow 在采样噪声级之间监督，训练 2,000 步；第二阶段以 DMD 在模型自己生成的历史上训练四步因果学生，训练 1,000 步。冻结的 0.5 阶段模型提供真实分布分数，另有学习的假分数模型估计学生分布；DMD 的更新方向来自假分数与真分数之差经学生雅可比转置回传，使学生的生成分布贴近冻结的 0.5 阶段教师。第二阶段使用模型自己的历史，把训练与自回归推理的错位纳入更新。

#### 训练方向与采样方向

这里涉及两条方向轴。沿块序列的时间轴，第一阶段的教师强制把此前干净真值作为条件，只预测当前加噪块，未来块保持遮蔽；推理按块正向推进，已生成块进入键值缓存。沿单个块内部，训练目标把加噪状态映射回速度或噪声目标，推理则从初始噪声用四步反向去噪逐步还原五个潜变量。这两步对应块内生成轨迹的求解，视频时间顺序仍沿块序列前进。第二阶段在生成历史上训练，缩小教师强制历史与自回归推理历史之间的差距。

相机条件直接融入现有自注意力：每帧世界到相机的变换与归一化内参组合成投影矩阵，对现有自注意力中的查询、键和值通道做投影变换，其余通道保留原多模态旋转位置编码。相对投影几何由此进入同一注意力计算，全序列的联合音视频自注意力布局保持不变；相机估计与筛片阶段使用公制 6 自由度轨迹、视场与重投影过滤。

#### 能力 LoRA 的冻结与拼装

事件 LoRA 在冻结的 \(W_0+\Delta_1\) 上单独训练，秩为 384，共 2,000 步教师强制训练并采用指数滑动平均；训练混合为 79,517 个片段，其中 38,169 个事件片段占 48.0%，41,348 个无事件对照占 52.0%。加入对照使适配器在事件槽位为空时保持沉默，避免无提示时出现场景变化。记忆 LoRA 也冻结 \(W_0+\Delta_1\)，秩与缩放系数均为 384，使用 AdamW、学习率 0.00003、预热 100 步、权重衰减 0.01，并在重访序列和空记忆的高质量批次之间按 1:1 采样。

记忆训练以目标生成损失监督完整查询窗口；检索损失与重建损失留在目标之外。静态全景与运动全景按 3:1 采样，验证集每个来源各 8 条。拼接时第二阶段增量写作 \(\Delta_2=\Delta_1+\delta_{\mathrm{DMD}}\)，能力适配器单独叠加，推理权重为 \(W_0+\Delta_2+\Delta_{\mathrm{cap}}\)，因此 \(\Delta_1\) 只计一次，每种能力只需新增对应适配器。采样温度、完整随机种子集合与训练硬件在原文中留待披露。

### 基准上的主结果、记忆收益拆解与公平性边界

#### 基准协议与主分数

评测分三层：双向基座在同一批 128 个留出样本上比较 Fréchet 视频距离（FVD），数值越低越好；WBench 导航划分有 158 个案例，比较短视频质量、相机控制与场景设置，作者从官方榜单取其他方法分数，并用官方权重复测 SolarWM-H3；Orbia 有 720 个案例，面向相机或动作控制的模型，报告综合分及六个维度，分数越高越好。不同方法的采样步数存在差异，榜单中还有标为未知的设置，因此排名对应各自报告设置，属于设置匹配下的榜单比较；同算力受控消融尚待补充。

WBench 的组行报告五个维度平均值，缩进行再列各维度子指标；这属于先按报告维度汇总，再列子指标的层次。Orbia 综合分与六个维度之间的加权方式在原文中留待披露；案例级原始分数与置信区间也未给出，现有报告支持榜单层面的比较，样本等权、维度等权与两组训练差异显著性的判断需要额外证据。

下面按原句口径汇总三项主要结果：WBench 导航划分的双向模型比较、同一留出测试集上的双向 FVD，以及 Orbia 四步记忆系统的排名。3 个条件使用不同案例集与指标方向，表中分别列出原文直接给出的分数和相对降幅；不同分母保持分离，表中只列展示行。

| 评测设置 | 原文报告的数值 |
| --- | --- |
| WBench 导航划分，SolarWM-H3-Lite 相对 SolarWM-H3 | 综合分从 74.8 到 82.7；视频质量从 77.4 到 84.7；场景设置从 72.3 到 88.2 |
| 同一留出测试集的双向生成 | FVD 从 214.87 到 164.55，原文报告降幅 23% |
| Orbia 四步 SolarWM-H3-Lite 加记忆 LoRA | 综合分 81.41，在比较模型中排名第 1 |

FVD 是同一留出集上的相对降幅，方向为越低越好；WBench 综合分由 74.8 升至 82.7，视频质量 77.4→84.7、场景设置 72.3→88.2；但五项维度并非全部高于 SolarWM-H3：Interaction 87.6 低于 91.3，Spatial 80.9 低于 90.5（也低于 HY-World 的 90.7）。，原文给出综合分、视频质量与场景设置均提高。该收益同时改变筛选数据与双向适配步数；论文仍待给出“只减步数” 或“只在全量数据上筛质量” 的完全对照，收益归因需要后续拆分。Orbia 条目是四步学生加记忆 LoRA 的榜单成绩；已报告评测集中于视频、控制与持续性，音频质量指标与人工听测由其他证据补充。

#### 记忆 LoRA 的收益拆解

Orbia 的版本分解在原文中保留三行：不带记忆的四步 SolarWM-H3、同一主干加记忆 LoRA，以及 SolarWM-H3-Lite 加记忆 LoRA。这一分解把“记忆适配器在同一主干上的增量” 与“基础模型更新后再加记忆” 分开；不带记忆的 SolarWM-H3-Lite 行尚待补充。下表按这 3 行完整列出综合分与持续性两列。

| Four-step model | Overall | Persistence |
| --- | --- | --- |
| SolarWM-H3 | 76.32 | 70.28 |
| SolarWM-H3 + Memory | 77.46 | 75.50 |
| SolarWM-H3-Lite + Memory | 81.41 | 79.89 |

前两行主干同为 SolarWM-H3，加入记忆 LoRA 后持续性从 70.28 升到 75.50，原文报告提高 5.22 分，可隔离记忆适配器在该主干上的作用。第三行同时包含更新后的基础模型与记忆适配器，相对第一或第二行的全部增量同时含基础模型更新与记忆收益；表中还保留综合分与持续性两列，其余维度与榜单外模型需另行查看。缺少不带记忆的 SolarWM-H3-Lite 行，是这张版本表的覆盖边界。

定性对比覆盖文本事件、长程第三人称场景与重访；这些展示采用相同初始帧、相机路径或按键动作，个别配对示例固定随机种子 42，用来直接比较首次经过与返回。它们能说明失效模式，如角色变暗、色调漂移、旧物体消失或重访场景不一致；多随机种子统计与声音试听需要另行补充。

### 推理加速的逐级收益与多事件调度的未覆盖边界

#### 推理加速的逐级贡献

推理路径把一块定义为 17 个保留帧、五个潜变量、四步去噪加一次键值刷新。为避免把编译预热与稳态混在一起，所有计时先预热对应形状，再比较同一分辨率、提示长度和上下文范围下的稳态块。下面的单面板图按执行层逐级展示扩散 Transformer（DiT）侧收益；键值刷新计入块延迟，步数与刷新次数保持不变。

![原论文 Figure 14：Staged DiT speedup. Chunk time (4 denoising passes + 1 KV refresh) drops from 2,396.49 ms to…](/audio-research-portal/images/papers/2612.39765/figure-12-e22715b69dab8a02.png)

*论文图 12：扩散 Transformer 的逐级加速：单块延迟与等效吞吐变化（原论文 Figure 14）。*

该单面板的横轴是等效 DiT 吞吐，单位用帧/秒（FPS），5 条均对应每块四次去噪加一次键值刷新的固定条件。原生基线为 7.09 FPS，对应 2,396 ms；全模型编译后为 16.40 FPS，注意力后端改进后为 22.16 FPS，历史键值复用后为 23.19 FPS，加入 CUDA Graph 后为 31.49 FPS，对应 539.91 ms、条形标签取整为 540 ms。这些数值覆盖 DiT 侧；端到端帧率还要计入 VAE 解码与网络传输。

DiT 变快后，原生七潜变量 VAE 解码器成为另一处独立成本，并且需要等待下一个块再补两个潜变量才能解码当前五潜变量。下表只比较固定七潜变量窗口下编译前后的计算延迟、每秒可推进的潜变量组数和倍率；去除未来块等待的流式解码收益、端到端首帧收益在下一层单独说明。

| Native VAE config. | ms / 5 lat. | VAE FPS | Speedup |
| --- | --- | --- | --- |
| Uncompiled decoder | 821.87 | 20.68 | 1.00× |
| Compiled decoder | 450.84 | 37.71 | 1.82× |

在固定窗口条件下，编译把每推进五个潜变量的解码时间从 821.87 ms 降到 450.84 ms，解码吞吐从 20.68 FPS 升到 37.71 FPS，表中倍率为 1.82×；原文另报计算延迟下降 45.14%。该编译配置仍需两个未来潜变量，窗口等待条件保持不变；它改善的是解码计算，动作到首帧的排队时延另有来源。

面向交互的端到端口径还需区分 DiT 单独吞吐、串行 DiT 加 VAE 稳态吞吐、后端动作到首帧时延和网页按键到屏幕时延。下表同时保留优化前、优化后与倍率，各行计时起点以及网络与浏览器覆盖范围分别标明；静态 DiT、串行稳态、后端首帧与网页按键到屏幕对应不同口径。

| Metric | Original | Optimized | Gain |
| --- | --- | --- | --- |
| Static DiT throughput | 7.09 FPS | 31.49 FPS | 4.44× |
| Serial DiT + VAE (steady) | 4.92 FPS | 24.38 FPS | 4.95× |
| Backend action →1st frame | 6.90 s | 0.58 s | 11.9× |
| Web keypress →screen (med.) | — | 1.15 s | — |

表中 DiT 吞吐为固定形状的等效值，串行稳态在加入流式单潜变量解码后达到 24.38 FPS，原文概述约 24.4 FPS；后端动作到首帧从 6.90 s 降到 0.58 s，该行排除网络与浏览器，表示匹配首帧已就绪。网页行的 1.15 s 是按键到屏幕显示的中位时延；优化前基线处于网页端之外，破折号表示该项缺省，0.58 s 与 1.15 s 分属后端首帧与网页端到屏链路。

#### 多事件调度及失败证据

事件槽位只允许一个活动文本，因此连续事件用轮换策略：新事件到达就卸载旧词元。原文在 8 个三事件案例的三策略对照中，轮换有 6 个最好或并列，累积保留所有已开始事件在 0 个案例胜出，失败表现为重复动作或在同一对象上冲突修改；保留已完成事件结果摘要只在 2 个独立案例有帮助，却会把对象状态钉死，妨碍后续转换。该对照规模为 8 个案例，结果适合展示机制差异；统计显著比例需要扩大样本。

另一项边界案例是训练分布外的手部精细操作：在“把杏仁糖膏搓成球” 的未见片段上，四步学生能跟随估计相机和语义指令，却把杏仁糖膏举离烘焙纸，而沿台面滚动的动作尚待改善；长期多事件流式结果能延续先前花瓣和光照，新建物体约需 0.5 s 稳定。这些结果说明接触物理与时序粒度仍是当前边界。

### 未验证的音频质量、部署前提与复现边界

#### 音频与统计证据的缺口

音频方向的证据边界集中在指标覆盖。论文说明系统保留 MiniMax-H3 原生音视频与文本事件能力；已报告评测集中于 FVD、WBench、Orbia 的视频、控制与持续性分数以及视觉定性对比，音频质量客观指标、人工听测、说话人分离或声源特定指标、语音与音乐专项基准均待补充。Qwen3-Omni 的用途是生成对齐音频描述；生成音频在信噪比、层次、节奏或清晰度上的具体表现尚无对应测量。音频采样率、码率、声道与音频时延的具体数值尚待补充。

复现与比较还留下若干条件空白：主要榜单的方差或置信区间尚待报告，部分定性展示为单种子，Orbia 的版本表缺少不带记忆的 Lite 对照；榜单基线采样步数各异，部分设置标为未知。实时指标的加速器型号、显存占用、RTF、编译与预热时间尚待披露；后端首帧就绪、网页按键到屏幕和块稳态吞吐是三套计时口径，需要分别比较。

#### 接口与复现前提

事件接口的适用边界包括：单一活动槽位会把重叠提示串行化在块边界，若要对同一对象做并行修改，需要组合式多事件监督；天气或光照这类渐变只用向两侧各放宽一个块的粗窗口，能给出合理终态，连续强度控制仍待发展；块级掩码把最细响应限制在一个 17 帧块，更细粒度需要逐潜变量路由。训练片段要求事件完成后相机恢复运动不少于 46 帧，即 \(\ge 46\) 帧，以避免动作结束就停镜；块级事件接口的这一限制保持不变。

复现规格需要区分三件事：代码是否可得、权重是否可下载、系统能否直接运行。论文列出数据、代码与网站入口，并计划开源筛选子集；可核验材料对作者代码、能力 LoRA 权重、基础模型权重与数据集的当前公开状态仍缺确认，因此“计划开源” 与“当前可用” 需要分别记录。获得代码后，系统仍依赖冻结的大模型主干、外部相机与质量工具、编译与 CUDA Graph 环境以及形状相关预热；这些条件齐备时，论文中的吞吐和时延具备对应复现条件。

因此这篇工作的可迁移经验是：用音画对齐和相机质量筛选减少无效监督，把能力变化放在冻结主干上的适配器中，并分别处理训练时间方向与反向采样、几何检索与注意力融合；音频生成质量、真实网络时延与跨硬件部署的证据覆盖仍有扩展空间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：联合音视频生成，帧率 24 FPS，帧分辨率 768 × 1344；每 17 个像素帧组成约 0.71 s 的生成块，经因果 VAE 压成 1、4、4、4、4 的五个时间潜变量，每个潜变量 1,008 个空间词元，共 5,040 个视频词元，每块四步去噪。原文未披露音频采样率、声道、位深、码率、音频词元数、音频延迟与 RTF。
- **训练与评测数据**：规范池含 1,425,694 个片段、约 25.85 TB、来自 10 个源数据集；基础训练集 67,074 个片段，另有 2,221 个留出测试片段。事件 LoRA 混合为 79,517 个片段，其中 38,169 个事件片段占 48.0%，41,348 个无事件对照占 52.0%；记忆 LoRA 使用 3,282 条重访序列并与基础批次按 1:1 采样，验证集 16 条。评测含 128 个 FVD 留出样本、WBench 158 个案例和 Orbia 720 个案例。
- **算力与训练耗时**：原文未披露 GPU 型号、数量、显存与训练总时长。33B MiniMax-H3 主干权重冻结，基座三阶段分别训练 4,000、2,000、1,000 步；事件 LoRA 为 2,000 步教师强制训练，记忆 LoRA 配置见优化器设置。推理优化依赖编译、CUDA Graph、PyTorch SDPA（cuDNN）与 FlashAttention，但未给出具体加速器型号。
- **核心超参数与配置**：主干为 33B MiniMax-H3，LoRA 训练时主干冻结。双向相机适配 4,000 步，因果教师强制 2,000 步，DMD 1,000 步；事件 LoRA 秩 384、2,000 步并采用指数滑动平均。记忆 LoRA 秩与缩放系数均为 384，AdamW 学习率 0.00003，预热 100 步，β 为（0.9，0.95），权重衰减 0.01；静态与运动全景重访按 3:1 采样，记忆与高质量批次按 1:1 采样。原文未披露采样温度。
- **推理速度与部署开销**：四步学生模型每块执行四次去噪和一次键值刷新，生成 17 帧需 DiT 约 539.91 ms；固定形状下等效 DiT 吞吐从 7.09 FPS 升至 31.49 FPS，串行 DiT 加流式 VAE 稳态为 24.38 FPS，原文概述约 24.4 FPS。后端动作到首帧从 6.90 s 降至 0.58 s，排除网络与浏览器；网页按键到屏幕中位时延为 1.15 s。原文未披露显存占用、RTF 与具体 GPU。
- **开源产物与协议状态**：论文列出数据、代码与网站入口，并称将开源约 67,000 条筛选片段组成的紧凑子集；尚不能据此认定作者代码、能力 LoRA 权重、基础模型权重或数据已经公开。MiniMax-H3 主干、SolarWM 数据引擎与第三方评测榜单的获取状态也不由该声明决定。
- **附录与补充材料要点**：补充材料给出统一多源数据引擎、14 个数据所有者与三层划分，说明清洁板派生、相机与多轴质量标注；记忆部分给出 5 个最近块缓存、最多 5 个旧潜变量检索、256 点视锥评分、因果可见性及 3,282 条重访配置；事件部分给出单活动槽位、79,517 条混合与 2,000 步训练；推理部分列出 50 层 DiT 加速分解、编译后 7 潜变量 VAE 解码与流式首帧 0.58 s 的计时口径。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.39765v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结 33B 主干，仅用 67,074 个不足 5% 语料和 4k/2k/1k 三段 LoRA，使同集 FVD 由 214.87 降至 164.55，约降 23%。

- 核心优势：固定 SolarWM-H3 上的记忆 LoRA 配对对照使 Overall 由 76.32 升至 77.46、Persistence 由 70.28 升至 75.50，事件可见性规则也保持起始前图不变。

- 核心优势：逐级推理消融给出 DiT 块时延 2396.49→539.91 ms、吞吐 7.09→31.49 FPS，串行管线 4.92→24.38 FPS，后端首帧延迟 6.90→0.58 s。

- 主要短板：FVD 与 WBench 核心收益同时改变数据量和双向训练步数，且榜单各行采样步数不统一，缺固定预算交叉对照，无法唯一归因于筛选或缩短。

- 主要短板：Orbia 的 Lite 缺 w/o Memory 行；WBench 总体 82.7 虽第一，但 Interaction 87.6 低于 SolarWM-H3 的 91.3、Spatial 80.9 低于 HY-World 的 90.7 等关键分项未领先，事件仅 8 案例且无音频量化。

- 主要短板：实时与流式声明所依据的 DiT 吞吐和首帧延迟未披露 GPU 型号、显存等测试硬件规格，因此降级为 claim_only 工程证据。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
