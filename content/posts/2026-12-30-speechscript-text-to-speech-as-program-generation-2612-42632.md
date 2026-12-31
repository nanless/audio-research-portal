---
title: "SpeechScript: Text-to-Speech as Program Generation"
date: 2026-12-30
draft: false
tags: [文本到语音, 语音编辑, 信号处理, LoRA, CNN]
categories: [论文速递]
description: "SpeechScript 用纯文本语言模型生成可编辑的时长、音高、声源与共振峰程序，再由公式与神经校正渲染器合成语音；它在 LJSpeech 上降低词错误率（WER）并提高 UTMOS 预测自然度，但说话人相似度、人工听感与部署条件仍受评测边界限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.42632"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SpeechScript：把文本到语音写成可执行声学程序"
paper_digest_original_title: "SpeechScript: Text-to-Speech as Program Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.42632v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.42632v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.42632v1.pdf"
paper_digest_version_manifest_sha256: "a5a48923607abd5dacfd0c2037d8b2b165ac6ee60dd9b6b607248b4e39d31a3b"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.speech-editing","label":"语音编辑"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.cnn","label":"CNN"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SpeechScript 用纯文本语言模型生成可编辑的时长、音高、声源与共振峰程序，再由公式与神经校正渲染器合成语音；它在 LJSpeech 上降低词错误率（WER）并提高 UTMOS 预测自然度，但说话人相似度、人工听感与部署条件仍受评测边界限制。"
paper_digest_reader_sections: [{"heading":"文本到语音真正需要预测什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五项程序结构、稀疏控制与 5 ms 网格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"公式渲染器如何计算谐波与滤波噪声","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从录音反推程序并冻结各阶段参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"LJSpeech 主结果与神经代理指标的读法","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"重建消融、程序密度与生成策略的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"音高、重音与停顿编辑是否按程序生效","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、复现前提与未报告的部署代价","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Austin"],"name":"Zhisheng Zheng"},{"affiliations":["The University of Texas at Austin"],"name":"Yi-Jen Shih"},{"affiliations":["FAIR, Meta Superintelligence Labs"],"name":"Puyuan Peng"},{"affiliations":["FAIR, Meta Superintelligence Labs"],"name":"Haohe Liu"},{"affiliations":["FAIR, Meta Superintelligence Labs"],"name":"Abdelrahman Mohamed"},{"affiliations":["The University of Texas at Austin"],"name":"David Harwath"}]
paper_digest_abstract_sha256: "46729689d91bd0af0a0edec8b8754c212f6b350169dba7be5819b1f858dda288"
paper_digest_sidecars: {"citation.bib":{"sha256":"07b86278e5b3bc6ed94b40c8a3cfb7d53d128e8ad4bd815240af5234d8c0e799","url":"/audio-research-portal/client/papers/2026-12-30/2612-42632/citation.bib"},"citation.json":{"sha256":"66bf2adb947e316f58b16d20e4f0e214b85f39187614382a827b18012989b678","url":"/audio-research-portal/client/papers/2026-12-30/2612-42632/citation.json"},"citation.ris":{"sha256":"792d252ea8360e704255abe5460eb6c947f7f0187cb7c11e02d95586730f1577","url":"/audio-research-portal/client/papers/2026-12-30/2612-42632/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f879219383880c3a0f3fb1cf9177b385407ef3db1f26f10f38798a95492e70b7","url":"/audio-research-portal/client/papers/2026-12-30/2612-42632/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "14b72228196e4fed2637fd30b47644cf359e38a618a87ff87253da77879d1a55"
paper_digest_api_reader_plan_sha256: "203edc94bdf32874164182999ad3157d15a909d8a2578ea745d27dba9e69e931"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4e12f05b11eb5be68f1c045500625058f91eb9b87474adb0d4a89aaa1cc9fd0b"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cc2f044808d741ce6f913cf3b02fe563312cc55b68822c66a6ff24e5ebcf185b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8c369a1f549339f0def50e69b9e55e573cc284f9d7150e87f5465035cb16d59a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d50c09485e65d6461b1ae8e1373235ab52002f6aa0e9aee294e8e3236d287290"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SpeechScript：把文本到语音写成可执行声学程序

> 英文题目：*[SpeechScript: Text-to-Speech as Program Generation](https://arxiv.org/abs/2612.42632v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[CNN](/audio-research-portal/papers/?concept=method.cnn)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.9/10 | 技术严谨 7.2/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Zhisheng Zheng：The University of Texas at Austin
- Yi-Jen Shih：The University of Texas at Austin
- Puyuan Peng：FAIR, Meta Superintelligence Labs
- Haohe Liu：FAIR, Meta Superintelligence Labs
- Abdelrahman Mohamed：FAIR, Meta Superintelligence Labs
- David Harwath：The University of Texas at Austin

## 📌 核心摘要

**问题与瓶颈：** 文本到语音（TTS）的中间表示决定哪些声学性质由模型估计、哪些交给合成器。梅尔频谱路线先预测高维时频图再经声码器重建波形，神经编解码词元路线则自回归生成离散音频词元；二者把基频、声门源、声道滤波和噪声混合在频谱或词元中，也使只改时长、音高或某个共振特征更困难。论文追问文本大语言模型（LLM）能否仅凭原有词表写出可执行程序，显式规定音高、声源与声道控制，再由物理启发的渲染器计算完整声学结果。

**核心思路与方法架构：** SpeechScript 用 32 条时变控制轨与 11 个整句常量描述语音，统一语法让不同采样轨共享音段与时间轴；展开映射 \(E\) 把程序插值到每 5 ms 一帧、每帧 43 个控制。渲染器在 22,050 Hz 上由基频生成谐波，以 5 个主共振峰、4 个更高共振及鼻结构构成声道响应 \(H(f)\)，并混合经声道的送气/气声与绕过声道的摩擦噪声。约 1M 参数的时序卷积网络（temporal convolutional network, CNN）每帧读取 35 个控制及两条 48-bin 对数梅尔（log-mel）频谱，输出 141 个修正量，调整谐波与噪声分配、幅度、相位、噪声底和时变增益，但不移动程序规定的振荡频率与声道极点。程序由录音反推：固定音段时序与音高拟合密集控制，稀疏化后联合训练共享渲染器，冻结后重拟合每条录音的声源电平与增益。文本大语言模型冻结 Qwen3.5-0.8B-Base 纯语言骨干，仅以 rank-256 低秩适配（low-rank adaptation, LoRA）更新全部线性层；推理先写整句时长与音高计划，再写声源与声道参数，以语法约束解码保证可执行。

**关键实验与核心代价：** 在 LJSpeech 的 200 句测试集上，SpeechScript 的词错率（WER ↓）为 1.34%，低于最强可比基线 F5-TTS 的 2.47% 和 VoiceCraft 的 5.22%；其预测自然度（UTMOS ↑）为 4.47，高于 F5-TTS 的 4.16 和 VoiceCraft 的 3.08；其说话人相似度（SIM-o ↑）为 0.810，高于 F5-TTS 的 0.804 和 VoiceCraft 的 0.584。在 LJSpeech 测试录音的程序拟合重建评测中，密集控制经公式合成器 R0 的 WER 为 1.37%，稀疏化后升至 2.04%；同一稀疏控制加入神经修正后，WER 降至 1.56%，SIM-o 从 0.501 升至 0.874，UTMOS 从 3.29 升至 4.06。在该重建评测中，冻结渲染器后重拟合各录音的声源电平，SIM-o 从 0.874 提至 0.912，但 WER 从 1.56% 升至 1.59%。在 LJSpeech 的程序大小与重建质量评测中，默认 10/20/40/80 ms 方案将每音段数值数（Values/phone ↓）从 20 ms 均匀采样的 101 降至 64，代价是 WER 从 1.56% 升至 1.65%，UTMOS 从 4.14 升至 4.15；40 ms 均匀采样的 Values/phone 为 54，WER 与默认方案同为 1.65%，但 UTMOS 从 4.15 降至 3.82。在 LJSpeech 测试句的程序生成解码评测中，语法约束把首轮可执行率（Executable）从无约束贪心的 16% 提升至 100%。

**适用边界与深读导览：** 结果来自单说话人英文 LJSpeech，WER、SIM-o 与 UTMOS 均为自动指标，不能代替人工自然度、音色偏好或编辑后听感。程序提取依赖音段对齐、基频估计、英语发音词典和源–滤波器参数化，论文未给出对齐失败、词典未覆盖或分布外录音下的结果。全局较大幅度移调虽保持音高目标，却降低说话人相似度，说明可编辑不等于编辑后质量稳定。文本生成结果的 WER 与 UTMOS 优于原录音，作者仅以“语言模型偏向更典型发音”作可能解释，未作听感验证。深读应核查程序提取、共享渲染器训练和冻结后重拟合是否把声学误差归入可编辑控制，以及语法约束、逐位中位数解码和累计切换对可执行率与词错率的各自影响。

## 🔗 开源与复现资源

- 第三方资源：<https://zhishengzheng.com/speechscript> → <https://zhishengzheng.com/speechscript/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本到语音真正需要预测什么

文本到语音系统对同一句话有不同中间表示。扩散或流匹配路线先生成梅尔谱图再交给声码器，自回归路线则预测神经音频编解码器的离散词元。中间表示决定语言模型需要预测哪些声学属性，以及后续合成器能直接计算哪些属性。谱图里每条谐波都会随音高弯曲，而编解码词元与连续声学量的对应较间接，按单个音素修改也较麻烦。

声源—滤波器模型提供另一种分工：音高轨迹决定谐波间隔，声带脉冲形状影响高次谐波强弱，声道共振峰及其带宽塑造谱包络，摩擦声绕过声道单独形成噪声谱。SpeechScript 因而把文本到语音改写为程序生成：输入是句子与格式说明，纯文本语言模型输出一份可读程序，列出音素时长、音高、声源电平和共振峰；可微渲染器读取程序与白噪声，生成 22,050 Hz 波形，合成时只使用程序和噪声。

这种设计把可解释性放在模型与合成器之间的接口，语言模型预测较稀疏、与音素对齐的控制量；渲染器负责计算高频、密集、难以从文本稳定预测的谐波细节。用户可以改动暂停、音高或某个元音的共振峰后直接重新渲染。代价是先要有从录音反推程序并让渲染器可微的训练流程，由该流程为程序提供监督。

### 五项程序结构、稀疏控制与 5 ms 网格

#### 程序块与生成顺序

给定带格式说明的句子提示，参数规模 0.8B 的纯文本 Qwen3.5-0.8B-Base 沿用原词表生成程序，程序完全由现有词元写成。程序分五块：音素块列出音素与停顿；常量块保存 11 个整句共用值；计划块为每个音素写时长与音高采样，并保留词标签、标点和短语韵律摘要；声源块给出浊音、送气、摩擦的 dB 电平或关闭标记；声道块列共振峰、带宽、鼻音极点与零点、均衡增益。语法由音素时长决定各轨道的采样位置，声源是否激活又决定需要写哪些声道参数。

![原论文 Figure 1：Overview of SpeechScript.](/audio-research-portal/images/papers/2612.42632/figure-1-02eb23e6b2dab6ed.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：纯文本语言模型写出可读声学程序，经公式与神经校正渲染器合成语音，并支持直接改参数（原论文 Figure 1）。*

纯文本程序位于语言模型与渲染器之间，是二者唯一接口；程序框中的时长、音高、电平和共振峰都以普通数字书写，既能作为语言模型输出，也可被用户直接编辑。渲染器内部由公式合成器与约 1,000,000 个参数的神经校正器组成；后者负责谱与功率分配的修正，基频与声道极点由程序决定。同一条程序可按数值前向执行，人为改动数字后即按新设定合成，语言模型保留原输出。

#### 稀疏采样与 1 秒张量流

确定性展开把稀疏、多速率的程序变成统一控制序列。渲染器帧间隔为 5 ms，每帧 43 个控制量，其中 32 个随时间变化，11 个整句常量广播到所有帧；音素时长定义时间轴，索引留给其余控制。默认安排下，音高每 40 ms 采样，声源电平与摩擦每 10 ms，F1–F3 每 20 ms，F4 与 F5 每 80 ms。各轨道按自己的步长跨音素连续取点，再按字段规则插值：音高和带宽在对数域，声源电平在线性幅度域；只保留会影响某个激活声源的采样，未激活支路上的点从程序中略去。

以一段 1,000 ms 的句子为例，展开后是 200 个 5 ms 帧，每帧 43 个控制数，构成 \(200\times43\) 的控制矩阵；该例子只看总时长，音素个数可取任意值。时间卷积网络每帧直接接收其中 35 个控制量，再接收由控制量算出的两组 48 维对数梅尔谱，共 131 个输入；它输出 141 个校正量。公式合成器与神经校正随后产生 22,050 个音频样本，把谐波波形与滤波噪声相加为最终波形。语言模型输出的仍是稀疏文本程序，\(200\times43\) 是渲染前展开的控制张量。

### 公式渲染器如何计算谐波与滤波噪声

#### 公式合成器的物理量

渲染器在 22,050 Hz 采样率下，把每个 5 ms 帧的控制量转成声源与声道响应。基频 \(f_0\) 决定谐波间距，脉冲形状 \(R_d\) 决定声门流的频谱倾斜；声道响应 \(H(f)\) 由前五个共振峰、一个鼻极点与零点以及均衡器相乘得到。增大共振峰频率 \(F_j\) 会把相应共振向上移动，增大带宽 \(B_j\) 则让峰变宽、衰减更快；鼻极点与鼻零点的频率和带宽重合时相互抵消。摩擦源绕过声道，由七个频带电平形成独立谱；送气与呼吸噪声则同浊音一起经过声道。

![原论文 Figure 3：Program execution in the renderer. The solid paths synthesize harmonics and filtered noise.](/audio-research-portal/images/papers/2612.42632/figure-3-f576f245a2385b14.png)

*论文图 3：渲染器把浊音、声道、送气与摩擦谱送入时间卷积校正，再合并谐波与噪声波形（原论文 Figure 3）。*

执行路径分成三层。上层由浊音、声道与呼吸参数算出滤波后的浊音频谱，由送气、呼吸和摩擦算出非周期功率；中层的时间卷积网络观察控制量与两组对数梅尔谱，预测幅度、相位、非周期比例和噪声增益；下层做加性谐波合成与白噪声滤波，再把两路波形相加。虚线标出校正量去向：浊音频谱受浊音电平与非周期比例调整，非周期功率受送气与摩擦电平调整，谐波相位与噪声调制、增益分别进入两路波形。

#### 时间卷积网络只做校正

公式部分的谐波与非周期比例随频率固定变化，在 4 kHz 处恰为一半；适应上下文的任务交给时间卷积网络。网络因此在每帧两侧各 70 ms 范围内预测非周期比例、浊音与噪声的对数幅度校正、相位偏移、噪声底、周期调制深度与对数增益。网络只读取声学控制与两组对数梅尔谱，文本、音素标签和显式说话人条件保持在网络输入之外。四个高次共振峰的频率与带宽共八个参数经由声道响应 \(H(f)\) 间接影响输出，单独列出的网络输入为其余 35 个控制量。

这一分工保留了程序对振荡频率和声道极点的决定权，神经部分负责幅度、相位、周期与非周期的功率比例以及噪声调制，因此用户改基频或共振峰后，物理位置仍随程序改变。公式合成器最多合成 160 次谐波，各谐波共享一个跨音素累加的基础相位，并用滤波白噪声形成非周期分量。学到的校正会补偿部分程序数字之外的谱细节；最终波形由程序数字与这些校正共同决定。

### 从录音反推程序并冻结各阶段参数

#### 稠密拟合、稀疏化与电平重拟合

训练先把每条录音 \(y\) 变成可执行程序 \(p^*\)，再由语言模型学习文本到程序的映射。先对齐音素并估计音高，固定音素边界与音高后，在 5 ms 稠密网格上优化其余声学控制，使无学习参数的公式合成器 \(R_0\) 在谱、能量和谐波包络上接近录音，同时受平滑与音素先验约束。随后按程序规定的 10、20、40、80 ms 等步长重采样，仅保留会影响激活声源的采样点，得到稀疏轨迹。

![原论文 Figure 4：From speech recordings to executable programs.](/audio-research-portal/images/papers/2612.42632/figure-4-dd9d2587b223d6f4.png)

*论文图 4：录音先拟合稠密控制，再稀疏化训练共享渲染器，冻结后重拟合电平以得到目标程序（原论文 Figure 4）。*

这条流程从左侧稠密拟合走到中间共享渲染器训练，再到右侧电平重拟合，最后把重构后的程序作为语言模型目标。拟合与重拟合的虚线更新控制量，训练阶段的虚线更新约 1,000,000 个参数的神经校正器；右侧调整声源电平、呼吸度、均衡器与摩擦频带等，并以第二共振峰固定为例说明其余控制保持原值。

共享渲染器训练固定所有稀疏控制，在随机抽取的 1,200 条训练录音上联合学习时间卷积网络、共享滤波器和噪声调制相位。训练先只用重构损失，前 1,000 次更新后加入对抗损失与特征匹配损失；渲染器训练完成后冻结。接着用冻结的渲染器为每条录音重新拟合声源电平、呼吸度、均衡器增益和摩擦频带，同时固定音素时长、音高、共振峰与声源开关，补偿稀疏化与神经校正造成的谱偏差。重拟合值按字段精度舍入后写成目标程序。

各阶段的更新对象分开：稠密拟合借反向传播更新控制量，公式合成器采用固定参数；共享渲染器训练更新网络参数并固定控制量；电平重拟合冻结渲染器后更新控制量；语言模型微调只更新低秩适配器，渲染器与主干权重保持固定。上述反向拟合属于录音反推阶段；生成语音阶段采用约束解码与前向渲染。

#### 语言模型只更新低秩适配器

语言模型侧只取 Qwen3.5-0.8B-Base 的纯语言主干，原生视觉编码器与多模态投影器留在本任务之外。提示包含原句与格式说明，交叉熵损失覆盖程序词元，提示与填充只作为上下文。主干权重和原词表固定，各线性层加入秩 256、\(\alpha=512\)、丢弃率 0.05 的 LoRA 适配器，训练 4 轮；程序沿用原有词表，渲染器参数保持冻结。

推理先由词典选音素并插入停顿，写整句常量与计划，再写各音素的声源和声道参数，所以后面的声源可以参考整句已有时长与音高。解码器从提示复制词与标点；对数值和开关，语法掩码只允许与已定音素数量、采样位置或声源状态相容的词元。数值按逐位中位数选择；二值开关用累积切换，维护停留在当前状态的概率连乘，当乘积 \(S<1/2\) 时切换状态并把乘积重置为 1，\(S=1/2\) 时维持当前状态。状态与乘积跨音素边界保留。原文报告无约束贪心只有 16% 程序首次可执行，四类约束策略均为 100%；无约束行的语音指标仅在 32 条可执行程序上计算，与全量结果分列比较。

### LJSpeech 主结果与神经代理指标的读法

评测使用单说话人英语 LJSpeech：11,357 条训练、200 条验证、200 条测试。渲染器只在随机抽出的 1,200 条训练录音上训练，语言模型则用文本与拟合程序配对微调。VoiceCraft 自回归预测神经编解码器词元，F5-TTS 非自回归生成梅尔谱；二者在同一训练划分上训练，VoiceCraft 保留预训练 EnCodec 并从同一个 Qwen3.5-0.8B-Base 主干初始化，F5-TTS 从头训练但保留预训练 Vocos。这里词错误率（WER）越低越好，由 Qwen3-ASR-1.7B 转写计算；说话人相似度（SIM-o）越高越好，是合成与同句原录音的 WavLM Large、ECAPA-TDNN 说话人嵌入平均余弦相似度；UTMOS 越高越好，它是神经预测自然度。

下表把同一测试集的原始录音、按录音拟合程序的同渲染器重建，以及 VoiceCraft、F5-TTS 与 SpeechScript 3 种文本生成系统放在一起。原始录音是参照行，重建使用从录音反推并按字段精度序列化后的程序，代表给定录音信息时同一渲染器可达到的一种相似度参照。文本生成行属于只读文本任务，按任务分组阅读；指标方向由表头箭头给出，UTMOS 为神经预测自然度。

| System | Generation | Representation | WER (%) ↓ | SIM-o ↑ | UTMOS ↑ |
| --- | --- | --- | --- | --- | --- |
| References |  |  |  |  |  |
| Recorded speech | – | – | 1.59 | – | 4.37 |
| SpeechScript reconstruction | – | Fitted acoustic program | 1.65 | 0.907 | 4.15 |
| Text-to-speech synthesis |  |  |  |  |  |
| VoiceCraft (Peng et al., 2024) | AR | Codec tokens | 5.22 | 0.584 | 3.08 |
| F5-TTS (Chen et al., 2025) | NAR | Mel spectrogram | 2.47 | 0.804 | 4.16 |
| SpeechScript | AR | Acoustic program | 1.34 | 0.810 | 4.47 |

SpeechScript 文本生成的 WER 为 1.34%，低于 F5-TTS 的 2.47% 与 VoiceCraft 的 5.22%，也低于原始录音的 1.59% 和拟合重建的 1.65%。它的 SIM-o 为 0.810，略高于 F5-TTS 的 0.804，明显低于同一录音拟合重建的 0.907；UTMOS 为 4.47，高于 F5-TTS 的 4.16、原始录音的 4.37 与重建的 4.15。VoiceCraft 三项分别为 5.22%、0.584 和 3.08。

生成语音的 WER 比原录音低、UTMOS 比原录音高，这一现象按评分器口径理解；原文解释为语言模型偏向更典型、更易被 WER 和 UTMOS 两类评分器接受的发音，而拟合程序保留各录音特有的声学变化。UTMOS 是神经预测自然度，材料对听众人数、置信区间或显著性检验的记载有限；因此 0.810 与 0.804 的 0.006 差异，以及 4.47 与 4.37 的差异，宜作为表中描述性结果。SIM-o 的缺口显示：从文本生成程序会损失一部分与特定录音说话人相关的细节。

### 重建消融、程序密度与生成策略的代价

#### 稀疏化与渲染器校正

先看同一渲染器下的重建消融。用 5 ms 稠密控制驱动无学习参数的公式合成器，WER 为 1.37%、SIM-o 为 0.697、UTMOS 为 3.54；换成稀疏程序后变为 2.04%、0.501 和 3.29，说明按程序网格取点并删去无效采样本身会损失信息。相同稀疏控制加入约 1,000,000 个参数的神经校正后，指标变为 1.56%、0.874 和 4.06；冻结渲染器再重拟合声源电平等得到 1.59%、0.912 和 4.13，最后量化得到 1.65%、0.907 和 4.15。重拟合明显提高相似度，同时 WER 从 1.56% 升到 1.59%，两项指标呈现不同走向。

#### 程序密度与生成取舍

程序大小由每类轨道的采样间隔决定，下表统计每个音素实际写出的数值个数，停顿也计入，并列出重建 WER 与 UTMOS。每行均由同一份稠密拟合重采样，再在冻结默认神经渲染器的条件下重拟合声源电平与谱增益，因而主要隔离采样间隔的影响；表中的上下箭头分别给出指标较优方向。

| Intervals (ms) | Values/phone ↓ | WER (%) ↓ | UTMOS ↑ |
| --- | --- | --- | --- |
| 10 | 194 | 1.71 | 4.11 |
| 20 | 101 | 1.56 | 4.14 |
| 40 | 54 | 1.65 | 3.82 |
| 5 / 10 / 20 / 40 | 120 | 1.68 | 4.07 |
| 10 / 20 / 40 / 80 | 64 | 1.65 | 4.15 |
| 20 / 40 / 80 / 160 | 35 | 1.77 | 3.54 |

默认的 10/20/40/80 ms 混合安排每音素用 64 个数值，WER 为 1.65%、UTMOS 为 4.15；统一 20 ms 用 101 个数值，WER 降到 1.56%，UTMOS 为 4.14，统一间隔下数值更多时 UTMOS 维持在 4.11–4.14；混合间隔的 5/10/20/40 ms（120 个数值）行例外，UTMOS 为 4.07。统一 40 ms 把数值压到 54 个，WER 仍为 1.65%，UTMOS 降到 3.82；5/10/20/40 ms 用 120 个数值得到 1.68% 和 4.07；最稀的 20/40/80/160 ms 只用 35 个，WER 升至 1.77%、UTMOS 降至 3.54。统一 10 ms 用 194 个数值，WER 1.71%、UTMOS 4.11。最低 WER 由统一 20 ms 行取得（1.56%），最高 UTMOS 由默认混合安排取得（4.15），两项最优分居不同行。

生成顺序和偏好目标也会改变结果。先写整句计划的模型音高中位跨度为 9.42 个半音，逐音素顺序为 9.00，原始录音为 10.73；逐音素顺序的 WER 为 1.38%，比默认略差，二者 UTMOS 相同。用是否以录音拟合程序前缀为偏好做直接偏好优化后，句中位跨度增到 11.17 个半音，但 WER 升到 1.74%，比默认高 0.40 个百分点，UTMOS 仍相同；跨度在 97.5% 的测试句变宽，却只在 57% 的句子更接近对应录音。更宽的变化需要结合与录音的接近程度理解；原文对跨度结果只给比例，未给方差或显著性。

### 音高、重音与停顿编辑是否按程序生效

#### 局部音高搬移与组合编辑

编辑评测直接修改已生成程序：对每个测试句先生成一份程序，再改其中的音高样本或停顿长度，用同一噪声种子渲染，语言模型保留原程序输出。整体移调把选中音高样本乘 \(2^{s/12}\) 并四舍五入到最接近的 Hz；测试时用 Praat 每 5 ms 在 50–600 Hz 范围估计基频，仅统计两版本都浊音的帧，频率变化以半音（st）计为 \(\Delta h=12\log_2(f'_0/f_0)\)。局部统计以句子为单位：先在句内对联合浊音帧求平均，再对句子求平均。

局部编辑把某个元音选中的三个音高样本一起提高三个半音，保持该元音时长，其余控制沿用原值。以 only 中的 /ow/ 为例，120 ms 时长的三个音高值由 221、237、265 Hz 改为 263、282、315 Hz；下面的两条音高轨迹和偏移曲线，把程序中的对数插值预测与从渲染音频实际测得的音高变化放在同一时间轴上。

![原论文 Figure 6：Raising the pitch of /ow/ in only by three semitones.](/audio-research-portal/images/papers/2612.42632/figure-6-5596842a774d9110.png)

*论文图 6：对 only 中 /ow/ 的三个音高样本提高三个半音时，程序预测与音频实测偏移的对照（原论文 Figure 6）。*

横轴覆盖元音起点前 80 ms 到起点后 200 ms，阴影标出 120 ms 的元音区间；上幅画原始与编辑后的音高轨迹，圆点是程序采样值，纵轴单位为 Hz；下幅画音高偏移，虚线是程序按对数音高插值得到的预测，实线是从音频测得的偏移。首末编辑样本之间预测保持约 3 st，向两侧相邻未编辑样本线性收束，阴影元音的两端处在过渡段，中心区域接近 3 st。实测曲线总体跟随预测，约 160 ms 后回到 0 附近。

测试时每句选一个带主重音的内部词，把 3 个半音的重音只施加在重读音节上，再评价整个目标词的绝对音高变化、距离目标词超过 200 ms 处的残余变化以及句长变化。评价区域包含非重读音节，全词平均值自然远小于 3 st；在目标词之前插入停顿时，先重采样其后音素的边界，比较区域从新增静音之后开始，并按对应音素内的相对位置对齐两个版本。

| Edit | Target word (st) | Outside (st) | ∆T (ms) |
| --- | --- | --- | --- |
| Accent (+3 st) | 1.585 | 0.013 | 0 |
| Pause (+200 ms) | 0.074 | 0.023 | +200 |
| Accent + pause | 1.631 | 0.025 | +200 |

重音单独作用时目标词的平均绝对音高变化为 1.585 st，而距词超过 200 ms 处仅 0.013 st，句长变化为 0 ms；插入 200 ms 停顿时目标词为 0.074 st、远处为 0.023 st，句长增加 200 ms；二者合并时分别为 1.631 st、0.025 st 和增加 200 ms。三项编辑的远处变化均低于 0.03 st，显示变化主要局限在目标词及其相邻插值范围，时间上下文约 70 ms。目标词数值覆盖整个词，重读音节的 3 st 移调量需与该全词平均值分开看。

#### 全局移调怎样改变相似度

全局移调改动一句的全部音高样本，其他声源与声道控制保持原值，用来检查整句音高尺度能否按程序平移。测试时先求每个句子的音高变化中位数，再对句子的中位数取均值；下表采用先句内后句间两层的统计口径，目标与实测都以半音（st）表示。SIM-o 的参照始终是原始录音，WER 列给出同一移调句的识别结果。

| Target shift (st) | Measured shift (st) | WER (%) ↓ | SIM-o ↑ |
| --- | --- | --- | --- |
| −6 | −6.003 | 1.28 | 0.679 |
| −3 | −3.001 | 1.28 | 0.761 |
| 0 (unedited) | 0.000 | 1.34 | 0.810 |
| +3 | +3.000 | 1.25 | 0.773 |
| +6 | +5.999 | 1.34 | 0.688 |

目标 −6、−3、0、+3、+6 st 时，实测均值分别为 −6.003、−3.001、0.000、+3.000、+5.999 st，最大偏差 0.003 st，说明程序数值确实传到音频。WER 全部落在 1.25% 到 1.34% 之间，变化不超过 0.09 个百分点，随移调幅度呈非单调变化；SIM-o 则从未编辑的 0.810 降到 ±3 st 时的 0.761 与 0.773，再降到 ±6 st 时的 0.679 与 0.688。SIM-o 始终相对原始录音，降低表示移调后与原录音说话人嵌入更不相似；原文对 WER 差异只给点值，未报告误差条或置信区间，显著性尚待检验。

### 适用边界、复现前提与未报告的部署代价

证据只覆盖单说话人英语 LJSpeech 的 200 条测试句，所给材料没有多说话人、多语种、噪声或跨域语料结果。智能性用 Qwen3-ASR-1.7B 的 WER 衡量，自然度用 UTMOS 神经分数，相似度用固定说话人嵌入 SIM-o；这些都不是人工听测的 MOS，也没有报告听众人数、置信区间或显著性。原始录音的 WER 也非零，说明指标含有识别器偏差；因此“生成语音分数高于原录音” 只能按评分器口径理解。

复现需要强制对齐、基频估计、可微源—滤波器渲染、每条录音 1,500 步稠密拟合、300 步电平重拟合以及 60,000 步共享渲染器训练；语言模型还要 4 轮 LoRA。原文未披露 GPU 或 TPU 型号、数量、总耗时与能耗，因此不能据此估算实际算力成本。所给资源只确认论文给出的第三方项目页当前可访问；作者代码、权重、数据打包与演示能否直接运行，均未确认。

部署方面，论文报告输出采样率 22,050 Hz、5 ms 渲染网格、约 1,000,000 参数渲染器和 0.8B 主干，却没有给出 RTF、TTFA、显存、吞吐或端到端延迟。程序生成要先写完整句计划再写声源和声道，且需要约束解码；材料没有测试流式输入、实时因子或长句稳定性。仅凭结构不能声称可实时运行或在某硬件上达到某种延迟。

声学侧也有模型假设：脉冲形状和带宽的拟合值只近似生理量，均衡增益没有直接生理解释；神经校正虽然不改程序设定的振荡频率与声道极点，仍会改变谱与功率。编辑实验只验证同一测试程序内的音高、停顿与组合改动，并未证明任意改词、改说话人或大幅改共振峰仍保持自然；偏好优化还显示音高跨度变宽会伴随词错误率上升。因此最稳妥的结论是把 SpeechScript 看成可解释控制接口与同渲染器反推训练的结合，其质量与可用性取决于具体指标和未报告的部署条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出采样率 22,050 Hz，渲染网格 5 ms；默认轨道间隔为音高 40 ms、声源电平与摩擦 10 ms、F1–F3 20 ms、F4–F5 80 ms，音素时长按 5 ms 取整；时间卷积网络每侧上下文 70 ms；程序不是神经编解码码流，原文未给码率、RTF 或前瞻延迟。
- **训练与评测数据**：单说话人英语 LJSpeech：11,357 条训练、200 条验证、200 条测试；共享渲染器在随机抽取的 1,200 条训练录音上训练，语言模型在文本与拟合程序对上微调；所给材料没有多说话人、多语种或域外评测。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量、训练总耗时与能耗；只给出程序提取每条录音 1,500 步稠密拟合和 300 步电平重拟合、渲染器 60,000 步更新、语言模型四轮微调。
- **核心超参数与配置**：稠密拟合用 Adam、初始学习率 0.03、余弦衰减、每录音 1,500 步；电平重拟合用 Adam、初始学习率 0.01、余弦衰减、300 步；渲染器批大小 16、每段 16,384 个样本，用 AdamW 更新 60,000 步，学习率按每步 0.99998 衰减，β 为 0.8 和 0.99，前 1,000 步后加入对抗与特征匹配损失；语言模型用 AdamW 和 LoRA 秩 256、α 为 512、丢弃率 0.05、覆盖各线性层，前 3% 更新线性升到 0.0001 后余弦衰减，共四轮。
- **推理速度与部署开销**：推理需运行 0.8B 参数的 Qwen3.5-0.8B-Base 语言主干和约 1,000,000 个参数的渲染器；程序先经约束解码生成，再前向合成。RTF、TTFA、吞吐、显存、端到端延迟及解码温度等原文未披露。
- **开源产物与协议状态**：仅能确认论文给出的第三方项目页当前可访问；作者是否公开代码、权重、数据打包，以及系统能否直接运行，所给证据均未确认。
- **附录与补充材料要点**：附录 A–G 给出程序字段与 5 ms 插值、公式与神经渲染细节、拟合损失与正则、约束解码、提取和语言模型超参、偏好优化及编辑测量；所给材料未见硬件、RTF、显存或直接部署说明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.42632v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 LJSpeech 200 句上，SpeechScript 的 WER 1.34% 与 UTMOS 4.47 优于所列 F5-TTS 和 VoiceCraft，SIM-o 0.810 也高于两基线；但其 SIM-o 仍低于拟合重构 0.907，默认稀疏方案 WER 1.65% 也高于 20 ms 均匀方案的 1.56%，不能据此宣称全配置最优。

- 核心优势：表 2 在相同稀疏程序控制上直接对照去神经修正与完整渲染器，神经修正使 WER 从 2.04% 降至 1.56%、SIM-o 从 0.501 升至 0.874、UTMOS 从 3.29 升至 4.06，组件因果证据清楚。

- 核心优势：将 TTS 改写为文本程序生成，统一 32 条时变轨与 11 个常量，并把公式源-滤波合成与约 1M 参数 CNN 修正分工，直接支持显式声学控制与免重跑模型编辑。

- 主要短板：评测仅覆盖 LJSpeech 单说话人英文 200 句，缺多说话人、跨语言、口音、噪声、混响和长音频验证，也未报告对齐或词典失败率。

- 主要短板：与显示自然度、可懂度和相似度全部依赖自动指标，未给人工 MOS、盲测偏好、置信区间或显著性检验，且 WER/UTMOS 优于原录音的解释未经听感验证。

- 主要短板：未报告 GPU 型号与数量、总训练时长、推理时延、RTF、吞吐或显存，不能由渲染器参数量推断部署成本或实时性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
