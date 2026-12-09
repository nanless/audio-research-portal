---
title: "When Scaling Fails: Mitigating Audio Perception Decay of LALMs via Multi-Step Perception-Aware Reasoning"
date: 2026-11-30
draft: false
description: "论文发现延长推理会引发音频感知衰减并提出 CAFE 量化框架，进而用 MPAR2 三段推理与四项奖励将感知准确率从 31.74% 提升至 63.51%，在原始 MMAU 上达到 74.59%，代价是平均约 497 个词元且未在全部基准实现领先。"
tags: ["基准测试", "强化学习", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "推理越长听得越差：音频感知衰减的度量与多步感知复核"
paper_digest_original_title: "When Scaling Fails: Mitigating Audio Perception Decay of LALMs via Multi-Step Perception-Aware Reasoning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.495"
paper_digest_workbench_source_sha256: "0f17657056f1f5c0c06cdb7ee3f4c58eae158289cbadbdeb4e47b4d979332d02"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.495/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.495.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文发现延长推理会引发音频感知衰减并提出 CAFE 量化框架，进而用 MPAR2 三段推理与四项奖励将感知准确率从 31.74% 提升至 63.51%，在原始 MMAU 上达到 74.59%，代价是平均约 497 个词元且未在全部基准实现领先。"
paper_digest_reader_sections: [{"heading":"推理变长反而答错：直接回答与思维链训练的反常差距","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CAFE 如何把推理中的听觉错误数出来","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边听边想：MPAR2 的感知分解与复核三段结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从 46,544 条问答到两阶段训练：数据与优化设置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"感知衰减被抑制但推理上限仍在：主表与长度曲线证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界延迟代价与复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Ruixiang Mao"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Xiangnan Ma"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Dan Chen"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Ziming Zhu"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Yuan Ge"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Haishu Zhao"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"AoKai Hao"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Yifu Huo"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Qing Yang"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Kaiyan Chang"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Xiaoqian Liu"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Chenglong Wang"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Weiqiao Shan"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China"],"name":"Qiaozhi He"},{"affiliations":["China Unicom Cloud-Link, Beijing, China"],"name":"Changliang Li"},{"affiliations":["Kunming University of Science and Technology, China"],"name":"Zhengtao Yu"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China","NiuTrans Research, Shenyang, China"],"name":"Tong Xiao"},{"affiliations":["School of Computer Science and Engineering, Northeastern University, Shenyang, China","NiuTrans Research, Shenyang, China"],"name":"JingBo Zhu"}]
paper_digest_abstract_sha256: "d0e948cd20d9676c14f6b0bd743b79bbdefcf30511532b4ddf1ab13dd7886377"
paper_digest_sidecars: {"citation.bib":{"sha256":"943924b1b06360e32318344599da1fd7b7ee11dcacb577fdc4ea69163d4806c8","url":"/audio-research-portal/client/papers/2026-11-30/conference-ed336c5462ffa0a9ed9c0620/citation.bib"},"citation.json":{"sha256":"f515207f4779d38d4f0d9047b1894f70105e249c2b67c4106ed40ee2b8ed4198","url":"/audio-research-portal/client/papers/2026-11-30/conference-ed336c5462ffa0a9ed9c0620/citation.json"},"citation.ris":{"sha256":"68412b4769b1c60ba662167db4c2b9ef8ece6722d3fdd84315504db5a541c70b","url":"/audio-research-portal/client/papers/2026-11-30/conference-ed336c5462ffa0a9ed9c0620/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a95b614e68d65e8f27b39437549d5b77efb51fd9fa41bc8cdd97c0a978e2b999","url":"/audio-research-portal/client/papers/2026-11-30/conference-ed336c5462ffa0a9ed9c0620/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.495"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.495"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.495"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.495/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.495.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ecdae8a7d7a27940580238a593d58248a8d95bd60bdc3a04b58d981bf7869579"
paper_digest_api_reader_plan_sha256: "5b5e484107cc503561e7abb95f6acb165f95d712ee7eee18d9ac4a0760048a51"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "718a8af39765f254fd3d452637759476959c826e9213e1269f001bab21102ca0"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "82f6926bd148bda4f147a2cba64ff112662c9113048a4c904ba438fad40c0e74"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2c56af96fdeaa96549b45dc2d8aaaee0bff8b6a036ac080689a70333e45914c0"
paper_digest_api_reader_author_count: 18
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "94d4848c466e29e825ab76794a0ad1cc5a3ae6f5feb357448b76ce3125fef7f5"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 推理越长听得越差：音频感知衰减的度量与多步感知复核

> 英文题目：*When Scaling Fails: Mitigating Audio Perception Decay of LALMs via Multi-Step Perception-Aware Reasoning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.495`
> DOI：`10.18653/v1/2026.emnlp-main.495`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.495/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.495.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ruixiang Mao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Xiangnan Ma：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Dan Chen：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Ziming Zhu：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Yuan Ge：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Haishu Zhao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- AoKai Hao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Yifu Huo：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Qing Yang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Kaiyan Chang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Xiaoqian Liu：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Chenglong Wang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Weiqiao Shan：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Qiaozhi He：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Changliang Li：China Unicom Cloud-Link, Beijing, China
- Zhengtao Yu：Kunming University of Science and Technology, China
- Tong Xiao：School of Computer Science and Engineering, Northeastern University, Shenyang, China；NiuTrans Research, Shenyang, China
- JingBo Zhu：School of Computer Science and Engineering, Northeastern University, Shenyang, China；NiuTrans Research, Shenyang, China

## 📌 核心摘要

**问题与瓶颈：** 输入为环境声或混合声录音加多项选择问答，输出为选项与推理过程，任务要求模型在推理中稳定引用真正发生的声音事件。现有大型音频语言模型 (Large Audio-Language Models, LALMs) 出现反直觉现象，在 MMAU 基准上直接回答强化学习基线优于显式思维链 (Chain-of-Thought, CoT) 变体 R1-AQA 与 SARI，而 Audio-Thinker 仅与直接回答持平。论文将根因定位为音频感知衰减，即随着生成序列变长，模型逐渐遗漏或虚构事件，感知准确率与推理准确率同步下滑，在 4 组开源模型上两者皮尔逊相关系数为 0.65 至 0.91，多数达到 p < 0.05，而商用模型未见明显衰减。

**核心思路与方法架构：** 与最接近的普通 CoT 强化学习相比，增量在于把无约束长思考替换为边听边想的三段结构并保留测试时扩展能力。沿单条样本追踪，音频与问题先进入感知段，模型按时间顺序显式列出与问答相关的声音事件及其关系，再把原问题动态分解为子问题序列，每一步引用感知细节作答直至解决核心问题，最后进入回顾段复核事件保真度与逻辑一致性并在必要时修正答案。训练分两阶段，先用 4,600 条高质量思维链做监督冷启动，再用群组相对策略优化 (Group Relative Policy Optimization, GRPO) 联合优化感知奖励、逐步感知推理奖励、回顾增强准确率奖励与格式奖励，评分模型为 Qwen3-32B，策略侧以 LoRA 更新，从而把声学锚定重新注入长推理。

**关键实验与核心代价：** 在 MMAR 孤立音频设置与 CAFE 评测下，MPAR2-7B 的感知准确率从基线 Qwen2.5-Omni-7B 的 31.74% 变为 63.51%，感知错误率从 29.61% 变为 7.74%，遗漏率从 57.37% 变为 30.59%。在 MMAU 原始版本测试集上，平均准确率从 65.90% 变为 74.59%，其中声音为 77.98%，音乐为 71.30%，语音为 74.47%。在 MMAR 上，平均准确率从 55.20% 变为 60.32%，其中声音为 62.40%，音乐为 44.30%，语音为 64.26%。同一训练配置下，直接回答 GRPO 为 MMAU 70.64% 与 MMAR 57.20%，普通 CoT GRPO 为 MMAU 68.32% 与 MMAR 54.60% 且感知准确率降至 27.34%，MPAR2 以 497.20 个词元的平均长度取得更高准确率，但仍远高于直接回答的 6.29 个词元。CAFE 经 100 例人工核验平均一致率为 92%，换用 GPT-5 时波动在 ±2.1% 内。

**适用边界与深读导览：** 结论在 7B 与 3B 尺度、MMAU 与推理密集的 MMAR、多为孤立音频与 AVQA 衍生训练数据条件下成立，未覆盖更大参数模型、更深层逻辑推理与实时对话延迟约束，也未提供可访问演示。论文明确声明不宣称对所有近期音频推理模型的绝对最优，MMAR 上 Step-Audio-R1 系列仍高于 MPAR2。欲复核事件分类公式、几何平均与门控奖励推导可查阅方法章节，欲复核注意力波形、自适应预算与难度分层结果可查阅分析与附录章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 推理变长反而答错：直接回答与思维链训练的反常差距

大音频语言模型在复杂音频问答中引入逐步推理后，并未复现文本领域中增加推理计算带来稳定提升的预期。原文在 MMAU 基准上对比直接回答强化学习与显式推理提示强化学习，发现 R1-AQA 直接回答为 64.5% 而显式推理为 61.1%，SARI 为 59.9% 对比 59.5%，Audio-Thinker 为 63.8% 对比 65.0%，带星号版本为 69.7% 对比 69.8%。增量为负或极小，说明延长推理链条本身并未自动改善音频理解。

为判断下滑是否与推理长度系统相关，原文按生成词元长度分桶统计感知与推理准确率。下图展示 6 组模型的双曲线随长度变化，横轴为词元区间均值，纵轴为准确率，红色圆圈为感知，绿色方框为推理，可直接对比衰减形态。

[![原论文 Figure 3：Reasoning Accuracy (accuracy on the evaluated MMAR benchmarks) and CAFE’s perception accuracy…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-3.png)

*论文图 3：六组模型随推理词元增加的感知与推理准确率变化，开源模型衰减而商用模型稳定（原论文 Figure 3）。*

像素显示，子图 (a) 至 (d) 的开源模型双线总体下行并最终触零。Audio-Flamingo-3 在 160 附近归零，MiMo-Audio 在 340 与 380 附近归零，DeSTA2.5-Audio 在 200 附近归零，Audio Reasoner 从约 0.35 波动下探至 0.15 附近。皮尔逊相关系数为 0.65 至 0.91，多数组达到显著水平。子图 (e) 与 (f) 的商用模型保持在 0.4 至 0.7 区间波动，未呈现单调衰减，构成明确例外。难度分层后简单与中等组内仍随长度下降，说明并非单纯由难题更长导致。

原文据此提出音频感知衰减概念，即模型难以在长生成中稳定锚定声学线索，逐步遗漏或虚构事件并累积错误。CAFE 统计显示多数开源模型感知准确率低于 40.0%，Qwen2-Audio-Instruct 仅 8.27%，Qwen2.5-Omni 为 31.74%，商用 Gemini-2.5-Flash 为 54.81%。感知薄弱使推理难以获得正面增益，动机部分到此闭环，下一节介绍量化工具。

### CAFE 如何把推理中的听觉错误数出来

CAFE 的任务是在给定真实音频内容与问答对的条件下，量化模型推理过程中对音频事件的识别与使用。输入包括模型推理文本、问题、目标答案与真实字幕，输出为分类事件计数。事件分为 5 类，匹配指正确识别并用于解题，虚构匹配指幻觉或误认，误用指真实存在但逻辑误用，遗漏指必需却未提及，中性指提及但与结论无关且未误导。

评价流程分为上下两路，左侧处理问答与音频的模型推理，右侧处理音频的字幕生成，最后统一抽取事件。下图用图标与箭头标明两路汇合位置，适合对照阅读，有助于理解后续四项指标的分子分母来源。

[![原论文 Figure 2：Overview of the CAFE framework evaluation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-2.png)

*论文图 2：问答与音频双路输入经模型推理与字幕生成后统一抽取五类音频事件（原论文 Figure 2）。*

像素显示，顶部为问题与答案及音频并列输入，音频同时指向音频模型与 Gemini-3-Pro。左侧音频模型输出推理过程，右侧 Gemini-3-Pro 输出字幕文本，两者在底部汇入音频事件抽取，得到错误匹配、错误使用、匹配、遗漏与中性五框。基于计数定义预测空间为匹配加虚构匹配加误用加中性之和，目标空间为匹配加遗漏之和。感知准确率为匹配数除以预测总数，虚构错误率、误用率与遗漏率分别对应各自计数占比，中性不计错误。

可靠性方面，100 个随机样本的人工核对显示字幕与 5 类事件的平均一致率为 92.0%，换用 GPT-5 与语义等价提示词后感知准确率变化在 2.1 个百分点以内且排序不变。对缺乏显式推理的模型采用先答后解释提示，并用先解释后回答复核，总体准确率波动约 0.8%，仍呈现衰减。按长度事后分桶可能引入选择效应，原文以难度分层部分缓解该担忧。

### 边听边想：MPAR2 的感知分解与复核三段结构

与最近基线相比，MPAR2 保留 Qwen2.5-Omni 基座与强化学习主干，替换单遍粗粒度奖励为先感知后推理再复核的结构。第一段强制按时间顺序详述与问题相关的音频事件及其关系，第二段将原问题动态分解为多个子问题并逐一结合感知细节求解，第三段回看全文核对事件保真度与逻辑一致性并修正答案。该设计被称为边听边想，目标是在整个长链中维持声学依据。

训练采用分组相对策略优化，每次对同一输入采样多条完整 3 段路径并计算组内优势。下图顶部为组采样与奖励函数到优势的横向流程，底部展开 3 类过程奖励与门控细节，箭头标明评分模型介入位置，建议先看主路径再看下半部分奖励汇合。

[![原论文 Figure 4：An illustration of MPAR2 training pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-4.png)

*论文图 4：冷启动策略组采样多条三段路径并由四项奖励计算组内优势（原论文 Figure 4）。*

像素显示，左侧音频加查询经冷启动策略模型生成 N 条路径，每条含感知、多个子问答、复核与答案。右侧奖励函数含感知奖励、逐步感知推理奖励、复核增强准确率奖励与格式奖励，输出 r1 至 rN 再转优势 A1 至 AN。下半部分左侧 Qwen3 模型对感知打 0 至 1 分，中间对每步子问答打分后取几何均值得到逐步有效性，再与整体一致性按 0.7 与 0.3 加权，右侧复核分与答案正确性相乘并以答案正确为门控，错误答案时复核不计分。最终奖励权重为 1.5、1.0、1.5 与 0.1。

执行时模型输出带有感知、推理、复核与答案标签的结构文本，子问题数量随难度自适应增减而非固定长模板。原文未披露采样率、帧长、特征维度与码率等信号规格，也未给出张量形状与帧率变化，因此无法列出 1 秒音频的逐层形状追踪，只能确认逻辑上感知段先行、推理段多次回看音频表征、复核段再做全局校验。推理成本见结果节的平均词元统计，原文未披露延迟与显存开销。

### 从 46,544 条问答到两阶段训练：数据与优化设置

#### 字幕生成与问答合成

数据始于 AVQA 视频问答集，该集合原本面向视频问答，音频部分需要重新提炼为可推理的文本依据。先用 Gemini-2.5-Pro 为全部音频生成详细字幕，提示词要求按时间顺序叙述事件流向，明确标注起始与衔接，区分前景主要动作与背景环境声，并记录持续时间与强度变化。输出为连贯段落，不分行分点，以保证后续合成能依据统一的时间线理解因果与重叠。

字幕提取限定最多 5 个事件，每个事件给出声源描述、起止时间区间与细节字幕，格式统一便于对齐。为增强推理深度，用 Qwen3-32B 基于字幕合成推理问答，覆盖事件计数、音色特征、音高轮廓、节奏结构与时序因果等类型。每类提示词先做适用性判断，若音频仅为连续噪声或单一孤立事件则判为不适用，只有存在可数离散事件或可辨音调与节律时才生成一道四选一题目，且题目面向听觉体验，不提及文本描述。

#### 筛选分流与思维链构建

合成后经过逻辑一致性过滤，只保留需要因果推断、时序分析或多线索综合的样本，简单复述字幕词面或仅凭常识可答的样本予以剔除。评分采用 1 分至 5 分，4 分及以上保留，3 分及以下舍去。难度筛选运行初始基座模型试答 16 次，剔除全对与全错样本，只保留中等难度样本，最终得到 46,544 条候选。该做法使训练集中在有学习空间的区间，避免过易样本浪费容量，也避免过难样本带来噪声监督。

从候选池中均衡抽取 5,000 条，兼顾不同维度与不同时长分布，剩余 41,544 条留作第二阶段强化学习使用。对 5,000 条用 Qwen3-32B 生成带时间区间感知、子问答推理与复核的思维链，感知段完整转写字幕事件并标注区间，推理段组织子问题与答案，复核段分别做证据核对与逻辑核对且避免提及字幕文本。过滤从感知准确性、推理必要性与复核严谨性打分，仅保留高分样本，最终得到 4,600 条作为有监督冷启动数据，确立格式能力。

附录案例进一步说明 4 类问题的推理指向，鸦叫次数需在混乱重叠前分辨清晰事件，警笛由低到高的保持指向疏散警报，猪叫紧密重复指向不安，犬吠由单只扩散到多只需要结合低频电子音等线索推断触发源。这些例子均要求模型先听清音色、音高与节奏再做因果判断，而非直接抽取字幕词面，也解释了适用性判断与逻辑过滤的必要性。

思维链质量过滤从听觉、思维与审计三方面打分，感知是否与字幕一致、有无幻觉或遗漏，推理每一步是否有用、是否立足于音频且逻辑连贯，复核是否重新核对证据与时序因果并真正纠错。推理与复核分别给出 0 分至 10 分，只有两项均表现良好的样本进入冷启动集合。该环节保证冷启动模型起点已具备按时间线描述、按子问题推进与回看检查的习惯，为后续强化学习提供稳定格式基础。

#### 两阶段训练与参数边界

训练分两阶段，第一阶段有监督训练 3 个轮次，总批量大小为 16，学习率为 5.0e-05，用于学会三段式格式与基本推理衔接。第二阶段在 4 张 H100 上做分组相对策略优化，训练类型为 LoRA，秩为 8，缩放系数为 32，精度为 bfloat16，最大补全长度为 2,048，单设备批量为 1，梯度累积为 2，学习率为 1.0e-06，预热比例为 0.05，每提示采样数为 8，温度为 1.0，核采样阈值为 0.99，核采样数为 50，并行策略为 ZeRO-3，奖励模型经由 vLLM 提供服务。两阶段分工明确，前者解决格式服从，后者聚焦感知保真与推理预算调节。

采样与优化细节上，每提示生成 8 条候选以在组内比较优劣，温度为 1.0 并配合核采样阈值与数量以保持多样性，避免模式坍缩。最大补全长度设为 2,048，为感知罗列、逐步子问答与复核留出足够空间。单设备批量与梯度累积的组合在 4 张卡上维持有效批量，预热比例与低学习率使冷启动后的策略平稳过渡，奖励模型经由独立服务调用，避免训练与评分相互阻塞。

参数边界上，LoRA 适配器为更新对象，Qwen3-32B 评分模型与字幕模型保持冻结，音频编码器是否单独冻结原文未明确说明。梯度来自四项奖励加权后的组内优势，而非单纯答案正确性，促使模型在感知、逐步推理与复核之间分配容量。信号规格与数据时长分布原文未完整披露，复现时需注意 AVQA 原始视频与字幕生成版本差异可能影响 46,544 与 4,600 的具体构成，不宜直接套用其他音频集的超参数。

### 感知衰减被抑制但推理上限仍在：主表与长度曲线证据

评测采用 MMAU 测试迷你集与 MMAR 基准的多选准确率，并用 CAFE 报告感知准确率、虚构错误率、误用率与遗漏率。MMAU 含声音、音乐与语音三域，MMAR 含 1,000 条开放域混合音频并分四层推理难度，为公平比较部分结果取孤立音频设置。多数结果为三次推理平均，部分用 GPT-5 评判，未采用人工听测，结论依赖大模型评判与 92.0% 人工一致性支撑。下表为 MMAU 新版结果，列为三域与平均，行按大模型、推理模型与商用模型分组。

| Model | Sound | Music | Speech | Avg |
| --- | --- | --- | --- | --- |
| Large Audio Language Models |  |  |  |  |
| Omni-R1 | 81.70 | 73.40 | 76.00 | 77.00 |
| MiMo-Audio | 81.68 | 74.25 | 68.17 | 74.70 |
| Qwen2.5-Omni-7B | 78.10 | 65.90 | 70.60 | 71.50 |
| Kimi-Audio | 75.68 | 66.77 | 62.16 | 68.20 |
| Qwen2-Audio-Instruct | 67.27 | 56.29 | 55.26 | 59.60 |
| Large Audio Reasoning Models |  |  |  |  |
| Audio-Thinker | 81.98 | 74.25 | 76.88 | 77.70 |
| Step-Audio 2 | 84.04 | 73.56 | 75.15 | 77.58 |
| Audio Flamingo 3 | 79.58 | 73.95 | 66.37 | 73.30 |
| Audio-Reasoner | 67.87 | 69.16 | 66.07 | 67.70 |
| Commercial Models |  |  |  |  |
| Gemini 2.5 Flash | 73.27 | 65.57 | 76.58 | 71.80 |
| GPT-4o Audio | 64.56 | 56.29 | 66.67 | 62.50 |
| MPAR2-7B | 79.70 | 73.30 | 75.60 | 76.20 |

该表显示 MPAR2-7B 平均为 76.20%，高于基座 Qwen2.5-Omni-7B 的 71.50%，提升为 4.70 个百分点，三域分别为 79.70%、73.30% 与 75.60%。但同表 Audio-Thinker 平均为 77.70%，Step-Audio 2 平均为 77.58%，Omni-R1 平均为 77.00%，均高于 MPAR2-7B。声音列最优为 Step-Audio 2 的 84.04%，语音列最优为 Audio-Thinker 的 76.88%，说明新版上 MPAR2 未实现全面领先。下表转向原始 MMAU 与 MMAR 的 3B 与 7B 对比，列含 2 基准各自三域与平均。

| Model | Sound↑ | MMAU (Test-mini) Music↑ | Speech↑ | Avg↑ | Sound↑ | MMAR Music↑ | Speech↑ | Avg↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-3B | 70.27 | 60.48 | 59.16 | 63.30 | 53.94 | 46.12 | 53.74 | 53.80 |
| Qwen2.5-Omni-7B | 69.40 | 66.80 | 61.60 | 65.90 | 53.94 | 42.23 | 58.84 | 55.20 |
| MPAR2-3B | 76.42 | 65.11 | 69.04 | 70.17 | 53.68 | 41.56 | 58.45 | 55.62 |
| MPAR2-7B | 77.98 | 71.30 | 74.47 | 74.59 | 62.40 | 44.30 | 64.26 | 60.32 |

在所展示四行中，MPAR2-7B 的原始 MMAU 平均为 74.59%，高于基座 65.90% 的 8.69 个百分点，三域分别为 77.98%、71.30% 与 74.47%。MMAR 平均为 60.32%，高于基座 55.20%。3B 规模同样从 63.30% 提升至 70.17%，MMAR 从 53.80% 提升至 55.62%。需注意例外，MMAR 音乐列 Qwen2.5-Omni-3B 为 46.12%，高于 MPAR2-7B 的 44.30%，不可断言各列均为最高。下表为同基座下的奖励机制消融，列为 2 基准准确率、CAFE 感知准确率与平均词元数。

| Method | MMAU ↑ | MMAR ↑ | CAFE Accper ↑ | Avg. Tokens |
| --- | --- | --- | --- | --- |
| Base | 65.90 | 55.20 | 31.74 | 9.21 |
| Direct-answer GRPO | 70.64 | 57.20 | 32.54 | 6.29 |
| Plain CoT GRPO | 68.32 | 54.60 | 27.34 | 549.36 |
| MPAR2-7B | 74.59 | 60.32 | 63.51 | 497.20 |

该表显示直接回答强化学习已从 65.90% 与 55.20% 提升至 70.64% 与 57.20%，而朴素思维链强化学习为 68.32% 与 54.60%，感知准确率仅 27.34%，低于基座 31.74%，证实无感知约束的长推理反而有害。MPAR2 达到 74.59%、60.32% 与 63.51%，明显高于两者，但平均词元为 497.20，远高于直接回答的 6.29，低于朴素思维链的 549.36。下图对比基座与 MPAR2 随词元长度的准确率，横轴为区间均值，纵轴为准确率，红线为感知，绿线为推理。

[![原论文 Figure 5：Comparison of accuracy across token lengths.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0ae904e5ee92/figure-5.png)

*论文图 5：基座随长度衰减至零而 MPAR2 在长区间保持约 0.6 稳定（原论文 Figure 5）。*

像素显示，左侧基座在 30 至 210 区间内双线下行并在 210 附近归零，感知从约 0.37 降至 0，推理从约 0.58 降至 0。右侧 MPAR2 在 224 至 656 区间内维持在 0.4 至 0.8 之间波动，感知与推理均稳定在 0.6 附近，未见触零衰减。结合正文，MPAR2 按难度自适应分配长度，MMAU 简单与复杂任务相差 65 个词元，MMAR 高低认知任务相差 53 个词元。但 MMAR 提升幅度小于 MMAU，且原文承认最终准确率仍受固有逻辑推理能力与基座强度影响，在部分推理密集基准上落后于 Step-Audio 系列。

### 假设边界延迟代价与复现核对清单

#### 衰减边界与难度分层

衰减结论的适用边界需明确，原文强调并非长推理本身有害，而是在缺乏充分声学依据时延长链条会放大遗漏与幻觉。主要证据来自高难度混合音频的 MMAR，该基准包含重叠混合与 4 个层级的推理要求，简单感知任务无需强制长推理。开源模型在推理长度增加时感知与推理准确率同步下滑，相关系数为 0.65 至 0.91 且多数组达到显著水平，而商用模型保持稳定，说明瓶颈在于长序列中声学锚定的稳定性。

难度分层显示同难度内仍随长度下降，分析将回答按生成长度分为短中长三档，在简单与中等难度组内均观察到感知准确率随长度增加而降低，困难样本因组内长度区分度不足而未纳入该分析。但分桶为事后按生成长度划分，问题难度与长度天然相关，残余混杂不能完全排除。阅读时应将长度视为伴随难度与感知负荷的表征，而非孤立因果，长链本身不是原罪，脱离音频依据的延长才是风险来源。

#### 开销权衡与注意力证据

部署代价方面，MPAR2 以约 497 个平均词元换取感知稳定性，直接回答强化学习仅用约 6 个词元即达到 70.64% 的 MMAU 准确率，朴素思维链则膨胀至约 549 个词元且感知准确率下滑至 27.34%。基座模型直接回答平均约 9 个词元，说明无约束延长并不自动带来增益。口语问答中先听后想再说的串行流程会显著增加延迟，与需要快速响应的对话需求存在权衡。原文仅给出词元长度与注意力曲线，未披露实时率、首包延迟、吞吐与显存占用，也未验证流式分块或前瞻缓存下的表现。

注意力分析显示 MPAR2 在推理全程维持更高的音频关注，早期因显式感知处理出现峰值，随后并非单调衰减而是呈现波动，反映模型在回答感知相关子问题时持续回取音频上下文。该模式说明低层输入锚定与后期解码中的音频条件推理均得到加强。预算分配上，推理密集的 MMAR 整体长于 MMAU，简单抽取与低难度任务链条更短，复杂声学场景与高层语义任务链条更长，模型减少了简单任务中不必要的开销，实现了预算与任务复杂度的匹配。

#### 规模泛化与版本一致性

规模泛化上，3B 模型呈现一致趋势，MMAU 从 63.30% 提升至 70.17%，MMAR 从 53.80% 提升至 55.62%，感知准确率从 28.54% 跃升至 61.04%，与 7B 变体相当。跨词元长度的对比同样显示基座随长度下滑而 MPAR2 保持稳定，复杂任务自动延长而简单任务保持简洁。该结果说明方法效力不依赖特定参数量，小模型同样能通过感知先行与复核获得稳定性，只是绝对准确率仍低于大模型。

版本一致性上，MPAR2 在修订约 25% 题目的 v05.15.25 上达到 76.20% 的平均准确率，基座为 71.50%，在声音、音乐与语音三域均有提升。该版本约 5% 音频经过优化以增强一致性，排行榜结果同样显示方法具备竞争力。结合原始版本从 65.90% 到 74.59% 的提升，说明增益并非依赖特定题目措辞，而是来自感知保真与结构化推理的通用改进，复现时需注明所用版本号以保证可比性。

#### 复现核对与选型建议

复现核对需区分三件事，代码是否开源、权重是否提供下载与系统是否可直接运行。原文未披露代码、权重与数据的公开链接，本次资源核查显示无可用作者资源，因此不可表述为已公开。数据可按 AVQA、Gemini-2.5-Pro 字幕与 Qwen3-32B 合成流程复刻 46,544、5,000 与 4,600 的划分，但字幕与评分模型版本变化会带来漂移。评测需区分原始 MMAU 与修订约 25% 题目的 v05.15.25 版本，其中约 5% 音频经过优化，并保留三次平均与 GPT-5 评判的设置差异。

选型上，若任务要求在长推理中保持事件保真且可接受数百词元开销，可采用感知先行、逐步分解与复核的 3 段结构并配合四项奖励。若延迟敏感或多为简单抽取问答，直接回答强化学习以个位数词元达到 70.64% 的 MMAU 准确率更经济，朴素思维链在无感知约束时不宜直接启用。原文无试听页，阅读时可以对照附录中的计数、音高、节奏与时序案例理解行为，不应虚构听感。

模型规模止于 7B，3B 结果趋势一致但绝对值更低，更大模型是否延续有待验证。原文将最终准确率差异归因于感知能力与内在逻辑能力的共同作用，MPAR2 主要强化全程感知锚定，对文本逻辑本身的提升仍需更难数据与新的训练目标。未来可在保持感知锚定的同时加强文本逻辑推理与数据难度覆盖，并探索更高效的推理调度以平衡准确率与响应速度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与前瞻延迟等信号规格，长度以词元数报告
- **训练与评测数据**：AVQA 衍生字幕与合成问答，过滤后保留 46,544 条，均衡抽取 5,000 条，质检后 4,600 条用于有监督冷启动，剩余 41,544 条用于强化学习，评测用 MMAU 测试迷你集与 1,000 条 MMAR
- **算力与训练耗时**：第二阶段在 4 张 H100 上训练，奖励模型经由 vLLM 提供服务，并行策略为 ZeRO-3，精度为 bfloat16
- **核心超参数与配置**：有监督 3 轮次总批量 16 学习率 5.0e-05，强化学习 LoRA 秩 8 缩放 32 最大补全 2,048 学习率 1.0e-06 预热 0.05 每提示采样 8 温度 1.0 核采样阈值 0.99 核采样数 50，最终奖励权重 1.5 与 1.0 与 1.5 与 0.1
- **推理速度与部署开销**：MPAR2-7B 平均约 497.20 个词元，直接回答强化学习约 6.29 个词元，朴素思维链约 549.36 个词元，原文未披露实时率与显存开销
- **开源产物与协议状态**：原文未披露代码权重与数据的公开链接，本次资源核查显示无可用作者资源，不可表述为已公开
- **附录与补充材料要点**：附录包含 CAFE 字幕与事件抽取提示词，四维度问答合成案例，难度分层与注意力分析，3B 规模结果，数据构造与四项奖励评分提示词

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.495`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.495/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.495.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.495`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MPAR2-7B在MMAU上从65.90%提升至74.59%，CAFE感知准确率从31.74%提升至63.51%的可核对显著增益。

- 核心优势：同配置下设置直接回答与普通CoT双基线并逐步移除三项奖励，形成可分离范式与成分贡献的直接消融。

- 核心优势：提出感知-分步推理-回顾三段结构并以几何平均与门控奖励形式化约束声学锚定与推理预算。

- 主要短板：MPAR2误用率23.14%高于Omni-R1的12.90%与MiMo-Audio的22.40%，与正文均领先表述存在口径出入。

- 主要短板：标题抽取与奖励打分均依赖同家族文本大模型，100例人工一致性92%不足以替代大规模独立验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
