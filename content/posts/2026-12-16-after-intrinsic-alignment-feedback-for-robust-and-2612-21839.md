---
title: "AFTER: Intrinsic Alignment Feedback for Robust and Alignment-Aware Text-to-Speech"
date: 2026-12-16
draft: false
tags: [文本到语音, 强制对齐, 注意力机制, 自回归模型]
categories: [论文速递]
description: "AFTER 在主干冻结下用单头高斯混合隐马尔可夫模型提取对齐状态，再以软掩码改善困难与长文本合成并以轻量标定器恢复物理时间戳，相似度与预测质量基本保持。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21839"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结主干如何靠内在注意力同时做稳健合成与进度追踪"
paper_digest_original_title: "AFTER: Intrinsic Alignment Feedback for Robust and Alignment-Aware Text-to-Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21839v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21839v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21839v1.pdf"
paper_digest_version_manifest_sha256: "15934777ce53f82b9d560a359afd53a27255ffdad0af856882be254c634d96b8"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"}]
paper_digest_primary_method: "注意力机制"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "AFTER 在主干冻结下用单头高斯混合隐马尔可夫模型提取对齐状态，再以软掩码改善困难与长文本合成并以轻量标定器恢复物理时间戳，相似度与预测质量基本保持。"
paper_digest_reader_sections: [{"heading":"难句长文易错与打断时进度未知：全双工对话的两道门槛","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结主干下的三路分工：建模、稳健解码与进度标定","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"移动分量与注意力沉的刻画：单头三成分与在线软掩码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"连续坐标与轻量残差：从头状态到物理时间戳","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"难例、长文与对齐误差：主表、开销与前瞻的联合研判","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界、代价与可复现前提：何时可用、何时需谨慎","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Hankun Wang"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Borui Zhang"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Bohan Li"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Zhihan Li"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Yiwei Guo"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China"],"name":"Kai Yu"}]
paper_digest_abstract_sha256: "3cc0775f01f0d58a615017a96eddd65e1a979b967e109221014d6c5f6d17e32e"
paper_digest_sidecars: {"citation.bib":{"sha256":"64b9061ad383bb82550c5292c158c544ed5b0429760f63ba860e1ace7c20a697","url":"/audio-research-portal/client/papers/2026-12-16/2612-21839/citation.bib"},"citation.json":{"sha256":"b1b9c39738b09cb8d482bf82df0de0a4f52cdc0e30de0431139dcb4b918191b3","url":"/audio-research-portal/client/papers/2026-12-16/2612-21839/citation.json"},"citation.ris":{"sha256":"b94d2c161088f2e3308b26fb0f9661392a1e3a4166d441fcb2a16c3a4849d6a9","url":"/audio-research-portal/client/papers/2026-12-16/2612-21839/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c203e2996d4aff46777691be1571d64f484d4640245b169cf2a3780d89a84080","url":"/audio-research-portal/client/papers/2026-12-16/2612-21839/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a3f1a06cd7f955f9a3fbcd371097cc1d07b2bb58df0bd242eebd6f2a1dad9972"
paper_digest_api_reader_plan_sha256: "b8fa89200d92641644ecb2b9a47c259dee001b2803f3275a9a6382185a7f4a21"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3359a690518cb5770fe609d3a00acfbf5669a872956c4230bdad13bab88e62f4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0d5c00e9dc8455e8bf3a1df5785365c2ae0ba6da36da4bbe91773b2e74cdb499"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "841fb0821ab613f6404249642daa5b2bd859a94f286bac6e26452a8a91df7c0f"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3977cf13b653b529f9c75e49cae480c4654de4cd9d7c841e5153c554d32a9c7d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结主干如何靠内在注意力同时做稳健合成与进度追踪

> 英文题目：*[AFTER: Intrinsic Alignment Feedback for Robust and Alignment-Aware Text-to-Speech](https://arxiv.org/abs/2612.21839v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.4/10 | 清晰度 7.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Hankun Wang：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China
- Borui Zhang：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China
- Bohan Li：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China
- Zhihan Li：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China
- Yiwei Guo：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China
- Kai Yu：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, China, and MoE Key Lab of Artificial Intelligence, Jiangsu Key Lab of Language Computing, China

## 📌 核心摘要

**问题与瓶颈：** 待解决的是自回归文本到语音任务，输入为长度 T 的文本词元序列，输出为长度 S 的语音单元序列，流式全双工对话还要求在用户打断时知道已说到文本何处。现有路线一是用硬窗口限制注意力，二是检测失败后回滚再生，三是外挂需完整波形的强制对齐器。硬窗口会压制正确合成所需的窗外注意力并在部分模型上使误差回升，回滚需要音频缓冲与二次生成，外挂对齐器需等待波形渲染并增加系统与推理开销。

**核心思路与方法架构：** 与最接近基线 ACI 的差异是保持预训练主干冻结，为每个注意力头独立拟合刻画注意力分布结构的三成分高斯混合隐马尔可夫模型，再用其在线推断位置生成软掩膜并用轻量校准器映射到物理时间。沿一条难例看，文本长度为 T，语音已生成到第 s 步，观测到第 s 行文本注意力行向量，经反向 KL 评分与维特比递推得到当前潜在文本位置估计，再代入该头参考分布得到掩膜权重，对文本行加权归一化后与非文本历史合并输出，同时把多头位置均值加残差校正得到连续对齐坐标。Qwen3-TTS 与 CosyVoice3 每语音步最多推进一个文本词元，VoxCPM2 与 dots.tts 因单步覆盖更长音频区间而允许最多推进两个文本词元，主干与混合模型在推理与校准训练中保持冻结，仅校准编码器与 LSTM 更新，全文本与流式文本共用同一可见前缀机制。

**关键实验与核心代价：** 在全文本输入的 Extended en-hard 上，VoxCPM2 的 WER（词错率，越低越好 ↓）为 ACI 8.16% 与 ACI 2 7.10%，后者低于前者。在同一设置的 zh-hard 上，VoxCPM2 的 CER（字错率，越低越好 ↓）为 ACI 4.75% 与 ACI 2 3.60%，后者低于前者。在 Long-TTS-Eval 长文本子集全文本 VoxCPM2 上，英文 WER 为 LACI 13.62% 与 ACI 2 9.64%，后者低于前者，中文 CER 为 LACI 10.00% 与 ACI 2 8.44%，后者低于前者。在普通集上，全文本普通英文 WER 为 Raw 0.94% 与 ACI 2 0.93%，两者基本持平，SIM（说话人相似度，越高越好 ↑）为 Raw 75.3% 与 ACI 2 75.3%，两者相等。代价方面，硬掩膜与前向 KL 均使误差回升，5 分钟与 10 分钟生成的三项时延开销均在 -0.37% 至 +0.74% 区间且报告与未融合实现比特一致，NISQA（语音质量预测，越高越好 ↑）与 SIM 与 Raw 相当，全篇未提供人工主观 MOS 听测。

**适用边界与深读导览：** 结论成立前提是冻结自回归主干本身已具备可辨认的对角注意力结构且难例仍在解码器可纠偏范围内，低帧率模型的校准边界仍较粗，流式难例评测仅覆盖 Qwen3-TTS 与 CosyVoice3，长文本评测仅覆盖 Qwen3-TTS 与 VoxCPM2。值得深查的是软掩膜平台阈值与抑制强度如何在保留注意力汇点与移动峰之间取得平衡，以及四头均值加残差的相对校准为何在零前视下已能逼近完整 utterance 精度，附录 A 至 D 给出了路径目标、GEM、流式可见性与校准边界解码的推导与参数设置。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/BytedanceSpeech/seed-tts-eval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 难句长文易错与打断时进度未知：全双工对话的两道门槛

自回归语音合成把高保真波形生成与因果解码结合，可在目标文本到达后逐段输出语音，因而被用于同时听与说的全双工对话系统。原文把剩余困难归纳为两类。第一类是合成稳健性，困难文本或长文本仍会出现漏字、重复与提前终止，大规模训练也不能完全消除。第二类是合成进度追踪，系统需要在流式播放过程中知道目标回复中哪一部分已经说出，否则在用户打断时只能依据计划文本更新对话状态，与用户实际听到的内容错位。

为提升稳健性，训练阶段的做法是在训练中引入音素级对应关系，帮助合成器跟随文本位置。这类做法需要大规模可靠对齐标注并从头训练大模型，在小范围数据上继续调整又可能损害泛化，因而近年大规模系统很少采用。解码阶段的做法是直接利用预训练模型自身的注意力。早期方法把选定头的注意力限制在推测文本位置附近的硬窗口内，但硬窗口会压制正确合成所依赖的窗口外注意力。只在检测到错误时回退并再生的做法仍依赖同一硬窗口，且需要攒够可播放音频才能修复，不利于低时延输出。

为支持进度追踪，一种做法是在合成模型之外再接外部强制对齐器，从已渲染波形与文本中恢复时间戳。这类做法通常需要完整话语并等待波形生成，带来渲染延迟与额外模型开销，难以在合成进行中给出逐段更新。另一种做法是在语音模型内部加入自行监听机制或从离散语音词元序列中匹配文本进度，但需要改动模型结构并追加训练，或依赖采样得到的词元序列并单独训练文本语音匹配器。原文强调，理想的进度信号应直接来自冻结主干自身的注意力状态，不增加独立对齐模型。

本文提出的 AFTER 在主干冻结前提下，把每个头的语音到文本注意力看作内在对齐反馈。框架先对每个头拟合三组分高斯混合隐马尔可夫模型，其中移动组分跟随潜在文本位置，另两个固定组分刻画首尾注意力汇聚，再用反向散度衡量观测注意力行与参考分布的一致性并经维特比递推得到单调路径。注意力约束推理第二版把当前推断位置对应的参考分布归一化为带平台与下界的软掩码，只压低低概率位置并保留高概率位置之间的相对权重，同时把控制融入融合注意力内核而不物化完整注意力矩阵。对齐标定器则把多头位置均值与头输出编码结合，预测标量修正并经截断与单调约束恢复词边界时间戳，支持离线对齐与在线追踪两用。

### 冻结主干下的三路分工：建模、稳健解码与进度标定

AFTER 保留预训练自回归语音合成主干冻结，新增三部分分工。注意力建模从冻结模型的注意力中提取内在对齐状态。注意力约束推理第二版在解码中在线推断当前文本位置并施加软掩码。对齐标定器把多个头的状态均值与头输出结合，输出物理坐标校正。全文评估覆盖完整文本输入与流式文本输入两种方式，流式输入在语音生成开始时仅能看到文本前缀，文本与语音按交错到达推进。

【教学例子】以图 2 上方所示英文绕口令文本为例，记文本词元序列长度为 \(T\)，语音词元序列长度为 \(S\)，拼接为 \(T+S\) 长度。1 秒音频在不同主干下对应不同语音步数。按原文披露的表示帧率，Qwen3-TTS 为 12.5 Hz，1 秒约 12 个至 13 个语音词元。CosyVoice3 为 25 Hz，1 秒约 25 个语音词元。VoxCPM2 与 dots.tts 为 6.25 Hz，1 秒约 6 个至 7 个语音词元。完整预 Softmax 注意力逻辑矩阵形状为 \((T+S) \times (T+S)\)，经文本键归一化得到 \(S \times T\) 的语音到文本注意力矩阵，行向量记为 \(a_{s}\)，类型为文本位置上的分类分布，头输出维度等原文未披露具体数值。

下一段示意总体走向，有助于对照后文两路细节。顶层灰框标注雪花符号表示主干冻结，并列出 Qwen3-TTS、CosyVoice3、VoxCPM2 与 dots.tts 等适用主干。箭头向下进入注意力建模，高斯混合隐马尔可夫模型输出内在对齐反馈，再分叉为右上稳健困难与长文本合成与右下进度追踪。外框标注 AFTER 面向全双工对话。

![原论文 Figure 1：Overview of AFTER. Attention modeling infers alignment states from a pretrained TTS model.](/audio-research-portal/images/papers/2612.21839/figure-1-cf4d35ea80054f54.png)

*论文图 1：冻结主干下内在对齐反馈的总体走向，左侧建模提取状态，右侧分出稳健解码与进度追踪（原论文 Figure 1）。*

该走向把训练时间方向的离线拟合与在线使用分开。拟合阶段用教师强制前向得到完整注意力图并做前向后向推断。合成阶段按语音步递增，用因果维特比更新得到当前状态并立即作用于同一行的注意力权重，不等待未来语音。检索与融合也分开。检索指按权重与宽度筛选并按拟合误差排序选头。融合指掩码只重分布文本内部权重，保持文本总质量不变并与非文本历史输出按在线 Softmax 合并。

### 移动分量与注意力沉的刻画：单头三成分与在线软掩码

语音合成中一步解码错误会改变后续输入，导致重复或漏词。AFTER 不改主干，转而刻画每个头注意力是否可靠。潜状态 \(z_{s}\) 取值于 1 至 \(T\)，表示第 \(s\) 个语音步对应的文本位置。完整路径要求从 1 起到 \(T\) 止，每步保持或前进一个位置。观测为整行文本注意力分布 \(a_{s}\)，保留多峰与首尾沉现象，而非只取加权平均位置。

#### 移动分量与注意力沉的建模

每个头用三成分混合描述参考分布 \(q\)。编号为 0 的移动分量中心跟随潜位置 \(z\)，左右两侧分别用 \(\sigma_{0,L}\) 与 \(\sigma_{0,R}\) 描述非对称宽度。编号为 1 与 2 的平稳分量中心固定在文本首尾偏移处，用于吸收注意力沉。观测行与参考分布同为文本位置上的分类分布，一致性用反向相对熵衡量，反向的选型偏好参考分布峰值被观测支撑的状态，惩罚在观测小质量处放大量参考质量的情形。

参数拟合在冻结主干上用教师强制前向收集注意力图，每个头独立做广义期望最大化。前向后向计算状态后验，混合更新减小加权反向相对熵并加二次正则防止漂移与过扩散，转移概率由期望转移计数更新。候选需同时满足移动分量权重 \(\pi_{0}\) ≥ 0.8 且左右方差均值 \(((\sigma_{0,L}^{2}+\sigma_{0,R}^{2})/2)\) ≤ 16.5，相等时进入候选集。候选内按离线维特比路径上观测与参考分布的平均平方 Hellinger 距离由小到大排序，取前列用于控制与标定。拟合用每语言 1,000 条拟合与 200 条验证，分别取自 AISHELL-3 与 LibriTTS。

#### 在线软掩码与融合内核

下一段对照原图理解窄头与宽头的差异化控制，有助于看清单峰与宽峰的不同处理。上方流程显示由拟合参数得到参考分布，经反向相对熵得到发射分数，再做维特比更新与取最大得到在线状态，进而查表得到掩码并作用于观测行。下方两行分别展示第 4 层第 1 头与第 13 头在各阶段的热图与单步剖面。

![原论文 Figure 2：Attention modeling and adaptive inference control.](/audio-research-portal/images/papers/2612.21839/figure-2-8b1e1fcc0acb8617.png)

*论文图 2：单头拟合与在线软掩码控制流程，下方对比窄头与宽头的掩码形态（原论文 Figure 2）。*

第 4 层第 1 头拟合宽度为 \(\sigma_{0,left}\) ＝ 0.32 与 \(\sigma_{0,right}\) ＝ 0.29，分布尖锐。同一图右下显示第 13 头宽度为 1.42 与 1.91，分布明显更宽。中间表格中第 4 层第 1 头在线状态示例为 \(\hat{z}_{s}\) ＝ 18，对应掩码列呈细亮对角线。第 13 头示例为 22，对应掩码列呈较宽亮带。受控注意力列保留原有峰形并压制远离参考的散点，说明软掩码在高概率处保持单位平台，在低概率处按比例下压。

掩码由参考分布最大值归一化后经阈值 \(\tau\) 构造，平台内权重为 1，平台外线性衰减至下界。原文默认强度 \(\lambda\) ＝ 0.99 与阈值 \(\tau\) ＝ 0.01，Qwen3-TTS 在流式文本输入下用较温和的强度 \(\lambda\) ＝ 0.95。设掩码为 \(w_{s}\)，受控行满足观测行逐点相乘再按文本位置重归一化，文本总质量与非文本权重不变。融合内核让非控制头走标准融合注意力一次，对齐头先分块累积非文本历史的在线 Softmax 统计量，再计算可见文本逻辑、更新状态、构造偏置并合并输出，数学等价且不物化完整注意力矩阵，不重复扫描语音历史。

### 连续坐标与轻量残差：从头状态到物理时间戳

潜状态按模型词元索引，直接比较不同分词器的模型并不一致，且各头存在超前或滞后，也不显式表示句间静音。对齐标定器把离散单位映射到连续坐标。记对齐粒度单位数为 \(T'\)，音频起点与终点分别位于 0 与 \(2T'+1\)。每个单位 \(t'\) 占据 \([2t'-1,2t']\)，相邻间隙表示首尾与间隔静音。英文用词、中文用字作为公共单位，模型词元经字符跨度映射到单位中心。

每个标定用头经维特比解码得到文本词元位置，再映射为坐标 \(\kappa_{s}^{[h]}\)。多头均值记为 \(\bar{\kappa}_{s}\)，作为粗进度估计。共享编码器把各头输出 \(o_{s}^{[h]}\) 投到 64 维并与各自坐标拼接，残差网络预测标量校正 \(\Delta_{s}\)，得到 \(\bar{\kappa}_{s}+\Delta_{s}\)。监督把 Montreal 强制对齐器边界插值为每语音步参考坐标 \(\kappa_{s}^{\mathrm{ref}}\)，损失为 \(S\) 步平均绝对误差。推理时裁剪并强制单调得到 \(\hat{\kappa}_{s}\)，再用阈值穿越在相邻语音步端点间插值恢复起止时间戳。

下一段对照标定框图理解加法与单调约束的去向，有助于区分训练时间方向的完整监督与在线时的因果前缀。上方推理框显示注意力经停止梯度得到头状态均值与头输出，头输出进标定器得到学习校正。示例标注均值 3.71 加校正 0.54 得到 4.25，再经强制单调得到单调坐标并恢复词边界时间戳。下方训练目标框显示参考边界经插值得到参考坐标并计算平均绝对误差。

![原论文 Figure 3：Alignment calibration. The calibrator adds a learned correction ∆s to the mean coordinate κs…](/audio-research-portal/images/papers/2612.21839/figure-3-6eb98c1761455ce3.png)

*论文图 3：均值坐标加学习校正的标定框图，上为推理下为训练目标（原论文 Figure 3）。*

该设计把训练与推理的可用上下文分开。离线标定用双向长短期记忆网络看完整序列，在线标定用单向长短期记忆网络只看至 \(s+\omega\) 的前缀，\(\omega\) ＝ 0 时仅用当前及历史，\(\omega\) 大于 0 时允许固定步数未来语音。两种标定共享训练数据、特征构造、损失与边界解码，主干与拟合参数冻结且输出在进编码器前截断梯度。标定器总量不足 0.9M 参数，绝对基线用 256 隐单元约 1.06M 参数只看头输出而不看隐马尔可夫位置，构成是否复用内在状态的对照。

### 难例、长文与对齐误差：主表、开销与前瞻的联合研判

评测协议与公平性先行。困难文本用中文 Seed-TTS-Eval 困难集 400 条与自建英文 200 条绕口令加 200 条重复词句，英文配 Seed-TTS-Eval 提示，每配置用 3 个固定种子共 1,200 个合成试次。普通英文 1,088 条与中文 2,020 条各用一个固定种子检验日常合成。同一模型内各策略共享检查点、目标文本、提示、采样参数与随机种子，采样温度等具体数值原文未披露，不作补充。

指标口径需区分合并方式。内容准确性用英文词错误率与中文字符错误率衡量，每话语取两种识别器中编辑距离较小者，再按参考字词总数合并，属于按样本合并。说话人相似度与 NISQA 先在试次内按 10 秒窗时长加权，再在集合内试次等权，中英文集合等权。完整文本输入下对 7 个检查点等权，流式文本输入下对 4 个检查点等权。人工听测缺席，质量侧仅有 NISQA 神经代理，需与主观平均意见分区分。

#### 困难与普通文本的合成稳健性

下表为完整文本输入下扩展困难分片的结果，覆盖 7 个检查点与原始解码、注意力约束推理、局部约束推理与第二版共 4 种策略。英文看词错误率越低越好，中文看字符错误率越低越好，相似度越高越好，有助于判断困难绕口令与重复文本上的收益是否伴随音色漂移。

| Model Strategy | Ext. en-hard WER (%)↓ | zh-hard CER (%)↓ | SIM (%)↑ |
| --- | --- | --- | --- |
| Raw | 8.08 | 5.88 | 72.7 |
| ACI [10] | 8.16 | 5.26 | 72.7 |
| Qwen3-TTS 0.6B |  |  |  |
| LACI [11] | 8.77 | 5.91 | 72.6 |
| ACI 2 | 7.73 | 5.17 | 72.7 |
| Raw | 7.93 | 5.05 | 72.6 |
| ACI | 8.38 | 4.84 | 72.4 |
| Qwen3-TTS 1.7B |  |  |  |
| LACI | 8.09 | 5.12 | 72.7 |
| ACI 2 | 6.87 | 4.05 | 72.4 |
| Raw | 9.09 | 4.34 | 73.0 |
| ACI | 8.13 | 3.77 | 73.1 |
| CosyVoice3 |  |  |  |
| LACI | 8.43 | 4.03 | 73.0 |
| ACI 2 | 7.60 | 3.22 | 73.1 |
| Raw | 8.13 | 3.73 | 72.3 |
| ACI | 7.32 | 4.15 | 72.5 |
| CosyVoice3 RL |  |  |  |
| LACI | 7.86 | 3.29 | 72.4 |
| ACI 2 | 7.08 | 2.69 | 72.5 |
| Raw | 9.56 | 6.58 | 71.7 |
| ACI | 8.16 | 4.75 | 71.7 |
| VoxCPM2 |  |  |  |
| LACI | 8.53 | 6.43 | 71.7 |
| ACI 2 | 7.10 | 3.60 | 71.9 |
| Raw | 8.48 | 5.92 | 77.7 |
| ACI | 8.47 | 4.63 | 77.7 |
| dots.tts Base |  |  |  |
| LACI | 8.61 | 5.88 | 77.8 |
| ACI 2 | 7.56 | 4.03 | 77.8 |
| Raw | 8.29 | 6.01 | 78.2 |
| ACI | 8.36 | 5.01 | 78.1 |
| dots.tts SOAR |  |  |  |
| LACI | 8.56 | 5.62 | 78.2 |
| ACI 2 | 7.69 | 4.07 | 78.1 |

该表显示第二版在 7 个检查点上同时取得英文与中文最低错误率。以 VoxCPM2 为例，英文词错误率为 9.56% 时原始解码对应值，第二版对应 7.10%，中文字符错误率原始解码为 6.58%，第二版为 3.60%。其余模型方向一致，相似度保持在原始解码附近，如 Qwen3-TTS 1.7B 原始解码相似度为 72.6%，第二版为 72.4%。硬窗口在部分模型上英文恶化，而第二版未出现该反弹，说明软掩码在保留高概率相对权重时仍能压制远离参考的位置。

下表为普通分片的平均表现，分为完整文本输入与流式文本输入两组，指标方向与上表相同。该表用于检验困难文本上的控制是否损伤日常合成，需同时看错误率与相似度是否保持。

| Input Strategy | en WER (%)↓ | zh CER (%)↓ | SIM (%)↑ |
| --- | --- | --- | --- |
| Raw | 0.94 | 0.48 | 75.3 |
| ACI [10] | 0.97 | 0.48 | 75.3 |
| Full-text |  |  |  |
| LACI [11] | 0.90 | 0.49 | 75.3 |
| ACI 2 | 0.93 | 0.49 | 75.3 |
| Raw | 0.93 | 0.51 | 73.7 |
| ACI | 0.97 | 0.93 | 73.6 |
| Streaming |  |  |  |
| LACI | 0.90 | 0.52 | 73.7 |
| ACI 2 | 0.84 | 0.47 | 73.8 |

普通分片上第二版未系统性损伤日常合成，但并非每列最优。完整文本输入下英文词错误率最低为局部约束推理的 0.90%，第二版为 0.93%。中文字符错误率最低为原始解码与注意力约束推理的 0.48%，第二版为 0.49%。流式输入下第二版取得英文 0.84% 与中文 0.47% 与相似度 73.8%，三项均为该组最优。两组相似度与原始解码接近，完整文本输入下 4 种策略相似度均为 75.3%，说明日常文本上控制接近无感。

#### 长文本与推理开销

下表为长文本子集的单次请求合成，英文 68 篇 300 个至 600 个空白分隔词，中文 65 篇 600 个至 950 个汉字，每策略每模型用 3 个种子得到英文 204 个与中文 195 个试次。策略新增第二版与局部约束推理的组合，另有 NISQA 越高越好，有助于判断长时程累积误差与感知质量的走向。

| Model | Strategy | en WER (%)↓ | zh CER (%)↓ | SIM (%)↑ | NISQA↑ |
| --- | --- | --- | --- | --- | --- |
|  | Raw | 9.25 | 19.93 | 59.6 | 3.59 |
| Qwen3-TTS | ACI [10] | 6.92 | 14.95 | 62.5 | 3.66 |
| 0.6B | LACI [11] | 7.89 | 18.77 | 60.5 | 3.61 |
| Streaming | ACI 2 | 5.81 | 14.42 | 61.8 | 3.65 |
|  | ACI 2 + LACI | 5.52 | 14.08 | 63.0 | 3.69 |
|  | Raw | 6.61 | 10.57 | 62.3 | 3.91 |
| Qwen3-TTS | ACI | 7.57 | 10.18 | 61.3 | 3.88 |
| 1.7B | LACI | 6.87 | 10.95 | 61.6 | 3.88 |
| Full-text | ACI 2 | 6.10 | 10.08 | 61.9 | 3.90 |
|  | ACI 2 + LACI | 5.36 | 8.70 | 62.6 | 3.93 |
|  | Raw | 8.48 | 16.88 | 56.9 | 3.77 |
| Qwen3-TTS | ACI | 6.76 | 13.82 | 58.4 | 3.70 |
| 1.7B | LACI | 8.63 | 15.09 | 58.6 | 3.82 |
| Streaming | ACI 2 | 6.31 | 14.17 | 57.9 | 3.81 |
|  | ACI 2 + LACI | 5.74 | 12.65 | 59.2 | 3.85 |
|  | Raw | 16.88 | 11.47 | 62.6 | 4.30 |
|  | ACI | 17.66 | 10.90 | 59.7 | 4.21 |
| VoxCPM2 |  |  |  |  |  |
|  | LACI | 13.62 | 10.00 | 61.3 | 4.28 |
| Full-text |  |  |  |  |  |
|  | ACI 2 | 9.64 | 8.44 | 61.4 | 4.27 |
|  | ACI 2 + LACI | 9.75 | 8.31 | 61.5 | 4.27 |

长文上第二版在 4 种模型与输入组合中均降低英文与中文识别错误。流式 Qwen3-TTS 0.6B 英文原始解码为 9.25%，第二版为 5.81%。VoxCPM2 英文原始解码为 16.88%，第二版为 9.64%。硬窗口在完整文本 Qwen3-TTS 1.7B 与 VoxCPM2 上英文恶化，如 VoxCPM2 注意力约束推理为 17.66%，高于原始解码。组合策略在三组中进一步降低错误，仅 VoxCPM2 英文第二版单独 9.64% 略优于组合 9.75%。相似度与 NISQA 与原始解码接近，但 VoxCPM2 相似度最高仍为原始解码的 62.6% 与 NISQA 的 4.30，说明内容收益不自动转化为音色与预测质量最优。

下表为长时程 5 分钟与 10 分钟完整文本生成的耗时对比，含大语言模型执行时间、完整合成时间与首音频延迟三列。括号内为相对配对原始解码的开销，正负表示快慢，有助于判断持续对齐反馈是否引入可感知的额外负担。

| Duration | LLM time (s)↓ | Synthesis time (s)↓ | First audio (ms)↓ |
| --- | --- | --- | --- |
| Qwen3-TTS 1.7B |  |  |  |
| 5 min | 10.32 (−0.37%) | 32.90 (−0.12%) | 61.16 (+0.05%) |
| 10 min | 21.83 (+0.12%) | 66.95 (+0.04%) | 81.20 (+0.42%) |
| dots.tts Base |  |  |  |
| 5 min | 4.87 (+0.74%) | 79.07 (−0.01%) | 130.11 (−0.18%) |
| 10 min | 10.32 (+0.41%) | 267.52 (+0.39%) | 144.96 (+0.36%) |

三列开销均小于 1%，区间为负 0.37% 至正 0.74%。Qwen3-TTS 1.7B 在 5 分钟上大语言模型时间为 10.32 s，开销为负 0.37%。dots.tts Base 在 10 分钟上合成时间为 267.52 s，开销为正 0.39%。首音频延迟在 Qwen3-TTS 上为 61.16 ms 与 81.20 ms，在 dots.tts Base 上为 130.11 ms 与 144.96 ms，对应首个可播放块分别为 320 ms 与 80 ms。原文同时报告与未融合实现逐位一致，覆盖隐状态、控制状态、键值缓存与输出波形。

#### 物理对齐的离线与在线标定

下一段对照条形图理解标定带来的数量级变化，有助于区分离线与在线前瞻的作用。横轴为边界平均绝对误差，单位为 ms，对数刻度，越短越好。纵向分 CosyVoice3、Qwen3-TTS、VoxCPM2 与 dots.tts 四组，每组内含未标定、绝对基线、相对校准器在线前瞻 0 步至 2 步与离线共 6 条，顶部虚线为专用离线对齐器的参照。

![原论文 Figure 5：Alignment boundary MAE (in ms, logarithmic scale) against MFA reference boundaries across…](/audio-research-portal/images/papers/2612.21839/figure-5-7e126be39a9a6e94.png)

*论文图 5：四模型双语边界平均绝对误差条形对比，含在线前瞻与离线结果（原论文 Figure 5）。*

dots.tts 未标定中文为 530.0 ms，英文为 460.7 ms，为四组中最高，离线相对校准后中文为 101.9 ms，英文为 84.4 ms。CosyVoice3 离线相对校准为中文 39.0 ms 与英文 25.6 ms，优于同图顶部标注的 MMS 中文 69.1 ms 与英文 44.1 ms 以及 Qwen3 强制对齐器中文 44.3 ms 与英文 27.4 ms。零前瞻相对校准在四模型双语上均优于绝对基线，在线 2 步前瞻进一步缩小与离线的差距。例外是 VoxCPM2 英文 2 步为 65.0 ms，略差于 1 步的 63.2 ms，未呈现单调改善。前瞻物理时长按帧率折算，CosyVoice3 每步为 40 ms，Qwen3-TTS 每步为 80 ms，VoxCPM2 与 dots.tts 每步为 160 ms。

### 边界、代价与可复现前提：何时可用、何时需谨慎

适用边界先行。方法假设解码器自注意力中存在可被三成分刻画的对齐头，筛选依赖移动分量权重与宽度阈值以及验证集拟合误差排序。若某主干对齐头过少或注意力沉过重，候选可能不足。状态推进按语音步至多前进一个或两个文本词元，长文本中若语音帧率过低，单步跨越的音频更长，标定粗化。低帧率主干离线误差仍明显大于高帧率主干，虽可用于进度追踪，但精细程度不及高帧率主干。

代价与未验证范围需明确。稳健性收益集中在困难与长文本，普通文本几乎无感，相似度与 NISQA 仅为神经代理，未做人工听测平均意见分对比，感知质量结论以预测值为限。方差与置信区间原文未披露，种子固定为 3 个或 1 个。组合策略虽多数更优但增加回退与重播逻辑，低时延流式需考虑缓冲。外部专用对齐器在部分模型上仍具竞争力，不能视为全面替代。

工程选型与复现前提集中在冻结边界与超参。训练侧主干与拟合参数冻结，仅标定器可训练，上下文编码器共享，长短期记忆网络分在线单向与离线双向，预算不足 0.9M 参数，优化器为 AdamW，学习率为 0.0003，权重衰减为 0.0001，梯度裁剪阈值为 1，批量为 16，训练 50 轮。推理侧掩码默认强度为 0.99 与阈值为 0.01，流式下 Qwen3-TTS 取强度 0.95，头数在开发集上按英文与中文平均误差最小在 1 个至 16 个间选择。附录可见符号表、路径目标等价性、参考分布构造、广义期望最大化、流式可见性扩展、融合内核算法、坐标映射与边界恢复及基线头筛选与窗口半径细节。

开放状态需区分三件事。论文正文给出演示页地址，所给材料未见该地址的本次可达验证，不作可用断言。第三方 Seed-TTS-Eval 链接验证为可用，仅证明链接可达。权重下载与系统直接运行状态原文未披露。复现困难文本需自建英文绕口令与重复集并注意开发集与测试集的最长公共子串仅为英文 3 个连续词与中文 4 个连续字，避免泄露。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Qwen3-TTS 表示帧率为 12.5 Hz，CosyVoice3 为 25 Hz，VoxCPM2 与 dots.tts 为 6.25 Hz。在线前瞻每步对应 CosyVoice3 为 40 ms 与 Qwen3-TTS 为 80 ms 与另两模型为 160 ms，首个可播放块为 320 ms 与 80 ms，采样率与帧长步长等原文未披露
- **训练与评测数据**：注意力拟合每语言用 1,000 条拟合与 200 条验证，分别取自 AISHELL-3 与 LibriTTS。标定训练用 44,918 条，测试用 1,672 对，含中文 809 条与英文 863 条，共 18,798 个参考单位。困难评测用中文 400 条与自建英文 400 条，每配置 3 个种子共 1,200 试次。普通英文 1,088 条与中文 2,020 条。长文含英文 68 篇与中文 65 篇，开发集每语言 50 条中各含绕口令 25 条与重复词句 25 条，提示音频取自 Common Voice 测试集并按语言区分说话人
- **算力与训练耗时**：原文未披露训练与推理所用 GPU 型号数量、训练步数耗时与显存占用，仅披露长时程 5 分钟与 10 分钟的配对耗时对比，测试经预热后交错运行并保持编译与执行图优化与输入文本与逐步语音反馈一致，报告中位数耗时与相对原始解码的百分比开销
- **核心超参数与配置**：软掩码默认强度为 0.99 与阈值为 0.01，流式下 Qwen3-TTS 取强度 0.95。候选需权重不小于 0.8 且均方宽度不大于 16.5。广义期望最大化外层为 20 轮，每轮含 3 个优化步。标定器不足 0.9M 参数，在线单向隐单元为 232 个，离线双向每向为 137 个，绝对位置对照为 256 个隐单元共 1.06M 参数，编码维度为 64，批量为 16，训练为 50 轮，学习率为 0.0003，权重衰减为 0.0001，梯度裁剪阈值为 1
- **推理速度与部署开销**：5 分钟与 10 分钟生成上主干大语言模型时间与合成时间与首音频延迟相对原始解码开销均小于 1%，区间为负 0.37% 至正 0.74%，首个可播放块在 Qwen3-TTS 为 320 ms 而 dots.tts 为 80 ms，均从请求开始计时，并与未融合实现在隐状态与控制器状态与键值缓存与输出波形上逐位一致
- **开源产物与协议状态**：论文正文给出演示页地址，所给材料未见该地址的本次可达验证。第三方 Seed-TTS-Eval 链接验证为可用，仅证明链接可达。七个完整文本与四个流式检查点均用官方发布权重，权重下载与系统直接运行状态原文未披露
- **附录与补充材料要点**：所给材料可见附录符号表、路径目标等价性、参考分布构造、广义期望最大化推导、流式可见性扩展与多步推进、融合注意力算法与文本质量守恒、坐标映射与边界恢复及基线头筛选与窗口半径细节，离线用双向结构而在线用单向结构并共享训练数据与特征构造与损失与解码规则

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21839v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VoxCPM2 全文本英文 WER 由 Raw9.56% 降至 ACI2 的 7.10%，中文 CER 由 6.58% 降至 3.60%，四个家族双语一致低于 Raw 与 ACI。

- 核心优势：CosyVoice3 离线校准中文 39.0 ms 与英文 25.6 ms 均低于 MMS 与 Qwen3-ForcedAligner，在线 ω=2 已接近离线精度。

- 核心优势：5 分钟与 10 分钟三项时延开销在 -0.37% 至 +0.74% 区间且报告与未融合实现比特一致，SIM 与 NISQA 与 Raw 相当。

- 主要短板：全篇无人工主观 MOS 或 CMOS 与听众数及置信区间，仅用 NISQA 预测质量佐证，存在主客观背离风险。

- 主要短板：对齐以 MFA 边界为监督与参考致其自身误差进入训练目标与评测分母，低帧率 dots.tts 离线仍粗达中文 101.9 ms。

- 主要短板：流式难例仅覆盖 Qwen3-TTS 与 CosyVoice3，长文本仅覆盖 Qwen3-TTS 与 VoxCPM2，跨家族与极长请求泛化未穷举。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
