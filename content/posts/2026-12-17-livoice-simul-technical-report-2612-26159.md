---
title: "LIVoice-Simul Technical Report"
date: 2026-12-17
draft: false
tags: [语音到语音翻译, 端到端学习, 基准测试, 流式处理, 实时处理]
categories: [论文速递]
description: "LIVoice-Simul 以解耦的思考器–发声器、只在不可撤回提交处启用的门控桥，以及直接条件于源说话人参考的因果声学后端，把读写时机与语音停顿分开；多方向实验显示 0.6B 起播更快、4B 质量与连续性更强，但相对强基线仍有方向性差距，且缺少人工听测、方差与完整部署开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26159"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "流式同声传译如何兼顾快起播与连续播放"
paper_digest_original_title: "LIVoice-Simul Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26159v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26159v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26159v1.pdf"
paper_digest_version_manifest_sha256: "89b84401e8ea137c36f35d912c56780b34c912da54ef7825e102d19e52b0d0af"
paper_digest_primary_task: "语音到语音翻译"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "LIVoice-Simul 以解耦的思考器–发声器、只在不可撤回提交处启用的门控桥，以及直接条件于源说话人参考的因果声学后端，把读写时机与语音停顿分开；多方向实验显示 0.6B 起播更快、4B 质量与连续性更强，但相对强基线仍有方向性差距，且缺少人工听测、方差与完整部署开销。"
paper_digest_reader_sections: [{"heading":"边听边说时，起播快与不断句为何互相牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦的思考器–发声器如何把读写决策接到语音生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"门控桥只传不可撤回提交，流式队列把突发与稳态节拍分开","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五阶段课程如何把多短语连续合成变成读写监督","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"翻译质量：十方向均值第二，方向间强弱并不齐","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"起播、连续播放与音色韵律：快启动不等于少卡顿","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"输入块与写阈值：不重训时的连续性和时延权衡","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论的前提：自动指标、离线条件与未量化开销","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["IEGG, Tencent"],"name":"Hao Guo"},{"affiliations":["IEGG, Tencent"],"name":"Wenqiang Liu"},{"affiliations":["IEGG, Tencent"],"name":"Zeyang Song"},{"affiliations":["IEGG, Tencent"],"name":"Haoming Li"},{"affiliations":["IEGG, Tencent"],"name":"Yangjing Zhou"},{"affiliations":["IEGG, Tencent"],"name":"Zihan Li"},{"affiliations":["IEGG, Tencent"],"name":"Zezhong Jin"},{"affiliations":["IEGG, Tencent"],"name":"Zaitian Wang"},{"affiliations":["IEGG, Tencent"],"name":"Jin Li"},{"affiliations":["IEGG, Tencent"],"name":"Aokai Hao"},{"affiliations":["IEGG, Tencent"],"name":"Junyao Yang"},{"affiliations":["IEGG, Tencent"],"name":"Zhaoyu Wang"},{"affiliations":["IEGG, Tencent"],"name":"Boyu Di"},{"affiliations":["IEGG, Tencent"],"name":"Zegao Yu"},{"affiliations":["IEGG, Tencent"],"name":"Xinyu Yang"},{"affiliations":["IEGG, Tencent"],"name":"Songqing Yang"},{"affiliations":["IEGG, Tencent"],"name":"Xiaoping Lei"},{"affiliations":["IEGG, Tencent"],"name":"Yuchen Song"},{"affiliations":["IEGG, Tencent"],"name":"Yucheng Huang"},{"affiliations":["IEGG, Tencent"],"name":"Junxuan Huang"},{"affiliations":["IEGG, Tencent"],"name":"Haiman Situ"},{"affiliations":["IEGG, Tencent"],"name":"Hao Fu"},{"affiliations":["IEGG, Tencent"],"name":"Liang Wang"},{"affiliations":["IEGG, Tencent"],"name":"Ruidong Wang"},{"affiliations":["IEGG, Tencent"],"name":"Zeng Zhao"}]
paper_digest_abstract_sha256: "2652c22aea02c96a44ccea6abc20fe90e6fe5c496752f9aac4238cfa40d24cf2"
paper_digest_sidecars: {"citation.bib":{"sha256":"9b584d581b6d595f454be2ebf24d77e76ed3d0a60327d80257b9f103ce728f53","url":"/audio-research-portal/client/papers/2026-12-17/2612-26159/citation.bib"},"citation.json":{"sha256":"62b413341f63047f52ac91145e1ed620a5a519197f5bf33d03ec273136b19066","url":"/audio-research-portal/client/papers/2026-12-17/2612-26159/citation.json"},"citation.ris":{"sha256":"c0d3770424a3b0dc0ecae1d1ef73aba5b7c043ed404f1b0cd0e80c4f0cf985e3","url":"/audio-research-portal/client/papers/2026-12-17/2612-26159/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a65ea6f6acd95968d8c6922075b3a54c1f547a51c4e85441b24c99628cb1c4b6","url":"/audio-research-portal/client/papers/2026-12-17/2612-26159/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1d3e79b9c1e8c8879689c8801396c3cfb1107a01792d72caf235fb3c90b85c60"
paper_digest_api_reader_plan_sha256: "838786e2cbaccfec93bd0fa0f1e6e454ae8c7da75b1be9b173ef03cbcb943b7d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c266bf9bc84f4dd45a9fb52dd8140349e431a2565cd744f2bbb3c141e60c4624"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cbba8dc6962a64473ba77a4179cafbf220da3d95f47bbd26b4bbb0c80dc2bf7e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0ff8bf9a39eadd6cd9394c9d6a60b956df0c75948dd1bd56636eeedb4d923dd7"
paper_digest_api_reader_author_count: 25
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "779b5338a3f88e542a9aaeec847bca96a8af306c401d4090f9d6c5d02ba2f627"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 流式同声传译如何兼顾快起播与连续播放

> 英文题目：*[LIVoice-Simul Technical Report](https://arxiv.org/abs/2612.26159v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Hao Guo：IEGG, Tencent
- Wenqiang Liu：IEGG, Tencent
- Zeyang Song：IEGG, Tencent
- Haoming Li：IEGG, Tencent
- Yangjing Zhou：IEGG, Tencent
- Zihan Li：IEGG, Tencent
- Zezhong Jin：IEGG, Tencent
- Zaitian Wang：IEGG, Tencent
- Jin Li：IEGG, Tencent
- Aokai Hao：IEGG, Tencent
- Junyao Yang：IEGG, Tencent
- Zhaoyu Wang：IEGG, Tencent
- Boyu Di：IEGG, Tencent
- Zegao Yu：IEGG, Tencent
- Xinyu Yang：IEGG, Tencent
- Songqing Yang：IEGG, Tencent
- Xiaoping Lei：IEGG, Tencent
- Yuchen Song：IEGG, Tencent
- Yucheng Huang：IEGG, Tencent
- Junxuan Huang：IEGG, Tencent
- Haiman Situ：IEGG, Tencent
- Hao Fu：IEGG, Tencent
- Liang Wang：IEGG, Tencent
- Ruidong Wang：IEGG, Tencent
- Zeng Zhao：IEGG, Tencent

## 📌 核心摘要

**问题与瓶颈：** 流式同声语音到语音翻译需要在说话人尚未说完时持续产出可播放译文。仅压低首音频延迟并不充分，系统还要决定何时等待更多源语音、何时不可撤回地提交译文短语，并在相邻提交之间避免译语音频中断；固定窗口切分可能在词或句法单位内部造成断点。

**核心思路与方法架构：** LIVoice-Simul 采用 Thinker–Talker 分工：Thinker 输出 WAIT/WRITE 决策及增量目标文本，只有 WRITE 位置的词元和隐藏状态经提交掩码的门控桥进入自回归 Talker；Talker 生成 25 Hz 单码本有限标量量化（Finite Scalar Quantization，FSQ）语音单元，再由因果 Fun-CosyVoice 3 流匹配解码器和 HiFT 声码器以已到达的源语音为参考合成目标语音。训练先把离线译文改写为同传短语并强制对齐到 640 ms 窗口，再联合合成相邻短语，以读写动作、增量文本和语音单元联合监督；五阶段课程最终用低秩适配（Low-Rank Adaptation，LoRA）适配流式轨迹。推理端以异步队列衔接输入端、Thinker、Talker 与声学后端，4B 混合状态模型另用双缓冲 RelayCache，写入阈值可在不重训时调整启动延迟与翻译质量的折中。0.6B 支持中英双向，4B 支持中、英、日、韩之间的十个方向。

**关键实验与核心代价：** 在 FLEURS 八项日韩相关方向（4B 用写入阈值 τ = 0.2）中，以 Qwen3.8-LiveTranslate 为最强可比基线，4B 在 ko→en 的 ASR-BLEU（自动语音识别后的 BLEU 分数）为 18.25，低于后者的 23.89，差 5.64；在 zh→ja、ja→zh、en→ja 上与后者相差 0.33–1.00。其 ASR-COMET（自动语音识别后的 COMET 分数）在八项为 0.8169–0.8640，均列第二，仅次于 Qwen3.8-LiveTranslate。在五个共享中英子集，0.6B 首音频中位延迟均最低，4B 的语法感知停顿分数（Grammar-Aware Pause Score，GAP；每 100 个非空白字符的超额静音秒数，越低越好）则全部低于 0.6B；例如 FLEURS zh→en 上 0.6B 首音频为 3.196 s，早于 4B 的 4.516 s，但 4B 的 GAP 为 0.6876，低于 0.6B 的 1.8067。按各子集实际评测系统计，4B 的 GAP 在 13 个子集中的 12 个列第一或第二，并在 en→ko 和 zh→ko 最低，分别为 1.4324 和 1.4946。在音色与韵律方面，4B 在 ACL 英→中取得最高说话人相似度（SIM-o），在三个 RealSI/ACL 子集均取得最高韵律保持（AutoPCP Δ），但这些差值没有区间估计。在固定 4B 权重、m = 3 的日韩八向评测中，将写入阈值设为 τ = 0.2 相对 argmax，可将方向级首音频中位数的均值从 8.010 s 降至 4.808 s，降幅 40.0%，同时平均 ASR-BLEU 从 23.51 降至 22.30，平均 ASR-COMET 从 0.8494 降至 0.8398。

**适用边界与深读导览：** 时序结果混合了局部计算感知中位数与含网络、服务器时延的 API 测量，4B 还将句级声码时间按词元数分摊，因此不能视为统一部署口径下的绝对时延。GAP 尚无听者实验支持，论文也承认提前提交会限制源句末尾语法信息尚未到达时的翻译准确性。深读应重点核查提交掩码和课程训练的独立贡献、异步队列与 RelayCache 的长期运行证据，以及自动转写和声学代理指标对主观听感的覆盖范围。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Tencent/LIVoice-Simul> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/tencent/LIVoice-Simul-4B> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 边听边说时，起播快与不断句为何互相牵制

同声语音到语音翻译要在源说话人尚未结束时就持续输出可播放的目标语音，输入是按时间到达的源音频块，输出同时包含可提交的增量目标文本和保留源说话人音色、韵律的目标波形。若等到从句或句末再译，日文、韩文等把动词或格标记放在后面的语言通常更准确，却会推迟响应；若太早提交，又可能在短语后半段缺少足够的目标语音可播而停住。于是，相同的转写和相同的首音频时延，仍可能对应截然不同的播放中断次数。

系统的主要瓶颈可分为两层。读写时机层要在看到多少源音频时提交多少目标文本之间选择；固定前缀或固定块长难以适应语速变化和跨语序重排，学习式自适应策略则需联合权衡翻译准确性与起播时延。声学连续性层的难点是提交边界与停顿边界并不重合：串接的自动语音识别（ASR）、机器翻译和文本到语音合成（TTS）链会传播前级错误，并在文本接口丢失说话人身份；把读写时机与语音生成放在同一多流主干里可减少交接，却会增加逐帧解码成本，也限制对多语种预训练语言模型容量和精确提交点的复用。解耦的思考器–发声器便于复用语言模型，其关键在让提交文本驱动连续语音。

仅看首音频时延、句级进行中滞后和完成偏移，仍会漏掉开始后的断流；以整体静音占比衡量时，同样长度的沉默落在词中、短语边界或句间，对可懂度的影响不同，占比却可能相同。本文因此引入按目标转写句法位置给不同容忍度的语法感知停顿分数（GAP），并把翻译质量与播放连续性分开：质量由转写后指标测量，连续性由开始后的超额静音测量，首音与后续时延则由时间轴指标测量。

### 解耦的思考器–发声器如何把读写决策接到语音生成

#### 五环主干与相对已有路线的增量

两种规模共用一条五环流式链路：因果 Voxtral Realtime 音频编码器和投影器先把到达的源音频块送入思考器；思考器看见源前缀及既有提交后，交错输出等待（WAIT）与提交（WRITE）决策及增量目标文本；只在 WRITE 处，双路径门控桥把提交词元及其隐藏状态送入自回归发声器；发声器逐个生成 25 Hz、单码本有限标量量化（FSQ）语音单元；最后由因果 Fun-CosyVoice 3 流匹配解码器与 HiFT 声码器渲染目标语音。

0.6B 的思考器是 Qwen3-0.6B，覆盖中英两向；4B 的思考器是 Qwen3.5-4B，覆盖中文、英文、日文、韩文十向，并交错全注意力与门控 DeltaNet 线性注意力层。两者发声器参数分别约为 0.1B 和 0.6B，模型名只反映思考器参数量。实际波形采样率、各隐藏维度，以及流匹配的训练目标与推理反向采样步数，原文均未披露，名称本身只给出规模。训练数据生产时，目标语音先被编码成 FSQ 单元，供发声器学习预测；推理时，发声器先生成单元，再经解码器与声码器转成波形，两段处理方向分明。

相对串接链和统一多流全双工模型，它保留了语言模型式思考器、独立流式发声器及因果声学后端的分工，避免把跨语种翻译、提交时机与多码本声学压到同一帧同步主干。相对一般思考器–发声器对话模型，新增的是把桥严格限定在不可撤回的 WRITE 提交上、用 WAIT 继续读源音频而用交还控制（FILL）把控制权返回思考器、让声学后端直接条件于源说话人参考而非目标梅尔自反馈，并用相邻多短语联合合成来保持跨提交韵律。写阈值与 RelayCache 则属于推理时的运行控制，权重保持不变。

#### 从 16,000 点源音频到 25 Hz 语音单元的 1 秒追踪

为按原文走一步，取与训练数据生产一致的 16 kHz 单声道 1 秒源音频作为核算样例，即 16,000 个实数采样点；在线输入是否强制同一采样率，原文未另行说明。0.6B 主配置 \(m=1\)，每个基础块 640 ms，对应 10,240 点：这 1 秒可形成一个完整基础块，余下 360 ms 即 5,760 点等待下一块。编码器和投影器输出的符号形状可写成 \(B×T_{enc}×d_x\)，批大小、编码帧数、投影维度均未披露；进入思考器的是该前缀的向量序列，思考器隐藏状态是长度未披露的实向量。

若这一步选择 WAIT，思考器跳过发声器，只等下一源块，波形保持连续。若选择 WRITE，提交词元 \(y_i\) 是离散整数，隐藏状态 \(h_i\) 是实向量；二者经桥后得到发声器条件向量 \(c_i\)，再生成离散的 FSQ 语音单元序列。25 Hz 表示恰好 1 秒目标语音对应 25 个单元，源块与目标单元之间没有固定比例，具体单元数由内容决定；非末段发出 FILL 即交还思考器，只有源结束时用序列结束（EOS）词元收尾。发声器输出送入流匹配解码器与声码器，且从已到达源块提取的源说话人参考在此汇入；参考分支的声学特征形状、输出波形的实数序列长度、采样率与分块尺寸原文均未披露。

需要区分的是，4B 主配置 \(m=3\) 将思考器决策步长设为 1,920 ms；对同一 1 秒源样例，它尚未凑满首个决策块，所以该样例只展示缓存与基础编码节拍，尚未产生提交或波形。这个输入节拍也与实测首音频时延分开，后者还受推理计算、队列和声码调度影响，并由句级中位数另行测量。

### 门控桥只传不可撤回提交，流式队列把突发与稳态节拍分开

#### 提交掩码门控桥

门控桥接收提交时刻的隐藏状态 \(h_i\) 与离散提交词元 \(y_i\)，直接完成条件融合。原文先定义 \(g_i=φ(h_i)\)、\(t_i=W_tE_{lex}(y_i)\) 及拼接 \(p_i=[g_i;t_i]\)，其中 φ 是门控隐藏态投影，E_lex 是发声器专用词嵌入表，W_t 是投影矩阵；再以均方根归一化计算条件 \(c_i=m_i·RMSNorm(g_i+σ(W_g p_i)⊙t_i)\)。这里 \(m_i\) 是只取 0 或 1 的提交掩码，提交词元时为 1，WAIT、音频和控制步为 0；\(g_i,t_i,c_i\) 为进入发声器宽度的实向量，具体维度未披露，\(p_i\) 是两路拼接向量，RMSNorm 对向量归一，σ 是逐元素 S 形门，⊙ 是逐元素乘法，\(m_i=0\) 时条件被清零。

这个式子的作用是把跨语种语义上下文与显式词身份分开再加权合流。\(g_i\) 作为残差主干保留思考器上下文，门控后的 \(t_i\) 提供目标词身份；掩码在 \(m_i=0\) 时直接截断等待或控制步，防止它们污染发声器条件。训练时，语音单元损失通过该条件驱动桥更新，非提交步同样被排除在发声器条件之外。这里的桥把给定隐藏状态与提交词元直接融合成条件，无需候选检索评分。

**等待（WAIT） × 提交（WRITE） × 交还控制（FILL） × 声学停顿：** WAIT 是让思考器继续读取下一源音频块，不产生目标文本，也不是向波形插入静音；WRITE 才把不可撤回的增量目标文本及其隐藏状态送入桥；FILL 由发声器在非最后一个分段完成语音单元后回传，使控制回到思考器，且不经过桥。三者都是数据流控制，声学停顿则由后续语音生成和播放节奏决定。

#### 异步队列与长流缓存

推理把 4 段不同节拍解耦为连续音频摄入、突发的短语翻译、稳定的语音单元生成和连续波形播放。入口先做前导语音活动检测（VAD）门控并缓冲音频包，再按 \(640×m\) ms 的固定节拍打包送入编码器与思考器，以吸收到达抖动；思考器的 WAIT 不产生输出，WRITE 则产生变长短语，思考器到发声器的交接队列把每个提交装成经桥融合的条件段。发声器把条件段换成 FSQ 语音单元，在非末段发出 FILL 交还控制，只在源完成时保留 EOS；后续的语音词元队列把单元送入因果解码器和声码器。渐进跳步调度先用较短初始块加快启动，再切到较大块维持播放，各队列用于避免阶段停顿和播放欠载，队列长度与实时因子数值原文未给出。

长会话缓存只由 4B 的混合 Qwen3.5-4B 思考器使用 RelayCache，0.6B 纯 Transformer 思考器使用原生缓存。RelayCache 维持权重共享的活动缓冲和影子缓冲：活动缓冲服务当前解码，影子缓冲并行预热；活动缓冲接近容量时，影子缓冲从固定前缀锚点即系统提示初始化，持续镜像新到内容，保留近期上下文，并从键值（KV）缓存和循环状态中同时省略过旧内部历史。切换严格发生在句子边界、两个决策步之间，避开 WRITE 中途；届时原子切换到影子缓冲，退休旧缓冲，并把位置索引连续重新锚定。它定性地限制了长流内存，内存数、切换对识别质量的影响原文均未报告，适用范围限于 4B。

### 五阶段课程如何把多短语连续合成变成读写监督

#### 离线数据生产与流式轨迹

多语种 TTS 数据涵盖朗读和对话语音，录音统一重采样为 16 kHz 单声道，并编码成单码本 FSQ 语音单元与转写配对。开放获取、网络采集和合成音频进入离线语音到文本翻译与语音到语音翻译数据生产时，先做去噪、响度归一和说话人分段；这里的说话人分段指把录音切成说话人明确的片段，供后续识别与筛选。多个 ASR 模型独立转写并通过共识与质量过滤，多个机器翻译模型给出候选后交叉检查选出目标文本，组成源音频加目标文本的离线语音到文本翻译对。

下图把音频准备、转写与翻译质检以及两类训练样本串在一起，并标出源说话人参考如何绕过文本选择直接送入跨语种合成分支。图用于说明离线数据生产流程；实线表示文本处理路径，虚线表示源说话人参考路径。

![原论文 Figure 3：Automated production of offline speech translation data.](/audio-research-portal/images/papers/2612.26159/figure-2-3e460fc699528275.png)

*论文图 2：离线语音翻译数据生产：源音频经转写与翻译质检形成文本翻译对，再以跨语种文本到语音合成和 25 Hz FSQ 形成语音翻译三元组（原论文 Figure 3）。*

通过质检的离线语音到文本翻译对有两个去向：直接作为源音频与目标文本的监督，或把目标文本和由源段提取的源说话人参考一起送入跨语种 TTS，合成目标语音后再编码为单码本 FSQ，形成源音频、目标文本加语音单元的离线语音到语音翻译三元组。数据池还含同语种配对和纯噪声配空翻译样本，使模型在非语音输入时保持沉默。

流式轨迹在固定间隔切分之外，还依据语义就绪时机构造。数据生产先由一个大语言模型把离线译文改写成适合同声交付的短语，并标出每个短语所需的最低源前缀；强制对齐把这些短语边界映射到 640 ms 基础源音频窗口，短语就绪的窗口标为 WRITE，其余标为 WAIT。因为译文按短语提交，相邻短语的合成语音必须跨提交连续，所以训练时把连续短语放在一次多短语运行中一起合成，再把所得语音单元对回各自提交；每个运行条件于源说话人参考，后续运行又锚定在前一目标语音上，并按内容准确度、时长与提交边界起音对齐过滤。这里的多短语联合合成与回贴用于数据生产，在线推理则按到达的源块逐步决策。

#### 五阶段课程与冻结边界

支撑课程的数据池对应阶段设置：约 191,000 小时多语种 TTS 用于第一和第三阶段，约 170,000 小时离线语音到文本翻译用于第二阶段，约 154,000 小时即 88,000,000 句对的离线语音到语音翻译用于第四阶段，日韩八向占 72%、中英占 28%，并含同语种和纯噪声；约 16,000 小时即 10,100,000 句对的流式轨迹用于第五阶段。0.6B 只用中英子集，4B 使用全部四个语言和 10 个方向。

两规模沿同一五阶段课程训练。第一阶段用 TTS 数据训练发声器从文本预测 FSQ 目标单元；第二阶段联合训练音频投影器与思考器做离线语音到文本翻译，建立语音理解与文本翻译；第三阶段接上已训两模块，冻结思考器和投影器，先在 TTS 单元上预热门控桥，再联合更新桥与发声器。

第四阶段先在跨语种离线语音到语音翻译三元组上预热桥，再联合训练投影器、思考器、桥和发声器；第五阶段冻结音频投影器和骨干权重，只训练思考器与发声器的低秩适配（LoRA）、门控桥及控制词元嵌入。贯穿五阶段，Voxtral Realtime 编码器、发声器词嵌入表和 Fun-CosyVoice 3 后端的参数始终冻结。第五阶段损失是读写动作、增量文本与语音单元的交叉熵之和；WAIT 只请求下一源块，连续 WRITE 共享目标语音，FILL 在分段语音单元完成后立即交回控制。优化器、学习率、批大小、LoRA 秩与码本大小原文未披露。

### 翻译质量：十方向均值第二，方向间强弱并不齐

#### 评测口径与宏平均口径

评测先把生成目标语音转写，再与参考译文比较 ASR-BLEU（n 元重叠）和 ASR-COMET（语义相似度）；转写协议指定中文、日文、韩文目标用 Qwen3-ASR，英文目标用 Whisper。0.6B 覆盖 RealSI 两向、ACL 60/60 英→中和 FLEURS 两个中英方向共五个子集，4B 再增加日文、韩文相关八个 FLEURS 方向，形成 10 个方向。主设置下 0.6B 用 \(m=1\)，4B 用 \(m=3\)；4B 在中英五个子集用最大概率取动作的读写策略，在日文、韩文八向用写阈值 \(τ=0.2\)，0.6B 的读写判据原文未另行说明。十方向宏平均先对每个方向计算指标再等权平均，分母是纳入系统的方向数，且只纳入在 10 个方向都测过的系统；它区别于把全部句对合成一个分母的池化。Seed LiveInterpret 2.0 只覆盖中英，因此不进入十向宏平均，其 FLEURS 质量分每参考句使用一条录音。

#### RealSI、ACL 与 FLEURS 质量

下表比较 RealSI 与 ACL 60/60 上六个系统的中英核心子集质量，列出 ASR-BLEU 与 ASR-COMET 两组越高越好的数值；数据集和方向各占独立列，同列内比较。Qwen3.8-LiveTranslate 在这一组采用实时声音克隆模式；其默认说话人检测阈值为 0.5、静音时长为 2,500 ms。

| System | RealSI en→zh ASR-BLEU | RealSI en→zh ASR-COMET | RealSI zh→en ASR-BLEU | RealSI zh→en ASR-COMET | ACL en→zh ASR-BLEU | ACL en→zh ASR-COMET |
| --- | --- | --- | --- | --- | --- | --- |
| LIVoice-Simul 0.6B | 23.90 | 0.7446 | 15.40 | 0.7142 | 40.22 | 0.7648 |
| LIVoice-Simul 4B | 27.13 | 0.7785 | 19.44 | 0.7475 | 43.08 | 0.8094 |
| SimulS2ST-Omni | 25.24 | 0.7126 | 20.44 | 0.7340 | 46.47 | 0.7670 |
| Qwen3.8-LiveTranslate | 25.69 | 0.7716 | 21.00 | 0.7774 | 44.21 | 0.8202 |
| GPT-Realtime-Translate | 23.13 | 0.7014 | 15.43 | 0.7229 | 34.01 | 0.7274 |
| Seed LiveInterpret 2.0 | 28.98 | 0.7769 | 22.38 | 0.7634 | 47.74 | 0.8041 |

逐列看，LIVoice-Simul 4B 在 RealSI 英→中的 ASR-COMET 以 0.7785 居首，同列 ASR-BLEU 27.13 低于 Seed LiveInterpret 2.0 的 28.98；在 ACL 英→中，它的 ASR-COMET 0.8094 排第二，低于 Qwen3.8-LiveTranslate 的 0.8202，在 RealSI 中→英则 0.7475 排第三，低于 Qwen3.8-LiveTranslate 与 Seed。ASR-BLEU 方面，Seed 在三个子集都最高；因此 4B 的强项是三个核心子集的语义质量进入前三，字面重叠分由 Seed 领先。规模从 0.6B 增到 4B 时，RealSI 英→中、RealSI 中→英和 ACL 英→中的 ASR-BLEU 分别提高 3.23、4.04、2.86 点，三个子集的 ASR-COMET 都提高。

下表把 FLEURS 的质量扩到全部 10 个方向，上半列出 ASR-BLEU，下半列出 ASR-COMET；两段共用同一组方向，仅指标不同。0.6B 只在中英两向有值，SimulS2ST-Omni 与 Seed 在日文、韩文相关方向用破折号表示未覆盖或未测，阅读宏平均时先看各系统的覆盖范围；两项指标均为越高越好。

| (a) ASR-BLEU ↑ Direction | LIVoice-Simul 0.6B 4B | SimulS2ST- Omni | Qwen3.8- LiveTranslate | GPT-Realtime- Translate | Seed LiveInterpret 2.0 |
| --- | --- | --- | --- | --- | --- |
| en→zh | 30.18 35.47 | 34.91 | 38.78 | 25.20 | 40.23 |
| zh→en | 14.35 17.85 | 16.33 | 23.86 | 16.97 | 22.41 |
| en→ja | — 25.39 | — | 26.39 | 16.64 | — |
| en→ko | — 23.40 | — | 23.13 | 11.68 | — |
| zh→ja | — 20.27 | — | 20.60 | 15.12 | — |
| zh→ko | — 16.86 | — | 17.99 | 10.31 | — |
| ja→zh | — 27.07 | — | 28.00 | 19.97 | — |
| ja→en | — 19.28 | — | 21.13 | 15.12 | — |
| ko→zh | — 27.90 | — | 31.31 | 21.23 | — |
| ko→en | — 18.25 | — | 23.89 | 17.86 | — |
| Ten-direction |  |  |  |  |  |
|  | — 23.17 | — | 25.51 | 17.01 | — |
| mean |  |  |  |  |  |
| (b) ASR-COMET ↑ |  |  |  |  |  |
|  | LIVoice-Simul | SimulS2ST- | Qwen3.8- | GPT-Realtime- | Seed |
| Direction |  | Omni | LiveTranslate | Translate | LiveInterpret 2.0 |
|  | 0.6B 4B |  |  |  |  |
| en→zh | 0.7591 0.8254 | 0.7789 | 0.8388 | 0.6429 | 0.8327 |
| zh→en | 0.7589 0.8123 | 0.7665 | 0.8492 | 0.7882 | 0.8338 |
| en→ja | — 0.8572 | — | 0.8871 | 0.7277 | — |
| en→ko | — 0.8640 | — | 0.8787 | 0.6666 | — |
| zh→ja | — 0.8570 | — | 0.8780 | 0.7596 | — |
| zh→ko | — 0.8474 | — | 0.8636 | 0.6930 | — |
| ja→zh | — 0.8224 | — | 0.8314 | 0.6963 | — |
| ja→en | — 0.8288 | — | 0.8493 | 0.7835 | — |
| ko→zh | — 0.8169 | — | 0.8331 | 0.6923 | — |
| ko→en | — 0.8245 | — | 0.8583 | 0.8008 | — |
| Ten-direction |  |  |  |  |  |
|  | — 0.8356 | — | 0.8568 | 0.7251 | — |
| mean |  |  |  |  |  |

十方向宏平均显示 4B 为 23.17 ASR-BLEU 和 0.8356 ASR-COMET，在同时覆盖十向的三个系统中均排第二，低于 Qwen3.8-LiveTranslate 的 25.51 与 0.8568，高于 GPT-Realtime-Translate 的 17.01 与 0.7251；4B 在十向均胜过 GPT-Realtime-Translate 的这两项指标。

日韩八向里，4B 只在英→韩的 ASR-BLEU 以 23.40 排第一，其余七向排第二，其中韩→英以 18.25 对 Qwen3.8-LiveTranslate 的 23.89 落后 5.64，ASR-COMET 则在八向都排第二。再看中英两向，4B 在六个系统中均排第三，低于 Qwen3.8-LiveTranslate 与 Seed；相对 0.6B，它的英→中、中→英 ASR-BLEU 分别增加 5.29 和 3.50 点，说明同族扩展带来一致增益，同时仍低于最强中英外部基线。

#### 十向结果的总览与适用条件

上方面板为 FLEURS 的质量与首音频，下方面板为 FluentS2STBench 的播放连续性 GAP（按目标语言汇总）；原图两部分来自不同基准。紫色为 4B；上面六个面板分别对中英两向与其余八向的方向级统计再平均，下面四个面板以目标语言为组等权汇总 FluentS2STBench 的 GAP。阅读时先看每个面板的分组条件，并注意 Seed LiveInterpret 2.0 只做中英，其两条方向值未进入目标语言均值。

![原论文 Figure 1：FLEURS results for LIVoice-Simul 4B (purple) and baselines.](/audio-research-portal/images/papers/2612.26159/figure-1-6e1f6ecc9defc5cc.png)

*论文图 1：LIVoice-Simul 4B 与各基线：上方面板为 FLEURS 十向质量与首音频时延，下方面板为 FluentS2STBench 按目标语言汇总的播放连续性 GAP（原论文 Figure 1）。*

在其余八向的聚合中，4B 的首音频低于 Qwen3.8-LiveTranslate 与 GPT-Realtime-Translate，ASR-COMET 低于 Qwen3.8-LiveTranslate 而高于 GPT-Realtime-Translate；中英聚合面板里 GPT-Realtime-Translate 的首音频更短，4B 在该组为 4.369 s。在下方 FluentS2STBench 的目标语言四组中，GPT-Realtime-Translate 的 GAP 均高于 4B；与 Qwen3.8-LiveTranslate 相比，4B 在中文、英文和日文目标组的 GAP 更高，只在韩文目标组略低。Seed 的两条中英值按图注单独排除。该图汇总方向统计的均值，方向级数值另见相应表格；原文未提供统计显著性检验。

### 起播、连续播放与音色韵律：快启动不等于少卡顿

#### 起播、滞后与完成偏移

时延使用句级中位数，三个量分别是首音频时延（首段译文语音相对源起点的开始时间）、词首时间戳长度自适应平均滞后（LAAL-BOW，播放相对源时间线的持续滞后）和完成偏移（末段译文相对源结束的结束时间）。0.6B 的本地时延计入在线逐块声码计算，4B 把整句声码时间按词元数分摊到各段；Qwen3.8-LiveTranslate、GPT-Realtime-Translate 等应用程序接口基线则含网络和服务器时间，且两者首音频取首个保留音频包相对源起点的时间而排除前导噪声包。这一口径差异是跨系统比较时必须保留的前提。

下表列出五个共享中英子集在六个系统上的首音频、LAAL-BOW 和完成偏移，每格按斜线顺序给出三值且单位均为秒；数值越低越有利，三项分别判断。每个数据集或方向占三行单元格组，分别给出三个句子级中位数，应逐子集比较。

| Dataset / direction | LIVoice-Simul 0.6B | 4B | SimulS2ST- Omni | Qwen3.8- LiveTranslate | GPT-Realtime- Translate | Seed LiveInterpret 2.0 |
| --- | --- | --- | --- | --- | --- | --- |
|  | 1.333 | 2.487 | 3.531 | 4.420 | 2.428 | 2.798 |
| RealSI en→zh | 2.258 | 3.144 | 3.780 | 4.521 | 2.924 | 2.644 |
|  | 3.407 | 3.895 | 4.350 | 6.231 | 4.312 | 2.556 |
|  | 1.376 | 2.522 | 3.622 | 4.099 | 2.460 | 2.572 |
| RealSI zh→en | 2.378 | 2.984 | 3.737 | 4.459 | 2.812 | 2.511 |
|  | 3.846 | 3.972 | 4.447 | 6.253 | 3.627 | 2.601 |
|  | 1.282 | 2.425 | 3.450 | 4.481 | 2.464 | 2.758 |
| ACL en→zh | 2.145 | 2.951 | 3.725 | 4.452 | 2.778 | 2.818 |
|  | 2.858 | 3.421 | 4.199 | 5.422 | 3.472 | 2.698 |
|  | 2.075 | 4.221 | 3.494 | 5.344 | 3.329 | 4.446 |
| FLEURS en→zh | 3.011 | 4.028 | 4.084 | 5.335 | 3.764 | 4.180 |
|  | 3.175 | 3.767 | 3.729 | 5.361 | 3.728 | 3.849 |
|  | 3.196 | 4.516 | 5.427 | 5.455 | 4.412 | 5.169 |
| FLEURS zh→en | 4.143 | 4.406 | 6.199 | 5.194 | 3.785 | 4.184 |
|  | 4.466 | 3.269 | 6.434 | 4.435 | 2.439 | 2.667 |

在五个中英子集上，0.6B 的首音频中位数是六个系统中最低：RealSI 英→中 1.333 s、RealSI 中→英 1.376 s、ACL 英→中 1.282 s、FLEURS 英→中 2.075 s、FLEURS 中→英 3.196 s；它的 LAAL-BOW 在其中四个子集最低，范围为 2.145–3.011 s，例外是 FLEURS 中→英，由 GPT-Realtime-Translate 的 3.785 s 低于 0.6B 的 4.143 s。4B 在主设置 \(m=3\) 下的 RealSI 与 ACL 首音频为 2.425–2.522 s；它虽比 0.6B 慢起播，却把 FLEURS 中→英的完成偏移从 0.6B 的 4.466 s 降到 3.269 s。

日文、韩文相关八向只比较同样覆盖这些方向的 LIVoice-Simul 4B、Qwen3.8-LiveTranslate 和 GPT-Realtime-Translate，比较范围限定为这三个系统。下表每格仍按首音频、LAAL-BOW、完成偏移的斜线顺序给出三个句级中位数，单位都是秒，三个量都是越低越好；方向之间的源语和目标语不同，应看行内比较。

| Direction | LIVoice-Simul 4B | Qwen3.8-LiveTranslate | GPT-Realtime-Translate |
| --- | --- | --- | --- |
| en→ja | 2.800 / 4.480 / 5.275 | 5.532 / 5.867 / 8.235 | 5.299 / 5.848 / 7.380 |
| en→ko | 4.723 / 5.163 / 5.353 | 5.418 / 5.641 / 6.763 | 5.145 / 5.713 / 6.498 |
| zh→ja | 4.368 / 4.401 / 3.557 | 5.535 / 5.559 / 6.306 | 5.529 / 5.164 / 4.718 |
| zh→ko | 4.792 / 4.829 / 3.554 | 5.877 / 5.414 / 4.566 | 5.205 / 4.661 / 3.763 |
| ja→zh | 6.141 / 4.878 / 2.181 | 6.878 / 5.783 / 3.663 | 7.445 / 7.396 / 5.855 |
| ja→en | 6.881 / 6.432 / 3.953 | 7.031 / 6.283 / 4.391 | 6.854 / 6.655 / 5.078 |
| ko→zh | 4.351 / 3.822 / 1.320 | 6.212 / 5.259 / 3.309 | 6.208 / 6.159 / 3.833 |
| ko→en | 4.407 / 4.321 / 2.315 | 6.434 / 5.800 / 4.002 | 7.239 / 7.419 / 6.656 |

逐向比较，4B 的首音频中位数在七个子集最低，唯一例外是日→英：4B 为 6.881 s，而 GPT-Realtime-Translate 为 6.854 s；它的 LAAL-BOW 在 6 个方向最低，完成偏移则 8 个方向全部最低。韩→中这一行可作完整例子：4B 的首音频、LAAL-BOW、完成偏移分别为 4.351、3.822、1.320 s，三值都低于同行的两个外部系统；完成偏移更低表示较早在源结束后收尾，仍需与前面的积压和停滞指标合并看。

#### 播放连续性的池化计算

GAP 先用语音活动检测找出播放时间线内部停顿，包含译文分段之间的等待，再排除开头等待与尾部静音，并把停顿对到目标转写以确定句法位置。每个停顿的容忍度为词内 0.15 s、紧连句法单元内 0.30 s、短语或从句边界 0.50 s、句间 1.00 s；对有效话语集合 \(V\)、话语 \(i\) 的第 \(j\) 个停顿 \(p_{ij}\)、其容忍度 \(τ_{ij}\) 和非空白字符数 \(N_i\)，GAP 等于 \(100∑_{i∈V}∑_j max(0,p_{ij}−τ_{ij})/∑_{i∈V}N_i\)。这里 \(p_{ij}\) 与 \(τ_{ij}\) 都是秒，\(N_i\) 是字符计数的分母，\(V\) 只含语音与停顿测量有效的话语。

按这个定义算一步：一个 0.80 s 的停顿若落在词内，对 0.15 s 容忍度贡献 0.65 s；若在同一话语中位于从句边界，则对 0.50 s 只贡献 0.30 s；若位于两句之间，对 1.00 s 容忍度贡献 0，恰好等于容忍度时超额量为 0。于是子集内把所有有效话语的超额静音相加，再除以这些话语的非空白字符总数并乘 100，得到每 100 个非空白字符的超额静音秒数；没有超额静音的话语仍进入分母。这里采用字符加权池化，区别于先按话语算分再平均。

下表给出 FluentS2STBench 的 13 个子集在 0.6B、4B 和各外部系统上的 GAP，单位为每 100 个非空白字符的超额静音秒数；RealSI 与 ACL 提供三个中英子集，FLEURS 再扩到十向。所有行的方向都是越低越好，破折号表示方向不支持或未测。

| Dataset / direction | 0.6B | LIVoice-Simul 4B | SimulS2ST- Omni | Qwen3.8- LiveTranslate | GPT-Realtime- Translate | Seed LiveInterpret 2.0 |
| --- | --- | --- | --- | --- | --- | --- |
| RealSI en→zh | 3.4155 | 2.8562 | 3.7166 | 1.5011 | 4.1300 | 3.6690 |
| RealSI zh→en | 1.9268 | 1.0283 | 1.5789 | 0.7452 | 1.6200 | 1.8555 |
| ACL en→zh | 3.8957 | 3.7804 | 5.3504 | 2.2796 | 4.3100 | 4.3028 |
| FLEURS en→zh | 3.2787 | 2.5975 | 4.1969 | 1.0732 | 4.6302 | 2.4967 |
| FLEURS zh→en | 1.8067 | 0.6876 | 0.9584 | 0.3572 | 1.2656 | 0.7761 |
| FLEURS en→ja | — | 1.9570 | — | 1.0166 | 6.1409 | — |
| FLEURS en→ko | — | 1.4324 | — | 1.5538 | 7.4358 | — |
| FLEURS zh→ja | — | 1.4843 | — | 1.3843 | 3.7010 | — |
| FLEURS zh→ko | — | 1.4946 | — | 1.5153 | 4.1685 | — |
| FLEURS ja→zh | — | 3.5877 | — | 2.3027 | 8.5115 | — |
| FLEURS ja→en | — | 0.7584 | — | 0.5423 | 2.7723 | — |
| FLEURS ko→zh | — | 2.9375 | — | 2.7295 | 8.0358 | — |
| FLEURS ko→en | — | 1.1443 | — | 0.5618 | 3.5447 | — |

逐格核对，4B 在 13 个子集中有 12 个排第一或第二；它只在 FLEURS 英→中为第三，2.5975 高于 Qwen3.8-LiveTranslate 的 1.0732 和 Seed LiveInterpret 2.0 的 2.4967。4B 在英→韩与中→韩分别以 1.4324 和 1.4946 排在所有可测系统之前，取得两次第一；同时 Qwen3.8-LiveTranslate 在多数中英及其他方向仍有更低 GAP。另一个关键对照是 FLEURS 中→英：0.6B 比 4B 更早出首音，3.196 s 对 4.516 s，但 4B 的 GAP 0.6876 低于 0.6B 的 1.8067，可见快起播与少卡顿可以分离。

#### 源说话人音色与韵律保留

声学保真只在 RealSI 与 ACL 三个子集上测，生成片段会拼接而不保留播放等待间隔，以把语音质量与 GAP 分开。说话人相似度（SIM-o）将源语音和生成语音转为 16 kHz 单声道，取各录音至多前 30 s，用 WavLM base-plus-sv 提取说话人嵌入后计算余弦相似度，越高越接近源音色。自动韵律一致性协议（AutoPCP）差值用 AutoPCP-multilingual-v2 在 XLSR-53 第九层取源与输出的对称韵律一致性 \(C(x,y)\)，再减去一个来自同数据集不同说话人的固定错配源 \(x_{π(i)}\)：\(ΔAutoPCP=(1/N)∑_{i=1}^{N}[C(x_i,y_i)−C(x_{π(i)},y_i)]\)。\(π(i)\) 选择错配源，\(N\) 是有效对数，正值越高表示相对错配控制保留的跨语种韵律越多。两者都是神经或嵌入代理指标，人工听测仍待补充。

下表在三个子集上比较 4B 与三个外部系统的 SIM-o 和 AutoPCP 差值，两项都越高越好；Qwen3.8-LiveTranslate 与 Seed 的声学分在声音克隆模式下测量。每个指标列都只与同一子集、同一列的其他系统比较，余弦相似度与韵律差值各有量纲。这些数值尚无配套人工听众数或置信区间，目前说明的是模型代理分数。

| System | RealSI en→zh SIM-o ↑ | RealSI en→zh AutoPCP ∆↑ | RealSI zh→en SIM-o ↑ | RealSI zh→en AutoPCP ∆↑ | ACL en→zh SIM-o ↑ | ACL en→zh AutoPCP ∆↑ |
| --- | --- | --- | --- | --- | --- | --- |
| LIVoice-Simul 4B | 0.790 | 0.594 | 0.853 | 0.549 | 0.946 | 0.631 |
| Qwen3.8-LiveTranslate | 0.727 | 0.462 | 0.860 | 0.548 | 0.924 | 0.470 |
| GPT-Realtime-Translate | 0.730 | 0.255 | 0.657 | 0.100 | 0.857 | 0.206 |
| Seed LiveInterpret 2.0 | 0.812 | 0.582 | 0.854 | 0.523 | 0.934 | 0.627 |

逐列核对显示，4B 的 AutoPCP 差值在三个子集都最高：RealSI 英→中为 0.594、RealSI 中→英 0.549、ACL 英→中 0.631；其中 RealSI 中→英与 Qwen3.8-LiveTranslate 的 0.548 几乎持平，ACL 与 Seed LiveInterpret 2.0 的 0.627 仅差 0.004，差距很小。SIM-o 方面，4B 在 ACL 英→中以 0.946 最高，在 RealSI 英→中为 0.790 排第二，低于 Seed 的 0.812；在 RealSI 中→英为 0.853 排第三，低于 Qwen3.8-LiveTranslate 的 0.860 与 Seed 的 0.854。因此证据支持的是相对错配控制的韵律保留与部分子集音色接近，全部声学指标由不同系统分别领先，人工听测结论仍有待补充。

### 输入块与写阈值：不重训时的连续性和时延权衡

#### 输入块倍数

在固定 LIVoice-Simul 4B 权重和最大概率读写决策时，改变输入块倍数 \(m\) 取 1、2、3，会把决策步长分别设为 640、1,280、1,920 ms；这组消融覆盖 RealSI 两向、ACL 一向以及日文、韩文相关八个 FLEURS 向，共 11 个子集，范围限于这些方向。原文报告十一子集内 ASR-BLEU 的跨块长极差为 0.13–1.19 分，说明块长对字面翻译分数的影响有限，同时 GAP 的变化依方向而异。

下图按 11 个子集画出 GAP 随 \(m\) 变化的折线，横轴只有 1、2、3 三档；各面板纵轴各自缩放，比较应看同一面板内的走势。图对应固定 4B 权重与最大概率动作的条件，不包含写阈值的变化，曲线上升表示超额静音增加，下降表示减少。

![原论文 Figure 6：GAP versus input chunk multiplier m under the settings in Figure 5.](/audio-research-portal/images/papers/2612.26159/figure-5-bd9313a408720f7a.png)

*论文图 5：4B 的 GAP 随输入块倍数 m=1、2、3 的变化：各子图纵轴独立，方向效应并不一致（原论文 Figure 6）。*

方向效应并不一致：在 RealSI 两向与 ACL 英→中三个子集，\(m\) 从 1 增到 3 总体降低 GAP；在 FLEURS 则有的改善、有的恶化或非单调。原文给出的两个对照是韩→中的 GAP 从 4.8069 降到 4.4370，而英→日的 GAP 从 0.5406 升到 1.2717；面板（d）对应英→日上行，面板（k）对应韩→中下行，其他面板还可见如英→韩在中间档较高、日→英在中间档较低后回升的变化。因此块长对连续性的作用依方向而异。结合 ASR-BLEU 极差，作者最终给 4B 取 \(m=3\)、低时延的 0.6B 取 \(m=1\)，这是运行点选择，两规模权重各自独立。

#### 写阈值

第二组消融固定 4B 与 \(m=3\)，只改读写策略，在日文、韩文八向 FLEURS 上比较最大概率策略与两个写阈值。每步先算归一化提交概率 \(q_t=p_t(WRITE)/[p_t(WRITE)+p_t(WAIT)]\)，当 \(q_t≥τ\) 时提交，等号时同样提交；否则等待。对称边界在 \(q_t=0.5\)，较小的 τ 会令满足提交条件的步更多、通常更早提交。这里 \(p_t\) 是当步控制概率，\(q_t\) 无量纲，τ 也无量纲；权重不变，改动只发生在解码判据。

下图三面板从左到右分别给 3 种策略的 ASR-BLEU、ASR-COMET 和首音频时延，柱子依次为最大概率、\(τ=0.3\)、\(τ=0.2\)；前两面板越高越好，第三面板越低越好。三组数值都是日文、韩文八向上先取方向级统计再求均值，分母是 8 个方向。

![原论文 Figure 7：Translation quality and first-audio latency under three read/write policies with fixed…](/audio-research-portal/images/papers/2612.26159/figure-6-f7e4e2654cf002a2.png)

*论文图 6：固定 4B 与 m=3 时，最大概率、τ=0.3 和 τ=0.2 三种读写策略的 ASR-BLEU、ASR-COMET 与首音频时延（原论文 Figure 7）。*

3 种策略的平均 ASR-BLEU 分别为 23.51、23.00、22.30，ASR-COMET 为 0.8494、0.8453、0.8398，方向级首音频中位数均值为 8.010、5.880、4.808 s。取 \(τ=0.2\) 相对最大概率策略把首音频降低 3.202 s，即 40.0%，代价是 ASR-BLEU 与 ASR-COMET 下降；相对 \(τ=0.3\) 还再降 1.073 s，即 18.2%，再付出 0.70 ASR-BLEU 与 0.0055 ASR-COMET 的代价。逐方向看，\(τ=0.2\) 相对最大概率策略的首音频降幅为 3.1%–61.3%、LAAL-BOW 降幅为 13.3%–52.8%，例如英→日首音频从 7.234 s 降到 2.800 s；作者据此为八向采用 \(τ=0.2\)。这两项降幅均按相对百分比表述，原文未报告显著性检验。

### 结论的前提：自动指标、离线条件与未量化开销

#### 指标、语序与评测边界

整体证据支持的是机制上的解耦带来不同运行点：0.6B 以短块换取更快起播，4B 以较大输入块、写阈值和桥与声学设计换取更高质量与较少超额停顿，而 Qwen3.8-LiveTranslate 在多数翻译方向及多个 GAP 组仍更强。因此结论限定在指定数据集、方向、读写策略和时延口径下的系统间观察。

GAP 只测停顿的时间与相对转写位置，VAD 与转写对齐误差、跨语言句法位置差异以及听者实际感知是否一致，都还需要人工实验验证；原文明确指出需要听众研究。ASR-BLEU 与 ASR-COMET 依赖指定转写器和参考文本，SIM-o 与 AutoPCP 差值是说话人嵌入和韵律模型代理，人工平均意见分或 ABX 听测尚未纳入。实验未报告方差、置信区间、显著性检验或多次运行波动，覆盖范围为当前给定条件；更噪环境与更多语系留待未来工作。早提交在动词或语法标记后到时仍会压缩翻译准确性，这是源语序与提交策略的结构性约束；GAP 改善也需与质量变化合并判断。

#### 部署、公开状态与复现边界

部署方面，原文未披露训练或推理硬件、总耗时、显存、吞吐和实时因子（RTF）；RelayCache 虽定性约束 4B 长流缓存，但会从缓存和循环状态中丢弃过旧内部历史，其切换对质量与稳定性的影响未量化，0.6B 采用原生缓存。写阈值与时延缩短是固定权重下的运行选择，通用部署仍需按场景调参。

复现边界要把代码、权重、数据和可直接运行系统分开。论文声明发布 0.6B 与 4B 权重及流式推理代码，并列出 GitHub 仓库和 Hugging Face 的 4B 页面；来源清单中的这两个链接记为第三方且当前可达，作者资源归属与训练数据公开情况仍需另行确认。所给材料未给出仓库说明文档、评测脚本或可直接运行的覆盖范围，链接存在与全流程复现之间仍有距离。0.6B 的单独权重页面未列出；独立重训还缺优化器、学习率、批大小、层宽、LoRA 秩与码本规模等关键设置。因此当前证据最稳妥的复现目标是核对论文所述权重下的流式推理要点，训练曲线、硬件开销和长会话缓存收益仍需额外材料。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：离线多语种 TTS 音频统一为 16 kHz 单声道，并编码为 25 Hz 单码本有限标量量化语音单元；在线输入为 640 ms 基础块，决策步长为 640 乘 m ms，m 取 1、2、3，即 640 ms、1,280 ms、1,920 ms，主结果中 0.6B 用 m=1、4B 用 m=3。码率、额外前瞻窗口、输出采样率与实时因子原文未披露；说话人相似度评测音频转为 16 kHz 单声道并取每段至多前 30 s。
- **训练与评测数据**：训练覆盖中文、英文、日文、韩文十个方向：多语种 TTS 约 191,000 小时，离线语音到文本翻译约 170,000 小时，离线语音到语音翻译约 154,000 小时、88,000,000 句对，其中日文与韩文八个方向占 72%、中英占 28%，流式轨迹约 16,000 小时、10,100,000 句对，并含同语种配对和纯噪声空翻译样本。0.6B 使用中英子集，4B 使用全部十向。评测包含 RealSI、ACL 60/60 和 FLEURS；原文未报告方差或置信区间。
- **算力与训练耗时**：原文未披露训练或推理所用 GPU、TPU 的数量与型号，也未给出训练步数和耗时；只说明 0.6B 时延计入在线逐块声码计算，4B 将整句声码时间按词元数分摊到各段，应用程序接口基线时延则包含网络与服务器开销。
- **核心超参数与配置**：两规模采用五阶段课程；全程冻结 Voxtral Realtime 编码器、发声器词嵌入表与 Fun-CosyVoice 3 后端，第五阶段冻结音频投影器和骨干权重，只训练思考器与发声器的 LoRA、门控桥及控制词元嵌入。主推理中 0.6B 用块倍数 1、4B 用块倍数 3；4B 在中英五个子集用最大概率动作，在日文、韩文八向用写阈值 0.2，归一化提交概率大于或等于阈值时提交，否则等待。优化器、学习率、批大小、层宽、LoRA 秩与码本规模原文未披露。
- **推理速度与部署开销**：模型名只反映思考器参数量：0.6B 与 4B 的发声器分别约为 0.1B 和 0.6B，总参数量与可训练参数量原文未披露。0.6B 在五个中英子集的首音频中位数最低，范围为 1.282–3.196 s；4B 在日文、韩文八向的七个方向首音频最低、八个方向完成偏移最低，并可在不重训下把八向方向级首音频中位数均值从 8.010 s 降到 4.808 s。RelayCache 只用于 4B 的混合注意力思考器以约束长流缓存；显存、吞吐、实时因子与完整单条推理硬件时延原文未披露。
- **开源产物与协议状态**：论文声明发布 0.6B 与 4B 权重及流式推理代码，并列出 GitHub 仓库和 Hugging Face 的 4B 页面；所给材料未说明训练数据是否公开，也未给出仓库说明文档、评测脚本或可直接运行环境的覆盖范围，0.6B 的单独权重页面未列出。
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.26159v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在公开 RealSI、ACL、FLEURS 多子集比较强商业基线，4B 的 GAP 在 13 个子集中 12 个列第一或第二，并在 en→ko 与 zh→ko 取得最低值。

- 核心优势：针对不可撤回提交与跨提交韵律中断，给出提交掩码门控桥、多短语连续合成和五阶段课程等可核验的 Thinker–Talker 机制。

- 核心优势：固定 4B 权重与 m=3 的八向实验显示，τ=0.2 将方向级首音频中位数均值从 8.010 s 降至 4.808 s，同时 ASR-BLEU 从 23.51 降至 22.30，展示明确折中。

- 主要短板：门控桥、提交掩码、五阶段课程和多短语连续合成均无去除单个组件的训练消融，且 0.6B 与 4B 同时改变骨干、规模、语言和块倍率，无法把收益唯一归因。

- 主要短板：4B 未在质量主指标全面领先：Qwen 在全部十向 ASR-COMET 最高，两个中英 FLEURS 质量列第三，ko→en 的 ASR-BLEU 为 18.25 对 23.89；同时 GAP、SIM-o 与 AutoPCP 缺真人盲测、区间估计或稳定性检验。

- 主要短板：时序混合本地计算感知中位数与含网络服务器时延的 API 测量，4B 将句级声码时间按词元分摊，且缺统一硬件 RTF、RelayCache 长会话、队列欠载和切换开销实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
