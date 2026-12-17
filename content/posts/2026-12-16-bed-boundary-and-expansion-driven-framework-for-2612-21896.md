---
title: "BED: Boundary and Expansion Driven Framework for Accelerating Speech Generation"
date: 2026-12-16
draft: false
tags: [文本到语音, 一致性模型与少步蒸馏, 课程学习, 语音]
categories: [论文速递]
description: "流匹配多步采样延迟严重，BED 以双时间接口、边界重建与课程扩展实现 3 步合成，在 F5-TTS 与 DiTAR 风格上超越同预算 SplitMeanFlow 并大幅降低实时率，但仍未追平多步教师且依赖教师与第二阶段训练。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21896"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边界重建与区间扩展如何实现三步高质量语音生成"
paper_digest_original_title: "BED: Boundary and Expansion Driven Framework for Accelerating Speech Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21896v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21896v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21896v1.pdf"
paper_digest_version_manifest_sha256: "ac9a53e800f62bfed3a18e5237f987765d9f2cc71e30caf087b1de9430014805"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "流匹配多步采样延迟严重，BED 以双时间接口、边界重建与课程扩展实现 3 步合成，在 F5-TTS 与 DiTAR 风格上超越同预算 SplitMeanFlow 并大幅降低实时率，但仍未追平多步教师且依赖教师与第二阶段训练。"
paper_digest_reader_sections: [{"heading":"多步迭代延迟与平均速度学习的双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双时间接口保留主干与渐进构造总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边界重建、课程扩展与投影初始化分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三步预算下客观指标、人工听测与步数选择","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"短区间重建与课程扩展的消融及训练动态","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Dongfu Song"},{"affiliations":["Ant Group, Hangzhou, China"],"name":"Zhiyu Cui"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Mingyu Zhao"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Yixuan Zhou"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Zijian Lin"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: "bf51a985261481f29d711381d084109ff37894f678c13780a25cdd5df4132e1c"
paper_digest_sidecars: {"citation.bib":{"sha256":"a0feed6231cb419724e718b8bd6b8a083791f2d5da60cf40d0edf6d851a9b00c","url":"/audio-research-portal/client/papers/2026-12-16/2612-21896/citation.bib"},"citation.json":{"sha256":"2c02d92a0d3e9cf752b4cf5672996a8263fe2cd11602856e0b106339de97974b","url":"/audio-research-portal/client/papers/2026-12-16/2612-21896/citation.json"},"citation.ris":{"sha256":"74688fe48dd16ee9c64a46b2aeb1518a2aa0cef38700320f448361c405c113de","url":"/audio-research-portal/client/papers/2026-12-16/2612-21896/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"89b6817db612994956856adbcbc1a19d49fa059a4a517b6d3240506016bbf43c","url":"/audio-research-portal/client/papers/2026-12-16/2612-21896/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bac502a1e9297c6f27b3c78afa285d45cef4f96a339fb2dc2a8ee25bc545689a"
paper_digest_api_reader_plan_sha256: "c05015a3f0423150b8fc42148103cb1396b87b3e62d4809f8ba479f16b188754"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4bf349ede73b67f0a198930ca451b4a6ec727e36427051860fd70bd9c64587e2"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "48598ae800d05cab462dbad2ce2a1aa08da5f678e62ca65c2392be0e83152532"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5494987cd1a2c5591777f68e556682a6832571009ef374a37596d5cfa6b6edb1"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "56216f8e58c0e939842158aa623f69dd82b75200dde5a961c3b693674e64e2b3"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 边界重建与区间扩展如何实现三步高质量语音生成

> 英文题目：*[BED: Boundary and Expansion Driven Framework for Accelerating Speech Generation](https://arxiv.org/abs/2612.21896v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[课程学习](/audio-research-portal/papers/?concept=method.curriculum)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Dongfu Song：Tsinghua Shenzhen International Graduate School, Shenzhen, China
- Zhiyu Cui：Ant Group, Hangzhou, China
- Mingyu Zhao：Tsinghua Shenzhen International Graduate School, Shenzhen, China
- Yixuan Zhou：Tsinghua Shenzhen International Graduate School, Shenzhen, China
- Zijian Lin：Tsinghua Shenzhen International Graduate School, Shenzhen, China
- Zhiyong Wu：Tsinghua Shenzhen International Graduate School, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 文本到语音以文本序列与参考语音为非时间条件 c，输出连续声学表示，扩散与流匹配模型需反复调用速度网络完成多步积分。非自回归系统对整句并行精炼，自回归系统则对每个声学片段重复调用同一采样器，长句成本进一步叠加。平均速度建模本可减少函数求值次数，定义为区间位移除以时长，但现有做法仍以高概率学习推理时不用的瞬时速度目标，并采用固定大区间静态采样，导致大区间学习不稳，在少步内难以保持可懂度与音色。

**核心思路与方法架构：** BED 保留主干与全部非时间条件，仅把单一时间输入 t 换成双时间输入（r，t）以预测平均速度，其余文本编码器、参考编码器与声学历史通路不变。边界条件驱动目标重建在满足 r-t ≤ Δt0 的窄区间内用教师两个瞬时速度按权重显式合成短区间目标，其中 Δt0 为 0.1。动态时间尺度扩展引入随训练步数 τ 渐增的上限 Δtmax（τ） = min（ατ + Δt0， 1.0），从局部向全局扩大采样跨度，两项损失以 w1 = 0.5 与 w2 = 0.5 加权，时间投影以对角初始化使起点对齐原流匹配，学生训练时不使用无分类器引导而教师以固定强度生成目标，具体引导数值与 α 取值论文中未说明，推理时直接以 3 步平均速度积分合成。

**关键实验与核心代价：** 在 Emilia 约 95k 小时英中文训练与 Seed-TTS-Eval 评测下，F5-TTS 设置中 3 步 BED 英文词错率（WER，越低越好↓）为 2.000，低于同为 3 步的 SplitMeanFlow 的 2.307，英文说话人相似度（SIM，越高越好↑）为 58.0，高于 54.5，感知自然度预测（UTMOS，越高越好↑）为 3.2000，高于 3.1450，实时率（RTF，越低越好↓）同为 0.032。DiTAR 风格设置中 3 步 BED 英文 WER 为 3.323，低于 3.724，中文 WER 为 1.284，低于 1.350，英文 SIM 为 62.1，高于 61.5，中文 SIM 为 69.3，高于 68.1，UTMOS 为 2.82，高于 2.78，RTF 同为 0.178。教师仍需 32 步与 10 步，对应 RTF 为 0.170 与 0.224，BED 未完全恢复教师水平。人工平均意见分（MOS，越高越好↑）仅在 DiTAR 下报告，BED 优于 SplitMeanFlow 但仍低于教师，F5-TTS 未做人工听测。

**适用边界与深读导览：** 结论成立前提是英文 1000 条与中文 2000 条的 Seed-TTS-Eval 划分，且仅验证 F5-TTS 与 DiTAR 风格流匹配两种连续声学主干，未覆盖标准扩散或 DDPM 后端，作者明确列为未来工作。论文中未提及代码、权重与试听页，深读可沿同一窄区间样本核对教师瞬时速度如何合成短区间目标、自举目标如何在课程上限内向大区间外推，并对照消融与训练曲线判断两组件互补关系。需注意原文极限式与 λ 定义排版错乱，图 4 右轴标 CER（%）而正文称中文 WER，原文未解释，此处分别按原文报告。

## 🔗 开源与复现资源

- 论文所列链接：<https://doi.org/10.1109/SLT61566.2024.10832365> → <https://ieeexplore.ieee.org/document/10832365/> — 链接可访问（HTTP 202）

- 论文所列链接：<https://proceedings.mlr.press/v267/jia25a.html> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.48550/arXiv.2510.07979> → <https://arxiv.org/abs/2510.07979> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.48550/arXiv.2510.20771> → <https://arxiv.org/abs/2510.20771> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多步迭代延迟与平均速度学习的双重瓶颈

#### 生成路线与延迟瓶颈

文本转语音近年借助扩散与流匹配直接建模连续声学分布，非自回归路线以 F5-TTS 为代表，在文本与参考语音条件下并行生成整句声学表示，省去离散声学词元与显式时长建模，连续值自回归路线以 DiTAR 风格为代表，保留语言模型隐状态与局部声学上下文并用局部扩散模块逐片段细化，天然支持不定长合成与流式扩展，两类路线生成顺序不同，却共享同一延迟瓶颈，即高质量合成需要反复调用去噪或速度网络，每次函数求值都增加耗时，长句或多片段时调用次数进一步累积，原文在非自回归整句精炼与自回归逐片段调用两处均强调该累积效应。

#### 速度场含义与加速对象

流匹配把从标准高斯噪声到真实数据分布的连续轨迹学成速度场，前向过程沿 \(x_{t} = (1 - t)\epsilon + t x_{0}\) 构造路径点，其中 \(t\) 取值于 0 至 1，训练拟合瞬时速度，推理沿该速度场积分完成采样，平均速度把区间两端位移除以区间长度，记作起点状态 \(z_{t}\) 与端点 \(r\) 、 \(t\) 的函数，推理只依赖 \(r\) 不等于 \(t\) 的平均速度，一次大跳跃代替多小步积分，NFE（函数求值次数）因此成为衡量加速的核心对象，减少 NFE 而保持可懂度、说话人相似度与自然度是后续全部对比的前提，训练时间取样与推理采样步数分开理解尤为重要。

现有平均速度方法存在两个可辨瓶颈，其一是以高概率强制学习边界情形，即 \(u\) 在 \(r\) 等于 \(t\) 时等于瞬时速度 \(v\) ，该目标在推理中从未被直接调用，却占用有限参数与训练资源，其二是在全程采用静态时间取样，模型在局部平均速度尚未可靠时就被暴露于大时间跨度，前人研究指出小尺度训练有助于大尺度表现，固定大区间策略与该规律相悖，训练按前向路径取区间学习速度，推理从噪声出发经少数大步合成语音，两者区间尺度与步数并不对称，不可混为一谈。

#### 框架转换与渐进构造

边界与扩展驱动框架把加速重述为渐进构造，不更换主干与全部非时间条件，只把单时间输入 \(t\) 换成双时间输入 \(r\) 与 \(t\) ，教师预测瞬时速度场，学生预测区间平均速度并从教师权重初始化，双时间嵌入沿末维拼接后经线性投影回原维度，且投影初值取对角拼接零矩阵以对齐原单时间嵌入，目标是在相同 3 步预算下超越 SplitMeanFlow，同时大幅低于教师所需的 32 步与 10 步，代价是必须先拥有高保真教师并承担第二阶段蒸馏与自监督训练，后续对比统一对齐预算，避免把不同步数直接混淆，融合权重而非检索外部语音是本文目标构造的本质。

执行过程分为两条目标协同，边界重构先在跨度不超过 0.1 的小区间内取 \(r\) 与 \(t\) 并以均匀分布抽取插值系数确定中间时刻，以教师在两端给出的瞬时速度加权组合重构短区间平均目标并经截断梯度监督学生，动态扩展再以随训练步数增大的上界抽取区间跨度，初期聚焦窄区间而后逐步放宽至全域，学生自预测的两段平均速度按同一权重组合形成自监督目标，两项损失各占一半以抑制大区间漂移，从而实现由局部到全局的学习顺序。

### 双时间接口保留主干与渐进构造总览

BED 的转换原则刻意保持最小，原始生成器以 \(z_t\) 、时间 \(t\) 与条件 \(c\) 为输入预测瞬时速度 \(v\) ，学生以 \(z_t\) 、区间端点 \(r\) 、 \(t\) 与相同 \(c\) 为输入预测平均速度 \(u\) ，其中 \(c\) 在 F5-TTS 中包含文本与参考语音条件，在 DiTAR 风格模型中包含语言模型隐状态、前文连续语音词元与局部声学上下文，文本编码器、说话人或参考编码器、声学历史条件与主干结构全部不变，只有时间嵌入从单个 \(t\) 换成 \(r\) 与 \(t\) 拼接后再经线性投影，推理只需调用 3 次平均速度即可完成合成，无需重写声学流程。

为建立区间拆分与边界极限的直觉，需要先看清平均速度箭头与瞬时速度箭头在同一条弯曲轨迹上的位置关系，下段示意用蓝色长箭头表示两段子区间平均位移，用红色短箭头表示端点处瞬时方向，用灰色虚线表示区间收缩极限，阅读时注意区分 \(r\) 、 \(s\) 、 \(t\) 三个时刻与 \(z_r\) 、 \(z_s\) 、 \(z_t\) 三个状态点的对应关系，避免把瞬时方向误作可直接跳跃的位移。

![原论文 Figure 1：Illustration of average velocity modeling.](/audio-research-portal/images/papers/2612.21896/figure-1-27f0d3abc6afad79.png)

*论文图 1：平均速度区间拆分与边界极限几何示意，蓝色为子区间平均位移，红色为端点瞬时方向（原论文 Figure 1）。*

该示意中黑色曲线为生成轨迹，右下 \(z_t\) 出发的蓝色长箭头标注 \(t-s\) 与 \(u\) 的乘积，中上 \(z_s\) 出发的蓝色长箭头标注 \(s-r\) 与 \(u\) 的乘积，两者首尾相接构成从 \(t\) 到 \(r\) 的大区间位移，右下靠近 \(z_t\) 的两段红色短箭头分别表示 \(v\) 在 \(t\) 与 \(s\) 处的瞬时方向，灰色虚线从左侧 \(z_r\) 指向右中 \(z_r\) 表示 \(r\) 趋近 \(t\) 的极限过程，图下方蓝色等式为区间拆分一致性，红色等式为边界处平均速度退化为瞬时速度加权和，直觉是大区间可由两小区间精确拼接，而极小区间的平均速度可用教师瞬时速度显式重建。

基于上述几何关系，BED 把学习拆成两环，先用边界条件驱动的目标重建显式构造小区间目标，避免把瞬时速度当作逐点监督直接拟合，再用动态时间尺度扩展把取样上界 \(Δt_max\) 随训练步 \(τ\) 从最小跨度 \(Δt_0\) 按斜率 \(α\) 线性扩大至 1.0，形成从局部到全局的课程，总体目标为蒸馏损失与自监督平均流损失的等权求和，权重 \(w_1\) 与 \(w_2\) 均为 0.5，以缓解大区间目标漂移，此处是目标融合而非检索，即用 \(1-λ\) 与 \(λ\) 加权融合两段子区间速度，没有从外部库中检索语音片段。

### 边界重建、课程扩展与投影初始化分工

【教学例子】取一批文本语音对与条件 \(c\) ，设最小区间 \(Δt_0\) 为 0.1 ，先抽取满足 \(0 ≤ t ≤ r ≤ 1\) 且 \(r-t\) 不大于 \(Δt_0\) 的标量端点 \(r\) 与 \(t\) ，再抽取 \(λ\) 服从 0 到 1 均匀分布并令中间点 \(s\) 等于 \((1-λ)t\) 与 \(λr\) 之和，接着抽取标准高斯先验 \(ϵ\) 并按 \((1-t)ϵ\) 与 \(tx\) 之和构造向量状态点 \(z_t\) ，教师在 \(z_t\) 、 \(t\) 、 \(c\) 处输出瞬时速度 \(v_2\) ，经欧拉一步得到 \(z_s\) 等于 \(z_t\) 与 \((s-t)v_2\) 之和，教师再在 \(z_s\) 、 \(s\) 、 \(c\) 处输出 \(v_1\) ，目标写成 \((1-λ)v_1\) 与 \(λv_2\) 之和，学生预测 \(u_θ\) 在 \(z_t\) 、 \(r\) 、 \(t\) 、 \(c\) 处的值并与经停止梯度截断的目标求范数得到蒸馏损失，梯度只更新学生而不回传教师，结果去向是驱动学生快速收敛于短区间动力学。

理解双时间接口如何不改主干，需要对照转换前后时间条件与声学条件的接线方式，下段示意左侧为原始流匹配模型，右侧为 BED 学生模型，中间橙色箭头标注相同主干，注意左侧单时间 \(t\) 与右侧双时间投影 \(proj\) 的位置对应，以及 \(c\) 与 \(z_t\) 两路条件保持不动的汇合点，投影层拼接方式决定训练起点的连续性。

![原论文 Figure 2：Flow matching in TTS and the BED conversion.](/audio-research-portal/images/papers/2612.21896/figure-2-0b0ffe3e707c7a54.png)

*论文图 2：流匹配单时间接口转换为双时间平均速度接口的最小改动示意（原论文 Figure 2）。*

该示意左右各有一个圆角矩形表示流匹配模型，上方三个空心圆表示输出声学表示，下方左侧浅蓝实心圆表示单时间 \(t\) ，右侧浅绿实心圆表示双时间投影 \(proj\) 在 \(r\) 与 \(t\) 上的函数，下方中部三空心圆标注 \(c\) 表示文本、参考或历史等非时间条件，右侧三灰色实心圆标注 \(z_t\) 表示当前流路径状态，转换仅替换时间嵌入分支，主干与条件分支原样保留，投影层把 \(t\) 与 \(r\) 各自嵌入拼接后再经线性映射，初始化取对角拼接零矩阵使初始行为等同于原单时间嵌入，保证训练起点与流匹配一致。

动态扩展阶段不再调用教师，而是用学生自身构造自洽目标，先按均匀分布抽取区间长度 \(Δt\) 使其不超过当前课程上界 \(Δt_max\) ，再取满足 \(r-t\) 等于 \(Δt\) 的端点并同样插入 \(s\) ，学生先后输出 \(u_2\) 与 \(u_1\) ，经 \(z_s\) 连接后形成目标 \((1-λ)u_1\) 与 \(λu_2\) 之和得到自监督损失，同样经停止梯度只更新学生，学生从教师权重初始化，\(t\) 与 \(r\) 嵌入拼接后投影矩阵 \(W\) 初始化为对角矩阵与零矩阵拼接，学生推理不使用 CFG（无分类器引导），教师用固定引导尺度生成目标但原文未披露具体数值，学习率固定为 \(1 \times 10^{-4}\) ，全部非时间通路保持冻结之外的可训练边界即为该双时间生成器。

### 三步预算下客观指标、人工听测与步数选择

评测协议与公平性先行交代，训练采用开源 Emilia 数据集，经转录失败与误分类过滤并限定英文与中文且剔除特殊符号后约 95,000 小时，客观评测采用 Seed-TTS-Eval 基准，含 1,000 条英文样本与 2,000 条中文样本，每条配 3 秒至 20 秒单说话人参考语音与目标文本，指标方向为 WER↓（词错误率，越低越好）、SIM(%)↑（说话人相似度，越高越好）、UTMOS↑（预测自然度，越高越好）、RTF↓（实时率，越低越好），RTF 在相同硬件设置下于测试集平均，英文词错误率用 Whisper-large-v3 计算，中文用 Paraformer-zh 计算，说话人相似度用微调后 WavLM-large 提取嵌入再求余弦相似度并以百分比报告，主对比统一限定 3 步预算。

#### 客观主表与效率预算

下表为客观主表，覆盖 F5-TTS 与 DiTAR 风格流匹配两大家族在相同训练数据下的教师、多步基线、3 步 SplitMeanFlow 与 3 步 BED，列出英文 WER↓、英文 SIM(%)↑、中文 WER↓、中文 SIM(%)↑、UTMOS↑ 与 RTF↓，阅读时注意英文与中文样本量不同，不可跨语种直接平均，RTF 相等时视为相同效率预算下的质量直接对比，UTMOS 为神经代理预测自然度而非人工听测。

| Model | Training Data NFE |  | WER↓SIM(%)↑WER↓SIM(%)↑ | EN |  | ZH | UTMOS↑RTF↓ |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F5-TTS | Emilia | 32 | 1.87 | 67.0 | 1.64 | 76.0 | 3.2089 | 0.170 |
| F5-TTS + SMF | Emilia | 3 | 2.307 | 54.5 | 1.652 | 67.6 | 3.1450 | 0.032 |
| F5-TTS + BED | Emilia | 3 | 2.000 | 58.0 | 1.640 | 68.0 | 3.2000 | 0.032 |
| DiTAR-style FM | Emilia | 10 | 3.22 | 63.4 | 1.289 | 70.4 | 3.20 | 0.224 |
| DiTAR-style FM + SMF | Emilia | 3 | 3.724 | 61.5 | 1.350 | 68.1 | 2.78 | 0.178 |
| DiTAR-style FM + BED | Emilia | 3 | 3.323 | 62.1 | 1.284 | 69.3 | 2.82 | 0.178 |

F5-TTS 家族中教师以 32 步取得英文 WER↓ 为 1.87 与英文 SIM(%)↑ 为 67.0，中文 WER↓ 为 1.64 与中文 SIM(%)↑ 为 76.0，UTMOS↑ 为 3.2089，RTF↓ 为 0.170。换到 3 步对比，F5-TTS 加 SplitMeanFlow 的英文 WER↓ 为 2.307，英文 SIM(%)↑ 为 54.5，F5-TTS 加 BED 的英文 WER↓ 为 2.000，英文 SIM(%)↑ 为 58.0，中文 WER↓ 从 1.652 变为 1.640，中文 SIM(%)↑ 从 67.6 变为 68.0。换指标看，UTMOS↑ 从 3.1450 回升至 3.2000，RTF↓ 同为 0.032 时视为相同预算直接比质量。

DiTAR 风格中教师以 10 步取得英文 WER↓ 为 3.22 与英文 SIM(%)↑ 为 63.4，中文 WER↓ 为 1.289 与中文 SIM(%)↑ 为 70.4，UTMOS↑ 为 3.20，RTF↓ 为 0.224。换到 3 步对比，DiTAR 风格加 SplitMeanFlow 的英文 WER↓ 为 3.724，英文 SIM(%)↑ 为 61.5，DiTAR 风格加 BED 的英文 WER↓ 为 3.323，英文 SIM(%)↑ 为 62.1，中文 WER↓ 从 1.350 降至 1.284，中文 SIM(%)↑ 从 68.1 升至 69.3。换指标看，UTMOS↑ 从 2.78 升至 2.82，RTF↓ 同为 0.178 时同样直接比质量。未胜出项是 BED 仍未追平教师，例如 F5-TTS 加 BED 的英文 SIM(%)↑ 为 58.0，低于教师 67.0，DiTAR 加 BED 的 UTMOS↑ 为 2.82，低于教师 3.20，说明 3 步大幅降耗但留有质量缺口。

#### 人工听测与步数选择

下表为 DiTAR 风格下人工主观评测，含教师、SplitMeanFlow 与 BED 在英文与中文上的 N-MOS（自然度平均意见分）与 S-MOS（说话人相似度平均意见分），量表为 5 分制，由 10 名评分者每人听 15 个随机样本得到，阅读时注意这是人工感知而非神经代理分数，分母为评分者与样本的联合平均，F5-TTS 分支未报告人工听测，不可据此推断其主观表现。

| Method | EN N-MOS S-MOS N-MOS S-MOS |  | ZH |  |
| --- | --- | --- | --- | --- |
| Teacher model | 3.80 | 3.88 | 3.77 | 3.84 |
| SplitMeanFlow | 3.63 | 3.65 | 3.54 | 3.68 |
| BED | 3.68 | 3.77 | 3.74 | 3.78 |

教师在英文 N-MOS 为 3.80，英文 S-MOS 为 3.88，中文 N-MOS 为 3.77，中文 S-MOS 为 3.84。换到对比方法，SplitMeanFlow 在英文 N-MOS 为 3.63，英文 S-MOS 为 3.65，中文 N-MOS 为 3.54，中文 S-MOS 为 3.68，BED 在英文 N-MOS 为 3.68，英文 S-MOS 为 3.77，中文 N-MOS 为 3.74，中文 S-MOS 为 3.78。换指标看，BED 在四格主观分上均高于 SplitMeanFlow，且中文 N-MOS 3.74 与教师 3.77 的差距较小，剩余差距在大幅减少采样步数的前提下属于温和代价，宏平均与按样本合并在此体现为先对每条样本求人工打分再跨样本与评分者平均，不同学科样本量差异已在分语种报告中隔离。

为确定 3 步是否为合理的质量效率平衡点，需要观察采样步数从 1 增至 8 时质量曲线的饱和位置，下段左子图为英文 WER 随步数变化，纵轴刻度为 0 至 1 的比例值，轴题标为 WER(%)，右子图为 SIM 随步数变化，图例含教师模型与 BED 两条曲线，阅读时注意左纵轴为比例值而非百分数刻度，右纵轴为 SIM，横轴均为 NFE，教师与 BED 在少步区的起点差异是判断加速价值的关键。

![原论文 Figure 3：English WER (left) and Speaker Similarity (right) versus NFE under the DiTAR-style Flow Matching…](/audio-research-portal/images/papers/2612.21896/figure-3-75155b84abd703ed.png)

*论文图 3：DiTAR 风格下英文词错误率与说话人相似度随采样步数的变化（原论文 Figure 3）。*

左子图中教师模型曲线在 NFE 为 1 时处于纵轴顶端附近约 1.0（即 100%），在 NFE 为 2 时陡降至约 0.5（即 50%），在 NFE 为 3 时降至低位并在 4 步后保持平稳，BED 曲线在 NFE 为 1 至 8 全程处于低位且变化平缓，右子图中教师模型曲线在 NFE 为 1 时接近于 0，在 NFE 为 2 时升至约 0.3，在 NFE 为 3 时升至约 0.5 并随后趋平，BED 曲线在 NFE 为 1 时已达约 0.4，在 NFE 为 2 时升至约 0.6 并在 3 步后与教师曲线接近重合，表明 3 步后继续增加步数的增益有限，主对比取 NFE 为 3 具有充分前提，代价是 1 步时教师完全不可用而 BED 仍可用。

### 短区间重建与课程扩展的消融及训练动态

消融在 DiTAR 风格流匹配模型上隔离两组件贡献，完整 BED 的英文 WER↓ 为 3.323，英文 SIM(%)↑ 为 62.1，中文 WER↓ 为 1.284，中文 SIM(%)↑ 为 69.3，UTMOS↑ 为 2.82。去掉边界重建后英文 WER↓ 升至 3.581，英文 SIM(%)↑ 降至 61.7，中文 WER↓ 升至 1.341，中文 SIM(%)↑ 降至 68.6，UTMOS↑ 微降至 2.81，说明短区间显式重建提供了更强的初始化。去掉课程扩展后英文 WER↓ 升至 3.542，中文 WER↓ 升至 1.338，中文 SIM(%)↑ 降至 69.0，英文 SIM(%)↑ 保持 62.1 与完整配置相等，UTMOS↑ 保持 2.82 与完整配置相等，相等时视为该指标上未产生差异，需结合词错误率判断联合效果，完整配置在三指标平衡上最优。

为观察两组件在训练过程中的稳定性，需要对照训练步数从 40,000 至 120,000 的误差轨迹，下段左子图为英文 WER(%) 随步数变化，右子图为中文 CER(%)（字错误率，越低越好）随步数变化，图例含 SplitMeanFlow、BED、去除边界重建与去除课程扩展 4 条曲线，注意区分左纵轴 WER(%) 与右纵轴 CER(%) 的量纲差异，训练时间方向上的早晚对比与推理步数选择相互独立。原文正文将右面板称为中文 WER，但右子图纵轴标为 CER(%)，两者说法不一致，本文按纵轴 CER(%) 解读右面板为字错误率。

![原论文 Figure 4：Training dynamics of English WER (left) and Chinese WER (right) under the DiTAR-style Flow…](/audio-research-portal/images/papers/2612.21896/figure-4-a345fd7a5d0203dc.png)

*论文图 4：DiTAR 风格下英文 WER 与中文 CER 随训练步数的误差轨迹（原论文 Figure 4）。*

左子图中 SplitMeanFlow 曲线在 40,000 步条件下处于最高点约 4.2%，随后在 60,000 步跌至约 3.7%，BED 曲线在 40,000 步至 120,000 步全程处于最低一侧并在 80,000 步附近保持约 3.3%，去除边界重建曲线在 100,000 步后回升至约 3.67%，右子图中纵轴为 CER(%)，BED 曲线在 80,000 步条件下达到局部最低约 1.28%，而 SplitMeanFlow 曲线在 60,000 步与 120,000 步处于相对高位，表明边界重建改善短区间监督可靠性，课程扩展稳定大区间扩展，两者合用最早达到低误差，方差与置信区间原文未披露，不可据波动断言显著性。

综合看，边界重建隔离的是短区间目标质量，课程扩展隔离的是从局部到全局的时序跨度，两者缺一都会使英文 WER↓ 与中文 WER↓ 回升，完整 BED 在 WER↓、SIM(%)↑ 与 UTMOS↑ 上取得最佳平衡，例外是去除课程扩展后英文 SIM(%)↑ 与 UTMOS↑ 与完整配置相等，说明该消融未在相似度与自然度代理指标上造成损失，缺失的对照是方差、置信区间与失效案例分析，原文未系统报告未胜出样本的分布，复现时应补充分组误差分析。

### 假设边界、未验证条件与复现前提

#### 结论成立的显式条件

BED 的结论依赖若干明确假设，教师为高保真流匹配模型且时间 \(t\) 取值于 0 至 1，最小区间 \(\Delta t_{0}\) 为 0.1，损失权重 \(w_{1}\) 与 \(w_{2}\) 均为 0.5，学生从教师初始化且投影层以对角拼接零矩阵起步，训练数据限定为 Emilia 过滤后的约 95k 小时英文与中文语音，评测限定为 Seed-TTS-Eval 的 1,000 个英文样本与 2,000 个普通话样本，结论仅在该英文与中文范围内成立，标准扩散或去噪扩散概率模型后端尚未验证，原文结论亦指出将其扩展至该类后端是未来方向，不可把 3 步结论直接外推至其他噪声调度或采样器。

在接口层面，BED 只改时间接口而不改主干与非时间条件，原始生成器记为对瞬时速度的预测，学生则预测从 \(t\) 到 \(r\) 区间的平均速度，非自回归分支保留文本与参考语音条件，自回归分支保留语言模型隐状态与局部声学上下文，原文以 F5-TTS 与 DiTAR 风格流匹配模型为载体验证该转换，两种载体均从对应教师初始化并保持文本编码器与声学条件通路不变，因此结论依赖该最小改动前提，任何改动主干或条件编码方式的做法均超出本次验证范围。

#### 尚未验证的部署边界

未验证的部署条件较多，音频信号规格如采样率、帧长、步长、码率、通道数与特征维度原文未披露，1 秒输入的张量形状与帧率变化因此无法逐模块核算，只能追踪条件分支与状态向量 \(z_{t}\) 的逻辑流向，自回归分支虽天然支持流式但原文未做分块流式与缓存评测，RTF（实时率）仅在相同硬件下平均而未披露硬件型号与显存占用，F5-TTS 分支无人工听测，人工听测仅在 DiTAR 风格分支以 10 名评分者各听 15 个随机样本给出自然度与相似度，噪声、长句与跨语种泛化亦未覆盖，温度等缺值原文未给，不可按惯例补充。

客观评测口径同样构成边界，英文词错率以 Whisper-large-v3 转写计算，中文词错率以 Paraformer-zh 转写计算，说话人相似度以微调后 WavLM-large 提取嵌入并计算余弦相似度且以百分比呈现，UTMOS（自动平均意见分预测）衡量感知自然度，实时率在相同硬件下于评测集取平均，参考语音限定为 3 秒至 20 秒的单说话人片段，上述任一环节更换识别器或嵌入模型都会改变数值口径，不可直接跨文比较。

#### 效率权衡与复现前提

工程选型上，3 步是在 NFE 为 1 至 8 曲线趋平后取的质量效率平衡点，继续增步增益有限，减少至 1 步时教师退化严重而 BED 仍可用，但与教师仍有差距，复现前提是实现双时间嵌入拼接投影与两阶段损失并固定学习率为 1 × 10^{-4}，教师以固定无分类器引导尺度产生瞬时目标而学生侧不使用该引导，原文未披露代码、权重下载与可直接运行系统的状态，所给材料仅见第三方文献链接，未见附录与演示页面，若未来出现演示，应对照已有模型试听自然度与相似度而不预设听感结论。

两阶段损失的执行顺序亦是复现前提，边界条件驱动目标重建先在满足 \(r - t \le \Delta t_{0}\) 的窄区间内采样 \(r\) 与 \(t\)，再从均匀分布抽取 \(\lambda\) 确定中间时刻 \(s\)，由含噪起点构造 \(z_{t}\) 并依次调用教师得到两个瞬时速度后加权为短区间目标，动态时间尺度扩展再按随训练步数增大的上界抽取区间并用学生自身两段平均速度自举目标，两类损失以相等权重相加，任一阶段缺失都会使长区间目标漂移，不可只复现其一。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与特征维度，DiTAR 风格分支提及因果变分自编码器处理音频为连续隐序列但未给帧率与维度，F5-TTS 分支未给声谱参数，推理均以 3 步完成合成，教师分别为 32 步与 10 步，前瞻延迟以外延迟未披露。
- **训练与评测数据**：训练采用开源 Emilia 数据集，经转录失败与误分类过滤并限定英文与中文且剔除特殊符号后约 95,000 小时，评测采用 Seed-TTS-Eval 基准，含 1,000 条英文样本与 2,000 条中文样本，每条配 3 秒至 20 秒单说话人参考语音与目标文本，客观指标含 WER↓、SIM(%)↑、UTMOS↑ 与 RTF↓，主观指标为 5 分制自然度与相似度平均意见分。
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号与数量、训练总步数与总耗时，图示训练动态覆盖 40,000 至 120,000 步区间但未说明单步时长与显存占用，RTF 在相同硬件设置下于测试集平均但未给出具体硬件型号，无法据此推算整批耗时与单条时延的换算关系。
- **核心超参数与配置**：第二阶段平均速度训练学习率固定为 \(1 \times 10^{-4}\)，最小区间 \(Δt_0\) 为 0.1，课程上界按 \(Δt_max\) 随训练步线性扩展至 1.0，损失权重 \(w_1\) 与 \(w_2\) 均为 0.5，学生不使用无分类器引导，教师使用固定引导尺度但原文未披露具体数值，投影层采用对角拼接零矩阵初始化。
- **推理速度与部署开销**：F5-TTS 教师需 32 步 RTF↓ 为 0.170，3 步 SplitMeanFlow 与 3 步 BED 的 RTF↓ 同为 0.032，DiTAR 风格教师需 10 步 RTF↓ 为 0.224，3 步两方法的 RTF↓ 同为 0.178，RTF↓ 越低越好，UTMOS↑ 越高越好，当 RTF↓ 相等时视为相同预算下直接比较质量，NFE 增至 8 步后增益有限故主对比取 3 步，显存与吞吐原文未披露。
- **开源产物与协议状态**：原文未披露代码、权重、数据处理脚本与演示页面的公开状态，所给材料仅见第三方文献链接，未见作者资源可直接运行的说明，无法确认是否开源、是否提供下载或是否可直接运行，复现需按文中第二阶段训练描述自行实现双时间接口与两阶段损失。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21896v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同为 3 步时 F5-TTS 英文 WER 由 2.307 降至 2.000，英文 SIM 由 54.5 升至 58.0，UTMOS 由 3.1450 升至 3.2000 且 RTF 同为 0.032。

- 核心优势：DiTAR 风格 3 步下 BED 中英文 WER 与双语 SIM 及 UTMOS 均优于同预算 SplitMeanFlow，RTF 同为 0.178 而教师为 0.224。

- 核心优势：直接消融显示完整 BED 中英文 WER 同时低于去 BTR 与去 DTE 变体，但英文 SIM 与 UTMOS 与去 DTE 并列并非全面领先。

- 主要短板：教师英文与相似度仍领先 BED，F5-TTS 无人工听测仅以 UTMOS 代理不能代替真人感知结论。

- 主要短板：加速对比仅隔离 SplitMeanFlow 未隔离一致性模型与 Shortcut，听测仅 10 人各 15 样本缺置信区间与盲测说明。

- 主要短板：扩展速率 α 与教师引导强度等关键训练配置未说明，且原文 λ 定义与图 1 边界方程排版错乱需按算法反推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
