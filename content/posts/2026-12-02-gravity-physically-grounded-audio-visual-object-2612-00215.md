---
title: "GRAVITY: Physically Grounded Audio-Visual Object Removal"
date: 2026-12-02
draft: false
tags: [音频编辑, 音视频生成, 扩散模型, 数据集]
categories: [论文速递]
description: "针对移除物体后剩余物体会产生新轨迹新接触与新声音而现有方法只会补背景或保留原声的问题，论文构建 49.6 小时的 IsaacWave 反事实仿真并微调 22B 参数联合扩散模型 GRAVITY ，以可视与音频双掩码分支引导生成，在仿真真值上以 28.00 的峰值信噪比， 0.74 的对数谱距离与 0.716 的对比物理响应分数全面领先并在 52 对真实录制上获得 93.3% 的人耳总体偏好，代价是依赖显式后果指令与精确掩码且采样延迟与显存开销原文未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.00215"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "删物改写因果： GRAVITY 如何生成新的碰撞轨迹与声音"
paper_digest_original_title: "GRAVITY: Physically Grounded Audio-Visual Object Removal"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.00215v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.00215v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.00215v1.pdf"
paper_digest_primary_task: "音频编辑"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对移除物体后剩余物体会产生新轨迹新接触与新声音而现有方法只会补背景或保留原声的问题，论文构建 49.6 小时的 IsaacWave 反事实仿真并微调 22B 参数联合扩散模型 GRAVITY ，以可视与音频双掩码分支引导生成，在仿真真值上以 28.00 的峰值信噪比， 0.74 的对数谱距离与 0.716 的对比物理响应分数全面领先并在 52 对真实录制上获得 93.3% 的人耳总体偏好，代价是依赖显式后果指令与精确掩码且采样延迟与显存开销原文未披露。"
paper_digest_reader_sections: [{"heading":"从补洞到改写因果：物理一致的音视频物体移除","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一场景两次仿真：可比的反事实对偶如何建成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"接触力激起模态，模态辐射声波：声音合成的物理链路","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双掩码分支引导的联合扩散：三阶段微调如何分工","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"仿真真值下的全面领先：新接触与新声音同时生成","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分阶段训练与人耳偏好的双重验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界，复现核对与选型建议：何时可用 GRAVITY","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Texas at Dallas"],"name":"Zijun Cui"},{"affiliations":["ELLIS Institute Finland","Aalto University"],"name":"Weiguo Pian"},{"affiliations":["University of Toronto"],"name":"Kai Wang"},{"affiliations":["University of Texas at Dallas"],"name":"Saksham Singh Kushwaha"},{"affiliations":["Adobe Research"],"name":"Sayan Nag"},{"affiliations":["ELLIS Institute Finland","Aalto University"],"name":"Qi Chen"},{"affiliations":["Adobe Research"],"name":"Kuldeep Kulkarni"},{"affiliations":["University of Texas at Dallas"],"name":"Yapeng Tian"}]
paper_digest_abstract_sha256: "839dabbd2aff9a1cd527cea0ad91417a40f8a6be89eb1c5b26b4d5f3f60ff761"
paper_digest_sidecars: {"citation.bib":{"sha256":"f4f01b0c50bf7a7c8a48e3a97ef191c658cfb3cc5d0baf522b773c5043480750","url":"/audio-research-portal/client/papers/2026-12-02/2612-00215/citation.bib"},"citation.json":{"sha256":"a7190544d5a69e9d5ad37a03fefda0c233e8d7a003e2d5c357a835ca988fc15a","url":"/audio-research-portal/client/papers/2026-12-02/2612-00215/citation.json"},"citation.ris":{"sha256":"5058505828c8de34059a5139368b68b06745aa75562f78c71d587d7bc7ae57e3","url":"/audio-research-portal/client/papers/2026-12-02/2612-00215/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ffad3405ce4f9f72d0ceb933842434d7ac074bac13a43c264d69deec04b755a8","url":"/audio-research-portal/client/papers/2026-12-02/2612-00215/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "acd6220561c2b5a3a493e23857d7cf3aef8f408a0ee778a21080f96a7f942a53"
paper_digest_api_reader_plan_sha256: "5340b58de0dfe3a083adcd04c669d7e0bb9197f51b6623ee3f215a6c527e93a2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8631e354d90507fcdb5915f6ede9cf07bbe605865461e056e12b01d95cc250fe"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "96aa05c5fcaf8d948ab4805c0b211b9a9f50833fda5fb2371d84e4bc09c61c55"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f64a9b45dfa797d252daac298a7aec7d1b12915747360ea1b00e321ef8eee7b"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "33fa4ca353dadf61fb515900c5132fe162b163900fe3518958fc052a79a075ea"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 删物改写因果： GRAVITY 如何生成新的碰撞轨迹与声音

> 英文题目：*[GRAVITY: Physically Grounded Audio-Visual Object Removal](https://arxiv.org/abs/2612.00215v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 8.1/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.7/10 | 工程/实践 4.6/10


## 👥 作者与机构

- Zijun Cui：University of Texas at Dallas
- Weiguo Pian：ELLIS Institute Finland；Aalto University
- Kai Wang：University of Toronto
- Saksham Singh Kushwaha：University of Texas at Dallas
- Sayan Nag：Adobe Research
- Qi Chen：ELLIS Institute Finland；Aalto University
- Kuldeep Kulkarni：Adobe Research
- Yapeng Tian：University of Texas at Dallas

## 📌 核心摘要

**问题与瓶颈：** 删除交互中的物体改变了世界状态，不同状态导致不同未来，其余物体走出新轨迹并与不同材质物体发生新接触，发出新声音。现有视频物体删除路线多做背景修复或阴影擦除，即使能随手柄删除气球漂浮等简单效应，也难以处理删除引入的跨物体新接触。联合声画模型虽能同时生成声画，但常让物体悬空滑过气隙并保留原碰撞声，声画不再服从力学与声学因果。根本困难在于缺乏同一场景有无目标物体的成对观测，真实复拍难以规模化且两次拍摄无法完全一致，模型无从学习接触变化与声音变化的对应规律。

**核心思路与方法架构：** 与最接近的微调音视频编辑基线相比，GRAVITY 的实质增量是只在 IsaacWave 反事实对上微调预训练联合声画扩散模型 LTX-2.5（22B 参数，48 个块），并以视觉掩码与音频掩码双控制分支显式指明何处与何时改变，其余权重以秩为 32 的低秩适配（Low-Rank Adaptation，LoRA）适配。单条样本看，3 秒至 5 秒输入视频以 30 帧/秒、768×448 像素编码，同步单声道音频以 44.1 kHz 采样，二者经冻结的视频与音频变分自编码器（Variational Autoencoder，VAE）变为参考词元并与加噪目标词元拼接，音频 VAE 输入为每 10 ms 一帧的对数梅尔谱。文本指令经预训练文本编码器注入双流交叉注意力，视觉四值掩码与音频四值掩码经各自冻结 VAE 编码后进入首 4 个块的零初始化控制分支，再叠加到主干对应块输入，分三阶段先训视频分支再训音频分支最后联合训练双流与跨流注意力，全程离线整段生成而非流式因果推理，直击无成对监督与声画解耦的根因。

**关键实验与核心代价：** 在 IsaacWave 测试集模拟掩码条件下，GRAVITY 视频峰值信噪比（Peak Signal-to-Noise Ratio，PSNR，越高越好 ↑）为 28.00，高于同条件最强可比基线微调后 VOID 级联的 26.42，音频对数谱距离（log-spectral distance，LSD，越低越好 ↓）为 0.74，低于微调后 InstructAV2AV 的 2.08，对比物理响应分数（Contrastive Physical Response Score，CPRS，越高越好 ↑）为 0.716，高于该基线的 0.569，音视频同步偏移（DeSync，越低越好 ↓）为 0.15 秒，低于未编辑输入的 0.20 秒。智能体预测掩码下优势保持，LSD 为 0.92，CPRS 为 0.680，仍在全部 9 列领先。人工主观评价显示，在 15 对真实录像每人 60 组盲测中，8 名受试者总体偏好 GRAVITY 的比例为 93.3%，音频后果项为 93.8%，而基于对比语言音频预训练（Contrastive Language-Audio Pretraining，CLAP，越高越好 ↑）的 CPRS 与音频标签分布散度（Kullback-Leibler divergence，KL，越低越好 ↓）趋势一致，但真实场景无人工听测时仅靠神经代理指标不可靠。主导收益来自双掩码与联合训练，阶段消融中仅训视频分支时 PSNR 升至 27.68 而 LSD 恶化至 3.46，补训音频分支后 LSD 回落至 0.82，最终联合微调达全部最优，代价是 22B 主干与双分支带来的训练与显存开销，原文未披露实测延迟、吞吐或 RTF。

**适用边界与深读导览：** 结论成立依赖指令已显式描述移除后果与掩码给出何处何时改变，模型本身不独立预测物理后果，且仅在仿真训练后向真实录像泛化，未覆盖多物体同时移除、严重遮挡或长时链式反应之外的部署场景。真实 52 对以第二遍录像为伪参考时，GRAVITY 的 PSNR 为 27.94、CPRS 为 0.607 领先，但 LSD 为 1.48 不及未编辑输入的 1.26，KL 与 DeSync 亦非最优，恰因两遍实拍在未变帧已相差 LSD 0.92，远高于仿真双分支的 0.07，故伪参考只能参考。可对照项目主页的仿真与实拍有声样例，观察新接触时刻与材质音色是否与目标一致，而非仅看单帧修复。欲深究模态振动与波传播耦合、掩码构造与三阶段训练细节，可查阅下方方法概述与实验结果及附录对应章节。

## 🔗 开源与复现资源

- 论文首页资源：<https://github.com/ZijunCui02/GRAVITY> — 链接可访问（HTTP 200）

- 论文首页资源：<https://huggingface.co/datasets/ZijunCui/IsaacWave> — 链接可访问（HTTP 200）

- 论文首页资源：<https://zijuncui.com/GRAVITY/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从补洞到改写因果：物理一致的音视频物体移除

删去交互中的一个物体并不只是擦除一块像素，而是把世界状态推向另一条分支，剩余物体会走上新的轨迹，撞上不同材质的新邻居，并发出新的声音。论文把这一要求明确为物理一致的音视频物体移除，输出的音频与视频须在力学与声学上共同成立。以引言左侧为例，木球原本沿金属斜面滚下并撞击玻璃罐，若拿掉斜面，木球应直接落入陶瓷碗并激起陶瓷的长鸣，而非保留玻璃的敲击。

模型接收的输入包括原场景的视频与音频，一段描述移除后果的文字指令，一路标出画面何处变化的可视掩码，以及一路标出声音何时变化的音频掩码，目标是重写剩余物体的运动与接触声。已有视频移除方法能让被手握的气球在删手后上浮，却难以处理移除引入的全新碰撞，更无法生成对应声音。联合音视频生成模型虽能同时输出画面与声音，但在图 1 中仍让木球悬空滚过气隙并保留原碰撞声，说明补背景与消原声的思路无法推导新的因果链。

为直观理解失败模式与理想行为，可先看本次收到的第一张官方原图，它并排展示真实与仿真两组移除案例，每组自上而下给出输入， GRAVITY 输出与对比模型的输出，并在每行视频下方配有频谱图，红色框标出待移除物体，白色对勾与叉号标出是否符合物理后果。左侧对应金属斜面，右侧对应黄铜碗，时间轴自左向右延伸，便于对照轨迹与声音的同步变化。

![原论文 Figure 1：Removing an object leads to new trajectories, contacts and sounds.](/audio-research-portal/images/papers/2612.00215/figure-1-609088cfd411c7f1.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：左右两组移除对比：输入， GRAVITY 输出与对比模型输出的轨迹与频谱差异（原论文 Figure 1）。*

像素显示左侧输入中木球沿斜面滚向玻璃罐，频谱呈玻璃敲击的宽带竖纹与拖尾， GRAVITY 删去斜面后让木球垂直落入陶瓷碗，频谱转为陶瓷长鸣，对勾确认其轨迹与音色均转向新接触，而对比模型仍让木球沿原高度平移并保留玻璃声，叉号指出其空中悬浮与声音未变。右侧仿真中塑料桶原本撞击黄铜碗并激起约 3 秒的持续共鸣， GRAVITY 在碗移除后让桶继续前滑并撞击钢球，频谱变为短促金属点击，对比模型则让桶提前停在空位并延续黄铜长鸣，形成不可见墙壁的假象。

除轨迹与声音外，指令与掩码共同限定改写范围，可视掩码以移除，变化，交集与无变化四色标出画面，音频掩码以每 10 ms 帧标出声音，指令以数十词描述移除物的外观运动与敲击声及连带变化，且不含数字与时间戳。四标签在测试时可来自仿真真值或仅看输入的智能体预测，同一设置下所有掩码方法共用相同掩码以保证公平，模型据此决定何处重绘与何时重声，避免无约束幻觉。

### 同一场景两次仿真：可比的反事实对偶如何建成

为获得同一场景有无目标物的可比观测，作者在 Isaac Sim 中对每个场景做两次仿真，相机，灯光与听者位置保持不变，两次运行仅在目标物是否存在上有差异。共设计 690 种器械布局，涵盖托盘上的连锁反应，导轨改向，桥梁分流，滑动碰撞与下落等 7 种类型，涉及球，瓶，多米诺骨牌，销钉等基本形状与 276 种日常物体。通过随机更换物体种类， 10 种声学材质，尺寸，位置，地面与相机位姿，共生成 11,391 个场景，总计 49.6 小时的音视频反事实对偶。

下表对比已有物理交互音视频数据源，说明为何需要同时具备基于物理的声音，有限元模态，加速噪声，场景级波传播，世界状态与反事实对偶及可扩展生成， IsaacWave 是唯一在 7 个维度全部满足的方案。视觉仿真虽记录世界状态却无声音， Sound-20K 虽有模态却无世界状态与反事实，音频生成虽可扩展却无物理与状态，这些缺口正是建立新数据集的动机。

|  | Sound Physics-based sound | Sound FEM modal synthesis | Sound Acceleration noise | Sound Scene-wide wave solve | Data World state and actions | Data Counterfactual AV pairs | Data Scalable generation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Visual simulation [53, 24] | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✓ |
| Sound-20K [77] | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✓ |
| ThreeDWorld [19] | ✓ | ✗ | ✗ | ✗ | ✓ | ✗ | ✓ |
| SoundSpaces 2.0 [8] | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |
| Audio-video generation [26, 15] | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |
| IsaacWave (ours) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

从像素与符号看，只有 IsaacWave 一行在 7 个维度全部标记为具备，其余来源均有缺失。视觉仿真在声音四列全部为叉， Sound-20K 在世界状态与反事实为叉， ThreeDWorld 与 SoundSpaces 2.0 在反事实为叉，音频生成在物理与状态为叉。这种完整性使仿真能精确记录接触时刻与位置，为掩码与指令提供真值，也为掩码条件扩散训练提供监督，是后续全面领先的数据基础。

为理解数据如何从场景描述变为音视频，下面的官方流程图以钢多米诺为例，自上而下展示 Isaac Sim 记录位姿与接触，路径追踪渲染视频，以及 WaveBlender 结合模态与加速噪声求解听者处声音的三段式链路，时间轴与频谱一一对应，便于对照同一接触如何同时决定画面倒伏与声音结构。图中首列给出第一模态频率，末行给出振动模态与加速噪声的频谱分解，可据此核对声源组成。

[![原论文 Figure 3：Simulation pipeline. Given a scene description, we simulate the dynamics in Isaac Sim, path-trace…](https://arxiv.org/html/2612.00215v1/pipeline.png)](https://arxiv.org/html/2612.00215v1/pipeline.png)

*论文图 3：多米诺示例的三段式仿真流程：动力学记录，路径追踪渲染与波场求解（原论文 Figure 3）。*

像素中首行显示推杆推动钢多米诺的俯视位姿序列，橙色箭头标出推动方向，中行左侧为路径追踪的灰色 Domino 画面并标注 1.1 秒， 1.3 秒与 1.4 秒的倒伏状态，末行黑色背景上橙色频谱显示 10 kHz 以下的第一模态与加速噪声成分，蓝色红色交叠的波场切片显示声波在场景中的传播与反射。该图说明视频与音频源于同一接触记录，因而新接触必然带来新的画面轨迹与新的声音结构。

### 接触力激起模态，模态辐射声波：声音合成的物理链路

#### 模态振动的建立与激励

每个物体先经防水密闭三角剖分转为四面体网格，再结合密度，杨氏模量与泊松比求解振动模态，材料参数取自 ObjectFolder 或手册值，涵盖陶瓷，玻璃，木材，塑料，铁，钢，黄铜与纸板等 10 种声学材质。每种材质有各自的瑞利阻尼系数，决定不同频率的衰减快慢。附录示例显示黄铜销与黄铜罐各有 3 个模态，聚碳酸酯将同形状销的模态降至 2.2 kHz ， 3.9 kHz 与 6.5 kHz ，说明几何与材质共同决定音色，为后续按接触力激起不同声音奠定基础。

\[\mathbf{K}\mathbf{u}_{i}=\omega_{i}^{2}\,\mathbf{M}\mathbf{u}_{i},\qquad\ddot{q}_{i}+(\alpha+\beta\,\omega_{i}^{2})\,\dot{q}_{i}+\omega_{i}^{2}\,q_{i}=\mathbf{u}_{i}^{\top}\mathbf{f}(t),\]

该式目标是由接触力求解每个振动模态的时间响应，左侧质量矩阵与刚度矩阵决定每一阶的角频率与归一化振型，右侧为该阶模态坐标受接触力驱动的阻尼振动，阻尼项随频率平方加权。若阻尼系数过大，高频模态迅速消失而声音发闷，若接触为极短脉冲则宽带激起多阶模态并形成金属长鸣，刚度越大则频率越高。求得的模态响应与刚体加速度合成表面法向加速度，直接作为波方程的边界激励，同时用于逐频带估计每个物体在每 10 ms 音频帧中的响度，进而划分音频掩码的移除与变化区间。

#### 波传播求解与掩码生成

振动表面向空气辐射声压的过程在随时间变化的空气域中求解，场景包围盒的侧面吸收外行波，物体按记录位姿逐时刻移动，桌面处法向加速度取为零。求解在 5 mm 网格上以 144 kHz 推进，考虑反射与衍射以及传播时延，再重采样至 44.1 kHz 单声道，同一对偶的两个片段共用增益以保留响度差异。接触记录还用于生成四标签掩码，可视掩码区分移除像素与变化像素，音频掩码按 10 ms 帧区分涉及移除物的声音与剩余物变化的声音，交叠处记为交集。

\[\frac{\partial^{2}p}{\partial t^{2}}=c^{2}\,\nabla^{2}p\quad\text{in }\Omega(t),\qquad\frac{\partial p}{\partial\mathbf{n}}=-\rho\,a_{n}\quad\text{on }\Gamma(t),\]

该式描述声压在空气域中的波动与边界激励，左侧声压二阶时间变化由声速平方乘拉普拉斯算子驱动，右侧表面法向压力梯度与空气密度及法向加速度成正比。若表面加速度为零则无辐射，若声速极大则近似瞬时传播而失去时延与混响，网格过粗则高频耗散。求得的声压在相机处拾取为听者信号，保证音视频同源，仿真还记录接触图用于自动校验，要求目标片段包含设计要求的碰撞且可听，移除前的剩余物体运动在两片段中逐帧一致，验证与测试对偶均经人工视听检查。

以附录黄铜罐对偶为例，红玻璃球先撞罐再撞绿球，移除罐后直行撞击黄铜销，可视掩码在 0.07 秒仅标出罐体， 0.17 秒扩展出变化网格， 0.60 秒后变化区覆盖新旧两条路径，音频掩码在接触与衰减段标出差异，输入与目标频谱在 0.5 秒与 1.6 秒处的竖纹错位直观显示声音的增删，模型据此学习何时该保留原声何时该生成新声。

### 双掩码分支引导的联合扩散：三阶段微调如何分工

与最近基线相比， GRAVITY 保留 LTX-2.5 的 22B 参数与 48 块双流扩散变换器结构，双流间双向交叉注意力与文本交叉注意力均保留，实质增量是为可视与音频各加一路掩码控制分支，每路复制主模型前 4 块并以零初始化投影相加，同时在注意力与前馈层加 32 秩的低秩适配。信号规格上视频统一为 768×448 像素与 30 帧每秒，音频以每 10 ms 一帧的对数梅尔频谱送入冻结的音频变分自编码器，可视掩码为与片段同分辨率的视频，音频掩码为每 10 ms 一个取值的时序。

以 1 秒样本为例，视频侧为 30 帧画面，音频侧为 100 帧频谱，冻结编码器分别输出参考词元，再与同模态的含噪目标词元拼接进入各自数据流，参考词元不加噪声并与目标词元共享自注意力。掩码经同模态冻结编码器得到掩码词元并与该流词元对齐，仅进入对应分支的前 4 块复制体，分支输出经零初始化层加到主模型前 4 块输入，文本指令经预训练文本编码器注入双流的交叉注意力。原文未披露词元维度与压缩倍率，故帧率变化仅能描述至编码前后，分支汇合点明确在主模型第一至第四块入口。

下面的官方架构图左侧展示联合扩散变换器的完整数据流，右侧放大一个双流块的自注意力，交叉注意力与前馈连接，红色系图例区分移除，变化，交集与无变化 4 种标签，虚线标出掩码分支的注入位置，阅读时可沿箭头追踪参考与含噪目标的汇合，右侧小图还给出冻结与训练权重的符号说明。

[![原论文 Figure 4：Architecture of GRAVITY.](https://arxiv.org/html/2612.00215v1/model.png)](https://arxiv.org/html/2612.00215v1/model.png)

*论文图 4：双流扩散的双掩码分支架构：冻结编码拼接与零初始化注入位置（原论文 Figure 4）。*

像素显示输入视频与音频在底部经冻结编码器进入，中间视频流与音频流各含第一至第四块与第五至第四十八块，左右两侧掩码分支各含第一至第四块复制体，输出端分别经视频与音频解码器得到目标。训练分三阶段，先训视频流与其分支，再训音频流与其分支，最后放开流间交叉注意力的低秩权重并联合训练全部，分阶段流匹配损失分别为视频，音频与两者之和，每阶段以 AdamW 与 64 的全局批量训至收敛，并以 10% 概率独立丢弃每路掩码。推理时直接生成 768×448 像素与 30 帧每秒的目标音视频，采样步数，延迟与显存开销原文未披露。

文本指令经编码后同时注入双流，流间双向注意力使视频倒伏时刻与音频撞击时刻相互约束，零初始化保证训练初期不破坏预训练生成能力，低秩权重仅更新注意力与前馈，冻结编码器保留原始压缩表示。这种解耦使视频与音频可分阶段训练再联合， 64 的全局批量与 10% 的掩码丢弃进一步增强对缺掩码输入的鲁棒性，为仅有指令而无精确掩码的场景保留回退能力。

### 仿真真值下的全面领先：新接触与新声音同时生成

评测在 840 个测试场景的仿真目标真值上进行，验证 420 个，训练 10,131 个，每种场景类型固定贡献 60 个验证与 120 个测试， 8,028 个训练场景另有第二视角使训练对偶达 18,159 对。公平性上所有方法接收同一后果描述，仅按各自提示规范改写措辞，接受掩码的方法在仿真掩码与智能体掩码两种设置下使用完全相同的四标签掩码。视频指标为逐帧平均的峰值信噪比， DreamSim ， DINOv2 余弦与 LPIPS ，音频指标为对数谱距离，基于 PaSST 与 PANNs 标签分布的散度，以及对比物理响应分数，同步指标为 Synchformer 预测的音画偏移秒数。

下表为仿真掩码设置下的主结果，包含未编辑输入作为参考，以及视频移除级联，音视频编辑与联合生成等 12 种对比，训练一栏中 VOID 与 InstructAV2AV 已在同一 IsaacWave 训练划分上微调至收敛， GRAVITY 为三阶段训练后的完整模型，可据此判断新接触与新声音是否同时改善。表中视频四列，音频四列与同步一列方向已用箭头标出，峰值信噪比越高越好，对数谱距离越低越好，便于逐列核对最优。

|  | Method | Video PSNR↑ | Video DreamSim↓ | Video DINOv2↑ | Video LPIPS↓ | Audio LSD↓ | Audio CPRS↑ | Audio KL PaSST↓ | Audio KL PANNs↓ | Sync DeSync↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Unedited input | 23.89 | 0.135 | 0.867 | 0.102 | 0.94 | 0.253 | 0.67 | 0.64 | 0.20 |
|  | VOID [50] + MMAudio [11] | 25.15 | 0.104 | 0.873 | 0.190 | 4.73 | 0.491 | 2.53 | 2.69 | 0.37 |
|  | VOID + HunyuanVideo-Foley [63] | 25.15 | 0.104 | 0.873 | 0.190 | 4.55 | 0.492 | 2.58 | 2.72 | 0.45 |
|  | Object-WIPER [37] + MMAudio | 21.29 | 0.215 | 0.735 | 0.289 | 5.72 | 0.482 | 3.43 | 3.43 | 0.46 |
|  | LTX-2.5 IC-LoRA [29] + SAM Audio [64] | 21.06 | 0.201 | 0.675 | 0.288 | 1.75 | 0.484 | 2.09 | 1.75 | 0.86 |
|  | AVED [44] | 21.05 | 0.205 | 0.754 | 0.260 | 1.65 | 0.415 | 0.90 | 0.90 | 0.54 |
|  | InstructAV2AV [80] | 21.38 | 0.232 | 0.723 | 0.257 | 2.42 | 0.469 | 1.57 | 1.55 | 0.55 |
|  | MiniMax H3 [49] | 16.58 | 0.156 | 0.840 | 0.320 | 2.03 | 0.401 | 0.99 | 1.09 | 0.30 |
| Released | Gemini Omni Flash [33] | 21.09 | 0.111 | 0.876 | 0.190 | 2.25 | 0.410 | 0.90 | 1.27 | 0.52 |
|  | VOID + MMAudio | 26.42 | 0.080 | 0.892 | 0.176 | 4.71 | 0.497 | 2.51 | 2.73 | 0.29 |
|  | VOID + HunyuanVideo-Foley | 26.42 | 0.080 | 0.892 | 0.176 | 5.33 | 0.481 | 2.65 | 3.02 | 0.26 |
|  | InstructAV2AV | 25.88 | 0.072 | 0.906 | 0.114 | 2.08 | 0.569 | 0.98 | 1.22 | 0.23 |
| Trained | GRAVITY (ours) | 28.00 | 0.040 | 0.937 | 0.089 | 0.74 | 0.716 | 0.34 | 0.38 | 0.15 |

表中 GRAVITY 在 9 个指标列上均取得最优，峰值信噪比 28.00 ， DreamSim 0.040 ， DINOv2 相似度 0.937 ， LPIPS 0.089 ，对数谱距离 0.74 ，对比物理响应分数 0.716 ，两路散度 0.34 与 0.38 ，音画偏移 0.15 秒。微调带来明确增益， VOID 的峰值信噪比从 25.15 升至 26.42 ， InstructAV2AV 从 21.38 升至 25.88 ，对数谱距离从 2.42 降至 2.08 ，对比分数从 0.469 升至 0.569 。级联方法视频尚可但音频崩坏，视频到音频重生的对数谱距离在 4.55 至 5.72 之间，编辑原声的级联为 1.75 ，均远差于 GRAVITY 。需注意对数谱距离奖励保留未变部分，未编辑输入已达 0.94 ，而对比分数对未编辑输入仅 0.253 为最低，两者互补，仿真基准均为客观计算，未安排人工听测，听感结论需看真实录制的人耳偏好。

为对照仿真分数在真实录制中的表现，下面的官方原图展示一组耳机移除案例，自上而下为输入，目标录制， GRAVITY 与 3 个基线，每行视频下方配有频谱，白色虚线标出目标中新接触的时刻，红色虚线框标出移除区域，便于同时核对轨迹与声音的时刻对齐，频谱中竖纹与横线分别对应撞击与共鸣结构。

![原论文 Figure 6：Removing the headphones from a real recording.](/audio-research-portal/images/papers/2612.00215/figure-6-83bdffb9ff4a63d5.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 6）

*论文图 6：耳机移除的真实录制对照：新接触时刻与金属鸣声的重建效果（原论文 Figure 6）。*

像素显示无耳机时小球继续前滚并撞击金属支架，目标频谱在虚线处出现金属长鸣的竖纹与横线， GRAVITY 在相近时刻生成该接触与鸣声，频谱形态与目标最接近。对比模型中 Gemini Omni 仍在耳机原位撞击无形墙并保留原声，随后缓慢触碰支架仅余轻敲，微调后的 InstructAV2AV 保留耳机且几乎无声，微调后的 VOID 级联则擦除小球并全程生成噪声，说明只有 GRAVITY 同时重建了新轨迹与新音色。

### 分阶段训练与人耳偏好的双重验证

为分离掩码分支与联合训练的贡献，作者对比无分支基线与 3 个阶段，基线仅微调低秩权重并直接以输入音视频与指令为条件，第一阶段只训视频流与其分支，第二阶段只训音频流与其分支，第三阶段放开流间交叉注意力的低秩权重并联合训练，损失按阶段取视频，音频或两者之和进行监督。

|  | Method | Video PSNR↑ | Video DreamSim↓ | Video DINOv2↑ | Video LPIPS↓ | Audio LSD↓ | Audio CPRS↑ | Audio KL PaSST↓ | Audio KL PANNs↓ | Sync DeSync↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Baseline | 26.74 | 0.055 | 0.924 | 0.104 | 0.96 | 0.672 | 0.45 | 0.47 | 0.15 |
|  | Stage 1 | 27.68 | 0.045 | 0.930 | 0.093 | 3.46 | 0.470 | 2.19 | 2.12 | 0.48 |
|  | Stage 2 | 27.73 | 0.044 | 0.933 | 0.092 | 0.82 | 0.693 | 0.41 | 0.45 | 0.18 |
|  | Stage 3 (GRAVITY) | 28.00 | 0.040 | 0.937 | 0.089 | 0.74 | 0.716 | 0.34 | 0.38 | 0.15 |

表中基线已达峰值信噪比 26.74 与对数谱距离 0.96 ，第一阶段将视频推至 27.68 但音频恶化至 3.46 ，第二阶段将音频拉回至 0.82 并小幅提升视频至 27.73 ，第三阶段在全部指标上继续改进至 28.00 与 0.74 ，对比分数升至 0.716 ，音画偏移回落至 0.15 秒。该走势证明单流训练会牺牲另一流，联合微调才能实现音画同步改进，缺失任一分支的消融未在原文中单独报告，是归因上的保留。

真实录制的评价因两次拍摄无法逐帧对齐而采用人耳与智能体偏好，下表汇总 15 对上 8 名参与者的 60 组盲测与 52 对上智能体裁判的比较，问题覆盖移除是否干净与后果是否合理，分为视频移除，视频后果，音频移除，音频后果与总体五问，每名参与者均通过 3 组真假对偶的注意力检查并独立作答每题。

| GRAVITY vs. | Video Rem. | Video Cons. | Audio Rem. | Audio Cons. | Audio-Visual Overall |
| --- | --- | --- | --- | --- | --- |
| Human study |  |  |  |  |  |
| Gemini Omni Flash [33] | 89.2 | 90.8 | 95.0 | 94.2 | 95.8 |
| MiniMax H3 [49] | 80.0 | 79.2 | 89.2 | 89.2 | 87.5 |
| InstructAV2AV† [80] | 87.5 | 87.5 | 93.3 | 92.5 | 90.8 |
| VOID† [50] + MMAudio [11] | 97.5 | 97.5 | 99.2 | 99.2 | 99.2 |
| All methods | 88.5 | 88.8 | 94.2 | 93.8 | 93.3 |
| Agent judge |  |  |  |  |  |
| Gemini Omni Flash | 66.3 | 87.5 | 100.0 | 94.2 | 89.4 |
| MiniMax H3 | 73.1 | 90.4 | 100.0 | 96.2 | 95.2 |
| InstructAV2AV† | 97.1 | 94.2 | 83.7 | 95.2 | 98.1 |
| VOID† + MMAudio | 84.6 | 98.1 | 89.4 | 95.2 | 99.0 |
| All methods | 80.3 | 92.5 | 93.3 | 95.2 | 95.4 |

人类总体偏好 GRAVITY 的比例为 93.3% ，音频后果为 93.8% ， 95% 区间为 86.0% 至 98.3% ，经参与者与场景自助抽样得到，每名参与者在 60 组中至少 49 组选择 GRAVITY ，对微调后 VOID 级联的总体偏好高达 99.2% ，对 MiniMax H3 为 87.5% 。智能体在 52 对上的总体偏好为 95.4% ，音频后果为 95.2% ，趋势与人耳一致。需指出仿真客观分数在真实录制上因伪真值错位而失真，未变帧的对数谱距离已达 0.92 ，远高于仿真的 0.07 ，因此真实结论以人耳为准，客观伪参考仅作补充。

### 边界，复现核对与选型建议：何时可用 GRAVITY

当前模型依赖显式描述后果的指令，而非自主预测物理链条，若指令未写明新接触的材质与顺序，生成可能偏离真值。智能体预测掩码相比仿真真值掩码会带来下降，误差主要来自首个受影响帧的判断与受影响物体路径的外推，原文给出智能体掩码仍领先但未披露逐类失败率，复杂遮挡与快速下落仍是风险点。

真实泛化在 52 对上验证，其中 44 对的新撞击物与被移除物材质不同，涵盖书本，玩具车，打孔金属盘，酒瓶与耳机支架等仿真未包含的物体，斜坡微移，释放角度与非对称形状导致两次拍摄在未变帧上已有 0.92 的对数谱距离，远高于仿真对偶的 0.07 。这说明伪参考只能指示可能结局，不能作为逐帧真值，原文亦未验证长时连续交互，多物体同时移除或室外混响下的表现。

复现核对上，训练划分，仿真参数，掩码生成与三阶段权重表均在正文与附录中给出，论文给出代码，数据与主页链接并称将公开全部资源，资源清单显示 3 个链接本次可达但标注为第三方提及，未确认长期可用性。计算方面原文仅提及高性能计算与超算支持，未披露加速器型号数量，训练步数与耗时，推理的采样步数，延迟与显存亦未披露，复现需按 22B 规模预留资源。

选型上，若任务仅需擦除背景或移除原声，轻量修复或音频擦除已够用，若需生成新轨迹与新音色且能提供后果指令与四标签掩码， GRAVITY 是仿真与真实上均验证过的选择，官网主页提供多组仿真与真实案例的音视频，可对照频谱竖纹与横线听辨陶瓷长鸣与金属短击的差异。部署前应在自有场景上先做小规模盲测，重点检查首个受影响帧与新接触时刻的对齐，确认指令措辞与掩码精度满足要求后再扩展。

论文最后指出当前仍需显式后果指令，下一步是能自主推理物理链条的世界模型，既能预判移除后的新路径与新声音，也能探索其他干预下的反事实未来， IsaacWave 的成对观测为此提供了起点。从指令跟随到自主预测仍需新的推理与生成机制，包括对材质，质量与速度的隐式估计，以及对长时因果的稳定逐步推演，研究者可先在仿真真值上验证推理再转向真实。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 1,280×720 像素 30 帧每秒渲染，训练评测统一裁剪为 768×448 像素 30 帧每秒，音频波场以 5 mm 网格 144 kHz 求解，听者处录制单声道 44.1 kHz ，音频掩码每 10 ms 一帧，片段时长 3 秒至 5 秒
- **训练与评测数据**：IsaacWave 含 11,391 个仿真场景 49.6 小时反事实对偶， 690 种布局 7 种类型，训练 10,131 个验证 420 个测试 840 个， 8,028 个训练场景双视角使训练对偶达 18,159 对，另有 52 对真实录制 IsaacWave-Real 用于泛化评测
- **算力与训练耗时**：原文提及得克萨斯大学高性能计算，芬兰 LUMI 超算与阿尔托 Triton 集群支持，未披露加速器型号数量与训练步数耗时，推理硬件亦未披露
- **核心超参数与配置**：基座为 22B 参数 48 块联合扩散模型，低秩适配秩为 32 ，控制分支复制前 4 块并零初始化投影，三阶段分别优化视频音频与联合损失，全局批量 64 ，每路掩码以 10% 概率独立丢弃，优化器为 AdamW 并训至收敛
- **推理速度与部署开销**：参数量 22B ，目标分辨率 768×448 像素 30 帧每秒，采样步数，延迟，吞吐，显存与 RTF 原文未披露，真实部署成本无法估计
- **开源产物与协议状态**：论文给出代码数据集与主页链接并称将公开全部资源，资源清单显示三个链接本次可达但标注为第三方提及，未确认作者仓库的长期可用与开箱说明，是否可直接运行需以实际仓库为准
- **附录与补充材料要点**：附录详述 7 种场景类型与 690 种布局，接触记录校验，四标签掩码生成与智能体预测流程，三阶段权重表，各方法输入改写，伪参考指标，人耳评测区间与逐参与者统计及多个真实案例的逐帧频谱对照

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.00215v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以同一接触冲量耦合PhysX刚体动力学、有限元模态合成与GPU波传播求解，生成精确成对反事实监督。

- 核心优势：在840对模拟测试集PSNR28.00、LSD0.74、CPRS0.716全面领先微调基线，并有三阶段直接消融支撑。

- 核心优势：仅仿真训练即泛化至真实录像，8人15对每人60组盲测总体偏好93.3%并报告95%置信区间。

- 主要短板：结论成立依赖显式描述移除后果的指令与何处何时改变的掩码，模型本身不独立预测物理后果。

- 主要短板：真实52对以第二遍为伪参考时LSD、KL与DeSync均非最优，且人评仅15对场景仅7类固定装置。

- 主要短板：22B主干加双分支带来训练显存开销却未披露任何实测延迟吞吐RTF，限于离线整段编辑。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
