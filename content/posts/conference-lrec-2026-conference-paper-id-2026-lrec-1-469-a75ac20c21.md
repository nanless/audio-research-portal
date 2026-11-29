---
title: "PhonemeDF: A Synthetic Speech Dataset for Audio Deepfake Detection and Naturalness Evaluation"
date: 2026-11-28
draft: false
description: "论文构建包含 199,773 条合成语音与音素边界的 PhonemeDF 平行语料，用对称 KLD 与每音素分类器证明手工频谱特征下分布差异越大检测越准，而自监督嵌入呈现相反趋势，代价是仅覆盖英语与 7 种合成系统且缺乏听感验证。"
tags: ["数据集", "数据集构建", "统计分析", "音频深度伪造检测", "语音质量评估"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用音素级平行语料定位合成语音的不自然之处"
paper_digest_original_title: "PhonemeDF: A Synthetic Speech Dataset for Audio Deepfake Detection and Naturalness Evaluation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.469"
paper_digest_workbench_source_sha256: "ed55a6d017dd1dbf4d6f6589607c8365f1d09c8650ea0217ce385137331f9f3f"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.469/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.469.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 5.5
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文构建包含 199,773 条合成语音与音素边界的 PhonemeDF 平行语料，用对称 KLD 与每音素分类器证明手工频谱特征下分布差异越大检测越准，而自监督嵌入呈现相反趋势，代价是仅覆盖英语与 7 种合成系统且缺乏听感验证。"
paper_digest_reader_sections: [{"heading":"语句级真假标签为何定位不到合成器的薄弱音素","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"七系统平行语料如何从同一批文本与音频长出来","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从波形到每音素一个向量再到分布距离与分类器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"手工特征差异大且可检，自监督特征差异小且规律反转","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"相关性方向反转与极端音素揭示的合成短板","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仅英语与七系统条件下的结论边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wichita State University, Wichita, Kansas, USA"],"name":"Vamshi Nallaguntla"},{"affiliations":["Wichita State University, Wichita, Kansas, USA"],"name":"Aishwarya R. Fursule"},{"affiliations":["Wichita State University, Wichita, Kansas, USA"],"name":"Shruti Kshirsagar"},{"affiliations":["Institut national de la recherche scientifique (INRS-EMT), Université du Québec, Canada","INRS-UQO Mixed Research Unit on Cybersecurity, Gatineau, Canada"],"name":"Anderson Raymundo Avila"}]
paper_digest_abstract_sha256: "041f1f06467b097fb821ae139100d27d9482a6b41a9dd85d3dfe828403b58123"
paper_digest_sidecars: {"citation.bib":{"sha256":"2e18b98eb4913b11cd8155434ce1ef9004e497c2c4d24b5244f11efbad818fe7","url":"/audio-research-portal/client/papers/2026-11-28/conference-a75ac20c2121264ab4f9c7b0/citation.bib"},"citation.json":{"sha256":"7e0d084b7e83fec4ec386490bc732c4ae225284828c34441eb8296536552a917","url":"/audio-research-portal/client/papers/2026-11-28/conference-a75ac20c2121264ab4f9c7b0/citation.json"},"citation.ris":{"sha256":"3c24ca2ac67cbf6e70524e200692a862ba94ce47327d361be2de11b17785625c","url":"/audio-research-portal/client/papers/2026-11-28/conference-a75ac20c2121264ab4f9c7b0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f99a0ba3e9038d9a4d76dc7f293372086b5d317ea61a62a49769db765d128d94","url":"/audio-research-portal/client/papers/2026-11-28/conference-a75ac20c2121264ab4f9c7b0/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.469"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.469"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.469"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.469/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.469.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "083dba6834cb9b4849935309c630eef94cb1639d64d2a5bde32c77496ec5a5be"
paper_digest_api_reader_plan_sha256: "373887cee070e14b359092da21e69c0fb9061bc1edf7b24d04b541af33db0dd9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1604c62e89d4cdf07896c90efe022717404bd3aea939843d1b186a1cea251241"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b370f4098b772147dcc82856fadc57cfa3959015ad92ce8ef061d6f5e9430616"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "364281b40592eb6b585976ab3bc1f6e50a14e98380b32fbf658b00bc036b9305"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1690f694ba50b80eb8528a4e2df41a646b4775397ad4455065948dcf7ea8649e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.speech-quality","label":"语音质量评估"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 用音素级平行语料定位合成语音的不自然之处

> 英文题目：*PhonemeDF: A Synthetic Speech Dataset for Audio Deepfake Detection and Naturalness Evaluation*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.469`
> DOI：`10.18653/v1/2026.lrec-1.469`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.469/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.469.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 5.9/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

## 👥 作者与机构

- Vamshi Nallaguntla：Wichita State University, Wichita, Kansas, USA
- Aishwarya R. Fursule：Wichita State University, Wichita, Kansas, USA
- Shruti Kshirsagar：Wichita State University, Wichita, Kansas, USA
- Anderson Raymundo Avila：Institut national de la recherche scientifique (INRS-EMT), Université du Québec, Canada；INRS-UQO Mixed Research Unit on Cybersecurity, Gatineau, Canada

## 📌 核心摘要

**问题与瓶颈：** 该文面向合成语音鉴伪与自然度评估，输入为 16 kHz 采样率的朗读语音波形，输出为真伪判定依据与各音素贴近自然语音的保真度排序。现有 ASVspoof 与 MLAAD 等大规模资源仅提供话语级或帧级真假标签，缺少对齐的音素边界与时间戳，难以复现以音素为单位的细粒度分析。主流话语级检测器侧重前端与后端整体性能，语言内容差异会掩盖声学层面的合成痕迹，使哪些音素更难合成、哪些频谱失配更具判别力等问题无法定位。

**核心思路与方法架构：** 与仅做话语级真假分类的已有基线相比，增量在于构建真伪平行且带 TextGrid 音素边界的 PhonemeDF 数据集，并以对称 KLD 排序保真度，再以每音素独立的 LR 与 SVM 验证可分性，同时保留手工与自监督表示的对比视角。波形经 80 个 Mel 滤波器、512 点 FFT 与 10 ms 跳长的 LogSpec（对数 Mel 频谱）或 20 维 LFCC（线性频率倒谱系数）逐帧参数化，也可经 25 ms 窗长与 20 ms 跳长的 WavLM 或 wav2vec 2.0 得到每帧 1024 维嵌入，再按 MFA（Montreal Forced Aligner）给出的音素起止时间在段内均值池化为单个音素向量。7 个合成器包含 MeloTTS、XTTS v2、Chatterbox TTS、VITS TTS 共 4 个 TTS 与 Chatterbox VC、FreeVC、StarGAN VC 共 3 个 VC，TTS 由文本直接合成，VC 以原真语音为输入生成转换版本，其中 MeloTTS 与 VITS 使用全部内置音色，其余系统以来自 VCTK 语料的 10 位参考说话人录音条件生成，未尝试克隆原始 LibriSpeech 说话人，所有合成音频重采样至 16 kHz，MFA 采用预训练的 english_us_arpa 声学模型与 ARPAbet 词典并去除重音标记后做 Viterbi 强制对齐，整体为离线分析而非流式系统，从而将语言可变性控制在平行文本内，直接比较同一音素的分布差异。

**关键实验与核心代价：** 在 1000 条 LibriSpeech 平行子集上，LogSpec 元音的 KLD 与 LR 准确率的 Pearson 相关为 SG-VC 的 0.89 高于 VITS TTS 的 0.07，LFCC 辅音则为 Ch-VC 的 0.88 高于 FreeVC 的 0.65，表明手工谱特征中分布差异越大越易检出，而 WavLM 辅音呈现相反趋势，如 MeloTTS 的 -0.79 与 SG-VC 的 -0.80 均为强负相关，说明该表示中差异大并不对应更高准确率。KLD 均值层面，LFCC 上 SG-VC 辅音 32.9 高于 VITS TTS 辅音 1.8，LogSpec 上 MeloTTS 元音 31.6 高于 VITS TTS 元音 4.0，WavLM 单音素层面 OY 在 MeloTTS 达 46.17 高于同表示下 AH 的 0.92 至 3.75 范围，ZH 在 MeloTTS 达 83.08 高于同条件下 T 的 1.46 至 6.19 范围，指向动态双元音与擦音更难合成。全文未安排人工主观 MOS 听测，也未报告 UTMOS、DNSMOS、NISQA 等神经代理指标，仅以 KLD、分类准确率与 Pearson 相关加 p 值支撑结论，主要代价是 VITS 等高保真系统分布贴近真音而难以区分，且全部实验依赖均值池化与简单分类器，未验证跨系统泛化与实时检测成本。

**适用边界与深读导览：** 上述结论仅在英语朗读、LibriSpeech 录音条件、所选 7 个合成器与 MFA 自动边界成立。未覆盖其他语种、自发与噪声语音、新兴合成器及局部篡改话语的边界伪影，GitHub 仓库仅提供部分参考音频与合成对应样例，完整 199,773 个合成样本与约 200 万音素段的可得性未经证实，不宜外推为普遍听感。欲深究对称 KLD 建模、每音素分类器划分与手工和自监督表示的互补性，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语句级真假标签为何定位不到合成器的薄弱音素

音频伪造检测长期依赖整句层面的真假判断，ASVspoof 与 MLAAD 等大规模语料提供了充足的真实与合成语句，却没有给出音素边界或时间戳。检测模型因此只能学习整句统计平均，无法回答哪一个元音或辅音更容易暴露合成痕迹，也难以把自然度差异归因到具体的发音动作。已有音素感知研究提示双元音、擦音与浊音段更具可分性，但缺少可复现的对齐标注，复现与对比都受限制。

#### 自然度感知与安全压力

自然度本身是多维且主观的感受，早期合成器带有明显的机械感，听众依靠基频与节奏等韵律线索即可分辨。近年生成式文本转语音与声音转换系统显著提升了可懂度与流畅度，听辨难度上升，语音生物认证与口语虚假信息治理同时承压。论文回顾了 ASVspoof 2021 年增设伪造检测任务，以及后续真实场景挑战赛覆盖背景干扰与片段拼接等做法，指出参赛目标多为超越已有基线，而对现象本身的声学剖析不足。

#### 切到音素层的动机

论文把切入点放在音素层，动机是尽量压住词汇与句法带来的语言可变性，直接比较相同音素在真实与合成实现中的分布。作者假设生成模型对不同音素的建模能力并不均匀，有的音素接近自然语音，有的音素存在系统性偏差。若能度量这种不均匀性，就可以为检测器选择更具判别力的音素，并为自然度评分提供可解释的中间量。研究关注语速、强度范围、发音速率与平均音节时长等与自然度相关的参数在音素层的表现，设想未来由内部提取器直接计算新的自然度分值。

这种思路把语言内容与发音实现分开处理。文本与说话人身份决定发什么音，声学实现决定发得像不像。音素切分固定了比较单位，使频谱包络、能量起伏与时序过渡的差异不再被句长与词频差异淹没。对数梅尔频谱与线性频率倒谱系数侧重刻画包络与共振峰细节，自监督表示侧重刻画高层语音结构，两类表示对照使用，可以区分粗粒度失真与细粒度发音偏差，为后文按元音与辅音分别统计发散奠定基础。

#### 平行资源与验证思路

为此需要平行语料与对齐边界：同一文本内容既有真实录音，又有多个合成系统的对应版本，且每一句话都切分到音素起止时间。论文选用 LibriSpeech 中 100 小时子集作为真实参照，选用 MeloTTS、XTTS v2、Chatterbox TTS、VITS TTS 共 4 种文本转语音系统，以及 Chatterbox VC、FreeVC 与 StarGAN VC 共 3 种声音转换系统生成平行合成语音，并以蒙特利尔强制对齐器获得音素级 TextGrid。合成音频统一重采样到 16 kHz，需要外部音色时以 VCTK 中 5 男 5 女共 10 位说话人作参考，内置音色的系统则直接使用自带音色，且未刻意克隆原始说话人。

验证思路分为三层分工。对齐层采用美国英语 ARPAbet 声学模型与发音词典，去掉重音标记后以维特比强制对齐产生边界，抽查少量 TextGrid 确认质量。度量层把每类音素的真实与合成嵌入分别建模为多维高斯分布，以对称 KLD 度量分布距离，距离越大表示失配越明显。决策层在每种特征与每个合成系统下为 39 类音素各训练逻辑回归与支持向量机，共 78 个独立分类器，以准确率度量实际可检性，再以皮尔逊相关检验发散与准确率是否同向变化。

### 七系统平行语料如何从同一批文本与音频长出来

PhonemeDF 以 LibriSpeech 100 小时子集为源头，共 28,539 条真实语句，平均时长 12.69 s，总计 100 小时。文本转语音支路直接取转录文本作为输入，覆盖 MeloTTS、XTTS v2、Chatterbox TTS 与 VITS TTS 共 4 个系统。声音转换支路以真实音频作为输入，覆盖 Chatterbox VC、FreeVC 与 StarGAN VC 共 3 个系统。两条支路共同构成 7 个平行合成子集。

说话人控制采用折中方案：MeloTTS 与 VITS TTS 使用系统内置音色，缺少内置音色的系统则用来自 VCTK 的 10 位参考说话人调理，男女各 5 位，以保证音色多样且跨系统一致。作者明确说明没有尝试克隆原始 LibriSpeech 说话人，因此平行主要体现在内容一致，而非说话人身份一致。所有合成文件统一重采样至 16 kHz，避免采样率差异污染后续特征。

下图展示了从开放语音库到 7 个存储单元的完整走向，文本与音频分流进入两组合成器，再汇合经过重采样与强制对齐。阅读时可沿箭头追踪数据如何从左侧单一来源分裂为 7 路，又在对齐阶段重新配上时间边界。

[![原论文 Figure 1：Overview of the dataset creation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-1.png)

*论文图 1：数据集构建流程：文本与真实音频分别经 7 种合成系统生成语音后重采样并由强制对齐器输出边界（原论文 Figure 1）。*

像素显示左侧 OpenSLR 圆柱体分出 transcripts 与 real audio 两条箭头，分别指向 4 块文本转语音矩形与 3 块声音转换矩形。每块矩形后均标注 synthetic audio 波形图标，汇合后经过 Resampling 灰色块与标有 16 kHz 的波形，再进入红色 MFA 块。MFA 另有一条转录文本箭头汇入，输出标注为 TextGrids 加 synthetic audio，并扇出至右侧 7 个颜色不同的圆柱体。这一结构说明对齐所需的音频与文本是独立输入，而非合成器内部副产品。

对齐采用 Montreal Forced Aligner，声学模型为预训练美式英语 ARPAbet 模型 english_us_arpa，词典为配套发音词典。选择 ARPAbet 是为了与 LibriSpeech 标注兼容，避免额外的音素映射或字形到音素推断。处理时去除重音后缀，将 AA0、AA1 与 AA2 统一为 AA，以降低稀疏性并聚焦声学特性。MFA 通过 Viterbi 强制对齐输出含音素标签与起止时间的 TextGrid。数据集最终包含 199,773 条合成语音，平均时长 11.37 s，总计约 730 小时，每个合成子集规模与真实集一一对应。

### 从波形到每音素一个向量再到分布距离与分类器

评测只用受控子集以控制计算量：从 LibriSpeech 部分选取 1,000 条真实语句及其在 7 个系统中的合成对应，保证 251 位说话人均有代表。每个语句的 TextGrid 给出音素边界，波形据此切分为音素级音频单元。示例 TextGrid 将 northanger 一词切分为 N、AO2、R、TH、AE1、NG 与 ER0 等片段，上方配有波形、导出频谱与基频曲线，直观呈现边界如何落在能量与共振峰变化处。

参数化分为手工与自监督两类。手工特征中对数梅尔谱使用 80 个 Mel 滤波器组、512 点 FFT 与 10 ms 跳长，线性频率倒谱系数取 20 个系数且帧参数相同。自监督嵌入采用 WavLM 与 wav2vec 2.0，均在 16 kHz 下以 25 ms 窗长与 20 ms 跳长输出每帧 1,024 维隐状态。两类特征均在音素段内按帧做均值池化，使时长不等的音素最终坍缩为一个向量。

以 1 秒 16 kHz 输入为例，采样点为 16,000 个。手工支路按 10 ms 跳长约产生 100 帧，每帧 80 维或 20 维，再按该秒内各音素的起止帧分别平均。自监督支路按 20 ms 跳长约产生 50 帧，每帧 1,024 维，同样按音素边界分段平均。原文未披露卷积下采样后的精确帧数与填充处理，因此此处为按窗跳长推算的标称值，实际帧数以实现为准。

下图展示了真实与合成双路如何从切分走向统计量与判别模型，阅读时可先看左右两路的切分位置，再看中部向量化，最后看右侧的距离与分类分支。

[![原论文 Figure 2：Per-phoneme evaluation pipeline for real vs. synthetic discrimination.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-2.png)

*论文图 2：按音素评测流程：切分音素片段后参数化并计算分布距离与分类准确率（原论文 Figure 2）。*

像素显示左侧 Real 与 Synthetic 两个圆柱体各带一条波形，分别进入紫色 Phoneme segmentation 块，块内以 OY 与 TH 为例画出分段线。中部绿色 Speech Parametrization 块内上下各有一个齿轮网络图标，将 TH 与 OY 片段映射为彩色竖条向量。右侧一支汇入标有 Real 与 Fake 两条分布曲线的 KL Divergence 盒，另一支直接进入最右侧 Classifier 长条，条内深色点为真实样本、黄色点为伪造样本，并以斜向分界面示意 TH 音素的二分类。这一布局强调同一音素同时接受统计距离与判别准确率两种检验。

统计距离把每个音素的真实与合成嵌入分别建模为多变量高斯分布，记为 NR 与 NS，均值向量与协方差矩阵分别估计。由于 KLD 非对称，论文取双向平均得到对称散度 Dsym，数值越大表示两分布差异越大，越小表示合成越接近真实。作者假设差异大的音素更容易被分类器分开。分类器采用逻辑回归与支持向量机，对 39 个音素分别训练二分类器，每种特征与每个系统对应 78 个独立分类器。准确率衡量实际可检测性，Pearson 相关系数 r 衡量跨音素的 KLD 与准确率是否线性同变，原假设为 r 等于 0，并报告 p 值。

### 手工特征差异大且可检，自监督特征差异小且规律反转

公平性前提需要先说明：比较基于内容平行的真实与合成对，采样率统一为 16 kHz，音素边界来自同一 MFA 流程，评测子集为 1,000 条且说话人均衡。特征维度与池化方式按类别固定，但手工与自监督的帧率与维度不同，因此跨特征的 KLD 绝对值不可直接比较大小，只能比较跨系统排序与元音辅音相对关系。分类器为简单线性模型，未引入深度伪造检测专用结构，结果反映的是当前表示下的线性可分性。

下图汇总了手工特征下元音与辅音的平均 KLD，阅读时先看纵轴数值范围，再对比同一系统内橙蓝两柱高低，最后横向比较 7 个系统的整体高低。

[![原论文 Figure 4：KLD between synthesized and real speech using handcrafted features.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-4.png)

*论文图 4：手工特征下元音与辅音平均 KLD：左为 LFCC，右为对数梅尔谱，各含 7 个系统（原论文 Figure 4）。*

像素显示左子图 LFCC 纵轴至 30 以上，SG-VC 蓝色辅音柱标注 32.9，FreeVC 蓝色柱标注 29.6，显著高于同系统橙色柱 14.4 与 15.3。右子图 LogSpec 纵轴同样至 30 以上，MeloTTS 橙色元音柱标注 31.6，SG-VC 橙色柱标注 28.2，而 VITS TTS 两柱仅标注 4.0 与 4.1。两子图均以橙色表示元音、蓝色表示辅音，图例与柱色一致，不存在反转。这一形态说明声音转换系统在手工频谱上留下更重的瞬态与摩擦能量痕迹，而 VITS TTS 最接近真实。

具体而言，LFCC 下 SG-VC 辅音 32.9、元音 14.4，FreeVC 辅音 29.6、元音 15.3，MeloTTS 元音 13.1、辅音 13.6，XTTS v2 元音 16.0、辅音 11.7，VITS TTS 元音 1.1、辅音 1.8。LogSpec 下 MeloTTS 元音 31.6、辅音 20.3，SG-VC 元音 28.2、辅音 21.5，XTTS v2 元音 20.9、辅音 12.0，VITS TTS 元音 4.0、辅音 4.1。总体上辅音在声音转换系统中发散更大，文本转语音系统则元音与辅音交替占优，LogSpec 数值普遍高于 LFCC，说明表示选择显著改变差异的放大倍数。

自监督表示的平均 KLD 明显收缩。Wav2vec 2.0 下 MeloTTS 元音 6.7、辅音 5.9 为最高，VITS TTS 两类均为 2.5 为最低，其余系统多在 2.6 至 5.8 之间。WavLM 下 MeloTTS 元音 10.5、辅音 11.5，XTTS v2 元音 10.7、辅音 9.9，Chatterbox TTS 元音 9.9、辅音 8.6，VITS TTS 元音 5.1、辅音 4.8，Chatterbox VC 元音 3.7、辅音 6.1，FreeVC 元音 4.0、辅音 6.1，SG-VC 元音 7.6、辅音 6.5。数值区间落在 3 至 12 左右，远小于手工特征的 10 至 33 量级，符合自监督嵌入更关注高层音位结构而非原始频谱伪影的解释。

下面两张精简表展示辅音上 KLD 与分类准确率的 Pearson 相关性，分别对应手工特征的两种表示。表前可先注意行均为 7 个系统，列为逻辑回归与支持向量机的 r 与 p 值。

| System | LR r | LR p-value | SVM r | SVM p-value |
| --- | --- | --- | --- | --- |
| Melo TTS | 0.79 | 4.28E-06 | 0.78 | 5.99E-06 |
| XTTS v2 | 0.76 | 1.47E-05 | 0.76 | 1.69E-05 |
| Ch-TTS | 0.85 | 1.11E-07 | 0.85 | 1.38E-07 |
| VITS TTS | 0.65 | 5.79E-04 | 0.66 | 5.08E-04 |
| Ch-VC | 0.88 | 1.22E-08 | 0.84 | 2.92E-07 |
| Free VC | 0.65 | 6.37E-04 | 0.66 | 5.12E-04 |
| SG-VC | 0.82 | 1.16E-06 | 0.82 | 1.21E-06 |

上表为基于 LFCC 的辅音结果，逻辑回归 r 在 0.65 至 0.88 之间，支持向量机 r 在 0.66 至 0.85 之间，p 值多为 1.11E-07 至 6.37E-04 量级。其中 Ch-VC 逻辑回归 r 为 0.88，Ch-TTS 为 0.85，SG-VC 为 0.82，MeloTTS 为 0.79，均达到强正相关且显著。这意味着在该表示下分布差异越大的辅音，线性分类准确率越高，验证了 KLD 可指示判别性音素的假设。

| System | LR r | LR p-value | SVM r | SVM p-value |
| --- | --- | --- | --- | --- |
| Melo TTS | 0.41 | 0.046255 | 0.56 | 4.82E-03 |
| XTTS v2 | 0.62 | 1.29E-03 | 0.55 | 4.94E-03 |
| Ch-TTS | 0.57 | 3.70E-03 | 0.54 | 6.44E-03 |
| VITS TTS | 0.00 | 0.997485 | -0.17 | 0.428621 |
| Ch-VC | 0.74 | 3.57E-05 | 0.69 | 1.86E-04 |
| Free VC | 0.61 | 1.72E-03 | 0.63 | 9.98E-04 |
| SG-VC | 0.63 | 8.65E-04 | 0.71 | 1.04E-04 |

上表为基于对数梅尔谱的辅音结果，正相关依然存在但强度分化。Ch-VC 逻辑回归 r 为 0.74，SG-VC 为 0.63，FreeVC 为 0.61，XTTS v2 为 0.62，而 VITS TTS 逻辑回归 r 为 0.00、p 值为 0.997485，支持向量机 r 为 -0.17、p 值为 0.428621，基本无相关且不显著。这与 VITS TTS 在手工特征下 KLD 极低的现象一致：当合成与真实分布几乎重合时，跨音素的微小差异不再能预测分类难易，出现未胜出项。

### 相关性方向反转与极端音素揭示的合成短板

把特征换成自监督嵌入后，KLD 与准确率的关系发生反转。下面两张精简表分别对应 wav2vec 2.0 与 WavLM 的辅音结果，阅读时重点看 r 的符号由正转负，以及 p 值是否支持显著性判断。

| System | LR r | LR p-value | SVM r | SVM p-value |
| --- | --- | --- | --- | --- |
| Melo TTS | -0.50 | 0.013894 | -0.59 | 2.19E-03 |
| XTTS v2 | 0.31 | 0.134920 | 0.02 | 0.908695 |
| Ch-TTS | -0.43 | 0.036489 | -0.25 | 0.232014 |
| VITS TTS | -0.56 | 4.25E-03 | -0.16 | 0.443928 |
| Ch-VC | -0.38 | 0.069623 | -0.35 | 0.090622 |
| Free VC | -0.29 | 0.173695 | -0.01 | 0.963936 |
| SG-VC | -0.59 | 2.61E-03 | -0.43 | 0.038125 |

上表为基于 wav2vec 2.0 的辅音结果，多数系统 r 为负或接近零。MeloTTS 逻辑回归 r 为 -0.50、p 值为 0.013894，SG-VC 为 -0.59、p 值为 2.61E-03，Ch-TTS 为 -0.43、p 值为 0.036489，VITS TTS 为 -0.56、p 值为 4.25E-03。XTTS v2 逻辑回归 r 为 0.31、p 值为 0.134920，并不显著。负相关表示分布差异更大的音素反而准确率更低，说明该空间下的距离不再对应线性可分方向，可能混入了与真假无关的说话人或内容变化。

| System | LR r | LR p-value | SVM r | SVM p-value |
| --- | --- | --- | --- | --- |
| Melo TTS | -0.79 | 4.18E-06 | -0.74 | 3.43E-05 |
| XTTS v2 | -0.60 | 1.93E-03 | -0.60 | 1.89E-03 |
| Ch-TTS | -0.56 | 4.76E-03 | -0.61 | 1.44E-03 |
| VITS TTS | -0.78 | 7.42E-06 | -0.73 | 5.40E-05 |
| Ch-VC | -0.58 | 3.19E-03 | -0.53 | 8.13E-03 |
| Free VC | -0.33 | 0.115046 | -0.44 | 0.032071 |
| SG-VC | -0.80 | 2.82E-06 | -0.75 | 2.55E-05 |

上表为基于 WavLM 的辅音结果，负相关更强且更一致。MeloTTS 逻辑回归 r 为 -0.79、p 值为 4.18E-06，SG-VC 为 -0.80、p 值为 2.82E-06，VITS TTS 为 -0.78、p 值为 7.42E-06，XTTS v2 为 -0.60、p 值为 1.93E-03，Chatterbox 相关系统亦为 -0.33 至 -0.61。原文完整 Table 9（本精简表已展示全部 7 行，此处不再复述未展示的元音表）进一步显示元音侧同样偏弱或为负，因此不能把手工特征下的正相关结论直接推广到自监督表示。

下图把视角从平均值下沉到单个音素，左侧对比元音 AH 与 OY，右侧对比辅音 T 与 ZH，阅读时先看蓝色矮柱与橙色高柱的落差，再看同一音素跨 7 个系统的稳定性。

[![原论文 Figure 6：Lowest and highest KLD scores for (a) WavLM vowel representation and (b) WavLM consonant…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/e2fb5dfb273a/figure-6.png)

*论文图 6：WavLM 下差异最小与最大音素对比：左为元音 AH 与 OY，右为辅音 T 与 ZH（原论文 Figure 6）。*

像素显示左子图蓝色 AH 柱标注 0.92 至 3.75，橙色 OY 柱在 MeloTTS 高达 46.17，在其余系统为 15.17 至 27.90，始终高出一个量级。右子图蓝色 T 柱标注 1.46 至 6.19，橙色 ZH 柱在 MeloTTS 高达 83.08，在其余系统为 39.89 至 47.87，同样稳定高企。两子图纵轴分别为 50 与 80 量级，横轴均为 7 个系统，颜色图例一致。这一形态说明动态双元音的共振峰轨迹与擦音的高频噪声最难被现有合成器复刻，而稳态单元音 AH 与塞音 T 的闭合爆破相对容易逼近。

跨系统与跨特征的排序进一步归纳为 3 类高判别群体：双元音如 OY、EY、AW 与 AY，擦音如 SH、S 与 ZH，爆破音如 P、B 与 T。手工频谱更突出前两类的宽带噪声与频谱不规则，自监督嵌入更突出爆破音的瞬态时序线索。系统层面 StarGAN VC 与 MeloTTS 偏离真实最远，VITS TTS 最近。需要强调的是，该排序来自统计发散与线性准确率，未经过人工听测验证，缺听众数与置信区间的支撑，也未报告方差与失效样例，因此只能作为筛选候选音素的依据，不能等同于感知自然度排序。

### 仅英语与七系统条件下的结论边界与复现前提

结论成立依赖若干未放宽的前提。语料仅为英语朗读，来源为特定录音条件下的 LibriSpeech，说话人、环境与朗读风格偏差会进入真实分布。合成侧仅覆盖 4 种文本转语音与 3 种声音转换系统，未包含带背景噪声与拼接篡改等真实攻击场景。对齐依赖强制对齐，边界存在小误差，论文仅抽查少量 TextGrid，未量化误差对短音素池化的影响。

#### 方法与评测的适用范围

方法侧同样受限。特征仅比较对数梅尔频谱、线性频率倒谱系数、WavLM 与 wav2vec 2.0 共 4 种表示，分类器仅为逻辑回归与支持向量机，未测试频谱时序图网络等深度检测器。评测聚焦统计发散与分类准确率，没有开展 MOS（平均意见分）听测，分布差异与人耳感知的对应关系未经验证。VITS TTS 在手工特征下相关性接近零的负结果恰好提醒，当合成足够逼真时，距离越大越好检不再成立。自监督表示上甚至出现弱相关与强负相关，说明同一距离在不同表示空间含义不同。

两类特征的分工差异值得单独说明。手工频谱直接保留包络与能量细节，对擦音湍流、双元音共振峰过渡等粗粒度失配敏感，因而发散越大往往对应越高的线性可分性。自监督嵌入经过大量语音数据预训练，更强调音类结构，对通道与细微频谱伪影相对不敏感，发散增大未必带来准确率提升，甚至出现方向相反的变化。这一对照解释了为何同一批音素在不同表示下排序不同，也说明检测器选型不能只看距离大小，还需考虑表示空间的归纳偏置与分类器容量。

#### 数据规模与复现要点

复现需要区分三件事。数据层面原文报告 28,539 条真实对应 199,773 条合成，总计约 730 小时，并给出代码仓库链接。权重层面 7 个合成模型多为外部开源模型，论文未说明具体版本与采样配置细节，合成音频统一重采样到 16 kHz，以保持各系统采样率一致。系统层面从文本到 TextGrid 的完整流程可按描述重建，实验为控制计算量仅取 1,000 条真实语句及其平行合成版本，覆盖 251 位说话人，但计算硬件、训练步数与推理耗时等均未披露，附录亦未提供补充证明或许可说明。

对齐与切分细节决定了复现一致性。词典采用美国英语 ARPAbet 体系，重音标记归并后再做维特比强制对齐，避免引入额外的字音转换误差。手工特征取 80 个梅尔滤波器、512 点快速傅里叶变换与 10 毫秒帧移，线性频率倒谱系数取 20 维并沿用相同参数，自监督嵌入按 25 毫秒窗长、20 毫秒帧移逐帧提取 1024 维向量，再按边界取平均得到音素级向量。子集构造强调说话人覆盖均衡，而非单纯随机抽句，这使 1,000 条规模仍能保留 251 位说话人的多样性，但也意味着完整 100 小时上的结论需谨慎外推。

#### 工程取舍与后续方向

工程选型上，若目标是可解释的伪造线索筛查，可优先在手工频谱上关注双元音与擦音，并用对称发散排序候选音素，再以线性分类器验证。若目标是构建鲁棒检测器，不宜单独依赖自监督空间的发散大小做难易判断，因为该空间呈现弱相关甚至强负相关，需要结合跨特征互补与非线性建模。结合论文报告的实例来看，MeloTTS 在 OY 与 ZH 上的发散明显高于 VITS TTS，而 VITS TTS 整体更接近真实语音，这种系统级差异为优先排查对象提供了依据。

后续方向强调互补而非单一指标取胜。手工特征擅长放大频谱失配，自监督特征擅长捕捉瞬态与时序不一致，两者结合有望同时覆盖持续湍流、快速爆破与复杂过渡 3 类伪影。论文亦指出音素交界可能藏有拼接痕迹，跨音素建模与图结构方法值得进一步探索。任何扩展都应在更多语种、更多录音条件与更多新式合成系统上重复对称发散与分类对照，并补上听感验证，才能把统计差异真正换算为可部署的自然度依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频统一至 16 kHz；手工特征 512 点 FFT、10 ms 跳长，LogSpec 为 80 个频带、LFCC 为 20 个系数；自监督嵌入 25 ms 窗长、20 ms 跳长、每帧 1,024 维；按音素边界均值池化；原文未披露码率与前瞻延迟。
- **训练与评测数据**：真实语音取 LibriSpeech 100 小时子集 28,539 条，覆盖 251 位说话人；合成侧为 4 种文本转语音与 3 种声音转换系统各生成 28,539 条，共 199,773 条约 730 小时；评测用 1,000 条真实语音及其平行合成对应，构造时兼顾说话人均衡。
- **算力与训练耗时**：原文未披露训练与评测所用 GPU 或 CPU 型号、数量与耗时。
- **核心超参数与配置**：MFA 采用 english_us_arpa 声学模型与 ARPAbet 词典并去除重音标记；每种特征与每个系统训练 39 个音素乘 2 种分类器共 78 个二分类器，分类器为逻辑回归与支持向量机；评测指标为对称 KLD、准确率与 Pearson 相关系数及 p 值。
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存开销，仅报告 KLD 数值与分类相关性。
- **开源产物与协议状态**：原文给出 GitHub 链接并称提供部分参考音频与合成对应，本次来源核验未确认代码、权重与完整数据可用，不视为已验证公开。
- **附录与补充材料要点**：原文无独立附录；参考文献列出 7 种合成系统与 MFA、WavLM、wav2vec 2.0 来源；局限性在正文伦理声明节集中说明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.5/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 5.9/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.5/10
- 排名：后50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.469`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.469/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.469.pdf)
- DOI：`10.18653/v1/2026.lrec-1.469`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建28,539条真音平行7系统的199,773合成样本并以MFA输出TextGrid音素边界，固定文本抑制语言可变性。

- 核心优势：在4种表示下报告对称KLD、每音素LR准确率及跨39音素Pearson相关与p值，并保留VITS近零与WavLM强负等负结果对照。

- 核心优势：以OY达46.17对AH的0.92至3.75、ZH达83.08对T的1.46至6.19定位双元音与擦音更难合成的具体线索。

- 主要短板：表1总时长与分项合计、正文-0.83与表9-0.80、5.3节平均KLD与图示最大值重合三处字面出入原文未解释。

- 主要短板：以KLD与分类准确率支撑自然度排序却无人工MOS且未报告UTMOS等代理指标，未验证跨系统泛化且仅用1000条子集。

- 主要短板：未提及代码与复现脚本，GitHub仅称部分参考音频及合成样例可获取，完整199,773样本与约200万音素段可得性未经证实。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
