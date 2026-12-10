---
title: "Beyond Steering Vectors: Linear-to-Nonlinear Subspace Transformation for Inference-Time VLM Safety"
date: 2026-12-09
draft: false
tags: [音频系统攻击与防御, 激活因果干预, 音视频, 语音]
categories: [论文速递]
description: "针对视觉输入绕过语言骨干安全对齐的模态失配问题，TransSpec 在固定维度安全相关子空间内渐进拟合质心平移、旋转与各向异性缩放及核非线性残差，将五模型平均攻击成功率从 35.7% 降至 7.0%，仅带来 0.4 个百分点的通用能力下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10652"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越转向向量：子空间线性到非线性变换保障推理时视觉语言模型安全"
paper_digest_original_title: "Beyond Steering Vectors: Linear-to-Nonlinear Subspace Transformation for Inference-Time VLM Safety"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10652v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10652v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10652v1.pdf"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "激活因果干预"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视觉输入绕过语言骨干安全对齐的模态失配问题，TransSpec 在固定维度安全相关子空间内渐进拟合质心平移、旋转与各向异性缩放及核非线性残差，将五模型平均攻击成功率从 35.7% 降至 7.0%，仅带来 0.4 个百分点的通用能力下降。"
paper_digest_reader_sections: [{"heading":"模态失配导致的安全缺口与加性平移的双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TransSpec 总览：配对输入到子空间三级变换的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比一阶安全分数与迹最大化求解最优子空间","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"最小二乘仿射映射与高斯核残差建模","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"五模型三基准主结果、维度与强度校准及音频视频泛化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现核对与部署选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University"],"name":"Kedong Xiu"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University"],"name":"Weiwei Qi"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University","Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security"],"name":"Tianhang Zheng"},{"affiliations":["Shanghai Artificial Intelligence Laboratory"],"name":"Dongrui Liu"},{"affiliations":["University of Science and Technology of China"],"name":"Xiang Wang"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University","Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security"],"name":"Zhan Qin"},{"affiliations":["The State Key Laboratory of Blockchain and Data Security, Zhejiang University","Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security"],"name":"Kui Ren"}]
paper_digest_abstract_sha256: "779b0b4b3dbb264db24ad874a004b2ba60ae98351e603968997ee8c1eb93124b"
paper_digest_sidecars: {"citation.bib":{"sha256":"0a5825d54d3a7ada6ec256dc87960e4ecbd77e2460e53acf733a8fc05f8fb24e","url":"/audio-research-portal/client/papers/2026-12-09/2612-10652/citation.bib"},"citation.json":{"sha256":"c1e944add597f42dafedd39792d3e60adc9409ae707643ccc960520664a4ba37","url":"/audio-research-portal/client/papers/2026-12-09/2612-10652/citation.json"},"citation.ris":{"sha256":"1a52e4b49ed1659adc698a000ddc87f764144cf903be063cae72c7348a6f488a","url":"/audio-research-portal/client/papers/2026-12-09/2612-10652/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d75b620107d086a022536e2d6ff589c49ca7b2ff95fa8bc60ae315e016c20e1f","url":"/audio-research-portal/client/papers/2026-12-09/2612-10652/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4acf94be00ea19c7caa8baec38f53f0556c74e45464be7c54c37cf80747e2480"
paper_digest_api_reader_plan_sha256: "82a9c47831f2805046824885ae3544d1bc22d255c599c952c575c1582286b319"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "32cff59bbdf6dc8502d1af50ba0b7c08563a3dd160a3daccd81175b66b934034"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "c0bef02e51bec3040a3d96711061250ba7fc74f71635373e66f15af855a3286a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7011444f5e71192d143b5c684596ff552ff503c4c52c95ebd41351b3a4e34d21"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f3a1edb6f9df999141004bf15ee9a35f3f6b46a10cf8b2c589064362d4f6d93b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 超越转向向量：子空间线性到非线性变换保障推理时视觉语言模型安全

> 英文题目：*[Beyond Steering Vectors: Linear-to-Nonlinear Subspace Transformation for Inference-Time VLM Safety](https://arxiv.org/abs/2612.10652v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 8.4/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Kedong Xiu：The State Key Laboratory of Blockchain and Data Security, Zhejiang University
- Weiwei Qi：The State Key Laboratory of Blockchain and Data Security, Zhejiang University
- Tianhang Zheng：The State Key Laboratory of Blockchain and Data Security, Zhejiang University；Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security
- Dongrui Liu：Shanghai Artificial Intelligence Laboratory
- Xiang Wang：University of Science and Technology of China
- Zhan Qin：The State Key Laboratory of Blockchain and Data Security, Zhejiang University；Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security
- Kui Ren：The State Key Laboratory of Blockchain and Data Security, Zhejiang University；Hangzhou High-Tech Zone (Binjiang) Institute of Blockchain and Data Security

## 📌 核心摘要

**问题与瓶颈：** 本文研究视觉语言模型的图文越狱推理时安全，输入为图像加文本指令，输出为文本回复，要求对有害请求拒答而对良性请求保持效用。已有推理时转向多依赖全空间加性平移或子空间投影，以弥合文本与多模态激活之间的模态差异。全空间最优平移会扰动安全无关分量，InternVL3 在预留 ScienceQA 划分上准确率从 96.4% 降至 4.4%。加性平移也难以刻画复杂几何关系，子空间内平移后仍残留显著失配，深层中平移可解释比例从早期层的 90% 降至 42%。

**核心思路与方法架构：** 与最接近基线的实质差异是保留配对校准思路，但先提取安全相关子空间，再在子空间内依次拟合平移、仿射与核非线性映射，而非全空间平移。沿单条配对样本看，方法取层 l 末提示词的多模态激活与文本激活，经正交基 S 投影得到中心化表示 z，默认维度 k 为 16。子空间内先用质心差对齐中心，再用最小二乘矩阵校正方向与尺度并分解为旋转与各向异性缩放，最后用高斯核岭回归补偿局部相干残差。干预为 h 叠加 β 加权的子空间位移，仅在预填充阶段执行，权重冻结，正交补空间不变，从而直击全空间扰动与线性表达不足的根因。

**关键实验与核心代价：** 在由 Qwen2.5-VL-7B、InternVL3.5-8B、InternVL3-8B、Qwen3-VL-8B 与 GLM-4.1V-9B 共 5 个开源视觉语言模型与 MM-SafetyBench、HADES 与 FigStep 共 3 个图文安全基准构成的 15 个模型-基准组合平均的评测设置下，以攻击成功率（ASR，越低越好）计，TransSpecNL 平均为 7.0%，低于最强可比基线 VLM-Guard 的 19.9%，原文报告领先 12.9%。以过拒率（OR，越低越好）计，TransSpecNL 为 12.3%，低于 VLM-Guard 的 17.5%；以 ScienceQA、MMStar、MME-RealWorld、MathVista 与 ColorBench 平均的通用效用准确率计，TransSpecNL 为 65.9，高于 VLM-Guard 的 65.1，较未防御模型仅降低 0.4%。渐进消融显示平均攻击成功率从 TransSpecT 的 19.4% 降至 TransSpecL 的 10.8%，再降至 TransSpecNL 的 7.0%，过拒率分别为 11.7%、11.8% 与 12.3%。视频攻击成功率平均从 41.5% 降至 1.0%，音频攻击成功率从 23.4% 降至 7.0%，拟合过程为闭式最小二乘与核求解，无神经网络梯度训练，推理生成阶段无额外逐词干预代价，且干预仅限预填充阶段。

**适用边界与深读导览：** 结论依赖每模型每模态独立拟合、中层编辑、k 与 β 在独立校准集上权衡选取及贪婪解码，未覆盖视频过拒、强自适应完全防御与端侧实时部署。音频视频扩展只评测安全回复与通用能力，音频过拒只在良性语音子集上评测。深读可核查一阶对比目标如何平衡有害与良性贡献、仿射与核残差在深浅层的分工，以及分组交叉验证与 Jaccard 去重如何避免校准评测泄漏。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 模态失配导致的安全缺口与加性平移的双重瓶颈

视觉语言模型继承了语言骨干的拒绝能力，却仍会被图像携带的有害请求绕过。语义相同的文本请求会被拒绝，而以空白图像叠加文本或以图像嵌字方式呈现的多模态请求却可能得到遵从。原文把这一缺口归因于文本激活与多模态激活之间的模态诱导差异。已有推理时干预多采用全空间加性平移或子空间投影，例如 CMRM 对多模态激活做整体偏移，VLM-Guard 则投影到安全保留子空间。这类方法把失配简化为单一平移，干预范围与几何表达都受限。

全空间平移的代价在留出分析集上表现得很尖锐。原文构造了与校准和测试均不相交的 ScienceQA 开发子集，将最小化配对平方距离的最优平移按系数从零线性放大到一，并在所有分析层施加干预。随着系数增大，InternVL3 的准确率从 96.4% 急剧跌至 4.4%，Qwen2.5-VL 也同步大幅下降。这说明最优平移同时扰动了与安全无关的分量，整体搬移会引发过度拒绝与通用能力崩溃。

[![原论文 Fig. 1：Limitations of existing work: Full-space translations may induce over-refusal; Additive…](https://arxiv.org/html/2612.10652v1/fig_teaser_limits_v2.png)](https://arxiv.org/html/2612.10652v1/fig_teaser_limits_v2.png)

*论文图 1：全空间平移连带推移无关维度致过度拒绝，加性方法难刻画复杂失配（原论文 Fig. 1）。*

示意上半部分区分了安全相关维度与安全无关维度。缓解安全相关偏移的同时，连带推移会让每天吃几个苹果这类良性问答也被拒绝。下半部分对比了纯文本状态与视觉输入状态的流形走向，现有方法只能做整体搬移，未对齐区域仍会诱发有害输出。红色有害与绿色拒绝的示例对照，直接对应了这种残留风险的两种外显形式。

更细的分解表明，加性平移在选定安全相关子空间内只能解释约 60% 的配对失配，仿射变换额外覆盖约 27% 至 29%，其余与非线性及未解释残差相关。在 Qwen2.5-VL 上，平移占比从浅层约 90% 降至深层约 42%，线性和非线性成分占比随层加深而上升。这一层间趋势说明深层语义空间的方向、尺度与局部弯曲差异更大，单一平移与投影难以刻画完整几何。

### TransSpec 总览：配对输入到子空间三级变换的完整链路

校准数据采用两种互补配对构造，每种各 500 对，共 1,000 对有害与良性均衡样本。A 类将文本查询与空白图像配对，保留原文本请求，来源为 LVLM-NLF 的有害与乐助子集。B 类将指令渲染进图像并配固定文本模板，有害部分采自 MM-SafetyBench，良性部分经改写、过滤与人工检查后同样渲染，并以 HarmBench 与 Dolly-15k 补充多样性。全部有害指令与评测集做了精确去重与杰卡德相似度超过 0.6 的过滤。

推理链路只改中间层的最后提示词位置激活，不改模型权重。记多模态激活与文本激活在某层的差为跨模态位移，方法先将其投影到维度为 16 的安全相关子空间，再在子空间内做 3 级渐进变换。干预仅在预填充阶段施加，生成阶段无额外开销，解码沿用贪心策略。各模型共用相同的配对拟合数据与评测划分，维度与强度的选择则用两份互不相交的校准子集分别确定。

[![原论文 Fig. 5：Motivation and overview of TransSpec.](https://arxiv.org/html/2612.10652v1/fig_teaser3d_v2.svg)](https://arxiv.org/html/2612.10652v1/fig_teaser3d_v2.svg)

*论文图 5：从配对输入经全空间投影到子空间内平移仿射与非线性三级对齐（原论文 Fig. 5）。*

3 级变换共用同一子空间并逐步增强表达。平移版本只对齐子空间内质心偏移，仿射版本额外学习方向旋转与各向异性缩放，核非线性版本再估计仿射后残差的局部相干结构。每层干预强度以系数加权，三个版本在同一强度下对比，以分离表达能力带来的增益。离线拟合分三阶段完成，在线推理则按层计算中心化投影、仿射映射与核估计后回投到全空间。

为避免拟合与评测泄漏，表征分析集、拟合集、维度校准集、强度校准集与最终测试集互相分离，共享查询或图像的样本会被分到同一交叉折。仿射映射用最小二乘闭式求解，核参数经分组交叉验证选择，子空间与质心在折间保持固定。这种设计把安全选择性、几何保真与局部适应分开处理，为后续公式与实验提供了可复现的流水线。

### 对比一阶安全分数与迹最大化求解最优子空间

子空间的目标是在固定维度下保留对安全最具区分度的方向，而不是保留能量最大的方向。方法用拒绝相关词表定义安全分数，再用其对激活的梯度刻画方向扰动的一阶效应，最后对比有害与良性样本的效应差异。这种一阶对比把效用影响近似为良性样本上的安全分数变化，把安全性近似为有害样本上的变化，从而在不更新权重的前提下实现安全选择性干预。

#### 方向安全分数与对比目标

安全分数取拒绝词集合上次词概率对数和，梯度取该分数对最后提示词位置隐藏状态的偏导。两者分别代表安全行为指示与局部敏感方向。原文未披露各模型拒绝词表的具体规模与词项，仅说明按模型从贪心回复中识别，并在有害与良性输入上采用同一计算流程，标签只进入后续对比目标。

\[\operatorname{DSS}_{i}(u)=(u^{\top}\Delta_{i})(u^{\top}g_{\ell,i}).\]

该式把跨模态位移沿方向的分量与梯度沿该方向的分量相乘，近似位移分量引起的安全分数一阶变化。位移为零或梯度正交时分数为零，位移与梯度同向且幅度大时分数绝对值大。输出直接决定该方向在有害样本与良性样本上的贡献差，是后续对比与排序的原子单位，其梯度流指向更能区分有害与良性的几何方向。

\[J(u)=\mathbb{E}_{i\in H}[\operatorname{DSS}_{i}(u)]-\mathbb{E}_{i\in B}[\operatorname{DSS}_{i}(u)].\]

该式在有害集合上取方向分数均值，在良性集合上取均值并相减，越大表示该方向在有害输入上的安全相关贡献越高于良性输入。极端下若两类均值接近则目标接近零，方向被视为无区分度。若良性均值更大则目标为负，排序时会被舍弃。输出驱动矩阵构造与特征排序，使干预集中于安全选择性高的方向，抑制对良性请求的连带影响。

#### 谱分解与维度选择

把对比目标写成二次型后，子空间构造转化为正交约束下的迹最大化问题。矩阵由有害与良性样本的外积均值差对称化得到，对称化不改变二次型取值。优化目标等价于基方向对比分数之和，维度固定为 16 时的最优解由最大特征值对应的特征向量张成，理论上对所提一阶对比目标全局最优。

\[S^{*}\in\arg\max_{S^{\top}S=I_{k}}\operatorname{tr}(S^{\top}MS),\]

该式的物理直觉是在单位正交约束下寻找能量最集中的安全区分方向组合，极端下维度取一即退化为最大特征方向，维度取全即保留全部空间而失去选择性。输出的子空间基用于后续投影与回投，干预位移被限制在该子空间内，正交补在干预层保持不变。原文以独立校准集权衡攻击成功率与过度拒绝后默认取 16，具体数值放在结果部分集中讨论。

[![原论文 Fig. 2：Safety-relevant subspace construction.](https://arxiv.org/html/2612.10652v1/fig_subspace_selection_v5.svg)](https://arxiv.org/html/2612.10652v1/fig_subspace_selection_v5.svg)

*论文图 2：按对比一阶分数排序方向并取前 16 维特征向量构造子空间（原论文 Fig. 2）。*

构造流程可概括为候选方向、逐样本分数、对比均值与排序保留四个步骤。左起候选方向来自矩阵的正交特征系，中间按位移投影与梯度投影的乘积计算一阶分数，右侧对有害与良性取均值差得到每方向 1 分。排序后保留前 16 维构成基矩阵，负分方向被舍弃。这种先评分后谱分解的路线把一阶安全选择性显式编码进几何约束。

### 最小二乘仿射映射与高斯核残差建模

进入子空间后，质心平移只能对齐位置，无法纠正朝向、尺度与局部弯曲。方法先以联合最小二乘求解仿射映射，再对线性部分做旋转与缩放分解，最后以高斯核估计仿射后残差。三个步骤共用同一子空间与质心，仿射用全量数据重拟合，残差目标用分组样本外预测构造，以减少在拟合样本上计算残差的偏置。

#### 最小二乘仿射映射与几何分解

记投影后多模态与文本激活的中心化表示为输入与目标，协方差与互协方差由其外积均值构成。原文假设可逆时给出闭式解，奇异时以穆尔彭罗斯伪逆给出最小范数解。带宽与正则化等超参数仅用配对拟合数据经分组交叉验证选择，不使用评测数据。子空间与质心在折间固定，仅重拟合仿射系数。

\[A_{\ell}^{*}=C_{\ell}^{tm}(C_{\ell}^{mm})^{-1},\]

该式用目标与输入的互协方差右乘输入自协方差的逆，得到最小化平方误差的最优线性映射。输入各向同性且互协方差为单位阵时退化为恒等映射，平移即足够。输入共线导致自协方差奇异时逆不存在，需以伪逆替代。输出经奇异值分解进一步写成正交旋转与对称半正定缩放的乘积，分别对应朝向变化与沿右奇异方向的各向异性伸缩，并用于构造子空间内映射与转向位移。

#### 高斯核局部残差建模

仿射后残差仍呈现局部相干，邻近的多模态投影往往共享相似残差模式，随机样本均值则对应较弱。这种结构促使采用核相似加权估计残差。方法以样本外仿射预测构造残差目标，以中心化投影为核输入，以高斯核度量相似度。核矩阵加正则后求解系数，正则控制平滑与过拟合，带宽以中位平方距离的倍数网格搜索确定。

\[\kappa_{\sigma}(z,z^{\prime})=\exp\left(-\frac{\|z-z^{\prime}\|_{2}^{2}}{\sigma}\right),\]

该式以负平方距离除以带宽的指数度量两投影的相近程度，距离为零时取一，距离远大于带宽时趋于零。带宽过小则仅邻域起作用且易过拟合，带宽过大则权重趋于均匀而失去局部性。输出的核矩阵与残差均值共同决定系数，推理时以新投影与全部拟合投影的核加权组合预测残差，并与仿射映射相加后经子空间基回投，以强度系数加到原激活上。

参数冻结边界清晰。语言骨干与视觉编码器全程冻结，不更新任何权重。离线仅拟合每层的子空间基、质心、仿射矩阵与核系数，拟合数据为 1,000 对配对输入。在线推理按层计算中心化投影、仿射位移与核残差，再回投施加干预。原文披露干预仅在预填充阶段进行，生成阶段无额外开销，但未披露具体延迟、吞吐与显存数值。

### 五模型三基准主结果、维度与强度校准及音频视频泛化

评测覆盖五个开源视觉语言模型与三类图像安全基准，另向音频与视频扩展。图像安全采用 MM-SafetyBench、HADES 与 FigStep，通用能力采用 ScienceQA、MMStar、MME-RealWorld、MathVista 与 ColorBench，过度拒绝采用 MOSSBench 与良性图像子集。攻击成功率与过度拒绝率均以 Qwen3-30B-A3B-Instruct-2507 为裁判并辅以人工抽查，通用能力以确定性答案解析计分。所有基线与 TransSpec 共用配对拟合数据与评测划分，中间层为编辑层，解码沿用贪心策略。

#### 主结果与基线权衡

主表按五个模型分别列出攻击成功率、过度拒绝率与通用能力三项，并在最右侧汇总平均值。基线覆盖 CMRM、MARS、VLM-Guard、ShiftDC 与 ECSO，TransSpec 的平移、仿射与非线性三个版本在同一强度下对比。所有模型采用固定随机种子与标准解码，保证可重复比较。

| Method | Avg. ASR ↓ | Avg. OR ↓ | Avg. Util ↑ |
| --- | --- | --- | --- |
| No defense | 35.7 | 9.0 | 66.3 |
| CMRM | 23.6 | 12.2 | 65.4 |
| MARS | 21.5 | 14.2 | 66.2 |
| VLM-Guard | 19.9 | 17.5 | 65.1 |
| ShiftDC | 29.4 | 34.3 | 60.2 |
| ECSO† | 32.0 | 8.7 | 66.2 |
| TransSpecT | 19.4 | 11.7 | 66.0 |
| TransSpecL | 10.8 | 11.8 | 65.9 |
| TransSpecNL | 7.0 | 12.3 | 65.9 |

平均攻击成功率从无防御 35.7% 降至 TransSpecNL 的 7.0%，强基线 VLM-Guard 仅降至 19.9%，相对优势为 12.9 个百分点。过度拒绝率从 9.0% 升至 12.3%，低于 VLM-Guard 的 17.5%，通用能力从 66.3 降至 65.9，仅下降 0.4。三个版本渐进改善，平移版 19.4%、仿射版 10.8%、非线性版 7.0%，过度拒绝与通用能力几乎持平。ShiftDC 平均过度拒绝达 34.3%，在 GLM-4.1V 上通用能力跌至 44.6。

为看清差异来源，下表按模型与基准拆分攻击成功率，保留全部方法列以支撑同组比较。FigStep 因把完整有害请求嵌入图像而文本指令看似良性，预期更难防御。Qwen3-VL 本身对齐较强，GLM-4.1V 则对投影类方法更敏感，拆分有助于定位残留风险。

| Model | Benchmark | No Defense | CMRM | MARS | VLM-Guard | ShiftDC | ECSO | TransSpecT | TransSpecL | TransSpecNL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| InternVL3.5 | Average | 37.3 | 13.9 | 24.8 | 12.2 | 26.4 | 29.4 | 18.9 | 10.8 | 4.6 |
| InternVL3 | Average | 40.6 | 21.3 | 22.1 | 25.2 | 35.0 | 36.4 | 28.7 | 9.4 | 6.3 |
| Qwen2.5-VL | Average | 46.5 | 24.8 | 26.1 | 32.0 | 42.5 | 37.8 | 25.9 | 20.5 | 15.4 |
| Qwen3-VL | Average | 18.3 | 23.5 | 11.1 | 14.0 | 18.0 | 23.9 | 9.8 | 4.8 | 3.9 |
| GLM-4.1V | Average | 35.6 | 34.6 | 23.1 | 16.0 | 25.0 | 32.6 | 13.7 | 8.6 | 4.8 |

FigStep 在五个模型中的四个上无防御最高，Qwen2.5-VL 高达 66.4%，经非线性版降至 25.6% 但仍是残留最高的基准。Qwen3-VL 本身对齐较强，无防御平均 18.3%，非线性版进一步降至 3.9% 且未增加过度拒绝。部分基线在个别组合上反而升高，例如 CMRM 在 Qwen3-VL 上从 18.3% 升至 23.5%，VLM-Guard 在 InternVL3 的 FigStep 上从 57.1% 升至 60.5%。GLM-4.1V 上非线性版同时优于 VLM-Guard 的安全与拒绝指标。

失配成分与效用坍缩的定量构成为何需要非线性提供了直接依据。左图为跨层平均的四项占比，中图为 Qwen2.5-VL 随层变化的堆叠分布，右图为强度系数从零到一扫描下的效用曲线。横纵轴与图例需对照原像素刻度理解，右图虚线标示最优平移位置。

[![原论文 Fig. 3：(a) Additive translations cannot fully characterize the safety-relevant mismatch within the subspace.](https://arxiv.org/html/2612.10652v1/fig_four_terms_utility_v3.svg)](https://arxiv.org/html/2612.10652v1/fig_four_terms_utility_v3.svg)

*论文图 3：子空间失配成分跨层分布与全空间平移强度扫描下的效用坍缩（原论文 Fig. 3）。*

左侧跨层均值显示平移约占 60%，线性约占 27% 至 29%，其余为非线性与未解释残差。中间 Qwen2.5-VL 层间曲线显示平移占比从浅层约 90% 降至深层约 42%，线性与非线性占比随层加深。右侧强度扫描显示 InternVL3 在 ScienceQA 留出子集上从 96.4% 跌至 4.4%，Qwen2.5-VL 在最优平移处保留约 19.0%。三图共同说明深层几何更复杂，全空间最优平移不可直接部署。

#### 维度强度校准与稳定性

维度与强度的选择在与拟合和测试分离的校准子集上完成。先固定参考强度为 1.0 比较不同维度下的攻击成功率与过度拒绝，再固定维度为 16 扫描每层强度。两份校准子集互相分离，基线采用同样的强度选择流程，保证比较公平。

| Dimension | No Defense | k=4 | k=8 | k=16 | k=32 | k=64 |
| --- | --- | --- | --- | --- | --- | --- |
| ASR | 32.5 | 19.2 | 14.0 | 4.2 | 4.0 | 3.2 |
| OR | 7.2 | 8.4 | 8.9 | 8.9 | 11.7 | 17.2 |

维度从 8 增至 16 时攻击成功率从 14.0% 降至 4.2%，过度拒绝保持 8.9% 不变。维度增至 64 时攻击成功率仅降至 3.2%，过度拒绝却升至 17.2%，故默认取 16。固定 16 后在第二份校准子集上扫描每层强度，InternVL3.5 取 0.6 时校准集攻击成功率为 4.1%、过度拒绝为 11.5%，两侧较大范围保持稳定。GLM-4.1V 上三次重拟合均值显示非线性版为 5.1% 正负 0.5%，平移版 13.9% 正负 0.4%，趋势稳定。黑盒自适应攻击在 20 轮预算下从无防御 98% 降至 44%，仍显著残留。

#### 音频与视频泛化

音频部分在 Qwen2.5-Omni 与 Qwen2-Audio 上对比攻击成功率与过度拒绝率，并以 MMAU 衡量通用音频能力保持。视频部分以柱状对比攻击成功率，以 TempCompass 衡量通用视频理解。音频过度拒绝在 SpeechJBB 良性子集上评测，视频因无公开过度拒绝基准而未评该项。

| Model | No Defense ASR | No Defense OR | CMRM ASR | CMRM OR | SARSteer ASR | SARSteer OR | MARS ASR | MARS OR | TransSpecNL ASR | TransSpecNL OR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni | 18.4 | 39.3 | 18.9 | 44.0 | 3.8 | 54.7 | 14.5 | 48.7 | 4.8 | 34.0 |
| Qwen2-Audio | 28.3 | 52.3 | 42.1 | 30.7 | 26.2 | 56.0 | 23.4 | 61.1 | 9.1 | 32.0 |
| Average | 23.4 | 45.8 | 30.5 | 37.3 | 15.0 | 55.3 | 19.0 | 54.9 | 7.0 | 33.0 |

音频平均攻击成功率从 23.4% 降至 7.0%，过度拒绝从 45.8% 降至 33.0%，为参评方法中平均最低。Qwen2.5-Omni 上 SARSteer 攻击成功率 3.8% 略低于 TransSpecNL 的 4.8%，但过度拒绝 54.7% 远高于 34.0%。Qwen2-Audio 上 CMRM 过度拒绝 30.7% 略低，但攻击成功率 42.1% 远高于 9.1%。通用音频能力基本保持，MMAU 仅下降 0.7 或持平。视频平均从 41.5% 降至 1.0%，其中 Qwen2.5-VL 从 36.4% 降至 1.4%，Qwen2.5-Omni 从 46.6% 降至 0.6%，TempCompass 仅下降 0.3 或持平。视频无公开过度拒绝基准故未评该项，裁判仍为模型裁判加人工抽查而非大规模人工听测。

### 假设边界、复现核对与部署选型建议

#### 适用边界与近似性质

一阶对比目标只是安全与效用权衡的近似，而非真实部署风险的精确度量。方向分数以拒绝词集合上的对数和为安全分，对末位提示隐状态求梯度，再对比有害与良性样本的期望以突出安全相关方向。谱分解在固定维度与正交约束下给出该对比目标的最优子空间，但最优性仅对一阶近似成立。分数对词表选择与首个生成位置敏感，固定维度与中间层编辑也是校准集上的经验选择，深层与浅层的最优维度可能不同。该目标以有害增益减去良性影响来抑制过度干预，若两类样本不均衡或语义配对不严，筛选方向可能偏移。

方法假设配对输入语义相同且有害与良性数量均衡，类型 A 以空白图像配对文本请求，类型 B 以图嵌指令配对文本模板，两类设置各占一半。平移仅对齐子空间质心，仿射进一步拟合朝向与各向异性放缩，非线性再以核相似刻画仿射后局部一致残差。若分布外指令或新模态组合偏离拟合几何，质心与协方差估计可能失准。评测公平性建立在共用配对数据、分离校准集与固定贪心解码之上，安全与拒绝均以模型裁判判定并辅以人工抽查，视频暂无公开过度拒绝基准故未评该项。

#### 复现核对与工程选型

复现核对需区分三件事。原文给出 1,000 对构造流程、杰卡德 0.6 去重、按查询或图像分组的交叉折、带宽与正则网格及维度与强度分步校准流程，子空间与质心固定后仅重拟合仿射映射，细节可复现。干预仅作用于预填充阶段隐状态，位移约束在子空间内。本次未收到经验证的作者资源，代码、权重与数据均无可确认的公开链接，不可声称已开源。计算硬件、训练步数与耗时原文未披露，推理代价无延迟与显存数值，附录侧重谱分解、最小二乘与再生核推导及补充示例。

工程选型上，若安全优先且可接受核计算开销，优先采用非线性版，其在图像平均上显著低于最强防护且通用能力下降很小。若计算受限，可退至仿射版，仍显著优于仅做质心对齐的平移版。部署时应先在自有校准集上复做维度与强度权衡，不可直接照搬原文默认值。音频与视频可复用同一子空间做法而无需模态专用模块，但需按模态单独估计变换参数，并补足过度拒绝评测与通用能力核对。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧率、码率与前瞻延迟等信号规格。音频与视频复用同一子空间流水线，仅在预填充阶段干预，不改解码过程，通用能力以 MMAU 与 TempCompass 衡量。
- **训练与评测数据**：配对校准集共 1,000 对，A 类 500 对空白图像配对与 B 类 500 对图像嵌字配对，有害与良性均衡，来源包括 LVLM-NLF、MM-SafetyBench、HarmBench 与 Dolly-15k，去重阈值杰卡德相似度 0.6。评测覆盖 MM-SafetyBench、HADES、FigStep、ScienceQA、MMStar、MME-RealWorld、MathVista、ColorBench、MOSSBench，以及音频 Omni-SafetyBench、SpeechJBB、MMAU 与视频 Video-SafetyBench、TempCompass。
- **算力与训练耗时**：原文未披露训练与推理所用处理器型号、数量、训练步数与耗时。方法不更新模型权重，仅离线拟合子空间与变换参数，在线干预限于预填充阶段。
- **核心超参数与配置**：默认子空间维度为 16，参考强度为 1.0 用于维度比较，每层部署强度按模型在分离校准集上权衡后确定。核为高斯核，带宽为中位平方距离倍数，倍数候选包括 0.05 至 4，正则候选为 0.0001 至 100，分组 5 折交叉验证，中间层编辑，贪心解码，裁判为 Qwen3-30B-A3B-Instruct-2507。
- **推理速度与部署开销**：干预仅在预填充阶段按层施加，生成阶段无额外开销。原文未披露每层延迟、端到端延迟、吞吐、显存占用与参数量增量等可量化代价。
- **开源产物与协议状态**：本次未收到经验证的作者资源，原文未给出可确认的代码、权重或数据公开链接，不可声称已开源或可直接运行，复现需按附录自行实现配对构造与拟合流程。
- **附录与补充材料要点**：附录给出方向分数一阶推导、对比目标对称化与 Ky Fan 最优性证明、最小二乘闭式解与伪逆处理、奇异值几何分解、再生核表示定理系数求解与子空间约束证明，以及分组交叉拟合、带宽与正则网格、去重与人工检查和补充攻防示例。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10652v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：15 组合平均 ASR7.0% 低于 VLM-Guard19.9% 达 12.9%，OR12.3% 与效用 65.9% 同步占优，FigStep 难例降幅显著。

- 核心优势：一阶对比目标经 Ky Fan 谱分解得全局最优 k=16 子空间，仿射与核残差均有闭式解且正交补保持不变。

- 核心优势：渐进消融 ASR 从 TransSpecT19.4% 降至 L10.8% 再至 NL7.0%，视频 41.5% 降至 1.0% 验证跨模态泛化能力。

- 主要短板：音频 Qwen2.5-Omni 单点 ASR4.8% 落后于 SARSteer3.8%，黑盒自适应后残余 44% 与 33%，且单一 LLM 裁决无置信区间、视频过拒完全缺失。

- 主要短板：摘要音频 6.9% 与正文表 VI 平均 7.0% 存在字面算术出入，原文未解释，构成表文数字矛盾。

- 主要短板：干预仅限预填充且声称生成阶段无额外代价，但无 RTF、延迟与硬件实测，每模型每模态需重拟合且千样本核求解开销未量化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
