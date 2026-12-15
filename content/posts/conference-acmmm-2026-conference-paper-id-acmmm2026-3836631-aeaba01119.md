---
title: "Beyond Speech: Dual-Domain SSL Fusion for Unified All-Type Audio Deepfake Detection"
date: 2026-12-14
draft: false
description: "未知类型下统一真伪判决的问题，双域层加权与词元融合方法，评测集 95.58% Macro-F1 第二名的证据与语音瓶颈及保守精修代价"
tags: ["模型融合", "自监督学习", "音频深度伪造检测"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双域自监督融合的全类型音频伪造检测"
paper_digest_original_title: "Beyond Speech: Dual-Domain SSL Fusion for Unified All-Type Audio Deepfake Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836631"
paper_digest_workbench_source_sha256: "2b83fddcf8d0e6632dc475f7e00bba49e7f14652bb6e82c80e77e10c0a748009"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836631"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.29021v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "未知类型下统一真伪判决的问题，双域层加权与词元融合方法，评测集 95.58% Macro-F1 第二名的证据与语音瓶颈及保守精修代价"
paper_digest_reader_sections: [{"heading":"未知类型下单次二分类为何比按类型分流更难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双域互补与统一核心检测流程全览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"层加权融合、词元拼接与统计池化的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五折划分、优化配置与保守精修门控","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测集对照与嵌入分布诊断","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China"],"name":"Cunhang Fan"},{"affiliations":["State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China"],"name":"Junqin Cao"},{"affiliations":["Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China"],"name":"Tian Gao"},{"affiliations":["Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China"],"name":"Zhipeng Xie"},{"affiliations":["Key Laboratory of Aerospace, Information Security and Trusted, Computing, Ministry of Education, School of Cyber Science and Engineering, Wuhan University, Wuhan, Hubei, China"],"name":"Jun Xue"},{"affiliations":["State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China"],"name":"Zhao Lv"},{"affiliations":["University of Science and Technology of China, Hefei, Anhui, China"],"name":"Xin Fang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b6e2a66167360fa7bc960076f8e5b7774e0032e9ac6cfd9348e71669d3916a1d","url":"/audio-research-portal/client/papers/2026-12-14/conference-aeaba011199c780c20810adb/citation.bib"},"citation.json":{"sha256":"5fe8bad9681b3738b821e552906242134d6b0565d684c1ce279d754d6f64243d","url":"/audio-research-portal/client/papers/2026-12-14/conference-aeaba011199c780c20810adb/citation.json"},"citation.ris":{"sha256":"4f88ffced3fbe3dca7add9be3d37aaf88b7c8bc7569f43f330d6ca8a724b50b0","url":"/audio-research-portal/client/papers/2026-12-14/conference-aeaba011199c780c20810adb/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c409ad036ad12b99d83a1e7b12c43fbbe1188a835dfa2bc450573900964e7716","url":"/audio-research-portal/client/papers/2026-12-14/conference-aeaba011199c780c20810adb/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836631"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836631"
paper_digest_conference_doi: "10.1145/3767308.3836631"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836631"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.29021v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "166b8c83114a89a59b6f1f967b4980743b6e306815250fb0b2daa457ddbfc279"
paper_digest_api_reader_plan_sha256: "e347f8f6482e1d364946e3279399f4c8b08a769fbf4d5423aba849186c9a407c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d6425a331db49ac0c54b2548c0c1c607858125fab7bb0df6f6de2546b06b449f"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "be0fd30ebaf6671efc9dd0e17089a6f1cbebb62c08473f423af32e353aaa1bdb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3b016247025a5954b19a7e2174f5f71ddcb1431a98d2d6c416629747d0198c3f"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "50f4a41b5d685cf7c641df37f8ac70e9b5be957456e92bae1b7d07df795da8ca"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "模型融合"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 双域自监督融合的全类型音频伪造检测

> 英文题目：*Beyond Speech: Dual-Domain SSL Fusion for Unified All-Type Audio Deepfake Detection*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836631`
> DOI：`10.1145/3767308.3836631`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836631) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.29021v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Cunhang Fan：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Junqin Cao：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Tian Gao：Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China
- Zhipeng Xie：Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China
- Jun Xue：Key Laboratory of Aerospace, Information Security and Trusted, Computing, Ministry of Education, School of Cyber Science and Engineering, Wuhan University, Wuhan, Hubei, China
- Zhao Lv：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Xin Fang：University of Science and Technology of China, Hefei, Anhui, China

## 📌 核心摘要

**问题与瓶颈：** 统一全类型音频深度伪造检测要求对输入片段输出单一真假二分类判决，输入可能是语音、环境声、歌声或音乐，且推理时音频类型未知。语音中心路线偏向发音与语言结构，难以覆盖声学事件、音色与时间结构中的非语音伪造痕迹。显式按类型分流再选路的方案依赖中间类型预测，一旦类型判错会连带污染真假判决，因此需要在类型未知条件下建立跨域共享的二分类真实性空间，而非识别音频类别本身。

**核心思路与方法架构：** 与 EAT-large 单流基线相比，本文增量是并行引入波形输入的语音自监督表示并在同一真实性目标下联合优化，保留类型无关主路径，仅对可确认语音子集做保守修正。沿一条 4 秒音频样本追踪，时频谱图送入 EAT-large 通道，原始波形送入 wav2vec 2.0 XLS-R-300M 通道，两路各有 24 层 Transformer 隐状态经可学习层权重加权融合，得到长度分别为 \(T_E\) 与 \(T_X\) 的令牌序列。两序列沿令牌维度拼接为统一特征池，不做帧级对齐与跨流归一化，再经共享 SwiGLU 门控投影送入多头注意力统计池化。该池化估计各头时间注意力权重，再拼接加权均值与加权标准差形成话语级表示，最后由 MLP 二分类头输出真假对数几率。训练时两路自监督前端均以 1e-6 学习率微调而非冻结，新分类头以 1e-5 学习率更新。推理时采用 5 段 4 秒裁剪平均，仅当辅助类型头与冻结 Whisper-large-v3 转写同时指示可识别语音时才额外平均语音精修器，否则维持双流主路径输出，并以 0.5 固定阈值作用于真实类概率，原文未说明恰好等于 0.5 时的归属。

**关键实验与核心代价：** 在进展集平均 Macro-F1 上，S1 系统的 92.31% 高于无增强 S1 变体的 81.10%，原文将其归因于 RawBoost 算法 5。在同一配置 1 划分下，S2 系统的 94.55% 高于硬类型路由基线 S6+S7+S8 的 91.46%。在同一配置下，S5 系统的 94.45% 略低于 S2 系统的 94.55%，表明辅助类型头未提升单机分数。在评估集平均 Macro-F1 上，最终融合系统的 95.58% 高于 S2 系统的 94.44%，原文报告增益为 1.14 个百分点，且分布在四个类型而非仅语音，原文结论另报告高出基线 20.30 个百分点。本文为二分类检测任务，未涉及人工主观听测与 UTMOS、DNSMOS 等神经代理指标对比。推理侧 5 裁剪平均与条件精修增加了计算量，原文未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论成立前提是 AT-ADD Track 2 的四类混合评测与类型未知推理约束，以及保守门控仅覆盖双线索一致的语音子集，未覆盖未见生成器、实时通信与阈值重调等部署场景，原文亦未提供可试听演示页。值得深读的线索是层权重分工、令牌池注意力分配与保守门控如何在不引入类型依赖路由的前提下维持跨域二分类稳定性。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 未知类型下单次二分类为何比按类型分流更难

#### 未知类型下的二分类任务

近年语音合成、环境声生成、歌声合成与音乐生成显著提升了合成音频的真实感与可及性，音频伪造检测因此须走出单一语音防欺骗，覆盖环境声、歌声与音乐等异构内容。AT-ADD Track 2 把这一需求形式化为全类型检测，输入片段可能属于语音、环境声、歌声或音乐中的任意一种，推理时类型未知，系统仍须给出唯一的真实或伪造二分类判决。类型信息只用于诊断分析，不是预测目标，检测器须在未知类型下保持稳定的真伪分界面，这与识别音频类别本身不同。

语音方向已通过 ASVspoof 与 ADD 系列建立受控评测，发展出频谱与波形系统、图注意力网络以及基于语音自监督表示的域泛化方法。语音自监督模型能够提供说话人、音素与语言层面的表示，通用音频自监督模型则擅长声学事件与背景场景，歌声与音乐研究进一步揭示了声乐生成与合成音乐痕迹。这些路线通常假设领域固定，单独使用难以跨域稳定，显式按类型分流还会让二分类正确性受制于中间类型预测的正确性，因此不能简单复用语音专用阈值或单一前端。

原文因此把两类自监督表示组织到同一检测器。EAT-large 以时频特征为输入，提供宽带声学与事件级表示，wav2vec 2.0 XLS-R-300M 以原始波形为输入，提供波形级、声带相关与语音敏感表示，两者均包含 24 个变换器层。两路不做各自独立判决，而是被优化到同一个共享二分类真实性空间，层加权允许各自选择不同的抽象层级，词元拼接保留各前端原生顺序而不强求帧级对应，统一池化与分类再完成真实或伪造判决。

#### 评测口径与多层痕迹

官方指标先对每种音频类型分别计算二分类 Macro-F1 （宏平均 F1 分数），再对语音、环境声、歌声与音乐 4 种类型的分数取算术平均得到总分。这种宏平均让每种类型各占 1/4 权重，而非把全部样本混合后按样本量加权。提交系统对每个片段只产生一个类型无关的真实性判决，类型分数仅用于支撑评测与诊断，判决本身不依赖测试时类型标签，任何单类型的突出表现都不能替代四类均衡。

从信号角度看，伪造痕迹可能出现在语言、声带振动、声学事件、音色或时间结构的不同抽象层级。变换器底层保留局部声学与频谱细节，中层编码音素或事件级模式，高层偏向抽象语义，仅用最后一个变换器层会丢弃有用线索。低层、中层与高层的选择须由数据驱动，这正是层加权需要学习的抽象层级分工，为后续统一池化保留多级证据。

挑战提交保留统一检测器对所有样本始终激活，只在两个辅助线索一致认为存在可识别语音时才叠加语音专用精修。类型分类头给出语音判断与冻结语音识别给出非空转写同时成立才引入精修，否则维持统一路径。这一保守策略不替代共享判决，既利用类型敏感线索，又避免把主判决交由显式分流决定，避免分流传播类型预测错误。

#### 融合执行过程与池化统计作用

两路层融合结果沿时间方向拼接为统一特征池，保留各自原生顺序而不要求两路词元一一对应，避免为特征维度拼接虚构对应关系。共享门控非线性投影作为组合池后的首个学习变换，先增强有用响应并抑制次要激活。多头注意力统计池化在完整序列上归一化时间权重，不同注意力头可侧重不同来源与时间区域，加权均值刻画主导判别线索，加权标准差反映所选词元在融合序列上的起伏程度，两者拼接后由多层感知分类头给出真实或伪造判决，维持单一类型无关主路径。

### 双域互补与统一核心检测流程全览

#### 互补前端与层加权分工

核心检测器对所有输入走同一条类型无关路径。EAT-large 与 wav2vec 2.0 XLS-R-300M 作为互补自监督特征源，前者以时频特征为输入，提供宽带声学与事件级表示，后者以原始波形为输入，提供波形级、声带相关与语音敏感表示。两者不是各自独立判决，而是被优化到同一个共享二分类真实性空间，再经统一池化与分类输出真实或伪造。两路各含 24 个变换器层，层权重独立学习，允许最具判别力的深度不必相同。

层加权用于汇聚不同抽象层级的多级痕迹。底层保留局部声学与频谱细节，中层编码音素或事件级模式，高层偏向抽象语义，仅用最后一层会丢弃有用线索。每个模型为每层分配可学习标量权重，经归一化得到加权系数，再对各层隐表示加权求和得到层融合表示。该设计让两路在同一二分类目标下选择不同抽象层级，兼顾谱细节、事件不一致与语义线索，下游仍保持统一判决。

#### 词元拼接与统计池化判决

设 EAT-large 分支层融合后得到 \(E\)，形状为 \(T_{E}\) 行 \(D\) 列，XLS-R-300M 分支得到 \(X\)，形状为 \(T_{X}\) 行 \(D\) 列，其中 \(T_{E}\) 与 \(T_{X}\) 为各自词元长度，\(D\) 为共享特征维度。两者沿词元维度拼接为 \(Z\)，形状为 \(T_{E}+T_{X}\) 行 \(D\) 列。拼接时不做流间投影、跨流归一化、时间重采样或前端身份嵌入，共享 SwiGLU 是合并池上的第一个可学习变换。这种门控非线性增强有用响应并抑制次要激活，保留原生顺序与互补时间证据。

拼接策略避免强行要求两路帧级对应。两路前端、词元速率与预训练语义不同，按特征维度拼接须假设一对一对应，并不符合实际。沿时间或词元维度拼接形成统一词元池，注意力在完整序列上归一化，按内容学习词元相关性，无须测试时类型标签，分类器也不依赖语音、音乐、环境声或歌声分流。融合不是检索，没有外部知识库查询，训练采用前向随机裁剪与前向推理平均，不存在反向采样生成过程。

统一词元池经多头注意力统计池化汇总为话语级表示。特征维度按头切分，每头由分组一维仿射部件计算标量分数并在时间上归一化，得到头内时间重要性权重，而非缩放点积自注意力权重。加权均值捕捉主导判别线索，加权标准差反映所选词元的变化与不稳定性，两者拼接为 \(r\) 后由多层感知机输出二维对数几率 \(z\)。最终对真实类概率以 0.5 为固定阈值映射为判决，原文未进一步说明取等时的归属方向，此处不补判定方向。

挑战提交在统一核心之上只做保守语音精修。统一检测器 S2 与带类型头的 S5 对每个样本始终激活，语音专用精修器 S10 仅在双重辅助线索同时成立时才加入平均。记 S5 预测语音类型为 \(q_{5}\)，冻结语音识别返回非空转写为 \(q_{9}\)，门控为两者乘积，仅当两者同时为 1 时才平均 S2、S5 与 S10，否则平均 S2 与 S5。此处主路始终为类型无关的统一检测，精修不替代主路，阈值细节与训练推理差异在复现前提中交代。

### 层加权融合、词元拼接与统计池化的分工

#### 层加权与词元拼接

变换器不同深度编码不同抽象，低层保留局部声学与频谱细节，中层编码音素或事件级模式，高层偏向抽象语义，伪造痕迹可能出现在任意层级。原文对 EAT-large 与 XLS-R-300M 各自引入可学习层权重，记第 \(m\) 个模型第 \(l\) 层隐表示为 \(H^m_l\)，标量 \(w^m_l\) 经 Softmax 归一化为 \(\alpha^m_l\)，层融合表示为加权求和 \(H^m\)。两路各有 24 个变换器层，权重独立学习，允许在同一二分类目标下选择不同深度，变量类型为标量权重，结果去向是加权后的单序列特征。

层融合后两路词元序列记为 \(E\) 与 \(X\)，共享维度为 \(D\)。原文沿时间或词元维度拼接为 \(Z\)，而非沿特征维度拼接。特征维度拼接要求两路词元一一对应，但两者前端、词元速率与预训练语义不同，对应关系并不成立。词元维度拼接保留各自内部结构，形成统一特征池，注意力在 \(T_E+T_X\) 个词元上归一化，学习与内容相关的时域重要性，无须类型标签。

为理解两路在训练中如何分工，下段放置训练过程中归一化层权重的演化热图。上子图对应 XLS-R-300M，下子图对应 EAT-Large，横轴均为变换器层 1 至 24，纵轴均为训练轮次 1 至 12，颜色表示归一化权重，对照右侧色条阅读。

[![原论文 Figure 3：Normalized layer weights during training for XLSR-300M and EAT-large.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d285766f9c2e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d285766f9c2e/figure-1.png)

*论文图 1：训练中两路归一化层权重演化，上为波形分支，下为声学事件分支（原论文 Figure 3）。*

热图呈现的互补趋势支持共享目标下选择不同抽象的判断。上子图 XLS-R-300M 在后期轮次向低层与中层集中，第 12 轮第 5 层与第 6 层颜色最深，高层第 21 至 24 层则褪为浅色。下子图 EAT-Large 几乎全部权重集中于第 18 层，第 12 轮第 18 层为全图极值，其余层保持浅色。两侧色条量程不同，上侧约 0.020 至 0.060 以上，下侧约 0.015 至 0.220，说明两路权重稀疏程度不可直接跨图比较数值大小。

#### 投影与统计池化

投影与池化负责把统一池映射为判决。轻量 SwiGLU 门控非线性先增强有用响应并抑制信息量少的激活，输出记为 \(\tilde{Z}\)。多头注意力统计池化把特征维度切为 \(H\) 个头，每头由分组一维仿射部件计算标量分 \(e_{h,t}\) 并在时间上归一化为 \(a_{h,t}\)，属于时域重要性分数而非缩放点积自注意力权重。加权均值 \(\mu_h\) 捕捉主导线索，加权标准差 \(\sigma_h\) 反映所选词元的变化与不稳定性，两者拼接为 \(r\) 后送入多层感知机得到二维对数几率。

### 五折划分、优化配置与保守精修门控

#### 数据划分与优化配置

数据只用官方发布的训练集与开发集，分别含 146,781 个与 91,069 个样本，合并为 237,850 个样本池后构建 5 组分层划分，随机种子固定为 42。每组取一折 47,570 个样本作内部验证集，其余四折 190,280 个样本作训练集，分层保留音频类型、真伪标签与生成器身份的联合分布。生成器身份仅为分层属性而非分组约束，同一生成器可同时出现在训练与验证侧。每折仅用于早停与 checkpoint 选择，官方进度集与评测集不参与梯度更新、早停、伪标签、自训练或阈值调优。

优化在 PyTorch 中完成，训练时每个片段随机裁剪 4 秒，推理时采用 5 段 4 秒裁剪的测试时平均。每个模型最多训练 50 个轮次，早停耐心为 5，优化器为 AdamW。自监督前端学习率为 \(1\times10^{-6}\)，新初始化分类头学习率为 \(1\times10^{-5}\)。全类型 EAT 与 XLS-R 检测器训练时采用 RawBoost 算法 5，语音专用辅助精修器另加语音导向增强，包括 M4A 重编码、基于 MUSAN 的加性噪声与基于 RIRS 的混响。M4A 码率从 12 kbps、16 kbps、24 kbps、32 kbps 与 48 kbps 中随机抽取，MUSAN 信噪比范围为 5 dB 至 15 dB。

#### 系统分组与精修门控

表 1 总结的 S1 至 S10 分为三组，统一全类型检测器、诊断专用基线与辅助线索模型。S1 为 EAT-large 全类型基线，S2、S3 与 S4 分别为拼接、相加与交叉注意力融合的双域检测器，S5 在 S2 上增加辅助音频类型头，S6 仅用语音与歌声等含人声数据训练，S7 仅用环境声与音乐等非人声数据训练，S8 为拼接融合的辅助类型分类器，S9 为冻结 Whisper-large-v3 仅检验是否产生非空转写文本且不微调、不输出真伪分数，S10 为仅用语音训练的专用精修器。诊断硬分流 S6 加 S7 加 S8 仅用于检验显式类型选择是否有益。

最终提交保持统一检测器为主路，记 S5 预测为语音时 \(q_5=1\)，S9 返回非空转写时 \(q_9=1\)，门控 \(q=q_5 q_9\)，S9 不预测真实性也不贡献对数几率。最终对数几率 \(z_{\mathrm{final}}\) 在 \(q=1\) 时为 \((z_2+z_5+z_{10})\) 除以三，在 \(q=0\) 时为 \((z_2+z_5)\) 除以二。原文对由最终对数几率得到的真实类概率采用固定阈值 0.5，所给材料未进一步说明大于、小于与等于 0.5 时的分别归属，此处保留阈值比较符缺失的原状而不补惯例。S2 与 S5 对每个样本始终激活，S10 仅保守加入。

### 评测集对照与嵌入分布诊断

#### 评测协议与评测集对照

进度集与评测集分工不同。5 组划分的差异反映数据分区而非固定划分上的随机种子重复试验，原文仅依据官方进度集返回的聚合分数固定配置 1 为后续比较的公共划分，未访问进度集音频、标签或样本级预测，也不用返回分数做参数更新、折内 checkpoint 选择或阈值调优。固定后所有变体共用同一训练与验证角色，避免引入划分混杂，评测集作为最终盲测。

下表为原文评测集上的定量主结果，覆盖基线、统一双域检测器与 2 级融合系统，列为语音、环境声、歌声、音乐与宏平均，单位为 %，数值越高越好。

| System | Speech | Sound | Singing | Music | Macro-F1 |
| --- | --- | --- | --- | --- | --- |
| Baseline | 79.47 | 79.5 | 66.82 | 96.3 | 75.28 |
| S2 | 83.92 | 97.81 | 98.14 | 97.87 | 94.44 |
| S2+S9+S10 | 85.28 | 97.81 | 98.15 | 97.87 | 94.77 |
| S2+S5+S9+S10 | 85.23 | 98.90 | 99.47 | 98.74 | 95.58 |

对照显示双域融合带来跨类型稳定增益。基线总分为 75.28% Macro-F1，S2 达到 94.44%，中间变体 S2 加 S9 加 S10 为 94.77%，最终 S2 加 S5 加 S9 加 S10 达到 95.58%，超出基线 20.30 个百分点。相对 S2，最终融合在语音由 83.92% 升至 85.23%，环境声由 97.81% 升至 98.90%，歌声由 98.14% 升至 99.47%，音乐由 97.87% 升至 98.74%，对应提升 1.31、1.09、1.33 与 0.87 个百分点，总分提升 1.14 个百分点，增益分布在 4 类而非仅语音。例外是语音仍为四类最低，且最终语音 85.23% 略低于中间变体 85.28%，说明精修门控更严后并未在语音单项上取最高。本文无人工听测，只有 Macro-F1，不涉及平均意见分或神经代理分数，无法从听感验证。

#### 嵌入分布诊断

为检验共享真实性空间是否稳定，下段放置开发集第一折上二分类嵌入的 t-SNE 可视化。上子图按真实与伪造着色，下子图对同一嵌入按音频类型着色，用于观察真伪分离与类型混叠是否共存。

[![原论文 Figure 2：t-SNE visualizations of binary-classification embeddings on dev1, colored by real/fake label and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d285766f9c2e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d285766f9c2e/figure-2.png)

*论文图 2：开发集嵌入按真伪与按类型着色分布，上为真伪分离，下为类型交织（原论文 Figure 2）。*

可视化支持统一检测器的预期行为。上子图伪造 37,044 个点与真实 10,526 个点分别聚集左右，形成清晰的真伪分界。下子图同一位置按类型着色呈现异构但联合嵌入，语音 19,862 个点在左侧形成相对独立的蓝色簇，歌声 10,400 个点集中于中下部紫色区域，环境声 11,954 个点与音乐 5,354 个点在上部交织。类型解释了部分数据分布，但核心表示仍围绕真伪组织，而非按类型分路。

### 假设边界、未验证条件与复现前提

#### 假设与未验证条件

方法依赖若干假设。共享二分类空间假设宽带声学与波形语音线索经层加权与词元拼接后可用同一分界面区分真伪，层权重独立学习假设两路最具判别力的深度不必相同，词元拼接假设保留原生顺序已足够，注意力归一化假设按内容即可学到相关性。保守精修进一步假设仅当类型头与冻结语音识别同时认为存在可识别语音时，才值得引入语音专用对数几率，否则维持统一路径。

未验证的部署条件较多。原文未披露采样率、帧长与步长、通道数、特征维度 \(D\) 与头数 \(H\) 的具体取值，也未报告延迟、实时因子或显存开销，无法判断流式分块或实时通信下的可行性。增强覆盖 RawBoost 算法 5、M4A 重编码、MUSAN 噪声与 RIRS 混响，但未验证未见生成器、未见编解码或社交媒体压缩下的稳定性。评测只有 Macro-F1 （宏平均 F1 分数），没有方差、置信区间或失效案例剖析，进度集选择配置会引入划分选择偏差，评测集虽为盲测仍需谨慎解读单点增益。

训练与评测划分本身构成边界。原文合并官方训练与开发集后构建 5 组分层配置，随机种子固定为 42，每组验证集与训练集互补且无样本重叠，官方进度集与评测集不参与梯度更新、早停、检查点选择或阈值调优。该设计避免了组内泄漏，但配置选择依赖进度集回传的总分，仍可能带来划分层面的乐观偏差，需要以评测集盲测为准，不能把合并趋势误读为逐组因果结论。

分层划分保留类型、真伪标签与生成器身份的联合分布，生成器身份只作分层属性而不作分组约束，同一生成器可同时出现在训练与验证中。5 组内部验证折构成互补划分，每个标注样本恰验证一次并参与 4 次训练，组内无样本重叠。架构与优化配方固定不变，只有划分改变，因此跨行差异反映划分影响，而非固定划分下重复随机种子试验的方差，解读时须分清次数与分布变化。

#### 选型与复现前提

工程选型上，统一路径是主路，硬类型选择 S6 加 S7 加 S8 仅为诊断基线，其较低分数说明显式分流会传播类型预测错误。语音增强若直接重塑全类型训练会扰动跨类型平衡，原文因此把语音线索用于保守精修而非重训全类型模型。复现时须注意训练用随机 4 秒裁剪与推理用 5 段 4 秒平均的差异，前端学习率为 \(1\times 10^{-6}\) 而分类头为 \(1\times 10^{-5}\)，冻结仅指 S9 不微调，其余前端均参与优化。

最终判决采用固定阈值 0.5 作用于真实类概率，门控为两辅助线索乘积，仅当两者同时成立取 3 路平均，否则取两路平均。S2 与 S5 对所有样本始终激活，S10 只在选中子集叠加，S9 不输出真实性分数。复现须严格保持同一划分与同一指标下双方模型名与数值对应，更换基线重核差值，多因素同变不作单项归因。

公开状态与附录按所给材料如实说明。来源核验未发现可用的作者代码、权重或数据链接，不得声称已公开或可直接运行。所给材料未见附录，批大小、训练耗时与硬件型号等缺失项均写作原文未披露。需要复现时应以本文展示的评测集主表与门控定义为准，不补温度等缺值，不以外推的采样率或维度填补信号规格。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练采用随机 4 秒裁剪，推理采用 5 段 4 秒裁剪平均，EAT-large 以时频特征为输入，XLS-R-300M 以原始波形为输入，原文未披露采样率、帧长、步长、码率与共享维度
- **训练与评测数据**：仅用官方训练集 146,781 个样本与开发集 91,069 个样本，合并 237,850 个样本后按类型、真伪与生成器身份分层构建 5 组划分，每组验证 47,570 个样本，训练 190,280 个样本，随机种子 42
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量，训练最多 50 个轮次，早停耐心 5，框架为 PyTorch，推理硬件原文未披露
- **核心超参数与配置**：优化器 AdamW，前端学习率 \(1\times10^{-6}\)，分类头学习率 \(1\times10^{-5}\)，全类型检测器用 RawBoost 算法 5，语音精修加 M4A 重编码与 MUSAN 噪声及 RIRS 混响，最终对真实类概率采用固定阈值 0.5，原文未说明等于 0.5 时归属
- **推理速度与部署开销**：推理为 5 段 4 秒裁剪测试时平均，门控成立时三路平均否则两路平均，原文未披露实时因子、延迟与显存开销
- **开源产物与协议状态**：所给核验未发现可用作者资源，代码、权重、数据与演示均不得声称已公开，须以原文定义为准复现
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：最终融合评估集平均 Macro-F1 达 95.58% 高于基线 75.28% 约 20.30 个百分点且四类均有分布性提升。

- 核心优势：同配置 1 下 S2 的 94.55% 高于硬路由基线 91.46% 及加性融合 94.29% 与交叉注意力 94.17%。

- 主要短板：S5 单机 94.45% 略低于 S2 的 94.55% 辅助类型头未提升单机分数，且进展集歌声 S1 低于无增强变体。

- 主要短板：评估集基线行四类算术平均 80.52% 与报告 75.28% 不一致原文未解释存在表文算术出入。

- 主要短板：同一生成器可同时出现在训练与验证且 S1 与余下系统划分不同使单双流对比为联合差异。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
