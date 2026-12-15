---
title: "ThinkOmni: A Reasoning-Driven Omni-Modal LLM Framework for Audio Forgery Detection and Localization"
date: 2026-12-15
draft: false
description: "以 FACoT 推理监督、FMIL 渐进融合与 FCML 联合损失实现跨集检测与定位增益，但存在检测定位权衡与推理保真边界。"
tags: ["数据集", "多模态学习", "语音", "伪造片段定位"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "显式取证推理如何改善部分伪造音频的检测与定位"
paper_digest_original_title: "ThinkOmni: A Reasoning-Driven Omni-Modal LLM Framework for Audio Forgery Detection and Localization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835017"
paper_digest_workbench_source_sha256: "eeec57a348497072ce0886ce7eda1e314ba610ce5aff8c759c94ebf9d2813580"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835017"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.26553v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "伪造片段定位"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以 FACoT 推理监督、FMIL 渐进融合与 FCML 联合损失实现跨集检测与定位增益，但存在检测定位权衡与推理保真边界。"
paper_digest_reader_sections: [{"heading":"短时局部篡改为何难跨集泛化，显式取证推理要补什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"ThinkOmni 三编码器与推理检测定位一体化框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SAFE 局部交叉注意力与全局判别器的语义声学融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"FACoT 十万样本构建与三阶段冻结及多任务损失","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨数据集检测与定位增益，FACoT 监督的定量证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"融合推理方式与效率代价的隔离检验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界失效模式与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China"],"name":"Yuxiong Xu"},{"affiliations":["Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China"],"name":"Kaiqing Lin"},{"affiliations":["Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China"],"name":"Bin Li"},{"affiliations":["Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China"],"name":"Haodong Li"},{"affiliations":["Afirstsoft Technology Group Co., Ltd., Shenzhen, China"],"name":"Sheng Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"c7b312ac3b8c86feae3c482804e1b061369bfe9cc18394d3677006169295b575","url":"/audio-research-portal/client/papers/2026-12-15/conference-65ae753b432619c2eb98b92f/citation.bib"},"citation.json":{"sha256":"a1bded001b05f2a878e5c124bfe797f1dbb726e9383e92b9ddadfb26dbf19edd","url":"/audio-research-portal/client/papers/2026-12-15/conference-65ae753b432619c2eb98b92f/citation.json"},"citation.ris":{"sha256":"9a2a821fe6ba7855cf4aa02a3e311460e69fea38b8e12bf42e432b561dac7a9c","url":"/audio-research-portal/client/papers/2026-12-15/conference-65ae753b432619c2eb98b92f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"deb642fcfdef6b90602c794ae2e17fb6b0b9e311c89fc3e415445851fc0cf6ab","url":"/audio-research-portal/client/papers/2026-12-15/conference-65ae753b432619c2eb98b92f/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835017"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835017"
paper_digest_conference_doi: "10.1145/3767308.3835017"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835017"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.26553v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1e48959a1010157f02f0008d917aadfb50dbc4fdc2a9deb7ab74e376ed9b58ea"
paper_digest_api_reader_plan_sha256: "138d65f3c654bae03b0bf3f79ad13cebe3be1ca7f1f67b761a7431e5eaa10f25"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9635d6f434c2ba1a6fc08697c734a4b8baf6ea7876bbd062350a512ea8a6a98f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d981ff48a68f7f949e86ee0e17ef65fd3ce9d20753b9dae70ae7c3b8169816ea"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "90fd2058d7c29f18eb0ca45de5a0b0e30427d957297e831c119844e86345cbf8"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "94e5a1593f3c83a87372391153dca27fb7385e3ccb76877a0de80af588c94386"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 显式取证推理如何改善部分伪造音频的检测与定位

> 英文题目：*ThinkOmni: A Reasoning-Driven Omni-Modal LLM Framework for Audio Forgery Detection and Localization*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835017`
> DOI：`10.1145/3767308.3835017`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835017) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.26553v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuxiong Xu：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Kaiqing Lin：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Bin Li：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Haodong Li：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Sheng Li：Afirstsoft Technology Group Co., Ltd., Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 输入为音频波形 `A`、线性语谱图 `S` 与取证指令 `I`，输出为三分类标签 `c ∈ {0,1,2}` 与时间戳序列 `z` 解析得到的多段篡改区间，部分伪造仅改动短时片段并保留大部分原始录音，痕迹局部且不易察觉。SSL 路线直接拟合声学编码器与边界头，易过拟合训练分布的合成器痕迹，ALLM 问答路线把预测藏在隐式表征相关中，未显式组织篡改线索与标签边界的对应关系，跨数据集泛化受限。

**核心思路与方法架构：** 与 Qwen2.5-Omni 基线相比，增量在于保留语义编码器、视觉编码器与 Thinker 推理主干，新增 XLSR 声学编码器与语义声学取证增强器 SAFE，并用 FACoT 结构化推理监督与渐进多模态训练约束预测。沿单条部分伪造样本看，16 kHz 波形与由 STFT 生成并缩放到 224 × 224 像素的语谱图连同指令进入三路编码，语义分支保留说话内容与上下文，声学分支聚合 24 层 XLSR 表征捕捉细粒度异常，视觉分支提供谱图交叉验证，三者经 Thinker 自回归生成 `&lt;think&gt;` 推理序列与 `&lt;answer&gt;` 检测定位字段，再由解析器 `g(·)` 把时间戳词元转为区间集合，冻结与更新边界按阶段切换以减少模态干扰。

**关键实验与核心代价：** 在 7 组域内平均上，ThinkOmni 检测达到 93.70% ACC 与 93.72% F1，高于同表 SSL 与 ALLM 基线。在 ADD 与 Speech-Forensics 跨数据集平均上，ThinkOmni 检测为 80.74% ACC 与 85.15% F1，原文报告相对最强 SSL 基线 W2V2-Conformer 的增量为 34.02% ACC 与 34.74% F1，相对最强 ALLM 基线 Qwen2-Audio 的增量为 4.57% ACC 与 7.39% F1。域内定位平均 mAP 上，ThinkOmni 为 88.05%，高于 BAM 的 79.94%，也高于 Qwen2.5-Omni-7B 的 83.69%。跨数据集定位平均 mAP 上，ThinkOmni 为 74.67%，原文报告相对 TDL 高 43.73%，相对 Qwen2-Audio 高 15.32%。推理质量上自动指标与 3 个 MLLM 裁决加 12 名取证研究者 1–5 分人工评价给出一致排序。代价上相对 Qwen2.5-Omni-7B 参数量从 8.93B 变为 9.34B，FLOPs 从 220.05T 变为 221.19T，峰值显存从 22.62 GiB 变为 23.37 GiB，时延从 2.82 s 变为 2.84 s。

**适用边界与深读导览：** 结论成立于所有基线在同一 100K FACoT 样本池训练、仅使用各自目标所需标签或边界、域内用来源集非重叠测试而跨域仅用 ADD 与 Speech-Forensics 的协议下，未覆盖未见语言切换与强噪声之外的部署条件。引入 CoT 后跨域检测下降而定位上升，推理与直接解码之间也存在检测定位权衡。建议深读时紧扣显式推理是否真正驱动边界、渐进对齐是否隔离了各模态贡献、加权与自适应损失如何平衡长推理与稀疏边界的联合优化。

## 🔗 开源与复现资源

- 代码相关资源：<https://beyond0814.github.io/ThinkOmni/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短时局部篡改为何难跨集泛化，显式取证推理要补什么

部分伪造只改动整段话语中的短时片段，保留大段原始录音，痕迹局部且轻微。跨集评测中，合成器、语言、信道与后期处理同时变化，低层声学痕迹极易失效。自监督学习方法直接预测真伪或边界，过度依赖训练分布的合成痕迹。问答式音频大语言模型虽能输出时间戳，却多由隐式表征驱动，缺少把操纵线索与判决联系起来的显式监督。

为看清两种旧范式与新框架的差异，可先看范式对比示意。上排并列两条旧通路，左侧为声学编码器加后端定位器，右侧为语义编码器加大语言模型。下排为 ThinkOmni 的三编码器汇入推理主体，箭头标出从波形频谱到编码再到显式推理与任务输出的走向，蓝色叹号与绿色对勾区分泛化强弱。

[![原论文 Figure 1：Comparison of AFDL paradigms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-1.png)

*论文图 1：旧范式直判与 ThinkOmni 显式推理对比，三编码器汇入推理主体（原论文 Figure 1）。*

上排左侧声学编码器经后端定位器直接输出 1100111 式帧标签，下方蓝色标注泛化不足。右侧语义编码器接卡通大语言模型图标后输出 0.2 s - 0.8 s，下方蓝色标注隐式推理。下排波形同时进入声学编码器与语义编码器，紫色频谱图进入视觉编码器，3 路汇入圆形 Omni 大语言模型。右侧先在 `<think>` 中分述说话人一致性、频谱伪影与韵律特征，再在 `<answer>` 中给出检测结果 2 与定位结果 0.2 s - 0.8 s，下方绿色标注强泛化与取证感知推理。

任务形式化为输入 \(X\) 由波形 \(A\)、频谱图 \(S\) 与指令 \(I\) 组成，输出 \(Y\) 由推理序列 \(r\)、类别 \(c\) 与时间戳序列 \(z\) 组成，\(c\) 取 0、1、2 分别表示全真、全假与部分伪造。模型自回归生成 \(Y\) 后，解析器 \(g\) 把 \(z\) 转为区间集合。跨集测试使用含噪声格式转换的 ADD 与多片段多系统的 SF，分布偏移显著，隐式特征难以维持边界精度。

### ThinkOmni 三编码器与推理检测定位一体化框架

ThinkOmni 以 Qwen2.5-Omni 为底座，保留语义编码器、视觉编码器与 Thinker 推理主体，新增声学编码器与语义声学取证增强模块。为减少异质模态互相干扰，训练采用取证感知模态增量学习，分三个阶段逐步引入语义、声学与谱图视觉证据。每阶段冻结已学编码器，只更新新通路与 Thinker 的低秩适配参数，使多模态取证特征在不破坏已学对齐的前提下泛化。

总体数据流与三阶段冻结更新安排集中在总览图中，上方为输入输出示例，红色标出关键取证短语与结果数字。下方为三个阶段的编码器组合与可训练标记，火焰表示微调，雪花表示冻结，可据此追踪语义声学汇合点与视觉通路的加入时机，理解张量走向。

[![原论文 Figure 3：Overview of ThinkOmni. We propose a progressive forensic-aware modality-incremental learning…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-2.png)

*论文图 2：输入输出示例与三阶段增量学习安排，火焰微调雪花冻结（原论文 Figure 3）。*

上方输入框并列波形 \(A\)、线性频谱图 \(S\) 与指令 \(I\)，指令示例为找出微小伪造片段。中间圆形图标代表 ThinkOmni 推理主体，右侧输出框先以红色标出说话人一致性、频谱伪影与韵律特征，时间均指向 0.2 s - 0.8 s，再给出检测结果 2 与定位结果 0.2 s - 0.8 s。下方三阶段从左至右为语义取证适配、声学取证增强与多模态取证精化，火焰与雪花标记明确了每阶段语义、声学、视觉与文本编码器的冻结边界。

以 1 s、16 kHz 采样的语音为例，波形含 16,000 个采样点，同时送入语义编码器与声学编码器。语义分支提取内容与说话人表征，声学分支经 24 层变换加权求和捕捉相位抖动等细粒度痕迹。同一区间经短时傅里叶变换取窗长 1,024 点、步长 256 点，转分贝并缩放到 224 × 224 像素后送入视觉编码器。3 路特征经增强模块融合后送入 Thinker，依次生成推理、检测与定位，未披露的中间帧率与投影维度原文未给出。

### SAFE 局部交叉注意力与全局判别器的语义声学融合

语义表征擅长内容与说话人层面的不一致，却易漏掉相位不连续与时域抖动。声学编码器补足细粒度伪造痕迹，但与语义异质，直接拼接难以调和。为此设计的语义声学取证增强模块包含伪造感知位置编码、局部交叉注意力、全局伪造判别器与门控融合，分别负责时序保持、细粒度交互、长程一致性与动态加权。

增强模块的内部走向可看结构示意，中部为语义令牌与声学令牌的掩码、位置编码与交叉注意力，右侧为全局分支的多层感知与融合门控，左侧为查询键值的缩放点积细节。结合文字可理解局部细节与全局上下文两条支路如何分工，再经门控合成为统一序列，支撑后续边界预测。

[![原论文 Figure 4：Architecture of SAFE. The cross-attention module captures local forensic cues, while the forgery…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-3.png)

*论文图 3：语义声学取证增强模块结构，局部注意力捕捉细节全局判别建模长程（原论文 Figure 4）。*

中部纵列上方为语义令牌与声学令牌，经掩码层与位置编码后进入局部交叉注意力与融合门控，再经层归一化与丢弃后输出。左侧小图示出查询、键、值经线性映射后做缩放点积与 Softmax 加权。右侧全局分支先对双模态做长度感知均值池化，再经线性层归一化激活丢弃线性序列映射后拼接融合。底部经池化、门控 Sigmoid 与逐元素相乘实现局部与全局的门控相加。

维度上，语义特征 \(D_{sem}\) 在 7B 配置为 3,584，在 3B 配置为 2,048，声学特征 \(D_{xlsr}\) 为 1,024，交叉注意力瓶颈 \(D_{k}\) 为 256。位置编码频率缩放因子 \(s\) 为 1.5，以增强对伪造时序模式的敏感性。门向量 \(G\) 经 Sigmoid 计算，输出为层归一化后的局部特征加门控全局特征，沿时间维广播后送入大语言模型推理主体，驱动边界精化。

### FACoT 十万样本构建与三阶段冻结及多任务损失

FACoT 从 8 个公开库聚合 100,000 个样本，包含 ASVspoof 2019 LA 的 11,360 个、HAD 的 12,973 个、PartialSpoof 的 10,807 个、LAV-DF 的 11,358 个、ArEnAV 的 11,358 个、LlamaPartialSpoof 的 13,749 个、SINE 的 17,037 个与 AV-Deepfake1M++ 的 11,358 个。其中全真 35,914 个、全假 24,333 个、部分伪造 39,753 个，覆盖多种合成机制与声学条件。

标注先分层抽取 6,200 个种子样本，交 Gemini-3-Pro 结合频谱图、真伪标签与边界生成 9 维推理，涵盖音色、频谱伪影、生成签名、边界、时序连贯、韵律、说话人一致性、语言自然度与环境一致性。经自校验与八项专家核查后，用该种子集微调 Qwen3-Omni 并扩展至剩余 93,800 个样本。CLAP 经类别感知微调后计算音频与每维文本的相似度，相似度 < 0.2 的维度删去，保留全部音频，等于 0.2 时的动作原文未明确。

为协调推理、检测与定位，再看损失配置的消融。下表在语义适配阶段比较标准交叉熵、加权交叉熵与再加定位损失，域内与跨集均报平均准确率、平均 F1 与平均精度，可隔离令牌加权与边界回归各自的贡献，避免把阶段差异误归于损失。

| Method | mACC | Intra-Dataset mF1 | mAP | mACC | Cross-Dataset mF1 | mAP |
| --- | --- | --- | --- | --- | --- | --- |
| Standard CE | 90.25 | 90.42 | 84.58 | 67.18 | 72.87 | 63.35 |
| L𝑤𝑐𝑒 | 91.84 | 91.95 | 85.57 | 69.11 | 74.44 | 68.45 |
| L𝑤𝑐𝑒+ L𝑙𝑜𝑐 | 93.52 | 93.63 | 87.79 | 69.79 | 75.64 | 70.82 |

标准交叉熵域内平均准确率为 90.25%，平均 F1 为 90.42%，平均精度为 84.58%，跨集平均精度为 63.35%。加权交叉熵域内升至 91.84%、91.95% 与 85.57%，跨集升至 69.11%、74.44% 与 68.45%，跨集平均精度提升 5.10 个百分点。再加定位损失后域内达 93.52%、93.63% 与 87.79%，跨集达 69.79%、75.64% 与 70.82%，域内与跨集平均精度分别再升 2.22 与 2.37 个百分点，完整组合在该阶段全面最优。

冻结边界上，第一阶段只训练低秩适配与语义投影，第二阶段冻结语义编码器并训练声学编码器、增强模块与 Thinker，第三阶段冻结语义声学与增强模块，只训练视觉编码器、视觉对齐器与 Thinker。每阶段批大小为 2，训练 1 个轮次，预热比例为 0.05，Thinker 学习率为 1 × 10^{-4}，非大语言模型模块为 1 × 10^{-5}，低秩适配秩为 8，缩放系数为 32，丢弃率为 0.05，可训练参数分别为 26.12M、83.02M 与 26.57M。推理用贪心解码，最大生成 2,048 个令牌。

### 跨数据集检测与定位增益，FACoT 监督的定量证据

评测沿用同一 100,000 样本的 FACoT 训练池，所有对照只用标签或边界，保持原始优化目标，结构化推理只给 ThinkOmni 及其变体。域内用来源库的非重叠测试段，PartialSpoof 复用 19LA 全假段以免重复，AV-Deepfake1M++ 用开发集。跨集只用 ADD 与 SF，二者训练时均未见。检测报准确率与 F1，定位报交并比阈值 0.5 至 0.95 步长 0.05 上的平均精度，推理另报文本重叠与模型评审。

#### 主增益精简汇总

先看跨集主增益的精简汇总，原文完整 Table 1 与 Table 2 数据量大，本精简表未列出分库细节，只保留 ThinkOmni 绝对数值与相对最强对照的绝对增益，单位均为 %，增益为百分点相减而非相对比例，可与后文消融表对照阅读。

| 项目 | 数值 |
| --- | --- |
| ThinkOmni 同集检测 ACC | 93.70% |
| ThinkOmni 同集检测 F1 | 93.72% |
| ThinkOmni 同集定位平均精度 | 88.05% |
| ThinkOmni 跨集定位平均精度 | 74.67% |
| 相对 W2V2-Conformer 跨集 ACC 增益 | 34.02% |
| 相对 W2V2-Conformer 跨集 F1 增益 | 34.74% |
| 相对 Qwen2-Audio 跨集 ACC 增益 | 4.57% |
| 相对 Qwen2-Audio 跨集 F1 增益 | 7.39% |
| 相对 TDL 跨集定位增益 | 43.73% |
| 相对 Qwen2-Audio 跨集定位增益 | 15.32% |

精简表显示 ThinkOmni 同集检测达 93.70% 的准确率与 93.72% 的 F1，同集定位达 88.05% 的平均精度，跨集定位达 74.67% 的平均精度。跨集检测相对声学最强对照 W2V2-Conformer 高 34.02 个百分点准确率与 34.74 个百分点 F1，相对问答式最强对照 Qwen2-Audio 高 4.57 个百分点与 7.39 个百分点。跨集定位相对 TDL 高 43.73 个百分点，相对 Qwen2-Audio 高 15.32 个百分点，说明显式推理在分布偏移下保持了边界精度。

#### FACoT 逐步引入的消融

再看 FACoT 构建三步的消融，下表在语义适配阶段比较基础数据、加思维链与加 CLAP 过滤，以 ThinkOmni 全配置为参照。域内与跨集均报平均准确率、平均 F1 与平均精度，可隔离推理监督与语义过滤各自的贡献。

| Method | mACC | Intra-Dataset mF1 | mAP | mACC | Cross-Dataset mF1 | mAP |
| --- | --- | --- | --- | --- | --- | --- |
| Base data | 81.59 | 81.21 | 83.69 | 68.61 | 75.23 | 55.91 |
| + CoT | 87.81 | 87.51 | 83.38 | 64.99 | 67.69 | 60.27 |
| + CLAP | 90.25 | 90.42 | 84.58 | 67.18 | 72.87 | 63.35 |
| ThinkOmni | 93.70 | 93.72 | 88.05 | 80.74 | 85.15 | 74.67 |

基础数据域内平均准确率为 81.59%，跨集平均精度为 55.91%。加入思维链后域内升至 87.81% 的准确率，跨集平均精度升至 60.27%，但跨集准确率降至 64.99%，出现检测定位权衡。加 CLAP 过滤后域内达 90.25% 与 90.42%，跨集平均精度达 63.35%。ThinkOmni 全配置域内达 93.70% 与 93.72% 及 88.05%，跨集达 80.74%、85.15% 与 74.67%，确认过滤弱接地维度对定位尤为关键，且未在任一单步取得全胜。

### 融合推理方式与效率代价的隔离检验

推理的使用方式与融合损失的取舍需进一步隔离，先看思维链消融曲线。左子图为直接推理，比较标准交叉熵、取证一致多任务损失与混合训练。右子图为思维链驱动推理，比较打乱推理、样本对齐推理与混合检查点，横轴为训练推理配置，纵轴为跨集分数，单位为 %。

[![原论文 Figure 5：Ablation of CoT reasoning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a87cede151cd/figure-4.png)

*论文图 4：直接推理与思维链驱动推理下跨集分数变化，两子图三曲线对比（原论文 Figure 5）。*

左子图直接推理中，蓝色圆圈平均准确率曲线从标准交叉熵的 68.61% 经多任务损失的 71.06% 升至混合的 72.35%，绿色方形平均 F1 从 75.23% 经 76.76% 升至 79.15%，红色三角平均精度从 55.91% 经 66.34% 升至 71.43%，三者均为该子图内混合条件最高。右子图思维链驱动推理中，打乱推理的平均准确率为 52.65%、平均 F1 为 58.59%、平均精度为 61.04%，均为该子图最低。样本对齐推理达 69.79%、75.64% 与 70.82%，混合达 67.21%、74.10% 与 71.85%，定位略升而检测略降，呈现检测定位权衡，打乱对照确认样本特异理据不可或缺。

#### 融合方式的对照

再看语义声学融合方式的对照，下表在相同语义加声学阶段与相同 XLSR-300M 编码器下比较直接拼接与增强模块。域内与跨集均报平均准确率、平均 F1 与平均精度，可隔离门控融合相对简单拼接的增量，避免把编码器差异误归于融合。

| Method | Intra-dataset mACC ↑ | Intra-dataset mF1 ↑ | Intra-dataset mAP ↑ | Cross-dataset mACC ↑ | Cross-dataset mF1 ↑ | Cross-dataset mAP ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Concatenation | 67.47 | 69.31 | 81.63 | 56.33 | 67.95 | 70.21 |
| SAFE | 93.88 (+26.41) | 93.96 (+24.65) | 87.79 (+6.16) | 74.55 (+18.22) | 80.34 (+12.39) | 72.26 (+2.05) |

直接拼接域内平均准确率为 67.47%，平均 F1 为 69.31%，平均精度为 81.63%，跨集平均准确率为 56.33%，平均 F1 为 67.95%，平均精度为 70.21%。增强模块域内达 93.88% 与 93.96% 及 87.79%，跨集达 74.55%、80.34% 与 72.26%，域内分别高 26.41、24.65 与 6.16 个百分点，跨集分别高 18.22、12.39 与 2.05 个百分点，说明简单拼接不足以调和异质表征，门控融合同时改善检测与边界。

#### 阶段推理效应的对照

最后看有无思维链在三阶段的累积效应，下表在跨集上比较 SFA、AFA 与 MFR 在使用与不使用思维链时的平均准确率、平均 F1 与平均精度，单位均为 %，可隔离推理监督随模态增多是否持续有效。

| Metric | SFA | With CoT AFA | MFR | SFA | Without CoT AFA | MFR |
| --- | --- | --- | --- | --- | --- | --- |
| mACC ↑ | 69.79 | 74.55 | 80.74 | 71.06 | 73.20 | 68.12 |
| mF1 ↑ | 75.64 | 80.34 | 85.15 | 76.76 | 80.09 | 74.64 |
| mAP ↑ | 70.82 | 72.26 | 74.67 | 66.34 | 66.77 | 63.57 |

使用思维链时 SFA 跨集平均准确率为 69.79%，平均 F1 为 75.64%，平均精度为 70.82%，不使用时为 71.06%、76.76% 与 66.34%，检测略降而定位升 4.48 个百分点。AFA 使用时达 74.55%、80.34% 与 72.26%，MFR 使用时达 80.74%、85.15% 与 74.67%，后者相对不使用思维链的 68.12%、74.64% 与 63.57% 分别高 12.62、10.51 与 11.10 个百分点。效率上 ThinkOmni 参数量为 9.34B，计算量为 221.19T，显存为 23.37 GiB，延迟为 2.84 s，相对 7B 对照仅增 0.75 GiB 与 0.02 s。

### 假设边界失效模式与复现前提

#### 假设与适用边界

结论依赖三点假设，一是 6,200 个样本的种子集经专家核查可代表九个维度的推理模式，二是对比语言音频预训练相似度能滤除弱接地维度，三是交并比加坐标误差能代表边界质量。种子集经分层抽样覆盖八个来源与三类标签，八项核查覆盖逻辑连贯、转录准确、定位证据、时间戳对齐、声学连续、说话人一致、生理合理与频率依据，其余 93,800 个样本由适配后的模型生成并经语义过滤，未经逐条专家确认。对比语言音频预训练只能度量音频文本相容性，不能证明因果保真，相似度低于 0.2 的维度被移除但对应音频样本予以保留，全部 100,000 个样本仍参与训练。

训练池由八个公开库汇聚而成，共计 35,914 个全真、24,333 个全假与 39,753 个部分伪造样本，覆盖多种合成方式、语言与声学条件。域内评测为七组而非八组，源自逻辑访问库的部分伪造库将其全假测试样本归入该组以避免重复，音视频大库因测试标签未公开而采用开发集。跨域评测仅用噪声与格式转换后的挑战集与多段多系统合成集，前者破坏训练分布声学特征，后者单句可含多个篡改段。

评测口径决定结论适用范围，检测沿用三类标签统计准确率与 F1 值，定位采用交并比阈值 0.5 至 0.95 间以 0.05 步长平均的平均精度，阈值越严边界对齐要求越高。域内平均精度最高为 88.05%，尚无方法突破 90%，说明精确边界预测本身仍具难度。跨域定位在多段多系统合成集上退化最明显，基线方法在严格阈值下接近零值，完整模型仍保持相对稳定，但结论只适用于已评测的两组跨域数据。

保留维度的分布解释监督偏向，高层语境不一致占 50.0%，低层声学异常占 38.8%，中层时间不连续占 11.2%。细分中韵律特征占 27.3%，语言自然度占 17.4%，音色纹理占 16.6%，生成痕迹占 12.7%，边界分析占 11.1%，频谱伪影占 9.5%，环境一致性占 4.7%，说话人一致性占 0.8%，时间连贯性占 0.1%。词云中停顿与音高及边界等词高频出现，说明推理文本偏向可描述的韵律与拼接线索，过于细微的相位特征难以被文本充分承载。

#### 失败模式与推理质量

失败案例显示三类偏差，全真样本因录音干净与咬字精准被误判为全假，理据把洁净环境当作金属振铃与机械精准。全假样本因表观微颤与吸气感被误判为全真，生理线索被赋予过高权重。部分伪造样本标注为 0.90 s 至 2.01 s，模型却输出 0.00 s 至 9.85 s 近全长区间，整句录制效应与局部篡改证据发生混淆，单例不能断定成因，但提示环境变化与高仿真合成仍难解耦。

推理质量上，打乱推理的 BLEU-4 为 0.1247，语义相似度为 0.6313，样本对齐推理三者分别达 0.3058 至 0.3085 与 0.8340 至 0.8357，词汇重叠有限而语义相近。600 个样本按三类各取 200 个，人工与三个大语言模型评审均按一分至五分打分，排序均为混合方案、完整模型、样本对齐推理与打乱推理，混合方案主观分最高而完整模型文本分相近，说明主观偏好与自动指标并不完全一致。

消融显示检测与定位存在权衡，引入推理监督后跨域平均精度由 55.91% 升至 60.27%，跨域平均准确率由 68.61% 降至 64.99%，跨域平均 F1 值由 75.23% 降至 67.69%。语义过滤后跨域平均精度升至 63.35%，说明滤除弱接地成分有助于时间证据组织。同阶段对照中推理使平均准确率下降 1.27%，平均 F1 值下降 1.12%，平均精度提升 4.48%，表明推理增强时间证据组织，但不必然提升语句级泛化。

损失与阶段分工进一步解释增益来源，加权交叉熵对推理、检测与定位令牌分别赋予 0.2、类别先验加权与 0.6 的权重，类别先验为 0.36、0.24 与 0.40，自适应定位损失对全真、全假与部分伪造样本分别约束为零、省略回归与交并比加坐标误差，总目标中定位项系数为 0.5。由标准交叉熵换为加权交叉熵后跨域平均精度提升 5.10%，再加入定位项后域内与跨域平均精度分别再升 2.22% 与 2.37%，最大优势体现在分布变化下的定位保持而非单纯域内精度。

#### 复现条件与后续方向

渐进训练解释多模态如何协作而不互相干扰，第一阶段先适配语义通路与推理主干，第二阶段冻结语义编码器并引入声学编码器与语义声学增强模块，第三阶段冻结语义、声学与增强模块并引入视觉编码器。每阶段训练一个轮次并由前一阶段初始化，推理主干低秩适配模块保持可训，学习率分别为 \(1 \times 10^{-4}\) 与 \(1 \times 10^{-5}\)，三阶段可训参数分别为 26.12M、83.02M 与 26.57M。声学分支聚合 24 层表示并经局部交叉注意与全局判别门控融合，避免直接拼接难以调和异构表示。

复现上，作者维护的展示页当前可用，已公开代码、模型、数据与推理示例，是否支持一键运行原文未明确。推理采用贪心解码，上限为 2,048 个令牌，检测标签 0、1 与 2 分别对应全真、全假与部分伪造，全真定位记为空，多段分隔与排序须与训练目标及解析器严格一致，否则边界得分不可比。计算代价上，完整模型参数量为 9.34B，峰值显存为 23.37 GiB，单次时延为 2.84 s，较 7B 基线仅小幅增加。

未来工作指向更高效推理、校准弃答、更广鲁棒性评测与专用音频取证奖励模型，以实现更忠实的细粒度推理。部署前仍需在目标信道与说话人条件下复测，尤其关注洁净录音误报、高仿真漏检与长区间高估三类风险，不把单例成功视为专家级可靠，也不把负结果误读为算术矛盾。所给材料未见附录时以正文证据为准，不补造未披露的超参数与表行。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，短时傅里叶变换窗长 1,024 点、步长 256 点，转分贝并缩放到 224 × 224 像素，波形与频谱图来自同一区间，时戳以波形时间为准。前瞻延迟原文未披露，声学加权层数为 24，瓶颈维度为 256，位置缩放因子为 1.5。
- **训练与评测数据**：100,000 个样本的 FACoT 训练池，含全真 35,914 个、全假 24,333 个、部分伪造 39,753 个，覆盖 8 个来源库。域内用非重叠测试段，AV-Deepfake1M++ 用开发集，跨集 ADD 与 SF 训练时均未见。
- **算力与训练耗时**：基于 PyTorch 与 ms-swift 实现，原文未披露具体 GPU 型号与数量。每阶段训练 1 个轮次，峰值显存按批大小 4 在相同硬件精度输入解码下测得。
- **核心超参数与配置**：批大小为 2，轮次为 1，预热比例为 0.05，Thinker 学习率为 1 × 10^{-4}，非大语言模型模块为 1 × 10^{-5}，低秩适配秩为 8，缩放系数为 32，丢弃率为 0.05。推理权重为 0.2，检测为 0.2 乘 0.36、0.24、0.40，定位为 0.6，总损失权重为 0.5，全真约束权重为 0.3，部分伪造回归权重为 0.5，CLAP 相似度 &lt; 0.2 删去该维度，等于 0.2 时的动作原文未明确。
- **推理速度与部署开销**：参数量为 9.34B，计算量为 221.19T，峰值显存为 23.37 GiB，延迟为 2.84 s，相对 Qwen2.5-Omni-7B 增加 0.41B 参数与 0.75 GiB 显存。贪心解码，最大生成 2,048 个令牌，语义阶段上下文为 4,096 个令牌。
- **开源产物与协议状态**：作者维护的展示页当前可用，已公开代码、模型、数据与推理示例，是否支持一键运行与权重直接下载的细节原文未明确。
- **附录与补充材料要点**：所见附录含声学加权、增强模块公式、数据划分、基线实现、预处理、训练推理配置、精度召回、阈值平均精度、权重消融、效率、阶段推理效应、成功与失败案例及提示模板。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：跨数据集检测平均 80.74% ACC 与 85.15% F1 显著高于最强 SSL 基线 46.72% ACC 与 50.41% F1，泛化增量可核对。

- 核心优势：跨数据集定位平均 74.67% mAP 大幅超越 SSL 最强 TDL 的 30.94% 与 ALLM 最强 Qwen2-Audio 的 59.35%，多段伪造优势明确。

- 核心优势：新增 XLSR 声学编码器与 SAFE 双分支门控融合及三阶段 FMIL 与 FCML 损失，公式与冻结边界完整自洽。

- 主要短板：引入 CoT 后跨域检测 mACC 从 68.61% 降至 64.99% 而跨域 mAP 从 55.91% 升至 60.27%，检测定位权衡依然存在。

- 主要短板：附录明确 CLAP 过滤仅为兼容性过滤不能证明因果忠实，案例线索成因未独立验证，显式推理驱动边界存疑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
