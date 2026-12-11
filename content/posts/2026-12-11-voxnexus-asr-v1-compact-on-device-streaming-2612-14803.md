---
title: "VoxNexus-ASR-v1: Compact On-Device Streaming Speech Recognition"
date: 2026-12-11
draft: false
tags: [语音识别, 数据集构建, 基准测试, 流式处理]
categories: [论文速递]
description: "针对云端成本与干净朗读评测偏斜问题，论文以不变的 Zipformer 结合多场景数据与统一流离线训练推出 28M 中文与 24M 英文模型，在 Open VN 上以 0.96 s 流式达到 12.76% 中文 CER 与 13.09% 英文 WER 并在六款手机上实现超实时推理，代价是离线转流式约 1 个百分点以上的损失与小分块精度下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14803"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不足 30M 参数的端侧流式识别如何逼近服务端精度"
paper_digest_original_title: "VoxNexus-ASR-v1: Compact On-Device Streaming Speech Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14803v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14803v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14803v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对云端成本与干净朗读评测偏斜问题，论文以不变的 Zipformer 结合多场景数据与统一流离线训练推出 28M 中文与 24M 英文模型，在 Open VN 上以 0.96 s 流式达到 12.76% 中文 CER 与 13.09% 英文 WER 并在六款手机上实现超实时推理，代价是离线转流式约 1 个百分点以上的损失与小分块精度下降。"
paper_digest_reader_sections: [{"heading":"端侧部署的成本鸿沟与干净朗读评测的覆盖不足","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"沿用 Zipformer 的双模式统一模型与发布体积","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"训练目标、参数冻结边界与推理执行路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"七集公开榜单的第三方验证与帕累托位置","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"统一基准上的流式总体精度与跨域分布","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分块长度、左上下文与量化压缩的精度代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"六款手机上的超实时吞吐与首词延迟","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现核对与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["VoxNexusAI"],"name":"Mingjie Chen"},{"affiliations":["VoxNexusAI"],"name":"Hengyao Bao"},{"affiliations":["VoxNexusAI"],"name":"Xiao Li"},{"affiliations":["VoxNexusAI"],"name":"Yuanzhong Zheng"},{"affiliations":["VoxNexusAI"],"name":"Youhai Jiang"},{"affiliations":["VoxNexusAI"],"name":"Xuemin Zhao"}]
paper_digest_abstract_sha256: "3ea5ede52a8079d27b71621357e4782da399a5986ba301ccf8b8432767528d58"
paper_digest_sidecars: {"citation.bib":{"sha256":"0d4ead6bf1d90bd6e09cd7609a972abd3e9d4198dbbc793a247d679eefff5f5d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14803/citation.bib"},"citation.json":{"sha256":"0ef6b66edbe21d59b4d73423f392bc4fccee35828292ea3d31711dd01439a851","url":"/audio-research-portal/client/papers/2026-12-11/2612-14803/citation.json"},"citation.ris":{"sha256":"26fbf7e444cb6604951ba0f810ec01cf33370f45e16eeb8adb62aff90debb999","url":"/audio-research-portal/client/papers/2026-12-11/2612-14803/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d13db9ed0e0c0db853c15c2feb45ce0daa16b992ccfe19c7e6b033939ae0d78a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14803/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "29a9a78a1722cfb257dd564d89ae978b032e24a14d28e30e6afb0eb88df560e3"
paper_digest_api_reader_plan_sha256: "86744c100135ceb97db762ee172c3d989502637c62c97fde93f7ee26dc446e8c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b43a4fc7686b96ef8690ef23a9fc6ea4dbdf0a017140aae67063f73d1f1660db"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8ec043ec6bfc9dde2f158e67b1cc4cd5c83ae75bbd7176a943885e4057439fbb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bc7cf7c74c76f2b5a7d2a820189f6d39b932ddc07e0318ebb65da8a38e6c4fe0"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1cbfbbf8ce257be18ae857215cb327f818a2dfcada8b3f104bd0d6e10ca8144b"
paper_digest_api_reader_resource_count: 8
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 不足 30M 参数的端侧流式识别如何逼近服务端精度

> 英文题目：*[VoxNexus-ASR-v1: Compact On-Device Streaming Speech Recognition](https://arxiv.org/abs/2612.14803v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 6.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 7.6/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 8.4/10


## 👥 作者与机构

- Mingjie Chen：VoxNexusAI
- Hengyao Bao：VoxNexusAI
- Xiao Li：VoxNexusAI
- Yuanzhong Zheng：VoxNexusAI
- Youhai Jiang：VoxNexusAI
- Xuemin Zhao：VoxNexusAI

## 📌 核心摘要

**问题与瓶颈：** 面向手机的识别需将连续语音直接转为中文字符或英文单词序列，并在 2 GB、32 位入门机上与前台应用共享 CPU 与内存，保持因果流式输出与亚秒级首词响应。现有部署与评测存在双重错位：云端接口依赖网络并产生按小时计费，0.6B 至 30B 服务器与语音大模型超出端侧预算，滑动窗口重解码成倍增加计算并将稳定词推迟至数秒；主流基准与 14M 至 74M 紧凑模型偏向干净朗读，在噪声、远场、多人自发会话、重口音、语码切换及儿童与年长语音上退化严重，中文流式 35M 基线字错率（CER，越低越好）达 16.39%，27M 基线达 32.85%。

**核心思路与方法架构：** 本文保留 Zipformer 结构不变，将增量放在多场景数据组织、统一流式与离线训练、权重平均与量产部署，而非新架构。信号经卷积前端进入六组不同帧率的 Zipformer 编码器栈，低帧率栈处理长时上下文，高帧率栈保留细节，无状态预测器与 RNN-T 连接器逐块输出字符或词，流式模式跨 0.96 s 分块保留注意力缓存与卷积状态并给出部分结果，离线模式消费整句。中文词汇量为 3 000、英文为 756，参数分别为 28M 与 24M，FP32 ONNX 为 99.6 MiB 与 90.8 MiB，动态 INT8 为 28.3 MiB 与 26.0 MiB。两模型均从特定语言预训练检查点初始化，在大规模多场景语音上微调并做权重平均，同一套权重仅在导出时区分流式与离线，解码采用波束宽为 4 的改进波束搜索，中文另加 0.6 的空白惩罚与 1.5 s 尾部补零。

**关键实验与核心代价：** 在 Open VN 的 20 个中文组件与 27 个英文组件宏平均下，0.96 s 同分块中文流式 CER 为 12.76%，低于约 154M X-ASR 的 14.44%，英文词错率（WER，越低越好）为 13.09%，低于同一对手的 13.96%。在七集 Open ASR 公开集上，英文模型离线为 8.03%，低于 809M Whisper large-v3-turbo 的 8.39% 并接近 980M Canary-1B-v2 的 7.91%，0.96 s 流式为 9.00%，低于 97.0M asr4all-l 的 9.10%。在远场 MMCSG-far 上，离线为 19.77%，低于 2.04B Qwen3-ASR-1.7B 的 21.71%，流式 22.02% 领先所列流式基线。同一套权重从离线切至 0.96 s 流式增加 1.41 个百分点中文与 1.28 个百分点英文，动态 INT8 相对 FP32 仅上升 0.12 与 0.17 个百分点，专有引擎在六款手机达 7.5 至 185 倍实时，0.32 s 英文构建首词在 0.81 s 至 0.84 s 稳定输出。

**适用边界与深读导览：** 结论成立前提是中文普通话含语码切换与英文多场景的上述组件划分、统一宏平均与长句 30 s 分段评分协议，干净朗读与中文领域特定语音上 X-ASR 仍更强，大参数离线上限仍由十亿级模型保持。未覆盖除六款实测机外的功耗与电池约束，专有引擎与 72M 中文及 65.3M 英文参考模型未开放。值得深究的是多场景数据覆盖与动态分块掩码如何将增益集中于会话与远场而非朗读，以及分块缩短带来的首词延迟收益与误差上升之间的权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/VoxNexusAI/voxnexus-asr-bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/VoxNexusAI/VoxNexus-ASR-Demo> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/VoxNexusAI/VoxNexus-sherpa-mnn> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/collections/voxnexusai/voxnexus-asr> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/voxnexusai/VoxNexus-ASR-zh-28M-v1> — 链接可访问（HTTP 200）；含权重文件（.onnx），受控访问（gated）

- 模型相关资源：<https://huggingface.co/voxnexusai/VoxNexus-ASR-en-24M-v1> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/voxnexusai/voxnexus-asr-demo> — 链接可访问（HTTP 200）

- 论文所列链接：<https://voxnexus.ai/community-license/register> → <https://www.voxnexus.ai/community-license/register> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 端侧部署的成本鸿沟与干净朗读评测的覆盖不足

把识别放在手机本地可以直接保护隐私，在无网络时仍可使用，还能免去云端按小时计费的持续开销。语音助手、语音输入、实时字幕与会议记录都需要在嘈杂房间、远场对话、多口音与中英混读条件下连续运行，要求因果式输出与亚秒级首词响应。入门机仅有 2 GB 内存与 32 位处理器，还要与前台应用共享算力与电量，旗舰机与云端的算力假设在此并不成立，这决定了服务端大模型无法直接下放。

论文把输入定义为 16 kHz 单声道音频，输出为中文字符序列或英文单词序列。中文以 CER（字错率）衡量，英文以 WER（词错率）衡量，Open VN 以宏平均计分以避免长语料主导结论。同为 35M 参数以下的流式对照落差明显，小米小型模型中文为 16.39%，14M 参数模型中文为 28.22%，月光微型模型中文为 32.85%，而离线 Paraformer 可达 13.64%，说明小模型在真实场景下的精度鸿沟尚未闭合。

为覆盖真实部署的多样性，Open VN 把中英文多场景语料统一到同一协议下，既保留朗读也纳入噪声远场会议、重口音、领域内容、中英混读与儿童老年人语音。总量约 1,246 h，避免单一干净朗读集代表端侧表现。下表概括其 47 个组件与 116 个评测单元的规模与分组构成，为后文精度对比提供公平性前提。

|  | Chinese Mandarin | English |
| --- | --- | --- |
| Evaluation units | 56 | 60 |
| Components | 20 | 27 |
| Duration | ≈380.0 h | ≈865.6 h |
| Scored utterances | 286,255 | 249,086 |
| Scenario groups | read, conversation, accent, domain-specific, code-switching, child & senior | read, conversation, accent, domain-specific, Open ASR |

该构成显示中文 20 个组件约 380.0 h 与 286,255 条已评分话语，英文 27 个组件约 865.6 h 与 249,086 条已评分话语，英文体量约为七集公开榜单的 5.6 倍，中文约为 SpeechIO 的 5.9 倍。每个组件先在其评测单元上取算术平均，再跨组件取无加权宏平均并保留 2 位小数，空归一化引用与短于 50 ms 的音频不计分，长音频按 30 s 窗口在最低能量帧处切分后拼接评分。

### 沿用 Zipformer 的双模式统一模型与发布体积

与最近的同系列对照相比，论文没有提出新编码器，而是沿用 Zipformer 结构，仅改变模型尺寸。实质增量在于数据层面与训练组织，统一流式与离线解码，辅以权重平均与生产级导出。卷积前端加六组不同帧率的编码栈、无状态预测器与 RNN-T 联合网络构成主体，流式靠跨分块缓存实现增量输出，离线则消费整句，两种模式共享同一套权重，仅在导出时区分。

以 1 秒音频为例（教学示例），16 kHz 单声道样本共 16,000 个采样点，经前端进入多速率编码栈，不同栈以不同帧率处理长短上下文，预测器与联合网络逐帧输出对数几率并经束搜索解码。原文未披露卷积步长、特征维度与各栈下采样倍数，因此无法给出逐层张量形状。流式按 0.96 s 分块推进并保留 3.84 s 左上下文缓存，离线则一次性输入整句，中文束搜索附加 0.6 的空白惩罚，英文为 0，最大活跃路径为 4，流式尾部补 1.5 s 静音以冲刷尾音。

为把精度数字与部署代价对应起来，需要先看清两个模型的发布形态与运行配置。下表汇总语言覆盖、架构类型、参数量、词表规模、流式分块与左上下文、灵敏度扫描范围、离线导出方式以及两种移动端格式的体积，是后文讨论双模式代价与手机实测的前提。

| Property | VoxNexus-ASR-zh-28M-v1 | VoxNexus-ASR-en-24M-v1 |
| --- | --- | --- |
| Language | Chinese Mandarin (incl. code-switching) | English |
| Architecture | Streaming Zipformer + stateless predictor + RNN-T | Streaming Zipformer + stateless predictor + RNN-T |
| Parameters | 28M | 24M |
| Vocabulary size | 3,000 | 756 |
| Released streaming setup | 0.96 s chunk / 3.84 s left context | 0.96 s chunk / 3.84 s left context |
| Sensitivity sweep | 0.32–1.28 s chunks (Table 10) | 0.32–1.28 s chunks (Table 10) |
| Offline mode | Same weights, full-context export | Same weights, full-context export |
| Released ONNX (streaming FP32 / INT8) | 99.6 MiB / 28.3 MiB | 90.8 MiB / 26.0 MiB |
| Released MNN (8-bit streaming / offline) | 32.5 MiB / 35.1 MiB | 26.9 MiB / 29.6 MiB |
| Hugging Face repository | VoxNexus-ASR-zh-28M-v1 | VoxNexus-ASR-en-24M-v1 |

中文模型词表为 3,000，英文为 756，发布流式默认均为 0.96 s 分块与 3.84 s 左上下文，灵敏度覆盖 0.32 s 至 1.28 s。同一套权重可导出全上下文离线版本，ONNX 流式浮点与动态整数量化体积从 99.6 MiB 压缩至 28.3 MiB 中文与从 90.8 MiB 压缩至 26.0 MiB 英文，8 位 MNN 流式与离线版本分别为 32.5 MiB 与 35.1 MiB 中文、26.9 MiB 与 29.6 MiB 英文。

### 训练目标、参数冻结边界与推理执行路径

流式与离线共用同一套权重的关键在于编码器、预测器与联合网络的分工保持不变，仅改变时间视野。卷积前端先提取局部声学特征，六个不同帧率的编码器堆叠分别处理长短上下文，低帧率堆叠承担长时依赖，高帧率堆叠保留细节，无状态预测器只依据已输出的历史词元给出语言侧偏置，联合网络再将声学与语言信息融合后输出词表分布。中文词表为 3,000 ，英文词表为 756 ，这种差异对应汉字与英文子词的不同建模粒度，参数量分别稳定在 28M 与 24M ，避免为离线单独保存第二套权重。

#### 统一双模式的训练组织

训练保留原始结构而把重点放在数据组织与掩码策略上。剪枝后的换能器损失承担主要对齐任务，辅助的连接时序分类目标提供帧级约束，两者共同让编码器在部分可视与全量可视下都保持单调对齐。动态分块与上下文掩码在训练中随机遮挡未来帧与远端历史，使模型在一次优化中同时见到流式所需的截断上下文与离线所需的完整上下文，同一套参数因此学会在缓存受限与全量输入下分别解码。每个模型先从对应语种的预训练检查点出发，再在大规模多场景语音上微调，最后对多个阶段的权重做平均以平滑单次更新的波动，原文未披露优化器与学习率等超参，故只能确认训练组织为主要变量。

流式推理按固定分块向前推进并在块间保留注意力缓存与卷积状态，每到达 0.96 s 分块即输出部分结果，左向上下文固定为 3.84 s ，既限制计算量又保留足够的发音与词语连贯信息。离线推理则一次性读入整句并做全上下文导出，不需要缓存截断，两者差异仅在导出方式而不在权重本身。中文以 60 ms 音频步进馈入分块，流式尾部补 1.5 s 静音以冲刷尾词，解码均采用修正束搜索，束宽为 4 ，最大活跃路径为 4 ，中文空白惩罚为 0.6 而英文为 0 ，该设置与两个语种在字与词边界上的插入删除倾向有关。

同一套参数能够兼顾两种时间视野，原因在于训练中反复暴露截断与完整两种可视条件，编码器因此学会在缺少未来信息时依赖缓存与左向历史，而在全量输入时充分利用整句关联。权重平均进一步抑制单次更新带来的抖动，使流式所需的单调输出与离线所需的全局一致性落在同一组参数附近，导出时只需切换缓存保留与整句读入方式，不必维护两套模型文件。

#### 推理与发布的执行分工

发布物同时覆盖精度验证与端侧部署两条路径。浮点与动态整数量化导出共存，中文从 99.6 MiB 压缩至 28.3 MiB ，英文从 90.8 MiB 压缩至 26.0 MiB ，体积约为原来的三分之一，8 位 MNN 进一步适配手机推理，中文为 32.5 MiB 与 35.1 MiB ，英文为 26.9 MiB 与 29.6 MiB ，并提供校验码以确认文件完整。权重与模型卡托管于公开模型集合，中英文各有独立仓库，另有跨平台演示应用、在线对比演示与评测仓库，手机实测同时覆盖开源运行环境与私有引擎。私有推理引擎采用内存映射权重以缩短初始化，更大参数的 72M 中文与 65.3M 英文参考模型不在此次开放范围内，因此开源可复现的实时性应以开源运行环境为准。

开源运行环境负责可复现的精度与时延验证，私有引擎则通过内存映射与执行优化压低初始化与分块计算开销，两者在解码逻辑上保持一致，差异集中在图优化与权重装载路径。公开发布物同时给出浮点与整数量化版本，便于在桌面复现榜单口径后再下沉到手机验证，较大参数的参考模型仅用于说明同一训练组织随容量放大的走向，不进入开源复现链条。

### 七集公开榜单的第三方验证与帕累托位置

精度比较统一在宏平均口径下，中文以字错率衡量，英文以词错率衡量，数值越低越好。主精度数字基于浮点 ONNX 与束宽为 4 的修正束搜索，流式使用缓存的 0.96 s 分块并带 1.5 s 尾部，参数量按去重后总数统计。七集榜单共 69,884 条已评分话语约 154.57 h，下表列出七集逐集数字与宏平均，以展示离线与 0.96 s 流式在同一套权重下的落差。

| Test set | Offline | Streaming (0.96 s) | Hours |
| --- | --- | --- | --- |
| AMI-Cleaned [49, 26] | 10.96 | 11.53 | 7.98 |
| Earnings22-Cleaned-AA-chunked [58, 59] | 9.76 | 12.59 | 1.92 |
| GigaSpeech-Cleaned [60, 26] | 8.46 | 8.76 | 35.14 |
| SPGISpeech [61] | 3.57 | 4.00 | 100.00 |
| URGENT 2024 [64] | 15.54 | 16.75 | 1.92 |
| Voice Arena Monsoon en-IN [62] | 4.52 | 5.50 | 5.62 |
| VoxPopuli-Cleaned-AA [63, 59] | 3.37 | 3.86 | 1.98 |
| Average (unweighted) | 8.03 | 9.00 | 154.57 |

英文模型离线平均为 8.03%，流式为 9.00%，两者相差 0.97 个百分点。SPGISpeech 离线为 3.57% 与流式为 4.00%，GigaSpeech 为 8.46% 与 8.76%，AMI 为 10.96% 与 11.53%，噪声集 URGENT 为 15.54% 与 16.75%，说明干净朗读与噪声集之间差距可达十余个百分点。离线 8.03% 低于 809M 参数的 Whisper 大型涡轮版 8.39%，与 980M 参数的 Canary 第二版 7.91% 相差 0.12 个百分点，流式 9.00% 仍低于 97.0M 参数的 asr4all-l 的 9.10%。

三幅帕累托散点把精度与参数量放在对数横轴上，左下为更优，填充标记为流式而空心为离线，紫色为本文模型。纵轴为宏平均错误率，横轴为参数量，截断使大参数多位于视野之外。下图有助于一次看清小模型如何在三个榜单上同时贴近左下前沿，分块与整句解码的差异也需结合图例理解。

[![原论文 Figure 1：VoxNexus-ASR-zh-28M-v1 (28M) and VoxNexus-ASR-en-24M-v1 (24M) push the lower-left accuracy–size…](https://arxiv.org/html/2612.14803v1/fig_teaser.svg)](https://arxiv.org/html/2612.14803v1/fig_teaser.svg)

*论文图 1：三榜单精度随参数量变化的帕累托散点，紫色为本文模型，填充与空心区分流式与离线（原论文 Figure 1）。*

顶部英文七集榜单中，24M 离线点位于 8.03% 附近，低于右侧 809M 参数点而接近 980M 参数点。中部中文宏平均中，28M 流式点为 12.76% 且离线点为 11.35%，均处于 30M 量级最左下，左侧同量级对照明显偏上。底部英文宏平均中，24M 流式为 13.09% 且离线为 11.81%，同样贴近左下，仅 2.04B 参数的 Confucius4-R2T2 在流式上更低，比较时须注意分块与离线整句不可直接等同。

### 统一基准上的流式总体精度与跨域分布

Open VN 把七集榜单作为子集纳入，并扩展至远场会议、口音、领域与混读等场景，流式分块各异直接影响公平性。下表列出各参数档与各分块下的流式宏平均，中文 20 个组件与英文 27 个组件均按宏平均计分，数值越低越好，为后文跨域分析提供总体前提。

| Language | Tier | Model | Params | Chunk | CER / WER ↓ |
| --- | --- | --- | --- | --- | --- |
| Chinese Mandarin CER | >300M | Confucius4-R2T2 | 2.04B | 0.16 s | 10.85 |
| Chinese Mandarin CER | >300M | X2Streaming-ASR-4B-1009 | 4.43B | 0.08 s | 14.27 |
| Chinese Mandarin CER | 35–300M | X-ASR-zh-en | ≈154M∗ | 1.92 s | 13.00 |
| Chinese Mandarin CER | 35–300M | X-ASR-zh-en | ≈154M∗ | 0.96 s | 14.44 |
| Chinese Mandarin CER | ≤35M | Xiaomi Zipformer Small | 35M∗ | 1.28 s | 16.39 |
| Chinese Mandarin CER | ≤35M | Zipformer Small CTC (zh) | ≈23M∗ | 0.64 s | 24.38 |
| Chinese Mandarin CER | ≤35M | Zipformer-14M (zh) | 14M | 0.32 s | 28.22 |
| Chinese Mandarin CER | ≤35M | Moonshine streaming-tiny-zh | 27M | 0.50 s | 32.85 |
| Chinese Mandarin CER | ≤35M | Vosk small cn 0.22 | 66 MB§ | 0.20 s | 44.30 |
| Chinese Mandarin CER | Ours | VoxNexus-ASR-zh-28M-v1 | 28M | 0.96 s | 12.76 |
| English WER | >300M | Confucius4-R2T2 | 2.04B | 0.16 s | 11.32 |
| English WER | >300M | X2Streaming-ASR-4B-1009 | 4.43B | 0.08 s | 14.77 |
| English WER | 35–300M | X-ASR-zh-en | ≈154M∗ | 1.92 s | 12.89 |
| English WER | 35–300M | X-ASR-zh-en | ≈154M∗ | 0.96 s | 13.96 |
| English WER | 35–300M | asr4all-l | 97.0M | 0.64 s | 17.15 |
| English WER | 35–300M | Moonshine streaming-medium | 266M | 0.50 s | 18.98 |
| English WER | 35–300M | asr4all-m | 55.8M | 0.64 s | 19.26 |
| English WER | 35–300M | Moonshine streaming-small | 140M | 0.50 s | 20.85 |
| English WER | 35–300M | Moonshine streaming-tiny | 44M | 0.50 s | 29.12 |
| English WER | ≤35M | Xiaomi Zipformer Small | 35M∗ | 1.28 s | 22.59 |
| English WER | ≤35M | asr4all-s | 28.2M | 0.64 s | 22.76 |
| English WER | ≤35M | Vosk small en-us 0.15 | 68 MB§ | 0.20 s | 38.43 |
| English WER | ≤35M | Zipformer-20M (LibriSpeech) | 20M | 0.32 s | 47.11 |
| English WER | Ours | VoxNexus-ASR-en-24M-v1 | 24M | 0.96 s | 13.09 |

中文 28M 模型以 12.76% 低于同分块约 154M 参数对照的 14.44%，相差 1.68 个百分点，英文 24M 模型以 13.09% 低于同分块对照的 13.96%，相差 0.87 个百分点。35M 参数以下对照中中文小米为 16.39%，英文小米为 22.59%，差距分别为 3.63 与 9.50 个百分点。若对照放宽至 1.92 s 分块，中文差距收窄至 0.24 个百分点，英文对照反超 0.20 个百分点，说明分块长度是必须对齐的公平性前提。

离线模式下中文 28M 为 11.35%，接近 220M 参数的 Paraformer 大型版 11.16%，并低于 234M 参数的 SenseVoiceSmall 的 11.54% 与 176M 参数的 auden 对照的 11.82%。英文 24M 为 11.81%，低于 182M 参数的 Canary 闪光版 12.72%、289M 参数的 Zipformer 对照 12.55% 与 980M 参数的 Canary 第二版 12.55%，而 148M 参数的 Kroko 为 10.52% 更低。增益集中在会话与远场，英文会话 24M 离线为 16.21%，远场伙伴为 19.77%，分别优于对应远场上 2.04B 参数 Qwen3-ASR-1.7B 的 21.71% 与 2.07B 参数 Cohere 转写的 23.42%。

七集子集上的排序并不迁移，四个 0.18B 至 1B 参数模型在该子集上优于 24M 离线模型，但在全部 27 个英文组件上均落后于 11.81%，分别对应 11.98%、12.55%、12.72% 与 12.55%。重叠审计覆盖全部 69,884 条话语约 154.57 h，录音标识无命中，10 词跨度命中经剔除 1,386 条约 2.29 h 后平均漂移仅离线 0.03 个百分点与流式 0.04 个百分点，中文 56 个单元未发现录音标识或测试路径重叠。

### 分块长度、左上下文与量化压缩的精度代价

同一套权重兼顾两种模式必然带来代价，离线转 0.96 s 流式增加中文 1.41 个百分点、英文 1.28 个百分点、七集 0.97 个百分点。下表在预发布同架构检查点上扫描分块与左上下文，以隔离分块本身的影响，默认块与上下文在原文中加粗，英文私有手机构建选用 0.32 s。

|  | Chinese Mandarin, left context | Chinese Mandarin, left context | Chinese Mandarin, left context | Chinese Mandarin, left context | English, left context | English, left context | English, left context | English, left context |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chunk | 2.56 s | 3.84 s | 5.12 s | 10.24 s | 2.56 s | 3.84 s | 5.12 s | 10.24 s |
| 0.32 s | 14.00 | 13.89 | 13.86 | 13.83 | 14.15 | 13.96‡ | 13.86 | 13.72 |
| 0.48 s | 13.51 | 13.38 | 13.35 | 13.33 | 13.73 | 13.57 | 13.49 | 13.38 |
| 0.64 s | 13.18 | 13.10 | 13.07 | 13.05 | 13.47 | 13.30 | 13.22 | 13.12 |
| 0.96 s | 12.78 | 12.71 | 12.68 | 12.66 | 13.14 | 13.01 | 12.93 | 12.84 |
| 1.28 s | 12.49 | 12.43 | 12.41 | 12.39 | 12.91 | 12.80 | 12.72 | 12.65 |
| Offline | 11.35 | 11.35 | 11.35 | 11.35 | 11.74 | 11.74 | 11.74 | 11.74 |

在默认 3.84 s 左上下文下，分块每减半中文代价为 0.67 至 0.79 个百分点，英文为 0.50 至 0.66 个百分点。中文从 1.28 s 的 12.43% 升至 0.96 s 的 12.71% 再到 0.32 s 的 13.89%，英文从 12.80% 升至 13.01% 再到 13.96%。左上下文从 3.84 s 扩至 10.24 s 最多增益 0.24 个百分点，说明块长为主而左上下文为辅，英文私有构建选用 0.32 s 正是为换取亚秒级首词。

量化方面，中文在 16 个公开组件上动态整数量化仅增加 0.12 个百分点，从 11.48% 至 11.60%，单组件波动为负 0.17 至正 0.27 个百分点。英文在七集子集上从 9.18% 至 9.35%，增加 0.17 个百分点，单集波动为 0.05 至 0.36 个百分点。体积同时压缩约 3.5 倍，从 99.6 MiB 至 28.3 MiB 中文与从 90.8 MiB 至 26.0 MiB 英文，证实端侧量化保留了绝大部分精度。

### 六款手机上的超实时吞吐与首词延迟

手机实测覆盖旗舰到 2 GB 32 位入门机，中文用 100 条朗读语料以 60 ms 步进馈入，英文另有 40 条多域集与 7.744 s 单句。RTF（实时因子）为推理耗时除以音频时长，低于 1.0 为超实时，括号内为超时截断前完成的条数。下表列出中文在六款手机上的流式与离线 RTF，括号内为超时截断前完成的条数，前四行为同一模型跨运行环境的对比。

| System | Mode | iPhone | S25 | Pixel 8 | CAMON | Moto | POP 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VoxNexus-ASR-zh-28M-v1, proprietary (0.96 s) | Stream | 0.0067 | 0.0054 | 0.0092 | 0.0133 | 0.0576 | 0.0986 |
| VoxNexus-ASR-zh-28M-v1, VoxNexus-sherpa-mnn (0.96 s) | Stream | 0.0126 | 0.0138 | 0.0251 | 0.0399 | 0.1311 | 0.3888 |
| VoxNexus-ASR-zh-28M-v1, MNN 3.6.2 (0.96 s) | Stream | 0.0172 | 0.0219 | 0.0601 | 0.0710 | 0.2107 | 0.6231 (86) |
| VoxNexus-ASR-zh-28M-v1, sherpa-onnx (0.96 s, INT8) | Stream | 0.0239 | 0.0327 | 0.1084 | 0.0626 | 0.1925 | 0.5906 (63) |
| Zipformer Small CTC (zh) | Stream | 0.0137 | 0.0161 | 0.0321 | 0.0404 | 0.1326 | 0.3525 (92) |
| Xiaomi Zipformer Small | Stream | 0.0305 | 0.0431 | 0.1483 | 0.0831 | 0.2573 | 0.6946 (56) |
| X-ASR-zh-en | Stream | 0.0456 | 0.0706 | 0.3267 | 0.1056 | 0.3629 (90) | 1.0380 (40) |
| VoxNexus-ASR-zh-28M-v1, proprietary | Offline | 0.0061 | 0.0052 | 0.0086 | 0.0124 | 0.0564 | 0.0938 |
| VoxNexus-ASR-zh-28M-v1, asr-inference (MNN) | Offline | 0.0075 | 0.0179 | 0.0247 | 0.0292 | 0.1073 | 0.3466 |
| VoxNexus-ASR-zh-28M-v1, VoxNexus-sherpa-mnn | Offline | 0.0131 | 0.0141 | 0.0324 | 0.0382 | 0.1375 | 0.3856 |
| VoxNexus-ASR-zh-28M-v1, MNN 3.6.2 | Offline | 0.0182 | 0.0263 | 0.0633 | 0.0707 | 0.2097 | 0.6268 (85) |
| Paraformer | Offline | 0.0080 | 0.0062 | 0.0097 | 0.0137 | 0.0603 | 0.1711 |
| Moonshine Base-zh v2 [6, 85] | Offline | 0.0229 | 0.0210 | 0.0434 | 0.0605 | 0.2065 | 0.4365 (79) |
| Dolphin Base CTC [86] | Offline | 0.0277 | 0.0204 | 0.0364 | 0.0380 | 0.2100 | 0.4128 (82) |
| auden-asr-zh-en | Offline | 0.0200 | 0.0187 | 0.0316 | 0.0449 | 0.1749 | 0.4404 (79) |
| Paraformer-large | Offline | 0.0249 | 0.0168 | 0.0287 | 0.0483 | 0.2144 | 0.7627 (52) |
| SenseVoiceSmall | Offline | 0.0244 | 0.0166 | 0.0260 | 0.0372 | 0.2111 | 0.8611 (47) |
| Whisper small | Offline | 0.3649 | 0.2719 | 0.4728 (95) | 0.5594 (84) | 2.2135 (21) | 7.6618 (8) |

中文 28M 私有流式以 0.0067 与 0.0986 在旗舰与入门两端最低，开源同模型在自研运行环境上为 0.0126 与 0.3888。小米 35M 为 0.0305 与 0.6946 且入门机仅完成 56 条，约 154M 参数对照为 0.0456 与 1.0380 且入门机仅完成 40 条并已慢于实时，234M 参数离线对照为 0.0244 与 0.8611 且入门机仅完成 47 条。入门机上开源导出完成 100 条且计算因子为 0.3888，约为离线大对照的 2.2 倍速度，同时初始化与内存优势另见延迟分析。

条形图把同一入门机上的中文流式计算因子并排比较，紫色为本文四个运行环境，灰色为开源对照，括号内为完成条数，虚线为实时边界。横轴为计算因子，越低越好，纵轴为系统与分块配置。下图可直观对比私有加速与开源可复现路径的差距，也能看清未完成条数背后的截断影响。

[![原论文 Figure 2：Chinese Mandarin 0.96 s streaming RTF of VoxNexus-ASR-zh-28M-v1 across four runtimes (purple)…](https://arxiv.org/html/2612.14803v1/fig_phone_rtf.svg)](https://arxiv.org/html/2612.14803v1/fig_phone_rtf.svg)

*论文图 2：入门机上中文流式计算因子条形对比，紫色为本文四种运行环境，括号内为完成条数（原论文 Figure 2）。*

图中私有 0.96 s 构建以 0.0986 居首且完成 100 条，其后依次为小型 CTC 模型 0.3525 完成 92 条、开源自研运行环境 0.3888 完成 100 条、整数量化开源运行环境 0.5906 完成 63 条。小米与约 154M 参数对照分别以 0.6946 与 1.0380 垫底且仅完成 56 条与 40 条，后者已越过 1.0 实时线。入门机上私有构建初始化为 11.5 ms 且峰值为 55.2 MiB，英文私有 0.32 s 构建首个稳定词为 0.81 s 至 0.84 s，较滑动窗口重解码快 3.7 至 4.6 倍。

### 假设边界、复现核对与工程选型建议

评分口径直接决定跨域比较是否成立。宏平均对 20 个中文组件与 27 个英文组件分别等权平均，避免长时通话主导总分，长于 30 s 的录音在每个窗口后 40 % 范围内选取能量最低的 20 ms 帧切分，分段解码后再拼接为整句评分。英文沿用 2025 年 9 月锁定的官方文本归一并在对齐时合并复合词，中文经过混合中英文归一与繁简转换，每个汉字与数字计为一个单元，码切换中的英文单词按词计数，单侧括号或超过 10 词的括号跨度仅去掉括号字符，避免多余符号误删整段长音频。重叠审计显示录音标识无命中，剔除 10 词跨度命中后七集平均仅漂移 0.03 至 0.04 个百分点，中文 56 个单元亦无录音标识命中，报告未给出多次运行方差与置信区间，错误率均为自动统计。

宏平均等权处理的动机在于压制时长差异带来的主导效应，使短时重口音与长时会议通话在总分中拥有相同话语权。能量最低处切分则是为了避开语音能量集中区，减少截断对词边界的损伤，分段解码后拼接仍按整句计分，保持与整句解码相同的误差统计口径。归一化锁定版本与括号处理规则进一步保证跨系统比较时文本侧完全一致，误差变化只反映声学与语言建模差异。

#### 结论成立的适用边界

失效分布与榜单口径的差异需要一并说明。误差集中在噪声远场多说话人会话、重口音与儿童老年语音，干净朗读的相对差距较小，因此在七集短音频上领先的对照系统未必在 47 个组件上保持优势。中文以 100 条朗读为吞吐代表，英文延迟以单条 7.744 s 共 18 词话语为代表，多轮连续对话与后台抢占下的发热降频仅以 150 s 至 240 s 累计解码上限控制，入门机截断前缀因固定尾部开销反而可能高估慢系统的计算因子。手机端未全量跑完所有组件，私有引擎的内存映射与线程调优未开源，更大参数的 72M 与 65.3M 参考模型也不在开放之列，私有引擎数字代表工程上限而非开箱可得。

开源可复现路径的实时性应以自研运行环境与开源运行环境为准。评测仓库提供数据准备与评分脚本并以指纹校验音频与文本，模型集合提供中英文权重与整数量化导出，演示应用与在线演示页可对照试听基线差异。社区许可支持评估、研究与非商业使用，商业使用需另行登记，私有引擎不在许可内。按发布示例调用在线识别器并设置对应空白惩罚与尾部静音，即可在桌面复现榜单口径，中文空白惩罚为 0.6 ，英文为 0 ，流式尾部补 1.5 s 静音，手机端需固定线程数与步进才能对齐报告的计算因子。

#### 可复现路径与选型建议

左向历史延长带来的增益有限，说明 3.84 s 已覆盖多数发音与词语连贯所需的上下文，更长历史主要补充远端话题信息，对当前分块的声学判定帮助减弱。分块缩短则直接压缩可用的当前视野，模型需更早提交假设，因而误差随分块减半稳定上升。实际选型可在首词时延与误差之间折中，桌面复现优先固定分块与左向历史，手机验证再按内存与算力选择量化版本。

选型上若追求可复现与离线可用，优先采用 0.96 s 开源导出并接受约一个百分点的流离线差，同一套权重从离线切换到 0.96 s 流式约增加 1.28 至 1.41 个百分点，七集短音频上约增加 0.97 个百分点。若追求首词亚秒级则需更小分块并承担分块减半约半个百分点的损失，默认 3.84 s 左向上下文下中文每减半损失 0.67 至 0.79 个百分点，英文损失 0.50 至 0.66 个百分点，而左向上下文从 3.84 s 延长至 10.24 s 最多增益 0.24 个百分点。动态整数量化以极小精度代价换取约 3.5 倍体积压缩，中文宏平均仅上升 0.12 个百分点，英文七集宏平均仅上升 0.17 个百分点，适合入门机。应避免用滑动窗口重解码去模拟流式，其中间结果回滚会推高首个稳定词延迟，单调因果换能器在首词显示与提交重合上更具优势。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道 FLAC，中文以 60 ms 步进馈入 0.96 s 分块，流式尾部补 1.5 s 静音，长音频按 30 s 窗口切分，默认 0.96 s 分块与 3.84 s 左上下文，英文私有构建用 0.32 s 分块，入门机 P95 块计算占 960 ms 预算约 9.6% 私有与约 45.9% 开源。
- **训练与评测数据**：中文与英文分别从对应语种 Zipformer 预训练检查点初始化后在大规模多场景语音上微调，评测覆盖七集公开榜单约 154.57 h 与 69,884 条话语以及 Open VN 47 个组件 116 个单元约 1,246 h，其中中文 20 个组件约 380.0 h 与英文 27 个组件约 865.6 h。
- **算力与训练耗时**：原文未披露训练所用处理器型号数量与训练时长，推理评测覆盖六款零售手机，包括 iPhone 16 Pro、四款 64 位安卓机与 2 GB 32 位入门机 TECNO POP 7，开源运行环境使用 2 至 4 线程。
- **核心超参数与配置**：剪枝 RNN-T 损失加 CTC 辅助目标，动态分块与上下文掩码支持双模式，权重平均收尾，束宽为 4，中文空白惩罚为 0.6 而英文为 0，最大活跃路径为 4，词表为 3,000 中文与 756 英文，优化器与学习率等原文未披露。
- **推理速度与部署开销**：中文私有流式计算因子为 0.0054 至 0.0986，英文私有为 0.0059 至 0.1326，开源导出在入门机上为 0.3888 流式，初始化为 2.4 ms 至 16.4 ms 私有，峰值内存为 16 MiB 至 145 MiB 私有，英文首个稳定词为 0.81 s 至 0.84 s 私有与 1.16 s 开源旗舰机。
- **开源产物与协议状态**：论文给出模型集合与中英文独立仓库地址并提供浮点与动态整数量化 ONNX 以及 8 位 MNN 导出与校验码，评测仓库提供数据准备与评分脚本，另有跨平台演示应用与在线对比演示，社区许可支持评估研究与非商业使用，私有引擎与 72M 及 65.3M 参考模型不在开放范围。
- **附录与补充材料要点**：附录列出 38 个中文与 77 个英文已评分配置的完整结果，按场景给出 300M 参数以下模型的分场景明细与组件清单，说明八类语料的切分对齐与清洗规则、重叠审计方法、量化对比与手机延迟内存表，以及社区许可的非商业限制。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.14803v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：0.96s 同分块中文 CER12.76% 低于约 154M X-ASR 的 14.44%、英文 WER13.09% 低于 13.96%，以约六分之一参数实现同预算领先。

- 核心优势：七集 Open ASR 离线 WER8.03% 低于 809M Whisper large-v3-turbo 的 8.39% 并接近 980M Canary-1B-v2 的 7.91%，流式 9.00% 低于 97.0M asr4all-l 的 9.10%。

- 核心优势：六款零售手机至 2 GB 32 位入门机实测 RTF、初始化与峰值内存及首词延迟，开源运行时完成全部测试且 ONNX 体积缩小约 3.5 倍。

- 主要短板：保留 Zipformer 结构不变且未披露优化器学习率批量步数与数据配比，增益归因属观察解释而无对照消融证明。

- 主要短板：干净朗读与中文领域特定上 X-ASR 仍更强，离线总体最优仍为 FireRedASR2-AED 的 8.00% 与十亿级模型，非全指标最优。

- 主要短板：专有引擎与 72M 中文及 65.3M 英文参考模型未开放，除六款实测机外功耗电池约束未系统测量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
