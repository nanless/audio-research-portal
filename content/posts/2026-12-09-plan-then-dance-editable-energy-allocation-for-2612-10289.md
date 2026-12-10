---
title: "Plan, Then Dance: Editable Energy Allocation for Music-Driven Dance Generation"
date: 2026-12-09
draft: false
tags: [音乐驱动演奏动作生成, 扩散模型, Transformer, 主观评测]
categories: [论文速递]
description: "针对舞蹈生成能量不足且不可控的问题，EnergyDance 用关节旋转能量计划先定分配再生成动作，在 FineDance 上把动力学 FID 从 29.73 降到 12.35 并达到真舞 90% 的位置能量，代价是大幅加能量时打滑仍上升且躯干跟随较差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10289"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先定能量再编动作：可编辑能量分配的音乐舞蹈生成"
paper_digest_original_title: "Plan, Then Dance: Editable Energy Allocation for Music-Driven Dance Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10289v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10289v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10289v1.pdf"
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对舞蹈生成能量不足且不可控的问题，EnergyDance 用关节旋转能量计划先定分配再生成动作，在 FineDance 上把动力学 FID 从 29.73 降到 12.35 并达到真舞 90% 的位置能量，代价是大幅加能量时打滑仍上升且躯干跟随较差。"
paper_digest_reader_sections: [{"heading":"舞蹈为何又小又平：隐式能量分配的不足与失衡","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先规划能量再生成动作：EnergyDance 双阶段总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"旋转能量计划与统一能量规划器：从关节到预算","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"计划调制生成器与兼容根节点层：跟随计划且不打滑","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"默认生成更接近真舞：质量、多样性与能量还原","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"计划、跟随目标与根节点协调各自贡献了什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"能量上来后的代价与可编辑边界：打滑、近似跟随与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tohoku University"],"name":"Yangyang Cai"},{"affiliations":["Tohoku University"],"name":"Yifei Zhu"},{"affiliations":["The University of Hong Kong"],"name":"Mingyi Shi"},{"affiliations":["Tohoku University"],"name":"Miao Cheng"},{"affiliations":["The University of Hong Kong"],"name":"Taku Komura"},{"affiliations":["Tohoku University"],"name":"Yoshifumi Kitamura"}]
paper_digest_abstract_sha256: "b977611d9614c3952bd659694386eea7c5e320819dee92434250fe31cfbf62ce"
paper_digest_sidecars: {"citation.bib":{"sha256":"118133dd61d90eca506c7352b6959eb4c4550b86737b43cb1df6dcc4f52760c7","url":"/audio-research-portal/client/papers/2026-12-09/2612-10289/citation.bib"},"citation.json":{"sha256":"0b539b2d182ed9eca2aceef54d80b549e498f834785634ae5236011a73433a71","url":"/audio-research-portal/client/papers/2026-12-09/2612-10289/citation.json"},"citation.ris":{"sha256":"2664366d9ee6509bb74711793254ac3aed6df0d3c97a972162b52f5d7a17eadd","url":"/audio-research-portal/client/papers/2026-12-09/2612-10289/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"30b8b34ad2a100b3b488b39e1d1b1481f37c040aad7d7bc14766cf5cd661f745","url":"/audio-research-portal/client/papers/2026-12-09/2612-10289/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "55d2f2047b25fc678e66f2ec79a667f9f339a54030b0f663becd06094f65f4ca"
paper_digest_api_reader_plan_sha256: "bd9160f0da772138fa4e21e10d7e24a0f78d324869af78c8259f5523a3c98cdd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c498d171632d5f4ee4f75672bfb494755226a6c7c12c51e45f2cc3d776ea51b4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "a476fc9c3e2cbdeef7510dc17dfe5cf44b9ec134cb7fdc3918b052f1317df35a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "491f64f86b806e97e4e12d4d5616df70e331d8b27fe752e4e3f80a6d1602fe72"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2f035a3196452e95c6fcd770cce9aa754904c275a2b180c20f2c1b54dd7d8f1a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 先定能量再编动作：可编辑能量分配的音乐舞蹈生成

> 英文题目：*[Plan, Then Dance: Editable Energy Allocation for Music-Driven Dance Generation](https://arxiv.org/abs/2612.10289v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 8.1/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.2/10


## 👥 作者与机构

- Yangyang Cai：Tohoku University
- Yifei Zhu：Tohoku University
- Mingyi Shi：The University of Hong Kong
- Miao Cheng：Tohoku University
- Taku Komura：The University of Hong Kong
- Yoshifumi Kitamura：Tohoku University

## 📌 核心摘要

**问题与瓶颈：** 音乐驱动舞蹈生成以音乐音频与流派标签为输入，输出人体运动序列，本文采用 30 fps 下 22 个 SMPL 局部关节旋转加根平移与足触通道表示。现有跨模态 Transformer、编舞记忆与扩散路线把能量分配与动作选择耦合在一起隐式求解，没有事先决定各身体部位在各时段用多少能量。实测在 FineDance 上生成舞蹈的位置能量仅为真实舞蹈的 0.29-0.79，且身体部位间分布失真，歌曲内起伏仅为真实的 0.58-0.69。放大无分类器引导权重虽能整体加能量，却同时破坏部位比例并增加足部滑步，而关节或关键帧约束又要求用户提前指定具体姿态，无法表达手臂多用力或某段落收住这类请求。

**核心思路与方法架构：** 与最接近的 EDGE、Lodge 等直接由音乐去噪动作的基线相比，本文增量是先采样可编辑的关节级能量计划，再由生成器实现计划，动作选择仍留给生成器。对一条 5 s 窗输入，30 fps 下共 150 帧，计划按每 15 帧即 0.5 s 切分为 10 段，对 20 个有效关节计算对数旋转能量，形成 10×20 矩阵 \(E_{k,j}\)，再可加总为躯干、手臂、腿部与全身在段落或整曲上的预算。能量规划器 Energy Planner 用 4 层 256 维 Transformer 去噪器对带噪计划去噪，另用 2 层 Transformer 把逐帧音乐与流派编码为每段 1 个 token，与给定条目、预算及掩码融合后预测干净计划，并在每步去噪后经预算投影满足已给条目与部位预算。计划调制生成器 Plan-Modulated Generator 为带音乐交叉注意力的 Transformer 解码器，在每去噪步以 FiLM 注入归一化计划，并在解码后经可微兼容根层 Compatible-Root Layer 依据腿部运动与足支撑权重修正水平根位移，保持旋转不变，全曲以 5 s 窗、2.5 s 跳距重叠生成并用 50 步 DDIM 采样。

**关键实验与核心代价：** 在 FineDance 默认生成中，EnergyDance 的动力学 Fréchet Inception Distance（FIDk，越低越好 ↓）为 12.35，低于最强基线 FlowerDance 的 29.73，降幅超过一半，几何 FID（FIDg ↓）为 12.06，也低于 MEGADance 的 13.02。位置能量达到真实舞蹈的 0.90，高于三个近期基线的至多 0.79，歌曲内起伏达到真实的 0.82，高于基线的 0.58-0.69，且多样性 Divk 9.97 与 Divg 7.30 均为最接近真实 9.94 与 7.54 的结果。代价方面足部滑步率（FSR，越低越好 ↓）为 0.084，高于 Lodge 的 0.028，拍节对齐分（BAS，越高越好 ↑）为 0.217，介于真实 0.201 与三个近期基线 0.226-0.232 之间，但 40 人成对评测中音乐匹配偏好仍以 0.57、0.73、0.61 胜过三个基线。消融显示计划与跟随目标互补，缺一则能量或起伏回落，而全身计划加倍时以 FSR 0.140 实现 1.65 倍旋转能量，优于引导权重 w=3 时 1.34 倍能量对应 FSR 0.201 的代价。

**适用边界与深读导览：** 结论在 FineDance 7.7 小时光学动捕与 AIST++ 5.2 小时街舞测试集上成立，依赖音乐与流派条件，未覆盖无音乐即兴或长时编舞部署，也未实测延迟与吞吐。编辑仅近似跟随，需按幂律校准，躯干目标 2 倍时仅 51-52%样本落在 20%误差内，大幅加能量时滑步仍快于真实随能量上升的速度，默认生成中 85%滑步帧来自地面上快速移动的足部。建议对照计划采样与实现是否互补、兼容根层是否在训练中穿梯、旋转计划相对位置计划为何更易规划这三处权衡来阅读后文。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 舞蹈为何又小又平：隐式能量分配的不足与失衡

编舞时，同样的音乐可以用很小或很大的能量跳，可以把能量放在手臂或腿部，也可以在一个乐段逐渐加强或始终收敛。编舞者可以说手臂多一点、腿部不变、某一段少一点，而不必指定任何姿态。因此，舞蹈生成器除了选择动作，还必须决定在何时、身体何处、用多少量去运动，原文把这个决定称为能量分配。

已有音乐到舞蹈路线把这个决定和动作选择混在一起隐式解决。从跨模态变换器与编舞记忆，到 EDGE 的分窗去噪拼接、Lodge 的稀疏关键动作规划、MEGADance 的风格专家与 FlowerDance 的高效生成，节拍对齐与风格感知都在进步，但都没有显式规划身体与时间上的能量。在 FineDance 上，受评生成器仅达到真舞位置能量的 0.29 到 0.79，且各部位比例失真，song 内起伏仅为真舞的 0.58 到 0.69。

已有的增强手段也不能表达按部位与按乐段的请求。增大无分类器引导权重会让全身同时变大，并增加脚部打滑，把腿部拉到 1.06 时手臂已到 1.32，且几何 FID 从 17.74 升到 44.71。关节或关键帧约束则要求用户提前定好具体动作，无法表达手臂多一点或某一段少一点这类不指定姿态的意图。

本文任务的输入是音乐 \(\mathbf{m}\) 与风格 \(g\)，外加可选的粗预算 \(B\) 或细粒度计划编辑，输出是 SMPL 人体动作序列。评测统一落在关节位置上，比较动力学与几何学质量、多样性、打滑率、节拍分数，以及位置能量与起伏相对真舞的比例。核心矛盾是音乐允许多种合理分配，但生成器必须先做出可采样、可编辑、可检验的分配，再决定具体动作。

### 先规划能量再生成动作：EnergyDance 双阶段总览

与最近基线相比，EnergyDance 的实质增量是把能量分配显式提前。与 EDGE 直接从音乐去噪旋转窗不同，它先采样关节级能量计划，再以计划为条件生成动作。与 Lodge 先规划高动能稀疏关键动作不同，它的计划只规定每个关节动多少，不规定具体动作。保留的是变换器扩散主干与重叠窗长序列拼接，替换的是隐式分配，新增的是统一能量规划器、计划调制生成器与兼容根节点层。

信号规格上，生成器沿用 EDGE 归一化表示。每帧含 22 个 SMPL 局部旋转的 6D 形式、根节点平移与 4 通道脚触标签，在 30 fps 下 5 s 窗含 150 帧。能量计划按 0.5 s 分段，段长 \(S\) 为 15 帧，与 FineDance 音乐中位节拍间隔相当。每窗得到 10 x 20 的计划，20 为去除脚趾后保留骨盆的有效关节数。

以 1 s 输入样本贯穿张量流为例，1 s 对应 30 帧，即 2 个能量段。第一步，音乐与风格被编码并池化为每段 1 个令牌，与加噪计划拼接进入 4 层规划器，输出 2 x 20 的干净计划。第二步，该计划按帧广播到 30 个动作令牌，经两条零初始化通路注入解码器，每去噪步都可见。第三步，解码器输出含旋转与根节点步长的 30 帧动作，经兼容根节点层修正水平根节点后，再由计划算子读回 2 x 20 的输出计划用于比对。

上述分工可用全概率分解表达，设条件 \(c\) 为音乐与风格，动作 \(X\) 经计划算子得到计划 \(E\)，规划器建模计划分布，生成器建模给定计划的动作分布。

\[p(X\mid c)=\int p(X\mid E,c)\,p(E\mid c)\,dE.\]

该式直觉是把多峰性分开，音乐到计划保留一对多，计划到动作保留多对一。极端下，若计划分布坍缩为单点，编辑能力消失，若生成器忽略计划，分解退化为隐式模型。下游上，规划器与生成器均为预测干净样本的扩散模型，都用真值计划训练，推理时生成器接受采样计划、预算补全计划或直接编辑计划。全曲用 5 s 窗、2.5 s 跳步重叠生成，每去噪步复制后半窗到下一窗前半窗，最后对根节点线性交叉淡化、对旋转球面插值，默认用 50 步 DDIM 采样。

### 旋转能量计划与统一能量规划器：从关节到预算

计划需要与姿态解耦且无需标注。每关节局部旋转 \(R_{j}\) 被拆为慢参考姿态 \(P_{j}\) 与动态部分 \(\mathbf{d}_{j}\)，前者是 6D 旋转经 30 帧标准差高斯滤波再正交化得到，后者是相对旋转的对数映射。对 \(\mathbf{d}_{j}\) 求导再经 1.5 帧高斯平滑，得到单位为弧度每秒的动态速率 \(\mathbf{u}_{j}\)。该设计让每个关节权重相等，不引入质量与惯量。

\[E_{k,j}=\log\left(S^{-1}\sum_{t\in k}\|\mathbf{u}_{j}(t)\|^{2}+\epsilon\right),\quad\epsilon=10^{-4}.\]

该式目标是第 \(k\) 段第 \(j\) 个关节的对数旋转能量，\(S\) 为 15，\(\epsilon\) 为 \(10^{-4}\)。物理直觉是段内角速度平方均值的对数，动得越快值越大。对数压缩让大小能量可比，\(\epsilon\) 避免静止时取对数发散。极端下，全静止接近 \(\log \epsilon\)，高频抖动会虚增能量，因此后续跟随目标另加低通。输出的 10 x 20 矩阵直接作为规划目标与生成条件，不固定姿态、方向、相位与根节点平移。

预算是计划在对数线性尺度上的求和。六组为全身、含骨盆与头的躯干、左臂、右臂、左腿与右腿。采样计划的预算即默认预算，只改连续多段的预算即编辑一个乐段，其余保持默认。预算请求只定组总量，不管组内如何分，计划编辑则直接改分项。

\[B_{k,G}=\log\left(\sum_{j\in G}(e^{E_{k,j}}-\epsilon)+\epsilon\right).\]

该式把组内各关节线性能量减去 \(\epsilon\) 后求和再取对数，\(B_{k,G}\) 为组预算。直觉是能量可加只在线性域成立，对数域直接相加会失真。极端下，若组内给定项已占满预算，剩余关节被同比例缩小，若预算不可行则投影尽力满足。下游上，投影在每去噪步把干净计划估计拉回给定分项与预算，部位预算先满足，全身预算再由无自有预算的部位分担，每窗复用前一窗后 5 段作历史，保证全曲每段只有一套值。

规划器用一个补全模型统一采样与补全。4 层 256 维变换器去噪器处理 10 x 20 计划，音乐与风格经 2 层编码后池化为每段 1 个令牌，再与加噪计划、给定分项与预算及其掩码、段位置与扩散时间融合。训练时从真值计划随机抽条件，前半窗以 0.5 概率作历史，全窗以 0.2 概率抽关节集合再以 0.3 选关节，每组预算以 0.3 概率独立给定，损失为未给定分项的干净计划均方误差。教学例子须标出，例如请求腿部加倍而其余保持默认，投影先满足腿部预算，全身预算再分配给其余部位。

### 计划调制生成器与兼容根节点层：跟随计划且不打滑

生成器用带音乐交叉注意力的变换器解码器。归一化计划 \(\bar{E}\) 搭配标志 \(b\)，给定为 1、丢弃为 0，训练以 0.1 概率丢弃以支持无条件分支。两条零初始化通路分别加到动作令牌与每层 FiLM 的条件向量，风格走独立通路，计划在每个去噪步都可用。训练含动作重建、速度、世界坐标正向运动学位置与速度、静止脚损失，外加计划跟随目标。

\[\mathcal{L}_{\rm follow}=\|f_{6}(\hat{X})-f_{6}(X)\|_{2}^{2},\]

该式约束生成动作 \(\hat{X}\) 与真值 \(X\) 在滤波计划算子 \(f_{6}\) 下的平方误差。\(f_{6}\) 在动态部分加了 5 Hz 以下全通、7 Hz 以上全阻的低通，避免靠高频抖动刷能量。仅当给定真值计划且处于 1,000 步中最低噪声的 300 步时施加，此时预测动作较清晰。极端下，若全程强加，早期模糊预测会被迫拟合细节，若完全不加，生成器会忽略每乐段目标。下游梯度推动生成器达到各段目标，与世界坐标损失共同训练，且损失看到的是经根节点层协调后的动作。

计划不管根节点平移，若腿动而根节点不配合，支撑脚会打滑。对每只脚的踝与趾，记根节点固定时预测旋转引起的水平位移为 \(\Delta \mathbf{q}_{p}\)，预测水平根节点步长为 \(\hat{\mathbf{v}}\)，支撑权重 \(w_{p}\) 在低速贴地时近 1，速度从 0.25 米每秒升至 0.5 米每秒或离地时衰减到 0。记 \(W\) 为权重和，\(\alpha\) 为综合支撑强度。

\[\begin{aligned} \displaystyle\mathbf{v}^{*}=\arg\min_{\mathbf{v}} \displaystyle\frac{\alpha}{W}\sum_{p}w_{p}\|\mathbf{v}+\Delta\mathbf{q}_{p}\|^{2} \\ \displaystyle+(1-\alpha)\|\mathbf{v}-\hat{\mathbf{v}}\|^{2} \\ \displaystyle= \displaystyle-\alpha\frac{\sum_{p}w_{p}\Delta\mathbf{q}_{p}}{W}+(1-\alpha)\hat{\mathbf{v}}, \end{aligned}\]

该式在尽量让支撑点静止与尽量保留预测步长之间加权折中。直觉是支撑强时根节点去补偿腿部位移，支撑弱时保留原预测。极端下，\(W\) 为 0 则保留 \(\hat{\mathbf{v}}\)，全支撑则完全抵消加权位移。该层只改水平根节点平移，不改旋转及其旋转能量，执行两次以便第一次减速的脚在第二次被支撑。梯度经 \(\Delta \mathbf{q}_{p}\) 到达腿部旋转，不经支撑权重，训练与推理都使用。全曲仍用重叠窗与交叉淡化拼接，同一首歌共用同一 song 级计划。

### 默认生成更接近真舞：质量、多样性与能量还原

评测协议与公平性前提集中在此。FineDance 为 7.7 小时 30 fps 光学动捕共 16 种风格，AIST++ 为 5.2 小时 60 fps 街舞共 10 种风格。FID 度量动作质量越低越好，多样性 Div 以接近真值为好，打滑率 FSR 越低越好，节拍分数 BAS 越高越好。与真值及各方法的比较统一在关节位置上，位置能量为 22 个关节相对根节点的速度平方，song 内起伏为 4 s 窗对数功率标准差相对真舞的比例。默认生成无用户请求，规划器与生成器均用 50 步 DDIM，生成器音乐引导权重 \(w\) 为 1 且前半程从 0 线性上升。

#### FineDance 质量与多样性

下表为 FineDance 精简子表，保留真值、近期三基线与本文方法，列出动力学与几何学 FID、打滑率、多样性与节拍分数，原文完整 Table 1 另含 FACT、MNET、Bailando、EDGE 与 FineNet 行，本精简表未列出。

| Method | FIDk↓ | FIDg↓ | FSR↓ | Divk | BAS↑ |
| --- | --- | --- | --- | --- | --- |
| Ground Truth | – | – | 0.062 | 9.94 | 0.201 |
| Lodge [10] | 50.00 | 35.52 | 0.028 | 5.67 | 0.226 |
| MEGADance [28] | 50.00 | 13.02 | 0.243 | 6.23 | 0.226 |
| FlowerDance [29] | 29.73 | 19.59 | 0.147 | 8.42 | 0.232 |
| EnergyDance (ours) | 12.35 | 12.06 | 0.084 | 9.97 | 0.217 |

在本展示行中，EnergyDance 的动力学 FID 为 12.35，约为 FlowerDance 的 29.73 的一半以下，几何 FID 为 12.06，为展示列最低。多样性 9.97 与 7.30 分别最接近真值的 9.94 与 7.54。打滑率为 0.084，高于 Lodge 的 0.028，但后文分部位能量显示 Lodge 腿部严重不足。节拍分数为 0.217，介于真值 0.201 与三基线的 0.226 到 0.232 之间，用户研究仍更偏好本文方法的音乐匹配。

下图导读 30 字以上，横轴为位置能量相对真舞，纵轴为 song 内起伏相对真舞，星形为真舞，每点为一种方法的一个部位，不同符号区分躯干与四肢。

[![原论文 Figure 1：Current dance generators move too little, distort the distribution of energy over the body, and…](https://arxiv.org/html/2612.10289v1/energy_map.svg)](https://arxiv.org/html/2612.10289v1/energy_map.svg)

*论文图 1：各方法分部位位置能量与 song 内起伏相对真舞的散点，真舞为顶部星形（原论文 Figure 1）。*

像素中 EnergyDance 的多部位点聚在右上靠近星形，起伏约 0.8，能量约 0.8 到 1.0。MEGADance 居中，Lodge 横向拉得很开，手臂点靠右而腿部点靠左，FlowerDance 整体偏左下。这说明本文方法同时改善了总量与部位分布，而对照方法存在总量不足或分布失衡，不可把不同峰值位置的曲线合并为全面高于。

#### 跨数据集与分部位能量

下表为 AIST++ 精简子表，保留真值、Bailando、Lodge、FlowerDance 与本文方法，原文完整 Table 2 另含 DanceNet、FACT 与 EDGE 行，本精简表未列出。

| Method | FIDk↓ | FIDg↓ | BAS↑ |
| --- | --- | --- | --- |
| Ground Truth | – | – | 0.237 |
| Bailando [19] | 28.16 | 9.62 | 0.233 |
| Lodge [10] | 37.09 | 18.79 | 0.242 |
| FlowerDance [29] | 20.50 | 15.75 | 0.227 |
| EnergyDance (ours) | 18.79 | 14.10 | 0.251 |

在本展示行中，EnergyDance 动力学 FID 为 18.79，为最低，节拍分数为 0.251，为最高，动力学多样性 7.93 最接近真值 8.19。未胜出项是几何 FID，Bailando 为 9.62，优于本文方法的 14.10，说明跨数据集优势并非每列全胜。

下表为 FineDance 分部位位置能量相对真舞的精简子表，保留全身、躯干、左臂、左腿与右腿列，原文完整 Table 3 另含右臂列，本精简表未列出。

| Method | Whole | Torso | L arm | L leg | R leg |
| --- | --- | --- | --- | --- | --- |
| Lodge [10] | 0.79 | 0.53 | 1.13 | 0.37 | 0.42 |
| MEGADance [28] | 0.63 | 0.68 | 0.66 | 0.61 | 0.64 |
| FlowerDance [29] | 0.29 | 0.23 | 0.33 | 0.22 | 0.20 |
| EnergyDance (ours) | 0.90 | 0.76 | 0.92 | 0.81 | 0.96 |

EnergyDance 全身达 0.90，对照为 0.29 到 0.79，且展示部位均在 0.76 以上。Lodge 手臂为 1.13 与 0.95，腿部仅 0.37 与 0.42，呈明显失衡。FlowerDance 各部位仅 0.20 到 0.34。原文另报告 song 内起伏整体 0.82，分部位 0.80 到 0.90，对照整体 0.58 到 0.69。

下图为同一音乐片段的定性对比导读，四排分别为本文方法、MEGADance、Lodge 与 FlowerDance，橙色为前 0.3 s 运动轨迹，可对照手臂摆动与腿部位移。

[![原论文 Figure 3：Qualitative comparison on the same music passage. Orange: traces of the preceding 0.3 s of motion.](https://arxiv.org/html/2612.10289v1/leg_smpl.png)](https://arxiv.org/html/2612.10289v1/leg_smpl.png)

*论文图 3：同一音乐片段四种方法的动作序列对比，橙色为前 0.3 秒轨迹（原论文 Figure 3）。*

像素中第一排全身 stepping 并抬膝，橙色拖影最长。第二排保持蹲姿，手臂几乎不动。第三排小步挪动重心，手臂低垂。第四排腿部伸直少动，仅一臂活动。该定性现象与分部位能量一致，腿部不动的方法整体能量必然偏低。

### 计划、跟随目标与根节点协调各自贡献了什么

消融在 FineDance 上固定兼容根节点层等条件，逐项开关计划、跟随目标与根节点协调，并对比位置计划与干预实验。下表为精简子表，保留无计划无跟随、仅计划、完整模型、无根节点层与位置计划行，原文完整 Table 4 另含仅根节点、仅跟随等行，本精简表未列出。

| Plan | Follow | Root | FIDk↓ | FIDg↓ | FSR↓ | Energy | Fluct. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| – | – | – | 29.71 | 17.74 | 0.113 | 0.62 | 0.70 |
| ✓ | – | ✓ | 17.59 | 10.74 | 0.070 | 0.66 | 0.80 |
| ✓ | ✓ | ✓ | 12.35 | 12.06 | 0.084 | 0.90 | 0.82 |
| ✓ | ✓ | – | 15.38 | 35.98 | 0.131 | 0.90 | 0.79 |
| pos. | ✓ | ✓ | 19.79 | 13.52 | 0.097 | 1.08 | 1.15 |

在展示行中，加入根节点层后单加计划使能量从 0.64 到 0.66 变化很小，但起伏从 0.64 升到 0.80，动力学 FID 从 24.08 降到 17.59。单跟随目标把能量拉到 0.74，但起伏与 FID 几乎不变。两者合一达 0.90、0.82 与 12.35，说明计划提供每乐段目标，跟随目标负责达到，二者互补。仅计划行的几何 FID 与打滑率更低，但能量仅 0.66，动得少自然打滑少。去掉根节点层能量仍 0.90，但几何 FID 升到 35.98，打滑率升到 0.131，仅推理时加层只能部分恢复。位置计划能量达 1.08，但动力学 FID 为 19.79，且规划器与真值相关仅 0.41，低于旋转计划的 0.65。

干预实验证明输出跟随计划而非只跟音乐。0.5 s 段上输出旋转能量与采样计划相关 0.85 到 0.90，与用真值计划的 0.86 到 0.92 接近。固定音乐而改用时间反转真值动作的计划，输出位置能量轮廓与反转真值相关 0.77，与原动作相关为负 0.04，用原计划时与原动作相关 0.80。采样计划与真值计划平均对数能量差至多 0.14 奈特，总量相关 0.65，换音乐保留风格标签后降到 0.05，与新音乐真值相关 0.53。

#### 可编辑性与能量代价

下图导读 30 字以上，同一乐段在全身计划减半、未编辑与加倍下的三排动作，下方角度为累计朝向变化，可观察转体如何随能量改变。

[![原论文 Figure 4：A plan edit changes the movement.](https://arxiv.org/html/2612.10289v1/turn_compact.png)](https://arxiv.org/html/2612.10289v1/turn_compact.png)

*论文图 4：同一片段全身计划减半、未编辑与加倍的三排动作与累计转向量（原论文 Figure 4）。*

像素中减半排基本面向前方，未编辑排出现部分转体，加倍排抬腿并完成约一周转体，累计朝向达 379 度。定量上三档转速为 54、61 与 68 度每秒，真舞最平静三分之一为 49 度每秒，最 energetic 三分之一为 71 度每秒，平均 61 度每秒。直接放大基线动作仅把动力学 FID 从 29.71 改善到 24.99，打滑率从 0.113 升到 0.154，因动作、根轨迹与朝向仍是平静舞蹈。

预算与编辑的已实现倍数相对未编辑输出度量。请求默认预算时为 0.99 到 1.01，基本不变。部位预算加倍实现 1.67 到 1.75，减半实现 0.54 到 0.56，6 s 乐段内加倍实现 1.68 到 1.77，段外为 1.00 到 1.01。全身预算加倍实现 1.67，但更多加到躯干与手臂。投影在计划内满足到 \(10^{-4}\) 奈特，偏差来自生成器。直接计划编辑全身减半实现旋转 0.56、位置 0.55，加倍实现 1.65 与 1.72，腿部加倍实现 1.67 与 1.83，手臂加倍实现 1.74 与 1.50。已实现倍数近似请求倍数的幂律，指数 0.67 到 0.81，校准后目标 2 实现 1.85 到 1.95，目标 0.5 实现 0.47 到 0.50。全身、腿与手臂至少 91% 落在目标 20% 内，躯干仅 51% 到 52%。渐强与脉冲轮廓相关 0.84 到 0.86，斜率 0.88 到 0.92。引导权重 3 实现 1.34，打滑率 0.201，而计划 1.41 倍实现 1.30，打滑率仅 0.108，重采样 2,000 次的差值区间不含 0。

### 能量上来后的代价与可编辑边界：打滑、近似跟随与选型建议

大幅加能量仍增加打滑。真舞打滑率从最平静三分之一的 0.048 升到最 energetic 三分之一的 0.079，本文方法从 0.047 升到 0.119，上升更快。默认生成中 85% 打滑帧来自贴地快速脚，兼容根节点层不固定这类脚。校准全身编辑达位置 1.97 时打滑率为 0.158，无该层模型在 1.85 时已达 0.209，说明该层有改善但未根除。需要大腿部与全身加倍的工程应预留打滑预算。

跟随只是近似，且躯干最难。未校准编辑实现小于请求，校准后躯干仍仅约半数落在目标 20% 内，单关节加倍实现 1.19 到 1.83，腿部加倍还会把躯干位置能量抬高 33%。40 人用户研究中，本文默认生成在质量、音乐匹配与能量三项以 57% 到 58% 胜 FlowerDance，以 71% 到 73% 胜 MEGADance，以 58% 到 63% 胜 Lodge，经 Bonferroni 校正后九项仍显著，但真舞仍以 76% 到 78% 胜本文方法。编辑感知中大请求更动占 90%，渐强判别占 70%，1.41 倍计划以 72% 被认为比同能量引导更自然。

复现与选型前提是，作者资源本次未发现可用链接，不可视为代码权重数据已公开，可复现的是公开数据集与文中规格。FineDance 与 AIST++ 为公开集，信号为 30 fps 窗与 0.5 s 计划，推理为 50 步 DDIM 与重叠拼接，训练硬件与部分音乐编码细节原文未披露。若目标是同时要能量总量、部位比例与 song 内起伏，选 EnergyDance，若必须最低打滑且接受腿部偏弱，可看 Lodge，若在 AIST++ 只看几何 FID，Bailando 仍最好。试听或可视化时建议固定音乐与随机种子，对照未编辑输出与校准编辑输出，重点看腿部位移、转体与支撑脚，不宜仅看单一 FID。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：动作 30 fps，窗口 5 s，步长 2.5 s，能量分段 0.5 s 即 S 为 15 帧，计划形状 10 x 20，音乐采样率与编码帧率原文未披露
- **训练与评测数据**：FineDance 7.7 小时光学动捕 30 fps 共 16 种风格，AIST++ 5.2 小时街舞 60 fps 共 10 种风格，均按既有划分评测测试集
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与训练步数耗时，推理用 50 步 DDIM 采样
- **核心超参数与配置**：规划器 4 层 256 维，音乐与风格编码 2 层，扩散 1,000 步，跟随目标仅用于 300 个低噪声步，推理 CFG 权重 w 为 1 且前半程线性上升
- **推理速度与部署开销**：50 步 DDIM 采样，重叠窗口逐去噪步复制拼接，延迟与 RTF 及显存原文未披露
- **开源产物与协议状态**：本次未发现完成验证的作者代码权重数据链接，原文未说明公开状态，不可视为已公开
- **附录与补充材料要点**：原文未披露附录证明与补充消融，失效案例见第 4.6 节打滑与躯干跟随讨论

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10289v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FineDance 上 FIDk 12.35 较最强基线 29.73 降幅超半且 FIDg 12.06 最低，多样性 Divk 9.97 与 Divg 7.30 均为最接近真实的结果。

- 核心优势：位置能量达真实 0.90 与歌曲内起伏 0.82，均超过三个近期基线至多 0.79 与 0.58-0.69，各部位均在 0.76 以上。

- 核心优势：计划与跟随目标互补消融成立，两者结合才达最优，且 2000 次重采样 FSR 差区间证实计划加能量代价优于 CFG 权重。

- 主要短板：FSR 0.084 高于 Lodge 的 0.028，且 AIST++上 FIDg 14.10 不如 Bailando 的 9.62，BAS 亦非最优，未实现全指标最优。

- 主要短板：躯干目标 2 倍时仅 51-52% 样本落在 20% 误差内，大幅加能量时滑步增速快于真实，编辑仅近似跟随需幂律校准。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
