---
title: "Adapting Speech Foundation Models for Target-Speaker ASR via Prefix-Based Enrollment-Mixture Attention"
date: 2026-12-14
draft: false
tags: [目标说话人提取, 语音识别, 注意力机制, 语音, 大语言模型]
categories: [论文速递]
description: "用前缀拼接复用预训练自注意力做目标说话人编码，比较四种语音基础模型，解释冻结表征不足与解冻适配的关键证据和代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17066"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "注册语音作前缀的目标说话人识别转写如何复用语音基础模型"
paper_digest_original_title: "Adapting Speech Foundation Models for Target-Speaker ASR via Prefix-Based Enrollment-Mixture Attention"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17066v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17066v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17066v1.pdf"
paper_digest_version_manifest_sha256: "e33e50453c7937982af9ed9e85f417d1fb27b76afecb6e22e369868a465a5dee"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "用前缀拼接复用预训练自注意力做目标说话人编码，比较四种语音基础模型，解释冻结表征不足与解冻适配的关键证据和代价。"
paper_digest_reader_sections: [{"heading":"鸡尾酒会中按注册语音锁定目标说话人为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"注册语音作前缀拼接与混合语音联合编码的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"前缀复用与跨注意力对照的参数量与计算代价","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段冻结训练与静态探测和动态对齐的对照设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成混合集上的选错率与冻结表征探测的限度","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"注意力路径遮蔽与真实会议扩展的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署前提与复现要点","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China"],"name":"Yushi Wang"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China"],"name":"Xiaobin Rong"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China"],"name":"Zeyan Song"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China"],"name":"Jun Gao"},{"affiliations":["Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China","NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China"],"name":"Jing Lu"}]
paper_digest_abstract_sha256: "45dace378b1c3d9e1787d76c8c933dac59bbae587ee446cf49ab89f27066d88f"
paper_digest_sidecars: {"citation.bib":{"sha256":"ea42444ea3fec4ff1cea546cf7bbe55a41b0526dab689fa49a89d1bf19aa5235","url":"/audio-research-portal/client/papers/2026-12-14/2612-17066/citation.bib"},"citation.json":{"sha256":"7ec87dcb639c6b4e0abc459befea26ff615dc76fd315c15f8ac590aba24f1efe","url":"/audio-research-portal/client/papers/2026-12-14/2612-17066/citation.json"},"citation.ris":{"sha256":"4f553cee18f9cf2230d82ad1bb75ef6df56e9316fa48fcec9b6cf4abc77975d6","url":"/audio-research-portal/client/papers/2026-12-14/2612-17066/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"61af7b454acff958f0b3544357a0ac569936aa2acd28ac82d9af08ab4a7f809c","url":"/audio-research-portal/client/papers/2026-12-14/2612-17066/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ea6caa18e9a96be6f668ff7416abcc51ce7ad6d4c7c3ac6144cc162a12346c53"
paper_digest_api_reader_plan_sha256: "0ab86a65031fdd94b6bb528e5e143a116aaf1f08fefe391fcea0ac03c08e4eb0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1d0b8b0fe87e78d566f85fcd330f0fc169953251c333bb1099f00b549c8e7672"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3f5c963f7a0c5f5730831136eda1774cffe4bfb5935e362bc859636113406ebb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ef9caba4fe4db47af3f75d7e8e247f61fb6d1e10ac54ddd1b3d9f4eac5b18aab"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cad952b679dbe7acb313e829fc4ca70fc65abffef35aa7854a4ae8cf96b8141d"
paper_digest_api_reader_resource_count: 10
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 注册语音作前缀的目标说话人识别转写如何复用语音基础模型

> 英文题目：*[Adapting Speech Foundation Models for Target-Speaker ASR via Prefix-Based Enrollment-Mixture Attention](https://arxiv.org/abs/2612.17066v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)；[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 8.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Yushi Wang：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China
- Xiaobin Rong：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China
- Zeyan Song：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China
- Jun Gao：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China
- Jing Lu：Key Laboratory of Modern Acoustics, Nanjing University, Nanjing 210093, China；NJU-Horizon Intelligent Audio Lab, Horizon Robotics, Beijing 100190, China

## 📌 核心摘要

**问题与瓶颈：** 目标说话人自动语音识别用于从多人混合声中只转写指定说话人，输入为混合语音与一段注册语音，输出为目标说话人文本。困难在于同时完成重叠语音的内容识别、注册音频中的身份线索提取，以及说话人与内容的绑定。主流路线多在文本监督的 Whisper 编码器上叠加复杂条件模块，但文本监督侧重预测文本词元，可能鼓励说话人无关表示，与需要显式说话人建模的目标说话人任务存在失配，论文提出哪种预训练语音基础模型更适合该任务这一被忽视的问题。

**核心思路与方法架构：** 与最接近的下游条件基线相比，实质增量是把条件位置从编码器之后移到编码器之内，并复用原有自注意力而不新增说话人编码器与交叉注意力。沿一条样本看，4 s 注册语音与混合语音先经共享卷积前端得到帧表示，HuBERT、WavLM 与 Whisper 编码器为 50 Hz，AuT 编码器为 12.5 Hz，再按时间拼接为 1 路长序列送入 L 个预训练 Transformer 块。块内共享的 Q、K、V 投影产生注册-注册、混合-混合的序列内注意力与注册-混合、混合-注册的序列间注意力，行 softmax 联合覆盖全部注册与混合键位置。编码器只保留混合位置的最终表示，经每 4 帧堆叠的投影器送入冻结的大语言模型解码器生成文本，注册位置表示被丢弃。训练分两阶段，先冻结编码器与解码器只训练投影器做干净单说话人对齐，再冻结投影器与解码器只更新编码器做目标说话人适配，推理时同样丢弃注册位置。

**关键实验与核心代价：** 在 LibriMix 与 LibriSpeechMix 共 6 个子集的汇总 Overall 列上，FAME-WavLM (PEMA) 的 WER 为 4.64%，低于 Xiaomi-CocktailASR-1 w/o CoT 的 8.17%。同一汇总上其 SER 为 0.45%，低于同一对照的 1.35%，Overall 聚合权重原文未说明。干净单说话人 LibriSpeech test-clean 上 WavLM 的 WER 为 1.86%，Whisper 编码器的 WER 为 1.99%，原文报告两者相差 0.13 个百分点，而两者 PEMA 适配后的 Overall WER 相差 2.07 个百分点，说明单说话人识别差距不能解释目标说话人差距。主导消融显示推理时遮蔽混合查询注册的 M-E 路径后 Overall WER 从 4.64% 变为 80.22%，SER 从 0.45% 变为 60.03%。遮蔽注册查询混合的 E-M 路径后 Overall WER 从 4.64% 变为 13.81%，SER 从 0.45% 变为 6.39%。代价上 PEMA 不新增参数但因自注意力作用于拼接长序列，10 s 混合加 4 s 注册的前向 GFLOPs 高于原编码器，WavLM 从 384.1 变为 550.9，AuT 从 125.1 变为 175.8。评测只用 WER 与 SER，未做人工主观听测。

**适用边界与深读导览：** 结论成立前提是 LibriSpeech 派生的英语合成混合、固定 4 s 注册语音与冻结 Qwen3-ASR-1.7B 解码器，真实会议需在 AMI-SDM 与 NOTSOFAR-1 上用 70% 真实分段加 30% 仿真混合微调并依赖外部日志 pipeline，未覆盖无日志长录音直接处理与非英语场景，论文未提供音频试听页。深读应重点核查冻结表示可及性与适配后建模能力为何分离，以及 M-E 关键路径与 E-M 改进路径的不对称分工在不同说话人数与噪声下的稳定性。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/facebook/hubert-large-ll60k> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/microsoft/wavlm-large> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/JorisCos/LibriMix> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/NaoyukiKanda/LibriSpeechMix> — 链接可访问（HTTP 200）

- 论文所列链接：<https://groups.inf.ed.ac.uk/ami/corpus/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/microsoft/NOTSOFAR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Ease3/Xiaomi-CocktailASR-1> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/BUT-FIT/SE-DiCoW> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pengchengguo/espnet/tree/tswhisper> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 鸡尾酒会中按注册语音锁定目标说话人为何困难

#### 任务来源与输入输出

目标说话人语音识别要求系统在多人混合中只转写指定说话人，输入是包含目标与干扰的混合语音 \(M\) 加一段目标说话人的注册语音 \(E\)，输出是目标说话人对应的文本 \(\hat{Y}\)。日常会议与多人交谈中说话人轮替频繁，重叠发言与背景噪声常常同时出现，常规单说话人识别容易把干扰词写入结果，因而需要先选对人再认对词。把每位参与者轮流作为目标分别转写再合并，还可通向多人会谈的完整记录，这是该任务在会议场景中的实际意义。

与单说话人转写只认语言内容不同，该任务还要解开同时发声的重叠声学细节，从注册语音中捕捉说话人身份线索，再把身份与混合语音中的内容对应起来。若身份与内容绑定出错，即使声学识别正确也会归属到错误说话人。若重叠段落分离不清，目标与干扰的字词会相互渗入，因此评价时既要看词是否认对，也要看句是否归属到正确说话人。文本监督更偏向抽取与说话人无关的语言表征，而此处必须同时保留声学细节与身份信息，难度明显更高。

#### 主干差异与统一比较

已有做法大致可分四类，一是在冻结语音基础模型特征之后加下游融合模块做选择，二是在编码器内部注入注册信息，三是从零开始在多说话人语料上做专用预训练，四是把选择压力交给语言模型解码器。第一类保留原始表征但适配不足，第二类若附加结构复杂容易掩盖主干本身是否合适，第三类难以复用现成大规模预训练，第四类让语言模型同时承担声学选择与文本生成，声学端的不足容易被掩盖。区分表征是否可用与建模能力是否可适配，是本文比较的出发点。

本文比较的 4 种主干分属两种预训练范式，胡伯特与 WavLM 从语音信号自监督学习掩蔽预测与去噪，其中 WavLM 在预训练中引入干扰语音并预测原始语音的伪标签，文本监督的 Whisper 编码器与音频变换器编码器则从大规模语音到文本任务学习。文本监督更鼓励与说话人无关的语言表征，而目标任务还需要从重叠细节中恢复说话人信息与内容绑定，因此单说话人识别好的模型未必直接适合多人混合。预训练是否见过重叠与干扰，成为选型时需要考察的关键差异。

为在同一受控框架下回答主干选择问题，作者提出 FAME 框架，其核心是把注册帧拼接到混合帧之前，复用原有自注意力层实现注册与混合的双向交互，不新增专用交互参数。两路输入先经共享卷积前端与位置编码，再沿时间维拼接送入多层变换器模块，编码器保留混合位置输出目标条件表征，注册位置输出则舍去。适配后的编码器输出目标条件表征，再经投影器送入冻结语言模型解码器转写，使目标选择完全发生在语音编码器内部，解码器只负责稳健的文本生成。

为补充词错误率，本文引入基于文本的说话人错误率 \(SER\)。对第 \(i\) 个样本，记模型输出对目标参考的词错误率为 \(w^{tgt}_{i}\)，对第 \(k\) 个干扰说话人参考的词错误率为 \(w^{int}_{i,k}\)，仅当 \(w^{tgt}_{i} < \min_{k} w^{int}_{i,k}\) 才判选对人，否则计为选错，相等时按选错处理。该口径单位为 %，对象是整句样本，可区分认错词与选错人（教学例子：若目标词错误率更低则判对，若相等或更高则判错）。该指标与词错误率同向变化时指向声学难度，同时升高则多为重叠与噪声所致，背离时则提示选对人但认错词。

### 注册语音作前缀拼接与混合语音联合编码的完整流程

下面先看整体结构，左侧两路分别输入注册语音与混合语音，中间共享卷积编码器与位置编码，右侧为复用预训练自注意力的变换器块与注意力分块示意，理解拼接位置与丢弃位置是关键。

![原论文 Figure 1：Overview of FAME with PEMA for enrollment-conditioned TS-ASR, illustrated using WavLM; other SFMs…](/audio-research-portal/images/papers/2612.17066/figure-1-a822514fee083394.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 1）

*论文图 1：注册语音与混合语音拼接联合编码流程，自注意力块复用与段内段间注意力示意（原论文 Figure 1）。*

该示意中蓝色为注册表征，黄色为混合表征，问询键值来自同一投影，输出经逐元素相加与矩阵乘法完成。左部将两段表征沿时间拼接后送入 \(L\) 层变换器，右部把注意力权重按查询键顺序分为注册自注意力、混合自注意力与 2 个方向的段间注意力，最终只保留混合位置作为目标条件表征送往投影器。

以 1 秒音频信号为例更易跟随张量流，胡伯特与 WavLM 对归一化波形做卷积下采样，帧率约为 50 Hz，1 秒对应约 50 帧，维度记为 \(d\)。音频变换器先把 100 Hz 滤波器组特征经卷积降采样至 12.5 Hz，1 秒对应约 12 至 13 帧。原文固定注册时长为 4 s，混合示例为 10 s，则前者对应约 200 帧，后者对应约 500 帧，拼接后约为 700 帧，音频变换器对应约 50 帧加 125 帧。原文未披露 \(d\) 与语言模型嵌入维度的具体数值。

拼接序列记为 \(Z^{(0)}\)，长度为 \(T_{E}+T_{M}\)，逐层经变换器块得到 \(Z^{(\ell)}\)，每层输出仍可切分为注册段与混合段。末层只取混合段作为 \(H_{tgt}\)，注册段丢弃，投影器对每一帧做层归一化后每 4 帧拼接，再经两层感知机映射为 \(U\)，长度约为 \(T_{M}/4\)。冻结的大语言模型把 \(U\) 替代占位符后按提示词自回归生成文本，训练梯度经冻结模块回传，只更新语音编码器。

### 前缀复用与跨注意力对照的参数量与计算代价

下表比较同一 WavLM 主干在原始形态、前缀复用形态与跨注意力形态下的名义参数量与前向浮点运算，条件为 10 s 混合加 4 s 注册，有助于理解新增模块与变长序列各自的代价。

| Variant SFM | Params. (M) | GFLOPs |
| --- | --- | --- |
| WavLM | 315.5 | 384.1 |
| WavLM | 315.5 | 550.9 |
| WavLM | 449.8 | 575.8 |

表中 WavLM 原始编码器为 315.5 M 参数与 384.1 GFLOPs，前缀复用保持 315.5 M 参数不变而计算量升至 550.9 GFLOPs，跨注意力增至 449.8 M 参数与 575.8 GFLOPs。参数不变是因为复用了预训练自注意力投影与前馈网络，计算量上升是因为自注意力要在拼接后的更长序列上运算。音频变换器因帧率更低，原文报告的计算量明显更小。

前缀注意力的核心是双向段间交互，混合查询检索注册键值构成混合到注册方向，直接把目标线索写入混合表征，注册查询检索混合键值构成注册到混合方向，使注册表征随当前声学上下文演化。跨注意力对照则让混合分支每层前以混合为查询、注册为键值做一次显式检索，再拼接融合后分别过共享变换器，注册分支收不到混合信息。原文消融表明前者为关键路径，后者提供额外改进。

### 两阶段冻结训练与静态探测和动态对齐的对照设计

下图左侧为冻结表征加下游融合的对照，右侧为用干净目标表征约束适配后表征的动态实验，注意两分支中雪花为冻结、火焰为可训练，有助于分清梯度去向。

![原论文 Figure 3：Experiments for analyzing pretrained representations and encoder adaptation.](/audio-research-portal/images/papers/2612.17066/figure-3-a13b5bb60b423941.png)

*论文图 3：冻结表征下游融合与动态目标表征对齐两种分析实验的训练冻结边界（原论文 Figure 3）。*

左分支对注册与混合分别做全层加权求和，经时间拼接与两层变换器融合后送入冻结投影器与解码器，只有融合模块参与训练。右分支以原始冻结模型从干净目标语音提取参照表征 \(z\)，以适配后模型从混合加注册提取估计表征 \(\hat{z}\)，用均方误差加余弦距离约束对齐，再送入冻结后端评估转写，解码器不参与表征训练。

正式训练分两阶段，第一阶段做语音语言对齐，只训练投影器，冻结语音编码器与语言模型解码器，峰值学习率为 2×10-4，共 40,000 步。第二阶段加入前缀或跨注意力做目标说话人适配，只更新语音编码器，冻结投影器与解码器，峰值学习率为 2×10-5，最长 200,000 步早停，全局批大小为 32。真实会议微调沿用第二阶段策略，再训练 30,000 步，混合语料中约 70 % 为真实会议切分，约 30 % 为仿真混合。

静态探测覆盖 3 个与多人处理直接相关的任务，重叠说话人辨别要求同时猜对两说话人，重叠音素识别用置换不变训练加联结时序分类，语音分离沿用通用基准的探针配置。动态实验则把是否解冻编码器作为唯一主要变量，静态实验冻结主干，动态实验解冻主干，从而分离表征可达性与建模能力可适配性的贡献。

### 合成混合集上的选错率与冻结表征探测的限度

评测协议强调公平性，4 种主干共享来自问答语音识别 1.7B 检查点的冻结大语言模型解码器，需要适配的主干只训练投影器做单说话人对齐。合成评测采用 16 kHz 最大长度配置，保留完整 utterances，区分干净与含噪两种条件与两说话人及三说话人划分，注册语音固定为 4 s。

#### 单说话人转写基线

下表为朗读语音干净测试集上的单说话人结果，指标为词错误率，方向越低越好，用于检验主干本身的转写能力。

| SFM | WER (%) ↓ |
| --- | --- |
| HuBERT | 2.00 |
| WavLM | 1.86 |
| Whisper Encoder | 1.99 |
| AuT Encoder | 1.65 |

表中胡伯特为 2.00 %，WavLM 为 1.86 %，Whisper 编码器为 1.99 %，音频变换器编码器为 1.65 %，后者因已与解码器联合优化而最低。原文指出 WavLM 与 Whisper 在此相差 0.13 个百分点，而二者前缀复用后的总体目标说话人词错误率相差 2.07 个百分点，说明干净单说话人准确率不能解释后续多人差距。

#### 合成混合集上的基线系统对照

下表为基线系统在各划分的词错误率与说话人错误率，格式为词错误率与说话人错误率并列，单位均为 %，方向越低越好，总体列为原文汇总列。

| Model | clean | Libri2Mix both | Overall |
| --- | --- | --- | --- |
| Xiaomi-CocktailASR-1 w/o CoT | 2.69 / 0.08 | 6.99 / 0.48 | 8.17 / 1.35 |
| Xiaomi-CocktailASR-1 w/ CoT | 2.76 / 0.12 | 6.93 / 0.30 | 8.18 / 1.29 |
| SE-DiCoW w/ DiariZen | 4.05 / 1.50 | 9.25 / 1.80 | 20.04 / 20.56 |
| SQ-Whisper | 6.59 / 2.22 | 15.21 / 3.47 | 16.56 / 5.85 |

表中无思维链的小米鸡尾酒会系统总体为 8.17 % 与 1.35 %，有思维链为 8.18 % 与 1.29 %，两者总体接近。带分离标注的系统在两说话人干净与两说话人部分表现尚可，但在三说话人上词错误率与说话人错误率均大幅恶化，总体达 20.04 % 与 20.56 %，原文认为三说话人重叠下的分离标注误差同时影响目标活跃估计与自注册片段选择。原文报告前缀复用的 WavLM 总体为 4.64 % 与 0.45 %，在六个测试子集上词错误率均为最低，在五个子集上说话人错误率最低或并列最低，在三说话人部分 Whisper 前缀复用以 0.33 % 取得该划分说话人错误率最低。

#### 冻结表征探测的趋势与加权求和

下图为冻结主干分层探测结果，左中右分别为重叠说话人辨别准确率、重叠音素识别的 1 减音素错误率、分离的尺度不变信噪比提升，均越高越好，右侧为全层加权求和点。

![原论文 Figure 4：Static representation probing of frozen SFMs on (a) overlapped speaker identification, (b)…](/audio-research-portal/images/papers/2612.17066/figure-4-3954ce23bcb06bec.png)

*论文图 4：冻结模型分层探测曲线与全层加权求和点，覆盖说话人辨别音素识别与分离三任务（原论文 Figure 4）。*

子图甲中各曲线在浅中层较高，深层下降，WavLM 蓝色圆点在第 2 层附近先升后快速下降，音频变换器绿色菱形在中层保持较高。子图乙中音素识别随层加深总体上升，胡伯特粉色方块在加权求和处明显偏低。子图丙中分离指标同样在浅中层较好，深层回落。加权求和后模型间差异总体温和，且跨任务排序与目标说话人识别排序不一致，说明仅靠静态表征可达性难以解释适配后的大幅分化。

### 注意力路径遮蔽与真实会议扩展的代价

#### 注意力路径遮蔽的不对称代价

下图为同一双说话人混合在两种注册条件下的平均注意力权重，左侧两列为第 4 层，右侧两列为第 20 层，横轴为键帧，纵轴为查询帧，底部与左侧附频谱与语音活跃标记。

![原论文 Figure 5：Attention weights of FAME-WavLM (PEMA), averaged across all heads in layers 4 and 20, for the same…](/audio-research-portal/images/papers/2612.17066/figure-5-d2aebdd6b0804a62.png)

*论文图 5：同一双说话人混合在两种注册条件下的第 4 层与第 20 层平均注意力权重（原论文 Figure 5）。*

第 4 层子图甲与子图乙中混合到注册的区域一横跨较宽混合范围，注册到混合的区域二集中在目标活跃帧且随注册说话人切换而沿键轴移动，混合段内区域三与区域四分别对应两说话人活跃跨度。第 20 层子图丙与子图丁中段间权重整体减弱，混合段内对角带更集中，且在目标活跃区比仅干扰活跃区更明显，表明深层更侧重目标局部上下文。

推理时遮蔽实验固定模型参数与输入解码，仅在每头每层加遮蔽偏置。遮蔽注册到混合方向后总体由 4.64 % 与 0.45 % 升至 13.81 % 与 6.39 %，混合仍能访问注册但失去上下文细化。遮蔽混合到注册方向后总体升至 80.22 % 与 60.03 %，两说话人与三说话人混合的说话人错误率分别接近 50 % 与 66.7 %，接近均匀随机选择的期望误差。同时遮蔽两方向与仅遮蔽混合到注册方向结果相同，因为注册到混合的细化已无法影响混合表征。

#### 真实会议的说话人分离标注流程与表现

下表为真实会议转写结果，指标为连接词错误率与时间约束连接词错误率，方向越低越好，区分估计分离标注与 Oracle 分离标注，Oracle 指理论上限的人工标注而非甲骨文分配。

| Model |  | AMI-SDM cpWER↓tcpWER↓cpWER↓tcpWER↓ | NOTSOFAR-1 |  |
| --- | --- | --- | --- | --- |
| MOSS-TD | 21.50 | 22.76 | 27.04 | 27.89 |
| Xiaomi-CocktailASR-1 | 22.57 | 23.53 | 32.87 | 33.84 |
| SE-DiCoW | 17.22 | 18.09 | 24.62 | 25.68 |
| FAME-WavLM (PEMA) | 19.27 | 19.87 | 23.12 | 23.62 |
| FAME-WavLM (PEMA) |  |  |  |  |
| w/ oracle diarization | 16.59 | 17.07 | 20.01 | 20.31 |

表中 FAME 在估计分离标注下于会议单麦克风集为 19.27 % 与 19.87 %，在另一会议集为 23.12 % 与 23.62 %，优于端到端多说话人系统与小米鸡尾酒会系统，在后一会议集上优于分段系统而在前一会议集上次于分段系统。最后一行 Oracle 分离标注分别降至 16.59 % 与 17.07 % 以及 20.01 % 与 20.31 %，说明说话人分离标注误差仍是重要退化来源，这里的分离标注指判断谁在何时说话。

### 适用边界、部署前提与复现要点

#### 数据分布与适用前提

适用边界首先是数据分布，主体结论来自朗读语音合成的两说话人与三说话人混合，干净与含噪条件可控但仍不同于真实会议的重叠与混响，真实会议部分仅做微调验证。合成训练混合以两说话人与三说话人等概率出现，重叠比例在 0.1 至 0.9 之间均匀采样，一半概率叠加背景噪声，评测覆盖干净与含噪两类条件。评测采用 16 kHz 最长保留配置，不截断较长源语句，混合偏置更接近轮流交谈，因而结论更适用于受控重叠而非远场混响。

注册语音固定为 4 s 并做截断或补零，短注册或强噪声注册未单独评估，长录音依赖外部说话人分离标注切分再逐说话人请求识别，流式低延迟与在线更新不在本文范围。真实会议转写把每位说话人轮流作为目标分别识别再合并，长录音先按分离标注组织成面向说话人的识别请求，因而分离标注误差会直接传导到最终文本。理想标注与估计标注的对照表明，标注质量仍是真实场景的主要瓶颈之一。

比较条件上合成评测固定注册来源与混合构造，同一混合对不同目标分别发起识别并独立计分，词错误率以目标参考词数归一，说话人错误率以目标参考严格小于全部干扰参考判定选对，相等即计错。增加并发说话人数或叠加背景噪声时两类错误率总体同向上升，说明选择与转写难度同步增加。三说话人重叠下分离标注误差会同时影响目标活动估计与自注册片段选择，因而依赖分离标注的系统退化更明显，这也解释了真实会议必须保留估计标注对照的原因。

#### 选型代价与复现要点

部署选型上，若追求总体词错误率与说话人错误率，前缀复用的 WavLM 在合成集上最稳，且不新增交互参数，代价是拼接序列变长带来的计算量上升。若编码器帧率更低则计算量更小，但本文音频变换器总体为 7.19% 量级，仍高于 WavLM 的 4.64% 量级。参数量方面，前缀复用不增加交互参数，而跨注意力分支每编码器增加约 134 M 参数，计算量也更高。原文以 10 s 混合加 4 s 注册统计前向计算量，前缀复用主要增加序列长度，跨注意力则同时增加参数与计算量，选型时需权衡精度与开销。

执行过程上注册语音与混合语音先经共享卷积特征提取器与位置编码得到帧序列，再沿时间拼接后送入复用自注意力层联合编码，最终仅保留混合位置输出用于投影与转写，注册位置输出直接丢弃。投影器对每帧做层归一化后每 4 帧拼接堆叠，经两层感知器与 GELU 激活映射到解码器输入空间，序列长度压缩为原来的 1/4 取上整。解码时将投影表征替换音频占位符并结合任务提示自回归生成，训练目标均为目标转录文本的交叉熵损失，该分工使目标选择完全落在编码器内，解码器只负责稳健转写。

真实会议中分离标注质量直接决定上限，估计标注与理想标注在两会议集上均有 2 至 3 个百分点的差距。微调时采用约 70% 真实会议切分与约 30% 合成混合，更新语音编码器而保持投影器与解码器冻结，梯度经由冻结模块回传以引导编码器输出可直接转写的目标条件表征。投影器先在干净单说话人语音文本对上建立跨模态对齐，再冻结用于多说话人适配，使编码器输出直接落入解码器可接受的表征空间，减少适配阶段的模态偏差。

复现时需注意冻结边界，第一阶段只训练投影器，第二阶段只更新语音编码器，投影器与解码器始终冻结但梯度需回传。第一阶段峰值学习率取 \(2\times 10^{-4}\) 训练 40,000 步，第二阶段降至 \(2\times 10^{-5}\) 至多训练 200,000 步并早停，批量取 32 个样本，真实会议微调再训练 30,000 步。评测要同时报告词错误率与说话人错误率，前者按目标参考词数归一，后者按样本计数并以严格小于判定选对，相等计错。原文给出代码链接，本文不作可达性断言。训练在两块 48 GB GPU 上完成，第二阶段经梯度累积达到等效批量，推理时仅保留混合位置表征用于转写。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成混合为 16 kHz 采样， HuBERT 与 WavLM 及 Whisper 编码器帧率为 50 Hz 而 AuT 编码器为 12.5 Hz，注册语音截断或补零至 4 s，投影器对每 4 帧堆叠降采样， 10 s 混合加 4 s 注册的前向代价以 GFLOPs 报告。
- **训练与评测数据**：训练用 LibriSpeech 训练集与 WHAM! 噪声集动态生成两或三说话人混合，重叠率在 0.1 至 0.9 均匀采样并以 0.5 概率加噪，评测用 LibriMix 与 LibriSpeechMix 混合集及 AMI-SDM 与 NOTSOFAR-1 真实会议集，注册语音取自目标说话人在测试划分的语音池。
- **算力与训练耗时**：全部实验在两张 NVIDIA RTX 4090 48 GB GPU 上进行，第一阶段训练 40,000 步，第二阶段最长 200,000 步早停并用梯度累积维持全局批大小为 32，真实会议微调进行 30,000 步。
- **核心超参数与配置**：优化器为 AdamW，第一阶段峰值学习率为 \(2 \times 10^{-4}\)，第二阶段与真实会议微调峰值学习率为 \(2 \times 10^{-5}\)，均经线性预热后余弦衰减，第二阶段冻结投影器与 LLM 解码器只更新语音编码器。
- **推理速度与部署开销**：原文以 10 s 混合加 4 s 注册的前向 GFLOPs 报告代价，前缀复用不新增参数而序列变长，跨注意力分支新增约 134 M 参数，具体参数量与 GFLOPs 数值见参数量表格。
- **开源产物与协议状态**：原文给出代码与预训练模型链接并给出第三方基线与数据集链接，作者资源可达性在此不作额外断言，第三方链接只表示论文提及该地址。
- **附录与补充材料要点**：原文未设独立附录章节，训练细节与探测配置均在正文实验部分交代，编码器隐维度与投影器中间维度等具体数值原文未披露。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17066v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FAME-WavLM Overall WER 4.64% 显著低于 Xiaomi 基线 8.17%，SER 0.45% 低于 1.35%，六子集 WER 均保持最优。

- 核心优势：推理掩蔽 M-E 后 Overall WER 从 4.64% 升至 80.22% 而遮蔽 E-M 仅升至 13.81%，不对称分工因果证据直接充分。

- 主要短板：Overall 聚合权重原文未说明，Table V 经剔除空转写后在公共子集报告，跨表对比口径受限需谨慎对待。

- 主要短板：WavLM 与 Whisper 在预训练目标监督方式前端帧率与初始化多条件同变，范式归因未做隔离验证不宜单归因。

- 主要短板：LibriSpeechMix 3mix SER 被 Whisper 反超且 AMI-SDM 落后 SE-DiCoW，固定 4s 注册泛化覆盖不足存在短板。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
