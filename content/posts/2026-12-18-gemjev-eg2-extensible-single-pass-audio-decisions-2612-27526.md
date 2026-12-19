---
title: "Gemjev-EG2: Extensible Single-Pass Audio Decisions with Typed Decision Tokens on EmbeddingGemma 2"
date: 2026-12-18
draft: false
tags: [语音属性识别, 参数高效微调, 说话人验证, 语音伪造检测, 多任务学习]
categories: [论文速递]
description: "Gemjev-EG2 以冻结音频编码器提取特征，经 24 层嵌入主干与类型化决策令牌及读取掩码，一次前向回答 17 项音频判断，且各决策互不干扰；在说话人与源录音分组测试上取得空间和单声道质量平均皮尔逊相关系数（PCC）0.770 与 0.864、VoxCeleb1-O 等错误率（EER）1.85% 与信噪比平均绝对误差（SNR MAE）1.14 dB，并能在冻结基座后追加伪造语音检测（13.9% EER）而不改变既有输出，代价是新增决策仍占主干计算且编解码鲁棒性有待真实数据验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.27526"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Gemjev-EG2：用类型化决策令牌在嵌入主干上做可扩展的单次音频判断"
paper_digest_original_title: "Gemjev-EG2: Extensible Single-Pass Audio Decisions with Typed Decision Tokens on EmbeddingGemma 2"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.27526v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.27526v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.27526v1.pdf"
paper_digest_version_manifest_sha256: "82a034c0f578439722e8724d4bf0cba706cdb32ee2d68905de5f943fb8ebc3c2"
paper_digest_primary_task: "语音属性识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"task","id":"task.speaker-verification","label":"说话人验证"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.multitask","label":"多任务学习"}]
paper_digest_primary_method: "参数高效微调"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Gemjev-EG2 以冻结音频编码器提取特征，经 24 层嵌入主干与类型化决策令牌及读取掩码，一次前向回答 17 项音频判断，且各决策互不干扰；在说话人与源录音分组测试上取得空间和单声道质量平均皮尔逊相关系数（PCC）0.770 与 0.864、VoxCeleb1-O 等错误率（EER）1.85% 与信噪比平均绝对误差（SNR MAE）1.14 dB，并能在冻结基座后追加伪造语音检测（13.9% EER）而不改变既有输出，代价是新增决策仍占主干计算且编解码鲁棒性有待真实数据验证。"
paper_digest_reader_sections: [{"heading":"一条录音上的多项判断：时间定位、独立扩展与数据泄漏共同构成问题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"一次前向的数据流：冻结音频编码器、24 层主干与 17+1 个决策令牌","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"读取掩码与类型化头：精确不干扰如何取代文字解码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练目标、参数冻结边界与推理服务清单","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"分组测试下的联合表现与追加伪造检测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与数据核查：接口、预训练、掩码位置与噪声难例","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、统计不确定性与复现交付条件","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chandan Karadagur Ananda Reddy"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Artem Dementyev"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bala Manikya Prasad Puram"}]
paper_digest_abstract_sha256: "ac3e2ae91eaf497b7b8f5531850e54688eb8b4d3306417d15246a8fe3a0cad10"
paper_digest_sidecars: {"citation.bib":{"sha256":"b31caa283dc22111e584f38a5b1478fb8bba687de8d9e6b150c796010ab62bed","url":"/audio-research-portal/client/papers/2026-12-18/2612-27526/citation.bib"},"citation.json":{"sha256":"342b3b19b64e9572f69888d93b2baa9d1c20fe876bb8bea4e37c0d829b1eb6ab","url":"/audio-research-portal/client/papers/2026-12-18/2612-27526/citation.json"},"citation.ris":{"sha256":"d70b8d9bbdb8a8cee5a78037a5245eecb4ebbfba66f685f8ac1bbaab9c95857b","url":"/audio-research-portal/client/papers/2026-12-18/2612-27526/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"80efaa9cc4f211e3c432e8cd8374211dd4a68fba12e7ed1cd3f3f4b077eae473","url":"/audio-research-portal/client/papers/2026-12-18/2612-27526/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7af8a2d6c97d4fcedee6c3133632be2a5fcfa6e3882eaa1ea85efb083de2c92a"
paper_digest_api_reader_plan_sha256: "5f1baf0962880a6e1da349d0f760c8015253e1b5bf08ea35bbfcbb9a89b47852"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5ba71d5e6278b208416d8ce5be80fedbc55a07d9980e288530df92cd0c0d5e80"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6f3af3fa3b6ab06c8b2b4a26a7848835e11b89dbf0d054c5e58481d4510b53f7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e3d51ec71e7b30e05307396322733fbf18272d6e386e04097d562a1dae9f470e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b8ccc9e68ad5801a09b5b92b10a02e58a35403266adfbceeedee0dd938c4023c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Gemjev-EG2：用类型化决策令牌在嵌入主干上做可扩展的单次音频判断

> 英文题目：*[Gemjev-EG2: Extensible Single-Pass Audio Decisions with Typed Decision Tokens on EmbeddingGemma 2](https://arxiv.org/abs/2612.27526v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 7.0/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Chandan Karadagur Ananda Reddy：机构信息未能从 arXiv PDF 文本可靠映射
- Artem Dementyev：机构信息未能从 arXiv PDF 文本可靠映射
- Bala Manikya Prasad Puram：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 一段手机录音常同时需要语音质量评分、说话人核验，以及背景噪声是否存在、属于何类、信噪比（SNR）多高等判断。共享编码器后接多个专用头虽然省计算，却只看同一池化统计，难以利用噪声位于词间等时间位置信息；音频语言模型通用，却需要多次顺序解码，且新增任务微调可能改动旧答案。

**核心思路与架构：** Gemjev-EG2 在 EmbeddingGemma 2（EG2）的冻结 Conformer 和可训练双向主干上，为每个决策追加可学习词元，并以决策掩码限制每个词元只读共享上下文和自身；语音验证决策另可读注册信息。质量与噪声族、说话人族分别用 13 个编码层的 softmax 混合表示，Spatial-MOS 与 Mono-MOS 由有序锚点上的得分期望读出，二值问题由间隔头、六类噪声由类别分布头读出。上下文从不读取决策词元，因而新增第 18 个决策不会进入旧答案的计算路径；全尺寸 EG2 主干上追加一个决策对既有输出的最大绝对变化为 \(1.3\times10^{-12}\)，而允许决策词元互相注意时出现 38% 的相对变化。

**关键实验与代价：** 在说话人与源录音不相交的划分上，模型对 9 维空间质量和 4 维单声道质量的平均皮尔逊相关系数（PCC）分别为 0.770 与 0.864，外部 Mono-MOS 为 0.738；VoxCeleb1-O 等错误率（EER）为 1.85%，噪声类型准确率 87.5%，SNR 平均绝对误差 1.14 dB。较早划分的对照显示，去掉主干使 SNR 误差增加 0.31 dB、噪声类型准确率下降 4.5 个百分点，而质量预测基本不依赖该主干。冻结已有参数加入声学伪造检测只训练 761,103 个新参数，旧输出保持不变，新任务在未见攻击和编解码器上达到 13.9% EER，联合训练为 16.6%。

**边界与深读提示：** 核心模型约 452.4M 参数，10 s 无注册录音约需 234 GFLOP（十亿次浮点运算），但这是模块级计算而非端侧实测；论文还称发布推理工具在无注册录音时仍编码全零注册，额外约 91 GFLOP。保证只适用于不进行跨词元池化、批归一化或容量受限路由的注意力结构；伪造检测开发集不含编解码器，不能据此选出跨条件阈值，评估集默认阈值准确率降至 69.3%。因此最值得核对的是：在所需决策子集、上下文缓存和后续新增任务中，输出一致性是否仍成立，以及质量、核验、噪声与伪造检测相对专用系统的资源与性能取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 一条录音上的多项判断：时间定位、独立扩展与数据泄漏共同构成问题

手机或耳机录下一段语音后，产品往往同时想知道音质 MOS（平均意见评分）是否达标、双声道空间感如何、说话人是否为已注册用户、有没有背景噪声、噪声属于哪一类、SNR（信噪比）多大，以及语音是否被伪造。若每项都训练一个专用网络，就要为每项维护独立前端、参数和发布流程；每增加一项功能，就多一个模型。这个现实约束把问题从“单任务更准” 转成同一段音频上的多项判断能否共享一次计算。

两条常见折衷路线各有缺口。共享编码器加多个小预测头很省计算，但所有头通常看同一个时间池化向量，只能给出同一汇总，对证据位于句间停顿、瞬时卡车声还是一次点击缺少定位；另一种是音频语言模型用文本回答，每一步答案都要自回归解码，连续量如 MOS 或 SNR 还要离散化，而且为新任务微调可能改动其他答案。论文希望在一个非自回归的前向里保留时间位置，并让各决策互不牵连。

解决这一目标还要区分几件事。训练时按标签反向传播，推理时并行前向，直接由输入得到各决策结果，省去结果反向采样或候选库检索。说话人分支与主干按分工协作，其关系超出多个独立模型分数的简单融合。评测上的一个隐患是源分组：若同一说话人或同一段源录音被分到训练和测试，模型可能记住来源而远离真实判断。论文把说话人、参与者或源录音作为分组键，并专门修复了早期 Mono-MOS 切分中的跨组泄漏。

因此，可扩展性的可检验定义是：加一个决策令牌时，已有决策在同一输入上的输出保持稳定；注册录音只作用于说话人验证，其余质量或噪声判断保持相同。这比“多任务一起训练” 的条件更强，也为设备端只更新需要的决策留下空间。这些要求构成后续设计、掩码证明和实验划分的判据。

### 一次前向的数据流：冻结音频编码器、24 层主干与 17+1 个决策令牌

#### 输入、编码与令牌序列

主片段是 10 s、16 kHz 的中置声道；若来自立体声，则取左右声道平均，并由两声道计算 8 个双耳线索。验证还接收一段不超过 6 s 的可选注册录音。主片段经 128 频带对数梅尔、10 ms 帧移和 4× 下采样得到 25 Hz 音频帧；12 层、宽度 1024 的 Conformer 音频编码器在核心训练中冻结，并暴露 13 个中间层抽头。质量与说话人各用一组 13 路 softmax 层混合权重，把抽头组合成时间对齐的特征。

下面的双面板把整体结构与掩码连在一起：左侧展示主测试片段、可选注册片段和双耳线索如何汇入主干与旁路，右侧棋盘格则说明查询行可以读取哪些键列。阅读时重点看红色新增决策列与已有决策行之间的关系。

![原论文 Figure 1：(a) Gemjev-EG2. One pass of the EG2 trunk over the clip produces all typed decisions.](/audio-research-portal/images/papers/2612.27526/figure-1-4002481e6ec492fb.png)

*论文图 1：Gemjev-EG2 结构与 Jev 掩码：左侧展示单次前向的数据流，右侧棋盘格区分上下文、注册、普通决策与新增伪造决策的可读键（原论文 Figure 1）。*

左侧显示，音频编码器同时服务质量混合、说话人混合和说话人分支；质量混合经 Dense 与 LayerNorm 形成音频令牌，注册混合只供 8 个注册查询读取，只有说话人验证决策可读注册块。右侧中红色列在所有已有决策行都被屏蔽，新增令牌只读上下文和自身，其信息停留在新增列，旧决策行保持封闭。

#### 一条 1 秒教学样例的张量流

用一个教学例子核对张量流：取 1 s、16 kHz 的立体声片段，共 16,000 个采样；约 100 个 10 ms 对数梅尔帧经下采样得到 25 个音频令牌。13 个抽头各为 25×1024，两组层混合分别得到 25×1024 的质量与说话人特征；质量特征经 Dense 与 LayerNorm 变成 25×512 的音频令牌。没有注册录音时，8 个注册查询仍占位但被屏蔽。

序列由起始令牌、双耳投影、分隔符、8 个注册令牌、另一个分隔符和 25 个音频令牌组成 37 个上下文位置，再接 17 个决策令牌，共 54×512 个状态；所有决策共用位置 37，即最后一个有效上下文位置之后一个位置。24 层主干逐层更新这些状态。与此同时，质量统计特征（256 维）、40 维声学描述的 128 维投影和双耳线索的 256 维投影绕过主干，直接送入相应读出头。

决策状态按类型读出：13 个 MOS 槽（单声道 4 个、空间 9 个）与 1 个 SNR 槽用 SCORE，二值噪声检测与说话人验证用 NOUL，6 类噪声类型用 CHOICE；第 18 个伪造语音决策只在后续追加实验中加入。10 s 正式输入下音频令牌为 250 个，上下文为 262 个，17 个核心决策加新增决策后总长为 280 个令牌；全部输出在一次前向中并行得到，省去逐词解码。

### 读取掩码与类型化头：精确不干扰如何取代文字解码

#### 读取关系与五项性质

掩码把位置分成有效上下文、其中属于注册块的令牌、决策令牌三类。查询令牌能读取键令牌的条件是：自己总可读自己；普通上下文令牌可读非注册上下文；注册令牌只读注册块；决策令牌可读非注册上下文；只有说话人验证决策还可读注册块。上下文行只见上下文，决策行读取上下文和自身，不同决策彼此隔离。被禁位置在 softmax 前被压到可忽略的极小对数几率，权重为零。

所有决策共用同一个旋转位置，各槽位的位置相同。若按槽位给不同位置，禁用或填充音频会改变决策与上下文的相对距离；共享位置则让 10 s 输入中的决策都在位置 262，6 s 输入在位置 162，同一片段不因批次填充而改变。单声道时屏蔽双耳令牌，无注册时屏蔽注册令牌，填充帧也在统计与注意力里排除。

从这些限制可推出五件事。上下文状态只由有效上下文决定，与是否存在决策、其嵌入或顺序无关；每个决策状态只由上下文、自身输入和共享位置决定，与其他决策无关；除说话人验证外，其余输出只由非注册上下文决定，注册内容或有无对其保持相同；共享位置使输出对音频填充保持稳定，决策槽换序只换来对应输出换序；只通向新令牌或新读出头的参数仅作用于新输出，旧输出保持原样。论文附录给出逐层归纳证明，并在完整主干上以 float64 随机输入核对。

核对结果支持这一设计：追加第 18 个决策时，现有 17 个输出最大绝对变化约 \(1.3\times10^{-12}\)，而允许决策彼此注意的掩码约改变 38%，全双向掩码还使上下文改变约 84%；float32 下形状变化引起约 \(1.4\times10^{-5}\) 的相对变化，说明有限精度仍要用容差而非一律位级相等。

#### 类型化读出与说话人分支

读出头的语义分工也很重要。SCORE 在有序锚点上算分布，再以概率加权得到期望和离散程度；MOS 用 9 个锚点，从 1.0 到 5.0、间隔 0.5，SNR 用 21 个锚点；训练目标是宽度 0.4 的 MOS 直方图或宽度 2 dB 的 SNR 直方图。模型输出的分布方差主要反映目标宽度，应理解为直方图宽度造成的离散度，而非校准置信区间。NOUL 输出两个对数几率之差，经 sigmoid 给“是” 的概率；CHOICE 对 6 类做 softmax。

说话人分支走独立于 24 层主干的路径：TDNN、注意力统计池化和投影把注册与测试片段变成 256 维 L2 归一化嵌入，余弦相似度再与 VoiceAuth 决策的对数几率差值融合。论文在较早模型的 461 次试验上发现融合分数几乎是余弦的仿射函数（相关系数 0.9995），因此开放集评分可只用余弦并可加自适应分数归一化（AS-Norm）；这也解释了为什么验证性能主要来自独立说话人分支。

### 训练目标、参数冻结边界与推理服务清单

#### 损失、参数与训练阶段

核心模型共约 452.4M 参数：303.3M 来自冻结的 Conformer，136.4M 是 EmbeddingGemma 2 文本主干，11.2M 是 Gemjev 特有参数，1.5M 是训练期说话人类别中心。核心训练会微调 24 层主干、决策令牌、各读出与说话人分支，同时保持音频编码器冻结；随机初始化和冻结主干是对照条件。追加伪造检测时则冻结所有既有参数，只训练新增的 761,103 个参数，包括一个 512 维新令牌、13 路层混合、池化旁路和私人头。

每个训练样本只带某一任务族的标签，缺失标签从损失与指标中掩码掉，对应头梯度为零。总损失给单声道 MOS、空间 MOS、说话人验证和角度间隔项权重 1，给噪声检测、噪声类型和 SNR 权重 0.5。SCORE 采用直方图交叉熵加 Huber 项，MOS 的 Huber 系数 0.5、阈值 0.5，SNR 的系数 0.05、阈值 3 dB；说话人分支用角度间隔与 3 s 辅助裁剪，噪声类型用 0.05 标签平滑。

优化器是 AdamW，β 参数为 0.9 与 0.98，权重衰减 0.01，梯度全局范数裁剪 1.0，先预热再余弦降到峰值 5%。主干学习率 \(5\times10^{-5}\)，说话人分支 \(10^{-3}\)、最后阶段降到 \(10^{-4}\)，其余头与令牌为 \(5\times10^{-4}\)。批大小 64，其中联合与单阶段每族 16 个样本，并附两段 3 s 辅助裁剪；单阶段跑 6k 步，课程式依次跑 10k 步预阶段、20k 步说话人阶段、6k 步联合阶段，追加检测训练 4k 步或 1k 步。

课程式按不同任务的收敛速度安排：小规模质量集约 4k 步就学会，噪声与验证数据则持续提供样本。论文观察到预阶段没有改善 SNR，验证与噪声类型收益主要来自说话人阶段和后续联合阶段。推理时是单次并行前向，直接生成全部决策，省去自回归采样；训练的反向传播用于更新未冻结参数。若某产品只需 SNR、噪声类型和伪造检测，可以只带这三个决策令牌，按掩码性质其输出与完整前向相同。

#### 推理复用与计算代价

服务端可以缓存上下文的键和值：10 s 片段在 24 层、262 个位置、1024 个值下约 6.4M 个数，bfloat16 约 12.9 MB；之后同一片段新增一个问题只需再跑一个令牌。论文估计 10 s 片段一次完整前向约 234 GFLOP（其中 Conformer 约 150、主干约 84），新增一个决策约 0.31 GFLOP，占约 0.13%；这些数值由模块定义推算，未做设备实测。发布版推理工具在没有注册时仍会编码一个全零注册，额外约 91 GFLOP，跳过它时输出保持相同。

### 分组测试下的联合表现与追加伪造检测

#### 测试协议与公平性边界

主结果使用说话人和源录音分组切分的测试集，质量分数先在各维度计算 Pearson 相关系数再取平均，与把所有片段并成一个相关不同；Spatial-MOS 为 9 个感知质量维度，Mono-MOS 为 4 个，外部集为 351 段。MOS 标签来自数据集的感知评分，与 UTMOS、DNSMOS 等神经代理分数属于不同口径，论文未报告听众数量。说话人验证分别报告 VoxCeleb1-O 首 10 s 的 EER（等错误率）与 minDCF，以及 495 个留出说话人上的全配对 EER 和 \(10^{-4}\) 误接受率下 TPR（真阳性率，有 836 个冒充分数可支撑该点）。原文还说明 VoxCeleb1-O 中 22.3% 的试验语句长于 10 s，故这些数值对应首 10 s 条件，引用全长已发表结果时应注明口径。

噪声检测与分类在重混的 3,072 段测试上评估，其中 2,458 段含噪；SNR 指标只在含噪片段上算 MAE（平均绝对误差），清洁目标设为 37.5 dB，另看清洁片段被预测为 ≥30 dB 的比例和 3 dB 内比例。验证的 VoiceAuth 使用注册与测试的余弦和融合对数几率，开放集评分可用 AS-Norm。所有测试在训练结束后只评一次，设计选择在验证集上做。

#### 联合结果与追加检测

主表把分组切分后的空间、单声道与外部质量，全配对和 VoxCeleb1-O 验证，以及噪声检测、类型和 SNR 误差放在同一行，便于看联合代价；另一行是同一配方在旧切分上的结果，其中单声道测试曾泄漏，标有 †。

| Splits | Spatial (9) | Mono (4) | Mono ext. | AP EER% | AP TPR @10−4% | V1O EER% | V1O minDCF | Noise det.% | Noise type% | SNR MAE (dB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Speaker/source-disjoint | 0.770 | 0.864 | 0.738 | 2.90 | 70.6 | 1.85 | 0.292 | 99.28 | 87.5 | 1.14 |
| Earlier version | 0.760 | 0.827† | 0.738 | 2.90 | 70.6 | 1.83 | 0.295 | 99.28 | 88.5 | 1.11 |

当前分组切分下，9 维空间平均 PCC 为 0.770，4 维单声道为 0.864，外部集为 0.738；全配对 EER 2.90%，固定 \(10^{-4}\) 误接受率下 TPR 70.6%；VoxCeleb1-O EER 1.85%（AS-Norm 后 1.74%），minDCF 0.292；噪声检测 99.28%、类型 87.5%、SNR MAE 1.14 dB，99.0% 的清洁片段被放到 ≥30 dB。

旧切分一行用于展示历史结果：其单声道 0.827 带泄漏标记，新模型的结果应看当前分组行；外部集 0.738 在两切分相同。旧行的 VoxCeleb1-O EER 1.83% 与 SNR MAE 1.11 dB 低于当前行，而噪声类型准确率 88.5% 高于当前行的 87.5%；这些数据来自不同测试集与噪声池，差异按口径变化记录。全配对 EER 与 TPR、噪声检测在两行相同。

伪造语音追加实验使用 ASVspoof 5 第一轨的 16 kHz 版本：训练 182,357 条、开发平衡子集 4,096 条、评估平衡子集 16,384 条，三者攻击类型不同，评估集 74.5% 经过训练和开发未见的编解码条件。追加训练只优化新增决策的参数，冻结旧参数；联合训练则把伪造检测作为第五类任务与所有任务一起更新。

下面的对照把主模型、冻结基座的追加决策和联合微调放在一起。前五列沿用同一批测试，最后新增 EER 是只在评估子集上测的新决策；这样可以直接看追加决策是否扰动既有输出，以及联合训练是否让旧任务付出代价。

|  | Spatial | Mono ext. | V1O | Noise | SNR | Spoof EER% type% (dB) EER% |
| --- | --- | --- | --- | --- | --- | --- |
| Model (Table 4) | 0.770 | 0.738 | 1.85 | 87.5 | 1.14 | – |
| + spoofing, add-on | 0.770 | 0.738 | 1.85 | 87.5 | 1.14 | 13.9 |
| + spoofing, joint | 0.770 | 0.731 | 1.81 | 85.7 | 1.18 | 16.6 |

冻结基座追加后，原有空间、外部单声道、VoxCeleb1-O、噪声类型和 SNR 数值与主模型完全相同，新伪造检测 EER 为 13.9%，AUC 为 0.931。联合训练的新任务 EER 为 16.6%，同时外部单声道从 0.738 降到 0.731、噪声类型从 87.5% 降到 85.7%、SNR 误差从 1.14 dB 升到 1.18 dB；VoxCeleb1-O EER 1.81% 略低，但原文强调每次只有单次运行，这些差异保持为观测，归因需谨慎。

#### 训练曲线与开发集错配

训练曲线展示开发集与部署条件的差别。下图横轴为千步，纵轴为 EER，线条是开发集（未见攻击但无编解码），末端大标记是最终评估集（未见攻击且常经编解码）；它显示模型选择依据与真实挑战条件的口径差异。

![原论文 Figure 3：ASVspoof 5 EER during training. Lines: development set (unseen attacks, no codecs).](/audio-research-portal/images/papers/2612.27526/figure-3-e755d02963b2f9b7.png)

*论文图 3：ASVspoof 5 训练中的 EER 曲线：线条为无编解码开发集，末端大标记为含编解码评估集的最终值（原论文 Figure 3）。*

开发曲线在早期跌到约 2% 到 4% 后继续波动，追加检测与联合训练的最终评估标记却远高于各自开发曲线末端；联合训练的橙色曲线到 6k 步仍回到约 3.7% 的开发 EER，而评估标记更高。开发集不含编解码失真，评估集有 74.5% 编解码覆盖，开发集上的提前停止或默认阈值迁移到评估条件前需重新验证。

### 消融与数据核查：接口、预训练、掩码位置与噪声难例

#### 接口与主干的分工

接口与训练配方的比较在较早测试切分上完成，并省略当时有泄漏疑点的 Mono-MOS；接口和两种配方行是两次随机种子的均值，主干控制行是单阶段配方、种子 42 的单次结果。因此这些行适合观察相对方向和机制线索；当前主表采用不同测试切分，跨表比较时保留这一口径差异。

设计对照覆盖 EG2 的两种音频接口、课程式与单阶段配方，以及预训练、随机初始化、冻结主干和无主干 4 种控制。它把“时间证据是否需要主干” 与“主干本身是否有用” 分开问，同时训练配方与种子设计存在配合差异，解读时保留这一限制。

| Model | Spatial | V1O | Noise EER% det.% type% | Noise | SNR (dB) |
| --- | --- | --- | --- | --- | --- |
| EG2-L, curriculum | 0.756 | 1.86 | 99.04 | 89.1 | 1.07 |
| EG2-N, curriculum | 0.716 | 1.85 | 99.07 | 87.9 | 1.04 |
| EG2-L, single-stage | 0.758 | 3.03 | 99.12 | 84.4 | 1.07 |
| EG2-N, single-stage | 0.713 | 2.98 | 98.62 | 82.7 | 1.29 |
| Trunk pretrained, tuned | 0.759 | 3.02 | 99.19 | 83.7 | 1.06 |
| Trunk random init | 0.760 | 3.00 | 98.80 | 81.5 | 1.26 |
| Trunk pretrained, frozen | 0.758 | 3.16 | 98.73 | 82.3 | 1.32 |
| No trunk | 0.762 | 2.99 | 98.57 | 79.9 | 1.38 |

EG2-L 的质量接口优于 EG2-N：课程式下空间 PCC 0.756 对 0.716，单阶段下 0.758 对 0.713。课程式与单阶段的空间质量接近（EG2-L 0.756 对 0.758），同时把 VoxCeleb1-O EER 从 3.03% 降到 1.86%、噪声类型从 84.4% 升到 89.1%，SNR 都为 1.07 dB；EG2-N 的 SNR 在课程式下 1.04 dB 略好，伴随空间质量下降，显示任务间取舍。

主干控制显示任务分工。无主干行的 SNR 误差 1.38 dB，预训练微调行为 1.06 dB，随机初始化为 1.26 dB，冻结主干为 1.32 dB；噪声类型准确率对应从 79.9% 到 83.7%、81.5%、82.3%。空间质量在这些行约 0.758 到 0.762，差异很小，说明质量统计旁路对主干依赖弱；VoxCeleb1-O EER 在这些控制行约 2.99% 到 3.16%，与说话人分支绕过主干一致。

#### 预阶段曲线与噪声难例

预阶段的验证曲线展示训练长度选择需要同时看不同指标。下图左面板看 SNR MAE，右面板看噪声类型准确率；蓝方块是 EG2-L，橙三角是 EG2-N，验证每 2.5k 步记录一次，来自较早切分。

![原论文 Figure 2：The pre stage on the earlier splits (validation).](/audio-research-portal/images/papers/2612.27526/figure-2-6cd40d3f40f5ef22.png)

*论文图 2：预阶段验证曲线：左为 SNR MAE（dB，越低越好），右为噪声类型准确率（%），蓝方块为 EG2-L，橙三角为 EG2-N（原论文 Figure 2）。*

左面板两条曲线都从约 1.5 dB 持续下降，EG2-N 在 7.5k 与 10k 步分别低于 EG2-L，说明当噪声混合固定时它的 SNR 拟合更快；右面板与左面板并不同步，EG2-L 在 7.5k 步达到本面板最高的 86.2%，到 10k 步回落到 84.7%，EG2-N 则到 10k 步升至 85.8% 并反超。峰值、回落和交叉都发生在验证集，测试集表现需另行验证；这些变化说明预阶段在验证集上存在多峰与交叉。

下表把总体噪声类型准确率拆成 6 个类别的召回，并报告含噪片段和全部片段的 SNR MAE、3 dB 内比例以及清洁片段 ≥30 dB 比例。A1 使用较早噪声池，A2 是当前主模型，B2 是联合训练伪造检测的模型；前两行有数据池差异，后两行是同一切分下的联合训练对照。

| Model | Wind | Babble | Traffic | Music | Stat. | Impul. | SNR MAE noisy (dB) | SNR MAE all (dB) | within 3 dB (%) | clean ≥30 dB (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A2 (headline) | 98.0 | 99.8 | 81.7 | 97.1 | 60.1 | 88.3 | 1.14 | 0.97 | 93.4 | 99.0 |
| A1 (earlier splits) | 98.8 | 99.8 | 82.9 | 97.6 | 66.0 | 85.9 | 1.11 | 0.96 | 93.5 | 98.9 |
| B2 (spoofing, joint) | 98.5 | 99.8 | 78.8 | 96.8 | 73.1 | 67.1 | 1.18 | 1.01 | 92.6 | 99.0 |

当前 A2 的六类召回从风噪的 98.0%、嘈杂人声的 99.8% 到交通的 81.7%、音乐的 97.1%、稳态的 60.1%、脉冲的 88.3% 不等，稳态噪声是最弱类；总体准确率因此会掩盖少数类的低召回，需结合各类召回阅读。B2 把稳态类提高到 73.1%，却把脉冲类从 88.3% 降到 67.1%、交通从 81.7% 降到 78.8%，3 dB 内比例从 93.4% 降到 92.6%、全部片段 SNR MAE 从 0.97 dB 升到 1.01 dB。单次运行和同时改变任务使这些升降保持观测性质，归因需谨慎。

#### 分组修复与泄漏核查

数据分组修复本身是消融可信度的前提。旧 Mono-MOS 切分按文件名哈希，导致 68% 的测试片段与训练共享源语音、93% 与训练共享说话人、287 条与其他切分逐字相同；修复后这些计数降为 0，验证集与测试集仍是 355 和 351 条外部片段。Spatial-MOS 还合并了跨活动重复的 288 段别名，消除 19 对跨切分的高包络相关片段。

### 适用边界、统计不确定性与复现交付条件

#### 适用场景与限制

这套设计适合一条片段上同时需要多个判断、且证据位置会影响判断的场景，例如既要质量与噪声又要说话人验证，产品还计划在部署后追加新决策。若任务只需要一项判断，专用模型或更轻的池化头更省参数；在追求当前最强伪造语音检测的排行榜上，本方法定位为多决策共享前向与可追加决策方案，专用系统在编解码增强、语料和平衡子集方面更充分。它没有编解码增强、只用一组语料和平衡子集，新增检测器在未见攻击与编解码上的误差仍明显高于专用系统。

统计上，头条模型是单次运行，接口比较来自较早切分且质量部分只作相对分析；得到的相关系数区间未按说话人和源录音组聚类重估。论文给出的近似区间为空间维度约 ±0.02、外部集约 ±0.05、噪声类型约 ±1.3 个百分点，但按源组自助法可能更宽。VoxCeleb1-O 在 \(10^{-4}\) 误接受率下只有一个冒充分数，故不报告对应 TPR；全配对有 836 个冒充者可报告。这些边界要求把小数点后的差异视为有噪声的。

方法层面的未验证项包括：与按任务注意池化、读取冻结帧的附加头做同等对照仍待补；说话人验证主要依赖独立分支，VoiceAuth 令牌贡献很小；追加的伪造决策只在一次训练和平衡子集上检查，默认阈值从开发条件迁移到编解码评估条件时准确率下降，开发集用于选停止点或阈值时需重新验证。部署侧尚无手机上的延迟、能耗或 RTF 实测，只有 234 GFLOP 的计算量估计，且无注册时发布工具多算一次注册编码。

#### 复现和工程边界

复现前提比“权重下载后跑一次” 多得多。主干加载要与公开 EmbeddingGemma 2 文本检查点的 136,391,704 个参数逐项对齐，音频编码器与 Gemma 4 E2B 的 271 个非标量张量需校验；数据要按说话人与源录音分组，避免文件名哈希；噪声池要去掉低于 −60 dBFS 的近静音录制并重混；追加决策要使用独立令牌参数、私人读出和冻结映射，并在真实输入上检查旧输出只差舍入误差，而非只看训练损失。

论文称使用 Hugging Face 上的 google/embeddinggemma-2（Apache 2.0）权重和 ASVspoof 5 的 ODC-By 1.0 数据，并提到有一个发布版推理工具。所给材料未给出本文代码或新增权重的可验证下载位置；被引的 EmbeddingGemma 2 与 Qwen-Audio 论文均属参考文献，本文资源清单只按已确认的作者资源登记。复现时应分别核对模型许可、数据许可和工具版本。

工程上常见的三类破坏点是：批次级或序列级操作绕过注意力，如批归一化、对决策令牌再池化或容量受限路由，会把本应隔离的决策混在一起；给不同槽位分配不同位置会让填充长度影响输出；训练共享的家族头会同时改动所有槽位，所以新增同族维度需要自己的头或只读冻结共享头。守住“上下文不读决策、决策只读上下文和自身、注册只进验证” 的可见性边界，追加决策就保有精确不干扰；引入跨决策聚合后，这一保证失效。

因此，Gemjev-EG2 的贡献在于把“能否安全追加决策” 变成可证明、可在真实输入上核对的架构约束，而组织方式围绕多决策共享前向。代价也很具体：时间局部证据仍要靠 24 层主干计算，新增令牌不是零成本，联合训练会牵动旧任务，而统计、编解码鲁棒性和设备端时延仍需在部署数据上重新验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：主输入 10 s、16 kHz 中置声道（立体声 24 kHz 重采样至 16 kHz），注册最长 6 s；128 频带对数梅尔、10 ms 帧移、4× 下采样到 25 Hz，10 s 得 250 个音频令牌；训练含 20% 清洁样本，噪声 SNR 在 [−5, 30] dB 均匀取，呈现电平训练时随机、评估为 −25 dBFS；原文未披露运行 RTF 或设备时延。
- **训练与评测数据**：Spatial-MOS 10,432 段（8,285/920/1,227），Mono-MOS 11 个来源加外部集（21,722/1,491/3,308；外部验证 355、测试 351），VoxCeleb2 验证与留出说话人（4,795 名训练说话人），VoxCeleb1-O 37,611 对，噪声重混 12,000 段语音（1,536/3,072），ASVspoof 5 第一轨 182,357/4,096/16,384；均按说话人、参与者或源录音分组。
- **算力与训练耗时**：每轮训练与评测使用 1 块 TPU v5e，训练速度约 1.3–2 步/秒；完整主干数值核验在 CPU 上 float64 约 669 s、float32 约 415 s。
- **核心超参数与配置**：AdamW（β 为 0.9 与 0.98）、权重衰减 0.01、梯度范数裁剪 1.0；主干学习率 0.00005、说话人分支 0.001 及末阶段 0.0001、其余 0.0005；批 64，单阶段 6k 步，课程式预阶段 10k、说话人 20k、联合 6k，追加 4k 或 1k；SCORE 直方图宽度 MOS 0.4、SNR 2 dB，Huber 系数 0.5 与 0.05。
- **推理速度与部署开销**：约 452.4M 参数；10 s 片段约 234 GFLOP（Conformer 约 150、主干约 84，按模块定义计算而非实测），新增一个决策约 0.31 GFLOP、约 0.13%；上下文缓存约 6.4M 个数、bfloat16 约 12.9 MB；无注册时发布工具仍多算一个约 91 GFLOP 的全零注册，原文未报告 RTF 或时延。
- **开源产物与协议状态**：原文称使用 Hugging Face 的 google/embeddinggemma-2（Apache 2.0）文本模型权重，并提到发布版推理工具；未提供本文代码或新增权重的可验证下载位置。论文中引用的开源项目：EmbeddingGemma 2 仅为被引文献，不是本文资源；Qwen-Audio 仅为被引文献，不是本文资源。其他资源链接：无（所引文献链接不列为本文资源）。资源可达性验证：未发现可验证的官方 HTTPS 资源 URL。
- **附录与补充材料要点**：附录给出掩码五项性质的归纳证明、完整主干移植核对（136,391,704/136,391,704 个参数加载，音频塔 271/271 个非标量张量位级一致）、数据泄漏修复前后核查、参数与算力清单、统计说明、追加决策训练细节和工程复现指南。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.27526v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：决策掩码使上下文不读取决策且注册信息仅验证可见，追加第 18 决策对既有输出的最大绝对变化约 1.3×10^-12，冻结增补在 2,904 个输出值上逐位一致。

- 核心优势：在说话人与源录音不相交划分上同时报告 17 项决策，Spatial-MOS PCC 0.770、Mono-MOS 0.864、外部 Mono 0.738 及 VoxCeleb1-O EER 1.85% 等指标。

- 核心优势：较早划分的接口、主干与课程式配对对照显示，学习式 13 层混合提高空间质量相关性约 0.04，去掉主干使 SNR 误差增加 0.31 dB 且噪声类型准确率下降 4.5 个百分点。

- 主要短板：端侧价值仅有 452.4M 参数和 234GFLOP 模块级计算，缺手机实际时延、内存和功耗测量，且推理工具无注册时仍编码全零注册而多耗约 91GFLOP。

- 主要短板：Headline 结果仅一次运行且设计消融来自较早划分，未设冻结帧逐任务注意力池化基线，单次差异不能完全归因于新增任务或结构。

- 主要短板：说话人验证取首 10 s 的 EER 1.85% 未显示相对专用系统优势，伪造检测在未见编解码器上开发阈值迁移后准确率仅 69.3%，噪声类型逐类召回仍粗。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
