---
title: "Phonemizing User-Generated Text: A Benchmark, Taxonomy, and Compositional Approach"
date: 2026-12-03
draft: false
description: "针对用户生成文本中缩写与变体须先恢复规范形才能正确转写音素的问题，本文构建三语基准与按推理需求划分的分类并提出检索增强分阶段解码基线，在显式建模规范形证据后显著降低非规范词音素错误率，但增益集中于重构类且依赖训练存储覆盖与特定评测口径。"
tags: ["基准测试", "数据集", "检索增强", "字素到音素转换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用户生成文本的音素转换：基准、分类与组合式建模"
paper_digest_original_title: "Phonemizing User-Generated Text: A Benchmark, Taxonomy, and Compositional Approach"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1020"
paper_digest_workbench_source_sha256: "bff1ffcd816fa88398932c45db6917f93b36bb884d706023d4eee1c9261dd909"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1020/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1020.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "字素到音素转换"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对用户生成文本中缩写与变体须先恢复规范形才能正确转写音素的问题，本文构建三语基准与按推理需求划分的分类并提出检索增强分阶段解码基线，在显式建模规范形证据后显著降低非规范词音素错误率，但增益集中于重构类且依赖训练存储覆盖与特定评测口径。"
paper_digest_reader_sections: [{"heading":"用户生成文本为何让字形到音素转换系统性失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"组合式基线如何把规范形证据显式接入同一架构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"检索提示与分阶段解码的训练推理细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"规范到非规范差距有多大与显式建模带来何种改善","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件剥离、示例数变化与下游可懂度检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NAVER Cloud","Hanyang University"],"name":"MinJu Jeon"},{"affiliations":["Carnegie Mellon University"],"name":"Younghan Park"},{"affiliations":["Georgia Institute of Technology"],"name":"Han Sung Park"},{"affiliations":["NAVER Cloud"],"name":"Jong-Hwan Kim"},{"affiliations":["Hanyang University"],"name":"Dong-Jin Kim"},{"affiliations":["NAVER Cloud"],"name":"Hoyeon Lee"}]
paper_digest_abstract_sha256: "7437eace41725bb0bc89d16621d3950f77e5c118be7262ec69fe90b3785234bc"
paper_digest_sidecars: {"citation.bib":{"sha256":"dd8ddeb0a36f7a8bab51b34bce08962a1d37cd11aa9a6b51f49ae01cdfcff9fb","url":"/audio-research-portal/client/papers/2026-12-03/conference-797cdf31f6c35eb67b0602dc/citation.bib"},"citation.json":{"sha256":"eaba1302243f29776acb20ed70245f1299652d65b93e7644d5b241d09dec37c8","url":"/audio-research-portal/client/papers/2026-12-03/conference-797cdf31f6c35eb67b0602dc/citation.json"},"citation.ris":{"sha256":"c61a5eb751d71724b20800c55df611e2fb7f01e471d921f44db49cde4cd58508","url":"/audio-research-portal/client/papers/2026-12-03/conference-797cdf31f6c35eb67b0602dc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b69bc9a6d4bd4f920ab5464f8244795e7d46831c81aeb624f71decd1c9b023bf","url":"/audio-research-portal/client/papers/2026-12-03/conference-797cdf31f6c35eb67b0602dc/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1020"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1020"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1020"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1020/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1020.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b5e5c7e4e1543dc9577609e5fa02bd0e16bdef7dc5f2b95c6be2c05286d2e723"
paper_digest_api_reader_plan_sha256: "33343929cddb6c289f963ed9b60ec5c844ae23ffee87cd68b6442e21f8a12f91"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e52e01a1a4b86dab80a0a7960e3d3a92b933a3cad8465d13fecc4ef51dfb8d8a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e02b265fcf8fc65c615a52214f9131b6f4973569002be3996ed4645a54d4db78"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4aa2aacad1ea6b5c822308cebebee3d1101ce63afc7cb1b477be531993e1fde4"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "77a408a5fb5fdcb1314c69cbf6e2b1bbfd64a0230be43962e9636d00376ebe4e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"task","id":"task.grapheme-to-phoneme","label":"字素到音素转换"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 用户生成文本的音素转换：基准、分类与组合式建模

> 英文题目：*Phonemizing User-Generated Text: A Benchmark, Taxonomy, and Compositional Approach*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1020`
> DOI：`10.18653/v1/2026.findings-emnlp.1020`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1020/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1020.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.4/10 | 技术严谨 8.1/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- MinJu Jeon：NAVER Cloud；Hanyang University
- Younghan Park：Carnegie Mellon University
- Han Sung Park：Georgia Institute of Technology
- Jong-Hwan Kim：NAVER Cloud
- Dong-Jin Kim：Hanyang University
- Hoyeon Lee：NAVER Cloud

## 📌 核心摘要

**问题与瓶颈：** 字素到音素转换（grapheme-to-phoneme，G2P）把书写形式映射为国际音标（International Phonetic Alphabet，IPA）音素序列，是语音合成（text-to-speech，TTS）前端决定可懂度的环节。用户生成文本（user-generated text，UGT）混杂大量非典型写法，如 ppl、luv 与 imo，其发音须依据典型形式 people、love 与 in my opinion 推断，而非按字面逐字母读出。现有在典型词典上训练的 G2P 模型会把此类输入读成字母名串，造成系统性偏差。朴素的先规范化再转音素流水线会过度改写无需改写的典型词而传播误差，端到端训练又把典型形式推断与音素化压缩为单一映射，缺乏对中间典型形式的监督。

**核心思路与方法架构：** 与最接近的词级微调基线相比，增量在于把典型形式证据显式注入同一自回归模型，而非增加外部改写器或更换主干。沿示例句 Ppl gonna luv this imo 看，输入先用语言标签与竖线标记目标跨度，构成包含整句上下文的单目标编码，每个目标独立前向以避免跨词误差累积。检索部件在训练集构成的键值库中对目标表层做精确匹配，命中时在输入前附加典型形式提示，缺失时附加可学习的缺失标记，提示模型转而依赖上下文推断。解码对非典型目标先输出典型形式再输出音素序列，对典型词则直接输出音素序列，全序列以交叉熵联合训练而不设辅助损失。默认主干为 300M 参数的 ByT5-small，对照主干为表 3 标注 494M 参数、附录 D 称 500M 参数的 Qwen2.5-0.5B，两者均不新增分词器特殊处理，字节级输入可处理多文字体系。

**关键实验与核心代价：** 在 UGTPHON 测试集上，以音素错误率（Phoneme Error Rate，PER）衡量，匹配的 ByT5 微调基线非典型 PERnc 在英语为 29.8%，所提方法为 22.5%，越南语对应为 43.2% 与 26.7%，韩语为 47.5% 与 32.0%，三语均低于匹配基线。Qwen2.5-0.5B 配对比较同样低于基线，英语 14.8% 变为 14.3%，越南语 23.1% 变为 20.0%，韩语 77.3% 变为 32.4%。基线本身存在显著的典型到非典型差距，表 3 报告的最大差距在越南语词典训练 ByT5 处达 66.8 个百分点。消融显示句级输入加词级输出有助于韩语，而仅加分阶段解码无检索时英语与韩语非典型错误率回升，检索与分阶段联合在英语与越南语取得最低值。下游以 eSpeak NG 合成加 Whisper large-v3 转写的词错误率（Word Error Rate，WER）验证趋势一致，英语 ByT5 变体为 0.359，低于词级 ByT5 的 0.368 与 GPT-4o 少样本的 0.382，未提供主观平均意见分（Mean Opinion Score，MOS）听测。

**适用边界与深读导览：** 结论成立依赖测试集覆盖的英语、越南语与韩语三类文字体系及训练集检索库的命中条件，对表意、阿布贾德与元音附标文字等未覆盖体系与持续涌现的新缩写泛化能力未经验证。毒性内容继承自社交媒体源语料，检索库需定期刷新，部署成本与实时延迟未实测。欲复核分类定义与数据构建可查附录 A 的操作定义、标注一致性与 OOV 统计，欲复核检索库与提示模板可查附录 C 至附录 E，消融、多种子稳定性与配对自助检验可查表 4 与表 11 至表 12，下游代理验证细节与区间可查附录 F。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 用户生成文本为何让字形到音素转换系统性失效

图文转语音系统的前端依赖字形到音素转换，将书写形式映射为国际音标序列，合成质量直接受发音准确性影响。既有方法在规范词典上表现稳定，默认输入符合标准正字法。然而社交媒体与对话文本以用户生成文本为主，混杂大量非规范形式，如英语缩写与俚语、越南语声调省略与变体、韩语初声体与重复表达。这些形式的发音依据其意图规范形，而非字面序列，逐字母直读会产生字母名串。以音素错误率 (PER) 衡量，原文在三语基准上测得规范与非规范词差距最高达 66.8 个百分点，说明该问题具有系统性。

在进入分类与数据细节之前，建议先沿图中箭头走一遍同一例句的两种走向，体会为何必须先恢复规范形。左侧红色分支保留非规范表层并逐字转写，右侧绿色分支先展开为完整规范句再转写，对比两路输出的音标序列与文字标注，注意顶部输入框中蓝色高亮的非规范词与底部两路发音框的颜色图标与文字说明的对应关系，有助于建立后文组合式建模的动机。

[![原论文 Figure 1：Conventional G2P models (red, left) read noncanonical words (ppl, luv, imo) letter by letter,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-1.png)

*论文图 1：左右对照字面直读错误与恢复规范形后的预期发音差异（原论文 Figure 1）。*

像素显示顶部输入框为 Ppl gonna luv this imo，标注为非规范形式，蓝色高亮 3 个非规范词。分叉后左侧红色标注无词汇规范化，配红色叉号与错误发音，音标框给出类似字母名的序列，下方注明字面直读且未恢复完整词，配困惑人物图标。右侧绿色标注规范形 People gonna love this in my opinion，配绿色对号与预期发音，音标框给出完整词的发音，下方注明已恢复规范词形并按意图朗读，配醒悟人物与灯泡图标。两路虚线对齐同一词位，直观呈现发音分歧的来源。

为支撑细粒度诊断，原文将非规范词按音素转换所需推理重组为 3 类 9 个细类。重构类需补回省略字符甚至多词展开，如 idk 对应 I don’t know。重复类需压缩为强调而重复的字符或单元，如 soooo 对应 so。直通类表层已保留发音，可直接朗读，如 luv 对应 love。基准 UGTPHON 共收录 18,373 个句子，其中英语 5,029 个，越南语 10,847 个，韩语 2,497 个，每个标注目标保存四元组，包含完整句子、非规范形、规范形与金标准音素序列。评测以目标词为单位并条件于整句，报告规范词错误率 (PERc) 与非规范词错误率 (PERnc) 及其差值，方向均为越低越好。

### 组合式基线如何把规范形证据显式接入同一架构

与最近既有基线相比，本文改动集中于是否显式建模规范形证据。朴素字形到音素转换直接由表层预测音素，规范化与音素转换的组合监督被压缩为一步。先规范化再转写的两段式流程解耦两阶段，但会过度改写本无需改写的规范词，误差向下游传播。本文组合式基线保留整句上下文编码，在同一架构内联合监督两阶段，新增训练集精确匹配检索与分阶段解码。主干保持可替换，默认采用字节级 ByT5-small，对照采用 Qwen2.5-0.5B，不引入特定语言分词器。

理解 3 路差异的关键是看同一输入如何流向不同模块并在何处引入规范形信息。建议按图中从左到右顺序，先看朴素路径的垂直直读，再看中间先改写后转写的两阶段，最后聚焦右侧检索增强路径中检索结果前缀如何拼接到编码输入，以及解码器如何先输出规范形再输出音素。注意各框颜色与底部对号叉号的含义，以及检索命中与未命中两条支线的去向。

[![原论文 Figure 2：Three approaches to non-canonical G2P.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-2.png)

*论文图 2：朴素直读两段式改写与检索增强分阶段解码三路流程对照（原论文 Figure 2）。*

像素左侧面板为朴素转换，输入 Ppl gonna luv this imo 经字形到音素模块直接输出字母名风格音标，底部标注字面直读且无句子上下文。中间面板先经词汇规范化，将 gonna 改写为 are going to 等，随后转写，底部标注过度纠正正常词且误差传播。右侧为本文方法，顶部对每个词查询检索存储，命中时给出类似 Ppl 到 people 的提示，未命中时给出特定标记，拼接语言标签与竖线标记的目标词上下文后送入主干，底部绿色框显示先输出规范句再输出音标，标注检索注入证据且解码器先给规范形。

以贯穿例句 Ppl gonna luv this imo 为例，系统对每个标注目标执行一次独立前向，避免多词误差累积。假设目标为首词 Ppl，输入字符串拼接为语言标签、检索前缀与整句，目标词两侧加竖线标记，即使规范形为多词如 in my opinion 也视为一个跨度。主干读取该字符串后自回归生成目标序列，非规范目标先生成规范形再生成音素，规范目标仅生成音素。原文未披露采样率、帧率、码率与声学张量形状，本文仅追踪文本字符串级变换，不虚构维度与帧率变化。训练以交叉熵覆盖完整目标序列，不设辅助目标。

### 检索提示与分阶段解码的训练推理细节

上下文输入编码将目标词置于完整句子中，格式为语言标签开头，目标前后加竖线分隔，形如语言标签加前后文与被标记跨度。该设计兼容越南语中跨空格的多单元目标与英语多词展开，解码时仍视为单一标注跨度。每个目标独立前向，多词不同时解码。竖线为词表常见字符，无需新增特殊符号，主干无关。默认字节级编码可处理多脚本混排，避免语言相关切分器带来的不一致。

检索增强规范形推理通过训练集键值映射提供可选提示，键为非规范表层，值为规范形。命中时在输入前拼接提示并引入新增提示标记，未命中时拼接未命中标记，明确告知模型需依赖上下文推断。该存储仅由训练划分构建，测试集不参与。为扩展覆盖，对重构类 3 类用大模型按类别模式生成候选，经去重与过滤后并入，过滤掉恒等映射与规范词冲突表层。训练集存储覆盖测试非规范目标出现次数的 70.9% 英语、82.9% 越南语与 25.3% 韩语，韩语覆盖明显偏低。

分阶段解码将检索提示绑定到预测，非规范目标的输出序列为目标标记加规范形，随后音素标记加音素序列，规范词则跳过规范化阶段直接输出音素序列。这种显式中间目标同时监督规范化与音素转换，梯度经交叉熵端到端回传。推理采用贪心解码，按标记顺序先生成规范形再生成音素，无需额外损失权重。规范词路径与传统转换训练一致，有助于维持规范词准确率，避免两段式流程中过度改写的代价。

训练采用 AdamW，学习率为 0.0001，批大小为 32，共 10 个轮次，在 4 张 NVIDIA V100 上执行，单次运行约 6 小时，全部基线重训与对照合计约 400 个 V100 小时。按开发集非规范错误率选择检查点，并以 3 随机种子评估稳定性，英语与越南语稳定，韩语方差较高。推理对每句每个目标独立调用，逐词输出音素，不生成整句，避免长自回归带来的暴露偏差。前沿大模型对照采用官方接口，在标称 0、9、27 示例设置下查询，韩语因缺两类实际为 0、7、21 个示例。

### 规范到非规范差距有多大与显式建模带来何种改善

评测以整句为输入并预测被标记目标词，指标为音素错误率，分别报告规范词与非规范词结果及其差值，方向越低越好。测试划分英语 1,100 个、越南语 1,121 个、韩语 275 个目标，训练规模与参数量无关，重点比较词典训练、UGTPHON 微调与组合式建模在相同划分与流程下的表现。规则方法开箱即用，神经基线分词典训练与进一步微调两档，前沿大模型采用每类一个示例的名义 9 示例上下文设置。公平性前提在于同一句子上下文与同一目标切分，避免词级与句级生成目标混淆。

#### 差距范围与继续训练的局限

所有基线均呈现大幅规范到非规范差距，英语差值约 27.4 至 36.1 个百分点，越南语 40.4 至 66.8 个百分点，韩语 13.2 至 45.3 个百分点，横跨规则、变换器与字节级架构。越南语基线规范词错误率已低于 8%，非规范词仍高达 70% 上下。在 UGTPHON 上继续训练可将英语非规范错误率由 46.6% 降至 29.8%，越南语由 72.7% 降至 43.2%，但最强微调模型仍保留 24.6 与 35.5 个百分点的差值，韩语甚至由 46.2% 微升至 47.5%，因其以直通类为主，表层已含发音信息，继续微调信号有限。

要定位增益来自哪类推理，可先看三语雷达图中 5 条折线的内外关系。建议按重构、重复与直通 3 组顺时针观察，越靠近外圈表示非规范错误率越低，重点比较橙色与红色实线代表的本文两变体与灰色虚线基线及绿色虚线大模型在重构角上的外扩幅度，并留意个别角上基线反而更靠外的例外。

[![原论文 Figure 3：PERnc (%) by fine-grained category. Gains concentrate on Reconstruct (A), with smaller margins on…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-3.png)

*论文图 3：三语九类非规范错误率雷达显示重构类增益集中且有个别例外（原论文 Figure 3）。*

像素显示三幅雷达分别对应英语、越南语与韩语，角度为 A1 至 C4 9 个细类，径向为非规范错误率，中心为 100.0，外圈为 0.0，越靠外越好。图例中灰色虚线为词级 ByT5 基线，深绿与浅绿虚线为 9 示例的两种前沿大模型，橙色与红色实线为本文两变体。英语与越南语左上重构角收缩最明显，红色实线显著外扩，而重复与直通角差距较小。韩语 C4 角基线已接近外圈，本文方法未再外扩，越南语 B2 角词级基线略优于本文方法，说明并非全面领先，存在个别例外。

#### 两段式权衡与存储敏感性

英语是唯一存在专用词汇规范化器的语言，可公平比较先规范化再转写的两段式流程。该子表保留词级 ByT5、无规范化基线、两种两段式组合与本文两变体，指标为规范与非规范音素错误率，单位为 %，方向越低越好。重点观察两段式是否以规范词准确率为代价换取非规范词下降，以及本文方法能否避免这种交换。

| Model | English PERc | English PERnc |
| --- | --- | --- |
| word-ByT5 (no norm.) | 5.2 | 29.8 |
| word-ByT5 + MoNoise (2019) | 14.2 | 18.0 |
| word-ByT5 + GPT-5.4-mini | 13.6 | 18.6 |
| Ours (ByT5) | 4.7 | 22.5 |
| Ours (Qwen 2.5-0.5B) | 10.2 | 14.3 |

表中两段式组合将非规范错误率由 29.8% 降至 18.0% 与 18.6% 附近，但规范错误率由 5.2% 恶化至 14.2% 与 13.6% 以上，呈现明显权衡。本文 ByT5 变体规范错误率维持在 4.7%，非规范降至 22.5%，Qwen2.5-0.5B 变体非规范为 14.3%，规范为 10.2%，仍远优于两段式流程的规范损失。该对比在英语成立，越南语与韩语因缺乏专用规范化器未做同类比较，本精简表已列出该对照的全部行列。

数据存储敏感性检验检索证据的来源价值，比较无检索、仅训练集、训练集加大模型扩充与使用金标准规范形的不可部署上确界。该子表三列分别为英语、越南语与韩语的非规范错误率，单位为 %，行按存储扩大顺序排列。重点看训练集存储相对无检索的降幅，以及扩充相对训练集的边际增益与距上确界的剩余差距。

| Datastore D | EN | PERnc (%) VI | KO |
| --- | --- | --- | --- |
| No retrieval (∅) | 30.1 | 31.8 | 33.1 |
| Train-only | 22.7 | 26.7 | 32.4 |
| + LLM Aug | 22.5 | 26.7 | 32.0 |
| Oracle (not deployable) | 20.6 | 25.9 | 18.6 |

无检索时三语非规范错误率分别为 30.1%、31.8% 与 33.1%，仅训练集存储即降至 22.7%、26.7% 与 32.4%，英语距上确界 20.6% 仅 2.1 个百分点，越南语距 25.9% 仅 0.8 个百分点。加入大模型扩充后英语微降 0.2 个百分点至 22.5%，越南语持平，韩语由 32.4% 降至 32.0%，边际有限。韩语上确界为 18.6%，与可部署存储差距仍大，说明瓶颈已转向音素转换而非规范形覆盖。该子表已列出相关对照的全部行列，单位与方向与原文一致。

### 组件剥离、示例数变化与下游可懂度检验

组合式设计包含输入范围、检索与分阶段三处可替换选择，需逐一剥离以确认增益来源。前文已见检索存储的整体价值，本节进一步检验句子上下文应作为证据还是生成目标、检索与分阶段单独与联合的效果，以及示例数变化下前沿大模型的趋势与下游语音可懂度是否一致。所有对比固定主干与划分，避免跨语言资源量差异干扰归因。

#### 输入范围与检索分阶段剥离

该子表以词到词基线为参照，比较句到句生成、句到词编码及检索与分阶段的叠加，指标覆盖三语各自的总体、规范与非规范错误率，单位为 %。阅读时先看句到句是否同时恶化规范准确率，再看句到词能否保留规范并改善非规范，最后看检索与分阶段单独与联合的差异。本精简表仅列出原文完整 Table 4（本精简表未列出）的前三行，句到词及后续组合行未列出，完整行的数值需查阅原文。

| Input | Retrieval Augmentation | Staged Decoding | PERall ↓ | English PERc ↓ | PERnc ↓ | PERall ↓ | Vietnamese PERc ↓ | PERnc ↓ | PERall ↓ | Korean PERc ↓ | PERnc ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Word→Word | ✗ | ✗ | 7.9 | 5.2 | 29.8 | 14.1 | 7.7 | 43.2 | 17.8 | 4.3 | 47.5 |
| Sent→Sent | ✗ | ✗ | 19.7 (+11.8) | 18.0 (+12.8) | 30.5 (+0.7) | 29.7 (+15.6) | 19.2 (+11.5) | 70.7 (+27.5) | 33.5 (+15.7) | 41.6 (+37.3) | 31.3 (−16.2) |

句到句生成在三语规范错误率上均大幅恶化，韩语规范错误率上升 37.3 个百分点，反映长自回归的暴露偏差。所展示的词到词基线英语总体为 7.9%，规范为 5.2%，非规范为 29.8%，句到句总体升至 19.7%，规范升至 18.0%。原文完整 Table 4（本精简表未列出）进一步报告句到词在韩语非规范上由 47.5% 降至 28.1%，检索单独将越南语非规范由 41.9% 降至 29.1%，而分阶段单独在无检索时反而使英语由 25.5% 升至 30.1%，两者联合取得英语 22.5% 与越南语 26.7% 的较低值，韩语未再获益。

为判断小参数组合模型是否仅在特定示例数下占优，可观察三语折线随标称示例数 0、9、27 的变化。建议先看纵轴非规范错误率方向与两条水平实线代表的本文方法位置，再看 5 条虚线大模型是否随示例增加单调下降，并对比韩语顶部几乎水平的深青线与其他语言的下降形态，注意韩语实际示例为 0、7、21 个。

[![原论文 Figure 4：Shot scaling for frontier LLMs on UGTPHON.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e9085090b2f/figure-4.png)

*论文图 4：三语示例数增加时前沿大模型趋势与组合模型水平线对照（原论文 Figure 4）。*

像素三面板横轴均为 K 等于 0、9 与 27，纵轴为非规范错误率，范围 0 至 100%。橙色与红色水平实线为本文两变体，不随示例数变化。英语中红色线位于约 14% 附近，低于多数虚线，浅青虚线与蓝色菱形虚线在 9 与 27 示例时接近橙色实线位置。越南语中红色线约 20%，橙色线约 27%，虚线由 40% 至 85% 高位随示例增加下降，至 K 等于 27 时浅青虚线已略低于橙色实线但仍高于红色实线，其余虚线仍高于两条实线。韩语中实线约 32%，虚线多在 40% 至 60% 区间，顶部深青虚线约 90% 几乎水平。趋势显示增加示例总体改善，但未改变相对排序，韩语顶部曲线为明显例外。

#### 下游合成转写是否一致

下游检验将预测音素送入 eSpeak NG 合成并以 Whisper large-v3 转写，以词错误率衡量可懂度。该子表为越南语 297 例评估，列包括系统、词错误率、95% 置信区间与对应用户生成文本音素错误率，方向越低越好。重点看预测输入系统中谁的数值较低，以及区间重叠程度与音素错误率排序是否一致。

| System | WER ↓ | 95% CI | UGT PER ↓ |
| --- | --- | --- | --- |
| Gold canonical input | 0.634 | [0.607, 0.661] | 0.000 |
| Word ByT5 | 0.667 | [0.640, 0.694] | 0.432 |
| GPT-4o (few-shot) | 0.712 | [0.687, 0.737] | 0.456 |
| Ours (Qwen 2.5-0.5B) | 0.640 | [0.613, 0.666] | 0.200 |
| Ours (ByT5) | 0.660 | [0.633, 0.686] | 0.272 |

金标准规范输入词错误率为 0.634，区间为 0.607 至 0.661。预测系统中 Qwen2.5-0.5B 变体为 0.640，区间 0.613 至 0.666，ByT5 变体为 0.660，词级 ByT5 基线为 0.667，前沿大模型为 0.712。在所展示预测行中 Qwen 变体数值最低，但区间存在重叠，绝对差异在 0.02 上下需谨慎解读，排序与音素错误率趋势一致。英语 100 句评估中 ByT5 变体词错误率为 0.359，低于词级基线 0.368 与大模型 0.382，该数值引自原文正文而非本精简表。未报告主观平均意见分，人工听感与神经代理的关系未验证。

### 适用边界、复现核对与选型建议

当前结论成立于三语读写体系与特定评测口径内。语言覆盖字母英语、声调附加符号越南语与音节块韩语，未涉及表词文字、元音附标文字与辅音音素文字，组合式分解能否迁移仍属未知。音素标注依赖 IPA-Dict 与专家核验，英语与越南语一致性达 0.86 与 0.87，韩语为 0.75，反映转写惯例分歧而非意图分歧。毒性内容继承自社交媒体源语料，规范化后总体标记率由 7.02% 微升至 7.63%，需在使用中注意过滤。

分工上，带语境编码用竖线标出目标跨度以保留整句依据，精确匹配检索在命中时给出规范形提示、缺失时给出缺失标记，分阶段解码先输出规范形再输出音素序列，三者把表面到规范的推断与音素化绑在一次自回归输出中。训练对完整目标序列计算交叉熵损失，推断采用贪心解码，规范词直接输出音素，非规范词必经中间规范形。搭配原因在于检索提供证据而解码约束使用证据，避免无提示时强行重构带来的幻觉。

部署层面词汇漂移持续出现，新非规范形不断涌现，存储需定期刷新，零样本检索扩展与刷新动态未评估。大模型扩充边际有限，训练集存储已接近上确界，但韩语覆盖仅 25.3%，上确界与可部署差距仍大。下游仅以 eSpeak NG 加 Whisper 的 WER（词错误率）验证英语与越南语，未报告 MOS（主观平均意见分），也未跨多款语音合成系统比较，PER（音素错误率）与合成质量的完整关系留待未来工作。

复现需核对三件事分开判断。数据方面原文给出仓库链接，但本次资源核验未确认可达，不作已公开断言，需按附录许可按语言区分使用。权重与代码方面原文未明确提供下载与可运行封装，方法基于公开主干重训，超参与提示模板在附录中披露。运行方面需复现精确匹配检索、特殊标记拼接与贪心分阶段解码，韩语小测试集与高未见率会导致方差偏大，3 种子与自助区间有助于判断英语小效应是否稳定。

选型上若目标为重构类缩写与多词展开，显式规范形建模收益最大，可优先采用检索加分阶段结构并维护训练存储。若以直通类为主且基线已接近零错误，额外中间步骤收益有限，应侧重音素转换本身。两段式先规范化流程虽能降低非规范错误，但会明显抬高规范词错误，需权衡是否可接受。试听时可对照附录合成样例，关注缩写展开与重复压缩的可懂度变化，不臆测未提供的听感评分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率码率前瞻延迟与 RTF 方法为文本字符串级转换不涉及声学张量形状
- **训练与评测数据**：UGTPHON 共 18,373 个句子英语 5,029 个越南语 10,847 个韩语 2,497 个含训练开发与测试划分另有英语 175 个与越南语 385 个人工扩充样本音素来自 IPA-Dict 与专家核验
- **算力与训练耗时**：4 张 NVIDIA V100 GPU 单次训练约 6 小时全部基线重训与对照合计约 400 个 V100 小时前沿大模型经官方接口查询
- **核心超参数与配置**：AdamW 学习率 0.0001 批大小 32 共 10 个轮次 ByT5-small 约 300M 参数 Qwen2.5-0.5B 约 494M 参数贪心解码按开发集非规范错误率选择检查点
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存占用推理为每目标独立前向贪心解码非规范目标先输出规范形再输出音素
- **开源产物与协议状态**：原文给出 UGTPHON 仓库链接但本次资源核验未确认可达不作已公开断言权重与可运行封装原文未明确说明需按附录许可区分使用
- **附录与补充材料要点**：附录覆盖数据构建与许可音素一致性与审核分析检索存储扩充模板训练与前沿模型提示细节三种子稳定性与自助检验及英越下游合成转写评估未报告主观听感评分

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.4/10 | 技术严谨 8.1/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1020`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1020/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1020.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1020`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：UGTPHON覆盖英越韩三语共18373句并保存整句上下文与四元组，音素标注κ达0.86/0.87/0.75，标注治理扎实。

- 核心优势：三语配对比较中显式典型形式建模一致低于匹配基线，韩语Qwen从77.3%降至32.4%且自助区间不含零，提升可核对。

- 核心优势：检索库限定训练集种子并过滤恒等与典型词冲突且测试集从不参与生成，训练集库已接近金标准上界，防泄漏严密。

- 主要短板：仅在英越做eSpeak加Whisper客观代理验证而无主观MOS真人盲测，且英语N=100时绝对差小于约0.02不可靠，感知主张缺乏支撑。

- 主要短板：检索库随新变体漂移需定期刷新且部署成本与实时延迟未实测，无RTF前瞻与硬件规格的端到端实测支撑。

- 主要短板：表3标注Qwen为494M参数而附录D称500M参数，存在表文参数口径矛盾影响可核对性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
