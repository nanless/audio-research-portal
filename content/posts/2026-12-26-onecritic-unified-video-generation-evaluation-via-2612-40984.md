---
title: "OneCritic: Unified Video Generation Evaluation via Self-Evolving Harnesses and Verifiable RL"
date: 2026-12-26
draft: false
tags: [视觉结果验证, 可验证奖励强化学习, 工具增强与约束解码, 音视频, 模型评估]
categories: [论文速递]
description: "为应对生成器缺陷与评测规则的双重漂移，OneCritic 把评测拆成可审计证据流程，冻结骨干时用双沙盒递归自我改进优化工具与路由，再用轨迹和可验证强化学习训练 Keye-Omni；它把 11 条强化学习准则均值从 0.777 提到 0.842，并让后训练后流程少用 34% 词元，但收益依赖策展基准、调用和工具开销，且受基础感知与工具域偏移限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40984"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "OneCritic：全模态生成视频评测的解耦证据流程、自演化与可验证强化学习"
paper_digest_original_title: "OneCritic: Unified Video Generation Evaluation via Self-Evolving Harnesses and Verifiable RL"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40984v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40984v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40984v1.pdf"
paper_digest_version_manifest_sha256: "c353e0d16aa5692219b835bba5582525c24cf6198316809daf85cdd45ca55973"
paper_digest_primary_task: "视觉结果验证"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.visual-result-verification","label":"视觉结果验证"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "为应对生成器缺陷与评测规则的双重漂移，OneCritic 把评测拆成可审计证据流程，冻结骨干时用双沙盒递归自我改进优化工具与路由，再用轨迹和可验证强化学习训练 Keye-Omni；它把 11 条强化学习准则均值从 0.777 提到 0.842，并让后训练后流程少用 34% 词元，但收益依赖策展基准、调用和工具开销，且受基础感知与工具域偏移限制。"
paper_digest_reader_sections: [{"heading":"生成器缺陷与评测口径同时漂移时，单次多模态判定为何不够","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五段式证据流程：路由、召回、验证、汇总与可选评分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒片段到声学工具：顺序定位、事实与规则解耦","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结骨干时，双沙盒递归自我改进怎样改路由与工具","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"把流程轨迹变成奖励：单轮时空强化学习与共享前缀对齐","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"受控对照下逐项增益，强化学习结果仍有个别失手","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"收益的代价：后训练后剪枝省 34% 词元，物理与复现边界仍在","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongyi Fu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bin Wen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kai Cheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haonan Fan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changyi Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyu Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuanyu Zheng"}]
paper_digest_abstract_sha256: "147a9db8740f9420fa586c3861ff7723aea3c66220cfbf5c07b0a39d47407287"
paper_digest_sidecars: {"citation.bib":{"sha256":"83469787c1c8b9265fe6152af0181acf96ceebf998248626d18f59a5441a28e2","url":"/audio-research-portal/client/papers/2026-12-26/2612-40984/citation.bib"},"citation.json":{"sha256":"bb781580c1a72dd7cb5620a6c31836f04be5402e4d191dfca5f2fa2d57e62723","url":"/audio-research-portal/client/papers/2026-12-26/2612-40984/citation.json"},"citation.ris":{"sha256":"0cd5e433d93572ed65f8689a57c4f71029404fecb9927c1a2ec93c3521b7ae16","url":"/audio-research-portal/client/papers/2026-12-26/2612-40984/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3a94ce9cbf515a60b3591dfe64fd1a5d285e852d38acf62a846ddf33c98233f8","url":"/audio-research-portal/client/papers/2026-12-26/2612-40984/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "845c2052faeb509cd6f613700a352809695665be19f6be0cd1089422a7f6e3b2"
paper_digest_api_reader_plan_sha256: "d0fdccf88aa8b993d94499618388b3ee573893f362ea63a0277884d9fdf1aaf3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bbc721068bfc075c2ad4c572ab0ba66730a023acf7677d6ab8faaf5d64c7a104"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4f8fc36afd34a45bdcf0d855653f09d968806f7768e5982d0ae5af41f531dec4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fed33787a6167fe29474ea50f112d949870ca738757bf2e980ab8267d4f13b1a"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "613633e3a4ac5b4836c3cb743505fb36e004378aace163be3bcdd48dec60130e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 OneCritic：全模态生成视频评测的解耦证据流程、自演化与可验证强化学习

> 英文题目：*[OneCritic: Unified Video Generation Evaluation via Self-Evolving Harnesses and Verifiable RL](https://arxiv.org/abs/2612.40984v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视觉结果验证](/audio-research-portal/papers/?concept=task.visual-result-verification)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Hongyi Fu：机构信息未能从 arXiv PDF 文本可靠映射
- Bin Wen：机构信息未能从 arXiv PDF 文本可靠映射
- Kai Cheng：机构信息未能从 arXiv PDF 文本可靠映射
- Haonan Fan：机构信息未能从 arXiv PDF 文本可靠映射
- Changyi Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Zeyu Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Xuanyu Zheng：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 全模态视频生成评估同时读取带音轨的生成视频、生成指令和可选参考资产，既要判断多个维度是否违规，也要给出问题发生的时间段、关键帧位置和可核查证据。单次调用多模态大语言模型（MLLM）会因低帧率采样、语音遮蔽背景音、字幕串读、长规则竞争以及小区域被整帧下采样稀释而丢失判断依据；为每个标签单训专家模型又需要持续标注，并随标签体系和生成器变化而失效。困难的根源是感知证据在判断前失真，而部署规则又持续变化。

**核心思路与方法架构：** OneCritic 将评估拆成上下文抽取与分区路由、时空召回、工具增强核验、证据汇总与可选视频级评分，并让所有阶段通过统一证据记录交流。它分别生成不看提示的视觉与音频描述，再按标准路由相关信号；先以高召回方式锁定可疑时间段，再在局部窗口内裁剪放大并用分轨、光学字符识别（OCR）、光流、人脸识别、盲式自动语音识别（ASR）、语音活动检测（VAD）和唇同步工具核验。客观观察与部署裁定分离，给定严重度采用 0、1、2、3、4 五级，确认记录达到违规阈值后汇总，因而可在不重跑上游召回的情况下更换规则。冻结权重时，双沙箱 RSI 以单轴编辑和留出评测门控更新路由、工具与规则；模型侧先以 150K 条执行轨迹做中训初始化，再用语义门控、时间交并比和空间交并比组成软集合奖励实施可验证奖励强化学习（RLVR），随后在冻结共享前缀后分支多路轨迹做代理式强化学习。

**关键实验与核心代价：** 在每项 200 条、阳性占比 18.5%–40% 的冻结基准上，不改权重时，Qwen 视觉骨干的 11 项宏平均违规检测 F1（精确率与召回率调和均值，越高越好）从 0.709 到 0.803，Gemini-4-Argon 从 0.761 到 0.826；10 项音频标准上，Qwen 音频骨干从 0.747 到 0.840，Gemini-4-Argon 从 0.707 到 0.809。Instruction Adherence 的四项累积消融从单次联合判定的 0.638 提高到 0.848，代价是低于完全独立运行的 0.863，但每片段调用为 4.2 对 14.8。RLVR 将 Keye-Omni 的 7 项视觉平均从 0.823 提高到 0.881、4 项音频从 0.695 提高到 0.775、11 项总体从 0.777 提高到 0.842，但 Camera-Motion Adherence 从 0.894 降到 0.874。RL 后的精简框架在 Motion Stability 上保持 0.842 F1，并把输入/输出 token 从 40k/10k 降到 26.4k/6.6k、每片段调用从 8.4 降到 5.5，原文报告 token 用量约下降 34%。

**适用边界与深读导览：** 真值来自双盲人工规则标注而非平均主观意见分（MOS）听感实验，且指标只代表精选评测分布上的相对表现。基础世界知识与物理推理、工具域偏移、开放世界新伪影、跨镜头全局审美和标注歧义都会形成上限；重复在同一开发分片做 RSI 仍需新鲜留出集验证。可见材料重点给出单轮 RLVR 的 11 项对照，代理式 RL 则强调生产复核容差，二者不能混为同一严格榜单；专门评估器与 OneCritic 的比较目前只在能力表中定性呈现。深读应核查统一证据格式如何支持规则切换、RSI 与 RL 收益是否在新鲜数据及同等预算下成立，以及未公开的模型、数据和训练配置是否足以复现。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 生成器缺陷与评测口径同时漂移时，单次多模态判定为何不够

#### 生产需求与音频维度

OneCritic 审计的是已经生成的全模态视频片段及其音轨。一次请求可记为 \(x=(V,P,R)\)：\(V\) 是带声音的视频，\(P\) 是生成指令，\(R\) 是可选的图像、视频或音频参考。原文聚焦 21 条核心准则，其中 11 条视觉、10 条音频；音频侧既检查对白、音乐、音效和音色属性，也检查语言与方言、说话人归属、跨镜头连续性、活跃说话人和口型同步。所有主指标均采用片段级违规检测 F1；听感质量另属主观评分体系。

说话人归属要回答的是哪一句对白、哪一种音色被归给了哪一个角色；活跃说话人要回答画面里谁在何时开口，并与音轨相应时段一致。它们评估生成结果中的说话人与时间对应关系，与训练或导出说话人聚类日志属于不同任务。口型同步则看音轨与嘴部运动的时间偏移，原文把低于 200 ms 的同步偏移列为需要专门工具检查的细粒度信号。

现有两条路线各有代价。逐标签专家检测器在训练域内强，但每增加一条准则就要新标注，换生成器或内容域后性能下降；把通用多模态大语言模型当作零样本检查器时，模型又会漏掉预训练中稀缺的低层伪影，局部错误定位约只有人工的一半，且容易忽略物理异常。生产标准还在持续增删，单靠重新训练分类器跟不上。

更根本的矛盾是双重非平稳：生成器迭代不断产生新缺陷，部署规则又会在预训练、继续训练、质量调优和自动评测之间改变容忍度。同一个客观观察，例如车牌或招牌发生扭曲，在严格质量调优下可记为高严重度，在继续训练过滤中也可被保留。若系统只缓存最后结论，规则一改就要重跑昂贵感知；因此需要把事实观察与规则裁决拆开。

#### 可观测性瓶颈

缺陷往往先被采样和输入表示压没。小招牌、远处物体在全帧缩小后丢像素；安静背景音乐或细微音效在混音中被响的人声遮蔽；语义视觉编码器会丢掉扭曲和不规则；音频编码器在约 7 个词元/秒、每个词元约 140 ms 的工作点附近运行时，100–150 ms 的口型偏移可能落进单个词元。仅靠更长提示词仍难以恢复这些已在输入表示中消失的信息。

单次模型调用还会把三个问题纠缠在一起：先找何时、再找何处、最后按哪种标准判多重。一次输出时间区间、框和结论，相当于在完整时空体积上做联合搜索，前沿模型也容易出现时间漂移和漏掉小区域；同一上下文里塞入多个不相关准则，会增加无关条款并稀释注意力。相反，若让视频描述器先看到生成指令，又会被指令先验诱导，把实际扭曲自动补成正确文字或把画面外信息带入判断。

### 五段式证据流程：路由、召回、验证、汇总与可选评分

#### 输入、五段流程与统一证据记录

OneCritic 把一次评测拆成 4 段核心流程加一段可选打分：① 按准则与请求做智能体式上下文提取和路由；② 每个分区按简短规则做全局时空召回，只产出可疑时段、粗框和客观观察；③ 对可疑段做裁剪、重采样、声学拆分与外部工具验证，再按当前规则给出理由和严重度；④ 汇总各分区已确认的证据；⑤ 需要时再做片段级评分或两两好/同/差比较。第五段消费汇总证据并完成评分或比较，同时保持下层准则证据记录原样。

统一记录写成 \(e=(ℓ,[t_s,t_e],b_f,o,r,s)\)。\(ℓ\) 是叶标签，\([t_s,t_e]\) 是时间区间（整段缺陷可为空），\(b_f\) 是采样关键帧上的一组框（纯音频或全片段缺陷可为空），\(o\) 是不依赖部署标准的客观观察，\(r\) 是当前规则下的理由，\(s\) 取 0、1、2、3、4 五档严重度。数据流最终落到准则裁决或可选片段评分，每条结论都能回溯到时段、框与理由。

准则级违规判定规则很直接：只要至少一条已确认记录满足 \(s ≥ 1\)，该片段就判为违反这条准则，\(s=1\) 本身也算；准则严重度取所有已确认记录的最大值，并列最大时仍取该最大值。只有所有已确认记录均为 \(s=0\)，或根本没有记录时，才判为未违规。原文还规定严重度 \(s ≥ 2\) 时，数据过滤策略可以提前短路退出。

#### 与最近路线的增量及资产边界

与逐准则检测器相比，增量来自把通用多模态模型放进可分解、可插工具的评测流程，并把外部专家作为验证工具。与已有缺陷定位奖励相比，CaC 已做先时间后空间扫描，FIRM-Video 已做原子要求逐条核验；OneCritic 的增量在于把这两种机制与音频、多准则汇总、双沙盒递归自我改进和可验证强化学习接在同一证据格式上。单独的扫描与逐条核验由已有工作提出。

运行时的编排规则、工具与规则环境、执行轨迹彼此解耦。编排决定分区拆分合并、路由和预算；环境放外部专用工具、技能说明、准则与案例记忆；轨迹记录每个候选被确认或拒绝的原因和工具读数。只有编排与环境属于可编辑资产，模型权重可冻结不动。

按原文写作时状态，自动评测与训练数据质量筛选已在生产离线流程部署；作为强化学习结果奖励和视频智能体过程奖励属于计划中的在线用途，需要的是判别式标量信号。原文尚未把该系统接入视频生成模型的在线后训练。这里的系统主要审计完整片段，与扩散生成器本体分开。

### 从 1 秒片段到声学工具：顺序定位、事实与规则解耦

#### 用一个 1 秒片段追踪逻辑数据流

以下为教学示例，借用一个假想的 1 秒片段追踪数据流；原文实验样本中不含该例。设想收到一个 1 秒片段、生成指令和参考图。原文明确使用 24 fps 的切换检测工具，所以 1 秒视频对应 24 帧时间采样；分辨率、颜色空间和通道数未披露。音轨只知是 1 秒，采样率、声道数和码率未披露，因此采样点数或音频码本维度需留待来源确认。这个信息范围足以追踪逻辑分支和采样帧率。

第一步按请求与激活准则启动隔离提取：视频描述器只看画面、不看指令 \(P\)，音频描述器只听声音、不看画面，纯文本分支把 \(P\) 解析成可观察检查清单。原文未给出这些描述文本的嵌入维数。随后路由决定分支：共享同一指令与参考锚点的动作、主体、镜头运动和跨镜头准则可合并成一个分区，只做一次视频编码；说话人与口型同步走音频或音画分区。

召回阶段在各自分区扫描。若准则涉及瞬时缺陷且采用局部重采样，1 秒小段在 16 fps 下对应 16 帧；这只是时间采样数。音频分支可先做 2 路或 3 路分离，暴露对白、音乐和音效；约 7 个词元/秒意味着 1 秒音轨约产生 7 个音频词元，具体编码器维数未披露。语音活动检测给出精确语音段，同步工具检查低于 200 ms 的音画偏移，可疑局部再由感兴趣区域裁剪和光学字符识别等工具验证。

各分区的结果以统一证据记录求并集，属于集合汇总；流程中执行的是证据汇总，神经特征融合、跨模态检索或张量拼接均无对应步骤。若需要，再由片段级读取器消费并集产出整体评分或两两比较。整条链中拆分的是路由分区与音视频模态，汇合的是统一记录集合；原文未披露视觉、音频、隐藏层或码本维数，因此这里只追踪逻辑分支并保留未披露项。

#### 顺序召回与事实/规则解耦

若让一次调用同时预测何时与何处，搜索空间是时间与空间乘积，容易时段漂移或漏小框。流程先锁定一维时间区间，再在该窗口内放大空间并结合工具确认，把联合搜索改为顺序局部检查。音频也遵循同一顺序：先由语音活动或活跃说话人定位时间，再分离声部或用同步工具检查细偏移。

事实与规则分离是另一根支柱。客观观察只记录发生了什么，例如招牌或车牌字形扭曲及位置；理由和严重度再依当前部署规则计算。同一客观记录在严格质量调优（QT）下可为 \(s=3\)，在预训练（PT）或继续训练（CT）过滤中可为 \(s=0\) 并保留。自动播放评测则按另一条更宽松规则另判。缓存对象是客观观察，部署规则只决定后续裁决；因此换规则时只需重算裁决，召回重跑次数为 0。

这里的“换规则” 保持叶标签、时间区间、框与客观观察原样，音视频无需重新解码。规则重算以正确的上游工具读数为前提；工具读数出错时仍需先核验并修正该读数，所以后文仍把工具域偏移列为主要边界。

#### 物理瓶颈决定工具边界

工具选择由三类物理缺口决定。其一是信号被稀释：小区域或远处物体经全帧下采样看不清，混音里安静的背景音乐或音效被响亮人声盖住，于是用感兴趣区域裁剪放大和 2 路、3 路声部拆分。其二是编码器不敏感：语义编码器会丢掉低层扭曲、身份和细同步线索，视频侧用光流、光学字符识别和 InsightFace，音频侧用不看画面的盲听自动语音识别（Qwen3-ASR）与 SyncNet。其三是时间带宽：需瞬时缺陷用 16 fps 局部重采样，切换边界交给 24 fps 的 TransNetV2，语音和活跃说话人锚点交给 Silero 语音活动检测与 TalkNet-ASD。

工具保留取决于三类明确收益：补物理粒度缺口、把昂贵的逐帧视觉词元卸载给轻量工具，或用模态隔离打断视觉字幕覆盖听觉内容的捷径。现代全模态模型已能胜过老的固定词表声学分类器，原文因此在生产验证中淘汰 AudioSet AST 与 CLAP；原文报告它们在开放词汇音效上的曲线下面积（AUC）约为 0.55。盲听自动识别保留下来主要为了阻断视觉字幕覆盖听觉内容的捷径，其作用在模态隔离。

下表把仍保留的专用工具按选择原则、测量对象和主要作用列出，并保留多镜头检测对视觉词元的节省条件。

| Principle | Instrument | Core Measurement | Primary Role |
| --- | --- | --- | --- |
|  | HTDemucs / CDX23 | 2-stem (vocal/accomp.) & 3-stem | Exposes masked BGM & SFX stems |
| (speech/music/SFX) |  |  |  |
| Granularity |  |  |  |
|  | Silero VAD | Frame-accurate speech activity spans | Hard zero-speech skip & time anchor |
|  | TalkNet-ASD / SyncNet | Active speaker, mouth ratio, sub-200 ms | Lip-sync check & occlusion gating |
| AV offset |  |  |  |
|  | InsightFace + OCR | Metric face-ID & prompt-free OCR | Cross-shot ID & anti-hallucination check |
|  | 24 fps TransNetV2 | Cheap 24 fps shot-boundary detection | Cuts > 90% vision tokens on multi-shot |
| Offloading |  |  |  |
|  | RoI crop + Optical flow | High-res local pixels & dense motion | Restores tiny regions & motion cue |
| Isolation | Qwen3-ASR + Aligner | Blind audio-only speech transcription | Cuts visual subtitle-copying shortcut |

表中的工具覆盖声部分离、语音活动、活跃说话人、口型同步、身份与光学字符识别等测量。24 fps TransNetV2 条目报告在多镜头片段上可节省 > 90% 的视觉词元；该比例取决于多镜头条件，实际节省随片段变化。保留项均对应前文三类缺口，每个片段按需调用相应工具。

下面的原图把三类瓶颈对应的工具与 1–16 fps 召回帧率扫描放在一起。左侧说明视频和音频分别怎样绕过稀释、编码器盲区和时间带宽；右侧 3 条曲线给出瞬态、运动和静态缺陷随采样率变化的证据召回/F1。

![原论文 Figure 3：Bottleneck evidence routing and recall frame-rate bandwidth.](/audio-research-portal/images/papers/2612.40984/figure-1-cede9b0c58b0f089.png)

*论文图 1：三类感知瓶颈对应的视频与音频工具，以及 1–16 fps 召回扫描中瞬态、运动、静态缺陷的走势（原论文 Figure 3）。*

帧率扫描的条件是专家标注证据上的召回/F1，横轴为 1、2、4、8、16 fps 的对数刻度。子图（b）中，瞬态曲线从 1 fps 的 0.52 升到 16 fps 的 0.85，增加 33 个百分点；运动曲线从 0.62 升到 0.83。静态曲线不同，在 4–8 fps 达到 0.81，到了 16 fps 回落到 0.80，比峰值低 1 个百分点，原文把它归因于共享视觉词元预算下每帧空间分辨率减少。因此帧率需按准则配置，按需重采样用于局部验证。

### 冻结骨干时，双沙盒递归自我改进怎样改路由与工具

#### 四层分工与从软流程到硬策略

冻结骨干时，递归自我改进（RSI）只改评测资产。原文把系统分成四层：硬策略层负责运行时的分区拆分合并、骨干级联升级、帧率配额、提前退出、前置条件跳过、重试次数上限和超时回退；环境层分慢速能力层与快速边界层，前者放外部专用工具、测量脚本和技能标准流程，后者放准则、少样本示例与边界案例记忆；基础设施层提供请求指纹缓存、与代码提交绑定的执行轨迹、隔离媒体工具沙盒和调用/词元/时延遥测；外层演化器在独立沙盒做归因、假设、提交和回滚。

硬策略与软技能的分界由谁执行、作用于调用间还是调用内决定。需要多模态理解的判断留在软技能，例如选择光学字符识别还是光流、怎样调裁剪；驱动多次模型调用之间的拓扑、计算预算、升级与跳过则一旦由无歧义工具信号触发，就固化成运行时代码。例如语音活动为 0 时不必做口型同步，切换为 0 时不做跨镜头检查；严重度 \(s ≥ 2\) 可提前退出数据过滤；超时走回退。固化能省掉读说明和多余调用，同时让稳定规则由运行时直接执行。

下表对照硬编排与软技能各自由什么承载、强制执行程度、作用范围、是否节省调用以及典型例子。

| Dimension | policy (Control Plane · Hard) | skill (Inside env · Soft SOP) |
| --- | --- | --- |
| Carrier | Orchestration code and YAML configuration | Textual SOPs and tool manuals read by the |
| agent |  |  |
| Executor | Harness runtime (100% enforced) | MLLM agent (probabilistic adherence) |
| Scope | Inter-call: partition topology, compute | Intra-call: visual/audio inspection and tool |
|  | budget, escalation | invocation |
| Token Savings | Yes — skips launching unnecessary model | No — agent must read skill and media first |
| calls |  |  |
| Examples | Partition merge/split, backbone cascade, | Cue-triggered OCR vs. optical-flow choice, |
|  | adaptive fps quota, s≥2 early-exit, | RoI crop zoom tuning, resolving tool–vision |
|  | VAD/cut-signal skip, timeout fallback | conflicts |

这张清单说明同一规则可以处于不同生命周期：长尾启发式先写在软技能里低成本试验，待轨迹证明稳定且无歧义后再固化为运行时硬策略。表内 100% 表示运行时强制执行编排规则，模型读取软技能仍是概率遵循，两者属于不同执行方式。两类资产通过从试用到固化的流水线衔接。

#### 首错归因、双沙盒与门控

每轮 RSI 从与提交绑定的轨迹追溯最早出错环节：误报豁免边界通常查快速规则措辞；位置对但裁剪糊或读数缺失查慢速工具与重采样；根本没提出缺陷才查召回覆盖、路由或分区过载；证据汇总只收集已验证记录，归因由上游各模块承担。修改前先写可证伪假设，包含主要损失位置、目标资产类、因果机制、预期指标增益和调用/时延代价，并用失败清单过滤已经证伪的点子。

演化被隔离在两个沙盒。学生展开沙盒只使用训练划分，提出单轴修改；教师验证沙盒持有冻结留出集，禁用上游缓存复用，运行端到端配对比较，避免靠缓存或泄漏抬高结果。每轮只改一个正交轴：策略里的分区/路由、慢速环境里的工具/技能，或快速环境里的规则。演化过程保持证据格式、指标与基准片段不变；困难片段全部保留，金标与运行时输入隔离，逐样本补丁被禁止。

接受门槛刻意保守：三次运行均值必须严格大于运行波动幅度，95% 置信区间下界必须严格大于 0，五子标签宏平均还要求增益严格大于 0.04 且精确率与召回率都不得下降。边界值 0 不通过；精确率或召回率下降即拒绝，持平则按未下降处理。候选被接受才成为下一父提交，被拒绝进入失败清单。

下面的原图给出双沙盒的隔离路径和动作遵循准则的冻结权重进展，右侧还保留了噪声感知门控拒绝的候选。

![原论文 Figure 7：Dual-sandbox evolution and criterion progression (sections 5.2 and 5.3).](/audio-research-portal/images/papers/2612.40984/figure-3-69473515d6bbf79e.png)

*论文图 3：双沙盒演化闭环与动作遵循准则在 200 条片段上的冻结权重进展（原论文 Figure 7）。*

在 200 条动作遵循开发片段上（其中 107 条阳性），冻结权重只改资产的 RSI 把三次运行平均视频 F1 从 0.789 提到 0.935，增加 14.6 个百分点；图中 c5、d10、d12 分别为 0.909、0.927、0.935。另一个五子标签宏平均候选从 0.603 到 0.632，增益 0.029，95% 区间为 [-0.029, +0.093]，跨过 0，因此被拒绝并保留父配置。该开发划分的阳性比例高于 18.5%–40% 的冻结评测基准，反复多轮后的留出泛化仍需新片段验证。

#### 合并与拆分怎样改变成本

路由拓扑是可演化资产。共享同一指令检查清单与参考锚点的动作、主体、镜头运动和跨镜头遵循准则可合并：合并版四个准则宏平均 F1 为 0.848，4 条分开运行为 0.863，低 1.5 个点；调用从每片段 14.8 次降到 4.2 次。合并版精度略低，同时换来调用次数大幅下降，形成明确的成本—精度权衡。

对没有显式查询锚点的高复杂度准则，策略相反。动作遵循的线索被提示词限定在指定实体上；运动稳定性则可能出现在人物肢体、场景物体或背景几何的任何空间位置。严格质量调优预算允许更多计算时，RSI 可把运动稳定性拆成活着的主体、场景物体、背景三个实体锚定子分区，分别做召回与验证，以免提示词把注意力锁在已命名主体而漏掉背景扭曲。

### 把流程轨迹变成奖励：单轮时空强化学习与共享前缀对齐

#### 中期轨迹与单轮可验证奖励

继续用同一证据接口，模型侧先把流程轨迹内化。Keye-Omni 的中期训练混入 150,000 条 OneCritic 流程轨迹和通用多模态数据，让模型预热结构化工具使用、证据格式与粗粒度时空定位先验，得到中间检查点 Keye-Omni（Mid）；这一步不依赖每标签专用分类头。

单轮可验证强化学习（RLVR）把输入 \((V,P,R)\) 映射到一组裁决前记录，每条只含叶标签 \(ℓ\)、时间区间 \(I\)、框 \(b\) 和客观观察 \(o\)，不含部署理由与严重度。严格人工金标来自双盲标注加独立裁决，每个目标维度约有 3,000 条阳性片段及经核验的干净负例；只写理由而缺少时空证据的答案得分很低。

预测与金标先由冻结判官门控。只有叶标签相同，且冻结判官认为二者指同一主体、区域和物理缺陷时，候选对才进入集合；判官使用 Qwen-3.8-27B，只看语义是否一致，避免把“球拍弯曲” 和同义的“球拍变形” 当成 0 分。每对再按基础权重 \(w_1\)、时间交并比（t-IoU）权重 \(w_2\) 和空间交并比（s-IoU）权重 \(w_3\) 计分，\(w_1+w_2+w_3=1\)，纯音频时 \(w_3=0\)，所以配对质量落在 [0, 1] 内；随后做最大权一对一匹配，预测一条只配一个金标，得到总质量 \(S\)。

奖励按匹配数分支。格式不合法的预测先受正罚；若没有任何匹配（\(M=0\)），按干净片段公式取 \(w_0-w_{fp}N\) 与 0 的较大者，\(N\) 是预测条数，惩罚使分数降到 0 或以下时就截断为 0；若 \(M>0\)，则把预测数 \(N\) 与金标数 \(M\) 送入 0 分母安全的软 Fβ，召回与定位质量由 \(S/M\) 决定，准确率由 \(S/N\) 决定。单轮阶段取 \(β>1\)，更重召回和时空定位；生产对齐阶段取 \(β=1\)，变成平衡软 F1。

下面的原图把单轮展开、判官门控的一对一匹配和三分支奖励画在同一流程里，便于核对每条记录的来源与去向。

![原论文 Figure 9：Single-turn spatio-temporal RLVR (equation (2)).](/audio-research-portal/images/papers/2612.40984/figure-4-fa406fdbbc2d6afa.png)

*论文图 4：单轮可验证强化学习的判官门控配对、交并比计分与统一集合奖励分支（原论文 Figure 9）。*

子图（a）里策略只生成带叶标签、时间区间、框和观察的裁决前记录，组相对策略优化（GRPO）的梯度回到策略更新；子图（b）先由冻结判官把语义不一致的候选排除，再做最大权一对一匹配，避免一条预测重复领取多个金标；子图（c）把格式错误、干净片段和存在匹配 3 种情形分开，分别走格式负罚、截断的干净奖励和软 Fβ。这一集合奖励既惩罚乱报干净片段，也让格式错误单独走格式负罚分支；格式错误不进入截断的干净奖励或软 Fβ 路径，不与软 Fβ 叠加。

#### 生产容差与共享锚点对齐

端到端智能体强化学习复用同一奖励形状，但金标换成审阅者修正预填流程输出后的修复记录，只核对预测的物理缺陷与核心正当理由，忽略表面措辞；\(β\) 改为 1，并提高干净片段上的误报惩罚。生产负例教会模型豁免边界：远处剧院招牌被合法浅景深虚化，应与真正的文字扭曲区分；只看正例会让模型学成“只要模糊文字就报错”。

为降低长流程中的梯度噪声，每个片段的共享提取与路由前缀只计算并缓存一次，停止梯度（\(m=0\)）；在同一锚点下分支采样 \(G\) 条召回与验证轨迹，这两段接收梯度（\(m=1\)）；可选的全局评分被屏蔽（\(m_{sum}=0\)）。每条轨迹的优势按锚点组的奖励均值与标准差归一化，再乘上 1 除以该请求激活准则数，使不同激活维度数的片段等权。这样上游提取噪声不进入同组比较，信用主要落到召回与验证。

必须区分训练方向与生成采样。这里的展开是训练时在当前输入片段上执行评测流程，奖励回传更新 Keye-Omni 权重；它与扩散模型的反向去噪采样以及音轨时间反转属于不同过程。第二周期把规程从扩充改为剪枝，只改变资产演化方向。由于智能体强化学习主动吸收生产误报容忍度，会和严格统一标注发生有意偏离，原文的统一基准只报告单轮 RLVR 后的检查点。

### 受控对照下逐项增益，强化学习结果仍有个别失手

#### 评测协议与公平性边界

评测覆盖 21 条核心准则，每条准则使用冻结的 200 条人工策展片段，阳性比例为 18.5%–40%；构建时还特意加入自动筛查怀疑但人工判净的困难负例，争议样本在抽样前删除。标注两遍独立盲审，分歧走第二位独立审阅而非资深拍板。主指标是三次运行平均的片段级违规检测精确率、召回率与 F1；运行间波动在 ±0.02 内，另有时间交并比（t-IoU）和空间交并比（s-IoU）。

这些结果都是相对策展分布的违规检测，原文未报告绝对难度排序，也未报告人工聆听平均意见分或神经代理质量评分。因为既可能改骨干权重 \(θ\) 又可能改资产 \(H\)，实验分组隔离变量：训练无关对比用同一份经规则调优且带少样本示例的单次调用提示作基线，但允许各骨干通过 RSI 收敛；模块消融固定 Qwen-3.8-Flash；RSI 冻结 \(θ\)；强化学习固定已部署流程后再做后训练后剪枝。报告的准则均值对每条准则等权，与把所有片段合并后重算一个混淆矩阵不同。

受控消融中的精确率、召回率和 F1 是对 4 条指令遵循准则的宏平均；计算时先在各准则内求指标再跨准则平均，所以平均 F1 与用四舍五入后的平均精确率、平均召回率再求调和平均会有细微差别。跨准则宏平均给每条准则同等权重，与把全部样本合并后重算的混合分母不同，也不让片段多的准则主导。

#### 训练无关增益与受控消融

先看权重保持不变的跨骨干对比：单次调用基线让两个骨干共享同一份经官方规则打磨、带多模态少样本示例的提示；加 OneCritic 列则各自经 RSI 收敛。全 11 条视觉准则上，Qwen-3.8-Flash 从 0.709 升到 0.803，报告增加 9.3 个点；Gemini-4-Argon 从 0.761 升到 0.826，增加 6.5 个点，视觉骨干差从 5.2 收到 2.3 个点。10 条音频准则上，Qwen-3.8-Omni-Flash 从 0.747 升到 0.840，增加 9.3 个点；Gemini-4-Argon 从 0.707 升到 0.809，增加 10.2 个点。原文报告 21 条准则逐条上升。

音频端的低点显示任务难处：单次调用在口型同步上，Qwen-3.8-Omni-Flash 为 0.495、Gemini-4-Argon 为 0.468；经流程后分别为 0.663 和 0.659，仍明显低于多数其他音频准则。活跃说话人、说话人归属和声部分离等工具能改善时段与同步，但片段级违规检测 F1 衡量策展分布上的违规判别，听感自然度另需主观评价。

固定 Qwen-3.8-Flash、只保留 4 条指令遵循准则时，完整合并配置的宏平均 F1 为 0.848，每片段调用 4.2 次；让视频描述器偷看生成指令会降到 0.801，去掉结构化检查清单降到 0.808，说明隔离描述与清单本身有贡献。完全拆成 4 条独立运行可得 0.863，时间交并比 0.63、空间交并比 0.46，每片段 14.8 次调用；合并版略损精度换明显调度节省。

顺序召回消融更清楚：把 4 条准则塞进一次调用并同时预测区间、框和结论只有 0.638 F1、0.34 t-IoU、0.18 s-IoU；改成低帧率两步验证升到 0.754，增加 11.6 个点；加裁剪与专用工具升到 0.786，空间交并比从 0.21 到 0.42；再按准则配帧率才到 0.848，增加 6.2 个点。每一步解决不同瓶颈，说明不同环节各有独立贡献，增益应分别归于相应机制。

对 50 例动作遵循错误的首次失败归因显示，单次调用时 37 例来自感知失败，其中 25 例根本未提出缺陷、12 例定位错区；冻结权重的 OneCritic 把总错误从 50 降到 18，消除 32 例，感知失败从 37 降到 6（4 例漏掉、2 例错区）。剩余 18 例里有 12 例落在裁决与规则边界，这才为后续 RSI 提供了可编辑目标。

#### 强化学习结果及失手

下表在固定已部署流程下比较强化学习前的 Keye-Omni（Mid）与单轮 RLVR 后的 Keye-Omni（RL），只列本轮训练过的 7 条视觉与 4 条音频准则，未训练准则被省略；数值仍是片段级违规检测 F1。

| Modality Evaluation Dimension | Criterion | Keye-Omni (Mid) | Keye-Omni (RL) | ∆ |
| --- | --- | --- | --- | --- |
|  | Action Adherence⋆ | .918 | .948 | +3.0 |
|  | Multi-Shot Adherence⋆ | .877 | .918 | +4.1 |
| Instruction Adherence |  |  |  |  |
|  | Camera-Motion Adherence⋆ | .894 | .874 | −2.0 |
| Video (7) | Subject Adherence⋆ | .725 | .873 | +14.8 |
| Consistency | Reference-Image Consistency⋆ | .723 | .835 | +11.2 |
| Motion Quality | Motion Stability⋆ | .772 | .842 | +7.0 |
| Visual Quality | Text Legibility⋆ | .853 | .876 | +2.3 |
| Video Mean (7 RL criteria) |  | .823 | .881 | +5.8 |
|  | Dialogue Adherence⋆ | .820 | .899 | +7.9 |
| Audio Instruction Adherence |  |  |  |  |
|  | Voice Attribute Accuracy⋆ | .704 | .798 | +9.4 |
| Audio (4) |  |  |  |  |
|  | Active-Speaker Alignment⋆ | .740 | .758 | +1.8 |
| Audio-Visual Synchronization |  |  |  |  |
|  | Lip-Sync Synchronization⋆ | .517 | .646 | +12.9 |
| Audio Mean (4 RL criteria) |  | .695 | .775 | +8.0 |
| Overall Mean (11 RL criteria) |  | .777 | .842 | +6.6 |

表内 11 条准则的均值从 0.777 升到 0.842，报告增加 6.6 个点；其中 7 条视觉均值从 0.823 到 0.881，增加 5.8 个点，4 条音频均值从 0.695 到 0.775，增加 8.0 个点。增益较大的有主体遵循 +14.8、口型同步 +12.9、参考图一致性 +11.2 和音色属性准确 +9.4，和加强细粒度实体、参考匹配与声画同步的目标一致。

表内唯一负差是镜头运动遵循，从 0.894 降到 0.874，减少 2.0 个点；原文说明它仍高于 Gemini-4-Argon 加流程时的 0.867。在同样 7 条视觉基准上，Keye-Omni（RL）的 0.881 比 Gemini-4-Argon 加流程的 0.848 高 3.3 个点，也比 Qwen-3.8-Flash 加流程的 0.838 高 4.3 个点，但这是特定 7 条准则和固定流程下的对比，结论范围限于该设置。

表内只给三次运行均值，未逐格报告置信区间；运行间波动按协议在 ±0.02 内。这些数值差的统计显著性未逐格报告，应结合区间另行核验。口型同步即使升到 0.646，仍是表内最低的准则，说明高精度同步仍是失败区。

### 收益的代价：后训练后剪枝省 34% 词元，物理与复现边界仍在

#### 强化学习之后的剪枝账本

模型把部分判断内化后，第二轮 RSI 可以把之前为未校准权重加的防御条款和冗余调用删掉。200 条运动稳定性片段上，强化学习前的 Keye-Omni（Mid）配第一周期流程时，每片段平均 40,000 输入词元、10,000 输出词元、8.4 次调用，F1 为 0.772；同模型改成直接调用是 8,000/2,000 词元、1.0 次调用，F1 掉到 0.708。强化学习后 Keye-Omni（RL）配原流程为 0.842；直接调用升到 0.743，比强化学习前直接调用高 3.5 个点，但仍比完整流程低 9.9 个点。

强化学习后的新流程用精简提示重跑 RSI 后，降到 26,400 输入、6,600 输出词元，原文报告平均词元用量减少 34%，调用从 8.4 次降到 5.5 次，而 F1 仍为 0.842。这里比较的是特定 200 条运动稳定性基准，不是所有 21 条准则的平均账单；输入与输出词元合计从 50,000 到 33,000 的百分比与表内 34% 一致。

下面的原图上半部保留强化学习前后流程与直接调用的词元、调用和 F1 对照，下半部给出两类仍会失败的条件。

![原论文 Figure 12：Post-RL simplification and physical boundaries (sections 6.4 and 7).](/audio-research-portal/images/papers/2612.40984/figure-7-ff99eb9e415f708c.png)

*论文图 7：强化学习后流程剪枝的词元与调用账本，以及两类仍然模糊的物理失败边界（原论文 Figure 12）。*

子图（a）的核心在于把已内化的判断从外置提示移回权重，再以精简流程运行：相同 0.842 的显示值下，调用从 8.4 降到 5.5，输入输出词元从 40,000/10,000 降到 26,400/6,600。子图（b）保留两类物理边界：蒸汽或快速运动模糊遮住手与器具接触，使接触力学本身含混；语音、背景音乐和画外说话人重叠，人物又转成侧脸时，活跃说话人和口型归属仍容易错。

#### 仍然无法靠流程消掉的边界

流程工程能恢复被下采样、混音或低帧率遮掉的证据；当稀有字形、未见过的物理声音、力学或光学违例以及复杂逻辑指令超出骨干模型知识时，加长规则也难补足基础世界知识。跨镜头空间和光照连续性、全局电影审美也会被局部裁剪与短时间窗牺牲；正交拆解换来清晰规则检查，却牺牲了一部分整体品味判断。

外部工具还会域偏移。InsightFace 在侧脸或动画上、光学字符识别在风格化文字上、TransNetV2 在闪光转场上、HTDemucs 在强混响下都会退化；盲信错误读数会产生系统性误判，因此仍需多模态模型交叉检查工具候选。越新生成的伪影越可能不在现有规则、技能和工具覆盖内；标签本身也受人工边界争议限制，追边际分数易过拟合标注者偏好。

下表来自生产轨迹中观察到的失败模式，按模态列出根因和在 OneCritic 中的对应缓解，可作为排查清单而不是穷尽分类。

| Modality | Failure Mode | Root Mechanism in MLLMs | Mitigation in OneCritic |
| --- | --- | --- | --- |
|  | Tiny-region | Whole-frame downsampling dilutes | Sequential Recall →RoI crop & zoom |
|  |  | < 1% area |  |
| Video |  |  |  |
|  | Transient / | Low uniform fps skips brief breaks | 24 fps TransNetV2 + local 16 fps resampling |
|  | shot-cut | & hard cuts |  |
|  | Encoder-blindness | Semantic ViTs discard low-level | Optical flow, prompt-free OCR, InsightFace |
| warp & ID metrics |  |  |  |
|  | Priming / | Prompt P biases captioning & locks | Unprimed captions + RSI Split routing |
|  | tunneling | entity focus |  |
|  | Subtitle-copying | Visually reads burned-in text over | Audio-only Qwen3-ASR + ForcedAligner |
| Audio |  | spoken audio |  |
|  | Spectral-masking | Loud speech hides quiet BGM/SFX | 2-stem HTDemucs / 3-stem CDX23 |
|  |  | (∼7 tok/s) |  |
|  | Profile-lipsync | Coarse audio tokens & profile views | Silero VAD + TalkNet-ASD + SyncNet |
| blur AV offset |  |  |  |

表内把 < 1% 面积的小区域、低帧率漏掉的瞬时断点、语义编码器丢失的扭曲与身份、提示诱导、视觉字幕覆盖语音、约 7 个词元/秒编码下的频谱遮蔽以及侧脸口型等，分别对应到局部裁剪、高帧率重采样、光流与光学字符识别、隔离描述、盲听识别、声部分离和同步工具。条目给出的是“机制—工具” 映射，具体生产案例的修复程度仍需结合工具域偏移和错误读数的交叉核验。

#### 复现前提与工程选择

公开复现要分开三件事：代码是否公开、权重是否可下载、系统是否可直接运行。本次来源核验未发现与作者绑定并确认可用的公开代码、权重、数据或演示资源；原文也未给出可一键运行的入口，因此论文中的生产部署表述与公开可下载复现资源应分别看待。Qwen 与 Gemini 是外部骨干，Keye-Omni 是内部模型；能否取得相同检查点、训练轨迹、人工金标与审阅者修复负例均未确认。

原文未披露 GPU 或 TPU 型号与数量、训练步数、总耗时、优化器、学习率、批大小、温度与采样参数、组大小 \(G\) 的数值、工具时延与显存；也未披露音频采样率、声道数、码率、隐藏维度、码本大小、RTF、首词延迟或前瞻窗口。复现规格中这些项只能按原文留为未披露，避免填入惯例默认值。

工程选型因此要按边界决定。固定低层、单次可判的纹理或格式过滤仍适合小型专用模型；需要跨模态证据、规则快换与时序定位的生产评测，适合把通用全模态模型放进可审计流程；要让模型脱离冗长防御提示仍需用轨迹做强化学习，且上线前必须在新鲜留出片段检查选择乐观偏差。把系统用于视频扩散在线后训练仍是下一步计划，现有证据覆盖离线评测与数据筛选路径。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测对象为带音轨的视频片段，主要走离线审计；原文未披露音频采样率、声道数、码率或编解码器。音频编码器工作点约 7 个词元/秒（约 140 ms/词元）；局部语音与同步检查涉及低于 200 ms 的音画偏移、2 路或 3 路声部分离、语音活动与活跃说话人锚点。视频侧有 24 fps 切换检测与按需 16 fps 局部重采样；实时 RTF、首词延迟和前瞻窗口未披露。
- **训练与评测数据**：21 条准则各 200 条冻结策展片段，阳性比例 18.5%–40%，含人工判净的困难负例；动作遵循开发划分 200 条，其中 107 条阳性。严格单轮强化学习使用双盲加独立裁决金标，每个目标维度约 3,000 条阳性及核验干净负例；中期训练混入 150,000 条 OneCritic 流程轨迹，智能体强化学习使用审阅者修复的预填输出和困难负例。通用预训练数据构成未披露。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号、数量、训练时长、总步数或能耗；只报告 150,000 条轨迹的中期训练、单轮可验证强化学习与共享前缀智能体强化学习两个后训练配置，以及外部 Qwen 与 Gemini 骨干。
- **核心超参数与配置**：优化器、学习率、批大小、温度、采样参数与自适应组大小未披露。可核验项包括：β&gt;1 用于单轮可验证强化学习，β=1 用于生产对齐；配对分数权重满足 w1+w2+w3=1，纯音频 w3=0；格式与误报惩罚为正值，智能体强化学习提高干净片段误报惩罚。RSI 门控要求三次运行均值严格大于波动、95% 区间下界严格大于 0，五子标签宏平均增益严格大于 0.04 且精确率与召回率不得下降；严重度 s≥2 可提前短路。
- **推理速度与部署开销**：未见 RTF、首词延迟、设备显存或总参数量。运动稳定性 200 条片段上，第一周期流程为每片段 40,000 输入/10,000 输出词元、8.4 次调用；强化学习后精简流程为 26,400/6,600 词元、5.5 次调用，词元减少 34%，F1 仍为 0.842。四准则指令遵循合并版为 4.2 次调用，分开运行 14.8 次。
- **开源产物与协议状态**：本次未发现来源绑定且确认可用的作者公开代码、权重、数据或演示；论文未给出可直接运行入口。自动评测与数据质量筛选为生产部署状态，但生产系统并不等于公开资源，外部骨干与内部 Keye-Omni 检查点可否获取也未确认。
- **附录与补充材料要点**：附录 A 归纳跨模态捷径、约 7 个词元/秒音频与 2–4 fps 视频的表示粒度下限、提示锚定注意力隧道、脚手架生命周期和物理歧义；附录 B 按粒度缺口、计算卸载与模态隔离三原则筛选工具，并记录淘汰 AudioSet AST 与 CLAP（开放词汇音效 AUC 约 0.55）；附录 C 说明文本、镜头运动、多参考图和感知锚点如何改变准则相对复杂度与漏检风险。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.40984v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：固定骨干的非权重更新对照覆盖视觉 11 项与音频 10 项，宏平均 F1 提升约 6.5 至 10.2 个百分点，并给出调用数与 token 成本交换。

- 核心优势：统一证据记录把客观观察与部署裁定分离，配合双沙箱单轴 RSI 和语义门控、tIoU/sIoU 软集合奖励，形成可追溯的机制设计。

- 核心优势：Instruction Adherence 累积消融从 0.638 到 0.848，RL 后 11 项均值提高但同时如实列出 Camera-Motion 退化，RSI 拒收案例也说明统计门控。

- 主要短板：主基准是每项 200 条内部精选分布，只给三次均值及含义未定义的±0.02，缺逐项置信区间和标注者一致性统计，代理式 RL 亦难与严格 RLVR 并表。

- 主要短板：未报告墙钟延迟、吞吐、硬件和显存或单位成本实测，因此 token 与调用下降无法证明实时或部署成本优势。

- 主要短板：与专门评估器只有能力定性对照而无同基准定量数值，Motion Stability 实体拆分也缺同预算拆分前后宏平均消融。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
