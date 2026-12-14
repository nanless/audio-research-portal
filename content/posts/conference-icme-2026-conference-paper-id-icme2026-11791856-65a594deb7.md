---
title: "GAANet: Global-guided Asymmetric Attention Network for Audio-Visual Speech Separation"
date: 2026-12-14
draft: false
description: "针对对称融合忽略速率差异与全局语义的问题，GAANet 用非对称层级与时间维为一的全局令牌实现跨尺度引导，在 LRS2 上达到 16.5 dB 提升且仅用 3.3M 参数，代价是依赖完整唇部视频且缺少流式与主观验证。"
tags: ["注意力机制", "多模态学习", "音视频语音分离"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全局引导与非对称融合如何改善音视语音分离"
paper_digest_original_title: "GAANet: Global-guided Asymmetric Attention Network for Audio-Visual Speech Separation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791856"
paper_digest_workbench_source_sha256: "e34813eec8b0fcd8f0dc1c0fdf1131b463461060a2eb995abd2640c3def595fe"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791856"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2610.02752v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频语音分离"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对对称融合忽略速率差异与全局语义的问题，GAANet 用非对称层级与时间维为一的全局令牌实现跨尺度引导，在 LRS2 上达到 16.5 dB 提升且仅用 3.3M 参数，代价是依赖完整唇部视频且缺少流式与主观验证。"
paper_digest_reader_sections: [{"heading":"对称下采样与局部对应为何限制音视分离","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从混合音频与唇部画面到目标波形的端到端流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"非对称层级构建与全局令牌调制细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据划分、优化目标与超参数设置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果、消融增益与频谱定性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"迭代次数与多尺度深度的配置权衡","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China"],"name":"Zhiyuan Zhang"},{"affiliations":["School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China"],"name":"Jingyuan Xu"},{"affiliations":["School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China"],"name":"Yiming Tang"},{"affiliations":["School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China"],"name":"Liu Liu"},{"affiliations":["School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China"],"name":"Dan Guo"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"5f6bfc056f4de1cbf0e6e6d1acab780fffc28df16a991d4c7a403670c37f7a95","url":"/audio-research-portal/client/papers/2026-12-14/conference-65a594deb78e5c62fa11d28e/citation.bib"},"citation.json":{"sha256":"b7fd55e54454f172398691c6f5afb22e55144e72120cbad2272e45e8eb349bcd","url":"/audio-research-portal/client/papers/2026-12-14/conference-65a594deb78e5c62fa11d28e/citation.json"},"citation.ris":{"sha256":"ca7cf4f48653323d8f33d35a96b1adac74aba001089909d4c9d90f2c2ad24129","url":"/audio-research-portal/client/papers/2026-12-14/conference-65a594deb78e5c62fa11d28e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3285d9362ae5fdf351e9ba9f0a8a0d17981bcda850baa263d32b8a8936ea6c96","url":"/audio-research-portal/client/papers/2026-12-14/conference-65a594deb78e5c62fa11d28e/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791856"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791856"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791856"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791856"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2610.02752v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d9eed58c60e52e738fabebc837eb39173dd67d761ab51a0b01e15e0437cf568c"
paper_digest_api_reader_plan_sha256: "91429ff7256d1dacc72c4e2cb666cd1c5187ae8febb959c7231a03530315c4fc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fe876cada58e63593484409ed18d862f44779d39ba64042dde2b5ed43fc8373e"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "efba8b6475d531ba509fb2001ebbb9f6ed034865fe8c426688a25f92de2fc2fe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "56ad8cf258bf4443807b5c134f9a4aeec3cee913f05245d7e403b1e9f6d94ef3"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d1bc7c508bd81f70f91ca65fc2f860cd848fe65ed24159121c3ad3f417b787e4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-speech-separation","label":"音视频语音分离"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "1e86f66808f77d6cd53f83558e6f592a7f802794077e201808217c7565e6eee7"
paper_digest_publication_view_derivation_sha256: "99cbb1d915d89f830c10274b02ef6875326ca38f704eaee954d191eb8b97ed26"
paper_digest_publication_view_article_sha256: "fdb95c5335210971e2568014add9398661b7c9c97e7b0383abd6d880e3f96fb4"
---

# 📄 全局引导与非对称融合如何改善音视语音分离

> 英文题目：*GAANet: Global-guided Asymmetric Attention Network for Audio-Visual Speech Separation*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791856`
> DOI：`10.1109/icme66108.2026.11791856`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791856) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2610.02752v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation) → [音视频语音分离](/audio-research-portal/papers/?concept=task.av-speech-separation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zhiyuan Zhang：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Jingyuan Xu：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Yiming Tang：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Liu Liu：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Dan Guo：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China

## 📌 核心摘要

**问题与瓶颈：** 音视频语音分离以混合波形与目标说话人唇部视频为输入，目标是估计干净目标波形。音频采样时间分辨率高且包含快速变化的细粒度模式，视觉唇动演化缓慢且语义相对稳定，两者时间特性天然不对称。主流多尺度方法对双模态做对称时间下采样并在匹配分辨率上融合，没有显式处理这种不对称。同时，仅靠局部时序对应难以刻画贯穿整句的说话人身份、发音模式与目标主导等全局语义，缺少跨尺度的稳定引导。

**核心思路与方法架构：** GAANet 的实质增量是保留视觉时间分辨率而仅对音频构建下采样层级，并以时间维度为 1 的紧凑全局令牌为全尺度提供跨模态语义引导。混合音频与唇部感兴趣区域帧经音频一维卷积编码器与沿用文献 [2] 的视频编码器得到初始表示。音频通路以核长 5 步长 2 的一维卷积加层归一化与 PReLU 逐级下采样形成深度 \(D = 4\) 的层级并累加为累积表示，视觉通路以核长 5 步长 1 的一维卷积保持帧率并扩大感受野后累加为另一累积表示。全局引导注意力先对两者做时间平均池化得到单点描述子，再经核长 3 与核长 5 的轻量卷积门控交叉调制并经三层卷积加全局层归一化的前馈网络生成音频与视觉全局令牌，最后广播回各尺度做门控残差调制。融合后的最细音频特征经 \(N_1 = 4\) 次参数共享的视听融合块迭代，再经 \(N_2 = 12\) 次轻量听觉模块精炼并经 ReLU 生成掩膜，与编码相乘后由转置卷积解码为目标波形，训练以尺度不变信噪比为优化目标。

**关键实验与核心代价：** 在 LRS2 上，GAANet 的尺度不变信噪比提升（SI-SNRi，越高越好 ↑）为 16.5 dB，高于 IIANet 的 16.0 dB 与 AVSepChain 的 15.3 dB；信号失真比提升（SDRi，越高越好 ↑）为 16.64 dB，高于 IIANet 的 16.2 dB 与 AVSepChain 的 15.7 dB。在 VoxCeleb2 上，GAANet 的 SI-SNRi 为 14.0 dB，高于并列的 IIANet 与 AVSepChain 的 13.6 dB，SDRi 为 14.7 dB，高于 IIANet 的 14.3 dB 与 AVSepChain 的 14.2 dB。感知语音质量评估（PESQ，越高越好 ↑）在 LRS2 上为 3.28，高于 AVSepChain 的 3.26 与 IIANet 的 3.23，在 VoxCeleb2 上为 3.15，高于 IIANet 的 3.12，均为客观代理指标，原文未提供人工主观 MOS 听测。消融显示 LRS2 上同时移除两核心组件时为 15.5 dB，仅保留全局引导注意力升至 16.2 dB，仅保留非对称融合为 15.9 dB，两者结合达 16.5 dB。代价上完整模型为 3.3 M 参数量与 19.8 G MACs，将融合迭代 \(N_1\) 从 4 增至 5 时 SI-SNRi 停留在 16.5 dB 而 MACs 增至 20.4 G，将深度 \(D\) 从 4 增至 5 时回落至 16.4 dB 而 MACs 增至 21.0 G。

**适用边界与深读导览：** 结论成立前提是双说话人按 -5 dB 至 5 dB 混合的 2 秒 16 kHz 音频与 88×88 灰度 25 FPS 同步唇部帧，且目标唇部可见，未覆盖缺失视觉、多于两说话人、强混响或实时部署验证。论文提供代码仓库链接但未报告实测延迟与吞吐，轻量结论仅基于参数量与 MACs，不宜直接推断端侧可用性。值得深读的是音频逐级压缩而视觉保持帧率的对齐方式如何与单点全局令牌的交叉门控分工，以解释跨尺度一致性增益与迭代饱和的来源。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/redizzy/GAANet> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 对称下采样与局部对应为何限制音视分离

音视语音分离的目标是从混合波中恢复目标说话人的干净语音，输入为混合音频波形与目标说话人的唇部视频，输出为目标干净波形。在多说话人同时发声或信噪比较低时，唇部运动提供不受声学噪声影响的辅助线索。近年研究表明多尺度建模至关重要，能够整合不同时间尺度的信息，但多数方法在匹配的时间分辨率下做跨模态融合，没有显式处理音频与视频各自的时间特性。

为了看清对称框架的瓶颈与本文非对称思路的差别，请先对照示意图中两条支路的形状变化与汇合位置，注意上方分支音频与视频是否同步收缩到相同长度，下方分支音频是否逐级收缩而视频保持等长，以及全局令牌如何从中间引出并回播到多尺度。阅读时可先确认编码器位置，再比较中间融合块的输入时间分辨率是否一致，为后文理解速率不对称打下基础。

[![原论文 Figure 1：Illustration of 1) Existing multi-scale methods with symmetric fusion framework and 2) our…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/fca9568a16b4/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/fca9568a16b4/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：对称同步压缩与非对称全局引导融合的对照，上方同步下采样，下方仅压缩音频并保持视频分辨率（原论文 Figure 1）。*

示意图上方分支将音频特征与视频特征同步压缩到匹配的时间分辨率后再送入融合块，下方分支仅对音频侧构建多级时间层级而保持视频侧原始时间分辨率，并引入时间维为一的全局令牌同时调制多尺度特征。这种对照直接点出本文的两个主张，音频与视频应在各自最优分辨率提取与交互，时不变语义应跨尺度提供一致引导，而非仅依赖局部逐帧对应。

速率不对称是第一个物理瓶颈，音频特征采样时间分辨率远高于视频，包含快速变化的细粒度模式，视觉唇动演化缓慢且语义相对稳定。对称下采样强行把两侧压缩到相同速率，会丢失视频时间细节或模糊音频细粒度结构，无法让各自在最优分辨率提取与交互，也难以对齐快声学动态与慢视觉运动。

第二个瓶颈是超越局部对应的全局一致性，说话人身份、发音模式与目标占优等关键语义因素在一句话内基本保持不变。仅建模逐帧动态容易受局部干扰摆动，而把每一模态压缩为时间维为一的紧凑全局令牌，可以形成与时间无关的语义描述子，再广播回全部尺度引导模态内细化与模态间融合，保持跨尺度连贯。

### 从混合音频与唇部画面到目标波形的端到端流程

端到端数据流从混合波形 \(S\) 与唇部感兴趣区域帧 \(V\) 出发，目标是估计干净目标波形。混合音频长 2 秒且采样率为 16 kHz，对应 32,000 个采样点，同步唇帧为 88×88 灰度图且帧率为 25 FPS，混合信噪比为 -5 dB 到 5 dB。音频编码器用一维卷积把波形变为帧级嵌入 \(E_a\)，视频编码器沿用已有设计提取唇部时空嵌入 \(E_v\)，两者进入统一的音视融合块。

下面总览展示了编码器、融合块、听觉细化与解码器的连接顺序与重复次数，阅读时请先确认混合音频与唇部画面如何分别进入融合块，融合块内部非对称框架与全局引导注意力的先后关系，以及掩码分支如何与编码相乘后送入解码器重建目标音频。同时注意重复次数标注与逐元素相乘符号的位置，为跟踪张量流做准备。

[![原论文 Figure 2：Overview of GAANet, which consists of an audio encoder, a video encoder, an A-V Fusion Block…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-2.png)

*论文图 2：从混合音频与唇部画面经编码融合细化掩码解码得到目标音频的端到端流程（原论文 Figure 2）。*

总览中混合音频经过音频编码器，唇部画面经过视频编码器后共同进入音视融合块，该块内非对称多尺度框架先构建层级，全局引导注意力再生成全局令牌并回播引导，整体共享参数重复 \(N_1\) 次。随后轻量听觉模块重复 \(N_2\) 次打磨音频表示，再经整流线性单元得到掩码并与编码做逐元素相乘，最后经转置卷积解码重建目标音频，右上回路表示编码参与相乘的路径。

执行路径为前向一次通过的确定性分离，训练时前向计算尺度不变信噪比损失并反向更新，推理时前向编码融合掩码解码直接输出波形。本文无扩散式反向去噪采样，也无检索库与相似度召回，融合专指跨尺度汇合与跨模态调制。默认配置为多尺度深度 \(D\) 为 4，融合重复 \(N_1\) 为 4，听觉细化重复 \(N_2\) 为 12，通道与特征维度原文未披露。

### 非对称层级构建与全局令牌调制细节

非对称多尺度框架为双流分别构建深度为 \(D\) 的层级，音频支路每级用核长为 5 步长为 2 的一维卷积加层归一化与参数化整流线性单元，时间长度逐级减半并经池化对齐到最深尺度求和得到累积表示 \(S_A\)。视频支路为避免下采样丢失时间细节，每级用核长为 5 步长为 1 的一维卷积保持原始时间分辨率不变，仅通过卷积扩大感受野并逐级求和得到 \(S_V\)，两者随后送入融合阶段。

下面的单次迭代结构同时画出左侧音频网络、中间全局引导部分与右侧视频网络，请重点观察两侧下采样与上采样箭头的方向差异，中间池化与门控的交叉连接方式，以及下方广播机制如何把全局令牌同时送到每一尺度做调制，为理解跨尺度一致引导做准备。

[![原论文 Figure 3：Architecture of one iteration of the proposed A-V Fusion Block.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-3.png)

*论文图 3：单次融合迭代中非对称层级累加与全局令牌生成及逐尺度门控调制的连接关系（原论文 Figure 3）。*

左侧音频网络用向下箭头逐级压缩并用加号汇合为 \(S_A\)，右侧视频网络用等长卷积推进并汇合为 \(S_V\)，中间浅绿区域先做时间平均池化得到时间维为一的描述子，再经交叉门控与前馈网络生成 \(G_A\) 与 \(G_V\)。下方黄色区域把这两个令牌广播到全部尺度做门控残差调制，细化后的多尺度音频特征汇聚到最细分辨率并传向下一次迭代，视频侧同样汇聚后传递。

全局引导的直觉是把时变特征压缩为时不变上下文，时间平均池化把 \(S_A\) 与 \(S_V\) 变为单帧通道向量，变量类型为全局描述子而非时序矩阵，结果去向是交叉门控。视觉描述子经核长为 3 的一维卷积加 S 形函数生成门控向量并调制音频描述子，音频描述子经核长为 5 的一维卷积对称调制视觉描述子，再经三层卷积加全局层归一化的前馈网络得到 \(G_A\) 与 \(G_V\)，每一尺度做加门控残差的调制以注入全局语义。

以 1 秒输入为例，16 kHz 对应 16,000 个采样点，经音频编码后帧数记为 \(T_a'\)，4 级音频层级长度依次约为 \(T_a'\)、\(T_a'/2\)、\(T_a'/4\) 与 \(T_a'/8\)，视频 1 秒对应 25 帧并在 4 级中全程保持 25 帧。通道数 \(N_a\)、\(N_v\) 与各级通道原文未披露，池化算子把中间尺度对齐到最深尺度，调制后最细分辨率特征作为下一次迭代输入，掩码分支最终与编码相乘后解码。

### 数据划分、优化目标与超参数设置

#### 数据条件与两路分工

数据沿用已有研究的 LRS2 与 VoxCeleb2 标准划分，每段音频长 2 秒且采样率为 16 kHz，2 位说话人随机混合且信噪比为 -5 dB 到 5 dB，同步唇帧为 88×88 灰度图且帧率为 25 FPS。混合流程固定时长、采样率与信噪比区间，公平比较的前提是所有方法处于相同时长与混合条件下，划分细节沿用已有研究而未重新设计。

执行顺序为混合波形 \(S\) 与唇部帧 \(V\) 经音频编码器与视频编码器得到 \(E_a\) 与 \(E_v\)，层级深度 \(D\) 为 4，再经共享参数的视听融合块迭代 \(N_1\) 为 4 次，听觉模块继续展开 \(N_2\) 为 12 次，经 ReLU 得到掩码 \(M\) 后由转置卷积重建目标波形。音频侧以核长为 5 步长为 2 的卷积加层归一化与 PReLU 构建时间层级，视频侧以核长为 5 步长为 1 的卷积保持时间分辨率，两者分工明确。

前端分工上，音频编码器以一维卷积将混合波形转为帧级嵌入，视频编码器沿用已有研究的唇部时空嵌入做法，两者输出分别进入视听融合块。融合块以共享参数重复迭代并逐步增强跨模态对齐，听觉模块再对融合后的音频表征做轻量精炼并经非线性得到掩码，最后以转置卷积重建目标波形，推理为单程前向而无反向采样。

#### 非对称汇聚与全局引导

非对称设计的起因是两路时间特性不同，音频采样时间分辨率更高且含有快变细粒度模式，视觉唇动变化较慢且语义相对稳定，对称下采样难以显式刻画这种差异。音频流沿时间维逐级下采样并汇成累计表征 \(S_A\)，视频流在各阶段保持原始时间分辨率并通过扩大感受野汇成累计表征 \(S_V\)，前者捕捉快变声学动态，后者保留时间保真度与高层视觉线索。

全局引导先对 \(S_A\) 与 \(S_V\) 做时间平均池化得到时间维为一的紧凑描述，再经核长为 3 与核长为 5 的一维卷积加 Sigmoid 门控交叉调制，最后经三层卷积加全局层归一化的前馈网络得到 \(G_A\) 与 \(G_V\)。该一步运算将跨模态高层语义回播至每一尺度做门控残差增强，音频多尺度特征经上采样汇聚至最细分辨率，视频多尺度特征经合并汇聚至最细分辨率，再作为下一次融合迭代的输入。

全局令牌的设计动机是发音之外说话人身份与目标占优在一句话内相对稳定，时间平均池化将其压为时间维为一的描述，再以交叉门控形成跨模态上下文并广播回各尺度。该做法同时服务模态内精炼与模态间融合，原图以深度为 3 的情形示意一次迭代内的汇聚与回播，深度为 4 的默认配置则在后文实验中确定，此处不提前引用性能数值。

#### 优化目标与评价口径

优化采用 Adam 且初始学习率为 0.001，验证损失 20 个回合无改善后降低 50%，30 个回合后早停，梯度裁剪最大 L2 范数为 5，训练目标直接优化尺度不变信噪比。所有实验批大小为 3，在 8 张 GeForce RTX 4090 上完成，冻结范围原文未披露。评价采用 SI-SNRi（尺度不变信噪比提升量）、SDRi（信号失真比提升量）与 PESQ（感知语音质量评价），数值越大越好，表注为测试集内所有说话人的平均值。

训练方向为前向优化尺度不变信噪比，推理方向为前向编码融合掩码解码单程输出目标波形，无需多步去噪或反向采样。本文无检索库，只有非对称汇合与全局广播调制，融合侧调制不等同于从库中取回波形，码率、前瞻延迟与实时率等部署指标原文亦未披露，不能按惯例推测，换指标或换数据集需另起比较而不能跨量纲相减。

### 主结果、消融增益与频谱定性

评测协议与公平性是理解结论的前提，实验在 LRS2 与 VoxCeleb2 上进行，混合语音均按 2 位说话人随机混合生成，每段时长固定，信噪比区间一致。指标中尺度不变信噪比提升量与信号失真比提升量越大越好，感知语音质量评价用于补充听感维度，参数量与 MACs 用于衡量轻量程度。解读最优声明时需限定在已展示的客观列内，原文未报告方差与置信区间，也未开展人工听测。

#### 主结果与轻量轮廓

下表归纳论文正文直接给出的 GAANet 在两个数据集上的提升量，便于对照轻量轮廓理解收益与代价。阅读时请分别看待 LRS2 与 VoxCeleb2 的数值而不要跨数据集相减，同时结合参数量与 MACs 理解效率，感知语音质量评价的定义见评测小节，为后文消融与定性观察提供基准。

| 数据集 | SI-SNRi | SDRi |
| --- | --- | --- |
| LRS2 | 16.5 dB | 16.64 dB |
| VoxCeleb2 | 14.0 dB | 14.7 dB |

该表显示 GAANet 在 LRS2 上达到 16.5 dB 尺度不变信噪比提升量与 16.64 dB 信号失真比提升量，在 VoxCeleb2 上达到 14.0 dB 与 14.7 dB，论文称超过最强已有方法。同时参数量仅为 3.3M，MACs 仅为 19.8 G，表现为轻量轮廓下的高提升。由于主对比完整行列未在本轮结构化证据中展示，此处仅用正文逐字原句支撑上述四个提升量，不对未展示的基线行做逐行排序，跨数据集比较需分别看待而不能相减。

#### 消融增益分解

下表展示 LRS2 上全局引导注意力与非对称多尺度融合的开关组合，基线为两者均关闭的形态，便于按原文数值算一步分解各自增量与联合代价。阅读时请先确认两列开关含义再看提升量与开销列，同时注意信号失真比提升量与 MACs 的同步变化，为判断互补关系打下基础。

| GGA | AMF | SI-SNRi(dB) | SDRi(dB) | MACs (G) | Params (M) |
| --- | --- | --- | --- | --- | --- |
| ✗ | ✗ | 15.5 | 15.65 | 18.4 | 3.1 |
| ✓ | ✗ | 16.2 | 16.31 | 19.6 | 3.3 |
| ✗ | ✓ | 15.9 | 16.31 | 19.1 | 3.2 |
| ✓ | ✓ | 16.5 | 16.64 | 19.8 | 3.3 |

按原文数值算一步，两者均关闭时为 15.5 dB 尺度不变信噪比提升量与 15.65 dB 信号失真比提升量，仅开全局引导时升至 16.2 dB，提升 0.7 dB，仅开非对称融合时为 15.9 dB，提升 0.4 dB，两者全开时达 16.5 dB，共提升 1.0 dB。开销上 MACs 从 18.4 G 升至 19.8 G，参数量从 3.1M 升至 3.3M，单独全局引导已强于单独非对称融合，但联合仍最高，说明两者互补而非重复，信号失真比提升量也从 15.65 dB 同步升至 16.64 dB。

#### 频谱定性观察

下面的时频谱对照给出 LRS2 上两组混合示例的干净目标与两种方法输出，阅读时请先确认上下两行分别为示例一与示例二，左右三列分别为干净目标、GAANet 与 IIANet，再聚焦每列红框内谐波结构与残留干扰的差别。注意横轴为时间且单位为秒，纵轴为频率且单位为赫兹，颜色深浅表示能量，为后文理解目标一致性打下基础。

[![原论文 Figure 4：Time–frequency representations of two mixtures from the LRS2 dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/d4c15954b157/figure-4.png)

*论文图 4：两组示例中干净目标与两种方法输出的时频谱对照，红框标出差异区域（原论文 Figure 4）。*

上行示例一中红框位于中高频中段，干净目标在该处谐波清晰，GAANet 保留了相近的连续纹理，而 IIANet 在同一红框内明显偏暗并丢失谐波结构。下行示例二红框位于中段偏右，GAANet 恢复了与干净目标更一致的能量分布，IIANet 则残留窄条干扰或能量缺失。两组红框均表明 GAANet 在目标一致频谱模式上更贴近干净语音，但该观察仅为代表性示例而非全集统计，不能据此推断全测试集的平均行为。

### 迭代次数与多尺度深度的配置权衡

下表在 LRS2 上分别固定深度与固定迭代次数，系统变化融合重复次数与多尺度深度，便于找到质量与开销的折中点。表中上半为变 \(N_{1}\) 且 \(D\) 为 4 的 A 到 E 行，下半为变 \(D\) 且 \(N_{1}\) 为 4 的 F 到 H 行，指标方向越大越好。为避免跨组混淆，阅读时请在同一固定条件下比较行内差异，并同时查看 MACs 与参数量列理解代价变化。

| Setting | N1 | D | SI-SNRi (dB) | MACs (G) | Params (M) |
| --- | --- | --- | --- | --- | --- |
|  |  |  | Varying N1 (fixed D = 4) |  |  |
| A | 1 | 4 | 15.2 | 18.1 | 3.3 |
| B | 2 | 4 | 15.7 | 18.7 | 3.3 |
| C | 3 | 4 | 16.1 | 19.2 | 3.3 |
| D | 4 | 4 | 16.5 | 19.8 | 3.3 |
| E | 5 | 4 | 16.5 | 20.4 | 3.3 |
|  |  |  | Varying D (fixed N1 = 4) |  |  |
| F | 4 | 3 | 16.2 | 19.1 | 3.3 |
| G | 4 | 4 | 16.5 | 19.8 | 3.3 |
| H | 4 | 5 | 16.4 | 21.0 | 3.3 |

按原文数值算一步，固定 \(D\) 为 4 时，\(N_{1}\) 从 1 增至 4，尺度不变信噪比提升量从 15.2 dB 经 15.7 dB 与 16.1 dB 升至 16.5 dB，共提升 1.3 dB，MACs 从 18.1 G 升至 19.8 G，参数量保持为 3.3M。\(N_{1}\) 为 5 时仍为 16.5 dB 但 MACs 增至 20.4 G，已无增益，说明四次全局引导细化已足够，继续重复只增加开销而无质量回报。

固定 \(N_{1}\) 为 4 时，\(D\) 从 3 增至 4，从 16.2 dB 升至 16.5 dB，提升 0.3 dB，MACs 从 19.1 G 升至 19.8 G。\(D\) 为 5 时回落至 16.4 dB 且 MACs 达 21.0 G，参数量仍为 3.3M，故默认取 \(N_{1}\) 为 4 且 \(D\) 为 4。该组对比为单因素变化，\(N_{1}\) 与 \(D\) 分别在另一变量固定时变化，可以隔离各自影响。例外是深度继续加深并未更好，说明更多层级带来冗余与开销而无质量回报。\(N_{2}\) 的影响原文称见补充材料，本轮未展示，故不做推断，未胜出项与负结果已如实保留。

### 假设边界、未验证条件与复现前提

#### 适用边界与未验证开销

方法依赖目标唇部视频完整可用，假设说话人身份、发音模式与目标占优等语义在一句话内基本不变，全局平均对此成立。音频流以核长为 5 步长为 2 的卷积构建时间层级，视频流以核长为 5 步长为 1 的卷积保持时间分辨率，两者分工不同。混合限于 2 位说话人随机混合，每段 2 秒且信噪比为 -5 dB 到 5 dB，未覆盖更长时长、更多说话人、缺失视觉或遮挡情形，应用时需限定在相同混合条件下。

未验证的部署条件包括流式因果、前瞻延迟、实时率与显存，原文仅给出参数量 3.3 M 与 19.8 G MACs，不能据此推断延迟或显存占用。评价仅用客观提升量与感知语音质量评价，未做人工听测，未报告方差与置信区间，跨数据集比较需在同一划分与同一指标下进行。全局音频令牌的可视化仅显示多数同目标说话人邻近但有重叠，属于定性观察而非身份识别证据，不能当作分类精度使用。

#### 稳健解读与后续核验

论文给出代码链接，所给材料显示该地址可打开，但仅能说明论文提及该地址，尚不能确认作者代码已公开，权重是否提供与环境能否直接运行需自行核验，数据划分需按原文准备。细粒度上采样与听觉模块实现细节指向补充材料，所给材料未见附录，此处不展开，默认配置取 \(N_1\) 为 4 且 \(D\) 为 4 的权衡结论仅在原文报告的计算量范围内成立。

迭代与深度的取舍亦只在原文报告范围内成立，固定深度时增加融合迭代可提升分离质量至第四次后饱和，继续增加迭代不再带来增益而只增加计算量。固定迭代时由三层加深至四层有所改善，再加深至五层并未提升反而增加开销，默认取两者均为 4。频谱对比仅展示两个混合示例的红框区域，整体仍属定性观察。

综合看，实质增量是非对称时间层级加时间维为一的全局语义广播，音频侧聚合多尺度信息，视频侧保持分辨率，紧凑全局令牌再回播各尺度以统一语义，在轻量轮廓下取得提升。代价是视频固定分辨率与全局平均可能平滑快速细节，对跨句身份切换的代价亦未量化。后续若需在真实多说话人场景落地，应先补足人工听感与失效案例分析，再评估延迟与显存开销，避免仅凭客观提升量做选型。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：混合音频长 2 秒且采样率为 16 kHz，混合信噪比为 -5 dB 到 5 dB，唇帧为 88×88 灰度图且帧率为 25 FPS，多尺度深度为 4，融合重复 4 次，听觉细化重复 12 次，延迟与实时率原文未披露
- **训练与评测数据**：LRS2 与 VoxCeleb2 标准划分，两位说话人随机混合，每段 2 秒，信噪比为 -5 dB 到 5 dB，同步唇部感兴趣区域帧，划分沿用已有研究
- **算力与训练耗时**：8 张 GeForce RTX 4090 GPU，批大小为 3，优化器为 Adam，初始学习率为 0.001，验证损失 20 个回合无改善后降低 50%，30 个回合后早停，梯度裁剪最大 L2 范数为 5
- **核心超参数与配置**：多尺度深度为 4，融合块重复为 4，听觉模块重复为 12，音频卷积核长为 5 步长为 2，视频卷积核长为 5 步长为 1，交叉门控卷积核长分别为 3 与 5，训练目标为尺度不变信噪比
- **推理速度与部署开销**：参数量为 3.3M，MACs 为 19.8 G，消融最大为 21.0 G，延迟、实时率与显存原文未披露
- **开源产物与协议状态**：论文正文给出代码链接，本次第三方检查显示该链接可达，归属未确认为作者资源，权重、数据与可运行状态需自行核验
- **附录与补充材料要点**：所给材料未见附录，补充材料含上采样合并与听觉模块细节及重复次数影响分析，正文未展开

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LRS2 上 SI-SNRi 16.5 dB 高于 IIANet 的 16.0 dB 与 AVSepChain 的 15.3 dB，SDRi 16.64 dB 同样领先，VoxCeleb2 上 14.0 dB 与 14.7 dB 亦高于全部可比行。

- 核心优势：直接消融显示完整 16.5 dB 高于仅 GGA 的 16.2 dB、仅 AMF 的 15.9 dB 与基线 15.5 dB 呈互补增益，且以 3.3M/19.8G 远低于 AVSepChain 的 33.1M 与 CTCNet 的 167.1G。

- 主要短板：感知质量仅以 PESQ 客观代理指标评估而无人工 MOS/CMOS/ABX 听测人数与置信区间支撑，不能据此主张人类感知更优。

- 主要短板：轻量与可部署结论仅基于参数量与 MACs 离线复杂度，未报告 RTF、延迟与吞吐实测，不宜直接推断端侧可用性。

- 主要短板：定制上采样汇聚、视觉汇聚与听觉模块实现转交补充材料正文未披露，且隐藏维度通道数与编码器初始化冻结范围缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
