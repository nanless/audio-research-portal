---
title: "PD-GS: Phoneme-Driven 3DGS for Audio-Driven Talking Heads"
date: 2026-12-14
draft: false
description: "针对连续音频回归导致的平均化嘴型与双唇闭合漏气问题，PD-GS 以双唇闭合敏感的 LMD ↓ 为主指标，用门控融合的帧对齐音素增强高斯头像的唇动几何精度，代价是依赖离线识别与强制对齐且仍需按人训练。"
tags: ["多模态学习", "音视频", "语音", "语音驱动人像视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音素驱动的三维高斯讲话头：为何要给连续音频加离散语言约束"
paper_digest_original_title: "PD-GS: Phoneme-Driven 3DGS for Audio-Driven Talking Heads"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835096"
paper_digest_workbench_source_sha256: "08019b7da2362edae8e6d419ada972f0fe87934e6208aee9dae95e4e4ec86513"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835096"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.05218v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对连续音频回归导致的平均化嘴型与双唇闭合漏气问题，PD-GS 以双唇闭合敏感的 LMD ↓ 为主指标，用门控融合的帧对齐音素增强高斯头像的唇动几何精度，代价是依赖离线识别与强制对齐且仍需按人训练。"
paper_digest_reader_sections: [{"heading":"漏气嘴型从何而来：连续回归为何压不住离散闭合","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流分工总览：韵律管表情，音素管唇动","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒音频到唇形变：对齐、嵌入维度与门控融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练与冻结边界：先建标准人，再学运动","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主观与跨数据集证据：自然度提升与跨条件泛化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"门控是否必要：去掉语言流与改用拼接的联合差异","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提：离线音素与按人训练","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Southeast University, China and Ministry of Education, China"],"name":"Ao Fu"},{"affiliations":["Southeast University, China and Ministry of Education, China"],"name":"Yi Zhou"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"8358f6b99b6dbbe4fdb282d9a5870539e6f211e3a1a4aeb76838a2f1d15a7f7c","url":"/audio-research-portal/client/papers/2026-12-14/conference-50ca92ba018b91bcd8e859af/citation.bib"},"citation.json":{"sha256":"8e85d48426097260f051265ecd77d4321f8e0b46557105a09be97392d2aba636","url":"/audio-research-portal/client/papers/2026-12-14/conference-50ca92ba018b91bcd8e859af/citation.json"},"citation.ris":{"sha256":"803b3fbb2abd9dd8498d02d481b8a5cba2de72548f33327cc9fd8ea617949ff1","url":"/audio-research-portal/client/papers/2026-12-14/conference-50ca92ba018b91bcd8e859af/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"57a00c7218815e7a9a52df5c6d281a2178ed724ff945bc33de08379078706041","url":"/audio-research-portal/client/papers/2026-12-14/conference-50ca92ba018b91bcd8e859af/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835096"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835096"
paper_digest_conference_doi: "10.1145/3767308.3835096"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835096"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.05218v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9e87d3381f9b891d04a07833503da74515485de29b40dde714696789d53a865e"
paper_digest_api_reader_plan_sha256: "e2dbecc96b61249feb05cf3f4ebb03855c08948bccfbe4b58ce093b3ac0cb1a1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0378c07c69d0d70d50f5de37798be6a839dd4fee28ebe3c55c14d31252498232"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5aab5dca8f68599a291911c388f66ee4db9d7e0258fb6aa5086ba853054eb064"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c30a02e0510d9a092bcde6784133bdeac9b2c9449fdeddaca269c8b91e210ac"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d8ffee019f9997127beccf45a61c9e15fbab0886ad0ccfaf99da7981a6bc1de4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音素驱动的三维高斯讲话头：为何要给连续音频加离散语言约束

> 英文题目：*PD-GS: Phoneme-Driven 3DGS for Audio-Driven Talking Heads*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835096`
> DOI：`10.1145/3767308.3835096`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835096) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.05218v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.6/10 | 技术严谨 6.9/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Ao Fu：Southeast University, China and Ministry of Education, China
- Yi Zhou：Southeast University, China and Ministry of Education, China

## 📌 核心摘要

**问题与瓶颈：** 音频驱动人像合成的输入为驱动音频 A 与特定人物外观，输出为与音频对齐的光真实人脸视频，原文在 25 帧/秒下以 Obama 序列 450 × 450 像素、其他人物 512 × 512 像素居中呈现。三维高斯泼溅（3D Gaussian Splatting，3DGS）已解决快速光真实渲染，剩余瓶颈是面部运动的物理与语言正确性。主流路线用自监督语音编码器 HuBERT 提取连续声学特征并直接回归面部形变，缺乏显式逐帧对齐的离散语言目标，对短时闭合与快速过渡欠约束。语音学中的协同发音表明同一音素因上下文唇形差异显著，如 /p/ 在 /i/ 后的展唇与在 /u/ 后的圆唇不同，连续回归易预测平均口型，导致双唇闭合不全的漏嘴伪影与元音区分度不足。

**核心思路与方法架构：** 与最接近的纯音频驱动 3DGS 基线相比，PD-GS 保留统一 HuBERT 上下文与表情混合形变分支，增量为在推理时引入离线对齐音素流并经轻量语言融合模块（Linguistic Fusion Module，LFM）做通道级门控融合。沿单帧追踪张量流，t 时刻视频帧中心时间戳 \(\tau_t\) 落入音素区间 \([s_k, e_k)\) 即取该音素标签 \(p_t\)，映射为 64 维可学习嵌入 \(e_{ph,t}\)，与发音编码器输出的音频上下文 \(h_t\) 拼接后经多层感知机与 Sigmoid 得到门控向量 \(g_t\)。融合特征为 \(f_{art,t} = (1 - g_t) \odot h_t + g_t \odot MLP_{ph}(e_{ph,t})\)，再经解码得到唇部形变 \(D_{lip,t}\)，并与表情分支由 \(F_{audio}\) 预测混合形变权重得到的 \(D_{exp,t}\) 相加为 \(D_{total,t}\) 后驱动规范头像 \(G_{canon}\)。第一阶段拟合三维可变形人脸模型（3D Morphable Model，3DMM）恢复相机参数 \(\Pi_t\) 并以中性表情顶点初始化面部高斯，非面部以松散包围盒随机采样初始化，经图像重建损失与自适应致密化优化得到 \(G_{canon}\)，第二阶段联合优化运动生成器与全部 3DGS 参数，推理时固定 \(G_{canon}\) 仅施加预测形变。门控为从音频与音素联合预测的兼容性权重，并非外部置信度输入，原文未提供阈值比较符与相等处理细节。模型侧在 HuBERT 特征与音素已齐备后达 110 FPS / 9.1 ms 每帧，音素管线为离线自动语音识别加强制对齐预处理，并非全链路流式时延。

**关键实验与核心代价：** 在 HDTF 人物特定划分上，唇形关键点距离（Lip Landmark Distance，LMD，越低越好 ↓）PD-GS 为 2.66，低于 GeneFace 的 2.70 与 GaussianTalker 的 2.71，为同表同列最低值。同一 HDTF 表中，感知距离（Learned Perceptual Image Patch Similarity，LPIPS，越低越好 ↓）PD-GS 为 0.027，低于 GeneFace 的 0.029，为同列最低值，无参考质量（Natural Image Quality Evaluator，NIQE，越低越好 ↓）PD-GS 为 3.61，低于 SyncTalk 的 3.74，为同列最低值，但重建保真（Peak Signal-to-Noise Ratio，PSNR，越高越好 ↑）PD-GS 为 33.55，低于 GaussianTalker 的 33.61，同步分（Sync，越高越好 ↑）PD-GS 为 8.85，低于 GaussianTalker 的 8.89 和 Wav2Lip 的 9.13，无参考质量（Blind/Referenceless Image Spatial Quality Evaluator，BRISQUE，越低越好 ↓）PD-GS 为 20.77，劣于 GeneFace 的 20.14 与 SyncTalk 的 20.62。人工主观平均意见分（Mean Opinion Score，MOS，越高越好 ↑）由 18 名评分者对 24 个测试片段按 1-5 分评价，PD-GS 在唇同步准确性 4.12、视觉真实感 4.01、自然度 4.07 均高于 GaussianTalker 的 3.98、3.91、3.88，原文未报告置信区间。消融显示完整模型 LMD 2.66 低于去除语言融合的 2.73，也低于拼接融合的 2.70，Sync 8.85 高于二者的 8.71 和 8.78，但 PSNR 33.55 略低于无 LFM 的 33.60，模型体积 24 MB 略大于 GaussianTalker 的 22 MB，远小于 SadTalker 的 1500 MB，代价是依赖离线音素。在 VoxCeleb2 子集上同样有 LMD 2.94 低于 GSTalker 的 3.01，LPIPS 0.031 低于 GSTalker 的 0.034，而 PSNR 32.88 低于 GaussianTalker 的 32.94。

**适用边界与深读导览：** 结论成立前提是人物特定单目视频训练、离线音素对齐可用、以英语为主的 HDTF 与 VoxCeleb2 评测，未覆盖少样本泛化、舌体等内部发音器官、多语种歌声与跨域的规模化验证，部署时须计入 HuBERT 与对齐管线开销及对齐误差影响。值得深读的线索是门控均值是否在双唇闭合与强圆唇段系统性升高并与 LMD 改善对应，以及 LMD 与 Sync 背离时几何精度与粗粒度时间一致性应如何取舍，还有规范头像联合优化在多大程度上分担了运动模块的增益。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 漏气嘴型从何而来：连续回归为何压不住离散闭合

三维高斯泼溅让讲话头的渲染瓶颈大幅缓解，照片级外观与实时绘制已经可行，但嘴部仍常显得含混而扁平。最刺眼的是双唇音闭合不全，上下唇留下一条缝隙，即文中所说的漏气嘴型。在远程临场沟通、虚拟助手、数字人、配音与虚拟现实通信里，观众对这类误差极为敏感，渲染再清晰也会瞬间失去说话感。

根本矛盾在于输入与目标的粒度不匹配。唇动包含短促而离散的构音事件，例如双唇爆破音要求完全闭合后再释放，快速过渡要求大幅度形变。常用做法是从连续声学嵌入直接回归面部形变，回归目标天然偏向平均嘴型，闭合幅度与持续时间容易被压小。协同构音进一步加剧模糊，同一音素在不同元音语境下的唇形差异很大。

以文中例子理解协同构音，音素 /p/ 在 /i/ 后的展唇语境与在 /u/ 后的圆唇语境中，所需面部激活模式明显不同。自监督语音编码器 HuBERT 表征虽隐含丰富的韵律与音位线索，但缺少显式的帧对齐离散语言目标。当声学证据被上下文涂抹或存在歧义时，模型没有可执行的闭合级约束，只能输出折中形状。

#### 符号约定与评价视角

文中用 /·/ 表示音位等抽象语言单位，用 [·] 表示具体发音实例，如 [p]、[æ]、[ju：]。输入是驱动音频 \(A\)，目标是为固定身份合成时间一致的照片级帧序列 \(I^{rendered}_{t}\)，并保证可见构音在几何上正确。多媒体视角要求声学证据、语言结构、面部运动与视觉渲染随时间对齐，缺失任何一环都会破坏可懂度与自然度。

评价上要区分两类口径。LMD ↓ 直接衡量唇部关键点的几何偏差，对闭合与张合幅度敏感，是本文的主要构音指标。Sync ↑ 反映粗粒度的音画时间一致性，对不完全闭合或元音混淆可能不敏感。因此 Sync 高不等于闭合正确，几何精度需要由 LMD 与人工观感共同确认，这也是后文以 LMD 为主而 Sync 为辅的原因。

#### 双流分工与两阶段执行

为补齐显式语言约束，本文提出音素驱动的三维高斯泼溅框架 PD-GS，采用双流运动生成器分工。韵律流从 HuBERT 音频特征预测表情混合权重，负责眉眼与低频表情动态。构音流先由构音编码器得到上下文音频特征，再经语言融合模块 LFM 融合时间对齐的音素嵌入，以门控向量调节两路贡献，在双唇闭合与强圆唇等关键段加强离散语言目标。

执行上分为两阶段。第一阶段拟合三维可变形人脸模型以恢复相机参数与中性身份形状，并以此初始化典型三维高斯化身 \(G_{canon}\)，连同头发与肩部等非面部高斯一并优化重建。第二阶段联合学习双流运动与化身变形，总变形由唇部变形与表情变形相加得到，训练仅用单目视频的图像重建损失与唇部关键点一致损失，推理时固定化身参数并施加预测变形以渲染时变帧。

### 双流分工总览：韵律管表情，音素管唇动

PD-GS 的核心增量不是更换渲染器，而是在同一高斯头像上增加显式语言约束。系统保留连续音频驱动的平滑动态，同时在构音关键段加强离散音素的指导。训练仅使用单目视频，监督来自图像重建与唇部关键点，不需要深度相机或多视角采集。推理时需要辅助的帧对齐音素流，这是与纯音频驱动方法的本质区别。

下图把全系统压缩为左右两路。左侧同时给出波形与音素序列，中间双流运动生成器分别输出表情混合形状权重与精细唇动，右侧可变形三维高斯头像经相机投影得到照片级且构音清晰的输出。请先看清两条支路的输入来源与汇合点，再进入下一节的张量细节。

[![原论文 Figure 1：Dual-Stream Motion Generator.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-1.png)

*论文图 1：双流运动生成器示意：韵律表情流与音素驱动的唇动流共同驱动可变形三维高斯头像（原论文 Figure 1）。*

该图左侧输入框同时列出麦克风波形与 /p/、/b/、/m/、/i/、/u/、/æ/ 等音素符号，含义是每一帧既有连续声学向量，又有离散语言标记。上方表情流从 HuBERT 特征经时序编码器预测表情混合形状权重，负责眉毛、眨眼与低频头部动态。下方构音流把音素嵌入与音素输入送入带门控的语言融合模块，专门负责高频唇颌运动。

两路输出最终都作用于同一标准头像。表情形变 \(D_{exp,t}\) 刻画低频韵律运动，唇形变 \(D_{lip,t}\) 刻画高频音位运动，总形变是两者之和，再驱动标准高斯参数渲染。这种解耦让各流专注不同时间尺度，避免用同一回归头同时拟合眨眼与爆破闭合。

### 从 1 秒音频到唇形变：对齐、嵌入维度与门控融合

用 1 秒输入贯穿一次前向过程，有助于看清形状变化。评测视频为 25 fps，因此 1 秒对应 25 帧。统一 HuBERT 编码器先从音频 \(A\) 提取帧级特征序列 \(F_{audio}\)，其时间分辨率已与视频帧率对齐，记第 \(t\) 帧的音频向量为 \(f_{t}\)。该序列被表情流与构音流共享，避免重复编码。

构音支路先由构音编码器把共享特征变为上下文相关的音频特征 \(h_{t}\)，维度记为 \(D\)。并行分支用自动语音识别加强制对齐得到音素区间集合，每个区间有起始时间、结束时间与音素标记。词表大小 \(V\) 为 40，含静音与停顿标记。每帧按中心时间戳落入哪个区间来分配音素标记，一个音素可跨越连续多帧。

下图是两阶段完整流程，左侧为标准头像构建，左下为双流运动学习，中间为形变融合与渲染，右侧为语言融合模块放大图，右上还有跨域泛化面板。阅读时请按训练时间顺序先看第一阶段，再看第二阶段，不要把推理时的固定头像与训练时的联合优化混淆。

[![原论文 Figure 2：Overview of our Phoneme-Driven Gaussian Splatting (PD-GS) framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-2.png)

*论文图 2：两阶段框架总览：标准人脸建模初始化标准头像，双流学习唇形与表情形变并经图像与关键点监督训练（原论文 Figure 2）。*

第一阶段从训练视频 \(I^{gt}_{t}\) 经三维可变形人脸模型拟合恢复每帧相机参数 \(\Pi_{t}\) 与中性身份形状，用中性网格顶点初始化面部高斯均值，非面部头发、肩膀与背景用包围体随机采样初始化，再经标准高斯优化与自适应增殖得到标准头像 \(G_{canon}\)。第二阶段把 \(h_{t}\) 与帧级音素标记 \(p_{t}\) 送入语言融合模块。

#### 门控如何按通道加权

跟随原文走一步门控计算。帧级音素标记先查表得到 64 维嵌入 \(e_{ph,t}\)，再经映射网络投影到与 \(h_{t}\) 相同的 \(D\) 维空间。门控向量由拼接后的音频与音素特征经门控网络与 S 型函数得到，记为 \(g_{t}\)，取值在 0 到 1 之间且与 \(h_{t}\) 同维。融合特征为两项按通道加权求和，门控大则音素分支占比大，门控小则保留更多音频动态。

该设计的统计直觉是学习两种线索的局部兼容性，而不是接收外部置信度信号。在双唇闭合与强圆唇等关键段，模型可以提高音素分支权重以执行硬约束。在平稳元音或韵律过渡段，模型可以保留更多连续音频上下文以维持平滑。单个通道没有预设语音学含义，解释时只看平均门控 \(\bar{g}_{t}\) 的时间起伏。融合特征随后经形变解码器预测 \(D_{lip,t}\)，与表情形变相加后驱动头像渲染。

### 两阶段训练与冻结边界：先建标准人，再学运动

训练按时间分为两个阶段，目的是把身份建模与运动学习解耦。第一阶段只构建标准头像，做法是拟合三维可变形人脸模型以恢复每帧相机参数与身份形状，对身份形状参数按帧平均并将表情系数置零，从而得到稳定的中性网格，再以其顶点位置初始化面部区域的高斯均值。发丝、肩部与背景等非面部高斯则在头部周围的宽松采集体内随机采样，并以标准高斯溅射优化与自适应增殖细化。该阶段共进行 30,000 次迭代，监督仅为渲染帧与真值帧之间的图像重建损失。

第二阶段训练双流运动生成器，同时继续优化标准头像的全部高斯参数，包括均值、四元数旋转、尺度、球谐颜色系数与不透明度，共进行 100,000 次迭代。原文最终设置为端到端联合优化，而不是在运动学习时冻结外观参数。这种选择让标准表征适应后续非刚性形变，有助于稳定身份与纹理，但也意味着标准头像不再是第一阶段结束时的固定快照。推理时则相反，学到的标准头像参数固定，只施加预测的时变性变。

#### 图像损失与关键点损失的分工

图像重建损失组合 L1 与 LPIPS，前者约束像素级保真，后者约束感知相似度，目标是让渲染帧逼近真值帧。唇部形变与表情形变相加得到总形变，再驱动标准头像渲染，图像损失同时约束两路形变的合成效果。梯度同时流向运动编码器、语言融合模块、形变解码器与高斯头像参数，因此标准头像在第二阶段仍会随运动误差微调。

唇部关键点一致性损失提供显式几何约束，做法是在标准代理网格上找到对应三维顶点，施加预测的唇部形变 \(D_{lip,t}\)，再用已知相机参数投影到二维得到预测唇部关键点，与预训练二维检测器从真值帧提取的关键点计算平方误差。最终目标是图像损失加关键点损失的加权和。需要区分的是，HuBERT 提供的是已编码的音频上下文，音素来自离线识别与对齐流程，二者在训练中作为输入线索参与融合，而不是被图像损失直接重建的对象。

### 主观与跨数据集证据：自然度提升与跨条件泛化

评测协议需要先讲清公平性前提。主评测遵循 HDTF 上的人物专属流程，人物专属方法为每个对象单独训练，泛化类方法使用提供的预训练权重。视频为 25 fps，Obama 按 450 × 450 处理，其余对象按 512 × 512 处理。指标方向为 PSNR ↑ 越高越好，LPIPS ↓、NIQE ↓、BRISQUE ↓ 越低越好，LMD ↓ 越低越好，Sync ↑ 越高越好。扩散肖像动画方法因训练数据与评测流程不完全对齐，仅作参考。

#### 人工评分口径与三维感知对照

人工听看评测采用与神经代理指标不同的口径。研究随机抽取 24 个测试片段，隐去方法名后随机呈现，由 18 名评分者在 1 到 5 分量表上打分，覆盖唇同步准确度、视觉真实感与自然度三个维度。表头已标明 ↑ 为越高越好，数值精度保留 2 位小数。阅读时应在同一维度内逐行比较，不要把不同维度的分数直接相减，微小差距也不宜过度解读。

| Method | Lip-sync Accuracy ↑ | Visual Realism ↑ | Naturalness ↑ |
| --- | --- | --- | --- |
| Wav2Lip | 3.68 | 3.14 | 3.21 |
| SadTalker | 3.39 | 3.31 | 3.36 |
| MuseTalk | 3.77 | 3.70 | 3.64 |
| SyncTalk | 3.89 | 3.75 | 3.79 |
| GaussianTalker | 3.98 | 3.91 | 3.88 |
| TalkingGaussian | 3.84 | 3.82 | 3.80 |
| PD-GS (Ours) | 4.12 | 4.01 | 4.07 |

从数值看，PD-GS 在三个维度均为展示行中的最高值。具体而言，PD-GS 的唇同步准确度为 4.12，高于 GaussianTalker 的 3.98 与 SyncTalk 的 3.89。视觉真实感为 4.01，高于 GaussianTalker 的 3.91。自然度为 4.07，高于 GaussianTalker 的 3.88。Wav2Lip 与 SadTalker 在唇同步与真实感上明显偏低，说明粗同步好不等于整体观感好。该表未报告方差与置信区间，因此不能判断微小差距的显著性。

原文把 LMD 作为主要的发音敏感指标，而把 Sync 作为补充。原因是 Sync 更反映粗粒度的视听时间一致，对双唇闭合不全或元音区分不足并不敏感。PD-GS 在保持 Sync 处于第一梯队的同时改善几何精度，这种搭配正是双流设计的预期效果，也与后文门控在关键段加强音素线索的现象相互呼应。

#### 跨数据集验证与困难音素展示

跨数据集验证使用 VoxCeleb2 子集且采用相同评测流程。下表保留了人物肖像类与三维感知类分组，分隔行不是数据行。列方向为 PSNR ↑、LPIPS ↓、LMD ↓、Sync ↑、NIQE ↓，阅读时换指标必须另起比较，不可跨量纲相减。同一指标下只比较同一划分内的数值，避免把 HDTF 的分数与此处直接对比。

| Method | PSNR ↑ | LPIPS ↓ | LMD ↓ | Sync ↑ | NIQE ↓ |
| --- | --- | --- | --- | --- | --- |
| Wav2Lip | 31.24 | 0.051 | 4.87 | 8.29 | 4.26 |
| SadTalker | 31.96 | 0.044 | 3.74 | 8.11 | 4.03 |
| MuseTalk | 32.28 | 0.040 | 3.42 | 8.24 | 3.91 |
| GeneFace | 32.63 | 0.038 | 3.14 | 8.05 | 3.89 |
| GaussianTalker | 32.94 | 0.036 | 3.08 | 8.41 | 4.01 |
| GSTalker | 32.79 | 0.034 | 3.01 | 8.27 | 3.96 |
| PD-GS (Ours) | 32.88 | 0.031 | 2.94 | 8.36 | 3.79 |

在该子集上，PD-GS 的 LPIPS 为 0.031，LMD 为 2.94，NIQE 为 3.79，在展示行中均为最低，即对应方向上的最优。PSNR 为 32.88，低于 GaussianTalker 的 32.94，因此像素保真不是最优。Sync 为 8.36，低于 GaussianTalker 的 8.41，说明时间一致性仍有差距。GSTalker 的 LMD 为 3.01，为展示方法中次优，仍高于 PD-GS。由此可见，几何精度的优势可以跨越记录条件，而像素保真与时间一致性需要分开看待。

下图按列给出困难音素，行分别为 GaussianTalker、SyncTalk、PD-GS 与真值，每列上方标有 [ju：]、[m]、[b]、[ʌ]、[i：]、[æ]、[u]、[i]、[p]、[əʊ] 等发音实例。黄色框标出全脸中的嘴部位置，下一行是局部放大。颜色仅作视觉辅助，不代表分数高低。不同列来自不同说话人与语境，比较时以同列对照为准。

[![原论文 Figure 3：Qualitative analysis of articulation errors on challenging phonemes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-3.png)

*论文图 3：困难音素定性对比：基线在闭合、元音区分与圆唇强度上的三类典型误差与本方法的改进（原论文 Figure 3）。*

图中三类误差各有落点。闭合失败集中在 [m]、[b]、[p] 等双唇音，基线局部放大显示上下唇未完全密封，而 PD-GS 更接近真值的闭合线。元音混淆体现在 [æ] 等开口元音的区分度不足，基线嘴型趋同，PD-GS 开口幅度更具区分性。弱圆唇体现在 [ju：] 的前突不足，PD-GS 的唇形更收拢。跨列比较时应注意不同列来自不同说话人与语境，不能把某一列的表现推广为全部音素最优。

### 门控是否必要：去掉语言流与改用拼接的联合差异

消融的目的是隔离语言融合模块的贡献，但两个变体涉及多因素同变，只能报告联合差异。无语言融合模块变体去掉整条语言通路，退化为纯音频预测器。无门控变体保留音素输入，但把学习的动态门控换成简单特征拼接，用于检验动态融合是否必要。完整模型为带门控的 PD-GS。发音流与表情流在此各司其职，前者聚焦高频唇颌动态，后者处理眉眼与低频韵律变化。

#### 消融对照的指标含义

下表为关键部件消融，指标为 LMD ↓、Sync ↑ 与 PSNR ↑。三行分别为无语言融合、拼接融合与完整模型，数值精度保留 2 位小数。此处 LMD 与 Sync 都是在同一 HDTF 评测划分下计算的几何与同步分数，不是跨数据集数值，比较时应在同一指标内对照双方模型名与数值。

| Model | LMD ↓ | Sync ↑ | PSNR ↑ |
| --- | --- | --- | --- |
| w/o LFM (Audio-Only) | 2.73 | 8.71 | 33.60 |
| w/o Gating (Concat Fusion) | 2.70 | 8.78 | 33.48 |
| Ours (PD-GS, Full) | 2.66 | 8.85 | 33.55 |

从数值看，完整模型的 LMD 为 2.66，优于拼接融合的 2.70 与纯音频的 2.73。Sync 为 8.85，高于拼接融合的 8.78 与纯音频的 8.71。PSNR 方面纯音频为 33.60，略高于完整模型的 33.55，说明去掉语言流并未损害像素重建，甚至微高，这正是几何精度与像素保真需要分开看的原因。比较时以同一指标内的差值为准，不把多因素变化归于单一改动。

融合的具体分工值得展开。发音编码器先给出音频语境特征，音素标签来自自动语音识别与强制对齐，词汇量为 40，含静音与停顿，每帧映射为 64 维嵌入。门控网络同时读入音频语境与音素嵌入，输出与特征同维的门控向量，一步加权即得增强特征，关键段偏向音素，平稳段偏向音频。这种设计保留了连续动态，又在闭合与圆唇处施加离散约束。

#### 门控随时间的变化

门控行为由保留语句上的平均门控曲线验证。横轴为时间，单位为秒，范围约 0.0 秒到 4.0 秒，纵轴为平均门控激活，范围约 0.2 到 0.9。顶部标出 the、boy、put、two、blue、cups、on、my、bed 的词级区间，曲线上用圆点标出 B、P、M、UW 等音素位置。平均值是对门控向量各通道求均值得到，不代表某一通道的语音学含义。

[![原论文 Figure 4：Mean gate activation over time on a held-out utterance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/581d4da6064e/figure-4.png)

*论文图 4：保留语句上平均门控随时间的起伏：峰值对齐双唇音与强圆唇段而非恒定权重（原论文 Figure 4）。*

该曲线表明门控没有坍缩为常数，而是在音素区间之间系统起伏。局部峰值出现在 boy 中的 B 附近约 0.5 秒、put 中的 P 附近约 0.9 秒、blue 中的 B 附近约 1.7 秒、cups 中的 P 附近约 2.5 秒，以及 my 中的 M 与 bed 中的 B 附近。UW 对应强圆唇段也有明显抬升。谷值出现在平稳段，例如 put 之后约 1.1 秒附近降至约 0.3。这种分布支持门控在闭合与圆唇关键段加强音素线索的解释，但不能据此读出某一通道的语音学含义。

### 边界、代价与复现前提：离线音素与按人训练

方法的适用边界首先来自人物专属设定。原文在 HDTF 数据集上按人物分别训练与评测，默认报告对象为 Obama 与 May 两个常用对象，视频为每秒 25 帧，Obama 按 450 × 450 处理，其余对象按 512 × 512 处理且人物居中。对于人物专属方法，每个对象需要单独训练标准头像与运动生成器，不能直接期待换人零样本可用。跨身份一致性图显示同一音素在不同面部几何上能保持合理唇形，但那仍是在各自人物专属模型上驱动的结果，不是单一通用模型的泛化证明。

第二类代价是推理依赖离线语言前端。帧对齐音素来自自动语音识别加 Montreal 强制对齐流程，音素词表大小为 40，含静音与停顿标记，每帧按中心时间戳落入的音素区间赋值，同一音素可跨越多帧。报告的 110 FPS 与每帧 9.1 ms 是音素与声学特征就绪后的模型侧推理，不包含识别与对齐耗时，也不是全链路流式时延。需要流式部署、低延迟同传或无文本输入的场景，尚未在本轮证据中验证。

第三类局限是未建模的构音器与未充分量化的不确定性。结论明确提到舌部等额外构音器留待未来工作，主观评测虽有 24 个片段与 18 名评分者，在 1 分至 5 分量表上对口型准确性、视觉真实感与自然度打分，但未报告方差、置信区间与失效案例分布。跨域面板涉及多语、歌声与域外条件，展示了优于基线的趋势，但样本规模与划分细节未在本轮完整表格中给出，不宜外推为通用多语结论。

复现时应准备单目训练视频、按人训练流程与离线音素流程，并注意本轮未确认代码与权重公开状态。人物专属训练意味着更换对象须重新执行两阶段优化，不能复用已有头像参数。效率对比中模型侧时延与完整端到端时延含义不同，引用 110 FPS 时须同时说明其前提为特征就绪之后。所给材料未见附录，补充对比细节若在增补材料中，则须以原文增补页为准，不在本轮正文推断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测视频为 25 fps，Obama 序列按 450 × 450 处理，其余对象按 512 × 512 处理且人物居中。HuBERT 音频特征按视频帧率对齐到每一帧。音素词表大小为 40，含静音与停顿标记，帧级音素嵌入维度为 64。模型侧推理为 110 FPS，即每帧 9.1 ms，统计口径为 HuBERT 特征与对齐音素已就绪之后。
- **训练与评测数据**：主评测遵循 HDTF 数据集上的人物专属流程，文中明确报告 Obama 与 May 两个常用对象。另用 VoxCeleb2 子集做跨数据集验证。主观评测从测试集随机抽取 24 个片段，由 18 名评分者按 1 到 5 分评价。
- **算力与训练耗时**：实现基于 PyTorch，标准头像训练 30,000 次迭代，第二阶段运动生成器训练 100,000 次迭代，使用单张 NVIDIA RTX 4090 GPU。第二阶段联合优化运动生成器与标准高斯头像参数。
- **核心超参数与配置**：统一 HuBERT 编码器提供共享音频特征，构音编码器输出上下文特征，音素嵌入经映射后与音频特征门控融合，表情流预测紧凑表情混合形状基上的权重。图像重建组合 L1 与 LPIPS，另加唇部关键点一致性约束，原文未在本轮材料中披露各损失权重与优化器学习率批大小数值。
- **推理速度与部署开销**：模型尺寸为 24 MB，模型侧推理为 110 FPS，即每帧 9.1 ms。该口径不含离线自动语音识别与强制对齐耗时，不代表全链路流式端到端时延。原文称完整效率对比见补充材料。
- **开源产物与协议状态**：本轮核验未发现可确认的作者代码与权重下载绑定，来源清单为 NONE，因此不能声称代码或模型已公开，也不能给出可运行承诺与网址。
- **附录与补充材料要点**：所给材料未见附录正文。原文提到完整帧率与时延对比在补充材料中，本轮未展示。跨域稳健性分析包含多语、歌声与域外条件，细节以正文与总览图中的面板为准。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：HDTF 上 LMD 2.66 低于 GeneFace 2.70 与 GaussianTalker 2.71 为同列最低，LPIPS 0.027 与 NIQE 3.61 亦为同列最低，几何与感知同时成立。

- 核心优势：直接消融显示完整模型 LMD 2.66 优于无 LFM 的 2.73 与拼接融合的 2.70，Sync 8.85 高于二者的 8.71 和 8.78，可归因语言通路与门控各自贡献。

- 主要短板：PSNR 33.55 低于 GaussianTalker 33.61，Sync 8.85 低于 GaussianTalker 8.89 与 Wav2Lip 9.13，BRISQUE 20.77 劣于 GeneFace 20.14，未实现全指标最优。

- 主要短板：MOS 由 18 名评分者对 24 个片段评分但未报告置信区间与统计检验，主定量仅两个 HDTF 人物，跨域三组未给划分细节与样本量。

- 主要短板：模型侧 110 FPS/9.1 ms 需在 HuBERT 与音素齐备后成立，音素管线为离线 ASR 加强制对齐预处理，并非全链路流式时延，无端到端实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
