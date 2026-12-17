---
title: "Can Text-LLMs Directly Read and Write Audio? A Cross-Domain Auditory Check-up for Frontier Models"
date: 2026-12-16
draft: false
tags: [音频理解, 音频生成, 基准设计]
categories: [论文速递]
description: "AudioGram 以纯文本频谱读写检验 23 个前沿模型，发现 GPT 6.3 Astra 双向领先但语音能写难转录而音乐能转录难渲染，结构化渲染与原生音频提升感知却损伤内容保真。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.22854"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "文本大模型能否直接读写声音的跨域听觉体检"
paper_digest_original_title: "Can Text-LLMs Directly Read and Write Audio? A Cross-Domain Auditory Check-up for Frontier Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.22854v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.22854v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.22854v1.pdf"
paper_digest_version_manifest_sha256: "abc97d59d05429438bff9467a36d082d6cce5f984a5aa9a7f92330374cee49dc"
paper_digest_primary_task: "音频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AudioGram 以纯文本频谱读写检验 23 个前沿模型，发现 GPT 6.3 Astra 双向领先但语音能写难转录而音乐能转录难渲染，结构化渲染与原生音频提升感知却损伤内容保真。"
paper_digest_reader_sections: [{"heading":"纯文本读写声音为何需要跨域检验","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双向文本接口与十二任务总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"频谱读写接口与一秒信号张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"指令遵循与感知质量的拆分评估","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"跨域不对称与语义恢复瓶颈","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成器先验与输入模态的代价对照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changhao Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xueyi Pu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yifu Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruiqi Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianxiang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chun Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shengpeng Ji"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhuan Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ke Lei"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhou Zhao"}]
paper_digest_abstract_sha256: "15abca357b44ce5b2004cf65ec74a1aa49cf61131873b61695b5a75cf349585b"
paper_digest_sidecars: {"citation.bib":{"sha256":"1e3df8ee0a4a47435db7bb3ed494789a1d883cee5ffba17f2e5e0a81f01d5406","url":"/audio-research-portal/client/papers/2026-12-16/2612-22854/citation.bib"},"citation.json":{"sha256":"2a79f884d28b30d87205e29255dfbdbf3730447aaf28d7f8cff7cf190e4ec0e8","url":"/audio-research-portal/client/papers/2026-12-16/2612-22854/citation.json"},"citation.ris":{"sha256":"e5ee5b1685a1094811dfa9f3b5380c5e40fcf3d42e6961926f618ba4929562c3","url":"/audio-research-portal/client/papers/2026-12-16/2612-22854/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"73694bc9acfe12650aea8217a8c6c871e2f2df7cc3ee206221f853ae8a6fc837","url":"/audio-research-portal/client/papers/2026-12-16/2612-22854/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "75f5f4a6e5b3ceaf26f172b501c0f5e084d907402888cf4f60eb38f95aa01d4a"
paper_digest_api_reader_plan_sha256: "bd1776a4a46d71eacb1099288c60826f12160abd313a4c0cb92f573390f2a9b8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cb475496a5d9b9faebb996bb1c151a8b16f006fad8c81146f6420f51e3021b10"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "74c970bcaa993707c965f91c371c6e133df0ee387239643c2993b1a61b3e03ca"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c09573ddeb6edab5e478e3504aa5e3586a324f330b1aeb4ea2dd833f363fde2"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3d8280aa7ce96768d55a1017cf4cfc7f67e8671c214342854d8dcedfc2328954"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 文本大模型能否直接读写声音的跨域听觉体检

> 英文题目：*[Can Text-LLMs Directly Read and Write Audio? A Cross-Domain Auditory Check-up for Frontier Models](https://arxiv.org/abs/2612.22854v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Changhao Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Xueyi Pu：机构信息未能从 arXiv PDF 文本可靠映射
- Yifu Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Ruiqi Li：机构信息未能从 arXiv PDF 文本可靠映射
- Yu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Tianxiang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Chun Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Shengpeng Ji：机构信息未能从 arXiv PDF 文本可靠映射
- Zhuan Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Ke Lei：机构信息未能从 arXiv PDF 文本可靠映射
- Zhou Zhao：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 待测对象是 16 kHz 单声道语音、通用音频与音乐，读侧输入为整数分贝量化的数值频谱图，写侧输出为可执行 Python 程序并渲染为波形。现有路线或依赖原生音频通路评估理解，或依赖外部声学模型实现落地，无法隔离大语言模型仅经语言与代码实现的听觉能力。根本困难在于陈述性声学知识不等于时频结构建模与语义恢复，高分辨率细节能否被有效读取、细粒度声学控制能否被精确写入均未经验证。

**核心思路与方法架构：** 核心洞察是把听觉审计统一为纯文本接口下的频谱矩阵读写，以剥离原生音频先验并直接检验知识到声音的转换。第一步固定任务与信号规格，覆盖语音、通用音频与音乐的理解与生成任务，全程采用 16 kHz 单声道、1,024 点短时傅里叶变换、4 ms 跳长与 [−80, 0] dB 动态范围，大语言模型冻结且无额外训练。第二步构造读接口，对 1,024 采样 Hann 窗谱做均值功率池化，得到 64 个频带、每 40 ms 一块的整数分贝逗号分隔值矩阵，模型仅见矩阵与题干并输出结构化答案。第三步构造写接口，模型输出定义 draw() 的源码，直接绘制 513 × T 全分辨率幅度谱，再以 400 采样 Hann 窗与 128 次 Griffin-Lim 迭代重建波形，失败输出计零分。第四步解耦评分，指令遵循与感知质量各占 50 分，单轮独立执行，从而定位瓶颈究竟在声学建模、语义恢复还是表现控制。

**关键实验与核心代价：** 在文本到语音上，外部识别器转写 Gemini 4 Neon 合成语音的英文词错率（WER， Word Error Rate， 越低越好 ↓）为 6.0%，而同一模型直读数值频谱图时英文 WER 为 100.0，方向为合成优于转写。在音乐上，GPT 6.3 Astra 的 CSV 文本输入得分为 84.17 分，而原生音频输入仅为 8.80 分，方向相反。模态切换中，该模型自动语音识别得分从 CSV 的 34.87 分升至原生音频的 98.31 分，而音乐转录从 84.17 分降至 8.80 分，构成以语义恢复换声学精度的代价。Qwen3 扩展中，文本到音频得分从 1.7B 的 1.73 分升至 4B 的 32.72 分并在 32B 达到 37.08 分，其中 4B 到 32B 增量作者报告约 92% 来自感知质量，语音文本正确性仅从 0.20 分升至 0.48 分。听感方面未做人工听测，仅用 NISQA（越高越好 ↑）、UTMOSv2（越高越好 ↑）与 Audiobox 等神经代理指标评估。

**适用边界与深读导览：** 结论成立前提是短片段、固定短时傅里叶变换与 Griffin-Lim 参数及单轮文本接口，未覆盖长录音、实时交互与部署成本，结构化渲染器引入的先验会改变内容保真。输入未给出可点击的音频试听网址，不虚构听感对比。值得深读的线索是同一不对称在更换渲染器与输入模态后是否反转，以判断瓶颈究竟在声学建模、语义恢复还是表现控制。

## 🔗 开源与复现资源

- 论文所列链接：<https://csound.com/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://www.fluidsynth.org/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纯文本读写声音为何需要跨域检验

AudioGram 以统一纯文本接口检验前沿语言模型能否直接读写真声音，共设 12 项任务与 618 个案例，其中理解录音为 318 个，生成提示为 300 个，语音为 218 个，通用音频为 200 个，音乐为 200 个。模型仅读整数分贝数字频谱矩阵并仅写可执行 Python 频谱合成程序，推理时不附加训练与专用音频模型。评测覆盖来自 12 个家族的 23 个前沿模型，由人工核验标注与专用音频评估加清单式问答共同打分，失败输出一律记 0 分。

检验围绕三个维度展开，声学建模关注事件身份与音高时值能否被复现，语义恢复关注词句与场景答案能否从频谱中还原，表达控制关注嗓音属性与歌词旋律能否按指令调整。语音侧以转写与配对问答探查语义，通用音频侧以分类与定位探查结构，音乐侧以音符转录与乐谱渲染探查时频精度，三域各设理解与生成对照任务，读写关系可跨域比较。

主流路线的物理瓶颈在于幅度谱丢弃相位，固定 Griffin-Lim 盲重建必须从幅度猜测相位，理解侧又经 8 频点与 10 帧平均池化并取整为整数分贝，进一步压缩谐波与瞬态细节。模型把陈述性声学知识翻译为可执行时频图案时，既要定位频率带与时间块，又要对齐语言单元，稍有偏差即导致可懂度崩塌，这构成文本读写声音的核心矛盾与代价来源。

所有任务按 0 到 100 分等权计分，理解侧以人工核验为依据，生成侧以指令遵循与感知质量各 50 分拆分评估，生成质量依赖 NISQA（语音质量代理）与 UTMOSv2（自然度代理）等神经代理分数。当前协议缺少人工听测与置信区间，跨模型比较须在相同文本接口与相同重建流程下进行，否则离线重建与结构化先验差异将混淆结论，复现时须保留阈值比较符与单位。

#### 读侧编码与写侧重建分工

读侧给定录音与问题，模型仅依据数值矩阵与轴定义作答，不附带人工声学标注。变换先求短时傅里叶功率，再沿频率与时间做均值池化以压缩文本长度，最后量化取整为分贝整数并序列化为无表头矩阵。矩阵行为 64 个频带按低频到高频排列，列为相继时间块，模型需自行对应频率起点与时间起点，才能完成分类转写与定位问答。

写侧给定语句与声音描述或乐谱，模型直接生成受限数值运算程序构造幅度谱，不允许调用波形合成与外部模型。固定渲染器执行程序并经 Griffin-Lim 迭代恢复相位，再缩放到参考幅度并限幅保存为单声道波形。理解与生成共用 16 kHz 单声道与 1,024 点变换与 4 ms 跳长与负 80 到 0 分贝动态范围，理解侧用较长窗与粗粒度池化，生成侧保留完整频点以支撑重建。

#### 三域十二任务的对照逻辑

语音理解设连续转写与口语问答，生成设常规朗读与带嗓音语速响度音高混响约束的朗读，读写对照可检验声学实现与语义还原是否同步。通用音频理解设十类事件分类与含重叠重复与空事件的起止定位及场景问答，生成设指定声源与数量与顺序的声音合成，两侧均强调事件身份与时序。音乐理解设独奏与二声部音高与起止与声部转录，生成设文本作曲与按谱合奏与按词按旋律演唱，时频精度要求最为严格。

评估把指令遵循与感知质量分离，语音侧用外部识别转写核验文本准确率并用背景噪声与自然度与表现力代理评估听感，通用与音乐侧用音频文本相似度与清单式问答核验事件数量与配器与风格，演唱另核验歌词与帧级音高与嗓音属性。所有用例独立单轮评测且等权计分，任一环节失败即按 0 分计入分母，避免以有效片段均值掩盖程序不可执行问题。

### 双向文本接口与十二任务总览

共享流程将录音经短时傅里叶变换转为数值矩阵再配任务查询，模型输出结构化答案，写方向将句子与声音描述转为直接构造幅度谱的 Python 程序，固定渲染器经 Griffin-Lim 还原波形。读与写共用同一频谱表示与同一语言模型，六项理解任务为 ASR 与 SQA 与 SEC 与 SED 与 AQA 与 MT，六项生成任务为 TTS 与 ITTS 与 TTA 与 TTM 与 S2I 与 SVS，单例单轮执行。

请先看下图左侧写路径的代码与生成频谱的质量对比，以及右侧读路径的整数矩阵与计分示例，再看右侧雷达与条形呈现的十二任务总体分布，这有助于一次看清双向数据流、任务划分与模型差距所在，请结合箭头走向理解读写方向并注意低分与高分频谱的纹理差异。

![原论文 Figure 1：AudioGram at a glance. (a) Models write Python programs to synthesize sound.](/audio-research-portal/images/papers/2612.22854/figure-1-4110277374ef6751.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：左侧写声音代码与频谱质量对比，右侧读数字频谱问答示例，下方雷达与条形呈现十二任务总体分布（原论文 Figure 1）。*

子图（a）上方语音合成示例中低分频谱得分为 16.37，高分频谱得分为 75.11。子图（a）下方鸟鸣合成示例中低分为 31.84，高分为 89.58。子图（b）上方转写示例中参考答案以 0% WER（词错误率）记分，模型输出以 100% WER 记分。子图（b）下方事件检测示例中正确定位以 1 TP 记分，漏检以 1 FN 记分。子图（c）上方左右雷达各有六轴，黑色实线代表 GPT 6.3 Astra 在书写与阅读任务均贴近外圈，下方条形中该模型生成柱为 61.9，理解柱为 70.0，为展示的 12 个模型中可见最高。

任务分布上语音为 218 个，通用音频为 200 个，音乐为 200 个，合计为 618 个，理解与生成分别为 318 个与 300 个。评估维度将理解分为语义恢复与声学结构，将生成分为内容保真与表达控制，另以 NISQA 与 SingMOS-Pro（歌声质量代理）等度量音频质量，读写对照由此落在同一文本接口下展开，权重与量纲见后文表格。

### 频谱读写接口与一秒信号张量流

固定信号处理桥接波形与频谱，读写两向均使用 16 kHz 单声道与 1,024 点短时傅里叶变换，跳步为 64 样点即 4 ms，动态范围为 [-80, 0] dB。理解与生成共用频率刻度但采用不同窗长与池化策略，模型始终只见数字矩阵或只写数值数组，不直接接触波形采样点，温度等缺值原文未披露故不补充。

请先看下图上半读路径从波形经频谱到 CSV 问答再到类别输出的箭头走向，以及下半写路径从文字经程序到频谱再经 Griffin-Lim 到波形的逆向箭头，再看下方任务量与评估维度的划分，这有助于跟踪 1 秒样本的张量形状、帧率变化与汇合点位置。

![原论文 Figure 2：The design of AudioGram. (a) LLMs read spectrograms and write executable synthesis programs.](/audio-research-portal/images/papers/2612.22854/figure-2-f9ebb9f11a7e56d6.png)

*论文图 2：上半读路径从波形到类别输出，下半写路径从文字到波形重建，下方任务量与评估维度划分（原论文 Figure 2）。*

子图（a）上半示例查询为 Which sound is this，输出为 Clapping 类别，下半示例输入为 Birds chirping，程序注释标明 513 × T 频谱并经 Griffin-Lim 还原。子图（b）环形显示语音为 218 个，通用音频为 200 个，音乐为 200 个，总计为 618 个。子图（c）将 ASR 与 SQA 与 AQA 归入语义恢复，将 SEC 与 SED 与 MT 归入声学结构，将 TTS 与 TTA 与 TTM 与 S2I 归入内容保真，将 InstructTTS 与 SVS 与音频质量归入表达控制。

#### 读方向的压缩编码

以 1 秒录音为例，16,000 个样点经 1,024 样点 Hann 窗每 64 样点中心加窗并两端补零，单边功率相对满幅正弦计算，再按 8 个频率点与 10 个连续帧分块平均功率。功率经 10 log10 max（P， 10−8）换算为分贝并限幅至 [-80, 0] 后取整为整数，得到 64 行无表头矩阵，每行对应 125 Hz 频带，每列对应 40 ms 时间块，矩阵元素 \(r\) 为频带索引，\(c\) 为时间块索引，时长 \(d\) 为秒级标量，查询 \(q\) 为字符串。

#### 写方向的重建执行

同取 1 秒规范时长，程序需返回形状为 \(513\) × \(251\) 的有限浮点数组，其中 \(T\) 由 \(T\) 等于 round（250 \(d\)）加 1 确定，取值为 [-80, 0] dB，未归一化幅度按 10 的 \(D\) 除以 20 次方还原。生成提示限定 200 到 1,500 帧并预留首尾静音，初相在 [0, 2π) 上以种子 0 均匀初始化，经 128 次快 Griffin-Lim 以动量 0.99 迭代更新相位，再以幅度基准 100 与固定增益 0.25 缩放并限幅至 [-0.999, 0.999] 后存为单声道 16 位，程序仅允许数值运算与循环，禁用导入与文件与波形构造。

### 指令遵循与感知质量的拆分评估

每例独立单轮评测，12 项任务等权并以 0 到 100 分计分，失败或非法输出在两维度均记 0 分并保留在分母 \(N\) 等于 50 的平均中。理解侧以人工核验标注为依据，生成侧以指令遵循 \(Ai\) 与感知质量 \(Qi\) 各 50 分加总，单任务得分为 \(Sgen\) 等于 \(N\) 分之一求和 \(Ai\) 加 \(Qi\)，该融合先检索相似度再加权清单，避免单一相似度掩盖漏项。

下表为评分清单示例，展示 TTA 与 TTM 如何把提示拆为加权是否问题，TTA 侧玻璃弹珠音色与撞击次数与滚动后续分别赋分，TTM 侧无人声与乐器与风格分别赋分，正文据此说明全局相似度检索与局部清单融合的分工与权重去向。

| Task | Evaluation criterion | Max. points |
| --- | --- | --- |
| TTA | Sound of glass marbles | 15 |
|  | Three distinct impacts | 12 |
|  | Subsequent rolling | 8 |
| TTM | Absence of vocals | 5 |
|  | Specified instruments | 15 |
|  | Requested musical style | 10 |

TTA 示例中玻璃弹珠音色占 15 分，三次撞击占 12 分，后续滚动占 8 分，合计清单 35 分再加 CLAP（音频文本相似度） 15 分构成 50 分指令分。TTM 示例中无人声占 5 分，乐器占 15 分，风格占 10 分，合计清单 30 分再加 MuQ-MuLan（音乐文本相似度） 20 分构成 50 分。清单每项由 AnyAudio-Judge-30B 给出肯定概率 \(pij\) 并乘以分值 \(wij\) 再加权求和，相似度经独立开发集标定的上下界归一化后相加，感知质量则以 Audiobox 与 PAM（音频质量代理）等神经代理度量经限幅归一化得到，缺少人工听测对照。

理解侧中英语按 WER 与普通话按 CER（字错误率）在语料级统计，分数为 50 乘以正确率之和，正确率 \(c\) 等于 max（0， 1 减 \(e\)）。SEC 按十类平均召回即宏平均，SED 与 MT 按跨片段微平均 F1，SED 要求类别正确且起始误差 ≤ 200 ms，MT 要求音高精确且起始误差 ≤ 50 ms，另计偏移时容差取起始容差与参考时长 20% 中较大者。SQA 以 34 对计分，仅两题全对得分，独立随机猜测平均为 25%，Seed 2.1 Pro 与 Claude Haiku 5.5 同为 38/68 题对但配对分为 12/34 与 6/34，揭示按样本合并与配对严格计分的差异。

### 跨域不对称与语义恢复瓶颈

主评测在纯文本限制下比较 23 个模型，默认高推理投入与最大 65,536 词元含推理过程，音频统一为 16 kHz 单声道，理解用 1,024 样点窗与 64 频带每 40 ms 取整，生成保留完整 513 × T 频谱并经 128 次 Griffin-Lim 重建。所有任务等权计分，失败记 0 分，跨域比较须在相同接口与相同重建下进行，以保证基线条件一致，神经代理与人工核验的口径差异见后文。

#### 参考上限与总体领先

下表为原文完整 Table 2（本精简表未列出）其余模型行的参考行精简，仅保留 Griffin-Lim 重建参考音频在六项生成任务的分数，用于标定文本频谱路径的上限，表前说明已交代对象为参考音频而非模型输出，量纲为 0 到 100 分。

| Model | TTS | ITTS | Generation Tasks TTA | Generation Tasks TTM | S2I | SVS | ASR | SQA | Understanding Tasks SEC | Understanding Tasks SED | AQA | MT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GT | 79.07 | 71.75 | 74.61 | 68.00 | 68.23 | 75.70 | — | — | — | — | — | — |

参考音频在 TTS 为 79.07。参考音频在 ITTS 为 71.75。参考音频在 TTA 为 74.61。参考音频在 TTM 为 68.00。参考音频在 S2I 为 68.23。

参考音频在 SVS 为 75.70。理解侧均记为 —，即使给定理想幅度谱，盲重建仍不能达到满分。GPT 6.3 Astra 以总体 65.95 居首。GPT 6.3 Astra 生成为 61.92。GPT 6.3 Astra 理解为 69.97。

在理解上领先 GPT 6.2 Astra 10.17。在生成上领先 Gemini 4 Neon 3.15。GPT 6.3 Astra 为唯一在六项理解均进入前三的模型。

#### 生成分数与反向不对称

下表为原文完整 Table 10（本精简表未列出）其余模型与部分列的精简，聚焦三个代表模型在文本频谱下的生成分数与诊断指标，用于观察跨域不对称与内容保真代价，表前说明已交代精简仅保留三组对照以避免全表复述。

| Model Renderer | TTS | Generation scores ↑ TTA | Generation scores ↑ TTM | CER / WER↓ | TTS diagnostics BAK↑ | TTS diagnostics NISQA↑ | UTMOSv2↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Spectrogram | 64.49 | 66.07 | 61.24 | 7.2 / 4.7 | 3.95 | 2.05 | 1.34 |
| GPT 6.3 Astra |  |  |  |  |  |  |  |
| Csound / MIDI | 57.86 | 66.94 | 69.94 | 46.5 / 32.5 | 4.14 | 2.89 | 1.59 |
| Spectrogram | 66.71 | 57.24 | 58.09 | 14.4 / 6.0 | 3.98 | 1.85 | 1.09 |
| Gemini 4 Neon |  |  |  |  |  |  |  |
| Csound / MIDI | 60.15 | 62.66 | 70.60 | 40.8 / 26.4 | 4.11 | 2.89 | 1.65 |
| Spectrogram | 34.39 | 45.43 | 55.39 | 79.3 / 56.3 | 3.46 | 1.74 | 0.87 |
| Grok 4.7 |  |  |  |  |  |  |  |
| Csound / MIDI | 37.67 | 53.56 | 68.43 | 78.6 / 290.9 | 3.99 | 2.58 | 1.25 |

GPT 6.3 Astra 在 TTS 为 64.49。Gemini 4 Neon 在 TTS 为 66.71。Grok 4.7 在 TTS 为 34.39。GPT 6.3 Astra 在 TTA 为 66.07。Gemini 4 Neon 在 TTA 为 57.24。Grok 4.7 在 TTA 为 45.43。GPT 6.3 Astra 在 TTM 为 61.24。Gemini 4 Neon 在 TTM 为 58.09。Grok 4.7 在 TTM 为 55.39。

GPT 6.3 Astra 的普通话 CER 为 7.2%。GPT 6.3 Astra 的英语 WER 为 4.7%。Gemini 4 Neon 的普通话 CER 为 14.4%。Gemini 4 Neon 的英语 WER 为 6.0%。Grok 4.7 的普通话 CER 为 79.3%。

Grok 4.7 的英语 WER 为 56.3%。GPT 6.3 Astra 的 BAK 为 3.95。Gemini 4 Neon 的 BAK 为 3.98。Grok 4.7 的 BAK 为 3.46。GPT 6.3 Astra 的 NISQA 为 2.05。

Gemini 4 Neon 的 NISQA 为 1.85。Grok 4.7 的 NISQA 为 1.74。

外部识别器在有效合成语音上平均英语 WER 为 27.1%。除 GPT 6.3 Astra 外所有模型在 ASR 上 WER 高于 94%。GPT 6.3 Astra 自身转写 WER 为 51.5%。GPT 6.3 Astra 合成 WER 为 4.7%。音乐侧转录平均为 53.0%。音乐侧乐谱渲染平均为 42.4%。通用侧 TTA 与 SEC 相关为 0.79。通用侧 TTA 与 SED 相关为 0.94。歌唱中 22 个模型帧级音高准确率超过 80%。SQA 上 11 个模型低于 30%，接近 25% 随机水平。

### 合成器先验与输入模态的代价对照

分析固定任务文本与生成目标，仅替换频谱绘制为 Csound 或 MIDI 结构化渲染，或替换数字矩阵为图像频谱与原生音频，并在 Qwen3 系列内观察参数量变化，以隔离接口先验与规模因素，多因素同变时仅报联合差异，不做单因素归因，方差与缺测如实说明。

#### 原生音频与图像频谱的模态比较

下表为原文完整 Table 5（本精简表未列出）其余模型行的精简，仅保留两个代表模型在 CSV 文本与 PNG 图像与原生音频下的六项理解分数，用于比较分辨率与抽象得失，表前说明已交代 3 种输入来自相同录音而任务不变。

| Model | Input modality | ASR | Speech SQA | SEC | General audio SED | AQA | Music MT |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | CSV text | 34.87 | 73.53 | 94.00 | 67.88 | 65.39 | 84.17 |
| GPT 6.3 Astra | PNG image | 5.60 | 61.76 | 84.17 | 59.49 | 63.77 | 80.25 |
|  | Native audio | 98.31 | 100.00 | 93.00 | 67.43 | 95.45 | 8.80 |
|  | CSV text | 1.37 | 82.35 | 89.00 | 58.97 | 51.31 | 49.73 |
| Gemini 4 Neon | PNG image | 2.77 | 64.71 | 83.17 | 44.32 | 54.84 | 35.27 |
|  | Native audio | 97.99 | 97.06 | 92.50 | 31.71 | 94.21 | 18.39 |

GPT 6.3 Astra 在 ASR 上 CSV 为 34.87。GPT 6.3 Astra 在 ASR 上 PNG 为 5.60。GPT 6.3 Astra 在 ASR 上原生音频为 98.31。Gemini 4 Neon 在 ASR 上 CSV 为 1.37。Gemini 4 Neon 在 ASR 上 PNG 为 2.77。

Gemini 4 Neon 在 ASR 上原生音频为 97.99。GPT 6.3 Astra 在 MT 上 CSV 为 84.17%。GPT 6.3 Astra 在 MT 上 PNG 为 80.25。GPT 6.3 Astra 在 MT 上原生音频为 8.80%。Gemini 4 Neon 在 MT 上 CSV 为 49.73。

Gemini 4 Neon 在 MT 上 PNG 为 35.27。Gemini 4 Neon 在 MT 上原生音频为 18.39%。

GPT 6.3 Astra 在 SQA 上 CSV 为 73.53。GPT 6.3 Astra 在 SQA 上 PNG 为 61.76。GPT 6.3 Astra 在 SQA 上原生音频为 100.00。Gemini 4 Neon 在 SQA 上 CSV 为 82.35。Gemini 4 Neon 在 SQA 上 PNG 为 64.71。Gemini 4 Neon 在 SQA 上原生音频为 97.06。GPT 6.3 Astra 在 SEC 上 CSV 为 94.00。GPT 6.3 Astra 在 SEC 上 PNG 为 84.17。GPT 6.3 Astra 在 SEC 上原生音频为 93.00。

Gemini 4 Neon 在 SEC 上 CSV 为 89.00。Gemini 4 Neon 在 SEC 上 PNG 为 83.17。Gemini 4 Neon 在 SEC 上原生音频为 92.50。GPT 6.3 Astra 在 SED 上 CSV 为 67.88。GPT 6.3 Astra 在 SED 上 PNG 为 59.49。GPT 6.3 Astra 在 SED 上原生音频为 67.43。CSV 在 4 模型 24 组比较中胜出 20 组。音乐转录平均领先为 19.17。PNG 约 80 倍时频点仍整体落后。原生音频助语义但损精细声学。

#### 规模扩展的有效性与内容保真

请先看左子图有效输出率中 4 条曲线随 0.6B 至 32B 的爬升拐点，再看右子图任务分数中橙色 TTA 实线的陡增与其余曲线的迟滞，这对应有效性先行而内容保真滞后的判断，请注意虚线与实线代表的任务差异并对照文本保真与感知质量的拆分比例。

![原论文 Figure 3：Qwen3 scaling across four tasks.](/audio-research-portal/images/papers/2612.22854/figure-3-e236c2b6f4810c68.png)

*论文图 3：左子图有效输出率随参数量爬升，右子图任务分数中声音生成陡增而语义任务迟滞（原论文 Figure 3）。*

子图（a）中蓝色 TTS 实线在 1.7B 约 10%。蓝色 TTS 实线在 4B 为 74%。橙色 TTA 实线在 1.7B 约 10%。橙色 TTA 实线在 4B 为 88%。紫色 SQA 虚线在 1.7B 格式正确率为 47.1%。

紫色 SQA 虚线在 4B 为 94.1%。4B 配对全对仅 4/34。绿色 SEC 虚线在 4B 仅 22%。绿色 SEC 虚线在 32B 为 78%。子图（b）中橙色 TTA 实线在 1.7B 为 1.73。

橙色 TTA 实线在 4B 为 32.72。橙色 TTA 实线在 32B 为 37.08。4B 至 32B 增益中感知质量约占 92% 与 89%。TTS 文本正确从 0.20 升至 0.48/50。配对 SQA 在 4B 为 11.76%。

配对 SQA 在 32B 为 11.76%，低于 25% 随机水平。

### 假设边界与复现前提

AudioGram 聚焦短音频片段，全库共 618 例，其中理解侧 318 段录音与生成侧 300 条提示多为秒级片段，3 名本科评审仅核验录音清晰度与转写文本与参考答案与事件或音符边界的一致性，未覆盖长录音与多人交叠中谁在何时说话的分离标注，长时依赖与流式实时交互部署条件未经验证，结论向更长时程外推须谨慎。

文本声学接口仍属初步探索，读侧为经池化与取整量化的数值频谱矩阵，写侧为直接构造幅度频谱的可执行程序，两者在表示精度与任务形式上不对等，直接比较读写分数会混淆接口难度，结构化渲染虽植入合成先验但限制细粒度声学控制，事件与音符匹配容差与归一化上下界均按原文设定，缺值不按惯例补充。读侧把 16 kHz 单声道波形分块平均为 64 个频带与 40 毫秒步长，写侧保留 513 行全频谱并经 128 次盲相位重建转波形，损失来源不同，不宜视为对称测量。

生成评估依赖专用神经代理与清单模型，指令遵循与感知质量各计 50 分，未设人工听测，缺少听众数与置信区间，既往一致性结论不能直接迁移至大模型程序合成音频，方差与失效案例仅以渲染有效率与 0 分计入体现，至少存在多项未胜出项与负结果，如多数模型语音转写低于 5 分与部分渲染内容保真下降。

复现须区分三事，代码是否开源与权重是否提供下载与系统是否可直接运行不可混同。所给材料首页标示代码与项目页面与数据集，但未给出可验证作者仓库链接，仅有两个第三方工具站当前可达，不证明作者代码权重已公开。按来源证据仅能确认两个第三方工具链接当前可达，不能据此认定作者资源已公开或可运行。附录可见接口规格与任务定义与质量控制与归一化聚合及渲染器全量与模态对照与规模扩展，未见长音频与人工听测附录。

#### 接口差异与比较边界

读侧要求解释量化频谱，写侧要求生成可执行程序，前者输入为 64 行整数矩阵与持续时间与查询，后者输出为 513 行幅度分贝数组与帧数约束。两种任务在表示精度与动作空间上并不对称，理解侧经池化丢失谐波与瞬态细节，生成侧经盲重建引入相位猜测误差，因此读写分数高低不能直接等同于同一听觉能力强弱，跨域不对称更需分开解读。

结构化渲染把细粒度时频构造委托给 Csound 与 MIDI 合成器，感知质量随之提升，但可控自由度同步收缩。语音侧自然度与背景噪声分数上升的同时，普通话字错率与英语词错率往往上升，音乐侧已有谱面时增益大于开放作曲，说明合成先验简化了建模却限制了语言内容所需的精细声学控制，选用渲染器时须权衡保真与听感。

#### 评估代理与未来验证

当前生成分数把指令遵循与感知质量各计 50 分，语音自然度与通用音频制作质量与演唱质量均由神经代理给出，文本声音事件清单由问答模型按加权是否问题打分。既有研究虽报告自动分数与人工判断总体一致，但程序合成音频分布特殊，代理在失真语音与合成歌声上的稳定性仍待检验，未来应补充人工听测与多人评分方差。

规模扩展显示小参数模型可先学会可执行格式与渲染成功率，再提升感知质量，而语义保真提升缓慢。由 1.7B 到 4B 可用率明显爬升，但配对问答双对全对率仍接近随机水平，说明编程与指令遵循门槛低于声学语义对齐门槛。后续工作若要走向长录音与多人场景，还需在相同文本接口下固定阈值与容差并公开失败案例，才能判断增益来自知识还是接口。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道，1,024 点短时傅里叶变换，64 样点跳步即 4 ms，动态范围 [-80, 0] dB，理解侧 1,024 样点 Hann 窗每 64 样点，64 频带每 40 ms 取整，生成侧 400 样点 Hann 窗保留 513 × T 全谱，T 等于 round（250d）加 1，200 到 1,500 帧，128 次 Griffin-Lim 重建，动量 0.99，增益 0.25，RTF 与前瞻延迟原文未披露
- **训练与评测数据**：618 个案例含 318 个理解录音与 300 个生成提示，语音 218 个，通用音频 200 个，音乐 200 个，来源含 LibriSpeech 与 AISHELL-1 与 SLURP 与 FSD50K 与 DESED 与 Clotho-AQA 与 URMP 与 LibriTTS-R 等，3 名本科评审核验清晰度与标注，每任务各 50 例
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量与训练耗时，无模型训练阶段，纯冻结推理，默认高推理投入与最大 65,536 词元含推理过程，Qwen3 思考用 16K 生成与 8K 理解预算，推理硬件原文未披露
- **核心超参数与配置**：无优化器与学习率等训练超参，推理配置为单轮文本接口，频谱窗长与跳步与动态范围如信号规格，Griffin-Lim 128 次动量 0.99，种子 0，SED 起始误差 ≤ 200 ms，MT 起始误差 ≤ 50 ms，偏移容差取较大者与参考时长 20%，ITTS 按阈值记 20 与 10 与 0 分，CLAP 上下界 0.0856 与 0.5930
- **推理速度与部署开销**：单例单轮执行，12 项任务等权 0 到 100 分，失败记零分，延迟与吞吐与显存与 RTF 原文未披露，结构化渲染与原生音频的感知增益与内容代价见正文对照
- **开源产物与协议状态**：首页标示代码与项目页面与数据集但所给材料未给出可验证作者仓库链接，仅有两个第三方工具站当前可达，不证明作者代码权重已公开，复现须区分代码开源与权重下载与系统可运行三事
- **附录与补充材料要点**：所给材料可见附录 A 接口规格与任务定义与质量控制，附录 B 理解计分与生成拆分与清单构建与归一化聚合，附录 C 按构件分数与渲染器全量与模态对照与规模扩展，未见长音频与人工听测附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.22854v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：统一文本声学接口覆盖语音通用音频音乐 12 任务 618 例，固定 16 kHz 单声道 1024 点 STFT 与 128 次 Griffin-Lim 重建实现冻结模型无训练审计。

- 核心优势：GPT 6.3 Astra 总分 65.95 居首且 6 项理解任务均进前三，CSV 音乐转录 84.17 分显著高于原生音频 8.80 分，语音合成英文 WER 4.7% 而转写仍困难，不对称可核对。

- 核心优势：与 8 类代表基准对比显示 AudioGram 是唯一同时覆盖三域读写双向、频谱文本接口与解耦评分的 12 任务设计，填补了既有单域单向空白。

- 主要短板：未做人工听测仅用 NISQA 与 UTMOSv2 及 Audiobox 等神经代理指标评估感知质量，作者承认对程序合成音频可靠性可能变化。

- 主要短板：首页虽标注 Code 与 Dataset 及 Project Page 但摘录未给出可点击下载链接，第三方 Csound 与 FluidSynth 可达不能证明作者资源已开放。

- 主要短板：仅聚焦短音频片段且读写表征形式不同直接比较可能混杂，未覆盖长录音实时交互与部署成本，限制结论外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
