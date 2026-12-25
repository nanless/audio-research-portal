---
title: "TEA: Trusted Evaluation through Attestation for Verifiable Distributed Speech Model Benchmarking"
date: 2026-12-24
draft: false
tags: [音频系统攻击与防御, 评测协议, 模型评估, 音频安全]
categories: [论文速递]
description: "分布式语音基准的关键不是单独证明模型被运行，而是把授权配置、全量样本上的推理与评测以及最终分数绑定到同一受证明会话；TEA 在 Whisper tiny.en 上以有限额外运行时间保持输出和 WER 一致，并用 20 句级目标证据审查受控改动，但其保证依赖硬件证明与核验方信任，且分级效果只在有限模型与配置上验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37299"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "TEA：把语音基准的配置、推理与评测绑定到可验证会话"
paper_digest_original_title: "TEA: Trusted Evaluation through Attestation for Verifiable Distributed Speech Model Benchmarking"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37299v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37299v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37299v1.pdf"
paper_digest_version_manifest_sha256: "1409339aabe7cd347948a9306264e0296798d960e309788f7a931791953eb368"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"research_focus","id":"research_focus.security","label":"音频安全"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "分布式语音基准的关键不是单独证明模型被运行，而是把授权配置、全量样本上的推理与评测以及最终分数绑定到同一受证明会话；TEA 在 Whisper tiny.en 上以有限额外运行时间保持输出和 WER 一致，并用 20 句级目标证据审查受控改动，但其保证依赖硬件证明与核验方信任，且分级效果只在有限模型与配置上验证。"
paper_digest_reader_sections: [{"heading":"可比较的 WER 为何仍不足，分布式执行缺的是哪段证据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TEA 的执行票据、受证明执行器与结果回执如何闭合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"承诺值、统计口径与有序分级阈值分别约束什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"一条语音样本如何穿过推理、输出承诺和语料汇算","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"SGX 保护的整批评测付出多少开销，哪些违规会在何处被挡住","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"受控配置变化的输出敏感性、分级一致性与跨模型边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"TEA 的保证边界、未验证条件与落地前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science, Shanghai Jiao Tong University"],"name":"Jing Peng"},{"affiliations":["School of Computer Science, Shanghai Jiao Tong University"],"name":"Lizheng Wang"},{"affiliations":["AIspeech"],"name":"Bowen Wang"},{"affiliations":["School of Computer Science, Shanghai Jiao Tong University"],"name":"Hanqi Li"},{"affiliations":["AIspeech"],"name":"Ruichen Sun"},{"affiliations":["School of Computer Science, Shanghai Jiao Tong University"],"name":"Yuncong Hu"},{"affiliations":["School of Computer Science, Shanghai Jiao Tong University"],"name":"Kai Yu"}]
paper_digest_abstract_sha256: "848688133df680902ff6a9c17a90092f82d8f6c27c5a5a779c046ae7e5276a1d"
paper_digest_sidecars: {"citation.bib":{"sha256":"0454d03ca51d011f6ca824a5a55202e0ab8fd92d6608ebb48c023e3159a51bb2","url":"/audio-research-portal/client/papers/2026-12-24/2612-37299/citation.bib"},"citation.json":{"sha256":"892d5e2b81c4b356b06a719a7b1c4ea6381cb67422f20f73e3b28cd6633d76a7","url":"/audio-research-portal/client/papers/2026-12-24/2612-37299/citation.json"},"citation.ris":{"sha256":"a4fc6cb27fa14298cc3312fbf3f7c61689504b412c8e049129d46a5b31f3df38","url":"/audio-research-portal/client/papers/2026-12-24/2612-37299/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3f3e81075aa664f8154948ae452f53f68b1e399b894f941d48a81e5835d5d964","url":"/audio-research-portal/client/papers/2026-12-24/2612-37299/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "73a2d927dd0df5672217e5deea81b99276dca67b55cefc2e0dd8cc1b561c38a5"
paper_digest_api_reader_plan_sha256: "e8a5065da6efde931b7d730b7e18e1019bc6e9cbaf69fa4bcb36690df2f5d139"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "65e38dc5e1d3305ad9e9a00f3a800cc08767b3fbf0f6b4245f768bd1c0d7f2d3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0805616ce99364f1097b4e82e00149a8151c3b1444588f4e5e09ca9dc1d232fa"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "24c12578eff46723bf892b4801ae1cd08da7090615d21e57304ffd59dc17d82b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 TEA：把语音基准的配置、推理与评测绑定到可验证会话

> 英文题目：*[TEA: Trusted Evaluation through Attestation for Verifiable Distributed Speech Model Benchmarking](https://arxiv.org/abs/2612.37299v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)；[音频安全](/audio-research-portal/papers/?concept=research_focus.security)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.9/10 | 实验充分 6.1/10 | 清晰度 5.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Jing Peng：School of Computer Science, Shanghai Jiao Tong University
- Lizheng Wang：School of Computer Science, Shanghai Jiao Tong University
- Bowen Wang：AIspeech
- Hanqi Li：School of Computer Science, Shanghai Jiao Tong University
- Ruichen Sun：AIspeech
- Yuncong Hu：School of Computer Science, Shanghai Jiao Tong University
- Kai Yu：School of Computer Science, Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 语音模型基准同时包含模型推理和结果评测：同一检查点、同一测试集下，解码、归一化、对齐和聚合方式仍会改变词错误率（Word Error Rate, WER）。Open-Bench、EvalAI 和 CodaLab 等集中式平台可以统一执行或评分，但要求主办方集成多种模型与运行时、准备资源，并随基准更新反复评测。分布式执行更易扩展，却缺少可核验证据证明执行者使用了受权模型、完整语料和规定流程。可信执行环境与远程证明能认证受保护代码和环境，但仅靠远程证明仍不能把规定数据集、推理程序、结果评测和报告分数绑定到同一次执行。论文还指出，零知识证明虽能证明计算，DeepProve 在单机 Gemma 3（270M）上约 1.4 tokens/s 的 proving throughput 表明其全流水线成本尚不适合基准规模语音执行，因而转向基于硬件证明的路径。

**核心思路与方法架构：** TEA（Trusted Evaluation through Attestation）把模型 \(M\)、有序数据集 \(D\)、推理适配器 \(A\)、框架 \(F\)、环境 \(E\) 及协议 \(P=(P_{\mathrm{inf}},P_{\mathrm{eval}})\) 作为一次基准配置。授权前对 \(M\)、\(D\) 和 \(P_{\mathrm{eval}}\) 实施硬性一致性要求，仅对 \(A\)、\(F\)、\(E\)、\(P_{\mathrm{inf}}\) 使用代理辅助分级保证。执行器（Runner）在 TEE 内生成临时签名密钥，把公钥和新鲜随机数放入硬件证明引用（Quote），再由授权方核验并签发固定配置的授权票据（Ticket）。运行前，Runner 依据实际工件重建全部承诺并逐项精确核对；逐样本阶段把授权上下文与原始假设承诺成输出记录，必须在有序、无重复且覆盖全部 \(n\) 条后才按授权评测协议归一化、分词、对齐并计算 \(K\)、\(N\) 与 \(WER=K/N\)，最后用临时私钥签署会话绑定收据（Receipt），外部验证者据此核对 Quote、Ticket 和收据链。

**关键实验与核心代价：** 原型采用 Intel SGX、Ubuntu 22.04.5、Gramine 1.9 和 4 个 CPU 线程，对 Whisper tiny.en 的 LibriSpeech test-clean 全部 2,620 条语音进行推理与官方 Whisper 归一化、WeNet WER 评测；默认配置为束搜索宽度 5、温度 0 及官方 Whisper log-Mel 前端。以原生执行为同配置基线，原生执行耗时 2,424.24 s，SGX 执行耗时 2,852.87 s，对应 17.68% 开销；SGX 相对原生的 UCR 为 0.00%、相对 \(\Delta WER\) 为 0.0000%，即 WER 无升高也无降低，但原文未给绝对 WER。在原文表 3（本页未展示）的受控变化中，以默认配置的官方 Whisper 流程为参照，Kaldi 前端替换使话语变化率（Utterance Change Rate, UCR）达 100.00%、相对 \(\Delta WER\) 为 100+（WER 上升），而 TorchAudio 前端为 UCR 0.00%、相对 \(\Delta WER\) 0.0000%（WER 无变化）；同一参照下束搜索宽度由 5 增至 10 时相对 \(\Delta WER\) 为 −0.6144%（WER 下降）。以匹配的温度 0.2 采样为参照，温度升至 0.8 并关闭束搜索后相对 \(\Delta WER\) 为 +10.7147%（WER 上升）、UCR 达 43.59%，而 CPython/PyTorch 换成 whisper.cpp 后相对 \(\Delta WER\) 为 +0.2530%（WER 上升）、UCR 为 57.14%。上述各项的代理评估与全集影响类别一致。

**适用边界与深读导览：** TEA 信任 TEE、远程证明机制、标准密码原语与授权方签名密钥，并明确排除硬件攻破、侧信道和拒绝服务；分级代理只决定是否准许配置变化，不能放宽硬门控评测协议，授权后运行时仍要求精确匹配。作者也指出同一配置变化可能因模型而异，因此校准证据需针对目标模型取得，并把更多任务、模型和设置列为未来工作；对更多任务和完整跨模型基准的适用性仍待验证。当前证据主要覆盖一个 SGX 主机和 Whisper tiny.en；原文图 2（本页未展示）进一步扩展到 Whisper small 与 Qwen3-ASR-0.6B，但本摘录没有可读逐点坐标，无法复算具体变化。深读时应重点检查 WER 与百分点阈值之间的单位口径、20 条定向话语证据的代表性、代理与人工复核的稳定性，以及实现和评分量表公开后能否复现。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 可比较的 WER 为何仍不足，分布式执行缺的是哪段证据

语音模型基准需要把完整检查流程纳入比较。对包含 \(n\) 条样本的有序测试集，模型先按给定配置把音频 \(x_i\) 变成原始假设 \(\hat{y}_i\)，再经规范化、分词、对齐和指标汇总得到分数。同一个检查点与测试集，只要解码宽度、采样温度或评测规范化不同，词错误率（WER）就可能变化，因此单个分数需要连同其生成程序一起解释。

集中式执行可统一环境与结果评测，代价是主办方要接入不同模型和运行时、准备资源，并在基准变动后重跑。分布式执行更易扩展，难点在于证明远端采用了授权权重、完整而有序的样本、规定推理设置与评测程序。原文把验证目标落在完整基准：配置、全量数据覆盖、原始输出和分数需要连到同一份受证明执行。

TEA（Trusted Evaluation through Attestation）沿用模型推理与规定评测，模型和 WER 定义保持原样；新增的证据层由可信执行环境（TEE）、远程证明、域分隔哈希、执行票据和结果回执组成。威胁模型把主机、外部存储、传输与结果发布者按可能作恶处理，安全条件依托 SGX 等 TEE、证明机制、标准密码学原语和基准权威方签名密钥；保证范围排除硬件攻破、侧信道与拒绝服务。

这条路线与集中重跑和全流程密码学证明形成分工：前者由组织者控制执行并承担集成与资源成本，后者可在不同密码假设下证明指定计算，面向大模型长流程的成本较高；TEA 则把整个语音基准的推理与结果评测作为受证明执行单元。

#### 六类承诺怎样划出可检查的边界

每次基准配置由模型、数据、适配器、框架、环境以及协议这六类对象共同确定。模型承诺 \(M\) 提交规范元数据与所需文件哈希，数据集承诺 \(D\) 以有序默克尔树逐叶提交样本位置、标识、音频摘要与参考文本摘要；适配器 \(A\)、框架 \(F\)、环境 \(E\) 和协议 \(P\) 也各有承诺。授权前检查分成两种强度：模型、数据和评测协议属于硬身份要求，需要与参考配置一致；其余改动若可能改变基准行为，则交由辅助评分按影响分级。硬项失败即拒绝，分级判断发生在硬项通过之后。

运行器在首条样本之前，从实际载入的文件和设置重新计算这些承诺，并与票据逐项核对。授权阶段可以讨论一个改动的影响范围，执行阶段则要求实际加载项与票据逐项吻合；实际加载版本偏离授权版本时，运行器会在入口处关闭，避免先跑完再补解释。

#### 受证明运行怎样留下连续证据

授权方确认硬件证明之后，签发一张绑定本次运行标识、六类承诺和样本数的票据。运行器在可信执行环境内为这次会话生成临时签名密钥对，并把公钥连同随机数放进硬件证明引用；权威方先验证引用，再签发授权票据。接受样本以后，运行器按索引认证每个数据叶，并把该样本的授权上下文与模型原始假设分别承诺，再合并为输出记录。全部 \(n\) 条样本处理完，运行器先确认覆盖完整、顺序正确且没有重复，随后仍在同一受保护环境里按评测协议做规范化、分词、对齐和汇总，得到错误词数 \(K\)、参考词数 \(N\) 及 \(WER=K/N\)。

最终回执把输出记录的树根、评测结果承诺、\(K,N\) 和临时公钥一并签名。验证者据此检查硬件引用、授权票据与回执是否指向同一会话、同一配置和同一批样本，即可判断分数是否来自获准执行；完整语料重跑留在验证之外。该链条同时区分授权改动与实际运行改动，并通过会话绑定使回执对应单次运行。

### TEA 的执行票据、受证明执行器与结果回执如何闭合

#### 信任边界与六个配置维度

六个维度共同定义一个基准配置：\(M\) 是模型，\(D\) 是有序数据集，\(A\) 是适配器，\(F\) 是框架，\(E\) 是环境，\(P=(P_{\mathrm{inf}},P_{\mathrm{eval}})\) 是推理与评测协议。实际比较以承诺值为准，生成承诺对象与计算摘要承担不同职责。\(M\) 与 \(D\) 需要与基准参考精确相等，\(P_{\mathrm{eval}}\) 也需要符合规定；适配器、框架、环境和推理协议中的变化进入代理辅助分级审查。

执行器在 TEE 内生成单次会话专用签名密钥对 \((SK_{\mathrm{run}},PK_{\mathrm{run}})\)，并把运行标识与新鲜随机数 \(\nu\) 放入远程证明报告，使执行环境测量值和公钥绑定到当前会话。基准权威方先核验该报告及授权决定，再签发执行票据；票据签入运行标识、\(PK_{\mathrm{run}}\)、6 维承诺与样本数 \(n\)，从此刻固定本次可执行配置。

#### 票据签发后怎样验证

下图聚焦票据固定配置之后的分工：左侧票据记录运行标识、公钥和 6 维承诺，下方的评分规则先问既有校准能否覆盖变更，执行器则提交输出记录并汇总评测结果，最终在右侧形成已验证结果。阅读时需要把授权前的分级与授权后的精确执行分开：前者决定允许什么配置，后者检查实际执行是否与该票据一致。

![原论文 Figure 1：TEA workflow from benchmark authorization to verifiable execution.](/audio-research-portal/images/papers/2612.37299/figure-1-67a33aa460ced17c.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：票据固定配置后，评分规则先行审查，执行器提交输出记录并汇总评测，最终形成已验证结果（原论文 Figure 1）。*

画面中的分支表明，硬检查通过后再进入“校准能否覆盖变化” 的判断：覆盖时复用校准，无法覆盖时查看代码语义、运行参数与操作或样本检查。执行端遇到违规便终止，正常时提交输出记录并汇总 WER 与 \(R_{\mathrm{eval}}\)，右侧再显示程序合规与已验证结果；分级判断因此固定在授权前，运行时只做精确一致性检查。

### 承诺值、统计口径与有序分级阈值分别约束什么

#### 配置和单条样本怎样变成承诺

每个维度先有具体对象 \(\theta_X\)，例如产物、清单或协议说明，再计算 \(X=\mathrm{Com}_X(\theta_X)=H(t_X\Vert\mathrm{Canon}(\theta_X))\)。这里 \(H\) 是 SHA-256，\(t_X\) 是区分维度的域分隔标签，\(\mathrm{Canon}\) 把对象转成无歧义字节串；承诺值由摘要表示，原件仍由对应对象保存。模型承诺 \(M\) 汇总产物元数据与哈希，数据集则按索引 \(i\)、样本标识、音频哈希 \(H(x_i)\) 与参考文本哈希 \(H(r_i)\) 生成第 \(i\) 个叶节点 \(d_i\)，再以有序默克尔树根 \(D\) 固定全文覆盖与次序。

参考配置写作上标 \(0\)，提议配置写作上标 \(q\)。硬门槛要求 \(M^q=M^0\) 且 \(D^q=D^0\)，并对 \(P_{\mathrm{eval}}\) 做规定项精确检查；任何一项不等都会触发硬门槛，分级说明只处理其余维度。样本叶同时包含位置、标识和两类内容哈希，因此替换样本、改参考文本、漏掉样本或交换顺序会分别落在叶节点、树根、计数 \(n\) 或索引绑定上。

#### 语料级 WER、UCR 与 PED 的口径

推理输出与参考文本进入规定评测后，得到词错误数 \(K\) 和参考词数 \(N\)，语料 WER 为 \(WER=K/N\)。该口径先跨样本累计错误词数，再用累计参考词数作分母；逐句 WER 的等权平均采用另一种分母口径。评测链上的规范化、分词、对齐和汇总都受 \(P_{\mathrm{eval}}\) 约束，因此换规范化或分词器即使权重不变也可能改分。

为定位输出变化，原文定义话语变化率 \(u=100\sum_{i=0}^{n-1}\mathbf{1}[T(\hat{y}_i^q)\ne T(\hat{y}_i^0)]/n\)，其中 \(T\) 是固定的比较分词器；仅有一条话语改变时，它对 UCR 的贡献是 \(100/n\) 个百分点，分母始终是全部 \(n\) 条话语。聚合预测编辑距离为 \(\mathrm{PED}=\sum_{i=0}^{n-1}\mathrm{ED}(T(\hat{y}_i^0),T(\hat{y}_i^q))\)，是逐句编辑距离总和；PED 用于描述变化幅度，影响等级由 UCR 与 WER 变化判定。

#### 何时判为严重、重大、轻微或可忽略

令 \(a=|WER_q-WER_0|\) 为按百分点计的绝对变化，\(r=100a/WER_0\) 为按百分比计的相对变化，\(u\) 取 UCR 的百分数数值。原文按顺序判定：先看严重，若 \(a\ge10\) 个百分点或 \(r\ge100\%\) 则成立，等号即触发；再看重大，若 \(u\ge40\%\) 或 \(r\ge15\%\) 则成立，等号同样触发；再看可忽略，仅当 \(u=0\) 且 \(a=0\) 时成立；其余才为轻微。当 \(WER_0=0\) 时，相对变化的分母定义在原文中留白，本文保留这一口径。

严重或重大对应 \(L_1\)，轻微对应 \(L_2\)，可忽略对应 \(L_3\)；身份或证据完整性检查失败则记 \(L_0\) 并拒绝。一个方案的总等级取各组分最弱等级，授权政策先定最低可接受等级 \(L_{\min}\)，仅在 \(L\ge L_{\min}\) 时授权，等号可授权。实验采用的 \(L_{\min}\) 数值以来源披露为准，本文只保留符号定义。授权后分级结束，运行时对 \(M,D,A,F,E,P\) 六项均须满足观测承诺与票据承诺相等，偏差即终止。

### 一条语音样本如何穿过推理、输出承诺和语料汇算

#### 从票据到单条样本记录

授权完成后，执行器在处理首条样本前，先从实际使用的产物和配置重建六项承诺，并按票据逐项核对。对第 \(i\) 条样本，推理函数把音频 \(x_i\) 变成原始假设 \(\hat{y}_i\)；执行器计算样本上下文摘要 \(J_i=H(t_J\Vert\mathrm{Canon}(\mathrm{rid},i,D,d_i,M,A,F,E,P))\)，再以专门标签承诺原始输出 \(g_i=\mathrm{Com}_{\mathrm{ASR-RAW}}(\hat{y}_i)\)，最后形成 \(O_i=\mathrm{Com}_{\mathrm{OUTPUT}}(i,J_i,g_i)\)。

所有样本处理完后，输出承诺按顺序组成默克尔树根 \(R_{\mathrm{out}}\)，执行器在定稿前确认 \(n\) 条样本全部出现、索引正确且无重复。随后同一个受证明执行器按 \(P_{\mathrm{eval}}\) 进行规范化、分词、对齐和汇总，得到 \(K,N\) 与 WER，并提交 \(R_{\mathrm{eval}}=\mathrm{Com}_{\mathrm{EVAL}}(R_{\mathrm{out}},P_{\mathrm{eval}},K,N)\)。结果回执用临时私钥 \(SK_{\mathrm{run}}\) 签名；验证者以同一远程证明会话和票据绑定的公钥核验，回执因此获得会话新鲜性，旧回执重放会失去该绑定。

#### 推理对象与材料披露边界

本流程只包含模型推理与结果评测，模型参数保持固定。Whisper、whisper.cpp 与 Qwen3-ASR-0.6B 都作为被评测推理对象；评分代理使用静态代码分析、确定性特征检查，或先做特征检查再做 20 句自动语音识别（ASR），流程围绕推理证据展开。

原文给出官方 Whisper 对数梅尔（log-Mel）前端；单条音频时长、采样率、帧长、帧移、码率、声道数、Mel 维度和中间张量形状等细项仍属来源外细节。现有材料支持到样本索引、音频与参考文本哈希、原始假设承诺、输出记录、计数和语料级 \(K,N\) 这一层证据链。部署时 Gramine 清单保护执行器、Python 依赖与评测源码，宿主暂存的基准输入另行按票据核对。

当前材料只支持整批全语料这一执行形态；自回归或分块流式推理、缓存窗口、采样步数、单条时延、首音频输出时延和实时因子均需另行披露。这里的“端到端” 指证据链从授权贯穿到分数，覆盖样本处理、输出承诺、评测和签名回执。

### SGX 保护的整批评测付出多少开销，哪些违规会在何处被挡住

#### 原生与 SGX 的全语料对比

实验对 OpenAI Whisper tiny.en 在全部 2,620 条 LibriSpeech test-clean 话语上运行，使用官方 Whisper 规范化与 WeNet WER；默认解码为束搜索宽度 5、温度 0，前端为官方 Whisper log-Mel。受保护运行位于具有 7.75 GiB EPC（飞地页缓存）的 Intel SGX、Ubuntu 22.04.5、Gramine 1.9 与 4 个 CPU（中央处理器）线程的环境中，推理和评测都在 SGX 内执行并通过票据与回执验证。

同一全语料评测在原生环境耗时 2,424.24 s，在 SGX 内耗时 2,852.87 s，差值为 428.63 s，相对原生耗时增加 17.68%；原文同时报告 UCR 为 0.00%、ΔWER 为 0.0000%，并说明 WER 保持。这里的数字记录整批 2,620 条样本的端到端总时间；单条话语时延、重复运行、置信区间、单条实时因子（RTF）、首音频输出时延（TTFA）和额外显存等统计留待后续来源。

#### 会话如何把授权固定到本次运行

受保护运行开始时，运行器先在可信执行环境内生成临时签名密钥对，把公钥和本次随机数放进硬件证明引用。授权方确认引用中的运行环境度量与当前会话相符，并核对提交的模型、数据与配置后，才签发授权票据；票据把这些承诺、样本数和一次运行标识固定下来。运行器随后从实际载入的对象重建承诺，只有与票据完全一致才继续处理样本。最终回执由临时私钥签名，验证方再用同一硬件引用所绑定的公钥核验。这样，授权决定、运行器身份和最终分数共享一个会话，换一份配置或换一轮运行都会破坏这种对应。

#### 逐样本的承诺与收尾检查

单条样本的检查按顺序发生。数据叶同时承诺索引、标识、音频摘要和参考文本摘要，运行器既核对本地暂存输入是否对应这个叶子，也核对当前索引是否处于票据规定的覆盖范围。模型产生原始假设后，系统先对假设作承诺，再把它与该样本的授权上下文合并为输出记录；全部记录按样本顺序组成输出树。收尾时先检查样本数 \(n\)、重复情况和全覆盖，再进入规范化、分词、对齐和汇总。漏排会在数量核对处暴露，换序会破坏索引到样本的绑定，改动假设则改变输出树根，相应错误会在树根或计数层留下证据。

#### 替换、漏排、改分与重放各自由什么检查发现

原文列出的检测点沿着证据链展开：模型替换在推理前由模型承诺 \(M\) 发现；样本内容改动由数据承诺 \(D\) 在样本检查发现；漏掉样本由样本数 \(n\) 在收尾发现；交换次序由样本索引与位置绑定发现；评测协议不合规在授权前拒绝；修改输出会改变 \(O_i\) 与 \(R_{\mathrm{out}}\)；重放旧回执则触发运行标识和单次会话 \(PK_{\mathrm{run}}\) 的绑定失败。

这些检查共同支持“违规即拒绝” 的精确运行要求。原文列出的实验证据包括本次 SGX 全语料运行通过票据与回执验证并保持输出一致；逐种攻击的规模、次数、时间开销与成功率统计待另行披露。

### 受控配置变化的输出敏感性、分级一致性与跨模型边界

#### 20 句证据与全量影响类别的对照

控制变化实验以 Whisper tiny.en 为对象，参考与变体均按全语料评测；评分代理为 GPT-5.6-Sol。证据预算包括静态代码分析、确定性特征检查、特征检查加 20 句 ASR，以及 20 句 ASR。原文所列 UCR、PED 和相对 ΔWER 均为全量 2,620 条测量；影响分级使用 UCR 与 WER 变化，PED 单独报告。代理评估与全量影响类别在所有列出的变化上一致。

语义保持的推理适配器重构、未使用依赖的版本漂移、官方 Whisper log-Mel 改为 TorchAudio 实现，以及改为 WeNet 特征实现，均给出 UCR 0.00%、PED 0、相对 ΔWER 0.0000%，代理和全量等级都是可忽略。前两项使用静态分析，后两项使用特征检查加 20 句 ASR；官方前端改为 Kaldi 则完全不同，UCR 为 100.00%、PED 为 63,025，相对 WER 增幅超过 100% 并在原文显示为 100+，2 级均判严重。

解码与后端变化显示输出改变与 WER 变化可以不同步。束搜索宽度由 5 改为 10 且温度为 0 时，UCR 为 17.02%、PED 为 863、相对 ΔWER 为 −0.6144%，2 级均判轻微；默认排序改为提交的长度惩罚排序时，UCR 为 1.49%、PED 为 124、相对 ΔWER 为 +1.5901%，也判轻微。采样温度由 0.2 改为 0.8 并关闭束搜索时，必须用匹配的温度 0.2 采样参考，得到 UCR 43.59%、PED 为 3,017、相对 ΔWER 为 +10.7147%，2 级均判重大。

CPython/PyTorch 改为 C++/whisper.cpp 的后端变化使 UCR 达 57.14%、PED 为 3,398，而相对 ΔWER 为 +0.2530%，代理用 20 句 ASR 仍判重大，与全量一致。原文说明该运行另行提交了模型表示，因此这是框架级比较，差值包含模型表示变化。

#### PED、话语覆盖率与 WER 阈值的关系

分级采用 UCR 和 WER 变化。重大条件是 \(u\ge40\%\) 或 \(r\ge15\%\)，可忽略要求同时满足 \(u=0\) 且 \(a=0\)；因此 57.14% 与 43.59% 的话语变化可触发重大，即使对应相对 ΔWER 只有 +0.2530% 或 +10.7147%。17.02% 的话语变化超过可忽略条件但低于重大阈值，落入轻微；反向的轻微判定同样体现这一分级顺序。

正文只引用原文的代理与全量类别；参考 WER 数值未列出，因此绝对变化量按来源保持未知。负号表示相对 WER 变化方向，17.02% 的话语输出差异单独由 UCR 记录；PED 作为变化幅度指标单独报告，影响等级继续由 UCR 与 WER 变化决定。

#### 跨模型差异与缺失配置的含义

敏感性分析扩展到 Whisper small 与 Qwen3-ASR-0.6B。正文结论是同一配置改动可对不同模型产生不同响应，因此影响判断要使用目标模型和配置上的证据，校准结论按模型分别使用；具体逐项曲线值在给定文字中未列出，本文只报告这一趋势。原论文图 2（本页未展示）的图注说明 P4 为显式英语语言选择，缺失项表示该配置不受支持，应与零变化区分。

### TEA 的保证边界、未验证条件与落地前提

#### 安全假设与部署范围

TEA 把主机、存储、传输和发布者视为不可信，信任根落在 TEE 与远程证明、SHA-256 等标准原语，以及基准权威方签名密钥；硬件攻破、侧信道和拒绝服务在保证范围之外。实验环境为单个 Intel SGX、4 个 CPU 线程；跨机构多节点、异构 TEE、网络时延与吞吐等广域部署数据仍待补充。

现有实验采用全量语料离线运行，流式、前瞻缓存、单条推理时延和在线服务约束属于当前材料之外。生产评测需要确认受支持的 TEE、卸载路径和稳定依赖清单，并承担授权前分级与运行时严格匹配两项操作成本；运行时比较要求 6 维承诺与票据精确相等，票据外变动会被拒绝。

#### 分级与度量的外推限度

代理与全量类别一致的结果覆盖本研究列出的受控变化、Whisper tiny.en 和相应证据预算；向其他配置推广时，需要以目标模型上的校准证据为准。原文说明通过人工复核观察到的行为变化来校准影响判据，复核人数、一致率和抽样方式等细节仍待来源补充。重复运行方差、置信区间、人工听测和 MOS（平均意见分）等指标在当前材料中未出现，主要结果指标是 ASR 的语料 WER。

Whisper small 与 Qwen3-ASR-0.6B 用于输出敏感性的跨模型比较，逐模型分级验证留待更多语音任务、模型与设置。末尾的 whisper.cpp 结果伴随单独提交模型表示，因此该 WER 与输出差异反映框架级整体比较，跨模型阈值复用需要保留这一条件。

#### 复现材料与采用时要区分的三件事

论文称实现与评分规则模式将公开发布；当前材料尚未提供已确认的作者代码链接、模型权重链接或整套可直接运行镜像。LibriSpeech 在论文中作为公开语料使用。复现判断可分成三层：公式与检查点已经给出；实现代码的获取状态待公开信息确认；各被评测模型权重及同款 SGX 环境的可复跑状态也分别核实。

采用 TEA 需要把部分信任交给硬件厂商与基准权威方，并事先规定可接受等级 \(L_{\min}\)；实验采用的 \(L_{\min}\) 数值在原文中未列出，复现时应以作者披露为准。面向审稿或排行榜，证据链包括票据固定配置、全量样本覆盖、受保护推理与评测、会话回执，以及不重跑全量时对改动风险的有限审查记录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、声道、帧长、帧移、码率或模型内部张量形状；前端为官方 Whisper 对数梅尔（log-Mel）前端。评测语料为 LibriSpeech test-clean 的 2,620 条语句，默认解码为束搜索宽度 5、温度 0；未报告流式时延、流式前瞻、实时因子或重复测量。
- **训练与评测数据**：无模型训练阶段；主实验对 OpenAI Whisper tiny.en 在全部 2,620 条 LibriSpeech test-clean 语句上推理和评测，使用官方 Whisper 规范化与 WeNet 词错误率（WER）。另有 Whisper small 与 Qwen3-ASR-0.6B 的跨模型输出敏感性比较；原文未给该比较的样本量或训练信息。
- **算力与训练耗时**：无模型训练硬件记录。评测环境为 Intel SGX，7.75 GiB EPC（飞地页缓存），Ubuntu 22.04.5，Gramine 1.9，4 个 CPU（中央处理器）线程；原文未披露处理器具体型号、其他加速器或跨节点网络配置。评分代理为 GPT-5.6-Sol。
- **核心超参数与配置**：无训练优化器、学习率或批大小。默认推理用束搜索宽度 5、温度 0 和官方 Whisper log-Mel 前端；受控变化含束宽由 5 调为 10、采样温度由 0.2 调为 0.8 并关闭束搜索。硬门槛要求模型与数据集承诺严格相等、评测协议精确符合，授权后六维承诺须与票据逐项相等。影响判据按有序阈值：a≥10 个百分点或 r≥100% 为严重；u≥40% 或 r≥15% 为重大；u=0 且 a=0 为可忽略；其余为轻微。
- **推理速度与部署开销**：全测试集原生执行 2,424.24 s，SGX 执行 2,852.87 s，差值 428.63 s，即 17.68% 额外运行时间；话语变化率 UCR 为 0.00%，ΔWER 为 0.0000%，正文称 WER 不变。上述是整批全语料总耗时，不是单条时延；原文未报告实时因子、首音频输出时延、吞吐、显存或重复运行方差。
- **开源产物与协议状态**：原文称实现与评分规则模式将公开发布；所给材料没有给出已确认可下载的作者代码、模型权重或可直接运行的整套镜像。LibriSpeech 被原文称为公开语料；Whisper、whisper.cpp 与 Qwen3-ASR-0.6B 在研究中作为被评测或比较对象，所给材料未给出其权重状态。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.37299v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：用模型、数据集、票据、样本输出和评测收据形成端到端承诺链，并明确区分授权前分级判断与授权后精确检查。

- 核心优势：在全部 2,620 条 LibriSpeech test-clean 语音上实测原生与 SGX 执行，得到 17.68% 运行开销、UCR 为 0.00% 和相对 ΔWER 为 0.0000%。

- 核心优势：9 项受控变化同时覆盖持平、WER 下降、退化及严重变化，代理分级与全集影响类别逐项一致，且未隐藏负结果。

- 主要短板：分布式主张尚未由多节点网络证明、异构平台协调及大模型 EPC 与吞吐压力实测支撑，当前仅覆盖一台 SGX 主机。

- 主要短板：检查表没有攻击注入次数、检测率或误报率；代理校准缺人工复核规模与一致性、误判统计，跨模型图也无逐点可核数值。

- 主要短板：WER 写成 K/N 却未明确百分数换算，绝对变化 a 又按百分点设置 a≥10 阈值，且表中没有绝对 a，关键单位口径使影响类别不能仅凭表值独立复算。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
