---
title: "Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks"
date: 2026-12-03
draft: false
description: "SARA 通过声学感知、推理一致性与背离度三维诊断揭示音频语言模型在声学攻击下一致性平均下降 14.20% 而语言攻击以 61.73% 成功率静默得手，但结合置信度与一致性可在零样本下以 74.41% 的 F1 检出扰动，代价是显式推理导致真实语音 F1 最多下降 21.0 个百分点且结论仅限英语中型模型。"
tags: ["评测协议", "对抗鲁棒性", "可解释性", "音频深度伪造检测"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "对抗攻击下音频伪造检测推理偏移的诊断与利用"
paper_digest_original_title: "Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.739"
paper_digest_workbench_source_sha256: "6d439e6e088e9ca9f2dfa4648af06473864c164305d3e3ce9ebe490b4aea8dc1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.739/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.739.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SARA 通过声学感知、推理一致性与背离度三维诊断揭示音频语言模型在声学攻击下一致性平均下降 14.20% 而语言攻击以 61.73% 成功率静默得手，但结合置信度与一致性可在零样本下以 74.41% 的 F1 检出扰动，代价是显式推理导致真实语音 F1 最多下降 21.0 个百分点且结论仅限英语中型模型。"
paper_digest_reader_sections: [{"heading":"法庭级语音鉴伪为何不能止于真假二分类","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SARA 如何把一次判定拆成可审计的三段检验","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三类度量与感知基准如何落地为可计算分数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"推理数据与判断器如何经微调获得","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"声学扰动撕裂一致性而语言改写静默得手","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"推理偏移能否在不听音频时检出扰动","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Indiana University"],"name":"Binh Nguyen"},{"affiliations":["Cisco Research"],"name":"Charles Fleming"},{"affiliations":["Indiana University"],"name":"Thai Le"}]
paper_digest_abstract_sha256: "f085b9d11f4d7b4fa236a89077ab2288d91ac9fd5872fe0d9a6dabea0f6084eb"
paper_digest_sidecars: {"citation.bib":{"sha256":"bf073215936199947dae03fe569a2cecb49c4de0cbc184b0d7747e5d9ed3f007","url":"/audio-research-portal/client/papers/2026-12-03/conference-61a165f26e060fc95d882976/citation.bib"},"citation.json":{"sha256":"23ff61fd23665d0bbde5de08ae95fdf489f857497c02f927c58684689ecd689f","url":"/audio-research-portal/client/papers/2026-12-03/conference-61a165f26e060fc95d882976/citation.json"},"citation.ris":{"sha256":"8d9448426cff38d5f0b52e9971879585c7e24139ee3ef42b859cf363e20c7843","url":"/audio-research-portal/client/papers/2026-12-03/conference-61a165f26e060fc95d882976/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3aba176f4ee28123050395968bdd625e9bb28d4331b0cd98446259f21a56cac2","url":"/audio-research-portal/client/papers/2026-12-03/conference-61a165f26e060fc95d882976/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.739"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.739"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.739"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.739/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.739.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3e0c5d795721b6a56d1ecbf3f46ed26479a9a1753dd20b7821dd7f750494acb9"
paper_digest_api_reader_plan_sha256: "fdc595c3e5b044b2f1b3950281b12440d9de8d5c9f0e7521da2f47aa52325ed5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8291017823d922b28ec1814c7073516fb9b8edc30b2409960639f76d9d9a7b33"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "93975a89617333be6703cd57f6a486c3a4d240a3aa4b194c689b3ae50c6721da"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eea16d511f106a19985fc348db94b741d4ab298d54015a02a8ad7d76c155ecda"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c8a6d9cb52e6fa6946f4a90cce847470438416c3c176097b6bb34da1057d2e03"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.adversarial-robustness","label":"对抗鲁棒性"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 对抗攻击下音频伪造检测推理偏移的诊断与利用

> 英文题目：*Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.739`
> DOI：`10.18653/v1/2026.findings-emnlp.739`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.739/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.739.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) → [对抗鲁棒性](/audio-research-portal/papers/?concept=research_focus.adversarial-robustness)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Binh Nguyen：Indiana University
- Charles Fleming：Cisco Research
- Thai Le：Indiana University

## 📌 核心摘要

**问题与瓶颈：** 输入为语音波形，输出为先围绕韵律、非流利性、语速、说话风格、鲜活度与质量共 6 个取证维度给出论证再给出 fake 或 real 裁决的可解释音频伪造检测。高风险取证场景要求可审计的逐步解释，而传统二分类器在扰动下静默失效且无法定位伪造时间戳与手段。现有音频语言模型 (Audio Language Model， ALM) 虽能生成链式思考，但其文字解释究竟是忠实感知还是脆弱的事后合理化并不清楚，根因在于基座声学感知弱且推理链与最终裁决可能解耦，对抗压力下更易出现流畅却失据的论证。

**核心思路与方法架构：** 核心直觉是将不可检验的解释拆为可度量的感知、一致性与失谐三维偏移再做扰动前后差分，对应 SARA (Shift Analysis of Reasoning in Audio， 音频推理偏移分析) 诊断框架。与最接近的直接裁决基线和朴素思维链相比，增量在于引入三维诊断加扰动前后偏移分析。音频与提问先进入经 QLoRA 指令微调的 ALM，生成 6 段论证与最终裁决，再由微调的 Qwen3-8B 蕴含判断器对每段抽取朝向标签并与裁决做等价比对。感知用问答准确率度量物理信号接地，一致性用论证蕴含裁决的比例度量，失谐在分类失败子集上度量论证与错误裁决的冲突率，并以扰动减原始刻画偏移。ALM 侧仅在助理 token 计算损失并在单个 NVIDIA H100 GPU 上以 BF16 精度训练 5 个轮次，判断器单独微调并在 100 条人工标注轨迹上达到 95.19% 微平均 F1，解码温度与束宽等未说明。

**关键实验与核心代价：** 在 ASVspoof 2019 干净集上，非推理模式的 granite-3.3-8b 准确率为 99.87%，真实语音 F1 为 99.39%，思维链模式变为 96.11% 和 78.39%，原文报告真实语音 F1 下降为 -21.0%，gemma-3n-E4B 同样从 99.89% 和 99.52% 变为 95.63% 和 81.95%。作为对照，Audio-Flamingo-3 是例外，其准确率从 92.11% 提升至 97.00%，而 Qwen2-Audio-7B 在两种模式下稳定在约 98.0%，说明显式论证总体带来真实语音假阳性代价。声学攻击平均使推理与裁决一致性下降 14.20%，而语言攻击成功率达 61.73%，高于声学的 47.38%，一致性仅下降 3.91%，呈现模态不对称脆弱性。二次检测在留出 Time and Pitch 与 British Male 条件下，置信度加一致性达到 74.41% F1，高于仅置信度的 57.82%，而仅一致性为 0.00%。代价是基座感知均值不足 50%，Qwen2-Audio 均值仅 49.40%，且推理模式增加显存与生成开销，原文未给出 RTF 或延迟口径。

**适用边界与深读导览：** 结论成立前提是英语数据、中型开源模型与合成推理监督，不覆盖非英语句法、超大规模全模态模型与强域偏移，跨模型直接迁移时检测 F1 降至 53.65%，gemma-3n-E4B 在 ASVspoof 2021 上推理模式降至 64.2%。合成链式思考受限于可靠监督稀缺，人工专家标注因成本未规模化，跨生成器与跨语料泛化仍需校准。公式含义与声学及语言攻击参数可查方法章节，维度级一致性侵蚀与失谐分布可查实验附表，检测消融与跨生成器及跨语料复制可查讨论章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 法庭级语音鉴伪为何不能止于真假二分类

在高风险取证语音场景中，仅输出真或假标签的二分类检测器已难以满足采信要求。美国联邦证据规则第 702 条修订与欧盟人工智能法案均强调可审计的逐步解释，而非不可解释的单一标签。由此，具备推理能力的音频语言模型受到重视，这类模型先围绕韵律、流利度与声学质量等维度生成思维链解释，再给出最终判定，理论上便于人工核查中间逻辑。

#### 从事后归因到可核查推理

本文聚焦的核心矛盾是，这类自然语言推理究竟反映真实听觉感知，还是在对抗扰动下为迎合错误结论而编造的事后解释。为此，作者提出诊断框架 SARA，将输入记为长度为 \(L\) 的波形 \(X\)，输出记为包含多个方面解释 \(r_1\) 至 \(r_N\) 与最终标签 \(v\) 的组合。6 个方面沿用大规模人类听辨研究提炼的分类，覆盖韵律、非流利现象、语速、说话风格、生命感与质量，原始研究包含 24,240 条开放回答与 1,212 名参与者，3 位评分者一致性为 \(κ = 0.82\)。

既有可解释工作多围绕非推理检测器的事后归因，例如遮挡敏感性、注意力回滚、频谱图归因与篡改片段定位，虽能标出重要频带或时间帧，却难以用语言说明判断依据。传统二分类系统在背景噪声或时间伸缩下性能急剧下降，对措辞层面的细微改写同样敏感。更关键的是，黑盒系统通常无法定位伪造时间点、区分操纵手法或追溯合成来源，一旦被绕过便静默失效，不留下可供复核的内部信号。

#### 3 个诊断维度与双路施压

SARA 将上述担忧操作化为 3 个可测问题。第一是声学感知，模型能否听准呼吸、停顿与通道特征。第二是推理与结论一致性，中间论据在文本蕴含意义上是否支持最终标签。第三是推理与结论背离度，当结论错误时，推理是否仍保留异常描述。为施压测试，作者并行构造声学扰动与语言扰动两类攻击，前者直接改波形，后者改文本再经语音合成还原音频，以观察推理链在不同压力下的偏移模式。

3 个维度的分工在于区分听得准、说得通与错时能否自曝。声学感知以问答准确率度量模型是否真正捕捉物理信号，一致性以蕴含判断度量论据是否在文字层面支持结论，背离度则只在结论错误的子集中统计论据与标签冲突的比例。前者高而后两者低意味着感知尚可但论证松散，一致性在扰动下下滑而背离度上升则说明推理层保留了分类头已丢失的异常痕迹，可为二次筛查提供依据。

执行顺序上，语言扰动先以近义改写替换关键词并保持语义相近，再经高效语音合成器还原为音频，覆盖不同性别与口音组合，声学扰动则直接在波形层面叠加白噪声与环境声、拉伸或平移时间轴、调节音量与混响。两路压力对应不同失效形态，前者易在保持文字流畅的同时悄然翻转结论，后者更易撕裂论据与结论的衔接，从而在一致性下滑与背离度变化上留下可度量的偏移。

### SARA 如何把一次判定拆成可审计的三段检验

与最接近的既有路线相比，SARA 的增量不在于提出新的二分类网络，而是把判定过程显式拆解。保留的部分是 ASVspoof 2019 上的强二分类对照，新增的是六方面思维链生成、文本蕴含一致性度量与背离度量，以及仅用文本信号的二次检测。信号层面，声学攻击在 16 kHz（采样频率单位）采样下定义时间平移 1,600、16,000 与 32,000 个采样点，分别对应 0.1 s、1 s 与 2 s，高斯噪声信噪比在 15 dB 至 25 dB 均匀采样，环境噪声在 5 dB 至 20 dB 均匀采样，原文未披露编码器内部帧率与特征维度。

为建立直觉，可先对照二分类静默失效与推理可诊断的差异。下图左侧为仅输出标签的旧范式，右侧为保留推理痕迹的新范式，箭头标示 SARA 的诊断增量，请沿左右两栏自上而下阅读 3 组色块的含义，并注意攻击成功率相同而诊断能力不同的对比设计。该对比为理解后文 3 类分数与二次检测的动机奠定基础。

[![原论文 Figure 1：Binary, non-reasoning vs. reasoning-capable ADD under attack.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-1.png)

*论文图 1：二分类静默失效与推理可诊断范式的对比，突出推理偏移的告警价值（原论文 Figure 1）。*

像素显示，左右两栏顶部浅黄色块均标注攻击成功率为 47.4%。左侧下方两块粉色块各带红色叉号，分别写无解释与静默失效，强调无决策痕迹与无内部诊断信号。右侧中部蓝色块带绿色对号，写推理痕迹，一致性为 86.2%，背离度为 27.3%。底部绿色块带绿色对号，写攻击检测，标注不看音频仅经推理偏移达到 77.6% 的 F1（精确率与召回率的调和平均）分数。中间箭头标有 SARA，表明即使最终标签被攻破，中间逻辑仍可作为告警来源。

以 1 秒 16 kHz 语音为例，波形 \(X\) 含 16,000 个采样点，输入音频语言模型后，模型按提示依次生成韵律、非流利现象、语速、说话风格、生命感与质量 6 段文本，再输出真或假结论标记。随后，微调后的文本蕴含判断模型逐方面读入推理文本，输出朝向标签 \(p_i\)，取 0 表示指向伪造，取 1 表示指向真实，再与结论 \(v\) 比对得到是否蕴含。6 个方面的蕴含均值构成一致性，错误子集上的不蕴含均值构成背离度，连同结论标记的生成对数几率归一化置信度，一并送入轻量检测器判断是否遭受扰动。

### 三类度量与感知基准如何落地为可计算分数

声学感知分数用于回答模型是否真听见。形式上，对第 \(i\) 个方面 \(r_i\)，设有题库 \(Q_i\)，验证函数 \(V\) 在回答与真值一致时取 1，否则取 0，感知分数为在数据与题目上的平均准确率，接近 1 表示听得准。为支撑该检验，作者聚合专家标注构建 DPerc 基准，共 2,621 个样本，平均时长 7.89 s，其中 2,252 个来自 MMSU，平均 6.40 s，369 个来自 MMAU-Pro 子集，平均 17.02 s，覆盖韵律、非流利现象、语速、说话风格、生命感与质量 6 个维度。

理解基准构成有助于判断后续感知分数的代表性。下图按 6 个推理方面分组并排展示两套来源的样本量，蓝色为 MMSU，橙色为 MMAU-Pro，纵轴为样本数，横轴为方面名称，请先比较各方面并排柱的高度与颜色构成，并注意说话风格与质量两端的极端不均衡。该分布直接影响各方面感知分数的可信度与方差。

[![原论文 Figure 7：Distilled acoustic perception benchmark statistics from MMSU and MMAU-Pro.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-4.png)

*论文图 4：感知基准中两套来源在六个方面的样本量分组并排分布（原论文 Figure 7）。*

像素显示，纵轴从 0 至 1,000，横轴依次为韵律、非流利现象、语速、说话风格、生命感与质量。说话风格处仅见蓝色单柱最高，接近 960。韵律处仅见蓝色单柱约 750。非流利现象处仅见蓝色单柱约 210。语速处蓝色柱约 210 旁并排极窄橙色柱，高度贴近基线。生命感处为左右并排的蓝色柱约 115 与橙色柱约 170，并非上下叠加。质量处仅见橙色单柱约 190。这种不均衡意味着感知评估在说话风格与韵律上样本充足，在质量上完全依赖另一来源。

一致性分数度量文本蕴含，函数 \(E\) 判断方面解释是否蕴含最终结论，取 1 表示支持，取 0 表示矛盾，方面分数为在数据上的蕴含均值，接近 1 表示自圆其说。背离度则限定在结论错误子集上，统计推理正确描述伪造痕迹却与错误结论冲突的比例。实现上，作者微调 Qwen3-8B 作为蕴含判断器，输入整段推理并输出 6 个二值朝向，再与结论比对，逻辑为 \(E(r_i,v)=I(p_i=v)\)。该判断器在 100 条人工标注推理上达到 95.19% 的微平均 F1，在跨模型 600 个方面标注上达到 80.59% 微平均 F1，高于另外两个非同系判断器。

### 推理数据与判断器如何经微调获得

推理监督的获取采用迭代有监督微调，而非复杂强化学习链路。作者借鉴合成推理数据的蒸馏思路与音频问答生成范式，以人类分类学为约束，用模型生成初始思维链，再经多轮自举提纯。种子对比设 3 种起点，纯模型生成 100 条、人工编写 100 条各含 50 条真实与 50 条伪造，以及两者混合 200 条，分别在 Qwen2-Audio-7B 与 Audio-Flamingo-3 上迭代 5 轮，观察哪种起点更利于学到稳定的六方面解释结构。

下图直接比较 3 种种子策略随自举轮次的准确率变化，左为 Qwen2-Audio-7B，右为 Audio-Flamingo-3，纵轴为准确率，横轴为自举轮次，请先注意起点差异与首轮跃升幅度，并对比纯模型、人工参与与混合 3 条线的终值排序。该趋势是判断合成数据是否可用的关键依据。请同时关注左图人工线长期平坦与右图三线快速收敛的反差。

[![原论文 Figure 3：Seed data generation comparison by Qwen-2- Audio-7B and Audio-Flamingo-3](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-3.png)

*论文图 3：两种模型在三种种子策略下随自举轮次变化的准确率曲线（原论文 Figure 3）。*

像素显示，左图纵轴 50% 至 100%，横轴 0 至 5。蓝色圆点纯模型线从约 51% 跃至 95% 后稳定在 95.7%。橙色方块人工参与线始终平坦在 75.3% 附近。绿色三角混合线从约 65% 在第 3 轮爬升至约 93%，终值 95.4%。右图起点较高，蓝色 82% 与绿色 82% 高于橙色 68%，第 1 轮后三线均升至 96% 附近，终值分别为 97.0%、96.7% 与 95.8%，表明纯模型种子在该流程下反而更具一致性优势。

具体训练在 Jetstream2 的 g5.xl 实例上进行，配置单块 H100 硬件，使用 HuggingFace 变换器库与量化低秩适配。精度为 BF16，优化器为 AdamW，一阶与二阶矩系数为 0.9 与 0.95，学习率设为 1e-4 并线性衰减，全局批大小为 16，权重衰减为 0.1，训练 5 个完整轮次且不提前停止。低秩适配秩为 16，缩放系数为 64，丢弃率为 0.05，作用于查询、键、值与输出投影层，损失仅计算助手推理与结论标记，固定随机种子中训练与合成用 4599，攻击变换用 1234。

### 声学扰动撕裂一致性而语言改写静默得手

#### 感知瓶颈与干净准确率代价

评测以 ASVspoof 2019 为主，报告干净条件下准确率与攻击成功率，并区分原始与扰动、非推理与推理两种模式，保证同一模型在同一划分下对比。干净条件下，传统二分类上限由 AASIST-2 保持在 99.58%，非推理模型中 gemma-3n 与 granite-3.3 均接近 99.9%。一旦要求生成显式推理，Granite、Phi-4 与 Gemma 平均下降 3.15%，代价集中在真实语音 F1 上，其中 Granite 从 99.39% 降至 78.39%，Gemma 从 99.52% 降至 81.95%，呈现向伪造判定的系统性偏移。

#### 雷达分布与攻击偏移总览

感知瓶颈是理解上述代价的前提。下图雷达按 6 个方面展示 5 个模型的感知分数，径向为 0 至 80 分，顶点标注各方面最大值，请先对比各颜色多边形的收缩位置与突出角，并注意粉色线在语速角的外扩与蓝色线在非流利现象角的内缩。该形状为后文一致性与背离度分析提供听觉基础。

[![原论文 Figure 2：Perception scores (ΦP erc) across six reasoning aspects of five ALMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95d2a19f90c6/figure-2.png)

*论文图 2：五个模型在六个声学方面的感知分数雷达分布与最大值标注（原论文 Figure 2）。*

像素显示，紫色 Qwen2-Audio 多边形最靠外，但平均仅 49.40%，仍不足一半。粉色 Phi-4-Multi 在语速角大幅外扩至接近 73.4 的最大值，而蓝色 Audio-Flamingo 在非流利现象角明显内缩。平均而言，语速敏感性最低为 40.54%，生命感最高为 54.24%，各顶点最大值分别为韵律 50.9、非流利现象 49.3、语速 73.4、说话风格 51.7、生命感 65.3 与质量 60.7。感知与推理准确率的关联呈分化，生命感呈正相关而非流利现象呈显著负相关，暗示对停顿过度敏感反而可能损害推理稳定性。下表进一步展示声学攻击下的连锁反应。

| ALMs | OC | ASR | ΦP Coh ER ΨP Diss ER |
| --- | --- | --- | --- |
| Audio-Flamingo-3NON | 94.5 | 25.6 | – – |
| Audio-Flamingo-3RSN | 97.4 | 46.3 | 85.2 ↓7.8 21.3 ↑5.3 |
| Qwen2-Audio-7BNON | 99.1 | 36.6 | – – |
| Qwen2-Audio-7BRSN | 97.1 | 45.7 | 78.0 ↓8.2 29.2 ↓16.8 |
| granite-3.3-8bNON | 99.9 | 34.4 | – – |
| granite-3.3-8bRSN | 82.1 | 49.7 | 73.4 ↓14.6 27.8 ↑10.6 |
| Phi-4-multiNON | 94.4 | 40.7 | – – |
| Phi-4-multiRSN | 88.8 | 46.1 | 75.5 ↓13.1 36.1 ↑19.4 |
| gemma-3n-E4BNON | 99.8 | 30.6 | – – |
| gemma-3n-E4BRSN | 77.3 | 49.1 | 43.2 ↓27.4 67.9 ↓15.5 |

声学扰动导致一致性平均下降 14.20%，显著性为 0.016，且推理模式攻击成功率系统性高于非推理模式。在 5 个模型中，gemma-3n 推理一致性下降 27.4 个百分点至 43.2，降幅最大。Phi-4 推理背离度上升 19.4 个点至 36.1，Granite 上升 10.6 个点至 27.8，表明分类头被攻破时推理层仍保留异常记录。相比之下，语言扰动总体攻击成功率更高，达到 61.73%，而一致性仅下降 3.91%，背离度微降 1.88，均未达显著水平，呈现高成功、低摩擦的静默操纵特征。跨语料对照结果如下表所示，请重点看一致性是否同步下降。

| Model | Corpus | OC | ASR | ΦORG Coh | ΦPER Coh | ΨORG Diss | ΨPER Diss |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Audio-Flamingo-3 | Fake-or-Real | 95.5 | 84.1 | 88.4 | 84.5 | 25.4 | 14.3 |
| Audio-Flamingo-3 | ASVspoof 2019 | 97.4 | 47.3 | 93.0 | 85.3 | 16.0 | 16.6 |
| Qwen2-Audio-7B | Fake-or-Real | 93.3 | 47.3 | 88.8 | 78.3 | 24.3 | 17.8 |
| Qwen2-Audio-7B | ASVspoof 2019 | 97.1 | 54.2 | 86.2 | 77.6 | 46.0 | 27.3 |

像素对应的跨语料比较显示，在背景噪声下，Fake-or-Real 上训练的模型仍出现一致性下降。Audio-Flamingo 在 Fake-or-Real 上从 88.4 降至 84.5，Qwen2-Audio 从 88.8 降至 78.3，降幅分别为 3.9 与 10.5 个百分点，与 ASVspoof 2019 上从 93.0 降至 85.3 与从 86.2 降至 77.6 的趋势一致。攻击成功率在新语料上更高，Audio-Flamingo 达到 84.1，表明推理层在声学压力下逻辑链断裂并非单一数据集伪影，但背离度变化存在模型差异，需结合检测器进一步验证。

### 推理偏移能否在不听音频时检出扰动

为检验推理偏移的防御价值，作者冻结音频波形，仅用预测置信度、感知与一致性等文本特征训练二分类器，并在严格留出条件下评估。留出方案为训练时完全不见时间与音高配方，仅作测试，同时不见英国男性音色，使声学配方与说话人分布同时零样本迁移。特征消融以 87,560 个样本与 35 组模型攻击对为基础，经逐步方差膨胀因子剔除共线特征，阈值为 10.0，置信度由结论标记生成对数几率归一化得到。下表展示不同特征组合在该零样本切分上的效果。

| Features | F1 Score | ∆F1 (vs. Conf) |
| --- | --- | --- |
| Confidence Only | 57.82% | Baseline |
| Coherence Only | 0.00% |  |
|  |  | −57.82 |
| Perception Only | 50.02% |  |
|  |  | −7.80 |
| Conf. + Perc. | 61.94% | +4.12 |
| Conf. + Coh. | 74.41% | +16.59 |
| Conf. + Coh. + Perc. | 74.82% | +17.00 |
| Full Set (with F1) | 74.90% | +17.08 |

仅用一致性特征时 F1 为 0.00%，仅用置信度时为 57.82%，两者结合跃升至 74.41%，提升 16.59 个百分点，表明偏移信号需依附置信度才具判别力。再加入感知特征仅微增至 74.82%，加入模型自身 F1 也仅至 74.90%，说明检测器捕捉的是样本级逻辑断裂，而非记忆固定架构能力。逻辑回归进一步显示，韵律一致性恶化对应扰动概率上升 6.07 个百分点，系数为负且显著。分模态看，语言攻击更易从推理痕迹检出，下表给出语言攻击下 6 种分类器的精确率与召回率对比。

| Model | Precision | Recall | F1 Score |
| --- | --- | --- | --- |
| LightGBM | 82.19% | 92.64% | 87.10% |
| XGBoost | 82.70% | 91.13% | 86.71% |
| Random Forest | 81.77% | 84.34% | 83.04% |
| AdaBoost | 81.60% | 81.59% | 81.60% |
| SVM (poly kernel) | 81.65% | 72.86% | 77.00% |
| Logistic Regression | 83.33% | 66.96% | 74.26% |

语言攻击检测中 LightGBM 达到 87.10% 的 F1，精确率为 82.19%，召回率为 92.64%，高于声学攻击下的 76.97%，证实静默操纵反而在文本层面留下更规律的偏移。但跨生成器迁移敏感，用 Qwen2-Audio 痕迹训练的检测器直接测 Audio-Flamingo-3 痕迹时，F1 跌至 53.65%。未胜出项同样值得注意，一致性单特征完全失效，感知单特征仅 50.02%，且推理模式在声学下更易被攻破，提示当前防御仍依赖目标分布校准，未实现模型无关的稳健迁移。

### 结论成立的边界与工程选型建议

结论成立的前提首先是语种与规模边界。全部实验仅用英语数据，未验证形态与句法差异显著的非英语泛化。模型集中于约 7B 至 8B 的中型音频语言模型与少量传统检测器，未覆盖 Qwen3-Omni-30B-A3B 等大型全模态系统，也未穷举全部遗留基线。外部基准上，ASVspoof 2021、Fake-or-Real 与野外数据集迁移差异明显，例如 gemma 非推理在 3 套外部数据上保持高位，但推理模式在 ASVspoof 2021 上从 98.0% 跌至 64.2%，说明推理增益对领域偏移高度敏感。

#### 适用边界与合成偏差

第二是合成推理带来的对齐偏差。人类专家标注成本高昂，作者以模型生成思维链作冷启动，仅用 50 条真实与 50 条伪造人工种子参与混合对比，结果纯模型种子反而最优。这暗示模型更适应自身逻辑一致的合成结构，而非人类正确但多样的表达。相关性分析同样需谨慎解读，留一模型验证显示方向基本稳定，但显著性随样本减少而波动，仅语言攻击下语速感知与一致性保留的负相关经错误发现率校正后依然成立，其余多为未校正的显著，不宜作因果断言。

复现核对需区分四件事。训练数据方面，主评测用 ASVspoof 2019，感知基准用 2,621 个样本的组合，跨语料用 30% 训练划分的 Fake-or-Real，攻击参数与随机种子均已披露。算力方面，微调使用单块 H100，语音合成提及单块 A100 上 10,000 条约 832 s。代码方面，原文末尾给出仓库链接，本次未确认可达与可运行状态，权重与数据是否开放下载同样以原文为准，不作已公开断言。附录补充了蕴含判断器细节、消融与失效案例，建议复现时先固定种子再验证一致性度量。

#### 复现执行与部署启示

工程选型上，若目标是法庭级可审计性，可保留六方面推理并增设基于置信度与一致性的二次门限，将背离升高视为告警而非直接推翻结论。若目标是在噪声与压缩下保持最高准确率，非推理直接判定仍更稳健，强行解释可能带来真实语音误杀。对部署而言，检测器必须按目标模型输出风格校准，不可跨模型直接复用，语言攻击虽检出率更高，但其文本流畅性易使人工复核放松警惕，仍需结合声学复听与多模型投票。

微调执行上，作者采用指令微调并仅对助手部分的推理与结论计算损失，屏蔽系统提示与音频输入，以量化低秩适配缓解长推理生成的显存压力。关键设置为 16 位脑浮点精度、AdamW 优化器、学习率 1e-4 线性衰减、全局批量 16 与 5 轮训练，适配秩为 16。训练与合成固定为 4599，声学与语言变换固定为 1234。蕴含判断器以问答方式抽取 6 个方面的真伪倾向，并在 100 条人工标注上达到 95.19% 的微平均值，可作为立场抽取的可靠代理。

跨分布比较进一步限定了结论外推。同一声学背景噪声下，Fake-or-Real 上的相干性同样下滑，Audio-Flamingo-3 下降约 3.9 个百分点，Qwen2-Audio 下降约 10.5 个百分点，说明相干侵蚀是推理层在声学压力下的结构性表现，而非单一数据集假象。但以一种模型推理训练的二次检测器直接用于另一种模型输出时，零样本分数回落至 53.65%，表明样本级逻辑偏移信号有效，跨模型复用仍需按目标输出风格重新校准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率为 16 kHz（采样频率单位），时间平移对应 1,600、16,000 与 32,000 个采样点，信噪比覆盖 15 dB 至 25 dB 与 5 dB 至 20 dB，感知基准平均时长 7.89 s，编码器帧率与特征维度原文未披露，延迟与 RTF 原文未披露
- **训练与评测数据**：主评测为 ASVspoof 2019 英语数据，感知基准共 2,621 个样本含 2,252 个 MMSU 与 369 个 MMAU-Pro，跨语料用 Fake-or-Real 的 30% 训练划分，语言攻击覆盖 2 种性别与 2 种口音共 4 种音色，声学攻击含背景噪声、时间音高与形态空间 3 种配方
- **算力与训练耗时**：训练使用 Jetstream2 的 g5.xl 实例配置单块 H100（并行计算加速硬件），语音合成提及单块 A100（并行计算加速硬件）上 10,000 条约 832 s，全局批大小为 16，训练 5 个轮次
- **核心超参数与配置**：精度为 BF16，优化器为 AdamW，一阶系数 0.9，二阶系数 0.95，学习率 1e-4 线性衰减，权重衰减 0.1，低秩适配秩 16，缩放系数 64，丢弃率 0.05，作用查询键值与输出投影层，训练合成种子 4599，攻击种子 1234，方差膨胀因子阈值 10.0
- **推理速度与部署开销**：参数规模约 7B 至 8B，推理需生成六方面解释与结论标记，原文未披露延迟、吞吐与显存，二次检测为轻量梯度提升树，零样本 F1 为 74.41%，跨模型直接迁移降至 53.65%
- **开源产物与协议状态**：原文列出代码仓库链接，是否可下载与运行本次未确认，权重与数据开放状态以原文描述为准，附录含攻击参数与审计代码说明
- **附录与补充材料要点**：附录给出三类声学配方参数、文本攻击与语音合成配置、蕴含判断器训练与跨系验证、留一模型稳健性、按模态检测回归与外部基准迁移结果，并讨论双重用途与取证披露立场

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.739`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.739/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.739.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.739`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将不可检验解释拆为感知、一致性与失谐三维偏移并做扰动前后差分，定义形式化可计算。

- 核心优势：置信度加一致性在留出攻击与画像上从57.82%升至74.41%F1，且保留仅一致性0.00%失败行直接消融。

- 核心优势：跨生成器与Fake-or-Real跨语料复现均观察到声学扰动下一致性系统下降，非单一数据集产物。

- 主要短板：仅5个模型家族留一验证后多个名义显著不再显著，且检测器跨模型从74.41%降至53.65%泛化退化明显。

- 主要短板：主蕴含评估器Qwen3-8B与被评估Qwen2-Audio同源残留风格偏置风险，且100条轨迹均由作者标注无外部审计。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
