---
title: "Who Spoke When, Over the Phone"
date: 2026-12-24
draft: false
tags: [说话人分离标注, 领域适应, 知识蒸馏, 模型融合, 模型权重]
categories: [论文速递]
description: "通话中的说话人分离只能在单声道推理时恢复谁在何时说话；本文用声道标签、编码器蒸馏、模拟多人、重标与检查点平均，把已发布文本式模型在 58 段手工呼叫上的误差从 17.35% 降到 8.24%，代价是标签约定、共享声道能力、长录音和若干受过测试集训练的基线限制了外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38538"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "电话呼叫中的说话人分离：声道标签、编码器蒸馏与文本式轮次输出"
paper_digest_original_title: "Who Spoke When, Over the Phone"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38538v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38538v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38538v1.pdf"
paper_digest_version_manifest_sha256: "62f8f31e917fded79fb8f395698a48738fd507b4ac5fbeb06a1cf93158907b51"
paper_digest_primary_task: "说话人分离标注"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"method","id":"method.domain-adaptation","label":"领域适应"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"artifact","id":"artifact.model-weights","label":"模型权重"}]
paper_digest_primary_method: "领域适应"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "通话中的说话人分离只能在单声道推理时恢复谁在何时说话；本文用声道标签、编码器蒸馏、模拟多人、重标与检查点平均，把已发布文本式模型在 58 段手工呼叫上的误差从 17.35% 降到 8.24%，代价是标签约定、共享声道能力、长录音和若干受过测试集训练的基线限制了外推。"
paper_digest_reader_sections: [{"heading":"电话呼叫中的说话人分离为何不能直接照搬会议模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 8 kHz 单声道波形到带时间戳的说话人标记","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"通道监督、模拟多人和共享声道怎样组成训练数据","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"手工标注呼叫、CallHome、会议和多人模拟上的误差对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"蒸馏、模拟数据、标签重制与模型合并各自付出什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"第二轮改造、长录音检查与基准约定如何改变结论","index":6,"kind":"synthesis","roleLabel":"实践与复现"},{"heading":"泄漏风险、公开状态与尚不能外推的部署条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Scicom (MSC) Berhad, Malaysia"],"name":"Tatiana Khaidukova"},{"affiliations":["Scicom (MSC) Berhad, Malaysia"],"name":"Husein Zolkepli"}]
paper_digest_abstract_sha256: "2fccae31e970ccac489a80817c1a6154fc7488ba150ec88489a6552d170f9b85"
paper_digest_sidecars: {"citation.bib":{"sha256":"7de35222c90542f3d7b4b48a68493d71ace18940b652275c86536345c4815afc","url":"/audio-research-portal/client/papers/2026-12-24/2612-38538/citation.bib"},"citation.json":{"sha256":"9bd266ed273e91e66edcdc1d36f60ff26067949221f6e397e9a05a556fcb37c2","url":"/audio-research-portal/client/papers/2026-12-24/2612-38538/citation.json"},"citation.ris":{"sha256":"fd73c47ff9a5e22af17c8c439161f66d408501c043850861d4ad0904b88bca64","url":"/audio-research-portal/client/papers/2026-12-24/2612-38538/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5b5ffe554ce6b636bd301a85ac9f350805f819678646569ba51f2c15ca45fb7f","url":"/audio-research-portal/client/papers/2026-12-24/2612-38538/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "085230d407af9fbdb05708fc8f66e1893db8f43b1e29cd3a3c4b364177ec2122"
paper_digest_api_reader_plan_sha256: "752deaf335699fb8890ecd1f2b1d8eb98cfe1aa89a563749dc9fd790d1d3d05a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3a03a49c0d7c59e96ed707a318b78ae5e86fe0078a62b09b8f3acbdb85a11c2f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1b8becd7e1215ac56ca58271d241486b43bcfdd462d7adb99cd8ed790760865e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "abff67cb1f15ee71bbaa2e2fc043e78b54fe153785a24cb20bacf1b997cad02b"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fb87c5349b2193a106d19b18d24d728188c7484464b41bdbc7dad9aef832a8b1"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 电话呼叫中的说话人分离：声道标签、编码器蒸馏与文本式轮次输出

> 英文题目：*[Who Spoke When, Over the Phone](https://arxiv.org/abs/2612.38538v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究产物**：[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.3/10 | 清晰度 7.2/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Tatiana Khaidukova：Scicom (MSC) Berhad, Malaysia
- Husein Zolkepli：Scicom (MSC) Berhad, Malaysia

## 📌 核心摘要

**问题与瓶颈：** 电话录音多以 8 kHz 采样、3.4 kHz 带宽，并经低码率编解码与线路噪声后以单声道进入管线，即便原录为双声道也常被平均后升至 16 kHz。说话人分离（diarization）只需标出谁在何时说话，不需转写，而短促抢话、共用话机与无词句输出使会议、播客上领先的文本轮次模型尚未在电话上得到充分评测。若只用“每声道一人”的电话训练，模型还会把线路差异误当作说话人差异，削弱对共用声道多人的区分。

**核心思路与方法架构：** 方案保留 MOSS 的音频编码器—适配器—Qwen3-0.6B 语言模型自回归接口，只输出起点、[Sxx] 说话人编号和终点，不生成词句；音频前端由 Whisper-Medium 换为 Whisper large-v3，并在电话音频上蒸馏已发布模型的音频词元。真实立体声呼叫按原始声道标注，取能量检测器与 Silero 语音活动检测器（VAD）的交集，并将起点前移 80 ms。为覆盖多人，模拟对话最多含 16 个声音、每个声音独享线路，测试人数扩至 1 至 20；针对线路捷径，训练加入共享麦克风的真实会议与广播语音。后续再以三个检测器投票重标真实呼叫、平均模型权重、用最长 40 分钟窗口训练，并在解码后按说话人嵌入检查、修正分裂与合并。

**关键实验与核心代价：** 在 58 段手标呼叫中心电话的 0 s 容差（collar 0）、含重叠的说话人分离错误率（Diarization Error Rate，DER ↓）上，适配主模型为 10.39%，低于已发布 MOSS-Transcribe-Diarize 0.9B 的 17.35% 和 DiariZen 的 11.38%；其漏检语音由发布模型的 12.47% 降至 6.79%，分段 F1（IoU ≥0.5）为 87.5%，高于 DiariZen 的 77.8% 与发布模型的 70.8%。在同一批 58 段会话上，主模型相对 DiariZen 的 collar 0 DER 差值为 -2.34 至 0.32 个百分点，区间跨过 0；在 0.25 s 容差下，主模型与 DiariZen 的 DER 分别为 4.17% 和 7.44%，差值为 -4.67 至 -2.05 个百分点，主模型更低。在 58 段手标电话上，逐声道标签按分离系统计得的 collar 0 DER 为 9.59%，主模型的 10.39% 略高但相差不足 1 个百分点。纳入重标电话、模型平均和共享声道语料后，同一 58 段手标电话的 collar 0 DER 上，五模型平均为 8.74%、版本 3 为 8.25%，均低于主模型的 10.39% 和 DiariZen 的 11.38%。第二轮以三个检测器投票重标每通电话，并在每种 CallHome 语言的一半上训练；其在 58 段手标电话上的 collar 0 DER 为 8.29%，在每种 CallHome 语言留出的另一半上较第一轮模型降低 2.7 至 4.7 个百分点。同一重标数据把 Nemotron-3-Diarization 在上述 58 段手标电话上的 collar 0 DER 从 9.91% 降至 8.38%，说明收益不全来自文本输出架构。第三轮模型较上一版在 VoxConverse 的 collar 0 DER 上从 15.09% 降至 8.70%，略低于 DiariZen 的 9.19%。第五轮加入播客后，最终 fine-tune v4 在马来西亚会议测试集 collar 0 DER 上从 fine-tune v3 的 25.89% 降至 23.90%，v4 是两个模型的权重平均，并用新播客标签与内部音频模型标注的 4 小时、80 段播客训练；固定新配方的对照中，这 4 小时、80 段内部音频模型标注剪辑使测试会议 DER 从无播客的 26.44% 降至 24.15%，优于 556 小时伪标签的 25.25%。把语言模型从 Qwen3-0.6B 换为 1.7B 会使 CallHome 的 DER 较 Qwen3-0.6B 版本高 9.0 至 14.5 个百分点，每步耗时从 1.71 s 增至 2.04 s。电话专用训练还有跨域代价：主模型在 AMI 的 collar 0 DER 为 60.81%，加入共享声道及 AMI/VoxConverse 数据后降至 29.72%，但同一批 58 段手标电话的 DER 由 10.39% 变为 10.59%。更大的编码器、语言模型与更长训练均不如改进数据；多数运行只有单一种子，电话集第二种子相对第一种子的 DER 差不超过 0.41 个百分点。

**适用边界与深读导览：** 结论只成立于私有呼叫中心电话、逐声道标签约定、最多 16 人的模拟训练和最长 40 分钟窗口；向 17 至 20 人外推或录音过长后重新出现说话人时，人数计数会饱和。第二轮 CallHome 训练使用每种语言的一半，另一半不可称零样本；AMI 在语料分段与按词强制对齐两种参考下会改变系统排名，VoxConverse 和 CallHome 还可能已被部分基线见过；第五轮训练剪辑与测试会议均由同一内部音频模型标注，须警惕标签循环。深读时可沿标签与参考是否一致、共享声道数据是否隔离变量、公开测试是否真正留出三条主题核对，并同时查看 0 s 与 0.25 s 容差下的 DER、漏检—虚警—说话人混淆分项及配对区间。

## 🔗 开源与复现资源

- 第三方资源：<https://huggingface.co/collections/Scicom-intl/speaker-diarization> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/nvidia/Nemotron-3-Diarization> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/snakers4/silero-vad> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 电话呼叫中的说话人分离为何不能直接照搬会议模型

电话录音中的说话人分离要回答谁在何时说话，输出每个语音段的起始时间、结束时间和说话人标识，并为整段录音保留一个总分类。原始材料是接触中心的 8 kHz MP3 立体声录音，频带约 3.4 kHz，并伴随低码率编解码、线路噪声和抢话；真正进入分析系统的常是把两路平均后的单声道，再上采样到 16 kHz。原文说明，上采样只改变采样率，已丢失的高频仍然缺失。

立体声两路在训练阶段提供监督：坐席和来电者分处不同声道，一路有语音就表示该方在说话，两路同时有语音便是重叠。模型输入统一为混合后的单声道，声道信息只用于训练时造标签；推理阶段依靠音频本身完成分离。说话人编号写成 [S01]、[S02] 这样的普通文本，并按首次出现顺序编号，目标格式是 [start][Sxx][end]，其中只含轮次结构。

主流路线有先分段再嵌入聚类的级联系统、逐帧预测各说话人活动，以及把多说话人序列化为文本的端到端系统。基线 MOSS-Transcribe-Diarize 有 0.9B 参数，由 Whisper-Medium 编码器和 Qwen3-0.6B 语言模型组成，能写带起止时间和说话人标记的文本；原文当时只在会议和播客等公开基准上展示，电话呼叫仍是空白。文本格式使用普通词元拼写说话人编号，[Sxx] 被拆成括号、字母和数字词元，硬性人数上限由训练分布决定。

电话场景还叠加两重评价问题。第一，参考标注把短暂停顿连成一个轮次还是切成两个轮次，会改变切分错误；第二，若训练语音的每个人各有独立线路，模型可能靠线路音色而不是真实声纹区分说话人，遇到同一只手柄上的多人就失效。本文围绕一组矛盾展开：训练可用双声道，推理只有单声道；模拟可造出多人和重叠，真实共享麦克风的统计仍有差距；私人手工测试只有 58 段，结论需同时结合区间、参考约定和泄漏风险。

### 从 8 kHz 单声道波形到带时间戳的说话人标记

#### 音频词元、说话人文本与一秒输入的形状

模型先用语音编码器把波形变成离散时序表示，再由语言模型在提示后自回归写出轮次。编码器每 4 帧并成一个音频词元，平均每 80 ms 一个；语言模型读入的序列还在音频词元间夹入已流逝秒数的数字词元，随后逐词元写出 [start][Sxx][end]。训练目标是给定窗口内按起始时间排列的轮次词元，损失是目标词元上的交叉熵；训练按单向自回归进行，推理逐步向前生成，与反向采样或双向补全相区分。

用一段 1 s、16 kHz 的普通单声道输入作贯穿样例：波形含 16,000 个采样点。按每 0.08 s 一个音频词元计算，名义上有 12.5 个时隙；原文只给出每 80 ms 一个词元这一关系，末尾半格的补齐方式留待原文说明，因此本文按名义时隙描述。音频词元经适配器映射到语言模型嵌入空间，再与提示及时间数字词元拼成自回归上下文，最后生成若干轮次，每轮通常占 14 至 18 个词元。0.6B 一侧的嵌入宽度原文未给出；无词文本模型每秒输出预算为 24 个词元，这一预算约束生成长度。

#### 蒸馏替换编码器及离线解码路径

替换编码器时，原文保留已发布语言模型和其原有适配器之后的所有结构，只新造一个输入宽 5,120 的适配器来接收更宽的 Whisper large-v3 编码器；总参数由 909M 增到 1,239M。蒸馏时教师是冻结的已发布音频路径，教师听干净音频，学生听同一段经电话线路退化的音频，输入均为 30 s 窗口，学生逐词元同时拟合平方误差与一减去余弦相似度，监督只来自音频词元。训练对约 694 h 的合成两方通话与马来语、新加坡播客干净语音完成。

主模型从蒸馏后的编码器和适配器及已发布语言模型启动，所有参数参与训练；按小时抽取的真实呼叫、模拟通话、合成两方通话比例为 0.45、0.35、0.20，批内窗口时长范围一致且最长 600 s，训练 15,000 步。推理采用 vLLM 对整段录音做一次贪心生成；长录音切成 10 分钟窗口并重叠 1 分钟，先按重叠、再用 WeSpeaker 嵌入关联各窗说话人，若一次生成撞到词元预算或时间戳越过音频末尾就回退到窗口方案。原文未给实时率（RTF）、首次输出时间（TTFA）、缓存大小或显存。

### 通道监督、模拟多人和共享声道怎样组成训练数据

#### 真实双声道呼叫如何产生训练标签

训练主池有 55,671 段立体声呼叫，合计 2,414 h，来自 19 名坐席、跨越 11 个月，格式为 8 kHz MP3，来电者在一段话内也会混用马来语、英语和普通话；2 名坐席及其 1,077 段、60 h 呼叫被留出。每路先做 80 至 3,800 Hz 带通，在 25 ms 帧、10 ms 步长上测能量，用各声道自身能量的第十百分位估底噪、第九十五百分位减底噪作动态范围；帧能量 \(>0.40\) 时开段，已开段在 \(>0.30\) 时保持。若另一路正在说话且比本路高 \(>10\ \mathrm{dB}\)，则按泄漏删除。

Silero 语音活动检测器（Silero VAD）以 8 kHz、32 ms 块运行，概率 \(p\ge 0.3\) 判为语音；原文发现其起点比能量检测中位晚 80 ms，因此把起点前移 80 ms，再取能量检测与 Silero 的交集。这样既压掉呼吸和线噪，又保留边界。随后把间隔 \(<0.25\ \mathrm{s}\) 的段桥接，删除时长 \(<0.2\ \mathrm{s}\) 的碎片，并在每段两端补 20 ms。按这些规则得到 113,267 个窗口、2,346 h，窗口按停顿切成 15 至 600 s；相对于自身底噪高幅低于 10 dB 的声道排除在标注之外，因而排除 9.8% 呼叫。训练语音中位覆盖 81%，重叠占语音 3.9%。

#### 模拟电话、独立线路与共享声道

仅用双人真实呼叫会让模型以为永远只有 2 人，所以用真实呼叫的 81,465 条单路语音和来自 30 多种语言的 164,200 条干净录音组成说话人池，每次对话不重复说话人。规划器一次放入一个轮次，下一说话人按 Dirichlet 权重抽取且排除刚说过的说话人；轮次起点相对上一轮结束的间隔服从均值 0.25 s、标准差 0.55 s 的正态分布，负间隔即重叠，最多压到较短轮次的 80%，同一说话人两次轮次之间保留 50 ms 间隔；每条轮次取原线路中的真实片段，保持其语速和停顿。每个干净语音的整条轨道经含带限、GSM 或 µ-law、MP3、线噪和丢包的独立电话线，真实呼叫轨道保持原样。

合成线路会引入编码延迟，所以先按 300 至 3,000 Hz 互相关对齐回干净输入，否则标签会整体落后；混合时还持续加入噪声床，避免停顿变成精确零而泄漏边界。规划分布有 1 至 16 人，2 人占 35%；训练集为 30,000 段对话、682 h、25,083 名说话人，测试集对 1 至 20 人各 40 段，共 800 段，并另作无电话线的干净孪生。模拟与真实呼叫相邻轮次间隔中位为 0.25 s 对 0.29 s，发生重叠的换人比例 32% 对 31%，但模拟器很少把短应答深埋在别人轮次中，也很少产生超过 3 s 的长静默。

另有两方合成呼叫 87,208 个窗口、666 h，同时作为干净与电话版本供编码器蒸馏。上述来源里每个人各有线路，模型可借线路差区分说话人；补救必须加入同一麦克风下的真实语音，最初是 99 h 的 AMI 训练会议和 VoxConverse 开发集广播，其中一半压到电话频带，后来扩大到 201 h，并加入 ICSI、NOTSOFAR-1、DiPCo 与 Simsamu。只把若干演播室声音混到同一线路仍保留麦克风、房间和风格的差异，对真实共享声道的改善有限。

主训练把 0.45、0.35、0.20 的数据比例换成按小时抽样，窗口长度最长 600 s，整批只放同一时长范围的窗口；采用 AdamW 训练 15,000 步，语言模型学习率 \(2\times 10^{-5}\)，编码器 \(1\times 10^{-5}\)，适配器 \(1\times 10^{-4}\)，三者全部更新。后续最终配方改为编码器全量更新、语言模型加低秩适配（LoRA）并保持适配器全量更新，只使用主训练 40% 的音频预算；有的对照冻结编码器或换 Qwen3-1.7B，具体差异见后面的消融。训练窗口最初只到 10 分钟，24 至 40 分钟长窗在后来轮次才加入。

### 手工标注呼叫、CallHome、会议和多人模拟上的误差对照

#### 评测口径、参考标注与聚合前提

所有系统输入统一为单声道 16 kHz，人数作为未知量；说话人分离错误率（DER）把漏报、误报和最佳一对一说话人映射后的混淆时间相加，再除以参考语音总时长，因此同一套语音上报错时长比例而非词错误。报告边界容差 0 s 且计重叠的版本，也报告 0.25 s 容差版本；分段 F1 要求预测轮次与对应参考轮次的交并比满足 \(\mathrm{IoU}\ge 0.5\)。系统差值用按录音配对自助抽样 2,000 次得到 95% 区间。评分使用人工或规则参考标注。

聚合口径必须分清：CallHome 通常按 5 种语言分别报 DER，后文所谓五语种均值是各语言分区的宏平均；模拟实验按说话人数桶把所有该桶对话的参考语音合并计算 DER，说话人计数则按通话逐条判对后汇总比例。两者使用不同的分母与统计单位。CallHome 的第三说话人统计把五语种全部通话合池，分母是相应通话条数；各语言比例与合池比例需分开看。

评测集既有私人手工标注呼叫，也有公开电话对话、会议、广播和自造多人模拟。共同前提是 8 kHz 来源只上采样到 16 kHz，采样率提升而高频内容保持缺失；不同集覆盖 2 人、多人、长录音与不同转写约定。下面列出记录数、时长、轮次数与用途，第二轮留出的 CallHome 半集和词对齐会议也在其中。

| SET | RECORDINGS | HOURS | TURNS | WHAT IT IS |
| --- | --- | --- | --- | --- |
| hand-marked calls | 58 | 0.4 | 576 | the primary test: 58 clips of the private calls, turns marked by ear |
| CallHome English | 140 | 20.3 | 33,446 | two-party telephone calls between family members, 8 kHz |
| CallHome Mandarin | 140 | 20.3 | 36,892 | the same |
| CallHome Japanese | 120 | 18.7 | 37,629 | the same |
| CallHome German | 120 | 18.4 | 27,906 | the same |
| CallHome Spanish | 124 | 19.2 | 24,488 | the same; 16 recordings of noise left out |
| AMI, single distant mic. | 16 | 9.1 | 7,493 | four-person meetings of 25 to 50 minutes |
| VoxConverse test | 232 | 43.5 | 19,479 | broadcasts with up to 21 speakers |
| simulated | 800 | 17.4 | 30,939 | 1 to 20 voices through telephone lines, 40 per count |
| simulated, clean twin | 800 | 17.4 | 30,939 | the same conversations without telephone lines |
| CallHome, test halves | 318 | 48.3 | 79,809 | the second round: half of each language’s recordings, by a hash of the name |
| simulated, second | 800 | 17.4 | 31,796 | the second round: the same recipe drawn again rendering |
| AMI, word-aligned | 16 | 9.1 | 17,441 | the same meetings against the forced alignment of their words |
| AISHELL-4 test | 20 | 12.7 | 10,541 | Mandarin meetings, the array’s first channel; held out |
| AliMeeting test | 20 | 10.8 | 25,045 | Mandarin meetings, far field, word-aligned; held out |
| MagicData-RAMC test | 43 | 20.6 | 23,012 | two-party Mandarin conversations recorded on phones; held out, except for DiariZen |

从所列规模可见，主要电话测试只有 58 段、0.4 h、576 个轮次，而 CallHome 5 种语言各约 18 至 20 h，会议与广播则达到数千到一万多个轮次。因此手工标注呼叫上的小差值受 58 段录音的区间约束，解读时结合区间；模拟集按每人数 40 段平衡，适合看容量上限，与真实电话的自然分布仍有差别。所有集均为单声道输入，8 kHz 源保持未修复状态。

#### 跨数据集结果中的电话领先、会议失配与后处理收益

主对比把已发布 MOSS、级联与端到端基线、本文各阶段以及同一数据上微调的 Nemotron-3-Diarization 放在边界容差 0 s 下逐列比较。所有系统用默认设置，人数保持未知；但 Nemotron-3-Diarization 已在 VoxConverse 的测试集和部分 CALLHOME 对话上训练过，所以它在这些列属于非严格留出。下面摘取与本文主线直接相关的行和全部评测列，其余基线见原文。

| SYSTEM | HAND-MARKED CALLS | CALLHOME ENG | ZHO | JPN | DEU | SPA | AMI SDM | VOXCONVERSE | SIMULATED |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pyannote community-1 | 25.29 | 19.38 | 20.37 | 29.12 | 20.58 | 27.01 | 19.91 | 11.14 | 57.36 |
| DiariZen (WavLM-large, pruned) | 11.38 | 12.74 | 13.86 | 21.01 | 15.42 | 21.54 | 13.98 | 9.19 | 51.19 |
| Nemotron-3-Diarization (NVIDIA) | 9.91 | 11.69 | 11.80 | 13.99 | 11.16 | 15.24 | 27.66 | 8.23 | 41.84 |
| MOSS-Transcribe-Diarize 0.9B, released | 17.35 | 19.38 | 16.15 | 26.38 | 22.81 | 25.68 | 27.99 | 15.67 | 47.56 |
| ours (large-v3) | 10.39 | 17.02 | 20.49 | 22.57 | 15.98 | 23.59 | 60.81 | 39.14 | 12.67 |
| ours (large-v3), + AMI/VoxConverse train | 10.59 | 16.11 | 16.51 | 21.23 | 15.13 | 21.97 | 29.72 | 20.20 | 12.89 |
| ours (large-v3), relabelled calls | 9.02 | 15.30 | 14.48 | 17.33 | 14.83 | 20.20 | 23.93 | 19.39 | 13.26 |
| ours (large-v3), merged, version 1 | 8.74 | 14.42 | 15.40 | 18.61 | 14.47 | 21.24 | 22.01 | 15.65 | 13.45 |
| ours (large-v3), merged, relabelled at half | 8.24 | 13.85 | 13.64 | 17.77 | 14.07 | 20.71 | 22.35 | 15.67 | 13.15 |
| Nemotron-3-Diarization, fine-tuned on our data | 8.38 | 12.74 | 14.03 | 17.54 | 14.06 | 21.01 | 13.05 | 9.16 | 27.34 |

在 58 段手工呼叫上，已发布 MOSS 为 17.35%，电话主模型为 10.39%，DiariZen 为 11.38%，Nemotron-3-Diarization 为 9.91%。主模型把漏报从 12.47% 压到 6.79%，混淆从 2.04% 降到 0.14%，代价是误报从 2.85% 升到 3.46%。与 DiariZen 的边界容差 0 s 差值区间为 −2.34 至 0.32 个百分点，跨过 0；换成 0.25 s 容差后主模型 4.17%、DiariZen 7.44%，差值区间 −4.67 至 −2.05 个百分点，优势来自轮次数和边界之外的匹配，不同容差下的显著性需分开看。

跨语言结果并不一致。主模型在 CallHome 英语为 17.02%，比 DiariZen 的 12.74% 高 4.28 个百分点；在 0.25 s 容差下只高 0.68 个百分点且区间含 0。原文把差距归为两点：CallHome 参考在短停顿处切分，而电话标签桥接小于 0.25 s 的停顿；第三人共享听筒时，主模型常只报 2 人。会议与广播更暴露训练源偏差，主模型在 AMI 达 60.81%，加入真实共享声道数据后 AMI 降到 29.72%。用小规模数据微调 Nemotron 后，AMI 为 13.05%，同时它在 VoxConverse 和 CallHome 上的部分既有优势让出；这些列对它的释放权重属于非严格留出。

#### 说话人数外推与电话线路线索

多人能力用每说话人数 40 段的留出模拟集检验；表内 DER 先把各人数桶内所有对话的参考语音合并后再算，按通话判断人数是否完全正确的列在本精简展示中未全列，原文报告了逐人数计数准确率。以下保留 1 至 20 人的七个 DER 分桶和主要系统；17 至 20 人已超出训练上限 16 人。

| SYSTEM | 1 | 2 | 3–4 | DER, % 5–8 | 9–12 | 13–16 | 17–20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DiariZen (WavLM-large, pruned) | 17.2 | 13.8 | 27.1 | 37.7 | 48.5 | 55.4 | 60.2 |
| Nemotron-3-Diarization (NVIDIA) | 13.6 | 11.4 | 20.8 | 26.2 | 36.4 | 46.7 | 51.6 |
| MOSS-Transcribe-Diarize 0.9B, released | 21.5 | 19.8 | 30.7 | 39.6 | 44.0 | 50.8 | 54.1 |
| ours (large-v3) | 1.7 | 3.9 | 5.9 | 7.7 | 10.9 | 13.6 | 16.3 |
| ours (large-v3), merged, version 1 | 2.0 | 4.7 | 6.5 | 8.8 | 12.1 | 14.3 | 16.7 |
| Nemotron-3-Diarization, fine-tuned on our data | 6.2 | 5.4 | 10.7 | 12.8 | 20.3 | 29.3 | 38.6 |

电话主模型在 1、2 人分桶分别为 1.7% 与 3.9%，13 至 16 人升至 13.6%，17 至 20 人外推到 16.3%；同表里 DiariZen 从 17.2%、13.8% 上升到 55.4%、60.2%，Nemotron 从 13.6%、11.4% 到 46.7%、51.6%。第一版合并模型各桶为 2.0%、4.7%、6.5%、8.8%、12.1%、14.3%、16.7%，均高于电话主模型的对应桶，说明共享声道与重标标签会牺牲一部分多人模拟优势。注意表中是分桶合并 DER，统计单位是参考语音总时长；人数完全正确率另按每通电话计，与这里的时长时间比例分开累算。

逐人数曲线比桶表更细：下图横轴从 1 到 20 名说话人，每个整数点 40 段留出模拟对话，纵轴为边界容差 0 s 的 DER，17 至 20 人带灰底标注超出训练范围。它同时画出电话主模型、已发布 MOSS、DiariZen、Nemotron、pyannote 和 VibeVoice，适合观察外推拐点。

![原论文 Figure 11：DER on the held-out simulated telephone conversations by the number of speakers, 40…](/audio-research-portal/images/papers/2612.38538/figure-9-67c6969adfa42c5c.png)

*论文图 9：模拟电话对话按说话人数绘制的 DER 曲线，17 至 20 人区带标注超出训练范围（原论文 Figure 11）。*

蓝线代表的电话主模型在 1 至 20 人的每个展示点都低于其余曲线，但到 17 人以后也停在约 16% 至 18%，扩展幅度趋缓；其他系统在 17 人以后多在 50% 以上。人数识别还显示主模型大致能跟到 12 人，随后向 16 人堆积，160 段 17 至 20 人对话中有 61 段恰好报成 16 人，正是训练上限留下的痕迹。灰底之外超出 16 人的训练样本，这个外推应理解为训练范围外测试。

电话线路本身也可能成为信息泄漏源。800 段留出模拟对话按同一计划生成两版：每个干净语音各经一条独立电话线，以及完全不加线路；真实呼叫轨道在两版中保持原样。下图用青绿点表示无线路的干净版，橙色点表示独立线路版，灰线连接同一系统两版差异，纵轴按系统排列。

![原论文 Figure 13：The simulated test conversations with and without telephone lines: each system’s DER on both…](/audio-research-portal/images/papers/2612.38538/figure-11-91a35daee915b937.png)

*论文图 11：800 段模拟对话在无电话线与各有独立电话线路时的 DER 点对比较（原论文 Figure 13）。*

所有公开基线都因电话线路变差，已发布 MOSS 从约 38% 升到 47.56%，DiariZen 从约 44% 升到 51.19%，Nemotron 从约 39% 升到 41.84%。电话主模型反而由 13.68% 降到 12.67%，因为各线路的频带、编码和噪声不同，模型能借线路特征分人；但第一版合并模型在电话版比干净版差 0.77 个百分点。该线索在 2 人各占一线路时有利，却会在多人共听筒时误导，因此电话版变好应结合线路线索解释，与声纹识别能力区分。

### 蒸馏、模拟数据、标签重制与模型合并各自付出什么

#### 蒸馏与数据来源、训练预算的隔离

编码器替换先用不接触分离标签的蒸馏检验：同一个已发布语言模型读取不同蒸馏步数的音频词元，在 58 段手工呼叫上解码。下图横轴为蒸馏步数 1,000 至 6,000，纵轴为边界容差 0 s 的 DER，橙色虚线表示已发布模型，蓝线是逐步检查点。

![原论文 Figure 6：DER on the 58 hand-marked calls of the released language model reading each distilled…](/audio-research-portal/images/papers/2612.38538/figure-4-478f55515723aaf4.png)

*论文图 4：蒸馏步数与电话 DER：1,000 步高于释放模型，3,000 步降至 14.72%（原论文 Figure 6）。*

蓝线在 1,000 步为 18.22%，高于已发布模型，到 2,000 步附近已低于虚线，3,000 步为 14.72%，之后的点大致在 14.5% 至 15.1% 之间波动，最低点在 5,000 步附近。原文说明最初步只训练适配器，此时监督只来自音频词元，改善归因于学生学会了从电话音频交付已发布语言模型认识的词元；后续端到端成绩与蒸馏贡献需分开衡量。

接下来在只用主训练 10% 音频的低预算下每次只改一个因素，除编码器臂外均从同一蒸馏起点出发，指标为边界容差 0 s 的 DER；星号表示与参考臂的配对自助抽样差值区间不含 0。参考臂是宽编码器、已蒸馏、三类数据齐全，下面完整列出各臂。

| ARM | HAND-MARKED | CALLHOME ENG | CALLHOME ZHO | SIMULATED | 3+ SPK. |
| --- | --- | --- | --- | --- | --- |
| reference: large-v3, distilled, all three sources | 9.73 | 15.52 | 21.09 | 17.30 | 15.68 |
| Whisper-Medium encoder (the released model’s) | 9.99 | 14.89 | 20.36 | 14.94∗ | 13.60 |
| large-v3, new adaptor without distillation | 10.06 | 18.37∗ | 22.37∗ | 22.48∗ | 20.25 |
| no simulated conversations | 9.02∗ | 18.70∗ | 22.68∗ | 64.10∗ | 60.13 |
| real calls only | 9.84 | 20.26∗ | 23.20∗ | 64.87∗ | 61.09 |

去掉蒸馏而保留更宽编码器和新适配器，使手工呼叫从 9.73% 升到 10.06%，CallHome 英语、普通话和模拟集都显著变差，说明词元对齐需依赖蒸馏而不仅是编码器宽度。去掉模拟多人通话后，短手工双人呼叫反而从 9.73% 降到 9.02% 且区间排除 0，但 CallHome 英语升到 18.70%、模拟集升到 64.10%；模型只会数到 2 人，短双人集因此掩盖了代价。仅用真实呼叫也把模拟集推到 64.87%。Whisper-Medium 臂在手工呼叫和 CallHome 上表现相当，模拟集反而 14.94% 显著好于参考 17.30%，所以在十分之一预算下大编码器各集表现分化。

参数与训练时长也各有限制。原文报告给语言模型加 LoRA 在真实呼叫上从不更差；冻结编码器会让模拟对话差 4.60 至 5.61 个百分点；把语言模型从 Qwen3-0.6B 换成 1.7B 后，手工呼叫持平而 CallHome 差 9.0 至 14.5 个百分点，每步耗时由 1.71 s 增至 2.04 s，训练初损约为原来的 1.9 倍。延长主训练同样有代价：手工呼叫从 2,500 步起基本平台，CallHome 英语却由 15.03% 恶化到 17.02%，换来的主要是模拟对话误差下降。这里的结论是：在既有标签和预算下，数据质量比这些容量增量贡献更大，容量仍有用但边际收益较低。

#### 标签重制、权重平均与输出投票的边界

声道标签本身也可按对 58 段手标的误差来择优。下图横轴为边界容差 0 s 的 DER，蓝、橙、紫分别堆叠漏报、误报和说话人混淆，纵轴比较能量检测、词对齐、Silero、交集以及后来的重标与投票；每条右侧标总量，范围 0 至 16%。

![原论文 Figure 2：Each label source against the 58 hand-marked clips: missed speech, false alarm and speaker…](/audio-research-portal/images/papers/2612.38538/figure-1-3c6fe22abdd80ad2.png)

*论文图 1：各声道标签来源在 58 段手工标注片段上的漏检、误报和说话人混淆堆叠（原论文 Figure 2）。*

单用能量检测总量 15.44%，其中误报 12.68%；对齐转写词把误报降到 1.93%，却漏掉短应答，总漏报 12.97%、总量 14.99%。能量与 Silero 取交集并用阈值 \(p\ge 0.3\) 后是 11.36%，把 Silero 起点前移 80 ms 得 9.59%。后来用 Nemotron 重标降到 8.51%，本模型逐声道 8.85%，而能量检测且 Silero、Nemotron、本模型中同意数 \(\ge 2\) 的投票得 7.93%；所有行的说话人混淆都接近 0，因为每一路本来就只有一方。相邻不等的堆叠长度和总值均来自同 58 段，且阈值是在这些片段上选的，存在选择性偏差。

重标实验同时换了标签和共享声道池，原文的另一个架构对照只隔离标签；共享声道池单独隔离的实验尚缺，这一点限制归因。模型权重方面，所有 large-v3 检查点都从同一蒸馏起点出发，所以可做权重空间的均匀平均；TIES 合并在每个集上都比其组成模型差，向蒸馏起点回拉也会损失。均匀平均与后文第二轮沿同一训练轨迹的平均不同：前者合并分开训练的检查点，后者共享起点和大多数数据，可交换信息较少。把多个系统的输出按时间投票则是解码后融合，需要多倍解码；它还会在马来西亚会议上变差，且原文也未包含检索阶段。

#### 少量标注、大量伪标注与绘制方差

在马来西亚会议方向，原文比较伪标注与内部标注的边际收益；这里先看同一版本混合、同占 5% 音频的 20、40、80 段标注片段怎样改变 40 段开发会议，指标为边界容差 0 s 的 DER、漏报、误报、混淆，以及与无片段版本 3 的差值 95% 区间。每一点只有一次片段抽样。

| CLIPS | DER | MISSED | FALSE ALARM | CONFUSION | MINUS V3 |
| --- | --- | --- | --- | --- | --- |
| 0 (version 3) | 20.97 | 7.12 | 9.04 | 4.80 |  |
| 20 | 20.25 | 7.55 | 7.82 | 4.88 | −0.72 (−1.93 to 0.50) |
| 40 | 19.54 | 7.72 | 7.43 | 4.40 | −1.42 (−2.50 to −0.55) |
| 80 | 18.83 | 7.43 | 7.73 | 3.67 | −2.14 (−4.30 to −0.49) |

无片段为 20.97%，加入 20、40、80 段后分别降到 20.25%、19.54%、18.83%；相对无片段的差值为 −0.72、−1.42、−2.14 个百分点，其中 20 段区间跨 0，40 与 80 段的区间不含 0。若只比较 40 到 80 段，差值为 −0.72 且区间 −2.54 至 0.39，最后翻倍本身不显著。误报在前 40 段已从 9.04% 降到 7.43%，最后 40 段主要降混淆；这与后文“少而准的标注优于数百小时伪标签” 一致，但开发集与训练片段都由同一音频模型标注，可能共享边界偏差。

### 第二轮改造、长录音检查与基准约定如何改变结论

#### 第二轮投票标签、CallHome 半集与适用边界

第二轮把能量检测与三项声道检测器中至少两项一致的投票标签扩到 48,084 通呼叫，切成 621,431 个不超过 30 s 的片段，保留 1,986 h 语音，比原标签的 1,936 h 更多；重叠语音占比由 4.03% 升至 4.60%，模拟对话按新标签重新渲染。只用投票标签继续训练 4,000 步后，手工呼叫为 8.09%，相对起点的配对区间为 −1.06 至 −0.22 个百分点，漏报由 5.25% 降到 4.46%；只用投票标签的模型在 CallHome 测试半集也改善 0.2 至 1.7 个百分点。随后系统又用该语料按文件名哈希分出的另一半作适配，因此最终模型在 CallHome 上属于听过同语料其他录音的域内评估。

用于适配的另一半含 326 段、48.7 h，测试半集保留 318 段、48.3 h。加入适配的模型从已发布平均模型以半学习率继续，分 3 段各 4,000 步热重启。首 4,000 步使各语言 CallHome 降 1.9 至 3.5 个百分点，后两段继续改善多数语言；最后 4,000 步中德语由 11.67% 升至 11.93%，显示步数收益存在波动。最终 12,000 步模型的手工呼叫为 8.29%，CallHome 比释放前低 2.7 至 4.7 个百分点。换第二个随机种子后，电话集差异至多 0.41 个百分点；把“遇到停顿是否新开段” 写进提示，输出变化至多 0.61 个百分点，显示分段约定主要来自音频分布。

同一第二轮模型在广播上的误差升高：带回退时 VoxConverse 从 15.65% 升到 19.04%；强制一次解码时为 20.96%，其中 3 段长解码出问题，1 段撞预算、2 段为空。全程使用窗口得到 16.78%，仍高于旧版 15.55%。因此该模型强化了电话场景，在会议与广播上的适用性让位于专用版本。另测 6 个平均组合，每个至多在一种 CallHome 语言上优于 12,000 步模型；原因是这些运行共享起点和大部分数据，误差相关性较高。

#### 长录音、说话人复查与两套会议基准

第三轮针对超过 10 分钟录音中的说话人往返。训练窗口原先限于 10 分钟以内时，20 分钟后再次出现的说话人容易被归到错误身份。将共享声道池切成 10 至 40 分钟、启用梯度检查点，并加入慢放、快放与普通话会议后，平均得到版本 3；一次通过时 AMI 18.88%、VoxConverse 15.09%。随后加入后处理式说话人复查，对每位说话人独白中 1.5 至 3 s 的片段取 WeSpeaker ResNet34 嵌入，依次做拆分、迁移、合并：被拆出的两方各需至少 10 s，拆分所取余弦距离为 0.6，迁移余量为 0.1，合并条件为余弦距离小于 0.3 且两者几乎不同时说话。阈值在开发集上选择，VoxConverse 按文件名哈希互评两半得到同一组设置。

复查把 VoxConverse 从 15.09% 降到 8.70%，说话人混淆由 8.69% 降到 2.30%；AMI 从 18.88% 降到 15.61%，其混淆与 DiariZen 接近，漏报高于对方。两步互相依赖：单独合并得到 14.01%，单独拆分得到 10.92%，且 AMI 升到 19.89%；两者合用后分别为 8.94% 和 15.95%，迁移补足余下部分。完整长呼叫还暴露过度合并：在 150 段开发完整呼叫上总误差由 2.73% 升到 4.30%，其中 2 段把双方并成一人；加入“最后剩 2 位说话人时停止合并” 的保护后降到 2.87%，测试集结果保持。

AMI 的两套参考会翻转排名：按语料自带分段，DiariZen 13.98%、已发布 Nemotron 27.66%；按词强制对齐，前者 33.49%、后者 11.56%。原因是分段参考穿过说话人停顿，而词对齐把停顿算作静音；DiariZen 与本文若干模型都倾向标记长轮次，在词对齐下产生大量误报。把共享声道训练池改建为词对齐版本，并对缺少词时间戳的语料按 Silero 截到语音，AMI 词参考中无人声的标注时长由 14.8% 降到 5.1%；这项改造会在分段参考和广播上带来反向变化。

用词对齐池再微调 Nemotron-3-Diarization，可将手工呼叫降到 8.23%，CallHome 五语均改善；词对齐会议上的结果表现为取舍。与释放权重按 0.7 对 0.3 混合后为 7.93%，手工呼叫更好，同时模拟集、AMI 分段及 MagicData-RAMC 结果变差。3 个公开测试保持留出，均为普通话：AliMeeting 词对齐、AISHELL-4 分段和 MagicData-RAMC 电话转录。已发布 Nemotron 在会议仍领先；RAMC 上 DiariZen 因训练过该集得到 11.00%，该数字属于域内结果，应与留出结果分开看。把输出重写为 RAMC“单人、无重叠、跨停顿” 的转录约定后，合并模型由 16.88% 降到 12.02%。这一步用于测量约定的变换；真实抢话会被删除，因此属于分析性重写。

#### 马来西亚会议与发布版本选择

第五轮加入马来西亚播客和讲座：556 h 伪标签取 90 s 窗内本文微调与 DiariZen 人数相同且差异小于 10%；另有 80 段、4 h 由音频模型内部标注。4 h 内部标注在马来西亚会议测试上把误差从 25.89% 降到 23.90%，优于伪标签方案的 25.25%；这组测试数字与前面的开发集曲线分别来自不同评估，后者用于控制片段数的消融。增益主要来自误报从 10.65% 降到 7.31%，漏报由 7.57% 升到 9.22%。训练片段与测试会议都由同一音频模型标注，标注器偏好可能贡献一部分；用人工重标测试会议，可分离模型收益与标注器一致性。

最终发布的 5 个模型分属 2 个模型族：Whisper-Large-V3 族有 4 个已发布模型——默认的 Whisper-Large-V3-Merged（其版本 3 是第三轮默认模型，版本 2 是听过一半 CallHome 的第二轮模型，版本 1 是 5 路平均）、通用模型 Whisper-Large-V3、纯电话主模型 Whisper-Large-V3-Telephone-Only，以及仍会转写的 Whisper-Large-V3-Distilled；Nemotron 微调族有 1 个已发布模型（Nemotron-3-Diarization 本文微调），其版本 4 面向马来西亚会议、版本 3 在广播上更好，版本 2 与版本 1 是同一模型的其他检查点。MOSS 格式统一带 diarize.py，Nemotron 微调另带 diarize_nemo.py，可用 --refine 开启说话人复查。部署时可依场景选择：电话稳健与 CallHome 选第二轮 Whisper 模型；广播可用 Whisper-Large-V3-Merged 的版本 1（Nemotron 微调族内版本 3 的广播表现更好）；马来西亚会议看 Nemotron 版本 4。各场景分别看对应指标。

### 泄漏风险、公开状态与尚不能外推的部署条件

#### 小样本、选择偏差与不完全隔离

最直接的边界是私人手工测试只有 58 段、0.4 h、576 个轮次，而且不能公开。它足以在 0.25 s 容差下拉开部分系统，却不足以稳定分辨 1 个百分点左右的差异；边界容差 0 s 下主模型与 DiariZen 的区间跨 0。Silero 的检测阈值、重标检测器和若干方案都在这些片段上选过，带有模型选择乐观偏差。第二轮在 CallHome 半集上训练后更不是零样本，只能在另一半测试；手工呼叫的重复数字也必须在统一区间下读。

外部对照也有训练污染：Nemotron-3-Diarization 训练过 VoxConverse 测试集与部分 CALLHOME，eDIAR 及所有从其权重出发的微调继承这一背景，所以它们在 Vox 或 CallHome 的数字不全是留出。重标运行同时改标签与共享声道池，只有 Nemotron 的对照把标签单独分开，共享池本身从未被独立隔离。多数实验只有 1 个随机种子，第二个随机种子在电话集上的最大差异 0.41 个百分点，不能保证更小差异来自方法。

还有多个负结果需要保留：更大语言模型、延长训练、TIES 权重合并、输出投票、把轮次裁到 Silero 语音、让会议占比增到 46% 都没带来普遍改善；第二轮电话模型还让 VoxConverse 退步，长录音检查在完整呼叫上若不设保护会把双方并成一人。原文对会议中漏报的根因没有消除：即使在其训练过的 AMI 会议上仍漏掉 8.29% 语音，更多同类会议没有再降低。

#### 容量、参考约定与真实部署尚未覆盖什么

多人实验来自自造模拟器，训练最多 16 人、窗口最长 40 分钟，因此 17 至 20 人及更长录音都是外推；模拟器也没有真实通话中深埋的短应声和长静默。会议和电话的结果依赖参考约定：AMI 两套参考可翻转排名，CallHome 停顿切分与频道标签不同，RAMC 转录约定更会把重叠归零；因此跨基准平均不能代替对约定分别报告。三个完全公开留出测试都是普通话，马来西亚会议测试只有马来语和英语且由与训练片段相同的音频模型标注，没有人耳参考。

部署代价也尚未测清。推理是整段贪心解码，并非因果流式，也没有缓存、前瞻窗、RTF、首次输出时间、吞吐或显存数字；长录音依赖 10 分钟窗、重叠关联和回退，实时服务是否可行不能从离线误差推出。输入端的 8 kHz 上采样不修复频带丢失，线路噪声和包损也已固化在训练模拟里；说话人编号只是匿名顺序，不是跨通话身份。隐私方面，私有呼叫中心数据不公开，模型是否满足具体合规或人工审核要求，原文没有给出。

#### 代码、权重、数据三层公开状态

复现材料要分开看三层。论文写明以 Apache License 2.0 发布五个模型，并给推理脚本 diarize.py、diarize_nemo.py 和复查选项；训练代码是否公开、训练数据清洗脚本是否完整，原文没有说明。私人呼叫中心数据明确不发布，手工标注 58 段也不能发布，因此电话主结果不能原样复现；公开 CallHome、AMI、Vox 等可作替代，但它们与目标域、参考约定不同。GPU 型号和数量也未披露，只知训练在 Scicom 算力上完成。所给材料没有正式附录，补充参数散在第十六至第十八节；论文提到的 Hugging Face 位置只是发布声明，不能仅凭该提及确认作者资源当前可用。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入统一为单声道 16 kHz；原始呼叫为 8 kHz MP3、约 3.4 kHz 频带，仅上采样、不修复。编码器每 80 ms 产生一个音频词元；无词模型输出预算 24 词元/s，带词模型 60 词元/s。电话模拟线路含带限、GSM 或 µ-law、MP3 16 至 40 kbit/s、线噪与丢包，编解码后对齐回原输入；原文未披露 RTF、TTFA 或流式缓存。
- **训练与评测数据**：私人呼叫中心 55,671 段立体声录音、2,414 h、19 名坐席 11 个月，8 kHz MP3；两名坐席及 1,077 段、60 h 留出；手工主测试 58 段、0.4 h、576 轮。模拟训练 30,000 段、682 h、25,083 名说话人，另有合成两方 87,208 窗、666 h；共享声道先 99 h，后扩到 201 h；第二轮加 CallHome 训练半集 326 段、48.7 h；长录音和马来西亚播客 556 h 伪标签加 4 h 内部标注。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量与训练总耗时，只说明训练在 Scicom 算力上完成。主模型训练 15,000 步；后续第二轮为 4,000 与 12,000 步，长录音追加 4,000 步，Nemotron 微调为 4,000 或 6,000 步；这些是优化步数，不是硬件配置。
- **核心超参数与配置**：主训练用 AdamW、15,000 步；学习率语言模型 0.00002、编码器 0.00001、适配器 0.0001；真实呼叫、模拟通话、合成两方通话按小时为 0.45、0.35、0.20；窗口最长 600 s。蒸馏适配器输入宽 5,120；最终配方编码器全量更新、语言模型加秩 32 的 LoRA、适配器全量更新，使用 40% 音频预算；总参数由 909M 增至 1,239M。原文未披露批大小具体值与权重衰减。
- **推理速度与部署开销**：主模型约 1,239M 参数，也发布原 909M 等版本；用 vLLM 对整段录音一次贪心解码，词元预算 24 词元/s，兼写词时为 60。超过 10 分钟切窗，窗间重叠 1 分钟，按时间重叠与 WeSpeaker 嵌入关联，失败时回退窗口。原文未披露 RTF、TTFA、吞吐、缓存或显存，不能据离线 DER 估算实时成本。
- **开源产物与协议状态**：论文写明以 Apache License 2.0 发布五个模型，并随 MOSS 格式模型提供 diarize.py、随 Nemotron 微调提供 diarize_nemo.py 及 --refine 复查选项；私人呼叫中心数据与 58 段手工标注不公开，训练代码是否公开未说明。相关 Hugging Face 链接只表明论文提及该位置，不能据此确认作者资源当前可用。
- **附录与补充材料要点**：所给材料未见附录；正文第十六节给出能量与 Silero 检测参数，第十七节逐项列出模拟器与线路参数，第十八节给出蒸馏余弦、电话与干净模拟对照、长窗解码、1.7B 语言模型及裁剪实验等补充结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.38538v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 58 段手标电话上，主模型 DER@0 为 10.39%，优于原发布 MOSS 的 17.35% 和 DiariZen 的 11.38%，漏检降至 6.79%，分段 F1 升至 87.5%。

- 核心优势：800 段 1 至 20 人模拟留出集上，投票标签模型达到 13.90% 并低于所列基线；合并模型 v3 在手标电话上同时取得 8.25% 的 DER@0 和 3.36% 的 DER@0.25。

- 核心优势：同一批重标数据把帧级 Nemotron-3-Diarization 从 9.91% 降至 8.38%，并配以共享声道、AMI/VoxConverse、模型平均及后处理对照，显示部分数据收益可跨架构转移。

- 主要短板：主模型 10.39% 仍高于原发布 Nemotron 的 9.91%，在 CallHome、AMI 和 VoxConverse 等共享声道场景落后 DiariZen，且 3 人以上人数完全正确率仅 11.3%，并非全面领先。

- 主要短板：主测试仅 58 段约 0.4 小时并兼作开发与最终测试；重标又与共享声道池扩容同时发生，多数实验为单种子，CallHome 半集训练也不属于零样本，独立归因受限。

- 主要短板：未报告推理时延、吞吐、显存、RTF、流式输入或 GPU 硬件实测，长窗口回退与说话人嵌入检查的额外计算成本无法量化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
