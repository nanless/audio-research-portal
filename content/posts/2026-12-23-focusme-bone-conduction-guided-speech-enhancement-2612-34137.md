---
title: "FocusMe: Bone-Conduction-Guided Speech Enhancement in Challenging Acoustic Scenarios"
date: 2026-12-23
draft: false
tags: [目标说话人提取, 多模态学习, 注意力机制, 严格因果, 鲁棒性]
categories: [论文速递]
description: "FocusMe 把同步骨传导同时用作空气传导混合的频域补足和无需注册的逐帧说话人线索，在 13 个说话人隔离干扰条件上取得更好的平均感知质量、可懂度和中文转录字符错误率，但骨传导未加噪、端到端流式延迟与说话人—音素解耦仍未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34137"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "FocusMe：同步骨传导如何同时补足声学证据与说话人线索"
paper_digest_original_title: "FocusMe: Bone-Conduction-Guided Speech Enhancement in Challenging Acoustic Scenarios"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34137v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34137v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34137v1.pdf"
paper_digest_version_manifest_sha256: "c82dba3df7735d67830d80c6feb5229efed75c2039414115991ace6e9a11c0bd"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"setting","id":"setting.causal","label":"严格因果"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "FocusMe 把同步骨传导同时用作空气传导混合的频域补足和无需注册的逐帧说话人线索，在 13 个说话人隔离干扰条件上取得更好的平均感知质量、可懂度和中文转录字符错误率，但骨传导未加噪、端到端流式延迟与说话人—音素解耦仍未验证。"
paper_digest_reader_sections: [{"heading":"竞争语音叠加时，骨传导为何不能只当作低频频谱","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条同步支路如何汇成一段目标语音","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐频点查询骨传导与门控融合是两步工作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"帧级说话人嵌入怎样注入因果重建主干","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"联合训练如何同时约束重建误差与说话人区分","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"13 个等权条件下质量、可懂度与转录误差的分化","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"联合强干扰消融揭示融合、监督和深度的分别代价","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"计算代价、帧级嵌入结构与真实佩戴记录","index":8,"kind":"result","roleLabel":"主实验验证"},{"heading":"清洁骨传导与整段计时留下的部署边界","index":9,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianlong Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rongliang Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aihua Zou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shilin Zeng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kai Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wei Shi"}]
paper_digest_abstract_sha256: "438317de9036756cfb6c5160edfb33a0e4bb953cfa9ba2b6db607959ef56f06e"
paper_digest_sidecars: {"citation.bib":{"sha256":"473b7876c69206d81755c8e932c0a6b803c390304659df11bfe161b609052ba2","url":"/audio-research-portal/client/papers/2026-12-23/2612-34137/citation.bib"},"citation.json":{"sha256":"daede2f8348c702eaa8c56e82eecc9beb91d1fdf87e9d52549249ae0944852aa","url":"/audio-research-portal/client/papers/2026-12-23/2612-34137/citation.json"},"citation.ris":{"sha256":"de9032dd4b8cceac343b85ac4c9492f59e8c73785763b946b1302cd807934eb5","url":"/audio-research-portal/client/papers/2026-12-23/2612-34137/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e7bf0a7b1fe23d9c0c4dddb794a6bf8f0b83e3d7ec7bcaa9d8028d3d90369eb","url":"/audio-research-portal/client/papers/2026-12-23/2612-34137/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a8f51040637420ebcb6a8d3beb361f47f6b0696cd12da66775250ccad5c1884b"
paper_digest_api_reader_plan_sha256: "52b02ec489783f285e10e048e3db2f35abf4196001f709e728eed4387d6e2379"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "86a5e237ed927e8bfd6aa76f4360b84da37bab13f04911a2fbe9048dce5c90f1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f2527323a6f26142f303845a4d9e54b096f886a32907e8bb5da7d72f0192e2f9"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "32217a2e78734c61333671dcaaadd92eea9c4eb9044e8111cc21a4a7c03817d5"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 FocusMe：同步骨传导如何同时补足声学证据与说话人线索

> 英文题目：*[FocusMe: Bone-Conduction-Guided Speech Enhancement in Challenging Acoustic Scenarios](https://arxiv.org/abs/2612.34137v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[严格因果](/audio-research-portal/papers/?concept=setting.causal)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 5.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 5.2/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Xianlong Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Rongliang Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Aihua Zou：机构信息未能从 arXiv PDF 文本可靠映射
- Shilin Zeng：机构信息未能从 arXiv PDF 文本可靠映射
- Kai Li：机构信息未能从 arXiv PDF 文本可靠映射
- Wei Shi：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 可穿戴场景的目标说话人提取要从含环境噪声和竞争语音的气传导（AC）混合中恢复佩戴者，既要补足被遮盖的频谱，又要判断保留哪位说话人。单靠 AC 时目标与竞争语音共享语音结构；同步骨传导（BC）对空气干扰较不敏感，但高频衰减明显。既有 AC-BC 融合多把 BC 当作补充声学观测，说话人选择仍隐含在重建中；注册式方法还需独立参考语音，其代表性会受参考短、含噪或语句差异影响。

**核心思路与方法架构：** FocusMe 让同步 BC 同时提供声学补充和无需注册录音的说话人条件。以一个 16 kHz、3 s（48,000 个样本）训练样本为例，AC 混合为 \(x_{\mathrm{ac}}=s+n+i\)，同步 BC 不叠入加性噪声或竞争语音；两者经 32 ms Hann 窗、50% 重叠、512 点短时傅里叶变换（STFT）得到复谱。跨注意力特征融合（CAFF）把各模态时频点投影为 16 维词元，以 AC 为查询、沿频率 4 倍池化的 BC 为键值做帧内多头交叉注意力；查询-键相似度只负责检索 BC 上下文，不设硬阈值。融合阶段拼接 AC、BC 与 AC 对齐的上下文，由 sigmoid 门控 α 和受 ±0.25 限制的二通道残差 γ 逐时频组合，不依赖余弦相似度判定。并行的帧级说话人嵌入（FSE）提取器把 80 个 20–2000 Hz 的 BC 对数梅尔（log-Mel）频带经 4 个因果残差块映射成 192 维逐帧嵌入；重建骨干在频率门控循环单元（GRU）后拼接该嵌入，经单向时间 GRU、5 级亚像素解码和复数音频解码恢复波形。训练时，重建损失约束压缩幅度、复谱和时域波形，加性角度间隔 Softmax（AAM-Softmax）说话人损失只在目标语音活动帧上监督 FSE；推理不更新参数，也不需要说话人类别查询。

**关键实验与核心代价：** 在由 ABCS 与 ESMB 构造的 13 个等权测试条件上，FocusMe 的平均 PESQ（感知语音质量评估，越高越好）为 2.48，高于 DCCRN 的 2.29；平均 CER（字符错误率，越低越好）为 17.03%，低于 MBENet 的 21.65%。平均 STOI（短时客观可懂度，越高越好）为 0.88，高于 DCCRN 的 0.86；平均 DNSMOS（预测平均意见分，越高越好）为 3.17，与 MBENet 的 3.17 持平，而平均 SI-SDR（尺度不变信噪比，越高越好）为 11.27 dB，低于 MBENet 的 12.60 dB。在信噪比（SNR）为 -15 dB、信干比（SIR）为 -10 dB 的联合干扰条件，FocusMe 的 CER 为 45.50%，低于 MBENet 的 56.46%，但 SI-SDR 为 1.30 dB，低于 MBENet 的 4.34 dB。关键消融中，不含 CAFF 的变体 CER 为 65.15%，不含说话人损失的变体为 51.33%。FocusMe 报告 4.30 M 参数和 1.50 G MACs（乘加操作数）；在 3 s 输入、批大小为 1 的 CPU/GPU 测试中，其 GPU 时间为 6.739 ms，CPU 时间为 250.479 ms。DNSMOS 是预测代理，原文没有受控人工平均意见分（MOS，越高越好）听测。

**适用边界与深读导览：** 主要结果限于 16 kHz、按说话人划分且目标说话人不跨划分、BC 无加性损坏且未做跨模态时延补偿的合成混合，CER 还依赖固定为中文的 Whisper large 转写。真实佩戴附录用约 300 词参考文本报告词错误率（WER，越低越好）：在安静环境下正常佩戴且仅有目标话音时 FocusMe 为 1.07%，与 MBENet 的 1.07% 持平，但高于未处理 AC 的 0.35%。松戴示例中 FocusMe 与对比系统都只能恢复部分片段；作者也承认 BC 表示中的身份信息与同步语音内容尚未分辨，BC 噪声、错位、接触变化、设备更换和真实流式时延仍待系统测试。作者提供在线试听页供对照各系统输出，但缺少受控听者统计；深读时应重点核查 CER 改善与 SI-SDR 落后并存的跨条件权衡，以及无注册条件在真实佩戴退化下能否成立。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/wangmou21/abcs> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/elevoctech/ESMB-corpus> — 链接可访问（HTTP 200）

- 第三方资源：<https://focusme-paper.github.io/FocusMe/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 竞争语音叠加时，骨传导为何不能只当作低频频谱

可穿戴耳机同时记录空气传导（AC）麦克风信号与同步骨传导（BC）振动信号。空气传导带有较完整的宽频语音，并把佩戴者语音、环境噪声和其他说话人混在一起；目标是从混合中恢复佩戴者本人的干净语音。骨传导经头骨和组织拾取同一时刻的佩戴者发声，受空气传播噪声和竞争说话人影响较小，是天然的目标指示；其高频衰减明显，单独使用时清晰度和高频细节有限。

主流路线各有代价。只用骨传导做带宽扩展的 EBEN 需要从有限低中频推断高频，高频内容带有推断成分；空气与骨传导联合融合的 DCCRN、FCN、MMINet、VibVoice、DBMIF、MBENet 能从两者取长补短，其中不少方法把目标身份放在共享表示里隐式学习。基于注册语音的目标说话人提取先用另一段同一说话人的录音构造线索；录音太短或含噪会削弱线索，也增加使用负担。竞争语音与目标都具有语音结构，单靠声学融合仍需决定保留哪一位说话人。

FocusMe 把同步骨传导同时用于两件事：一方面保留为重建补足低中频声学细节的频谱模态，通过交叉注意力与空气传导按频点融合；另一方面从骨传导单独提取逐帧说话人嵌入，用说话人分类损失显式推动身份区分，再把嵌入送进时间重建主干。任务输出是同步骨传导对应佩戴者的语音，干扰语音只加在空气传导混合里，并可与目标重叠；额外注册语音在这一流程之外。该设计的收益依赖骨传导与目标同步，并假定骨传导记录保持原始状态；这一前提也界定了后文的证据边界。

### 两条同步支路如何汇成一段目标语音

#### 一秒钟样本的形状变化

取一段 1 s、采样率 16 kHz 的同步录音作贯穿例子：空气传导与骨传导各有 16,000 个采样点。两路先做短时傅里叶变换（STFT），窗长 32 ms、帧移 16 ms（50% 重叠）、512 点快速傅里叶变换（FFT），得到时间为 \(T\) 帧、频率为 \(F\) 个频点的实部与虚部。原文对边界补帧方式留白，因此这里保留符号 \(T\)；1 s 对应的精确帧数随边界处理而定。骨传导另取 20–2000 Hz 的 80 个对数梅尔频带，作为说话人支路输入。

交叉注意力特征融合（CAFF）汇总两路频谱后输出六通道特征，形状为 \(T\times F\times 6\)；它进入重建编码器后，时间维保持，频率维在五个阶段逐次减半。频率向门控循环单元（F-GRU）在每帧内沿频率建模，随后把同一帧的骨传导说话人嵌入拼入，再由单向的时间向门控循环单元（T-GRU）沿时间汇总。解码器恢复原频率网格并输出 27 个系数图，经频率相关 Sigmoid 和幅度压缩恢复，再与空气传导频谱一起送入复数重建，最后逆短时傅里叶变换（iSTFT）得到与输入同长度的目标波形。

#### 支路汇合、示意图阅读与因果方向

整体图把两条同步支路画在同一条从左到右的链上，阅读时可先追踪六通道融合特征和编码—解码主干，再回到下方骨传导支路看说话人嵌入在何处插入。

![原论文 Figure 1：Overall pipeline of FocusMe. The audio encoder produces AC and BC spectra for CAFF.](/audio-research-portal/images/papers/2612.34137/figure-1-5d73652ac5877866.png)

*论文图 1：双支路语音增强流程：空气与骨传导频谱融合后送入编码—解码主干，骨传导另生逐帧说话人嵌入（原论文 Figure 1）。*

示意图中，空气与骨传导波形先分别变换到频谱并进入 CAFF，融合特征依次穿过 5 级编码器、F-GRU、拼接点、T-GRU 与 5 级解码器；编码器各级经逐点卷积投影成跳跃连接，解码器输出系数图，按原文叙述，上方旁路用于保留空气传导频谱供最后复数重建与iSTFT使用，下方骨传导对数梅尔支路用于单独产生逐帧嵌入并在时间循环前注入；但图中像素的连线实际把上方旁路左端画在x_ac的STFT前输入线上，标为M_bc的下方Log-Mel分支也接在x_ac输入线上、x_bc并未连到该分支，图内起点的标号/连线与原意不一致，需以原文与高清原图复核。最右端输出是目标语音波形；说话人标签或分离时间线属于另外的任务输出。

推理所需的是同步骨传导波形和空气传导混合；新说话人直接使用同步录音，额外注册句留在这套流程之外，训练得到的说话人分类头用于形成区分性嵌入，推理时把逐帧嵌入送入主干。时间方向由因果结构限定：膨胀时间卷积只回看左侧，T-GRU 单向，频率内注意力都发生在同一帧，计算依赖当前及过去时间帧。“因果” 在这里描述计算依赖关系；分块方式、前瞻和首帧延迟属于另一组流式时延参数，需要额外的实现说明。

### 逐频点查询骨传导与门控融合是两步工作

#### 标记化、频率检索与融合的分工

CAFF 先把每种模态整理成适合注意力的标记。对实部、虚部、幅度和幅度的对数压缩四个量，在每个时频点做逐点投影到 16 维，再加位置嵌入并做层归一化，得到 \(T\times F\times 16\) 的标记。实部和虚部保留相位，幅度与对数幅度把强弱尺度显式送给网络；第四个量是对幅度做一加幅度后的自然对数压缩。位置嵌入让同一频点在不同帧中的查询还能识别自己的频率位置。

查询来自空气传导标记，键和值来自骨传导标记；后者先沿频率池化为原来的 1/4，再按每一时间帧做多头交叉注意力。这样空气传导每个频点可以检索骨传导中更紧凑的上下文，而残差连接把查询保持回原来的频率网格。交叉注意力的输出与骨传导原始标记（保留池化前版本）、空气传导标记拼接并归一化；检索负责把相关骨传导上下文搬到空气传导网格上，随后逐频点的融合门控才决定采用多少空气传导、多少骨传导。两个步骤分工不同。

#### 门控混合、有界残差与输出

融合模块分为左半部的逐频点标记化与交叉注意力检索，以及右半部的门控头、残差头和逐频点混合公式。

![原论文 Figure 2：CAFF uses position-augmented tokens to retrieve pooled BC information with AC queries, then fuses…](/audio-research-portal/images/papers/2612.34137/figure-2-eaf5f30039c2421b.png)

*论文图 2：交叉注意力融合模块：空气传导查询压缩骨传导上下文，再逐频点门控混合并加有界残差（原论文 Figure 2）。*

示意图左侧把空气传导和骨传导的实部、虚部展开为四通道特征，经逐点投影、层归一化与位置嵌入形成标记；骨传导键和值沿频率池化后接受空气传导查询，交叉注意力和前馈块都带残差。右侧拼接后送入两个头：门控头给出 0 到 1 的混合比例，残差头先经 Tanh，再由正文的 0.25 系数把修正限制在 ±0.25。示意图在残差头旁标出 Tanh 的 [-1,1] 原始范围，有效修正范围比该示意范围更窄；这一差异应按公式理解。

融合按每个时频点给出一个跨实部、虚部共享的门控值，输出为“门控值乘空气传导频谱加一减门控值乘骨传导频谱”，再加两通道有界修正。门控接近 1 时偏向空气传导，接近 0 时偏向骨传导，修正只允许有限幅度补偿。最终把空气传导原谱、骨传导原谱和融合谱沿通道拼接成六通道。由于骨传导本身高频稀少，这种融合在已有两路证据间选择或补齐，高频恢复继续依靠后续主干和空气传导信息。

### 帧级说话人嵌入怎样注入因果重建主干

#### 逐帧说话人提取器

说话人支路读取骨传导的 80 个对数梅尔频带，在约 20–2000 Hz 范围内保持与主频谱相同的时间帧数。输入先逐点投影到 144 个通道，随后经过四个膨胀因果残差块；深度可分离时间卷积核长为 5，膨胀率依次为 1、2、4、8，左侧填充量随膨胀率增大，使每个输出只依赖当前帧及过去帧。每块包含层归一化、门控线性单元（GLU）和逐点投影，块末做残差相加；输出端再经层归一化和 SiLU 激活投影成 192 维。支路以逐帧方式输出，每一帧得到一个 192 维向量。

#### 编码—解码主干与时间条件注入

重建主干接收六通道频谱，用 5 级因果二维卷积编码。每级卷积核为 4×3、时间步长 1、频率步长 2，并配合批归一化与指数线性单元（ELU）激活；通道宽度依次为 32、64、64、64、128。时间维在各阶段保持，频率维每级减半，到瓶颈处只剩三十二分之一，再由 128 隐藏单元的 F-GRU 在每帧内沿频率建模。展平后，同一帧的 192 维骨传导说话人嵌入被拼到频率特征旁边，交给 512 隐藏单元的 T-GRU 沿时间处理，输出投影回瓶颈维度并做残差相加。说话人条件因此在时间建模之前注入主干，属于主干内部条件。

逐帧说话人嵌入支路的结构可从左侧对数梅尔特征一直读到右侧嵌入矩阵，膨胀残差块的时间方向决定它为何保持帧对齐。

![原论文 Figure 3：The FSE extractor preserves the temporal resolution through causal residual blocks and produces…](/audio-research-portal/images/papers/2612.34137/figure-3-d3b9d680c01fc222.png)

*论文图 3：逐帧说话人嵌入提取：四个膨胀因果残差块保持时间分辨率并输出 192 维帧向量（原论文 Figure 3）。*

示意图从 80 维、\(T\) 帧的骨传导对数梅尔特征出发，先做 1×1 卷积，再串接膨胀率为 1、2、4、8 的四个残差块，最后经层归一化、SiLU、1×1 卷积和再次层归一化，得到 192 维、\(T\) 帧的逐帧嵌入矩阵。下方放大的残差块把层归一化、膨胀因果深度卷积、逐点卷积、GLU、逐点卷积与恒等支路相加，时间长度始终是 \(T\)。这里的矩阵列对应时间帧，每个列向量就是一个供主干拼接的说话人表示。

解码器通过 5 级亚像素卷积把频率分辨率逐级恢复，并用投影后的编码器特征做同分辨率跳跃连接；解码宽度依次为 64、64、64、32、27，末级输出 27 个系数通道。频率相关的可学习 Sigmoid 把系数严格限制在 0 与 2 之间，这些系数连同原始空气传导频谱送入复数重建模块；重建先在 0.3 次幂的压缩域估计目标谱，再做幂次恢复和 iSTFT。5 级步长与跳跃连接保证输出回到原频点数，最终波形长度与输入 1 s 例子中的 16,000 点一致。

从时间依赖看，骨传导残差块与 T-GRU 都只使用当前和过去帧，F-GRU 虽可沿频率双向，却仍局限在单帧内；因此主链只沿时间向前访问。端到端前瞻还取决于 STFT 窗边界、缓存长度以及分块 iSTFT，这些实现参数需要额外的结构说明。

### 联合训练如何同时约束重建误差与说话人区分

#### 重建项与发声帧上的说话人监督

联合目标把语音重建和说话人区分相加。重建部分在压缩幅度、复频谱的实虚部和时域波形三个层面约束输出，其中复频谱项权重为 0.2，幅度压缩指数为 0.3；时域项直接比较恢复波形与干净空气传导目标。说话人部分只在干净空气传导语音经语音活动检测（VAD）判为发声的帧上计算加性角度间隔 Softmax（AAM-Softmax）损失，间隔取 0.2，尺度取 30；它把骨传导帧向量拉向正确训练说话人的单位范数类权重，同时推开其他训练说话人的权重。静音或无人发声的帧留在这项分类计算之外，以免把无身份信息的帧强行归类。

两项损失一起优化交叉注意力融合、重建骨干和帧级说话人提取器。说话人损失直接更新提取器与分类权重；重建损失同时更新主干和融合模块，并穿过注入的说话人向量反传回提取器，使嵌入既可分说话人又对恢复目标有用。分类监督只使用训练集说话人身份；推理时注入骨干的是连续帧向量，类别标签留在训练阶段。原文把嵌入中的“身份分量” 和“同步音素分量” 留作开放问题，两者各自贡献多少尚待研究。

#### 混合准备、训练配置与时间方向

数据来自 ABCS 与 ESMB 的同步空气/骨传导录音，并按目标说话人隔离划分为训练、验证、测试约 120 h、15 h、15 h。原文报告三部分说话人数为 310、38、38，而两个语料介绍分别为 100 位和 287 位，相加为 387 位；两组数字相差 1，这一字面算术出入保留原文数字。所有波形统一到 16 kHz，训练片段为 3 s、即 48,000 点；长于 3 s 随机取连续片段，短于 3 s 左侧随机补零，恰好 3 s 则保持原样。

环境噪声在训练与验证取自 DNS 和 DEMAND，评测取 QUT-NOISE；竞争语音取自 AISHELL-1 与 VCTK，训练、验证和测试的干扰说话人保持分离。信噪比在 −15 至 20 dB、信干比在 −10 至 20 dB 内均匀采样；先做峰值归一化和共同均方根校准，再相对目标功率缩放。若混合峰值超过 0.999，就对混合与目标乘同一因子，使混合峰值低于 0.99；骨传导记录保持原始状态，环境噪声和竞争语音只进入空气传导混合。评测含 13 个信噪比与信干比组合，每组 100 个混合，共 1,300 个。

训练在 8 块 NVIDIA RTX 4090 GPU 上进行 150 个训练轮次，有效批大小 32；优化器为 Adam，初始学习率 0.001、权重衰减 0，训练目标跨 GPU 平均后进入平台且耐心 3 轮时把学习率乘 0.9，并按验证集上尺度不变信号失真比最高的检查点选取模型。训练时沿时间向前计算 3 s 片段，再用反向传播更新参数；推理同样按因果方向前向计算。这里的反向传播属于参数更新过程，和扩散式逆向采样是不同概念；本文流程采用前向因果推断，温度等生成采样参数属于另一类生成配置。推理时的未来时间依赖由结构决定，训练方式提供的是参数更新信息。

### 13 个等权条件下质量、可懂度与转录误差的分化

#### 指标口径与条件级宏平均

评测把 13 个条件等权处理，每个条件 100 个混合，共 1,300 个测试样本；所有系统共享同一说话人隔离划分、同一混合和参考，其中 EBEN 只收骨传导输入，其余系统收空气与骨传导成对输入。附录称所有基线用共同优化器、学习率和轮次在同一划分上重训。SI-SDR（尺度不变信号失真比）看波形，PESQ（参考式语音质量感知评估）看预测质量，STOI（短时客观可懂度）与 ESTOI（扩展短时客观可懂度）看可懂度，DNSMOS 是由人工 MOS 训练出的非侵入预测器，CER（字符错误率）来自 Whisper 中文转录、经简体和标点清理后的字符编辑率。论文报告的内容限于预测指标，正式人工听测的听众人数、置信区间和显著性检验属于另一层证据；因此“感知质量” 的证据是预测指标。

13 个条件的均值采用宏平均：先算各条件指标，再对 13 个条件算术平均；CER 也按 13 个条件级错误率平均，这与把所有参考字符合在一起按总编辑距离相除属于两种口径。

#### 等权均值与最难联合干扰

等权均值上，FocusMe 的 PESQ 2.48、STOI 0.88、ESTOI 0.81、CER 17.03% 为对比系统中最好，DNSMOS 3.17 与 MBENet 的 3.17 并列最高；其 SI-SDR 为 11.27 dB，低于 MBENet 的 12.60 dB 和 MMINet 的 11.44 dB。按 SI-SDR、PESQ、STOI、ESTOI、DNSMOS、CER 顺序，DCCRN 为 9.74 dB、2.29、0.86、0.78、3.11、22.85%，FocusMe 为 11.27 dB、2.48、0.88、0.81、3.17、17.03%，六项都改善。相对 MBENet，FocusMe 的 SI-SDR 较低，PESQ、STOI、ESTOI 和 CER 更好，DNSMOS 相等；领先项集中在感知质量、可懂度和识别准确率。

在最难的 SNR −15 dB、SIR −10 dB 联合条件，FocusMe 的 PESQ 1.59、STOI 0.76、ESTOI 0.64 与 CER 45.50% 领先其他系统，领先项为四项；SI-SDR 上 MMINet 4.63 dB、MBENet 4.34 dB 高于 FocusMe 的 1.30 dB，DNSMOS 上 EBEN 2.92 高于 FocusMe 的 2.63。CER 上，FocusMe 从 MBENet 的 56.46% 降到 45.50%，差 10.96 个百分点；相对 DCCRN 的 62.21%，是 16.71 个百分点或按原文所述 26.9% 的相对降幅。这个条件只含 100 个混合，解读时与 13 个条件的均值分开。

### 联合强干扰消融揭示融合、监督和深度的分别代价

#### 融合模块对照

消融只报 SNR −15 dB、SIR −10 dB 的联合强干扰条件，每组仍为 100 个混合；这组结果与 13 个条件的宏平均属于两套口径。先看融合组：去掉 CAFF 后，SI-SDR 0.47 dB、PESQ 1.47、STOI 0.71、ESTOI 0.57、DNSMOS 2.52、CER 65.15%；改成直接相加，SI-SDR 0.45 dB、CER 72.68%，相比不融合的 0.47 dB 与 65.15% 更差；改成通道拼接，SI-SDR 0.77 dB、PESQ 1.48、CER 52.38%；使用 Wang 等的注意力融合特征（AFF）为 SI-SDR 0.77 dB、PESQ 1.50、CER 48.83%；完整 FocusMe 为 SI-SDR 1.30 dB、PESQ 1.59、CER 45.50%。AFF 与 FocusMe 在报告精度下同为 4.30 M 参数和 1.50 G MACs，二者仍存在明显差距，说明融合结构本身的作用，超出模型规模的影响。

#### 说话人分支、深度与证据边界

再看向说话人条件：去掉帧级说话人提取器后参数量从 4.30 M（百万）降到 3.71 M，乘加次数（MACs）从 1.50 G 降到 1.47 G，但 SI-SDR 0.86 dB、PESQ 1.51、STOI 0.72、ESTOI 0.59、DNSMOS 2.54、CER 62.08%。保留提取器却去掉说话人分类损失时，模型仍为 4.30 M、1.50 G，却只有 SI-SDR 0.98 dB、PESQ 1.54、CER 51.33%，均弱于完整 FocusMe 的 1.30 dB、1.59、45.50%。这区分了两种缺口：骨传导说话人分支缺席，以及分支存在但显式身份监督缺席。

提取器深度从 4 块降到 3 和 2 块时，参数量为 4.24 M、4.17 M，MACs 在报告精度下均为 1.50 G；SI-SDR 依次从 1.30 dB 降到 0.96 dB、0.91 dB，PESQ 从 1.59 降到 1.53、1.52，CER 从 45.50% 升到 54.88%、57.76%。在所测 2 到 4 块范围内，4 块最好；更多层的趋势属于这一范围之外的推断。

这些消融分别隔离了融合方式、说话人分支、分类损失和深度，同时也存在其他变化因素：去掉提取器会同时减少参数和计算，直接相加与通道拼接也会改变特征形状；表中给出的是单条件下的单次训练结果，多随机种子、方差和置信区间在本文结果之外；报告精度下 MACs 相同的变体，其计算量是否完全相等仍取决于保留更高精度的数值。这些结果支持设计部件在该条件下的联合贡献；各机制在全 13 个条件或真实佩戴中的独立份额，需要更多重复实验和按部件分离的对照来量化。

### 计算代价、帧级嵌入结构与真实佩戴记录

#### 计算代价与延迟边界

效率方面，参数量与 MACs 按 1 s、16 kHz 输入统计，推理墙钟则按 3 s 整段、批大小 1、500 次计时统计；两种输入条件需要分别理解。FocusMe 为 4.30 M 参数、1.50 G MACs，DCCRN 为 4.91 M、1.64 G，原文据保留更高精度的数值报告前者少 12.42% 参数和 8.54% MACs。FocusMe 的 CPU 推理为 250.479 ± 3.802 ms、GPU 为 6.739 ± 0.019 ms；在同时使用两路输入的系统里 CPU 最低，整体 CPU 时间仅次于 EBEN；GPU 时间 6.739 ms 位列第三，低于它的有 FCN 的 1.586 ± 0.005 ms 与 EBEN 的 3.883 ± 0.105 ms。

MBENet 的参数量 3.85 M 低于 FocusMe 的 4.30 M，但其 MACs 5.67 G 高于 1.50 G，CPU 638.714 ± 23.619 ms、GPU 11.105 ± 0.132 ms 也慢于 FocusMe。只收骨传导的 EBEN 参数量 1.95 M、CPU 80.150 ± 1.741 ms、GPU 3.883 ± 0.105 ms；FCN 参数量 0.30 M、GPU 1.586 ms，二者与 FocusMe 的输入模态和模型路线不同，这些比较用于呈现各自代价。表中的 ± 波动项按原文报告，其统计定义在原文中留白；它描述重复计时的波动，与置信区间属于不同统计量。整段墙钟时间衡量整段推理耗时，实时因子与首帧延迟属于另一组指标。

#### 训练集之外说话人的帧级嵌入

说话人表示分析取训练集之外的 3 位说话人，各 100 条语音，经训练好的提取器从有效发声帧得到 192 维向量，再用主成分分析（PCA）投到 2 维。K 均值聚类（K-means）只在这二维坐标上运行并指定簇数为 3；真实说话人标签用于事后解释簇，分组过程只依赖二维坐标。两幅子图使用同一批投影点，颜色分别按真实身份和聚类编号独立指定。

两幅散点图共享同一批二维 PCA 点，着色依据分别为 3 位训练集之外说话人的真实身份与 K 均值簇编号。

![原论文 Figure 4：Frame-level BC embeddings from three speakers excluded from training (100 utterances each),…](/audio-research-portal/images/papers/2612.34137/figure-4-b3505474259579ba.png)

*论文图 4：三位未见说话人的逐帧骨传导嵌入经主成分分析投影后的真实身份与三簇聚类对照（原论文 Figure 4）。*

左图按真实身份标为 381、383、386，三个主要点云分别位于左下、右侧和左上；右图按聚类独立着色为 0、1、2，颜色与左图分别指定，但三块区域大体重合，说明 K 均值主要恢复了这三个簇，同时原点附近存在跨簇混合。每点代表一个发声帧，这提供定性的可分性证据；簇纯度、轮廓系数、重复种子稳定性与按说话人加权的误差留待补充。二维 PCA 会压缩距离，因此结论限于这一定性观察。

#### 真实佩戴、运动与失效边界

附录的真实场景证据来自同一地铁录音和若干运动、接触条件，规模属于示例性观察。地铁谱图中，FocusMe 在中频区域保留更清楚的谐波带并压低背景噪声，DCCRN、VibVoice、MBENet 在该区谐波细节较弱，DBMIF 与 MMINet 残留噪声更多；这些判断来自谱图观察。EBEN 只用骨传导，虽然补出更多中高频竖纹，非正式聆听却出现人工感音色变化，提示生成的高频与真实高频存在差距。该段属于定性示例，听众人数和评分分布留待正式主观测试。

运动与佩戴测试以约 300 词参考文本计算词错误率（WER）。仅目标说话人发声时，FocusMe 在步行和触碰耳机时分别取得最低 WER 0.71% 与 2.15%，正常佩戴为 1.07%，与 MBENet 并列，高于未处理空气传导的 0.35%；头部运动时 FocusMe 为 2.86%，高于未处理空气传导和 MBENet 的 2.15%。有竞争语音时，FocusMe 在 4 个条件中最低或并列最低：正常佩戴 4.30%、头部运动 6.81%、步行 3.22%、触碰耳机 4.65%。

佩戴者行走但保持安静时，FocusMe 在谱图上把空气传导中的外部语音谐波大幅压低，只剩弥散残余；这是干扰抑制的定性示例。松佩戴示例中骨传导语音谐波很弱，FocusMe 只能恢复断续片段并削弱若干发声区，DCCRN、MBENet 的输出也呈现残缺语音结构，EBEN 的清晰语音结构很少，说明接触不良是该系统的实际失效边界。

### 清洁骨传导与整段计时留下的部署边界

#### 输入条件、指标与真实场景

首要边界在骨传导输入：主基准的人工构造只把环境噪声和竞争语音加到空气传导，骨传导保持原始同步录音，不加噪也不做时延补偿；因此表格证明的是在这种配对清洁条件下的收益。附录地铁、运动、触碰、松佩戴和静默者是宝贵的真实示例，但样本少、没有正式主观评分或置信区间，松佩戴还出现明显不完整恢复。未来需要系统测试骨传导自身噪声、空气与骨传导时间错位、接触变化、佩戴者运动幅度和更换设备后的泛化。

第二个边界是因果性与流式部署不能画等号。膨胀时间卷积、单向 T-GRU 和逐帧频率注意力说明模型不读取未来时间帧，但前处理 STFT 的窗口边界、缓存、分块 iSTFT 与状态重置并未描述；原文也没有给出端到端前瞻、首帧音频延迟或实时因子。效率表给出的是 3 s 整段在指定 CPU/GPU 上的墙钟均值，不能拿来证明实时通话可用。

第三个边界是表示解释与指标范围：帧级嵌入对 3 位未见说话人呈现出聚类结构，却未量化簇纯度，也未区分说话人身份与同步音素内容；CER 依赖 Whisper 转录与文本归一化，DNSMOS、PESQ、STOI、ESTOI 都是预测或参考式指标，没有正式人工 MOS 的听众人数、区间和显著性。因而结论应表述为在给定数据划分与未见说话人测试中，平均质量、可懂度和中文转录误差改善，而波形 SI-SDR 并非总是最好，最难联合干扰下也仍有 45.50% 的 CER。

#### 复现状态与工程取舍

公开状态需分开看：论文的复现声明只承诺未来公开代码和预训练模型，当前证据不能认定作者代码或权重已经可下载；项目页和 ABCS、ESMB 数据入口当前可达，但属于第三方页面，可达不等于作者产物已发布。独立复现仍需取得成对空气/骨传导数据，按说话人隔离重建划分，准备 DNS、DEMAND、QUT-NOISE、AISHELL-1 与 VCTK 等噪声和干扰源，并在同一训练配置下重训基线。

工程取舍因此很明确：在已能提供稳定同步骨传导的可穿戴设备上，这套设计以 4.30 M 参数和 1.50 G MACs 换取平均质量、可懂度与转录误差收益，并对骨传导信号可靠性高度敏感；没有同步可靠骨传导时，本文证据不足以支持替换常规增强或注册式目标说话人提取。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 同步空气传导与骨传导波形；STFT 使用 32 ms Hann 窗、50% 重叠、16 ms 帧移、512 点 FFT；训练片段为 3 s（48,000 点）；骨传导对数梅尔取 80 个频带、20–2000 Hz；重建幅度压缩指数为 0.3。原文未报告端到端前瞻、TTFA 或 RTF。
- **训练与评测数据**：ABCS 与 ESMB 的同步空气/骨传导录音，加 DNS、DEMAND、QUT-NOISE 噪声及 AISHELL-1、VCTK 干扰语音；按目标说话人隔离划分为训练、验证、测试约 120 h、15 h、15 h；原文报告三部分说话人数为 310、38、38，而来源介绍合计 387 位，存在 1 位的字面算术出入且原文未解释；训练示例为 3 s、48,000 点。
- **算力与训练耗时**：训练使用 8 块 NVIDIA RTX 4090 GPU，训练 150 个轮次，有效批大小 32；推理计时在 Intel Xeon Gold 5320 CPU（2.20 GHz）与单块 NVIDIA GeForce RTX 4090 GPU 上完成，环境为 PyTorch 2.2.2、CUDA 12.1、cuDNN 8.9.2、FP32 且禁用 TF32。
- **核心超参数与配置**：Adam 初始学习率 0.001、权重衰减 0；训练目标进入平台且耐心为 3 轮时学习率乘 0.9。复频谱项权重 0.2；AAM-Softmax 间隔 0.2、尺度 30；CAFF 标记宽 16、4 个注意力头、骨传导频率池化 4 倍、残差界 0.25；逐帧说话人提取器通道宽 144、嵌入 192 维、4 个残差块、核 5、膨胀率 1/2/4/8；主干编码与解码各 5 级，F-GRU 128、T-GRU 512 隐藏单元，系数界为 2。
- **推理速度与部署开销**：4.30 M 参数、1 s 音频的 MACs 为 1.50 G；3 s 整段推理墙钟均值为 CPU 250.479 ± 3.802 ms、GPU 6.739 ± 0.019 ms，± 后波动项的统计定义原文未说明。在同时使用空气与骨传导输入的系统里，FocusMe 的 CPU 时间最低、GPU 时间第二低。原文未报告 RTF、首帧延迟或流式分块延迟。
- **开源产物与协议状态**：论文复现声明只称代码与预训练模型将在未来公开，当前证据未确认作者代码或权重可下载。论文给出的项目页当前可达并可进入样例音频入口；ABCS 与 ESMB 数据链接当前也可达，但属第三方资源，入口可达不等同于作者产物已发布。
- **附录与补充材料要点**：附录补充数据混合、基线、指标定义、13 个条件逐项结果、地铁实录与运动/佩戴测试。实录参考文本约 300 词；含竞争语音时 FocusMe 在四个使用条件下 WER 最低或并列最低，但正常佩戴且仅目标说话人时未处理空气传导的 0.35% 低于 FocusMe 的 1.07%，头部运动时 FocusMe 的 2.86% 也高于未处理空气传导与 MBENet 的 2.15%。松佩戴示例中四个系统恢复均不完整。附录未给正式人工听测置信区间、流式延迟或跨设备时延测试。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.34137v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 13 个等权公开条件下平均 PESQ 为 2.48、STOI 为 0.88、ESTOI 为 0.81 且 CER 为 17.03%，相对 DCCRN 与 MBENet 的相应主指标有明确改善。

- 核心优势：在 SNR -15 dB、SIR -10 dB 联合干扰下 CER 为 45.50%，低于 MBENet 的 56.46%，并给出 CAFF、FSE 及说话人损失的直接消融。

- 核心优势：报告 4.30 M 参数、1.50 G MACs 以及 3 s 输入下桌面 CPU/GPU 计时，相对 DCCRN 和 MBENet 体现一定计算效率优势。

- 主要短板：平均 SI-SDR 为 11.27 dB，低于 MBENet 的 12.60 dB；联合干扰下 1.30 dB 亦低于 MBENet 的 4.34 dB，波形保真度存在明确落后项。

- 主要短板：主观证据依赖 DNSMOS 等预测代理和非正式试听，缺受控人工 MOS、听者人数、置信区间及显著性检验。

- 主要短板：主实验采用 BC 无加性损坏且未补偿跨模态时延的合成混合，真实松戴仅部分恢复，缺系统性的噪声、错位、设备变化和流式时延测试。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
