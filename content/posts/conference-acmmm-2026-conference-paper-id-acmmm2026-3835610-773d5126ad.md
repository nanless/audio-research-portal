---
title: "Music Hallucination in Audio-Language Models: A Hierarchical Formulation and Empirical Study"
date: 2026-12-15
draft: false
description: "音乐幻觉是按可验证性分层的感知接地失败，MuseDiag 以三范式与矛盾验证诊断九个模型，发现人声普遍失效而调性分化架构，训练无关干预的探测增益多不迁移至开放生成且须同格式验证。"
tags: ["评测协议", "模型评估", "幻觉与忠实度", "音乐分析"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音乐幻觉的分层感知失败与多范式诊断"
paper_digest_original_title: "Music Hallucination in Audio-Language Models: A Hierarchical Formulation and Empirical Study"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835610"
paper_digest_workbench_source_sha256: "ba61b1c38ad42f2bab3ea4269eebe269a889e4c045ed0a1c46a7dcf3a37db8cc"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835610"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2609.20195v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐分析"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "音乐幻觉是按可验证性分层的感知接地失败，MuseDiag 以三范式与矛盾验证诊断九个模型，发现人声普遍失效而调性分化架构，训练无关干预的探测增益多不迁移至开放生成且须同格式验证。"
paper_digest_reader_sections: [{"heading":"音乐幻觉为何需要按可验证性分五层定义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MuseDiag 三范式诊断与证据分流如何构成完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频依赖解码与分类感知锚定在生成中何处起作用","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"证据可靠性与跨范式重排如何暴露分层失效","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"探测增益跨范式迁移时出现哪些符号反转","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"保守下界与短片段门控限定了哪些部署与复现条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China"],"name":"Yu Liu"},{"affiliations":["Central Conservatory of Music, Beijing, China"],"name":"Jiahui Liu"},{"affiliations":["University of Electronic, Science and Technology of China, Chengdu, China"],"name":"Zhilin Liu"},{"affiliations":["Institute of Information, Engineering, CAS, Beijing, China"],"name":"Cong Cao"},{"affiliations":["Institute of Information, Engineering, CAS, Beijing, China"],"name":"Fangfang Yuan"},{"affiliations":["Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China"],"name":"Yuling Yang"},{"affiliations":["Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China"],"name":"Pin Xu"},{"affiliations":["Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China"],"name":"Yanbing Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f59a0e7157515b973c5b0999655f5fec03b365fdd18099e66b04cedaf244e161","url":"/audio-research-portal/client/papers/2026-12-15/conference-773d5126adfa491fbfdf3134/citation.bib"},"citation.json":{"sha256":"18b2e02c1fd6150f86b8d09f58efeac4e987fcf225ca1ff0408223f1410065bd","url":"/audio-research-portal/client/papers/2026-12-15/conference-773d5126adfa491fbfdf3134/citation.json"},"citation.ris":{"sha256":"232660902b86319ce4ee29fee172cc642d6e27a4aa407f60993c0813f1a5ddc1","url":"/audio-research-portal/client/papers/2026-12-15/conference-773d5126adfa491fbfdf3134/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b01c6067fae9b1e37db68e6ff1a38102219a3c3fab100f937dbe0bc432eb04dd","url":"/audio-research-portal/client/papers/2026-12-15/conference-773d5126adfa491fbfdf3134/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835610"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835610"
paper_digest_conference_doi: "10.1145/3767308.3835610"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835610"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2609.20195v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f23ba22e8611b8074def13418b115832a11312a9852c06e1a089f4a7b57cf63f"
paper_digest_api_reader_plan_sha256: "7c4edd9dd09340b190c796948ae7cd5f95fadf1606809b6ad7f9448ce7b23325"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "05928e10382aa3a07baaec451eddc35eca6cd895df5df099fa80bb6afe5db9b3"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9ac358333a98f9f1f73c7653c2f79c9e39ec804f2833c69b59f8f013378d3043"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9e36c5293220600f550209af0de57119dc36e551daa535b07a8da5a070981158"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4fec829d37ddf64eff1eeedd805e72947721d3628ba65b941d1e98eeaefc8887"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "956a685bcad71ff264163b11dd77c27bb2eebec891d82b245d6c63891452e6b8"
paper_digest_publication_view_derivation_sha256: "3ba27061d654f2c0950fa80550e7a79979d01d4454493831aa287d536d3c1b2e"
paper_digest_publication_view_article_sha256: "aaf34d918500cd53183680bf771a5b82b360a538ba20065b5629bde5b1b76874"
---

# 📄 音乐幻觉的分层感知失败与多范式诊断

> 英文题目：*Music Hallucination in Audio-Language Models: A Hierarchical Formulation and Empirical Study*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835610`
> DOI：`10.1145/3767308.3835610`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835610) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.20195v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)；[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yu Liu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Jiahui Liu：Central Conservatory of Music, Beijing, China
- Zhilin Liu：University of Electronic, Science and Technology of China, Chengdu, China
- Cong Cao：Institute of Information, Engineering, CAS, Beijing, China
- Fangfang Yuan：Institute of Information, Engineering, CAS, Beijing, China
- Yuling Yang：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Pin Xu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Yanbing Liu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 输入为音乐音频片段 x 与文本提示 q，音频语言模型输出文本回答 y，其中与输入音频矛盾的音乐主张即为音乐幻觉。现有宽域音频幻觉基准把音乐视为一个普通音频域，现有音乐能力基准多用严格匹配或固定选项集判定，参考字幕未提及即判错。音乐理解本身分层且描述具有选择性，不同属性的可验证性不同，单一声称类型检查与单一范式无法定位哪一层失效。

**核心思路与方法架构：** 核心洞察是把音乐幻觉重构为跨五个感知层的分层接地失效，只有按层路由到相称证据并以矛盾为判定依据才能定位失效。沿同一 MusicCaps 片段的表征流，框架在判别式探针、自由描述与结构化问询三种范式下收集回答并抽取声明，再按声音事件、时序属性、调性属性、风格与情感五层路由到层适配证据。硬层调用信号工具做门控验证，人声用 Silero 语音活动检测计算发声帧占比并与固定阈值 τv = 0.05 比较，速度用 librosa 估计每分钟拍数并映射为慢速、中速与快速且在 80 / 120 BPM 边界附近模糊情形判为不可判定，调性用 essentia 估计并仅当置信度 ≥ τk = 0.8 才可判定。软层风格与情感由 DeepSeek V3 作字幕接地矛盾判断，低特异性输出与模糊证据统一判为不可判定而非直接记错。本文无训练过程，两种免训练探针分别在对数几率空间做音频依赖纠正与用 k = 4 个层特异感知探针在上下文空间提供自生成感知锚定，以此抑制语言先验依赖。

**关键实验与核心代价：** 在判别式探测范式对九个模型的统一比较中，Audio-Flamingo-3 的判别准确率（accuracy, Acc，越高越好 ↑）为 74.0%，高于次优基线 Gemini 2.5 Pro 的 72.6%。在 440 个可用 MusicCaps 片段的自由描述与结构化问询对照中，Qwen2-Audio 自由描述声乐幻觉率（hallucination rate, HR，越低越好 ↓）为 47.4%，而其结构化声乐准确率为 77.0%，全组自由描述声乐 HR 集中在 45.9%–61.3%。调性层分化最大，在结构化问询设置下结构化调性准确率从 MiMo-V2-Omni 的 0.0% 到 Qwen2.5-Omni 的 68.6%，后者高于前者。主导代价是跨范式不迁移，在四个开源模型的配对比较中 ADD-M v1 在判别式探测上带来 +1.0 至 +4.7 pp 准确率增益，但在自由描述上使 HR 上升 +1.3 至 +5.9 pp。本文未做人工主观听测，软层依赖神经代理法官并经 108 个声明的专家审计一致率 79.6% 校准。

**适用边界与深读导览：** 结论成立依赖短片段与可规模验证属性，密集复调、空间声场、长结构与细腻演奏未覆盖，且 HR 以可判定声明为分母并需与覆盖率同读。ADD-M 与 TPA 只是诊断性探针，选型须绑定目标生成范式。后文值得紧扣三点核查，声乐高 HR 是否确由生成格式而非提示词提及引起，调性低准确率是否确由感知局限而非肯定偏置引起，以及探针增益方向为何在自由描述中反转。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 音乐幻觉为何需要按可验证性分五层定义

#### 感知界定与分层依据

音频语言模型在音乐描述中常生成输入音频不支持的断言，本文将其限定为感知幻觉，并明确排除虚构作曲家或年份这类外部知识记忆错误。给定音乐片段 \(x\) 与提示 \(q\)，模型输出文本 \(y = M(x,q)\)，再抽取出断言集合 \(C(y) = \{c_1,c_2,\dots,c_n\}\)。每个断言 \(c\) 都要对照该片段证据 \(E_x\) 判定是否被感知支撑，\(E_x\) 包含客观标签、信号工具输出与参考题注。只有证据主动反驳时才记为幻觉，这避免了把题注遗漏直接当成错误。

音乐理解天然分层，本文按认识确定性组织为 5 层。\(L1\) 为声音事件，覆盖乐器与人声有无。\(L2\) 为时间属性，覆盖速度与节奏。\(L3\) 为调性属性，覆盖调式与和声。\(L4\) 为风格，覆盖流派与年代。\(L5\) 为情绪，覆盖心境与情感。其中 \(L1\) 至 \(L3\) 记为硬层 \(K_{hard}\)，承认客观验证。\(L4\) 与 \(L5\) 记为软层 \(K_{soft}\)，涉及主观解释，需走矛盾语义核查。这种划分不按任务难度，而按可否用工具验证，调性估计虽难仍可置信门控。

#### 矛盾判定与多范式路由

判定采用三值函数 \(h(c;E_x) \in \{1,0,\bot\}\)，\(1\) 表示被 \(E_x\) 反驳，\(0\) 表示被支撑或相容，\(\bot\) 表示证据不足无法可靠判断。层幻觉率 \(HR_{\ell}\) 只在可评估集合 \(C^{eval}_{\ell} = \{c \in C(\ell):h(c;E_x) \neq \bot\}\) 上计算，\(\bot\) 不计入分子分母。同时记录可评估覆盖率 \(Cov_{\ell} = |C^{eval}_{\ell}|/|C(\ell)|\)，\(Cov_{\ell} \times HR_{\ell}\) 即全部抽取断言中被确认反驳的占比。这种保守设计使 \(HR\) 成为下界，通用描述越含糊越易落入 \(\bot\)，不会显得虚假可靠。

硬层断言优先用信号证据核验，人声用 Silero 语音活动检测对照固定阈值，速度用 librosa 节拍估计映射至慢速、中速与快速并在边界附近判 \(\bot\)，调性用 essentia 音高轮廓匹配给出置信度并以 0.8 为门限。若客观证据缺失而题注具体明确，才回退至语义核查。软层断言交由 DeepSeek V3 裁判做蕴含、矛盾与不确定三判，分别对应 \(1\)、\(0\) 与 \(\bot\)。所有阈值全局固定并对全部模型一致适用，避免按模型事后调参。

评估用 500 个 MusicCaps 片段中保留 440 个可用音频，题注作矛盾证据而非封闭标签。乐器另加 IRMAS 测试集 2,874 个片段覆盖 11 类乐器，判别式探查每模型约 6,500 个是否问句，自由描述与结构化问答用 440 个可用片段并按证据过滤确定分母。主诊断均附 95% 置信区间，探查与自由描述用 10000 次重抽样百分位区间，其余二值准确用正态近似区间。

既有路线难以回答哪一层失效。宽泛音频幻觉基准把音乐视为一个普通领域，没有按层路由证据。音乐理解基准多用严格匹配或固定选项，题注未提速度便把速度断言判错，有效但被省略的属性反而被惩罚。能力测评也不区分探查、自由描述与结构化问答的范式差异，模型在一问一答中答对，不代表开放生成中不虚构人声或调式。因此需要分层、可核查、多范式的诊断框架，而非单一分数。

3 种范式各司其职又互补。判别式是否问答隔离肯定偏置并支持按属性灵敏度分析，自由描述用统一提示要求列出乐器、风格、情绪、速度与调性，结构化问答按属性逐一提问并保持近乎均匀覆盖。框架不把三者折成单一分数，而是当作诊断仪表盘，范式间分歧本身即是信息，可揭示探查正确但开放生成仍虚构的情形。

### MuseDiag 三范式诊断与证据分流如何构成完整流程

要看清断言从音频到三值判定的完整走向，需先总览 3 条支路如何汇入五层路由。下段示意以同一音乐片段为起点，判别探测、自由描述与结构化问答分别产生何种输出，再按层分向客观工具与语言模型裁判。该走向决定硬层与软层分别用何种证据，避免把题注遗漏误判为幻觉，也为后文阈值门控与统计口径的公平性打下基础，下文仅按论文披露的取样与工具链说明执行过程。

#### 阈值门控如何避免题注遗漏误判

要读懂断言走向，需先看示意如何把同一音乐片段送入音频语言模型，再分出 3 条支路。上支判别探测问是否含钢琴并计准确率与肯定偏置，中支自由描述经断言抽取得到多个待验断言，底支结构化问答逐属性提问。下段示意即为该走向，后文阈值与口径均依此展开，图中箭头方向即为数据流向与证据分流。

[![原论文 Figure 2：MuseDiag pipeline. Three paradigms feed into five-layer claim routing; hard layers (L1–L3) are…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-2.png)

*论文图 2：三范式汇入五层路由再分向客观工具与语言模型裁判的诊断走向（原论文 Figure 2）。*

该示意左侧为音乐片段 \(x\) 输入音频语言模型，中间并列三范式与五层路由。硬层 \(L1\) 至 \(L3\) 送往客观工具 Silero VAD、librosa、essentia 与 IRMAS 标签，软层 \(L4\) 与 \(L5\) 送往语言模型裁判 DeepSeek V3，右侧统一为支撑、反驳即幻觉与 \(\bot\) 未定。硬层优先用信号证据，缺客观证据但题注具体时才回退语义核查，题注未提不等于反驳，只有主动反驳才计幻觉。

#### 统计口径与取样如何保证公平

证据门控全部全局固定，避免事后调参。速度先估计 BPM，再映射为慢 \(\lt  80\) BPM、中 \(80\) 至 \(120\) BPM、快 \(\gt  120\) BPM，\(80\) BPM 与 \(120\) BPM 归入中速。估计值落在 \([75,85] \cup [115,125]\) BPM 时判 \(\bot\)，不做硬判。人声以有声帧占比 \(r\) 对阈值 \(\tau_v = 0.05\) 比较，\(r \lt  0.01\) 为静默，\(0.01 \leq r \lt  0.05\) 为低比值模糊区，\(0.05 \leq r \lt  0.30\) 为中比值，\(r \geq 0.30\) 为高比值，等于 \(0.05\) 归入可判定侧，模糊区人声存在断言判 \(\bot\)。调性以置信门 \(\tau_k = 0.8\) 比较，\(\lt  0.8\) 判 \(\bot\)，\(\geq 0.8\) 才比较声明调与算法估计。

度量区分口径。层幻觉率 \(HR_{\ell}\) 为可评估断言中被反驳占比，硬层聚合 \(HR_{hard}\) 与软层聚合 \(HR_{soft}\) 均为按断言加权，证据特异性不同，不直接比较高低。覆盖率 \(Cov_{\ell}\) 须与 \(HR_{\ell}\) 同读，覆盖率与幻觉率相乘可得全部抽取断言中被确认反驳的占比。判别探测另计肯定偏置 \(YB = P(\hat{y} = yes \mid y^{\star} = no)\)，结构化平均准确率对 \(L1\) 至 \(L5\) 平均，其中 \(L1 = (Vocal + Inst.P)/2\)，无响应计 \(0\) 分。论文披露从约 500 个 MusicCaps 片段经属性覆盖启发采样保留 440 个片段，另用 IRMAS 测试集 2,874 个片段覆盖 11 类乐器，每模型约 6,500 个是否问句，推理一律贪心解码且温度 \(= 0\)，干预增量均为严格同提示配对比较，相关代码与模型及数据的公开可用情况尚无法确认。

### 音频依赖解码与分类感知锚定在生成中何处起作用

两种训练无关干预分别作用于对数几率空间与上下文空间，架构消融方式也因模型而异。下段示意左侧如何对比有无音频的分布并经双条件门修正，右侧如何先探针再拼接锚定上下文。左侧关注每一步分布差异与门控激活条件，右侧关注四个探针如何拼成锚定上下文并改变最终回答，二者均不更新参数，只在推理时介入。

要理解干预位置，需先看示意左右两栏的对照。左栏上下分别为有音频与无音频输入下同一模型的对数几率分布，中间经音频依赖分汇入双条件门，底部给出修正前后文本对比。右栏上为四个感知探针的问答与锚定上下文拼接，下为带着上下文的目标问答与无锚定回答的反差。下段示意即为该对照，后文分述分布修正与上下文拼接。

[![原论文 Figure 3：Left: ADD-M computes an Audio Dependency Score (ADS) via logit contrast and applies correction…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-3.png)

*论文图 3：左侧对数几率对比计音频依赖分并经双条件门修正右侧探针拼接锚定上下文再答题（原论文 Figure 3）。*

左侧音频依赖解码在每一步对比有无音频的预测差异，右侧分类感知锚定先显式探查再回答。左栏门控仅在高熵且低依赖时激活，修正后分布直接驱动下一词元采样，示例由流畅人声与快速速度改写为器乐与中速。右栏四个探针分别覆盖乐器、人声有无、速度与情绪，拼成的锚定上下文随目标问题一同输入，使最终回答由肯定人声转为否定人声的器乐判断。二者均冻结权重，只改推理时的分布或上下文。

#### 对数几率对比如何在解码步修正分布

左侧在每一步 \(t\) 对比两种条件。有音频时得到分布 \(p^a_t\) 与对数几率向量 \(\ell^a_t\)，架构适配消融后得到 \(p^u_t\) 与 \(\ell^u_t\)，消融对 Audio-Flamingo-3 与 Qwen2.5-Omni 为纯文本，对 Qwen2-Audio 与 SALMONN 为音频置零。音频依赖分定义为 \(ADS_t = D_{KL}(p^a_t \parallel p^u_t)\)，为标量，越大表示有无音频的分布差异越大。版本一以固定强度 \(\alpha = 1.0\) 做均匀修正，版本二引入自适应门 \(G_t\)，仅在高熵且低依赖时激活，权重在 \(ADS\) 越小时越大，门控率即 \(G_t = 1\) 的步数占比，补充输出层肯定偏置之外的词元层信息。

#### 感知探针如何构成锚定上下文

右侧不改对数几率，改为先构造锚定上下文 \(z\) 再回答。形式为 \(p_{\theta}(y \mid x,q) \rightarrow p_{\theta}(y \mid x,q,z)\)，其中 \(z\) 为字符串拼接，类型为上下文条件，驱动最终响应生成。第一阶段用 \(k = 4\) 个探针分别问乐器、人声有无、速度与情绪，例如得到萨克斯管与钢琴、无人声、中速、松弛平滑，拼成锚定上下文。第二阶段带着 \(z\) 回答目标问，锚定后答这是一个器乐片段，而无锚定时曾答有流畅人声。开放源模型才可做对数几率对比，接口模型不暴露对数几率，故音频依赖解码仅在四个开源模型上评估。

### 证据可靠性与跨范式重排如何暴露分层失效

#### 证据门控是否可靠

评测协议强调公平与口径分离。判别探测用固定是否提示并做首词元归一，无法解析计错。自由描述全模型共用同一提示，经确定性断言抽取与证据路由。结构化问答用确定性逐属性提示，按任务在证据过滤后用各自的分母计分。硬层证据用 Silero VAD 判人声、librosa 估计 BPM、essentia 估计调性并以 \(\tau_k = 0.8\) 门控，模糊速度与低置信调性判 \(\bot\)。软层风格与情绪由 DeepSeek V3 做题注接地的矛盾判定。先看工具与裁判本身是否可信，下表为 5 行 4 列，保留硬层三项的样本量与一致率。

| Layer | Metric | Samples | Result |
| --- | --- | --- | --- |
| Objective Evidence Tools |  |  |  |
| L1 Vocal (Silero VAD) | Tool–expert agreement (definitive zones) | 90 | 83/90 = 92.2% |
| L2 Tempo (librosa) | Tool–expert agreement | 106 | 72.6% |
| L3 Key (essentia) | Tool–expert agreement (𝜏𝑘≥0.8) | 67 | 79.1% (major: 88.9%) |

表中 L1 人声在确定区 90 个片段上工具与专家一致 83 个，L2 速度在 106 个可评估片段上一致率为 72.6%，L3 调性在 \(\tau_k \geq 0.8\) 的 67 个片段上一致率为 79.1%，其中大调为 88.9%。教学例子标出，L1 一致率按原文算一步，分子为一致数 83，分母为确定区样本 90，\(83 \div 90 = 0.922\dots\)，乘 100 得 92.2%，该结果去向为可靠性审计。正文另报软层 108 个断言上裁判与专家一致 86 个，即 79.6%，\(\kappa = 0.739\)，断言抽取精确率 93.0%、召回率 80.0%。

#### 分层构成与跨范式排名如何错位

在确认门控可靠后，再看九模型分层与跨范式全貌。下段并列子图展示每层幻觉构成与三范式得分，堆叠高度非总体率，虚线为范式均值，需按层单独读数。子图（a）按层各自归一，子图（b）按模型分组比较探测、自由描述与结构化，排名错位本身即为诊断信号，需结合人声普遍失效与调性架构分化来读。

[![原论文 Figure 4：Layer-wise and cross-paradigm results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/34ea37ea7fe0/figure-4.png)

*论文图 4：九模型分层幻觉构成与三范式得分并列堆叠高度非总体率虚线为范式均值（原论文 Figure 4）。*

在子图（a）中，堆叠按层各自归一，L1 人声段在九模型间普遍偏高，自由人声幻觉率原文报 45.9% 至 61.3%，跨度仅约 15 个百分点，而结构化人声准确率达 75.7% 至 89.5%。L3 调性段在 SALMONN 与 GPT-4o 处相对突出，对应结构化调性准确率两极分化。在子图（b）中，三色分组为探测准确率、自由描述 \(100 - HR\) 与结构化平均准确率，Audio-Flamingo-3 在三组均处高位且排名标准差为 0.0，而 Gemini 2.5 Pro 探测第 2 但自由描述第 9。为分离提示措辞与生成格式的影响，下表为 6 行 7 列，对比无引导、有引导与结构化 3 条件的人声结果。

| Model | Unguided Free HR | Unguided Free Cov. | Guided Free HR | Guided Free Cov. | Structured Acc | Structured Cov. |
| --- | --- | --- | --- | --- | --- | --- |
| Audio-Flamingo-3 [17] | 55.7% | 88% | 61.1% | 72% | 82.0% | 100% |
| Qwen2-Audio [8] | 61.4% | 88% | 48.9% | 88% | 77.0% | 100% |
| Qwen2.5-Omni [63] | 29.2% | 24% | 35.6% | 45% | 75.0% | 100% |
| SALMONN [56] | 45.5% | 77% | 50.0% | 78% | 80.0% | 100% |
| Pooled | 52.3% | 69% | 50.2% | 71% | 78.5% | 100% |

表中 Audio-Flamingo-3 无引导人声幻觉率为 55.7% 且覆盖率为 88%，有引导为 61.1% 且覆盖率为 72%，结构化准确率为 82.0% 且覆盖率为 100%。Qwen2-Audio 对应为 61.4% 与 88%、48.9% 与 88%、77.0% 与 100%。Qwen2.5-Omni 为 29.2% 与 24%、35.6% 与 45%、75.0% 与 100%。SALMONN 为 45.5% 与 77%、50.0% 与 78%、80.0% 与 100%。汇总行为 52.3% 与 69%、50.2% 与 71%、78.5% 与 100%。去掉属性提示仅使汇总幻觉率从 50.2% 变为 52.3%，说明问题不在提示词出现人声一词，而在开放生成格式本身。

### 探测增益跨范式迁移时出现哪些符号反转

#### 配对修正呈现何种模型差异

先看严格同提示配对下 3 种干预在判别探测中的增量，正的准确率增量与负的肯定偏置变化为改善。下表为 16 行 6 列，保留四个开源模型在固定修正、自适应门控与感知锚定下的配对样本量、增量与门控率。配对样本量从 4,309 至 6,532 不等，门控率仅自适应版本报告，固定修正与感知锚定不涉及逐步门控，比较时需同时看基线偏置高低。

| Model | Variant | 𝑵pair | ΔAcc | ΔYB | Gate Rate |
| --- | --- | --- | --- | --- | --- |
| (a) ADD-M v1 (𝛼=1.0, fixed correction) |  |  |  |  |  |
| Audio-Flamingo-3 [17] | text-only | 4,309 | +1.5 | −1.8 | – |
| Qwen2-Audio [8] | audio-zeroed | 6,526 | +1.9 | −9.2 | – |
| SALMONN [56] | audio-zeroed | 4,338 | +4.7 | −16.4 | – |
| Qwen2.5-Omni [63] | text-only | 4,338 | +1.0 | +4.4 | – |
| (b) ADD-M v2 (adaptive gating) |  |  |  |  |  |
| Audio-Flamingo-3 [17] | text-only | 4,298 | −0.8 | −2.8 | 18.7% |
| Qwen2-Audio [8] | audio-zeroed | 4,871 | −1.3 | −8.8 | 47.0% |
| SALMONN [56] | audio-zeroed | 4,338 | −0.6 | −56.6 | 63.6% |
| Qwen2.5-Omni [63] | text-only | 4,332 | +0.8 | +5.0 | 42.5% |
| (c) TPA (𝑘=4 perceptual probes) |  |  |  |  |  |
| Audio-Flamingo-3 [17] | – | 4,338 | +0.2 | +8.9 | – |
| Qwen2-Audio [8] | – | 6,145 | −0.2 | −14.2 | – |
| SALMONN [56] | – | 6,532 | +3.3 | −22.8 | – |
| Qwen2.5-Omni [63] | – | 6,532 | −4.8 | −5.7 | – |

表中固定修正 \(\alpha = 1.0\) 使四个模型准确率分别提升，Audio-Flamingo-3 为 \(+1.5\) 个百分点，Qwen2-Audio 为 \(+1.9\) 个百分点，SALMONN 为 \(+4.7\) 个百分点，Qwen2.5-Omni 为 \(+1.0\) 个百分点，其中 SALMONN 增益最大。自适应门控对准确率仅小幅扰动，但对高偏置模型降偏置显著，SALMONN 达 \(-56.6\) 个百分点，门控率为 63.6%。为直观对比方向与幅度，下段并列子图展示准确率增量与肯定偏置变化，柱上标注即百分点数值。

[![原论文 Figure 5：Exact-prompt paired mitigation effects.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5b9f00667357/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5b9f00667357/figure-5.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 5（出版显示裁切）。

*论文图 5：四个开源模型上三种干预的准确率增量与肯定偏置变化正为增负为减偏置（原论文 Figure 5）。*

在子图（a）中，ADD-M v1 在四个模型上均为正向，SALMONN 的 \(+4.7\) 个百分点为该子图最大正向，而感知锚定在 Qwen2.5-Omni 上 \(-4.8\) 个百分点为该子图最大负向。在子图（b）中，ADD-M v2 对 SALMONN 的 \(-56.6\) 个百分点为该子图最大负向，显著大于同模型版本一的 \(-16.4\) 个百分点。Audio-Flamingo-3 在两子图中幅度均小，而感知锚定反使偏置升 \(+8.9\) 个百分点，低偏置模型不宜强行压偏置。

#### 跨范式迁移为何出现符号反转

探测增益能否带到自由描述与结构化问答，需在固定 100 片段子集上重走完整抽取与验证。下表为 5 行 8 列，给出基线肯定偏置、判别增量、自由描述幻觉率变化与结构化准确率变化。自由描述以负为减少幻觉，结构化以正为更好，判别增量来自前表配对结果，自由描述经 DeepSeek V3.2 重验，结构化含 567 个核心问题。

| Model | YB | Disc. | ADD-M v1 Free | ADD-M v1 Struct. | Disc. | TPA Free | Struct. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SALMONN [56] | 99.0% | +4.7 | +5.8 | −8.8 | +3.3 | +10.5 | −8.1 |
| Qwen2-Audio [8] | 67.1% | +1.9 | +1.7 | +1.9 | −0.2 | +5.7 | +11.8 |
| Audio-Flamingo-3 [17] | 23.5% | +1.5 | +1.3 | −2.5 | +0.2 | −0.8 | −6.8 |
| Qwen2.5-Omni [63] | 24.1% | +1.0 | +5.9 | −1.5 | −4.8 | +7.5 | −7.5 |

表中 SALMONN 基线肯定偏置为 99.0%，判别增 \(+4.7\) 个百分点，但自由描述幻觉率反升 \(+5.8\) 个百分点，结构化降 \(-8.8\) 个百分点。Qwen2-Audio 基线为 67.1%，判别增 \(+1.9\) 个百分点，自由描述升 \(+1.7\) 个百分点，结构化升 \(+1.9\) 个百分点。Audio-Flamingo-3 基线为 23.5%，判别增 \(+1.5\) 个百分点，自由描述升 \(+1.3\) 个百分点。感知锚定仅使 Audio-Flamingo-3 自由描述降 \(-0.8\) 个百分点，其余三模型分别升 \(+5.7\)、\(+7.5\) 与 \(+10.5\) 个百分点，说明肯定偏置不是跨范式预测器。

### 保守下界与短片段门控限定了哪些部署与复现条件

#### 覆盖率同读与证据边界

诊断结论须与覆盖率同读。矛盾规则使 \(HR\) 为保守下界，未具体说明的断言判 \(\bot\)，覆盖率低时分母小，宽置信区间提示评估片段少。硬层与软层证据特异性不同，\(HR_{hard}\) 与 \(HR_{soft}\) 不直接比较高低，跨层相减或跨表判最优均会误读。肯定偏置、生成格式与感知局限为汇聚性关联证据，而非严格因果识别，词频负对照已显示原始人声词频低于题注，不能以词频解释人声幻觉。

工具审计给出门控内可靠性的刻度。确定区人声 90 项中对 83 项，约 92.2%。速度工具与专家粗标签一致率为 72.6%，调性在置信度不低于 0.8 时一致率为 79.1%，大调更高。软层裁判与专家在 108 项中对 86 项，约 79.6%，一致性系数为 0.739。断言抽取精确率为 93.0%，召回率为 80.0%。低特异性输出已判 \(\bot\)，通用回答不会因覆盖不足而显得可靠。

证据门控聚焦短片段与可规模验证属性，包括乐器、人声、速度、调性、流派与情绪。密集复调、空间声场、长结构与细腻演绎等现象缺乏可审计证据，需更大规模专家听测，原文未覆盖。调性中四五度与关系大小调混淆、速度中半速与倍速歧义仍可见于审计，阈值附近与模糊区已判 \(\bot\)，残余误差不进入强制标签。流派与情绪标注本身主观一致性有限，故用矛盾而非精确匹配评估。

分流与判定条件全局固定。硬层断言优先用信号工具验证，无客观证据但题注具体时回退至语义核查，软层断言送裁判模型。人声按发声帧占比与 \(\tau_{v} = 0.05\) 比较，低比值模糊区判未定。速度以 80 BPM 与 120 BPM 为界， 75 至 85 BPM 与 115 至 125 BPM 判未定。调性以 \(\tau_{k} = 0.8\) 为界，低于界限判未定，高于界限才比对调性估计。三值判定使幻觉率以可评估断言为条件，覆盖率同步报告，阈值相等时按判未定处理，不作强制标签。

#### 干预定位与复现条件

干预为训练无关诊断探针，非通用缓解算法。音频依赖解码需对数几率与架构适配消融，接口模型不暴露相关能力，无法运行。感知锚定需 \(k = 4\) 轮探针构造上下文，增加推理轮次与提示长度。门控率刻画高熵低音频依赖步占比，与输出层肯定偏置互补，不可互替。

探测增益不自动迁移至自由描述与结构化问答。固定对比校正虽在共享提示下提升判别准确 1.0 至 4.7 个百分点，自由描述幻觉率反而上升 1.3 至 5.9 个百分点。感知锚定仅对 Audio-Flamingo-3 下降 0.8 个百分点，其余三模型均上升，结构化准确仅 Qwen2-Audio 双双改善。选型须同时看模型画像与目标生成范式，单一是否探测不能作为开放生成更安全的证据。

两种干预分处不同位置。音频依赖解码在对数几率空间放大音频敏感词元，先算完整音频分布与架构适配消融分布之差，再经双条件门控校正。固定校正全程施加，自适应门控只在高熵且音频依赖低时启动。消融按架构区分， Audio-Flamingo-3 与 Qwen2.5-Omni 用纯文本消融， Qwen2-Audio 与 SALMONN 用音频置零。感知锚定在上下文空间先以 4 轮分层探针构造锚定上下文，再回答目标问题，以自生显式观察降低对语言先验的依赖，不改解码算法。

复现前提明确。推理一律贪心解码且温度 \(= 0\)，阈值全局固定，配对比较用严格同提示与统一首词元是否归一。受控比较显示，去掉属性提示后人声幻觉率由 50.2% 变为 52.3%，覆盖率由 70.8% 变为 69.3%，结构化准确仍为 78.5%，提示词并非主要来源，差异更贴近生成格式本身。部署前须在目标格式复验，不可单凭是否问答推断开放生成。

计算环境为 2 张 NVIDIA RTX PRO 6000 Blackwell，每张 96 GB 显存，开源三模型用 HuggingFace Transformers v5.3 单精度，SALMONN 用独立环境，客观工具为 Silero VAD、librosa 与 essentia，裁判为 DeepSeek V3.2。所给材料未见作者资源可用声明，不得视为代码、权重或数据已公开，复现需按附录端点、分母与超参重建。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率步长码率与前瞻延迟及 RTF 已披露门控为速度慢小于 80 BPM 中 80 至 120 BPM 快大于 120 BPM 模糊区 75 至 85 与 115 至 125 BPM 判未定人声阈值 0.05 调性置信门 0.8 推理贪心且温度为 0
- **训练与评测数据**：MusicCaps 约 500 个片段经属性覆盖启发采样保留 440 个片段用于自由描述与结构化问答 IRMAS 测试集 2,874 个片段覆盖 11 类乐器用于闭集乐器验证每模型约 6,500 个是否问句用于判别探测另有 100 个片段受控子集 108 个断言软层审计与 120 个片段人声审计
- **算力与训练耗时**：2 张 NVIDIA RTX PRO 6000 Blackwell 每张 96 GB 显存三个开源模型用 HuggingFace Transformers v5.3 单精度 SALMONN 用独立环境 Transformers v4.28 接口模型经 HTTP 访问音频用 librosa v0.11 客观工具为 Silero VAD 与 essentia v2.1-beta6 裁判为 DeepSeek V3.2 经接口调用 Python 3.11 与 PyTorch 2.12 nightly CUDA 12.8
- **核心超参数与配置**：ADD-M v1 固定强度 alpha 为 1.0 v2 自适应门控见原文第 7 式 TPA 探针数 k 为 4 速度边界与模糊区及调性置信门全局固定人声阈值为 0.05 架构适配消融对 Audio-Flamingo-3 与 Qwen2.5-Omni 为纯文本对 Qwen2-Audio 与 SALMONN 为音频置零推理贪心且温度为 0
- **推理速度与部署开销**：原文未披露 RTF 与延迟及吞吐与显存开销仅报告门控率即修正步数占比与配对样本量 4,309 至 6,532 及准确率与偏置增量接口模型不暴露对数几率故无法运行音频依赖解码感知锚定增加 4 轮探针与上下文长度
- **开源产物与协议状态**：本文代码模型与数据的公开可用情况尚无法确认所给材料未见可运行包与下载链接仅按论文披露的方法取样与工具链说明执行过程
- **附录与补充材料要点**：所给材料见附录 A 至 F 附录 A 给出端点与分母及消融变体与超参附录 B 给出乐器召回与平均幻觉数及配对增量全表附录 C 给出人声速度调性与软层裁判及抽取审计附录 D 给出严格匹配与矛盾验证三类示例附录 E 给出词频负对照与跨范式及生成模式对照附录 F 给出范式敏感指数与散点解读

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Audio-Flamingo-3 判别准确率 74.0% 高于次优 Gemini 2.5 Pro 的 72.6%，自由描述 HRall 25.8% 与结构化 61.0% 同列第一，但其硬层 HR 仍高达 49.3% 并非全指标无短板。

- 核心优势：主指标附 95% 置信区间与 10000 次 bootstrap，硬层确定区工具专家一致率 92.2% 与 79.1%，软层法官经 108 声明审计一致率 79.6% 校准。

- 核心优势：在 4 个开源模型上以精确同提示配对报告 ADD-M 与 TPA 跨范式增量并完整保留退化与符号反转负结果，揭示判别增益不迁移至自由描述。

- 主要短板：ADD-M v1 判别提升 +1.0 至 +4.7pp 却使自由描述 HR 上升 +1.3 至 +5.9pp，TPA 仅 Audio-Flamingo-3 下降 -0.8pp，跨范式不迁移构成主导代价。

- 主要短板：本文未做人工主观听测，软层依赖 DeepSeek V3 神经代理法官，仅经 108 个声明专家审计一致率 79.6% 校准，仍有约 20% 漏判空间。

- 主要短板：结论依赖短片段与可规模验证属性，密集复调、空间声场、长结构与细腻演奏未覆盖，且 HR 以可判定声明为分母需与覆盖率同读。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
