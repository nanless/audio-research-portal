---
title: "Complete audio-to-lead-sheet transcription using modular and end-to-end approaches on the new SheetSage-A2LS dataset"
date: 2026-12-18
draft: false
tags: [音乐转录, 强制对齐, 数据集构建, 数据集, 基准测试]
categories: [论文速递]
description: "论文提出同时恢复旋律、和弦与歌词的音频到领谱转录任务和 SheetSage-A2LS 数据集，并比较端到端联合解码与不训练的分模块组合；在 503 个测试片段上，调用预训练 [5] 与 Qwen3-ASR-1.7B 的分模块方案取得 19.81% 总符号错误率，但优势依赖预训练资源，统计稳定性、时延和跨语言外推均未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28192"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从音频同时转写旋律、和弦与歌词：分模块与端到端路线及 SheetSage-A2LS 基准"
paper_digest_original_title: "Complete audio-to-lead-sheet transcription using modular and end-to-end approaches on the new SheetSage-A2LS dataset"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28192v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28192v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28192v1.pdf"
paper_digest_version_manifest_sha256: "7b0361b7ad23d005b16657ccd104e5c937ad33d2cf8eb929d3d31eadab5079ea"
paper_digest_primary_task: "音乐转录"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文提出同时恢复旋律、和弦与歌词的音频到领谱转录任务和 SheetSage-A2LS 数据集，并比较端到端联合解码与不训练的分模块组合；在 503 个测试片段上，调用预训练 [5] 与 Qwen3-ASR-1.7B 的分模块方案取得 19.81% 总符号错误率，但优势依赖预训练资源，统计稳定性、时延和跨语言外推均未验证。"
paper_digest_reader_sections: [{"heading":"从同一段音频恢复旋律、和弦与歌词为何需要新的转写任务","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"端到端联合解码与分模块推理如何并列比较","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SheetSage-A2LS 的并行构造、歌词匹配与音节到音符对齐","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频如何经预训练编码器或分模块链路变成可合并的记号","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"503 个测试片段上的总符号错误率与跨列收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"替换歌词后端、移除联合歌词训练与使用真值乐谱的误差边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"歌词错配、旋律时值与和弦性质如何叠加为整份谱面的错误","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用条件、未验证部署与复现所需信息","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Great Bay University, Dongguan, Guangdong, China","Tsinghua Shenzhen International Graduate School, Guangdong, China"],"name":"Alexandre D'Hooge"},{"affiliations":["University College Dublin, Dublin, Ireland","Great Bay University, Dongguan, Guangdong, China"],"name":"Eoin Cummins"},{"affiliations":["Guangxi Normal University, Guilin, China","Great Bay University, Dongguan, Guangdong, China"],"name":"Zhongyi Huang"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Guangdong, China"],"name":"Benjamin Honeray Lee"},{"affiliations":["Great Bay University, Dongguan, Guangdong, China"],"name":"Yaolong Ju"}]
paper_digest_abstract_sha256: "5c7d27e7cbc38c8dfbfb66b027698941ab043aa2c965036b49b8eb4d8758c272"
paper_digest_sidecars: {"citation.bib":{"sha256":"e29770257cd2b37d249f48ab83719590ecacb327f12cce1b09850925c072d305","url":"/audio-research-portal/client/papers/2026-12-18/2612-28192/citation.bib"},"citation.json":{"sha256":"0f86719aaddbda953015137f40258541202282975a0d56906399403386e4db6d","url":"/audio-research-portal/client/papers/2026-12-18/2612-28192/citation.json"},"citation.ris":{"sha256":"e6e771ac63ba97ecac9f10878796c2c3b441395ff883948ae0c9df68d5b2acce","url":"/audio-research-portal/client/papers/2026-12-18/2612-28192/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"15b754e3dd242bda46b232df79ccf1e27fc512f4479611079d9c948126fb5584","url":"/audio-research-portal/client/papers/2026-12-18/2612-28192/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d941081dee9eda5a681e91bb3003d8e2ac67d20a6b7574816007c600733ce9c1"
paper_digest_api_reader_plan_sha256: "4fc188a7dde5bee9f3100e6e483707067c49ab4aa5a264cb8bcaa4f4c5df8b3f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c8fff1e8fffaf65bac86de7df98cd3c5f3748b61814fe4eda6b10af4b059e996"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "666e884e9f8f3ea21f0a9e0d892665fdf459cc0fc9f470bf527c2866128333cf"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "380d60b0d29d6d979785505d880b62a2383d765215a5776d4b520a9b87552642"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从音频同时转写旋律、和弦与歌词：分模块与端到端路线及 SheetSage-A2LS 基准

> 英文题目：*[Complete audio-to-lead-sheet transcription using modular and end-to-end approaches on the new SheetSage-A2LS dataset](https://arxiv.org/abs/2612.28192v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)；[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 6.8/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.5/10


## 👥 作者与机构

- Alexandre D'Hooge：Great Bay University, Dongguan, Guangdong, China；Tsinghua Shenzhen International Graduate School, Guangdong, China
- Eoin Cummins：University College Dublin, Dublin, Ireland；Great Bay University, Dongguan, Guangdong, China
- Zhongyi Huang：Guangxi Normal University, Guilin, China；Great Bay University, Dongguan, Guangdong, China
- Benjamin Honeray Lee：Tsinghua Shenzhen International Graduate School, Guangdong, China
- Yaolong Ju：Great Bay University, Dongguan, Guangdong, China

## 📌 核心摘要

**问题与瓶颈：** 流行歌曲的主旋律谱（lead sheet）需要同时给出旋律音符、伴奏和弦与按音节对齐的歌词。现有音频到乐谱（Audio-to-Score，A2S）研究通常只恢复旋律与和弦，自动歌词转写（Automatic Lyrics Transcription，ALT）则只输出歌词；二者既缺少同时包含录音、符号谱和歌词的公开数据，也缺少统一评测，因此无法从一段录音一次生成完整的 lead sheet。人工把歌词对齐到音符又耗时且易错，这使完整音频到主旋律谱（Audio-to-Lead-Sheet，A2LS）转写同时面临训练数据和基准缺口。

**核心思路与方法架构：** 论文把输出定义为共享行列结构的 Humdrum `**kern` 记谱文本，旋律、和弦与歌词分列，连字符标音节边界、下划线和后续点记录一个音节唱多个音符的一字多音。数据构建以 SheetSage 的 26,175 个旋律/和弦标注片段为起点，补入 lrclib 歌词，经语音活动筛选、歌词识别、滑窗匹配和强制对齐后，再以音符节拍和音节时间戳为依据，用允许至多 1 s 全局平移的动态规划把音节分配给音符，最终保留 5,919 段、37.5 小时。推理有两条路线：模块化路线不训练或微调，由预训练 A2S 模型给出旋律与和弦，另一支经人声分离、Qwen3-ASR-1.7B 转写歌词和 wav2vec2.0 强制对齐，再经同一音节分配流程合并；端到端路线用 MuQ 提取特征，交给扩展到歌词词表的 8 层 Transformer 解码器直接生成三类列。论文同时公开推理代码和演示页。

**关键实验与核心代价：** 在 503 个测试片段上，模块化 `[5] + QW3` 的总符号错误率（SER，越低越好 ↓）的测试表列百分比值为 19.81，低于最佳端到端字符级切分的 25.11；其歌词 SER 为 31.77，也低于后者的 51.58。把旋律和和弦替换为真实 Kern 文件后，同一 Qwen3 歌词支路的歌词 SER 从 31.77 降到 18.01，说明上游谱面误差可经音节分配影响歌词列。该模块化方案依赖外部 A2S 模型与参数量标为 1.7B 的 Qwen3-ASR；论文未报告推理时延、显存或运行费用。端到端系统需在 4,869 个训练片段上训练，歌词列仍明显落后。

**适用边界与深读导览：** 结论来自单一英语流行歌曲集，其他语言被留作未来工作；训练片段由自动流程产生，547 个验证片段和 503 个测试片段逐条人工核验。评测以 SER、字符错误率（CER，越低越好 ↓）及内容层 CER′（忽略空标记和结构标记的 CER）为主，未评估音乐人修谱工作量、统计置信区间或真实部署效率。后续值得核查的是：动态规划对上游旋律误差的敏感性、正文与表格在词级/BPE 切分排序上的口径差异，以及端到端差距中预训练数据和联合优化的各自贡献。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Multimodal-Music-Research-Lab/Audio-to-Lead-Sheet-Transcription> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从同一段音频恢复旋律、和弦与歌词为何需要新的转写任务

领谱（旋律—和弦—歌词谱）是流行音乐中常见的紧凑记谱：主旋律按音高和时值写出，和弦标在旋律上方，歌词的音节放在相应音符下方，一字唱多个音时还要让同一音节跨过后续音符。论文把从录音直接得到这种完整谱面的任务称为音频到领谱（A2LS）转录，并把它与此前只恢复旋律和和弦的音频到乐谱（A2S）转录、只恢复歌词文本的自动歌词转写（ALT）区分开来。

任务难点不只在分别识别 3 个成分，还在让它们共享同一时间基准：歌词必须切成音节，再与一个或多个音符对应；旋律和和弦又必须写进同一串先后位置。把 A2S 与 ALT 的独立输出直接拼接时，演唱中的平滑起音、拖腔和一字多音会让音节边界与音符边界错开，器乐段落和休止还会改变下一行的起点。论文因此将完整领谱转写设为统一任务，并指出已有公开数据缺少同时带音频、乐谱和歌词的配对。

先把任务对象和输出表示对应起来：同一段音频一方面可以送入歌词转写，另一方面可以送入乐谱转写，两类输出需要在时间与记号位置一致后形成完整领谱。下面的示意同时给出音频、两种子任务、最终五线谱，以及歌词、旋律、和弦在 Kern 记号中的三列结构，便于之后区分数据构造与模型推理。

![原论文 Figure 1：A lead sheet (left) and its corresponding Kern notation (right), representing the melody as the…](/audio-research-portal/images/papers/2612.28192/figure-1-add814cc20d5fa35.png)

*论文图 1：领谱任务与 Kern 三列对齐：歌词、旋律和和弦在记谱结构中同步汇合（原论文 Figure 1）。*

右侧三列共同描述一份结构化的 Kern 谱面：红色文本列保存词和音节，橙色 kern 列保存旋律的音高、时值与休止，黄色 cdata 列保存和弦；虚线框把 “are_”“shin_”“ing_” 等音节与连续音符连起来，尾随下划线标出一字多音。左下的五线谱再把同一内容排成常见领谱，即和弦在上、旋律在中、歌词在下。A2LS 的输出表现为三类标签的集合，并由行位置强制同步成记号序列。

这种共同记谱也会放大错误传播：一个旋律时值或休止位置出错，会让后续歌词音节落到不同位置，即使词本身识别正确，整份 Kern 谱面仍会被计为多处符号错误。论文于是同时报告整份谱面的符号错误率（SER）和字符错误率（CER），另定义 CER′：只统计内容记号，排除空记号与以 =、!、* 开头的结构记号，并分别查看旋律、和弦、歌词三列。这样可把跨列错位从单纯识别错误中分离出来，帮助定位错误来源。

### 端到端联合解码与分模块推理如何并列比较

论文设计两条互补路线。端到端方案把歌词记号加入既有 A2S 模型 [5] 的输出词表，让 MuQ 预训练音频编码器提取特征，再交给 8 层 Transformer 解码器直接生成包含旋律、和弦和歌词记号的完整 Kern 谱面。分模块方案由各部件分别承担：预训练 A2S 模型只负责旋律和和弦，独立的歌词转写与强制对齐模块负责歌词和词级时间戳，随后按数据构造阶段定义的音节化、节拍检测和动态规划规则合并成领谱。

两条路线要对照两个相反的可能：旋律与歌词在真实演唱中彼此相关，联合建模可能共享上下文并减少列间冲突；在有限数据上让同一解码器同时学习音乐记号和自然语言，也可能引入学习干扰。分模块方案的长处是各部件可替换、误差可归因，代价是依赖人工设计的时间对齐与合并规则；端到端方案把规则留给模型学习，同时需要足够大的配对语料和更清楚的语言建模能力。

数据构造面板和推理路线面板画在同一流程里，阅读时先分清箭头所属阶段：造数据时可以把整歌歌词检索到本地，再用活动检测、转写和强制对齐筛出可用片段；测试时由当前音频产生歌词与记号。下面的示意把这两类过程并排，左侧是从原始注释和歌词准备到最终数据的路径，右侧是两种音频到领谱的生成路径。

![原论文 Figure 2：a) SheetSage-A2LS dataset creation pipeline.](/audio-research-portal/images/papers/2612.28192/figure-2-6df89fc206dca8b3.png)

*论文图 2：数据构造与两条转写路线：并行准备 Kern 与歌词后合并，端到端和分模块路径并列（原论文 Figure 2）。*

左半部分显示数据构造并行推进：SheetSage 注释进入 Kern 准备，歌词检索与歌词—音频预处理进入文本匹配，两路在 A2LS 合并中借音频对齐到同一时间轴。右半部分中，端到端只走 MuQ 编码器和 Transformer 解码器；分模块则把预训练 A2S 输出与歌词—音频预处理输出同时送入合并模块。蓝色计数标记显示样本经语音活动检测、歌词匹配和最终合并逐级减少，终点约为 5,900 个完整片段。

训练方向与检索、融合的分工也需区分。端到端训练从音频特征预测 Kern 记号，推理沿同一方向生成记号；论文所述流程为片段离线处理，未涉及由谱面反向采样音频、逐帧前向缓存或分块流式机制。数据构造中的 lrclib 检索用于取得整歌歌词，属于离线准备标签；推理时的分模块合并把当前音频的歌词预测与旋律、和弦预测在时间上对齐，属于预测结果融合。

### SheetSage-A2LS 的并行构造、歌词匹配与音节到音符对齐

数据从 SheetSage 的 26,175 个流行音乐片段出发，成功取回 20,072 段音频。Kern 准备先保留用户标注的和弦与旋律，再把旋律八度利用从音频提取的音高进行校正，得到 17,548 份不含歌词的八度正确谱面。这里的输入是已有片段音频和 SheetSage 注释，输出是后续合并所需的旋律、和弦记号；端到端模型训练发生在后续实验。

歌词支路先用 Essentia 的 AudioSet-VGGish 模型做语音活动检测，保留含人声片段并剔除器乐片段，留下 12,912 个片段；然后向 lrclib 歌词数据库查询整首歌歌词，得到 10,417 份歌词文件，再用 fast-langdetect 保留被判定为英语的 9,276 份，其他语言留待以后。这里的查询为每个音频片段寻找对应整歌文本，属于数据集收集步骤；它服务于离线标签整理，测试时则直接由模型预测歌词。

随后，SoulX-Singer 的模块对音频做歌词转写和强制对齐，取回带时间戳的词；歌词匹配再采用滑动窗口方法，把检索到的整歌文本与转写结果比较，选取词错误率（WER）最低的歌词片段，从而修正例如把 “we all shine in” 配成 “we are shining” 的错误。此步骤同时使用识别文本和时间范围来决定用哪一段歌词，减少仅靠歌名匹配的偏差，然后再交给后续音节对齐。

最后的 A2LS 合并分三步接上时间轴。音节切分先用 CMUdict，处理未见词时回退到 g2p_en，把词转为音素后再切回字符，并由 SoulX-Singer 的强制对齐时间经线性插值给出新音节时刻；节拍检测用 madmom 估计旋律音符时刻，并在节拍之间做线性插值；动态规划允许整体时间平移最多 1 s，以最大化音节与音符的重叠，然后把音符分配给“已分得音符数最少” 的音节，若数量并列则优先取时间重叠最大的音节。这样可形成一对一或一字多音映射。

质量控制先用 100 首人工核验歌曲确定排除阈值，要求最终歌词列满足 (1−WER)>90%，即严格大于 90%；跑完整条流程后，验证集与测试集的每个样本再人工核验。最终留下 5,919 个片段，共 37.5 小时，其中 1,050 个经过人工核验；划分为 4,869 个训练、547 个验证和 503 个测试片段。547+503=1,050，且 4,869+547+503=5,919，与总数相符。划分尽量沿用 SheetSage-A2S 的已有分配，并在没有同曲片段进入验证或测试时把新增片段归入训练；数据按 CC-BY-NC-SA 4.0 许可共享。

### 音频如何经预训练编码器或分模块链路变成可合并的记号

原文对若干工程数值保持未披露：采样率、帧长或帧移、码率、MuQ 输出的特征维度和量化码本规模，以及 8 层 Transformer 的隐层宽度、输出长度限制和推理步数。因此，按论文信息只能写出端到端顺序：输入片段经 MuQ 提取预训练特征，再由 Transformer 解码成 Kern 记号序列；加入歌词时扩展的是输出词表及相应投影层，歌词也可选择字符、词或字节对编码（BPE）标记。逐帧张量形状缺少依据，需要等这些细节公开后核算。

端到端训练沿用文献 [5] 的优化设置，论文只说学习率、批大小、损失函数和标签平滑与 [5] 相同，本文材料尚未列出具体数值、优化器名称或训练轮数。每个训练片段通过音高移动和时间伸缩合成 6 个增强变体，且增强保持歌词原样；旋律与和弦列主要用词级记号。MuQ 是否冻结、哪些层参与更新以及可训练参数量，原文也留待补充；能确定的是输出投影层和词表因加入歌词类别而扩大。

分模块路径由预训练模型与确定规则组成，不含训练或微调阶段。测试时先用文献 [26] 的人声分离模型隔离伴奏，再用 Qwen3-ASR-1.7B 转写歌词，并以 wav2vec2.0 做强制对齐取得时间戳；同一音频还由预训练 A2S 模型 [5] 预测旋律和和弦。两路输出进入与数据构造相同的音节切分、节拍检测和动态规划合并。人声分离用于减少伴奏对歌词识别的干扰，与说话人身份识别或说话人日志任务不同。

合并后的歌词音节、旋律音符和和弦记号被写回同一份 Kern 行结构，一字多音以延长的音节标记表示；系统按片段离线输出完整领谱，音频在这里作为输入模态。论文对参数量总表、单步延迟、RTF、显存、吞吐、分块输入方式和前瞻窗口均未给出数据，也缺少不同随机种子的波动报告；部署成本需另行测量，现有材料尚不足以从 8 层解码器或 Qwen3-ASR-1.7B 的名称核算这些数值。

### 503 个测试片段上的总符号错误率与跨列收益

评测在 503 个测试片段上进行，训练和验证分别为 4,869 与 547 个片段；这些数字与数据构造部分的划分一致。所有 SER、CER′、CER 都是预测 Kern 与参考 Kern 比较得到的百分比错误率，方向是越低越好。总列按整份谱面的全部记号比较，三列分项用于定位错误来源；统计总列时，按整份谱面全部记号比较，三列百分比只作分项诊断。

在不使用真值 Kern 的配置中，[5]+Qwen3-ASR-1.7B 取得总 SER 19.81%、总 CER′ 35.18%、总 CER 24.42%，三项都是比较行中的最低值。完整端到端模型里表现最好的是字符切分，总 SER 为 25.11%；两者相减 25.11−19.81=5.30，即分模块方案的总符号错误率低 5.30 个百分点。总收益主要来自歌词列，其 SER 从字符端到端的 51.58% 降到 31.77%，差 19.81 个百分点；旋律与和弦的部分细项由其他行占优。

端到端 3 种歌词切分内部，字符切分在总 SER、总 CER′ 和总 CER 上都优于词切分与 BPE。词切分总 SER 为 25.98%，BPE 为 26.21%；BPE 的总 CER′ 50.07% 与总 CER 35.08% 分别略低于词切分的 50.45% 与 35.11%，词与 BPE 的相对次序随指标而变。论文正文概括时称字符级略好、BPE 次之，但按本表总 SER 列，词切分 25.98% 实际低于 BPE 的 26.21%，BPE 在总 SER 列排第三；BPE 在总 CER′ 列（50.07% 对 50.45%）与总 CER 列（35.08% 对 35.11%）均略优于词切分，但在总 SER 列（26.21% 对 25.98%）落后于词切分。

这些结果只是单一测试划分上的点估计；论文尚未报告置信区间、显著性检验、多个随机种子的均值或样本级方差，5.30 个百分点的差距可作为描述性比较，统计显著性留待后续报告。比较还包含预训练来源和使用方式的差异：端到端模型在 SheetSage-A2LS 训练划分上训练，分模块方案调用在其他数据上预训练的 [5] 与歌词后端，之后不再微调。该差异反映论文所述可部署组合，网络结构之外还包含预训练数据与组合策略的不同。

### 替换歌词后端、移除联合歌词训练与使用真值乐谱的误差边界

固定预训练 A2S 为 [5] 时，把歌词后端从 Qwen3-ASR-1.7B 换成 SoulX-Singer，旋律与和弦的三项指标完全不变，因为这一路保持原样；变化只在歌词和整合后的总数。换用 SoulX-Singer 后，歌词 SER、CER′、CER 分别为 38.49%、29.76%、31.44%，总 SER 为 21.20%。这行说明歌词识别质量会明显影响最终总错误率；旋律与和弦值相同，也提示这行更适合观察歌词后端与总错误率的关系，评价合并规则或 A2S 部件优劣还需其他配置。

“无歌词端到端模型 + Qwen3” 先在 SheetSage-A2LS 上只训练旋律和和弦，再在合并阶段交给 Qwen3 生成歌词。它的总 SER 为 22.40%，低于完整端到端字符行；歌词 SER 为 35.71%，也低于完整端到端模型。论文据此推测联合优化自然语言与音乐记号可能产生学习干扰，另一种解释是当前数据量不足以从零学会歌词；现有实验把这两种机制并列保留。

该无歌词设置仍高于调用 [5] 的分模块配置，其旋律 SER 为 41.68%、和弦 SER 为 22.09%，表明在较小的 A2LS 训练集上重训的 A2S 部件自身偏弱。不过和弦 CER′ 为 37.49%，优于最佳分模块行的 39.71%；和弦 CER 则为 33.43%，比后者的 28.03% 更差。局部指标方向随统计口径而变，需要并列查看 SER、CER′、CER。

最后两条配置跳过 A2S，直接用真值 Kern 中的旋律和和弦来做歌词对齐，属于真值前提下的上限分析，工程部署需另看预测配置。此时若歌词后端为 Qwen3，歌词 SER、CER′、CER 为 18.01%、13.89%、13.96%；若换成 SoulX-Singer，则为 27.66%、24.01%、24.23%。前一组 18.01% 与上节预测 Kern 配置的歌词 SER 31.77% 相差 13.76 个百分点，量化了仅旋律与和弦预测误差造成的歌词损失；SoulX-Singer 在真值 Kern 下仍明显落后，说明后端差异也需要单独考虑。

### 歌词错配、旋律时值与和弦性质如何叠加为整份谱面的错误

定量平均之后，还要观察错误如何在三列之间传播。下面选取测试集中一首 16 小节样本，展示第十小节末 3 个八分音符到第十二小节的参考与预测，并把整首样本按歌词、旋律、和弦列出的误差放在中间；预测来自最佳分模块配置 [5]+Qwen3-ASR-1.7B，阅读时把截取片段与整首误差分开。

![原论文 Figure 3：Kern transcriptions – bar 10 (last three eighth notes) to bar 12 of Gitchee Gitchee Goo from…](/audio-research-portal/images/papers/2612.28192/figure-3-ee67bd97d47cc0e4.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：测试片段第十至第十二小节的参考与最佳分模块预测：和弦性质、旋律时值和歌词音节出现偏差（原论文 Figure 3）。*

上方两栏是参考与预测的 Kern 行，下方是对应五线谱。和弦方面，参考的 D:7/b7 与 Eb:7 在预测中变为 D:min 与 Eb:maj，根音仍为 D 和 Eb，但和弦性质错误；歌词方面，参考的 “she'd” 被识别成 “you'd”。旋律还把末尾一个 D 音由八分音符延长为四分音符，使原本的 “me . straight” 序列变成 “me straight_”，尾随下划线表示该音节跨到后续音符。即使词的主要起始位置接近，时值与休止变化仍会改变音节归属。

中间小表按整首 16 小节计算，下方只截取 3 个小节：歌词差异行的 SER、CER′、CER 分别为 32.31、15.08、18.41，旋律差异行为 46.15、30.39、27.66，和弦差异行为 19.23、35.71、21.93，按全文口径都是百分比错误率。歌词 CER′ 明显低于歌词 SER，说明忽略空记号和结构记号后，一部分由行错位造成的表面差异会消失；歌词替换、旋律时值变化和和弦性质错误仍分别留在对应的列中。

这例表明小错会跨列叠加：和弦根音正确但性质错，歌词一个词被替换，旋律时值变化又改变音节归属，于是整行 Kern 被计为多处错误，而大部分音高、拍号、小节线和段落结构仍可辨认。论文据此认为只用总 SER 与 CER 容易掩盖错误来源，CER′ 只能部分缓解，未来仍需能区分歌词替换、旋律时值和跨列对齐的新指标。这是作者提出的诊断方向，尚待验证。

### 适用条件、未验证部署与复现所需信息

数据与任务范围有明确边界：歌词支路只保留系统判为英语的片段，器乐或无人声片段被语音活动检测剔除，其他语言留待以后；人工核验覆盖验证与测试片段，训练标签仍来自自动检索、转写、强制对齐和规则合并。这些结果支持英语流行歌曲片段上的离线完整领谱转写；其他语言、纯器乐、整首长曲和未经筛选的网络音频需要另行验证。

方法依赖多项外部预训练资源：端到端需要 MuQ 特征与 [5] 的架构先验，分模块需要 [5] 音频到乐谱模型、Qwen3-ASR-1.7B 或 SoulX-Singer、wav2vec2.0 对齐模型以及人声分离模型。执行时，分模块方案先由 [5] 的模型预测旋律与和弦的 Kern 序列，歌词支路经人声分离和自动歌词识别后，由 wav2vec2.0 给出词或音节时间戳；随后的音节划分与节拍估计提供两类时间参照，动态规划在至多 1 s 的全局时移内提高音节与音符的时间重叠，再优先选择已分配音符数较少的音节，继而取时间重叠较大的一个。论文尚未报告上述权重的统一打包、总参数量、显存占用、RTF、端到端延迟或流式支持，也缺少对任意未配对歌曲稳定性的验证；工程化部署需要这些报告。上述筛选与重组条件表明，19.81% 是这套测试设置下的结果。

复现材料可分三层：论文称推理代码和演示页公开，本次可确认的作者代码仓库可访问，README 覆盖安装与推理但文档并不完整；数据集按 CC-BY-NC-SA 4.0 许可共享，限非商业用途；各预训练模型的权重是否齐备、许可证如何、代码能否直接串联完整分模块流程，现有证据尚未全部确认。源代码可访问是复现入口，权重齐备与训练流程一键复现仍需核实。

论文还缺少统计稳定性和工程代价的系统报告：置信区间、显著性检验、种子方差、样本级时延或成本均未给出，超参数只指向文献 [5] 且本文尚未展开。评价上，整体 SER 和 CER 在 Kern 文件结构基本正确时可能偏低，因此论文另报只忽略空记号和以 =、!、* 开头结构记号的 CER′，并分列旋律、和弦、歌词的得分；这种呈现有助于辨认错误来源，但定性例子显示旋律时值错误仍可改变后续歌词的音节分配，单看总量难以区分跨列叠加。作者把提升端到端歌词能力、使用独立歌词编码器与解码器、扩大数据集列为未来工作。现有证据下更稳妥的结论是，分模块组合在这套英语流行音乐测试划分上取得 19.81% 的最低总符号错误率，而完整领谱转写仍主要受歌词识别和歌词—旋律对齐制约。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长或帧移、码率、前瞻窗口、延迟与 RTF；方法接受片段音频，输出旋律、和弦与歌词对齐的 Kern 领谱，数据集总时长为 37.5 小时。
- **训练与评测数据**：SheetSage-A2LS 共 5,919 个英语流行歌曲片段、37.5 小时，划分为 4,869 个训练、547 个验证和 503 个测试片段；验证与测试样本人工核验，训练标签由检索歌词、转写对齐和动态规划合并自动生成；端到端增强时每片段增加 6 个音高或时间变换变体。
- **算力与训练耗时**：原文未披露 GPU 型号、数量、训练步数、训练时长或能耗；致谢只说明计算资源由大湾区大学松山湖高性能计算中心支持；分模块方案无模型训练阶段。
- **核心超参数与配置**：端到端使用 MuQ 预训练特征和 8 层 Transformer 解码器，歌词比较字符、词、字节对编码三种切分，旋律与和弦采用词级记号；学习率、批大小、损失函数、标签平滑、优化器与种子具体数值原文未列出，只说明沿用文献 [5]。原文未说明 MuQ 是否冻结及端到端总参数量、可训练参数量。分模块无训练或微调，使用 Qwen3-ASR-1.7B 或 SoulX-Singer、wav2vec2.0 对齐和动态规划合并。
- **推理速度与部署开销**：原文未报告参数量总计、RTF、端到端延迟、显存占用或吞吐；端到端需运行 MuQ 编码器与 8 层 Transformer 解码器，分模块需依次运行人声分离、歌词转写与强制对齐、预训练音频到乐谱模型和合并规则，且未验证流式或分块推理。
- **开源产物与协议状态**：论文称推理代码和演示页公开，数据集以 CC-BY-NC-SA 4.0 许可共享；本次确认作者代码仓库可访问，README 覆盖安装与推理能力但文档完整性为部分。各预训练模型权重、演示页可达性和训练数据生成全流程的一键复现未在本轮证据中全部确认。
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.28192v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建并公开 5,919 段、37.5 小时的 SheetSage-A2LS，给出 4,869/547/503 划分及验证测试集 1,050 段人工核验。

- 核心优势：在相同 503 个测试片段上并列比较三种端到端切分、两种歌词后端、去除歌词重训和 GT-Kern 诊断，关键列均有数值。

- 核心优势：定义共享 Kern 行列表示与允许至多 1 秒全局平移的音节—音符 DP 映射，并以 CER′分列揭示结构词元影响。

- 主要短板：训练集由自动流程产生，筛选阈值仅在 100 首人工核验歌曲上确定，未报告标注者一致性、阈值敏感性或音节—音符对应准确率。

- 主要短板：所有比较只报告单次测试划分的点值，缺置信区间、重复实验、显著性检验及跨语言或跨数据集泛化验证。

- 主要短板：正文对词级与 BPE 次序的概括与总 SER 列相反，存在表文排序口径矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
