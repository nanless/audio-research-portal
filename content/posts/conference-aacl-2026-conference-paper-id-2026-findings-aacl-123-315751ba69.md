---
title: "NüshuVoice: Reviving the Voice of Endangered Nüshu with Pitch-Aware Text-to-Speech"
date: 2026-11-28
draft: false
description: "女书语音合成面临仅有 873 个孤立档案音节而无整句语料的困难，本文拼接出 1,252 条 98.80 分钟的整句数据集并提出在 VITS 中加入帧级音高分支的 Nüshu-PitchVITS ，在同切分下取得 MCD 3.11 、 F0 相关 0.92 与可懂度 4.97 的最优结果，代价是拼接语流缺失自然韵律且训练测试可能共享底层单元。"
tags: ["数据集", "变分自编码器", "低资源", "文本到语音"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从孤立音节到整句可懂语音的女书复声之路"
paper_digest_original_title: "NüshuVoice: Reviving the Voice of Endangered Nüshu with Pitch-Aware Text-to-Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.123"
paper_digest_workbench_source_sha256: "ead3462d81f310fe8ea69e60997ef00855412b85dea6d71c5a6d429a70e47eb3"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.123/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.123.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "女书语音合成面临仅有 873 个孤立档案音节而无整句语料的困难，本文拼接出 1,252 条 98.80 分钟的整句数据集并提出在 VITS 中加入帧级音高分支的 Nüshu-PitchVITS ，在同切分下取得 MCD 3.11 、 F0 相关 0.92 与可懂度 4.97 的最优结果，代价是拼接语流缺失自然韵律且训练测试可能共享底层单元。"
paper_digest_reader_sections: [{"heading":"江永女书为何能看不能听与极低资源合成的双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先查字典转音标再合成的两步路线与音高偏置选择","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从档案字典到整句对齐的女书语音数据集搭建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"帧级音高预测如何绕开对齐并分两阶段优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"音高显式建模在频谱与可懂度上取得的收益与前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"拼接语料、封闭评测与复现条件决定的使用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Ocean University of China"],"name":"Hongkun Yang"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"YI Xinhui"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Zhao Xiyan"},{"affiliations":["Cornell University"],"name":"Yibo Meng"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Lionel Z. Wang"},{"affiliations":["Nanyang Technological University"],"name":"Lixu Wang"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yaqi Zhang"},{"affiliations":["University of Michigan–Ann Arbor"],"name":"Ruiqi Chen"},{"affiliations":["Nanyang Technological University"],"name":"Xuanyue Zhao"},{"affiliations":["Nanyang Technological University"],"name":"Lanxin Zhang"},{"affiliations":["University of Science and Technology of China"],"name":"Yu Zeng"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Chu Weijia"},{"affiliations":["Harbin Institute of Technology"],"name":"Yiming Ma"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Chenyu Liu"},{"affiliations":["University of Science and Technology of China"],"name":"Jianghao Lin"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Xu Xin"}]
paper_digest_abstract_sha256: "1b6963714c684f517ff8481c913d66c1458a0edc983d1317413b6837a10fc51c"
paper_digest_sidecars: {"citation.bib":{"sha256":"40cbc22116bbee532994d1ad92134a91b7ae23977cf6b0decbeff35329bb69fd","url":"/audio-research-portal/client/papers/2026-11-28/conference-315751ba6992f9bbb86f194a/citation.bib"},"citation.json":{"sha256":"b0834ef00756cfa83a79c125c0aad297d5dd4f74b9d015b4152a955385a156ff","url":"/audio-research-portal/client/papers/2026-11-28/conference-315751ba6992f9bbb86f194a/citation.json"},"citation.ris":{"sha256":"156bee72732292958d61b781d580e8b00d0249d922d6425ee933fd39eb38f90b","url":"/audio-research-portal/client/papers/2026-11-28/conference-315751ba6992f9bbb86f194a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c8f5da2e5ceeb54e3d56c04f1e6fed5dd90a51222a1bcccb27c7fc544c73bc55","url":"/audio-research-portal/client/papers/2026-11-28/conference-315751ba6992f9bbb86f194a/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.123"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.123"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.123"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.123/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.123.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3ead1e6fa7ada8965c0cf2011001f131f5127cd14d674883a067dfc8d56e0a8e"
paper_digest_api_reader_plan_sha256: "0463426576def61ce694cfa751865f992536bda948144368fb9379307e843d2c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7344af92478a9015b9cddb1d92d4775b61c0cbb59881cea7331266721eb5abef"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "510b8beb3abb06ae7d6bd2c570c6be80c166bfb6a9defa000b612fd5a26e370d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dfb0ac2dff7369f13294132fffeb315cbbd9db7116e538a522a06c70db164b45"
paper_digest_api_reader_author_count: 16
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "51b40c2b2deb178b9dcfe5c750c60ca2bf303c058d1efbf05515c519df79f1f0"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.vae","label":"变分自编码器"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "变分自编码器"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从孤立音节到整句可懂语音的女书复声之路

> 英文题目：*NüshuVoice: Reviving the Voice of Endangered Nüshu with Pitch-Aware Text-to-Speech*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.123`
> DOI：`10.18653/v1/2026.findings-aacl.123`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.123/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.123.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hongkun Yang：Ocean University of China
- YI Xinhui：The Hong Kong Polytechnic University
- Zhao Xiyan：The Hong Kong Polytechnic University
- Yibo Meng：Cornell University
- Lionel Z. Wang：The Hong Kong Polytechnic University
- Lixu Wang：Nanyang Technological University
- Yaqi Zhang：Shanghai Jiao Tong University
- Ruiqi Chen：University of Michigan–Ann Arbor
- Xuanyue Zhao：Nanyang Technological University
- Lanxin Zhang：Nanyang Technological University
- Yu Zeng：University of Science and Technology of China
- Chu Weijia：The Hong Kong Polytechnic University
- Yiming Ma：Harbin Institute of Technology
- Chenyu Liu：The Hong Kong Polytechnic University
- Jianghao Lin：University of Science and Technology of China
- Xu Xin：The Hong Kong Polytechnic University

## 📌 核心摘要

**问题与瓶颈：** 女书是湖南江永地区历史上女性使用的音节文字，每个字形对应江永方言中一个音节的声母、韵母与声调，具有听觉遗产属性。已有计算研究集中于文本数字化、编码与视觉识别，可显示与识别字形，却无法提供符合历史依据的可听发音。输入为标准化 Unicode 女书文本与带 5 级调值的音标转写，输出为语句波形。可用录音仅为 873 段非 studio 环境的孤立音节档案发音，缺乏自然连续语句，而自回归模型注意力在小数据下易崩溃，非自回归模型依赖时长标签或外部对齐器，标准变分端到端模型在配对数据过少时对齐不稳与韵律建模弱。

**核心思路与方法架构：** 与最接近的 VITS 基线相比，Nüshu-PitchVITS 保留条件变分自编码器、单调对齐搜索与对抗解码主体，仅增加一条显式韵律偏置，参数由英文预训练 VITS 初始化。以一句 4 字女书为例，字形先经词典映射为带 1 到 5 调值的国际音标序列，再送入文本编码器得到音素级隐状态 H。单调对齐搜索将 H 扩展到帧级，2 层一维卷积加层归一化与 ReLU 构成的基频预测器估计帧级对数基频 log-F0，经线性投影加到潜变量 Z 上再由波形解码器生成音频，预测分支经停止梯度排除在对齐计算之外。训练采用两阶段策略，先冻结波形解码器与后验编码器，仅更新文本编码器、时长预测器、归一化流与基频预测器，再解冻联合训练，监督使用 WORLD 中 DIO 算法提取的真实 log-F0 均方误差，属离线整句合成，未声称流式或实时。

**关键实验与核心代价：** 在自建 NüshuVoice 基准上评测，该基准含 1252 条语句共 98.80 分钟，其中训练集 1002 条 79.00 分钟，验证集 125 条 10.00 分钟，测试集 125 条 9.80 分钟，语句音频由孤立音节按音标顺序拼接得到。同一划分下对比 Tacotron 2、FastSpeech 2、Glow-TTS、F5-TTS 与 VITS，Nüshu-PitchVITS 的梅尔倒谱失真（MCD，越低越好 ↓）从 VITS 基线的 5.19 变为 3.11，基频均方根误差（F0 RMSE，越低越好 ↓）从 23.42 变为 13.23，基频皮尔逊相关系数（F0 Corr，越高越好 ↑）从 0.73 变为 0.92。人工主观平均意见分（MOS，越高越好 ↑）中可懂度从 3.90 变为 4.97，自然度为 3.31，高于 F5-TTS 的 3.10 与 VITS 的 3.03，接近档案拼接真值录音的 3.34，因无女书自动语音识别系统而未报告词错率。关键收益来自显式基频条件，VITS 对照可视为去基频消融，而传统三基线 MCD 高于 37 且可懂度接近 1.0，呈崩溃式退化。主要代价是拼接音频缺失协同发音与话语韵律，且真值自然度本身仅 3.34，限制了结论外推。

**适用边界与深读导览：** 上述结论仅在受控档案重建设定内成立，依赖有限孤立音节库存的拼接音频，不覆盖自然连续朗读、自发话语韵律、多说话人与多风格泛化，严格 Unicode 过滤也排除了无精确数字等价物的历史异体字。工程上仅报告单张 NVIDIA RTX 5090 GPU 上的 FP16 训练，未提供延迟、吞吐或 RTF 实测，不构成实时或端侧部署依据，公开发布附带再分发限制，需尊重原始录音许可。欲深究构建管线可查正文图 2 与附录 A，模型训练与推理流程可查图 3、算法 1 与式 1 至式 15，客观定义与主观指南可查附录 B，谱图对比可查图 4。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 江永女书为何能看不能听与极低资源合成的双重瓶颈

#### 女书属性与既有缺口

女书是流传于中国湖南江永一带的特殊文字，长期由当地妇女在缺少正规教育机会的条件下使用，被视为少见的以女性群体为主要创造与传承主体的文字。与偏表意的常见汉字不同，女书属于音节文字，每一个字形对应江永方言中的一个音节，包含声母、韵母与声调信息。因此，字形既是书写符号，也是方言发音的载体，只保字形而不恢复发音，难以完整留存其文化面貌。这种在特定历史条件下形成的书写实践既是交流工具，也承载了女性群体的文化能动性。

已有计算研究多集中在文字与视觉侧，围绕数字化、编码与视觉识别展开，例如提出标准化编码思路，以及面向极低资源语言的大模型探索与光学字符识别基准。这些工作让女书能够在屏幕上显示与被识别，却没有解决如何发音的问题。对于学习者与文化应用而言，看得见字形但听不到对应声调与方言色彩，仍无法建立字、音、义之间的联系。论文强调，声调动态与方言特征难以触达，语音合成在此成为连接字形、音标标注与历史发音的计算接口，而声学重建的缺失正是本文要补上的环节。

#### 资源约束与任务界定

合成困难来自语料的极端稀缺。文本汇编收录约 63,665 字，涵盖书信、叙事诗与民歌，并配有音标转写与汉语翻译，发音资源则主要是一部电子字典中的 873 个孤立音节录音，录制条件为档案留存而非录音室，缺少整句自然语流。现代语音合成通常需要大量文本与语音配对数据，数据过少时自回归模型的注意力容易失稳，非自回归模型又依赖时长标注或外部对齐器，依赖大规模声学预训练的模型也难以直接迁移。论文指出，常被视为低资源的数小时语料在此仍显奢侈，因而选择可端到端训练且无需外部对齐器即可学习文本与语音对应的框架作为起点。文本与音频以同一编号对齐，便于追溯每个整句所用的孤立录音序列。

该起点仍不充分，有限配对数据会让无监督对齐不稳定。为此，论文利用女书自带的 5 级标调信息，把取值为 1 到 5 的调值作为显式声调先验。基频条件分支在对齐确定之后再影响声学实现，避免干扰对齐估计，并以韵律归纳偏置约束隐表示。输入侧先经词典把女书字符映射为国际音标序列，再由声学模型生成波形，调值感知表示同时服务于对齐扩展与帧级音高预测。

论文把任务定义为从规范 Unicode 女书文本出发，经由带 5 级调值的音标序列生成对应波形。输入是经过校验的女书字符串与其国际音标转写、汉语翻译，输出是与音节顺序一致的语句波形。评价同时看频谱保真度、基频重建与人耳感受，客观侧用 MCD (梅尔倒谱失真)、F0 (基频) 均方根误差与 F0 相关系数，主观侧用人评自然度与可懂度 MOS (平均意见分)。由于不存在女书语音识别系统，无法用识别错误率代理可懂度，只能依赖人工听评。目标是在极低资源下同时保住频谱细节、音高曲线与语句可懂性，结论也只在档案重建设定内成立。

### 先查字典转音标再合成的两步路线与音高偏置选择

要理解整体思路，可以先看原图中的上下对照。上半呈现不懂发音时的失败应答，下半给出本文的解决链条。从左到右的 5 个方框标明了文字、字典、音标、模型与音频的位置，箭头方向即数据流动方向。沿着这条链条阅读，就能抓住输入如何一步步变为波形。注意上下两半人物与机器人表情差异，它们直观区分了有无发音知识时的系统行为，有助于定位字典的作用。

[![原论文 Figure 1：A simplified, stylized illustration of our Nüshu-PitchVITS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-1.png)

*论文图 1：女书语音合成两步走示意，上半为缺发音知识的失败应答，下半为查字典转音标后合成的成功链条（原论文 Figure 1）。*

图中上半为虚线框内的问答，左侧人物要求朗读女书文本，右侧表情沮丧的机器人表示不知发音而无法合成，中间悬浮 5 个女书字形。下半在粉色横条标注框架名后，人物补充要求先查字典转写再合成，机器人转为微笑应答。底部链条依次为女书文本、女书字典、 IPA 、 Nüshu-PitchVITS 与音频，箭头单向连接。顶部混入的机构名称为原图裁切时带入的版面文字，不属于流程本身，阅读时应聚焦中间与底部的链条。

与最近的直接基线标准 VITS 相比，新框架保留了端到端变分自编码与对抗解码，以及无需外部对齐器的单调对齐搜索，替换的是韵律建模方式。新增了一个帧级音高预测分支，把 5 级调值蕴含的声调信息作为显式偏置注入声学隐变量。模型输入不再是原始字形，而是带调值的音标序列。原文未披露采样率、帧长、步长与隐层维度等信号规格，因此无法给出每秒帧数与通道数的确切数值，只能以音素数 \(N\) 与声学帧数 \(T\) 描述相对关系。

以左列示例语句为贯穿样本教学例子，其 IPA 转写含 9 个带调音节，记音素总数为 \(N\) 。文本编码器把该序列编码为 \(N\) 行隐状态矩阵，每行维度为 \(d\) 。单调对齐搜索给出 \(T\) 行 \(N\) 列的硬对齐矩阵，每帧只对齐到一个音素，扩展后得到 \(T\) 行帧级隐状态。音高预测器输出长度为 \(T\) 的对数基频序列，经线性映射后与后验隐变量相加，再送入波形解码器生成波形。上述 \(d\) 与 \(T\) 的具体数值原文未披露，此处仅为结构示意，不代表实测配置。

### 从档案字典到整句对齐的女书语音数据集搭建

数据集搭建分为收集、过滤与拼接 3 段，原图用黄绿蓝三块并排呈现。左侧黄色块列出文字与音频来源，中间绿色块展示字形比对与保留舍弃判定，右侧蓝色块说明单音节如何拼成整句。顺着左右箭头阅读，可以看清每一句文本与音频如何建立一对一联系，也能理解为何需要严格过滤才能保证后续合成的可靠性。

[![原论文 Figure 2：Overview of the construction pipeline of NüshuVoice.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-2.png)

*论文图 2：女书语音数据集三阶段搭建流程，从档案收集与过滤到单音节拼接成整句（原论文 Figure 2）。*

图中首段收集从《江永女书之谜》取女书、汉语与音标文本，从发音电子字典取孤立波形，前者提供语句与翻译，后者提供发音单元。中段过滤并置来源字形与 Unicode 字形，一致则保留，无对应或笔画构件差异则整句舍弃，判定标准极为保守。末段拼接把一句中的多个单音节波形按顺序拼接为整句波形，下方长条示意拼接后的连续语句。该图未给出时长与采样细节，重点在于判定逻辑与拼接顺序，而非声学参数。

下表为数据集划分与时长的官方统计，是判断数据量级与训练测试比例的直接依据。训练、验证与测试的条数与分钟数分别列出，总量能够用于核对切分是否完整，也能看出平均时长与资源稀缺程度。阅读时先看总量，再看训练占比，最后结合 873 个孤立音节理解拼接来源，才能体会极低资源的含义。

| Data Split | Utterances | Duration (mins) |
| --- | --- | --- |
| Train | 1,002 | 79.00 |
| Validation | 125 | 10.00 |
| Test | 125 | 9.80 |
| Total | 1,252 | 98.80 |

表中训练集为 1,002 条共 79.00 分钟，验证集与测试集各 125 条，分别为 10.00 分钟与 9.80 分钟，合计 1,252 条共 98.80 分钟。条数与时长加总均与总计一致。文本源约 63,665 字，声学源为 873 个孤立音节，平均每条不足 5 秒。专家抽检 125 条中 117 条判为正确，正确率为 93.6% ，2 人一致率为 90.00% ， Cohen κ 为 0.7887 ，表明标注质量较高但仍有少量误差，过滤的严格性以覆盖损失为代价。

### 帧级音高预测如何绕开对齐并分两阶段优化

框架细节图左右并列训练与推理，左侧含后验编码与切片解码，右侧含时长预测与上采样。中间紫色虚线框为单调对齐矩阵，蓝色音高预测块在两侧均出现。阅读时先看底部文本编码器向上，再看对齐如何扩展隐状态，最后看音高信息在何处汇入解码，这样能抓住分支位置与数据走向。

[![原论文 Figure 3：Overview of the proposed Nüshu-PitchVITS framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-3.png)

*论文图 3：音高感知框架训练与推理对照，音高分支在对齐后汇入隐变量再解码（原论文 Figure 3）。*

图中训练侧底部输入音素序列，经文本编码与映射得到均值方差，再经流变换与后验隐变量做单调对齐搜索，得到对齐矩阵。对齐后的帧级表示送入音高预测器，预测结果与隐变量相加后进入解码器。推理侧无后验编码，改由随机时长预测器决定每音素持续帧数，再经同样音高分支辅助生成。关键是音高分支不参与对齐计算，对齐仅由先验统计与流变换后验决定，梯度在时长预测处截断，从而避免在小数据上扰动对齐估计。

训练采用两阶段策略并从英文预训练 VITS 初始化。第一阶段冻结波形解码器与后验编码器，只更新文本编码器、音高预测器、时长预测器与归一化流，优化目标含散度、时长与音高三项。第二阶段解冻全部模块做端到端联合训练，总生成损失含对抗、特征匹配、梅尔谱重建、时长、散度与音高六项。真值基频由 WORLD 中的 DIO 算法提取并取对数，音高损失为帧平均平方误差。优化器为 AdamW ，第一阶段学习率为 1 × 10−4 ，第二阶段降至 5 × 10−5 ，单卡训练并采用半精度。

推理时只需给定带调音标序列，无需参考音频。时长预测器先给出每音素帧数并向上取整扩展，音高预测器基于扩展表示给出对数基频，经映射后与文本侧隐变量融合，再经流与解码器生成波形。原文未披露分块流式、前瞻窗口、采样步数、实时率与显存占用，因此只能确认其为离线整句生成，无法评估流式延迟与部署代价，实际应用仍需补充延迟测试。

### 音高显式建模在频谱与可懂度上取得的收益与前提

评测在同一划分下做公平对照，所有对照模型与新模型均在相同训练、验证与测试切分上训练与测试，覆盖自回归序列到序列合成、非自回归时长合成、流合成、流匹配合成与端到端变分对抗合成 5 种代表性范式。新模型以英文预训练变分对抗模型为起点，采用两阶段优化，先冻结波形解码器与后验编码器，只训练文本编码器、音高预测器、时长预测器与归一化流，再放开全部模块做端到端联合训练。全部训练在单块 NVIDIA RTX 5090 GPU 上完成，配合混合精度 FP16 与四进程数据加载，使用 AdamW 优化器，第一阶段学习率为 \(1 \times 10^{-4}\) ，第二阶段降至 \(5 \times 10^{-5}\) 。这种安排先稳定文本与语音对齐与音高分支，再恢复波形细节，符合原文在极低资源下先求稳定再求音质的思路。

#### 对照设置与评价维度

对照模型包括 Tacotron 2 个模型、 FastSpeech 2 个模型、 Glow-TTS 模型、 F5-TTS 模型与标准 VITS 模型，分别对应自回归注意力易坍缩、非自回归依赖时长监督、流模型、依赖大规模声学预训练的流匹配模型，以及端到端变分对抗模型。原文指出前三者在极低资源下谱失真严重，标准 VITS 因端到端训练与单调对齐搜索相对稳健而成为最强对照。客观侧用 MCD 衡量谱保真度，越低越好，用 F0 RMSE 与 F0 相关系数衡量韵律重建，分别越低越好与越高越好。主观侧用 5 分制自然度与可懂度表示，越高越好。由于不存在女书语音识别系统，无法用词错率做可懂度代理，只能用人评可懂度。客观计算上谱失真经动态时间规整对齐后比较倒谱系数，音高经 WORLD 中的 DIO 算法提取基频并排除清音帧，只在浊音帧上统计均方根误差与皮尔逊相关。主观指南把自然度定义为是否像人声、是否流畅无伪影，把可懂度定义为音节是否清晰可辨，五分对应优良中差坏 5 个档位。

下表转写原文结果表全部行列，数值为均值加减标准差，箭头标明优化方向，表头与数据格均保留原文写法与精度，不另加单位符号。

| Model | MCD ↓ | F0 RMSE ↓ | F0 Corr. ↑ | Naturalness ↑ | Intelligibility ↑ |
| --- | --- | --- | --- | --- | --- |
| Tacotron 2 | 44.26 ± 4.34 | 47.15 ± 16.01 | 0.32 ± 0.38 | 1.66 ± 0.84 | 1.03 ± 0.18 |
| FastSpeech 2 | 37.53 ± 5.91 | 29.51 ± 13.06 | 0.66 ± 0.27 | 1.90 ± 0.71 | 1.10 ± 0.30 |
| F5-TTS | 9.96 ± 1.92 | 37.03 ± 18.70 | 0.47 ± 0.26 | 3.10 ± 0.92 | 3.27 ± 0.44 |
| Glow-TTS | 39.96 ± 3.91 | 28.44 ± 13.77 | 0.72 ± 0.22 | 2.61 ± 0.82 | 1.03 ± 0.18 |
| VITS | 5.19 ± 1.28 | 23.42 ± 13.13 | 0.73 ± 0.31 | 3.03 ± 0.56 | 3.90 ± 0.55 |
| Nüshu-PitchVITS | 3.11 ± 1.34 | 13.23 ± 9.63 | 0.92 ± 0.12 | 3.31 ± 0.53 | 4.97 ± 0.18 |
| Ground Truth | – | – | – | 3.34 ± 0.60 | N/A† |

表中新模型 MCD 为 3.11 ± 1.34 ， F0 RMSE 为 13.23 ± 9.63 ， F0 相关系数为 0.92 ± 0.12 ，自然度为 3.31 ± 0.53 ，可懂度为 4.97 ± 0.18 ，在 6 个模型中五列均为最优方向。最强对照标准 VITS 对应为 5.19 、 23.42 、 0.73 、 3.03 与 3.90 ，原文摘要给出的 40.1% 谱失真下降、 43.5% 音高误差下降与 27.4% 可懂度提升即相对该对照而言。传统 3 个模型 MCD 均超过 37 ，可懂度在 1.03 至 1.10 之间，接近完全不可懂。自然度上真值为 3.34 ± 0.60 ，略高于新模型的 3.31 ，真值可懂度未报告。跨行看， F5-TTS 自然度尚可但音高误差最大， Glow-TTS 相关系数不低但谱失真严重，说明单一声学先验或单一流结构难以兼顾谱与韵律。所有人工评分为人耳听测，客观栏无神经代理分数，方差普遍较大，听众人数与置信区间原文未披露。

#### 频谱形态与像素对照

频谱对比图左右各为一句，上下四行分别为真值、新模型、标准 VITS 与 Glow-TTS 。横轴为时间，单位为秒，范围为 0 至 6 ，纵轴为梅尔频率，刻度含 0 、 512 、 1024 、 2048 与 4096 ，颜色标尺为功率，单位为分贝，范围为 -80 至 0 。观察时先看谐波横纹是否连续，再看高频能量是否缺失，最后对比音节过渡处的平滑程度。左右两句转写不同，左句时长约为 5 秒，右句约为 4 秒，能够对照同一列内不同行的纹理差异，避免只看单句得出片面印象。

[![原论文 Figure 4：Mel-spectrogram comparison of two Nüshu utterances.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/81989aa76d18/figure-4.png)

*论文图 4：两句女书语句的梅尔频谱对比，真值与新模型结构接近，基线缺失明显（原论文 Figure 4）。*

图中真值与新模型在两列中均呈现清晰的谐波带与共振峰轨迹，音节边界分明，能量连续。新模型的高频谐波对比略弱于真值，但在音节过渡处仍保持较平滑的延续。标准 VITS 也能维持大致结构，但在过渡段出现能量模糊与对比减弱。底部 Glow-TTS 在两句中均出现大面积黑色缺失，高频与部分音节完全丢失，与客观表中高 MCD 低相关一致。该对比仅覆盖两句样本，不能推广为所有语句的普遍排序，原文亦未提供统计显著性检验。

### 拼接语料、封闭评测与复现条件决定的使用边界

#### 拼接设定与数据边界

首要边界来自音频本身。整句波形由孤立音节经音频编辑软件拼接而成，而非自然连续朗读，因此缺少协同发音、停顿、节奏与语篇韵律。模型学到的是档案音节的重排与音高包络，而非真实语流中的连读变化。论文报告的合成自然度为 3.31，真值为 3.34，两者接近，部分原因正在于真值本身也是拼接产物，而非现场录制的自然语句，脱离该设定后分数含义将发生变化。频谱更锐利与谐波对比更清晰，并不等于自然对话韵律已经恢复，音节过渡处的能量起伏仍受拼接方式制约。

其次是规模与复用风险。训练集为 1,002 条共 79.00 分钟，验证集与测试集各 125 条，分别约 10.00 分钟与 9.80 分钟，全集共 1,252 条约 98.80 分钟，说话人与风格多样性必然受限。由于底层音节库存有限，训练与测试切分可能共享相同录音单元，客观分数应在受控档案重建语境下解读，不宜直接视为外部场景的泛化能力。严格的 Unicode 过滤虽提升了字形可靠性，但也排除了无精确数字对应的历史变体，覆盖面有所损失。随机抽检的 125 条中，2 位专家的判断一致率为 90.00%，卡帕系数为 0.7887，最终保留 117 条，正确率为 93.60%，质量结论以该抽检范围为限。

#### 复现条件与负责任使用

复现方面，原文给出匿名链接并描述含数据集与代码，本次未能确认该链接状态，视为来源未确认，代码、权重与系统执行条件均未得到验证。训练侧披露了单张 NVIDIA RTX 5090 GPU (图形处理器)、AdamW 优化器与两阶段学习率，第一阶段为 0.0001，第二阶段降至 0.00005，并采用半精度与 4 个数据加载进程。第一阶段冻结波形解码器与后验编码器，只更新文本编码器、音高预测器、时长预测器与归一化流，第二阶段再放开全部模块联合训练，优化目标涵盖重建、散度、时长、音高预测、对抗与特征匹配损失。音高分支不参与单调对齐估计，对齐路径仅由先验统计与流变换后的隐变量决定，文本输出展开到帧级后再预测对数基频，经投影叠加到声学隐表示后送入解码，目标侧以提取的对数基频为监督。

客观计算采用动态时间规整对齐帧，并剔除清音帧后再统计音高误差，听评区分自然度与可懂度两个维度。自然度关注是否像人声、是否流畅无杂音，不判断内容对错，可懂度关注音节是否清晰可辨，不评价悦耳程度，评测时隐去模型来源。附录补充了 MCD、F0 均方根误差与相关系数的计算定义及 5 级量表听评指南，但未披露批量大小、训练步数与采样率等配置。

工程选型上，若面对有 5 级调值标注但语音不足 2 小时的音节文字，可以考虑在端到端框架中加入显式音高分支以稳定对齐与声调，优先复用已有语言的预训练权重并分阶段解冻。若目标是自然对话或教学朗读，仍需采集连续语料以补足韵律，并明确标注合成语音为机器生成，避免与档案原声混淆。真值仅报告自然度，未报告可懂度，不宜跨维度对比。档案录音来自女书发音电子词典，仅限非商业研究与教育用途，未来工作应与女书学者与地方传承者协作，把可听化作为文献保护的辅助手段。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与声道数，仅说明真值基频由 WORLD 中的 DIO 算法提取并取对数，音高损失在帧级计算，推理为离线整句生成，未披露前瞻延迟、 RTF 与显存占用
- **训练与评测数据**：女书语音数据集共 1,252 条 98.80 分钟，训练 1,002 条 79.00 分钟，验证 125 条 10.00 分钟，测试 125 条 9.80 分钟，文本源自江永女书之谜约 63,665 字，声学源自发音电子字典 873 个孤立音节录音，含 Unicode 文本、音标、汉语翻译与拼接波形，专家抽检 125 条正确率 93.6%
- **算力与训练耗时**：单张 NVIDIA RTX 5090 GPU ，半精度训练，4 个数据加载进程，从英文预训练 VITS 初始化，优化器 AdamW ，未披露批量大小与训练步数耗时
- **核心超参数与配置**：两阶段优化，第一阶段学习率 1 × 10−4 冻结解码器与后验编码器，第二阶段 5 × 10−5 解冻联合训练，音高分支为两层一维卷积加层归一化与非线性，损失含对抗、特征匹配、梅尔谱重建、时长、散度与音高六项，未披露各权重与批量大小
- **推理速度与部署开销**：原文未披露参数量、 RTF 、延迟、吞吐与显存占用，仅能确认推理无需参考音频，依赖时长预测扩展与音高预测辅助的离线整句解码
- **开源产物与协议状态**：原文给出匿名链接并描述含数据集与代码，本次未能确认该链接状态，视为来源未确认，代码、权重与系统执行条件均未得到验证，原文限定为非商业研究与文化保护用途
- **附录与补充材料要点**：附录 A 说明档案恢复、视窗环境与查找工具、 Unicode 过滤标准、拼接步骤与数据组织，附录 B 给出 MCD 、 F0 RMSE 与相关系数定义及自然度与可懂度五分制听评指南，未提供额外消融与失效案例统计

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.123`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.123/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.123.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.123`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：首个句子级女书语音基准NüshuVoice实现Unicode文本、IPA五级调转写、中文与拼接音频一一对齐，共1252条98.80分钟并经双专家抽检正确率93.6%。

- 核心优势：同一划分下对比五种基线，显式基频条件使MCD由5.19降至3.11，F0 RMSE由23.42降至13.23，相关系数由0.73升至0.92，可懂度由3.90升至4.97。

- 主要短板：训练与测试划分可能共享底层孤立音节库存声学单元，客观增益应在受控档案重建设定内解读，缺乏自然连续语音泛化验证。

- 主要短板：主观MOS仅报告均值加减标准差，未说明听众人数、母语背景与盲测控制且无显著性检验，真值可懂度MOS缺失。

- 主要短板：本文方法由英文预训练VITS初始化并两阶段微调，各基线是否同等预训练或从零训练未交代，公平性控制不足。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
