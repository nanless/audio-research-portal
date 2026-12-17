---
title: "When HardNegatives Give Away the Answer in Cross-Modal Retrieval"
date: 2026-12-16
draft: false
tags: [统一多模态检索, 基准设计, 语音, 模型评估]
categories: [论文速递]
description: "目标锚定的难负采样让仅看候选集即可猜中答案，固定画廊下均匀轮换消除该优势而覆盖最小最大在保留难度的同时降低估计误差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.23813"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "难负样本为何让候选集泄露答案"
paper_digest_original_title: "When HardNegatives Give Away the Answer in Cross-Modal Retrieval"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.23813v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.23813v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.23813v1.pdf"
paper_digest_version_manifest_sha256: "dde3b6e7e3ace78dbdc1ad434e15bd33450424bde84b356c7d204f0c02171480"
paper_digest_primary_task: "统一多模态检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "目标锚定的难负采样让仅看候选集即可猜中答案，固定画廊下均匀轮换消除该优势而覆盖最小最大在保留难度的同时降低估计误差。"
paper_digest_reader_sections: [{"heading":"难负样本为何让候选集本身泄露答案","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"锚定采样、均匀轮换与覆盖最小最大的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"中心性融合、目标频率与几何难度的约束设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"脑电与公开基准中的中心性增益与轮换反转","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"重排序器退化、模型排序与跨模态估计误差","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界条件、部署代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Disaster and Emergency Medicine, Tianjin University, Tianjin, China"],"name":"Menghao Fang"}]
paper_digest_abstract_sha256: "fcc212c4077803960770fb51e1cf278b82b686c1f8d26847a8b49f3200a0575b"
paper_digest_sidecars: {"citation.bib":{"sha256":"314d28f574ee5140a741e083a0b04b2e3318bbb5b9030dbefc73268e5c9b6ed7","url":"/audio-research-portal/client/papers/2026-12-16/2612-23813/citation.bib"},"citation.json":{"sha256":"a8f52b99b87a0679291ad833d0e19e6e8c253b68a4105048b901b20a78b34eed","url":"/audio-research-portal/client/papers/2026-12-16/2612-23813/citation.json"},"citation.ris":{"sha256":"f025a19d49d29ca2fc221a0ae869695d6536e9ca05cb5cefa8f24e7a38f54f43","url":"/audio-research-portal/client/papers/2026-12-16/2612-23813/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cf755c87a0795aae9c6f0cfaae6d79a21abbc76cf1aa09c7e4da871871844234","url":"/audio-research-portal/client/papers/2026-12-16/2612-23813/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7ed91bb7bf96628a6fe9483f550d48e03b12b4a5e2f794ebe448937f883f1d32"
paper_digest_api_reader_plan_sha256: "0af110d224fbf41c7d961802e897bca4c5dce9d8b1aad99d16d8a8f633adb9d1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f4a7e9df604caa73b3c03b20610f15ad3cf5ae2c217541bc2bcfe3b04557590f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "44af67045920a21affa9d46b87e88dfcc426e6609708e8e43983dc358872f3ce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0f52e5f6f113c5397bc8ccd7549c25b4d8f8c73ad268a5eeb60e6283378bebdc"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f59cadab9325213704e36eed70c3b6f8649843efe389ce25437e424deb0ba467"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 难负样本为何让候选集泄露答案

> 英文题目：*[When HardNegatives Give Away the Answer in Cross-Modal Retrieval](https://arxiv.org/abs/2612.23813v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.2/10 | 技术严谨 7.6/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Menghao Fang：School of Disaster and Emergency Medicine, Tianjin University, Tianjin, China

## 📌 核心摘要

**问题与瓶颈：** 跨模态检索要求模型依据查询从 K 张候选中选出目标，查询可以是脑电记录、文本标题或语音描述，命中置顶记为 Top-1 命中，Top-1 准确率越高越好 ↑，分母为试验次数。为制造难度，主流做法是按目标锚定其视觉近邻作干扰项，例如为每张检验图像找 9 个最近邻组成 10 选 1，候选集 gallery 指一次试验呈现的图像、顺序与可见元数据。这种按目标条件采样使锚定目标常处在相似度中心，即使移除查询，仅选与其他候选平均余弦相似度最高者也能命中，这种仅看候选就能猜中目标的优势称为 gallery 泄露（gallery leakage），指最优仅候选预测超过随机猜测的部分。若把高分误读为查询理解，会高估脑解码或图文匹配能力，且同候选下改变目标频率即可改变固定规则的得分。

**核心思路与方法架构：** 与锚定难例基线的实质增量是保持候选、顺序与 gallery 权重不变，把同一 gallery 内每张图像轮流作为目标并配其真实查询，这种固定 gallery 反事实审计隔离了候选线索，零泄露充要条件为每个正概率 gallery 内条件目标分布为均匀分布。推理时原始查询图像分来自冻结的 NEAR 加 DreamSim 匹配分，中心度是另一路视觉相似度，两路在 gallery 内分别标准化后以固定 1:1 权重相加构成融合分，训练时 withheld 检验 gallery，gallery 关系只在推理融合或重排器中引入。为在消除泄露后保留难负例，Coverage-maximin 先以概率抽取 K 元 gallery 再在内均匀轮换目标，约束含边际均匀与对指定邻居的暴露下限，冻结候选后才接入真实查询评分。

**关键实验与核心代价：** 重建的 EVD-Bench Hard-10 上，平均中心度达到 85.00%，高于 10.00% 的随机猜测，而知晓生成规则的最优仅候选预测达到 100.00%，旋转为 Balanced-10 后 gallery-only 回到 10.00%。同一 gallery 下 4 路 THINGS-EEG2 加入中心度使 Target-Hard 提高 +24.35 pp，区间为 [+23.83, +24.85]，而 Balanced-Hard 下降 -13.56 pp，区间为 [-14.63, -12.54]，方向相反构成评分规则逆转。在 7 个 1,000 图池的文本与语音转移中，ETG 优先的 Coverage-maximin 在匹配候选相似度 S 与相同查询和打分预算下覆盖 100% 指定难负例，估计完整协议 Top-1 的均方根误差 RMSE 越低越好 ↓ 相对多空间 Symmetric-Hard 降低 0.428–0.672 pp。代价方面，4 路 COCO 重放 2,048 个候选分时原设计用 2.37 ms，新设计用 6.40 ms，不含图像与查询编码，60 秒构建限制下 14 组中有 13 组 ETG 低于两个存档对照值，含最终验证的最长运行为 60.79 seconds。

**适用边界与深读导览：** 上述零泄露结论仅在每个可观测 gallery 内目标均匀且 gallery 划分、顺序与权重固定时成立，若标签、顺序或可见元数据可区分记录则须对每个可观测 gallery 分别平衡，否则中心度与校准增益仍可残留。四路 THINGS-EEG2 上 0.82 pp 校准增益在查询独立时依然存在即为退化实例，8 路部分池超时回退到均匀采样时两设计重合且不再保证难负例覆盖。证据限于共享 200 图池、480 图 held-out 池与 1,000 图池及三个脑电队列与图文语音基准，未覆盖开放词汇大规模全库检索、流式部署与跨设备泛化，固定池经多次开发迭代且成对区间为参与者层面描述性区间，未校正多重比较。后续可围绕轮换如何改变边际目标频率、查询依赖增益如何剥离独立查询增益，以及覆盖率与估计误差之间的权衡来核查长文中的对照与消融证据。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 难负样本为何让候选集本身泄露答案

跨模态检索要求模型依据一条查询从 \(K\) 个候选中挑出正确图像，查询可以是文本标题、语音描述或观看照片时记录的脑电信号。困难评测刻意让候选项彼此相似，以检验模型能否分辨细微视觉差异。这一解读成立的前提是答案不能仅从候选集本身猜中，否则高准确率可能反映候选构造规律而非查询理解。

目标锚定采样是泄露的来源之一。给定目标图像 \(i\) 为锚点，取其在某一视觉空间余弦相似度下最接近的 \(K-1\) 张图像作干扰项，画廊权重 \(w_{g}\) 记录该组合出现频率，条件目标概率 \(a_{g}(i)\) 记录在该画廊下每张候选为答案的概率。某张图像与其他 \(K-1\) 张的平均相似度称为画廊中心性，挑选中心性最高者是在不知查询时可直接执行的规则。红苹果示例中，绿色苹果与红色番茄各自与目标相似但彼此差异大，中心性最高者往往仍是作为锚点的红苹果。

画廊泄露被定义为最优仅画廊预测超过随机猜测的部分。记 \(A_{gal}\) 为已知采样规则但不见查询时的最优 Top-1，\(L\) 为其超过 \(1/K\) 的增益，\(V\) 为条件目标分布与画廊内均匀分布间总变差的期望。原文证明 \(L=0\) 当且仅当每个正概率画廊内 \(a_{g}=u_{g}\)，且 \(V/(K-1) \leq L \leq V\)。该结论区分了全池边际均匀与画廊内均匀，即使每张图像总体作答次数相等，单个画廊内的不均匀仍可被利用。

固定画廊反事实审计将候选、顺序与画廊权重全部固定，仅把每张候选依次轮换为目标并配上其真实查询。轮换使每张图像在该画廊内作答概率均为 \(1/K\)，从而满足零泄露条件。若某种融合规则的优势在轮换后消失或反转，则该优势依赖目标分配而非查询与图像的真实匹配。训练时间难负决定对比损失强调何种区分，测试时间难负决定模型必须排除哪些候选，两者方向不同，不可混为一谈。

### 锚定采样、均匀轮换与覆盖最小最大的完整流程

评测包含 5 种画廊构造。Target-Hard 为锚定协议，每张图像等可能作目标，其 \(K-1\) 个最近邻作干扰项。Balanced-Hard 保留完全相同的图像、顺序与权重，仅在画廊内均匀轮换目标并配上各自真实查询。Random 为无放回均匀采样并冻结每目标 16 个画廊，Uniform \(N\) 路解析平均所有均匀组合，Symmetric-Hard 在条件平衡与边际均匀下最大化平均画廊内相似度。

端到端数据流按查询模态分别编码后复用冻结分数。脑电分支对每位被试的单试次记录取 17 个后部通道、100 Hz 输入，THINGS-EEG2 每位被试作 24 次单试次抽取，Alljoined 每图 4 条脑电，ORHA 按轮次划分拟合、验证与测试。文本分支用冻结的 CLIP ViT-B／32、CLIP ViT-B／16、SigLIP Base／16 与 MobileCLIP2-S0 编码标题，语音分支或经 Whisper tiny.en 转写后走文本模型，或用 Wav2CLIP 直接映射波形到 CLIP 图像空间。每个查询编码一次，同一目标的分数在所有含该目标的正权重画廊间复用。

训练与参数冻结边界明确。基模型训练时 withheld 测试画廊，选定检查点后对每个查询与图像对独立打分并冻结分数矩阵，中心性干预与重排序器显式使用画廊内关系。重排序器在互不重叠的图像上拟合，校准强度在验证图上按协议分别选择，ORHA 按折独立选择。八个冻结脑电模型含 NeuroBridge、AlignVis、ViEEG、UBP、AVDE 检索分支及适配的 EEGNet、ShallowConvNet、DeepConvNet，评分规则切换时模型权重保持冻结。

推理与部署按画廊内标准化后等权融合执行。同一画廊内原始查询分数与平均中心性分别标准化，再以 1：1 固定权重相加得到融合分并取首位。有限预算评测固定查询数与候选分数，例如每查询 16 个画廊对应 4 路 2,048 与 8 路 4,096 个候选分数。原文披露 4 路 COCO 重放耗时由 2.37 ms 增至 6.40 ms，8 路由 3.65 ms 增至 8.23 ms，编码开销另计，未披露帧率、码率与显存占用则如实记为缺失。

### 中心性融合、目标频率与几何难度的约束设计

画廊中心性取余弦相似度矩阵的非对角行均。以航空母舰为锚点的四图画廊为例，邮轮与其他三者的相似度为 0.432、0.640 与 0.257，均值约为 0.443，高于航母的 0.425、渡轮的 0.435 与潜艇的 0.286，因此中心性规则恒选邮轮，在锚定试次 miss 而仅在邮轮作目标的轮换试次命中。该例子说明最中心者不必是锚点，但锚定协议下两者重合概率偏高。

均匀轮换与频率约束共同保证零泄露。先以概率 \(p_{g}\) 抽取 \(K\) 元画廊，再令每位成员以 \(1/K\) 作目标，第二步直接满足命题中的均匀条件。第一步要求每图出现概率为 \(K/N\)，其中 \(N\) 为池大小，由此边际目标概率为 \(1/N\)。给定目标 \(i\)，异图 \(j\) 作干扰项的邻居暴露率记为 \(x_{ij}\)，对每个指定难对要求 \(x_{ij} \geq (K-1)/(N-1)\)，右端恰为均匀 \(N\) 路下任一异图的干扰概率。

几何难度只依赖视觉特征而不依赖查询质量。对目标 \(i\) 在空间 \(s\) 的期望暴露相似度分位记为 \(h^{s}_{i}\)，候选相似度 \(S\) 取各空间画廊内均值的最小值，难度差异 \(D\) 取各空间极差的最大值，最易十分位差距 \(E\) 取均值与最易 10% 均值之差的最大值。8 路求解最小化相对阈值 \(S^{\star}\)、\(D^{\star}\)、\(E^{\star}\) 的最大短缺 \(\rho\)，\(\rho=0\) 即证书式可行。4 路共享池同时满足三阈值，ORHA 4 路即使枚举全部 1,820 个四元集仍有约 0.0097 的最小最大短缺。

从特征到冻结画廊分为显式集加解析均匀分量的混合支撑。求解器在显式集上优化目标并用均匀分量补足频率，验证概率、频率与覆盖残差后冻结候选标识、目标权重与哈希，查询分数此后才进入评分。二次暴露平滑在最优容差内最小化 \(x_{ij}\) 与均匀水平的平方偏差，变量数为显式集数加 1，辅助变量为 \(O(FN)\) 量级，每显式画廊仅涉 \(O(K^{2})\) 对，可稀疏存储。

### 脑电与公开基准中的中心性增益与轮换反转

评测公平性先看划分、方向与统计口径。脑电主实验为单试次 4 路与 8 路检索，THINGS-EEG2 与 Alljoined 共享 200 张官方测试图但脑电记录独立，ORHA 为 4 个互不重叠的 16 图折。结果在被试内跨随机种子与折平均后固定画廊，以被试为单位作 12,000 次配对自助，区间反映给定刺激池下的被试间变差，模型两两区间为描述性且未校正多重比较。Top-1 方向均为越高越好，增益以百分点报告，机会水平 4 路为 25.00%，8 路为 12.50%，10 路为 10.00%。画廊泄露定义为仅看画廊的最优预测准确率超出机会水平的部分，中心性取候选与同画廊其余图像的平均余弦相似度，轮换则固定候选、顺序与权重并为每位候选配上各自真实查询。同一冻结分数在协议间复用，检查点选择在互不重叠图像上完成。

| Pool | DreamSim | DINO-base | CLIP |
| --- | --- | --- | --- |
| Shared 200 images | 57.00 →12.50 | 55.00 →12.50 | 32.50 →12.50 |
| ORHA, four folds | 25.00 →12.50 | 32.81 →12.50 | 26.56 →12.50 |

上表列出 8 路下仅用平均中心性选答案的结果。共享 200 图池上，DreamSim 从锚定时的 57.00% 回落至轮换后的 12.50%，DINO-base 从 55.00% 回落至 12.50%，CLIP 从 32.50% 回落至 12.50%。ORHA 四折上对应变化为 25.00% 到 12.50%、32.81% 到 12.50% 与 26.56% 到 12.50%。锚定下三空间均高于机会水平，轮换后均精确回到机会水平，可见可猜性来自目标在特定画廊中出现概率不均，而非候选外观本身难以区分。共享池落差大于 ORHA，说明锚定强度随图像池与视觉空间而变化。合并相同画廊后的贝叶斯上限更高，说明中心性只利用了部分规则信息。

从机制上看，画廊权重描述某组候选出现的频繁程度，条件概率描述给定画廊下每位候选为答案的概率。当且仅当每个正概率画廊内条件概率均为均匀分布时，仅看画廊的优势为零。锚定采样让锚点图像更易成为答案，中心性恰好指向与余下候选平均最相似者，因而命中锚点。轮换让同一画廊内每位候选以同等概率担任目标并配上各自真实脑电查询，条件概率恢复均匀，中心性仍指向同一位候选但仅在该候选为目标时得分，期望准确率回到机会水平。即使中心性恰为机会水平，其他仅画廊规则仍可能利用剩余信息，故机会水平只是必要诊断。

公开基准审计需区分重建规则与官方候选集两种情形。EVD-Bench 按预印本附录 E.4 重建 Hard-10，对每张官方测试图取 DINOv2 ViT-B／14 下 9 个最近邻并按图像标识排序，200 个锚点生成互不相同的画廊，已知规则的观察者可达 100.00% 贝叶斯上限。GeneCIS 则保留官方候选集并去除答案位置线索，属性任务用 VAW 裁剪，物体任务用 COCO，区间来自重采样 218 张参考图像。两种审计都移除查询，只看画廊能否预测答案，从而检验高准确率是否依赖正确配对的查询。该对照只移除查询而保留候选与顺序，避免把候选外观难度与目标分布不均混为一谈。

| Benchmark | Model | Chance | Gallery-only | Bayes | Raw | +Prior | Δ (95% CI) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVD-Bench Hard-10 | NICE-BASE | 10.00 | 85.00 | 100.00 | 13.77 | 70.34 | +56.57 [56.37, 56.87] |
| EVD-Bench Balanced-10 | NICE-BASE | 10.00 | 10.00 | 10.00 | 20.71 | 13.46 | −7.25 [−8.10, −6.36] |
| GeneCIS Focus Object | Combiner | 6.67 | 9.64 | N/A | 14.95 | 16.63 | +1.68 [−1.24, 4.44] |
| GeneCIS Change Object | Combiner | 6.67 | 10.82 | N/A | 16.79 | 18.01 | +1.22 [−1.17, 3.66] |

上表给出画廊泄露的完整数字。EVD-Bench Hard-10 上 NICE-BASE 的机会水平为 10.00%，画廊中心性达 85.00%，已知生成规则的贝叶斯上限为 100.00%，原始 Top-1 为 13.77%，加入等权中心性后达 70.34%，增益为 +56.57 个百分点，配对 95% 区间为 [+56.37，+56.87]。固定画廊 Balanced-10 上画廊中心性与贝叶斯均为 10.00%，原始为 20.71%，融合后为 13.46%，变化为 −7.25 个百分点，区间为 [−8.10，−6.36]。同一组候选下中心性由增益转为损失，表明增益依赖锚定时的目标分布。两协议共用同一组候选、顺序与权重，差异只能来自目标分配与查询配对。

GeneCIS 聚焦物体由 14.95% 变为 16.63%，增益 +1.68 个百分点，区间 [−1.24，4.44] 跨过零，变换物体由 16.79% 变为 18.01%，增益 +1.22 个百分点，区间 [−1.17，3.66] 同样跨过零。画廊中心性本身分别达 9.64% 与 10.82%，高于 6.67% 的机会水平。例外是中心性在聚焦属性上低于机会水平，变换属性上与机会差异区间包含零，说明官方生成概率未知时只能报告可直接测得的中心性准确率。该结果与重建基准形成对照，重建情形已知生成规则而官方情形只能报告可测部分。

融合执行过程固定查询与画廊后只切换中心性一项。在每个画廊内分别标准化原始脑电匹配分数与中心性，再以 1 比 1 等权相加，两种规则共用同一冻结模型分数。打乱脑电或更换视觉空间的对照保持候选、顺序与权重不变，用于分离随机采样、有限画廊数与候选相似度的影响，其中对称硬采样在条件目标均衡与边际均匀约束下最大化画廊内平均相似度。该做法使原始分与中心性量纲一致，权重固定避免事后调参夸大任一规则。

#### 脑电候选集的中心性优势与贝叶斯上限

下段导读聚焦仅画廊预测随视觉空间与候选数的变化，比较中心性可达部分与已知规则上限的差距，并观察轮换后是否回到机会水平，横轴为共享池与 ORHA，纵轴为 Top-1（%），图例区分锚定方块与轮换空心圆。锚定用实心方块标出高于机会的数值，轮换用空心圆标出机会线位置，连线长度即同一池同一候选数下的落差，右列贝叶斯上限用于衡量规则信息的剩余部分。

![原论文 Figure 3：Gallery-only prediction across visual spaces.](/audio-research-portal/images/papers/2612.23813/figure-1-544a261f37c2d752.png)

*论文图 1：不同视觉空间下仅看画廊的中心性与贝叶斯上限，四路与八路对照锚定与轮换（原论文 Figure 3）。*

该图上排 4 路中 DreamSim 在共享池达 68.0%，ORHA 达 40.6%，DINO-base 对应 63.0% 与 37.5%，CLIP 对应 48.5% 与 37.5%。下排 8 路对应值分别为 57.0% 与 25.0%、55.0% 与 32.8%、32.5% 与 26.6%。右列贝叶斯在 DreamSim 采样规则合并相同画廊后 4 路达 96.5% 与 65.6%，8 路达 100.0% 与 93.8%，说明中心性只捕获部分可用信息。所有子图轮换点均位于 25.00% 或 12.50% 的机会线上，线段长度即锚定带来的可猜性增量，候选数减半时落差更大，空间之间上限高低亦保持一致。

#### 公开基准的审计对照

下段导读对照重建 Hard-10 与固定画廊 Balanced-10 的散点位置，以及官方物体任务的柱状高度，横轴为原始 Top-1（%），纵轴为融合后 Top-1（%），虚线为对角线，上方表示融合带来提升。散点区分 S01、S02 与 S03 的 3 种子均值，柱状图左侧为空心机会柱，右侧为深色画廊中心性柱并附 95% 区间，数字标注队列均值便于核对增益方向。

![原论文 Figure 4：Audits of public benchmarks. (a)–(b) Reconstructed EVD-Bench Hard-10 and fixed-gallery Balanced-10.](/audio-research-portal/images/papers/2612.23813/figure-2-d1c15a1b55b9c6f8.png)

*论文图 2：重建 EVD-Bench 难例与官方 GeneCIS 物体任务的画廊审计，含原始与融合得分对照（原论文 Figure 4）。*

子图（a）中 3 位被试 S01、S02 与 S03 的 3 种子均值均位于对角线上方，队列均值标注 13.77 → 70.34。子图（b）中三点均位于对角线下方，标注 20.71 → 13.46，说明同一组候选、顺序与权重下加入中心性由增益转为损失。子图（c）聚焦物体机会柱为 6.67%，画廊中心性柱为 9.64% 且 95% 区间向上延伸，子图（d）变换物体对应 6.67% 与 10.82%，区间同样未触及机会线，但融合增益区间跨零表明模型排序未必改变。

### 重排序器退化、模型排序与跨模态估计误差

消融首先隔离重排序器学到的画廊线索。线性 softmax 重排序器输入为标准化脑电匹配分与三个排序后画廊内相似度，在互不重叠图像划分上拟合，锚定训练与平衡训练共享画廊仅目标分配不同，温度在平衡数据上拟合为对照。负对数似然变化相对于温度校准的仅脑电模型报告，自然对数单位，更低表示真实目标的几何平均概率更高。划分 A 与划分 B 共用被试但图像不重叠，训练与评测图像严格分离。

| Dataset | Image split A | Image split B |
| --- | --- | --- |
| THINGS-EEG2 | +0.271 [+0.240, +0.304] | +0.997 [+0.957, +1.037] |
| Alljoined-1.6M | +0.250 [+0.220, +0.281] | +0.866 [+0.832, +0.904] |
| ORHA | +0.426 [+0.371, +0.489] | +1.001 [+0.933, +1.068] |

上表为锚定训练的重排序器在平衡测试上的退化。图像划分 A 上 THINGS-EEG2 增加 +0.271，区间为 [+0.240，+0.304]，Alljoined 增加 +0.250，区间为 [+0.220，+0.281]，ORHA 增加 +0.426，区间为 [+0.371，+0.489]。划分 B 上三者分别为 +0.997、+0.866 与 +1.001，区间均位于零右侧。平衡训练下三空间三系数幅值均小于 0.014，部分 Top-1 差异区间包含零，说明概率下降未必改变首位。划分 B 退化更大，说明锚定学到的画廊权重在不同图像子集上均损害平衡测试。

冻结模型的排序敏感性用 Kendall τ_b 度量锚定与轮换排名的一致性。8 模型两两共 28 对，原始分独立打分，融合分仅用于协议顺序反转分析，区间未校正多重比较。该系数对并列排名作调整，适用于 8 模型在锚定与轮换下的名次比较。

| Dataset | DreamSim | DINO-base | CLIP |
| --- | --- | --- | --- |
| THINGS-EEG2 | 1.000/0.929 | 1.000/1.000 | 1.000/0.929 |
| Alljoined-1.6M | 0.571/0.500 | 0.714/0.643 | 0.571/0.571 |
| ORHA | 0.500/0.500 | 0.357/0.643 | 0.643/0.357 |

上表按数据集与构造空间报告 4 路在前、8 路在后的 τ_b。THINGS-EEG2 在 DreamSim 下为 1.000／0.929，DINO-base 下为 1.000／1.000，CLIP 下为 1.000／0.929，一致性最高。Alljoined 在 DreamSim 下为 0.571／0.500，DINO-base 下为 0.714／0.643。ORHA 在 DreamSim 下为 0.500／0.500，DINO-base 下为 0.357／0.643，CLIP 下为 0.643／0.357。8 路 Alljoined 中 DeepConvNet 与 ShallowConvNet 各自相对 UBP 反转，ORHA 中 AVDE 相对 ShallowConvNet 反转且两协议区间分别位于零两侧，属严格反转的点估计证据。THINGS-EEG2 一致性最高，另两队列在部分空间出现多对点估计反转。

#### 跨模态协议顺序反转与估计误差下降

下段导读比较文本 COCO、Flickr30k 与语音 Flickr8k Audio 在原始画廊与匹配画廊下的泄露与差距变化，左侧为仅画廊中心性柱状，右侧为目标减平衡差距在加入中心性前后的变化，单位分别为 % 与百分点。匹配画廊固定候选、权重与边际目标频率，用于分离目标频率与画廊几何的影响。

![原论文 Figure 9：Cross-modal gallery leakage and protocol order reversals.](/audio-research-portal/images/papers/2612.23813/figure-6-744ab7550e296b7a.png)

*论文图 6：文本与语音三池的画廊泄露与协议差距变化，锚定与轮换对照及加入中心性前后（原论文 Figure 9）。*

子图（a）4 路仅画廊中心性在锚定下为 48.3%、58.1%、48.0%，轮换浅色柱均为 25.00%。子图（b）8 路对应 36.3%、48.0%、35.1%，轮换均为 12.50%。子图（c）4 路匹配画廊的协议差距由 −4.0、−2.9、−4.0 变为 +35.8、+40.7、+36.8，子图（d）8 路由 −7.3、−6.0、−6.5 变为 +35.4、+42.9、+37.2。26 组模型与设置组合全部出现协议顺序反转，即融合前平衡更高而融合后锚定更高，但 Kendall τ 在协议间恒为 1.000，说明模型相对排名保持稳定。匹配画廊仍出现同样方向的反转，说明差异来自目标与特定干扰的配对。覆盖最小最大在匹配相似度下将 ETG 相对多空间 Symmetric-Hard 降低 0.0049 至 0.0375，硬负覆盖达 100.00%，等候选分数下总 BEE 降低 0.428 至 0.672 个百分点。

#### 校准增益中查询相关与查询无关部分的分离

下段导读分解冻结检查点下参考校准的增益，棕色为打乱配对后仍保留的独立查询增益，蓝色延伸至真实配对的总增益，右侧菱形为两者之差即 QDG，横轴单位为百分点，竖虚线为零。平衡协议下独立增益恒为零的性质为判断提供了参照。

![原论文 Figure 11：Calibration at a frozen checkpoint. (a)–(b) Brown bars show independent-query gains.](/audio-research-portal/images/papers/2612.23813/figure-8-5cb229b9d9b4078e.png)

*论文图 8：冻结检查点下校准增益的分解，独立查询增益与查询相关增益及差值区间（原论文 Figure 11）。*

子图（a）4 路中 THINGS-EEG2 锚定棕色段约 0.82 个百分点而总增益为 1.81 个百分点，QDG 约 0.99 个百分点，平衡下独立增益为 0.00% 到 25.00% 不变而 QDG 为 +0.88 个百分点，区间为 [+0.67，+1.10]。Alljoined 锚定 QDG 接近零且区间跨零，ORHA 锚定 QDG 为 +0.07 个百分点，区间为 [−0.36，+0.48]。子图（b）8 路呈现相同模式，平衡下独立增益恒为零而 QDG 等于真实增益。该分解表明锚定下部分校准增益来自候选频率而非正确配对，平衡协议可将其剥离，锚定下残留部分则指向频率带来的增益。

### 边界条件、部署代价与复现前提

结论依赖若干可检验的假设。零泄露要求每个正概率画廊内条件目标均匀且观察者可见信息与评分者一致，若候选顺序、被试标识或试次来源可见则需在该条件下分别平衡。缺失查询的轮换仅在保留组合内均匀，排除整组被试与画廊组合会改变目标分布，原文报告 8 路平衡下边际均匀的总变差距离在共享池为 0.241，ORHA 为 0.158。位置先验另作分解，若答案恒居首位则互信息为零而边际偏离解释全部差异。该均匀要求须在评分者可见的全部信息下成立，否则残留的位置或被试标识仍可被利用。

未验证的部署条件集中在池重叠与计算预算。THINGS-EEG2 与 Alljoined 独立记录但共享 200 张测试图，480 图留出池重叠 55 张且部分图像参与多次开发迭代，Flickr 两测试集重叠 30 张图像且多语音链路共享 Whisper 转写器。8 路部分 480 图池在 30 秒扩展限时后回退解析均匀分量，4 路 ORHA 穷举仍无法同时满足三几何阈值，最小最大短缺约 0.0097，难度优先方案满足两难度界而相似度短缺增至 0.0137。该回退与穷举边界共同说明，几何约束与计算预算需与覆盖目标一并报告。估计精度提升伴随评分成本上升，等查询与等分数下仍需更多显式画廊。

工程选型上覆盖最小最大保留难负但改变难度分布。原生 4 路 THINGS-EEG2 相似度由 0.9057 变为 0.8824 而覆盖由 74.24% 升至 100.00%，每查询显式画廊数由 1.85 增至 15.69。等预算比较需同时固定查询数、候选分数与实测耗时，原文以 32 查询每模型与每查询 16 画廊报告 BEE，并区分画廊采样误差与含查询采样的总误差，两者常反向变动。试次变差在 4 路覆盖下占误差方差 63.2%、53.1%、56.1%，超过半数，固定画廊仍无法消除。该成本口径区分查询数、候选分数与实测耗时，避免以单一预算掩盖显式画廊的开销。

复现前提按三件事分别说明。代码、模型权重与数据的公开情况尚无法确认，读者暂不能假定已有可直接下载的版本。附录要点为下尾均值线性化、有限总体查询误差公式、六窗地形图与校准消融，复现需冻结候选标识、目标权重、均匀分量与哈希后再接入查询分数。人工听测缺席时仅有神经代理分数，文本与语音实验未设人工评分，脑电区间为配对被试水平且模型两两比较未校正，不宜外推至新刺激池与新被试群体。在缺少人工评分时，上述区间只描述所研究刺激与被试，不宜直接外推至新池与新人群。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：脑电为 17 个后部通道、100 Hz 采样，THINGS-EEG2 每位被试 24 次单试次抽取并允许试次复用，ORHA 每折 16 张测试图像。语音为 Flickr8k Audio 官方 1,000 张图像配 5,000 条录音，转写与波形映射细节见正文，原始采样率与帧移原文未披露。
- **训练与评测数据**：THINGS-EEG2 与 Alljoined-1.6M 各 10 位被试共享 200 张官方测试图，ORHA 为 41 位被试与 4 个互不重叠的 16 图测试折。文本为 COCO 2017 验证集 5,000 张图配 25,014 条标题与 Flickr30k Karpathy 测试集 1,000 张图配 5,000 条标题，语音为 Flickr8k Audio 测试集 1,000 张图配 5,000 条官方录音。
- **算力与训练耗时**：原文未披露训练用 GPU 或 TPU 型号与数量，几何求解经 SciPy 的 HiGHS 接口完成，跨模态 1,000 图池报告单线程 CPU 下每池构建耗时与 60 秒限时对照。
- **核心超参数与配置**：八个脑电模型各训 8 个种子并按未见验证图 MRR 选检查点，存档种子含 20261123 与 20261124。 galleries 用 DreamSim、DINO-base 与 CLIP 构建，原始分与中心性在画廊内分别标准化后以 1：1 固定权重相加，校准在 β 为 6、14、30 与 α 为 0.25、0.5、1 中按验证集选择。
- **推理速度与部署开销**：查询编码一次后在含其目标的正权重画廊间复用冻结分数，等查询与等候选分数预算下四路 COCO 重放 2,048 个候选分数耗时由 2.37 ms 增至 6.40 ms，八路 4,096 个分数由 3.65 ms 增至 8.23 ms，1,000 图池全搜索最长含验证为 862.00 s。
- **开源产物与协议状态**：所给材料未见完成 HTTPS 验证的作者资源绑定，代码、权重、数据与演示的公开与可运行状态原文未披露，不可视为已公开或可直接运行。
- **附录与补充材料要点**：所给材料可见附录要点为下尾均值线性化与阈值表示、有限总体查询误差分解、0 至 180 ms 六窗刺激锁定地形图、八模型适配与单试次及四试次平均结果、参考校准公式与训练消融对照。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.23813v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：重建 EVD-Bench Hard-10 上平均中心度达 85.00% 对照 10.00% 随机猜测，贝叶斯上限达 100.00% 而 Balanced-10 回落至 10.00%。

- 核心优势：同一 gallery 下 THINGS-EEG2 四路加中心度使 Target-Hard 提升 +24.35pp 而 Balanced-Hard 下降 -13.56pp 构成评分规则逆转。

- 核心优势：七个 1000 图池文本语音转移中 Coverage-maximin 在匹配 S 下覆盖 100% 指定难负例并降低 BEE 达 0.428-0.672pp。

- 主要短板：THINGS-EEG2 与 Alljoined 共享 200 图检验池且部分固定池经多次开发迭代，成对区间为描述性区间且未校正多重比较。

- 主要短板：三参与者符号检验 p=0.25 效力不足且 GeneCIS 两对象任务融合增益区间均包含零，8 路部分池超时回退均匀采样。

- 主要短板：四路 COCO 等分数重放耗时从 2.37 ms 增至 6.40 ms 且全搜索构建达 313.23s 至 862.00s，精度收益伴随打分与构建成本上升。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
