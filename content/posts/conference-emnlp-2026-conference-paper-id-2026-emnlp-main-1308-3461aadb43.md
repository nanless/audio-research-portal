---
title: "HoliTok: A Continuous Holistic Tokenization with Robust Dual Capabilities of Speech Generation and Understanding"
date: 2026-11-30
draft: false
description: "论文解决单一连续表征同时支撑高保真解码、易学习生成与语义理解的问题，提出三阶段渐进训练的 48 kHz 到 25 Hz 整体分词器与共享自回归加扩散下游，在最紧凑码率下取得重建与可控合成优势并成为统一共训中唯一稳定运行的表征，代价是依赖大规模数据与语义编码器参数。"
tags: ["知识蒸馏", "变分自编码器", "语音识别", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "HoliTok 以渐进变分隐空间统一语音重建合成与识别"
paper_digest_original_title: "HoliTok: A Continuous Holistic Tokenization with Robust Dual Capabilities of Speech Generation and Understanding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1308"
paper_digest_workbench_source_sha256: "80486d9c6a3fb70fcea94e3f7418e773d18e7e412ba7c088cda946afda1e21aa"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1308/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1308.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文解决单一连续表征同时支撑高保真解码、易学习生成与语义理解的问题，提出三阶段渐进训练的 48 kHz 到 25 Hz 整体分词器与共享自回归加扩散下游，在最紧凑码率下取得重建与可控合成优势并成为统一共训中唯一稳定运行的表征，代价是依赖大规模数据与语义编码器参数。"
paper_digest_reader_sections: [{"heading":"统一语音建模为何需要可解码易学习且信息完备的连续表征","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段渐进训练与统一自回归扩散下游如何共享同一隐序列","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"因果卷积编码器与时序变分瓶颈如何实现每秒 25 帧压缩","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多粒度蒸馏与多任务语言建模监督如何丰富隐空间","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"重建保真度与可控合成评测在紧凑码率下呈现何种结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"零样本合成与统一共训揭示何种失效模式与消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"语音中心验证边界与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Bohan Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Lianshi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hankun Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yiwei Guo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yu Xi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhihan Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Da Zheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Colin Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kai Yu"}]
paper_digest_abstract_sha256: "787b44f574a0c9d938a5c0a78e9b82108e56e2328a529e3ed94203ada1831148"
paper_digest_sidecars: {"citation.bib":{"sha256":"5974b5a32f60df611df1b01d6e8e6bd6091c4bdfc550105bd0cd4607e02f84d1","url":"/audio-research-portal/client/papers/2026-11-30/conference-3461aadb43ddda4c1cd5c9d8/citation.bib"},"citation.json":{"sha256":"bc542cc611259cf02e408f6ed9d29f98c985b91700299da3196ec9460576ddb6","url":"/audio-research-portal/client/papers/2026-11-30/conference-3461aadb43ddda4c1cd5c9d8/citation.json"},"citation.ris":{"sha256":"3519745f3dc0c8bb1c61a95d8e1a4064b7bb034f9e89f8a9e33ce95aa95992dc","url":"/audio-research-portal/client/papers/2026-11-30/conference-3461aadb43ddda4c1cd5c9d8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"454623a695577ad3f8463557b8065c97cf854b1914937482f58e77a0409eb417","url":"/audio-research-portal/client/papers/2026-11-30/conference-3461aadb43ddda4c1cd5c9d8/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1308"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1308"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1308"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1308/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1308.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "22601a605a3b442cd75731fe840f9d5ae6cfe6f629fe83f9269ac41543a85728"
paper_digest_api_reader_plan_sha256: "97174acd2e7ee6bb687e898164e6d701331e4282c70f170c3b1091faa5f69e86"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6e63f7cca82c6f8d0c383c6401e9962f956e18361e6e46acc2af0c233ecda858"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ecb7ca1e6457f8372d15dce0c1ac4e58fbf4b047fdaa87a87a1ea30790eb54d4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c55c09d44b4e28e90f178f1f645042e7f8816f9d43ea78662aa1ccd36dba1bb8"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4466b8102275fba63b33b04b89969ff7d7144dd5fd1ba0af1e91a6208c741bcb"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.vae","label":"变分自编码器"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "变分自编码器"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 HoliTok 以渐进变分隐空间统一语音重建合成与识别

> 英文题目：*HoliTok: A Continuous Holistic Tokenization with Robust Dual Capabilities of Speech Generation and Understanding*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1308`
> DOI：`10.18653/v1/2026.emnlp-main.1308`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1308/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1308.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.9/10 | 技术严谨 6.1/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Bohan Li：机构信息未能从会议 PDF 纯文本可靠映射
- Lianshi：机构信息未能从会议 PDF 纯文本可靠映射
- Hankun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Yiwei Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Xi：机构信息未能从会议 PDF 纯文本可靠映射
- Zhihan Li：机构信息未能从会议 PDF 纯文本可靠映射
- Da Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Colin Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Yu：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 统一语音基础模型要求同一连续表征同时可解码为高质量波形、可被语言模型学习并保留语义信息。梅尔频谱等声学前端是 48 kHz 波形的稠密帧序列，冗余且难建模，自监督表征语义丰富但不易解码，离散编解码器的量化与多码本带来信息损失与建模复杂度，现有连续分词器多只优化重建或合成。MingTok-Audio 类方案固定低层声学隐变量再外加语义模块，导致生成与理解建模空间不一致，统一负担被转嫁给下游复杂设计。

**核心思路与方法架构：** 与固定声学隐变量加外部语义模块的做法不同，HoliTok 渐进塑造同一个变分自编码器隐空间，使其依次获得保真重建、序列正则与语义信息。48 kHz 波形经一维卷积与 6 个因果下采样块以总跳长 1920 下采样为 25 Hz 的 128 维声学表示，下采样率依次为 2、2、2、4、6、10，核尺寸为 4、4、4、8、12、20，通道宽度从 12 倍增至 768，每块后接 6 层空洞因果卷积残差栈。时序变分瓶颈含 4 层长短期记忆块与输入输出线性层，再以 1×1 卷积预测对角高斯均值与对数尺度并采样，编码器除末端 2 帧前视卷积外保持因果，解码器为类 BigVGAN 生成器。第三阶段联合优化编码器与瓶颈，以冻结 WavLM 第 23 层帧级蒸馏与 x 向量话语级蒸馏补充语义，以任务条件监督保留识别、情感、字幕与事件信息，下游同一隐序列送入语言模型，生成分支以语义隐状态条件流匹配扩散变换器预测下一隐块，理解分支以语言模型头预测下一文本词元。

**关键实验与核心代价：** 在 LibriSpeech test-other 重建中，HoliTok 以 7.5 × 压缩比和 25 个词元每秒实现窄带 / 宽带感知语音质量评估（perceptual evaluation of speech quality，PESQ，越高越好 ↑）4.10 / 4.01，高于同架构直接训练变分自编码器的 3.18 / 2.65，短时客观可懂度（short-time objective intelligibility，STOI，越高越好 ↑）从 0.925 升至 0.974，词错率（word error rate，WER，越低越好 ↓）从 5.41 % 降至 4.22 %，原文称其在说话人相似度与情感相似度上为参评表示中最优。在统一建模中，Seed-TTS 英文子集合成 WER 从 Semantic-VAE 的 102.32 %、MingTok-Audio 的 51.06 %、HoliTok-Base 的 27.85 % 降至 HoliTok-Unite 的 7.20 %，中文子集从 99.30 %、18.17 %、4.40 % 降至 1.78 %，而 LibriSpeech test-clean 识别 WER 为 5.48 %，高于 MingTok-Audio 的 4.62 %，呈现生成更强而理解略弱的平衡。代价方面第二阶段散度权重为 0.1，第三阶段增至 7.0，移除多任务监督会使 Seed-TTS 英文子集统一合成 WER 从 27.85 % 升至 110.05 %，仅加强变分正则不足以保证生成友好性。

**适用边界与深读导览：** 结论成立前提是 48 kHz 语音输入、25 Hz 连续隐变量与自回归加扩散变换器共享主干，未覆盖环境声、音乐的系统泛化，也未验证纯扩散或全非自回归统一范式，含内部 500K 小时训练数据的部署需遵循同意与溯源限制。欲深究保真传递界与变分代理目标可查方法阶段目标与附录证明，欲核对统一建模、扩散变换器初始化影响与完整消融可查下游架构配置与附录完整消融表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/bovod-sjtu/HoliTok> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 统一语音建模为何需要可解码易学习且信息完备的连续表征

近年多模态基础模型追求在同一参数空间内同时完成理解、推理与生成，语音领域同样期待统一模型。理想连续表征应当同时满足三点：可解码为高质量波形、易被语言模型学习预测、保留语义与副语言信息。缺少这样的整体界面时，下游只能叠加任务编码器、多路令牌流或解耦模块弥补，统一负担从表征转移到结构复杂度。

本文输入为 48 kHz 语音波形，输出为 25 Hz 的 128 维连续隐序列，每秒仅 25 个向量，名义压缩比达 7.5 倍。同一隐序列需要支撑 3 类任务：高保真重建、文本到语音合成的生成目标、语音识别的理解输入。下游采用共享自回归语言模型加扩散变换头结构，理解分支经语言模型头预测文本，生成分支经流匹配头预测下一补丁隐变量。生成侧以因果隐状态与历史隐补丁为条件逐补丁预测，理解侧以音频嵌入与文本上下文为条件逐词预测，两者在同一主干上分叉。

已有路线各有短板。梅尔频谱、滤波器组与倒谱系数保留局部信号结构，但帧序列稠密冗余，难于建模。自监督表征语义丰富，却不易解码为高保真波形，生成学习困难。离散编解码器压缩为符号，易被语言模型接受，但量化与多码本带来信息损失与建模复杂度。连续分词器避开量化，利于生成，却多为重建或合成优化，未在同一统一模型中验证共享界面的稳定性。

以 MingTok-Audio 为代表的方案用紧凑变分自编码器隐变量连接语义模块，低层隐变量固定后再引入高层语义，造成建模空间不一致，生成能力受限。HoliTok 的核心问题是能否通过渐进训练塑造单一变分隐空间，使同一序列同时具备信号保真、语义信息与序列可学习性。为此训练先奠定重建流形，再以弱正则引入时序变分约束，最后以强正则加蒸馏与任务监督丰富信息，使可解码性、可学习性与信息量在同一空间中共存，并在统一自回归加扩散结构中稳定运行理解与生成。

同一隐空间区分两种使用形态。基础形态直接以变分隐变量作为音频表征，非因果监督编码器仅在表征训练阶段出现。统一形态以内置因果语义编码器替代下游补丁编码器，提供预建模语音特征。评估分三重视角展开：重建保真、合成可学习性与统一建模可用性，分别对应压缩还原、文本到语音生成、语音识别与合成共训。

### 三阶段渐进训练与统一自回归扩散下游如何共享同一隐序列

本节对照总览图说明 HoliTok 从波形到隐序列再到统一任务的完整流程。左侧为三阶段训练策略，依次建立重建流形、引入时序变分约束、注入语义与任务监督。右侧为下游统一口语语言模型，同一隐序列同时进入理解与生成分支，共用语言模型主干，仅输出头不同。

[![原论文 Figure 1：An Overview. Left side is the three-stage training strategy of HoliTok; Right side is our…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3a7d805027f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3a7d805027f/figure-1.png)

*论文图 1：三阶段训练策略与下游统一建模总览，左侧为编码解码冻结切换，右侧为语言模型分叉理解与生成（原论文 Figure 1）。*

总览右侧以语言模型为中心，底部为补丁或语义编码器与文本嵌入，上部为语言模型头、扩散变换头与结束判断头，分别对应文本输出、连续隐补丁预测与二值终止信号。底部紫色块为音频输入，黄色块为文本输入，绿色长条为语言模型，理解任务走左侧文本输出，生成任务走右侧隐补丁与终止判断。左侧第一阶段编码器与解码器均可训练，第二阶段两者冻结仅训练变分瓶颈并施加弱正则，第三阶段重新放开编码器与解码器，引入冻结教师模型的蒸馏与任务条件监督网络，中间以标准正态先验衔接分布约束。

下表列出分词器侧各模块参数量，用于理解紧凑性与语义编码器代价。HoliTok-Base 仅含编码器、解码器与变分瓶颈，HoliTok-Unite 额外引入第三阶段训练的因果语义编码器，下游映射方式也随之变化，该表有助于权衡存储与理解增强的代价。

| Component | HoliTok-Base | HoliTok-Unite |
| --- | --- | --- |
| Encoder | 36M | 36M |
| Decoder | 128M | 128M |
| Variational bottleneck | 17M | 17M |
| Semantic encoder | – | 680M |
| Total | 181M | 861M |

与最近基线相比，实质增量在于渐进塑造单一隐空间而非固定声学隐变量外挂语义模块。Semantic-VAE 直接向语义表征对齐，MingTok-Audio 保持声学隐变量固定，HoliTok 则先以确定性自编码器奠定重建流形，再以小权重正则转为随机隐空间，最后以大权重正则加蒸馏与监督丰富信息。信号规格统一为 48 kHz 输入、25 Hz 输出、128 维连续向量，每秒 25 个令牌，压缩比为 7.5 倍。编码器为 36M，解码器为 128M，变分瓶颈为 17M，语义编码器在 Unite 中为 680M，总量分别为 181M 与 861M。

映射代价差异明显。基础形态以 8 层补丁编码器对接 896 维语言模型空间，参数量为 102M。统一形态先对语义特征按补丁均值汇聚，再经轻量线性投影进入同一主干，投影仅 1M，另有 680M 因果语义编码器在分词器侧。下流语言模型主干与扩散变换预测器在两种形态下保持一致，便于控制变量比较表征本身。

### 因果卷积编码器与时序变分瓶颈如何实现每秒 25 帧压缩

以 1 秒 48 kHz 语音为例，输入为 48,000 个采样点。编码器先经一维卷积投影，再经 6 个步幅因果卷积下采样块，下采样率依次为 2、2、2、4、6、10，总步长为 1,920，恰好将 48,000 点压缩为 25 帧。通道宽度从 12 翻倍至 768，每块后接 6 层空洞因果卷积残差栈扩大感受野并保持因果处理，最终投影为 128 维声学表征。核尺寸依次为 4、4、4、8、12、20，与下采样率配合控制每级时间分辨率，末尾 2 帧前视在限定延迟下补充未来上下文。

在卷积编码器之上叠加时序变分瓶颈，包含 4 层长短时记忆网络与输入输出线性层，再以 1×1 卷积预测对角高斯后验的均值与对数尺度，经重参数化采样得到隐序列，并以归一化流增强分布表达后计算相对标准正态先验的散度。编码器除末尾 2 帧前视卷积外保持因果，解码器首层同样引入 2 帧前视，其余保持因果，上采样镜像编码器并以大模型声码器风格模块细化。采样节点是训练侧唯一的随机位置，解码器则始终面对连续隐变量，保证重建流形连续。

下游将 25 Hz 隐序列按补丁聚合。HoliTok-Base 取补丁大小为 4，每秒约 6 个补丁，每个补丁含 4 帧乘 128 维信息，经 8 层补丁编码器映射至 896 维语言模型空间。HoliTok-Unite 则用第三阶段因果语义编码器预先建模特征，按均值池化尺寸为 4 聚合后经轻量线性投影进入同一主干。语言模型主干为 Qwen2.5-0.5B，扩散变换头为 18 层结构，生成补丁经冻结波形解码器还原为 48 kHz 音频。

关键在于拆分汇合点清晰。训练侧瓶颈是确定性声学表征到随机隐变量的唯一随机节点，推理侧语言模型隐状态与历史隐补丁共同条件化下一补丁预测，文本嵌入与音频嵌入在语言模型输入端拼接，理解与生成在输出头分叉。这种设计使同一隐序列既是压缩存储格式，又是自回归预测目标与理解条件，避免双流表征的不一致。监督编码器与解码器仅在第三阶段出现，训后丢弃，不进入下游波形还原路径。

瓶颈两侧呈镜像对称。采样隐序列先投影回模型维度，再经与编码侧对称的瓶颈结构处理后进入解码。解码上采样镜像编码下采样结构，每级上采样后接大幅面生成模块细化并采用蛇形贝塔激活。首层卷积引入 2 帧前视，其余保持因果，最终投影为单通道波形，保证连续隐变量到音频的稳定还原。

### 多粒度蒸馏与多任务语言建模监督如何丰富隐空间

三阶段优化目标与冻结边界需要分开理解。第一阶段训练确定性自编码器，编码器映射波形为低速率表征，解码器重建波形，生成器损失结合多尺度频谱重建、对抗监督与判别器特征匹配，训练 500,000 步建立高保真重建流形。此时无变分约束，目标是让解码器学会可靠的声学解码区域。判别器采用多周期与多尺度子带结构，训练段长为 9.6 秒，全部音频重采样至 48 kHz。

第二阶段冻结编码器与解码器，仅训练时序变分瓶颈，目标为重建主导的变分目标加小权重散度项，权重为 0.1，训练 50,000 步。附录以命题形式说明隐式保真迁移：冻结解码器在局部满足利普希茨连续时，变分样本的波形失真受第一阶段失真与声学到变分隐偏移共同控制，因此小权重与冻结策略使采样隐变量停留在高保真流形附近。弱正则只整理分布形态，不迫使瓶颈丢弃重建关键细节。

第三阶段进行下游感知丰富，联合优化编码器与瓶颈，解码器同样参与更新，散度权重增大至 7.0，训练 200,000 步。帧级蒸馏以 WavLM 第 23 层隐表征为教师，经预测头与时间插值对齐，话语级蒸馏将隐序列池化后与说话人向量对齐，余弦距离平均。任务条件监督网络含 0.6B 参数变换器编码器与预训练 Qwen2.5-0.5B 解码器，覆盖识别、情感、描述与事件检测，损失权重均为 1.0，监督解码器训后丢弃。每卡批量为 1 以容纳语言监督，蒸馏与监督共同补充重建不需要但理解必需的信息。

下游统一训练以符号模板区分任务，生成与理解共用主干但损失区间不同，下表给出模板定义，方括号内为文本、音频隐序列与描述指令的占位，模板设计决定梯度仅作用于目标区间。

| Symbol | Template |
| --- | --- |
| Ptts | [text] t [text2speech] ⟨loss⟩a⟨eos⟩⟨/loss⟩ |
| Pasr | [speech] a [speech2text] ⟨loss⟩t⟨eos⟩⟨/loss⟩ |
| D ⊕Ptts | [desc] d ⊕Ptts |

模板中生成任务以文本加语音合成标记包裹音频损失区间与结束符，理解任务以语音加语音转文本标记包裹文本损失区间，可控合成在生成模板前拼接描述指令。训练时文本到语音与语音到文本比例保持在 5 比 1 附近，优化器均为 AdamW，学习率为 1×10-4，下游采用余弦调度与 5,000 步预热，推理时逐补丁预测并以二值交叉熵判断终止，原文未披露延迟与实时率。

权重配置体现阶段意图。分词器优化采用 AdamW，初始学习率为 1×10-4。生成器侧对抗损失权重为 1.0，特征匹配为 2.0，多尺度梅尔损失为 45.0，蒸馏与监督交叉熵均为 1.0。第三阶段可视为下游感知的变分替代目标，隐变量同时解释波形、冻结教师表征与任务目标，加权证据下界包含波形似然、教师似然、任务似然与散度四项，实用损失分别与之对应。

### 重建保真度与可控合成评测在紧凑码率下呈现何种结果

重建在 LibriSpeech 测试集难例集上评估，以真实波形为参考，报告窄带与宽带 PESQ、STOI、UTMOS、重合成语音 WER、SPKSIM 与 EMOSIM。窄带与宽带语音质量反映电话带宽与全带宽下的感知失真，可懂度反映时频加权后的言语清晰度，神经网络预测分给出整体质量估计，词错误率检验语言内容是否保留，说话人与情感相似度检验副语言是否保留。压缩比定义为波形标称比特率与隐表征比特率之比，每秒令牌数反映序列紧凑度。比较包含梅尔频谱声码器、直接训练的香草变分自编码器与两种连续基线，主观自然度另以 20 位听众的小规模测试补充。

| Model | CR | TPS | NB/WB PESQ ↑ | STOI ↑ | WER(%) ↓ | SPKSIM ↑ | EMOSIM ↑ | UTMOS ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ground Truth | 1.00× | – | – | – | 3.91 | 1.000 | 1.000 | 3.75 |
| Mel Spectrogram | 2.00× | 86 | 4.15/4.05 | 0.988 | 3.96 | 0.957 | 0.988 | 3.75 |
| SemanticVAE | 2.73× | 40 | 3.99/3.80 | 0.969 | 4.15 | 0.963 | 0.993 | 3.76 |
| MingTok-Audio | 2.19× | 50 | 4.23/4.12 | 0.981 | 4.27 | 0.950 | 0.992 | 3.75 |
| Vanilla VAE |  |  | 3.18/2.65 | 0.925 | 5.41 | 0.859 | 0.988 | 3.75 |
|  | 7.5× | 25 |  |  |  |  |  |  |
| HoliTok |  |  | 4.10/4.01 | 0.974 | 4.22 | 0.968 | 0.995 | 3.75 |

重建主表显示 HoliTok 以 7.5 倍压缩与每秒 25 个令牌实现最紧凑序列，宽带与窄带语音质量为 4.10 与 4.01，可懂度为 0.974，重合成词错误率为 4.22%，说话人相似度为 0.968，情感相似度为 0.995，预测质量分为 3.75。梅尔频谱与 MingTok-Audio 在部分信号级指标略高，但 HoliTok 在语言与副语言保留上占优，取得最佳说话人与情感相似度。相同结构香草变分自编码器各项明显落后，验证渐进训练的有效性。紧凑序列意味着语言模型每秒只需处理 25 个向量，显著降低自回归步数。

可控合成在情感语音库测试集与细粒度风格描述测试集上比较内容一致性、情感控制与风格对齐，下图以 4 组柱状对比真实语音与 3 种表征的可控效果，左侧两组为情感集词错误率与情感相似度，右侧两组为风格集词错误率与语言语音对齐分，数值越低或越高分别表示更优。

[![原论文 Figure 2：Controllable TTS evaluation on EmoVoiceDBtest and FCaps-test.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3a7d805027f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3a7d805027f/figure-2.png)

*论文图 2：可控合成四组柱状对比，含情感与风格集词错误率、情感相似度与风格对齐分（原论文 Figure 2）。*

图中 4 组柱状给出情感集词错误率依次为 1.78%、1.72%、2.10% 与 1.66%，HoliTok 最低，情感相似度依次为 1.00、0.91、0.90 与 0.91，HoliTok 与最优持平。风格集词错误率依次为 3.73%、3.80%、3.83% 与 3.19%，HoliTok 最低且优于真实语音转录水平，风格对齐分依次为 0.67、0.57、0.56 与 0.58，HoliTok 在 3 个合成系统中最高，但仍低于真实语音的 0.67。代价是可控微调依赖情感与风格描述数据，差异绝对值较小且缺乏大样本人工听测，需谨慎解读。

主观自然度以 20 位听众小规模试听补充。候选共 90 条，含 30 条干净朗读、30 条混入环境声、30 条混入音乐，每人随机评价 15 条。复杂语音下 HoliTok 感知质量保持稳定，干净语音接近压缩比更低的对照，混合条件下更具优势，说明紧凑序列未明显损伤听感。

### 零样本合成与统一共训揭示何种失效模式与消融归因

零样本合成直接检验表征作为生成目标的可学习性。基座模型在约 95,000 小时过滤后语音数据上训练 200,000 步，再以情感与风格描述数据继续微调 50,000 步，仅使用生成分支。评估在未见说话人提示下进行，覆盖种子集英文、中文与困难集的可懂度与说话人相似度，以及突发集情感与副语言子集的词错误率与胜率比较。比较在同一自回归加扩散头结构下进行。

| Model | Seed-TTS-en |  | Seed-TTS-Eval Seed-TTS-zh |  | Seed-TTS-hard |  |  | Emotion | Emergent-TTS Paralinguistic WER(%) ↓SIM ↑WER(%) ↓SIM ↑WER(%) ↓SIM ↑WER(%) ↓Win-Rate ↑WER(%) ↓Win-Rate ↑ |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Semantic-VAE | 1.42 | 0.63 | 0.91 | 0.70 | 7.53 | 0.67 | 0.63 | 14.3 | 34.45 | 44.2 |
| MingTok-Audio | 1.84 | 0.61 | 1.03 | 0.71 | 14.75 | 0.66 | 8.81 | 8.4 | 35.66 | 39.8 |
| HoliTok | 1.33 | 0.62 | 0.98 | 0.70 | 7.59 | 0.66 | 1.34 | 25.5 | 34.47 | 53.6 |

该表显示 HoliTok 在英文词错误率 1.33%、中文 0.98% 与困难集 7.59% 上保持竞争力，说话人相似度分别为 0.62、0.70 与 0.66。情感词错误率 1.34% 对应胜率 25.5%，副语言词错误率 34.47% 对应胜率 53.6%，两项胜率均为三者最高，表明隐空间保留可供表达性合成利用的副语言信息。MingTok-Audio 困难集达 14.75% 且情感胜率仅 8.4%，Semantic-VAE 情感胜率仅 14.3%，生成可学习性弱于理解侧表现。

统一口语建模以合成与识别约 5 比 1 采样共训，难度远高于单任务。相同结构下既有表征合成词错误率急剧恶化，Semantic-VAE 多组接近 100% 而识别尚可用，说明直接向语义对齐会削弱生成可学习性。MingTok-Audio 识别最优但合成仍远弱于 HoliTok-Unite，呈现偏向理解的不平衡。HoliTok-Base 已在合成可懂度全面领先且识别相当，HoliTok-Unite 将平均合成词错误率从 20.90% 降至 8.59%，平均识别词错误率从 12.63% 降至 8.02%。

消融显示去除蒸馏略改善部分合成词错误率，但说话人相似度与识别无一致增益，说明蒸馏主要补充语义与副语言信息。去除监督则合成崩溃至接近 100% 且跨语识别恶化，证实任务监督对生成鲁棒性关键。冻结语义编码器使 3 组识别全部变差，扩散头以合成专用检查点初始化可提升生成，但不能保证理解平衡。音乐与环境声统一能力尚未评测，构成主要未验证范围。

统一训练数据配比明确，合成侧以 Emilia 承担，识别侧汇聚多套公开语音，采样维持合成与识别在 5 比 1 附近。识别评估覆盖英文朗读干净集与难例集及中文测试集，合成评估沿用种子集英文、中文与困难集，保证生成与理解在同一主干下受检，条件一致。

### 语音中心验证边界与复现选型建议

当前验证以语音为中心，重建、合成与识别均围绕朗读与情感语音，虽训练混入 AudioSet、VGGSound、音乐与环境声数据，但未系统评估同一隐空间在环境声与音乐上的泛化，不同域可能需要不同时间抽象与感知目标。从语音到通用音频的扩展需要重新设计蒸馏教师与任务监督信号。训练总量约 500,000 小时，含中英文朗读、情感语音与公开环境声音乐语料，公开部分遵循原许可，内部语料仅用于训练而不对外分发。

下游评估基于统一自回归加扩散结构，直接检验共享界面，未穷举纯扩散或全非自回归范式，隐空间在其他主干上的稳健性未知。因果约束与 2 帧前视按低延迟设计，流式分块、缓存与采样步数对延迟的影响原文未披露，部署选型需实测实时率与显存占用。统一训练以 Emilia 承担合成，以多套公开语音语料承担识别，采样比例维持在 5 比 1，识别覆盖中英文朗读，合成覆盖种子集与突发集。

复现核对需区分三件事：代码已公开并可获取，说明文档覆盖安装但内容不完整，权重与脚本状态需以仓库为准。训练混合含约 500,000 小时内外部数据，内部大规模语料仅用于训练不对外分发，公开集与基线分词器需遵循原许可。复现应核对 48 kHz 重采样、9.6 秒裁剪、三阶段步数与损失权重，区分 Base 与 Unite 的语义编码器因果性。非因果监督编码器只用于 Base 训练，因果编码器才进入 Unite 下游并保持可训练。

若目标为紧凑存储加高质量可控合成，HoliTok-Base 已具竞争力；若需同一模型兼顾识别与合成，应选用 Unite 并保持语义编码器可训练。有试听页时可对照基线关注说话人一致性与情感控制，避免仅看单一质量分。高保真生成存在伪造与冒充风险，研究用途应配套知情数据政策与生成音频溯源或水印机制，限制欺骗性使用。

优化与复现细节集中于附录。分词器训练遵循大模型声码器第二版判别器配置，阶段裁剪长度与批量设置兼顾语言监督显存占用。下流统一训练采用余弦调度与 5,000 步预热，最低学习率为 1×10-5，精度为半精度并设梯度裁剪。公开发布物面向语音分词与统一口语建模研究，实际部署需配套知情数据政策与生成音频溯源机制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 输入，25 Hz 隐序列，128 维连续向量，总步长 1,920，每秒 25 个令牌，压缩比 7.5 倍，因果卷积加两帧前视，解码为 48 kHz 波形，延迟与实时率原文未披露。
- **训练与评测数据**：分词器训练混合约 500,000 小时中英文语音加情感语音、AudioSet、VGGSound、音乐与环境声，合成用 95,000 小时过滤 Emilia，统一识别用 AISHELL-1 与 2、GigaSpeech、MLS、Common Voice 20.0、FLEURS 与 LibriSpeech，合成与识别采样比约 5 比 1。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅披露三阶段步数为 500,000 步、50,000 步与 200,000 步，下游合成训练 200,000 步加可控微调 50,000 步。
- **核心超参数与配置**：优化器 AdamW，初始学习率 1×10-4，分词器贝塔 0.8 与 0.99，下游贝塔 0.9 与 0.99，散度权重第二阶段 0.1 第三阶段 7.0，频谱对抗特征匹配与蒸馏监督权重按附录配置，下游余弦调度预热 5,000 步。
- **推理速度与部署开销**：原文未披露 RTF、首包延迟、吞吐与显存，推理为自回归逐补丁预测加流匹配头与结束判断，波形解码器冻结，Unite 引入 680M 语义编码器增加开销。
- **开源产物与协议状态**：作者资源当前可用，代码库已公开，说明文档覆盖安装但内容不完整，训练混合中内部语料仅用于训练不对外分发，第三方数据与模型需遵循原许可，研究用途需注意语音伪造风险。
- **附录与补充材料要点**：附录给出隐式保真迁移命题与证明、分词器与下游超参、主观自然度测试、统一建模完整消融、潜在风险与 AI 辅助写作说明，无延迟与通用音频泛化系统评估。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.9/10 | 技术严谨 6.1/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1308`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1308/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1308.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1308`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一AR+DiT共享主干下HoliTok-Unite将统一合成英文WER从51.06%降至7.20%，中文降至1.78%且三组说话人相似度最高。

- 核心优势：三阶段渐进塑造同一128维25Hz变分隐空间，散度权重从0.1增至7.0并结合WavLM帧级与x向量话语级蒸馏，链条完整可核对。

- 主要短板：自称低延迟因果变分自编码器却未报告任何RTF、算法前瞻、帧块延迟与测试硬件规格，仅属口头声称无实测支撑。

- 主要短板：附录保真传递界依赖未经实证验证的冻结解码器局部Lipschitz假设，且解码器前视配置未说明，存在严谨性缺口。

- 主要短板：可控合成仅以图示报告趋势而缺精确数值与显著性检验，NMOS亦未报告置信区间与盲测细节，统计支撑不足。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
