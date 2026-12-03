---
title: "TranscribePsy-250M: Pareto-Optimal Multilingual Speech Recognition for On-Device Use"
date: 2026-12-02
draft: false
tags: [语音识别, 知识蒸馏, 模型量化, 端侧运行]
categories: [论文速递]
description: "针对端侧多语识别在小体积下英语与非英语难以兼顾的问题，本文用教师剪枝初始化加对数几率蒸馏与语言路由适配器训练出 254M 参数双检查点家族，在开放榜单与 6 部手机上取得同体积最低 WER 与 0.026 至 0.075 的 RTF，代价是英语短语音仍落后教师且仅支持欧洲语言。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01891"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "小体积多语识别如何在手机上兼顾精度与速度"
paper_digest_original_title: "TranscribePsy-250M: Pareto-Optimal Multilingual Speech Recognition for On-Device Use"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01891v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01891v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01891v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"setting","id":"setting.on-device","label":"端侧运行"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对端侧多语识别在小体积下英语与非英语难以兼顾的问题，本文用教师剪枝初始化加对数几率蒸馏与语言路由适配器训练出 254M 参数双检查点家族，在开放榜单与 6 部手机上取得同体积最低 WER 与 0.026 至 0.075 的 RTF，代价是英语短语音仍落后教师且仅支持欧洲语言。"
paper_digest_reader_sections: [{"heading":"端侧小模型为何在英语与多语之间难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"家族全景：两次独立训练与三类部署形态","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"剪枝初始化与对数几率蒸馏如何保留教师表示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"端侧执行路径：量化封装与分段解码","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"精度结论：在同体积内最低，多语逼近教师","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"手机 CPU 效率：在 6 部手机上均为最低耗时与内存","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界与选型：何时用 GGUF，何时用 Core ML","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianchi Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Nicholas Moratelli"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mohammadreza Zolfaghari"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Khurram Azeem Hashmi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Rishabh Jain"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Louis Lu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chang Dae Park"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Pengfei Wei"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Amril Nazir"}]
paper_digest_abstract_sha256: "23c092ee5da756fcc88c7152f73252f9cfe97f2d814f6256e33245cfe1d60541"
paper_digest_sidecars: {"citation.bib":{"sha256":"d7db55257ef637ab4a6ea8572ecff277deb84ede4ffec5efceb5ee691348e1a1","url":"/audio-research-portal/client/papers/2026-12-02/2612-01891/citation.bib"},"citation.json":{"sha256":"884a9e935aff43e6de1b5ba61ded696632ed48cf803e17f22c0589db2de0a20a","url":"/audio-research-portal/client/papers/2026-12-02/2612-01891/citation.json"},"citation.ris":{"sha256":"6a4615df5507e22c5c5d703c4c5b50c2b198b57662dcc9c795aa1db3f58f2f5f","url":"/audio-research-portal/client/papers/2026-12-02/2612-01891/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e35e48fde9372d2f87e332a8a6be66fbeb0ab0fe4cebd0bb20453f96bd8c670c","url":"/audio-research-portal/client/papers/2026-12-02/2612-01891/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7b5b6daf85290d21a313b5bd70cdfd2e6b3a7477e54f082053aeeb4b2f7efeba"
paper_digest_api_reader_plan_sha256: "adfa89760c40c6df8d6b347fc62218583303d9c772efb9f8d58055f571de3ffa"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2598866abc89c14851be509cb1ec79504ea7e49151c75e8d3006b71da09a18b1"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "c1aba3e4822c0e2d23caaea816750572b4211b06950a70dc4fda412e33b9b502"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cf83fb2cee5cb29d48a7871ee728a8c4940f4aa6cd89bd63e7f8ecb0cb0a030d"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "63659b041b90ae8ac569d504e4dec0c55ee9574aea3df248d21d1d09f00487d4"
paper_digest_api_reader_resource_count: 12
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 小体积多语识别如何在手机上兼顾精度与速度

> 英文题目：*[TranscribePsy-250M: Pareto-Optimal Multilingual Speech Recognition for On-Device Use](https://arxiv.org/abs/2612.01891v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 6.1/10 | 技术严谨 7.1/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Tianchi Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Nicholas Moratelli：机构信息未能在本次解析中与作者逐人可靠绑定
- Mohammadreza Zolfaghari：机构信息未能在本次解析中与作者逐人可靠绑定
- Khurram Azeem Hashmi：机构信息未能在本次解析中与作者逐人可靠绑定
- Rishabh Jain：机构信息未能在本次解析中与作者逐人可靠绑定
- Louis Lu：机构信息未能在本次解析中与作者逐人可靠绑定
- Chang Dae Park：机构信息未能在本次解析中与作者逐人可靠绑定
- Pengfei Wei：机构信息未能在本次解析中与作者逐人可靠绑定
- Amril Nazir：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 输入为覆盖 25 种欧洲语言的连续语音录音，输出为对应语言的文字转写，评测以词错率（word error rate, WER，越低越好 ↓）为准。手机内存与算力远小于 GPU 服务器且与其它应用共享，苹果神经网络引擎（Apple Neural Engine, ANE）虽快但只接受固定形状输入与 Core ML 专用格式。同尺寸小模型精度损失明显，在 8 种语言的 Multilingual LibriSpeech（MLS）上，Whisper-small 的 WER 为 11.51%，而 Whisper-medium 为 7.76%。多语言学生同时学习英语与非英语时存在拉扯，先前特征蒸馏更新共享编码器会降低非英语 WER 却抬高英语 WER。

**核心思路与方法架构：** 与最接近基线 Parakeet-TDT-0.6B-v3 相比，实质增量是把 627M 参数、维度 1024 的 FastConformer-TDT 教师经结构化剪枝得到保留 24 层、维度降为 640、约 254M 参数的学生并做蒸馏，保留编码器加同时预测词元与时长的 TDT 解码器。一段 15 s 语音先经梅尔前端得到 1500 帧梅尔特征，再经编码器得到约 188 帧编码表示，每帧 80 ms，再由 TDT 解码器一次解码得到转写。训练含结构化剪枝初始化、对数几率（logit）蒸馏加监督 transducer 损失，仅 25 语言版增加受限适配器特征蒸馏（Confined-Adapter Feature distillation, CAFE），在第 3、7、11、15、19、23 层插入秩 64 残差瓶颈适配器，只对非英语启用，基于中心核对齐（Centered Kernel Alignment, CKA）的特征损失经停止梯度只更新适配器，另有可选语言门在语种未知时按句选路。每个检查点再转出 8 位 Q8_0 GGUF 与 6 位调色板化 Core ML 两套端侧构建，GGUF 跑手机 CPU，Core ML 把编码器与解码器放 ANE 而梅尔前端留 CPU。

**关键实验与核心代价：** 在 Open ASR Leaderboard 英短句与多语言均值上，25 语言版 WER 为 8.02%，低于同尺寸对照 OWSM v4 small 的 9.72%。在 MLS-8 均值上，25 语言版为 6.58%，低于 Whisper-small 的 11.51% 与 976M 参数 omniASR-CTC-1B v2 的 7.71%。在 24 语言 Common Voice v25 均值上，25 语言版为 21.56%，低于 omniASR-CTC-300M v2 的 32.23%。8 语言版在 Open ASR 上为 7.50%，在 MLS-8 上为 5.87%，在官方 2026 年 10 月 6 语言多语言轨道上为 6.52%，低于 25 语言版的 7.48%。6 款手机 CPU 上两套 GGUF 的实时系数（real-time factor, RTF，越低越好 ↓）为 0.026 至 0.075，延迟与内存均低于其余 6 套 8 位系统。ANE 上 160 句的 RTF 比对照 Voz 低 1.22 倍至 1.33 倍，583.25 s 会话录音上低 1.42 倍至 1.48 倍，模型大小为 212 MB 对 488.8 MB。全文以 WER 为准，未做主观听测。代价集中在英语短句，25 语言版英语短句均值为 9.03%，高于教师的 6.83%，SPGISpeech 上差距与训练去掉 Fisher 与 YouTube-Commons 有关。

**适用边界与深读导览：** 结论仅在所覆盖欧洲语言、完整句转写与分窗转写条件下成立，不支持流式识别与未覆盖语种，长录音需分窗且 25% 重叠是推荐折中。ANE 构建冷启动为 12 s 至 14 s 量级，远长于 GGUF 的 0.2 s 量级，单次请求与常驻加载应选不同构建。公式含义、适配器与门控分工、双分支平均策略以及窗口与 ANE 消融可查下文方法概述和架构、核心创新点与实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/tether-ai-research/qvac-transcribepsy> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU-gguf> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU-coreml> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU-sub> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU-sub-gguf> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/qvac/TranscribePsy-250M-EU-sub-coreml> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/collections/qvac/transcribepsy> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/hf-audio/open_asr_leaderboard> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/tetherto/qvac-fabric-speech.cpp> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small-q8_0.bin> → <https://us.aws.cdn.hf.co/xet-bridge-us/641ab5d15d107c5c5f346372/53268772a59b455b5582e60c9330689fe313317bdff7f38d5df9a9190f2dc598?response-content-disposition=inline%3B+filename*%3DUTF-8%27%27ggml-small-q8_0.bin%3B+filename%3D%22ggml-small-q8_0.bin%22%3B&user_id=public&xip=845WoCa3Vn4&X-Xet-Cas-Uid=public&response-content-type=application%2Foctet-stream&Expires=1796246087&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly91cy5hd3MuY2RuLmhmLmNvL3hldC1icmlkZ2UtdXMvNjQxYWI1ZDE1ZDEwN2M1YzVmMzQ2MzcyLzUzMjY4NzcyYTU5YjQ1NWI1NTgyZTYwYzkzMzA2ODlmZTMxMzMxN2JkZmY3ZjM4ZDVkZjlhOTE5MGYyZGM1OThcXD9yZXNwb25zZS1jb250ZW50LWRpc3Bvc2l0aW9uPWlubGluZSUzQitmaWxlbmFtZSUyQSUzRFVURi04JTI3JTI3Z2dtbC1zbWFsbC1xOF8wLmJpbiUzQitmaWxlbmFtZSUzRCUyMmdnbWwtc21hbGwtcThfMC5iaW4lMjIlM0ImdXNlcl9pZD1wdWJsaWMmeGlwPTg0NVdvQ2EzVm40JlgtWGV0LUNhcy1VaWQ9cHVibGljJnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1hcHBsaWNhdGlvbiUyRm9jdGV0LXN0cmVhbSIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiRXBvY2hUaW1lIjoxNzk2MjQ2MDg3fX19XX0_&Signature=MEUCIQDu-Y5I0CG4jaFuZdfOoDU4z8X3JH-8cm7VS6kl0hLGWwIgczjoZ09AYqOVUp5ukeQMmSsrdB-AjalrWI6T45WXttg_&Key-Pair-Id=01KXEF4KZ1B6FV465MAWR4M21F&Hash-Algorithm=SHA256> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-medium-q8_0.bin> → <https://us.aws.cdn.hf.co/xet-bridge-us/641ab5d15d107c5c5f346372/c8116b244ec4960951435c4a244acdaee9efec098f3c7ca763a13762e66f7351?xip=845WoCa3Vn4&response-content-disposition=inline%3B+filename*%3DUTF-8%27%27ggml-medium-q8_0.bin%3B+filename%3D%22ggml-medium-q8_0.bin%22%3B&response-content-type=application%2Foctet-stream&X-Xet-Cas-Uid=public&user_id=public&Expires=1796246088&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly91cy5hd3MuY2RuLmhmLmNvL3hldC1icmlkZ2UtdXMvNjQxYWI1ZDE1ZDEwN2M1YzVmMzQ2MzcyL2M4MTE2YjI0NGVjNDk2MDk1MTQzNWM0YTI0NGFjZGFlZTllZmVjMDk4ZjNjN2NhNzYzYTEzNzYyZTY2ZjczNTFcXD94aXA9ODQ1V29DYTNWbjQmcmVzcG9uc2UtY29udGVudC1kaXNwb3NpdGlvbj1pbmxpbmUlM0IrZmlsZW5hbWUlMkElM0RVVEYtOCUyNyUyN2dnbWwtbWVkaXVtLXE4XzAuYmluJTNCK2ZpbGVuYW1lJTNEJTIyZ2dtbC1tZWRpdW0tcThfMC5iaW4lMjIlM0ImcmVzcG9uc2UtY29udGVudC10eXBlPWFwcGxpY2F0aW9uJTJGb2N0ZXQtc3RyZWFtJlgtWGV0LUNhcy1VaWQ9cHVibGljJnVzZXJfaWQ9cHVibGljIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJFcG9jaFRpbWUiOjE3OTYyNDYwODh9fX1dfQ__&Signature=MEQCIH9cfsBXBoG-uIO5qUZq7sSUd%7E5WPsVQ8D653PRVEjlJAiAKwGed13Yyh6qFVBRQ8YxKcfiyfEp%7E5pPO31kFmlY%7EPw__&Key-Pair-Id=01KXEF4KZ1B6FV465MAWR4M21F&Hash-Algorithm=SHA256> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 端侧小模型为何在英语与多语之间难以兼得

许多语音应用要求识别直接在手机上完成。语音备忘、听写、会议记录与字幕常含个人数据或商业秘密，不宜离开本机。缺少稳定网络时，端侧是唯一可用选择。智能眼镜与机器人等实时交互还要求低延迟、节省算力与减少上行带宽。在这些系统中，识别常是第一步，先把语音转成文字，再交给视觉语言模型或翻译模型继续执行任务，并可能以合成语音回应。端侧识别因此既服务于完全端侧智能，也服务于端云分工，需要兼顾隐私、可用性与响应速度。

手机内存与算力远小于服务器，还要与其他应用共享。苹果神经网络加速部件能比通用处理器快数倍，但只接受固定形状输入与专用格式。小体积开源模型虽能装入手机，精度常明显落后于同系列大模型。在 8 种语言的朗读测试集上，某小模型词错率为 11.51%，而同系列中模型为 7.76%。另一组轻量与大模型对比为 11.89% 对 7.71%。这种差距在多语场景下更大，英语与非英语之间还存在相互牵制，需要在训练中专门平衡。

#### 蒸馏损失与受限适配分工

学生以结构化剪枝从教师出发，保留教师表征起点，再以监督损失与对数几率蒸馏损失共同训练，总损失可记为 \(\mathcal{L}=\mathcal{L}_{sup}+\lambda_{logit}\mathcal{L}_{logit}\)。温度系数放大软分布差异，权重系数取 5，温度取 2，求和覆盖词与时长两路输出。若权重过大则学生紧贴教师软分布而忽视人工标注，若温度过高则分布过平而失去区分性。该目标使约 40% 参数量的小模型尽量贴近 627M 参数教师行为，为后续多语平衡打下起点。

直接用特征蒸馏更新共享编码器时，非英语词错率下降而英语词错率上升。受限适配特征蒸馏把基于中心核对齐的特征损失限制在语言路由适配器内，仅更新适配器而以截断梯度保护共享编码器，从而缓解此消彼长。适配器为秩 64 的残差瓶颈结构，插入编码器第三、第七、第十一、第十五、第十九、第二十三层。英语走无适配器通路，非英语走适配器通路，推理时按语种选择对应分支。语种未知时，轻量门控读取第十一层输出，经统计池化与两层感知机按话语选择路由，带门控时榜单均值仅上升 0.05 个百分点。

家族中两个检查点分两次独立训练，均从 627M 参数教师的结构化剪枝出发，共享同一底座结构与监督损失加对数几率损失。25 语模型额外加入标红部分，即以中心核对齐损失训练的适配器与可选语种门控。8 语模型不含该特征损失，聚焦 8 种语言。每类检查点各转出一份手机通用处理器构建与一份加速部件构建，共形成 6 个发布形态，推理均在同一端侧引擎上完成。

#### 数据构成与家族结构

训练用 116.9M 话语共 564,102 小时，覆盖 25 种语言的 10 个公开语料。其中 VoxPopuli 占 373,686 小时，YODAS 占 104,306 小时，多语朗读语料占 50,686 小时，其余为英语朗读、会议与访谈等。英语原占 35% 小时，但采样后约占 14% 训练帧。为避开商用与再分发风险，未纳入部分视频与电话语料，也未使用任何测试数据。通用语音测试集还逐条剔除与训练重叠的话语、说话人与文本，保证公开集比较公平。

家族以 254M 参数为底座，含 253.95M 参数基础结构与 0.50M 参数适配器，另有 0.50M 参数可选门控。教师为同深度 24 层模型，维度 1024，学生维度 640，编码器为快速卷积增强结构，解码器同时预测词与时长。25 语模型覆盖欧盟 23 种官方语言中除爱尔兰语之外的语种，再加俄语与乌克兰语。8 语模型聚焦多语朗读语料的 8 种语言并以早停与两阶段平均稳定权衡。两类检查点各转出 8 位整数量化与 6 位调色板量化构建，分别面向手机通用处理器与加速部件。

优化在 48 张加速卡上进行 350k 步，采用自适应矩估计优化器与预热 10k 步的学习率调度，峰值学习率约 1.2×10−3，梯度累积为 3，每 6k 步保存一次并平均最后 7 个检查点以降低单点噪声。取最后 5 个或 10 个检查点平均时榜单均值仅在 8.02 与 8.06 之间波动，说明平均策略稳定。8 语模型另设验证集，每 3k 步评估一次，连续 5 次无提升即停，再用人工标注继续微调 50k 步，两阶段各平均最优 8 个检查点后按 0.5 系数融合。输入是原始语音波形，输出是对应语言文字。精度用词错率衡量，速度用实时系数衡量，另看延迟、冷启动、峰值内存与磁盘体积，结论只在所测公开集与 6 部手机范围内成立。

### 家族全景：两次独立训练与三类部署形态

为一次看清两种检查点与 4 种端侧形态的分工，下段列出家族 6 个模型的语言数、格式、精度、磁盘体积与目标设备。两种 PyTorch 检查点共享 254M 参数量级基座，区别在语言覆盖与是否使用适配器。每种检查点各转出 8 位 GGUF 与 6 位调色板 Core ML 构建，分别面向手机 CPU 与苹果加速部件。

| Model | Lang. | Format | Precision | Size | Target |
| --- | --- | --- | --- | --- | --- |
| TranscribePsy-250M-EUa | 25 | NeMo | FP32 | 1.02 GB | GPU, server, laptop |
| TranscribePsy-250M-EU-ggufb | 25 | GGUF | Q8_0 | 307 MB | phone (Android, iOS) |
| TranscribePsy-250M-EU-coremlc | 25 | Core ML | 6-bit palettized | 232 MB | Apple Neural Engine |
| TranscribePsy-250M-EU-subd | 8 | NeMo | FP32 | 1.02 GB | GPU, server, laptop |
| TranscribePsy-250M-EU-sub-ggufe | 8 | GGUF | Q8_0 | 305 MB | phone (Android, iOS) |
| TranscribePsy-250M-EU-sub-coremlf | 8 | Core ML | 6-bit palettized | 212 MB | Apple Neural Engine |

从体积看，FP32 检查点为 1.02 GB，GGUF 构建为 305 MB 与 307 MB 体积，Core ML 构建为 212 MB 与 232 MB 体积。语言覆盖上，EU 版本支持 25 种欧洲语言，sub 版本聚焦 MLS 的 8 种语言。目标设备也因此分开，NeMo 检查点面向 GPU 服务器与笔记本，GGUF 面向安卓与苹果手机 CPU，Core ML 面向 ANE 部件。这种划分让精度与部署可以分别选型。

下图给出训练与部署的总体链路，左侧为教师到学生的蒸馏，中间为编码器与解码器结构，右侧为端侧构建。请沿箭头看主路径，先看教师剪枝如何初始化学生，再看监督损失与对数几率损失如何共同训练，最后看红色适配器与语言门在何处汇入。右侧再看同一检查点如何分出 GGUF 与 Core ML 两路。

[![原论文 Figure 2：Overview of the TranscribePsy-250M family.](https://arxiv.org/html/2612.01891v1/overview.svg)](https://arxiv.org/html/2612.01891v1/overview.svg)

*论文图 2：训练蒸馏与端侧两路构建的总体链路，红色为 EU 专有适配器与语言门（原论文 Figure 2）。*

像素显示，教师 Parakeet-TDT-0.6B-v3 经结构化剪枝得到学生基座，编码器为 24 层 FastConformer 结构，维度为 640 ，解码器为 TDT 结构。EU 与 sub 共享监督损失与对数几率损失，EU 额外增加红色 CAFE 适配器与可选语言门。每个检查点均转出 GGUF 与 Core ML 两路，所有端侧构建运行在 qvac-fabric-speech.cpp 的 Parakeet 引擎上。两路训练相互独立，结构差异只在适配器与门的有无。

### 剪枝初始化与对数几率蒸馏如何保留教师表示

基座结构沿用 FastConformer 编码器加 TDT 解码器。编码器共 24 层，模型维度为 640 ，解码器含预测网络与联合网络，同时预测下一词元及其时长。教师维度为 1,024 ，参数量为 627M 。学生基座为 253.95M 参数，EU 版本加 0.50M 适配器共 254.45M ，另有 0.50M 可选语言门。适配器以残差瓶颈形式插入第 3、7、11、15、19 与 23 层，秩为 64 。

蒸馏目标是让学生在有监督信号之外模仿教师的输出分布。下式给出总损失，其中监督项负责转写正确性，对数几率项负责向教师对齐。式中上标 T 与 S 分别表示教师与学生，\(c\) 遍历词元与时长输出，\(p\) 为概率，\(\lambda\) 为权重 5 ，\(\tau\) 为温度 2 。平方温度用于放大梯度尺度，使软目标更有效。

\[\mathcal{L}=\mathcal{L}_{\text{sup}}+\lambda_{\text{logit}}\,\mathcal{L}_{\text{logit}},\qquad\mathcal{L}_{\text{logit}}=\tau^{2}\sum_{c}p^{T}_{c}\big(\log p^{T}_{c}-\log p^{S}_{c}\big),\]

该式的统计直觉是最小化教师与学生分布的交叉熵差距，温度 2 使分布更平滑，突出次优词元的相对关系。当学生与教师完全一致时括号内为零，损失退为监督项。当学生偏离教师时求和项增大，经权重 5 加权后推高总损失，梯度经共享编码器与解码器回传。对 EU 模型，特征损失只更新适配器并经停止梯度与主干隔离，从而在不扰动英语路径的前提下改善非英语表示。

训练数据规模决定蒸馏上限，下段按语料列出语言数与小时数。总量为 564,102 小时，约 116,900,000 条话语，覆盖 25 种语言，来自 10 个公开语料。英语占 35% 小时，但采样后约占 14% 训练帧。教师所用的部分商业与受限数据在本轮被略去，测试集均未参与训练。

| Corpus | Languages | Hours |
| --- | --- | --- |
| VoxPopuli [53] | 23 | 373,686 |
| YODAS [54] | 23 | 104,306 |
| Multilingual LibriSpeech [55] | 8 | 50,686 |
| Libri-Light [56] | en | 23,735 |
| Common Voice v25 [57] | 24 | 6,492 |
| National Speech Corpus [58] | en | 3,098 |
| Europarl-ASR [59] | en | 1,016 |
| LibriSpeech [60] | en | 961 |
| AMI [61] | en | 77 |
| VCTK | en | 41 |
| Total | 25 | 564,102 |

VoxPopuli 占 373,686 小时，YODAS 占 104,306 小时，MLS 占 50,686 小时，其余为 Libri-Light、Common Voice v25 等英语与多语补充。EU 模型用全部 25 种语言训练，sub 模型只用其中 8 种 MLS 语言。训练与教师大体同源，但缺失 Fisher 与 YouTube-Commons ，这为后文英语 SPGISpeech 上的差距埋下伏笔。

### 端侧执行路径：量化封装与分段解码

GGUF 构建把全部权重存为 Q8_0 的 8 位块量化文件，多出的部分来自适配器与语言门。在 400 条 MLS 子集上，Q8_0 与 FP32 的 WER 差异为 0.03 个百分点，可视为无损。Core ML 构建把编码器与解码器放在 ANE 部件上，梅尔前端仍在 CPU 侧。6 位调色板量化使总体积显著小于教师构建，解码器 6 位化在同量子集上差异仅 0.03 个百分点，长会话录音上差异为负 0.29 至正 0.07 个百分点。

下图为 Core ML 在话语列表上的处理链路示意，上为串行，下为并行。请先看 CPU 与 ANE 两条时间带，再看梅尔特征、编码器与解码器色块的先后关系。重点看无处理链路时 ANE 的空闲斜线，以及有处理链路时下一条的梅尔计算如何与当前条的编解码重叠，从而更早结束。

[![原论文 Figure 3：Schematic of the Core ML pipeline on a list of utterances.](https://arxiv.org/html/2612.01891v1/ane_pipeline.svg)](https://arxiv.org/html/2612.01891v1/ane_pipeline.svg)

*论文图 3：话语列表上串行与并行的处理时序，CPU 梅尔特征与 ANE 编解码重叠（原论文 Figure 3）。*

像素显示，串行模式下 ANE 在等待 CPU 计算下一条梅尔特征时处于空闲。并行模式下，CPU 在 ANE 编码解码第 \(i\) 条的同时计算第 \(i+1\) 条的特征，列表总耗时缩短。引擎还把长音频按静音切成至多 15 s 的段，每段独立编码，再用一次处理 16 段的批量 TDT 解码器统一解码。短于 15 s 的话语补齐为一段，段间转写拼接输出。

有界内存梅尔前端把短时傅里叶变换按 1,024 帧分块，在约 1.7 MB 固定缓冲上计算，逐帧结果不变。10 s 话语峰值内存降低 8% 至 9%，583.25 s 录音的实测占用从 267.8 MiB 降至 147.4 MiB 水平。引擎对长录音采用分窗编码，窗内保留中央帧并丢弃两侧上下文，窗口长度与重叠的取舍在后文长录音小节中量化。

### 精度结论：在同体积内最低，多语逼近教师

精度评测用 4 组测试。开放语音识别榜单取英语短语音 7 集与多语 9 集的均值，另看英语长语音 4 组。MLS 取 8 种语言均值，Common Voice v25 取 24 种语言均值。GPU 之外还用 160 条 10 s 至 20 s 的端侧话语检验构建一致性。除十月版多语赛道用官方脚本外，其余均用同一解码与文本归一流程。榜单十月版新增荷兰语与 MCV ，共 16 集 6 种语言。

下图为官方榜单上的多语 WER 对模型体积散点，横轴为 6 种语言平均 WER，纵轴为参数量对数尺度，左下为更优象限。请先看横轴 3% 至 15% 与纵轴 0.25B 至 20B 的范围，再看金色星标、深绿帕累托前沿与灰色虚线旧前沿的相对位置。

[![原论文 Figure 1：Multilingual WER against model size on the Open ASR Leaderboard \[1\].](https://arxiv.org/html/2612.01891v1/pareto_b_light_v3_paper_narrow_lg_x15_c50_2610.svg)](https://arxiv.org/html/2612.01891v1/pareto_b_light_v3_paper_narrow_lg_x15_c50_2610.svg)

*论文图 1：官方榜单上多语平均 WER 对参数量的帕累托前沿，星标为本文最小模型（原论文 Figure 1）。*

像素显示，金色星标 qvac/TranscribePsy-250M-EU-sub 位于 6.52% 平均 WER 与 0.25B 参数处，是当前前沿上最小的模型。其后依次为 0.6B 的 Parakeet 与 0.8B 的大语音模型。前沿取代了原先 0.33B 的 omniASR-CTC-300M v2 模型。左下 Better 箭头标出更小更准方向，星标正落在深绿折线转折点，表明体积与精度同时占优。

下表精简自原文完整 Table 4 ，仅示英语短语音 7 集均值与参数量，保留教师与同体积基线。原文完整 Table 4 （本精简表未列出）还含 MLS-8、Common Voice v25 与长语音分集。为公平起见，所有模型用相同音频与归一，表中粗体与下划线原按大模型组与同体积组分别标注最优与次优。

|  | Parakeet (teacher) | Whisper small | OWSM v4 small | TranscribePsy 250M-EU | TranscribePsy 250M-EU-sub |
| --- | --- | --- | --- | --- | --- |
| Params (M) ↓ | 627 | 242 | 370 | 254 | 254 |
| category mean (7) | 6.83 | 13.91 | 8.73 | 9.03 | 8.79 |

表中英语短语音均值显示，教师为 6.83% ，EU 为 9.03% ，sub 为 8.79% ，同体积中 OWSM v4 small 为 8.73% ，Whisper-small 为 13.91%。EU 在开放榜单 16 集综合为 8.02%，MLS-8 为 6.58%，Common Voice v25 为 21.56%，均为同体积最低（见原文完整 Table 4 ，本精简表未列出）。sub 进一步降至 7.50% 与 5.87%，在 MLS-8 上还低于 3 至 6 倍大的 5 个大模型。差距主要在英语，SPGISpeech 上 EU 为 7.98% 而教师为 3.98%。

### 手机 CPU 效率：在 6 部手机上均为最低耗时与内存

手机 CPU 对比用 160 条 MLS 话语，每语 20 条，总长为 2,428 s 音频。6 部手机经云测平台覆盖三星、谷歌与苹果高中低档。GGUF 与基线均为 8 位构建，CPU 用 6 线程，苹果侧关闭 Metal 功能。每项跑 5 次取 RTF 最低的 3 次均值，以减弱发热影响。RTF 为耗时除以时长，延迟为单条挂钟时间，内存为 10.06 s 单独运行的峰值。

下图为 6 部手机上的 RTF 柱状对比，纵轴越低越好。请先看横轴 6 组手机型号与芯片，再看图例中黑色与深灰为本文两构建，斜线绿为教师。请重点看每组左侧两黑柱是否低于右侧所有基线柱，以及柱顶数值从 0.026 至 1.728 的跨度。

[![原论文 Figure 5：RTF of our GGUF builds and the baselines on the phone CPU of six phones, 160 MLS utterances.](https://arxiv.org/html/2612.01891v1/cpu_rtf.png)](https://arxiv.org/html/2612.01891v1/cpu_rtf.png)

*论文图 5：6 部手机 CPU 上各系统的 RTF 对比，左侧两柱为本文构建且均为最低（原论文 Figure 5）。*

像素显示，在 Galaxy S26 Ultra、S25 Ultra、iPhone 17 Pro Max、iPhone 15、Pixel 10 与 Pixel 9 上，两黑柱均为每组最低。sub 构建 RTF 从 0.026 至 0.075 ，教师次之，omniASR-CTC-300M v2 再次之，Whisper 系列与大模型更高。柱高随芯片算力下降而增高，但排序不变，表明速度优势不依赖单一设备。

下表精简自原文完整 Table 7 ，仅示 Galaxy S26 Ultra 上的 RTF、冷启动与 10 s 内存，原文完整 Table 7 （本精简表未列出）还含其余 5 部手机与延迟细节。安卓侧延迟含冷启动，苹果侧复用已加载模型故不含，omniASR-CTC-300M v2 经应用内运行故延迟不含冷启动。

| Model | RTF ↓ | Cold start (ms) ↓ | Memory @10 s (MiB) ↓ |
| --- | --- | --- | --- |
| TranscribePsy-250M-EU-sub-gguf | 0.026 ± 0.000 | 213 ± 1 | 530 |
| Parakeet-TDT-0.6B-v3 | 0.051 ± 0.002 | 523 ± 14 | 1014 |
| Whisper-small | 0.193 ± 0.018 | 254 ± 12 | 555 |

S26 Ultra 上 sub 构建 RTF 为 0.026 ，延迟为 633 ms ，冷启动为 213 ms ，内存为 530 MiB 。教师 RTF 为 0.051 ，延迟为 1,333 ms ，内存为 1,014 MiB 。Whisper-small RTF 为 0.193 ，内存为 555 MiB 。两构建加速比为教师的 1.6 至 2.1 倍，内存约减半，但小于 2.5 倍参数缩减比。冷启动在 4 部安卓机上最短，苹果机上 Whisper-small 相当或略快。

### 边界与选型：何时用 GGUF，何时用 Core ML

#### 加速部件单句与长录音表现

在 160 条朗读话语上，单条时长 10 秒至 20 秒、合计 2428 秒，本构建与对照在两款手机上直接对比实时系数。在新款手机上，本构建实时系数为 0.01366 ，对照为 0.01664 ，延迟为 207.3 毫秒对 253.4 毫秒。在旧款手机上为 0.01757 对 0.02338 ，延迟为 266.6 毫秒对 354.8 毫秒。冷启动为 12.42 秒对 18.64 秒与 14.27 秒对 22.49 秒，10 秒峰值内存为 262.7 MiB 对 502.9 MiB 与 249.5 MiB 对 497.3 MiB ，磁盘体积为 212 MB 对 488.8 MB 。单句每次只解一个片段，16 路批量解码优势尚未展开，因此领先幅度小于长录音。

在 583.25 秒会话录音上，本构建在新款手机上实时系数为 0.00275 ，对照为 0.00391 ，约为 1.42 倍差距，延迟为 1606.8 毫秒对 2279.2 毫秒。在旧款手机上为 0.00317 对 0.00468 ，约为 1.48 倍，延迟为 1851.6 毫秒对 2732.2 毫秒。冷启动为 12.70 秒对 18.42 秒与 13.87 秒对 22.16 秒，峰值内存为 333.4 MiB 对 569.9 MiB 与 319.9 MiB 对 606.6 MiB 。在 921.06 秒演讲上，实时系数低 1.41 倍，内存为 374.4 MiB 对 635.1 MiB 。其中编码器占 54.6% ，解码器占 28.0% ，通用处理器上梅尔前端占 17.3% ，切分拼接仅占 0.1% 。

消融区分三处改动的效果。仅编码器在加速部件上、解码器仍在通用处理器上时，实时系数为 0.00359 。解码器也移入加速部件并采用 16 路批量解码后，降至 0.00274 ，约为 1.31 倍。梅尔前端分块计算短时傅里叶变换不改变转写，实时系数基本不变，而实测占用从 267.8 MiB 降至 147.4 MiB ，峰值内存从 453.8 MiB 降至 333.4 MiB 。分块以 1024 帧为一块复用约 1.7 MB 固定缓存，避免整段录音同时保留三份随长度增长的波形与谱缓存。20 秒分段编码器为 191.24 MB ，比 15 秒版本大 3.8 MB ，实时系数低 4.7% ，内存高 3.6 MiB ，冷启动基本不变。

25 语构建采用三函数多功能封装，共享同一套 6 位权重量化，含英语通路、非英语适配通路与前 12 层门控，解码器为半精度，20 秒下实时系数为 0.00248 ，即 403 倍超实时，但冷启动达 33.45 秒。同一段 583.25 秒录音在安卓旗舰通用处理器与加速部件上对比，顺序不变且长录音均快于单句。通用处理器上本构建为 0.0247 ，两个对照为 0.0793 与 0.0901 ，分别低 3.2 倍与 3.7 倍。加速部件比通用处理器快约 9 倍，但冷启动为 12.70 秒对 213 毫秒。引擎在转写话语列表时，通用处理器计算下一条梅尔特征与加速部件编解码当前条并行，缩短总耗时。

#### 长窗取舍、局限与选型

长录音分窗测试在安卓旗舰通用处理器上进行，固定 6 线程，共 21 种组合。测试集为 5 段英语长录音，合计 4872 秒与 12837 词，包括两段会话访谈 583.25 秒与 1483.1 秒、两段财报电话 1097.1 秒与 874.73 秒，以及一段演讲 834.05 秒。梅尔特征对整段录音计算一次，每窗含 W 个编码器帧，每帧 80 毫秒，两侧各留 c 帧上下文，编码后丢弃上下文并拼接中央帧解码。重叠定义为 2c 除以 W ，0% 为首尾相接，25% 取 c 为 W 的八分之一，50% 取 1/4。

无重叠时词错率随窗长先降后升，从 15 秒的 27.10% 降至 120 秒的 13.98% ，300 秒回升至 15.20% 。25% 重叠在各窗长均降低词错率，在 15 秒上降 11.71 个百分点，在 30 秒上降 4.62 个百分点，在 120 秒与 300 秒上仅降 0.49 与 0.60 个百分点。35 对录音与窗长比较中，25% 重叠在 34 对上降低词错率且从不升高。50% 重叠增益微弱，整体变化为负 0.70 至正 0.32 个百分点，单段比较中 15 对反而上升。边界损伤在两段财报电话上最重，15 秒加 25% 重叠可从 40.49% 降至 11.38% ，从 40.90% 降至 22.35% 。

速度代价接近重叠带来的编码量增幅。相对同窗长无重叠，25% 重叠实时系数高 1.27 倍至 1.35 倍，50% 重叠高约 1.9 倍至 2.0 倍，接近 1 除以 1 减重叠的 1.33 倍与 2 倍。自注意力按窗内帧数增长，无重叠时从 20 秒的 0.0259 升至 120 秒的 0.0598 与 300 秒的 0.1226 。内存主要随窗长增长，约每秒窗 21 MiB ，从 15 秒的 820 MiB 升至 120 秒的 2990 MiB 与 300 秒的 6702 MiB ，随录音长度缓慢增长约每分钟音频 8 MiB 。作者推荐 60 秒窗加 25% 重叠，词错率为 12.79% ，实时系数为 0.051 ，内存为 1750 MiB ，内存受限设备可用 30 秒窗加 25% 重叠，内存为 1129 MiB ，词错率为 13.24% 。

支持语言限于欧洲语系，25 语构建覆盖 25 种，8 语构建覆盖 8 种欧洲语言，其他语言不在范围。英语短语音仍落后教师，最明显在财报转写集上，25 语构建为 7.98% 而教师为 3.98% ，部分源于为避开商用与再分发风险而略去部分语料。架构按完整话语转写，不直接支持流式块状处理。十月榜单口径用官方脚本，25 语为 7.48% ，8 语为 6.52% ，与自研流程结果略有差异，不可跨表直接相减。所有词错率均为自动评分，无人工听测。复现与选型需区分三件事，单次请求加载宜用 8 位整数量化构建，冷启动仅 213 毫秒，常驻后台宜用加速部件构建但加载需 12 秒至 14 秒，跨平台内存统计口径不同需注意。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：15 s 对应 1,500 个梅尔帧，20 s 对应 2,000 个梅尔帧，编码器帧移为 80 ms，短时傅里叶变换按 1,024 帧分块，固定缓冲约 1.7 MB，长录音窗长为 15 s 至 300 s，重叠为 0% 与 25% 与 50%，手机 CPU 的 RTF 为 0.026 至 0.075，ANE 单句为 0.01366 至 0.02338，长录音为 0.00258 至 0.00468，原文未披露采样率与滤波器组参数
- **训练与评测数据**：10 个公开语料共 564,102 小时约 116,900,000 条话语，覆盖 25 种语言，英语占 35% 小时但采样后约占 14% 训练帧，略去 YouTube-Commons 与 Fisher，移除与测试集重叠的 Common Voice 片段，sub 模型仅用 8 种 MLS 语言并留出验证集做早停
- **算力与训练耗时**：TranscribePsy-250M-EU 在 48 张 H100 上训练 350k 步，用 AdamW 与 Noam 计划，峰值学习率约 0.0012，10k 步预热，梯度累积为 3，每 6k 步存检查点并平均最后 7 个，sub 模型每 3k 步验证，5 次不提升停止，再用人工转写微调 50k 步
- **核心超参数与配置**：监督损失加权重为 5 的对数几率蒸馏，温度为 2，适配器秩为 64，插入第 3 与 7 与 11 与 15 与 19 与 23 层，仅非英语经过适配器，语言门读第 11 层经注意力统计池化与两层感知机判断，sub 用 8 个最优检查点两阶段平均再按 0.5 融合
- **推理速度与部署开销**：H100 上批量为 1 时加速比为 213 至 221，批量为 32 时为 2,602 至 2,657，峰值显存为 2,593 MB，手机 CPU 的 RTF 与延迟与冷启动与内存见正文表格，ANE 上 sub 构建比 Voz 快 1.22 至 1.48 倍，模型文件为 212 MB 对 488.8 MB
- **开源产物与协议状态**：论文正文给出模型合集与引擎代码库链接并声明六个模型按 Apache 2.0 许可发布，未在正文给出版本锁定的可运行说明，实际文件与说明以合集页面实际文件为准，附录未披露许可限制
- **附录与补充材料要点**：原文未设独立附录，关键补充在正文，含 7 月更新的 AMI 与 GigaSpeech 清洗集结果，5 个长录音分窗消融，ANE 三阶段耗时占比与 15 s 对 20 s 段长对比，失效案例为 300 s 窗更差与 50% 重叠增益有限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.01891v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：25语言版在三组公开均值上全面低于同尺寸对照，并在MLS-8上以6.58%低于3至6倍参数大模型最好值7.71%。

- 核心优势：两套GGUF在6款手机CPU上RTF为0.026至0.075且延迟内存均低于其余6套8位系统，ANE构建以212MB较Voz的488.8MB实现1.22至1.48倍加速。

- 核心优势：去掉CAFE适配器时Open ASR均值从8.02%退化至8.55%，窗口25%重叠在35组中34组降低WER且无升高，构成直接消融支撑。

- 主要短板：ANE冷启动达12至14秒量级而GGUF仅0.2秒量级，窗口研究为单轮且设备发热使后测RTF高19%至22%，量化无损仅基于400句MLS子集。

- 主要短板：EU-gguf与EU-coreml两套端侧构建探测为HTTP 401不可达，主仓库亦因403未完成文件探测，开源完整度受损。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
