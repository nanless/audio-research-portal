---
title: "Improving Audio Grounding in Referring Audio-Visual Segmentation via Counterfactual Audio-Text Intervention"
date: 2026-12-30
draft: false
tags: [音视频发声对象分割, 数据增强, 多模态学习, 基准测试]
categories: [论文速递]
description: "CATI 在固定画面下重排同时可听见声源的声学属性并配对匹配表达，MISA 以 MERT 音频编码和两阶段训练提高音频中心查询，但增益受可分离多声源场景、类别覆盖、拒绝规则与缺失部署开销限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44220"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "固定画面中改写声景，让指示分割真正依赖声音"
paper_digest_original_title: "Improving Audio Grounding in Referring Audio-Visual Segmentation via Counterfactual Audio-Text Intervention"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.44220v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44220v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44220v1.pdf"
paper_digest_version_manifest_sha256: "b567c7956b3c372df6e7b277987514110941959bac67653171a1d3abc8e44a3d"
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "数据增强"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CATI 在固定画面下重排同时可听见声源的声学属性并配对匹配表达，MISA 以 MERT 音频编码和两阶段训练提高音频中心查询，但增益受可分离多声源场景、类别覆盖、拒绝规则与缺失部署开销限制。"
paper_digest_reader_sections: [{"heading":"音频被忽略时，视觉与文本仍能给出看似正确的掩码","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"保持画面不变，CATI 改回声景，MISA 学会读取声轨","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从两条干声到可核验的新声景，关键词决定物理变换","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"词元汇入多模态模型，两阶段训练划定更新边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"按所需模态拆分后，收益集中在音频中心查询，也有明确代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"音频与表达一致的反事实配对才是增益来源，分离质量与噪声决定上界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可干预场景、拒绝规则与公开资源共同限定复现边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan"],"name":"Jun-Chuan Chiew"},{"affiliations":["Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan"],"name":"Ching-Chun Huang"},{"affiliations":["Amazon"],"name":"Chien-Yi Wang"},{"affiliations":["Atmanity Inc."],"name":"Yi-Hsuan Tsai"},{"affiliations":["Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan","Reviewed on OpenReview: https: // openreview. net/ forum? id= J8039zf6Ym"],"name":"Wei-Chen Chiu"}]
paper_digest_abstract_sha256: "e7ba782c46410839b654fcc44beaf104d2610ccb04ebd13a8b4ed4a4bdeb2695"
paper_digest_sidecars: {"citation.bib":{"sha256":"c3a974f427c4502ecffe8a8666857d6890b16b24c49e30b2d629f9575b9190a4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44220/citation.bib"},"citation.json":{"sha256":"9dd8a75a4fa888ccf70a574e0bfe0efde5f4b40704379a26d7e547ce6af9c20d","url":"/audio-research-portal/client/papers/2026-12-30/2612-44220/citation.json"},"citation.ris":{"sha256":"77f31d09ae5e781abed4a08519f51eedb91dcf26be7f3189d836eaeb15810c5a","url":"/audio-research-portal/client/papers/2026-12-30/2612-44220/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f50f3577f2600f3e22ec0db0641ee8addf0e31d7c1d3bd7e56eab1c81b5a07d4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44220/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1a8867b09ab1c96b94b1c0a86d3ebb14b14f915d2fbc0489ea7f71777ea21f03"
paper_digest_api_reader_plan_sha256: "a3bf3bb399531f0af5889fdc23c15f5abea3fc3b8cd917975700d6db2ffd439c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9855b96bb62dc906e5b1605ec737a78c5f9fdea19ad98299a5ec40d2d6616379"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2235a482636531ff6043db3de685889e4782d51077cb9e79d706388ecc64e72d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "01a76fc594a2d17aa8a5aaf180792153a7c1745b78f7b0572f4a33bedc7aae3a"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a95df166f96aecbcbf70b7dc00958ec3434a9a3fbf8a73707ea28189bd4ab40e"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 固定画面中改写声景，让指示分割真正依赖声音

> 英文题目：*[Improving Audio Grounding in Referring Audio-Visual Segmentation via Counterfactual Audio-Text Intervention](https://arxiv.org/abs/2612.44220v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.5/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 10.0/10 | 可复现 7.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Jun-Chuan Chiew：Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan
- Ching-Chun Huang：Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan
- Chien-Yi Wang：Amazon
- Yi-Hsuan Tsai：Atmanity Inc.
- Wei-Chen Chiu：Department of Computer Science, National Yang Ming Chiao Tung University, Taiwan；Reviewed on OpenReview: https: // openreview. net/ forum? id= J8039zf6Ym

## 📌 核心摘要

**问题与瓶颈：** 指代音视频分割（Ref-AVS）要求模型根据视频、声音和自然语言表达分割被指代物体。部分表达取决于“最响”“节奏最快”或“持续时间最短”等声学关系，模型却可能借视觉—文本共现直接猜出掩码，使总体分割分数掩盖音频接地是否真正生效；原文因此强调应检验模型是否依赖声学证据，而不只比较综合分割分数。

**核心思路与方法架构：** CATI 是一种以数据为中心的反事实增强流程：固定同一视频的视觉帧，在可分离的并发声源之间干预响度、节奏、时长或发声状态，再与符合干预后声学关系的表达配对，形成反事实训练样本；它先做源分解，再操控声学状态，最后重组并核验关系，使同一画面和相近模板在不同样本中对应不同目标。模型侧的 MISA 在 Sa2VA-1B、InternVL2.5-1B 与 SAM 2 的分割链路上引入 MERT 音频编码器，先以 AudioCaps 和 MusicQA 的音频描述任务对齐声学表示，再用 Ref-AVS 样本及 CATI 反事实样本做音频条件指令微调；当指代对象不可得时，模型学习输出文本拒绝，而不是接受全零掩码监督。论文另建 C-Ref-AVSBench，排除与训练共享来源视频的片段，并按表达所需证据分为 Audio-Centric、AV-Grounded 与 Visual-Centric 子集，同时设置固定画面、改变声音以改变目标的反事实成对测试及音频扰动测试。

**关键实验与核心代价：** 在 C-Ref-AVSBench 的 Audio-Centric 子集、单次训练主结果中，MISA + CATI 的 J&F（Jaccard 指数与 F-score 的平均值）为 86.4 ± 3.7，高于 MISA 的 81.7 ± 4.7；同一评测的 C-Ref-AVSBench 整体 J&F 为 84.8 ± 2.4，高于 MISA 的 83.2 ± 2.7。在数据侧增强对照中，C-Ref-AVSBench 的 Audio-Centric 子集上 CATI 的 J&F 为 86.4 ± 3.7，高于标准信噪比（SNR）增强的 83.2 ± 4.6。跨数据集评测采用 MS3 子集和固定提示“The sounding object”，MISA + CATI 的 J、F 分别为 58.0、72.5，分别高于最强可比基线 OISA-1B 的 45.7、60.7；在 MS3 固定提示下相对 MISA，MISA + CATI 的 J、F 分别从 40.7、64.4 提高到 58.0、72.5。C-Ref-AVSBench 的 Audio-Centric 子集消融中，完整 SD + SM + CC 的 J&F 为 86.4 ± 3.7，高于仅做源分解（SD）的 83.7 ± 4.2、状态操控配合原始表达的 80.6 ± 4.8 以及配合随机表达的 77.2 ± 5.2；与 MISA + CATI 使用相同梯度步数的 MISA 在该子集上的 J&F 为 80.8 ± 4.7，低于 86.4 ± 3.7。反事实成对测试规模很小，MISA + CATI 的翻转率高于 MISA 与 SimToken。工程上，CATI 还需额外源分离、属性干预、重组与关系核验，且未给出延迟、显存或实时率（RTF ↓）数值。

**适用边界与深读导览：** 反事实样本的构造至少需要两个同时发声且可分离的对象，因此 CATI 的增益以可分离并发声源和可靠分离前端为前提；原文指出源分离质量会限制其效果，在不具备并发可分离声源或分离失败的场景，这一流程的作用未获验证。MS3 使用单一固定提示，只检验声源定位，不能据此判断模型对响度、节奏等声学属性的辨别能力。静音输入下 MISA + CATI 对 Audio-Centric 查询全部拒绝，但换入与画面不符的声音时并不拒绝，说明其拒绝规则主要响应声学证据缺失，尚不能判断声音与场景是否一致；该规则也会作用于不需要音频的表达。深读时应重点核查反事实样本是否真正隔离声学关系而非引入分离伪影或模板线索，并关注小规模反事实成对测试及多随机种子下配对增益的稳定性。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/kyoyachuan/MISA_CATI> — 链接可访问（HTTP 200）；含权重文件（.pth），许可证：apache-2.0

- 代码相关资源：<https://github.com/bytedance/Sa2VA> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

- 代码相关资源：<https://github.com/GeWu-Lab/Ref-AVS> — 链接可访问（HTTP 200）；许可证：MIT

- 代码相关资源：<https://github.com/Exgc/OmniSep> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 代码相关资源：<https://github.com/kyoyachuan/CATI> — 链接可访问（HTTP 200）；许可证：MIT

- 数据相关资源：<https://huggingface.co/datasets/kyoyachuan/CATI_audio> — 链接可访问（HTTP 200）；许可证：apache-2.0

- 数据相关资源：<https://huggingface.co/datasets/mu-llama/MusicQA> — 链接可访问（HTTP 200）；许可证：mit

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频被忽略时，视觉与文本仍能给出看似正确的掩码

指示音频—视觉分割（Ref-AVS）要求模型同时读取视频帧、声轨和一句自然语言，再输出被指向物体的逐帧掩码。输入由视觉 \(V\)、音频 \(S\) 与表达 \(E\) 共同条件化，目标是掩码序列，记为 \(M\)。查询所需证据可分为几类：例如“发出最低声音的物体” 和“节拍最快的物体” 依赖声学属性；“由男子演奏的发声物体” 还含人物、动作或位置线索；“穿黑衣服的物体” 可从视觉与文本判断。

观察数据常让视觉与表达已足以确定目标。乐器名与画面中的乐器一致时，模型可以绕过音频直接选物；画面只有一个显著发声源时，声音提供的额外信息有限。用条件互信息衡量，下标 \(D\) 表示观测训练分布，\(H\) 表示条件熵；音频的理想贡献是 \(I_D(M;S|V,E)=H_D(M|V,E)-H_D(M|V,E,S)\)。当视觉与表达已决定目标时，前一项很小，音频降低后一项的空间也小，模型便能逼近只依赖视觉与表达的捷径。

单一总体分数容易掩盖模型是否真正使用声音。原文指出，已见测试片段中约 60% 与训练片段共享源 YouTube 视频标识；不少片段又只有一个显著声源，总体成绩可能被视觉记忆和文本先验抬高。常规音频增强或思维链若保持目标掩码不变，其扰动范围有限。于是需要改变目标结果的数据干预，并把表达按所需模态拆开评测。

### 保持画面不变，CATI 改回声景，MISA 学会读取声轨

#### 反事实条件互信息为何会上升

CATI 从同一视频构造不同配对：视觉帧保持不变，目标掩码取自该次构造的原对象，只改写声轨，让该次构造的原目标声源满足“最响”“最快” 或“最长” 等关系、参考声源不满足该关系，再抽取与该关系匹配的模板表达。这样，同一画面和同一种表达模板会分别与不同目标掩码共同出现；视觉与文本对目标的确定度下降，声音则能消解歧义。原文据此论证，观察集与反事实集联合后，给定视觉和文本的音频信息量上升，训练在这批数据的并集上最小化指示损失。

关键在于配对之间目标会随声轨改变。CATI 保留或外部取样出至少两条声源，再重新分配音量、节拍或时间关系；对“发声/静音” 情形则改变某个声源是否存在。单条生成样本保留原目标掩码，而与另一条同模板样本比较时，正确答案随声轨改变，视觉与表达由此让位于声音消歧。

#### CATI 与 MISA 的分工

CATI 位于训练前的数据构造阶段，输出新的音频—文本—掩码配对；MISA 位于模型学习阶段。MISA 以 Sa2VA-1B 为骨架，保留视觉编码器、两层视觉投影器、多模态大语言模型、两层分割提示投影器和 SAM 2；另加 MERT 音频编码器与两层音频投影器，让音频词元进入同一语言模型序列，再用生成的分割词元提示 SAM 2 解码器。

CATI 从原始样本切出目标干声与参考干声，按关键词改写状态，再混合并抽取与新声景一致的表达；声源拆分、状态改写与反事实重组 3 个阶段从左到右串联：源分解输出目标/参考干声，状态改写接收两路干声，反事实重组再生成新样本，并非三条并行支路在末端汇合。原始视觉帧与目标掩码沿底部路径原样保留，因此变化集中于声轨和表达配对。

![原论文 Figure 3：CATI. Given the Ref-AVS dataset D, we manipulate the audio modality and sample a matched…](/audio-research-portal/images/papers/2612.44220/figure-3-9a2237a390d770f0.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 3：反事实音频—文本干预的三阶段流程：声源拆分、状态改写、混合与表达配对（原论文 Figure 3）。*

左侧原始样本保留视觉帧、目标掩码与混合音频；蓝色区域先把声轨分为目标与参考两条干声，来源可以是人声与非人声分离，也可以是从 MUSIC21 按类别取独奏音频。黄色区域把两条干声分别送入音量缩放、节奏拉伸、时间掩蔽或发声/静音变换，红色区域再混合并从模板选择符合新声景的表达。底部箭头说明视觉帧与目标掩码保持不变，生成结果替换声轨和文本，供训练集与原始数据共同使用。

### 从两条干声到可核验的新声景，关键词决定物理变换

#### 声源拆分：分离与外部独奏取样

给定训练样本 \(d=(d^{(v)},d^{(m)},d^{(s)})\)，三个上标分别表示视觉帧、目标掩码序列与声轨；CATI 用掩码所属类别确定目标类别，再从同一视频的其他类别中选一个参考类别，并随机采样一个关系关键词。若场景属于人声与非人声可分的类型，就用 ht-demucs 把原声轨拆成两条干声；目标对应人声时取人声为目标干声、非人声为参考干声，反之交换。

多乐器混合难以直接分离时，则按目标类别与参考类别从 MUSIC21 取相应独奏录音，作为两条干声。这里的“取样” 指按类别检索并取出波形；两条干声随后进入物理变换，再由混合波形形成新训练样本。MISA 中的跨模态融合发生在另一处，即视觉、音频与文本词元进入同一个多模态语言模型序列。

#### 四类状态操作与混合

音量缩放给波形乘一个正系数 \(α\)，即改写后的信号等于 \(α\) 乘原信号。对“最响”，目标干声的 \(α\) 从 1.25 至 1.5 均匀采样，参考干声从 0.3 至 0.5 采样；对“最低”，两者范围对调。节奏拉伸先做短时傅里叶变换（STFT）与相位声码器，再做逆变换；它把时长 \(T\) 映射为 \(T/γ\) 并保持频谱内容，\(γ>1\) 表示节拍更快，“最快” 与“最慢” 也使用上述不对称范围。

时间掩蔽删除随机时间区间；随机起点在可用范围内选取，掩蔽长度先按 1 至 5 s 均匀采样，再乘以采样率得到样本数。“最先” 对参考声源掩蔽开头一段，“最后” 在结尾一段，“最长” 随机删去参考的一段时间而保留目标，“最短” 则删去目标的一段。发声/静音是特殊情形：掩蔽区间为空时整段保留，区间覆盖全段时整段置零；这些操作只做删区段、变速或整段静音，波形方向保持原样。

混合时把两条改写后的干声相加；若两者长度不同，先把较短信号补零到相同长度，混合结果超过单位幅度时再作峰值归一化。每个关键词配有两种表达模板，例如“发出最响声音的物体” 和“音量最高的物体”。节奏拉伸前先裁出 60 s，再保留结果的前 10 s；因为 \(γ≤1.5\)，加速后仍至少有 40 s，足以覆盖固定 10 s 窗口。

#### 构造规模、核验与噪声

CATI 只从 14,113 个 Ref-AVS 训练样本中的 1,874 个出发，其中 710 个走分离路径、1,164 个走外部独奏取样路径；每个可用样本对每个适用关键词生成一条反事实样本，共得到 16,559 条新样本，联合训练集为 30,672 条。这些操作发生在训练前；推理直接使用训练后的模型。

构造后另有一个独立于变换的后验核验器：音量用综合响度（LUFS）比较，节拍用相邻起音间隔中位数的倒数，持续时间与起始位置用基于能量的语音活动检测，只检查目标与参考的顺序是否符合关键词。关键词若只声称“存在或发声”，关联检查就不适用；测量区间太宽时也记为未测试。16,559 条混合中，5.5% 不满足指定关系，另有 9.9% 未测试，后者几乎都是节拍起音率区间过宽的样本；原文保留全部样本，并在后续消融中另测标签噪声影响。

### 词元汇入多模态模型，两阶段训练划定更新边界

#### 1 s 音频与多帧画面的端到端词元路径

设想输入为 1 s 音频、\(K\) 帧画面与一句表达。原文未披露采样率、窗长、帧移或 MERT 输出帧率，因此采样点数与音频词元数 \(L_a\) 保持未知；可确定的是，MERT 与两层音频投影器把波形变成形状为 \(L_a×d\) 的音频词元 \(a\)，\(d\) 为模型隐层维度。视觉分支逐帧处理 \(K\) 帧，得到形状为 \(L_v×d\) 的视觉词元，文本嵌入形状为 \(L_x×d\)；视觉与音频还各有一个形状为 \(1×d\) 的特殊词元。

这些词元按“视觉特殊词元、各帧视觉词元、音频特殊词元、音频词元、文本词元” 的顺序拼成一个序列，送入多模态大语言模型。模型生成形状为 \(1×d\) 的分割词元 [SEG] 嵌入，经两层分割提示投影器送入 SAM 2 解码器；SAM 2 视觉编码器另外处理同一批画面，二者共同输出逐帧掩码，尺寸为画面高乘宽。若表达指向的对象不存在，模型改为生成文本拒绝响应，跳过分割头输出。

因此，音频词元先影响多模态语言模型是否产生 [SEG] 以及产生怎样的提示，再通过 SAM 2 解码器落到每个像素的掩码；音频分支通过语言模型影响分割提示，频谱在这一路径中保持为语言模型侧的条件表示。这里的张量路径与 CATI 的两条干声路径发生在不同时间：前者是训练和推理时的模型前向，后者是训练前的数据构造。

#### 两阶段更新与拒绝监督

MISA 的训练分为音频—文本对齐与音频条件指示微调两个阶段。两阶段的冻结边界由投影器、分词器和解码器是否参与更新区分；音频编码器与视觉编码器承担特征提取，并在两阶段中保持固定。

![原论文 Figure 4：MISA. (a) Audio-Text Alignment: We train the Audio Projector and Text Tokenizer in this stage,…](/audio-research-portal/images/papers/2612.44220/figure-4-54a00931a558f615.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 4）

*论文图 4：MISA 的两阶段训练结构：音频—文本对齐与音频条件指示微调（原论文 Figure 4）。*

上半部分用 AudioCaps 与 MusicQA 的音频描述或问答数据训练音频投影器和文本分词器，其余模块冻结；下半部分在 Ref-AVS 与 CATI 的联合数据上训练，音频投影器、文本分词器、分割提示投影器和 SAM 2 解码器更新，多模态语言模型通过低秩适配（LoRA）更新，MERT、视觉编码器、视觉投影器和 SAM 2 编码器保持冻结。多模态语言模型给出 [SEG] 或文本拒绝，二者分别进入分割解码器和输出端。

第一阶段使用自回归交叉熵损失 \(L_{txt}\)，目标是让“描述音频” 或音频问答把声学表示对齐到语言词元空间。第二阶段再联合分割损失 \(L_{seg}\)，它由二元交叉熵与 Dice 损失组成；若样本有可用参考，记 \(a(d)=1\)，总损失为 \(L_{txt}+L_{seg}\)；若参考不可用，记 \(a(d)=0\)，只计算 \(L_{txt}\)，并让模型输出“No segmentation results available.”。这种路由把“表达指向不存在对象” 与“有对象但分割失败” 区分为不同目标。

训练设置为：对齐阶段 2 轮、学习率 0.0001、每块 GPU 的批大小 4；指示微调 3 轮、学习率 0.00004、每块 GPU 的批大小 1，在 8 块 NVIDIA RTX A5000 GPU 上有效批大小为 8。优化器为 AdamW，精度为 bfloat16；LoRA 秩为 128、缩放系数为 256。权重衰减、学习率调度和随机种子选择规则属于原文未披露项。

#### 推理路径与部署量

推理时，视觉、音频与文本仍按同样顺序组成词元序列；多模态模型生成 [SEG] 时，SAM 2 解码器输出掩码，生成拒绝文本时跳过分割。原文给出的离线视频训练流程为部署指标留出空白；解码温度、采样步数、束搜索设置，以及因果流式、分块窗口、前瞻、缓存大小、吞吐、实时因子（RTF）、首包时延（TTFA）、端到端延迟和显存占用均属待报告范围。

CATI 的分离、外部独奏取样、关键词与状态参数都在构造训练集时采样并写入新样本；反向传播只更新 MISA 中允许训练的模块，ht-demucs、MUSIC21 取样与波形变换属于数据构造步骤。时间操作包括变速、删去区间或整段静音，波形方向保持原样。

### 按所需模态拆分后，收益集中在音频中心查询，也有明确代价

#### 评测切分、泄漏清理与统计口径

原文在 Ref-AVSBench 上评测，正文给出训练集 2,908 个视频、验证集 276 个视频、测试集 818 个视频；测试含已见、未见与空引用子集。主要分割指标为交并比 J、F 分数及其平均 J&F，二者与平均值越高越好；空引用子集报告预测掩码面积与背景面积之比 S，越低越好。多数对比来自单次训练，只有多种子分析对 Sa2VA-1B、MISA 与 MISA + CATI 各训练 3 次。

为减少视觉记忆，C-Ref-AVSBench 删除源 YouTube 视频标识已在任何训练片段出现的测试片段。清理后保留 115 个视频、918 条表达，其中音频中心 308 条、视听联合 432 条、视觉中心 178 条；音频中心还分出音量、时间与节奏子类，分别有 31、62、20 条。原文另抽 100 条表达，在不看规则结果的情况下人工标注，规则与人工标签在其中的 96 条上一致。

表达分类先检查是否含有声音、发声或音频相关关键词；没有就进入视觉中心，有声音词时再检查是否含乐器名、演奏动作或左右位置等显式线索，有则进入视听联合，无则进入音频中心。判定只看表达措辞，与对应视频里实际有几个声源相互独立。

![原论文 Figure 5：Workflow for splitting expressions into Visual-Centric, AV-Grounded, and Audio-Centric subsets for…](/audio-research-portal/images/papers/2612.44220/figure-5-51feb6def3fe1605.png)

*论文图 5：按声音词与附加视觉线索把表达分为三类的判定流程（原论文 Figure 5）。*

这套流程的直接后果是，音频中心描述表达本身是否含足以绕过声音的显式线索，对应场景的物理声源数另计。视听联合表达含声学词，同时提供对象名、动作或方位，模型可凭视觉与文本解决；三类分开有助于识别总体成绩中的声音贡献。

统计口径需要分开看。原文明确说明，原始榜单中的 Mix 列取已见与未见两个子集分数的平均，与合并两组片段后重算相区分；多种子分析表的增益列则先在共享视频上逐样本计算配对差，再对差值取平均。C-Ref-AVSBench 的总体列未说明加权方式，其口径依原文记录保留，宏平均与按样本合并都属于待确认项。原文这些分析所用区间来自对 115 个测试视频的视频聚类自助重采样；涉及多个随机种子的表还把跨种子波动合并进 95% 置信区间的半宽。

#### 主结果、跨数据集与定性例子

所选部分保留原表的多模态融合方法组，以便观察不使用大语言模型的基线在已见、未见、两者的平均以及空引用上的表现；表中 J、F 与 J&F 越高越好，最右的空引用 S 越低越好。原表还以星号和剑号标记不同实现或冻结 SAM 2。

| Method | MLLM Arch. | Seg. Arch. | Seen J | Seen F | Seen J &F | Unseen J | Unseen F | Unseen J &F | Mix (S+U) J | Mix (S+U) F | Mix (S+U) J &F | Null S |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Multimodal-based methods |  |  |  |  |  |  |  |  |  |  |  |  |
| EEMC (Wang et al., 2024) | - | M2F | 34.2 | 51.3 | 42.8 | 49.5 | 64.8 | 57.0 | 41.9 | 58.1 | 50.0 | 0.7 |
| SAM2-LOVE (Wang et al., 2025b) | - | SAM 2 | 43.5 | 51.9 | 47.7 | 66.5 | 72.3 | 69.4 | 55.0 | 62.1 | 58.5 | 23.0 |
| TSAM (Radman & Laaksonen, 2025) | - | SAM | 43.4 | 56.8 | 50.1 | 54.6 | 66.4 | 60.5 | 49.0 | 61.6 | 55.3 | 1.7 |
| AuralSAM2 (Liu et al., 2025) | - | SAM 2 | 56.2 | 61.2 | 58.7 | 68.7 | 74.4 | 71.5 | 62.4 | 67.8 | 65.1 | 6.5 |
| PRIMED (He & Zhang, 2026) | - | SAM 2 | 66.0 | 71.5 | 68.8 | 71.8 | 74.3 | 73.1 | 68.9 | 72.9 | 70.9 | 1.5 |

这批所选融合方法中，PRIMED 的已见、未见与 Mix 列 J&F 分别为 68.8、73.1 与 70.9，高于其余四行，但其空引用 S 为 1.5，高于 EEMC 的 0.7；SAM2-LOVE 的空引用 S 达 23.0，显示分割质量与空引用控制存在差异。原文完整表 1 还列有大语言模型组和 MISA 行，上述比较限于这五行。

按原文完整结果，视觉—文本基线 Sa2VA-1B 在音频中心子集的 J&F 为 77.6%，加入 MERT 的 MISA 提高到 81.7%，再加入 CATI 达到 86.4%。视听联合子集上，MISA 与 MISA + CATI 的 J&F 都是 84.3%；CATI 相对 MISA 把视觉中心分数由 82.9% 变为 83.4%。不过按展示数值，MISA + CATI 的视觉中心 83.4% 仍低于 Sa2VA-1B 的 84.0%，所以“不降低其他子集” 的含义限于相对 MISA 或误差范围，视觉基线的绝对值更高。原始榜单的 Mix 列 J&F 则由基线 82.4% 提高到 83.4%。

跨数据集的 MS3 评测使用固定提示“The sounding object”，并排除 5 个与 Ref-AVSBench 训练集共享的视频；按相同协议比较，OISA-1B 的 J/F 为 45.7%/60.7%，TGS-Agent 为 40.3%/50.2%，SimToken 为 40.5%/56.3%，Sa2VA-1B 为 39.4%/55.1%，MISA 为 40.7%/64.4%，MISA + CATI 为 58.0%/72.5%。固定提示只考察同时发声时的声源定位，音量、节拍或时长属性的区分另由其他评测承担。

这些对照都来自音频中心表达：左组比较声音时长最长与最短，右组比较节拍最快与较慢，每一行是同一查询在 EEMC、MISA 或 MISA + CATI 下给出的掩码。

![原论文 Figure 6：Qualitative results across different expressions within audio-visual pairs.](/audio-research-portal/images/papers/2612.44220/figure-6-f4e3c8dbbda53e4e.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 6）

*论文图 6：两个音频中心查询下 EEMC、MISA 与 MISA + CATI 的分割对照（原论文 Figure 6）。*

在这些展示例子中，EEMC 的掩码偏离查询所需对象，而 MISA + CATI 更贴近目标；同一示例里从 MISA 到 MISA + CATI 的变化被用来说明反事实合成能修正细小声学差异造成的失败。这里展示两个定性例子；置信区间和所有类别的逐例胜率由统计表承担，实例说明补充统计结果。

#### 多种子、配对翻转与音频扰动

为量化训练种子方差，原文把三个主要配置各训练 3 次并取均值；区间半宽同时含视频聚类自助重采样与跨种子项。按 100 分制，MISA + CATI 的音频中心 J&F 为 85.2 ± 4.0，Sa2VA-1B 为 78.0 ± 5.1，MISA 为 81.0 ± 4.4。三者边际区间虽重叠，配对差值更精确：相对 Sa2VA-1B 的收益为 7.2 ± 3.9，相对 MISA 为 4.2 ± 2.9，两者区间均在零上方。

视听联合子集的配对收益分别为 0.1 ± 1.0 与 0.3 ± 1.5，视觉中心为 -0.4 ± 1.8 与 0.1 ± 1.7，区间都跨过零；总体收益为 2.4 ± 1.5 与 1.6 ± 1.3。多种子均值的音频中心 85.2 与单次展示的 86.4 不同，显示单次高分对应的方差范围。

原文还构造了反事实配对集：使用不同的分离前端 OmniSep 与两轮人工筛选，保持同一视频、同一属性词与同一组画面，只改写声轨使正确目标换成另一物体。最终集合含 10 个视频、83 对、166 个样本，其中 6 个视频的源标识出现在训练集之外，共 49 对。只有一对的两个成员各自在目标上都满足 \(J>0.5\) 才计为翻转；等于 0.5 时不计。

全量集上，既有方法的 J&F 在 29.1 至 42.5 之间，翻转率最高为 3.6%；MISA 的 J&F 为 50.2 ± 6.5、翻转率 15.7% ± 9.0%，MISA + CATI 为 66.1 ± 10.2 与 47.0% ± 22.2。无重叠控制上两者翻转率分别为 18.4% ± 15.3% 与 51.0% ± 34.5%，改写表达控制上为 14.3% ± 9.5% 与 38.8% ± 9.3%。配对样本少，绝对翻转率的区间很宽；评测与训练又共用同类状态变换，部分翻转可能来自变换操作本身的线索。

音频扰动测试回答较弱的问题：模型是否至少察觉到声音的缺失或错配。置零条件把波形换成全零，替换条件换成不含场景目标类别的另一视频声轨；敏感度按每条样本与原条件之差计算后再平均。

原始音频下，MISA 与 MISA + CATI 在音频中心子集的 J&F 分别为 81.7 ± 4.7 与 86.4 ± 3.7。置零时，MISA 为 78.6 ± 4.8，敏感度 3.1 ± 2.4，拒绝率 0.0%；MISA + CATI 的 J&F 降到 16.3 ± 3.2，敏感度 70.1 ± 5.0，拒绝率 100.0%。把拒绝按空掩码与原目标计分，正是 MISA + CATI 置零 J&F 只有 16.3 的来源。

替换声轨时，MISA + CATI 的 J&F 为 72.4 ± 5.2，敏感度 14.0 ± 4.4，拒绝率 0.0%；它在视觉上看似合理的对象上仍能返回掩码。原文还指出，除 TGS-Agent 在置零时变化 15.1 外，其他既有方法在两种扰动下变化都小于 6 J&F，说明它们的音频中心分数很少随声轨内容改变。

这些扰动表明模型察觉到声音缺失或不一致；按声音内容选对目标由前面的配对翻转测试进一步检验。静音下 100.0% 的拒绝率反映声学存在性判断，查询类型判断的边界还要结合空引用监督来源看。

### 音频与表达一致的反事实配对才是增益来源，分离质量与噪声决定上界

#### 对齐数据、音频编码器与拒绝路由

音频词元进入语言模型前先做音频—文本对齐。所选表比较不加对齐数据、只用 AudioCaps、只用 MusicQA 与两者同用时的音频中心及总体 J&F；每格是 95% 视频聚类自助区间半宽。

| AudioCaps | MusicQA | Audio-Centric | Overall |
| --- | --- | --- | --- |
|  |  | 77.8 ± 5.5 | 80.9 ± 2.9 |
| ✓ |  | 83.6 ± 4.5 | 82.1 ± 3.1 |
|  | ✓ | 82.8 ± 5.1 | 81.6 ± 3.1 |
| ✓ | ✓ | 86.4 ± 3.7 | 84.8 ± 2.4 |

两者同用时的音频中心 86.4 ± 3.7 与总体 84.8 ± 2.4 在展示四行里最高；只用 AudioCaps 为 83.6 ± 4.5 与 82.1 ± 3.1，只用 MusicQA 为 82.8 ± 5.1 与 81.6 ± 3.1，不加对齐数据为 77.8 ± 5.5 与 80.9 ± 2.9。这里比较的是同一 MISA 的不同对齐数据组合；音频编码器的领域差异与表示能力由后文消融分开。

原文的编码器消融还比较 BEATs、Whisper 与 MERT；MERT 的音频中心高于二者，而 MERT 在音乐上预训练、基准中音乐样本占重要部分，所以这项比较同时包含预训练领域与表示能力。后文类别细分显示，MERT 相对 BEATs 的音频中心优势主要集中在音乐类别，在人声等类别另有取舍。

拒绝监督的比较固定都使用 CATI，只改变参考不可用时对分割解码器的处理方式，因此它隔离的是拒绝路由机制，空引用改善由 CATI 单独带来。

| Rejection Supervision | C-Ref-AVSBench Audio-Centric J &F | Overall | Ref-AVSBench Null S |
| --- | --- | --- | --- |
| Without | 82.3 ± 4.4 | 83.8 ± 2.5 | 1.3 ± 1.2 |
| With (Ours) | 86.4 ± 3.7 | 84.8 ± 2.4 | 1.3 ± 1.2 |

两行都已使用 CATI，且空引用 S 同为 1.3 ± 1.2；音频中心从无拒绝路由的 82.3 ± 4.4 提高到 86.4 ± 3.7，总体从 83.8 ± 2.5 提高到 84.8 ± 2.4。空引用成绩的改善来自 CATI 本身：原文报告未用 CATI 的 MISA 空引用 S 为 7.0，加入 CATI 后为 1.3。

原文还指出，用全零掩码监督解码器也能得到 S=1.3，代价是可见对象性能，在音频中心损失 4.1 J&F；把不可用引用路由到文本拒绝能保留空引用控制并避免这项代价。该结论来自空引用样本和音频中心结果，适用范围限于这些条件，静音或错配声轨下的通用拒绝能力另行检验。

#### 数据方案对照与步数匹配

所选数据方案表保留 MISA 原训练方案、与 MUSIC-AVQA 联合训练，以及加入 TGS 生成思维链数据三行，分别给出 C-Ref-AVSBench 与 MS3 分数。

| Method | C-Ref-AVSBench (J &F) Audio-Centric | Overall | MS3 J | MS3 F |
| --- | --- | --- | --- | --- |
| - | 81.7 ± 4.7 | 83.2 ± 2.7 | 40.7 ± 8.4 | 64.4 ± 7.2 |
| Joint Training Datasets |  |  |  |  |
| w/. MUSIC-AVQA (Li et al., 2022) | 77.0 ± 5.1 | 80.7 ± 2.9 | 47.3 ± 8.6 | 63.6 ± 7.8 |
| Chain of Thought (CoT) |  |  |  |  |
| w/. TGS Generated (Zhou et al., 2025) | 82.7 ± 4.8 | 84.2 ± 2.5 | 30.8 ± 7.9 | 46.7 ± 8.1 |

MISA 原方案为音频中心 81.7 ± 4.7、总体 83.2 ± 2.7、MS3 的 J/F 为 40.7 ± 8.4 与 64.4 ± 7.2；联合 MUSIC-AVQA 后音频中心降到 77.0 ± 5.1，MS3 的 J 升到 47.3 ± 8.6 而 F 为 63.6 ± 7.8；加入 TGS 生成数据后音频中心为 82.7 ± 4.8，但 MS3 退到 30.8 ± 7.9 与 46.7 ± 8.1。3 种方案各有取舍，最优方向随指标变化。

原文完整表 9 还含标准音频增强、重加权与 CATI 分段结果；本表范围限于所列三行，其余行的优劣见完整表。正文报告其中混响或信噪比扰动、过采样等方案只带来有限或不一致改善。

完整 CATI 的音频中心为 86.4 ± 3.7、总体 84.8 ± 2.4，MS3 为 58.0 ± 7.5 J 与 72.5 ± 7.2 F；保留合成的音频混合却随机配表达时，音频中心降到 77.2 ± 5.2，MS3 的 F 降到 63.9 ± 7.7。只加入源拆分数据为 83.7 ± 4.2，加入原表达的状态改写为 80.6 ± 4.8。这说明仅增加声学多样性不够，声学状态与表达必须一致；固定同一表达时预测是否随声轨改变，由配对测试单独回答。

步数匹配消融用重复原数据补足优化步数；MISA 步数匹配版在音频中心为 80.8 ± 4.7、总体 83.2 ± 2.8，低于 MISA + CATI 的 86.4 ± 3.7 与 84.8 ± 2.4，说明收益与更多梯度步分开。

架构扫描同时改变音频编码器、分割骨干与多模态模型时，CATI 在各配置都提高音频中心分数；多组件同时变化使单独贡献的归因受限，原文据此只主张 CATI 效果跨配置一致。

#### 源分离、标签噪声与表达改写

CATI 能改对声学关系的前提是干声足够干净。源拆分消融中，SoloAudio 得音频中心 83.1 ± 4.4、总体 82.8 ± 2.7，OmniSep 为 81.1 ± 4.7 与 82.1 ± 2.9，SAM-Audio 在音乐源上为 77.7 ± 4.9 与 81.0 ± 2.9，在全部声源类型上为 77.6 ± 5.5 与 81.3 ± 3.0；只用人声与非人声分离的 ht-demucs 已得 85.0 ± 4.2 与 84.1 ± 2.8，再加 MUSIC21 独奏取样为 86.4 ± 3.7 与 84.8 ± 2.4。高密度重叠会让通用分离器成为瓶颈，而音乐与人声恰好是 ht-demucs 较擅长的域。

标签噪声消融以核验后的 5.5% 为基准，再随机错配更多表达；这里的“相对差” 先从 5.5% 条件逐样本求差再平均，正值表示比基准差。0% 时音频中心 86.2 ± 4.2、差 0.2 ± 1.8；10% 时 84.8 ± 4.2、差 1.6 ± 2.0，原文判断 10% 以内的差都包含零；30% 时降到 83.0 ± 4.9、差 3.4 ± 3.1，从这一水平开始退化明显；100% 随机表达时为 77.2 ± 5.2、差 9.2 ± 3.3。核验器独立于变换，人工听测与完美标签源属于更高标准；当前结果给出流程可容忍的噪声量级。

表达改写方面，原文用 Gemini 3 把同一声学属性换成更复杂、更多样的措辞，例如把“节拍最快” 改为“最迅速的声学脉动”。MISA + CATI 的音频中心从 86.4 ± 3.7 变为 81.8 ± 4.3，仍高于改写表中 Sa2VA-1B 的 72.3 ± 5.8、Sa2VA-1B 加 BEATs 的 75.3 ± 5.4 与 MISA 的 75.0 ± 5.2，说明其鲁棒性延伸到训练模板的表面词形之外。

与之不同，R2-AVSBench 把声学属性换成世界知识描述；原文报告 MISA 的音频中心为 80.0 ± 6.8、总体 61.6 ± 5.4，而 MISA + CATI 为 77.4 ± 6.9 与 60.7 ± 4.8，增益为负值。CATI 干预的是相对声学属性，功能或外观知识推理属于另一类任务；两类“改写” 含义不同。

### 可干预场景、拒绝规则与公开资源共同限定复现边界

#### 受益条件与适用边界

CATI 要成立，场景中至少要有两个同时发声且能分离的标注对象；只有单一持续声源时，重排声源关系缺少操作对象。原文报告已见视频中 63.7% 至少有 2 个同时发声的标注对象，未见视频只有 19.7%。在未见类别上，Sa2VA-1B、MISA 与 MISA + CATI 的音频中心 J&F 分别为 85.7 ± 3.0、84.9 ± 3.0、85.7 ± 3.3，总体分别为 85.1 ± 2.4、85.1 ± 2.2、85.2 ± 2.6；视听联合与视觉中心子集也没有 CATI 的可测增益，差值区间较宽。

按声源类别看，收益随可合成领域集中。音频中心子集中，MISA 到 MISA + CATI 在音乐样本上由 76.0 变为 82.3，在人声样本上由 82.4 变为 95.1；机器样本为 86.8 到 87.4，动物子集只有 10 条样本且由 97.6 变为 94.7，区间很宽，一致提高的证据有限。静态物体的音频中心样本数为 0。CATI 主要用音乐与人声构造，因此增益与源分离质量、场景中同时声源比例相关，外推到所有声学事件需要额外验证。

#### 拒绝规则按声学存在性触发

拒绝监督只在空引用样本上学习，而 Ref-AVSBench 的空引用样本来自静音场景中的音频相关表达。因此，学到的规则主要取决于“有没有检测到声学存在”，对查询类型的区分较弱。原文附录指出，在静音输入下，MISA + CATI 不只拒绝音频中心查询，也会拒绝本应仍可按视觉分割的视觉中心与视听联合查询；换成场外声轨时，它又不拒绝任何查询。

这说明静音时 100.0% 的拒绝率反映的是声学存在性检测，查询类型理解需另行判断；替换声轨时返回看似合理的对象，也说明模型检测到了声音，声音与场景是否一致则需进一步检验。原文提出的修正是把声学缺失与查询类型共同作为拒绝条件，并在训练中加入“静音但目标仍可见” 的视觉中心样本，同时保留其掩码监督，即仍令 \(a(d)=1\)。这项工作尚待未来完成，当前版本适合作为声学缺失检测的基线，通用无引用检测需要扩展。

#### 复现资源、依赖与工程选型

复现训练至少依赖 Ref-AVSBench 划分、AudioCaps、MusicQA、MUSIC21 独奏录音、ht-demucs 分离、librosa 波形变换与 8 块 NVIDIA RTX A5000 GPU；反事实配对测试还要额外使用 OmniSep 分离和两轮人工筛选，而且采样参数与人工判断会让每次流程得到不同实例。这些数据、分离器和人工步骤共同构成复现条件，单独运行模型权重只覆盖模型侧。

资源方面，作者模型 kyoyachuan/MISA_CATI、代码 kyoyachuan/CATI 与数据集 kyoyachuan/CATI_audio 当前可用；CATI 代码说明文档仅部分覆盖，安装、训练、推理与全部表格的一键复现仍需补充。Sa2VA、Ref-AVS 与 OmniSep 是论文提到的外部依赖；模型权重可下载、代码可访问与系统可直接运行分别对应不同环节。

若目标是区分同时可分离声源中的音量、节拍或时长，CATI 有明确针对性；若目标是单声源检测、未见类别迁移、知识型表达，或静音下仍需保留视觉分割，则应对照同时声源比例、类别覆盖、拒绝边界及原文未披露的推理成本进行工程选型，总体 J&F 只构成一项依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、声道数、帧率或帧移、码率、前瞻窗口、延迟、实时因子或音频格式。CATI 的节奏拉伸先裁 60 s 再取前 10 s；时间掩蔽长度从 1 至 5 s 乘以采样率后均匀采样；混合前较短信号补零，超过单位幅度时作峰值归一化。
- **训练与评测数据**：使用 Ref-AVSBench 的训练、验证与测试划分，正文给出训练集 2,908 个视频、验证集 276 个视频、测试集 818 个视频；音频—文本对齐阶段使用 AudioCaps 与 MusicQA；CATI 从 Ref-AVS 训练集 14,113 个样本中的 1,874 个构造 16,559 个新样本，联合训练集为 30,672 个样本。
- **算力与训练耗时**：全部实验使用 8 块 NVIDIA RTX A5000 GPU；音频—文本对齐训练 2 轮，指示微调 3 轮；原文未披露总 GPU 小时、能耗或单卡吞吐。
- **核心超参数与配置**：使用 AdamW 优化器与 bfloat16 精度；对齐阶段学习率 0.0001、每块 GPU 批大小 4；微调阶段学习率 0.00004、每块 GPU 批大小 1，8 卡有效批大小 8；LoRA 秩 128、缩放系数 256；两层多层感知机投影器；音频编码器为 MERT；幅度与节奏因子范围为 1.25 至 1.5 或 0.3 至 0.5。
- **推理速度与部署开销**：原文未披露实时因子、首包时延、端到端延迟、吞吐、显存占用、采样步数或可训练参数量；模型以 Sa2VA-1B、InternVL2.5-1B 与 SAM 2 为骨架，名称中的 1B 不能替代总参数量核验；也未说明因果流式、分块窗口或缓存方案。
- **开源产物与协议状态**：作者模型 kyoyachuan/MISA_CATI、代码 kyoyachuan/CATI 与数据集 kyoyachuan/CATI_audio 当前可用；代码说明文档仅部分覆盖，尚未确认可一键完成训练、推理或全部表格复现。Sa2VA、Ref-AVS 与 OmniSep 是论文提到的外部仓库。
- **附录与补充材料要点**：附录给出 CATI 构造与核验、10 s 音频处理、训练超参、反事实配对集的 OmniSep 分离与两轮人工筛选、视频泄漏统计、标签噪声与步数匹配消融、源分离方法比较、架构比较、类别细分、R2-AVSBench 评测及限制；配对测试集含 10 个视频、83 对、166 个样本。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.44220v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 C-Ref Audio-Centric 上以 86.4±3.7 高于 MISA 的 81.7±4.7，并凭步数匹配、随机表达及改写表达等对照支持声学与表达配对带来的收益。

- 核心优势：CATI 固定视觉上下文并改变可分离声源的响度、节奏、时长或发声状态，同时配套排除共享来源视频并按证据模态拆分的 C-Ref-AVSBench。

- 核心优势：MS3 零样本 J/F 达到 58.0/72.5，高于 OISA-1B 的 45.7/60.7，也较 MISA 的 40.7/64.4 明显提升。

- 主要短板：MISA+CATI 并非全指标最优：Visual-Centric 为 83.4，低于 Sa2VA-1B 的 84.0；Null S 为 1.3，高于 EEMC 的 0.7 与 SimToken 的 1.2；R2 改写集也低于 MISA。

- 主要短板：反事实成对测试仅含 10 个视频、83 对，翻转率 47.0±22.2 且非重叠控制为±34.5，并与训练共用状态操作算子，可能混入操作线索。

- 主要短板：CATI 依赖至少两个可分离并发声源，Unseen 增益未获验证，且需额外源分离、重组与核验，而延迟、显存和 RTF 均未实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
