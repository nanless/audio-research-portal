---
title: "Internalizing the Unspoken: Test-Time Self-Distillation for Implicit Response Control in Speech Language Models"
date: 2026-12-17
draft: false
tags: [语音对话系统, 知识蒸馏, 测试时自适应, LoRA, 长上下文]
categories: [论文速递]
description: "SOFT 用冻结语音语言模型的全历史前向作教师、短窗加会话快权重作学生，在无标签逐轮自蒸馏中保持情感、韵律与长程偏好控制；主结果支持这条路线，但精确记忆、实时性与骨干的单轮副语言反应能力构成边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.25816"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SOFT：把语音对话中的隐式响应状态写入会话快权重"
paper_digest_original_title: "Internalizing the Unspoken: Test-Time Self-Distillation for Implicit Response Control in Speech Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.25816v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.25816v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.25816v1.pdf"
paper_digest_version_manifest_sha256: "8ea6657c2b98865dc7c0bfbcc24155a7a67f666809d9bce6abd5668dbeb7bba2"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"setting","id":"setting.long-context","label":"长上下文"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SOFT 用冻结语音语言模型的全历史前向作教师、短窗加会话快权重作学生，在无标签逐轮自蒸馏中保持情感、韵律与长程偏好控制；主结果支持这条路线，但精确记忆、实时性与骨干的单轮副语言反应能力构成边界。"
paper_digest_reader_sections: [{"heading":"文字相同并不决定回复：多轮语音里的情感、韵律与早期偏好","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结骨干上的双视图自蒸馏：全历史教师与短窗学生","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐层低秩校正与一秒语音输入的张量去向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"逐轮 3 步更新、衰减携带与单独的反向传播","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果：控制能力收益与精确记忆边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"收益拆分、记忆形式竞争与失败回合","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用前提、逐轮代价与复现范围","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Tencent Hunyuan"],"name":"Yuxiang Wang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Kunyu Feng"},{"affiliations":["Tencent Hunyuan"],"name":"Haoning Xu"},{"affiliations":["Tencent Hunyuan"],"name":"Shengbo Cai"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yingda Shen"},{"affiliations":["Tencent Hunyuan"],"name":"Liqiang Zhang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "2216f1bf29afc5b74a8a439bf38b03b55dfeca7784b9eb9469e9fc3028ff2b6b"
paper_digest_sidecars: {"citation.bib":{"sha256":"33aa53db4a8a8a22f3631a270d1e97de4cb781340acf13d1cdda86bc5a3622b5","url":"/audio-research-portal/client/papers/2026-12-17/2612-25816/citation.bib"},"citation.json":{"sha256":"0c3e2321661f9450ad01e565e8ae546a6747062eb3ad7c5fe368e5f939b3085a","url":"/audio-research-portal/client/papers/2026-12-17/2612-25816/citation.json"},"citation.ris":{"sha256":"23765f9b71c47aa6c78342d0ed318aaf37436bc20b9758a2f9e30a84663f7eb3","url":"/audio-research-portal/client/papers/2026-12-17/2612-25816/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4af8a99c8f1088bda1563a2c2ce660bfd3fd6d39ea9e39553a3cb25c8f274261","url":"/audio-research-portal/client/papers/2026-12-17/2612-25816/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "580b5ebfb876818bf8e69973e9220906838ec9654cd386c7c1ff060ebc2c11fd"
paper_digest_api_reader_plan_sha256: "16444d2b8db99cc59d4d9e7200d18e25375148ce4b85d464f2a8946f2692ffed"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ea2df5876aaf71d505f623f493bdcf6fe14f24552d92b048591c395888e6434c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "82fb7ae5ec3b8d1d26e03eee5365ef34d1a8bd343916f8fe66f3ad563d005be5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0f502278829270b2c02b94218887d7ceeacf13046eab83b92a07317df29b16be"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ed4ba4bae9a494dc7ea28ddb5fe7a843e676a9a3d9cce694e411978397640853"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SOFT：把语音对话中的隐式响应状态写入会话快权重

> 英文题目：*[Internalizing the Unspoken: Test-Time Self-Distillation for Implicit Response Control in Speech Language Models](https://arxiv.org/abs/2612.25816v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio) → [长上下文](/audio-research-portal/papers/?concept=setting.long-context)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.6/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 7.2/10 | 影响力 7.2/10 | 开源 6.0/10 | 可复现 7.4/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Yuxiang Wang：The Chinese University of Hong Kong, Shenzhen；Tencent Hunyuan
- Kunyu Feng：The Chinese University of Hong Kong, Shenzhen
- Haoning Xu：Tencent Hunyuan
- Shengbo Cai：Tencent Hunyuan
- Yingda Shen：The Chinese University of Hong Kong, Shenzhen
- Liqiang Zhang：Tencent Hunyuan
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.

## 📌 核心摘要

**问题与瓶颈：** 在长时口语对话中，语音语言模型（SLM）的回复方式常由声音状态而非重复文字决定：情绪可在中性词句下漂移，紧迫度可由平静转为急促，早期“只要可直接粘贴的话术、不要安慰”的软偏好也会在数十轮后继续生效。完整历史解码虽保留文本，却会稀释声音里的跨轮线索；短窗解码丢失早期状态；把声音状态压成文本笔记又会丢掉交付方式。

**核心思路与方法架构：** SOFT 的核心直觉是不把会话状态写进提示，而让它在冻结骨干之外的少量快速权重（fast weights）中演化。每次会话维护 81,920 个（复现骨干 131,072 个）低秩适配（LoRA）参数；快速权重插入 thinker 文本解码器的若干层，每轮从衰减后的上一状态出发，执行 3 步 Adam 更新，学习率和携带量分别按 0.92 与 0.85 逐轮衰减。到当前轮，教师读取完整历史且不带快速权重，只作前向；学生读取当前轮与前两轮并携带快速权重，二者在共同短窗位置比较经温度缩放的下一词元概率分布，以对称 Kullback–Leibler（KL）散度作无标签自蒸馏。更新后的状态带入下一轮，学生贪心解码回复并写回自身历史，使下一轮教师读到学生造成的对话轨迹；SOFTFC 保留同一状态但改用完整历史解码。

**关键实验与核心代价：** 在 Table 2 的两套骨干对照中，SOFT 对短窗与全历史基线的目标控制分（Control）改善方向一致；主骨干 Qwen3-Omni-Thinking 的文本到语音合成（TTS）会话由三类评估者平均时，SOFT 相对全历史基线在情绪、韵律、软偏好上的 Control 提升约为 +0.26、+0.18、+0.87，对短窗基线增益更大。若只看 DeepSeek 判分的主骨干 TTS，三项 Control 分别为 3.55 对 3.27、3.93 对 3.78、2.84 对 1.95（SOFT 对全历史基线）。在真实用户-SLM 子集上，3 名盲听且不获状态标签的人工评分者给出的情绪分为 3.68 对 3.01，软偏好为 3.12 对 2.33。逐字精确记忆划出边界：100 个 TTS 会话中 SOFT 命中率为 0.13，低于全历史的 0.41，而 SOFTFC 为 0.60。相对全历史基线，单张 H20 上每轮平均耗时从 63.7 秒升至 67.8 秒，峰值显存从 76 GB 降至 68 GB；作为对照，短窗基线为 62.3 秒和 61 GB，SOFTFC 为 69.3 秒和 78 GB。

**适用边界与深读导览：** 这些收益依赖骨干已能对单轮副语言线索作出反应，且实验只在 2 个以文本回复的骨干上验证；ParaBridge 先让模型对线索作出反应，SOFT 才把该反应跨轮携带，缺少该反应时声音承载的收益会受限。真实用户部分是静态日志回放，模拟用户只覆盖情绪与韵律各 30 个会话，软偏好未做交互模拟；快速权重不擅长逐字记忆，教师每轮仍需完整历史，帧级流式、长会话增长后的总成本与反馈稳定性尚未覆盖。深读可围绕三条主线核查：固定历史与短窗解码器时状态项和历史项各贡献多少，逐字记忆为何需要快速权重与全历史互补，以及每轮教师前向与 3 步反传如何换取控制收益和显存变化。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/JensenYX/SOFT> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文字相同并不决定回复：多轮语音里的情感、韵律与早期偏好

在语音对话中，每一轮先由用户说话提供音频，随后语音语言模型给出文本回复，助手下一轮再继续听用户说。即使文字相同，合适的回复仍取决于若干未在当前轮重述的状态：愤怒渐退为疲惫、平静语速转为急促，或早期设定的表达方式继续有效。这些状态要沿声音轨迹与长程历史来辨认；单看当前轮文字或最近几轮窗口，线索会随对话推进而变淡。

例如，第 3 轮用户要求“只给可直接粘贴的原文，不要空话”，此后近 50 轮里，用户始终未重述这项偏好。到第 53 轮，用户只说错过了客户截止日期、自己把事情弄得更糟并请求帮助；此时 SOFT 若仍遵照早期约定，就会给出可直接粘贴的措辞，而泛泛安慰则会丢失早期偏好。语音侧也有相应情形：同一句询问移动端屏幕共享方式的话，在普通声音与急促声音下，需要详略不同的回答。

把状态放在提示或文本记忆里会留下两类缺口。要求用户每轮明说偏好或情绪，与自然对话习惯有距离，也跟不住连续漂移的声音状态；把全部历史重新输入模型，注意力在长提示上趋于分散，副语言轨迹比文字更容易被淹没。文本笔记能记录“用户很急” 这类标签，而“听到急促声音就压缩步骤” 的行为选择更适合由参数状态承载。短窗方案只看当前轮和前两轮，成本较低，窗口外的早期状态就失去了可用通路。

形式上，会话由依次发生的用户话语 \(u_1,\ldots,u_T\) 组成，第 \(t\) 轮方法依据自己截至当前轮的历史 \(H_t=(u_1,a_1,\ldots,a_{t-1},u_t)\) 生成文本回复 \(a_t\)，骨干参数保持冻结。独立标注显示，仅看转写文本判断情感与韵律状态的准确率分别为 0.43 和 0.31，连同音频一起判断则升到 0.89 和 0.93；软偏好使用早期明说的文字线索，因而单独处理。可见，由声音承载的控制倾向需要被保存并带到后续轮次。

### 冻结骨干上的双视图自蒸馏：全历史教师与短窗学生

SOFT 的实质增量在于把会话状态从提示移到一小套快权重：短窗基线读取当前轮及此前 2 轮且没有状态；全历史基线读取完整历史并用冻结模型解码；Memo 则在全历史基线上附加文本笔记。SOFT 以全历史前向充当教师，把会话快权重交给短窗学生，再从短窗解码；SOFTFC 保留同一套快权重并改从全历史解码，用来区分“状态” 与“长上下文词元供给” 两项作用。

每一轮先追加当前用户话语。教师用同一个冻结骨干读取完整历史，只产生下一词元的对数几率供分布对齐；学生在同一骨干的晚层加上快权重，读取短窗并产生对应位置分布。二者在共享后缀的相同位置对齐，最小化对称 KL 散度，随后做 3 步梯度更新，再用更新后的学生贪心生成文本回复并写回历史。监督信号来自两种上下文的预测差。

下面的双栏流程示意并排呈现数据构造与逐轮适配：左栏从多模型剧本、合成语音和真实数据形成基准，右栏展示全历史教师、短窗学生、层间增量更新与回复写回之间的关系。图中两条对话在末轮使用相同文字和韵律，却因早期轨迹不同而需要不同回答，这正是快权重所要携带的差异。

![原论文 Figure 2：Overview of SOFT. The left panel shows data construction, where LLMs script dialogues that pair…](/audio-research-portal/images/papers/2612.25816/figure-2-c18a8b758dc30c03.png)

*论文图 2：SOFT 数据构造与逐轮自蒸馏示意：共享冻结骨干的教师、学生和会话快权重（原论文 Figure 2）。*

右栏围绕同一冻结模型的两个视图展开：教师读取全历史，使用冻结骨干的原始通路；学生读取短窗并在晚层叠加快权重。每轮只更新层上的增量，随后把学生回复写回共享历史。示意为节省版面画了最近两轮，实际短窗为当前轮加此前两轮；两段对话的末轮文字与韵律相同，但一段愤怒渐退、一段焦虑累积，所以学生分别采取接手收尾与安抚保留。左栏还标出合成语音经词错误率与韵律对齐过滤，真实用户分支则直接从在线采集进入音频片段与基准。

### 逐层低秩校正与一秒语音输入的张量去向

#### 一秒输入与逐词元隐藏状态

取符合真实子集采集规格的 1 秒 16 kHz 单声道用户话语作教学样本，波形含 16,000 个采样点。原文未披露骨干音频前端的帧率、音频词元率、码率或词表大小，因此这里仅把语音经冻结前端与骨干后的当前隐藏序列长度记为 \(N_t\)，并取主骨干隐藏宽度 \(d=2048\)。第 \(t\) 轮的学生输入为当前轮及此前 2 轮，教师输入为完整历史，二者都截止于当前用户话语、尚未包含 \(a_t\)。

在每一个目标解码块 \(\ell\) 上，取某一词元的隐藏向量 \(h_{\ell}\in\mathbb{R}^{d}\)。会话快权重由下投影 \(A_{\ell,t}\in\mathbb{R}^{d\times r}\) 与上投影 \(B_{\ell,t}\in\mathbb{R}^{r\times d}\) 组成，主骨干取 \(r=4\)、块集合 \(L=\{38,40,42,44,46\}\)（共 48 块）。校正为 \(u_{\ell,t}=h_{\ell}A_{\ell,t}B_{\ell,t}\)，仍落在 \(d\) 维残差流中；序列上每个词元分别计算。主骨干每层有 \(2dr=16,384\) 个会话参数，5 层合计 81,920 个，复现骨干的 4 层和 \(d=4096\) 合计 131,072 个。

#### 校正上限与对称蒸馏损失

\(A_{\ell}\) 以 \(10^{-4}\) 的标准差随机初始化，\(B_{\ell}\) 初始为 0，因此会话开始时校正为 0。每个词元先算校正范数，再取 \(\alpha_{\ell,t}=\min(1,c/(\|u_{\ell,t}\|_2+\epsilon))\)，并写回 \(\tilde h_{\ell}=h_{\ell}+\alpha_{\ell,t}u_{\ell,t}\)；其中上限 \(c=1.5\)，稳定项 \(\epsilon=10^{-6}\)。当校正过大时它按比例缩小，避免单个词元把冻结块的表示推离过远；范数按词元取，所以上限与上下文长度无关。校正加在晚层集合，最后块及其后续仍可修正该表示。

教师与学生都在短窗共享后缀的 \(m\) 个位置上取对数几率，用温度 1.2 的 softmax 得到 \(p_T\) 与 \(p_S\)，再最小化 \(J_t=0.5\,\mathrm{KL}(p_T\parallel p_S)+0.5\,\mathrm{KL}(p_S\parallel p_T)\)，并按原文通常的 \(\tau^2\) 方式缩放。共享后缀使用相同位置编号，避免把全历史与短窗之间的位置偏移误当成内容差。教师分布只作为输出监督；随后的反向传播把损失变成会话快权重的更新方向，更新后的学生分布再驱动回复生成。

### 逐轮 3 步更新、衰减携带与单独的反向传播

每个会话开始时重新初始化快权重，轮间只保留上一轮经过衰减的状态。原式写作 \(\phi_t^{(0)}=\rho\phi_{t-1}^{(K)}\) 与 \(\eta_t=\eta_0\gamma^{t-1}\)，其中 \(\rho=0.85\)、\(\eta_0=2\times10^{-3}\)、\(\gamma=0.92\)；因为 \(\rho\) 分别乘在低秩因子 \(A\) 与 \(B\) 上，实际乘积 \(AB\) 每轮保留 \(\rho^2\approx0.72\)。每轮做 \(K=3\) 步 Adam，并在轮末重置优化器状态，因此跨轮携带项只有快权重，一阶与二阶动量只服务当轮更新。

尽管损失对共享后缀的 \(m\) 个位置求和，梯度并不均匀。教师和学生读取同一段后缀，差别只来自被短窗删掉的更早历史；在用户与音频词元上二者本就大体一致，差异集中在助手历史回合以及即将生成回复的首个位置。原文测得这些位置占 36% 的词元，却接收到 73% 的梯度范数，所以从短窗去匹配教师，实际上迫使快权重补上这轮之前改变回复的长期状态。

反向传播只在每轮的 3 次学生计算中发生，用来更新快权重；冻结骨干和教师保持无梯度。更新完成后，系统用贪心方式按词元自回归解码文本回复，生成过程依据当前模型分布向前推进。回复被写回历史，下一轮教师才读得到；这正是原文所说自蒸馏在测试时发生的含义：更新直接来自当前会话的实时分布。

由于写回的是学生自己生成的回复，下一轮教师读到的历史比全历史基线自己生成的轨迹更贴近用户状态，于是给出更清楚的目标，学生再继承这一改进；这个闭环解释了 SOFT 为何能超过它蒸馏的全历史基线。该证据强调的是不同历史输入带来的教师改进：在相同输入与同一教师条件下，学生目标仍是复现教师。早期失误理论上可能沿着闭环放大，后文的失败分析、教师每轮重读全历史以及状态衰减共同限定了它的影响范围。

### 主结果：控制能力收益与精确记忆边界

#### 数据、阈值与评分者

评测包含情感、韵律、软偏好和精确记忆 4 族。前 3 族各有 100 个文本转语音（TTS）会话和 20 个真实用户与语音助手会话；情感、韵律会话长 18 轮，软偏好长 64 轮，精确记忆为 100 个 17 至 36 轮 TTS 会话。多个大语言模型先写剧本，Qwen3-TTS 为多数用户轮合成语音；真实子集保留自然语音。TTS 片段在词错误率（WER）超过 5%（>5%）或韵律对齐低于 0.8（<0.8）时剔除；原文只给出这两条越界规则，恰好等于阈值时的动作未说明。

真实子集的 WER 只作转录质量统计；该子集以标注者能否核实该轮状态作为保留依据。计分轮在运行任何方法之前固定：TTS 为情感 47、韵律 174、软偏好 43，真实子集为 12、44、11，精确记忆 100；所有方法评同一批保留轮。打分包括 1 至 5 的 Overall 与针对目标能力的 Control，数值越高越好；精确记忆用规则命中率，回复需逐字说出早期标签或短语才算命中。

人工侧由 3 名评分者聆听用户音频并仅评匿名文本回复；自动侧 DeepSeek-V4-Flash 与 Gemini-3.5-Flash 读取对话文本和真实状态标签。真实语音主表行采用人工评分。人工一致性为组内相关系数 ICC 0.78 与 Krippendorff α 0.72。状态标签是裁判的输入条件，SOFT 自身只使用对话与学生回复。

#### 完整主结果与边界

下表按原主表完整列出两套骨干、两种自动裁判、人工 TTS、人工真实语音与精确记忆的全部结果；隐式状态格为 Overall/Control，精确记忆行是命中率。表内每个数是该方法按自身回复历史所得回合分数的均值，按回合独立求平均；正文所说跨 3 个 TTS 评分器的增幅，是先把每个评分器的 Control 差算出再作评分器层面的宏平均。

| Evaluator | Short | Qwen3-Omni-Thinking Full | Qwen3-Omni-Thinking Memo | Qwen3-Omni-Thinking SOFT | SOFTFC | Short | MiMo-Audio-Thinking Full | MiMo-Audio-Thinking Memo | MiMo-Audio-Thinking SOFT | SOFTFC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Emotion |  |  |  |  |  |  |  |  |  |  |
| DeepSeek | 3.46/3.15 | 3.30/3.27 | 3.45/3.31 | 3.51/3.55 | 3.44/3.40 | 2.31/2.06 | 2.24/2.13 | 2.46/2.15 | 2.43/2.29 | 2.37/2.31 |
| Gemini | 3.39/3.09 | 3.23/3.19 | 3.34/3.23 | 3.41/3.47 | 3.44/3.41 | 2.26/2.01 | 2.19/2.07 | 2.52/2.20 | 2.36/2.24 | 2.39/2.21 |
| Human | 3.63/3.31 | 3.47/3.43 | 3.30/3.35 | 3.72/3.64 | 3.66/3.69 | 2.47/2.23 | 2.41/2.29 | 2.32/2.01 | 2.54/2.38 | 2.59/2.44 |
| Human, real | 3.12/2.89 | 3.25/3.01 | 3.17/3.26 | 3.53/3.68 | 3.45/3.60 | 2.29/1.94 | 2.17/2.08 | 2.43/2.36 | 2.40/2.25 | 2.51/2.30 |
| Prosody |  |  |  |  |  |  |  |  |  |  |
| DeepSeek | 3.57/3.66 | 3.69/3.78 | 3.81/3.55 | 3.76/3.93 | 3.92/4.10 | 2.41/2.49 | 2.53/2.61 | 2.38/2.25 | 2.59/2.76 | 2.66/2.71 |
| Gemini | 3.51/3.59 | 3.63/3.71 | 3.70/3.49 | 3.77/3.87 | 3.74/3.99 | 2.36/2.43 | 2.46/2.56 | 2.47/2.31 | 2.53/2.64 | 2.61/2.73 |
| Human | 3.44/3.53 | 3.56/3.64 | 3.67/3.63 | 3.63/3.86 | 3.79/3.83 | 2.29/2.36 | 2.41/2.48 | 2.55/2.17 | 2.51/2.61 | 2.47/2.64 |
| Human, real | 3.67/3.52 | 3.42/3.68 | 3.89/3.55 | 4.05/3.89 | 3.92/3.94 | 2.53/2.77 | 2.61/2.69 | 2.48/2.80 | 2.62/2.95 | 2.56/3.03 |
| Soft preference |  |  |  |  |  |  |  |  |  |  |
| DeepSeek | 2.15/1.73 | 1.97/1.95 | 2.72/2.97 | 2.80/2.84 | 2.65/2.58 | 1.41/1.13 | 1.29/1.24 | 1.58/1.77 | 1.63/1.61 | 1.66/1.54 |
| Gemini | 2.09/1.64 | 1.89/1.86 | 2.60/2.68 | 2.73/2.69 | 2.66/2.76 | 1.36/1.09 | 1.23/1.19 | 1.43/1.64 | 1.57/1.51 | 1.54/1.56 |
| Human | 2.37/1.94 | 2.19/2.14 | 2.88/2.96 | 2.97/3.04 | 2.84/2.79 | 1.56/1.28 | 1.46/1.39 | 1.80/1.55 | 1.76/1.79 | 1.82/1.71 |
| Human, real | 2.20/1.74 | 2.35/2.33 | 2.79/2.82 | 3.01/3.12 | 2.87/3.03 | 1.68/1.31 | 1.59/1.60 | 1.96/1.83 | 2.07/1.88 | 2.21/1.99 |
| Exact memory, hit rate |  |  |  |  |  |  |  |  |  |  |
| Rule-based | 0.00 | 0.41 | 0.48 | 0.13 | 0.60 | 0.00 | 0.29 | 0.35 | 0.05 | 0.37 |

在 Qwen3-Omni-Thinking 主骨干上，对 3 个 TTS 评分器取宏平均后，SOFT 的 Control 相对全历史基线提高约 0.26（情感）、0.18（韵律）和 0.87（软偏好）；韵律的 Overall 也保持在基线之上，说明收益集中于目标控制，泛化措辞基本稳定。MiMo-Audio-Thinking 上排序一致但幅度为 0.14、0.12 和 0.36，应读作方向复现，效应量小于主骨干。所有人工行中，SOFT 的 Control 都超过短窗与全历史两条上下文基线，包括真实语音；它也有未居首的格子，例如主骨干软偏好上文本记忆的部分 Control 更高，部分韵律格由 SOFTFC 领先。

精确记忆给出互补边界：主骨干上短窗、全历史、文本记忆、SOFT 与 SOFTFC 的命中率依次为 0.00、0.41、0.48、0.13、0.60，次骨干为 0.00、0.29、0.35、0.05、0.37。小快权重的容量难以覆盖任意字符串，单用 SOFT 低于全历史；全历史在大段提示中常改写或漏掉目标，SOFT 学到的拉动叠加在全历史解码上，使 SOFTFC 超过两条基线。精确记忆因此构成快权重与长上下文互补的边界。

#### 配对汇总、交互用户与移除 ParaBridge

显著性有两种口径。盲评成对比较先把每个家族的所有计分轮合并做双侧符号检验并排除并列，SOFT 对全历史基线在 3 个 TTS 家族的 p 值都小于 0.05；会话级分析则先在每个会话内求均值，再做按会话聚类自助法与随机截距混合模型，降低同一会话多轮间相关性的影响。真实子集直接对比文本记忆时，情感与韵律按会话显著，软偏好的统计显著性受 11 个计分轮限制：逐轮 p=0.065，按会话差为 +0.29、95% 区间为 −0.07 至 0.64，自助法 p=0.091、混合模型 p=0.118，总体方向一致但证据有限。

把用户换成按会话卡片和此前方法自身回复生成下一轮的模拟用户后，用户文本与韵律标签会随方法回应改变，再由 TTS 发声并通过同一过滤；主骨干上 SOFT 对全历史基线的 Control 增益在情感与韵律上由回放的 +0.28、+0.15 变为 +0.31、+0.18。移去 ParaBridge、改用原骨干并保持全部超参数不变时，SOFT 在情感、韵律和软偏好上仍提高 0.15、0.09 和 0.80，说明声音两族依赖骨干已能在一轮内作出的副语言反应，软偏好更多依赖文字指令。

### 收益拆分、记忆形式竞争与失败回合

#### 快权重与对话历史各自贡献

因为每个方法写回自己的回复，收益可能来自更有利的历史或快权重本身。原文先在短窗、Oracle 历史（理论上限）与基线历史上固定历史和模型，只开关快权重，结果每一对都提高目标 Control；例如短窗配 Oracle 历史时，情感从 3.23 到 3.51、韵律从 3.72 到 3.91、软偏好从 1.82 到 2.56。反向固定全历史解码、只换历史作者时，同一读者在 SOFT 历史与基线历史上分别得到 3.60 对 3.27、3.96 对 3.78、2.91 对 1.95，说明历史和状态都有贡献。

把短窗解码的总增益精确拆成状态项、历史项与交互项，情感、韵律、软偏好的总增益 +0.52、+0.69、+1.24 分别对应状态 +0.18、+0.41、+0.49，历史 +0.27、+0.23、+0.61，交互 +0.07、+0.05、+0.14；两项互相加强。探针进一步显示，把一会话权重移入另一会话使 Control 下降 0.62，在计分轮前重置状态下降 0.54，换韵律而保持转写不变时 SOFT 在 78% 的对上切换压缩方式，纯文本模型只有 12%。

#### 更强记忆对照与状态存储

接着比较把更强长程信息塞进文本的方案，包括转写记忆、用真值替换笔记的 Oracle 标注、检索相关旧轮、周期性摘要，以及在固定基线与短窗下直接把状态存成语义文本。下面的柱状比较均在主骨干上由 DeepSeek 裁判打 Control；纵轴在 2.0 下方带有断轴，主要刻度为 2.0 至 4.0，零点未显示，因此应读作相对高低，柱高不宜换算为从零起算的比例。

![原论文 Figure 3：Control of stronger memory baselines on the primary backbone, scored by the DeepSeek judge.](/audio-research-portal/images/papers/2612.25816/figure-3-9256677741333f99.png)

*论文图 3：主骨干、DeepSeek 裁判下不同记忆方式的目标控制分数比较（原论文 Figure 3）。*

比较显示，由声音承载的情感与韵律两组里，SOFT 的柱最高，分别标出 3.55 与 3.93；软偏好组的最高柱则是带真值标注的 Memo⋆ 3.08，高于 SOFT 的 2.84，这与软偏好可由语言文字表达相一致。检索基线只是在当前轮前插入最相关的若干旧轮，周期摘要每 4 轮重写一次文本，它们仍把状态留在提示里；Memo⋆ 的定位限于笔记格式的 Oracle，其数值对应特定笔记格式，和所有文本记忆的全局上限有别。

固定基线历史与短窗解码后，还可以只比较状态的存放形态：不存、写成普通文本笔记、写成带真值的笔记，或存成快权重。下表把同一解码器、同一历史下的 Control 并列，因而比跨方法完整对话更直接隔离存储形式；这里各行沿用同一骨干与解码窗，差别只在长期状态的表示方式。

| Store | Emotion | Prosody | Soft pref. |
| --- | --- | --- | --- |
| None | 3.03 | 3.24 | 1.60 |
| Text (Memo) | 3.09 | 3.37 | 1.85 |
| Text⋆(Memo⋆) | 3.14 | 3.49 | 1.96 |
| Weights (SOFT) | 3.21 | 3.65 | 2.09 |

在不存状态时三族 Control 为 3.03、3.24、1.60；普通文本笔记小幅上升，即使把真值标签写入笔记也只有 3.14、3.49、1.96，而快权重达到 3.21、3.65、2.09。差异说明文本可以保存可写下的语义，声音触发的行为策略则更依赖参数状态；反过来，由早期明说指令定义的软偏好更契合文本记录，这也与更强记忆比较的上限一致。

#### 消融、失败分布与不确定项

消融显示，4 轮才更新一次、只做 1 步内更新、丢掉最近窗、把会话压成模型自写摘要，都会降低平均 Control；单层版本更差，同时其参数只有五分之一，位置与容量在这行发生耦合。保持相同快权重与更新预算，换成熵最小化、下一词元重建或最近邻测试时训练也都不及对称 KL 目标，说明目标函数本身决定了收益；把同样预算花在全历史自我修正上只恢复约三分之一增益。

失败回合也不均匀。下表统计主骨干上盲评把全历史基线排在 SOFT 之上的全部 90 个回合，按家族和首要原因归类；最后一行是总计，覆盖前 5 类原因。计分轮总数远大于这些失败回合，解释比例时应以计分轮为分母。先看这一分布，再看相对比例，可以避免把少数传播错误误解成整个闭环必然崩塌。

| Failure type | Emo. | Pros. | Pref. | All |
| --- | --- | --- | --- | --- |
| Over-compression | 2 | 29 | 0 | 31 |
| Lag after an abrupt shift | 7 | 15 | 0 | 22 |
| Over-applied preference | 0 | 0 | 9 | 9 |
| Propagated from earlier | 2 | 4 | 2 | 8 |
| Near tie or other | 1 | 16 | 3 | 20 |
| Losses to BaselineFC | 12 | 64 | 14 | 90 |

90 个败给全历史基线的回合中，情感 12、韵律 64、软偏好 14；前 5 类首要原因合计也是 90，其中过度压缩 31、状态突变后的滞后 22、过度套用偏好 9、早期回复错误传播 8、近似平局或其他 20。多数错误是局部压缩过度或反应慢半拍，直接归因于早期学生回复的只有 8 个；这减轻了对闭环立即失控的担心，原文同时明确保留稳定性边界，突发或对抗性状态变化仍待验证。

### 适用前提、逐轮代价与复现范围

#### 成立条件与风险边界

SOFT 建立在骨干已能在单个用户轮内对声音线索作出反应的前提上，再由快权重把这个反应带过很多轮；因此两套主骨干都经 ParaBridge 处理，移去后声音两族增益约减半，且论文只验证了输出文本回复的模型。教师每轮仍读完整历史，超长会话会先撞上上下文上限；快权重只携带响应控制，逐字回忆仍需全历史或 SOFTFC。

自强化闭环只有经验边界，形式化稳定性仍未建立；状态突然反转或对抗性输入可能比评测中的轨迹更难。此外，状态追踪用户情感和紧迫度存在不当操纵风险；论文把快权重限定在单会话内、每个会话重新初始化，并与其它会话或用户隔离。部署若需跨会话保留，应补充明确同意以及查看和删除机制。

#### 逐轮代价与复现条件

部署代价包括最终解码前的全历史教师前向和 3 次短窗学生更新。下面的计算表在单块 H20 上按长度匹配、约 17 轮的会话测平均每轮实际耗时，属于单轮推理与适配开销。表中同时列是否读全历史、是否反向传播、解码上下文、显存与端到端词元吞吐。

| Method | Full hist. | Backprop | Decode ctx. | Lat. (s) | Mem (GB) | Tok/s |
| --- | --- | --- | --- | --- | --- | --- |
| Baselineshort | ✗ | ✗ | short | 62.3 | 61 | 7.1 |
| BaselineFC | ✓ | ✗ | full | 63.7 | 76 | 6.9 |
| Memo | ✓ | ✗ | full (text) | 66.0 | 75 | 6.7 |
| SOFT | ✓ | ✓ | short | 67.8 | 68 | 6.6 |
| SOFTFC | ✓ | ✓ | full | 69.3 | 78 | 6.4 |

SOFT 相对全历史基线把平均每轮时间从 63.7 s 提到 67.8 s，增加约 6.4%，并因最终只从短窗解码而把峰值显存从 76 GB 降到 68 GB，约少 11%；吞吐为 6.6 个生成词元/s。每轮大部分时间花在推理分支的推理词元解码上，所有方法都承担；教师只追加历史，本可复用前缀缓存来缩小新增前向成本，但作者没有使用这项优化。原文未报告首词到达时延或实时因子，实时流式部署仍缺少相应证据。

复现交付要分清三件事：作者代码仓库当前可用，README 覆盖安装、推理与微调；论文未说明预训练骨干权重、完整基准包或演示是否可直接下载，因此整套系统的一键运行条件仍需逐项确认。基准常量和层带只在基准外试点上调一次，未按家族或骨干分别搜索；转录和元数据可在非商业研究下共享，原始音频需受控访问。原文也未披露两套冻结骨干的总参数量，复现时应把会话快权重的 81,920 或 131,072 个参数与模型总参数分开。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：真实用户子集以 16 kHz 单声道采集，情感、韵律、软偏好平均话语时长分别为 4.7 s、3.9 s、6.2 s；真实回放用户 WER 均值/最大值分别为 5.9%/12.4%、5.1%/10.8%、6.3%/13.5%，仅作质量统计。短窗读取当前轮和此前 2 轮；逐轮 K=3 次更新，贪心文本解码。原文未披露骨干音频前端帧率、码率、前瞻延迟与 RTF。
- **训练与评测数据**：无基础模型训练阶段；评测数据同时用于逐会话测试时适配。基准含情感、韵律、软偏好、精确记忆 4 族；前 3 族各 100 个文本转语音会话与 20 个真实用户和语音助手会话，精确记忆 100 个文本转语音会话；计分轮为文本转语音 47/174/43 与真实 12/44/11，精确记忆 100。文本转语音片段以 &gt;5% 词错误率或 &lt;0.8 韵律对齐剔除，真实子集词错误率不作过滤。
- **算力与训练耗时**：无模型预训练或微调阶段。逐轮运行在单块 H20（96 GB）GPU 上测量；计算表按约 17 轮的等长会话平均。原文未披露其他训练硬件或骨干总参数量。
- **核心超参数与配置**：秩 r=4；主骨干在 48 个解码块的第 38、40、42、44、46 块加低秩因子，隐藏宽度 2048，会话快权重 81,920 个；复现骨干在 36 块的第 28、30、32、34 块加因子，宽度 4096，共 131,072 个。A 初始化标准差 0.0001，B 初始为 0；每词元校正上限 c=1.5，稳定项 0.000001；每轮 K=3 步 Adam，学习率 0.002，学习率轮衰减 0.92，携带衰减 0.85，每轮重置优化器状态，梯度范数裁剪 1.0；对称 KL 温度 1.2、混合权重 0.5；贪心解码，默认最多 512 词元、评测最多 1,024 词元。
- **推理速度与部署开销**：单块 H20 上每轮平均墙钟时间：短窗 62.3 s、全历史 63.7 s、Memo 66.0 s、SOFT 67.8 s、SOFTFC 69.3 s；SOFT 比全历史多约 6.4%，峰值显存由 76 GB 降至 68 GB（约 11%），吞吐 6.6 个生成词元/s。该均值覆盖约 17 轮会话且含推理分支生成的词元；前缀缓存优化未使用，原文未报告首词到达时延、实时因子或在线流式延迟。
- **开源产物与协议状态**：作者代码仓库当前可用，README 覆盖安装、推理与微调。论文说明转录与元数据可在非商业研究下共享，原始音频仅受控访问；未说明预训练骨干权重、基准数据包或演示是否可直接下载，也不能据此认定整套系统可一键运行。
- **附录与补充材料要点**：所给附录给出逐会话算法、统一超参数与解码表、跨骨干层带、单卡计算剖析、基准与真实子集细节、裁判模板和人工评分协议、交互用户与移除 ParaBridge 实验、逐轮与会话级显著性、权重移植/重置/韵律交换探针、文本记忆对照、增益拆分、失败分类及案例。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.25816v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在冻结语音骨干之外以每会话 81,920 或 131,072 个低秩参数进行逐轮衰减、范数限制和无标签对称 KL 自蒸馏，机制与实现路径清晰。

- 核心优势：两套骨干及 TTS、真实语音条件下，SOFT 相对短窗和全历史基线均提升情绪、韵律与软偏好 Control，并通过固定历史与固定解码器对照分解状态和历史贡献。

- 核心优势：同预算目标替换、更新频率、内步数、近期窗口和单层适配等直接消融齐全，机制探针进一步支持状态来自当前会话且受声音驱动。

- 主要短板：SOFT 逐字精确记忆命中率仅 0.13，低于全历史 0.41 与 Memo 的 0.48；TTS 软偏好 2.84 也低于 Memo 的 2.97 和 Oracle 注记的 3.08，不能宣称全指标最优。

- 主要短板：人工盲评仅 3 名且未报告置信区间，真实软偏好只有 11 个计分轮并采用静态日志回放，模拟交互未覆盖软偏好。

- 主要短板：单层适配同时把参数减至五分之一而混杂层位与容量，去除 ParaBridge 又同时改变骨干单轮反应和教师可展示行为，相关对照不能单独归因于所改因素。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
