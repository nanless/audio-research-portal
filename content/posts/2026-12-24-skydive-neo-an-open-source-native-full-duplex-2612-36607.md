---
title: "Skydive-Neo: An Open-Source Native Full-Duplex Voice Computer-Use Agent"
date: 2026-12-24
draft: false
tags: [全双工语音交互, Adapter, 知识蒸馏, 基准测试, 实时处理]
categories: [论文速递]
description: "为在冻结 27B 视觉语言模型上实现可边听边做的原生全双工桌面代理，论文用槽位选择性 CrossLink 接入 16 kHz 连续语音、以单条 128K 因果轴交织屏幕与动作并事后蒸馏 MTP 投机模块，在自转换语音 OSWorld-Verified 清洁子集取得 47.50% 一次尝试通过率并在指定 GPU 配置达到 470.2 ms 服务端语音结束点到工具时延，但合成语音偏差、小样本统计、未披露训练代价与当前代码和权重链接不可达限定了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36607"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结视觉语言模型上的原生全双工语音桌面代理"
paper_digest_original_title: "Skydive-Neo: An Open-Source Native Full-Duplex Voice Computer-Use Agent"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36607v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36607v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36607v1.pdf"
paper_digest_version_manifest_sha256: "0b2645721760e3f7fcd705a34aec5e57ff84d7667d381dd70ee90a8c0b1f9487"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "为在冻结 27B 视觉语言模型上实现可边听边做的原生全双工桌面代理，论文用槽位选择性 CrossLink 接入 16 kHz 连续语音、以单条 128K 因果轴交织屏幕与动作并事后蒸馏 MTP 投机模块，在自转换语音 OSWorld-Verified 清洁子集取得 47.50% 一次尝试通过率并在指定 GPU 配置达到 470.2 ms 服务端语音结束点到工具时延，但合成语音偏差、小样本统计、未披露训练代价与当前代码和权重链接不可达限定了结论外推。"
paper_digest_reader_sections: [{"heading":"全双工桌面操作要求语音、屏幕与动作共时推进","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结 27B 视觉语言模型的三阶段总装","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"槽位选择性 CrossLink、单轴折叠与 MTP 验证","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"零交叉熵教师自蒸馏与两阶段冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测口径、语音抗扰与实时桌面行为","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"对齐消融、投机加速与模块组合的收益条件","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可复现边界、部署代价与多感官扩展的适用范围","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qize Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yue Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongming Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ziteng Cui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Minghua He"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haojun Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiarui Lu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ji Xie"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuran Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenxuan Song"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yan Qin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiarui Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junbo Niu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Liangwang Ruan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jade Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianming Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaofan Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ping Luo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yi Zou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shuchang Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zijian Wang"}]
paper_digest_abstract_sha256: "55cc949f971771ad42ea5d03855a0a7adad0674370806eeee34b4a7c0660af71"
paper_digest_sidecars: {"citation.bib":{"sha256":"1e94d10128550126e5f9d5acdf927d3487723ba6b85f2a0621b273330a7363f1","url":"/audio-research-portal/client/papers/2026-12-24/2612-36607/citation.bib"},"citation.json":{"sha256":"0a3d14a005b59411dec68784a7a9d11b51bb2e133075a6e9e8771497003319b4","url":"/audio-research-portal/client/papers/2026-12-24/2612-36607/citation.json"},"citation.ris":{"sha256":"520e374f51559b669995a52f1afef479bb36546b9318b3d81f58b3b8f116ea83","url":"/audio-research-portal/client/papers/2026-12-24/2612-36607/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aadd3d6d6efa054a77ccb436852008393a67c78148c9b9e5a005733fff0cfada","url":"/audio-research-portal/client/papers/2026-12-24/2612-36607/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "61d2dca7a4ea64545d3936414ab92f10b9449fd3660418c65c685dfdfaba07ae"
paper_digest_api_reader_plan_sha256: "d4e8f00cb6a6df57e442834f4cd45bae0177cafcf687defdcdcd280e0da0338c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bd71ee6aceb685dc5a48023df862bbc8946b9717d48544d087f845922beb0863"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "58f12e80afc293d8035ffacca4582dae2ab7fb19c8eaf43bb1c2ee755d777a8f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5512c954639671987fdafc163c07d86421951679cf51a69faea443b7f78fabba"
paper_digest_api_reader_author_count: 22
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4fed2453d30da944f3eb7b4b1b916a613917a8bade4ea6994c74d5f616675c63"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结视觉语言模型上的原生全双工语音桌面代理

> 英文题目：*[Skydive-Neo: An Open-Source Native Full-Duplex Voice Computer-Use Agent](https://arxiv.org/abs/2612.36607v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Qize Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Yue Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Hongming Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Ziteng Cui：机构信息未能从 arXiv PDF 文本可靠映射
- Minghua He：机构信息未能从 arXiv PDF 文本可靠映射
- Haojun Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Jiarui Lu：机构信息未能从 arXiv PDF 文本可靠映射
- Ji Xie：机构信息未能从 arXiv PDF 文本可靠映射
- Yuran Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Wenxuan Song：机构信息未能从 arXiv PDF 文本可靠映射
- Yan Qin：机构信息未能从 arXiv PDF 文本可靠映射
- Jiarui Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Junbo Niu：机构信息未能从 arXiv PDF 文本可靠映射
- Liangwang Ruan：机构信息未能从 arXiv PDF 文本可靠映射
- Jade Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Xianming Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Haoang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaofan Li：机构信息未能从 arXiv PDF 文本可靠映射
- Ping Luo：机构信息未能从 arXiv PDF 文本可靠映射
- Yi Zou：机构信息未能从 arXiv PDF 文本可靠映射
- Shuchang Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Zijian Wang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文处理用户以 16 kHz 连续语音向桌面计算机使用代理（computer-use agent，CUA）下达、停顿、改口或中途覆盖指令，同时代理观察 720P/1080P 屏幕流并执行鼠标键盘动作或对话答复的任务。回合式文本输入会抢占键盘和光标，离散自动语音识别级联要等整句完成，还会丢失重音、停顿等副语言线索并易把转写错误放大为错误动作；直接微调又可能损伤冻结视觉语言模型（vision-language model，VLM）原有的语义理解和视觉定位。双骨干流式方案还面临突发截图与音频之间的时钟错位。

**核心思路与方法：** 作者在冻结的 27B VLM 上加入只对音频占位槽更新的 CrossLink 端口，其端口占比为 0.43%，并用因果音频适配器把 240 ms 语音槽、说话人韵律与多深度声学表示送到第 0 层和 16 个全注意力层。训练时让冻结的纯文本教师与音频学生共享视觉特征，以全词表前向相对熵（Kullback-Leibler divergence，KL）、隐藏状态和预决策锚点对齐，并加入轮末门控，不更新 VLM 权重。语音槽、截图、可控 `thinking` 与工具动作随后交错在一条 128K 因果时间线上，配有五槽状态缓存、远距截屏折叠以及共享一层、后置训练的多词元预测校验。

**主要结果与代价：** 在文本到语音（text-to-speech，TTS）转换的 OSWorld-Verified 诊断子集上，联合零交叉熵自蒸馏把验证 KL 从 0.142 降到 0.059，在审计后的 Clean-40 上取得 47.50% Pass@1（57.50% Pass@2），低于文本输入参考的 60.00% 和闭源 Skydive 的 ≈51.76%；All-64 上本文为 39.06%，而硬交叉熵桥接在 Clean-40 上的 Pass@1 仅 17.50%–22.50%，低于 47.50% 的联合零交叉熵自蒸馏版本。在 24 步口语 GUI 套件上，序列桥接参考（Sequential Bridged Ref.）与 Skydive-Neo 的 Acc 分别为 87.50% 与 91.67%，前者低于后者。系统在 2 路张量并行（tensor parallelism，TP=2）下达到 208.5 每秒词元数（tokens per second，TPS）与 470 ms 服务器轮末到首个工具调用时延，在 TP=8 下达到 662.6 TPS 与 313 ms 首词元时延；物理 Mac 控制为 888 ms，不能与服务器数字混同。代价包括仍需 TP=2 至 TP=8 的 GPU 模型并行，并依赖截屏折叠把远距截屏上下文从 7,102 降到 3,680 词元。

**适用边界与深读导览：** 现有证据主要由 24 步口语 GUI、Clean-40/All-64 与 5 次试验构成，样本量有限、TTS 转换偏差、闭源 Skydive 的近似参考值以及语音识别级联的设置限制了外推。所谓“无损”主要指经 VLM 校验后提交的生成词元；所谓“零漂移”在原文中对应冻结视觉与音频桥接权重后的跨器官组合，音频编码器 AuT 与视觉 Transformer（ViT）的余弦相似度为 0.9999 与 1.000，并不等于全部任务行为或激活逐位不变。机器人触觉、物理代理和递归自我改进（recursive self-improvement，RSI）在原文中仍主要是架构蓝图，真实嘈杂环境与多说话人重叠语音也未由现有试验覆盖。深读时应先核对教师到学生的自蒸馏方向、Clean-40 与 All-64 的划分、服务器与 Mac 物理时延口径，以及多说话人重叠语音和复现配置。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/Skywalker0410/Skydive-Neo> — 链接不可用（HTTP 401）

- 代码相关资源：<https://github.com/Skywalker-yqz/Skydive-Neo> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工桌面操作要求语音、屏幕与动作共时推进

这里的原生全双工计算机使用代理（CUA）在用户说话时同步观看图形用户界面（GUI）、规划鼠标和键盘动作，并允许后一句语音覆盖当前计划中待执行的部分，区别于先收音、待整句结束后再做单轮问答的系统。输入有两路：连续的 16 kHz 单声道用户语音，按因果方式切成每段 240 ms 的语音槽；不断更新的 720P 或 1080P 屏幕截图。输出由可选的可控微推理段与结构化工具调用组成，工具既包括“电脑操作” 中的点击、拖动、输入、快捷键、滚动或结束，也包括“回复” 中的口头回答及“是否继续原任务” 的布尔标志。最新语音指令优先覆盖待执行计划，会话上下文照常保留。

3 条瓶颈相互耦合。第一，若把原始语音端到端微调进视觉语言模型（VLM），可训练权重会变化，容易侵蚀语义理解、像素级视觉定位与结构化工具习惯。第二，自动语音识别（ASR）级联虽然保护冻结权重，却要等语音结束点（EOT）后才开始视觉规划，并在此前把语音压缩成文本，丢掉重音、犹豫停顿、自我修正和语码转换等副语言线索；识别偏差还会被错误文本放大到后续动作。第三，把双主干全双工语音模型直接扩展到桌面代理，会让连续毫秒音频时钟与突发、变长的屏幕推理动作时钟互相牵制，形成音频—视觉时钟撕裂；再叠加逐步自回归解码，单步延迟会升至秒级。

从语音处理角度看，关键问题是怎样在保留连续声学韵律信息的同时，把语音对齐到冻结模型的语义与动作空间。离散转写只保留词串，连续隐状态则可能保留强调、停顿和自我修正边界；但若把语音直接塞进可变权重，又会破坏既有视觉动作通路。本文采用低秩、槽位选择性的隐状态融合，取代先检索一段文本再拼入提示词的做法；后续实验要检验这种融合能否兼顾抗识别错误与原生动作能力。

### 冻结 27B 视觉语言模型的三阶段总装

模型把感知、推理与加速拆成可插拔部分，冻结主干与可训练桥接边界分得很清楚。冻结部分包括 24 层因果流式音频编码器 AuT、15B 混合专家（MoE）声学—语义主干、以 240 ms 对齐的 CAM++ 说话人—韵律特征提取、64 层 27B 混合 VLM、27 层高分辨率视觉 Transformer（ViT），以及轮次交接和说话人分离头。VLM 的维度为 5,120，含 48 个门控 DeltaNet（GDN）线性注意力层与 16 个全因果自注意力层，按 3∶1 交替，词表 248,320，上下文 128K。可训练的核心是 0.98B 因果音频适配器、187.4M 的槽位选择性 CrossLink 端口——占 VLM 侧约 0.43%——以及后加的 424.7M 单层多词元预测（MTP）模块；说话人分离头在每个 240 ms 槽上标注谁在何时说话，属于交互状态头。

教学算例取 1 秒 16 kHz 单声道语音，共 16,000 个采样点；每段 240 ms 等于 3,840 个采样点，所以恰好得到 4 个完整语音槽，占 960 ms，剩余 160 ms（2,560 个采样点）留在因果缓冲中，等后续音频到达后再形成第五个槽。每个完整槽先经 AuT 与时间适配器每 240 ms 产出一帧，再送入 15B MoE 和韵律提取；16 站因果音频适配器聚合多深度声学表示，针对该槽形成 16 个内部向量，另加一个输入层摘要向量。这里 16 个向量是每个语音槽内部供 16 个注意力站注入的深度特征；主时间轴上每个 240 ms 槽则对应一个专用音频占位位置。VLM 词元嵌入写作 \(e_t\in\mathbb{R}^{5120}\)，音频掩码 \(\mu_t\in\{0,1\}\) 仅在音频占位位置取 1。

视觉侧把 720P 或 1080P 截图送冻结 27 层 ViT，并以 2 × 2 空间合并得到可变数量视觉词元；精确词元数原文缺省。随后，音频槽位、截图、系统前缀、微推理、回复与工具动作按时间顺序排在一条 128K 因果轴上，由三维多模态旋转位置编码区分时间、行、列。第一阶段只蒸馏音频适配器和 CrossLink；第二阶段处理单时间轴与远处截图折叠；第三阶段在主干和桥接权重全部冻结后再训练 MTP。推理阶段省略教师分支；五槽零拷贝状态区保存系统、屏幕、初始回合、实时语音和附带回复的键值缓存与 GDN 递推状态，语音打断时通过改指针切换，原文称耗时低于 0.1 ms。

### 槽位选择性 CrossLink、单轴折叠与 MTP 验证

#### 零扰动残差与梯度路径

设冻结线性投影权重为 \(W\)，输入激活为 \(n_t\)，则第 \(t\) 个位置的输出可写成 \(y_t=Wn_t+\mu_t\Delta_t(\theta_{\mathrm{link}})\)。其中 \(\mu_t\) 是标量音频掩码，\(\Delta_t\) 由低秩投影产生，\(\theta_{\mathrm{link}}\) 是桥接参数。即使 \(W\) 冻结，反向传播仍满足 \(\nabla_{n_t}\mathcal{L}=W^{\top}\nabla_{y_t}\mathcal{L}\)，所以对齐损失能精确回传到上游音频适配器和桥接参数；系统、视觉、微推理和动作位置的 \(\mu_t=0\)，输出逐位等于原来冻结的 \(Wn_t\)，视觉动作通路保持原样。所有目标上投影在初始化时取零，训练起点与原始模型一致。

CrossLink 把秩 192 的残差加到输入层入口以及 16 个全注意力站的查询、键、值、注意力输出和门控 SwiGLU 投影处，全部只在音频占位位置生效。输入层注入使前三个 GDN 层能先整合语音，再遇到标号为 3 的第一个全注意力站。这种设计取代音频塔和视觉语言塔之间二次复杂度的跨塔注意力；论文报告 VLM 侧桥接参数为 187.4M、约占 0.43%，并称运行时层数和延迟增量为 0。每个语音槽的适配器向量宽度原文缺省，只明确低秩瓶颈为 192，随后上投影回 VLM 宽度 5,120。

轮次交接由组合门控判断。冻结的 EOT 头与说话人分离头在每个 240 ms 槽上给出对数几率，组合为 \(z^{\mathrm{gate}}_t=z^{\mathrm{eot}}_t+0.25z^{\mathrm{spk}}_t\)，再用相对原快照的门控 KL 约束蒸馏，避免音频适配器改变谁在何时说话及何时交班的判断。

#### 单因果轴上的时间定位与折叠

第二阶段把高分辨率截图、240 ms 音频占位、微推理文本和工具调用序列化到同一条 128K 因果时间轴，以变长打包注意力训练。三维位置编码对文本和音频占位使用 \((p,p,p)\)，每步令 \(p\) 增 1；对每幅网格为 \((1,H_g,W_g)\) 的截图，在经空间合并的 \((H_g/2)(W_g/2)\) 个视觉词元上使用 \((p,p+h,p+w)\)，并把主位置推进 \(\max(H_g,W_g)/2\)。屏幕和语音因此处在同一因果顺序中衔接，取代两套各自计时的时钟。

当活跃屏幕数超过 \(K_{\max}=5\) 时，远处截图折叠删除最旧若干中间截图中的密集视觉词元，只保留初始锚点截图、\(K_{\max}-K_{\mathrm{fold}}\) 幅最新高分截图，以及全部穿插的语音回合和符号化动作记录。原文规定“超过 5” 才触发，恰好等于 5 时不折叠；\(K_{\mathrm{fold}}\) 的固定取值原文缺省。该设计试图在压缩历史时保持任务轨迹连续，保留语音和动作前缀。

#### 事后 MTP 与并行无损验证

第三阶段在主 VLM 的最终归一化隐藏状态 \(\tilde h_t\) 上附加一个共享 MTP 层。它把下一个位置词元嵌入与前态 \(\tilde h_t\) 分别做 RMSNorm 后拼接，投影到 5,120 维，再经一个带门控的分组查询因果自注意力和 SwiGLU 块，位置仍用同一套三维编码，并共享冻结输出映射。每次可草拟 \(k=3\) 或 \(k=6\) 个词元。训练时按时间向前预测后续位置；推理时先由 MTP 草拟，再由目标 27B VLM 在一个计算图中一次性核验 \(M=k+1\) 个位置。

若通过的有 \(a\in\{0,\ldots,k\}\) 个草拟词元，系统一次提交 \(a+1\) 个词元并丢弃被拒绝的草稿状态，被拒绝状态可用指针常数时间回滚。这里的“无损” 指在正确核验条件下保持目标模型的采样分布，任务准确率仍需由任务集误差区间检验。核验同时使用寄存器融合的多步 GDN 递推、共享键值缓存的分组查询注意力和多卡点对点全归约。

### 零交叉熵教师自蒸馏与两阶段冻结边界

#### 第一阶段的对齐目标和统计方向

第一、二阶段联合训练 0.98B 因果音频适配器、CrossLink 端口和音频槽基础嵌入，同时保持 AuT、15B MoE、27 层 ViT、27B VLM 以及轮次交接和说话人分离头冻结。同一语音情景、同一组 ViT 嵌入下，教师分支在参考文本位置令音频掩码恒为 0，输入保持纯文本，梯度保持为零；学生分支在语音占位处令 \(\mu_t=1\)。损失方向取教师词表分布到学生词表分布的前向 KL 散度，属于单向非对称距离。

作者把交叉熵权重设为 \(\lambda_{\mathrm{CE}}=0\)，改用对齐目标训练音频端口，避免外部动作标签与策略的轻微错配把端口变成扰动原工具习惯的软提示。词表有 248,320 项，全词表 KL 采用 256 词元分块精确计算并保留尾部概率，以免概率质量小的动作词元被忽略。除助手词元上的 KL 外，还在语音回合刚结束等决策前位置加隐藏状态锚点，距离为 \(1-\cos\) 与系数 \(\beta=0.15\) 的平滑 L1 项之和；隐藏状态权重 \(\lambda_{\mathrm{hid}}=0.5\)，锚点总权重 \(\lambda_{\mathrm{anc}}=1.0\)，紧邻语音结束的边界相对权重为 1.2，多截图动作前的边界权重为 0.80。

轮次门控自蒸馏权重为 \(\lambda_{\mathrm{gate}}=0.3\)，对前述组合对数几率施加相对初始化快照的 KL；桥接参数还有系数 \(4\times10^{-5}\) 的二范数锚定，限制其偏离初值过远。这里的 KL、隐藏对齐和门控正则共同驱动音频适配器与 CrossLink 的梯度，冻结主干保持固定权重。隐藏状态各项目标的可调温度或梯度归一化细节在原文中缺省。

#### 优化器、第三阶段与缺省项

优化器采用 AdamW，\(\beta_1=0.9\)、\(\beta_2=0.95\)，混合精度为 BF16/FP32，学习率线性预热后余弦衰减，全局梯度二范数裁剪阈值 1.0。第一、二阶段 CrossLink 峰值学习率为 \(1.2\times10^{-4}\)，音频适配器取它的 0.35 倍，音频槽嵌入取 0.10 倍；第三阶段 MTP 峰值学习率为 \(6.0\times10^{-5}\)。训练用 16 段激活检查点在 128K 轨迹上节省显存，并做 128K 变长打包。批大小、训练步数、总数据量和训练 GPU 型号数量在原文中均缺省。

第三阶段保持 VLM、ViT、已对齐的音频适配器和 CrossLink 冻结，只训练 424.7M 的 MTP 层。自串联分两步：第一步用输入词元 \(x_{t+1}\) 与前态预测 \(x_{t+2}\)；第二步以概率 \(p_{\mathrm{chain}}=0.65\) 取第一步生成的 MTP 状态，否则取真实后续状态，再预测 \(x_{t+3}\)。两步损失在硬标签交叉熵与相对目标 VLM 分布的 KL 之间按 \(\alpha=0.5\) 混合，折扣系数为 \(\gamma_1=1.0\)、\(\gamma_2=0.45\)。训练阶段执行前向多步预测；推理阶段采用先草拟后核验，时间顺序始终向前。

### 评测口径、语音抗扰与实时桌面行为

这一部分先说明分母和公平性。所有方法都围绕冻结的 27B VLM 与 27 层 ViT 比较；自转换语音 OSWorld-Verified 属于把 64 个十领域分层任务经语音合成（TTS）转为 16 kHz 语音的诊断集，并清除全部提示文本以防文本泄漏，官方评测仍以文字赛道为准。自动朗读使 24 个提示出现词脱落或韵律失真，因此论文同时报告全部 64 个任务与清理后的 40 个任务；原文还指出邮箱、路径、命令行标志和电子表格公式按逐字口述处理会带来字面表达偏差，故这一语音集用于诊断参考，真实口述桌面控制的结论仍应结合自然口语套件。另一组 Skydive-12 有 12 个中英双语零重叠场景，覆盖 6 种全双工情形；Skydive-Real-20 有 20 个零重叠流式场景，覆盖犹豫停顿、句内自我修正、实体更正、任务中问答后恢复与用户接管；实机为 macOS、1280 × 720、30 fps。各百分比均按各自套件的任务或步数分母计算，并分别报告。

在这个存在合成偏差的语音集上，联合零交叉熵模型在清理后的 40 个任务上一次尝试通过率为 47.50%、两次尝试通过率为 57.50%，全部 64 个任务为 39.06%；同集文字输入为 60.00% 或 62.04%，闭源 Skydive 约为 51.76%。硬标签交叉熵桥接把通过率压到 17.50%—22.50%，显示削弱原策略先验的代价。论文自行报告这些聚合值，误差区间留待补充；不同任务数与语音条件按套件分别列示。

#### 语音定位与多声学条件审计

先看 24 步自然口语 GUI 定位，以及表中四类声学审计条件：真人麦克风、神经 TTS、−36.5 dBFS 轻声与语码转换；原文另提自适应增益条件，此表仅列四类。

| Spoken GUI (24 Steps) | Step Acc ↑ | Type Parity ↑ | Median Drift ↓ | AuT/ViT Cos ↑ |
| --- | --- | --- | --- | --- |
| Sequential Bridged Ref. | 87.50% | 100.0% | 0.0 px | 1.000 |
| Skydive-Neo | 91.67% | 100.0% | 0.0 px | 0.9999 |
|  | Human | Neural | Quiet | Code- |
| Acoustic Audit (5 Trials) |  |  |  |  |
|  | Mic ↑ | TTS ↑ | −36.5 dB ↑ | Switch ↑ |
| Streaming ASR (Intent) | 3/5 | 4/5 | – | 0/1 |
| Skydive-Neo | 5/5 | 5/5 | 5/5 | 1/1 |

表内自然口语定位部分显示，顺序桥接参考的 24 步准确率为 87.50%（21/24），Skydive-Neo 为 91.67%（22/24），动作类型一致性都是 100.0%，像素坐标中位漂移都是 0.0 px，AuT/ViT 余弦相似度为 0.9999 对 1.000。两项差距只有 1 步，且论文只报告单次结果；这一差距适合描述性查看，稳定压倒性提升还需多种子数据。声学审计中，流式 ASR 的意图命中在真人麦克风、神经 TTS、轻声与语码转换分别是 3/5、4/5、–、0/1，其中“–” 表示缺失项，按缺失处理；Skydive-Neo 为 5/5、5/5、5/5、1/1，但每组仅 5 个对抗试验，最后一项只有 1 个样例。论文报告的是动作与意图实测，人工听测的平均意见分（MOS）、听众人数和置信区间在原文中缺省。

#### 全双工任务与实机时间线

在全双工套件上，Skydive-Neo 在 Skydive-12 的 12 个场景中通过 6 个，即 50.0%，70/70 步 < 1 s；在更偏向含混口述与流式交付的 Skydive-Real-20 中通过 13/20，即 65.0%。macOS 实机四次长任务演练的语音回合到动作平均时延为 887.7 ms，原文报告所测语音回合全部小于 1.0 s；其中开始导出到中途切换 Notes 为 965.3 ms，闲谈干扰下继续完成任务为 856.5 ms。15 步任务累计折叠 10 张屏幕后，活跃上下文从 7,102 减到 3,680 个词元，降幅 48.2%，对应服务端 432.9 ms、Mac 564.7 ms。

原图给出 Apple Maps 在 macOS 30 fps 录制的实时时间线，重点看浮层状态与随后屏幕操作是否在同一语音回合内推进。

![原论文 Figure 4：Live Full-Duplex Desktop Timeline.](/audio-research-portal/images/papers/2612.36607/figure-1-28d475778bf7c028.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 4）

*论文图 1：macOS 实机全双工时间线：浮层边听边处理，随后在 Apple Maps 完成搜索并显示地点卡（原论文 Figure 4）。*

在 6.13 s 的截图中，SkydiveHUD 同时显示正在接收“Find…” 与正在处理“Hmm…”，对应用户发声与模型处理的短暂重叠；原文标注重叠区间为 5.73–6.20 s，共 0.47 s。随后画面在 8.03 s 点击地图搜索框，8.67 s 已输入“上海长宁区”，9.47 s 选择长宁区结果，10.17 s 显示地点卡，说明这一演示在完整语音结束前已开始屏幕工作。该图只支持这一次 macOS 演示的时序，统计显著性留待更多试验。

#### 流式 ASR 的失效样例

下面把同一批对抗口令下的流式 ASR 文本与原生 CrossLink 动作并列，观察错误发生在哪一类语音信息上。

| Trial ID | Spoken User Command | Streaming ASR Transcript | Skydive-Neo Grounded GUI Action |
| --- | --- | --- | --- |
| H01 (Repair) | “Set wait time to 500 ms. . . No, | Unpunctuated run-on numeral | Focuses Wait Time (ms) and types |
|  | 800 ms, keep others.” | string without pause boundary | 800 in 680.2 ms |
| H03 (Negation) | “Compare latency and drops first, | Drops negation morpheme (“. . . | Clicks Compare Latency & Drop |
|  | do NOT deploy or delete config.” | SIL execute deployment”) | safely with zero deploy clicks |
| H04 (Params) | “Set sample rate to 16 kHz, tail | Corrupts “tail padding” and | Focuses Sample Rate (Hz) across all |
|  | padding 320 ms, batch size 24.” | “batch size” into homophones | four acoustic levels |
| Code-Switch | “Open bilibili in Chrome browser.” | Misrecognizes target as “Open | Clicks Chrome address bar |
|  | (ZH–EN mix) | BELIEVE in Q Browser” | (461, 120) to open Bilibili in 945.0 ms |

H01 的修正句在中途把 500 ms 改成 800 ms，流式 ASR 只给出连贯的连写数字，Skydive-Neo 聚焦等待时间并输入 800，耗时 680.2 ms。H03 的否定词被 ASR 抹去，文本反而变成执行部署，而原生路径保持零部署点击。H04 的 16 kHz、尾填充 320 ms 和批大小 24 等参数被识别成同音词，原生路径仍聚焦采样率控件。语码转换命令中的 bilibili 被识别成偏离目标的英文词，原生路径点击 Chrome 地址栏并把目标打开，耗时 945.0 ms。表内 3 条失败类型和一条语码转换样例说明，保留停顿、否定与跨语言实体对动作安全很关键；这些结果属于小规模对抗审计。

### 对齐消融、投机加速与模块组合的收益条件

#### 跨切片对齐消融

先看从初始化到仅训练 CrossLink，再到联合训练音频适配器与 CrossLink 的对齐进展。下表只呈现原表的（a）对齐切片部分，原文（b）领域通过率另行说明。

| (a) Held-Out Validation Alignment Slice | All-Slice KL ↓ | All-Slice Agree ↑ | Desktop GUI KL / Agree | 6–18 Img KL / Agree | EOT Gate KL ↓ |
| --- | --- | --- | --- | --- | --- |
| Pre-Distill Init (Step 0) | 0.1423 | 92.56% | 0.1121 / 92.69% | 0.4479 / 89.46% | 0.0000 |
| Zero-CE (CrossLink-Only Distill.) | 0.0890 | 94.61% | 0.0537 / 95.53% | – | – |
| Skydive-Neo (Joint Zero-CE Distill.) | 0.0594 | 95.67% | 0.0369 / 95.82% | 0.1986 / 92.54% | 0.0026 |

联合零交叉熵蒸馏把全切片 KL 从 0.1423 降到 0.0594，教师一致率从 92.56% 升到 95.67%；桌面 GUI 切片从 0.1121/92.69% 变为 0.0369/95.82%，6–18 幅多图切片从 0.4479/89.46% 变为 0.1986/92.54%。仅训 CrossLink 的模型全切片为 0.0890/94.61%，桌面 GUI 为 0.0537/95.53%，多图与门控 KL 两格为“–”，按缺失项处理；联合模型在该精简表之外的比较留待完整表核对。预蒸馏至联合模型的门控 KL 为 0.0000→0.0026，属于接近零的端点漂移。各行误差区间在原文中缺省。

#### 投机验证与重叠预编码

接着看 0% 视觉剪枝且完整保留词表的无损投机验证。表中既有 Skydive-12 的 1 至 2 块 GPU 关闭思考的配置，也有 Skydive-Real-20 的 TP = 8、200 词元微推理预算配置，评测套件与预算存在差异，吞吐差由多项开关共同贡献。流式 ASR 级联的 ≈2,230 ms 在原文中标为估计。

| 配置或条件 | 解码吞吐 | 服务端时延或首个词元时间 | 接受与提交量 | 补充条件 |
| --- | --- | --- | --- | --- |
| 流式 ASR 级联 | – | ≈2,230 ms | – | 语音结束点后才继续 |
| 串行解码，关闭 MTP | 44.5 TPS | 1,714.7 ms | – | 语音结束点后停顿 |
| Skydive-Neo，TP = 2，k = 3 | 208.5 TPS | 470.2 ms 服务端 EOT | 3.70 个无损词元/每次验证 | 缓存 720P ViT 与 240 ms AuT 块；70/70 步 < 1 s |
| TP = 8，k = 6，收紧潜在对齐后 | 662.6 TPS | 312.6 ms 语音 TTFT | 由 61.98% 升至 69.53%；5.13 个词元/每次验证 | 尾段重叠与点对点验证 |

顺序桥接配置每秒仅 44.5 个词元，EOT 到工具调用为 1,714.7 ms；加入 MTP k = 3 并在 TP = 2 下重叠预编码后，达到 208.5 TPS 与 470.2 ms，并记录 70/70 步 < 1 s、每次验证 3.70 个无损词元。TP = 8、k = 6 时，更紧的潜在对齐把 6 草稿接受率从 61.98% 提高到 69.53%，即原文所称增加 7.55 个百分点，单次验证提交 5.13 个词元，吞吐 662.6 TPS、语音 TTFT 312.6 ms；这一结果同时更换了评测套件与思考预算并使用更多 GPU，属于联合差异。报告的无损指核验后分布一致，同组任务通过率保持稳定；12 和 20 个场景的样本量只支持该范围内的描述性结论。

#### 多模块组合与预算

在 24 步口语 GUI 任务上，仅接 CrossLink 音频模块时反射模式的语音 EOT 到动作为 1,110.0 ms；再加事后的 MTP 后为 697.2 ms，步中延迟从 1,167.8 ms 降到 471.4 ms，准确率比前述同一 24 步比较多 1 步。启用平均 70.9 词元的可控微推理时，24 步准确率为 83.33%（20/24），中位漂移 1.0 px，语音 EOT 到动作 2,098.1 ms；叠加 MTP 后准确率和漂移保持相同，端到端时延降为 1,132.7 ms，步中延迟从 2,053.6 ms 降到 782.0 ms。所有组合的权重改变量报告为 0.0，说明加入 MTP 时主 VLM、ViT 与音频桥保持冻结；反射模式多出的 1 步在 24 步样本上适合作为描述值，微推理带来的约 1.0 px 漂移和更长时延则是明确代价。

### 可复现边界、部署代价与多感官扩展的适用范围

#### 证据强度与未验证条件

现有证据最有力的部分，是冻结主干上的语音注入与单轴调度在特定桌面任务和规定声学条件下的端到端演示；它仍不是通用口语鲁棒性证明。OSWorld 语音集受 TTS 词脱落与不适合朗读的字面量影响，闭源 Skydive 的合成语音对照只有诊断参考价值，二者没有共享可复现训练配方或受控置信区间。自然口语步数、声学对抗每组次数和两套全双工场景数都很少；论文未给多次随机种子、方差或置信区间，也未报告人工听测或神经代理语音质量分，因此不能把表中的高比例和全通过直接外推为用户听感或大规模可靠性。

声学测试覆盖真人麦克风、神经 TTS、极轻声、语码转换和原文另述的自适应增益，但没有系统覆盖远场混响、多人同时说话、背景音乐、强噪声、不同口音或歌曲输入；说话人分离头也只是被门控蒸馏保护，论文没有把多人重叠语音分离作为独立基准。

#### 训练与推理代价

训练数据来源、规模、时长、批大小、步数、随机种子和训练硬件均未披露；因此虽能数出可训练参数，不能估算总训练算力、数据成本或收敛稳定性。部署端必须拥有 24 层 AuT、15B MoE、27 层 ViT 与 27B 混合 VLM 等冻结组件，并在推理中使用 1、2 或 8 块 GPU 与张量并行；论文没有报告实时因子（RTF）、峰值显存、能耗或 CPU 回退路径。服务端时延和实体 Mac 时延必须分开：前者是在指定 GPU 与配置下的服务端统计，后者还包含本机采集、渲染和操作，实机平均仍在秒级边缘；1080P 单 GPU 步时延中位数为 3,033 ms，原文虽称比即时调度快 3.0 倍，但该绝对量仍限制高分辨率交互。

#### 开源状态与扩展假设

论文的可复现性声明表示将公开源码、训练好的因果适配器、CrossLink 与 MTP 权重、流式运行时、macOS SkydiveHUD 客户端以及两套流式评测；但既有资源信息显示 Hugging Face 模型链接返回 401、GitHub 代码链接返回 404，当前无法确认作者资源可达。这并不证明技术无效或永久不发布，只是不能把“论文宣称开源” 写成“代码、权重和系统已可直接获取运行”。即使获得这些适配器与运行时，仍需匹配的冻结基座模型、兼容 GPU 环境与计算图捕获依赖，发布清单没有表示把全部冻结基座权重一并打包。当前链接不可达本身不是论文技术缺陷，但限制复现核验。

面向其他感官的扩展属于路线图而非已验证结果。作者设想用可微潜在总线继续挂接 100–1,000 Hz 触觉传感器，把 30–60 Hz 视频与触觉流压缩成时刻化符号世界状态，再按需唤醒原始潜状态；对数字桌面则建议连续语音搭配操作系统文本检查，只对真正依赖像素的动作按需启动 ViT。这些设想可能改善高频率感官与语言时钟的错配，但文中没有触觉硬件实验、真实机器人部署、主观异步策略的定量评测，也没有物理机器人或自动驾驶验证，不能把它们当作已证实结论。

对语音方向读者，最值得借鉴的是把连续副语言表征作为低秩条件信号而非新的可训练主干，并用单因果时间轴统一流式感知和动作；同时要把诊断性语音任务、缺失的主观与统计证据以及高推理资源视为结论成立的硬边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道语音，按因果 240 ms 槽送入冻结 24 层 AuT，并同步提取 240 ms 因果说话人—韵律特征；声学语义主干为冻结 15B MoE。屏幕输入为 720P/1080P 截图，macOS 实机按 1280 × 720、30 fps 采集，经 27 层 ViT 做 2 × 2 空间合并。原文未披露音频码率与精确前瞻窗口；CrossLink 在运行时增加 0 ms 延迟。
- **训练与评测数据**：训练数据名称、总时长、规模与划分原文未披露。评测包括自转换语音合成（TTS）的 OSWorld-Verified 64 个任务/10 域及 40 个清洁任务子集、24 步自然口语图形用户界面（GUI）、5 个对抗口令、12 个中英双语 Skydive-12 零重叠场景、20 个零重叠 Skydive-Real-20 流式场景与 macOS 实机演练；论文未披露预训练数据来源。
- **算力与训练耗时**：训练与蒸馏所用 GPU 型号、数量、总步数和耗时原文未披露。推理配置使用 1、2 或 8 块 GPU，张量并行度 TP 分别可取 1、2、8，并配有 1 块 GPU 无 MTP、2 块 GPU k = 3、8 块 GPU k = 6 等阶梯；另在 macOS 实体桌面做 30 fps 实机试验。
- **核心超参数与配置**：AdamW，一阶矩系数 0.9、二阶矩系数 0.95，BF16/FP32 混合精度，预热后余弦衰减，梯度范数裁剪阈值 1.0；CrossLink 峰值学习率 0.00012，适配器取 0.35 倍，槽嵌入取 0.10 倍；MTP 为 0.00006。交叉熵权重 0，隐藏状态权重 0.5（平滑项系数 0.15），锚点权重 1.0，门控权重 0.3，参数锚定 0.00004；自串联概率 0.65，两步折扣 1.0 与 0.45，KL 混合比例 0.5；秩 192、目标上投影零初始化、上下文 128K、词表 248,320、最大保留屏幕数 5（活跃屏幕超过 5 时触发折叠）、草稿 k = 3 或 6。批大小、训练步数、采样温度原文未披露。
- **推理速度与部署开销**：解码吞吐与延迟：串行桥接 44.5 TPS、1,714.7 ms；TP = 2、k = 3 时 208.5 TPS、470.2 ms 服务端 EOT；TP = 8、k = 6 时 662.6 TPS、312.6 ms 语音 TTFT，最高报告 829 TPS。Mac 实机平均 887.7 ms，100% 所测语音回合 &lt; 1.0 s；五槽切换 &lt; 0.1 ms。参数量：适配器 0.98B、CrossLink 187.4M（0.43%）、MTP 424.7M。实时因子 RTF、峰值显存与能耗原文未披露。
- **开源产物与协议状态**：论文声称公开源码、训练好的因果适配器、CrossLink 与 MTP 权重、流式运行时、macOS SkydiveHUD 客户端以及 Skydive-12 和 Skydive-Real-20 评测套件；资源信息显示 Hugging Face 模型链接不可用（401）、GitHub 代码链接不可用（404）。因此只能说论文有开源声明，不能确认当前可下载或直接运行；发布清单也未表示打包全部冻结基座权重。
- **附录与补充材料要点**：附录给出模块规模与冻结状态、阶段一至三优化超参数、精确分块全词表 KL、五槽状态区、寄存器融合多步 GDN 递推、共享键值分组查询注意力与点对点全归约细节；还列出 Skydive-12 的 12 个场景、Skydive-Real-20 的 20 个场景、合成语音 OSWorld 转换偏差、24 步自然口语定位与 5 个对抗口令审计、对齐进展及草稿深度消融。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.36607v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：提出仅在音频占位槽生效的 CrossLink 与零硬标签自蒸馏，层号、秩和损失权重披露较具体，并保持冻结 VLM 权重。

- 核心优势：在同一 TP=8、k=6、Skydive-Real-20 口径下，联合蒸馏把草稿接受率由 61.98% 升至 69.53%、TPS 由 649.9 升至 662.6 并给出配对结果。

- 核心优势：24 步口语 GUI 达到 22/24 并高于顺序桥接的 21/24，极轻语音与代码转换小样本压力测试分别记录 5/5 和 1/1 结果。

- 主要短板：关键主指标并非全面领先：Clean-40 的 47.50% 低于文本输入 60.00% 与 Skydive 约 51.76%，All-64 的 39.06% 还低于仅 CrossLink 的 40.62%。

- 主要短板：12、20、24 及 40/64 题等样本量偏小且无方差、置信区间或显著性检验；ASR 级联约 2,230 ms 仅为估算，部分加速对照同时改变多个因素。

- 主要短板：实时部署未给出完整 GPU 与 Mac 芯片规格、RTF 及算法前瞻等，物理 Mac 的 887.7 ms 又包含截图和客户端开销，难以支持严格硬件对比。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
