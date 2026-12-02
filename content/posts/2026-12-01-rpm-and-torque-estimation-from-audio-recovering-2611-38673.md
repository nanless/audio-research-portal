---
title: "RPM and Torque Estimation from Audio: Recovering Engine Operating Parameters from Harmonic Structure and Rotational Dynamics"
date: 2026-12-01
draft: false
tags: [声学系统参数估计, 信号处理, 环境声, RNN]
categories: [论文速递]
description: "针对无遥测录音缺少转速与负荷的问题，该文以对数网格阶次能量加惩罚相对加速度变化的解码器恢复转速，并以解码转速处阶次带轮廓循环估计归一化负荷强度，在验证留出会话平均 R2 达 0.819 与符号正确率 90% 至 95% 的同时，以未见机型与新采集链绝对读数失效为代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38673"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从声音恢复发动机转速与负荷强度：对数阶次能量与旋转动力学解码"
paper_digest_original_title: "RPM and Torque Estimation from Audio: Recovering Engine Operating Parameters from Harmonic Structure and Rotational Dynamics"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38673v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38673v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38673v1.pdf"
paper_digest_primary_task: "声学系统参数估计"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.acoustic-parameter-estimation","label":"声学系统参数估计"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.environmental","label":"环境声"},{"facet":"method","id":"method.rnn","label":"RNN"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对无遥测录音缺少转速与负荷的问题，该文以对数网格阶次能量加惩罚相对加速度变化的解码器恢复转速，并以解码转速处阶次带轮廓循环估计归一化负荷强度，在验证留出会话平均 R2 达 0.819 与符号正确率 90% 至 95% 的同时，以未见机型与新采集链绝对读数失效为代价。"
paper_digest_reader_sections: [{"heading":"无遥测录音中转速可听而绝对转矩不可辨的根源","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"对数网格前端与旋转动力学解码串起的转速负荷链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"白化与对数网格上平铺核如何不漏掉候选间谐波","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三窗口分辨与拖尾矛盾及二阶解码对抖动的惩罚","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"阶次带轮廓与谐波噪声比到负荷强度的循环估计","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"转速命中率与负荷误差在留出会话与未见机型上的分化","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨机型与跨采集链泛化失效与可复现性边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Audio Research & Development Impulse Audio Lab GmbH Munich, Germany"],"name":"Robin Doerfler"},{"affiliations":["Audio Research & Development Impulse Audio Lab GmbH Munich, Germany"],"name":"Beat Rossmy"}]
paper_digest_abstract_sha256: "6eb754c96d0fbee1f8afdc1d991b2dd0a769586dc8fb5fe1da92ac7eb8ae344f"
paper_digest_sidecars: {"citation.bib":{"sha256":"a68402d36b3bbbc6f8a4b959d63174bae398214b52f66d8ff9db75e78acc37c2","url":"/audio-research-portal/client/papers/2026-12-01/2611-38673/citation.bib"},"citation.json":{"sha256":"de9c9131827fd195678b4a0b827d7f70baba564f64cd88f776ab42034bfc9726","url":"/audio-research-portal/client/papers/2026-12-01/2611-38673/citation.json"},"citation.ris":{"sha256":"ce920194bc568ae682269fbc9977444a84e88aa4e58fe3dad0349cd0fdc00fc4","url":"/audio-research-portal/client/papers/2026-12-01/2611-38673/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a440e522778b96e141edc894cdce3f6f3d1ce67f96bc77ed36f45526ef0a795d","url":"/audio-research-portal/client/papers/2026-12-01/2611-38673/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "80e93e2708ca9d938ae0e3bccb04594796c1b20c1b07828405891452ed55988d"
paper_digest_api_reader_plan_sha256: "b3a68cceeee38866c4d1ed00950de1c4a341b8746496738e46be1c7cf5fa5ead"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2e63cbf96cfe5455c0962c053e08e2dcaf34a22b5a6f1fbab64f159dfacab10d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "c5bb7479b2bf31d9abb67dbf9c8592f82f26a237b47e10bc2c2849846f312f98"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7929cff7ffc0a424e9fe1df34ffa9bc91b0a6eb58f0068a0bd366498bcb41c9c"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5b28b22e512c0978164e0112c80439a4953766a08b421a28e2b382da2ec19b05"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从声音恢复发动机转速与负荷强度：对数阶次能量与旋转动力学解码

> 英文题目：*[RPM and Torque Estimation from Audio: Recovering Engine Operating Parameters from Harmonic Structure and Rotational Dynamics](https://arxiv.org/abs/2611.38673v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Robin Doerfler：Audio Research & Development Impulse Audio Lab GmbH Munich, Germany
- Beat Rossmy：Audio Research & Development Impulse Audio Lab GmbH Munich, Germany

## 📌 核心摘要

**问题与瓶颈：** 主动声音设计与数据驱动发动机合成需要转速与转矩作为控制信号，而存档录音与在线视频缺少转速表或总线遥测，只能以响度代理负荷。响度存在根本歧义，相同声级可对应加速牵引与滑行倒拖，不同发动机同一声级对应不同做功强度。转速藏在谐波阶次位置中，600 rpm 怠速时相邻半阶仅相隔 5 Hz，需约 600 ms 长窗才能分开，而 1500 rpm/s 爬升时 4 阶在 600 ms 内扫过 60 Hz，12 阶扫过 180 Hz，稳态分辨与瞬态跟踪直接冲突。通用基频跟踪器每帧只给一个周期，换算转速还需已知谐波序号，而惯量与负载转矩未知使绝对转矩无法仅从声音唯一确定。

**核心思路与方法架构：** 核心洞察是在对数转速网格上相对转速变化使所有阶次平移相同候选数，等比爬升可免代价通行，而相对负荷藏在阶次带级与带间底噪对比中。每 64 ms 取一帧，分别以 128 ms、512 ms 与 2048 ms 居中 Blackman 窗截取并白化去包络，在 600 rpm 至 9000 rpm 间 512 个对数候选上以平铺核对 24 个半阶至 12 阶谐波带积分得到阶次能量，前端无可学习参数。帧级阶次和归一化为转速分布，或经学习评分器结合缸数消除倍频程模糊，再由 Viterbi 解码在候选与路径速度状态上惩罚相对变化率之变化，输出经 ±3 步加权插值得到转速估计。负荷支路在解码转速处取 512 ms 窗原始功率谱的 24 维 ±3 % 带级、8 阶以下谐波噪声比及转速与其变化率共 27 维，送入两层 128 单元门控循环单元估计 0 至 1 负荷强度。负荷估计器在解码转速特征上训练并对整会话带级施加 ±12 dB 公共随机增益，推理按 64 ms 推进并可在多传声器间平均。

**关键实验与核心代价：** 在三台发动机拟合、在留出录音上评分的转矩解释度比较中，响度解释转矩方差 R2 为 0.18 至 0.52，惯量模型为 0.23 至 0.68，阶次带能量加转速为 0.86 至 0.95。在 163 段真实验证录音共 67 827 帧的转速评测中，无学习无发动机知识的平坦阶次和加解码在 5 % 容差命中率 c5 上为 0.718，高于给定最佳谐波序号的最强可比基线 PESTO 的 0.616，在 2 % 容差命中率 c2 上为 0.709，高于 PESTO 的 0.569。完整系统结合缸数后 c5 为 0.957，c2 为 0.948，平均相对误差为 2.4 %，低于平坦和的 19.9 %。负荷强度在验证集留出会话上每传声器平均绝对误差为 0.090，R2 为 0.756，符号正确率为 0.905，会话平均后为 0.082、0.819 与 0.929，在测试发动机上每传声器为 0.118、0.640 与 0.914，会话平均恢复至 0.099、0.781 与 0.954。关键代价是 2048 ms 窗在 0 至 100 rpm/s 稳态段 c5 为 0.84，高于 512 ms 窗的 0.67，但在 500 至 1500 rpm/s 爬升段跌至 0.17，低于 512 ms 窗的 0.66，而二阶解码将 1500 rpm/s 以上高速爬升段命中率从一阶的 0.15 提升至 0.21。

**适用边界与深读导览：** 结论成立依赖底盘测功机为主的干净录音、无路面风噪与交通噪声，参考转矩为电控单元估计而非轴端实测，且换算为 N·m 需已知倒拖与全负荷曲线而换算误差未经实测。负荷读取绑定训练发动机与录制链路，在未见型号四缸机上录音内跟随恒速负荷斜坡仅解释 0.32 方差，跨录音混合方差完全丢失，故尚不能直接用于未知链路存档，深读可看第 III 章平铺核构造与图 2、第 IV 章式 (6) 解码与图 4、第 V 章与第 VII-B 节带级输入与表 3 消融。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无遥测录音中转速可听而绝对转矩不可辨的根源

主动声音设计把阶次幅值映射到转速与转矩，数据驱动合成把录音声学建模为控制信号的函数，阶次分析也以转速为参考。转速计、测功机与车辆总线本可直接给出两路信号，但存档、采样库与在线视频只有麦克风波形。响度曾被用作第二控制，却在爬升与倒拖中出现歧义，同一声级在不同发动机上也代表不同做功强度。

四冲程发动机每缸每两转排气一次，声谱在 \(k\) 阶与旋转频率 \(frot\) 乘积处出现分量，旋转频率由转速 \(ω\) 除以 60 得到。等间隔点火只在点火阶及其倍数上辐射，缸间差异填满其间半阶。候选转速的阶次能量把其全部谐波可解释的谱占比加总，在真值处见峰并在高低八度处再见峰，缸数未知时无法单凭峰位确定倍频程。

\[\Theta\,\tfrac{2\pi}{60}\,\dot{\omega}=\tau-\tau_{\mathrm{L}},\]

该式把曲轴角加速与净转矩联系起来，\(Θ\) 为折算到曲轴的有效转动惯量，\(τ\) 为发动机转矩，\(τL\) 为负载转矩，系数 \(2π\) 除以 60 把单位从每秒转数换算到弧度每二次方秒。惯量随整车质量与挡位变化，负载转矩随坡度变化，声音不携带两者信息。稳速时发动机转矩恰与负载平衡，平路小而上坡大，加速度只给出净转矩符号而留下幅值开放，净转矩相对 64 ms 帧变化缓慢则成为解码的物理依据。

\[\lambda=\clip\!\left(\frac{\tau-\tau_{\mathrm{drag}}(\omega)}{\tau_{\mathrm{WOT}}(\omega)-\tau_{\mathrm{drag}}(\omega)},\,0,\,1\right),\]

该式把转矩放在倒拖底线 \(τdrag\) 与全开油门顶线 \(τWOT\) 之间做归一化，限幅把越界截到 0 到 1，两条曲线按每台发动机标定转矩拟合。0 为最深倒拖，1 为该转速满负荷，与发动机尺寸无关。语料中两台发动机峰值分别为 304 N·m 与 803 N·m，300 N·m 令前者饱和而仅占后者不足 40%，归一化后同一估计器可跨机学习负荷强度。

### 对数网格前端与旋转动力学解码串起的转速负荷链路

系统先把 8 kHz 重采样信号经 128 ms、512 ms 与 2,048 ms 3 种居中窗切帧并做谱白化，再在 600 rpm 至 9,000 rpm 的 512 点对数网格上计算每个候选的阶次能量。平坦阶次和把三窗与 24 个阶次等权相加并归一为转速分布 \(Pt\)，可选学习评分器再读入缸数以消除倍频程歧义。旋转动力学解码器把分布连成一条转速轨迹，负荷估计在解码转速处读取带轮廓与谐波噪声比并输出负荷强度，再由底线与顶线换算为转矩。

[![原论文 Fig. 1：The microphone signal, windowed with lengths \\ell and whitened, gives the order energy E_t(\\ell,k…](https://arxiv.org/html/2611.38673v1/fig_chain.png)](https://arxiv.org/html/2611.38673v1/fig_chain.png)

*论文图 1：麦克风信号经三窗口白化与阶次能量到转速分布再到负荷强度与转矩的完整流程（原论文 Fig. 1）。*

流程图从左至右以箭头串起固定白框与学习蓝框，三窗口与白化先给出阶次能量色块，平坦阶次和以实线直达转速分布，学习评分器以虚线并联。转速分布经解码器得到估计，原始 512 ms 谱的带轮廓与 HNR（谐波噪声比）连同转速及其变化率送入门控循环单元，输出负荷强度后再与底线顶线合成转矩，解码转速的回送箭头标明负荷读取依赖转速精度。

取 1 秒 8 kHz 输入为例，共 8,000 个采样，每 64 ms 一帧约产生 16 帧。每帧 3 种窗谱经白化后与平铺核加权，在 24 个阶次与 512 个候选上形成 3 × 24 × 512 个能量值。跨阶次与跨窗平均并归一得到 512 维分布，维特比搜索在候选与路径速度状态上求最优轨迹，再在正负 3 步内按分布加权内插得连续转速。负荷侧在解码频率处取 24 个带能量加 1 个谐噪比再加转速与变化率，共 27 维输入逐帧送入循环估计。

无学习配置只用平坦阶次和与解码器，不读缸数而保留倍频程峰，完整系统则以学习评分器读入转速与缸数以选定倍频程。前端与解码器均无可学习参数，负荷侧两层门控循环单元为唯一学习模块并在解码转速特征上训练。评测同时报告无学习前端加解码的命中率与完整系统的命中率，以分离网格与动力学先验的贡献和缸数知识的增益。

### 白化与对数网格上平铺核如何不漏掉候选间谐波

白化先在对数谱上减去 29 Hz 高斯平滑包络并按最大值归一，保留阶次线而抹去麦克风位置带来的包络差异。候选网格取 512 点对数分布于 600 rpm 至 9,000 rpm，相邻差 0.00765 倍频程即 0.531%，每倍频程 131 个候选，步长由 600 rpm 处 3.2 rpm 增至 9,000 rpm 处 48 rpm。相对转速变化使全部阶次移动相同候选数，爬坡斜率与倍频程误差在任意转速与阶次下形状一致。

\[E_{t}(\ell,k,r)=\sum_{f}\psi(f,\ell,k,r)\,\tilde{X}_{t}(f,\ell),\]

该式把白化谱以核 \(ψ\) 加权求和，\(ℓ\) 为窗长，\(k\) 取 0.5 至 12 的 24 个阶次，\(r\) 为候选转速。核把候选单元内所有速度的阶次频率以 1.5 个频点宽高斯平均并归一到单位质量，相邻单元频带相接从而铺满频率轴。低速低阶时带宽远小于一频点，高速高阶时 9,000 rpm 处 12 阶带宽达长窗 20 个频点，爬升中各阶涂抹的候选数保持一致。以下三面板像素直接展示两种核在低中高转速下对候选间纯音的漏收差异，可先看填充与虚线形状再看顶部数字。

[![原论文 Fig. 2：Kernels \\psi of order k=12 over frequency f for five neighbouring candidates r, near (a) 799, (b)…](https://arxiv.org/html/2611.38673v1/fig_capture.png)](https://arxiv.org/html/2611.38673v1/fig_capture.png)

*论文图 2：第 12 阶在低中高转速下平铺核与点采样核对候选间纯音的收集差异（原论文 Fig. 2）。*

三面板横轴为频率 \(f\) 以 Hz 计，纵轴为相对核权重，实线填充为平铺核，虚线为点采样核，灰线为位于两候选正中的稳态纯音。面板分别居中于 799 rpm、3,005 rpm 与 8,010 rpm，顶部标注相对候选上纯音的收集份额，平铺核均为 1.00，点采样核依次为 1.00、0.35 与 0.00。低速时两核几乎重合，中高速时点采样核间张开缺口而平铺核展宽成相接方块，单位质量使宽瓦片峰值更低。实录上两核命中率相差 2 个百分点以内，平铺在不损失精度下闭合了候选间隙。

斜坡在窗内按因子改变转速，\(k\) 阶扫过的带宽为 1 阶的 \(k\) 倍，核宽度同比例增长使各阶覆盖相同候选数，加总时保持对齐。固定窗主瓣以 Hz 计则对低阶模糊更多候选，这是短窗合并相邻阶次而长窗在爬升中涂抹的另一来源。三窗分工与解码平滑共同决定最终轨迹，下一节以稳态与爬升像素说明窗长取舍。

### 三窗口分辨与拖尾矛盾及二阶解码对抖动的惩罚

#### 稳态分辨与爬升拖尾对窗长的相反要求

600 rpm 处相邻半阶相距 5 Hz，窗主瓣正负 3 除以窗长到第一零点，长窗 2,048 ms 才能分开怠速阶次，短窗主瓣则把相邻阶次合并为一条宽脊。爬升按 1,500 rpm 每秒计，\(k\) 阶每秒移动 25 \(k\) Hz，600 ms 内 4 阶扫过 60 Hz 而 12 阶扫过 180 Hz，长窗脊被拉成斜带而 128 ms 脊仍保持宽度。下组像素以同一八缸机麦克风对比三窗在稳态与爬升中的脊形态，可先看横轴候选与纵轴阶次的对应再看白色等频线走向。

[![原论文 Fig. 3：Order energy E_t(\\ell,k,r) of one microphone of an eight-cylinder engine over the 24 orders and the…](https://arxiv.org/html/2611.38673v1/fig_views.png)](https://arxiv.org/html/2611.38673v1/fig_views.png)

*论文图 3：八缸机在稳态与爬升中三窗口阶次能量脊的宽窄与拖尾对比（原论文 Fig. 3）。*

左右两大列分别为稳态 2,418 rpm 与以约 1,076 rpm 每秒经过 2,430 rpm 的爬升，上下三行分别为 128 ms、512 ms 与 2,048 ms，横轴为候选 \(r\) 由 600 rpm 至 9,000 rpm，纵轴为阶次 \(k\) 由 1 至 12，颜色按每面板归一。白色曲线标出在标定转速最强五阶上读取同一谱线的阶次候选对，白色实线为 \(ω\)，虚线为 \(ω\) 除以 2 与 2 倍 \(ω\)。稳态下长窗脊最锐，爬升下长窗在 1,385 rpm 至 3,647 rpm 间涂抹而短窗仅在 2,365 rpm 至 2,505 rpm 间移动，倍频程处亦见平行脊。

#### 惩罚相对加速度变化的二阶维特比路径

解码器每帧读入分布 \(Pt\)，平坦阶次和版本无参数而保留倍频程峰，学习评分器版本另读缸数。路径速度 \(vt\) 定义为相邻帧对数转速差除以网格步 \(δ\)，即每帧移动候选数，度量相对变化率。搜索在候选与速度状态上进行，斜率限于正负 48 个候选每帧，相当于一帧内至多变化 29%，600 rpm 处 1,500 rpm 每秒的爬升每帧变化 16% 仍在界内。解码后再在正负 3 步内按分布加权内插，步进 0.531% 化为连续估计。下式给出以 nat 计的对数似然减去加速度代价的目标。

\[\arg\max_{r_{1},\dots,r_{T}}\sum_{t=1}^{T}\log P_{t}(r_{t})-\kappa_{\mathrm{a}}\sum_{t=3}^{T}\big((v_{t}-v_{t-1})\,\delta\big)^{2}\]

目标首项累加各帧对数概率，次项以权重 \(κa\) 为 512 惩罚路径速度变化乘 \(δ\) 后的平方，即以倍频程每帧平方计的二阶差分。直线爬坡斜率恒定而不花代价，抖动或跳变则按平方付出大代价，一阶解码惩罚斜率本身会在持续爬升中滞后。同一相对加速在 800 rpm 与 6,000 rpm 处代价相同，一个权重覆盖全速域。下组构造像素以稳速加爬升加稳速展示 3 条候选路径的代价量级，可对比色标与 3 组 nat 数值。

[![原论文 Fig. 4：The decoder of Eq. (6) on a constructed speed distribution P_t(r) over frames t and candidates r:…](https://arxiv.org/html/2611.38673v1/fig_decoder.png)](https://arxiv.org/html/2611.38673v1/fig_decoder.png)

*论文图 4：构造转速分布上二阶解码对抖动路径与倍频程跳变的惩罚示例（原论文 Fig. 4）。*

横轴为帧 \(t\) 由 0 至 60 余，纵轴为候选 \(r\)，颜色为对数概率以 nat 计，黄色为高而深紫为低。白色虚线为解码路径，点线为偏离脊 5 至 7 个候选的抖动路径，另一点线为跌入低 131 个候选的半速阴影再返回的倍频程跳变。加速代价在权重为 512 时分别为 2.2 nat、391.7 nat 与 227.6 nat，抖动与跳变比物理路径高两个量级，解码器因此保持稳速与直线爬坡而抑制帧间抖动与八度跳变。

### 阶次带轮廓与谐波噪声比到负荷强度的循环估计

负荷线索分 3 组对比，均在标定转速下拟合转矩并在留出录音上以解释方差 R2 评分。声级与 A 计权响度线性回归解释 0.18 至 0.52，两台发动机上单用转速与变化率已达 0.46 至 0.77，最多半数帧能区分倒拖、巡航与加速。惯量模型以拟合惯量加转速二次负载解释 0.23 至 0.68，最稳 1/4 帧至多 0.36。24 个阶次正负 3% 带能量加声级、谱倾斜与转速的小网络解释 0.86 至 0.95，80% 至 88% 帧区分三态，负荷应从阶次电平读取。

负荷估计读取解码前未经白化的 512 ms 功率谱平方，在解码旋转频率处取 24 个阶次正负 3% 带能量，加 8 阶内带间比得到的 HNR（谐波噪声比），再加解码转速与 5 帧平均中心差分的变化率，共 27 维标准化为输入。带宽容忍解码误差 3% 以内，白化前谱保留绝对电平包络差异，随机增益增强在训练中抵消麦克风链路差异。下式把循环输出的分布质心作为负荷强度估计。

\[\hat{\lambda}_{t}=\sum_{j=1}^{40}D_{t}(j)\,\lambda(j),\]

该式对 40 个等宽负荷箱的分布取质心，箱中心记为 \(λ\)，峰值会在倒拖与负载双峰间逐帧跳变。质心在留出会话上解释 0.76 方差而峰值仅 0.63，另输出正转矩概率以 0.5 为界判牵引与倒拖。估计器为两层门控循环单元每层 128 单元，损失为宽 1 箱高斯目标的交叉熵加 0.3 倍二元交叉熵，训练特征取完整系统解码转速处特征，训练每会话 24 带整体随机偏移正负 12 dB，多麦克风帧间取平均。

已知底线与顶线时按逆变换把负荷强度换算为 N·m 转矩，转矩等于底线加负荷强度乘顶底差，逐帧使用解码转速对应的曲线值。在标定转速训练而在解码转速使用时方差解释仅 0.48，说明估计器须在含转速误差的特征下学习。6 dB 以上阶次计数在 1,500 rpm 至 3,000 rpm 高负荷比倒拖高 1.3 至 1.8 倍的物理现象，正是带轮廓与谐噪比可分的声学基础。

### 转速命中率与负荷误差在留出会话与未见机型上的分化

语料共 116.7 h，真实部分按麦克风求和为 41.9 h，覆盖 8 台四缸、六缸与八缸发动机共 538 个会话，每会话 2 至 14 支麦克风取自机舱、排气与车内 14 个位置，其余 74.8 h 为仿真与重合成。划分按会话分组，验证含同型留出会话与未见类型四缸机及未见仿真机，测试为同类型另一台八缸机。转速报 5% 内命中与 2% 内命中、损坏录音占比与平均相对误差，负荷报平均绝对误差、解释方差与符号准确率，方向为命中、方差与准确率越高越好，损坏率与误差越低越好。标签经 192 ms 平滑后在真实验证上仅达 2% 内 0.98 与 5% 内 0.99，构成测量上限。下表先看三窗平坦和随转速变化率的分化。

| Speed change (rpm/s) | Frames | 128ms | 512ms | 2048ms |
| --- | --- | --- | --- | --- |
| 0 to 100 | 37 927 | 0.13 | 0.67 | 0.84 |
| 100 to 500 | 55 176 | 0.36 | 0.88 | 0.68 |
| 500 to 1500 | 20 630 | 0.45 | 0.66 | 0.17 |
| above 1500 | 10 855 | 0.15 | 0.20 | 0.11 |
| all | 124 588 | 0.29 | 0.72 | 0.59 |

该表按转速变化率分行，帧数分别为 37,927、55,176、20,630 与 10,855，共 124,588 帧。2,048 ms 窗在 0 至 100 rpm 每秒稳态达 0.84，而在 500 至 1,500 rpm 每秒跌至 0.17，512 ms 窗在 100 至 500 rpm 每秒保持 0.88 而在稳态为 0.67，128 ms 窗在 500 至 1,500 rpm 每秒为 0.45 但稳态仅 0.13。总体三窗分别为 0.29、0.72 与 0.59，怠速双倍速误读在 512 ms 窗稳态帧达 40% 而长窗为 11%，半阶 7 Hz 间隔与主瓣半宽 6 Hz 对 1.5 Hz 的对比解释了差异。下表转向与通用周期跟踪器的公平对比，跟踪器均按最优谐波阶次折算且阶次选自标签，属事后最优。

| System | c5 | c2 | Broken | RMAE (%) |
| --- | --- | --- | --- | --- |
| YIN, best order | 0.279 | 0.275 | 0.552 | 81.1 |
| pYIN, best order | 0.258 | 0.253 | 0.626 | 78.8 |
| CREPE, best order | 0.378 | 0.342 | 0.337 | 206.4 |
| PESTO, best order | 0.616 | 0.569 | 0.172 | 63.8 |
| Flat order sum, no learning | 0.718 | 0.709 | 0.301 | 19.9 |
| Firing orders of the true count | 0.775 | 0.764 | 0.203 | 20.0 |
| Complete system | 0.957 | 0.948 | 0.006 | 2.4 |

该表在 334 个真实验证录音中的 163 个共 67,827 帧上评分。无学习平坦阶次和 5% 内为 0.718 与 2% 内为 0.709，高于最强跟踪器的 0.616 与 0.569，其余三者更低至 0.258 至 0.378，平均相对误差 19.9% 对 63.8% 以上。计入真实缸数的点火阶加权升至 0.775，完整系统读入缸数后达 0.957 与 0.948，损坏率由 0.301 降至 0.006，误差降至 2.4%。平坦和在 3,000 rpm 以下多为倍频程误差，全部验证上怠速命中 45% 而普通爬升 60%，权重 128 至 2,048 间命中稳于 0.71 至 0.73，一阶改二阶与速度界 12 至 48 的增益另见正文。下表再看完整系统转速下负荷强度的跨机表现。

| Material | Read | R2 | MAE | State |
| --- | --- | --- | --- | --- |
| Validation |  |  |  |  |
| Held-out sessions | per microphone | 0.756 | 0.090 | 0.905 |
|  | session average | 0.819 | 0.082 | 0.929 |
| Unseen simulated engines | per recording | 0.819 | 0.108 |  |
| Test |  |  |  |  |
| Test engine | per microphone | 0.640 | 0.118 | 0.914 |
|  | session average | 0.781 | 0.099 | 0.954 |
| Unseen simulated engines | per recording | 0.785 | 0.114 | 0.938 |

该表分验证留出会话、未见仿真机与测试机三块，比较单麦克风与会话平均。验证留出单麦克风 R2 为 0.756，平均绝对误差为 0.090，状态准确率为 0.905，会话平均升至 0.819、0.082 与 0.929。测试机单麦克风为 0.640、0.118 与 0.914，会话平均回升至 0.781、0.099 与 0.954，未见仿真机亦在 0.785 至 0.819 之间。符号正确率 90% 至 95% 表明牵引与倒拖可分，而响度混淆的两态得以区分。未报告方差与置信区间，人听测缺席而以代理误差计，损坏录音与高爬升帧仍是主要失效来源，未见类型四缸机的绝对读数失效见下一节。

### 跨机型与跨采集链泛化失效与可复现性边界

负荷从阶次电平读取因而绑定训练发动机与采集链。未见类型四缸机以另一套设备录制，恒速爬升在单录音内仅解释 0.32 方差，跨录音则为零，而在训练机上拟合的每录音相对声级线性拟合可达 0.53，单一整体电平偏移无法校正。训练仅含另一类型单台四缸机与单一链路，机型与链路无法区分为失效主因，绝对读数在新链路上不可信。

真实材料多在底盘测功机上采集，无路面、风噪与交通噪声，参考转矩为控制单元估计而非轴端实测，全部负荷误差均相对该估计而言。换算到 N·m 需已知倒拖底线与全负荷顶线，其换算误差正文未测量。标签在换挡与空踩油门处单帧阶跃，任何窗分析都会将其磨圆，标签自身平滑后上限已为 2% 内 0.98 与 5% 内 0.99，高爬升与换挡帧的评测须留出该容差。

复现核对以会话分组划分为前提，须区分代码是否开源、权重是否提供下载、系统是否可直接运行三件事，本次未确认作者资源可用，不可视为已公开，语料规模与多麦克风配置也未提供下载。无试听页可对照，工程上仅建议在与训练相近的链路上做存档标注与合成条件控制，并以会话多麦克风平均降低单点误差，未见链路与未知机型应先做相对声级校准并只用符号与相对强弱，不直接换算绝对转矩。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：重采样至 8 kHz 并经 0.97 预加重，每 64 ms 一帧，三种居中窗长为 128 ms、512 ms 与 2,048 ms，候选网格 512 点对数分布于 600 rpm 至 9,000 rpm，阶次 24 个由 0.5 至 12，负荷带宽为正负 3%，解码速度界为每帧 48 个候选，原文未披露 RTF 与延迟
- **训练与评测数据**：总计 116.7 h，含 41.9 h 真实多麦克风录音覆盖 8 台四缸、六缸与八缸发动机共 538 个会话，每会话 2 至 14 支麦克风，另有 74.8 h 仿真与重合成音频，标签为逐样本转速与转矩，按会话分组划分训练、验证与测试
- **算力与训练耗时**：原文未披露 GPU 与 CPU 型号数量、训练步数与耗时，无可确认的硬件配置记录
- **核心超参数与配置**：白化高斯宽 29 Hz，核高斯宽 1.5 个频点，网格步 0.00765 倍频程，解码权重 512，两层门控循环单元每层 128 单元，负荷分 40 箱，高斯宽 1 箱，二元损失权重 0.3，频带增益增强正负 12 dB
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存，推理经维特比搜索与逐帧循环估计并在多麦克风间平均
- **开源产物与协议状态**：本次未确认作者代码、权重、数据或演示可用，原文未给出可验证下载说明，不可视为已公开
- **附录与补充材料要点**：原文未披露附录，完整系统学习评分器见另文引用，正文已说明底线顶线拟合与控制单元转矩参考的局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38673v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：无学习平坦阶次和加解码在67827帧上c5以0.718超越给定最佳序号的PESTO的0.616，完整系统达0.957。

- 核心优势：阶次带能量加转速解释转矩方差R2达0.86至0.95，远超响度的0.18至0.52，负荷每传声器MAE低至0.090。

- 核心优势：对数网格加平铺核与二阶相对变化率解码推导完整，三窗长与解码器消融量化了稳态分辨与瞬态跟踪取舍。

- 主要短板：负荷读取绑定训练发动机与录制链路，未见型号四缸机跨录音混合方差完全丢失。

- 主要短板：2048ms长窗加整段Viterbi带来秒级时延，不适用于流式实时且无延迟实测。

- 主要短板：参考转矩为电控单元自身估计而非实测轴转矩，N·m换算需已知曲线且误差未经测量。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
