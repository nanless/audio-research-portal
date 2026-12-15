---
title: "HeadRouter: Dynamic Head-Weight Routing for Task-Adaptive Audio Token Pruning in Large Audio Language Models"
date: 2026-12-14
draft: false
description: "语义与声学任务依赖不同注意力头，HeadRouter 以选择性分散度高斯软混合三套轮廓实现免训练剪枝，在保留 70% 时反超未剪枝平均并降低延迟与显存。"
tags: ["注意力机制", "动态计算与早退", "高效推理", "音频理解"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "注意力头权重为何要随任务自适应剪枝音频 token"
paper_digest_original_title: "HeadRouter: Dynamic Head-Weight Routing for Task-Adaptive Audio Token Pruning in Large Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835452"
paper_digest_workbench_source_sha256: "1294b3bf93958fb6e15826392dc0d246ef8db3558e77fdc27f6b0feaea5da289"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835452"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.23717v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频理解"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "语义与声学任务依赖不同注意力头，HeadRouter 以选择性分散度高斯软混合三套轮廓实现免训练剪枝，在保留 70% 时反超未剪枝平均并降低延迟与显存。"
paper_digest_reader_sections: [{"heading":"长音频为何需要区分语义任务与声学任务剪枝","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"离线标定三套轮廓与在线高斯软路由的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"选择性熵差与位置无关探针如何决定去留","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保留 70% 反超全量与重剪枝下保持稳定的评测结论","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"软混合、路由模块与帧预滤波各自带来多少增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["EPIC Lab, Shanghai Jiao Tong University","DAIL Tech"],"name":"He Peize"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University","DAIL Tech"],"name":"Yaodi Luo"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University","Northeastern University"],"name":"Xiaoqian Liu"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University","Sichuan University"],"name":"Xuyang Liu"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University"],"name":"Jiahang Deng"},{"affiliations":["DAIL Tech"],"name":"Yaosong Du"},{"affiliations":["DAIL Tech"],"name":"Li Bangyu"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University","Huazhong University of Science and Technology"],"name":"Xiyan Gui"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University"],"name":"Yuxuan Chen"},{"affiliations":["EPIC Lab, Shanghai Jiao Tong University"],"name":"Linfeng Zhang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f231137c1d133c3e1b757bb39d93354caebfd2502dbe9b88bac55c256e483432","url":"/audio-research-portal/client/papers/2026-12-14/conference-66b61b4e4ef43efc69e77e83/citation.bib"},"citation.json":{"sha256":"65341e4a48cf6ca6f7c63c20370db67b0dda87b8eb45e731da042a202b50e260","url":"/audio-research-portal/client/papers/2026-12-14/conference-66b61b4e4ef43efc69e77e83/citation.json"},"citation.ris":{"sha256":"4991b49028a447f3932614b0c95992bdf8e426f97e161c19c229126b9db0211b","url":"/audio-research-portal/client/papers/2026-12-14/conference-66b61b4e4ef43efc69e77e83/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1545a0b62cb8cd823f982f7f635b79fdf5c23924ddbcd67b2daeb78517178ac7","url":"/audio-research-portal/client/papers/2026-12-14/conference-66b61b4e4ef43efc69e77e83/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835452"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835452"
paper_digest_conference_doi: "10.1145/3767308.3835452"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835452"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.23717v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "40ffe2a3db571b366a98eafefc7ebd3d4bb31a7290e2a0e4768fb6013e83a18d"
paper_digest_api_reader_plan_sha256: "a8d764cb149ed87e7344f670640b2f76dd079a7be13d5e29fbcd6659b79f02c5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "17a81580b0965c51d30c8f2ba0a968c3565c63693227cd8d8f3188c14a53d580"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "31f9ccfc9d436314e35e651726c2e4d86e6d54f218a41dbed53fc3a9b1728e52"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7901f4c1439f8d4306986159f4f7fbcece01ddffb167f5f3abe3049435071ae2"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "426cd715e40e5debb5af0716c57dc13e61193ebeb8d2b4553332e94cbc632998"
paper_digest_publication_view_derivation_sha256: "ccc5d27aea67447ef39b57a57c66fcf6df0905663aea5ba763862f71b993daaf"
paper_digest_publication_view_article_sha256: "8989de0638df2085dbdfd282c2e06e442baa5a3bdfa4bc399d585f1ff6f79d78"
---

# 📄 注意力头权重为何要随任务自适应剪枝音频 token

> 英文题目：*HeadRouter: Dynamic Head-Weight Routing for Task-Adaptive Audio Token Pruning in Large Audio Language Models*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835452`
> DOI：`10.1145/3767308.3835452`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835452) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23717v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- He Peize：EPIC Lab, Shanghai Jiao Tong University；DAIL Tech
- Yaodi Luo：EPIC Lab, Shanghai Jiao Tong University；DAIL Tech
- Xiaoqian Liu：EPIC Lab, Shanghai Jiao Tong University；Northeastern University
- Xuyang Liu：EPIC Lab, Shanghai Jiao Tong University；Sichuan University
- Jiahang Deng：EPIC Lab, Shanghai Jiao Tong University
- Yaosong Du：DAIL Tech
- Li Bangyu：DAIL Tech
- Xiyan Gui：EPIC Lab, Shanghai Jiao Tong University；Huazhong University of Science and Technology
- Yuxuan Chen：EPIC Lab, Shanghai Jiao Tong University
- Linfeng Zhang：EPIC Lab, Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 大音频语言模型处理长音频时音频词元主导输入长度，论文指出一分钟音频经 Whisper 类编码器可展开为 1,500 个词元，造成预填充延迟与 KV 缓存占用过高。现有音频词元压缩多沿用视觉思路，注意力平均方法对所有头取算术平均且在音频上呈现尾部位置偏置，均匀帧采样则对语音、静默与噪声分配相同预算且无视文本指令。论文强调音频任务本质异构，语义任务关注说了什么，声学任务关注如何说，两类任务需要的词元特征与头行为并不一致，单一固定权重难以兼顾。

**核心思路与方法架构：** 与注意力平均基线相比，实质增量是以逐样本估计的头选择性离散度动态混合三套预校准头权重，再用无位置编码的文本到音频亲和做词元打分。音频经编码器与投影得到长度为 Na 的音频序列并与文本拼接，经第 0 层至第 M-1 层前向后，在剪枝层用前一层的查询与键投影做无旋转位置编码探测，得到每头在音频词元上的分布，再计算每头选择性与跨头标准差作为路由信号，经径向基核混合语义、均匀与声学三套权重并归一化加权求词元重要性，最后保留前 k 个词元继续前向。该机制免训练且无需参数更新，论文报告路由步骤占总预填充时间小于 1%。

**关键实验与核心代价：** 在 AudioMarathon 上除语音识别外报告 F1 分数（F1-score，越高越好 ↑），语音识别报告字准确率（Word Accuracy Rate，WAR，越高越好 ↑，且 WAR = 1 - 词错率），平均值以相对未剪枝模型的百分比呈现。在保留 70% 词元时，Qwen2.5-Omni-3B 上 HeadRouter 平均值为 101.8%，高于 Frame 的 99.9%。在同一设置下 Qwen2.5-Omni-7B 上 HeadRouter 平均值为 103.0%，高于 Frame 的 99.6%。在 MMAU-Pro 轻度剪枝 30% 时，Qwen2.5-Omni-3B 上 HeadRouter 平均值为 99.6%，高于 FastV 的 91.5%。代价方面，在保留 10% 词元的极端剪枝下 Qwen2.5-Omni-3B 平均值回落至 80.7%，相对基线为 -19.3%。效率上在 r = 0.6 时 LibriSpeech 延迟从 102.3 s 降至 41.9 s，峰值显存约 10 GB，与 Frame 和 DART 同量级，论文称 FastV 约 15-20 GB 而未进入图 8 比较。

**适用边界与深读导览：** 结论成立前提是第二音频层剪枝、每类 10 个样本的短校准集已收敛且评测覆盖所列语义与声学任务，MMAU-Pro 按语义 751 题与声学 1,816 题划分汇总，未验证所测基准与模型之外的部署条件。深读时值得沿同一输入核对无位置编码探测如何改变词元排序、选择性离散度如何区分语义与声学输入，以及高斯混合在混合任务上为何比硬分配更稳健，同时注意正文绝对分增量与表格相对百分比口径不同。

## 🔗 开源与复现资源

- 演示资源：<https://dabdans.github.io/HeadRouter/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长音频为何需要区分语义任务与声学任务剪枝

大型音频语言模型将音频编码器与预训练大语言模型通过轻量投影模块连接，实现对复杂声学线索与深层语义的联合建模。与传统先转写后理解的级联系统不同，这种端到端设计允许模态间直接交互，但也带来严重的推理负担。论文指出，以基于 Whisper 的编码器为例，1 分钟音频会被嵌入为 1,500 个 token，大量音频 token 主导序列长度，导致预填充延迟上升与键值缓存显存占用膨胀，限制长上下文会议与播客等场景的低延迟部署。

要理解剪枝为何不能一刀切，需要先看清同一条音频流派生的两类问题。左侧声学问题追问如何说，包括音高与音色等物理属性，右侧语义问题追问说什么，包括词语与话题等内容含义，二者依赖的 token 特征完全不同。下图将这种双源结构与其代表性问答并置，左侧给出性别与年龄判断示例，右侧给出转写与意图示例，为后续讨论注意力头行为分化提供任务划分依据。

[![原论文 Figure 1：Overview of the audio task categories evaluated in this work.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-1.png)

*论文图 1：同一条音频流分出的声学问题与语义问题对照示意（原论文 Figure 1）。*

该示意将单条音频流置于顶部，下方分为左右两个分支。左侧橙色分支标注声学问题与声学特征，列出音高与音色与响度，并以说话人性别为女性与年龄约 30 岁为问答示例。右侧绿色分支标注语义问题与语义特征，列出词语与短语与话题，并以转写所说文本与安排会议时间为问答示例。这种对照说明，判断声音属性与理解说了什么需要保留的线索位置不同，统一平均头权重难以同时兼顾。

现有压缩思路分为相似度、时间均匀与注意力三类，各有明确短板。相似度方法计算音频嵌入间相似并删除冗余，容易误删语义相近但关键的信息。时间均匀的帧采样以固定间隔保留覆盖，无法区分浊音语音与静音或背景噪声，在激进剪枝下浪费预算。注意力方法如 FastV 用末尾生成 token 对音频 token 的注意力平均打分，在音频场景中表现出尾部位置偏置，保留尾部而丢弃前段。DART 等视觉迁移方法忽视语义与声学 2 分，在长音频上甚至不如简单的帧均匀采样。

论文的动机分析进一步指出，注意力头对不同音频域表现出不同重要性，语义任务的选择性较为分散均匀，而声学任务更依赖少数高选择性头。这种分化意味着单一固定轮廓无法同时服务两类任务，需要随输入自适应调整头权重。同时需要明确，文中说话人年龄识别与性别识别是对整段音频中说话人属性的分类判断，并非标注谁在何时说话的说话人分离，不涉及逐句时间边界的划分。

### 离线标定三套轮廓与在线高斯软路由的完整流程

HeadRouter 是免训练的逐样本动态头权重路由剪枝方法，不更新任何模型参数。做法分为离线与在线两段，离线阶段在小规模标定集上通过头消融的性能下降估计语义与声学两套专用轮廓，并配以均匀轮廓。在线推理时，先用位置无关的文本到音频探针计算每头分布，再由选择性分散程度判断输入偏语义还是偏声学，进而高斯软混合三套轮廓得到连续的最终权重，用于 token 重要性打分与前 k 保留。

要一次看清张量如何从波形变为保留子集，需要跟踪编码、投影、探测、路由与剪枝的汇合点。下图上半为离线标定，下半为在线推理的三个子步骤，箭头标出归一化与核函数混合的去向。图中还标出注意力矩阵与熵求和的位置，以及最终路由权重如何驱动剪刀执行保留。结合该流程阅读下一段的 1 秒示例，有助于区分冻结模块与在线计算的边界。

[![原论文 Figure 4：Overview of HeadRouter. A QK probe at layer M extracts the selectivity spread (σsel) from tokens…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-4.png)

*论文图 4：离线标定三套头权重与在线探测路由剪枝的完整流程（原论文 Figure 4）。*

该流程图顶部为离线轮廓标定，左侧预标定头经性能下降柱状图与 L1 归一化得到右侧三套头加权轮廓，分别对应语义、均匀与声学。底部为在线推理，子步骤（A）多头音频文本探测由音频与文本经各头得到注意力矩阵，子步骤（B）经熵求和得到选择性并经径向基函数得到三个混合系数，子步骤（C）将三套轮廓加权求和为最终路由权重并执行前 k 剪枝。虚线箭头表示离线轮廓在推理时被直接复用，不再更新。

以 1 秒音频为例说明端到端形状变化。设音频波形为 \(X_a\)，编码器输出声学嵌入为 \(Z_a\)，其形状为 \(N_a\) 行乘特征维，投影后得到语言空间的音频表示 \(H_a\)，与文本表示 \(H_q\) 拼接后送入大语言模型自回归预测 \(Y\)。按文中 1 分钟对应 1,500 个 token 折算，1 秒平均对应 25 个 token。若剪枝比 \(r\) 为 0.6，则保留数为 \(k\) 等于向下取整的 \(N_a\) 乘 \(1-r\)，即 25 乘 0.4 向下取整为 10 个。模型在第 \(M\) 层执行剪枝，取值为 2，探测使用第 \(M-1\) 层的查询与键投影，剪枝后序列继续前向，不再恢复已丢 token。

参数冻结边界清晰，编码器、投影与大语言模型均不训练，唯一离线工作量是在音频马拉松开发集上每类取 10 个样本估计高斯中心与带宽。论文报告将标定集扩大到开发集一半时路由参数变化小于 5%，说明选择性统计收敛很快。额外路由开销仅为每头一次熵计算、对 \(N_h\) 个值求标准差与 3 路加权，复杂度可忽略，实测占总预填充时间小于 1%，与整体预填充相比几乎不增加负担。

### 选择性熵差与位置无关探针如何决定去留

位置无关探针是去偏的关键。记注意力头总数为 \(N_h\)，在剪枝层 \(M\) 的前一层取出查询投影与键投影，对每个头计算文本 token \(j\) 到音频 token \(k\) 的亲和度 \(A_h\)，除以维度缩放后在音频维做归一化，再对全部 \(N_t\) 个文本 token 取平均，得到该头在音频上的边缘分布 \(p_h\)。探测全程不施加旋转位置编码，使得分只反映文本与音频内容的语义对齐，而非绝对位置，从而避免 FastV 式尾部偏置。变量类型上，\(h\) 为头序号，\(j\) 为文本位置，\(k\) 为音频位置，\(p_h\) 为概率分布，和为 1。

选择性度量每头注意力的集中程度。对头 \(h\) 的分布 \(p_h\) 求熵 \(H\)，再以音频长度 \(N_a\) 的对数为分母归一，用 1 减去该比值得到 \(sel_h\)，取值在 0 到 1 之间。值越大表示该头越集中，值越小表示越分散。再对全部头的选择性求标准差得到路由信号 \(s_{pr}\)，记为选择性分散度。若各头行为相近则标准差小，更像语义输入，若仅少数头高度集中则标准差大，更像声学输入。该信号不依赖任务标签，完全来自当前样本的头行为统计。

高斯软路由将分散度映射为三套轮廓的融合比例。记三套轮廓为 \(W\)，包含语义轮廓 \(w_{sem}\)、均匀轮廓 \(w_{uni}\) 与声学轮廓 \(w_{aco}\)，其中均匀轮廓每头权重为 1 除以 \(N_h\)，另两套由离线头消融的性能下降经 L1 归一得到。对输入的 \(s_{pr}\) 计算其到三个中心 \(μ\) 的高斯核距离，经归一化得到系数 \(α_{sem}\)、\(α_{uni}\) 与 \(α_{aco}\)，最终权重为三者加权和 \(w^{*}\)。归一化后按重要性加权求和各头分布并取前 \(k\) 大保留。与硬阈值指派不同，软混合在边界处连续，对同时含语义与声学线索的混合输入可自然插值，避免一次选错轮廓。

这种设计同时满足位置无关与内容自适应。以 Qwen2.5-Omni-3B 的 16 个头为例，语义任务的选择性在各头间较为均匀，声学任务则集中在少数头上。若对所有头取算术平均，少数关键头的意见会被淹没。帧均匀采样虽无位置偏置，但对浊音与静音一视同仁。Oracle / 理论上限只保留高能量浊音段，呈现稀疏非均匀的自然模式。HeadRouter 的加权分布更接近这种音频本性，而非时间启发或位置启发。

复杂度方面，除已用于打分的查询键探针外，路由仅增加每头一次熵计算、对 16 个值求标准差与 3 路加权，相对整体预填充可忽略。实测路由占总预填充时间小于 1%，峰值显存与帧采样同处约 10 GB 量级，远低于 FastV 的约 15 GB 到 20 GB。这种轻量特性使逐样本自适应在推理时可行，无需为每个任务单独存储大模型副本，也无需在推理时更新任何参数。

### 保留 70% 反超全量与重剪枝下保持稳定的评测结论

评测公平性先看划分与口径。音频马拉松覆盖自动语音识别与语音实体识别等语义任务，以及音乐分类与音频场景分类与声音事件检测与情感识别与说话人年龄识别与性别识别等声学任务。指标上，除自动语音识别用词准确率即 1 减词错率外，其余多分类任务均用 F1-score，取值 0 到 100，越高越好。MMAU-Pro 含 2,567 道选择题，其中语义组 751 题与声学组 1,816 题，总分按样本加权平均，而非按类别宏平均。对比方法包括未剪枝全量模型与随机剪枝与 FastV 与 DART 与帧均匀采样，剪枝比为 0.3、0.6、0.9，分别对应保留 70%、40% 与 10%。

要判断剪枝是否真正懂音频，需要对比保留位置而非只看分数。Oracle / 理论上限按高能量保留浊音段，给出自然稀疏的参考。下图在平均保留 39% 的条件下并列 4 种选择，横轴为 token 序号，纵轴为 3 条样本编号。观察稀疏竖线是均匀散布还是堆在尾部或等间隔，有助于理解位置偏置与内容盲区的差别。

[![原论文 Figure 3：Selected tokens on 3 samples with different methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/33ce6ad451fb/figure-3.png)

*论文图 3：三种剪枝与高能量 Oracle 在三条样本上的 token 保留位置对比（原论文 Figure 3）。*

该图包含四个子图，子图（a）为 Oracle / 理论上限的绿色稀疏竖线，子图（b）为 HeadRouter 的紫色稀疏竖线，二者都在 0 到 6,000 的 token 序号范围内分散出现。子图（c）为 FastV 的粉色选择，在右侧约 4,500 之后出现大面积连续保留，呈现明显的尾部堆积。子图（d）为帧采样的蓝色等间隔条纹，与语音能量结构无关。对比可见，HeadRouter 的保留模式与 Oracle / 理论上限最为接近，比纯时间均匀选择更能跟随有效语音区，也明显减轻了基于注意力平均的位置偏置。

论文叙述的主趋势是，保留 70% 时 HeadRouter 在 Qwen2.5-Omni-3B 上达到未剪枝平均的 101.8%，在 Qwen2.5-Omni-7B 上达到 103.0%，而同期对比方法均出现明显下降。在中等剪枝下，领先最强对比方法的幅度最为清晰，论文称超过 2.5 个点。在 Qwen2.5-Omni-3B 剪枝比为 0.6 时，自动语音识别比帧均匀采样高 6.6 个点。效率上，剪枝比为 0.6 时 LibriSpeech 延迟从 102.3 s 降至 41.9 s 且平均分提升 2.5 个点，峰值显存约 10 GB，与帧采样和 DART 同量级，FastV 因约 15 GB 到 20 GB 的高显存上限被略去。这里均为任务分数，未见人工听测的平均意见分与置信区间，也未见神经代理分数，方差与失效案例未系统报告。即使 DART 在极端剪枝的自动语音识别上仍更强，HeadRouter 靠语义与声学兼顾保持总体平均领先。

跨基准与跨模型的泛化同样被强调。在 MMAU-Pro 上，轻度与中度剪枝时相对未剪枝的下降很小，极端保留 10% 时所有方法都大幅下降，但 HeadRouter 仍保持 1 个点以上的总体平衡优势。在音频马拉松上，该优势迁移到 Qwen2.5-Omni-7B 与 Phi-4-Multimodal，分别领先最强对比方法 1.2 个点到 2.4 个点与 0.4 个点到 2.0 个点。在 Phi-4-Multimodal 的 MMAU-Pro 上领先 0.5 个点到 0.9 个点，而在 Qwen2.5-Omni-7B 的同一基准上名次更紧。需要区分，MMAU-Pro 总分是按 751 与 1,816 题的样本加权，若按类别宏平均则声学大类权重会被低估，论文采用的加权方式更反映题量结构。

### 软混合、路由模块与帧预滤波各自带来多少增益

消融设计固定剪枝比为 0.6 与 0.9，在 Qwen2.5-Omni-3B 上对比四个版本。完整版为高斯软路由加帧预滤波加无旋转位置编码探针。硬阈值版本将软混合换为离散指派，其余不变。无路由版本去掉路由模块，直接用均匀头权重加帧预滤波与无位置编码探针。无降采样版本去掉帧预滤波，仅靠路由直接选择。该划分使路由策略、路由模块本身与两阶段流程的贡献可以分别观察，结果以相对未剪枝的百分比呈现。

路由是否按任务自适应分配，是判断分散度信号有效性的直接证据。下图按任务展示平均混合系数的堆叠分布，横轴为具体任务，纵轴为平均路由权重，颜色区分语义、均匀与声学 3 段。左侧为语义组，中间为混合组，右侧为声学组。若语义任务偏绿而声学任务偏黄，则说明无需任务标签也能从头行为推断输入属性。

[![原论文 Figure 7：Dynamic routing distribution. Average mixing coefficients ( αk) per task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2e4514dc0a45/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2e4514dc0a45/figure-7.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 7（出版显示裁切）。

*论文图 7：各任务平均路由系数在语义均匀声学三套轮廓上的堆叠分布（原论文 Figure 7）。*

该堆叠条形图纵轴为平均路由权重，取值 0 到 1.0，横轴依次为 SCR、ER、SAR、SGR、SED、MC、ER 与 SD，其中前两柱标为语义组，中间两柱标为混合组，后四柱标为声学组。图例中绿色为语义系数，蓝色为均匀系数，黄色为声学系数。语义组两柱的绿色段占据一半以上主导，声学组 SED 与 MC 两柱的黄色段占据一半以上，而混合组 SAR 与 SGR 以绿色与蓝色为主，情感识别在 3 段上均有不可忽略的占比。这种分布证实分散度捕捉了语义与声学的区分，并以连续插值表达混合输入，这是硬指派无法实现的。

论文总结 3 条趋势。第一，完整模型在各剪枝比下最优或最稳定，说明三部分互补而非冗余。第二，高斯软路由比硬阈值更可靠，剪枝越激进时硬指派越脆弱。第三，有路由明显超过仅用无位置编码探针加均匀权重，证明增益来自头权重自适应，而非探针本身。去掉帧预滤波后明显落后，说明先时间降采样缩小候选、再自适应打分精修的两阶段流程，比单靠路由直接从全长中挑选更稳健。

效率与性能的权衡在峰值显存图上同样清晰。HeadRouter 在 SCR 与自动语音识别上占据帕累托前沿，在音频场景分类与音乐分类与语音实体识别上领先，峰值约 10 GB。随剪枝比从 0.3 增至 0.9，保留预算收紧时自适应加权的优势更加明显，因为同样显存包络内保留了更多任务相关信息。FastV 因显存过高未纳入对比，这本身也说明注意力平均打分在实现上存在额外开销。

### 假设边界、未验证条件与复现前提

#### 假设与标定边界

方法隐含两点假设。其一，语义输入选择性分散而声学输入集中，这一规律来自 Qwen2.5-Omni-3B 的 16 头统计与 t 分布随机邻域嵌入可视化中两类任务成团分离的观察，是否对音乐与空间音频的长尾分布同样成立仍需检验。混合情感等任务落在中间地带，说明单一样本可能同时包含发音方式与语义内容，硬划分难以刻画这种过渡。

高斯混合用选择性标准差区分语义与声学倾向，中心与带宽仅用音频马拉松开发集每类 10 个样本标定，扩大到一半开发集时参数变化小于 5%。但标定域仍局限于该划分，对会议与播客等真实长音频的迁移未经证明。若输入时长与信噪比明显偏离标定范围，路由系数可能向均匀轮廓收缩，需重新估计中心与带宽。跨基准比较还受样本构成影响，MMAU-Pro 按划分含 751 个语义问题与 1,816 个声学问题且总体按样本加权平均，声学侧占比更高，换域后需重算中心再比较平均分。

#### 部署与评测局限

部署条件的验证尚不完整。剪枝固定在第 2 层，预实验发现第 1 层更脆弱，但未系统搜索更深层或逐层剪枝。评测覆盖 3 种模型与三个保留比例，保留 10% 时所有方法都大幅下降，说明极端压缩仍不可用。峰值显存约 10 GB 量级与帧均匀采样相当，极端剪枝下内存下降但任务损失上升，需结合帕累托前沿选择保留比例。延迟仅报告 LibriSpeech 在剪枝比为 0.6 时的变化，单条时延与吞吐的完整曲线未披露，不能直接推断实时交互的尾延迟。

工程选型上，免训练是明确优点，无梯度更新，路由开销小于总预填充时间的 1%。两阶段流程先降采样再精修，比单阶段更稳健。硬阈值在边界处不连续，对混合情感等任务不利。均匀权重忽视头异质性，在说话人性别识别等声学任务上损失最大。这些结论均在所测任务与模型范围内成立，超出该范围需重新标定，不可沿用惯例默认值。跨模型外推时，Qwen2.5-Omni-7B 上排名更紧而 Phi-4-Multimodal 上优势较稳，头数与选择性分布随骨干变化，换模型后应重做离线标定，否则混合系数会偏向原域，平均分比较也会失真。

#### 指标与复现说明

指标口径方面，F1-score 与词准确率均为任务正确性度量，不反映语音自然度与听感。词准确率由词错误率换算得到，方向均为越高越好，但不同任务样本量差异较大，加权方式会影响总体结论。缺少人工听测与神经代理分数的对照，无法判断剪枝是否引入可闻失真。未报告多次运行的方差与置信区间，2.5 个点等差值在小样本任务上的显著性未知。复现时应固定随机种子并报告按任务与按样本两种平均，避免单一平均掩盖长尾失效。

复现前提需要区分三件事。评测使用音频马拉松与 MMAU-Pro，无模型训练阶段。计算与超参方面，剪枝层为第 2 层，探测来自前一层且不加旋转位置编码，标定每类 10 个样本，具体数值原文未披露。代码尚无法确认公开可用，配套演示页当前可用，建议先对照演示中的示例效果，再按论文说明复现离线标定与在线推理。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：1 分钟音频对应 1,500 个 token，1 秒平均对应 25 个 token，剪枝层为第 2 层，探测来自第 1 层且不加旋转位置编码，峰值显存约 10 GB，LibriSpeech 在剪枝比为 0.6 时延迟从 102.3 s 降至 41.9 s
- **训练与评测数据**：无模型训练阶段，仅在音频马拉松开发集每类取 10 个样本做离线标定，评测用音频马拉松与 MMAU-Pro，其中 MMAU-Pro 含 2,567 道题，语义组 751 题，声学组 1,816 题，总分按样本加权平均
- **算力与训练耗时**：峰值 GPU 显存约 10 GB，与帧均匀采样和 DART 同量级，FastV 约 15 GB 到 20 GB，路由模块占总预填充时间小于 1%，原文未披露 GPU 型号数量与整批耗时
- **核心超参数与配置**：剪枝比为 0.3、0.6、0.9，分别对应保留 70%、40% 与 10%，高斯中心与带宽由小规模标定集估计，扩大到一半开发集时变化小于 5%，具体数值原文未披露，均匀轮廓每头权重为 1 除以头总数
- **推理速度与部署开销**：剪枝比为 0.6 时 LibriSpeech 延迟从 102.3 s 降至 41.9 s 且平均分提升 2.5 个点，峰值显存约 10 GB，原文未披露吞吐与单条时延与 RTF 的完整曲线
- **开源产物与协议状态**：代码尚无法确认公开可用，配套演示页 <https://dabdans.github.io/HeadRouter/> 当前可用，权重沿用原始 Qwen2.5-Omni 与 Phi-4-Multimodal 系列，复现需先做离线轮廓标定
- **附录与补充材料要点**：所给材料未见附录，关键细节均在正文第 3 节与第 4 节，包含探测去位置编码、选择性定义、高斯混合与两阶段流程的文字说明

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 AudioMarathon 保留 70% 词元时 Qwen2.5-Omni-3B 达 101.8% 高于 Frame 的 99.9%，语音识别字准确率 96.8 高于 Frame 的 92.2 并超越未剪枝基线。

- 核心优势：在 Qwen2.5-Omni-7B 上保留 70% 达 103.0% 高于 Frame 的 99.6%，MMAU-Pro 剪枝 30% 达 99.6% 高于 FastV 的 91.5%，跨模型与跨基准稳定保持优势。

- 核心优势：免训练逐样本估计头选择性离散度动态混合语义均匀声学三画像，并用无位置编码文本到音频亲和打分，路由开销小于 1% 预填充时间。

- 主要短板：在保留 10% 极端剪枝下 Qwen2.5-Omni-3B 回落至 80.7% 相对基线 -19.3%，所有方法均大幅退化，故并非全指标最优且存在明显短板。

- 主要短板：SCR 列在方法节分组中无定义构成口径不一致，比较方法称四个基线实列五项且图 8 题注与正文任务数不一致，消融仅曲线无具体数值。

- 主要短板：高斯带宽与三个画像中心数值及硬阈值对照阈值均未说明，其余模型头数未说明，校准仅每类 10 样本且第一层剪枝脆弱固定 M=2。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
