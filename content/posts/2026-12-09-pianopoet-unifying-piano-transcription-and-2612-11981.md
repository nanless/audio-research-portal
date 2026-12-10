---
title: "PianoPoet: Unifying Piano Transcription and Rendering via Autoregressive Modeling"
date: 2026-12-09
draft: false
tags: [音乐转录, 音乐生成, 自回归模型, 神经编解码与离散单元]
categories: [论文速递]
description: "针对钢琴转录与渲染因音频表示冲突而难以单模型统一的问题，PianoPoet 以共享 Transformer 主干加共享 MIDI 分词器并解耦连续语义帧与离散声学词元实现单检查点双向建模，在 MAESTRO 上取得生成式转录最优 97.94% 与渲染感知最优 LPAPS 1.83 及主观 4.15 分，代价是渲染起始 F1 仅 70.47% 且依赖 5 秒声学提示与重叠窗推理。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11981"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单检查点统一钢琴转录与渲染：解耦音频表示的自回归建模"
paper_digest_original_title: "PianoPoet: Unifying Piano Transcription and Rendering via Autoregressive Modeling"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11981v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11981v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11981v1.pdf"
paper_digest_primary_task: "音乐转录"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"}]
paper_digest_primary_method: "自回归模型"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对钢琴转录与渲染因音频表示冲突而难以单模型统一的问题，PianoPoet 以共享 Transformer 主干加共享 MIDI 分词器并解耦连续语义帧与离散声学词元实现单检查点双向建模，在 MAESTRO 上取得生成式转录最优 97.94% 与渲染感知最优 LPAPS 1.83 及主观 4.15 分，代价是渲染起始 F1 仅 70.47% 且依赖 5 秒声学提示与重叠窗推理。"
paper_digest_reader_sections: [{"heading":"转录抠时值力度、渲染保听感：双向统一的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单检查点共享主干的双向序列构造与总体数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合绝对相对 MIDI 分词与语义帧、声学词元的解耦设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"编解码两阶段、联合训练配比与重叠窗口全曲推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"MAESTRO 与 MAPS 主基准：转录、渲染与编解码重建的对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表示、预测头与蒸馏的消融：统一几乎不损失单任务性能","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sony Group Corporation","Queen Mary University of London"],"name":"Louis Bradshaw"},{"affiliations":["Sony Group Corporation"],"name":"Zhi Zhong"},{"affiliations":["Sony Group Corporation"],"name":"Shuyang Cui"},{"affiliations":["Sony Group Corporation"],"name":"Keisuke Toyama"},{"affiliations":["Sony Group Corporation"],"name":"Kin Wai Cheuk"},{"affiliations":["Sony Group Corporation"],"name":"Christian Simon"},{"affiliations":["Sony Group Corporation"],"name":"Seungheon Doh"},{"affiliations":["Sony Group Corporation"],"name":"Qiyu Wu"},{"affiliations":["Sony Group Corporation"],"name":"Wei-Hsiang Liao"},{"affiliations":["Sony Group Corporation"],"name":"Shusuke Takahashi"},{"affiliations":["Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "0979aecccacb5618d5aa8373c114e22c742127d89d36dfe8c86721f4d7ad31a0"
paper_digest_sidecars: {"citation.bib":{"sha256":"c3002d11fa75c19ac96c94032a426190619ee8b7c47dcad288fb788902d1fce2","url":"/audio-research-portal/client/papers/2026-12-09/2612-11981/citation.bib"},"citation.json":{"sha256":"e278ffb9b905c00e2734b0ab9495aa76ac54170a22908db409743bdeaee120f8","url":"/audio-research-portal/client/papers/2026-12-09/2612-11981/citation.json"},"citation.ris":{"sha256":"12e90a8290bf8136590556aecbd54e8084066803b6cb4ed1022596e4af92e974","url":"/audio-research-portal/client/papers/2026-12-09/2612-11981/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4048ffc1def631dffd14a7c36d2372c8633dbc6946ab2c0cc16248d65acf963c","url":"/audio-research-portal/client/papers/2026-12-09/2612-11981/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "16627fb6686b8efa2370784a73b999b2bc88b3f2a5a8cc5e92f4c703e513f147"
paper_digest_api_reader_plan_sha256: "1c461ec80a7803f0bb9da0904305120d7e29f0eee6a9704253f80207b65d7794"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "211b0cfe9da3a096331034b16901a4e4eca639443eac79525ee2bf88f090f779"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "b5deb4307717f8b8f651eedd3eab0afa9485a98b18cc1e654da6a29a4457718d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4ad3db01e4a03b6dcb812a975990c81ca810e9ac5648a6d7a45e7bd6e63afc08"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0b93f06a2d38656ba130b97ab94d34b601f9cba269d18b4f5c9c0e7b0bbff142"
paper_digest_api_reader_resource_count: 6
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单检查点统一钢琴转录与渲染：解耦音频表示的自回归建模

> 英文题目：*[PianoPoet: Unifying Piano Transcription and Rendering via Autoregressive Modeling](https://arxiv.org/abs/2612.11981v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 6.4/10 | 开源 3.0/10 | 可复现 7.4/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Louis Bradshaw：Sony Group Corporation；Queen Mary University of London
- Zhi Zhong：Sony Group Corporation
- Shuyang Cui：Sony Group Corporation
- Keisuke Toyama：Sony Group Corporation
- Kin Wai Cheuk：Sony Group Corporation
- Christian Simon：Sony Group Corporation
- Seungheon Doh：Sony Group Corporation
- Qiyu Wu：Sony Group Corporation
- Wei-Hsiang Liao：Sony Group Corporation
- Shusuke Takahashi：Sony Group Corporation
- Yuki Mitsufuji：Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 独奏钢琴转录以音频为输入、以 MIDI 音符事件为输出，需在极细时间分辨率下恢复重叠音高、起止时间与力度，而渲染方向相反，以 MIDI 事件为输入、以自然演奏音频为输出，追求声学真实感。转录长期由判别式帧级音高激活或音符评分主导，自回归 MIDI 词元生成始终落后，渲染则分属生成对抗网络、扩散模型与声学词元等不同范式。统一尝试如双架构 Wave2MIDI2Wave 与统一变换器架构但分检查点的 U-MusT 仍明显落后于专用方法。根本矛盾在于两方向对音频表示的需求冲突，转录需要保留细粒度音高与时间信息，渲染需要紧凑且保真感知的离散表示，共享同一音频表示难以兼顾。

**核心思路与方法架构：** 与共享音频与 MIDI 表示并分检查点训练的 U-MusT 相比，本文增量在于共享 MIDI 分词器与因果变换器主干但解耦音频表示，转录用连续语义帧，渲染用离散声学词元，统一于无交叉注意力的自回归 next-token 预测。16 kHz 音频经堆叠对数梅尔谱变为 100 Hz 512 维特征，再经卷积前端降至 50 Hz 语义帧并映射到 768 维主干空间，逐词元预测音高减力度联合、起音与时值词元。48 kHz 立体声音频经下采样率 960 的钢琴专用编解码器变为 50 Hz 64 比特声学词元，主干隐状态经单层深度变换器在每帧内顺序预测 8 个 8 比特子空间。MIDI 分词采用 128 音高乘 26 力度共 3328 种组合，起音与时值均按 10 ms 量化，5 秒窗口混合绝对减相对编码加 RESET 与踏板开关词元。26M 参数 Conformer 编码器预训练后冻结，113M 参数主干联合训练，渲染训练 90% 样本前置 5 秒同文件声学提示，全曲推理采用 15 秒窗口 5 秒步长重叠生成。

**关键实验与核心代价：** 在 MAESTRO v3 测试集上，统一模型转录起音 F1 为 97.94%，原文称距最佳判别式模型 0.42 个百分点，仍低于 SFT-CRNN 的 98.36% 与 Transkun 的 98.32%，但高于已评生成式 Streaming Seq2Seq 的 96.52% 与 MuScriptor-1.4B 的 80.06%。表示消融显示，无波形增强时梅尔输入起音 F1 为 96.87%，声学词元输入降至 79.00%，加语义蒸馏后为 75.96%，证明编解码词元不适合转录。渲染 MERT FD 为 0.136，CLAP LPAPS 为 1.83，梅尔距离为 1.12，对数均方根包络相关为 0.957，主观自然度为 4.15 分，均领先已评神经渲染基线，但 50 ms 容差下起音 F1 为 70.47，低于 MIDI-VALLE 的 81.19 与 P-MUSE 的 90.84。100 ms 容差下升至 81.06，提示 timing 偏差是低分主因之一。深度头将起音 F1 从 71.71 拉低至 60.82，加语义蒸馏后回升至 73.41。编解码器 MUSHRA 为 79.4 分最高，但起音 F1 为 87.36，落后于 EnCodec、DAC 与 U-MusT DAC。声像提示跟随相关达 0.95，未报告 RTF 与 UTMOS 类代理 MOS。

**适用边界与深读导览：** 结论成立依赖于 MAESTRO v3 独奏钢琴对齐数据，转录另加 590 小时 Aria-MIDI 合成数据，渲染另加 ATEPP 子集，MAPS 跨域仅在无微调条件下验证，且 Disklavier 子集存在音符偏移对齐误差，偏移敏感指标需谨慎解读。全频带立体声结论限于钢琴，多乐器、问答与编辑任务及实时部署均未验证。在线演示页提供渲染试听，可对照声学提示的声像跟随现象核查。值得深读的是解耦表示如何在共享主干下将双向干扰控制在 0.07 以内，以及分布匹配领先与音符级时间偏差并存时应如何取舍渲染评价。

## 🔗 开源与复现资源

- 论文所列链接：<https://zzaudio.github.io/pianopoet-demopage/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/mir-evaluation/mir_eval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/lukewys/laion_clap/blob/main/music_audioset_epoch_15_esc_90.14.pt> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/EleutherAI/aria-utils> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/ik4sumii/audio-eval-tools> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pytorch/audio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 转录抠时值力度、渲染保听感：双向统一的核心矛盾

钢琴转录与渲染互为逆过程，转录从波形恢复重叠音符的音高、起始、结束与力度，渲染从符号事件生成自然演奏波形。独奏钢琴要求极细时间分辨率，延音踏板与触键力度带来长混响与重叠泛音，研究者可先把输入输出记为音频到 MIDI 与 MIDI 到音频的两条相反映射。全曲推理按 15 秒窗与 5 秒步长拼接，窗间复用已生成的前 5 秒再续写后 5 秒，以保持长时对齐。

转录主流曾以判别式帧级音高激活预测为主，后用条件随机场显式建模起止，自回归路线以编解码语言模型或解码器生成 MIDI 词元为代表，但在精度榜上仍落后。渲染则用生成式声学建模，从拼接采样易显机械，到对抗网络、扩散模型与声学词元语言模型，MIDI-VALLE 微调编解码器适配钢琴，P-MUSE 借扩散声码器直生梅尔频谱。两类技术反映不同建模传统，也为统一带来表示与目标冲突。

#### 解耦表示与序列拼装

两条路线对音频表示的需求直接冲突，转录需要保留细粒度音高与时间细节的连续特征，渲染需要紧凑且保真感知的离散压缩。一侧是 50 Hz 连续语义帧，一侧是 50 帧每秒乘 64 比特得到 3.2 kbps 的离散词元，前者利理解，后者利生成。恒定低信息率声学词元为重建优化，会丢弃时间细节，连续高分辨率特征又难直接生成波形。Wave2MIDI2Wave 用两套不同架构分训，统一 Transformer 仍用双检查点且大幅落后专用方法。

PianoPoet 的切入是单检查点共享因果 Transformer 主干与 MIDI 分词器，同时解耦音频表示。转录用冻结 conformer 产生的连续语义帧做理解，渲染用钢琴专用编解码器产生的离散声学词元做生成，两方向拼成序列后用同一自回归下一词元预测目标优化，并支持全频带立体声与声学提示控制。分词器以 128 种音高乘 26 级力度组成 3,328 种组合，起始与时长以 10 ms 量化，时长上限为 5,000 ms，5 秒窗口加重置词元另设踏板开合词元。

#### 共享主干与训练组织

训练按 15 秒对齐片段组织音频与 MIDI，渲染在 90% 样本前拼接取自同一文件的 5 秒声学提示，推理时借此控制声场与摆位。声学词元把 64 比特拆为 8 个 8 比特子空间，输入侧以独立嵌入平均拼帧，输出侧以单层深度 Transformer 在帧内逐个预测，预测头仅约 1.6 M 参数，远小于 4 个 16 比特拆分的约 201 M 参数。转录另以负 2 到正 2 半音随机移调并施加波形劣化，同一偏移同时作用于音频与 MIDI。

共享主干基于 Llama 3 架构变体，改用标准层归一化与多头注意力，主干约 113 M 参数，conformer 音频编码器约 26 M 参数，渲染深度头约 4.7 M 参数。统一与单任务变体均训练 180,000 步，采用 AdamW 优化器，峰值学习率为万分之二，全局批量为 128 条，最大序列长为 3,072 词元，渲染与转录样本按 3 比 1 抽取，每轮结束以验证损失最低者留作检查点，联合训练时对两方向损失取平均。

### 单检查点共享主干的双向序列构造与总体数据流

总体把双向任务写成逆序列到序列问题，共享嵌入空间与 MIDI 分词器，不用交叉注意力。主干基于 Llama 3 架构但改用标准层归一化与多头注意力，12 块 768 维 12 头 3,072 前馈共 113 M，conformer 音频编码器 26 M，渲染深度头 4.7 M。训练从时间对齐的音频与 MIDI 切 15 秒片段，拼接 MIDI 与音频表示，渲染 90% 样本前置 5 秒同文件声学块。

以 1 秒立体声为例，48 kHz 输入每通道 48,000 采样，经下采样 960 得 50 帧潜变量，每帧 64 比特。转录侧 16 kHz 梅尔以 160 样本跳步得 100 Hz 512 维，经双卷积第二步幅 2 降至 50 Hz，再投影至 768 维送入主干。主干按提示加目标的顺序自回归生成，渲染每帧再由深度头做 8 步子空间预测，输入嵌入为 8 子空间独立嵌入的平均。

下图左右分别展示转录与渲染共用中间语言模型的序列组织，包含起始结束符、语义编码器与编解码器位置以及可选声学提示的接入点，阅读时注意分支汇合与箭头方向。

[![原论文 Figure 1：PianoPoet uses a shared autoregressive model for piano transcription (left) and rendering (right).](https://arxiv.org/html/2612.11981v1/fig_model7.png)](https://arxiv.org/html/2612.11981v1/fig_model7.png)

*论文图 1：共享自回归主干的双向流水线：左侧语义帧转录与右侧声学词元渲染（原论文 Figure 1）。*

图中部白色长条为共享自回归语言模型，上方为输出侧，下方为输入侧。左侧绿色转录分支下方梅尔频谱经语义编码器变为语义音频帧，上方输出 MIDI 词元。右侧蓝色渲染分支下方声学提示经 DAC 编码器与 MIDI 输入拼接，上方输出声学词元经 DAC 解码器还原立体声演奏。灰色 BOS 与 EOS 界定边界，黑色上箭头表示嵌入接入，灰色回环箭头表示逐词生成。

与最近统一基线 U-MusT 相比，PianoPoet 保留统一架构与下一词元预测思想，改动是将双检查点合并为单检查点，将共享音频表示改为解耦表示，新增钢琴专用全频带立体声编解码器与深度预测头，MIDI 侧沿用混合绝对相对方案，采样率、帧率与码率均按任务分别设定。

### 混合绝对相对 MIDI 分词与语义帧、声学词元的解耦设计

MIDI 分词器每音符用联合音高力度词元开头，后跟起始词元与时长词元。词汇为 128 音高乘 26 力度共 3,328 种，起始与时长均以 10 ms 量化，时长上限为 5,000 ms。起始用 5 秒窗口混合绝对相对编码，超 5 秒加 RESET 重置原点，踏板用开关键表示。示例中 3.0 秒踩板，RESET 后 0.5 秒即 5.5 秒新音符，5.6 秒松板，跨裁剪音符按重叠截断并保留前导静默以保对齐。

语义帧先算两种梅尔频谱，800 点窗 128 带覆盖 30 Hz 至 4,000 Hz，2,048 点窗 384 带覆盖 30 Hz 至 8,000 Hz，拼接为 512 维 100 Hz。功率地板取 10 的负 10 次方后取对数，再在峰下 80 dB 处地板并映射。Whisper 式前端用两次卷积且第二次步幅为 2，降至 50 Hz。conformer 为 4 块 512 维 8 头 2,048 前馈，加固定正弦位置编码，输出线性投影至 768 维，统一训练时冻结，仅投影层随主干更新。

下图展示钢琴专用编解码器的立体声输入输出路径，二值量化中间表示以及重建损失与后训练语义蒸馏分支的连接方式，重点观察虚线蒸馏路径的接入时机。

[![原论文 Figure 4：PianoPoet DAC and its training losses.](https://arxiv.org/html/2612.11981v1/fig_codec_svg-raw.svg)](https://arxiv.org/html/2612.11981v1/fig_codec_svg-raw.svg)

*论文图 4：钢琴专用编解码器结构与重建损失及语义蒸馏分支（原论文 Figure 4）。*

顶部立体声输入同时送入 DAC 编码器与右侧语义编码器，编码器输出连续嵌入经二值量化变为每帧 64 比特离散表示，示意中连续值 0.1 与负 0.3 量化为 1 与负 1。解码器重建底部立体声输出并计算重建损失，右侧语义特征与量化前嵌入算余弦相似作蒸馏损失。虚线表示该损失在预训练 1,000,000 步后才加入。输入输出通道均为 2，采样率 48 kHz，下采样 960 对应 50 Hz，码率为 50 乘 64 等于 3.2 kbps。

64 比特码本对应 2 的 64 次方词汇，无法单头预测。按 8 个 8 比特子空间分解后每子空间仅 256 取值，并行线性头仅需 1.6 M 参数，而 4 个 16 比特需 201 M，2 个 32 比特需 6,597 B。最终用单层深度 Transformer 对主干隐状态每帧做 8 步自回归预测，每帧输入为 8 子空间独立嵌入的平均，损失为 8 子空间交叉熵的平均。

### 编解码两阶段、联合训练配比与重叠窗口全曲推理

编解码分两阶段训练。预训练 1,000,000 步全局批量为 24，学习率 0.0001 经 10,000 步线性暖机后余弦退火至 0.00001，音频裁剪从 0.64 秒在 600,000 步后增至 1.28 秒，并加中侧梅尔损失稳定立体声。后训练加余弦相似蒸馏，用 15 秒裁剪算蒸馏，用 1.28 秒裁剪算波形重建，全局批量为 10，训练 200,000 步，余弦相似、梅尔、对抗权重分别为 0.1、15、1，暖机 1,000 步后从 0.00002 退火至 0.00001。

主干训练先将 conformer 与 4 层 512 维小解码器在 MAESTRO 加 590 小时合成 Aria-MIDI 上联合预训练 200 轮，目标与统一转录一致，后作冻结特征器。单任务与统一模型均用 AdamW，峰值学习率为 0.0002，贝塔为 0.9 与 0.95，权重衰减为 0.001，全局批量为 128，最大长度为 3,072 词元，训练 180,000 步。前 2,000 步线性上升后线性衰减至峰值 10%，渲染与转录按 3 比 1 采样，每轮末在 MAESTRO 验证集选最低损失，联合模型取两任务损失平均。

数据组织上每录音每 10 秒设裁剪起点，每轮加负 5 秒至正 5 秒随机偏移且音频 MIDI 同偏移，每样本均匀采样负 2 至正 2 半音同时移调音频与 MIDI。转录以 75% 批次概率整批施加波形退化，含均衡、噪声、卷积混响与失真等，细表含微音高、过载、混响、背景噪声、滤波与硬削波概率与参数。声学词元消融因离线预计算跳过退化，另训无退化梅尔模型隔离影响。渲染 90% 样本前置同文件随机 5 秒声学块。

推理用 15 秒窗 5 秒步进重叠全曲转录与渲染，窗内复用前 5 秒已生成 MIDI 或声学词元再生成后 5 秒，仅保留中间 5 秒拼接。该策略起始、起始偏移、起始偏移力度分别达 99.95%、99.64% 与 99.61%，高于无重叠的 98.38%、95.97% 与 95.92%。渲染以温度 1.05 采样声学词元后解码，评测时 PianoPoet 与 P-MUSE 用真值前 5 秒作提示，MIDI-VALLE 用同片段末 3 秒音频与对齐 MIDI 作配对提示。

### MAESTRO 与 MAPS 主基准：转录、渲染与编解码重建的对照

评测以 MAESTRO v3 官方测试集为双任务主战场，转录加 MAPS 的 ENSTDkAm 与 ENSTDkCl 子集。转录用 mir_eval 默认容差算起始、起始偏移、起始偏移力度 F1，渲染先用 Transkun 转录生成音频再算同类分数。分布匹配用 MERT-24 kHz、PaSST-32 kHz 与 CLAP-48 kHz 在 10 秒不重叠片段算 FD 与 MMD，感知距离用 CLAP 的 LPAPS，信号用梅尔距离与对数均方根包络相关，踏板用估计深度 L1。听测区分人工 5 分自然度与神经代理，此处仅有人工评分与 MUSHRA，缺代理对比与方差区间。公平性上合成数据仅转录用，ATEPP 仅渲染用，提示时长与检查点版本在基线间并不完全一致。

#### 转录主基准与跨集泛化

转录精简表保留判别式最强与生成式代表，列出 MAESTRO 三项与 MAPS 起始 F1，方向均为越高越好，破折号为原文缺失，阅读时先看类别分隔再看统一单检查点位置。

| Model | MAESTRO v3 % Onset F1↑ | MAESTRO v3 % Onset & offset F1↑ | MAESTRO v3 % Onset, offset & velocity F1↑ | MAPS % Onset F1↑ |
| --- | --- | --- | --- | --- |
| Transkun (Yan and Duan, 2024) | 98.32 | 93.48 | 92.94 | 90.38 |
| SFT-CRNN (Wei et al., 2026) | 98.36 | 90.78 | – | – |
| Streaming Seq2Seq (Wei et al., 2024) | 96.52 | 89.44 | – | – |
| PianoPoet (ours, unified) | 97.94 | 91.50 | 90.62 | 89.70 |

在展示的生成式行中统一模型以 97.94%、91.50% 与 90.62% 领先，起始 F1 距判别式最优 SFT-CRNN 的 98.36% 仅 0.42 个百分点，距 Transkun 的 98.32% 接近。MAPS 未微调下起始为 89.70%，在表中次于 Transkun 的 90.38%。偏移敏感项因 Disklavier 子集已知对齐误差需谨慎解读，MuScriptor-1.4B 在 MAESTRO 仅 80.06% 与 35.69% 显示大规模通用数据未解决钢琴细节。原文完整 Table 2（本精简表未列出）还包含更多生成式基线与 MAPS 偏移力度列，结论依赖默认 50 ms 容差与合成增强。

#### 渲染感知保真与符号精确的背离

下图为 MAESTRO 测试集上转录起始 F1 对渲染 LPAPS 的散点，横轴为基于样本级 CLAP 距离的 LPAPS 越小越好，纵轴为转录起始 F1 越高越好，星形为单检查点 PianoPoet，菱形为双检查点 U-MusT，其余点为单任务模型。

[![原论文 Figure 2：Piano transcription and rendering on the MAESTRO test set.](https://arxiv.org/html/2612.11981v1/fig_pianopoet_joint_capability3.svg)](https://arxiv.org/html/2612.11981v1/fig_pianopoet_joint_capability3.svg)

*论文图 2：转录起始 F1 对渲染 LPAPS 散点：单检查点联合能力位置（原论文 Figure 2）。*

图中星形位于右上角，最右侧对应最低 LPAPS 约 1.8 附近，纵轴约 98% 附近显示转录竞争力。U-MusT 菱形中心压在 3.2 垂直网格线上，横坐标约 3.2，纵坐标约 89% 至 90%，M2A、P-MUSE 与 MIDI-VALLE 等集中于下方低 F1 区。FluidSynth 等因无转录能力标为 N/A，横轴 N/A 表示单任务转录模型无渲染分数，纵轴 N/A 表示单任务渲染模型无转录分数。该图呈现单检查点同时占优的联合能力，但相对差距需结合坐标刻度理解。

渲染精简表保留非神经、无提示、配对提示与 5 秒音频条件四组，列出 LPAPS、起始 F1、对数均方根相关、梅尔距离与主观质量，FD 与 MMD 等多列见原文。

| Renderer | LPAPS↓ CLAP | Note-level F1 %↑ Onset | Log-RMS Corr. ↑ | Mel↓ | Subj. Quality ↑ |
| --- | --- | --- | --- | --- | --- |
| FluidSynth | 2.94 | 98.71 | 0.836 | 2.15 | 1.73 |
| MIDI-VALLE (Tang et al., 2025b) | 2.09 | 81.19 | 0.829 | 1.47 | 2.59 |
| P-MUSE (Jing et al., 2026) | 2.27 | 90.84 | 0.847 | 1.42 | 2.39 |
| PianoPoet (ours, unified) | 1.83 | 70.47 | 0.957 | 1.12 | 4.15 |

在展示列中统一模型的 LPAPS 为 1.83，梅尔距离为 1.12，对数均方根相关为 0.957，主观质量为 4.15 分，这四项在当前展示行中分别为最优，真录为 4.55 分，MIDI-VALLE 最高基线仅 2.59 分，P-MUSE 为 2.39 分。但起始 F1 为 70.47%，明显低于 MIDI-VALLE 的 81.19% 与 P-MUSE 的 90.84%，流体合成器更达 98.71%，呈现感知保真与符号精确的背离。放宽至 100 ms 后统一模型升至 81.06% 与 57.08%，增益大于对手，提示 50 ms 下时间偏差与低码率编解码是主因。原文完整 Table 3（本精简表未列出）还包含三套嵌入的 FD 与 MMD、偏移力度与踏板距离，那些列同样最优。

#### 编解码重建与包络声像公式

编解码精简表对比通用与钢琴专用编解码器，保留码率、梅尔距离、LPAPS、转录 F1 与 MUSHRA，方向注意梅尔与 LPAPS 越小越好，MUSHRA 越大越好。

| Codec | Bit rate | Signal Mel↓ | LPAPS CLAP↓ | MIR Onset F1 %↑ | MUSHRA Score↑ |
| --- | --- | --- | --- | --- | --- |
| DAC (Kumar et al., 2023) | 7.8kbps | 0.836 | 1.15 | 96.91 | 55.9 |
| MIDI-VALLE Codec (Tang et al., 2025b) | 2.2kbps | 0.864 | 1.37 | 84.85 | 68.2 |
| U-MusT DAC (Jung et al., 2026) | 3.4kbps | 0.693 | 1.29 | 90.01 | 73.0 |
| PianoPoet DAC | 3.2kbps | 0.766 | 1.15 | 87.36 | 79.4 |

钢琴专用 DAC 以 3.2 kbps 实现 MUSHRA 为 79.4，为展示行最高，高于 U-MusT DAC 的 73.0 与 MIDI-VALLE 编解码器的 68.2。但梅尔为 0.766，差于频谱流的 0.665，转录 F1 为 87.36%，低于 EnCodec 的 96.43% 与 DAC 的 96.91%，显示为渲染优化的分布匹配牺牲了逐点保真。语义蒸馏版与无蒸馏版 MUSHRA 为 79.4 对 79.0 几乎无差。原文完整 Table 5（本精简表未列出）还包含三套嵌入的 FD 与 MMD 及信噪比，分布列最优而信噪比落后。

对数均方根包络相关用于衡量渲染力度跟随参考的程度，记第 t 帧波形为 \(\mathbf{x}_{t}\)，帧长 400 ms 在 24 kHz 下为 9,600 样本，重叠 75%，先算均方根取对数得 \(l_{t}\)，低于参考最大均方根 60 dB 的帧丢弃，最后算参考与估计包络的皮尔逊相关。

\[l_{t}=\log\sqrt{\operatorname{mean}\left(\mathbf{x}_{t}^{2}\right)}.\]

对数压缩使弱音与强音在分贝尺度可比，避免大振幅主导相关。极端下完全静音或恒定包络会导致方差为零而相关无定义，实际以阈值过滤实现稳定。输出越接近 1 表示力度起伏越同步，统一模型达 0.957，显著高于 MIDI-VALLE 的 0.829，说明声学词元保留了速度与踏板带来的能量动态。该分数仅作评测，不直接参与梯度，但支撑自然度判断。

声道位置估计用于验证声学提示对立体声像的控制，记时频格 \(i\) 左右梅尔功率为 \(P_{L,i}\) 与 \(P_{R,i}\)，24 kHz 下 2,048 点 FFT、480 样本跳、64 梅尔带，单声道复制到双通道处理，总功率为零的格子不计。

\[p_{i}=\frac{P_{R,i}-P_{L,i}}{P_{R,i}+P_{L,i}}.\]

分子为右减左，分母为总功率，比值 \(p_{i}\) 在负 1 全左到正 1 全右之间，0 为居中。极端单通道哑声或双通道等功率分别给出边界与中心。跨 MAESTRO 测试集提示与渲染的估计位置相关达 0.95，表明模型跟随提示的声像。该估计同样仅用于分析控制性，不反传梯度，但为声学提示有效性的关键证据。

### 表示、预测头与蒸馏的消融：统一几乎不损失单任务性能

消融用单任务变体隔离设计选择，转录对比声学词元、梅尔、无合成、无增强、冻结与微调编码器，渲染对比并行线性头、深度头与语义蒸馏，最后对比统一与单任务。训练规模与码率等公平前提与主基准一致，声学词元消融因离线预计算未做波形增强需注意，缺方差与置信区间，失效案例主要看偏移敏感列。

#### 转录输入表示与数据消融

转录消融精简表保留声学词元、去增强梅尔、冻结编码器与统一模型，列出增强开关、合成开关与两测试集起始 F1，偏移列见原文。

| Model | Aug. | Synth. | MAESTRO v3 % Onset F1↑ | MAPS % Onset F1↑ |
| --- | --- | --- | --- | --- |
| Acoustic tokens | × | ✓ | 79.00 | 67.14 |
| - w/ semantic distillation | × | ✓ | 75.96 | 65.74 |
| - no data augmentation | × | ✓ | 96.87 | 84.08 |
| Conformer (frozen) | ✓ | ✓ | 97.99 | 89.83 |
| PianoPoet | ✓ | ✓ | 97.94 | 89.70 |

声学词元起始仅 79.00%，加蒸馏后更降至 75.96%，远低于无增强梅尔的 96.87%，证明为感知重建优化的恒定低信息率词元丢失音高时值细节，即使蒸馏也无补。冻结编码器达 97.99%，显著高于梅尔的 97.39%，微调仅再升至 98.00% 差异微小。合成数据与增强主要提升跨集泛化，去合成后 MAPS 起始明显回落，去增强后 MAPS 从 89.66% 跌至 84.08%。统一模型与冻结单任务差距最大为 0.07 个百分点，显示解耦下双向共享几乎无干扰。原文完整 Table 4（本精简表未列出）还包含偏移与力度敏感三列，趋势一致。

#### 渲染预测头与语义蒸馏消融

渲染消融精简表对比并行头、加深度头、加语义蒸馏与统一模型，保留 CLAP 的 FD、LPAPS、起始 F1、梅尔与对数均方根相关，MMD 与踏板列见原文。

| Configuration | FD↓ CLAP | LPAPS↓ CLAP | Note-level F1 %↑ Onset | Mel↓ | Log-RMS Corr. ↑ |
| --- | --- | --- | --- | --- | --- |
| Parallel linear heads | 0.0625 | 1.82 | 71.71 | 1.13 | 0.956 |
| + Transformer head | 0.0578 | 1.85 | 60.82 | 1.11 | 0.959 |
| + Semantic distillation | 0.0563 | 1.81 | 73.41 | 1.15 | 0.954 |
| PianoPoet (unified) | 0.0631 | 1.83 | 70.47 | 1.12 | 0.957 |

并行 8 头起始为 71.71%，为基线最强。加单层深度头后 FD 从 0.174 降至 0.110，MMD 各嵌入指标均下降但起始暴跌至 60.82%，呈现分布保真与符号精确的权衡。加语义蒸馏后起始回升至 73.41% 并保持 FD 为 0.139 与 LPAPS 为 1.81 最优，梅尔为 1.15 略差于 1.11 但可接受。统一模型与蒸馏单任务差距约 3 个百分点，仍远高于无蒸馏深度头，表明联合训练对渲染影响有限。原文完整 Table 6（本精简表未列出）还包含三套嵌入的完整 FD 与 MMD 及踏板距离，各列最优在并行头与蒸馏间切换，需按目标权衡选型。

### 假设边界、未验证条件与复现选型建议

假设边界集中在数据与乐器范围。MAESTRO 为竞赛级三角钢琴录音，MAPS 的 Disklavier 子集已知存在音符结束对齐误差，偏移敏感分数需谨慎解读。590 小时合成 Aria-MIDI 提升泛化但音色单一，ATEPP 子集补充渲染但未披露时长划分。评价沿用官方 MAESTRO v3 测试划分，转录另在 ENSTDkAm 与 ENSTDkCl 子集上检验跨琴泛化。结论不自动推广到多乐器、问答编辑或嘈杂现场，踏板估计与包络相关为代理指标，与人工感知的校准未报告。

未验证部署条件包括效率与统计完备性。原文未披露延迟、吞吐与显存，重叠窗推理需前后文缓存，全曲拼接依赖中间保留策略。温度 1.05 采样稳定性无方差与置信区间，听测仅报告均值 4.15 分对 2.59 分对 4.55 分，未披露听众数与置信区间。中间保留 5 秒策略在附录中三项达 99.95% 与 99.64% 与 99.61%，无重叠仅 98.38% 与 95.97% 与 95.92%，说明拼接策略影响偏移项。单声道编解码器需左右独立应用，立体声控制仅验证声像相关为 0.95，未验证混响与音色解耦，低码率时间偏差在 50 ms 容差下仍可见。

复现需区分代码、权重与数据三件事。论文详述 MIDI 分词、双梅尔堆叠、主干与编码器配置、两阶段编解码与 180,000 步联合训练及验证选点，附录给出重叠保留、波形增强表与评价细节，并表示将发布源代码与编解码推理代码及预处理评价流程。本次可核查链接均为第三方工具与演示页，未确认作者仓库与权重下载是否可用。演示页可对照 10 位 18 至 20 世纪作曲家片段比较对照方法与真录差异，不宜臆断未展示曲目听感。

工程选型上需细粒度转录则选冻结编码器加波形增强与合成数据，避免声学词元输入。转录增强以 75% 概率整批施加，混响与背景噪声各 0.75，滤波为 0.50，微调音高为 0.02，过载与硬削波各 0.05，不改 MIDI 目标。需自然立体声渲染则选钢琴专用编解码器加深度头加语义蒸馏加 5 秒声学提示，算力受限可用并行 8 头换取起始 F1 但牺牲分布。单检查点适合双向同机部署，代价为渲染起始约 3 个百分点回落。若目标为严格打谱精度则判别式方法仍领先，渲染若要求毫秒级对齐则流体合成器或直接生谱方法更稳。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：转录侧 16 kHz 梅尔，跳 160 样本，双窗堆叠 512 维 100 Hz，经前端降至 50 Hz 投影至 768 维。渲染与编解码侧 48 kHz 立体声，下采样 960 得 50 Hz，每帧 64 比特，码率 3.2 kbps，分解为 8 个 8 比特子空间。训练用 15 秒裁剪，推理用 15 秒窗 5 秒步进保留中间 5 秒，渲染温度 1.05 采样。
- **训练与评测数据**：MAESTRO v3 训练集为基础，转录加 590 小时 Aria-MIDI 合成配对数据，渲染加 ATEPP 子集，联合训练按渲染与转录 3 比 1 采样，评测为 MAESTRO v3 测试集与 MAPS 的 ENSTDkAm 与 ENSTDkCl 子集。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅给出全局批量、步数与学习率安排，推理硬件与显存占用未披露。
- **核心超参数与配置**：主干 12 块 768 维 12 头 3,072 前馈 113 M，编码器 4 块 512 维 8 头 2,048 前馈 26 M，深度头 1 块 512 维 8 头 2,048 前馈 4.7 M。AdamW 峰值 0.0002，贝塔 0.9 与 0.95，权重衰减 0.001，批量 128，最大 3,072 词元，180,000 步。编解码预训练 1,000,000 步批量 24，后训练 200,000 步批量 10。
- **推理速度与部署开销**：原文未披露 RTF、首包延迟与吞吐显存，仅披露 15 秒窗 5 秒步进重叠推理、温度 1.05 采样与 5 秒声学提示条件，参数量为主干 113 M 加编码器 26 M 加深度头 4.7 M。
- **开源产物与协议状态**：论文表示将发布源代码与编解码训练推理代码及配置与预处理评价流程，文末给出演示页链接，本次可核查链接均为第三方工具与演示页，未确认作者代码仓库与权重下载是否可用。
- **附录与补充材料要点**：附录详述 MIDI 分词与跨窗携带规则、双梅尔堆叠与编码器配置、主干与深度头参数、重叠保留对比、波形增强概率表、对数均方根与声像估计公式及评价工具链，并指出 MAPS 偏移对齐误差与容差敏感性。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.11981v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：统一模型转录起音 F1 达 97.94% 居已评生成式首位，与冻结 Conformer 单任务仅差 0.07 且 MAPS 无微调达 89.70%。

- 核心优势：渲染 MERT FD 0.136、梅尔距离 1.12、主观 4.15 分领先已评神经渲染基线，声像提示跟随相关达 0.95。

- 核心优势：解耦连续语义帧与离散声学词元的直接消融显示梅尔 96.87% 而声学词元仅 75.96%，有力支撑表示选择。

- 主要短板：渲染 50 ms 起音 F1 仅 70.47% 落后 MIDI-VALLE 81.19% 与 P-MUSE 90.84%，转录亦低于 SFT-CRNN 98.36%，非全指标最优。

- 主要短板：主观自然度与 MUSHRA 均未报告听众数样本量置信区间与统计检验，且未报告 RTF 时延硬件与代理 MOS。

- 主要短板：转录与渲染 F1 所用 Transkun 检查点不同影响跨表可比，且训练硬件时长与合成数据筛选及噪声池细节缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
