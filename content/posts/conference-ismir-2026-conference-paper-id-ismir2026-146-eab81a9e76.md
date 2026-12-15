---
title: "Improving Music Source Separation with Diffusion and Consistency Refinement"
date: 2026-12-14
draft: false
description: "确定性分离残留缺失与串音，冻结主干后以扩散迭代精修补回细节，再经一致性蒸馏压缩为单步推理，在 Slakh2100 与 MUSDB18 上同时提升客观重建指标并控制速度代价。"
tags: ["一致性模型与少步蒸馏", "扩散模型", "高效推理", "音乐源分离"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "扩散与一致性精修提升音乐分离"
paper_digest_original_title: "Improving Music Source Separation with Diffusion and Consistency Refinement"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-146"
paper_digest_workbench_source_sha256: "d0ffdc0091af00c3ba893146c9d492bd39c45713e4bf4cd8d680aa999bf66011"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_146.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1V0dW8yV8Sr4FzwFrHmwV4ScJSaUlYV_j&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐源分离"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "确定性分离残留缺失与串音，冻结主干后以扩散迭代精修补回细节，再经一致性蒸馏压缩为单步推理，在 Slakh2100 与 MUSDB18 上同时提升客观重建指标并控制速度代价。"
paper_digest_reader_sections: [{"heading":"音乐分离为何残留串音与伪影","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结主干上的两阶段精修全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"扩散精修的条件、混合训练与反向采样","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"一致性蒸馏如何把迭代压缩为单步","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双轨评测的增益、静音膨胀与速度代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"噪声基底、指标边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of California San Diego, USA"],"name":"Tornike Karchkhadze"},{"affiliations":["Bose Corporation, USA"],"name":"Mohammad Rasool Izadi"},{"affiliations":["Bose Corporation, USA"],"name":"Shuo Zhang"},{"affiliations":["University of California San Diego, USA"],"name":"Shlomo Dubnov"}]
paper_digest_abstract_sha256: "4544d765610b8703701731efe5ffe850b7ea896deb25d977d399ff2ee2b7a2ee"
paper_digest_sidecars: {"citation.bib":{"sha256":"da657c35d8b4200aef1a7928ab24a1d0d52495a22e5cfba479bf70dd85f2a8b3","url":"/audio-research-portal/client/papers/2026-12-14/conference-eab81a9e76fc6087b96db2e3/citation.bib"},"citation.json":{"sha256":"b758c7ab4fa28370c427cd7f1343e950248c6c2ae60106aaec3200437e162501","url":"/audio-research-portal/client/papers/2026-12-14/conference-eab81a9e76fc6087b96db2e3/citation.json"},"citation.ris":{"sha256":"c5fa8ff92f2e0a8f09887f515e111c7bbf44f01a31f7c62a0944fe721a4a4b18","url":"/audio-research-portal/client/papers/2026-12-14/conference-eab81a9e76fc6087b96db2e3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f8c13bd4b33769b6599d8224e3fc46b1273867d921ded7b5efdc68b5230d44e","url":"/audio-research-portal/client/papers/2026-12-14/conference-eab81a9e76fc6087b96db2e3/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-146"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_146.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1V0dW8yV8Sr4FzwFrHmwV4ScJSaUlYV_j&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f6ade9dfe0a0e4f55182aac7e87683a37ea7e94d7e17226bffd7c2052cf567c4"
paper_digest_api_reader_plan_sha256: "12f3b2a0bde2ef1147fb1eb903c8f5cf8892dfdc9754907df480e3cf4ca6acff"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "22d80e1276466838588f74aea91bac48b6618f54ff8dc40491ea3c4502c2850f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "24f59696a693bf6fbe1f34c65f1f3f34610edfadb17949551d45f52146f5db19"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f20d0434d316a432ad1fc02c66bfae19ae1c4e4a94a31155b8f2bd563bbbeee4"
paper_digest_api_reader_resource_count: 3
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 扩散与一致性精修提升音乐分离

> 英文题目：*Improving Music Source Separation with Diffusion and Consistency Refinement*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-146`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_146.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1V0dW8yV8Sr4FzwFrHmwV4ScJSaUlYV_j&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.2/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Tornike Karchkhadze：University of California San Diego, USA
- Mohammad Rasool Izadi：Bose Corporation, USA
- Shuo Zhang：Bose Corporation, USA
- Shlomo Dubnov：University of California San Diego, USA

## 📌 核心摘要

**问题与瓶颈：** 音乐源分离指从混合波形中恢复贝斯、鼓、吉他、钢琴或人声等单个乐器信号的任务，输入为多个源波形相加的混合，输出为每个源的估计波形。乐器间高度相关并共享谐波重叠频率，同族乐器音色相近，使回归式确定性分离器常留下目标缺失、源间泄漏与重建伪影。纯生成模型能建模干净源分布并从头合成音频，但在信号失真比族参考型客观指标上通常低于确定性模型。扩散迭代去噪可补回缺失细节，但推理需多步采样，增加计算成本与延迟。

**核心思路与方法架构：** 与仅用确定性分离器或再堆叠第二个确定性模型的最接近基线相比，实质增量是冻结原分离器并复用其骨干作为去噪器，以中间特征加法注入与乐器标签条件驱动迭代精炼，再经一致性蒸馏压缩步数，保留确定性主干而新增生成式精炼与蒸馏。以 Slakh2100 的 22 kHz 单声道片段为例，11.9 秒对应 262144 × 1 的波形张量，混合与独热乐器标签逐源送入冻结的 U-Net 得到初步估计与每块后的中间激活，带噪输入由初步估计或干净源经伯努利混合再加高斯噪声构成，连同噪声水平嵌入、标签嵌入与注入特征经 FiLM 缩放平移调制去噪器，迭代求解器从初步估计加最大噪声出发逐步去噪输出精炼波形。MUSDB18 的 44.1 kHz 立体声 11 秒对应 485100 × 2，流程相同但以频域 BS-RoFormer 为骨干，训练单步随机选茎而推理逐茎串行，整段离线处理且原文未声明流式或严格因果约束。

**关键实验与核心代价：** 在 Slakh2100 测试集上，尺度不变信号失真改善（SI-SDRI，越高越好 ↑）All 从 U-Net 确定性模型的 21.32 dB 变为扩散精炼的 23.00 dB，高于前者。在同一划分信号失真比（SDR，越高越好 ↑）All 从 10.89 dB 变为 11.34 dB，高于前者。最佳 4 步一致性模型在同一测试集 SI-SDRI All 为 24.20 dB，SDR All 为 11.95 dB，均高于确定性模型与扩散模型，并在同表同列超过最强基线 Demucs 加 Gibbs 的 17.73 dB。在 MUSDB18 测试集上，SDR All 从 BS-RoFormer 确定性模型的 9.99 dB 变为扩散模型的 10.58 dB，再变为 2 步一致性模型的 10.70 dB，逐次高于前者。在同一划分 SI-SDRI All 从 15.10 dB 变为 15.57 dB 再变为 15.65 dB，方向一致。本文无人工主观平均意见分（MOS，越高越好 ↑）听测，也无 UTMOS、DNSMOS 等神经代理指标，作者明确感知评测超出范围。代价上，Slakh 11.9 秒片段推理时间从确定性模型的 114 ms（实时系数 RTF，越低越好 ↓，为 0.009）变为扩散的 570 ms（RTF 为 0.048），再压缩至单步一致性的 228 ms（RTF 为 0.019），仍远快于 MSDM 的 4600 ms（RTF 为 0.386）。

**适用边界与深读导览：** 结论仅在参考型客观指标下成立，Slakh 沿基线流程保留静音茎导致吉他与钢琴 SI-SDRI 虚高，活动率分别为 55.04% 与 72.52%，低于贝斯 89.73% 与鼓 97.08%，而 MUSDB 则排除静音茎，跨表不可直接比较数值。作者承认精炼抬高噪声底并限制感知质量，逐茎 4 次运行与大参数量仍是负担，声音示例页可对照试听但正文不作听感断言。值得深读的线索是容量对照与生成增益的分离、蒸馏学生超越教师时辅助损失的作用，以及单步与多步在质量与实时系数之间的权衡取舍。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Russell-Izadi-Bose/DiCoSe> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 论文所列链接：<https://consistency-separation.github.io/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/Russell-Izadi-Bose/DiCoSe> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐分离为何残留串音与伪影

音乐分离要从混合录音中恢复每个乐器声部。记混合为 \(x_{\mathrm{mix}}\)，第 \(s\) 个真实声部为 \(x_{s}\)，满足混合等于 \(S\) 个声部之和，每个信号形状为 \(C\) 通道乘 \(N\) 个采样点，目标是让估计尽量接近真实。音乐声部之间高度相关，谐波关系造成频谱重叠，同族乐器音色相近，回归类方法常留下目标重建不完整、残留串音与重建伪影，单纯增大回归容量难以根除。

当前主要有两类路线。确定性判别模型以混合为条件直接回归出一个或多个声部，在信号失真比系列等参照型客观指标上占据优势，但回归目标难以补足丢失的细节。生成模型学习干净声部分布并以混合为条件采样合成，能从零生成音频，却在参照型指标上通常低于确定性模型。本文假设两者结合可以让生成部件补回回归分离器漏掉的信息，而非另起一套独立分离器。

#### 确定性与生成分工

确定性分离器记为 \(f_{\theta}\)，按模型设定一次输出单个声部或同时输出全部声部，并以均方误差、平均绝对误差或多分辨率频谱等距离损失训练，具体形式随主干而定。训练完成后冻结其参数，再接入扩散模型记为 \(g_{\phi}\)。为避免引入未经验证的新结构，扩散模型复用分离器本体结构，强分离器已蕴含的任务设计得以沿用，这也是本文称为架构无关的直接原因。

扩散模型接受含噪声部、声部标签、冻结中间特征与噪声水平 4 路信息。训练时输入以伯努利混合构成，U-Net 轨始终取干净声部，BS-RoFormer 轨以相等概率取干净声部或确定性估计，以适应不完美分离。训练遵循阐明扩散模型设计空间框架，对数噪声水平服从均值为负 3.0 的正态分布，U-Net 轨数据方差取 0.2，BS-RoFormer 轨取 0.06，条件嵌入以尺度平移方式注入各层，中间特征以相加方式注入对应层。

推理从确定性估计加噪出发逐步去噪，而非从纯噪声采样出发，初始估计为确定性估计叠加最大噪声水平的随机扰动，随后由数值求解器迭代精修。这决定了精修方向是修正残差而非重建整曲。一致性模型记为 \(g_{\omega}\)，为扩散模型的完全复制，以预训练扩散模型为教师蒸馏，教师以多步求解器产生低噪目标，学生以单步预测逼近该目标，并辅以直接来自干净信号的去噪分数匹配损失，平衡系数取 0.7，从而在单步保持质量，两步以上超越教师。

#### 轨道设置与指标边界

为验证架构无关性，本文设置两条轨道。Slakh2100 轨道自建时域一维波形单声道网络，聚焦贝斯、鼓、吉他与钢琴四声部，数据为 2100 首合成多轨录音，训练、验证与测试划分为 1500 首、375 首与 225 首，音频为 22 千赫单声道，片段长 262144 个采样点，约 11.9 秒。一致性蒸馏在该轨固定总步数为 18，滑动平均率取 0.999，蒸馏与辅助损失权重取 0.7。

MUSDB18 轨道采用频域分频带旋转位置变换器，同时输出贝斯、鼓、人声与其他四声部，数据为 100 首训练与 50 首测试的真实录音，音频为 44.1 千赫立体声，片段长 485100 个采样点，约 11 秒，并采用响度变化、声部混合、变调、参量均衡、非线性失真与极性通道等增强。一致性蒸馏在该轨固定总步数为 10，滑动平均率同样取 0.999。两轨复用同一叠加精修思路，作者代码与检查点当前可用，论文另给出试听页链接供对照试听。

本文聚焦精确波形重建，全程使用参照型客观指标。尺度不变信号失真比改善量与信号失真比数值越高越好，单位为 dB，另以信号干扰比衡量串音，以信号伪影比衡量伪影。作者明确指出信号失真比系列与人类听感可能不完全一致，听感评测超出本文范围，这决定了后文所有最优声明只在客观重建意义下成立，不能直接推为听感更好。

生成精修的代价是推理延迟。扩散模型需要多步迭代采样，每步将当前含噪估计与模型修正相结合，而非一次性替换为干净估计，这会抬高噪声基底并增加计算量。为此本文在冻结确定性主干后叠加扩散精修，再以一致性蒸馏压缩步数，力求在单步去噪时保持质量，并在两步以上超越教师模型，同时保持跨结构复用能力，为后文两条轨道的对照留下统一前提。

### 冻结主干上的两阶段精修全景

为理解端到端数据流，先看原图左右两栏的对应关系。左栏为单独的确定性分离器，右栏为冻结该分离器后叠加的扩散精修系统，虚线与实线区分标签条件与训练推理通路，雪花标记表示权重冻结。这一对照直接给出本文的清单，即保留的主干、新增的条件、注入的特征、训练的混合策略与压缩步数的蒸馏，读者可按箭头逐路追踪张量去向。

[![原论文 Figure 1：Diagram illustrating our proposed method.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dce9847fe925/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/dce9847fe925/figure-1.png)

*论文图 1：两栏式精修架构示意，左为单次确定性分离，右为冻结主干后注入特征的扩散精修与迭代去噪（原论文 Figure 1）。*

子图 （a） 中混合 \(x_{\mathrm{mix}}\) 与独热标签 \(s\) 进入确定性模型，标签以虚线表示条件作用，一次处理一个声部并输出估计 \(\hat{x}^{\mathrm{det}}_{s}\)。子图 （b） 中确定性模型变为冻结主干，其输出的 4 路波形仍保留，同时向下引出中间特征 \(\bar{x}^{\mathrm{det}}_{s}\) 注入扩散模型。扩散模型另接收标签、含噪输入与噪声叠加分支，最终经迭代去噪输出精修波形 \(\hat{x}^{\mathrm{dif}}_{s}\)。训练专用虚线分支以随机选择器在真实声部与确定性估计之间切换。

本文刻意复用分离器自身结构做精修模型，而非另设未经验证的新结构。U-Net 轨复用一维波形 U-Net，BS-RoFormer 轨复用频域切分与变换器堆叠，仅增加时间嵌入与特征注入所需的适配层。这种复用使方法与主干无关，同一套精修思想可用于自定义 U-Net 与当前最优变换器，验证时分别对应 Slakh2100 合成集与 MUSDB18 真实录音集，基线覆盖 Demucs 系列与纯生成模型。

以 1 秒音频为例追踪形状。Slakh2100 轨为 22.05 kHz 单声道，1 秒对应 \(C = 1\) 通道乘 \(N = 22,050\) 个采样点，记为 \(\mathbb{R}^{1 \times 22,050}\)。该向量与形状为 \(1 \times S\) 的独热标签 \(s\) 进入冻结 U-Net，得到同形的确定性估计与每层激活组成的 \(\bar{x}^{\mathrm{det}}_{s}\)。MUSDB18 轨为 44.1 kHz 立体声，1 秒对应 \(\mathbb{R}^{2 \times 44,100}\)，经共享切分投影与 8 层时频变换器后由 4 个声部头同时输出，扩散分支则一次处理一个声部并循环 4 次完成全分离。未披露的中间通道维度原文未给出，此处不做假设。

### 扩散精修的条件、混合训练与反向采样

确定性模型记为 \(f_{\theta}\)，标签条件模型每次取混合 \(x_{\mathrm{mix}}\) 与独热标签 \(s\)，遍历 \(S = 4\) 个声部逐个估计，记第 \(s\) 个估计为 \(\hat{x}^{\mathrm{det}}_{s}\)。同时分离模型则只取混合并联合输出 4 个声部。训练采用与模型配套的距离损失，如时域均方误差或频域绝对误差加多分辨率频谱损失。扩散阶段开始前冻结 \(f_{\theta}\) 参数，梯度不再流入主干，只更新精修分支，这保证增益来自生成精修而非主干继续学习。

扩散模型记为 \(g_{\phi}\)，输入有 3 路，即含噪声部、声部标签 \(s\) 与冻结特征 \(\bar{x}^{\mathrm{det}}_{s}\)，另有噪声强度 \(\sigma\) 与高斯噪声 \(\epsilon\)。训练时先经伯努利混合得到 \(\tilde{x}_{s}\)，再叠加 \(\sigma \epsilon\) 形成网络输入，网络目标是去噪恢复干净声部。Slakh2100 轨取混合概率 \(p = 0\)，恒以干净声部为输入，MUSDB18 轨取 \(p = 0.5\)，以相等概率选用干净声部或确定性估计，以增强对不完美分离的鲁棒性。噪声对数满足均值为负 3.0 的正态分布，尺度参数在两轨分别为 0.2 与 0.06，优化器与轮数按轨道分别披露。

#### 推理起点与条件注入

推理时方向反转，为多步去噪而非加噪。过程不从纯噪声出发，而是从确定性估计出发构造起点 \(\hat{x}^{\mathrm{dif}}_{s,T} = \hat{x}^{\mathrm{det}}_{s} + \sigma_{\mathrm{max}} \epsilon\)，再让 \(\sigma_{t}\) 从 \(\sigma_{\mathrm{max}}\) 逐步降至 \(\sigma_{\mathrm{min}}\)，每步调用数值求解器精修一次。U-Net 轨最优配置为 \(2 \times 2\) 步，\(\sigma_{\mathrm{max}} = 0.01\)，BS-RoFormer 轨为 3 步，\(\sigma_{\mathrm{max}} = 0.002\)。时间嵌入与声部嵌入经特征线性调制缩放平移作用于每个残差块或变换器层，冻结特征以相加方式注入对应层，进入下一变换前汇合。

两轨的复用方式各有侧重。U-Net 轨沿用 6 级编码结构，深 3 级含多头自注意力，冻结主干在每个网络块后的激活直接加到扩散分支对应块入口。BS-RoFormer 轨复用共享分频投影与 8 层时间频率变换器，另加声部嵌入以区分当前声部，冻结特征在复数频谱、分频输出与各层输出共 18 处相加注入，避免为每个声部复制整套变换器。

按原文数据可验算一步实时率。U-Net 确定性模型处理 11.9 秒片段耗时 114 ms，即 0.114 秒除以 11.9 秒约得 0.009，与原文报告的 RTF（实时率）0.009 一致，数值越小越快。同一片段扩散精修需对 4 个声部分别运行，折算后耗时 570 ms，实时率为 0.048，仍比纯生成基线快 30 倍以上。这里的除法对象是整段音频时长，\(\sigma\) 无量纲，耗时单位为 ms，实时率无量纲。

### 一致性蒸馏如何把迭代压缩为单步

扩散精修虽提升质量，但推理需多次迭代前向，计算代价随步数增加。一致性模型记为 \(g_{\omega}\)，结构与扩散教师 \(g_{\phi}\) 完全相同并以教师检查点初始化，再以蒸馏将多步轨迹压缩为单步可达的映射。本文不设外部检索库，无从库中取回波形的操作，融合仅指冻结确定性特征与时间嵌入在网络内部的相加注入。蒸馏沿用离散时刻 \(t\) 属于 1 至 \(T\) 的设定，Slakh2100 轨取 \(T = 18\)，MUSDB18 轨取 \(T = 10\)，教师侧采用多步 Heun 求解器而非单步求解。

#### 蒸馏目标与训练分工

蒸馏时冻结的扩散教师先运行 \(h\) 步求解器得到低噪中间结果，学生侧以停梯度指数移动平均参数构成目标分支对该结果编码，当前可训练参数构成预测分支做单步预测，两分支对齐构成蒸馏损失，同时保留辅助去噪损失直接监督干净信号。目标分支更新率为 \(\mu = 0.999\)，两项损失以权重 \(\lambda = 0.7\) 相加，其中 Slakh2100 轨允许 \(h\) 至多 17 步，MUSDB18 轨允许 \(h\) 至多 9 步。与蒸馏至轨迹中间点不同，本文直接蒸馏至干净估计，这被原文用来解释单步接近教师、两步及以上反超教师的现象。训练采用 RAdam 优化器，学习率为 \(1 \times 10^{-5}\)，Slakh2100 轨训练 50 个周期，MUSDB18 轨训练 30 个周期且每周期为 4000 步。

条件注入方式按主干区分。时域网络以独热标签区分声部，扩散时间嵌入经投射后以缩放平移作用于每个残差块，冻结特征取自冻结确定性模型处理混合并经标签条件化后每个网络块之后的激活，直接加至扩散分支对应块入口。分频带变换器复用共享变换器并以声部嵌入区分声部，声部嵌入与时间嵌入相加后作用于每层变换器，冻结特征在复数频谱、分频输出与 8 层中各层时频变换输出共 18 处相加。两轨伯努利混合概率不同，Slakh2100 轨取 \(p = 0\) 即恒用干净声部作为扩散输入，MUSDB18 轨取 \(p = 0.5\) 即等概率选用干净声部或确定性分离结果。

#### 推理方向与耗时对应

蒸馏后推理方向为从确定性分离结果出发经 1 步去噪接近教师质量，两步及以上反超教师。Slakh2100 轨单步取 \(\sigma_{\mathrm{max}} = 0.012\)，两步与 4 步均取 \(\sigma_{\mathrm{max}} = 0.25\)，MUSDB18 轨单步取 \(\sigma_{\mathrm{max}} = 0.004\)，两步取 \(\sigma_{\mathrm{max}} = 0.003\)。训练目标是拟合干净信号与蒸馏目标，推理方向则是从确定性估计出发逐步降低噪声，两者分工不同。单步耗时与运行两次确定性模型相当，4 步耗时与扩散模型同量级，说明一致性蒸馏在不增加同等步数耗时下实现质量提升。

参数冻结边界清晰。第一阶段训练确定性主干，第二阶段冻结主干训练扩散分支，第三阶段冻结扩散教师并以其多步输出结合学生的移动平均目标监督一致性学生。梯度只在当前阶段的可训练分支内流动，不回传至冻结主干。BS-RoFormer 轨为控制容量增长另设确定性叠确定性的对照，即在冻结第一个确定性模型上再训第二个确定性模型，无噪声注入与迭代精修，用于隔离生成部件的真实贡献，避免把堆叠容量误认为生成增益。

### 双轨评测的增益、静音膨胀与速度代价

评测分两轨进行。Slakh2100 轨为 22 kHz 单声道，分段长度为 262,144 个采样点约 11.9 秒，聚焦贝斯、鼓、吉他与钢琴，划分 1,500 首训练集、375 首验证集与 225 首测试集，沿用生成基线的流程以保证可比。MUSDB18-HQ 轨为 44.1 kHz 立体声，分段长度为 485,100 个采样点约 11 秒，含 100 首训练曲与 50 首测试曲，覆盖贝斯、鼓、人声与其他。两轨均报告 SI-SDRI 与 SDR，数值越高越好，单位为 dB，另以 SIR 与 SAR 中位数衡量串音与伪影，SDR 经 museval 计算并按设计过滤静音声部。

#### 声部平均与静音膨胀

U-Net 轨确定性模型已超越 Demucs、Demucs 加吉布斯采样与 MSDM 等基线，优势来自瓶颈多头自注意力替代双向长短时记忆、逐声部标签条件与约 10 倍的参数规模，即 405M 对照 40M。叠加扩散后 SI-SDRI 提升 1.7 dB，SDR 提升 0.45 dB，而确定性叠确定性对照提升较小，证明增益来自生成部件。单步一致性模型基本持平扩散，两步超出约 0.8 dB 与 0.4 dB，4 步达最优，较确定性模型提升约 2.9 dB 与 1.05 dB，较最强基线提升 6.5 dB。

需注意 All 列为 4 个声部得分的宏平均，非按时长加权合并，吉他与钢琴活跃率仅 55.04% 与 72.52%，远低于贝斯 89.73% 与鼓 97.08%，静音段数值稳定性常数会抬高改善量，SDR 因过滤静音更可靠。Slakh2100 轨为可比性保留含静音的流程，MUSDB18 轨则排除静音声部，两轨膨胀程度不可直接相比。SIR 从 18.1 dB 升至 20.5 dB，SAR 从 12.2 dB 升至 13.2 dB，说明串音与伪影在能量意义上同步下降。

BS-RoFormer 轨重训的确定性模型在平均 SDR 上略超已发表数值，已高于 Demucs 系列与切分循环网络等基线。叠加扩散后 SI-SDRI 提升 0.47 dB，SDR 提升 0.58 dB，而确定性叠确定性对照未带来提升，再次隔离出生成贡献。单步一致性模型较扩散高 0.04 dB 与 0.02 dB，两步达最优，SDR 为 10.70 dB，SI-SDRI 为 15.65 dB，为该基准新的最优结果。未胜出项同样明确，基于 Demucs 的 MSG 生成增强在两轨均未带来客观提升，MUSDB18 轨其他声部因无官方检查点而缺席评测。

#### 质量增益与推理代价

速度代价决定选型。U-Net 确定性模型耗时 114 ms，实时率为 0.009，与轻量 Demucs 的 111 ms 相当，MSDM 需 4.6 s，吉布斯采样需数十秒，扩散精修折算后为 570 ms，实时率为 0.048，快 30 倍以上。单步一致性模型耗时 228 ms，实时率为 0.019，与参数翻倍的确定性对照相当，4 步耗时 570 ms，与扩散持平。BS-RoFormer 确定性模型一次输出 4 个声部，耗时 231 ms，实时率为 0.021，精修分支一次处理一个声部，单步折算后为 1,291 ms，实时率为 0.117，与 Demucs 位移技巧的 1,087 ms 相当但质量更高，而 Demucs 加 MSG 达 5,287 ms 且质量落后。批量处理 4 个声部在 A6000 上未加速，原因是约 283,000 个令牌已占满计算。

### 噪声基底、指标边界与复现前提

作者指出扩散精修抬高了噪声基底，输出残留可感知的残余噪声。原因是基于分数的采样每步将当前含噪估计与模型修正相结合，而非直接替换为干净估计，误差随迭代累积。这种特性限制了听感层面的精修质量，也是后文将结论限定在客观重建指标内的直接依据，不能视为实现层面的偶发瑕疵。

因此本文所有最优声明只在尺度不变信号失真比改善量与信号失真比等参照型指标下成立，未做人工听测，也未报告神经代理指标，听感一致性未经验证。信号干扰比与信号伪影比的改善只说明串音与伪影在能量意义上减少，不等同于听感变好。未来工作需直面噪声基底与听感评测，探索在保持波形精度的同时抑制残余噪声的采样或损失设计，而非仅增加步数。

#### 噪声基底与客观边界

静音声部会扭曲改善量口径。Slakh2100 轨吉他与钢琴活跃率仅为 55.04% 和 72.52%，明显低于贝斯的 89.73% 与鼓的 97.08%，全零声部使混合与目标之差变为极大负值，数值由实现常数决定而非分离质量决定。信号失真比评测按设计过滤静音声部，因而更为稳健。MUSDB18 轨不再绑定该流程，评测时排除静音声部，Slakh2100 轨为保持可比仍沿用原流程，跨轨比较时须注意口径差异。

两轨的串音与伪影均随精修减少。U-Net 轨以跨声部中位数计，信号干扰比由确定性模型的 18.1 dB 升至扩散模型的 18.9 dB，再升至 4 步一致性模型的 20.5 dB，信号伪影比由 12.2 dB 升至 12.6 dB 再升至 13.2 dB。BS-RoFormer 轨同样呈递进改善，信号干扰比由 17.43 dB 升至 18.22 dB、18.28 dB 与 18.47 dB，信号伪影比由 10.80 dB 升至 11.38 dB、11.40 dB 与 11.41 dB，说明减少串音与伪影的趋势在两类主干上一致。

复现前提清晰。作者代码与检查点当前可用，论文给出试听页链接供对照试听，未验证连续音频部署、运行延迟与未见乐器的泛化。U-Net 轨与 BS-RoFormer 轨的数据划分、增强流程、优化器与步数均已披露，唯训练硬件未披露，仅给出 A6000 上的耗时验证。能否直接运行取决于本地环境与权重下载是否完整，需逐项核对代码、权重与运行条件是否齐备，缺一即无法复现完整链路。

#### 复现前提与选型建议

工程选型上，若延迟预算严格，单步一致性模型以接近 2 倍确定性模型的耗时换取接近扩散的质量，若追求最高客观分数，则两步或 4 步更优，但耗时回到扩散量级。原文给出 U-Net 单步耗时与 2 倍确定性模型相当，4 步耗时与扩散相当，BS-RoFormer 单步耗时与十次平移的确定性基线量级相近，选型时需结合硬件实测。部署前需在自有硬件上复测毫秒耗时与实时率，并以静音过滤后的信号失真比复核增益，避免被 Slakh2100 轨的膨胀分数误导，同时确认声部活跃率与评测口径是否与自身场景一致。所给材料未见附录，复现依据以正文披露的数据、模型与训练设置为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Slakh2100 轨为 22.05 kHz 单声道，分段长度为 262,144 个采样点约 11.9 秒，1 秒对应 1 通道乘 22,050 个采样点。MUSDB18 轨为 44.1 kHz 立体声，分段长度为 485,100 个采样点约 11 秒，1 秒对应 2 通道乘 44,100 个采样点。扩散训练噪声取对数正态分布，尺度参数在两轨分别为 0.2 与 0.06，推理起始强度与步数随配置变化，实时率以推理耗时除以音频时长计算。
- **训练与评测数据**：Slakh2100 合成多轨集共 2,100 首，按 1,500 首训练集、375 首验证集与 225 首测试集划分，聚焦贝斯、鼓、吉他与钢琴 4 个声部。MUSDB18-HQ 真实录音集含 100 首训练曲与 50 首测试曲，覆盖贝斯、鼓、人声与其他 4 个声部，采用响度变化、声部混合、变调、参量均衡、双曲正切失真及极性与通道增强流程。
- **算力与训练耗时**：原文未披露训练所用硬件型号与数量，仅说明在 A6000 上验证批量处理 4 个声部时未获得加速，原因是时频序列长度约 283,000 个令牌已占满计算资源。
- **核心超参数与配置**：U-Net 确定性模型采用 Adam 优化器，学习率为 \(1 \times 10^{-4}\)，训练 170 个周期，扩散模型训练 280 个周期，噪声对数均值为负 3.0。一致性模型以扩散检查点初始化，采用 RAdam 优化器，学习率为 \(1 \times 10^{-5}\)，指数移动平均率为 0.999，辅助损失权重为 0.7，Slakh2100 轨总步数为 18 步，MUSDB18 轨为 10 步。
- **推理速度与部署开销**：U-Net 确定性模型耗时 114 ms，实时率为 0.009，扩散精修耗时 570 ms，实时率为 0.048，单步一致性模型耗时 228 ms，实时率为 0.019。BS-RoFormer 确定性模型耗时 231 ms，实时率为 0.021，单步一致性精修耗时 1,291 ms，实时率为 0.117，两步为 2,351 ms，实时率为 0.214。参数量方面 U-Net 单模型为 405M，BS-RoFormer 确定性主干为 131M，精修分支为 180M。
- **开源产物与协议状态**：代码与检查点已公开，地址为 <https://github.com/Russell-Izadi-Bose/DiCoSe>，试听页地址为 <https://consistency-separation.github.io/>，说明文档覆盖安装与微调用法。
- **附录与补充材料要点**：所给材料未见附录，方法与评测细节均在正文第 3 节至第 5 节交代，参考文献后无补充实验或证明。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Slakh 上扩散 SI-SDRI 由 21.32 dB 提至 23.00 dB、四步 CD 达 24.20 dB，SDR 由 10.89 dB 提至 11.95 dB 且容量对照证实非堆参量所致。

- 核心优势：MUSDB 上 SDR 由 9.99 dB 提至 10.58 dB、两步 CD 达 10.70 dB，SI-SDRI 由 15.10 dB 提至 15.65 dB，在已是最优骨干上刷新 SOTA。

- 核心优势：实测 RTF 显示 U-Net 扩散 0.048 远快于 MSDM 的 0.386，单步 CD 降至 0.019 且质量更高，SIR/SAR 泄漏与伪影同步下降。

- 主要短板：作者承认扩散精炼抬高噪声底并限制感知质量，结论仅限参考型客观指标而无 MOS 与 UTMOS 等代理指标验证。

- 主要短板：吉他单茎 Det×2 的 SI-SDRI 低于单模型且单步 CD 的 SI-SDRI 略低于扩散，Slakh 保留静音茎致虚高且 All 权重未说明。

- 主要短板：学生超越教师归因于辅助 DSM 提供目标直接监督属推测，无去辅助损失隔离对照，且 U-Net 优势存在三处架构差异同变。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
