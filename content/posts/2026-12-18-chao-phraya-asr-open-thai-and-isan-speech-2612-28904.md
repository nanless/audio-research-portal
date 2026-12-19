---
title: "Chao Phraya ASR: Open Thai and Isan Speech Recognition from Public Data"
date: 2026-12-18
draft: false
tags: [语音识别, 迁移学习, 模型融合, 口音与方言]
categories: [论文速递]
description: "Chao Phraya ASR 以两级教师筛选公开语音、全参数微调 Pathumma 并回拉到 0.75 权重插值，在低算力下降低泰语与伊桑语加权 CER，但远场会议、域外讲座和拼写口径仍限制其泛化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28904"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Chao Phraya ASR：用公开数据微调泰语与伊桑语语音识别"
paper_digest_original_title: "Chao Phraya ASR: Open Thai and Isan Speech Recognition from Public Data"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28904v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28904v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28904v1.pdf"
paper_digest_version_manifest_sha256: "2f0d63f8a4a435294260151c2a5806fecc7ef0967fd9a60cc6f4622f54d65d92"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.accent-dialect","label":"口音与方言"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "Chao Phraya ASR 以两级教师筛选公开语音、全参数微调 Pathumma 并回拉到 0.75 权重插值，在低算力下降低泰语与伊桑语加权 CER，但远场会议、域外讲座和拼写口径仍限制其泛化。"
paper_digest_reader_sections: [{"heading":"泰语无空格、拼写分歧与远场会议为何放大公开数据微调难度","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"保持 618M 参数架构，用 80 ms 编码帧串起声学与词元历史","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"来源相关的两级教师筛选如何决定保留、回退或丢弃标签","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"全参数微调、移动平均与 0.75 权重插值的训练规则","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"六组公开测试的加权 CER、逐组差异与英文附带评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"权重平均、人工标签、拼写统一与错误形态的消融边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"远场、域外测试与许可边界，以及 110M 边缘模型的代价","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Mahasamut Lab, Thailand"],"name":"Phurinat Polasa"},{"affiliations":["Mahasamut Lab, Thailand"],"name":"Thanapon Thanadunpremdet"},{"affiliations":["Mahasamut Lab, Thailand"],"name":"Pattarapol Vanitchayakitpaiboon"},{"affiliations":["Mahasamut Lab, Thailand"],"name":"Phatthanasak Kraiduang"},{"affiliations":["Mahasamut Lab, Thailand"],"name":"Kritpawit Soongswang"},{"affiliations":["Mahasamut Lab, Thailand"],"name":"Narabodee Rodjananant"},{"affiliations":["SCB DataX, Thailand"],"name":"Saksorn Ruangtanusak"}]
paper_digest_abstract_sha256: "b28b43855d2d36684f56345287687ec2b5ee160661d1c4cf085ff93871c5e85c"
paper_digest_sidecars: {"citation.bib":{"sha256":"e1ea9f995417702c81db0e9e8af2487a76a7d13556c9840ff8407e4db0242e9c","url":"/audio-research-portal/client/papers/2026-12-18/2612-28904/citation.bib"},"citation.json":{"sha256":"ec014e2c4074d49a05ba9a6735e92c8e33f414164dd7b76f5fc757a3c9e0e7a2","url":"/audio-research-portal/client/papers/2026-12-18/2612-28904/citation.json"},"citation.ris":{"sha256":"bb120ca143bdfe95f7272e6b5729fc7e8c35b794e6fbb1f207eb09e561b5dee4","url":"/audio-research-portal/client/papers/2026-12-18/2612-28904/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3c003c466396722e3275b9b4f04aae8e7418a5e805522ed88e4d9314bb86dd6c","url":"/audio-research-portal/client/papers/2026-12-18/2612-28904/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2ff9ea158a615ee56db3218c993d8eed9ab5325917cf5c49fbe300ed823664fd"
paper_digest_api_reader_plan_sha256: "1a5e1bf08085048f4ceb7d559c23e01956bdd27ce6db00d56851cc5d2643d73a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "141cec34d32ab55bbd729d89e4d829196dfcfe9db119bb97c61869990dcdf002"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8e7cf48f96ee314997602e164dc6dd10bbc78d6c414c697120d7940bcd7b4ebc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ce150ace50a7c3c05697bef28c99e99061ef36f57014a38e8515b4c47f83556"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "44a7ae151c44f3a540a0ff71ae506234dffa91c72be249d23503d2437bed9c9e"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Chao Phraya ASR：用公开数据微调泰语与伊桑语语音识别

> 英文题目：*[Chao Phraya ASR: Open Thai and Isan Speech Recognition from Public Data](https://arxiv.org/abs/2612.28904v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 6.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.4/10 | 开源 6.0/10 | 可复现 7.4/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Phurinat Polasa：Mahasamut Lab, Thailand
- Thanapon Thanadunpremdet：Mahasamut Lab, Thailand
- Pattarapol Vanitchayakitpaiboon：Mahasamut Lab, Thailand
- Phatthanasak Kraiduang：Mahasamut Lab, Thailand
- Kritpawit Soongswang：Mahasamut Lab, Thailand
- Narabodee Rodjananant：Mahasamut Lab, Thailand
- Saksorn Ruangtanusak：SCB DataX, Thailand

## 📌 核心摘要

**问题与瓶颈：** 泰语及 Isan 方言转写没有词间空格，评测通常采用字符错误率（character error rate，CER），即按字符编辑距离比较参考与系统输出；口语与标准拼写差异、句中英语借词都会直接改变分数。公开录音大多没有人工转写，而一些已报告系统又使用了未公开录音，因此难以判断公开数据、标签筛选和有限算力各自能带来多少增益。论文以已经覆盖泰语的开放模型为起点，询问在公开数据和低算力预算下能否稳定改进，并检验这种改进在方言、会议、朗读和在线视频上的适用性。

**核心思路与方法架构：** 作者从 Pathumma ASR RNNT 0.6B 出发，保留其循环神经网络转导器（RNN transducer，RNNT）结构、2,048 个 SentencePiece 子词词表和贪婪解码。系统每 10 ms 取 80 维对数梅尔谱，经 ×8 卷积下采样为每 80 ms 一帧，送入 24 个宽 1,024、8 头、卷积核 9 的 FastConformer 块；编码器占 618M 参数中的 608M，预测网络和联合网络宽 640，输出 2,048 个词元再加空白。筛选后训练数据为 15,074 小时：2,354 小时采用人工标签，其余由 Pathumma RNNT 0.6B（T1）与 Pathumma FastConformer Large（T2）按一致性规则选取或替换标签，并对少量高频口语词统一拼写。全部参数按转录器损失微调，随后把起始权重与微调权重按 \(\theta_\alpha=\alpha\theta_{\mathrm{ft}}+(1-\alpha)\theta_{\mathrm{start}}\) 插值，开发集选定 \(\alpha=0.75\)；推理仍只运行一个模型，超过 28 秒的录音在静音处切段，每帧最多输出 10 个符号。

**关键实验与核心代价：** 六组公开测试的加权 CER 为 12.80%，论文报告相对起始 Pathumma 的 14.55% 降低 1.76 个百分点（95% 区间 1.59 至 1.93），相对采用 4 候选束搜索的 VISAI OpenSpeech 的 13.47% 降低 0.67 个百分点（0.40 至 0.94）；但 OpenThai2.1 ASR Offline（11.41%）与 Pruksa v3.0（12.10%）低于本文系统，因此不是总体最优。增益集中在近讲会议（18.76% 至 15.45%）、远讲会议（48.13% 至 44.11%）和 Isan（7.44% 至 4.83%），原文称这三组贡献 92% 的加权改善；Isan 的 114 名测试说话人也出现在官方训练划分，训练标签采用标准泰文拼写，若按该拼写参考计分，Isan CER 为 2.33%。仅人工标签已使加权 CER 降到 13.03%，加入机器标注后到 12.80%，原文报告约再降 0.23 个百分点；插值相对仅微调的 12.91% 约贡献 0.1 个百分点，第二次完整训练为 12.82%。主模型微调约耗 16 GPU 小时，教师转写另约 19 GPU 小时；110M 边缘模型加权 CER 为 14.77%，在 8 个 CPU 线程上典型片段需 0.05 秒，而 618M 模型需 0.14 秒。

**适用边界与深读导览：** 六组中有五组使用了相应语料的官方训练划分，仅 TVSpeech 未使用；远场会议 CER 仍为 44.11%，模型的空输出主要继承自起始模型。论文记录了文本、录音身份和音频指纹的测试重叠排查，仍留下 1 处 12 字符文本匹配，Pathumma 原始训练数据也未公开，故不能把结果外推为完全未见域的泛化。作者还披露若干数据权重、起始方案和计分规则在看过部分测试分数后确定，权重以 CC BY-NC-SA 4.0 发布而不授权商用；深读时应结合同配方复跑、拼写统一、Isan 两套参考拼写和独立 Leaderboard 复跑判断小差异，而不只看 12.80% 的单一总分。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/Mahasamut-Lab/chaophraya-asr-th-large> — 链接可访问（HTTP 200）；含权重文件（.nemo/.onnx/.safetensors），许可证：cc-by-nc-sa-4.0

- 模型相关资源：<https://huggingface.co/Mahasamut-Lab/chaophraya-asr-th-edge> — 链接可访问（HTTP 200）；含权重文件（.nemo/.onnx/.safetensors），许可证：cc-by-nc-sa-4.0

- 论文所列链接：<https://huggingface.co/nectec/Pathumma-asr-rnnt-0.6b> — 链接可访问（HTTP 200）

- 论文所列链接：<https://arxiv.org/abs/2611.41102> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/k2-fsa/sherpa-onnx> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 泰语无空格、拼写分歧与远场会议为何放大公开数据微调难度

语音识别把一段波形映射为词元或字符序列。泰语词间通常无空格，因此本文用字符错误率（CER）比较系统：将参考与识别文本转为口语形式，删去空格和标点，累计字符级替换、删除、插入次数，再除以参考字符数。该口径会计入书写差异：同一口语词的标准写法与口语写法可能只差一个字符，系统读音正确时仍会因拼写不同而记错。

公开泰语语音的难点在于数据量与标签质量不同步。下载的网页、视频和会议录音中，人工转写只占少数；人工语料为 2,354 小时，其中泰语 885 小时。从随机初始化或不懂泰语的通用模型训练，需要先建立泰语声学与正字法基础；从已懂泰语的开放模型微调，则要处理机器标签噪声、口语拼写混合和域外能力遗忘。

本文以 Pathumma ASR RNNT 0.6B 为起点。它已具备泰语识别能力，研究重点转为：在公开数据和有限算力下，如何筛出可用机器标签、如何使用人工语料，以及是否将微调权重与起始权重插值以维护原有能力。作者还报告远场会议、伊桑方言、英文夹杂、测试集重叠与榜单曝光，使读者能把加权分数与适用场景放在一起判断。

主要瓶颈有 3 类。第一，公开数据源与 6 个测试领域的匹配度不同：伊桑和会议训练量小却可重复采样，线上视频含较多机器标签。第二，长尾拼写和英文混写会带来 CER 惩罚，模型也可能将标准泰语拼写写入伊桑参考。第三，远场录音的信噪比与混响较差，删除错误和空输出会主导失败。后续实验围绕这些矛盾评估收益与代价。

### 保持 618M 参数架构，用 80 ms 编码帧串起声学与词元历史

相对同一 Pathumma 检查点的 Pruksa v3.0，本文沿用编解码结构和词表；Pruksa v3.0 用约 3,260 小时微调并以 70/30 比例与起始权重平均，本文加入 GigaSpeech 2 等公开源，最终对全模型作 0.75 权重插值。Chao Phraya ASR 保留 FastConformer-RNNT，最终 618M 参数中编码器占 608M，输出由 2,048 个 SentencePiece 词元与 1 个空白符组成。

数据增量可按张量原料理解：18,350 小时原始材料经筛选保留 15,074 小时，其中 12,720 小时是经过教师检查的网页或机器标签，2,354 小时保留人工标签；训练按固定源权重采样，模型实际看到约 14,200 小时，小语料被重复多次。筛选与拼写处理改变监督文本，全参数微调改变权重，随后在参数空间与起始模型插值。

#### 1 秒音频如何经过 3 个分支

取一段 1 秒波形作为贯穿样本。原文未给出采样率，以下只依据披露信息计算：每 10 ms 计算 80 维对数梅尔（log-mel）特征，名义上得到约 100 个特征帧。经 8 倍卷积下采样后，编码器帧步长为 80 ms，理想对齐时 1 秒约为 12.5 帧；卷积边界与取整规则未披露，因此写作约 12 或 13 个编码帧，输入采样点数仍属未披露。

每个编码帧进入 24 个 FastConformer 块，块内模型维度 1,024、8 个注意力头、卷积核 9，输出为逐帧 1,024 维表示。预测网络走另一路，从上一已发射词元或空白符的历史出发，经 2 层、每层宽度 640 的循环网络得到 640 维状态。联合网络将声学分支与预测分支汇合到宽度 640；原文未披露汇合前的中间投影维数，最终给出 2,048 个 SentencePiece 词元与 1 个空白符的分数。

RNNT 在每一编码帧决定发射词元或空白；本文贪心解码每帧最多发射 10 个符号。已发射词元回到预测网络，成为下一时间步的历史输入，这是推理时的自回归方向；训练时，同一变换器损失对参数求梯度。录音超过 28 s 时，解码器在前一次切点后的 12 至 28 s 间选最安静点切开，各段独立解码，因此长会议缺少跨段上下文。

下面的架构示意把 3 路关系放在同一张图中：左侧是 80 维、10 ms 的对数梅尔特征与 8 倍下采样，中间虚线框是堆叠 24 次的 FastConformer 编码器，右侧是预测网络、联合网络和词元或空白输出。沿箭头可看到声学帧与历史词元在何处汇合。

![原论文 Figure 1：Architecture of Chao Phraya ASR, unchanged from Pathumma ASR RNNT 0.6B \[6\].](/audio-research-portal/images/papers/2612.28904/figure-1-e5039a43907316c6.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：FastConformer 编码器、预测网络与联合网络的 RNNT 架构（原论文 Figure 1）。*

图中联合网络输出词元或空白，并将已发射词元回送到预测网络；文本分支承担自回归历史状态，与声学分支在联合网络汇合。编码器块内画出了两段半前馈、8 头自注意力、核宽 9 的卷积、残差相加与层归一化。整个结构继承自起始模型，后续收益主要来自数据筛选、微调和参数插值。

### 来源相关的两级教师筛选如何决定保留、回退或丢弃标签

待筛标签有两种教师输出：\(T_1\) 来自 Pathumma ASR RNNT 0.6B，\(T_2\) 来自 Pathumma FastConformer Large；\(L\) 表示语料自带转写。比较函数 \(d(a,b)\) 先删除空格和拉丁字母，再算两段文本的 CER，因此一方用泰文拼英文词、另一方写拉丁字母时，文字系统差异本身被排除在比较之外。每个来源内部的规则从上到下尝试，满足首条即采用，全部不满足就丢弃。

下表列出各来源的条件与最终标签。阅读时关注两点：第一，\(L\)、\(T_1\)、\(T_2\) 的条件是并列阈值，按优先级逐条检查；第二，所有阈值均按“小于等于” 判定，达到边界也算满足。表中空白来源单元格表示沿用上一行的来源组。

| Source | Condition | Label |
| --- | --- | --- |
| GigaSpeech 2, WorldSpeech, YODAS2-Sidon | 𝑑(𝐿,𝑇1) ≤0.10 and 𝑇1 contains Latin words | 𝑇1 |
|  | 𝑑(𝐿,𝑇1) ≤0.15 | 𝐿 |
|  | 𝑑(𝑇1,𝑇2) ≤0.05 | 𝑇1 |
| YODAS1 | 𝑑(𝐿,𝑇1) ≤0.15 or 𝑑(𝑇1,𝑇2) ≤0.10 | 𝑇1 |
| YODAS3, THAI-SER | 𝑑(𝑇1,𝑇2) ≤0.10 | 𝑇1 |
| Porjai Central, Porjai Korat | 𝑑(𝐿,𝑇1) ≤0.5 | 𝐿 |
| Other human-labelled corpora | always | 𝐿 |

规则按来源分组后，网页与机器标签来源优先保留与 \(T_1\) 较接近的原转写，或在两个教师意见一致时采用 \(T_1\)；对 YODAS1 允许用 \(d(L,T_1)\le 0.15\) 或教师间 \(d(T_1,T_2)\le 0.10\) 任一项回退到 \(T_1\)。YODAS3 与 THAI-SER 依赖教师一致，只在 \(d(T_1,T_2)\le 0.10\) 时采用 \(T_1\)；Porjai Central 和 Korat 用较宽松的 \(d(L,T_1)\le 0.5\) 核对错位，其他人工语料始终保留 \(L\)。

#### 麦克风选择、拼写统一与存活率

THAI-SER 同一句话由多个麦克风同时录制，作者把最接近且能通过筛选的麦克风标签赋给所有通道；这会把同一话语各通道的标签统一到所选麦克风结果。Porjai Khummuang 当时未经教师转写，错位检查只覆盖做过教师转写的部分，Khummuang 部分因此未纳入。所有来源都保留每秒 2 至 30 个字符（含边界）的片段；按音频时长计，GigaSpeech 2 约 95% 存活，YODAS3 约 40% 存活。

口语中高频词常见标准与口语两种写法。作者把筛选后标签中的“มั้ย” 统一为“ไหม”、把“เค้า” 统一为“เขา”、把“อ่ะ” 统一为“อะ”，并给含相同字符但语义无关的词设例外表。教师输出存在差异：YODAS3 教师文本里 68% 的疑问语气词和 57% 的第三人称代词取口语写法，GigaSpeech 2 主要取标准写法。统一规则改动 1.7% 的筛选片段，在 YODAS3 为 13%，在 THAI-SER 为 24%；人工标签包括 LOTUSDIS 保持原样。

筛后总量与采样比例分开看：GigaSpeech 2 占保留小时数的 65%，按固定源权重采样后占模型实际听到音频的 14.5%；伊桑语料从原始占比很小升到实际音频的 9.2%，LOTUSDIS 从 0.6% 升到 5.8%。小语料因此能影响方言与会议表现；重复采样也使其有效样本多样性低于原始小时数。

#### 测试集重叠的文本与音频检索

训练集还与 38,494 个测试片段做过文本和音频指纹检索。口语形式转写与测试参考相同且长度至少 12 个字符的训练片段被删除；LOTUSDIS 无共享会话，FLEURS 无共享句子。GigaSpeech 2 的测试标识与训练录音之间缺少映射，该来源依赖音频搜索。音频侧为 12,500,000 个泰语训练与验证片段计算地标指纹；控制组把 235 段测试摘录重新编码后有 232 段被找回。真实数据发现 1 条电视收视公告及 10 条共享短音乐或 1 至 3 秒歧义片段，相关训练片段全部移除，整套流程共删 2.6 小时。最后文本比较又发现 1 条 12 字符匹配仍留在数据中。

### 全参数微调、移动平均与 0.75 权重插值的训练规则

#### 全参数微调、优化器与移动平均

微调阶段更新编码器、预测网络与联合网络的全部参数，使用 RNNT 损失。训练持续 19,199 步，原文称每步约覆盖 2,700 秒音频、总共看到约 14,200 小时；检查点存的是移动平均权重，因此最终判断须区分单步权重与用于评估的平均权重。

优化器为 AdamW，一阶与二阶动量系数分别为 0.9 和 0.98，权重衰减 \(10^{-3}\)。学习率在前 1,000 步升到 \(10^{-4}\)，随后按余弦曲线降到 \(10^{-6}\)；梯度范数裁剪为 1.0，采用 bfloat16 混合精度。数据增强包括速度扰动、SpecAugment、对 30% 片段加房间脉冲响应、对 25% 加 5 至 30 dB 噪声，以及 5% 的 Opus 压缩；速度倍率、脉冲响应库等细节原文未披露。

权重指数移动平均的衰减系数为 0.9995，每 1,000 步评估一次，保留验证 CER 最低的检查点；原文说选中第 19,000 步。微调用 3 块 NVIDIA H200 GPU 约 5.2 小时，折合约 16 GPU 小时，且服务器还运行其他任务；两个教师转写所有待筛数据另耗约 19 GPU 小时，因此 16 GPU 小时对应微调，造标签成本另计。

#### 权重插值与固定选择规则

插值在参数空间进行：\(\theta_{\alpha}=\alpha\theta_{\mathrm{ft}}+(1-\alpha)\theta_{\mathrm{start}}\)，\(\alpha\in\{0,0.25,0.5,0.75,1\}\)。其中 \(\theta_{\mathrm{start}}\) 是起始模型权重的向量，\(\theta_{\mathrm{ft}}\) 是微调后的权重向量，\(\alpha=0\) 回到起始模型，\(\alpha=1\) 完全采用微调模型。它把两套参数平均成一套可单独推理的权重；输出概率与对数几率保持单模型路径，推理计算量与单模型相当。

选择规则在训练前确定。候选模型的讲座代理集 CER 须不大于起始模型 CER 加 0.5 个百分点，等于边界时同样合格；在合格者中取 5 个开发集（共 2,618 个片段）加权 CER 最低者。代理集是 11 段 YODAS 在线讲座，共 2.34 小时，并与相关视频一起留出训练，参考文本是未核实的上传者字幕；TVSpeech 无开发集，故相应权重重归一化。规则还纳入最后检查点在 \(\alpha=0.25\) 与 \(\alpha=0.5\) 时的插值候选，最终选 \(\alpha=0.75\)。

### 六组公开测试的加权 CER、逐组差异与英文附带评测

#### 6 组测试的加权口径与主结果

评测遵循 Thai ASR Leaderboard 6 组：FLEURS 泰语朗读、Typhoon 伊桑方言、TVSpeech 电视、GigaSpeech 2 在线视频、LOTUSDIS 近麦会议与远麦会议。伊桑每条音频有伊桑拼写和标准泰语拼写两份参考，榜单口径按伊桑拼写计分。参考与假设先转口语形式并删去空格、标点，再在每组内部把编辑次数相加后除以参考字符数，得到组 CER；该做法对应组内汇总编辑次数，逐句 CER 宏平均会给出不同的权重。

6 组加权 CER 再以 0.15、0.15、0.175、0.175、0.25、0.10 顺序加权上述组 CER，这也不同于把所有片段混在一起按总参考字符算一个微平均。置信区间用配对自助法重采 5,000 次，并按依赖单位重采：GigaSpeech 2 的 32 个录音、TVSpeech 的 18 个视频、伊桑的 114 位说话人和 LOTUSDIS 的 11 场会议；区间不含训练轮次之间的随机性。作者自跑 Pathumma 与 VISAI 得到 14.55% 和 13.47%，榜单公布值为 14.49% 和 13.48%，用以核对计分。

先看 6 组统一口径下的起始与最终加权 CER。下表列出起始模型与最终模型的 6 组加权 CER，数值取原文结论句，均为删除空格与标点并按组汇总后的 6 组加权口径。

| 模型 | 6 组加权 CER |
| --- | --- |
| Pathumma ASR RNNT 0.6B（起始模型） | 14.55% |
| Chao Phraya ASR（贪心解码） | 12.80% |

从起始模型到最终模型，6 组加权 CER 由 14.55% 降到 12.80%，原文给出改善 1.76 个百分点（95% 置信区间 1.59 至 1.93）。VISAI OpenSpeech 在束宽 4 的束搜索下为 13.47%，所以最终模型以贪心解码仍改善 0.67 个百分点（0.40 至 0.94）；对 VISAI 贪心版的加权改善为 0.98 个百分点（0.66 至 1.33）。这些是本文自跑同口径结果，解码过程无语言模型参与。

下面的两组差值图进一步把对比拆到 6 个测试组和加权行。横轴单位是 CER 百分点，负值表示 Chao Phraya ASR 的 CER 更低；点和横线表示点估计及 95% 配对自助区间，竖线为零差值界线。左半对比起始模型，右半对比束搜索版 VISAI。

![原论文 Figure 4：Difference in CER between Chao Phraya ASR and two systems that we ran ourselves, with 95%…](/audio-research-portal/images/papers/2612.28904/figure-4-b356cdb19f1bde9d.png)

*论文图 4：Chao 对 Pathumma 与 VISAI 的逐组和加权 CER 差值，负值有利（原论文 Figure 4）。*

左半对 Pathumma 的 6 组点估计均为负，伊桑、近麦和远麦分别改善 2.60、3.32 和 4.02 个百分点；TVSpeech 的点估计为 −0.17，图中其区间右端位于零线左侧、未跨过零线，稳定性有限。右半对 VISAI 束搜索时，FLEURS 与近麦为负，伊桑的 \(-0.08\) 点区间跨零，TVSpeech 与 GigaSpeech 2 为正 1.47 与 1.48 点，远麦也为正 0.97 点，显示总分占优与逐领域优势各有分布；远麦对 VISAI 贪心版则几乎相同。

#### 逐组收益、拼写代价与榜单复评

相对起始模型的加权改善高度集中。原文报告伊桑从 7.44% 降到 4.83%、近麦从 18.76% 降到 15.45%、远麦从 48.13% 降到 44.11%，3 组贡献加权改善的 92%；朗读、电视和在线视频的改善仅 0.17 至 0.38 个百分点。这些大收益来自匹配训练域：伊桑和 LOTUSDIS 官方训练划分都在训练集中，FLEURS 与 GigaSpeech 2 也一样，因此加权总分反映这 6 个公开组的表现，跨域外推需另看。

伊桑分数还要看拼写对象。训练标签采用标准泰语拼写，而榜单参考采用伊桑拼写；若按随语料附带的标准泰语参考重评，最终模型伊桑 CER 会从 4.83% 降到 2.33%。该差异来自参考拼写换算：模型将方言词写成中部泰语标准形式，在标准拼写下记错减少。论文训练标签采用标准泰语拼写，伊桑拼写标签训练留待后续。

榜单维护者用发布检查点在 2026 年 12 月 16 日复评。大模型 6 组公开集得到 12.58%，与作者自评 12.80% 不同；其中近麦和远麦分别低 0.46 与 1.07 点，FLEURS 高 0.19 点，原因未查明。私密讲座集 CER 为 22.41%，应用榜单拼写词典后为 17.32%，远差于作者代理集的 13.36%；7 组综合指数 15.28%，在 62 个系统中名列 11、32 个开放权重系统中名列 3。110M 边缘版综合 17.68%，名列 19。

#### 英文附带评测能支持什么

训练含少量英文：英文数据约占采样片段的 5%、采样音频的 9%，主要用于让模型处理泰语中的英文词。英文测试以词错误率（WER）计分，按 Whisper 规范化，并剔除参考为空或标记忽略的 1,027 条。原文未说明均值列内部如何加权；此处保留原表 Avg. 列，其内部加权方式以原文为准。

| System | Params | Avg. | LS clean | LS other | AMI | Earn.-22 | GigaSp. | SPGI | VoxPop. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Parakeet TDT 0.6B v2 | 0.6B | 6.44 | 1.69 | 3.19 | 11.16 | 11.15 | 9.74 | 2.17 | 5.95 |
| Whisper large-v3 | 1.55B | 7.95 | 2.01 | 3.91 | 15.95 | 11.29 | 10.02 | 2.94 | 9.54 |
| VISAI OpenSpeech, greedy | 337M | 7.53 | 3.42 | 7.11 | 10.24 | 12.02 | 10.44 | 2.44 | 7.06 |
| Pathumma RNNT 0.6B (our run) | 0.6B | 13.04 | 2.48 | 5.29 | 28.88 | 23.05 | 14.78 | 6.61 | 10.21 |
| Chao Phraya ASR (our run) | 0.6B | 10.93 | 2.28 | 4.77 | 26.03 | 17.69 | 13.03 | 4.95 | 7.79 |

最终模型相对 Pathumma 在七项英文测试上都降低 WER，平均从 13.04% 到 10.93%，其中 Earnings-22 降幅较大，AMI 仍高。VISAI 贪心版平均 7.53% 明显更低，AMI 为 10.24% 对 26.03%；Chao 在两个 LibriSpeech 子集优于 VISAI，在 VoxPopuli 略差，其余英文组落后。作者使用了 LibriSpeech 和 VoxPopuli 的训练划分，英文测试集重叠检查尚未进行；纯英文场景更适合专用模型，这张表说明的是混入少量英文数据后泰语系统的附带表现。

### 权重平均、人工标签、拼写统一与错误形态的消融边界

#### 训练决策消融与两轮重复

主要收益来自微调：仅微调时为 12.91%，插值到 \(\alpha=0.75\) 后为 12.80%，约再降 0.1 点。插值帮助 GigaSpeech 2（11.17% 到 10.99%）和远麦（44.74% 到 44.11%），伊桑从 4.75% 回到 4.83%。这显示回拉起始权重在抑制遗忘与适应训练域之间形成代价。

完整配方重训一次得 12.82%，与发布模型 12.80% 差 0.02 点，差值 95% 区间 \(-0.03\) 至 \(+0.07\)。单组波动更大：重复运行远麦高 0.24 点、近麦高 0.12 点、TVSpeech 低 0.11 点；两个会议组的自助区间甚至在配方相同情况下不含零。现有两轮完整训练与每个单项改动一轮，对很小配方差的区分能力有限。

只用人工标签时，训练到第 6,000 步即获得最低验证 CER，插值后 6 组加权 CER 为 13.03%。2,354 小时人工语料已提供约 1.5 个百分点的总改善；再加入 12,720 小时机器标签，只额外降低 0.23 点（区间 0.10 至 0.36，换重复运行计算为 0.21 点，0.07 至 0.34）。收益集中于 GigaSpeech 2（12.25% 到 10.99%），其中可能包含训练与同源测试的匹配因素；近麦差值接近运行波动，电视反而变差且 18 个视频的区间含零。

不统一标签拼写的重复运行加权 12.81%，与发布的 12.80% 差 0.01 点（\(-0.06\) 至 \(+0.03\)），总收益接近零；它在 GigaSpeech 2 帮助 0.17 或 0.21 点，却使 FLEURS 差 0.10 或 0.08 点，因规则只影响 1.7% 保留片段。无泰语起点的旧模型从配置看总曝光超 106,000 小时、耗约 130 GPU 小时，最好为 13.93%；Pathumma 起点在前 2,000 步内已越过旧模型最佳验证 CER，分词器、损失、采样权重与拼写也同时改变，因此 1.13 点差包含多项因素。

#### 训练曲线与插值权重的图像证据

下面左图比较两种初始化下验证 CER 随累计音频的变化，右图比较开发集 CER 相对起始模型的百分比变化与插值权重。左图曲线使用移动平均权重和变换器解码，实线首个点取在 30 步预热后；虚线只显示旧模型验证 CER 低于 20% 后的第一阶段。右图竖虚线标出发布模型选的 \(\alpha=0.75\)，伊桑曲线因数值超出纵轴被移到图外说明。

![原论文 Figure 3：(a) Validation CER during training, measured with transducer decoding on moving-average weights.](/audio-research-portal/images/papers/2612.28904/figure-3-f4aea244f444dd88.png)

*论文图 3：验证 CER 随训练曝光量变化，以及开发 CER 随插值权重的相对变化（原论文 Figure 3）。*

子图（a）中，蓝色实线在约 15,000 小时音频以内就降到 10% 以下，灰色虚线即使超过 100,000 小时仍只接近 11%，两者在数据、分词器和训练配置上同时存在差异。子图（b）中，蓝色加权开发曲线在竖线 0.75 附近达到图示最低，继续到 1 又回升；红色讲座代理曲线也从 0 向下，插值选择同时受代理集门槛约束。原论文图注和正文报告伊桑曲线超出纵轴显示范围：\(\alpha=0.75\) 时相对变化为 −67%，\(\alpha=1\) 时为 −69%；实际（b）面板像素中未绘制该曲线、数值或文字说明，相关数字仅据原文图注与正文记录。

#### 错误类型、空输出与继承问题

错误分析把 38,494 个测试输出分为字符替换、删除、插入，并统计 3 类失效：空输出；长度超过参考 2 倍再加 10 个字符的失控输出；循环，即参考中无对应重复、而输出里由 4 至 60 个字符组成的单元连续出现至少 3 次。替换、删除、插入是参考字符百分比，失效项是片段计数，两者分母不同。下图 3 种系统都取贪心解码。

![原论文 Figure 5：Left: error types as a percentage of reference characters.](/audio-research-portal/images/papers/2612.28904/figure-5-907e87dbe7e8c9ff.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 5）

*论文图 5：三种系统在非会议、近麦、远麦上的错误构成与空输出计数（原论文 Figure 5）。*

从图左侧看，远场三系统的条形均以删除错误占比最大；近麦中 Chao 相对 Pathumma 的总 CER 改进主要来自删除错误（Deletions）下降（Table 8 为 8.98% 对 11.58%），替换与插入项差异较小（4.35% 对 4.95%、2.11% 对 2.23%）；VISAI 空输出少，但总 CER 仍高于前两者。右侧空输出柱显示远场的主要失效是空输出：Chao 与 Pathumma 的远麦空输出都很高，VISAI 也增加但明显少得多。这说明 Chao 在降低 CER 的同时，空输出水平延续了起始模型的特征。

下表列出原文 Table 8 中 3 套贪心解码系统的 CER、空输出、失控与循环计数子集；替换、删除、插入列与 VISAI 束搜索行未在本表展开。

| System | Group | CER | Empty | Runaway | Loop |
| --- | --- | --- | --- | --- | --- |
| Chao Phraya ASR, greedy | Non-meeting | 8.85 | 61 | 8 | 6 |
|  | Close mic | 15.45 | 190 | 1 | 16 |
|  | Far mic | 44.11 | 743 | 0 | 4 |
| Pathumma RNNT 0.6B, greedy | Non-meeting | 9.24 | 41 | 7 | 8 |
|  | Close mic | 18.76 | 179 | 3 | 11 |
|  | Far mic | 48.13 | 738 | 0 | 5 |
| VISAI OpenSpeech, greedy | Non-meeting | 7.97 | 20 | 9 | 8 |
|  | Close mic | 20.48 | 27 | 2 | 22 |
|  | Far mic | 44.12 | 129 | 2 | 15 |

表中空输出总数可由 3 套系统各自的 3 个组行相加核对：Chao 为 994，Pathumma 为 958，VISAI 贪心为 176；其中远麦分别为 743、738 与 129。Chao 的 994 空输出里 743 来自远麦，说明微调后空输出水平仍接近起始模型。循环错误在 Chao 共 26 次，在 VISAI 贪心为 45 次，原文称其稀少；失控输出定义与 VISAI 报告相近，两项定义存在差异，计数比较需按定义解读。表中每行 CER 是组 CER，空输出与循环数是片段数，分属不同分母。

### 远场、域外测试与许可边界，以及 110M 边缘模型的代价

#### 110M 边缘模型与 CPU 执行代价

面向仅有 CPU 的机器，作者另训 110M 参数边缘模型：FastConformer 改为 17 个块、维度 512，编码器从英文 Parakeet TDT-CTC 110M 起，解码器按 2,048 泰英词表重训；训练用词元与时长变换器加权重 0.3 的辅助 CTC 损失。机器标签又用旧模型第二阶段检查点作 \(T_1\)、Pathumma 作 \(T_2\) 重筛，剩 15,242 小时；第一、二阶段分别曝光约 130,600 与 7,000 小时，耗约 96 GPU 小时。最终按 0.75 与 0.25 平均两阶段权重并用 CTC 头解码，拼写未作统一。

边缘模型 6 组加权 CER 为 14.77%，比大模型高 1.97 点，也比 0.6B 起始模型高 0.22 点；它在伊桑与近麦优于起始模型，在其余 4 组更差，远麦差距最大。与相近参数开放模型相比，它优于 Pathumma FastConformer Large 的 16.61%，却落后参数不到一半的 PoopeyASR 13.33%；量化到 int8 后加权 CER 仍为 14.77%，没有观察到额外损失。

下表给出 200 条平均 5.6 s 开发片段的延迟与吞吐，延迟为一次一个请求时的 p50、p95；GPU 条件为一块 H200，批量吞吐另按 64 条一批测；CPU 条件为共享 Intel Xeon Platinum 8558P 服务器上的 8 线程和 sherpa-onnx int8 ONNX 权重。×RT 表示每秒计算能处理的音频秒数，数值越大越快；服务器测量时还运行其他任务，因此只作参考。

| Model | p50 (s) | H200 GPU p95 (s) | H200 GPU ×RT, batch | 8 CPU threads p50 (s) | 8 CPU threads p95 (s) | ×RT |
| --- | --- | --- | --- | --- | --- | --- |
| Chao Phraya ASR | 0.051 | 0.070 | 4,138 | 0.14 | 0.36 | 34.4 |
| Edge model, TDT | 0.037 | 0.053 | 5,895 | 0.05 | 0.14 | 90.9 |
| Edge model, CTC | 0.034 | 0.050 | 5,943 | 0.05 | 0.13 | 93.1 |

按表内条件，大模型在 H200 上单请求 p50 为 0.051 s、p95 为 0.070 s，CPU 8 线程升到 0.14 s 与 0.36 s；边缘模型 CPU p50 降到 0.05 s，p95 为 0.14 或 0.13 s，批量 GPU ×RT 也从大模型的 4,138 升到 5,895 或 5,943，CPU ×RT 从 34.4 升到 90.9 或 93.1。这里 CPU 用 int8，GPU 用单 H200；大模型与边缘版的解码头不同，0.14 s 与 0.05 s 的差异包含参数量、量化和解码头多项来源。

#### 适用边界、测试暴露与未解问题

远场会议仍是主要弱点：较差录音上约 7% 输出为空，错误以删除为主；6 组测试中除 TVSpeech 外其余 5 组都用了对应语料训练划分，所以新录音类型上的表现可能低于总分暗示。作者自己的讲座代理从起始 13.74% 只降到 13.36%，重复运行为 13.59%，而榜单私密讲座仍远差于代理集，说明代理集不能代表私密讲座。LOTUSDIS 仅 11 场会议，结果受少数说话人和房间影响。

Porjai Khummuang 在训练时未做错位检查。作者后来用 Pathumma 与该模型转写，在 24,176 条训练片段中有 1,130 条（1.6 小时）2 模型 CER 均高于 50%，部分确为截断或带错句，但未逐条听核；这块占采样音频 0.6%，影响未测。伊桑测试的 114 位说话人全出现在官方训练划分，Pathumma 未公开训练集也可能见过测试录音，这两类暴露无法移除；文本与音频检索仍留下个别匹配。

复现结论的边界也很清楚：每个单项改动只训练一轮，完整配方只训练两轮，配方间小于运行波动的差值无法判定；作者没有用未筛选标签训练，因此筛选本身贡献未知；伊桑拼写训练也未尝试。模型不输出标点、时间戳或说话人分离标注，即不回答谁在何时说话，也几乎不写阿拉伯数字和大写字母。部分训练语料带非商业或研究条款，发布权重采用 CC BY-NC-SA 4.0，明确不适用于商业用途。

#### 公开权重与复现材料

代码与权重状态分开看：作者已公开大模型与边缘模型权重，两个 Hugging Face 链接当前可确认可用；完整训练代码仓库或一键复现脚本在原文中未列出，只说明用 NVIDIA NeMo 与 Lhotse 训练，发布权重支持 Hugging Face Transformers 与 sherpa-onnx。附录 A 披露开发时见过若干测试分数：检查点、插值权重和解码头最终按开发集选，但重开 Pathumma 起点、提高会议与伊桑采样权重、增加房间脉冲响应比例等决定看过先前模型测试分；伊桑计分也曾从较接近两份参考任一份改为榜单单一伊桑拼写口径。附录 B 是错误计数。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为每 10 ms 一帧的 80 维对数梅尔特征；8 倍卷积下采样后编码器帧步长为 80 ms。原文未披露采样率、帧长、码率、前瞻窗口或流式缓存；长音频在前一切点后 12 至 28 s 的最安静点切分，贪心解码每个编码帧最多发射 10 个符号，输出 2,048 个 SentencePiece 词元加 1 个空白符。
- **训练与评测数据**：原始 18,350 小时经筛选保留 15,074 小时，其中 12,720 小时为经两个教师模型筛选的网页或机器标签，2,354 小时为人工标签（含泰语 885 小时）；来源包括 GigaSpeech 2、YODAS 系列、WorldSpeech、THAI-SER、Porjai、LOTUSDIS、伊桑语料、FLEURS、LibriSpeech 与 VoxPopuli。按固定源权重采样后模型见约 14,200 小时。
- **算力与训练耗时**：大模型用 3 块 NVIDIA H200 GPU 微调约 5.2 小时，原文计约 16 GPU 小时，服务器同时服务其他任务；两教师转写另耗约 19 GPU 小时。无泰语起点旧模型约 130 GPU 小时；110M 边缘模型约 96 GPU 小时。推理测速用一块 H200 及 8 线程共享 Intel Xeon Platinum 8558P CPU。
- **核心超参数与配置**：全参数用 RNNT 损失更新，19,199 步，每步约 2,700 s 音频；AdamW 一阶、二阶动量系数 0.9 与 0.98，权重衰减 0.001，学习率前 1,000 步升到 0.0001 再余弦降到 0.000001，梯度范数裁剪 1.0，bfloat16 混合精度；移动平均衰减 0.9995，选第 19,000 步；插值权重在 0、0.25、0.5、0.75、1 中按开发规则选 0.75。
- **推理速度与部署开销**：大模型 618M 参数，其中编码器 608M；边缘版 110M。长录音超 28 s 分段，贪心每帧最多 10 个符号。H200 单请求 p50 0.051 s、p95 0.070 s，批量 ×RT 4,138；8 线程 CPU p50 0.14 s、p95 0.36 s、×RT 34.4。边缘版 int8 在 CPU p50 0.05 s，×RT 约 91 至 93；测量受共享服务器影响。
- **开源产物与协议状态**：作者已在 Hugging Face 公开大模型与边缘模型权重，两个链接当前可确认可用；起始 Pathumma 权重与 sherpa-onnx 是第三方资源。原文未给出作者自有的完整训练代码仓库或复现脚本，只说明训练使用 NVIDIA NeMo、Lhotse，发布权重支持 Hugging Face Transformers 与 sherpa-onnx；无演示站点或系统可直接运行的承诺。
- **附录与补充材料要点**：附录 A 说明检查点、插值权重与解码头按开发集选，但一些早期决定看过旧模型测试分，包括重开 Pathumma、提高会议与伊桑采样和房间脉冲响应比例；榜单公布前伊桑曾按较接近的两份参考之一计分，后来统一改榜单伊桑拼写口径。附录 B 给出替换、删除、插入百分比及空输出、失控输出、循环的片段计数。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.28904v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：固定六组公开测试、配对自举区间、Leaderboard 复跑和同配方第二次运行共同支持加权 CER 从 14.55% 降至 12.80% 的可核对改进。

- 核心优势：原文公开两位教师的分层标签规则、数据来源与许可、部分数据/拼写/插值对照及约 16 GPU 小时微调成本，便于审计训练取舍。

- 核心优势：618M 主模型与 110M 边缘模型两个仓库均验证可达并检出权重及代码文件，许可证明确，具备实际推理复用入口。

- 主要短板：系统并非总体最优：OpenThai2.1 的 11.41% 与 Pruksa v3.0 的 12.10% 均低于本文 12.80%，且 TVSpeech、GigaSpeech 2 落后于 VISAI 的 beam=4 结果。

- 主要短板：五组测试使用相应训练语料，Isan 的 114 名测试说话人出现在官方训练划分且 Pathumma 原始训练集未公开，作者又披露部分方案看过测试分数后确定，结果独立性受限。

- 主要短板：未训练无过滤标签版本，人工与机器标签比较同时改变音频量、步数与来源；多数配方仅跑一次，过滤规则净作用和小组间波动不能充分分离。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
