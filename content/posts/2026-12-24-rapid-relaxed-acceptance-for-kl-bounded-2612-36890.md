---
title: "RAPID: Relaxed Acceptance for KL-Bounded Speculative Decoding with Target-Trajectory Distillation in Text-to-Speech"
date: 2026-12-24
draft: false
tags: [文本到语音, 约束数值优化, 知识蒸馏, 高效推理]
categories: [论文速递]
description: "在显式限制单步输出分布 KL 散度的条件下提高草稿提议接受率，并用冻结目标模型实际生成的轨迹蒸馏草稿模型；主实验获得约 1.9 倍自回归解码加速和较低词错误率代价，但端到端收益、说话人相似度、人工证据与适用模型范围仍有明确边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36890"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "KL 约束的松弛投机解码与目标轨迹蒸馏如何加速语音合成"
paper_digest_original_title: "RAPID: Relaxed Acceptance for KL-Bounded Speculative Decoding with Target-Trajectory Distillation in Text-to-Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36890v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36890v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36890v1.pdf"
paper_digest_version_manifest_sha256: "35f317addc5699f3e9142f7fe1da2c6fd28c9e22907874d7998c48bdb61bf663"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.constrained-numerical-optimization","label":"约束数值优化"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "约束数值优化"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在显式限制单步输出分布 KL 散度的条件下提高草稿提议接受率，并用冻结目标模型实际生成的轨迹蒸馏草稿模型；主实验获得约 1.9 倍自回归解码加速和较低词错误率代价，但端到端收益、说话人相似度、人工证据与适用模型范围仍有明确边界。"
paper_digest_reader_sections: [{"heading":"语音合成的一对多使严格投机验证接受率偏低","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以实际输出边缘分布为约束的 RAPID 与三支最优解","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"截断阈值求解、残差采样与有界迭代","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"目标轨迹蒸馏如何对齐推理时上下文","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主实验：解码级加速与词错误率的取舍","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"KL 约束、目标轨迹与求解器失效诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"加速边界、人工证据与复现条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sungkyunkwan University, Korea"],"name":"Seungbeom Kim"},{"affiliations":["Sungkyunkwan University, Korea"],"name":"Junwon Moon"},{"affiliations":["Sungkyunkwan University, Korea"],"name":"Hoseong Ahn"},{"affiliations":["Sungkyunkwan University, Korea"],"name":"Yoonji Park"},{"affiliations":["Sungkyunkwan University, Korea"],"name":"Kyuhong Shim"}]
paper_digest_abstract_sha256: "67a4115a54ef5c913e63e7beb52b7fcdad0bf9f325d102799ea12a1e9b218c66"
paper_digest_sidecars: {"citation.bib":{"sha256":"6c9df934732d5816cf2a76a6289014cfcc358df8e099e60a2b4a15f8dd71248a","url":"/audio-research-portal/client/papers/2026-12-24/2612-36890/citation.bib"},"citation.json":{"sha256":"019891ae505be39307c89b347e3b00f02980043b60fe2ab254eaf27896e709b2","url":"/audio-research-portal/client/papers/2026-12-24/2612-36890/citation.json"},"citation.ris":{"sha256":"43afa872ef05900e0a90fff83b1afcdbf4213a361947f5cc0ece4d5d3b3cadeb","url":"/audio-research-portal/client/papers/2026-12-24/2612-36890/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e9cb1bae779ff58e8b0e496fbc96cd69524b331f10af41ddb50064849c64276b","url":"/audio-research-portal/client/papers/2026-12-24/2612-36890/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c4ae3a23c28c53ccc525b03382b4142302c6bcb52c35b0fd3b14a4f221949a9b"
paper_digest_api_reader_plan_sha256: "167c75eca11cd2c465b23fba0c6bc50348398469700375f52b4657d277e643f0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7f4c5dab50c66e1887c82ced5d38c22881ac03594ad847b4ee19f5a8476f1d21"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "87fcdc386ee8f6b1c5fd4545fb12384c6a561c7bdb74accdf053f8dda1e229b7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5e572d31fb049ae21260c0ea6ff2c2974e094e7199fa1addf7e40e62c39015a6"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2a5cff1b8467040a9fc051caa2fed2327cc4b9749f456a78e29812f40db6ae03"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 KL 约束的松弛投机解码与目标轨迹蒸馏如何加速语音合成

> 英文题目：*[RAPID: Relaxed Acceptance for KL-Bounded Speculative Decoding with Target-Trajectory Distillation in Text-to-Speech](https://arxiv.org/abs/2612.36890v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.7/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Seungbeom Kim：Sungkyunkwan University, Korea
- Junwon Moon：Sungkyunkwan University, Korea
- Hoseong Ahn：Sungkyunkwan University, Korea
- Yoonji Park：Sungkyunkwan University, Korea
- Kyuhong Shim：Sungkyunkwan University, Korea

## 📌 核心摘要

**问题与瓶颈：** 大语言模型驱动的 TTS 逐步生成离散语音词元，自回归解码构成延迟瓶颈。推测解码让轻量草稿模型先提出多个词元，再由目标模型并行核验；严格拒绝采样虽保持目标分布，但同一句话可以对应多种合理语音词元序列，草稿与目标容易产生不同续写并遭到拒绝。已有放宽接受方法可提高接受率，却未必对放宽后实际一步输出分布相对目标分布的漂移给出显式约束。

**核心思路与方法架构：** 论文把放宽 SD 写成 KL 预算 \(\Delta\) 下最大化接受重叠的约束优化，约束对象是核验与拒绝恢复后的真实一步边缘分布 \(R\)，而非仅与某个提案绑定的辅助分布。对目标分布 \(P\)、草稿分布 \(Q\)，当 \(\Delta=0\) 时恢复 \(R=P\)；当 \(D_{\mathrm{KL}}(Q\|P)\le\Delta\) 时取 \(R=Q\) 并全部接受；在非平凡区间，最优解为 \(\operatorname{clip}(Q,\ell P,uP)\)，提案 \(x\) 以 \(\alpha(x)=\min(1,uP_x/Q_x)\) 接受，拒绝后由 \(G_v\propto(\ell P_v-Q_v)_+\) 补样。阈值由不排序全词表的二阶初值、3 次 Newton 与 3 次 settling 更新近似，最终校验失败时回退严格 SD。训练侧冻结目标模型，按与推理相同的采样设置生成目标轨迹，再在这些轨迹上以目标过滤前原始 softmax 分布监督草稿模型；推理时草稿长度为 \(\gamma=3\)，整块通过后 bonus 词元从 \(P\) 采样。

**关键实验与核心代价：** Seed-TTS-eval 的 1,088 条单次运行中，配合目标轨迹草稿的 RAPID（\(\Delta=0.4\)）相对目标模型得到 1.87× 解码加速、WER 2.59，Cactus 为 1.86×、2.78；严格 SD 的 WER 为 2.22。LibriSpeech-PC 的 1,127 条三次运行中，两者均为 1.96×，RAPID 的 WER 2.120 低于 Cactus 的 2.135，但仍高于严格 SD 的 2.048。目标轨迹草稿在严格 SD 下达到 1.47×，高于 CE 与 KD 草稿的 1.29×、1.41×；施加 RAPID 后的 WER 增量为 0.373，小于 CE 与 KD 的 0.738、0.861。LLM-only RTF 从目标模型的 0.052 降至 0.028，端到端流式与非流式 RTF 从 0.125、0.126 降至 0.100、0.102，且与 Cactus 相同；相对严格 SD，平均每解码步生成时间增加 31.6 µs，原文说明该值包括起草与预填充，未单独隔离投影核开销。30 名未获报酬大学志愿者的人工评测中，RAPID 的 SMOS 点估计 4.296 为表内最高，CMOS 点估计 -0.267 低于 Cactus 的 -0.246，且各区间重叠、未报告显著性检验。

**适用边界与深读导览：** 结论基于英语零样本 TTS 的 2 个基准以及 CosyVoice3 0.5B 和补充的 IndexTTS2；加速只覆盖自回归 LLM 部分，后续流解码器与声码器未改，不能把 1.96× 外推为完整 TTS 管线加速。数值求解会在全部受检草稿位置的 8.87% 使用严格 SD，校验还允许 \(D_{\mathrm{KL}}(R\|P)\le\Delta+5\times10^{-5}\)，因此理论预算与实际启用比例需分开理解。深读时应重点核查 KL 预算对实际输出的约束、回退位置占比，以及目标轨迹蒸馏与更多草稿架构、语种和声学条件结合后的收益。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/slpr-lab/RAPID> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/SYSTRAN/faster-whisper> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音合成的一对多使严格投机验证接受率偏低

#### 生成流程与验证瓶颈

端到端语音合成先生成离散语音词元序列，再经后续生成解码器和声码器转为波形。自回归模型每步产生一个词元，采样与解码循环难以并行；投机解码让轻量草稿模型一次提议多个未来词元，再由目标模型并行打分，并按验证规则决定接受前缀与拒绝位置。严格验证通过接受与修正采样保持目标分布，而语音合成的一对多关系会降低草稿与目标在具体词元上的重合。输入通常包括待合成文本、固定指令，零样本评测还带参考语音；输出为词元序列及最终音频。

难点在于同一句话可对应多条听感合理的语音词元序列。草稿模型给出合理续写时，仍可能与目标模型当前偏好的具体词元不同，严格验证会拒绝该续写，接受率随之降低。接受率低意味着每轮推进的词元少，草稿提议的并行计算收益被拒绝抵消；放宽判定能提高接受数，同时会把实际输出分布 \(R\) 推离目标分布 \(P\)。已有方法采用启发式调整、粗粒度声学组或特定提议辅助分布约束；RAPID 直接对接受与拒绝恢复后的最终实际输出边缘分布规定 KL 上界。

#### KL 约束下的接受率最大化

RAPID 把问题写成单步实际输出分布 \(R\) 的约束优化：在 \(D_{\mathrm{KL}}(R\|P)\le\Delta\) 内，最大化 \(R\) 与草稿分布 \(Q\) 的逐词元重叠和 \(\sum_v\min(R_v,Q_v)\)。这一重叠等于按 \(Q\) 提议时最大可实现的接受概率；约束对象是接受与拒绝恢复后的实际单步输出边缘。若预算为零，最优解退回 \(P\)；若 \(D_{\mathrm{KL}}(Q\|P)\le\Delta\)，则全部接受并令 \(R=Q\)；中间情形把 \(Q\) 对各词元相对 \(P\) 的似然比截在 \(\ell\) 与 \(u\) 之间，\(R^\star_v=\mathrm{clip}(Q_v,\ell P_v,u P_v)\)，并调整两个阈值使分布归一且 KL 达到预算。严格投机解码对应 \(\ell=u=1\) 与 \(\Delta=0\)。

#### 阈值求解与目标轨迹蒸馏

实际计算采用有界轮次近似，避免全词表排序：先用二阶初始化，再做固定次数的牛顿更新与归一化修正。对来自 \(Q\) 的提议 \(x\)，接受概率取 \(\min(1,uP_x/Q_x)\)；拒绝后的残差分布按 \((\ell P_v-Q_v)_+\) 归一化；接受部分与残差部分相加得到受约束的实际输出边缘 \(R\)。冻结目标按推理采样设置生成的离线轨迹用于训练草稿模型，以缩短训练与推理上下文之间的偏差。

求解时先看两个边界：\(\Delta=0\) 直接令 \(R=P\)；若 \(D_{\mathrm{KL}}(Q\|P)\le\Delta\)，则令 \(R=Q\) 并全部接受。只有 \(0<\Delta<D_{\mathrm{KL}}(Q\|P)\) 才进入截断投影。阈值需要同时满足归一化和 KL 约束；由于分段截断的活动集会随阈值改变，精确求解较难，实现改用二阶初始化、固定次数的牛顿更新与归一化修正，并在提交前验证有限性、支撑、归一化及 \(D_{\mathrm{KL}}(R\|P)\le\Delta\)，失败则回退到严格 \(R=P\)。该实现让完整输出分布 \(R\) 保持隐式，只为每个验证器行保存阈值、状态标志和诊断信息，额外状态为 \(O(1)\)。

草稿训练的数据来自冻结目标按推理采样配置生成的离线轨迹；真值语音词元序列用于两种对照草稿。对每个训练提示，冻结目标按与推理相同的采样配置生成语音词元轨迹；草稿模型在这些轨迹上做教师强制，并最小化冻结目标经过 top-p、top-k 与重复感知采样过滤前的原始概率分布到草稿分布的 KL。该目标让草稿在推理实际访问过的词元前缀上对齐目标，随后 RAPID 在受控的 KL 预算内放宽验证。相比直接用真值序列训练，该做法减少训练与测试阶段的前缀分布偏差。

### 以实际输出边缘分布为约束的 RAPID 与三支最优解

相对严格投机解码，RAPID 保留同一草稿与并行验证骨架以及固定目标模型，实质改动有两处：验证时用显式 KL 预算决定接受与拒绝后的补采样；训练时用目标轨迹蒸馏草稿模型。实验目标模型为冻结的 CosyVoice3 0.5B，草稿模型取目标解码器的第一个、最后一个和文本-语音对齐最强的中间层，共 3 层，并复用词嵌入层与输出头；推理设草稿长度 \(\gamma=3\)、top-p 为 0.8、top-k 为 25，并使用重复感知采样（RAS）。

对每个投机位置，\(P\) 和 \(Q\) 是完成 top-p、top-k 与 RAS 之后的整条采样流水线分布，包括对 RAS 重试的一步解析边缘化。设 \(R\) 为验证与拒绝恢复后实际单步输出边缘分布。最优解分三支：当 \(\Delta=0\) 时 \(R^\star=P\)，取 \(\ell=u=1\) 恢复严格验证；当 \(D_{\mathrm{KL}}(Q\|P)\le\Delta\)（含等号）时 \(R^\star=Q\)，提议全部接受，残差项为零；只有当 \(0<\Delta<D_{\mathrm{KL}}(Q\|P)\) 时进入非平凡截断区。

非平凡区中，\(R^\star_v=\operatorname{clip}(Q_v,\ell P_v,uP_v)\)，其中 \(0<\ell<1<u\)，两阈值同时由归一化和 \(D_{\mathrm{KL}}(R^\star\|P)=\Delta\) 决定。对从 \(Q\) 抽出的提议 \(x\)，接受概率为 \(\min(1,uP_x/Q_x)\)；拒绝后用 \(G_v\propto(\ell P_v-Q_v)_+\) 恢复，使接受部分与残差部分相加后恰为受 KL 约束的 \(R\)。若整块提议全被接受，紧随的额外词元从 \(P\) 采样。

#### 从 1 秒目标音频倒推一条样本的张量去向

原文仅明确 LibriTTS 语料为 24 kHz。按 24 kHz 计算，1 秒波形含 24,000 个采样点；离散语音词元的帧率、步长、词表大小 \(|V|\) 与隐层宽度在原文中留空，因此 1 秒对应的词元数与解码步数作为未知量保留，相关维度按原文留空。

取单条样本、批大小 1 作为教学轨迹：文本和固定指令先形成词元编号序列 \([1,L_{\text{text}}]\)，经复用的词嵌入层得到 \([1,L,H]\)，\(H\) 按原文记作未披露量。已有前缀后，草稿模型依 \(\gamma=3\) 提议 3 个语音词元，概念上提议编号为 \([1,3]\)，各位置草稿打分为 \([1,3,|V|]\)；目标模型对相同候选位置并行给出 \(P\)，验证器因此出现 3 行待投影分布。RAPID 逐行求 \(\ell,u\) 并接受前缀，拒绝时用残差补一个词元，全部接受时再加一个由 \(P\) 采样的额外词元；接受序列异步增长并写回上下文。

上述步骤重复到终止词元后，得到长度未知的词元序列，再交给原有的后续生成解码器与声码器。若目标音频长 1 秒，对于 24 kHz 波形就是 24,000 点；词元长度到采样点的换算率按原文留空。本节保留可在原文中核对的 \([1,L,H]\)、\([1,3]\) 和 \([1,3,|V|]\) 形状，帧级张量按原文留空。

### 截断阈值求解、残差采样与有界迭代

夹逼形式说明 RAPID 在似然比上界 \(u\) 与下界 \(\ell\) 之间截断草稿分布。精确求阈值难在活动集取决于阈值本身：记 \(U=\{v:Q_v>uP_v\}\)、\(L=\{v:Q_v<\ell P_v\}\)、\(M\) 为余集，只有先确定 \(U\)、\(L\)，才能把归一化和 KL 等式写成对 \(u\)、\(\ell\) 的方程。若先对全词表排序再解方程，延迟会抵消投机解码收益。

实现采用有界轮次近似：先用 \(U_0=\{v:Q_v>P_v\}\)、\(L_0=\{v:Q_v<P_v\}\) 做二阶初始化；随后固定下界，在最多 3 次牛顿迭代中更新 \(u\)，每次重算活动集，活动集归属改变时对候选 \(u\) 阻尼；再固定 \(u\)，用最多 3 次稳定化更新求 \(\ell\)。若初始化阶段任一活动集概率质量不超过 \(\epsilon_m\)，记作数值平台并回退到 \(R=P\)；\(\epsilon_m\) 与 \(\epsilon_\ell\)、\(\epsilon_d\) 均取 \(10^{-7}\)。

完整实现先用概率下限 \(10^{-30}\) 加最终归一化保证全支撑。牛顿过程中若方向 \(d\) 不大于 \(\epsilon_d\)、\(K\) 或 \(d\) 非有限、或活动集退化，就跳过该次更新；最后重建 \(R\) 并检查有限性、归一化、支撑以及 \(D_{\mathrm{KL}}(R\|P)\le\Delta+5\times10^{-5}\)。任一检查失败都改用严格 \(R=P\)。最终验证为通过的投影提交 \(R\)；严格回退保留 \(R=P\)。

投影在 vLLM 的自定义 Triton 路径中只保存每验证行的阈值、状态与诊断量，完整 \(R\) 保持隐式，额外状态为 \(O(1)\)，并直接依据过滤后对数概率重建所需量。在 RTX 4090 24 GB 上，相对严格投机解码，每个解码步平均增加 31.6 μs，约当严格步耗时的 1.03%；Cactus 与 SSD 的对应增量分别为 1.8 μs 和 1.6 μs。该统计包含草稿与预填充，投影核开销尚未单独隔离。

同一块单 GPU 上，目标轨迹草稿配 RAPID 的纯自回归阶段 RTF 为 0.028，低于仅目标模型的 0.052，约低 46%；流式与非流式端到端 RTF 分别为 0.100 和 0.102，目标模型为 0.125 和 0.126，约低 20% 和 19%。端到端收益小于纯解码阶段，因为后续生成解码器和声码器保持原样。测量范围不包括模型初始化、预热、输入 WAV 读取与输出写入。

### 目标轨迹蒸馏如何对齐推理时上下文

训练先做数据构造：对 LibriTTS 训练划分中的每个文本提示，冻结的 CosyVoice3 用与推理相同的 top-p、top-k 与 RAS 采样设置生成一条离线语音词元轨迹；训练条件为文本和固定指令，参考音频置空，并把词元序列保留到终止词元之前。LibriTTS 训练划分约 585 小时、2,456 名说话人，实际用于目标轨迹的生成语音合计约 2 小时。冻结目标模型随后充当教师，草稿模型对这条已生成轨迹做教师强制，逐位置最小化草稿分布与目标过滤前原始 softmax 分布之间的 KL 散度。这里教师分布是过滤前，而验证时的 \(P\)、\(Q\) 是完整采样流水线后的有效分布，两者层次不同；目标轨迹在离线阶段生成，生成后固定。

草稿模型从 CosyVoice3 0.5B 初始化，采用 3 个解码层，包括第一和最后解码层以及文本与语音对齐最强的中间层，并复用目标的词嵌入层和输出头。对照的交叉熵草稿与 KL 草稿都改用 LibriTTS 真值语音词元，损失分别为交叉熵与 KL；目标轨迹草稿看到的是目标在推理设置下实际走出的前缀，故训练上下文和验证上下文更一致。原文在约 2 小时的目标生成轨迹上训练，每个草稿模型 50,000 步、批大小 16、学习率 \(5\times10^{-4}\)、500 步预热并使用指数衰减调度，训练用单块 NVIDIA V100 16 GB GPU；目标轨迹与全部推理测量在单块 RTX 4090 24 GB 上完成。

梯度边界上，目标模型保持冻结，明确训练的是草稿模型 3 个解码层；复用的词嵌入层和输出头究竟冻结还是更新，原文未写明，按原文记录为待确认。目标轨迹生成是离线的数据构造，教师强制沿已知序列位置计算损失；损失用于更新草稿参数，梯度只沿草稿模型回传。推理时，草稿模型自回归提议，目标模型并行验证；拒绝后做当前步残差采样并追加结果。残差采样属于推理阶段，验证用的 \(\ell\)、\(u\) 近似是前向数值步骤。

推理采样配置为草稿长度 \(\gamma=3\)、top-p 为 0.8、top-k 为 25，并使用重复感知采样 RAS。对 RAS 的重试步骤按解析方式边缘化：如果从 top-p/top-k 过滤分布采到的词元满足重复准则，就视为替换为排除该词元后的分布样本；验证时直接使用这一有效边缘分布。这样训练时的教师目标、推理时的 \(P\) 与 \(Q\)、以及验证规则处在同一套采样处理链条上，教师仍使用过滤前原始 softmax 计算蒸馏损失。

### 主实验：解码级加速与词错误率的取舍

评测在 Seed-TTS-eval 的 1,088 条英语样本与 LibriSpeech-PC test-clean 的 1,127 条样本上进行；前者参考语音长 3–20 秒，后者目标语音长 4–10 秒。WER 用 faster-whisper 搭配 Whisper-large-v3 识别后计算，Seed-TTS-eval 遵循 Seed-TTS 协议，LibriSpeech-PC 遵循 F5-TTS 协议；两套 WER 按各自协议解释。SIM 为生成与提示语音的 WavLM-Large 版 ECAPA-TDNN 嵌入余弦相似度；UTMOS 是神经预测分数，人工听测另见后文。接受词元数是每个投机解码步平均输出词元数，等于 1 加平均接受的草稿词元数。种子评测为单次运行；所有可比行共享提示、逐句采样种子和 top-p/top-k/RAS 设置，加速比以仅运行目标模型的 vLLM 生成时间为分母。表内箭头表示方向；PCG 加速比空缺表示原文未优化其实现，表中保留为空缺。

| 方法 | 加速比 ↑ | WER ↓ | SIM ↑ | UTMOS ↑ | 每步输出词元数 ↑ |
| --- | --- | --- | --- | --- | --- |
| CosyVoice3 (Target) | 1.00× | 2.23 | 0.695 | 3.97 | 1.00 |
| CE Drafter | 1.29× | 2.30 | 0.695 | 3.95 | 1.92 |
| + SSD (β = 0.12) | 1.46× | 4.70 | 0.686 | 3.94 | 2.17 |
| + PCG (θ = 0.075) | – | 3.29 | 0.693 | 3.90 | 2.06 |
| + Cactus (δ = 0.05) | 1.60× | 3.22 | 0.686 | 3.94 | 2.44 |
| + RAPID (∆= 0.4) | 1.62× | 3.04 | 0.684 | 3.95 | 2.50 |
| KD Drafter | 1.41× | 2.29 | 0.693 | 3.94 | 2.12 |
| + SSD (β = 0.12) | 1.54× | 3.76 | 0.691 | 3.93 | 2.36 |
| + PCG (θ = 0.075) | – | 3.24 | 0.693 | 3.91 | 2.24 |
| + Cactus (δ = 0.05) | 1.66× | 3.56 | 0.685 | 3.95 | 2.66 |
| + RAPID (∆= 0.4) | 1.68× | 3.15 | 0.686 | 3.94 | 2.70 |
| Target Traj. Drafter | 1.47× | 2.22 | 0.698 | 3.95 | 2.18 |
| + SSD (β = 0.12) | 1.63× | 3.00 | 0.692 | 3.96 | 2.45 |
| + PCG (θ = 0.075) | – | 2.68 | 0.693 | 3.93 | 2.32 |
| + Cactus (δ = 0.05) | 1.86× | 2.78 | 0.683 | 3.97 | 2.82 |
| + RAPID (∆= 0.4) | 1.87× | 2.59 | 0.686 | 3.97 | 2.88 |

主对比出现在目标轨迹草稿上：严格投机解码为 1.47×、WER 2.22，RAPID 将加速比提高到 1.87×、接受词元数从 2.18 增到 2.88，同时 WER 为 2.59；Cactus 为 1.86×、2.78，RAPID 在几乎相同加速下词错误率低 0.19。这里的代价是相对目标模型的 SIM 从 0.695 降到 0.686，UTMOS 3.97 与目标模型 3.97 持平；该结果说明分布存在偏移。SSD 的加速比 1.63× 低于 1.87× 且 WER 3.00 更高；PCG 的 WER 2.68 更高，加速比按空缺处理并只参与 WER 对比。

横向看 3 种草稿，目标轨迹草稿在严格验证下已有 1.47×，高于 CE 的 1.29× 和 KD 的 1.41×；其 RAPID 的 WER 2.59 也低于 CE RAPID 的 3.04 和 KD RAPID 的 3.15。CE 与 KD 的严格 WER 分别为 2.30 和 2.29，接近目标模型的 2.23。这些都是单次运行结果，原文未给方差或置信区间，数值差异按点估计记录。

把每一行看成词错误率与每步输出词元数的取舍，可更直观看出方法边界和草稿差异。下方左子图固定使用目标轨迹草稿比较松弛方法，右子图固定为 RAPID 参数比较 3 种草稿，并各带严格 \(\Delta=0\) 点；两图纵轴原标为“1 − WER (%)”，图注说明越高且越靠右越好。

![原论文 Figure 1：Trade-offs between WER and tokens per speculative step on Seed-TTS-eval.](/audio-research-portal/images/papers/2612.36890/figure-1-7f9d45040129258c.png)

*论文图 1：Seed-TTS-eval 上词错误率与每步词元数的取舍：左比松弛方法，右比草稿模型（原论文 Figure 1）。*

左子图中，蓝色 RAPID 拟合曲线在横轴约 2.4–2.5 处较高，向右到约 2.9 仍维持在纵轴 97.6% 以上；标为 \(\Delta=0.2\) 的蓝色菱形与同处拟合曲线存在偏离，呈现个别设置点。灰色 Cactus 与橙色 SSD 随松弛增强下降更快，绿色 PCG 在 \(\theta=0.07\) 时落到约 96.2%。右子图中，蓝色 Target Traj. 点延伸到横轴约 2.9，绿色 KD 约 2.7，橙色 CE 约 2.5，后者右端下降更快；描述范围限于图中已画点和拟合曲线。

#### LibriSpeech-PC 的三次运行

为检验跨数据集稳定性，原文在 LibriSpeech-PC 的 1,127 条样本上做 3 次运行；表内 ± 符号按报告值呈现，其类型在原文中留待确认。PCG 的加速比仍因实现未优化而留空；SIM 与 UTMOS 为自动指标，人工听测另见后文。

| 方法 | 加速比 ↑ | WER ↓ | SIM ↑ | UTMOS ↑ | 每步输出词元数 ↑ |
| --- | --- | --- | --- | --- | --- |
| CosyVoice3 (Target) | 1.00× | 1.986 ± 0.068 | 0.694 ± 0.000 | 4.277 ± 0.006 | 1.000 |
| Target Traj. Drafter | 1.57× | 2.048 ± 0.122 | 0.695 ± 0.001 | 4.280 ± 0.003 | 2.303 ± 0.007 |
| + SSD (β = 0.12) | 1.73× | 2.710 ± 0.194 | 0.691 ± 0.001 | 4.282 ± 0.002 | 2.576 ± 0.003 |
| + PCG (θ = 0.075) | – | 2.517 ± 0.062 | 0.694 ± 0.001 | 4.263 ± 0.005 | 2.424 ± 0.001 |
| + Cactus (δ = 0.05) | 1.96× | 2.135 ± 0.102 | 0.687 ± 0.001 | 4.291 ± 0.002 | 2.954 ± 0.002 |
| + RAPID (∆= 0.4) | 1.96× | 2.120 ± 0.152 | 0.687 ± 0.001 | 4.293 ± 0.000 | 3.003 ± 0.004 |

严格目标轨迹草稿为 1.57×、WER 2.048；RAPID 与 Cactus 都把加速比提到 1.96×，RAPID 的 WER 2.120 低于 Cactus 的 2.135，接受词元数 3.003 高于 2.954；两者的 SIM 都从目标模型的 0.694 降到 0.687，说明速度提高伴随说话人相似度的小幅损失。SSD 只有 1.73× 且 WER 2.710，PCG 的 WER 2.517 且加速比按空缺处理。RAPID 的 UTMOS 4.293 略高于目标 4.277，该值为神经预测值，± 类型按原文留待确认；人工自然度证据见听测结果。

#### 人工听测与神经预测分数的分界

神经 UTMOS 与 SIM 属于自动指标，人工偏好需要单独听测。原文另做 30 名无报酬大学志愿者的听测，每人每种指标评价 20 条随机选取语音；所有投机方法均使用目标轨迹草稿。下表衡量相对真值语音的自然度 CMOS 与说话人相似度 SMOS，并给出 95% 置信区间。

| Method | CMOS ↑ | SMOS ↑ |
| --- | --- | --- |
| CosyVoice3 (Target) | −0.217 ± 0.152 | 4.200 ± 0.138 |
| Strict SD | −0.046 ± 0.163 | 4.208 ± 0.136 |
| Cactus | −0.246 ± 0.169 | 4.183 ± 0.130 |
| RAPID | −0.267 ± 0.176 | 4.296 ± 0.125 |

人工结果给出更谨慎的结论：CMOS 衡量相对真值语音的自然度，各点评测均为负值，RAPID 点估计为 −0.267，Strict SD 为 −0.046，Cactus 为 −0.246；95% 置信区间较宽且彼此重叠，结论按区间重叠解释。SMOS 点估计在所列四行中以 RAPID 的 4.296 最高，其 ±0.125 与目标模型 4.200 ± 0.138、严格投机 4.208±0.136 有重叠，显著性按置信区间判断；原文“SMOS 最高” 对应点估计排序。

### KL 约束、目标轨迹与求解器失效诊断

下面的单步 KL 分布检查把平均取舍换成逐位置偏离：每个分布密度对应实际输出边缘 \(R\) 相对目标 \(P\) 的 \(D_{\mathrm{KL}}(R\|P)\)，RAPID 子图的竖虚线是预设 \(\Delta\)。三个面板横轴量程不同，跨面板比较按各自量程换算。

![原论文 Figure 2：One-step output-distribution divergence across decoding positions for SSD, Cactus, and RAPID at…](/audio-research-portal/images/papers/2612.36890/figure-2-bb4e7fa3a4b097dc.png)

*论文图 2：单步输出分布 KL 散度密度：SSD、Cactus 与 RAPID 在不同松弛强度下（原论文 Figure 2）。*

左侧 SSD 面板横轴到 10，\(\beta\) 从 0.01 增到 0.15 时右尾显著拉长，\(\beta=0.15\) 的尾部接近 10；中间 Cactus 面板横轴到 4，\(\delta=3\) 的尾部约到 3.4；右侧 RAPID 面板横轴也到 4，\(\Delta=3\) 的尾部接近 3，较短设置的主要密度位于 0 附近，虚线与各配置 \(\Delta\) 对齐。原图称 RAPID 的实测 KL 保持在预设 \(\Delta\) 内，Cactus 在压缩 SSD 极端长尾的同时仍出现高偏离离群点。

#### 草稿消融、跨模型迁移与求解器失效

以同一草稿的严格投机解码为基准，\(\Delta=0.4\) 的 RAPID 给目标轨迹草稿带来 +27.11% 加速变化，同时 WER 增加 0.373、SIM 减少 0.011、UTMOS 增加 0.015；CE 草稿为 +25.17% 和 WER 增加 0.738，KD 草稿为 +19.15% 和 WER 增加 0.861。目标轨迹在提高加速增量的同时，也把词错误率代价压到约一半，SIM 有 0.011 的下降代价。

换到 IndexTTS2 时，目标轨迹草稿配 RAPID 在 1,088 条样本上的 WER 数值为 2.27、SIM 为 0.707、UTMOS 分数为 3.617、接受词元数为 1.936；同草稿下 Cactus 为 WER 2.35、接受 1.865，SSD 为 WER 2.45、接受 1.819，PCG 为 WER 2.48、接受 1.889。在 4 种松弛方法中，RAPID 的词错误率最低、接受数最高。对照目标模型，其 WER 2.27、SIM 0.705、UTMOS 3.632、接受词元数 1.000；Cactus 的 UTMOS 分数为 3.621。该表报告 WER、SIM、UTMOS 与接受词元数，比较松弛方法之间的质量与接受数变化。

求解器会按验证状态在松弛验证与严格验证之间切换：在 Seed-TTS-eval、\(\Delta=0.4\)、3 次牛顿加 3 次稳定化下，它保留参考平均重叠的 96.8%，平均差距 2.50 个百分点。全部被评估草稿位置中，6.04% 因投影验证失败、2.83% 因数值平台回退到严格验证，二者合计 8.87%，其余 91.13% 保留松弛验证。上述比例的分母统一为全部被评估草稿位置，包含早期拒绝后丢弃的位置，各位置直接汇总；6.04% 与 2.83% 为两个分量，8.87% 为二者合并后的严格验证比例。

### 加速边界、人工证据与复现条件

#### 模型与阶段边界

适用边界首先是模型与阶段范围。主实验围绕 CosyVoice3 0.5B，另有 IndexTTS2，结论范围限这两个模型，跨到所有以大语言模型为核心的语音合成模型需要进一步验证；RAPID 只加速自回归离散词元解码，后续生成解码器与声码器原样保留。因此，纯解码阶段约 1.87× 或 1.96× 的收益按阶段边界解释；端到端收益受后续组件限制。大语言模型阶段实时因子可降到 0.028，端到端流式与非流式实时因子分别为 0.100 与 0.102，说明后续组件仍占运行时。该方法与草稿模型结构正交，与近期其他草稿方法的组合尚待评测。

#### 质量与统计口径

质量边界来自松弛本身与证据口径。RAPID 的 KL 预算约束实际单步输出，多步联合轨迹、整句 WER 与说话人身份各自按整体指标评估；主表显示 SIM 下降，人工 CMOS 点估计偏负且置信区间宽，SMOS 点估计虽高，显著性仍按置信区间判断。UTMOS 只是神经代理，人工听测另见正文。单次运行和未注明 ± 类型的多次结果按点估计记录，小差异的显著性以待补充的方差或置信区间为准。Seed-TTS-eval 表为 1,088 条单次结果，LibriSpeech-PC 表为 1,127 对三次运行并带 ±，两张表按各自协议和样本量解释；PCG 的运行速度因实现未优化而省略。

#### 复现与数值边界

复现时需准备冻结的 CosyVoice3 0.5B、相同目标轨迹或可重跑目标采样、3 层草稿训练流程以及带自定义 Triton 投影的 vLLM；训练和推理分别需要 V100 16 GB 与 RTX 4090 24 GB 等硬件。以下项目在原文中留空：词元帧率、词表大小、隐层维度、草稿总参数量、复用嵌入与输出头是否冻结、温度、缓存或前瞻窗口以及随机种子细目；这些项按原文留空，按原文给出的值复现。数值求解器也有边界：在 Seed-TTS-eval、\(\Delta=0.4\) 下，3 次牛顿更新加 3 次安定更新保留参考平均重叠的 96.8%，平均差为 2.50 个百分点；严格投机解码用于 8.87% 的评估草稿位置，投影验证失败与数值退化平台分别占 6.04% 与 2.83%，其余 91.13% 位置保留松弛验证。这里的分母统一为全部被评估草稿位置；8.87% 是 6.04% 与 2.83% 的合并比例，分量与合并比例均直接汇总。

#### 公开状态

公开状态需分开看：论文正文称发布代码并给出 <https://github.com/slpr-lab/RAPID> 链接，该链接被归为第三方项目且当前可访问，作者开源状态与权重提供情况按来源清单保持待确认；草稿权重、训练轨迹与演示状态在原文中留空，README 内容按检查范围留空。训练与评测语料以及 WER 使用的 faster-whisper 是公开可获得的第三方语料或项目，其中 faster-whisper 链接为第三方且当前可访问；这些条件按资源可用性记录，系统一键运行状态按复现准备项判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文只明确 LibriTTS 语料为 24 kHz，未披露离散语音词元的帧率/步长、码率、词表大小、码本维度、前瞻窗口或生成波形的明确采样率；推理草稿长度 γ=3。目标轨迹草稿配 RAPID 的纯自回归阶段 RTF 为 0.028，流式与非流式端到端 RTF 为 0.100 和 0.102。
- **训练与评测数据**：LibriTTS 训练划分，英语 24 kHz，约 585 小时、2,456 名说话人；目标轨迹由冻结目标仅按文本和固定指令生成约 2 小时，不含参考音频，并剔除终止词元。评测为 Seed-TTS-eval 的 1,088 条英语样本和 LibriSpeech-PC test-clean 的 1,127 条样本。
- **算力与训练耗时**：草稿训练与目标轨迹蒸馏在单块 NVIDIA V100 16 GB GPU 上完成 50,000 步；目标语音词元轨迹生成、全部推理与 RTF 测量在单块 NVIDIA RTX 4090 24 GB GPU 上完成。目标模型 CosyVoice3 0.5B 冻结。
- **核心超参数与配置**：草稿取目标解码器第一个、最后一个及文本-语音对齐最强的中间层，共 3 层，并复用词嵌入层与输出头；目标冻结，复用层是否更新未披露。训练 50,000 步、批大小 16、学习率 5×10^-4、500 步预热、指数调度；推理 γ=3、top-p=0.8、top-k=25、RAS，比较用 Δ=0.4。阈值用二阶初始化加 3 次牛顿和 3 次稳定化更新，ε_m=ε_l=ε_d=10^-7、ε_val=5×10^-5、概率下限 10^-30；Δ=0 时取 ℓ=u=1。温度未披露。
- **推理速度与部署开销**：每步草稿长度 3；目标轨迹草稿配 RAPID 的纯自回归阶段 RTF 为 0.028，目标模型为 0.052，流式/非流式端到端 RTF 为 0.100/0.102，目标模型为 0.125/0.126，测量在单块 RTX 4090 24 GB 上且不含初始化、预热、输入 WAV 读取和输出写出。相对严格投机解码每步平均增加 31.6 μs，约当该步成本的 1.03%，未隔离投影核开销；草稿总参数量未披露。
- **开源产物与协议状态**：论文正文称发布代码，并列出 <https://github.com/slpr-lab/RAPID>；该链接被归为第三方项目且当前可访问，不能据此确认作者已公开代码或权重。原文未说明草稿权重、训练轨迹与演示的下载方式，README 未检查；评测另引用第三方 faster-whisper。训练与评测语料 LibriTTS、Seed-TTS-eval、LibriSpeech-PC 为公开语料，但不等于系统可直接运行。
- **附录与补充材料要点**：所给原文包含附录 A–E：A 为相关工作，B 给出 KL 约束投影最优性的三支定理与证明，C 给出有界轮次阈值近似、再归一化与失败回退，D 给出采样、训练和评测指标细节，E 给出 RTF、草稿消融、人工听测、IndexTTS2 与求解器精度及回退比例。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36890v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将 KL 约束施加于核验及拒绝恢复后的真实一步边缘分布，并推导裁剪阈值与残差补样，约束对象明确且可验证。

- 核心优势：在 Seed-TTS-eval 与 LibriSpeech-PC 上均给出与 SSD、PCG、Cactus 及严格 SD 的同条件对照，RAPID 在放宽方法中具有较好的加速与 WER 权衡。

- 核心优势：目标轨迹蒸馏在严格 SD 下取得 1.47×加速，且施加 RAPID 后的 WER 增量 0.373 小于 CE 与 KD 草稿的 0.738 和 0.861。

- 主要短板：RAPID 在 Seed-TTS-eval 的 WER 2.59 高于严格 SD 的 2.22，SIM 0.686 低于严格 SD、PCG 和 SSD，人工 CMOS 点估计 -0.267 亦为表内最低，不能宣称全指标领先。

- 主要短板：受检位置中 8.87% 回退严格 SD 且允许 KL 超过预算 5×10^-5，参考解平均重叠仅保留 96.8%，故实际结果依赖容差与回退而非处处精确最优。

- 主要短板：评测仅覆盖英语基准，缺少多语种、噪声、长文本与并发验证；目标轨迹训练不带参考音频而评测采用参考条件，人工评测亦未报告显著性检验或评分者一致性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
