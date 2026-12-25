---
title: "LAST: Towards Unifying Voice Conversion and Speaker Anonymization Across Languages"
date: 2026-12-24
draft: false
tags: [语音转换, 说话人匿名化, 自监督学习, 跨语言, 扩散模型]
categories: [论文速递]
description: "LAST 把源说话人嵌入反射后的语音再恢复原句作为自监督目标，在英语训练、多语未见条件下同时压低源说话人泄漏并保持可懂度，但中文自然度、情绪保持和流式部署仍未解决。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37696"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "LAST：以源相异重构统一跨语言语音转换与说话人匿名"
paper_digest_original_title: "LAST: Towards Unifying Voice Conversion and Speaker Anonymization Across Languages"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37696v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37696v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37696v1.pdf"
paper_digest_version_manifest_sha256: "15ecd0e1fe6c0d01da499ebf15c4236ee292d9c138dc0e89a11e978002643cd9"
paper_digest_primary_task: "语音转换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-conversion","label":"语音转换"},{"facet":"task","id":"task.anonymization","label":"说话人匿名化"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "自监督学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "LAST 把源说话人嵌入反射后的语音再恢复原句作为自监督目标，在英语训练、多语未见条件下同时压低源说话人泄漏并保持可懂度，但中文自然度、情绪保持和流式部署仍未解决。"
paper_digest_reader_sections: [{"heading":"说话人身份修改的两种目标为何会互相牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从源相异重述恢复原句：两阶段闭环与统一推理","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分布保持变换、逐帧提示与 1 秒音频张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段目标、停止梯度与扩散前向路径和反向去噪","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨语言转换与 VPC 匿名评估：收益、口径与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练旋转角、混合重建、去噪步数与提示选择的可隔离证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用假设、未测部署条件与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yudong Li"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Junwen Qiu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yingda Shen"},{"affiliations":["Shenzhen Transsion Holdings Co., Ltd."],"name":"Ruixiang Hang"},{"affiliations":["Shenzhen Transsion Holdings Co., Ltd."],"name":"Ruihai Jing"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "73c664d59d4db1ae53c8c35ecaa7849f89a47e8d5b8dc7f4308a7ab6943a0616"
paper_digest_sidecars: {"citation.bib":{"sha256":"ca0ffe75bbb6a1f7e0015ae9eb07223ed1ab04ebf8886bf9e1e5ebd9c469825f","url":"/audio-research-portal/client/papers/2026-12-24/2612-37696/citation.bib"},"citation.json":{"sha256":"5217ebe848caff991de28f509f7177160ec27157f23a68fe9b734098782f6da3","url":"/audio-research-portal/client/papers/2026-12-24/2612-37696/citation.json"},"citation.ris":{"sha256":"5bb51a002fca6ea4d001bda8f444aa2c0897e248bc3de69177a3527ecae4fd40","url":"/audio-research-portal/client/papers/2026-12-24/2612-37696/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"233f5b8c7dbf6b401bd259aac90e2c3f0f12106ce907ab9f4ded5d8456d38cdc","url":"/audio-research-portal/client/papers/2026-12-24/2612-37696/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "13cfc651827259199e44fb6c51b42d839c91bedfb16fb274ffb5774fb6833142"
paper_digest_api_reader_plan_sha256: "374da35809bf15f301f95f91f79a65cf3b59f66a6e4867f11e75f786004a91b7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "df188d26649bb2b8bdba24418389bd024811daac9570c1d742aea3692c38a125"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7a551c77198359e7c3ae01b6550e68c26a1ee5566f8e5281642b94a92c850e4a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ed9b52c5235a3caf2be9e533bd8cd90a97141f5ec9932a97511dd777fffc869a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "82971165a28efb006d956e87ba50dda3c2fc5f22a41d3fad3f6df134c4d0474a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 LAST：以源相异重构统一跨语言语音转换与说话人匿名

> 英文题目：*[LAST: Towards Unifying Voice Conversion and Speaker Anonymization Across Languages](https://arxiv.org/abs/2612.37696v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)；[说话人匿名化](/audio-research-portal/papers/?concept=task.anonymization)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.2/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Yudong Li：The Chinese University of Hong Kong, Shenzhen
- Junwen Qiu：The Chinese University of Hong Kong, Shenzhen
- Yingda Shen：The Chinese University of Hong Kong, Shenzhen
- Ruixiang Hang：Shenzhen Transsion Holdings Co., Ltd.
- Ruihai Jing：Shenzhen Transsion Holdings Co., Ltd.
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen

## 📌 核心摘要

**问题与瓶颈：** 语音转换需要保留语言内容并把说话人身份改成目标身份；说话人匿名化则需要让输出无法与源说话人关联，同时保留可懂度和下游效用。两者都涉及说话人属性修改，但现有匿名化方法常由语音转换系统改造，目标说话人相似度高不等于源说话人线索已被充分去除。若为压制源身份而施加过强破坏，语言信息又可能受损，模型也容易过拟合训练语言。原文用词错率（Word Error Rate，WER，越低越好↓）展示这一风险：NAC 的英文 WER 为 9.44%、中文为 124.60%，多语系统 ML 从英文 8.33% 变为中文 42.19%。

**核心思路与方法架构：** LAST 把两项任务写成自监督说话人转换：先以分布保持变换构造与源说话人相异的条件，生成一段中间语音，再从这段中间语音恢复原始语音。说话人嵌入按高斯分布假设做标准化和正交变换，训练时取 \(\pi\) 反射以尽量远离源身份，并可简化为 \(e_a=2\mu_e-e\)；匿名化推理时改用更难由均值直接反推的 \(\pi/2\) 旋转。扩散实例的音色提示改为 WavLM-Large 第六层帧级表征，并逐帧做同样的反射。中间语音生成路径不向恢复损失求导，恢复路径则更新合成器；训练中还混入直接重构以减轻伪影累积。推理时同一组权重通过更换说话人条件支持语音转换（VC）或说话人匿名化（SA）。

**关键实验与核心代价：** 在 SEED-TTS-Eval 英文测试上，仅用英语训练的 LAST（HuBERT-Large）取得 2.50% WER，低于 Seed-VC 的 2.84%；目标说话人相似度（SS-R↑）为 0.669，高于 Vevo2-FM 的 0.644；人工说话人相似度（SMOS↑）为 4.20，高于 Vevo2-FM 的 4.18。中文为未见语言，LAST 的 WER 为 2.94%，高于 CosyVoice 3 的 2.10%，SS-R 为 0.776，高于 CosyVoice 3 的 0.756，SMOS 为 4.09，低于 CosyVoice 3 的 4.21。七种未见语言上，LAST 的平均 WER 为 4.97%，低于 CosyVoice 3 的 6.04%。在 VoicePrivacy Challenge 2024 测试划分上，采用 ContentVec 的 LAST 等错误率（Equal Error Rate，EER，越接近 50% 越好）为 47.69%，高于 EASY 的 45.10%，WER 为 2.11%，低于 EASY 的 2.69%。关键消融显示，混入直接重构使扩散模型中文 WER 从 9.52% 降至 4.55%；但引入 LAST 也有可懂度代价，在 SEED-TTS-Eval 的 ContentVec GAN 对照中，英文 WER 从 3.24% 升至 3.42%，中文从 4.25% 升至 5.66%。

**适用边界与深读导览：** 结论主要建立在英语训练、LibriSpeech 与 Common Voice 等朗读材料、VoicePrivacy Challenge 2024 半知情攻击者以及有限人工听测之上。作者把英语训练模型在中文中的轻度非母语口音列为主要听感痕迹，并把减口音、正式 VoicePrivacy Challenge 2026 协议和句内语码转换留作后续。每项结果只来自单次训练和评测，客观指标没有重复运行置信区间；原文报告模型在 8 张 32 GB 的 RTX 5090 GPU 上以 bf16 混合精度训练。项目主页虽被给出，但本次原文未说明代码、检查点或多语测试集是否发布。深读应重点核查训练反射角与推理旋转角的分工、直接重构对扩散伪影的作用，以及 HuBERT-Large 与 ContentVec 在可懂度和隐私之间的工作点差异。

## 🔗 开源与复现资源

- 第三方资源：<https://amphionteam.github.io/LAST> → <https://amphionteam.github.io/LAST/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说话人身份修改的两种目标为何会互相牵制

说话人身份修改要在改变“听起来是谁在说” 的同时，保留说了什么以及韵律等非身份信息。语音转换（VC）把源语音转换成指定目标的音色；说话人匿名（SA）则隐去源身份，使输出难以与源说话人建立稳定关联。两者目标不同，工程上却常共用一条生成链：内容编码器提取内容特征，说话人编码器提供身份条件，合成器再生成波形。

这种共用带来一个易被忽略的问题：与目标说话人相似只说明目标一侧接近，源说话人线索仍可能残留在转换语音里，并被自动说话人验证（ASV）系统利用，使高转换质量对应较弱匿名。匿名系统因而常加入更强的身份破坏操作，但这些操作也会删除对下游有用、且与身份特征纠缠在一起的语音信息。

跨语言时矛盾更尖锐。原文指出，面向英语设计的匿名系统到中文会近乎丢失语言内容；扩大语言覆盖可减轻这一失衡，彻底解决仍需额外机制。语音转换系统在同类迁移下损伤较小，却仍明显；用现成匿名系统伪造配对数据来训练转换，又会把身份修改绑定到训练语言的音位模式，在未见语言上严重过拟合。问题于是变成：如何施加强身份抑制压力，同时让学到的修改对训练语言保持独立？

### 从源相异重述恢复原句：两阶段闭环与统一推理

LAST 的核心取舍是在内容表示上保留连续信息，并依靠分布内的说话人变换构造训练压力。它保留内容编码器与说话人编码器，把合成模型先做普通重建预训练，再用自监督闭环训练：先把源说话人条件变成与源相异、但仍位于自然说话人嵌入分布内的版本，让合成器生成中间语音，再从中间语音重新提取内容，要求恢复原句。

这一设计把两个任务放进同一恢复目标：源相异变换提供压制源音色的压力，恢复目标则迫使中间语音保留足以重建原文的语言信息。下面先沿整体流程确认两阶段、冻结边界和推理分支。

![原论文 Figure 1：Overview of LAST. Stage 1 pretrains Mθ by reconstruction.](/audio-research-portal/images/papers/2612.37696/figure-1-d5d9f320f1e3e7e4.png)

*论文图 1：LAST 两阶段训练与统一推理总览：冻结编码器、可训练合成模型、训练反射与推理旋转（原论文 Figure 1）。*

总览中，第一阶段只更新合成模型，内容、说话人及扩散提示编码器冻结；第二阶段若随机变量 \(u>r\)，合成器先沿停止梯度的路径生成源相异语音，再由重新提取的内容和原说话人条件恢复原句；若 \(u≤r\)，则退回普通重建。推理时转向直接生成：转换读取参考说话人，匿名把源说话人条件与逐帧提示旋转 \(π/2\)，因此一个训练好的合成器即可承担两种输出。

### 分布保持变换、逐帧提示与 1 秒音频张量流

#### 分布保持的说话人变换

给定源语音，说话人编码器 \(E_s\) 输出一个全局向量 \(e\)；原文假设它服从多元高斯分布 \(e∼N(μ,Σ)\)，其中 \(μ\) 是均值向量，\(Σ\) 是协方差矩阵，\(L\) 是相应白化矩阵。变换先把 \(e-μ\) 白化成标准高斯，乘正交旋转 \(W_α\)，再映射回原空间：\(e_a=T_α(e)=L^{-1}W_αL(e-μ)+μ\)。正交性让白化后的分布保持，因此旋转大小 \(α\) 可在自然分布内控制与源的距离；输出仍作为说话人条件向量送入合成模型。

训练取 \(α=π\) 时，\(W_π=-I\)，且对任意协方差都有 \(L^{-1}(-I)L=-I\)，公式化为 \(e_a=2μ_e-e\)，其中 \(μ_e\) 由训练中的指数移动平均（EMA）估计，无需预先计算数据集统计量；这个结果把身份推到分布内离源最远的一侧。训练角取其他值时，原文经验性地取 \(Σ=I\)，并说明归一化层常把表示推向近似各向同性。

扩散模型还使用逐帧音色提示。原文采用 WavLM-Large 第六层输出 \(p_t\) 作为可变换提示，因为直接在白化空间改动梅尔频谱会破坏谱结构。每帧独立变换为 \(p_t^a=2μ_p-p_t\)（\(t=1,…,T\)），\(μ_p\) 是逐帧均值向量的 EMA 估计。输出帧数保持不变，继续与原说话人条件一起送入扩散合成器。

#### 1 秒音频的端到端张量流

用一个 1 秒的 16 kHz 音频片段贯穿：源波形有 16,000 个采样点。内容编码器只取最后一层，按所有内容编码器共有的 50 Hz 输出 50 帧、每帧维度记为 \(D_c\)，原文未给具体数值。说话人编码器在训练时接收固定 6 s 片段，输出一个全局向量 \(e\)，维度原文未披露；追踪这 1 秒片段时，说话人条件来自包含该片段的那段 6 s 语音，也就是以 6 s 窗提供条件。若为扩散范式，WavLM-Large 还产生帧级序列 \(p\)，帧数记为 \(T_p\)、维度记为 \(D_p\)，两项均未明确披露。

GAN 实例的合成器直接接收 \(50×D_c\) 的内容帧和广播到时间轴的说话人向量，输出 1 秒波形；生成器从 50 Hz 依次上采样 [8, 5, 4, 2]，总倍率 320，\(50×320=16,000\) 个采样点，中间直接生成波形。扩散实例把内容帧、重复后的说话人向量以及提示帧对齐为同序列输入，预测 50 帧、每帧 80 通道的梅尔频谱，再由预训练 HiFi-GAN 以同样 320 倍关系还原 16,000 个采样点；原文说明内容特征与输出频谱帧率一致、逐帧对齐，因此采用直接对齐方式。

第二阶段多出的中间分支保持相同形状：先把 \(e\) 变为 \(e_a\)，扩散时把 \(p_t\) 变为 \(p_t^a\)，合成得到 1 秒源相异语音 \(s_a\)；再用内容编码器提取 50 帧 \(c_a\)，与原说话人条件 \(e\)（以及扩散的原提示 \(p\)）一起送入合成器恢复 1 秒重建语音。这里的 \(s_a\) 在训练中作为中间产物并停止梯度，恢复输出才与真实语音计算损失。

#### 推理时同一模型分别完成转换与匿名

推理时，语音转换从源语音提取内容，从另一段参考语音提取参考说话人向量与扩散所需提示，直接合成；匿名则从待保护语音提取内容，并把其源说话人向量和逐帧提示经随机旋转矩阵的 \(T_{π/2}\) 变换后直接合成，省去中间语音与恢复二次采样。训练取 \(π\) 是为追求最强源音色抑制；推理匿名取 \(π/2\)，因为 \(π\) 反射只依赖均值、知道均值即可反演，而 \(π/2\) 的具体旋转由用户端随机种子决定，更难被攻击者还原。输出帧数由内容序列决定，1 秒输入对应约 50 帧和 1 秒波形。整个流程采用连续向量和提示表示，条件来自编码器输出。

### 两阶段目标、停止梯度与扩散前向路径和反向去噪

#### 训练目标与梯度流

第一阶段只做重建：冻结内容编码器、说话人编码器以及扩散提示编码器，更新合成模型，使 \(M_θ(c,e[,p])\) 逼近真实语音，方括号项只在扩散范式存在；GAN 判别器与扩散梅尔输出各由自己的损失监督。第二阶段每一步先均匀采样 \(u\)：当 \(u>r\) 时，执行源相异生成与恢复，计算 \(M_θ(c_a,e[,p])\) 对真实语音的损失；否则，即 \(u≤r\)，走普通重建。算法明确让自匿名生成停止梯度，梯度只沿恢复路径回传到合成模型；中间语音的重提取只产生条件，第一次生成按停止梯度处理。

这样分工的直觉是：若恢复能从被大幅改变说话人条件的中间语音猜回原句，合成器就必须学会把身份与语言内容分开；而恢复目标始终指向真实录音，合成器同时继续建模自然音频分布。混合普通重建用于打断模型自生成伪影的累积，默认 \(r=0.0035\)。原文指出，自匿名质量取决于合成器对说话人条件有多敏感，而恢复目标正是在强化这一点，所以两条操作可以共同改进。

#### 两类生成目标

GAN 实例扩展 HiFi-GAN 生成器，用内容帧作输入，把说话人嵌入经各残差块专用投影加入隐藏特征。生成器直接输出波形，目标包含梅尔频谱绝对误差、多尺度与多周期判别器的最小二乘对抗损失及特征匹配损失，权重 \(λ_{mel}=51\)、\(λ_{adv}=1\)、\(λ_{fm}=3\)；判别器按对应最小二乘目标训练。梅尔变换用 1,024 点快速傅里叶变换（FFT）、1,024 个样本的 Hann 窗、320 个样本帧移、80 个梅尔通道，覆盖 0–8000 Hz。

扩散实例用扩散 Transformer（DiT）预测梅尔频谱，采用条件流匹配训练：把目标频谱记为 \(x_1\)，从标准正态取噪声 \(x_0\)，训练时沿直线路径 \(x_t=(1-t)x_0+t x_1\) 插值，让网络预测速度场 \(x_1-x_0\)，损失为平均绝对误差；时间步按余弦日程采样，梯度最大范数裁剪为 1.0。这里是训练时间方向上的加噪插值路径；推理时从噪声解常微分方程，做 25 次欧拉步反向去噪，再由 HiFi-GAN 输出波形。

#### 参数冻结、生成成本与执行边界

无分类器引导（CFG）在训练自匿名中间语音时取 0.7、推理取 2.0，去噪步数分别为默认 4 与 25。原文披露的成本包括推理步数、声码器和训练端约 10%–15% 的单步自匿名开销；GAN 合成一步完成，扩散少于 5 步即可与 25 步训练日程表现相当。扩散训练损失在梅尔域，预训练 HiFi-GAN 在推理时还原波形；GAN 生成器与判别器按其对抗目标更新，而说话人、内容与提示编码器始终冻结。

### 跨语言转换与 VPC 匿名评估：收益、口径与代价

#### 评测协议与训练语种不对称

主结果中的 LAST 只用 Emilia 英语子集训练，中文和其余 7 种测试语言都属训练外；CosyVoice 3 在英语、中文及 7 种多语种上训练，Seed-VC 至少覆盖其中部分语言并通过内容编码器继承暴露，因此 LAST 的语言训练覆盖更弱。转换主基准为 SEED-TTS-Eval 的英语与中文测试集，另建德语、西班牙语、法语、意大利语、日语、韩语、俄语测试集；构造时剔除真值 WER 超过 12.5% 或 DNSMOS 总体质量 OVRL 低于 2.5 的候选，恰好等于阈值时保留。

可懂度用 WER：中文用 Paraformer，其他语言用 Whisper-large-v3；说话人相似度由 WavLM 说话人验证模型计算，SS-R 是对参考目标的相似度，SS-S 是对源说话人的相似度，SS-R 越高越好、SS-S 越低越好，并用 ERes2Net 复核多语结果。SMOS 与 NMOS 是人工 5 分量表，原文在 SEED-TTS-Eval 上让听者同时听转换语音和参考语音；它们属于主观听评分数。DNSMOS 在这里用于筛选训练数据和测试集录音质量，系统自然度由人工 NMOS 评估。

主观测试使用 20 组中英语音对，每组 10 名听者，报告 95% 置信区间；自动指标只给单次运行点估计。匿名按 VPC 2024 协议：使用 LibriSpeech 开发集、测试集和半知情攻击者重训的 ASV，EER 越接近 50% 越接近随机猜测、隐私越强；匿名后 WER 衡量实用性。EER 是说话人验证错误率，WER 是词错误率，二者分母不同，应分别解读。原文主文给出跨性别汇总 EER，附录另列女、男试次；汇总方式按原文口径理解。情绪保持的 UAR 则是情绪类别召回率的非加权平均。

#### 转换与跨语种表现

在英语 SEED-TTS-Eval 上，Seed-VC、CosyVoice 3、Vevo2-FM 与 LAST（HuBERT-Large）的 WER 分别为 2.84%、3.20%、9.10%、2.50%；SS-R 分别为 0.566、0.569、0.644、0.669。人工 SMOS 中 LAST 为 4.20 ± 0.14，点估计高于 CosyVoice 3 的 4.14±0.15 和 Seed-VC 的 4.10 ± 0.12；NMOS 最高的是 CosyVoice 3 的 4.22 ± 0.14，LAST 为 4.17 ± 0.13，差 0.05，落在原文所说的 0.05 以内。这里“最高” 只指点估计，置信区间存在重叠。

中文对 LAST 是未见语言：CosyVoice 3、Seed-VC、LAST、Vevo2-FM 的 WER 分别为 2.10%、2.39%、2.94%、7.12%，LAST 比最佳高 0.84 个百分点；LAST 的 SS-R 为 0.776，是表中最高。人工 SMOS、NMOS 的 LAST 为 4.09 ± 0.18、4.08 ± 0.15，较各自最佳 4.21 ± 0.16、4.26±0.12 低 0.12 和 0.18；作者结合较低 WER 将差距解释为轻微非母语口音，而非合成伪影，这是作者的解释。

七语种表上，LAST 平均 WER 为 4.97%，低于 Seed-VC 的 7.73% 和 CosyVoice 3 的 6.04%；它在 7 种语言中的 6 种取得最低 WER，法语一列由 CosyVoice 3 以 5.51% 领先于 LAST 的 5.64%。两种验证模型下 LAST 的平均 SS-R 为 0.731、ERes2Net 版本的 SS-R† 为 0.752，均为三者最高；Vevo2-FM 则平均 WER 68.85%，完整流程 65.44%，俄语 WER 超过 109%，显示离散内容瓶颈在弱势语言上可能同时损伤内容和相似度。

#### VPC 匿名主表与隐私边界

下面汇总 VPC 2024 半知情攻击者下的匿名结果。EER 越接近 50% 越好；表中系统 EER 都低于 50%，所以在该表内数值更高代表更强隐私，WER 越低代表匿名语音越易懂。

| System | EER (%) dev | EER (%) test | WER (%)↓ dev | WER (%)↓ test |
| --- | --- | --- | --- | --- |
| ECSA | 41.28 | 39.69 | 2.40 | 2.52 |
| EASY | 46.67 | 45.10 | 2.71 | 2.69 |
| LAST-GAN (HuBERT-Large) | 41.76 | 36.34 | 1.98 | 1.99 |
| LAST-GAN (ContentVec) | 47.80 | 47.69 | 2.09 | 2.11 |

逐组看，ContentVec 版 LAST 在开发集、测试集的 EER 为 47.80%、47.69%，高于 EASY 的 46.67%、45.10% 和 ECSA 的 41.28%、39.69%，WER 2.09%、2.11% 也低于两基线；HuBERT-Large 版以开发集、测试集 WER 1.98%、1.99% 成为表中最低，但开发集 EER 41.76% 略高于 ECSA 的 41.28%，测试集 EER 36.34% 则低于 ECSA 的 39.69%，体现不同的隐私与可懂度操作点。原文另称 HuBERT 版分划平均 EER 为 39.05%，ECSA 为 40.49%，并用同一训练方案下各内容编码器均比不含 LAST 时提高 EER，排除收益只来自编码器的解释。

把范围扩到 GAN、扩散与 6 种内容编码器，原文报告含 LAST 相比不含 LAST 将 EER 提高 3.6 至 17.6 个百分点，同时所有配置双语言 WER 保持低于 6%；但 ContentVec 是以更高 WER 换取更强隐私，Zero-VC 在部分配置把中文 WER 推高到 132.49%，显示配对匿名监督的跨语灾难。多语匿名上，HuBERT 版把 EER 从无 LAST 时提高 13.1 至 20.6 个百分点，达到 34.4%–35.8%，匿名后 WER 较原声最多高 2.2 个百分点；ContentVec 版 EER 为 44.6%–47.3%，更接近 50%，但 WER 等代价仍在。原文还报告跨模型与语言上 SS-S 与重训攻击者 EER 的皮尔逊相关为 −0.97，作为隐私收益的旁证。

### 训练旋转角、混合重建、去噪步数与提示选择的可隔离证据

除专门标注为中间音频的诊断外，本节指标都评价最终训练模型的转换输出；扩散消融采用第一阶段 30,000 步加第二阶段 20,000 步，短于主比较的两阶段各 1,000,000 步，因此绝对值应与主比较分开解读。消融仍只用英语训练，并在 SEED-TTS-Eval 的中英文上测。

#### 旋转角与中间声学

在最终转换输出上，训练角从无 LAST 的 SS-R 基线 0.423 开始，最小 \(π/4\) 就升到 0.496，随后单调增至 \(π\) 时的 0.562，而 WER 全程保持在 2.73% 基线上下 0.21 个百分点以内。用随机真实说话人嵌入替代反射的收益接近 \(π/2\) 并落后于 \(π\)；论文解释训练好的验证编码器把不同说话人推得近似正交，随机 2 人平均约 81°，所以这相当于约 \(π/2\) 的弱抑制。

最终转换指标说明结果；为确认训练循环里的压力来自何处，论文还在第二轮训练后的 GAN 中间自匿名音频上扫描旋转角。该诊断在 SEED-TTS-Eval 英语测试集上进行，与最终转换输出是两个评价对象。

![原论文 Figure 6：WER and SS-S of the intermediate selfanonymized audio produced by the GAN-based instantiation…](/audio-research-portal/images/papers/2612.37696/figure-3-6577d37a0be4e49e.png)

*论文图 3：GAN 实例第二阶段后的中间自匿名音频：旋转角增大使 SS-S 下降而 WER 稳定（原论文 Figure 6）。*

在这条 GAN 第二阶段后中间音频上，橙色 SS-S 曲线从 \(π/4\) 的 0.143 降到 \(π/2\) 的 0.061，再到 \(π\) 的 0.016，蓝色 WER 曲线始终落在 2.2%–2.4%；转向 \(π\) 时中间语音更像“非源说话人”，同时保持可懂度，恢复目标因此可以把这部分压力转成更强转换。

#### 混合重建与扩散去噪步数

混合普通重建这一步隔离的是自生成伪影累积。下面比较 GAN 和扩散模型在无（×）与有（✓）普通重建混合时的结果，评测仍为 SEED-TTS-Eval；× 与 ✓ 分别表示关闭和启用混合，GAN 与扩散模型各占相邻两行。

| Paradigm | Mixing | en WER (%)↓ | en SS-R↑ | zh WER (%)↓ | zh SS-R↑ |
| --- | --- | --- | --- | --- | --- |
|  | × | 2.85 | 0.499 | 3.76 | 0.514 |
| GAN | ✓ | 2.83 | 0.503 | 3.67 | 0.516 |
|  | × | 4.74 | 0.547 | 9.52 | 0.670 |
| Diffusion | ✓ | 3.48 | 0.538 | 4.55 | 0.669 |

逐行对照，GAN 加混合后两项 WER 从 2.85%、3.76% 微降到 2.83%、3.67%，SS-R 从 0.499、0.514 升到 0.503、0.516，基本不变；扩散模型加混合把中文 WER 从 9.52% 降到 4.55%，英文 WER 从 4.74% 降到 3.48%，但英文 SS-R 由 0.547 降到 0.538、中文由 0.670 微降到 0.669。可见扩散从自生成音频伪影中受损更大，尤以未见语言可懂度为主，GAN 对此稳健得多。

混合概率扫描显示 \(r\) 过小无益：\(r=0.001\) 时中文 WER 仍为 8.38%，接近不混合的 9.52%；默认 \(r=0.0035\) 把 WER 降到 4.55% 且 SS-R 几乎不动。继续增大 \(r\)，中文 WER 到 \(r=0.5\) 接近普通重建的 2.44%，但英文 SS-R 降到 0.454，隐私收益大部分被换掉，因此默认值是在可懂度与匿名间的折中。

自匿名去噪步数也只在训练中间生成上省算力，最终转换仍使用推理日程。扩散自匿名从 25 步减到 4 步时，最终输出 SS-R 为 0.551，保留 25 步 0.564 的 98%；1 步为 0.543，保留 96%；两者都远高于无 LAST 的 0.423，而最终 WER 只在 2.82%–2.90%，略高于 2.73% 基线。

为看训练开始时的中间音频如何随步数形成，论文用第一阶段扩散模型在无分类器引导（CFG）尺度 0.7 下生成中间音频，并在英语测试集上测 WER、SS-S 与基频皮尔逊相关系数（FPC）；这是中间产物而非最后预测模型。

![原论文 Figure 7：WER, SS-S, and FPC of the intermediate selfanonymized audio produced by the stage-1…](/audio-research-portal/images/papers/2612.37696/figure-4-59ea3b867cc79137.png)

*论文图 4：第一阶段扩散模型在 CFG=0.7 下的中间音频：少步去噪的 WER、SS-S 与 FPC（原论文 Figure 7）。*

在 CFG 为 0.7 的单面板曲线中，单步蓝色 WER 即 2.96%，随后缓慢下降；橙色 FPC 在约 4 步达 0.686，25 步为 0.692，已接近饱和；粉色 SS-S 只在 0.39–0.42 间小幅变动。论文据此采用 4 步自匿名，并指出这一中间音频的 SS-S 明显高于上一诊断，是因为这里用的是尚未经第二阶段强化条件响应的第一阶段模型，属于阶段差异。

把 CFG 提高到 2.0 会改变去噪步数的边际收益，说明推理常用的强条件引导在训练自匿名中需要更多步数。同一诊断设置下，单步 WER 为 28.6%，FPC 和 SS-S 都随步数上升，约 10 步才达到 CFG 为 0.7 时 4 步的水平。

![原论文 Figure 8：Same as Figure 7 but with CFG = 2.0.](/audio-research-portal/images/papers/2612.37696/figure-2-fc3e22c640a7aecf.png)

*论文图 2：CFG=2.0 的第一阶段扩散中间音频：约十步才达到 CFG=0.7 四步的误差与 FPC 水平（原论文 Figure 8）。*

论文给出 CFG 为 2.0 时 10 步 WER 为 2.73%、FPC 为 0.681，CFG 为 0.7 时 4 步为 2.65%、0.686；25 步时 SS-S 为 0.411，比 CFG 为 0.7 的 0.420 略低。更强引导只换来很小的收敛隐私改善，却让中间合成成本倍增，所以训练取 CFG 为 0.7、4 步；推理取 CFG 为 2.0、25 步，是为了更强遵循说话人条件。

#### 提示类型与训练预算分配

扩散提示的选择也隔离了身份条件来源。去掉提示会略降 WER，但英文 SS-R 从 WavLM 提示的 0.471 降到 0.301，中文从 0.572 降到 0.383；WavLM 提示相比梅尔频谱提示，在 WER 和 FPC 相近时把 SS-R 从 0.405、0.502 提高到 0.471、0.572，说明提示确实补足说话人嵌入未包含的身份信息，并且可学习表示才能承受同一反射变换。

固定总训练预算后，第二阶段占比决定恢复闭环在训练中的权重。占比为 0% 时，全部预算用于普通重建，不运行自匿名—恢复循环，此时最终转换 SS-R 为 0.524；占比提高后，模型更多地从源相异中间音频恢复原语音。下表列出 25%、50% 和 75% 三档的最终转换 SS-R，而 WER 在所有划分中只在 2.59% 到 2.92% 之间变化。

| 第二阶段预算占比 | 最终转换 SS-R↑ |
| --- | --- |
| 25% | 0.674 |
| 50% | 0.663 |
| 75% | 0.662 |

从表中可见，第二阶段只占 1/4 预算，SS-R 便从 0.524 升到 0.674；继续提高到一半或四分之三预算，数值基本不变。这说明收益靠适度分配即可实现，且对具体划分不敏感，训练时无需精调这一比例。

### 适用假设、未测部署条件与复现边界

#### 假设与未测条件

方法建立在说话人嵌入近似高斯且归一化后近各向同性的经验假设上；训练角为 \(π\) 时只依赖均值 EMA，公式可保持协方差形状，但其他角度直接设 \(Σ=I\)，原文未证明跨编码器、跨语种都满足该设定。训练外语言仍留下轻微非母语口音，未来计划用后训练降低；句内换码尚待测试，VPC 2026 官方评测在当时仍在更新，多语匿名只覆盖英语、德语、法语、西班牙语，并把 VPC 2026 数据与 VPC 2024 攻击者配对，因此属于该协议组合下的结果。

匿名保护还依赖半知情威胁模型：攻击者知道系统架构、权重与推理代码，但不知道用户端生成旋转矩阵的随机种子；若种子泄露、攻击者改用更强自适应攻击，或者部署中模型与统计量暴露，现有 EER 排序可能改变。原文只做整句匿名，尚未给出流式因果路径、前瞻窗、首次音频延迟（TTFA）、实时率（RTF）、吞吐或推理显存数据，因此尚不能据此推断实时可部署。情绪保持不是设计目标，匿名语音的情绪分类各类召回率非加权平均在若干配置下降，说明隐私收益伴随部分副语言属性损失。

#### 统计、复现与公开状态

可复现前提写得很细：主比较需要 8 块 32 GB RTX 5090、bf16、PyTorch 2.8.0、CUDA 12.9，GAN 和扩散采用不同步数与动态或静态分批，训练语音还须按 DNSMOS>3.4 筛选，等于 3.4 的样本不保留。原文每个报告结果来自单次训练与评测，自动指标缺少重复运行误差条；只有主观 SMOS、NMOS 给 95% 置信区间，而且主观集为 20 组语音对、每组 10 名听者，因此小数值差异应谨慎解释。

公开状态需分开看：论文给出第三方项目页 <https://amphionteam.github.io/LAST>，该页面当前可访问，但这只能证明论文提到该链接；原文尚未说明代码开源状态、权重下载、许可证与复现脚本覆盖。复现还需取得 Emilia 英语子集、SEED-TTS-Eval、Common Voice 多语测试集、LibriSpeech、多处预训练编码器及 VPC 相关划分，单卡和实时场景均未验证。

原文把后续方向定为后训练减口音、VPC 2026 和句内换码。现有证据最扎实的结论是：用源相异恢复闭环把匿名压力与语言可懂度约束放进同一训练目标，并在多种内容编码器、两种生成范式和多种未见语言上给出一致改善；这仍属于面向隐私、情绪保持与部署问题的阶段性证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz；内容特征与输出梅尔频谱帧率 50 Hz，帧移 320 个样本，即 20 ms，1 s 对应 50 帧。梅尔变换用 FFT 长度 1,024、Hann 窗 1,024 个样本、80 个梅尔通道、0–8000 Hz；GAN 上采样因子为 [8, 5, 4, 2]，总倍率 320。扩散推理 25 步，自匿名训练默认 4 步。原文未披露码率、流式前瞻延迟与 RTF。
- **训练与评测数据**：主实验只用 Emilia 的英语子集；语音按 DNSMOS&gt;3.4 筛选，等于 3.4 的语音不保留。转换在 SEED-TTS-Eval 英语和中文测试集、7 个 Common Voice 多语种测试语言上评测；匿名按 VPC 2024 的 LibriSpeech 开发集与测试集评测。附录另用全 Emilia 及 VPC 2026 Track 2 的英语、德语、法语、西班牙语数据。多语转换测试构造时剔除真值 WER&gt;12.5% 或 DNSMOS OVRL&lt;2.5 的句子，等于阈值者不因该条件剔除。
- **算力与训练耗时**：8× RTX 5090 GPU（每块 32 GB），bf16 混合精度，PyTorch 2.8.0、CUDA 12.9、Ubuntu 22.04。主比较的 GAN 日程为第一阶段 30,000 步、第二阶段 20,000 步；扩散为两阶段各 1,000,000 步；消融中两者均为两阶段各 30,000 步与 20,000 步。每个报告结果来自单次训练与评测，原文未给训练总时长。
- **核心超参数与配置**：GAN 为 4 层或块、隐藏维 512；扩散为 13 块、隐藏维 512、8 个注意力头。AdamW：GAN 的 β=(0.8, 0.99)、峰值与最小学习率 6×10⁻⁴、10⁻⁶；扩散的 β=(0.9, 0.99)、峰值与最小学习率 10⁻⁴、10⁻⁶；余弦日程、权重衰减 0.01。GAN 固定批大小 8、每句 4–6 s；扩散动态分批，每 GPU 总时长上限 240 s、单句 4–30 s；梯度最大范数 1.0。混合概率 r=0.0035，当 u&gt;r 执行自匿名与恢复，否则 u≤r 走普通重建。训练自匿名扩散为 4 步、CFG=0.7；推理为 25 步、CFG=2.0。
- **推理速度与部署开销**：GAN 合成一步；扩散推理做 25 次欧拉步，再由预训练 HiFi-GAN 声码器输出波形。训练时一次自匿名合成约占标准训练迭代的 10%–15%，扩散自匿名用 4 步可保留接近 25 步的收益。原文未披露参数量、单条 RTF、TTFA、端到端延迟或推理显存。
- **开源产物与协议状态**：论文给出项目页 <https://amphionteam.github.io/LAST>，该页面为第三方资源且当前可访问；不能据此认定作者已公开代码、权重或数据。原文未说明许可证、下载清单或说明文档覆盖范围。
- **附录与补充材料要点**：附录给出两套合成模型的结构与训练超参、测试集组成和过滤统计、FPC 与 DNSMOS 说明、主观测试及 VPC 2024 协议、全部内容编码器的补充结果、跨语言补充结果、VPC 女男试次 EER 与情绪 UAR，以及旋转角、去噪步数、混合概率、提示类型、训练预算和中间音频诊断的细节。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.37696v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：英语 SEED-TTS-Eval 的 WER 2.50%、SMOS 4.20 和 SS-R 0.669 优于所列基线，七语平均 WER 4.97% 也低于 CosyVoice 3；但中文 WER 2.94% 高于 2.10%，中文 SMOS/NMOS 亦落后，不能称全面领先。

- 核心优势：以源相异表征构造自监督循环恢复，将训练期反射 Tπ 与匿名化推理期旋转 Tπ/2 分离，并把扩散音色提示纳入逐帧分布保持变换，机制明确且可验证。

- 核心优势：匿名化在 ContentVec 工作点取得 test EER 47.69% 且 WER 2.11%，并在跨范式、跨编码器配置中相对普通重构提高 EER 3.6 至 17.6 个百分点。

- 主要短板：每项结果仅来自一次训练和评测，WER、说话人相似度与 EER 均无重复运行置信区间，无法判断初始化与随机种子方差。

- 主要短板：匿名化所用的 π/2 旋转在实现中令 Σ=I，未给各编码器真实协方差的近似误差分析；中文口音解释亦无独立口音评分或受控辨听验证。

- 主要短板：匿名化主要限于半知情攻击者且假定用户随机种子未泄露，多语 VC 测试又过滤了高 WER 和低 DNSMOS 话语，外推到泄露攻击、自发口语或强噪场景仍受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
