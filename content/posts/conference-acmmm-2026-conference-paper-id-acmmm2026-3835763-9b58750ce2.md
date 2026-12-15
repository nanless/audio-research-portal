---
title: "AudioKV: KV Cache Eviction in Efficient Large Audio Language Models"
date: 2026-12-14
draft: false
description: "针对长语音下键值缓存随音频时长线性增长的问题，AudioKV 用离线音频关键头预算分配加推理时频谱分数平滑，在保留比 0.4 时把问答与长语音识别的崩溃式重复压住并保持接近完整缓存的精度。"
tags: ["模型压缩", "时频分析", "语音识别", "音频问答", "语音翻译"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长语音推理为何越压越碎，音频注意力头与频域平滑如何救场"
paper_digest_original_title: "AudioKV: KV Cache Eviction in Efficient Large Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835763"
paper_digest_workbench_source_sha256: "a081cc203622cd67db8489789e6195fe3ac6fb63cfd2a0826a253c07995fd156"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835763"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.06694v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长语音下键值缓存随音频时长线性增长的问题，AudioKV 用离线音频关键头预算分配加推理时频谱分数平滑，在保留比 0.4 时把问答与长语音识别的崩溃式重复压住并保持接近完整缓存的精度。"
paper_digest_reader_sections: [{"heading":"长语音缓存为何线性膨胀，文本压缩为何直接搬运会失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AudioKV 的两件套分工，离线找头与在线平滑如何衔接","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频关键头如何被算出，阈值、交集与预算公式各管什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"频谱分数平滑如何把抖动抹平，能量截止与残差混合的含义","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果与问答泛化，压缩到 40% 时谁先崩溃谁能稳住","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"头预算与频域平滑各自贡献多少，参数是否敏感","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、选型与复现前提，什么没验证、什么可以直接跑","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Xidian University, Xi’an, China"],"name":"Yuxuan Wang"},{"affiliations":["University of Electronic Science and Technology of China, Chengdu, China"],"name":"He Peize"},{"affiliations":["Huazhong University of Science and Technology, Wuhan, China"],"name":"Xiyan Gui"},{"affiliations":["Northeastern University, Shenyang, China"],"name":"Xiaoqian Liu"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China"],"name":"Junhao He"},{"affiliations":["Sichuan University, Chengdu, China"],"name":"Xuyang Liu"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China"],"name":"Xuming Hu"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China"],"name":"Linfeng Zhang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"fa445634761e887099fd5d8b2510d06f10baff57d145315b2e5100d3479332a8","url":"/audio-research-portal/client/papers/2026-12-14/conference-9b58750ce2450c329ad93d16/citation.bib"},"citation.json":{"sha256":"8a48262e492427aeb7471dcadf2c651d33bef81cf63049d95aa68399d8f76b98","url":"/audio-research-portal/client/papers/2026-12-14/conference-9b58750ce2450c329ad93d16/citation.json"},"citation.ris":{"sha256":"28e0eccb9cd13e181475bf2888f810181cffdeca0b3aedabced01be4aa8d12a3","url":"/audio-research-portal/client/papers/2026-12-14/conference-9b58750ce2450c329ad93d16/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"dcb6fede3906ede9ec9f40d818480f6583441c2840c2334cdef0708b065c8c14","url":"/audio-research-portal/client/papers/2026-12-14/conference-9b58750ce2450c329ad93d16/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835763"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835763"
paper_digest_conference_doi: "10.1145/3767308.3835763"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835763"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.06694v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4c2db63a601f691fd6eaca9e9703e4a077e56727cc53fd1507fae1abad1bcd6d"
paper_digest_api_reader_plan_sha256: "4a075eaded82e229b2631159f6946be9b2f19855e05da250c3d7d89374917379"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7982f07f6daa7442f25907f374a9feee849350ee2fd699a1345ead3fc25b0e76"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "20d116099eee7af26f5ae60c020c8b9cf7ea36b2847de21e9599597949b682a3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f0484334c157400f784d95f17f2a83bae8704f02bbb7028229b72fbc44209894"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "163b5534f79f481823e4f3b9fee0004bb6f3d0fbee8375c6925eef88803db3e9"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "模型压缩"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 长语音推理为何越压越碎，音频注意力头与频域平滑如何救场

> 英文题目：*AudioKV: KV Cache Eviction in Efficient Large Audio Language Models*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835763`
> DOI：`10.1145/3767308.3835763`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835763) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.06694v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuxuan Wang：Xidian University, Xi’an, China
- He Peize：University of Electronic Science and Technology of China, Chengdu, China
- Xiyan Gui：Huazhong University of Science and Technology, Wuhan, China
- Xiaoqian Liu：Northeastern University, Shenyang, China
- Junhao He：Shanghai Jiao Tong University, Shanghai, China
- Xuyang Liu：Sichuan University, Chengdu, China
- Xuming Hu：The Hong Kong University of Science and Technology (Guangzhou), Guangzhou, China
- Linfeng Zhang：Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 输入为长时语音 token 序列与文本提示，输出为转写或翻译文本，大音频语言模型（Large Audio-Language Model，面向语音理解的大规模模型，简称 LALM）解码时键值缓存（Key-Value Cache，存储历史 Key 与 Value 以避免重复计算的缓存，简称 KV 缓存）随音频时长线性增长。文本侧 SnapKV 与 AdaKV 等方法按注意力分数做 Top-K 保留，并在全部注意力头上均匀压缩，忽略语音信息随时间连续展开的特性。原文图示重要性分数在时间轴上聚簇，只保留小段索引而丢弃其余上下文，长表述上进入自我强化的重复循环，插入错误使词错率（Word Error Rate，词级错误率，越低越好，简称 WER ↓）超过 100。

**核心思路与方法架构：** 与最接近的 SnapKV 相比，增量是把均匀预算改为按音频接地程度的头间非均匀预算，并把局部池化平滑改为全局快速傅里叶变换低通平滑，其余解码流程保留。音频先变为音频 token，与提示拼接后自回归解码出词序列，WhisperX 给出词级时间戳与置信度，经均匀时间到索引映射转为音频区间。解码钩子记录每头注意力并取 Top-K，K 取 24，命中区间计数除以 K 得到头级音频接地分，预算按该分全局分配。重要性序列再经实数快速傅里叶变换、能量自适应截止与逆变换重建后与原分按系数混合，原文未提及训练更新，按免训练推理插件理解。

**关键实验与核心代价：** 在 Qwen3-Omni-30B-A3B-Instruct 上 0.4 保留率下，原文报告 AudioKV 相对全量 KV 的绝对准确率下降仅 0.45%，而同预算下 SnapKV、AdaKV、PyramidKV 与 H2O 在多语语音识别（Automatic Speech Recognition，将语音转写为文字，简称 ASR）上多处记为 0，原文说明 0 表示重复崩溃后无意义输出经 max(100-ER,0) 截断而得，而非恰为 0% 准确。在 LibriSpeech 第 13754 章 232.62 s、512 个 token 预算的同一样本对照中，以 WER 计 SnapKV 为 93.62%，显著高于 AudioKV 的 1.09%，该对照除保留策略外其余解码条件一致，因此差值可归因于头预算与频谱平滑的联合作用。在 LibriSpeech-long 50% 保留下频谱平滑基线准确率为 91.4%，最优配置准确率为 94.7%。代价是同压缩比下与 SnapKV 和 AdaKV 缓存尺寸相近，性能更高，但原文未提供实测延迟、吞吐或相对实时因子。

**适用边界与深读导览：** 结论成立依赖语音识别词级高置信锚点与长表述连续性，在语音翻译上基线退化较轻因而收益小于语音识别。原文自述在 Gemma-3n-E2B 0.8 保留的 LibriSpeech-long 上 PyramidKV 曾略高于 AudioKV，只在 0.4 保留下才被反超，说明优势集中在高压缩区。未覆盖强噪声、重叠语音与端侧部署，问答评测用 Gemini 2.5 Flash 做二值裁判而无人工听测。深读可沿同一预算追踪头预算与频谱平滑各自的隔离贡献，并核对高压缩下重复崩溃是否真正被消除。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/yxwang1215/Audio_kvcache> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音缓存为何线性膨胀，文本压缩为何直接搬运会失效

#### 缓存随音频时长增长的部署压力

大型语音语言模型在推理阶段需为已处理词元保存键与值，新词元生成时需回看全部历史，因而缓存占用随音频时长线性增长。对于持续数分钟的长语音与流式交互，该增长很快挤占设备端内存，成为部署瓶颈。文本大模型中的 SnapKV 与 AdaKV 按注意力分数仅保留显著词元，在纯文本上效果较好，但语音的时间结构与冗余模式与文本不同，直接迁移会出现系统性失配，这正是原文要系统研究语音缓存淘汰的原因。

为建立可比基础，原文在 Qwen 与 Gemma 两大家族的五个模型上对比完整缓存与 4 种压缩方法，保留比取 0.8、0.6 与 0.4 三档，任务覆盖汉语 KeSpeech、长英语 LibriSpeech-long、法语与德语与西班牙语 MLS 子集以及中英双向 CoVoST2 翻译与四组问答。这种同一划分下的多档设计，使后文能在相同指标下逐组核对例外，而不把合并趋势误读为逐组结论。

#### 头分工差异带来的失配

原文指出只有少数注意力头在语音识别解码时持续关注音频词元，其余头更多处理文字上下文或跨模态模式。这种不均匀分工意味着统一压缩并不合适，若对所有头采用相同保留比例，恰好负责声学建模的关键头也会被大幅压缩。可以设想某层中负责元音过渡的头被误删，解码到对应汉字时便失去声学证据，只能依赖语言先验猜测补齐，从而放大误差，这正是按头分配预算的动机。离线制表属于准备阶段，并非模型训练阶段。

视觉领域的稀疏头经验表明仅保留少数模态头即可大幅压缩冗余头，但语音是否具有同样稳定的分工仍需实证。原文因此在五个语音语言模型上量化音频关键头，发现声学建模集中于有限头上，为音频感知的预算倾斜提供依据。该判断只针对语音识别解码中的对应行为，不宜直接推广为所有任务的通用头排序。

#### 时间连续性失配与重复失效

语音信号随时间缓慢展开，语言与语义线索分布在连续区间上，而非孤立帧上的尖峰。原始重要性分数常带有快速抖动，按原始分数选取前 \(K\) 名会使保留位置挤在少数序号区间，形成密集簇，而大量中间序号几乎不被选中。这种分布违背时间连续性，即使中间位置仍携带上下文，也无法在长段落解码中提供有效约束，进而造成缓存利用不均衡。频谱平滑正是为恢复全局趋势而设。

与只看局部邻域的池化平滑不同，频谱平滑把单头重要性序列视为一维时间信号，其中缓慢变化成分对应稳定语义相关，快速振荡多为局部虚假对齐。方法经快速傅里叶变换得到频谱并做全局低通滤波，再与原始分数按混合系数插值，从而在全序列上重分布注意力。AudioKV 正是由按头分配与该平滑插件两部分组成，推理方向始终是自回归解码。

失效的终点往往不是精度缓慢下滑，而是自我强化的重复循环。当压缩后的缓存丢失全局约束，解码器会在某个短语过渡处反复生成同一句话，使词错率（WER）公式 \(WER = (S + D + I) / N\) 中的插入数 \(I\) 远超参考长度 \(N\)。原文为可读性把语音识别精度记为 \(\max(100 - ER, 0)\)，其中 \(ER\) 表示字错率或词错率，一旦发散便记为 0，这解释了主结果中大量 0 的含义。在同一背景下， Qwen3-Omni-30B-A3B-Instruct 在 40% 保留比下仅下降 0.45%，因而构成衡量其他淘汰策略是否崩溃的参照。

### AudioKV 的两件套分工，离线找头与在线平滑如何衔接

AudioKV 的总体思路是把预算分配与分数去噪分开处理，离线阶段负责找出哪些头真正负责听声，在线推理阶段负责把抖动的重要性分数抹平滑，两者都是即插即用的缓存策略，不改模型权重。离线找头只在语音识别任务上统计一次，得到每个头的音频关联分数，在线阶段则按该分数给不同头分配不同大小的缓存，同时对每个头的分数序列做频域低通滤波。

下图热力图是理解稀疏性的关键证据，左子图为 Qwen2_5_Omni，右子图为 Gemma，横轴均为头序号，纵轴均为层序号，颜色表示分数由 0.0 的深紫到 1.0 的亮黄，亮格越少说明音频建模越集中。

[![原论文 Figure 1：Visualization of audio critical heads in Qwen2.5- Omni-7B and Gemma-3n-E4B models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-1.png)

*论文图 1：音频关键头分数热力图，左为 Qwen2_5_Omni，右为 Gemma，横轴为头序号纵轴为层序号颜色表示音频关联分数（原论文 Figure 1）。*

热力图之后的数据流可以按一次完整推理来串联，输入依次为提示词元、\(N_{\mathrm{audio}}\) 个音频词元与已生成的文字词元，解码每一步都会产生对全部历史词元的注意力分布。离线统计把高注意力位置与真实音频区间求交集，得到头级别分数 \(S\)，在线推理则把总预算 \(B\) 按该分数切分，关键头分到更大的全局缓存，非关键头只保留很小的窗口。

需要强调的是原文没有训练新的语音编码器或语言模型，也未披露采样率、帧率与特征维度，因此 1 秒音频到底对应多少个音频词元无法换算。冻结边界很清晰，全部大模型参数与 WhisperX 对齐工具都不更新，唯一离线产物是头分数表，唯一在线额外计算是快速傅里叶变换与逆变换加一次残差混合，开销远小于自回归解码本身。

### 音频关键头如何被算出，阈值、交集与预算公式各管什么

#### 高置信度词锚点与时间到序号的映射

找头的起点是可靠的词级时间戳，原文用 WhisperX 对输入语音做转写与对齐，每个词记为 \(w_{i} = \{\mathrm{text}_{i}, t^{\mathrm{start}}_{i}, t^{\mathrm{end}}_{i}, s_{i}\}\)，其中时间为秒， \(s_{i}\) 为 0 至 1 的对齐置信度。过滤条件为 \(s_{i} \ge \tau\) 且 \(\tau = 0.95\)，等于阈值时保留，大于阈值时同样保留，只有小于阈值时丢弃，所得集合记为可靠词集合 \(W\)。这一步把不可靠的对齐排除在外，避免后续命中统计被错误时间区间污染，属于离线准备而非推理时训练。

接下来把秒级时间映射到词元序号，设音频词元集合以 \(a_{0}\) 为起始，总时长为 \(T\)，总数为 \(N_{\mathrm{audio}}\)，则词 \(w_{i}\) 对应的区间为连续下标段 \(A(w_{i})\)。教学例子沿用原文示意，若某个词的时间为 0.52 s 至 0.75 s，则起始下标按 \(a_{0} + t^{\mathrm{start}}_{i} / T \times N_{\mathrm{audio}}\) 取整得到，结束下标同理，该区间就是解码该词时应当被关注的真实位置。这里假设时间到序号为均匀映射，若编码方式改变，排序可能漂移，这是后续讨论边界的前提。

#### 从解码步骤到头分数的检索式统计

解码侧按生成步骤统计，设第 \(t\) 步生成的文字属于词 \(w_{i}\)，则该步归入该词的步骤集合 \(T(w_{i})\)，每个头 \((\ell, h)\) 在该步的注意力分布长度为当前序列长度 \(L_{t}\)。原文取注意力最高的 24 个位置构成集合 \(S^{(\ell, h)}_{t}\)，命中数为该集合与 \(A(w_{i})\) 交集的大小，命中率为命中数除以 24。对所有对齐步骤取期望即得头分数 \(S^{(\ell, h)}_{\mathrm{hit}}\)，分数越高表示该头在生成对应词时越集中关注正确音频区间。这一挑选属于检索式保留，与加权融合不同，不做分数合并。

该统计用前置钩子记录全部层的新生成词元对历史位置的分布，只取显著上下文做计数，不改变解码走向。命中率的分母固定为 24，分子为落入真实音频区间的个数，因此分母不变而分子越高则头越关键。若参考区间本身因对齐误差而偏移，命中数会系统性偏低，此时应先检查锚点质量，而不把低分直接读成头不重要。

#### 按分数分配缓存容量的去向

头分数的去向是推理时的缓存容量，给定总预算 \(B\)，每个头的容量正比于其分数占全部头分数之和的比例，分数高的关键头保留更多过去的键值对，非关键头则被更激进地淘汰。原文还给出更一般的三项式，含固定局部窗口 \(w\)、全头均匀基数 \(r\) 与按分数分配的剩余预算 \(B_{\mathrm{score}}\)，音频实例化时核心仍是按分数加权。推理方向始终是自回归解码，而非双向重估。

若所有头分数相等，该分配退化为均匀分配，其效果等同于 SnapKV 的均匀策略，这也为消融对比提供了同一划分与同一指标下的公平起点。消融中去掉平滑只剩按头分配仍优于均匀分配，加上平滑后在两种分配下均有提升，说明预算倾斜与全局滤波分工不同。多因素同变时不作单项归因，更换对照须重核差值。

### 频谱分数平滑如何把抖动抹平，能量截止与残差混合的含义

频谱分数平滑把每个头的重要性分数看成一条随时间变化的一维信号，缓慢起伏对应稳定的语义相关，快速抖动多为局部对齐噪声。传统池化只看邻域窗口，属于局部平滑，容易受高频噪声牵引，而频域滤波能看到整条序列，明确决定保留哪些频率成分，因此更适合语音的长时连续结构。

下图对比了平滑前后的选择形态，上子图为平滑前，下子图为平滑后，横轴均为词元序号 0 至 6000，纵轴均为样本序号，深蓝色的 1 表示被 Top-K 选中，白色 0 表示淘汰。

[![原论文 Figure 2：Distribution shift of Top-K token selection before and after spectral score smoothing (SSS).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-2.png)

*论文图 2：频谱分数平滑前后 Top-K 选择分布对比，上为平滑前下为平滑后横轴为词元序号纵轴为样本序号深蓝为选中（原论文 Figure 2）。*

平滑的具体链路分为四步，第一步对长度为 \(L\) 的分数序列 \(s\) 做实数快速傅里叶变换得到频谱 \(F\)，再分解为幅度 \(|F|\) 与相位角。第二步按能量累计选择截止点，定义累计能量为幅度平方和，能量比 \(\rho \in (0, 1)\) 为可调参数，取满足累计能量首次达到总能量 \(\rho\) 倍的最小序号 \(k^{*}\)，该序号之前的低频被视为语义主干。

第三步构造频率掩码，序号小于等于 \(k^{*}\) 的位置权重为 1，大于 \(k^{*}\) 的位置权重为 0，并在截止点附近加一段余弦形过渡带以减少截断振铃，滤波后频谱为逐点相乘。第四步做逆变换回到时域得到平滑信号，再与原始信号做残差混合，最终分数为 \(\hat{s} = (1 - \alpha) s + \alpha \tilde{s}\)，其中 \(\alpha \in [0, 1]\) 控制平滑强度，\(\alpha = 0\) 时退化为无平滑基线，输出直接驱动后续 Top-K 缓存淘汰。

### 主结果与问答泛化，压缩到 40% 时谁先崩溃谁能稳住

评测公平性先讲清口径，语音识别在普通话 KeSpeech 上用字错率，在长英文 LibriSpeech-long 与多语 Multilingual LibriSpeech 上用词错率，统一换算为精度 \(\max(100 - ER, 0)\)，翻译在 CoVoST 2 上英中用 chrF、中英用 BLEU，问答在 UltraEval-Audio 四个子集上用 Gemini 2.5 Flash 做二值对错评判。压缩强度用保留比表示，表头 0.8、0.6、0.4 分别对应保留 80%、60%、40% 的缓存，0 即表示发散到无法输出有意义文本。

原文完整 Table 2 共 11 行 5 列，本精简表仅列出表头与两档模型中 SnapKV 与 AudioKV 的行，省略的行仍保留在原表中，未列出行不参与此处最优判断。精简表条件为缓存预算 40%、最大生成 64 个词元、评判模型固定，数值为模型评判精度，数值越大越好。

| Method | S-Alpaca | Llama-Q | S-Trivia | S-Web |
| --- | --- | --- | --- | --- |
| SnapKV | 54.5 | 72.0 | 27.4 | 44.9 |
| AudioKV | 57.6 | 75.0 | 31.9 | 46.1 |
| SnapKV | 64.7 | 76.0 | 39.6 | 54.5 |
| AudioKV | 66.7 | 77.3 | 42.2 | 55.5 |

精简表后最值得细读的是逐组对照，在 Qwen2.5-Omni-3B 分组内 AudioKV 四列分别为 57.6、75.0、31.9、46.1，均高于同组 SnapKV 的 54.5、72.0、27.4、44.9。在 Qwen2.5-Omni-7B 分组内 AudioKV 四列分别为 66.7、77.3、42.2、55.5，同样高于同组 SnapKV 的 64.7、76.0、39.6、54.5。按样本合并的含义是每个问答样本先判对错再平均，因此 1.3 至 4.5 个百分点的提升对应的是更多样本从错误翻转为正确，而非某个样本分数的连续上涨。

长语音案例把平均数背后的崩溃模式讲得更直观，表头条件为同一章节、同一时长与同一缓存预算，左框 SnapKV 与右框 AudioKV 的前半段转写完全一致。

[![原论文 Figure 5：Qualitative visualization of long-form decoding behavior.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-4.png)

*论文图 4：长语音案例解码对比，左框 SnapKV 词错率为 93.62% 并进入重复循环，右框 AudioKV 词错率为 1.09% 并保持连贯（原论文 Figure 5）。*

案例图后可以看到左框在失效起点后不断重复同一英文短句，词错率高达 93.62%，右框在同一语义处给出包含亲子、夫妻与婚约的连贯长句，词错率仅为 1.09%。原文解释是重复循环使插入数远超参考长度，评测脚本会把这类发散记为 0，这也是主表中 0 大量出现的机制，与翻译任务上基线退化较轻、增益较小形成对照。例外同样要指出，原文明确承认在 Gemma-3n-E2B 上保留比 0.8 的长语音识别中 PyramidKV 略高于 AudioKV，只是到 0.4 时急剧下跌，说明 AudioKV 的优势集中在激进压缩段而非所有格点全面领先。

### 头预算与频域平滑各自贡献多少，参数是否敏感

消融的核心是把两个增量拆开，均匀分配的 SnapKV 与按头加权的 AudioKV 分别在关闭与开启频谱平滑下对比。原文报告的趋势是去掉平滑的 AudioKV 依然稳定优于原始 SnapKV，说明头预算本身就能隔离出一部分收益。给 SnapKV 加上平滑后，在保留比 0.6 时甚至超过保留比 0.8 的原始 SnapKV，说明同样的内存用得更有效，而非单纯靠放大预算取胜。

下图三维曲面进一步检验平滑的两个旋钮，横轴为混合系数 0.0 至 0.8 与截止比 0.2 至 0.8，纵轴与色条均为精度，灰色平面为混合系数为 0 时的无平滑基线 91.4%，曲面最高点达 94.7%。

[![原论文 Figure 6：Sensitivity analysis of SSS on LibriSpeech-long with 50% KV retention.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/fc9cceed7617/figure-5.png)

*论文图 5：频谱平滑参数敏感性三维曲面，横轴为混合系数与截止比纵轴为精度，灰色平面为 91.4% 无平滑基线（原论文 Figure 6）。*

曲面之后可以读出稳健性与边界，原文称在截止比 0.2 至 0.8 与多种混合系数下精度保持平稳，大面积曲面位于灰色平面之上，说明全局低通确实压住了高频噪声。唯一的低谷出现在截止比约 0.2 的深蓝一角，此时保留的低频过少，精度回落到基线附近，这提示截止比不能取得过小，否则会把有用的缓慢语义起伏也一并滤掉。

另一个维度的代价是内存与精度的权衡，原文内存柱状图显示在保留比 0.4、0.6、0.8 下，SnapKV、AdaKV 与 AudioKV 的缓存量基本相同，完整缓存约为压缩方法的 1.5 倍以上。也就是说三者在横轴内存相同的前提下纵轴精度拉开差距，AudioKV 的利用效率更高，但原文未披露时延、吞吐与显存峰值，因此不能把内存节省直接等同于端到端加速。

### 边界、选型与复现前提，什么没验证、什么可以直接跑

#### 适用边界与任务差异

先划清适用边界，头分数来自语音识别任务上的词与音频区间对应，依赖高置信度词锚点与均匀时间到序号的映射。具体做法是先用 WhisperX 给出词级时间戳与置信度，只保留达到阈值的词，再按时长比例折算为音频序号区间，随后统计各头前 \(K\) 位注意力落入正确区间的命中率，其中原文实验常取 \(K\) 为 24。若对齐质量下降或编码器分词方式改变，关键头的排序可能漂移，此时不宜直接复用离线表格，也不宜把语音识别上得到的排序直接套用到其他任务。

频谱平滑把重要性分数视为一维连续信号并假设低频承载稳定语义，该假设在长语音识别与多组问答上得到验证，但在更短的指令语音或强噪声下的表现原文未做分解。识别与翻译与问答采用不同划分与指标，识别用字错率或词错率换算的精度，翻译用字符级对应与改进型 N 元精度，问答用大模型评判的二值正确率，不能跨表直接排序，也不能把合并平均增益直接读成每一组的结论。讨论稳健性时应逐组看例外，分清失败次数与构成占比，避免因分母变化误判方向，同一划分与同一指标下再比较具体数值。

#### 工程选型与在线离线分工

工程选型上可以把两部分分开看待，头预算是一次性离线表格，在线只是按表分配容量，适合头数多与长上下文的模型。频谱平滑是对重要性序列做全局低通滤波，先经实数快速傅里叶变换转到频域，按能量占比确定截断点并滤除高频，再经逆变换回到时域并与原始分数按混合强度加权，计算过程与具体淘汰方法兼容，可以先接到已有的分数型淘汰流程上验证，再决定是否全量启用。截断附近还设有余弦过渡带，用以缓解陡峭截断带来的振铃影响。

若目标是极限压缩到 40% 保留比，原文证据更支持同时开启两者，以保留声学关键表示并稳定重要性估计，例如长语音章节中保留连贯续写而避免整句循环。若目标只是轻度压缩到 80% 保留比，部分对比方法在个别数据集上差距很小，不必为微小增益引入额外调参。挑选只决定保留哪些位置，与加权融合合并分数的做法在此分工明确，不应混淆。离线制表属于准备阶段，并非模型训练阶段，不改变自回归解码方向，推理时仍按从前向后的顺序生成。

#### 复现前提与阈值动作

复现前提需要区分三件事，作者代码当前可用并覆盖安装与推理，权重与数据需自行准备原文所列的公开集与模型，系统是否开箱即跑取决于本地能否还原相同的保留比与评判配置。关键阈值都有明确的相等时动作，置信度 \(\tau\) 等于 0.95 时保留，混合系数 \(\alpha\) 等于 0 时退化为无平滑，保留比取自 0.4、0.6 与 0.8 集合，问答评测中最大生成词元数为 64 个。比较符与单位须与复现规格一致，阈值相等时的动作不可改为大于才执行，能量占比 \(\rho\) 取在 0 与 1 之间并按累计能量确定截断。

缺失的采样率与硬件时延数据原文未披露，不应按惯例补默认值，所给材料未见附录。试听与试读建议对照同一长语音章节的重复段与连贯段，重点观察失效起点后是否出现整句循环，而不要只看平均精度是否提高。按模型名核对规模与耗时时，只用原文已披露的家族与配置，不补猜参数与冻结范围，训练目标与推理方向也要分开表述，避免把准备阶段误记为训练。同一长语音章节在 512 个词元预算下 SnapKV 词错率为 93.62% 而 AudioKV 为 1.09%，可作为核对重复失效的参照。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数；评测出现 232.62 s 长语音，保留比为 0.4、0.6、0.8，案例缓存预算为 512 个词元，问答最大生成为 64 个词元
- **训练与评测数据**：无模型训练阶段，所有大语音语言模型权重冻结；评测覆盖普通话 KeSpeech、长英文 LibriSpeech-long、多语 Multilingual LibriSpeech 法语德语西班牙语子集、CoVoST 2 英中与中英翻译、UltraEval-Audio 四个问答子集
- **算力与训练耗时**：原文未披露推理与评测所用硬件型号、数量、显存占用时长与整批耗时，仅给出相对内存柱状对比
- **核心超参数与配置**：词置信度阈值 τ ＝ 0.95，注意力 Top-K 中 K ＝ 24，混合系数 α ∈ [0，1]，能量比 ρ ∈ (0，1)，稳定区间 k* ∈ [0.2，0.8]，保留比 0.8、0.6、0.4
- **推理速度与部署开销**：相同保留比下三类压缩方法缓存量相近，完整缓存约为压缩后 1.5 倍至 1.7 倍；AudioKV 在相同内存预算下取得更高的识别与问答精度，未披露逐词元时延与吞吐
- **开源产物与协议状态**：作者资源当前可用，代码地址已公开，配套说明完整度为部分覆盖，覆盖安装与推理两类内容，未说明权重下载与一键运行脚本
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Qwen3-Omni-30B-A3B-Instruct 在 0.4 保留率下相对全量 KV 仅下降 0.45 个百分点而同预算基线大面积记 0 崩溃。

- 核心优势：Qwen2.5-Omni-3B/7B 在 40% 预算下四个问答子集一致领先，如 S-Trivia 上 31.9 高于 SnapKV 的 27.4。

- 核心优势：LibriSpeech-long 上 50% 保留 SSS 最优 94.7% 高于无平滑基线 91.4%，同一样本 WER 以 1.09% 显著低于 SnapKV 的 93.62%。

- 主要短板：Gemma-3n-E2B 在 0.8 保留的 LibriSpeech-long 上 PyramidKV 曾略高于 AudioKV，到 0.4 保留才被反超，优势集中高压缩区。

- 主要短板：同压缩比下仅对比与 SnapKV 和 AdaKV 相近的缓存尺寸，未提供实测延迟吞吐或相对实时因子，工程价值仅口头声称。

- 主要短板：音频问答采用 Gemini 2.5 Flash 二值裁判而无人工核验，且未覆盖强噪声与重叠语音等压力场景验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
