---
title: "DaCapo: Unified Real-Time Character Replacement for Minute-Scale Videos"
date: 2026-12-26
draft: false
tags: [视频生成, LoRA, 扩散模型, 自回归模型, 实时处理]
categories: [论文速递]
description: "DaCapo 把稀疏关键帧锚定与源引导分块合成放进同一套 DiT 和统一 IC-LoRA，用反向配对监督、历史损坏与周期锚刷新支撑分钟级角色替换，再以四步波前蒸馏和 8 × H100 部署把 768p 流式吞吐做到 27.3 FPS，代价是依赖文本控制、合成基准和独占多卡。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.41409"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "稀疏锚定与流式合成：DaCapo 如何把分钟级视频角色替换做到实时"
paper_digest_original_title: "DaCapo: Unified Real-Time Character Replacement for Minute-Scale Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.41409v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.41409v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.41409v1.pdf"
paper_digest_version_manifest_sha256: "5bf8bd1d14939f32f7bec55ec953fa2684922f24d13261c8f904d1c4bcbc12be"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DaCapo 把稀疏关键帧锚定与源引导分块合成放进同一套 DiT 和统一 IC-LoRA，用反向配对监督、历史损坏与周期锚刷新支撑分钟级角色替换，再以四步波前蒸馏和 8 × H100 部署把 768p 流式吞吐做到 27.3 FPS，代价是依赖文本控制、合成基准和独占多卡。"
paper_digest_reader_sections: [{"heading":"分钟级角色替换为何被短片段和自回归暴露偏差卡住","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"稀疏锚定与流式合成共用一套 DiT 和上下文低秩适配","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从源关键帧到 2 秒潜变量块：锚、历史、源三路条件如何汇合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"短片段训练、历史损坏与波前蒸馏怎样衔接长时推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"配对基准、锚定延迟和流式吞吐给出的证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长程消融显示身份、背景与接缝并非同向改善","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"无掩码文本控制、压缩 VAE 与多卡部署的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanjing University"],"name":"Shengrong Gu"},{"affiliations":["Online Video BU, Tencent"],"name":"Peiyan Guan"},{"affiliations":["The Hong Kong University of Science and Technology"],"name":"Yequan Bie"},{"affiliations":["Nanjing University"],"name":"Duo Li"},{"affiliations":["Online Video BU, Tencent"],"name":"Quande Liu"},{"affiliations":["Online Video BU, Tencent"],"name":"Xi Chen"},{"affiliations":["Nanjing University"],"name":"Zili Yi"}]
paper_digest_abstract_sha256: "11ef9637bdde6dc565ebad42a18b19c579734f4f4a74c80b0d642df698942b07"
paper_digest_sidecars: {"citation.bib":{"sha256":"e6cc16580c4b490c1b1be65bc8d05724638fe02216f4ba2a21829c658097c913","url":"/audio-research-portal/client/papers/2026-12-26/2612-41409/citation.bib"},"citation.json":{"sha256":"07c6a8ecba8c3c6a504f6da1543c7f5dccc1fb100f27a1953f15d5d059ea6c36","url":"/audio-research-portal/client/papers/2026-12-26/2612-41409/citation.json"},"citation.ris":{"sha256":"2fc16796a712867a8b793f23d2414e1c5949b4806a8044efb4dab85356b8e0c0","url":"/audio-research-portal/client/papers/2026-12-26/2612-41409/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"501ebf4174467f97d04b01854529b070b268271f815c161d1d6f214f77f9dec3","url":"/audio-research-portal/client/papers/2026-12-26/2612-41409/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5237b0d37f7827b22a4a0c2b762a32f3628448a6a9cecc146234e8ca6b464c4b"
paper_digest_api_reader_plan_sha256: "eced542f18b87e62bc8db4c6759dc0b040ac63e05921e21916c9fd5da8f19543"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "dd72a33dc4dbd1107517988c2f1b68f52ab0d8c727faf408ae754b1cb63437b2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "03a464f47981832091df319ea7546ebe20f8f4307fbc34bebf315ad5e7b28c26"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "22bfc817475862335cdc79444eca52465d2bbf1131e0433636ce5ec0602b9c1c"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e2d1de64e59ddedb127608b25775133d9ecc0b533c63eff561e6ac015cc68a45"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 稀疏锚定与流式合成：DaCapo 如何把分钟级视频角色替换做到实时

> 英文题目：*[DaCapo: Unified Real-Time Character Replacement for Minute-Scale Videos](https://arxiv.org/abs/2612.41409v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 7.8/10


## 👥 作者与机构

- Shengrong Gu：Nanjing University
- Peiyan Guan：Online Video BU, Tencent
- Yequan Bie：The Hong Kong University of Science and Technology
- Duo Li：Nanjing University
- Quande Liu：Online Video BU, Tencent
- Xi Chen：Online Video BU, Tencent
- Zili Yi：Nanjing University

## 📌 核心摘要

**问题与瓶颈：** DaCapo 面向分钟级视频角色替换：输入带源音频的源视频、目标人物文字描述和参考图像，输出保持动作、镜头、光照、旁观者与口型同步的替换视频，源音频不重新生成。掩码加姿态骨架的修复路线在体型和风格差异大时易扭曲肢体或留下边缘；上下文模型虽去骨架，却常仍需掩码，并让每帧反复关注多视角参考，注意力随长度二次增长且通常只覆盖 5–10 s。逐块延长时，训练使用干净历史而推理使用自身含错历史，会累积漂移；顺序多步去噪也使短片段模型难以实时流式输出。

**核心思路与方法架构：** DaCapo 把替换拆成稀疏关键帧锚定和源视频引导的逐块合成，在一个冻结的 22B LTX-2.5 音视频扩散 Transformer（DiT）上用一套秩 256 的上下文低秩适配（IC-LoRA）统一执行，并以互不重叠的三维旋转位置编码（RoPE）分离锚定与合成。因果三维变分自编码器（VAE）将 2 s 片段压成潜变量，源音频经跨注意力约束口型。锚定模式拼接带噪目标、源关键帧和参考潜变量，以参考槽嵌入区分多身份，并沿时间或宽度坐标错开三者；锚定输出直接作为合成条件，免去像素解码与再编码。合成模式拼接当前带噪块、锚定、覆盖前 24 帧的 3 个历史潜变量和源块，块内双向注意、块间借历史传播，源块宽度平移以避免与目标混位。训练用反向配对数据使真实视频始终为监督目标，并腐蚀历史以模拟推理漂移；推理改用模型预测锚定，由规则和视觉语言模型（VLM）在目标可见性或镜头变化时异步刷新，且不注入人为历史噪声。四步改进分布匹配蒸馏（DMD2）另训练合并用 LoRA，并令相邻块使用下一更干净噪声级的历史；4 张 H100 错峰执行四个去噪阶段，另 4 张承担 VLM、锚定、文本编码与流式 VAE。

**关键实验与核心代价：** 在 20 条配对的 60 s BEDLAM2.0 合成视频（704×1280、24 FPS，按 0–20、20–40、40–60 s 三窗评）上，各方法固定真实目标首帧为唯一参考、DaCapo 不启用周期刷新，并与启用无分类器引导（CFG）的多步基线比较；以峰值信噪比（PSNR，↑）计，DaCapo 四步输出三窗为 21.89、21.57、21.72，分别高于该指标最强可比基线 MoCha 的 21.24、20.50、20.83。但结构相似性（SSIM，↑）、学习感知图像块相似度（LPIPS，↓）和主体身份相似度（Subject DINO，↑）并非每窗最优，例如 0–20 s 的 SSIM 为 0.8022，低于 MoCha 的 0.8199；40–60 s 的 Subject DINO 为 0.8949，低于 Wan 3.0 Prime 的 0.9150。在 768p、4 步、8 卡设置下，DaCapo 以 2 s 分块流式运行达 27.3 FPS 端到端吞吐，高于表内 5 s 片段上经 LightX2V 四步加速的四个基线 1.83–4.35 FPS，同表标准多步基线为 0.14–1.02 FPS。3 条 10 分钟真实序列消融中，去掉历史腐蚀使 Subject DINO 从 0.6046 降至 0.5076、背景 PSNR 从 34.26 降至 24.62 dB；去掉历史传播使接缝误差从 1.796 升至 6.987；去掉周期刷新虽略改善 Subject DINO、Sync-C 和接缝误差，却把背景 PSNR 降至 28.66 dB。

**适用边界与深读导览：** 定量对比局限于合成配对视频；真实场景只有 3 条无镜头切换长序列的自身消融和少量定性案例，缺少人工主观评测、置信区间及商业模型在真实长视频上的全指标比较，口型也仅用 SyncNet 的 Sync-C/Sync-D 在消融中衡量，源音频保真与听感未单独评估。实时结论依赖 8 张 H100、默认 2 s 分块和刷新设置，主基准又关闭周期刷新，不能外推到任意硬件或多镜头素材。后文应核对 RoPE 分离是否阻断身份泄漏、训练干净锚定与推理预测锚定间的误差传播，以及全帧 PSNR 受未改背景影响的程度；原文潜帧公式与 48 帧示例存在字面算术出入，34.2 FPS DiT 与表 S5 的 32.4 FPS 口径也未说明。

## 🔗 开源与复现资源

- 第三方资源：<https://bedlam2.is.tuebingen.mpg.de/> — 链接可访问（HTTP 200）

- 第三方资源：<https://bfl.ai/blog/flux-3-image-klein> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/ModelTC/lightx2v> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/MiniMax-AI/MiniMax-H3> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 分钟级角色替换为何被短片段和自回归暴露偏差卡住

#### 任务边界

任务可写成：输入源视频 \(V_{\mathrm{src}}\)、源音频 \(A_{\mathrm{src}}\)、目标主体文字描述和一组参考图 \(I_{\mathrm{ref}}\)，输出替换指定人物后的分钟级视频，同时保留旁观者、光照、背景、动作与口型。音频在本系统中保持源音轨，作为干净条件进入音视频交叉注意力，生成结果继续让嘴部动作匹配源音轨；因此这里的“同步” 指口型与源音轨一致。替换对象由一个或多个目标身份描述和参考图共同指定，文字说明要改谁与改成谁，参考图提供身份和外观线索；模型保持背景声原样，音频分支作为条件输入，输出目标是视频帧。

#### 现有方法瓶颈

现有结构引导类流程每帧分割人像，再从二维姿态和脸部裁剪重绘前景；体型变化会带来肢体扭曲或掩码黑边。这类做法把人物轮廓从每帧抠出，前景重绘与背景保持分开处理，编辑成败高度依赖掩码和姿态估计；当参考人物与源人物体型、服装轮廓或视角差异较大时，二维姿态和脸部裁剪对四肢与遮挡关系的约束有限，容易在边缘留下暗带或扭曲。上下文模型虽去掉骨架，仍常用掩码绑定主体，并把参考、源、目标放进同一序列，使每帧对多视图参考做注意，注意力随长度呈二次增长，通常停在 5–10 s。把参考、源和目标放在同一序列还会让每一帧在相同注意范围内比较身份与背景特征，参考视角和源视角不一致时，模型需要从少量帧推断对应关系，长序列下代价更高。

分钟级需要逐块生成：每块以前一块的生成帧作为历史。若训练时只给干净历史，推理时却用自己的含误差输出，误差会累积成暴露偏差；在 20B 以上扩散 Transformer 上做长自回归展开又很昂贵。训练时若只看到干净历史，模型缺少从不完美前块恢复的练习；推理误差跨块累积后，颜色、纹理和面部细节会逐步漂移。长视频上直接做自回归展开需要保存大量潜在状态并在 22B 级骨干上反传，计算与显存代价都高。每块还要多步顺序去噪，即使少步模型也常达不到实时；即使把每块去噪压到四步，逐块顺序等待使下一块只能延后开始，吞吐受串行链路限制。

#### 稀疏锚定与分块合成

DaCapo 的出发点是两个子问题的时间密度不同：把参考人物按源视角、比例和光照放进场景，难但只需稀疏地在关键帧上做；锚定一旦建立，连续块可由锚提供身份、源流提供动作与未编辑区域、历史提供短时连续性。本文的参考融合采用直接拼接路径，多参考图像加槽嵌入后送进注意力，融合在注意力内部完成。装配上，一个秩 256 的统一 IC-LoRA 同时训练图像式锚定和视频式合成，二者共享冻结 DiT 与视频 VAE 潜空间，并用互不重叠的三维旋转位置嵌入（3D RoPE）布局区分：锚定令牌位于时间零点，源令牌沿宽度偏移，参考令牌占负时间槽；合成时锚、历史、目标与偏移后的源分处不同时间段或空间段。这样参考只在稀疏关键帧进入注意力，合成块直接接收锚潜变量；像素解码再编码在这一路径中被省去，同位置的源和目标令牌也得到隔离。

这一分解也有代价：关键帧锚错误会传给后续块，文本描述不足时多人相似外观会混淆；共享视频潜空间减少像素编解码，同时把锚定质量与合成质量捆在同一表示上。后文先看统一模型怎样搭，再看训练和流式调度怎样把短片段能力推到分钟级。

#### 训练到流式的衔接

为把短片段训练推广到分钟级，训练时用反向配对数据把合成输入放在源侧、真实片段放在目标侧，并用颜色漂移、逐潜变量噪声和整段丢弃模拟历史误差；推理时每 2 秒块开始由轻量触发规则与视觉语言模型判断是否刷新锚，目标离开画面则暂停刷新并沿用旧锚，重新入画后恢复。去噪阶段用四步轨迹匹配蒸馏，把不同噪声级分给四个显卡副本，每副本保留上一块边界尾部，流水填满后每轮完成一块。该设计让背景、身份和短时连续性由不同输入分工承担，代价是任一环节失准都会沿后续块传播。

### 稀疏锚定与流式合成共用一套 DiT 和上下文低秩适配

DaCapo 建在 22B 的 LTX-2.5 音视频流匹配扩散 Transformer（DiT）上。基座、音频分支和无关层冻结，只训练一个有统一参数的上下文低秩适配（IC-LoRA）\(\Delta\Theta\)，秩为 256，并附带锚定专用的槽嵌入。图像模式做参考引导锚定，视频模式做源引导时序合成；两个模式共享同一组线性适配器，靠不相交的三维旋转位置编码（RoPE）布局分辨输入角色。

与 Wan-Animate、MoCha、SCAIL-2 相比，保留的是视频扩散主干与因果变分自编码器（VAE）的潜空间，替换掉的是姿态骨架、逐帧掩码绑定和第二套图像编辑骨干。锚定输出清洁锚潜变量 \(\hat z_{\mathrm{anc}}\)，合成直接把它当条件，像素解码再编码步骤在这一接口中被省去；这样省掉独立编辑器在像素空间的 VAE 往返，但代价是锚定与合成共用同一个高压缩潜变量表示。

#### 能力表与设计定位

表 1 把 4 种范式的六项能力逐格列出，适合核对“是否无姿态、是否无掩码、能否多身份、跨体型、长时、实时” 这六个维度，质量高低则留给第 5 节的配对指标。Wan-Animate 与 SCAIL-2 按替换模式评，MoCha 仍使用首帧掩码。

| Method | Pose-Free | Mask-Free | Multi-ID | Cross-Shape | Long-Term | Real-Time |
| --- | --- | --- | --- | --- | --- | --- |
| Wan-Animate [4] | ✗ | ✗ | ✗ | △ | △ | ✗ |
| MoCha [30] | ✓ | △ | ✗ | △ | △ | ✗ |
| SCAIL-2 [32] | ✓ | ✗ | ✓ | ✓ | △ | ✗ |
| DaCapo (Ours) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

最后一行 DaCapo 六列为 ✓；Wan-Animate 在前三列均为 ✗，MoCha 的无掩码仅为 △，SCAIL-2 的无掩码为 ✗，3 种对照的实时列均为 ✗，长时列均为 △。表注说明 ✓ 表示原生支持，△ 表示部分或条件支持，✗ 表示不支持；MoCha 使用首帧掩码，跨体型在大差异下退化，长时基线依赖潜变量拼接。该表是范式能力汇总，质量比较以第 5 节的配对指标为准。

#### 训练与蒸馏的关系

训练与蒸馏的两阶段关系见随后的示意图。左侧图像模式输入参考图、源图、含噪目标图和指令，右侧视频模式输入锚、损坏历史、源视频和含噪目标视频，二者都经冻结的 DiT 主干与可训练 LoRA 计算流匹配损失；右侧蒸馏部分再把真实分数分支冻结、假分数 LoRA 与判别器设为可训练，并用分布匹配损失更新。

![原论文 Figure 2：Training and distillation pipeline of DaCapo.](/audio-research-portal/images/papers/2612.41409/figure-2-06dd4a4e061cdeb4.png)

*论文图 2：联合训练与波前蒸馏：图像锚定和视频合成共享 DiT 与统一 IC-LoRA，蒸馏端匹配离散噪声步历史（原论文 Figure 2）。*

图 2(a) 显示锚定和合成共用一套 LoRA，但输入拼接与噪声步不同；图 2(b) 的关键是“轨迹匹配”：前一块在更干净噪声级 \(\sigma_{s+1}\) 的尾部，被当作后一块同一阶段的历史条件，训练在同一阶段内完成轨迹对齐。实线箭头区分冻结分支与可训练分支，图例也把蓝色雪花标为冻结、橙色火焰标为可训练。

### 从源关键帧到 2 秒潜变量块：锚、历史、源三路条件如何汇合

#### 从 48 帧块到潜变量

先把一个具体块追踪清楚。原文固定 2 s 推理块，即 24 FPS 下 48 帧；在 768p 分辨率 1376 × 768 下，经因果三维卷积 VAE 得到高、宽方向 \(h=768/32=24\)、\(w=1376/32=43\)，通道 \(c=128\)。时间方向原文给出的关系是 \(f=1+(F-1)/8\)，但同一段又把 48 帧写作 6 个潜变量；按公式代入 48 帧得到 6.875，原文如此报告，存在字面算术出入，原文未解释这一口径差异，复现时应按公式保留 6.875，并记录“6 个潜变量” 的报告，向作者实现核对。

锚定分支的目标是清洁锚 \(\hat z_{\mathrm{anc}}\)。输入由噪声锚 \(z_{\mathrm{anc},\sigma}\)、源关键帧潜变量 \(z_{\mathrm{src}}\)、\(R\) 个参考潜变量 \(z_{\mathrm{ref}_r}\) 和可学习槽嵌入 \(e_{\mathrm{slot}_r}\) 拼接；槽嵌入只作用在参考上，合成阶段被剥离。每个视觉词元的坐标是 \((\tau,y,x)\)，以 \((20\mathrm{s},2048,2048)\) 为归一化上界：锚放在 \((0,y,x)\)，源在 \((0,y,x+\Delta W)\)，参考在第 \(r\) 个负时间槽 \((-r,y,x)\)。原文取 \(\Delta W=2048\) 像素，使源与目标水平区间彼此分开，同时保留行对齐以传递光照和背景。

#### 三路条件与流式调度

合成分支把 4 路条件拼在一起：待去噪目标块、锚、历史块和源块。历史 \(f_h=3\) 个潜变量，覆盖 24 帧即 1 s；首块 \(k=0\) 时 \(f_h=0\)。合成的局部时间原点把锚放在 \(\tau\in[0,1/24)\mathrm{s}\)，留出 \(\Delta_{\mathrm{gap}}=80/24\mathrm{s}\) 间隔后再放历史与目标，源块在宽度方向同样加 \(\Delta W\)，时间上与当前块对齐。窗口内视觉词元双向注意，跨块靠历史维持短时连续性。源音频 \(A_{\mathrm{src}}\) 以干净条件从音视频交叉注意力进入，作为口型条件使用。

流式部署把异步条件生成和合成分开。视觉语言模型（VLM）在每个 2 s 块起点判断是否更新提示和锚；参考引导锚定在另一张 GPU 上异步运行，把清洁锚潜变量送到合成。4 张 GPU 按阶段 \(s=0,1,2,3\) 固定为 \(g=s+1\)，第 \(r\) 轮处理块 \(k=r-s\)，每张卡本地保留上一块的 \(f_h=3\) 尾部，约 1 MB，只向下游传当前块潜变量，键值缓存刷新环节因此省去。

![原论文 Figure 5：End-to-end streaming pipeline: (a) asynchronous VLM prompting and periodic anchoring per 2s chunk…](/audio-research-portal/images/papers/2612.41409/figure-5-ee89904905d61e73.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 5）

*论文图 5：端到端流式部署：异步提示与周期锚定、四级波前调度和连续 VAE 解码共同输出视频块（原论文 Figure 5）。*

图中的左侧画出周期采样器、锚缓存和参考图如何进入共享 DiT，中间给出 \(g=2,3,4\) 的波前排布与 GPU 4 的发射行，右侧是 \(z_0,z_1,z_2\) 经流式 VAE 解码成连续视频流。4 级波前在 4 轮填充后每轮发射一个完成块，块与块之间按固定边界推进；阶段划分属于推理调度，与训练损失分开。

### 短片段训练、历史损坏与波前蒸馏怎样衔接长时推理

#### 反向配对与历史扰动

训练只用短片段，却要推到分钟级。原文用反向配对构造监督：先从真实源片段中选主体 \(A\)，再从角色池抽身份 \(B\)，用图像编辑器把 \(B\) 放进 \(A\) 的首帧，过四重检查后再用掩码传播把编辑带到后续帧；最后把合成片段当输入、真实片段当目标。这里“反向” 指数据输入输出交换，扩散采样方向仍按常规：训练沿 \(\sigma\in[0,1]\) 加噪并回归速度，采样则从高噪声向低噪声去噪。

可见数据流程分 3 段：输入池切片并抽身份；关键帧生成编辑提示、图像编辑和过滤重试；再以掩码引导传播到最多 121 帧的片段，同一源视频的片段可拼接。过滤阈值保留为 ArcFace 身份距离 < 0.24、YOLOX-L 框交并比 ≥ 0.3，加上姿态/表情一致性和 VLM 对旁观者保留的审核；目标连续 3 帧消失时截断。

![原论文 Figure 4：Reverse-paired data construction pipeline: (I) source clip slicing and identity sampling, (II)…](/audio-research-portal/images/papers/2612.41409/figure-4-c13b01021d936933.png)

*论文图 4：反向配对数据流程：从源片段与角色池出发，经关键帧替换、四重过滤和掩码引导传播得到配对片段（原论文 Figure 4）。*

这幅流程图左上是源视频池和角色池，中间是首帧与提示、编辑关键帧和四重检查，右上是掩码视频与传播结果，右下把同源片段拼成连续视频。重试回环只回到图像编辑环节，身份采样保持固定；训练时再交换输入与目标，把上游合成痕迹留在输入侧，使目标侧保持真实纹理。

联合训练数据包括 30,000 个反向配对视频对，总 40 小时，以及 10,000 个多参考图像组。正文说训练只用至多 5 s 片段，但附录语料分布又列出 5–10 s 的 29% 与 10–15 s 的 24%，原文未解释这个口径差异；图片分辨率上 70% 为 768p、30% 为 480p，时长其余分布为 ≤3 s 2%、3–5 s 45%。这部分数字提示复现者同时核对正文的“至多 5 s” 与附录的时长分布两种口径。

历史损坏发生在训练时的条件端：以 \(\tilde z_{\mathrm{hist}}=(1-\sigma_h)\operatorname{EVAE}(P_{\mathrm{color}}(I_{\mathrm{hist}}))+\sigma_h\epsilon\) 生成含噪历史，其中 \(\epsilon\sim N(0,I)\)，\(\sigma_h\sim U(0,1/3)\)，颜色扰动 \(P_{\mathrm{color}}\) 以 50% 概率施加 Lab 偏移、饱和度、曝光和可选高斯模糊。续接样本以 15% 概率丢弃整段历史、10% 概率保留干净历史、75% 概率注入逐潜变量噪声；含噪历史的条件时间步仍置 0，推理阶段改用干净历史输入。

周期锚刷新在每块起点由轻量规则（突变、与当前锚差异、超时）和 VLM 可见性判断共同决定；目标离开画面时暂停刷新、保留旧锚，重新入画再恢复。每个块前重复首帧并丢弃其解码输出，用于消掉因果 VAE 在 \(t=0\) 的单帧边界伪影。训练时锚定与合成批次按 1:3 采样，图像批每 4 步一次，视频批每 GPU 为 1 并累积 3 步梯度；统一 IC-LoRA 秩 256，音频分支和纯音频层冻结。

#### 四步蒸馏与冻结边界

四步蒸馏阶段用改进分布匹配蒸馏（DMD2）：噪声调度为 \((1.0,0.9375,0.8333,0.625,0)\)，目标噪声从 \(\sigma_0,\ldots,\sigma_3\) 抽，阶段 \(s\) 的第 \(k\ge1\) 块历史被置于 \(\sigma_{s+1}\)。训练 10,000 步，假分数 LoRA 与全参判别器每生成器步更新 4 次，三者学习率均为 \(5\times10^{-6}\)，生成器对抗权重 0.03；教师生成的文生视频和图生视频数据与任务数据按 1:1 混合。推理时合并两套 LoRA 并以 BF16 运行，基座 22B 权重训练时用 FP8-Quanto。

### 配对基准、锚定延迟和流式吞吐给出的证据

#### 配对基准与主结果

评测主基准是 20 段 60 s 的 BEDLAM2.0 配对视频，每段 1,440 帧、24 FPS、704 × 1280 竖屏；配对序列共享动作、相机轨迹、HDRI 环境和三点光照，但人物体型、发型、服装不同，且渲染场景与身份与真实训练语料严格不相交。为保证所有方法比较同一任务，基线和 DaCapo 都固定目标真值的首帧作为唯一参考；DaCapo 在这个基准上保持初始锚固定。

基线协议有差异：开源模型以重叠 3 个干净尾部潜变量延续到 60 s，并为多步采样开启分类器引导；专有模型先做两个 30 s 段，再用首段末帧接续。帧对齐把 16 FPS 的第 \(i\) 帧映射到 24 FPS 的 \(\operatorname{round}(1.5i)\)，采用最近映射且不插值。指标包括全帧 PSNR、SSIM、LPIPS，以及 SAM3 角色框上的 Subject DINO；背景 PSNR/SSIM 只在 41 像素膨胀的角色真值掩码外算，无真值角色时算全帧；口型同步用 SyncNet 的 Sync-C 和 Sync-D 在最长有效人脸轨迹上按非静音窗口平均。

原文报告 DaCapo 在三个 20 s 窗口的 PSNR 最高，依次为 21.89、21.57、21.72，SSIM 为 0.8022、0.8005、0.8016，LPIPS 为 0.1607、0.1693、0.1602（越低越好），Subject DINO 为 0.8988、0.8960、0.8949。这些数字说明 DaCapo 的 PSNR 在所有窗口领先；分项比较中，MoCha 的 0–20 s 窗口 SSIM 0.8199 高于 DaCapo 的 0.8022，LPIPS 0.1583 低于 0.1607，Subject DINO 0.8989 也略高于 0.8988；Wan 3.0 Prime 在 40–60 s 的 Subject DINO 为 0.9150，高于 DaCapo 的 0.8949。本文采用 SyncNet 自动口型指标，人工主观听测和观看 MOS 留待另行评估；自动代理与人对口型、自然度的判断需要分开看。

#### 锚定延迟

锚定延迟的计时范围是“从给定源关键帧、参考和提示到锚潜变量就绪” 这一段，端到端视频生成时间另计。表 2 在 1024 像素、1–3 张参考下分别列出 DiT 时间与总时间，总时间再加文本编码和像素空间 VAE 编解码。

| Method | 1 Ref (DiT / Total) | 2 Refs (DiT / Total) | 3 Refs (DiT / Total) |
| --- | --- | --- | --- |
| Qwen-Image-Edit [29] | 3.31s / 3.59s | 4.99s / 5.33s | 6.96s / 7.37s |
| FLUX.3 klein [1] | 1.51s / 1.84s | 2.19s / 2.60s | 2.94s / 3.43s |
| Qwen-Image-2.1 Turbo [23] | 1.03s / 1.37s | 1.26s / 1.69s | 1.50s / 2.03s |
| LTX-2.5 IC-LoRA (Ours) | 0.72s / 0.86s | 0.98s / 1.13s | 1.23s / 1.40s |

四个方法中，LTX-2.5 IC-LoRA 在三列的 DiT 时间与总时间都最低：1 参考为 0.72 s / 0.86 s，2 参考为 0.98 s / 1.13 s，3 参考为 1.23 s / 1.40 s；Qwen-Image-2.1 Turbo 对应 1.03 s / 1.37 s、1.26 s / 1.69 s、1.50 s / 2.03 s。Qwen-Image-Edit 和 FLUX.3 klein 的数值更高。差别的主要来源是 LTX 共享视频潜空间，锚定在潜空间直接完成，省去先解码到像素再编码；1024 像素锚定实验与 768p 流式端到端指标属于不同计时范围，表注的 Total 也仅计到锚潜变量就绪，视频合成另计。

#### 分块吞吐

分块时长与端到端吞吐的关系见表 3（原表 S5）。实验在 768p、8 × H100 上，并保守地要求每个块都做一次锚刷新，因此是把辅助开销推高的配置。

| Chunk Duration | DiT-Only (FPS) | End-to-End (FPS) |
| --- | --- | --- |
| 5s | 30.9 | 30.5 |
| 4s | 31.9 | 30.5 |
| 3s | 32.7 | 30.4 |
| 2s (Default) | 32.4 | 27.3 |
| 1s | 27.8 | 13.7 |

5 s、4 s、3 s 块时，端到端分别为 30.5、30.5、30.4 FPS，与 DiT-only 的 30.9、31.9、32.7 FPS 接近，说明 VLM、锚定、文本编码和 VAE 基本被波前隐藏。2 s 默认块为 32.4 FPS DiT-only 与 27.3 FPS 端到端；1 s 块时 DiT-only 为 27.8 FPS，端到端降到 13.7 FPS，瓶颈转到每块都要重复的锚定与编解码开销。正文部署段另写 34.2 FPS DiT 与 27.3 FPS 端到端，和表 S5 的 2 s DiT-only 32.4 FPS 不同，原文未解释测量条件差异。

### 长程消融显示身份、背景与接缝并非同向改善

#### 十组分钟窗口的取舍

长程消融用 3 段 10 分钟连续序列，均无镜头切换，切成 10 个 1 分钟窗口；4 种变体在 Minute 1 共享初始段，报告有效分钟均值，逐分钟计算后再汇总；接缝误差则是实际 2 s 接缝上的中位数。Subject DINO 在真实 10 分钟素材上只有 0.6046，低于受控 60 s BEDLAM2.0 的 0.8949，原文归因于频繁侧脸、部分遮挡、远距离小主体和强光照变化；这是场景难度差异，两组数值对应不同数据难度，应分开比较。

表 4（原表 S1）把完整方法、去掉锚刷新、去掉历史损坏、去掉历史传播 4 种变体放在同一组六指标下。

| Variant | Subject DINO↑ | Bg PSNR↑ | Bg SSIM↑ | Sync-C↑ | Sync-D↓ | Seam Error↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Full Method (Ours) | 0.6046 | 34.26 | 0.9734 | 5.757 | 8.055 | 1.796 |
| w/o Anchor Refresh | 0.6079 | 28.66 | 0.9675 | 5.939 | 7.940 | 1.643 |
| w/o History Corruption | 0.5076 | 24.62 | 0.9371 | 5.168 | 8.391 | 2.205 |
| w/o History Propagation | 0.6021 | 34.38 | 0.9735 | 5.471 | 8.317 | 6.987 |

逐项看，Sync-D 越低越好，因此去掉锚刷新的 7.940 优于完整方法的 8.055；去掉锚刷新的 Subject DINO 0.6079 略高于完整方法的 0.6046，Sync-C 5.939 也高于 5.757，接缝误差 1.643 低于 1.796；但它的背景 PSNR 从 34.26 dB 降到 28.66 dB，背景 SSIM 从 0.9734 降到 0.9675。去掉历史损坏的退化最重，Subject DINO 为 0.5076、背景 PSNR 为 24.62 dB、背景 SSIM 为 0.9371、Sync-C 为 5.168、Sync-D 为 8.391，说明训练时暴露噪声的主要防线是历史损坏。去掉历史传播反而给出略高的背景 PSNR 34.38 dB 与 SSIM 0.9735，但 Sync-C 降到 5.471、Sync-D 升到 8.317，接缝误差增至 6.987；它保住单帧背景，却失去跨块连续性。

#### 接缝误差与失效模式

接缝误差按实际块缝计算：把生成帧和源帧都转成半分辨率 uint8 浮点，范围 \([0,255]\)，对相邻帧的 RGB 差 \(d_G(i)\)、\(d_S(i)\) 取中位数，并加 \(10^{-3}\) 防止除零；它衡量边界变化相对源运动的偏差；视觉平滑度还需另看。3 段均无切镜；若视频有源切镜，与源切镜重合的接缝应排除。

接缝对比图把完整方法与去掉历史传播并排比较：每行给出块 \(k\) 的末帧、块 \(k+1\) 的首帧和 1 倍绝对差图。按图内标注，Seq.1 在 1:00 的 L1 由 7.55 增至 23.81，标注 3.2 倍；Seq.2 在 3:00 由 0.56 增至 2.43，标注 4.3 倍。

![原论文 Figure S4：Figure S4. Cut-free 48-frame chunk-boundary seam comparisons (last frame of chunk kto first…](/audio-research-portal/images/papers/2612.41409/figure-9-984a5e9e88f97463.png)

*论文图 9：无镜头切换片段上的块边界对比：无历史传播时相邻块的像素差图与 L1 值显著增大（原论文 Figure S4）。*

差图显示独立 2 s 块在脸、头发和衣领处出现结构跳变，Seq.3 的庭院背景也有明暗不连续。接缝对比图的样例与表 4 的接缝误差相互支持：无历史传播的均值指标看似保住了背景，实际在块缝处产生可见闪动；样例覆盖 3 段无切连续视频，外推到含切镜视频时需要另做验证。

### 无掩码文本控制、压缩 VAE 与多卡部署的边界

#### 方法与场景边界

方法边界先来自表示和数据。高压缩 VAE 使低分辨率输入和快速运动区域仍有局部模糊；无掩码、无姿态的设计依赖用户文字描述和 VLM 可见性提示，多人物外观相近时可能替换错对象。严重遮挡或长时间不出现在现有评测中覆盖有限。反向配对构造先用视觉语言模型选择主体、预编辑参考，再用图像编辑器替换关键帧，并通过身份距离、检测框交并比、姿态表情一致性和旁观者保留四道过滤；随后用分割跟踪把关键帧编辑传播到至多 121 帧片段，同一源视频的片段拼接，目标连续消失 3 帧时截断。可见性提示会根据当前视角改写参考外观，背面视角不补写被遮挡的脸，半身镜头不补写鞋袜，但这也意味着提示质量直接影响边界处理。

#### 评测边界

评测边界同样明显。主质量比较是 20 段合成 60 s BEDLAM2.0，所有方法固定真值首帧参考且不刷新锚，不能代表有切镜、多人换装或交互指令的真实场景；真实世界长程证据是 3 段 10 分钟无切视频的消融，缺少人工 MOS/AB 主观测试，也没有音频生成质量评估。SyncNet 只看口型与源音频的统计一致性，背景 PSNR/SSIM 也只在角色掩码外计算，不能单独证明身份或多人场景的观感。配对基准为 24 FPS、704 × 1280 竖幅，基线通过重叠续写扩展长度，指标还包含全帧 PSNR、SSIM、LPIPS 与主体 DINO；背景指标排除角色掩码区域，口型指标取最长连续脸轨并在非静音、有效置信窗口上平均。10 分钟消融以 10 分钟连续片段划分 10 个 1 分钟窗口，接缝误差只在无切镜的实际块边界统计，含切镜视频应排除与切镜重合的接缝。

#### 复现与报告口径

复现状态需要分开看：论文提到的 BEDLAM2.0、FLUX.3 klein、LightX2V、MiniMax-H3 是可达的第三方资源，但论文没有声明 DaCapo 作者的代码、权重或训练数据已公开下载；因此不能把“链接可达” 写成“系统可直接运行”。训练语料为 30k 反向配对视频（40 小时）和 10k 多参考图像组；视频中 70% 为 768p、30% 为 480p，时长分布含 5–10 s 与 10–15 s 片段；图像按外观分为真实、特殊风格、二维动画和三维动画。附录给出了架构、LoRA 目标、三维 RoPE、数据构造、评测协议和 8 卡分工，但没有独立代码或权重清单。

还有三处报告口径要在复现时核对。正文说只用至多 5 s 片段训练，附录语料分布列出 5–10 s 占 29%、10–15 s 占 24%；正文写 48 帧对应 6 个潜变量，而 \(f=1+(F-1)/8\) 代入 48 得 6.875；部署段写 34.2 FPS DiT，附录表 S5 的 2 s 项为 32.4 FPS。第一处是训练数据口径，第二处原文如此报告，存在字面算术出入，第三处原文未解释测量条件差异，均应向作者实现核对。

#### 工程取舍

工程取舍上，2 s 默认块在实时性、锚刷新响应和吞吐之间折中；3–5 s 块可把辅助开销更多藏在波前后面，却降低交互响应并可能错过镜头变化；1 s 块使每块锚定和编解码重复，端到端降到 13.7 FPS。周期锚刷新在无切连续视频里会带来轻微身份、同步和接缝代价，却显著保住背景；在带硬切镜和主体重新入画的视频里，它承担身份重置作用，但本文对后者的证据仍是定性展示，不是配对表格。8 卡部署把 4 卡用于 DiT 波前，1 卡运行视觉语言模型，1 卡执行四步锚定，1 卡处理文本编码，1 卡运行流式 VAE；在每块都刷新锚的保守设置下，2 s 块端到端为 27.3 FPS，3–5 s 块可到 30.4–30.5 FPS，但缩短块会放大重复锚定与编解码开销。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧率、码率与前瞻延迟；源音频仅作为干净条件经音视频交叉注意力进入，不生成新音频。视频为 24 FPS、768p 1376 × 768、推理固定 2 s（48 帧）块；因果三维 VAE 时间上下文左窗 2 s、右窗 0 s，公式写作 f=1+(F-1)/8，但原文同时把 48 帧写作 6 个潜变量，字面关系未解释。
- **训练与评测数据**：30,000 个反向配对视频对，总 40 小时；10,000 个多参考图像组。视频分布为 768p 70%、480p 30%，时长 ≤3 s 2%、3–5 s 45%、5–10 s 29%、10–15 s 24%，镜头数 1 个 78%、2 个 6%、3 个 6%、≥4 个 10%。正文称只用至多 5 s 片段训练，与附录较长时长分布口径未解释。
- **算力与训练耗时**：训练用 8 × H100 做分布式数据并行，基座训练精度 FP8-Quanto、可训练适配器 BF16；推理部署 8 × H100（80 GB），4 张做 DiT 波前、1 张做 VLM、1 张做锚定、1 张做文本编码、1 张做 VAE。联合训练 5,000 步，波前蒸馏 10,000 步。
- **核心超参数与配置**：基座 LTX-2.5 22B 冻结，音频分支冻结；统一 IC-LoRA 秩 256、α 256，覆盖 1,076 个线性层；5 个槽嵌入仅锚定使用。联合训练 AdamW，学习率 0.0001，图像批 2 每 4 步、视频每 GPU 批 1 累积 3 步；蒸馏三者学习率 0.000005，判别器全参，假分数 LoRA 秩 256，每生成器步更新 4 次，对抗权重 0.03；噪声步 1.0、0.9375、0.8333、0.625、0，历史噪声上限 1/3，ΔW=2048。
- **推理速度与部署开销**：768p 流式部署在 8 × H100 上，2 s 块在 4 轮填充后每 1.76 s 完成一块，端到端 27.3 FPS，24 FPS 原生播放；附录表 S5 的 2 s 项 DiT-only 为 32.4 FPS，正文部署段另写 34.2 FPS DiT，原文未解释差异。1024 像素锚定延迟为 1 参考 0.86 s、2 参考 1.13 s、3 参考 1.40 s 总时间。
- **开源产物与协议状态**：论文提到的 BEDLAM2.0、FLUX.3 klein、LightX2V、MiniMax-H3 是第三方链接且可达，但不能据此认定 DaCapo 作者代码、权重或训练数据已公开，也不能认定系统可直接运行。
- **附录与补充材料要点**：附录 A–D 可见十组分钟窗口的逐分钟消融与可视对比、架构与统一 IC-LoRA/三维 RoPE 细节、反向配对数据与可见性提示、波前运行和 20 段 60 s BEDLAM2.0 评测协议；含 8 卡分工、语料分布和每块吞吐表，未见独立代码或权重附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.41409v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在一套秩 256 IC-LoRA 中统一稀疏锚定与源引导合成，并用互不重叠三维 RoPE 及共享 VAE 潜空间免去掩码、姿态和锚定像素往返。

- 核心优势：20 条 60 秒 BEDLAM2.0 配对视频三个时间窗 PSNR 为 21.89、21.57、21.72，均为所比较 8 法最高；8 卡 H100 四步流式端到端吞吐实测 27.3 FPS。

- 核心优势：三条 10 分钟真实序列的直接消融显示，缺失历史腐蚀使 Subject DINO 由 0.6046 降到 0.5076、背景 PSNR 由 34.26 降到 24.62，缺失历史传播使接缝误差由 1.796 升到 6.987。

- 主要短板：60 秒定量比较全部来自 BEDLAM2.0 合成配对视频，真实场景仅有 3 条无硬切镜序列的自身消融，缺少基线全指标比较、跨序列置信区间、显著性检验和人工主观评测。

- 主要短板：主基准关闭周期锚定刷新，训练使用干净真值锚定而推理使用预测锚定，预测误差传播未量化；质量比较中四步采样 DaCapo 与多步 CFG 基线预算也不一致。

- 主要短板：潜帧公式与 48 帧写成 f=6 存在字面算术出入，34.2 与 32.4 FPS DiT 口径未解释，附录 D 标题写 Six H100 而部署描述为 8 张，限制数字复核。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
