---
title: "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales"
date: 2026-12-11
draft: false
tags: [统一多模态检索, 音频检索, 多模态学习, 知识蒸馏]
categories: [论文速递]
description: "论文以 WeMM-Video 为主干构建 0.9B 至 35B-A3B 家族，用指令引导的跨模态对与三阶段对齐蒸馏联合训练把文本、图像、独立音频与原生音视频映射到同一向量空间，原文报告在 MMEB-v3、MAEB 与 MVEB 等公开基准上取得领先，而小规模文本表示、非单调扩展与内部任务不可复核构成主要前提与代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.15097"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "一个向量空间装下文本图像音频视频：WeMM-Embedding-Omni 的统一表征与三阶段训练"
paper_digest_original_title: "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.15097v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.15097v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.15097v1.pdf"
paper_digest_primary_task: "统一多模态检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 8.0
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "论文以 WeMM-Video 为主干构建 0.9B 至 35B-A3B 家族，用指令引导的跨模态对与三阶段对齐蒸馏联合训练把文本、图像、独立音频与原生音视频映射到同一向量空间，原文报告在 MMEB-v3、MAEB 与 MVEB 等公开基准上取得领先，而小规模文本表示、非单调扩展与内部任务不可复核构成主要前提与代价。"
paper_digest_reader_sections: [{"heading":"语言视觉音频共用一个向量空间为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"WeMM-Video 主干上的五规模家族与三阶段流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频分窗压缩与音视频时间交错的序列化机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"由粗到细再到联合适应的三阶段优化与蒸馏","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"公开基准与微信内部任务上的协议核查与增益代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、复现核对与面向不同预算的选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Junjie Zhou"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Ke Mei"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Lei Li"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Tianyi Wang"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Qijie Wei"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Guanyou He"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Jinjing Huang"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Chen Ling"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Rihong Qiu"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Feng Lin"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Fengyun Rao"},{"affiliations":["WeChat Vision, Tencent Inc."],"name":"Jing Lyu"}]
paper_digest_abstract_sha256: "0078466a999c73a96fcc8f2fe5259ce3884a6db555f0a0933a4b8d87293422f1"
paper_digest_sidecars: {"citation.bib":{"sha256":"6512e34703e0d04dab9a36e2caafee702ab66c07c4f97de220a4560fbeb8f16c","url":"/audio-research-portal/client/papers/2026-12-11/2612-15097/citation.bib"},"citation.json":{"sha256":"bf34299d06b7c211c1b461f2e7926e5abbb8ceea53bb67a712af290c7f7b1233","url":"/audio-research-portal/client/papers/2026-12-11/2612-15097/citation.json"},"citation.ris":{"sha256":"5bdb978038f7a158f5eedfac06c8d6d086c133e1ae5fed93e3da68da61538489","url":"/audio-research-portal/client/papers/2026-12-11/2612-15097/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"090d3c48b1531441433beffaafc16ff18fdf156c86d5b9ee7e243eae60a5488f","url":"/audio-research-portal/client/papers/2026-12-11/2612-15097/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e7b94e682c54e050f4e4ddb6f89b2503fc9ec4e62a405cb46a62f3a64271e29d"
paper_digest_api_reader_plan_sha256: "ec6b220832cfdc33857d47b8581467c0a219729836e02e2e5483acdcb0a76403"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8deed4f75a83b3ed019b9ab39b70dc66e2b80b5b82061abc8b4095bc65915033"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c9efa35664ad3c6bc5f0797665eee79affff54e306ecad2fbda3969b795a5a27"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fa46859dd73001c880dbbe13f1afcecaf20f3581a2fd7adb37e92eee1aaa665e"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8a4a610c38573fbc12f7e8f71df6221b7b3a2efbfc8a39b31a49785f6841623b"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 一个向量空间装下文本图像音频视频：WeMM-Embedding-Omni 的统一表征与三阶段训练

> 英文题目：*[WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](https://arxiv.org/abs/2612.15097v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)；[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**8.0/10** | 创新 8.2/10 | 技术严谨 6.5/10 | 实验充分 8.4/10 | 清晰度 6.7/10 | 影响力 8.6/10 | 开源 8.0/10 | 可复现 5.4/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Junjie Zhou：WeChat Vision, Tencent Inc.
- Ke Mei：WeChat Vision, Tencent Inc.
- Lei Li：WeChat Vision, Tencent Inc.
- Tianyi Wang：WeChat Vision, Tencent Inc.
- Qijie Wei：WeChat Vision, Tencent Inc.
- Guanyou He：WeChat Vision, Tencent Inc.
- Jinjing Huang：WeChat Vision, Tencent Inc.
- Chen Ling：WeChat Vision, Tencent Inc.
- Rihong Qiu：WeChat Vision, Tencent Inc.
- Feng Lin：WeChat Vision, Tencent Inc.
- Fengyun Rao：WeChat Vision, Tencent Inc.
- Jing Lyu：WeChat Vision, Tencent Inc.

## 📌 核心摘要

**问题与瓶颈：** 通用嵌入需要把文本、图像、视觉文档、独立音频与原生音视频映射到同一表示空间，以支撑检索、分类、聚类与智能体调用。现有视觉语言嵌入在文本与图像上较强，但加入音频后往往在纯文本与视觉上退化，而全模态嵌入又在声学聚类、检索与零样本任务上偏弱。根本困难在于语言、视觉与声音的粒度与监督信号不同，词法内容、说话人属性、音乐风格与声事件容易被混入单一相似度关系，视频中稀疏采样的画面还会丢失连续语音、音乐与环境声。

**核心思路与方法架构：** 与最接近的视觉语言前作相比，实质增量是保留统一指令引导的源目标对形式，新增系统化音频与原生音视频语料，并以三阶段对齐加多教师关系蒸馏加联合适配实现单检查点多能力。原始波形重采样到 16 kHz 并按 30 秒分块求对数梅尔谱，经基于 Whisper 的音频编码器与窗口级 Q-Former 压缩，0.9B 与 3B 按 0.2 秒窗口得到每秒 5 个音频词元，5B、9B 与 35B-A3B 按 0.1 秒窗口得到每秒 10 个音频词元，再与文本词元和视觉词元按原顺序组织并在末尾拼接专用 ` <embedding> ` 词元。骨干在因果注意力下处理该序列，末尾 ` <embedding> ` 汇总全部上下文并经 L2 归一化得到全局稠密向量，Matryoshka 表示学习支持前缀截断的嵌套维度，中间位置 ` <embedding> ` 可在同一次前向中抽取前缀表示，长候选按固定间隔插入 ` <embedding> ` 以多向量最大值打分，闭集决策则把上下文与全部选项拼成条件化查询再与各选项做内积排序。模型从对应 WeMM-Video 骨干初始化，全维度输出维度分别为 1024、2048、2560、4096 与 2048，35B-A3B 每词元激活 3B 参数，论文未说明冻结范围，也未声明严格因果或实测实时约束。

**关键实验与核心代价：** 在 MMEB-v3 190 个任务视觉输入评测中以 AVG 总体平均分为原文指标，WeMM-Embedding-Omni 0.9B 得 58.1，高于 EmbeddingGemma 2 的 43.1，高出 15.0，而 35B-A3B 以 65.4 达到全系列最高。在 MAEB 30 个任务上以 Avg. 平均分为原文指标，9B 得 67.0，高于 Ovis-Omni-Embedding-3B 的 57.3，0.9B 以 59.7 同样高于该基线。主导收益来自联合音视频编码，在 MVEB 12 个任务子集上同步音频使平均分比纯视觉高 3.3 至 5.4，0.9B 跨模态检索从 60.6 变为 71.0，0.9B 在 6 个 LongEmbed 任务上多向量匹配从 60.8 变为 64.3。最显著代价是非单调扩展，同一 MAEB Avg. 下 35B-A3B 得 64.6，低于 9B 的 67.0，在 Decision Index 公开文本面板以 0–100 chance-corrected skill 为指标 35B-A3B 得 50.8，低于 9B 的 54.1，原文未披露训练计算成本。

**适用边界与深读导览：** 结论成立前提是全维度单向量评测、官方任务指令与视觉文档和文本用 NDCG@5、其余用 Hit@1 的聚合口径，以及音视频联合输入真正含有同步声轨，未覆盖无声视频、强噪声声场、长时跨语种口语检索与端侧实测延迟下的部署表现，文中亦未提供可试听的音频演示页。深读时值得围绕三处核查展开，一是视觉与音频流按时间交错后声学信息如何改变检索与分类，二是多教师中通用大模型教师与专用模态教师各自的监督边界，三是单向量压缩在复杂推理型闭集决策上相对单塔联合打分模型的取舍。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Tencent/WeMM-Embedding> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 模型相关资源：<https://huggingface.co/collections/tencent/wemm-embedding> — 链接可访问（HTTP 200）

- 论文所列链接：<https://arxiv.org/abs/2611.26409> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.48550/arXiv.2601.04720> → <https://arxiv.org/abs/2601.04720> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/TIGER-Lab/MMEB-Leaderboard> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/mteb/leaderboard?benchmark_name=MAEB> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/mteb/leaderboard?benchmark_name=MVEB> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/mteb/leaderboard> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/multimodalart/jev-decision-index> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语言视觉音频共用一个向量空间为何困难

向量表征为检索、推荐、分类与智能体记忆提供统一底座，同一套向量需要同时服务文本、图像、音频与视频，以及模态间互补组合。基于多模态大语言模型的表征方法利用其世界知识、上下文理解与指令跟随能力，按任务指令把异构输入映射到共享空间，已在视觉语言方向取得明显进展。前代 WeMM-Embedding 家族在文本、图像、视频与视觉文档等任务上表现较强，并在微信业务中落地。

多模态大语言模型为统一表征提供了自然起点，其分词器与嵌入层处理文本，视觉编码器处理静态图像与采样视频帧，音频分支处理独立录音与视频原声，三者在统一序列空间中联合建模。因果注意力使末端表征词元能够汇总指令与全部内容，再经长度归一化得到全局稠密向量，来源与候选之间用内积计算相似度。这种任务指令加有序内容段的接口，使跨模态检索、问答、分类与聚类得以用同一双编码器表达。

#### 异构输入与统一表征的张力

输入被定义为可选任务指令与有序内容段的组合，每段可以是文本、图像、独立音频或视频，输出为经过长度归一化的稠密向量，来源与候选之间用内积计算相似度。任务覆盖跨模态检索、问答、分类、聚类、重排与闭集候选选择，要求同一双编码器同时支持单向量检索、多向量细粒度匹配与候选条件打分。统一接口的便利背后，是不同模态信息密度与时间结构差异带来的对齐压力。

已有全模态模型的瓶颈具体而集中。一是视觉语言表征较强时，纯文本与视觉强度常被削弱，尤其在复杂检索与智能体任务上落后于专用文本模型。二是声学侧覆盖不足，语音语义、口音情感音色、说话人、乐器风格与开放词汇声音事件需要不同监督，若混为单一相似度则相互干扰。三是常规视频表征只用静默采样帧，丢掉了对话、歌词、音乐情绪与环境声，时间上的视觉与声学对应也难以保留。

#### 家族定位与整体安排

WeMM-Embedding-Omni 的定位正是补齐上述短板。家族覆盖 0.9B、3B、5B、9B 与 35B-A3B 共五个规模，均支持 MRL 维度截断，以适配端侧到在线服务的不同预算。数据侧把视觉语言训练集扩展为大规模全模态语料，训练侧采用由粗到细再联合适应的三阶段流程，并把多向量表示与闭集决策纳入同一检查点。评测同时考察公开基准与微信内部任务，以检验通用性与实用增益。

在数据层面，音频语料按语音、音乐与环境动作声音组织，分别标注语义知识内容、嗓音音乐属性与物理声音事件，并配以显式任务指令，使词汇内容、说话人身份与声学特性在共享空间中共存而不混淆。视频侧把采样帧与原声音轨按时间顺序交错编码，使稀疏采样下的中间音频仍连续保留，对话与音乐情绪得以补充视觉流。文本侧则围绕检索补充多语言段落、代码与专业文档及长文档与推理密集型查询。

### WeMM-Video 主干上的五规模家族与三阶段流程总览

主干选用微信视觉团队的开源全模态基础模型 WeMM-Video，其原生支持异构与交错输入，为语言、视觉与声音的联合建模提供起点。文本经分词与嵌入层进入序列空间，图像与视频采样帧共用视觉编码器，独立录音与视频原声则经基于 Whisper 的音频编码器、窗口级查询压缩器与线性投影进入语言主干。序列由主干在因果注意力下处理，末端 `<embedding>` 词元汇总全部指令与内容，输出经长度归一化得到全局稠密表示。

下表列出家族的输出维度与音频时间分辨率配置，有助于理解轻量部署与精细表示之间的分工，表中维度为全量稠密输出，MRL 表示支持嵌套截断，音频词元率为送入语言主干的压缩序列速率。

| Model | Dimension | MRL | Audio Window | Audio Tokens/s |
| --- | --- | --- | --- | --- |
| WeMM-Embedding-Omni-0.9B | 1024 | ✓ | 0.2 s | 5 |
| WeMM-Embedding-Omni-3B | 2048 | ✓ | 0.2 s | 5 |
| WeMM-Embedding-Omni-5B | 2560 | ✓ | 0.1 s | 10 |
| WeMM-Embedding-Omni-9B | 4096 | ✓ | 0.1 s | 10 |
| WeMM-Embedding-Omni-35B-A3B | 2048 | ✓ | 0.1 s | 10 |

在当前展示的原表中，0.9B 输出 1024 维，3B 输出 2048 维，均采用 0.2 秒窗口对应每秒 5 个音频词元，序列开销较小。5B 输出 2560 维，9B 输出 4096 维，35B-A3B 输出 2048 维，三者均采用 0.1 秒窗口对应每秒 10 个音频词元，时间分辨率更高。35B-A3B 为总参数 35B 且每词元激活 3B 参数的混合专家结构，兼顾容量与在线推理效率，全系均支持 MRL 灵活截断。

左侧为激活参数对数尺度下的 MMEB-v3 分数曲线，右侧为音频、视频、图文、多语言文本检索与内部任务的分组柱状，图例区分稠密家族、混合专家分支与此前前沿，以及各对照模型，深绿色柱对应 9B，浅绿色柱在公开基准对应 0.9B、在内部任务对应 3B，灰色柱为对照。

![原论文 Figure 1：Performance and efficiency overview of WeMM-Embedding-Omni.](/audio-research-portal/images/papers/2612.15097/figure-1-e6424257ab10dded.png)

*论文图 1：激活参数与 MMEB-v3 分数的前沿曲线及音频视频图文检索与内部任务的分组柱状总览（原论文 Figure 1）。*

左侧折线表明家族分数随激活参数平稳上升，0.9B 以 58.1 分高于多个 2B 至 8B 对照点，3B 达到 61.8 分，5B 达到 63.8 分，9B 达到 64.7 分，35B-A3B 进一步达到 65.4 分。右侧六组柱状中，9B 在 MAEB 的 67.0 分、MVEB 的 70.4 分、MVEB-TV 的 67.5 分、MIEB-lite 的 72.9 分与内部任务 VL 的 73.6 分、音频的 64.4 分均领先同组灰色对照，多语言检索的 75.8 分仅次于灰色 27B 对照的 78.3 分；0.9B 在 MAEB 的 59.7 分、MVEB 的 63.2 分与 MVEB-TV 的 62.1 分均高于同组灰色对照，在 MIEB-lite 的 62.2 分仅高于 61.1 分对照，在多语言检索的 61.0 分为同组最低；内部任务 VL 与音频的浅绿色 3B 柱分别为 71.0 分与 61.5 分，同样高于同组灰色对照。

### 音频分窗压缩与音视频时间交错的序列化机制

输入形式化为指令与内容段的有序组合，内容段按原顺序经各自处理器转为词元嵌入，并在末尾附加专用 `<embedding>` 词元。记该序列为 \(S\)，其中 \(z_{i}\) 为文本、视觉或音频词元嵌入，\(z_{emb}\) 为末端词元嵌入。主干记为 \(G_{\theta}\)，输出末层状态 \(H\)，末端状态 \(h_{emb}\) 经 MRL 前缀截断与长度归一化得到不同维度的 \(e(d)\)，来源与候选相似度为内积 \(s(q,c)\)。中间位置插入 `<embedding>` 词元时，因果注意力使其只见前缀，可一次前向同时得到前缀表示。

下表为音频训练语料的组织方式，模态符号中 A 为独立音频，T 为文本，I 为图像，V 为静默视频帧，任务指令把词汇内容、说话人与声学特性解耦为不同相似关系。

| Category | Modality | Representative Supervision and Tasks |
| --- | --- | --- |
| Speech Content & Retrieval | A–T, T–A, A–A, A–I | Speech transcription, summarization, spoken QA, multi-directional spoken retrieval, and spoken-image matching |
| Vocal Attributes & Speaker | A–T, A–A | Emotion, accent, and vocal timbre recognition, multilingual intent classification, and speaker identity matching |
| Music Understanding | A–T, T–A, V–A | Music captioning, genre, instrument, mood, and lyric matching, and holistic video–music compatibility |
| Sound Events & Grounding | A–T, T–A, A–V, V–A | Sound event classification and captioning, open-vocabulary event matching, localized audio–visual matching, and temporal audio grounding |

在当前展示的原表中，语音内容与检索覆盖转写、摘要、问答与多向检索及图文匹配，模态组合为 A-T、T-A、A-A 与 A-I。发音属性与说话人覆盖情感、口音、音色、意图与身份匹配。音乐理解覆盖标题、流派、乐器、情绪、歌词与视频配乐兼容性，含 V-A 跨模态。声音事件覆盖分类、描述、开放词汇匹配、局部视听匹配与时间定位。视频配乐采用多轮一致性筛选保留高一致性配对，声音事件则利用带时间戳的密集标注与片段级校验挖掘可听且视觉可对应的短区间。

以 1 秒音频为贯穿教学示例，原始波形重采样至 16 kHz，按 30 秒分块计算对数梅尔谱，经 Whisper 编码器得到编码特征。再按非重叠时间窗口 \(\Delta a\) 切分，每个窗口经窗口级查询压缩器用一个学习查询压缩为 1 个音频词元，名义速率为 \(r_{a} = 1 / \Delta a\)。0.9B 与 3B 取 \(\Delta a = 0.2\) 秒，1 秒对应 5 个词元，5B、9B 与 35B-A3B 取 \(\Delta a = 0.1\) 秒，1 秒对应 10 个词元。（本段为基于已披露窗口的换算示例）

视频与音频联合输入按时间交错为 \(S_{av}\)，依次排列指令子序列、每段的时间戳文本、采样帧与对应时段音频块，音频块长度由时段时长决定，不按固定帧预算截断。即使视觉帧稀疏采样，之间音频仍连续保留，从而补充对话、音乐与事件信息。候选侧多向量在长候选上每隔一段插入词元得到 \(\{e_{c,j}\}\)，以最大内积 \(s_{MV}\) 打分。闭集决策把上下文与全部候选项拼入查询 \(\tilde{q}\)，再对各选项内积排序取最大者。

### 由粗到细再到联合适应的三阶段优化与蒸馏

#### 大规模对齐与精选细化

第一阶段为大规模全模态对齐，在文本、图像、独立音频、视频与交错音视频的宽覆盖对上建立语义对齐。标准成对批次采用结合难负例的对比目标，并用双向去重掩码抑制近重复查询与共享类别目标带来的假负例。带离散或连续相关性标注的批次采用带分值间隔加权的排序目标，以保留细粒度相对顺序。训练按数据集抽取任务一致批次，使批次内负例更密集，目标同时在 MRL 嵌套维度上优化，分布式训练基于微信 YATT 训练库。

第二阶段为精选子集上的细化与多教师蒸馏，强调语义覆盖均衡、难负例质量与选择性重排监督。为跨规模与跨领域传递细粒度相关结构，方法把家族内更大模型的通用监督与特定模态任务的专用教师结合为多教师关系蒸馏。每个蒸馏数据集只配一个教师，给定查询 \(q_{i}\) 与候选池，教师与学生经温度缩放得到相似度分布 \(p_{T}\) 与 \(p_{S}\)，最小化两者之间及候选到查询对称方向的 KL 散度得到蒸馏损失 \(L_{KD}\)，有教师时与任务损失联合优化，否则只优化任务损失。这种单数据集单教师的配对方式，避免了多教师分数直接平均带来的尺度冲突，使学生在保持任务目标的同时吸收教师的相对排序结构。

第三阶段为轻量联合持续训练，在第二阶段检查点上混入通用复现批次、闭集决策批次与小比例多向量批次，得到单一统一检查点。通用复现保留第二阶段任务与蒸馏目标以维持表示质量。决策批次对文本选项顺序做乱序以抑制位置偏好，单选样本在题内选项上做对比学习，软标签样本最小化分数分布与目标概率分布之间的 KL 散度。多向量批次在长候选上按固定间隔插入词元，联合优化多向量辅助对比损失与末端单向量监督，使多向量校准而不破坏单向量。闭集输入把上下文、问题与完整选项列表置于查询侧，单个选项置于目标侧，推理时按内积排序选择得分最高者，从而把开放检索与闭集选择统一到同一打分通道。

#### 初始化与推理形态

原文未明确说明各阶段冻结与更新的层级边界，仅说明各规模从对应 WeMM-Video 主干初始化。优化器、学习率、批量大小、训练步数与硬件配置等超参原文未披露，因此无法复述梯度调度的具体数值。推理为因果单次前向，末端词元给出全局单向量，可选中间词元以较小额外开销给出前缀或多向量，检索与决策均归约为内积排序，不涉及扩散采样步数或自回归文本生成。不同规模的音频时间窗与每秒词元数已有明确配置，轻量规模采用较粗窗口以降低序列开销，较大规模采用较细窗口以保留时间分辨率，但这属于模型配置而非训练超参。

贯穿三阶段的共性设计是任务一致组批与嵌套维度联合优化。按单个数据集组批使同任务样本在同一批次内互为负例，语义相近的难负例更密集，对比信号更具信息量。MRL 使一次前向的截断前缀经归一化即为可用表征，检索打分始终为同一内积形式，维度选择只影响精度与存储的折中而不改变接口。这种组批与维度设计的配合，使端侧截断部署与云端全维度部署共享同一检查点。

### 公开基准与微信内部任务上的协议核查与增益代价

评测协议需要先看清统计口径。MMEB-v3 包含 190 个任务，覆盖图像、视频、视觉文档、音频、复杂文本与智能体六类，视觉文档与文本类报告 NDCG@5，其余报告 Hit@1，不支持模态按零分计入平均。MAEB 包含 30 个音频任务与 7 个类型，MVEB 包含 23 个视频任务并另有 19 个纯视觉 MVEB-TV，MTEB 多语言版包含 131 个任务与 9 个类型，MIEB-lite 包含 51 个任务与 10 个类别，决策指数包含 37 个文本基准与 11 个视觉基准的机遇校正技能分。除特别说明外均为全维度单向量，对照分数来自官方榜单与原文复现，商用模型经官方接口评测。

下表为 87 个任务的内部视觉语言轨道，平均分为全部任务平均，类别含分类、搜索、跨域匹配、文章相关、视频相关与视觉问答，同一原表中包含 8B、9B 对照与本家族 3B、9B 行。

| Model | Size | AVG | Classification | Search | Cross-DM | Per-Category Performance Article Rel. | Video Rel. | VQA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| # tasks → |  | 87 | 29 | 38 | 5 | 4 | 8 | 3 |
| Qwen3-VL-Embedding [27] | 8B | 62.0 | 45.3 | 73.0 | 67.3 | 70.6 | 63.2 | 61.0 |
| Ovis-VL-Embedding [35] | 9B | 63.0 | 46.9 | 74.6 | 60.2 | 72.3 | 64.0 | 62.7 |
| WeMM-Embedding [65] | 9B | 71.7 | 54.4 | 84.4 | 79.7 | 77.6 | 66.2 | 70.0 |
| WeMM-Embedding-Omni | 3B | 71.0 | 53.1 | 84.7 | 74.3 | 76.9 | 65.7 | 72.6 |
| WeMM-Embedding-Omni | 9B | 73.6 | 56.7 | 86.1 | 81.5 | 77.8 | 66.6 | 78.7 |

在当前展示的原表中，WeMM-Embedding-Omni-9B 平均 73.6 分，高于同表其余四个模型行，分类 56.7 分、搜索 86.1 分、跨域匹配 81.5 分、文章相关 77.8 分、视频相关 66.6 分与视觉问答 78.7 分也分别高于同表其余行。3B 平均 71.0 分，高于 8B 的 62.0 分与 9B 对照的 63.0 分，并接近前代 9B 的 71.7 分。原文报告的公开对应为 MMEB-v3 的 0.9B 58.1 分超出 EmbeddingGemma 2 约 15.0 分，3B 61.8 分超出同规模 Ovis 约 3.3 分，9B 64.7 分与 35B-A3B 65.4 分处于原文报告的高位。MIEB-lite 类别平均 35B-A3B 为 73.9 分，任务平均为 68.9 分。MTEB 多语言检索 9B 为 75.8 分，35B-A3B 为 75.2 分，原文报告高于商用对照的 70.0 分，但专用文本模型在分类与语义相似上总体平均更高，0.9B 文本类型平均 51.2 分相对较弱。（公开数值引自原文报告，本解读未展示对应原表）

下表为 28 个任务的内部音频中心轨道，平均分为全部任务平均，类别含分类、音频搜索、音乐标识、音乐匹配与音频问答，对照为 3B 与 7B 行。

| Model | Size | AVG | Classification | Per-Category Performance Audio Search | Music ID | Music Match | Audio QA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| # tasks → |  | 28 | 11 | 4 | 6 | 6 | 1 |
| Ovis-Omni-Embedding [35] | 3B | 33.9 | 45.4 | 16.4 | 19.9 | 29.9 | 86.1 |
| E5-Omni [8] | 7B | 40.0 | 45.8 | 38.7 | 26.5 | 36.5 | 84.9 |
| WeMM-Embedding-Omni | 3B | 61.5 | 71.7 | 74.2 | 41.0 | 49.0 | 95.6 |
| WeMM-Embedding-Omni | 9B | 64.4 | 73.3 | 78.0 | 47.2 | 50.4 | 98.0 |

在当前展示的原表中，WeMM-Embedding-Omni-9B 平均 64.4 分，3B 平均 61.5 分，分别高于同表 Ovis 的 33.9 分与 E5-Omni-7B 的 40.0 分，差距超过 21 分。分类、音频搜索、音乐标识、音乐匹配与音频问答五列中，9B 行的 73.3 分、78.0 分、47.2 分、50.4 分与 98.0 分也分别高于同表其余三行。原文报告的公开对应为 MAEB 的 0.9B 59.7 分超出 Ovis 约 2.4 分，9B 67.0 分超出约 9.7 分，但 35B-A3B 回落至 64.6 分，呈现非单调扩展。MVEB 的 0.9B 63.2 分超出 Ovis 约 1.4 分，35B-A3B 峰值 71.3 分。联合音视频在 MVEB 子集平均提升约 3.3 至 5.4 分，在 MMEB-v3 音视频子集提升约 3.0 至 4.5 分，但 0.9B 零样本等细分出现 60.2 分降至 57.6 分的例外。决策文本 9B 54.1 分高于 MetaEncoder v1 的 47.6 分，视觉 71.4 分高于 61.4 分，而 35B-A3B 文本 50.8 分低于 9B。内部任务非公开，方差与置信区间原文未报告。（公开数值引自原文报告）

### 适用边界、复现核对与面向不同预算的选型建议

#### 隐含假设与适用边界

方法的隐含假设值得明确。指令引导的来源目标对被视为足以统一词汇内容、说话人身份与声学特性的监督，单向量内积被视为足以支撑开放检索与闭集选择的打分。视频帧与音频块按时间戳交错假设两者同步可靠，视频配乐的多轮一致性筛选假设评估变体能够反映主观兼容性，声音事件挖掘假设密集标注与片段校验能保证目标声音真实可听且视觉可对应。若选项列表不完备或时间对应错位，排序依据会随之偏移。多向量按固定间隔取局部表示并取最大值打分的设定，进一步假设长候选的关键证据集中于某个局部窗口，而非分散在全序列的组合关系之中。

未验证的部署条件较多。延迟、首词元时间、实时系数与显存等开销原文未披露，流式分块、前瞻窗口与缓存策略原文未说明。长上下文、多轮交互、强噪声、远场混响、低资源语言与版权音乐等场景未见系统评估。多向量在长文档与视频检索上的增益以 0.9B 为例从 60.8 分升至 64.3 分、从 55.5 分升至 56.4 分，但更大规模的一致增益幅度与索引成本权衡未充分量化。内部 115 个任务来自真实业务但不公开，外部无法复核。音频时间窗与每秒词元数的差异意味着不同规模的序列长度与计算量并不相同，跨规模比较分数时应同时考虑输入分辨率的差别，而非仅看参数量。

#### 复现核对与预算选型

复现核对需要区分三件事。代码仓库与模型合集当前可用，说明页为部分完整并覆盖安装与推理，这是作者资源的实际状态。第三方榜单链接仅证明论文提及该地址，不证明作者已开源。权重是否提供下载以合集页面为准，系统是否可直接运行则缺乏完整说明，未见演示试听页，因此无法通过听感验证声学现象。MRL 截断维度、混合专家激活开销与多向量间隔均需按任务重新验证，不宜直接沿用全文全量维度的分数。公开榜单地址仅用于核对基线分数的出处，复现时应以论文给出的任务划分与打分方式为准，避免把不同模态缺失时的补零平均与可运行子集的平均直接对比。

面向预算的选型可以据此取舍。端侧与资源受限场景优先考虑 0.9B，其以较小序列开销提供可用的全模态起点，但纯文本与细粒度声学需接受折中。均衡场景可考虑 3B 与 5B，前者在内部视觉语言上已接近前代 9B，后者在多语言检索上达到 72.0 分。追求单向量上限且能承担 4096 维与每秒 10 个音频词元开销时考虑 9B，其在内部双轨道与多个公开分组上表现突出。大容量在线服务可评估 35B-A3B 的混合专家效率，但需注意其音频平均与决策文本并非单调最高，应按目标任务实测后再定。例如音频平均 9B 为 67.0 分而 35B-A3B 为 64.6 分，决策公开文本 9B 为 54.1 分而 35B-A3B 为 50.8 分，说明规模增大并非在所有分组上单调提升。

落地前建议按任务类型分别验证全维度与截断维度的分数落差，并在视频任务上对比静默帧与音视频联合输入的差异，再结合存储与检索延迟确定最终配置。这种分条件验证比单一总平均更能反映业务增益，也与原文按模态分组报告的思路一致，避免被单一总分掩盖短板。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始波形重采样至 16 kHz，按 30 秒分块计算对数梅尔谱，0.9B 与 3B 采用 0.2 秒窗口对应每秒 5 个音频词元，5B、9B 与 35B-A3B 采用 0.1 秒窗口对应每秒 10 个音频词元，视频帧与音频块按时间戳交错，原文未披露采样帧率、前瞻延迟与 RTF 实测。
- **训练与评测数据**：训练语料在前代视觉语言语料上扩展为大规模全模态语料，音频部分为数千万量级跨任务对，覆盖语音内容检索、发音属性与说话人、音乐理解、声音事件四类，另含原生音视频时间线对、多语言检索增强与闭集决策小量混合，评测覆盖 MMEB-v3 的 190 个任务、MAEB 的 30 个任务、MVEB 的 23 个任务与 MVEB-TV 的 19 个任务、MTEB 多语言版的 131 个任务、MIEB-lite 的 51 个任务及内部 87 个视觉语言任务与 28 个音频任务。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量、训练步数与耗时，仅说明跨稠密与混合专家规模采用微信 YATT 训练库进行分布式训练。
- **核心超参数与配置**：原文未披露优化器、学习率、批量大小、层数与损失权重等完整超参，仅披露 InfoNCE 结合显式难负例与去重掩码、带分值间隔加权的排序目标、双向 KL 关系蒸馏温度、MRL 嵌套维度联合优化、决策选项乱序与候选侧每 128 词元插入词元等机制设置。
- **推理速度与部署开销**：35B-A3B 为总参数 35B 且每词元激活 3B 参数的混合专家，其余为稠密，全量维度分别为 1024 至 4096 并支持 MRL 截断，候选侧多向量与候选条件查询会增加索引与计算开销，原文未披露延迟、吞吐与显存实测。
- **开源产物与协议状态**：作者代码仓库与模型合集当前可用，说明页为部分完整并覆盖安装与推理，第三方链接仅证明论文提及该地址，不证明作者已开源，未见可直接运行的完整系统说明与演示试听页。
- **附录与补充材料要点**：原文未设独立附录章节，未提供额外证明、补充消融、许可限制或失效案例的集中说明，相关细节分散于正文方法与实验部分。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.15097v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：MMEB-v3 上 35B-A3B 以 65.4 分居同列最高，0.9B 以 58.1 分超越多数更大基线并较 EmbeddingGemma2 的 43.1 分高出 15.0 分。

- 核心优势：MAEB 上 9B 以 67.0 分居同列最高，MVEB 上 35B-A3B 以 71.3 分最高，0.9B 跨模态检索经联合音视频编码从 60.6 分提升至 71.0 分。

- 主要短板：同一 MAEB 平均下 35B-A3B 得 64.6 分低于 9B 的 67.0 分，决策公开文本面板 50.8 分低于 9B 的 54.1 分，规模扩展非单调且未解释。

- 主要短板：多教师中通用大模型教师与专用教师身份及数据分配未披露，损失权重温度维度集合及学习率批量优化器步数硬件配置均未说明。

- 主要短板：自有微信 115 任务未公开划分与样本致独立复核受限，聚类子项联合编码略低于纯视觉且复杂推理闭集决策落后最强单塔模型。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
