---
title: "D-Composer: Language Modeling for Simultaneous Drum Transcription and Sound Event Decomposition"
date: 2026-12-15
draft: false
description: "D-Composer 以交错符号声学语言建模统一转录与分解，合成数据与紧凑编解码支撑更宽音色，压缩换保真且暂缺人工听测与权重发布"
tags: ["自回归模型", "神经编解码与离散单元", "Transformer", "音乐源分离", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "鼓点如何拼写为可编辑的声音事件序列"
paper_digest_original_title: "D-Composer: Language Modeling for Simultaneous Drum Transcription and Sound Event Decomposition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-468"
paper_digest_workbench_source_sha256: "ca8a22b96dcd70c1ed22e5c13688458c56ab11f766c7c0a24b64f37e8bb6048e"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_468.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1oVPfrX8hR5T_xqdNIZK9WJEi9jOwuxlQ&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "D-Composer 以交错符号声学语言建模统一转录与分解，合成数据与紧凑编解码支撑更宽音色，压缩换保真且暂缺人工听测与权重发布"
paper_digest_reader_sections: [{"heading":"鼓点为何难以从混合波形还原为离散事件","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"交错词元如何把起拍类别与孤立音色拼成同一序列","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"单音编解码器如何把 3 秒立体声压成 32 个词元","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成鼓点如何构造带真值分解的训练输入与目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四套数据上的转录抽取与重建如何权衡压缩与保真","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成依赖频谱损失与许可限制下的适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Northwestern University, Evanston, USA"],"name":"Patrick O'Reilly"},{"affiliations":["Northwestern University, Evanston, USA"],"name":"Saumya Pailwan"},{"affiliations":["Northwestern University, Evanston, USA"],"name":"Annie Chu"},{"affiliations":["Northwestern University, Evanston, USA"],"name":"Jason Smith"},{"affiliations":["Northwestern University, Evanston, USA"],"name":"Bryan Pardo"}]
paper_digest_abstract_sha256: "7a2fc8f7320f5a06c3f142f33e4626a6127a029d7b7ae8e0ed45175a96da81be"
paper_digest_sidecars: {"citation.bib":{"sha256":"eed4f9763ff6ad00a4e89b0c1a837fdde4c1a9c13e61889ccd0cb2fe6b560dc1","url":"/audio-research-portal/client/papers/2026-12-15/conference-e86a860c00fe2f08813edae5/citation.bib"},"citation.json":{"sha256":"4150707a928fcef1ffff21b4cefe0346969d330300859c4e07f36e84012c2a96","url":"/audio-research-portal/client/papers/2026-12-15/conference-e86a860c00fe2f08813edae5/citation.json"},"citation.ris":{"sha256":"8c9ea5d52031e7b246178294fbd571b1c036c20c511adbaa1d9a264a2de0ae82","url":"/audio-research-portal/client/papers/2026-12-15/conference-e86a860c00fe2f08813edae5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a0d917b91ca04ca954168438a2c390a4647e1a2a3ccef0c053446f8533fc6a21","url":"/audio-research-portal/client/papers/2026-12-15/conference-e86a860c00fe2f08813edae5/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-468"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_468.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1oVPfrX8hR5T_xqdNIZK9WJEi9jOwuxlQ&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c21c6721b9e014247fcc4321ae07d3086893e10858e739059b64fde6a27461fe"
paper_digest_api_reader_plan_sha256: "8a1092f35849bdb54077c633c9d6ede9c11ea40780cc498e901860d3819bde70"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f51f4ce616c84eadc111a9883ce7ec03f3e0977b7f6b29def553ffae0963da9d"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "19e13cc92c0555a90395cce72fa526817badf15e69f0b8d0564a3de2a970ce47"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "487cdf625428b0eaaecf6a066b0aaad5176a86303ba4c3847aa7cc60c9c2d5b5"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3cbf0b7b66241b51a22253f1b86a56975df0376500a35f7063568f203536c33c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 鼓点如何拼写为可编辑的声音事件序列

> 英文题目：*D-Composer: Language Modeling for Simultaneous Drum Transcription and Sound Event Decomposition*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-468`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_468.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1oVPfrX8hR5T_xqdNIZK9WJEi9jOwuxlQ&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Patrick O'Reilly：Northwestern University, Evanston, USA
- Saumya Pailwan：Northwestern University, Evanston, USA
- Annie Chu：Northwestern University, Evanston, USA
- Jason Smith：Northwestern University, Evanston, USA
- Bryan Pardo：Northwestern University, Evanston, USA

## 📌 核心摘要

**问题与瓶颈：** 鼓点常被理解为跨 kick、snare 与 hi-hat 等鼓类的重复单鼓声事件或独奏采样（one-shot，指单次敲击的孤立录音）的编排，但录音与混音将其叠加为连续波形，难以直接取用单个事件。鼓转录（drum transcription，指将鼓录音映射为每个事件的起音时间与鼓类）、鼓源分离与鼓独奏采样抽取各能恢复时值、按类混音或代表性音色中的一方面，无法完整分解为可编辑的钢琴卷帘式编排。鼓分析合成（Analysis-by-Synthesis，AbS，指经重建训练同时完成转录、分离与采样抽取）的代表系统逆鼓机（Inverse Drum Machine，IDM）仍预测稠密采样级转录本并需后处理稀疏化，每个鼓类只给一个独奏采样而无法建模同一编排内同类音色变化，且训练集中于窄范围原声鼓音色并依赖高质量配对音频转录数据。

**核心思路与方法架构：** 与最接近的 IDM 先分析后合成不同，D-Composer 把分析与合成组织为单一交错过程，用自回归语言建模直接输出符号与声学交织的事件序列，保留编码器解码器 Transformer 骨干而改掉稠密转录与单类单采样假设。以一段 4 秒鼓点为例，系统先将其表示为 MelodyFlow 变分自编码器（Variational Autoencoder，VAE，指将音频映射为连续隐变量并可重建波形的编解码器）的连续隐变量序列，其中该 VAE 参数冻结不更新，非因果（non-causal，指编码时可使用未来输入）编码器将其映射为连续向量并经交叉注意力传给因果解码器。因果解码器在起始符后按起音时间升序、同时刻按鼓类次序逐事件输出鼓类（drum class，CLS，指 12 个 MIDI 音符的鼓类词表）、起音（onset，ONS，指在 [0，9990] ms 内以 10 ms 为间隔量化的 1000 个时间词）与 32 个声学 token（acoustic token，指经鼓独奏采样编解码器压缩的离散音频表示，词表大小为 625），最后输出结束符，训练用教师强制交叉熵损失，推理用核采样 0.95 并约束词类交替结构以保证序列合法。每个事件的 32 个声学 token 由鼓独奏采样编解码器（Drum One-Shot Codec，DOC，指将 3 秒独奏采样压缩为 32 个 token 并可解码回音频的低码率编解码器）经可学习寄存器池化、每维有限标量量化（Finite Scalar Quantization，FSQ，指对每维独立量化）后分组为乘积码并用流匹配（flow matching，指学习从噪声到数据的连续速度场以迭代去噪重建）解码恢复，紧凑表示使含 50 个事件的录音仍保持可训练长度，直击长序列开销与类内音色缺失的根因。

**关键实验与核心代价：** 在合成集转录 F1（越高越好，容差 50 ms，5 类为 KD、SD、TT、HH 与 CY）上，D-Composer 在 KD 为 0.78，IDM 为 0.29，在 SD 为 0.61，IDM 为 0.34，显示对更宽电子音色的泛化。在 MDB-Drums 真实录音的 HH 上，D-Composer 的 F1 为 0.48，IDM 为 0.43，而在 TT 上为 0.02，IDM 为 0.10，说明并非全类占优。在合成集独奏采样抽取的多尺度频谱损失（multi-scale spectral loss，MSL，指多窗长频谱幅度均方误差，越低越好）上，D-Composer 在 SD 为 1.26，IDM 为 3.30，任务专用 DOSE 为 1.37，但在 KD 为 5.68，DOSE 为 5.19，形成一处例外。在全曲往返重建 MSL 上，D-Composer 在 MDB 为 12.27，IDM 为 17.32，在 FSL10K 野外电子数据上为 20.39，IDM 为 27.83，而编解码器对比中 DOC 以 0.1 kbps 与 32 个 token 实现 MSL 为 3.71，token 数约为高保真基线的十分之一以下但重建误差高于 DAC 的 1.71，呈现压缩与保真权衡。所有音频相似度均以频谱损失度量，论文明确其仅为粗略评估且与人类感知不完全一致，本次未做人工主观平均意见分（Mean Opinion Score，MOS，指听众打分均值）听测，仅提供试听页供对照，训练代价为单次 D-Composer 在 2× RTX 4090 上 46 小时、DOC 为 14 小时。

**适用边界与深读导览：** 结论成立依赖合成编排与 12 类 MIDI 词表、10 ms 量化与线性叠加假设，未覆盖其他音乐传统音色与节奏，作者明确训练语料以西方流行为主且可能在域外表现不佳。由于独奏采样源自禁止重打包分发的商业库，作者明确暂不发布模型权重，附加混响、均衡与动态压缩的真实录音条件及 MIDI 力度等属性亦未建模，部署时的实时性与流式约束也未实测。论文提供的试听材料可对照稀疏事件转录与逐事件音色恢复的现象，深读时值得核查交错符号声学序列如何在保持起音对齐的同时以极低码率保留可用的类内音色差异。

## 🔗 开源与复现资源

- 代码相关资源：<https://d-composer.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 鼓点为何难以从混合波形还原为离散事件

在西方流行音乐制作中，鼓点常被理解为跨越底鼓、军鼓与踩镲等类别的重复单音事件的编排，记谱与音色设计都围绕离散事件展开。然而录音与混音把多个单音叠加为连续 PCM 波形，单个敲击的起拍时刻、类别标签与孤立波形都被淹没在叠加中。保留音符级结构的因子化记录格式曾试图直接保存编排，但因缺乏从成品录音自动抽取并标注音符级音频的可靠手段，始终难以普及。

音乐信息检索为此提出三类任务，转录指把鼓录音映射为标明每一事件起拍时刻与类别的乐谱式表示，分离指把鼓录音映射为每一类别一路、各自包含该类全部事件的录音，单音抽取指为每一类别给出一个代表性单音录音。任务专用模型只能恢复潜在结构的一个侧面，例如只给时间不给音色，无法把录音完整分解为钢琴卷帘那样可摆放、可替换的离散事件集合，限制了创作应用。

基于合成分析的思路用重建统一多任务，代表系统为仅有 500,000 个参数的逆鼓机 IDM，该系统以重建鼓音频为训练目标并辅以转录监督，同时完成转录、分离与单音抽取。但该设计有三处代价，其一是预测稠密采样级转录稿，仍需后处理稀疏化，其二是每类只产出一个单音录音，无法刻画同一编排内同类不同音色，其三是训练局限于较窄的声学鼓组音色，并依赖高质量配对音频与转录数据，难以覆盖电子鼓组等更宽音色。

#### 紧凑编解码的分工与一步变换

为把每一事件的孤立音频压成可供语言模型逐事件预测的短序列，鼓单音编解码器 DOC 把 3 秒单音映射为 32 个声学词元。编码侧先以冻结的 MelodyFlow 变分自编码器得到连续潜变量，再以可学习寄存器池化为固定长度汇总向量，按维度做有限标量量化，经上采样恢复长度后，以流匹配解码器从噪声向量出发精炼重建，其条件为流时刻 \(t\) 与汇总潜变量及上采样中间激活。该设计把长达数百词元的高保真表示压缩一个数量级，使含数十事件的录音仍可在消费级显卡上训练。

#### 交错词元的排序与训练目标

在目标侧，每一事件按类别词元，起拍词元与 32 个声学词元的固定顺序拼写，全部事件按起拍升序排列，同起拍再按类别排序，序列以起始词元开头并以结束词元收尾。起拍词汇含 1000 个取值，覆盖 0 ms 至 9990 ms 并以 10 ms 为间隔量化，类别词汇为 12 个 MIDI 音符，声学词汇量为 625。这种表示天然稀疏，不为静音花费词元，且支持可变事件数。编码器为非因果变换器，把 MelodyFlow 潜变量映射为连续向量并经交叉注意力送入因果解码器，训练以教师强制交叉熵为目标，推理则沿因果方向逐词元生成，两者方向不可混淆。

训练数据以合成分工承担音色多样性与编排真实性，鼓谱取自 Lakh MIDI 与 Groove MIDI 数据集并归一化到鼓词汇，单音取自两套商用鼓组素材库与一套公开鼓打击乐套件数据集。为刻画同类内音色变化，每类至多采样 4 个单音并在每次出现时随机选用，其中 40% 实例要求全部单音来自同一鼓组家族以保证音色一致。单音侧施加随机变速，双曲正切与削波失真，滤波延迟，混响与通带滤波，乐谱侧施加随机移位，抖动，变速与力度抖动，再按力度增益叠加并经混响，均衡与动态压缩模拟录音条件。

### 交错词元如何把起拍类别与孤立音色拼成同一序列

D-Composer 把分解表示为起始符后紧跟多个事件组再以终止符收尾的结构，每一事件组包含 1 个类别词元 CLS、1 个起拍词元 ONS 与 32 个声学词元，事件按 ONS 升序排列，同起拍时按 CLS 二次排序。ONS 取自 1,000 个起拍，覆盖 0 ms 到 9,990 ms 的闭区间并以 10 ms 为间隔量化，CLS 取自 12 个 MIDI 音符的简化打击乐映射，声学词元取自大小为 625 的码本。该表示天然稀疏，不为静音耗费词元，且支持可变事件数。

#### 类别词元的取值与单音数量分布

为理解 CLS 的候选集，先看鼓词汇与单音数量的分布。下文精简表保留了底鼓、军鼓、踩镲、镲片与合计五行的原文计数，其余行原文完整 Table 1（本精简表未列出），该分布决定了训练时各类别的曝光频率，也为后文按类别检索单音提供了候选池规模依据，数量不均衡直接影响能否为每类采样到足够变体。

| MIDI | Class | Count |
| --- | --- | --- |
| 36 | kick | 9007 |
| 38 | snare | 6643 |
| 42 | hat | 4331 |
| 49 | cymbal | 9845 |
|  | Total | 44858 |

精简表显示 MIDI 音符 36 对应底鼓共 9,007 个单音，38 对应军鼓共 6,643 个单音，42 对应踩镲共 4,331 个单音，49 对应镲片共 9,845 个单音，全部 12 类合计 44,858 个单音，分母为聚合后的单音总数而非录音段数。在本次展示的四类中，镲片数量最多，踩镲数量最少，但因省略了边鼓与牛铃等行，不能据此断言全局最高与最低，合计值等于原文 12 类求和，验证了分布的完整性。

#### 交错序列如何驱动钢琴卷帘还原

为一次看清从波形到可编辑表示的端到端走向，先导读整体架构示意。该示意自上而下给出鼓录音波形、黑色方块标注的 D-Composer 模型、中间彩色圆点组成的预测词元带，以及下方左侧钢琴卷帘网格与右侧孤立单音波形，彩带标示了网格位置与对应音频的归属，其中转录侧标注起拍加类别，事件侧给出孤立音频，二者通过颜色对应，有助于理解转录与声学如何汇合。

[![原论文 Figure 1：D-Composer maps drum audio to a stream of tokens (see Section 3.2) encoding the onset time, class…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-1.png)

*论文图 1：鼓录音经模型转为交错词元再还原为钢琴卷帘与孤立单音的示意（原论文 Figure 1）。*

该示意直讲的机制是预测词元同时驱动两路还原，灰色系的类别与起拍词元决定钢琴卷帘中方块的行列位置，紫色、粉色、橙色与绿色等彩色声学词元经鼓单音编解码器解码为右侧对应颜色的孤立波形，左侧网格中底鼓、军鼓、拍手与踩镲的示例位置分别与右侧波形以同色飘带相连。将解码单音按预测起拍与类别摆放到时间轴并求和，即可往返重建混合鼓点，也支持删除某类、调整速度或校正单个起拍等编辑。

### 单音编解码器如何把 3 秒立体声压成 32 个词元

鼓单音编解码器 DOC 是紧凑声学表示的关键，其目标是把 3 秒 48 kHz 立体声音频压缩为极短词元序列，同时保留支撑下游任务所需的音色。以 1 秒为例，输入为 48,000 采样点乘以 2 通道的波形，经冻结的 MelodyFlow VAE （变分自编码器）映射为连续潜变量序列，具体帧率与维度原文未披露，再经可学习寄存器池化为固定长度摘要向量，为后继量化做准备。

#### 编码量化与上采样解码的信号走向

为跟随单音从波形到词元再回波形的闭环，先导读编解码器结构。该图左侧黑色大框内自上而下给出鼓单音经 VAE、潜变量加可学习寄存器、编码器、FSQ 得到声学词元，再经量化摘要、上采样器与解码器回到重建潜变量，最后经 VAE 还原为重建鼓单音。右侧蓝色框内展开流匹配解码器，以噪声为起点并以上采样器输出为条件迭代细化，两框以蓝色连线衔接。

[![原论文 Figure 3：The proposed Drum One-Shot Codec (DOC).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-3.png)

*论文图 3：鼓单音编解码器经摘要量化与流匹配解码实现压缩重建的路径（原论文 Figure 3）。*

该结构的关键是摘要与条件解码的配合，编码器把变长潜变量压缩为 1 个 128 维摘要向量，FSQ （有限标量量化）对每一维独立量化，上采样器把量化摘要恢复为与输入等长的条件序列，解码器以流时间步 \(t\) 与上采样器各层激活为条件，把噪声序列逐步推向目标潜变量。图中 \(x_{0}\) 为标准正态噪声，\(x_{t}\) 为中间状态，\(v\) 为预测向量场，跳跃连接把上采样器输出直接送入解码器各层，VAE 在首尾分别承担波形到潜变量与潜变量到波形的转换，且全程冻结不更新。

#### 从 128 维到 32 个词元的一步演算

按原文算一步最能看清压缩来源，编码器输出单个 128 维摘要向量，每维取 5 个量化等级，相邻 4 维编为一组乘积码，则组数为 128 除以 4 等于 32，每组词汇量为 \(5^{4}\) 等于 625。此处 128 与 4 为整数维度，5 为每维等级数，32 为声学词元长度，625 为整数词表大小，结果去向是 D-Composer 解码器需预测的声学段长度，以及推理时 DOC 解码回音频的输入长度。

需区分训练时间方向与反向采样，DOC 训练时从平方均匀分布采样流时间步并以流匹配损失学习从噪声指向潜变量的向量场，推理时则从标准正态噪声出发用 5 个线性间隔流步骤与欧拉采样迭代细化，二者方向相反且步数不同。压缩代价是码率大幅下降的同时重建误差上升，具体数值留待结果小节的编解码对比表集中讨论，本小节不提前展开。

### 合成鼓点如何构造带真值分解的训练输入与目标

D-Composer 的监督依赖合成数据，因真实鼓录音缺乏带真值分解的标注。鼓谱取自 Lakh MIDI 与 Groove MIDI 数据集并归一化到鼓词汇，单音取自 Logic Pro 素材库、Battery 4 与 Drum and Percussion Kits 数据集，单音按 MIDI 标签或文件名映射到类别。为允许类内音色变化，每类至多采样 4 个单音，且 40% 训练实例要求全部单音来自同一鼓组家族，以保证模型既见多变组合也见音色一致的混合。

#### 合成混合与目标词元的构造流程

为看清输入混合与目标词元如何配对产生，先导读训练流程示意。该图上半蓝色框内从左至右给出 MIDI 鼓谱库采样片段、按类别匹配单音库、采样若干单音编号、增强后经 DOC 分词得到声学词元目标、按谱排序混合得到合成鼓录音，同时由增强后 MIDI 直接引出类别与起拍词元目标。下半框内给出合成鼓录音经 VAE、编码器与因果解码器得到以起始符开头、终止符结尾的交错序列，示例标注了 36 号底鼓在 30 ms 等位置，声学段可经 DOC 还原为孤立音频。

[![原论文 Figure 2：Training of the proposed D-Composer system, including data preparation (top) and target…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ce15b94c898f/figure-2.png)

*论文图 2：合成鼓录音构造与目标词元格式化及编解码器参与训练推理的流程（原论文 Figure 2）。*

该流程直讲的是检索与融合的分工，检索指按谱中每一音符的类别从库中取出候选单音并随机挑选变体，融合指按增强后 MIDI 时刻排序、依速度增益缩放后求和为混合波形，再叠加混响、均衡与动态范围压缩以模拟录音条件。单音侧增强包括随机变速、双曲正切与削波失真、滤波延迟、混响与通带滤波，MIDI 侧包括随机时移、时序抖动、变速与力度抖动。目标声学词元把选定单音先经过类级与混合级音频变换，假设处理线性，再经 DOC 编码得到，类别与起拍目标直接取自增强后 MIDI 序列。

#### 语言模型的训练目标与推理约束

D-Composer 本体为编码器解码器变换器语言模型，非因果编码器把鼓点输入的 MelodyFlow 潜变量映射为连续向量，经交叉注意力送入因果解码器，解码器以教师强制交叉熵损失端到端训练，冻结的仅为 VAE 部分。编码器与解码器各 12 层、维度 512、8 头，共 90,000,000 个参数，训练用 4 秒合成节拍且每段至多 50 个事件，100,000 步、批大小 16，优化配置与 DOC 相同但不用指数滑动平均。推理采用核采样 0.95 并约束结构，即类别后仅能采样起拍、起拍后仅能采样声学等，1 秒 8 事件示例的序列长度为 1 加 8 乘以 34 加 1 等于 274。

### 四套数据上的转录抽取与重建如何权衡压缩与保真

评测覆盖 4,500 个鼓点录音，包含 E-GMD 1,000 个 4 秒片段、MDB-Drums 1,000 个 4 秒真实录音片段、合成 2,000 个 4 秒片段与 FSL10K 500 个 4 秒仅鼓循环，另有 2,000 个未见单音用于编解码对比。为保证公平，所有输出从 48 kHz 立体声下采样至 44.1 kHz 并下混为单声道，输入归一化至 -16 dB RMS，转录按 5 类词汇映射并以 50 ms 为容差计 F1，单音抽取中 D-Composer 每类随机选一个代表性预测与真值比 MSL，训练数据与 ADTOF 无重叠并与 IDM 的 StemGMD 切分对齐。

#### 编解码压缩与重建如何权衡

为量化压缩与保真的权衡，先看 3 秒单音上的编解码对比协议。下文完整呈现原文 Table 2 的 5 行 6 列，列为编解码器、采样率、声道、码率、词元数与 MSL，其中 MSL （多尺度频谱损失）越低越好，码率与词元数越低越压缩，MelodyFlow 为连续潜变量上限而非离散词元方案，音频在计算指标前已重采样并下混为单声道。

| Codec | SR (Hz) | Stereo | Bitrate (kbps) | #Tok | MSL ↓ |
| --- | --- | --- | --- | --- | --- |
| DAC [10] | 44.1k | ✗ | 7.7 | 2322 | 1.71 |
| CoDiCodec [11] | 44.1k | ✓ | 2.3 | 512 | 2.25 |
| DOC (ours) | 48k | ✓ | 0.1 | 32 | 3.71 |
| MelodyFlow [38] | 48k | ✓ | – | – | 1.29 |

该表显示 DAC 以 7.7 kbps 与 2,322 个词元取得 1.71 的 MSL，CoDiCodec 以 2.3 kbps 与 512 个词元取得 2.25 的 MSL，DOC 以 0.1 kbps 与 32 个词元取得 3.71 的 MSL，MelodyFlow 以连续潜变量取得 1.29 的 MSL。采样率与声道列显示 DAC 为 44.1 kHz 非立体声，其余为 44.1 kHz 或 48 kHz 立体声，MelodyFlow 的码率与词元数未给出离散值。在展示的四行中，MSL 最低为 MelodyFlow 的 1.29，其次为 DAC 的 1.71，DOC 的 3.71 为最高，码率与词元数最低则为 DOC，词元长度比已有声学编解码器短 10 倍以上，呈现清晰的压缩与保真权衡，而下游往返重建显示该保真已足以支撑分解任务。

#### 转录抽取与重建的收益与例外

转录侧，D-Composer 在以声学为主的 MDB-Drums 数据与部分声学的 E-GMD 数据上与逆鼓机 IDM 相当，在音色更宽的合成数据上平均准确率高于 IDM 与任务专用 ADTOF，但原文强调这不证明转录引擎优越，性能深受训练域影响，且后两者以更小规模已取得强性能。此处需区分逐类报告与整体合并，转录按逐类 F1 分别报告而非跨类宏平均冒充整体，单音抽取按每类随机选一个代表性预测而非先平均合并同类多事件。

单音抽取侧，D-Composer 平均 MSL 在每一类均低于 IDM，对比任务专用 DOSE 时除底鼓 KD 外均更低，KD 为明确例外。往返重建侧，D-Composer 在野外电子为主的 FSL10K 与专业录制声学为主的 MDB 上平均重建 MSL 均低于 IDM，表明分解能同时恢复时序与音色。上述均为频谱损失代理指标，未做人工听测，原文明确频谱损失仅为粗略相似度且不完全对应感知判断，并鼓励试听补充页示例，方差、置信区间与失效案例亦未系统报告。

### 合成依赖频谱损失与许可限制下的适用边界

训练与评测的适用域首先受音乐传统限制，鼓谱与单音语料以西方流行音乐为主，模型在其他传统的音色与节奏上可能表现不佳。合成假设音频处理近似线性，并以类级加混合级变换后的单音经编解码得到声学目标，真实录音中的非线性串扰与话筒泄漏未被建模，每类至多 4 个变体与 40% 同鼓组家族的配比也只是对音色一致性的近似，野外极端音色仍属未验证范围。

指标与词汇的边界同样明确，转录以 50 ms 为容差计逐类 F1，单音与重建均以多尺度频谱损失衡量，该损失仅为粗略相似度而不完全对应感知判断，全文未报告人工听测分数、听众数与置信区间，也未报告多次运行的方差。类别词汇仅 12 个 MIDI 音符，力度等属性未建模，扩词汇、加力度与引入无标注真实混合的强化学习训练均列为未来工作。

编解码与语言模型的分工进一步划定适用边界，鼓单音编解码器以前置冻结的旋律流变分自编码器为连续隐变量来源，以 12 层变换器完成汇总、量化与上采样并以流匹配方式由噪声逐步精炼重建隐变量，单条 3 秒单音压缩为 32 个声学词元，时刻词元以 10 ms 为步长在 0 至 9990 ms 内取值，训练节拍限定为 4 秒且至多 50 个事件，超出时长与密度未验证。推理侧以核采样与结构约束保证类别、时刻与声学词元交替出现，增强与速度变换均在合成域内完成，真实房间与母带链差异仍需另行核对。该分工意味着时刻量化误差与编解码重建误差会共同进入往返距离，比较时须区分转录位置误差与音色重建误差，不将合并后的往返损失直接读作单项定位能力。

#### 评测口径与数据划分的核对

评测口径需与训练口径分开核对，所有输出在计分前统一降采样并下混为单声道再归一化，转录容差固定为 50 ms 并经 5 类词汇映射比较，单音抽取在每类多个预测中随机取一个代表参与比较，重建则比较往返距离。评估侧共计 4500 段 4 秒鼓节拍，分别取自扩展合成集，真实鼓录音集，按相同合成流程制作的合成集，以及仅保留鼓标签的野外循环素材，兼顾声学与电子音色及录音质量差异。训练数据与 ADTOF 系统无重叠，鼓谱与单音划分与 IDM 所用主干集保持一致，单音来源与 DOSE 系统经公共套件存在交叠，比较时须按模型名核对适用类别，不因交叠直接作单项归因。

#### 能耗代价与复现前提的边界

工程代价集中在训练与解码两侧，DOC 与 D-Composer 分别在 2 张 RTX 4090 显卡上训练 14 小时与 46 小时，单次 D-Composer 运行约 41.4 kWh，单次 DOC 运行约 12.6 kWh，全部实验约 396 kWh，约为 2017 年至 2023 年 ISMIR 论文平均训练能耗的 175%。推理侧 DOC 用 5 个线性间隔流步骤解码，D-Composer 用核采样逐词元生成，分块流式，前瞻窗口，缓存，延迟与显存峰值原文未披露，消费级显卡可训练不等于低延迟可部署。

复现前提需区分三件事，代码与试听方面正文给出补充页且作者资源当前可用，权重方面伦理声明明确暂不发布模型权重，以待解决商业素材库禁止重包装再分发的许可歧义，研究用途与商业用途亦需区分。建议对照补充页中的试听示例核对转录位置与单音音色是否吻合，不自行脑补听感，复现时以 4 秒合成节拍，48 kHz 立体声输入与 44.1 kHz 单声道评测转换为准，所给材料未见附录，运行脚本原文未披露。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 48 kHz 立体声鼓录音，单音编解码处理 3 秒单音并输出 32 个声学词元，起拍量化间隔 10 ms 且覆盖 0 ms 到 9,990 ms 闭区间，评测时下采样至 44.1 kHz 并下混为单声道且归一化至 -16 dB RMS，流式分块与前瞻延迟原文未披露
- **训练与评测数据**：鼓谱来自 Lakh MIDI 与 Groove MIDI 并归一化至 12 类词汇，单音来自 Logic Pro 素材库、Battery 4 与 Drum and Percussion Kits 数据集共 44,858 个单音，训练用 4 秒合成节拍且每段至多 50 个事件，评测用 E-GMD 1,000 段、MDB-Drums 1,000 段、合成 2,000 段、FSL10K 500 段与 2,000 个未见单音
- **算力与训练耗时**：DOC 训练 80,000 步且批大小 32，D-Composer 训练 100,000 步且批大小 16，均在 2 × RTX 4090 GPU 上分别耗时 14 小时与 46 小时，推理在单 GPU 上占训练时间很小比例而未计入能耗
- **核心超参数与配置**：优化器为 AdamW 且基础学习率为 \(10^{-4}\) 并按每步 0.999996 指数衰减，DOC 采用指数滑动平均衰减 0.9999 而 D-Composer 不用，流时间步从平方均匀分布 U[0, 1] 平方采样，推理采用核采样 0.95 并约束类别后仅能采样起拍等结构
- **推理速度与部署开销**：DOC 推理解码采用 5 个线性间隔流步骤与欧拉采样，D-Composer 推理采用核采样 0.95 并强制交错结构，参数量分别为 140,000,000 与 90,000,000，延迟、RTF 与显存峰值原文未披露
- **开源产物与协议状态**：正文给出演示页地址且作者资源当前可用，伦理声明明确暂不发布模型权重以待解决商业素材库许可歧义，完整训练代码与一键运行脚本的覆盖情况原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：合成集 KD 转录 F1 为 0.78 大幅高于 IDM 的 0.29，SD 为 0.61 高于 0.34，MDB 与 FSL10K 往返重建 MSL 分别为 12.27 与 20.39 均明显低于 IDM 的 17.32 与 27.83。

- 核心优势：DOC 以 32 个 token 与 0.1 kbps 实现 MSL 为 3.71，较 DAC 的 2322 个 token 与 7.7 kbps 压缩一个数量级以上，使含 50 个事件录音仍保持可训练长度。

- 主要短板：E-GMD 的 TT 为 0.20 低于 IDM 的 0.27、HH 为 0.42 低于 0.52，MDB 的 TT 为 0.02 低于 0.10，合成集 KD 抽取 MSL 为 5.68 高于 DOSE 的 5.19，且全部听感结论仅基于频谱损失而无人工 MOS 听测。

- 主要短板：合成目标声学 token 有效假设类级与混音级音频处理线性，该假设未经对照验证，且同一增量下训练域规模与表示同时变化无法单独归因于语言建模。

- 主要短板：正文另称压缩 44.1 kHz 立体声与表 2 的 48 kHz 存在口径出入，且正文 BD 与表格 KD 混用指同一 kick 类，构成表文口径矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
