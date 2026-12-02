import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight, BookOpen,
  BrainCircuit, ChevronDown, Cloud, Code2, Copy, GraduationCap,
  Mail, MapPin, Menu, Search, ShieldCheck, X,
} from "lucide-react";

type IconType = ComponentType<{ size?: number; className?: string }>;

type SkillGroup = {
  title: string;
  icon: IconType;
  items: string[];
};

type ProjectCategory = "Software" | "AI security" | "Healthcare & research";

type Project = {
  title: string;
  subtitle: string;
  date?: string;
  description: string;
  impact: string;
  tech: string[];
  github?: string;
  paper?: string;
  live?: string;
  category: ProjectCategory;
  image: { src: string; alt: string };
};

type Publication = {
  title: string;
  venue: string;
  description: string;
  link: string;
  alternateVersion?: { label: string; url: string };
};

type Experience = {
  role: string;
  org: string;
  date: string;
  location?: string;
  points: string[];
  links?: {
    label: string;
    url: string;
  }[];
};

const profile = {
  name: "Arash Vashagh",
  location: "Fredericton, NB, Canada",
  email: "arash.vashagh@gmail.com",
  linkedin: "https://www.linkedin.com/in/arash-vashagh-23084923a/",
  github: "https://github.com/arashVsh",
  resumeUrl: "/Arash Vashagh - Resume.pdf",
  graduationDate: "Dec 2026",
  googleScholar: "https://scholar.google.com/citations?user=yOVk_hcAAAAJ&hl=en",
  orcid: "https://orcid.org/0009-0001-4006-6683",
  openingLine: "A stuck campus door. A suspicious link. Dinner from a local restaurant.",
  shortBio: "I’ve built tools for all three, including a local delivery platform I designed as a startup CTO.",
};

const ondiwayUrl = "https://ondiway.com/";
const learningToVerifyTitle = "Learning to Verify: Signature-Guided Training for Adaptive Adversarial Detection";
const learningToVerifyPaper = "https://arxiv.org/abs/2611.25271";
const chronosAttackPaper = "https://arxiv.org/abs/2609.27857";

const skills: SkillGroup[] = [
  {
    title: "Machine Learning & Agentic AI",
    icon: BrainCircuit,
    items: [
      "PyTorch",
      "Scikit-learn",
      "NLP",
      "RAG/LLMOps",
      "Agentic AI",
      "LLM Agents",
      "Reinforcement Learning",
      "OpenAI API",
      "Signal Processing",
      "Biomedical Research",
    ],
  },
  {
    title: "AI Security",
    icon: ShieldCheck,
    items: [
      "Adversarial Machine Learning",
      "Evasion Attacks",
      "Adversarial Detection",
      "Robustness Evaluation",
      "Phishing Detection",
      "Trustworthy AI",
      "LLM Agent Security",
      "Vision-Language Model Security",
      "Security Evaluation",
    ],
  },
  {
    title: "Software & Web Development",
    icon: Code2,
    items: [
      "Python",
      "Java",
      "Kotlin",
      "C++",
      "JavaScript",
      "React",
      "Django",
      "HTML/CSS",
      "FastAPI",
      "Flask",
      "REST APIs",
      "SQL/SQLite",
      "Full-Stack Development",
      "User Interface Design",
      "Database Management",
    ],
  },
  {
    title: "Cloud, Apps & Tools",
    icon: Cloud,
    items: [
      "Streamlit",
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Docker",
      "Gunicorn",
      "WhiteNoise",
      "Git/GitHub",
      "Jupyter",
      "MLflow",
    ],
  },
];

const projects: Project[] = [
  {
    title: "ProblemPatch",
    subtitle: "Campus Issue Reporting and Facilities Management",
    date: "Sep 2026 - Oct 2026",
    description:
      "A full-stack web platform for reporting campus facility problems, exploring reported issues on an interactive map, and following updates.",
    impact:
      "Created a dedicated facilities dashboard for managing reports and coordinating responses, with an emphasis on accessible interfaces and clear communication between campus users and staff.",
    tech: ["Full-Stack Development", "User Interface Design", "Database Management"],
    live: "https://problempatch.com/",
    category: "Software",
    image: { src: "/projects/problempatch-cover.webp", alt: "A visitor standing outside a malfunctioning campus door." },
  },
  {
    title: "Ondiway",
    subtitle: "Local Commerce and Food Delivery Platform",
    date: "Jul 2026 - Present",
    description:
      "A local commerce platform with a public preview for discovering nearby restaurants and businesses.",
    impact:
      "Independently designed and built the full-stack platform, including the frontend, database, and REST APIs.",
    tech: ["Django", "PostgreSQL", "JavaScript", "REST APIs"],
    live: ondiwayUrl,
    category: "Software",
    image: { src: "/projects/ondiway-cover.webp", alt: "The Ondiway logo surrounded by icons for local shops, food, and delivery." },
  },
  {
    title: "PhishGuard",
    subtitle: "Phishing URL Detection App",
    description:
      "A mobile security app that helps users check suspicious links with validation, DNS lookup, SSL checks, and ML prediction.",
    impact: "Built the Android client, backend API, detection logic, and confidence-based feedback flow.",
    tech: ["Kotlin", "Python", "Flask", "Scikit-learn", "Retrofit"],
    github: "https://github.com/arashVsh/PhishGuard",
    category: "AI security",
    image: { src: "/projects/phishguard.webp", alt: "A phone displaying a blue shield and a chain-link symbol." },
  },
  {
    title: "PaperWise AI",
    subtitle: "Deployed Research Paper RAG / LLMOps App",
    date: "Jun 2026 - Present",
    description:
      "A deployed research assistant for uploading PDF papers, asking questions with citation-based answers, generating structured summaries, comparing papers, identifying possible reviewer concerns, and exporting PDF notes.",
    impact:
      "Implemented PDF text extraction and chunking, TF-IDF retrieval, optional OpenAI API answer generation, offline retrieval mode, citation display, and PDF export.",
    tech: ["Python", "NLP", "Streamlit", "Scikit-learn", "OpenAI API", "pypdf", "ReportLab"],
    github: "https://github.com/arashVsh/research-paper-ragops",
    live: "https://paperwise-ai.streamlit.app/",
    category: "Software",
    image: { src: "/projects/paperwise.webp", alt: "A magnifying glass and a blue bookmark on a stack of paper." },
  },
  {
    title: "My Sister's Portfolio",
    subtitle: "Full-Stack Personal Portfolio Website",
    description:
      "A responsive portfolio website I designed and developed for my amazing sister to present her academic background, biomedical research, science education, artwork, violin performances, awards, and competitive swimming achievements.",
    impact:
      "Built and deployed a production-ready Django website with responsive layouts, sticky navigation, an artwork gallery with image previews, locally hosted performance videos, downloadable résumé support, static asset delivery, and environment-based production configuration.",
    tech: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "WhiteNoise",
      "Gunicorn",
      "Responsive Web Design",
    ],
    github: "https://github.com/arashVsh/my-sister-portfolio",
    live: "https://my-sister-portfolio.vercel.app/",
    category: "Software",
    image: { src: "/projects/sister-portfolio.webp", alt: "A colorful painted portrait from the portfolio’s art gallery." },
  },
  {
    title: "AttackBench",
    subtitle: "Adversarial Attack Visualization Tool",
    description:
      "A hands-on desktop tool that lets users generate adversarial attacks and immediately see how model predictions change.",
    impact: "Connected a JavaFX interface to a Python/PyTorch backend through FastAPI, turning ML experiments into an interactive app.",
    tech: ["Java", "JavaFX", "Python", "PyTorch", "FastAPI"],
    github: "https://github.com/arashVsh/AttackBench---Scripts",
    category: "AI security",
    image: { src: "/projects/attackbench.webp", alt: "Three sample tiles from AttackBench showing a handwritten digit and its comparison images." },
  },
  {
    title: "ConformalShift",
    subtitle: "Targeted Event Reordering Against Adaptive ECG Monitoring",
    description:
      "A healthcare AI security project showing that adaptive ECG monitoring systems can be attacked by changing only the order in which they receive authentic feedback from doctors.",
    impact:
      "Developed and evaluated an event-reordering attack that reduces the detection of important abnormal heartbeats without modifying ECG signals, heartbeat labels, model predictions, or doctors' feedback",
    tech: [
      "Python",
      "Scikit-learn",
      "Adaptive Conformal Prediction",
      "Adversarial Machine Learning",
      "ECG Analysis",
      "Healthcare AI",
      "Signal Processing",
    ],
    github: "https://github.com/arashVsh/ConformalShift-adversarial-ecg",
    paper: "https://arxiv.org/abs/2608.03628",
    category: "Healthcare & research",
    image: { src: "/projects/conformalshift.webp", alt: "A stylized ECG waveform above two offset sheets of glass." },
  },
  {
    title: "Enhanced Atrial Fibrillation Detection with Diffusion Models",
    subtitle: "IEEE ICCKE 2023 · Medical AI and Generative Modeling",
    description:
      "A medical AI research project that improved atrial fibrillation detection from single-lead ECG signals using Poincaré plot representations and diffusion-model-based data augmentation.",
    impact:
      "Converted ECG-derived R-R interval dynamics into 2D Poincaré images, generated synthetic atrial fibrillation samples with a denoising diffusion model, trained a CNN classifier, and compared diffusion-based augmentation with GAN-based augmentation using sample-quality and downstream classification results. Published at IEEE ICCKE 2023.",
    tech: [
      "Python",
      "PyTorch",
      "Diffusion Models",
      "Convolutional Neural Networks",
      "Signal Processing",
      "Biomedical Research",
    ],
    github: "https://github.com/arashVsh/Atrial_Fibrillation_Detection_Using_Diffusion_Models",
    paper: "https://ieeexplore.ieee.org/abstract/document/10326310",
    category: "Healthcare & research",
    image: { src: "/projects/af-diffusion.webp", alt: "A stylized heartbeat surrounded by a swirl of blue particles." },
  },
  {
    title: "Atrial Fibrillation Detection with GAN-Based Data Augmentation",
    subtitle: "IEEE ICEE 2023 · ECG Classification and Generative AI",
    description:
      "A deep learning project for detecting atrial fibrillation from single-lead ECG signals while addressing class imbalance through GAN-based data augmentation.",
    impact:
      "Transformed ECG-derived R-R interval patterns into 2D Poincaré recurrence plots, generated additional atrial fibrillation samples with a generative adversarial network, and trained a five-layer CNN evaluated through four-fold cross-validation. Published at IEEE ICEE 2023.",
    tech: [
      "Python",
      "Generative Adversarial Networks",
      "Convolutional Neural Networks",
      "Signal Processing",
      "Biomedical Research",
      "Data Augmentation",
    ],
    github: "https://github.com/arashVsh/Atrial_Fibrillation_Detection_Using_GAN_Based_Augmentation",
    paper: "https://ieeexplore.ieee.org/abstract/document/10334666",
    category: "Healthcare & research",
    image: { src: "/projects/af-gan.webp", alt: "A cropped Poincaré recurrence plot from the project." },
  },
  {
    title: "PromptShield",
    subtitle: "SPRAD · Detecting Adversarial Images from Image–Text Responses",
    description:
      "The Semantic Prompt-Response Anomaly Detector (SPRAD) flags adversarial images by analyzing how a frozen CLIP-style model matches each image to a fixed set of text prompts.",
    impact:
      "Co-developed a lightweight multilayer perceptron that combines prompt-graph features, deviations from clean images, and response stability under mild image transformations. Evaluated on CIFAR-10, STL-10, and Tiny-ImageNet across three model backbones, including tests on attacks held out from training.",
    tech: ["Python", "PyTorch", "OpenCLIP", "Vision-Language Models", "Anomaly Detection"],
    github: "https://github.com/arashVsh/Adversarial_VLM",
    category: "AI security",
    image: { src: "/projects/promptshield.webp", alt: "A mountain image beside translucent panes and a constellation of response points." },
  },
  {
    title: "ChronosAttack",
    subtitle: "Adversarial Tool Scheduling Attacks on LLM Agents",
    description:
      "An AI security project studying whether LLM-agent decisions can be changed by altering only the timing and order of authentic tool responses, without modifying their content.",
    impact:
      "Developed a delay-only scheduling attack and evaluated it across GPT-5.6 Sol, Gemini 3.6 Flash, DeepSeek V4 Flash, and Claude Sonnet 4.6 in stateful and stateless settings. The experiments found strong but model-dependent order sensitivity, including large decision shifts from small scheduling changes, and evaluated synchronization and order-consistency defenses.",
    tech: [
      "Python",
      "Large Language Models",
      "LLM Agents",
      "Adversarial Machine Learning",
      "AI Security",
      "Robustness Evaluation",
      "Asynchronous Systems",
    ],
    github: "https://github.com/arashVsh/ChronosAttack",
    paper: chronosAttackPaper,
    category: "AI security",
    image: { src: "/projects/chronosattack.webp", alt: "Three glass markers on a track next to a clock." },
  },
  {
    title: "Learning to Verify",
    subtitle: "Adversarial Example Detection · IEEE SSCI 2027 (accepted)",
    date: "Nov 2026",
    description:
      "A machine learning defense that pairs a fixed image classifier with a separate verifier that checks its predictions.",
    impact:
      "Co-developed the verifier and evaluated its ability to detect adversarial inputs while preserving accuracy on clean images.",
    tech: ["Python", "PyTorch", "Knowledge Distillation", "Robustness Evaluation"],
    github: "https://github.com/arashVsh/learning-to-verify-ssci-2027",
    paper: learningToVerifyPaper,
    category: "AI security",
    image: { src: "/projects/learning-to-verify.webp", alt: "Two glass lenses examining the same beam of light." },
  },
  {
    title: "CohortHijack",
    subtitle: "Robustness of Single-Cell Annotation to Companion Cell Removal",
    description:
      "A robustness project studying whether cohort-dependent single-cell annotation can be manipulated by removing selected companion cells while leaving the target cell, trained model, and base prediction unchanged.",
    impact:
      "Developed random, structured, greedy, multi-start, and beam-search removal strategies across PBMC3K and Paul15, with mechanism ablations and CellTypist validation. The strongest multi-start attack changed 24.33% of linear-SVM targets while successful attacks required only small cohort removals and kept collateral changes low in the controlled pipeline.",
    tech: [
      "Python",
      "Scanpy",
      "CellTypist",
      "Scikit-learn",
      "Single-Cell RNA Sequencing",
      "Adversarial Machine Learning",
      "Robustness Evaluation",
      "Search Algorithms",
    ],
    github: "https://github.com/arashVsh/CohortHijack",
    paper: "https://arxiv.org/abs/2608.05900",
    category: "Healthcare & research",
    image: { src: "/projects/cohorthijack.webp", alt: "A highlighted cell within a small cluster of translucent cells." },
  },
  {
    title: "EvasionRL",
    subtitle: "Real-Time Evasion Attacks on Reinforcement Learning Agents",
    description:
      "A deployed Streamlit app that demonstrates test-time evasion attacks against a trained DQN-controlled MountainCar agent by perturbing the robot's observations.",
    impact:
      "Built a full DRL security demo with clean-vs-attacked rollouts, FGSM/PGD/random observation attacks, custom cloud-safe visualization, browser-side playback, and final attack summaries for user interpretation.",
    tech: [
      "Python",
      "PyTorch",
      "Stable-Baselines3",
      "Gymnasium",
      "Streamlit",
      "NumPy",
      "PIL",
      "Adversarial ML",
      "Deep Reinforcement Learning",
    ],
    github: "https://github.com/arashVsh/EvasionRL",
    live: "https://arashvsh-evasionrl-app-najahp.streamlit.app/",
    category: "AI security",
    image: { src: "/projects/evasionrl.webp", alt: "A small cart on a U-shaped track with two paths tracing the slope." },
  },
];



const gbvPublication: Publication = {
  title: "Gender-Based Violence and Artificial Intelligence: An Interdisciplinary Survey with a Focus on Iran and Persian NLP",
  venue: "Preprints.org preprint · November 2026",
  description:
    "Examines how gender-based violence in Iran is reported, documented, and represented in Persian-language datasets. Proposes ways to preserve context and uncertainty when evaluating NLP systems.",
  link: "https://www.preprints.org/manuscript/202611.2643",
};

const publications: Publication[] = [
  gbvPublication,
  {
    title: learningToVerifyTitle,
    venue: "Accepted at IEEE SSCI 2027 · arXiv preprint, November 2026",
    description:
      "Co-authored with Roozbeh Razavi-Far. The study evaluates a separate verifier trained to detect adversarial inputs to a fixed classifier and measures its accuracy on clean images.",
    link: learningToVerifyPaper,
  },
  {
    title: "Evaluating Security Claims in LLM Systems: A Survey of Adversarial Attacks and Defenses",
    venue: "Preprints.org preprint · October 2026",
    description:
      "Surveys attacks and defenses in LLM systems and proposes a framework for judging what security claims an evaluation actually supports across models, retrieval, agents, tools, privacy, and serving infrastructure.",
    link: "https://www.preprints.org/manuscript/202610.1007",
  },
  {
    title: "Detecting Adversarial Images through Response Profiles of Vision-Language Models",
    venue: "arXiv preprint · October 2026",
    description:
      "Uses semantic response profiles to detect adversarial images across attacks while keeping the underlying vision-language model fixed.",
    link: "https://arxiv.org/abs/2610.10436",
  },
  {
    title: "GraphRectify: Graph-Based Transfer of Adversarial Example Detectors Across Neural Networks",
    venue: "arXiv preprint · October 2026",
    description:
      "Transfers an adversarial example detector across neural network backbones by adapting intermediate representations to a reusable graph detector.",
    link: "https://arxiv.org/abs/2610.10423",
  },
  {
    title: "ChronosAttack: Adversarial Tool Scheduling Attacks on LLM Agents",
    venue: "arXiv preprint · 2026",
    description:
      "Studies how the delivery order of authentic tool responses can change decisions in tool-using LLM agents. The Research Square revision is co-authored with Masih Moafi.",
    link: chronosAttackPaper,
    alternateVersion: {
      label: "Research Square revision · October 2026",
      url: "https://doi.org/10.21203/rs.3.rs-10854515/v2",
    },
  },
  {
    title: "CohortHijack: Robustness of Single-Cell Annotation to Companion Cell Removal",
    venue: "arXiv preprint · August 2026",
    description:
      "Introduces a target-preserving robustness audit for cohort-dependent single-cell annotation. CohortHijack removes selected non-target companion cells while keeping the target expression profile, trained classifier, and base prediction unchanged, and evaluates structured removal, search-based attacks, mechanism ablations, and CellTypist majority voting.",
    link: "https://arxiv.org/abs/2608.05900",
  },
  {
    title: "ConformalShift: Targeted Event Reordering Against Adaptive ECG Monitoring",
    venue: "arXiv preprint · August 2026",
    description:
      "Introduces an attack against adaptive ECG monitoring systems that changes only the order in which authentic feedback from doctors is received. The attack does not modify ECG signals, heartbeat labels, model predictions, doctor feedback, or the set of feedback items, but can still reduce the detection of important abnormal heartbeats.",
    link: "https://arxiv.org/abs/2608.03628",
  },
  {
    title: "Defense Against Adversarial Attacks: Foundations, Strategies, and Future Directions",
    venue: "Preprints.org · July 2026",
    description:
      "A comprehensive survey of defense strategies in adversarial machine learning. The paper introduces a defense model and organizes existing approaches into eight categories: training based, architecture based, uncertainty based, detection based, optimization based, transformation based, information theoretic, and hybrid defenses. It also analyzes their vulnerabilities, practical limitations, and applicability across the machine learning lifecycle.",
    link: "https://www.preprints.org/manuscript/202607.1022",
  },
  {
    title: "Recent Advances in Adversarial Attacks on Model Utility, Privacy, and Explainability: A Comprehensive Survey",
    venue: "TechRxiv preprint · March 2026",
    description:
      "First-author survey proposing a unified multidimensional threat model for utility-harmed, privacy-harmed, and explainability-harmed attacks across the ML lifecycle.",
    link: "https://www.techrxiv.org/doi/full/10.36227/techrxiv.177272853.30003431/v1",
  },
  {
    title: "Enhanced Atrial Fibrillation (AF) Detection via Data Augmentation with Diffusion Model",
    venue: "IEEE ICCKE 2023 · November 2023",
    description: "Uses Poincaré plot representations and diffusion-model data augmentation for atrial fibrillation detection from ECG signals.",
    link: "https://ieeexplore.ieee.org/abstract/document/10326310",
  },
  {
    title: "Atrial Fibrillation (AF) Detection Using Deep Learning with GAN-based Data Augmentation",
    venue: "IEEE ICEE 2023 · May 2023",
    description: "Combines Poincaré recurrence plots, GAN-based data augmentation, and a CNN for atrial fibrillation classification from ECG signals.",
    link: "https://ieeexplore.ieee.org/abstract/document/10334666",
  },

];



const experiences: Experience[] = [
  {
    role: "Chief Technology Officer (CTO)",
    org: "Ondiway",
    date: "Jul 2026 - Present",
    location: "Fredericton, New Brunswick, Canada · Hybrid, part-time",
    points: [
      "Lead technical direction and product development as a member of the founding team.",
      "Independently designed and built the food delivery platform using Django, PostgreSQL, JavaScript, and REST APIs.",
    ],
    links: [{ label: "Ondiway site", url: ondiwayUrl }],
  },
  {
    role: "Graduate Research Assistant / Team Lead",
    org: "University of New Brunswick & Trustworthy and Secure AI Lab",
    date: "Sep 2024 - Dec 2026",
    location: "Fredericton, New Brunswick, Canada",
    points: [
      "Conducting MSc thesis research in adversarial machine learning, focusing on attacks, detection, robustness, and trustworthy AI.",
      "Developed ChronosAttack, a delay-only tool-scheduling attack showing that the order of authentic tool responses can change LLM-agent decisions across multiple model families.",
      "Co-authored a survey on adversarial attacks and another survey on defense mechanisms.",
      "Co-authored Learning to Verify, a study on adapting adversarial-input detection to a separate verifier, accepted at IEEE SSCI 2027.",
      "Developed adversarial image detection and detector-transfer methods described in two October 2026 arXiv preprints.",
      "Develop an adversarial attack on multimodal fusion models, with manuscript in progress.",
      "Co-authored CohortHijack, a study showing that an AI system can change how it labels a cell when some surrounding cells are removed, even though the cell itself is unchanged.",
      "Co-authored ConformalShift, a study showing that an ECG monitoring system can miss important abnormal heartbeats when genuine doctor feedback is received in a different order.",
      "Coordinate graduate student work and manage TSAI Lab updates and educational content.",
    ],

    links: [
      {
        label: "Adversarial Attacks Survey",
        url: "https://www.techrxiv.org/doi/full/10.36227/techrxiv.177272853.30003431/v1",
      },
      {
        label: "Defense Mechanisms Survey",
        url: "https://www.preprints.org/manuscript/202607.1022",
      },
      {
        label: "ChronosAttack Preprint",
        url: chronosAttackPaper,
      },
      {
        label: "Learning to Verify Preprint",
        url: learningToVerifyPaper,
      },
      {
        label: "ChronosAttack GitHub",
        url: "https://github.com/arashVsh/ChronosAttack",
      },
      {
        label: "CohortHijack Publication",
        url: "https://arxiv.org/abs/2608.05900",
      },
      {
        label: "CohortHijack GitHub",
        url: "https://github.com/arashVsh/CohortHijack",
      },
      {
        label: "ConformalShift Publication",
        url: "https://arxiv.org/abs/2608.03628",
      },
      {
        label: "LLM Security Survey",
        url: "https://www.preprints.org/manuscript/202610.1007",
      },
      {
        label: "TSAI Lab LinkedIn",
        url: "https://www.linkedin.com/company/trustworthy-and-secure-ai-tsai-lab/?viewAsMember=true",
      },
    ],

  },
  {
    role: "Graduate Teaching Assistant",
    org: "University of New Brunswick",
    date: "Jan 2025 - Dec 2026",
    location: "Fredericton, New Brunswick, Canada",
    points: [
      "Supported Data Communication and Network Modeling (Fall 2025 and Fall 2026), Software Engineering (Winter 2026), and Data Science for Big Data Analytics.",
      "Helped students with Java, Python, programming concepts, debugging, and technical problem solving.",
      "Supported lab sessions, graded coursework, and invigilated exams.",
    ],
  },
  {
    role: "Conference Reviewer",
    org: "International conferences",
    date: "Jul 2024 - Oct 2026",
    points: [
      "Reviewed manuscripts for ArtInHCI 2024, BIBE 2024, SSCI 2027, and ICLR 2027.",
      "Evaluated originality, technical depth, methodological soundness, and clarity.",
    ],
    links: [
      {
        label: "ArtInHCI 2024 Certificate",
        url: "https://drive.google.com/file/d/18Jl1Mu6-fi-272sEjHUOpTdb3qWVf0DJ/view?usp=drive_link",
      },
      {
        label: "BIBE 2024 Certificate",
        url: "https://drive.google.com/file/d/1qcew0MJE69DjEmTelrJihG1ffeAVpHj7/view?usp=drive_link",
      },
    ],
  },
  {
    role: "Research Assistant",
    org: "Isfahan University of Technology",
    date: "Feb 2021 - Feb 2024",
    location: "Isfahan, Iran",
    points: [
      "Conducted machine learning and healthcare research resulting in two IEEE publications.",
      "Worked on model design, data preprocessing, experimental evaluation, paper writing, and conference presentation.",
    ],
    links: [
      {
        label: "IEEE Publication 1",
        url: "https://ieeexplore.ieee.org/abstract/document/10326310",
      },
      {
        label: "IEEE Publication 2",
        url: "https://ieeexplore.ieee.org/abstract/document/10334666",
      },
    ],
  },
  {
    role: "Teaching Assistant",
    org: "Isfahan University of Technology",
    date: "Feb 2021 - Feb 2024",
    points: [
      "Mentored students in AI, embedded systems, data structures, and C/C++ and Python programming labs.",
      "Led tutorials, graded coursework, and supported algorithmic problem solving.",
    ],
  },
  {
    role: "Voluntary Educator",
    org: "AI Security and Adversarial Machine Learning Course",
    date: "Jun 2026 - Present",
    points: [
      "Create Persian technical course materials on AI security and adversarial machine learning.",
      "Develop slides, scripts, videos, and GitHub materials for Persian-speaking learners facing language barriers.",
    ],
    links: [
      {
        label: "YouTube Playlist",
        url: "https://youtube.com/playlist?list=PLYxTF848CZLmN1wPNhX5gKc4g4DSRafZE&si=mGru-L7j3YX1JNZC",
      },
    ],
  },
];

const certifications: string[] = [
  "AWS Certified AI Practitioner",
  "AWS Certified Cloud Practitioner",
  "Microsoft AI-900",
  "Microsoft AZ-900",
  "Microsoft SC-900",
  "Microsoft DP-900",
  "DeepLearning.AI - Agentic AI",
  "CompTIA Security+",
  "CompTIA Data+",
  "CompTIA DataSys+",
  "CompTIA Project Management Essentials",
  "Google Cloud Digital Leader",
];

const honorsAwards = [
  {
    title: "Competitive Graduate Scholarship Package",
    issuer: "University of New Brunswick, School of Graduate Studies",
    date: "May 2024",
    description:
      "Awarded a competitive graduate scholarship package valued at CAD 10,000 based on my academic qualifications and proposed research project. The award reduced my annual tuition by CAD 5,000 for two years of full-time master's study at the University of New Brunswick.",
    link: "https://drive.google.com/file/d/1cVmjzAyQn3id7bmeFhEvp0msQm8wEjkM/view?usp=sharing",
  },
];


const educatorCourse = {
  title: "AI Security and Adversarial Machine Learning Course",
  description:
    "I am creating a Persian technical course on AI Security and Adversarial Machine Learning to support Persian-speaking learners who face language barriers when studying advanced AI topics.",
  details: [
    "Developing slides, scripts, and course materials on machine learning foundations for adversarial machine learning.",
    "Covering topics such as classification, loss functions, gradients, gradient descent, and later adversarial attacks and defenses.",
  ],
  youtube:
    "https://youtube.com/playlist?list=PLYxTF848CZLmN1wPNhX5gKc4g4DSRafZE&si=mGru-L7j3YX1JNZC",
  github: "https://github.com/arashVsh/AML_Course_Persian",
};


const navItems = [
  { id: "projects", label: "Work" },
  { id: "publications", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

const projectFilters = ["All work", "Software", "AI security", "Healthcare & research", "Social sciences"] as const;
type WorkFilter = (typeof projectFilters)[number];

const socialSciencesHash = "#social-science";
const featuredProjectCount = 6;
const featuredPublicationCount = 5;

const education = [
  {
    name: "University of New Brunswick",
    date: "Sep 2024 – " + profile.graduationDate + " (expected)",
    detail: "MSc in Computer Science, specializing in adversarial machine learning.",
    logo: "/logos/unb-logo.jpg",
  },
  {
    name: "Isfahan University of Technology",
    date: "Sep 2019 – Feb 2024",
    detail: "BSc in Computer Engineering with a minor in Intelligent Systems.",
    logo: "/logos/iut-logo.png",
  },
  {
    name: "Trustworthy and Secure AI Lab",
    date: "Oct 2025 – Dec 2026",
    detail: "Team lead for graduate student coordination, educational content, and lab communications.",
    logo: "/logos/tsai-lab.png",
  },
];

function SectionHeading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {children}
    </div>
  );
}

function ExternalLink({ href, children, className = "text-link" }: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight aria-hidden="true" size={15} />
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="monogram" aria-hidden="true">AV</span>
          Arash Vashagh
        </a>
        <nav className="desktop-nav" aria-label="Main">
          {navItems.map(({ id, label }) => <a key={id} href={"#" + id}>{label}</a>)}
        </nav>
        <a className="button button-outline header-contact" href="#contact">
          Get in touch <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <button
          ref={menuButton}
          className="icon-button mobile-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>
      <nav id="mobile-navigation" className="shell mobile-nav" aria-label="Mobile" hidden={!menuOpen}>
        {[...navItems, { id: "contact", label: "Contact" }].map(({ id, label }) => (
          <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>
            {label} <ArrowRight aria-hidden="true" size={17} />
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="availability-group">
            <p className="availability"><span aria-hidden="true" /> Available for full-time IT roles</p>
            <p className="relocation"><MapPin aria-hidden="true" size={15} /> Open to relocation</p>
          </div>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">IT, software &amp; applied AI</p>
          <p className="hero-description">
            <strong>{profile.openingLine}</strong> {profile.shortBio}
          </p>
          <div className="actions hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a className="button button-outline" href={profile.resumeUrl} download>
              Download résumé <ArrowDownToLine aria-hidden="true" size={17} />
            </a>
          </div>
          <div className="hero-links">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profile.googleScholar}>Google Scholar</ExternalLink>
          </div>
        </div>
        <dl className="hero-facts">
          <div>
            <dt>Research</dt>
            <dd><a href="#publications">{publications.length} scientific papers <ArrowRight aria-hidden="true" size={16} /></a></dd>
          </div>
          <div>
            <dt>Industry certifications</dt>
            <dd>AWS, Microsoft, <span className="whitespace-nowrap">Google Cloud</span> &amp; CompTIA</dd>
          </div>
          <div>
            <dt>Teaching</dt>
            <dd>500+ students mentored</dd>
          </div>
          <div>
            <dt>Expected graduation</dt>
            <dd>MSc, {profile.graduationDate}</dd>
          </div>
        </dl>
        <figure className="portrait">
          <div className="portrait-ring" aria-hidden="true" />
          <img src="/profile.jpg" alt="Arash Vashagh" width="400" height="400" fetchPriority="high" />
          <figcaption><MapPin aria-hidden="true" size={15} /> {profile.location}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function SocialSciencesPublication() {
  return (
    <article id="social-science" className="social-science-feature" aria-labelledby="social-publication-title">
      <figure className="social-science-visual">
        <img
          src="/projects/dua-khalil-aswad.jpg"
          alt="Du’a Khalil Aswad holding a bouquet of flowers."
          width="329"
          height="420"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <ExternalLink href="https://www.amnesty.org.uk/knowledge-hub/all-resources/iraq-honour-killinga-teenage-girl-condemned-abhorrent/">Du’a Khalil Aswad</ExternalLink>
          <span>c. 1989–2007</span>
        </figcaption>
      </figure>
      <div className="social-science-copy">
        <p className="category-label">{gbvPublication.venue}</p>
        <h3 id="social-publication-title">{gbvPublication.title}</h3>
        <p className="social-science-description">{gbvPublication.description}</p>
        <ExternalLink href={gbvPublication.link} className="button button-outline">Read the preprint</ExternalLink>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const [filter, setFilter] = useState<WorkFilter>(() => window.location.hash === socialSciencesHash ? "Social sciences" : "All work");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const showSocialSciences = filter === "Social sciences";

  const matching = filter === "All work" ? projects : projects.filter((project) => project.category === filter);
  const visible = showAll ? matching : matching.slice(0, featuredProjectCount);

  useEffect(() => {
    function openSocialSciencesFromLink() {
      if (window.location.hash !== socialSciencesHash) return;
      setFilter("Social sciences");
      setShowAll(false);
      document.getElementById("projects")?.scrollIntoView();
    }

    openSocialSciencesFromLink();
    window.addEventListener("hashchange", openSocialSciencesFromLink);
    return () => window.removeEventListener("hashchange", openSocialSciencesFromLink);
  }, []);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  function selectFilter(item: WorkFilter) {
    setFilter(item);
    setShowAll(false);
    if (item === "Social sciences") {
      window.history.replaceState(window.history.state, "", socialSciencesHash);
    } else if (window.location.hash === socialSciencesHash) {
      window.history.replaceState(window.history.state, "", "#projects");
    }
  }

  return (
    <section id="projects" className="section work-section" tabIndex={-1} aria-labelledby="work-heading">
      <div className="shell">
        <SectionHeading id="work-heading" title="Selected work">
          <p>Software I’ve shipped and research I’ve conducted.</p>
        </SectionHeading>
        <div className="filter-bar">
          <div className="filters" role="group" aria-label="Filter selected work">
            {projectFilters.map((item) => (
              <button type="button" key={item} aria-pressed={item === filter} aria-controls="project-results" onClick={() => selectFilter(item)}>{item}</button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">
            {showSocialSciences ? "Showing 1 publication" : `Showing ${visible.length} of ${matching.length} projects`}
          </p>
        </div>

        <div id="project-results">
          {showSocialSciences ? <SocialSciencesPublication /> : (
            <div className="project-grid">
              {visible.map((project) => (
                <article className="project-card" data-category={project.category} key={project.title}>
                  <div className="project-visual">
                    <img className="project-image" {...project.image} width="960" height="480" loading="lazy" decoding="async" />
                  </div>
                  <div className="project-content">
                    <p className="category-label">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-description">{project.description}</p>
                    <button
                      className="project-details"
                      type="button"
                      aria-label={"View project details for " + project.title}
                      aria-haspopup="dialog"
                      onClick={() => setSelected(project)}
                    >
                      View project <span><ArrowUpRight aria-hidden="true" size={18} /></span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {matching.length > featuredProjectCount && (
          <div className="section-more">
            <button type="button" className="button button-outline" aria-controls="project-results" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show fewer projects" : "Show all " + matching.length + " projects"}
              {showAll ? <ArrowUp aria-hidden="true" size={16} /> : <ArrowDown aria-hidden="true" size={16} />}
            </button>
          </div>
        )}

      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="icon-button dialog-close" type="button" aria-label="Close project details" onClick={() => dialog.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        <div className="dialog-content">
          <p className="category-label">{selected?.category}{selected?.date && " · " + selected.date}</p>
          <h2 id="project-dialog-title">{selected?.title}</h2>
          {selected && (
            <>
              <p className="dialog-subtitle">{selected.subtitle}</p>
              <p>{selected.description}</p>
              <h3>My contribution</h3>
              <p>{selected.impact}</p>
              <ul className="tags" aria-label="Technologies">{selected.tech.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="actions">
                {selected.live && <ExternalLink className="button button-primary" href={selected.live}>Visit project site</ExternalLink>}
                {selected.github && <ExternalLink className="button button-outline" href={selected.github}>GitHub</ExternalLink>}
                {selected.paper && <ExternalLink className="button button-outline" href={selected.paper}>Read paper</ExternalLink>}
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}

function PublicationsSection() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matching = publications.filter((paper) => {
    const searchable = (paper.title + " " + paper.venue + " " + paper.description).toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const visible = showAll || terms.length > 0 ? matching : matching.slice(0, featuredPublicationCount);

  return (
    <section id="publications" className="section research-section" tabIndex={-1} aria-labelledby="research-heading">
      <div className="shell">
        <SectionHeading id="research-heading" title="Publications">
          <ExternalLink href={profile.googleScholar}>Google Scholar</ExternalLink>
        </SectionHeading>
        <div className="research-tools">
          <label className="search-field">
            <Search aria-hidden="true" size={20} />
            <span className="sr-only">Search publications</span>
            <input ref={searchInput} type="search" placeholder="Search by title, topic or year" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <p className="result-count" aria-live="polite">Showing {visible.length} of {publications.length} papers</p>
        </div>

        {visible.length > 0 ? (
          <div className="publication-list" id="publication-results">
            {visible.map((paper) => (
              <details className="paper" key={paper.title}>
                <summary>
                  <span className="paper-icon"><BookOpen size={21} aria-hidden="true" /></span>
                  <span className="paper-heading">
                    <span className="paper-venue">{paper.venue}</span>
                    <span className="paper-title">{paper.title}</span>
                  </span>
                  <ChevronDown className="chevron" size={20} aria-hidden="true" />
                </summary>
                <div className="paper-body">
                  <p>{paper.description}</p>
                  <div className="actions">
                    <ExternalLink href={paper.link}>Read paper</ExternalLink>
                    {paper.alternateVersion && <ExternalLink href={paper.alternateVersion.url}>{paper.alternateVersion.label}</ExternalLink>}
                  </div>
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <p>No papers match your search.</p>
            <button type="button" className="button button-outline" onClick={() => {
              setSearch("");
              searchInput.current?.focus();
            }}>Clear search</button>
          </div>
        )}

        {terms.length === 0 && (
          <div className="section-more">
            <button type="button" className="button button-outline" aria-controls="publication-results" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show fewer papers" : "See all " + publications.length + " papers"}
              {showAll ? <ArrowUp aria-hidden="true" size={16} /> : <ArrowDown aria-hidden="true" size={16} />}
            </button>
          </div>
        )}

        <aside className="research-note">
          <p className="category-label">Ongoing research</p>
          <h3>FusionBreak: Selectively Attacking Multimodal Fusion While Preserving Unimodal Decisions</h3>
          <p>Under review at ICLR 2027</p>
        </aside>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section experience-section" tabIndex={-1} aria-labelledby="experience-heading">
      <div className="shell">
        <SectionHeading id="experience-heading" title="Experience" />
        <div className="experience-grid">
          <div className="timeline">
            {experiences.map((experience, index) => (
              <details key={experience.role + experience.org} className="experience-entry" open={index === 0}>
                <summary>
                  <span>
                    <span className="role-title">{experience.role}</span>
                    <span className="role-org">{experience.org}</span>
                  </span>
                  <span className="role-meta">
                    <span className="role-date">{experience.date}</span>
                    <ChevronDown className="chevron" size={18} aria-hidden="true" />
                  </span>
                </summary>
                <div className="experience-detail">
                  {experience.location && <p className="role-location">{experience.location}</p>}
                  <ul className="bullet-list">
                    {experience.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  {experience.links && (
                    <div className="actions role-links">
                      {experience.links.map(({ label, url }) => <ExternalLink key={url} href={url}>{label}</ExternalLink>)}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
          <aside className="credentials" aria-label="Education and credentials">
            <div className="education">
              <h3><GraduationCap size={21} aria-hidden="true" /> Education & lab</h3>
              {education.map((item) => (
                <div className="education-item" key={item.name}>
                  <img src={item.logo} alt="" width="44" height="44" loading="lazy" />
                  <div>
                    <h4>{item.name}</h4>
                    <p className="education-date">{item.date}</p>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            {honorsAwards.map((award) => (
              <details className="credential-details" key={award.title}>
                <summary>Honors & awards <ChevronDown className="chevron" size={18} aria-hidden="true" /></summary>
                <div>
                  <h4>{award.title}</h4>
                  <p className="education-date">{award.issuer} · {award.date}</p>
                  <p>{award.description}</p>
                  <ExternalLink href={award.link}>View scholarship letter</ExternalLink>
                </div>
              </details>
            ))}
            <details className="credential-details">
              <summary>Certifications <ChevronDown className="chevron" size={18} aria-hidden="true" /></summary>
              <ul className="tags">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>
          </aside>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section about-section" tabIndex={-1} aria-labelledby="about-heading">
      <div className="shell">
        <SectionHeading id="about-heading" title="About me" />
        <div className="about-intro">
          <h3>Curious by <em>default.</em></h3>
          <div className="about-intro-copy">
            <p>I’m always learning something new and happy to pick up whatever tools the work calls for.</p>
            <ul className="about-traits" aria-label="A few words about me">
              <li>Patient</li>
              <li>Kind</li>
              <li>Handsome :)</li>
            </ul>
          </div>
        </div>
        <div id="skills" className="skills-grid">
          {skills.map(({ title, icon: Icon, items }) => (
            <article className="skill-group" key={title}>
              <Icon size={23} aria-hidden="true" />
              <h3>{title}</h3>
              <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <article id="educator" className="course">
          <div className="course-icon"><BookOpen aria-hidden="true" size={35} /></div>
          <div>
            <p className="category-label">Persian-language course</p>
            <h3>{educatorCourse.title}</h3>
            <p>{educatorCourse.description}</p>
            <div className="actions">
              <ExternalLink href={educatorCourse.youtube}>Watch playlist</ExternalLink>
              <ExternalLink href={educatorCourse.github}>Course materials</ExternalLink>
            </div>
            <details className="course-details">
              <summary>Course topics <ChevronDown className="chevron" size={16} aria-hidden="true" /></summary>
              <ul className="bullet-list">{educatorCourse.details.map((item) => <li key={item}>{item}</li>)}</ul>
              <p>An English version is planned.</p>
            </details>
          </div>
        </article>
      </div>
    </section>
  );
}

function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus("You can select and copy the email address above.");
    }
  }

  return (
    <section id="contact" className="contact-section" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="shell contact-inner">
        <div className="contact-intro">
          <h2 id="contact-heading">Let’s talk.</h2>
          <p>I’m open to full-time roles across IT, including technical support, software development, cloud, cybersecurity, data, and applied AI. I can relocate across Canada.</p>
        </div>
        <div className="contact-methods">
          <a className="contact-email" href={"mailto:" + profile.email}><Mail size={19} aria-hidden="true" /> {profile.email}</a>
          <div className="actions">
            <button className="button button-primary" type="button" onClick={copyEmail}><Copy size={16} aria-hidden="true" /> Copy email</button>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </div>
          <p className={copyStatus ? "copy-status" : "sr-only"} role="status">{copyStatus}</p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <div className="hero-band"><Hero /></div>
          <ProjectsSection />
          <PublicationsSection />
          <ExperienceSection />
          <AboutSection />
          <ContactSection />
        </main>
        <footer className="shell site-footer">
          <a href="#top" className="wordmark"><span className="monogram" aria-hidden="true">AV</span> Arash Vashagh</a>
          <div className="footer-links">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.orcid}>ORCID</ExternalLink>
            <a href="#top" className="text-link">Back to top <ArrowUp aria-hidden="true" size={15} /></a>
          </div>
        </footer>
      </div>
    </>
  );
}
