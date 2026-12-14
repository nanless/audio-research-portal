---
title: "WaveRL: Reinforcement Learning for Expressive Speech Distillation in Large Audio Language Models"
date: 2026-12-14
draft: false
tags: [韵律与风格控制, 强化学习, 知识蒸馏]
categories: [论文速递]
description: "问题是异构语音词表无法直接对齐，方法是用波形桥接加冻结教师条件对数似然做声学奖励并配合语义与质量约束做组相对策略优化，证据是在两个学生模型上表现力提升且通用能力基本保持，代价是部分可懂度与通用子项存在小幅波动。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18324"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "波形作桥的强化蒸馏如何把专用语音合成表现力交给大音频语言模型"
paper_digest_original_title: "WaveRL: Reinforcement Learning for Expressive Speech Distillation in Large Audio Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18324v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18324v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18324v1.pdf"
paper_digest_version_manifest_sha256: "a416e47558923e7581d83a057485a4cc87f47a0e0bd1982770747d7e4aa14384"
paper_digest_primary_task: "韵律与风格控制"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是异构语音词表无法直接对齐，方法是用波形桥接加冻结教师条件对数似然做声学奖励并配合语义与质量约束做组相对策略优化，证据是在两个学生模型上表现力提升且通用能力基本保持，代价是部分可懂度与通用子项存在小幅波动。"
paper_digest_reader_sections: [{"heading":"同样文字不同说法，大音频语言模型缺的是可控声学实现","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"波形桥接加静音掩码，三路奖励送入组相对策略优化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒音频的张量流，码本结构与静音阈值的处理细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"12,000 条训练请求的参数冻结边界与采样配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"表现力提升与通用能力保持的主表证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"语义监督、教师选择与静音掩码各自隔离了什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、选型与可复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianle Liang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chong Deng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yifu Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shengpeng Ji"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yijun Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingyu Lu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qian Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiangang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoda Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changhao Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yangzhuo Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Fan Zhuo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhou Zhao"}]
paper_digest_abstract_sha256: "9c3fc6b3e77b3a0c4c219376db7bc391826c8fdef42403831b8be12205154533"
paper_digest_sidecars: {"citation.bib":{"sha256":"f4975613a331f88962749f9ac26dec05801a641e7f46bdec3eb3d51ca9c263a3","url":"/audio-research-portal/client/papers/2026-12-14/2612-18324/citation.bib"},"citation.json":{"sha256":"c5dae01d9d6bb67b127465ee92ed6a7889f49ce36e179252196f02f036f58ef8","url":"/audio-research-portal/client/papers/2026-12-14/2612-18324/citation.json"},"citation.ris":{"sha256":"7b7afcf69b9c39181c6a471cd437b8330e2d1d31a376354bc05bfe451a3a0b70","url":"/audio-research-portal/client/papers/2026-12-14/2612-18324/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a6e450f98c550e91455581c3a9efee31887d45a3b038a86f3f5b7dfc0ca2eb56","url":"/audio-research-portal/client/papers/2026-12-14/2612-18324/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d88b5c0427aa5c5f617601822ad272d3bebdf189bd2b192facc97bbc71476df7"
paper_digest_api_reader_plan_sha256: "7015eeaec84c19a411d1429d6e04f7dcb7781d7537ade04c3e7bbb1ebef99d9d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0c11c4417601e81c2845dee1e304fa6f626fb1058695a2a8c6cd2c32597bd7ab"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "588b361af8ce171041a7cb4f361a49afacf45c936ac76488f8116b570b55ed78"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3c9859f26610c147d299bfa7944b3f6f9de7863575088f989d189ecdd0bd4e52"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6425d1d65b26b3a39fdd8ab0f190a9973715ad13ff10472822abe1d71167c4e8"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 波形作桥的强化蒸馏如何把专用语音合成表现力交给大音频语言模型

> 英文题目：*[WaveRL: Reinforcement Learning for Expressive Speech Distillation in Large Audio Language Models](https://arxiv.org/abs/2612.18324v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Tianle Liang：机构信息未能从 arXiv PDF 文本可靠映射
- Chong Deng：机构信息未能从 arXiv PDF 文本可靠映射
- Yifu Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Shengpeng Ji：机构信息未能从 arXiv PDF 文本可靠映射
- Yijun Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Jingyu Lu：机构信息未能从 arXiv PDF 文本可靠映射
- Qian Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Xiangang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoda Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Changhao Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Yangzhuo Li：机构信息未能从 arXiv PDF 文本可靠映射
- Fan Zhuo：机构信息未能从 arXiv PDF 文本可靠映射
- Zhou Zhao：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 大音频语言模型需同时答对内容与恰当表达情绪、语速、重音与停顿，但其声学表达力仍落后于专用文本到语音（Text-to-Speech，将文本转为语音，缩写 TTS）模型。监督微调依赖教师离线演示而缺少对学生当前策略样本的反馈，常规在策略蒸馏需直接匹配教师与学生词元分布，而两类模型常采用不同码本数、时间分辨率与多码本预测结构，同一波形会被切成不同长度的词元序列，无法直接对齐概率分布。

**核心思路与方法架构：** WaveRL 保留学生原生解码器与推理链路，改用波形桥接异构表示并把冻结教师的条件生成似然转为强化学习奖励。学生由用户语音采样文本与语音候选并合成波形，该波形被教师自带分词器重编码为教师空间表示，教师在给定回复文本与表达条件下经教师强制评分得到逐单元条件对数似然，经静音掩码聚合为候选级声学奖励，再与语义奖励相加并减去质量惩罚后用分组相对策略优化（Group Relative Policy Optimization，比较同组候选相对优劣的策略优化方法，缩写 GRPO）更新学生。训练时教师与参考策略及音频输入编码器冻结，推理时不再需要外部 TTS。

**关键实验与核心代价：** 在 VStyle 761 个样本上，相对于 Base 基线，Fun-Audio-Chat-8B 的 VStyle Overall 从 3.82 升至 4.14，StepAudio2-mini 从 3.20 升至 3.49，论文报告相对提升分别为 8.4% 与 9.1%。在 EchoMind 1,137 个样本上，前者的声音同理心分数 VES（Vocal Empathy Score，越高越好 ↑）从 4.11 升至 4.34，后者从 4.05 升至 4.23。在 Seed-TTS-Eval 英语子集 1,088 个样本上，以词错率（Word Error Rate，识别错误率，越低越好 ↓，缩写 WER）为指标，Fun-Audio-Chat-8B 上 WaveRL 为 1.89%，低于 Base 基线的 2.00%，表明可懂度未退化，而 StepAudio2-mini 上为 1.89%，略高于 Base 的 1.76%。消融显示去掉语义奖励后两模型的 VStyle Overall 分别回落至 3.98 和 2.65，通用能力上 VoiceBench Overall 从 82.38 保持至 82.60，未出现监督微调式的明显下降，但训练仍需冻结教师打分与多候选采样带来额外开销。

**适用边界与深读导览：** 结论成立于英语表达性任务、冻结 Qwen3-TTS 与 CosyVoice3 教师、Gemini-2.5-Pro 参与 VStyle 与 VES 打分以及保留原生解码器的条件下，未覆盖多语种、强噪声、长时对话与实测延迟吞吐。深读时应重点核查静音掩码是否阻止用无信息静音刷高似然、语义奖励在共享生成架构中的稳定作用，以及小幅参数改动如何带来可感知的风格控制增益与通用能力权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://mm-speech.github.io/WaveRL/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/MM-Speech/WaveRL> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同样文字不同说法，大音频语言模型缺的是可控声学实现

大音频语言模型要同时答对内容与用合适的声音讲出来，同一句话用不同情感、语速、重音与停顿会带来完全不同的交际效果。当前模型在理解与生成文字上进步明显，但在整体声学表现力上仍落后于专用语音合成模型，后者已能在文字加表达指令下稳定产出多情感多风格语音。于是关键矛盾是如何把专用模型的声学能力搬运过来，同时不损伤原有的理解与交互能力。

已有路线各有短板，直接用教师合成的高质量示范做监督微调只能看到离线样本，拿不到针对学生当前策略产出的反馈，且集中补表现力容易牵动通用能力。按策略蒸馏允许学生先按自身策略生成再接受教师监督，按策略自蒸馏再用特权信息构造监督，但仍依赖学生自身知识，难以引入外部独立声学知识。更根本的障碍是语音词表不兼容，文字蒸馏有时还能共享词表或做词表映射，而语音侧不同分词器与码本结构会把同一段波形编成长度、码本数与时间分辨率都不同的序列，常规逐词分布匹配无法直接套用。

#### 训练时前向生成与事后打分要分开

训练时方向是前向的，学生听到用户语音 \(x\) 后按采样策略 \(\pi_{\theta_{old}}\) 生成 \(G\) 个候选，每个候选含文本序列 \(t_{i}\) 与语音词元序列 \(u_{i}\)。打分是事后的，文本表示 \(x_{text}\) 与表达条件 \(c\) 只用于奖励计算而不进入学生输入，教师也不在推理时参与生成。这种前向采样加事后评价的结构决定了教师只需能读懂波形并给出条件似然，而不需要与学生共享词表。

#### 检索与融合在此处都不是答案

此处既不是从库中检索现成音频，也不是把两个分布加权融合，而是用波形作为公共接口做桥接。学生词元先经自身语音解码器 \(D_{S}\) 还原为波形 \(w_{i}\)，再经教师分词器 \(E_{T}\) 编成教师空间的表示 \(z_{i}\)。教师在自身因果结构下做教师强制，得到每个语音预测单元的对数几率向量并算出观测词元的条件对数概率。静音掩码只在聚合时剔除高置信静音单元，原始语音上下文仍保留在教师打分上下文中，因此奖励反映的是生成语音与文本加表达条件在教师分布下的相容程度。

### 波形桥接加静音掩码，三路奖励送入组相对策略优化

总体流程先采样再打分最后做组内比较优化。学生按当前采样策略为同一输入生成一组候选，候选经波形桥接后由冻结教师给出逐位置分数，经静音掩码聚合成候选级声学奖励，再与语义奖励相加并减去语音质量罚，得到总体奖励 \(R_{i}\)。组内奖励求均值 \(\mu_{R}\) 与总体标准差 \(\sigma_{R}\) 后算出相对优势，优势在同一候选的所有参与动作间共享，策略按截断比率与采样相对惩罚做更新。训练后学生保留原生结构，推理不再需要外部教师。

下图左侧为常规按策略蒸馏，需要共享词表 \(\mathcal{V}\) 并在同一上下文 \(h_{j}\) 下比较学生分布与教师分布的前向散度。右侧为本文方法，波形桥接把学生词元、波形与教师词元串起来，教师似然分支展示逐位置分布、观测词元、掩码取舍与加权平均，语义分支用冻结文本评判模型打分，质量分支约束可懂度与基本音频质量，3 路汇入总体奖励后再做组相对策略优化，虚线表示策略更新回路，火焰与雪花分别表示可训练与冻结。

![原论文 Figure 1：Overview of WaveRL and its comparison with conventional token level OPD.](/audio-research-portal/images/papers/2612.18324/figure-1-fa4b0a8796dbb713.png)

*论文图 1：常规按策略蒸馏与波形桥接蒸馏对照，展示波形解码重编码、静音掩码与总体奖励送入组相对策略优化的完整回路（原论文 Figure 1）。*

该图把术语落到具体去向，学生大音频语言模型 \(\pi_{\theta}\) 为可训练，语音解码器 \(D_{S}\) 与教师分词器 \(E_{T}\) 在桥接中只做前后变换而不提供梯度，教师 \(f_{\phi}\) 全程冻结。逐位置分数 \(\ell_{i,k}\) 是观测词元的负交叉熵，其类型为标量对数概率，掩码 \(m_{i,k}\) 为二值指示，去向是按保留单元数归一化的声学奖励 \(R^{TTS}_{i}\)。语义分 \(s_{i}\) 取 1 至 5 的整数，经线性映射进入 \([-0.5,0.5]\)，质量罚为非负标量和，三者合成总体奖励后驱动同一输入下多个候选的相对排序学习。

### 1 秒音频的张量流，码本结构与静音阈值的处理细节

先按 1 秒音频走一遍张量流，数值仅为教学示例而不代表原文实测。设学生以约 12 Hz 级时间分辨率生成，若 1 秒对应约 12 帧，Fun-Audio-Chat-8B 侧每帧含文本加语音动作，语音部分经解码得到 1 秒波形。教师重编码时若为 Qwen3-TTS，每 0.08 s 一帧则 1 秒约 12 至 13 帧，每帧 16 个码本共约 192 至 208 个预测单元。若为 CosyVoice3，每 0.04 s 一个词元则 1 秒约 25 个预测单元。两条分支在此处分合，帧率变化发生在教师分词器处，码本维度差异通过按保留预测单元数归一化来包容，原文未披露学生侧每秒精确词元数时不做假设。

#### 声学奖励只在保留位置上平均

教师打分保持原生因果位移，当前目标与未来目标不被提前看到。主码本沿时间预测，残差码本在帧内按码本顺序预测，单序列教师则按历史观测词元逐个预测。对数几率为向量类型，经全精度转换后归一化，逐位置分数为标量。静音检测直接在波形上用短时均方根能量做分窗，窗长 20 ms，步长 10 ms，能量分位数 \(p\) 为 0.9，相对阈值 \(\Delta dB\) 为 -50 dB，最小幅值 \(\epsilon_{amp}\) 为 10 的负 5 次方。短于 0.12 s 的静音段丢弃，边界向内收 0.02 s，首尾静音外边界扩展到波形边界。当某单元时间覆盖中静音占比 \(\gamma_{i,k}\) 满足 \(\gamma_{i,k} < 0.8\) 时掩码为 1，否则为 0，无有效时间区间的单元掩码为 0，同一帧的不同码本共享同一掩码。候选声学奖励为保留位置分数的加权平均再乘以权重 \(\lambda_{T}\)，原文验证配置中该权重为 1.0。

#### 质量约束的阈值比较符与相等时动作

五项罚均为非负且满足要求时为 0。词错误率罚用冻结语音识别转写比较生成文本与实际 spoken 内容，容限 \(\tau_{W}\) 为 0.03，当词错误率不超过 3% 时不计罚，含上限与权重共同截断。音频质量罚用非个性化 DNSMOS 总分，阈值 \(q_{min}\) 为 2.0，低于 2.0 才计罚，且仅为下限约束而不持续奖励更高分。首尾静音罚用语音活动检测得到的前后非语音时长，容限各为 0.5 s，前 0.5 s 不计罚，内部停顿不单独计罚。缺失终止词元罚为二值指示乘以 0.5。削波罚统计绝对幅值不小于 0.999 的样本比例，比例不大于 0.1% 时不计罚，比例达到 5.1% 时达到上限 0.5。无效候选奖励覆盖常规分量而非相加：初始检查未通过时取 \(-40\)，对应文本为空、波形为空、波形时长满足 \( &lt; 0.3\ \text{s}\)、波形含非有限值、总体均方根幅值满足 \( < 10^{-5}\)，或未达到最小原始长度与最小保留长度及对应最小时长，等于 0.3 s 或等于 \(10^{-5}\) 时不落入此两项小于判据；另一类为未检出语音且词错误率满足 \(e_{i} &gt; 0.3\)，此时取 \(-40-\min(1,e_{i})\)，等于 0.3 时不判此类无效。

### 12,000 条训练请求的参数冻结边界与采样配置

训练集共 12,000 条带语音的用户请求，平均请求时长为 8.51 s，总计 28.36 小时，平均文本长度为 22.26 个词，非空表达条件平均为 12.27 个词。声学指令子集 3,859 条占 32.16%，表现力子集 4,048 条占 33.73%，其余语义会话课程与少量推理问答占剩余部分。声学与表现力录音为单声道 22,050 Hz，语义录音为单声道 24,000 Hz。表达条件由语言模型从文本转写构造，只描述应如何说而不复述说什么，无条件样本则省略该条件且不引入默认风格。

下表为声学指令与表现力子集的类别分布精简视图，行列数按实际展示保留，不代表完整原表全部维度。表前列出类别，表后给出样本数，单位为条。

| Subtotal | 3,859 |
| --- | --- |
| Composite | 1,182 |
| Emotion | 2,338 |
| Speaking Rate | 264 |
| Volume | 264 |

该表对应原文 Table 10 的部分行，展示声学侧小计为 3,859 条，表现力侧复合为 1,182 条、情感为 2,338 条、语速与音量各为 264 条。结合正文可知声学侧还含情感 712 条、共情 580 条、开放生成 581 条、场景与声音 584 条、风格 1,402 条，两侧合计与 7,907 条非空表达条件一致，剩余 4,093 条语义样本无附加条件。分布说明训练重心在声学与表现力，语义数据仅用于维持多样性。

#### 谁冻结谁更新要按架构区分

Fun-Audio-Chat-8B 含共享语言模型主干与独立语音词元解码器，完整方法联合优化主干、文本输出投影与语音解码器约 8,750,000,000 参数，音频输入编码保持冻结，无语义版仅更新语音解码器约 559,650,000 参数。StepAudio2-mini 用共享模型交错生成文本语音与控制词元，所有强化配置均更新共享主干与联合输出投影约 7,660,000,000 参数，音频编码器与适配器冻结。监督微调在两种模型上均更新主干、解码与音频输入，而常规按策略蒸馏与无语义变体在 Fun 模型上仅更新语音解码器。优化器用 AdamW，学习率为 10 的负 6 次方并保持恒定，梯度截断为 1.0，权重衰减为 0，每次更新 24 个问题、每组 4 个候选，采样最大长度为 1,024 个词元，采样温度分别为 0.8 与 0.7，主干精度为全精度，随机种子为 42。

### 表现力提升与通用能力保持的主表证据

评测公平性先交代口径，VStyle 用英文子集 761 条，其中声学属性控制 192 条、表达指令遵循 249 条、角色扮演 180 条、隐式共情 140 条，总分对四个维度等权，维度内再按类别权重聚合。EchoMind 用英文 3 级 1,137 条并报告情感对齐率与声音共情分，辅以 NISQA 与 DNSMOS 只做质量参考。VoiceBench 总分把三项语言模型打分乘以 20 换到 100 分制，口语问答用 PANDA 分与准确率的算术平均，其余五项已是 100 分制，最后对九项任务等权平均而非对十个报告列等权。Seed-TTS-Eval 用英文 1,088 条并以 Whisper-large-v3 转写后算平均词错误率，单位为 %。人工听测与神经代理要区分，VStyle 与声音共情分用 Gemini-2.5-Pro 打分，声学质量用 DNSMOS 与 NISQA 等代理，50 条人工偏好另行统计胜平负份额。

相对各自基线，Fun-Audio-Chat-8B 的 VStyle 总分相对提升 8.4%，StepAudio2-mini 相对提升 9.1%，声音共情分分别相对提升 5.6% 与 4.4%。具体到 Fun 模型，声学属性控制从 3.46 升至 3.87，表达指令遵循从 3.53 升至 4.21，情感对齐率从 35.80 升至 42.48。Step 模型四维均有提升，其中角色扮演从 2.19 升至 2.79。可懂度上 Fun 从 2.00% 降至 1.89%，Step 从 1.76% 微升至 1.89%，两者均低于 2% 且优于四个专有对照中的三家。通用能力上 Fun 总分从 82.38 升至 82.60，Step 从 62.73 升至 64.62，而两版监督微调在 Fun 上分别降至 78.94 与 77.87，常规离散奖励强化在 Step 上总分达 66.20 高于本文方法但表现力增益较小。

下图为教师条件似然对表达指令的敏感性，横轴为教师，纵轴为条件匹配率，单位为 %，斜纹为正常强度，实心为强烈强度。Qwen3-TTS 在正常强度为 83.5%，强烈强度为 86.9%，CosyVoice3 在正常强度为 82.2%，强烈强度为 86.3%。该子图内最高柱为强烈强度下 Qwen3-TTS 的 86.9%，次高为强烈强度下 CosyVoice3 的 86.3%，两者均高于各自正常强度，差值分别为 3.40 个百分点与 4.13 个百分点。

![原论文 Figure 5：Pairwise instruction matching rates of Qwen3-TTS and CosyVoice3 at different expressive intensities.](/audio-research-portal/images/papers/2612.18324/figure-4-07936084207a61ba.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 5）

*论文图 4：两种冻结教师在正常与强烈情感强度下对描述正确情感指令给出更高似然的成对匹配率（原论文 Figure 5）。*

该结果说明在固定波形与文本只切换指令的 600 条对照中，描述标注情感的指令更常拿到更高似然，且强烈情感下优势更大。需注意这是教师打分本身的敏感性验证，不是学生生成质量的直接排名，也未引入语义奖励与质量罚。

下图为 50 条样本的人工偏好，左侧子图 (a) 为声学表现力，右侧子图 (b) 为语义恰当性，横轴为偏好份额，单位为 %，紫色为本文方法获胜，浅黄为平局，粉色为对照获胜。上排为 Fun-Audio-Chat-8B，下排为 StepAudio2-mini。在声学子图中，Fun 对基线为 74、8、18，对 CosyVoice3 按策略蒸馏为 66、10、24，对自文本监督微调为 64、4、32，对离散奖励强化为 60、4、36。Step 对基线为 70、18、12，对自文本监督微调为 62、6、32，对离散奖励强化为 58、12、30，均超过 50% 获胜线。在语义子图中多数为平局，Fun 四组平局分别为 56、64、64、68，Step 三组平局分别为 54、62、72，说明优化重心在声学而语义未出现系统性损伤，但个别语义获胜与落败并存。

![原论文 Figure 3：Human preference evaluation of WaveRL against representative baselines in terms of (a) acoustic…](/audio-research-portal/images/papers/2612.18324/figure-2-8fbe67688fb0dbb3.png)

*论文图 2：在 50 个样本上人类对声学表现力与语义恰当性的偏好份额，区分获胜平局与对照获胜三段（原论文 Figure 3）。*

逐组看例外，声学上最接近的是 Step 对离散奖励强化的 58 获胜对 30 落败，语义上 Step 对基线获胜达 42 而对离散奖励强化仅 20，表明不同对照的难度不同，不能跨行比大小。人工偏好与自动分的方向一致，但样本仅 50 条且未报告置信区间，显著性另见 10,000 次成对自举，其中对基线与离散奖励的 VStyle 总分与声音共情分差值 95% 区间均在 0 以上，而对大语言模型文本监督微调的部分区间包含 0。

### 语义监督、教师选择与静音掩码各自隔离了什么

语义监督的隔离靠有无语义奖励的成对比较。完整版在 Fun 上 VStyle 总分从 3.98 升至 4.14，声音共情分从 4.19 升至 4.34，在 Step 上总分从 2.65 升至 3.49，其中共情从 2.40 升至 4.45，角色扮演从 1.85 升至 2.79，通用总分从 57.76 升至 64.62。差异大小与架构有关，Fun 无语义版仅更新语音解码器，Step 无语义版更新共享生成模型且候选级优势会作用到文本语音与控制动作，缺少显式语义反馈时声学优化更易牵动文本内容。完整版在 Fun 上通用性能基本持平，在 Step 上虽有个别子项下降但总体回升。

教师选择的隔离在 Fun 上无语义条件下比较 Qwen3-TTS 与 CosyVoice3，两者 VStyle 总分分别为 3.98 与 3.92，均高于基线的 3.82，情感对齐率分别从 35.80 升至 40.28 与 40.81，词错误率分别降至 1.96% 与 1.89%。同用 CosyVoice3 时本文无语义版总分 3.92 高于常规按策略蒸馏的 3.83，情感对齐率从 34.92 升至 40.81，词错误率从 2.33% 降至 1.89%，且超过同教师级联的 3.87。级联在 Step 上总分仍更高，但在角色扮演、共情与声音共情分上被本文方法反超，说明级联只代表教师上限参考而非可部署的端到端策略。

下图为相对参数改变量的分布，横轴为对数相对改变量 \(\log_{10}(d)\)，纵轴为概率密度，子图 (a) 为 Fun 共享主干，子图 (b) 为 Fun 语音解码器，子图 (c) 为 Step 共享主干。曲线为非零更新的加权核密度估计，同一模块共用带宽以保证可比。子图 (a) 中本文方法与离散奖励强化的峰位在 -3.3 附近，两版监督微调的峰位在 -3.0 附近且更靠右。子图 (b) 中按策略蒸馏的峰位最靠右，本文无语义版与完整版峰位更靠左。子图 (c) 中无语义版峰位最靠左，两版监督微调峰位最靠右。

![原论文 Figure 4：Distributions of relative parameter updates across different training methods.](/audio-research-portal/images/papers/2612.18324/figure-3-82fde3f4b45c1b7c.png)

*论文图 3：不同训练方法相对基线参数改变量在对数尺度上的核密度分布，区分共享主干与语音解码器（原论文 Figure 4）。*

原文据此报告，相对监督微调，本文方法在两模型共享主干的中位相对改变量分别小 48.0% 与 54.0%，同教师下语音解码器中位改变量小 56.0% 且总分更高。解读时要按子图与曲线逐条对照，不能把子图 (a) 的结论套到子图 (b)，也不能把一对模型的缩小比例推广为所有模块均最小。静音掩码的隔离用插入 0.5 s 至 3 s 静音的 500 条样本，原始条件似然随插入时长上升，加掩码后虚增被抑制，再加质量约束后进一步抑制过度静音，证明奖励鼓励的是信息性声学而非可预测的静音。

### 边界、选型与可复现前提

#### 打分分工与聚合口径

结论的适用边界要讲清，表达条件依赖语言模型从文本转写构造，若请求本身无显式风格则为推断风格，7,907 条非空与 4,093 条省略的划分决定了教师打分有时有条件有时无条件。执行上学生先由用户语音生成回复文本与语音序列，经原生解码器得到波形，再由冻结教师按原生时间间隔重编码，以教师强制方式给出逐位置条件对数似然。其中 Qwen3 教师每帧 16 个码本共计打分，CosyVoice3 教师为单序列逐词符打分。教师打分保持原生因果与原生接口，不生成新参考音频，不把文本与协议标记计入打分，终止行为由独立终止罚控制。

静音掩码只作用于聚合，不删除波形样本与训练动作，不引入内部停顿时长罚，静默区仍保留在教师上下文中并影响后续预测。聚合时按保留位置求均值，多码本结构先在帧内平均再在保留帧间平均，单序列结构直接按保留词符数平均。质量罚只在低于阈值时起作用，满足阈值时为 0，因此高分不会被无限推高，语义打分以 3 分为中性零点映射到正负区间。按样本平均与宏平均要区分，VStyle 总分对四维等权，VoiceBench 总分对九任务等权，Seed 可懂度为逐句词错误率的均值，改变权重会改变排名。

#### 选型取舍与复现边界

工程选型上，若目标是端到端保留原生语音模块且推理不再外挂教师，本文方法优于级联。若只有兼容词表且只做 Fun 模型的解码器微调，常规按策略蒸馏可用但本文无语义版在同教师下总分更高且改变量更小。若数据以通用问答为主，离散奖励强化在 Step 通用总分上更高，但表现力增益不及本文方法。负结果也要正视，Step 可懂度微升 0.13 个百分点，个别通用子项与情感对齐率在 Step 上未胜出，人工语义偏好中仍有对照获胜样本，说明表现力优化不等于所有维度全面最高。

复现前提按三件事区分，代码仓库本次可达且自述文件仅覆盖安装，权重数据与完整运行脚本需以仓库实际为准，项目页链接可达但仅证明文中提及该地址。训练配置已披露学习率、优化器、分组与采样长度，每输入采样 4 个候选、每轮 24 问共 96 个候选，教师实现已披露码本数、时间间隔、最小长度与奖励权重，质量阈值均保留比较符与单位，温度等缺值不按惯例补充。未验证的部署条件包括长时对话、噪声与远场采集、多说话人轮流说话时的归属判断，以及非英文指令下的泛化，这些在所给材料中均未评测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练用户语音共 28.36 小时，平均每条 8.51 s，声学指令与表现力子集为单声道 22,050 Hz，语义子集为单声道 24,000 Hz，教师时间间隔分别为 0.08 s 与 0.04 s，最小原始时长均为 0.64 s，最小保留时长均为 0.24 s，静音判定窗长 20 ms 步长 10 ms，能量分位 0.9，相对阈值 -50 dB，最小幅值 10 的负 5 次方，最短静音 0.12 s，边界内缩 0.02 s，覆盖阈值 0.8，前后沿容限各 0.5 s 且首尾各前 0.5 s 不计罚，语音活动检测失败且词错率不大于 3% 时该项计零，削波判幅 0.999，容限 0.001，原文未披露推理延迟与实时系数
- **训练与评测数据**：训练集含 12,000 条带语音的用户请求，总时长 28.36 小时，平均时长 8.51 s，平均文本 22.26 词，非空表达条件平均 12.27 词，其中声学指令 3,859 条，表现力 4,048 条，语义 4,093 条，表现力文本取自 UltraVoice 并用 IndexTTS-2.5 合成，声学指令随机选参考音色，语义部分含会话 1,102 条课程 1,873 条及少量数学与科学问答含 GSM8K 385 条 SciQ 220 条 ARC-Easy 247 条 ARC-Challenge 266 条，7,907 条含非空表达条件，评测用 VStyle 761 条 EchoMind 1,137 条 Seed-TTS-Eval 1,088 条及 VoiceBench 九项任务
- **算力与训练耗时**：原文未披露 GPU 型号与数量，仅披露学生工作者 6 个、教师工作者 2 个、监督微调工作者 4 个、梯度累积步数与优化器分片方式，完整 WaveRL 与离散奖励组相对策略优化用分片在 CPU 上的全精度优化器状态并用 AdamW，纯声学变体在 Fun-Audio-Chat-8B 上用复制型 GPU 优化器，StepAudio2-mini 保持分片优化器，推理硬件与显存占用原文未披露
- **核心超参数与配置**：学习率均为 10 的负 6 次方并保持恒定，每次更新 24 个问题、每组 4 个候选、每次更新 96 个候选，优势归一化常数 10 的负 6 次方，截断阈值 0.2，参考策略系数 0.01，梯度截断 1.0，权重衰减 0，最大采样长度 1,024 个词元，采样温度分别为 0.8 与 0.7，声学奖励权重 1.0，语义奖励权重完整版 0.5、无语义版 0，语义打分 1 分至 5 分映射到负 0.5 至 0.5，词错率容限 0.03，语音质量下限 2.0，前后沿容限各 0.5 s，终止与削波权重各 0.5，随机种子 42
- **推理速度与部署开销**：训练后学生保留原生语音生成结构且推理时不再外挂教师模型，Fun-Audio-Chat-8B 完整版约 87.5 亿可训练参数、无语义版仅语音解码器约 5.5965 亿参数，StepAudio2-mini 共享生成模型约 76.6 亿参数，输入音频编码模块冻结，原文未披露延迟吞吐显存占用与实时系数
- **开源产物与协议状态**：论文给出项目页链接与代码仓库链接，其中代码仓库本次可达且自述文件仅覆盖安装说明尚不完整，项目页为第三方提及链接仅证明文中提及该链接，权重数据与可运行性需以仓库实际内容为准，系统是否可直接运行原文未给出完整说明
- **附录与补充材料要点**：所给材料见附录，含两种教师在多码本与单序列上的打分实现与主残差预测及单序列非流式接口、基于均方根能量的静音检测与掩码映射及阈值表、语义打分与五项质量罚的阈值权重与无效候选判定、训练数据构成与表达条件构造模板、组相对策略优化与对照方法配置、评测聚合方式与成对自举显著性及参数改变量统计口径

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18324v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Fun-Audio-Chat-8B 的 VStyle Overall 从 3.82 升至 4.14 且 VES 从 4.11 升至 4.34，同时超过同教师级联 4.10 与兼容词表 OPD 3.83。

- 核心优势：以波形桥接异构码本并将冻结教师条件似然转为声学奖励，经静音掩码聚合兼容 Qwen3-TTS 每帧 16 码本与 CosyVoice3 单序列结构。

- 核心优势：配对自助法 10000 次重采样的 95% 区间显示相对基线与离散 GRPO 的 VStyle 与 VES 提升区间在零上，并有 50 样本人工偏好胜率支撑。

- 主要短板：StepAudio2-mini 的 WER 为 1.89% 略高于基线 1.76%，且离散 GRPO 的 VoiceBench 66.20 高于 WaveRL 的 64.62，多数对 SFT 区间包含零，未实现全指标最优。

- 主要短板：结论仅成立于英语表达性任务与冻结教师条件，未覆盖多语种强噪声长时对话，存在明确的适用边界限制。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
