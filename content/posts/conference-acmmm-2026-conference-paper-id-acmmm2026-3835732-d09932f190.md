---
title: "SSTMark: Robust Training-Free Semantic-Level Speech Watermarking"
date: 2026-12-15
draft: false
description: "信号级水印在失真下易失效，SSTMark 以转写改写再合成绑定语义，最强证据是固定误报率下平均检出率领先，代价是重合成开销与短语音依赖。"
tags: ["规则与词典方法", "鲁棒性", "语音", "音频水印"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语义改写加语音重合成如何实现稳健语音水印"
paper_digest_original_title: "SSTMark: Robust Training-Free Semantic-Level Speech Watermarking"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835732"
paper_digest_workbench_source_sha256: "b4891c9a6e1f1cf75071722cc1b172de5a93e46f01131f90a988eb47748a312a"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835732"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.17592v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频水印"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "信号级水印在失真下易失效，SSTMark 以转写改写再合成绑定语义，最强证据是固定误报率下平均检出率领先，代价是重合成开销与短语音依赖。"
paper_digest_reader_sections: [{"heading":"生成语音可懂而波形易变，信号级水印为何难以存活","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"转写改写再合成的三段式语义水印流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"键控同义改写如何注入可检测的比特偏置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保真度、信号处理与压缩扰动下的检出率","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"查询预算、对抗代价与主干替换","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"短语音假设、部署边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["CITI, Academia Sinica, Taiwan, ROC"],"name":"Kuan-Lin Chu"},{"affiliations":["CITI, Academia Sinica, Taiwan, ROC"],"name":"Jun-Cheng Chen"},{"affiliations":["IIS, Academia Sinica, Taiwan, ROC"],"name":"Chun-Shien Lu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"3ec8b2d3ec088840c99db9eaea029a9e51a81f2a95de619c0d8b6c2068231232","url":"/audio-research-portal/client/papers/2026-12-15/conference-d09932f19037c99df3b449c7/citation.bib"},"citation.json":{"sha256":"964aab8f8bbe8c1fae6f2dcf2af0b1be7e62efd65dd8074f8e11d91b0723ddf7","url":"/audio-research-portal/client/papers/2026-12-15/conference-d09932f19037c99df3b449c7/citation.json"},"citation.ris":{"sha256":"eb5e308ab81925850fbc5db5d7f6f4b08e287eeef86286b2ee6c6c4ac46ff4ed","url":"/audio-research-portal/client/papers/2026-12-15/conference-d09932f19037c99df3b449c7/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"72bfbab18e9999813f6c70837c6ddc4aac223b0cd35a6e03abfb0e8ee508b99a","url":"/audio-research-portal/client/papers/2026-12-15/conference-d09932f19037c99df3b449c7/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835732"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835732"
paper_digest_conference_doi: "10.1145/3767308.3835732"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835732"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.17592v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ad38d7692f96040d56124db9a9013bcc1731cc2d8ce0195e3d261ac69797adb4"
paper_digest_api_reader_plan_sha256: "65a498cb7bbd3f4f565ecc2c3c4a96d3645b7cdcab8d418b8911fbc3a1eb25d8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d8c7837f3e2f0d670cfe80528b9a021ea10989162b69d5fa4c23611db83f4f6f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "bc6140089b18509ceff8beffbfa77daba83a0862d8aa79595b5694d014675a29"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "af6787646931e99cef17887b1bc90549e75fd3df285e3285abebad968f10ce03"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3d676d1720dc3c33588d02fec6d14919e37fa64db415079c382c17d3aff4b1cb"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.watermarking","label":"音频水印"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a14c010ef343a4f0825b25bdfe793b356caf72d9d7787937066ef77667777bdd"
paper_digest_publication_view_derivation_sha256: "ae552ab7e40412b4b8405dc2864ba823b892a55115771fb336d3f7b659bba223"
paper_digest_publication_view_article_sha256: "18c5da7daaadc29f9a17ea7cea10deb8ab1642a2b3defe8252e79f1751102d83"
---

# 📄 语义改写加语音重合成如何实现稳健语音水印

> 英文题目：*SSTMark: Robust Training-Free Semantic-Level Speech Watermarking*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835732`
> DOI：`10.1145/3767308.3835732`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835732) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.17592v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Kuan-Lin Chu：CITI, Academia Sinica, Taiwan, ROC
- Jun-Cheng Chen：CITI, Academia Sinica, Taiwan, ROC
- Chun-Shien Lu：IIS, Academia Sinica, Taiwan, ROC

## 📌 核心摘要

**问题与瓶颈：** 语音水印的任务是以可验证的来源证据标记合成语音，输入为提示文本 \(p\)，输出为携带水印的语音波形，验证时需从可疑语音 \(s_{sus}\) 中判定水印是否存在。现有主流路线在波形或频谱等信号级表示中嵌入并验证水印，依赖细粒度声学模式的精确保留。常见后处理虽保留可懂度与核心语义，却会大幅改变声学细节，从而削弱或抹除验证证据，导致检出率下降，这是信号级绑定在部署中的主要鲁棒性瓶颈。

**核心思路与方法架构：** 与最接近的后处理信号级基线相比，SSTMark 保留生成器外挂式后处理封装与免训练特性，改动是将嵌入与验证域从声学信号层搬到语义文本层，以语音转文本、密钥条件文本改写与文本转语音重合成实现来源绑定，从而降低对声学细节精确保留的依赖。沿一条具体样本看，LibriSpeech 提示经 SpeechGPT 生成预语音 \(s_{pre}\)，重采样至 16 kHz，Whisper Large-v3 将其转录为 \(x_{pre}\)，如 The evidence is very strong。文本水印算子在词性过滤后为每个词元计算密钥条件编码 \(b_i = RandomBinary(h(k) \oplus h(x_i) \oplus h(x_{i-1}))\)，以 BERT 生成同义候选集 \(C\)，仅当句子级相似度 \(S_{sent}\) 与词级相似度 \(S_{word}\) 分别满足 \(S_{sent} \ge \tau_{sent}\) 与 \(S_{word} \ge \tau_{word}\) 时保留为 \(C'\)，其中 \(\tau_{sent}\) 固定为 0.83，\(\tau_{word}\) 默认取 0.7，从 \(C'\) 中选比特为 1 且词级相似度最高者替换，得到 \(x_{wm}\) 如 The evidence is quite strong，再以对应预语音为参考音频经 CosyVoice 重合成为 \(s_{wm}\)。验证时对可疑语音同样转录得 \(x_{sus}\)，以相同密钥规则计算 \(z = (\hat{p}-p_0)/\sqrt{p_0(1-p_0)/N}\)，其中 \(p_0\) 为 0.5，\(\hat{p}\) 为比特 1 占比，\(N\) 为编码词元总数，阈值在 1000 个干净非水印样本上按误报率 (false positive rate, FPR) 为 1% 与 0.1% 分别标定并固定用于全部攻击，全链路中语音转文本、文本转语音与 BERT 均冻结且无需生成器内部对数几率或隐状态，属离线封装而非流式。

**关键实验与核心代价：** 在 AudioMarkBench 信号处理编辑、固定 FPR 为 1% 条件下，平均检出率 (true positive rate, TPR) 上 SSTMark (Ours) 为 90.2%，论文摘要称较 SOTA 基线平均提升 4.6%，论文正文汇总其在可比可学习基线中平均最高，而无攻击时 SSTMark 为 91.0%，低于基线的 100.0%，构成主要代价。在压缩与神经编解码编辑、同样 FPR 为 1% 条件下，SSTMark 平均为 90.0%，论文摘要称较 SOTA 基线平均提升 16.9%，在 FPR 为 0.1% 时分别从 90.2% 与 90.0% 变为 83.4% 与 82.6%，保持稳定。保真方面，弗雷歇音频距离 (Fréchet Audio Distance, FAD, 越低越好 ↓) 上 SSTMark 为 0.001，说话人相似度为 0.985，随 \(\tau_{word}\) 从 0.9 放宽至 0.6，BLEU-4 从 0.808 变为 0.554，BERTScore 从 0.984 变为 0.955，而说话人相似度稳定在 0.985 附近。对抗方面，在 HopSkipJumpAttack 查询预算 \(Q\) 为 100 时，成功对抗样本与水印音频间的尺度不变信噪比 (scale-invariant signal-to-noise ratio, SI-SNR, 越高越好 ↑) 上 SSTMark 为 2.688，低于 AudioSeal 的 48.420，感知语音质量评估 (perceptual evaluation of speech quality, PESQ, 越高越好 ↑) 上 SSTMark 为 1.142，低于 AudioSeal 的 4.088，表明移除水印需引入更大失真。消融显示将文本转语音骨干由 CosyVoice 换为 F5-TTS 后信号处理平均从 90.2% 与 83.4% 变为 84.7% 与 75.4%，将语音转文本骨干由 Whisper 换为 Canary-1B-v2 后变为 84.7% 与 73.0%，均低于默认配置但仍稳定，全程免训练且未报告实时因子或推理时延，也未做人工主观听测，仅以客观代理指标与文本指标评估。

**适用边界与深读导览：** 结论成立依赖语音足够长且可懂以保留可恢复文本、收发共享同一水印密钥 \(k\) 且检测阈值按干净语音标定后固定，短语音、强失真致转录失败或密钥失配时未验证。补充材料提供 10 个匿名演示音频共 5 对非水印与水印样本，可对照语义保留与重合成音色，论文未提供人工主观听测分数，短时语音鲁棒性作者已明确列为未来工作。后续值得紧盯语义保留与可嵌入检出空间的权衡，以及转录误差如何传导至密钥条件比特偏置的可恢复性，这决定了语义级水印在真实部署中的失效边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 生成语音可懂而波形易变，信号级水印为何难以存活

近年来语音生成模型在自然度、表现力与说话人相似度上快速提升，合成语音已能支撑多种下游应用，也让机器生成与真实录音更难区分。随之而来的冒充、诈骗与虚假信息风险不断上升，来源可信与治理问题变得紧迫。被动式深伪检测只能在内容发布后依据声学伪影或分布异常做判断，属于事后鉴别。水印则希望在生成侧主动植入可机验的来源证据，让后续流转中的合成语音仍能被追溯与验证。

现有语音水印多在信号级表征中嵌入与验证，例如直接作用于波形或频谱，或在生成过程与中间隐表征中耦合水印。代表性方案包括 AudiowMark、WavMark、Timbre 与 AudioSeal 等，多采用深度编解码结构并依赖官方预训练权重与默认推理配置。为提升已知失真下的存活率，部分方法在训练中加入噪声层或模拟攻击模块，属于攻击感知的优化思路。然而一旦经历加性噪声、滤波、重采样、压缩、变速、平滑、回声或神经编解码重建，细粒度声学模式极易被削弱，验证所依赖的证据也随之衰减。

从滥用视角看，面向欺骗的生成语音在发布前往往会被再次加工，但加工必须保留可懂度，否则无法传递预期的欺骗内容。常见操作会大幅改变声学细节，却通常保留核心语义与语言实现。换言之，生成语音既是声学信号，也是语义载体。若水印只绑定波形细节，则在可懂内容完整而波形已变的条件下容易失效。若水印能绑定到语音所传达的语言内容，只要转写仍能恢复足够文本证据，验证就可能继续成立，这正是语义级水印的直觉起点。

SSTMark 据此提出免训练的语义级框架，不修改语音生成器内部过程，而是以后处理封装的形式先取预语音，再经语音识别恢复文本、做受控改写并重新合成。嵌入与验证都不依赖波形相似，而是关注转写级语义保留、说话人一致性与整体音频质量。评测需在固定误报率下比较检出率，阈值先在干净非水印语音上标定再固定用于全部受攻击样本，以模拟攻击类型未知的真实部署。后续方法部分将沿输入提示到可疑语音的完整链路展开。

### 转写改写再合成的三段式语义水印流程

为理解语义证据如何跨模态流转，先看整体流程。原文将 SSTMark 划分为预语音生成、水印注入与水印检测 3 个阶段，分别对应第 4.1 至 4.3 小节，涉及提示文本 \(p\)、预语音 \(s_{pre}\)、转写 \(x_{pre}\)、水印文本 \(x_{wm}\)、水印语音 \(s_{wm}\)、可疑语音 \(s_{sus}\)、待验转写 \(x_{sus}\) 与共享密钥 \(k\)。下图把语音到文本到语音的两段转换与键控改写画在同一张图里，便于对照信号与文本在何处分叉与汇合，为后文逐模块追踪做准备。

[![原论文 Figure 2：Overview of SSTMark. Given a prompt text p, the speech generative model G first generates…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5d6860808d28/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5d6860808d28/figure-2.png)

*论文图 2：三段式语义水印流程示意，从预语音到改写合成与检测（原论文 Figure 2）。*

结合图中实例看一次完整走通，用户给出提示文本 \(P\)，语音生成模型 \(G\) 先产生预语音 \(S_{pre}\)，其内容对应 The evidence is very strong，改写后为 The evidence is quite strong。语音到文本模型 \(A\) 把该语音转写为 \(x_{pre}\)，文本水印模块 \(W\) 在密钥 \(k\) 控制下把 very 改写为 quite，得到水印文本 \(x_{wm}\)。文本到语音模型 \(T\) 再把改写文本合成为水印语音 \(S_{wm}\)，图中红色片段示意内容变化而非加密波形。检测时可疑语音 \(S_{sus}\) 同样先经 \(A\) 得到 \(x_{sus}\)，再由检测器 \(D\) 在同一 \(k\) 下验算并输出水印或非水印。

以 1 秒音频为例走一遍信号形态，全部音频在扰动与检测前重采样至 16 kHz，因此 1 秒对应 16,000 个采样点。预语音 \(s_{pre}\) 经 Whisper Large-v3 转写为词元序列 \(x_{pre}\)，其帧率与隐维度原文未披露。文本侧对每一词元 \(x_{i}\) 计算二进制编码 \(b_{i}\)，经词性过滤与候选筛选后完成替换，输出长度相近的水印文本 \(x_{wm}\)。CosyVoice 以对应预语音为参考音频把 \(x_{wm}\) 合成为 \(s_{wm}\)，实现中文本至多 200 个文本词元，平均合成时长约 40 秒。重采样后的波形仍为 16 kHz，但编解码码本与声学特征维度原文未披露。

该流程无需训练水印编码器，也无需访问生成器的对数几率、隐状态或解码器文本输出，只要求生成器能输出可被外部识别模型转写的波形。语音识别与语音合成模块均冻结并采用默认解码，不做攻击感知的联合优化。推理时按转写、改写、合成的顺序单向执行，检测时只做转写加计分，不做波形比对。阈值在干净非水印语音上按误报率标定后固定，\(z\) 值大于或等于阈值判为水印存在，小于阈值判为不存在，相等时的动作在原文校准规则中一并固定。

### 键控同义改写如何注入可检测的比特偏置

文本水印是语义绑定的核心，原文沿用基于同义改写的后处理路线。每个词元 \(x_{i}\) 先与其前一词元 \(x_{i-1}\) 经字符串哈希 \(h\) 与按位异或组合，再经随机二值映射得到编码 \(b_{i}\)，取值为 0 或 1。同一词在不同上下文中可能映射到不同比特，因此编码依赖局部上下文而非词表身份。由于哈希随机化近似均匀，非水印文本的 0 与 1 比例期望接近均衡，这是后续假设检验的零假设基础。编码结果去向是筛选可改写位置，而非直接改变语音波形。

只有通过词性过滤且编码为 0 的位置才进入替换流程，基于 BERT 的上下文过程先生成候选集 \(C\)，再用句子级相似度 \(S_{sent}\) 与词级相似度 \(S_{word}\) 过滤为 \(C^{\prime}\)。过滤条件为 \(S_{sent} \geq \tau_{sent}\) 且 \(S_{word} \geq \tau_{word}\)，其中 \(\tau_{sent}\) 固定为 0.83 已在原文披露，\(\tau_{word}\) 用于控制强度。\(\tau_{word}\) 越小约束越松，允许更多候选，注入更强。对每个保留候选重算键控编码，挑出编码为 1 且词级相似度最高者替换原文，从而推高文本中 1 的占比，形成可统计的偏置。

为让同一文本在不同密钥下呈现不同模式，原文在哈希中混入水印密钥 \(k\) 的哈希 \(h(k)\)，得到 \(b_{i}\) 与候选编码 \(b_{j}\) 的键控版本。嵌入算子 \(W(\cdot;k)\) 与检测器 \(D(\cdot;k)\) 共享同一编码规则，检测只检验与 \(k\) 绑定的偏置是否存在。记 1 的个数为 \(n_{1}\)，编码总数为 \(N\)，观测比例为 \(\hat{p} = n_{1} / N\)，零假设期望为 \(p_{0} = 0.5\)，计分 \(z\) 为分子 \(\hat{p} - p_{0}\) 除以分母 \(\sqrt{p_{0}(1-p_{0})/N}\)。（教学例子，非原文实测）若 \(N = 100\) 且 \(n_{1} = 65\)，则 \(\hat{p} = 0.65\)，分母为 0.05，\(z = 3.0\)，\(z\) 越大证据越强，输出去向是与固定阈值比较后给出二值判定。

该改写过程不更新语音识别与合成参数，也不训练文本水印本身的生成模型，只是按相似度约束做序列重写。较小的 \(\tau_{word}\) 会引入更大词汇偏离，文本保真指标随之下降，但说话人特征主要由合成参考音频决定，因此说话人相似度可保持稳定。推理代价集中在两次语音识别、一次受控改写与一次语音合成，检测代价为一次识别加计分。原文未披露候选数 \(K\)、哈希与相似度函数的具体实现细节以及检测阈值的具体数值，只给出误报率目标与标定方式。

### 保真度、信号处理与压缩扰动下的检出率

评测公平性先看协议，基线均用官方预训练权重与默认推理配置，在同一批生成语音与相同攻击下比较。预语音由 SpeechGPT 基于 LibriSpeech train-clean-100 生成，转写用 Whisper Large-v3，合成用 CosyVoice 且参考音频取自对应非水印预语音。检测阈值先在 1,000 个干净非水印样本上按误报率 1% 与 0.1% 标定，即 \(1 \times 10^{-2}\) 与 \(1 \times 10^{-3}\)，再固定用于全部受攻击样本。AudiowMark 按精确消息匹配单独处理，XAttnMark 因无官方代码未参评。所有音频在扰动与检测前重采样至 16 kHz，扰动保留可懂内容但覆盖从轻到重的多档强度。

为先建立整体印象，下图雷达汇总了固定误报率为 1% 时各方法在 AudioMarkBench 上的平均检出率，每个顶点对应一类攻击，轴上分值是跨多档强度的平均检出率，越靠外表示该类攻击下平均越能检出。图例区分 AudiowMark、WavMark、Timbre、AudioSeal 与 SSTMark，便于对照蓝色实线与其他虚线的包络差异，理解平均稳健的含义。

[![原论文 Figure 1：Robustness comparison under AudioMarkBench attacks \[23\] at a fixed false positive rate (FPR) of 1%.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7070cd2516f7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/7070cd2516f7/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：固定误报率下各方法跨攻击平均检出率雷达对比（原论文 Figure 1）。*

该雷达只有一个子图，蓝色实线代表 SSTMark，在噪声、速度、SoundStream、Encodec 与 Opus 等顶点上贴近外圈，包络最接近圆形，说明跨类型稳定性最好。对比之下，绿色点线代表 WavMark 在噪声顶点明显向中心塌陷，红色点划线代表 AudiowMark 在噪声与速度顶点接近圆心，橙色虚线代表 AudioSeal 在部分压缩顶点内收。原文强调优势是平均最稳而非每轴最优，无攻击顶点上多条基线贴近外圈而 SSTMark 略内收，与后文无攻击检出率低于 100.0% 的记录一致。

#### 保真度与文本保留

先看语音保真，表 1 在固定 \(\tau_{word} = 0.7\) 下比较说话人相似度与分布级音频质量，箭头已标明越高越好与越低越好。该对比不看波形级相似，因为改写加合成必然改变波形长度与细节，重点是语义保留、音色一致与整体分布质量是否可用。说话人相似度用 WavLM-Base-SV 提取的向量余弦相似度计算，FAD 用分布距离衡量音频质量，两者共同决定保真结论。

| Configuration | Speaker Sim ↑ | FAD ↓ |
| --- | --- | --- |
| AudiowMark [37] | 0.999 | 0.027 |
| WavMark [2] | 0.998 | 1.934 |
| Timbre [22] | 0.997 | 1.578 |
| AudioSeal [34] | 0.999 | 0.067 |
| SSTMark (Ours) | 0.985 | 0.001 |

表中 AudiowMark 为 0.999 与 0.027，WavMark 为 0.998 与 1.934，Timbre 为 0.997 与 1.578，AudioSeal 为 0.999 与 0.067，SSTMark 为 0.985 与 0.001。FAD（分布级音频质量指标）越低越好，SSTMark 的 0.001 为该表最低，说明重合成整体质量分布接近参考。说话人相似度越高越好，SSTMark 的 0.985 略低于其余接近 1.0 的信号级方案，但绝对值仍高，原因是改写加合成必然带来波形变化，原文因此不强调波形级相似。

再看水印强度如何影响文本与音频保真，表 2 让 \(\tau_{word}\) 从 0.9 放宽到 0.6，\(\tau_{sent}\) 固定为 0.83，观察五列指标的变化。该表是理解强度与保真权衡的关键，\(\tau_{word}\) 越小允许更多同义替换，预期水印更强但文本偏离更大，音频侧则主要取决于合成稳定性。四档取值覆盖常用工作区间，每档均报告说话人相似度、FAD、BERTScore、BLEU-2 与 BLEU-4，便于逐列比较趋势。

| 𝜏word | Speaker Similarity ↑ | FAD ↓ | BERTScore ↑ | BLEU-2 ↑ | BLEU-4 ↑ |
| --- | --- | --- | --- | --- | --- |
| 0.9 | 0.985 | 0.002 | 0.984 | 0.858 | 0.808 |
| 0.8 | 0.985 | 0.003 | 0.974 | 0.784 | 0.693 |
| 0.7 | 0.985 | 0.001 | 0.961 | 0.714 | 0.588 |
| 0.6 | 0.984 | 0.002 | 0.955 | 0.691 | 0.554 |

表中说话人相似度稳定在 0.985 至 0.984，FAD（分布级音频质量指标）在 0.002、0.003、0.001 与 0.002 间极低波动，说明强度主要改变用词而非音质与音色。BERTScore（语义保留指标）从 0.984 降至 0.955，BLEU-2 从 0.858 降至 0.691，BLEU-4 从 0.808 降至 0.554，按原文数值计算后者降幅为 0.254。\(\tau_{word} = 0.7\) 时对应 0.961、0.714 与 0.588，原文以此为默认工作点，兼顾较强注入与语义相似。

#### 信号处理扰动下的平均检出率

信号处理部分覆盖高斯噪声 10 dB、5 dB、0 dB，低通 1,000 Hz、500 Hz、250 Hz，高通 1,000 Hz、2,000 Hz、3,000 Hz，变速 ×0.75、×1.25、×1.5，平滑窗宽为 6 与回声 0.5 s，表头 Avg. 为跨全部条件与强度的宏平均，而非按样本合并。每类扰动含多档强度，强度超出基准默认范围但仍保留可懂内容，便于观察从轻到重的退化曲线，阈值全程固定。

| Method | No-atk | 10 dB | Gaussian Noise 5 dB | 0 dB | 1000 | Low-pass 500 | 250 | 1000 | High-pass 2000 | 3000 | ×0.75 | Speed ×1.25 | ×1.5 | Smooth wid=6 | Echo 0.5s | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AudiowMark [37] | 100.0 | 0.0 | 0.0 | 0.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 0.0 | 0.0 | 0.0 | 100.0 | 100.0 | 57.1 |

原文报告 SSTMark 在误报率 1% 与 0.1% 下平均检出率分别为 90.2% 与 83.4%，为可学习基线中平均最高，且各条件多在 89.3% 至 91.6% 间窄幅波动，无攻击时为 91.0% 与 84.7%，低于多条基线的 100.0%。展示行中 AudiowMark 平均为 57.1%，无攻击为 100.0%，但在 10 dB、5 dB、0 dB 与 3 个变速条件下均为 0.0%，在低通与高通六档均为 100.0%，呈现全胜或全败的两极分化。例外是 SSTMark 并非每列最优，原文将其归因于文本水印需要足够长的语言空间。

#### 压缩与神经编解码扰动下的检出率

压缩部分覆盖 MP3 32 kbps 与 16 kbps，量化 16 位与 4 位，SoundStream 16 与 4 量化器，Opus 48 kbps 与 16 kbps，Encodec 24 kHz，同样先在干净语音上固定阈值再测受攻击样本。该组对应传输与存储中常见的有损与神经编解码，码率与量化器档位直接决定信息丢失程度，阈值不随攻击重调，更贴近未知失真的部署假设。

| Method | No-atk | MP3 32 kbps | 16 kbps | Quantization 16 bits | 4 bits | SoundStream 16 quant. | 4 quant. | Opus 48 kbps | 16 kbps | Encodec 24 kHz | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AudiowMark [37] | 100.0 | 100.0 | 0.0 | 100.0 | 96.6 | 0.0 | 0.0 | 100.0 | 100.0 | 0.0 | 55.2 |

原文报告 SSTMark 在该组平均检出率分别为 90.0% 与 82.6%，仍为可学习基线中平均最高，跨码率与量化器仅在 88.9% 至 91.4% 间波动。展示行中 AudiowMark 平均为 55.2%，无攻击为 100.0%，MP3 32 kbps 为 100.0% 而 16 kbps 为 0.0%，SoundStream 两档均为 0.0%，Opus 两档均为 100.0%，Encodec 24 kHz 为 0.0%。原文指出 Timbre 在 Opus 上最优而 SSTMark 保持接近，SoundStream 上 SSTMark 在可学习基线中最好，说明严重编解码失真下语义证据仍可恢复。

### 查询预算、对抗代价与主干替换

#### 对抗移除的试探代价

除常见扰动，原文还用基于决策边界的 HopSkipJumpAttack 检验水印移除的对抗代价，并替换语音合成与识别主干检验通用性。攻击在波形域迭代逼近检测边界，查询预算 \(Q\) 取 100、300 与 500，预算越大攻击者允许试探检测器的次数越多。该设置模拟攻击者只能查询检测器二值输出而不知内部参数，成功标准是翻转判定且失真尽量小。保真用 PESQ（语音质量感知评价）、SI-SNR（尺度不变信噪比）与 ViSQOL（语音感知质量客观指标）衡量，计算对象均为攻击成功样本相对水印音频的失真，数值越高对攻击者越有利。分工上，HopSkipJumpAttack 负责在波形域寻找并精化对抗样本，三项指标负责从听感与信号两方面度量成功样本的劣化程度，两者搭配才能把移除难度换算成可比的失真代价。

按原文描述，该攻击先以随机或高斯噪声初始化找到能翻转检测器判定的起点，再迭代精化该起点，使其逐步贴近检测边界，同时缩小与原始音频的距离。这一先翻转后贴近的顺序决定了查询预算的作用，预算从 100 增至 300 与 500 时，攻击者有更多机会试探边界并压缩扰动。若预算耗尽仍未翻转，则视为该次移除失败，不计入成功样本的保真统计。上述过程均在波形域完成，不依赖水印内部参数，只依赖检测器返回的判定结果。语义级水印把证据放在可转写的文本实现中，波形级小扰动难以同步抹除多处词汇偏置，攻击者只能用更大失真破坏可懂度才能连带破坏转写。

#### 成功样本的失真对比

表 5 对比 SSTMark 与 AudioSeal 在 3 种查询预算下的成功样本保真，分值越高表示移除水印所需失真越小。三档预算分别对应轻度试探到充分优化，PESQ 越高语音质量越好，SI-SNR 越高信号失真越小，ViSQOL 越高感知质量越好。两行方法同表对比，可直接看出移除同一水印所需付出的听感与信号代价差异。

| Method | Query Budget | PESQ | SI-SNR | ViSQOL |
| --- | --- | --- | --- | --- |
|  | 100 | 1.142 | 2.688 | 1.652 |
| SSTMark (Ours) | 300 | 1.252 | 4.619 | 1.797 |
|  | 500 | 1.235 | 4.132 | 1.785 |
|  | 100 | 4.088 | 48.420 | 4.696 |
| AudioSeal | 300 | 4.365 | 55.511 | 4.726 |
|  | 500 | 4.416 | 59.405 | 4.756 |

表中 SSTMark 在 \(Q = 100\) 时为 1.142、2.688 与 1.652，在 \(Q = 300\) 时为 1.252、4.619 与 1.797，在 \(Q = 500\) 时为 1.235、4.132 与 1.785。AudioSeal 对应为 4.088、48.420 与 4.696，4.365、55.511 与 4.726，4.416、59.405 与 4.756。以 \(Q = 100\) 的 SI-SNR 为例，2.688 对 48.420 相差约 45.732，说明攻破 SSTMark 需引入大得多的信号级劣化，\(Q\) 增大到 300 与 500 时趋势不变。从预算维度看，SSTMark 三档分值均处于低位且波动有限，AudioSeal 三档分值均处于高位，说明结论不是单预算偶然，而是跨试探强度的一致差距。数值越低对防御方越有利，因此更低分意味着更难在不被察觉下移除。

#### 主干替换与未胜出项

主干替换方面，原文把 CosyVoice 换为 F5-TTS 后，在误报率 1% 与 0.1% 下信号处理平均仍为 84.7% 与 75.4%，编解码平均为 83.4% 与 73.8%。替换时保持另一侧主干与检测阈值标定方式不变，阈值仍先在干净未加水印语音上按目标误报率标定，再固定用于全部受扰样本，因此分值变化可归于合成风格与转写一致性的差异。把 Whisper 换为 Canary-1B-v2 后，信号处理平均为 84.7% 与 73.0%，编解码平均为 84.4% 与 74.0%。两组替换均低于原配的 90.2% 与 90.0% 量级，但仍保持高位稳定，说明框架不绑定单一识别或合成实现，代价是跨主干时转写一致性与合成风格变化会小幅拉低检出率。

未胜出项同样明确，SSTMark 无攻击检出率低于多条 100.0% 的基线，且在高通、低通等个别轻扰动上并非单列最优。原文把原因指向文本水印对长度的依赖，较短语音缺乏足够可改写位置，方差与置信区间、听众规模与失效案例在所给材料中未系统报告，人工听测 MOS（平均意见分）缺失，仅以机器指标代理质量。

### 短语音假设、部署边界与复现前提

方法假设语音内容足够长且可懂，转写能恢复充分语言证据。实现中文本至多 200 个文本词元，平均合成约 40 秒，短语音因可替换锚点过少难以形成稳定偏置。原文结论明确把扩展到短语音列为未来工作，意味着在留言级、指令级短句上的鲁棒性与检出率尚未验证。若识别把关键词误转或漏转，键控编码的上下文链也会变化，这是语义级方案特有的脆弱面。

部署条件亦有边界，评测为离线非因果批量处理，未验证流式分块、低前瞻或实时合成中的延迟、TTFA（首音频时延）与 RTF（实时系数）。实验仅说明单台 NVIDIA Tesla V100-SXM2-32 GB 服务器，未披露数量、整批耗时与单条时延，无法推算工程成本。扰动虽覆盖 11 类并含超出基准的更强档，但仍属事后处理威胁模型，未覆盖自适应伪造或多轮转写改写，方差与误差棒同样未报告。

工程选型上 SSTMark 为免训练后处理封装，不更新语音识别、语音合成与文本改写模型，适合已有生成器外挂。但使用方必须保管并同步水印密钥 \(k\)，嵌入与检测用同一 \(k\) 才能重建相同比特规则，不同 \(k\) 下同一文本模式不同。阈值按干净语音标定后固定，部署中无需预知攻击类型，工作点一经选定，相等时按标定规则判定。AudiowMark 的精确匹配天然误报较低，比较时需注意工作点不同，不能直接等同于可学习阈值方案。

复现前提方面，训练数据实为无训练，提示取自 LibriSpeech train-clean-100，校准用 1,000 个干净非水印样本，\(\tau_{sent}\) 固定为 0.83，\(\tau_{word}\) 默认 0.7。所给材料包含伪代码、SpeechGPT 指令模板与扰动参数附录，但未提供可验证的代码、权重或数据下载，XAttnMark 缺官方代码未参评，10 个匿名演示文件本轮未收到。区分三件事，代码是否开源、权重是否提供下载与系统是否可直接运行，在原文中均未得到可验证的肯定答复，复现需自行对接识别与合成实现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频在扰动与检测前重采样至 16 kHz，文本输入至多 200 个文本词元，平均合成时长约 40 秒，扰动覆盖噪声、滤波、变速、压缩与神经编解码，帧长步长与码本维度原文未披露
- **训练与评测数据**：无模型训练阶段，预语音由 SpeechGPT 基于 LibriSpeech train-clean-100 生成，阈值校准用 1,000 个干净非水印样本，评测在同一批生成语音与相同攻击下进行
- **算力与训练耗时**：实验在配备 NVIDIA Tesla V100-SXM2-32 GB 的服务器上完成，原文未披露设备数量、训练步数与整批耗时
- **核心超参数与配置**：句子级阈值固定为 0.83，词级阈值默认 0.7 并对比 0.9、0.8 与 0.6，误报率目标为 1% 与 0.1%，识别与合成均用默认解码
- **推理速度与部署开销**：原文未披露 RTF、时延、吞吐与显存，注水需依次执行识别、改写与合成，检测需再次识别加计分
- **开源产物与协议状态**：所给材料未提供可验证的代码、权重或数据下载，XAttnMark 因无官方代码未参评，演示音频本轮未收到
- **附录与补充材料要点**：所见附录含注水与检测伪代码、SpeechGPT 指令模板、11 类扰动参数与增强强度、合成与识别主干替换结果

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 AudioMarkBench 信号处理编辑平均 TPR 为 90.2% 与压缩编辑平均 90.0%，在可比可学习基线中平均最高且跨强度保持稳定。

- 核心优势：对抗移除代价显著，Q 为 100 时成功对抗样本 SI-SNR 仅 2.688、PESQ 仅 1.142，远低于 AudioSeal 的 48.420 与 4.088，需更大失真才能翻转检测。

- 核心优势：免训练离线封装设计，仅需外部可转录波形而无需生成器内部对数几率或隐状态，附录 A 与 B 给出注入检测伪代码与指令模板。

- 主要短板：无攻击 TPR 为 91.0% 低于 WavMark 等基线 100.0%，说话人相似度 0.985 低于基线 0.999，BLEU-4 随阈值放宽从 0.808 降至 0.554，并非单条件全胜。

- 主要短板：全程未做人工主观听测，仅以 FAD、说话人相似度、PESQ、SI-SNR 等客观代理指标评估，缺 MOS、CMOS 或 ABX 听众数与置信区间。

- 主要短板：全链路为离线串行封装，未报告实时因子、算法前瞻、帧块延迟与测试硬件规格，无端到端延迟吞吐显存功耗实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
