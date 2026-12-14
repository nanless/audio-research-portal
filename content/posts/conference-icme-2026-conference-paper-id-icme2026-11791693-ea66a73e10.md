---
title: "Feature-Aligned Speech Watermarking for Robustness to Reconstruction Distortions"
date: 2026-12-14
draft: false
description: "问题是低能量水印易被重构模型当噪声抑制，方法是用冻结编解码潜空间生成伪语音并在频谱浊音区融合，最强证据是主观与神经代理均接近嵌入式基线而客观保真居中，代价是波形级保真下降与对严重裁剪压缩敏感。"
tags: ["信号处理", "鲁棒性", "语音", "音频水印"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "特征对齐语音水印：在可听不出差别下抵抗重构抹除"
paper_digest_original_title: "Feature-Aligned Speech Watermarking for Robustness to Reconstruction Distortions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791693"
paper_digest_workbench_source_sha256: "a89e472a035fb6692b2ede598624118e20def318f6daaefc55011053534c7fa0"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791693"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.11828v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频水印"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是低能量水印易被重构模型当噪声抑制，方法是用冻结编解码潜空间生成伪语音并在频谱浊音区融合，最强证据是主观与神经代理均接近嵌入式基线而客观保真居中，代价是波形级保真下降与对严重裁剪压缩敏感。"
paper_digest_reader_sections: [{"heading":"低能量约束为何在重构面前失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"伪语音生成与频谱融合的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"浊音区聚焦与多尺度解码的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"重构鲁棒性与听感质量的权衡","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉融合、浊音约束与金字塔会发生什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen International Graduate School, Tsinghua University, China","Pengcheng Laboratory, China, 3Independent Researcher, China"],"name":"Haiyun Li"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, China"],"name":"Shuhai Peng"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, China"],"name":"Zhisheng Zhang"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, China"],"name":"Jingran Xie"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiaofeng Xie"},{"affiliations":["Pengcheng Laboratory, China, 3Independent Researcher, China"],"name":"Hanyang Peng"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University, China"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b5d5b944be134450aef3fb505e4f354b694bac76844980bf24e99dd9cbcf9159","url":"/audio-research-portal/client/papers/2026-12-14/conference-ea66a73e10377a27f071f9c5/citation.bib"},"citation.json":{"sha256":"79a7e03d0aa4c84052bf3a7a686bc2afa8bb245a95a29f46937df607210ac901","url":"/audio-research-portal/client/papers/2026-12-14/conference-ea66a73e10377a27f071f9c5/citation.json"},"citation.ris":{"sha256":"9b23eb90a0370ae2ff606a10c02f37e8fed5b5de0f85e57b3c3e741d3bf90ccc","url":"/audio-research-portal/client/papers/2026-12-14/conference-ea66a73e10377a27f071f9c5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1809eb0283557544ea1b1e6da0181fe6d5b1b8b5b973c460a00faf720823e23c","url":"/audio-research-portal/client/papers/2026-12-14/conference-ea66a73e10377a27f071f9c5/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791693"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791693"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791693"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791693"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.11828v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "350fe6e39312d9dd1970e288d65c342891d0b4b6d5c307b5f8a5b46b15d51ee4"
paper_digest_api_reader_plan_sha256: "d1a6894b73bfd11f26bfd4a789241a691153c09daa6ed87a17cfda587f121d6c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "47172b08509b9a12dc489b5b9a5fd12e9271fe0984dbd94c070ed845ac23475f"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "497b31d6c5c4fb523c8edd03ee756f544c8b597eedd0caf0722d6dbcf0b5a2bf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1d979422c61bb7c38d525fd77aa26f03bf9dafe1dc366a0d714bdec8c015ea37"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f98ed3476e0cfd9f51c19b8bee0976d79384484ba325fbd8bbf14e33d32603f7"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.watermarking","label":"音频水印"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 特征对齐语音水印：在可听不出差别下抵抗重构抹除

> 英文题目：*Feature-Aligned Speech Watermarking for Robustness to Reconstruction Distortions*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791693`
> DOI：`10.1109/icme66108.2026.11791693`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791693) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.11828v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Haiyun Li：Shenzhen International Graduate School, Tsinghua University, China；Pengcheng Laboratory, China, 3Independent Researcher, China
- Shuhai Peng：Shenzhen International Graduate School, Tsinghua University, China
- Zhisheng Zhang：Shenzhen International Graduate School, Tsinghua University, China
- Jingran Xie：Shenzhen International Graduate School, Tsinghua University, China
- Xiaofeng Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Hanyang Peng：Pengcheng Laboratory, China, 3Independent Researcher, China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, China

## 📌 核心摘要

**问题与瓶颈：** 音频水印指在音频中嵌入可识别比特信息同时保持人耳难以察觉，输入为原始语音波形，输出为携带 16 bit 水印的加水印音频，用于内容归属与版权保护。现有嵌入式方法为保不可感知性采用高保真低能量设计，将水印能量压到极小，使加水印音频与原始音频高度一致。语音重建模型指基于语音先验特征分布重建干净语音的去噪、神经编解码器与声码器，会把低能量成分当作噪声抑制，连带抹除水印。图 1 显示即使重建模型未见过水印目标，多种现有方法的解码准确率仍大幅下降，提高能量虽能提升鲁棒性却必然损害保真度，形成难以兼顾的权衡。生成式水印路线直接生成加水印音频，虽有抗重建潜力，但需同时优化生成任务，训练复杂且保真度通常低于嵌入式方法。

**核心思路与方法架构：** 本文实质差异在于不再单纯约束水印能量，而是使水印特征分布与原始语音对齐，从而允许稍高能量仍难以被人耳察觉，保留嵌入式架构同时换取更灵活的权衡。沿原始波形看，先经冻结的预训练语音编解码器编码器得到隐变量，再将 16 bit 水印映射求和后广播拼接，经可训练适配器变换后由冻结解码器生成伪语音水印音频，使水印音频特征紧贴原始语音。再将原始音频与伪语音水印分别经短时傅里叶变换得到复频谱，由 4 层二维卷积积分器预测帧频融合权重做加权求和，经逆变换得到最终加水印音频，语音活动检测损失提供时间引导，听觉掩蔽与说话人相似性等感知损失提供频谱引导，共同把水印压入浊音区。解码侧对失真后音频用拷贝自冻结编码器的可训练特征编码器提取隐变量，时序权重检测器预测每帧为浊音的可能性，特征金字塔以多尺度卷积捕捉细节，再经多层感知机映射为十六进制对数几率并按时序权重加权求和后取最大值与进制转换恢复比特，梯度可回传编码器与整个嵌入器使双方聚焦同一区域，原文未说明采样率与流式约束。

**关键实验与核心代价：** 在 VCTK、LibriSpeech、LJSpeech 各 200 样本共 600 样本约 1 小时且不做长度截断的测试集上，经 6 种语音重建平均比较中，本文方法 ACC 为 0.97，高于 VoiceMark 的 0.91；同一平均下 FAR 为 0.11，低于 VoiceMark 的 0.28。在 4 种未见重建中的 FACodec 下本文 ACC 为 0.93，高于 VoiceMark 的 0.88。人工主观 ABX 听测 20 位听众每方法 10 样本分数越接近 50% 越难区分中，本文为 51%，与 WavMark 的 50%、AudioSeal 的 49% 相当，优于 TimbreWM 的 57%、VoiceMark 的 72% 与 WMCodec 的 78%，误差条为 95% 置信区间。客观听感 VISQOL MOS 1 至 5 分越高越好中本文为 4.44，低于 AudioSeal 的 4.71，与 WavMark 的 4.43 相当，优于 TimbreWM 的 4.24、VoiceMark 的 3.21 与 WMCodec 的 3.90。代价侧 PESQ 本文为 3.03，低于 AudioSeal 的 4.37；SI-SNR 本文为 12.16，低于 WavMark 的 36.87。消融中去掉特征金字塔后所有失真平均 ACC 从 0.98 变为 0.76，FAR 从 0.05 变为 0.73，为最大退化。

**适用边界与深读导览：** 结论成立前提为测试的 6 种重建与 15 种传统失真、600 样本与 16 bit 设置，TimbreWM 仅有 10 bit 版本，WavMark 未检出按零处理，严重压缩与裁剪下本文略低于 TimbreWM，作者推测为移除含水印语音段所致，属推测而非实测证实。保真度指标低于嵌入式基线，原文承认混合重建伪语音会轻微损失信号级保真度。原文未披露训练推理设备耗时与实时延迟。论文提供音频 Demo 页，可对照试听浊音区集中与重建后仍可解码现象。深读可围绕伪语音分布对齐如何容纳更高能量、融合权重与 VAD 在浊音区的分工及特征金字塔的容量代价展开核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://hyli-research.github.io/AlignMark/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 低能量约束为何在重构面前失效

音频水印要在人耳听不出差别的前提下嵌入可识别比特，用于内容归属与版权保护。当前主流嵌入式做法把水印能量压得极低，以保真换取不可感知，代表做法包括 WavMark 、AudioSeal 与 TimbreWM 。这类方法把感知损失与解码损失联合优化，收敛后继续压低解码损失必然抬高感知损失，形成难以兼顾的权衡。

现代语音通话、在线会议与社交平台广泛使用重构模型，包括 ClearerVoice 去噪器、EnCodec 、FACodec 与 SpeechTokenizer 神经编解码器，以及 HiFiGAN 与 Vocos 声码器。这些模型按干净语音的先验特征分布重建语音，会把低能量噪声当作干扰抑制，即使它们未见过任何水印目标，也会连带抹掉或扭曲水印。

为建立直觉，先看动机图中五个子图并排展示的比特准确率对比。横向五个子图分别对应 WavMark 、AudioSeal 、TimbreWM 、VoiceMark 与 WMCodec ，每个子图内灰色柱为无失真基准，其余六根柱分别对应 ClearerVoice 、EnCodec 、FACodec 、SpeechTokenizer 、Vocos 与 HiFiGAN 6 种重构，纵轴为比特准确率，重点观察基准柱与重构柱的落差以及例外高柱。

[![原论文 Figure 1：Impact of speech reconstruction models on the decoding bit accuracy of existing audio…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-1.png)

*论文图 1：五种旧方法在无失真与六种语音重构下的比特准确率对比，灰柱为基准，彩柱为重构后（原论文 Figure 1）。*

五个子图中，WavMark 子图落差最大，无失真基准为 1.00 ，6 种重构柱均为 0.51 ，几乎回到随机猜测。AudioSeal 子图中 ClearerVoice 柱为 0.67 ，其余 5 种重构柱均为 0.50 。TimbreWM 子图中 Vocos 柱保持 1.00 ，HiFiGAN 柱为 0.92 ，而 EnCodec 柱为 0.57 ，FACodec 柱为 0.53 。VoiceMark 子图整体较高，ClearerVoice 柱为 0.76 ，EnCodec 柱为 0.96 ，Vocos 柱为 0.99 。WMCodec 子图中 ClearerVoice 柱为 0.74 ，HiFiGAN 柱为 0.77 ，其余四柱在 0.50 至 0.53 之间。可见没有一种旧方法在 6 种重构下全面保持高位，生成式两者的相对优势也随重构类型而变。

### 伪语音生成与频谱融合的完整流程

本文的实质增量不是继续压低能量，而是让水印的特征分布向原始语音对齐。做法是借用已在重构任务中常用的冻结语音编解码器，在其潜空间注入水印生成伪语音，再在频谱域与原音频融合。与 VoiceMark 与 WMCodec 直接生成加水印音频不同，本方法保留嵌入式流程，用对齐换取稍高能量下的不可感知，从而放宽保真约束。

信号与网络规格方面，原文披露积分器采用 256 点 FFT 、跳长 64 、窗长 256 的短时傅里叶变换，适配器为 6 层二维卷积 32 通道，积分器卷积为 64 通道并使用斜率为 0.1 的激活，检测器为一维卷积 256 通道，提取器卷积核为（5，3）、步幅为（2，1）、填充为（0，1）、通道从 16 起逐层翻倍，水印长度 \(n\) 为 16 比特。采样率、潜维度 \(d\) 、帧数 \(t\) 、频点数 \(f\) 与帧数 \(l\) 的具体数值原文未披露，不做推测。

结合整体架构图追踪一路输入从原始波形到加水印波形再到解码比特的完整张量流，有助于分清冻结与可训练边界以及梯度回流方向。下段导读先明确各分支的形状变化与汇合点，再看损失如何把嵌入与解码约束在同一浊音区。

[![原论文 Figure 2：The overall architecture of the proposed watermarking framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-2.png)

*论文图 2：伪语音生成、频谱融合与双分支解码的整体架构，含冻结与可训练分界及损失回流（原论文 Figure 2）。*

上方浅蓝框为嵌入器，输入波形 \(x\) 经冻结编码器得到潜特征 \(z\) ，比特向量 \(w\) 经映射求和得 \(w_{e}\) 并广播拼接成 \(z_{w}\) ，经可训练适配器得 \(z^{\prime}\) ，再经冻结解码器生成伪语音 \(x^{\prime}\) 。两者经短时傅里叶变换得 \(s_{x}\) 与 \(s_{x^{\prime}}\) ，拼接后经可训练积分器预测融合权重 \(α\) ，按加权相加后经逆变换得加水印音频 \(\hat{x}\) 。下方黄框为解码器，加扰后音频经可训练编码器得 \(\hat{z}\) ，一路经检测器得时间权重 \(p\) ，一路经金字塔提取器得多尺度特征并解码，解码损失梯度可回流至嵌入器。

### 浊音区聚焦与多尺度解码的分工

嵌入器由冻结的语音编解码器编码器与解码器、注入水印的适配器与完成频谱融合的积分器组成。输入波形经编码器得到潜特征，16 比特水印映射为嵌入向量后沿时间广播并与潜特征拼接，再经 6 层二维卷积适配器改写潜特征，最后由解码器生成伪语音波形。该分支不做量化，目标是让水印波形贴近原始语音的特征分布，从而在后续融合时容纳稍高能量而不引入突兀伪影。适配器采用带跳跃门控的块，每层 32 通道，在潜空间内完成改写而不改变时长。

频谱融合把原始音频与伪语音波形分别经短时傅里叶变换转为复频谱并拼接，再由 4 层二维卷积积分器预测每帧每频点的融合权重 \(\alpha\)。融合按 \(\alpha\) 与 \(1 - \alpha\) 加权相加得到加水印频谱，再经逆变换回到波形。原文给出变换采用 256 点傅里叶变换、跳长 64 点与窗长 256 点，积分器使用 64 通道与斜率为 0.1 的泄漏修正线性单元，权重随浊音分布自适应变化。当权重取极端值时，零对应完全保留原始频谱，一对应完全取用伪语音，实际预测值多居于两者之间。

时间引导由 4 层一维卷积检测器承担，输入为解码侧潜特征 \(\hat{z}\)，输出为每帧的浊音似然向量 \(p\)。监督信号 \(v_{i}\) 取自语音活动检测，静音、掩蔽或替换帧标 0，其余标 1，类型为二值标量。损失同时推动嵌入器把能量放在浊音帧，并推动解码器在同一帧上加权读取，使双方聚焦一致，梯度可经 \(p\) 传向编码器与整个嵌入器。解码侧特征编码器仅由冻结编码器初始化，训练中随时间权重继续更新，与嵌入器侧始终冻结的编码器解码器分工不同。

频谱引导由听觉掩蔽损失、说话人相似度损失与潜相似损失共同承担。听觉掩蔽损失比较水印分量与原始信号在时频窗内的响度差，依据心理声学掩蔽原理抑制可闻伪影。说话人相似度损失用 1 减去原始与加水印音频经说话人嵌入工具所提向量间的余弦相似度，保持音色。潜相似损失用 1 减去水印前后潜特征的余弦相似度，约束潜空间偏离。保真部分还包括一阶损失、梅尔谱、对抗与信噪比损失，总权重中解码权重为 4.0，语音活动检测权重为 1.0，其余多为 0.01 至 0.5 的小权重，以放松信号级约束。

#### 伪语音分布贴近与浊音集中的搭配原因

伪语音水印负责分布贴近，频谱融合负责逐点配比，语音活动检测损失负责时间选位，三者缺一不可。若只有伪语音而无融合，波形直接相加易在静音段留下痕迹。若只有融合而无语音活动检测约束，能量可能散入静音或高频空隙而被重建模型当作噪声抑制。三者搭配后，水印能量集中于浊音帧频点，既与语音共享谐波结构而不易被察觉，又因能量与结构均贴近语音而不易被去噪、编解码器与声码器抹除，新增作用是以稍高能量换取重建稳健性。

提取器采用多尺度设计，通道数自 16 起逐层加倍，卷积核为 5 × 3，步长为 2 × 1，填充为 0 × 1，逐层压缩潜维度后经全连接投影回时间轴再拼接，为浊音区内与语音交织的水印提供足够分辨能力。训练失真覆盖替换、掩蔽、帧乱序、压缩、滤波以及经编解码器与声码器的重建，促使嵌入器与解码器在同一浊音位置上会合。语音活动检测损失在静音帧上压低权重，在浊音帧上抬高权重，潜相似损失则防止伪语音偏离过远，两者一管位置一管距离。

#### 十六进制汇聚与训练推理的口径区分

按原文算一步解码汇聚。取水印长度 \(n\) 为 16 比特，则十六进制位数为 \(n\) 除以 4 等于 4 位，图 2 示例 1010 0011 1111 0111 恰为 4 组 4 比特。多层感知机对每一帧输出 \(w_{f}\)，形状为 4 × 16 × \(t\)，即 4 个位置各 16 类的对数几率，类型为实数张量。将 \(w_{f}\) 逐帧乘以时间权重 \(p\) 后沿时间求和，得到 4 × 16 的整句级对数几率，再对 16 类取最大值下标并转回二进制，即得 16 比特解码结果，去向为解码损失与比特准确率统计。

方向与口径需要分清。训练是前向加失真再解码，没有反向扩散式的逐步去噪采样，推理也是单遍前向解码。融合指频谱域按 \(\alpha\) 与 \(1 - \alpha\) 加权相加，不是检索库匹配或拼接选择。平均有两种分母，比特准确率的分母是比特数，错误归因率的分母是测试集水印条数，以汉明距离最近者判定归属，原文未说明并列时的动作，跨失真平均与按样本合并不可混读。阈值相等时的判定动作原文亦未单独说明，复现时须按同一划分与同一指标核对，不自行补设门限。

### 重构鲁棒性与听感质量的权衡

#### 评测协议与公平性前提

评测使用 VCTK 、LibriSpeech 与 LJSpeech 三个数据集，每个数据集随机抽 200 个样本作测试，共 600 个样本总时长约 1 小时且不做长度截断。所有方法统一用 16 比特设置，仅 TimbreWM 无 16 比特模型而用最接近的 10 比特版本，WavMark 未检出时按零处理。失真共 21 种，含 6 种语音重构与 15 种传统失真，去噪前按 10 dB 加高斯噪声。指标中 ACC 后标 ↑ 表示越高越好，FAR 后标 ↓ 表示越低越好，ABX 越接近 50% 越不可感知，VISQOL 为 1 至 5 分越高越好，属于神经代理而非人工听测。

原文报告本方法在 6 种重构下平均更高更稳，即使训练未见的 ClearerVoice 、FACodec 、SpeechTokenizer 与 HiFiGAN 上也保持优势。传统失真下多数条件相当，并在变速变调与加噪上有改善，严重压缩或裁剪因去掉含水印语音段而略降。这一判断需结合公平前提理解，TimbreWM 比特数不同与 WavMark 按零处理都会影响绝对值。

#### 客观保真与自然度

先看客观质量精简表的前半部分，聚焦嵌入式基线与本方法在自然度与频谱保真上的相对位置。表头中 NISQA 、PESQ 、STOI 后的 ↑ 表示越高越好，SI-SNR 数值越高失真越小，本表保留 WavMark 、AudioSeal 与本方法三行以突出可运行策略的对比。

| Method | NISQA ↑ | PESQ ↑ | STOI ↑ | SI-SNR ↑ |
| --- | --- | --- | --- | --- |
| WavMark | 4.21 | 4.10 | 0.99 | 36.87 |
| AudioSeal | 4.28 | 4.37 | 0.99 | 27.60 |
| Ours | 4.31 | 3.03 | 0.95 | 12.16 |

本表中 AudioSeal 的 PESQ 为 4.37 ，WavMark 为 4.10 ，本方法为 3.03 ，STOI 三者分别为 0.99 、0.99 与 0.95 ，NISQA 分别为 4.21 、4.28 与 4.31 。可见本方法在自然度上接近嵌入式基线，但在波形级保真上低于两者，这是用伪语音混合换取鲁棒性的代价。SI-SNR 一列差距更大，WavMark 为 36.87 ，AudioSeal 为 27.60 ，本方法为 12.16 ，说明能量确实更高。

再看后半部分生成式基线与本方法的对比，重点观察自然度保持与保真下降是否对称。表头方向与量纲与前表一致，本表保留 VoiceMark 、WMCodec 与本方法三行，同一指标换行比较，避免把不同量纲直接相减，百分点与相对百分比也不混用。

| Method | NISQA ↑ | PESQ ↑ | STOI ↑ | SI-SNR ↑ |
| --- | --- | --- | --- | --- |
| VoiceMark | 4.36 | 2.19 | 0.90 | 1.90 |
| WMCodec | 4.22 | 2.31 | 0.91 | -0.62 |
| Ours | 4.31 | 3.03 | 0.95 | 12.16 |

本表中 VoiceMark 的 NISQA 为 4.36 ，WMCodec 为 4.22 ，本方法为 4.31 ，三者接近。PESQ 一列 VoiceMark 为 2.19 ，WMCodec 为 2.31 ，本方法为 3.03 ，STOI 分别为 0.90 、0.91 与 0.95 ，SI-SNR 分别为 1.90 、-0.62 与 12.16 。可见本方法在保持自然度的同时，频谱可懂度与信号噪声比明显高于生成式两者，但仍低于嵌入式基线，呈现中间位置的权衡。

#### 主观听测与神经代理

主观与客观听感是否一致，需要并排比较左侧 ABX 人工听测与右侧 VISQOL 神经代理的条形分布。横轴左侧为百分比越接近 50% 越不可感知，右侧为 1 至 5 分越高越好，误差条为 95% 置信区间，下段重点看本方法是否与嵌入式基线同组并与生成式拉开差距。

[![原论文 Figure 3：Subjective ABX listening test results measuring the imperceptibility of audio watermarking methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-3.png)

*论文图 3：左侧人工 ABX 与右侧 VISQOL 神经代理的听感质量对比，误差条为 95% 置信区间（原论文 Figure 3）。*

左侧 ABX 子图中 WavMark 为 50% ，AudioSeal 为 49% ，本方法为 51% ，三者均紧贴 50% 随机线。TimbreWM 为 57% ，VoiceMark 为 72% ，WMCodec 为 78% ，后两者明显可区分。右侧 VISQOL 子图中 AudioSeal 为 4.71 最高，本方法为 4.44 居第二，WavMark 为 4.43 ，TimbreWM 为 4.24 ，WMCodec 为 3.90 ，VoiceMark 为 3.21 最低。人工听测与神经代理方向一致，都把本方法划入嵌入式一组，但神经代理不能替代人工听测，原文也未提供更大样本的平均意见分复测。

### 去掉融合、浊音约束与金字塔会发生什么

消融在全部失真上取平均，指标为 ACC 后标 ↑ 越高越好、FAR 后标 ↓ 越低越好、PESQ 与 STOI 后标 ↑ 越高越好，用于隔离融合、浊音约束与金字塔容量的各自作用。多因素同变时只报联合差异，不把同一增量重复归因，也不用单列最优推断全表最优。

下表为完整消融表，首行为完整模型，其余三行分别去掉频谱融合、去掉语音活动检测损失与去掉特征金字塔。表头方向沿用原文，数值保留 2 位小数与原精度，比较时同一划分下逐项进行，换指标另起一句，避免跨量纲相减。

| Method | ACC ↑ | FAR ↓ | PESQ ↑ | STOI ↑ |
| --- | --- | --- | --- | --- |
| Full Model | 0.98 | 0.05 | 3.03 | 0.95 |
| w/o Spectrogram Fusion | 0.80 | 0.49 | 2.75 | 0.94 |
| w/o VAD Loss | 0.84 | 0.40 | 1.89 | 0.85 |
| w/o Feature Pyramid | 0.76 | 0.73 | 3.15 | 0.95 |

完整模型 ACC 为 0.98 ，FAR 为 0.05 ，PESQ 为 3.03 ，STOI 为 0.95 。去掉频谱融合后 ACC 降至 0.80 ，FAR 升至 0.49 。去掉语音活动检测损失后 ACC 为 0.84 ，FAR 为 0.40 ，PESQ 降至 1.89 ，STOI 降至 0.85 ，说明无时间约束时伪影最重。去掉特征金字塔后 ACC 为 0.76 ，FAR 为 0.73 ，降幅最大，但 PESQ 反升至 3.15 ，表明容量不足时保真虽高却解不出融合在语音特征中的水印。

为理解高能量为何仍不可感知，再看差值频谱案例图的版式与归一化含义。左侧第一块为原始音频频谱，其余六块为各方法加水印波形减原始波形的差值频谱并做归一化，右上为嵌入式三者，右下为生成式两者与本方法，重点比较能量集中位置与语音结构的对齐程度。

[![原论文 Figure 5：Spectrogram comparison for the case study.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/20c28243bf21/figure-5.png)

*论文图 5：原始频谱与六种方法差值频谱的案例对比，差值为加水印波形减原始波形并归一化（原论文 Figure 5）。*

右侧上排 WavMark 差值弥散分布，AudioSeal 仅在低频有一条横亮线，TimbreWM 在全频偏弥散。下排 VoiceMark 与 WMCodec 差值能量强且覆盖右侧浊音区，但纹理与左侧原始块的谐波结构错位较多。本方法差值在左侧静音段几乎为深色背景，在右侧浊音段呈现与原始谐波走向一致的亮块，说明能量更高但藏于浊音谐波之下，与浊音约束的解释一致。

### 假设边界、部署代价与复现前提

假设边界首先是浊音依赖。方法把水印集中于浊音帧频点，若严重压缩或裁剪直接去掉含水印的语音段，解码必然受损。原文也承认此类条件下略有下降。这是能量集中的直接代价，集中带来重建稳健性，也带来内容缺失时的脆弱性，两者需要一并理解。长静音主导的音频本身承载较少，评估时须按有效语音时长理解结果，不把时长稀释误读为方法失效。

部署代价方面，伪语音分支与金字塔提取器增加了训练与推理计算，但原文未披露参数量、单条时延、实时率、显存与未来帧依赖，也未说明因果流式与分块缓存，无法评估通话级实时性。保真代价已在 SI-SNR 与 PESQ 上显现，应用时需在可感知阈值与检出率之间按场景选点。原文未按模型名给出耗时拆分，不做跨模型耗时排序。

#### 内容缺失与未覆盖场景的例外提醒

在传统失真中，原文指出严重压缩或裁剪可能去掉含水印的语音段而导致小幅下降，这与浊音集中策略一致。长静音段本身不承载水印，若测试音频以静音为主，有效承载时长会被稀释。强混响、多人同时说话或大幅变速会改变浊音划分与频谱结构，原文未安排对应验证，因此不能把重建稳健的结论外推到这些场景，需按场景另行测试。传统失真共 15 种，去噪前按原文加 10 分贝高斯噪声，评估口径与重建类失真不同，不宜跨类直接排序。

在语音重建类失真中，原文区分了训练见过与未见过的模型，未见模型包括 ClearerVoice、FACodec、SpeechTokenizer 与 HiFiGAN，其中 SpeechTokenizer 仅作预训练模型而未在训练中作失真使用。原文以总体平均概括重建稳健性的提升，平均口径下的方向不等于每一组重建器各自最优，具体逐组数值以原表为准，本节不逐组断言最优。这仍是所列 6 种重建器范围内的结论，不能直接推广到未列出的商用会议或通话链路，需结合具体链路复测。

比较口径上须分清次数、构成与率。比特正确率按位统计正确比例，错误归属率按整条水印在测试集内按汉明距离检索最近者是否为真值来统计，两者分母不同，平均方向与单组方向可能相反。成对比较须限定在同一划分与同一指标下并写明双方模型名与数值，更换比较对象须重核差值，比特长度、检出处理与失真强度同时变化时不作单项归因。

训练目标与推理方向亦须分开理解。训练时嵌入器与解码器在可微失真下联合优化解码损失与听感约束，推理时仅做一次频谱融合嵌入再经真实重建后解码，不再回传更新。融合指用可学习权重在频谱域按帧频加权混合伪语音水印与原始音频，检索指解码后在测试集内按汉明距离寻找最近真值，两者对象不同，不能把融合的集中趋势写成逐组检出结论。

#### 训练配置与资源状态的复现核对

复现前提上，嵌入器侧编码器与解码器采用冻结的 SpeechTokenizer 权重而不做量化，解码侧特征编码器仅由该冻结编码器初始化而在训练中继续更新，适配器、积分器、检测器、提取器联合训练 300 轮并选损失最低检查点，优化器为 Adam，学习率为 \(5 \times 10^{-5}\)，损失权重已在前文列出。训练失真覆盖替换、掩蔽、帧乱序、压缩、滤波以及经编解码器与声码器的重建。论文正文给出演示与代码页面，第三方检查显示该页面本次可达，但仅证明论文提及该链接，不能据此认定代码权重已公开，复现前需确认权重下载与运行说明。

数据与评估口径方面，原文在 VCTK、LibriSpeech 与 LJSpeech 各取 200 条共 600 条约 1 小时组成测试集且不做长度截断，水印长度为 16 比特，仅 TimbreWM 采用最接近的 10 比特版本，比特长度不同会同时改变承载与难度，不作单项归因。未检出时 WavMark 按零处理。主观采用 20 人每方法 10 条的 ABX 听辨，客观辅以 VISQOL、NISQA、PESQ、STOI 与 SI-SNR。所给材料未见附录，超出正文的超参数细节与完整实现说明需以公开版本为准，不做推测补充。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：积分器短时傅里叶变换为 256 点 FFT 、跳长 64 、窗长 256，水印长度为 16 比特，采样率与通道数原文未披露。
- **训练与评测数据**：训练与评测使用 VCTK 、LibriSpeech 与 LJSpeech ，每个数据集随机抽 200 个样本作测试，共 600 个样本总时长约 1 小时且不做长度截断，其余 VCTK 样本用于训练。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与训练耗时，仅说明优化器与训练轮数，推理硬件原文未披露。
- **核心超参数与配置**：适配器为 6 层二维卷积 32 通道，积分器卷积为 64 通道并使用斜率为 0.1 的激活，检测器为一维卷积 256 通道，提取器卷积核逐层通道从 16 翻倍，Adam 学习率为 5e-5 ，训练 300 轮并选损失最低检查点，解码权重为 4.0 ，其余多为 0.01 至 1.0 。
- **推理速度与部署开销**：原文未披露实时率、延迟、前瞻窗口、吞吐与显存占用，仅可从伪语音分支与金字塔结构推断计算高于单分支嵌入方法。
- **开源产物与协议状态**：论文正文给出演示与代码页面链接，第三方检查显示该页面本次可达，但仅证明论文提及该链接，不能据此认定代码与权重已公开，原文未列出权重下载与运行说明。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：重建平均 ACC 为 0.97 高于 VoiceMark 的 0.91 且 FAR 为 0.11 低于 0.28，未见 FACodec 下 ACC0.93 高于 0.88，传统平均 ACC0.99 高于 TimbreWM0.93。

- 核心优势：人工 ABX20 位听众每方法 10 样本下本文 51% 与 WavMark50% 及 AudioSeal49% 相当并附 95% 置信区间，VISQOL4.44 与嵌入式相当且优于生成式。

- 核心优势：直接消融覆盖全失真平均，去特征金字塔后 ACC 从 0.98 降至 0.76 且 FAR 从 0.05 升至 0.73，去融合降至 0.80，去 VAD 降至 0.84，支撑组件因果贡献。

- 主要短板：信号级保真度全面落后于嵌入式基线：PESQ 本文 3.03 低于 AudioSeal4.37，SI-SNR12.16 远低于 WavMark36.87，VISQOL4.44 低于 AudioSeal4.71 且 NISQA 和 STOI 亦非最优。

- 主要短板：关键子集存在未胜出与并列：AAC 的 ACC0.99 低于 TimbreWM1.00，MP3 与裁剪同样低于 TimbreWM，Vocos 与低通仅为并列，且 TimbreWM 以 10bit 对 16bit 比较对等性受限。

- 主要短板：未披露训练推理设备耗时与实时延迟，批量大小、采样率与总参数量均未说明，严重压缩裁剪回落解释仅为推测而未经实测证实。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
