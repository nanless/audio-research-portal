---
title: "A MULTI-PROTOCOL ADAPTIVE MICROTUNING ARCHITECTURE: BRIDGING MTS, MPE, AND MIDI 2.0 FOR STRUCK-STRING JUST INTONATION"
date: 2026-11-28
draft: false
description: "论文针对浏览器中纯律精细重调与 MIDI 兼容及安全拦截之间的矛盾，提出按 SysEx 授权自动降级的 MTS 、 MPE 与 MIDI 2.0 三层架构，以约 0.0122 音分约 246 倍与约 0.0244 音分约 123 倍的分辨率余量越过 3 音分阈值，代价是 33 字节常数与每音符 6 字节的传输权衡、 15 声部复音上限与 Chromium 为主的部署限制。"
tags: ["软件工具", "规则与词典方法", "音乐", "数字乐器接口设计"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多协议回退如何让浏览器实现纯律调音"
paper_digest_original_title: "A MULTI-PROTOCOL ADAPTIVE MICROTUNING ARCHITECTURE: BRIDGING MTS, MPE, AND MIDI 2.0 FOR STRUCK-STRING JUST INTONATION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24022642"
paper_digest_workbench_source_sha256: "ee06fe8560b6568833d579ee0bf143300a35634b41cfaa91631d5684a833706f"
paper_digest_workbench_record_url: "https://zenodo.org/records/24022642"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24022642/files/Paper_96.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "数字乐器接口设计"
paper_digest_score: 5.5
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文针对浏览器中纯律精细重调与 MIDI 兼容及安全拦截之间的矛盾，提出按 SysEx 授权自动降级的 MTS 、 MPE 与 MIDI 2.0 三层架构，以约 0.0122 音分约 246 倍与约 0.0244 音分约 123 倍的分辨率余量越过 3 音分阈值，代价是 33 字节常数与每音符 6 字节的传输权衡、 15 声部复音上限与 Chromium 为主的部署限制。"
paper_digest_reader_sections: [{"heading":"纯律自适应调音为何在浏览器里同时卡住精度与兼容性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Instant Harmonies 如何用三层回退打通浏览器到硬件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"主路径 MTS 音阶调音一次重调十二个音级","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"备用路径 MPE 与 MIDI 2.0 窄弯音范围换精度与未来兼容","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"分辨率与传输时间实测多细才够听多密才超时","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界与代价自动发现缺失浏览器支持与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Maynooth University, Maynooth, Ireland"],"name":"SU, Rui"},{"affiliations":["Maynooth University, Maynooth, Ireland"],"name":"TIMONEY, Joseph"},{"affiliations":["Federal University of Acre, Brazil","Ubiquitous Music Group"],"name":"KELLER, Damián"}]
paper_digest_abstract_sha256: "d77e664f6950a3385c9fdf4b005dee6bf8ef8df6627b8443f0c6201ec248f62e"
paper_digest_sidecars: {"citation.bib":{"sha256":"0d0a1677add9da398164666e838b5b31961cdd076439e41ff3be099e76fe26a3","url":"/audio-research-portal/client/papers/2026-11-28/conference-850b0d7027a183f9700a0745/citation.bib"},"citation.json":{"sha256":"b1e9b0aec304242deba84d1b455aa3184b3b6f29450088134c6e58278c7321b7","url":"/audio-research-portal/client/papers/2026-11-28/conference-850b0d7027a183f9700a0745/citation.json"},"citation.ris":{"sha256":"37d7b7f01e3284020c9c6f84ebc4b3fd0829116fa4c6ecebdb293fef3311c29c","url":"/audio-research-portal/client/papers/2026-11-28/conference-850b0d7027a183f9700a0745/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"08e5d705d958723ba0ba257bac163d9b27b9162a9104f5f08a7c3e8c81726485","url":"/audio-research-portal/client/papers/2026-11-28/conference-850b0d7027a183f9700a0745/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24022642"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24022642"
paper_digest_conference_doi: "10.5281/zenodo.24022642"
paper_digest_conference_record_url: "https://zenodo.org/records/24022642"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24022642/files/Paper_96.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "edc8def6b7219c96e1682f4421de213901e179d55eb4b3f36669d56f9844de19"
paper_digest_api_reader_plan_sha256: "f06f696c91cbd09c5338ac80833e4650ceff3a7e729e0d537acdad05ce0fc4e0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b0c2a9fcda4558d17c66cfe3282896ff7e4d23e2511a7f0aa7b387e6d1911972"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "32ed997d79c09fbea8ce8ccf6e2da75d52b51abdec4d7a25f64d28b0b12320a9"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a84cdf4ea8dc1c8c1a2986fb97725e1af73350a0325ce10e01072558eca8b1b3"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.software","label":"软件工具"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.musical-interface-design","label":"数字乐器接口设计"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 多协议回退如何让浏览器实现纯律调音

> 英文题目：*A MULTI-PROTOCOL ADAPTIVE MICROTUNING ARCHITECTURE: BRIDGING MTS, MPE, AND MIDI 2.0 FOR STRUCK-STRING JUST INTONATION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24022642`
> DOI：`10.5281/zenodo.24022642`
> Track：SMC 2026



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://zenodo.org/records/24022642) · [官方 PDF](https://zenodo.org/api/records/24022642/files/Paper_96.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.2/10 | 技术严谨 6.4/10 | 实验充分 4.6/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

## 👥 作者与机构

- SU, Rui：Maynooth University, Maynooth, Ireland
- TIMONEY, Joseph：Maynooth University, Maynooth, Ireland
- KELLER, Damián：Federal University of Acre, Brazil；Ubiquitous Music Group

## 📌 核心摘要

**问题与瓶颈：** 本文处理从浏览器发出的乐器数字接口消息到外部合成器可发声频率的映射，目标是在击弦类音色下随调性中心变化实现纯律自适应重调，系统名为 Instant Harmonies。现有两条主流路线各有根本障碍，MIDI 调音标准 (MIDI Tuning Standard, MTS) 依赖系统独占消息 (System Exclusive, SysEx)，分辨率足够但硬件支持极少且浏览器默认拦截发送，MIDI 复音表达 (MIDI Polyphonic Expression, MPE) 的复音弯音方式兼容性好却在默认弯音范围下粒度不足并带来通道管理负担。根因在于默认十二平均律管线缺少音高到频率的可改写映射，且 MIDI 1.0 单连接无回传通道与能力查询握手，无法自动探知对端是否支持 MTS，形成精度与兼容难以兼得的僵局。

**核心思路与方法架构：** 与仅用单一协议的基线不同，本文保留调音先于合成的干预位置，增量在于按 SysEx 许可状态在同一会话内切换三层协议。浏览器经 Web MIDI 接口 (Web MIDI API) 接收音符后，先检查 SysEx 许可，若可用则发送 MTS 音阶 / 八度 2 字节消息把 12 个音级一次性重调为相对于当前调性中心的 5-limit 纯律比率，若不可用或无效则转入 MPE 成员通道 2 至 16，以注册参数号 (Registered Parameter Number, RPN) 0 把弯音灵敏度锁定为 ±2 半音并逐音符发送弯音加音符开消息，15 路占满时按最近最少使用 (Least Recently Used, LRU) 策略驱逐最久未激活音符，面向未来的 MIDI 2.0 引擎则以通用 MIDI 包 (Universal MIDI Packet, UMP) 结构与逐音符控制器索引 3 的 32 位 7.25 定点格式在文件导出模式下生成调音数据。该链路不训练神经网络，全为确定性规则映射，MPE 分支仅用标准通道语音消息因而兼顾兼容与浏览器安全，MTS 分支负责常数开销的音阶级精度，MIDI 2.0 分支负责前向兼容。

**关键实验与核心代价：** 本文以感知阈值为参照讨论分辨率与传输开销的权衡，分析 MTS 常数开销与 MPE 逐音符开销在稀疏与密集织体下的相对优劣，并指出合成器对灵敏度设置的响应差异与浏览器传输环境的保守估计。原文未提供可核对的关键定量结果。代价方面，系统为确定性规则映射而不训练神经网络，主要开销在于 MPE 成员通道有限带来的复音上限与按使用顺序驱逐的误驱逐风险，以及合成器忽略灵敏度设置时的精度回落，同时工作未包含正式主观听测与神经代理指标评价，也未给出真实链路下的实测时延。

**适用边界与深读导览：** 结论成立依赖调性中心已知且采用 5-limit 纯律语义、合成器正确响应 MTS 与 RPN 0，以及 Chromium 系浏览器具备 Web MIDI API 支持，不覆盖无调性与非谐频谱按音色自适应、Safari 无实现与 Firefox 需额外组件的部署情形，也不解决按键识别约一拍以上时窗带来的重调延迟与全自动设备发现缺失需手动切换的问题。随文 Zenodo 存档 <https://doi.org/10.5281/zenodo.21251590> 提供 JI 与平均律对比及自适应重调音频示例与术语表，可对照试听调音差异而不替代正式听测，深究分辨率推导可查第 2.2 节公式，协议机制可查第 3.1 至 3.3 节，时延与分辨率对照可查第 4 节表 1 表 2 与图 1 图 2，限制与后续方向可查第 5 节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纯律自适应调音为何在浏览器里同时卡住精度与兼容性

泛在音乐研究希望创作工具能容纳不同文化对音高的偏好，论文把这种能力称为审美可塑性，而只支持 12 平均律的键盘链路难以满足它。击弦交互是该议程下的一个方向，它保留钢琴类音色但不再以键盘为中心，转而在进入音频合成之前改写调音信息。研究生可把输入理解为浏览器收到的 MIDI 音符流与调性上下文，输出是送往外部合成器的调音消息与触发消息，目标是在不更换硬件的前提下实现纯律等替代调音。

纯律把音程定义为小整数频率比，当两个基音接近简单比时各自的泛音列趋于对齐，拍频减弱，主观更协和，比值变复杂则出现平均律音程特有的粗糙感。论文以 5 限纯律为代表，即分子分母只含 2 、 3 、 5 的比值，例如纯大三度 5 / 4 。难点在于不存在一套固定纯律能兼容所有调，调性中心一变就必须重算 12 个音级的频率。平均律五度偏离纯五度约 2 音分，大三度偏离约 14 音分，这组数字成为后文衡量分辨率是否足够的标尺。

MIDI 协议本身没有直接改写音高到频率映射的方法，只能在音符开与音符关之外附加通用系统独占（SysEx）消息或注册参数号。现有路线分成两支，一支是官方 MIDI 调音标准（MTS）方案，用 SysEx 消息精确控高，分辨率高但原生支持的商用产品极少。另一支是复音弯音方法，兼容性广但可用分辨率余量小，还需要复杂的多通道管理。浏览器场景进一步收紧，SysEx 消息默认被拦截，需要专门授权才能发送。

Web MIDI API 本想把浏览器变成跨平台音乐入口，免去安装与系统适配，但原文指出它仍是 W3C 工作草案，主要支持基于 Chromium 的浏览器。火狐 108 版之后首次运行会提示安装扩展，苹果 Safari 与 WebKit 则因指纹追踪顾虑完全未实现。这一背景解释了论文为何强调零安装与外部硬件直连，以及为何必须在精度、兼容性与浏览器安全之间做分层设计，而不是只追求单一协议的最优数字。

### Instant Harmonies 如何用三层回退打通浏览器到硬件

Instant Harmonies 的实质增量不是新的协和度算法，而是把 3 种标准调音传输方式装进同一浏览器会话，并按系统独占授权是否可用自动降级。第一层是基于音阶的 MTS 模式，第二层是把弯音灵敏度锁定在正负 2 半音的精度优化型 MPE 模式，第三层是面向未来的 MIDI 2.0 原型引擎。论文强调这是架构贡献，与按频谱最大化协和度等算法路线形成对照，目标是让未改装硬件也能从浏览器获得纯律。

端到端流程从权限检查开始，系统先确认用户是否授予 SysEx 权限，若已授予就假定外接设备支持 MTS 并尝试发送调音消息。MIDI 1.0 单连接没有回传通道，也没有能力查询握手，因此这类消息属于发出后不管，若用户听感不符合预期，可在界面手动切换到 MPE 模式并保存为默认。MPE 只用标准通道语音消息，无需特殊权限，天然越过浏览器拦截，而 MIDI 2.0 因 Web MIDI API 尚不支持通用 MIDI 封包（UMP）消息，目前只能运行在文件导出模式。

需要向初学者澄清的是，原文未披露采样率、帧长、步长、码率与通道数等音频信号规格，系统处理的是 MIDI 控制字节而非音频波形，因此不存在 1 秒波形的张量形状与帧率变化清单。调音计算是规则式的，先判定调性中心，再算出 12 个音级相对平均律的音分偏移并编码，没有神经网络训练，也就没有冻结与更新的梯度边界。若把 1 秒演奏理解为若干音符开与弯音消息的序列，追踪对象是字节数与通道分配，而不是特征维度。

部署路径是浏览器经 Web MIDI API 直连外部合成器，可在一次会话里完成软件层协议切换，兼顾精度与安全合规。传输时间按经典串行 MIDI 1.0 的 31,250 波特估算，每字节含起始位与停止位共 10 位，等效每秒 3,125 字节，即每字节约 0.32 ms 。原文注明 USB-MIDI 与 Web MIDI 实际更快，所以该估算属于保守上界，真实延迟只会更低，但抖动与复音分配仍需实测。

### 主路径 MTS 音阶调音一次重调十二个音级

#### 调性重调与消息承载

主路径选择调性方案，与按音色自适应的方法刻意区分。Sethares 在 Max 中的梯度下降法直接从频谱计算感觉不协和度，不需要调与中心知识，还能处理非谐频谱。调性方案则先判断当前调性中心，再把 12 个音级一次性重调到相对该中心的纯律比值，12 个音高同时改写在计算上更合算，适合随转调频繁重调。由于纯律依附于特定调性中心，中心一变就必须重新计算。论文把纯律视作技术要求苛刻的调音代表，默认 12 平均律链路给不出随语境变化的精细重调，能搬运纯律的架构原则上也可支撑其他替代调音。另一类逐音独立微调同时发声音符的做法，每音单独偏置，逻辑不同，论文明确站在音阶整体重调一侧。

承载工具是 MTS 音阶八度调音双字节消息，属于通用实时 SysEx 消息，子标识 0x08 与 0x09 ，一次改写选中通道上从 C 到 B 的全部 12 个音级，基频随调性变化对齐正是其适用场景，一次覆盖免去逐音单独偏置的周折。系统对每个音级计算预设 5 限纯律比值与平均律对应音高的音分差，再编码为 14 位数值。5 限指分子分母质因数不大于 5 ，即只用 2 、 3 、 5 构建常见协和音程，以纯大三度 5/4 为例，转调时只需重发一条消息即可完成对齐。

#### 精度测算与发送代价

精度直觉可用除法一次看清，200 音分范围分给 16,384 步，满足 \(R_{mts} = 200 / 16384 \approx 0.0122\) 音分。保守设计阈值取自最小音乐意义偏差约 2 音分的平均律五度与最小可辨调音步长，定为约 3 音分，要求量化误差至少小一个量级，所有工作层都远超最低要求。该层精度约为阈值的 246 分之一，同样远小于 2 音分的五度偏差，因此在感知上可视为透明。若把 9600 音分全范围分给同样 14 位，每步约 0.59 音分，几乎触及阈值，余量很薄，更能反衬窄范围优化的必要性。

代价在于 MTS 音阶模式是 33 字节的常数开销，与同时发声数无关，适合调性自适应频繁转调。执行顺序从检查 SysEx 许可开始，拿到许可即假定外接设备支持 MTS 并尝试发送。由于单个 MIDI 1.0 连接没有回传通道，也没有能力查询握手，设备是否支持无从自动确认，只能先发再听。SysEx 默认被浏览器拦截也有安全理由，因为该通道理论上可发送固件升级或恢复出厂等任意数据。若发现调音结果不符合预期，可经界面手动切到 MPE 并存为今后默认，正是为了在这种不确定下保证演出不中断，且后者只用无需特别许可的标准通道声音消息。

### 备用路径 MPE 与 MIDI 2.0 窄弯音范围换精度与未来兼容

备用 MPE 层的关键动作是收窄弯音范围，首次用注册参数号（RPN） 0 号协商把成员通道灵敏度固定为正负 2 半音，数据输入最高有效字节取 2 半音。主通道为 1 号，成员通道为 2 至 16 号，只用单个低区，上区 16 号双区模式为简化而舍去。原文一处写常用默认正负 12 半音，另一处写规范上限正负 48 半音，两者对应默认与上限不同语境，本层取正负 2 半音后范围为 400 音分，每步约 0.0244 音分，约为阈值的 123 分之一。

复音上限来自 15 个可用成员通道，系统维护空闲池与按使用顺序排列的占用队列，新音符到来时优先取空闲通道，若全满则驱逐最近最久未激活的音符。该策略类似缓存替换，原文注明最早由 Moussa 用于多通道弯音分配，被驱逐者被认为感知相关性最低。逐音粒度允许只调单个音而不影响其他音高，稀疏织体延迟更低，但声部一多传输时间随复音线性增长，这是后文交叉点分析的来源。

MIDI 2.0 调音引擎生成通用 MIDI 封包（UMP）结构，用注册逐音符控制器 3 号承载逐音符音高，32 位数值采用 7.25 定点格式，高 7 位表示 0 至 127 半音的音名，余下 25 位表示小数半音，步进为 33,554,432 分之一半音。理论分辨率约 0.000003 音分，约为阈值的百万分之一。由于 Web MIDI API 尚不支持发送 UMP 消息，该模块目前只能运行在文件导出模式，验证的是格式正确性与前向兼容，而非实时传输。

该路径的脆弱点在于合成器必须正确识别并响应 RPN 0 消息，若忽略非默认灵敏度，分辨率会从约 0.0244 音分退化到约 0.59 音分，感知余量只剩约 5 倍。USB-MIDI 接口还可能引入时序漂移，调性识别本身需要约一拍以上的稳定窗口才能发出音阶重调消息。未来工作因此指向三点，实时 UMP 传输以消除 15 声部限制与通道分配开销，引入 MusicXML 等符号表示以避开识别延迟，以及用 MIDI 能力查询（MIDI-CI）实现自动协商。

### 分辨率与传输时间实测多细才够听多密才超时

评测不是模型对比，没有训练集划分、参数量、码率与因果流式等公平性表格，也没有人工听测 MOS（平均意见分）与置信区间，更没有神经代理分数。依据是心理声学文献，拍频决定失谐感知，平均律五度偏约 2 音分，大三度偏约 14 音分，可闻重调步长约 3 至 4 音分，论文取保守 3 音分并要求量化误差小一个量级。传输时间按 31,250 波特串行速率换算为保守上界，10 ms 的 JND（恰可察觉差）作为延迟参照，结论是否成立完全依赖这两组前提。

#### 精度与阈值的距离

先看分辨率对比的横条图，横轴为对数刻度的分辨率，单位是音分，越向左表示步进越精细。纵向 4 条分别对应标准 MPE 、优化 MPE 、MTS 音阶八度与 MIDI 2.0 ，右侧有红色虚线的 3 音分阈值与灰色点线的 2 音分平均律五度偏差。阅读时先对齐每条右端与两条参考线的位置，再看条旁标注的音分数与倍数，这是判断是否透明的关键。

[![原论文 Figure 1：Logarithmic comparison of tuning resolution across MIDI protocols.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/9418cd3b50bc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/9418cd3b50bc/figure-1.png)

*论文图 1：四种协议调音步进在对数轴上与感知阈值的距离，越靠左表示越精细（原论文 Figure 1）。*

像素显示 4 条全部位于阈值左侧，从上到下灰条约 0.59 音分约 5 倍，橙条约 0.0244 音分约 123 倍，蓝条约 0.0122 音分约 246 倍，绿条约 0.000003 音分约 1,000,000 倍。优化 MPE 相对标准提升约 24 倍，MIDI 2.0 则高出 6 个量级。即使以更严格的 2 音分五度偏差为尺，3 个实用模式仍有至少一个量级的余量，标准 MPE 的 5 倍则余量最薄，这是不能只看平均结论的原因。

#### 传输时间与复音代价

再看传输时间随同时声部变化的折线图，横轴为 1 至 15 的同时声部，纵轴为传输时间，单位是 ms 。橙色圆点为 MPE 按每音符 6 字节计算，蓝色方块为单音符 MTS 按每音符 15 字节计算，绿色虚线为 MTS 音阶八度按 33 字节常数计算。图中另有红色虚线的 10 ms JND 参照与标注 5.5 声部的交叉点，阅读时先区分斜线与水平线的含义，再看稀疏与密集两侧谁更低。

[![原论文 Figure 2：Transmission time as a function of simultaneous voices.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/9418cd3b50bc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/9418cd3b50bc/figure-2.png)

*论文图 2：同时声部增加时三条传输时间曲线的斜率差异与 5.5 声部交叉点（原论文 Figure 2）。*

像素显示橙线斜率平缓，蓝线最陡，绿线水平约 10.56 ms ，橙线在 5.5 声部处从下方穿过绿线，之前 MPE 更快，之后音阶模式更省。单音符 MTS 因每音符 15 字节始终最高，15 声部时远超参照线。需强调单音符曲线的 15 字节已含 3 字节触发音符，而音阶曲线的 33 字节只计一次调音消息，口径不同。标准 MPE 未胜出，密集织体下两条实用曲线都会超过 10 ms ，且原文未做听测，未量化调性窗延迟与 USB 抖动，结论只在 RPN 被正确响应与串行上界前提下成立。

### 边界与代价自动发现缺失浏览器支持与复现前提

3 个技术局限需要正面承认，第一是 MIDI 1.0 没有能力查询握手，无法自动知道外接设备是否支持 MTS ，消息只能发出后不管。第二是 MPE 层依赖合成器正确识别并响应 RPN 0 ，若被忽略则分辨率从约 0.0244 音分退到约 0.59 音分，设计余量瞬间变薄。第三是经 USB-MIDI 发送可能出现时序漂移，而 Web MIDI API 仍是工作草案，尚不支持实时 UMP 传输，这是 MIDI 2.0 只能文件导出的直接原因。

浏览器兼容面同样狭窄，原文明确以 Chromium 系为主，火狐在 108 版后首次运行提示安装扩展，苹果 Safari 与 WebKit 因指纹顾虑完全未实现 Web MIDI 。对非专业用户而言，还要熟悉 MIDI 通道与设备配置，这本身就是门槛。论文提到第二套独立引擎的扩展轨迹，暗示未来可能覆盖更多实时 MIDI 2.0 平台，但在当下部署必须准备备用浏览器与备用协议。

复现前提要分清三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文未披露可验证的代码仓库，系统也无神经网络权重可言，因此不能写成已公开或可一键运行。文末给出音频示例与 MIDI 调音术语表的 Zenodo 记录，地址为 <https://doi.org/10.5281/zenodo.21251590> ，可对照纯律与平均律、自适应重调与歌曲片段的差异来理解条形与曲线数字，阅读时以现象对照基线为准，不臆测听感细节。

选型建议回到织体与设备实际，稀疏独奏可用 MPE 逐音微调，延迟低且不影响其他音，密集调性织体宜用 MTS 音阶常数开销，转调一次重调全部音级。采购前先确认合成器是否响应 RPN 0 ，否则优化精度无从谈起。串行时间只是保守上界，USB 实际更快但抖动需实测，Safari 场景需另寻桌面或硬件方案。未来三项工作分别对应 3 个短板，实时 UMP 、符号输入与 MIDI-CI 自动发现，补齐后复音与延迟结论需要重新测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与声道等音频信号规格，系统处理 MIDI 控制字节而非音频波形，传输时间按 31,250 波特串行 MIDI 最坏情况估算
- **训练与评测数据**：无模型训练阶段，属规则驱动的调音架构，评测为解析计算而非数据集训练，心理声学阈值引用 Vos 与 Mohrlok 等文献，调性识别延迟量级引自打击乐研究
- **算力与训练耗时**：原文未披露 GPU、TPU 型号数量与训练步数耗时，无模型训练，推理侧为浏览器经 Web MIDI API 直连外部合成器，USB-MIDI 与 Web MIDI 传输快于串行估算
- **核心超参数与配置**：无学习率与优化器等神经网络超参，关键设置为 14 位精度与弯音灵敏度正负 2 半音，主通道 1 号与成员通道 2 至 16 号，MIDI 2.0 采用 7.25 定点格式
- **推理速度与部署开销**：MTS 音阶调音 33 字节约 10.56 ms 常数开销，MPE 每音符 6 字节，单音符 MTS 含触发音符共 15 字节每音符，5.5 声部交叉，15 声部复音上限，原文未披露显存与 RTF
- **开源产物与协议状态**：原文未披露代码仓库、权重下载与可直接运行系统的确认信息，不视为已公开，文末 Zenodo 记录为音频示例与术语表
- **附录与补充材料要点**：原文未设独立附录，关键补充为两份 MIDI 规范脚注与 26 项参考文献，含能力查询缺失与浏览器支持等局限讨论及三项未来工作

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.5/10** | 创新 6.2/10 | 技术严谨 6.4/10 | 实验充分 4.6/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10
- 排名：后50% | 文档类型：系统技术报告
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24022642`
- 会议来源：[官方记录](https://zenodo.org/records/24022642) · [官方 PDF](https://zenodo.org/api/records/24022642/files/Paper_96.pdf/content)
- DOI：`10.5281/zenodo.24022642`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：按SysEx许可在MTS音阶级重调、RPN0锁定±2半音的精度优化MPE与MIDI 2.0文件导出间分级切换，条件逻辑完整。

- 核心优势：给出MTS约0.0122音分、MPE约0.0244音分与MIDI 2.0约0.000003音分的可核对分辨率推导及33字节等消息结构。

- 主要短板：无正式主观听测、无代理指标与显著性统计，仅以3音分阈值解析论证可闻性，主张与验证脱节。

- 主要短板：宣称实时浏览器调音却仅给31.25k波特串行保守上界，无USB与Web MIDI端到端延迟与硬件规格实测。

- 主要短板：原文称MPE仅用标准四分之一范围与400音分占9600音分实际1/24存在字面算术出入，且LRU感知不相关性未量化。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
