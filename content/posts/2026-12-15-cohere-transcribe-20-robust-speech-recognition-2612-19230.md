---
title: "cohere-transcribe-2.0: Robust speech recognition with timestamps"
date: 2026-12-15
draft: false
tags: [语音识别, 强制对齐, CTC, 高效推理]
categories: [论文速递]
description: "2B 与 0.5B 模型以共享编码前向实现转写与两档计时，在多语言准确率、噪声混响稳健性与在线吞吐上同时领先开放模型，但短片段自动语言与真实房间录音仍有边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.19230"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同次前向给出文本与词时间的鲁棒识别"
paper_digest_original_title: "cohere-transcribe-2.0: Robust speech recognition with timestamps"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.19230v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.19230v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.19230v1.pdf"
paper_digest_version_manifest_sha256: "38ab5b4378dc485bc1576508c1651415f5e681d8876222fb63ba3cf52cba1786"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"method","id":"method.ctc","label":"CTC"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "CTC"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "2B 与 0.5B 模型以共享编码前向实现转写与两档计时，在多语言准确率、噪声混响稳健性与在线吞吐上同时领先开放模型，但短片段自动语言与真实房间录音仍有边界。"
paper_digest_reader_sections: [{"heading":"粗时间网格与恶劣声场为何同时考验识别与逐词计时","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同次编码器前向同时给出文本与两档时间戳","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边界头如何把 80 ms 粗锚收紧到 10 ms 精边","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段冻结训练与面向高并发的推理部署","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多语言识别、静音幻觉与在线吞吐的同时领先","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"噪声与混响加重时逐词计时的衰减与例外","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Cohere"],"name":"Julian Mack"},{"affiliations":["Cohere"],"name":"Ekagra Ranjan"},{"affiliations":["Cohere"],"name":"Shaun Cassini"},{"affiliations":["Cohere"],"name":"Bharat Venkitesh"},{"affiliations":["Cohere"],"name":"Dhruti Joshi"},{"affiliations":["Cohere"],"name":"Pierre Richemond"},{"affiliations":["Cohere"],"name":"Acyr Locatelli"}]
paper_digest_abstract_sha256: "2141d32176dd7536d5c004ff646f6057d8e21826da3f9a3614051ecffef9a306"
paper_digest_sidecars: {"citation.bib":{"sha256":"8d822e8a2569883999aabbd6d7487c766575dfbb220ac37005ece7203728a443","url":"/audio-research-portal/client/papers/2026-12-15/2612-19230/citation.bib"},"citation.json":{"sha256":"c9fdfb665d18b47b76a542f4994dcbedb26883a1d26992bab03c8461c7c51862","url":"/audio-research-portal/client/papers/2026-12-15/2612-19230/citation.json"},"citation.ris":{"sha256":"6f71844b8000914dfda63fbb5ce73b50e3758ab9e33bca1edd79f5b9e9e9a6c6","url":"/audio-research-portal/client/papers/2026-12-15/2612-19230/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4b88bff8383078b3f30e60dabe9d34a1a48b296eca8e1c0f6ad25985c96f9d73","url":"/audio-research-portal/client/papers/2026-12-15/2612-19230/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "01af9b0f4374f36eb4f75aef8c1f95a1d4260f569d15aa780203f1ff7e657966"
paper_digest_api_reader_plan_sha256: "c5eb2ab12604a113e09b88ba51317f933fe6e865d05ddcbce6e96bab1b247c42"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f360224839977151ff10071fbaa6c5b97d113d27e762c708aa4d3fb118cc289c"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "96e1dba6fea10d0cb7bc49bc0f199e2938dc0de2e7f7a1acffbd4c24058981c3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5db25a70e23fdf85abc31ed7761c07b2652145bd136de8f6ed7be7eebd283f70"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "98882820f11db5f60d61584255e930f5ac4958078af40bd58b27a8ecf3db6dce"
paper_digest_api_reader_resource_count: 7
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 同次前向给出文本与词时间的鲁棒识别

> 英文题目：*[cohere-transcribe-2.0: Robust speech recognition with timestamps](https://arxiv.org/abs/2612.19230v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[CTC](/audio-research-portal/papers/?concept=method.ctc)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 8.0/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 8.0/10


## 👥 作者与机构

- Julian Mack：Cohere
- Ekagra Ranjan：Cohere
- Shaun Cassini：Cohere
- Bharat Venkitesh：Cohere
- Dhruti Joshi：Cohere
- Pierre Richemond：Cohere
- Acyr Locatelli：Cohere

## 📌 核心摘要

**问题与瓶颈：** 本文处理多语言自动语音识别，输入为连续语音，输出为文字转写与每个词的起止时间，还需支持强制对齐、自动语言识别与逐字和整洁两种转写风格。现实语音常带背景噪声、混响与远场衰减，口音、技术术语与语码切换进一步增加歧义。主流路线把 10 ms 对数梅尔帧下采样到 80 ms 编码器帧后做连接主义时间分类对齐，分辨率被粗网格锁定。另一瓶颈是精度与吞吐难以兼得，填充计算与时间戳传输常阻塞推理主链路，非语音幻觉也损害可用性。

**核心思路与方法架构：** 与最接近基线 cohere-transcribe-03-2026 相比，本文保留注意力编码器解码器与轻量解码器，重设计编码器并复用同一编码器前向产生转写与时间戳。论文称编码器将 80 ms 帧输出上采样至 10 ms 分辨率得到词级时间戳，同一前向兼作独立强制对齐器。推理侧围绕 vLLM 高吞吐设计，编码器运行于打包有效帧，注意力用变长 FlashAttention，旋转位置编码使能 FlashAttention，维特比对齐放在前端进程，Numba 内核释放全局解释器锁并行对齐。训练为从零开始的两阶段配方，细节在摘录中未完整披露。

**关键实验与核心代价：** 在 Open ASR Leaderboard 9 集平均词错率上，cohere-transcribe-2.0 为 4.97%，低于 ishiki-asr-1.0 的 5.02%。在远场私有测试集上，该模型为 8.13%，低于最优开源对手的 10.34%。在 14 语言 FLEURS 上平均为 2.99%，低于 thewhisper-large-v3-turbo 的 4.58%。在阿拉伯语榜上，2B 为 19.96%，nano 为 22.29%，仅非商用 Sirocco-ASR-v1 的 19.34% 更低。在语码切换上，2B 为 7.05%，低于 Musci-ASR 的 12.73%。在线吞吐单 H100 上 2B 为 4310，高于 Qwen3-ASR-1.7B 的 2786，带词时间戳时为 3969，论文报告为最快竞品管线的 4.3 倍。人工偏好英文对旧版胜率为 70.8%，对 ElevenLabs Scribe v3 为 46.6% 且 95% 置信区间包含 50%。

**适用边界与深读导览：** 结论成立需满足逐字评估与长音频分块条件，自动检测在 Common Voice 短语音上 2B 差 0.13 个百分点、nano 差 0.38 个百分点，几乎全部来自 4 s 以下，需合并过短片段。语码切换与部分商业系统差距较大，nano 约为 2B 两倍。Earnings-22 六个清洗测试录音落在 ESB 非官方训练划分内，本文称未训练该语料规避但竞品结果需结合此背景理解。深读可重点核查 80 ms 锚点如何约束精边界、打包帧在何种块长分布下带来加速，以及附录 B 与附录 E 的运行与数据划分说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SoundsGoodAI/fast-gpu-asr> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/udgamlabs/hush-bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/IFM/Jais-ASR> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/AI71ai/Sirocco-ASR-v1> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/EdwardGlockner/rumblex> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/CohereLabs/cohere-transcribe-2.0> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 粗时间网格与恶劣声场为何同时考验识别与逐词计时

语音识别要把连续声波变成文字，逐词计时还要给出每个词在何时开始与结束。本报告区分三项任务：纯转写只输出文本，带时间戳转写输出自身文本的每个词时间，强制对齐则为给定文本补时间。两款模型覆盖阿拉伯语、中文、荷兰语、英语、法语、德语、希腊语、意大利语、日语、韩语、波兰语、葡萄牙语、西班牙语与越南语共 14 种语言。训练时解码器按文本顺序学习，推理时自回归逐词元生成，不做反向采样，两类时间戳都复用同一次编码器前向，不是先检索再融合。

物理瓶颈来自时间网格。对数梅尔每 10 ms 一帧，快速卷积编码器下采样 8 倍后变为 80 ms 一帧，每边界最佳情况也有 0 到 40 ms 量化误差，平均每边界约 20 ms 下限。噪声遮蔽语音能量，混响把能量在时频图上拖尾，远场与口音进一步拉低信噪比。短于 4 s 的片段缺少语言证据，自动语言检测容易跟随音频误判，静音、音乐与非言语声还会诱发幻觉输出。

主流路线各有代价。用隐马尔可夫模型或联接时间分类声学模型做强制对齐，需要已知文本的峰值后验，维特比取单条最优路径会加剧峰值。用编码器解码器注意力做交叉对齐，时间分辨率受解码步限制。以外挂音素识别模型对齐自家转写文本，例如先转写再送对齐器，要跑两次前向并在同一 GPU 上争显存。统一用共享前向加轻量头，是本文要验证的省算力方案。

生产约束把准确率与吞吐放在同一坐标里。长录音必须切块并行，在线服务要求解码不被时间戳传输阻塞，前端事件循环不能被对齐卡住。评测既看词错率向下越小越好，也看时间戳 F 值向上越大越好，还看非语音幻觉率向下越小越好。逐字模式保留语气词与重复，干净模式删去迟疑与错误起始，两者用不同提示词元切换，自动语言模式用特殊占位符显式开启。

#### 两步计时分工与冻结训练

计时分两步完成。第一步用辅助联接时间分类头在 80 ms 编码器网格上对齐已生成或给定文本，先做文本归一化与词元映射，再用维特比算法求最可能路径并取词内词元跨度为词级时间，中日文按词元计时。第二步用边界头在 10 ms 网格上精修每条边界，输入为编码器层输出上采样 8 倍与对数梅尔卷积之和，输出每帧开始与结束两个对数几率，经 S 形函数转为概率后用动态规划单调放置全部词边界。

训练分两阶段冻结执行。第一阶段学习多语转写，目标接近书面形式，解码器见短文本提示词元，语言自动模式以 10% 概率用占位符替换显式语言词元，逐字与干净模式分别保留或删去迟疑与误起，损失用交叉熵加辅助编码器头建立粗对齐。第二阶段冻结编码器与解码器，只训练时间戳头，14 种语言共用约 15,000 小时词级监督，不用评测所用语料调参，边界头以二进制交叉熵拟合高斯软目标，联接时间分类头只用贝叶斯风险损失而不加识别损失。

对齐目标强调边界而非路径似然。普通联接时间分类对所有合法路径等权，峰值集中在少数帧，维特比单路径进一步放大偏差。贝叶斯风险按每条路径隐含词起止与目标时间的总距离加权，权重随距离指数衰减，损失取加权路径和的负对数，小系数时趋近期望边界误差。推理时以联接时间分类边界为锚，在其前后 480 ms 窗内搜索，每偏离一帧扣固定罚分，并设 60 ms 最小词长，用单调约束保证起止交替不交叉。

#### 打包编码与前后端协作

推理侧把填充算力省掉。填充批在完整三维张量上逐层计算并在注意力中掩蔽填充，编码器改为只跑有效帧的打包张量，按块长累计索引划分边界并给出旋转位置，注意力用变长实现免建掩蔽矩阵，仅深度卷积需拆包补零再打包。归一化与前馈逐行计算，输出直接按请求切回解码器交叉注意力，块长越分散节省越多。轻量解码器与旋转位置编码支持高效注意力，时间戳头复用同一次编码器前向避免重复计算。

在线服务分前后端两进程协作。前端负责音频解码、语音活动检测与回包，后端负责排队与 GPU 计算，异步调度下主循环的等待会拖住全部请求。联接时间分类全量分数先在 GPU 上投影并转半精度减半传输，再经固定事件发往锁页内存，拷贝与约 100 步解码重叠，前端只对转写词元与空白列转回单精度做维特比对齐。对齐内核用无锁并行编译实现并放入线程池，避免解释器全局锁阻塞事件循环，长录音按能量低点切分为 35 s 以内块并行转写。

### 同次编码器前向同时给出文本与两档时间戳

两款模型分别为 2B 参数与 0.5B 参数，以 Apache 2.0 许可发布。前代是放大的金丝雀结构加快速卷积编码器，本代把相对位置编码换成旋转位置编码以启用闪速注意力，加入门控线性单元变体与查询键归一化，把层归一化换成均方根层归一化，解码器用分组查询注意力。解码器保持轻量，不支持流式推理，但在批量为 1 时用高吞吐推理库在 1 张 NVIDIA B200 上转写 60 s 音频仅需 0.14 s。

以 1 s 输入走完全程便于核对量级。16 kHz 单声道 1 s 经分帧得到 100 帧 10 ms 对数梅尔特征，编码器下采样 8 倍后只剩约 12 帧到 13 帧 80 ms 编码状态，张量从填充批的 \([B,T,d]\) 收成有效帧的 \([n\_valid,d]\)。解码器自回归生成约 3.3 个词元每秒音频，30 s 块约 100 步。同一批编码状态同时送给联接时间分类头与边界头，文本与时间戳来自同一次前向，避免重复计算。

下图把转写与计时放在同一前向里展开，先看 80 ms 网格上的粗对齐如何给出词跨度锚点，再看 10 ms 网格上的精修如何收紧边界，读懂分支去向后再看参数细节。

![原论文 Figure 3：Timestamp prediction in cohere-transcribe-2.0.](/audio-research-portal/images/papers/2612.19230/figure-3-58ae04e10b79c796.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 3：同次前向两步计时：80 ms 粗对齐给出锚点，10 ms 边界头收紧词边（原论文 Figure 3）。*

第一步用辅助联接时间分类头对预测文本或给定文本在 80 ms 网格上做维特比对齐，得到每个词的近似起止与锚点，中日按字计时。第二步可选边界头输出每 10 ms 帧的起始与结束分数，动态规划在单调与窗口约束下放置词边。编码器因此既能转写也能作为独立强制对齐器运行，两种时间戳模式共享同一次编码前向。

### 边界头如何把 80 ms 粗锚收紧到 10 ms 精边

粗计时工作在 80 ms 网格。辅助头对每编码帧输出词表分布，词表是对解码词表做大小写折叠与标点符号去除并合并重复后得到，从 16,384 变为 14,964 加空白符共 14,965 类。解码文本经兼容归一化并映射到该词表后，用维特比算法找发射该序列的最可能路径，取词内词元跨度为词时间。该模式在 TIMIT 带时间戳转写上词边界误差为 28.6 ms，字幕 1 到 2 帧容限下可用，但精细场景需要更密网格。

边界头把分辨率提到 10 ms。它取第 24 层或第 18 层编码器输出经线性映射到 256 通道，上采样 8 倍并加上帧内位置嵌入，再与宽度为 5 的卷积处理后的对数梅尔相加，得到每 10 ms 一帧的融合表示 \(z\_t\)。随后 4 个残差空洞卷积块按空洞 1、2、4、8 堆叠，给出约 650 ms 对数梅尔上下文，最后逐点卷积输出每帧词起始对数几率 \(a\_t\) 与词结束对数几率 \(b\_t\)，全头约 2M 参数。下图展示两路输入如何相加与残差块内部结构。

![原论文 Figure 10：Architecture of the boundary head (see Table 4 for settings).](/audio-research-portal/images/papers/2612.19230/figure-10-a7a2981610308d5b.png)

*论文图 10：边界头两路融合与空洞残差结构：上采样编码状态加对数梅尔卷积后输出起止分数（原论文 Figure 10）。*

下层虚线框内每个残差块为组归一化、宽 5 空洞卷积、高斯误差线性单元与逐点卷积再加残差，空洞逐块翻倍以扩大感受野而不增加步长。融合式中同一编码帧的 8 个 10 ms 帧共享投影，仅靠对数梅尔项区分声学细节。动态规划以联接时间分类起止 \(\hat{s}\_i\) 与 \(\hat{e}\_i\) 为锚，最大化起始与结束对数几率经 S 形函数后的对数似然减去距离惩罚 \(\lambda\) 乘帧偏移，约束为 \(s\_1<e\_1\le s\_2<e\_2\le\cdots\le s\_N<e\_N\)、窗正负 480 ms、最小词长 60 ms 与每 10 ms 帧惩罚 0.05。

直觉是分工。编码器状态提供语言约束，告诉何处可能是词边，对数梅尔提供声学突变，告诉何处能量起落。粗锚把搜索限在正负 480 ms 窗内，惩罚项把精边拽在锚附近，避免远跳。\(\lambda\) 取自留出说话人验证集，不在评测集上调参。巴克耶带时间戳转写上该头把词边界误差从 32.7 ms 降到 19.7 ms，正是粗网格量化被声学精修补偿的证据。

### 两阶段冻结训练与面向高并发的推理部署

训练分两阶段从零开始。第一阶段学多语言识别，目标接近书面形式，解码器只见短提示词元，不做开放式指令跟随。为训练自动语言模式，以 10% 概率把语言槽换成掩蔽词元，模型不显式预测语言标签而直接跟随音频语言，避免先错语言后难恢复。为训练逐字或干净模式，用含与不含迟疑、重复与填充词的数据要求模型按模式输出，干净模式删去嗯啊类填充。第一阶段已带辅助联接时间分类头以建立声文对齐，此时已可在含噪下跑粗计时，但精度较差。

第二阶段冻结编码器与解码器，转写质量不再变化，只训两头。两头分开训练于 14 种语言共 15,000 小时词级时间戳监督，不用 TIMIT、巴克耶、FluencyBank、DoReCo 与荷兰语 IFA 语料，也不拿其划分选参。联接时间分类头只用贝叶斯风险损失，不加标准识别损失，因其只对齐已知文本。边界头对每帧是否起止做二元交叉熵，目标为在目标起止处放标准差 10 ms 高斯的软目标。编码层按留出集对蒙特利尔强制对齐器的逐层计时经验选择，不碰评测集。

推理围绕高并发在线服务设计。填充批每层跑满填充张量并用掩码屏蔽，打包批只跑有效帧，用累计长度区分块边界并复用索引给出旋转位置，注意力用变长闪速注意力不建掩码，仅深度卷积需解包补零再打包。联接时间分类分数若全传，对 128 块 30 s 批在单精度下达 2.9 GB，为 0.5B 模型权重 0.9 GB 的 3 倍多。实现在 GPU 主路上做全投影，逐帧减最大后转半精度至 1.4 GB，前端只取转写词元与空白列转回单精度对齐。

前端对齐同样不能卡住事件循环。原生实现受全局解释器锁限制，逐个对齐阻塞循环，线程池方案因锁竞争反而降低 39%。改写为释放锁的数值编译内核后，对齐在线程池并行，事件循环不再停滞，带时间戳吞吐再提升 29%。异步拷贝走第二流约 26 ms，藏在约 100 步解码之后，阻塞拷贝对比下异步拷贝提吞吐 67%，独立流再加 2% 到 3%。长录音按至多 35 s 切块，取块尾 5 s 内能量最低点为界并行转写。

### 多语言识别、静音幻觉与在线吞吐的同时领先

#### 评测口径与公平性

评测分三线。转写看词错率向下越小越好，中文、日语与韩语看字错率，英文长短音频、远场、口音、技术实体与口吃分别用公开榜单与自测。时间戳看 20 ms 容限 F 值向上越大越好，起止各算一次，带转写模式下错词、漏词与多插词均不得分。幻觉看 659 个无语音片段中产出比例向下越小越好。默认传入已知语言并用逐字模式，短片段对比自动检测，吞吐在 1 张 H100 上以 128 并发压测 41.2 小时 Earnings-22 录音，RTFx 为音频总时长除以钟表耗时，向上越大越好。

#### 吞吐与非语音幻觉

下表为在线服务吞吐，单位为 RTFx，数值越大越好。2B 与 0.5B 模型跑官方服务镜像，对手跑上游 0.33 实现，含时间戳行均为 80 ms 联接时间分类模式，对手时间戳走外挂对齐器或提示词方案。

| Model | RTFx ASR | RTFx ASR+TS |
| --- | --- | --- |
| cohere-transcribe-2.0 | 4,310 | 3,969 |
| cohere-transcribe-2.0-nano | 8,120 | 6,115 |
| whisper-large-v3-turbo [26] | 3,479 | n/a |
| Qwen3-ASR-1.7B [29] | 2,786 | 926 |
| Qwen3-ASR-0.6B | 2,819 | 923 |

2B 模型转写达 4,310，带时间戳 3,969，0.5B 模型达 8,120 与 6,115，均高于无时间戳的最快对手涡轮版大模型 3,479。问答语音 1.7B 模型转写 2,786，带外挂对齐后仅 926。0.6B 模型转写 2,819，带对齐后 923。上一代 2B 模型转写 2,735，同配置下 2B 模型快 1.58 倍，带时间戳仍快 1.45 倍。4.3 倍与 6.6 倍指带时间戳的两款模型对最快竞争时间戳流程 926 的倍率，前提是同卡同并发与长音频切块策略。

下表为无语音幻觉率，单位为 %，数值越小越好。给定指传入英语，自动指语言自动检测，差值为自动减给定，正值表示自动更差。全部为自测并用榜单自带计分器。

| Model | Given | Auto | ∆ |
| --- | --- | --- | --- |
| cohere-transcribe-2.0 | 0.46 | 0.00 | −0.46 |
| Qwen3-ASR-1.7B [29] | 96.97 | 0.00 | −96.97 |
| whisper-large-v3 [26] | 32.63 | 42.64 | +10.01 |
| cohere-transcribe-2.0-nano | 0.76 | 0.61 | −0.15 |
| Qwen3-ASR-0.6B [29] | 85.58 | 1.37 | −84.21 |

2B 模型给定 0.46%，自动 0.00%，差值 −0.46%，0.5B 模型给定 0.76%，自动 0.61%，差值 −0.15%，两者均接近零幻觉。前代倾向已修复。问答语音 1.7B 模型给定 96.97%，自动 0.00%，差值 −96.97%。0.6B 模型给定 85.58%，自动 1.37%，差值 −84.21%，说明传入语言显著加剧其幻觉。大涡轮版给定 32.63%，自动 42.64%，差值 +10.01%，自动反而更差，方向与前两者相反，不可只看一列断言最优。

#### 人类偏好与多语言准确率

远场榜单上 2B 模型词错率 8.13%，优于 65 个对手中最好的 10.34%。14 语言平均上 2B 模型 2.99%，优于次优开放模型涡轮版 4.58%，0.5B 模型 4.51% 以 1/4 参数优于前代 5.33%。阿拉伯语榜单上 2B 模型 19.96%，0.5B 模型 22.29%，为可商用开放模型中最低 2 名，仅非商用微调版 19.34% 更低。代码切换上 2B 模型 7.05%，显著优于次优开放音乐模型 12.73%，但 0.5B 模型误差翻倍至 14.91%。人工偏好中英语 2B 模型对前代胜率 70.8%，对榜首开放接口 67.1%，对两家顶级接口 46.6% 与 47.6% 且 95% 区间包含 50%，未形成显著胜负。

下图为在线服务吞吐条形图，横轴为 RTFx 向上越大越好，深色为纯转写，浅色描边为带时间戳，虚线标出最快对手转写位置，便于看带时间戳仍超对手的幅度。

![原论文 Figure 9：Online serving throughput on vLLM (RTFx, higher is better) for ASR and ASR+TS systems.](/audio-research-portal/images/papers/2612.19230/figure-9-71f4a8338893f56d.png)

*论文图 9：在线服务吞吐对比：两款模型纯转写与带时间戳均超过最快对手（原论文 Figure 9）。*

0.5B 模型纯转写 8,120 与带时间戳 6,115 居顶，2B 模型 4,310 与 3,969 次之，均超过虚线处最快对手 3,479。问答语音两档带对齐后仅 926 与 923，花岗岩提示词方案仅 495，30B 大模型半精度与 8 位浮点在 500 到 1,039 之间。上一代虚线框 2,735 明显短于本代，证实架构与打包批改写带来同精度下更高吞吐。

### 噪声与混响加重时逐词计时的衰减与例外

时间戳鲁棒性用均值之外的逐级曲线检验。F120 要求起止各在 20 ms 内命中，噪声从 30 dB 扫到 −5 dB，混响按混响时间分 6 级，中值从 0.43 s 升到 1.15 s。表列均值为各级平均，图线展示每级衰减，最佳开放模型与最佳整体用不同描边区分，虚线为粗模式，实线为精模式。按样本合并的均值会掩盖最难级的塌陷，逐级曲线才能看到例外。

下图分四子图，左上为 TIMIT 白噪声，右上为 TIMIT 混响，左下为巴克耶白噪声，右下为巴克耶混响，横轴分别为信噪比与混响等级，纵轴均为 F120，粗紫实线为 0.5B 模型边界头，紫虚线为同模型联接时间分类模式。

![原论文 Figure 8：Word timestamp F120 (%) in FA as the audio degrades, on TIMIT core test and Buckeye test with…](/audio-research-portal/images/papers/2612.19230/figure-8-1272be652bb49b6e.png)

*论文图 8：四子图展示强制对齐随白噪声与混响加重的衰减与例外（原论文 Figure 8）。*

左上子图干净端商业对齐接口灰实线最高，10 dB 后紫实线反超并保持到 −5 dB，其中 TIMIT 在 −5 dB 仍达 55.4%，巴克耶达 46.8%，其余除融合对齐器外均跌破 31%。右上与右下混响子图紫实线几乎水平，在最强级 TIMIT 达 68.6%，巴克耶达 63.3%，对手均不足 37%。粉实线融合对齐器随噪声几乎不变，在巴克耶 −5 dB 超过紫实线，是唯一例外。紫虚线粗模式在全程约 40%，虽低 16 到 33 点但衰减最平，50 ms 容限下仍达 65.4%。

例外划定适用边界。干净 TIMIT 与巴克耶上商业接口以 82.4% 与 77.5% 领先，自发与口吃英语干净集上开放传统工具与噪声稳健对齐器领先。边界头在巴克耶把误差从 32.7 ms 降到 19.7 ms，但口吃集误差仍达 41.4 ms 到 48.1 ms，漏错词不计入误差，F 值已含识别损失。结论依赖实测房间脉冲卷积的混响，真实混响房间录音的稳健性留待未来验证。

### 适用边界、未验证条件与复现前提

假设边界首先是分块与语言。模型不支持流式推理，长录音按至多 35 s 切块，能量最低点切分可能切断跨块实体。短于 4 s 片段自动检测惩罚明显，公共语音库上 2B 模型差值 +0.13 个百分点，0.5B 模型 +0.38 个百分点，3 s 以下差距达 0.90 与 2.29 个百分点，多因误跟他语。作者要求显式传入占位符以知晓该失效模式，外部语音活动检测后建议合并短段。

未验证范围包括真实远场房间、方言与代码切换的针对微调。代码切换上 2B 模型虽为开放最优 7.05%，与最佳接口 3.95% 仍有差距，未做显式训练。长音频商业接口因成本与限流未跑全对比，开放榜单部分集含训练集内评估，Apache 2.0 许可下作者未训相关集，结果为域外评估，对手可能为域内。按宏平均与按样本合并的口径不同，跨榜单不宜直接相减。

复现前提分三件。代码方面官方服务镜像与高吞吐推理库集成已发布，第三方仓库当前可达但仅证明链接被提到，不证明作者已开源。权重方面两模型在知名模型托管站可下载，0.9 GB 与 4.3 GB 半精度量级。系统方面按附录的 128 并发与 16 vCPU 绑定可直接运行，需自备 1 张 H100 与 Earnings-22 清洗集并按说明加噪重编码以防缓存命中。温度等缺值原文未披露，不按惯例补充。

综合看，两阶段冻结训练以 15,000 小时对齐监督同时拿下转写、带戳转写与强制对齐三项开放最优，并在吞吐与幻觉上守住前沿。选型建议是字幕与引用用粗模式已够 28.6 ms 量级，会议纪要与敏感词遮蔽开精模式换 19.7 ms 量级，高并发服务开异步拷贝与释放锁内核。若需复现，先跑吞吐与幻觉两张精简表，再补噪声逐级曲线，勿跨表判最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道输入，10 ms 对数梅尔帧经 8 倍下采样为 80 ms 编码帧，边界头精修至 10 ms 网格，长录音按至多 35 s 切块，30 s 块约 100 解码步，每秒音频约 3.3 个词元
- **训练与评测数据**：第一阶段大规模监督语音与书面形式转写文本共 14 种语言，第二阶段 15,000 小时词级时间戳监督，未用 TIMIT、Buckeye、FluencyBank、DoReCo 与 IFA 评测集选参
- **算力与训练耗时**：吞吐评测用 1×NVIDIA H100 80 GB，服务端限 16 vCPU，另有 1×NVIDIA B200 上 60 s 音频 0.14 s 转写，训练硬件原文未披露
- **核心超参数与配置**：第二阶段冻结编码器与解码器，边界放置窗为正负 480 ms，每 10 ms 帧惩罚 0.05，最小词长 60 ms，边界头约 2M 参数，语言槽 10% 概率掩为特殊占位符
- **推理速度与部署开销**：vLLM 在线 2B 模型 4,310 RTFx，带时间戳 3,969 RTFx，0.5B 模型 8,120 RTFx，带时间戳 6,115 RTFx，异步拷贝约 26 ms，半精度分数 1.4 GB
- **开源产物与协议状态**：两模型权重在知名模型托管站可下载并以 Apache 2.0 许可发布，官方服务镜像与高吞吐推理库集成已发布，第三方推理仓库当前可达但仅证明链接被提到
- **附录与补充材料要点**：所给材料见附录，附录 A 给出时间戳设置与 6 级混响分级，附录 B 给出吞吐配置与长音频处理，附录 C 给出逐字与语言检测对比，附录 D 给出文本归一，附录 E 给出榜单训练集说明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.19230v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：HF Avg(9)以 4.97% 低于 ishiki-asr-1.0 的 5.02%，FFASR 以 8.13% 低于 10.34%，FLEURS 以 2.99% 低于 4.58%，有多公开基准数字支撑。

- 核心优势：单 H100 上 2B 吞吐 4310、带词时间戳 3969，nano 达 8120 与 6115，为最快竞品管线 4.3 倍与 6.6 倍，测试条件完整可核对。

- 核心优势：2B 与 nano 权重均验证 HTTP200 可达且检出.safetensors 文件共 47 文件，Apache-2.0 许可，开放权重可验证。

- 主要短板：CHiME-6 上 2B 为 13.26% 差于 oruk-fourier-2b 的 11.15% 与 ishiki 的 12.36%，VCB 实体匹配 87.79% 低于 90.01%，存在明确落后子集。

- 主要短板：训练数据规模配比、优化器、学习率、批量与硬件时长均未说明，两阶段配方细节缺失且质量提升归因无隔离对照。

- 主要短板：短语音自动检测 4s 以下显著退化需合并片段，语码切换未专门训练且 nano 约为 2B 两倍，Earnings-22 落入 ESB 非官方训练划分带来解释负担。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
