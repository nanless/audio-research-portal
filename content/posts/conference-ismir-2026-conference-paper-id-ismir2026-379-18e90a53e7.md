---
title: "MambaVoice: Lightweight Audiovisual Singing Voice Separation via a Hybrid Mamba-Transformer Model"
date: 2026-12-14
draft: false
description: "针对多人歌声与伴奏交叠下的目标锁定难题，MambaVoice 以带划分音频编码、面部运动门控与先时序后频谱的混合主干实现轻量分离，在标准与压力干扰、跨数据集与听感评测中给出收益与代价。"
tags: ["多模态学习", "状态空间模型", "音视频声源分离", "音乐源分离"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MambaVoice 轻量视听歌声分离的混合建模路径"
paper_digest_original_title: "MambaVoice: Lightweight Audiovisual Singing Voice Separation via a Hybrid Mamba-Transformer Model"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-379"
paper_digest_workbench_source_sha256: "ef771e892a357006bad0191f13485bb35b2686ca6d2ad92f8f5000bdf21ef7d5"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_379.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Rg_ZcPCVn-ja8dcMHvMV8OL6slxggSgW&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频声源分离"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多人歌声与伴奏交叠下的目标锁定难题，MambaVoice 以带划分音频编码、面部运动门控与先时序后频谱的混合主干实现轻量分离，在标准与压力干扰、跨数据集与听感评测中给出收益与代价。"
paper_digest_reader_sections: [{"heading":"多人歌声交叠时为何难以锁定目标独唱","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流编码、门控融合与混合主干的完整走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"乘法门控如何让视觉调制音频，Mamba 块内部如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"干扰比例课程、数据混合与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"标准干扰、压力干扰、跨域泛化、效率与听感的联合证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"依赖可靠人脸、离线假设与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Adithi Shankar"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Gopika Krishnan"},{"affiliations":["Intelligent Multimodal Vision Analysis Group, Universitat Pompeu Fabra, Barcelona, Spain","Serra Húnter Fellow Programme, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Gloria Haro"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Xavier Serra"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Martín Rocamora"}]
paper_digest_abstract_sha256: "f8ff87e94e32a63622d145ff13edc9668ce5cc97c447b021aea41d175cfb6505"
paper_digest_sidecars: {"citation.bib":{"sha256":"e5c38b43cfd065a697feb6f6dadad2f4a9d064e401c295f6f9d00f3766297ec8","url":"/audio-research-portal/client/papers/2026-12-14/conference-18e90a53e7c8c7a2c56c3bba/citation.bib"},"citation.json":{"sha256":"c15e238b8c388c0deacab1dce20090312f2abbe80f57bada318e24ea4df14bb3","url":"/audio-research-portal/client/papers/2026-12-14/conference-18e90a53e7c8c7a2c56c3bba/citation.json"},"citation.ris":{"sha256":"e29eed071c719f75ef8934d238b609922c794b38bf15033d945d2fbc6e89a9f6","url":"/audio-research-portal/client/papers/2026-12-14/conference-18e90a53e7c8c7a2c56c3bba/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0ee889396f9d47a4cb2e9f64b3ede4e3e488e60dbb62c9493d294de2a7141412","url":"/audio-research-portal/client/papers/2026-12-14/conference-18e90a53e7c8c7a2c56c3bba/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-379"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_379.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Rg_ZcPCVn-ja8dcMHvMV8OL6slxggSgW&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0f4aab96a1da9a635511085c6d58f81f51adfe6515868a3d6f3dffe9b09a6aba"
paper_digest_api_reader_plan_sha256: "8101a971cdbb6b659961c27d395675b862d2710900127c78906042df6b5fbe7e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b982869b416220b8b204e94a5b2ca91249a1aab8ded712f98d9206eb843d1923"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4080a5e50de46427d0f47e2e9f02a634aaf7a508f46fa339ddc90b963615cb6f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c02d16cdead7fa596e710271f5032910513a794a92ff397132f0ac01fc9a8fc1"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f226f38770d76da81b602eb8ea83d55dbd454a07d17771d6a2b77d3430530938"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"task","id":"task.av-source-separation","label":"音视频声源分离"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 MambaVoice 轻量视听歌声分离的混合建模路径

> 英文题目：*MambaVoice: Lightweight Audiovisual Singing Voice Separation via a Hybrid Mamba-Transformer Model*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-379`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_379.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Rg_ZcPCVn-ja8dcMHvMV8OL6slxggSgW&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation)；[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Adithi Shankar：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Gopika Krishnan：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Gloria Haro：Intelligent Multimodal Vision Analysis Group, Universitat Pompeu Fabra, Barcelona, Spain；Serra Húnter Fellow Programme, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 音视频歌声分离的输入是含伴奏与和声的混合波形加目标歌手的面部视频，输出是目标领唱的时域波形。困难在于领唱与伴唱音色相近且谐波密集重叠，纯音频模型易发生目标交换，即在连续重叠中跟错声源。已有 U-Net 类结构感受野固定，难以建模长时音乐依赖，而纯 Transformer 自注意力具有二次复杂度，训练与推理代价高。

**核心思路与方法架构：** 与最接近的 VoViT 基线相比，实质增量是保留完整注意力做全局频谱融合，但把线性复杂度的选择性状态空间模型放在前面做时序前端，并换用音乐先验的频带划分编码与视觉乘性门控融合。音频路将 256 个频点的复频谱按 (0,4)、(4,12)、(12,28)、(28,52)、(52,84)、(84,128)、(128,192)、(192,256) 划为 K = 8 个非均匀子带，经一维卷积与线性投影压缩为 8 个 128 维频带嵌入，再经跨频带多头自注意力拼接为 T × 512 音频表示。另一路将 68 点二维人脸关键点经时空图卷积网络得到视觉嵌入并投影至相同维度，经可学习矩阵与 Sigmoid 生成取值在 [0,1] 的门控掩码，与音频表示逐元素相乘后送入 2 层 Mamba 加 2 层 Transformer 的混合主干，最后由 1 × 1 卷积估计复数比值掩码并与混合频谱相乘，经逆短时傅里叶变换重建波形。训练目标为时域 L1 损失与多分辨率短时傅里叶变换损失的加权组合，原文未说明两项权重。

**关键实验与核心代价：** 在 Acappella 未见未闻测试集 50% 干扰条件下，M-T-Hybrid 的信号失真比 SDR（越高越好 ↑）为 14.18 dB，高于 VoViT 基线的 13.76 dB，参数量为 16.2M，低于 VoViT 的 39.0M；但在信号干扰比 SIR（越高越好 ↑）上 M-T-Hybrid 为 20.17 dB，低于 VoViT 的 21.84 dB。在同一 Acappella 划分 100% 干扰压力测试 N = 1500 中，M-T-Hybrid 的 SDR 为 11.11 dB，低于按原文 50% 课程训练的 VoViT 的 11.82 dB，但高于同为 100% 干扰课程重训的 VoViT 100% 的 8.83 dB。在跨数据集 URSing 50% 干扰 N = 959 中，M-T-Hybrid 平均 SDR 为 5.58 dB，高于 VoViT 的 1.83 dB，中值 SDR 为 10.18 dB，高于 VoViT 的 4.64 dB。主导消融显示频带划分版 M-T-Hybrid 的 14.18 dB 高于均匀卷积 Spec2Vec 版的 10.92 dB，排序上 M-T 的 14.18 dB 高于逆序 T-M 的 12.86 dB。代价方面分离网络前向时间为 3.93 ms，低于 VoViT 的 11.57 ms，原文报告为 2.94 倍加速，但该计时不含人脸关键点提取。人工平均意见分 MOS（越高越好 ↑）听测中 M-T-Hybrid 音质 3.56 分与 VoViT 的 3.53 分相当，隔离度 3.88 分与 VoViT 的 3.82 分相当，作者自述为可比而非超越。

**适用边界与深读导览：** 结论成立依赖于 16 kHz 重采样、固定短时傅里叶变换参数、MUSDB18 与 AudioSet 增强混合以及可靠人脸跟踪前提，未覆盖无可见人脸、跟踪失效或更短分块部署情形，且听测样本过小只能认定音视频系统优于纯音频而不能区分两种音视频模型。值得深读的线索是线性时序压缩在前、全局注意力精修在后的顺序为何在两种数据集与两种干扰比例下同时稳定，以及视觉门控在连续人声重叠中维持身份锚定的具体失效边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多人歌声交叠时为何难以锁定目标独唱

#### 混合场景与身份难题

视听歌声分离的输入是混合音乐波形加目标歌手的面部视频，输出是目标独唱波形。视觉信息说明谁在何时发声，用面部运动为目标身份提供外部锚点。Acappella 中留出的测试划分用于检验泛化，URSing 跨录音环境用于检验跨域稳定性。评测设置两种干扰构成，标准条件仅部分测试混合含竞争人声，压力条件要求每段测试混合都含竞争人声，两类构成对应各自样本量与解读口径。

歌声带有持续旋律线与密集泛音，主唱与和声占据相近频段且音色接近，纯音频系统在重叠或静音后容易跟错对象，出现切向干扰歌手的目标跳变。基于排列不变训练的合唱分离能够分开女高音与女低音等声部，输出通道与主唱身份之间的固定对应依然需要外部参照来维持。视觉运动信号由此进入分离流程，在连续谱重叠段帮助锁定主唱，保持输出通道稳定。

#### 架构取舍与本文解法

卷积 U-Net 结构计算轻量，对乐曲级长时依赖的覆盖范围有限。Transformer 提供全局上下文，自注意力复杂度随序列长度二次增长，长序列显存与计算开销明显上升。分带循环加强了谐波特征提取，循环与全深度注意力在长序列上依然构成瓶颈。低秩近似与稀疏散列能够节省计算，对复杂混合所需的密集频谱建模也有折损。论文保留完整注意力用于关键频谱精炼，以线性复杂度的选择性状态空间承担时序跟踪，形成互补。

音频编码从 256 个频率分箱出发，按对数谐波结构切分为 8 个非均匀子带，区间依次为 0 至 4、4 至 12、12 至 28、28 至 52、52 至 84、84 至 128、128 至 192 与 192 至 256。低频段保留基频与主要谐波的精细结构，高频段以较宽划分换取时间分辨率。每个子带经过核长为 3 的一维卷积、非线性激活与自适应平均池化，再经线性投影与归一化映射到 128 维隐空间，将 256 个分箱压缩为 8 个带嵌入。全局带间层加入可学习位置嵌入，并跨带施加多头自注意力，使基频与远端高次谐波建立关联，形成上下文相关的稠密输入。

视觉分支沿用 68 点二维面部界标与时空图卷积，对面部关键点动态建模并输出运动特征，作为目标身份的行为签名。融合时先将视觉嵌入投影到与音频表示相同的维度，音频表示为时间帧数乘 512 的矩阵，视觉投影经可学习权重与偏置生成取值在 0 到 1 之间的门控掩膜。两者逐元素相乘实现相乘门控，视觉信号相当于可学习的掩膜，只放大与目标发声手势相关的音频片段，抑制背景人声与无关声源。

混合特征进入由选择性状态空间与注意力交叠的主干，线性复杂度的选择性扫描承担长时序蒸馏与压缩，完整注意力负责全局频谱精炼。固定深度与参数预算下，先扫描后注意的顺序在两类干扰构成与两个数据集上均优于相反排序，说明选择性层更适合作为时序前端，而非对已注意特征的二次精修。精炼后的隐表示经 \(1 \times 1\) 卷积估计复数比率掩膜，与混合频谱逐点相乘后经逆短时傅里叶变换恢复目标波形，保留相位相关的复数结构。

### 双流编码、门控融合与混合主干的完整走向

系统可按五环理解。音频流将波形变为复数频谱并做分带编码，视觉流将面部关键点变为运动嵌入，2 流在调制门汇合，混合主干先做时序蒸馏再做频谱精炼，最后由复数掩码头与混合频谱相乘并逆变换回波形。信号规格按原文取 16 kHz 采样，变换窗长 512，跳长 160，频点数 \(F\) 为 256。

下图从左向右展示上述走向，左侧为频谱与目标面部界标，中间为分带模块与运动编码的汇合，右侧为两块 Mamba 加两块 Transformer 与掩码估计的串接，初学者可先看清分支在何处分开、在何处汇合，图中文字较多时可对照下段逐块阅读。

[![原论文 Figure 1：Architecture of the proposed Mamba-Transformer (M-T) hybrid model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2d96d6cd0c91/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2d96d6cd0c91/figure-1.png)

*论文图 1：视听分离整体架构，从频谱与面部关键点到调制门、混合主干与复数掩码重建的完整走向（原论文 Figure 1）。*

该图左侧音频输入经短时傅里叶变换得到 \(F\) 与 \(T\) 维频谱，下方多层线性投影对应 8 个子带，上方目标面部界标经 ST-GCN 得到 \(Z_{vis}\)。图中标注 \(Z_{vis} \in \mathbb{R}^{T \times 256}\)，\(Z_{audio} \in \mathbb{R}^{T \times 512}\)，\(Z_{fused} \in \mathbb{R}^{T \times 256}\)，正文 3.3 节写音频为 \(T \times 512\) 且门控为 \(T \times 512\)，阅读时以正文门控维度为参照，图示用于看清汇合位置。右侧掩码 \(M \in \mathbb{C}^{F \times T}\) 与混合频谱相乘后经逆变换得到分离目标。

以 1 秒输入贯穿一次张量流有助于建立直觉。1 秒对应 16,000 个采样，按窗长 512 与跳长 160 计算约得到 97 帧，居中补边时约为 100 帧，此处帧数统一记为 \(T\)。256 个频点按对数思想切为 8 个非均匀子带，低频 0 至 28 划分细致以保留基频与主要谐波，高频 28 至 256 划分加宽以偏重时间分辨率。每带经核长 3 的一维卷积、SiLU、自适应平均池化与线性投影归一化到 \(D\) 为 128，8 个带嵌入再经跨带注意力得到音频表示。

分带模块的核心价值在于建模基频与远端高次谐波的跨带关联。全局带交互层加入可学习位置嵌入并在带间做多头自注意力，分散在不同子带的谐波结构由此互相印证。视觉侧用 68 个二维面部界标的时空图卷积提取运动特征，作为行为签名锚定目标身份。两类表示维度存在差异时先经线性层对齐，再进入门控融合与混合主干。

### 乘法门控如何让视觉调制音频，Mamba 块内部如何分工

融合采用乘法门控完成自上而下的选择性加权。视觉嵌入先投影到音频维度，再经可学习矩阵 \(W_{g}\) 与偏置 \(b_{g}\) 加 Sigmoid 得到取值在 0 至 1 的门控 \(G\)，融合为逐元素乘积 \(Z_{fused} = Z_{audio} \odot G\)。运动信息此时充当软判决掩码，放大与目标手势相关的音频段，压制背景歌手与其他声源。相加或拼接属于被动并置，相乘则让视觉信号直接调制音频表征。

下图拆开混合主干中的单个 Mamba 块，顶部为输入投影，中间分为左右两路，底部经拼接回到输出投影，阅读时重点观察左右两路在选择性扫描环节的差异，下段将逐路说明卷积与激活的配置。

[![原论文 Figure 2：Mamba block. The SSM branch applies depthwise conv and SiLU followed by selective scan; the skip…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2d96d6cd0c91/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2d96d6cd0c91/figure-2.png)

*论文图 2：单个 Mamba 块的双分支结构，选择性扫描分支与跳过分支的拆分汇合过程（原论文 Figure 2）。*

该块顶部输入投影后分为选择性状态空间分支与跳过分支。左侧分支依次为一维深度卷积、SiLU 与选择性扫描，右侧跳过分支仅为一维深度卷积加 SiLU，扫描环节只出现在左侧。两路输出拼接后再经前馈与投影送往 Transformer 做全局频谱精炼。两路深度卷积均能利用未来帧上下文，属于离线分离中的双向建模。

时序建模的直觉是逐帧更新隐状态并以步长控制记忆。记 \(t\) 帧输入为 \(x_{t}\)，隐状态为 \(h_{t}\)，扫描按线性动力系统跨帧传播，再经输出投影与跳连得到 \(y_{t}\)。离散矩阵由连续矩阵经逐帧步长 \(\Delta_{t}\) 离散化得到，步长可学习即具选择性，复杂度为 \(O(L)\)。放在前面的 Mamba 先稳定并压缩长序列，后面的注意力再做高分辨率融合。固定 4 层时，先 Mamba 后注意力的 M-T 持续优于反置的 T-M，时序前端加频谱混合器的顺序得到验证。

后端为复数掩码估计与重建。精炼表示经 \(1\times1\) 卷积估计复数比掩码 \(M = M_{R} + i M_{I}\)，目标频谱为 \(\hat{S}_{target} = M \cdot X_{mix}\) 的复数逐元素乘积，再经逆短时傅里叶变换恢复时域歌声。训练用时域绝对误差与多分辨率频谱损失加权，兼顾瞬态包络与谐波精细结构，训练目标指向波形重建保真，推理计时则指向前向分离开销。

### 干扰比例课程、数据混合与优化配置

#### 数据构成与干扰课程

训练数据以 Acappella 的独唱视听轨道为主，每帧用轻量姿态估计提取 68 点二维面部界标。为模拟真实音乐环境，目标人声与 MUSDB18 训练集器乐茎及 AudioSet 人声样混合。评测采用留出的测试划分，伴奏取自 MUSDB18 测试集，人声样取自训练阶段之外的 AudioSet 子集，跨数据集泛化采用含上半身视频与伴奏内和声的 URSing，其中 \(N\) 表示受评样本总数，压力测试与跨域测试分别给出明确样本量。

训练与评测的干扰比例分开理解。训练时干扰歌手出现比例指每批混合中有多大比例混入第二位歌手，评测时干扰比例指测试混合中有多大比例含竞争人声。既往主基线训练多用 50% 混合含干扰，本文主模型改用 100% 混合必含干扰以适应连续重叠。为公平起见，另重训同为 100% 课程的 VoViT，记为 VoViT 100%，其余采样率、变换参数、划分与增强流程保持一致。评测分两种条件，标准条件仅部分混合含干扰，压力条件则每段混合必含竞争人声，两类条件分开解读。

#### 优化设置与受控对照

优化在单张 NVIDIA RTX 4090 GPU 上进行，批大小为 4，优化器为 AdamW，学习率为 \(2\times10^{-4}\)，前 5 轮线性预热以稳定图卷积与混合层，随后余弦退火。若验证集失真比连续 10 轮保持平稳，学习率减半。全部音频重采样至 16 kHz，频谱窗长为 512 点，跳长为 160 点。损失为时域绝对误差与多分辨率频谱损失的加权组合，分别照顾瞬态包络与谐波精细结构，训练目标是波形重建保真，推理方向则是前向分离计时。

为控制变量，所有结构消融固定为 4 层深度，比较纯选择性扫描、纯自注意力以及先时序后注意与相反排序的两种混合，还比较均匀卷积的 Spec2Vec 编码与仅音频变体，以分离频带划分与多模态锚定的各自贡献。多因素同变时只做整体归因，更换编码或改变顺序时同时核对参数量与干扰课程的对应关系。推理计时为分离网络前向通过，在 4 秒输入下于 1500 个样本上取平均，界标提取作为独立预处理另行运行，部署时还需累计输入块与跟踪人脸。

### 标准干扰、压力干扰、跨域泛化、效率与听感的联合证据

评测协议先讲清公平性。采样率、变换参数、数据划分与增强流程在各模型间一致，有意区分的训练条件是干扰歌手课程。指标中 SDR 数值越大越好，SIR 数值越大越好，单位均为 dB。100% 干扰测试样本量 \(N\) 为 1,500，URSing 跨域测试样本量 \(N\) 为 959。听感为人工平均意见分 MOS，1 至 5 分越大越好，本文采用人工评分。

#### 标准干扰下的参数效率

下表为 Acappella 测试集在 50% 干扰下的分离性能与参数量，列含模型、参数量、SDR ↑ 与 SIR ↑，可对照轻量混合结构与大注意力基线的取舍。

| Model | Params (M) | SDR ↑ | SIR ↑ |
| --- | --- | --- | --- |
| Audio-Only |  |  |  |
| HT Demucs [12] | 18.9 | 6.07 | 10.07 |
| Audio-Only | 14.8 | 2.35 | 6.13 |
| Audio-Visual |  |  |  |
| VoViT [3] | 39.0 | 13.76 | 21.84 |
| VoViT 100% | 39.0 | 11.32 | 16.58 |
| Pure Mamba | 15.2 | 8.96 | 16.46 |
| Pure Transformer | 17.2 | 12.38 | 18.80 |
| T-M-Hybrid (Spec2Vec) | 30.7 | 11.41 | 17.62 |
| M-T-Hybrid (Spec2Vec) | 30.7 | 10.92 | 16.79 |
| T-M-Hybrid | 16.2 | 12.86 | 19.62 |
| M-T-Hybrid | 16.2 | 14.18 | 20.17 |

该表关键对照是 M-T-Hybrid 与 VoViT。M-T-Hybrid 参数量为 16.2 M 时 SDR ↑ 为 14.18 dB，SIR ↑ 为 20.17 dB，VoViT 参数量为 39.0 M 时 SDR ↑ 为 13.76 dB，SIR ↑ 为 21.84 dB。同一表中 VoViT 100% 的 SDR ↑ 为 11.32 dB，SIR ↑ 为 16.58 dB，纯 Transformer 的 SDR ↑ 为 12.38 dB，SIR ↑ 为 18.80 dB，纯 Mamba 的 SDR ↑ 为 8.96 dB，SIR ↑ 为 16.46 dB。反置的 T-M-Hybrid 的 SDR ↑ 为 12.86 dB，SIR ↑ 为 19.62 dB，低于同参数的 M-T 顺序。换用均匀卷积的 Spec2Vec 时 M-T-Hybrid 的 SDR ↑ 为 10.92 dB，SIR ↑ 为 16.79 dB，低于分带版本。SIR 列中 VoViT 保持领先，SDR 与 SIR 分开阅读。

#### 连续重叠压力与跨录音环境

下表为同一 Acappella 测试集在 100% 干扰下的压力测试，每条测试都含竞争人声，列为模型、SDR ↑ 与 SIR ↑，样本量 \(N\) 为 1,500。

| Model | SDR ↑ | SIR ↑ |
| --- | --- | --- |
| Audio-Only |  |  |
| HT Demucs [12] | −0.01 | 4.92 |
| Audio-Only | 0.64 | 1.42 |
| Audio-Visual |  |  |
| VoViT [3] | 11.82 | 19.37 |
| VoViT 100% | 8.83 | 13.69 |
| Pure Mamba | 7.35 | 13.66 |
| Pure Transformer | 9.66 | 15.62 |
| T-M-Hybrid (Spec2Vec) | 9.74 | 10.47 |
| M-T-Hybrid (Spec2Vec) | 8.93 | 9.92 |
| T-M-Hybrid | 9.91 | 16.22 |
| M-T-Hybrid | 11.11 | 17.14 |

该表显示纯音频路线在连续重叠下数值明显回落。HT Demucs 的 SDR ↑ 为 −0.01 dB，SIR ↑ 为 4.92 dB，仅音频变体的 SDR ↑ 为 0.64 dB，SIR ↑ 为 1.42 dB，原文将此与目标跳变联系起来，视觉锚点在视听模型中发挥稳定身份的作用。视听模型中 VoViT 的 SDR ↑ 为 11.82 dB，SIR ↑ 为 19.37 dB，M-T-Hybrid 的 SDR ↑ 为 11.11 dB，SIR ↑ 为 17.14 dB，VoViT 100% 的 SDR ↑ 为 8.83 dB，SIR ↑ 为 13.69 dB。同一表中纯 Transformer 的 SDR ↑ 为 9.66 dB，T-M-Hybrid 的 SDR ↑ 为 9.91 dB，均低于 M-T 顺序。压力下 M-T 略低于标准 VoViT，高于同课程的 VoViT 100%，高干扰课程对不同结构的影响存在差异。

跨数据集证据来自 URSing 的文字报告。该集伴奏自带和声，频谱重叠与身份歧义更重。M-T-Hybrid 的平均 SDR 为 5.58 dB，中值 SDR 为 10.18 dB，VoViT 的平均 SDR 为 1.83 dB。平均值把每条样本的分贝数直接平均，对极低失败样本敏感，中值取排序中间值更能反映典型样本，二者差距大说明存在长尾失败。原文称混合序列的干扰抑制值保持稳定，跨表判断以展示内容为依据，此处聚焦两模型在该集上的联合差异。

#### 分离网络耗时与人工听感

下表为分离网络前向通过时间对比，输入为 4 秒音频，在 1,500 条样本上平均，单位为 ms，界标提取作为独立预处理另行计时。

| Model | Network inference time (ms) |
| --- | --- |
| VoViT [3] | 11.57 |
| Pure Transformer | 5.01 |
| Pure Mamba | 4.22 |
| M-T-Hybrid (Spec2Vec) | 9.92 |
| T-M-Hybrid (Spec2Vec) | 10.00 |
| T-M-Hybrid | 3.95 |
| M-T-Hybrid | 3.93 |

该表显示 M-T-Hybrid 为 3.93 ms，T-M-Hybrid 为 3.95 ms，纯 Mamba 为 4.22 ms，纯 Transformer 为 5.01 ms，VoViT 为 11.57 ms，M-T-Hybrid 的 Spec2Vec 版本为 9.92 ms，T-M-Hybrid 的 Spec2Vec 版本为 10.00 ms。原文报告相对 VoViT 为 2.94 倍加速，混合结构快于两种纯结构，解释为 Mamba 先压缩序列再交由注意力精炼，缓解了深层循环开销与全深度二次复杂度。此为网络耗时，部署时的完整链路还包括块累积与人脸跟踪。

下表为人工听感平均意见分，含人声质量与人声分离度，范围为 1 至 5 分越大越好，由 15 位听众对 5 段随机 4 秒片段评分。

| Model | Vocal Quality | Vocal Isolation |
| --- | --- | --- |
| HT Demucs [12] | 2.25 | 1.3 |
| Audio-Only | 2.69 | 1.83 |
| VoViT [3] | 3.53 | 3.82 |
| M-T-Hybrid | 3.56 | 3.88 |

该表显示 M-T-Hybrid 的人声质量为 3.56 分，人声分离度为 3.88 分，VoViT 的人声质量为 3.53 分，人声分离度为 3.82 分，仅音频变体的人声质量为 2.69 分，人声分离度为 1.83 分，HT Demucs 的人声质量为 2.25 分，人声分离度为 1.30 分。原文指出样本量小，两视听模型的置信区间重叠，两者视为相当，更稳健的发现是视听与纯音频之间的差距。确认视听优势仍需更大规模与正式检验。

### 依赖可靠人脸、离线假设与复现前提

#### 适用边界与失效模式

视觉线索成立的前提是目标面部在画面中持续可见，且 68 点二维界标能够稳定提取。当出现遮挡、明显侧脸、多人同框或上半身视频跟踪丢失时，用于调制音频表征的门控权重可能偏向无关帧，反而保留伴唱或乐器残留。原文把界标提取放在分离网络之外的独立预处理阶段，计时也不计入该部分，因此端到端部署时的误差会同时来自视觉前端与分离主干，不能只看分离网络本身的耗时数字，视觉缺失时的回退行为原文也没有给出可验证的结论。

时序处理方式决定了当前结论只适用于离线分离。主干同时含有非因果深度卷积与全局注意力，需要看到较完整的时间上下文才能完成谱融合，原文没有验证短块流式输入、前瞻延迟与完整链路延迟。分离网络前向通过时间以 4 秒输入平均得到 M-T-Hybrid 为 3.93 ms，VoViT 为 11.57 ms，但这只是分离网络本身的计时，不含输入块累积与面部界标提取跟踪耗时，也不能直接换算成可实时部署的结论，短块输入与不可靠人脸跟踪仍是明确留待后续验证的方向。

#### 跨条件比较的稳健性与例外

成对比较须放在同一划分与同一指标下理解。在 Acappella 未见未闻划分 50% 干扰条件下，M-T-Hybrid 的源失真比为 14.18 dB，VoViT 为 13.76 dB，两者参数量分别为 16.2 M 与 39.0 M，结论只是参数更少时表现可比，不能引申为所有干扰强度下全面领先。主 M-T-Hybrid 与主 VoViT 的训练课程并不相同，前者每次混合都含干扰人声，后者仅半数混合含干扰人声，两处差异同时存在时不作单项归因，直接跨课程比较会混入课程红利。

切换到 100% 干扰压力测试时，同一划分下 M-T-Hybrid 为 11.11 dB，VoViT 为 11.82 dB，同课程重训的 VoViT 100% 为 8.83 dB，方向与 50% 条件下并不相同。纯音频对照在该压力下明显塌缩，HT Demucs 的源失真比接近零附近，纯音频变体同样明显下降，典型解释是缺少视觉锚点时连续谱重叠段容易跟错目标。视听模型仍能保持分离，说明视觉门控在身份保持上有新增作用，但该判断只在连续重叠构成下成立，不宜外推为音频方法普遍无效。

跨数据集表现更能暴露长尾问题。在 URSing 50% 干扰条件下，评测样本数为 959，M-T-Hybrid 的平均源失真比为 5.58 dB，中值为 10.18 dB，VoViT 的平均值为 1.83 dB，中值为 4.64 dB。平均值与中值差距较大，说明少数困难样本明显拉低均值，和声极密、伴唱藏在伴奏中且与主唱高度重叠或录音风格差异大的片段仍可能失败。训练阶段优化的是时域与多分辨率谱损失的加权组合，推理阶段则是用复数掩蔽相乘再经逆变换重建波形，两者方向不同，因此训练更稳不等于每条跨域样本在推理时都稳定，结论应保留为整体更稳健。

编码器对照也须限定条件，同一 M-T 主干下乐理分带版本为 14.18 dB，均匀卷积的 Spec2Vec 版本为 10.92 dB，差距只说明该主干下非均匀分带有利，不能脱离主干与干扰条件泛化为所有系统都成立。排序对照同样如此，固定 4 层深度下先时序后注意的 M-T 在两类数据集与两类干扰下都更稳，而先注意后时序的 T-M 则相对偏弱，该次序效应不能脱离固定深度与固定参数预算去谈。未验证范围还包括更长上下文训练、更深跨模态融合、其他音乐传统与视听说分离，和声极密时不能保证每条都稳。

#### 听感范围与复现说明

听感结论的适用范围很窄。在 1 至 5 分制的听感平均意见分 MOS 下，M-T-Hybrid 的人声质量为 3.56 分，人声分离度为 3.88 分，VoViT 对应为 3.53 分与 3.82 分，纯音频变体与 HT Demucs 的分离度仅为 1.83 分与 1.30 分。视听与纯音频之间的差距较稳健，而 M-T-Hybrid 与 VoViT 之间的小差距在仅 15 人与 5 个 4 秒片段试听下无法分辨，原文也明确写出置信区间重叠、应视为可比而非一方更好。没有个体方差与正式显著性检验之前，不应把该小差距写成逐项胜出，确认视听优势仍需更大规模与正式检验。

复现时须区分训练课程与评测条件，同课程重训的 VoViT 100% 才是更对齐的参照，避免把不同课程的基线直接对比。论文正文给出了实现链接，尚无法确认当前是否可以公开获取，也不确认权重与数据能否直接下载运行。有条件试听时可对照大参数量对照与纯音频变体，重点听连续重叠段主唱身份是否保持稳定。所给材料未见附录，缺失细节不做猜补，建议在同一划分与同一指标下核对双方模型名与数值后再下结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz，短时傅里叶变换窗长为 512 点，跳长为 160 点，频点数 \(F = 256\)，子带数 \(K = 8\)，潜空间维度 \(D = 128\)，分离网络计时以 4 秒输入平均
- **训练与评测数据**：训练以 Acappella 独唱视听数据为主，目标人声与 MUSDB18 训练集器乐及 AudioSet 人声样混合增强，评测用 Acappella 未见未闻划分与 MUSDB18 测试集伴奏及未参与训练的人声样，跨数据集评测用 URSing
- **算力与训练耗时**：单张 NVIDIA RTX 4090 GPU，批大小为 4，面部界标提取为独立预处理阶段，不计入分离网络计时
- **核心超参数与配置**：优化器为 AdamW，学习率为 \(2\times 10^{-4}\)，前 5 轮线性预热后余弦退火，验证源失真比连续 10 轮不提升则学习率减半，主干固定深度为 4 层，M-T 为 2 层 Mamba 加 2 层 Transformer
- **推理速度与部署开销**：分离网络前向通过时间为 M-T-Hybrid 3.93 ms，VoViT 为 11.57 ms，原文报告为 2.94 倍加速，模型参数量为 M-T-Hybrid 16.2 M，VoViT 39.0 M，原文结论称减少 58% 参数
- **开源产物与协议状态**：论文正文给出了实现链接，尚无法确认当前是否可以公开获取，权重与数据下载状态原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Acappella50% 条件下 M-T-Hybrid 以 16.2M 参数取得 SDR14.18 dB 高于 VoViT39.0M 的 13.76 dB，兼具显著参数效率优势。

- 核心优势：跨数据集 URSing 平均 SDR5.58 dB 与中值 10.18 dB 均大幅高于 VoViT 的 1.83 dB 与 4.64 dB，显示域偏移下身份保持能力。

- 核心优势：同参数 16.2M 下 M-T 排序 14.18 dB 高于逆序 T-M12.86 dB，且分离网络前向 3.93 ms 低于 VoViT11.57 ms，支持时序前端压缩设计。

- 主要短板：SIR20.17 dB 低于 VoViT21.84 dB 且 100% 压力 SDR11.11 dB 低于标准 VoViT11.82 dB，MOS 仅 15 人各评 5 条区间重叠视为可比，50% 表未报 N 且频带消融混杂参数量。

- 主要短板：3.93 ms 计时明确不含 AlphaPose 人脸关键点提取与输入累积，不是端到端时延，未覆盖无可见人脸与跟踪失效部署情形。

- 主要短板：训练目标为 L1 与多分辨率 STFT 加权组合但两项权重未说明，ST-GCN 是否冻结或联合更新未说明，训练总轮数等关键配置缺失较多。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
