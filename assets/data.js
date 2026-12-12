/* ==========================================================================
   Ruipu Luo — Structured Academic Profile Data (EN / ZH)
   Edit this file to add new publications, news items, or update experience.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    nameEn: "Ruipu Luo",
    nameZh: "罗瑞璞",
    handle: "RupertLuo",
    email: "ruipuluo@gmail.com",
    avatar: "assets/avatar.jpg",
    location: {
      en: "Shanghai, China",
      zh: "中国 · 上海"
    },
    eyebrow: {
      en: "NVIDIA · Cosmos Lab",
      zh: "NVIDIA · Cosmos Lab"
    },
    affiliation: {
      en: "Researcher at NVIDIA · Multimodal LLMs & World Foundation Models",
      zh: "NVIDIA 研究员 · 多模态大模型与世界基础模型"
    },
    bio: {
      en: [
        "I am a researcher at <a href=\"https://research.nvidia.com/labs/cosmos-lab/cosmos3\" target=\"_blank\" rel=\"noopener\">NVIDIA (Cosmos Lab)</a>, working on omnimodal world foundation models and multimodal reasoning for Physical AI. Recently, I contributed to <a href=\"https://arxiv.org/abs/2606.02800\" target=\"_blank\" rel=\"noopener\">Cosmos 3</a> (Reasoner Pre-Training &amp; Pre-Training Data).",
        "Previously, I was a multimodal AI researcher at <strong>ByteDance</strong> (2023–2026), where I initiated and co-developed the <a href=\"https://github.com/RupertLuo/Valley\" target=\"_blank\" rel=\"noopener\">Valley</a> series (Valley, Valley2, Valley2.5) and multimodal reasoning methods including <a href=\"https://github.com/RupertLuo/VoCoT\" target=\"_blank\" rel=\"noopener\">VoCoT</a>, <a href=\"https://arxiv.org/abs/2506.01078\" target=\"_blank\" rel=\"noopener\">GThinker</a>, and <a href=\"https://arxiv.org/abs/2510.08964\" target=\"_blank\" rel=\"noopener\">Perception-Time Scaling</a>. Earlier, I received both my B.S. and M.S. in Data Science from <strong>Fudan University</strong>, where I conducted research in the <a href=\"http://www.fudan-disc.com/\" target=\"_blank\" rel=\"noopener\">Fudan DISC Lab</a> advised by Prof. <a href=\"http://www.fudan-disc.com/people/zywei/\" target=\"_blank\" rel=\"noopener\">Zhongyu Wei</a>."
      ],
      zh: [
        "我目前在 <a href=\"https://research.nvidia.com/labs/cosmos-lab/cosmos3\" target=\"_blank\" rel=\"noopener\">NVIDIA（Cosmos Lab）</a>担任研究员，聚焦面向物理世界智能（Physical AI）的全模态世界基础模型（World Foundation Models）与多模态推理研究，近期参与了 <a href=\"https://arxiv.org/abs/2606.02800\" target=\"_blank\" rel=\"noopener\">Cosmos 3</a> 的 Reasoner 预训练与预训练数据研发。",
        "此前我曾在<strong>字节跳动（ByteDance）</strong>担任多模态算法研究员（2023–2026），发起并核心参与了 <a href=\"https://github.com/RupertLuo/Valley\" target=\"_blank\" rel=\"noopener\">Valley</a> 系列多模态大模型（Valley / Valley2 / Valley2.5），以及 <a href=\"https://github.com/RupertLuo/VoCoT\" target=\"_blank\" rel=\"noopener\">VoCoT</a>、<a href=\"https://arxiv.org/abs/2506.01078\" target=\"_blank\" rel=\"noopener\">GThinker</a>、<a href=\"https://arxiv.org/abs/2510.08964\" target=\"_blank\" rel=\"noopener\">Perception-Time Scaling</a> 等多模态推理工作。我本科与硕士均毕业于<strong>复旦大学大数据学院</strong>，硕士期间在 <a href=\"http://www.fudan-disc.com/\" target=\"_blank\" rel=\"noopener\">Fudan DISC 实验室</a>师从<a href=\"http://www.fudan-disc.com/people/zywei/\" target=\"_blank\" rel=\"noopener\">魏忠钰教授</a>。"
      ]
    },
    interests: {
      en: [
        "Omnimodal World Models",
        "Physical AI",
        "Multimodal LLMs",
        "Multimodal Reasoning & RL",
        "Video Understanding",
        "Embodied AI"
      ],
      zh: [
        "全模态世界模型",
        "物理世界智能 (Physical AI)",
        "多模态大语言模型",
        "多模态推理与强化学习",
        "视频理解",
        "具身智能"
      ]
    },
    links: [
      { id: "email", label: { en: "Email", zh: "邮箱" }, url: "mailto:ruipuluo@gmail.com", copyValue: "ruipuluo@gmail.com" },
      { id: "scholar", label: { en: "Google Scholar", zh: "Google Scholar" }, url: "https://scholar.google.com/citations?user=DYzOwuoAAAAJ" },
      { id: "github", label: { en: "GitHub", zh: "GitHub" }, url: "https://github.com/RupertLuo" },
      { id: "huggingface", label: { en: "Hugging Face", zh: "Hugging Face" }, url: "https://huggingface.co/luoruipu1" },
      { id: "alphaxiv", label: { en: "alphaXiv", zh: "alphaXiv" }, url: "https://www.alphaxiv.org/@ruipu-luo" },
      { id: "linkedin", label: { en: "LinkedIn", zh: "LinkedIn" }, url: "https://www.linkedin.com/in/%E7%91%9E%E7%92%9E-%E7%BD%97-b54042211" }
    ]
  },

  ui: {
    nav: {
      about: { en: "About", zh: "简介" },
      news: { en: "News", zh: "动态" },
      publications: { en: "Publications", zh: "论文" },
      experience: { en: "Experience", zh: "经历" },
      opensource: { en: "Open Source", zh: "开源" }
    },
    sections: {
      news: { en: "News", zh: "最新动态" },
      publications: { en: "Publications", zh: "学术论文" },
      pubNote: {
        en: "* Equal contribution · † Corresponding author",
        zh: "* 共同第一作者 · † 通讯作者"
      },
      experience: { en: "Experience & Education", zh: "工作与教育经历" },
      opensource: { en: "Selected Open Source", zh: "代表开源项目" }
    },
    filters: {
      all: { en: "All", zh: "全部" },
      selected: { en: "Selected", zh: "代表作" },
      first: { en: "First / Co-First", zh: "一作 / 共一" },
      "world-models": { en: "World Models", zh: "世界模型" },
      mllm: { en: "Multimodal LLMs", zh: "多模态大模型" },
      reasoning: { en: "Reasoning", zh: "多模态推理" },
      embodied: { en: "Embodied & NLP", zh: "具身与知识图谱" }
    },
    buttons: {
      showMoreNews: { en: "Show all news", zh: "展开全部动态" },
      showLessNews: { en: "Show less", zh: "收起部分动态" },
      abstract: { en: "Abstract", zh: "摘要" },
      bibtex: { en: "BibTeX", zh: "BibTeX" },
      copy: { en: "Copy", zh: "复制" },
      copied: { en: "Copied!", zh: "已复制" },
      emailCopied: { en: "Email copied: ruipuluo@gmail.com", zh: "已复制邮箱：ruipuluo@gmail.com" },
      archiveValley: { en: "Valley Project Archive", zh: "Valley 项目归档页" },
      lastUpdated: { en: "Last updated: Dec 2026", zh: "最后更新：2026年12月" }
    }
  },

  news: [
    {
      date: "2026.06",
      en: "Released <strong>Cosmos 3: Omnimodal World Models for Physical AI</strong> with the NVIDIA Cosmos team — unifying language, image, video, audio, and action in a Mixture-of-Transformers architecture. [<a href=\"https://arxiv.org/abs/2606.02800\" target=\"_blank\" rel=\"noopener\">Paper</a>] [<a href=\"https://research.nvidia.com/labs/cosmos-lab/cosmos3\" target=\"_blank\" rel=\"noopener\">Project</a>]",
      zh: "与 NVIDIA Cosmos 团队共同发布 <strong>Cosmos 3: Omnimodal World Models for Physical AI</strong>，基于 Mixture-of-Transformers 统一建模语言、图像、视频、音频与动作模态。[<a href=\"https://arxiv.org/abs/2606.02800\" target=\"_blank\" rel=\"noopener\">论文</a>] [<a href=\"https://research.nvidia.com/labs/cosmos-lab/cosmos3\" target=\"_blank\" rel=\"noopener\">项目页</a>]"
    },
    {
      date: "2026.02",
      en: "<strong>Valley</strong> was officially published in <strong>ACM TOMCCAP</strong> (ACM Transactions on Multimedia Computing, Communications and Applications). [<a href=\"https://doi.org/10.1145/3796716\" target=\"_blank\" rel=\"noopener\">DOI</a>]",
      zh: "第一作者论文 <strong>Valley</strong> 正式发表于 <strong>ACM TOMCCAP</strong> 期刊。[<a href=\"https://doi.org/10.1145/3796716\" target=\"_blank\" rel=\"noopener\">DOI</a>]"
    },
    {
      date: "2026.01",
      en: "Joined <strong>NVIDIA (Cosmos Lab)</strong> as a Researcher working on World Foundation Models and Physical AI.",
      zh: "加入 <strong>NVIDIA（Cosmos Lab）</strong>担任研究员，从事世界基础模型与物理世界智能研究。"
    },
    {
      date: "2025.10",
      en: "Released <strong>Perception-Time Scaling (PTS)</strong> and the DisTANCE benchmark for scaling visual perception in multimodal reasoning models. [<a href=\"https://arxiv.org/abs/2510.08964\" target=\"_blank\" rel=\"noopener\">arXiv</a>]",
      zh: "发布 <strong>Perception-Time Scaling (PTS)</strong> 与 DisTANCE 评测集，探索多模态推理模型中的视觉感知测试时扩展。[<a href=\"https://arxiv.org/abs/2510.08964\" target=\"_blank\" rel=\"noopener\">arXiv</a>]"
    },
    {
      date: "2025.06",
      en: "Released <strong>GThinker</strong> for general multimodal reasoning via cue-guided rethinking, along with the <strong>Valley2.5 Technical Report</strong>. [<a href=\"https://arxiv.org/abs/2506.01078\" target=\"_blank\" rel=\"noopener\">GThinker</a>]",
      zh: "发布基于视觉线索反思的通用多模态推理模型 <strong>GThinker</strong> 以及 <strong>Valley2.5 技术报告</strong>。[<a href=\"https://arxiv.org/abs/2506.01078\" target=\"_blank\" rel=\"noopener\">GThinker</a>]"
    },
    {
      date: "2025.05",
      en: "<strong>VoCoT</strong> was accepted to <strong>NAACL 2025</strong> (Main Conference, Long Paper). [<a href=\"https://aclanthology.org/2025.naacl-long.192/\" target=\"_blank\" rel=\"noopener\">ACL Anthology</a>]",
      zh: "共同一作论文 <strong>VoCoT</strong> 被 <strong>NAACL 2025</strong> 主会长文录用。[<a href=\"https://aclanthology.org/2025.naacl-long.192/\" target=\"_blank\" rel=\"noopener\">ACL Anthology</a>]"
    },
    {
      date: "2025.01",
      en: "Open-sourced <strong>Valley2</strong>, ranking #2 on OpenCompass among sub-10B MLLMs and achieving SOTA on e-commerce benchmarks. [<a href=\"https://arxiv.org/abs/2501.05901\" target=\"_blank\" rel=\"noopener\">arXiv</a>] [<a href=\"https://github.com/bytedance/Valley\" target=\"_blank\" rel=\"noopener\">Code</a>]",
      zh: "开源 <strong>Valley2</strong>，在 OpenCompass 10B 以下模型榜单名列第二并在电商多模态基准取得 SOTA。[<a href=\"https://arxiv.org/abs/2501.05901\" target=\"_blank\" rel=\"noopener\">arXiv</a>] [<a href=\"https://github.com/bytedance/Valley\" target=\"_blank\" rel=\"noopener\">代码</a>]"
    },
    {
      date: "2024.05",
      en: "<strong>DELAN</strong> was accepted to <strong>LREC-COLING 2024</strong>. [<a href=\"https://aclanthology.org/2024.lrec-main.411/\" target=\"_blank\" rel=\"noopener\">ACL Anthology</a>]",
      zh: "合作论文 <strong>DELAN</strong> 被 <strong>LREC-COLING 2024</strong> 录用。[<a href=\"https://aclanthology.org/2024.lrec-main.411/\" target=\"_blank\" rel=\"noopener\">ACL Anthology</a>]"
    },
    {
      date: "2023.06",
      en: "Released <strong>Valley</strong>, one of the early open-source video-language assistants with 702K alignment data and 73K video instruction data. [<a href=\"https://github.com/RupertLuo/Valley\" target=\"_blank\" rel=\"noopener\">GitHub</a>]",
      zh: "开源视频多模态对话大模型 <strong>Valley</strong> 及 Valley-702k / Valley-Instruct-73k 数据集。[<a href=\"https://github.com/RupertLuo/Valley\" target=\"_blank\" rel=\"noopener\">GitHub</a>]"
    },
    {
      date: "2021.11",
      en: "<strong>Operation Diagnosis on Procedure Graph</strong> was presented at <strong>CIKM 2021</strong>. [<a href=\"https://doi.org/10.1145/3459637.3482157\" target=\"_blank\" rel=\"noopener\">DOI</a>]",
      zh: "第一作者论文 <strong>Operation Diagnosis on Procedure Graph</strong> 发表于 <strong>CIKM 2021</strong>。[<a href=\"https://doi.org/10.1145/3459637.3482157\" target=\"_blank\" rel=\"noopener\">DOI</a>]"
    }
  ],

  publications: [
    {
      id: "cosmos3-2026",
      title: "Cosmos 3: Omnimodal World Models for Physical AI",
      authors: "NVIDIA (Contributor — Reasoner Pre-Training &amp; Pre-Training Data: <strong>Ruipu Luo</strong>, et al.)",
      venue: "NVIDIA Technical Report · arXiv 2026",
      venueType: "published",
      year: 2026,
      selected: true,
      firstAuthor: false,
      roleBadge: { en: "Reasoner Pre-Training", zh: "Reasoner 预训练核心贡献" },
      categories: ["world-models", "mllm"],
      primaryUrl: "https://arxiv.org/abs/2606.02800",
      tldr: {
        en: "Unified Mixture-of-Transformers omnimodal world models jointly processing and generating language, image, video, audio, and action for Physical AI; ranked #1 open-source T2I/I2V on Artificial Analysis and #1 policy model on RoboArena.",
        zh: "基于 Mixture-of-Transformers 的全模态物理世界模型，统一理解与生成语言、图像、视频、音频和动作；在 Artificial Analysis 开源文生图/图生视频与 RoboArena 策略榜单排名第一。"
      },
      abstract: "We introduce Cosmos 3, a family of omnimodal world models designed to jointly process and generate language, image, video, audio, and action sequences within a unified mixture-of-transformers architecture. By supporting highly flexible input-output configurations, Cosmos 3 seamlessly unifies critical modalities for Physical AI—effectively subsuming vision-language models, video generators, world simulators, and world-action models into a single framework. Post-trained Cosmos 3 models ranked as the best open-source Text-to-Image and Image-to-Video models by Artificial Analysis and the best policy model by RoboArena.",
      links: [
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2606.02800" },
        { type: "pdf", label: "Tech Report", url: "https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf" },
        { type: "project", label: "Project", url: "https://research.nvidia.com/labs/cosmos-lab/cosmos3" },
        { type: "code", label: "Code", url: "https://github.com/nvidia/cosmos" },
        { type: "model", label: "Models", url: "https://huggingface.co/collections/nvidia/cosmos3" }
      ],
      bibtex: `@article{nvidia2026cosmos3,
  title   = {Cosmos 3: Omnimodal World Models for Physical AI},
  author  = {{NVIDIA} and Agarwal, Niket and Ali, Arslan and Luo, Ruipu and others},
  journal = {arXiv preprint arXiv:2606.02800},
  year    = {2026},
  url     = {https://arxiv.org/abs/2606.02800}
}`
    },
    {
      id: "valley-2026",
      title: "Valley: Video Assistant with Large Language Model Enhanced Ability",
      authors: "<strong>Ruipu Luo</strong>*, Ziwang Zhao*, Min Yang*, Zheming Yang, Minghui Qiu†, Tao Wang, Zhongyu Wei, Yanhao Wang, Cen Chen",
      venue: "ACM TOMCCAP 2026 · arXiv 2023",
      venueType: "published",
      year: 2026,
      selected: true,
      firstAuthor: true,
      roleBadge: { en: "Co-First Author", zh: "共同一作" },
      categories: ["mllm"],
      primaryUrl: "https://doi.org/10.1145/3796716",
      tldr: {
        en: "An early open-source video-language foundation model featuring dedicated temporal modeling modules, two-phase alignment/instruction tuning, and the Valley-702k & Valley-Instruct-73k datasets.",
        zh: "早期代表性开源视频多模态大语言模型，探索了多种时序建模模块与两阶段对齐微调范式，并开源 Valley-702k 与 Valley-Instruct-73k 视频对话数据集。"
      },
      abstract: "We introduce Valley, a multi-modal foundation model designed to enable enhanced video comprehension and instruction-following capabilities. We construct two datasets, Valley-702k and Valley-instruct-73k, covering multi-shot captions, long video descriptions, action recognition, and causal inference. Adopting ViT-L/14 as the vision encoder, we explore three temporal modeling modules and a two-phase training pipeline to empower LLMs with multifaceted video understanding.",
      links: [
        { type: "paper", label: "ACM TOMCCAP", url: "https://doi.org/10.1145/3796716" },
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2306.07207" },
        { type: "code", label: "Code", url: "https://github.com/RupertLuo/Valley" },
        { type: "project", label: "Project", url: "https://valley-vl.github.io/" },
        { type: "dataset", label: "Dataset", url: "https://huggingface.co/datasets/luoruipu1/Valley-Instruct-65k" }
      ],
      bibtex: `@article{luo2026valley,
  title   = {Valley: Video Assistant with Large Language Model Enhanced Ability},
  author  = {Luo, Ruipu and Zhao, Ziwang and Yang, Min and Yang, Zheming and Qiu, Minghui and Wang, Tao and Wei, Zhongyu and Wang, Yanhao and Chen, Cen},
  journal = {ACM Transactions on Multimedia Computing, Communications and Applications (TOMCCAP)},
  year    = {2026},
  doi     = {10.1145/3796716},
  url     = {https://doi.org/10.1145/3796716}
}`
    },
    {
      id: "vocot-2025",
      title: "VoCoT: Unleashing Visually Grounded Multi-Step Reasoning in Large Multi-Modal Models",
      authors: "Zejun Li*, <strong>Ruipu Luo</strong>*, Jiwen Zhang, Minghui Qiu, Xuanjing Huang, Zhongyu Wei†",
      venue: "NAACL 2025 (Main)",
      venueType: "published",
      year: 2025,
      selected: true,
      firstAuthor: true,
      roleBadge: { en: "Co-First Author", zh: "共同一作" },
      categories: ["reasoning", "mllm"],
      primaryUrl: "https://aclanthology.org/2025.naacl-long.192/",
      tldr: {
        en: "Proposes visually-grounded object-centric Chain-of-Thought reasoning and VolCano-7B, outperforming GPT-4V on complex spatial and compositional reasoning benchmarks (CLEVR, EmbSpatial).",
        zh: "提出视觉锚定、以物体为中心的多步思维链框架 VoCoT 与 7B 模型 VolCano，在 CLEVR、EmbSpatial 等复杂空间与组合推理基准上超越 GPT-4V。"
      },
      abstract: "We propose VoCoT, a multi-step Visually-grounded object-centric Chain-of-Thought reasoning framework tailored for Large Multi-Modal Models. VoCoT builds object-centric reasoning paths with interleaved and visually grounded object representations, bridging the modality gap during long-horizon generation. Combined with curated instruction-tuning data, our 7B VolCano model achieves strong gains across diverse benchmarks and outperforms GPT-4V on complex spatial reasoning tasks such as CLEVR and EmbSpatial.",
      links: [
        { type: "paper", label: "ACL Anthology", url: "https://aclanthology.org/2025.naacl-long.192/" },
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2405.16919" },
        { type: "code", label: "Code", url: "https://github.com/RupertLuo/VoCoT" }
      ],
      bibtex: `@inproceedings{li-etal-2025-vocot,
  title     = {{VoCoT}: Unleashing Visually Grounded Multi-Step Reasoning in Large Multi-Modal Models},
  author    = {Li, Zejun and Luo, Ruipu and Zhang, Jiwen and Qiu, Minghui and Huang, Xuanjing and Wei, Zhongyu},
  booktitle = {Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (NAACL)},
  pages     = {3769--3798},
  year      = {2025},
  publisher = {Association for Computational Linguistics},
  url       = {https://aclanthology.org/2025.naacl-long.192/}
}`
    },
    {
      id: "pts-2025",
      title: "Unleashing Perception-Time Scaling to Multimodal Reasoning Models",
      authors: "Yifan Li, Zhenghao Chen, Ziheng Wu, Kun Zhou, <strong>Ruipu Luo</strong>, Can Zhang, Zhentao He, Yufei Zhan, Wayne Xin Zhao, Minghui Qiu",
      venue: "arXiv 2025",
      venueType: "preprint",
      year: 2025,
      selected: true,
      firstAuthor: false,
      categories: ["reasoning"],
      primaryUrl: "https://arxiv.org/abs/2510.08964",
      tldr: {
        en: "Introduces the DisTANCE visual estimation benchmark and Perception-Time Scaling (PTS) with RL, lifting high-precision visual estimation accuracy from 8.0% to 64.7% and improving out-of-domain reasoning.",
        zh: "提出视觉精细估计基准 DisTANCE 与基于强化学习的感知时扩展（PTS）范式，将高精度感知准确率从 8.0% 提升至 64.7%，并带来跨领域推理收益。"
      },
      abstract: "To examine how inference-time scaling affects visual perception in LVLMs, we introduce DisTANCE, a perception-centric benchmark for visual estimation. Finding that one-shot fast perception limits estimation accuracy, we propose Perception-Time Scaling (PTS), which decomposes complex perception into intermediate tractable sub-problems trained via reinforcement learning. PTS boosts high-precision accuracy on DisTANCE from 8.0% to 64.7% and transfers effectively to real-world perception and reasoning benchmarks.",
      links: [
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2510.08964" }
      ],
      bibtex: `@article{li2025pts,
  title   = {Unleashing Perception-Time Scaling to Multimodal Reasoning Models},
  author  = {Li, Yifan and Chen, Zhenghao and Wu, Ziheng and Zhou, Kun and Luo, Ruipu and Zhang, Can and He, Zhentao and Zhan, Yufei and Zhao, Wayne Xin and Qiu, Minghui},
  journal = {arXiv preprint arXiv:2510.08964},
  year    = {2025},
  url     = {https://arxiv.org/abs/2510.08964}
}`
    },
    {
      id: "gthinker-2025",
      title: "GThinker: Towards General Multimodal Reasoning via Cue-Guided Rethinking",
      authors: "Yufei Zhan, Ziheng Wu, Yousong Zhu, Rongkun Xue, <strong>Ruipu Luo</strong>, Zhenghao Chen, Can Zhang, Yifan Li, Zhentao He, Zheming Yang, Ming Tang, Minghui Qiu, Jinqiao Wang",
      venue: "arXiv 2025",
      venueType: "preprint",
      year: 2025,
      selected: true,
      firstAuthor: false,
      categories: ["reasoning", "mllm"],
      primaryUrl: "https://arxiv.org/abs/2506.01078",
      tldr: {
        en: "Introduces Cue-Rethinking with cold-start + incentive RL and GThinker-11K, achieving 81.5% on M³CoT and surpassing o4-mini on general vision-centric multimodal reasoning.",
        zh: "提出视觉线索引导的反思范式 Cue-Rethinking、两阶段冷启动与激励强化学习及 GThinker-11K 数据集，在 M³CoT 达到 81.5% 并超越 o4-mini。"
      },
      abstract: "Leading multimodal reasoning models rely predominantly on logic- and knowledge-driven slow thinking, often struggling on general vision-centric tasks. We present GThinker, which introduces Cue-Rethinking—grounding inferences in visual cues and iteratively reinterpreting them to resolve inconsistencies—trained via pattern-guided cold start and incentive reinforcement learning on GThinker-11K. GThinker achieves 81.5% on M³CoT and improves general multimodal reasoning while preserving strong math/science reasoning.",
      links: [
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2506.01078" },
        { type: "code", label: "Code", url: "https://github.com/jefferyZhan/GThinker" }
      ],
      bibtex: `@article{zhan2025gthinker,
  title   = {GThinker: Towards General Multimodal Reasoning via Cue-Guided Rethinking},
  author  = {Zhan, Yufei and Wu, Ziheng and Zhu, Yousong and Xue, Rongkun and Luo, Ruipu and Chen, Zhenghao and Zhang, Can and Li, Yifan and He, Zhentao and Yang, Zheming and Tang, Ming and Qiu, Minghui and Wang, Jinqiao},
  journal = {arXiv preprint arXiv:2506.01078},
  year    = {2025},
  url     = {https://arxiv.org/abs/2506.01078}
}`
    },
    {
      id: "valley25-2025",
      title: "Valley2.5 Technical Report",
      authors: "Valley Team, ByteDance (<strong>Ruipu Luo</strong>, et al.)",
      venue: "ByteDance Technical Report 2025",
      venueType: "preprint",
      year: 2025,
      selected: false,
      categories: ["mllm", "reasoning"],
      primaryUrl: "https://raw.githubusercontent.com/bytedance/Valley/refs/heads/main/docs/Valley2_5_Tech_Report.pdf",
      tldr: {
        en: "A fully transparent blueprint for an 8B MLLM integrating Qwen3-8B-Base + Qwen2-VL ViT, model-based data curation, Mixed Preference Optimization (MPO), and GThinker multimodal RL.",
        zh: "完整公开 8B 多模态大模型构建蓝图：结合 Qwen3-8B-Base 与 Qwen2-VL ViT、模型驱动数据筛选、混合偏好优化（MPO）与 GThinker 多模态强化学习。"
      },
      abstract: "We introduce Valley2.5, a high-performance 8B multimodal large language model accompanied by a transparent construction blueprint. Valley2.5 pairs quantitative backbone selection (Qwen3-8B-Base with Qwen2-VL ViT) and model-based data curation with a four-stage post-training pipeline combining Mixed Preference Optimization (MPO) and GThinker-based multimodal reinforcement learning.",
      links: [
        { type: "pdf", label: "Tech Report", url: "https://raw.githubusercontent.com/bytedance/Valley/refs/heads/main/docs/Valley2_5_Tech_Report.pdf" },
        { type: "code", label: "Code", url: "https://github.com/bytedance/Valley" }
      ],
      bibtex: `@techreport{bytedance2025valley25,
  title       = {Valley2.5 Technical Report},
  author      = {{Valley Team, ByteDance} and Luo, Ruipu and others},
  institution = {ByteDance Group},
  year        = {2025},
  url         = {https://github.com/bytedance/Valley}
}`
    },
    {
      id: "valley2-2025",
      title: "Valley2: Exploring Multimodal Models with Scalable Vision-Language Design",
      authors: "Ziheng Wu, Zhenghao Chen, <strong>Ruipu Luo</strong>, Can Zhang, Yuan Gao, Zhentao He, Xian Wang, Haoran Lin, Minghui Qiu",
      venue: "arXiv 2025",
      venueType: "preprint",
      year: 2025,
      selected: true,
      firstAuthor: false,
      categories: ["mllm"],
      primaryUrl: "https://arxiv.org/abs/2501.05901",
      tldr: {
        en: "Scalable vision-language model achieving SOTA on e-commerce benchmarks (79.66 vs. 72.76) and ranking #2 on OpenCompass among sub-10B models (67.4 avg).",
        zh: "可扩展视觉语言模型架构，在电商多模态基准大幅领先同尺寸开源模型（79.66 vs. 72.76），并在 OpenCompass 10B 以下榜单排名第二（均分 67.4）。"
      },
      abstract: "We introduce Valley2, a scalable multimodal large language model engineered to elevate general visual understanding while extending practical capabilities across e-commerce and short-video domains. Valley2 achieves SOTA on e-commerce benchmarks (79.66 vs. 72.76 for comparable open-source models) and ranks second on the OpenCompass leaderboard among models under 10B parameters with an average score of 67.4.",
      links: [
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2501.05901" },
        { type: "code", label: "Code", url: "https://github.com/bytedance/Valley" },
        { type: "model", label: "Model", url: "https://huggingface.co/bytedance-research/Valley-Eagle-7B" }
      ],
      bibtex: `@article{wu2025valley2,
  title   = {Valley2: Exploring Multimodal Models with Scalable Vision-Language Design},
  author  = {Wu, Ziheng and Chen, Zhenghao and Luo, Ruipu and Zhang, Can and Gao, Yuan and He, Zhentao and Wang, Xian and Lin, Haoran and Qiu, Minghui},
  journal = {arXiv preprint arXiv:2501.05901},
  year    = {2025},
  url     = {https://arxiv.org/abs/2501.05901}
}`
    },
    {
      id: "delan-2024",
      title: "DELAN: Dual-Level Alignment for Vision-and-Language Navigation by Cross-Modal Contrastive Learning",
      authors: "Mengfei Du*, Binhao Wu*, Jiwen Zhang, Zhihao Fan, Zejun Li, <strong>Ruipu Luo</strong>, Xuanjing Huang, Zhongyu Wei†",
      venue: "LREC-COLING 2024",
      venueType: "published",
      year: 2024,
      selected: false,
      firstAuthor: false,
      categories: ["embodied"],
      primaryUrl: "https://aclanthology.org/2024.lrec-main.411/",
      tldr: {
        en: "Plug-and-play pre-fusion dual-level alignment (instruction–history & landmark–observation) via contrastive learning, improving VLN agents across R2R, R4R, RxR, and CVDN.",
        zh: "提出融合前双层级跨模态对比对齐框架 DELAN（指令-历史与地标-观测），可无缝集成至主流视觉语言导航模型，在 R2R/R4R/RxR/CVDN 上全面提点。"
      },
      abstract: "We propose DELAN (Dual-levEL AligNment), a self-supervised cross-modal contrastive learning framework that aligns navigation modalities prior to cross-modal fusion across two semantic granularities: instruction–history alignment and landmark–observation alignment. DELAN integrates seamlessly with existing VLN architectures and consistently improves navigation performance across R2R, R4R, RxR, and CVDN.",
      links: [
        { type: "paper", label: "ACL Anthology", url: "https://aclanthology.org/2024.lrec-main.411/" },
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2404.01994" }
      ],
      bibtex: `@inproceedings{du-etal-2024-delan,
  title     = {{DELAN}: Dual-Level Alignment for Vision-and-Language Navigation by Cross-Modal Contrastive Learning},
  author    = {Du, Mengfei and Wu, Binhao and Zhang, Jiwen and Fan, Zhihao and Li, Zejun and Luo, Ruipu and Huang, Xuanjing and Wei, Zhongyu},
  booktitle = {Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024)},
  pages     = {4605--4616},
  year      = {2024},
  url       = {https://aclanthology.org/2024.lrec-main.411/}
}`
    },
    {
      id: "unit-transformer-2023",
      title: "Breaking Down the Task: A Unit-Grained Hybrid Training Framework for Vision and Language Decision Making",
      authors: "<strong>Ruipu Luo</strong>, Jiwen Zhang, Zhongyu Wei†",
      venue: "arXiv 2023",
      venueType: "preprint",
      year: 2023,
      selected: false,
      firstAuthor: true,
      roleBadge: { en: "First Author", zh: "第一作者" },
      categories: ["embodied"],
      primaryUrl: "https://arxiv.org/abs/2307.08016",
      tldr: {
        en: "Decomposes long-horizon embodied episodes into navigation + interaction units with a recurrent Unit-Transformer, mitigating exposure bias and outperforming SOTA on TEACH.",
        zh: "将长程具身任务拆分为“导航+交互”细粒度单元，结合循环式 Unit-Transformer 与混合训练框架缓解暴露偏差，在 TEACH 基准全面超越 SOTA。"
      },
      abstract: "Vision-and-language decision making requires embodied agents to follow compositional human instructions over long action horizons. We observe that episodes naturally decompose into fine-grained units consisting of a navigation phase and an interaction phase. We propose a model-agnostic hybrid training framework for active unit-level exploration alongside a Unit-Transformer (UT) with recurrent cross-modal memory, outperforming prior SOTA across all metrics on the TEACH benchmark.",
      links: [
        { type: "arxiv", label: "arXiv", url: "https://arxiv.org/abs/2307.08016" }
      ],
      bibtex: `@article{luo2023breaking,
  title   = {Breaking Down the Task: A Unit-Grained Hybrid Training Framework for Vision and Language Decision Making},
  author  = {Luo, Ruipu and Zhang, Jiwen and Wei, Zhongyu},
  journal = {arXiv preprint arXiv:2307.08016},
  year    = {2023},
  url     = {https://arxiv.org/abs/2307.08016}
}`
    },
    {
      id: "opdiag-2021",
      title: "Operation Diagnosis on Procedure Graph: The Task and Dataset",
      authors: "<strong>Ruipu Luo</strong>, Qi Zhu, Qin Chen†, Siyuan Wang, Zhongyu Wei†, Weijian Sun, Shuang Tang",
      venue: "CIKM 2021",
      venueType: "published",
      year: 2021,
      selected: false,
      firstAuthor: true,
      roleBadge: { en: "First Author", zh: "第一作者" },
      categories: ["embodied"],
      primaryUrl: "https://doi.org/10.1145/3459637.3482157",
      tldr: {
        en: "Formulates technical operation diagnosis over procedure graphs (error node detection & correction), introducing the first crowdsourced benchmark and a knowledge-enhanced Transformer.",
        zh: "首次将工业操作问答建模为流程知识图谱上的错误节点检测与修正任务，构建基准数据集并提出融合外部知识与上下文的 Transformer 诊断模型。"
      },
      abstract: "We represent technical operation queries as procedure graphs and formulate operation diagnosis as two sub-tasks: error node detection and correction. We construct the first crowdsourced benchmark derived from product operation manuals and propose a Transformer-based architecture that integrates a global procedure knowledge graph with local query context.",
      links: [
        { type: "paper", label: "ACM DL", url: "https://doi.org/10.1145/3459637.3482157" },
        { type: "pdf", label: "PDF", url: "http://www.fudan-disc.com/resource/public/publication/46/CIKM2021_camera_v.pdf" },
        { type: "code", label: "Code", url: "https://github.com/RupertLuo/operation_diagnosis" }
      ],
      bibtex: `@inproceedings{luo2021operation,
  title     = {Operation Diagnosis on Procedure Graph: The Task and Dataset},
  author    = {Luo, Ruipu and Zhu, Qi and Chen, Qin and Wang, Siyuan and Wei, Zhongyu and Sun, Weijian and Tang, Shuang},
  booktitle = {Proceedings of the 30th ACM International Conference on Information and Knowledge Management (CIKM '21)},
  pages     = {3288--3292},
  year      = {2021},
  publisher = {ACM},
  doi       = {10.1145/3459637.3482157}
}`
    }
  ],

  experience: [
    {
      period: "2026 – Present",
      role: { en: "Researcher", zh: "研究员" },
      org: { en: "NVIDIA · Cosmos Lab", zh: "NVIDIA · Cosmos Lab" },
      desc: {
        en: "Working on omnimodal World Foundation Models (Cosmos 3) for Physical AI, focusing on reasoner pre-training data and large-scale multimodal pre-training.",
        zh: "从事面向物理世界智能（Physical AI）的全模态世界基础模型（Cosmos 3）研发，负责 Reasoner 预训练数据与大规模多模态预训练。"
      }
    },
    {
      period: "2023 – 2026",
      role: { en: "Multimodal AI Researcher", zh: "多模态算法研究员" },
      org: { en: "ByteDance", zh: "字节跳动（ByteDance）" },
      desc: {
        en: "Led and co-developed the Valley series of multimodal foundation models (Valley, Valley2, Valley2.5) and multimodal reasoning research (VoCoT, GThinker, Perception-Time Scaling).",
        zh: "发起并核心研发 Valley 系列多模态大模型（Valley / Valley2 / Valley2.5），并推进 VoCoT、GThinker、Perception-Time Scaling 等多模态推理与强化学习研究。"
      }
    },
    {
      period: "2021 – 2024",
      role: { en: "M.S. in Data Science", zh: "数据科学 硕士" },
      org: { en: "Fudan University · School of Data Science (Fudan DISC Lab)", zh: "复旦大学 · 大数据学院（Fudan DISC 实验室）" },
      desc: {
        en: "Advised by Prof. Zhongyu Wei. Research focused on multimodal large language models, embodied vision-and-language decision making, and structured knowledge reasoning.",
        zh: "师从魏忠钰教授，研究方向为多模态大语言模型、具身视觉语言决策与结构化知识推理。"
      }
    },
    {
      period: "2016 – 2021",
      role: { en: "B.S. in Data Science", zh: "数据科学 学士" },
      org: { en: "Fudan University · School of Data Science", zh: "复旦大学 · 大数据学院" },
      desc: {
        en: "Undergraduate training in statistical machine learning, natural language processing, and data science.",
        zh: "主修统计机器学习、自然语言处理与数据科学基础课程，并参与 Fudan DISC 实验室本科科研。"
      }
    }
  ],

  opensource: [
    {
      name: "nvidia/cosmos",
      url: "https://github.com/nvidia/cosmos",
      meta: "Cosmos 3 · Physical AI",
      desc: {
        en: "Open-weight omnimodal World Foundation Models, code, and benchmarks for Physical AI (language, image, video, audio, and action).",
        zh: "面向物理世界智能的开源全模态世界基础模型平台，统一支持语言、图像、视频、音频与动作模态。"
      },
      tags: ["World Models", "Physical AI", "MoT"]
    },
    {
      name: "RupertLuo/Valley",
      url: "https://github.com/RupertLuo/Valley",
      meta: "★ 230+ · Video MLLM",
      desc: {
        en: "Official repository for Valley (ACM TOMCCAP) and gateway to Valley 2 / Valley 2.5 open-source multimodal models and video instruction datasets.",
        zh: "Valley（ACM TOMCCAP）官方开源代码与视频指令数据集仓库，并持续演进至 Valley 2 / 2.5 系列。"
      },
      tags: ["PyTorch", "Video LLM", "Dataset"]
    },
    {
      name: "RupertLuo/VoCoT",
      url: "https://github.com/RupertLuo/VoCoT",
      meta: "★ 79 · NAACL 2025",
      desc: {
        en: "Code, models (VolCano-7B), and datasets for visually grounded object-centric multi-step chain-of-thought reasoning in LMMs.",
        zh: "NAACL 2025 论文 VoCoT 官方代码、VolCano-7B 权重与视觉锚定多步思维链数据集。"
      },
      tags: ["Multimodal CoT", "Grounding", "NAACL'25"]
    },
    {
      name: "bytedance/Valley",
      url: "https://github.com/bytedance/Valley",
      meta: "Valley 2 & 2.5",
      desc: {
        en: "Scalable multimodal foundation models (Valley2 & Valley2.5) with transparent training recipes, MPO alignment, and GThinker multimodal RL.",
        zh: "字节跳动开源可扩展多模态大模型 Valley2 / Valley2.5，提供完整训练配方、MPO 对齐与多模态 RL 流程。"
      },
      tags: ["MLLM", "MPO", "Multimodal RL"]
    }
  ]
};
