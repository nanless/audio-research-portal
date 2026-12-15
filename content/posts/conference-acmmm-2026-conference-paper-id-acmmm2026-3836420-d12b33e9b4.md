---
title: "MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech"
date: 2026-12-14
draft: false
description: "问题是自然语言指令的语音控制难以只用可懂度衡量，方法是十原子属性分类加三阶段构建与三阶段混合评测，证据是商业系统领跑英文而开源系统在中文反超且组合与特殊控制仍是瓶颈，代价是依赖大模型评测与非均衡多语言切分。"
tags: ["基准设计", "人类参与评测", "多语言", "文本到语音"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "指令跟随语音合成的多语言基准如何分层诊断内容、控制与听感"
paper_digest_original_title: "MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836420"
paper_digest_workbench_source_sha256: "7b92f685e31d7c3a51c80eedf0c50a2104c81cdb1b8843460085c658478e1906"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836420"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.17958v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到语音"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "问题是自然语言指令的语音控制难以只用可懂度衡量，方法是十原子属性分类加三阶段构建与三阶段混合评测，证据是商业系统领跑英文而开源系统在中文反超且组合与特殊控制仍是瓶颈，代价是依赖大模型评测与非均衡多语言切分。"
paper_digest_reader_sections: [{"heading":"为何自然语言指令让传统可懂度评价不再够用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"多轴分类、三阶段构建与分层评测如何组成完整基准","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"十原子属性与四轴节点如何组织覆盖与预算","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"内容系数、指令等级与感知奖项如何逐级计算","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"英文前沿、中文反超与困难组合控制的证据与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"有界空间、非均衡语言与大模型法官带来的复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Audio, Speech and Language Processing Lab","Lingguang Zhaxian Technology, Shanghai, China"],"name":"Huakang Chen"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Jingbin Hu"},{"affiliations":["School of Intelligence Science and Technology, Nanjing University, Suzhou, China"],"name":"Liumeng Xue"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Qirui Zhan"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Wenhao Li"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Guobin Ma"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Hanke Xie"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Dake Guo"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Linhan Ma"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Yuepeng Jiang"},{"affiliations":["Yutu Zhineng, Beijing, China"],"name":"Bengu Wu"},{"affiliations":["Lingguang Zhaxian Technology, Shanghai, China"],"name":"Pengyuan Xie"},{"affiliations":["Lingguang Zhaxian Technology, Shanghai, China"],"name":"Chuan Xie"},{"affiliations":["Lingguang Zhaxian Technology, Shanghai, China"],"name":"Qiang Zhang"},{"affiliations":["Audio, Speech and Language Processing Lab"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"64d506bd10a4670571452420a2699f7b392d2f3178cf1dc0795b862521e40ba3","url":"/audio-research-portal/client/papers/2026-12-14/conference-d12b33e9b43b7251333b1ee5/citation.bib"},"citation.json":{"sha256":"e54458e7a599a0b3b2fc510bf9944b601e39b16c3f98c635b56d09c032ce7ba7","url":"/audio-research-portal/client/papers/2026-12-14/conference-d12b33e9b43b7251333b1ee5/citation.json"},"citation.ris":{"sha256":"7e9800c916a69bfbef1bddc350b55aa293d55fbf6780dff0bd246428b166e2bb","url":"/audio-research-portal/client/papers/2026-12-14/conference-d12b33e9b43b7251333b1ee5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"935db54dd4e0690afd55c9602383aa711d6447a55885868247b97052b661043b","url":"/audio-research-portal/client/papers/2026-12-14/conference-d12b33e9b43b7251333b1ee5/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836420"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836420"
paper_digest_conference_doi: "10.1145/3767308.3836420"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836420"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.17958v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "baca824e89f993b7d05fb95ff708b0379c1337ab1266f1c983c8d8e00f8b5677"
paper_digest_api_reader_plan_sha256: "ecb3ad5af9803dfc3a10972aa8acce5ef2f2f9842176948001f3809446464753"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "176ea34427869e64663d56592c7b5ddfa0f0b14f9683f23e56e935611b5448aa"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3b810371918f1106aaa1a673d3972aeef4d6844e974d47f8b2d25f8fe00f1c48"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7cb4e907cea933c427005cc4314760a9f451c100e70b9b7f0572fa27428b8a3f"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f1919df6917c4bfc9355711961494e8f0d072c8bbd2ca12d3b1508b620f111f7"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"setting","id":"setting.multilingual","label":"多语言"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 指令跟随语音合成的多语言基准如何分层诊断内容、控制与听感

> 英文题目：*MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836420`
> DOI：`10.1145/3767308.3836420`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836420) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.17958v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 3.0/10 | 可复现 7.5/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Huakang Chen：Audio, Speech and Language Processing Lab；Lingguang Zhaxian Technology, Shanghai, China
- Jingbin Hu：Audio, Speech and Language Processing Lab
- Liumeng Xue：School of Intelligence Science and Technology, Nanjing University, Suzhou, China
- Qirui Zhan：Audio, Speech and Language Processing Lab
- Wenhao Li：Audio, Speech and Language Processing Lab
- Guobin Ma：Audio, Speech and Language Processing Lab
- Hanke Xie：Audio, Speech and Language Processing Lab
- Dake Guo：Audio, Speech and Language Processing Lab
- Linhan Ma：Audio, Speech and Language Processing Lab
- Yuepeng Jiang：Audio, Speech and Language Processing Lab
- Bengu Wu：Yutu Zhineng, Beijing, China
- Pengyuan Xie：Lingguang Zhaxian Technology, Shanghai, China
- Chuan Xie：Lingguang Zhaxian Technology, Shanghai, China
- Qiang Zhang：Lingguang Zhaxian Technology, Shanghai, China
- Lei Xie：Audio, Speech and Language Processing Lab

## 📌 核心摘要

**问题与瓶颈：** 指令跟随文本到语音指以自然语言指令指定音色与风格来合成语音，输入为一条控制指令加一段待合成文本，输出为语音波形，要求同时保住语言内容、实现指令目标并保持可用的感知质量。现有评测多为扁平提示集合或单一总分，难以覆盖音色细节、复杂组合、动态演进与非言语事件，也难以区分失败来自内容偏离、控制失效还是表达平淡。语音固有的一对多特性使同一指令允许多种合理实现，仅靠词错率（WER ↓，转写错误率）或整体自然度无法提供诊断切分，多语言可扩展性亦不足。

**核心思路与方法架构：** 与扁平评测相比，增量是把评测重构为分类加流水线加分层打分，保留自然语言指令形式，新增原子属性库存与结构约束。以单样本为例，分类节点指定目标后经结构化标签计划限定表述形式、文本长度与防泄露约束，再生成自然指令文本对，被测系统合成语音后先经自动语音识别转写做内容检查，再由大音频语言模型按 Easy、Hard 和 Special 三套提示判 1 至 3 分的指令跟随度，仅 3 分样本才加自然度与表现力奖励。该体系覆盖中文、英语、德语、西班牙语、法语、意大利语、日语、韩语、葡萄牙语与俄语共 10 种语言，正文称中英大分裂每语言约 1,000 对、其余迷你分裂每语言约 300 对，构建用 Gemini 2.5 Pro，评判用 Gemini 3.1 Pro Preview，全程为提示调用而不更新被测系统参数。

**关键实验与核心代价：** 在德语迷你分裂上，按原文 WER ↓ 指标，Gemini 2.5-Flash 为 1.6%，低于同表可比的 Gemini 2.5-Pro 的 1.8%，内容保真处于同一量级头部。同一德语表上开源 Qwen3TTS-12Hz-1.7B-VD 为 2.8%，高于上述两商用系统，差距来自同一 WER 列同条件对照。在英语大分裂总体指令跟随与感知质量上，Gemini 2.5-Flash 为 2.44 / 3.66，Gemini 2.5-Pro 为 2.39 / 3.45，前沿仍由商用系统定义，而中文大分裂开源 Qwen3TTS-12Hz-1.7B-VD 以 2.16 / 3.12 实现反超。在指令跟随的人类验证上，跨语言人类间一致性为 69.45 至 79.12，模型与人类共识相关为 67.12 至 77.35，模型仍略低于人类间上限。主导代价是结构越复杂性能越低，困难组合与特殊分支显著回落，不流畅控制为最难子集，额外人声分支整体最难。

**适用边界与深读导览：** 结论成立前提是限定库存内的结构化指令、词错率检查排除口音与特殊子集、阈值取语言内去极值均值，长篇对话、代码转换与真实部署噪声不在覆盖内，演示页可对照试听控制实现与基线差异。深读应紧扣内容保真不等于可控性这一分离，追踪多属性联合解析与非言语事件为何在统一库存上系统性失效，并注意音色多样性为条件诊断而非总体代理。

## 🔗 开源与复现资源

- 论文所列链接：<https://aslp-lab.github.io/MINT-Bench-Demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何自然语言指令让传统可懂度评价不再够用

指令跟随语音合成要求模型同时读对文字内容，并按自然语言要求实现音色与风格。以往合成语音主要看是否清晰可懂，现在则要在一句话里同时控制年龄、性别、音高、质感、语速、音量、情感、口音、性格与语气，还要处理组合、动态变化与人物场景提示。这种从固定标签到开放描述的转变，使同一条指令可以对应多种合理声音，单一转写正确率或单一总体分无法判定控制是否成功，必须同时考察读对与否与控制是否可听。

成功的系统需要满足三个既相关又不可互相替代的目标。内容一致性是前提，要求合成语音保留目标文字。指令遵循是核心，要求可听地实现指令中的控制目标。感知质量决定能否实际使用，要求在实现控制的同时听感自然且富有表现力。若只看内容正确，会把读对但风格完全走样的样本误判为好系统。若只看总体自然度，又会掩盖控制失败。三者必须分开测量，再按层级综合，后级分数需以前级结果为条件。

已有资源的缺口集中在三处。第一是覆盖不足或组织松散，尤其在音色相关控制、复杂组合情形与副语言或超音段行为方面缺少结构化清单。第二是诊断粒度粗，无法区分失败来自内容错误、指令执行不力还是听感退化。第三是多语言扩展有限，难以比较同一套控制在不同语言下的稳定性。这些缺口使研究者无法判断哪类控制真正困难，也难以指导后续改进，尤其难以定位瓶颈在组合还是超音段。

MINT-Bench 把评测定义为结构化的基准构建问题，而非扁平提示集合。它以 10 个原子声学属性为核心库存，按难度、控制域、控制表述与细粒度模式组织用例，并用可扩展的三阶段流程生成指令文本对，再用分层混合协议逐级评测。跨 10 种语言的实验表明任务远未解决，商业系统整体领跑，但开源系统在中文等本地化条件下已具竞争力，而组合与特殊超音段控制仍是主要瓶颈，强内容保真并不必然带来强可控性。

分类按四个维度确定用例坐标，难度分为容易、困难与特殊，控制域区分音色、风格、组合与超音段，表述方式区分标签式与直接自然语言描述，模式再区分静态、动态、分层、冲突、场景与角色扮演。构建分三步走，先按分类节点确定难度、语言与数量，再生成中间结构化方案以固定目标取值、文本语义、文本长度与实现约束，最后才生成自然语言指令与合成文本，并约束文本不直接泄漏目标线索。评测同样分层，先用识别转写与语言相关门限计算内容系数，再由大音频语言模型按三档判定指令实现程度，最后仅对实现充分的样本追加自然度与表现力奖励，使内容错误难以靠风格分掩盖。

### 多轴分类、三阶段构建与分层评测如何组成完整基准

#### 三个部分如何分工

整体框架包含三个紧密衔接的部分。分层多轴分类规定覆盖哪些控制情形，节点定义难度、控制域、控制表述与细粒度模式。三阶段数据构建把分类节点实例化为自然语言的指令文本对，中间经结构化标签计划约束语义与长度以防目标泄露。分层混合评测对合成语音依次检查内容一致性、指令遵循与感知质量，并附加音色多样性诊断。分类决定空间，构建决定实例，评测决定分数，三者共用同一套节点编号。

下段导读帮助阅读评测流程图，建议先看底部输入，再沿箭头看三列从左到右的递进，特别注意内容系数如何同时缩放后两阶段分数，右侧奖项与多样性如何只在强遵循后计算。

[![原论文 Figure 2：Hierarchical hybrid evaluation protocol of MINT-Bench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-1.png)

*论文图 1：分层混合评测流程，从内容一致性经指令遵循到感知质量与音色多样性的递进关系（原论文 Figure 2）。*

该流程自下而上接收评估锚点、指令文本对与合成语音，自左向右经过三列。左列经语音识别转写计算 WER 或 CER 并做阈值检查，输出内容系数 \(c\)。中列由 Gemini 担任大音频语言模型法官，对音色遵循与风格遵循给出 1 分、2 分或 3 分，并按指令分等于原始分乘以 \(c\) 输出。右列仅对满分样本追加自然度与表现力奖项，并另算说话人相似度得到音色多样性分。

#### 评测规模与语言覆盖

基准覆盖中文、英文、德文、意大利文、葡萄牙文、西班牙文、日文、韩文、法文与俄文共 10 种语言。中文与英文采用大切分，每种语言约 1,000 对指令文本，完整覆盖分类节点。其余语言采用迷你切分，每种语言约 300 对，由完整预算按约 30% 抽样得到，且每个原子叶节点至少保留 4 条以防代表性不足。中英文另备 30% 抽样的迷你子集，用于低成本对照。

从数量上看，大切分共 890 对，迷你切分共 274 对，预算按节点分配而非平均分配。简单组合与风格直接描述占比较大，动态、分层与冲突等困难组合各占数十条，特殊超音段分支共约 100 条左右。这种分布使容易控制与结构化困难控制能在同一框架下比较，也使多语言结果既有广度又有可比的共享分类空间。

### 十原子属性与四轴节点如何组织覆盖与预算

#### 原子库存与四轴组织

十个原子属性是全部控制的基本构件，分为音色相关与风格相关两组。原文完整 Table 1 覆盖年龄、性别、音高、质感、语速、音量、情感、口音、性格与语气，其中年龄 3 类、性别 2 类、音高 5 级、语速 5 级、音量 5 级与情感 7 类有明确分级，质感、口音、性格与语气则由人工标注词汇描述。最终指令可以是短标签，也可以是段落级自然语言，分类节点只规定难度与结构。

| Category Attribute | Description / Levels |
| --- | --- |
| Age | 3 classes (Child, Adult, Elderly) |
| Gender | 2 classes (Male, Female) |
| Texture | Human-annotated (e.g., Magnetic, Smoky, Nasal) |
| Speed | 5-level speaking rate |
| Emotion | 7 standard classes (e.g., Happy, Angry, Fearful) |

上表精简展示年龄、性别、音高、语速与情感等有明确分级或类别数的属性，质感与口音等人工标注项在精简行中略去。阅读时应把类别数理解为构建阶段的内部支架，而非最终指令必须逐字出现的标签。年龄如儿童、性别如男性、音高等都只是语义锚点，表面措辞保持多样。

分类的四个轴需要一起读。难度分为容易、困难与特殊，分别对应单属性或简单静态组合、复杂组合与动态分层冲突及人物场景提示、异常发声与非言语事件。控制域区分音色、风格、组合与超音段，控制表述区分标签、直接描述、简单或复杂组合描述及隐式或显式超音段线索，细粒度模式进一步刻画静态、动态、分层、冲突、场景与角色等结构形式。每个节点是四轴的一个合法坐标。

#### 从节点到自然语言的预算分配

容易与困难层级的预算说明组合复杂度如何递增，原文完整 Table 7 展示前半部分预算与示例。下段先看容易层的四类分布，再理解困难层是同一库存的结构化复用。

| Taxonomy Node | Description & Representative Example | Large | Mini |
| --- | --- | --- | --- |
| Easy / Timbre / Tag | Description: Dictionary-like description of a single timbre tag. | 61 | 20 |
| Easy / Timbre / Direct | Description: Straightforward natural language description of a single timbre tag. | 61 | 20 |
| Easy / Style / Tag | Description: Dictionary-like description of a single style tag. | 132 | 40 |
| Easy / Composite / | Description: Random pairs of timbre and/or style attributes in dictionary-like or straightforward format. | 72 | 22 |

上表保留容易层的音色标签、音色直接描述、风格标签与简单组合四类，大切分分别为 61 条、61 条、132 条与 72 条，迷你切分分别为 20 条、20 条、40 条与 22 条。困难层的复杂静态组合、动态、分层、冲突与人物等行在本精简表中略去，但其思想是同一库存的结构化复用，而非引入全新原子属性。人物与场景提示被视为高阶组合实现，隐式捆绑多个音色与风格线索。

特殊分支单独处理超音段控制，原文完整 Table 8 在此仅展示异常部分。下段注意不流畅与嗓音异常都按持续状态处理，而非单个括号标签。

| Taxonomy Node | Description & Representative Example | Large | Mini |
| --- | --- | --- | --- |
| Special / Abnormal / | Description: Emphasizing awkward speech flow and lack of fluency. | 20 | 6 |
| Special / Abnormal / | Description: Emphasizing abnormal vocalization states, such as breathing, vocal cords, or physical strain. | 24 | 7 |
| Dysphonia | Example: “Speaking as if just finishing a run, breathing unevenly...” |  |  |

上表展示口吃与犹豫为特征的不流畅控制 20 条与 6 条，以及跑后喘息等异常发声状态 24 条与 7 条，分别为大切分与迷你切分预算。隐式非言语要求文本不含显式括号标签而由指令描述事件，显式非言语则要求文本必须含括号标签而指令只控整体风格，二者的标签显隐规则相反，构建时必须严格区分。

### 内容系数、指令等级与感知奖项如何逐级计算

#### 内容一致性与语言相关门限

第一阶段只判断是否读对文字，不判断风格好坏。对适用子集做语音识别转写并计算样本级 WER，对口音子集与特殊子集不做该检查，因为重口音与非流畅、嗓音异常或非言语事件会系统性扰动识别，此时 WER 不能反映内容是否保留。阈值按语言分别计算，先收集该语言下所有系统的总体 WER，去掉最高与最低后取平均，得到去首尾平均阈值 \(τ_ℓ\)。

各语言门限差异很大，原文完整 Table 9 覆盖 10 种语言，本精简表仅展示中英日韩 4 种以呈现两端。下段注意阈值比较符与相等时的归属。

| Language | Trimmed Mean WER Threshold |
| --- | --- |
| Chinese (zh) | 2.35% |
| English (en) | 3.63% |
| Japanese (ja) | 35.83% |
| Korean (ko) | 46.71% |

上表精简展示中文 2.35%、英文 3.63%、日文 35.83% 与韩文 46.71%，完整表还包含西班牙文、意大利文、葡萄牙文、德文、法文与俄文介于其间的门限。判定时保留阈值比较符、单位、对象及相等时的动作，当样本级 WER 小于对应语言阈值 \(τ_ℓ\) 时记为低 WER 样本，否则记为高 WER 样本，相等时归入高 WER 一侧。内容系数 \(c\) 定义为低 WER 样本数除以适用样本总数，后续阶段不丢弃样本而是用 \(c\) 缩放分数。

#### 指令遵循、感知奖项与多样性的数据流

第二阶段由大音频语言模型按容易、困难与特殊三套提示词打分，每样本给出离散分 \(s_i\)，其中 1 分表示差，2 分表示部分实现，3 分表示充分实现。系统级指令分 \(IF\) 为 \(c\) 乘以样本平均，即先对 \(N\) 个样本的 \(s_i\) 求平均再乘以内容系数。变量类型上，\(s_i\) 为有序离散等级，\(c\) 为 0 到 1 之间的比例，\(N\) 为计数的样本量，\(IF\) 取值在 0 到 3 之间。结果去向是既作为独立诊断，也作为第三阶段的基座。

第三阶段仅对 \(s_i = 3\) 的样本评两个二值奖项，自然度与表现力各取 0 或 1，其余样本按定义取 0。系统级感知质量分 \(PE\) 为 \(IF\) 加上 \(c\) 乘以平均奖项和，因此满分样本可从 3 分升至 4 分或 5 分，而失败或部分样本的结构排序不受奖项改变。音色多样性在固定指令下生成多个候选，仅保留强遵循样本，保留数不足 2 时记为 0，否则按平均相似度计算。

下面是一个教学例子，与原文数据无关，仅用于演示计算步骤。假设某语言适用样本 100 个，其中低 WER 样本 80 个，则 \(c\) 为 0.80。假设第二阶段 100 个样本的 \(s_i\) 求和为 240，平均为 2.40，则 \(IF\) 为 0.80 乘以 2.40 等于 1.92。假设仅满分样本的两个奖项求和为 50，平均奖项和为 0.50，则 \(PE\) 为 1.92 加 0.80 乘以 0.50 等于 2.32。该例子说明内容偏差会同时拉低指令分与感知分。

下段导读指向本次收到的标注界面图像，重点看左右分栏与三项打分如何与上述三阶段对应，特别注意盲测匿名与奖项条件性，图像标题与实际内容存在不一致。

[![原论文 Figure 9：The LALM evaluation prompt used for Special (Extra-Vocal) taxonomy nodes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-2.png)

*论文图 2：人工标注界面的实际呈现，包含指令与参考文本及双模型并排试听与打分（原论文 Figure 9）。*

该图像与清单中特殊节点提示词的标题并不一致，实际内容为网页标注系统而非提示词文本，需如实指出这一不一致。图中顶部为指令跟随打分系统与第 20 号样本，左侧给出英文指令与参考文本，中间并排两个匿名模型的播放条，时长分别为 7 秒与 6 秒。下方对每个模型分别评指令遵循、表现力奖项与自然度奖项，模型 1 得 3 分加 1 分奖项合计 4 分，模型 2 得 1 分无奖项合计 1 分，体现只有强遵循才给奖项的层级思想。

### 英文前沿、中文反超与困难组合控制的证据与代价

#### 评测协议与公平性前提

评测覆盖开源与商业两类系统，开源包括 VoiceSculptor、MiMo-Audio-7B-Instruct、Qwen3TTS-12 Hz-1.7B-VD、Ming-omni-tts 系列、Parler-TTS 系列与 MOSS-VoiceGenerator，商业包括 Gemini 2.5-Flash、Gemini 2.5-Pro、GPT-4o-mini-TTS、ElevenLabs-ttv-v3、MiniMax-Speech-2.7 与 Hume-Octave1。每个模型只评其支持的语言，内容一致性中文用 Paraformer-zh，其他语言用 Whisper Large-v3，音色嵌入用 WavLM-Large。总体、音色与风格以指令分与感知质量分对的形式报告，WER 与音色多样性分作为独立诊断。

下表为根据原文逐字引文整理的精简结果，只保留英文与中文大切分的总体感知质量分，原文完整结果表还包含音色、风格、难度细分与 WER、多样性列。表前说明本表为 3 列 5 行的手写精简表，不代表完整原表列数。

| 评测切分 | 系统 | 总体感知质量分 |
| --- | --- | --- |
| 英文大切分 | Gemini 2.5-Flash | 3.66 |
| 英文大切分 | Gemini 2.5-Pro | 3.45 |
| 中文大切分 | Qwen3TTS-12 Hz-1.7B-VD | 3.12 |
| 中文大切分 | Gemini 2.5-Flash | 2.95 |
| 中文大切分 | Gemini 2.5-Pro | 2.93 |

上表精简展示三者在英文与中文总体感知质量分上的对比，英文最高为 Gemini 2.5-Flash 的 3.66 分，其次为 Gemini 2.5-Pro 的 3.45 分，中文最高为 Qwen3TTS-12 Hz-1.7B-VD 的 3.12 分，略高于 Gemini 2.5-Flash 的 2.95 分与 Gemini 2.5-Pro 的 2.93 分。该判断仅限本精简表展示的三者与两行范围内，不扩展为全表最优。相似 WER 并不带来相似指令分与感知分，说明内容一致不足以表征控制能力。

#### 难度敏感性与多语言稳健性

难度敏感结果呈现从容易到结构化与超音段的清晰下滑。最强系统能较可靠处理许多容易情形，一旦进入动态、分层、冲突、场景与角色等困难组合，需要联合解析同一库存中多个相互作用线索，分数明显下降。特殊分支整体最难，但内部不均匀，不流畅控制最难，嗓音异常与隐式或显式超音段控制困难但部分可达。这种分层下滑正是多轴诊断的价值，单一总分会掩盖瓶颈所在。

音色、风格与多样性揭示互补维度。商业组内 Gemini 2.5-Flash 在英文音色与风格上较强，Gemini 2.5-Pro 在两语言的音色多样性上居商业组内较高。开源组内 Qwen3TTS-12 Hz-1.7B-VD 在两语言的音色与风格控制上持续较强，但多样性并不简单跟随主排序，例如 MiMo-Audio-7B-Instruct 总体较弱却有多样性相对较高的情形，说明多样性应理解为固定指令下一对多生成能力的条件诊断，而非总体可控性的替代。

下段导读指向人工一致性标注界面，重点看样本量、语言覆盖与一致性统计如何支撑自动法官的可信度，特别注意通过内容检查的子样本比例。

[![原论文 Figure 10：Screenshot of the custom web-based human annotation platform.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/850f81e16534/figure-3.png)

*论文图 3：网页人工标注平台截图，支持盲测下对指令遵循与表现力和自然度的并排评价（原论文 Figure 10）。*

该界面左侧显示评估者信息、导航与模型选择，当前选择两个待评模型并显示评估进度为 100%。中部为第 20 号样本的英文指令，要求以灵活敏捷的男性声音呈现顽皮反叛与自信英雄气概，节奏明快，参考文本为登山与大海的英文句子。下方对模型 1 与模型 2 分别给出指令遵循等级与奖项勾选，汇总逻辑与前述层级一致，只有强遵循才计奖项。人工研究英文与中文各招募 30 名母语者，其余语言各 10 名，覆盖 4 个代表系统，且一致性分析仅限通过 WER 检查的五分之一子样本。

### 有界空间、非均衡语言与大模型法官带来的复现前提

基准空间是有界的，尚未包含长篇生成、对话交互、丰富篇章上下文与语码切换等更开放的真实指令场景。分类的可扩展性是优势，但扩展后是否保持诊断结构仍需验证。研究者在引用结论时应限定为当前分类与预算下的表现，不宜外推到未覆盖的长文本或交互任务。

多语言设置并不均衡，英文与中文为大切分，其余语言为迷你切分，跨语言比较的可比性受预算与抽样影响。门限本身也是语言相关的去首尾平均，例如中文 2.35% 与韩文 46.71% 相差一个数量级，反映识别能力与语言特性的差异，而非直接的合成质量差异。比较不同语言的绝对分时必须考虑阈值与样本量的前提，不能把高门限语言的低分简单理解为模型更差。

评测依赖大音频语言模型担任法官，虽在 10 种语言上与人类共识的 Spearman 相关分别达到人类间 69.45 至 79.12 与模型对共识 67.12 至 77.35 的接近水平，且英文与中文因标注池更大而标准差更小，但仍可能引入偏差、不稳定与版本依赖，商业接口还带来成本与可复现性顾虑。自动法官略低于人类间上限，更适合作为可扩展代理而非完全替代人类判断，后续需要更广的人类验证、多法官校准与稳定的开源评估器。

复现选型上应区分三件事，代码与工具包是否已公开、权重是否提供下载、系统是否可直接运行。本轮材料说明将公开基准与构建及评测工具包，演示页链接当前可用，但具体仓库覆盖与可运行状态以实际公开内容为准。建议从迷你切分与中英文对照入手，先复现内容系数与分层分数的计算，再扩展到全量与多语言，不要把神经代理分等同于人工听测的平均意见分。

数量上，大切分每语言共 890 对指令文本，迷你切分每语言共 274 对且每原子叶节点至少保留 4 条，英文与中文另备三成抽样的迷你对照以支持低成本复核。这种非均衡设计兼顾覆盖广度与评测成本，但小语种结论更依赖抽样稳定性。跨语言对比总分时需同时说明切分规模与语言相关门限，例如识别门限在不同语言下差异明显，不宜把高门限语言的低分简单理解为模型能力更差，也不宜外推到未覆盖的长文本或交互任务。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率、帧长、码率与通道数，内容一致性中文用 Paraformer-zh，其他语言用 Whisper Large-v3 转写，音色多样性用 WavLM-Large 提取说话人嵌入并计算相似度
- **训练与评测数据**：基准覆盖 10 种语言，中文与英文为约 1000 对指令文本的大切分，其余 8 种语言各约 300 对，另有中英文 30% 抽样的迷你切分，大切分共 890 对，迷你切分共 274 对
- **算力与训练耗时**：原文未披露构建与评测所用硬件型号数量与整批耗时，仅说明构建用 Gemini 2.5 Pro，评测主法官用 Gemini 3.1 Pro Preview
- **核心超参数与配置**：无语音合成模型训练阶段，关键阈值为各语言去首尾后平均的 WER 门限，指令遵循为 1 分、2 分、3 分三档，自然度与表现力为 0 或 1 的二值奖项
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐与显存开销，仅区分商业接口与开源模型的调用范围，未给出单条耗时
- **开源产物与协议状态**：作者说明将公开基准与数据构建及评测工具包，演示页链接经检查当前可用，是否包含完整可运行代码与权重以公开仓库实际内容为准
- **附录与补充材料要点**：所给材料见附录，含十属性全部离散取值、大小切分预算、两阶段提示词模板、三档评测提示词、多语言门限与八个小语种分表及标注界面说明

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以 10 原子声学属性四轴分层分类组织 Easy/Hard/Special 节点并给出三阶段构建与 IF/PE/TDS 完整公式，结构可核对。

- 核心优势：英文大分裂 Flash 以 2.44/3.66 领先、中文大分裂 Qwen 以 2.16/3.12 反超并列呈现胜出项与跨语言例外，未宣称单系统全面最优。

- 核心优势：十语言人类一致性 69.45 至 79.12 与模型共识 67.12 至 77.35 接近人类上限并附标准差，支撑自动判分可扩展性。

- 主要短板：语言阈值取参评集合去极值均值随集合漂移跨版本可比受限，且口音特殊子集排除内容系数分母口径不一。

- 主要短板：人类验证仅限通过内容检查五分之一样本且仅验证指令跟随，未验证自然度表现力奖励与人类偏好一致性。

- 主要短板：声称随基准发布构建与评测工具包及数据集但摘录未给出代码与数据集链接，仅演示页可达无法核验开放度。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
