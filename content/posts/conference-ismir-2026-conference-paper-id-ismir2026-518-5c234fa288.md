---
title: "How Much AI Is in This Track? Quantifying the Proportion of AI-Generated Stems in Hybrid Music Mixtures"
date: 2026-12-15
draft: false
description: "二元检测无法描述混合制作，编解码重建加组合混合把任务转为能量占比回归，回归校准优于二元隐式估计但受乐器频段与受控条件限制"
tags: ["软件工具", "CNN", "音乐", "音频深度伪造检测"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合音乐中有多少合成成分与分轨能量占比估计"
paper_digest_original_title: "How Much AI Is in This Track? Quantifying the Proportion of AI-Generated Stems in Hybrid Music Mixtures"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-518"
paper_digest_workbench_source_sha256: "0a4ad6b8042f542ab8a1e59694baf86526bc1e286db80d15373ff66979c2d54e"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_518.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1LBgpif_Evu-5qL7Z_i-vXxJNP8x4kFl2&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "二元检测无法描述混合制作，编解码重建加组合混合把任务转为能量占比回归，回归校准优于二元隐式估计但受乐器频段与受控条件限制"
paper_digest_reader_sections: [{"heading":"二元判定为何无法描述混合制作中的合成占比","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"编解码重建、组合替换与能量加权的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒混音的频谱走向、能量计算与执行边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"中位数曲线、窗口长度与边界压缩的定量对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"乐器敏感性、频谱残差与回归的补偿能力","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"受控重建、前期处理缺失与复现前提的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Fernando Garcia de la Cruz"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"David López-Ayala"},{"affiliations":["BMAT Licensing S.L., Barcelona, Spain"],"name":"Pablo Zinemanas"},{"affiliations":["BMAT Licensing S.L., Barcelona, Spain"],"name":"Emilio Molina"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Martín Rocamora"}]
paper_digest_abstract_sha256: "0ed11fae6b1544ba67c7711e50921c77bc71fd982531017bd12cc69bdd74d2d0"
paper_digest_sidecars: {"citation.bib":{"sha256":"ea4e6548456ad5bb3a48c3c97fc9a8c055186bc4c19a8144bb5b36b321e4a92e","url":"/audio-research-portal/client/papers/2026-12-15/conference-5c234fa2885f1dd5cc979f9e/citation.bib"},"citation.json":{"sha256":"9f49426ac2ce1906379c43e30f66da03783a265accab221c27f38dfbdbf873e6","url":"/audio-research-portal/client/papers/2026-12-15/conference-5c234fa2885f1dd5cc979f9e/citation.json"},"citation.ris":{"sha256":"821549db54c62ec0503187ffddec9eb810413f1e262aa6d78a826fcab2b86ea5","url":"/audio-research-portal/client/papers/2026-12-15/conference-5c234fa2885f1dd5cc979f9e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4ac4d9a0d62c5ce7b740439b6755eef16f4dc2e4a617a0081b12285c9dcd33ba","url":"/audio-research-portal/client/papers/2026-12-15/conference-5c234fa2885f1dd5cc979f9e/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-518"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_518.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1LBgpif_Evu-5qL7Z_i-vXxJNP8x4kFl2&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "75dde9d0af75062a81f79fe791c465f01518f2f9b8f92aba1195dd44bc7bd19e"
paper_digest_api_reader_plan_sha256: "1aa6fafd3751ddf61f4818c75ad7fb857dc49f3b7b2a8bad56aaa8cc0142fb64"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5ffdd90beea97608ed182ed5a8926ce7470f7bbaafcacb314e3fdd9d965964ec"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "53885646421f871ea93bdb754299c7e77450b3a8e43be72f17464bdb7e469067"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d007f3b90635e576c78a5f45b78a47b24ef2de81b9ce5518fb3cea9d699548f1"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.software","label":"软件工具"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "CNN"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 混合音乐中有多少合成成分与分轨能量占比估计

> 英文题目：*How Much AI Is in This Track? Quantifying the Proportion of AI-Generated Stems in Hybrid Music Mixtures*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-518`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_518.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1LBgpif_Evu-5qL7Z_i-vXxJNP8x4kFl2&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Fernando Garcia de la Cruz：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- David López-Ayala：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Pablo Zinemanas：BMAT Licensing S.L., Barcelona, Spain
- Emilio Molina：BMAT Licensing S.L., Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 当前 AI 音乐检测多为二分类，输入为完整混音波形，输出为全 AI 或全人类 0 / 1 标签，在完整曲目上可达大于 99% 的准确率。现实制作常将合成鼓组、贝斯线或人声等分轨与真人演奏叠加，同一混音同时包含两类来源。解码器转置卷积引入的周期性频谱峰仅存在于 AI 分轨，与人类内容在重叠频带叠加后相对显著性下降，二分类器未见过中间比例，无法给出各来源能量占比。

**核心思路与方法架构：** 与最接近的二分类基线相比，本文保留六块卷积骨干与全局平均池化，仅将单神经元 sigmoid 分类头改为单神经元 sigmoid 回归头，把目标从 0 / 1 标签改为连续 AI 能量比 (AI energy ratio, \(\alpha\))，并配套可控混合构建流程以提供已知 \(\alpha\) 监督。以 MoisesDB 中一首含 n 个分轨的曲目为例，对子集 S 中的分轨用神经音频编解码器 (neural audio codec) EnCodec 以 3 kbps 编解码重建以植入同类架构伪影，其余保留真实波形，等权重相加得到一种混合，对 n 个分轨枚举全部 \(2^{n}\) 种真实与重建替换组合。骨干输入为幅度谱，短时傅里叶变换采用 2048 点窗、512 点跳，舍弃 16 kHz 以上频率。\(\alpha\) 定义为 AI 分轨能量之和占总能量之比，训练时以每 5 秒窗口内计算的 \(\alpha\) 为均方误差目标，推理时对各无重叠窗口输出 \(\hat{y} \in [0, 1]\) 取平均得到曲目级分数，全程离线处理，未涉及流式因果约束，论文未说明参数冻结范围。

**关键实验与核心代价：** 在同管线留出测试集、5 秒窗口、按混合平均的曲目级分数上，回归 CNN 的平均绝对误差 (MAE, 越低越好 ↓) 为 0.076，低于二分类 CNN 隐式估计的 0.289。在相同任务、划分、窗口与平均方式下，决定系数 (R2, 越高越好 ↑) 上回归 CNN 为 0.854，高于二分类隐式估计的 -0.851，后者低于预测均值，虽该二分类器在纯端点上仍保持大于 99% 的准确率。窗口消融显示同一回归模型在 1 秒窗口下 MAE 为 0.104、R2 为 0.782，不如 5 秒窗口稳定，而二分类隐式估计在 1 秒窗口下 R2 为 -0.193，优于 5 秒窗口的 -0.851，呈相反方向。乐器分组显示二分类对鼓与吉他分离清晰，对人声与贝斯大面积重叠，回归可从较弱伪指纹中部分恢复比例信息，但预测在全真实端下限约为 0.05 至 0.10、全 AI 端上限约为 0.85 至 0.95，中段误差最大。本研究为检测型回归，无人工主观听测与神经代理听感指标，代价主要为长窗平均抹平二分类捕获的微弱比例信号。

**适用边界与深读导览：** 结论仅在 EnCodec 单一编解码器、3 kbps 单一码率、MoisesDB 240 首曲目构建的 21,212 个混合范围内成立，AI 分轨为重建而非生成器输出，未覆盖均衡、压缩、电平平衡与创造性剪辑等后期处理，未验证向 DAC 或商用生成器的迁移。配套库与训练代码已公开，方法声称与编解码器及语料无关，但跨架构有效性仍属待验推测，论文亦定位为受控方法基础而非部署工具。深读可沿能量占比相同但乐器组合不同的样本追踪频谱伪影强弱如何决定可检测性，并核对长窗为何稳定回归却稀释二分类信号。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 二元判定为何无法描述混合制作中的合成占比

流媒体平台上全合成曲目的占比已有行业报告估计超过 50% 的日常上传，另有调查称 97% 的听众难以可靠区分全合成曲目与真人录音。欧盟人工智能法案第 50 条对合成内容披露提出义务，自动检测工具需要与这种透明度要求对齐。现有二元检测器在整曲二分类上报告超过 99% 的准确率，做法是捕捉神经音频编解码器解码器中转置卷积层引入的周期性频谱峰。然而职业制作常把合成鼓、合成贝斯线或合成人声与真人演奏乐器并置在同一混音中，整曲非全合成即全真人的假设不再成立。

先前的二元任务把音频信号记为 \( x \)，其类型为连续波形张量，维度为采样数与通道数的乘积，目标是预测 \( y \in \{0, 1\} \)，其中 0 表示真人制作，1 表示合成生成。检测器依赖的线索被称为伪指纹，做法是对数功率谱按时间平均后减去滑动频率窗内的局部最小值，只保留正残差峰。理论峰位满足 \( f_{artifact} = f_{s} / (2 \times stride) \)，其中 \( f_{s} \) 为采样率，步长由解码器结构固定，因此同一解码器生成的所有音频在相同频率出现峰。当合成分轨只占混音一部分时，真人内容在重叠频带会稀释峰的相对显著度。

假设线性混音，一首曲目是 \( n \) 个分轨之和，记为 \( x_{mix} \)，每个分轨属于真人集合或合成集合。能量占比 \( \alpha \) 定义为合成分轨均方根幅度平方和除以全部分轨均方根幅度平方和，取值满足 \( \alpha \in [0, 1] \)，表示混音总声能中由合成分轨贡献的比例。与之不同，分轨比例 \( k / n \) 只计数被替换的分轨个数，而 \( \alpha \) 按能量加权。教学例子标出如下，同一 \( \alpha \) 可来自不同乐器组合，例如 50% 合成人声与 50% 合成鼓在能量上相近但频谱位置不同，因此可检测性既取决于合成能量占比，也取决于该能量落在频谱何处。

把检测重写为回归，任务是学习函数 \( f_{\theta} \)，输入混音 \( x_{mix} \)，输出估计 \( \hat{\alpha} = f_{\theta}(x_{mix}) \in [0, 1] \)，其中 \( \theta \) 为可学习参数，输出驱动下游的比例表述，例如约百分之多少为合成生成，比二元标签携带更多制作信息。评测沿用 \( \alpha \) 单位下的 MAE（平均绝对误差）与 RMSE（均方根误差），以及 R2（决定系数）与 Pearson r（皮尔逊相关系数）。这一重构带来两个超出二分类的挑战，其一是任意 \( \alpha \) 都要区分，其二是相同 \( \alpha \) 的频谱落点不同。本文用编解码重建隔离内容混杂，使测量对象限定为受控条件下的编解码生成能量占比，而非商用生成器输出，这一前提留待后续章节展开代价。

### 编解码重建、组合替换与能量加权的完整流程

方法围绕三个原则组织，其一是分轨粒度，贴合模块化制作结构，其二是重建隔离伪影，通过编解码重建在保留音乐内容的同时植入解码器结构伪影，消除风格与内容在合成与真人条件之间的混杂，其三是组合完备，提供对 \( \alpha \) 在 \( [0, 1] \) 全区间上的稠密覆盖。流程与语料和编解码器无关，任意提供孤立分轨的多轨数据集与任意暴露编码与解码操作的神经编解码器都可代入。本文实例取 MoisesDB 专业混音多轨数据集的 240 首曲目，分轨数从 2 到 10，多数曲目含 4 到 7 个分轨，乐器覆盖人声、鼓、贝斯、吉他与其他键盘、弦乐与合成器，共生成 21,212 个混合。

合成分轨由真人分轨经 EnCodec 编解码重建得到，码率为 3 kbps 的单一条件。编码再解码过程具有确定性因而可复现，在保留原音乐内容的同时引入转置卷积层的特征伪影，把检测问题限定在结构伪影上。为复现原文评测条件，重建分轨以 256 kbps、44.1 kHz 的 MP3 存储，使混合内容上的检测失效可归因于混音过程而非格式失配。与最近二元检测基线相比，实质保留的是六块卷积主干、幅度谱输入与全局平均池化加稠密头的结构，替换的仅是输出层与损失，这一点在下一节结合张量走向说明。

给定一首含 \( n \) 个分轨的曲目，分轨索引集合记为 \( I \)，替换子集记为 \( S \subseteq I \)，混合记为 \( x_{mix}(S) \)，等于未替换分轨真人版本之和加上已替换分轨重建版本之和，各分轨等权重相加，保留原混音的能量关系。按合成分轨数 \( k = |S| \) 分组，集合 \( U_{k} \) 包含 \( k / n \) 相同的分轨比例但 \( \alpha \) 取值分散且合成乐器身份不同，每组含对应二项式系数的混合，共 \( 2^{n} \) 个混合分布在 \( k = 0, 1, \ldots, n \) 的各组中。其中 \( U_{0} \) 与 \( U_{n} \) 对应二元设定的纯端点，中间各组为混合内容。分轨数可变的曲目各自提供不同的可达 \( \alpha \) 集合，跨语料聚合后在中段最密而两端较疏。

训练、验证与测试按曲目划分并按分轨数分层，比例为 80、10 与 10 的组合，同一曲目的全部混合与全部窗口落入同一划分，防止内容与时间相关泄漏，保留测试含 24 首未见曲目的 1,792 个混合。推理时两模型都对无重叠窗口逐窗输出 \( \hat{y} \in [0, 1] \) 分数，再在曲目内平均得到整曲分数，乐器层分析则直接使用窗口分数，避免平均掩盖差异。两模型仅输出层与损失不同，二元头用 Sigmoid 激活加二元交叉熵，回归头用单单元 Sigmoid 激活加均方误差，原文未说明冻结模块，理解为各自完整训练。

### 1 秒混音的频谱走向、能量计算与执行边界

为把抽象流程落到可执行的张量层面，这里贯穿一个 1 秒混音样本追踪信号走向，并把符号类型与结果去向一次看清。若按 44.1 kHz 存储，1 秒立体声每通道采样数约为 44,100，幅度谱取 2048 点窗与 512 点跳，高于 16 kHz 的频率舍去，频谱帧率约为每秒数十帧。原文未披露卷积通道数、稠密层宽度与重采样细节，码本维度不适用于本模型的输入侧，因为 EnCodec 只在离线构建混合时使用，模型输入侧为单路幅度谱而无双分支汇合。

#### 频谱分帧与窗口平均的信号走向

该 1 秒样本的幅度谱送入六块卷积主干提取时频模式，经全局平均池化把可变帧数压缩为定长整窗向量，再经稠密头输出单个窗口分数 \( \hat{y} \in [0, 1] \)。多个无重叠窗口的分数在曲目内平均即得整曲分数，这一平均属于按样本合并，即同曲多窗求均值，而非跨曲宏平均。乐器边际化则固定目标乐器为真人或重建状态，对其余三轨的全部配置求分布，属于按条件分组的分布比较，也不跨曲求宏平均。训练时间方向是从波形到分数的前向估计，推理亦同向执行，本工作无扩散式反向采样，也无检索库参与的检索步骤，而是直接在混音上回归融合估计。

符号类型可一次理清，\( x_{mix} \) 与各分轨为连续波形张量，\( S \) 为离散替换子集，\( k = |S| \) 为整数计数，\( RMS(\cdot) \) 为非负标量，\( \alpha \) 为 \( [0, 1] \) 内的连续标量，\( \hat{y} \) 为 \( [0, 1] \) 内的连续分数，\( U_{k} \) 为混合集合。教学例子为取恰含人声、鼓、贝斯与吉他的曲目，此时 \( n = 4 \)，共 \( 2^{n} \) 即 16 种真人与重建组合，去掉全真人一种后剩 15 种进入分布比较。每种组合的 \( \alpha \) 为合成分轨能量和除以总能量和，直接作为回归目标送入均方误差驱动梯度，而 \( \hat{y} \) 经窗口平均后作为整曲估计输出，窗口分数则保留用于乐器层比较。

#### 输出层切换与执行路径的边界

二元检测器在 FMA-Medium 及其 3 kbps 重建对应体上训练，目标为 \( \{0, 1\} \) 标签，损失为二元交叉熵。回归模型在 MoisesDB 混合上训练，目标为每 5 秒窗口计算的 \( \alpha \)，损失为均方误差。起初两模型都用 1 秒窗口贴合先前工作，回归在 5 秒窗口更稳，尤其 \( \alpha \) 区间边界附近短窗估计更噪，因此二元亦重训至 5 秒窗口作匹配对比。原文在复现检验中报告二元在保留 FMA 评测集上达到 99.97% 的准确率与 99.98% 的 F1（精确率与召回率的调和均值），并在本混合语料的纯端点给出接近 0 与 1 的分数，确认重建流程保留了分类器依赖的伪影。

执行侧两模型均为前向逐窗打分再平均，无自回归分块流式、前瞻窗口与缓存、采样步数的说明，也无延迟、TTFA、RTF 与显存开销的披露，复现规格中如实记为原文未披露。未来设想的乐器感知方案是先分离分轨再聚合，或在训练时以乐器身份为条件，这与本文直接在混音上估计形成对照，前者为分离后融合，后者为端到端融合估计，两者都不含检索库查询。逐窗分数随时间保留还可给出时域定位的线索，但检测单个合成鼓点需要比整分轨更细的混合粒度，原文未验证该条件。

### 中位数曲线、窗口长度与边界压缩的定量对比

#### 评测划分与误差口径

评测在按曲目划分的保留测试集上进行，整曲分数由同混合内多窗口平均得到，乐器层则直接用窗口分数，以保留分布差异。公平性上二元与回归共享卷积主干并在 5 秒窗口作匹配对比，把二元原始伪造概率直接当作 \( \alpha \) 估计是欠公平的隐式基线，但恰能量化二元分类器附带携带的比例信息。误差口径为 \( \alpha \) 单位下的 MAE 与 RMSE 加 R2 与 Pearson r，方向为 MAE 与 RMSE 越低越好，R2 与 Pearson r 越高越好。本文未安排人工听测，对照仅为客观误差，未使用神经代理分数，散布以四分位距表示而非置信区间，方差与听测规模的核查限于该散布。

下图把整曲中位数分数对 \( \alpha \) 作 10% 分箱展示，有助于一次看清校准形态。横轴为 \( \alpha \) 区间从 0.0 到 0.1 直至 0.9 到 1.0，纵轴为整曲中位数分数从 0.0 到 1.0，含灰色虚线理想对角线、红色方形二元 CNN（5 秒）曲线与蓝色圆形回归 CNN（5 秒）曲线，误差条为四分位距。两模型均为 5 秒窗口，整曲分数由窗内平均得到，阅读时把蓝色是否贴合对角线、红色在低中段是否系统性偏低作为对照重点。

[![原论文 Figure 1：Median ˆy as a function of the AI energy ratio α for the binary and regression models, both at…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-1.png)

*论文图 1：二元与回归模型在 5 秒窗口下整曲中位数分数随能量占比变化的校准曲线（原论文 Figure 1）。*

蓝色回归曲线在全程紧贴对角线，而红色二元曲线在低中段长期贴底，例如原文指出 \( \alpha \) 在 0.4 到 0.5 区间时二元中位数为 0.10，回归中位数为 0.44。红色在中段的四分位距极长，上端可延伸至约 0.6 到 0.8，下端可触及接近 0.0，说明同 \( \alpha \) 下不同乐器组合的输出分歧很大。红色在 0.8 到 0.9 箱出现回落再于 0.9 到 1.0 箱攀升至约 0.97，蓝色则在末箱约为 0.88，两端收敛但回归在顶端略有欠估计。这一形态说明混合中的伪影确携带比例信息，二元分类器附带拾取但未校准，而直接训练回归能更好还原。

#### 窗口长度与边界压缩的代价

原文报告的保留测试整曲平均结果为，二元 CNN 在 1 秒窗口作 \( \alpha \) 估计时 MAE 为 0.228，RMSE 为 0.289，R2 为 -0.193，Pearson r 为 0.617。同一二元在 5 秒窗口时 MAE 为 0.289，RMSE 为 0.360，R2 为 -0.851，Pearson r 为 0.505。回归 CNN 在 1 秒窗口时 MAE 为 0.104，RMSE 为 0.124，R2 为 0.782，Pearson r 为 0.892。回归 CNN 在 5 秒窗口时 MAE 为 0.076，RMSE 为 0.102，R2 为 0.854，Pearson r 为 0.925。负 R2 表示该估计比始终预测数据集均值更差，即使同一检测器在纯端点接近 0 与 1 的分数上表现可靠。比较限定在同窗口下看目标切换的联合差异，同模型下看窗口长度的联合差异，不把双因素同变的差异归于单一原因。

同模型跨窗口的两组对比显示方向相反，回归随窗口变长而改善，因连续量在更多内容上估计更稳，这构成选择 5 秒的依据。二元隐式估计则随窗口变长而变差，因更长平均抹平了其附带拾取的微弱比例信号。回归存在轻度边界压缩，预测在全真人混合下限约为 0.05 到 0.10，在全合成混合上限约为 0.85 到 0.95，与 Sigmoid 有界回归加均方误差的形态一致。最大误差出现在中段，因该处混合组成最多样而可检测性方差最大。未胜出项亦需点明，回归在 0.9 到 1.0 箱的末端中位数略低于二元，且中段四分位距仍宽，说明校准改善不等于方差消除，未评测范围留待局限节。

### 乐器敏感性、频谱残差与回归的补偿能力

#### 分轨边际化下的分布分离

为定位敏感性来源，原文取分轨恰为鼓、人声、贝斯与吉他的曲目作分轨层隔离。该四类在语料中每类单独出现于超过 90% 的曲目，而次常见的钢琴仅出现于 46% 的曲目，因此选该四元组可保证样本量。每首选中曲目生成 16 种合成与真人组合，去掉全真人一种后，对每种乐器比较该分轨为真人或重建时窗口分数的分布，其余三轨的全部配置被边际化。该分析用 1 秒窗口的窗口分数直接作图，这是二元最贴近 \( \alpha \) 的设定，因而是对二元最有利的对照。

下图以核密度估计展示 4 种乐器在真人与重建条件下的窗口分数分布，有助于看清分离程度。版式为两行四列，上行为二元检测器，下行为回归模型，列从左至右为吉他、鼓、人声与贝斯，横轴均为窗口分数从 0.0 到 1.0，纵轴为密度，蓝色为真人条件，橙色为重建条件，两模型均为 1 秒窗口。阅读时先看上行两端峰是否分开，再看下行中间分布是否拉开。

[![原论文 Figure 2：Kernel density estimates of ˆy for each instrument under real and AI conditions, for the binary…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-2.png)

*论文图 2：1 秒窗口下四种乐器在真人与重建条件下的窗口分数密度分布对比（原论文 Figure 2）。*

上行二元子图中，吉他与鼓的分离最清晰，橙色重建分布集中在接近 1.0 处，蓝色真人分布集中在接近 0.0 处，中间密度接近于零。人声子图中两端峰仍在但重叠增大，贝斯子图中蓝橙两条曲线几乎重合，两端峰高度相近而中间同样低平，说明贝斯几乎不可分。下行回归子图中 4 种乐器的蓝橙分布都转为中间宽峰并部分错开，吉他橙峰偏向约 0.9，鼓橙峰偏向约 0.9 而蓝峰偏向约 0.4，人声与贝斯的蓝橙峰也分别错开约半个量程但重叠仍大。这表明回归能从二元无法利用的弱伪指纹中提取比例信息，但贝斯补偿最有限。

#### 残差曲线对敏感差异的印证

为验证上述差异是否源于伪影分布而非检测器的其他因素，原文直接从分轨计算伪指纹并作平均。做法是取对数功率谱按时间平均后减去滑动频率窗内的局部最小值，只保留正残差峰，带宽限在 0 到 5 kHz 以覆盖乐器基音与低次谐波所在的低半段可听域，经高斯平滑后捕捉宽包络差异而非窄步长峰。下图版式为两行两列，左上为贝斯，右上为鼓，左下为吉他，右下为人声，横轴为频率从 0 到 5,000 Hz，纵轴为归一化峰残差，蓝色为真人，橙色为重建。阅读时关注橙蓝曲线何时分开、分开方向与频段。

[![原论文 Figure 3：Average fakeprint curves (Gaussian-smoothed) for Real and AI stems across bass, drums, guitar,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/71f431d2e942/figure-3.png)

*论文图 3：0 到 5 kHz 带宽内四种乐器真人与重建分轨的平均伪指纹残差曲线（原论文 Figure 3）。*

贝斯子图中蓝橙两条曲线在全带几乎重合，仅在极低频峰顶有微小高低，人声子图中两曲线同样贴合，仅有个别频点小起伏。鼓子图中两曲线在约 2,500 Hz 之前贴合，自该频点起橙色重建曲线抬升至蓝色之上并保持抖动上扬。吉他子图呈交叉形态，橙色在约 500 到 1,500 Hz 的低中段位于蓝色之下，在约 2,500 Hz 起反超并显著高于蓝色，提示重建吉他既衰减低中段结构又在高频引入伪影峰。这一格局与二元的乐器敏感排序一致，说明差异根植于编解码伪影分布，贝斯与人声因可检测签名较弱而逃逸，鼓与吉他因高频签名较强而易检。

综合两图可得，同一 \( \alpha \) 的可检测性随乐器组合而变，中段混合组成最多样因而方差最大。回归在 4 种乐器上都把重叠分布部分拉开，说明训练目标决定了弱信号的回收程度。原文据此提出乐器感知检测为自然下一步，即先对分离分轨检测再聚合，或在训练时以乐器身份为条件，而时域逐窗分数则为时间定位留下线索，但单鼓点级检测需要比整分轨更细的混合粒度，原文未构建该条件。

### 受控重建、前期处理缺失与复现前提的边界

经验结论基于单一神经音频编解码器 EnCodec 的 3 kbps 单一码率条件，合成分轨为真人录音的重建而非生成器输出，测量对象应理解为受控条件下的编解码生成能量占比。能否迁移到其他编解码器或商用人声与伴奏生成系统仍未测试，这些系统的伪影可能落在不同频率。原文指出伪影是解码器结构的属性，方法本身与语料和编解码器无关，可在具备数据时替换实例化，但替换后的表现不得由本文数字外推。

混合构建未加入职业制作常见的后期处理，包括均衡、压缩、电平平衡与对合成分轨的创造性剪辑，这些处理会改变检测准确率与能量占比估计的有效性。因此本文定位为受控方法学基础而非可部署检测器。转化的前提是获得真人分轨与真实生成分轨配对的语料，而分轨级访问目前有限，原文给出两条可能路径，其一是与持有分轨级目录的音乐平台合作，其二是借助适配现有真人素材的分轨条件生成模型生成贴合的伴奏分轨，原文提到的可复现工具库可在该数据就绪时复用流程。

复现需要区分三件事，代码层面原文在脚注给出从本地 MoisesDB 构建混合与训练的工具库网址，权重层面原文未披露是否提供下载，系统层面原文未说明是否可直接运行。原文未展开附录细节，训练硬件、优化器细节与推理显存等开销亦未披露，复现应以原文披露的采样存储、频谱参数、窗口长度与划分原则为准，并在保留测试的同流程混合上检验，避免跨编解码器或跨后期处理直接套用结论。

回到起点，比例输出比二元标签更贴合混合制作的信息需求，回归公式把能量加权放在目标内部，而分轨比例只计数的做法会丢失响度权重。乐器敏感性提示检测不应只看整曲均值，还需考虑能量落在何频段，分离后再聚合或按乐器身份条件化是合理的工程选型。后续工作若要走向部署，需在真实生成分轨、后期处理链与广播短混音等条件下重做校准与方差核查，本基础的价值在于给出可控构造、能量口径与未校准基线的完整对照。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：重建分轨以 256 kbps、44.1 kHz 的 MP3 存储，模型输入为幅度谱，短时傅里叶变换取 2048 点窗与 512 点跳，高于 16 kHz 的频率舍去，伪指纹分析带宽限在 0 到 5 kHz 并经高斯平滑，能量占比取值在 0 到 1 之间，训练与对比覆盖 1 秒与 5 秒两种窗口，整曲分数由无重叠窗口平均得到，延迟与实时系数原文未披露
- **训练与评测数据**：二元检测器在 FMA-Medium 及其 EnCodec 重建对应体上训练，回归模型在 MoisesDB 混合上训练，MoisesDB 实例取 240 首曲目，分轨数从 2 到 10，多数含 4 到 7 个分轨，共生成 21,212 个混合，划分按曲目并按分轨数分层为 80 与 10 与 10 的比例，保留测试含 24 首未见曲目的 1,792 个混合，乐器分析取恰含人声与鼓与贝斯与吉他的曲目
- **算力与训练耗时**：原文未披露 GPU 型号与数量，未披露训练步数与整批耗时，回归与二元各自完整训练，复现硬件以原文披露为准
- **核心超参数与配置**：二元头用 Sigmoid 激活加二元交叉熵，回归头用单单元 Sigmoid 激活加均方误差，共享六块卷积主干与全局平均池化加稠密头结构，重建码率为 3 kbps 单一条件，优化器与学习率与批大小与层宽等原文未披露
- **推理速度与部署开销**：推理为前向逐窗打分再在曲目内平均，无自回归与反向采样说明，无前瞻窗口与缓存与采样步数说明，RTF、延迟、吞吐与显存原文未披露
- **开源产物与协议状态**：原文在脚注给出从本地 MoisesDB 构建混合与训练的工具库网址，权重是否提供下载原文未说明，系统是否可直接运行原文未说明，复现需本地多轨数据与原文划分原则
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同骨干同划分同 5 秒窗口下回归 MAE 为 0.076 大幅优于二分类隐式估计 0.289，且 R2 为 0.854 优于 -0.851、Pearson r 为 0.925 优于 0.505。

- 核心优势：曲目级按分轨数分层 80/10/10 划分使同曲目所有混合与窗口同属同一划分防止内容与时间泄漏，且复现验证二分类准确率达 99.97%。

- 主要短板：仅用 EnCodec 单一编解码器单一 3 kbps 码率且 AI 分轨为重建而非生成器输出，未含均衡压缩等后期处理且未验证向 DAC 或商用生成器迁移。

- 主要短板：回归预测存在边界压缩全真实端下限约 0.05 至 0.10 全 AI 端上限约 0.85 至 0.95，中段因组合最多误差最大且留出集仅 24 首曲目。

- 主要短板：未披露学习率批量优化器轮数硬件时长及参数量冻结范围等关键训练配置，复现步骤存在明显缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
