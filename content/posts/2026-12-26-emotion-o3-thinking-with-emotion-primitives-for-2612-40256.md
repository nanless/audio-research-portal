---
title: "Emotion-o3: Thinking with Emotion Primitives for Multimodal Emotion Reasoning"
date: 2026-12-26
draft: false
tags: [音视频理解, 多模态情感极性分析, 多模态学习, 强化学习, 基准测试]
categories: [论文速递]
description: "论文把情绪判断拆成带时间区间、关键帧、边界框和声学区间的情绪原语，用探索—观察—推理链连接证据与标签，并通过监督微调与分组相对策略优化提升定位、忠实度和九数据集平均；收益依赖专家核验数据与整段输入流程，部署时延与部分训练设置仍有限，代码和模型权重目前尚未确认公开可用。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40256"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用情绪原语把多模态情感推理落到可核验的时空证据"
paper_digest_original_title: "Emotion-o3: Thinking with Emotion Primitives for Multimodal Emotion Reasoning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40256v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40256v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40256v1.pdf"
paper_digest_version_manifest_sha256: "e51b2d305e8339d3c13d9dcfc9264b9bee58695b25ac6784f9f8ae25f1c4911e"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把情绪判断拆成带时间区间、关键帧、边界框和声学区间的情绪原语，用探索—观察—推理链连接证据与标签，并通过监督微调与分组相对策略优化提升定位、忠实度和九数据集平均；收益依赖专家核验数据与整段输入流程，部署时延与部分训练设置仍有限，代码和模型权重目前尚未确认公开可用。"
paper_digest_reader_sections: [{"heading":"情感判断的困难在于证据分散，而文本推理链没有把证据钉在时空位置","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Emotion-o3 的主流程：探索原语、裁剪观察、只用局部证据推理","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"情绪原语的数据构造、候选定位与匹配阈值","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"监督微调先教结构，分组相对策略优化再用可用观察门控奖励","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"定位与情绪识别的收益成立在何种比较口径下","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示观察阶段、时间表示与推理路径各有作用，也存在反向项","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可复现边界与部署代价：证据更可查，但流程仍为整段输入且公开范围有限","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Science and Technology of China"],"name":"Bowen Zeng"},{"affiliations":["University of Science and Technology of China"],"name":"Sitai Ye"},{"affiliations":["University of Science and Technology of China"],"name":"Peipei Song"},{"affiliations":["University of Science and Technology of China"],"name":"Beier Zhu"},{"affiliations":["University of Science and Technology of China"],"name":"Xun Yang"}]
paper_digest_abstract_sha256: "83812e780e415d924022dbbb5d92721434e0addd0237b644ecfe468b0f11707a"
paper_digest_sidecars: {"citation.bib":{"sha256":"95c8fc630ed53e0bd4ce0c2ff9502192dd5407847818469273f0f0b00861fd41","url":"/audio-research-portal/client/papers/2026-12-26/2612-40256/citation.bib"},"citation.json":{"sha256":"8d3fccecfeb1024145c2f16f459dba420beae2f4ccaeca2d93f1beb6e83a0aad","url":"/audio-research-portal/client/papers/2026-12-26/2612-40256/citation.json"},"citation.ris":{"sha256":"103577b09520fb0ebea58a1d2b7b5eb036c993afc56287d9df4ae47be7a68e21","url":"/audio-research-portal/client/papers/2026-12-26/2612-40256/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b6d36f338004ea6cd349839d625651d685d370c42c9674e4965d2a6ced1f1b31","url":"/audio-research-portal/client/papers/2026-12-26/2612-40256/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "97fad66440e981cdcf8da75b3548d41cb7078ffc58b8eb8dfa76687e4fb71278"
paper_digest_api_reader_plan_sha256: "3a33c0e3893cbb324be4fadead7a74d46eb63c11c6f87e6778842e801d57a073"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7ee4f58c42aba2bffbb6926a302bc043369d357576d609aca82abd4160fb63f"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f2018d5eb3bafdc9c91e59263b7b7507ed1bf99cc9d2fa54b81c92c5190add0c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "557aa6123a6c42639fb899265dceb69a2b130320119d2fb857b812372541ba9c"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "989a4d5e505bd07631cce186e52a363ff1a1df37f65611ac3d9c827d5563a4c3"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用情绪原语把多模态情感推理落到可核验的时空证据

> 英文题目：*[Emotion-o3: Thinking with Emotion Primitives for Multimodal Emotion Reasoning](https://arxiv.org/abs/2612.40256v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 7.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Bowen Zeng：University of Science and Technology of China
- Sitai Ye：University of Science and Technology of China
- Peipei Song：University of Science and Technology of China
- Beier Zhu：University of Science and Technology of China
- Xun Yang：University of Science and Technology of China

## 📌 核心摘要

**问题与瓶颈：** 多模态情绪推理同时接收视频与音频，需要给出开放词表情绪标签及支持标签的解释。既有纯文本思维链虽能描述表情、语气等线索，却没有把断言明确锚定到时间区间和视觉区域，因而难以复查，也无法强制模型回看真正支持情绪的局部证据。当情绪线索分散在多个时刻或不同人物上时，纯文本描述容易留下不可核验的断言，或遗漏决定判断的细节。

**方法与证据组织：** 论文提出“情绪基元”，把视觉线索表示为描述、起止时间、关键时间戳与边界框，把音频线索表示为描述与起止时间，并分别设置六类视觉线索和六类音频线索。MEG-Bench 含 2,986 个训练样本和 309 个测试样本，测试集带人工核验的细粒度标注。Emotion-o3 先让策略模型在完整视听输入上探索并输出情绪基元，再按预测的时间戳、框和音频区间截取局部画面与声音，最后只结合这些局部观测及线索描述推断情绪，不再读取完整原片。训练先做监督微调，后以组相对策略优化训练完整探索—观察—推理轨迹；强化奖励在至少获得一个可用局部观测时由五套情绪轮映射的平均 F1 与格式分组成，不需要时空真值。

**主结果与代价：** 原文主表显示，在 MEG-Bench 上，Emotion-o3-3B 的平均 tIoU 为 55.75%、时空忠实度为 25.57%，Emotion-o3-7B 的平均 sIoU 为 36.03%；Gemini-3.8-Flash 的对应值为 40.48% 与 24.62%。同一主表中答案准确率最高的是 Gemini-4-Argon 的 75.73%，Emotion-o3-7B 为 73.79%。在 MER-UniBench 的九个数据集等权平均上，Emotion-o3-7B 为 81.43%，正文称比 AffectGPT-RL 高 1.45 个百分点、比 Emotion-LLaMA v2 高 2.91 个百分点；3B 均值为 79.62%，低于基线文本所述的 79.98%。消融显示，去掉观察步骤会把 3B 的 MER-UniBench 均值降到 76.99%，并降低时空忠实度，但 MEG 答案准确率反而更高。训练使用四张 NVIDIA A800；原文未报告推理时延、吞吐或相较单次前向的额外计算成本。

**适用边界与深读导览：** 主表内部存在性能权衡：3B 的时间定位和忠实度更高，7B 的准确率、空间定位及较高召回阈值表现更好，但 7B 忠实度较低。摘要与引言以“55.1%”称最高 tIoU，而主表中 3B 为 55.75%、7B 为 55.14%，消融表里的 9B 完整方法又达到 57.45%，说明“最高”的比较范围没有统一交代。定位与忠实度还涉及正确回答子集，可能受不同模型答案筛选影响；MEG-Bench 测试取自 OV-MERD+，而 MER-UniBench 的细粒度评测同样在 OV-MERD+ 上，原文未说明样本去重。深读时应重点核查正确回答子集的定位口径、情绪基元语义匹配阈值、观察阶段错误裁剪的传播，以及缺乏统计不确定性和独立复现材料对结论稳健性的影响。

## 🔗 开源与复现资源

- 演示资源：<https://beierlab.github.io/Emotion-o3/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 情感判断的困难在于证据分散，而文本推理链没有把证据钉在时空位置

多模态情绪理解要求模型从人的表情、眉眼、嘴部变化、身体动作，以及语音的音高、响度、语速、音质和停顿中找出支持某种情绪的证据；这些线索分布在不同的秒和身体区域，也可能彼此冲突。比如模型声称说话人音调尖锐、语速急促，而音轨缺乏相应特征时，文本仍可能顺理成章，回看依据却容易落空。

论文把样本写为输入 \(X=(V,A)\)、开放词表情绪标签 \(Y\)、解释 \(Z\) 和情绪原语集合 \(E\)。视觉原语包含描述 \(d\)、时间区间 \([t_{\mathrm{start}},t_{\mathrm{end}}]\)、关键时间 \(t_{\mathrm{key}}\) 与边界框 \(b\)；声学原语只有描述和时间区间。模型回答情绪类别时，还需指出哪段声音、哪一帧的哪个身体区域支持判断。对白场景里要说明谁在何时说话：同一画面中，一个人的声音发颤、另一个人的语气平静，线索一旦混合，解释就会失真。

现有路线常让多模态大语言模型生成文本解释，再用监督微调或强化学习优化答案与理由。纯文本解释的时空引用较隐式，读者区分有根据的判断和看似合理的补写会更困难；模型提到某条线索后，也可能继续观察该线索的局部细节。视频时空定位数据集多针对物体、动作或事件，纯音频情感识别缺少视觉上下文，二者都难以直接充当情绪证据级评测。

因此，这篇论文围绕证据表示与评测口径展开：把情绪线索写成可定位、可回看、可逐条匹配的原语，再让探索、观察和推理围绕这些原语展开。其核心在于让解释中的每项证据对应原始视听流中的可检查位置。数据因此需要同时标注情绪标签和原语，测试时分别检查答案、定位与忠实度，情绪词命中只是其中一项。

### Emotion-o3 的主流程：探索原语、裁剪观察、只用局部证据推理

相较只优化文本解释的 Emotion-LLaMA、AffectGPT 等路线，Emotion-o3 保留多模态生成式基座和情绪标签监督，替换的是证据通道：模型输出带时间区间、关键时间和边界框的情绪原语，在推理前按这些位置裁剪局部观察，再用描述与局部观察联合判断。方法观察来自同一份输入中的裁剪，最后在推理阶段融合描述和局部片段。

整条流程可看成输入音视频、策略模型探索、生成情绪原语、按原语位置取得局部观察、结合描述与局部观察预测标签五环。策略模型记作 \(\pi_\theta\)，它接视频 \(V\)、音频 \(A\) 与指令 \(q\)，先生成探索—观察—推理链（EOI-CoT）；训练时另有奖励计算与参数更新，推理时保留前向生成。

下面的架构图把探索、观察、推理与奖励门控放在同一条流程上，可先看每个模块接收什么，再看哪一步改变输入形态。

![原论文 Figure 3：Overview of Emotion-o3. Each EOI-CoT rollout explores the full audiovisual input to generate…](/audio-research-portal/images/papers/2612.40256/figure-3-e40c6aa1dfa61d20.png)

*论文图 3：Emotion-o3 的探索、观察、推理与门控奖励总览（原论文 Figure 3）。*

探索与观察分为两步：探索阶段输出带位置的原语描述，观察阶段按这些位置从原视频和原音轨裁剪局部片段；推理阶段接收原语描述与局部片段，并以这些内容为主要上下文。奖励中的可用原语指示器属于训练阶段，若没有任何可用原语，整条奖励被门控为零；格式奖励还取决于推理和答案标签能否按结构完整解析。

#### 探索与观察：同一输入上的裁剪与最终融合

探索阶段在 \(V,A,q\) 条件下生成交错的文本、视觉原语与声学原语，视觉和声学项用不同专用标记包裹。观察阶段对视觉原语用 \(t_{\mathrm{key}}\) 和边界框 \(b\) 裁出局部画面，对声学原语用时间区间截取局部音频，再把每个局部观察 \(o_i\) 与其描述 \(d_i\) 配成观察状态。这里的“观察” 指在同一份输入内部做位置裁剪和回看，随后把描述与裁剪结果在推理阶段融合。

作为端到端读法的教学切片，假设只看 1 秒音视频，并不声称任何单独实验样本只有 1 秒：视觉帧序列与音频波形从输入处分叉；探索分支把该时间段内的线索写成带秒数和边界框的文本原语；观察分支分别产生视觉裁剪图和音频局部片段；推理分支再把原语描述与两类局部片段合并。原文对采样率、声道数、帧率、帧长与步长、码本、特征通道数或中间张量形状保持空白，本方法也未见可追踪的音频离散码本。

#### 训练时向前采样，梯度更新对应参数优化

监督微调阶段把视觉和声学原语序列化进解释文本，让模型学会标签格式、时间表示和原语组织方式。分组相对策略优化阶段则让模型为同一输入产生一组完整采样轨迹，计算轨迹奖励，再以组内相对优势、裁剪后的策略比率和 KL 散度正则更新策略。这里的“反向” 指奖励计算后的梯度更新；音频按原顺序处理，时间检索也按原方向进行。推理阶段依次完成探索、观察与推理。

关于视觉编码器或音频编码器是否冻结、采用全参数更新还是参数高效更新、各阶段参数更新比例，原文均未给出。可以确认的是：模型以多模态基座初始化，先做监督微调，再做分组相对策略优化；推理时保留同一套探索—观察—推理路径，奖励项和策略更新留在训练阶段。

### 情绪原语的数据构造、候选定位与匹配阈值

视觉原语分为面部、眉毛、注视、微笑、嘴部和身体 6 类；声学原语分为语速、音高、响度、音质、发声事件和情感语调 6 类。视觉项除了描述和时间区间，还标出关键时间与边界框；声学项只标时间区间。这样，一个“抬眉” 或“音量提高” 能与某一帧、某个区域或某段声音对应。MEG-Bench 含 2,986 条训练样本和 309 条测试样本，测试划分用于检查定位、问答与忠实度。

原始图同时给出原语类别构成、训练与测试数量以及每样本原语数分布，可检查数据覆盖和两划分是否接近。

![原论文 Figure 2：Primitive categories and counts in MEG-Bench.](/audio-research-portal/images/papers/2612.40256/figure-2-a1daa7d98fa57bd3.png)

*论文图 2：情绪原语的类别构成、训练测试数量与每样本数量分布（原论文 Figure 2）。*

图中训练划分有 12,167 个情绪原语，其中视觉 6,958 个、声学 5,209 个；测试划分有 1,254 个，其中视觉 858 个、声学 396 个。训练与测试每样本平均原语数分别为 4.07 和 4.06，二者均以每样本 3 个原语最常见。类别和数量分布相近说明两个划分在统计上较接近；测试覆盖范围与人工核验样本规模仍构成评估边界。

#### 候选定位规则与人工纠正

MEG-Bench 从 MER-Caption+ 和 OV-MERD+ 策展。构造时先分解解释中的视觉与声学线索，再过滤与情绪无关、与视听内容不符或不足以支持标签的描述。自动步骤包括用 Py-Feat 提取面部动作单元、用 Qwen3-VL 定位身体动作、用 MediaPipe 标志点确定面部与身体区域、用 openSMILE 提取声学特征，并用 Qwen3-ASR 的词级时间戳修正语音边界。对白中谁的线索归谁、发生在哪一段也应保留，归属按说话人分别整理，防止把不同说话人的声学证据合成一个情绪解释。

这些规则只提出候选区间。例如，动作单元分数 >0.5 才形成候选帧段，等于 0.5 归入未达阈值；语速“快” 对应发声转换密度 ≥75%，“慢” 对应 ≤25%；基频（F0）“高” 对应 ≥75%，“低” 对应 ≤25%；F0 斜率上升 >4、下降 <−4 semitones/s；响度“大” 对应 ≥70%，“安静” 对应 ≤30%；低发声事件需持续至少 0.2 s，且两侧峰值 ≥0.4。落入词内的起始边界会移到词起点，落入词内的结束边界会移到词终点。6 名标注者再检查语义、时间和空间，必要时改正描述、截断区间或重画边界框。

#### 匹配、召回与忠实度的阈值动作

预测原语与参考原语先用 Qwen3-Embedding-0.6B 的最后词元池化向量计算描述余弦相似度，匹配代价为 1 减相似度，并加入固定代价 0.4 的虚拟列，为对应参考之外的预测保留未匹配选项；随后用匈牙利算法求总代价最小的配对。视觉与声学原语分开匹配。召回率 R@0.1 与 R@0.5 统计匹配原语中交并比 \(t\ge\gamma\) 的比例，当 \(\gamma\) 分别取 0.1 与 0.5 时，达到阈值即计入。

答案正确率先按五套情绪轮分别归一化预测与参考标签，求每套轮上的参考集合召回，再对五套取平均；样本记为正确需要平均 \(r_n>\tau_{\mathrm{ans}}\)，阈值 \(\tau_{\mathrm{ans}}=0.6\)，等于 0.6 的样本归在正确集合之外。时空忠实度还要求样本答案正确，且样本级平均时间交并比严格大于 0.5、平均空间交并比严格大于 0.1，这两个等号均落在达标线外。

### 监督微调先教结构，分组相对策略优化再用可用观察门控奖励

模型以 Qwen2.5-Omni-3B 与 7B 等多模态基座初始化，并在 MEG-Bench 训练划分上做两轮监督微调，学习率为 \(2 \times 10^{-5}\)，批大小为 16。训练文本把视觉和声学原语分别包在专用标记中，使模型先掌握“描述—时间—框—解释—标签” 的结构。原文把这一阶段称为冷启动，作用是让后续强化学习直接从时空定位格式与推理顺序起步。

#### 两阶段目标与梯度信号

分组相对策略优化使用剩余 MER-Caption+ 样本，只保留情绪标签监督；每个提示采样 4 条回复，每次更新共 16 条完整采样轨迹，学习率为 \(2 \times 10^{-6}\)，KL 散度系数为 0.04。训练使用 4 张 NVIDIA A800 GPU（图形处理器）。对同一提示的一组轨迹，先计算各自奖励，再用组内均值和标准差形成相对优势，最后用带裁剪的策略比率项和相对参考策略的 KL 散度项更新策略。

奖励核心是“至少产生一个可用原语” 的指示器乘以情绪结果奖励与格式奖励之和，即只有存在能形成可用局部观察的原语时整条奖励才不被清零。情绪结果奖励是五套情绪轮映射下 F1 的平均；格式奖励为 0.1，要求探索输出位于指定思考标签内且至少有可解析原语，观察阶段返回可用局部观察，推理输出在答案标签内完成情绪列表；任一项缺失，格式奖励为零。

#### 奖励门控的直觉与待补信息

门控式奖励的设计意图是：只对最终情绪词打分会奖励“猜对答案但乱写证据”，只查格式又会奖励“格式漂亮但无信息”。把解析失败或观察为空的轨迹整体压到零，再让结果奖励区分观察后的判断质量，可以促使策略先生成可执行的定位，再用局部观察支持情绪。解析成功与证据真实之间存在距离，裁剪框也可能漏掉真正线索，这项奖励仍以人工核验为补充。

关于视觉与音频编码器是否冻结、采用全参数更新还是参数高效更新、总更新步数、总 GPU 时、随机种子以及多次运行的波动，原文均未给出。可确认的是，监督微调与分组相对策略优化都发生在训练阶段；推理阶段保持权重固定，奖励门控也只参与训练，最终标签由探索与观察后的生成结果给出。

### 定位与情绪识别的收益成立在何种比较口径下

MEG-Bench 使用专家核验的测试划分，报告答案正确率、时间交并比（tIoU）、空间交并比（sIoU）、定位召回 R@0.1 与 R@0.5 以及时空忠实度。答案正确率采用五套情绪轮映射后的平均标签集合召回；样本记为正确需要平均召回严格大于 0.6，恰好 0.6 的样本归在正确集合之外。定位召回在交并比达到或超过阈值 0.1 或 0.5 时计分；时空忠实度要求答案正确，且样本级平均时间交并比严格大于 0.5、平均空间交并比严格大于 0.1，两个等号均落在达标线外。

MER-UniBench 覆盖 MOSI、MOSEI、SIMS、SIMSv2、MER23、MER24、MELD、IEMOCAP 与 OV-MERD+ 九个数据集，并按数据集等权求均值；汇总口径以各数据集得分为单位，样本级微平均是另一套算法。情感分析报告按正负类参考支持度加权的 F1；基础情绪报告命中率，预测经五套情绪轮归一化后覆盖参考单标签即得分，额外预测词不扣分；细粒度识别报告情绪轮 F1，先在每套轮内对样本集合的精确率与召回求平均并取调和平均，再对五套轮等权平均。

所有指标均与标注或标签集合对照，归档结果集中在自动指标。比较对象跨越闭源商用模型、不同参数规模的开源模型以及带 † 的复现结果；带 † 条目使用公开最终检查点，其训练数据与检查点选择与作者自报条目有差别，两类结果分别看待。MEG-Bench 与 MER-UniBench 的测试划分也不同，两表分别排名。

#### 两项主结果与对照数值

原文摘要列出两项核心数值，以下按原文单位列示，保留对象、数值与差值。

| 结果项 | 数值与单位 |
| --- | --- |
| Emotion-o3-7B 在 MEG-Bench 的定位与相对差 | tIoU 为 55.1%，sIoU 为 36.0%；相对 Gemini-3.8-Flash 分别高 14.6 和 11.4 个百分点 |
| Emotion-o3-7B 在 MER-UniBench 的九数据集平均 | 81.43% |

按原文差值可算一步：从 55.1% 减去 14.6 个百分点约为 40.5%，从 36.0% 减去 11.4 个百分点约为 24.6%，对应正文结果表中 Gemini-3.8-Flash 的 40.48% 与 24.62%，差异来自摘要保留位数。MEG-Bench 上 Emotion-o3-7B 的 55.14% 高于闭源最佳的 54.72%，空间定位 36.03% 对 24.62% 领先更明显；其答案正确率 73.79% 低于 Gemini-4-Argon 的 75.73%，且 Emotion-o3-3B 的时间均值 55.75% 还高于 7B 的 55.14%。

九数据集平均 81.43% 在所列方法中最高，较 AffectGPT-RL 的 79.98% 高 1.45 个百分点，较 Emotion-LLaMA v2 的 78.52% 高 2.91 个百分点；7B 模型在 MOSI、SIMSv2 与 MER23 取得单项最佳，对应分数为 87.25%、87.59% 与 87.94%，九项中这三项居首。3B 模型平均 79.62% 略低于 AffectGPT-RL 的 79.98%。空间均值 36.03% 与时空忠实度 23.62% 是 7B 的亮点，3B 的时空忠实度 25.57% 反而更高，说明参数增加在各指标上的变化存在差别。

#### 定位质量与下游情绪召回

原图把同一测试划分按预测定位质量分箱，再看各箱的情绪预测召回率，用来观察定位与识别是否同向变化。

![原论文 Figure 5：Emotion prediction recall at different grounding performance levels, measured by (a) mean tIoU,…](/audio-research-portal/images/papers/2612.40256/figure-4-9fa5622258d3c0ae.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 5）

*论文图 4：时间与空间定位分箱提升时情绪预测召回率的变化（原论文 Figure 5）。*

子图 (a) 的实线带方块在平均 tIoU 三个分箱 0.3、0.5、≥0.6 上分别为 74.0%、78.4% 和 79.5%；子图 (b) 的实线带方块在平均 sIoU 三个分箱上分别为 64.4%、69.6% 和 79.4%，都位于灰色虚线基线之上。分箱依据模型自身定位质量，各箱样本带有不同难度，因此结果展示定位更准的样本往往也有更高情绪召回；因果判断仍需控制样本难度等混杂。

#### 类别构成的收益与例外

类别雷达把 5 种模型在各视觉与声学线索上的得分相对 Emotion-o3-7B 归一化，适合看相对形状而非绝对值。

![原论文 Figure 4：Category-wise performance on MEG-Bench.](/audio-research-portal/images/papers/2612.40256/figure-5-9fa5622258d3c0ae.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 4）

*论文图 5：五模型在视觉与声学线索类别上的归一化定位表现（原论文 Figure 4）。*

绿色参照在多数轴外侧，也有例外：子图 (a) 的注视轴上，灰色圆点 Qwen3.8-Omni-Flash 位于绿色参照外侧；子图 (b) 的个别声学轴上，灰色或黄褐色曲线也伸到绿色参照外侧。原文强调嘴部、微笑和眉毛等视觉类别提升明显，声学上语速与音质表现突出，而在注视、音高和情感语调上仅称可比或较好。归一化会放大轴间比例差异，应与平均定位表一起读。

### 消融显示观察阶段、时间表示与推理路径各有作用，也存在反向项

原文先比较时间输入的表示方式：纯文字坐标、连续坐标预测头、文字时间戳与帧叠加时间戳。帧叠加时间戳方案取得最高平均 tIoU 54.01% 和 tR@0.5 52.73%，平均 sIoU 30.75%；相对纯文字输入，它在时间定位上收益明显，空间定位有所下降，下降幅度小于文字时间戳方案。作者因此采用帧叠加来平衡时间与空间定位。该比较针对时间表示；视觉或音频编码器设计的消融是另一类问题。

训练策略消融从 Qwen2.5-Omni-3B 基座开始，依次加入监督微调、去掉观察阶段的 EOI-CoT 和完整 EOI-CoT。监督微调把 MER-UniBench 平均分从 45.63% 提升到 61.56%，平均 tIoU 达到 54.01%，平均 sIoU 达到 30.75%；去掉观察阶段后平均分继续升到 76.99%，但平均 tIoU 降到 43.46%，MEG-Bench 答案正确率为 74.76%。完整流程把平均分提高到 79.62%、平均 tIoU 提高到 55.75%、时空忠实度提高到 25.57%，代价是答案正确率降到 67.31%，平均 sIoU 30.59% 也略低于监督微调的 30.75%。

#### 观察阶段在各列上的差异

去掉观察阶段的结果说明，语言解释可以改善部分情绪识别，精确定位则需要局部回看；完整流程在平均情绪分和时间定位上更高，MEG-Bench 答案正确率则下降。跨骨干结果也存在差别：在 MiniCPM-o-4.5-9B 上，完整流程的平均 sIoU 21.78% 低于其监督微调版本的 27.60%；3B 上也有 30.59% 对 30.75% 的小幅下降，而时间定位与时空忠实度在三个骨干上均相对监督微调提高。因此观察阶段对各项指标的影响随项目而异。

#### 推理时提供的信息与分数拆分

推理策略消融比较单模态、完整上下文、顺序观察与完整 EOI-CoT；表内数值均为百分比，四列依次是情感分析、基础情绪、细粒度情绪和平均值。

| Setting | Senti. | Basic | Fine | Mean |
| --- | --- | --- | --- | --- |
| Video-only | 64.48 | 47.81 | 49.36 | 55.39 |
| Audio-only | 73.15 | 64.99 | 54.86 | 67.49 |
| Full context | 81.29 | 58.22 | 58.97 | 68.56 |
| Seq. CoT | 84.58 | 70.38 | 65.11 | 76.11 |
| EOI-CoT | 85.39 | 77.50 | 65.01 | 79.62 |

仅视频的平均分为 55.39%，仅音频为 67.49%，在该设置下声学线索贡献更大，完整联合推理还需要两类线索。完整上下文在局部观察之外又给原始视听输入与解释，平均分只有 68.56%，仍低于顺序推理链的 76.11% 和 EOI-CoT 的 79.62%；多给原始输入后，平均分仍低于后两者，说明额外原始输入与推理组织需要配合。EOI-CoT 相对顺序推理链多 3.51 个百分点，支持把全部局部观察联合起来推理；细粒度列为 65.01% 对 65.11%，后者略高。不同变体同时改变信息量、上下文长度与推理顺序，因此报告联合差异，各分项收益只作为整体结果理解。

附录还移除关键时间戳或移除可用原语指示器：移除关键时间时把边界框套到整个时间区间，3B 的平均 sIoU 从 30.59% 降到 19.66%；移除指示器后部分原语的可解析边界框缺失，平均 sIoU 为 20.83%。这支持单关键帧裁剪优于整段时间套框；实验采用自动指标，人工听感或真实部署测量仍待补充。

### 可复现边界与部署代价：证据更可查，但流程仍为整段输入且公开范围有限

这套方法把解释变成可裁剪、可回看的证据，前提是预测的区间和边界框足够准确，且裁剪后的局部片段保留支持情绪的信息。若框漏掉面部、切掉语调变化，或关键帧与整段情绪线索脱节，推理阶段只看到局部观察时容易丢失上下文；语义匹配同时面对同义改写与真实定位错配的张力，固定代价的虚拟列用于控制未匹配代价，配对语义的完全正确仍需要检查。时空忠实度采用固定阈值，越线代表自动指标达标，证据在认知意义上的充分性还需另行判断。

#### 复现条件与未公开信息

MEG-Bench 的双划分经过 6 名标注者逐样本检查，但自动提议仍依赖动作单元、人脸标志点、语音转写和声学特征规则；这些工具在遮挡、重叠说话、非典型表情或低质量音轨上存在失效风险。监督微调与强化学习串联还依赖正确解析标签、奖励和局部观察，任一环节失败都会改变训练信号。关于编码器冻结范围、随机种子、重复运行方差、置信区间和总计算量，原文未披露，单次报告难以判断差异的统计稳定性。

作者演示项目页当前可以访问，可作为查看样例的入口；代码仓库、模型权重和训练检查点是否公开尚无法确认。演示页可访问只表明演示入口存在，代码、权重下载或本地运行方式是否提供仍无已确认信息。第三方基座模型和数据集的许可与可用性也需单独确认。

#### 适用场景、说话人归属与部署代价

运行时先看整段音视频，生成原语，再按预测位置裁剪并推理；原文对分块流式方式、前瞻窗口或缓存策略，以及采样率、帧率、码率、RTF（实时因子）、TTFA（首段输出时延）、吞吐或显存占用均未给出，现有描述属于整段输入流程。多说话人对白中，谁在何时说话需要由输入标注、词级时间戳或模型判断；原文未报告独立的说话人分离模块或说话人归属评测，跨说话人线索混用的风险需纳入部署检查。

对语音与音频方向的研究生，这项工作的可迁移点是“先定位证据，再判断标签” 的评测与数据表示，而不是一个新的低层声学编码器。若只需要短片段粗粒度情绪词，完整两阶段训练和裁剪流程可能成本较高；若需要可核验的情绪解释、区分不同说话人与不同时间段的线索，它提供了可复现实验设计的参照。使用演示入口对照基线时，重点检查时间区间、关键帧和边界框是否覆盖对应线索，以及局部观察是否支持最终情绪，情绪词是否顺耳或合理可作为辅助。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为带音轨的视频；原文未披露采样率、声道数、帧率、帧长与步长、音频码率或声学特征维度，也没有语音码本或流式分块参数。时间戳可由源帧索引除以原始帧率换算为秒，并在探索阶段叠加到抽样帧，显示至多两位小数；原文先对整段输入探索，再按位置裁剪观察，未给出分块流式方案、前瞻窗口或缓存策略，也未报告 RTF（实时因子）、TTFA（首段输出时延）或单条时延。
- **训练与评测数据**：MEG-Bench 的训练划分为 2,986 条、测试划分为 309 条，由 MER-Caption+ 与 OV-MERD+ 策展并由 6 名标注者核验；监督微调使用 MEG-Bench 训练划分，强化学习使用剩余 MER-Caption+ 样本且仅以情绪标签监督。评测覆盖 MER-UniBench 的 MOSI、MOSEI、SIMS、SIMSv2、MER23、MER24、MELD、IEMOCAP、OV-MERD+ 共 9 个数据集。原文未披露语种构成与音频总时长。
- **算力与训练耗时**：4 张 NVIDIA A800 GPU（图形处理器）；监督微调训练 2 轮，批大小 16；分组相对策略优化阶段每个提示 4 条回复、每次更新 16 条完整采样轨迹。原文未披露总步数、总 GPU 时、随机种子、通信与存储配置。
- **核心超参数与配置**：监督微调学习率 \(2 \times 10^{-5}\)；强化学习学习率 \(2 \times 10^{-6}\)，KL 散度系数 0.04；答案正确率要求五套情绪轮映射后的平均标签召回严格大于 0.6（恰好 0.6 不计），时空忠实度要求样本级平均时间交并比严格大于 0.5 且样本级平均空间交并比严格大于 0.1（等号均不通过）；定位召回在交并比达到或超过 0.1 或 0.5 时计分；语义匹配未配对固定代价为 0.4，格式奖励为 0.1。原文未披露模型层数、隐藏维度、语音码本与采样温度。
- **推理速度与部署开销**：原文未报告 RTF（实时因子）、TTFA（首段输出时延）、吞吐、显存占用或单条时延。推理先对输入探索生成情绪原语，再按预测时间与边界框裁剪局部视觉和声学观察，最后只用原语描述与局部观察预测开放词表情绪标签；主要参数规模为 3B 与 7B 两个版本。
- **开源产物与协议状态**：作者演示项目页当前可用，可作为样例入口；原文没有说明代码仓库、模型权重、训练检查点或完整复现脚本是否公开，也未说明该页是否提供完整说明文档、代码、权重或数据许可信息。第三方基座模型与基准数据集的可用性不等同于 Emotion-o3 本方法已开源。
- **附录与补充材料要点**：所给附录给出 MEG-Bench 构造与人工核验流程、原语抽取提示、动作单元与 MediaPipe 区域映射、声学线索阈值、奖励格式、跨 3 种骨干的额外消融及九个数据集的指标细节；未给出部署时延、流式方案或代码权重发布范围。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.40256v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将描述、时间区间、关键帧与视觉框组织为可执行情绪基元，并用探索—观察—推理链把证据定位与后续推理显式连接。

- 核心优势：Emotion-o3-3B 的 55.75% tIoU 和 25.57% 忠实度、7B 的 36.03% sIoU 在表中领先所列多数基线，但答案准确率仍低于 Gemini-4-Argon 的 75.73%。

- 核心优势：跨 3B、7B 与 9B 骨干的完整方法均较各自 SFT 提高 MER-UniBench 均值，但 3B 和 9B 的平均 sIoU 并未同步提升。

- 主要短板：摘要与引言以 7B 的 55.1% 称最高 tIoU，但主表 3B 为 55.75%、消融表 9B 完整方法为 57.45%，比较范围与舍入口径不一致。

- 主要短板：定位与忠实度在随模型变化的正确回答子集上计算，缺置信区间和显著性检验，MEG-Bench 与 MER-UniBench 的 OV-MERD+来源重叠也未说明去重。

- 主要短板：多阶段推理成本未量化，无端到端时延、吞吐或内存实测，也未与单遍或保留全局上下文的方案直接比较成本与收益。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
