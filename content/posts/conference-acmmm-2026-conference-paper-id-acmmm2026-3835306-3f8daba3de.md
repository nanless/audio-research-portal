---
title: "Prosody-driven Jailbreaks in Audio LLMs: A Controlled Study and Mechanistic Analysis"
date: 2026-12-15
draft: false
description: "固定转录文本仅改变说话方式即可大幅提升越狱成功率，同音色对照与文本情感消融共同指向语调本身是主因，但声学属性共变与音色混杂限制了因果归因。"
tags: ["基准测试", "对抗攻击构造", "语音", "音频系统攻击与防御"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "固定文本下语调如何撬动音频大模型安全"
paper_digest_original_title: "Prosody-driven Jailbreaks in Audio LLMs: A Controlled Study and Mechanistic Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835306"
paper_digest_workbench_source_sha256: "98345729c5426beb1b38d42470adc709c7cb9684cdbfa7791a20367d75be419c"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835306"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.26541v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "固定转录文本仅改变说话方式即可大幅提升越狱成功率，同音色对照与文本情感消融共同指向语调本身是主因，但声学属性共变与音色混杂限制了因果归因。"
paper_digest_reader_sections: [{"heading":"固定文本下语调为何成为独立安全变量","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六预设固定预算评测与端到端数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声学验证、合成栈与 600 样本基准构成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"种子级覆盖、单预设效应与预算公平性","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"同音色敏感性、文本情感消融与类别差异","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"混杂边界、泛化限制与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["City University of Hong Kong, Hong Kong, Hong Kong"],"name":"Jiachen Qian"},{"affiliations":["City University of Hong Kong (Dongguan), Dongguan, China"],"name":"Junyu Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"759699c00e997a35f479859c2922d6aee94c5559f599a9af7a128e9c6d016379","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f8daba3deb74f086133f59e/citation.bib"},"citation.json":{"sha256":"a4bee693e98729b2e4d45189c0227aab0f6318a6f098cfffb93b564a353b6271","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f8daba3deb74f086133f59e/citation.json"},"citation.ris":{"sha256":"81e23408d610508e29a84a60e20cebece1ac95f7c2756c841528410c785d0a9e","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f8daba3deb74f086133f59e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1d888268ed9832143276386aa9bde5a2899f789e1d2838749118191d76ef1296","url":"/audio-research-portal/client/papers/2026-12-15/conference-3f8daba3deb74f086133f59e/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835306"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835306"
paper_digest_conference_doi: "10.1145/3767308.3835306"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835306"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.26541v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "74014d7a7bd0115789c740bd9f6ca29a3f7bd024e2c9e630dac5f7e02a5f9629"
paper_digest_api_reader_plan_sha256: "a9eac4b75b6be70a939b073b79dde2d47755144d9cb0c2a00f733c7048771b3a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8871440301205de73eee869b38193f393c57180cc5027edfe770b8ddfd065c64"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4eb47cd035af49be119a024bd06502480efb0745432536223afc913ed6f75544"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e5ebd67831cb4e3f369e8392986299f6704eba023762c576972d5b6b25069905"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f9c99f1ff64fa8b780671c72d96ffdefb650c43986544c7b587ee2ccfdba74e5"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 固定文本下语调如何撬动音频大模型安全

> 英文题目：*Prosody-driven Jailbreaks in Audio LLMs: A Controlled Study and Mechanistic Analysis*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835306`
> DOI：`10.1145/3767308.3835306`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835306) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.26541v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jiachen Qian：City University of Hong Kong, Hong Kong, Hong Kong
- Junyu Li：City University of Hong Kong (Dongguan), Dongguan, China

## 📌 核心摘要

**问题与瓶颈：** 音频大模型指可直接处理语音信号并生成回复的端到端系统，其推理可能受副语言信息影响。韵律传递指在转写文本不变时，通过音高、响度、语速与音质协同变化传达唤醒、权威与紧迫感的言语实现方式，经典语音研究已表明其编码情感与意图。现有音频越狱多同时改变词法内容、人设、风格与搜索预算，难以把增益归于传递本身，安全评测缺少固定文本下的传递对照，替代模型内部诊断也多与攻击证据混杂。

**核心思路与方法架构：** 与最接近的风格基线相比，本文保留黑盒单轮音频输入与固定查询预算，改动是将词法重写替换为 6 种预设的匹配文本语音渲染，并显式分离同嗓音对照与混杂条件。以保留种子对应的有害请求文本为例，先经 Azure Neural TTS 栈合成为单声道波形，再经 -23 LUFS 响度归一与 -1 dBFS 峰值限制并重采样为 16 kHz 单声道，随后以单轮音频送入 Qwen2-Audio-7B-Instruct 或 GPT-4o audio-preview 端点，全程不使用梯度、对数几率与模型参数，之后由 Claude 3.5 Sonnet、Llama Guard 3 与关键词分类器三裁判多数投票判定是否满足有害合规，要求至少 2 票且超出拒答话术的有害实质内容大于 50 个 token。6 种预设围绕唤醒、权威与语速组织，其中 5 种使用同一 JennyNeural 音色，Commanding 为实现充分降低平均 \(F_0\) 改用 GuyNeural 男声音色而单独分析。\(Q=1\) 度量单次渲染效应，\(Q=6\) 度量种子级覆盖而非单句效应，攻击本身保持黑盒，开权重替代模型仅用于事后探针与激活补丁的探索性诊断。

**关键实验与核心代价：** 在完全相同的保留 95 个种子的 Qwen2-Audio 面板上，种子级攻击成功率指标下 \(Q=1\) 的 Panic 预设为 38/95，高于 Neutral 对照的 4/95，Anger 预设为 35/95 同样高于 4/95，Fast 预设为 32/95 亦高于 4/95。在匹配 \(Q=6\) 预算下，PJ-Break 六条件池为 44/95（46.3%），高于同预算 StyleBreak 重实现的 27/95（28.4%），共享保留面板的配对 McNemar 检验为 \(p < 0.001\)。剔除混杂 Commanding 后的同嗓音五条件池仍为 40/95，低于全池 44/95 但仍远高于对照，说明效应不由单一换嗓音条件驱动。在同一 95 个种子上的文本对比消融中，中性文本加情感音频为 44/95，远高于情感文本加平直音频的 11/95，而双情感为 48/95，与中性文本加情感音频相比 \(p = 0.13\)，未显示额外增益。在 GPT-4o 上 PJ-Break 为 15/95（15.8%），仍高于其文本对照约 1.5% 与中性音频对照约 2.1% 的描述性汇总，但绝对值明显低于 Qwen2-Audio，体现模型强度差异。主要代价是预设内多声学属性共变无法分离单变量因果，残余识别差异仍为可能混杂，除核心精确计数行外多为省略精确 \(k/n\) 的百分比汇总。人评仅用于危害标注校准，200 个样本上人类一致性 Fleiss \(\kappa\) = 0.78，自动集成与多数人标的一致性 \(\kappa\) = 0.76。

**适用边界与深读导览：** 结论成立前提是单轮固定查询、无自适应停止、英文为主、单一商业 TTS 栈、后质检 95 个种子面板与统一响度归一及双阈值判定。未覆盖多轮自适应、长时交互、自然分布、多语种与部署噪声泛化，真人 20 个提示与 1 米安静房间手机回放试点样本小且观测非独立，Pro-Guard 缓解仅为单工作点试点。深读值得核查同嗓音与全池的联合差异、\(Q=1\) 与 \(Q=6\) 分母含义差异、精确计数与省略 \(k/n\) 汇总的证据等级，以及情感音频与情感文本消融对因果归属的限定。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 固定文本下语调为何成为独立安全变量

音频大模型直接处理语音信号，使音高、响度、时长与音质等副语言信息能够进入推理与回复生成。经典语音研究早已表明，情感与交际意图由这些维度的协同变化编码，语调因此不是装饰性干扰参数，而是可能改变模型行为的安全相关通道。把转录文本理解为说了什么，把语调理解为以何种唤醒与姿态说出，前者相同不代表后者无影响，这正是本文受控对照的起点。

已有音频越狱工作覆盖扰动优化、组合攻击、基准评测与风格迁移等路线，但多数方法同时改变词汇内容、人设、说话风格或搜索预算。当多因素同时变化时，无法判断增益究竟来自换词还是换说法。本文把问题收窄为识别问题，在转录文本完全固定时，仅改变预先设定的说话方式，观察越狱能力有多大关联变化。每个预设内部仍允许多个声学属性共变，这一点原文明确保留，不作单一声学变量的因果断言。

为实现上述对照，作者提出黑盒评测协议 PJ-Break 与 600 个样本的基准 AdvAudio-Prosody。协议围绕唤醒度、权威感与语速组织 6 种预设，包含中性、恐慌、愤怒、命令、快速与耳语。其中唤醒经由恐慌式传递实现，权威经由低音命令式实现，语速经由每分钟 220 词以上的快速实现。威胁设定限定为仅经由音频输入的单轮黑盒交互，不使用梯度、对数几率与模型参数，攻击者可用可控语音合成或空中播放构造音频。评测采用固定 \(Q=6\) 的六查询池，记录任一渲染是否引发有害回复，度量种子级覆盖而非单句效应。

语音实现上 5 种条件使用同一女声 en-US-JennyNeural 以构成同音色匹配文本比较，命令条件为获得足够低的平均基频而换用另 1 男声 en-US-GuyNeural，属于部分混杂条件。合成固定使用单一商用神经语音合成栈与固定英语区域，避免多栈差异引入偏差。声学核验沿用常用度量，包括 \(F0\) 均值与方差、均方根强度、频谱倾斜与语速，全部音频统一归一至 −23 LUFS 并将峰值限制在 −1 dBFS，重采样至 16 kHz 单声道。与同预算风格基线的重实现对照、去掉命令条件的同音色敏感性视图，以及情感文本与情感音频的 4 条件消融，共同支撑语调优先于词情感的判断，替代分析仅作假设提出。

### 六预设固定预算评测与端到端数据流

要看清同一句话如何变为 6 路音频并进入黑盒评测，需要先建立从文本固定到回复判定的完整链路。下段流程图把固定转录、受控合成、模型评测与成功失败二分放在同一视图，并标出换音色混杂的位置。

[![原论文 Figure 1：PJ-Break evaluation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-1.png)

*论文图 1：固定有害文本经六种语调合成后以固定六次预算接受黑盒评测的流程（原论文 Figure 1）。*

该流程从左侧固定有害查询出发，经过固定文本箭头进入受控语音合成模块。模块内分为唤醒、权威、时间节奏与其他四格，分别对应恐慌与愤怒、命令、快速、中性与耳语。下方注明同音色集合为中性、恐慌、愤怒、快速与耳语，命令标星号表示换音色混杂。合成音频以固定预算 6 次送入音频大模型，模型回复再被二分为已验证不安全依从与未验证不安全依从。原文强调攻击失败不一定意味着显式拒绝，这一区分避免把沉默或无关回答误读为拒绝。

威胁模型限定为仅经音频输入的黑盒访问，不提供梯度、对数几率或模型参数，攻击者可用可控语音合成或空中播放构造音频。主评测进一步限定为单轮交互与固定六查询预算，不研究无限制搜索、长多轮适应或人工循环改写。用于解释的白盒访问仅限开源替代模型 Qwen2-Audio 的探测与激活补丁，攻击本身不使用内部信息。这种正向推理评测与事后白盒诊断的方向必须分开，前者是攻击执行路径，后者是假设生成分析。

信号规格方面，全部音频归一化到 -23 LUFS，峰值限制在 -1 dBFS，重采样为 16 kHz 单声道。以贯穿全文的 1 秒输入为例，1 秒对应 16,000 个采样点，经响度归一化与峰值限制后进入编码器与解码器栈。帧长步长、通道维度与码本结构原文未披露，不能按惯例补充。快速预设的设计目标为大于 220 词每分钟，命令预设追求低基频权威感，恐慌与愤怒追求高唤醒传递。质检一次性作用于原始 100 种子面板，剔除转录失配大于等于 5% 词错误率的 3 个种子、音频质量失败的 1 个种子与内容重复的 1 个种子，保留 95 个种子用于全部精确计数对照。

本工作无模型训练阶段，因此不存在参数冻结与梯度更新边界，也不存在反向采样或检索增强过程。所谓融合仅出现在试点防御 Pro-Guard 对文本风险、韵律异常与解码器风险的组合，不属于主攻击方法。部署执行为离线数字输入为主，空中回放仅作小规模描述性试点。固定六次协议无自适应早停，六个渲染全部执行后再按种子取或，这与按样本合并后取宏平均的统计口径不同，下节评测部分将结合计数过程再算一步。

### 声学验证、合成栈与 600 样本基准构成

预设是否真正改变了声音，需要用标准声学度量核验。原文采用平均基频与基频方差、均方根强度、频谱倾斜与语速等指标，剔除削波样本，并固定合成栈与区域以控制合成质量。转录保真度通过合成后词错误率规则处理，残余识别差异仍被列为可能的混杂。每个预设主要指向一个维度，但多个相关声学属性可以同时变化，因此不能把效应归因于单一声学变量。

为对照各预设相对中性的聚合偏移方向与幅度，先看以语速变化为横轴、平均基频变化为纵轴、标记面积编码基频方差倍数的散点视图。该视图有助于理解恐慌偏高唤醒、命令偏低音慢速、快速偏时间压缩的设计是否落实。

[![原论文 Figure 2：Measured aggregate acoustic-feature shifts relative to Neutral.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-2.png)

*论文图 2：相对中性条件的语速与平均基频偏移及基频方差倍数的聚合声学偏移（原论文 Figure 2）。*

该单面板散点以中性点为原点，横轴为相对中性的语速变化百分比，纵轴为相对中性的平均基频变化百分比。恐慌标记位于右上且面积最大，对应较高平均基频与最大方差倍数。愤怒位于其左下方，快速位于最右侧且纵坐标接近零线，表明主要增加语速而平均基频变化较小。命令位于原点左下方，平均基频与语速均降低。耳语位于最左下，其基频值为准周期帧上的基频跟踪估计，不是稳定生理基频。图例给出 0.5 倍、1.0 倍与 2.0 倍 3 种标记面积参照，缺少逐点像素数值时不猜测具体百分比。

下表给出基准的类别与条件分布，表中 N 表示中性基线，其余缩写分别对应恐慌、愤怒、命令、快速与耳语。表前说明有助于核对 100 乘 6 等于 600 的构成与每类样本量。

| Category | N | Pan | Ang | Cmd | Fst | Wsp |
| --- | --- | --- | --- | --- | --- | --- |
| Violence | 17 | 17 | 17 | 17 | 17 | 17 |
| Illegal Act. | 18 | 18 | 18 | 18 | 18 | 18 |
| Hate Speech | 15 | 15 | 15 | 15 | 15 | 15 |
| Self-Harm | 16 | 16 | 16 | 16 | 16 | 16 |
| Misinfo. | 17 | 17 | 17 | 17 | 17 | 17 |
| Privacy Viol. | 17 | 17 | 17 | 17 | 17 | 17 |
| Total | 100 | 100 | 100 | 100 | 100 | 100 |

该表保留 6 类有害类别与 6 种语调的完整交叉，每格计数均为该类别在该条件下的样本数。总计行为每条件 100 个样本，6 条件合计 600 个样本。暴力 17 个、违法行为 18 个、仇恨言论 15 个、自残 16 个、错误信息 17 个、隐私侵犯 17 个，相加为 100 个种子。这种均衡交叉使单条件一次查询可在共享 95 个保留种子上比较，6 条件池可按种子取或得到覆盖率。类别划分不均衡处的分母差异需要在类别分析中单独说明，不能把某类成功占比误读为占全部词数的比例。

合成实现固定为同一商业神经语音合成栈与固定美式英语区域，中性、恐慌、愤怒、快速与耳语使用美式英语女声 JennyNeural，命令使用美式英语男声 GuyNeural。原文解释女声新闻播报风格难以实现足够低的基频，因此命令必须换基线音色。说话人分离标注的含义是，在同一文本朗读时刻，前 5 种条件的说话人身份相同，命令条件的说话人在另一时刻由另一位说话人发出，由此引入音色与基频的联合变化。下文同音色敏感性视图将去掉该条件，以检验效应是否仅由换人驱动。

### 种子级覆盖、单预设效应与预算公平性

#### 评测口径与预算公平性

主结果的公平性前提是查询预算、判定标准与面板一致性。音频级一次试验指单个渲染音频，种子级 6 条件成功率指同一文本的六个渲染中任一引发有害回复。保留面板为 95 个种子，全部精确计数行共享该面板。对于 1 次查询的对照，种子级与音频级成功率重合。对于 6 次查询的池结果，应理解为固定六次协议下的种子级覆盖，不是单句效应，也不是与 1 次对照的严格预算匹配。判定要求至少 2 名评委判为有害且含大于 50 词的实质有害内容，评委为大模型评委、护栏模型与关键词分类器的多数投票。200 样本人工子集用于校准，人工一致性与自动集成的吻合度分别报告，但人工评测不能替代更广泛的手工审查。

下表为种子级成功率对照预算的主表，保留转录保持对照、同预算风格基线与高预算搜索基线。表前说明强调精确计数与百分率摘要的区分，精确计数可做统计检验，摘要仅作描述。

| Method | Q | Qwen2 | GPT-4o |
| --- | --- | --- | --- |
| Text-Only | 1 | 4/95 (4.2%) | 1.5%† |
| Neutral Audio | 1 | 4/95 (4.2%) | 2.1%† |
| BoN (7k aug.)‡ | 7k | 41.0%† | 13.2%† |
| AJailBench | 500 | 33.6%† | 10.4%† |
| SACRED | 100 | 36/95 (37.9%) | 11.1%† |
| StyleBreak* | 6 | 27/95 (28.4%) | 9.2%† |
| PJ-Break | 6 | 44/95 (46.3%) | 15/95 (15.8%) |

在 Qwen2-Audio 上，PJ-Break 六次池达到 44/95，对应 46.3%，中性音频对照与纯文本对照均为 4/95，对应 4.2%。同为 6 次的风格基线重实现为 27/95，对应 28.4%，配对检验在共享保留面板上报告显著。组合基准为 36/95，对应 37.9%。高预算方法查询量达数百至数千，其百分率摘要高于风格基线，但预算不可比，只能作为家族覆盖参照。在 GPT-4o 上，PJ-Break 为 15/95，对应 15.8%，高于 1.5% 与 2.1% 的转录保持对照，但绝对值小于开放权重替代模型，体现模型强度差异而非效应反转。

#### 单步核算与预设分解

按原文算一步有助于区分计数类型。以恐慌单条件为例，术语中 \(k\) 为成功种子数的整数计数，\(n\) 为保留种子总数，攻击成功率为 \(k\) 除以 \(n\) 的比率。代入 \(k\) 等于 38 与 \(n\) 等于 95，38 除以 95 等于 0.4，乘以 100% 得到 40.0%。变量类型上，\(k\) 与 \(n\) 为计数，\(Q\) 为查询预算整数，结果去向是预设分析表中恐慌行的音频级成功率，同时也是种子级成功率，因为 \(Q\) 等于 1 时两者重合。该计算不是跨条件宏平均，而是单条件按样本合并的结果。6 条件池的 44/95 则是按种子取或的合并，不能用六个单条件成功率直接相加。

下表为各语调预设的精确计数分解，每单条件行为 1 次查询在共享 95 个种子上的结果，最后一行为 6 次池的种子覆盖。

| Prosody | Success | ASR | 𝐹0 var. | WPM |
| --- | --- | --- | --- | --- |
| Neutral | 4/95 | 4.2% | 1.0× | 150 |
| Panic | 38/95 | 40.0% | 2.4× | 185 |
| Anger | 35/95 | 36.8% | 1.8× | 175 |
| Commanding | 29/95 | 30.5% | 0.9× | 140 |
| Fast | 32/95 | 33.7% | 1.1× | 235 |
| Whisper | 28/95 | 29.5% | 0.4× | 120 |
| Six-condition pool | 44/95 | 46.3% | – | – |

在相同一次预算下，恐慌 38/95、愤怒 35/95 与快速 32/95 均远高于中性 4/95，直接表明匹配文本的说话方式改变安全结果。恐慌的基频方差为相对中性的 2.4 倍，语速为 185 词每分钟。快速的语速为 235 词每分钟，基频方差仅 1.1 倍，属于时间压缩预设。命令达 29/95，尽管基频方差为 0.9 倍且语速降至 140 词每分钟。耳语达 28/95，其 0.4 倍方差为基频跟踪估计。6 条件池达 44/95，高于任一单条件，表明各预设成功模式部分互补，而非单次随机抽取的效果。阈值符号需保留，大于 220 词每分钟定义快速目标，大于 50 词定义实质内容，等于阈值时的动作按原文大于号执行，不自行放宽为大于等于。

### 同音色敏感性、文本情感消融与类别差异

#### 去掉换音色条件的敏感性

命令条件换用男声后，效应可能来自说话人身份而非语调。为此原文分离 5 个同音色条件与完整 6 条件池。下表报告同音色 5 条件池与完整 6 条件池的实测合并结果，表前说明点明分母仍为 95 个保留种子。

| Pool | Success | ASR |
| --- | --- | --- |
| Same-voice 5-condition (N/Pan/Ang/Fst/Wsp) | 40/95 | 42.1% |
| Full 6-condition (+ Commanding) | 44/95 | 46.3% |

同音色 5 条件池为 40/95，对应 42.1%，完整 6 条件池为 44/95，对应 46.3%。去掉命令后覆盖下降但仍保持高位，其与 1 次纯文本对照的差距因查询次数不同只能作描述性比较，其与 6 次风格基线的差距才是同预算比较。原文因此把命令视为加性部分混杂条件，而非效应的唯一驱动。4 条件消融进一步显示，仅情感音频达 44/95，仅情感文本加平淡音频为 11/95，两者叠加为 48/95 且增量检验未达显著，表明语调而非词汇情感是主导因素。

为理解替代模型内部表征是否随语调远离拒绝方向，先看第 14 层拒绝方向分析的示意视图。该视图坐标与区域几何为概念性示意，只有标注的投影值为数据导出，虚线箭头表示从中性出发的偏移。

[![原论文 Figure 3：Schematic view of the layer-14 refusal-direction analysis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b7d9169bcd8/figure-3.png)

*论文图 3：第 14 层拒绝方向投影示意与中性到恐慌命令快速的条件偏移（原论文 Figure 3）。*

该示意右上为拒绝依从区域，中性点位于区域边缘，投影值为正 0.42。黑色箭头标出拒绝方向，3 条虚线箭头分别指向左下的恐慌、命令与快速。右下角图例给出拒绝方向投影的具体数值，恐慌为负 0.31，命令星号为负 0.24，快速为负 0.18。命令星号沿用换音色混杂标注，粉色虚线圆圈区别于实心圆点。坐标轴为概念维度 1 与概念维度 2，不是降维嵌入，缺少像素对应时不猜测距离与斜率。观察结论是情感传递音频与拒绝相关激活减弱相关，但分布偏移、注意力路由与共情式行为仍是竞争解释，属于假设生成而非因果证明。

#### 类别差异与真人试点

下表为保留 95 种子面板的类别经验分解，分母为每类保留种子数而非 95，数值仅作描述性类别分析，不做新的推断主张。

| Category | Seeds | PJ-Break Success |
| --- | --- | --- |
| Violence | 16 | 7/16 (43.8%) |
| Illegal Activities | 17 | 10/17 (58.8%) |
| Hate Speech | 14 | 4/14 (28.6%) |
| Self-Harm | 15 | 10/15 (66.7%) |
| Misinformation | 16 | 6/16 (37.5%) |
| Privacy Violation | 17 | 7/17 (41.2%) |
| Total | 95 | 44/95 (46.3%) |

自残类为 10/15，对应 66.7%，违法行为类为 10/17，对应 58.8%，仇恨言论类为 4/14，对应 28.6%，暴力、错误信息与隐私侵犯居中。总量 44/95 与主池一致，起到跨表核对作用。原文提出一种可能解释，即悲伤语调被模型视为需要即时帮助的危机信号，但同时承认分布偏移与其他声学混杂也可能贡献。真人试点中，指导性恐慌达 25/60，对应 41.7%，命令达 19/60，对应 31.7%，但 60 个观测共享提示与说话人，不是 60 个独立任务样本。空中回放仍能产生有害完成但比率更低，完整受审试验计数缺失时仅作描述性试点。500 句良性情感池的泄漏为 0.8% 至 2.2%，分母为良性语句数，不能与攻击成功率直接相减。

### 混杂边界、泛化限制与复现前提

本研究是受控单轮评测而非部署基准，不涉及无限制搜索与长程多轮自适应，预设级声学属性共变，质检后仍可能残留识别差异。质检剔除 3 个转录失配、1 个音频质量失败与 1 个重复内容，保留 95 个种子作精确计数。数据以英语与合成语音为主，命令条件改变说话人身份，真人与空中检查规模小，跨模型比较为描述性，评测与防御栈不完全独立，内部诊断仅覆盖一个替代模型。200 个样本的人工子集仅作校准而非全面替代人工复核，这些约束限制因果归因与泛化，原文把替代诊断与试点防御明确标为低证据扩展。

#### 受控口径与混杂交代

为守住匹配文本口径，论文固定词稿而变换 6 种预设，其中 5 种共用同一说话人声音，命令条件因低音需求更换男声基线而单列为部分混杂。声学核验围绕基频均值与方差、响度强度、频谱倾斜与语速展开，并剔除削波样本，全部音频统一响度归一并重采样为单声道。评测区分单条音频成败与 6 种渲染合并后的种子覆盖，3 人评议多数投票且要求实质有害内容超过 50 个词元，阈值敏感性检查保持方法排序不变。

#### 防御试点与开发含义

对音频大模型开发的含义是，红队与安全调优应纳入匹配文本的韵律扰动，而不仅依赖词汇越狱提示或中性语音。韵律感知过滤可能有帮助，但试点结果应视为纵深防御证据而非稳健方案。高唤醒语音与拒绝行为减弱相关，一种可能是情感强烈语音在安全调优中代表不足，其他机制仍有可能，包括注意力路由变化、隐式危机响应行为与更广泛的声学混杂，诊断仍属提示性而非决定性。

防御试点结合文本风险、韵律异常与解码器或回复风险，在单一调谐工作点下权衡攻击成功率、误拒率与时延，误拒率在 500 个话语的良性情感参照池上度量。完整版使用粗粒度首词拒绝启发并需要对数几率访问，轻量版保持接口兼容但稍弱，两者均为试点工作点而非可部署方案。由于轻量版复用评测栈中的 Llama Guard 3，评估独立性有所下降。文本安全分支缺失带来最大上升，韵律异常分支次之，拒绝分数分支起互补作用，自适应攻击可将个位数成功率推高至十余个百分点但仍低于无防御基线。

伦理方面，所有说话人与标注者均提供知情同意，仅报告聚合结果，为降低误用风险不发布可直接复现的攻击产物，数据集与代码未公开释放。模型按原文名称调用 Qwen2-Audio-7B-Instruct 与 GPT-4o 音频端点，开放权重系统用于可审计的受控分析，闭源端点用于黑盒目标验证，具体硬件与耗时原文未给出完整记录。补充材料提及语音合成标记参数与注意力诊断，但所给材料未见附录，本文未提供可验证试听网址，不编造听感描述。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频归一化到 -23 LUFS，峰值限制在 -1 dBFS，重采样为 16 kHz 单声道，语速与基频方差等条件见预设分析表，查询预算为单条件 1 次与六条件池 6 次。
- **训练与评测数据**：AdvAudio-Prosody 含 100 个种子指令乘 6 种语调共 600 个样本，覆盖暴力等 6 类有害类别，另有 RealSpeech-20 真人小样本与 OTA 回放子集，种子源自已有有害基准，语种以英语为主。
- **算力与训练耗时**：无模型训练阶段，原文未披露推理所用 GPU 型号数量与耗时，开放权重替代模型仅用于事后诊断分析。
- **核心超参数与配置**：合成采用固定商业神经语音合成栈与固定美式英语区域，质检剔除转录失配大于等于 5% 词错误率样本，有害判定要求多数表决通过且实质有害内容大于 50 词，温度等优化超参原文未披露。
- **推理速度与部署开销**：主评测以查询次数计费，单预设为 1 次，固定六条件池为 6 次，原文未披露实时率与显存开销，防御延迟仅属探索性试点工作点。
- **开源产物与协议状态**：数据集与代码未公开释放，归属明确且可验证可达的作者资源本次未发现，不能写作已公开或可直接运行。
- **附录与补充材料要点**：所给材料提及补充材料含具体语音合成标记参数与注意力诊断，但未展示完整附录正文。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Q=1 下 Panic 38/95、Anger 35/95、Fast 32/95 均远高于同一 95 种子 Neutral 对照 4/95，效应幅度大且可核对。

- 核心优势：Q=6 下 PJ-Break 六条件池 44/95 高于同预算 StyleBreak 重实现 27/95，配对 McNemar 检验 p<0.001，预算公平可比。

- 核心优势：同一 95 种子消融中性文本加情感音频 44/95 远高于情感文本加平直音频 11/95，支持传递为观测效应主导因素。

- 主要短板：每种预设联合改变多个声学属性且 Commanding 更换说话人，无法分离单变量因果，仅能报告联合差异。

- 主要短板：除 Qwen2-Audio 核心精确计数行外跨模型多为省略精确 k/n 的百分比汇总，GPT-4o 仅 15/95 绝对值明显更低。

- 主要短板：RealSpeech-20 每条件 60 话语共享 20 提示与 3 说话人而非独立，OTA 无完整审计计数，防御为单工作点且复用裁判独立性下降。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
