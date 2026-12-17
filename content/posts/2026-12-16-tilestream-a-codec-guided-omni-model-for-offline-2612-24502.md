---
title: "TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding"
date: 2026-12-16
draft: false
tags: [音视频交互, 多模态学习, 实时处理, 音视频]
categories: [论文速递]
description: "用编解码比特代价合并可预测区域并以一秒窗口统一离线与流式音视频，标记减少 2.5–3.5 倍且流式平均分提升，但前向主动回应与计数仍弱于基线"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24502"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "编解码比特代价引导的视频标记合并与流式音视频理解"
paper_digest_original_title: "TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24502v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24502v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24502v1.pdf"
paper_digest_version_manifest_sha256: "b686049a751ce8fbbb518e39121742726616839e4fecce89120654f41019e9ba"
paper_digest_primary_task: "音视频交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-interaction","label":"音视频交互"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "用编解码比特代价合并可预测区域并以一秒窗口统一离线与流式音视频，标记减少 2.5–3.5 倍且流式平均分提升，但前向主动回应与计数仍弱于基线"
paper_digest_reader_sections: [{"heading":"稠密帧标记为何让长视频与流式响应同时变贵","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"比特代价合并保留全覆盖，统一一秒窗口连接离线与流式","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从任意矩形区域到单个视觉标记的张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"单阶段后训练同时学习说什么与何时说","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"流式平均分追平基线而全模态子项大幅领先，离线增益伴随一项回落","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合并优于挑选的证据受分组差异限制，音频收益与视觉代价同现","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"主动回应与计数仍弱，长会话容量和编解码准备构成部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["HKU"],"name":"Kaichen Zhang"},{"affiliations":["Tencent Youtu Lab"],"name":"Wei Liu"},{"affiliations":["HKU"],"name":"Wei Huang"},{"affiliations":["Tencent Youtu Lab"],"name":"Peixian Chen"},{"affiliations":["Tencent Youtu Lab"],"name":"Weibo Gu"},{"affiliations":["Tencent Youtu Lab"],"name":"Xing Sun"},{"affiliations":["HKU"],"name":"Xiaojuan Qi"}]
paper_digest_abstract_sha256: "b3810e22e996b269969760ceea0671fcd0b279b444e0abeead6015e68e0f1fe5"
paper_digest_sidecars: {"citation.bib":{"sha256":"589a7e00f220492d8bb1eebf0e6ce303a12d9ebdfc93a9662d073e9c76f3f57c","url":"/audio-research-portal/client/papers/2026-12-16/2612-24502/citation.bib"},"citation.json":{"sha256":"126d5ae7bc8e7a2d28b545987055e105283a3d8269d6f7c4ab227e72afb62db3","url":"/audio-research-portal/client/papers/2026-12-16/2612-24502/citation.json"},"citation.ris":{"sha256":"4c40e9d114261a956c8920a21a006026b816ea6181336c562eaf3474bc4da643","url":"/audio-research-portal/client/papers/2026-12-16/2612-24502/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ab8878a8b19982fe972264a7910e8e1b255fa968856d55049a61ce19cd2e451a","url":"/audio-research-portal/client/papers/2026-12-16/2612-24502/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7c0911dfdc25f3dabfe74e50e8646d5707ade0abbf14e3f371268119ffb679be"
paper_digest_api_reader_plan_sha256: "768de1db5dca2455edbc952f193d28e98545637d6ad8668fc49d0a50b344767c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06d46635f5ce93e6f05f2606f7c58d83397648056c56eaaad193c3e83022b667"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "05fc9389b09426021f403f037f90e14cf83051a2867056e4403e958107d9ace7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1ea10d157895e888860e54749a472a78fb6fca3327620bbc6081138fd836e9fc"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "485f1f13a0ad5dce9f090bbf27175ad10d9f42e8f81c9c97e7a840882e0f6302"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 编解码比特代价引导的视频标记合并与流式音视频理解

> 英文题目：*[TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding](https://arxiv.org/abs/2612.24502v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频交互](/audio-research-portal/papers/?concept=task.av-interaction)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.1/10 | 清晰度 7.2/10 | 影响力 7.4/10 | 开源 1.5/10 | 可复现 7.3/10 | 工程/实践 6.9/10


## 👥 作者与机构

- Kaichen Zhang：HKU
- Wei Liu：Tencent Youtu Lab
- Wei Huang：HKU
- Peixian Chen：Tencent Youtu Lab
- Weibo Gu：Tencent Youtu Lab
- Xing Sun：Tencent Youtu Lab
- Xiaojuan Qi：HKU

## 📌 核心摘要

**问题与瓶颈：** 离线视频问答要在看完整段视频后回答问题，流式交互则要在一秒一秒接收画面与声音时决定是否开口，两类任务都要求在长时范围内保留足够的时间密度，避免漏掉短暂事件。现有稠密帧输入把每一帧重复编码，长视频的视觉词元和键值缓存随帧数上升，首词元等待也随之变长。依赖编解码线索的现有路线多为选出部分图像块或另建运动矢量与残差编码器，前者丢弃未选区域，后者需要额外对齐训练，部分流式系统还另设响应门控来决定何时说话。

**核心思路与方法架构：** TILESTREAM 的实质增量是把低码率的相邻区域合并成粗粒度 RGB 分块而不是丢弃，并继续使用预训练 RGB 视觉编码器，编解码码率（bitcost，指运动补偿后编码器实际为某区域花费的比特数）只决定合并粒度。沿一秒窗口看，首帧保留完整网格，后续帧从 32×32 像素块起步，按整个 GOP（Group of Pictures，一组连续画面）载荷比特数设定目标词元数，反复合并边相邻且总码率最低的矩形对，直到达到目标或无合法矩形对。每个合并区域裁出后缩放为 32×32 像素，拆成四块 16×16 像素，经 2×2 空间合并成为一个视觉词元，并放在该区域在 16 像素网格上的中心位置。同一秒的 16 kHz 音频切块经音频编码器成为 25 个音频词元，视觉、音频与当秒文本按因果顺序拼接，语言模型先输出静默词元或速率词元（13、25 或 50 Hz）再决定是否生成回复。模型由 Qwen3.5-9B 初始化视觉与语言部分、由 Qwen2-Audio 初始化音频编码器，全部模块在一个后训练阶段共同更新，训练目标是对模型输出做下一词元预测且包含静默词元。

**关键实验与核心代价：** 评测默认均匀采样至多 256 帧，离线任务按问题预填充完整视频，流式任务只用查询时刻之前的视频前缀且不看未来帧。在这一评测设置下，OVO-Bench 上 TILESTREAM 为 63.08，Qwen3.5-9B 为 62.62，前者高于后者。同一评测设置下，StreamingBench 平均分上 TILESTREAM 为 57.51，Qwen3.5-9B 为 48.23，前者高于后者。Video-MME-v2 Acc 上 TILESTREAM 为 36.09，Qwen3.5-9B 为 31.81，前者高于后者。在 256 帧前缀的首词元时间上，TILESTREAM 为 3.51 s，稠密输入为 10.50 s，前者低于后者，原文同时报告视觉词元减少 2.5–3.5×。1000 步消融中合并输入在 StreamingBench 平均分上为 52.07，选块输入为 46.95，前者高于后者，但前向主动响应仍低于基线，显示流式训练混合存在代价。

**适用边界与深读导览：** 上述比较同时改变了后训练数据与音频输入，原文明确说明测得的是完整系统差异，部分增益不能单独归因于合并本身，同等后训练的稠密模型尚未评测。结论还受 CPU 编解码准备时间与固定上下文容量限制，8 FPS 下流式运行约 7.6 分钟会填满 262K 词元上下文，24 FPS 下每窗口 CPU 准备已接近一秒预算，无界会话所需的记忆压缩与淘汰尚未覆盖。延迟结果来自训练视频与强制回复长度，测的是吞吐而非自然响应时序。值得重点核查的是码率目标公式如何决定每组画面词元数、音频加入后前向响应为何下降，以及同等词元预算比较中后训练差异的影响范围。

## 🔗 开源与复现资源

- 演示资源：<https://kcz358.github.io/TileStream/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 稠密帧标记为何让长视频与流式响应同时变贵

离线视频问答假设完整视频可得，流式交互要求边观察边生成，两者都需要足够的时间覆盖和采样密度，才能捕捉短暂事件并跨时间推理。稠密帧标记把每一帧都完整编码，相似内容在相邻帧重复出现，视觉编码成本、语言模型上下文长度和键值缓存内存随帧数与采样率同步上升，响应延迟也随之增加。长视频越长、每秒帧数越高，重复标记越快占满固定上下文，这正是效率问题在物理层面的来源。

已有压缩路线各有代价。稀疏时间采样可能错过短事件，均匀空间下采样会压制细小细节，图块剪枝会整块删除某些区域，基于特征的压缩仍要先付出提取特征的成本，问题引导的选择则预设提问时已经知道问题。连续观察场景中问题在观察阶段尚未出现，模型需要先保留足够证据，之后才能回答任意问题。因此在视觉编码之前减少冗余，同时保留整片区域，成为更合适的切入点。

视频编解码器提供任务无关的信号。图像组内第一帧为完整参考帧，其余帧由运动矢量与残差预测，编码器在运动补偿之后实际花费的比特数可以按小区域汇总。静止或可预测区域比特代价低，新出现或变化区域比特代价高。已有编解码方法或用比特代价挑选部分彩色图块，或把运动矢量与残差编码为专用预测标记；前者丢区域，后者需要额外编码器与对齐阶段。

流式音视频还多一个时间问题：模型要说对内容，还要在正确的 1 秒决定开口还是沉默。逐秒转写需要标明谁在何时说话，用户问题应插入被问到的那 1 秒，助手回答应从其时间戳开始并可跨秒续写，空窗期输出沉默标记。原文要回答的核心问题是，能否只用编解码比特代价在编码前合并冗余区域，复用预训练彩色视觉编码器，并用同一套权重与同一格式处理离线问答和增量流式交互。

### 比特代价合并保留全覆盖，统一一秒窗口连接离线与流式

方法把每个采样帧先用 x265 编码，读取每个 \(4\times4\) 像素单元的 CABAC 载荷比特 \(e_{ij}\)，再按区域求和得到比特代价 \(c(R)=\sum_{(i,j)\in R}e_{ij}\)。该整数变量统计运动补偿后编码该区域实际花费的比特数，高值集中在新增或变化处，低值集中在静止或平坦处。方法直接使用这一代价，运动矢量加权与学习型显著性模型均在流程之外。

![原论文 Figure 2：Overview of TILESTREAM. (a) Bitcost-guided GOPs retain full-grid I-frames and merge P-frames into…](/audio-research-portal/images/papers/2612.24502/figure-2-4d1922545182b9d9.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：参考帧保留完整网格、预测帧按比特代价合并为稀疏彩色图块，并与一秒音频共同输入因果语言模型（原论文 Figure 2）。*

左侧先按累计比特代价划分图像组，参考帧保留完整网格，后续预测帧合并为稀疏图块；右侧每个 1 秒输入窗口包含参考帧、预测帧和 1 秒音频，视觉塔与音频塔的输出共同进入因果语言模型。语言模型先生成决策标记，再决定沉默或按速率输出，生成过程与下一个输入窗口重叠。这一安排把空间粒度分配和何时开口都放进同一序列，专用编解码编码器与独立响应门控均在流程之外。

#### 图像组划分决定何时重新开始完整参考

自适应图像组以全视频每帧总比特代价的第 75 百分位为阈值。一步运算是：当前图像组达到最少 8 帧后，下一帧代价高于阈值时开启新图像组，代价等于阈值时继续当前组；达到最多 64 帧时强制切分，下一动作是以完整参考帧开始新组。流式模式改用闭合的 1 秒图像组，每秒开始一个新图像组，窗口捕获完整后即可标记。两种策略的差别是时间粒度：自适应策略按内容难度切分，闭合策略按实时时钟切分，评测时必须说明使用哪一种。

统一格式把输入写成连续的 1 秒窗口 \(W_k=[V_k,A_k,Q_k,O_k]\)。整数计数 \(|V_k|\) 是第 \(k\) 秒的编解码图块数，\(|A_k|\) 固定为 25 个音频标记，\(Q_k\) 是该秒内到达的用户文本，长度可为零，\(O_k\) 是模型在该窗口后的输出。离线问答把完整视频渲染为连续窗口并在最后一窗后回答，流式交互则逐窗追加并复用过去窗口的键值缓存，过去内容直接复用缓存。

#### 决策标记同时决定沉默与输出速率

输出 \(O_k\) 只有两种形式。沉默时只输出沉默标记 \(\langle sil\rangle\)。开口时先输出速率标记 \(\rho_r\)，其中 \(r\in\{13,25,50\}\)，单位为 Hz，随后输出至多 \(L_r\) 个响应标记 \(y_{1:n}\)，未用槽位用填充标记补齐，最后以结束标记收尾，总长度固定为 \(L_r+2\)。第一个输出标记就是决策标记，它由普通下一标记预测产生，决定是否开口以及以多快速率开口，较长回答在后续秒继续。

### 从任意矩形区域到单个视觉标记的张量流

合并目标由整个图像组的载荷比特决定。设图像组有 \(F\) 帧、载荷比特为 \(B_{gop}\)，目标标记数 \(N_{min}=\max(F,\lceil B_{gop}/(32\cdot32\cdot24)\rceil)\)。分母 \(32\cdot32\cdot24\) 是每个 \(32\times32\) 彩色块按每像素 24 比特折算的量，一步运算是先算 \(B_{gop}\) 除以该分母再向上取整，并与 \(F\) 取较大值，因此编码信息越多的图像组获得越多图块。参考帧保持完整网格，其他每帧至少保留一个区域，总数下限为 \(N_I+F-1\)，其中 \(N_I\) 是参考帧完整网格的块数；合并分母始终是同一图像组的目标数，逐对合并只改变区域划分。

贪心合并在同一非参考帧内寻找边相邻且并集仍为矩形、边长不超过 256 px 的区域对，并选择比特代价和 \(c(R_i)+c(R_j)\) 最小的区域对合并，标记数减 1 后重复执行，直到达到目标数或候选对为空。实现上用按代价和排序的最小堆保存候选对，合并后只更新新区域与邻居的候选对。细节或变化区域停留在块级分辨率，平坦或静止区域塌缩为大区域，整帧分区覆盖完整画面。

#### 一块区域如何变成一个视觉标记

附录给出一个具体区域的完整走法。一帧缩放为 \(416\times832\) 后，取左上坐标 \((64,192)\)、大小 \(128\times64\) 的区域，裁出 \(128\times64\times3\) 数组，用区域插值缩放到 \(32\times32\times3\)，再拆成四个 \(16\times16\) 图块。每个图块沿时间轴复制以匹配编码器的时间图块大小 2，保证 2 帧分属不同时间图块；随后用未改动的图块嵌入得到该区域唯一的一个视觉标记。

区域大小靠图块中心间距表达。上述区域中心在 16 px 网格上的坐标为 \((128/16,224/16)=(8,14)\)，四个子图块取中心周围的 \(2\times2\) 位置，经编码器 \(2\times2\) 空间合并后成为一个标记，并按该中心位置进入语言模型的二维旋转位置编码。不同大小图块因此都产生恰好一个标记；批处理时图块装入画布，注意力按源帧分段且位置来自源坐标，装箱保持源帧隔离。

以 1 秒流式输入为例，16 kHz 脉冲编码调制音频有 16,000 个采样点，音频编码器在该秒到达后立即编码，线性适配器把它映射为每秒 25 个音频标记。同一秒若为 8 FPS，则形成含 8 帧的闭合图像组，首帧完整网格产生 \(N_I\) 个标记，后续帧经合并产生稀疏标记。视觉塔、音频塔与语言模型均沿用预训练结构，新增对象只有音频适配层与特殊标记嵌入，编解码信息只改变彩色区域的划分方式。

### 单阶段后训练同时学习说什么与何时说

训练样本统一转换为带可选音频的视频和带时间戳的文本片段。用户片段插入其时间戳所在窗口，助手片段从其时间戳开始并按速率标记跨秒拆分，离线问答的问题放在第 1 秒或最后 1 秒、答案放在最后一窗，流式自动转写文本也成为逐秒片段。只对模型输出计算单一下一标记损失，沉默标记同样受监督，因此同一目标覆盖问答、密集字幕、事件触发、计数、幻觉检测与流式转写。

![原论文 Figure 3：Post-training data. Samples by task type, unique video duration by source, and annotation…](/audio-research-portal/images/papers/2612.24502/figure-3-97ef6c0c2b775b5e.png)

*论文图 3：后训练样本按任务类型与视频来源构成，并显示问答标注在视频进度上的分布（原论文 Figure 3）。*

左侧圆环显示任务构成以视频问答和密集字幕为主，中间圆环显示视频时长来源高度集中，右侧柱形显示问题标注在视频首尾出现尖峰而答案分布更均匀。原文说明答案在每个视频内近乎均匀分布，模型因此学习在流中持续回应，回应时机覆盖整个视频过程。训练采用沿时间正向的下一标记预测，推理采用逐窗正向追加；反向采样属于另一类生成流程，本流程采用正向训练与正向推理。多模态信息靠同一序列中的交错位置融合，检索属于外部取回流程，本流程采用序列内融合。

初始化时视觉编码器与语言模型来自 Qwen3.5-9B，音频编码器来自 Qwen2-Audio，随后在约 10.2B 个标记上单阶段训练 3,200 步，全部模块参数均可训练。之所以一阶段足够，是因为视觉编码器仍看彩色像素，只有音频适配层和特殊标记嵌入是新增对象。相比之下，原文列举的对照方法使用四阶段、两加五阶段或两阶段训练，这些阶段数描述各自报告的配方，算力匹配的公平比较需另行设计。

窗口 \(k\) 必须等第 \(k\) 秒完整捕获后才关闭，其回应在第 \(k+1\) 秒生成，因此固定 1 秒延迟是系统下限。上下文准入要求 \(\sum_{j<k}|W_j|+|V_k|+|A_k|+|Q_k|+L_{max}+2\le C\)，其中 \(L_{max}=\max_r L_r\)，\(C=262,144\) 个标记；等号成立时允许准入，超过上限时停止接收新窗口。编解码图块增长更慢，同一预算能容纳更长会话，内存压缩与淘汰属于后续工作。

### 流式平均分追平基线而全模态子项大幅领先，离线增益伴随一项回落

评测分两类执行方式。问答模式对每个问题预填充可用视频或查询时可得的流前缀，输入范围止于查询时刻，默认均匀采样至多 256 帧、自适应图像组、问题插入最后一窗。效率模式使用闭合 1 秒图像组、键值缓存复用和强制 25 标记回应，测量对象是吞吐。基线在同一评测协议下复现，TileStream 默认在 3,200 步检查点评测。

下表展示流式基准的离线模型行与指标列，完整原文表另含在线模型、编解码模型、基线与本文模型行；本精简表保留可核对的展示行，全表最优判断需结合完整原文表。阅读时先看平均分口径，再看子项回落。

| Model | RT | OVO-Bench BW | OVO-Bench FW | Avg | RTVU | SQA | StreamingBench CU | OSU | Avg |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-VL-8B [1] | 68.02 | 46.72 | 55.78 | 56.84 | 75.96 | 42.80 | 36.40 | 40.60 | 48.94 |
| Qwen3-Omni-30B [48] | 68.25 | 58.40 | 56.61 | 61.09 | 77.88 | 36.40 | 35.20 | 39.70 | 47.30 |
| InternVL3.5-8B [41] | 70.05 | 43.43 | 54.95 | 56.14 | 76.84 | 47.20 | 37.40 | 44.20 | 51.41 |

平均分按子项宏平均计算，分母分别为 OVO-Bench 的 3 项与 StreamingBench 的 4 项。OVO-Bench 平均分由实时感知、向后追溯和前向主动回应三项平均，StreamingBench 平均分由四项平均。本文在 OVO-Bench 为 63.08 分，实时感知 71.83 分、向后追溯 66.85 分、前向主动回应 50.56 分；与初始化基线 62.62 分相比高 0.46 分。StreamingBench 为 57.51 分，比基线 48.23 分高 9.28 分，主要来自全模态理解 65.90 分对 43.10 分和上下文理解 45.40 分对 33.80 分。

未胜出项同样明确。前向主动回应 50.56 分低于 JoyAI-VL-Interaction 的 58.23 分和基线 60.38 分，实时视觉理解 78.32 分也低于基线 80.40 分。前向主动回应要求等证据出现后再回答，并包含重复计数，原文指出训练数据中计数有限。视觉标记减少与联合音频训练均可能参与形成差距，主表同时改变后训练数据与音频输入，单独隔离合并贡献需另行实验。

#### 离线与音视频子项的收益和代价

离线部分，Video-MME-v2 平均准确率 36.09% 对基线 31.81%、非线性得分 17.36 对 15.29，均有提升；DailyOmni 为 62.57 分对 60.40 分，WorldSense 为 44.48 分，略低于 Mage-VL 的 45.24 分。Video-MME 则比基线低 2.67 分，原文提出流式主导的训练混合可能是待检验原因。这些是问答准确率基准，听感评价需另行人工听测，音频质量代理指标需另行报告，全模态子项领先对应问答得分领先。

下表给出六个基准在至多 256 帧缓存输入上的平均视觉标记数，比较稠密输入与本文输入，并列出减少倍数。它回答标记预算问题，准确率问题由主表与同预算对照回答。

| Benchmark | #Videos | Dense | TILESTREAM | Reduction |
| --- | --- | --- | --- | --- |
| OVO-Bench | 3,035 | 66.9K | 25.7K | 2.6× |
| StreamingBench | 4,282 | 87.9K | 34.6K | 2.5× |
| Video-MME | 900 | 85.1K | 31.9K | 2.7× |
| Video-MME-v2 | 800 | 89.3K | 33.9K | 2.6× |
| DailyOmni | 684 | 53.3K | 15.3K | 3.5× |
| WorldSense | 1,662 | 55.1K | 19.3K | 2.9× |

每个基准都减少 2.5–3.5 倍，DailyOmni 减少 3.5 倍最多，StreamingBench 减少 2.5 倍最少。倍数分母是同一缓存评测输入上的稠密平均标记数，分子是本文平均标记数，因此倍数随视频可预测性变化：静态背景多时合并收益大，相机运动多时收益小。标记减少对应预算变化，准确率结论回到主表与同预算对照。

效率图包含三个子图。第一子图横轴是 8 FPS 下的前缀帧数、纵轴是首次标记时间，红色方块曲线为稠密帧、蓝色圆点曲线为编解码图块，阴影带为 4 个视频各重复 3 次的第 5 至第 95 百分位。第二子图为 262,144 个标记内可容纳的流时长，第三子图为响应滞后随流时长变化，阴影带为 3 个视频的最小至最大范围。

![原论文 Figure 4：Latency and context efficiency. (a) Time to first token as the video prefix grows (bands: 5th–95th…](/audio-research-portal/images/papers/2612.24502/figure-4-32d1c3ce6d01bb38.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 4）

*论文图 4：首个标记时间、固定上下文可容纳流时长与响应滞后随帧率和流时长的变化（原论文 Figure 4）。*

正文报告 256 帧时中位首次标记时间从 10.50 s 降至 3.51 s，1,024 帧时从 60.85 s 降至 15.90 s，该时延口径排除编解码准备时间。8 FPS 下本文流式运行 436 s 后才落后，稠密输入为 102 s，滞后第 95 百分位为 1.14 s；16 FPS 下分别为 281 s 与 28 s。固定 1 秒窗口延迟包含在流式定义中，编解码准备另行计时，两项时延分开报告。

下表给出固定 262,144 个标记上下文内可容纳的帧数与对应视频时长，数值为 3 个视频的中位数。它量化上下文容量收益，长会话回答质量随历史增长的变化需另行评测。

| FPS | Dense frames | TILESTREAM frames | Ratio |
| --- | --- | --- | --- |
| 8 | 1,168 (146 s) | 3,656 (457 s) | 3.1× |
| 16 | 1,168 (73 s) | 4,624 (289 s) | 4.0× |
| 24 | 1,176 (49 s) | 5,424 (226 s) | 4.6× |

8 FPS、16 FPS 与 24 FPS 下，本文可容纳帧数分别为稠密输入的 3.1 倍、4.0 倍和 4.6 倍，帧率越高相邻帧越冗余、合并收益越大。换算为时长，8 FPS 下为 457 s 对 146 s，24 FPS 下为 226 s 对 49 s。容量扩大对应有限上下文内的更长时长，原文明确指出 8 FPS 流约 7.6 分钟仍会填满上下文，后续内存或淘汰机制负责无界会话。

### 合并优于挑选的证据受分组差异限制，音频收益与视觉代价同现

消融在 1,000 步检查点进行，最终模型在 3,200 步评测，比较编解码图块挑选、比特代价合并、去音频与帧数上限。挑选方法采用先前工作的画布装箱流程，合并方法采用本文区域合并；两者在分组与分辨率上也不同，差异对应表示整体差异。

| Visual input | #F | RT | OVO-Bench BW | OVO-Bench FW | Avg | StreamingB. Avg |
| --- | --- | --- | --- | --- | --- | --- |
| Selection | 256 | 62.69 | 61.33 | 49.71 | 57.91 | 46.95 |
| Merge | 256 | 68.76 | 61.00 | 46.56 | 58.77 | 52.07 |
| Merge w/o audio | 256 | 68.52 | 61.48 | 50.36 | 60.12 | 50.02 |
| Merge | 128 | 67.30 | 56.21 | 51.75 | 58.42 | 49.37 |
| Merge | 512 | 69.19 | 57.64 | 52.48 | 59.77 | 52.31 |

256 帧时合并比挑选在 OVO-Bench 平均分高 0.86 分、StreamingBench 高 5.12 分，实时感知高 6.07 分，向后追溯接近，前向主动回应更低。这与全覆盖有益一致，全覆盖的单独因果贡献需隔离实验确认。帧数从 128 增至 256 有收益，增至 512 只再增 1.00 分与 0.24 分，因此最终上限取 256 帧。

去除音频时，StreamingBench 从 52.07 分降至 50.02 分，OVO-Bench 从 58.77 分升至 60.12 分，主要由前向主动回应从 46.56 分升至 50.36 分驱动。附录在最终检查点用同一配方复测得到相同方向：无音频时前向主动回应 58.72 分对 50.56 分、OVO-Bench 平均 64.06 分对 63.08 分，向后追溯低 5.08 分。音频是训练中新引入的能力，它帮助全模态子项，同时与部分纯视觉主动回应能力权衡。

同预算对照图有八个子图，横轴为对数尺度的每视频视觉标记数，纵轴为得分。蓝色实线圆点是本文在 32 至 256 帧上限下的结果，灰色虚线空心点是 Qwen3.5-9B 在相同平均标记数下使用稠密均匀帧的结果，浅色区域标记两套完整系统之间的差值。

![原论文 Figure 5：Accuracy at matched visual-token budgets.](/audio-research-portal/images/papers/2612.24502/figure-5-d4eae2ab30066025.png)

*论文图 5：相同平均视觉标记预算下编解码图块系统与稠密均匀帧系统的得分差（原论文 Figure 5）。*

在所报预算与基准上，编解码图块曲线位于稠密曲线上方，例如最小预算时 OVO-Bench 高 5.65 分、Video-MME-v2 非线性得分高 6.36 分，最大预算时 StreamingBench 高 11.16 分。用 9.6K 个标记时，本文在 StreamingBench 已超过基线 256 帧结果，标记数少 9.2 倍。对照同时改变后训练，测量对象是完整系统，等同适配的稠密模型属于未来工作，原文如此列明。

定性对照显示，合并把标记花在电路板纹理、移动手部等高代价区域，静态桌面与背景塌缩为大区域；挑选方法在若干帧只保留少数图块，丢弃大部分画面。八个可视化片段中，合并覆盖完整帧，挑选覆盖率只有 10% 至 15%，合成静态背景可减少 7 至 8 倍，第一人称骑行因相机运动只减少 2.5 倍。这解释了倍数随内容变化的原因，基准分数负责回答准确率问题，定性片段负责展示区域分配。

### 主动回应与计数仍弱，长会话容量和编解码准备构成部署边界

原文结论的边界首先在主动回应。模型在多数窗口保持沉默并在事件发生时开口，流式转写在 100 个窗口中有 86 个窗口发声，与视频语音密度接近；杯子洗牌演示漏掉后续洗牌，几何正方形演示未回答中途问题，变速箱维修的计数回答晚 30 s，番茄延时演示只报告一次变化。决定何时回答仍难于决定回答什么，计数数据有限与联合音频训练是原文提出但尚未完全隔离的原因。

部署边界包括三项。第一，上下文仍有限，上下文准入上限为 262,144 个标记，8 FPS 时约 7.6 分钟填满该上限，无界会话需要内存压缩或淘汰；准入判断要求此前窗口与下一窗口所需标记之和不超过上限，等于上限时仍可准入，超过时停止准入新窗口。第二，CPU 编解码准备在 24 FPS 时每窗第 95 百分位为 0.92 s，接近 1 秒预算，时延测试将这部分单独计时并排除在主时延之外。第三，效率测试使用训练视频与强制 25 个标记的回应，测量对象是吞吐，演示记录缺少参考标注，自然回应与答案质量需另行评测。

复现需要同时满足编解码与执行条件：用 x265 无损设置重新编码，按结果选择自适应或闭合 1 秒图像组，遵守最大区域 256 px 与上下文准入公式，并区分评测解码与演示采样设置。评测中多个基线使用贪心解码，演示采样使用温度 0.7、top-p 0.95、top-k 50，两者分开记录。原文只说明代码将公开，项目演示页当前可访问，可对照观看流式字幕，基准分数由基准评测回答，权重下载信息未见说明，代码与权重尚无法确认公开可用，演示页观看对应演示查看，系统直接运行需另行取得代码与权重。

对入门读者，选型判断应分开看三件事。需要长上下文与全模态流式理解时，编解码合并的标记与容量收益有明确量化证据；需要前向主动回应、重复计数或在 Video-MME 上保持基线水平时，本文证据显示代价仍在。若要验证自己的场景，应在同一协议下对照基线试听与试看流式字幕，记录何时开口、是否漏报事件以及上下文填满时间，平均分之外另看子项与时延。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz PCM 音频按 1 s 分块，每秒映射为 25 个音频标记；流式窗口有固定 1 s 延迟下限；视觉帧率评测覆盖 8 FPS、16 FPS 与 24 FPS；原文未披露统一 RTF 数值，效率以首次标记时间和流式滞后报告
- **训练与评测数据**：20 个来源约 2,157,140 个样本、去重后 34,335 小时视频，含视频问答 984,849 个、密集字幕 786,909 个、事件触发回应 223,742 个、流式转写 100,000 个、计数 41,686 个与幻觉检测 19,954 个，答案近乎均匀分布于视频内
- **算力与训练耗时**：64 个 GPU 训练 3,200 步、耗时 94.6 h，约 6.1K GPU 小时；使用 FSDP2 与 Ulysses 序列并行度 2、bf16 精度；效率测试使用 vLLM 与 262,144 个标记上下文
- **核心超参数与配置**：AdamW 学习率 0.00005、余弦衰减至 0.1 倍、1% 预热、权重衰减 0、梯度裁剪 1.0；序列打包至多 110K 个标记；x265 无损设置、CTU 64、最小 CU 8、无 B 帧、3 个参考帧、闭合图像组、场景切换 40；自适应图像组阈值为第 75 百分位、最少 8 帧、最多 64 帧，最大区域边长 256 px
- **推理速度与部署开销**：256 帧前缀中位首次标记时间从 10.50 s 降至 3.51 s，1,024 帧从 60.85 s 降至 15.90 s，均不含编解码准备；CPU 编解码准备每窗第 95 百分位在 8 FPS、16 FPS、24 FPS 下分别为 0.42 s、0.70 s、0.92 s
- **开源产物与协议状态**：原文称代码将公开于 GitHub 项目地址，项目演示页当前可访问；权重下载与可直接运行包未见说明，代码与权重尚无法确认公开可用
- **附录与补充材料要点**：附录给出编解码标记细节与合并伪代码、推理窗口标记与上下文准入、训练设置、评测执行模式、各基线设置、上下文容量、音频与主动回应诊断、流式演示统计及训练样本示例

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24502v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：StreamingBench 平均分 57.51 高于 Qwen3.5-9B 基线 48.23 且 OSU 子项 65.90 高于强基线 58.90。

- 核心优势：256 帧前缀首词元时间 3.51 秒低于稠密输入 10.50 秒且视觉词元减少 2.5 至 3.5 倍。

- 核心优势：1000 步消融中合并输入 StreamingBench 平均分 52.07 高于选块输入 46.95。

- 主要短板：FW 子项 50.56 低于基线 60.38 且 RTVU 78.32 低于基线 80.40、Video-MME 落后 2.67 分，未胜出项明确。

- 主要短板：与基线比较同时改变后训练与音频输入，同等后训练稠密模型尚未评测，合并增益未单独隔离。

- 主要短板：效率测量不含 CPU 编解码准备且使用训练视频与强制回复长度，24 FPS 下每窗口准备 p95 达 0.92 秒。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
