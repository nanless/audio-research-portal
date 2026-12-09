---
title: "M3-TTS: Native Two-Stream Multi-Modal Diffusion Transformer for Zero-Shot Speech Synthesis"
date: 2026-12-01
draft: false
description: "针对非自回归零样本合成中文本与语音时长错配及参考注入低效问题，M3-TTS 以原生双流联合注意力加调制式声学提示实现掩码声学建模，在 Seed-TTS 上以 1.52% 英文 WER 与 1.35% 中文 CER 达到可懂度最优，代价是 Mel-VAE 提速至 RTF 0.12 时说话人相似度回落。"
tags: ["注意力机制", "流匹配", "零样本", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "原生双流扩散做零样本语音合成：对应学习与声学细化的分工"
paper_digest_original_title: "M3-TTS: Native Two-Stream Multi-Modal Diffusion Transformer for Zero-Shot Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.240"
paper_digest_workbench_source_sha256: "1b81d76e6872421b56f52ec4650e2aa611c4fb0a0f5a3b4cfbd90ab556fb9c6a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.240/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.240.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对非自回归零样本合成中文本与语音时长错配及参考注入低效问题，M3-TTS 以原生双流联合注意力加调制式声学提示实现掩码声学建模，在 Seed-TTS 上以 1.52% 英文 WER 与 1.35% 中文 CER 达到可懂度最优，代价是 Mel-VAE 提速至 RTF 0.12 时说话人相似度回落。"
paper_digest_reader_sections: [{"heading":"短参考零样本合成要同时解开时长错配与音色保持","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双阶段多模态扩散总体流程与两种声学空间","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"联合注意力分工与调制式提示的互补设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Seed-TTS 可懂度领先与效率权衡的成立条件","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"主观听测区间重叠与注意力定性证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"对齐与条件注入消融揭示的速度与质量来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"短句评估与时长启发式的边界及复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Xiaopeng Wang"},{"affiliations":["Kling AI, Kuaishou Technology, Beijing, China"],"name":"Chunyu Qiang"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Ruibo Fu"},{"affiliations":["Beijing National Research Center for Information Science and Technology"],"name":"Zhengqi Wen"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Yuxin Guo"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Xuefei Liu"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Yukun Liu"},{"affiliations":["Kling AI, Kuaishou Technology, Beijing, China"],"name":"Yuzhe Liang"},{"affiliations":["Kling AI, Kuaishou Technology, Beijing, China"],"name":"Kang Yin"},{"affiliations":["Kling AI, Kuaishou Technology, Beijing, China"],"name":"Teng Ma"},{"affiliations":["Kling AI, Kuaishou Technology, Beijing, China"],"name":"Yushen Chen"},{"affiliations":["Department of EEE, The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Yuankun Xie"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Chenxing Li"},{"affiliations":["School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China"],"name":"Changsheng Li"}]
paper_digest_abstract_sha256: "e0869a5e155ebe2919f62615ff1d11fbcf1aaf0a68a6de78179ff0c48ba0a793"
paper_digest_sidecars: {"citation.bib":{"sha256":"d5519a5f1c92de200b137343bd5c4c5a95b52eab77c9b0e3b53aebe8f47da00a","url":"/audio-research-portal/client/papers/2026-12-01/conference-304eb9e9b00883e5951d2a34/citation.bib"},"citation.json":{"sha256":"dcc97e7b7e99b7284c57b1e99ece8a26acb27d52a24ef1b32dd86f0fc9b07637","url":"/audio-research-portal/client/papers/2026-12-01/conference-304eb9e9b00883e5951d2a34/citation.json"},"citation.ris":{"sha256":"03940394119b99c40befd030c9020f0d09614dc2ad57b857fe663d21369d7e7c","url":"/audio-research-portal/client/papers/2026-12-01/conference-304eb9e9b00883e5951d2a34/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"23e77e4746757d9110d4f6d398795f0a8d8765d21816aa2550237c46036c069d","url":"/audio-research-portal/client/papers/2026-12-01/conference-304eb9e9b00883e5951d2a34/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.240"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.240"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.240"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.240/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.240.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "69c8d752554738879560fe58569710e41bfefd9c4a9237cdd5a53c4b730ed9c4"
paper_digest_api_reader_plan_sha256: "71c5f87e52b8c526b27fe39236510b7c3f4a59a0a48c6fbafc74dfb6555b7190"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5c72006ea734d01c1b5d1eb5fddf4e690345c410733bfa22a07b8c628198501f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f7dab9acd749392bd99077850b99727b32bb11a794e159997e17b2dd994e0b2f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5e2c991ebcf7080f84fdec0762fd81579e4ef188dd97028099fa93995291a121"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fd615c60cb5d08358e733f9da180bfdf284130d02b04d23a7f3a37ca4ef7413f"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"setting","id":"setting.zero-shot","label":"零样本"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 原生双流扩散做零样本语音合成：对应学习与声学细化的分工

> 英文题目：*M3-TTS: Native Two-Stream Multi-Modal Diffusion Transformer for Zero-Shot Speech Synthesis*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.240`
> DOI：`10.18653/v1/2026.findings-emnlp.240`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.240/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.240.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.2/10 | 技术严谨 7.2/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xiaopeng Wang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Chunyu Qiang：Kling AI, Kuaishou Technology, Beijing, China
- Ruibo Fu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Zhengqi Wen：Beijing National Research Center for Information Science and Technology
- Yuxin Guo：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Xuefei Liu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Yukun Liu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Yuzhe Liang：Kling AI, Kuaishou Technology, Beijing, China
- Kang Yin：Kling AI, Kuaishou Technology, Beijing, China
- Teng Ma：Kling AI, Kuaishou Technology, Beijing, China
- Yushen Chen：Kling AI, Kuaishou Technology, Beijing, China
- Yuankun Xie：Department of EEE, The Hong Kong Polytechnic University, Hong Kong SAR, China
- Chenxing Li：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Changsheng Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 零样本文本到语音合成以目标文本与一段短参考语音及其转写为输入，输出保留说话人音色与声学风格的目标波形。现有非自回归路线为弥合语言词元与声学帧天然长度不一，常先把文本膨胀为帧级支架，如时长预测、填充词元补齐或平均上采样，再送入主生成器，或以特征拼接与交叉注意力把一侧模态当作外部条件。这种预处理在交互前已引入冗余词元、额外计算或预设对齐偏置，且两侧难以在同一注意力空间对称互查，而自回归逐词元解码又受限于推理效率与误差累积。

**核心思路与方法架构：** 与最接近的填充补齐基线相比，M3-TTS 的实质增量是保留双流原生长度并以打包联合自注意力学习软对齐，保留调制式提示而不扩展序列，再分工精修。单条样本的变换为目标文本经自定义英中拼音词表与文本编码器得到文本流，波形经 FBank 提取或 Mel-VAE 编码得到声学流，其中 Mel-VAE 遵循 VQ-CTAP 设计，提供 2 倍时间压缩与 2.5 倍维度压缩，将特征维从 100 降至 40。主干为 16 层多模态扩散 Transformer，含 4 层 Joint-DiT 与 12 层 audio-only DiT，隐维度为 1024，16 个注意力头，查询与键经 RMS 归一化。文本与语音经各自嵌入、投影与 RoPE 位置编码后按有效词元打包为一个联合序列做共享点积注意力，之后拆包仅保留语音分支。语音分支同时受掩码声学条件与扩散时间步调制，文本分支仅受时间步调制。训练以条件流匹配学习插值路径速度，推理以 32 步定步长常微分方程求解器加分类器无关引导生成提示加目标全长轨迹，再恢复提示区并裁剪目标段经 BigVGAN 声码器合成波形。

**关键实验与核心代价：** 在 24 kHz Seed-TTS 测试集上，以 Whisper-large-v3 测英语 WER、Paraformer-zh 测中文 CER、ECAPA-TDNN 测说话人相似度（SIM-o，越高越好 ↑）、UTMOS（越高越好 ↑）估计自然度，双盲听测报告主观自然度平均意见分（NMOS，越高越好 ↑）与主观质量平均意见分（QMOS，越高越好 ↑），并以实时率（RTF，越低越好 ↓）衡量效率。FBank 版 M3-TTS 英语 WER 为 1.52%，低于 ZipVoice 的 1.70% 与 F5-TTS 的 1.85%，中文 CER 为 1.35%，低于 ZipVoice 的 1.40% 与 F5-TTS 的 1.53%，中文 SIM-o 为 0.764，高于 ZipVoice 的 0.751，中文 UTMOS 为 3.16，高于 ZipVoice 的 3.15，而英语 SIM-o 为 0.690，低于 E2-TTS 的 0.706，英语 UTMOS 为 3.80，低于 ZipVoice 的 3.82。主观上 M3-TTS NMOS 为 3.77 ± 0.12，QMOS 为 3.95 ± 0.11，与 ZipVoice 与 F5-TTS 置信区间重叠。Mel-VAE 版 RTF 降至 0.12，低于 FBank 版的 0.23 与 F5-TTS 的 0.31，英语与中文错误率分别为 1.37% 与 1.32%，但说话人相似度降至 0.64 与 0.70。消融显示原生双流在可懂度与效率上优于上采样、填充与交叉注意力，AdaLN 提示在相似度与 RTF 上优于拼接、交叉注意力与全局向量。

**适用边界与深读导览：** 结论成立前提是短句朗读、参考转写可用且目标总长可用比例启发估计，未覆盖多语言、表现力风格、噪声参考与长时生成，Mel-VAE 的效率收益以说话人相似度回落为代价。论文给出代码仓库链接并称代码与演示将公开，属未来开放承诺，正文未提供可核对的在线演示结果。欲深究打包注意力与调制公式及消融数值，可查阅下方方法概述和架构及实验结果对应小节与表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/WWWWxp/M3-TTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短参考零样本合成要同时解开时长错配与音色保持

零样本文字转语音要求模型仅依据一段很短的参考音频及其转写文本，为新的目标文本生成语音，同时保留参考说话人的音色与风格。输入包含参考波形、参考转写文本与目标文本，输出是内容与目标文本一致且听感接近参考人的波形。这一任务把文本与语音的对应学习、说话人保持与声学连贯耦合在一次生成过程中，对未见说话人的泛化能力提出很高要求。

自回归做法逐个生成语音单元，可以刻画丰富的韵律变化，但长句解码速度受限，还可能逐步累积误差。非自回归做法并行生成整段声学轨迹，推理更快，却必须处理语言单元与声学帧原生长度不同的矛盾。文本侧单元较少而语音侧为连续帧序列，模型需要在不扭曲任一时间尺度的前提下让两种信息互相查询。

#### 跨模态长度差异与已有对应做法

已有非自回归做法多用辅助结构先把长度拉齐。时长预测类做法先估计每个语言单元应持续多久，近期扩散或流式做法则采用较弱的替代结构，例如填充单元补齐、文本平均上采样或对齐预处理。这些做法让优化变得可行，但都在主生成器之前把原生文本单元转换为帧级或补齐序列。生成器看到的不再是原始文本，而是被拉长或填补过的序列，因而继承冗余单元、额外计算或预设的对应偏置。

另一类做法把一侧作为外部条件注入另一侧，例如特征拼接或交叉注意力。这类条件表达能力较强，但文本与语音并不在同一个自注意力空间中对称参与，一侧始终是附加分支。这种不对称使对应学习依赖额外的条件分支，而不是由联合注意力直接学到。

#### 原生双流思路的任务切分

M3-TTS 的出发点是保留两种原生长度，让文本与语音直接交互，再把剩余容量留给声学细化，同时用不增加序列长度的方式注入参考信息。3 个 M 分别指多模态文本语音建模、原生多流交互与基于调制的声学提示。自适应联合表示把有效文本单元与有效语音表示打包为同一自注意力序列，联合层学习跨模态对应，纯音频层精修语音轨迹。声学表示空间可用 FBank（滤波器组）特征或紧凑 Mel-VAE（梅尔变分自编码器）隐变量实例化，前者作为 Seed-TTS 对比中的主要配置，后者侧重效率与可懂度的权衡。

### 双阶段多模态扩散总体流程与两种声学空间

M3-TTS 的 3 个 M 分别指多模态文本语音建模、原生多流交互与基于调制的声学提示。主干是 16 层多模态扩散变换器，其中 4 层为联合扩散层，12 层为纯音频扩散层。每层隐维度为 1,024，包含 16 个注意力头并对查询与键做均方根归一化。文本侧采用 F5-TTS 的文本编码器，以 4 层 ConvNeXtV2 处理自定义英文加中文拼音词表的学习嵌入。

训练时模型只看单条话语，把波形转成声学表示并随机遮住一段连续目标区间，文本编码与未遮住的声学表示共同作为条件，学习从含噪输入推断被遮住区间的速度场。推理时输入参考音频、参考文本与目标文本，参考与目标文本拼接为语言条件，参考声学表示填充到估计总长。下文总体图有助于一次看清训练与推理的对应关系。

[![原论文 Figure 1：Overview of M3-TTS: training (left) and inference (right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-1.png)

*论文图 1：训练与推理总体结构：左侧单句掩码补全学习，右侧参考加目标生成，中间为联合与纯音频两阶段（原论文 Figure 1）。*

总体图左侧为训练阶段，底部给出 Hello 示例的文本编码、高斯噪声与声学表示两条路径，中间经打包形成联合序列，再经 4 层联合与 12 层纯音频变换器输出预测速度并只在掩码区间计算流匹配损失。右侧为推理阶段，底部参考文本加目标文本与参考声学表示汇合，经零填充到总长后同样经过两阶段变换器，再由常微分方程求解器迭代 32 步生成目标表示，最后按 Mel-VAE 隐变量或滤波器组特征分别经解码器与声码器合成波形。

声学空间有两种实例化，直接提取的滤波器组特征是 Seed-TTS 主对比的配置，紧凑 Mel-VAE 隐变量遵循 VQ-CTAP 设计并提供 2 倍时间压缩与 2.5 倍维度压缩，维度由 100 降至 40。预训练使用 Emilia 约 95,000 小时英文与中文语音，在 8 张 A100 上以 7.5×10-5 学习率训练。推理总长按参考时长的比例启发式估计，生成后恢复提示区并裁剪目标段，滤波器组直接送声码器，隐变量先经 Mel-VAE 解码器映射回声学特征。

### 联合注意力分工与调制式提示的互补设计

自适应联合表示实现原生双流交互。记文本序列长度为 \(Tt\)，语音表示长度为 \(Ts\)，两者允许不等。2 流先各自嵌入并经各自的查询键值投影，联合层只把有效文本单元与有效语音表示按时间拼接为总长为两者之和的打包序列，再做共享的缩放点积注意力。位置编码在打包前各自施加旋转位置编码，保留各自内部顺序而不强求统一绝对轴。注意力后拆回两支，只有语音支进入后续纯音频细化。主干共设 16 层，其中四层联合层学习跨模态对应，12 层纯音频层专注声学细化，文本流仅在前一阶段参与运算。

#### 打包联合表示与位置处理

联合层中每一帧语音表示可同时查询全部有效文本单元与邻近语音帧，从而在去噪过程中学到柔性对应。随后文本流被丢弃，纯音频层只在语音维度以自注意力精修局部连贯与音色。这种分工使文本容量集中在需要对应学习的前四层，后 12 层专注语音细节。每层隐维度为 1,024，注意力头数为 16 个，查询与键采用均方根归一化。纯音频阶段序列更短且无需处理文本分支，这也是迭代采样开销下降的结构基础。声学表示空间可在直接提取的滤波器组特征与紧凑隐变量两种实例化中选择，后者提供 2 倍时间压缩与 2.5 倍维度压缩。

#### 调制提示与两阶段生成分工

调制式声学提示把掩码声学条件转为语音流的仿射调制参数，而不拼接为新单元。记时间步嵌入为 \(et\)，掩码条件投影为 \(\phi(c)\)，文本侧调制条件仅为时间步，语音侧为两者之和。调制网络预测注意力与前馈两处所需的平移、缩放与残差门，缩放以 \(1 + \Sigma\) 形式作用，门控控制残差贡献。相比拼接方式，调制不增加生成长度，相比交叉注意力，调制不增加额外注意力分支。文本侧不受声学帧直接调制，语音侧始终叠加掩码声学条件与时间步，这种不对称调制保留语言分支的纯洁性。

训练在掩码区间上计算流匹配均方误差，记噪声起点为 \(x0\)，干净声学表示为 \(x1\)，插值路径为两者线性组合，目标速度为两者之差。训练采用单个话语的连续区间掩码，未掩码表示作为说话人与风格上下文，文本流补足缺失的语言内容。推理时将参考转写文本与目标文本拼接为语言条件，将参考声学表示填充至按参考时长比例估计的总长并仅在提示区保留条件，从高斯噪声出发以固定步约 32 步求解常微分方程并使用无分类器引导，随后恢复提示区并裁剪目标段，再经声码器合成波形。若选用紧凑隐变量路径，生成序列先经解码器映射回声学特征再送入声码器。联合层负责建立对应，纯音频层负责声学一致性与音色细化。

### Seed-TTS 可懂度领先与效率权衡的成立条件

评测固定在 24 kHz 的 Seed-TTS 英文与中文子集，可懂度以 Whisper-large-v3 计算英文 WER，以 Paraformer-zh 计算中文 CER，说话人相似度以 ECAPA-TDNN 计算 SIM-o，自然度以 UTMOS 估计，主观另行组织双盲听测，效率以 RTF 报告。对比覆盖 CosyVoice、CosyVoice 2 与 FireRedTTS 3 个自回归系统，以及 E2-TTS、F5-TTS 与 ZipVoice 3 个非自回归系统。除特别说明外 M3-TTS 指滤波器组配置。

#### 客观指标与公平性核查

下表精简自原文完整 Table 2，只保留 3 个非自回归基线与 M3-TTS，突出同为并行生成且可直接运行的对比，完整原文 Table 2（本精简表未列出）还含真值参考与 3 个自回归系统。精简表保留模型类型、双语相似度 SIM-o、错误率 WER / CER (%) 与自然度 UTMOS 共 8 列，便于核对可懂度领先是否以相似度与自然度大幅下降为代价。

| Model | Type | SIM-o ↑ | English WER ↓ | UTMOS ↑ | SIM-o ↑ | Chinese CER ↓ | UTMOS ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TTS | NAR | 0.706 | 2.32 | 3.21 | 0.713 | 1.91 | 2.26 |
| F5-TTS | NAR | 0.664 | 1.85 | 3.72 | 0.750 | 1.53 | 2.93 |
| ZipVoice | NAR | 0.697 | 1.70 | 3.82 | 0.751 | 1.40 | 3.15 |
| M3-TTS | NAR | 0.690 | 1.52 | 3.80 | 0.764 | 1.35 | 3.16 |

精简表显示 M3-TTS 英文 WER 为 1.52%，低于 ZipVoice 的 1.70% 与 F5-TTS 的 1.85%，中文 CER 为 1.35%，低于 ZipVoice 的 1.40% 与 F5-TTS 的 1.53%，两项均为展示行中最低。中文 SIM-o 为 0.764，中文 UTMOS 为 3.16，均为展示行中最高。英文 SIM-o 为 0.690，低于 E2-TTS 的 0.706，英文 UTMOS 为 3.80，低于 ZipVoice 的 3.82，说明并非所有列最优。真值在原文完整 Table 2（本精简表未列出）中仍明显领先，不作为模型基线。

下图把 F5-TTS 滤波器组、M3-TTS 滤波器组与 M3-TTS Mel-VAE 放在同一声码器下比较，像素中上半为原表截图，下半为 3 个柱状面板，金色描边与星号标出每组最优，纵轴方向已按越低越好或越高越好分别标注。读图时先看纵轴与星号位置，再比较蓝绿灰三色的高低顺序。

[![原论文 Figure 2：Representation trade-off among F5-TTS with FBank features, M3-TTS with FBank features, and M3-TTS…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-2.png)

*论文图 2：三种配置在推理速度、发音错误率与说话人相似度上的权衡对比，金色描边标出每组最优（原论文 Figure 2）。*

像素显示左侧 RTF 由 0.31 降至 0.23 再降至 0.12，绿色 Mel-VAE 最矮并带星号。中部英文错误率由 1.85% 降至 1.52% 再降至 1.37%，中文由 1.53% 降至 1.35% 再降至 1.32%，两次均为绿色最低。右侧相似度英文由 0.66 升至 0.69 再回落至 0.64，中文由 0.75 升至 0.76 再回落至 0.70，蓝色滤波器组最高而绿色最低。结论是紧凑隐变量提升速度与可懂度，但以相似度下降为代价。

### 主观听测区间重叠与注意力定性证据

主观部分只对部分系统组织双盲听测，自然度 NMOS 与质量 QMOS 均带置信区间，样本与听众规模原文未披露具体数字。下表为原文 Table 3 的完整转写，保留全部行列与数值精度，± 符号在原解析中独占一列，此处按原矩阵如实保留而不合并，表头单位方向沿用原文。转写形式避免精简带来的极值误读，数值比较需结合区间重叠判断。

| Model | NMOS |  | ↑ | QMOS |  | ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Ground Truth | 3.83 |  | 0.09 | 3.99 |  | 0.08 |
|  |  | ± |  |  | ± |  |
| F5-TTS | 3.72 |  | 0.19 | 3.87 |  | 0.17 |
|  |  | ± |  |  | ± |  |
| ZipVoice | 3.75 |  | 0.14 | 3.94 |  | 0.12 |
|  |  | ± |  |  | ± |  |
| M3-TTS | 3.77 |  | 0.12 | 3.95 |  | 0.11 |
|  |  | ± |  |  | ± |  |

转写表显示 M3-TTS 的 NMOS 为 3.77，正负 0.12，QMOS 为 3.95，正负 0.11，数值上略高于 F5-TTS 的 3.72 正负 0.19 与 3.87 正负 0.17，也略高于 ZipVoice 的部分均值但区间高度重叠。原文据此表述为相当或略优且在置信区间内，不能理解为显著胜出。人工听测与 UTMOS 等神经代理在此一致性较好，但缺失自回归系统的听测对比，也未报告方差之外的失效案例。

#### 定性注意力证据

下图为 4 个测试样本的联合层跨模态注意力，横轴为语音表示，纵轴为文本单元，颜色越深权重越高，红色圆点为每行文本的最大值位置，4 个子图尺度因句长而异。读图时先确认横纵轴含义与颜色方向，再观察深色块是否沿对角连续分布。

[![原论文 Figure 4：Visualization of cross-modal attention within Joint-DiT across four test samples.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-3.png)

*论文图 3：四个样本的跨模态注意力图，横轴为语音表示，纵轴为文本单元，深色表示高权重（原论文 Figure 4）。*

4 个子图均呈现从左下到右上的单调对角结构，深色块沿对角连续分布，离对角散点少且亮度低。左上样本在 75 帧附近与 125 帧附近有轻微漂移，但红色最大值仍紧贴主对角。这一模式支持原生双流在无时长监督与无上采样下学到隐式对应，但属于定性可视化，未给出对角率或覆盖率的定量统计，也不能证明长句与高表现力韵律下依然稳定。

### 对齐与条件注入消融揭示的速度与质量来源

对齐消融固定训练数据、声学表示、声码器、采样步数与 Seed-TTS 协议，只替换文本与语音长度衔接方式。对比包括文本上采样到声学长度、填充单元策略、文本作为外部条件的交叉注意力，以及本工作的原生双流。下表为原文 Table 4 的完整转写，表头在原解析中合并为一格，此处按原矩阵如实保留而不拆分或配平。

| Alignment | EN ↓ZH ↓RTF ↓ |  |  |
| --- | --- | --- | --- |
| Text upsampling | 1.74 | 1.44 | 0.34 |
| Filler-token padding | 1.83 | 1.52 | 0.37 |
| Text cross-attention | 1.66 | 1.43 | 0.52 |
| SAJR (native two-stream) | 1.52 | 1.35 | 0.23 |

转写表显示原生双流英文 1.52% 与中文 1.35% 均为最低，RTF 为 0.23 亦为最低。文本交叉注意力英文 1.66% 与中文 1.43% 次优，但 RTF 高达 0.52，为四者最慢。上采样与填充的 RTF 为 0.34 与 0.37，慢于原生双流且误差更高。消融支持保留原生长度的打包自注意力在可懂度与效率上同时占优，但未单独消融旋转位置编码或查询键值分离的贡献。

下图以四宫格展示声学条件注入的 4 种做法，左上为序列拼接，右上为交叉注意力注入，左下为全局说话人向量加调制，右下为本工作的掩码帧级条件加调制。读图时对比输入序列是否变长、是否新增注意力分支，以及条件粒度是整句向量还是帧级细节。

[![原论文 Figure 3：Illustration of four acoustic condition injection mechanisms compared in the ablation study.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a50e10e48b4b/figure-4.png)

*论文图 4：四种声学条件注入方式对比：拼接、交叉注意力、全局向量与掩码调制（原论文 Figure 3）。*

像素显示左上把声学条件拼接入输入，保留帧级细节但增加生成长度，右上另加交叉注意力分支，左下先经 CAM++ 提取整句向量再调制，右下用随机区间掩码形成帧级条件再调制。下表精简自原文完整 Table 5，保留全部四行与双语相似度加 RTF 三列，方向以表内箭头为准，用于量化 4 种做法的速度与质量差异。

| Injection Method | SIM (EN / ZH) | RTF |
| --- | --- | --- |
|  |  | ↑ ↓ |
| Sequence Concatenation | 0.659 / 0.753 | 0.39 |
| Cross-attention | 0.661 / 0.755 | 0.36 |
| CAM++ global embedding | 0.674 / 0.759 | 0.29 |
| AdaLN-style prompting | 0.690 / 0.764 | 0.23 |

精简表显示调制式提示英文与中文 SIM 为 0.690 与 0.764，均为展示行最高，RTF 为 0.23，为展示行最低。序列拼接 SIM 为 0.659 与 0.753，RTF 为 0.39，为最慢。交叉注意力 SIM 为 0.661 与 0.755，RTF 为 0.36。CAM++ 全局向量 SIM 为 0.674 与 0.759，RTF 为 0.29，优于前两者但仍落后于帧级掩码调制。结果支持帧级细节比单句向量更有用，且调制避免序列加长与额外分支。

### 短句评估与时长启发式的边界及复现核对

当前评估主要在 Seed-TTS 风格的短句上完成，覆盖标准零样本基准与部件消融，但未系统验证更多语种、表现力风格、含噪参考与长篇生成的稳健性。原生双流的隐式对应在短句对角图上表现良好，长距离依赖与停顿较多的段落是否仍保持单调，原文没有给出证据。工程选型时若目标是多语种或长篇有声内容，需要额外验证，短句结论应视为上限而非跨场景保证。

#### 两阶段分工与训练推理衔接

模型主体为 16 层多模态扩散变换器，其中 4 层联合层负责跨模态对应，12 层纯音频层负责声学细化。联合层把文本与语音保留为两条原生流，各自使用独立嵌入、投影与位置编码，仅把有效词元拼入同一自注意力序列，语音可直接查询全部有效文本词元与邻近语音表示。注意力后再拆回两条分支，只有语音分支进入后续细化，这种分工把对应负担交给联合注意力，把音色与局部一致性留给纯音频层。

训练采用单句随机连续掩码补全，文本编码与声学编码分别得到目标文本词元与干净声学表示，被遮蔽区作为流匹配目标，未遮蔽区经调制注入作为说话人与风格上下文。插值路径为 \(x_{t}=(1-t)x_{0}+tx_{1}\)，目标速度为两端点之差，损失只在掩码区计算均方误差。推理把参考与目标转写文本拼接作为语言条件，把参考声学表示填充至估计总长并将目标区置零，从高斯噪声出发以固定 32 步求解常微分方程，再恢复提示区并裁出目标段经声码器成波。

声学空间有两种实例，滤波器组特征直接作为生成目标，紧凑 Mel-VAE（梅尔变分自编码器）潜变量则提供 2 倍时间压缩与 2.5 倍维度压缩，维度由 100 降至 40。扩散过程在所选空间内完成，滤波器组生成后直接经声码器接口成波，潜变量则先经解码器映射回声学特征再成波。联合层文本分支仅受时间步调制，语音分支同时受时间步与掩码声学条件调制，这种非对称调制避免文本被声学帧直接污染，也避免序列长度膨胀与额外条件注意力分支。

#### 推理假设与长度估计边界

推理流程假设参考转写文本可用，并以参考时长的比例启发式估计提示加目标总长。当参考转写文本不准，或目标语速异常、停顿密集、韵律起伏大时，长度估计偏差会直接影响填充与裁剪，进而影响可懂度与自然度。这一依赖在论文局限部分已明确点出，部署前应准备转写文本校验与时长回退策略，而不能默认启发式在所有场景成立。训练预训练使用 Emilia 语料约 95,000 小时英文与中文语音，该规模决定了当前结论的语言覆盖边界。

#### 紧凑表示的效率取向与条件注入权衡

紧凑 Mel-VAE（梅尔变分自编码器）表示把 RTF（实时率）由 0.23 降至 0.12，并把英文 WER（词错误率）由 1.52% 降至 1.37%，中文 CER（字错误率）由 1.35% 降至 1.32%，但英文 SIM-o（说话人相似度）由 0.690 降至 0.64，中文由 0.764 降至 0.70。原文据此将其定位为效率取向，提示更保真的说话人保持压缩仍待探索。若业务更看重音色一致而非极限速度，FBank（滤波器组）仍是更稳妥的选择。主观 NMOS（自然度）为 3.77，QMOS（质量）为 3.95，均在置信区间内与对比系统相当。

条件注入对比进一步说明帧级提示的价值，序列拼接把声学条件直接拼入输入序列，虽保留帧级细节却使生成序列变长，RTF（实时率）升至 0.39，交叉注意力另设条件分支，RTF 为 0.36，全局说话人向量经调制注入，RTF 降至 0.29，但英文与中文 SIM-o（说话人相似度）仅为 0.674 与 0.759。掩码声学条件经自适应层归一化式调制注入，在不扩展序列与不增设分支的前提下达到 0.690 与 0.764，RTF 为 0.23，表明单句级向量会丢失对提示生成有用的帧级细节。

#### 开源状态与复现核对

复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。论文正文给出代码链接并称代码与演示将提供，本次收到的只是第三方可达记录，不能证明作者仓库已公开，权重与一键运行状态原文未披露。建议对照演示页试听对比差异而不轻信单一样本，复现时固定 24 kHz 条件、同一声码器、32 步求解与无分类器引导，并记录 WER、CER、SIM-o 与 UTMOS（语音自然度预测）的完整配置。计算硬件为 8 张 A100 GPU，学习率为 7.5×10-5，声码器基于 BigVGAN。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：24 kHz 采样下以滤波器组特征或 Mel-VAE 隐变量为声学空间，后者时间压缩 2 倍且维度由 100 降至 40，推理用 32 步固定步数求解并经 BigVGAN 声码器合成，原文未披露帧移与窗长
- **训练与评测数据**：预训练使用 Emilia 约 95,000 小时英文与中文语音，评测使用 Seed-TTS 英文与中文子集，参考转写在评测中提供并假设正常使用时经人工转写
- **算力与训练耗时**：在 8 张 A100 上训练，学习率为 7.5×10-5，主干为 16 层多模态扩散变换器，原文未披露训练步数与总耗时
- **核心超参数与配置**：4 层联合扩散层加 12 层纯音频扩散层，隐维度为 1,024，16 个注意力头，文本编码采用 4 层 ConvNeXtV2，推理固定 32 步并使用无分类器引导
- **推理速度与部署开销**：滤波器组配置 RTF 为 0.23，Mel-VAE 配置 RTF 为 0.12，对比 F5-TTS 的 RTF 为 0.31，原文未披露显存与首包延迟
- **开源产物与协议状态**：论文正文给出 <https://github.com/WWWWxp/M3-TTS> 链接并称代码与演示将提供，本次第三方可达记录不能证明作者仓库已公开，权重下载与可直接运行状态原文未披露
- **附录与补充材料要点**：附录梳理零样本合成与非自回归对齐相关工作，对比填充、上采样与交叉注意力的得失，局限部分点明短句评估、时长启发式与相似度下降问题

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 6.2/10 | 技术严谨 7.2/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.240`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.240/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.240.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.240`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FBank版英语WER1.52%与中文CER1.35%低于ZipVoice与F5-TTS且中文SIM-o最高，经直接消融验证因果贡献。

- 核心优势：原生双流打包联合自注意力保留各自长度嵌入与位置结构，AdaLN帧级调制不扩展序列且公式完整可核查。

- 核心优势：同BigVGAN声码器下诚实报告Mel-VAE效率收益与说话人相似度回落，并附双盲主观置信区间与RTF实测。

- 主要短板：评估限于Seed-TTS短句朗读且依赖参考转写与比例启发总长，未覆盖多语言噪声参考与长时生成泛化。

- 主要短板：英语SIM-o与UTMOS非参评最优且主观区间重叠，客观指标无方差与显著性报告且无人工相似度听测。

- 主要短板：文本编码器冻结状态与Mel-VAE训练状态及优化器批量步数调度引导权重等复现要素均未说明。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
