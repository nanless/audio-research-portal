---
title: "AF-JEV: Audio-Faithful JEV Models That Keep Listening as They Learn New Skills"
date: 2026-12-24
draft: false
tags: [音频理解, 持续学习, Adapter, 音频大模型, 语音]
categories: [论文速递]
description: "在冻结音频主干上用任务路由的秩 8 适配器扩展技能时，无回放会损害模型对韵律线索的依赖；用等量重音对比集合替换回放能够恢复同文重音判断，而代价主要是数据构造、训练算力和仍偏高的推理硬件门槛。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38166"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结音频模型如何保留聆听并扩展快速判决技能"
paper_digest_original_title: "AF-JEV: Audio-Faithful JEV Models That Keep Listening as They Learn New Skills"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38166v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38166v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38166v1.pdf"
paper_digest_version_manifest_sha256: "ac63972d8e69ab7e8a40f9f4a094749c4fa03de12bad17083d37fadf36792b68"
paper_digest_primary_task: "音频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "持续学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在冻结音频主干上用任务路由的秩 8 适配器扩展技能时，无回放会损害模型对韵律线索的依赖；用等量重音对比集合替换回放能够恢复同文重音判断，而代价主要是数据构造、训练算力和仍偏高的推理硬件门槛。"
paper_digest_reader_sections: [{"heading":"快速音频判决的瓶颈与增量扩展中的聆听损伤","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结主干、任务路由适配器与三类单次读出","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒音频到三类输出：张量形状、掩码与路由边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"PCR 用固定回放预算换取可核验的重音对比样本","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"聆听损伤定位、PCR 增益与跨系统基准","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"集合配对、集合损失、单版本与其他目标的消融边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、复现前提与部署代价","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta"],"name":"Yang Liu"},{"affiliations":["Meta"],"name":"Yifeng Fan"},{"affiliations":["Meta"],"name":"Li Wan"},{"affiliations":["Meta"],"name":"Yiteng Huang"},{"affiliations":["Meta"],"name":"Florian Pinel"},{"affiliations":["Meta"],"name":"Yong Xu"},{"affiliations":["Meta"],"name":"Jinxi Guo"},{"affiliations":["Meta"],"name":"Surya Appini"},{"affiliations":["Meta"],"name":"Ankur Bansal"},{"affiliations":["Meta"],"name":"Yangyang Shi"},{"affiliations":["Meta"],"name":"Saurabh Adya"},{"affiliations":["Meta"],"name":"Ming Sun"},{"affiliations":["Meta"],"name":"Florian Metze"},{"affiliations":["Meta"],"name":"Ahmed Aly"}]
paper_digest_abstract_sha256: "69ef9098199e441b82a9eedeb7c8b3f260886edfc26c97e5c84d0c21eda115e0"
paper_digest_sidecars: {"citation.bib":{"sha256":"f3079687fcb0aed1aa62e653fb58d11cda8ef754b20613bd00f932da9b1ca98b","url":"/audio-research-portal/client/papers/2026-12-24/2612-38166/citation.bib"},"citation.json":{"sha256":"fe52f01e857a8c660c490e9a47a48ccfe9dc0629d972911cb6f50ebca28cf06f","url":"/audio-research-portal/client/papers/2026-12-24/2612-38166/citation.json"},"citation.ris":{"sha256":"8a3d5ca8eb620054b5591919ffa3b8ade72fdd2daaa0fd54bc1bee2976a49d01","url":"/audio-research-portal/client/papers/2026-12-24/2612-38166/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a5ed72bec47504c1aabd6cf5c82bf7681ec7f7eab7ac27d7073bd7e6d02a4cae","url":"/audio-research-portal/client/papers/2026-12-24/2612-38166/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5fdc2208bd0a9d8c2b41258ae2b56b689fc240db775ecc1bc17e9363e59d638a"
paper_digest_api_reader_plan_sha256: "0c308c059487c24c99ee3711ef33e0decd2960d4535a9eb9ce58a222230ac13e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3c26f7cda40ae60c2ffccdbe1890d47873d9f1218b8cf34f06338c488fa0119a"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9c879b854dcea0718ae9e9bf6c86d60ff47ae3159159d0ca895ae4423d04fcac"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8e891c943f80ffbd0e67639b73129f4d9f0c32dde4ed016cd4b3ea58ce471d79"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "68a8076557cccc71deff04aec99ce064efd75d7cc621a506f6fd86722438e81c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结音频模型如何保留聆听并扩展快速判决技能

> 英文题目：*[AF-JEV: Audio-Faithful JEV Models That Keep Listening as They Learn New Skills](https://arxiv.org/abs/2612.38166v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.5/10 | 实验充分 7.6/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Yang Liu：Meta
- Yifeng Fan：Meta
- Li Wan：Meta
- Yiteng Huang：Meta
- Florian Pinel：Meta
- Yong Xu：Meta
- Jinxi Guo：Meta
- Surya Appini：Meta
- Ankur Bansal：Meta
- Yangyang Shi：Meta
- Saurabh Adya：Meta
- Ming Sun：Meta
- Florian Metze：Meta
- Ahmed Aly：Meta

## 📌 核心摘要

**问题与瓶颈：** 许多音频应用要快速判断谁在说话、怎样说以及身处何种声学场景，而不是仅生成逐字转写。JEV 模型通过一次前向，把音频与含候选项、陈述或有序档位的提示送入末位状态，再由 Choice（候选选择）、Noul（陈述真假判断）和 Score（有序评分）三个头输出答案，无需逐词解码。给这种已训练模型追加技能时，如果只增加适配器而不回放旧技能，新技能虽可学会，模型对音频重音等线索的依赖却会下降。论文把这种退化定位为“听觉损伤”（listening damage）。

**核心思路与方法架构：** AF-JEV 冻结已训练的 JEV (37)，包括基座、共享适配器、音频桥和三个决策头，只增加三个按语义、副语言和声音任务类别路由的秩 8 残差适配器，并使零初始化分支在关闭时逐位还原原模型。其回放策略 PCR（Prosody-Contrast Replay，韵律对比回放）不增加计算预算，也不改动主损失，而是把回放预算中的一部分替换为同文不同重音对照集。每个集合来自同一段 LibriSpeech 录音的一次 WORLD 声码器分析，分别抬高一个候选词的基频、能量和时长；只有独立声学再分析把目标词排第一时才保留。各版本共享文字和选项，但正确项随被强调词改变。

**关键实验与核心代价：** 无回放时，各适配设计都能提高新技能，却损失旧技能，依赖局部重音线索的面板退化最重；把基座模型的音频效应换回适配模型可恢复大部分旧任务退化，而换回基座静音先验不能。相对于计算预算匹配的回放（A0），AF-JEV 在预注册主指标 Pairsall 上提高 +5.2 点（95% 区间 [1.1, 9.4]），在“表达什么意思”子集提高 +12.0 点（95% 区间 [5.0, 19.2]）。单版本控制相对匹配回放也提高 +4.7 点，而 AF-JEV 相对该控制仅 +0.5 点且区间跨零，表明成对反事实与重复曝光仍有混合贡献；相对匹配回放，旧技能保持 R 为 +0.3 点、新技能增益 G 为 -0.3 点，均落在预注册边界内。在 VoxCeleb1-O 闭集说话人验证的官方测试列表（37,611 个样本）上，AF-JEV (53) 的 EER 为 0.65%，与起点 JEV (37) 的 0.65% 持平，低于 Qwen-Audio-Jev 的 5.66% 和 AudioJev 的 39.42%，但高于公开最佳 ReDimNet2-B6 的 0.29%；EER 越低越好。

**适用边界与深读导览：** 诊断和主要客观函数比较来自一个基于 Muse Spark Open 的 JEV 模型，公开骨干复现为 Qwen2-Audio；结论集中在重音与突显线索的多选设置，空结果不等于等价。重音由信号处理合成而非自然表演，语义选项由开放权重模型生成并过滤，没有经过人工听者或标注者核验；部分公开测试划分在开发期间被查看。设备端骨干、流式判定与真实部署仅列为未来工作，属于未评测场景而非已证伪。下文值得重点核查的是听觉损伤是否确实来自音频效应漂移，以及成对反事实、重复曝光与回放比例之间的交互。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 快速音频判决的瓶颈与增量扩展中的聆听损伤

智能眼镜等音频应用需要在一段声音内判断谁在说话、何时说话、语气如何、处于什么场景以及是否存在噪声。生成式音频语言模型通常先转写，再逐词元生成答案；每增加一个答案词元就多一次解码，而要获得固定候选集合上的校准分数，还需另设读出机制。JEV 把问题与答案规格一起送入一次前向，直接读取概率，这对低时延判决更合适。

JEV 的基本形式是把音频 \(x\) 与提示 \(q\) 映射到读出位置的隐藏状态 \(h\in\mathbb{R}^{H}\)，再由按任务类型选择的头输出选择、判断或评分结果，推理在单次前向中结束。困难出现在增量扩展：当已训练模型通过新适配器学习技能且不回放旧数据时，新技能虽能学会，模型对音高、重音等韵律线索的依赖却显著下降。论文把这种对音频反应性的退化称为“聆听损伤”，并需要结合韵律线索上的表现来衡量。

扩展还受计算预算约束：既要保留旧技能，也要让模型继续依据声音线索作答。韵律对比回放（PCR）保持回放总量，在训练时的数据抽样中用可核验的重音对比集合替换一部分已见过的合成重音条目。PCR 的选择发生在训练数据阶段，判决阶段由单次前向直接产生结果；参数更新通过监督损失的反向传播完成。

### 冻结主干、任务路由适配器与三类单次读出

#### 冻结基座与三类读出头

Muse Spark Open 是论文使用的开放权重混合专家基座，总参数量 816,000,000,000，每词元激活 42,000,000,000，上下文长度为 1,000,000 个词元，并接受文本、图像、视频与音频输入而输出文本。JEV (37) 在该基座上训练一个共享的秩 64 低秩适配器、一个音频桥接器以及选择、判断、评分三类线性读出；基座权重保持冻结，所加部件分开保存。移除这些部件即可恢复原始模型，这是后续通过打开或关闭适配器切换能力的结构基础。

#### 路由适配与单次前向部署

AF-JEV 的实质增量是在已训练 JEV (37) 上加入按任务类别路由的残差分支。三个秩 8 分支分别覆盖语义、副语言和声音类别，另有共享秩 8 与秩 24 配置作为诊断对照。每个条目的类别在本次前向之前决定门控：打开对应分支，或关闭全部门控；因此说话人性别、说话人确认、深度伪造和音质评分等路由到无适配器的任务保持 JEV (37) 的输出。

路由分支通过 16 项新技能把任务数从 37 扩到 53，同时冻结原 JEV (37) 的共享适配器、音频桥接器和三个读出。下面的全景图把任务类别路由、音频效应与静音先验的拆分，以及重音对比集合的构造放在同一视图中。

![原论文 Figure 1：Overview. (a) Adapters are routed by task category on a frozen base.](/audio-research-portal/images/papers/2612.38166/figure-1-ed9912b31596d00c.png)

*论文图 1：冻结音频主干上的任务路由适配器、音频效应拆分与重音对比集合（原论文 Figure 1）。*

示意图左半部分显示，音频片段经音频编码器后，与冻结的注意力投影相加；语义、副语言、声音三支适配器只有一个开启，全部关闭时输出与基座逐位一致。右半部分上方把答案拆成静音条件下的静音先验 \(b=z(\varnothing)\) 与真实音频带来的音频效应 \(d=z(x)-z(\varnothing)\)，下方则用同一条录音的重音重合成版本迫使同一问题与同一组选项对应不同金标。

推理路径仍是单次前向：打开路由分支后读一个头并返回分布或分数，判决在一次前向中完成。推理仍有计算开销；论文在 8 块 GB300 GPU（用于并行数值计算的加速硬件）、每块 GPU 1 个请求、每步重新收集权重并保留键值缓存的条件下测得，5 秒音频上 JEV (37) 的单次判决中位时延为 888 ms、95 分位为 966 ms，而生成 2 个词元已需中位 1,664 ms，约为单次判决的 1.9 倍；AF-JEV (53) 的单次判决为 1,089 ms、95 分位为 1,765 ms。相对生成式路径可缩短时延，同时仍依赖数据中心级硬件。

### 从 1 秒音频到三类输出：张量形状、掩码与路由边界

#### 1 秒音频实例的端到端路径

取一段假设的 1 秒真实音频 \(x\) 和一条包含问题及有效答案规格的提示 \(q\) 作为贯穿样例。\(x\) 先经音频编码器与音频桥接器进入冻结的混合专家主干；\(q\) 提供候选描述、待判断命题或有序评分等级。原文给出了抽象隐藏维度 \(H\)；采样率、帧长、帧移、码率、音频词元数、桥接后维度和隐藏维数的具体数值尚未列出。可确定的中间对象是读出位置的隐藏状态 \(h=f_\theta(x,q)\in\mathbb{R}^{H}\)。

在每个解码层的注意力投影上，输入 \(u\) 经冻结权重 \(W\)、已有的秩 64 增量 \(\Delta W_{\mathrm{JEV}}\) 和至多一支路由增量。论文写出的映射为 \(Wu+\Delta W_{\mathrm{JEV}}u+\sum_{j=1}^{3}g_j(q)sB_jA_j u\)，其中 \(A_j,B_j\) 是第 \(j\) 支的秩 8 因子，\(B_j\) 初始化为 0，\(s=2\)，门控 \(g(q)\in\{0,1\}^3\) 由条目类别在本次前向之前固定为三项独热或全零。零初始化使新分支在第 0 步的输出等于 JEV (37)，门控由任务类别预先规定。

#### 三类读出的数值去向

读出位置 \(h\) 进入三类头。选择头由 \(W_c\in\mathbb{R}^{64\times H}\) 与偏置 \(\beta_c\) 得到选项对数几率 \(z=W_c h+\beta_c\)，再在有效候选 \(k<n\) 上归一化为 \(p_C(k)\)；判断头用 \(w_n^\top h+\beta_n\) 过 S 形函数给出命题为真的概率；评分头由 \(W_s\in\mathbb{R}^{10\times H}\) 与偏置 \(\beta_s\) 产生有序等级对数几率，论文将超出 \(K\) 个有效等级的项屏蔽。屏蔽使每个输出位置的含义由当前问题的答案规格决定。

推理时，选择头输出最大化后验的候选 \(k\)，判断头输出为真的概率，评分头输出等级分布并计算期望等级 \(\hat r=\sum_{\ell<K}\ell p_S(\ell)\)。评分误差按 \(\left|\hat r-r\right|/(K-1)\) 归一化，标签 \(r\) 为该样本给定等级。训练时，选择与评分使用金标等级或选项的交叉熵，判断使用二元交叉熵，所以同一个样本只需在所属决策类型对应的头上产生损失；这些标量损失随后按行权汇总，而 AF-JEV 阶段把行权设为 1。

### PCR 用固定回放预算换取可核验的重音对比样本

#### 从共享适配器到路由分支

JEV (37) 的任务集从 JEV (18) 经 JEV (28)、JEV (31) 扩到 JEV (37)，每一版从上一版权重出发并在当时全部任务上重训共享适配器，同时回放旧任务。到了该起点，论文最终采用三个路由适配器承载 16 项新技能；此前登记的将 16 项新任务中的 14 项继续放入共享适配器的方案留在附录说明。AF-JEV 阶段只更新新路由适配器，Muse Spark Open、JEV (37) 的共享适配器、音频桥接器、三个读出头以及其他基线适配器均冻结。

训练目标是各任务行损失的加权平均；JEV (37) 阶段有任务权重，AF-JEV 的 PCR 目标则对所有来自新混合分布的行取行权 1 的交叉熵。论文给出学习率 \(10^{-4}\)、每步 64 行；无回放诊断训练 3,000 步，AF-JEV 与匹配回放等实验训练 4,500 步，即每次 288,000 行，其中约三分之一是 28 项旧任务的回放。原文报告到此；优化器、动量、权重衰减和温度的具体设置未列出。

#### 重音对比集合与等量回放替换

重音对比集合来自 LibriSpeech train-clean-360，先排除所有评测说话人与句子。每条语音用 WORLD 声码器只分析一次，再重合成中性版本以及分别抬高一个候选词基频 F0、能量和时长的版本；只有独立声学重分析把目标词排在第一的版本才保留。这样同一条录音的各个版本只改变被强调的词，问题与候选列表保持一致而金标随重音移动。意思问题的选项由开放权重模型撰写并过滤；论文报告 867 位说话人的 21,816 个“哪个词重读” 条目和 20,821 个“意思为何” 条目，后者涉及 7,317 个集合；100 个集合的模型审计中，14 个被发现有错误选项。

PCR 用这些集合一对一替换 TinyStress-15K 在回放混合中的份额，共 14,874 行，约占全部行的 5%。其余来源、自然语音回放、新技能数据、路由以及每次运行的 288,000 行计算预算不变；用采样权重表示即把 TinyStress 的权重移到对比集合、其他来源保持原权重。数据抽取在训练时完成，判决阶段沿用单次前向。集合构造使一个忽略重音的模型在每个含 \(m\) 个版本的集合上损失不低于 \(\log m\)，只有会随重音变化的音频效应才能进一步降低损失；论文将这一条件限定为必要条件，找到重音解与迁移到自然语音仍需额外证据。

### 聆听损伤定位、PCR 增益与跨系统基准

#### 评测口径与公平性

评测沿用一套工具，选择任务看准确率（越高越好），判断任务看等错误率（EER，越低越好），评分任务看归一化平均绝对误差（MAE，越低越好）。技能扩展区分：\(R\) 是旧任务开发集准确率相对 JEV (37) 的平均变化，取语义部分 \(R_{\mathrm{sem}}\) 与声音部分 \(R_{\mathrm{snd}}\) 两项均值并排除旧情绪任务；\(P\) 是 Helsinki 显著度、StressTest 与 StressPresso 的词重音和意思问题共五个韵律线索单元变化的均值；\(G\) 是新技能提升；Pairs 要求同文集合中每个重音版本都答对。原文报告的数字全部来自客观任务指标或质量预测模型相关系数。

因此 \(P\) 是把五个单元等权平均的宏式汇总；Pairs 先在集合内判定所有版本是否都正确，再在集合之间合并。Pairsall 含 284 个集合，其中 253 个自然语音、31 个合成；Pairsnat 只含 253 个自然集合。统计上，主区间对条目或集合与随机种子作 10,000 次自助重采样，标题对比另给按种子的学生 t 区间；句级重采样使 A1 与 A0 的任一 95% 区间变化不超过 0.4 个百分点。原文明确这些重音结果是开发集结果，因为相关测试清单与公开 StressTest、StressPresso 测试划分在开发中已被查看；结论按开发集证据解读。

#### 聆听损伤与音频效应回植

无回放在 3 种适配构型中都学会了新技能，\(G\) 约为 +12.2 至 +12.3 个百分点，但旧技能 \(R\) 分别下降 5.2、6.5 和 8.5 个百分点。按类别路由的三支秩 8 配置在五个韵律线索上的均值 \(P\) 下降 15.9 个百分点，Helsinki 显著度为 −22.2；共享秩 24 配置的相应值为 −18.9 与 −22.8，其中 Helsinki 显著度是该表列出的五个线索单元最低值。与此同时，按类别配置的整段声音分类只有 −0.1 个百分点，95% 区间为 [−0.2, 0.1]。原文该表底部另有按类别适配器加 28 项旧任务回放的运行，\(R\) 为 +1.5、95% 区间 [0.8, 2.3]，\(P\) 为 +1.1、区间 [−1.3, 3.6]，\(G\) 为 +12.0；该运行步数和数据混合与无回放不同，按非匹配对照解读。

下图把 3 种无回放适配方案在各旧技能族与五个韵律线索单元上的变化并列，灰色带表示 \(\delta=2.52\) 的噪声带。上方是技能族，下方点线以下是五个韵律线索，横向坐标均为相对基座模型的变化。

![原论文 Figure 2：Without replay, every adapter design loses old skills, and the listening skills lose most: the…](/audio-research-portal/images/papers/2612.38166/figure-2-8866975c6acfd4b9.png)

*论文图 2：无回放时三种适配构型的旧技能变化与五个韵律线索点估计（原论文 Figure 2）。*

图中五个韵律线索单元大多落在左侧负值区且远离灰色噪声带，而整段声音分类在按类别配置的蓝点几乎贴着 0；蓝色圆点、黄色三角和橙色方块分别代表按类别三支秩 8、共享秩 8 和共享秩 24。部分线索单元只有点估计；带 95% 区间的旧技能族在证据精度上更高。

为定位下降来自文本先验还是音频响应，论文对选择头对数几率定义静音先验 \(b=z(\varnothing)\) 与音频效应 \(d=z(x)-z(\varnothing)\)，其中 \(\varnothing\) 表示静音输入。把适应模型的音频效应换成基座模型的 \(d_{\mathrm{base}}\)，或只把静音先验换成 \(b_{\mathrm{base}}\)，即可在原模型上做回植。全部 34 个旧任务单元合计出现 296 个百分点损伤时，回植基座音频效应恢复 266 个百分点，即约 90%；回植基座静音先验反而使合计变化 −28 个百分点。

下面的散点图只保留损伤至少 2 个百分点的旧技能单元，横轴用对数刻度显示适应模型的损伤，纵轴显示回植后恢复的点数，虚线代表完全恢复。

![原论文 Figure 4：Listening damage is in the audio effect.](/audio-research-portal/images/papers/2612.38166/figure-3-8ed89ca247dd6dd6.png)

*论文图 3：回植基座音频效应与静音先验后恢复的旧技能损伤（原论文 Figure 4）。*

蓝色圆点表示回植基座音频效应，随横轴损伤增大整体贴近完全恢复线；在损伤至少 2 个百分点的 28 个单元中，恢复比例中位数为 94%。橙色三角表示回植基座静音先验，多聚在 0 附近或落在负值，28 个单元的中位恢复为 −1%。两类回植的差别将聆听损伤主要定位于音频效应，文本先验的解释力较弱。

#### 重音对比回放与模型迁移

在相同 288,000 行计算预算下，AF-JEV（A1）相对匹配回放（A0）在 Pairsall 上提高 5.2 个百分点，95% 区间 [1.1, 9.4]，3 个种子全为正；\(P\) 提高 2.8 个百分点，区间 [1.5, 4.3]。增益主要落在意思问题：意思问题集合提高 12.0 个百分点，区间 [5.0, 19.2]，而哪词重读集合为 −1.4，区间 [−4.6, 1.5]，其基座水平已为 93.1% 且接近上限。6 个种子的追加读数为 Pairsall +5.2、区间 [1.9, 8.5]，6 个种子全部为正。

旧技能与新技能位于预注册非劣边界内：相对 A0，\(R\) 为 +0.3、区间 [−0.6, 1.2]，\(G\) 为 −0.3、区间 [−0.9, 0.1]；韵律线索条目上“真实音频减静音” 的准确率差还增加 3.4 个百分点，区间 [0.8, 6.0]。在公开的 Qwen2-Audio 基座上，预注册规则同样满足：相对匹配回放的 Pairsall 为 +5.4、区间 [1.8, 9.2]，Pairsnat 为 +7.1、区间 [3.6, 10.9]，\(P\) 为 +2.0、区间 [0.4, 3.6]。Qwen3-Omni 的同样尝试得到 Pairsall +1.5、区间 [−1.1, 4.1]，未达预注册门槛；后续更换选项生成器可得到 +2.9、区间 [0.4, 5.6]，生成器作用与语料作用在该对照中同时变化，原文保留这一不确定性。

#### 跨系统比较与质量预测协议

跨系统比较只针对双方都报告且口径可对应的配置。AudioJev 由本文作者通过其接口在相同清单上运行；Qwen-Audio-Jev 与 Optio-Audio-Jev 使用已发表数值；各系统的训练任务和数据不同，因此比较口径限于报告的点估计，跨系统显著性检验另行需要。JEV (37) 在 14 个可直接对应配置上均高于 AudioJev；扩到 53 项后，AF-JEV 在 14/14 对 AudioJev、14/14 对 Qwen-Audio-Jev、6/6 对 Optio-Audio-Jev 的已报点估计上占优。相对 JEV (37)，AF-JEV 在五个非性别选择配置中的四个保持在 0.5 个百分点以内，CochlScene 下降 1.1 个百分点；11 个路由到无适配器的配置按构造保留 JEV (37) 数值。

较宽的差距出现在闭集声音分类、深度伪造检测和音质评分；例如 CochlScene（7,687 个测试项）的准确率 JEV (37) 为 83.1%、AF-JEV 为 82.0%，AudioJev 为 55.7%、Qwen-Audio-Jev 为 79.2%、Optio-Audio-Jev 为 79.9%；In-the-Wild（31,779 个测试项）的 EER 上 JEV (37) 与 AF-JEV 均为 0.76%，AudioJev 为 48.31%、Qwen-Audio-Jev 为 33.36%。这些数值仍服从上述跨系统口径差异。

除分类与判断外，原文还在官方协议下比较 JEV 与语音质量预测模型 NISQA v2 在三个测试条件、五个质量维度上的皮尔逊相关系数。下表保留完整表头、五个数据行和全部七列，数值均为 2 位小数；相关系数越高越好；这些数值来自质量预测模型。

| NISQA r | FOR JEV | FOR NISQA | P501 JEV | P501 NISQA | LIVETALK JEV | LIVETALK NISQA |
| --- | --- | --- | --- | --- | --- | --- |
| MOS | 0.96 | 0.95 | 0.96 | 0.95 | 0.94 | 0.90 |
| noisiness | 0.97 | 0.95 | 0.96 | 0.95 | 0.84 | 0.76 |
| coloration | 0.94 | 0.94 | 0.91 | 0.91 | 0.94 | 0.87 |
| discontinuity | 0.97 | 0.97 | 0.96 | 0.91 | 0.93 | 0.83 |
| loudness | 0.92 | 0.96 | 0.91 | 0.95 | 0.82 | 0.71 |

按展示的 2 位小数，15 个条件—维度格中，JEV (37) 在 10 格高于 NISQA v2、3 格相等、2 格更低；两处更低都在响度，分别出现在 FOR 与 P501，而 LIVETALK 的五个维度均为 JEV (37) 更高。所有评分任务路由到无适配器，所以 AF-JEV 在这些任务上的数值与 JEV (37) 相同；这组表对比的是质量预测模型相关系数。

### 集合配对、集合损失、单版本与其他目标的消融边界

#### 集合配对、集合损失与单版本对照

消融在同一检查点、4,500 步、3 个种子上比较 A0 至 A4。A0 是韵律丰富混合的匹配回放；A1 是 PCR 对比集合配普通交叉熵；A2 把同一批行改用集合内最弱成员的交叉熵；A3 再把集合跨句打乱；A4 每句只留一个版本但仍按 A1 配方和计算预算训练。下图显示四个主要处理臂在 Pairsnat、哪词重读和意思问题三组同文对上的相对基座变化。

![原论文 Figure 6：Where the improvement lands: change in same-text pair accuracy vs.](/audio-research-portal/images/papers/2612.38166/figure-5-ebc8e96d9f3996d2.png)

*论文图 5：匹配回放、重音对比集合、集合损失与打乱集合对同文重音对的变化（原论文 Figure 6）。*

图中 A0 的三根柱及其区间都跨过 0，匹配回放的同文对增益较弱；A1 与 A2 的意思问题绿色柱分别上升 14.1 与 14.4 个百分点，而黄色哪词重读柱在 0 以下且区间跨 0；A3 的绿色柱上升 11.3 个百分点。自然集合蓝色柱在 A0、A1、A2、A3 分别为 +2.1、+8.3、+7.0、+6.2 个百分点。该分布与数值表一致：增益集中在意思问题；哪词判断的基座水平已接近上限。

集合损失相对交叉熵的差异落在零附近：A2 减 A1 在 Pairsall 上为 −0.8 个百分点，区间 [−5.3, 3.9]，在 \(P\) 上为 −0.6（仅点估计）；A2 减 A3 为 +1.1、区间 [−2.5, 5.0]。更重要的是，A1 减 A4 仅 +0.5、区间 [−4.0, 4.2]，而 A4 相对 A0 已有 +4.7、区间 [0.8, 8.6]，按未舍入差值达到 A1 改善的 91%，代价是同一句约 3 倍的条目重复。因而现有设计把“成对比较” 和“重复曝光” 的作用混在一起。

中性音频对照 A5 保留 A1 的条目但把每条音频换成该集合的中性重合成版本。A1 减 A5 在 Pairsall 上为 +4.1、显示区间 [0.0, 7.7]，3 个种子都为正；下界四舍五入为 0，结果处在“95% 区间下界 \(>0\)” 的预注册门槛边缘，按辅助证据解读。

#### 其他目标与回放份额

论文还比较了在回放上叠加线索间隔、遮蔽视图、重复朗读、锚定、集合损失等多类附加目标，这些附加目标相对各自配对参考的差距区间均覆盖零；例如集合损失相对同数据交叉熵在 Pairsnat 上为 −1.3、区间 [−5.7, 3.6]，而 A1 相对 A0 的 +6.2、区间 [1.6, 10.7] 来自回放数据的变化。

回放份额的描述性消融把回放占固定 288,000 行预算的比例设为 1/6、1/3 与 2/3，各用 3 个种子；AF-JEV 相对基座的改善在各份额约为同一水平，A1 减 A0 在全部 9 个种子配对中均为正。该追加实验在主结果后决定，采用描述性比较；结果说明份额变化保持方向，具体最优份额仍需独立证据。

### 证据边界、复现前提与部署代价

证据边界首先是模型与任务范围：主要诊断和目标比较只来自 Muse Spark Open 上的一个 JEV 模型；PCR 在 Qwen2-Audio 上复现，但 Qwen3-Omni 的预注册尝试未复现，且所有重音实验都是多项选择和韵律线索。未检测到差异不等于等效，论文也没有把零结果解释成普遍保持能力。

训练用的重音是信号处理合成而非自然重音，意义选项由开放权重模型撰写并按类别过滤，未经人类听者或标注员逐项审核；100 个集合的模型审计中已有 14 个含错误选项。结果又属于开发集结果，因为基准测试清单、公开 StressTest 与 StressPresso 测试划分在开发过程中已被查看。这限制了对自然重音泛化和未见测试集表现的外推。

跨系统数字是不同训练任务与数据上的报告点估计，不能当作受控统计实验；Qwen-Audio-Jev 与 Optio-Audio-Jev 未在本文复跑，部分基准因许可未列入，一些外部参照的训练数据也不同。音频侧采样率、帧长、码率、音频词元数、前瞻窗口与显存峰值均未披露，推理时延只在 8 块 GB300 GPU、每块 1 个请求和特定批配置下测得，不能直接推到设备端流式运行。

复现所需的数据配方、适配器秩、调度和损失在正文与附录有描述，所有确认性实验有书面计划与预注册判据，但论文明确不发布模型权重、数据集或合成音频；正文也没有给出可验证的 AF-JEV 代码或权重链接，因此不能据此组成可直接运行的系统。全部运行报告约 4,400 GPU 小时，其中基于 Muse 的占 4,200，说明扩展成本很高。

任务中包含说话人性别、口音、情绪等敏感属性，只适合作为聚合研究评测，不应用于对个人画像或识别；论文说明说话人表示只在前向中瞬时计算且不存储。未来可验证的方向是设备端基座与流式判决，但当前证据尚未覆盖这些条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移、码率、音频词元数、音频桥接后维度、前瞻延迟、RTF（实时率）与 TTFA（首个音频输出时延）。重音合成以 WORLD 声码器对每条 LibriSpeech train-clean-360 语音分析一次，修改一个候选词的基频、能量与时长后重合成，并以独立声学重分析排序筛选；未提供固定输入时长规格。
- **训练与评测数据**：JEV (37) 的任务集由 18→28→31→37 四版本扩展，使用多类音频数据的多任务混合；技能扩展使用 44 个任务，其中 28 个旧任务、16 个新任务。PCR 数据来自排除全部评测说话人和句子后的 LibriSpeech train-clean-360，报告 867 位说话人的 21,816 个哪词重读条目，以及 20,821 个意思问题条目（后者为 7,317 个集合），替换 TinyStress 的 14,874 行回放份额。这些具体数据当前是否可公开获取尚无法确认，论文说明不重分发数据。
- **算力与训练耗时**：原文报告全部运行（含评测与冒烟）约 4,400 GPU 小时，其中基于 Muse Spark Open 的运行为 4,200、Qwen2-Audio 为 86、Qwen3-Omni 为 92；训练所用 GPU 型号与数量未披露。时延测试使用 8 块 GB300 GPU（用于并行数值计算的加速硬件），每块 GPU 1 个请求，每步重新收集权重并保留键值缓存。
- **核心超参数与配置**：学习率 0.0001；每步 64 行，无回放诊断 3,000 步，AF-JEV 与目标消融 4,500 步，即 288,000 行。JEV (37) 共享适配器秩 64；AF-JEV 三支残差适配器秩 8、缩放系数 s=2，B 初始化为 0，按任务类别固定门控为独热或全零，三个读出头冻结。优化器、动量、权重衰减与温度原文未披露。
- **推理速度与部署开销**：JEV 为单次前向判决，不逐个生成答案词元。8 块 GB300 GPU、每块 GPU 1 个请求、每步重新收集权重并保留键值缓存的条件下，5 秒音频上 JEV (37) 单次判决中位 888 ms、95 分位 966 ms；生成 2 个词元中位 1,664 ms（约 1.9 倍），生成 8 个词元 6,390 ms（约 7.2 倍）。AF-JEV (53) 单次判决中位 1,089 ms、95 分位 1,765 ms。RTF（实时率）、TTFA（首个音频输出时延）与显存峰值原文未披露。
- **开源产物与协议状态**：论文明确不发布本工作的模型权重、数据集或合成音频；与本工作相关的代码、模型权重、条目数据或合成音频当前是否公开可用尚无法确认。所依托基座模型的名称与许可信息以原文为准，本工作新增的路由适配器、重音对比数据与训练产物未发布。
- **附录与补充材料要点**：附录给出 JEV (37) 训练细节、对比数据统计与 100 个集合的模型审计（14 个含错误选项）、回放份额与单版本对照、NISQA 官方协议、时延、校准与蒸馏结果；蒸馏虽提高回放基准的开发准确率，却未满足 Pairsall 与真实相对静音差的保护条件，故未采用。全部实验有书面计划和确认性判据，重音结果仍属开发集结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38166v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在预注册主指标 Pairsall 上相对匹配回放提高 +5.2 点（95% 区间 [1.1, 9.4]），六种子补充保持且全为正，并在 Qwen2-Audio 公开骨干复现 +5.4 点。

- 核心优势：通过静音先验与音频效应交换定位退化，基座音频效应恢复约 90% 的旧任务损伤，而基座静音先验无恢复，支持损伤主要位于音频效应分量。

- 核心优势：按类别适配分支相对等存储量共享分支在旧任务保持上高 +3.3 点，并配套无回放、A0–A5、回放份额和多种替代目标消融，证据链较完整。

- 主要短板：虽然 In-the-Wild EER 0.76% 优于外部参考 0.91%、NISQA overall MAE 0.078 优于 AudioJev 0.190，但 VoxCeleb1-O/E/H 的 0.65/0.85/1.22 均高于外部 0.29/0.51/0.99，NSynth 77.2 也低于外部 81.7，不能宣称全指标最优。

- 主要短板：单版本控制 A4 已达到 A1 相对 A0 增益约 91%，A1 与 A4 的主指标差 +0.5 且区间跨零，配对反事实与重复曝光效应未隔离，机制解释仍有限。

- 主要短板：虽给出单次判定绝对延迟（如 5 秒音频上中位 888 ms、95 分位 966 ms）及 8 块 GB300 GPU 测试条件，并报告生成 8 个词元约 6,390 ms（约 7.2 倍），但未报告吞吐、设备端流式实测与部署吞吐，快速判定与部署价值仍属主张。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
