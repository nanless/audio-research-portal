---
title: "AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis"
date: 2026-12-14
draft: false
description: "针对七类标签装不下真实情感与多轮多模态冗余干扰理解的问题，AuEmoChat 用离散真实情感词空间、情感引导的词合并与情感流匹配生成语音，在 NCSSD-EmCap 上提升自然度与情感一致性，代价是合并率与码本容量需折中且实时开销未验证。"
tags: ["流匹配", "向量量化", "语音对话系统", "语音合成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "真实情感如何被离散成词并在多轮对话中保留与渲染"
paper_digest_original_title: "AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835562"
paper_digest_workbench_source_sha256: "c093834066ff88b113a49622b35d9644f35b1ea51dd886f093b16a9577f8e550"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835562"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.15755v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音合成"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对七类标签装不下真实情感与多轮多模态冗余干扰理解的问题，AuEmoChat 用离散真实情感词空间、情感引导的词合并与情感流匹配生成语音，在 NCSSD-EmCap 上提升自然度与情感一致性，代价是合并率与码本容量需折中且实时开销未验证。"
paper_digest_reader_sections: [{"heading":"七类标签为何装不下真实对话情感","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三段式全流程与一句话数据走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"真实情感编解码器如何学出离散情感词","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"情感引导合并、自回归预测与情感流匹配","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主观与客观评测证明了什么又付出了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhenqi Jia"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuan Zhao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Aruukhan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Rui Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d2f78443bbf3a114615756a8c6e9b8447407cbb0d7c1625463644886d425e2ed","url":"/audio-research-portal/client/papers/2026-12-14/conference-b02de3685202b4bd88237520/citation.bib"},"citation.json":{"sha256":"8cae5c70c385b4c29138c0b6a8b71394a7971344a4050b5beafdb737e4cba894","url":"/audio-research-portal/client/papers/2026-12-14/conference-b02de3685202b4bd88237520/citation.json"},"citation.ris":{"sha256":"3f0132018c6586a67f4058ad133c92739980553ed36f69a3cfcad22788d9a02a","url":"/audio-research-portal/client/papers/2026-12-14/conference-b02de3685202b4bd88237520/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"71619200a4e5fa13f13149fbd63177c05279de798b15cf0ca44de8d31be6acb7","url":"/audio-research-portal/client/papers/2026-12-14/conference-b02de3685202b4bd88237520/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835562"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835562"
paper_digest_conference_doi: "10.1145/3767308.3835562"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835562"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.15755v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6f6001e6ce2d9ae3d556d5afee02d2322a4edb603b70fb011544d6d081a3c2cc"
paper_digest_api_reader_plan_sha256: "d943d240b83249a32b0e97d833a2af8f1405252fb3990897f603d708cc9aa9bf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8f033436d46a27205140ffc9e04955cd16f6bbaf7c7f3b109906abcd3d2a0219"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ba9b7a0735503661b4c73261f31340f5cfd76c0fef6ae72116ec4deaa8facead"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "439935a209c5a420895b000d4736000cdfc592bd97f37313bf88a359e362a410"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3d84ed177e5fa2153080f90e5d6e30209a3dee12763a0b0ca0254d49f048f803"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 真实情感如何被离散成词并在多轮对话中保留与渲染

> 英文题目：*AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835562`
> DOI：`10.1145/3767308.3835562`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835562) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.15755v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zhenqi Jia：机构信息未能从会议 PDF 纯文本可靠映射
- Yuan Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Aruukhan：机构信息未能从会议 PDF 纯文本可靠映射
- Rui Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Haizhou Li：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 对话语音合成（Conversational Speech Synthesis，CSS）以包含说话人、文本与语音的多轮用户-智能体对话历史为输入，在给定目标说话人与目标文本后输出目标语音，要求韵律与情感与上下文一致。现有主流路线依赖愤怒、厌恶、恐惧、幸福、悲伤、惊讶与中性七类基本情感标签建模情感，无法区分兴奋、愉悦与含泪喜悦等同属幸福的细粒度真实情感（Authentic Emotion，AuEmo），因而表达趋于平均化。另一瓶颈是随轮次增长，文本与语音词元序列迅速变长，大量冗余词元稀释注意力并引入噪声，直接干扰目标情感推断与声学建模。

**核心思路与方法架构：** 与同样建模多模态历史的 Chain-Talker 相比，实质增量是用从大规模情感语音中学到的离散真实情感词元空间替代有限标签，并以情感锚点指导的合并压缩历史，再以情感约束的流匹配（Flow Matching）渲染波形。对单条样本，历史每轮文本经字节对编码分词器得到文本词元，历史语音经 CosyVoice2 语音分词器得到语音词元，同一段语音另经真实情感编解码器（AuEmoCodec）得到每轮一个真实情感词元，码本尺寸为 1000 且训练后激活 750 个，量化级为 [8, 5, 5, 5]，连同说话人词元按轮次拼接。真实情感引导的词元合并（AuEmoToMe）在每轮内对文本与语音分别计算余弦相似度并划分源集与目标集，选前 k 对以该轮真实情感词元为锚加权聚合，再恢复时序得到压缩历史。自回归模型以压缩历史与目标说话人及文本为条件，先预测目标真实情感词元再预测目标语音词元。渲染侧以双向门控循环单元建模压缩历史得到上下文条件，以真实情感编码器映射目标词元得到情感条件，连同声学先验共同约束从高斯噪声到梅尔谱的传输场，仅在归一化时间 t > 0.7 时加入分类器梯度引导，t 恰等于 0.7 时不引导，最终经 HiFi-GAN 声码器输出波形。原文未说明采样率、模型参数量与冻结范围，也未限定流式约束。

**关键实验与核心代价：** 在 NCSSD-EmCap 测试集上，AuEmoChat 的自然度（Naturalness-DMOS，N-DMOS，越高越好 ↑）为 4.171，高于最强可比基线 Chain-Talker 的 3.955。同一测试集上，情感一致性（Emotion-DMOS，E-DMOS，越高越好 ↑）为 3.979，高于 Chain-Talker 的 3.756。同一设置下，词错率（Word Error Rate，WER，越低越好 ↓）为 9.14，低于 Chain-Talker 的 15.07。同一设置下，真实情感准确率（Authentic Emotion Accuracy，AuEmoACC，越高越好 ↑）为 28.71，高于 Chain-Talker 的 24.12。关键消融显示，去掉流匹配中合并上下文条件后，WER 为 13.63，梅尔倒谱失真（Mel Cepstral Distortion，MCD，越低越好 ↓）为 7.610，说话人相似度（Speaker Similarity，SpkSIM，越高越好 ↑）为 72.61，对应完整模型为 9.14、6.847 与 78.03。主观听测由 30 名受试者完成，情感准确率用 emotion2vec 在七类空间评测，真实情感准确率则用自训 AuEmoCodec 评测而存在自评偏向，原文未提供 UTMOS、DNSMOS 等第三方神经代理指标与推理时延或实时率（Real-Time Factor，RTF ↓）实测。

**适用边界与深读导览：** 结论成立前提是 NCSSD-EmCap 的英语对话分布、平均 13.2 轮的上下文长度与 25 名说话人覆盖，未验证多语言、强口音、长对话外推与真实部署噪声下的稳定性。代码与演示在正文给出 <https://github.com/AI-S2-Lab/AuEmoChat> 并称将公开，但无现成权重与可试听演示页验证，附录 A 至 D 在输入中不可见而无法核对标注提示与局限细节。值得深读的线索是离散真实情感词元是否真正解耦语义与音色，以及情感锚点加权合并与分类器引导在多大程度上以可接受的信息损失换来情感一致性。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AI-S2-Lab/AuEmoChat> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 七类标签为何装不下真实对话情感

会话语音合成要根据多轮对话历史为目标语句生成语音，输入是交替出现的用户与智能体话轮，记为 \(U_{1}\) 到 \(U_{J}\) 的历史与待合成的 \(U_{N}\)。每一历史轮 \(U_{i}\) 包含说话人 \(P_{i}\)、文本 \(T_{i}\) 与语音 \(S_{i}\)，说话人标注说明谁在何时说话，例如用户先问是否能听见，智能体回答听得很清楚，用户再表达迷失感，智能体安慰并在目标轮承诺陪伴。目标轮已知说话人 \(P_{N}\) 与文本 \(T_{N}\)，需求出语音 \(S_{N}\)，且韵律与情感要与上文一致。

下面先看新旧两条路线的对照示意，重点比较上半部分有限标签加冗余上下文与下半部分真实情感词空间加合并后上下文在输入、建模与输出上的差别，约 30 字以上的导读有助于一次看清改动位置。

[![原论文 Figure 1：Previous CSS models rely on a limited emotion label space and directly model redundant multimodal…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-1.png)

*论文图 1：旧路线用有限标签与冗余上下文直接建模，新路线用真实情感词空间与合并后上下文建模并渲染语音（原论文 Figure 1）。*

该示意图上半为旧路线，顶部只有 7 个表情代表有限情感标签空间，中部为上下文建模与语音渲染，底部展开 \(U_{1}\)、\(U_{2}\) 到 \(U_{3→J}\) 的冗余多模态词，每轮都保留两个文本词与四个语音波形词。下半为 AuEmoChat，顶部为两行共十余个表情的真实情感词空间，中部为合并后上下文建模与真实情感语音渲染，底部同轮词数明显减少，每轮仅保留一个文本词与两个语音波形词，右侧输出表情更夸张，意在表达更真实的情感。

瓶颈有两处。第一是标签空间太窄，传统做法沿用 6 种基本情感加中性共七类，无法区分同属高兴的兴奋、愉悦与含泪的喜悦，而人类可表达的情感数量远超此范围，细粒度混合情感因此被抹平。第二是上下文太冗余，轮数增加时文本词与高码率语音词迅速累积，大量与当前情感无关的词稀释注意力，干扰目标情感判断与声学建模，这是后续合并与引导要解决的前提。

### 三段式全流程与一句话数据走向

AuEmoChat 分为 3 段。第一段是多模态对话切分，分别得到文本词、说话人嵌入、语音词与真实情感词。第二段是基于合并的真实情感理解，先用情感引导的合并压缩历史，再用自回归模型先预测目标真实情感词，再预测目标语音词。第三段是融合上下文的真实情感渲染，以合并后上下文、目标情感词与声学先验共同约束流匹配生成梅尔频谱，最后由声码器成波。

下面导读总体架构图，左侧为切分示例与四个切分器，中间为合并、自回归拼接与流匹配渲染，右侧为真实情感编解码器训练链路，阅读时可按从左到右再到右上独立分支的顺序追踪张量去向。

[![原论文 Figure 2：The left side illustrates the overall framework of the proposed AuEmoChat, which includes:…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-2.png)

*论文图 2：左侧多模态切分、中间合并理解与自回归预测加流匹配渲染、右侧真实情感编解码器训练流程（原论文 Figure 2）。*

该架构图左侧列出对话历史 \(P_{1}\) 到 \(P_{J}\) 与目标轮 \(P_{N}\) 的说话人、文本与语音示例，经文本切分器、说话人嵌入、语音切分器与真实情感切分器得到 4 路嵌入。中间下方将历史多模态词送入真实情感引导合并，得到合并后历史词，再与目标轮词拼接并自回归输出目标情感词与语音词加结束符，上方分别经合并上下文编码器、情感编码器与流匹配网络得到 \(F_{ctx}\)、\(F_{e}\) 与 \(\mu\)，共同驱动从噪声到梅尔频谱的流匹配。右侧为编解码器训练，情感语音经情感编码器、有限标量量化下投影与取整进入真实情感词空间，再经上投影由裁判模型打分监督。

以教学例子贯穿一次，取第 3 轮用户文本为 I feel so lost.，目标轮智能体文本为 I will be here for you.。文本切分得到每轮文本词嵌入 \(f^{T}\)，说话人嵌入得到 \(f^{P}\) 以区分用户与智能体，语音切分得到历史语音词 \(f^{S}\)，真实情感切分得到每轮一个情感词 \(f^{E}\)。按轮拼接成 \(U_{1→J}\)，目标轮拼接起始符、说话人与文本词成 \(U_{N}\)，合并后历史与目标拼接先出 \(f^{E}_{N}\) 再出 \(f^{S}_{N}\)，3 路条件生成梅尔频谱并成波。各分支张量形状、帧率与特征维度原文未披露，此处不补数值。

### 真实情感编解码器如何学出离散情感词

预设标签只能区分愤怒、厌恶、恐惧、高兴、悲伤、惊讶与中性 7 种状态，难以区分兴奋、愉悦与含泪的喜悦等同属高兴的细腻差异。论文还引用约 34,000 种人类情感的论述，说明单选一类的离散范式难以覆盖对话中的真实情感。开放词表虽能扩充词数，却引入大量近义重复而难以解耦，反而增加建模难度。离散真实情感词空间为不同真实情感状态分配独立词项，允许一个词项承载多种情感成分的混合表达，因而更贴近多轮对话中的复杂情感。

#### 离散编码链路与七轴监督

具体链路从情感语音段 \(S_{i}\) 出发，先经语音情感编码器提取情感表示，再经有限标量量化下投影映射到低秩量化空间并做有界取整，量化等级为 \([8, 5, 5, 5]\)，得到离散编码即真实情感词 \(f^{E}_{i}\)。码本名义容量为 1000 个词项，训练后激活 750 个词项，未激活词项不参与后续预测与渲染。这种名义容量与有效利用率的差异本身就是选型依据，容量增至 1400 个以上时利用率下降且判别性能回落，说明更大码本并不等于更好表示。

该词项再经有限标量量化上投影回到高维表示，并重建多轴感知分数 \(P^{ae}_{i}\)。监督目标 \(GT^{ae}_{i}\) 来自 Gemini-2.5-Flash 对同一段语音在 7 个基本情感轴上的感知打分，两者之间取均方误差进行训练。训练目标不是重建原始波形，而是有意避开发音内容与音色细节，使词项集中承载人类感知的情感差异。代表性打分示例与提示词在原文附录中说明，所给材料未见附录，此处不转述具体分值。

从数学动机看，下投影加有界取整把连续情感表示压缩为可枚举的离散符号，便于以词项为单位参与合并与自回归预测。上投影加多轴重建则把离散符号拉回到可比较的感知空间，用均方误差约束七轴一致。当输入情感模糊或混合时，重建目标本身呈多轴共存，离散词仍取最接近的混合模式，而不会坍缩为单一基本类，这正是该空间比单选标签更细腻的原因。

#### 与常见编解码器的分工及使用方向

与常见语音编解码器的分工不同，语义类与声学类编解码器多依赖识别监督或重建原始波形，得到偏向内容、韵律、音色或声学细节的词项。真实情感编解码器只重建七轴感知分数，因而词项更偏向情感判别而非发音准确性。这种取舍使后续模块可以直接以情感词为锚点参与合并与预测，不必从语义词中间接推测情感，也为渲染侧的分类器引导留下可用的判别依据。

训练方向与使用方向需要分开理解。训练时方向是从语音到离散词再到感知分数，误差来自重建分数与裁判打分的差异，用于更新编码器与量化投影。使用时只做前向查词，给定历史语音直接输出最接近的真实情感词，不更新参数。该词随后承担三重用途，一是作为每一轮合并时的情感锚点，二是作为目标轮最先预测的符号，三是作为渲染侧的情感条件与分类器依据，从而决定下游语音的情感走向。

若把该词项换成受限标签或开放词表，情感粒度和解耦能力都会受损。受限标签把混合情感硬归为一类，开放词表则以近义扩充增加混淆，情绪说明文字虽直观却难以作为稳定的预测符号。相比之下，离散真实情感词以数据驱动的 750 个有效词项覆盖更广的情感分布，既保持符号稳定性，又保留多轴混合的表达能力，因此更适合长对话中的情感理解与渲染。

### 情感引导合并、自回归预测与情感流匹配

长对话历史会使文本词与语音词迅速累积，其中大量重复表述会干扰情感判断。真实情感引导合并的思路是分模态压缩而保留情感相关上下文，文本与语音各自成组处理，避免跨模态相似误合。每一轮的情感词充当情感锚点，用于在压缩中护住关键情感线索，使合并后的序列更短而情感指向更集中。

#### 合并执行与自回归预测

历史序列按对话轮次组织，每一轮依次排列说话人词、文本词、真实情感词与语音词，目标轮仅以起始符、说话人词与文本词作为条件输入。合并后历史与目标条件拼接后，先输出目标真实情感词，再输出语音词并以结束符终止，使情感判断先于声学展开并全程约束语音生成，避免绕过情感直接拟合声学。

对每一历史轮，文本词序列与语音词序列分别构成待合并集合 \(X^{M}_{i}\)，其中 \(M\) 取文本或语音，情感词 \(f^{E}_{i}\) 充当情感锚点。按合并率 \(\rho\) 将集合分成源集与目标集，计算余弦相似度选出最相似的前 \(k\) 对，对每一对按其与情感锚点的相似加权聚合，合并后恢复时间顺序并跨轮拼接成 \(f^{his}_{merged}\)。文本与语音分开合并，避免把语义相近但情感指向不同的跨模态词项错误合在一起。

自回归预测分为两个步骤，先将合并后历史与目标轮起始符、说话人与文本词拼接，再预测目标真实情感词 \(f^{E}_{N}\)，然后以该情感词为附加条件生成目标语音词序列 \(f^{S}_{N}\) 并以结束符收尾。先情感后语音的顺序使情感判断显式化，语音生成不能绕过情感词。若去掉合并，模型将直接面对冗长原始序列，注意力易被无关词带偏。若去掉情感引导，合并可能误删关键情感词。

#### 渲染条件与后期引导

渲染侧有三类条件，合并后历史经双向门控循环单元得到上下文条件 \(F_{ctx}\)，目标情感词经情感编码器得到情感条件 \(F_{e}\)，目标语音词先提取声学先验 \(\mu\)。训练时定义从高斯噪声 \(x_{0}\) 到真实梅尔频谱 \(x_{1}\) 的插值路径，时间 \(t\) 在 0 到 1 之间，最小噪声系数 \(\sigma_{min}\) 取 \(10^{-6}\)，学习预测向量场去拟合从噪声指向真实频谱的传输方向。推理时方向反过来，从噪声出发沿学到的向量场求解常微分方程，逐步得到 \(x_{1}\)，再由声码器成波，两阶段方向不可混淆。

流匹配损失对噪声、真实频谱与时间求期望，比较预测向量场与目标传输方向的平方差异，使预测贴近从噪声指向真实频谱的方向。声学先验取自预测的目标语音词，上下文编码器捕捉全局对话上下文，情感编码器将情感词映射到调节空间。辅助分类器即预训练的真实情感编解码器，最终梅尔频谱经 HiFi-GAN 声码器转成波形。

分类器引导只在后期生效，辅助分类器对中间梅尔状态估计其符合目标情感词的对数几率，梯度加到原向量场上，强度由示性函数 \(I(t \gt  r)\) 控制，阈值 \(r\) 等于 0.7。当 \(t\) 大于 0.7 时加引导，当 \(t\) 等于 0.7 或更小时不加，理由是早期状态接近噪声且无稳定情感谱时结构，过早引导会引入噪声梯度。去掉情感条件、去掉引导或去掉合并后上下文条件的三组消融分别对应情感、精修与上下文 3 路的贡献。

### 主观与客观评测证明了什么又付出了什么

评测协议先讲公平性。数据为 NCSSD-EmCap，含 DailyTalk、NCSSD 与 MultiDialog 三部分，已按 8:1:1 划分，所有基线统一配置为使用真实情感词空间，避免标签空间不一致带来的不公平。主观侧为自然度与情感两项差分平均意见分，30 名熟练英语听音人每样本至少听 3 遍并结合上下文打分，结果带 95% 置信区间。客观侧用词错误率、梅尔倒谱失真与说话人相似度衡量质量，用七类空间的情感准确率与真实情感词空间的真实情感准确率衡量情感，前者经 emotion2vec 判定，后者经训练好的真实情感编解码器判定，分母均为语句数而非错误占比。

下表为精简的主客观对照，原文完整 Table 1（本精简表未列出）还包含更多基线行与主观分列，此处仅保留最强基线与本文模型的四项客观数，以紧扣正文逐字原句可覆盖的范围，表前说明已交代列含义与方向，↑ 为越高越好，↓ 为越低越好。

| 方法 | WER（↓） | MCD（↓） | EmoACC（↑） | AuEmoACC（↑） |
| --- | --- | --- | --- | --- |
| Chain-Talker | 15.07 | 7.686 | 57.16 | 24.12 |
| AuEmoChat | 9.14 | 6.847 | 61.04 | 28.71 |

该表后解释关键对照，AuEmoChat 相对 Chain-Talker 将词错误率从 15.07 降至 9.14，将梅尔倒谱失真从 7.686 降至 6.847，说明发音准确性与声学保真度同时提升。情感侧从 57.16 升至 61.04，从 24.12 升至 28.71，真实情感空间的提升幅度更能说明超出七类标签的细粒度建模收益。正文还报告主观分从 3.955 与 3.756 升至 4.171 与 3.979，差值分别为 0.216 与 0.223，说话人相似度达 78.03，为同组最高，但此处精简表未重复该三数以避免超出引文覆盖。

下表为融合上下文条件的消融精简，原文完整 Table 2（本精简表未列出）还包含替换情感表示与去掉合并的多行，此处仅保留完整模型与去掉融合上下文条件一行的三项质量数，均为正文逐字原句直接给出的成组写法，单位保留在表头方向符侧而不逐格追加。

| 方法 | WER（↓） | MCD（↓） | SpkSIM（↑） |
| --- | --- | --- | --- |
| AuEmoChat | 9.14 | 6.847 | 78.03 |
| Abl.8 去除融合上下文条件 | 13.63 | 7.610 | 72.61 |

该表后解释代价，去掉融合上下文条件后词错误率从 9.14 升至 13.63，梅尔倒谱失真从 6.847 升至 7.610，说话人相似度从 78.03 降至 72.61，说明上下文对发音与音色保持至关重要。同表系的另一对照显示，在自然度差分平均意见分上，Abl.4 去除全部合并模块为 3.817 分，完整 AuEmoChat 模型为 4.171 分；在情感准确率上，Abl.4 为 57.97%，完整模型为 61.04%；而 Abl.1 用有限标签替换真实情感词后真实情感准确率仅 20.38%，远低于完整模型的 28.71%，指向标签空间本身的瓶颈。

下面导读合并率环形柱状图，五个扇区分别对应情感准确率、梅尔倒谱失真、说话人相似度、词错误率与真实情感准确率，每扇区内六根柱按 0%、15%、30%、45%、60%、75% 合并率着色，阅读时先认扇区标签与箭头方向，再按颜色找对应合并率数值。

[![原论文 Figure 3：Analysis results of different token merging rates on speech quality and emotion expressiveness.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c4f54f32f23f/figure-3.png)

*论文图 3：不同词合并率下五个语音质量与情感指标的环形柱状对比，30% 在四项上最优（原论文 Figure 3）。*

该图后解释趋势与例外，在标为 EmoACC（↑）的扇区中代表 30% 合并率的浅蓝色柱达 61.04，为该扇区极大值，在标为 AuEmoACC（↑）的扇区中同色柱达 28.71，亦为极大值，在标为 MCD（↓）的扇区中同色柱为 6.847，为该扇区极小值，在标为 WER（↓）的扇区中同色柱为 9.14，亦为极小值。例外在标为 SpkSIM（↑）的扇区中，代表 15% 合并率的紫色柱达 78.53，为该扇区极大值，代表 30% 的浅蓝色柱为 78.03，仅次优，说明适度合并去冗余有益，过度合并至 60% 与 75% 则因信息丢失使五项全面回落，因此推理取 30% 以兼顾情感与质量。

### 边界、未验证条件与复现前提

假设边界首先是数据与裁判。全部定量结论来自 NCSSD-EmCap 集合，该集合整合日常对话与多轮交互语音，未在多语、多风格或强噪声通话条件下验证。该集合包含约 384 小时语音、18,580 个对话与 245,984 个话轮，平均每个对话约 13.2 轮，覆盖 25 位说话人，其中男性话轮 124,599 条与女性话轮 121,385 条。数据按 8 比 1 比 1 划分为训练集、验证集与测试集，真实情感编解码器与对话合成模型沿用同一划分，避免跨划分比较带来的偏差。

真实情感词的学习依赖 Gemini-2.5-Flash 的七轴感知打分，若裁判本身对某些细粒度情感不敏感，码本会继承其偏差。码本名义容量为 1000 个词项，训练后激活 750 个词项，容量增至 1400 个以上时利用率下降且性能回落，说明大码本不等于更好表示。训练使用 4 张 NVIDIA A100 显卡，批量大小为 4 且梯度累积步数为 8，该配置只说明复现成本，不直接决定情感质量。

#### 未验证条件与评测边界

未验证的部署条件包括实时性与鲁棒性。原文未披露相对实时率、首包延迟、吞吐与显存占用，也未说明流匹配采样步数与分块缓存，无法判断虚拟助手、语音助手、智能家居与车载设备等交互场景能否满足时延要求。合并率为 30% 是该数据集上的经验最优，换数据或换轮数分布后是否仍最优未知。主观评测虽有 30 名评测者与 95% 置信区间，但仍为实验室听音，未覆盖真实用户长期交互的偏好变化。

主观评测要求评测者先查看对话上下文并反复听音，再分别给出自然度与情感一致性打分，听音次数与上下文可见性是该结论成立的前提。客观评测同时考察发音准确性、频谱失真、说话人相似性与两类情感准确率，任一单项领先都不能直接等同于整体最优。跨方法比较只在同一划分与同一指标下成立，更换对照模型须重新核算差值，多因素同时变化时不作单项归因，所给材料未见附录中的补充实验细节。

#### 选型取舍与后续展望

工程选型上，若追求情感细腻度应保留真实情感词与分类器引导，若追求质量稳定应保留融合上下文条件，三者去掉任一都会在对应指标上付出代价。论文给出代码与示例链接，读者可按链接查看实际可得内容，不宜直接断言为作者已公开的长期可用资源。权重是否提供下载与系统是否可直接运行需以链接实际内容为准，所给材料未见附录。

未来工作指向多语扩展、更大规模情感语音训练与真实情感可解释性，这些在本文中仅为展望而无实测支撑。试听时宜对照已有方法逐轮听，先听历史轮的情感走向，再听目标轮是否承接上文的安慰或喜悦强度，重点比较长对话中目标轮的口齿与情感一致性，不凭单句第一印象下结论。训练目标是重建七轴感知分数，推理方向是查词后预测与渲染，两者不可混淆，检索外部知识与融合上下文的作用也须分开理解。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数。声学侧仅说明目标为梅尔频谱并经 HiFi-GAN 声码器成波，语音切分沿用 CosyVoice2 的语音切分器，流匹配噪声为标准高斯，插值时间 t 在 0 到 1 之间。
- **训练与评测数据**：NCSSD-EmCap 约 384 小时语音，18,580 个对话共 245,984 条语句，平均每对话 13.2 轮，覆盖 25 位说话人，其中男性语句 124,599 条，女性语句 121,385 条，按 8:1:1 划分训练集、验证集与测试集，AuEmoCodec 与 AuEmoChat 沿用同一划分。
- **算力与训练耗时**：AuEmoChat 训练使用 4 张 NVIDIA A100 GPU，批大小为 4，梯度累积步数为 8，原文未披露单卡显存、总步数与整批耗时。
- **核心超参数与配置**：情感码本名义容量为 1000，训练后激活 750 个词，有限标量量化等级为 8、5、5、5，流匹配最小噪声系数为 0.000001，分类器引导激活阈值为 r 等于 0.7 且仅当 t 大于 r 时生效，推理采用合并率 30%。
- **推理速度与部署开销**：原文未披露相对实时率、首包延迟、吞吐与显存占用，仅说明推理从高斯噪声出发求解常微分方程生成梅尔频谱，未给出采样步数与分块缓存。
- **开源产物与协议状态**：正文给出 <https://github.com/AI-S2-Lab/AuEmoChat> 用于代码与语音示例，本轮资源清单将其记为第三方提及且当前可达，未确认归属为作者资源，权重是否提供下载与系统是否可直接运行以该链接实际内容为准。
- **附录与补充材料要点**：所给材料未见附录正文，正文仅提及附录 A 含 Gemini-2.5-Flash 感知分数提示词与示例，附录 B 含更多实验细节，附录 C 含更多实验结果，附录 D 含局限与未来工作，均未能核实。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 NCSSD-EmCap 同一测试集 7 项指标均居首，N-DMOS 4.171 超 Chain-Talker 3.955 且 WER 9.14 大幅低于 15.07。

- 核心优势：8 组直接消融覆盖词元表示、合并策略与渲染条件三组，无任一消融在任一指标上反超完整模型。

- 主要短板：真实情感准确率用自训 AuEmoCodec 评测自身生成存在自评偏向，可能高估情感一致性优势。

- 主要短板：结论仅限 NCSSD-EmCap 英语分布与 25 名说话人，未验证多语言与长对话外推且基线统一改造后非原始版本比较。

- 主要短板：原文未提供推理时延或实时率 RTF 实测与第三方神经代理指标，无法判断部署代价与主客观一致性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
