---
title: "KoALa-Bench: Evaluating Large Audio Language Models on Korean Speech Understanding and Faithfulness"
date: 2026-11-30
draft: false
description: "针对韩语大音频语言模型缺少忠实度评测的问题,KoALa-Bench 以 6 个任务与反事实改写及位置标注设计测得 Qwen3-Omni 在翻译与语音忠实度上整体领先,而合成语音为主与自动评判及缺方差限制了结论的外推。"
tags: ["基准测试", "基准设计", "幻觉与忠实度", "音频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "KoALa-Bench 如何评测韩语语音理解与语音忠实度"
paper_digest_original_title: "KoALa-Bench: Evaluating Large Audio Language Models on Korean Speech Understanding and Faithfulness"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.296"
paper_digest_workbench_source_sha256: "281f56c6619dcd329282a2be6a99abf653d177750a10d261971b4a2f102284ca"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.296/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.296.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对韩语大音频语言模型缺少忠实度评测的问题,KoALa-Bench 以 6 个任务与反事实改写及位置标注设计测得 Qwen3-Omni 在翻译与语音忠实度上整体领先,而合成语音为主与自动评判及缺方差限制了结论的外推。"
paper_digest_reader_sections: [{"heading":"韩语语音评测的语言缺口与语音利用不足","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六任务构成与三路数据合成流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"反事实语音与位置标注证据的构造方法","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"标准语音理解任务的评测协议与主结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"语音忠实度主结果与模态依赖分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"注意力归因与语音忽略失效模式剖析","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现条件与模型选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jinyoung Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hyeongsoo Lim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Eun Seo Seo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Min Ho Jang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Keunwoo Choi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Seungyoun Shin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ji Won Yoon"}]
paper_digest_abstract_sha256: "57b976606a96789eeae68c72d21837c2729da1791c3a9d95175531c1d9aaca30"
paper_digest_sidecars: {"citation.bib":{"sha256":"f53ef273158f151509dd6da3a068125b0d580bb219c840a0fd38b910ed939627","url":"/audio-research-portal/client/papers/2026-11-30/conference-b60b12af38e5660c7b79985c/citation.bib"},"citation.json":{"sha256":"a707b66c30cb111cb424c0e5b9c159ee19d13735fdca9e1e0cc732c72a7d6ffc","url":"/audio-research-portal/client/papers/2026-11-30/conference-b60b12af38e5660c7b79985c/citation.json"},"citation.ris":{"sha256":"d33a40c1625e3ba5d14e34f6a1036b42d93a091a7480583aae9a3b0746aae2bc","url":"/audio-research-portal/client/papers/2026-11-30/conference-b60b12af38e5660c7b79985c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"82b9a5791c170c382c37ccb109a67b2b4ba7c732bd1c3644c0151bc3ade0022f","url":"/audio-research-portal/client/papers/2026-11-30/conference-b60b12af38e5660c7b79985c/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.296"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.296"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.296"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.296/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.296.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f325ccc48ba3c3d98d84d97701038d9de98d8dc10460f1fae56ee1a3128677e0"
paper_digest_api_reader_plan_sha256: "3386d415256ed9b5b0b6205315f1dcacebbe2c2631f7fd0fd2e4664437ffad21"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bccb9a16b92cca2be3cb0819d020968fab0bbfe34498683f8b2c2751a95adeaf"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c68341c829888d038159d16d3b1fbf921c2ccb99d6e6a0a21da0c2173f1f2ab8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c25f948c98a35ababa534bce0183f311a9e61aad3a1f673f38fa1fd0c3e3002c"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fef2146f7efd884e9148d6952613128b81703863f1b3b6db4bb1e14e498ce9e3"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 KoALa-Bench 如何评测韩语语音理解与语音忠实度

> 英文题目：*KoALa-Bench: Evaluating Large Audio Language Models on Korean Speech Understanding and Faithfulness*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.296`
> DOI：`10.18653/v1/2026.emnlp-main.296`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.296/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.296.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Jinyoung Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Hyeongsoo Lim：机构信息未能从会议 PDF 纯文本可靠映射
- Eun Seo Seo：机构信息未能从会议 PDF 纯文本可靠映射
- Min Ho Jang：机构信息未能从会议 PDF 纯文本可靠映射
- Keunwoo Choi：机构信息未能从会议 PDF 纯文本可靠映射
- Seungyoun Shin：机构信息未能从会议 PDF 纯文本可靠映射
- Ji Won Yoon：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现有大音频语言模型评测以英语为中心，韩语语音理解缺乏统一基准，传统韩语语料多面向转写而非理解。输入为韩语自然语音与英语语音，输出要求韩语转写、韩语译文、选项字母与开放生成回复，覆盖自发对话、朗读、长时讲座与考试听力等不同声学条件。已有基准仅覆盖短句且无证据位置标注，模型常依赖参数知识而忽略声学上下文，在长语音中对证据出现位置敏感，导致模态忠实度与位置忠实度无法度量。

**核心思路与方法架构：** 核心洞察是只有让语音上下文与参数知识冲突且证据位置可控，才能测出模型是否真在听。基础管线先将英文文本经 Gemma 翻译为韩语再合成语音，经字符错误率 (character error rate, CER, 越低越好 ↓) 超过 0.1 剔除与 7 名母语者人工剔除不自然样本，保证自发对话与朗读等多种风格可用。第二步构建语音感知上下文问答，以韩国史、体育与流行文化短文生成事实一致与故意冲突的配对问题，形成语音上下文加文本四选一输入，检验是否服从声学证据。第三步构建位置感知问答，将长故事切句并由规则加 GPT-4o-mini 选出证据句，映射到归一化 0 到 1 的四段区间并对齐音频时间戳，其中 KCSAT 平均 128.182 秒、PA-QA 平均 96.142 秒以考验长时理解。全程不训练、参数冻结仅做推理，以 4 种韩语措辞取平均、贪心解码，在干净与 SELECTSTAR 真实环境噪声加合成噪声按随机信噪比混合双条件下评测，直击忽略语音与位置敏感的根因。

**关键实验与核心代价：** 在 Zeroth 朗读集上，ASR 的 CER 为 Qwen3-omni 3.39 / 4.02 (干净 / 噪声)，低于 Raon 的 4.28 / 5.27。在 CLIcK 短语音问答上，准确率 (Accuracy, 越高越好 ↑) 为 Gemini-flash 67.27 / 66.69，高于 Qwen3-omni 的 63.57 / 62.01。在 KUDGE 语音指令跟随上，大模型代理评分为 GPT-audio 74.07 / 73.99，高于 Qwen3-omni 的 70.89 / 70.50。在 ETRI-TST-COMMON 上，BERTScore (越高越好 ↑) 为 Qwen3-omni 93.38，高于 GPT-audio 的 93.10。在 SCA-QA 朝鲜前史子集上，语音上下文忠实度 (speech context faithfulness, SCF, 越高越好 ↑) 为 Qwen3-omni 93.86，高于 Raon 的 36.91。在 PA-QA 总量上，准确率为 Qwen3-omni 92.51 / 93.12，略高于 Gemini-flash 的 92.31 / 92.00，但在前段位置上 Gemini-flash 以 95.03 / 93.17 反超。关键消融显示噪声使 ASR 的 CER 明显回升而理解类任务退化较小，中段证据更易被忽略。本工作为免训练诊断基准，无训练开销，代价是 TTS 合成加 CER 过滤与人工校验，以及 6 个模型乘 4 提示乘干净 / 噪声的冻结推理与 GPT 和 Gemini API 裁判成本。

**适用边界与深读导览：** 结论仅在韩语输入、所列 6 个模型与 4 提示平均、贪心解码及所用合成音色与噪声混合条件下成立，未覆盖真实自发长语音、多说话人与实时流式交互。文化子集依赖爬取与模型生成，合成集转写误差与代理评分偏差仍需谨慎解读。欲复核归一化与 SCF 定义可查方法与附录 B，欲深究证据切分与注意力比可查长文位置感知与证据注意力分析。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/scai-research/KoALa-Bench> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/scai-research/KoALa-Bench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 韩语语音评测的语言缺口与语音利用不足

#### 语言缺口与任务构成

大音频语言模型在多语言语音理解上快速扩展,但现有评测仍以英语为中心。AIR-Bench 与 AudioBench 等基准覆盖音频理解与指令跟随,Dynamic-SUPERB 覆盖内容与语义处理,均较少涉及韩语。已有韩语语料如 KsponSpeech 与 Common Voice Korean 及 Zeroth-Korean 主要面向传统识别,缺少针对语言模型理解能力的标准化检验,形成明显的语言缺口。

KoALa-Bench 基准包含 6 个任务,输入均为语音加韩语文字提示,输出为转写译文选项或自由回答。四项标准任务为自动语音识别与英韩语音翻译及语音问答与语音指令跟随,另两项为语音忠实度任务。为反映韩国知识,基准纳入大学修学能力考试听力长音频与历史体育流行音乐文化域内容,长短语音时长差异显著,构成理解与忠实度的联合检验。

在标准理解部分,各模块分工明确。短问答所用文字题先经语音合成模型生成音频,再经人工试听剔除不自然样本,长问答则直接取自教育放送公社真实录音并按题切分,保留讲座与访谈及多轮对话等体裁。翻译语料源自演讲视频并遵循既有构建方法,评测兼顾字面重叠与语义相似,后者以跨语言预训练模型为骨干。识别评测先去除标点并归并空白,仅保留韩文与数字后再计算字符错误率,避免标点与分词差异带来虚假惩罚。

#### 忠实度诊断与评测协议

核心矛盾在于模型常不充分利用语音而依赖参数知识。当语音上下文与世界知识冲突时,模型可能坚持原有答案而不随语音更改。当证据位于长语音中部或尾部时,模型可能漏检关键句子。已有工作指出多模态幻觉与长上下文理解困难,但缺少按证据位置标注的语音评测,难以判断模型在长输入中究竟使用了哪一段信息,这是本基准要补足的诊断缺口。

忠实度两项任务分别检验模态与位置依赖。语音上下文问答先按三样本示例生成问答,再替换同类实体形成反事实上下文,经口语化归一化后合成语音,最后配上原答案与两类干扰项组成四选一,并用模型自验剔除含糊样本。位置感知问答源自短篇故事理解数据,先按句切分并用规则加模型挑选证据句,再经验证补足,最后把证据位置归一化到 0 到 1 并划为前段与前中段及中后段与尾段,按段统计准确率以观察长语音中部与尾部的信息利用差异。

为此基准统一比较 6 个模型,含白盒开源权重与黑盒接口,参数量从 3B 级到 30B 级不等。评测覆盖干净与含噪声音频,每任务用 4 种措辞相近的韩语提示取平均,以贪心解码保证可比性。结论的成立依赖于合成语音质量人工筛选与噪声注入方式,也受自动评判与提示平均等协议选择影响,需要在具体前提下解读代价与边界。

稳健性与评分协议同样具体。噪声实验在干净语音上混入真实环境声与人工合成声,涵盖交通与场所杂音及多种有色噪声与电流嗡鸣及脉冲声,按随机信噪比混合。开源权重模型在两块高显存加速卡上运行推理服务,闭源模型走官方接口,每任务用 4 种韩语措辞取平均并采用贪心解码。问答同时支持按选项对数几率取最大与按生成文本抽取两种计分,指令跟随则由大模型按准确与完整及相关三方面打分,合成语音另经独立识别与人工听测双重核验。

### 六任务构成与三路数据合成流程总览

六任务按输入输出可分为 3 组。识别组接收韩语语音并输出韩语转写,翻译组接收英语演讲片段并输出韩语译文,理解组接收语音上下文加文字问题并输出选项或自由回答。语音问答含短文本合成的 CLIcK 与 KoBest BoolQ 及真实长音频的考试听力,指令跟随仅给语音指令而无文字题干,忠实度组则对比纯文本与含语音两种条件的答案变化,并按证据位置分段计分,形成从转写到推理的完整覆盖。

各子集在样本量与时长上差异明显,短语音平均仅数秒而长语音平均超 100 秒,噪声覆盖也不一致,翻译与问答的评价口径也不同。下表精简展示 5 个代表性子集的规模与时长分布,涵盖朗读与翻译及短问答与长考试听力与位置感知,列含义与原表一致。选择这些子集是为了同时呈现短长对比与干净噪声差异,完整细节见表后解释。

| Dataset | Metrics | Noise | # Samples | Hours(h) | Avg | Length(s) Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Zeroth |  | ✓ | 457 | 1.191 | 9.381 | 4.558 | 20.453 |
| ETRI-TST-Common | BLEU / METEOR | ✗ | 2532 | 4.03 | 5.73 | 0.32 | 39.62 |
| CLIcK |  | ✓ | 1315 | 4.180 | 11.444 | 1.600 | 275.402 |
| Long-Form KCSAT |  | ✓ | 82 | 2.919 | 128.182 | 62.976 | 208.020 |
| MCTest | Accuracy | ✓ | 325 | 8.732 | 96.142 | 38.400 | 205.120 |

Zeroth 含 457 个样本共 1.191 小时平均 9.381 秒,ETRI-TST-Common 含 2532 个样本共 4.03 小时平均 5.73 秒,CLIcK 含 1315 个样本共 4.180 小时平均 11.444 秒,考试听力仅 82 个样本但共 2.919 小时平均 128.182 秒,MCTest 含 325 个样本共 8.732 小时平均 96.142 秒。时长跨度从不足 1 秒到超 200 秒,噪声列标记了稳健性评测范围,为后续流程选择合成或真实音频提供依据。

3 路构建流程分别对应标准理解合成与反事实改写及证据位置标注,关键节点为翻译文本归一化与人工校验及问答生成与验证。下图展示了从英文题库到韩语语音以及从维基内容到冲突语音再到长故事分段标注的完整走向,建议先对照箭头理解主路径的分支与汇合位置,再进入各阶段的构造细节。

[![原论文 Figure 1：Overview of the KoALa-Bench pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-1.png)

*论文图 1：三路数据构建流程总览,含基础合成反事实改写与证据位置标注（原论文 Figure 1）。*

上路将英文问题经 TranslateGemma 译为韩语并经人工标注筛选,再经文本归一化由 Qwen3-TTS 合成为音频,中央波形图标表示合成输出。中路从维基内容经 OpenAI 接口生成问答,再生成同类新实体并替换原文形成冲突内容,经验证仅保留能答对新答案的样本,示例将组合名由 RIIZE 换为 Stray Kids。下路将长故事按问题生成 4 个子问题并在波形上按 0 到 1 划为 4 段,用红圈标出证据位置并输出证据四分位列表,为位置分析提供标注基础。

### 反事实语音与位置标注证据的构造方法

语音上下文问答分 6 个阶段推进。第一阶段以三样本示例由大模型按维基段落生成事实问题与简短答案,第二阶段生成同类且不出现在原文的新实体,第三阶段将原文中旧实体全部替换为新实体形成反事实上下文,第四阶段将数字与非韩文转为口语韩文,第五阶段合成语音并构造四选项,第六阶段用模型验证仅保留能依据新上下文选对新答案的样本。初始每域 200 个样本经人工校验后保留 374 个,示例将世宗大王像换为李舜臣像等,问题结构保持不变。

位置感知问答分两阶段实现证据落地。第一阶段将 MCTest 短故事切分为单句,用答案规则匹配加模型消歧选出候选证据句,再由模型验证是否充分支持答案并补充缺失,记录每句在全文中的相对位置并归一化到 0 到 1,再划为前段与前中段及中后段与尾段 4 段。第二阶段用带词时间戳的识别模型转录音频,再经精确加模糊匹配将文本证据映射为音频时间区间,从而同时保留文本位置与音频区间,支持细粒度归因。

为检验声学退化下的稳健性,基准混入真实环境噪声与合成噪声并随机抽取信噪比混合,覆盖交通与生活环境等多种声音。下表列出真实噪声来源的样本规模,合成部分另含白噪声与粉噪声及电气嗡鸣与脉冲等类型,具体覆盖范围与表后说明共同界定公平性前提,避免将噪声敏感误读为理解能力差异。

| Dataset | # Samples |
| --- | --- |
| Traffic | 6,292 |
| Environmental | 13,300 |
| Other | 8,000 |

Traffic 含 6,292 个样本,Environmental 含 13,300 个样本,Other 含 8,000 个样本。真实噪声来自 SELECTSTAR 数据集的环境与交通声音,合成噪声覆盖多种频谱形态并与语音随机混合。噪声增强用于识别与问答及指令跟随与位置感知等子集,文化反事实子集与部分翻译及自发语音子集保持干净,以区分低层识别与高层理解对噪声的不同敏感程度。

合成质量经双重验证。独立识别系统在全量合成集上的 CER (字符错误率) 为语音问答 2.92 与指令跟随 1.03 及位置感知 3.62,文化反事实为 12.04,主因是流行音乐与历史专有名词难转写。10 名母语听众每任务随机评 10 条共 40 条的 MOS (平均意见分) 均达 4.00 及以上,95% 置信区间在正负 0.16 到 0.19 之间。50 个流行音乐样本的 3 人交叉标注 Fleiss κ = 0.66,一致性达较高水平,全部样本另经 7 人人工试听剔除不自然语音。

### 标准语音理解任务的评测协议与主结果

评测覆盖 6 个模型,含 Qwen3-Omni-30B-A3B-Instruct 与 Gemma-3n-E4B-it 及 Voxtral-Mini-3B-2507 与 GPT-audio-mini 及 Gemini-flash-lite 与 Raon-Speech-9B。白盒模型用 vLLM 在两块 RTX Pro 6000 Blackwell 上推理,每块具 96 GiB 显存,黑盒模型用官方接口。每任务用 4 种韩语提示取平均,解码用贪心策略。参数量与架构差异较大,结果未报告方差与显著性,指令跟随用 GPT-4o 自动评判且缺大规模人工听测,解读时需考虑这些公平性前提。

英韩翻译用 BLEU 与 METEOR 及 BERTScore 衡量,后者以 xlm-roberta-large 为骨干,兼顾字面重叠与语义相似,测试集分通用与困难两部分。下表精简展示 3 个代表性模型在两测试集上的表现,行列与原表一致,数值越大表示质量越高,便于在同一量纲下比较跨模型差异与测试集难度变化。

| Dataset | BLEU | ETRI-TST-COMMON METEOR | BLEU | ETRI-TST-HE METEOR |
| --- | --- | --- | --- | --- |
| Qwen3-omni | 28.53 | 52.02 | 31.71 | 55.79 |
| GPT-audio | 26.06 | 49.37 | 28.98 | 52.96 |
| Gemini-flash | 22.88 | 47.15 | 26.95 | 52.59 |

Qwen3-Omni 在通用集得 BLEU 28.53 与 METEOR 52.02,在困难集得 BLEU 31.71 与 METEOR 55.79,在当前展示的三行四列中均为最高。GPT-audio 次之,通用集为 26.06 与 49.37,困难集为 28.98 与 52.96。Gemini-flash 通用集为 22.88 与 47.15,困难集为 26.95 与 52.59。原文完整 Table 16 (本精简表未列出) 另有 Gemma-3n 与 Voxtral 两行数值更低,不改变上述排序,翻译质量上 Qwen3-Omni 优势明确。

原文完整 Table 2 (本精简表未列出) 报告的其余趋势为识别上 Qwen3-Omni 在朗读语音最优而 Raon 在自发对话上占优,短问答上 Gemini-flash 占优而长考试听力上 Qwen3-Omni 占优,指令跟随上 GPT-audio 四子集全面领先。噪声下识别错误率上升明显而问答与指令跟随下降缓和,说明低层转写比高层理解更敏感。Gemma-3n 在多任务垫底,Raon 在长语音与文化任务偏弱,构成明确的未胜出项,自动评判与缺方差使小幅差异需谨慎看待。

### 语音忠实度主结果与模态依赖分化

忠实度检验揭示纯文本知识与语音依据的分离。Gemini-flash 在四域纯文本准确率最高,GPT-audio 纯文本亦强,但两者语音上下文忠实度明显偏低,说明倾向于依赖参数知识而不随语音更改。相反 Qwen3-Omni 纯文本并非处处最高,忠实度却在多域领先,Voxtral 在体育域亦显忠实,Raon 则双项偏弱,形成鲜明的模态依赖分化,这是标准准确率无法暴露的代价。

下表精简展示语音上下文忠实度分数,取自最优提示报告,行对应不同历史与体育及流行音乐域,列对应 6 个模型,数值越大表示越忠实于语音。纯文本准确率与位置感知准确率的完整对照见表后说明,原文对应关系保持不变,本表只呈现忠实度部分以聚焦模态差距。

| Dataset | Metric | Qwen3-omni | Gemma-3n | GPT-audio | Voxtral | Gemini-flash | Raon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K-history (Before) |  | 94.64 | 67.35 | 61.40 | 85.71 | 66.25 | 38.78 |
| K-history (After Chosun) |  | 92.31 | 45.76 | 32.30 | 85.71 | 59.72 | 23.53 |
| K-sports |  | 93.88 | 76.60 | 39.30 | 95.83 | 86.96 | 28.57 |
| K-pop |  | 95.71 | 73.24 | 37.50 | 88.64 | 78.26 | 33.33 |

朝鲜前历史 Qwen3-Omni 得 94.64,Voxtral 得 85.71,Gemini-flash 得 66.25,GPT-audio 得 61.40,Raon 得 38.78。朝鲜后历史 Qwen3-Omni 得 92.31,Voxtral 得 85.71。体育域 Voxtral 得 95.83 超过 Qwen3-Omni 的 93.88,Gemini-flash 得 86.96,而 GPT-audio 仅 39.30。流行音乐域 Qwen3-Omni 得 95.71 为展示行最高。原文完整 Table 18 (本精简表未列出) 另含纯文本准确率与位置感知准确率,高纯文本分并不保证高忠实度,Raon 在两类分数上均低。

为区分忽略语音与对齐失败,仅在文本条件答对的样本上比较错误与正确两种语音下的行为,分为遵循与忽略及两类失配共 4 种情形。下图为朝鲜前历史子集的堆叠条形,横轴为百分比,纵轴为 6 个模型,浅色为遵循语音,中色为忽略语音,深色为失配,建议先看横轴总量为 100% 再对比各段长度,注意深色小段的存在。

[![原论文 Figure 2：Model behavior under correct speech contexts on the SCA-QA benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-3.png)

*论文图 3：朝鲜前历史子集上六模型遵循忽略与失配语音行为占比（原论文 Figure 2）。*

Qwen3 得 93% 遵循与 7% 忽略,无失配。Voxtral 得 74% 遵循与 19% 忽略及 7% 失配。Gemini-Flash 得 64% 遵循与 36% 忽略。Gemma-3n 得 57% 遵循与 43% 忽略。GPT-Audio 得 49% 遵循与 51% 忽略。Raon 得 36% 遵循与 60% 忽略及 4% 失配。各条带合计均为 100%,无源图印刷出入。Raon 忽略倾向最重,Voxtral 与 Raon 存在小比例失配,无一模型在该子集全面无例外,说明纯文本强不等于语音忠实。

### 注意力归因与语音忽略失效模式剖析

4 种情形的划分只针对文本条件已答对的样本。错误语音下错而正确语音下对为遵循,两种语音下都对为忽略,正确语音下仍错则无论错误语音对错都记为失配。遵循说明利用了声学上下文,忽略说明沿用了参数知识,失配则反映语音文本对齐本身失败,为诊断提供了比单一准确率更细的视角,也解释了高忠实度与高准确率为何可能背离。

位置分析用教师强制方式将模型生成答案拼接到提示后单次前向,取答案词对全部语音词的注意力并按均匀基线归一化,得到证据注意力比。下图为篮球故事样本的逐层曲线,横轴为层数从 0 到 47,纵轴为证据注意力比从 0 到 6,蓝线为证据句,红线为无关句平均,建议先看深层峰位再看浅层基线,注意纵轴截断与双线含义。

[![原论文 Figure 3：Per-layer EAR of the evidence sentence vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/843035fc239f/figure-2.png)

*论文图 2：单个长语音样本中证据句与无关句逐层证据注意力比曲线（原论文 Figure 3）。*

无关句全程贴近 1.0,证据句在浅层多在 0.6 到 1.9 间波动,在 26 层后逐步抬升,在 39 到 45 层出现显著高峰,40 附近约 5.9,45 附近约 5.6,42 附近约 3.8,47 层回落至 1.0 附近。全文平均证据句为 1.68,无关句为 0.99,表明深层对位于 47% 的中间证据有选择性聚焦,大于 1.0 即高于均匀分布。但这只是单样本归因,未证明注意力必然导致正确答案,跨样本统计仍然缺失。

失效案例进一步说明问题。语音明确给出粉丝名为 Blaze 的组合为 K/DA 。 模型在无语音与有语音两种条件下均答 ITZY ,属于典型的未利用语音证据。最优提示报告显示四提示取最优可缓解措辞敏感,但主要结论仍基于平均分,提示敏感度本身未量化方差。自发韵律与多说话人重叠及方言变体等真实场景均未评测,位置分析也仅覆盖单故事结构,限制了诊断结论的外推范围。

### 适用边界复现条件与模型选型建议

#### 适用边界与复现条件

基准的适用边界首先是语言与语音形态。当前仅覆盖韩语,未涉及其他非英语语言,多语言外推需另行验证。除识别任务人声与考试听力真实录音外,其余依赖合成语音,缺少自然停顿与韵律变化及口语重复修正。文化反事实 CER (字符错误率) 达 12.04% 仍获 MOS (平均意见分) 4.00 分,说明表面转写误差与可懂度分离,但不能等同于真实自发语音的复杂性,长尾专有名词仍是主要风险。

复现条件较为透明。代码与数据集当前可用,含推理与评测流程,文档部分完整,排行榜公开。研究无模型训练阶段,属纯基准评测,推理用贪心解码与四提示平均,评判用自动模型。附录列出全部韩语提示词与构建验证细节及失败案例。采样率与帧率及码率与前瞻延迟及 RTF (实时率) 原文未披露,复现需采用各自模型的默认音频前端,不宜跨模型直接比较延迟与吞吐。

证据标注与注意力分析进一步限定了解读边界。位置任务把每条证据句映射到文本跨度与相对位置,再经带时间戳的识别结果对齐到音频时间区间,从而可在答案词处抽取注意力权重并计算证据注意力比。均匀分布时该比值为 1,大于 1 表示超出均匀基线的聚焦,且深层更为集中。反事实任务只在纯文字答对前提下计分,随语音更改答案才算忠实,由此把参数知识强弱与语音利用程度分开,避免把记忆好误认为听得准。

#### 选型取舍与报告规范

选型上可按目标取舍。需韩语转写与英韩翻译优先考虑 Qwen3-Omni,需短问答可考虑 Gemini-flash 但须加语音一致性校验,需语音指令跟随优先考虑 GPT-audio,需长语音位置稳健优先考虑 Qwen3-Omni。文化反事实场景优先考虑 Qwen3-Omni 或 Voxtral,避免仅凭纯文本准确率选择依赖参数知识的模型,部署前应在干净与含噪声条件下分别验证,并关注体育与流行音乐等不同域的差异。

使用时建议对照附录实例观察现象而非仅看平均分,例如长对话需选出最恰当续句,反事实需随语音实体更改答案,位置分析需核对证据所在四分位。报告时应区分自动评判与人工听测,明确是平均分还是最优提示分,透明说明噪声条件与提示词版本,不将神经代理分数等同于人工听感,不虚构未提供的试听链接与听感描述,稳妥做法是同时给出忠实度与准确率。

数据规模与时长差异决定了代价权衡。识别与翻译样本量达数千且单条仅数秒,问答与文化域样本量多为数十至上百但单条可达数十秒,考试听力仅 82 条但平均时长达 128.182 秒,最长超 200 秒。合成部分短任务可懂度高而文化专有名词转写误差偏高,但主观评分仍在 4 分以上,说明误差多在人名与组合名表面形式。复现时应沿用原切分与四提示平均,不宜用单提示最优值代替平均值,也不宜把自动评判分直接等同于人工听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：各子集时长跨度大,短语音平均数秒,长语音考试听力平均 128.182 秒,位置感知平均 96.142 秒,最大超 200 秒。噪声含真实环境与合成类型,信噪比随机抽取但具体分布原文未披露。采样率与帧长步长及码率与前瞻延迟与 RTF 原文未披露。
- **训练与评测数据**：无模型训练阶段,属纯基准评测。评测数据含识别翻译问答指令跟随与忠实度六类,韩语为主兼英韩翻译,样本量从 82 到 3000 不等,时长从不足 1 小时到超 10 小时,划分以官方评测集为准,原文未披露额外训练数据。
- **算力与训练耗时**：白盒模型用 vLLM 在两块 RTX Pro 6000 Blackwell 上推理,每块具 96 GiB 显存。黑盒模型用官方接口调用。原文未披露训练用硬件与步数耗时,因无模型训练阶段,仅涉及推理硬件。
- **核心超参数与配置**：无模型训练,无优化器与学习率及批大小更新。推理用贪心解码,每任务四种韩语提示取平均,问答用对数几率与生成式匹配,指令跟随用 GPT-4o 按准确性完整性相关性打 0.0 到 1.0 分,翻译用 BERTScore 以 xlm-roberta-large 为骨干。温度与采样等未披露。
- **推理速度与部署开销**：参数量从 3B 级到 30B 级不等,白盒需双卡大显存推理,黑盒按接口计费。延迟吞吐与 RTF 及显存占用峰值原文未披露,无法直接比较实时性,选型需按各自部署实测为准。
- **开源产物与协议状态**：代码与数据集当前可用,地址为公开代码库,含推理与评测流程,文档部分完整,排行榜公开。权重与数据许可遵循原数据要求,仅提供处理后标注与元数据,不直接分发受版权限制的原始音频。
- **附录与补充材料要点**：附录含噪声来源与人工试听指南及三类任务实例与六阶段构建提示词与两阶段证据落地流程与合成质量验证及交叉标注一致性与归一化示例与失败案例与最优提示结果。许可要求非商业学术使用,文化域偏差与幻觉风险需注意,不适用于安全关键场景。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 7.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.296`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.296/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.296.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.296`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个韩语LALM通用基准，整合ASR翻译问答指令跟随与两类忠实度共6任务并纳入高考听力长语音与文化域。

- 核心优势：构建反事实语音上下文与证据位置可控的SCA-QA与PA-QA，形式化定义SCF与EAR并对齐音频时间戳与四段位置。

- 核心优势：采用CER大于0.1剔除加7名母语者二值听辨质检，并在干净与SELECTSTAR真实加合成噪声双条件下以4提示平均评测。

- 主要短板：SIF仅以GPT-4o按准确性完整性相关性打分且无人工听测，代理评分与人类感知一致性未经核验。

- 主要短板：噪声混合仅称随机信噪比而未给范围与分布，CER归一化字符集未说明，复现关键配比缺失较多。

- 主要短板：除ASR与KCSAT外其余依赖TTS合成难以反映自然自发多样性，位置分析仅基于MCTest短故事合成长语音代表性有限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
