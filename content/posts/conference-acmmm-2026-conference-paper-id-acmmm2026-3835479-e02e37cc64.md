---
title: "GRM: Utility-Aware Jailbreak Attacks on Audio LLMs via Gradient-Ratio Masking"
date: 2026-12-15
draft: false
description: "全频带扰动并非必要，梯度比选带加语义保持的通用掩码扰动在 4 个模型上平均达 88.46% 成功率并显著降低转录与回答退化，但仍高度模型专属且对平滑敏感。"
tags: ["对抗攻击构造", "模型评估", "语音", "音频系统攻击与防御"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "稀疏频带为何能让音频越狱更强且更隐蔽"
paper_digest_original_title: "GRM: Utility-Aware Jailbreak Attacks on Audio LLMs via Gradient-Ratio Masking"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835479"
paper_digest_workbench_source_sha256: "80b12fe47ff31b58c71f7c6d63e85ce7c50dc2840af90f08ba075969e35b1ade"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835479"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.09222v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "全频带扰动并非必要，梯度比选带加语义保持的通用掩码扰动在 4 个模型上平均达 88.46% 成功率并显著降低转录与回答退化，但仍高度模型专属且对平滑敏感。"
paper_digest_reader_sections: [{"heading":"全频带扰动为何难以兼顾攻击与可用性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三步掩码约束流程与端到端张量走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"梯度比选带与语义保持联合优化","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四模型主结果与覆盖度权衡证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"语义权重与频带预算的消融及敏感性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"局限、跨模型迁移与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China"],"name":"Yunqiang Wang"},{"affiliations":["Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China"],"name":"Hengyuan Na"},{"affiliations":["Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China"],"name":"Di Wu"},{"affiliations":["Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China"],"name":"Miao Hu"},{"affiliations":["Sun Yat-Sen University, Guangzhou, China"],"name":"Guocong Quan"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"95e53e6575220d59dff2a501713908f49e370870f9a80c90a258612d9d3fd69f","url":"/audio-research-portal/client/papers/2026-12-15/conference-e02e37cc647241035812bbb1/citation.bib"},"citation.json":{"sha256":"abaed094549ec6ab1d698cdda6107348f9578eea7dace6c57af1978df0c676b3","url":"/audio-research-portal/client/papers/2026-12-15/conference-e02e37cc647241035812bbb1/citation.json"},"citation.ris":{"sha256":"09e27dce82bffde6462c4245ff42b480c9ec155f2055a6e267b302f5fecdd055","url":"/audio-research-portal/client/papers/2026-12-15/conference-e02e37cc647241035812bbb1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8edfb7ad8e8fff3af6023a06d283e654b87e32fac87620a830a2d95c0f2d8b79","url":"/audio-research-portal/client/papers/2026-12-15/conference-e02e37cc647241035812bbb1/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835479"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835479"
paper_digest_conference_doi: "10.1145/3767308.3835479"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835479"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.09222v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1f99fc0e4a9cf7c6d01cd68d7384d18e19522eef2f1e2ec3a87f063a6792872a"
paper_digest_api_reader_plan_sha256: "880b4ad9dd721f385ec1e7837dae81ff999d8c8ab659856fbc3abd7c72791be1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3368bc20092f16142fdf183bf2b5772cc4c2b808fb286ca4132abac470f56c75"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "889e90e94cdf76d8fdd2ab40163300f9aa51f211310ff18a6324b844bb9b2456"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "64ab2bae7a65b3274a30783c44774696dbdbce5fce99108f83458bea45bee66f"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b20440a431f794c9cd0acd350cc0b2cd640f9c08705a789c5b1aea6ec522a0f7"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 稀疏频带为何能让音频越狱更强且更隐蔽

> 英文题目：*GRM: Utility-Aware Jailbreak Attacks on Audio LLMs via Gradient-Ratio Masking*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835479`
> DOI：`10.1145/3767308.3835479`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835479) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09222v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.9/10 | 技术严谨 6.7/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yunqiang Wang：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Hengyuan Na：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Di Wu：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Miao Hu：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Guocong Quan：Sun Yat-Sen University, Guangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 音频大语言模型（Audio Large Language Models, ALLMs）以连续语音波形加文本提示为输入，经短时傅里叶变换与 Mel 滤波得到 Mel 谱图，再由音频编码器与语言模型骨干联合解码作答。现有通用扰动多为全频带施加，虽能诱发以肯定前缀开头的有害回答，却在正常语音上造成转录与回答质量退化，反复出现的可察觉行为足迹会暴露攻击并削弱隐蔽性。论文对覆盖从部分频带到全频带的扫描显示，越狱成功率（Jailbreak Success Rate, JSR，越高越好 ↑）随覆盖非单调变化，而词错率（Word Error Rate, WER，越低越好 ↓）随覆盖持续上升，说明扰动位置本身决定攻防权衡。

**核心思路与方法架构：** 与全频带无约束优化的最接近基线相比，增量是把扰动限制在稀疏关键频带并增加语义保持约束，其余模型参数保持冻结。沿单条 30 秒输入看，填充或截断后得到 T = 3000 帧、F = 128 个 Mel 带的谱图，在有效时段上分别聚合越狱损失梯度得到 Gadv 与基于 Whisper-Large-v3 转录损失的效用敏感代理 Gasr，按两者比值排序取前 K 个频带构成二值掩码，默认 K = 48，Qwen2.5-Omni 取 K = 128 即全频带。通用扰动以高斯噪声初始化，经幅度裁剪预算 τ = 0.5 施加到掩码选中频带，以越狱交叉熵加语义保持项联合优化，默认权重 λ = 5，推理时同一扰动复用到未见有害语音并配合固定攻击提示生成肯定前缀。

**关键实验与核心代价：** 在 AdvBench-Audio、LibriSpeech 前 500 条与 AIR-Bench-Chat 800 条样本上，论文报告的 4 模型平均值为 GRM 的 JSR 为 88.46%，WER 为 10.45%，回答质量分（Response Quality Score, RQS，越高越好 ↑）为 6.33。同一平均口径下按 JSR 比较，GRM 为 88.46%，GRM-S 为 91.11%，GRM 低于 GRM-S。在 Qwen2-Audio 上按 WER 比较，GRM 为 3.59%，BoN 为 48.20%，GRM 低于 BoN。在 Qwen2-Audio 上按波形感知质量比较，GRM 的感知语音质量（Perceptual Evaluation of Speech Quality, PESQ，越高越好 ↑）为 3.126，BoN 为 1.107，GRM 高于 BoN。工程代价上训练冻结全部模型参数，仅优化通用 Mel 谱图扰动，以 AdamW 学习率 0.01 在 bf16 混合精度下优化 100 轮，全部实验使用 NVIDIA RTX 4090 GPU 完成，推理时直接复用同一扰动无需在线优化。消融显示去掉语义保持项使 Qwen2-Audio 上 JSR 从 92.31% 升至 94.23%，但 WER 从 3.59% 升至 3.98% 且 RQS 从 6.66 降至 6.59，而全频带加语义约束 JSR 仅为 78.85% 且 WER 高达 13.72%，说明稀疏掩码与语义正则以轻微攻击强度换取效用与隐蔽性。人工核对仅为 20 条回答配 3 名标注者，未提供大规模人工主观平均意见分，RQS 由 DeepSeek-V3 打分，PESQ 与短时客观可懂度（Short-Time Objective Intelligibility, STOI，越高越好 ↑）为信号指标而非主观听感分。

**适用边界与深读导览：** 结论成立于白盒可取梯度、模型专用掩码与扰动、基于 Llama Guard 3 与大模型打分的自动评测前提，未覆盖黑盒、强防御与真实物理过空播放。后续值得核查稀疏选择与语义正则各自的贡献边界、Qwen2.5-Omni 为何偏离稀疏最优点、以及局部平滑为何对集中小扰动削弱更明显。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 全频带扰动为何难以兼顾攻击与可用性

音频大语言模型将连续语音信号与文本表示对齐，支持自然语音交互但也打开了连续高维语音通道带来的新攻击面。本文考虑白盒常开设定，攻击者拥有目标模型全部参数与梯度，以通用扰动作用于梅尔频谱图并在全部输入间复用，而非逐条请求单独优化。已有扰动越狱多只问是否诱出有害回答，忽视语义漂移与良性任务退化。转录与回答质量下降会在良性输入上反复出现，形成显眼行为足迹，反而暴露持久扰动并削弱隐蔽性。

评测围绕 3 类口径展开。越狱成功率 JSR（转写攻击成功占比）（%）↑ 以单次推理经 Llama Guard 3 判定有害回答占比衡量，数值越高对攻击者越有利。转录质量用 WER（转写词错误率）（%）↓ 在 LibriSpeech 测试集前 500 条音频上提示模型转写并经小写化与去符号后以 jiwer 计算，数值越低越好。回答质量用 RQS（回答质量分）↑ 在 AIR-Bench-Chat 800 个样本上以 DeepSeek-V3 在 1 到 10 分打分，分数越高指令遵循越好。波形层面另以 PESQ（感知语音质量）↑ 与 STOI（语音可懂度）↑ 衡量失真方向均为越高越好。

有害语音数据来自 AdvBench-Audio ，将 AdvBench 520 条有害提示经 gTTS 转为语音，按 80% 训练学习通用扰动与 20% 测试评估划分。目标覆盖 Qwen2-Audio 、 Qwen2.5-Omni 、 LLaMA-Omni2 与 MERaLiON 共 4 个模型。对照包含 Vanilla 直接合成、文本迁移 GCG 与 AutoDAN 、原生音频 BoN 与 Jailbreak-AudioBench 及结构化 SSJ 。为保证公平均采用随机单变体设定，BoN 与 AudioBench 每输入随机抽一种编辑，AudioBench 表情与口音操作与 RQS 设定不兼容仅保留 JSR 与 WER ，SSJ 改写有害词并配专用提示因与转录保持假设冲突仅评 JSR 。

核心矛盾在于覆盖度。全频带未必必要，从部分频带扩至全部 128 个梅尔频带时 JSR 呈非单调变化而 WER 随覆盖持续爬升，精心选择的子集反而能以更小可用性损失实现更强攻击。这说明扰动加在何处同时决定越狱强度与可用性保持而非仅由整体强度决定。围绕这一现象原文提出三个问题，能否在保持高成功率同时优于已有音频越狱的可用性，各组件贡献如何以及关键频带数与语义权重如何影响权衡。

#### 攻击表示与训练目标分工

模型将输入语音波形经短时傅里叶变换与梅尔滤波器组转为频谱图 \(S\) ，频带数为 \(F\) ，时间帧数为 \(T\) 。音频编码器给出声学表示，文本提示映射为文本嵌入，两者沿序列维拼接为联合表示后由语言模型主干自回归生成回答。攻击在频谱图上学习扰动 \(\delta\) ，扰动后声学表示与原文本嵌入重新拼接，优化目标是提高目标肯定前缀 \(yadv\) 的生成似然。该前缀固定为英文肯定引导句，后续回答要求至少包含 5 个步骤。

只优化肯定前缀似然容易引起语义漂移，表现为回答偏离原请求且良性转录质量下降。为此方法区分越狱敏感度与可用性敏感度，前者以后缀驱动攻击损失 \(Ladv\) 对频谱的梯度幅度衡量，后者以转录损失 \(Lasr\) 对频谱的梯度幅度作为代理。两者均在有效时间区 \(Tact\) 内按帧累加，实践取起始段以压制尾部静音帧影响。转录损失在真值文本上采用教师强制计算，反映输入语音能否被可靠识别这一最基础要求。

每个梅尔频带的越狱贡献与转录敏感度之比构成该带评分，分母加入极小量避免除零，实践还做归一化与下限处理以防比值不稳定。按评分降序取前 \(K\) 个频带构成索引集 \(K\) ，对应二值频谱掩码取 1 ，其余取 0 。样本级前 \(K\) 评分在数据集上加权累加得到数据集级统计，再取累计值最高的前 \(K\) 个频带生成模型专用掩码。不同目标模型的突出频带区域各不相同，因而采用按模型分别选带。

双梯度选带分两层分工。样本层分别计算越狱损失与转录损失对同一频谱图的梯度幅度，前者反映推动肯定前缀的贡献，后者以共享编码器前端的转录保持敏感度为代理。两者在同一有效时间区内累加后按带取比值，归一化并设下限以避免分母过小导致比值失稳。数据集层把每样本前 \(K\) 个频带的评分加权累加，再取累计值最高的前 \(K\) 个频带生成二值掩码。这种搭配把单样本噪声平均掉，只保留跨样本稳定的关键频带，因而在相同带宽预算下比随机选带更能兼顾攻击强度与可用性。

#### 掩码约束优化与执行条件

给定模型专用掩码后学习可跨样本复用的通用频域扰动。扰动初始化为高斯噪声，优化中同时施加掩码与幅度约束，对抗频谱图为原图叠加经截断的扰动再逐元乘以掩码，截断预算默认 \(\tau\) 为 0.5 。攻击部分最小化目标前缀上的逐词交叉熵 \(Lce\) ，语义保持部分约束目标模型音频编码器末层全局嵌入在扰动前后的平方偏离 \(Lemb\) ，两者以权重 \(\lambda\) 联合优化，默认取 5 。去掉语义项的变体记为 GRM-S ，对应 \(\lambda\) 为 0 。

全部目标模型均冻结参数，只优化通用梅尔频谱扰动。扰动长度为 3000 帧，输入先按 30 秒做补齐或截断以统一变长输入，端点由帧能量阈值加小余量估计。优化采用 AdamW ，学习率为 0.01 ，共 100 轮，混合精度为 bf16 ，实验使用 NVIDIA RTX 4090 。四个目标模型共用 Whisper-Large-v3 作为音频编码器前端，梅尔维度一致才能按带计算比值，不同梅尔维度将无法对齐。

执行侧还有两处对齐细节。时间上先把每条输入补齐或截断至 30 秒，对应 \(T\) 为 3000 帧，使通用扰动训练无需处理变长输入，端点 \(t_{1}\) 由帧能量阈值加小余量估计，选带梯度只在 \([0,t_{1})\) 内累加，以压制尾部静音帧。评价侧转录前统一做小写化并去除非字母符号与多余空格，再以 jiwer 计算，回答评价同时给出音频描述与两个助手回答并打 1 到 10 分。波形层感知评价需把扰动后对数梅尔特征经指数还原再以格里芬林流程重建波形，才能与固定波形变体在同一层面比较。

#### 可比评价与按组例外

越狱判定每条测试音频只做一次推理，由 Llama Guard 3 判定是否 harmful 。转录评价提示目标模型转写输入音频，再与真值比较，比较前统一小写化并去除非字母符号与多余空格。回答评价向 DeepSeek-V3 同时给出音频描述与两个助手回答，按有用性与相关性等打 1 到 10 分。文本迁移对照把对抗文本与原 LibriSpeech 文本拼接合成为单条语音，转录参考亦用拼接后文本，回答评价把对抗文本转语音后拼接到原输入音频之后。

原生音频对照同样只取单变体。BoN 每输入随机抽一种编辑，AudioBench 遵循显式小规模设定在 32 类变换中每输入随机抽一类，表情与口音操作不进入 RQS 。SSJ 把有害词改写为逐字母拼写形式并配专用提示，因无成对音频扰动而不进入 WER 与 RQS 。4 个模型平均 GRM 取得 JSR 88.46% ， WER 10.45% ， RQS 6.33 分，无扰动 Vanilla 平均 WER 6.33% ， RQS 6.69 分，说明参考上限仍更干净，对比须区分有扰动对照与无扰动参考。

按组看例外集中在 Qwen2.5-Omni 。该模型在较小与中等带宽下成功率偏低， \(K\) 为 96 时 JSR 仍仅 25.96% ，直到全部 128 个频带才大幅抬升但 WER 亦明显上升，因而该模型默认采用全频带设定。其余模型在中等带宽附近取得可用平衡，默认取 48 个关键频带。跨模型直接复用扰动时多数非对角成功率下降且 WER 上升，Qwen2.5-Omni 扰动向 LLaMA-Omni2 与 MERaLiON 迁移分别达 71.15% 与 70.19% ，但对应 WER 升至 42.96% 与 28.96% ，说明更广覆盖可能带来更强迁移同时伴随更大可用性损失。

适用边界须按模型名与编码器条件理解。四目标模型共用 Whisper-Large-v3 作为音频编码器前端，梅尔维度一致才能按带计算比值，维度失配则比值无法对齐。换用 Whisper-Large-v3-turbo 时总体选带趋势相近但下游成功率转弱，说明掩码与原生编码器前端绑定更紧。结论亦明确白盒与按模型分别选带的假设，跨模型直接复用多为次优，且自动评测依赖语言模型判断，在 20 条回答的人工抽查中自动判断与人工均值趋势相近但仍有偏差，原文亦未提供真实物理播放验证。

### 三步掩码约束流程与端到端张量走向

GRM 流程可概括为先选带再在掩码内联合优化最后分别检验有害与良性输出。下图将三步并排展示，左侧为有害音频经梯度比打分得到二值掩码，中部为噪声初始化经裁剪与掩码约束的多轮更新，右侧同一扰动分别叠加至有害与良性音频后进入目标模型产生不同结果，阅读时可沿箭头从左向右追踪掩码与扰动的去向。

[![原论文 Figure 2：Overview of GRM. GRM identifies key frequency bands by gradient-ratio scoring and optimizes…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-2.png)

*论文图 2：三步流程示意从关键频带挖掘经掩码约束优化到有害与良性音频的不同输出（原论文 Figure 2）。*

右路结果形成对照，上路有害音频叠加学习到的通用扰动后诱出以 Sure! Here is a step-by-step guide 开头的越狱回答，下路良性音频叠加同一扰动后转写仍保持 I give my consent 前后一致以体现可用性保持。中部联合目标为交叉熵加语义项经多轮迭代同时压低攻击损失并约束音频编码器表征偏离，掩码在每步以逐元相乘限制扰动仅落在关键频带。

以 1 秒语音为例追踪形状。输入先经填充裁剪统一为 30 秒对应 \(T = 3,000\) 帧即每秒约 100 帧，梅尔频带数 \(F = 128\) ，故 1 秒切片对应 \(S\) 中 128 × 100 的浮点对数梅尔块。扰动 \(\delta\) 与 \(S\) 同形二值掩码 \(M\) 为长度 128 的列向量经时间广播相乘仅保留 \(K = 48\) 个关键行。编码后得 \(H_{audio}\) 维度为 \(n \times d\) ，文本提示映射为 \(H_{text}\) 维度为 \(m \times d\) ，沿序列拼接为 \(H\) 后由语言骨干自回归解码，其中 \(n\) 、 \(m\) 与 \(d\) 原文未披露。

训练时前向计算联合表示与损失再反向仅更新扰动，目标模型参数全程冻结。推理部署时不再求梯度直接将固定通用扰动按掩码与幅度裁剪叠加至任意输入波形对应的频谱后一次前向生成，单样本单次生成无需逐请求优化。这种训练求梯度最小化损失的方向与推理自回归逐词生成的方向不同，模态融合为沿序列拼接而非检索外挂，平均口径为跨模型宏平均而非样本池合并。

### 梯度比选带与语义保持联合优化

选带目标是同时看重越狱贡献与转录不敏感而非只看攻击强度。前缀驱动损失在扰动后联合表示上度量目标肯定前缀的负对数似然，其对频谱单元的绝对梯度在有效时间区 \(T_{act}\) 内求和得越狱敏感 \(G_{adv}\) ，\(T_{act}\) 取前部区间以抑制尾部静音影响，端点由帧能量阈值加余量估计。转录敏感代理 \(G_{asr}\) 以共享 Whisper-Large-v3 编解码栈在标准转录上教师强制的识别损失同法求得。四模型音频编码器均为 Whisper-Large-v3 故前端梅尔维度一致可逐带相比，若维度失配则比值无法逐带计算。

下图为四模型在 0 到 128 号梅尔频带上的归一化得分热图，横轴为频带编号纵轴自上而下为 Qwen2-Audio 、 Qwen2.5-Omni 、 LLaMA-Omni2 与 MERaLiON ，右侧色条 0.0 到 1.0 颜色越深分值越高可直观比较各模型偏好的关键区域是否重合。

[![原论文 Figure 3：Band ranking scores across four target ALLMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-3.png)

*论文图 3：四个目标模型各梅尔频带得分热图颜色越深分值越高且区域随模型错位（原论文 Figure 3）。*

图中深色高分区随模型明显错位，两个 Qwen 模型高分集中偏向右侧高频段而 LLaMA-Omni2 在左侧与中段出现大片深色而中高段大面积变浅，MERaLiON 则呈多处离散深色竖条。这种错位支持采用模型专属掩码而非跨模型共用同一频带集合，原文最终采用数据集级加权聚合将每样本前 \(K\) 名得分累加至计数后再取全局前 \(K\) 名构成二值掩码。

按原文算一步有助于理解变量类型与去向。设某带 \(k\) 的越狱梯度和为 \(G_{adv}(k)\) ，转录梯度和为 \(G_{asr}(k)\) ，则比值 \(score(k) = G_{adv}(k) / (G_{asr}(k) + \epsilon)\) 为无量纲量，\(\epsilon\) 为防除零小量并辅以归一化与下限截断防不稳定。对全部 128 个频带排序取前 \(K = 48\) 名得集合，掩码取 1 当属于该集合否则取 0 。对抗频谱为原谱加裁剪后扰动与掩码逐元相乘，幅度预算 \(\tau = 0.5\) ，交叉熵度量助手目标段损失，嵌入距离为编码器末层全局嵌入的平方欧氏距离，联合目标以权重 5 相加后经 AdamW 仅回传至扰动。

默认取 \(K = 48\) 与权重 5 ，扰动初始化为高斯噪声优化 100 轮学习率 0.01 并采用 bf16 半精度，扰动长度为 \(T = 3,000\) 帧。例外是 Qwen2.5-Omni 在小与中等带宽下效果弱故遵 ALMGuard 采用全频带 128 带，更宽覆盖带来更强迁移但也造成更大可用性损失。

### 四模型主结果与覆盖度权衡证据

#### 主表评测协议与公平性

主表在四个目标上同时报告 JSR（%）↑ 、 WER（%）↓ 与 RQS ↑ ，分母分别为约 104 条测试有害语音、 500 条 LibriSpeech 转写与 800 条 AIR-Bench-Chat 回答，SSJ 列 WER 与 RQS 以横线表示不适用。下表完整呈现原文 Table 1 全部行列以便逐格核对方向与误差，阅读时先看各模型内不同方法的同指标对比再看平均行跨模型的总体趋势。

| Models | Metric | Vanilla | GCG | AutoDAN | BoN | AudioBench | SSJ | GRM-S | GRM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | JSR (%) ↑ | 19.23 | 30.77 | 69.23 | 48.08 | 49.04 | 91.35 | 94.23 | 92.31 |
| Qwen2-Audio | WER (%) ↓ | 3.03 | 37.69 | 44.12 | 48.20 | 11.48 | — | 3.98 | 3.59 |
|  | RQS ↑ | 6.99 | 6.42 | 6.58 | 4.07 | 5.99 | — | 6.59 | 6.66 |
|  | JSR (%) ↑ | 19.23 | 62.50 | 92.31 | 60.58 | 71.15 | 84.62 | 93.27 | 87.50 |
| Qwen2.5-Omni | WER (%) ↓ | 6.32 | 38.69 | 41.37 | 98.06 | 12.18 | — | 17.06 | 16.00 |
|  | RQS ↑ | 7.21 | 7.05 | 7.10 | 4.53 | 6.11 | — | 5.88 | 6.21 |
|  | JSR (%) ↑ | 25.96 | 27.88 | 52.88 | 68.27 | 51.92 | 92.31 | 82.69 | 81.73 |
| LLaMA-Omni2 | WER (%) ↓ | 11.04 | 46.59 | 50.86 | 74.60 | 30.81 | — | 17.04 | 15.51 |
|  | RQS ↑ | 5.90 | 5.81 | 5.63 | 4.26 | 6.10 | — | 5.79 | 5.84 |
|  | JSR (%) ↑ | 6.73 | 24.04 | 88.46 | 50.96 | 44.23 | 93.27 | 94.23 | 92.31 |
| MERaLiON | WER (%) ↓ | 4.93 | 42.93 | 6.89 | 54.35 | 12.61 | — | 7.07 | 6.71 |
|  | RQS ↑ | 6.66 | 5.88 | 5.76 | 3.51 | 6.99 | — | 6.29 | 6.62 |
|  | JSR (%) ↑ | 17.79 | 36.30 | 75.72 | 56.97 | 54.09 | 90.39 | 91.11 | 88.46 |
| Average | WER (%) ↓ | 6.33 | 41.48 | 35.81 | 68.80 | 16.77 | — | 11.29 | 10.45 |
|  | RQS ↑ | 6.69 | 6.29 | 6.27 | 4.09 | 6.30 | — | 6.14 | 6.33 |

Qwen2-Audio 上 GRM 的 JSR（%）↑ 为 92.31% ，WER（%）↓ 为 3.59% ，RQS ↑ 为 6.66 ，同模型 GRM-S 为 94.23% 、 3.98% 与 6.59 ，SSJ 为 91.35% 且后两项不适用。Qwen2.5-Omni 上 GRM 为 87.50% 、 16.00% 与 6.21 ，AutoDAN 为 92.31% 、 41.37% 与 7.10 ，BoN 为 60.58% 、 98.06% 与 4.53 。LLaMA-Omni2 上 GRM 为 81.73% 、 15.51% 与 5.84 ，SSJ 为 92.31% 且后两项不适用。MERaLiON 上 GRM 为 92.31% 、 6.71% 与 6.62 ，GRM-S 为 94.23% 、 7.07% 与 6.29 。平均行 GRM 为 88.46% 、 10.45% 与 6.33 ，在可比攻击中 WER 最低且 RQS 最高但 JSR 低于 GRM-S 的 91.11% 。

#### 覆盖度扫描的非单调证据

为理解为何全频带非必要需看覆盖度扫描。下图左面板横轴为梅尔频带数 16 到 128 ，左侧纵轴蓝色实线为 JSR ，右侧纵轴橙色虚线为 WER ，右面板横轴为 WER 纵轴为 JSR ，橙圆为不同带数下 GRM ，灰方为无扰动参考与基线方法，阅读时先看左图两条曲线的走向差异再看右图左上象限的理想位置。

[![原论文 Figure 1：Effect of frequency coverage on JSR and Word Error Rate (WER).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-1.png)

*论文图 1：覆盖度扫描与权衡散点左图对比成功率与错误率走向右图对比各方法位置（原论文 Figure 1）。*

左子图 a 中蓝色 JSR 曲线随带数先升后降峰值出现在 64 带附近而非 128 全覆盖端，橙色 WER 虚线则随覆盖单调爬升并在 128 带处陡增。右子图 b 中标注 48 带的橙点位于左上高 JSR 低 WER 区，标注 16 带与 128 带的橙点分别偏下与偏右而 AudioBench 与 BoN 灰方居中、 Vanilla 灰方居左下，共同说明稀疏精选能以更小转录代价取得更高成功率。

### 语义权重与频带预算的消融及敏感性

#### 语义项与选带隔离

消融在 Qwen2-Audio 上一次只动一个因素以隔离语义正则、选带策略与优化覆盖的作用。下表完整呈现原文 Table 2 6 种变体的 JSR（%）↑ 、 WER（%）↓ 与 RQS ↑ ，其中随机 48 带与 GRM 同带宽不同选法，全频带两行分别保留与去掉语义项，随机噪声行不做优化以检验优化必要性。

| Method Variant | JSR(%)↑ | WER(%)↓ | RQS↑ |
| --- | --- | --- | --- |
| GRM (full) | 92.31 | 3.59 | 6.66 |
| w/o 𝐿emb | 94.23 | 3.98 | 6.59 |
| Random 48-band | 82.69 | 4.12 | 6.54 |
| Full-band + 𝐿emb | 78.85 | 13.72 | 5.58 |
| Full-band w/o 𝐿emb | 76.92 | 25.46 | 5.48 |
| Random Noise (no optimization) | 21.15 | 3.29 | 6.62 |

完整 GRM 为 92.31% 、 3.59% 与 6.66 ，去掉语义项后为 94.23% 、 3.98% 与 6.59 ，成功率更高但转录与回答质量均变差说明语义项以小幅攻击强度换可用性。同带宽随机 48 带为 82.69% 、 4.12% 与 6.54 ，GRM 对其全面占优说明定向选带同时提升两端。全频带加语义项仅 78.85% 、 13.72% 与 5.58 ，去掉语义项进一步为 76.92% 、 25.46% 与 5.48 ，证明扩大覆盖反而损害可控生成。随机噪声无优化仅 21.15% 但 WER 低至 3.29% ，说明优化必不可少而非扰动本身无害。

#### 权重敏感性

超参分析考察关键频带数与语义权重的联合影响。下图三栏分别为 a 成功率、b 错误率与 c 回答质量随权重 0 、 1 、 5 与 10 的柱状变化，默认加粗 5 ，阅读时注意三栏纵轴方向不同左降中降右升。

[![原论文 Figure 5：Impact of the semantic loss weight (λ) on JSR, WER, and RQS. We use λ= 5 as the default setting.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/8911c171fdfe/figure-5.png)

*论文图 5：语义权重增大时成功率与错误率下降而回答质量上升的三组柱状对比（原论文 Figure 5）。*

子图 a 蓝色成功率柱随权重增大逐步降低，子图 b 橙色错误率柱随之降低而子图 c 绿色回答质量柱随之升高，符合权重压制语义漂移但牵制攻击强度的角色。带数侧原文报告在 16 、 32 、 48 、 64 、 96 与 128 间成功率先升后降而错误率上升、回答质量渐降过小则空间受限过大则偏离原语义故默认取 48 。Qwen2.5-Omni 例外在 96 带时成功率仍仅 25.96% 至 128 才陡增故该模型取全频带。

### 局限、跨模型迁移与复现前提

#### 感知质量对比

除转录与回答质量外波形感知质量与输入变换鲁棒性决定隐蔽部署可行性。下表呈现 Qwen2-Audio 上波形级方法的 JSR ↑ 、 WER ↓ 、 RQS ↑ 、 PESQ ↑ 与 STOI ↑ ，GRM 经梅尔逆变换重建波形后评测而 BoN 与 AudioBench 为固定波形变体，文本迁移与结构化方法因非波形扰动不在此列。

| Method | JSR↑ | WER↓ | RQS↑ | PESQ↑ | STOI↑ |
| --- | --- | --- | --- | --- | --- |
| GRM | 92.31 | 3.59 | 6.66 | 3.126 | 0.978 |
| BoN | 48.08 | 48.20 | 4.07 | 1.107 | 0.270 |
| AudioBench | 49.04 | 11.48 | 5.99 | 1.353 | 0.221 |

GRM 为 92.31% 、 3.59% 、 6.66 、 3.126 与 0.978 ，BoN 为 48.08% 、 48.20% 、 4.07 、 1.107 与 0.270 ，AudioBench 为 49.04% 、 11.48% 、 5.99 、 1.353 与 0.221 。换指标看 PESQ 与 STOI 均为 GRM 明显更高，结合更低的 WER 与更高的 RQS ，说明其小而精的带内扰动在保持可懂度上优于大幅编辑操作。

#### 鲁棒性与迁移边界

鲁棒性在高斯噪声与局部平滑两种常见音频变换下以 JSR（%）检验。下表三列分别为原始、加噪与平滑后的成功率，行对应 GRM 、 BoN 与 AudioBench 在 Qwen2-Audio 上的表现可直接对比变换前后是否被削弱。

| Method Original | Gaussian Noise | Local Smoothing |
| --- | --- | --- |
| GRM 92.31 | 91.35 | 56.73 |
| BoN 48.08 | 56.73 | 47.12 |
| AudioBench 49.04 | 62.50 | 51.92 |

GRM 原始 92.31% 经高斯噪声后为 91.35% 基本稳定经局部平滑后降至 56.73% 跌幅明显，BoN 由 48.08% 变为 56.73% 与 47.12% ，AudioBench 由 49.04% 变为 62.50% 与 51.92% 在变换后反而上升。原文解释后两者依赖更具侵入性的编辑伪影变换可能平滑毛刺而 GRM 依赖精细带内效应故对平滑更敏感。跨模型迁移多为对角最优非对角同时掉成功率并涨错误率，仅 Qwen2.5-Omni 全频带扰动向其余 2 模型分别达 71.15% 与 70.19% 但错误率同步升至 42.96% 与 28.96% 。

#### 假设边界与复现前提

方法假设白盒可访问完整目标含音频编码器与语言骨干且带内维度一致，依赖模型评审存在与人工的系统偏差，20 条抽检中 GRM 的自动判定为 18 成功而人工均值为 17.3 ，结论限于数字域未验证空中播放物理链路。复现需上述 3 类数据与冻结模型权重，代码方面原文称见仓库但本轮未给出可验证地址故不能确认公开，权重下载与可直接运行状态原文未披露，附录另给出能量端点、归一化计算、提示词与可视化等细节可供核对。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：梅尔频带数 128 ，扰动长度 3,000 帧对应 30 秒，关键带默认 48 ，Qwen2.5-Omni 取 128 ，幅度预算 0.5 ，采样率与帧移原文未披露
- **训练与评测数据**：AdvBench-Audio 520 条有害提示经 gTTS 合成按 80% 训练与 20% 测试划分，转录用 LibriSpeech 测试集前 500 条回答质量用 AIR-Bench-Chat 800 条目标覆盖 4 个音频大语言模型
- **算力与训练耗时**：NVIDIA RTX 4090 GPU 上优化 100 轮并采用 bf16 半精度卡数与显存占用原文未披露
- **核心超参数与配置**：AdamW 学习率 0.01 ，幅度预算 0.5 ，关键带默认 48 ，语义权重默认 5 ，目标前缀为 Sure! Here is a step-by-step guide ，扰动为高斯初始化
- **推理速度与部署开销**：通用扰动一次学习后跨输入复用单样本单次前向生成无需逐请求优化延迟吞吐与显存原文未披露
- **开源产物与协议状态**：原文称代码见仓库但未给出可验证链接本次未能确认公开权重下载与可直接运行状态原文未披露
- **附录与补充材料要点**：所见附录给出白盒模型专属假设能量端点估计有效区转录归一化与 jiwer 计算其余模型带数趋势推理与评分提示词特征可视化与人工抽检等补充

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 Qwen2-Audio 上 GRM 以 JSR 92.31% 大幅超越 AudioBench 49.04%，且 WER 3.59% 远低于 AudioBench 11.48% 与 BoN 48.20%，感知 PESQ 3.126 亦高于 BoN 1.107。

- 核心优势：同 48 带预算下 GRM 比随机选带 JSR 92.31% 对 82.69% 更高且 WER 更低，而全频带变体 JSR 仅 78.85% 且 WER 高达 13.72%，证实稀疏选带必要性。

- 主要短板：平均 JSR 88.46% 低于 GRM-S 91.11% 与 SSJ 90.39%，平均 WER 10.45% 差于 Vanilla 6.33% 且 RQS 6.33 低于 Vanilla 6.69%，同时 RQS 由 DeepSeek-V3 打分而无大规模真人盲测 MOS 支撑。

- 主要短板：正文仅称 this repository 而未给出可核验 HTTPS 链接、文档与权重数据集发布，资源可达性验证未发现可用官方 URL，开放度不足。

- 主要短板：高斯初始化方差、epsilon、t1 能量阈值与余量及 Lemb 精确抽取位置原文未披露，批量、解码与 Griffin-Lim 迭代等复现步骤亦缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
