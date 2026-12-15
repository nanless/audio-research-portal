---
title: "LAVA: Layered Audio-Visual Anti-tampering Watermarking for Robust Deepfake Detection and Localization"
date: 2026-12-14
draft: false
description: "针对同步可靠性假设在压缩与失步下失效的问题，LAVA 以先对齐再门控再融合再校准的分层流程组织双水印证据，在 LAV-DF 上达到 AP = 0.999 与 JPEG 下 IoU = 0.955，代价是依赖 Oracle 偏移选择上限与时间稀疏篡改假设。"
tags: ["模型融合", "信号处理", "伪造片段定位", "音频水印"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "分层音视频水印如何实现鲁棒篡改检测与定位"
paper_digest_original_title: "LAVA: Layered Audio-Visual Anti-tampering Watermarking for Robust Deepfake Detection and Localization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836262"
paper_digest_workbench_source_sha256: "eae681d4e1090d1377d0197d00e66cfd82ed57427b9dd4f740a2e97d931b55b5"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836262"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.23957v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "伪造片段定位"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对同步可靠性假设在压缩与失步下失效的问题，LAVA 以先对齐再门控再融合再校准的分层流程组织双水印证据，在 LAV-DF 上达到 AP = 0.999 与 JPEG 下 IoU = 0.955，代价是依赖 Oracle 偏移选择上限与时间稀疏篡改假设。"
paper_digest_reader_sections: [{"heading":"短视频分发为何让音视频水印同时失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分层四步流程与双分支完整证据链","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可靠性门控、偏移搜索与置信度加权融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨数据集检测、定位精度与时空示例","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间鲁棒性、外部对照与保真细节","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"稀疏假设、Oracle 上限与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia"],"name":"Bokang Zeng"},{"affiliations":["School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia"],"name":"Zheng Gao"},{"affiliations":["School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia"],"name":"Xiaoyu Li"},{"affiliations":["School of Information and Communication Technology, Griffith University, Brisbane, Australia"],"name":"Xiaoyan Feng"},{"affiliations":["School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia"],"name":"Jiaojiao Jiang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"44961c13c91994b75f301a65eb61e9aca319ee0b9baf443ae611860411dad0a5","url":"/audio-research-portal/client/papers/2026-12-14/conference-1eaf43cf6028b1016600084f/citation.bib"},"citation.json":{"sha256":"ff8015b38bcdc643c249b8a486d24a5c96a366dddd29419aab90bc7de023f043","url":"/audio-research-portal/client/papers/2026-12-14/conference-1eaf43cf6028b1016600084f/citation.json"},"citation.ris":{"sha256":"0d40d81c3391ca96f33386246ac49f52e8ff83d0ca9152cc6229937a5b0f80be","url":"/audio-research-portal/client/papers/2026-12-14/conference-1eaf43cf6028b1016600084f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d6fe8f99522ee5b3e84a7e52d290d01551676f32625c254bbc32da0ce1077528","url":"/audio-research-portal/client/papers/2026-12-14/conference-1eaf43cf6028b1016600084f/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836262"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836262"
paper_digest_conference_doi: "10.1145/3767308.3836262"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836262"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.23957v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "09054cf9d8f73e7f623aafa7c640fe7bb81b8c6015496b87b0cc28a4a56fa59e"
paper_digest_api_reader_plan_sha256: "1d9ada17756d13aa5b1e3d5bc48dbcde328faaf118fe3efa26bf14c65c4f744f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8630ca73c0b3241d96b4599a187aa7bd9320b22761a1edbda449fd7dc811fd35"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0026c5e72ab3d052a132676f6b68dc33adc7a6a587a682ef607466cc4175debd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "660a4fc21b3eccedc0c2bf42d0f781a643c97d7093454f64f5feed75da134804"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "321498258c2cc281e9607936bf72062ec6f72831b084b1b6cbf9f7de973d51e0"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"task","id":"task.watermarking","label":"音频水印"}]
paper_digest_primary_method: "模型融合"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 分层音视频水印如何实现鲁棒篡改检测与定位

> 英文题目：*LAVA: Layered Audio-Visual Anti-tampering Watermarking for Robust Deepfake Detection and Localization*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836262`
> DOI：`10.1145/3767308.3836262`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836262) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23957v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)；[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Bokang Zeng：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Zheng Gao：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Xiaoyu Li：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Xiaoyan Feng：School of Information and Communication Technology, Griffith University, Brisbane, Australia
- Jiaojiao Jiang：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia

## 📌 核心摘要

**问题与瓶颈：** 短视频深伪检测不仅要判断视频是否被篡改，还要定位篡改在何时与何处发生，输入为已嵌入水印的视频，包含视觉轨 \(V\) 与音频轨 \(A\)，输出为逐帧篡改概率与视觉可靠时的像素级篡改图。现有主动水印路线多将音频与视觉证据独立建模或做简单分数平均，隐含同步可靠性假设，即两路完整性信号在同一时刻同样可靠。实际分发中视频轨常经 H.264 有损重编码而音频轨经 AAC 或 MP3 转码，容器重封装还会引入亚秒级偏移与轻微变速，两路水印呈现互补的非对称失效，视觉全局坍缩时音频仍可用，音频拉伸失配时视觉仍有效，固定平均因此在压缩与失配下误判或漏检。

**核心思路与方法架构：** 与最接近的朴素平均基线相比，LAVA 保留独立的半脆弱视觉与音频水印，半脆弱指在良性压缩下存活而对局部篡改敏感，仅把推理重构为分层处理，先恢复对齐，再判断通道失效，最后做局部融合与概率校准。沿一条样本看，1 秒视频对应 \(T = f\) 帧与 \(N = f_{s}\) 个音频采样点，具体 \(f\) 与 \(f_{s}\) 原文未给出数值，视觉检测器输出像素图 \(M_{t}\) 并平均为帧分 \(s^{(v)}_{t}\)，音频检测器输出逐采样存在向量并取补集平均为 \(s^{(a)}_{t}\)。系统先用可观测时长比估计拉伸因子 \(\hat{\alpha}\)，当 \(|\hat{\alpha} - 1| > 0.01\) 时做线性插值重采样，恰好相等时不校正，再用全视频视觉均值 \(\bar{s}^{(v)}\) 与无量纲阈值 \(\tau = 0.1\) 比较，大于时置 \(g = 1\) 并屏蔽视觉与空间图，等于时视为可靠，随后在偏移候选集内做置信度加权融合，窗口 \(W = 3\) 的局部方差归一化为置信度，最后用温度 \(T^{*}\) 缩放对数几率得到校准概率，后处理除 \(T^{*}\) 外无可学习参数，原文报告合计开销小于 55 ms，门控与偏移搜索需整段视频，据流程推断属离线推理。

**关键实验与核心代价：** 在 LAV-DF 的 JPEG 压缩下帧级 AP 上，LAVA 为 0.999，视觉单分支为 0.453。在 FakeAVCeleb 的 JPEG 视频级 AUC 上，LAVA 为 0.810，视觉单分支为 0.565。在 LAV-DF 的 +0.5 s 音画偏移下帧级 AP 上，LAVA 为 1.000，朴素融合为 0.818。在 LAV-DF 的 +0.5 s 偏移叠加 JPEG 与 32 k MP3 联合退化下 AP 上，LAVA 为 0.982，朴素融合为 0.398。消融显示仅加偏移搜索而不加门控时 JPEG 的 AP 从 0.999 变为 0.895，IoU 从 0.924 变为 0.801，加入门控后恢复为 0.999 与 0.924，完整管线在干净集达到 IoU 0.952 与 ECE 0.001，在 JPEG 下达到 IoU 0.955。代价方面，在 VoxCeleb2 的 JPEG 帧级 AP 上，音频单分支为 0.780，LAVA 为 0.773，反而更低，在 JPEG 叠加 0.95× 拉伸时 LAVA 仅为 0.504，朴素融合为 0.284，双通道同时退化仍大幅下跌，水印保真仅用 PSNR 39.2 dB、SSIM 0.999、SNR 25.3 dB 与 FPR 0.000 衡量，未做人工主观听测。

**适用边界与深读导览：** 上述结论仅在篡改时间稀疏、至少一模态水印可用且偏移落在 -1.0 s 至 +1.0 s 预设 bank 内时成立，原文明确当多数帧被篡改时全视频视觉均值门控无法区分篡改与压缩，此时置 \(g = 1\) 并放弃像素级定位只保留帧概率。双通道同时退化、重压缩下空间碎片化与细粒度归因均显著退化，FakeAVCeleb 归因在 JPEG 下从 1.000 跌至 0.500，偏移评测采用测试标签选优属 Oracle / 理论上限，部署可用的无监督互相关与更强压缩之外的平台失真均未实测。深读可沿拉伸可逆近似、均值门控失效阈值、局部方差置信度与温度校准的分工，核查增益来源与上限水分及代价权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 短视频分发为何让音视频水印同时失效

短视频场景把检测目标从整段真假二分推向何时篡改与何处篡改。平台侧的压缩、转码与重封装会同时改变信号保真度与时间对应关系，换脸、唇形同步与声音克隆生成的伪造在重压缩后仍具迷惑性。此时仅回答是否伪造不足以支撑审核与取证，需要逐帧篡改概率与像素级空间图的联合证据。

被动取证依赖生成过程残留的统计痕迹，例如人脸边界、频域异常、时间不连贯或跨模态不一致。随着生成质量提升与压缩抹平细节，这类痕迹逐渐减弱。主动水印在分发前嵌入可验证信号，检索时检查完整性，路径更为可控。鲁棒水印耐压缩但对局部篡改不敏感，脆弱或半脆弱水印对篡改敏感却可能在良性失真下崩溃，深伪检测需要两者兼顾。

#### 同步假设失效与非对称退化

现有主动认证多为单模态，视觉方法如 WAM 、EditGuard 、OmniGuard 与 VideoSeal 侧重图像或视频水印恢复，音频方法如 AudioSeal 与 WavMark 侧重波形级检测，各自在其模态内有效，却常把两路证据独立建模或仅做简单分数平均。这种做法暗含同步可靠性假设，即两路在同一时刻提供稳定可比的完整性信号。实际分发中视频轨可能经 H.264 有损重编码，音频轨可能转码为 AAC 或 MP3 ，容器重封装引入亚秒级偏移，语速微调进一步破坏对应关系。

强压缩可使视觉水印全局坍缩而音频水印可用，时间拉伸则相反，失效模式不对称且与真实篡改的结构不同。论文把根本原因归纳为被忽视的同步可靠性假设，并提出互补的鲁棒性不对称观察，即每种部署失真通常只严重损伤一路，另一路仍具信息量。因此多模态水印检测不应是对两路恒可靠通道求平均，而应是对随时间与失真类型变化的异质完整性信号做分层推理。

#### 分层推理的问题重构

总体原则是先恢复对齐，再判定通道级失效，最后做局部融合与概率校准。时间拉伸先被校正以恢复音画对应，全局视觉均值用于判断视觉通道是否整体失效，可用时做逐帧置信度加权融合，最后经温度定标得到可解释的篡改概率。空间图仅在视觉通道可靠时输出，视觉全局失效时被抑制，从而在压缩与失步下保留一致可靠的定位证据。

两路检测器按统一接口输出完整性分数，视觉侧先给出像素级篡改图并经空间平均得到帧分数，音频侧先给出逐采样点存在向量并经补集转换得到篡改极性，两路构成随时间变化的异质序列。时间校正利用音频时长与视频时长的比值估计拉伸因子，偏离超过容差才触发线性插值重采样，全局门控以视觉均值与阈值比较判定是否整体坍缩，逐帧加权以局部方差度量稳定性，温度定标以单一标量最小化期望校准误差而不改变排序。

四层按先对齐后判失效再融合校准的顺序衔接，原因在于未恢复时间对应时融合会错位，未剔除全局失效时局部加权会被污染，未校准时分数无法读作概率。输出为逐帧校准篡改概率与视觉可靠时的像素级篡改图，视觉全局失效时仅保留时间检测而不输出空间图，流程中可选的 VideoSeal 版权分支仅为辅助来源通道而未参与评测。

评测围绕三个互补基准展开，LAV-DF 覆盖换脸、声音转换与联合音画操纵并带帧级时间标注，FakeAVCeleb 覆盖四类操纵并带视频级标签，VoxCeleb2 构建 200 个真实视频的受控基准并加入 0.65 s 异步音画篡改与 5 种视觉攻击。失真设置包含干净条件、JPEG q = 23 加 MP3 128 k ，以及 H.264 CRF 23 与 H.264 CRF 28 加 MP3 128 k ，用以模拟由弱到强的平台式压缩。水印响应的存活模式还可直接读出攻击类型，优势并非仅来自增加模态，而是来自对失效模式的显式建模。

### 分层四步流程与双分支完整证据链

LAVA 在分发前向视觉与音频嵌入两路独立半脆弱水印，推理时只要求检测器给出统一接口。视觉检测器对第 \(t\) 帧输出像素级篡改图 \(M_t\) 并经空间平均得到帧分数 \(s^{(v)}_t\)，音频检测器输出逐采样点存在向量经按帧音频索引集合 \(C_t\) 平均并取补得到篡改极性分数 \(s^{(a)}_t\)。分数越高表示水印缺失越可能篡改，序列长度均为 \(T\)。取 1 秒输入为例，若帧率为 \(f\) 则视觉为 \(f\) 帧，若采样率为 \(f_s\) 则音频为 \(f_s\) 个采样点，但原文未披露 \(f\)、\(f_s\)、图像高宽与特征维度，此处仅保留符号对应关系。

下图将七个面板按从左到右的证据流向组织，阅读时可对照输入片段、水印嵌入前后对比、双分支检测器、时间证据曲线、校正与门控、定位输出与校准的衔接关系，特别注意可选版权分支是否参与实验以及融合分数的去向。

[![原论文 Figure 1：Overview of the LAVA pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/57e3146d5bbc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/57e3146d5bbc/figure-1.png)

*论文图 1：分层音视频防篡改水印总体流程：双分支完整性水印嵌入后经时间恢复、可靠性门控、异步感知融合与校准输出篡改概率与空间图（原论文 Figure 1）。*

该图自左向右依次为输入视频与音频、水印嵌入与篡改模拟、跨模态完整性信号、证据对齐、异步感知融合、定位输出与分数校准。视觉支路从像素级篡改图汇出帧分数，音频支路先做速度或拉伸校正再给出块级分数，两路时间曲线在中间面板按时间轴展开。右侧融合块包含伸缩校正、偏移搜索与单视频可靠性门控，最右端同时给出时间定位曲线、空间证据与经温度定标的可信判决。图中可选 VideoSeal 版权分支在正文明确说明为辅助来源通道，实验未使用。

形式化输出为逐帧校准篡改概率 \(p_t\) 与受门控抑制的空间图 \((1-g) \cdot M_t\)，其中 \(g \in \{0,1\}\) 为单视频视觉通道失效指示。当 \(g = 1\) 时视觉全局不可信，空间图置零并放弃空间定位，当 \(g = 0\) 时保留空间图。校准要求满足 \(P(y_t = 1 \mid p_t = p) \approx p\)，即分数 0.7 应接近 70% 篡改可能，而非未经校准的原始融合分。

### 可靠性门控、偏移搜索与置信度加权融合

两路检测器分处互补域，视觉工作在压缩敏感频带，音频工作在波形时域。LAVA 不假设其内部结构，只依赖帧分数序列。记加水印视频为视觉轨与音频轨的组合，视觉检测器输出像素级篡改图 \(M_{t}\) 并经空间平均得到 \(s^{(v)}_{t}\) ，音频检测器输出逐采样水印存在向量并经帧内平均取反得到 \(s^{(a)}_{t}\) ，两者均在 \([0,1]\) 内取值且越大表示越可能被篡改。音频帧对齐指标集由帧率 \(f\) 与采样率 \(f_{s}\) 决定，式中取反用于把水印存在转换为篡改极性。

部署失真在分数层建模为 3 类一阶近似，拉伸将音频分数映射为 \(s^{(a)}_{\lfloor \alpha t \rfloor}\) 而视觉不变，有损压缩使视觉分数趋向 1 而音频不变，容器偏移使音频分数平移 \(\lfloor \delta f \rceil\) 帧。实际可多失真共存，单失真通常对一路损伤更重。生存模式本身揭示攻击类型，视觉升高而音频偏低对应换脸，相反对应声音克隆，双高对应联合伪造，无需额外分类器即可读出类型线索。

#### 可靠性门控与偏移搜索

时间拉伸先于融合被校正，拉伸因子估计为音频时长与视频时长之比，当 \(|\hat{\alpha}-1|\gt 0.01\) 时触发线性插值重采样恢复，否则视为已对齐而不动作。该阈值比较符与相等时的不动作需要保留，0.01 为无量纲相对偏差。重采样算子近似满足自逆性质，用于消除拉伸引入的帧间错位，避免后续偏移搜索在错误时间尺度上比对。

单视频可靠性门控处理灾难性坍缩，强压缩下视觉分数在所有帧一致偏高，失去区分力，而真实篡改具有时间稀疏性。全局视觉均值因此可作为通道失效代理，当 \(\bar{s}^{(v)}\gt \tau\) 且 \(\tau=0.1\) 时判定 \(g=1\) 并在整段视频抑制视觉证据与空间图，否则 \(g=0\) 。该设计针对局部篡改区间，若多数帧被篡改则均值检验无法区分篡改与压缩，这是原文明确指出的边界。

偏移对齐在候选集合 \(O=\{-1.0,-0.75,\cdots,+1.0\}\) s 内搜索，以帧级检测指标 \(J\) 取最大者为最优偏移 \(\delta^{*}\) ，并列时取绝对值最小者。当前评测为 Oracle / 理论上限选择，即使用测试集标签确立对齐感知的性能上限，部署时可用无监督互相关替代。评测以平均精度实例化 \(J\) ，库外偏移仍可获得部分增益，但上限性质不变。

#### 置信度加权与温度定标

逐帧置信度来自半窗 \(W=3\) 内局部方差，因分数取值于 \([0,1]\) 故方差上界为 1/4 ，置信度经归一化使完全稳定为 1 而最大不稳定为 0 ，两路按置信度加权得到融合分，双置信度为零时退化为等权平均。门控统一输出在 \(g=1\) 时直接取对齐后音频分，否则取加权融合分，从而先解决全局失效再处理局部不稳定。证据在真伪段内分段平滑，突发局部起伏更可能表示检测不稳定而非语义变化。

融合分本身未经校准，需经温度定标将对数几率 \(\ell_{t}\) 除以单一正标量 \(T^{*}\) 再过 Sigmoid 得到 \(p_{t}\) 。\(T^{*}\) 在 \([10^{-2},10]\) 内 300 个对数间隔候选上以期望校准误差最小为目标经网格搜索确定，分箱数 \(B=10\) 为等宽分箱。选择期望校准误差而非负对数似然，是因为前者直接度量预测置信度与观测准确率之差，且该变换保序故不改变平均精度。

四阶段顺序执行且除 \(T^{*}\) 外无可学习参数，组合开销小于 55 ms ，\(T^{*}\) 在与测试集不相交的留出验证集上调优。输出为逐帧校准篡改概率 \(p_{t}\) 与视觉可靠时的像素级图 \(M_{t}\) ，视觉全局失效时不再输出空间图。流程中不存在可学习对齐权重与检索合并，不存在按样本合并与宏平均混淆，阈值与分箱均按原文保留。

### 跨数据集检测、定位精度与时空示例

评测协议围绕公平性展开，主基准为 LAV-DF 500 组帧级标注，辅以 FakeAVCeleb 2,000 个视频的视频级标签与 VoxCeleb2 200 个真实视频合成 0.65 s 异步篡改。失真含干净条件与 JPEG q = 23 加 MP3 128 k，LAV-DF 追加 H.264 CRF 23 与 CRF 28 加 MP3 128 k 以模拟渐强平台压缩。指标方向为 AP 向上、AUC 向上、时间交并比向上、期望校准误差向下，另以 PSNR、SSIM 向上与误报率向下衡量保真。内部对照含纯视觉、纯音频与等权平均的朴素融合，偏移库采用 Oracle 选择给出上限，温度在独立验证集上调优。

#### 跨数据集检测与定位

下表为三数据集在干净与 JPEG 压缩下的完整对照，LAV-DF 与 VoxCeleb2 报告帧级 AP，FakeAVCeleb 报告视频级 AUC，VoxCeleb2 为 5 种攻击类型在 0.65 s 异步篡改下的平均，阅读时需区分帧级与视频级口径。

| Method | LAV-DF (AP) Clean | LAV-DF (AP) JPEG | LAV-DF (IoU) Clean | LAV-DF (IoU) JPEG | FakeAVCeleb (AUC) Clean | FakeAVCeleb (AUC) JPEG | VoxCeleb2 (AP) Clean | VoxCeleb2 (AP) JPEG |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Visual-only | 1.000 | 0.453 | — | — | 0.833 | 0.565 | 0.690 | 0.214 |
| Audio-only | 0.999 | 0.999 | — | — | 0.814 | 0.809 | 0.781 | 0.780 |
| Naïve fusion | 1.000 | 0.999 | 0.950 | 0.750 | 0.958 | 0.792 | 0.953 | 0.724 |
| LAVA (ours) | 1.000 | 0.999 | 0.952 | 0.955 | 1.000 | 0.810 | 0.991 | 0.773 |

该表显示 LAVA 在干净条件下已接近饱和，LAV-DF 上多方法同为 1.000 或 0.999，但在 FakeAVCeleb 上 LAVA 以 AUC = 1.000 领先朴素融合 0.958，在 VoxCeleb2 上以 AP = 0.991 领先朴素融合 0.953。JPEG 下视觉单分支全面坍缩，LAV-DF 从 1.000 跌至 0.453，FakeAVCeleb 从 0.833 跌至 0.565，VoxCeleb2 从 0.690 跌至 0.214，而 LAVA 在 LAV-DF 保持 AP = 0.999，在 FakeAVCeleb 保持 AUC = 0.810，在 LAV-DF 定位交并比达 0.955，相对朴素融合 JPEG 交并比 0.750 提升 0.205。例外是 VoxCeleb2 JPEG 下纯音频以 AP = 0.780 略高于 LAVA 的 0.773，说明当证据已集中于音频时跨模态增益有限。

#### 时空示例

下图为 LAV-DF 代表性示例的时空行为，上两排为随时间展开的人脸热图叠加与真值，下两排为视觉、音频与融合分数随时间变化的曲线，真值篡改区间以浅色底纹标出，可对照边界跃变与空间集中程度。

[![原论文 Figure 2：Spatiotemporal detection on LAV-DF.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/57e3146d5bbc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/57e3146d5bbc/figure-2.png)

*论文图 2：代表性示例的时空检测行为：上两排为随时间变化的热图叠加与真值，中下两排为视觉、音频与融合分数轨迹（原论文 Figure 2）。*

该图上排叠加框以绿色边框表示真实帧、红色边框与红色填充表示篡改帧，篡改响应集中于嘴部而非整脸扩散，下排真值行给出对应位置的矩形标注。第三排双曲线子图中蓝色视觉曲线与绿色音频曲线在真实段长期贴近 0 分，进入约 4.2 s 至 5.7 s 的底纹区间后跃升至 0.8 至 1.0，其中绿色音频曲线峰值略高于蓝色视觉曲线。第四排紫色融合曲线子图在同一区间内保持约 0.9 的平稳高位，区间外回落至 0 附近，与浅色真值区间边界紧密对齐，真实帧未见明显虚警凸起。

### 时间鲁棒性、外部对照与保真细节

分层设计的增益并非来自单一对齐，文本消融显示仅加偏移库而无可靠性控制时干净性能不变，但 JPEG 下 AP 从 0.999 跌至 0.895，交并比从 0.924 跌至 0.801，说明受损视觉证据会误导偏移搜索。加入门控后 JPEG 恢复至 AP = 0.999 与交并比 0.924，在 H.264 CRF 23 与 CRF 28 下交并比从 0.873 与 0.800 升至 0.981 与 0.981，期望校准误差从 0.419 与 0.420 降至 0.004 与 0.004。补齐置信度加权与校准后干净交并比与误差达 0.952 与 0.001，JPEG 交并比达 0.955 且各压缩下误差不大于 0.003，分工为对齐恢复时间一致性、门控处理通道失效、完整流程提升定位与校准。

#### 时间偏移与拉伸校正

下表为 LAV-DF 500 组样本上的时间鲁棒性，上半为不同秒级偏移下的朴素融合与 LAVA 的 AP 及增量，下半为不同拉伸因子下原始与校正后 AP 及恢复率。库内指预设偏移库覆盖的正负 1.0 s 范围，库外超出该范围，拉伸校正采用线性插值重采样恢复音频与视频对齐，阅读时需注意库内与库外条件的划分。

| Offset | (a) A/V Offset Stress In bank | (a) A/V Offset Stress Naïve | (a) A/V Offset Stress LAVA | Δ |
| --- | --- | --- | --- | --- |
| +0.0 s | ✓ | 1.000 | 1.000 | +0.000 |
| +0.5 s | ✓ | 0.818 | 1.000 | +0.182 |
| +1.0 s | ✓ | 0.640 | 1.000 | +0.360 |
| +2.0 s | ✗ | 0.779 | 0.912 | +0.133 |
| +3.0 s | ✗ | 0.903 | 0.961 | +0.058 |
| (b) Audio Stretch Correction |  |  |  |  |
| Factor |  | Raw | Corrected | Recovery |
| 0.90× |  | 0.132 | 0.998 | 99.9% |
| 0.95× |  | 0.131 | 0.999 | 100.0% |
| 1.05× |  | 0.148 | 0.999 | 100.0% |
| 1.10× |  | 0.903 | 0.999 | 99.4% |

该表显示库内偏移加 0.0 s、加 0.5 s 与加 1.0 s 下 LAVA 均恢复 AP = 1.000，而朴素融合在加 0.5 s 跌至 0.818，在加 1.0 s 跌至 0.640，对应增量为加 0.182 与加 0.360。库外加 2.0 s 从 0.779 提升至 0.912，库外加 3.0 s 从 0.903 提升至 0.961，说明超出名义搜索范围仍有益。拉伸部分原始 AP 在 0.90 倍、0.95 倍与 1.05 倍下仅为 0.132、0.131 与 0.148，经线性重采样校正后恢复至 0.998 至 0.999，对应恢复率 99.9% 至 100.0%，即使原始已达 0.903 的 1.10 倍仍进一步升至 0.999。

#### 外部水印与被动对照

下表为 LAV-DF 干净条件下与外部方法的帧级 AP 对照，主动水印均先嵌入再按真值区间构造含篡改复合，被动检测器为 FaceForensics++ c23 预训练后零样本跨数据集评测。比较时需区分半脆弱水印、神经音频水印与学习型检测器的类型差异，也需区分主动嵌入与零样本迁移的训练来源差异，避免把跨数据集性能直接等同于同分布性能。

| Method | Type | Modality | AP |
| --- | --- | --- | --- |
| Active watermark |  |  |  |
| EditGuard [34] | Semi-fragile WM | Visual | 0.549 |
| WavMark [4] | Neural audio WM | Audio | 0.354 |
| Visual-only (WAM) | Semi-fragile WM | Visual | 1.000 |
| Audio-only (AudioSeal) | Semi-fragile WM | Audio | 0.999 |
| Passive detector (zero-shot, FF++ →LAV-DF) |  |  |  |
| XceptionNet [22] | Learned | Visual | 0.039 |
| EfficientNet-B4 [28] | Learned | Visual | 0.050 |
| LAVA (ours) | Multi-modal WM | A + V | 1.000 |

该表显示外部主动方法中 EditGuard 以 AP = 0.549 最好，但显著低于 LAVA 的 1.000，且逐组 AP 为 0.602 加减 0.356，部分组低于 10%，说明其半脆弱设计未可靠迁移至嘴部伪造。WavMark 在音频篡改上为 AP = 0.354，XceptionNet 与 EfficientNet-B4 仅为 0.039 与 0.050，表明常规低层取证痕迹已被高度真实伪造抑制。LAVA 内部视觉单分支与音频单分支分别达 1.000 与 0.999，融合后保持 1.000，差距来自可靠性门控与时间对齐的跨模态设计而非单一更强水印。

#### 空间定位、归因与水印保真

下表汇总空间定位、跨模态归因、被动线索对照与水印保真四个维度的关键数值，均来自原文连续表述的逐字证据。其中定位区分干净与 JPEG 压缩及形态学闭运算前后，归因区分数据集与压缩条件，被动对照统一为帧级 AP，水印保真保留分贝单位与误报率。阅读时需按维度切换指标含义，不把不同子块的交并比、准确率与 AP 直接相比。

| 评估维度 | 条件与方法 | 结果 |
| --- | --- | --- |
| 空间定位 | 干净条件视觉检测 | 交并比 = 0.963，F1 = 0.981 |
| 空间定位 | JPEG 压缩下形态学闭运算前后 | 交并比从 0.132 升至 0.187，F1 从 0.233 升至 0.315 |
| 跨模态归因 | 干净条件 | LAV-DF 准确率 0.995，FakeAVCeleb 准确率 1.000 |
| 跨模态归因 | JPEG 压缩条件 | FakeAVCeleb 准确率 0.500 |
| 被动线索对照 | LAV-DF 50 组帧级检测 | 帧一致性 AP 0.042，频率分析 AP 0.090，像素统计 AP 0.152，LAVA AP = 0.999 |
| 水印保真 | VoxCeleb2 200 视频视觉分支 | PSNR = 39.2 dB，SSIM = 0.999 |
| 水印保真 | VoxCeleb2 音频分支 | SNR = 25.3 dB |
| 水印保真 | 双模态误报行为 | 误报率 0.000 |

该表表明空间定位在干净条件下交并比达 0.963，而 JPEG 压缩主要造成几何碎裂而非证据消失，因此闭运算可将交并比从 0.132 提升至 0.187，F1 从 0.233 提升至 0.315。归因在干净条件下达 0.995 与 1.000，无需额外分类器即可区分篡改类型，但在 FakeAVCeleb 压缩条件下回落至 0.500，说明细粒度判断更依赖视觉通道。被动线索仅为 0.042 至 0.152，远低于 LAVA 的 0.999，而水印保持视觉 PSNR = 39.2 dB 与音频 SNR = 25.3 dB 且误报率为 0.000，表明附加功能并未以感知质量或虚警为代价。

### 稀疏假设、Oracle 上限与复现前提

当前设计依赖时间稀疏篡改假设，门控以全局均值区分压缩导致的均匀升高与局部篡改导致的稀疏升高。若多数帧被篡改，该检验将失效，这是原文在门控小节明确保留的边界。同时偏移选择在评测中为 Oracle / 理论上限，即用测试集标签最大化帧级平均精度以确立上限，实际部署需替换为无监督互相关，其性能可能低于表中库内偏移的 1.000 与库外加 2.0 s 的 0.912 。

#### 稀疏假设与 Oracle 上限

库内偏移的恢复能力已经得到验证，加 0.5 s 时朴素融合为 0.818 而 LAVA 恢复至 1.000 ，加 1.0 s 时朴素融合为 0.640 而 LAVA 恢复至 1.000 。库外偏移仍有增益，加 2.0 s 从 0.779 升至 0.912 ，加 3.0 s 从 0.903 升至 0.961 ，说明偏移感知融合在名义搜索范围之外仍有益处，但不应把上限数值直接当作部署性能。拉伸校正的恢复率同样以受控条件给出，0.90 倍、0.95 倍与 1.05 倍下原始音频分数分别仅为 0.132 、0.131 与 0.148 ，校正后恢复至 0.998 至 0.999 。

#### 联合退化与工程复现要点

联合退化揭示双通道同时受损的代价，在加 0.5 s 偏移下 JPEG 加 MP3 32 k 从朴素融合 0.398 升至 LAVA 0.982 ，JPEG 加干净从 0.456 升至 0.989 ，干净加 MP3 32 k 从 0.842 升至 1.000 ，但 JPEG 加 0.95 倍拉伸仍仅从 0.284 升至 0.504 。VoxCeleb2 5 种视觉攻击下干净融合平均精度为 0.962 至 1.000 ，JPEG 下为 0.760 至 0.788 ，说明单模态严重退化可被补偿，双模态同时退化则显著下滑。空间定位仅在门控判定视觉可靠时有意义，重压缩下应以时间检测与音频证据为主。

分工上偏移恢复时间一致性，门控处理通道失效，完整流程带来定位与校准的最终增益。消融显示仅加偏移库而无可靠性控制时 JPEG 平均精度从 0.999 降至 0.895 ，交并比从 0.924 降至 0.801 ，加入门控后分别恢复至 0.999 与 0.924 ，在 H.264 CRF 23 与 CRF 28 下交并比升至 0.981 且期望校准误差降至 0.004 。完整模型在干净与 JPEG 下交并比为 0.952 与 0.955 ，期望校准误差不高于 0.003 ，表明各层缺一不可。

拉伸校正的执行依据可观测的音频时长与视频时长比值，当估计偏离 1 超过容差才触发线性插值重采样，其近似自逆性质保证恢复后时间对应可用。偏移搜索在正负 1.0 s 范围内以 0.25 s 步长枚举候选，并列时取绝对值最小者，评测以测试集标签最大化帧级平均精度确立上限，部署时可替换为无监督互相关。

逐帧加权以分段平滑为依据，真伪段内证据应保持平滑而突变多为检测器不稳定。半窗取 3 帧计算样本方差，上界为 1/4，置信度由归一化方差取补得到，稳定时接近 1 而剧烈抖动时接近 0 ，两路按置信度加权得到融合分数。门控统一输出在视觉失效时直接取偏移后音频分数，否则取加权结果，校准后再输出篡改概率。

工程选型上应区分三件事，温度 \(T^{*}\) 在独立验证集上按期望校准误差调优而非改变排序，阈值 \(\tau=0.1\) 与触发条件 \(|\hat{\alpha}-1|\gt 0.01\) 需原样保留且注意相等时不触发，偏移并列时取绝对值最小者。复现时 LAV-DF 以时间检测、定位与校准为主，FakeAVCeleb 考查视频级泛化，VoxCeleb2 考查受控异步篡改，所给材料未见附录，无法确认可直接运行的代码与数据，未来工作指向学习式对齐、对抗稳健性与来源凭证集成。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露视觉帧率、音频采样率、帧长步长与通道维度；评估涉及 JPEG q = 23、MP3 128 k、H.264 CRF 23 与 CRF 28、偏移搜索范围正负 1.0 s、拉伸因子 0.90 至 1.10；提取后组合开销小于 55 ms，RTF 与前瞻延迟未披露。
- **训练与评测数据**：LAV-DF 500 组含帧级时间标注，FakeAVCeleb 2,000 个视频含视频级标签，VoxCeleb2 200 个真实视频合成 0.65 s 异步音视频篡改并含 5 种视觉攻击；失真含干净、JPEG q = 23 加 MP3 128 k、H.264 CRF 23 与 CRF 28 加 MP3 128 k 及偏移拉伸组合。
- **算力与训练耗时**：原文未披露 GPU、CPU 或 TPU 型号数量与训练耗时；无水印编码器训练阶段，推理硬件与显存占用未披露，仅说明提取后信号处理无可学习参数。
- **核心超参数与配置**：视觉全局均值门限 tau = 0.1 经网格搜索确定，拉伸触发条件为估计偏差绝对值大于 0.01，偏移库为负 1.0 至正 1.0 s 步长 0.25 s，半窗 W = 3，校准分箱 B = 10 等宽，温度在 1e-2 至 10 内 300 个对数间隔候选上以 ECE 最小选择。
- **推理速度与部署开销**：提取后四阶段组合开销小于 55 ms，输出为逐帧校准篡改概率与视觉可靠时像素级篡改图；吞吐、单条时延、RTF 与参数量未披露。
- **开源产物与协议状态**：所给材料未见代码仓库、权重下载、数据发布或演示链接的可用性说明，无法确认是否公开，需以作者后续发布为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LAV-DF JPEG 帧级 AP 达 0.999 大幅超越视觉单分支 0.453，FakeAVCeleb 视频级 AUC 达 0.810 超越视觉单分支 0.565。

- 核心优势：LAV-DF 中 +0.5s 偏移下 AP 达 1.000 超越朴素融合 0.818，叠加 JPEG 与 32k MP3 联合退化下达 0.982 超越 0.398。

- 核心优势：直接消融显示门控将仅加偏移 bank 的退化从 AP0.895 与 IoU0.801 恢复至 0.999 与 0.924，完整管线达 IoU0.955 与 ECE0.001。

- 主要短板：VoxCeleb2 JPEG 帧级 AP 为 0.773 低于音频单分支 0.780，双通道同时退化时仅 0.504，未实现全指标最优。

- 主要短板：偏移最优解用帧级 AP 测试标签选优属 Oracle 理论上限，部署用无监督互相关替代方案完全未实测。

- 主要短板：水印保真仅用 PSNR39.2 dB 与 SNR25.3 dB 等客观指标衡量而未做人工主观听测，且正文 ECE 口径存在 0.002 与 0.003 表述出入。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
