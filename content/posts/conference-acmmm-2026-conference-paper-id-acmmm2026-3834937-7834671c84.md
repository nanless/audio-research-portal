---
title: "Talker-T2AV: Joint Talking Audio-Video Generation with Autoregressive Diffusion Modeling"
date: 2026-12-14
draft: false
description: "针对说话人头部合成，Talker-T2AV 把跨模态交互收缩到共享自回归主干的高层时序规划，再用两个独立扩散头分开渲染语音与画面，以可变长度与流式输出实现更准的唇音同步与数十倍的推理加速。"
tags: ["自回归模型", "扩散模型", "音视频生成", "语音配音", "语音驱动人像视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "说话人音视频联合生成：高层共规划与低层分开渲染"
paper_digest_original_title: "Talker-T2AV: Joint Talking Audio-Video Generation with Autoregressive Diffusion Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834937"
paper_digest_workbench_source_sha256: "a6c1bc20dec21cda7071cce15835f8cc892e1a5fa80189d4ee76dc5f6da1ef23"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834937"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.23586v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对说话人头部合成，Talker-T2AV 把跨模态交互收缩到共享自回归主干的高层时序规划，再用两个独立扩散头分开渲染语音与画面，以可变长度与流式输出实现更准的唇音同步与数十倍的推理加速。"
paper_digest_reader_sections: [{"heading":"均匀耦合、固定时长与稠密体素为何拖累说话人合成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段分解与五环执行路径总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"25 Hz 对齐特征、块压缩与相加融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双扩散头训练目标、多任务混合与推理采样","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测口径、联合生成优势与实时性代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"块排列消融：相加、交错与延迟的任务依赖","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"连续潜变量误差、表征上限与可复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xu Tan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhen Ye"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Aoxiong Yin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hongzhan Lin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Guangyan Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Peiwen Sun"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yiming Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chimin Chan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wei Ye"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shikun Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wei Xue"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"9f4136969a212aef01a626add1173c18394f89c0aa4ef7c180ad0de622afc075","url":"/audio-research-portal/client/papers/2026-12-14/conference-7834671c845939d7b9e08942/citation.bib"},"citation.json":{"sha256":"e785b4f52180ebf581dd71583f68b753e4792a2fc83e28bc6db153f6f86e111c","url":"/audio-research-portal/client/papers/2026-12-14/conference-7834671c845939d7b9e08942/citation.json"},"citation.ris":{"sha256":"70b3bf1397a968313dedc3094f431275524b674d5f3549d2555b547191b3a764","url":"/audio-research-portal/client/papers/2026-12-14/conference-7834671c845939d7b9e08942/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b12c350e3eb70ab3a941b5acf7b44c393e97f30e7e90a11de67e6e0c8c847727","url":"/audio-research-portal/client/papers/2026-12-14/conference-7834671c845939d7b9e08942/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834937"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3834937"
paper_digest_conference_doi: "10.1145/3767308.3834937"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834937"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.23586v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c838d46cabe6b079627102ee4bdddefab9cc910f926afe966f2e8e2724c861ae"
paper_digest_api_reader_plan_sha256: "56fbee78fa8c1df3f837c216b805ce5e1a26669d0d7017a858005aa37c2f1a55"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b70ba2488ab571a14bad8f991c149a15d7ce86e803c87912c6ca98bc5d375657"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "036159b6dd0d208323af6762ad5245fcbc2e403baf2e364c617d7f23cbc385e3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "59423e874181e33d5ac25ffddfa9fdaeccdf4edbf4e3ddaff01c4a951a14b332"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "31422d8aef4bcb4963abbd08e705b95a6baa860d141daa69aa595c42b4bbcfbe"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.dubbing","label":"语音配音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 说话人音视频联合生成：高层共规划与低层分开渲染

> 英文题目：*Talker-T2AV: Joint Talking Audio-Video Generation with Autoregressive Diffusion Modeling*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3834937`
> DOI：`10.1145/3767308.3834937`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834937) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23586v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xu Tan：机构信息未能从会议 PDF 纯文本可靠映射
- Zhen Ye：机构信息未能从会议 PDF 纯文本可靠映射
- Aoxiong Yin：机构信息未能从会议 PDF 纯文本可靠映射
- Hongzhan Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Guangyan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Peiwen Sun：机构信息未能从会议 PDF 纯文本可靠映射
- Yiming Li：机构信息未能从会议 PDF 纯文本可靠映射
- Chimin Chan：机构信息未能从会议 PDF 纯文本可靠映射
- Wei Ye：机构信息未能从会议 PDF 纯文本可靠映射
- Shikun Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Wei Xue：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 联合音视频生成指由文本一次生成内容一致的说话语音与人像视频，要求语义、节律与口唇运动在时间轴上对齐。主流双分支扩散 Transformer（dual-DiT，为音频与视频各建一座扩散 Transformer 并以双向交叉注意力耦合的结构）在整个去噪轨迹上持续纠缠高层语义与低层信号细节，而说话头场景中语义与时序强相关、声波形与视觉纹理的低层渲染过程并不相同，均匀纠缠并不划算。该路线另有两个结构代价：非因果扩散需预先固定输出时长，文本超长时只能加速、截断或跳词；每步去噪都要处理稠密视频隐体积，注意力开销大，难以流式输出。

**核心思路与方法架构：** 与最接近的 dual-DiT 相比，本文的实质增量是只在高层联合、在低层分开，并用变长自回归替代定长扩散。共享自回归语言模型充当高层时序规划器，在统一的块级词元空间联合推理音频与视频，两个轻量扩散 Transformer 头各自渲染一个模态。音频侧 24 kHz 单声道波形经 WhisperX-VAE 得到 25 Hz 的 32 维连续隐序列，视频侧经 LIA-X 得到同为 25 Hz 的 40 维运动向量，两路以每 P = 4 帧压缩为一个块词元并在每位置逐元素相加后送入骨干。骨干由 Qwen3-0.6B 初始化，两路特征编码器冻结，推理时逐块增量输出，支持流式。

**关键实验与核心代价：** 在中文 DH-FaceVid-1K 200 条与英文 HDTF 加 Hallo3 200 条的文本到音视频评测中，以 Qwen3-ASR 转写计算 CER（Character Error Rate，字符错误率 ↓）与 WER（Word Error Rate，词错误率 ↓），中文 CER 上 Ours 为 0.148，低于同域最强基线 UniAVGen 的 0.265，英文 WER 上 Ours 为 0.055，低于全部基线中最强的 LTX-2 的 0.257。中文 FVD（Frechet Video Distance，↓）指标下 Ours 为 103.31，低于 UniAVGen 的 157.92。中文 Sync-C（↑）指标下 Ours 为 5.470，高于 UniAVGen 的 3.168，英文 Sync-C 上 Ours 为 6.330，高于 LTX-2 的 4.671。例外必须限定：中文 UTMOS（↑）上 Ours 为 2.136，低于 UniAVGen 的 2.197，中文 FID（Frechet Inception Distance，↓）上 Ours 为 17.63，高于 UniAVGen 的 15.30，英文 UTMOS 上 Ours 为 3.458，低于 UniAVGen 的 3.459。推理代价上，单张 NVIDIA H20 上 5 s 片段 Ours 以 1B 参数达到 24 FPS，高于 UniAVGen 以 7.1B 参数的 0.32 FPS，原文报告约为 75 倍。

**适用边界与深读导览：** 结论成立前提是说话头可压缩为帧对齐的一维隐序列，作者明确不主张推广到事件松散、视频为稠密时空体积的通用场景。长语句存在连续隐空间误差累积导致的退化，视频保真度受 LIA-X 容量约束。自然度仅报告 UTMOS 而无人工 MOS，主客观一致性无法核对。深读值得核查的权衡是：联合生成要求双模态位置对齐，而音频驱动时增大延迟反而有益，同一融合设计在不同任务方向呈现相反的最优选择，原文以文字描述该反转趋势。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/HKUSTAudio/Talker-T2AV-Data> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 均匀耦合、固定时长与稠密体素为何拖累说话人合成

联合音视频生成的开放研究已收敛到双分支扩散变换器结构，两座并行的视频塔与音频塔在每个模块都通过双向跨模态注意力相连。原文指出，Sora 2、Veo 3、Kling 3 与 Seedance 2.0 等商业系统均把联合生成作为核心能力，但细节未公开，而 MOVA、Ovi、LTX-2 与 UniVerse-1 等开放系统一致发现联合建模的跨模态一致性强于先音频后视频的级联流程。

这一主流路线把高层语义与低层信号细节放在同一去噪过程中连续纠缠。原文主张这对说话人头部并非最优，因为语音内容与面部运动在语义与时间层面强相关，而声学波形与视觉纹理的低层实现遵循各自不同的渲染过程，并不需要全程的跨模态注意力。均匀耦合因此既增加优化难度，也可能让视频特征干扰音频分支对语言内容的忠实重建。

第二重瓶颈是长度机制。双分支扩散模型通常是非自回归的，在生成开始前就固定输出时长，例如约 5 s。当输入文本超出预定时长预算，模型只能加速语速、截断语句或跳过内容，直接损害可懂度。固定长度也难以适应不同语言与说话人自然变化的语速。原文强调非因果去噪难以按语境渐进扩展，而自回归方案可用习得的停止预测器自适应决定时长，输出概率超过 0.5 即终止。

第三重瓶颈是推理代价。每个去噪步骤都要处理 \(T \times H \times W\) 的稠密视频潜变量体素，包含数千至数万个词元，且要在扩散轨迹上支付数十次二次注意力的开销。原文称已发布的双分支系统远低于实时，每秒输出需要数分钟计算，这对需要即时响应的说话人交互应用构成直接限制。

针对上述纠缠，原文提出分层原则。跨模态交互主要发生在高层语义与时间规划层面，低层细节则交由各自专用解码器渲染。共享自回归语言模型在统一块级词元空间中联合推理音频与视频，每步输出共享隐状态，再由两个轻量扩散变换器头分别解码为帧级音频与视频潜变量。两路潜变量均是 25 Hz 纯时间一维序列并在每位置逐元素相加，从而天然帧对齐，无需跨注意力学习对应关系。相加设计还使单一模型无需改变结构即可支持联合生成、音频驱动视频与无声视频配音 3 种任务，因果主干逐块增量输出，首个片段无需等待整条轨迹完成。

### 两阶段分解与五环执行路径总览

Talker-T2AV 把生成分解为高层共规划与低层分渲染。共享的因果语言模型负责跨模态时序结构，输出共享隐状态，两个轻量扩散变换器头分别把同一隐状态解码为语音块与视频块。跨模态交互只发生在短的高层词元序列上，低层声学统计与面部运动统计由各自参数独立建模。

输入被组织为文本前缀加联合块序列。完整文本词元序列 \(t\) 置于开头，其后是 \(N\) 个音视频联合块，其中每个音频块 \(a_{i}\) 与视频块 \(v_{i}\) 的嵌入在同一位置逐元素相加后送入主干。输出长度 \(N\) 由学习到的停止预测器决定，联合分布在块级别自回归展开，每一步以上文与文本前缀为条件预测下一个联合块。

以 1 秒输入为例可以看清张量流。音频与视频潜变量均为 25 Hz 纯时间序列，1 秒对应每模态 25 帧，按 \(P=4\) 分块约得 6.25 个块位置，5 秒片段约对应 31.25 个自回归步。计入文本前缀后完整主干序列仍不足 50 个词元，每个扩散头每次只需去噪一个 4 帧目标块，并参考前一个 4 帧作为短期连续性上下文，注意窗口不足 10 个位置。

该设计天然支持 3 种任务而不改结构。当语音已知而视频待生成，真实语音块嵌入与自回归预测的视频嵌入相加后送入主干，仅激活视频头。当无声视频已知而语音待生成，则对称地只激活音频头。因此同一模型可执行文本到音视频联合生成、音频驱动的说话人视频合成与视频配音，且因果主干逐块增量输出，首个音视频块经单步即可获得，而非因果扩散必须走完整个轨迹才能解码。

### 25 Hz 对齐特征、块压缩与相加融合

跨模态建模的第一步是消除结构错位。常规视频变分自编码器每帧输出二维空间网格，形成 \(T×H×W\) 体素，而语音天然是一维时间序列，二者难以逐帧对齐。Talker-T2AV 刻意选择只输出纯时间序列的冻结编码器，使第 \(t\) 个语音帧与第 \(t\) 个运动帧对应同一物理时刻，无需跨注意力学习时间对应。

#### 时间对齐的一维特征

视频分支采用冻结的 LIA-X 提取每帧 40 维运动码，帧率为 25 Hz，并按训练集逐维均值与方差归一化为零均值单位方差，推理时再逆变换后送入解码器结合身份图像渲染。音频分支采用自建的 WhisperX-VAE，把 24 kHz 波形经步长为 2、4、10、12 的 4 级卷积实现 960 倍压缩，同样得到 25 Hz 连续潜变量，每帧为 32 维向量，推理时取后验均值。两者共享时间分辨率是后续相加成立的前提。

WhisperX-VAE 还融合冻结的 Whisper Large-v3 编码器输出的 1280 维 50 Hz 语义特征，经每 2 帧平均池化降至 25 Hz 后与声学编码器输出逐元素相加，再经连续变分瓶颈进入解码器。解码器以转置卷积重建 24 kHz 波形，并用两层感知器重建原始语义特征，以保留语言内容。原文称该结构在压缩表示中取得最高的 UTMOS，体现感知质量与语义保留的兼顾。

#### 块压缩与相加融合

直接在帧级别自回归会导致序列过长与二次注意力开销。每种模态各用一个 4 层双向变换器块编码器，先线性映射到主干维度 \(D\)，再前置可学习的分类词元并处理长度为 \(P+1\) 的序列，取该位置输出作为压缩后的块表示。语音块嵌入 \(e^{a}_{i}\) 与视频块嵌入 \(e^{v}_{i}\) 在每个位置相加，形成联合输入，送入由 Qwen3-0.6B 初始化的因果语言模型得到共享隐状态 \(h_{i}\)。

相加之外的备选包括交替交错与音频超前视频的延迟摆放，原文在消融中对比了这些策略。停止预测器为挂在末层隐状态上的感知器经 Sigmoid 输出的继续或停止概率，以二元交叉熵训练，正类权重设为每批继续标签与停止标签之比，以补偿类别不平衡。推理时当该概率大于 0.5 即终止，从而使输出时长随文本与语速自然变化。

### 双扩散头训练目标、多任务混合与推理采样

第二阶段的两个扩散头共享结构但参数完全独立。每个头输入由四部分拼接而成，语义锚点为共享隐状态 \(h_{i}\) 加扩散步数 \(τ\) 的正弦时间嵌入，全局条件为说话人嵌入或首帧运动向量，另有前一块的 4 帧潜变量作为上下文，以及待去噪的含噪目标 \(x_{τ}\)。变换器以全双向注意力处理该组合序列，仅在对应 \(x_{τ}\) 的位置投影回潜变量维度，预测速度场。

需要区分训练时间方向与反向采样。训练时对干净块 \(x_{0}\) 构造 \(x_{τ}=(1-τ)x_{0}+τz\)，其中 \(z\) 为标准正态噪声，\(τ\) 服从对数几率正态分布，目标是预测速度 \(v=z-x_{0}\)，主干隐状态以小概率随机丢弃以支持无分类器引导。推理时方向反转，主干从左到右逐块产生 \(h_{i}\)，每个头从噪声出发以欧拉常微分求解器经 10 步去噪得到 4 帧干净块，温度 \(t=0.7\)，引导尺度 CFG＝2.0。

多任务目标写作总损失等于音频流匹配损失加 \(λ\) 倍视频流匹配损失加 \(α\) 倍停止损失，其中 \(λ=8\)，\(α=1\)。每个样本携带首词元处的任务标签嵌入，取值为语音合成或联合生成之一，纯语音样本的运动分支输入替换为可学习的填充嵌入且运动损失置零。训练为单阶段端到端从零开始，每批一半联合样本一半语音样本，使共享主干与语音头见到更多文本发音对，从而降低字错误率并为视频头提供更准的音素线索。

优化配置为全局批大小 256，共 200,000 步，优化器为 AdamW，bfloat16 混合精度，学习率设为 1×10−4 并在前 3% 步骤线性热身。每个扩散头为 8 层双向变换器，8 个注意力头，隐维度为 1024。每个块编码器为 4 层双向变换器，同样为 8 头与 1024 维。这种单阶段混合训练区别于对比的双分支方法先分开预训练音频与视频分支再联合微调的多阶段做法。

### 评测口径、联合生成优势与实时性代价

#### 评测划分与推理执行

评测在划分与指标方向上保持公平是理解结论的前提。中文测试集取自 DH-FaceVid-1K，英文测试集取自 HDTF 与 Hallo3，每种语言各 200 个视频，均配有真实文本、音频与视频。音频侧报告中文 CER 与英文 WER，越低越好，另以 UTMOS 衡量自然度，越高越好。视频侧报告 FID 与 FVD，越低越好。同步侧采用 SyncNet 协议报告置信度 C 与最小距离 D，其中 C 越高越好，D 越低越好。中文与英文为各自独立的测试集，结果分开报告而非跨语言合并平均。

推理执行过程先把输入文本分词后作为前缀送入自回归主干，主干每步产生共享隐状态并分别送入音频与视频扩散头，每个头以流匹配方式去噪一个包含 4 帧的片段，求解采用欧拉常微分求解器并设置 10 步、温度为 0.7、引导强度为 2.0，停止预测器输出概率超过 0.5 即终止生成，音频隐序列由音频变分自编码器解码为波形，运动隐序列由 LIA-X 解码器结合身份图像渲染为肖像视频。

#### 联合对照与速度来源

在联合文本到音视频生成上，原文称所提解耦结构在语音内容准确率与自然度上取得中文最低 CER 与英文最低 WER，在两套测试集上取得最优 FVD 与最优或次优 FID，并在两套测试集上取得最高同步置信度与最低同步距离。原文把可懂度优势归因于两点，独立音频头避免视频特征干扰语言重建，自回归可变长度避免固定时长下的加速、截断或跳词。视频优势则归因于自回归语义规划提供的跨模态条件与平滑的面部运动轨迹，且无需额外的显式同步损失或解码阶段的跨注意力。

表示与分解是解释速度差距的关键。两路模态均编码为 25 Hz 的纯时间一维隐序列，再按每 4 帧组成一片进行压缩，因此 5 s 片段仅对应约 31 步自回归预测，连同文本前缀在内的完整主干序列不足 50 个词元。每个扩散头每次只需去噪一个 4 帧片段，注意力窗口不足 10 个位置。相比之下，双分支扩散基线每次去噪都要处理稠密时空体，词元规模达数千至数万，并在扩散轨迹的每一步支付二次注意力代价，运行负担由此拉开。

下表是在受控硬件与片段长度下测得的吞吐量对比，理解实时性声明必须先看清该前提。原文在单张 NVIDIA H20 GPU 上以 5 s 片段测量每秒墙钟时间生成的视频帧数，记为 FPS，输出视频为 25 Hz，因此 FPS 大于 25 即对应快于实时。音频驱动时的参数量更小，是因为音频已知时只运行视频头而跳过音频头。

| Text-to-Audio-Video Method | Text-to-Audio-Video Params | Text-to-Audio-Video FPS↑ | Audio-to-Video Method | Audio-to-Video Params | FPS↑ |
| --- | --- | --- | --- | --- | --- |
| UniVerse-1 | 7.1B | 0.41 | FLOAT | 0.3B | 39 |
| UniAVGen | 7.1B | 0.32 | Ditto | 0.2B | 47 |
| MoVA | 32B | 0.02 | – | – | – |
| Ours | 1B | 24 | Ours | 0.8B | 30 |

从数值看，差距主要来自上述表示与分解而非实现调优。Talker-T2AV 联合生成为 1B 参数与 24 FPS，对比的 UniVerse-1 为 7.1B 参数与 0.41 FPS，UniAVGen 为 7.1B 参数与 0.32 FPS，MoVA 为 32B 参数与 0.02 FPS。原文据此称自身约 59 倍快于 UniVerse-1，约 75 倍快于领域匹配的 UniAVGen，对 MoVA 达三个数量级。由于生成视频本身为 25 Hz，24 FPS 已接近实时合成，而各双分支基线每生成 1 s 输出均需数分钟量级的计算。

同一规律也体现在音频驱动一侧，自身为 0.8B 参数与 30 FPS，与 FLOAT 的 0.3B 参数与 39 FPS、Ditto 的 0.2B 参数与 47 FPS 同处实时区间，明显快于 EchoMimic 的 1.3B 参数与 0.98 FPS、Sonic 的 1.5B 参数与 0.77 FPS。除吞吐量外，因果主干逐片增量输出，首个音视频片段在单步自回归后即可获得，而非因果双分支模型必须走完整个去噪轨迹才能解码任何输出，因而无法实现流式输出，这对交互式肖像部署具有实际意义。

#### 条件任务泛化与评价代价

条件任务进一步检验泛化而非主目标。音频驱动评测固定输入真实音频，只比较 FID、FVD 与同步指标，原文称自身在两套语言上均居第一或第二，同步置信度在两套测试集上居第一，没有任一基线在全部指标上全面超越自身。原文将这种迁移归因于联合训练中学到的语音与面部运动时间对应，主干已内化两者协调关系，因而在语音作为输入而非联合生成时仍能保持准确的唇部开合，单个统一模型可同时支持 3 种任务而无需修改结构或额外微调。

视频配音在 Chem 数据集上进行，该数据集记录化学教师讲课过程，报告 DD 越低越好、EMO-SIM 越高越好、WER 越低越好、UTMOS 越高越好，原文称自身在后三项最优而在 DD 上以可忽略差距居第二。其中 WER 相对此前最优的 InstructDub 下降明显，UTMOS 更高表明听感更自然，EMO-SIM 最优表明较好保留视频传达的情感基调。缺少人工听测是重要代价，语音自然度仅由 UTMOS 等神经代理给出，未报告 MOS 或成对比较及听众规模。

### 块排列消融：相加、交错与延迟的任务依赖

消融 isolation 的前提是除词元摆放外其余相同。原文称所有联合生成变体在相同数据与相同超参数下训练，仅改变自回归序列中的位置策略。音频驱动变体则只用说话人视频数据训练而不含语音合成语料，并用自身联合模型生成的语音作为驱动音频，以保证跨设置的公平比较。指标中 WER 越低越好，UTMOS 越高越好，FID 与 FVD 越低越好，同步 C 越高越好，D 越低越好。

| AR Position Design | WER↓ | UTMOS↑ | FID↓ | FVD↓ | C↑ | D↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Add (Ours) | 0.055 | 3.458 | 24.32 | 246.39 | 6.330 | 8.505 |
| Interleaved (A-V) | 0.057 | 3.472 | 24.18 | 249.71 | 6.287 | 8.552 |
| Interleaved (V-A) | 0.064 | 3.391 | 28.73 | 312.48 | 4.631 | 11.184 |
| Delay-1 | 0.142 | 3.146 | 27.95 | 298.63 | 5.784 | 9.027 |
| Delay-3 | 0.298 | 3.018 | 32.47 | 371.25 | 5.193 | 9.582 |
| Delay-1 (Audio-Driven) | – | – | 26.14 | 268.35 | 5.608 | 9.217 |
| Delay-3 (Audio-Driven) | – | – | 25.31 | 254.72 | 6.373 | 8.441 |

该表逐行核对后显示相加设计的综合优势与例外并存。Add 方法的 WER 为 0.055，UTMOS 为 3.458，FID 为 24.32，FVD 为 246.39，C 为 6.330，D 为 8.505。音频优先交错的 WER 为 0.057，UTMOS 为 3.472，FID 为 24.18，FVD 为 249.71，C 为 6.287，D 为 8.552，两者在各列互有胜负而无一方全面占优，但交错使序列长度加倍并固定音频先于视频的因果顺序，从而无法执行反向的配音任务。视频优先交错的 WER 为 0.064，UTMOS 为 3.391，FID 为 28.73，FVD 为 312.48，C 为 4.631，D 为 11.184，视频保真度与同步明显下降。

延迟设计的结论随任务反转，这是本节的关键对照。联合生成下 Delay-1 的 WER 为 0.142，FVD 为 298.63，Delay-3 的 WER 为 0.298，FVD 为 371.25，延迟越大退化越大，约 0.5 s 的 3 块延迟使字错误率接近翻倍。音频驱动下趋势相反，Delay-1 音频驱动的 FVD 为 268.35，C 为 5.608，D 为 9.217，Delay-3 音频驱动的 FVD 为 254.72，C 为 6.373，D 为 8.441，更大的延迟反而在保真度与同步上全面占优。值得注意的极值是 Delay-3 音频驱动的 C 为 6.373，D 为 8.441，同步两项均优于联合 Add 的 C 为 6.330，D 为 8.505，说明条件音频充分时更丰富的音频上下文有助于逐块渲染。

原文据此得出任务依赖的选型建议。文本驱动的联合生成必须同时规划两种模态，逐元素相加的位置对齐是合适选择。条件音频已知时则可借鉴级联结构，让视频分支观察更多前文音频后再渲染。消融未隔离的因素是音频驱动变体缺少大规模语音语料，同一增量不宜重复归因于位置本身，缺失的对照包括更细粒度的延迟步数与不同语种下的分别统计。

### 连续潜变量误差、表征上限与可复现边界

原文明确承认两个主要局限。第一，自回归主干工作在连续潜变量空间而非离散词元空间，每一步预测误差更容易沿长序列传播与累积，长语句会逐渐退化。这种退化与分工有关，共享主干负责高层语义与时序规划，两个扩散头负责低层渲染，一旦隐状态偏离，后续帧只能在偏离的上下文上继续展开。第二，视频保真度受 LIA-X 运动自编码器容量上限约束，采用更具表达力的视觉表示有望在未来进一步提升输出质量。

运动表示的取舍解释了上限来源。原文比较过 20 维正交运动空间在接近正面视角下重建尚可，但面部偏离正面后保真度明显下降，难以覆盖训练数据中的多样朝向与自然头动。另一路线用隐式三维关键点加表情形变与位姿平移构成每一帧 265 维表示，目标空间过大而难以可靠预测。所用编码器在训练中保持冻结，每一帧输出 40 维向量并按通道归一化，推理时反归一化后结合身份图像渲染，因此解码能力直接决定画面上限。

数据与范围边界同样需要如实说明。约 1,000,000 段配对音视频已带来较强性能，但原文预期继续扩大数据仍会增益，当前结果不应视为数据饱和。主张范围被刻意收窄到说话人头部合成，其中音频与面部运动可用紧凑且帧对齐的一维潜变量表示，高层规划足以实现同步，低层耦合并非必要。

原文明确不主张该结论迁移到通用场景级音视频生成，因为后者声画事件时间关系松散且视频多为稠密时空体素，需要独立证据。换言之，帧对齐一维序列使联合语义规划足以保证唇音同步，而场景级内容关联更松散、表征更稠密，同一分层是否成立尚待验证。复现与外推须限定在说话人头部、帧对齐表示与短片段验证之内。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入波形为 24 kHz 单声道，音频与视频潜变量均为 25 Hz 纯时间序列，音频每帧 32 维连续向量，视频每帧 40 维运动码，块大小 \(P=4\) 帧，历史上下文窗口为 4 帧，输出视频为 25 Hz，FPS＞25 即为超实时。
- **训练与评测数据**：联合任务约 1M 说话人音视频片段及对齐文本，语音合成任务使用 Emilia 数据集，每批一半联合样本一半语音样本，评测为中文 200 个视频与英文 200 个视频，配音评测使用 Chem 数据集。
- **算力与训练耗时**：推理速度在单张 NVIDIA H20 GPU 上以 5 s 片段测得，训练使用 bfloat16 混合精度与 AdamW 共 200,000 步，原文未披露训练硬件型号与数量。
- **核心超参数与配置**：学习率 1×10−4，前 3% 步骤线性热身，全局批大小 256，视频损失权重 λ＝8，停止损失权重 α＝1，块大小 \(P=4\)，欧拉求解器 10 步，温度 t＝0.7，CFG＝2.0，停止阈值大于 0.5，主干由 Qwen3-0.6B 初始化。
- **推理速度与部署开销**：联合生成为 1B 参数与 24 FPS，音频驱动时为 0.8B 参数与 30 FPS，首个块经单步自回归即可输出，对比方法需数分钟计算每秒输出。
- **开源产物与协议状态**：论文给出示例页面、代码仓库与训练数据三个网址，训练数据与代码及示例的公开与可达情况尚无法确认。
- **附录与补充材料要点**：附录 A 说明冻结 LIA-X 提取 40 维运动码并做逐维归一化，附录 B 说明 WhisperX-VAE 以四级卷积实现 960 倍压缩并融合 Whisper 语义特征，连续瓶颈为 32 维，另有重建对比与表征选型讨论。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：中文 CER0.148 低于 UniAVGen 的 0.265，英文 WER0.055 远低于 LTX-2 的 0.257，FVD 与 Sync-C 多列领先且跨中英双语验证。

- 核心优势：单张 H20 上 5s 片段以 1B 参数达 24 FPS，远超 UniAVGen7.1B 的 0.32 FPS，因果逐块输出支持流式。

- 核心优势：共享自回归骨干做高层规划加双扩散头分开渲染，同为 25 Hz 隐序列逐元素相加实现单模型三任务无需改结构。

- 主要短板：中文 UTMOS2.136 低于 UniAVGen 的 2.197 且中文 FID17.63 高于 15.30，英文 UTMOS 亦落后，全篇无人工 MOS 仅用代理指标，主客观一致性无法核对。

- 主要短板：训练过滤阈值、WhisperX-VAE 数据规模、CFG 丢弃概率与停阈等于 0.5 的处理均未说明，复现细节存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
