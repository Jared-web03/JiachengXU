// Research content from the supplied CV and figures. Statuses are not inferred from conference years.
const profileData = {
  "papers": [
    {
      "venue": "NeurIPS · CCF-A",
      "status": [
        "已接收 · 共同一作",
        "Accepted · Co-first author"
      ],
      "title": "WorldVLN: Autoregressive World Action Model for Aerial Vision-Language Navigation",
      "authors": "Baining Zhao*, Jiacheng Xu*, Weicheng Feng, Chen Gao, Xinlei Chen",
      "links": [
        [
          "Paper",
          "https://arxiv.org/abs/2605.15964"
        ],
        [
          "Project",
          "https://embodiedcity.github.io/WorldVLN/"
        ]
      ],
      "id": "worldvln",
      "image": "assets/worldvln.png",
      "abstract": [
        "WorldVLN 面向室内外空中视觉语言导航，使用自回归世界模型预测由无人机运动引起的短时域潜在状态转移，并将其解码为三维航点动作。模型不需要生成完整未来视频，而是利用潜在世界动态连接观察、预测与行动。",
        "WorldVLN addresses indoor and outdoor aerial vision-language navigation with an autoregressive world model that predicts short-horizon latent transitions caused by UAV motion and decodes them into 3D waypoint actions. Rather than generating complete future videos, it uses latent world dynamics to connect observation, prediction, and action."
      ],
      "points": [
        [
          "闭环建模：世界模型骨干预测 latent transition，Action Decoder 输出包含三维位移和偏航角变化的 waypoint actions；执行后将真实观测重新编码到上下文。",
          "Closed-loop modeling: the backbone predicts latent transitions, the Action Decoder produces waypoint actions with 3D displacement and yaw changes, and new real observations are re-encoded into the context."
        ],
        [
          "训练方案：先进行导航动态对齐和动作解码器监督训练，再使用 Action-aware GRPO 在线 rollout 优化。",
          "Training: supervised alignment of navigation dynamics and action decoding, followed by online-rollout optimization with Action-aware GRPO."
        ],
        [
          "个人贡献：主要负责模型骨干、动作解码器、自回归交互流程及训练推理调试，并参与强化学习框架和训练优化。",
          "My contribution: backbone and action-decoder design, autoregressive interaction, training/inference debugging, and contributions to the reinforcement-learning framework and optimization."
        ]
      ],
      "accepted": true
    },
    {
      "venue": "CVPR",
      "status": [
        "在投 · 共同一作",
        "Submitted · Co-first author"
      ],
      "title": "HandWorldBench: A Unified Benchmark for Hand-Centric World Models",
      "authors": "Zhaolu Wang*, Jiacheng Xu*, Lihong Wang*, Shuqing Wang*, Jianjie Fang, Ziyou Wang, Xvyuan Liu, Rongze Tang, Yiding Ma, Xin Zhang, Jiawei Chen, Wei Wu, Chen Gao, Yong Li, Zhibo Chen",
      "links": [
        [
          "Paper",
          "https://arxiv.org/abs/2611.24731"
        ],
        [
          "Project",
          "https://embodiedcity.github.io/HandWorldBench/"
        ]
      ],
      "id": "handworldbench",
      "image": "assets/handworldbench.png",
      "abstract": [
        "HandWorldBench 是面向以手为中心的世界模型的统一评测基准，覆盖人手、仿真灵巧手与真实灵巧手。基准关注手部动作能否带来连贯且持续的物体状态变化，并通过统一协议评估不同具身形态下的模型表现。",
        "HandWorldBench is a unified benchmark for hand-centric world models spanning human hands, simulated dexterous hands, and real dexterous hands. It evaluates whether hand actions produce coherent, persistent object-state changes and compares performance across embodiments under a shared protocol."
      ],
      "points": [
        [
          "数据与任务：从超过 600 小时视频中筛选出 20,500 段高质量交互片段，选取 500 个评测样例，覆盖 7 类任务族与 22 类任务。",
          "Data and tasks: 20,500 curated interaction clips from over 600 hours of footage, with 500 evaluation cases covering seven task families and 22 task categories."
        ],
        [
          "评测维度：以 17 项指标衡量视觉质量、手部保真度、外观一致性、指令遵循、物理一致性与时间连贯性。",
          "Evaluation: 17 metrics assess visual quality, hand fidelity, appearance consistency, instruction following, physical consistency, and temporal coherence."
        ],
        [
          "实验发现：对 11 个模型的评测表明，更强的手部姿态控制并不总能带来连贯的物体状态演化与稳健的跨具身表现。",
          "Finding: evaluation of 11 models shows that stronger hand-pose control does not consistently yield coherent object-state evolution or robust cross-embodiment performance."
        ]
      ],
      "accepted": false
    },
    {
      "venue": "iScience · Q1",
      "status": [
        "已接收 · 第一作者",
        "Accepted · First author"
      ],
      "title": "Astronomical Spectra as Language: Order-Agnostic Foundation Model for Low-SNR Reconstruction and Stellar Parameter Prediction",
      "authors": "Jiacheng Xu, Xinrui Song, Cunshi Wang, Yuyang Li, Zhiwen Fu, Ali Luo, Jifeng Liu",
      "links": [
        [
          "Code",
          "https://github.com/Yu-Yang-Li/StarWhisper"
        ]
      ],
      "id": "spectra",
      "image": "assets/spectra.png",
      "abstract": [
        "该研究将天文光谱视作可建模的 token 序列，构建面向低信噪比光谱重建与恒星参数预测的无序基础模型。通过自监督学习与分阶段迁移，连接高质量模拟光谱和低信噪比真实天文观测。",
        "This work treats astronomical spectra as token sequences and develops an order-agnostic foundation model for low-SNR reconstruction and stellar parameter prediction. Self-supervised learning and staged adaptation connect high-quality synthetic spectra with noisy real observations."
      ],
      "points": [
        [
          "数据与表示：使用 PHOENIX 模拟光谱和 LAMOST 低信噪比观测，将连续 flux 转换为按数字编码的离散 token。",
          "Data and representation: PHOENIX synthetic spectra and LAMOST low-SNR observations, with continuous flux converted into digit-wise discrete tokens."
        ],
        [
          "学习与迁移：无序 masked 预训练与按信噪比分阶段适配，从模拟数据迁移到真实观测。",
          "Learning and transfer: order-agnostic masked pretraining and SNR-graded adaptation from synthetic data to real observations."
        ],
        [
          "输出任务：光谱重建，以及 Teff、log g、[Fe/H] 等恒星物理参数预测。",
          "Outputs: spectral reconstruction and prediction of stellar parameters including Teff, log g, and [Fe/H]."
        ]
      ],
      "accepted": true
    },
    {
      "venue": "Manifold AI · Technical Report",
      "status": [
        "技术报告",
        "Technical report"
      ],
      "title": "WorldScape 3.0: Reality-Grounded Agentic World Models for Open-Ended Interaction",
      "authors": "Jianjie Fang*, Xin Zhang*, Peizhi Tang*, Zhiheng Zheng, Zhaolu Wang, Ziyou Wang, Liangwei Qin, Lizhi Sun, Rongze Tang, Yuhao Shi, Jiacheng Xu, Xuyuan Liu, Honglin Zhang, Hongjin Chen, Haisheng Su, Chen Gao, Xinlei Chen, Wei Wu, Yong Li",
      "links": [
        [
          "Paper",
          "https://arxiv.org/pdf/2612.15307v1"
        ]
      ],
      "id": "worldscape-3",
      "image": "assets/worldscape-3.png",
      "abstract": [
        "WorldScape 3.0 从照片、视频或自然语言构建可执行、可编辑的白盒三维世界，将智能体场景构建、物理仿真与因果神经渲染连接到同一持续演化的状态，支持开放式交互。",
        "WorldScape 3.0 constructs executable, editable white-box 3D worlds from photos, video, or language. It connects agentic scene construction, physical simulation, and causal neural rendering through a persistent evolving state for open-ended interaction."
      ],
      "points": [
        [
          "实时编辑与渲染：在物理仿真运行时进行场景修改，以几何条件少步因果渲染实现超过 30 FPS 的视频生成。",
          "Live editing and rendering: scene updates remain active during physics simulation, while geometry-conditioned, few-step causal rendering generates video at over 30 FPS."
        ],
        [
          "多参与者交互：通过共享仿真状态、并行视角渲染与结构化记忆，维持多个第一人称视角的一致性。",
          "Multi-participant interaction: shared simulation state, parallel per-view rendering, and structured memory maintain coherence across first-person views."
        ]
      ],
      "accepted": false
    },
    {
      "venue": "RSS",
      "status": [
        "在投",
        "Submitted"
      ],
      "title": "DreamPulse: Multi-Rate RGB-Event Sensing for World Action Models",
      "authors": "Yinan Zhu*, Jianjie Fang*, Lizhi Sun*, Ziyou Wang, Jiacheng Xu, Haoyang Wang, Chen Gao, Xinlei Chen",
      "links": [
        [
          "Paper",
          "https://arxiv.org/pdf/2612.01440"
        ]
      ],
      "id": "dreampulse",
      "image": "assets/dreampulse.png",
      "abstract": [
        "DreamPulse 通过低频 RGB 关键帧与高频事件监督学习多速率动态，以紧凑事件残差替代密集中间图像预测，并联合生成事件与动作潜变量。部署时仅需 RGB 视觉输入，无需事件相机。",
        "DreamPulse learns multi-rate dynamics from slow RGB keyframes and fast event supervision. Compact event residuals replace dense intermediate image prediction, with event and action latents generated jointly. Deployment requires RGB visual input without an event camera."
      ],
      "points": [
        [
          "模型设计：EventBridge 将事件残差与 RGB 特征变化对齐；PulseRollout 联合去噪事件和动作潜变量。",
          "Architecture: EventBridge aligns event residuals with RGB feature changes; PulseRollout jointly denoises event and action latents."
        ],
        [
          "评测：在 LIBERO-Plus 上总体成功率为 79.6%，光照变化条件下为 84.6%；与 DreamZero 的同动作时域对比显示训练与推理成本降低。",
          "Evaluation: 79.6% overall success and 84.6% under lighting changes on LIBERO-Plus; comparisons with DreamZero at the same action horizon show lower training and inference costs."
        ]
      ],
      "accepted": false
    },
    {
      "venue": "AAAI 2027",
      "status": [
        "投稿中",
        "Submitted"
      ],
      "title": "SAWMAN: Spatial-Aware World Model Agent for Aerial Embodied Navigation",
      "authors": "Jianjie Fang, Ziyou Wang, Baining Zhao, Jiacheng Xu, Yuchao Huang, Peizhi Tang, Chen Gao, Xin Wang, Xinlei Chen, Yong Li, Wenwu Zhu",
      "links": [],
      "id": "sawman",
      "image": "assets/sawman.png",
      "abstract": [
        "SAWMAN 在空中具身导航中引入空间感知世界模型，以六视角观测补充无人机的空间上下文。世界模型预测动作执行后的环境，视觉语言模型据此进行决策，形成“想象—决策”闭环。",
        "SAWMAN introduces a spatial-aware world model for aerial embodied navigation, using six-view observations to enrich spatial context. The world model predicts the environment after an action, and a vision-language model uses these predictions to make decisions in an imagination–decision loop."
      ],
      "points": [
        [
          "多视角因果蒸馏：生成步数由 50 步压缩至 2 步，实现约 12 FPS 在线空间想象。",
          "Multi-view causal distillation reduces generation from 50 steps to 2, enabling approximately 12 FPS online spatial imagination."
        ],
        [
          "预测可靠性：通过前视角 PSNR 进行质量检测，预测不可靠时刷新真实观测。",
          "Prediction reliability: front-view PSNR checks prediction quality, triggering a refresh with real observations when needed."
        ],
        [
          "评测结果：EmbodiedNav-Bench 与 UAV-ON 的平均成功率分别提升 7.8 和 19.1 个百分点，整体平均提升 13.4 个百分点。",
          "Evaluation: average success-rate improvements of 7.8 and 19.1 percentage points on EmbodiedNav-Bench and UAV-ON, respectively; 13.4 points overall."
        ]
      ],
      "accepted": false
    },
    {
      "venue": "ICLR 2027",
      "status": [
        "投稿中",
        "Submitted"
      ],
      "title": "DepState-JEPA: Learning Depth-Grounded State Representation for Visual Perception and Manipulation",
      "authors": "Xiujian Liang, Liuyuan Na, Zehao Du, Jiacheng Xu, Weixi Song, Mingyang Sun, Xingjun Ma, Cewu Lu, Jianhua Sun",
      "links": [
        [
          "Paper",
          "https://arxiv.org/pdf/2610.29246"
        ]
      ],
      "id": "depstate-jepa",
      "image": "assets/depstate-jepa.png",
      "abstract": [
        "DepState-JEPA 将互补的 RGB 与深度观测映射到度量三维空间，在共享潜在状态 DepState 中连接空间理解与动作条件预测，并保留模态私有特征用于解码，支持视觉感知、未来状态预测与机器人操作。",
        "DepState-JEPA grounds complementary RGB and depth observations in metric 3D space. Its shared latent state, DepState, connects spatial understanding with action-conditioned prediction, while modality-private features support decoding for visual perception, future-state forecasting, and robot manipulation."
      ],
      "points": [],
      "accepted": false
    },
    {
      "venue": "CVPR",
      "status": [
        "在投",
        "Submitted"
      ],
      "title": "World-as-Prompt: Rewriting Robot Observations for Robust Policy Execution",
      "authors": "Jianjie Fang*, Ziyou Wang*, Yichun Zheng*, Zhaolu Wang, Rongze Tang, Jiacheng Xu, Xvyuan Liu, Chen Gao, Wei Wu, Xinlei Chen, Yong Li",
      "links": [
        [
          "Paper",
          "https://arxiv.org/pdf/2612.03472v3"
        ],
        [
          "Project",
          "https://embodiedcity.github.io/WAP/"
        ]
      ],
      "id": "world-as-prompt",
      "image": "assets/world-as-prompt.png",
      "abstract": [
        "World-as-Prompt 用参考图像、结构化外观描述和当前视角深度，将机器人观测重写为冻结策略熟悉的视觉环境。通过适配观测而非更新策略，支持已有 VLA 与 WAM 在新光照、颜色、噪声和纹理条件下执行任务。",
        "World-as-Prompt uses a reference image, a structured appearance description, and current-view depth to translate robot observations into the visual domain expected by a frozen policy. This observation interface supports existing VLAs and WAMs under changes in lighting, color, noise, and texture without policy updates."
      ],
      "points": [],
      "accepted": false
    },
    {
      "venue": "KDD · Oral",
      "status": [
        "已接收 · CCF-A",
        "Accepted · CCF-A"
      ],
      "title": "How Far Are Large Multimodal Models from Human-Level Spatial Action? A Benchmark for Goal-Oriented Embodied Navigation in Urban Airspace",
      "authors": "Baining Zhao, Ziyou Wang, Jianjie Fang, Zile Zhou, Yanggang Xu, Yatai Ji, Jiacheng Xu, Qian Zhang, Weichen Zhang, Chen Gao, Xinlei Chen",
      "links": [],
      "id": "kdd",
      "image": "assets/kdd.png",
      "abstract": [
        "该工作围绕城市空域中的目标导向具身导航，构建用于研究大多模态模型空间行动能力的评测基准。方法图包含多种城市目标、无人机轨迹与导航场景，关注模型从视觉理解到实际行动的能力。",
        "This work introduces a benchmark for goal-oriented embodied navigation in urban airspace to study the spatial action capabilities of large multimodal models. The overview includes diverse urban goals, UAV trajectories, and navigation scenarios, examining the transition from visual understanding to action."
      ],
      "points": [
        [
          "评测规模：5,037 条轨迹、17 个主流模型和 500 小时标注工作。",
          "Benchmark scale: 5,037 trajectories, 17 popular models, and 500 hours of annotation."
        ],
        [
          "评测任务：城市环境中的三维具身导航，包含自然语言描述的目标与复杂空间路径。",
          "Task: 3D embodied navigation in urban environments, with language-described goals and complex spatial routes."
        ]
      ],
      "accepted": true
    },
    {
      "venue": "EMNLP",
      "status": [
        "已接收",
        "Accepted"
      ],
      "title": "Reason-WAM: Vision-Language Reasoning for World Action Models in Urban Aerial Goal Navigation",
      "authors": "Baining Zhao, Shurui Peng, Yan Wang, Zhaolu Wang, Xin Zhang, Jiacheng Xu, Weicheng Feng, Ziyou Wang, Jianjie Fang, Weichen Zhang, Wei Wu, Chen Gao, Xinlei Chen, Yong Li",
      "links": [],
      "id": "reason-wam",
      "image": "assets/reason-wam.png",
      "abstract": [
        "Reason-WAM 关注城市空中目标导航中的视觉语言推理，研究如何将视觉语言推理与世界动作模型结合，以支持具身导航决策。",
        "Reason-WAM studies vision-language reasoning for urban aerial goal navigation and its integration with world action models to support embodied navigation decisions."
      ],
      "points": [],
      "accepted": true
    },
    {
      "venue": "Research in Astronomy and Astrophysics",
      "status": [
        "已接收",
        "Accepted"
      ],
      "title": "LightCurve MoE: A Dynamic Sparse Routing Mixture-of-Experts Architecture for Efficient Stellar Light Curve Classification",
      "authors": "Cunshi Wang, Yu Bai, Xinrui Song, Jiacheng Xu, Henggeng Han, Yuyang Li, Xinjie Hu, Huiqin Yang, Jifeng Liu",
      "links": [
        [
          "DOI",
          "https://doi.org/10.1088/1674-4527/adfa73"
        ],
        [
          "CSTR",
          "https://www.cstr.org/32081.14.RAA.adfa73"
        ]
      ],
      "id": "lightcurve-moe",
      "image": "assets/lightcurve-moe.png",
      "abstract": [
        "LightCurve MoE 面向恒星光变曲线分类，采用动态稀疏路由的混合专家架构，根据输入特征进行专家选择，并融合不同分支的预测。",
        "LightCurve MoE addresses stellar light-curve classification with a dynamically routed, sparse mixture-of-experts architecture that selects experts based on input features and combines their predictions."
      ],
      "points": [
        [
          "输入：原始光变曲线 flux 与时间序列，经动态路由模块选择专家。",
          "Input: raw light-curve flux and time series, with expert selection through a dynamic routing module."
        ],
        [
          "多分支表示：CWT 时频分析、GAF 相空间映射、RP 递归结构，以及光谱统计和时间序列建模分支。",
          "Multiple representations: CWT time-frequency analysis, GAF phase-space mapping, RP recurrence structures, spectral statistics, and temporal sequence modeling."
        ],
        [
          "输出：对专家预测进行加权集成，完成恒星光变曲线分类。",
          "Output: a weighted ensemble of expert predictions for stellar light-curve classification."
        ]
      ],
      "accepted": true
    }
  ],
  "competitions": [
    [
      "2026.02",
      [
        "WorldScore 视频模型榜第一",
        "No. 1 on the WorldScore Video-Model Leaderboard"
      ],
      [
        "训练测评基础设施搭建与数据过滤",
        "Training and evaluation infrastructure; data filtering"
      ]
    ],
    [
      "2025.11",
      [
        "第十九届“挑战杯” AI 赛道",
        "19th Challenge Cup · AI Track"
      ],
      [
        "国家特等奖 · 第二负责人",
        "National Special Prize · Second project lead"
      ]
    ],
    [
      "2025.08",
      [
        "中国高校计算机大赛 · AIGC 创新赛",
        "China Collegiate Computing Contest · AIGC Innovation"
      ],
      [
        "华东赛区二等奖 · 后端开发负责人",
        "East China Second Prize · Backend development lead"
      ]
    ],
    [
      "2025.07",
      [
        "中国国际大学生创新大赛",
        "China International College Students’ Innovation Competition"
      ],
      [
        "山东省金奖 · 后端开发维护负责人",
        "Shandong Gold Award · Backend development and maintenance lead"
      ]
    ],
    [
      "2025.06",
      [
        "中科海光先导杯 · 高性能计算",
        "Zhongke Hygon Pioneer Cup · High-Performance Computing"
      ],
      [
        "校级二等奖 · 训练与推理加速",
        "University Second Prize · Training and inference acceleration"
      ]
    ],
    [
      "2025.03",
      [
        "全国大学生软件创新大赛",
        "National College Student Software Innovation Competition"
      ],
      [
        "华东赛区二等奖 · 后端开发负责人",
        "East China Second Prize · Backend development lead"
      ]
    ]
  ],
  "honors": [
    [
      "2026.11",
      [
        "山东大学校长奖学金",
        "Shandong University President’s Scholarship"
      ],
      [
        "本科生最高奖",
        "Highest undergraduate award"
      ]
    ],
    [
      "2026.12",
      [
        "国家奖学金",
        "National Scholarship"
      ],
      [
        "2025–2026 学年",
        "Academic year 2025–2026"
      ]
    ],
    [
      "2025.12",
      [
        "国家奖学金",
        "National Scholarship"
      ],
      [
        "2024–2025 学年",
        "Academic year 2024–2025"
      ]
    ],
    [
      "2024.12",
      [
        "国家奖学金",
        "National Scholarship"
      ],
      [
        "2023–2024 学年",
        "Academic year 2023–2024"
      ]
    ],
    [
      "2025.10",
      [
        "山东大学学业一等奖学金 × 2",
        "Shandong University Academic First-Class Scholarship × 2"
      ],
      [
        "前 3% · 大一、大二",
        "Top 3% · First and second undergraduate years"
      ]
    ],
    [
      "2025.10",
      [
        "山东大学三好学生 × 2",
        "Shandong University Merit Student × 2"
      ],
      [
        "大一、大二",
        "First and second undergraduate years"
      ]
    ],
    [
      "2025.10",
      [
        "山东大学特长奖学金 × 2",
        "Shandong University Specialty Scholarship × 2"
      ],
      [
        "大一、大二",
        "First and second undergraduate years"
      ]
    ],
    [
      "2025.10",
      [
        "优秀共青团员 × 2",
        "Outstanding Communist Youth League Member × 2"
      ],
      [
        "大一、大二",
        "First and second undergraduate years"
      ]
    ],
    [
      "2025.03",
      [
        "校级优秀社会实践团队",
        "Outstanding Social Practice Team · University Level"
      ],
      [
        "担任队长",
        "Team leader"
      ]
    ],
    [
      "2024.10",
      [
        "校级优秀学生干部",
        "Outstanding Student Leader · University Level"
      ],
      [
        "担任班长",
        "Class monitor"
      ]
    ]
  ]
};
