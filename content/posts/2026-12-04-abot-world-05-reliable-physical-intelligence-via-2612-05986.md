---
title: "ABot-World-0.5: Reliable Physical Intelligence via Scaling"
date: 2026-12-04
draft: false
tags: [音视频生成, 视频生成, 一致性模型与少步蒸馏, 流匹配, 数据集构建]
categories: [论文速递]
description: "ABot-World-0.5 以 PhysTracer 筛选因果完整片段与 EventAlign 绑定局部提示解决动作后果不可持续问题，Iris-5B 与 Halo-30B 在 150,000 至 1,200,000 样本上整体物理得分翻倍以上但多智能体与长期记忆需 30B 容量解锁，代价是实时吞吐与保真难以兼得且评测依赖自动打分。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05986"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "因果链驱动的交互世界模型如何随数据与容量扩展变得可信"
paper_digest_original_title: "ABot-World-0.5: Reliable Physical Intelligence via Scaling"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05986v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05986v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05986v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "ABot-World-0.5 以 PhysTracer 筛选因果完整片段与 EventAlign 绑定局部提示解决动作后果不可持续问题，Iris-5B 与 Halo-30B 在 150,000 至 1,200,000 样本上整体物理得分翻倍以上但多智能体与长期记忆需 30B 容量解锁，代价是实时吞吐与保真难以兼得且评测依赖自动打分。"
paper_digest_reader_sections: [{"heading":"从好看视频到可信后果：因果链为何成为交互生成的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双模型家族与数据训练部署闭环总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"局部提示与潜变量时间绑定的实现细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"因果学生蒸馏与流式解码的执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数据量与容量扩展的增益分化与公平性核查","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界复现前提与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fan Jiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhaoxu Sun"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mengchao Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ziyu Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chiyu Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunpeng Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xue Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wenlin Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yun Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Junfeng Ni"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mingju Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongyu Pan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yilun Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhongxu Sun"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yandan Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fei Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zengye Ge"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mingchao Sun"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yongchang Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhicheng Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhe Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tingbing Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiacheng Sui"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Junnan Lai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Nianfei Fan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shufeng Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuan Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fei Lu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mu Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ning Guo"}]
paper_digest_abstract_sha256: "cd2a137c4d3db6fe07ab1a027979fd5cc9f70035d08f91110804cdea252122b8"
paper_digest_sidecars: {"citation.bib":{"sha256":"5e989eeddcdac3ad3d21d27edf8c599f152c62a9715801cffed317265c181fb7","url":"/audio-research-portal/client/papers/2026-12-04/2612-05986/citation.bib"},"citation.json":{"sha256":"e4b3cd93b5a511d84eaf05a1cf034fce715dea61d5c9e50cc2a95a93f5b48a82","url":"/audio-research-portal/client/papers/2026-12-04/2612-05986/citation.json"},"citation.ris":{"sha256":"a012b217ce279595a3293cee2aa2844b9c0c4d1e26a0385db99cd5988054d424","url":"/audio-research-portal/client/papers/2026-12-04/2612-05986/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8b99bb98df1c02bcb74b5a12643026b581f73d7cd5ca7b96cb037975049a0360","url":"/audio-research-portal/client/papers/2026-12-04/2612-05986/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ecaef90da3246165fcb0a65b199d87605a437ac750ffa2832a647c2791238f58"
paper_digest_api_reader_plan_sha256: "4472be73bc3a6707bc1ceb0909abcc4bc3d74be1a7ddadd887f91805b22ab8b1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "58818451380a171486b30b0f66173018f80a0285d3e68b2335ce94410e79265a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "ab1a8c1c6091b974c64e2f7a720d788cb94d38e77d93c796de703d49d6ed5608"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e24ff2a823136909397ffafd8643eed1f3e3c38dcc7014e7ea8cd4686bbfb208"
paper_digest_api_reader_author_count: 31
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "df2b767856a0b42f8bf2810702729d36b7e8388887d4d7e3f402d09467d93a1f"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 因果链驱动的交互世界模型如何随数据与容量扩展变得可信

> 英文题目：*[ABot-World-0.5: Reliable Physical Intelligence via Scaling](https://arxiv.org/abs/2612.05986v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 8.2/10 | 技术严谨 6.5/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 7.6/10 | 开源 6.0/10 | 可复现 4.6/10 | 工程/实践 6.4/10


## 👥 作者与机构

- Fan Jiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhaoxu Sun：机构信息未能在本次解析中与作者逐人可靠绑定
- Mengchao Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Ziyu Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Chiyu Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunpeng Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xue Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Wenlin Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yun Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Junfeng Ni：机构信息未能在本次解析中与作者逐人可靠绑定
- Mingju Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongyu Pan：机构信息未能在本次解析中与作者逐人可靠绑定
- Yilun Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhongxu Sun：机构信息未能在本次解析中与作者逐人可靠绑定
- Yandan Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Fei Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Zengye Ge：机构信息未能在本次解析中与作者逐人可靠绑定
- Mingchao Sun：机构信息未能在本次解析中与作者逐人可靠绑定
- Yu Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yongchang Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhicheng Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhe Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Tingbing Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiacheng Sui：机构信息未能在本次解析中与作者逐人可靠绑定
- Junnan Lai：机构信息未能在本次解析中与作者逐人可靠绑定
- Nianfei Fan：机构信息未能在本次解析中与作者逐人可靠绑定
- Shufeng Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuan Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Fei Lu：机构信息未能在本次解析中与作者逐人可靠绑定
- Mu Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Ning Guo：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 交互式世界模型以初始帧或历史视频音频、连续控制与语言事件为输入，输出后续同步视频与音频，要求每个动作的物理后果决定下一时刻可交互状态，形成因果链（Chain of Causation，CoC）。现有路线可精确控制视角与触发事件，但常丢失后果，如角色穿过物体、下落失衡后不明原因复位、涉水而水面静止。根本困难在于训练片段缺少动作前状态、接触响应与持续状态的完整上下文，局部描述与潜变量时间错位，失败样本未回流为数据，而在线生成还需在延迟预算内保持历史一致与音画同步。

**核心思路与方法架构：** 与最接近的动作条件视频基线相比，实质增量在于同步扩大交互数据覆盖与模型容量，并以数据、训练与实时交互的全栈保持因果。PhysTracer 从真实机器人、互联网视频、仿真、合成与游戏录制五类来源筛选保留初态、动作、响应与持续状态的片段，动作编码器把帧级控制转为时序特征并经动作自适应层归一化调制视频 token，事件对齐按重叠最大原则把潜变量区间指派给对应事件并以掩码限定局部提示访问，全局描述与双向媒体上下文仍共享。教师以联合流匹配学习视频与音频速度场，蒸馏为按块自回归的因果学生并经流式音画解码器 FantasyDecoder 先在紧凑网格做时间上采样与精炼再空间上采样为画面与波形，历史以滑动窗口与缓存复用，提示 harness 离线进化后在线冻结单遍执行。

**关键实验与核心代价：** 在 319 例物理基准与 Qwen3.8-27B 评判下，从 150K 增至 1.2M 样本使 Iris-5B 总分从 32.43 变为 68.07，Halo-30B 从 41.50 变为 84.32，原文报告为 2.1 倍与 2.0 倍，数值越高越好；重力从 1.0 变为 64.2 与从 1.7 变为 73.1，表面交互约 5 倍提升至 84.8 与 86.1，碰撞收敛至 92.8 与 92.9，而 NPC 接触中 Iris-5B 从 300K 时的 28.8 变为 1.2M 时的 29.6 基本停滞，Halo-30B 达 78.8，长期记忆为 69.0 对 90.7；750K 样本的 Halo-30B 得 69.37，高于 1.2M 样本 Iris-5B 的 68.07，少用 37.5% 数据。158 例 WBench Navigation 上 Halo-30B 平均 84.8 高于 Jelly-World 的 82.7，物理 74.2 高于 CausalPDD 的 73.5，但质量 81.1 低于 XGEN-Jing 双向版的 82.4。解码器在 480p 22 帧上 PSNR 为 33.47，高于原生因果解码器的 32.68 与 LightVAE 的 28.76，吞吐 68.63 FPS 介于 8.31 与 448.29 之间。代价是长历史与大模型挤占实时预算，低精度内核引入额外近似，且全程无人工 MOS，仅有代理指标。

**适用边界与深读导览：** 结论成立于所选游戏、真实机器人、互联网、仿真与合成混合语料及视频评判协议内，未覆盖罕见接触、延迟后果与真实任务执行，也未实测输入到输出延迟与音画同步的人感一致性。项目页可对照长序列中涉水、足迹与网变形等现象与基线差异。欲深究对齐掩码与递归改进的采样权重与验证规则，可查下方方法概述和架构与实验结果对应公式与表格。

## 🔗 开源与复现资源

- 演示资源：<https://amap-cvlab.github.io/ABot-World> → <https://amap-cvlab.github.io/ABot-World/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/amap-cvlab/ABot-World> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从好看视频到可信后果：因果链为何成为交互生成的核心矛盾

交互式世界模型在视频生成基础上引入动作条件，要求每一帧观测都依赖用户最新操作与历史场景。典型应用包括玩家在生成环境中探索路线，驾驶规划器预演变道时周围交通的响应，以及机械臂在物体滑落时调整抓取。这类任务依赖前一动作的后果能够进入下一步预测。已有系统在视角控制与事件触发上不断精细化，但仍出现穿墙接触与失衡后莫名回正等现象。原文将一次物理结果决定下一次事件条件的链条称为因果链，并以此作为可信度的核心判据。

ABot-World-0.5 的输入包括初始帧或视频与音频历史，逐帧控制信号，全局场景描述，按时间定位的局部事件提示，以及人物参考图像。输出是人物运动，环境变化与交互过程的连续视频，在 Halo-30B 中还包括同步音频。评测沿 5 个互斥维度展开，分别为碰撞，重力，非玩家角色接触，表面交互与长期记忆，覆盖阻挡与位移，下落轨迹，多智能体反应，材料相关响应，以及遮挡或视角离开后的状态保持。

此前路线各有具体局限。基于相机位姿检索历史视图与基于图像重建再渲染的方法强化了几何一致性，但未显式保持接触后的状态变化。单模型触发事件的方式能启动动作，却缺少对接触时刻与后果的细粒度标注。音视频分离建模难以保证落地碰撞声与画面接触同拍。均匀扩大视频量容易补足常见漫游，却难以覆盖脚入水面激起涟漪或雪地足迹残留这类稀有因果证据。

ABot-World-0.5 以 Iris-5B 动作条件视频与 Halo-30B 原生音视频联合建模为载体，把交互数据量从 150,000 扩展至 1,200,000，并同步扩大材质与接触覆盖。评测显示 2 模型整体物理得分均翻倍以上，重力等曾接近失效的维度被拉回至可用区间。在 1,200,000 下局部接触趋于接近，而多智能体反应与长期记忆在 5B 量级停滞，需 30B 容量解锁。代价是更大容量与更长历史同实时反馈预算直接竞争，吞吐提升并不等同于输入到输出延迟下降。

### 双模型家族与数据训练部署闭环总览

#### 双分支容量与闭环构成

Iris 以 Wan2.2-5B 图生视频为起点，保留动作条件视频生成能力。Halo 沿同一总体设计放大扩散变换器规模，并在单一扩散变换器内联合建模视频与音频潜变量，以单次前向输出同步画面与声音。两者的实质增量在于把全局人物与场景上下文同分段局部事件提示分开编码，并让提示只在对应时间区间生效。数据，训练与实时交互构成闭环，PhysTracer 负责筛选与标注，EventAlign 负责绑定，物理引导的递归自我改进负责把失败转化为定向数据，解码与提示组织分别负责流式输出与结构化条件。

下图为数据构建全流程，左侧为采集与事件覆盖，中间为时间轴对齐，右侧为质检，下方为双循环。请沿从左到右再向下的箭头阅读，先看事件类别如何汇入统一时间轴，再看质检后语料如何进入训练与策略更新。

[![原论文 Figure 2：PhysTracer data construction with physics-guided RSI.](https://arxiv.org/html/2612.05986v1/physical-data-pipeline.svg)](https://arxiv.org/html/2612.05986v1/physical-data-pipeline.svg)

*论文图 2：三段式数据采集标注质检流程与双循环自适应优化回路示意（原论文 Figure 2）。*

图中左侧 Phys AI Data 下设 10 类物理事件，从机器人操作到变形破坏，底部标注动作到响应再到下一状态。中间把视频，控制，音频，事件与提示放在同一时间轴上，以起跳与落地为例展示之前，动作与之后 3 段，前后帧保留接触与后果。右侧为四项质检，分别检查完整性，动作可见性，时间与语义一致性，以及因果证据。下方两个相邻循环分别推动模型改进与智能体策略改进，智能体语言模型保持固定，评测结果进入历史，更新后的数据策略再指导筛选与混合。

#### 音视频联合优化目标

联合建模的计算目标是让同一交互在视觉变化与伴随声音上同时受到监督。记 \(v\) 为视频，\(a\) 为音频，\(\mathbf{z}_0^m\) 为干净潜变量，\(\boldsymbol{\epsilon}_m\) 为对应噪声，\(\hat{\mathbf{u}}_m\) 为模型预测的条件流速度，\(w_m(t_m)\) 为时间步权重，\(\lambda_a\) 为音频监督权重。视频与音频分别加噪后进入联合扩散变换器，共享注意力交换信息，再由各自流头预测更新方向。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{AV}} \displaystyle=\mathcal{L}_{v}+\lambda_{a}\mathcal{L}_{a}, \\ \displaystyle\mathcal{L}_{m} \displaystyle=\mathbb{E}\!\left[w_{m}(t_{m})\left\|\hat{\mathbf{u}}_{m}-(\boldsymbol{\epsilon}_{m}-\mathbf{z}_{0}^{m})\right\|_{2}^{2}\right],\qquad m\in\{v,a\}. \end{aligned}\]

该式的物理直觉是落地，碰撞与击打等事件的画面位移必须与声音瞬态同拍，联合损失迫使共享层同时解释两种模态。若 \(\lambda_a\) 取 0，目标退化为纯视频建模，声音分支失去梯度。若权重过大，音频误差会压制视频细节。时间步权重调节不同噪声水平的重要性，极端噪声下模型偏向全局结构，低噪声下偏向细节修正。梯度经共享注意力同时更新跨模态表示，再经各自流头回传，驱动下一步生成块在画面与波形上保持对应。

### 局部提示与潜变量时间绑定的实现细节

#### 一秒样本的张量路径

作为教学例子，此段仅用原文已披露的 24 FPS 与每块 3 个潜帧组织 1 秒样本的追踪，不补设未披露数值。在 24 FPS 目标回放下 1 秒对应约 24 帧画面与同一时段波形。视频与音频各自经变分自编码器编码为潜变量，视频每组源帧对应一个潜帧并保留空间标记，音频按自身时间步长映射。原文以 \(C=3\) 记每生成块所含视频潜帧数，每块将 3 个视频潜帧与同一时间区间音频潜变量配对为联合块。双模态在联合注意力中交换信息，输出时再经各自流头与解码器分离。编码器时间分组与通道维度等细节原文未披露，此处不补设压缩比数值。

下图展示 Halo 双向音视频教师的输入，变换器块与掩码规则。上方为跳跃，施法与骑马 3 段示例，下方为掩码允许与阻断矩阵。请先看提示与潜变量分组的一一对应，再看注意力如何隔离局部提示又保留全局与媒体上下文。

[![原论文 Figure 4：Halo’s bidirectional audiovisual teacher.](https://arxiv.org/html/2612.05986v1/methods.png)](https://arxiv.org/html/2612.05986v1/methods.png)

*论文图 4：双向音视频教师输入条件变换器块与事件掩码规则示意（原论文 Figure 4）。*

图中顶部 3 组画面分别对应 P1 跳跃，P2 施法与 P3 骑马，每组 3 帧呈现动作展开。左侧视觉条件给出人物前，后，左，右，面部与首帧，经视频变分自编码器转为视觉词元 C。右侧扩散变换器块显示原始动作经动作嵌入进入仅调制视频词元的自适应层归一化，再进入联合自注意力与前馈。底部左侧为事件提示到潜变量组的箭头，右侧矩阵显示 V1 与 A1 仅能直达 G，P1，C 与全部媒体，V2 与 A2 仅能直达 G，P2，依此类推，交叉位置均为阻断，全局描述与视觉条件始终开放，双向媒体注意力保持跨时间可见。

#### 事件隔离与共享上下文

事件到潜变量的分配需要把不同分辨率的两种潜变量映射到同一源视频时间轴。记 \(I_i\) 为潜变量区间，\(E_k\) 为事件区间，\(|\cdot|\) 为时长，\(k(i)\) 为分配到的事件编号，空集表示无局部提示。规则分别作用于视频与音频潜变量，以最大重叠决定归属。

\[k(i)=\begin{cases}\arg\max_{k}\left|I_{i}\cap E_{k}\right|,&\max_{k}\left|I_{i}\cap E_{k}\right|>0,\\ \varnothing,&\text{otherwise},\end{cases}\]

该规则的统计直觉是以可观测重叠代替宽泛场景标签，确保碰撞包含接触与随后运动，水面包含入水与涟漪。若潜变量恰跨越边界，取重叠更大者，避免抖动。若与所有事件无交叠则判空，此时该位置只能依赖全局描述与周围媒体上下文。分配结果直接决定下一掩码允许哪个局部提示可见，从而把监督压力集中到因果证据最完整的区间，并经后续重训练检验该干预是否真正改善目标能力。

掩码的计算目标是在保持共享上下文的同时隔离局部提示串扰。记 \(P_k\) 为事件 \(k\) 的局部提示词元位置集合，空事件对应空集，\(M^{\mathrm{event}}_{ij}\) 为视频或音频查询 \(i\) 对文本键 \(j\) 的加性掩码。取 0 表示允许直达，取负无穷表示阻断。

\[M^{\mathrm{event}}_{ij}=\begin{cases}0,&j\in P_{k(i)},\\ -\infty,&j\notin P_{k(i)}.\end{cases}\]

其机制直觉是让进入车辆，驾驶与下车 3 段各自只读自己的提示，却共享同一人物，场景与前后画面。若不加掩码，相邻事件描述会相互污染，导致门开动作的文字影响驾驶段。若查询落在无事件区间，所有局部提示均被阻断，模型只能依靠全局与媒体连续性维持状态。掩码以加到注意力对数几率上的方式实现，阻断位置的权重在归一化后趋于 0，梯度不再经由被阻断的文本路径回传，事件内对应关系因此得到强化，而跨事件的状态转移仍可经双向媒体注意力学习。

### 因果学生蒸馏与流式解码的执行路径

#### 三阶段蒸馏与自生成适配

第一阶段为教师强制。学生由双向音视频教师初始化并施加块间因果注意，训练时历史取干净真值潜变量，目标块的视频与音频分别加噪。块内视频与音频联合注意，跨块仅能注意之前块，事件掩码同步限制局部提示可见范围。两种掩码共同决定每个生成位置可用的音视频上下文与事件条件，优化仍采用联合流匹配目标。

第二阶段为常微分方程蒸馏。以上阶段因果模型为参考，在相同音视频历史，控制与文本条件下生成联合去噪轨迹，把中间加噪状态与干净终点配对，训练学生在更少去噪步数内直接预测终点。两端目标来自同一次条件展开，使视频，声音与事件对应关系在少步路径上保持一致，参考模型与学生使用相同因果上下文，保证在线生成时信息可得。

第三阶段为长序列强制。学生反复以自身输出的音视频块为历史进行连续生成，扩展视野的教师对长自生成轨迹做分布匹配监督，覆盖短片段训练少见的历史状态，缓解状态漂移与声画错位。数据侧的递归自我改进并行运行，以 5 维能力评分为依据诊断碰撞，重力等短板，检索具接触与后果证据的片段并以温度系数调节弱项权重，策略修订需经同起点短程延续实验验证，否则保留原策略。

因果生成的计算目标是预测当前块的联合潜变量。记 \(\mathbf{Z}_k^v\) 与 \(\mathbf{Z}_k^a\) 为当前视频与音频块，\(\mathcal{H}_{\lt k}\) 为已生成音视频历史，\(\mathbf{a}_k\) 为当前控制信号，\(\mathbf{c}_k\) 为场景描述，时间定位事件提示与参考图像。每次生成后双模态同时追加至历史，供下一交互使用。

\[p_{\theta}\!\left(\mathbf{Z}_{k}^{v},\mathbf{Z}_{k}^{a}\,\middle|\,\mathcal{H}_{\lt k},\mathbf{a}_{k},\mathbf{c}_{k}\right),\]

该分布的直觉是把控制，场景与事件都视为条件，把历史视为状态，模型只需补全下一小段音视频。若历史为空则为首块生成，仅依赖初始帧与条件。若控制缺失或事件区间为空，模型退化为无约束延续，容易漂移。极端长历史下滑动窗口与有界缓存截断旧状态，迫使模型依赖近期块维持一致性。采样得到的当前块经流式解码转为帧与波形，并以干净键值形式写回历史，直接驱动下一步的控制响应。

#### 解码器与运行时实测

解码器对比在 480p 与 22 帧条件下统一评测，下表为原文 Table 1 的完整摘录，覆盖重建质量与效率五列，可对照保真增益与吞吐代价。

| Decoder | PSNR↑ | LPIPS↓ | Flicker↓ | Throughput (FPS)↑ | Memory (GiB)↓ |
| --- | --- | --- | --- | --- | --- |
| Wan2.2 causal decoder | 32.68 | 0.0582 | 0.02252 | 8.31 | 8.46 |
| LightVAE | 28.76 | 0.1243 | 0.03384 | 448.29 | 0.255 |
| FantasyDecoder | 33.47 | 0.0516 | 0.01939 | 68.63 | 1.673 |

FantasyDecoder 以 33.47 在峰值信噪比上居首，较原生因果解码器提升 0.79 dB，较轻量变分自编码器提升 4.71 dB，并在感知距离与时间闪烁上最低，降幅分别为 11.3% 与 13.9%，以及 58.5% 与 42.7%。方向上峰值信噪比与吞吐越高越好，其余越低越好。代价是吞吐 68.63 FPS 远低于轻量方案的 448.29 FPS，显存 1.673 GiB 高于 0.255 GiB，说明高保真时间加密以速度与显存为代价，低精度解码核还引入额外近似。

端到端流式性能在单张 RTX 5090 上以 1280×704，批量为 1，每块 3 个潜帧，4 步去噪加一次干净键值通过为基准，下表为原文 Table 2 的完整摘录。

| Ver. | Decoder | Runtime configuration | FPS |
| --- | --- | --- | --- |
| 0 | LightVAE | Native runtime, best measured run | 15.60 |
| 0.5 | LightVAE | Complete runtime | 21.05 |
| 0.5 | FantasyDecoder | Complete runtime; SageAttention2, FP8 linear layers, shared input quantization | 16.97 |

完整运行时配轻量解码器达 21.05 FPS，较原生运行时的 15.60 FPS 提升 34.9%，改进来自 CPU 侧键值元数据管理，连续缓存视图，共享输入量化，动作适配器复用与旋转位置编码融合，未引入额外模型近似。换用 FantasyDecoder 后为 16.97 FPS，仍保持可用帧率，但因 SageAttention2 与 8 位浮点线性层及共享输入量化引入额外数值近似。稳态吞吐含扩散变换器推理，解码与帧输出，不含视频编码，网络传输与显示，输入到输出延迟原文未披露。

下图为流式推理与解码器的 4 段执行路径，上方为状态管理到媒体输出，下方为解码器内部的时间加密与精修。请先看有界历史如何送入少步因果扩散变换器，再看解码器如何在紧凑网格上先加密时间再扩展空间。

[![原论文 Figure 6：Streaming inference and FantasyDecoder.](https://arxiv.org/html/2612.05986v1/abotworld_streaming_runtime.svg)](https://arxiv.org/html/2612.05986v1/abotworld_streaming_runtime.svg)

*论文图 6：有界历史分块推理与紧凑网格流式解码执行路径示意（原论文 Figure 6）。*

图中上部显示容量为 21 个潜帧的有界历史键值缓存，旧块淘汰，新块以干净键值追加并前移窗口。动作适配器缓存块不变特征，去噪循环复用不变特征经 4 步得到组块 k，含 3 个视频潜帧。FantasyDecoder 每阶段仅保留 1 块键值，块内双向，跨块因果，未来与淘汰块分别掩蔽。下方先经组块变换器与投影重排在紧凑空间网格上形成帧级特征，再经时空注意精修，最后由空间头输出像素帧，波形头输出波形样本，视频与音频两路无跨模态特征交互。该设计先加密时间再扩展空间，避免在稠密空间网格上精修的高额开销。

### 数据量与容量扩展的增益分化与公平性核查

#### 基准构成与评分口径

物理基准含 319 个案例，按任务组分为碰撞 87 个，重力 71 个，非玩家角色接触 68 个，表面交互 53 个与长期记忆 40 个，覆盖 8 种视觉风格与人类，动物，机器人等 5 类主体，表面材料子集为 53 个。每个案例指定初始帧，控制与待检现象，全片以 3 FPS 抽帧交由 Qwen3.8-27B 按因果保真度打分，总体 T1 与目标维度 T2 均用 0 到 3 分，案例得分为两者均值换算至 0 到 100 分，总体为 5 维非加权均值。WBench 导航子集用 158 个案例比较视频质量，场景服从，交互服从，一致性与物理合理性，截至 2026 年 12 月 1 日共 15 个公开条目，同为该评审模型打分。

下图展示 Iris-5B 与 Halo-30B 在 150,000 至 1,200,000 样本上的整体与分维度得分，折线为总体，堆叠段高度为五分之一以使总高等于总体，段内数字为各维度 0 到 100 分。请先看两条总体折线的相对位置，再逐段核对重力与表面交互的爬升与非玩家角色接触的停滞。

[![原论文 Figure 10：Overall and per-dimension physics scores across training-set sizes.](https://arxiv.org/html/2612.05986v1/physics_scaling_two_models.svg)](https://arxiv.org/html/2612.05986v1/physics_scaling_two_models.svg)

*论文图 10：两模型整体与分维度物理得分随训练数据量的变化趋势（原论文 Figure 10）。*

图中 Halo-30B 总体折线在全部 8 个数据量上均位于 Iris-5B 虚线上方，从 150,000 的 41.50 对 32.43 到 1,200,000 的 84.32 对 68.07，增幅分别为约 2.0 倍与 2.1 倍。重力从 1.0 与 1.7 分别升至 64.2 与 73.1，表面交互约 5 倍升至 84.8 与 86.1，碰撞在 1,200,000 收敛至 92.8 对 92.9。反例是 Iris-5B 在非玩家角色接触上从 300,000 的 28.8 仅到 1,200,000 的 29.6，长期记忆从 68.9 到 69.0 基本停滞，而 Halo-30B 同期分别达 78.8 与 90.7。Halo-30B 以 750,000 的 69.37 超过 Iris-5B 在 1,200,000 的 68.07，少用 37.5% 数据达到相近总体，但分维度能力剖面并不相同。

#### 外部对比与未胜出项

WBench 导航对比在同一评审模型下进行，下表为原文 Table 3 的完整摘录，含平均分与五项细分，可核对 Halo 在平均与物理上的位置及其余列的让位。

| Model | Average ↑ | Quality ↑ | Setting ↑ | Interaction ↑ | Consistency ↑ | Physical ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| ABot-World-0.5 Halo | 84.8 | 81.1 | 88.8 | 88.6 | 91.4 | 74.2 |
| Jelly-World | 82.7 | 81.2 | 79.2 | 89.8 | 91.8 | 71.3 |
| VWA-World | 82.4 | 82.1 | 86.6 | 82.5 | 89.2 | 71.6 |
| CausalPDD | 81.8 | 81.2 | 76.0 | 89.2 | 88.9 | 73.5 |
| XGEN-Jing (bidirectional) | 81.7 | 82.4 | 91.0 | 75.6 | 88.1 | 71.5 |
| Alaya-EVOKE-Turbo | 80.9 | 81.9 | 82.1 | 83.9 | 88.1 | 68.7 |
| XGEN-Jing (4-step AR) | 79.7 | 81.3 | 90.2 | 78.7 | 83.7 | 64.6 |

Halo 以 84.8 在平均分居首，领先次位的 82.7，以 74.2 在物理合理性居首，领先次位的 73.5。对共享参照 Alaya-EVOKE-Turbo 的 80.9 与 68.7，分别高出 3.9 分与 5.5 分。但逐列核对可见 Halo 并非全列最高，视频质量 81.1 低于同组最高的 82.4，交互服从 88.6 低于 89.8，一致性 91.4 低于 91.8，场景服从 88.8 低于 91.0。全部评测依赖 Qwen3.8-27B 自动打分，未报告方差或置信区间与人工听众规模，神经代理与人工听测的背离风险未被检验，诊断与策略验证集与最终物理基准分离，基准未参与数据选择。

### 适用边界复现前提与选型建议

结论成立依赖特定前提。物理得分基于 0 到 100 分的自动评审均值，未含人工听测与物理量测，3 FPS 抽帧会漏掉更细时间尺度的接触与声音错位。吞吐在固定分辨率，批量与步数下测得，输入到输出延迟，更长历史压缩与更低精度的物理误差累积未被量化。更大容量与更长历史的增益需在延迟与硬件预算内权衡，分配更多计算给接触与不确定转移的设想尚未验证。

持久状态与混合动力仍属开放方向。遮挡与视角离开后的几何，材质与不可逆变化需要循环潜变量，对象中心记忆或显式空间状态来承载，学习生成与物理求解器结合的路径取决于推断状态的准确性。成对干预，多视角，深度，受力与触觉等观测，以及由不确定性驱动的主动实验，均未纳入本次训练与评测，跨陌生动作材质组合与更长视野的保持能力仍需检验。

复现核对需区分三件事。代码仓库与演示页面当前可访问，演示页可对照水花，足迹与网面形变等现象观察基线差异，不虚构听感。文档完整性为部分，训练数据混合权重，优化器与学习率等关键超参，以及音频采样率与变分自编码器压缩比等信号规格原文未披露。权重是否提供下载与系统能否直接运行需以仓库实际文件为准，不以第三方提及推定已开源。

选型上若目标为局部接触与表面响应的稳定再现，扩大具因果证据的交互覆盖更直接。若目标涉及多智能体反应与长期状态保持，需同步提升模型容量并保留双循环的数据策略。若部署预算仅支持单卡，Iris 在 1280×704 下的 21.05 FPS 更易落地，若需同步音频与更高分辨率，Halo 需单张 B200 在 480p 或 4 张 B200 在 720p 下达到 24 FPS，应按延迟与显存上限做取舍。附录方面原文未设独立附录，补充消融与证明缺失，失效分析散见于讨论，未形成系统清单。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频以 720p 与 24 FPS 为目标回放，480p 下评测用 22 帧，每生成块含 3 个视频潜帧，去噪 4 步加一次干净键值通过，有界历史容量为 21 个潜帧，音频采样率与编码压缩比原文未披露。
- **训练与评测数据**：交互语料从 150,000 扩展至 1,200,000 个样本，来源含真实机器人记录、互联网视频、仿真、合成与游戏录制，物理基准含 319 个案例，导航对比用 158 个案例，诊断集与最终基准分离。
- **算力与训练耗时**：训练所用硬件规模与步数耗时原文未披露，推理实测含 RTX A6000、单张 RTX 5090 与单张及 4 张 B200，分别对应解码器、Iris 高分辨率与 Halo 不同分辨率 streaming。
- **核心超参数与配置**：联合损失中音频权重与时间步权重形式已给但具体数值未披露，优化器与学习率及批量大小原文未披露，已披露块结构为每块 3 个视频潜帧与 4 步去噪等执行配置。
- **推理速度与部署开销**：Iris 在 1280×704 单批量下达 21.05 FPS，Halo 在 480p 单卡与 720p 四卡下达 24 FPS，解码器在 RTX A6000 上达 68.63 FPS 与 1.673 GiB，输入到输出延迟与 RTF 原文未披露。
- **开源产物与协议状态**：演示页面与代码仓库当前可访问，仓库说明文档覆盖为部分，权重下载与完整数据获取及系统直接运行条件需以仓库实际文件为准，原文未给出完整可运行承诺。
- **附录与补充材料要点**：原文未设独立附录，补充消融与形式化证明缺失，失效分析与未来方向散见于讨论部分，许可限制与数据排除规则仅在质检与场景排除处简要说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.05986v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：Halo-30B在158例WBench导航平均84.8物理74.2居15个同评判公开条目双首位并超共享基线3.9与5.5分。

- 核心优势：FantasyDecoder在480p22帧上PSNR33.47三项最优，吞吐达原生解码器8.26倍且显存降低80.2%。

- 核心优势：PhysTracer五类来源保留初态动作响应持续状态并以重叠最大掩码公式实现事件对齐与三阶段因果蒸馏。

- 主要短板：物理结论完全依赖Qwen3.8-27B视频打分，全程无人工MOS且无代理指标一致性与统计检验支撑。

- 主要短板：未给出DiT层数隐藏维头数VAE结构及λa取值wm形式，训练优化与硬件时长等关键配置缺失较多。

- 主要短板：端到端吞吐未计入视频编码网络显示开销且未实测输入到输出延迟与音画同步误差数值。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
