---
title: "Pitch Estimation and Vocal Melody Extraction with Self-supervised Phase Comparators"
date: 2026-12-14
draft: false
description: "以幅值相位交换构造相位敏感表征，再用改进型 YIN 输出音高与置信度，在干净集接近自监督最优，在跨数据集旋律提取中以有声检出的均衡换取整体准确率，同时付出逐样本推理的高算力代价。"
tags: ["对比学习", "自监督学习", "信号处理", "音高与旋律提取"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自重复相位比较器如何学出音高与置信度"
paper_digest_original_title: "Pitch Estimation and Vocal Melody Extraction with Self-supervised Phase Comparators"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-28"
paper_digest_workbench_source_sha256: "4e651e1f03ae35f2ed8ffe35528b7bc63e56bf411f2221771c820f4a961e78da"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_28.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1SNkUhlgaQAzugsCQpU1hrcYcn6WTM-UQ&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音高与旋律提取"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以幅值相位交换构造相位敏感表征，再用改进型 YIN 输出音高与置信度，在干净集接近自监督最优，在跨数据集旋律提取中以有声检出的均衡换取整体准确率，同时付出逐样本推理的高算力代价。"
paper_digest_reader_sections: [{"heading":"把周期当自重复来测的老路为何被重新捡起","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"幅值相位交换如何造出只认相位的比较器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐样本嵌入经改进型 YIN 怎样变成音高与置信度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三项对比损失如何分工并在哪里截断梯度","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"干净集、跨数据集旋律提取呈现何种此消彼长","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"逐样本算力与未验证场景划出哪些复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Information Science, Academia Sinica, Taipei, Taiwan"],"name":"Li Su"}]
paper_digest_abstract_sha256: "f766cd3e02546a1837065952ac2f89dc03ba3d1ab714cff241214702e2b706d2"
paper_digest_sidecars: {"citation.bib":{"sha256":"d194698a908b5fae8be68020755347e05857fd54861ebb287449a3ec1c42df96","url":"/audio-research-portal/client/papers/2026-12-14/conference-041cd89f0829ebcdb69e320e/citation.bib"},"citation.json":{"sha256":"d065436dc0ed104e07cc3ced14f8862d6de5199a00c205b73b67280d883452d6","url":"/audio-research-portal/client/papers/2026-12-14/conference-041cd89f0829ebcdb69e320e/citation.json"},"citation.ris":{"sha256":"6a410c482da8cd814d502b2f97c41db9994c3511693d3923474af0061cfd2138","url":"/audio-research-portal/client/papers/2026-12-14/conference-041cd89f0829ebcdb69e320e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f2c2d6e61b31fc3b355534028c09982565211ae0d0d377dcdce2fcf3631ffc71","url":"/audio-research-portal/client/papers/2026-12-14/conference-041cd89f0829ebcdb69e320e/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-28"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_28.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1SNkUhlgaQAzugsCQpU1hrcYcn6WTM-UQ&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "12fbc27bce76e7d20bf95408d29ae2f99fb083ae294b462b506d620222d7f8fc"
paper_digest_api_reader_plan_sha256: "a2000293bb487275a16e891292d27095bc90228eaaa8d1997ae66b38abdf987f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "62243b8e7355f72c2388437f14d42ccbab19b1937ffc6a6c8125183fbb0ef3bd"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4ce964fe5707a49135e1140283598c8a9c5f8b3416a8705cce89f31ebe169dee"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "de4bb8f1190adf78a3607015f5738633d903d8ed0eb451ef1207ed0dd280da69"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9ab961949feb2cfd56bee324fd5bfa93b540fed12d92795dbbefe3f9e0b5705d"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"task","id":"task.pitch-melody","label":"音高与旋律提取"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "123f80a46019469eabc17d79752d09cd9cc365b48eb975952681829a09c438a8"
paper_digest_publication_view_derivation_sha256: "713696c584e43f5fd309dd2bff7544ca17f9ffe3411e2e6a44f46cfbef4fb29f"
paper_digest_publication_view_article_sha256: "65165e36da3c571c61d7d34ebdb63776938ae2b389397632a868be89b96c873c"
---

# 📄 自重复相位比较器如何学出音高与置信度

> 英文题目：*Pitch Estimation and Vocal Melody Extraction with Self-supervised Phase Comparators*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-28`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_28.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1SNkUhlgaQAzugsCQpU1hrcYcn6WTM-UQ&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Li Su：Institute of Information Science, Academia Sinica, Taipei, Taiwan

## 📌 核心摘要

**问题与瓶颈：** 基音估计需从单通道波形推断基频或周期，声乐旋律提取还需在复调混音中同时给出主导人声基音与浊音判断。经典自重复路线用自相关函数 (Autocorrelation Function, ACF)、平均幅度差函数 (Average Magnitude Difference Function, AMDF) 与 YIN 等时域自相似度量直接输出基音与置信度，但近年关注度下降。主流监督与自监督路线把恒 Q 变换 (Constant-Q Transform, CQT) 等对数频率特征上的估计做成移调等变回归或可微分信号处理 (Differentiable Digital Signal Processing, DDSP) 逆合成参数估计，常无法自然给出置信度，需外加辅助分支或外部浊音检测模型。由此在复调旋律提取中难以同时保证音高与发声判断的一致性。

**核心思路与方法架构：** 本文与移调等变回归基线的实质差异在于保留时域自重复检测而用自监督学习 (Self-Supervised Learning, SSL) 直接学习样本级相位敏感相似度，推理仍沿用 YIN 型检测函数同时输出基音与置信度。沿一条 44.1 kHz 采样音频取长 4096 个样本帧并在其内随机抽取两个长 2048 个样本子段 x1 与 x2，模型经傅里叶变换交换幅度谱并保留各自相位谱再逆变换得到 x1' 与 x2'，x1 与 x1' 因共享相位谱构成正样本对而 x1 与 x2 因相位随机构成负样本对。一维卷积神经网络 (one-dimensional convolutional neural network, 1D-CNN) 相位比较器 f(·) 把每个子段映射为 384 维嵌入，训练用点积除以温度系数 0.25 的 InfoNCE 型非局部、局部与去噪三项损失联合优化，去噪分支用指数滑动平均 (exponential moving average, EMA) 副本加停止梯度操作使目标侧不更新。推理时对整段音频逐样本输出嵌入序列，用嵌入间欧氏距离计算累积均值归一化差函数并经 4 次次谐波求和得到检测函数，取高于 0.8 倍最大值包络的首个局部峰为基音并以峰值作置信度，浊音判断另用 0.5 阈值。

**关键实验与核心代价：** 在 MIR-1K 干净集音高估计上本文方法原始音高准确率 (Raw Pitch Accuracy, RPA) 为 97.3，低于 PESTO 的 97.7。在同一划分上本文方法原始色度准确率 (Raw Chroma Accuracy, RCA) 为 97.5，低于 PESTO 的 98.0。在 MDB-stem-synth 干净集上本文方法 RPA 为 94.8，低于 PESTO 的 97.0。在 MIR-1K 0 dB 强背景音乐条件下本文全损失模型 RPA 为 82.9，高于 PESTO 的 76.5，但低于 SPICE 的 85.8。在未见集 MIREX05 声乐旋律提取上本文方法整体准确率 (Overall Accuracy, OA) 为 65.4，高于 PESTO 的 62.8 且高于 SPICE 的 56.8。主要代价是为捕捉快变相位需 hop size 为 1 的样本级表示，作者自述计算量为帧级方法的数百倍，未提供实测延迟或吞吐。

**适用边界与深读导览：** 结论在训练与测试同分布干净人声及 MIR-1K 训练的混音增强范围内成立，跨数据集泛化时三者无一致胜者且整体仍低于有监督旋律提取水平。未覆盖极低信噪比、强混响与多声部密集复调下的失效分析，也未验证实时部署可行性。值得深读的线索是相位敏感训练如何让嵌入按自重复聚拢而非按音高或音色聚类，并在浊音召回与误报之间形成不同于对照的平衡，该平衡归因属作者推测而无隔离对照。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SonyCSLParis/pesto> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 把周期当自重复来测的老路为何被重新捡起

#### 时域自重复的物理依据与频域回归转向

经典思路把音高看作信号周期的倒数，对波形与其时移版本构造自相关函数与平均幅度差函数与广义倒谱与 YIN 等检测函数，使函数在等于周期的时延处出现显著峰或谷。输入是一段时域波形，输出是周期估计换算成的音高，外加峰谷显著程度自然给出的置信度。这种物理直觉与周期听觉理论贴合紧密，早期曾主导音高估计的发展，计算过程也直观易于理解。

近年的主流做法把音高估计当作频域模式识别，在语谱图或恒 Q 变换上做模板匹配或监督分类，端到端波形映射也多是直接由原始波形回归音高标签，绕开了波形内部自重复比较的环节。谐波恒 Q 变换与时频双分支与蛇形激活函数与瞬时频率等改进仍围绕周期与频谱与谐波三维展开，但映射目标本身仍是标签回归而非相似度比较。

信号处理视角进一步把周期与频谱与谐波性看作互补的 3 维，早期谐波乘积谱与次谐波求和与谱峰成对评价都在解决特征组合与折中问题。深度学习转向端到端后仍离不开这三维的约束，谐波恒 Q 变换增强输入表征，时频双分支兼顾瞬态与谐波结构，周期性激活函数区分周期与非周期成分，瞬时频率与互相关结合提升前端鲁棒性。这些改进说明前端信号处理仍是神经音高检测的重要组成。

#### 置信度缺口与任务边界界定

自监督的新分支一是学习对数频率特征的变调等变表征，将输入变调后要求表征对应平移，从而把问题化为参数回归，二是用可微数字信号处理的神经合成器做逆合成，以重建音频来反推音高合成参数。两类做法都不易直接给出置信度的副产品，往往需要额外分支估计置信度或依赖外部有声检测模型，这在需要同时判断有声与无声的人声旋律提取中尤为不便。

本文要解决的输入输出很明确，输入为单通道音乐音频，输出为每一时刻的主导音高与对应的音高置信度，置信度再经阈值转化为有声或无声判决，从而支撑复调音乐中的人声旋律提取。训练阶段的方向是前向对比学习加波形混合去噪，推理阶段是前向的时域检测函数峰值选取，全程不含扩散式反向采样，也不做跨曲检索与特征融合，检索与融合的混淆在此不成立。

比较条件的区分同样关键，音高估计只关心有声帧的音准，原文将置信度阈值置为 0 并视全部帧为有声，只报告原始音高准确率与原始色度准确率。旋律提取则必须评价有声检测，原文统一采用 0.5 作为有声判决阈值，同时报告阈值为 0 时的音高与色度准确率上限，以分离音准误差与有声判决误差，评价工具为公开旋律评价模块。

统计与物理瓶颈集中在三处，一是相位随时间快速变化，随机采样很难采到相位相同的正样本对，二是幅值谱变化缓慢而相位谱是否相同取决于截取间隔是否为周期的整数倍，三是背景伴奏会污染周期结构并干扰有声判决。传统检测函数直接算在原始波形上时峰形杂乱，监督回归又缺少置信度，这正是本文用可学习的相位比较器替代固定相似度量的动机。相位比较器的用途是判断两个短时片段相位是否一致，一步运算是将编码器输出的表征做内积比较，相位相同则相似度高，相位不同则相似度低。

### 幅值相位交换如何造出只认相位的比较器

训练数据的构造从长音频中随机截取帧与子段开始，原文设定帧长 \(L\) 为 4096 个样本，子段长 \(N\) 为 2048 个样本，两个子段 \(x_{1}\) 与 \(x_{2}\) 的中心间隔小于 \(L\) 减 \(N\)。在准周期假设下，两者的幅值谱近似相等，相位谱仅当间隔为周期整数倍时才近似相等。直接学这种自重复等价于学两个时刻相位表征是否相同，但相同相位难以采样得到。

#### 分段与混合的版式安排

下图把上述截取与增强放在同一时间轴上展示，上方为含伴奏的混合信号，中部为原始人声上的邻近取窗，下方为交换前后的波形叠合，箭头标出相位与幅值的来源与合成公式，阅读时先看方框交叠关系再看箭头指向。

[![原论文 Figure 1：An illustration of audio signal segmentation and magnitude–phase swapping.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5eaa25aebae/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5eaa25aebae/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页）。

*论文图 1：音频分段与幅值相位交换示意，上方为含伴奏混合，下方对比交换前后波形形状（原论文 Figure 1）。*

图中上方方框标出混合帧 \(\tilde{x}_{1}\)，橙色实线为含伴奏混合，灰色虚线为对应人声，中部蓝色波形上两个交叠方框分别为 \(x_{1}\) 与 \(x_{2}\)，下方方框内绿色为 \(x_{1}\) 而红色为 \(x_{1}^{\prime}\)，两者几乎重合而仅有细微起伏。从 \(x_{1}\) 引出的 \(\Phi_{1}\) 与从 \(x_{2}\) 引出的 \(|X_{2}|\) 汇入 \(x_{1}^{\prime}=F^{-1}(|X_{2}|e^{j\Phi_{1}})\)，直观说明新信号保留自身相位而借用对方幅值。

#### 一秒信号的张量走向

幅值相位交换的数学含义是取各自傅里叶谱的幅值谱与相位谱交叉组合后再逆变换，\(x_{1}^{\prime}\) 用自身相位谱配对方幅值谱，\(x_{2}^{\prime}\) 反之。在准周期假设下这只是弱变形，波形形状基本保留，因此 \(x_{1}\) 与 \(x_{1}^{\prime}\) 因共享相同相位谱而构成正样本对，\(x_{1}\) 与 \(x_{2}\) 因相位随机而构成负样本对。模型 \(f\) 被要求仅当相位相同时输出相同表征，这就是相位比较器的训练目标。

以 1 秒输入贯穿全文为例，44.1 kHz 下 1 秒对应 44,100 个样本，先按 4096 个样本分帧再在帧内取 2048 个样本的子段送入一维卷积网络。网络先用感受野为 128 的步进卷积抓长程依赖，再经 2 个卷积块细化局部特征，每个块内含两个核长为 64 的卷积加 LeakyReLU 与残差连接，展平后经全连接映射到维度 \(D\) 为 384 的嵌入。训练时批大小 \(B\) 为 1024，推理时以步长为 1 逐样本输出，1 秒对应 44,100 行 384 列的表征矩阵，未披露的展平中间维度按原文未披露处理。

### 逐样本嵌入经改进型 YIN 怎样变成音高与置信度

推理端不重新训练分类器，而是把学到的逐样本嵌入 \(\hat{z}\) 当作更干净的波形来做时域自重复检测。原文采用 YIN 的累积均值归一化二范数差函数，在时刻 \(t\) 比较以 \(t\) 为中心、前后各错开约 \(\delta\) 一半的两个嵌入向量，得到距离 \(d_{t,\delta}\) 再除以 1 至 \(\delta\) 的累积均值得到归一化值。最长时延 \(A\) 为 4096 个样本，再对 \(h\delta\) 做 \(H\) 为 4 的子谐波求和得到最终检测函数，峰越高表示周期越显著。

#### 五层子图的纵轴与峰形差异

下图取自 MIR-1K 中编号为 abjones_1_03 的片段在 4.67 秒处，横轴统一为样本序号 0 至 2048，五层自上而下依次为原始波形、自相关、广义倒谱、原始波形改进型 YIN 与表征改进型 YIN，纵轴量级各不相同，读数时须按各子图左侧刻度理解，不可跨子图比较绝对高度。

[![原论文 Figure 2：Raw waveform and PDFs of a segment at the 4.67 second from ‘abjones_1_03.wav’ of the MIR-1K dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/06e2e471f1fd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/06e2e471f1fd/figure-2.png)

*论文图 2：同一片段五层波形与检测函数对比，最底层为相位比较器表征的改进型 YIN 输出（原论文 Figure 2）。*

最上方原始波形幅值约在负 0.1 至 0.1 间起伏，第二层自相关在零时延附近高达 20 以上并在周期处有多个高度递减的峰，第三层广义倒谱基底毛刺多而周期峰相对矮小，第四层原始波形改进型 YIN 同样出现多个局部极大，唯有最底层基于相位比较器表征的曲线在周期整数倍处呈现单一尖锐峰且谷底平滑。该单一峰形意味着后续只需找第一个高于阈值的局部峰即可确定基音周期，阈值取为 \(\theta\) 等于 0.8 倍的每时刻峰值最大值。

#### 峰 picking 与有声判决的执行路径

对每一时刻 \(t\)，方法在检测函数上从小到大扫描时延 \(\delta\)，取第一个高于 \(\theta\) 的局部峰对应的周期换算为音高，并以该峰值作为音高置信度。音高估计评测时将置信度阈值设为 0，即假设全部帧为有声而只看音高对错，旋律提取评测时将阈值设为 0.5，超过该值判为有声，否则判为无声，同时报告阈值为 0 时的有声无关准确率作为上限参考。逐样本步长为 1 是算力代价的根源，原文定性指出其约为帧级方法的数百倍。

### 三项对比损失如何分工并在哪里截断梯度

#### 非局部与局部对比的分工

批量构造先明确对象，编码器一次处理批量子段，批量大小为 1024，子段长度为 2048 个样本，输出表征维度为 384。同一长音频内邻近采样的两个子段记为原始对，经幅值相位交换生成的对应信号记为增强对。相位谱相同者定为正样本对，相位随机不同者定为负样本对，划分依据只与相位是否相同有关而与音高标签无关。

准周期假设是正负划分的前提，原文假定邻近两窗的幅值谱缓慢变化而近似相等，相位谱是否相等则取决于间隔是否为周期的整数倍。由于相位快速变化而难以直接采到同相位样本，交换操作保留各自相位而互换幅值，弱变形后波形形状基本保持，从而稳定构造同相位正样本对。取窗中心间隔小于长窗与子段之差，保证两窗来自同一准周期上下文。

非局部对比损失把同一相位的原始子段与交换子段拉近，把批量内其他样本推远，采用带温度 \(\tau\) 为 0.25 的信息噪声对比估计形式，分母在整个批量 \(B\) 上求和。该损失的用途是建立全局可分的相位表征，一步运算是将锚点表征与正例表征的内积除以温度后做归一化指数，再与批量内全部候选的归一化指数比较。

局部对比损失仍以 \(z_{1}\) 为锚点、以 \(z_{1}^{\prime}\) 为正例、以同段另一位置的 \(z_{2}\) 为负例，但分母只在同段取出的两个子段上求和，从而强制模型对邻近相位差异保持敏感。该损失的用途是抑制邻近不同相位的混淆，一步运算是将锚点与同段正例的相似度与锚点和同段负例的相似度放在两项分母内直接竞争。

#### 去噪混合与优化冻结边界

去噪损失处理背景伴奏干扰，先按加权混合生成增强信号，混合式为增强信号等于人声加权与伴奏加权之和再归一化，权重为 \(\beta\)。含伴奏训练时 \(\beta\) 服从均值为 0 方差为 1 的正态分布，干净训练时不启用该混合。增强分支的表征被要求接近原始分支经指数滑动平均得到的表征，滑动平均衰减率为 0.995，且平均分支外套停止梯度操作，梯度只流经增强分支与主编码器，避免自监督坍缩。

总损失为三项在 \(z_{1}\) 与 \(z_{2}\) 两侧的平均，每侧各占二分之一权重，非局部项与局部项与去噪项共同约束同一编码器。优化与冻结边界很清晰，可训练参数量为 2.52 M 的一维卷积编码器参与梯度更新，指数滑动平均得到的影子编码器不接受梯度，去噪项中的停止梯度进一步截断反向路径。

编码器结构先用大感受野步进卷积捕捉长程依赖，感受野为 128，再堆叠 2 个卷积块细化局部特征，每块内含两层核长为 64 的一维卷积并配泄漏修正线性单元激活，且块内带残差连接。特征展平后经全连接层映射到输出，上述可训练部分参与梯度更新而影子分支冻结，训练与推理在此分开，推理不再做对比学习。

训练采用自适应矩估计加权衰减优化器，学习率为 \(1\mathrm{e}-3\)，权重衰减为 0.05，梯度裁剪范数为 1.0，余弦衰减加 8 轮热身，共 80 轮，批量大小为 1024 以稳定对比估计。干净音高评测的模型在各自数据集上无伴奏增强训练，旋律提取用的模型则在 MIR-1K 数据集上以三项损失联合训练。推理时对逐样本表征计算累积均值归一化差分并做 4 次子谐波求和，阈值取为 0.8 倍当帧峰值最大值。

### 干净集、跨数据集旋律提取呈现何种此消彼长

评测协议先讲公平性前提，MIR-1K 为 1,000 段中文业余演唱，每段约 4 秒至 13 秒共约 2.5 小时，MDB-stem-synth 为 230 条合成独奏干声，每条多为 3 分钟至 5 分钟共 15.56 小时。旋律提取另用 ADC2004 的 12 首、MIREX05 的 9 首与 MedleyDB 人声子集的 12 首，并剔除无 vocal 内容。指标中 RPA 为有声帧中误差在正负 50 音分内的比例，RCA 为映射到 chroma 后放宽八度错误的比例，VR 为有声召回，VFA 为无声帧中误判为有声的比例，OA 为全部帧上有声与音高都正确的比例，方向均为 RPA 与 RCA 与 VR 与 OA 越高越好而 VFA 越低越好。下表为干净集结果，表头已给出数据集与指标划分。

| Model | RPA | MIR-1K RCA | MDB-stem-syn RPA | RCA |
| --- | --- | --- | --- | --- |
| Proposed | 97.3 | 97.5 | 94.8 | 95.4 |
| PESTO† | 97.7 | 98.0 | 97.0 | 97.1 |
| CREPE† | 97.5 | 98.0 | 97.1 | 97.3 |
| pYIN | 89.1 | 89.3 | 81.3 | 83.2 |

表后先看干净同集训练测试的对照，在 MIR-1K 上本文方法 RPA 为 97.3%，RCA 为 97.5%，基线 PESTO 的 RPA 为 97.7%，RCA 为 98.0%，监督基线 CREPE 的 RPA 为 97.5%，RCA 为 98.0%，经典基线 pYIN 的 RPA 为 89.1%，RCA 为 89.3%。在 MDB-stem-synth 上本文方法 RPA 为 94.8%，RCA 为 95.4%，PESTO 的 RPA 为 97.0%，RCA 为 97.1%，CREPE 的 RPA 为 97.1%，RCA 为 97.3%，pYIN 的 RPA 为 81.3%，RCA 为 83.2%。同一划分下本文方法明显高于 pYIN，但在 MDB 上与 PESTO 和 CREPE 存在约 2 个百分点的差距，未能逐项取胜。

#### 有声无关上限与阈值 0.5 下的权衡

下表为以 MIR-1K 训练后直接测四组数据的旋律提取结果，包含阈值为 0 时的有声无关 RPA0 与 RCA0，以及阈值为 0.5 时的 RPA 与 RCA 与 VR 与 VFA 与 OA。RPA0 与 RCA0 可视为音高本身的上限，阈值为 0.5 后的 RPA 与 OA 则同时惩罚有声误判，读数时须区分分母是全部有声帧还是全部帧。

| Model | RPA0 | RCA0 | RPA | RCA | VR | VFA | OA |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  | MIR-1K (seen) |  |  |  |  |
| Proposed | 82.9 | 86.5 | 78.0 | 80.3 | 85.9 | 42.7 | 71.4 |
| PESTO | 76.5 | 80.2 | 75.1 | 78.7 | 93.5 | 74.2 | 60.6 |
| SPICE | 85.8 | 86.1 | 76.7 | 76.7 | 81.9 | 25.4 | 75.8 |
|  |  |  | ADC2004 (unseen) |  |  |  |  |
| Proposed | 73.7 | 78.6 | 69.2 | 72.7 | 83.8 | 66.8 | 64.1 |
| PESTO | 76.9 | 81.6 | 72.6 | 76.7 | 90.4 | 71.9 | 67.4 |
| SPICE | 55.8 | 57.7 | 50.3 | 51.1 | 64.8 | 30.3 | 54.0 |
|  |  |  | MIREX05 (unseen) |  |  |  |  |
| Proposed | 74.6 | 77.8 | 69.9 | 71.7 | 81.9 | 49.9 | 65.4 |
| PESTO | 70.3 | 72.7 | 68.6 | 70.9 | 87.4 | 63.0 | 62.8 |
| SPICE | 55.6 | 57.2 | 51.7 | 52.3 | 65.4 | 24.6 | 56.8 |
| MDB-vocal (unseen) |  |  |  |  |  |  |  |
| Proposed | 47.3 | 57.3 | 41.7 | 48.9 | 68.0 | 47.1 | 46.8 |
| PESTO | 49.3 | 57.1 | 48.3 | 55.8 | 91.6 | 75.6 | 37.7 |
| SPICE | 55.6 | 57.2 | 29.9 | 31.4 | 45.1 | 29.6 | 49.1 |

表后逐组解释可见的此消彼长，在被见过的 MIR-1K 上本文方法 RPA0 为 82.9%，RCA0 为 86.5%，RPA 为 78.0%，RCA 为 80.3%，VR 为 85.9%，VFA 为 42.7%，OA 为 71.4%，PESTO 的对应七项为 76.5%，80.2%，75.1%，78.7%，93.5%，74.2%，60.6%，SPICE 的对应七项为 85.8%，86.1%，76.7%，76.7%，81.9%，25.4%，75.8%。在未见过的 ADC2004 上本文方法 OA 为 64.1% 而 PESTO 为 67.4%，在 MIREX05 上本文方法 OA 为 65.4% 而 PESTO 为 62.8% 且 SPICE 为 56.8%，在 MDB 人声集上本文方法 OA 为 46.8% 而 SPICE 为 49.1% 且 PESTO 为 37.7%。行为模式是 SPICE 的 VFA 更低但 VR 也更低，PESTO 的 VR 更高但 VFA 也更高，本文方法居中，尚无方法在全部指标上一致最优，且原文指出仍低于有监督与半监督旋律提取，消融中信噪比逐档数值因本轮未完整展示而不引用。

### 逐样本算力与未验证场景划出哪些复现前提

#### 逐样本计算的代价与假设边界

最大的代价来自为捕捉快速变化的相位而坚持逐样本表征，步长为 1 意味着 1 秒 44.1 kHz 音频的 44100 个时刻都要输出 384 维向量，并计算最长 4096 个样本的时延距离与 4 次子谐波求和。原文定性给出约为现有帧级检测方法数百倍的计算量，未披露每秒处理时长与显存占用实测，因此在实时或端侧部署前须先实测吞吐与缓存，不可按帧级经验外推。

假设边界同样明确，准周期与幅值缓变假设依赖邻近取窗，间隔超过周期结构稳定范围或伴奏过强时相似度不再可靠。推理采用的累积均值归一化差分与子谐波求和只增强基频周期的显著性，并不重建缺失的周期结构，强干扰下仍需依赖去噪损失学到的鲁棒表征。训练与推理方向在此分离，训练做对比学习与混合去噪，推理只做前向检测与峰值选取。

隐空间可视化显示嵌入按波形形状各自孤立而非按音高或歌手聚类，19 位歌手的轨迹多为光滑孤立环而原始波形轨迹纠缠变形。该观察来自每位歌手抽 1 个文件、每文件取 5 个有声子段的降维投影，属于定性诊断而非可比指标。非局部对比损失拉开不同轨迹间距离，局部对比损失抑制单条轨迹内自交，将同幅值而异相位的信号推开，使嵌入与其自身重复聚拢而非与音高或音色聚拢。

#### 损失分工与峰值判决的执行衔接

三项损失各有分工，非局部对比损失在整个批量内区分不同相位，局部对比损失只在同一长段内取出的两个子段之间构成一正一负，迫使表征对邻近相位差异敏感。去噪损失把含伴奏混合信号的表征拉向指数滑动平均教师的停止梯度表征，混合权重 \(\beta\) 服从标准正态分布，教师衰减率为 0.995，温度系数为 0.25，三项损失对两侧分支取平均后相加。

推理侧不再做对比学习，而是把逐样本嵌入送入累积均值归一化差分函数，再对 4 次子谐波求和得到基频显著性函数并取 1 减归一化距离的形式。每一时刻取首个高于阈值的局部峰为音高估计，峰值即为置信度，阈值 \(\theta\) 取该时刻最大值的 0.8 倍。该设计把训练学到的相位相似度转化为可判决的周期峰，置信度天然来自相似度峰高而无需额外分支。

#### 复现前提与公开物说明

复现前提须区分数据与超参与阈值 3 件事，数据层面需按原文划分使用 MIR-1K 数据集与 MDB 茎干合成集及三个外部旋律集并剔除无人声内容。其中 MIR-1K 数据集为约 2.5 小时的 1000 段中文演唱，MDB 茎干合成集为 15.56 小时的 230 条合成独奏，外部旋律集按文献常用划分取 ADC2004 的 12 首与 MIREX05 的 9 首与 MedleyDB 人声子集的 12 首。超参层面需固定 44.1 kHz 采样与 4096 个样本的长窗与 2048 个样本的子段与 384 维输出与温度 0.25 与 80 轮等配置。

阈值相等时的动作须与原文一致，音高估计取 0 而视全部帧为有声，旋律提取取 0.5 判有声并同时报告取 0 时的上限，以分离音准与有声判决误差。公开物层面原文给出作者仓库链接而评测依赖的实现为论文引用的第三方链接，所给材料仅能确认论文提及该第三方链接，不构成对作者仓库已开源的证明。复现时应先核对代码版本与权重提供状态再谈运行，所给材料未见附录，也未见可核验的演示试听页，缺失部分不视为论文技术缺陷。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 44.1 kHz，帧长 4096 个样本，子段长 2048 个样本，嵌入维度 384，最长时延 4096 个样本，子谐波数 4，检测阈值为峰值最大值的 0.8 倍，旋律提取有声判决阈值为 0.5，音高估计时阈值取 0，推理为逐样本步长 1。
- **训练与评测数据**：训练与评测沿用 MIR-1K 约 2.5 小时中文业余演唱 1,000 段，MDB-stem-synth 约 15.56 小时 230 条合成独奏干声，旋律提取另用 ADC2004 12 首，MIREX05 9 首与 MedleyDB 人声子集 12 首并剔除无 vocal 内容，采样率 44.1 kHz。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，未披露整批训练耗时，仅说明批大小 1024 下训练 80 轮并采用 TensorFlow 2.19.0 与 Keras 3.13.2 实现。
- **核心超参数与配置**：温度 0.25，批大小 1024，80 轮，AdamW 学习率 0.001，权重衰减 0.05，梯度裁剪范数 1.0，余弦衰减加 8 轮热身，指数滑动平均衰减率 0.995，参数量 2.52M，一维卷积大感受野 128 与核长 64 堆叠块加残差与全连接映射。
- **推理速度与部署开销**：参数量 2.52M，逐样本表征加最长时延 4096 与 4 次子谐波求和，原文定性说明算力为帧级方法数百倍，未披露 RTF 与 TTFA 与显存实测。
- **开源产物与协议状态**：原文写明实现代码位于作者给出的仓库链接，评测中用到的 PESTO 与 SPICE 为论文引用的公开实现，所给材料未验证这些链接当前是否可达，未说明权重下载与一键运行状态。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：0 dB 强噪声下全损失模型 RPA82.9% 显著高于 PESTO 的 76.5% 且消融证实 Lde 是鲁棒性主导因素。

- 核心优势：未见集 MIREX05 上 OA65.4% 同时超越 PESTO 的 62.8% 与 SPICE 的 56.8% 具零样本泛化亮点。

- 核心优势：幅度谱相位谱交换构造共享相位正样本对并以非局部局部去噪三项 InfoNCE 损失联合优化机制清晰。

- 主要短板：干净同分布主指标全面落后基线如 MIR-1K RPA97.3% 低于 PESTO97.7% 及 MDB RPA94.8% 低于 97.0%。

- 主要短板：第 5.3 节文字称 MIR-1K 上 RPA/RCA/VR/OA 占优与表 3 中 SPICE OA75.8% 高于 71.4% 存在表文矛盾。

- 主要短板：样本级 hop size 为 1 致数百倍于帧级方法计算负荷且未提供任何延迟吞吐硬件实测难以落地。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
