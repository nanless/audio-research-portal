---
title: "Where More Than Which: Distilling Tag-Contrastive Guidance for Non-Verbal Vocalizations"
date: 2026-11-30
draft: false
tags: [文本到语音, 知识蒸馏, 流匹配, 语音, 主观评测]
categories: [论文速递]
description: "针对内联标签控制非言语发声时位置准确而类别实现低约 20 个百分点的问题，论文用固定词与音频历史下仅改变标签的对比构造推理引导，并将其蒸馏进流匹配目标，使类别实现从 40.6% 提升至 50.5% 与从 36.5% 提升至 52.1%，代价是字符错误率与词错误率分别上升 0.9 与 0.3 个百分点。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.35660"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "位置易得类别难求：标签对比引导改善非言语发声的类别实现"
paper_digest_original_title: "Where More Than Which: Distilling Tag-Contrastive Guidance for Non-Verbal Vocalizations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.35660v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.35660v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.35660v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对内联标签控制非言语发声时位置准确而类别实现低约 20 个百分点的问题，论文用固定词与音频历史下仅改变标签的对比构造推理引导，并将其蒸馏进流匹配目标，使类别实现从 40.6% 提升至 50.5% 与从 36.5% 提升至 52.1%，代价是字符错误率与词错误率分别上升 0.9 与 0.3 个百分点。"
paper_digest_reader_sections: [{"heading":"内联标签要同时回答何处发声与发出何种声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定词语只改标签：推理引导与目标蒸馏的总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"标签对比如何构造速度修正与训练目标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"类别实现提升约 10 个百分点时的词汇与质量代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"教师强制偏好增强为何不能预测合成时的类别","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"类别不均、评估盲区与复现前提下的选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nanyang Technological University, Singapore"],"name":"Guoqiang Hu"},{"affiliations":["Nanyang Technological University, Singapore","Alibaba-NTU Global e-Sustainability CorpLab, Nanyang Technological University, Singapore"],"name":"Yizhou Peng"},{"affiliations":["Nanyang Technological University, Singapore","Alibaba-NTU Global e-Sustainability CorpLab, Nanyang Technological University, Singapore"],"name":"Changsong Liu"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yi-Wen Chao"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yuxi Wang"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Yihao Wu"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Mengjun Wu"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Qianen Zhang"},{"affiliations":["Alibaba Group, China"],"name":"Chenyang Lyu"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Eng Siong Chng"}]
paper_digest_abstract_sha256: "c5678e161e400496c06ca66f18ce9e0b0a166dac5c303fd9c799ba0c48a9747b"
paper_digest_sidecars: {"citation.bib":{"sha256":"fbc3a42ea318597d454092ac92412ab13cb4ed9161809697b96e1a099100c993","url":"/audio-research-portal/client/papers/2026-11-30/2611-35660/citation.bib"},"citation.json":{"sha256":"a141067378023d132b1be1862578825342dcb40c8a4727bba006ee25eb069e38","url":"/audio-research-portal/client/papers/2026-11-30/2611-35660/citation.json"},"citation.ris":{"sha256":"a4c5c123976d2ec7e1b5071b512efa89c7a1fab60563c8205d1a5540193a1c11","url":"/audio-research-portal/client/papers/2026-11-30/2611-35660/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"68fad7367f2fdde77af07847d7256626d8c61179efd1f422af6be991a3daed7d","url":"/audio-research-portal/client/papers/2026-11-30/2611-35660/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "810e0afd1bb3156aa99c70cafdaf8e3713cb4a8776aff018dfdea5b0d1eeb6dd"
paper_digest_api_reader_plan_sha256: "9b136adad4e1e515f7870a1f49e0a73f6128ba64549c5b3c8c361444186fe56d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f4ac8205fdbda423f8472172e296c4a90047d5dfba2170f694395e1473b95e50"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "60dfdac6e50e533795f03060e8f8a5f0b3467d2a48f62c5fb6a788acba0a414f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "49c05411eb0316bee2d6fe6b58ef02c21ec60d93c88e79f0107b33ccd502bcd4"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ec8fe3d0d1f1d11fc3606ec0831a37ab11f10744a6f00098e5d880f9c1ddeac0"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 位置易得类别难求：标签对比引导改善非言语发声的类别实现

> 英文题目：*[Where More Than Which: Distilling Tag-Contrastive Guidance for Non-Verbal Vocalizations](https://arxiv.org/abs/2611.35660v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.7/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.4/10 | 清晰度 7.0/10 | 影响力 6.4/10 | 开源 6.0/10 | 可复现 5.7/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Guoqiang Hu：Nanyang Technological University, Singapore
- Yizhou Peng：Nanyang Technological University, Singapore；Alibaba-NTU Global e-Sustainability CorpLab, Nanyang Technological University, Singapore
- Changsong Liu：Nanyang Technological University, Singapore；Alibaba-NTU Global e-Sustainability CorpLab, Nanyang Technological University, Singapore
- Yi-Wen Chao：Nanyang Technological University, Singapore
- Yuxi Wang：Nanyang Technological University, Singapore
- Yihao Wu：Nanyang Technological University, Singapore
- Mengjun Wu：Nanyang Technological University, Singapore
- Qianen Zhang：Nanyang Technological University, Singapore
- Chenyang Lyu：Alibaba Group, China
- Eng Siong Chng：Nanyang Technological University, Singapore

## 📌 核心摘要

**问题与瓶颈：** 本文处理带内联标签的文本到语音合成，输入是在普通语句中插入如 [laugh] 或 [sigh] 的标签文本，输出是应在标签位置发出对应笑声、叹息、咳嗽或呼吸声的语音波形。VoxCPM2 加标签后已能把发声位置拉近真实录音，但在 1 366 个单标签样本上，请求类别在标签附近被识别出的比例仍比真实录音低约 20 个百分点，多数错误是类别混淆而非漏发。作者指出似然微调在教师强制下增强了对真实标签的偏好，却难以转化为采样时发起正确类别的能力，因为一旦录音中的笑声进入历史音频，继续该录音在两种标签下损失相近，损失不再检验如何从同一前缀进入哪条轨迹。

**核心思路与方法架构：** 与最接近的全局无分类器引导和似然微调基线相比，本文的增量是只对比标签本身的反事实预测并将其蒸馏进流匹配目标，保留普通解码而不增加推理分支。以一句含 [laugh] 的测试文本为例，模型以 160 ms 为块自回归生成语音，对于同一含噪块 \(y_t\) 和同一音频历史，分别在请求文本 \(x\) 与反事实文本 \(x\sim\) 下计算流匹配头的速度 \(v_{tag}\) 和 \(v_{cf}\)，同时计算无条件预测 \(v_{unc}\)。推理时标签对比引导按 \(v = v_{cfg} + \lambda P(v_{tag} - v_{cf})\) 修正速度，其中 \(v_{cfg} = v_{unc} + w(v_{tag} - v_{unc})\)，\(P\) 为恒等或去除平行分量的投影，固定回退规则把 [breath] 对比为 [sigh]、其余标签统一对比为 [breath]，强度取 \(\lambda = 8\)。训练时冻结初始模型为教师，用 \(u = (z - y_0) + \lambda'(v_T(y_t \mid x) - v_T(y_t \mid x\sim))\) 替代普通目标 \((z - y_0)\)，其中 \(y_0\) 为干净块，\(z\) 为高斯噪声，\(y_t = (1-t)y_0 + t z\)，\(\lambda' = 4\)，学生只从请求文本预测该修正目标，文本丢弃样本保留普通目标，推理恢复 \(w = 2\) 的普通引导。该设计让词语固定而请求声音变化时的速度差直接进入学习目标，直击继续录音损失无法区分发起选择的根因。

**关键实验与核心代价：** 在 NVVSpeech Track-2 测试集的 1 600 个句子上，蒸馏学生在普通解码下将识别器衡量的类别实现率从 40.6% 变为 50.5%，将音频大模型裁判衡量的实现率从 36.5% 变为 52.1%，字符错误率 (character error rate, CER, 越低越好 ↓) 从 6.15% 变为 7.06%，词错误率 (word error rate, WER, 越低越好 ↓) 从 3.09% 变为 3.37%，即论文报告的 0.9 和 0.3 个百分点的词汇代价。同一测试集上，推理时引导达到 50.9% 和 51.6%，而全局引导、蒸馏的全局引导和 11 种似然微调变体在任一评价器下增益均不超过 5.3 个百分点，标签序列错误率从 84.7% 变为 72.4%，语音质量代理指标 DNSMOS P.835 OVRL (越高越好 ↑) 从 3.04 变为 3.09。10 名听众对 96 个句子的盲测中，蒸馏模型在非言语准确度上获得 48.1% 的偏好，基线为 15.3%，其余为平局，自然度无显著偏好。

**适用边界与深读导览：** 上述结论依赖同一评价器内对比、无标签孪生与真实录音双参照以及跨识别器与裁判的一致性，因为裁判在无非言语录音上误报 4% 并高报叹息，而识别器在多数无非言语普通话录音中插入标签。增益并不覆盖全部 16 个类别，论文明确 [breath] 和 [sigh] 在识别器和听感上仍偏向基线，[gasp] 在两个评价器下均下降，听测仅对比基线与 Drama 3 且每语言克隆一个参考音色。可在演示页对照试听蒸馏输出与基线的笑声实现差异，深究对比位置、蒸馏目标推导与教师强制损失时序可查阅下文方法概述和架构、实验结果与局限与问题对应段落。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/coding-sharks/TCG-VoxCPM2> — 暂时无法访问

- 模型相关资源：<https://huggingface.co/airguoqiang/TCG-VoxCPM2> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 论文所列链接：<https://coding-sharks.github.io/TCG-VoxCPM2-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 内联标签要同时回答何处发声与发出何种声音

笑声、叹息、咳嗽与呼吸等非言语发声承载情感并调节对话节奏，表现力语音合成允许用户在文本中直接写入 [laugh] 这类内联标签。理想的标签应同时决定两件事：在标签位置是否出现一次发声，以及出现的是否为所请求的类别。前者称为位置，后者称为类别实现，论文用二者的分离作为诊断起点。

已有路线主要从数据与选择层面改进，包括扩充标注语料、拼接片段、专用字符、类别重平衡，以及用评估者反馈做样本筛选与偏好优化。挑战基线 VoxCPM2 拥有 2,000,000,000 参数，已在含标签语音上微调 10 个轮次，普通条件引导尺度为 2。问题在于这类训练仍把发起一次笑声与延续已可听见的笑声混在一起，记录轨迹上的拟合不能检验从同一前缀进入哪条轨迹。

论文用配对合成把位置与类别分开。同一测试句分别带标签与去掉标签合成，且使用相同随机种子，去标签版本称为无标签孪生输出，再与同类别的 305 段真实录音对照。评估使用两套互补工具，Track-1 Whisper-medium 识别器可在转录中定位标签，Qwen3-Omni-30B-A3B-Instruct 音频大模型裁判则不看文本只列出听到的发声。两者在 350 段自然录音上分别检出 65% 与 49% 的真实发声，裁判在 400 段无发声录音上误报 4%，识别器在中文无发声录音上插入较多，裁判还多报叹息，因此只能在各自评估者内部比较系统。

下表为 1,366 个单标签测试句与同类别录音的对照，识别器只计标签前后两个英文单词或两个汉字内的检出，裁判计整句任意位置。加标签使无发声位置占比从 58.0% 降至 28.3%，接近录音的 25.2%，至少 0.15 秒的有声间隙也从 20.5% 升至 770 个位置中的 50.8%。但请求类别的检出仍比录音低约 20 个百分点，全集上识别器平均每 100 个请求标签计 54 次替换与 5 次遗漏，混淆是主要误差。

|  | Recognizer, at the tag Req. ↑ | Recognizer, at the tag None | Recognizer, at the tag Sigh | Recognizer, at the tag Gasp | Judge, anywhere Req. ↑ | Judge, anywhere None | Judge, anywhere Sigh | Judge, anywhere Gasp |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Recordings | 54.8 | 25.2 | 1.3 | 3.6 | 51.1 | 4.9 | 18.7 | 4.3 |
| No tag | 6.3 | 58.0 | 0.0 | 5.1 | 17.3 | 47.4 | 20.3 | 3.7 |
| Baseline | 34.7 | 28.3 | 0.7 | 14.9 | 32.4 | 11.6 | 38.8 | 7.1 |
| Distilled | 46.9 | 26.1 | 0.0 | 3.8 | 48.9 | 11.3 | 26.9 | 1.8 |

该表说明位置差距基本闭合而类别差距仍然存在，基线请求类别在识别器标签处为 34.7%，录音为 54.8%，裁判任意位置为 32.4% 对 51.1%。蒸馏模型分别升至 46.9% 与 48.9%，无发声占比保持在 26.1% 与 11.3%，叹息与倒吸气的替代也有所下降。教学例子是：把 [laugh] 位置发出叹息仍可保留停顿时机，但听者对后文的理解已经改变，因此必须把何处与何种分开计分。

### 固定词语只改标签：推理引导与目标蒸馏的总览

论文的核心增量是把标签本身当作反事实的定义。保持词语与音频历史不变，只把请求标签换成另一个类别或删除，再比较模型对同一噪声块的预测差异。推理时把该差异加到普通条件引导速度上，蒸馏时把该差异写进流匹配目标，使学生推理时只需普通解码。与最近基线相比，保留的是 VoxCPM2 的自回归块生成与普通条件引导，替换的是全局放大全部文本影响的做法，新增的是标签局部对比。

#### 从文本到波形的执行顺序

输入为带标签文本与已生成音频历史，模型每次处理 160 ms 的语音块。对当前噪声块，教师在请求文本与反事实文本下各做一次流匹配预测，得到两个速度向量。推理引导把二者之差经投影后加权加入普通引导速度，再用该速度推进采样。蒸馏学生在训练时直接学习被该差异修正过的目标，推理时只用请求文本与普通引导尺度 2，不再评估反事实分支。

训练起点均为 Track-2 基线，重复稀有类别后得到 65,900 个样本，默认 400 步、批大小 126、学习率 5×10−6。推理引导默认用固定回退规则、投影与强度 8，蒸馏默认用同一回退与强度 4。固定回退把 [breath] 换成 [sigh]，其余标签换成 [breath]，例如对 [laugh] 即比较更像笑还是更像呼吸。随机替换每次更换竞争类别，删除则把标签换成逗号，同时改变是否存在发声的请求。

对照设计区分对比放在何处。设强度为零即退化为普通目标的对数似然对照，用无条件预测代替反事实即蒸馏的全局条件引导，用随机异类替换条件并相对冻结参考比较匹配与失配即条件对比方法，用基线自身引导输出再做普通拟合即引导样本训练。四者的数据、损失与目标位置不同，因而能判断是引导本身有效还是标签局部对比有效。

### 标签对比如何构造速度修正与训练目标

记 x 为带标签文本，x 波浪线为每个标签被反事实字符替换后的同一文本。vtag 为在 x 下的预测速度，vcf 为在反事实文本下的预测速度，vunc 为无条件预测。普通条件引导先由 vunc 与 vtag 构成 vcfg，再把标签对比加入其中。

\[v=v_{\text{cfg}}+\lambda\,P(v_{\text{tag}}-v_{\text{cf}}),\qquad v_{\text{cfg}}=v_{\text{unc}}+w(v_{\text{tag}}-v_{\text{unc}}),\]

该式的计算目标是当前噪声块的合成推进速度，符号均为与该块同形状的速度向量，w 为普通引导尺度，λ 为标签对比强度，P 为恒等或去除平行分量的投影。物理直觉是普通差值放大带标签整句相对无条件的所有变化，包括周围词语的影响，而第二项差值保持词语不变只改变请求声音。对 [laugh] 与 [sigh] 的同一句子，两者都要求在同处发声，相减抵消公共的出现更新，保留依赖于笑还是叹息的更新。若去掉投影，对比也可能缩放引导速度，若使用投影，则只加入与 vcfg 正交的分量。极端取 λ 为零即退化为普通引导，取过大则词汇错误明显上升，原文推理引导在 λ 等于 8 时已使 CER（字符错误率）与 WER（词错误率）上升较多。输出直接驱动采样轨迹，偏向请求标签而非反事实，精确速度下未投影对比约为对数几率梯度的负 t 除以 1 减 t 倍，t 等于 1 为噪声端。

#### 把对比写进目标而非损失

记 y0 为干净训练块，z 为高斯噪声，yt 为二者在流时间 t 的混合，普通流匹配目标为 z 减 y0。蒸馏在该目标上加上冻结教师在同一块、同一噪声与同一时刻下对两种文本的速度差。

\[u=(z-y_{0})+\lambda^{\prime}\big(v_{\mathrm{T}}(y_{t}\mid x)-v_{\mathrm{T}}(y_{t}\mid\tilde{x})\big),\]

该式的计算目标是学生要拟合的修正速度，vT 为冻结初始模型，λ′ 为蒸馏强度。若教师在两种文本下预测相同，样本保留普通目标，只有预测不同处才发生偏移，因此学生获得块级训练信号，而无需该句反事实版本的录音。文本丢弃的样本仍用普通目标，对比只经条件预测进入。若把反事实换成无条件教师预测即得蒸馏的全局条件引导，若设 λ′ 为零即得对数似然对照。学生推理时用普通条件引导放大已学对比，未投影时有效强度约为 w 乘 λ′。极端取 λ′ 过大使目标偏离观测块过多，词汇代价上升，原文 λ′ 等于 4 在实现增益与词汇代价之间取得平衡。

### 类别实现提升约 10 个百分点时的词汇与质量代价

评测公平性先于数值。主集为 1,600 个测试句，另有 1,200 个无上下文条目，包括重贴无关标签的原句与不同类别共享同一载体句的中性句，用于打破词语暗示与标签的关联。词汇准确性用 Paraformer 的 CER（字符错误率）计中文、用 Whisper-large-v3 的 WER（词错误率）计英文，标签序列用 PCER（标签错误率），质量用 DNSMOS P.835 OVRL（语音质量估计）。测试集与基线的差值给出句子配对自助 95% 区间，宽 4.0 至 4.9 个百分点，除全局条件引导在识别器下、对数似然对照在裁判下与最优对数似然变体在识别器下外均不含零。

#### 主表：推理引导与蒸馏学生均明显高于对数似然微调

下表为带数字的主结果表，保留基线、全局条件引导、推理引导、对数似然对照、最优变体、引导样本、条件对比方法与两种蒸馏目标。11 种对数似然变体覆盖更长训练至 3,000 步、学习率、类别平衡、低秩适配、参考片段、加权损失与自训练，任一评估者下增益均不超过 5 个百分点。

| System | Test set (%) ↑ Rec. | Test set (%) ↑ Judge | Error (%) ↓ CER | Error (%) ↓ WER | Error (%) ↓ PCER | Quality ↑ DNSMOS |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline (w=2) | 40.6 | 36.5 | 6.15 | 3.09 | 84.7 | 3.04 |
| TCG (λ=8†) | 50.9 | 51.6 | 7.75 | 3.91 | 74.2 | 2.99 |
| Likelihood control (400 steps) | 37.8 | 37.1 | 5.80 | 2.95 | 86.9 | 3.04 |
| Best of eleven (NV-weighted loss, 1,200 steps) | 41.5 | 41.3 | 5.45 | 2.88 | 82.8 | 3.03 |
| Data: own TCG-guided samples | 46.1 | 47.7 | 6.43 | 3.82 | 73.9 | 2.94 |
| Loss: CCA† | 48.0 | 44.6 | 6.14 | 3.12 | 81.4 | 3.03 |
| Target: distilled student (λ′=4†) | 50.5 | 52.1 | 7.06 | 3.37 | 72.4 | 3.09 |

该表显示标准解码下蒸馏学生把识别器实现从 40.6% 升至 50.5%，裁判实现从 36.5% 升至 52.1%，PCER（标签错误率）从 84.7% 降至 72.4%，DNSMOS（语音质量估计）为 3.09 对 3.04，基本相当。中文 CER 从 6.15% 升至 7.06%，英文 WER 从 3.09% 升至 3.37%，分别增加 0.9 与 0.3 个百分点。推理引导增益为识别器 10.3 与裁判 15.1 个百分点，但 CER 与 WER 分别增加 1.6 与 0.8 个百分点，高于蒸馏。全局条件引导与蒸馏全局引导在任一评估者下至多增 5.3 个百分点，说明对比来源比是否使用引导更重要。无上下文条目上两者相对基线至少增 16.7 个百分点，裁判基线从同类原句的 31.9% 降至 20.5%，更直接证明模型跟随显式请求。

#### 跨系统与人工听测是否支持同一结论

下表为每个外部系统支持子集上的实现率，Sys. 为外部系统，Base 为 VoxCPM2 基线，Lik. 为对数似然对照，Ours 为蒸馏学生，Cl. 为支持类别数，n 为样本数。6 个开源系统多只支持 4 至 7 类，仅 Drama 3 接受自由标签并覆盖 16 类。

| System | Cl. | n | Recognizer Sys. | Recognizer Base | Recognizer Ours | Judge Sys. | Judge Base | Judge Ours |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Step-Audio-EditX | 5 | 500 | 29.4 | 29.8 | 39.1 | 56.6 | 51.5 | 69.4 |
| Drama 3 | 16 | 1600 | 39.0 | 40.6 | 50.5 | 49.5 | 36.5 | 52.1 |
| Recordings | 4 | 529 | 44.0 | 42.3 | 47.8 | 53.1 | 51.1 | 55.3 |
| Drama 3 | 4 | 529 | 32.6 | 42.3 | 47.8 | 46.6 | 51.1 | 55.3 |

该精简表列出部分行，原文完整 Table 3（本精简表未列出）还含其余系统与 NV-Bench 子集。在所展示的 NVVSpeech 子集与 NV-Bench 录音行上，蒸馏学生在两个评估者下均高于对数似然对照，仅 Maya1 在识别器下超过学生。NV-Bench 4 类上学生相对基线在识别器增 5.5 与裁判增 4.2 个百分点，区间均不含零，接近录音水平，而推理引导为正 3.2 与负 1.3 个百分点，均不显著。279 个英文句中推理引导有 8 句 WER 高于 60%，基线 2 句，学生为零，说明蒸馏的词汇稳定性更好。

下表为人工听测，10 名中英双语听者对 96 个测试句做盲听成对比较，每对每准则 960 次判断，允许平局，自然度无显著偏好。

| Ours vs. | NV Ours | NV Tie | NV Other | Naturalness Ours | Naturalness Tie | Naturalness Other |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline | 48.1 | 36.6 | 15.3 | 36.5 | 38.6 | 24.9 |
| Drama 3 | 56.7 | 12.3 | 31.0 | 42.3 | 19.2 | 38.5 |

该表显示发声准确性上学生对基线为 48.1% 对 15.3%，平局 36.6%，领先 32.8 个百分点，对 Drama 3 为 56.7% 对 31.0%，平局 12.3%，领先 25.6 个百分点，句子与听者上的 95% 区间分别为 20.2 至 44.8 与 9.8 至 42.1，符号检验 p 小于 0.001 与等于 0.007。自然度两组比较均无显著偏好，说明增益未以可感知的自然度损失为代价，但听测仅用每语言一个克隆音色重合成，且只比较基线与 Drama 3。

### 教师强制偏好增强为何不能预测合成时的类别

本节用教师强制损失解释对数似然训练效果有限的原因。固定录音历史，分别改写标签类别、删除标签或替换一个词，再比较下一块预测损失的变化，400 条训练语音按发声起始对齐，83 段留出录音用于比较真实标签与回退或随机替换的损失差距。

#### 先读像素再解释两块面板

下图左图横轴为距发声起始的块数，右图横轴为真实标签偏好，纵轴为实现增益。导读时应先确认左图纵轴为额外损失乘 10 的负 3 次方，3 条曲线在零点附近接近零后隆起，右图灰色实心点为基线，其余点为不同训练路线。

[![原论文 Figure 1：Teacher-forced loss with shared noise and flow times (32 draws).](https://arxiv.org/html/2611.35660v1/fig_tf.svg)](https://arxiv.org/html/2611.35660v1/fig_tf.svg)

*论文图 1：教师强制损失诊断：改写标签后按发声起始对齐的额外损失与真实标签偏好和实现增益的关系（原论文 Figure 1）。*

像素显示左图 3 条曲线在起始后约 0 至 10 块内形成峰值，固定回退、随机类别与删除标签的峰高均在 5 至 10 乘 10 的负 3 次方量级，平均损失约 0.8，95% 带较宽但隆起主要集中在起始后第 1 秒。改类别的增量约为改一个词增量的六分之一至 1/4，说明文本改动的影响短暂且弱于词汇改动。右图横轴为真实标签损失差距占整句损失的百分比，纵轴为相对基线的实现变化，对数似然点靠近零偏好与零增益，条件对比方法偏好增大约 8 倍与 2.7 倍而增益 7 至 8 个百分点，蒸馏学生偏好为负却增益最大。

机制直觉是起始前文本能区分笑与叹息，即使此前语音两者皆可，一旦记录中笑声的前几块进入历史，两种文本都在已像笑声的历史上评估延续损失，差距自然缩小。合成时若首块已偏向叹息，声学证据会自我延续，而记录轨迹上的损失从不检验从同一前缀进入哪条轨迹。对数似然在 3,000 步内把真实与回退差距从整句损失的 0.15% 升至 0.29%，实现几乎不变。引导样本与条件对比方法转向引导分布，目标蒸馏直接把教师对标签替换的响应写进学生速度，因此在原数据速度下评分反而偏好更低，却在采样中更常进入请求类别。3 种反事实中增益差距在 4 个百分点内，删除的词汇代价最大，CER 至多增 2.0 与 WER 至多增 2.7 个百分点，经 Holm 校正的 McNemar 检验显示预设的推理与 λ′ 等于 2 比较无显著差异。

### 类别不均、评估盲区与复现前提下的选型建议

增益并不均匀。原文讨论指出，对作为回退类的 [breath] 与 [sigh]，识别器与听者而非裁判更偏好基线，[gasp] 在两个评估者下均下降，而这些类别在 Table 1 精简分析中被排除。工程选型若面向呼吸与叹息为主的场景，不能默认蒸馏版本更优，需要按类别单独验收。推理引导在 NV-Bench 裁判下为负 1.3 个百分点且高词错误句更多，说明推理时放大对比的稳定性不如蒸馏。

评估仍有盲区。识别器与裁判对真实录音的检出分别仅 65% 与 49%，裁判多报叹息，识别器在中文无发声录音上插入较多，因此跨评估者比较只能看方向是否一致，不能把任一评估者的绝对值当作真实实现率。人工听测仅 10 名听者、96 个句子，虽有 960 次判断，但自然度平局比例高，且只用克隆音色，其他系统与 NV-Bench 仅自动评分。DNSMOS（语音质量估计）相当不代表细粒度音质无差异，词汇代价虽小但在删除反事实下可达 2 个百分点以上。

复现需区分三件事。权重当前可在 Hugging Face 下载，源代码链接本次未能确认可达，试听页为论文提到的第三方演示页，可对照基线试听发声类别与位置，但不应据此推断代码可直接运行。训练复现依赖 7 个公开语料的重采样与 65,900 个样本构造，以及固定回退、投影与强度选择，原文给出 400 步与学习率等默认值，但未披露硬件与耗时。需要普通解码且容忍约 1 个百分点内词汇波动时，优先选择蒸馏学生，需要最高单句实现且可接受额外分支与更大词汇代价时，才考虑推理引导，全局放大条件引导不值得优先尝试。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文披露 VoxCPM2 按 160 ms 块自回归生成语音，其余采样率、帧长与步长、码率与通道维度原文未披露；推理为普通 CFG 在 w 等于 2 下解码，无反事实分支。
- **训练与评测数据**：学生均从 Track-2 基线出发，重复稀有类别后由 46,600 段录音得到 65,900 个样本，来自 7 个公开非言语语料；评测为 NVVSpeech Track-2 测试集 800 句中文加 800 句英文，每类约 100 个标签，另有 1,200 个无上下文条目与 NV-Bench 529 句。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅披露训练步数与优化配置，推理硬件原文未披露。
- **核心超参数与配置**：默认 400 步，批大小 126，学习率 5×10−6；推理引导 TCG 用固定回退、投影与 λ 等于 8，蒸馏用同一回退与 λ′ 等于 4；基线 CFG 尺度 w 等于 2，对比含全局 CFG w 等于 4 与蒸馏 CFG λ′ 等于 2。
- **推理速度与部署开销**：蒸馏学生推理无额外反事实分支，RTF、首包延迟、吞吐与显存原文未披露；推理引导需对每块评估两次条件，原文未给出量化开销。
- **开源产物与协议状态**：权重已在 Hugging Face 公开并可下载，源代码链接本次未能确认可达，试听页为论文提到的第三方演示链接，不代表作者代码可运行状态。
- **附录与补充材料要点**：原文未设独立附录，关键细节在正文第 5 节与第 6 节：11 种对数似然微调变体、三种反事实对比、引导样本与条件对比方法的对照，以及教师强制损失与合成实现的分离分析。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.35660v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定词语与音频历史仅对比标签反事实，并给出未投影对比近似对数几率梯度的推导，机制清晰可验证。

- 核心优势：蒸馏学生在1600句上双评价器从40.6%到50.5%与36.5%到52.1%，置信区间排除零且有960人次盲测显著支撑。

- 核心优势：以全局引导、蒸馏全局引导、引导样本训练与损失内对比CCA及11种似然变体作直接对照，区分对比位置与目标路线的因果效应。

- 主要短板：[breath]与[sigh]在识别器与听感上仍偏向基线且[gasp]在双评价器下下降，增益未覆盖全部16个类别。

- 主要短板：听测仅10名听众96句对比基线与Drama3且使用克隆音色，未提供个体一致性细节，其他系统仅自动评分。

- 主要短板：训练与推理成本、硬件与实时性均未披露，无RTF与延迟实测，部署泛化证据不足。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
