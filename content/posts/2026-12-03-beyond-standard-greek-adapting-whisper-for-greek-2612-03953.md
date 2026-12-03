---
title: "Beyond Standard Greek: Adapting Whisper for Greek Dialects through Curriculum Multitask Learning"
date: 2026-12-03
draft: false
tags: [语音识别, 语音翻译, 课程学习, 多任务学习, 低资源]
categories: [论文速递]
description: "针对希腊方言低资源下直接微调误差倍增的问题，论文提出从标准希腊语翻译经混合过渡到方言转写的四阶段多任务课程，在三种方言与三种 Whisper 容量上均超越直接微调并在大模型塞浦路斯上达到 24.89% 的 WER，代价是数倍于单阶段微调的采样量与尚未验证的跨变体泛化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03953"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越标准希腊语：分阶段课程多任务学习适配希腊方言语音识别"
paper_digest_original_title: "Beyond Standard Greek: Adapting Whisper for Greek Dialects through Curriculum Multitask Learning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03953v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03953v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03953v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"setting","id":"setting.low-resource","label":"低资源"}]
paper_digest_primary_method: "课程学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对希腊方言低资源下直接微调误差倍增的问题，论文提出从标准希腊语翻译经混合过渡到方言转写的四阶段多任务课程，在三种方言与三种 Whisper 容量上均超越直接微调并在大模型塞浦路斯上达到 24.89% 的 WER，代价是数倍于单阶段微调的采样量与尚未验证的跨变体泛化。"
paper_digest_reader_sections: [{"heading":"方言为何让通用模型失灵：希腊语低资源转写的三重困境","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从标准希腊语翻译走向方言转写：四阶段课程全貌","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合比例如何同时调度任务与领域：采样公式与一秒张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果：课程学习在三种方言与三种容量下稳定超越直接微调","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示的真相：翻译正则与供给语言何时最关键","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现与选型：结论在何种前提下成立","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece"],"name":"Antigoni Klimi"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece"],"name":"Dimitrios Damianos"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece","Archimedes Unit, Athena Research Center, Greece"],"name":"Stavros Bompolas"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece","Archimedes Unit, Athena Research Center, Greece"],"name":"Vivian Stamou"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece","Archimedes Unit, Athena Research Center, Greece"],"name":"Stella Markantonatou"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece"],"name":"Vassilis Katsouros"},{"affiliations":["Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece"],"name":"Georgios Paraskevopoulos"}]
paper_digest_abstract_sha256: "1852830b22852a59158abdb5bc41375a4826c61adcd77578f680058206a0e552"
paper_digest_sidecars: {"citation.bib":{"sha256":"b1f504277712a2b244fe86e9add839b48702d807cca98c6ee882d3831885e463","url":"/audio-research-portal/client/papers/2026-12-03/2612-03953/citation.bib"},"citation.json":{"sha256":"ba9edc51a0e386f440a0f3dabd9200790f7b7d9f08372617835fafa5ca8d750c","url":"/audio-research-portal/client/papers/2026-12-03/2612-03953/citation.json"},"citation.ris":{"sha256":"edcd3f30da0e6dbc9749649db34d290f4259457f280784ff0af94c2caf2fabae","url":"/audio-research-portal/client/papers/2026-12-03/2612-03953/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"585d65aadc391a5080fc1050afdfcd90aa27649787efc75d173cbfe5e1f65a19","url":"/audio-research-portal/client/papers/2026-12-03/2612-03953/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8d92656ee0dcf8b8e60fca87cb02d1a0c1632ffc5ad2cef43e88e015afaa6124"
paper_digest_api_reader_plan_sha256: "47163fd78a9cc56700f8b190e97060b2cfd1543328bce8571547b8ca42e38fdf"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "09ccacf7005277033e4a5a5557a323d7d5e6815a8048d1b24567c536b7b3286f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "e526fde548c2340b9d43cf8c3bcbba4ed2035f741fddf43da3589acee6d08734"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9ffa5f3c4d20f123d3336ba33951bb29df12a72a56332b06475c74380cb1ab95"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "31ecd528d102896f033dfa154b56107dc0b06b813ef1eaa095c0c34ba6e714ba"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 超越标准希腊语：分阶段课程多任务学习适配希腊方言语音识别

> 英文题目：*[Beyond Standard Greek: Adapting Whisper for Greek Dialects through Curriculum Multitask Learning](https://arxiv.org/abs/2612.03953v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 5.3/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10
>
> 发表/录用标记：Interspeech 2026
>
> DOI：`10.21437/Interspeech.2026-2567`


## 👥 作者与机构

- Antigoni Klimi：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece
- Dimitrios Damianos：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece
- Stavros Bompolas：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece；Archimedes Unit, Athena Research Center, Greece
- Vivian Stamou：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece；Archimedes Unit, Athena Research Center, Greece
- Stella Markantonatou：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece；Archimedes Unit, Athena Research Center, Greece
- Vassilis Katsouros：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece
- Georgios Paraskevopoulos：Institute for Language and Speech Processing (ILSP), Athena Research Center, Greece

## 📌 核心摘要

**问题与瓶颈：** 论文研究低资源希腊方言的自动语音识别 (automatic speech recognition, ASR)，输入为 16 kHz 采样波形并截断至 30 秒，输出为保留方言词汇形态的希腊语转写，存在正字法不统一与音系距离大的特点。引言引用的先前希腊变体基准显示，Whisper 等大规模多语言预训练模型在高分歧变体上零样本词错误率 (word error rate, WER, 越低越好 ↓) 超过 100%，即使监督微调后误差仍常约为标准现代希腊语两倍，涉及 Aivaliot、Cappadocian、Griko 与 Lesbian 等受语言接触影响的变体。根因在于方言构成独立声学语言域而非标准语微小变体，叠加转写稀缺、音系偏离与语言接触效应，常规单阶段随机微调难以同时解决分布突变与优化不稳定。本文以南部方言区的塞浦路斯、克里特与麦西尼亚三种低资源变体为检验对象。

**核心思路与方法架构：** 与最接近的常规单阶段方言微调相比，增量在于保留 Whisper 的 Transformer 编码器解码器主干，仅把监督轨迹改为任务与域二维渐进课程，并引入标准希腊语翻译预对齐与方言转写翻译多任务混合。以 1 秒 16 kHz 波形即 \(1 \times 16000\) 采样点张量为例，信号经 30 秒窗口截断或填充后进入编码器提取声学表示，再由解码器在任务提示控制下输出希腊语转写或英语翻译。课程含 4 个阶段，阶段 0 仅用标准希腊语到英语语音翻译 (speech translation, ST) 建立声语义对齐，阶段 1 以概率 \(\alpha\) 采样标准希腊语 ASR 并以概率 \(1-\alpha\) 采样方言 ST，阶段 2 以概率 \(\beta\) 采样方言 ASR 并以概率 \(1-\beta\) 采样方言 ST，阶段 3 仅用方言 ASR 收敛到目标，默认 \(\alpha = 0.4\) 且 \(\beta = 0.6\)。每阶段按固定样本预算顺序训练并继承上一阶段检查点，塞浦路斯与克里特每阶段 8 000 个样本而麦西尼亚每阶段 2 000 个样本，阶段学习率随进程递减且终阶段解码约束为希腊语转写，整体为离线非流式适配，未声称严格因果或实时约束。基线明确为编码器冻结而卷积特征提取器保持可训练，课程阶段是否沿用同一冻结边界论文未单独说明。

**关键实验与核心代价：** 在各方言留出测试集上以 WER 和字符错误率 (character error rate, CER, 越低越好 ↓) 为指标，课程训练在全部方言与全部规模上均低于零样本与常规微调，例如塞浦路斯 Whisper-small 的 WER 从常规微调的 52.38 变为课程训练的 35.61，Whisper-large-v3 从 33.93 变为 24.89。克里特 Whisper-large-v3 从常规微调的 33.93 变为课程训练的 17.69，麦西尼亚 Whisper-small 从 41.97 变为 30.25，CER 呈现同向变化。主导收益来自翻译监督，去除翻译的纯 ASR 课程在塞浦路斯 Whisper-small 上 WER 为 47.84，高于含翻译课程的 35.61。代价方面课程顺序执行四个阶段，基线为最多 2 048 个更新步，课程为固定样本预算，两者量纲不同且论文未给批量大小故无法换算比较，论文亦未披露训练时长、显存占用、推理时延或实时因子 (real-time factor, RTF, 越低越好 ↓)，仅以客观错误率验证。

**适用边界与深读导览：** 结论成立前提是南部希腊语区三种方言的约 0.6 小时至 10.9 小时转写规模与 Whisper-small 至 Whisper-large-v3 容量范围，以及报告的采样比例与阶段学习率配置。未覆盖引言强调的北部希腊语与土耳其语和意大利罗曼语接触型高分歧变体，也未验证噪声、远场、流式与端侧部署条件，标准语 donor 数据在较高资源方言上增益微弱。论文未提供音频试听演示页，翻译质量依赖自动生成加人工校对但未报告翻译质量指标。欲深究阶段混合公式与采样含义可查阅方法概述和架构，欲核对主结果与翻译消融及比例敏感性可查阅实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/athena-ilsp/Dialect-Adaptation> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/datasets/ilsp/Dialectal_Adaptation> — 链接可访问（HTTP 200）；含权重文件（.bin/.pt/.pth），许可证：apache-2.0

- 论文所列链接：<https://datacollective.mozillafoundation.org/> → <https://mozilladatacollective.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 方言为何让通用模型失灵：希腊语低资源转写的三重困境

希腊语方言识别长期受正字法不统一、音系偏离与转写稀缺三重制约。先前覆盖多种希腊变体的公开评测显示，部分受土耳其语与意大利罗曼语长期接触影响的变体在零样本下 WER（词错误率）超过 100%，即使经过有监督微调，方言误差仍常达到标准现代希腊语的 2 倍。三十余种印度变体与苏格兰口音的独立研究给出相似信号，谱系接近并不保证鲁棒，少量方言专属微调可能优于来自主流变体的迁移。论文据此把方言看作独立声学语言域，而非标准语的轻微扰动。

为把 3 种目标方言的资源差异与地理隔离联系起来，需要先阅读东地中海采集分布图。该图以不同色块标出塞浦路斯、克里特东部与麦西尼亚的采集区，并配有经纬网与千米比例尺。理解岛屿与半岛西南的空间分散，有助于解释后文塞浦路斯数据相对充足而麦西尼亚极度稀缺的格局，以及南部方言区内部仍分属不同次群的语言学背景。

[![原论文 Figure 2：Geographical distribution of the dialectal data examined in this work.](https://arxiv.org/html/2612.03953v1/greek-dialects1.png)](https://arxiv.org/html/2612.03953v1/greek-dialects1.png)

*论文图 2：东地中海方言采集分布：黄色塞浦路斯与蓝色克里特东部及红色麦西尼亚位置（原论文 Figure 2）。*

该地图底图为希腊与土耳其及周边海域，右上图例写明 Data Collection Areas 并列出 3 种颜色。右下黄色色块为塞浦路斯岛，中下方蓝色色块为克里特岛东部，左侧红色色块位于伯罗奔尼撒半岛西南，对应麦西尼亚。横轴标出 22°E 至 34°E，纵轴标出 37°N 与 40°N，左下给出 0 至 200 km 比例尺。色块彼此分离，直观呈现三处采集点在东地中海的跨度，为后文不同数据量下的适配难度提供地理注脚。

三处方言资源规模差异显著。塞浦路斯语料来自 Mozilla Common Voice 自发语音 23.0 版本的 el-CY 子集，含 1,284 个已校验片段约 10.9 小时，来自 10 位说话人，转写经母语者校对统一并做小写与标点归一，但保留方言词形。克里特语料来自 1998 年至 2001 年 Radio Mires 档案广播，含 12,921 个词元共 2,589 条话语，原始时长为 2 小时 1 分 35 秒，预处理后为 1 小时 21 分 12 秒。麦西尼亚仅含 4,721 个词元共 590 条话语，原始时长为 39 分 45 秒。已有直接微调与轻量适配及按难度排序的课程均未同时控制任务与领域轨迹，这正是本文分阶段课程要填补的空白。

### 从标准希腊语翻译走向方言转写：四阶段课程全貌

与常规直接微调相比，本文改动集中在监督信号的组织方式，而非 Whisper 结构本身。模型仍采用 Whisper Transformer 编码器解码器结构，沿用约 1,000,000 小时弱标注与 4,000,000 小时伪标注预训练得到的声学语义能力，评测覆盖 Whisper small、Whisper medium 与 Whisper large-v3 3 种容量。新增的实质增量有三点，邻近供给语言的标准希腊语数据、语音识别与语音翻译联合多任务，以及把翻译到转写与源域到方言域渐进混合的课程。音频统一为 16 kHz（采样率单位）波形输入并截断至 30 s，解码用任务提示区分转写与翻译目标。

为 1 秒看清四阶段如何从翻译滑向转写，需要先阅读课程流程示意图。该图从左向右用 4 个色块表示基础、热身、适配与专化阶段，蓝色、黄色与绿色区分不同功能，框内标注各阶段的任务混合与比例，底部标注领域由源域经混合域到目标域的变化。抓住箭头方向与框内比例数字，就能理解后文公式中采样概率的实际含义。

[![原论文 Figure 1：Staged multitask curriculum for dialectal ASR.](https://arxiv.org/html/2612.03953v1/image_.png)](https://arxiv.org/html/2612.03953v1/image_.png)

*论文图 1：四阶段课程示意：从希腊语翻译经混合过渡到方言转写及领域变化（原论文 Figure 1）。*

图中 4 个方框自左向右依次为希腊语到英语语音翻译、希腊语识别与方言翻译混合、方言识别与方言翻译混合，以及纯方言识别。中间两框分别标出 \(\alpha\) 为 0.4 与 1-\(\alpha\) 为 0.6，以及 \(\beta\) 为 0.6 与 1-\(\beta\) 为 0.4，底部领域标签依次为源域、混合域、混合域与目标域。箭头只沿主链前向传递，表示每一阶段从上一阶段终点检查点继续训练。下方小字点出各阶段作用，从特征提取与全局对齐，经跨语言知识迁移与域适配正则，到目标域收敛。

训练按阶段顺序执行，每阶段从上一阶段终点检查点初始化。塞浦路斯与克里特每阶段固定抽取 8,000 个样本，麦西尼亚因数据稀缺每阶段抽取 2,000 个样本。任务提示在训练时按样本任务字段动态注入，最终阶段解码约束为希腊语转写。各阶段学习率随阶段递减，例如 Whisper small 从 5×10−5 降至 5×10−6。推理采用贪心解码，最大生成长度为 225 个词元，原文未披露延迟、RTF（实时系数）与显存开销。

### 混合比例如何同时调度任务与领域：采样公式与一秒张量流

以一段 1 秒塞浦路斯方言录音为例，输入为 16 kHz 单通道波形共 16,000 个采样点，不足 30 s 无需截断，直接送入 Whisper 编码器。编码器主体冻结而卷积特征提取器保持可训练的设置在常规微调基线中明确说明，课程阶段是否沿用同一冻结边界原文未明确交代。编码器输出的声学表征送入解码器，解码器根据任务提示选择输出希腊语转写或英语翻译文本。原文未披露梅尔维度、帧移与各层隐向量宽度，因此无法给出逐层张量形状，只能追踪任务与领域分支在采样层的汇合与分流。

为形式化各阶段的数据混合，论文定义 4 类监督池。 \(G_{ST}\) 表示标准希腊语到英语语音翻译， \(G_{ASR}\) 表示标准希腊语识别， \(D_{ST}\) 表示方言到英语翻译， \(D_{ASR}\) 表示方言识别。 \(C^{(s)}\) 表示阶段 \(s\) 的采样集合， \(\alpha\) 为一阶段中标准识别占比， \(\beta\) 为二阶段中方言识别占比， \(s\) 取零到三的整数阶段编号。该公式的计算目标是给出每一训练样本应以何种概率来自哪一任务域池。

\[\begin{aligned} C^{(0)}&=\{\,x\mid x\sim G_{ST}\,\}\\ C^{(1)}&=\{\,x\mid x\sim G_{ASR}\ \text{w.p. }\alpha\ \text{or}\ x\sim D_{ST}\ \text{w.p. }(1-\alpha)\,\}\\ C^{(2)}&=\{\,x\mid x\sim D_{ASR}\ \text{w.p. }\beta\ \text{or}\ x\sim D_{ST}\ \text{w.p. }(1-\beta)\,\}\\ C^{(3)}&=\{\,x\mid x\sim D_{ASR}\,\},\end{aligned}\]

该式的直觉是把任务轴与领域轴解耦为两次渐进滑动。一阶段在源域识别与方言翻译之间混合，让方言声学在翻译语义锚定下首次出现，避免直接做方言识别的不稳定。二阶段完全进入方言域，在方言识别与方言翻译之间混合，用翻译做正则。若 \(\alpha\) 取 1 则一阶段退化为纯标准识别，若取 0 则退化为纯方言翻译，若 \(\beta\) 取 1 则二阶段退化为纯方言识别，若取 0 则退化为纯方言翻译。采样结果直接决定每批次转写与翻译损失的比例，进而驱动解码器在转写精度与跨语言语义保持之间分配梯度。

主课程取 \(\alpha\) 为 0.4 与 \(\beta\) 为 0.6，并在塞浦路斯上另试对称 0.5 与 0.5、偏翻译 0.2 与 0.4、偏识别 0.6 与 0.8 3 种调度。为分离翻译作用，还构造无翻译三阶段变体，零阶段为纯标准识别，一阶段为标准与方言识别各半，二阶段为纯方言识别。常规微调基线最多训练 2,048 个更新步，编码器冻结而卷积层可训练，课程训练的学习率分阶段递减但冻结细节未完全对应披露，复现时须按原文超参逐阶段初始化。

### 主结果：课程学习在三种方言与三种容量下稳定超越直接微调

评测采用各方言独立留出测试集，指标为 WER 与 CER（字错误率），数值越低越好。对比在同一 Whisper 容量内进行，含零样本、常规微调与本文课程 3 种策略。塞浦路斯与克里特每阶段用 8,000 个样本，麦西尼亚每阶段用 2,000 个样本，均为低资源条件。论文未报告方差、置信区间与人工听测，仅用客观误差率衡量，下列完整表给出 9 组对照的全部数字。

| Model | Setting | Cypriot WER | Cypriot CER | Cretan WER | Cretan CER | Messenian WER | Messenian CER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| small | ZS | 81.27 | 49.21 | 93.88 | 65.69 | 67.49 | 46.69 |
| small | FT | 52.38 | 32.33 | 51.37 | 18.75 | 41.97 | 19.74 |
| small | Curr. | 35.61 | 21.09 | 29.51 | 8.53 | 30.25 | 12.94 |
| medium | ZS | 69.03 | 39.69 | 77.98 | 55.98 | 61.44 | 57.38 |
| medium | FT | 37.85 | 26.71 | 41.07 | 15.06 | 22.31 | 9.25 |
| medium | Curr. | 32.47 | 20.50 | 21.17 | 5.88 | 20.42 | 7.80 |
| large-v3 | ZS | 58.33 | 31.42 | 60.46 | 37.08 | 22.31 | 15.42 |
| large-v3 | FT | 33.93 | 21.15 | 33.93 | 12.14 | 15.31 | 6.87 |
| large-v3 | Curr. | 24.89 | 15.39 | 17.69 | 5.04 | 14.56 | 5.66 |

表中课程策略在全部 9 组对照中同时低于零样本与常规微调。小容量增益最显著，塞浦路斯小模型从 81.27% 经 52.38% 降至 35.61%，克里特小模型从 93.88% 经 51.37% 降至 29.51%，麦西尼亚小模型从 67.49% 经 41.97% 降至 30.25%，CER 同步下降。大模型绝对值最优， Whisper large-v3 在三处方言上分别达到 24.89%、17.69% 与 14.56%。代价是四阶段采样总量远超 2,048 步的单阶段微调，且未验证北部与接触型变体，人工听感与统计显著性也未报告。

课程比例是否需要精调，论文在塞浦路斯上用 4 种调度做了对照。4 种调度共享翻译初始化与最终方言专化，仅中间两阶段的识别与翻译占比不同，涵盖均衡、偏翻译与偏识别 3 种倾向。下列完整表按模型容量列出不同 \(\alpha\) 与 \(\beta\) 下的 WER 与 CER，可检验均衡起点是否通用，也能看出容量相关的敏感差异。

| Model | α | β | WER | CER |
| --- | --- | --- | --- | --- |
| small | 0.4 | 0.6 | 35.61 | 21.09 |
| small | 0.5 | 0.5 | 33.56 | 18.93 |
| small | 0.2 | 0.4 | 36.63 | 21.31 |
| small | 0.6 | 0.8 | 40.22 | 24.13 |
| medium | 0.4 | 0.6 | 32.47 | 20.50 |
| medium | 0.5 | 0.5 | 30.63 | 19.66 |
| medium | 0.2 | 0.4 | 31.16 | 19.14 |
| medium | 0.6 | 0.8 | 30.26 | 19.32 |
| large-v3 | 0.4 | 0.6 | 24.89 | 15.39 |
| large-v3 | 0.5 | 0.5 | 25.28 | 15.49 |
| large-v3 | 0.2 | 0.4 | 27.30 | 17.51 |
| large-v3 | 0.6 | 0.8 | 27.10 | 17.14 |

小模型对比例最敏感，均衡 0.5 与 0.5 取得 33.56% 的 WER 与 18.93% 的 CER，优于原文默认 0.4 与 0.6 的 35.61%，而偏识别 0.6 与 0.8 恶化至 40.22%。中模型波动较小，最优出现在偏识别调度的 30.26%，大模型仍以原文渐进调度 24.89% 最优。结论是调度选择与容量相关，均衡可作通用起点，但小模型不宜过早压低翻译占比，否则失去正则保护。

### 消融揭示的真相：翻译正则与供给语言何时最关键

为分离供给语言的作用，论文对比课程中有无标准现代希腊语 GPC（希腊播客语料）预对齐。GPC 取自 4 个主题域各 5 小时弱监督子集，转写由 WhisperX 流程生成。有无供给数据的两组实验均保留翻译与课程结构，仅去除早期标准语支撑。下列完整表按容量列出塞浦路斯、克里特与麦西尼亚的有无对比，可判断供给数据是否总带来增益。

| Model | Donor Language | Cypriot WER | Cypriot CER | Cretan WER | Cretan CER | Messenian WER | Messenian CER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| small | w/o | 35.01 | 20.28 | 29.00 | 8.49 | 32.14 | 13.08 |
| small | w/ | 35.61 | 21.09 | 29.51 | 8.53 | 30.25 | 12.94 |
| medium | w/o | 31.02 | 19.93 | 23.47 | 6.53 | 20.60 | 8.42 |
| medium | w/ | 32.47 | 20.50 | 21.17 | 5.88 | 20.42 | 7.80 |
| large-v3 | w/o | 25.98 | 16.81 | 17.69 | 5.04 | 17.20 | 6.90 |
| large-v3 | w/ | 24.89 | 15.39 | 17.69 | 5.04 | 14.56 | 5.66 |

在相对高资源的塞浦路斯与克里特，有无供给数据差异微小，甚至小模型无供给时塞浦路斯为 35.01% 略优于有供给的 35.61%，中模型也有类似反转。低资源麦西尼亚则明显受益，小模型从 32.14% 降至 30.25%，大模型从 17.20% 降至 14.56%，克里特大模型持平于 17.69%。这说明供给语言并非在所有条件下都带来增益，其价值在数据极度稀缺时才凸显，复现时须区分高资源稳定区与低资源敏感区。

为分离翻译的作用，论文构造无翻译课程变体，仅保留从标准识别到方言识别的领域过渡。无翻译变体零阶段为纯标准识别，一阶段为标准与方言识别各半，二阶段为纯方言识别，与对角线课程的翻译正则形成直接对照。下列完整表给出 3 种方言与 3 种容量下有无翻译的 WER 与 CER，可直接量化翻译正则的贡献。

| Model | Translation | Cypriot WER | Cypriot CER | Cretan WER | Cretan CER | Messenian WER | Messenian CER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | w/o | 47.84 | 36.59 | 44.64 | 27.80 | 44.05 | 29.23 |
| Small | w/ | 35.61 | 21.09 | 29.51 | 8.53 | 30.25 | 12.94 |
| Medium | w/o | 35.45 | 21.93 | 24.23 | 7.18 | 23.44 | 10.77 |
| Medium | w/ | 32.47 | 20.50 | 21.17 | 5.88 | 20.42 | 7.80 |
| Large-v3 | w/o | 30.01 | 19.44 | 24.57 | 7.29 | 17.58 | 7.90 |
| Large-v3 | w/ | 24.89 | 15.39 | 17.69 | 5.04 | 14.56 | 5.66 |

加入翻译在全部 6 组对照中一致降低误差，且小模型收益超过 12 个百分点。塞浦路斯小模型从 47.84% 降至 35.61%，克里特从 44.64% 降至 29.51%，麦西尼亚从 44.05% 降至 30.25%，CER 同步大幅下降。中模型与大模型也有系统性增益，例如大模型塞浦路斯从 30.01% 降至 24.89%。这证明翻译提供超越纯领域调度的稳定作用，但实验未报告方差与显著性，且翻译文本依赖 Llama-Krikri-8B-Instruct 模型生成加人工校对，质量边界未量化。

### 边界、复现与选型：结论在何种前提下成立

结论成立的前提是南部方言区内的 3 种变体与现有测试划分。论文未覆盖引言提及的高偏离北部与接触型变体，如受土耳其语影响的艾瓦利与卡帕多西亚、受意大利罗曼语影响的格里科语，以及莱斯博斯等北现代希腊语，未来工作才计划扩展到更具挑战的接触型与北部变体。所有翻译监督依赖自动生成加人工校对，标准语播客语料本身为弱监督，转写噪声可能渗入早期课程。若更换翻译引擎或取消人工校对，增益能否保持原文未验证，跨引擎稳定性仍待检验。

#### 课程分工与执行顺序

课程按任务与地域两个维度渐进推进。起始阶段只用标准希腊语到英语的语音翻译建立稳定的声学语义表示，随后以一定概率取标准语转写并以余下概率取方言翻译的方式引入方言声学，接着完全进入方言域并在方言转写与方言翻译之间分配比例，最后只保留方言转写做专项化。每阶段由上一阶段检查点连续初始化，并按样本任务字段动态注入转写或翻译解码提示，最终阶段约束为希腊语转写。

主课程取 \(\alpha\) 为 0.4 与 \(\beta\) 为 0.6，塞浦路斯与克里特每阶段固定抽取 8,000 个样本，麦西尼亚因数据有限每阶段抽取 2,000 个样本。常规单阶段微调最多训练 2,048 个更新步并冻结编码器而保留卷积特征提取器可训练，课程则分 4 个阶段递减学习率并按小中大 3 种容量分别设置。音频统一重采样至 16 kHz 并截断至 30 秒，推理采用贪心解码且最大生成长度为 225 个词元。

#### 开销权衡与复现核对

部署代价方面，课程每阶段数千样本的总量与 4 组学习率调度明显高于单阶段微调，小模型虽增益大但绝对误差仍在 30% 左右，大模型绝对最优但训练与推理开销更大。原文未披露实时系数、首包延迟、吞吐与显存占用，也未给出方差与置信区间，无法判断相近调度间如 30.63% 与 30.26% 的差异是否显著。实际流式或离线因果约束下的表现同样未评测，选型时须预留验证预算并在目标硬件上复测延迟与吞吐。

复现需要严格对齐原文超参与数据版本。塞浦路斯用公共语音 23.0 版本的塞浦路斯希腊语子集并经强制对齐切分与统一码归一，克里特与麦西尼亚用已有语料的预处理后时长，翻译统一为英语并保留方言词形。论文正文列出代码与数据集链接，许可范围与依赖版本未在正文详述，可达状态以资源验证记录为准，复现前须核对链接中的说明文件与数据版本号。课程比例与分阶段学习率须逐容量设置，不可跨容量混用。

工程选型上，若目标方言仅有数十分钟语料，可优先保留供给语言预对齐与翻译正则，参考麦西尼亚大模型从 17.20% 到 14.56% 的收益。若算力仅容纳小模型，可从均衡 0.5 与 0.5 起步，避免一开始就采用偏识别调度导致 40.22% 的恶化。若追求绝对精度且数据相对充足，可采用大模型加渐进 0.4 与 0.6 调度，并在最终阶段约束为方言转写。任何迁移到新方言时，都应先复现塞浦路斯主结果，再做小范围比例扫描并固定随机种子观察波动。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一重采样至 16 kHz 单通道波形输入，推理截断至 30 秒，贪心解码最大生成长度为 225 个词元，最终阶段约束为希腊语转写提示，原文未披露滤波器组维度与帧移等前端细节
- **训练与评测数据**：塞浦路斯取自 Mozilla Common Voice 自发语音 23.0 版本 el-CY 子集含 1,284 个片段约 10.9 小时来自 10 位说话人，克里特为档案广播含 12,921 个词元共 2,589 条话语，麦西尼亚含 4,721 个词元共 590 条话语，另用希腊播客语料每域 5 小时子集做标准语支撑，翻译由大语言模型生成加人工校对
- **算力与训练耗时**：原文未披露训练所用加速卡型号与数量及训练耗时与并行策略，仅在致谢中提及使用 LEONARDO 超算资源与相关项目资助
- **核心超参数与配置**：塞浦路斯与克里特每阶段 8,000 个样本，麦西尼亚每阶段 2,000 个样本，主课程取 \(\alpha\) 为 0.4 与 \(\beta\) 为 0.6，另试对称与偏向调度，常规微调最多 2,048 个更新步，分阶段学习率随阶段递减并从上一阶段检查点初始化
- **推理速度与部署开销**：原文未披露实时系数与首包延迟及吞吐与显存占用，仅说明推理采用贪心解码并在最终阶段约束为希腊语转写提示
- **开源产物与协议状态**：论文正文列出代码链接与数据集链接，正文未说明许可范围与运行依赖版本，可达状态以资源验证记录为准
- **附录与补充材料要点**：原文未设独立附录章节，未提供形式化证明与额外超参扫描，致谢披露欧洲超算资助与机时，生成式工具仅用于语言润色

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.03953v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：课程训练在三种方言三种规模共九组对比中均低于零样本与常规微调，跨规模一致性扎实。

- 核心优势：有翻译课程在全部设置上均优于无翻译纯ASR课程，小模型差距超12个WER点，直接证实翻译正则的核心作用。

- 核心优势：四阶段任务域二维课程以显式公式与α=0.4、β=0.6及分阶段学习率完整定义采样调度，可核对性强。

- 主要短板：基线最多2048更新步与课程固定样本预算量纲不同且批量未披露，无法换算比较训练代价公平性。

- 主要短板：未报告置信区间与统计显著性，翻译依赖自动生成加人工校对却未报告翻译质量，GPC弱监督噪声未控制。

- 主要短板：结论仅限南部三方言约0.6至10.9小时范围，未覆盖引言强调的北部与接触型高分歧变体与噪声流式条件。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
