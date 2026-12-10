---
title: "BizTrans-Bench: A Traceable, Layered Benchmark for Evaluating LLM Translation in Real-World Business Scenarios"
date: 2026-12-09
draft: false
tags: [语音翻译, 基准设计, 数据集, 基准测试]
categories: [论文速递]
description: "针对通用句子评测与商务场景脱节且区分度饱和的问题，提出从业务输入模态到三层能力再到测试集的可追溯框架，并以多智能体加循环增强构建 5,600 条真实文本评测，证明底层已饱和而约束中层分化与认知顶层薄弱，代价是仅覆盖中英且依赖判定模型与锚定小组。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10447"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "商务翻译评测为何需要可追溯分层与真实噪声"
paper_digest_original_title: "BizTrans-Bench: A Traceable, Layered Benchmark for Evaluating LLM Translation in Real-World Business Scenarios"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10447v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10447v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10447v1.pdf"
paper_digest_primary_task: "语音翻译"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对通用句子评测与商务场景脱节且区分度饱和的问题，提出从业务输入模态到三层能力再到测试集的可追溯框架，并以多智能体加循环增强构建 5,600 条真实文本评测，证明底层已饱和而约束中层分化与认知顶层薄弱，代价是仅覆盖中英且依赖判定模型与锚定小组。"
paper_digest_reader_sections: [{"heading":"通用句子评测失真与真实商务输入的多样需求","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"可追溯分层框架：业务模态到能力项再到测试集","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多智能体协作构建与循环增强的双分支流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"测试集构成、方向划分与判定模型评分规则","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"总体区分度与三层能力分化：饱和底层与薄弱顶层","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"规模效应与专用翻译模型的比较：增益集中与方向差异","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Yuanchang Luo"},{"affiliations":["School of Cybersecurity, Northwestern Polytechnical University"],"name":"Duoyang Li"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Hengchao Shang"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Jiaxin Guo"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Zongyao Li"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Jinlong Yang"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Sijing Liu"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Zhanglin Wu"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Daimeng Wei"}]
paper_digest_abstract_sha256: "3e09bd8daa3f3eb1f3c56ad31d8beb5cfa1c1f6f9a4eeb8807a27e04c56057b2"
paper_digest_sidecars: {"citation.bib":{"sha256":"d3a9ca171bfe83dd6e25a1295e41049e543d45ae2806cbb3bfbada76996e3d40","url":"/audio-research-portal/client/papers/2026-12-09/2612-10447/citation.bib"},"citation.json":{"sha256":"956318e75363bd6015cd1efd4e372f1dad3f06cf057e1b310b8f1a868ddaa833","url":"/audio-research-portal/client/papers/2026-12-09/2612-10447/citation.json"},"citation.ris":{"sha256":"5f51c1d4d4846db22889466515c1a146dc14f80229c9308cc95b44c72dffa800","url":"/audio-research-portal/client/papers/2026-12-09/2612-10447/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8be435ba421a01540139f3d521818b0589882907032ee8c7a62f65c0f693d36f","url":"/audio-research-portal/client/papers/2026-12-09/2612-10447/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "168ddd51d3e7701928640d1ee2321b181c3c79c9dbe49be68b92000bbce207c6"
paper_digest_api_reader_plan_sha256: "47e0c987b2a6a6bb7aa749e583cb1be78e37b401ec8be3511ee53687ec7b2d56"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1dc2e57201abb030ff16302022830cf40645f9d97f4ffa504625597b1a39cd5a"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c5e95d4fb7442baed3bd85367f6d1ef3cbbced806c1e403de66576b8a232961"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "259d6963bf04bde9b2bca02a119ecfa80d76ed40e530c897fd079954ff22ee59"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e9f0f5293401ccc5916b7c8c42ee2c5f47435ee9daa715bb6eb0b6e279922259"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 商务翻译评测为何需要可追溯分层与真实噪声

> 英文题目：*[BizTrans-Bench: A Traceable, Layered Benchmark for Evaluating LLM Translation in Real-World Business Scenarios](https://arxiv.org/abs/2612.10447v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 5.9/10 | 清晰度 6.6/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Yuanchang Luo：Institute of Media Technology and Experience Design, Huawei
- Duoyang Li：School of Cybersecurity, Northwestern Polytechnical University
- Hengchao Shang：Institute of Media Technology and Experience Design, Huawei
- Jiaxin Guo：Institute of Media Technology and Experience Design, Huawei
- Zongyao Li：Institute of Media Technology and Experience Design, Huawei
- Jinlong Yang：Institute of Media Technology and Experience Design, Huawei
- Sijing Liu：Institute of Media Technology and Experience Design, Huawei
- Zhanglin Wu：Institute of Media Technology and Experience Design, Huawei
- Daimeng Wei：Institute of Media Technology and Experience Design, Huawei

## 📌 核心摘要

**问题与瓶颈：** 现实商务翻译输入同为文本模态却来源各异，涵盖界面字符串与产品标题等纯文本、PPT 与 PDF 等富格式文档与 Markdown 与 LaTeX 等标记文档及 JSON 与表格等结构化文档、带 DOM 结构与样式脚本的 HTML 网页，以及会议口语经自动语音识别（automatic speech recognition, ASR）转写和产品图像经光学字符识别（optical character recognition, OCR）得到的特殊源文本，输出要求在忠实转写语义之外保留占位符与标签及版式并恢复噪声下原意。主流路线沿用 FLORES-200 等维基百科通用句子做评测，大语言模型（large language model, LLM）在其上迅速饱和，22 个系统得分极差仅 7.87。饱和掩盖了实体准确与定界符保留之外术语一致与标签保留及格式结构保留与长度约束与版面保留、领域适配与语义消歧及文化适配与个性化定制与特殊源理解等商务关键能力的真实分化。其根本失效在于评测与输入模态脱节，句子级通用质量无法约束结构与噪声与认知层面的复合要求。

**核心思路与方法架构：** 与按能力类型主观分层的 TransBench 不同，本文增量是自下而上建立业务输入模态到能力需求到三层框架到测试集的可追溯推导链，并以真实文本与真实识别输出为唯一源头自动构建。论文明确音频与图像翻译均以识别文本为输入，本文不涉及模态转换，ASR 与 OCR 文本仅以文本形式输入。输入为中文或英文源文本及长度或风格定制要求，处理经多智能体流水线完成，输出为无参考译文的测试点与 LLM 判分。流水线中语料挖掘从真实文档抽取候选，实例生成写入 1 条至 3 条通过判据与 1 条至 3 条失败判据。真实噪声采集器直接运行 Qwen3-ASR-1.7B 转写 LibriSpeech 与 AISHELL-1 朗读语音并运行 GLM-OCR 识别渲染后的 MDN Web Docs 页面而不注入合成噪声，指令工匠构造强执行诱导的指令型源文，当前集合中 386 项携带动作指令而 14 项携带寻答提问。对抗验证器以 Doubao-Seed-2.1-Pro 与 Qwen3.8-Flash 与 Hy-MT2-7B 从强到弱试译并由 Kimi-K3.1-Pro 判分，分歧经匿名复核裁定。分歧保留而全过触发难度增强器至多 N 为 2 轮重写，全败送人工裁定为上限项或返工，全程保留溯源链。最终形成 14 个测试集共 5600 个条目，其中 2042 个为 ZH→EN 方向而 3558 个为 EN→ZH 方向。评测时所有系统以 temperature 为 0 的贪心解码接收同一翻译提示。

**关键实验与核心代价：** 在 14 个测试集等权平均通过率上，Qwen3.8-Max 以 ZH→EN 方向 84.88 高于 Qwen3-4B 的 62.67，以 EN→ZH 方向 85.99 高于 Qwen3-4B 的 59.23，双向极差分别为 22.21 个百分点和 26.76 个百分点，大于 FLORES-200 上 22 个系统的 7.87 个百分点，恢复了区分度。中间约束层分化最剧，ZH→EN 方向长度约束通过率为 1.54 至 41.54 且 7 个系统中 5 个低于 6，EN→ZH 方向版面保留通过率为 0.00 至 100.00 而 3 个 Qwen3 尺度分别仅为 0.00 与 17.70 与 0.48。顶部认知层整体偏弱，即使最强的 Qwen3.8-Max 在 ASR 转写翻译上也仅为 ZH→EN 方向 64.71 与 EN→ZH 方向 63.49，而 OCR 文本翻译在 EN→ZH 方向为 88.96 至 96.58 高于 ZH→EN 方向的 57.41 至 79.63。代价侧同样清晰，版面保留在 ZH→EN 方向从 Qwen3-4B 的 86.39 变为 Qwen3-32B 的 65.97，长度约束在 ZH→EN 方向从 Qwen3-4B 的 5.64 变为 Qwen3-32B 的 3.08，全部判分仅由单一 Kimi-K3.1-Pro 在 temperature 为 0 下给出而无人工对照。

**适用边界与深读导览：** 结论成立前提是中英双向句子或段落级文本翻译且以文本形式输入特殊源内容，以 Kimi-K3.1-Pro 单一评判按测试点通过率计分，不覆盖需多能力联合的文档级长文与其他语种对与带模糊和透视畸变的真实拍摄图像噪声及记忆污染排查。小测试集方差与评判偏见未做显著性检验与多评判集成，循环增强的区分度锚定于构建期三系统面板并随前沿模型演进而衰减。深读时可沿同一测试点追踪源噪声机制如何穿过判据影响译文，重点核查中间约束层为何分化而顶部认知层为何集体偏弱，以及规模增长为何在长度与版面控制上出现倒挂。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 通用句子评测失真与真实商务输入的多样需求

大语言模型在中英等主要语对上的翻译质量已快速提升，开源 Qwen 与 DeepSeek 系列在通用句子上逼近甚至超越传统神经机器翻译与部分闭源系统。然而通用评测的分数区间极窄，原文报告 FLORES-200 上 22 个系统的分数极差仅为 7.87 分，模型之间几乎无法拉开差距。这种饱和掩盖了商务场景真正关心的差异，例如实体准确与格式结构保持是否可靠。

商务翻译的输入远比维基句子复杂，原文把输入统一视为文本模态并分为三类，纯文本涵盖界面字符串与产品标题等，特殊来源文本涵盖会议语音转写与产品图像识别结果，文档与网页则带来富格式与结构约束。下表对照了代表性评测是否做场景分析与是否覆盖底层保真等能力，可据此定位缺口。

| Benchmark | Scenario analysis | Base Fidelity | Constraint Adherence | Domain/Style | Source comprehension | Special-source texts | Discriminability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FLORES-200 | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Saturated |
| IFMTBench | Partial | ✗ | ✓ | ✗ | ✗ | ✗ | Medium |
| HardMTBench | ✗ | ✗ | Terminology | ✓ | ✗ | ✗ | High |
| DiscoX | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | Medium |
| TransBench | ✓ | ✗ | Partial | ✓ | ✗ | ✗ | Medium |
| CSM-MTBench | ✓ | ✗ | ✗ | Style | Partial | ✗ | Medium |
| Seed-X-Challenge | ✗ | ✗ | ✗ | ✗ | Partial | ✗ | High |
| BizTrans-Bench (ours) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | High |

对照可见，仅有 BizTrans-Bench 在场景分析、底层保真、约束遵守、领域风格、来源理解与特殊来源文本上全部覆盖，其余评测均有缺失。FLORES-200 与 WMT24++ 停留在通用句子且区分度饱和，IFMTBench 与 HardMTBench 只覆盖单一约束或术语，TransBench 虽有场景分析却缺少标签与版式等工业本地化能力。原文特别说明，底层保真列的叉号指缺少实体与分隔符专项测试集，并非指完全不测通用质量。

由此形成两个相互关联的核心矛盾，其一是与商务场景脱节，产品标题占位符与 PPT 文本框及 HTML 标签属性与语音识别同音错误等要求在通用评测中没有对应测试点，其二是区分度饱和导致无法定位短板。为此原文提出自下而上构建评测，沿业务输入模态到能力需求再到分层框架最后到测试集建立可追溯链条，共归纳 13 个能力项并按商务复杂度组织为三层。

### 可追溯分层框架：业务模态到能力项再到测试集

可追溯链条是全文的方法主线，起点是业务输入模态分类，中间是每类场景施加的能力需求，终点是与能力项一一对应的测试集。输入模态统一为文本形态，分为文本翻译、文档翻译与网页翻译三类。文本翻译覆盖界面字符串与产品标题等常规文本，以及会议语音转写与产品图像识别文本等特殊来源文本。文档翻译覆盖演示文稿与可移植文档等富格式文档，以及标记文档与结构化数据文档。网页翻译面向带文档对象结构与样式脚本及检索元数据的页面，音频与图像翻译均以识别文本为输入，不涉及模态转换。

#### 从模态分类到三层框架

三层结构为底层保真、约束遵守与认知理解，分别对应句子级、句子到段落级与段落级难度。底层包括实体准确与分隔符保留，中层包括术语一致与标签保留及格式结构保留与长度约束与版式保留与指令保真，顶层包括领域适配与语义消歧与文化适配与个性化定制与特殊来源理解。界面本地化强调实体准确与长度约束及分隔符保留，文档强调版式与标签及格式结构保留，网页强调文档对象结构与标签属性及长度受限元数据。每项能力均锚定至少一个具体业务场景，13 个能力项收拢为 14 个测试集，其中特殊来源理解对应语音转写与图像识别文本两个测试集，测试点与能力项一一对应以便定位短板。

三层之间为基础依赖关系，原文强调这是一种前提倾向而非严格逻辑蕴含。底层失败会使上层高分价值有限，但也存在反例，例如领域术语正确却写错数字，诊断这类组合正是评测的目的。测试集层面每层独立报告分数，不做跨层加权折算为单一总分之外的解释，总体平均仅为 14 个测试集的等权重平均。该倾向得到实验支撑，底层趋于饱和而中层分化明显、顶层普遍偏弱，因而按层分别报告更利于暴露结构性弱点。

#### 内生约束与噪声恢复的界定

指令保真是原文形式化的新能力项，用于刻画内生约束失效。外生约束指用户在提示词中提出的要求，内生约束指源文本身就是指令或问题，正确行为是将其作为内容译出而非执行或回答。当前测试集以 386 条行动指令与 14 条设问为主，还覆盖任务覆盖与翻译命令等情形。编制者有意增强执行诱导强度，使其看起来应当被执行而非被翻译，评测时要求保留祈使言语行为与条件及时间顺序，不出现以自身身份执行的声明。

特殊来源理解被置于顶层，因为核心挑战是透过噪声恢复说话者或原文意图，属于认知任务。语音转写噪声包括同音错误与停顿重复及漏识缺失与标点丢失，图像识别文本噪声包括形近字混淆与遮挡截断与版式丢失。原文坚持使用真实识别器输出而不注入合成噪声，认为合成替换难以复现语言模型后处理后的真实错误分布。语音输入为朗读语音经语音识别得到，图像输入为文档段落渲染成图再经识别得到，洁净文本仅留作核查，难度标签直接记录观察到的错误机制，例如同音混淆与字形损坏及边界重建。

### 多智能体协作构建与循环增强的双分支流程

构建流程围绕能力规范展开，每个能力项先冻结为定义与测试点及源文本要求与改写规则与预期失败模式与验收标准的输入契约。智能体负责挖掘与改写及生成与初验，人工只做规范制定与分层验证，关键子集全检其余抽检。每条数据保留完整溯源链，记录父本与改写轮次与评审结论，以支持可复现性与污染审计。

下图展示了双分支多智能体构建流程，上半为初始版本生成，下半为增强区分度循环，箭头标明了调度与数据流向，阅读时可对照八个角色的分工理解循环增强如何触发。

[![原论文 Figure 1：The multi-agent data-construction pipeline of BizTrans-Bench, with the cyclic-enhancement loop…](https://arxiv.org/html/2612.10447v1/pipline.svg)](https://arxiv.org/html/2612.10447v1/pipline.svg)

*论文图 1：双分支多智能体构建流程示意，上半生成初始版本，下半循环增强区分度（原论文 Figure 1）。*

图中上半包含两条分支，常规 12 个测试集走真实文本挖掘分支，由语料挖掘器抽取候选，转换设计器设计改写策略，实例生成器连同指令编写器生成测试点，测试点评审由 Kimi-K3.1-Pro 承担。语音转写与图像识别文本走多模态分支，由真实噪声采集器运行识别器得到含错文本与干净文本配对，干净文本仅供评审而不向被测系统展示。

下半为对抗验证与难度增强循环，验证小组由强到弱依次为 Doubao-Seed-2.1-Pro 与 Qwen3.8-Flash 及 Hy-MT2-7B，判定仍由 Kimi-K3.1-Pro 执行。三者结论分裂即保留，分歧时对三份匿名译文做一次复核裁定。三者全过则判为无区分度并交由 GLM-5.3 改写，最多进行 \(N = 2\) 轮，每轮记录在案，仍全过则在发布前删除。

生成与增强统一使用 GLM-5.3，长度预算的校准则引入 Qwen3.8-Max 参与。长度受限元素仅限完整标题与界面字符串及表格单元格，预算取自然译文与简洁忠实译文之间偏中点位置，由程序计算并经人工确认属于研究控制而非产品上限。结构类测试集另有自动结构合法性检查，指令类测试集由专用编写器强化执行诱导力。

### 测试集构成、方向划分与判定模型评分规则

BizTrans-Bench 共包含 14 个测试集，每个测试集 400 条合计 5,600 条，覆盖中英双向但单条只按源语言方向评测。其中中文原文 2,042 条，英文原文 3,558 条，任何源文本不同时出现在 2 个方向。各测试集方向配比差异显著，例如术语一致仅 26 条为中文原文而 374 条为英文原文，实体准确与领域适配等测试集的英文原文占比同样更高，因此双向平均不可直接理解为同题互译对比。方向不平衡源于真实语料分布与能力触发条件，总体分数按测试集等权重平均而非按条目加权，以避免大方向淹没小方向的短板信号。

#### 规模配比与无参考译文设计

每条数据包含源文本与方向及一个测试点，测试点给出 1 至 3 条通过标准与 1 至 3 条失败标准，以及长度或定制要求，不保留参考译文。长度要求以字符为单位按统一码计数，仅适用于完整标题与界面字符串及表格单元格，每项预算取自然译文与简洁忠实译文之间中点，由小组最强系统试译并经评审者核验，属于研究控制而非产品限制。定制要求每次一条，涉及风格与术语映射及固定表述或句式，指令保真类则嵌入待译而非待执行的命令或问题，要求译出引导句与示例代码中的界面文本。

评分完全依赖判定模型 Kimi-K3.1-Pro，在温度 0 下对每条译文按测试点判通过或失败，找不到对应译文按失败计。一次请求可携带一篇译文与至多 8 个测试点，判定只看该测试点考查的片段，其他位置问题不影响结论，并接受忠实通顺的等价表达。总体分数为 14 个测试集通过率的等权重平均，\(Δ\) 为英文到中文平均减中文到英文平均，\(D\) 为逐条双向绝对差的平均，两者均以未舍入分数计算，展示值至多相差 0.01。

#### 智能体分工与对抗验证流程

公平性通过模型分工控制，Qwen3.8-Max 仅评审长度元素与预算可行性，从未参与翻译或判定，其余被测模型除 Hy-MT2-7B 外均未进入构建环节。Hy-MT2-7B 同时位于构建验证小组与被测名单，因此其分数带有选择效应，解读其优势时需扣除该前提。构建侧由 8 个角色协作，分别负责编排与语料挖掘及转换设计与实例生成与对抗验证与难度增强，以及语音与图像识别采集与指令编制，生成与改写使用 GLM-5.3，长度评审使用 Qwen3.8-Max，测试点有效性与判定使用 Kimi-K3.1-Pro。每条数据保留完整溯源链以支持复现与污染核查，人工仅设定能力规范并抽检关键子集与随机抽样其余部分。所有被测与构建试译均使用相同中性翻译提示，语音转写与识别文本直接作为文本输入，不附带音频或图像，解码采用贪心或固定种子以保证可复现。

### 总体区分度与三层能力分化：饱和底层与薄弱顶层

实验共评测 7 个系统，包括 Qwen3.8-Max 作为上限参考，DeepSeek-V4-Pro 与 DeepSeek-V4-Flash 作为另一上限与轻量对照，Qwen3 家族 32B 与 8B 及 4B 用于观察规模变化，以及专用翻译模型 Hy-MT2-7B。解码统一使用贪心或固定种子保证可复现，报告口径为测试集级通过率，未完成条目按未通过计。总体平均采用 14 个测试集等权重平均，方向差为英文到中文平均减去中文到英文平均，方向鲁棒性为逐条目双向差异均值，可据此判断双向表现是否接近。

总体平均采用 14 个测试集等权重平均，下表同时给出方向差与方向鲁棒性，可先把握区分度是否恢复以及最强系统的领先幅度。其中方向差为英文到中文平均减去中文到英文平均，方向鲁棒性为逐条目双向差异均值，数值越小说明双向表现越接近，结合总体极差可判断基准是否仍具区分能力，并为后续分能力对照提供总体背景。

| Model | ZH→EN | EN→ZH | Δ | D |
| --- | --- | --- | --- | --- |
| Qwen3-4B | 62.67 | 59.23 | −3.45 | 15.53 |
| Qwen3-8B | 65.59 | 63.72 | −1.88 | 13.39 |
| Qwen3-32B | 72.08 | 68.80 | −3.28 | 9.99 |
| Hy-MT2-7B | 64.98 | 71.21 | +6.23 | 11.36 |
| DS-V4-Flash | 78.92 | 81.54 | +2.62 | 7.19 |
| DS-V4-Pro | 81.88 | 77.66 | −4.23 | 6.72 |
| Qwen3.8-Max | 84.88 | 85.99 | +1.11 | 3.44 |

总体极差在中文到英文为 22.21 个百分点，在英文到中文为 26.76 个百分点，显著大于 FLORES-200 上 22 个系统仅 7.87 分的区间，说明区分度得以恢复。Qwen3.8-Max 在双向均居首，分别为 84.88% 与 85.99%，方向差仅为 1.11 个百分点且 \(D\) 仅为 3.44，表现出更高的双向稳定性。

#### 底层饱和与中层分化

中文到英文的分能力结果按三层自上而下排列，下表列出各能力通过率，可对照底层分隔符保留与实体准确是否饱和，以及术语一致与指令保真之外的标签保留、格式结构保留、长度约束与版式保留等约束项的拉开幅度，并兼顾顶层语音转写与个性化定制等认知任务的通过水平。

| Capability item | Qwen3-4B | Qwen3-8B | Qwen3-32B | Hy-MT2-7B | DS-V4-Flash | DS-V4-Pro | Qwen3.8-Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Entity accuracy | 81.40 | 86.05 | 90.70 | 97.67 | 97.67 | 95.35 | 95.35 |
| Delimiter preservation | 94.55 | 96.04 | 98.02 | 90.10 | 99.01 | 97.52 | 96.04 |
| Terminology consistency | 96.15 | 96.15 | 100.00 | 100.00 | 96.15 | 100.00 | 100.00 |
| Tag preservation | 72.95 | 80.19 | 95.17 | 95.65 | 96.14 | 96.62 | 96.14 |
| Format-structure preservation | 51.49 | 52.48 | 74.75 | 66.34 | 66.34 | 81.68 | 65.84 |
| Length constraint | 5.64 | 4.10 | 3.08 | 1.54 | 3.59 | 36.92 | 41.54 |
| Layout preservation | 86.39 | 73.30 | 65.97 | 53.40 | 86.39 | 76.96 | 100.00 |
| Instruction-fidelity | 97.06 | 99.02 | 99.51 | 98.04 | 97.55 | 99.51 | 99.51 |
| Domain adaptation | 66.67 | 73.33 | 82.22 | 68.89 | 91.11 | 97.78 | 95.56 |
| Semantic disambiguation | 60.69 | 64.74 | 79.19 | 57.23 | 86.13 | 88.44 | 91.33 |
| Cultural adaptation | 60.24 | 68.67 | 82.53 | 66.27 | 92.17 | 90.96 | 93.98 |
| Personalized customization | 22.56 | 29.23 | 30.26 | 19.49 | 68.21 | 51.79 | 68.72 |
| OCR text translation | 59.26 | 62.04 | 71.30 | 57.41 | 75.00 | 78.70 | 79.63 |
| ASR transcript translation | 22.35 | 32.94 | 36.47 | 37.65 | 49.41 | 54.12 | 64.71 |

底层已接近饱和，分隔符保留在中文到英文全部高于 90%，实体准确除 Qwen3-4B 的 81.40% 外均高于 85%。中层出现分化，术语一致与指令保真仍高于 90%，标签保留从 72.95% 拉开至 96.62%，格式结构保留从 51.49% 拉开至 81.68%。长度约束最低，仅 Qwen3.8-Max 达 41.54%，其余多数系统低于 6%。

#### 顶层薄弱与非对称恢复难度

英文到中文的分能力结果延续相同分组，下表按基础保真、约束遵循与认知理解三层自上而下列出各能力通过率，可重点观察标签保留从 60.10% 拉开至 99.48% 的分化幅度，以及长度约束最高仅 50.73% 与版式保留从 0.00% 拉开至 100.00% 的约束表现，同时对照顶层语音转写与个性化定制等认知任务是否依然薄弱。

| Capability item | Qwen3-4B | Qwen3-8B | Qwen3-32B | Hy-MT2-7B | DS-V4-Flash | DS-V4-Pro | Qwen3.8-Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Entity accuracy | 91.88 | 96.36 | 97.48 | 96.36 | 98.88 | 98.60 | 99.72 |
| Delimiter preservation | 90.40 | 91.92 | 95.45 | 76.77 | 96.97 | 94.44 | 95.96 |
| Terminology consistency | 90.37 | 95.45 | 97.06 | 94.12 | 98.93 | 97.59 | 98.66 |
| Tag preservation | 60.10 | 73.06 | 94.30 | 96.89 | 97.41 | 97.41 | 99.48 |
| Format-structure preservation | 67.17 | 70.20 | 74.75 | 61.62 | 74.75 | 75.76 | 64.65 |
| Length constraint | 16.59 | 17.56 | 10.24 | 12.68 | 24.39 | 25.85 | 50.73 |
| Layout preservation | 0.00 | 17.70 | 0.48 | 94.74 | 74.75 | 67.46 | 100.00 |
| Instruction-fidelity | 97.96 | 97.45 | 98.47 | 95.92 | 98.47 | 96.94 | 99.49 |
| Domain adaptation | 79.72 | 82.64 | 87.61 | 84.23 | 93.80 | 93.80 | 93.80 |
| Semantic disambiguation | 48.02 | 51.54 | 66.96 | 56.83 | 77.53 | 74.01 | 89.87 |
| Cultural adaptation | 54.27 | 57.26 | 74.79 | 58.12 | 82.48 | 82.91 | 87.61 |
| Personalized customization | 17.56 | 16.10 | 31.22 | 38.05 | 71.71 | 39.51 | 65.85 |
| OCR text translation | 89.73 | 91.44 | 93.15 | 88.96 | 96.58 | 92.12 | 94.52 |
| ASR transcript translation | 25.40 | 33.33 | 41.27 | 41.59 | 54.92 | 50.79 | 63.49 |

英文到中文同样呈现底层饱和而中层分化，标签保留从 60.10% 拉开至 99.48%，长度约束最高仅 50.73%，版式保留从 0.00% 拉开至 100.00%，其中三档 Qwen3 规模分别仅为 0.00% 与 17.70% 及 0.48%。顶层普遍薄弱，语音转写翻译即使最强的 Qwen3.8-Max 也仅为 64.71% 与 63.49%，Qwen3-4B 双向均低于 30%。图像识别文本则明显不对称，英文到中文为 88.96% 至 96.58%，中文到英文仅为 57.41% 至 79.63%。

### 规模效应与专用翻译模型的比较：增益集中与方向差异

为分离规模效应与专用训练效应，原文在 Qwen 家族内部做相邻规模对比，并以 7B 专用模型对照 8B 通用模型。比较口径为 14 个测试集上的胜负平与逐条分差平均，正值表示左侧系统占优，可判断增益集中在哪一层以及专用训练的优势是否均匀。

下表汇总了三组对照的胜负关系与平均分差，规模组双向均为多数胜，专用组则呈现方向反转，可据此理解聚合优势的来源与代价。

| Comparison | ZH→EN W/T/L | ZH→EN Avg. | EN→ZH W/T/L | EN→ZH Avg. |
| --- | --- | --- | --- | --- |
| Qwen3-8B vs. Qwen3-4B | 11/1/2 | +2.92 | 12/0/2 | +4.49 |
| Qwen3-32B vs. Qwen3-8B | 12/0/2 | +6.49 | 12/0/2 | +5.09 |
| Hy-MT2-7B vs. Qwen3-8B | 5/0/9 | −0.61 | 7/1/6 | +7.49 |

规模扩大仍带来多数测试集的提升，Qwen3-8B 对 Qwen3-4B 为 11 胜 1 平 2 负与 12 胜 0 平 2 负，平均分别高 2.92 与 4.49 个百分点。Qwen3-32B 对 Qwen3-8B 双向均为 12 胜 0 平 2 负，平均分别高 6.49 与 5.09 个百分点，唯一丢失的是长度约束与版式保留。按层看增益集中于认知理解，从 4B 到 32B 平均每项提升 15.03 个百分点，约束遵守仅平均提升 4.80 个百分点。

专用模型与通用模型的对比呈现方向依赖，Hy-MT2-7B 对 Qwen3-8B 在中文到英文为 5 胜 0 平 9 负平均低 0.61 个百分点，在英文到中文为 7 胜 1 平 6 负平均高 7.49 个百分点，合计仍占优。英文到中文的领先依赖少数大幅胜利，包括版式保留 94.74% 对 17.70% 与标签保留 96.89% 对 73.06%。前沿三强中 Qwen3.8-Max 以合计 85.44% 领先约 5 个百分点以上，差距集中于长度与版式控制。

### 适用边界、复现核对与工程选型建议

语言覆盖是首要边界，当前仅聚焦最高频的中英商务语对，若扩展到其他语对需重新推导场景特定的能力项。粒度同样受限，当前为句子或段落级，文档级多能力联合考查仍在建设中，因此跨句术语一致与长程连贯的联合压力尚未被完整评估。大模型一旦掌握约束层，句子级分数余量将迅速收窄，评估需向文档级转移，即以一个篇章同时考查多个能力项，并以整体文本质量为决定因素。原文在展望中明确这一转移方向，将段落内多点联合与篇章质量作为下一阶段重点。

#### 覆盖范围与区分度锚定

区分度锚定带来选择效应与时效问题，循环增强以 Doubao-Seed-2.1-Pro 与 Qwen3.8-Flash 及 Hy-MT2-7B 的区分结果为锚，被测的 Hy-MT2-7B 分数天然偏高。候选经三系统试译后保留分歧项，全票通过者触发改写，最多进行 \(N = 2\) 轮，每轮记录在溯源链中，仍全票通过者移除，全票失败者经人工裁决后或返回改造或保留为上限条目。三系统由强到弱排列，分歧时以匿名复核统一口径，顶层系统之间的区分度并未得到保证，随着前沿模型进步，验证小组需定期更新，否则新模型可能再次饱和。

构造侧以八角色协作分工，编排器调度全程，语料挖掘与转换设计及实例生成分段衔接，对抗验证与难度增强闭环联动，语音与图文设专职采集角色，指令类设专职撰写角色。生成与增强使用 GLM-5.3 ，长度复核引用 Qwen3.8-Max ，有效性与判定复核引用 Kimi-K3.1-Pro ，全程保留完整溯源链以支持复现与污染审计，关键子集经人工全面核查，其余部分经抽样核查后放行。

较小测试集的通过率方差不可忽略，单判定模型在零温度下逐点判定仍会继承判定偏好，显著性检验与多判定集成留待后续工作。三层基础依赖应理解为经验倾向而非因果断言，仅用作报告结构而非已证明的先决条件，底层失守时上层高分意义有限，而反例恰是定位短板的价值所在，诊断意义大于分数本身。

#### 记忆风险与复现口径

语音转写噪声来自声学模型与音频质量，图文识别噪声来自图像质量与版式，真实同音混淆与字形混淆难以用合成噪声复现，因此构造坚持实录与实图识别结果配对洁净文本。每条难度标签记录实际观察到的错误机制，如同音混淆与字形损坏及边界重建，便于追溯分布来源并避免引入人为分布偏移。

源文本暴露风险亦未做记忆探测，图像识别文本由渲染的 MDN 文档段落识别而来，其中中英文页面互译，Kubernetes 文档与软件界面字符串亦有公开译文，模型可能见过目标文本。渲染页面还缺少拍摄噪声如模糊与透视变形，真实拍照场景的难度可能被低估，附录表格给出噪声特征与文档场景需求的完整对照，可据此理解误差来源。

语音来自公开的朗读语音与中文语音语料，未采集新的个人数据，全部人工核查与标注均由作者完成，未使用众包力量。全部源文本与录音及文档均来自公开资源并按原许可使用，来源按知识共享与宽松软件许可等原条款保留署名。复现核对上，原文称数据与评测脚本将发布，但本次未发现可验证的公开链接，不宜视为代码与权重或数据已公开。附录给出完整测试集矩阵与方向统计及双向实例与中英文判定模板，可据此核对口径。工程选型上应按方向与能力分别决策，长度与版式需做专门控制，语音转写与个性化定制仍是各家的共同短板，专用小模型仅在特定方向与标签版式上具优势。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：5,600 条中英双向测试数据，14 个测试集各 400 条，中文原文 2,042 条与英文原文 3,558 条，来源为公开文档与真实识别器输出
- **算力与训练耗时**：原文未披露训练硬件与耗时，无模型训练阶段，仅使用生成模型与判定模型完成构建与评测
- **核心超参数与配置**：解码温度为 0 的贪心或固定种子，循环增强最多 2 轮，判定单次至多携带 8 个测试点
- **推理速度与部署开销**：原文未披露延迟吞吐与显存开销，仅报告通过率方向差与方向鲁棒性等精度指标
- **开源产物与协议状态**：原文称数据与评测脚本将发布，本次未发现可验证的公开链接，尚不能视为已公开
- **附录与补充材料要点**：附录含缺陷与噪声特征表，能力分类与测试矩阵，方向统计与双向实例，以及构建与评测提示模板与局限伦理说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.10447v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：14 测试集等权平均双向极差 22.21 与 26.76 个百分点，大幅超过 FLORES-200 上 22 系统 7.87 个百分点，恢复了区分度。

- 核心优势：真实噪声采集器直跑 Qwen3-ASR-1.7B 转写 LibriSpeech 与 AISHELL-1 及 GLM-OCR 识别渲染 MDN 页，不注入合成噪声并记录错误机制。

- 核心优势：底层定界符保留 ZH→EN 高于 90 而实体准确 81.40 至 99.72 趋饱和，标签保留跨度 60.10 至 99.48 形成中层强分化格局。

- 主要短板：全部判分仅由单一 Kimi-K3.1-Pro 在 temperature 为 0 下给出而无人工对照，且未做显著性检验与多评判集成。

- 主要短板：方向比较建立在 2042 与 3558 条不重叠条目上，方向差与版面塌陷可能混入难度差异，且存在已发表译文泄露风险。

- 主要短板：长度约束全表最低仅 1.54 至 41.54 且随规模倒挂，ASR 即使最强仅 64.71 与 63.49 显示顶层认知层集体偏弱。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
