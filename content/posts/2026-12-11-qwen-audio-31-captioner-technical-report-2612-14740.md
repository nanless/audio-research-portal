---
title: "Qwen-Audio-3.1-Captioner Technical Report"
date: 2026-12-11
draft: false
tags: [音频字幕生成, 可验证奖励强化学习, 说话人分离标注, 长音频处理]
categories: [论文速递]
description: "针对长录音中重叠语音、音效与背景难以同时准确定位与忠实描述的问题，论文提出五键结构化字幕与 60 秒交错字幕流程并以多头组相对策略优化精化时间与归属，在五项基准均值 72.22 上领先最强基线，同时在部分转写与场景概括分项上仍次优且数十分钟追踪未经验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14740"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长录音密集结构化字幕：交错窗口、多轨时间戳与多头奖励如何兼顾说话人与背景"
paper_digest_original_title: "Qwen-Audio-3.1-Captioner Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14740v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14740v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14740v1.pdf"
paper_digest_primary_task: "音频字幕生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对长录音中重叠语音、音效与背景难以同时准确定位与忠实描述的问题，论文提出五键结构化字幕与 60 秒交错字幕流程并以多头组相对策略优化精化时间与归属，在五项基准均值 72.22 上领先最强基线，同时在部分转写与场景概括分项上仍次优且数十分钟追踪未经验证。"
paper_digest_reader_sections: [{"heading":"长录音多层重叠声音为何难以一次说清：谁在说、说了什么与何时有何声响","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"交错窗口与统一解码器：60 秒音频窗口如何与局部字幕轮流进入上下文","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五键结构化字幕：三条独立时间轨道与两组全局摘要如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练与多头奖励：从持续预训练到组相对策略优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"五项基准上的全面领先与定位任务上的最大差距：72.22 分均值的成立条件","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"有监督微调之后再做组相对策略优化：重叠语音召回与非音乐事件检出的变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"4 分钟验证边界与内部评测依赖：复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xin Shu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jianwei Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xingchen Song"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qixi Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haina Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuhang Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chaohong Tan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yanni Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunjie Ji"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jingbei Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zengxi Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yexin Lu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yiping Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaoyu Tian"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianzi Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuxin Ye"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jixing Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Sitong Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruichen Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Junyu Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weiqin Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Cheng Wen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Menglin Wu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Bajian Xiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Han Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhifu Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhendong Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Peiyao Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuzhong Wu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Daren Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zheng Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Gang Qiao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Biao Tian"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuechun Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Bin Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lei Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guangdong Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuan Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shaodan Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guoguo Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiangang Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Luoyi Sun"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chengxi Deng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaoyue Duan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xinyue Fan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yihan Feng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yufei Shi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haoxu Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yiran Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Huaicheng Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruonan Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianyu Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunjia Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiajun He"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kaiyang Qu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xie Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: "18bc1c2f9442f0062c1cd957535a00b09707cbcdc7c4664e105b1b5ad211cc5a"
paper_digest_sidecars: {"citation.bib":{"sha256":"949ccc86dad848ecbc19ac9c3f89ef36f89eb8ff00c4e2e3d8fffedfe78f409d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14740/citation.bib"},"citation.json":{"sha256":"215b83d0f8edb4cd254e919b271b5128e0b36bff4b89ec7b03caab174b78eede","url":"/audio-research-portal/client/papers/2026-12-11/2612-14740/citation.json"},"citation.ris":{"sha256":"75884911f961fcf1e38a5892c639eb07f592036024fcb62ab49b09f9c7fc823d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14740/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"850b01e1dff266872c5c5f74fc903c11d741ce65d427b2b6e10f8f48ac1519d1","url":"/audio-research-portal/client/papers/2026-12-11/2612-14740/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cf990400ee90d78f63238345a2edc27d57d01cc11598597a89fc100d04836e6e"
paper_digest_api_reader_plan_sha256: "a7359b3ef1bb67c79773a0801e4773aefc839f6085a7307b4b592ef868f2d8e8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "046148fe5476c26f1bedbdc05abaaf58c80aed0026e9b63c79181c03b8e967ed"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "8bf94e37d75a6d9b8b68fa1362498d1c21d631cb5ee424ac6de8d1d8bf3191fe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0d62341cc4fb953c243624df2bc5b078ff9cba7f0731e5013684a831eb817535"
paper_digest_api_reader_author_count: 57
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1ab7c721566005d7f25867498d2265cb907aa995a53561fc1cefa831b2aa4703"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长录音密集结构化字幕：交错窗口、多轨时间戳与多头奖励如何兼顾说话人与背景

> 英文题目：*[Qwen-Audio-3.1-Captioner Technical Report](https://arxiv.org/abs/2612.14740v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.3/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Xin Shu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jianwei Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Xingchen Song：机构信息未能在本次解析中与作者逐人可靠绑定
- Qixi Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Haina Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuhang Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Chaohong Tan：机构信息未能在本次解析中与作者逐人可靠绑定
- Yanni Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunjie Ji：机构信息未能在本次解析中与作者逐人可靠绑定
- Jingbei Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Zengxi Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Yexin Lu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yiping Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaoyu Tian：机构信息未能在本次解析中与作者逐人可靠绑定
- Tianzi Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuxin Ye：机构信息未能在本次解析中与作者逐人可靠绑定
- Jixing Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Sitong Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruichen Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Junyu Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Weiqin Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Cheng Wen：机构信息未能在本次解析中与作者逐人可靠绑定
- Menglin Wu：机构信息未能在本次解析中与作者逐人可靠绑定
- Bajian Xiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Han Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhifu Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhendong Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Peiyao Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuzhong Wu：机构信息未能在本次解析中与作者逐人可靠绑定
- Daren Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Zheng Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Gang Qiao：机构信息未能在本次解析中与作者逐人可靠绑定
- Biao Tian：机构信息未能在本次解析中与作者逐人可靠绑定
- Xuechun Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Bin Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Lei Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Guangdong Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuan Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Shaodan Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Guoguo Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiangang Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Luoyi Sun：机构信息未能在本次解析中与作者逐人可靠绑定
- Chengxi Deng：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaoyue Duan：机构信息未能在本次解析中与作者逐人可靠绑定
- Xinyue Fan：机构信息未能在本次解析中与作者逐人可靠绑定
- Yihan Feng：机构信息未能在本次解析中与作者逐人可靠绑定
- Yufei Shi：机构信息未能在本次解析中与作者逐人可靠绑定
- Haoxu Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yiran Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Huaicheng Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruonan Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Tianyu Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunjia Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiajun He：机构信息未能在本次解析中与作者逐人可靠绑定
- Kaiyang Qu：机构信息未能在本次解析中与作者逐人可靠绑定
- Xie Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Lei Xie：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 现实长录音常持续数十分钟，混合声中包含重叠语音、离散音效与持续背景层，期望输出为机器可读的结构化说明。以往短片段字幕仅用一句话概括，段落式详细字幕缺少时间锚点，时间戳字幕尚未同时覆盖说话人、音效与背景三层。若逐窗独立描述，说话人编号与背景层在窗界处断裂，若整段一次送入，上下文开销增大且细粒度时间戳难以分辨。仅用似然目标训练难以兼顾转写准确、说话人归属、对齐与背景覆盖，还会出现虚构事件、漏报背景与格式偏离。

**核心思路与方法架构：** 本文保留交错窗与窗相对时间戳思路，增量在于五键 JSON 图式、跨窗片段在结束窗一次性上报与多头组相对策略优化纠偏。基座为 Qwen-Audio-3.1-Base，含 BEST-RQ 预训练 Transformer 编码器、两层前馈适配器与混合专家语言解码器。前端将 16 kHz 波形转为 128 维对数梅尔谱，帧率为 100 帧每秒，编码器 4 倍下采样并采用块因果注意力，适配器将每 4 个连续编码帧拼接后投影，得到每秒 6.25 个音频嵌入并替换占位符，解码器经单个语言模型头自回归生成。录音按 60 秒切窗，多轮中历史音频与字幕保留在上下文中，跨窗片段仅在结束窗上报一次并以负的窗内起始时间表示，加回窗偏移即恢复录音级时间轴，末轮纯文本提示生成说话人档案与场景总结。训练分延续预训练、监督微调与 8 采样组相对策略优化三段，奖励同时约束转写、分离错误率、重叠语音与声音语义覆盖。

**关键实验与核心代价：** 在与 4 个音频字幕基线的比较中，模型在 5 个基准汇总分上均列第一，平均分 72.22 高于最强基线 Doubao Seed 2.1 Lite 的 62.25。声音事件定位上 SpotSound-Bench 平均时间交并比 mIoU 为 45.76% 高于该基线的 35.16%，配对差为原文报告的 10.60 个百分点，95% 录音级自助区间为 6.94 到 14.25。在消融中 AISHELL-4 重叠召回从 63.47% 变为 76.80%，非音乐事件命中率从 58.39% 变为 71.71%，SpotSound mIoU 从 43.00% 变为 45.76%。代价是重叠精确率微降且音乐命中区间包含零，声音与场景质量依赖语言模型法官打分，未报告人工评价对照，也未披露推理时延吞吐与显存成本，检查点按 5 基准均值选取。

**适用边界与深读导览：** 结论在 4 分钟以内会议与影视片段上成立，论文明确指出数十分钟级返回说话人与复发声音的可靠性尚未验证，3 个内部基准未公开因而外部难以复核。演示空间已在 Hugging Face 与 ModelScope 上线，可对照试听长录音中说话人连续性与背景层完整性。深读时可沿同一跨窗片段追踪负起始时间戳如何合并为录音级区间，并核对重叠召回提升与背景最长漏报惩罚之间的取舍，以及主表与对照表因过滤口径不同导致的数值差异。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/spaces/Jerrister/Qwen-Audio-3.1-Captioner> — 链接可访问（HTTP 200）

- 论文所列链接：<https://modelscope.cn/studios/jerr1ster/qwen-audio-3-1-captioner> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长录音多层重叠声音为何难以一次说清：谁在说、说了什么与何时有何声响

实际录音往往持续数十分钟，前景对话、离散音效与持续的环境和音乐层在时间上相互重叠。早期工作多处理数秒短片段并输出一句话概括，例如基于人工描述的短片段数据奠定了基本映射。段落级详细描述延长了文本但仍是自由文本且缺少时间锚点，时间定位描述把事件位置纳入输出，分块处理则把时间戳描述扩展到小时级录音。剩余难点在于同时保留局部时间精度与全局人物和场景连贯性，若每窗独立描述则说话人与背景层跨窗断裂，若一次送入全部录音则上下文紧张且细粒度时间戳难以分辨。

论文把输入定义为长时真实世界音频，输出定义为单个 JSON 对象，包含五个固定键。3 条分段列表分别记录带说话人归属的语音片段、离散声音事件片段与持续背景片段，共享同一时钟并以 160 ms 为粒度标注起止时间。两组全局字段分别汇总说话人档案与场景和情绪总结。长录音按 60 秒窗口切分并与局部字幕交错送入上下文，跨窗片段仅在结束所在窗口报告一次，起始时间为负的窗内相对时间，合并时加回窗口偏移以恢复录音级时间线，最后以纯文本轮次生成全局字段。

忠实性是另一核心矛盾。实用系统可能虚构未出现的事件，漏报背景层，或偏离下游可解析的固定格式。有监督训练的词元似然只能衡量参照措辞的概率，移动说话人轮次边界可能抹去数秒语音，而改写声音描述却可能保留事件与时间，因此单一似然目标难以同时约束转写准确性、说话人归属、时间对齐与背景覆盖。论文因此把输出结构、长音频处理能力与输出忠实性视为三个相对独立的设计维度，并用强化学习阶段显式奖励归属正确与时间准确的覆盖。

为检验上述能力，论文设置五个维度的评测，覆盖会议说话人区分与转写、声音事件时间定位、语音与说话人属性识别、音效与音乐理解以及整场景理解。其中两项基于公开数据，三项基于内部影视与会议数据，分别从词错率、区分错误率、时间交并比、属性准确率与语义等级等角度打分。总体均值取五项基准分数的非加权平均，检查点也按该均值选取，避免单项偏好主导结论。

### 交错窗口与统一解码器：60 秒音频窗口如何与局部字幕轮流进入上下文

与 Qwen-Audio-3.1-Base 相比，新模型保留了 BEST-RQ 音频编码器经适配器连接混合专家语言解码器的总体结构，改动集中在输出协议与长音频组织方式。前端把 16 kHz 单声道波形转换为 128 维对数梅尔特征，帧率为每秒 100 帧。编码器以类 BEST-RQ 自监督预训练并以块因果注意力处理，下采样因子为 4。适配器把每组 4 个连续编码帧拼接后经两层前馈网络投影到解码器嵌入空间，得到每秒 6.25 个音频嵌入并替换解码器输入中的占位符。解码器结合线性注意力与全注意力并经单个语言模型头自回归生成字幕。

以 1 秒 16 kHz 单声道片段为例，输入为 16,000 个采样点，前端输出 100 帧 128 维特征。编码器下采样 4 倍后得到每秒约 25 帧的编码序列，适配器再把每 4 帧拼接投影，折算为每秒 6.25 个嵌入，因此 1 秒对应约 6 至 7 个嵌入向量。60 秒窗口则对应约 375 个嵌入。解码器在每个 \(A_i\) 之后生成局部字幕 \(C_i\)，全部窗口结束后在最终提示后生成录音级摘要 \(C_g\)，各轮次以句结束符分隔并把历史音频与字幕保留在上下文中。

推理时采用贪心解码并按 60 秒窗口逐窗推进，每轮只提供新音频而不重复下发指令与协议。最终短剩余段并入前一窗口，窗内时间戳均为相对窗起点的短数值，跨窗事件以负起始时间保留完整区间。128 K 上下文支持长达约 40 分钟的交错输入，同一分窗、轮次结构与时间戳约定在训练与推理中保持一致。下图展示了编码器、适配器与解码器之间的数据走向以及 3 轨道与全局摘要的生成位置，可对照后续分段格式理解。

[![原论文 Figure 4：Architecture and caption generation in Qwen-Audio-3.1-Captioner.](https://arxiv.org/html/2612.14740v1/architecture_figure.svg)](https://arxiv.org/html/2612.14740v1/architecture_figure.svg)

*论文图 4：编码器适配器与解码器交错生成窗口字幕与全局摘要的架构流程（原论文 Figure 4）。*

该架构把局部精度与全局连贯分开处理，窗口级嵌入保证时间戳靠近其音频，全局摘要延迟到末尾以便利用全部录音。早期窗口与字幕保留在上下文中，使说话人编号、背景层延续与跨窗指代得以维持，而每条局部字幕仍紧贴当前窗口生成。这种设计避免了独立分窗的断裂，也避免了一次送入超长波形对时间分辨率的压力，为后续五键格式与多头奖励提供了统一的执行载体。

### 五键结构化字幕：三条独立时间轨道与两组全局摘要如何分工

字幕格式是机器可读的 JSON 对象，键集合固定为五个。3 条分段级列表共享录音时间线且边界相互独立，两组录音级字段做一次性总结。所有分段时间戳粒度为 160 ms，下游可直接按时间索引或按轨道筛选，无需额外文本后处理。这种把语音、音效与背景分轨表达的方式，避免了把重叠声音压平成单一叙事，从而保留对话压住音乐、音乐压住房间底噪之类的并发层次。

语音片段记录话语边界、文本与录音内一致的说话人编号，并附带语言或方言、说话方式、语速、音量以及语调与情绪的自由文本描述，笑声、叹息与吸气等非言语发声在原位标注，短促插入语可嵌套在较长话语内而不强制切分。声音事件片段为每个离散事件给出一个或多个类别标签，并简述起音、衰减与显著程度等声学特征。背景片段把环境与音乐描述为持续层，允许层与层之间重叠，因此对话、音乐与房间底噪可以并存而不混淆。

全局字段中说话人总表列出每位说话人的角色、人口统计属性与音色特征，并回链到分段中的说话人编号，场景字段则概括体裁、主题、风格与情绪弧线。窗内时间戳均相对窗起点，跨窗片段在结束窗口报告一次并带有负起始时间，合并时加回窗口偏移即可恢复录音级区间，最终文本轮次才生成说话人总表与场景总结。下图以一段约 18 秒的波形为例展示了三轨与全局字段的对应关系，可据此核对分段编号与时间区间的组织方式。

[![原论文 Figure 3：Caption fields at the segment and global levels.](https://arxiv.org/html/2612.14740v1/schema_figure.svg)](https://arxiv.org/html/2612.14740v1/schema_figure.svg)

*论文图 3：三条分段轨道共享时间线与两组全局摘要的五键字幕示例（原论文 Figure 3）。*

图中上部波形下并列了语音、声音与背景 3 条轨道，语音有多段离散话语，声音有两个短事件，背景则有贯穿始终的长层与后段叠加的第二层。下部分别给出语音片段、声音片段、背景片段与全局字段的 JSON 片段示例，包含起止时间、文本、标签、描述以及说话人角色与场景情绪等键。这种分轨加全局的结构使局部时间可精确定位，全局人物与场景可统一回看，为训练中按轨道设定奖励提供了自然切分。

### 三阶段训练与多头奖励：从持续预训练到组相对策略优化

训练分三个阶段推进，解码器是主要更新对象，编码器与适配器基于 Qwen-Audio-3.1-Base 的预训练状态延续。持续预训练结合自动语音识别与说话人区分两项语音任务，并在共享时间线上加入字幕，混合交错字幕、通用音频理解、音乐与文本任务，字幕课程在仅语音、音效加背景与三轨全量之间切换顺序与范围，有监督微调先按各数据集合标注字段配定制指令，再统一为通用字幕指令。为比较同一录音的多个候选并给出组相对优势，记第 \(i\) 个候选在适用项集合 \(H_i\) 上的加权平均误差为 \(E_i\)，总奖励为 \(R_i\)，组均值与标准差为 \(\bar{R}\) 与 \(s_R\)，下式定义聚合误差与优势。

\[E_{i}=\frac{\sum_{h\in\mathcal{H}_{i}}w_{h}e_{ih}}{\sum_{h\in\mathcal{H}_{i}}w_{h}},\qquad A_{i}=\frac{R_{i}-\bar{R}}{s_{R}+\epsilon}.\]

该式的直觉是把多类多项误差先按权重 \(w_h\) 归一为 0 至 100 的平均误差 \(E_i\)，再经负常数与附加惩罚转为总奖励 \(R_i\)，无效字幕直接取最小奖励以保证有效字幕恒优。组内归一 \((R_i - \bar{R}) / (s_R + \epsilon)\) 使高于均值的候选获得正优势并在截断策略更新中对其全部轮次词元加权，\(\epsilon\) 仅起稳定作用。极端下若 8 个候选奖励相同则优势趋零而无更新，若某候选在有标注项上全面缺失则误差取上限并被显著压低。下游把该优势作用于生成词元，实现字幕级偏好对词元级梯度的驱动。重叠语音需单独度量，记参考重叠并集为 \(O\)，预测重叠并集为 \(\hat{O}\)，持续时间记为 \(|\cdot|\)，下式给出召回、精确率与重叠误差。

\[\begin{gathered}\mathrm{recall}=\frac{|O\cap\widehat{O}|}{|O|},\qquad\mathrm{precision}=\frac{|O\cap\widehat{O}|}{|\widehat{O}|},\\[2.0pt] e_{\mathrm{overlap}}=100\bigl[\lambda(1-\mathrm{recall})+(1-\lambda)(1-\mathrm{precision})\bigr].\end{gathered}\]

#### 重叠保持与虚报之间的权衡

重叠误差的物理含义是区分独唱时漏报与 2 人同时说话时漏报，区分错误率对两者赋予相同代价，而该式只聚焦至少 2 人同时活跃的并集。若预测完整保留 2 秒重叠则召回为 100%，若在重叠区漏掉一人则召回跌至 50%，即使两者漏报总时长同为 1 秒。\(\lambda\) 权衡漏报参考重叠与虚报预测重叠，\(\lambda\) 趋近 1 时更强调召回，趋近 0 时更强调精确率，空集情形按原文约定处理以避免除零。下游用该误差与其他头部加权，驱动模型在说话人活跃时间之外额外恢复同时说话的时段。声音事件覆盖则需语义与时间双重打分，记第 \(j\) 个参考事件的语义得分为 \(c_j\)，参考区间为 \(I_j\)，匹配预测并集为 \(U_j\)，覆盖时长为 \(d_j\)，下式定义事件平均覆盖 \(C\)、时长加权覆盖 \(D\) 与计数及召回误差。

\[\begin{aligned} \displaystyle C \displaystyle=\frac{1}{N}\sum_{j=1}^{N}\frac{c_{j}d_{j}}{|I_{j}|},\qquad \displaystyle D \displaystyle=\frac{\sum_{j=1}^{N}c_{j}d_{j}}{\sum_{j=1}^{N}|I_{j}|}, \\ \displaystyle e_{\mathrm{count}} \displaystyle=100\,\frac{N_{\mathrm{miss}}}{N}, \displaystyle e_{\mathrm{recall}} \displaystyle=100\min\{1,\,(1-C)+\alpha(1-D)\}, \end{aligned}\]

#### 语义匹配与时长覆盖的结合

该组公式先以文本评判按时间重叠匹配描述，同义与翻译可接受，等价给满分、宽泛给部分分、缺失或矛盾给 0 分，再结合时间交集计算覆盖。例如拍手与掌声匹配时若两事件全被检出且分别覆盖 3 秒中的 3 秒与 2 秒中的 1 秒，则 \(C\) 为 75%，\(D\) 为 80%，计数误差为 0，召回误差随 \(\alpha\) 权衡未覆盖时长。若漏检敲击则 \(C\) 跌至 25% 左右且计数误差升至 50。\(\alpha\) 越大越强调长事件的时长权重，\(N\) 为 0 时按无参考事件处理。训练时对同一录音与指令采样 8 个候选，在录音时间线上组装窗口级片段并纳入说话人档案与场景总结后打分，仅在有对应标注的分量上计分。下图左右两个示例分别展示了重叠语音与声音覆盖的计分差异，可对照箭头理解高于或低于组均值时的更新方向。

[![原论文 Figure 5：Each panel shows one reference and two of eight illustrative rollouts.](https://arxiv.org/html/2612.14740v1/grpo_reward_design.svg)](https://arxiv.org/html/2612.14740v1/grpo_reward_design.svg)

*论文图 5：重叠语音保留与声音事件覆盖的组相对奖励计分示例（原论文 Figure 5）。*

左例中两个候选漏报总时长相同且区分错误率相同，但高奖励候选保留了全部重叠，低奖励候选在重叠区漏报一人，因此重叠召回从 100% 降至 50% 而精确率保持 100%。右例中高奖励候选检出两个事件并覆盖大部分时长，低奖励候选把掌声拆成碎片且完全漏掉敲击，事件平均覆盖从 75% 降至 25%，计数误差从 0 升至 50。组相对更新把高于均值的总奖励推向正优势，低于均值的推向负优势，从而在区分错误率不变时仍能区分重叠保留能力，在措辞改写时仍能依据语义匹配保留覆盖。

### 五项基准上的全面领先与定位任务上的最大差距：72.22 分均值的成立条件

#### 评测协议与公平性前提

评测包含两项公开基准与三项内部基准，共五个维度。会议说话人区分在普通话 AISHELL-4 与英语 AMI 上以区分错误率衡量谁在何时说话，以拼接最小置换词错率衡量转写与归属，基准分取四个错误率均值被 100 减去。声音事件时间定位在 SpotSound-Bench 上先生成与查询无关的字幕，再以预测区间并集与参考区间并集的时间交并比打分，共 400 个查询覆盖 387 段录音。属性识别、音效音乐理解与整场景理解分别在内部语音集、142 段影视片段与 50 段影视片段上打分，总体均值取五项基准分的非加权平均。全程未用人工听测，语义等级依赖语言模型评判。五个系统均仅用音频生成字幕，本模型按 60 秒窗口贪心解码并加回偏移，其余三个通用接口送入完整录音并使用相同结构化提示，专用时间戳模型合并其字幕与区分输出。下表为主结果的完整对照，可先看总体均值与各基准小结行。

| Benchmark or metric | Source | Seed 2.1 Lite | Gemini 3.7-Flash | Qwen3.8 Omni-Flash | LongCap 35B-A3B | Qwen-Audio-3.1- Captioner (Ours) |
| --- | --- | --- | --- | --- | --- | --- |
| Meeting Speaker Diarization ↑ | Public | 65.22 | 68.62 | 72.09 | 84.77 | 85.96 |
| AISHELL-4 DER (%) ↓ |  | 21.63 | 17.37 | 14.35 | 7.46 | 5.52 |
| AISHELL-4 cpWER (%) ↓ |  | 25.58 | 30.06 | 25.41 | 18.00 | 15.74 |
| AMI DER (%) ↓ |  | 46.37 | 36.81 | 33.09 | 14.54 | 13.32 |
| AMI cpWER (%) ↓ |  | 45.53 | 41.29 | 38.80 | 20.91 | 21.57 |
| Sound Event Grounding |  |  |  |  |  |  |
| SpotSound-Bench mIoU (%) ↑ | Public | 35.16 | 26.71 | 22.42 | 33.85 | 45.76 |
| Single interval, mIoU (%) ↑ |  | 37.70 | 27.98 | 24.87 | 33.92 | 47.73 |
| Multiple intervals, mIoU (%) ↑ |  | 30.88 | 24.58 | 18.30 | 33.74 | 42.45 |
| R1@0.3 (%) ↑ |  | 48.25 | 38.00 | 29.25 | 46.50 | 61.50 |
| R1@0.5 (%) ↑ |  | 35.25 | 24.50 | 22.00 | 35.25 | 49.25 |
| Speech and Speaker Attribute Identification ↑ | Internal | 80.92 | 81.71 | 78.40 | 69.44 | 88.53 |
| Language accuracy (%) ↑ |  | 94.32 | 98.86 | 94.32 | 94.32 | 96.59 |
| Dialect accuracy (%) ↑ |  | 61.42 | 51.97 | 69.29 | 48.44 | 69.53 |
| Gender accuracy (%) ↑ |  | 97.96 | 96.00 | 90.00 | 100.00 | 98.00 |
| Age accuracy (%) ↑ |  | 70.00 | 80.00 | 60.00 | 35.00 | 90.00 |
| Sound Effects and Music Understanding ↑ | Internal | 60.61 | 67.97 | 59.74 | 42.64 | 70.87 |
| Music grade ↑ |  | 3.120 | 4.012 | 3.000 | 3.656 | 4.251 |
| Other-sound grade ↑ |  | 2.679 | 2.377 | 2.317 | 1.456 | 3.403 |
| Overall-scene grade ↑ |  | 3.292 | 3.807 | 3.645 | 1.284 | 2.977 |
| General Audio Understanding ↑ | Internal | 69.33 | 61.82 | 56.29 | 57.87 | 69.98 |
| Speech score ↑ |  | 89.07 | 86.93 | 78.52 | 87.05 | 88.16 |
| Local-effects F1 (%) ↑ |  | 63.66 | 50.22 | 44.60 | 39.62 | 65.02 |
| Background score ↑ |  | 55.27 | 48.32 | 45.76 | 46.93 | 56.77 |
| Overall ↑ |  | 62.25 | 61.37 | 57.79 | 57.71 | 72.22 |

主表显示本模型总体均值为 72.22，最强基线为 62.25，在五个基准小结行上均居首位，并在 18 个分项中的 13 个上居首。会议维度上本模型为 85.96，AISHELL-4 区分错误率为 5.52% 与词错率为 15.74%，AMI 区分错误率为 13.32%，仅 AMI 词错率 21.57% 略高于 LongCap 的 20.91%。声音定位上本模型平均交并比为 45.76%，配对差距为 10.60 个百分点，区间为 6.94 至 14.25，单区间与多区间查询分别为 47.73% 与 42.45%，0.3 与 0.5 阈值召回分别为 61.50% 与 49.25%。属性识别总体为 88.53%，方言 69.53% 与年龄组 90.00% 居首，语言 96.59% 次于 98.86%，性别 98.00% 次于 100.00%，音效音乐理解中场景总分 2.977 亦次于三个通用接口。为进一步核对会议维度的含金量，下表把本模型与两个专用语音基线放在同一区分与归属协议下比较。

| Benchmark or metric | MOSS-Transcribe-Diarize 0.9B | VibeVoice-ASR 7B | Qwen-Audio-3.1- Captioner (Ours) |
| --- | --- | --- | --- |
| Meeting Speaker Diarization ↑ | 85.45 | 79.35 | 85.96 |
| AISHELL-4 DER (%) ↓ | 5.46 | 10.13 | 5.52 |
| AISHELL-4 cpWER (%) ↓ | 15.22 | 24.10 | 15.74 |
| AMI-SDM DER (%) ↓ | 16.85 | 20.31 | 13.32 |
| AMI-SDM cpWER (%) ↓ | 20.67 | 28.06 | 21.57 |

对照显示本模型在会议总分上以 85.96 居首，但分项互有胜负。AISHELL-4 上专用模型以 5.46% 与 15.22% 略优于本模型的 5.52% 与 15.74%，差距分别为 0.06 个百分点与 0.52 个百分点。AMI 上本模型以 13.32% 在区分维度领先次优 3.53 个百分点，词错率则以 21.57% 次于专用模型的 20.67%。这种交叉结果表明交错字幕在多人会议区分上具有优势，而在近场转写精度上仍受专用转写模型制约，需结合两类指标理解总分含义。

#### 雷达视图下的多维排序

专用对照显示本模型会议总分为 85.96，高于 0.9B 专用模型的 85.45 与 7B 专用模型的 79.35。AISHELL-4 区分错误率分别为 5.46% 与 5.52%，词错率分别为 15.22% 与 15.74%，AMI 区分错误率为 13.32%，领先次优 3.53 个百分点，AMI 词错率 21.57% 次于 20.67%。这说明通用字幕模型在区分维度已接近或超越专用转写区分模型，但在纯转写词错率上仍有差距。下图雷达把五个系统的多维能力按每轴最优者归一为 100，可直观比较本模型的外圈覆盖与各基线的凹陷位置。

[![原论文 Figure 2：Radar chart comparing five models on speaker diarization and transcription, speech and speaker…](https://arxiv.org/html/2612.14740v1/benchmark_radar.svg)](https://arxiv.org/html/2612.14740v1/benchmark_radar.svg)

*论文图 2：五系统多维能力按每轴最优归一的雷达对比（原论文 Figure 2）。*

雷达中外圈紫色实线代表本模型，在说话人区分、按说话人转写、重叠与定位、方言与年龄、声音描述与背景描述等多数轴上贴近或达到 100 的最优归 1 分。橙色虚线代表 Seed，灰色代表 Gemini，在语言识别与场景总分等轴上仍有突出点，例如语言准确率 98.86% 与场景总分 3.807 均高于本模型。青色与深青色代表另外两个系统，整体更靠内圈，仅在个别轴上接近外圈。这种相对归一视图与主表的绝对数值一致，共同表明本模型的优势集中在区分、定位与细粒度描述，而纯转写与开放场景概括仍留有竞争空间。

### 有监督微调之后再做组相对策略优化：重叠语音召回与非音乐事件检出的变化

#### 训练前后的说话人与声音变化

为剥离组相对策略优化的增量，论文比较了最终有监督微调检查点与继续全字幕级奖励训练后的模型，两者以相同指令与贪心解码生成字幕。会议部分仅用双模型均通过过滤的片段，AISHELL-4 取 201 段会议摘录，AMI 取 149 段会议摘录，重叠召回与精确率由合并时长计算且无边界容差，95% 区间经按会议、片段或录音整组重采样的配对自助法得到。下表列出说话人活跃与声音事件在训练前后的百分比变化，可先关注重叠召回与非音乐事件命中率两行。

| Measure | SFT only | SFT + GRPO | Change | 95% interval |
| --- | --- | --- | --- | --- |
| AISHELL-4 201 meeting excerpts |  |  |  |  |
| Diarization error rate ↓ | 6.84 | 5.52 | −1.32 | – |
| Overlap recall ↑ | 63.47 | 76.80 | +13.33 | [11.55,15.72] |
| Overlap precision ↑ | 62.99 | 62.39 | −0.60 | [−3.22,2.42] |
| AMI 149 meeting excerpts |  |  |  |  |
| Diarization error rate ↓ | 17.76 | 13.42 | −4.34 | – |
| Overlap recall ↑ | 54.33 | 61.40 | +7.06 | [5.24,8.81] |
| Overlap precision ↑ | 92.75 | 92.21 | −0.54 | [−0.90,−0.14] |
| Sound Effects and Music Understanding |  |  |  |  |
| Music hit rate ↑ | 89.96 | 92.66 | +2.70 | [−1.40,7.22] |
| Other-sound hit rate ↑ | 58.39 | 71.71 | +13.32 | [9.85,17.35] |
| Sound Event Grounding |  |  |  |  |
| SpotSound-Bench mIoU ↑ | 43.00 | 45.76 | +2.76 | [0.14,5.32] |

训练后区分错误率在 AISHELL-4 从 6.84% 降至 5.52%，在 AMI 从 17.76% 降至 13.42%，对应词错率也从 16.52% 降至 15.74% 与从 24.39% 降至 21.65%。重叠召回分别提升 13.33 与 7.06 个百分点，区间分别为 11.55 至 15.72 与 5.24 至 8.81，而重叠精确率微降 0.60 与 0.54 个百分点，前者区间包含零，后者区间位于零之下。非音乐事件命中率从 58.39% 升至 71.71%，提升 13.32 个百分点，音乐命中率提升 2.70 个百分点但区间包含零，SpotSound 平均交并比从 43.00% 升至 45.76%，区间为 0.14 至 5.32。下表列出训练奖励的全部检查项，可对照理解上述变化由哪些头部驱动。

| Component | Quantity assessed |
| --- | --- |
| Response validity | Required fields, valid times and a complete sequence of turns. |
| Diarization | Missed, spurious and misattributed speaker time over the recording (DER). |
| Attributed transcription | Word errors under the best speaker assignment with time-constrained word alignment (tcpWER). |
| Overlapping speech | Recall and precision of the intervals when two or more speakers are active. |
| Speaker attributes | Gender and age for aligned speakers. |
| Speaking attributes | Mode, rate and volume for the relevant speaker and interval. |
| Nonverbal vocalizations | Recall and precision of vocal events matched by category and interval. |
| Language and dialect | Dominant language for a recording or agreement on language and dialect over labeled intervals. |
| Lyric omission | Fraction of annotated sung or rapped passages with insufficient time coverage or lyric-token recall. |
| Unmatched sound effects | Fraction of reference effects with no supported, time-intersecting match. |
| Sound-effect recall | Semantic and temporal coverage of reference effects, including missed duration. |
| Sound-effect precision | Contradictions and excess duration in supported comparisons. |
| Unmatched background | Fraction of reference background events left without a match. |
| Background description | Semantic and temporal coverage, contradictions and sustained omissions, including background music. |

该清单把有效性校验放在首位，要求字段完整、时间合法且轮次齐全，其余检查仅在具备对应标注时参与计分。区分误差与归属转写约束说话人层面的时间与文字归属，重叠语音单独考察多人同时发声区间的查全与查准，非言语发声与说话属性补充语气与身份细节。音效与背景分支分别从未匹配比例、语义覆盖与持续遗漏刻画短事件与长时层的完整性，由此可以对照前表理解重叠召回与非音乐命中率变化的来源。

#### 奖励清单的覆盖与缺失环节

奖励清单包含有效性、区分、归属转写、重叠语音、说话人与说话属性、非言语发声、语言方言、歌词遗漏、未匹配音效、音效召回与精确率以及未匹配背景与背景描述共十余项，仅在有对应标注的分量上计分。这种按标注可用性选头加权的方式，使缺标注录音仍能提供部分信号，但也意味着不同录音的优化目标并不完全相同。未做的是单头消融，论文未报告去掉重叠项或背景最长遗漏项后增益如何变化，因此无法把重叠召回的提升唯一归因于重叠误差项。代价方面重叠精确率在 AMI 上小幅下降，音乐命中率与部分区间的提升并不显著，说明覆盖增加伴随轻微虚报风险。

### 4 分钟验证边界与内部评测依赖：复现核对与工程选型建议

基准覆盖的录音最长为 4 分钟，论文结论明确留白了数十分钟尺度上返回说话人与复现声音的可靠性。三个内部基准未公开划分与标注细节，外部难以复算属性准确率与语义等级。声音与背景的语义打分依赖语言模型评判，同义与翻译的接受尺度可能随评判模型变化，这与人工听测的稳定性不同，论文未报告人工听测对照。

复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文未披露训练数据时长与规模、计算硬件型号与训练步数、优化器与学习率等超参，仅给出 8 候选、窗口长度与奖励符号等推理与训练协议。检查点按五项基准均值选取，会议打分过滤重复文本与说话人数超限等异常输出，配对比较要求双模型均通过过滤，这些过滤口径需在复现时严格对齐。

原文给出 Hugging Face 与 ModelScope 两个在线演示链接，可作为试听导引。建议对照基线试听对话压住音乐的片段，核对说话人编号是否跨窗一致、重叠时段是否保留 2 人活跃标记、背景层是否连续且不与前景混淆，以及时间戳加回偏移后是否与波形吻合。不虚构听感结论，以字幕 JSON 的可解析性与时间可索引性为主要观察点。

工程选型上若下游需要可解析的多轨时间线与全局摘要，该模型的一次输出即可提供转写、归属、事件定位与场景概括，省去多模型拼接。若任务仅为纯转写且追求最低词错率，专用转写区分模型在两个语料上仍有小幅优势。若部署长达数十分钟的录音或对延迟与实时率敏感，原文未验证该条件且未披露相关开销，需先在目标时长与硬件上实测后再做取舍。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道输入，128 维对数梅尔特征每秒 100 帧，编码器下采样 4 倍，适配器每 4 帧拼接投影得到每秒 6.25 个嵌入，60 秒窗口约 375 个嵌入，时间戳粒度 160 ms，上下文 128 K 支持约 40 分钟交错输入
- **训练与评测数据**：持续预训练混合语音识别、说话人区分、交错字幕、通用音频理解、音乐与文本任务，有监督微调覆盖会议与重叠语音、语音音乐混合、多轨影视与方言录音，评测用 AISHELL-4 与 AMI 会议摘录、SpotSound-Bench 400 查询、内部语音属性集与 142 段及 50 段影视片段，训练时长与数据规模原文未披露
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量、训练步数与耗时，仅说明解码器为主要更新对象并延续预训练编码器状态
- **核心超参数与配置**：同一录音采样 8 个候选，组相对优势用均值标准差与稳定常数归一，重叠权重与覆盖权重等符号已给出但具体数值原文未披露，优化器、学习率与批大小原文未披露
- **推理速度与部署开销**：贪心解码逐 60 秒窗口推进，原文未披露延迟、实时率、吞吐与显存开销
- **开源产物与协议状态**：原文给出 Hugging Face 与 ModelScope 在线演示链接，原文未说明代码仓库、权重下载与许可方式，系统是否可直接运行需以演示页实际状态为准
- **附录与补充材料要点**：附录给出会议 0.25 秒边界容差、转写归一化、异常输出过滤与配对自助区间协议，以及十余项奖励检查清单，结论指出 4 分钟以上长录音的说话人与声音追踪仍待验证

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.14740v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：5 基准汇总分均列第一，平均 72.22 超最强基线 62.25，SpotSound mIoU45.76% 超 35.16% 且配对区间为 6.94 到 14.25。

- 核心优势：GRPO 对照中 AISHELL-4 重叠召回 63.47% 升至 76.80%，非音乐命中率 58.39% 升至 71.71%，SpotSound mIoU43.00% 升至 45.76%。

- 主要短板：语言 96.59% 落后 Gemini98.86%、性别 98.00% 落后 LongCap100%、场景 2.977 落后 Gemini3.807，AMI cpWER21.57% 落后 LongCap20.91%。

- 主要短板：声音场景质量依赖语言模型法官打分，未见人工评价人数与置信区间，主客观一致性无从判断且 3 内部基准未公开。

- 主要短板：结论限 4 分钟内片段，数十分钟可靠性未验，未披露推理时延吞吐显存成本，检查点按 5 基准均值选取。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
