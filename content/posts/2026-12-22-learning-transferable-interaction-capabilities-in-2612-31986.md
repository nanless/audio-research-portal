---
title: "Learning Transferable Interaction Capabilities in Omni-modal LLMs"
date: 2026-12-22
draft: false
tags: [音视频问答, 语音对话系统, SFT, 数据集, 基准测试]
categories: [论文速递]
description: "论文以合成语音多轮数据、交错输入和验证采样微调，把预训练全模态模型适配到场景音频中的连续提问；Qwen3-Omni 多轮准确率由 20.1% 升至 42.6%，但自动裁判、合成数据与缺少时延统计限定了结论。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31986"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从全模态理解到语音多轮交互：OmniStream 的数据构造与验证采样微调"
paper_digest_original_title: "Learning Transferable Interaction Capabilities in Omni-modal LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31986v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31986v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31986v1.pdf"
paper_digest_version_manifest_sha256: "6fc6ce1474b52d6ab751dcfcf08bdb85ed1d4cf0875b1b734bb0cfa20a35490a"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以合成语音多轮数据、交错输入和验证采样微调，把预训练全模态模型适配到场景音频中的连续提问；Qwen3-Omni 多轮准确率由 20.1% 升至 42.6%，但自动裁判、合成数据与缺少时延统计限定了结论。"
paper_digest_reader_sections: [{"heading":"语音进入输入通道后，全模态理解为何仍不等于连续交互","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"交错输入与验证采样微调怎样共同完成交互适配","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"六步数据合成把时间戳标注变成有声多轮对话","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结起始模型先采样再校验，参考回退补齐难例","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内交互与外部迁移同时改善，但胜出范围并不整齐","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据真实感、参考回退与继续后训练各自改变什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"收益依赖哪些条件，复现材料仍缺哪些信息","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta","Johns Hopkins University"],"name":"Xingrui Wang"},{"affiliations":["Meta"],"name":"Nilesh Kulkarni"},{"affiliations":["Meta"],"name":"Varun Nagaraja"},{"affiliations":["Johns Hopkins University"],"name":"Alan Yuille"}]
paper_digest_abstract_sha256: "d224156fd317f960a1ea90d829e94f53451ef524877d0e9c3fc1ad4af27d3715"
paper_digest_sidecars: {"citation.bib":{"sha256":"7a200ee0a7c7ed3eaa1b3873e95460f7c330d3d44d2d6ecbb29f0fa898c36905","url":"/audio-research-portal/client/papers/2026-12-22/2612-31986/citation.bib"},"citation.json":{"sha256":"0b5fad3985b0c5fbf504803f23be239d66987c6fe9f8d2bff1245cb4ea01153d","url":"/audio-research-portal/client/papers/2026-12-22/2612-31986/citation.json"},"citation.ris":{"sha256":"d0e5a9add6f5447f34459142f3db60f12f1d55072dcca7ce53fcf2bc692607cd","url":"/audio-research-portal/client/papers/2026-12-22/2612-31986/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4f3ebd0093776420a5336e68ee04cbd49c9037f56feb205ca8bbdffae1cc9631","url":"/audio-research-portal/client/papers/2026-12-22/2612-31986/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5e8965f1c969ac26f09510be25d9815bc8d39de5824196e4e43d0d0e02fcab4e"
paper_digest_api_reader_plan_sha256: "7f156e56d0911f7221d057aac979eefc8c812f82250094c2b07409b55df8fe93"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "197181d5b66b84f6aba1e133200f882499b57039bff13412c03362c5d7afdd16"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "62926a06cf04531198a88675a1525454704bdc0abbb815322d3175cfd36c213e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "576e4489d8cb796d2478f69dcbf5f306aed27fe6c19fe90e53bd49d05e00de64"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e5eb3f4d611c4fb52ac6ac0336e5767416199e88fbc43c5f5f0b1ff3c5840ebc"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从全模态理解到语音多轮交互：OmniStream 的数据构造与验证采样微调

> 英文题目：*[Learning Transferable Interaction Capabilities in Omni-modal LLMs](https://arxiv.org/abs/2612.31986v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.6/10


## 👥 作者与机构

- Xingrui Wang：Meta；Johns Hopkins University
- Nilesh Kulkarni：Meta
- Varun Nagaraja：Meta
- Alan Yuille：Johns Hopkins University

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型（Omni-modal Large Language Models，Omni-LLMs）可以联合处理音视频与文本，但现有多模态理解基准多把问题作为文本给出。真实交互中，用户直接在场景声轨里发声，画面既是上下文也提供指代对象，后续问题还会引用此前观察和对话。论文在 3 个基准上各取 300 个同题配对样本，比较同一检查点在文字问题与合成口语问题下的表现，最大降幅为 Gemma-4-E4B-it 在 Daily-Omni 上从 62.7% 降至 47.7%；但下降方向和幅度依模型、基准而变，并非口语输入在所有设置中都会降低准确率。

**核心思路与方法架构：** 论文构造 OmniStream-Instruct，把口语请求合成并混入原始场景声，再以时间交错的前缀组织此前的音视频观察、对话回答与当前片段，使模型必须根据场景声和交互历史作答，而不接收独立的请求转写。数据规模为 94,619 轮、63,360 段会话，音视频部分来自 10,961 个源视频，另有纯音频对话。适配时保持骨干结构，以 LoRA 微调并仅对当前训练轮回答计算损失；视频按 2 fps 采样、每段至多 45 帧，输入只包含当前请求时刻之前可用的证据。VSFT 让冻结的起始模型先采样答案并验证，首答失败时在参考事实引导下重采样，两次均失败才回退到参考答案；学生仍只看到原始交互输入。

**关键实验与核心代价：** 在 Qwen3-Omni-30B-A3B-Instruct 上，多轮 OmniStream-Bench 准确率从预训练模型的 20.08% 升至 42.57%，单轮从 20.91% 升至 41.90%，4 个外部基准的未加权均值从 44.92% 升至 50.41%。Nemotron 和 Gemma 骨干也获得内部多轮提升与外部均值提升，但存在边界例证：Gemma 在 EgoConv 上使用 VSFT 时低于参考答案监督微调，其 AudioMC 与预训练模型持平。相对参考答案监督，VSFT 在 Qwen 的 4 个外部基准上均提高，但内部单轮准确率略低，显示外部能力保持与内部交互适应之间存在可测权衡。

**适用边界与深读导览：** 训练请求语音由 TTS 合成，内部基准与训练数据采用同一管线；可见附录中，主评测依赖 gpt-oss-20B 评分或确定性规则，未见人工听感评测及评分器与人工判断的一致率。所谓因果输入约束指每轮不使用未来证据，不等同于连续实时服务；可见材料也未给出延迟、吞吐或端侧实测。深读时应分别核查交错输入、VSFT、口语风格重写和音色匹配的贡献，并注意回退与丢弃对照同时改变了训练样本量、输入留存分布和标签构成。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/facebookresearch/Omnistream> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）

- 演示资源：<https://xingruiwang.github.io/projects/omnistream/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音进入输入通道后，全模态理解为何仍不等于连续交互

在 OmniStream 定义的任务里，输入采用按时间推进的音视频片段，问题由场景音频中的用户语音承担，画面提供截至该请求出现时的证据。模型把当前片段与更早的音视频片段、对话历史以及自己此前的文字回答按时间交错拼接，再自回归生成当前回答。请求转写仅用于标注和计分，模型输入保留音频与画面；前缀停在当前请求时点，未来画面和声音留待后续轮次。

这种设置区别于“先给一段视频，再用文字提问” 的理解任务。语音请求进入输入通道后，模型要同时辨认问题内容、说话声与场景声的关系，并把回答落在可见或可听的证据上；多轮任务还要求“刚才那个声音”“接下来做什么” 等指代能追溯到先前观察和回答。论文把困难概括为两点：请求模态从文字变为场景内语音，以及后续请求对累积历史的依赖。

现有评测和训练资源在覆盖这两点上存在缺口。常见视听问答基准把问题以文字放在视频旁边，语音对话基准又往往只看纯音频；少量多轮材料的训练规模有限，后续问题也常可独立作答。直接拿参考回答做监督微调会带来代价：模型可能学会目标交互格式，同时把原有音视频理解分布推偏，从而在外部基准上掉分。

因此论文选择在保留已有知识与编码器的前提下，改变输入组织方式和监督来源。它要验证三件事：合成的带场景语音请求能否教会交互行为，交错输入能否让历史真正参与当前预测，以及这种改性能否迁移到模态组合不同的外部任务，并保住原有能力。

### 交错输入与验证采样微调怎样共同完成交互适配

相对预训练全模态大语言模型，OmniStream 保留原有视觉、音频编码器和语言主体，改动集中在两处：把每轮当前音视频片段与先前片段、文字回答按时间写成因果交错序列；用验证采样微调（VSFT）构造的回答分布替代单纯照抄参考回答的监督分布。融合直接发生在模型上下文序列中，系统组成保持为原编码器与语言主体。

#### 交错前缀与一秒片段的去向

取 Nemotron-3-Nano-Omni 的一个 1 秒片段作教学例子：帧率固定为 2 fps，因此 1 秒对应 2 个视频采样帧；该骨干每帧取 1,024 个图像块，2 帧共 2,048 个图像块，音频为 16 kHz 单声道，因此 1 秒含 16,000 个波形采样。图像与音频编码器把这些输入变成嵌入序列后，再与先前各轮的音视频表示和回答词元按时间拼接。编码宽度、每段词元总数和声学特征维度等细节在原文清单之外；离散声学码本或量化器设置亦属待补内容。

换到 Qwen3-Omni 时，原文给出单帧像素数 25,088–100,352，画面宽高、补丁边长与音轨采样率仍留白；Gemma-4-E4B-it 把音频作为独立输入，16 kHz 单声道且每次最多 30 秒，处理器的视觉规格写作默认值。对三个骨干，当前片段都在语音请求结束后截断，未来帧留待后续轮次；损失只取当前回答的词元。评测采用贪心解码，最多生成 256 个新词元，缓存长度属于原文清单之外的信息。

#### 适应路径与部署边界

论文给出的整体适应路径如图示：数据集先提供声画交错样本，输入格式把观察与回答排成时间序列，随后对起始模型生成的正确回答做监督微调。该图同时用 Qwen3-Omni 的条形概览提示域内和迁移变化；具体评测与代价在后文展开。

![原论文 Figure 1：Adapting pretrained Omni-LLMs for spoken interaction.](/audio-research-portal/images/papers/2612.31986/figure-1-567e8dfd8f09a1fe.png)

*论文图 1：数据、交错输入与验证采样微调共同适配预训练全模态模型，并概览 Qwen3-Omni 的域内与迁移得分（原论文 Figure 1）。*

左侧子图展示烹饪场景中的 3 轮对话：预训练模型复述或答错当前语音请求，适应后的模型能结合杯中物、微波步骤和前轮结果继续回答。下方流程图把输入交错与验证采样微调并列，说明数据格式和后训练各管一段，共同构成适应流程。右侧条形概览给出同一 Qwen3-Omni 骨干在 OmniStream-Bench 与四类迁移任务上的成对得分，灰色为原模型、蓝色为 OmniStream；不同任务的绝对比例应分别解读。

推理与部署上，当前设计采用因果前缀条件下的逐轮回答；前瞻窗口、语音触发延迟、实时因子（RTF）与连续监听开销属于原文清单之外的内容。跨骨干比较时，输入处理各有规格：Qwen 直接读取片段音轨，Nemotron 使用原生音画输入，Gemma 把音频拆成最多 30 秒的独立流。这些规格差异影响跨骨干绝对分数的解释，同一骨干内部的预训练与适应对照仍可直接比较。

### 六步数据合成把时间戳标注变成有声多轮对话

#### 六步生成与声学混音

数据合成围绕让问题在内容、出现时间和声学上都像来自正在发生的场景展开，简单把文字问题转成语音只覆盖其中一部分。前两步从真实视频或纯音频录音取得带时间戳的观察，生成单轮问答，并把答案证据限制在提问之前；第三步把同一来源的单轮问答按时间串成对话，再用大语言模型改写后续问题，使实体、动作或上下文需要回看前轮才能解释。

第四步把书面问题改写成口语表达，加入自然的停顿、缩略和语气，同时保留实体、数量、时间关系和原意。第五步用 Qwen3-TTS-12 Hz-1.7B-Base 合成语音：优先匹配同一说话人或源视频的声音，否则从 102 个说话人录音中挑选；再以问题附近 20 秒窗口估计人声与场景电平，把请求调整到约高于局部场景 3 dB 的范围内，并用短淡入淡出、背景压低和峰值限制混入原声。

若插入语音与其他请求重叠或越出视频边界就丢弃。第六步对证据落地、未来信息泄漏、时间对齐、自然性、答案唯一性、模态必要性和来源可靠性等打分，并用跨模型回答一致性、规则闸门和来源先验合成质量分。附录按阈值从高到低规定：质量分达到至少 0.85 为金档；0.75 及以上且低于 0.85 为银档；0.65 及以上且低于 0.75 的样本仅供训练；低于 0.65 的项目删除。口语重写通过检查时保留改写，检查失败时回到原问题。

#### 样本规模与任务构成

处理后的样本在规模与任务类型上各有侧重，下面的来源构成图给出音视频与纯音频两部分各占多少轮，以及查询类型如何分布；这些比例描述训练轮次，模型准确率另见评测部分。

![原论文 Figure 4：Composition of OmniStream-Instruct.](/audio-research-portal/images/papers/2612.31986/figure-3-7919c67de7848a7b.png)

*论文图 3：OmniStream-Instruct 的来源构成与查询类型占比，覆盖 94,619 轮与 63,360 段对话（原论文 Figure 4）。*

环形部分报告四类来源共 94,619 轮的占比：自我中心 38.4%、外部视角 25.3%、第三人称 10.4%、纯音频 25.5%。这些显示值合计 99.6%，图中单列四类标签，余量按原值保留即可。右侧横条中，音视频查询以空间与物体推理 20.4% 为最高，场景与对话记忆 19.2% 次之；纯音频部分以纠错与编辑 15.4% 最高。横条各项显示值合计约 99.9%，同样按原值呈现。

整份 OmniStream-Instruct 含 94,619 轮、63,360 段对话；原文正文把音视频交互记为 10,961 个源视频上的 70,449 轮，纯音频对话为 24,170 轮。自建评测 OmniStream-Bench 采用相同流水线，含 1,334 个单轮样本以及 317 段多轮对话中的 787 个计分轮；单轮设置跳过第三步的多轮对话构造，以隔离语音指令跟随，多轮设置则把模型自己生成的上一轮回答带入历史。

### 冻结起始模型先采样再校验，参考回退补齐难例

设一条交错输入为 \(x\)（由当前与历史音视频表示、先前回答词元按时间组成），参考回答为文本词元序列 \(y_{\mathrm{ref}}\)，冻结起始模型为 \(p_0\)，二值正确性校验器为 \(I_x\)。VSFT 先在 \(x\) 下从 \(p_0\) 采第一个回答 \(y_0\)；若 \(I_x(y_0)=1\) 就保留；当该回答未通过校验时，把参考事实 \(h_x\) 作为额外生成条件，再从同一个冻结模型采第二个回答 \(y_1\)。第二次仍失败时使用 \(y_{\mathrm{ref}}\) 回退。

构造完成后，学生模型从同一个 \(p_0\) 初始化，用通常的负对数似然 \(-\log p_\theta(y\mid x)\) 在保留下来的 \((x,y)\) 对上训练。关键的职责划分是：\(h_x\) 只参与第二次采样，学生输入保持为原始交错前缀 \(x\)；早先轮次的观察和回答只作上下文，当前轮回答进入损失。采样发生在任何梯度更新之前，使用固定起始模型，属于正向自回归采样，区别于随训练变化的策略采样或从正确答案反向解码得到的伪采样。

与直接把参考回答全部灌入的监督微调相比，这一构造优先使用起始模型自身分布内且经校验的正确回答；两次尝试均失败时引入参考答案。因此它试图在“学会新的语音交互行为” 和“少把原有回答分布推离” 之间取平衡。丢弃变体在两次尝试均失败时移除样本；正文主实验使用回退，因此每个输入都保留。

训练阶段只更新适配器参数，采用低秩适配（LoRA）；起始模型在语料构造时保持冻结。原文给出的信息止于方法设置，优化器、学习率、批大小、训练步数、LoRA 秩、损失权重与当前回答长度分布等超参数需另行查证。数据合成中的语音与改写模型、构造语料时的冻结模型以及最终评测裁判分工不同：前两者产生数据，后者负责给回答打分。负对数似然目标只作用于学生适配器。

### 域内交互与外部迁移同时改善，但胜出范围并不整齐

#### 评测口径与主结果

评测比较三个预训练骨干：Qwen3-Omni-30B-A3B-Instruct、Nemotron-3-Nano-Omni-30B-A3B 与 Gemma-4-E4B-it，每个骨干分别看预训练、参考答案监督微调和 VSFT。外部任务包括人录音频提问的 QIVD、视频文本对话 EgoConv、流式多模态交互 OmniMMI 和纯音频对话 AudioMC；域内为 OmniStream-Bench 的单轮与多轮设置。

指标口径各有定义：QIVD、EgoConv 与 OmniStream-Bench 报准确率，OmniMMI 把各任务正确性按样本合并，AudioMC 报评分准则通过率。外部总体均值是四个外部基准分数的宏平均，即不加权平均；它按基准等权汇总，与按样本数合并后的总准确率分属两种口径。OmniStream-Bench、EgoConv 与 OmniMMI 的多轮评测把模型自己此前的回答带入历史，AudioMC 使用固定参考历史。回答由 gpt-oss-20B 评分，问答类判定解码温度为 0，生成遵循前述贪心设置。

主对比的关键数字见下表；该表按原文连续句子汇总域内多轮、相对监督微调的外部增益以及三个骨干相对预训练的变化，数值与单位依原文呈现。

| 对照对象 | 指标或条件 | 原文数值与单位 |
| --- | --- | --- |
| Qwen3-Omni | 多轮 OmniStream-Bench 准确率 | 从 20.1% 提高到 42.6% |
| VSFT 相对参考答案监督微调（Qwen3-Omni） | QIVD、EgoConv、OmniMMI、AudioMC 的增益 | 9.1、4.1、6.8 和 1.9 percentage points |
| 三个骨干 | 相对预训练模型的单轮与多轮准确率增益 | 16.4–29.2 percentage points；9.5–22.5 points |

这些数说明适应效果覆盖自建域内题与外部任务：Qwen3-Omni 的多轮准确率从 20.1% 提高到 42.6%，外部总体结果高于参考答案监督微调；三个骨干相对各自预训练模型的单轮与多轮增益均为正。Gemma-4-E4B-it 在 EgoConv 上是表中的明显例外，其 VSFT 分数落在参考答案监督微调之后，同时相对预训练仍有提高。由此可见，迁移收益在骨干与指标列之间存在差异，整体趋势表现为正向。

#### 文本与语音问句的配对诊断

为分离声音本身的影响，附录在 Daily-Omni、WorldSense 与 XModBench 上各取 300 个配对项目；XModBench 使用其音频到文本子集。所有配对使用相同媒体、参考回答、模型检查点、回答格式和贪心解码；语音条件把合成问题接在场景音频之后，文本条件在相同时段留静音，并同样保留原场景声。

下面展示三个模型在 Daily-Omni 与 WorldSense 的柱形对比；5 种模型的完整配对数值随后列出。两幅面板的纵轴分别从 40% 与 35% 起，读图时需结合刻度截断理解柱高。

![原论文 Figure 2：Accuracy (%) when the same questions are asked as text or as audio, on DailyOmni and WorldSense.](/audio-research-portal/images/papers/2612.31986/figure-2-87537a19fa92ebff.png)

*论文图 2：相同问题以文本或合成语音输入时，Qwen2.5-Omni、Gemma 与 Nemotron 在 Daily-Omni 和 WorldSense 的配对准确率（原论文 Figure 2）。*

上半 Daily-Omni 中，可见的三组均为文字柱高于语音柱，降幅最大的是 Gemma-4-E4B-it，从 62.7% 降到 47.7%，即 15.0 个百分点；Nemotron-3-Nano-Omni 由 79.0% 降到 67.7%，Qwen2.5-Omni-3B 由 62.0% 降到 55.3%。下半 WorldSense 的三组也下降，Gemma 由 42.7% 到 39.3%，Qwen 由 46.3% 到 43.7%，Nemotron 由 55.7% 到 52.7%。这些差值均来自同一配对条件，差值大小随模型和基准变化。

扩展到 5 种模型和三个基准后，配对结果如下；每个基准包含 300 个配对项目，表格按三个基准分别保留文字与语音两列，便于查看方向变化。

| Model | Daily-Omni Text | Daily-Omni Spoken | WorldSense Text | WorldSense Spoken | XModBench Text | XModBench Spoken |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-3B | 62.0 | 55.3 | 46.3 | 43.7 | 67.3 | 66.0 |
| Qwen2.5-Omni-7B | 63.7 | 63.3 | 43.0 | 41.7 | 68.7 | 67.0 |
| Qwen3-Omni-30B-A3B-Instruct | 71.3 | 73.7 | 54.0 | 53.0 | 70.7 | 69.7 |
| Nemotron-3-Nano-Omni | 79.0 | 67.7 | 55.7 | 52.7 | 63.3 | 62.7 |
| Gemma-4-E4B-it | 62.7 | 47.7 | 42.7 | 39.3 | 48.7 | 49.0 |

完整配对表显示变化随模型和基准而变：Qwen3-Omni-30B-A3B-Instruct 在 Daily-Omni 的语音条件为 73.7%，高于文字的 71.3%；Gemma-4-E4B-it 在 XModBench 的语音条件为 49.0%，略高于文字的 48.7%。原文采用精确 McNemar 检验；表中报告比例与方向，显著性判断以原文检验为准。

### 数据真实感、参考回退与继续后训练各自改变什么

#### 数据真实感部件

合成数据部分的对照集中在 Qwen3-Omni-30B-A3B-Instruct 一个骨干，训练数据与日程除所测部件外保持一致，外部只看 QIVD 与 OmniMMI。表中数字表示相对各自基线的百分点变化；绝对准确率另见主结果表，两项改动同时打开后的组合效果需要单独实验确认。

| Pipeline Stage | QIVD | OmniMMI |
| --- | --- | --- |
| Spoken-style rewriting | +0.55 | +0.77 |
| Context-matched voices | +1.72 | +1.78 |

口语风格改写相对直接用书面问题合成语音，在 QIVD 和 OmniMMI 上分别高 0.55 与 0.77 个百分点；按场景匹配说话人则相对随机分配同一声音库高 1.72 与 1.78 个百分点。两项增益均为正，幅度都在 2 个百分点以内，覆盖范围为 QIVD 与 OmniMMI 两列；这说明声学与表达细节会影响迁移，整体结论仍依赖主结果中的完整评测。

#### 参考回退与继续后训练

回退消融比较“两次回答都失败时用参考回答补齐” 和“把该输入丢弃”。两种设置的训练样本数不同：回退版每个骨干用 25,709 个输入，丢弃版用 20,627 个，因此表中差异同时包含回退规则与样本量变化的影响，解读时需把两者一起考虑。

| Backbone | Failed inputs | QIVD | EgoConv | OmniMMI | AudioMC | OS-ST | OS-MT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-Omni-30B-A3B | Discard | 64.93 | 43.31 | 35.74 | 55.90 | 35.16 | 32.78 |
|  | Reference | 64.66 | 43.69 | 36.39 | 55.26 | 40.18 | 38.63 |
| Nemotron-3-Nano-Omni | Discard | 63.55 | 40.97 | 35.21 | 49.12 | 38.16 | 26.18 |
|  | Reference | 62.83 | 42.20 | 34.08 | 49.30 | 41.23 | 31.00 |
| Gemma-4-E4B-it | Discard | 43.72 | 22.88 | 27.75 | 52.80 | 33.21 | 27.19 |
|  | Reference | 45.97 | 24.08 | 27.81 | 51.46 | 36.81 | 29.73 |

回退版在三个骨干的 OmniStream-Bench 单轮与多轮上都更高，例如 Qwen3-Omni 的单轮从 35.16% 到 40.18%、多轮从 32.78% 到 38.63%，Nemotron 与 Gemma 也呈同向改善。外部四项呈现混合方向：Qwen 的 QIVD 与 AudioMC、Nemotron 的 QIVD 与 OmniMMI，以及 Gemma 的 AudioMC 分数低于丢弃版；其余外部列有所上升。因此，回退版主要作用是稳住域内交互训练，对迁移指标的影响随列而异。

进一步后训练从每个骨干已得到的 VSFT 模型继续，并保留其适配器；同策略蒸馏以关闭推理的 Qwen3-Omni-Thinking 为教师，在学生采样回答上给出词元级对数概率，组相对策略优化则在每个输入的回答组内归一化奖励，二者都用 KL 散度约束贴近 VSFT 初始化。每个骨干、每种方法只报告四个外部基准未加权平均最高的一轮，因此这些结果经过轮次选择，每次实验的方差需另取完整记录。阅读时宜把结果看作最佳轮次的报告。

| Training setting | QIVD | EgoConv | OmniMMI | AudioMC | OS-ST | OS-MT |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3-Omni-30B-A3B |  |  |  |  |  |  |
| VSFT | 65.52 | 43.06 | 36.45 | 56.60 | 41.90 | 42.57 |
| VSFT + OPD | 65.59 | 41.56 | 37.57 | 57.59 | 42.43 | 39.90 |
| VSFT + GRPO | 65.79 | 43.53 | 36.15 | 57.71 | 41.30 | 42.69 |
| Nemotron-3-Nano-Omni |  |  |  |  |  |  |
| VSFT | 65.59 | 42.02 | 34.56 | 50.29 | 38.46 | 24.90 |
| VSFT + OPD | 64.48 | 41.74 | 35.44 | 51.58 | 36.13 | 27.32 |
| VSFT + GRPO | 66.21 | 43.08 | 35.74 | 51.46 | 40.40 | 28.97 |
| Gemma-4-E4B-it |  |  |  |  |  |  |
| VSFT | 44.86 | 28.83 | 27.57 | 52.16 | 34.48 | 27.06 |
| VSFT + OPD | 44.24 | 28.95 | 25.62 | 53.04 | 34.63 | 29.22 |
| VSFT + GRPO | 44.72 | 31.78 | 26.92 | 55.02 | 35.01 | 28.97 |

后续方法能在个别外部列上继续提高，例如 Qwen3-Omni 的组相对策略优化把 QIVD 从 65.52% 提到 65.79%、AudioMC 从 56.60% 提到 57.71%，Gemma 的组相对策略优化把 EgoConv 从 28.83% 提到 31.78%。同时它们常伴随域内分数回落，例如 Qwen3-Omni 的组相对策略优化把 OmniStream-Bench 单轮从 41.90% 降到 41.30%，同策略蒸馏把多轮从 42.57% 降到 39.90%。原文正文把这类方法在四个外部基准上的未加权平均收益概括为最多 1.3 个百分点，其方向稳定性弱于 VSFT 相对预训练的变化。

### 收益依赖哪些条件，复现材料仍缺哪些信息

#### 评测与部署边界

本文证据覆盖的是在给定因果片段和自动裁判下，语音请求与多轮交错训练对准确率或准则通过率的改善。实时全双工的听觉行为属于本文实验范围之外。所有正式评测都离线组织每轮前缀，采用贪心生成；端到端时延、RTF、首包等待、并发吞吐、显存峰值与打断处理等部署指标留待后续测量。实时眼镜、机器人或随身设备的部署指标需要另行验证。

评测主表使用 gpt-oss-20B 自动评分；人工复核一致性、主表置信区间与主表各差值的显著性属于后续补充项。配对诊断采用精确 McNemar 检验，逐格 \(p\) 值在报告清单之外。跨骨干的输入规格各有不同，Gemma 在超出显存时还会先减帧、再截短并减半音频，因此跨模型绝对分数应结合信息预算解读；主要对照仍是同一骨干内部的预训练、监督微调与 VSFT。

#### 数据与复现条件

训练语料中的请求由语音合成模型产生，并用自动转写和跨模型回答检查过滤；外部 QIVD 含人录音频问题，整体数据仍受合成声音、场景来源和自动筛选影响。原文报告训练与评测的源视频相互独立，并移除与评测重叠的训练项；质量阈值、场景混音和语言分布会改变可迁移范围，真实嘈杂环境、多人抢话或不同语种需要重新验证。

复现资源需分项核对。作者代码仓库当前可用，文档覆盖安装与微调且完整度为部分；项目页面当前可用。现有论文与仓库说明只覆盖安装、微调线索，预训练权重下载、完整训练数据发布与开箱即用运行入口请以仓库页面为准；训练优化器、学习率、批大小、GPU 型号数量与耗时属于论文清单之外的信息。可读到代码为复现提供入口，表中每个数字的重建与系统直接运行仍需独立验证。

就证据强弱看，最稳的是同一骨干内 VSFT 在自建交互基准和四类外部任务上的总体提升，以及交错输入加合成语音数据能把预训练模型推向语音多轮交互；解读结果时需同时保留自动评分、合成请求、模型专属输入以及延迟与统计区间待补这些条件。论文提供的是适应方法和可检验的数据路线，实时多模态对话的全部工程问题仍留待后续工作。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频统一按 2 fps 采样，每段最多 45 帧；Nemotron-3-Nano-Omni 与 Gemma-4-E4B-it 的音频为 16 kHz 单声道，后者作为独立音频输入且每次最多 30 秒。Qwen3-Omni 与 Qwen2.5-Omni 读取片段音轨，采样率原文未披露；位深、码率、离散码本维度、前瞻窗口、TTFA 与 RTF 均未披露。
- **训练与评测数据**：OmniStream-Instruct 含 94,619 轮、63,360 段对话，来自 10,961 个源视频；音视频交互 70,449 轮，纯音频 24,170 轮。内域评测 OmniStream-Bench 含 1,334 个单轮样本和 317 段多轮对话中的 787 个计分轮；训练与评测按源视频及会话标识划开。回退消融中每骨干使用 25,709 个样本，丢弃变体使用 20,627 个。
- **算力与训练耗时**：原文未披露加速卡型号、数量、训练步数、时长或能耗；评测端 Nemotron 经 vLLM 服务并关闭推理，Gemma-4-E4B-it 长输入以显存触发降级策略运行。未给出可复核的算力统计。
- **核心超参数与配置**：采用低秩适配（LoRA）；验证采样微调（VSFT）的语料构造时起始模型保持冻结，首个回答不过校验后以参考事实引导第二次采样，再失败则回退参考回答。骨干名义规格按名称写为 Qwen3-Omni-30B-A3B-Instruct、Nemotron-3-Nano-Omni-30B-A3B 与 Gemma-4-E4B-it，原文未另报可训练参数量或逐阶段冻结统计。视频 2 fps、每段最多 45 帧；生成贪心且最多 256 个新词元，问答类评分以温度 0 解码。优化器、学习率、批大小、训练步数、LoRA 秩与损失权重原文未披露。
- **推理速度与部署开销**：评测按 2 fps 抽帧、每段最多 45 帧，贪心解码最多 256 个新词元；Gemma-4-E4B-it 长输入显存超限时把帧数逐次减半至至少 8 帧，再把音频限制到最近 240 秒并逐次减半至 30 秒。原文未披露显存峰值、吞吐、单条时延、实时因子（RTF）或首次音频时延（TTFA），不能据此判断实时性。
- **开源产物与协议状态**：作者代码仓库当前可访问，公开说明覆盖安装与微调但为部分完整；项目页面也可访问。现有资料尚未确认预训练权重下载、完整训练数据或开箱即用运行入口是否提供，不能把代码可访问等同于系统可直接运行。
- **附录与补充材料要点**：附录披露模型专属输入配置、参考回退与丢弃对照、进一步后训练、数据核验及评测细节。视频 2 fps、每段最多 45 帧；质量分至少 0.85 为金档，未达到 0.85 但至少 0.75 为银档，达到 0.65 但未达到 0.75 仅供训练，低于 0.65 丢弃。附录未补出码率、延迟或训练优化器设置。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.31986v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三个骨干上 VSFT 相对各自预训练模型均提高外部 Overall，但 Qwen 内部单轮低于参考答案 SFT、Gemma 的 EgoConv 与 AudioMC 未胜出。

- 核心优势：构建 94,619 轮、63,360 段会话的 OmniStream-Instruct 与 OmniStream-Bench，披露口语嵌入、音色匹配和验证筛选流程。

- 核心优势：在四个外部基准及内部单/多轮任务上跨三骨干对照预训练和 SFT，并报告口语—文本配对诊断与负例。

- 主要短板：主评测依赖 gpt-oss-20B 或规则评分，未给与人工判断一致率或人工听测，且内部基准与训练采用同一管线，存在共同偏置。

- 主要短板：回退与丢弃对照同时改变样本量、输入留存分布和回答构成，交错输入及 VSFT 子组件未充分隔离，组件因果归因不足。

- 主要短板：未披露 LoRA 目标模块、秩、学习率、批大小、优化器、训练步数和硬件等关键复现配置，验证维度的具体门槛也缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
