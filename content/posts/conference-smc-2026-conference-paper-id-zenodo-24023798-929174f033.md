---
title: "ZERO-DELAY FEEDBACK FOR FM CROSS-MODULATION"
date: 2026-11-27
draft: false
description: "双振荡器交叉调制因代数环在强耦合下使单采样延迟自成系统并产生 f_s / 4 伪影，本文以逐采样隐式方程统一四种解法，分岔与语谱图证明根跟踪与梯形牛顿保持组织化分支而延迟弥散，过采样仅能去掉亮带而不能弥合结构差异，代价是每采样点数百 ns 的实时开销与分支选择的主观性。"
tags: ["约束数值优化", "信号处理", "音乐", "音频生成"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法"
paper_digest_original_title: "ZERO-DELAY FEEDBACK FOR FM CROSS-MODULATION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023798"
paper_digest_workbench_source_sha256: "bf5e077ea675246e329112964e4534490bdeb8db764cc21156cb83d02c1d1b02"
paper_digest_workbench_record_url: "https://zenodo.org/records/24023798"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24023798/files/Paper_136.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "双振荡器交叉调制因代数环在强耦合下使单采样延迟自成系统并产生 f_s / 4 伪影，本文以逐采样隐式方程统一四种解法，分岔与语谱图证明根跟踪与梯形牛顿保持组织化分支而延迟弥散，过采样仅能去掉亮带而不能弥合结构差异，代价是每采样点数百 ns 的实时开销与分支选择的主观性。"
paper_digest_reader_sections: [{"heading":"双振荡器互相调制为何形成代数环：弱耦合近似与强耦合分岔的断裂","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把交叉调制写成逐采样隐式系统：四种解法的统一迭代家族与信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三种隐式求解器如何选分支：定点迭代、平均化牛顿与连续跟踪","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分岔图与频谱扫描证明延迟是另一种动力系统：伪影位置与过采样的限度","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"波形抖动、相图弥散与李雅普诺夫指数共同定位混沌来源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型：何时可用延迟、何时必须跟踪分支","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Freelance Composer, Vienna, Austria"],"name":"DÖBEREINER, Luc"},{"affiliations":["Freelance Composer, Vienna, Austria"],"name":"SANFILIPPO, Dario"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"a8ca8ac7fcba87d26615437590d07998f85ce698ca2cec5be758c5b8942a0d77","url":"/audio-research-portal/client/papers/2026-11-27/conference-929174f033d8923c27d57745/citation.bib"},"citation.json":{"sha256":"156a2309227092bb5a1ec5a384a48c0ad5000ec565df46f68002bdcf11d0b3b5","url":"/audio-research-portal/client/papers/2026-11-27/conference-929174f033d8923c27d57745/citation.json"},"citation.ris":{"sha256":"d2b98a1fa911e75219435601a6aa888783692613173bc3dd2f34985b09305854","url":"/audio-research-portal/client/papers/2026-11-27/conference-929174f033d8923c27d57745/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"78994af9a87f99c856d599ce47a12f4bee9d843a18838e93a5c275d07ceb0f7e","url":"/audio-research-portal/client/papers/2026-11-27/conference-929174f033d8923c27d57745/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24023798"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24023798"
paper_digest_conference_doi: "10.5281/zenodo.24023798"
paper_digest_conference_record_url: "https://zenodo.org/records/24023798"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24023798/files/Paper_136.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "578e8bc92659827b4d9bfbe72d8966c20b60190ba8097d369d0459a8bb75673a"
paper_digest_api_reader_plan_sha256: "b34242e13a4b863cc66c36e4c6243a14a7a85661dafa221435514f7890536a09"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8b7eccbb146a5fb526e14905cf9715da947466471f7dcb65cbac2d6cfcd5f51b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "762473a3d5c5db07b56c03e763d7f7c92f1f68fdfda6d29c6efc548455e4bd9f"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3c530c757519ff9778f078bcd6202161cb65e410e2c5ba2339f993cf0313d43a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.constrained-numerical-optimization","label":"约束数值优化"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.audio-generation","label":"音频生成"}]
paper_digest_primary_method: "约束数值优化"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法

> 英文题目：*ZERO-DELAY FEEDBACK FOR FM CROSS-MODULATION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023798`
> DOI：`10.5281/zenodo.24023798`
> Track：SMC 2026



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://zenodo.org/records/24023798) · [官方 PDF](https://zenodo.org/api/records/24023798/files/Paper_136.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 6.1/10 | 清晰度 8.1/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- DÖBEREINER, Luc：Freelance Composer, Vienna, Austria
- SANFILIPPO, Dario：Freelance Composer, Vienna, Austria

## 📌 核心摘要

**问题与瓶颈：** 本文对象是双振荡器交叉调制，即两个离散正弦振荡器输出同时互为相位调制，满足 \(x = \sin(\varphi_c + \beta \cdot y)\) 与 \(y = \sin(\varphi_m + \beta \cdot x)\)，其中 \(\beta\) 为双向等增益峰值相位偏移，相位 \(\varphi_c\)、\(\varphi_m\) 每采样独立推进。常规数字实现为解代数环而插入单采样延迟，用上一采样输出代替当前调制项。在弱耦合且信号相对采样率变化缓慢时 \(y_{n-1} \approx y_n\)，延迟是相容近似。进入强耦合后延迟成为结构记忆，双路径延迟形成两采样往返环并支持近周期 4 行为，在 48 kHz 下表现为自 \(\beta \approx 1.2\) 起位于约 12 kHz 的持续 \(f_s/4\) 亮带，同时改变不动点结构、稳定边界与吸引子几何，使延迟映射成为与隐式系统分岔结构不同的独立动力系统。

**核心思路与方法架构：** 与保留延迟的最接近基线相比，本文实质增量是借鉴虚拟模拟滤波器零延迟反馈 (zero-delay feedback, ZDF) 思想，将交叉调制重写为每采样隐式系统并直接求解，保持无延迟拓扑。对比的四种实现为双路径单采样延迟显式映射、从上一采样解出发交替迭代 \(N = 16\) 次的固定点迭代 (fixed-point iteration, FPI)、把瞬时耦合改为两点平均 \(\beta/2 \cdot (y_n + y_{n-1})\) 并推进到半步相位的梯形式平均系统配合 \(N = 8\) 次牛顿 - 拉弗森 (Newton-Raphson) 求解，以及直接求解原方程并按与上一采样最近原则跟踪分支的根跟踪求解器。其中前三种在原生 48 kHz 与 64× 过采样下评估，根跟踪仅在原生率下评估，平均将收缩保证从 \(\beta < 1\) 扩展到 \(\beta < 2\)，代价是对调制路径引入在奈奎斯特处有零点的一零点低通。无神经训练，实现与迭代次数可在运行时切换并支持实时流式渲染。

**关键实验与核心代价：** 主评估为 \(f_c = 200\) Hz、\(f_m = f_c \cdot \phi\)（\(\phi = (1+\sqrt{5})/2\) 为黄金比例）、\(f_s = 48\) kHz 下 \(\beta\) 在 4 秒内从 0 扫到 3.5 的分岔图、语谱图、波形与相图，以及相同相位驱动下双轨迹重归一化估计的条件李雅普诺夫指数。在 \(\beta = 1.4\) 处以 20 Hz–20 kHz Welch 对数功率谱平均绝对差衡量，延迟实现相对连续跟踪解的谱偏差从原生 9.0 dB 降为 64× 过采样后 1.9 dB，低于原生但仍非零。延迟的 \(f_s/4\) 伪影在 64× 下消失，因内部 \(f_s/4\) 移至约 768 kHz，远高于抽取后奈奎斯特频率，但三种过采样实现依然动态不同。作者报告根跟踪在全部测试 \(\beta\) 未见指数分离而延迟与定步数 FPI 仅在高 \(\beta\) 分别自约 2.3 与约 2.0 起出现正指数，梯形牛顿在测试范围保持收缩。代价上单核每样本耗时为延迟约 31 ns、FPI 约 440 ns、梯形约 430 ns、根跟踪在 \(\beta = 1.4\) 约 440 ns 而 \(\beta = 3.5\) 最坏约 660 ns。本文未提供人工主观 MOS（平均意见分）与 UTMOS / DNSMOS 等神经代理指标对比，仅提供仓库中编号音频示例 1–7 供试听。

**适用边界与深读导览：** 结论成立前提是每采样解存在且 \(\beta < 1\) 时原系统解唯一、平均系统在 \(\beta < 2\) 时解唯一并以机器精度收敛。超出后单采样密集扫描最多在 \(\beta = 1.4\) 检出 3 个解、在 \(\beta = 3.5\) 检出 7 个解，每种实现隐含分支选择因而是作曲选择而非中立求解。连续时间两振荡器对应二维环面自治流不可能混沌，作者以数值积分确认准周期或锁定，并以三振荡器环初步实验说明额外维度才可致混沌。未覆盖非对称耦合、真频率调制微分方程形式、三振荡器以上网络，以及过采样渐近是否归零，比较亦限定于连续性跟踪规则。仓库含共享 C++ 核、SuperCollider UGen、JUCE 插件与 Python 分析脚本，可对照试听延迟伪影与隐式解平滑演变。欲深究隐式方程、收缩边界与分岔证据，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/lucdoebereiner/ZDFFMSMC> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双振荡器互相调制为何形成代数环：弱耦合近似与强耦合分岔的断裂

Chowning 提出的经典合成技术常被称为频率调制，但在数字实现中实际是相位调制：载波相位被按比例叠加调制器输出，单向正弦调制时调制指数 \(I\) 同时对应峰值频率偏移与峰值相位偏移，两种写法在该拓扑下频谱等价，本文统一采用相位调制形式。对称交叉调制取消了载波与调制器的层级，两路振荡器同时互相调制对方，无法指定调制器频率，于是用与频率无关的峰值相位偏移 \(β\) 描述耦合强度，且两方向增益相等，非对称耦合只作为自然扩展提及。

离散时间相位调制振荡器每采样点推进相位 \(φ_n = φ_{n-1} + ω T_s\)，再输出 \(x_n = sin(φ_n + β · m_n)\)。把两路输出互为调制信号代入，得到隐式系统 \(x = sin(φ_c + β · y)\)，\(y = sin(φ_m + β · x)\)，其中 \(φ_c\) 与 \(φ_m\) 每采样点独立推进，\(x\) 与 \(y\) 互相依赖而无法直接求值，构成代数环。由 Brouwer 不动点定理，映射 \(G\) 将紧凸集 \([-1, 1]^2\) 映到自身，解对任意 \(β\) 恒存在，但 \(G\) 仅在 \(β \lt  1\) 时为压缩映射，超出后同一相位对可共存多个解，此时解必须依赖分支选择规则才能确定。

工程上通行的解法是用上 1 采样点输出代替当前调制参量，得到显式递推 \(x_n = sin(φ_{c, n} + β · y_{n-1})\)，\(y_n = sin(φ_{m, n} + β · x_{n-1})\)。这是在状态空间 \([-1, 1]^2\) 上的二维显式映射，相位对作为准周期外部驱动，每采样点迭代一次，其长期不动点、周期轨道与奇怪吸引子即合成音色。在弱耦合且信号相对采样率变化缓慢时 \(y_{n-1} ≈ y_n\)，延迟是相容近似，误差随信号带宽与采样率之比缩小。在强耦合区延迟成为结构性记忆，改变不动点结构、稳定边界与吸引子几何，此时它不再逼近隐式系统，而是自成动力系统。对称双延迟保持 \(x ↔ y\) 交换对称，对应并行图计算，而单延迟是顺序更新，对应定点迭代一次扫描的不同顺序。

虚拟模拟滤波器设计中的无延迟反馈方法指出，模拟原型本无内部延迟，插入单位延迟会带来调谐误差与共振异常，正确做法是每采样点保留并求解隐式方程，线性系统代数求解，非线性系统数值求解。交叉调制具有同样的代数环结构，非线性为有界正弦，因此解恒存在且迭代不可能发散到无穷，这比滤波器情形更易处理。本文贡献可归为四点：把数字交叉调制表述为逐采样隐式系统并阐明存在性、唯一性与分支选择；把延迟、迭代、平均与根跟踪统一为从上 1 采样点出发的逐采样迭代家族；对比原生采样率与 64× 过采样下的动力学与频谱行为；提供可在实时运行的 SuperCollider 单元生成器与 JUCE 音频插件实现。

### 把交叉调制写成逐采样隐式系统：四种解法的统一迭代家族与信号规格

与最近的数字交叉耦合振荡器写法相比，本文的实质增量不是增加振荡器数量，而是把每采样点计算从显式递推改为隐式方程求解，并系统比较 4 种解法。信号规格在全文统一：原生采样率 \(f_s\) = 48 kHz，64× 过采样时内部速率约为 3.07 MHz，经线性相位 FIR 抗混叠滤波后抽取，载波频率 \(f_c\) = 200 Hz，调制频率 \(f_m = f_c · φ\)，其中 \(φ = (1 + √5) / 2\) 为黄金比例，两相位构成二维环面上的刚性准周期旋转，因频率比为无理数而永不重复。耦合系数 \(β\) 在 [0, 3.5] 内扫描，输出始终限制在 [-1, 1] 内。

以下教学例子帮助跟踪端到端数据流，取原生采样率下 1 秒声音为例。1 秒对应 48,000 个采样点，每个采样点依次完成三步。第一步推进相位，\(φ_{c, n}\) 与 \(φ_{m, n}\) 各自加上固定增量 \(Δφ_c\) 与 \(Δφ_m\)，仍为两个标量相位。第二步形成调制参量，延迟方案直接取上 1 采样点的 \(y_{n-1}\) 与 \(x_{n-1}\)，隐式方案则把未知量 \(y_n\) 与 \(x_n\) 与历史均值组合成待求方程。第三步经正弦非线性得到当前输出对 \((x_n, y_n)\)，维度始终为二维标量对，不存在通道数或码本维度扩张，未披露额外特征维度即如实缺失。过采样时同样流程在 3,072,000 个内部采样点上重复，最终只保留抽取后的 48,000 个输出点。

4 种实现构成同一迭代家族，均从上 1 采样点解出发。第一种是双延迟显式映射，每采样点 1 次并行更新，作为基线。第二种是定点迭代，每采样点交替执行 \(y^{(k+1)} = sin(φ_m + β x^{(k)})\) 与 \(x^{(k+1)} = sin(φ_c + β y^{(k+1)})\)，共 \(N\) = 16 次扫描，\(N\) = 1 时恰为单延迟变体，更新顺序决定延迟落在 \(x → y\) 还是 \(y → x\) 路径。第三种是梯形平均隐式系统，用 \(β / 2 (y_n + y_{n-1})\) 代替 \(β · y_n\) 并推进到半步相位，每采样点用 Newton - Raphson 求解。第四种是根跟踪，直接求解原方程并在多解中选最接近上 1 采样点者，实时版用牛顿精修加短区间扫描确认，输出与逐点全扫描逐采样点一致。

推理与部署采用同一 C++ 数字信号处理核心，被 SuperCollider 单元生成器与 JUCE 格式的 VST3 / AU 音频插件共享，经 Python 的 Numba 加速实现交叉验证。实现方式与迭代次数可在运行时切换，延迟、定点迭代 \(N\) = 16 与梯形牛顿 \(N\) = 8 在 Ryzen AI 9 365 单核上分别约为每采样点 31 ns、440 ns 与 430 ns，对应 48 kHz 下约 670×、48× 与 49× 实时，根跟踪在 \(β\) = 1.4 时约为 440 ns，最坏 \(β\) = 3.5 时约为 660 ns，同样可实时运行且可被过采样。过采样分支经线性相位 FIR 抽取，比较条件固定为相同相位序列，保证差异只来自环路解法而非驱动不同。

### 三种隐式求解器如何选分支：定点迭代、平均化牛顿与连续跟踪

定点迭代直接求解原隐式方程，每采样点从 \((x_{n-1}, y_{n-1})\) 出发交替更新，更新顺序不同即对应两种单延迟形式，这是理解显式与迭代同属一族的关键。由 Banach 不动点定理，\(β \lt  1\) 时迭代全局压缩到唯一解，与分支选择无关。在 \(β\) = 1 边界之上压缩性不再保证，实测中固定 \(N\) = 16 的迭代不再收敛，而是在共存分支间循环，此时它不再是方程求解器，而是自成合成映射，其输出仍有界但已偏离隐式解。这种从求解器到独立动力系统的转变，解释了后文分岔图中 \(β\) ≈ 1.0 至 \(β\) ≈ 1.6 段出现组织化弯曲带而非混沌散点的原因。

梯形方案不是对微分方程的离散化，因为耦合本身是代数而非积分结构，作者明确将其作为设计原则借用：把瞬时耦合 \(β · y_n\) 换成两点平均 \(β / 2 (y_n + y_{n-1})\)，相位推进到半步 \(φ_{c, n-1 / 2}\)。平均在调制通路上形成一个在奈奎斯特处有零点的单零点低通，因此该系统是对原方程的修改而非透明求解。收益是每个未知量看到的耦合降为 \(β / 2\)，压缩保证从 \(β \lt  1\) 扩展到 \(β \lt  2\)，更多历史平均可进一步扩展边界，但会更重地滤除调制。每采样点用 Newton - Raphson 求解该平均系统，修正步由正弦导数闭式给出，并经 \(Δx ← r tanh(Δx / r)\) 限幅，其中 \(r\) = 0.5 以防过冲，在 \(β \lt  2\) 时分母远离零而恒有定义。

限幅与回退保护使求解器在全部测试中表现稳定：在 \(β \lt  2\) 的 260,000,000 个渲染采样点中保护从未触发，在 \(β\) ∈ {2.5, 3.0} 的 30 s 压力渲染中同样未触发，每次都在 \(N\) = 8 次内收敛到机器精度。根跟踪则不解修改系统而直接解原方程，把第二式代入第一式化为单变量方程 \(g(x) = x - sin(φ_c + β sin(φ_m + β x)) = 0\)，其解必在 [-1, 1] 内且满足 \(g(-1) ≤ 0 ≤ g(1)\)，经密集扫描加二分法定位全部符号变化，可达机器精度，无需导数且无未定义输出风险。扫描间距以下的极近根对或相切零点可能短暂漏检，原文如实保留这一限度。

多解共存时必须显式选分支，根跟踪选择每 1 采样点最接近上 1 采样点者，以连续性跟踪分支，仅在分支消失处跳变。在 \(β \lt  1\) 解唯一时全部规则重合，在 \(β\) = 1.4 时扫描发现最多 3 个解，在 \(β\) = 3.5 时最多 7 个解。连续性本身只是选择规则之一，同样可选择最小解或带迟滞保持，每种规则都满足方程但给出不同信号，因此解法选择即音乐与音色设计选择。迭代法隐式地以前一样本为初值实现连续偏好，而根跟踪把规则摆到明面，并用 \(|g′| ≤ 1 + β^2\) 界定未检解的最接近距离，仅在检查失败或分支消失时重跑全扫描，从而以约迭代法相当的代价实现实时。

### 分岔图与频谱扫描证明延迟是另一种动力系统：伪影位置与过采样的限度

#### 低耦合一致与强耦合分叉的分岔证据

评测在两种采样条件下对照，原生 \(f_s\) = 48 kHz 与 64× 过采样内部约 3.07 MHz，最后经线性相位 FIR 抽取，保证可听带内可比。驱动固定为 \(f_c\) = 200 Hz 与 \(f_m = f_c · φ\) 的黄金比例，\(β\) 在 [0, 3.5] 内连续扫描，4 秒扫完全程，比较使用相同相位序列，差异只来自环路解法。为理解长期动力学是否同属一个系统，先看分岔图随 \(β\) 的演化，横轴为耦合强度 \(β\)，纵轴为输出 \(x_n\)，4 个横条自上而下对应延迟、定点迭代、梯形牛顿与根跟踪，左端一致与右端分化即判定依据。

[![原论文 Figure 1：Bifurcation diagrams at 48 kHz for the four realisations, including the tracked solution of (2),…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-1.png)

*论文图 1：48 kHz 下四种解法随耦合强度变化的分岔图，比较长期值的分布与分支结构（原论文 Figure 1）。*

像素显示横轴 \(β\) 从 0.0 至 3.5，仅最下方面板标注 \(β\)，纵轴 \(x_n\) 从 -1 至 1，四面板均为密集散点而非单线。在 \(β \lt  1\) 左段四色都呈细密准周期填充，基本一致。进入 \(β\) ≈ 1.4 后顶部蓝色延迟条带转为无结构的宽幅弥散，中部橙红色定点迭代在 \(β\) ≈ 1.0 至 \(β\) ≈ 1.6 保留组织化弯曲带，其后转入循环导致的散乱。深红色梯形牛顿分支最整齐，直至 \(β\) ≈ 2.5 与底部绿色根跟踪的带几何视觉重合，其后出现原文所述的噪声垂直突发，而绿色根跟踪全程保持从低 \(β\) 连续演化的光滑弯曲带，无混沌散点。

#### 持续亮带的位置与过采样的消除限度

分岔差异必须落到可听频谱才能判伪影轻重，接着看 \(β\) 从 0 至 3.5 在 4 秒内扫描的语谱图。该组为二行二列四面板，左上延迟、右上定点迭代、左下梯形牛顿、右下根跟踪，横轴下方为时间单位 s，上方对应 \(β\)，纵轴为频率单位 Hz，范围至 24,000 附近，亮色为高能量，黑色为低能量，延迟独有的水平亮带是判定重点。每面板时间跨度均为 4 秒，亮带是否延续到末端决定伪影是否持续。

[![原论文 Figure 2：Spectrograms of a β-sweep from 0 to 3.5 over four seconds at 48 kHz, ωm/ωc= φ, for the four…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-2.png)

*论文图 2：48 kHz 下耦合强度在四秒内扫描的语谱图，延迟独有约 12 kHz 持续亮带（原论文 Figure 2）。*

像素中左上延迟面板在时间约 1.3 s 即 \(β\) ≈ 1.2 处突然出现一条位于约 12 kHz 的持久明亮水平带并延续到末端，对应 \(f_s / 4\) 伪影，其余三面板无此亮带，右上连续展宽无突变，左下展宽最晚，右下最平滑。机理上双路径延迟形成等效 2 采样反馈环，符号交替时能量聚于 \(f_s / 4\)，单延迟则因 1 采样往返而聚于 \(f_s / 2\)。64× 过采样把内部 \(f_s / 4\) 推到约 768 kHz 而消除亮带，但在 \(β\) = 1.4 处带平均偏差仅从 9.0 dB 降到 1.9 dB，残差非零且未恢复分支结构。

### 波形抖动、相图弥散与李雅普诺夫指数共同定位混沌来源

#### 逐采样抖动与分支跳变的时域对照

时域波形把频谱差异还原为逐采样抖动，先看 10 ms 片段在两个强耦合点的对照。上下面板分别对应 \(β\) = 1.4 与 \(β\) = 1.8，横轴为时间单位 ms，纵轴为输出 \(x[n]\)，4 条曲线为蓝色延迟、浅橙定点迭代、深红梯形牛顿与绿色虚线根跟踪，延迟的逐点高频振荡与后两者平滑线的反差是观察重点。跳变时刻的错位程度反映分支选择差异，值得对照分支消失处的陡沿。

[![原论文 Figure 3：Time-domain waveforms (10 ms excerpt) at 48 kHz for β= 1.4 and β= 1.8, ωm/ωc= φ.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-3.png)

*论文图 3：48 kHz 下两个强耦合点的 10 ms 波形片段，延迟振荡与平滑解的对照（原论文 Figure 3）。*

像素显示在 \(β\) = 1.4 上图中蓝色延迟在约 4 ms 至 8 ms 段出现大幅逐采样锯齿振荡，峰峰值接近全幅，而深红与绿色虚线几乎重合为平滑大起伏，仅在约 1 ms 与约 9 ms 的分支跳变处出现陡沿且三者跳变时刻略有错位，浅橙定点迭代大体平滑但在约 3 ms 附近偏离。在 \(β\) = 1.8 下图中蓝色与浅橙抖动范围扩大且互相分离，深红与绿色仍保持重合的主干轮廓，说明梯形平均系统在该速率下最接近原方程的连续跟踪解，而延迟与截断迭代已是不同波形。

#### 状态空间弥散与轨道几何的相图证据

状态空间相图把波形差异展开为轨道几何，再看 \(x_n\) 对 \(y_n\) 的相图矩阵。该图为三行四列共 12 个子图，行对应 \(β\) ∈ {0.8, 1.4, 2.0}，列对应延迟、定点迭代、梯形牛顿与根跟踪，横纵轴均为 -1 至 1，弱耦合应同为环面绕线，强耦合的弥散与否即记忆是否引入新维度的证据。每列颜色固定，蓝色、橙红、深红与绿色分别对应 4 种解法。

[![原论文 Figure 4：Phase portraits (xnvs. yn) at 48 kHz for β∈0.8, 1.4, 2.0 (columns: delayed, FPI, trapezoidal…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/4b8eb91ef71d/figure-4.png)

*论文图 4：48 kHz 下三个耦合强度的相图矩阵，比较轨道几何与弥散程度（原论文 Figure 4）。*

像素显示首行 \(β\) = 0.8 四列均为相似的交叉闭合曲线，差异仅在细节。在 \(β\) = 1.4 中行蓝色延迟已呈杂乱交叉网并布满点状弥散，橙红定点迭代缩为少量曲线反映其分支间循环，深红与绿色仍为清晰的 3 分支轨道且几乎重合。到底行 \(β\) = 2.0 蓝色延迟近乎均匀填满整个方形，橙红亦呈密集散射，而深红与绿色仍保持相干的斜线加竖弧几何，验证平均系统在 \(β \lt  2\) 压缩区内紧贴原方程，延迟的均匀填充虽密但按后文指数仍未进入混沌。

#### 条件指数与连续对应物证伪混沌归属

敏感依赖用条件最大李雅普诺夫指数 \(λ\) 度量，两条轨迹共享同一相位序列，仅输出初态微扰，看指数分离为正还是衰减为负。原文报告延迟与固定 \(N\) 定点迭代仅在高 \(β\) 出现正指数，分别自 \(β\) ≈ 2.3 与 \(β\) ≈ 2.0 起，梯形牛顿全程为负，根跟踪在全部测试 \(β\) 未见指数分离记为 0，其信号为准周期加分支消失处的有限跳变。由此低 \(β\) 宽带结构并非混沌，而是准周期驱动塑造的复杂非混沌吸引子。连续对应物为相位环面上的二维自治流，数学上不可能混沌，混沌需至少 3 维，模拟交叉调制的额外维度来自硬件或更多振荡器，初步实验中 3 个数字振荡器成环即够。对双振荡器，敏感依赖只来自离散解法引入的记忆。

### 假设边界、复现前提与工程选型：何时可用延迟、何时必须跟踪分支

结论成立依赖若干明确假设：耦合对称且与频率无关，两方向同取 \(β\)，非对称 \(β_1 ≠ β_2\) 只列为未来工作。调制形式为相位调制而非真频率调制，真调制将化为两个微分方程，梯形积分才回归本义。振荡器恰为两个且频率比取黄金比例无理数，驱动永不重复，相空间为二维环面。3 个及以上振荡器网络可出现连续时间混沌，本文双振荡器无混沌的断言不外推到该情形，频率比取有理数时的锁相行为亦未系统测试。

未验证范围同样清晰：过采样只测到 64× 条件，延迟偏差从 9.0 dB 降到 1.9 dB 但残差非零，渐近是否归零留白，且比较只针对连续性分支规则，换最小解或迟滞规则将得到不同信号。牛顿保护在 \(β \lt  2\) 的 260,000,000 个采样点与 \(β\) ∈ {2.5, 3.0} 的 30 s 压力渲染中均未触发，但超出后唯一性已无保证。评测无人工听测，神经代理指标如 UTMOS、DNSMOS、NISQA（均为神经代理客观指标）等均未使用，只有 Welch 频谱偏差与编号音频示例 1 至 7，听感差异需自行对照，原文未提供量化的听测置信区间。

复现需区分三件事：算法是否公开、权重是否可下载、系统是否可直接运行。本文无模型训练阶段，复现即运行数字信号处理代码。原文声称 C++ 核心、SuperCollider 单元生成器、JUCE 插件与 Python 分析脚本及编号音频均在伴随仓库，论文图表由 Numba 加速的 Python 脚本生成。但本次收到的作者资源核查显示链接 <https://github.com/lucdoebereiner/ZDFFMSMC> 当前返回 404 而不可用，因此代码与演示当前不可用，无法确认开箱运行，许可与分支细节也无法核对，复现前须先找回有效仓库或按公式重写求解器。

工程选型上，弱耦合或慢变信号用单采样延迟已足够，误差随带宽与采样率之比缩小且代价最低。强耦合音乐应用需在组织性与忠实性间权衡：梯形牛顿在 \(β \lt  2\) 有唯一解保证，分支最整齐且与跟踪解视觉重合至 \(β\) ≈ 2.5，代价约 430 ns；根跟踪直接满足原方程并显式执行连续性选择，代价相近但随分支增减浮动，适合把分支跳变本身作为作曲参数的场合。有试听页时建议对照编号音频 1 至 7，先听延迟在 \(β\) ≈ 1.2 后是否出现约 12 kHz 持续亮带对应的哨声，再对比梯形与跟踪的平滑展宽，不虚构超出仓库的听感，未来可探非对称耦合、真频率调制与三振荡器环网。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原生采样率 f_s = 48 kHz，64× 过采样内部约 3.07 MHz，经线性相位 FIR 抗混叠滤波后抽取，载波 f_c = 200 Hz，调制频率为载波乘黄金比例，耦合系数扫描 0 至 3.5，输出限于负 1 至 1，频谱偏差按 20 Hz 至 20 kHz Welch 对数功率谱平均绝对差计量
- **训练与评测数据**：无模型训练阶段，纯数字信号处理合成与分析，评测为固定相位序列下的渲染对照，原生与 64× 条件，耦合强度连续扫描与固定切片，无外部数据集划分与语种
- **算力与训练耗时**：Ryzen AI 9 365 单核实测，Python 经 Numba 加速的分析脚本生成图表，无 GPU 训练，C++ 核心被 SuperCollider 与 JUCE 共享
- **核心超参数与配置**：定点迭代 N = 16，梯形牛顿 N = 8，步长限幅 r = 0.5 经双曲正切，压缩保证为原方程小于 1 与平均系统小于 2，根跟踪用密集扫描加二分与导数界确认
- **推理速度与部署开销**：延迟约每采样点 31 ns 约 670× 实时，定点迭代约 440 ns 约 48× 实时，梯形牛顿约 430 ns 约 49× 实时，根跟踪在 1.4 约 440 ns 最坏 3.5 约 660 ns，均在 48 kHz 单核可实时运行且可被过采样
- **开源产物与协议状态**：原文声称提供 C++ 核心、SuperCollider 单元生成器、JUCE 格式 VST3 与 AU 插件、Python 脚本与编号音频的伴随仓库，但本次收到的链接返回 404 当前不可用，无法确认代码与演示的直接运行状态
- **附录与补充材料要点**：无独立附录证明，正文仓库提及含 64× 过采样分岔图、相图、波形与编号音频 1 至 7 及完整过采样研究，未来工作列为非对称耦合、真频率调制与三振荡器以上网络

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 6.1/10 | 清晰度 8.1/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24023798`
- 会议来源：[官方记录](https://zenodo.org/records/24023798) · [官方 PDF](https://zenodo.org/api/records/24023798/files/Paper_136.pdf/content)
- DOI：`10.5281/zenodo.24023798`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将交叉调制重写为每采样隐式系统并以Brouwer不动点定理与Banach收缩定理交代任意β解存在且β<1唯一，理论基础扎实。

- 核心优势：在原生48kHz与64×过采样下系统对比四种实现的分岔图、语谱图、波形、相图与条件Lyapunov指数，动态与频谱证据链完整。

- 核心优势：在Ryzen AI 9 365单核实测每样本耗时与实时倍率，延迟约31ns而迭代与跟踪约430-440ns且可实时运行，部署实测具体可核对。

- 主要短板：定量谱偏差仅在β=1.4单点报告9.0dB降至1.9dB且无置信区间与人工主观MOS/ABX，仅编号音频示例供试听，感知验证缺失。

- 主要短板：评估固定为fc=200Hz与黄金比例频率比且Lyapunov重归一化间隔与轨迹长度未披露，未检验有理比锁定区与多β泛化稳定性。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
