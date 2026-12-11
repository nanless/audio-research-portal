---
title: "VESPA: Voice-flexible Ensemble Separation via Pitch-informed Analysis"
date: 2026-12-11
draft: false
tags: [音乐源分离, 时频分析, 语音, 音乐]
categories: [论文速递]
description: "针对音色相近且音高重叠的人声合唱分离问题，VESPA 复用冻结转录器的身份一致音高槽位与谐波先验，仅训练 3.6 M 参数掩蔽头，在 jaCappella 未见歌曲上取得平均每声部 8.9 dB 的 SI-SDR（尺度不变信号失真比），随声部增多拉开与域内 TF-GridNet 的差距，代价是依赖自动提取的每声部基频监督并在密集复调下受限于基频精度与幅度掩蔽误差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.13907"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先转录后分离的人声合唱解析：VESPA 用身份一致槽位重建可变人数歌声"
paper_digest_original_title: "VESPA: Voice-flexible Ensemble Separation via Pitch-informed Analysis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.13907v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.13907v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.13907v1.pdf"
paper_digest_primary_task: "音乐源分离"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"signal","id":"signal.music","label":"音乐"}]
paper_digest_primary_method: "时频分析"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音色相近且音高重叠的人声合唱分离问题，VESPA 复用冻结转录器的身份一致音高槽位与谐波先验，仅训练 3.6 M 参数掩蔽头，在 jaCappella 未见歌曲上取得平均每声部 8.9 dB 的 SI-SDR（尺度不变信号失真比），随声部增多拉开与域内 TF-GridNet 的差距，代价是依赖自动提取的每声部基频监督并在密集复调下受限于基频精度与幅度掩蔽误差。"
paper_digest_reader_sections: [{"heading":"人声合唱分离的难点：音色相近、谐波重叠与人数未知","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先转录后分离总览：冻结转录器与轻量掩蔽头的分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"谐波梳先验与时序掩蔽头：把音高假设变成可听掩蔽","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界与排列不变训练：只学掩蔽头如何更新","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"随复调升高的增益：域内分数、跨语料迁移与听测校验","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"绑定、计数与基频瓶颈：先验真正提供了什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"成立前提、未验证条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Michigan","Yonsei University","MAAP"],"name":"Junyoung Koh"},{"affiliations":["Yonsei University","MAAP"],"name":"Jungwoo Kim"},{"affiliations":["Deezer Research","LTCI, Télécom Paris, Institut Polytechnique de Paris","MAAP"],"name":"Thomas Sesmat"},{"affiliations":["University of Oxford","MAAP"],"name":"Zeynel Tok"},{"affiliations":["Seoul National University","MAAP"],"name":"Carl S. Kim"}]
paper_digest_abstract_sha256: "f0791599a77d2776eb81e59de272b4019248a0ae69bad5e16dfcfc3be1e9638a"
paper_digest_sidecars: {"citation.bib":{"sha256":"79e5af2578419cce82665ea860c092c397b3df318f8bdb3b641d996deb365fc7","url":"/audio-research-portal/client/papers/2026-12-11/2612-13907/citation.bib"},"citation.json":{"sha256":"80554bf17c95a62c57aede539961aab26e9c07f53a72ac2276af01b76d2f8ff6","url":"/audio-research-portal/client/papers/2026-12-11/2612-13907/citation.json"},"citation.ris":{"sha256":"b06d3f58d8ba889680e8ad079829ac56b6c3a5765816131e1227f7e471e8b3fb","url":"/audio-research-portal/client/papers/2026-12-11/2612-13907/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ed4a3cac39b60481a71f143398991db2d00c5e596bbe6fb2ff15fc17f75ca77b","url":"/audio-research-portal/client/papers/2026-12-11/2612-13907/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c35680f86b59d048fae5ce5a8837601f18ad6c66db550663ae824b2a199e325c"
paper_digest_api_reader_plan_sha256: "8404c6f0c66386a6680f3ff94dd38f227a38222873e33e07bdccd792325862e8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fc578d1d803c89d8c5fa25b030cee3eb02cf2d3996f05704eedeb19727d443b6"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "066f4f291d45d8be927a83f2a996a8be00ff0995fcde13cb28acac2241cd5eac"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c41c538f7d441c88fe69741628ab39fc1327b7348c5acb58e1bb41658686b1ca"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1372e873d30776368c97e0b87d6fe24bfa85f2af94476c274012d60f15eeb2d0"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 先转录后分离的人声合唱解析：VESPA 用身份一致槽位重建可变人数歌声

> 英文题目：*[VESPA: Voice-flexible Ensemble Separation via Pitch-informed Analysis](https://arxiv.org/abs/2612.13907v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.9/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Junyoung Koh：University of Michigan；Yonsei University；MAAP
- Jungwoo Kim：Yonsei University；MAAP
- Thomas Sesmat：Deezer Research；LTCI, Télécom Paris, Institut Polytechnique de Paris；MAAP
- Zeynel Tok：University of Oxford；MAAP
- Carl S. Kim：Seoul National University；MAAP

## 📌 核心摘要

**问题与瓶颈：** 输入为单声道人声合唱混合波形，输出为每位歌手的独立波形及对应的基频（fundamental frequency, F0）轨迹、发声活动和音色嵌入。声乐合唱音色相近，在齐唱、八度重叠与声部交叉处谐波严重重叠，盲分离难以确定时频归属。现有音乐分离多把合唱视为整体人声，语音分离面向说话人而非持续歌唱，带音高条件的歌唱分离多需外部输入 F0 轮廓或固定声部指派，无法在人数未知、声部未知且输出需跨时间跟随同一人时工作。

**核心思路与方法架构：** 实质增量是把冻结 M0TET 的身份一致音高槽位作为可复用条件接口，只训练轻量分离头并用谐波先验绑定输出到槽位。混合经多尺度音高量化短时傅里叶变换（pitch-quantized short-time Fourier transform, PQ-STFT）进入 12 层 Conformer 主干与槽头，对最多 5 个可互换槽输出音高对数几率加非激活类、发声对数几率和 64 维音色嵌入及 256 维共享编码特征，同时同一 FFT 经 2048 点、跳 256 的可逆线性短时傅里叶变换（short-time Fourier transform, STFT）得到频谱。每条 F0 生成 20 次谐波、相对带宽 0.03 与最小 30 Hz 的高斯梳状先验，经两层残差双向长短期记忆网络（bidirectional long short-term memory, BiLSTM）补充上下文后，与联合投影对数几率相加并经 Sigmoid 得到 0 到 1 实值掩膜，复用混合相位经逆变换返回波形，转录器全程冻结。

**关键实验与核心代价：** 在 10 首对全系统未见的 jaCappella 测试歌曲组成的 260 个 2 到 5 声部混合上，以尺度不变信号失真比（scale-invariant signal-to-distortion ratio, SI-SDR, 越高越好 ↑）计，VESPA 全部平均 8.9 dB，对同域 TF-GridNet 的 8.5 dB 总体差异为 [-0.24, 0.63] dB，p 为 0.35，未达显著；4 声部以 4.9 dB 高于 3.0 dB，5 声部以 1.9 dB 高于 -0.4 dB，增益区间为 [1.05, 2.31] dB 与 [1.72, 3.06] dB，p 均为 0.002。架构匹配的无音高盲对照为 7.2 dB，11 人 MUSHRA（MUltiple Stimuli with Hidden Reference and Anchor, MUSHRA, 越高越好 ↑）中 VESPA 以 61.1 分高于 TF-GridNet 的 52.6 分，平均高 8.5 分，p 为 0.007。代价侧只训练 3.6 M 参数，实时率（real-time factor, RTF, 越低越好 ↓）为 0.0030，快于 TF-GridNet 的 0.0105，去掉 BiLSTM 则损失 0.6 dB。

**适用边界与深读导览：** 结论成立于干净时间对齐的无伴奏与合唱近场叠加混合，jaCappella 测试歌手仍来自 20 人共享池，Dagstuhl 与 ESMUC 参考存在串音而压低所有分数含 Oracle 上限，CSD 与 Cantoria 仅对分离头未见而属转录器训练池。值得深读的是先验三种子平均几乎不提升整体 SI-SDR，8.95 ± 0.04 dB 对 8.85 ± 0.06 dB，却决定槽位绑定与人数估计；性能随 F0 精度与复调数变化，距理想比值掩膜的差距主要在幅度掩膜误差而非相位，参考相位仅增 1.8 dB。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Junst/VESPA> — 链接可访问（HTTP 200）

- 论文所列链接：<https://junst.github.io/VESPA> → <https://junst.github.io/VESPA/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 人声合唱分离的难点：音色相近、谐波重叠与人数未知

#### 混叠特性与任务界定

从女高音、女低音、男高音与男低音合唱到流行和声，多人同时歌唱在录音中十分常见。与乐器合奏不同，合唱各声部发声机制相近，基频与谐波常在同一时频区交叠。齐唱、同度与八度加倍段落几乎无法仅靠能量区分，持续长音又让时序线索变得模糊，音色差异也远不如说话人那样具有区分度。

输入为单通道混合波形，期望输出是每个歌声的独立波形，并附带每声部的基频轨迹、发声活动与音色表示。混合中声部数在 2 到 5 之间变化，各声部会出现交叉与短暂静默，系统须在无外部音高、无固定声部指派的条件下，从混合信号自身推断人数并让同一输出长期跟随同一歌手。评估覆盖 10 首未见测试歌曲组成的 260 组混合，按 30 秒分段全量计分，共 494 段与 1,425 个声部样本。

#### 现有路线的局限

通用音乐分离常把整团人声当作一个类别输出，语音分离则依赖说话人音色差异且多为双人短句设计。在 4 到 5 声部歌声上，这类盲分离迅速失效，预训练语音模型在 4 声部已接近或低于 0 dB，在 5 声部全部落入负值，而域内 TF-GridNet 在 5 声部也仅为 -0.4 dB。持续相关长音与重叠谐波放大了时频归属歧义，固定输出通道难以应对人数可变与声部交叉。

音高条件分离曾以外供基频或固定四声部假设缓解混叠，一路以外供基频轮廓驱动掩蔽，另一路为固定女高音到男低音角色建模。但真实录音既无现成基频，也无法预知分声部写法，人数与分部事先未知，固定角色模型换曲即难以适用。分离器还须解决归属问题，即在声部交叉或短暂静默后，仍把同一输出通道绑定到同一歌手，而非逐帧重新排列。

#### 先转录后分离的分工

VESPA 把问题拆成先转录后分离。冻结的声部灵活多基频估计器先给出身份一致的槽位结构，每个活动槽位提供一条基频轨迹、发声判断与 64 维音色嵌入，并共享编码器特征。每个基频轨迹被展开为 20 次谐波组成的高斯梳状先验 \(M_{v}(t,\omega)\)，相对带宽为 0.03 且最小宽度为 30 Hz，标记与预测音高兼容的频区。轻量分离头再把该稀疏模板与观测混合能量结合，估计每槽位在可逆线性频谱上的实值掩蔽。

掩蔽头先以残差双向长短时记忆网络补充冻结骨干缺失的分离时序上下文，再经联合投影为 5 个槽位同时给出对数几率图。每槽位对数几率叠加该槽谐波先验的对数项 \(\beta \log(M_{v}+\epsilon)\)，系数收敛为 1.23，非发声槽位先验为零而偏置为 -22.6，直接将掩蔽推向零以关闭空槽。共享特征本身不携带槽位信息，区分完全依赖先验与各槽音高的绑定，这也是打乱槽位归属会导致分数崩塌的原因。

整个系统仅训练 3,600,000 参数的分离头，转录器保持冻结，掩蔽后沿用混合相位并经逆变换返回波形，同时输出每声部音高、发声、音色与波形。论文在域内未知人数、感知听测与跨语料四类条件下检验该思路，平均每声部达到 8.9 dB，与域内 TF-GridNet 的 8.5 dB 相当，而在 4 声部领先 1.9 dB，在 5 声部领先 2.3 dB。增益随复调升高而放大，剩余误差被归因于基频精度、近同度配置与幅度掩蔽估计，而非槽位到声源的建模形式本身。

分析端采用多尺度音高量化频谱，把同一快速傅里叶变换的线性频点重索引到 20 音分间隔的对数音高网格，窗长取 4,096 与 16,384 点而帧移保持 256 点，使时间与频率分辨率在不同尺度间互补。12 层 Conformer 主干后接槽位头，对 5 个可互换槽位分别预测音高对数几率、发声对数几率与 64 维音色嵌入，槽位与声部的对应经排列不变的音高交叉熵与发声二值交叉熵学习，并以音色对比目标拉近同一歌手而推远不同歌手，全程不依赖歌手身份或声部类型标注，从而形成跨帧身份一致的条件接口。

### 先转录后分离总览：冻结转录器与轻量掩蔽头的分工

与最近的盲分离对照相比，VESPA 的实质增量是引入结构化音高接口。转录主干 M0TET 保持冻结，总量约 19 M 参数，输入为 20 音分网格的多尺度音高量化短时傅里叶变换，窗长 4,096 与 16,384 点共享 256 点跳长，主干为 12 块 Conformer。重构侧使用 2,048 点、跳长 256 点的线性可逆变换，两类变换共享跳长以保证帧率对齐，仅训练约 3.6 M 参数的掩蔽头。

以 1 秒 44.1 kHz 混合为例，44,100 个采样点经共享跳长得到约 172 帧分析帧，主干输出共享编码特征 \(h\) 与最多 5 个槽位的状态。每个活跃槽位给出一条基频轨迹 \(f_{v}(t)\)、发声开关与 64 维音色向量，非活跃槽位保持静默。每条轨迹展开为谐波先验，与共享特征共同进入掩蔽头，得到 \(T \times V_{max} \times F\) 的对数几率图，其中 \(F\) 为线性变换频率格点数，原文未单独列出具体数值。

下图展示从混合波形到五个槽位再到波形的完整分支汇合，阅读时请注意冻结部分与可训练部分的边界，以及底部编码器特征汇入掩蔽头的位置。

[![原论文 Figure 1：The VESPA pipeline. A voice-flexible transcriber (M0TET) maps the mixture to per-slot F_0…](https://arxiv.org/html/2612.13907v1/figs/vespa_architecture.png)](https://arxiv.org/html/2612.13907v1/figs/vespa_architecture.png)

*论文图 1：VESPA 完整流程：冻结转录器输出五路槽位与共享特征，经谐波先验与掩蔽头相乘逆变换得到各声部波形（原论文 Figure 1）。*

图中左侧冻结的 M0TET 输出 5 路槽位表示与一路共享特征，谐波先验与特征在掩蔽头汇合后分别与同一混合频谱相乘再逆变换。下表列出训练与评测的歌曲与混合数量划分，是理解域内与跨语料结论前提的基础。

| Corpus | Songs | Mixtures | Voices |
| --- | --- | --- | --- |
| Train |  |  |  |
| jaCappella | 30 | 780 | 2–5 |
| ACappellaSet | 47 | 440 | 2–4 |
| Evaluation (in-domain) |  |  |  |
| jaCappella (test songs) | 10 | 260 | 2–5 |
| Evaluation (cross-corpus) |  |  |  |
| CSD | 3 | 30 | 2–5 |
| Cantoria | 14 | 154 | 2–4 |
| Dagstuhl | 2 | 165 | 2–4 |
| ESMUC | 3 | 220 | 2–4 |

训练用 1,220 个混合，域内评测为 10 首未见歌曲的 260 个混合，跨语料四套合唱数据对分离头均为未见。其中两套曾进入转录器训练池，另两套对全系统均未见，近场话筒串音会压低所有方法的绝对分，比较时须同库同声部数对照。

### 谐波梳先验与时序掩蔽头：把音高假设变成可听掩蔽

#### 梳状先验的构造目标

每个活跃槽位的目标是在时频面上标出与预测基频兼容的能量位置。记混合频谱为 \(X(t,\omega)\)，槽位 \(v\) 的预测基频为 \(f_{v}(t)\)，前 \(H\) 个谐波为 \(k f_{v}(t)\)，宽度为 \(\sigma_{k}\)，频率均以 Hz 计，取 20 个谐波，相对带宽 0.03，最小宽度 30 Hz。

\[M_{v}(t,\omega)=\sum_{k=1}^{H}\exp\left(-\frac{\left(\omega-kf_{v}(t)\right)^{2}}{2\sigma_{k}^{2}}\right),\]

上式把稀疏的基频假设变成柔软的谐波模板。高斯峰值落在整数倍频处，宽度随谐波序号增大而展宽，以容纳高频估计偏差与分析窗泄漏。若基频估计偏高或偏窄，模板会错过真实谐波并引入串扰。若槽位非活跃或不发声，先验直接置零，下游依靠强负偏置关断该路输出。模板本身不观察混合能量，仅提供位置假设，真正的能量适配交给掩蔽头完成。

#### 先验与特征如何合成掩蔽

掩蔽头先用两层残差双向长短期记忆网络给冻结特征补充分离所需的时序上下文，再经槽位共享投影得到各槽对数几率 \(G(h)_{v}\)。共享特征本身不携带槽位身份，槽位差异仅来自各自的谐波先验，强度由可学习标量 \(\beta\) 控制，初值 1.0 收敛到 1.23，稳定项 \(\epsilon\) 取 0.00000001。

\[\widehat{M}_{v}=\operatorname{sigmoid}\left(\mathbf{G}(\mathbf{h})_{v}+\beta\log(M_{v}+\epsilon)\right),\]

该式的直觉是加性对数先验加偏置。先验峰处提升通过 S 形函数的概率，谷底与非活跃槽的零先验则被约负 22.6 的偏置压向零，实现自动门控。去掉先验后，投影仍可产生各不相同的输出，但其顺序不再需要与转录槽位一致，这正是后文绑定消融要检验的关键。若先验被打乱或跨槽共享，训练好的头部会因门控尺度变化而严重失配。

下图用一个未见四声部混合的单声部示例展示从稀疏模板到平滑掩蔽的细化，上方三块为混合幅度、稀疏先验与学习掩蔽，下方为最强浊音帧的频率切片。

[![原论文 Figure 2：From comb to mask, for one voice of an unseen four-part mixture (0–4 kHz).](https://arxiv.org/html/2612.13907v1/prior_to_mask.png)](https://arxiv.org/html/2612.13907v1/prior_to_mask.png)

*论文图 2：从稀疏谐波梳到能量自适应掩蔽的细化示例，含混合频谱、先验与学习掩蔽及单帧频率切片（原论文 Figure 2）。*

切片中蓝色稀疏梳峰被橙色掩蔽拓宽并贴合混合能量，非谐波区被抑制。上方 0 到 4 kHz 时频块显示掩蔽在 2.0 到 3.0 秒内跟随基频起伏，白色虚线即切片位置。该图说明头部并非直接照抄模板，而是在模板约束下学习能量感知的修正，这也是纯梳状维纳掩蔽与完整系统拉开差距的原因。

### 冻结边界与排列不变训练：只学掩蔽头如何更新

转录器全程冻结，梯度只流经掩蔽头。编码器输出 256 维特征 \(h\) 经双向长短期记忆网络与多层感知机映射到五个槽位的掩蔽对数几率，谐波对数先验在 S 形函数前相加。最终掩蔽为 0 到 1 实值掩蔽，估计复频谱直接复用混合相位，再经逆变换返回波形。

\[\widehat{S}_{v}(t,\omega)=\widehat{M}_{v}(t,\omega)X(t,\omega),\]

上式把掩蔽问题写成逐点乘法。输出复用混合相位意味着相位误差不进入训练目标，幅度估计成为主要瓶颈。若掩蔽在某时频格取 1 则完整保留混合，反之则抑制，中间值实现软分配。逆变换与掩蔽共享同一线性网格，使音高假设到波形的转移无需额外声码器。参考相位仅带来约 1.8 dB 提升，而到理想比值掩蔽的差距随声部数扩大，指向幅度建模不足。

训练目标为话语级排列不变的 SI-SDR。设参考声部数为 \(V\)，输出槽数为 \(V_{max}\)，用匈牙利算法在单调映射集合中搜索总分最大的槽位到声源指派，损失取匹配后平均值的负数。所有训练模型均报告最终周期分数，不在评测集上挑选检查点。

\[\mathcal{L}_{\mathrm{sep}}=-\frac{1}{V}\max_{\pi\in\Pi(V_{\max},V)}\sum_{i=1}^{V}\operatorname{SI\mbox{-}SDR}\left(\widehat{s}_{\pi(i)},s_{i}\right),\]

该目标的统计直觉是最大化尺度不变的信干比而非波形均方误差，对整体增益不敏感，更贴合听感中的干扰抑制。若某槽位持续静默而参考有声，指派会付出低分代价，从而迫使活跃槽数与真实人数匹配。训练用 6 秒片段，评测切分为连续 30 秒段并完整覆盖全曲，同一匈牙利匹配规则施加于每个对照，保证人数未知条件下的公平比较。

### 随复调升高的增益：域内分数、跨语料迁移与听测校验

#### 评测口径与主表

评测统一在 44.1 kHz 下以每声源 SI-SDR 计分，数值越高越好。域内为 10 首未见歌曲的 260 个混合共 494 个 30 秒段，跨语料四库分别计分。对照含盲分离、音高知情与 Oracle 理论上限两组，语音模型以原生采样率运行后重采样计分，TF-GridNet 与无音高对照在同域同目标下训练，所有方法经相同匈牙利匹配后计分。

下表为 jaCappella 未见歌曲与四个跨语料库的主结果，含双声部到五声部的分列，是判断复调趋势的核心证据。

| Method | jaCappella test songs all | jaCappella test songs V2 | jaCappella test songs V3 | jaCappella test songs V4 | jaCappella test songs V5 | Cross-corpus CSD | Cross-corpus Cantoria | Cross-corpus Dagstuhl | Cross-corpus ESMUC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blind (no pitch) |  |  |  |  |  |  |  |  |  |
| ConvTasNet (Luo and Mesgarani 2019) | 3.4 | 7.6 | 1.9 | −0.8 | −2.3 | −0.3 | 1.6 | 2.9 | −1.2 |
| SepFormer (Subakan et al. 2021) | 6.1 | 12.9 | 3.0 | 0.1 | −1.5 | 2.1 | 8.1 | 5.9 | 0.9 |
| HTDemucs (Rouard et al. 2023) | 3.9 | 7.2 | 2.7 | 0.7 | −0.5 | −0.6 | 2.1 | 1.6 | 1.9 |
| ACappellaSet HTDemucs (SK) (Pan et al. 2025) | 5.4 | 8.4 | 4.7 | 2.0 | −0.3 | −0.5 | 3.2 | 2.0 | 1.0 |
| TF-GridNet (Wang et al. 2023) | 8.5 | 13.1 | 7.6 | 3.0 | −0.4 | 0.5 | 5.5 | 3.6 | 0.9 |
| VESPA without pitch | 7.2 | 11.7 | 6.0 | 2.3 | −0.1 | −0.1 | 3.5 | 4.0 | 2.2 |
| pitch-informed |  |  |  |  |  |  |  |  |  |
| VESPA (ours) | 8.9 | 12.6 | 7.9 | 4.9 | 1.9 | 3.0 | 6.9 | 4.5 | 2.7 |
| oracle ceilings |  |  |  |  |  |  |  |  |  |
| IRM (Wang et al. 2014) | 15.2 | 17.8 | 14.3 | 12.4 | 11.1 | 9.3 | 13.3 | 10.6 | 10.8 |
| PSM (Erdogan et al. 2015) | 16.1 | 18.6 | 15.2 | 13.4 | 12.2 | 10.4 | 14.1 | 11.8 | 12.0 |

域内平均每声部 VESPA 为 8.9 dB，与域内 TF-GridNet 的 8.5 dB 相近，总体差异区间为负 0.24 到 0.63 dB 且未达显著。分声部看，双声部 TF-GridNet 以 13.1 dB 领先 VESPA 的 12.6 dB，三声部两者持平约 7.6 到 7.9 dB，四声部 VESPA 以 4.9 dB 领先 3.0 dB，五声部以 1.9 dB 领先负 0.4 dB，后两档增益区间分别为 1.05 到 2.31 dB 与 1.72 到 3.06 dB。所有盲分离在五声部均跌破 0 dB，而 VESPA 保持为正。架构匹配的无音高对照为 7.2 dB，在每个声部数上均低于完整系统。

#### 开销与感知质量

下表比较参数量与单 GPU 上 6 秒混合的实时率，数值越小代表推理越快，是理解轻量头代价的关键。

| Method | Params | Trained | RTF |
| --- | --- | --- | --- |
| ConvTasNet | 5.0 | 0 | 0.0074 |
| SepFormer | 25.7 | 0 | 0.0064 |
| TF-GridNet | 5.8 | 5.8 | 0.0105 |
| VESPA without pitch | 21.8 | 21.8 | ≈0.0018 |
| VESPA | 22.6 | 3.6 | 0.0030 |

VESPA 总量 22.6 M 参数中仅 3.6 M 参与分离训练，实时率为 0.0030，约为 TF-GridNet 的 3.5 倍速度。无音高对照需训练 21.8 M 参数，实时率约 0.0018。语音模型无需在本任务训练，但参数与实时率均不占优，SepFormer 总量达 25.7 M。转录器冻结使训练成本集中于时序掩蔽头，头宽度扫描显示单纯加宽收益递减，时序模块的单位参数收益更高。

下图为 11 名听众在 15 个混合上的 MUSHRA 听测均值与标准误，量表 0 到 100，含隐藏参考与混合锚点校验。

[![原论文 Figure 3：MUSHRA perceptual quality (0–100, n=11 raters, fifteen mixtures, six conditions, mean ± SEM).](https://arxiv.org/html/2612.13907v1/mushra_overall.svg)](https://arxiv.org/html/2612.13907v1/mushra_overall.svg)

*论文图 3：十一人听测的 MUSHRA 感知质量均值与标准误，含隐藏参考与混合锚点校验（原论文 Figure 3）。*

VESPA 得 61.1 分，95% 区间为 51.5 到 71.4，TF-GridNet 得 52.6 分，区间为 41.1 到 63.6，平均领先 8.5 分，区间为 4.4 到 12.5，效应量 1.17，显著性 0.007。隐藏参考约 95 分，混合锚点约 27 分，表明测试有效。双声部子集领先收窄到 5.4 分且未达显著，感知优势主要来自三声部，与客观分的复调趋势一致。本次听测未配神经代理分数，结论完全依赖人工听测的有限样本。

### 绑定、计数与基频瓶颈：先验真正提供了什么

#### 槽位绑定的干预证据

若先验只是提供无序的基频集合，打乱槽位归属不应造成大跌。下表在测试时只改动送入已训练头部的先验，保持权重不变，是检验身份一致 conditioning 的关键。

| Prior condition | all | V2 | V3 | V4 | V5 |
| --- | --- | --- | --- | --- | --- |
| Per-slot F0 (VESPA) | 8.9 | 12.6 | 7.9 | 4.9 | 1.9 |
| Union of all slot F0s | 6.4 | 10.7 | 5.2 | 1.8 | −1.1 |
| No prior | 6.4 | 10.5 | 5.3 | 2.1 | −0.9 |
| Frame-wise slot permutation | 1.1 | 1.9 | 1.3 | −0.3 | −2.8 |
| Block-wise slot permutation | −2.7 | −2.4 | −2.4 | −3.2 | −5.3 |

把所有槽位基频取并集后共享，分数从 8.9 dB 跌到 6.4 dB，与直接去掉先验持平。按帧随机重排槽位轨迹跌到 1.1 dB，按 0.5 秒块重排跌到负 2.7 dB。训练时带先验与不带先验的整体差距仅约 0.1 dB，但在四声部增益 0.55 dB、五声部增益 0.95 dB，双声部反而损失 0.27 dB。基于音高的指派与基于 SI-SDR 的指派在带先验时 88% 一致，去先验后仅 18% 到 24% 一致，免参考音色跟踪纯度从 0.89 跌到 0.63 到 0.72。

#### 人数估计与基频精度上限

人数估计不使用真实声部数。槽位输出均方根超过最响槽 0.15 倍即判为活跃，VESPA 在 96% 片段上计数准确，1,425 个声部中漏检 19 个且无虚假槽位，仅用活跃槽计分为 8.6 dB，接近全槽匹配的 8.9 dB。去掉先验后准确率跌到 4%，对照的富余通道普遍残留声音，说明分数本身无法反映计数能力，必须单独核查。阈值在 0.10 到 0.25 间扫描时准确率保持 0.92 到 0.96，无虚假槽位。

下表按声部数列出转录精度、纯梳状掩蔽与完整系统的分数，梳状掩蔽直接把先验当维纳掩蔽使用，是分离先验本身贡献的下界。

| voices V | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- |
| RPA@50c | 0.89 | 0.78 | 0.69 | 0.56 |
| comb mask, pred. F0 | 7.5 | 3.9 | 1.6 | −1.3 |
| comb mask, stem-derived F0 | 8.6 | 5.4 | 3.7 | 2.4 |
| VESPA | 12.6 | 7.9 | 4.9 | 1.9 |
| VESPA, stem-derived F0 | 13.2 | 8.8 | 5.9 | 3.8 |

基频原始精度随复调从 0.89 跌到 0.56，预测基频的梳状掩蔽在五声部为负 1.3 dB，改用干声提取基频升到 2.4 dB。同一头部改喂纯净基频梳，平均提升 0.9 dB，五声部从 1.9 dB 升到 3.8 dB。逐声部 SI-SDR 与基频精度的相关为 0.68，准确跟踪与差跟踪声部相差 9.9 dB。转录器音高 F1 为 0.870，明显高于 VoasCNN 的 0.588 与 VoasCLSTM 的 0.654。

下图左侧为逐声部分数随基频精度的散点与分箱均值，右侧为改用纯净基频的柱状增益，是误差归因的可视化总结。

[![原论文 Figure 5：F_0 accuracy governs separation (all 1,425 voices in the 494 30-second segments of the 260…](https://arxiv.org/html/2612.13907v1/f0_vs_sisdr.svg)](https://arxiv.org/html/2612.13907v1/f0_vs_sisdr.svg)

*论文图 5：逐声部基频精度与分离质量的散点相关及改用纯净基频先验的增益对比（原论文 Figure 5）。*

左图最小二乘趋势与分箱均值均随精度上升而上升，右图显示纯净基频带来约 0.90 dB 提升。结合与理想比值掩蔽仍有 5.2 到 9.2 dB 差距、复数掩蔽可达 25.8 dB 的事实，未来改进应优先放在更强基频跟踪与复数或时域解码，而非单纯加宽掩蔽头。

### 成立前提、未验证条件与复现核对

#### 监督与数据的边界

VESPA 的增益建立在每声部基频监督之上，尽管该监督由训练干声自动提取而无需人工歌手标签，盲对照并不享有同等信号。转录器在 4,456 条多人与独唱录音上预训练，音色对比目标让同一歌手嵌入靠近而不同歌手远离，全程不使用歌手身份或声部类型标注。质量上限因此绑定于转录器，在远离训练分布的唱法上会随基频精度下滑。语音对照为 8 kHz 模型，但论文报告共享 8 kHz 评测下排序不变，其在高复调的崩溃更偏向结构性而非单纯采样率差异。

数据与评测仍有边界。jaCappella 取自 20 名歌手共享池，测试切分并非歌手或阵容不交叠。CSD 与 Cantoria 曾进入转录器训练池，对这两库的结论只代表分离头的迁移而非全系统迁移。Dagstuhl 与 ESMUC 对全系统均未见，但近场干声存在串音，压低包括理想比值掩蔽上限在内的所有绝对分。听测仅 11 名志愿者，设备与环境未严格控制，双声部 5.4 分差异未达显著，更大评审团才能收紧区间。

#### 复现口径与资源说明

复现须区分三件事。论文正文给出项目页与代码仓库链接，第三方检查显示可达，但这只证明链接被提及且当前可达，不等同于作者已开源或提供权重下载。训练用 6 秒片段、评测用 30 秒分段全覆盖、最终周期计分与匈牙利匹配等口径必须严格复刻，否则复调分列无法直接对比。验证集另取 10 首 jaCappella 歌曲仅用于监视，不做检查点挑选，所有训练模型均取最终周期评分。

附录另有容量扫描、阈值扫描与跨语料分声部表，建议对照现象与对应对照结果复听演示，而非仅看平均分选型。活动槽位以输出均方根超过最响槽位 0.15 倍判定，在 494 段上计数准确率为 96%，1,425 个声部中漏检 19 个且无虚假槽位，阈值在 0.10 到 0.25 范围内保持稳定。无参考部署按 10 秒窗聚类音色嵌入，跟踪纯度为 0.89，与按段匹配的理论上限相差 1.1 dB。高复调合唱优先考虑音高知情路线，双人流行二重唱仍可保留专用双声道语音模型。

误差分析指向幅度掩蔽而非相位。VESPA 沿用混合相位，与同样沿用混合相位的理想比值掩蔽相比，差距从 2 声部的 5.2 dB 扩大到 5 声部的 9.2 dB，而引入参考相位仅提升 1.8 dB。有界复数比值掩蔽可达 25.8 dB，留出复数值或时域解码的改进空间。每声部分数与转录器原始音高准确率的相关为 0.68，给同一分离头喂入干声提取的基频梳状先验，平均提升 0.9 dB，在 5 声部从 1.9 dB 升至 3.8 dB。

跨语料检验沿用同一计分口径，同一分离头在合唱录音上保持随复调升高的相对优势，而双人流行二重唱仍由专用双声道语音模型占优，同旋律齐唱则所有系统均显著下滑。感知检验采用多刺激隐藏参考与锚点范式，11 名志愿者在 15 组混合上按 0 到 100 分评价质量与自然度，隐藏参考约 95 分而混合锚点约 27 分用以校验有效性，总体 61.1 分对 52.6 分的差距在配对检验下显著，双人子集差距收窄且未达显著，附录按语料与声部数给出完整分解。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：混合采样率 44.1 kHz，转录用多尺度音高量化短时傅里叶变换，窗长 4,096 与 16,384 点，公共跳长 256 点，重构用线性短时傅里叶变换 2,048 点窗长跳长 256 点，谐波先验取前 20 个谐波，相对带宽 0.03，最小宽度 30 Hz，掩蔽为 0 到 1 实值并复用混合相位，评测按 30 秒分段覆盖全曲。
- **训练与评测数据**：分离头训练用 1,220 个同曲对齐干声相加混合，其中 jaCappella 30 首 780 个混合为 2 到 5 声部，ACappellaSet 47 首 440 个混合为 2 到 4 声部，域内评测为 10 首官方测试歌曲的 260 个混合共 494 个 30 秒段 1,425 个声部，跨语料另用 CSD 30 个、Cantoria 154 个、Dagstuhl 165 个、ESMUC 220 个混合。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与训练耗时，效率在单个 GPU 上以 6 秒混合测得实时率，转录器总量约 19 M 参数保持冻结。
- **核心超参数与配置**：分离头用 AdamW 优化，学习率 0.0003，权重衰减 0.0001，梯度裁剪 1.0，6 秒片段训练 40 个周期，批大小 8，先验强度初值 1.0 收敛到 1.23，数值稳定项 0.00000001，非活跃槽偏置约负 22.6，所有报告取最终周期检查点。
- **推理速度与部署开销**：VESPA 总量 22.6 M 参数中仅 3.6 M 参与分离训练，实时率 0.0030，约为 TF-GridNet 的 3.5 倍速度，后者总量 5.8 M 且全部训练实时率 0.0105，冻结推理的语音模型实时率在 0.0064 到 0.0074 之间。
- **开源产物与协议状态**：论文正文给出项目页与代码仓库链接，第三方可达检查返回 200，原文未说明代码版本、权重下载方式、许可与一键运行脚本覆盖情况，复现需以论文附录超参为准。
- **附录与补充材料要点**：附录给出掩蔽头结构与训练细节，Dagstuhl 与 ESMUC 近场串音说明，跨语料分声部表，听测流程与分语料分数，头宽度扫描，基于音色聚类的免参考跟踪，阈值敏感性与转录器音高 F1 对比，MedleyVox 二声部流行歌结果与复调误差分解。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.13907v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：4 声部 4.9 dB 高于 TF-GridNet 的 3.0 dB、5 声部 1.9 dB 高于 -0.4 dB，增益区间显著且 p 均为 0.002。

- 核心优势：11 人 MUSHRA 以 61.1 分高于 TF-GridNet 的 52.6 分，平均高 8.5 分且 p 为 0.007，协议含置信区间与隐藏参考。

- 核心优势：逐槽绑定干预扎实：全槽并集跌至 6.4 dB，帧级与块级置换分别跌至 1.1 dB 与 -2.7 dB，计数准确率 96% 对 4%。

- 主要短板：整体 8.9 dB 对 8.5 dB 差异区间[-0.24,0.63]dB 且 p 为 0.35 未达显著，2 声部以 12.6 dB 落后于 13.1 dB。

- 主要短板：5 声部绝对值仅 1.9 dB 且距 IRM 的 11.1 dB 差距达 9.2 dB，参考相位仅增 1.8 dB 指向幅度掩膜瓶颈。

- 主要短板：jaCappella 共享 20 人歌手池非歌手不交叠，CSD 与 Cantoria 仅对分离头未见，Dagstuhl 与 ESMUC 参考含串音。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
