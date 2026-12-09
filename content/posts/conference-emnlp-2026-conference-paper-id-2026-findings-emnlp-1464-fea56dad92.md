---
title: "When Models Hear What They Expect: Diagnosing Prosodic Heuristics in Multimodal Sarcasm Detection"
date: 2026-12-09
draft: false
description: "本文以中英反讽语料和五种模态条件证明加音频微升 F1 却系统性增加误报，误差聚集于高基频与不规则停顿的跨语言夸张韵律刻板印象仅改两维即可因果诱发高达 60.5% 的误报并迁移至另一模型家族。"
tags: ["评测协议", "表示探测", "信号处理", "语音", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "模型听见预期：多模态反讽检测中的韵律刻板印象诊断"
paper_digest_original_title: "When Models Hear What They Expect: Diagnosing Prosodic Heuristics in Multimodal Sarcasm Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1464"
paper_digest_workbench_source_sha256: "de1302a4f06940c00f458d867d84e056efe7a03e61cb4b2695d30dce78e884a0"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1464/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1464.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文以中英反讽语料和五种模态条件证明加音频微升 F1 却系统性增加误报，误差聚集于高基频与不规则停顿的跨语言夸张韵律刻板印象仅改两维即可因果诱发高达 60.5% 的误报并迁移至另一模型家族。"
paper_digest_reader_sections: [{"heading":"反讽字面与语气常相背：为何只看文本会误判","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五种模态条件分离词汇语义与韵律轮廓的诊断流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"误报贴近对照组却在编码器空间居中的双重视角","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"加音频后 F1 微升伴随误报系统性膨胀","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"仅抬高基频并拉长停顿即可诱发高达 60.5% 的误报","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表演性语料与编码器内部归因留下的开放缺口","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Magellan Technology Research Institute (MTRI)","Center for Language and Cognition, University of Groningen, the Netherlands"],"name":"Yongjian Chen"},{"affiliations":["Magellan Technology Research Institute (MTRI)"],"name":"Pengfei Wei"},{"affiliations":["Magellan Technology Research Institute (MTRI)"],"name":"Yiqun Sun"},{"affiliations":["Center for Language and Cognition, University of Groningen, the Netherlands"],"name":"Zhu Li"},{"affiliations":["Magellan Technology Research Institute (MTRI)"],"name":"Lawrence B. Hsieh"}]
paper_digest_abstract_sha256: "41571e565dba8e64e5b0ee83c2d932dcf6cbccc3257f510d05fe28927d4d4670"
paper_digest_sidecars: {"citation.bib":{"sha256":"aea89c501a4e1c5608b9c02944209fe381cdd7fdefc59da86d7d1cc6913c81e4","url":"/audio-research-portal/client/papers/2026-12-09/conference-fea56dad92c382e34dfa91ed/citation.bib"},"citation.json":{"sha256":"f2bb6419ee80acdbfed6cc0e7014eb477373983926e31ff82d13632ca0d53901","url":"/audio-research-portal/client/papers/2026-12-09/conference-fea56dad92c382e34dfa91ed/citation.json"},"citation.ris":{"sha256":"3ce2d3eb333d9d559bd0a08e30c11efeb65a83d98baaaf0dff2d5976c2e07e28","url":"/audio-research-portal/client/papers/2026-12-09/conference-fea56dad92c382e34dfa91ed/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8f13f4b1e3fcaf88cf57ada3e35bb178d85f6f0f53f7b01f26b0b8ea0377ab75","url":"/audio-research-portal/client/papers/2026-12-09/conference-fea56dad92c382e34dfa91ed/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1464"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1464"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1464"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1464/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1464.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "358b754e62789798162526481be6201201bb49ccefa179a032d908c7c849dd5e"
paper_digest_api_reader_plan_sha256: "9680f99745a2324a559062ca8244140c1aea315c9210a99c829d38e6ca0be061"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b77df54412f2516585f9ffb7e5742823b8b5ed6eaaae07e794f7a8d1aab4f8dd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a6374a5a11c46dff3f3a0c012996a98c7e22cf46af407469d4d73803854eb433"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f16ef4db8e8e001b7d092cec43e9aa694828c182917a7a59ebebbe1d621e0a13"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f83381ebd522d28695eb74494b5deb7942a96f5d928e75311f703e9e30e06213"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "33144400f4137e9f001c6233bfd38caff7aa1b4caa76279db6446b7b945700d0"
paper_digest_publication_view_derivation_sha256: "7a6ae1f98592324062219b25b51837b64585f73ac5100d56c10f7fa653824f42"
paper_digest_publication_view_article_sha256: "0a8d2d5a44beeb8e43806aef4482daa9085f6d00bfab817ceabef4d6f91b3c0a"
---

# 📄 模型听见预期：多模态反讽检测中的韵律刻板印象诊断

> 英文题目：*When Models Hear What They Expect: Diagnosing Prosodic Heuristics in Multimodal Sarcasm Detection*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1464`
> DOI：`10.18653/v1/2026.findings-emnlp.1464`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1464/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1464.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.7/10 | 实验充分 8.1/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yongjian Chen：Magellan Technology Research Institute (MTRI)；Center for Language and Cognition, University of Groningen, the Netherlands
- Pengfei Wei：Magellan Technology Research Institute (MTRI)
- Yiqun Sun：Magellan Technology Research Institute (MTRI)
- Zhu Li：Center for Language and Cognition, University of Groningen, the Netherlands
- Lawrence B. Hsieh：Magellan Technology Research Institute (MTRI)

## 📌 核心摘要

**问题与瓶颈：** 待检测对象为带转写文本的会话语音，输入包含声学波形与词法内容，输出为是否讽刺的二值标签。现有主流多模态大语言模型 (multimodal large language model, MLLM) 路线在文本可得时倾向走词法捷径，把文字语义当作判断依据而把韵律简化为表面响度与音高起伏。这种错位导致根本失效：当字面为非讽刺而语调被感知为夸张时，模型虚构出文字与语调不符的反讽，即使普通话真实标记是总停顿时长与基频 (fundamental frequency, F0) 轮廓复杂度而英语真实标记是整体偏低的基频与能量动态，模型仍沿用高平均基频与不规则停顿的跨语言刻板印象。

**核心思路与方法架构：** 与仅比较多模态条件下识别率的最接近基线相比，本文增量在于把性能比较推进为声学误差诊断与因果干预，保留零样本二分类评测而新增可控韵律操纵验证。沿单条非讽刺样本追踪，同一话语分别进入五种条件：仅文本、仅全语音、仅经 300 Hz 低通滤波的韵律音频、文本加全语音与文本加滤波音频，模型冻结参数离线输出 true 或 false。增强后波形一路由 Praat 经 Parselmouth 接口提取 66 维手工特征用于语料真值与误报画像，另一路经音频编码器映射为嵌入并以线性判别分析 (linear discriminant analysis, LDA) 投影检验误报在 Control 与 TP 判别轴上的位置，识别出的高平均基频与停顿不规则性再经基音同步叠加 (pitch synchronous overlap and add, PSOLA) 法回注到独立 Control 样本以检验是否诱发误报，从而区分表面相关与真实因果。

**关键实验与核心代价：** 在 MUStARD++ 英文集上，Gemini 3 Flash Preview 的平均 F1 在 TEXT-ONLY 为 69.6%，在 BIMODAL 为 74.7%，高于文本基线但伴随误报占比相对 TEXT-ONLY 上升 13.2 个百分点，而 BIPROSODY 为 73.0% 且误报上升 13.6 个百分点，呈现以漏检换误报的偏移。在 MSCD 中文集上对应 F1 从 76.4% 变为 77.0%，高于基线但误报上升 4.6 个百分点，同样未改善真阳性检出。仅操纵基频水平与停顿结构的因果探针在英文 Control 样本 (n = 95) 上诱发 33.55%-60.53% 的误报率，在中文 Control 样本 (n = 268) 上诱发 19.35%-40.65% 的误报率，其中 Omni 3.0 在英文 BIPROSODY 条件下的取值为 60.53%，高于同一探针下其他模型与条件组合的取值，反向操纵则以 29.5%-56.3% 的比例恢复正确。代价侧，PROSODY-ONLY 在 Omni 3.0 上的均值 F1 仅 22.2% (英文) 与 14.3% (中文)，低于 50% 机会基线而丧失判别力，语音增强虽提升客观质量分却使 F1 下降。听感层面原文未安排人工主观平均意见分 (mean opinion score, MOS, 越高越好 ↑) 听测，仅以客观语音质量指标深度噪声抑制平均意见分 (deep noise suppression mean opinion score, DNSMOS P.835, 越高越好 ↑) 与 P808 及 WV-MOS 和字错率 (character error rate, CER, 越低越好 ↓) 验证可懂度，操纵后中文 CER 变化可忽略而英文仅增 0.017。

**适用边界与深读导览：** 结论成立前提是表演性电视会话语音与零样本二分类提示，MSCD 与 MUStARD++ 均含观众笑声与舞台化表达，未覆盖日常自发交互与噪声部署场景，论文亦未提及可对照试听的演示页。欲深究 66 维特征定义与操纵目标可查方法与附录对应表格，欲核对误报画像与双向操纵证据可查误差诊断与因果验证章节及 Gemini 迁移对照表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 反讽字面与语气常相背：为何只看文本会误判

反讽的难点在于字面意思与说话意图之间存在落差，语速放慢、基频起伏、嗓音变化与停顿分布都可能泄露言外之意。本文把任务定义为二值判断，输入为一句话的转写文本与对应语音，输出为真或假表示是否反讽。评测覆盖类型差异很大的两种语言，中文 MSCD 取自电视单口喜剧共 2,705 条，英文 MUStARD++ 取自情景喜剧共 1,202 对音频转写两者反讽占比分别约为 49.7% 与 50.1% 接近各半。训练集进一步切分为 5 折分别评测，中文每折 378 条至 379 条，英文每折 168 条至 169 条，验证集与测试集保持固定以便后续可比。

#### 韵律线索并不稳定

基频方向是起伏最大的例子，英语内部既有报道反讽平均基频更低也有报道更高，粤语中既有报道反讽平均基频更高也有用更自然诱发得到相反结果，普通话则强调气嗓与较低基频等特征。人类却能从话语开头甚至未听到反讽词时就利用韵律判断意图其中时长是最稳的知觉线索而基频方向依赖说话人与语境。语速放慢是跨语言较稳的标记，时长与能量起伏在两库中同样突出这为后文建立语料自身基线提供了对照。

已有语音语言模型在需要深层超音段推理时常呈现固定偏向，有声问答中模型在纯韵律输入尚可但有文本便忽略声学通道，情绪识别中当表情与词义冲突便跟随文字反讽正是文字与发声方式可能冲突的典型情形。先前工作多把反讽当作文本加视觉问题，对语音反讽的跨语言评测刚起步既有基准比较了多模态条件下的识别率但未定位哪类声学属性驱动误差，更未检验其因果作用，本文要回答的正是误差从何而来。

#### 5 种条件的分工安排

若模型真正理解韵律语用应能捕捉语言特定的时长与音高结构而非套用统一的夸张印象。本文因此设计分离词汇内容、嗓音语义与韵律结构的对照，纯文本提供词汇基线，完整语音提供全部声音信号，低通滤波语音只保留韵律轮廓。双模态与双韵律在转写相同下比较完整语音与滤波语音之差前者保留嗓音语义与韵律，后者只保留韵律轮廓两者之差即反映嗓音语义的边际贡献转写锚定则排除滤波本身分布变化的干扰。

滤波取 300 Hz 低通以保留基频轮廓、强度包络与节奏结构，作用于增强后音频以避免观众笑声与背景噪声混入韵律判断。语音增强经比较选用 MossFormerGAN，其在两语种感知质量上均优于另一候选。词级信息去除经语音识别验证，完整语音字符错误率仅为英文 9.01% 与中文 13.61%，滤波后升至英文 91.11% 与中文 153.74%，中文超 100% 源于插入错误，说明滤波语音已基本不可恢复词句。声学侧用 66 维手工特征分属基频、能量、节奏与嗓音质量 4 类。

评测以零样本方式进行，模型为 Qwen2.5-Omni-7B 与 Qwen3-Omni-30B-A3B-Thinking 前者用基于 Whisper 的编码器接稠密语言模型后者用自研音频编码器接混合专家结构并开思考模式输出推理过程，另以 Gemini 3 Flash Preview 做跨家族迁移检验。实现基于 ms-swift 框架与 vLLM 后端在 2 张 H100 上运行，3 套提示词共享同一二值判断指令仅区分纯文本、纯音频与音频加转写。目标有四项一是建立语料自身的反讽声学基线二是刻画误报的声学画像三是用只改基频与停顿的操控检验因果四是把同一模板搬到另一模型家族看是否迁移。

### 五种模态条件分离词汇语义与韵律轮廓的诊断流水线

诊断框架分五环推进先分解模态贡献再观察加音频后的误差漂移然后在手工声学空间与编码器空间分别诊断误报画像接着对正确对照组只改基频与停顿做因果操控最后检验跨模型迁移。下图把这一链条画成从左到右的流程，左侧为 5 种输入组合中部为误差方向与判别轴分布右侧为操控维度与另一模型验证，读时沿箭头看主路径并注意双分支在何处汇合。

[![原论文 Figure 1：Overview of the diagnostic framework for multimodal sarcasm detection, from modality…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f75fe70e694/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f75fe70e694/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 1（出版显示裁切）。

*论文图 1：五阶段诊断框架：模态分解、误差漂移、声学与编码器诊断、韵律操控验证与跨模型迁移（原论文 Figure 1）。*

像素中部左侧并列 5 个输入框（TEXT-ONLY、SPEECH-ONLY、PROSODY-ONLY、BIMODAL、BIPROSODY），低通音频标注小于等于 300 Hz 双模态为转写加完整语音双韵律为转写加低通音频下方小字点明 5 条件分离词汇嗓音语义与韵律信息。中部误差块用红色标出误报上升绿色标出漏报下降下方写明加音频向更多误报更少漏报漂移。判别轴图含蓝色对照组橙色真讽与绿色误报 3 条分布，虚线为组均值点线为中点误报居中，右侧图标分别表示整体抬高基频与加长或变不规则停顿最右为 Gemini 3 Flash Preview 迁移检验。

5 种条件中纯文本提供词汇语义基线，纯语音提供完整嗓音信号，纯韵律只保留韵律结构双模态配转写加完整语音双韵律配转写加低通音频。因转写在后两者保持不变其 F1 差距反映嗓音语义的边际贡献而非低通引入的分布变化。全部音频先经语音增强处理，比较 FRCRN 与 MossFormerGAN 后以后者在 DNSMOS P.835 与 P808 及 WVMOS 上更优而选定，低通取 300 Hz 以保留 F0 轮廓强度与节奏同时去除高频音位信息。

下表为两语料的规模与划分原文保留原训练验证测试切分并把训练集再分成五折作重复评测而非用于拟合，评测均为零样本因此划分不具学习意义只为与未来训练工作可比及估计波动。英文训练 841 条验证 180 条测试 181 条中文训练 1,893 条验证 406 条测试 406 条，每折英文约 168–169 条中文约 378–379 条。

| Dataset | Train | Validation | Test |
| --- | --- | --- | --- |
| MUStARD++ (n=1,202) | 841 | 180 | 181 |
| MSCD (n=2,705) | 1,893 | 406 | 406 |

表后需补模型与执行边界两者均为 Qwen Omni 家族零样本评测，Omni 2.5 为 Whisper 编码器加 7B 稠密主干 Omni 3.0 为自研音频 Transformer 加 30B 混合专家并开思维链。推理经 ms-swift 加 vLLM 在 2 张 H100 上完成，3 套提示共享同一二值指令仅输入是纯文本纯音频还是音频加转写有所不同。声学侧用 Praat 经 Parselmouth 提 66 维特征分基频强度节奏与音质 4 类，原文未披露输入采样率帧长步长与张量形状故无法给出逐帧维度变化只能以增强与低通参数为准。

### 误报贴近对照组却在编码器空间居中的双重视角

语料自身的反讽画像先用 Mann-Whitney U 与 Cohen d 建立并在训练验证测试三划分交叉验证。中文以时长与音高结构主导总停顿时长 d 为 0.80 话语时长 d 为 0.76 基频峰谷数各约 0.74 强度峰数约 0.73 节奏规律性为负，最大效应在测试集总停顿时长达 0.90。英文则以能量主导强度最大与均方根范围最大值等领先约 0.41 至 0.47 而平均中值最小 F0 均为负约 -0.30 至 -0.40 时长亦更长约 0.32 两语言在 F0 方向分歧与文献一致。

为看模型把误报听成什么先固定 3 组定义误报为文本判对但双模态与双韵律均判错的非反讽真讽为各条件均判对的反讽对照组为双条件均判对的非反讽。然后把音频编码器嵌入向对照组与真讽的线性判别轴投影且误报不参与拟合下图 4 个面板分别对应两种模型与两种语言可直接比较三分布的前后位置。

[![原论文 Figure 4：LDA projection of audio encoder embeddings onto the Control–TP discriminant axis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c4fc6f7c19d2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c4fc6f7c19d2/figure-4.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 4（出版显示裁切）。

*论文图 4：音频编码器嵌入在对照组到真讽判别轴上的投影，误报居中而声学特征贴近对照组（原论文 Figure 4）。*

像素为四面板密度图横轴为朝真讽方向的投影纵轴为密度蓝色对照组居左橙色真讽居右绿色误报更宽且居中。左上 Omni 2.5 英语误报偏真讽侧 60.9% 相对位置 54.3% 右上中文对应 54.3% 与 50.9% 左下 Omni 3.0 英语为 46.4% 与 40.2% 右下中文为 51.1% 与 47.7% 四格均标注 Mann-Whitney U 的 p 为 0.000。虚线为组均值点线为中点底部短竖为样本散点，形态上 Omni 2.5 更靠真讽 Omni 3.0 略靠对照组但无一将误报明确推向任一端。

下表为手工 66 维标准化后质心距离比大于 1 表示误报更近对照组，欧氏距离英文比值 2.35 中文 3.23 余弦距离英文 6.68 中文 20.11 每条误报单独看也归属对照组一侧。样本量为英文误报 69 条对照组 137 条真讽 352 条中文误报 188 条对照组 391 条真讽 805 条，距离在零均值单位方差标准化后计算。

| Lang. Metric | d(FP↔Ctrl) | d(FP↔TP) | Ratio |
| --- | --- | --- | --- |
| Euclidean | 0.952 | 2.238 | 2.352 |
| Cosine | 0.275 | 1.834 | 6.675 |
| Euclidean | 0.861 | 2.784 | 3.232 |
| Cosine | 0.097 | 1.951 | 20.112 |

表后画像进一步揭示刻板印象中文误报与对照组分离的前列并非总停顿时长与峰谷数等基线特征而是平均 F0 升高 d 为 0.375 与停顿标准差及最大值不规则 d 约 0.36 与 0.36。英文仅 4 个特征显著均为基频上端与停顿增多如 F0 最大 d 为 0.268 范围 d 为 0.255 停顿率与个数约 0.22 与 0.22 而基线英文反讽 F0 为压低方向恰好相反。教学例子可设想同一句话若仅整体音高抬高而轮廓复杂度不变基线中文反讽要求峰谷增多而模型仍可能因音高水平误报这正是下节要因果检验的 2 维。

### 加音频后 F1 微升伴随误报系统性膨胀

评测协议需先讲清公平性全部零样本无参数更新训练五折只作重复评测报告均值加减标准差，指标为 F1 越高越好并辅以误报与漏报占总样本比例的方向分析。训练规模与参数量如上节模型为 7B 与 30B 混合专家码率与因果流式原文未披露均为离线整句判断。神经代理方面仅有 DNSMOS 与 WVMOS 及可懂度用的 CER 无人工听测 MOS 或 CMOS 或 ABX 亦无听众数与置信区间因此无法断言人耳感知的自然度排序增强与操控的保真结论只在客观指标内成立。

下图为 5 条件平均 F1 柱图左为英语右为中文横轴依次为文本语音韵律双模态双韵律纵轴 0% 至 80% 蓝色为 Omni 2.5 粉色为 Omni 3.0 误差线为跨划分正负 1 倍标准差。读图先看纵轴方向越高越好再看误差线长短越短越稳最后比较同组内双模态与文本及双韵律的相对高低不要把英语柱与中文柱直接比大小。

[![原论文 Figure 2：Mean F1 (%) by modality condition across train (5-fold average), validation, and test splits.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a226a7ea32fd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a226a7ea32fd/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：五种模态条件下两种模型在英语与中文上的平均 F1 与跨划分波动（原论文 Figure 2）。*

像素显示双模态在 4 个模型语言面板多为最高或并列最高相对纯文本平均增益约 1.0 至 6.8 个百分点双韵律仅落后双模态约 1.0 至 3.7 个百分点说明韵律轮廓承载主要增益。纯韵律在 Omni 3.0 崩塌至英语 22.2% 中文 14.3% 远低于 50% 随机基线呈近零召回的保守失效，Omni 2.5 则在英语约 50.7% 中文约 59.6% 属高召回低精度的伪高。中文加音频增益更大 Omni 3.0 双模态高约 5.3 个百分点英文仅约 2.7 个百分点，纯语音在 Omni 3.0 双语持平或超文本而 Omni 2.5 在英语低约 10.9 个百分点与编码器容量差异一致。

F1 微升掩盖了误差方向的系统漂移相对纯文本双模态与双韵律使 Omni 3.0 双语进入误报升漏报降的右下象限，英语误报增约 9.8% 漏报减约 7.5% 中文误报增约 8.6% 漏报减约 9.7% 双韵律英语误报增约 12.0% 中文约 7.6%。相对纯语音再加转写同样推向右下 1 至 12 个百分点，机制为转写锚定字面为非反讽而音频被解读为夸张反差思维链把高音拖长称为字词矛盾把低通音频称为俏皮夸张。未胜出项也很清晰 Omni 2.5 英语相对文本几乎无漂移聚集于原点，纯韵律因无判别力已被排除在后继误差分析之外因此 F1 最高不等于声学理解可靠。

### 仅抬高基频并拉长停顿即可诱发高达 60.5% 的误报

因果操控用与画像互不重叠的对照组样本即原先双条件均判对的非反讽避免在同一误报上循环论证。中文瞄准 4 个最大效应同时抬高平均 F0 约 8.8% 并拉长最长停顿与不规则度，英文抬高 F0 并把已有停顿拉长约 1.49 倍且两语言均不插入新停顿以保自然，幅度以误报分布 75 分位数为上界。可懂度校验显示中文 CER 变化约 -0.005 可忽略英文增约 0.017 样本级 CER 与质量变化相关绝对值小于 0.15 下图为操控后误报率柱图读前注意分母为被操控的对照组数。

[![原论文 Figure 5：FP rates after prosodic manipulation, computed as the proportion of Control samples misclassified…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f3aa16fd7e09/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f3aa16fd7e09/figure-5.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 5（出版显示裁切）。

*论文图 5：仅操控基频与停顿后对照组被误判为反讽的比例，英语最高达 60.5%（原论文 Figure 5）。*

像素左侧中文右侧英语各两组柱蓝色 Omni 2.5 粉色 Omni 3.0 纵轴为误报率。中文双模态 35.4% 与 19.4% 双韵律 40.6% 与 25.0% 英语双模态 38.8% 与 44.7% 双韵律 33.5% 与 60.5% 中文 n 为 268 条英语 n 为 95 条。Omni 3.0 呈现双韵律高于双模态的稳定排序，解释为完整语音提供接地语境稀释操控影响而低通加转写使字面与韵律反差更显著，同一样本在双模态被描述为轻快真笑在双韵律被描述为紧绷假笑即权重随语境变化。反向把误报向对照组目标回调可部分恢复正确率 29.5% 至 56.3% 提供双向证据。

| Condition | EN (MUStARD++) F1 | EN (MUStARD++) ∆FP | EN (MUStARD++) Flip | ZH (MSCD) F1 | ZH (MSCD) ∆FP | ZH (MSCD) Flip |
| --- | --- | --- | --- | --- | --- | --- |
| TEXT-ONLY | 69.6 | — | — | 76.4 | — | — |
| SPEECH-ONLY | 71.6 | +6.3 | 17.1 | 76.3 | +4.2 | 8.9 |
| BIMODAL | 74.7 | +13.2 | 14.3 | 77.0 | +4.6 | 5.0 |
| BIPROSODY | 73.0 | +13.6 | 17.1 | 76.8 | +4.5 | 4.7 |

上表为 Gemini 3 Flash Preview 在同一语料与模态下的均值 F1 相对纯文本的误报点数变化与套用 Omni 模板后的翻转率。双模态与双韵律英语误报增约 13.2 与 13.6 个百分点中文增约 4.6 与 4.5 个百分点，纯语音亦增约 6.3 与 4.2 个百分点复现核心误差签名。翻转率英语 3 条件为 17.1% 14.3% 17.1% 中文为 8.9% 5.0% 4.7% 未经针对该家族调参仍非零说明高基频加不规则停顿的脆弱性超出 Qwen 结构。需注意翻转率低于 Omni 家族且 Gemini 专属模板在英语纯语音可再高 21.0 个百分点，表明启发式部分重叠而非完全相同。

| Modality | EN Omni 2.5 | EN Omni 3 | ZH Omni 2.5 | ZH Omni 3 |
| --- | --- | --- | --- | --- |
| SPEECH-ONLY | 56.3 | 56.3 | 53.9 | 53.9 |
| BIMODAL | 45.1 | 31.0 | 38.9 | 35.2 |
| BIPROSODY | 53.5 | 33.8 | 29.5 | 38.9 |

上表为反向操控的纠正率即误报经向对照组目标回调后翻回非反讽的比例。英语纯语音 2 模型均为 56.3% 双模态为 45.1% 与 31.0% 双韵律为 53.5% 与 33.8% 中文纯语音 2 模型均为 53.9% 双模态为 38.9% 与 35.2% 双韵律为 29.5% 与 38.9%。部分而非完全恢复符合预期因误报可能携带超出 2 维的声学或语境因素反向不完全恰好说明 2 维充分但非必要。下节收束语料边界与复现前提并给出选型建议。

### 表演性语料与编码器内部归因留下的开放缺口

语料边界首先在于两库均为表演性电视语音， MSCD 取自单口喜剧， MUStARD++ 取自情景喜剧并含观众笑声与背景噪声增强与低通虽压制干扰但第四节的时长能量与基频画像只反映该类语境。原文明确尚无同等规模的自然交互配对语料可比因此中文峰谷复杂度与英文低基频是否外推到日常对话仍未验证。因果操控在同一录音内保持词句与录制环境不变受此影响较小，误报向对照移动的反向操控同样在原录音内完成，可懂度校验显示中文字符错误率变化可忽略而英文仅上升 0.017。

执行分工上语音增强先选出在两语种听感指标上整体占优的模型并统一用于全部音频条件，韵律分支再对增强后信号施加 300 Hz 低通以保留基频轮廓与强度节奏并去除高频词句信息。转写校验显示完整语音字符错误率在英文为 9.01%，在中文为 13.61%，而韵律音频分别升至 91.11% 与 153.74%，中文超过 100% 源于插入虚报，证实词句已基本不可恢复。特征侧共提取 66 维 4 类声学特征，零样本流程共用同一二分类指令以保证条件差异只源于输入内容。

#### 训练启示与尚缺证据

训练启示在于已定位的 2 维可作针对性干预，同一转写配不同韵律的对比增强可迫使模型不再把表面夸张当作语用意图对语言特定韵律敏感的奖励亦是互补方向。原文引用情绪思考工作说明韵律感知的强化学习在不损文本性能下可行，但本文未做任何训练验证因此不能把该建议当作已证收益。缺失的消融包括只改基频或只改停顿的单维效应与不同抬高倍率的剂量曲线，操控幅度以误报分布第七十五百分位为界以保证落在自然观察范围内。

因果执行上中文针对 4 个效应最大特征以 8.8% 统一抬高平均基频并拉长最长停顿与不规则度，英文沿用同一抬高系数并将已有停顿拉长至 1.49 倍两语种均避免插入新停顿以保自然。正向操控仅改基频与停顿 2 维便在中文诱发 19.35% 至 40.65% 的误报率在英文诱发 33.55% 至 60.53% 的误报率反向回拨后 29.5% 至 56.3% 翻转。用于推导画像与用于操控的对照样本互不重叠，构成样本外检验，思考链亦显示同一抬高在双模态被读作轻快而在双韵律被读作嘲讽式夸张。

#### 编码器定位与复现边界

机制定位仍不完整，线性判别只说明音频编码器已把误报放在中间地带但未打开多模态融合阶段。手工特征空间中误报明显靠近对照而远离真反讽，编码器投影却居于两者之间，偏向可能继承自编码器也可能在文本与韵律相遇时放大需探测中间层才能区分并指向更精准干预，原文对此如实保留。感知质量下降与可懂度变化在样本层相关绝对值小于 0.15，说明质量变化未系统性损害可懂度。复现方面代码权重数据均无公开链接，演示试听也未提供，唯一可照抄的是附录 3 套提示词与增强低通参数及 66 维特征表，硬件为 2 张 H100 的零样本流程。

#### 工程取舍与部署提醒

工程选型上若任务以 F1 分数为先可加音频因双模态多为最高且双韵律已接近完整语音，但在误报敏感场景需谨慎设置阈值或二次校验因增益伴随高达 2 位数的误报膨胀。中文因声调信息丰富更吃韵律但同样更易被高音误导，纯韵律单用不可部署， Omni 3.0 在该条件近零召回即为例证，其英文平均 F1 仅 22.2%，中文仅 14.3%，远低于 50% 随机基线。后续应补人工听测与自然对话评测再谈泛化否则只在表演性语料与客观指标内成立，跨家族迁移虽已见于另一闭源模型但翻转率仅 4.7% 至 17.1%，幅度更小亦需同等审慎。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：增强按 16 kHz 处理，韵律条件经 300 Hz 低通保留基频轮廓与节奏，操控为整体抬高基频约 8.8% 并拉长已有停顿，原文未披露模型输入采样率帧长步长与时延 RTF
- **训练与评测数据**：英文 MUStARD++ 共 1,202 对音频转写，中文 MSCD 共 2,705 条均接近各半反讽，保留原训练验证测试划分并把训练集再分五折作重复评测，模型均为零样本评测无拟合
- **算力与训练耗时**：全部实验在 2 张 NVIDIA H100 上经 ms-swift 框架与 vLLM 后端运行，含 Qwen2.5-Omni-7B 与 Qwen3-Omni-30B-A3B-Thinking 及 Gemini 3 Flash Preview 的迁移检验
- **核心超参数与配置**：无模型参数更新，三套二值 true 或 false 提示分别对应纯文本纯音频与音频加文本，声学用 Praat 经 Parselmouth 提 66 维特征并以 Mann-Whitney U 与 Cohen d 排序
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量之外的推理开销仅报告 F1 误报漏报变化与操控后误报率需以原文零样本设置为准
- **开源产物与协议状态**：本次收到的证据清单未绑定可用代码权重数据或演示链接，作者资源状态为无，复现需按附录提示词与增强低通流程自行搭建
- **附录与补充材料要点**：附录给出三套提示词增强前后对比分折 F1 与误报漏报变化 66 维特征表操控目标与实际输出自然度校验正反向操控与 Gemini 专属模板及两段思维链实例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.7/10 | 实验充分 8.1/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1464`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1464/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1464.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1464`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：五条件复用同一二分类指令分离词法、嗓音语义与韵律结构，滤波后CER达91.11%与153.74%验证词法抑制充分。

- 核心优势：非重叠Control样本上仅改基频与停顿即诱发英文33.55%-60.53%误报，反向回调29.5%-56.3%恢复构成双向因果闭环。

- 核心优势：同一Omni衍生模板零调参迁移至Gemini仍诱发4.7%-17.1%翻转，英文BIMODAL误报增加13.2个百分点。

- 主要短板：结论限于表演性电视语音未覆盖日常自发交互，且PROSODY-ONLY崩塌可能混入滤波分布偏移影响对照纯度。

- 主要短板：原文未安排人工MOS听测而仅以DNSMOS与CER验证可懂度，主客观一致性无从判断自然度证据有限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
