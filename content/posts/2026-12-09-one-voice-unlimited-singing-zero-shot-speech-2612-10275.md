---
title: "One Voice, Unlimited Singing: Zero-Shot Speech-Based Singing Voice Cloning"
date: 2026-12-09
draft: false
tags: [语音克隆, 歌唱生成, 扩散模型, 评测协议, 语音]
categories: [论文速递]
description: "针对仅有短语音参考而无目标歌唱样本与显式旋律条件的歌声克隆问题，R2Sing 在冻结 ACE-Step 1.5 上用低秩方向迁移与奖励引导条件采样 bridging 语音与歌唱条件，同语与跨语评测中以无训练代价取得质量、可懂度与音色更均衡的结果，但高质量领先仍属于两阶段转换与全曲生成模型且结论仅依赖神经代理分数。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10275"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只用几秒说话录音克隆歌声的免训练适配"
paper_digest_original_title: "One Voice, Unlimited Singing: Zero-Shot Speech-Based Singing Voice Cloning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10275v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10275v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10275v1.pdf"
paper_digest_primary_task: "语音克隆"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对仅有短语音参考而无目标歌唱样本与显式旋律条件的歌声克隆问题，R2Sing 在冻结 ACE-Step 1.5 上用低秩方向迁移与奖励引导条件采样 bridging 语音与歌唱条件，同语与跨语评测中以无训练代价取得质量、可懂度与音色更均衡的结果，但高质量领先仍属于两阶段转换与全曲生成模型且结论仅依赖神经代理分数。"
paper_digest_reader_sections: [{"heading":"只用几秒日常语音克隆歌声为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结音乐大模型上的免训练适配流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"低秩方向迁移构造与注入歌唱方向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"奖励引导条件采样对音色条件的迭代约束","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"同语与跨语评测中的质量、可懂度与音色权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"方向构造、奖励分项与参考变化的增益代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Cyber Science and Engineering, Southeast University"],"name":"Chaolei Han"},{"affiliations":["School of Computer Science and Engineering, Southeast University","Key Laboratory of New Generation Artificial Intelligence Technology and Its Interdisciplinary Applications (Southeast University), Ministry of Education"],"name":"Hongsong Wang"},{"affiliations":["School of Electrical and Automation Engineering, Nanjing Normal University"],"name":"Lei Zhang"},{"affiliations":["School of Cyber Science and Engineering, Southeast University","Purple Mountain Laboratories","Engineering Research Center of Blockchain Application, Supervision and Management (Southeast University), Ministry of Education"],"name":"Jie Gui"}]
paper_digest_abstract_sha256: "e80f32e0deb5822c6d36ea6a90357f8617814a7a07168db68e947c1d2ba474a6"
paper_digest_sidecars: {"citation.bib":{"sha256":"6829c4f9f36c2908a00eff4c6e29db980dd65ed6e6f79b92102868dc81218f74","url":"/audio-research-portal/client/papers/2026-12-09/2612-10275/citation.bib"},"citation.json":{"sha256":"d275d74940a9df8bdae8df221a5049128452e360a1fa10cf82285d00029ec74c","url":"/audio-research-portal/client/papers/2026-12-09/2612-10275/citation.json"},"citation.ris":{"sha256":"2e747c5f839e4f771a2425c4a64d5b29b100ee11cf88e1ce14917506d2cc16cb","url":"/audio-research-portal/client/papers/2026-12-09/2612-10275/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"83a5220fb33396df7493a802412d52f6a665987246788c3d3b9812585f8e6143","url":"/audio-research-portal/client/papers/2026-12-09/2612-10275/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3a7b49198d267501627b29ef6d13f860fea214897c26eebf0d591f208debeb30"
paper_digest_api_reader_plan_sha256: "77062f0be5be511e40b4c7c01184d0f9658345fa54b3cf45ec90321b8e42f5bd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d492d804affa875421b2f9cdff6b23edeb9c409f786dcfb7fda0eaa1c2aa2087"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "293412b2ccfb8fa1be0e403e6eac1182c7691ae6b0b22f43c2c0731ef394d6e3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8cefc08e627ad85a55a7813ed12517e0025af116d3915a0b7fdb2198255e4c75"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "abba77216e6576d397ace47d3437b430068ae3b79d7cfb2cb7c3d6d55012d30c"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 只用几秒说话录音克隆歌声的免训练适配

> 英文题目：*[One Voice, Unlimited Singing: Zero-Shot Speech-Based Singing Voice Cloning](https://arxiv.org/abs/2612.10275v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.2/10 | 技术严谨 6.3/10 | 实验充分 6.1/10 | 清晰度 6.6/10 | 影响力 6.4/10 | 开源 3.0/10 | 可复现 5.3/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Chaolei Han：School of Cyber Science and Engineering, Southeast University
- Hongsong Wang：School of Computer Science and Engineering, Southeast University；Key Laboratory of New Generation Artificial Intelligence Technology and Its Interdisciplinary Applications (Southeast University), Ministry of Education
- Lei Zhang：School of Electrical and Automation Engineering, Nanjing Normal University
- Jie Gui：School of Cyber Science and Engineering, Southeast University；Purple Mountain Laboratories；Engineering Research Center of Blockchain Application, Supervision and Management (Southeast University), Ministry of Education

## 📌 核心摘要

**问题与瓶颈：** 零样本基于语音的歌声克隆以短时参考语音、歌词与风格描述为输入，目标是生成保留目标音色的歌声音频，需同时满足歌唱质量、歌词准确性与跨域音色一致性。现有路线通常要求目标说话人的歌唱录音，或依赖显式旋律条件，如符号乐谱、音符级音高与时长或帧级基频轮廓，或需在语音与歌唱混合数据上训练专用模型。直接把语音导出的参考条件用于以歌唱参考为前提的音乐基础模型时，语音中的会话韵律、发音衔接与发声方式会被一并迁移，造成朗诵感或说唱感乐句，基频轨迹碎片化且持续乐音保持不足。这一语音与歌唱在条件空间的域间隙是普通用户难以仅凭日常语音获得个性化歌声的直接障碍。

**核心思路与方法架构：** 与直接用语音条件驱动生成器的基线相比，R2Sing 的实质增量是在推理时把语音条件向歌唱域平移并在扩散采样中持续校正，ACE-Step 1.5 扩散变换器、变分自编码器、歌词编码器、文本编码器与参考音频编码器均保持冻结。单条样本沿参考语音、歌词与风格描述分别编码并拼接为统一条件序列，从高斯噪声出发经 50 步扩散去噪得到干净隐变量，再由变分自编码器解码为波形。方向先验来自 GTSinger 配对语音与歌唱条件表征的掩码差向量，全局平均后再经说话人级方向矩阵的奇异值分解投影到低秩子空间，默认保留 1 阶主方向，注入强度依据输入语音条件与方向在共享有效位置上的掩码余弦相似度自适应确定，相似度越低注入越强。采样阶段在原有双分支无分类器引导框架下引入条件空间奖励，时间奖励鼓励预测干净隐变量的帧间变化以增强歌唱性，保持项约束当前条件过度偏离原始语音条件，梯度投影到初始迁移方向并按钟形步长更新条件后重算当前步预测。

**关键实验与核心代价：** 同语设置平均结果中，R2Sing 的 SingMOS 3.02 高于基线 2.82，平均错误率 0.31 低于基线 0.40，CDTS-Prob 0.97 略高于基线 0.96。与直接个性化生成方法相比，R2Sing 平均错误率 0.31 低于 LeVo 2 的 0.43，CDTS-Prob 0.97 高于 LeVo 2 的 0.31，但 SingMOS 3.02 低于 LeVo 2 的 3.96。与两阶段生成加转换管线相比，R2Sing 平均 SingMOS 3.02 低于 Seed-VC 的 3.13，平均错误率 0.31 高于 Seed-VC 的 0.22，CDTS-Prob 0.97 与 Seed-VC 的 0.96 相当。消融显示同语设置英语上完整低秩迁移加双奖励 SingMOS 3.21 高于无迁移无奖励的 2.96，WER 从 0.25 降至 0.15，而随机、置换与反向方向英语 SingMOS 分别为 2.68、2.67 与 2.5，均低于完整方法的 3.21。代价方面，方法无需参数更新，但每扩散步增加奖励梯度与重算开销，原文未提供 RTF 或时延实测，听感仅用 SingMOS 神经代理指标而缺少人工 MOS 对照。

**适用边界与深读导览：** 结论成立依赖相对干净且韵律自然的参考语音与冻结骨干的歌唱先验，强噪声、较快语速与音高偏移会明显削弱音色保持与歌词准确性，相关鲁棒性与时长分析仅基于单说话人对照案例。跨语设置趋势与同语一致，但绝对歌唱质量与歌词错误率仍受语言影响，且未覆盖失效部署场景与统计显著性检验。代码仓库附带本地离线演示页，可对照相同歌词、风格描述与语音参考下基线与 R2Sing 的生成差异。值得细读的是配对差向量方向经低秩压缩后是否真正保留跨域结构，以及时间奖励与保持奖励沿同一迁移方向的制衡如何决定歌唱性与音色保持的平衡点。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Chaolei98/R2Sing> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只用几秒日常语音克隆歌声为何困难

零样本语音克隆已经能用几秒参考语音复刻未见说话人的音色，但把同一能力搬到歌声合成时会遇到新的障碍。既有歌声克隆往往需要目标说话人的歌唱录音，或需要显式旋律条件，例如符号乐谱、音符级音高与时长，或帧级基频轮廓。普通用户通常只能提供日常说话录音，难以提供高质量歌唱样本，这限制了个性化歌唱生成的可用性。

直接把语音参考送入音乐大模型并不能分离音色与说话方式。语音条件同时携带说话人身份与对话韵律、发音方式与发声模式，若不加处理地替代歌唱条件，生成结果容易保留说话式乐句与朗诵式咬字，呈现类似说唱的演唱形态。论文判断差距主要存在于模型条件空间，而非必须重新训练生成器，因此可以在冻结主干的前提下迁移条件。

论文把任务定义为给定歌词 \(y\)、风格描述 \(p\) 与目标说话人的参考语音 \(x^{sp}\)，生成歌唱波形 \(\hat{x}^{sg}\)。生成结果需同时满足三点要求，分别是歌唱质量高、歌词渲染准确，以及保留参考语音传达的音色。由于不使用目标说话人的歌唱数据，也不做说话人相关的参数更新，该设定构成零样本基于语音的歌声克隆。

### 冻结音乐大模型上的免训练适配流程

R2Sing 以官方发布的 ACE-Step 1.5-XL-SFT 扩散变换器为主干，在预训练变分自编码器的隐空间中生成音频。歌词、风格描述与参考音频分别由歌词编码器、文本编码器与参考音频编码器映射为条件表示，再拼接为统一条件序列。整个推理过程不更新任何模型参数，所有预训练模块保持冻结，只在条件空间中构造可复用的歌唱方向并在采样中调整条件。

为了看清从原始输入到最终波形的完整走向，下面这张总览图把四个阶段的模块、条件拼接点与循环反馈放在同一视图中，建议先对照编号理解数据依赖，再细读后两节的迁移与采样细节，图中雪花标记与箭头方向是理解冻结边界的关键。

[![原论文 Figure 2：Overview of R2Sing, our zero-shot speech-based singing voice cloning framework.](https://arxiv.org/html/2612.10275v1/pipeline.png)](https://arxiv.org/html/2612.10275v1/pipeline.png)

*论文图 2：四阶段总览：条件抽取、低秩方向迁移、奖励引导采样与波形解码的衔接关系（原论文 Figure 2）。*

该流程图自左向右分为条件抽取、低秩方向迁移、奖励引导条件采样与输出四个部分。语音、歌词与风格描述先被编码为与 \(x^{sp}\)、\(y\) 与 \(p\) 对应的条件 token，其中语音分支得到音色条件 \(h^{ref}\)。该条件经过离线估计的歌唱方向修正为 \(\tilde{h}^{ref}\)，再与文本和歌词条件打包送入扩散变换器迭代去噪，最终由变分自编码器解码器从干净隐变量 \(z_{0}\) 还原为歌唱波形 \(\hat{x}^{sg}\)。

以一段参考语音为例，参考编码器输出形状为 \(L \times D\) 的定长条件序列，其中 \(L\) 为条件序列长度，\(D\) 为特征维度，原文未披露两者具体取值与采样率、帧率细节。歌词条件与文本条件与之拼接为完整条件 \(c\)，扩散过程从高斯噪声 \(z_{T}\) 出发，以 \(c\) 为条件逐步去噪得到 \(z_{0}\)。当模型需要 30 秒输入而有效参考不足时，原文将少量独特语音重复拼接至 30 秒，这种填充方式保留了对参考时长的受控分析。

推理默认使用 torch.bfloat16 精度、50 步扩散、固定随机种子与确定性执行，并在 ACE-Step 原有的双分支无分类器引导框架下运行。奖励引导在每个扩散时间步计算一次条件空间奖励梯度，更新音色条件后重新打包并重算当前步的速度预测，再执行求解器更新。全部实验在单块 NVIDIA GPU 上完成，原文未披露实时率、首包延迟与显存占用，因此实际部署成本仍需自行实测。

### 低秩方向迁移构造与注入歌唱方向

#### 成对差值与全局先验

语音到歌唱的迁移首先需要在条件空间中找到可复用的位移。R2Sing 利用 GTSinger 中同一说话人的成对语音与歌唱样本，分别经冻结参考编码器得到 \(h_{i}^{sp}\) 与 \(h_{i}^{sg}\)，两者形状均为 \(L \times D\)。每对样本的差值刻画了把该条语音条件推向其配对歌唱条件所需的局部移动，掩码 \(m_{i}\) 则保证只在两者共同有效位置上计算，避免填充区引入噪声。

\[d_{i}=\left(h_{i}^{\mathrm{sg}}-h_{i}^{\mathrm{sp}}\right)\odot m_{i},\]

该式把第 \(i\) 对样本的歌唱方向定义为掩码后的条件差值。从物理直觉看，它不是某个说话人的音色本身，而是跨域变换的向量场采样，指向更适合歌唱的区域。若某位置掩码为零，则该处方向为零，不参与后续平均。若直接使用单一样本方向，特定乐句与录音细节会被一起迁移，因此需要跨样本平均得到更一般的先验，平均后的全局方向将作为后续低秩提炼的输入。

把全部 \(N\) 对样本的方向平均即得全局歌唱方向先验 \(d_{g}\)，它综合了 29.72 小时歌唱与 5.89 小时配对语音中共享的变换结构。全局平均能抑制单个片段的偶发变化，但仍可能混入数据构成带来的冗余分量，例如特定性别或录音条件的偏置。为此论文进一步在说话人级别构造方向矩阵，并用奇异值分解提取最稳定的主成分子空间。

#### 低秩提炼与自适应注入

将 \(K\) 位说话人的说话人级方向展平为 \(\bar{d}^{(k)}\) 并堆叠为矩阵 \(B\)，中心化后做奇异值分解得到 \(U\)、\(\Sigma\) 与 \(V\)。保留前 \(r\) 个右奇异向量构成低秩子空间，再把全局方向投影到该子空间，可滤除不稳定的次要变化，默认取 \(r\) 为 1。秩 1 近似并不意味着分离出纯净音色因子，而是保留跨说话人最一致的主变换方向。

\[d_{\mathrm{lr}}=\operatorname{reshape}\!\left(\mu+V_{r}V_{r}^{\top}\left(\operatorname{vec}(d_{\mathrm{g}})-\mu\right)\right),\]

该式先减去经验均值 \(\mu\)，再用 \(V_{r} V_{r}^{\top}\) 保留主成分，最后加回均值并恢复为 \(L \times D\) 张量。从统计直觉看，均值代表平均跨域位移，主成分代表不同说话人方向中共变最大的变化模式。若 \(r\) 过大，个性化噪声会被保留，若 \(r\) 为零则退化为均值本身。投影后的 \(d_{lr}\) 将替代原始全局方向，用于推理时的条件注入与奖励引导的初始方向。

下面这张模块图把先验计算、低秩分解与自适应注入分为三个子面板，建议重点观察掩码位置、奇异值分解输入输出形状，以及相似度与注入强度的反向关系，这直接决定了不同输入应移动多远。

[![原论文 Figure 3：Illustration of the low-rank direction transfer module.](https://arxiv.org/html/2612.10275v1/method.png)](https://arxiv.org/html/2612.10275v1/method.png)

*论文图 3：低秩方向迁移三步：成对方向平均、低秩子空间投影与自适应强度注入（原论文 Figure 3）。*

子图 a 展示每位说话人的成对差值如何平均为全局先验，子图 b 展示 \(K\) 个展平先验经中心化与奇异值分解得到低秩方向，子图 c 给出掩码余弦相似度 \(s\) 与注入强度 \(\alpha\) 的自适应关系。相似度越低说明输入语音条件距离歌唱域越远，此时施加更强的方向注入，反之则减弱注入以保护原始音色。该设计使同一先验能适配不同说话人与不同语音内容。

\[\tilde{h}^{\mathrm{ref}}=\left(h^{\mathrm{ref}}+\alpha d_{\mathrm{lr}}\right)\odot m,\]

该式把参考条件 \(h^{ref}\) 沿低秩方向移动 \(\alpha d_{lr}\)，再与有效掩码 \(m\) 相乘得到歌唱兼容条件。从几何直觉看，\(\alpha\) 控制沿歌唱方向的步长，掩码保证只改写有效 token。若 \(\alpha\) 为零则退化为直接使用语音条件，会保留朗诵式韵律，若 \(\alpha\) 过大则可能覆盖说话人细节。注入后的条件将作为扩散采样的起点，并在下一节的奖励引导中继续微调。

### 奖励引导条件采样对音色条件的迭代约束

仅做一次性方向注入还无法控制条件在扩散轨迹中的演化。R2Sing 在每个去噪时间步 \(t\) 根据当前音色条件 \(h^{(t)}\) 预测干净隐变量 \(\hat{z}_{0}^{(t)}\)，并在其上定义条件空间奖励。奖励由时间变化项与保持项相减构成，权重 \(\lambda_{pres}\) 平衡两者，梯度只更新音色条件，不触碰歌词与文本分支，也不更新主干参数。

\[\mathcal{R}_{\mathrm{temp}}=\frac{1}{L_{z}-1}\sum_{\tau=1}^{L_{z}-1}\left\|\hat{z}_{0,\tau+1}^{(t)}-\hat{z}_{0,\tau}^{(t)}\right\|_{2}^{2},\]

该式计算预测干净隐变量相邻帧的平均平方差，\(L_{z}\) 为隐变量时间长度。从直觉看，歌唱比日常说话具有更持续的浊音段与更平滑的音符保持，相邻帧变化更具结构性而非碎片化跳变。若生成结果接近朗诵或说唱，帧间差异会呈现短促抖动，该奖励倾向于推动条件向能产生延展、连贯变化的方向移动。若权重过大，模型可能过度追求变化而偏离原始音色，因此需要保持项约束。

保持项为掩码均方误差，仅在有效位置比较当前条件 \(h^{(t)}\) 与原始语音条件 \(h^{ref}\) 的偏离，防止条件漂移过远。每步求得的奖励梯度先投影到初始迁移方向 \(q\) 上并做归一化，再以钟形调度步长 \(\eta_{t}\) 更新条件，中间步较大而两端较小。更新后重新打包条件并重算当前步的速度预测，再执行求解器更新，使引导与采样紧密耦合。原文未披露 \(\lambda_{pres}\) 与 \(\eta_{t}\) 的具体数值与调度曲线形状。

### 同语与跨语评测中的质量、可懂度与音色权衡

#### 评测协议与公平性前提

方向先验仅用 GTSinger 中英子集估计，包含 29.72 小时歌唱与 5.89 小时配对语音，来自 5 位专业歌手。零样本参考语音取自 VCTK 英文与 AISHELL-3 中文，每种语言各选 20 位说话人，男女各 10 位。歌词与风格描述取自 Lyrics-Tags-Score 数据集，中英各 5 组，共 10 组生成提示。评测覆盖三类指标，SingMOS（歌唱质量预测模型）越高越好，WER（词错误率）与 CER（字错误率）越低越好，CDTS-Prob（跨域音色一致性概率指标）越高越好。

歌词准确度用 Whisper 转写后与目标歌词比较，音色一致性基于 ECAPA 说话人嵌入的余弦相似度再做跨域校准。比较对象包括直接用语音参考的基线、两阶段生成转换流程中的 Seed-VC 与 SaMoye-SVC，以及直接个性化生成方法中的 SongGen、LeVo 2 与 YuE。含伴奏样本在计算可懂度与音色前会先做人声分离，原文未报告方差、置信区间与人工听测规模。

\[\mathrm{CDTS\text{-}Prob}(\hat{s})=\frac{p_{\mathrm{same}}(\hat{s})}{p_{\mathrm{same}}(\hat{s})+p_{\mathrm{diff}}(\hat{s})}.\]

该式把测试样本的 ECAPA 余弦相似度 \(\hat{s}\) 代入同说话人分布 \(p_{same}\) 与不同说话人分布 \(p_{diff}\) 的比值，假设两类假设先验相等。从直觉看，原始余弦相似度受语音与歌唱域差异压制，难以直接比较，校准后输出可解释为属于同一说话人的概率。若 \(\hat{s}\) 落在同说话人分布高密度区而异说话人密度低，分数接近 1，反之接近 0。该分数仍依赖于 GTSinger 估计的分布是否覆盖评测说话人。

#### 同语与跨语设定的权衡

同语设定要求参考语音与输入歌词使用同一种语言，下表完整呈现英文、中文与平均三组结果，可重点对比基线、R2Sing 与两类对照方法在三项指标上的相对位置，尤其注意质量领先与音色保持是否兼得。

| Method | English SingMOS ↑ | English WER ↓ | English CDTS-Prob ↑ | Chinese SingMOS ↑ | Chinese CER ↓ | Chinese CDTS-Prob ↑ | Average SingMOS ↑ | Average Avg. Error Rate ↓ | Average CDTS-Prob ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Two-stage generation-and-conversion pipelines |  |  |  |  |  |  |  |  |  |
| Seed-VC (Liu 2024) | 3.06 | 0.09 | 0.93 | 3.19 | 0.35 | 0.99 | 3.13 | 0.22 | 0.96 |
| SaMoye-SVC (Wang et al. 2024) | 2.98 | 0.72 | 0.5 | 2.66 | 0.84 | 0.8 | 2.82 | 0.78 | 0.65 |
| Direct personalized singing generation methods |  |  |  |  |  |  |  |  |  |
| SongGen (Liu et al. 2025) | 2.07 | 0.96 | 0.39 | – | – | – | – | – | – |
| LeVo 2 (Lei et al. 2026) | 4.16 | 0.26 | 0.25 | 3.75 | 0.6 | 0.36 | 3.96 | 0.43 | 0.31 |
| YuE (Yuan et al. 2025) | 3.64 | 0.22 | 0.08 | 2.21 | 0.81 | 0.29 | 2.93 | 0.52 | 0.19 |
| Baseline | 2.96 | 0.25 | 0.98 | 2.67 | 0.54 | 0.94 | 2.82 | 0.40 | 0.96 |
| R2Sing | 3.21 | 0.15 | 0.98 | 2.83 | 0.47 | 0.96 | 3.02 | 0.31 | 0.97 |

与直接使用语音参考的基线相比，R2Sing 在英文与中文上同时提升歌唱质量与可懂度，同时保持高音色分数，平均 SingMOS 从 2.82 分升至 3.02 分，平均错误率（英文词错误率与中文字符错误率的平均，以小数表示）从 0.40 降至 0.31。未能胜出的位置同样清晰，LeVo 2 的平均 SingMOS 达到 3.96，Seed-VC 达到 3.13，均高于 R2Sing，但前者平均 CDTS-Prob 仅 0.31，后者需额外歌声转换模型并保留已生成旋律结构。全部结论基于神经代理分数，未经人工听测验证。

跨语设定要求参考语音与歌词语言不同，更考验音色保持是否依赖语言一致性，下表给出相同指标下的跨语结果，可观察趋势是否与同语一致，并注意中文可懂度与英文可懂度的量纲差异。

| Method | English SingMOS ↑ | English WER ↓ | English CDTS-Prob ↑ | Chinese SingMOS ↑ | Chinese CER ↓ | Chinese CDTS-Prob ↑ | Average SingMOS ↑ | Average Avg. Error Rate ↓ | Average CDTS-Prob ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Two-stage generation-and-conversion pipelines |  |  |  |  |  |  |  |  |  |
| Seed-VC (Liu 2024) | 3.55 | 0.09 | 0.92 | 2.7 | 0.41 | 0.94 | 3.13 | 0.25 | 0.93 |
| SaMoye-SVC (Wang et al. 2024) | 3.07 | 0.71 | 0.73 | 2.6 | 0.87 | 0.5 | 2.84 | 0.79 | 0.62 |
| Direct personalized singing generation methods |  |  |  |  |  |  |  |  |  |
| LeVo 2 (Lei et al. 2026) | 4.02 | 0.21 | 0.12 | 3.64 | 0.41 | 0.16 | 3.83 | 0.31 | 0.14 |
| YuE (Yuan et al. 2025) | 3.37 | 0.37 | 0.17 | 2.44 | 0.87 | 0.11 | 2.91 | 0.62 | 0.14 |
| Baseline | 3.06 | 0.2 | 0.88 | 2.6 | 0.68 | 0.94 | 2.83 | 0.44 | 0.91 |
| R2Sing | 3.2 | 0.11 | 0.9 | 2.74 | 0.63 | 0.96 | 2.97 | 0.37 | 0.93 |

跨语趋势与同语基本一致，R2Sing 相较基线在两门语言上均有改善，平均 SingMOS 从 2.83 分升至 2.97 分，平均错误率（英文词错误率与中文字符错误率的平均，以小数表示）从 0.44 降至 0.37，平均 CDTS-Prob（概率值，范围 0 至 1）从 0.91 升至 0.93。Seed-VC 在两阶段流程中仍保持较高的 SingMOS 与较低错误率，LeVo 2 的 SingMOS 依然领先但 CDTS-Prob 仅 0.14，说明其参考音频更偏向风格提示而非说话人身份保持。跨语下中文 CER 普遍高于英文 WER，提示中文歌词可懂度仍是难点。

### 方向构造、奖励分项与参考变化的增益代价

#### 方向与奖励分项的归因

为分离低秩迁移与两项奖励的贡献，论文在同语数据上固定其他设置并逐项开关，下表展示是否启用低秩方向、时间奖励与保持奖励时的英文与中文结果，可据此判断每一项带来的是质量增益还是音色代价。

| LRR | Rtemp | Rpres | English SingMOS ↑ | English WER ↓ | English CDTS-Prob ↑ | Chinese SingMOS ↑ | Chinese CER ↓ | Chinese CDTS-Prob ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| – | – | – | 2.96 | 0.25 | 0.98 | 2.67 | 0.54 | 0.94 |
| ✓ | – | – | 3.07 | 0.22 | 0.96 | 2.75 | 0.52 | 0.95 |
| ✓ | ✓ | – | 3.14 | 0.18 | 0.95 | 2.82 | 0.52 | 0.93 |
| ✓ | – | ✓ | 2.95 | 0.20 | 0.98 | 2.71 | 0.48 | 0.96 |
| ✓ | ✓ | ✓ | 3.21 | 0.15 | 0.98 | 2.83 | 0.47 | 0.96 |

仅加入低秩方向迁移已能提升两门语言的 SingMOS 并降低错误率，说明条件位移本身有效。继续加入时间奖励后英文 SingMOS 从 3.07 分升至 3.14 分，WER（词错误率，以小数表示）从 0.22 降至 0.18，但英文 CDTS-Prob（概率值，范围 0 至 1）从 0.96 微降至 0.95。单独加入保持奖励则音色分数回升而质量增益受限。两者结合的完整配置取得英文 3.21 与中文 2.83 的最佳质量，同时保持 0.98 与 0.96 的音色分数。由于所有奖励变体都依赖已迁移方向，论文未验证脱离方向先验的独立奖励效果。

为检验增益是否来自任意扰动，论文对比随机、打乱与反向 3 种错误方向构造，下表结果可判断估计方向是否携带真实跨域信息，而非通用正则化带来的偶然改善，比较时需同时看质量与音色两端。

| Direction | English SingMOS ↑ | English WER ↓ | English CDTS-Prob ↑ | Chinese SingMOS ↑ | Chinese CER ↓ | Chinese CDTS-Prob ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| w/o | 2.96 | 0.25 | 0.98 | 2.67 | 0.54 | 0.94 |
| Random | 2.68 | 0.22 | 0.97 | 2.23 | 0.54 | 0.96 |
| Shuffled | 2.67 | 0.25 | 0.97 | 2.24 | 0.54 | 0.94 |
| Opposite | 2.5 | 0.23 | 0.96 | 2.17 | 0.58 | 0.9 |
| Ours | 3.21 | 0.15 | 0.98 | 2.83 | 0.47 | 0.96 |

3 种错误方向均未带来一致改善，英文 SingMOS 从基线 2.96 跌至 2.68、2.67 与 2.50，中文从 2.67 跌至 2.23、2.24 与 2.17，说明任意扰动会把条件推离适合歌唱的区域。估计方向则在保持高 CDTS-Prob 的同时提升质量与可懂度，证实成对条件差值捕捉了有意义的跨域结构。原文完整表格之外另报告保留秩取 1 时综合最均衡，更高秩并未带来一致增益。

#### 基频形态与参考时长的证据

基频轮廓能直观反映朗诵式与歌唱式发声的差异，下面这组同输入对比图展示了基线与 R2Sing 在相同歌词、风格描述与参考语音下的基频轨迹，建议重点关注阴影段的数量与长度，以及是否存在碎片化跳变。

[![原论文 Figure 5：Visualization of generated F_0 contours.](https://arxiv.org/html/2612.10275v1/visualization.svg)](https://arxiv.org/html/2612.10275v1/visualization.svg)

*论文图 5：相同输入下基线与 R2Sing 生成结果的基频轮廓与稳定段对比（原论文 Figure 5）。*

上方面板基线轨迹较为碎片化，仅含少量短阴影段，并在中段出现两处 300 Hz 以上的高频抖动簇，局部存在明显突变。下方面板 R2Sing 呈现更多且更长的阴影段，基频多稳定在 100 Hz 至 170 Hz 区间，音符保持更清晰，局部起伏更平滑。该对比仅从声学形态上支持方向迁移减轻了语音式韵律，原文未提供统计显著性检验，也未与人工听感直接对应。

参考语音时长决定了音色证据的完整度，下面这组柱状图报告了单说话人下 2 秒至 8 秒独特语音对三项指标的影响，独特语音不足部分均重复至 30 秒输入，因此横轴差异来自信息量而非模型输入长度。

[![原论文 Figure 6：Effect of reference speech duration.](https://arxiv.org/html/2612.10275v1/reference_duration.svg)](https://arxiv.org/html/2612.10275v1/reference_duration.svg)

*论文图 6：独特参考语音时长对歌唱质量、错误率与音色概率的影响（原论文 Figure 6）。*

从左至右三组柱状图分别对应 SingMOS、WER 与 CDTS-Prob。当独特时长从 2 秒增至 8 秒，SingMOS 从 2.73 分升至 2.95 分，WER（词错误率，以小数表示）从 0.16 降至 0.07，CDTS-Prob（概率值，范围 0 至 1）从 0.96 升至 1.00，呈现单调改善。即使仅用 2 秒语音，音色概率仍达 0.96，说明短参考已能捕捉主要身份信息。由于该实验仅用一位英文说话人，结果应视为受控时长分析，而非说话人群体层面的泛化结论。

实际参考语音常带噪声、混响与语速变化，论文以每种语言单说话人各生成 5 条样本做受控个案，下表汇总不同失真下的质量、可懂度与音色分数，可据此判断何种失真主要伤质量、何种失真同时伤音色。

| Reference Condition | English SingMOS ↑ | English WER ↓ | English CDTS-Prob ↑ | Chinese SingMOS ↑ | Chinese CER ↓ | Chinese CDTS-Prob ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Noise, 20 dB SNR | 2.67 | 0.08 | 0.89 | 2.26 | 0.39 | 1.00 |
| Noise, 10 dB SNR | 3.01 | 0.05 | 0.65 | 2.17 | 0.48 | 1.00 |
| Noise, 0 dB SNR | 2.18 | 0.05 | 0.25 | 2.05 | 0.43 | 0.93 |
| Reverberation | 3.54 | 0.15 | 1.00 | 2.80 | 0.38 | 1.00 |
| Microphone response | 3.57 | 0.13 | 0.99 | 2.62 | 0.33 | 1.00 |
| Low-bitrate compression | 3.55 | 0.17 | 1.00 | 2.38 | 0.37 | 0.99 |
| Slow speech | 3.00 | 0.15 | 0.97 | 2.11 | 0.39 | 0.77 |
| Fast speech | 3.34 | 0.19 | 0.71 | 2.01 | 0.56 | 0.68 |
| Pitch-shifted speech | 3.02 | 0.14 | 0.97 | 1.93 | 0.88 | 0.84 |
| Clean reference | 3.64 | 0.04 | 1.00 | 2.91 | 0.45 | 1.00 |

干净参考整体最优，英文 SingMOS 为 3.64，中文为 2.91，加性噪声主要损伤质量与音色，英文在 0 dB 信噪比下 CDTS-Prob 从 1.00 跌至 0.25，SingMOS 从 3.64 跌至 2.18。混响、麦克风响应与低码率压缩对音色影响较小。韵律变化更关键，快速语音使两门语言音色分别降至 0.71 与 0.68，变调中文 CER 高达 0.88。由于每种语言仅用一位说话人，该表应视为受控个案而非人群层面的泛化结论。

### 假设边界、复现前提与工程选型建议

R2Sing 的结论成立依赖若干明确边界。方向先验仅来自 GTSinger 中英子集的 5 位专业歌手，能否覆盖儿童、老年或强烈口音等更广人群未经验证。评测仅覆盖中英两种语言与 10 组歌词提示，且稳健性与时长分析均基于单说话人个案。全部质量与音色结论来自 SingMOS、Whisper 转写与 ECAPA 校准分数，没有人工听测的平均意见分与成对比较，神经代理分数与真实听感背离的风险未被量化。

复现需要区分三件事，代码、权重与可运行系统。作者仓库当前可用并已公开，但文档完整度为部分完整，主干与变分自编码器需使用官方发布的 ACE-Step 1.5 配套权重。推理侧需按 50 步扩散、固定种子与确定性执行组织环境，附带离线试听页需保持目录结构并用浏览器打开，建议佩戴耳机对照基线与 R2Sing 的同一组语音参考。原文未给出实时率与显存占用，复现时应自行记录不同步数与精度下的耗时。

工程选型上可按需求取舍。若目标是无训练、面向非专业用户的直接生成，且需要在质量、可懂度与音色之间保持均衡，R2Sing 更合适，尤其在参考语音干净且时长达到数秒时表现更稳。若已有高质量伴奏旋律且优先保真转换，专门训练的两阶段语音转换流程可能获得更高 SingMOS 与更低错误率，但需额外维护转换模型。若追求全曲听感上限而弱化说话人身份保持，全曲生成模型的风格提示路线质量更高，但跨域音色一致性会明显下降。含噪、极快语速或大幅变调的参考应先做增强或重录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与隐变量帧率，模型输入按 30 秒组织，不足部分由重复填充补齐，推理使用 50 步扩散与 torch.bfloat16 精度。
- **训练与评测数据**：方向先验仅用 GTSinger 中英子集，含 29.72 小时歌唱与 5.89 小时配对语音，来自 5 位专业歌手，零样本参考取自 VCTK 英文与 AISHELL-3 中文，每语 20 位说话人且男女各 10 位，歌词与风格描述取自 Lyrics-Tags-Score 数据集，中英各 5 组共 10 组提示。
- **算力与训练耗时**：无模型训练阶段，全部预训练模块保持冻结，仅做离线方向估计与推理时条件调整，所有实验在单块 NVIDIA GPU 上完成，原文未披露训练耗时与推理硬件细节。
- **核心超参数与配置**：低秩投影默认保留秩为 1，注入强度由掩码余弦相似度自适应确定，保持权重与钟形调度步长具体数值未披露，在原有双分支无分类器引导框架下运行，固定随机种子与确定性执行。
- **推理速度与部署开销**：原文未披露实时率、首包延迟、吞吐与显存占用，奖励引导在每个扩散时间步重算速度预测，相对直接条件生成增加条件梯度与二次前向开销，具体倍率需自行实测。
- **开源产物与协议状态**：作者仓库当前可用并已公开，文档完整度为部分完整，主干使用官方发布的 ACE-Step 1.5 与配套编码器，附带需本地解压后用浏览器打开的离线试听页。
- **附录与补充材料要点**：附录给出离线方向构造与免训练推理两套算法流程，补充参考语音失真、参考时长与保留秩的受控分析，以及基线与 R2Sing 的基频轮廓对比，失真与时长分析均基于单说话人个案。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10275v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：相对直接语音条件基线同语 SingMOS 从 2.82 升至 3.02 且平均错误率从 0.40 降至 0.31 并保持 CDTS-Prob 0.97。

- 核心优势：方向对照中完整方法英语 SingMOS 3.21 明显高于随机 2.68、置换 2.67 与反向 2.5 且 WER 降至 0.15。

- 主要短板：同语 SingMOS 3.02 低于 LeVo 2 的 3.96 与 Seed-VC 的 3.13 且错误率 0.31 高于 Seed-VC 的 0.22，未实现全指标最优。

- 主要短板：听感仅依赖 SingMOS 神经代理指标而无人工 MOS 与 ABX 对照，且未报告置信区间与显著性检验。

- 主要短板：自适应强度映射、lambda_pres 与 eta_t 取值、CFG scale 及 GPU 型号均未披露，且每步重算代价无 RTF 时延实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
