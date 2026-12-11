---
title: "SpectroBench: Can Vision-Language Models Read and Draw Voice?"
date: 2026-12-11
draft: false
tags: [语音识别, 音乐转录, 文本到语音, 基准测试, 基准设计]
categories: [论文速递]
description: "SpectroBench 用 400 个读图与 100 个画图条目检验前沿视觉语言模型经由语谱图处理语音与音乐的能力，发现四强模型十选一读词达 64% 至 76% 且单次绘制的单词可被识别器听懂半数以上并出现画比读更准的反转，代价是整句短语仍难读全、旋律已触顶且评价依赖识别器代理而非人工听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.15377"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只看图的大模型能否读懂与画出声音"
paper_digest_original_title: "SpectroBench: Can Vision-Language Models Read and Draw Voice?"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.15377v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.15377v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.15377v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "SpectroBench 用 400 个读图与 100 个画图条目检验前沿视觉语言模型经由语谱图处理语音与音乐的能力，发现四强模型十选一读词达 64% 至 76% 且单次绘制的单词可被识别器听懂半数以上并出现画比读更准的反转，代价是整句短语仍难读全、旋律已触顶且评价依赖识别器代理而非人工听测。"
paper_digest_reader_sections: [{"heading":"看不见的声音为何能被只看图的大模型检验","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SpectroBench 的 500 个条目与读画两条流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语谱图读法与防泄漏的选项和图像设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"画任务的代码约束、波形重建与双识别器判分","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"十选一远超随机但整句短语仍难读全","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单次绘制可被听懂且短语反超阅读","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"从三首英文歌曲的修订分歧看评价口径与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Jie Chu"},{"affiliations":["Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Ying Wen"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Muning Wen"}]
paper_digest_abstract_sha256: "95ccaa06a747baac6de8d4dfd2dcfff3b0065812fc8d8ca374a6bbd136cb63eb"
paper_digest_sidecars: {"citation.bib":{"sha256":"995cda281bcc6b491572b125d9d1cb8ea52464ba2e331da7b19017566a4b6238","url":"/audio-research-portal/client/papers/2026-12-11/2612-15377/citation.bib"},"citation.json":{"sha256":"9314ea43e636d19273f7e327cc1940f79624b7473a139ae5fc0a19012ea4e187","url":"/audio-research-portal/client/papers/2026-12-11/2612-15377/citation.json"},"citation.ris":{"sha256":"ae1710eeb1ae35a12b98adf0c4b994e5b0fd4e34642d5e8391de4fda9bc5c245","url":"/audio-research-portal/client/papers/2026-12-11/2612-15377/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d3c3b65b59239549636e5c88377a8408edd3e202efb7bdaa3694b273bc52e163","url":"/audio-research-portal/client/papers/2026-12-11/2612-15377/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "44a18f2e79b75fb5f456b0eb0b646b8bf439bb1e96fffd524a58650b0df42623"
paper_digest_api_reader_plan_sha256: "91f6443c00976157dfb233333cd33880bea43ab4d10c25dd9ca398d8b3959ab5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0449571a9590178884d9455f04f6778e1f4a4828f2a3a229cc7fbbec2661ef60"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4e908a995445c589114338e1894a0a30ca43df8c56332629810201967fe7068a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5d64e195719fe4c1114ef34bd7b43c119f2330ab5bf9f5d55b0e5d2e1f26a318"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "488d7fc4a60e9e4d82d52491a4a5506a1add3db90154a968aed985fac3b5eda3"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 只看图的大模型能否读懂与画出声音

> 英文题目：*[SpectroBench: Can Vision-Language Models Read and Draw Voice?](https://arxiv.org/abs/2612.15377v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 6.3/10 | 清晰度 7.1/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 8.1/10


## 👥 作者与机构

- Jie Chu：Shanghai Jiao Tong University；Shanghai Innovation Institute
- Ying Wen：Shanghai Jiao Tong University；Shanghai Innovation Institute
- Muning Wen：Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 视觉语言模型 (Vision-Language Models, VLMs) 已能看图问答并通过写代码绘图乃至生成视频，但声音本身不可见，能否处理听觉信号尚不清楚。音频可转为语谱图 (spectrogram)，时间为横轴，音高为纵轴，越响越暗，元音表现为几条水平共振峰带，擦音表现为顶部噪声，塞音表现为短静音加释放，乐音表现为等间距泛音线，汉语声调表现为基频走向。既有路线在该考验上失效，2025 年研究中 7B 到 38B 参数开源模型在四选一实词上接近随机猜测，纯文本模型写波形合成程序未实现可懂语音，说明视觉能力尚未外溢到听觉内容。

**核心思路与方法架构：** 与最接近的四选一读谱工作相比，本文增量是同时重测 2026 年前沿模型读谱能力并新增写码绘制能力，再固化为可复用基准 SpectroBench。单条样本追踪如下，语音按 8 ms 一列切分，形成 513 行覆盖 0 Hz 到 8000 Hz 的响度数值表，可视化为仅含语谱图的图像供读任务使用，绘制任务则反向要求模型仅用 numpy 与 math 写出返回该数值表的 Python 函数，自动检查拒绝调用音频库与傅里叶变换，迫使模型自行放置共振峰带与噪声线，再经 Griffin-Lim 算法转回音频。读任务覆盖 400 项真词、造词、2 到 5 词短语、汉语声调、和弦与旋律，写任务覆盖 100 项单词、短语与 4 到 16 音旋律，全程零样本、无音频输入、无反馈重绘，直击音色与内容耦合及连续语音切分困难。

**关键实验与核心代价：** 在 100 个真人实词、10 个选项条件下，四个最强模型准确率为 64% 到 76%，高于无图时的 6% 到 10%，无选项开放命名仍命中 6% 到 11%，打乱图文配对后仅约 0.1 项命中，证明命中来自图像。在 100 个 2 到 5 词短语上，阅读仅恢复 9% 到 12% 的词，而绘制经语音识别器可听出 47% 到 77%，单轮单次绘制的 60 个单词经 Whisper 准确转写 52% 到 62%，经 wav2vec 2.0 为 50% 到 57%，20 条旋律共 200 个音全部落在半个半音内。代价方面，行乱序打乱音高后 79 个可运行绘制的识别数从 27 个与 28 个降为 0 个，真实录音经同样语谱图往返仍被 Whisper 识别 99 项，说明失败来自绘制而非转换，全程未采用人工平均意见分听测，仅以识别器与看图打分的价值评估模型为判据。

**适用边界与深读导览：** 结论成立前提是清晰朗读、安静合成与标准语谱图渲染及识别器容错，噪声、口音、长篇连续语音与实时交互尚未覆盖，旋律项已触顶无法区分最强模型，歌曲修订仅 3 首英文加 3 首中文且视觉打分偏爱外观顺滑而牺牲节拍。深读时值得核查为何理解弱于生成，是绘制可从标准发音出发而阅读须应对真实变体，还是识别器容错与严格字符串判分放大了差距，以及看图评价在歌曲优选中是否奖励好看而非好听。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/BXZZcj/SpectroBench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 看不见的声音为何能被只看图的大模型检验

视觉语言模型最初只看图答题，随后出现用代码作图甚至生成视频的扩展，本文把这种扩展推向只应听的信号。任何音频都可画成语谱图，时间自左向右，音高自下向上，深色表示响亮，每种语音留下可辨标记。2025 年的研究曾报告 7 至 38 B 参数的开放模型在四选一读词中接近 25% 的随机水平，纯文本写程序直接合成声波也未获得可懂语音，而人类专家经训练可读谱，这构成待检验的反差。

#### 从图像理解到声音考验

这种扩展已有先例。机器人操作曾需专用动作模型，如今前沿模型可通过少量动作指令直接操控。图像与视频生成长期属于扩散变换器与统一多模态模型，如今模型可编写渲染代码成图成片，也可逐像素写图。模型还可浏览网页操作计算机，并可充当强化学习的奖励模型。相关论述认为一切模态皆可画在一张视觉画布上，音频即变为语谱图。本文追问正在于此，落在眼前的仍是可看之物，而声音本身不可见，能否被看见并画准，构成更严格的考验。

语谱图的读法已有清晰说明。横轴为时间，纵轴为音高，颜色越深表示该时刻该音高越响。人物说出 six 时，擦音 s 在顶部呈一片深色噪声，中间元音呈数条深色横带，塞音 k 先因气流受阻现出短暂静音，再爆破进入尾部擦音。不同元音的横带高度不同，see 的 ee 上带高于 2 kHz，soon 的 oo 上带低至 1 kHz 附近。乐音则呈叠层细线，最低为基音，上方为泛音，线条上下倾斜即对应音高升降，汉语声调亦据此判读。读谱因此类似读表，在条带、噪声、缺口与线条中寻找结构。

#### 读画分工与基准构成

读与画的输入输出完全不同。读只给一张语谱图，要求说出所说或所奏内容，覆盖真词、假词、短语、汉语声调、和弦与旋律，模型收不到任何音频。真词取自 Common Voice 的 100 个不同词语，由 100 位不同说话人说出，每词先无选项后给 10 个选项，假词、短语与声调采用合成嗓音，短语刻意选用罕见搭配，旋律采用随机音符，避免靠记忆猜中。画则给文字目标，要求写出返回语谱图数值表的函数，表格有 513 行对应 0 至 8000 Hz，每 8 ms 一列，只能用数值计算，不可调用音频库与傅里叶变换，绘图经标准算法转成声音再判分，单次尝试且不可试听回放。

任务之难在于语音纹理杂乱而音乐线条规则。孤立词有首尾静音分界，短语中词与词连读无缝，还须自行切分词界。绘制可从发音知识出发，摆放干净的元音条带与噪声，阅读则须应付真实嗓音的变体。判分一宽一严，绘画由在大规模语音上训练的识别器评判，对小误差较为宽容，阅读则对照唯一正确答案严格计分。主要发现是四强模型读词远超随机且出现开放式命名，画词与画旋律更可靠，甚至出现画比读更准的反转，而整句短语仍难读全，评价依赖识别器代理，后续各节展开执行顺序与前提代价。

为防选项与波形泄露答案，基准做了专门处理。真词每 10 题共用同一组 10 个选项，每项恰为其中一题的正确答案，选项表与答案无关。假词四选项交叉首音与元音，不存在居中选项。图像不带波形，只留语谱图，迫使模型使用音高信息。每种模型执行 825 次调用，包含每真词两次提问与无图对照，百分比附 95% 置信区间，配对比较采用精确检验。无图成绩远低，随机打乱问答配对后命中降至极低，说明得分来自图像而非猜测常见词。

成像条件亦按音高分区。语音图像显示 0 至 8 kHz，声调与音乐处在低频，声调图仅显示 0 至 1800 Hz，和弦与旋律图仅显示 0 至 2000 Hz。入门示例中旋律与声调纵轴止于约 1700 Hz 与约 1400 Hz，而语音示例为 8 kHz 与 4 kHz，以便细线清晰可见。每段保留录音须同时被两识别器转写正确，400 个假词选项中有 16 个恰与词典条目重合如 toys。无选项真词提示要求先简析声段再单行作答，作画提示只点标记种类，不给元音音高，旋律只给参考音。

学理前提在于任务理论可行而既有证据偏负。经训练的人类专家可从语谱图读词，说明视觉线索原则上足够。最接近的生成尝试让纯文本模型写程序直接合成声波，仅得基础音符，环境音粗配，无 10% 功合成语音。最新的读谱证据亦偏负，四选项下开放模型徘徊于随机水平。本研究因此换用 2026 年发布的前沿模型，重测阅读并新增绘画，形成 500 条基准，全部条目、提示与评分代码是否已公开尚无法确认，以检验能力是否已经出现。

防漏设计来自预试教训。选项若由正确答案改一音构成，正确答案居于组中心，无图亦可猜中， Claude Opus 5.5 与 Gemini 4 Carbon 在 10 题中无图答对 7 题与 8 题。波形条亦泄露节奏，仅波形即答对 30 题中 21 题，而仅语谱图答对 29 题，有 8 题更优无一更差。基准因此去掉波形，真词 10 题共用同一选项表，假词交叉首音与元音使任一项距其余皆等距，并对每道选择题重测无图成绩，确保得分须用音高信息。

### SpectroBench 的 500 个条目与读画两条流水线

SpectroBench 共 500 个条目，读占 400，画占 100。真词取自 Common Voice 的 100 个不同单词与 100 位不同发音人，每个真词问两次，先无选项后给十选项。假词如 mahv 与 moov 遵循英语音节但非真词，短语如 six smooth stones 由低共现词组成，旋律为随机音符，读画目标词不重叠。语音图显示 0 至 8 kHz，声调图仅显示 0 至 1800 Hz，和弦与旋律图仅显示 0 至 2000 Hz。

| Task | Items | The model gets | The model gives |
| --- | --- | --- | --- |
| Read, real word | 100 | picture, then picture and ten options | the word |
| Read, made-up word | 100 | picture and four options | one option |
| Read, phrase of 2 to 5 words | 100 | picture | the words |
| Read, Chinese tones | 50 | picture of four syllables | four tones |
| Read, chord type | 25 | picture and four options | one option |
| Read, melody | 25 | picture of 4 to 10 notes | the notes |
| Draw, word | 60 | the word | code that draws it |
| Draw, phrase of 2 to 5 words | 20 | the phrase | code that draws it |
| Draw, melody | 20 | 4 to 16 notes and their lengths | code that draws it |

上表列出九类任务的规模与输入输出。读真词给图再给图加十选项，读假词给图加四选项，读 2 至 5 词短语只给图，读声调给四音节图判四个声调，读和弦给图加四选项，读旋律给 4 至 10 音图。画词给目标词，画短语给 2 至 5 词，画旋律给 4 至 16 音及其时长，均要求返回代码。由于真词问两次，500 个条目对应 600 个提示，再加 225 个无图重问，每种模型共 825 次调用，百分比带 95% Wilson 区间，配对比较用 McNemar 检验。

下图总览两条流水线，上路为读，下路为画，左侧为输入，中间为只看图或只写码的模型，右侧为文字答案或播出判分，右侧还标出 400 个读条目覆盖真词假词短语声调和弦旋律，以及 100 个画条目覆盖词短语旋律，例子分别为读出 music 与画出 elephant 并被两识别器听懂，可一次看清端到端数据流。

[![原论文 Figure 1：SpectroBench tests two abilities. Top, Read.](https://arxiv.org/html/2612.15377v1/v6_fig1_overview.png)](https://arxiv.org/html/2612.15377v1/v6_fig1_overview.png)

*论文图 1：读画双路总览，上路只看图作答，下路写码绘图再播出判分（原论文 Figure 1）。*

读路把真人说一词的语谱图送入模型，模型只看图，横轴为时间，纵轴为音高，深色为响亮，输出如 music。画路把 Draw elephant 的文字请求送入模型，模型写出 numpy 代码，返回绘图，绘图经 Griffin and Lim 算法转成音频，再由识别器转写。以 1 秒为例，绘图表有 513 行对应 0 至 8000 Hz，每 8 ms 一列对应约 125 列，画元音须沿数行抬高数值，画 s 须在顶部填噪声，位置摆准才能被听懂。

### 语谱图读法与防泄漏的选项和图像设计

读任务共 6 种外观，每种面板标题给出问题，蓝色字为正确答案。真词如 paddock，假词如 mahv，短语如 six smooth stones，声调为四个音节，和弦如 minor triad，旋律如 A#3 A3 A#3 C4。下图用四个例子说明读谱依据，横轴均为时间，纵轴为音高，深色为响亮，c 与 d 为看清低音线条而截断纵轴，可先建立视觉直觉。

[![原论文 Figure 2：How to read a spectrogram. a, A real person says six.](https://arxiv.org/html/2612.15377v1/v6_fig0_primer.png)](https://arxiv.org/html/2612.15377v1/v6_fig0_primer.png)

*论文图 2：四例读谱依据，嘶声、元音带、泛音叠层与声调斜线分置不同频段（原论文 Figure 2）。*

图中 a 为真人说 six，首尾 s 在顶部呈噪声，中间 i 呈数条横带，k 先现短静音再爆破。b 中 see 的 ee 上带高于 2 kHz，soon 的 oo 上带低至 1 kHz 附近，元音高度即区分依据。c 中四音符呈叠层等距细线，最低为基音，上为泛音。d 中四个汉语声调分别呈凹平升降。c 与 d 纵轴止于约 1700 Hz 与 1400 Hz，而 a 与 b 达 8 kHz 与 4 kHz，读谱即找横带、噪声、空隙与斜线。

为防不读图也能得分，设计堵住两处泄漏。图像上去掉波形条，只留语谱图，迫使必须用唯语谱图有的音高。选项上避免中心词，真词每 10 题共用同一组 10 选项且各为一题答案，选项表与答案无关，假词用首音 m 或 n 交元音 ah 或 oo 组成 mahv nahv moov noov，任一选项与两邻差一音而与对角差两音。每道选择题再无图重问，短语用低共现防补全，旋律用随机音防记忆。

附录预实验量化两处泄漏。选项一音之差时，无图可答对 7 对 10 与 8 对 10，与有图相当，选项差异明显时无图仅 4 对 10 与 1 对 10。30 题四选合成词中，仅选项 8 对 30，仅起止条 10 对 30，仅波形 21 对 30，仅语谱图 29 对 30，两者叠加 28 对 30。35 词小词表开放读 8 对 20，而本基准 100 词仅 6 对 100，说明小词表虚高，当前设计更能反映真实读图能力。

### 画任务的代码约束、波形重建与双识别器判分

画任务要求写出一个 Python 函数，返回语谱图数值表，表格有 513 行对应 0 至 8000 Hz，每 8 ms 一列，1 秒对应约 125 列。画元音须沿数行抬高数值并持续元音时长，画 s 须在顶部填噪声，画音符须放叠层细线。函数只能用 numpy 与 math，自动检查拒绝音频库与傅里叶变换，模型不可先合成声波再转换，须自己摆每条带线。旋律仅给参考音 A4 440 Hz，不给元音音高。表格列数随目标时长而定。

#### 绘图接口与执行链条

执行顺序固定为先写码后转声。模型交出函数后，程序先查所用模块，含音频库或傅里叶变换即判违规，再试运行，失败亦计 0 分。通过者取其数值表，按标准算法重建波形，再送识别器判分。这一链条把作画位置与可听结果直接挂钩，模型在写码时未见未听自绘，不可重试。复现须保持同网格、同检查与同转换，否则分数不可比，网格错位或转换不同都会改变音高与时长对应。

推理为单次无反馈，模型未见未听自绘，不可重试，未通过代码检查或运行失败计 0 分。原文完整 Table A2 报告四强通过 100 对 100 且运行 98 对 100 至 99 对 100，而 MiniMax-M3 通过 86 对 100 运行 54 对 100，DeepSeek-V4 Vision 通过 94 对 100 运行 90 对 100。提示词给出目标、网格尺寸与规则，并点出应画的标记种类，但不给具体音高，复现须保持同网格、同检查与同转换，否则分数不可比。全部提示与代码随基准公开。

目标构成亦经去记忆化处理。真词与绘画目标词不重叠，短语选用罕见搭配如 six smooth stones，避免由首词补全，旋律采用随机音符而非熟曲，避免靠记忆命名。绘画覆盖 60 个单字、20 个两至五词短语与 20 段 4 至 16 音旋律并给出时值，阅读覆盖 100 真词、100 假词、100 短语、50 组声调、25 和弦与 25 旋律。这种对应使读画所需知识一致，画准条带即读准条带，判分差异来自任务形态而非知识范围。

#### 转声判分与对照验证

转声本身损失很小，真录音经同样语谱图往返后， Whisper 认出 99 对 100，wav2vec 2.0 认出 90 对 100，因此失败多在绘图而非转换。语音用两识别器转写，单字以转写恰为目标计对，短语计转写中出现目标词数，另报告词错率，即错、多、漏词数除以总词数，可超 100%。旋律按每音音高判分，偏离在半个半音内计为准，半音即钢琴相邻键的距离。真短语曾因识别器空转复读一句，报告采用封顶后的 1.1%，未封顶为 22.3%，以免单一卡顿掩盖整体。

用两识别器是因单一一台皆有偏向。Whisper 偏向生成流畅文本，易把模糊音猜成常见词，可能侥幸得分。wav2vec 2.0 逐字母记录所听声音，少有侥幸猜中，却易拼错可懂词，如把 dinosaur 写成 dina sar。双方在边界绘图上常各对一处，如 GPT-6.2 Astra 所画 fish， wav2vec 2.0 写成 fish 而 Whisper 写成 sish， Claude Opus 5.5 所画 dinosaur 则反之。因此同时报告双方成绩与共同命中，共同命中要求两台同时恰好转写为目标，最能说明绘图清晰。

对照证明识别器只对音高结构完整时报目标词。首批 15 个单音节目标如 cat、fish 与 moon，各模型共 79 幅可运行绘图，原样 Whisper 听对 27 幅，wav2vec 2.0 听对 28 幅，行上下打乱后双方均为 0 对 79，Whisper 多为空或 Thanks for watching。保留每笔标记但打乱音高对应，足以检验判分是否依赖位置。异目标评分 0 对 320，打乱短语词错率达 122.9% 与 100.0%，异目标达 114.3% 与 110.8%，说明分数来自模型所摆位置而非识别器自产，音高摆乱即失效。

音高定位全靠模型自行计算。作画提示对元音不给任何音高，旋律只给参考音 A4 440 Hz，模型须据此推算各音位置。写码模型能据规则算准，如不给具体音高仍画准 C 大调音阶。直接出图的文本图像模型则仅得形似，首问无音高时无一音准，给出各音赫兹后整体仍偏高约两键，亦无一音准。这反衬代码作画须内含频率映射知识，而非复刻外观。

判分对位置误差敏感而对小偏差宽容。元音条带摆高摆低即改元音身份，顶部噪声缺失即失擦音，静音间隙错位即乱塞音边界，音符叠线间距不合即偏离调式。识别器在大规模语音上训练，对轻微模糊仍可归并，却在音高整体打乱后一词不报。作画因此须把每段摆准到可被听懂，而非画出形似，阅读所需的条带、噪声、缺口与线条知识，在作画端须以坐标落点兑现，两端知识一致而任务形态相反。

### 十选一远超随机但整句短语仍难读全

读评测强调公平比较。6 种模型均收不到音频，每种 825 次调用，百分比带 95% Wilson 区间，配对比较用 McNemar 检验。每道选择题无图重问，开放题把答案与图片乱序配对，若靠猜常见词则乱序后仍应命中，实际乱序仅约 0.1 中，而原配 6 至 11 中，证明命中来自图像。下表精简四强加两弱的真词、假词、短语词错率与声调，完整和弦与旋律见原文完整 Table A1（本精简表未列出）。

| Model | Real word, ten options | No picture | Real word, no options | Made-up word | Phrase word error rate | Tones |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra | 73.0% 63.6 to 80.7 | 8.0% | 6.0% 2.8 to 12.5 | 68.0% 58.3 to 76.3 | 92.3% | 66.5% |
| Gemini 4 Neon | 76.0% 66.8 to 83.3 | 8.0% | 11.0% 6.2 to 18.6 | 72.0% 62.5 to 79.9 | 97.1% | 79.0% |
| Claude Opus 5.5 | 64.0% 54.2 to 72.7 | 10.0% | 6.0% 2.8 to 12.5 | 58.0% 48.2 to 67.2 | 95.1% | 70.0% |
| Gemini 4 Carbon | 71.0% 61.5 to 79.0 | 6.0% | 6.0% 2.8 to 12.5 | 61.0% 51.2 to 70.0 | 98.6% | 70.5% |
| MiniMax-M3 | 26.0% 18.4 to 35.4 | 12.0% | 0.0% 0.0 to 3.7 | 40.0% 30.9 to 49.8 | 105.1% | 51.0% |
| DeepSeek-V4 Vision | 26.0% 18.4 to 35.4 | 9.0% | 0.0% 0.0 to 3.7 | 36.0% 27.3 to 45.8 | 111.7% | 51.0% |

四强真词十选一达 64.0% 至 76.0%，机会仅 10%，无图跌至 6.0% 至 10.0%，说明图起作用。假词达 58.0% 至 72.0%，机会为 25%，须真读音而非回忆单词。开放无选项达 6.0% 至 11.0%，含 architecture associate unpublished 等长词，错答多近音如 paddock 答 jacket。短语词错率（WER）为 92.3% 至 98.6%，对应 32 至 42 对 350 词约 10%，乱配他句仅约 3 词仍中，整句全对仅 1 对 100 或 0 对 100。声调为 66.5% 至 79.0%，弱模型十选一 26.0% 仍高于无图，开放为 0 对 100。

下图分七面板展示读结果，a 为真词十选一，b 为真词无选项，c 为假词，d 为短语词，e 为声调，f 为和弦，g 为旋律音符。蓝色为四强模型，灰色为两弱模型，菱形为同题无图，红色虚线为机会水平，黑线为 95% 区间，d 按词出现计，整句全对未画出，可对比各任务难度与基线差距。

[![原论文 Figure 4：Reading results. Orange diamonds show the same question asked without the picture.](https://arxiv.org/html/2612.15377v1/v6_fig3_reading.svg)](https://arxiv.org/html/2612.15377v1/v6_fig3_reading.svg)

*论文图 4：七组读任务正确率，四强远超无图与机会水平，短语最难（原论文 Figure 4）。*

趋势是四强在各任务远超菱形与虚线，四强之间差异多小到难排序。规则线条易而杂乱语音难，声调、和弦与旋律近全对，短语最难因词连读无静音分界。解释分析显示，无选项时四强 29 个正确答案全引具体时间与频率，369 个错误中 365 个亦引，短语中三强约 98 对 99 引而 GPT-6.2 Astra 仅 6 对 99，如 paddock 一例中模型摆出 700 Hz 元音带与 0.39 至 0.45 秒静音却得出 jacket，精细解释不预示对错。

### 单次绘制可被听懂且短语反超阅读

画评测为单次无试听，代码须通过检查并可运行，否则计 0 分。语音由 Whisper 与 wav2vec 2.0 双转写，词以恰为目标计对，短语计出现词数并报告词错率（WER），旋律以半个半音内计为准。下表精简四强的词双识别器、共同对、短语词错率与音准，通过运行数与弱模型对照见原文完整 Table A2（本精简表未列出）。

| Model | Word, Whisper | Word, wav2vec 2.0 | Word, both | Phrase word error rate, Whisper | Phrase word error rate, wav2vec 2.0 | Notes in tune |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra | 56.7% 44.1 to 68.4 | 56.7% 44.1 to 68.4 | 30.0% 19.9 to 42.5 | 22.9% | 30.0% | 200/200 |
| Gemini 4 Neon | 61.7% 49.0 to 72.9 | 50.0% 37.7 to 62.3 | 35.0% 24.2 to 47.6 | 32.9% | 51.4% | 200/200 |
| Claude Opus 5.5 | 61.7% 49.0 to 72.9 | 55.0% 42.5 to 66.9 | 38.3% 27.1 to 51.0 | 31.4% | 38.6% | 200/200 |
| Gemini 4 Carbon | 51.7% 39.3 to 63.8 | 50.0% 37.7 to 62.3 | 33.3% 22.7 to 45.9 | 58.6% | 60.0% | 200/200 |

四强单次画词被 Whisper 听对 52% 至 62%，被 wav2vec 2.0 听对 50% 至 57%，双方同时听对 30% 至 38%。短语中 GPT-6.2 Astra 最强，Whisper 听到 58 对 70 词，wav2vec 2.0 听到 50 对 70 词，Claude Opus 5.5 甚至把五词句 frozen purple berries fill bowls 画到被 Whisper 逐字听全。旋律四强均为 200 对 200 音准。小实验中文本转图模型 Nano Banana 2 不给音高与给音高均 0 音准，给音高后整体仍高约两键，而 Gemini 4 Neon 写码全准。

下图对比 2 至 5 词短语的读与画，左面板为各模型，右面板为四强合在一起随词数变化。蓝色为读，以答案中出现计对，橙色为画，以识别器转写出现计对，画分数为两识别器平均，横轴为正确词占比或词数，纵轴为正确率，可直观看出反转是否随长度成立。

[![原论文 Figure 7：Reading and drawing phrases of two to five words.](https://arxiv.org/html/2612.15377v1/v6_fig6_read_vs_draw.svg)](https://arxiv.org/html/2612.15377v1/v6_fig6_read_vs_draw.svg)

*论文图 7：短语读画对比，各长度下绘制正确词占比均大幅高于阅读（原论文 Figure 7）。*

反转在各长度成立。四强读短语仅 9% 至 12% 词正确，画短语达 47% 至 77%。单词亦然，开放读 6% 至 11%，画 52% 至 62%。旋律为例外，双方皆全对。两可能原因是画可从已知发音摆干净版，读须应付真实嗓音变体，判分一宽一严，识别器容小错而读按单一严格答案判分。会读的模型多会画，比较指当前用途而非原理难易，不可误读为生成在原理上更易。

### 从三首英文歌曲的修订分歧看评价口径与复现边界

基准外案例检验画能否扩展到整歌。Gemini 4 Neon 按书面计划作三首 12 秒原创，合成谣、民谣华尔兹与蓝调 groove，定调定速定词定时定旋律和弦乐器，主声贝司和弦鼓俱全，人声频段伴奏降约 12 dB。初稿后分两分支各修订两轮，一支由度量评估模型报歌词命中、音高差与调速，一支由视觉评估模型 Claude Opus 5.5 只看图评论，双评委盲排三版。下表为度量分与最佳排名。

| Version | Lyric words heard | Key correct | Tempo error | Ranked best |
| --- | --- | --- | --- | --- |
| First draft | 20 of 25 | 2 of 3 | 23.0 beats per minute | 0 of 6 |
| After visual critic | 24 of 25 | 3 of 3 | 61.4 beats per minute | 6 of 6 |
| After metric critic | 25 of 25 | 3 of 3 | 0.7 beats per minute | 0 of 6 |

两分支均有助。初稿歌词 20 对 25，调性 2 对 3，速度误差 23.0 每分钟节拍数，最佳 0 对 6。视觉后 24 对 25，3 对 3，61.4，最佳 6 对 6。度量后 25 对 25，3 对 3，0.7，最佳 0 对 6。蓝调初稿仅 4 对 9，视觉指出铙钹盖人声后达 8 对 9。度量以硬鼓条保拍却无人评第一，视觉求顺滑赢全部排名却拍漂移，看谱评委重观感而度量重可听与准拍，独立评委亦同投视觉，中文三歌同流程亦可。

局限有三。旋律已触顶，四强读画皆全对，不再区分强弱。歌曲与转图研究小，仅三首英文歌与两段旋律，中文歌仅度量分支。Gemini 部分经中转或低估，原生 55 题中 53 对而中转 40 对，13 好 0 差，p 为 0.0002，81 原生题达 93%。推理用力高低 53.3% 至 61.7%，五风格 52.5% 至 60.0%，均无显著差。评价无人工听测，仅靠识别器代理与看谱评委，读画判分宽严不一，反转指用途，未验实时噪声与多渲染。

复现须对齐网格、检查与转换。论文声称发布全部条目、提示词、作答、代码与评分，无模型训练阶段，全为冻结推理。信号规格为语音 0 至 8 kHz 等分段，绘图 513 行对应 0 至 8000 Hz，每 8 ms 一列，硬件延迟显存原文未披露。选型上，需干净可懂短语或旋律可试画并配识别器验，需从真实杂乱语音抽信息仅作粗筛，视觉评估利顺滑但须另用节拍仪表，度量评估保字准拍稳却或损听感，使用时须按目标权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音图显示 0 至 8 kHz，声调图显示 0 至 1800 Hz，和弦与旋律图显示 0 至 2000 Hz，绘制输出为 513 行对应 0 至 8000 Hz、每列对应 8 ms 的数值表，1 秒对应约 125 列，重建采用 Griffin and Lim 算法
- **训练与评测数据**：无模型训练阶段，评测使用 SpectroBench 的 500 个条目，包含 400 个读条目与 100 个画条目，真词来自 Common Voice 的 100 个单词与 100 位发音人，其余使用合成语音，短语为低共现组合，旋律为随机音符
- **算力与训练耗时**：原文未披露训练硬件与耗时，本研究为冻结模型评测，每种模型执行 825 次调用，推理硬件原文未披露
- **核心超参数与配置**：无训练优化器与学习率，评测采用 95% Wilson 区间与配对 McNemar 检验，旋律按半个半音内计为准，歌曲调性采用 Krumhansl 方法判定，速度以每分钟节拍数度量
- **推理速度与部署开销**：单次尝试且不可试听回放，代码须通过无音频库与无傅里叶变换检查并可运行，失败计零分，四强通过率与运行率接近全过，弱模型明显偏低，延迟与显存原文未披露
- **开源产物与协议状态**：论文正文给出代码与数据链接并声称发布全部条目、提示词、作答、代码与评分代码，链接为 <https://github.com/BXZZcj/SpectroBench>，附录列出全部读写分数与歌曲细节
- **附录与补充材料要点**：附录给出读画全部分数与区间，选项与波形泄漏的预实验，推理用力与图片风格无显著差异的检验，跨模型互读小实验，以及英文与中文歌曲的逐版歌词、调性、速度与音高误差

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.15377v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：十题共享选项与造词正交设计加删除波形条，使无图对照回落至 6% 到 10%，确保分数来自音高内容。

- 核心优势：四强真词十选一 64% 到 76% 且 McNemar p 低于 0.007，行乱序 0/79 与错目标 0/320 归零对照验证绘制链路有效。

- 核心优势：单轮绘制单词经 Whisper 听对 52% 到 62% 经 wav2vec 听对 50% 到 57%，20 条旋律 200 音全部落在半个半音内。

- 主要短板：全程未采用人工平均意见分听测仅以双识别器与看图排序为判据，且视觉第一与度量最优方向相反。

- 主要短板：四强旋律项已触顶失去区分力且歌曲仅 3 首英文加 3 首中文，部分 Gemini 经中转原生 53 对 40 显示低估。

- 主要短板：画侧旋律以半个半音内为调准但原文未说明测音高具体工具，影响旋律满分结论的独立复现核查。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
