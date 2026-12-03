---
title: "GenViC: Learning to Generate, Verify, and Commit for Agentic Long Audio-Video Generation"
date: 2026-12-02
draft: false
tags: [音视频生成, 可验证奖励强化学习, SFT, 主观评测]
categories: [论文速递]
description: "针对长故事中单镜头错误污染后续记忆的难题，GenViC 在冻结生成器上学习导演的生成验证提交决策与可恢复前缀分组优化，在 10 个 10 镜头故事上取得需求级视觉 85.71 与动作 79.00 的最优并获 42% 人工偏好，代价是每镜头至多 2 轮重生成与 8 张 H200 上约 24 小时的训练开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01798"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "学习生成验证与提交决策的长故事音频视频导演"
paper_digest_original_title: "GenViC: Learning to Generate, Verify, and Commit for Agentic Long Audio-Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01798v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01798v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01798v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长故事中单镜头错误污染后续记忆的难题，GenViC 在冻结生成器上学习导演的生成验证提交决策与可恢复前缀分组优化，在 10 个 10 镜头故事上取得需求级视觉 85.71 与动作 79.00 的最优并获 42% 人工偏好，代价是每镜头至多 2 轮重生成与 8 张 H200 上约 24 小时的训练开销。"
paper_digest_reader_sections: [{"heading":"多镜头长故事为何难以靠拼接短片完成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"生成验证提交闭环如何组织冻结生成器与可学习导演","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"导演状态序列化与六动作词汇如何驱动验证与记忆写入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"可恢复前缀分组优化如何实现同状态多轨迹比较","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一预算下需求符合性与一致性结果如何成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"监督初始化与四类消融如何归因增益来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署条件与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University"],"name":"Yijun Liu"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Zeyue Xue"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Yanwen Ma"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Xiaoxiao Ma"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Junhao Zhuang"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Jiaqi Shi"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Yuming Li"},{"affiliations":["Tsinghua University"],"name":"Zijian Lin"},{"affiliations":["Tsinghua University"],"name":"Shijia Ge"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Xuying Zhang"},{"affiliations":["Joy Future Academy, Jingdong"],"name":"Haoran Li"}]
paper_digest_abstract_sha256: "240af31acc030237b755152d5a23afb70ed896c4e4bc84b1becf2476dce1f5cb"
paper_digest_sidecars: {"citation.bib":{"sha256":"b5851f16ba81829d00b6fa4566bb694c19b9d24c9d63b75a1cdfd508cf2e7352","url":"/audio-research-portal/client/papers/2026-12-02/2612-01798/citation.bib"},"citation.json":{"sha256":"2c72fa77e000b23847c1230e8132152b4d4d2acfd71e85a1e4bf442aa543df95","url":"/audio-research-portal/client/papers/2026-12-02/2612-01798/citation.json"},"citation.ris":{"sha256":"423b2619572f34e4149b2e5cbe8b4eb6142c1adef45258f6ae0d645797fa405c","url":"/audio-research-portal/client/papers/2026-12-02/2612-01798/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"45bc5829706e8c36208613a377d791d0a9fd49bc690cd85da679c64c146af840","url":"/audio-research-portal/client/papers/2026-12-02/2612-01798/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cd9d7d7ffe74c1b59248bde4e80745ee49983b3f2d6e6def8a51b970cf15bbac"
paper_digest_api_reader_plan_sha256: "96527d708fed14018edc47b2d272587419b57f9d2978fd372dbd48f6db27e0eb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7a4b5239ae16f02f103f47a4b523b0611191f96f788787a29c7bbfcb1cf73bfe"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "d142be0888b0997234107193234e92b37e1bce455969edc96537bad07f062ae5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "939537fc01e231914cf23663a062c285b5ab5f9f676955b62a501d1438369d84"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c8a4262caaf96d34acc3762e637be892583f2cedc760c614260f5834bea8f6ab"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 学习生成验证与提交决策的长故事音频视频导演

> 英文题目：*[GenViC: Learning to Generate, Verify, and Commit for Agentic Long Audio-Video Generation](https://arxiv.org/abs/2612.01798v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[SFT](/audio-research-portal/papers/?concept=method.sft)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 6.6/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yijun Liu：Tsinghua University
- Zeyue Xue：Joy Future Academy, Jingdong
- Yanwen Ma：Joy Future Academy, Jingdong
- Xiaoxiao Ma：Joy Future Academy, Jingdong
- Junhao Zhuang：Joy Future Academy, Jingdong
- Jiaqi Shi：Joy Future Academy, Jingdong
- Yuming Li：Joy Future Academy, Jingdong
- Zijian Lin：Tsinghua University
- Shijia Ge：Tsinghua University
- Xuying Zhang：Joy Future Academy, Jingdong
- Haoran Li：Joy Future Academy, Jingdong

## 📌 核心摘要

**问题与瓶颈：** 长多镜头音视频生成要求按 N 个镜头文本需求保持人物、动作、对白与声音跨场景连贯，每个镜头在记忆文本到音视频 (memory-text-to-audio-video, MT2AV) 生成器下由可执行提示、已选记忆与可选首帧条件生成视频与音频。现有强短片模型独立生成再拼接无法保证一致，近期叙事记忆与代理式规划、检索、精修系统多用固定管线或测试时搜索决定后处理。一旦某镜头出现身份、动作或音频错误并进入可复用记忆，就会成为后续镜头条件而持续传播，而何时重选记忆、重写提示、接受修复或提交记忆缺乏从需求级反馈中学习到的控制策略。

**核心思路与方法架构：** 与最接近的固定管线基线相比，本文实质增量是冻结 JoyAI-Echo 生成器并在其上训练一个自适应执导策略 (Adaptive GVC Director Policy)，保留生成与验证执行器不变，只学习记忆选择、提示重写、接受、修复与提交请求。以第 t 个镜头为例，执导器将用户请求、受信记忆库、故事与当前需求、切换模式序列化为状态，并读入候选的采样帧，音频仅经验证器 (AV Critic) 的文本报告间接可达，再从记忆选择、提示重写、生成、接受、修复、提交六动作中采样决策。验证器按镜头剧本的需求条目逐项给出通过或失败与修复诊断，通过者经固定质量门筛选代表帧与人物声音后写入受信记忆，未通过者重选记忆或重写提示再生成，最多两轮修复仍未通过则保留末候选推进但不入记忆，尾帧过渡通道与记忆准入分离。训练先在 500 段人类工具使用演示上监督微调 Qwen3-VL 执导器，再用可恢复前缀分组策略优化从同一缓存前缀并行展开 G = 8 条单镜头轨迹，以需求合规、感知偏好 HPSv3++ 与格式有效性按权重 (0.2, 0.6, 0.2) 组成回报更新执导器动作词元，生成器、验证器与过滤器全程冻结，推理从首镜头起逐镜头离线推进。

**关键实验与核心代价：** 在 10 个 10 镜头故事共 100 个片段的统一比较中，同一冻结生成器、提示、解码预算与记忆容量下需求级视觉合规 RL 为 85.71，高于最强基线 MovieAgent 的 70.65，相差 15.06，动作合规 79.00 高于最强基线 Ovi 的 54.67，相差 24.33，语音准确率从 Base 的 59.54 提高至 RL 的 72.78，跨片段人物身份相似度 Self-CID 从 67.86 变为 69.40。人工偏好由 30 名评分者对完整故事盲评，GenViC 得 42% 高于 MovieAgent 的 24%、Ovi 的 19% 与 Vlogger 的 15%，Seedance 2.0 配执导器以 60% 对 40% 优于原生成器。关键消融显示监督微调将八维均值从 67.21 变为 68.27，分组优化进一步变为 69.50，去验证循环降至 67.42，去剧本奖励降至 67.73，代价是音频剧本分从 Base 的 46.90 回落至 RL 的 41.59，且一次训练约需 8 张 H200 GPU 运行 24 小时，每镜头最多两轮修复增加生成开销。

**适用边界与深读导览：** 结论成立依赖冻结生成器本身具备人物与动作生成能力，执导器无法补足缺失能力，缓存前缀在策略漂移时可能引入分布偏移，剧本、HPSv3++ 与自动媒体检查均为不完美代理并与验证器存在同源偏好，Seedance 2.0 迁移仅有定性示例与偏好占比而无完整自动指标。环内验证为 11 种需求类型逐项判定，事后评判为 9 项准则归入视觉、动作、音频三组，两者均以原始镜头需求为目标但口径不同。深读可查下方方法概述的六动作接口与式 (1) 至式 (7) 的状态、回报与分组更新定义，实验结果中主表与消融表对照需求符合度、一致性与音频退化，局限与问题汇总作者承认的代理缺陷与小规模评测风险。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多镜头长故事为何难以靠拼接短片完成

长篇多镜头音频视频生成要求人物身份、动作、对话与声音在场景切换中保持连贯，单个短片模型再强也无法靠独立生成再拼接解决。原文把每一镜头的实现视为后续记忆的条件，一个镜头的人物错误或音频错误一旦进入记忆库，就会影响之后所有镜头的生成条件。已有工作在叙事规划与持久记忆上做了探索，也有点评与修正机制，但多在测试时用固定流程调用提示式核查器，缺乏从需求级反馈中学习控制策略。

原文把记忆文本到音频视频生成形式化为条件生成任务。故事由 N 个镜头文本需求组成，第 t 个镜头基于可执行文本条件与从记忆库中选出的子集生成音视频，连续转场时还以上一镜头尾帧为首帧条件，切镜头则无首帧。生成器在整个训练中保持冻结，可学习的是导演的决策。记忆库仅保留已接受且通过质量筛查的记录，未被接纳的候选仍可提供尾帧，但不进入可复用记忆。下面公式刻画了两种输入分支的选择逻辑。

\[(v_{t},a_{t})\sim\begin{cases}\mathcal{G}_{\phi}(p_{t},m_{t},i_{t}),&\text{first-frame conditioned},\\ \mathcal{G}_{\phi}(p_{t},m_{t}),&\text{cut without a first frame}.\end{cases}\]

该式用两个分支区分转场类型，连续分支以上一镜头尾帧 \(i_t\) 锚定画面连续性，切断分支完全依靠文本条件 \(p_t\) 与记忆子集 \(m_t\) 重建场景。记忆子集决定了身份与声音条件的来源，其质量直接决定后续采样的起点。若记忆库为空或选择不当，生成退化为纯文本条件，容易出现人物替换与声音漂移。生成输出不回传梯度，而是作为候选进入核查与修复循环，其成败经导演动作的回报间接优化，只有被接纳的记录才会改变记忆库并影响后续镜头。

已有长视频智能体多采用语言模型分工完成规划与制作，或在测试时用核查器改写提示词再重生成。这类做法把反应策略写死为固定流程或测试时搜索，未把记忆选择、提示改写、是否接纳与是否写入记忆统一为可学习的序列决策。原文的矛盾正在于此，已实现的镜头在进入记忆前必须经过可学习的验证与提交判断，否则单镜头错误会长期驻留。导演因此需要在同一状态下读采样帧与条目级反馈，并决定修复路径。

### 生成验证提交闭环如何组织冻结生成器与可学习导演

GenViC 把长故事生成组织为按镜头推进的生成验证提交循环。导演是唯一可训练的 Qwen3-VL 模型，负责记忆选择、提示改写、是否接受与修复，生成与提交是确定性执行步骤且不产生策略损失。冻结的 JoyAI-Echo 音视频生成器、冻结的核查器与语音过滤及记忆实现共同构成环境。导演先在 500 个人工 30 镜头工具使用演示上做有监督微调，再用分组相对策略优化做在线探索。

为看清三阶段的数据走向，可先沿图中从左到右的主路径观察。左侧蓝色框给出已选记忆的关键帧与声音、镜头需求与当前提示，以及连续或切断两种转场首帧来源，中间紫色框是可训练导演读取候选帧与条目反馈并选择修复或接受，右侧绿色框是媒体筛查与可信记忆库的写入。雪花标记表示冻结模块，箭头表示复用方向。

[![原论文 Figure 1：The Generate–Verify–Commit loop for one shot.](https://arxiv.org/html/2612.01798v1/genvic_concept.png)](https://arxiv.org/html/2612.01798v1/genvic_concept.png)

*论文图 1：单镜头生成验证提交闭环展示冻结生成器核查器与可信记忆写入路径（原论文 Figure 1）。*

图中生成阶段冻结的记忆文本到音频视频模块输出候选音视频，时间轴示例标注 1.6 秒、4.8 秒与 8.0 秒的胶片帧与全镜头波形。验证阶段核查器从身份、动作节拍、切镜与运镜、服装道具、对话说话人与场景氛围 6 组条目给出通过或失败诊断，导演据此重选记忆或改写提示。提交阶段仅当接受且通过帧选择与人声过滤的质量门限时，才把代表帧与人物声音写入标号连续的可信记忆，未通过则记忆不变但故事仍推进。

导演的决策被形式化为交互轮次上的序列过程。每镜头第 u 轮的状态包含当前需求、可信记忆、历史工具输出与条目反馈，动作是可执行的记忆选择或改写等操作，环境返回工具输出与下一状态。下面公式给出该序列决策的采样与环境转移关系，其中旧策略与参考策略将在训练目标中约束更新幅度。

\[\begin{aligned} \displaystyle\alpha_{t,u} \displaystyle\sim\pi_{\theta}(\cdot\mid s_{t,u}), \\ \displaystyle\bigl(y_{t,u},s_{t,u+1}\bigr) \displaystyle=\mathcal{E}\bigl(s_{t,u},\alpha_{t,u};\mathcal{G}_{\phi},\mathcal{V},\mathcal{M}\bigr). \end{aligned}\]

该式的统计直觉是把原来一步到位的单镜头生成展开为多轮试错，策略从状态分布中采样动作，环境则确定性地执行生成与核查并返回新状态。若某轮修复失败，状态会累积失败历史，导演下一轮可换记忆或换提示。极端情况下尝试次数耗尽仍未被接受，最后候选保留为镜头输出但不写入记忆，避免污染后续条件。所有动作词元的最终回报来自同一镜头的合成回报，生成器与核查器的参数不接收梯度，只有导演的策略词元参与更新。

### 导演状态序列化与六动作词汇如何驱动验证与记忆写入

导演在每轮把用户请求、记忆库与已选记录、故事文本与当前镜头需求及提示、切断或连续转场模式连同历史工具输出序列化为输入。已生成候选以采样帧形式加入，音频信息仅经核查器的文字报告传入，导演不直接听原始波形。这种序列化让同一模型既能看到任务目标，又能看到已尝试的失败证据，为下一步选择提供完整上下文。

为理解导演的可执行空间，需要先看 6 类动作的分工。其中 4 类由策略采样产生，两类为确定性执行步骤且不计策略损失。表格完整列出每类动作的参数与语义，是后续验证与提交转移的依据。下表即原文附表中的动作词汇，列数与措辞遵循原表，未做增删。

| Action | Arguments | Semantics |
| --- | --- | --- |
| [MEMORY SELECT] | Shot-record identifiers | Selects which records from the trusted memory bank form the MT2AV memory condition mt. The selected records provide task-relevant visual and audio conditions for the current generation. |
| [PROMPT REWRITE] | Current pt and revised pt | Revises the executable prompt for the current shot while retaining the story requirement xt as the verification target. |
| [GENERATE] | pt, selected memory, transition mode, and optional first frame | Calls the frozen MT2AV generator and writes the returned candidate to [AUDIO-VIDEO]. |
| [ACCEPT] | Current candidate and [CRITIC] | Predicts accept or regenerate for the current shot; the output vocabulary is {accept, regenerate}. |
| [REPAIR] | Failed rubric items and repair instruction | Improves the current shot by choosing memory reselection, prompt rewriting, and regeneration actions according to the diagnosed failure. |
| [COMMIT] | Accepted candidate | Selects the representative frame and corresponding character audio of the accepted shot, applies the media-quality thresholds, and writes the new memory record once they pass. |

表格显示，记忆选择决定本镜头使用的可信记录子集，提供视觉与声音条件，提示改写在保留原始需求为核查目标的前提下修订可执行提示。生成调用冻结生成器并写入候选，接受仅输出接受或重生成两种判断，修复根据失败条目选择重选记忆或重写提示并再次生成。提交则挑选代表帧与人物声音并经质量门限写入，修复可路由到改写或重选，接受与提交分离使控制状态与记忆库变更解耦，非法格式动作将作为负样本保留而不被隐式替换。

记忆提交的核心是门控写入，只有同时满足导演接受与媒体质量筛查的镜头才能进入可信库。候选等待与筛查失败期间记忆保持不变，尾帧通道与可复用记忆分离设计允许故事推进而不污染条件。下面公式给出提交决策对记忆库的更新规则，其中提交标志取值为 0 或 1。

\[\mathcal{B}_{t+1}=\begin{cases}\mathcal{B}_{t}\cup\{r_{t}\},&c_{t}=1,\\ \mathcal{B}_{t},&c_{t}=0.\end{cases}\]

该式的物理直觉是可信记忆只增不减且只接纳高质量记录，标志为 1 时并入新记录 \(r_t\)，为 0 时保持原库不变。极端情况下若连续多镜头均未被接受，记忆库长期不变，后续镜头只能依靠文本与尾帧生成，身份一致性会下降。若筛查门限过松，错误记录进入将长期影响检索，过严则有效信息难以沉淀。输出的记忆快照直接作为下一镜头记忆选择的候选池，并参与可恢复前缀的存储与复用。

### 可恢复前缀分组优化如何实现同状态多轨迹比较

训练分两阶段进行。先在 500 个人工演示上以教师强制方式学习下一动作及其附带参数，状态与工具观测词元只做上下文且不计损失，优化器为 AdamW，学习率为 1×10−5，批量为 32，训练 3 个轮次。在线阶段从缓存前缀库随机抽故事与镜头位置恢复共享状态，采样 G = 8 条当前镜头轨迹组成一组，训练 30 个轮次，学习率为 2×10−6，裁剪范围为 0.2，梯度范数裁剪为 1.0，相对熵系数为 1×10−3，奖励权重为 0.2 、 0.6 与 0.2，耗时约 8 张 H200 上 24 小时。

为理解训练与推理的数据闭环，可先看架构图的 3 个分区。左上蓝色区是导演把序列化状态经多层变换映射为动作词元，其中生成与提交为虚线执行步骤，右上紫色区是核查器对候选的条目判断与质量门控。下方绿色区是前缀恢复与多维奖励合成回路，图中示例回报为 86 、 61 与 42，仅策略词元接收梯度。

[![原论文 Figure 2：Technical architecture of GenViC.](https://arxiv.org/html/2612.01798v1/genvic_method.png)](https://arxiv.org/html/2612.01798v1/genvic_method.png)

*论文图 2：导演策略核查巩固与可恢复前缀分组优化整体架构（原论文 Figure 2）。*

图中同一前缀下 3 条示例轨迹共享用户请求、记忆、故事与切断标记，仅在记忆选择与提示改写参数上分化，如宽景与特写等不同改写与不同记忆编号，随后分别经生成、候选、价值评估反馈与接受判断，其中两条进入修复分支。右侧记忆库示例列出第一、第三与第 n 个已接纳镜头，第二个因未通过被虚线标为未准入。底部三项奖励分别标注 0.2 、 0.6 与 0.2 的权重，箭头指向导演的分组更新，强调环境输出不计损失。

#### 前缀恢复与采样范围如何降低重放开销

若每条轨迹都从故事开头重放，早期镜头的生成开销会被反复支付且后期状态采样不足。可恢复前缀把故事需求、恢复索引 k、转场条件与此前已提交的可信快照存为边界状态，组内 G = 8 条轨迹从同一状态出发，仅靠策略采样与生成随机性产生差异。每条轨迹只覆盖恢复的当前镜头，含修复尝试在内，结束后评分即终止，不续写后续故事，也不写回存储的前缀。下面公式给出 3 路奖励的归一与合成方式。

\[\left\{\begin{aligned} \widehat{S}_{j}(\tau)&=\frac{S_{j}(\tau)-\ell_{j}}{h_{j}-\ell_{j}},\\ \widetilde{R}_{j}(\tau)&=\operatorname{clip}_{[0,1]}\!\bigl(\widehat{S}_{j}(\tau)\bigr),\\ R(\tau)&=\lambda_{\mathrm{rub}}\widetilde{R}_{\mathrm{rub}}+\lambda_{\mathrm{hps}}\widetilde{R}_{\mathrm{hps}}+\lambda_{\mathrm{fmt}}\widetilde{R}_{\mathrm{fmt}}.\end{aligned}\right.\]

该式的统计直觉是对 3 路原始分数分别做仿射归一再裁剪到 0 到 1 区间，消除量纲差异，再按固定权重求和得到最终回报。其中需求条目通过率衡量视觉、动作与音频的符合度，人类偏好分数衡量感知质量与提示对齐度，格式分衡量可解析性与动作合法性。极端情况下若某路原始分超出标定上下界，裁剪使其饱和而不主导总分，若权重偏向感知项，策略可能忽视条目级失败。回报赋给轨迹内每个动作词元，驱动导演在同状态下偏好高回报的记忆与改写选择。

#### 分组优势与裁剪目标如何只更新导演词元

组内比较的核心是把同一前缀下 G 条轨迹的回报标准化为优势，消除故事难度差异，只保留同状态下的相对优劣。每个动作词元记录当前策略与旧策略的概率比，并用裁剪区间限制单步更新幅度，同时以冻结参考模型的相对熵惩罚防止偏离过大。下面公式给出概率比、裁剪替代目标与含惩罚的总体目标，其中环境输出词元不计损失。

\[\begin{aligned} \displaystyle\rho_{g,n} \displaystyle=\frac{\pi_{\theta}(z_{g,n}\mid o_{g,n})}{\pi_{\mathrm{old}}(z_{g,n}\mid o_{g,n})}, \\ \displaystyle\mathcal{L}_{g,n} \displaystyle=\min\{\rho_{g,n}A_{g},\operatorname{clip}_{[1-\varepsilon,1+\varepsilon]}(\rho_{g,n})A_{g}\}, \\ \displaystyle\mathcal{J}(\theta) \displaystyle=\frac{1}{G}\sum_{g}\frac{1}{T_{g}}\sum_{n}[\mathcal{L}_{g,n}-\beta K_{g,n}], \\ \displaystyle K_{g,n} \displaystyle=D_{\mathrm{KL}}\!\left(\pi_{\theta}(\cdot\mid o_{g,n})\|\pi_{\mathrm{ref}}(\cdot\mid o_{g,n})\right). \end{aligned}\]

该式的优化直觉是优势为正的轨迹被推高概率，为负的被压低，而裁剪与相对熵共同约束步长，避免单组噪声导致策略突变。当组内回报方差很小时，分母中的稳定常数防止除零放大噪声，当某条轨迹格式非法时，其低回报自然形成负优势而无需隐式替换。梯度仅流向导演的策略词元，生成器、核查器、偏好打分器、语音过滤与记忆实现保持冻结，前缀恢复只改变初始状态而不改变估计器形式。

### 统一预算下需求符合性与一致性结果如何成立

评测在统一预算下进行，所有方法共享冻结的 JoyAI-Echo 生成器、故事提示、镜头需求、解码预算、记忆容量与随机策略，GenViC 每镜头至多 2 轮修复。测试集为 10 个 10 镜头故事，每种方法 100 个片段，故事按身份切分保证训练与评测无重叠。自动指标覆盖单镜头质量、跨片段一致性与任务完成度，需求符合度由 Gemini 3-Pro-Preview 基于 6 个采样帧与音轨对照原始需求判定，数值均乘以 100 显示，片段内平均后再按故事平均。

为核对最强增益与代价，需要先看主表在 10 列上的完整对比。表格包含 3 组对比方法与导演的提示版及强化学习版，指标方向均为越高越好，语音准确率仅在有台词片段上计算，跨片段指标在 10 片段故事的 45 对片段上平均。下表完整呈现原文 Table 1，未做删减。

| Method | T2V Align. | ViCLIP | Img. Qual. | AV Sync. | Voice Cons. | Self-CID | Speech Acc. | Rubric Visual | Rubric Action | Rubric Audio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MovieAgent | 51.98 | 66.78 | 65.40 | 61.05 | 76.33 | 65.33 | 0.00 | 70.65 | 52.33 | 31.86 |
| Ovi | 52.70 | 65.76 | 65.60 | 62.50 | 75.62 | 63.32 | 24.48 | 68.31 | 54.67 | 38.05 |
| Vlogger | 54.02 | 74.04 | 66.32 | 67.25 | 72.95 | 66.37 | 1.33 | 51.43 | 29.67 | 3.54 |
| GenViC (Base) | 58.41 | 75.43 | 65.38 | 63.95 | 77.22 | 67.86 | 59.54 | 84.42 | 78.33 | 46.90 |
| GenViC (RL) | 58.27 | 75.42 | 66.56 | 67.85 | 76.94 | 69.40 | 72.78 | 85.71 | 79.00 | 41.59 |

经逐列核对，10 列的最优值均来自 GenViC 家族，其中强化学习版在 6 列最高，提示版在另外 4 列最高。需求级视觉与动作符合度增益最大，强化学习版分别达到 85.71 与 79.00，超出最强对比方法 15.06 与 24.33 个百分点，语音准确率从提示版 59.54 提升到 72.78，但音频氛围分从 46.90 回落到 41.59，提示版在该列仍保持最优。图像质量列的第 2 名为 Vlogger 的 66.32，而非 GenViC 提示版的 65.38，说明感知质量单项并非全面领先。所有自动分均为神经或信号代理，缺人工听测的 MOS 或 CMOS 对照，跨片段相似度还可能偏好变化不足的片段，需结合后文人工偏好理解。

#### 感知与一致性指标实现与定性对比如何互补

自动指标的实现细节决定了结论的口径，需要先明确每项的计算方式。表格列出 7 项非条目指标的实现，条目级三项另由事后九准则判定。下表完整呈现原文 Table 2，保留了原实现描述与工具名。

| Metric | Implementation |
| --- | --- |
| T2V alignment | CLIP [23] similarity between each clip and its shot text, averaged over clips. |
| ViCLIP | ViCLIP-B/16 [29] clip embeddings; mean similarity over all clip pairs of a story. |
| Image quality | MUSIQ [13] with SPAQ [5] weights on eight uniformly sampled frames per clip; the predicted opinion score is divided by 100 and averaged over frames and clips. |
| AV sync. | Synchformer [11] audio-video synchronization score per clip, averaged over clips. |
| Voice cons. | CAM++ [28] speaker-verification embeddings (speech_campplus_sv_en_voxceleb_16k) on human-voice-filtered speech; mean similarity over the clip pairs of a story. |
| Self-CID | Cross-clip character-identity similarity; it requires detectable faces. |
| Speech acc. | Whisper-small [24] transcription compared with the scripted line; accuracy is 1−WER, computed on clips with scripted dialogue. |

实现显示，文本视频对齐用 CLIP 相似度，跨片段视觉相似用 ViCLIP-B/16，图像质量在每片段 8 帧上用 MUSIQ 加 SPAQ 权重并除以 100，音画同步用 Synchformer，声音一致用 CAM++ 声纹在人声过滤后求相似。人物跨片段相似要求可检测人脸，语音准确率为 1 减词错率且仅在有台词片段上计算。原文特别指出，特征相似可能偏好场景变化不足，声音相似仅在有效语音上评估，转写准确率不衡量氛围与同步，因此条目级分数是对相似性度量的必要补充。

为直观理解条目级差异，可先看科幻故事在相同生成器下 6 个镜头的并排对比。三行分别为 Vlogger 规划、MovieAgent 规划与 GenViC 有监督微调演示，列为第一、第二、第四、第五、第七与第十个镜头，每格下方为全镜头波形且振幅标尺统一，标注说明服装、头盔与台词等差异。

[![原论文 Figure 3：Qualitative comparison on a ten-shot science-fiction story using Vlogger planning, MovieAgent…](https://arxiv.org/html/2612.01798v1/comparison_scifi.png)](https://arxiv.org/html/2612.01798v1/comparison_scifi.png)

*论文图 3：科幻故事六个镜头三方法并排对比与统一标尺波形（原论文 Figure 3）。*

图中 GenViC 行在荒原、巨石碑、舱内与发光墙等镜头中保留灰色宇航服并说出目标台词，仅第四个镜头被标注头盔部分缺失，Vlogger 行多为夹克领带替代宇航服且多格目标台词缺失。MovieAgent 行出现森林与霓虹舞台替代舱体、口部特写与计划外哨声等偏离。波形上 GenViC 行的语音段落更连续，而对比方法多格波形稀疏或为无关旁白。该图使用有监督微调演示而非强化学习版，且仅展示 6 个镜头，不能外推到全部 100 个片段的平均表现。

#### 人工偏好与跨生成器迁移如何验证观感增益

人工偏好从另一角度检验长故事整体观感，需要先看两张饼图的划分。左侧为四方法偏好，右侧为 Seedance 2.0 是否搭载导演的对比，颜色与图例区分方法，百分比直接标在扇区内。下段结合 30 名评分者的盲评任务解读比例含义与适用边界。

[![原论文 Figure 5：Human preference results for multi-method comparison and cross-generator evaluation (SD2.0:…](https://arxiv.org/html/2612.01798v1/userstudy_preference.svg)](https://arxiv.org/html/2612.01798v1/userstudy_preference.svg)

*论文图 5：四方法人工偏好与跨生成器搭载导演前后偏好对比（原论文 Figure 5）。*

图中左侧饼图中 GenViC 得 42%，MovieAgent 得 24%，Ovi 得 19%，Vlogger 得 15%，四项相加为 100%，未出现源图印刷出入，右侧饼图中搭载导演的 Seedance 2.0 得 60%，原版得 40%，相加亦为 100%。评分者对视觉身份、动作与对话完成度、音频质量、跨镜头连续性与整体连贯性做完整故事盲评，结论与自动条目分方向一致。但原文未报告方差或置信区间，30 人的规模与故事数有限，且偏好为相对选择而非绝对质量分，不能直接换算为 MOS 增益。

### 监督初始化与四类消融如何归因增益来源

为分离监督初始化与策略优化的贡献，原文把视觉、动作与音频三项条目分先平均为单一 Rubric 分，再与另 7 项非条目指标平均得到 8 维均值，其中每项条目维度权重为 1/24，非条目每项权重为 1/8。下表完整呈现原文 Table 3，训练组对比提示版、有监督微调版与强化学习版，消融组每次移除一个关键设计。

| Category | Variant | Mean |
| --- | --- | --- |
| Training | GenViC (Base) | 67.21 |
| Training | GenViC (SFT) | 68.27 |
| Training | GenViC (RL) | 69.50 |
| Ablation | w/o verification loop | 67.42 |
| Ablation | w/o memory selection | 68.36 |
| Ablation | w/o same-prefix grouping | 68.71 |
| Ablation | w/o rubric reward | 67.73 |

数值显示，提示版均值从 67.21 经有监督微调升至 68.27，再经在线优化升至 69.50，两阶段分别贡献 1.06 与 1.23。移除验证循环降至 67.42，移除条目奖励降至 67.73，降幅最大，移除记忆选择降至 68.36，降幅为 1.14，移除同前缀分组降至 68.71，降幅为 0.79。原文未报告方差或置信区间，也未给出跨种子稳定性，不能判断 0.79 的差距是否显著。同前缀分组的计算节省来自跳过早期镜头重放，而非奖励本身的提升。

跨生成器迁移进一步检验接口通用性。原文把导演与生成验证提交接口固定，仅把冻结生成器从 JoyAI-Echo 换为 Seedance 2.0，在两个多镜头故事上对比。直接采样易丢失指定主角或把人物动作退化为烟火与空景，而搭载导演的版本在远景中保留更清晰可辨的人物与既定动作构成。该结论仅基于定性示例与 60% 对 40% 的偏好，未报告自动条目分，不能视为跨生成器的定量最优证明。

### 假设边界未验证部署条件与复现核对清单

控制器的能力上限受冻结生成器约束，无法恢复生成器本身缺失的人物、动作或声音能力。前缀库在策略更新后会产生分布偏移，当学习到的策略访问缓存未覆盖的状态时，同前缀比较的代表性下降。条目核查、HPSv3++ 与自动媒体检查均为不完美代理，可能与人工判断背离，奖励操纵与核查器偏置需经独立人工评估校准，原文亦明确要求高影响或公开展示场景保留人工复核。

复现核对需区分三件事。代码、权重与数据方面，本次收到的作者资源清单为空，未发现经确认可用的代码、权重、数据或演示链接，不能视为已公开，附录仅描述采集界面与提示词，不代表可直接运行。训练超参与评估细节在正文与附表 S5 中披露较完整，包括数据规模、优化器与奖励权重，但采样率、帧率与码率等信号规格原文未披露。附录另给出交互采集界面、验证提示词与失效分类，但未提供可下载的演示试听页地址，选型时应以本地复现的条目分与人工偏好为准，而非仅看感知相似度。

工程选型上，若任务以需求符合度为首要目标且能承担每镜头至多 2 轮重生成的开销，可优先采用验证循环与条目奖励，两者消融降幅最大。若记忆检索噪声较大，则保留记忆选择与可信门控以防污染。若仅追求单帧美学或同步分数，感知权重 0.6 的配置可能已足够，但需注意其对台词与动作缺失不敏感。部署涉及长叙事人物与声音时，应加入来源元数据、可机读披露与身份条件访问控制，并建立未授权内容的下架流程。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、步长、码率、前瞻延迟与 RTF，定性图仅标注 1.6 秒、4.8 秒、8.0 秒示例帧与 9.64 秒全镜头波形，未给出信号规格表。
- **训练与评测数据**：训练用 500 个人工 30 镜头工具使用演示，评测用 10 个 10 镜头故事共 100 个片段，故事按身份切分保证训练与评测无重叠，基座导演为 Qwen3-VL，核查与故事构建用 Gemini 3-Pro-Preview，生成器为冻结 JoyAI-Echo，另在 Seedance 2.0 上做接口迁移定性验证。
- **算力与训练耗时**：训练使用 8 张 H200 运行约 24 小时，有监督微调 3 个轮次，在线分组优化 30 个轮次，推理硬件与显存占用原文未披露。
- **核心超参数与配置**：有监督学习率为 1×10−5，批量为 32，优化器为 AdamW，在线学习率为 2×10−6，裁剪范围为 0.2，梯度范数裁剪为 1.0，相对熵系数为 1×10−3，奖励权重为 0.2 、 0.6 与 0.2，同前缀组大小 G = 8，每镜头至多 2 轮修复，质量门限为 0.4 、 0.4 与 0.35。
- **推理速度与部署开销**：推理按镜头推进并执行验证接受修复与准入，每镜头至多 2 轮修复，延迟、吞吐、RTF 与显存原文未披露，计算开销主要来自重复生成与核查。
- **开源产物与协议状态**：本次收到的作者资源清单为空，未发现经确认可用的代码、权重、数据或演示链接，不能视为已公开，附录仅描述采集界面与提示词，不代表可直接运行。
- **附录与补充材料要点**：附录给出记忆文本到音频视频形式化、状态字段、动作词汇、状态转移、记忆记录结构、前缀快照、奖励归一、分组目标、训练与推理流程、采集界面、评测细节、失效分类、附加定性对比与数据治理要求，明确提示奖励代理偏差与误用风险。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01798v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结JoyAI-Echo生成器上训练自适应执导策略，以六动作接口实现记忆选择、提示重写、接受修复与受信提交分离，状态序列化和回报更新定义完整。

- 核心优势：同一冻结生成器与解码预算下需求级视觉85.71超最强基线15.06、动作79.00超24.33，语音准确率从59.54提升至72.78，优势幅度显著可核对。

- 核心优势：具备去验证循环、去记忆选择、去同前缀分组与去剧本奖励的直接消融，且30名评分者完整故事盲评以42%领先，验证链条相对完整。

- 主要短板：验证器与事后剧本评判同为Gemini 3-Pro-Preview存在同源偏好，且评测仅10个内部10镜头故事共100片段，需求分优势可能被高估且泛化依据弱。

- 主要短板：RL音频剧本分从Base的46.90回落至41.59构成明确退化，Seedance 2.0迁移仅有定性示例与60%对40%偏好占比而无完整自动指标与统计检验。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
