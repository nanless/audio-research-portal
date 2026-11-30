---
title: "Clustering-Free End-to-End Spoof Diarization with Encoder-Decoder Attractors"
date: 2026-11-30
draft: false
tags: [语音伪造检测, 端到端学习, 语音, 自监督学习]
categories: [论文速递]
description: "针对部分伪造音频需同时定位伪造段并按合成方法分组的问题，E2E-SD 以编码器解码器吸引子加匈牙利匹配与存在概率去掉聚类与 oracle 类别数，在 PartialSpoof 上以估计类别数取得 16.01% 的伪造误差且未知攻击增益最大，代价是拼接段标注在检测与跨语料计数之间权衡且多方法归因在域外未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37187"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无聚类端到端伪造日记以动态吸引子同时定位与归因"
paper_digest_original_title: "Clustering-Free End-to-End Spoof Diarization with Encoder-Decoder Attractors"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37187v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37187v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37187v1.pdf"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对部分伪造音频需同时定位伪造段并按合成方法分组的问题，E2E-SD 以编码器解码器吸引子加匈牙利匹配与存在概率去掉聚类与 oracle 类别数，在 PartialSpoof 上以估计类别数取得 16.01% 的伪造误差且未知攻击增益最大，代价是拼接段标注在检测与跨语料计数之间权衡且多方法归因在域外未验证。"
paper_digest_reader_sections: [{"heading":"部分伪造音频需要回答何时伪造与哪种方法","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"无聚类端到端框架把可变类别数转为集合预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"帧嵌入与吸引子生成及缩放余弦分配","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"存在概率估计类别数与联合损失驱动推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在部分伪造基准上估计类别数仍大幅降低伪造误差","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"损失缩放与真品锚定带来可度量改进","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单语料与单说话人等边界决定工程选型","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, Incheon National University"],"name":"Bongsu Jung"},{"affiliations":["Department of Artificial Intelligence, Incheon National University"],"name":"Donghee Kim"},{"affiliations":["Department of Computer Science and Engineering, Incheon National University","Department of Artificial Intelligence, Incheon National University"],"name":"Wooil Kim"}]
paper_digest_abstract_sha256: "ebf45cc912431589903b81044f95ad76b84116222bb6ec27ed4a875256992f29"
paper_digest_sidecars: {"citation.bib":{"sha256":"7a1abbc2e767c817c086a4fa997cd35b005e9effc653e61c28957f0be60e8895","url":"/audio-research-portal/client/papers/2026-11-30/2611-37187/citation.bib"},"citation.json":{"sha256":"a9064f479f7fab07ba86439fdc1ae2f7bd706f3c0ecd9a428e04623f44309044","url":"/audio-research-portal/client/papers/2026-11-30/2611-37187/citation.json"},"citation.ris":{"sha256":"19e5caaaabf8cc38b45a0f2fe783cd92a54d8fadde8533a7f080c6359838a01c","url":"/audio-research-portal/client/papers/2026-11-30/2611-37187/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b35b4f2e96a12f7b54f73d20cfb817a9c3b95b3c7537c59ebbd98487caea5430","url":"/audio-research-portal/client/papers/2026-11-30/2611-37187/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5a875124671d112f11f413702acac0a18c6630c5543588c55ae572035c177702"
paper_digest_api_reader_plan_sha256: "f22b391e0589388e0f729d6c2f67a01aba18511fd6096caeafa7f26ca0f95cdf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "162aca70706fb1077e2d2ab427356d7f043a79cbcd1bede0d5a202592e07631d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "a8095fb30ad68c2121b751060088a84f5e2b87b8ae855b210d5492fa475fc848"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8e6de0b75b771ddf2c60eee9bca719f13de961989fd4e5fcbdb1e9d2a1823a1c"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8893b71eb093e944598909c48db1a446f1599a041e20e059a4bdd8591fa1b51c"
paper_digest_api_reader_resource_count: 6
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无聚类端到端伪造日记以动态吸引子同时定位与归因

> 英文题目：*[Clustering-Free End-to-End Spoof Diarization with Encoder-Decoder Attractors](https://arxiv.org/abs/2611.37187v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 8.7/10 | 工程/实践 5.5/10
>
> 发表/录用标记：NeurIPS 2026


## 👥 作者与机构

- Bongsu Jung：Department of Computer Science and Engineering, Incheon National University
- Donghee Kim：Department of Artificial Intelligence, Incheon National University
- Wooil Kim：Department of Computer Science and Engineering, Incheon National University；Department of Artificial Intelligence, Incheon National University

## 📌 核心摘要

**问题与瓶颈：** 伪造日志输入为单条原始波形，输出为每帧标签，其中 0 表示真实，其余表示不同伪造方法，单话语类别数 K 从 1 到评估集 11 不等，测试攻击与训练攻击无交叠且同一帧只属一类。现有 3C 与吸引子令牌路线将定位分支与聚类分支分离训练，帧嵌入用分类损失学习而推理用凝聚层次聚类划分，且推理需输入真实类别数，训练目标与推理决策脱节。同一话语也缺乏随内容动态生成的类别表示，两枚固定令牌难以刻画未知方法，这是已知与未知攻击上误差分化的统计与表示根因。

**核心思路与方法架构：** 与最接近的吸引子令牌加凝聚层次聚类基线相比，增量是保留自监督前端与序列后端而将聚类替换为随话语生成的编码器解码器吸引子加匈牙利匹配训练与取最大值推理。单话语先经 WavLM-Large 提取 20 ms 帧率的多层表示并加权求和，1 秒对应 50 帧，再经 5 层 gMLP 得到 512 维帧嵌入，LSTM 编码器在时间打乱后汇总为初态，LSTM 解码器从零输入逐个生成至多 8 个吸引子并经线性存在头输出存在概率。帧与吸引子经 ℓ2 归一化求余弦相似度并经可学习仿射 \(\hat{S}=wS+b\) 放缩余弦对数几率，训练固定首个吸引子为真实并对剩余伪造类做匈牙利匹配求交叉熵加存在二元交叉熵，推理按 \(p_k<0.5\) 估计类别数并取放缩相似度最大值定帧标签，自监督前端全量微调而放缩参数用 0.01 倍学习率更新，全长离线处理直击训练与推理不一致与预言类别依赖。

**关键实验与核心代价：** 在 PartialSpoof 评估集 71,237 个话语上，伪造 Jaccard 错误率越低越好 ↓ 默认配置为 16.01 ± 0.95%（3 次运行均值 ± 标准差），低于此前最优 24.38%，相对降低 34.3%，类别数估计准确率越高越好 ↑ 为 88.44 ± 1.65%，与预言 K 差距仅 0.08 个百分点。同前端对照中，wav2vec 2.0 Large 下为 21.90 ± 0.56%，低于 3C 的 28.05%，XLS-R 下为 19.60 ± 1.60%，低于吸引子令牌的 24.38%，未知攻击组为 22.33 ± 1.77%，低于 3C 的 36.78%，相对改善 39.3%。主导收益来自放缩交叉熵与真实锚定，去除仿射升至 18.74%，去除锚定升至 18.50%，任务相关参数为 28.71M，总参数为 344.16M，单张 NVIDIA RTX 4090 GPU 训练约 6 小时，评估集推理不足 1 小时，仅用客观日志与检测指标验证。

**适用边界与深读导览：** 结论仅在 PartialSpoof 单说话人单语料训练下成立，K ≥ 4 训练样本骤减导致低估，非语音除拼接部外无目标，部署需语音活动检测，跨库迁移每话语仅含单一伪造方法，多方法归因与多说话人真实未验证。欲深究匹配与存在估计公式可查第 3.5 节至第 3.7 节，消融与计数混淆矩阵可查附录 C 至附录 D，迁移按拼接与生成器划分可查附录 E，限制与取证风险可查第 6 节与附录 G 至附录 H。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Bongsujung/E2E-SD> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://github.com/nryant/dscore> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/nii-yamagishilab/PartialSpoof> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/BUTSpeechFIT/EEND> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/BUTSpeechFIT/DiariZen> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/s3prl/s3prl> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 部分伪造音频需要回答何时伪造与哪种方法

伪造日记在一句可能掺假的话音中同时回答两个问题：哪些时间段被伪造，以及每个伪造段出自哪一种合成方法。它比话语级二分类检测更细，比只标真伪边界的定位更进一步，因为还要按生成方法分组。PartialSpoof 是目前唯一提供段级多类标注的公开基准，包含 25,380 个训练话语、24,844 个验证话语与 71,237 个评测话语。训练与验证只用攻击 A01 至 A06，评测使用 A07 至 A19，并按与训练攻击的关系分为已知、变化与未知 3 组。这种同时定位与归因的要求，使其既需要帧级时间精度，又需要对未见合成方法的开放集泛化能力。

类别数随话语变化，从仅含真品的 1 类到最多 11 类，其中拼接处 ConP 被单独标为一类，2,153 个评测话语不含真品语音。真品几乎每句都出现且语义稳定，而伪造方法多变且互不重叠，同一帧只属于一类。这种单标签互斥结构允许类间直接竞争，与说话人可能重叠的多标签情形不同。开集是另一难点，评测攻击在训练中完全未见，模型不能依赖固定输出层记忆攻击编号，必须从当前话语生成表征。真品固定为首枚原型的结构先验，正是利用这种真品与伪造的不对称分布，使计数与匹配更稳定。

#### 从模块组合到端到端集合预测

此前两类做法都是先定位再聚类的模块组合。3C 基准用两套 wav2vec2-Large 加 gMLP 模型分别学习日记嵌入与定位分支，再以基于标签的约束融合，并用凝聚层次聚类完成分组。Koo 等人把两枚可学习吸引子令牌与帧嵌入做交叉注意力，合并为单分支并以 P2SGrad 训练，相对误差最多降低 17.2%。两类做法在推理时都用真实伪造类别数驱动聚类，嵌入以帧分类损失训练却用聚类指标评价，且每句只用相同的真品与伪造两枚表征，没有为句内每种方法生成专属表征。

E2E-SD 把问题重写为可变基数的时间集合预测。特征编码器先以 WavLM-Large 提取 20 ms 分辨率帧表示，再经 5 层 gMLP 得到 512 维任务嵌入。编码器解码器吸引子模块以单层长短期记忆网络汇总打乱时序后的帧序列，为本句动态生成类别原型，第一枚原型固定对应真品，其余对应句内伪造方法。打乱时序避免模型利用位置捷径，迫使其从内容编码类别身份，原型因此随说话人与信道自适应。加权求和融合各层自监督表示，前端与后端以相同基础学习率联合微调。

帧与原型经长度归一化求余弦相似度，形成赋值矩阵 \(S_{t,k}\)，再经可学习仿射变换 \(\hat{S}_{t,k}=wS_{t,k}+b\) 放大区分度，初值取 10 与 -5。训练固定首枚原型对应真品，只在剩余伪造类上运行匈牙利匹配，把搜索空间从 \(K!\) 降至 \((K-1)!\)。匹配得到每帧目标后，以交叉熵同时奖励正确原型并抑制其余原型，推理则直接取相似度最大者，无需阈值与后处理。这种训练与推理一致的取最大规则，避免了训练用分类损失而评价用聚类的失配，也消除了对外部聚类与真实类别数的依赖。

#### 类别计数与评价如何落地

可变类别数是核心难点。系统既要估计本句有几类，又要给出每一帧的标签，且不能事先知道类别数。存在头对每枚原型输出概率 \(p_{k}\)，推理时按阈值 0.5 顺序截断，最大预算为 8，预算只限制推理不改变训练。训练目标为分配损失与存在损失之和，权重为 1.0，非语音除 ConP 外不参与训练。训练时为含 \(K\) 类的话语生成第 \(K+1\) 枚停止原型，其存在目标为 0，从而学会在正确位置截断。预算取训练与验证标签中最大共现类别数，若换用其他语料则按同样规则重新设定。

评价沿用 JIbona 与 JERspoof，前者只在 69,084 个含真品的话语上平均真品误差，后者把所有话语与方法的配对误差汇合。实现上以 dscore 在参考语音区按 0.1 ms 步长计分，非语音除 ConP 外不训练也不计分。默认配置在评测集上以估计类别数达到 JERspoof 16.01% 与计数准确率 88.4%，未知攻击组从 36.78% 降至 22.33%，训练约需单个 RTX 4090 上 6 小时，每个配置报告 3 次运行的均值与标准差。估计类别数与使用真实类别数的结果仅相差 0.08 个百分点，说明存在概率已能可靠承担计数职责。

为剥离前端影响，同一框架分别换用基线的前端复测。以 wav2vec2-Large 计，估计类别数下 JERspoof 为 21.90%，低于 3C 最优的 28.05%；以 XLS-R 计为 19.60%，低于吸引子令牌模型的 24.38%。3 套前端在未知攻击组均有明显下降，说明增益主要来自端到端联合优化与动态原型，而非单纯更换预训练模型。未知攻击的共享伪造表征分析进一步表明，模型学到跨攻击的共有痕迹，而非记忆特定算法的簇中心。

### 无聚类端到端框架把可变类别数转为集合预测

#### 与最近基线的实质增量

与 3C 及吸引子令牌基线相比，实质增量有三处。第一，删除凝聚层次聚类，用每句动态生成的吸引子代替固定两枚令牌，每个吸引子代表句内一类。第二，训练用匈牙利匹配的交叉熵直接优化推理时 argmax 所用的余弦矩阵，消除分类训练与聚类评价的不一致。第三，用吸引子存在概率估计类别数，不再输入真实类别数。主干为公平保留可比设计，默认用 WavLM-Large 加 5 层 gMLP，对照实验另换 wav2vec2-Large 与 XLS-R 300M。

框架分 3 段。特征编码器从原始波形抽取帧嵌入 E，帧率为 20 ms，维度为 512。编码器解码器吸引子头从帧嵌入生成类别吸引子 A 与存在概率 p，首个吸引子 a0 固定对应真品。分配模块计算帧与吸引子的余弦相似度矩阵 S，经可学习仿射放大后训练，以存在概率定类别数，以 argmax 定每一帧标签。训练目标为分配损失加存在损失，权重为 1.0，推理无需聚类、阈值后处理与 oracle 信息。

#### 一秒音频的张量流与架构导读

为看清数据走向，可沿图中从左至右的三栏追踪。左栏从波形经自监督模型与加权求和到序列后端，中栏为打乱时序的长短期记忆编码器与零输入解码器及存在概率，右栏为相似度矩阵与训练推理两条分支。注意黑色实线为前向，红色虚线只在训练出现，蓝色实线只在推理出现，绿色为真品，另两色为两种伪造方法，虚线框为停止吸引子。

[![原论文 Figure 1：Overview of the E2E-SD architecture. The feature encoder produces frame embeddings \\mathbfE.](https://arxiv.org/html/2611.37187v1/figure_detr_styl_v2.png)](https://arxiv.org/html/2611.37187v1/figure_detr_styl_v2.png)

*论文图 1：三段式端到端架构，左中右分别为编码器吸引子与分配，训练走匈牙利分支推理走计数与 argmax（原论文 Figure 1）。*

像素显示左栏标注 WavLM-Large 与 5 层 gMLP，中栏长短期记忆编码器输入 E 并经时间打乱，解码器以零向量逐步输出吸引子，示例存在概率为 0.99、0.97、0.94 与停止位 0.04，类别数取首个低于阈值的下标。右栏相似度写作余弦形式再经 wS 加 b 放大，上方波形色块与下方矩阵色块对应，训练经匈牙利匹配得分配损失，推理经 argmax 得帧标签，总损失为两项之和。该图把动态原型、计数估计与分配决策放在同一前向图中。

以 1 秒话音为例，20 ms 帧率对应 50 帧。加权后的自监督特征为 50 × 1,024，经后端变为帧嵌入 E，形状为 50 × 512。打乱顺序后送入编码器得到句向量，解码器最多生成 8 个吸引子，形状为 8 × 512，存在概率长度为 8。相似度矩阵为 50 × K，原始值在负 1 至 1 之间，经放大后做 softmax。若估计类别数为 4，则每帧在 4 个分数中取最大，输出 50 个标签。Kmax 取训练与验证标注中最大共现类别数 8，推理预算不影响训练。

### 帧嵌入与吸引子生成及缩放余弦分配

#### 帧嵌入与吸引子生成

编码器先以可学习权重融合自监督模型各层隐状态，默认 WavLM-Large 输出维度为 1,024，再经 5 层 gMLP 得到维度为 512 的帧嵌入。吸引子编码器为单层长短期记忆网络，输入是随机打乱顺序的帧嵌入，以消除位置依赖并迫使模型按内容聚类。编码器末态初始化解码器，解码器以零向量为输入逐个输出吸引子，推理时固定生成 Kmax 个，训练时按句内类别数加一位停止位。首个吸引子固定对应真品，利用真品几乎每句出现且语义稳定的非对称先验。

#### 缩放余弦与真品锚定

分配从帧与吸引子的亲和度量开始。目标是把同一空间中的帧向量与吸引子向量化为可比分数，符号中 \(e_t\) 为第 \(t\) 帧嵌入，\(a_k\) 为第 \(k\) 个吸引子，分子为内积，分母为二范数乘积，输出矩阵 \(S\) 的形状为 \(T\) × \(K\)，理论范围在负 1 至 1 之间。

\[S_{t,k}=\frac{\mathbf{e}_{t}^{\top}\mathbf{a}_{k}}{\|\mathbf{e}_{t}\|\cdot\|\mathbf{a}_{k}\|}\in[-1,1].\]

余弦只看方向夹角，不受能量尺度影响，适合作跨句动态原型的度量。取值为 1 时方向一致，为负 1 时方向相反，为 0 时正交。原始区间过窄，若直接做 softmax 会得到近乎均匀的分布，类间区分不足。下游先对该矩阵做仿射放大，再在行方向做 softmax 竞争，使每帧的梯度同时增强正确吸引子并抑制其余吸引子，推理时直接取行内最大。

放大量级由可学习仿射解决。目标是把负 1 至 1 的余弦扩展为适合 softmax 的对数几率，符号中 \(w\) 与 \(b\) 为标量，以 10 与负 5 初始化，并以 0.01 倍基础学习率更新。放大后的矩阵记为 \(S\) 上加帽，形状不变，仍为 \(T\) × \(K\)。

\[\hat{S}_{t,k}=wS_{t,k}+b,\]

仿射保持排序但拉开差距，\(w\) 控制斜率，\(b\) 控制整体偏置。\(w\) 过小则分布仍平坦，\(w\) 过大则分布过尖并放大噪声，学习到的中间值使验证分配损失从 0.31 降至 0.04。下游以匈牙利匹配定每帧目标，以交叉熵在 \(K\) 个分数上竞争，\(a0\) 固定为真品使搜索从 \(K\) 的阶乘降为 \(K\) 减 1 的阶乘，无真品话语则全匹配。

### 存在概率估计类别数与联合损失驱动推理

#### 联合损失与存在估计

存在头以线性层加 S 形函数为每个吸引子输出存在概率，目标前 \(K\) 位为 1，停止位为 0，损失为无加权二元交叉熵。训练时小批量按最长句补零，填充帧无目标，非语音除 ConP 外不计入损失，ConP 作为单独类别保留拼接伪影。总目标为分配损失加 1.0 倍存在损失，优化器为 Adam，基础学习率为 0.00001，含自监督前端，\(w\) 与 \(b\) 以 0.01 倍更新，每 10 轮减半，梯度范数裁剪为 3.0，有效批量为 8，全长无裁剪无增强，早停看验证总损失。

分配损失在匹配后的目标上做 softmax 交叉熵。目标是让推理所用的同一组分数直接可优化，符号中 \(V\) 为有目标帧集合，\(c_t\) 为帧真值类别，\(pi\) 星为匈牙利最优置换，\(S\) 上加帽为放大后分数，分母对 \(K\) 个吸引子求和。

\[\mathcal{L}_{\text{assign}}=-\frac{1}{|\mathcal{V}|}\sum_{t\in\mathcal{V}}\log\frac{\exp(\hat{S}_{t,\,\pi^{*}(c_{t})})}{\sum_{k=0}^{K-1}\exp(\hat{S}_{t,k})},\]

softmax 使 \(K\) 个吸引子相互竞争，一帧向正确原型靠近必然远离其余原型，这与逐原型独立回归不同。正确分数远大于其余时损失趋近于 0，均匀时损失大，梯度同时推高正确项并压低混淆项。下游梯度回传至帧嵌入与吸引子生成器，迫使真品区与各伪造方法区在角度上分开，这也是未知攻击仍能泛化的表征基础。消融中该损失比原始余弦交叉熵低 2.73 个百分点，比 P2SGrad 低约 5 个百分点。

#### 推理时的计数与标签规则

推理计数只看存在概率序列。目标是从 \(p\) 中估计本句类别数 \(K\) 上加帽，符号中 \(theta\) 为阈值 0.5，\(Kmax\) 为预算 8，取首个低于阈值的下标，若全高于阈值则取 \(Kmax\)。帧标签为前 \(K\) 上加帽个放大分数的 argmax，帧与话语检测分数另以 \(a0\) 相似度及其最小值给出。

\[\hat{K}=\min\{k:p_{k}<\theta\},\quad\theta=0.5,\]

阈值法直观且稳定，概率高于 0.5 视为存在，低于则停止。阈值在 0.3 至 0.7 间 JERspoof 仅变 0.04 个百分点，\(Kmax\) 在 6、7、8、11 间结果在 0.001 个百分点内一致，实际估计从未达到 8，说明计数不是调参所得。下游以估计数截断吸引子再做 argmax，无需聚类与 oracle 类别数。单次 RTX 4090 训练约 6 小时，71,237 个评测话语推理不足 1 小时，每配置报告 3 次均值与标准差。

### 在部分伪造基准上估计类别数仍大幅降低伪造误差

#### 主表与公平性前提

评测用官方划分训练、验证与评测，帧率为 20 ms，非语音不计分，基线数值直接取自原论文未重训。3C 与吸引子令牌模型在推理时输入真实类别数，E2E-SD 始终用估计类别数。JIbona 口径有差异，本文只在 69,084 个含真品的话语上平均，基线在全部文件上平均，若把 2,153 个无真品话语按 0 或 1 计入，本文结果为 7.53 或 10.56，仍低于基线最低的 15.15。JERspoof 按话语与方法配对汇合，dscore 步长为 0.1 ms，默认 10 ms 步长会漏掉短于 10 ms 的类。

下表精选主结果的代表行，保留 wav2vec2-Large 与 XLS-R 同前端对照及默认 WavLM-Large 行，列保留真品误差、总伪造误差、未知组误差与计数准确率。未知组是检验开集泛化的关键，计数准确率是无 oracle 的前提，精简未列出的分组与基线行见原文完整 Table 2（本精简表未列出）。

| Method | SSL | JIbona↓ | JERspoof↓ | JERspoof by attack group ↓ Unknown | K-acc. ↑ |
| --- | --- | --- | --- | --- | --- |
| Mul-CM / – | w2v2-L | 19.66 | 28.05 | 36.78 | – |
| 3C∗ + Attractor | XLS-R | 15.58 | 24.38 | n/r | – |
| E2E-SD | w2v2-L | 11.56 ± 0.39 | 21.90 ± 0.56 | 30.25 ± 0.47 | 84.53 ± 1.20 |
| E2E-SD | XLS-R | 10.77 ± 1.74 | 19.60 ± 1.60 | 28.69 ± 2.75 | 82.27 ± 2.44 |
| E2E-SD | WavLM-L | 7.77 ± 0.68 | 16.01 ± 0.95 | 22.33 ± 1.77 | 88.44 ± 1.65 |

默认配置在展示的真品误差与总伪造误差两列中为最低，真品误差为 7.77 ± 0.68%，总伪造误差为 16.01 ± 0.95%，比此前最优的 24.38% 低 8.37 个百分点，相对降低 34.3%。同前端对照同样成立，wav2vec2-Large 从 28.05% 降至 21.90%，低 6.15 个百分点，XLS-R 从 24.38% 降至 19.60%，低 4.78 个百分点。未知组从 36.78% 降至 22.33%，相对降低 39.3%，且三前端一致。计数准确率为 88.44 ± 1.65%，估计与 oracle 仅差 0.08 个百分点。

#### 类别数估计的可靠性

为理解计数误差的来源，可看类别数混淆矩阵与训练量分布。左图行为真实类别数，列为估计类别数，行内归一化为百分比，颜色越深占比越高。右图柱为每种 K 的准确率，折线为该 K 的训练话语数，纵轴为对数。重点看 K 为 1 至 3 的高占比区与 K 大于等于 4 的稀少区，判断低估是否与样本稀少对应。

[![原论文 Figure 2：K estimation (eval set, estimated K, gMLP + scaled CE, WavLM; one run).](https://arxiv.org/html/2611.37187v1/fig_k_estimation.png)](https://arxiv.org/html/2611.37187v1/fig_k_estimation.png)

*论文图 2：类别数估计混淆矩阵与准确率随训练量变化，稀少大类别准确率明显下降（原论文 Figure 2）。*

像素显示 K 为 1、2、3 时准确率分别为 99%、93% 与 91%，覆盖 97% 的话语。K 为 4 时降至 54%，K 为 5 时仅 17%，K 大于等于 9 的 17 个话语系统性低估。训练量从 K 为 3 的 15,255 个骤降至 K 为 4 的 596 个，相差 25 倍，准确率随之下降。K 为 4 以上多为少估一至两类，最少表征的伪造方法最易被真品簇吸收，而非与相似方法合并，失败以漏检为主。

结果成立依赖三点。第一，无人工听测，全部为 JER 与等错误率等客观指标，未验证人耳感知的对应关系，也未用神经代理分数。第二，运行间标准差为 0.3 至 2.4 个百分点，2 个百分点内的配置差异难以分辨。第三，转移集每句至多一种伪造方法，句内多方法归因在 PartialSpoof 之外未被测试。尽管如此，同前端对照与未知组一致增益表明提升主要来自端到端框架，而非前端更换。

### 损失缩放与真品锚定带来可度量改进

#### 分配损失需要类间竞争

分配损失消融固定前端与后端，只换相似度上的目标函数。比较原始余弦交叉熵、对比损失、P2SGrad 与本文缩放交叉熵 4 种。下表保留真品误差、总误差、未知组误差与计数准确率，检验竞争机制是否必要，精简未列出的已知与变化组见原文完整 Table 10（本精简表未列出）。

| Loss | JIbona↓ | JERspoof↓ | Unknown ↓ | K-acc. ↑ |
| --- | --- | --- | --- | --- |
| CE on cosine | 9.30 ± 0.74 | 18.74 ± 1.14 | 26.36 ± 1.90 | 86.83 ± 1.57 |
| Contrastive (GE2E-style) [29] | 10.54 ± 0.29 | 21.01 ± 0.99 | 28.60 ± 1.10 | 84.22 ± 0.80 |
| P2SGrad [25] | 10.00 ± 1.45 | 21.80 ± 1.83 | 28.74 ± 3.10 | 86.99 ± 1.76 |
| Scaled CE (wS+b, ours) | 7.77 ± 0.68 | 16.01 ± 0.95 | 22.33 ± 1.77 | 88.44 ± 1.65 |

缩放交叉熵在展示的每列均为最优，总误差为 16.01 ± 0.95%，比原始余弦的 18.74 ± 1.14% 低 2.73 个百分点。对比损失与 P2SGrad 分别为 21.01 ± 0.99% 与 21.80 ± 1.83%，高 5.0 至 5.8 个百分点。后两者逐原型独立比较目标，不用 softmax 的类间竞争。冻结 WavLM-Large 会使总误差升 9.0 个百分点，已知组误差增至 3 倍，但计数仍为 88.15%，说明前端必须微调，而计数不依赖微调。gMLP 与 Transformer 相当，分别为 16.01% 与 17.41%，Conformer 为 18.06%，但三者参数量不等，不能分离结构与容量。

#### 真品锚定稳定分配

真品锚定消融比较自由匹配与固定 a0 为真品两种匈牙利策略。自由匹配在全部 K 个吸引子上搜索，固定锚定只匹配 K 减 1 个伪造类。下表保留真品误差、总误差、未知组误差、计数准确率与以 a0 分数计的段等错误率，检验结构先验是否稳定分配，精简未列出的附带列见原文完整 Table 15（本精简表未列出）。

| Matching | JIbona↓ | JERspoof↓ | Unknown ↓ | K-acc. ↑ | seg-EER ↓ |
| --- | --- | --- | --- | --- | --- |
| free (K!) | 10.41 ± 1.23 | 18.50 ± 1.41 | 26.51 ± 2.44 | 85.75 ± 2.05 | 37.19 ± 16.57 |
| fixed 𝐚0 (default) | 7.77 ± 0.68 | 16.01 ± 0.95 | 22.33 ± 1.77 | 88.44 ± 1.65 | 16.02 ± 1.00 |
| Δ (fixed − free) | −2.65 | −2.48 | −4.18 | +2.69 | −21.17 |

固定锚定使总误差从 18.50 ± 1.41% 降至 16.01 ± 0.95%，低 2.48 个百分点，未知组降低 4.18 个百分点，真品误差降低 2.65 个百分点。a0 为真品的话语占比从 83.93 ± 13.48% 升至 99.47 ± 0.10%，段等错误率从 37.19 ± 16.57% 降至 16.02 ± 1.00%。无锚定时 a0 分数不可靠，有锚定时同一分数无需定位训练即可用于检测。存在阈值在 0.3 至 0.7 间总误差仅变 0.04 个百分点，打乱时序关闭则总误差升 2.49 个百分点。

### 单语料与单说话人等边界决定工程选型

#### 拼接段标注的检测与计数权衡

ConP 把拼接处的非语音区单独设类，保留拼接伪影供检测，但在无该标注的语料上会系统性多计一类。下表比较训练有无 ConP 时域内与 LlamaPartialSpoof 转移的效果，LlamaPS 部分伪造均为 2 类，检测用全部 76,228 个话语，列覆盖域内误差与转移误差计数与检测。

| Training labels | PartialSpoof (in domain) JERspoof↓ | PartialSpoof (in domain) utt-EER ↓ | LlamaPS (transfer) JERspoof↓ | LlamaPS (transfer) K-acc. ↑ | LlamaPS (transfer) utt-EER ↓ | LlamaPS (transfer) seg-EER ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| without ConP | 18.38 ± 2.42 | 21.31 ± 7.96 | 30.34 ± 0.83 | 91.77 ± 2.21 | 25.10 ± 10.19 | 44.84 ± 5.61 |
| with ConP (default) | 16.01 ± 0.95 | 1.31 ± 0.15 | 35.02 ± 2.10 | 3.15 ± 1.55 | 19.71 ± 1.30 | 41.93 ± 2.60 |
| Δ (with − without) | −2.37 | −20.00 | +4.68 | −88.61 | −5.39 | −2.92 |

有 ConP 时域内总误差低 2.37 个百分点，话语等错误率从 21.31 ± 7.96% 降至 1.31 ± 0.15%，但转移计数准确率从 91.77 ± 2.21% 跌至 3.15 ± 1.55%，转移 JERspoof 从 30.34 ± 0.83% 升至 35.02 ± 2.10%。无 ConP 时转移计数正确而检测变差，话语等错误率升至 25.10%。ConP 是利用静音区伪影检测拼接与在新语料上正确计数之间的权衡，部署需按任务取舍。

#### 未验证条件与工程选型

边界有五点。第一，只在 PartialSpoof 训练，Kmax 依该语料最大共现数定为 8，换语料须重定。转移集每句至多一种伪造方法，句内多方法归因在域外未测。第二，同前端对照只部分排除前端混淆，未用 WavLM-Large 重训基线。第三，每句单说话人，多真品说话人的伪造说话人日记未测，未来需每说话人一枚真品吸引子。第四，非语音除 ConP 外无目标，部署需语音活动检测。第五，三次运行标准差可达 2.4 个百分点，小差异未分辨。

复现方面，作者资源当前可用，代码以 MIT 许可公开并链接训练默认模型，说明覆盖安装、推理与微调，第三方评分与数据配方仅证明原文提及链接。附录给出全部配置、算法、参数量、协议、消融与失效案例，任务专用部分为 28.71 M，占 344.16 M 的 8.3%。工程上若重检测则保留 ConP，若重跨语料计数则去掉 ConP 并配语音活动检测。输出不是法庭证据，漏检多于错归，误报可伤害真品说话人，须作调查辅助而非唯一依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：帧分辨率为 20 ms，每秒 50 帧，帧嵌入维度为 512，自监督维度为 1,024，吸引子维度为 512，最大类别预算为 8，存在阈值为 0.5，采样率数值原文未披露，延迟与 RTF 原文未披露
- **训练与评测数据**：训练仅用 PartialSpoof 训练集 25,380 个话语，验证 24,844 个，评测 71,237 个，训练与验证攻击为 A01 至 A06，评测为 A07 至 A19，分为已知变化未知三组，无其他语料与增强，非语音除拼接处外无目标
- **算力与训练耗时**：单张 NVIDIA RTX 4090 24 GB，单次训练约 6 小时，60 次训练约 340 个 GPU 小时，转移与检测推理约 100 个 GPU 小时，71,237 个评测话语推理不足 1 小时
- **核心超参数与配置**：Adam 参数为 0.9 与 0.999，权重衰减为 0.000001，基础学习率为 0.00001 含自监督前端，缩放参数以 10 与负 5 初始化并以 0.01 倍更新，每 10 轮减半，有效批量为 8，全长输入，梯度裁剪范数为 3.0，耐心为 5，最多 100 轮，后端 5 层维度 512，长短期记忆单层维度 512，损失权重为 1.0
- **推理速度与部署开销**：任务专用参数为 28.71 M，总参数为 344.16 M，占比为 8.3%，单卡推理 71,237 个话语不足 1 小时，原文未披露 RTF 与显存峰值
- **开源产物与协议状态**：作者资源当前可用，代码以 MIT 许可公开并链接训练默认模型，说明覆盖安装推理与微调，第三方评分与数据配方仅证明原文提及链接
- **附录与补充材料要点**：附录给出全部配置算法参数量协议消融与失效案例，含层权重阈值预算存在训练打乱非语音等补充实验，许可表列出数据模型与代码来源，并提示误报风险与取证局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37187v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在71237话语评估集上伪造JER降至16.01%较最优基线相对降低34.3%且未知组改善39.3%。

- 核心优势：以随话语生成的编解码器吸引子加匈牙利匹配与存在概率计数消除聚类与预言类别数依赖。

- 核心优势：同前端对照与放缩交叉熵及真实锚定直接消融齐备且三运行均值标准差可核对。

- 主要短板：仅单语料训练且K≥4样本稀少致大K准确率骤降，拼接部致域外系统性多计一类。

- 主要短板：基线未重训且后端消融容量未对齐，三运行标准差达0.95致约2个百分点内差异不可分辨。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
