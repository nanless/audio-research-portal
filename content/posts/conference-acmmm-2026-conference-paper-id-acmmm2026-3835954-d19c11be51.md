---
title: "TeMuDance: Contrastive Alignment-Based Textual Control for Music-Driven Dance Generation"
date: 2026-12-15
draft: false
description: "以动作为共享锚点补齐缺失模态，再用冻结主干加可训练文本分支实现节奏保真与细粒度语义控制，并在 AIST++ 与运动学成功率上验证收益与代价。"
tags: ["Adapter", "对比学习", "扩散模型", "音乐驱动演奏动作生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无三元组时如何让音乐舞蹈听懂文字指令"
paper_digest_original_title: "TeMuDance: Contrastive Alignment-Based Textual Control for Music-Driven Dance Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835954"
paper_digest_workbench_source_sha256: "4751dcc1d6b98f81f46088a251b6e3fbfcc28499c4fd719073ab97ea3c8b38a6"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835954"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.17005v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以动作为共享锚点补齐缺失模态，再用冻结主干加可训练文本分支实现节奏保真与细粒度语义控制，并在 AIST++ 与运动学成功率上验证收益与代价。"
paper_digest_reader_sections: [{"heading":"缺失三元组时节奏保真与语义可控为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以动作为桥的总体流水线与两阶段学习安排","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结音乐主干、分层编码与零初始化文本分支","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"对比对齐、运动库补全与双流加权微调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨数据集质量、运动学可控增益与引导强度权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"运动库、分层编码与双流各自隔离出什么因素","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Surrey, Guildford, Surrey, UK"],"name":"Xinran Liu"},{"affiliations":["University of Surrey, Guildford, Surrey, UK"],"name":"Diptesh Kanojia"},{"affiliations":["University of Surrey, Guildford, Surrey, UK"],"name":"Wenwu Wang"},{"affiliations":["Jiangnan University, Wuxi, Jiangsu, China"],"name":"Zhenhua Feng"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"4d6fd4e4be506482723bb60aad04c2247491ecf36abfe1a0ec17860d09e19c14","url":"/audio-research-portal/client/papers/2026-12-15/conference-d19c11be513c34a851cccd3f/citation.bib"},"citation.json":{"sha256":"f7f556311769c185d93b2edbe2910f4f86ba4833deb117173cf7b08c22bcf057","url":"/audio-research-portal/client/papers/2026-12-15/conference-d19c11be513c34a851cccd3f/citation.json"},"citation.ris":{"sha256":"132cc1fddd709d784781a7593d3caa0d0106ef45f0e520d7dddc3c082d6fdd4f","url":"/audio-research-portal/client/papers/2026-12-15/conference-d19c11be513c34a851cccd3f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ca35cf7604c0f0f811072c8507ba0ce49e559fba952a117a1c935622eddadd71","url":"/audio-research-portal/client/papers/2026-12-15/conference-d19c11be513c34a851cccd3f/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835954"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835954"
paper_digest_conference_doi: "10.1145/3767308.3835954"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835954"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.17005v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ec78b250b9298c4a4f181719f471fd501079d591d2d6662e6e4984b3e1fe1d06"
paper_digest_api_reader_plan_sha256: "2311572dbb4bcd114ee118c163dd2a554aecc6974fa9106061d634049c9b39eb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e318523f9f341cd86fab695906ca6907d9e2d90c805466d3e1c98487bb2f4b31"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c3b1fc58dde63ccdc2ac189d89e06581b61ba108ce5d9a83e323352109a3785d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b4b74499e07c54e764951c4b81c2100e1c1d04fb0e568547613702ada9a7a9be"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "66d70d7e7ba9d78cc9e5543fc38af55f5c33174c886af033fe2ed0b588cd671b"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 无三元组时如何让音乐舞蹈听懂文字指令

> 英文题目：*TeMuDance: Contrastive Alignment-Based Textual Control for Music-Driven Dance Generation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835954`
> DOI：`10.1145/3767308.3835954`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835954) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.17005v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xinran Liu：University of Surrey, Guildford, Surrey, UK
- Diptesh Kanojia：University of Surrey, Guildford, Surrey, UK
- Wenwu Wang：University of Surrey, Guildford, Surrey, UK
- Zhenhua Feng：Jiangnan University, Wuxi, Jiangsu, China

## 📌 核心摘要

**问题与瓶颈：** 输入为音乐片段与自由文本提示，输出为 4 秒、120 帧、52 关节点的 SMPL-X 三维舞蹈序列，要求同时满足节拍对齐与文本语义执行。现有音乐到舞蹈模型能保证真实感与音频动作对齐，但只能接受流派标签等粗粒度条件，无法执行走位、踢腿、举手等细粒度指令。根因在于数据天然割裂，音乐舞蹈数据有节奏但无文本标注，文本动作数据有语言监督但无伴随音乐，缺少音乐文本动作三元组使联合学习无直接监督，离散量化还易把语义动作切成孤立片段而破坏音乐融合。

**核心思路与方法架构：** 与最接近的 TM2D 双峰量化基线相比，本文增量是保留连续扩散舞蹈主干并冻结，用动作居中对比对齐加零初始化残差分支实现文本转向，避免离散码本的 piecewise 拼接。沿一条样本看，4 秒动作表示为 \(\boldsymbol{x} \in R^{k \times F}\)，其中 \(F = 319\)，音乐编码为时间对齐特征 \(\boldsymbol{c}_M\)，文本经 BERT 编码投影为 \(\boldsymbol{c}_E \in R^{N \times H}\)。空间分层动作编码器把通道按 7 个身体部位分组建模局部动力学再融合为 \(\boldsymbol{h}_t\)，去噪解码器每层用自注意力建模时间、用交叉注意力分别注入音乐或文本条件、用 FiLM 调制时间步 \(t\)。检索用余弦相似度在冻结编码器建的动作中心库中找最近邻并补全缺失模态，融合用交叉注意力与残差相加实现，阈值 0.8 以下用空条件替换。主干冻结、控制分支与零线性层可训练，推理用分类器无关引导在 \(T = 1000\) 步 DDPM 采样下调节音乐与文本权重，属于离线整段生成而非流式实时约束。

**关键实验与核心代价：** 在 FineDance 音乐到舞蹈评测中，TeMuDance 的手部 FID（越低越好 ↓）为 \(15.90 \pm 3.28\)，低于 LODGE 的 \(18.36 \pm 2.10\)，身体 FID 为 \(23.41 \pm 1.78\)，低于 FineNet 的 \(23.59 \pm 3.56\)，节拍对齐分数 BAS（越高越好 ↑）为 \(0.2342 \pm 0.0057\)，高于 LODGE 的 \(0.2327 \pm 0.0050\)。在 AIST++ 泛化评测中，TeMuDance 的动力学特征 FID_k 为 32.14，落后于 DiffDance 的 24.09 与 Bailando 的 28.16，不计真实参考时位列第三，手工特征 FID_m 为 17.62，仅次于 Bailando 的 9.62，不计真实参考时位列第二，动力学多样性 5.92 低于 Bailando 的 7.83 与 DiffDance 的 6.02，手工多样性 6.23 低于 Bailando 的 6.34，BAS 为 0.2427 为该列最高。在 8 条提示的运动学原语成功率 KPS 上，轨迹族提升为 +60.0%，姿态族提升为 +42.5%，其中 walk_move 提示成功率 100.0% 对空文本 20.0% 提升 +80.0%。代价上文本开启且音乐引导为 3 时 BAS 为 0.2141，低于同引导无文本的 0.2342，PFC（越低越好 ↓）为 0.29，高于无文本的 0.19，用户偏好对 Bailando 为 85.4%，对 TM2D 编舞连贯性为 75.0%。

**适用边界与深读导览：** 结论成立前提是依赖 FineDance 与 HumanML3D 的动作分布可桥接、4 秒短片段评测与自定运动学谓词阈值，未覆盖长编舞连贯性、开放词汇外指令、多人交互与端侧实时部署，论文未提供延迟吞吐与可听演示对照。深读时值得紧扣检索接受率与双流权重如何在节拍保真与语义转向之间分配预算，并核查旋转与时序谓词在音乐本身已能诱发动作时的增益是否稳健，AIST++ 部分正文概括与表格逐列数值存在口径差异需以表格为准。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 缺失三元组时节奏保真与语义可控为何难以兼得

音乐驱动舞蹈生成的输入是连续伴奏，输出是随时间展开的三维人体序列。理想系统要同时满足两件事，一是脚步与节拍对齐、身体接触符合物理常识，二是能按文字指令做出踢腿、举手、行走或旋转等指定动作。前者依赖音乐与舞蹈配对，后者依赖文本与动作配对，而同时包含音乐、文本与动作的三元组在大规模上并不存在。论文把长序列切为 4 秒片段，每段对应 120 帧，动作以 319 维表示，覆盖 52 个关节的转动、位移与触地信号，为后续建模统一长度与表示。

现有路线因此被迫二选一。粗粒度路线只用风格标签，例如爵士这类全局提示，它能控制整体氛围，却无法表达向左走、逆时针行走或抬起右腿这类空间与肢体细节。细粒度路线尝试用编辑流水线或离散码本引入文本，但编辑依赖已有分布，难以泛化到未见过的轨迹指令，离散量化又容易把语义动作切成孤立片段，使其与伴奏脱节。

TeMuDance 把矛盾定位为数据集的分离结构。音乐与舞蹈数据有节奏而无文字，文本与动作数据有语义而无音乐。若直接把两类量化动作拼在一起训练，模型更倾向于分段拼接，而非把文字语义自然融入舞蹈律动。在与 TM2D 的对比案例中，顺时针行走一段先出现舞蹈姿态再突然切换为行走转圈，正是这种拼接痕迹。

为此需要回答三个入门问题。第一，如何在没有人工三元组时获得联合监督。第二，如何在加入文本后不破坏已学好的节奏与物理真实感。第三，如何证明文字确实在音乐条件下诱发了目标运动，而非音乐本身偶然产生。全文围绕这三点展开，分别对应运动为桥的检索、冻结主干加控制分支的设计，以及面向任务的运动学成功率度量。

落到执行层面，论文以动作为共享锚点组织两套互不相交的监督。音乐与舞蹈监督取自 FineDance 数据集，包含 14.6 小时配对与 16 种风格。文本与动作监督取自 HumanML3D 数据集，包含 14,616 个动作与 44,970 条描述。2 流在统一空间做对比学习并约束批量均值与协方差，再以余弦相似度补全缺失模态，低置信则置空。检索属于动作到动作的近邻查找，而非文本直连音乐。生成侧冻结音乐主干，仅训练前 \(K\) 个块构成的文本分支输出残差，推理时调节引导强度兼顾节奏与语义，控制效果以有文本与空文本的成功率之差度量。

#### 表示与编码分工

动作表示侧，319 维由三部分相加而成，52 个关节转动转为连续 6 维表示共 312 维，另加 3 维全局位移与 4 维足跟足尖触地信号。音乐侧以预训练音乐基础模型结合波形低层描述子编码为时间对齐特征。去噪器先将输入通道按 7 个身体部位分组建模局部动态，再经融合层捕捉部位间依赖，除重建目标外还引入关节位置、速度加速度与触地约束，并以多任务对齐学习缓解梯度冲突。

#### 分支注入与训练执行

文本侧以文本编码器提取上下文特征并投影为条件嵌入，控制分支镜像主干前 \(K\) 个块并以交叉注意力注入文本，残差经零初始化线性层回加。缺失文本时以检索描述拼接粗粒度风格标签构成复合指令，兼顾细粒度动作与全局风格。主干预训练采用学习率 \(2 \times 10^{-4}\) 与批量 128 训练 1,000 轮，微调采用批量 96 训练 200 轮，推理采用 1,000 步采样与 3 的引导强度，在节奏保真与语义转向之间连续调节。

### 以动作为桥的总体流水线与两阶段学习安排

总体思路分两阶段推进。第一阶段先训练一个仅听音乐跳舞的高质量主干，并将其冻结。第二阶段不再改动主干参数，只训练一个结构镜像的文本控制分支，用残差信号逐层注入冻结解码器。这样节奏与物理先验被保留，语义转向由新增分支承担，避免两者在同一组参数中互相干扰。

在进入联合训练前，先看全流程导引，下图把左右两路数据、中间运动库与右侧生成器放在一张画布中，有助于建立端到端数据流的心智模型。

[![原论文 Figure 2：An overview of TeMuDance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-2.png)

*论文图 2：以动作为中心的全流程示意，从对比对齐到相似度过滤补全，再到冻结主干与文本分支联合去噪（原论文 Figure 2）。*

上图左侧同时处理两类分离数据，文本与动作做一组对比对齐，音乐与舞蹈做另一组对比对齐，两组共享动作编码器。中间的运动库把两类数据索引为可检索集合，通过余弦相似度过滤补齐缺失模态。右侧生成器接收加噪动作序列、音乐序列与文本描述，分别经动作编码器、音乐编码器与文本编码器后进入解码器，最终输出预测动作。

#### 训练时间方向与反向采样的分工

训练时间方向指扩散前向加噪，即从干净动作 \(x_0\) 出发，按递减调度加入高斯噪声得到 \(x_t\)，供去噪器学习重建。反向采样指推理时从噪声出发，用 1,000 步去噪采样逐步恢复动作。两者方向相反，不可混淆，前者用于构造监督，后者决定生成成本。

#### 检索与融合的不同位置

检索发生在训练数据准备阶段，用动作到动作的最近邻查找补齐缺失的音乐或文本。融合发生在生成器内部，用交叉注意力把音乐特征 \(c_M\) 与文本条件 \(c_E\) 同时注入去噪过程。前者解决无三元组可用的问题，后者解决双条件如何共同塑造同一段舞蹈的问题。

### 冻结音乐主干、分层编码与零初始化文本分支

先用一个贯穿全文的具体样本理解张量流。取 1 秒音乐与动作片段，若按 4 秒对应 120 帧换算，1 秒约含 30 帧。每帧动作用 SMPL-X 参数化表示为 319 维向量，具体可按原文算一步，312 维来自 52 关节的连续 6 维旋转表示，3 维为全局根位移，4 维为脚跟与脚尖接触信号，三者相加为 312 ＋ 3 ＋ 4 ＝ 319。于是 1 秒片段的形状约为 30 × 319，4 秒完整训练片段为 120 × 319。

为理解主干结构，先看下图左侧的分层设计与右侧的解码器堆叠，再把 1 秒样本代入其中跟踪形状变化。

[![原论文 Figure 3：Architecture of the music-conditioned diffusion dance generator.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-3.png)

*论文图 3：音乐条件扩散舞蹈生成器结构，左侧分层编码与右侧解码器堆叠共同完成时序建模（原论文 Figure 3）。*

上图中间为舞蹈生成分支，顶部输入为加噪动作 \(x_t\)、音乐特征 \(c_M\) 与时间步 \(t\)。左侧把 319 维按身体部位拆为 7 组，分别为右腿、左腿、右手、躯干、左手、右臂与左臂，每组先经各自线性层，再汇入上身与下身两路门控循环单元，最后由全局编码器融合为隐表示 \(h_t\)。该表示保持帧率不变，仍为帧数 × 隐维度，右侧解码器再对其做自注意力时序建模与对音乐的交叉注意力融合。

#### 损失与参数冻结边界

主干重建目标要求解码器输出 \(\bar{x}_0\) 逼近干净动作 \(x_0\)，另有三项运动学正则分别约束关节位置、速度加速度与脚步接触，聚合为舞蹈目标并用多任务对齐方法稳定联合优化。文本分支复制主干前 \(K\) 个解码器块，每块输出残差 \(\Delta\) 经零初始化线性层注入对应冻结块。零初始化保证微调起点输出为零，生成器在功能上与预训练主干完全一致，随后梯度只更新文本分支与文本编码投影，主干保持冻结。

#### 文本条件的类型与去向

文本编码器采用 BERT 提取上下文特征，再投影为序列长度为 \(N\) 的条件嵌入 \(c_E\)。该嵌入不直接改写动作，而是作为控制分支交叉注意力的键与值，逐层产生残差，驱动去噪轨迹向指定姿态、轨迹、旋转或周期模式偏移。音乐特征始终经主干交叉注意力注入，因此最终动作同时携带节拍结构与文字语义。

### 对比对齐、运动库补全与双流加权微调

对齐阶段需要把两类动作分布拉入同一嵌入空间。音乐与舞蹈流先对音乐与动作序列做时序池化得到全局向量，再经可学习线性投影并做归一化，得到查询与键。训练采用带队列的 InfoNCE 形式，队列保存大量负例动作键，目标是拉近配对样本而推远非配对样本。文本与动作流采用同样形式。公式中的 \(s\) 为对数几率尺度参数的指数形式，属于可学习的温度类标量，原文未给出具体数值，正文不按惯例补充。

仅共享编码器仍不足以弥合分布漂移，FineDance 的舞蹈动作与 HumanML3D 的日常动作在均值与协方差上存在差异。若不约束，两个动作域会在嵌入空间中分离，语义桥随即断裂。原文因此增加桥接正则，要求两域动作嵌入的批均值向量之差与协方差矩阵之差的平方和尽量小，权重为 \(\lambda\)。该项不改变检索逻辑，只让后续最近邻更可比。

为建立检索直觉，先看运动库实例。下图左侧为音乐与舞蹈库，右侧为文本与动作库，中间弧线标注跨库动作相似度。

[![原论文 Figure 4：Illustration of the Motion-Centred Bank.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-4.png)

*论文图 4：运动库跨库检索示例，上方高相似度通过过滤而下方低相似度被拒绝（原论文 Figure 4）。*

上图中上方一对下蹲弯腰动作的相似度为 0.8134，高于接受阈值并以对勾标示，下方一对站立挥手与舞蹈动作的相似度为 0.3491，低于阈值并以叉号标示。阈值对象为跨库动作余弦相似度，比较符为 < 0.8 时以空条件替代，≥ 0.8 时保留检索到的配对模态，其中相等时执行保留动作。按此规则，FineDance 到 HumanML3D 的接受率为 69.15%，空替换率为 30.85%，反向接受率为 89.51%，空替换率为 10.49%。

#### 双流监督与推理时的连续调节

补全后得到两类伪三元组，文本与动作样本配上检索音乐 \(\tilde{c}_M\)，音乐与舞蹈样本配上检索文本 \(\tilde{c}_E\)，后者还会拼接粗粒度风格标签以兼顾细动作与全局风格。微调时联合去噪器在 2 流间交替优化，文本流优化语义控制目标，舞蹈流优化舞蹈保真目标，最终目标为 \(L_{ft} = (1-\lambda_p)L_{text} + \lambda_p L_{dance}\)。推理时调节音乐引导强度可得到纯文本生成、纯音乐生成与联合生成 3 种行为，强度越弱则文本转向越强，强度越强则节拍对齐越好。

### 跨数据集质量、运动学可控增益与引导强度权衡

评测公平性需要先交代前提。音乐质量在 FineDance 测试集与 AIST++ 上分别报告，文本可控性则不用传统文本到动作的排序精度，因为后者在无音乐条件下训练，直接去掉音乐会改变任务分布。原文因此提出运动学基元成功率，做法是对同一音乐与随机种子分别生成有文本提示与空文本两组序列，用确定性谓词判定目标模式是否出现，上报提示成功率、空文本成功率与二者之差即提升值，并在多组独立采样音乐上平均以降低音乐选择方差。

#### AIST++ 上的泛化表现

下表为 AIST++ 上的音乐驱动舞蹈结果，包含动力学与手工两类距离与多样性，以及节拍对齐分数，箭头方向已在表头标明。

| Method | FID𝑘↓ | FID𝑚↓ | Div𝑘↑ | Div𝑚↑ | BAS ↑ |
| --- | --- | --- | --- | --- | --- |
| GT | 17.10 | 10.60 | 8.19 | 7.45 | 0.2374 |
| DanceNet [52] | 69.18 | 25.49 | 2.86 | 2.85 | 0.1430 |
| Bailando [41] | 28.16 | 9.62 | 7.83 | 6.34 | 0.2332 |
| DiffDance [38] | 24.09 | 20.68 | 6.02 | 2.89 | 0.2418 |
| EDGE [44] | 42.16 | 22.12 | 3.96 | 4.61 | 0.2334 |
| LODGE [25] | 37.09 | 18.79 | 5.58 | 4.85 | 0.2423 |
| TeMuDance | 32.14 | 17.62 | 5.92 | 6.23 | 0.2427 |

表中真实参考的动力学距离为 17.10，手工距离为 10.60，仅作分布上限参考。TeMuDance 的动力学距离为 32.14，落后于 DiffDance 的 24.09 与 Bailando 的 28.16，不计真实参考时位列第三。TeMuDance 的手工距离为 17.62，仅次于 Bailando 的 9.62，不计真实参考时位列第二。多样性方面，TeMuDance 的动力学多样性为 5.92，低于 Bailando 的 7.83 与 DiffDance 的 6.02，手工多样性为 6.23，低于 Bailando 的 6.34。节拍对齐方面，TeMuDance 为 0.2427，高于 LODGE 的 0.2423 与 DiffDance 的 0.2418，为展示行中最高。

#### 族级别的可控增益

下表把 8 个基元按姿态、轨迹、旋转与时间四个族聚合，提示成功率与空文本成功率之差即为提升值。

| Family | Prompt% ↑ | Null% | Lift% ↑ |
| --- | --- | --- | --- |
| Pose | 55.00 | 12.50 | +42.50 |
| Trajectory | 75.00 | 15.00 | +60.00 |
| Rotation | 60.00 | 40.00 | +20.00 |
| Temporal | 60.00 | 40.00 | +20.00 |

表中轨迹族提示成功率为 75.00%，空文本为 15.00%，提升为 +60.00%，为四族中最大。姿态族为 55.00% 对 12.50%，提升为 +42.50%。旋转族与时间族均为 60.00% 对 40.00%，提升均为 +20.00%。按基元看，行走移动为 100.0% 对 20.0%，提升为 +80.0%，计算过程为 100.0 减 20.0 等于 80.0 个百分点。踢腿与举手在空文本下均为 0.0%，说明音乐本身几乎不产生这两类姿态，而文字可将其可靠引入。

#### 引导强度与舞蹈质量的此消彼长

下表同时给出有无文本与不同音乐引导强度下的多样性、脚步接触与节拍对齐，以及四族提升值。

| Text | Music | Divℎ↑ | Dance Quality Div𝑏↑ | PFC ↓ | BAS ↑ | Pose | KPS Lift% ↑ Traj. | Rot. | Temp. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | 7.93 | 5.12 | 0.12 | 0.2145 | – | – | – | – |
| 0 | 2 | 8.93 | 6.18 | 0.16 | 0.2160 | – | – | – | – |
| 0 | 3 | 9.15 | 6.89 | 0.19 | 0.2342 | – | – | – | – |
| 1 | 1 | 7.09 | 7.42 | 0.17 | 0.2041 | 47 | 65 | 30 | 20 |
| 1 | 2 | 5.31 | 6.18 | 0.19 | 0.2059 | 42 | 60 | 20 | 20 |
| 1 | 3 | 7.47 | 8.32 | 0.29 | 0.2141 | 35 | 30 | 10 | 20 |

当文本开启且音乐强度为 1 时，姿态、轨迹、旋转与时间提升分别为 47%、65%、30% 与 20%，节拍对齐为 0.2041。当音乐强度升至 3 时，四族提升降为 35%、30%、10% 与 20%，节拍对齐升至 0.2141。无文本且强度为 3 时节拍对齐为 0.2342，高于有文本同强度，说明更强音乐引导改善节拍但压缩语义空间。时间族在三档强度下均为 20%，表明挥手类周期模式对音乐强度相对不敏感。

为对应联合生成的视觉效果，下图给出 3 种条件下的连续帧，其中联合条件明确叠加踢腿指令。

[![原论文 Figure 6：Text–music controllability at inference.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8dc6c7771225/figure-6.png)

*论文图 6：三种推理条件下的生成对比，联合条件在保持舞蹈质感的同时嵌入踢腿语义（原论文 Figure 6）。*

上图上排仅文本条件呈现抬腿与步态变化，中排仅音乐条件呈现舞蹈律动但无明确踢腿，下排联合条件在保持舞蹈连贯的同时于虚线框内出现右腿踢起。底部标注同时包含音乐波形权重与文本描述权重，说明两者共同驱动去噪。该图不支持跨方法数值比较，仅用于展示语义可按帧融入而非切段拼接。用户听测方面，20 名参与者对 12 段音乐与 8 组文本任务打分，TeMuDance 对 Bailando、EDGE、FineDance 与 LODGE 的胜率分别为 85.4%、77.9%、62.5% 与 69.2%，对 TM2D 的编舞连贯性与语义可控性胜率分别为 75.0% 与 61.9%。

### 运动库、分层编码与双流各自隔离出什么因素

消融的目标是分离三个因素，分别为跨库检索先验、分层动作建模与双流平衡。若同时去掉多个组件，则无法归因，因此每次只去掉一项并观察四族提升值的变化。需要强调的是，多因素同变时只报联合差异，不把同一增量重复归因于多个组件。

下表为完整模型与三组消融在四族提升值上的对比，单位均为百分点。

| Setting | Pose ↑ | Traj. ↑ | Rot. ↑ | Temp. ↑ |
| --- | --- | --- | --- | --- |
| Full model | 42 | 60 | 20 | 20 |
| w/o Motion Bank | 25 | 30 | 20 | 0 |
| w/o Hierarchical Encoder | 40 | 35 | 25 | 20 |
| w/o Dual-Stream Strategy | 35 | 20 | 10 | 20 |

完整模型四族分别为 42%、60%、20% 与 20%。去掉运动库后变为 25%、30%、20% 与 0%，四族中下降最明显的是轨迹与时间，说明检索先验对位移类语义最为关键。去掉分层编码器后为 40%、35%、25% 与 20%，轨迹下降最明显而旋转略升，原文解释为分层建模主要帮助复杂位移与上下身协调，该解释对 25% 略高于 20% 给出了方向性说明，但未深入展开为何分层会轻微抑制旋转。去掉双流策略后为 35%、20%、10% 与 20%，轨迹与旋转同时下降，表明单流易偏向文本而损失舞蹈先验。

#### 定性失效与检索质量的对应关系

定性对比中，去掉运动库的模型对旋转指令只做出缓慢不完整的转身，动作缺乏节奏活力。去掉分层编码器的模型虽尝试转身但执行僵硬，上下身协调不足。去掉双流的模型则过度执行文本而舞蹈质感下降。这些现象与上表数值相互印证，检索缺失主要损伤语义与活力，分层缺失主要损伤复杂位移，双流缺失主要损伤平衡。

检索质量本身也有分布证据。过滤前首位检索相似度的中位数在 FineDance 到 HumanML3D 方向为 0.820，平均为 0.816，反向中位数为 0.872，平均为 0.868。结合 0.8 阈值，前向接受 69.15% 而后向接受 89.51%，说明日常动作库更容易在舞蹈库中找到高相似邻居，反之舞蹈动作在日常库中可匹配比例较低。被拒绝样本均以空条件参与训练，避免低置信伪标注污染梯度。

### 假设边界、未验证条件与复现前提

方法的有效性依赖三个假设。第一，动作可作为跨数据集的共享锚点，即相似动作蕴含可迁移语义。若音乐舞蹈与日常动作在速度、幅度或风格上差异过大，余弦相似度将系统性偏低，大量样本被空条件替代，双流退化为接近单流训练。阈值 0.8 下的统计显示了方向差异，由 FineDance 到 HumanML3D 的接受率为 69.15%，反向则为 89.51%，两者分母与难度本就不同。第二，冻结主干已具备足够节奏与物理先验，文本分支只需小幅残差即可转向。若主干本身在新风格上失效，控制分支无法补救底层节拍错误。第三，运动学谓词能代表语义成功，阈值如位移大于 0.25 与肩宽倍数的较大者、转体累积大于 90 度等均为坐标单位下的硬判定，边界附近样本可能因微小抖动改变成败。

未验证范围同样明确。实验未报告长时编舞的漂移情况，4 秒片段如何拼接为长序列、是否需要重叠平滑均未披露。听测仅覆盖 20 名参与者、12 段音乐与 8 组文本任务，未给出置信区间与方差。其中对 Bailando 的胜率为 85.4%，对 FineNet 的胜率为 62.5%，两者对手不同，不可直接比较大小。物理指标中脚步接触并非最优，原文仅称保持有竞争力，未回避该短板。消融中去掉分层编码器后旋转提升为 25%，高于完整模型的 20%，这一例外说明该模块并非在每一族都带来增益，尚未有机制层面的深入分析。

工程选型上，冻结主干加零初始化分支是一种保守而实用的选择。好处是训练初期不破坏生成质量，坏处是文本分支容量受限于复制块数 \(K\)，且推理仍需 1,000 步采样，延迟与显存代价未在原文中量化。训练目标与推理调节方向不同，前者加权 2 流损失，后者连续调节引导强度。调节引导强度时，更强的音乐引导往往伴随更高的节拍对齐但更低的姿态与轨迹提升，而时间族提升稳定在 20%，说明节奏与语义之间需要按任务折中。若要在实时场景部署，需要另行评估蒸馏或少步采样的影响，而这部分在所给材料中没有数据。

复现前提方面，所给材料未见附录之外的代码、权重或数据下载链接，不能声称已公开或可直接运行。可复现部分包括 319 维动作构成、两数据集名称与规模、优化器与学习率、批大小与轮数、阈值 0.8 的过滤规则，以及四族运动学谓词的判定逻辑。附录已给出动作构成、检索分布与谓词阈值的可见原文，可供核对。缺失部分包括投影维度、队列长度、桥接权重与双流权重 \(\lambda_p\) 的具体取值，以及音乐编码器的完整配置，复现时需按原文描述自行补齐并记录偏差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音乐与动作片段均为 4 秒，对应 120 帧，动作评估在 30 帧每秒的 22 关节位置上进行，检索相似度阈值为 0.8，推理扩散步数为 1,000 步。
- **训练与评测数据**：音乐与舞蹈监督来自 FineDance，含 14.6 小时配对音乐与 52 关节三维动作，覆盖 16 种风格；文本与动作监督来自 HumanML3D，含 14,616 段动作与 44,970 条自然语言描述。
- **算力与训练耗时**：原文未披露 GPU 型号数量与整批耗时，仅给出主干训练 1,000 轮、微调 200 轮及批大小分别为 128 与 96 的设置。
- **核心超参数与配置**：主干采用 Adan 优化器，学习率为 2×10⁻⁵ 量级中的 2×10⁻⁴，以重建目标联合关节位置、速度加速度与脚步接触正则训练，推理分类器无关引导强度取 3。
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐或显存占用，仅说明通过调节音乐引导强度可在节奏保真与语义转向之间连续调节。
- **开源产物与协议状态**：所给材料未给出代码仓库、权重下载或演示页面的可验证链接，无法确认是否可直接运行，复现需按正文自行实现。
- **附录与补充材料要点**：所给材料附录明确动作 319 维由 312 维关节旋转加 3 维根位移加 4 维脚步接触构成，检索接受率与运动学谓词阈值分别在附录表格中列出。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FineDance 上手部 FID 为 15.90 低于 LODGE 的 18.36，身体 FID 为 23.41 最低，BAS 为 0.2342 最高，两项多样性领先，节奏保真与真实感兼得。

- 核心优势：以动作为共享锚点对比对齐 FineDance 与 HumanML3D 并检索补伪三元组，冻结主干加零初始化残差分支实现文本转向，避免离散量化割裂。

- 核心优势：8 条提示 KPS 轨迹族 lift 达 +60.0% 姿态族 +42.5%，walk_move 达 100.0% 对空文本 20.0%，三因素直接消融证实动作库与双流必要性。

- 主要短板：AIST++上 FID_k 为 32.14 位列第三落后于 DiffDance 的 24.09 与 Bailando 的 28.16，FID_m 为 17.62 位列第二，动力学与手工多样性均低于 Bailando，FineDance 上 PFC 为 0.19 落后于 FineNet 的 0.12，须以表格为准。

- 主要短板：去掉分层编码器后旋转 lift 为 25 略高于完整模型 20 而轨迹从 60 明显降至 35，正文已说明分层建模帮助复杂位移与上下身协调但未深入解释旋转略升机理，文本控制不报 FID 缺替代分布约束。

- 主要短板：用户研究仅 20 人 12 首音乐与 8 个案无置信区间，检索阈值恰好等于 0.8 的处理及投影维队列长度等复现细节缺失，未覆盖长编舞与端侧实时部署。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
