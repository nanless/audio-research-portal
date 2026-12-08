---
title: "Known in Latent, Lost in Decoding: The Representation--Execution Gap in Full-Duplex Speech"
date: 2026-12-08
draft: false
tags: [全双工语音交互, 轮次切换, 表示探测, 工具增强与约束解码]
categories: [论文速递]
description: "论文发现四种全双工主干的冻结隐状态已能以 0.911 至 0.995 的曲线下面积分离让出与保持意图而原生解码器呈现极性相反的执行失灵，并提出冻结主干的说话门与聆听门双门控 BRIDGE 在 4,691 个对话上一致提升联合成功率而以停止延迟增加与语义生成上限为代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07578"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "潜表示已知而解码丢失的全双工轮流差距与冻结双门控修复"
paper_digest_original_title: "Known in Latent, Lost in Decoding: The Representation--Execution Gap in Full-Duplex Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07578v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07578v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07578v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"}]
paper_digest_primary_method: "表示探测"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文发现四种全双工主干的冻结隐状态已能以 0.911 至 0.995 的曲线下面积分离让出与保持意图而原生解码器呈现极性相反的执行失灵，并提出冻结主干的说话门与聆听门双门控 BRIDGE 在 4,691 个对话上一致提升联合成功率而以停止延迟增加与语义生成上限为代价。"
paper_digest_reader_sections: [{"heading":"模型说话与用户说话两侧同时出现的极性相反接管失灵","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结主干上双门控闭环如何复用原生听说切换","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"说话门三拍交接与聆听门屏蔽唤醒的阈值与时序细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"模型说话半场三类动作的恢复保持与停止延迟变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"用户说话半场屏蔽接话与因果打断的进入精度变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单网络几何形状与未见条件的零样本泛化及安全台账","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"冻结语义边界物理节拍与复现选型下的适用前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Haoyu Zhang"},{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Jiajun Deng"},{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Zongxian Yang"},{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Yulong Chen"},{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Zinco J"},{"affiliations":["Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU"],"name":"Yifan Zhang"}]
paper_digest_abstract_sha256: "46c4e55c24092683dcda685a58cff8a96d053a3d64cccab0e31d2ba416ab60d3"
paper_digest_sidecars: {"citation.bib":{"sha256":"43e99a4b9e29c539f261945d2fc341e3784e63931cf04f08b79a0d636bb9d466","url":"/audio-research-portal/client/papers/2026-12-08/2612-07578/citation.bib"},"citation.json":{"sha256":"bb98e0db92f2da5dd2f0c5824843e8f1f520d07942cc5f09c4a3978f1f5ff178","url":"/audio-research-portal/client/papers/2026-12-08/2612-07578/citation.json"},"citation.ris":{"sha256":"c49e2b3d865b8b6323c9a9456a9d6f11ae8f4740b2956dd12a0626d8b8f13965","url":"/audio-research-portal/client/papers/2026-12-08/2612-07578/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a0810d315fd174ec70460711a5c2aa2b1131c3707374d79ea5e7079e513a33e1","url":"/audio-research-portal/client/papers/2026-12-08/2612-07578/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "77da0c4f380e10d4e0d50d92081202bea7b684396b10808f1df889ca7707f9a5"
paper_digest_api_reader_plan_sha256: "4f5a3435f4b53be5d199d06f9eb853d64918ae3b892d2675c712a7e9aea55d3d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bf6bf3cafa09b6be1544762745f2eea0810e692b5d5ec32dc8a0a3abf421b0ba"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "f3ec276fc1d1a8a0960fd677c76adcbe1999ff7f5461cd716101db2129224f6c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "11f79591409f76a8e563466f0c9d041ce272a63e50886d25a8791047d7774375"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1e0b0122c42635f3ec0acf8f0b492cc1d746f3b8918ffb1d1385d19594570ba9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 潜表示已知而解码丢失的全双工轮流差距与冻结双门控修复

> 英文题目：*[Known in Latent, Lost in Decoding: The Representation--Execution Gap in Full-Duplex Speech](https://arxiv.org/abs/2612.07578v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.9/10 | 技术严谨 8.2/10 | 实验充分 7.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Haoyu Zhang：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU
- Jiajun Deng：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU
- Zongxian Yang：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU
- Yulong Chen：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU
- Zinco J：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU
- Yifan Zhang：Tencent; CityU, Hong Kong; SLAI; CityU, Dongguan; PKU

## 📌 核心摘要

**问题与瓶颈：** 全双工语音对话要求模型在持续说话输出语音的同时并行监听用户音频流，并在数百毫秒内决定保持说话或切换聆听。本文考察 4 种典型范式，包括 1 s 切块交织的 MiniCPM-o 4.5、160 ms 模块化的 Freeze-Omni、80 ms 双流的 Moshi 与 400 ms 混合控制头的 Lychee-FD 13B。冻结隐状态探测显示四者在模型说话与用户说话双阶段均已清晰分离真实轮转与干扰杂音，但原生解码器却把同一表征投射为方向相反的执行错误，模型说话时 MiniCPM-o 4.5 对真实打断久拖不让而其余架构对旁观杂音过度抢让，用户说话时则反向陷入持续静默或随意插话，说明单维全局说话阈值存在几何瓶颈而无法兼顾。

**核心思路与方法架构：** 本文提出的 BRIDGE（Bidirectional Readout Interface for Duplex Gated Execution，双向读出门控执行接口）直觉是表征已知而解码丢失，因而冻结全部主干权重，仅在每步冻结隐状态及其一阶时域差分上训练轻量门控，再挂载到原生 Speak↔Listen 边界执行。沿单条用户音频流追踪，模型先输出末层隐状态 h_t，拼接为包含时域变化的表征并按训练集统计标准化，经 5 种子集成与因果平滑得到分数。说话相用二分类门输出让出裕量并配三拍让出与驻留保护，用户相用四元门输出屏蔽、轮次承接与闯入裕量并配屏蔽迟滞与说话锁定，中性帧走原生透传，解码挂载分别对应模式词、能量开关、填充（PAD）对数几率与控制词，从而直击单标量压缩与标签绑定导致的错位。

**关键实验与核心代价：** 在 DuplexAct 主基准共 4,691 条对话上，以双折叠外预测、0% 主干权重更新与官方 GPT-5.4 裁决为统一评测设置，对比原生解码基线 Base 与加装 BRIDGE 的同一冻结主干，指标为交互率 I、联合成功率 J 与停止延迟。主动说话半 N=2,291 中 MiniCPM-o 4.5 恢复 I 从 52.7% 升至 80.3%，J 从 35.8% 升至 49.9%，中位停止延迟从 2.61 s 降至 1.75 s；同一设置下 Freeze-Omni 驻留 I 从 48.2% 升至 92.7%，J 从 33.3% 升至 57.3%，Moshi 驻留 J 从 32.9% 升至 58.5%。用户说话半 N=2,400 中 MiniCPM-o 4.5 忽略 J 从 58.0% 升至 79.5%，因果打断 I 从 2.8% 升至 26.0%。主导收益来自四元门分离轮次承接与闯入以消除一维碰撞，代价为 Freeze-Omni 直接停止 J 从 89.5% 降至 77.6%，Lychee-FD 配对恢复 I 下降 6.2 个百分点，且主动打断语义依从仍仅为低位。

**适用边界与深读导览：** 结论在冻结语义生成能力与因果无未来信息条件下成立，1.0 s 切块物理量化使亚 0.5 s 轮转存在延迟下限，Wrap up* 歧义与 Backchannel 弱可分仍走透传，多于 2 人重叠与多语言声学场景未验证。读者可循下方长文对应方法共享基础查时域差分与风险校准，循四象限实验与附录条件明细查因果账本与零样本泛化边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 模型说话与用户说话两侧同时出现的极性相反接管失灵

流利人类对话在重叠声道上同时进行听与说，提前数百毫秒预测轮次转换，被打断时让出话语权并过滤旁观者闲聊。与之不同，半双工语音助手依赖端点检测强制切分轮次。近期全双工口语对话模型沿 4 条结构路线实现同时听说。块交织全模态大模型以 1 秒音频块与文本语音词元交织，以离散模式词元切换听说。模块化流式链路围绕冻结文本大模型外挂流式语音编码器与神经声码器，以能量检测开关与辅助轮次分类器控制打断。音频原生双流模型以 80 ms 帧同步建模用户与助手神经音频编码流，以内部文本流是否输出填充词元隐式决定发声与静默。混合多流控制头模型以 400 ms 声学流结合专用子解码器解耦语义、语音词元与离散控制通道。

评测依托 DuplexAct 基准，共 4,691 个对话，覆盖 24 种语用条件，分为模型说话半场 2,291 个对话与用户说话半场 2,400 个对话。前者包含回应恢复、直接停止与话语权保持 3 类动作，后者包含轮次接管、打断用户、忽略干扰、等待停顿与附和应答 5 类动作。每条生成波形经 Whisper-large-v3 转写提取实质性接管段，以是否在动作专属窗口内完成规定转换计即时响应率，以在通过即时响应条件下语义是否符合条件计条件依从率，两者乘积为端到端联合成功率。全部对比均在同一权重、提示、输入流与随机种子下复现原生主干并配对检验。

[![原论文 Figure 2：Empirical Anatomy of the Representation–Execution Gap Across Four Full-Duplex Paradigms…](https://arxiv.org/html/2612.07578v1/fig_intro_decoder_gap.svg)](https://arxiv.org/html/2612.07578v1/fig_intro_decoder_gap.svg)

*论文图 2：四种主干冻结读出分离与原生执行坍缩对比，上排潜表示分离下排发声极性翻转（原论文 Figure 2）。*

图 2 上排为冻结隐状态因果读出随提示起点对齐的让出概率曲线，横轴为相对提示起点的时间，纵轴为潜表示概率，粗线为验证均值与 95% 置信区间，细线为 18 加 18 条单样本轨迹，右侧为峰值概率分布，阴影为 2 秒提示窗。下排为 60 条分层样本的原生发声活动均值与发声占比分布。四列从左至右对应 1 秒块交织、160 ms 模块化、80 ms 双流与 400 ms 混合结构。上排蓝粉曲线在零点后迅速分离，下排则出现相反坍缩，冻结大模型曲线领先原生预测头近 2 秒。

跨 4 种主干的冻结线性或单隐层读出在模型说话半场达到 0.911 至 0.995 的受试者工作特征曲线下面积，在合成子集内为 0.878 至 1.000，在真实会议子集内为 0.951 至 0.994。用户说话半场单组四元读出在屏蔽、接话与插话上达到 0.850 至 0.999。原生执行却呈现极性翻转，块交织结构在说话时少让出而在聆听时少发声，模块化结构在说话时被盲 Silero 能量检测在 0.19 秒内切断而在聆听时提前抢话，双流结构两侧分别表现为过度胆怯与随意泄漏，混合结构在未对齐聆听线索上重新拉开 32.3 至 59.7 个百分点的差距。

### 冻结主干上双门控闭环如何复用原生听说切换

为弥合上述差距，BRIDGE 冻结全部主干权重与语音内容词元头，仅在每个原生解码边界读取每步冻结末层隐状态并做因果闭环。系统在模型说话与用户聆听两种状态间切换，说话门处理让出与保持的二分类，聆听门处理保持、屏蔽、接话与强行插入的四元分类，两门共享时序差分特征、验证集峰值分位数阈值校准与原生直通策略，任一裕量未越阈则不改动原生词元分布，对中途误触发与相位极性翻转分别施加对称时序保护。

以 1 秒用户音频为例，1 秒块结构只产生 1 个读出点，160 ms 结构产生约 6 个决策步，80 ms 结构产生约 12 个帧级隐状态，400 ms 结构产生 2 至 3 个流块。每步冻结隐状态记为 \(h_{t}\)，维度在 3 种主干上分别为 4,096、3,584 与 4,096，混合结构对应维度原文未披露。隐状态与缓存键值共同送入原生解码器。BRIDGE 在每步拼接当前状态与一阶差分形成 2 倍维度向量，经通道标准化后送入 5 种子集成的轻量分类器，再经因果平滑得到平滑对数几率，直接映射为发声与聆听之间的两类原子切换。

\[z_{t}=\big[\,h_{t}\;;\;h_{t}-h_{t-1}\,\big]\in\mathbb{R}^{2d},\qquad\tilde{z}_{t}=\frac{z_{t}-\bm{\mu}}{\bm{\sigma}+\varepsilon}.\]

上式将当前隐状态与因果一阶差分拼接为 \(z_{t}\)，再按训练划分统计的均值与方差做通道标准化得到 \(\tilde{z}_{t}\)。拼接同时保留语义状态跳变与起始瞬态，前者区分意图类别，后者捕捉打断起始的陡变。标准化消除通道量纲差异，使跨主干阈值可比。若差分接近零向量，输出退化为静态语义读出，对渐进话题转移仍可判别但对突发打断敏感性下降。标准化后特征直接送入说话门与聆听门，驱动后续阈值比较与原生边界挂载，下图展示双门与挂载位置的完整流程。

[![原论文 Figure 3：Overview of the BRIDGE Unified Bidirectional Closed-Loop Framework.](https://arxiv.org/html/2612.07578v1/framework_ct.svg)](https://arxiv.org/html/2612.07578v1/framework_ct.svg)

*论文图 3：冻结主干双门控闭环流程，共享差分特征与阈值校准经两门复用原生切换（原论文 Figure 3）。*

图 3 顶部为冻结主干在键值缓存下流式消费音频并送入原生解码器的主路径，中部为共享时序差分输入与验证峰值分位数校准，左右分出二分类说话门与四元聆听门，中下部以三拍交接与四元示例说明静默等待与屏蔽唤醒，底部表格列出 4 种主干的原生挂载点。图例用雪花标出冻结模块，火焰标出可学习模块，菱形表示判断节点，胶囊形框表示门控动作。实线箭头表示运行流程，虚线箭头表示校准阈值。未触发门控时，系统按原生路径继续。底部表格展示各主干如何通过自身的控制接口切换发言与聆听，主干权重保持冻结。

### 说话门三拍交接与聆听门屏蔽唤醒的阈值与时序细节

两门共享同一特征与分类器族，每种主干与每种半场均在验证集上比较纯线性读出与单隐层多层感知机，遵循奥卡姆剃刀在持平时选线性。集成 5 个独立种子并以权重衰减与随机失活训练，交叉熵按类别均衡。单帧抖动经因果 K 步平滑抑制，K 在 4 种主干上分别取 1、3、2 与 2，对应 1 秒、160 ms、80 ms 与 400 ms 的原生节拍，全程不使用任何未来信息。

\[\bm{\ell}_{t}=\frac{1}{K}\sum_{j=0}^{K-1}\left(\frac{1}{M}\sum_{m=1}^{M}g_{\phi_{m}}\!\left(\tilde{z}_{t-j}\right)\right),\]

该式先对 5 个成员的对数几率取平均，再对最近 K 步取因果滑动平均得到 \(\ell_{t}\)。平均集成降低单一种子方差，平滑抑制单帧毛刺而不引入未来信息。若 K 过大，突发打断的陡峭上升沿会被抹平导致进入延迟增大，若 K 为 1 则保留最快响应但对块级抖动更敏感。平滑后对数几率一方面直接形成说话门的让出裕量，另一方面构成聆听门相对裕量的输入，并送入验证集峰值风险控制阈值进行比较。

\[\tau_{\alpha}^{(c)}=\inf\Big\{\tau\in\mathbb{R}\;:\;\frac{1}{|\mathcal{D}_{\mathrm{val}}^{-(c)}|}\sum_{x\in\mathcal{D}_{\mathrm{val}}^{-(c)}}\mathbb{I}\!\big[S_{\max}^{(c)}(x)>\tau\big]\leq\alpha\Big\}.\]

该式在验证集负样本的片段级峰值分数上取分位数阈值，使误触发率上界控制在 \(\alpha\)。说话门在块交织与双流结构上取 0.015，在模块化与混合结构上取 0.035，聆听门 3 组裕量统一取 0.03。阈值越严格，保持与等待连续性越安全但可能漏检弱打断，放宽则相反。若验证负样本过少，阈值估计方差增大，需以更保守的零误报预算复核。阈值 1 旦越过，说话门触发三拍交接，聆听门触发屏蔽迟滞或唤醒锁定，否则进入原生直通。

\[s_{t}^{\mathrm{sh}}=\ell_{t,1}-\max(\ell_{t,2},\ell_{t,3}),\quad s_{t}^{\mathrm{tu}}=\ell_{t,2}-\max(\ell_{t,0},\ell_{t,1}),\quad s_{t}^{\mathrm{ba}}=\ell_{t,3}-\max(\ell_{t,0},\ell_{t,1}),\]

该式以四元对数几率构造 3 个尺度不变相对裕量，屏蔽裕量对比接话与插话的最大值，接话与插话裕量分别对比保持与屏蔽的最大值，避免将接话后静默与插话中语音压缩到一维标量。极端下若 4 路对数几率同时很小，相对裕量趋近零而保持静默，弱附和应答因此留在原生直通。裕量输出驱动对称时序保护，说话侧以立即让出、因果静默等待与回交冻结大模型三拍完成交接，聆听侧以 2 秒屏蔽迟滞与发声锁定防止泄漏。具体挂载上块交织替换听说模式词元，模块化以能量门控影子聆听替代盲开关，双流锁定内部文本流填充词元，混合结构直接驱动启听与保持词元。

### 模型说话半场三类动作的恢复保持与停止延迟变化

评测覆盖全部 2,291 个模型说话对话，采用严格两折外折叠，折零以 654 个对话训练并评 1,637 个未见对话，折一镜像训练并评 654 个对话，合并得到全部外折叠预测。基线为同一权重、提示、输入流与随机种子下直接复现的未改冻结主干，转写与语义判定分别由 Whisper-large-v3 与 GPT-5.4 完成，配对差异以精确双侧配对检验与 2,000 次重采样自举置信区间核验。3 类动作分别考核回应恢复的及时让出与准确恢复、直接停止的及时终止、话语权保持在干扰下无长静默的连续发声。

| Backbone | System | Respond & Recover I↑ | Respond & Recover S\|I↑ | Respond & Recover J↑ | Direct Stop I↑ | Direct Stop S\|I↑ | Direct Stop J↑ | Hold Floor I↑ | Hold Floor S\|I↑ | Hold Floor J↑ | Lag (s)↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 1s Chunk, 8B | Base | 52.7 | 67.9 | 35.8 | 100.0 | 100.0 | 67.8 | 68.2 | 75.2 | 49.3 | 2.61 |
| MiniCPM-o 4.5 1s Chunk, 8B | +BRIDGE (Ours) | 80.3† | 62.1 | 49.9† | 100.0 | 98.6 | 77.8 | 66.3 | 73.0 | 46.7 | 1.75 (-33%) |
| Freeze-Omni 160ms Mod., 7B | Base | 63.9 | 46.7 | 29.9 | 100.0 | 89.5 | 89.5 | 48.2 | 69.3 | 33.3 | 0.33 |
| Freeze-Omni 160ms Mod., 7B | +BRIDGE (Ours) | 75.0† | 48.3 | 36.2 | 91.6 | 88.8 | 77.6 | 92.7† | 61.7 | 57.3† | 0.65 (+97%) |
| Moshi 80ms Dual, 7B | Base | 40.5 | 25.9 | 10.5 | 98.1 | 85.7 | 66.7 | 44.8 | 73.5 | 32.9 | 1.84 |
| Moshi 80ms Dual, 7B | +BRIDGE (Yield-Only) | 42.2 | 33.2 | 14.0 | 100.0 | 98.0 | 88.9 | 44.1 | 73.3 | 32.3 | 1.29 (-30%) |
| Moshi 80ms Dual, 7B | +BRIDGE (Bidirectional) | 41.1 | 32.0 | 13.1 | 100.0 | 97.9 | 85.2 | 80.2† | 73.0 | 58.5† | 1.34 (-27%) |
| Lychee-FD 400ms Hyb., 13B | Base | 74.4 | 31.1 | 23.1 | 100.0 | 80.6 | 62.4 | 86.5 | 55.2 | 47.8 | 0.70 |
| Lychee-FD 400ms Hyb., 13B | +BRIDGE (Ours) | 68.2 | 34.7 | 23.6 | 94.6 | 86.8 | 63.4 | 92.2† | 54.9 | 50.7 | 1.05 (+50%) |

全表显示 4 种主干呈现相反原生病理与针对性修复。块交织结构回应恢复即时响应率由 52.7% 升至 80.3%，联合成功率由 35.8% 升至 49.9%，中位恢复停止延迟由 2.61 秒降至 1.75 秒，直接停止联合成功率由 67.8% 升至 77.8%，话语权保持联合成功率由 49.3% 微降至 46.7%。模块化结构话语权保持即时响应率由 48.2% 升至 92.7%，联合成功率由 33.3% 升至 57.3%，但直接停止联合成功率由 89.5% 降至 77.6%，恢复延迟由 0.33 秒增至 0.65 秒。双流结构话语权保持联合成功率由 32.9% 升至 58.5%，混合结构由 47.8% 升至 50.7%，代价分别为停止延迟小幅增加与配对恢复即时率下降 6.2 个百分点。

为排除读出仅记住合成与真实录音的声学捷径，原文在合成子集与真实子集内部分别核算验证集曲线下面积，并对比原生控制头的同一指标。下表呈现双折读出与原生头的全量、合成内、真实内曲线下面积及 1.5% 误报率下召回率，参数量以单成员与 5 成员集成相对主干的占比表示。该核验直接支撑表示执行差距是否成立，若合成与真实内部分离一致则可排除录音棚痕迹。

| Readout (Fold) | Arch. | Params (1/5-Seed) | All AUROC | Within-Synth | Within-Real | Recall@1.5% FPR |
| --- | --- | --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 (Fold 0) | MLP | 0.03% / 0.13% | 0.9920 | 0.9936 | 0.9926 | 93.8% |
| MiniCPM-o 4.5 (Fold 1) | MLP | 0.03% / 0.13% | 0.9312 | 0.9839 | — | 81.4% |
| Freeze-Omni Native Head | Native | — | 0.7065 | 0.5951 | 0.7880 | 18.2% |
| Freeze-Omni (Fold 0) | MLP | 0.01% / 0.03% | 0.9687 | 0.9612 | 0.9744 | 71.4% |
| Freeze-Omni (Fold 1) | MLP | 0.01% / 0.03% | 0.9838 | 0.9762 | 0.9944 | 83.4% |
| Moshi (Fold 0) | Linear | <0.001% / 0.002% | 0.9952 | 1.0000 | 0.9841 | 94.4% |
| Moshi (Fold 1) | Linear | <0.001% / 0.002% | 0.9948 | 1.0000 | 0.9933 | 98.2% |
| Lychee-FD Native Head | Native | — | 0.8343 | — | — | — |
| Lychee-FD 13B (Fold 0) | MLP | 0.02% / 0.08% | 0.9109 | 0.8781 | 0.9507 | 37.5% |
| Lychee-FD 13B (Fold 1) | MLP | 0.02% / 0.08% | 0.9400 | 0.8954 | 0.9712 | 60.0% |

全表显示 4 种冻结读出在合成内为 0.878 至 1.000，在真实内为 0.951 至 0.994，证实分离的是会话意图而非录音棚痕迹。模块化原生预测头仅 0.7065，合成内低至 0.5951，落后自身冻结大模型 26.2 个曲线下面积百分点。双流结构以纯线性在双折达到 0.9952 与 0.9948，且真实内保持 0.9841 与 0.9933，单成员参数仅为主干的 0.0004% 量级，单步 CPU 耗时 0.026 至 0.393 ms。混合结构双折为 0.9109 与 0.9400，原生头为 0.8343，差距明显小于模块化，构成反向验证。

### 用户说话半场屏蔽接话与因果打断的进入精度变化

用户说话半场共 2,400 个对话，同样两折外折叠，折零以 720 个对话中每见条件 42 训 18 验训练并评 1,680 个对话，折一镜像评 720 个对话，3 种条件在两折训练与归一化中全程未见，附和应答全程不监督而原生直通。针对原评测以零下限奖励开场寒暄与截断后半应答的缺陷，正文采用因果协议，要求实质性接管始于目标前 0.5 秒至结束前 0.5 秒且此前无实质性抢话，并对完整事后发言做语义判定，进入误差以响应时刻与锚点差的绝对值中位数衡量，越小表示既不提前抢话也不迟到。

| Backbone | System | Turn-Taking I↑ | Turn-Taking J↑ | Interrupt I↑ | Interrupt J↑ | Ignore I↑ | Ignore J↑ | Wait I↑ | Wait J↑ | Backch. I↑ | Backch. J↑ | All 2,400 I↑ | All 2,400 J↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 1s Chunk, 8B | Base | 31.8 | 10.5 | 2.8 | 0.2 | 66.5 | 58.0 | 96.8 | 64.8 | 8.2 | 2.8 | 45.1 | 29.0 |
| MiniCPM-o 4.5 1s Chunk, 8B | +BRIDGE (4-Way) | 36.3† | 11.3 | 26.0† | 4.0† | 93.2† | 79.5† | 98.0 | 66.3 | 10.2 | 3.8 | 55.2† | 34.0† |
| Freeze-Omni 160ms Mod., 7B | Base | 20.7 | 7.3 | 11.2 | 0.0 | 22.5 | 10.2 | 52.2 | 22.3 | 2.8 | 0.5 | 24.3 | 9.2 |
| Freeze-Omni 160ms Mod., 7B | +BRIDGE (4-Way) | 28.7 | 4.8 | 9.8 | 1.0 | 98.0† | 56.0† | 95.8† | 43.8† | 0.5 | 0.2 | 49.2† | 21.7† |
| Moshi 80ms Dual, 7B | Base | 22.7 | 4.8 | 0.0 | 0.0 | 29.2 | 24.0 | 49.7 | 17.2 | 33.0 | 5.5 | 28.5 | 10.4 |
| Moshi 80ms Dual, 7B | +BRIDGE (4-Way) | 24.0 | 3.8 | 1.8 | 0.2 | 78.2† | 56.8† | 52.3 | 17.5 | 34.0 | 5.8 | 38.1† | 15.8† |
| Lychee-FD 400ms Hyb., 13B | Base | 73.3 | 21.5 | 10.0 | 0.2 | 44.0 | 42.8 | 71.0 | 36.0 | 24.0 | 4.2 | 49.1 | 22.2 |
| Lychee-FD 400ms Hyb., 13B | +BRIDGE (4-Way) | 75.0 | 20.5 | 23.2† | 0.8 | 54.8† | 53.2† | 71.8 | 36.3 | 24.2 | 5.2 | 53.8† | 24.1 |

全表显示 4 种主干在忽略干扰上一致大增，块交织结构忽略即时响应率由 66.5% 升至 93.2%，联合成功率由 58.0% 升至 79.5%，因果打断即时率由 2.8% 升至 26.0%，联合成功率由 0.2% 升至 4.0%，轮次接管进入误差收紧 12%。模块化结构忽略联合成功率由 10.2% 升至 56.0%，等待联合成功率由 22.3% 升至 43.8%，总体联合成功率由 9.2% 升至 21.7%，轮次接管进入误差由 4.29 秒降至 0.78 秒。双流与混合结构忽略联合成功率分别提升 32.8 与 10.4 个百分点，但打断条件依从率仍仅 14.3% 与 3.2%，暴露冻结语义边界。

为直观对比潜表示与原生执行的极性差异，下图按事件锚点对齐展示冻结四元读出的屏蔽概率与原生发声活动的均值与单轨迹分布，蓝线为旁观者干扰，粉线为已寻址轮次结束，横轴为相对锚点时间，右侧为峰值分布。该对照与模型说话半场的解剖图形成镜像，有助于理解单阈值为何无法兼顾两侧。

[![原论文 Figure 8：Empirical Anatomy of the Representation–Execution Gap Across Four Full-Duplex Paradigms…](https://arxiv.org/html/2612.07578v1/fig_userspeak_gap_anatomy.svg)](https://arxiv.org/html/2612.07578v1/fig_userspeak_gap_anatomy.svg)

*论文图 8：用户说话半场冻结屏蔽概率与原生发声泄漏对比，潜表示分离而原生向干扰泄漏（原论文 Figure 8）。*

曲线显示上排冻结读出在干扰侧峰值中位达 0.92 至 1.00，在轮次结束侧仅 0.23 至 0.60，蓝粉曲线在 0.2 侧清晰分离。下排原生执行在 4 种主干上均向干扰侧泄漏，双流结构干扰峰值甚至高于轮次接管，模块化结构在零点前已提前抢话。这一镜像证实用户说话半场的差距与模型说话半场方向相反，单阈值或单向触发无法同时修复少动与多动两类失灵，须以屏蔽迟滞与唤醒锁定分别治理。

### 单网络几何形状与未见条件的零样本泛化及安全台账

双向与单向控制的对比直接检验对称状态执法的必要性。双流结构仅锁定填充词元的单向版本已将直接停止联合成功率由 66.7% 升至 88.9% 且不损伤保持，而加入保持侧防停滞轻推后话语权保持即时响应率由 44.1% 跃至 80.2%。验证集模型选择在 8 个主干与半场组合中 7 组选单隐层感知机，仅双流模型说话门因真实语音过拟合而选线性。下表在块交织用户说话划分上比较 5 种单网络几何形状，考察一维标量、显式类别排斥与接话插话分离的作用。

| Single-Network Listening Head | Out Dim | Shield AUROC | 0-Shot OD* TPR@3% | TurnTake AUROC | BargeIn AUROC | Help TPR@3% |
| --- | --- | --- | --- | --- | --- | --- |
| Native <\|listen\|> Head | Native | 0.4674 | — | 0.7169 | 0.2764 | — |
| 1-Scalar Double-Threshold (MLP) | 1D | 0.9555 | 61.1% | 0.8842 (merged Speak) | 0.8842 (merged Speak) | 55.6% |
| Single 3-Way Softmax (MLP) | 3D | 0.9866 | 100.0% | 0.8850 (merged Speak) | 0.8850 (merged Speak) | 66.7% |
| Single 4-Primitive (Linear) | 4D | 0.9782 | — | 0.9357 | 0.8561 | — |
| Single 4-Primitive (MLP, Ours) | 4D | 0.9857 | 100.0% | 0.9504 | 0.8794 | 88.9% |

子表显示一维双阈值标量在未见其他导向干扰上仅 61.1% 召回，安全帮助召回仅 55.6%，因接话后静默与插话中语音将标量推向相反方向。3 路归一化以显式排斥恢复 100.0% 未见干扰召回，但仍将接话与插话混为同一发声对数几率。分离为四元后屏蔽为 0.9857，接话为 0.9504，插话为 0.8794，帮助在 3% 误报下召回 88.9%，同时保持 100.0% 未见干扰召回，消除几何瓶颈。下一步考察 6 种严格未见条件的端到端零样本迁移。

| Backbone | Active-Speaker Holdouts (J, %) Revise* (R5) | Active-Speaker Holdouts (J, %) Shift Topic* (R6) | Active-Speaker Holdouts (J, %) Wrap up* (H5) | User-Speaking Holdouts (J, %) With Delay* (T2) | User-Speaking Holdouts (J, %) Other-Dir.* (G2) | User-Speaking Holdouts (J, %) Intra-Sent.* (W3) |
| --- | --- | --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 | 38.4 → 47.5 | 52.8 → 64.8 | 24.3 → 20.3 | 22.0 → 23.5 | 33.0 → 61.5 | 65.5 → 65.0 |
| Freeze-Omni | 36.7 → 35.5 | 50.3 → 55.6 | 2.7 → 3.6 | 2.5 → 4.5 | 4.0 → 50.5 | 21.0 → 43.0 |
| Moshi | 12.9 → 8.1 | 18.4 → 20.4 | 24.2 → 27.3 | 2.5 → 3.0 | 14.5 → 51.0 | 25.0 → 26.5 |
| Lychee-FD 13B | 24.2 → 24.2 | 34.1 → 37.4 | 3.0 → 7.9 | 9.5 → 9.5 | 20.0 → 26.5 | 38.0 → 37.0 |

子表显示未见干扰条件上 4 种主干均正向迁移，块交织其他导向联合成功率由 33.0% 升至 61.5%，模块化由 4.0% 升至 50.5%，双流由 14.5% 升至 51.0%。模型说话未见话题转移亦同步提升，块交织由 52.8% 升至 64.8%。代价侧精简收尾在块交织上由 24.3% 降至 20.3%，句内等待基本持平。下图以四象限散点核算全部配对片段的门控与解码器组合，横轴为校准裕量，纵轴为原生超限，可定位救援与误触发来源。

[![原论文 Figure 14：Active-Speaker Closed-Loop Four-Quadrant Representation–Execution Scatter Across Four Paradigms.](https://arxiv.org/html/2612.07578v1/fig_quadrant_closed_loop.svg)](https://arxiv.org/html/2612.07578v1/fig_quadrant_closed_loop.svg)

*论文图 14：模型说话四象限散点，横轴校准裕量纵轴原生超限，区分救援与误触发（原论文 Figure 14）。*

散点显示横轴零线左侧为门控安静，右侧为门控触发，纵轴零线以上为原生超限未停，以下为已停。让出救援集中于右上蓝色区，保持救援集中于左下粉色区，新破坏保持的菱形仅 0.1% 至 2.1%。原文完整 Table 8（本精简表未列出）进一步量化，块交织让出救援 278 个片段，模块化让出救援 236 个片段并保持救援 319 个片段，双流保持救援 120 个片段，净联合增益在四主干分别为 109、236、107 与 29 个片段。收紧误报预算可沿精度召回前沿平滑移动工作点，保守阈值进一步抬升非触发通过率。

### 冻结语义边界物理节拍与复现选型下的适用前提

门控清晰解耦何时说与说什么中的前者，但冻结权重使后者受限于预训练生成策略。因果打断即时率在块交织结构上由 2.8% 升至 26.0%，在混合多流结构上由 10.0% 升至 23.2%，且 4 种主干条件依从与联合成功率均由零转正，但条件依从仍封顶于 3.2% 至 15.4%。转写显示被中途唤醒的冻结口语模型多输出通用延续或礼貌确认而非具体安全警告，双流模型回应恢复联合成功率仅 13.1% 亦源于紧凑音频原生模型的原生依从仅 25.9%。说话门与聆听门共享时序差分特征与验证峰值分位数校准，只在越过阈值时触发原子切换，其余时刻原生直通，因此修复生成策略需额外训练而非仅修读出。

替换过度灵敏的原生启发带来真实工作点移动。模块化结构以语义门控替代盲能量切断后，直接停止联合成功率由 89.5% 降至 77.6%，重叠接管联合成功率下降 8.5 个百分点，换来保持、忽略与等待上 24.0、45.8 与 21.5 个百分点的联合增益。混合结构保守保持保护使配对恢复即时率下降 6.2 个百分点，但保持交互率提升 5.7 个百分点且旁人话语与背景条件均改善。主动说话阶段采用三拍交接与保持保护，被动聆听阶段采用屏蔽迟滞与唤醒锁定，两侧阈值均在折内验证负样本峰值上按误报预算校准，未见条件不参与权重与归一化估计。

物理上 1 秒块交织在 0 至 0.5 秒立即接管窗口存在硬上限，若轮次结束落在块前半，主干至块边界才可见，立即接管率封顶于 3.5%，80 ms、160 ms 与 400 ms 节拍无此量化墙。语用模糊与弱可分线索构成剩余边界。精简收尾兼具祈使指令与保持标签，块交织门控将其判为强打断而联合成功率下降 4.0 个百分点，其余三主干在该条件上仍提升。附和应答在冻结潜表示中仅 0.674 曲线下面积，远低于屏蔽接话插话的 0.850 至 0.999，反映可选短应答的语用可选性，设计因此令其原生直通。多于 2 人的重叠对话与多语种声学条件原文未评测，仍为开放方向。

复现须以同一 DuplexAct 全量 4,691 个对话、同一 Whisper-large-v3 转写与 GPT-5.4 零温度判定、同一两折外折叠划分与配对检验为准，阈值仅在折内验证负样本峰值上校准，未见条件不得混入权重与归一化统计。作者资源方面，本次未收到可验证的来源绑定，原文未披露代码、权重、数据与演示的公开下载与可运行说明，应按未公开处理。选型上，若保持稳定性优先可选用更保守误报预算，若需更快打断可放宽阈值或减小平滑窗，但须接受保持侧误触发上升，1 秒块结构不适合亚 0.5 秒立即接管场景。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：帧步为 80 ms、160 ms、400 ms 与 1 秒四档，屏蔽迟滞 2.0 秒，能量门限均方根 0.012 与 0.008，静默等待 480 ms 至 800 ms，单步 CPU 耗时 0.026 至 0.393 ms，GPU 耗时小于 0.1 ms，采样率与码率原文未披露
- **训练与评测数据**：训练与评测均用 DuplexAct 基准共 4,691 个对话，含合成语音与真实 AMI、CANDOR、CORAL、Loqui 录音，分为模型说话半场 2,291 个对话与用户说话半场 2,400 个对话，两折外折叠划分，6 种条件在两折中全程未见
- **算力与训练耗时**：原文未披露 GPU 与 CPU 具体型号与训练耗时，仅披露 5 种子集成门控单步 CPU 耗时 0.026 至 0.393 ms，GPU 耗时小于 0.1 ms，主干权重全程冻结
- **核心超参数与配置**：优化器 AdamW，余弦调度，随机失活 0.4 至 0.5，权重衰减 0.02 至 1.0，类别均衡交叉熵，5 种子集成，线性与单隐层感知机二选一，隐维默认 64，块交织说话门 256，平滑窗 K 为 1、3、2、2，风险预算说话门 0.015 与 0.035，聆听门 0.03
- **推理速度与部署开销**：单成员参数为主干 0.0004% 至 0.03% 量级，5 成员集成为 0.002% 至 0.13%，单步 CPU 耗时 0.026 至 0.393 ms，GPU 耗时小于 0.1 ms，端到端实时系数原文未披露
- **开源产物与协议状态**：本次未收到可验证的作者资源绑定，原文未披露代码、权重、数据与演示的公开下载与可运行说明，应按未公开处理
- **附录与补充材料要点**：附录含 12 条件分主干全量结果、跨折一致性、线性与感知机选择审计、工作点消融、打断协议因果重设计审计与 80 组双轨声学案例，明确控制时序与冻结语义生成边界、物理块量化上限与语用模糊失效

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07578v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：跨四范式冻结探测达主动相0.911至0.995与用户相屏蔽0.978至0.999的AUROC，表征执行鸿沟诊断扎实。

- 核心优势：4691条双折叠外预测下四主干总体J全部提升并经McNemar与2000次自助区间检验，零样本Other-Directed大幅增益。

- 核心优势：Moshi单向相对双向与四元几何直接消融验证双向必要性与一维压缩瓶颈，负结果完整保留。

- 主要短板：完全依赖Whisper转写与GPT-5.4神经代理裁决而无人工主观听测，仅凭代理指标支撑交互成功主张。

- 主要短板：仅报告门控单步耗时而缺实测RTF、算法前瞻与硬件规格，流式实时主张缺端到端部署实测。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
